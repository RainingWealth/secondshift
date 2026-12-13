# CNY 2027 Hampers — V5 revision plan (Opus plans, Sonnet executes on Ray's Mac)

## Context
The V4 set is already in Drive: `Output / V4 CNY2027 Hampers` (`1C20UGpvschXs97_078xt8Vie0HPQoDCA`), with one folder per price and Front/Diagonal images at 3000×2000. Each V4 image has a scene background, side decor, a gold title and a caption band.

Ray reviewed V4 and sent edits per hamper (13 Dec). He also wants:
- two missing hampers added (羊羊报喜, 羊羊大吉);
- the workbook's remaining hampers made too;
- a disclaimer on every image.

Execution runs in a **local Claude Code session on Ray's Mac** (Ray chose this). Only the Mac can read the raw ARWs (over 10 MB), and the new props (bird cage, wines, gold bar, boxes) are in the raw folders. The Mac session picks the exact source files and Ray confirms them in one table.

Hamper ↔ price ↔ V4 folder: the mapping in the V4 Drive folders is correct (Ray confirmed).

## Fixed rules (all images)
- **Never overwrite V4.** Write to a new `Output / V5 CNY2027 Hampers / <same price folders>`, using the same file names.
- **Product pixels must stay original.** AI may be used to remove things (flowers, whisky) or to fill gaps. Every product label is then pasted back from the original pixels. AI rewrites lettering, which garbles labels.
- **Disclaimer on every image.** Add one small line under the caption band, cream, about 26 px at 3000 px wide: 「图片仅供参考，实际商品或因供货情况而有所调整，并以同等价值商品替换。」 followed by "Images for illustration only; items may change subject to availability and will be replaced with items of equal value."
- **Workbook items:** the caption contents still come from the workbook. Only the title changes for 羊航起帆.
- **Client rules (Simon):** no couplets (对联), no horse imagery or horse-year phrases, no garbled lettering.

## Technique (one pipeline, reused for every edit)
1. **Prefer layers over the flat PNG.** If the Mac still has the V4 working files (scene background, hamper cut-out, decor, caption), edit those layers. If only the flat PNG exists, rebuild the image:
   - **Scene:** V4 PNG with the hamper and decor masked out, inpainted (OpenCV `inpaint` plus grain).
   - **Hamper:** Photoroom `generate_remove-background` on the hamper's source photo (ARW preview via `rawpy.extract_thumb`).
   - **Decor, title, caption:** re-placed with the V4 positions and fonts.
2. **Removing an object** (flowers, whisky, gold-bar box, bird cage):
   - Mask it on the hamper cut-out layer. Where the object only covers background, set alpha to 0 and the scene shows through.
   - Where it covers another product, rebuild that product from its own clean photo (remove-background, then paste in position with matching perspective, grade and shadow).
   - Only if there is no clean photo: Photoroom `generate_subject-edits` with the prompt "remove the [object], keep everything else identical", then paste the original pixels back everywhere outside the object mask.
3. **Adding an object** (bird cage, wine, gold bar, cookie jar, abalone can, 海之蓝, box): cut it out with remove-background, place it, then apply grade, contact shadow and a reflection on glossy tables.
4. **Moving or rescaling decor:** move the layer only; re-shadow it; letting it crop at the frame edge is fine.
5. **QA each image at reduced size:** no leftover petals or stems, no ghost outlines, labels legible and unchanged, nothing overlaps the caption, the disclaimer is legible.

## Per-hamper edits (Front and Diagonal unless noted)
| Folder | Hamper | Edit |
|---|---|---|
| $28 | 福 | Replace the burgundy box with Ray's red tassel gift box: the open box from attachment 1, top-down view like that photo. Keep V4's contents (2 lion-label jars, 2 cookie jars, ang pao) in its 4 compartments. The Diagonal can use the closed-box photo (attachment 2) with one jar beside it. |
| $98 | 羊羊吉祥 | Remove every trace of the V4 bird cage and peonies. Take the bird cage from the raw folder and remove its flowers too. Place it on the left side of the product; it may touch the product. Scale it to fit the frame. |
| $138 | 羊羊聚财 | Scale the hamper down slightly (about 90%). Scale the left sheep 福 ornament down and move it further left; half off-frame is OK. |
| $168 | 羊羊富贵 | **Front:** remove all flowers (peonies and red berries); remove the left sheep ornament; move the 2 candy boxes (顺风顺水 / 大大大利) to the left side; add the bird cage from the raw folder; rebuild the box the flowers covered, from its raw photo (西施 bak kwa box). |
| $168 | "3rd image in this folder" | Apply the same edits. In Drive's order, the 3rd file in `$168 Hamper` is `YangYangRuYi_Diagonal`; confirm at gate G1. |
| $198 | 羊羊献瑞 | Remove the peonies; add the bird cage (same treatment as above). |
| $248 | 羊航起帆 | Change the title from 马上有财 to **羊航起帆**. Remove the Kujira whisky if present (check the Diagonal) and put "A2 box" in its place. Remove the flowers. Remove the tilted gold "Wish You Rich" box and put the **original gold bar** from Raw 2 (`1C4r2rQ9a-U-WFmTavBqegQH9XcUx2FRK`) in front of the hamper, leaning on the basket. |
| $288 | 羊羊呈祥 | Replace the Kujira whisky box with **海之蓝** (attachment 3; the box plus bottle, as in the photo). The caption item "Kujira Whiskey（700ML）" becomes 海之蓝. Flag this to Ray, because the workbook still says Kujira. |
| $38 (new) | 羊羊大吉 | Base: the workbook's embedded photo for 羊羊大吉 (`xl/media/image8.jpeg`, red bag). Replace the cookie jar with ONE of the new-label jars from attachment 4 (羊羊得亿 label). Replace the abalone with the "Abalone Full" can (attachment 5, 天皇牌 can). Stand a wine bottle (from the raw folder) outside the bag to show it. Use the V4 $38 scene, decor, title and caption style. |
| $38 (new) | 羊羊报喜 | Same as 羊羊大吉, with base `image9.jpeg` (orange bag) and a different wine from the raw folder. |
| $38 / $48 / Sheet1 | 大发羊财, 羊羊迎春, 禄 ($98), 寿 ($198) | Ray said make all of them. 大发羊财 exists in V4: only add the disclaimer. 羊羊迎春, 禄 and 寿 have no photo yet: propose a base photo for each at G1 and build it in the V4 style with workbook captions. |
Every other V4 image not listed above (for example the 大发羊财 Diagonal) gets the disclaimer only.

