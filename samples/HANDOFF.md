# CNY 2027 Hamper Images — Local Handoff (run on Ray's Mac, model: sonnet)

Goal: for each hamper below make 2 images (Front, Diagonal): PhotoRoom cutout of the product from the raw ARW, placed on the approved red-gold background, with title + contents caption at the bottom. Workbook is the source of truth for titles and contents. Do not claim delivery until each upload is re-listed in Drive and checked.

## Already decided (by Ray)
- Source of truth: `/Users/RayVern/Downloads/2027 CNY Hamper Costing.xlsx` (Sheet3 = hampers, Sheet1 = 福/禄/寿). Same file in Drive: `1KCOB0M7NdnDZLK8zDy4TKt89KIPF899_`.
- Do NOT match item-by-item against online photos. Group raw photos by hamper, pick one front + one ~45° diagonal, propose a table, Ray approves once.
- Row 48 block (Sheet3 A48:D67) is titled **马上有财**. 福, 禄, 寿 are IN scope.
- Background default: `Luxurious Chinese New Year Red-Gold Backdrop-2.png` (Drive `1GRyIrpvKl0K6fX4P0Kvdvh0QvWawpx0f`, folder `1BgDTzkJqt3YRCwxaAonGen-WLAdB9EX5`).
- Caption: title (gold) + contents (cream), bottom band. Sample approved layout pending Ray: `samples/羊羊聚财_Front_SAMPLE.png`. Script: `samples/compose.py` (Pillow; `compose(bg, cutout_png, title, items, out)`; needs Noto CJK fonts; on Mac change the two font paths).

## Hampers (13 titled + check) — contents come from the workbook cells, recheck before captioning
大发羊财 A2 · 羊羊迎春 F2 · 羊羊报喜 K2 · 羊羊大吉 K13 · 羊羊聚财 A13 · 羊羊吉祥 F13 · 羊羊富贵 A29 · 羊羊如意 F29 · 马上有财 A48 · 羊羊呈祥 F48 · 羊羊献瑞 A69 · 福 (Sheet1 A2) · 禄 (Sheet1 A13) · 寿 (Sheet1 A29).
Some rows lack a Chinese name (e.g. Jacob Creek wine, Kujira whiskey, 西施 bak kwa in some blocks, $38 items): use the English name or mark them for Ray to confirm. Do not invent.
羊羊聚财 draft caption (checked against A13:D26): 日本威士忌｜鸟笼｜天马清汤鲍鱼｜李锦记即食佛跳墙｜马上好运即食燕窝×2｜鸡精×2. Existing PhotoRoom cutout for it: generationId `gen_f80bdf35-65d8-4246-91b1-ba0d16aa76c5` (from DSC09854.ARW; do not pay again).
The workbook embeds 9 last-year (马) hamper photos with the same contents (xl/media/image1-9.jpeg); use them as a visual key when mapping raws to hampers (e.g. 马运昌隆 $138 = 羊羊聚财).

## Raw sources (ARW > 10 MB, so the cloud connector cannot read them; read locally)
- Drive `CNY Hamper Raw` `13ZMWZh81gRN6WN3Ih3EretsanQLdWEOL`: 164 ARW (DSC00001–DSC09999 range), 16 PSD, 35 XMP. Ray also copied some ARWs into Drive `Hamper JPEG Export` `1RcI7pARDiSeD6a0yh1AOxDdaS07Vt7ce` (DSC09863–09879, 09967, 09970 …): likely the hamper shots he wants used — start there. Use the local copies on the Mac.
- `CNY 2026 Hamper Packaging Photos` `1C4r2rQ9a-U-WFmTavBqegQH9XcUx2FRK`: packaging/accessory JPEGs, not hampers.
- Use `rawpy.extract_thumb` (embedded full-size JPEG) rather than developing the RAW.

## Steps
1. Inventory the ARWs in Ray's export folder, make contact sheets, group by hamper.
2. GATE: show Ray a table: hamper | front file | diagonal file | confidence. No images before approval.
3. PhotoRoom cutouts (connector `generate_remove-background`; upload via prepare_image_upload → complete_image_upload; cache generationIds). Confirm credit spend with Ray first (~2 per hamper).
4. Compose with `samples/compose.py`; same layout for every image.
5. GATE: Ray approves the 羊羊聚财 sample layout (before batch).
6. Batch; QA each at 100% (clean cutout edges, caption matches workbook, nothing overlaps the band, readable at 600 px).
7. Upload to Drive Output `1-QE616QL-EllGMqZCDkdVx_ZZ1GxsnFr` → new folder `V3 CNY2027 Hampers/<product type>/`; names `Hello_Seasons_CNY2027_<Pinyin>_Front|Diagonal.png`; never overwrite; re-list to verify counts/sizes.
8. Report: hampers done, total photos, Output link, QA status, blockers.

Full original plan: `samples/PLAN.md`.
