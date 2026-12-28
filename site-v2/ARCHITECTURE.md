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
| 時間：專題與十三程序細節 | `/v2/festival/<slug>/` | guide/<專題>.html（8 篇）、rituals/*.html（4 篇） |
| 人 | `/v2/people/` | （新）七角頭、職務、陣頭三個入口 |
| 人：職務 | `/v2/people/roles/`、`/v2/people/roles/<slug>/` | people.html、people/*.html（含大總理、副總理名單）、troupes/group-dahan-music.html |
| 人：陣頭與藝陣 | `/v2/people/troupes/`、`/v2/people/troupes/<slug>/` | troupes.html、troupes/*.html（6 篇陣式專文＋20 支陣團，名錄可篩選） |
| 地方 | `/v2/places/` | 25 個已核對座標的地點，附導航；互動地圖 map.html、city-lab.html 仍用舊頁 |
| 認識迎王 | `/v2/about/`、`/v2/about/<slug>/`、`/v2/about/kings/` | about.html（十三則典故）、about/*.html、kings.html |
| 觀禮指南 | `/v2/visit/` | 觀禮須知 |

第二階段起舊站所有內容頁都已搬入 v2；只有三張互動地圖（map.html、neighborhoods.html#map-reading 的繪本地圖、city-lab.html）仍連回舊站。

## 舊 → 新網址

`src/lib/data.mjs` 的 `route()` 是唯一的對照表，內文 HTML 的站內連結也經過它轉換：

- `/`、`/index.html` → `/v2/`
- `/guide/N.html` → `/v2/festival/day-N/`
- `/guide.html`、`/overview.html`、`/rituals.html`、`/guide/pre-festival.html` → `/v2/festival/`（保留 #錨點）
- `/neighborhoods.html`、`/carriers.html` → `/v2/people/jiaotou/`
- `/neighborhoods/<slug>.html`、`/carriers/<slug>.html` → `/v2/people/jiaotou/<slug>/`（#section-N → #pN／#cN，#career-history → #history）
- `/guide/<專題>.html`、`/rituals/<slug>.html` → `/v2/festival/<slug>/`
- `/people.html`、`/people/<slug>.html` → `/v2/people/roles/…`
- `/troupes.html`、`/troupes/<slug>.html` → `/v2/people/troupes/…`
- `/about.html`、`/about/<slug>.html`、`/kings.html` → `/v2/about/…`
- 其餘（互動地圖）→ 舊站原網址

文章頁保留舊站的 `#section-N` 段落錨點。

轉址頁由 `scripts/redirects.mjs` 產生（正式切換時用）：

```bash
node scripts/redirects.mjs --check          # 檢查 90 個舊網址都對應到 dist/ 內存在的頁面與錨點
node scripts/redirects.mjs <輸出資料夾>      # 產生 noindex＋canonical＋meta refresh 轉址頁，並換算舊錨點
```

## 檔案

- `src/lib/data.mjs`：從舊模組整理出樣板要用的資料（角頭、十三程序、八天、專文）。
- `src/layouts/Base.astro`：head（noindex、canonical、OG、JSON-LD）、導覽、麵包屑、頁尾。
- `src/styles/global.css`：設計 token 與共用元件。
- `scripts/prepare-assets.mjs`：把 `raster-art-data.mjs` 的插圖轉成 `public/art/*.webp`（建置產物，不進版控）。
- `scripts/subset-font.mjs`：粉圓只用於標題、導覽、按鈕；內文用系統字。產生兩層子集：共用 `fonts/huninn.woff2`（約 46KB）＋每頁補字 `fonts/p/<hash>.woff2`（中位數約 6KB），寫進各頁 `<head>`。
- `src/components/Article.astro`：所有專文共用的樣板（段落、清單、人物圖卡、事實表、延伸閱讀、上下篇）。
- `src/components/Cards.astro`：目錄頁的文章卡片。
- `src/lib/places.json`：由 prepare-assets 從舊站 `home-map.mjs` 輸出（該模組會讀檔，不能被打包）。

## 建置與預覽

```bash
cd site-v2 && npm install && PYTHON=python3 npm run build
```

### 部署位置（`deploy.mjs`）

| 模式 | 新版 | 舊站 |
|---|---|---|
| 預設（預覽） | `/donggang-wangye/v2/` | `/donggang-wangye/` |
| `DEPLOY=live`（正式，2026-12 起） | `/donggang-wangye/` | `/donggang-wangye/v1/`（封存，互動地圖仍在這裡） |

正式部署：`bash site-v2/scripts/stage-live.sh <資料夾>` 組出 gh-pages 根目錄的完整內容（新版、`v1/` 舊站封存、轉址頁、robots.txt、.nojekyll），再整份取代 gh-pages。

轉址頁（`DEPLOY=live node scripts/redirects.mjs <資料夾>`）：
- 舊站 90 頁 → 新版對應頁，舊錨點（`#section-N`、`#festival-days` 等）在瀏覽器端換成新錨點。
- `map.html`、`city-lab.html` → `v1/` 封存版。
- 預覽網址 `/v2/…` → 根目錄同一頁。
- 不覆蓋已存在的檔案（舊 `/index.html` 與新版首頁同位置，保留新版首頁）。

## SEO 與結構化資料

- 每頁：`WebSite` + `Organization`（`#org`，作為 Article 的 author/publisher）+ `BreadcrumbList`（首頁除外）。
- 專文與日別頁：`Article`（含 `dateModified` = 建置日）；目錄頁：`CollectionPage`／`ItemList`；一科迎王總覽列出十三道程序與八天；歷科大千歲：`Dataset`；地方：地點 `ItemList`；觀禮指南：`Article` + `FAQPage`。
- `Event`：只在 `src/lib/data.mjs` 的 `festival2027.startDate` 填入正式日期後，於首頁與觀禮指南輸出；日期未公告前不輸出，避免結構化資料警告。
- `scripts/sitemap.mjs` 在建置最後產生 `dist/sitemap.xml`（排除轉址頁）。切換到根目錄時以 `SITEMAP_BASE=/donggang-wangye` 執行。
- 預覽期間全站 noindex，robots.txt 不引用 sitemap；開放收錄時三件事一起改：移除 Base.astro 的 robots meta、robots.txt 改 Allow 並加 `Sitemap:`、到 Search Console 提交。

## 已知待辦

- 開放收錄（見上）：使用者確認前維持 noindex 與 robots Disallow。
- 互動地圖整合進新版後，`v1/` 封存可移除，`map.html`／`city-lab.html` 轉址改指向新版。
- 互動地圖整合進 v2。
