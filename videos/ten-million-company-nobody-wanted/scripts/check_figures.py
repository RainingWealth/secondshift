"""Check project caption amounts against the figure allow-list and reject inline currency literals."""
import json
import re
from pathlib import Path
from common import ROOT

errors = []
figures_source = (ROOT / "src/config/figures.ts").read_text(encoding="utf-8")
match = re.search(r"ALLOWED_CAPTION_AMOUNTS\s*=\s*\[([^\]]*)\]", figures_source, re.S)
if not match:
    raise SystemExit("ALLOWED_CAPTION_AMOUNTS must be exported from src/config/figures.ts")
allowed = {value.replace(",", "") for value in re.findall(r'''[\'"]([0-9][0-9,]*(?:\.[0-9]+)?)[\'"]''', match.group(1))}
if not allowed:
    raise SystemExit("ALLOWED_CAPTION_AMOUNTS is empty")

captions = json.loads((ROOT / "src/data/captions.json").read_text(encoding="utf-8"))
amount_pattern = re.compile(r"(?<![A-Za-z0-9])(?:S\$|[$€£])?([0-9][0-9,]*(?:\.[0-9]+)?)(?:-[A-Za-z]+)?")
for page in captions.get("pages", []):
    for word in page.get("words", []):
        for number in amount_pattern.findall(word.get("t", "")):
            canonical = number.replace(",", "")
            if canonical not in allowed:
                errors.append("caption amount {!r} is not in ALLOWED_CAPTION_AMOUNTS".format(number))

inline_amount = re.compile(r"S\$\s*\d", re.I)
for folder in (ROOT / "src/components", ROOT / "src/scenes"):
    for path in folder.rglob("*.tsx"):
        for line_number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            if inline_amount.search(line):
                errors.append("{}:{} contains a hard-coded S$ amount".format(path.relative_to(ROOT), line_number))

if errors:
    for error in errors:
        print("FAIL:", error)
    raise SystemExit(1)
print("Figure check passed: caption amounts are allow-listed; no inline S$ amounts found.")
