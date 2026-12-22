"""Dialogue and narration stems per speaker, timeline-aligned -> output/audio/."""
import json, wave, subprocess
import numpy as np
from common import *
TL = json.loads((DATA / "timeline.json").read_text()); n = int(round(TL["totalFrames"] / FPS * SR)); d = OUT / "audio"; d.mkdir(exist_ok=True); st = {}
for sc in TL["scenes"]:
    for s in sc["segments"]:
        with wave.open(str(NARR_DIR / f"{s['id']}.wav")) as w: x = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2")
        y = st.setdefault(s["speaker"], np.zeros(n, "<i2")); i = int(round(s["start"] / FPS * SR)); y[i:i + len(x)] = x[:n - i]
for k, y in st.items():
    p = subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "160k", str(d / f"stem-{k}.mp3")], input=y.tobytes(), check=True)
print("stems:", ", ".join(st))
