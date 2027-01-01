#!/usr/bin/env python3
"""Aufnahmen prüfen, in Sätze schneiden und für die App verpacken.
Aufruf: python3 werkzeug/schnitt.py <Arbeitsordner> <Whisper-Modell.bin> [clip-id …]
Im Arbeitsordner liegen clips.json (aus sprechtext.js) und roh/<clip-id>.mp3.
Schreibt ton/<clip-id>.m4a, js/ton.js und <Arbeitsordner>/befund.json (was die Spracherkennung anders verstanden hat)."""
import json, os, re, subprocess, sys, difflib, array
from concurrent.futures import ThreadPoolExecutor
PROJEKT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORT, MODELL, NUR = sys.argv[1], sys.argv[2], sys.argv[3:]
clips = {c['id']: c['saetze'] for c in json.load(open(f'{ORT}/clips.json'))}
for d in ('wav', 'text'): os.makedirs(f'{ORT}/{d}', exist_ok=True)
os.makedirs(f'{PROJEKT}/ton', exist_ok=True)

E = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split()
Z = '  zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split(' ')
def zahl(n):
    if n < 20: return E[n]
    if n < 100: return (('ein' if n % 10 == 1 else E[n % 10]) + 'und' if n % 10 else '') + Z[n // 10]
    if n < 1000: return ('ein' if n < 200 else E[n // 100]) + 'hundert' + (zahl(n % 100) if n % 100 else '')
    if n < 10**6: return ('ein' if n < 2000 else zahl(n // 1000)) + 'tausend' + (zahl(n % 1000) if n % 1000 else '')
    return zahl(n // 10**6) + 'millionen' + (zahl(n % 10**6) if n % 10**6 else '')
ZEICHEN = {'%': 'prozent', '€': 'euro', '°': 'grad', '+': 'plus', '=': 'gleich', '−': 'minus', '·': 'mal', '×': 'mal', '√': 'wurzel', '²': 'hochzwei', '³': 'hochdrei', 'π': 'pi', '/': 'durch', ':': ''}
def schlicht(t):
    """Nur Buchstaben, Zahlen ausgeschrieben: So lassen sich Soll und Gehörtes vergleichen."""
    t = re.sub(r'(?<=\d)[. ](?=\d{3}(\D|$))', '', t)
    t = re.sub(r'(\d+),(\d+)', lambda m: zahl(int(m[1])) + 'komma' + ''.join(E[int(x)] for x in m[2]), t)
    t = re.sub(r'\d+', lambda m: zahl(int(m[0])) if int(m[0]) < 10**9 else m[0], t)
    t = re.sub(r'(^|\s)-(?=\s?\w)', ' minus ', t)
    for a, b in ZEICHEN.items(): t = t.replace(a, b)
    return re.sub(r'[^a-zäöüß]', '', t.lower())

def huelle(wav):
    """Lautstärke in Stücken von 10 ms"""
    d = array.array('h'); d.frombytes(open(wav, 'rb').read()[44:]); n = 160
    return [(sum(x * x for x in d[i:i + n:4]) / (n / 4)) ** .5 for i in range(0, len(d) - n, n)]

def schneide(id, verpacken=True):
    saetze, mp3, wav = clips[id], f'{ORT}/roh/{id}.mp3', f'{ORT}/wav/{id}.wav'
    h = huelle(wav); laut = sorted(h)[int(len(h) * .9)]; stumm = [x < laut * .035 for x in h]
    # Pausen ab 120 ms
    pausen, a = [], None
    for i, s in enumerate(stumm + [False]):
        if s and a is None: a = i
        if not s and a is not None:
            if i - a >= 12: pausen.append((a / 100, i / 100))
            a = None
    ende = len(h) / 100; anfang = pausen[0][1] if pausen and pausen[0][0] < .02 else 0
    schluss = pausen[-1][0] if pausen and pausen[-1][1] > ende - .05 else ende
    # Gehörtes Zeichen für Zeichen neben den Solltext legen
    gehoert, zeit = '', []
    for w in json.load(open(f'{ORT}/text/{id}.json'))['transcription']:
        s = schlicht(w['text']); v, b = w['offsets']['from'] / 1000, w['offsets']['to'] / 1000
        gehoert += s; zeit += [v + (b - v) * (k + .5) / len(s) for k in range(len(s))]
    soll = [schlicht(s) for s in saetze]; alles = ''.join(soll); m = difflib.SequenceMatcher(None, alles, gehoert, False); karte = {}
    for x, y, n in m.get_matching_blocks():
        for k in range(n): karte[x + k] = zeit[y + k]
    innen = [p for p in pausen if anfang < p[0] and p[1] < schluss]; n = len(saetze); summe = sum(map(len, soll)) or 1; grenze, stelle = [], 0
    for s in soll[:-1]:
        stelle += len(s)
        vor = next((karte[k] for k in range(stelle - 1, max(-1, stelle - 9), -1) if k in karte), None); nach = next((karte[k] for k in range(stelle, min(len(alles), stelle + 9)) if k in karte), None)
        grenze.append((vor if nach is None else nach if vor is None else (vor + nach) / 2) if (vor is not None or nach is not None) else anfang + (schluss - anfang) * stelle / summe)
    # Beste Zuordnung Satzgrenze → Pause: nah an der erwarteten Stelle und möglichst lang
    preis = lambda g, p: max(0, p[0] - g, g - p[1]) * 4 - min(.7, p[1] - p[0]) * 2.2
    K = [[1e9] * len(innen) for _ in grenze]; W = [[-1] * len(innen) for _ in grenze]
    for i, g in enumerate(grenze):
        best, wo = (0, -1) if i == 0 else (1e9, -1)
        for j, p in enumerate(innen):
            if i and K[i - 1][j - 1] < best and j: best, wo = K[i - 1][j - 1], j - 1
            if best < 1e8: K[i][j], W[i][j] = best + preis(g, p), wo
    if grenze and (not innen or min(K[-1]) > 1e8): return dict(id=id, fehler='zu wenige Pausen')
    j = min(range(len(innen)), key=lambda j: K[-1][j]) if grenze else 0; wahl = []
    for i in range(len(grenze) - 1, -1, -1): wahl.insert(0, innen[j]); j = W[i][j]
    # Etwas Luft vor und nach jedem Satz, damit kein Laut abgeschnitten wird
    von = [max(0, anfang - .06)] + [p[1] - min(.07, (p[1] - p[0]) / 2) for p in wahl]; bis = [p[0] + min(.14, (p[1] - p[0]) / 2) for p in wahl] + [min(ende, schluss + .18)]
    weit = max([0] + [max(0, p[0] - g, g - p[1]) for g, p in zip(grenze, wahl)])
    # Was wurde anders gehört als geschrieben? Verglichen wird der ganze Clip, denn die Zeitmarken je Wort sind ungenau.
    satz = [k for k, t in enumerate(soll) for _ in t]; anders = []
    for art, a1, a2, b1, b2 in m.get_opcodes():
        if art != 'equal': anders.append([satz[min(a1, len(satz) - 1)], alles[max(0, a1 - 6):a1] + '[' + alles[a1:a2] + '→' + gehoert[b1:b2] + ']' + alles[a2:a2 + 6], max(a2 - a1, b2 - b1)])
    ziel = f'{PROJEKT}/ton/{id}.m4a'
    if verpacken: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-af', 'loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', '32000', '-ac', '1', '-c:a', 'aac', '-b:a', '56k', '-movflags', '+faststart', '-map_metadata', '-1', ziel], check=True)
    return dict(id=id, zeiten=[[round(v, 2), round(b, 2)] for v, b in zip(von, bis)], weit=round(weit, 2), kurz=round(min(p[1] - p[0] for p in wahl), 2) if wahl else 1, tempo=[round(len(s) / max(.1, b - v), 1) for s, v, b in zip(soll, von, bis)],
                anders=anders)

if __name__ == '__main__':
    da = [i for i in (NUR or clips) if os.path.exists(f'{ORT}/roh/{i}.mp3')]
    neu = [i for i in da if not os.path.exists(f'{ORT}/text/{i}.json') or os.path.getmtime(f'{ORT}/text/{i}.json') < os.path.getmtime(f'{ORT}/roh/{i}.mp3')]
    def wav(i): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{ORT}/roh/{i}.mp3', '-ar', '16000', '-ac', '1', '-map_metadata', '-1', '-fflags', '+bitexact', f'{ORT}/wav/{i}.wav'], check=True)
    def hoere(l): # Ein Aufruf für viele Dateien: Das Modell wird nur einmal geladen
        if l: subprocess.run(['whisper-cli', '-m', MODELL, '-l', 'de', '-ml', '1', '-sow', '-oj', '-np'] + [x for i in l for x in ('-of', f'{ORT}/text/{i}')] + [f'{ORT}/wav/{i}.wav' for i in l], check=True, capture_output=True)
    with ThreadPoolExecutor(6) as p: list(p.map(wav, neu))
    with ThreadPoolExecutor(2) as p: list(p.map(hoere, [neu[::2], neu[1::2]]))
    with ThreadPoolExecutor(6) as p: B = list(p.map(schneide, da))
    alt = json.load(open(f'{ORT}/befund.json')) if os.path.exists(f'{ORT}/befund.json') else {}
    alt.update({b['id']: b for b in B}); json.dump(alt, open(f'{ORT}/befund.json', 'w'), ensure_ascii=False, indent=1)
    gut = {i: alt[i]['zeiten'] for i in clips if i in alt and 'zeiten' in alt[i]}
    # Aufnahmen aus anderen Arbeitsordnern (z. B. Klasse 5 bis 10) bleiben in js/ton.js stehen
    try: bisher = json.loads(re.search(r'clips: (\{.*\}) \};', open(f'{PROJEKT}/js/ton.js').read(), re.S).group(1))
    except (OSError, AttributeError, ValueError): bisher = {}
    gut = {**{i: z for i, z in bisher.items() if i not in clips}, **gut}
    open(f'{PROJEKT}/js/ton.js', 'w').write('// Erzeugt von werkzeug/schnitt.py: Anfang und Ende jedes Satzes in ton/<id>.m4a, in Sekunden\nglobalThis.TON = { clips: ' + json.dumps(gut, separators=(',', ':')) + ' };\n')
    for b in B:
        if b.get('fehler') or b['weit'] > .6 or b['kurz'] < .25 or any(x[2] > 2 for x in b['anders']): print(b['id'], b.get('fehler') or f"weit={b['weit']} kurz={b['kurz']} " + ' '.join(f'{k}:{t}' for k, t, n in b['anders'] if n > 2))
    print(len(B), 'geschnitten,', len(gut), 'im Verzeichnis')
