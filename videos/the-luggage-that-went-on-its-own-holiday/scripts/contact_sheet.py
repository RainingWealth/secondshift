"""Storyboard contact sheet from the delivered MP4: 24 cue-pinned frames, labelled."""
import json, subprocess, io
from PIL import Image, ImageDraw, ImageFont
from common import *
Q = json.loads((WORK / "cues.json").read_text()); TL = json.loads((DATA / "timeline.json").read_text()); ST = {s["id"]: s["start"] for s in TL["scenes"]}
P = [("S1", 0), ("S1", 60), ("S1", 112), ("S2", "scarf"), ("S2", "jason"), ("S2", "checkin"), ("S3", "pick2"), ("S3", "empty"), ("S3", "look"), ("S3", "wide"), ("S4", "tagUp"), ("S4", "landed"), ("S4", "spain"), ("S4", "wrong"), ("S5", "neat"), ("S5", "cold"), ("S5", "look"), ("S6", "gloves"), ("S6", "beep"), ("S6", "line2"), ("S7", "a3"), ("S8", 40), ("S8", "couple"), ("S8", "cta")]
mp4 = OUT / "the-luggage-that-went-on-its-own-holiday.mp4"; f = ImageFont.truetype(str(ROOT / "public/fonts/Inter-Bold.otf"), 22)
w, h, g = 324, 576, 18; W = 6 * (w + g) + g; sheet = Image.new("RGB", (W, 4 * (h + 52) + g), "#101827"); dr = ImageDraw.Draw(sheet)
for i, (s, c) in enumerate(P):
    fr = ST[s] + (c if isinstance(c, int) else Q["T" + s[1]][c] + 18); png = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{fr / FPS:.3f}", "-i", str(mp4), "-frames:v", "1", "-f", "image2pipe", "-c:v", "png", "-"], capture_output=True, check=True).stdout
    x = g + (i % 6) * (w + g); y = g + (i // 6) * (h + 52); sheet.paste(Image.open(io.BytesIO(png)).convert("RGB").resize((w, h)), (x, y)); dr.text((x, y + h + 8), f"{s[1]}  {fr / FPS:05.2f}s", fill="#F4F6FA", font=f)
sheet.save(OUT / "contact-sheet.png"); print("contact sheet", sheet.size)
