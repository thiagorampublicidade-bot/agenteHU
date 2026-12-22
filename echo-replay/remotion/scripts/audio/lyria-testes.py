import json, sys, base64, subprocess
P = {
 '2-numeros': "Instrumental indie electronic, 120 BPM, A major. Energetic and confident. Pulsing eighth-note bass, punchy defined drums with claps, a bright analog synth arpeggio playing the same 4-note rising motif (A, C#, E, B). Builds in three clear steps, each one bigger, with short accents. Contemporary sports campaign. No vocals, no piano, no strings, not aggressive EDM. Duration about 45 seconds.",
 '3-grito': "Instrumental cinematic indie electronic, 120 BPM, A minor. First 15 seconds: low tense pulse, deep toms, sub bass, sparse percussion, no melody. Then 3 seconds of near silence. Then an explosive release: full breakbeat drums, driving bass and energetic synth stabs, sporty and joyful. No vocals, no choir, no strings. Duration about 40 seconds.",
 '4-trofeu': "Instrumental indie electronic, 120 BPM, A major. Proud and triumphant but warm. Half-time beat, then a growing melodic swell. The 4-note rising motif (A, C#, E, B) on a bright synth lead layered with clean guitar, wide pads, a feeling of achievement and the first of many. Not sad, no piano, no strings, no choir, no vocals. Duration about 40 seconds.",
 '5-2027': "Instrumental indie electronic anthem, 124 BPM, A major. Starts with a rising build and riser for 12 seconds, a short break, then a big controlled drop: strong bass, full drums, open wide synths, sports percussion, the 4-note rising motif (A, C#, E, B) played big. Premium sports season trailer energy, exciting and modern, not aggressive EDM. No vocals. Duration about 45 seconds.",
 '6-encerramento': "Instrumental indie electronic, 124 BPM, A major. Final climax of a sports film: the 4-note rising motif (A, C#, E, B) fully developed with guitar, synths, bass and full drums, euphoric and hopeful, a new season beginning. Ends with a big final hit and a clean stop. No vocals, no piano, no strings, no choir. Duration about 45 seconds.",
}
def salva(nome, r):
    d = json.load(open(r))
    if 'error' in d: print(nome, 'ERRO', d['error'].get('message')); return
    for c in d['candidates']:
        for p in c['content']['parts']:
            if 'inlineData' in p:
                ext = 'wav' if 'wav' in p['inlineData']['mimeType'] else 'mp3'
                open(f'{nome}.{ext}', 'wb').write(base64.b64decode(p['inlineData']['data'])); print(nome, p['inlineData']['mimeType'])
            elif 'text' in p: open(f'{nome}.txt', 'w').write(p['text'])
if sys.argv[1] == 'r1': salva('1-abertura', 'r1.json'); sys.exit()
for nome, txt in P.items():
    body = {'contents': [{'parts': [{'text': txt}]}]}
    json.dump(body, open('b.json', 'w'))
    subprocess.run(['curl', '-s', '--max-time', '300', 'https://generativelanguage.googleapis.com/v1beta/models/lyria-4:generateContent', '-H', 'x-goog-api-key: dummy', '-H', 'Content-Type: application/json', '-d', '@b.json', '-o', f'r-{nome}.json'])
    salva(nome, f'r-{nome}.json')