## Execution steps (Sonnet, on the Mac)
0. **Setup:** `git pull` branch `claude/lucid-cray-ql83lf`. Read this file (`samples/PLAN_V5.md`) and `samples/PROGRESS.md`. Install with `pip install rawpy pillow opencv-python-headless openpyxl`. Connect the Photoroom and Drive connectors.
1. **Pull inputs:**
   - all 23 V4 PNGs;
   - Ray's 5 chat attachments (he re-attaches them in the Mac session);
   - the workbook's `xl/media/image8.jpeg` and `image9.jpeg`;
   - any V4 working layers found on disk.
2. **Pick assets.** Scan the ARW previews in `CNY Hamper Raw` (`13ZMWZh81gRN6WN3Ih3EretsanQLdWEOL`) and `Hamper JPEG Export` (`1RcI7pARDiSeD6a0yh1AOxDdaS07Vt7ce`) as contact sheets. Find:
   - bird cage (clean, with flowers to remove);
   - 西施 bak kwa box;
   - "A2 box";
   - wine for 大吉 and wine for 报喜;
   - "Abalone Full" (or attachment 5);
   - original gold bar (Raw 2).
3. **GATE G1** (one message to Ray). One table: asset → chosen file plus thumbnail, the "3rd image" reading, base photos for 迎春/禄/寿, and the Photoroom credit estimate. **Do not edit until Ray says yes.**
4. **Pilot:** do $98 羊羊吉祥 Front first, since it exercises removal, a new bird cage and the disclaimer. **GATE G2:** Ray approves the look.
5. **Batch:** the remaining hampers in table order, Front then Diagonal. QA each image. After every finished image, update `samples/PROGRESS.md` (see Bookmarks) and commit and push.
6. **Upload** to `V5 CNY2027 Hampers/<price folder>/`. Re-list each folder and compare counts and sizes. Never touch V4.
7. **Report:** one table (hamper | Front | Diagonal | Drive link | QA note), totals, and open flags (海之蓝 vs workbook, any item that couldn't be rebuilt).

## Bookmarks (usage-limit safe)
- `samples/PROGRESS.md` is the bookmark. It records, per image: status (todo / doing / done / uploaded), the chosen source files, the Photoroom generationIds (so finished cut-outs are reused without new credits), the output path, and the Drive file ID. Commit and push after every image.
- If the session hits its usage limit, it stops cleanly: it finishes the current file write, updates `PROGRESS.md`, and pushes. Then it tells Ray: "Paused at <image>. After reset run: `claude --model sonnet` → `Resume samples/PLAN_V5.md from samples/PROGRESS.md`."
- On resume, skip everything marked done or uploaded and refresh cut-outs with `get_ai_tool_image_result` (no new credit).

## Verification
- After each image: view it at about 1500 px and run the QA list (technique step 5).
- At the end:
  - V5 has the same file count per price folder as V4, plus the 2 new $38 hampers and any new 迎春/禄/寿 images;
  - every image has the disclaimer;
  - the 羊航起帆 title is correct;
  - no flowers remain on $98, $168, $198, $248;
  - Drive re-list sizes match the local files.

## Handoff mechanics (cloud session, after approval)
- Copy this plan to `samples/PLAN_V5.md` and create `samples/PROGRESS.md` with every row set to todo.
- Commit and push to `claude/lucid-cray-ql83lf`, which updates the existing draft PR, RainingWealth/secondshift#1.
- Give Ray the 3 Mac commands. The attachments must be re-sent in the Mac session, because chat attachments don't carry across sessions.
