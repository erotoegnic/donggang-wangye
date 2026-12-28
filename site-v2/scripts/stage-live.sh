#!/usr/bin/env bash
# 組出正式網站（gh-pages 根目錄）的完整內容到指定資料夾：
#   根目錄 = 新版（DEPLOY=live）＋ 舊網址／互動地圖／預覽網址的轉址頁
#   v1/    = 舊站封存版（互動地圖仍在這裡）
# 用法：bash site-v2/scripts/stage-live.sh <輸出資料夾>
set -euo pipefail
out=${1:?需要輸出資料夾}
here=$(cd "$(dirname "$0")/.." && pwd); repo=$(cd "$here/.." && pwd)
(cd "$repo" && BASE_PATH=/donggang-wangye/v1 PYTHON=${PYTHON:-python3} npm run build >/dev/null)
(cd "$here" && DEPLOY=live PYTHON=${PYTHON:-python3} npm run build >/dev/null && DEPLOY=live node scripts/redirects.mjs --check)
rm -rf "$out" && mkdir -p "$out"
cp -r "$here/dist/." "$out/"
cp -r "$repo/dist" "$out/v1"
(cd "$here" && DEPLOY=live node scripts/redirects.mjs "$out")
cp "$repo/dist/robots.txt" "$out/robots.txt"   # 維持 Disallow，直到決定開放收錄
touch "$out/.nojekyll"
echo "staged to $out"
