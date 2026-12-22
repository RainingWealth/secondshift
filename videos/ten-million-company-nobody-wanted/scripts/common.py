"""Shared paths and project configuration for the video scripts."""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
CFG = json.loads((ROOT / "src/config/production.json").read_text(encoding="utf-8"))
SLUG = CFG["slug"]
if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", SLUG):
    raise ValueError("production.json slug must use lowercase letters, digits, and single hyphens")
FPS = int(CFG["video"]["fps"])
WORK = ROOT / "work"
TTS_DIR = WORK / "tts"
PUB_AUDIO = ROOT / "public/audio"
NARR_DIR = PUB_AUDIO / "narration"
SFX_DIR = PUB_AUDIO / "sfx"
DATA = ROOT / "src/data"
OUT = ROOT / "output"
SR = 48000
for directory in (WORK, TTS_DIR, NARR_DIR, SFX_DIR, DATA, OUT):
    directory.mkdir(parents=True, exist_ok=True)


def segments():
    for scene in CFG["scenes"]:
        for segment in scene["segments"]:
            yield scene, segment
