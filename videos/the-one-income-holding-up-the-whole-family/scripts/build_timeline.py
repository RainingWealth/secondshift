"""Convert measured narration word times into scene frames, captions, and an SRT."""
import json
import re
from common import CFG, DATA, FPS, OUT, SLUG, TTS_DIR


def norm(text):
    return re.sub(r"[^a-z0-9]", "", text.lower())


def clean(text):
    return re.sub(r"^[^\w$]+|[^\w%]+$", "", text)


def align(segment, tts):
    script = segment["text"].split()
    out, cursor = [], 0
    for word in tts["words"]:
        display = word["text"]
        for index in range(cursor, min(cursor + 4, len(script))):
            if norm(script[index]) == norm(word["text"]):
                display = script[index]
                cursor = index + 1
                break
        out.append({"spoken": word["text"], "display": display, "start": word["start"], "end": word["end"]})
    return out


def apply_phrases(words):
    phrases = {tuple(norm(token) for token in key.split()): value for key, value in CFG.get("displayPhrases", {}).items()}
    result, index = [], 0
    for_phrase = sorted(phrases.items(), key=lambda item: -len(item[0]))
    while index < len(words):
        hit = None
        for key, display in for_phrase:
            size = len(key)
            if index + size <= len(words) and tuple(norm(word["spoken"]) for word in words[index:index + size]) == key:
                hit = size, display
                break
        if hit:
            size, display = hit
            trailing = re.search(r"[^\w%]+$", words[index + size - 1]["display"])
            result.append({"spoken": " ".join(word["spoken"] for word in words[index:index + size]),
                           "display": display + (trailing.group(0) if trailing else ""),
                           "start": words[index]["start"], "end": words[index + size - 1]["end"]})
            index += size
        else:
            result.append(words[index])
            index += 1
    return result


def tone(display):
    cleaned = clean(display)
    for name, patterns in CFG.get("tones", {}).items():
        if any(re.search(pattern, cleaned, re.I) for pattern in patterns):
            return name
    return "none"


scenes, cursor = [], 0.0
for scene in CFG["scenes"]:
    scene_start = cursor
    segment_cursor = scene_start + scene.get("leadIn", 0)
    timeline_segments = []
    for segment in scene["segments"]:
        tts = json.loads((TTS_DIR / (segment["id"] + ".json")).read_text(encoding="utf-8"))
        start_frame = round(segment_cursor * FPS)
        words = apply_phrases(align(segment, tts))
        for word in words:
            word["start"] = round(start_frame / FPS + word["start"], 3)
            word["end"] = round(start_frame / FPS + word["end"], 3)
            word["frame"] = round(word["start"] * FPS)
            word["tone"] = tone(word["display"])
        timeline_segments.append({"id": segment["id"], "text": segment["text"], "speaker": segment.get("speaker", "narrator"), "start": start_frame,
                                  "dur": round(tts["duration"] * FPS), "durSec": tts["duration"],
                                  "caption": segment.get("caption", True), "words": words})
        segment_cursor += tts["duration"] + segment.get("gapAfter", 0)
    scene_end = segment_cursor + scene.get("tail", 0)
    scenes.append({"id": scene["id"], "mood": scene["mood"], "start": round(scene_start * FPS),
                   "end": round(scene_end * FPS), "segments": timeline_segments})
    cursor = scene_end

total_frames = scenes[-1]["end"] if scenes else 0
for index, scene in enumerate(scenes):
    scene["dur"] = scene["end"] - scene["start"]
    if index + 1 < len(scenes):
        scenes[index + 1]["start"] = scene["end"]
        scenes[index + 1]["dur"] = scenes[index + 1]["end"] - scene["end"]
# A beat may open on a word inside the previous beat's sentence, so one spoken line can carry two scenes.
for index, spec in enumerate(CFG["scenes"]):
    if "startAt" not in spec:
        continue
    anchor = spec["startAt"]
    words = next(seg["words"] for scene in scenes for seg in scene["segments"] if seg["id"] == anchor["segment"])
    frame = next(word["frame"] for word in words if re.search(anchor["word"], clean(word["display"]), re.I)) + anchor.get("offset", 0)
    scenes[index]["start"] = frame
    scenes[index]["dur"] = scenes[index]["end"] - frame
    scenes[index - 1]["end"] = frame
    scenes[index - 1]["dur"] = frame - scenes[index - 1]["start"]
