#!/usr/bin/env python3
"""Nur die neuen Sätze eines Clips sprechen lassen (eine Aufnahme je Clip) und für nachsprechen.py zuschneiden.
  python3 werkzeug/teilaufnahme.py plan <Ordner> <clips-alt.json> [Startnummer]
      schreibt <Ordner>/clips-neu.json (alle Clips, wie sie jetzt gesprochen werden), clips.json (je Clip nur die neuen Sätze),
      saetze.json (jeder neue Satz mit Clip und Satznummer) und auftrag.json (Pakete zu je 8 Aufnahmen).
  Aufnahmen als <Ordner>/roh/<clip-id>.mp3 ablegen, dann:
  python3 werkzeug/teilaufnahme.py schnitt <Ordner> <Whisper-Modell.bin>
      schneidet jede Aufnahme in Sätze (<Ordner>/mp3/<Nummer>.wav) und meldet, was die Spracherkennung anders verstanden hat.
  Zum Schluss: python3 werkzeug/nachsprechen.py <Ordner> <clips-alt.json> <Ordner>/clips-neu.json"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ART, ORT = sys.argv[1], sys.argv[2]
STIMME = dict(voice_type='element', voice_id='1b622406-e00b-4662-852a-567b95a55fca')
if ART == 'plan':
    alt = {c['id']: c['saetze'] for c in json.load(open(sys.argv[3]))}; start = int(sys.argv[4]) if len(sys.argv) > 4 else 0
    neu = json.loads(subprocess.run(['node', '-e', f'console.log(JSON.stringify(require({json.dumps(P + "/werkzeug/sprechtext.js")}).clips()))'], capture_output=True, text=True, check=True).stdout)
    os.makedirs(ORT, exist_ok=True); teil, saetze = [], []
    for c in neu:
        a = alt.get(c['id'], []); frisch = [(k, s) for k, s in enumerate(c['saetze']) if s not in a]
        if frisch or len(c['saetze']) != len(a) or c['saetze'] != a:
            if frisch: teil.append(dict(id=c['id'], saetze=[s for _, s in frisch])); saetze += [dict(id=c['id'], i=k, text=s) for k, s in frisch]
            else: teil.append(dict(id=c['id'], saetze=[]))  # nur Reihenfolge oder Anzahl geändert: kein Auftrag, aber neu zusammensetzen
    auf = [dict(index=start + n, params=dict(model='elevenlabs_v4', use_case='voiceover', prompt='Clip ' + c['id'], dialogue=[dict(STIMME, text='\n\n'.join(c['saetze']))])) for n, c in enumerate(x for x in teil if x['saetze'])]
    json.dump(neu, open(f'{ORT}/clips-neu.json', 'w'), ensure_ascii=False); json.dump([c for c in teil if c['saetze']], open(f'{ORT}/clips.json', 'w'), ensure_ascii=False)
    json.dump(saetze, open(f'{ORT}/saetze.json', 'w'), ensure_ascii=False); json.dump([c['id'] for c in teil if not c['saetze']], open(f'{ORT}/umstellen.json', 'w'))
    json.dump({f'b{i // 8}': auf[i:i + 8] for i in range(0, len(auf), 8)}, open(f'{ORT}/auftrag.json', 'w'), ensure_ascii=False)
    z = sum(len(s['text']) for s in saetze); print(len(auf), 'Aufnahmen,', len(saetze), 'Sätze,', z, 'Zeichen, grob', round(sum(max(100, len(r['params']['dialogue'][0]['text'])) for r in auf) * .0046), 'Credits;', len(teil) - len(auf), 'Clips nur umstellen')
else:
    sys.argv = [sys.argv[0], ORT, sys.argv[3]]; import schnitt
    saetze = json.load(open(f'{ORT}/saetze.json')); nr = {}; os.makedirs(f'{ORT}/mp3', exist_ok=True)
    for n, s in enumerate(saetze): nr.setdefault(s['id'], []).append(n)
    da = [i for i in schnitt.clips if os.path.exists(f'{ORT}/roh/{i}.mp3')]; frisch = [i for i in da if not os.path.exists(f'{ORT}/text/{i}.json') or os.path.getmtime(f'{ORT}/text/{i}.json') < os.path.getmtime(f'{ORT}/roh/{i}.mp3')]
    def wav(i): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{ORT}/roh/{i}.mp3', '-ar', '16000', '-ac', '1', '-map_metadata', '-1', '-fflags', '+bitexact', f'{ORT}/wav/{i}.wav'], check=True)
    def hoere(l):
        if l: subprocess.run(['whisper-cli', '-m', schnitt.MODELL, '-l', 'de', '-ml', '1', '-sow', '-oj', '-np'] + [x for i in l for x in ('-of', f'{ORT}/text/{i}')] + [f'{ORT}/wav/{i}.wav' for i in l], check=True, capture_output=True)
    with ThreadPoolExecutor(6) as p: list(p.map(wav, frisch))
    with ThreadPoolExecutor(3) as p: list(p.map(hoere, [frisch[k::3] for k in range(3)]))
    def schneide(i):
        b = schnitt.schneide(i, False)
        if 'zeiten' in b:
            for n, (v, e) in zip(nr[i], b['zeiten']): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(v), '-to', str(e), '-i', f'{ORT}/roh/{i}.mp3', '-ar', '32000', '-ac', '1', f'{ORT}/mp3/{n}.wav'], check=True)
        return b
    with ThreadPoolExecutor(6) as p: B = list(p.map(schneide, da))
    json.dump({b['id']: b for b in B}, open(f'{ORT}/befund.json', 'w'), ensure_ascii=False, indent=1)
    for b in B:
        if b.get('fehler') or b['weit'] > .6 or b['kurz'] < .25 or any(x[2] > 2 for x in b['anders']): print(b['id'], b.get('fehler') or f"weit={b['weit']} kurz={b['kurz']} " + ' '.join(f'{k}:{t}' for k, t, n in b['anders'] if n > 2))
    print(len(B), 'von', len(schnitt.clips), 'Aufnahmen geschnitten; fehlend:', [i for i in schnitt.clips if i not in da][:20])
