"""Original score, composed in code -> MIDI -> FluidSynth (FluidR3_GM, MIT) -> music.wav. All sections are pinned to work/cues.json.
Motif (the suitcase): A-D-E-F# / E-D. Home in D major; Spain borrows an E Phrygian guitar; Switzerland is mostly pizzicato, bassoon and silence."""
import json, re, subprocess, wave
import numpy as np
from mido import Message, MetaMessage, MidiFile, MidiTrack
from common import *
TL = json.loads((DATA / "timeline.json").read_text()); Q = json.loads((WORK / "cues.json").read_text())
ST = {s["id"]: s["start"] / FPS for s in TL["scenes"]}; TOTAL = TL["totalSeconds"]
def at(sc, cue): return ST[sc] + Q["T" + sc[1]][cue] / FPS
rng = np.random.default_rng(3); EV = []; TPS = 960
tk = lambda t: int(round(max(0, t) * TPS))
N = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
def n(s):
    m = re.match(r"([A-G])([#b]?)(-?\d)", s); return 12 * (int(m[3]) + 1) + N[m[1]] + {"#": 1, "b": -1, "": 0}[m[2]]
def ch(c, p, vol, pan=64, rev=50):
    if c != 9: EV.append((0, 0, Message("program_change", channel=c, program=p)))
    for k, v in ((7, vol), (10, pan), (91, rev)): EV.append((0, 0, Message("control_change", channel=c, control=k, value=v)))
def note(c, t, d, p, v, h=0.006):
    p = n(p) if isinstance(p, str) else p; j = rng.normal(0, h); v = int(np.clip(v + rng.normal(0, 3), 1, 127))
    EV.append((tk(t + j), 2, Message("note_on", channel=c, note=p, velocity=v))); EV.append((tk(t + j + d), 1, Message("note_off", channel=c, note=p, velocity=0)))
