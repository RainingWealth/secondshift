# CNY27 project + workflow handoff (Hello Seasons / Simon)
Start here. Companion files: `SKILL_HANDOFF.md` (scripts, env knobs, commands, fonts, Photoroom mechanics, Drive IDs), `HANDOFF.md` (older state + recipes), `NOTES.md`, `prompts.md`, `BATCH_BRIEF.md`. Branch `claude/practical-fermat-6wsfkj`, push only (no base branch, no PR). Never commit client images or Drive-ID manifests; `work/` and `out/` are gitignored and die with the container.

## 1. Project in one paragraph
Ray (agency lead, BNI/referral business) redesigns the product-photo backgrounds for client Simon's Hello Seasons CNY 2027 (Year of the Goat 羊年) hampers. v1 = ~72 JPGs (1536x1024, 3:2) of product cut-outs on one stock living room with big gold 对联 couplets, a wine display and floating products. Client rejected that. v2 (shipped to Drive) = crimson/gold look, AI-restaged. Ray then took over art direction and moved to a bright "modern home" scene with a hero product, supporting products, and a gold brush-calligraphy caption. Ray is the only decision maker; he gives tiny, fast, visual edits.

## 2. People, roles, tools
- Ray: art director, answers in short fragments or filenames, attaches photos in chat. Simon: end client (feedback came as WhatsApp screenshots, 22 and 24 Nov).
- Model roles: Opus plans, Sonnet executes and does bulk viewing/uploading. Codex CLI was meant to go first but is unreachable (footer on deliveries `via Claude (Codex unreachable)`; use your own tool name).
- Tools: Photoroom MCP (remove-background, subject-edits) for AI image ops; Google Drive connector for sources and delivery; Python (Pillow, OpenCV) in the container for all deterministic compositing; ImageMagick for PSD flatten; Playwright not needed.

## 3. History (what exists)
1. v1 critique + plan: no couplets/horse/third-party items, products grounded with shadows, labels exact.
2. Look-dev: hero 喜气羊羊 (3 bags + 4 abalone cans). Learned: AI restage garbles labels and re-renders products, so ORIGINAL pixels are pasted back (`restore.py`, `place_front.py`).
3. Batch v2: 66 SKUs through Photoroom restage + restore; two re-run waves (text-free props, doubled products); contact-sheet QA; uploaded to Drive `1sySWi96xObtD7NqiKh7aOFb594nufAsI` with `v2_changelog.txt`. Known: BCC07232/07251/07261 may look doubled; DSC02232/02241/DSC06370 small/offset.
4. Ray's own look (current): Background 1 modern home + products + caption. Iterations on the hero 喜气羊羊: product pushed back/bigger, blended, caption on top, brush font iterations (too crooked -> straight; too thick -> thin tapered; many colours -> one; English/stamp removed; finally gold with crimson outline and wall darkening), cans vs bags size ratio (cans ~73% of bag height).
5. Box project: Ray's orange box (box9) as hero, caption 羊羊得亿, background hamper (DSC00001) moved left/right/upright/blended, then replaced by two red candy boxes (Reference 18.47.13) on the left; then cookie jars: first cropped 4 jars from the open cookie-box photo (round lids reconstructed), then Ray switched to the clean standalone jar DSC09963, four copies in front of the box, sized to the box width, warm graded and shadowed. Latest file `CNY27_v5_box_jars_candy.jpg` (local only, rebuild with the command in `SKILL_HANDOFF.md`).
6. Latest open feedback: "the cookie looks fake, make it more natural".

