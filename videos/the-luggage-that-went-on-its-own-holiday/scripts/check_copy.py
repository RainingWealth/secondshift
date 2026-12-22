"""Narration, on-screen copy and claim-wording audit against the brief."""
import json, re, sys
from common import *
SAY = "Spain?! We're in Switzerland! It was supposed to be their dream winter holiday. They had packed everything for the snow. They watched suitcase after suitcase go by. Then the carousel stopped. Their luggage was nowhere. Maybe it's coming on the next belt? The airline checked. Their luggage had taken a completely different holiday. Their jackets, gloves and thermals were all packed beautifully. Unfortunately, they were packed beautifully in Spain. Shopping first? Instead of heading to the mountains, their first holiday expense was buying clothes they already owned. Travel insurance may include baggage delay benefits, depending on your policy. Report the delay, get written confirmation, and keep your receipts. You can plan every stop. Your suitcase might have other plans. Travelling soon? Message Rain: TRAVEL."
COPY = ["THE PERFECT WINTER HOLIDAY", "WRONG COUNTRY.", "THEY PACKED FOR THE WEATHER.", "NOT THE UNEXPECTED.", "REPORT THE DELAY", "Obtain a baggage incident report.", "GET WRITTEN CONFIRMATION", "Keep records of the reason and duration of the delay.", "KEEP YOUR RECEIPTS", "Retain documents for relevant expenses.", "YOU BOOKED YOUR HOLIDAY.", "HAVE YOU ARRANGED YOUR TRAVEL INSURANCE?", "Message Rain:", "TRAVEL", "Review your travel insurance options before departure.", "THE COUPLE", "THEIR LUGGAGE"]
RAW = re.sub(r"[^a-z]", "", " ".join(f.read_text() for f in (ROOT / "src").rglob("*.tsx")).lower())
sq = lambda s: re.sub(r"\s+", " ", s).strip(); ok = True
if sq(" ".join(g["text"] for _, g in segments())) != SAY: ok = False; print("NARRATION differs from brief")
srt = sq(re.sub(r"\d+\n[\d:,]+ --> [\d:,]+\n", "", (OUT / "the-luggage-that-went-on-its-own-holiday.srt").read_text()))
if srt != SAY: ok = False; print("SRT differs:", srt)
src = {f.name: f.read_text() for f in (ROOT / "src").rglob("*.tsx")}; allsrc = sq(re.sub(r"<br\s*/>|\{' '\}|</?[a-zA-Z][^>]*>", " ", " ".join(src.values())))
REVEALS = " ".join(" ".join(re.findall(r'text="([^"]+)"', t)) for t in src.values())  # lines split over consecutive <Reveal>s
norm = lambda s: re.sub(r"[^a-z]", "", s.lower())
for c in COPY:
    if norm(c) not in norm(allsrc) and norm(c) not in RAW and norm(c) not in norm(REVEALS): ok = False; print("MISSING on screen:", c)
for n, t in src.items():
    lit = " ".join(re.findall(r">([^<>{}=;]{3,})<", t)) + " " + " ".join(re.findall(r"['\"]([A-Z][A-Za-z ,.?!:]{3,})['\"]", t))
    for m in re.findall(r"(?i)\b(approved|claim|payout|reimburs\w*|refund|guarante\w*|FWD|Chubb|Swissair|SGD|CHF|EUR|cash)\b|[$€£]\s?\d", lit): ok = False; print("BANNED in", n, m)
print("COPY:", "PASS" if ok else "CHECK"); sys.exit(0 if ok else 1)
