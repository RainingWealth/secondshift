"""Reject disclaimer or example-only wording from project copy and subtitles."""
import json
import re
from common import CFG, OUT, ROOT, SLUG

forbidden = re.compile(r"hypothetical|illustrative|\bfor\s+example\b|\bexample\s+only\b|disclaimer|\bfictional\b|\b(?:insurance|policy|premium|product|certified|appraisal)\b|\bcompany\s+valuation\b", re.I)
copy_allow_list = CFG.get("copyAllowList", [])

def remove_allowlisted_copy(text):
    for phrase in copy_allow_list:
        text = text.replace(phrase, "")
    return text
checks = [("src/config/copy.ts", (ROOT / "src/config/copy.ts").read_text(encoding="utf-8"))]
narration = " ".join(segment["text"] for scene in CFG["scenes"] for segment in scene["segments"])
checks.append(("production.json narration", narration))
speaker_labels = " ".join(
    speaker["label"] for speaker in CFG.get("speakers", {}).values()
    if isinstance(speaker, dict) and isinstance(speaker.get("label"), str)
)
checks.append(("production.json speaker labels", speaker_labels))
for path in sorted(OUT.glob("*.srt")):
    checks.append((str(path.relative_to(ROOT)), path.read_text(encoding="utf-8")))
failures = []
for name, text in checks:
    for match in forbidden.finditer(remove_allowlisted_copy(text)):
        failures.append("{} contains {!r}".format(name, match.group(0)))
if failures:
    for failure in failures:
        print("FAIL:", failure)
    raise SystemExit(1)
print("Copy check passed for copy.ts, configured narration, and {} subtitle file(s).".format(sum(1 for name, _ in checks if name.endswith(".srt"))))
