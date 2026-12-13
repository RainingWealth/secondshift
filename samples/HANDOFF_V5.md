# V5 handoff → local Claude Code on Ray's Mac (run with Sonnet)

Read first: samples/PLAN_V5.md (full plan), samples/PROGRESS.md (bookmark, incl. 13 Dec update), samples/v5tools/ (cap.py caption+disclaimer, title.py retitle, caps.py captions from NEW workbook).

## State
- V4 set: Drive 1C20UGpvschXs97_078xt8Vie0HPQoDCA (3000x2000 PNG, per-price folders). Never overwrite.
- Interim V5 (new workbook captions + 羊航起帆 title + disclaimer, no prop edits): Drive folder 1Xdr36ITeFYKv7sVpmZLyUAfa06ORMFuF (18 files).
- Workbook = source of truth, NEW version (Ray re-sent 13 Dec; Drive copy in Raw folder 1S3mmMQphy5Wdv2gvTsK5CmL8oeSutG51 may be old: ask Ray to re-upload or use the local file). Captions already in samples/v5tools/caps.py.
- Raw ARWs: Drive 13ZMWZh81gRN6WN3Ih3EretsanQLdWEOL (>10MB, read locally with rawpy extract_thumb). JPEG Export 1RcI7pARDiSeD6a0yh1AOxDdaS07Vt7ce. Packaging photos 1C4r2rQ9a-U-WFmTavBqegQH9XcUx2FRK (gold bar).
- Ray's 5 attachments (re-send in session): 1 open red tassel box top-down w/ 4 jars; 2 closed box; 3 海之蓝 box+bottle; 4 new 羊羊得亿 cookie jars; 5 天皇牌 abalone cans "Abalone Full".

## Ray's edits (remaining)
- $28 福: replace box with attachment 1 (top-down), keep contents as V4.
- $98 吉祥: remove all trace of old cage + peonies; add raw-folder bird cage (flowers removed) on LEFT, touching product OK, scaled to fit.
- $138 聚财: product ~90%; left sheep decor smaller + further left (half cut off OK).
- $168 富贵 Front: remove all flowers (peonies + red berries); remove left decor; move the 2 candy boxes to left; add bird cage; rebuild box covered by flowers (西施 bak kwa) from raw photo. "3rd image in folder" = probably YangYangRuYi_Diagonal: CONFIRM with Ray; same edits.
- $198 献瑞: remove peonies; add bird cage.
- $248 羊航起帆: remove flowers; remove tilted gold box, put original gold bar (packaging folder) leaning on basket front; "remove Kujira, add A2 box" (Kujira not visible in V4 $248; ask Ray what A2 is).
- $288 呈祥: swap Kujira box for 海之蓝 (attachment 3).
- NEW: 羊羊大吉 (workbook image8) & 羊羊报喜 (image9): cookie→one new-label jar (att. 4), abalone→att. 5 can, wine bottle outside bag from raw folder (different wine each). Also 羊羊迎春, 禄 $98, 寿 $198 (no photos yet: propose bases at G1).
- Disclaimer + captions on every image: run samples/v5tools/cap.py LAST on each final PNG.

## Rules
Original product pixels only (AI only to remove/fill; paste labels back). No couplets, no horse imagery, no third-party products. PhotoRoom: confirm credit spend first; param is generation_id. Max 2 subagents. No client images or Drive-ID manifests committed. Commit+push PROGRESS.md after every image. If usage limit hits: update PROGRESS.md, push, tell Ray the resume line.

## Gates
G1: one table of chosen raw files + thumbnails + "3rd image" + "A2 box" + bases for 迎春/禄/寿 + credit estimate → wait for Ray. G2: pilot $98 Front look → wait. Then batch, upload to V5 folder (re-list to verify), report.
