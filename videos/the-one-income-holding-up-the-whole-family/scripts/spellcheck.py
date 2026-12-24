"""Spell-check configured on-screen copy, narration, and subtitles."""
import json
import re
import sys
from spellchecker import SpellChecker
from common import CFG, OUT, ROOT, SLUG, segments

spell = SpellChecker()
spell.word_frequency.load_words(CFG.get("spellcheckAllowList", []))
# All on-screen strings live in copy.ts: check only its string values, not the code around them.
copy_text = re.sub(r"^\s*//.*$|^import .*$", "", (ROOT / "src/config/copy.ts").read_text(encoding="utf-8"), flags=re.M)
strings = re.findall(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`([^`]*)`", copy_text)
sources = {"copy.ts": " ".join(re.sub(r"\$\{[^}]*\}", " ", "".join(group)) for group in strings)}
sources["narration"] = " ".join(segment["text"] for _, segment in segments())
sources["speaker labels"] = " ".join(
    speaker["label"] for speaker in CFG.get("speakers", {}).values()
    if isinstance(speaker, dict) and isinstance(speaker.get("label"), str)
)
subtitle = OUT / (SLUG + ".srt")
if subtitle.exists():
    sources["srt"] = re.sub(r"\d+\n[\d:,]+ --> [\d:,]+\n", "", subtitle.read_text(encoding="utf-8"))
errors = 0
for name, text in sources.items():
    words = [word for word in re.findall(r"[A-Za-z']+", text) if len(word) > 2]
    unknown = sorted(spell.unknown([word.lower().strip("'") for word in words]))
    print("{:<20s} {:4d} words, unknown: {}".format(name, len(words), unknown))
    errors += len(unknown)
sys.exit(1 if errors else 0)
