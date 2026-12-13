# CNY 2027 Hamper Product Images — Execution Plan

## Context
This picks up from the ChatGPT handoff. No finished images exist yet. Each hamper needs two images, a front view and a diagonal view. Each image is a PhotoRoom cutout placed on an approved red-and-gold background, with the hamper title and contents from the 2027 CNY Hamper Costing workbook in a caption at the bottom. Finished images go to the Drive Output folder, sorted into product-type subfolders.

Decisions made in this session:
- **Workbook:** Ray uploads `2027 CNY Hamper Costing.xlsx` to Google Drive. The executor reads it from there. This cloud session can't reach the Mac or Codex.
- **Compositing:** PhotoRoom does the background removal (`generate_remove-background`). A Python/PIL script adds the background and caption, so the layout is the same on every image and can be checked. The web-editor design `image-0` is abandoned; the connector can't open designs.
- **Mapping:** The executor groups the raw photos by hamper, picks one front and one diagonal shot for each, and proposes a workbook title for each. Ray approves the table once. There is no item-by-item photo check.

## Verified assets (Drive IDs)
- Raw 2 folder `13ZMWZh81gRN6WN3Ih3EretsanQLdWEOL`: Sony `.ARW`, about 11 MB each, owned by helloseason2025. Check for sibling "Raw 1" or "Raw 3" folders under the same parent.
- Approved backgrounds folder `1BgDTzkJqt3YRCwxaAonGen-WLAdB9EX5`:
  - `Luxurious Chinese New Year Red-Gold Backdrop-2.png` `1GRyIrpvKl0K6fX4P0Kvdvh0QvWawpx0f`: **default for all**, as in the sample.
  - Others: `background 3.png` `1EEb-CwuaTEx8aRyMbwiNVKnnPQjeEyY-`, `…Display Stage-4.png` `1a0IcrO36XoyAl4SwuNLGmEdMXQVQn1w1`, `…Living Room Celebration-1.png` `1SInbMNLuNrriHIIqBqut_fUaSIP3nyrY`.
- Output folder `1-QE616QL-EllGMqZCDkdVx_ZZ1GxsnFr` contains `V2 Dec 2026` (`1Mku3syYvBS3ojjaetB_0ZpWN_mDnowUP`) and `v2 2026-11-24`. Create a new `V3 CNY2027 Hampers` folder. Never overwrite existing files.
- Existing PhotoRoom cutout, likely the 羊羊聚财 bird-cage hamper (DSC09854): `gen_f80bdf35-65d8-4246-91b1-ba0d16aa76c5`. Reuse it; don't pay to generate it again.
- Prior naming style: `Hello_Seasons_CNY2027_<Pinyin>_<View>.png`.

## Steps

**0. Unblock.** The workbook is already in Drive: `2027 CNY Hamper Costing.xlsx`, ID `1KCOB0M7NdnDZLK8zDy4TKt89KIPF899_`, uploaded 2026-12-11. Download it and parse it with openpyxl. Produce `hampers.json` with fields title_cn, title_pinyin, product_type, and items[] (Chinese names and quantities). If one hamper's items span merged cells or several rows, combine them into one hamper.

**1. Inventory raws (read-only).** List every ARW in the Raw folders. Download each one to the scratchpad. Pull the embedded full-size JPEG preview with `rawpy.extract_thumb` or `exiftool -b -PreviewImage`; this avoids RAW development and keeps the colours as shot. Make a contact sheet of 512 px thumbnails, 6×6 per page, labelled with file names.

**2. Mapping table → Ray approves (gate).** Visually group the thumbnails by hamper. For each hamper, choose the sharpest front shot and the sharpest roughly 45° diagonal shot, and propose the workbook title. Hand Ray one table:

| Hamper (workbook) | Type | Front file | Diagonal file | Confidence |

Mark hampers that appear in the workbook but have no photos, and photos that have no workbook match. **Do not produce any images until Ray approves this table.**

**3. Cutouts.** For each approved file, upload the preview JPEG with `prepare_image_upload` / `upload_image` → `complete_image_upload`, then run `generate_remove-background`, then save the PNG with `get_ai_tool_image_result`. Confirm the credit spend with Ray before the batch runs (about 2 × hamper count). Cache the generationIds in `cutouts.json` so nothing is regenerated.

**4. Composite script** (`/tmp/claude-0/s/520393865898/scratchpad/compose.py`, one function used for every image):
- Canvas: 2000×2000 px, the background scaled to cover the frame and centre-cropped.
- Product: trim the cutout to its alpha bounding box, then scale it to about 78% of the height above the caption band. Centre it horizontally, sitting on the band, with a soft elliptical contact shadow at 25% opacity.
- Caption band: the bottom 18%, a deep-red gradient panel (#7A0A0A → #4A0505) at 88% opacity with a thin gold (#D4AF37) rule on top.
  - Line 1: title in gold, bold CJK font (Noto Serif CJK SC Bold), about 96 px.
  - Lines 2+: contents in cream (#FFF4DC), about 48 px (Noto Sans CJK SC). Items are joined with `｜`, quantities are written `×2`, and lines wrap at about 90% of the width (2 lines max). If a caption needs a 3rd line, shrink the font one step.
- Font: install `fonts-noto-cjk` if it's missing. Check that every glyph renders, with no tofu boxes.
- Export: PNG and a JPEG at quality 92 under 2 MB, named `Hello_Seasons_CNY2027_<Pinyin>_Front|Diagonal`.

**5. Sample gate.** Build 羊羊聚财 Front from `gen_f80bdf35…` first. Recheck the caption against the workbook; the handoff draft was 日本威士忌｜鸟笼｜天马清汤鲍鱼 / 李锦记即食佛跳墙｜马上好运即食燕窝×2｜鸡精×2. Show Ray the sample and get approval on layout, font size and background before running the batch.

**6. Batch.** Run steps 3 and 4 for every approved hamper, front and diagonal.

**7. Upload.** Create `V3 CNY2027 Hampers/<product_type>/` under Output and upload the PNGs with Drive `create_file`. After each upload, re-list the folder and compare the file count and sizes with the local files.

**8. Report.** One table: hamper | front ✓ | diagonal ✓ | Drive link | QA notes. Include the totals, the Output folder link and any blockers (no photo, no diagonal, cutout defects).

## QA checklist (per image, check at 100%)
- The cutout has clean edges, with no leftover raw background, halo or missing parts. Thin or transparent items such as orchids, bottle necks and cage wires get extra attention.
- The caption title and items match the workbook exactly, including quantities.
- Nothing overlaps the caption band, and the text is readable on a phone (check a 600 px downscale).
- The front and diagonal images for each hamper use the same background, scale and caption.

## Executor notes (Sonnet)
- Tools: Drive `download_file_content` / `create_file` / `search_files`, plus PhotoRoom upload, remove-background and get_ai_tool_image_result. Do the work in the scratchpad and never write to the raw folders.
- Find out what's installed first (`python3 -c "import rawpy, PIL, openpyxl"`, `fc-list | grep -i cjk`) and pip/apt-install anything missing.
- If a cutout is poor (for example clipped flowers), try remove-background once more with the full raw-preview JPEG. If it's still poor, flag it in the report rather than hand-fixing it.
