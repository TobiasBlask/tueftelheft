#!/usr/bin/env python3
"""Hört fertige Clip-Tondateien mit Whisper gegen und meldet, wo etwas anderes gesprochen wird als im Text steht.
Aufruf: python3 werkzeug/gegenhoeren.py <Arbeitsordner mit clips.json> <Whisper-Modell.bin> [clip-id …]"""
import sys, os, json, subprocess, difflib, re
from concurrent.futures import ThreadPoolExecutor
ORT, MODELL, NUR = sys.argv[1], sys.argv[2], sys.argv[3:]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import schnitt
P = schnitt.PROJEKT; clips = schnitt.clips; ton = json.loads(re.search(r'clips: (\{.*\}) \};', open(f'{P}/js/ton.js').read())[1])
T = f'{ORT}/gegen'; os.makedirs(T, exist_ok=True); ids = NUR or list(clips)
def wav(i): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{P}/ton/{i}.m4a', '-ar', '16000', '-ac', '1', f'{T}/{i}.wav'], check=True)
def hoere(l):
    if l: subprocess.run(['whisper-cli', '-m', MODELL, '-l', 'de', '-ml', '1', '-sow', '-oj', '-np'] + [x for i in l for x in ('-of', f'{T}/{i}')] + [f'{T}/{i}.wav' for i in l], check=True, capture_output=True)
with ThreadPoolExecutor(6) as p: list(p.map(wav, ids))
with ThreadPoolExecutor(3) as p: list(p.map(hoere, [ids[k::3] for k in range(3)]))
n = 0
for i in ids:
    W = [(schnitt.schlicht(w['text']), w['offsets']['from'] / 1000) for w in json.load(open(f'{T}/{i}.json'))['transcription']]
    gehoert = ''.join(s for s, _ in W); zeit = [t for s, t in W for _ in s]; soll = [schnitt.schlicht(s) for s in clips[i]]; alles = ''.join(soll); m = difflib.SequenceMatcher(None, alles, gehoert, False)
    satz = [k for k, t in enumerate(soll) for _ in t]; karte = {}
    for x, y, c in m.get_matching_blocks():
        for k in range(c): karte[x + k] = zeit[y + k]
    # Liegt jede Satzgrenze aus ton.js wirklich in einer Sprechpause? (Die Zeitmarken von Whisper sind dafür zu ungenau.)
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{P}/ton/{i}.m4a', '-af', 'silencedetect=noise=-36dB:d=0.15', '-f', 'null', '-'], capture_output=True, text=True).stderr
    still = list(zip(map(float, re.findall(r'silence_start: ([\d.]+)', o)), map(float, re.findall(r'silence_end: ([\d.]+)', o))))
    schief = [f'Grenze nach Satz {k} ({x[1]}s) liegt nicht in einer Pause' for k, (x, y) in enumerate(zip(ton[i], ton[i][1:])) if not any(a - .12 <= x[1] and y[0] <= b + .12 for a, b in still)]
    anders = [f'{satz[min(a1, len(satz) - 1)]}:{alles[max(0, a1 - 6):a1]}[{alles[a1:a2]}→{gehoert[b1:b2]}]{alles[a2:a2 + 6]}' for art, a1, a2, b1, b2 in m.get_opcodes() if art != 'equal' and max(a2 - a1, b2 - b1) > 2]
    if anders or schief or len(ton[i]) != len(soll): n += 1; print(i, ' '.join(anders + schief))
print(len(ids), 'gehört,', n, 'auffällig')