GTR, STR, PIZ, BSN, MAR, GLK, PNO, BAS, FLU, DR, NYL = 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
ch(GTR, 25, 88, 50); ch(STR, 48, 74, 70, 70); ch(PIZ, 45, 104, 56, 60); ch(BSN, 70, 92, 60, 40); ch(MAR, 12, 92, 74); ch(GLK, 9, 60, 80, 70)
ch(PNO, 0, 92, 60, 60); ch(BAS, 32, 98, 64, 20); ch(FLU, 73, 76, 72, 60); ch(DR, 0, 80, 64, 40); ch(NYL, 24, 86, 58, 60)
V = {"D": ["D3", "A3", "D4", "F#4", "A4"], "G": ["G2", "D3", "G3", "B3", "D4"], "A": ["A2", "E3", "A3", "C#4", "E4"], "Bm": ["B2", "F#3", "B3", "D4", "F#4"], "Em": ["E3", "B3", "E4", "G4", "B4"], "Gm": ["G2", "D3", "G3", "Bb3", "D4"]}
R = {"D": "D2", "G": "G1", "A": "A1", "Bm": "B1", "Em": "E2", "Gm": "G1"}
def travel(t0, t1, seq, bar, vel=62, strings=True, perc=True, mel=None):
    """Warm, adventurous bed: fingerpicked guitar, bass, strings, light shaker."""
    s = bar / 8; k = 0; t = t0
    while t < t1 - 1e-3:
        c = seq[(k // 8) % len(seq)]; note(GTR, t, s * 1.9, V[c][[0, 2, 3, 4, 1, 3, 4, 3][k % 8]], vel + (9 if k % 4 == 0 else 0))
        if k % 8 in (0, 5): note(BAS, t, s * 2.4, R[c], vel + 6)
        if perc: note(DR, t, 0.05, 70, 30 + 14 * (k % 2))
        if strings and k % 8 == 0:
            for p in V[c][1:4]: note(STR, t, min(bar * 1.04, t1 - t + 0.3), n(p) + 12, vel - 18)
        t += s; k += 1
    for b, d, p, v in mel or []:
        if t0 + b * s < t1: note(GLK, t0 + b * s, d * s, n(p) + 12, v); note(FLU, t0 + b * s, d * s, p, v + 4)
def tiptoe(t0, t1, beat, notes, vel=70, inst=PIZ):
    t = t0; k = 0
    while t < t1 - 1e-3:
        p = notes[k % len(notes)]
        if p: note(inst, t, 0.2, p, vel + (6 if k % 2 == 0 else -6))
        t += beat; k += 1
def flourish(t0, t1, vel=96):
    """Brief Spanish guitar: E-F-G Phrygian strums, castanets, claps."""
    CH = {"E": ["E3", "B3", "E4", "G#4", "B4"], "F": ["F3", "C4", "F4", "A4", "C5"], "G": ["G3", "D4", "G4", "B4", "D5"]}; b = 0.3; k = 0; t = t0
    while t < t1:
        c = CH[["E", "E", "F", "G", "F", "E"][k % 6]]
        for i, p in enumerate(c): note(NYL, t + i * 0.011, b * 0.95, p, vel - 4 * i, 0.002)
        if k % 2: [note(NYL, t + b / 2 + i * 0.009, b * 0.4, p, vel - 24, 0.002) for i, p in enumerate(reversed(c))]
        for o in (0, b / 3, 2 * b / 3) if k % 3 == 0 else (0,): note(DR, t + o, 0.04, 85, 66)
        if k % 2: note(DR, t, 0.05, 39, 44)
        t += b; k += 1
    for i, p in enumerate(["B4", "C5", "D5", "C5", "B4", "A4", "G#4", "B4"]): note(NYL, t0 + 0.3 + i * 0.15, 0.17, p, vel + 6, 0.002)

# S1: sunny guitar over the opening image, cut dead by "Spain?!"; deadpan bassoon answers the look
flourish(0.0, 0.34, 78)
for t, p in ((ST["S1"] + 66 / FPS + .55, "D3"), (ST["S1"] + 66 / FPS + .77, "C#3")): note(BSN, t, 0.2, p, 84)
note(STR, 3.2, 1.2, "A3", 50); note(STR, 3.2, 1.2, "E4", 48); note(DR, 3.75, .5, 49, 24)
# S2: the dream
s2 = ST["S2"]; e2 = ST["S3"]; bar = (e2 - s2) / 3
travel(s2, e2, ["D", "G", "A"], bar, 66, mel=[(0, 1, "A4", 58), (1, 1, "D5", 60), (2, 1, "E5", 62), (3, 3, "F#5", 66), (7, 1, "E5", 58), (8, 3, "D5", 64), (12, 2, "B4", 58), (14, 2, "D5", 60), (16, 4, "E5", 64), (20, 2, "C#5", 58), (22, 2, "A4", 56)])
# S3: hopeful tiptoe that loses its players, then stops with the belt
s3 = ST["S3"]; stop = at("S3", "stop"); mid = at("S3", "pick2")
tiptoe(s3, stop, 0.27, ["D3", "A3", "F#3", "A3", "D3", "B3", "G3", "A3"], 72); tiptoe(s3 + .135, mid, 0.54, ["F#4", "A4", "D5", "A4"], 58, MAR)
lk = at("S3", "look"); [note(BSN, lk + .15 + i * .26, .2 if i < 2 else .7, p, 76) for i, p in enumerate(["D3", "C#3", "C3"])]
# S4: polite enquiry, map glide, Spain, silence
s4 = ST["S4"]; mp = at("S4", "map"); sp = at("S4", "spain"); sn = at("S4", "snow")
tiptoe(s4 + .1, mp, 0.3, ["B2", "F#3", "D3", "F#3"], 60)
travel(mp, sp, ["Bm", "G"], (sp - mp) / 2, 54, perc=False, mel=[(0, 2, "D5", 48), (4, 2, "F#5", 50), (8, 2, "G5", 54), (11, 3, "B5", 56)])
flourish(sp, sn)
# S5: cold tiptoe / lovingly packed / cold / a second of Spain
s5 = ST["S5"]; ins = at("S5", "inside"); cold = at("S5", "cold"); es = at("S5", "spain"); dr = at("S5", "doors")
tiptoe(s5 + .2, ins, 0.36, ["B2", None, "F#3", None], 54)
travel(ins, cold, ["D", "Bm", "G"], (cold - ins) / 3, 52, perc=False, mel=[(0, 2, "A4", 44), (4, 2, "D5", 48), (8, 2, "F#5", 50), (12, 2, "E5", 48), (16, 4, "D5", 52)])
tiptoe(cold + .15, es, 0.4, ["B2", None, "D3", "C#3"], 56); flourish(es, dr, 76)
l5 = at("S5", "look"); [note(BSN, l5 + .05 + i * .24, .2 if i < 1 else .45, p, 74) for i, p in enumerate(["C#3", "C3"])]
# S6: shopping-waltz they did not ask for; silent from the photo to the end
s6 = ST["S6"]; ph = at("S6", "photo"); b = 0.29; t = s6; k = 0; seq = ["Bm", "G", "Em", "A"]
while t < ph - .1:
    c = seq[(k // 6) % 4]
    if k % 3 == 0: note(PIZ, t, .2, n(R[c]) + 12, 74); note(BAS, t, .25, R[c], 60)
    else: [note(PIZ, t, .14, p, 50) for p in V[c][2:4]]
    if k % 6 in (0, 2, 3): note(MAR, t, .2, n(V[c][3 + (k % 2)]) + 12, 60)
    t += b; k += 1
# S7: reassurance, one step per action
s7 = ST["S7"]; s8 = ST["S8"]; a = [at("S7", x) for x in ("a1", "a2", "a3")]
def chord(t, d, c, v=52):
    for i, p in enumerate(V[c][:4]): note(PNO, t + i * .05, d, p, v - 2 * i)
    for p in V[c][1:4]: note(STR, t, d, n(p) + 12, v - 14)
    note(BAS, t, d * .9, R[c], v)
pts = [s7 + .15, s7 + (a[0] - s7) * .36, s7 + (a[0] - s7) * .7, *a, s8]
for i, c in enumerate(["G", "D", "Em", "G", "A", "Bm"]):
    chord(pts[i], pts[i + 1] - pts[i], c, 50 + 2 * i); w = (pts[i + 1] - pts[i]) / 6
    for q in range(1, 6): note(PNO, pts[i] + q * w, w * 1.6, n(V[c][[2, 3, 4, 3, 2][q - 1]]) + 12, 38 + i * 2)
# S8: the dream theme returns; guitar aside for the suitcase; clean ending under the CTA
v8 = at("S8", "spain"); c8 = at("S8", "couple"); cd = at("S8", "card"); ct = at("S8", "cta")
travel(s8, v8, ["D", "G"], (v8 - s8) / 2, 62, mel=[(0, 1, "A4", 54), (1, 1, "D5", 56), (2, 1, "E5", 58), (3, 4, "F#5", 62), (9, 2, "E5", 56), (12, 3, "D5", 58)])
for i, p in enumerate(["E3", "B3", "E4", "G#4", "B4", "A4", "G#4", "F4", "E4"]): note(NYL, v8 + .05 + i * .17, .5, p, 78)
travel(c8, cd, ["G"], cd - c8, 60); end = TOTAL - 1.9
travel(cd, end, ["D", "G", "A"], (end - cd) / 3, 58, mel=[(0, 1, "A4", 46), (1, 1, "D5", 48), (2, 1, "E5", 50), (3, 4, "F#5", 54), (8, 3, "G5", 50), (12, 2, "F#5", 48), (16, 5, "E5", 52)])
for i, p in enumerate(["D2", "A2", "D3", "F#3", "A3", "D4", "F#4"]): note(PNO, end + i * .035, 2.2, p, 58 - 2 * i)
for p in ("D4", "F#4", "A4"): note(STR, end, 1.8, p, 48)
note(GLK, end + .3, 1.2, "D6", 50)

mid = MidiFile(ticks_per_beat=480); tr = MidiTrack(); mid.tracks.append(tr); tr.append(MetaMessage("set_tempo", tempo=500000)); EV.sort(key=lambda e: (e[0], e[1])); last = 0
for t, _, m in EV: tr.append(m.copy(time=t - last)); last = t
mid.save(WORK / "score.mid"); raw = WORK / "music_raw.wav"
subprocess.run(["fluidsynth", "-ni", "-q", "-g", "0.7", "-r", "48000", "-F", str(raw), "/usr/share/sounds/sf2/FluidR3_GM.sf2", str(WORK / "score.mid")], check=True, stdin=subprocess.DEVNULL)
with wave.open(str(raw)) as w: x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").reshape(-1, 2).astype(np.float64) / 32768
L = int(TOTAL * SR); x = np.pad(x, ((0, max(0, L - len(x))), (0, 0)))[:L]; g = np.ones(L); tt = np.arange(L) / SR
def mute(a, b, out=.05, inn=.04): # hard comedic cuts: reverb tails go too
    global g; g = np.minimum(g, 1 - np.clip((tt - a) / out, 0, 1) * (1 - np.clip((tt - b) / inn, 0, 1)))
hush = [(10 / FPS, ST["S1"] + 80 / FPS), (stop, lk), (sn, s5 + .1), (cold, cold + .12), (dr, l5), (ph, s7 + .05), (lk + 1.3, s4)]
for q in hush: mute(*q)
x *= g[:, None]; x *= np.clip((TOTAL - tt) / .5, 0, 1)[:, None]
act = np.sqrt(np.mean(x[np.abs(x).max(1) > .004] ** 2)); x *= 10 ** (-19 / 20) / act; x = np.tanh(x * 1.1) / 1.1
with wave.open(str(PUB_AUDIO / "music.wav"), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())
print("music ok", f"{TOTAL:.1f}s peak {np.abs(x).max():.2f}", "silences:", [(round(a, 1), round(b, 1)) for a, b in hush])
