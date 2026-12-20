# 東港迎王 v2 架構

第一階段：以 Astro 建立新架構與 4 種樣板（首頁、一科迎王總覽、八天祭典單日、角頭頁），部署在
`/donggang-wangye/v2/` 與舊站並存預覽。內容資料仍直接 import 上層的舊 `.mjs` 模組，不複製內容。

## 資訊架構

讀者用三條路進入，再加兩個橫向入口：

| 入口 | 網址 | 合併了舊站哪些頁 |
|---|---|---|
| 時間：一科迎王 | `/v2/festival/` | guide.html、overview.html、rituals.html、guide/pre-festival.html |
| 時間：八天祭典 | `/v2/festival/day-1/` … `day-8/` | guide/1–8.html |
| 人：七角頭總覽 | `/v2/people/jiaotou/` | neighborhoods.html ＋ carriers.html（七角頭卡片、2027 職務、1952 年起歷科職務對照表） |
| 人：七角頭 | `/v2/people/jiaotou/<slug>/` | neighborhoods/<slug>.html ＋ carriers/<slug>.html（同一角頭的地方史與轎班史合為一頁） |
| 人：職務與陣頭 | `/v2/people/…`（第二階段） | roles、troupes 相關頁 |
| 地方 | `/v2/places/`（第二階段） | map.html、各地點頁 |
| 認識迎王 | `/v2/about/`（第二階段） | about.html、about/*.html |
| 觀禮指南 | `/v2/visit/`（第三階段） | 觀禮須知 |

第一階段還沒做的入口，導覽列先連回舊站對應頁。

## 舊 → 新網址

`src/lib/data.mjs` 的 `route()` 是唯一的對照表，內文 HTML 的站內連結也經過它轉換：

- `/`、`/index.html` → `/v2/`
- `/guide/N.html` → `/v2/festival/day-N/`
- `/guide.html`、`/overview.html`、`/rituals.html`、`/guide/pre-festival.html` → `/v2/festival/`（保留 #錨點）
- `/neighborhoods.html`、`/carriers.html` → `/v2/people/jiaotou/`
- `/neighborhoods/<slug>.html`、`/carriers/<slug>.html` → `/v2/people/jiaotou/<slug>/`
- 其餘 → 舊站原網址

第二階段正式切換時，舊網址要各輸出一個 meta refresh ＋ canonical 的轉址頁，對照表沿用 `route()`。

## 檔案

- `src/lib/data.mjs`：從舊模組整理出樣板要用的資料（角頭、十三程序、八天、專文）。
- `src/layouts/Base.astro`：head（noindex、canonical、OG、JSON-LD）、導覽、麵包屑、頁尾。
- `src/styles/global.css`：設計 token 與共用元件。
- `scripts/prepare-assets.mjs`：把 `raster-art-data.mjs` 的插圖轉成 `public/art/*.webp`（建置產物，不進版控）。
- `scripts/subset-font.mjs`：建置後依實際用字產生 `dist/fonts/huninn.woff2`。

## 建置與預覽

```bash
cd site-v2 && npm install && PYTHON=python3 npm run build
```

`dist/` 的內容放進 gh-pages 的 `v2/` 資料夾，不動舊站檔案。

## 已知待辦（第二階段）

- 字型子集 286KB：改為依頁面或依區塊分割（舊站作法），或只對標題用 Huninn、內文用系統字。
- 其餘樣板：職務、陣頭、地點、專文、觀禮指南。
- 舊網址轉址頁、sitemap；開放索引前維持全站 noindex 與 robots Disallow。
