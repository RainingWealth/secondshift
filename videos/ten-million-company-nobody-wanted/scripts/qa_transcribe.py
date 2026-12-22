"""Compare the final audio transcription and word timing with the configured script."""
import difflib
import json
import re
import subprocess
import sys
import wave
import numpy as np
from common import CFG, DATA, OUT, ROOT, SLUG, TTS_DIR, WORK

ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
        "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"]
TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]
SCALES = [(10 ** 12, "trillion"), (10 ** 9, "billion"), (10 ** 6, "million"), (10 ** 3, "thousand")]


def under_thousand(value):
    words = []
    if value >= 100:
        words.extend([ONES[value // 100], "hundred"])
        value %= 100
        if value:
            words.append("and")
    if value >= 20:
        words.append(TENS[value // 10])
        if value % 10:
            words.append(ONES[value % 10])
    elif value:
        words.append(ONES[value])
    return words


def integer_words(value):
    if value == 0:
        return ["zero"]
    if value < 0:
        return ["minus"] + integer_words(-value)
    words = []
    for scale, name in SCALES:
        count, value = divmod(value, scale)
        if count:
            words.extend(under_thousand(count) if count < 1000 else integer_words(count))
            words.append(name)
    if value:
        if value < 100 and words:
            words.append("and")
        words.extend(under_thousand(value))
    return words


def numeric_words(value):
    value = value.replace(",", "")
    if "." in value:
        whole, fraction = value.split(".", 1)
        return integer_words(int(whole or "0")) + ["point"] + [ONES[int(digit)] for digit in fraction]
    return integer_words(int(value))


def expand(token):
    cleaned = token.lower().strip().replace("\u2019", "'")
    core = re.sub(r"^(?:s\$|[$€£])", "", cleaned)
    core = re.sub(r"^[^a-z0-9]+|[^a-z0-9]+$", "", core)
    # "dme" is how Whisper writes the spoken call to action "DM me".
    overrides = dict({"dme": ["dm", "me"]}, **CFG.get("numberExpansions", {}))
    override = next((value for key, value in overrides.items() if key.lower() == core), None)
    if override is not None:
        return override.split() if isinstance(override, str) else list(override)
    match = re.fullmatch(r"([0-9][0-9,]*(?:\.[0-9]+)?)(?:-([a-z]+))?", core)
    if match:
        words = numeric_words(match.group(1))
        if match.group(2):
            words.extend(re.findall(r"[a-z]+", match.group(2)))
        return words
    return [part.replace("'", "") for part in re.findall(r"[a-z']+", cleaned.replace("-", " "))]


def normalize_words(text):
    output = []
    for token in text.split():
        output.extend(expand(token))
    return [word for word in output if word != "dollars"]


mp4 = sys.argv[1] if len(sys.argv) > 1 else str(OUT / (SLUG + ".mp4"))
qa_wav = WORK / "qa_audio.wav"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", mp4, "-vn", "-ac", "1", "-ar", "16000", str(qa_wav)], check=True)
from faster_whisper import WhisperModel
model = WhisperModel("base.en", device="cpu", compute_type="int8")
with wave.open(str(qa_wav)) as audio_file:
    audio = np.frombuffer(audio_file.readframes(audio_file.getnframes()), dtype="<i2").astype(np.float32) / 32768

_timeline = json.loads((DATA / "timeline.json").read_text(encoding="utf-8"))
_segments = [segment for scene in _timeline["scenes"] for segment in scene["segments"]]
cuts, clip_start = [], 0.0
for left, right in zip(_segments, _segments[1:]):
    gap_start, gap_end = (left["start"] + left["dur"]) / _timeline["fps"], right["start"] / _timeline["fps"]
    middle = (gap_start + gap_end) / 2
    if gap_end - gap_start >= 0.45 and middle - clip_start >= 14:
        cuts.append(middle)
        clip_start = middle
edges = [0.0] + cuts + [_timeline["totalSeconds"] + 0.5]
clip_timestamps = [time for index in range(len(edges) - 1) for time in (edges[index], edges[index + 1])]
transcribed, raw_words = model.transcribe(audio, language="en", word_timestamps=True, beam_size=5, vad_filter=False,
    condition_on_previous_text=False, clip_timestamps=clip_timestamps)
hypothesis = []
joined_words = []
for section in transcribed:
    for word in section.words:
        if joined_words and re.match(r"^\s?[.,-]\s?[a-z0-9]", word.word, re.I) and re.search(r"[0-9a-z]$", joined_words[-1][0], re.I):
            previous = joined_words[-1]
            joined_words[-1] = (previous[0] + word.word.strip(), previous[1], word.end)
        else:
            joined_words.append((word.word.strip(), word.start, word.end))
for text, start, end in joined_words:
    tokens = normalize_words(text)
    for index, token in enumerate(tokens):
        hypothesis.append((token, start + index * (end - start) / max(1, len(tokens))))
reference = []
for scene in _timeline["scenes"]:
    for segment in scene["segments"]:
        for word in segment["words"]:
            for token in normalize_words(word["spoken"]):
                reference.append((token, word["start"]))
hyp_words, ref_words = [word[0] for word in hypothesis], [word[0] for word in reference]
matcher = difflib.SequenceMatcher(a=ref_words, b=hyp_words, autojunk=False)
subs = deletions = insertions = 0
deltas = []
for operation, a0, a1, b0, b1 in matcher.get_opcodes():
    if operation == "equal":
        deltas.extend(hypothesis[b0 + index][1] - reference[a0 + index][1] for index in range(a1 - a0))
    elif operation == "replace":
        subs += max(a1 - a0, b1 - b0)
    elif operation == "delete":
        deletions += a1 - a0
    elif operation == "insert":
        insertions += b1 - b0
wer = (subs + deletions + insertions) / max(1, len(ref_words))
print("WER {:.1f}% (reference {} words; sub/del/ins {}/{}/{})".format(wer * 100, len(ref_words), subs, deletions, insertions))
for operation, a0, a1, b0, b1 in matcher.get_opcodes():
    if operation != "equal":
        print(" ", operation, "REF:", " ".join(ref_words[a0:a1]), "| HYP:", " ".join(hyp_words[b0:b1]))
deltas = np.asarray(deltas)
p80 = np.percentile(np.abs(deltas), 80) if len(deltas) else float("inf")
median = np.median(deltas) if len(deltas) else float("inf")
print("timing vs word boundaries: matched {}, median {:+.0f} ms, p80 |d| {:.0f} ms".format(len(deltas), median * 1000, p80 * 1000))


def load_wav(path):
    with wave.open(str(path)) as wav_file:
        return np.frombuffer(wav_file.readframes(wav_file.getnframes()), dtype="<i2").astype(np.float32), wav_file.getframerate()

narration_wav = OUT / "narration.wav"
if narration_wav.exists():
    reference_audio, ref_rate = load_wav(narration_wav)
    video_audio, video_rate = load_wav(qa_wav)
    if ref_rate == 48000 and video_rate == 16000:
        reference_audio = reference_audio[:len(reference_audio) // 3 * 3].reshape(-1, 3).mean(axis=1)[:len(video_audio)]
    size = 1 << int(np.ceil(np.log2(max(2, len(reference_audio) + len(video_audio)))))
    correlation = np.fft.irfft(np.fft.rfft(video_audio, size) * np.conj(np.fft.rfft(reference_audio, size)), size)
    lag = int(np.argmax(correlation))
    if lag > size // 2:
        lag -= size
    offset_ms = lag * 1000 / video_rate
else:
    offset_ms = 0.0
    print("narration.wav was not found; cross-correlation was skipped")
print("cross-correlation offset: {:+.1f} ms".format(offset_ms))
ok = wer <= 0.05 and abs(offset_ms) < 40 and abs(median) < 0.15 and p80 < 0.30
print("AUDIO QA:", "PASS" if ok else "CHECK")
sys.exit(0 if ok else 1)
