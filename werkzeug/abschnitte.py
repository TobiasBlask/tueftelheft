#!/usr/bin/env python3
# Prüft die Satzgrenzen der Clip-Aufnahmen: schneidet jeden Abschnitt aus ton/<id>.m4a (Zeiten aus js/ton.js),
# lässt ihn einzeln erkennen und vergleicht Anfang, Ende und Länge mit dem Sprechtext.
# Grund: schnitt.py setzt die Grenzen nach Wortzeiten der Spracherkennung. Die können driften; dann liegt der Anfang
# eines Satzes im Abschnitt davor (Bild und Untertitel wechseln zu früh oder zu spät), ohne dass schnitt.py es meldet.
# Aufruf: python3 werkzeug/abschnitte.py <Arbeitsordner> <Whisper-Modell> [Clip-Ids …]
# Meldungen, bei denen nur Zahlen oder Einheiten anders geschrieben sind („3,50 Euro“, „cm“), sind kein Fehler.
# Echte Fehler: ein Abschnitt ist zu lang und sein Nachbar zu kurz. Dann die Pause suchen
# (ffmpeg -i ton/<id>.m4a -af silencedetect=noise=-35dB:d=0.15 -f null -) und die zwei Zeiten in js/ton.js von Hand setzen.
import sys, os, json, re, subprocess, difflib, importlib.util
from concurrent.futures import ThreadPoolExecutor
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) < 3: sys.exit(__doc__ or 'Aufruf: abschnitte.py <Arbeitsordner> <Whisper-Modell> [Clip-Ids …]')
ORT, M, nur = sys.argv[1], sys.argv[2], sys.argv[3:]
sys.argv = ['schnitt.py', ORT, M]
spec = importlib.util.spec_from_file_location('schnitt', P + '/werkzeug/schnitt.py'); S = importlib.util.module_from_spec(spec); spec.loader.exec_module(S)
saetze = {c['id']: c['saetze'] for c in json.loads(subprocess.run(['node', '-e', "console.log(JSON.stringify(require('./werkzeug/sprechtext.js').clips()))"], cwd=P, check=True, capture_output=True, text=True).stdout)}
ton = open(P + '/js/ton.js').read(); os.makedirs(ORT + '/abschnitte', exist_ok=True)
def zeiten(id):
    m = re.search('"' + re.escape(id) + r'":(\[\[.*?\]\])', ton); return json.loads(m.group(1)) if m else None
def clip(id):
    z = zeiten(id); dateien = []
    if not z or len(z) != len(saetze[id]): return id, [(-1, 0, 0, 0, 'Anzahl der Abschnitte passt nicht zum Text', '')]
    for i, (v, b) in enumerate(z):
        f = f'{ORT}/abschnitte/{id}.{i}'; dateien.append(f)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{P}/ton/{id}.m4a', '-ss', str(v), '-to', str(b), '-ar', '16000', '-ac', '1', f + '.wav'], check=True)
    subprocess.run(['whisper-cli', '-m', M, '-l', 'de', '-np', '-otxt'] + [x for f in dateien for x in ('-of', f)] + [f + '.wav' for f in dateien], check=True, capture_output=True)
    aus = []; r = lambda a, b: difflib.SequenceMatcher(None, a, b, False).ratio()
    for i, f in enumerate(dateien):
        roh = open(f + '.txt').read(); ist, soll = S.schlicht(roh), S.schlicht(saetze[id][i]); os.remove(f + '.wav'); os.remove(f + '.txt')
        vorn, hinten, lang = r(soll[:10], ist[:10]), r(soll[-10:], ist[-10:]), len(ist) - len(soll)
        if vorn < .6 or hinten < .6 or abs(lang) > max(8, .15 * len(soll)): aus.append((i, round(vorn, 2), round(hinten, 2), lang, saetze[id][i][:70], roh.strip().replace('\n', ' ')[:120]))
    return id, aus
ids = [i for i in saetze if (not nur or i in nur) and os.path.exists(f'{P}/ton/{i}.m4a')]
with ThreadPoolExecutor(6) as p: erg = list(p.map(clip, ids))
n = 0
for id, aus in erg:
    if not aus: continue
    d = {a[0]: a[3] for a in aus}; grenze = any(i + 1 in d and d[i] * d[i + 1] < 0 and min(abs(d[i]), abs(d[i + 1])) >= 5 for i in d)
    n += 1; print('==', id, '· wohl verschobene Grenze' if grenze else '')
    for a in aus: print('  Satz %d vorn=%s hinten=%s länge%+d\n    SOLL: %s\n    IST:  %s' % a)
print(len(erg), 'Clips geprüft,', n, 'auffällig')