(DATA / "timeline.json").write_text(json.dumps({"fps": FPS, "totalFrames": total_frames,
    "totalSeconds": round(total_frames / FPS, 3), "scenes": scenes}, indent=1) + "\n", encoding="utf-8")

MAX_CHARS = 54


def textlen(words):
    return len(" ".join(word["display"] for word in words))


def split_sentences(words):
    out, current = [], []
    for word in words:
        current.append(word)
        if re.search(r"[.?!]$", word["display"]):
            out.append(current)
            current = []
    if current:
        out.append(current)
    return out


BREAKS = {segment["id"]: segment["captionBreaks"] for scene in CFG["scenes"] for segment in scene["segments"] if "captionBreaks" in segment}


def split_at(words, starts):
    """Open a new caption page at each listed word, so pages break between phrases."""
    out, current = [], []
    for word in words:
        if current and any(clean(word["display"]) == start for start in starts):
            out.append(current)
            current = []
        current.append(word)
    return out + [current]


def split_long(words):
    if textlen(words) <= MAX_CHARS:
        return [words]
    commas = [index for index, word in enumerate(words[:-1]) if word["display"].endswith(",")]
    if commas:
        clauses, previous = [], 0
        for index in commas:
            clauses.append(words[previous:index + 1])
            previous = index + 1
        clauses.append(words[previous:])
        pages, current = [], []
        for clause in clauses:
            if current and textlen(current + clause) > MAX_CHARS:
                pages.append(current)
                current = []
            current += clause
        if current:
            pages.append(current)
        return [page for group in pages for page in split_long(group)]
    middle = min(range(1, len(words)), key=lambda index: abs(textlen(words[:index]) - textlen(words[index:])))
    return split_long(words[:middle]) + split_long(words[middle:])


pages = []
for scene in scenes:
    for segment in scene["segments"]:
        current, groups = [], []
        for sentence in split_sentences(segment["words"]):
            if current and textlen(current + sentence) <= 40:
                current += sentence
            else:
                if current:
                    groups.append(current)
                current = sentence
        if current:
            groups.append(current)
        for group in groups:
            manual = BREAKS.get(segment["id"])
            for page_words in split_at(group, manual) if manual else split_long(group):
                pages.append({"scene": scene["id"], "seg": segment["id"], "speaker": segment.get("speaker", "narrator"),
                              "onScreen": segment["caption"], "words": page_words})
for index, page in enumerate(pages):
    next_start = pages[index + 1]["words"][0]["start"] if index + 1 < len(pages) else 1e9
    page["start"] = round(max(page["words"][0]["start"] - 0.05, pages[index - 1].get("end", 0) if index else 0), 3)
    page["end"] = round(min(page["words"][-1]["end"] + 0.35, next_start - 0.03), 3)
    page["text"] = " ".join(word["display"] for word in page["words"])
    page["words"] = [{"t": word["display"], "s": word["start"], "e": word["end"], "tone": word["tone"]} for word in page["words"]]
(DATA / "captions.json").write_text(json.dumps({"pages": pages}, indent=1) + "\n", encoding="utf-8")


def timestamp(seconds):
    millis = round(seconds * 1000)
    hours, millis = divmod(millis, 3600000)
    minutes, millis = divmod(millis, 60000)
    seconds, millis = divmod(millis, 1000)
    return "{:02}:{:02}:{:02},{:03}".format(hours, minutes, seconds, millis)


def wrap(text, width=42):
    if len(text) <= width:
        return text
    tokens = text.split()
    middle = min(range(1, len(tokens)), key=lambda index: abs(len(" ".join(tokens[:index])) - len(" ".join(tokens[index:]))))
    return " ".join(tokens[:middle]) + "\n" + " ".join(tokens[middle:])


srt = []
for index, page in enumerate(pages, 1):
    srt.append("{}\n{} --> {}\n{}\n".format(index, timestamp(page["start"]), timestamp(page["end"]), wrap(page["text"])))
(OUT / (SLUG + ".srt")).write_text("\n".join(srt), encoding="utf-8")
print("TOTAL {} frames = {:.2f}s | {} caption pages".format(total_frames, total_frames / FPS if FPS else 0, len(pages)))
for scene in scenes:
    print("{} ({}) {:.2f}-{:.2f}s".format(scene["id"], scene["mood"], scene["start"] / FPS, scene["end"] / FPS))