## 4. The workflow (follow this loop)
1. **Intake.** Read Ray's message literally. Images he pastes live in `/tmp/.../images/N.png`; files he attaches land in `/root/.claude/uploads/<session>/`. Drive links = folders: list them (`search_files parentId=...`), do not guess which file. If two readings are plausible and it changes the result, ask ONE short question (`AskUserQuestion`, 2 options, recommended first). Ray answers with filenames or "Opposite".
2. **Source.** Drive downloads >10 MB fail: ask for an attachment. ARW: take the longest embedded JPEG (about 2768x1848); check orientation. PSD: ImageMagick. Download images once, keep local copies, view at reduced size.
3. **Cut-out.** Photoroom upload -> remove-background (1 credit) -> fetch at once -> tighten bbox with alpha>100. Clear/transparent items (PET jars) need manual masks or a clean standalone photo. Note generationIds so cut-outs can be refreshed free.
4. **Composite deterministically** with `hero_bg.py` (+ `behind.py` for background decor, `jars_combo.py` for jar rows, `hero_a.py` for bags+cans). No AI restage for anything with labels. Use AI (subject-edits) only to make a new backdrop or a whole-scene look, never to touch the product.
5. **Blend checklist.** Colour grade to the scene (warm), per-item contact + cast shadow, reflection on glossy tables, slight blur + grain to match the soft background, depth stagger, orange bounce on transparent/glossy items, avoid identical duplicates.
6. **QA at reduced size.** View once (<=1500px; crop to the caption band for lettering). Check: product complete and unchanged, labels legible, no doubled/ghost box, nothing cut by another object (Ray hates a box edge cutting the gold ingots), caption legible and not overlapping product, no third-party brand, no couplets/horse. Fix before sending.
7. **Deliver.** Overwrite the same filename unless a new variant name is needed (`..._v4_`, `..._v5_`), then `SendUserFile` (render) with a one-line caption. Reply: what changed in 2-4 lines + one honest caveat (what a real limit is, e.g. "four identical jars"). No preamble, no recap.
8. **Persist.** Commit scripts/text only, push. Update the handoff docs when the look changes.
9. **Bulk later.** If Ray approves the new look for the other ~66 SKUs: per SKU remove-background from the v1 JPG -> `cutclean.py` -> `hero_bg.py`. 2 subagents max in parallel (5-hour usage limit hit with 3), contact sheets of <=12 thumbnails for QA, Drive upload by a cheap subagent.

## 5. Edit request -> action (Ray's vocabulary)
- "bigger / scale up / smaller": `SC` (hero width) or `HH`/`HW` (decor), `CAP_SZ` (caption), `BH`/`CH` in `hero_a.py` (bag vs can size).
- "move back / closer to the camera": `BASE` (table y of the lowest point; higher = further back).
- "left / right / closer to the box": `LEFT`/`CX`/`DX`.
- "tilt / slant to the front / standing upright": `behind.py` `UPRIGHT`, `TILT`, `TOP` (top wider = leans toward camera).
- "blend more / looks fake": lower `CTR`/raise `HAZE` only if he wants it faded; he explicitly wants original colour and richness, so blend with shadows, grade, blur, grain, reflections instead. Remove identical duplicates, add depth.
- "more visible / contrast" (caption): `GOLD`, `OUTW`, halo strength; keep one colour.
- "more calligraphy / wilder / closer to the reference": change `FONT` (Zhi Mang Xing chosen; Long Cang for 喜), `BOLD` (lower = thinner), `RAG`/`RAG2`/`INT` (rough edges, dry streaks), `SY` (stretch).
- "remove X": inpaint (`FIX`/`INPAINT`) or drop the layer; if X is a client-sensitive item (wine bottle) say so.
- "restart": rebuild from the source files, not from the last composite.

## 6. Delegation and token rules
Subagents (Sonnet) for: bulk image viewing, Drive uploads (~70 `create_file` calls), batch Photoroom runs. Keep Photoroom spend visible and one attempt per SKU. Never read full-size images; contact sheets only. Keep shell output quiet. Do not poll background agents; wait for the notification. A subagent that ends without a report: read its manifest/output files instead.

## 7. Pitfalls already hit
Photoroom upload URL expires in 300 s (PUT immediately); download links ~5 min. AI restage doubles the product or recolours it (score <0.45); pasting the original over it leaves the AI product peeking out if shapes differ, so either cover it fully or inpaint it away first. `getbbox()` on a Photoroom PNG includes stray alpha, use alpha>100. `restore.py` only works from `cny27/work`. Classifier denies committing client images or Drive-ID manifests. Fonts must be re-downloaded in a fresh container. A fresh container has none of `work/`, `out/`, the uploads, or cut-outs.

## 8. Open items
Natural-looking jars (needs other shots of the jar, e.g. DSC09962/09964, from Ray); tassel pokes out under jar 3; decide whether the Background-1 look replaces the crimson v2 look for all SKUs; 大发羊财 hero needs Ray's photo of the filled red window box; 12 skipped multi-SKU/empty shots + group shot DSC06384; three flagged v2 outputs; v3-v5 images not on Drive (ask before uploading).
