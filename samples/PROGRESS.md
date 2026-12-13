# V5 progress (bookmark) — update + push after every image

Gates: G1 assets [todo] · G2 pilot look [todo]

| # | Folder | Image | Status | Sources | Photoroom gen IDs | Output | Drive ID |
|---|---|---|---|---|---|---|---|
| 1 | $98 | YangYangJiXiang_Front (pilot) | todo | | | | |
| 2 | $98 | YangYangJiXiang_Diagonal | todo | | | | |
| 3 | $28 | Fu_Front | todo | | | | |
| 4 | $28 | Fu_Diagonal | todo | | | | |
| 5 | $138 | YangYangJuCai_Front | todo | | | | |
| 6 | $138 | YangYangJuCai_Diagonal | todo | | | | |
| 7 | $168 | YangYangFuGui_Front | todo | | | | |
| 8 | $168 | YangYangFuGui_Diagonal | todo | | | | |
| 9 | $168 | YangYangRuYi_Front | todo | | | | |
| 10 | $168 | YangYangRuYi_Diagonal ("3rd image") | todo | | | | |
| 11 | $198 | YangYangXianRui_Front | todo | | | | |
| 12 | $198 | YangYangXianRui_Diagonal | todo | | | | |
| 13 | $248 | YangHangQiFan_Front | todo | | | | |
| 14 | $248 | YangHangQiFan_Diagonal | todo | | | | |
| 15 | $288 | YangYangChengXiang_Front | todo | | | | |
| 16 | $288 | YangYangChengXiang_Diagonal | todo | | | | |
| 17 | $38 | DaFaYangCai_Front (disclaimer) | todo | | | | |
| 18 | $38 | DaFaYangCai_Diagonal (disclaimer) | todo | | | | |
| 19 | $38 | YangYangDaJi_Front (new) | todo | | | | |
| 20 | $38 | YangYangBaoXi_Front (new) | todo | | | | |
| 21 | $48 | YangYangYingChun_Front (new) | todo | | | | |
| 22 | Sheet1 $98 | Lu_Front (new) | todo | | | | |
| 23 | Sheet1 $198 | Shou_Front (new) | todo | | | | |

Resume: `claude --model sonnet` → "Resume samples/PLAN_V5.md from samples/PROGRESS.md"

## 13 Dec update (cloud session)
Workbook was re-sent and CHANGED (use the new one: Drive upload `costing_v2`). Changes: 天马→天皇 abalone, 海之蓝白酒(480ML) replaces Kujira in 呈祥 (flag resolved), 法国白葡萄酒 + 茶叶 added, candy removed in several, 聚财 & 吉祥 now list 鸟笼 (Birdcage). Captions regenerated from it (samples/v5tools/caps.py).
Workbook still says 天马 for 聚财 and $248 block; images use 天皇 everywhere (confirm with Ray).

DONE (interim set, Drive folder 1Xdr36ITeFYKv7sVpmZLyUAfa06ORMFuF, 18 files): new workbook captions + disclaimer strip on all V4 images; 羊航起帆 title on both $248 images. Tools: samples/v5tools/{cap,title,caps}.py (Pillow/OpenCV, deterministic).
STILL TODO (needs raw assets on Mac): $28 new box; $98/$168/$198 flower removal + birdcage; $138 rescale; $168 box rebuild; $248 A2 box + gold bar + flower removal; $288 海之蓝 swap; new 报喜/大吉/迎春/禄/寿 images.
Note: interim title/caption edits will be overwritten if Mac re-renders from V4; re-run cap.py last on every final image.
