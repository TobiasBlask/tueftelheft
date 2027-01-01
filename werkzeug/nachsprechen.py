#!/usr/bin/env python3
"""Einzelne Sätze neu einsetzen, ohne den ganzen Clip neu aufzunehmen.
Aufruf: python3 werkzeug/nachsprechen.py <Ordner> <clips-alt.json> <clips-neu.json>
Im Ordner: saetze.json ([{id, i, text}], i = Satznummer im neuen Clip) und mp3/<Nummer in saetze.json>.mp3 oder .wav.
Unveränderte Sätze kommen aus der bisherigen ton/<id>.m4a, neue aus der Aufnahme (Stille gekürzt, Lautstärke angeglichen).
Schreibt ton/<id>.m4a, js/ton.js und clips-alt.json neu."""
import json, os, re, subprocess, sys, array
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORT, ALT, NEU = sys.argv[1:4]; R = 32000; PAUSE = .36
alt = {c['id']: c['saetze'] for c in json.load(open(ALT))}; neu = {c['id']: c['saetze'] for c in json.load(open(NEU))}
saetze = json.load(open(f'{ORT}/saetze.json')); auf = {(s['id'], s['i']): n for n, s in enumerate(saetze)}
ton = json.loads(re.search(r'clips: (\{.*\}) \};', open(f'{P}/js/ton.js').read())[1])
def lies(datei):
    roh = subprocess.run(['ffmpeg', '-v', 'error', '-i', datei, '-ar', str(R), '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    d = array.array('h'); d.frombytes(roh); return d
def rms(d): return (sum(x * x for x in d[::3]) / max(1, len(d) // 3)) ** .5
def kuerze(d):
    n = R // 100; h = [rms(d[i:i + n]) for i in range(0, len(d) - n, n)]; laut = sorted(h)[int(len(h) * .9)]; da = [i for i, x in enumerate(h) if x > laut * .035]
    return d[max(0, da[0] * n - int(.06 * R)):min(len(d), (da[-1] + 1) * n + int(.16 * R))]
def sprache(d):  # Lautstärke nur der lauten Stücke, damit Pausen nicht mitzählen
    n = R // 50; h = sorted(rms(d[i:i + n]) for i in range(0, len(d) - n, n)); h = h[len(h) // 2:]; return (sum(x * x for x in h) / max(1, len(h))) ** .5
fehler = []
for id in sorted({s['id'] for s in saetze}):
    a, b = alt[id], neu[id]; alte = lies(f'{P}/ton/{id}.m4a'); stuecke = []; ziel = sprache(alte)
    for k, s in enumerate(b):
        if (id, k) in auf:
            q = f"{ORT}/mp3/{auf[(id, k)]}"; d = kuerze(lies(q + ('.wav' if os.path.exists(q + '.wav') else '.mp3'))); f = min(4, ziel / max(1, sprache(d))); f = min(f, 30000 / max(1, max(abs(x) for x in d)))
            stuecke.append(array.array('h', (int(x * f) for x in d)))
        elif s in a:
            v, e = ton[id][a.index(s)]; stuecke.append(alte[int(v * R):int(e * R)])
        else: fehler.append(f'{id} {k}: weder alt noch neu: {s}'); break
    else:
        aus, zeiten, t = array.array('h'), [], 0
        for st in stuecke:
            zeiten.append([round(t, 2), round(t + len(st) / R, 2)]); aus.extend(st); aus.extend([0] * int(PAUSE * R)); t = len(aus) / R
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', '56k', '-movflags', '+faststart', '-map_metadata', '-1', f'{P}/ton/{id}.m4a.neu.m4a'], input=aus.tobytes(), check=True)
        os.replace(f'{P}/ton/{id}.m4a.neu.m4a', f'{P}/ton/{id}.m4a'); ton[id] = zeiten; alt[id] = b
for s in saetze:
    if neu[s['id']][s['i']] != s['text']: fehler.append(f"{s['id']} {s['i']}: Text hat sich seit der Aufnahme geändert")
kopf = open(f'{P}/js/ton.js').read().split('\n')[0]
open(f'{P}/js/ton.js', 'w').write(kopf + '\nglobalThis.TON = { clips: ' + json.dumps(ton, separators=(',', ':')) + ' };\n')
json.dump([{'id': i, 'saetze': s} for i, s in alt.items()], open(ALT, 'w'), ensure_ascii=False)
print('\n'.join(fehler) or 'alles eingesetzt'); print(len({s['id'] for s in saetze}), 'Clips')
