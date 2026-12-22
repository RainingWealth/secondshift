"""Two-pass loudness mastering; the rendered video stream is copied unchanged."""
import json
import re
import subprocess
from common import CFG, OUT, SLUG

source = OUT / (SLUG + "-raw.mp4")
destination = OUT / (SLUG + ".mp4")
target_i, target_tp, target_lra = -14.0, CFG.get("master", {}).get("truePeak", -1.5), 11.0
pass_one = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(source), "-vn", "-af",
    "loudnorm=I={}:TP={}:LRA={}:print_format=json".format(target_i, target_tp, target_lra), "-f", "null", "-"],
    capture_output=True, text=True, check=True)
match = re.search(r'\{[^{}]*"input_i"[^{}]*\}', pass_one.stderr, re.S)
if not match:
    raise RuntimeError("Could not read loudness measurements from ffmpeg output")
measurements = json.loads(match.group(0))
print("pass1:", {key: measurements[key] for key in ("input_i", "input_tp", "input_lra", "input_thresh", "target_offset")})
audio_filter = ("loudnorm=I={}:TP={}:LRA={}:measured_I={}:measured_TP={}:measured_LRA={}:"
    "measured_thresh={}:offset={}:linear=true:print_format=summary").format(
        target_i, target_tp, target_lra, measurements["input_i"], measurements["input_tp"],
        measurements["input_lra"], measurements["input_thresh"], measurements["target_offset"])
subprocess.run(["ffmpeg", "-y", "-hide_banner", "-v", "error", "-i", str(source), "-map", "0:v:0", "-map", "0:a:0",
    "-c:v", "copy", "-af", audio_filter, "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-ac", "2",
    "-movflags", "+faststart", str(destination)], check=True)
print("wrote", destination)
