"""Original score, timed from the measured narration: D minor tension, D major from the lesson on."""
import json
import pathlib
import subprocess
import wave
import numpy as np
from mido import Message, MetaMessage, MidiFile, MidiTrack
from common import DATA, PUB_AUDIO, SR, WORK

TL = json.loads((DATA / 'timeline.json').read_text())
FPS = TL['fps']
TOTAL = TL['totalFrames'] / FPS
SC = {s['id']: (s['start'] / FPS, s['end'] / FPS) for s in TL['scenes']}
SEG = {g['id']: (g['start'] / FPS, g['start'] / FPS + g['durSec'], g) for s in TL['scenes'] for g in s['segments']}
TURN = SEG['lesson_4'][0] - .2      # tension ends here
CTA = SC['cta'][0]
events = []

def event(t, order, msg):
    events.append((max(0, round(t * 960)), order, len(events), msg))

def note(ch, at, dur, pitch, vel):
    event(at, 3, Message('note_on', channel=ch, note=pitch, velocity=vel))
    event(min(TOTAL, at + dur), 1, Message('note_off', channel=ch, note=pitch, velocity=0))

# channel: program, volume, pan  (strings, electric piano, low strings, marimba, piano)
for ch, prog, vol, pan in [(0, 48, 82, 64), (1, 4, 80, 56), (2, 43, 66, 70), (3, 12, 62, 74), (4, 0, 74, 60)]:
    event(0, 0, Message('program_change', channel=ch, program=prog))
    event(0, 0, Message('control_change', channel=ch, control=7, value=vol))
    event(0, 0, Message('control_change', channel=ch, control=10, value=pan))

def pads(start, end, chords, each, vel):
    at, i = start, 0
    while at < end - .05:
        root, voicing = chords[i % len(chords)]
        d = min(each, end - at)
        for p in voicing:
            note(0, at, d - .03, p, vel)
        note(2, at, d - .03, root, vel + 4)
        at += d; i += 1

MINOR = [(38, (57, 62, 65)), (34, (58, 62, 65)), (31, (58, 62, 67)), (33, (57, 61, 64))]
MAJOR = [(38, (57, 62, 66)), (43, (59, 62, 67)), (33, (57, 61, 64)), (38, (57, 62, 66))]
pads(0, TURN, MINOR, 4.8, 34)
pads(TURN, SC['cta'][1] - 3.6, MAJOR, 4.2, 38)
pads(SC['cta'][1] - 3.6, TOTAL, [(38, (54, 57, 62, 66))], 4.0, 34)   # final resolve

# low pulse through the tension, tighter once the buyer starts testing
at, i = .0, 0
while at < TURN - .3:
    step = .72 if SC['buyer'][0] <= at < SC['plan'][0] else .9
    if not (SC['plan'][0] <= at):
        note(1, at, .3, 50 if i % 4 else 38, 40 if i % 4 else 48)
    at += step; i += 1
# measured clarity: gentle eighths from the turn
at, i = TURN, 0
arp = (62, 66, 69, 74, 69, 66)
while at < SC['cta'][1] - 4.0:
    note(3, at, .4, arp[i % len(arp)], 34 if i % 6 else 42)
    if i % 6 == 0:
        note(4, at, 1.6, 50, 34)
    at += .4; i += 1
# one soft piano note under each of the three questions, then the closing chord
for seg, pitch in [('lesson_7', 74), ('lesson_8', 76), ('lesson_9', 78)]:
    note(4, SEG[seg][0] - .1, 1.8, pitch, 50)
for k, p in enumerate((50, 62, 66, 69, 74)):
    note(4, SC['cta'][1] - 3.4 + k * .09, 3.0, p, 40)

midi = MidiFile(ticks_per_beat=480)
track = MidiTrack(); midi.tracks.append(track)
track.append(MetaMessage('set_tempo', tempo=500000))
prev = 0
for tick, _, _, msg in sorted(events, key=lambda e: e[:3]):
    track.append(msg.copy(time=tick - prev)); prev = tick
midi.save(WORK / 'score.mid')

sf = pathlib.Path('/usr/share/sounds/sf2/FluidR3_GM.sf2')
assert sf.is_file(), 'apt-get install fluid-soundfont-gm'
raw = WORK / 'music_raw.wav'
subprocess.run(['fluidsynth', '-ni', '-q', '-g', '.8', '-r', str(SR), '-o', 'synth.reverb.active=1',
    '-o', 'synth.reverb.room-size=.6', '-o', 'synth.reverb.level=.3', '-o', 'synth.chorus.active=0',
    '-F', str(raw), str(sf), str(WORK / 'score.mid')], stdin=subprocess.DEVNULL, check=True)
with wave.open(str(raw)) as w:
    x = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').reshape(-1, 2).astype(float) / 32768
x = np.pad(x, ((0, max(0, round(TOTAL * SR) - len(x))), (0, 0)))[:round(TOTAL * SR)]
t = np.arange(len(x)) / SR

def dip(a, b, fade=.25):
    u = np.clip((t - (a - fade)) / fade, 0, 1) * np.clip(((b + fade) - t) / fade, 0, 1)
    return 1 - u * u * (3 - 2 * u)

env = np.ones(len(t))
env *= dip(SEG['hook_2'][1] + .05, SC['hook'][1] - .1, .15)     # the question lands
env *= dip(SEG['plan_1'][1] + .1, SC['plan'][1] - .1, .2)       # the failed plan
env *= np.clip(t / .05, 0, 1) * np.clip((TOTAL - t) / 1.5, 0, 1)
x *= env[:, None]
rms = np.sqrt(np.mean(x[x.any(axis=1)] ** 2))
x *= min(10 ** (-25 / 20) / rms, .7 / np.max(np.abs(x)))
with wave.open(str(PUB_AUDIO / 'music.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
print(f'music.wav {TOTAL:.2f}s, turn at {TURN:.2f}s')
