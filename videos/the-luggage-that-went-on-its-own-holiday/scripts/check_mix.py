"""Speech-to-bed ratio per line, silence check and Jason/narrator pitch gap."""
import json, subprocess, sys
import numpy as np
from common import *
src = sys.argv[1] if len(sys.argv) > 1 else str(WORK / "mix.wav")
def load(p): return np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",str(p),"-vn","-ac","1","-ar","16000","-f","f32le","-"],capture_output=True,check=True).stdout,"<f4").astype(float)
m, v = load(src), load(OUT / "narration.wav"); L = min(len(m), len(v)); m, v = m[:L], v[:L]
db = lambda x: 10 * np.log10(np.mean(x ** 2) + 1e-12)
TL = json.loads((DATA / "timeline.json").read_text()); Q = json.loads((WORK / "cues.json").read_text())
k = np.dot(m, v) / np.dot(v, v); bed = m - k * v
f0 = {}
for sc in TL["scenes"]:
    for s in sc["segments"]:
        a = int(s["start"] / FPS * 16000); b = a + int(s["durSec"] * 16000); x = v[a:b]; ps = []
        for i in range(0, len(x) - 640, 160):
            w = x[i:i + 640] * np.hanning(640)
            if np.mean(w ** 2) < 1e-4: continue
            ac = np.correlate(w, w, "full")[639:]; lo, hi = 45, 200; j = lo + np.argmax(ac[lo:hi])
            if ac[j] > 0.5 * ac[0]: ps.append(16000 / j)
        f0.setdefault(s["speaker"], []).extend(ps)
        print(f"{s['id']} {s['speaker']:8} voice-bed {db(k * v[a:b]) - db(bed[a:b]):5.1f} dB")
for p in f0: print(p, "median F0", round(float(np.median(f0[p])), 1), "Hz")
print("Jason above narrator:", round(12 * np.log2(np.median(f0["jason"]) / np.median(f0["narrator"])), 2), "st")
print("level per second:", " ".join(f"{db(m[i * 16000:(i + 1) * 16000]):.0f}" for i in range(L // 16000)))
