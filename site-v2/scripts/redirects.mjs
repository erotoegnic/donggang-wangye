// 舊站網址 → 新版的轉址頁。正式切換（v2 取代舊站根目錄）時使用：
//   node scripts/redirects.mjs <輸出資料夾> [--check]
// 每個舊頁面輸出一個 noindex 的 meta refresh 頁，附 canonical 與可點的連結。
// --check：只檢查每個舊網址都對應到 dist/ 裡實際存在的新頁面與錨點，不寫檔。
import fs from 'node:fs/promises';
import path from 'node:path';
import {route,BASE,V1} from '../src/lib/data.mjs';
const root=new URL('../../',import.meta.url).pathname;
const dist=new URL('../dist/',import.meta.url).pathname;
const args=process.argv.slice(2);const flag=args.includes('--check')?'--check':'';const out=args.find(a=>!a.startsWith('--'));
const routes=JSON.parse(await fs.readFile(path.join(root,'routes.json'),'utf8')).map(r=>r.file).filter(f=>f!=='404.html');
const keep=new Set(['map.html','city-lab.html']); // 互動地圖仍用舊頁
const rows=routes.filter(f=>!keep.has(f)).map(f=>({old:'/'+f,to:route('/'+f)}));
let bad=0;
for(const r of rows){
  if(!r.to.startsWith(BASE+'/')){console.log('NOT MIGRATED',r.old,'→',r.to);bad++;continue;}
  const [p,h]=r.to.slice(BASE.length).split('#');
  const file=path.join(dist,p,'index.html');
  let html;try{html=await fs.readFile(file,'utf8');}catch{console.log('MISSING',r.old,'→',r.to);bad++;continue;}
  if(h&&!html.includes(`id="${h}"`)){console.log('NO ANCHOR',r.old,'→',r.to);bad++;}
}
console.log(`${rows.length} old URLs checked, ${bad} problems; kept on old site: ${[...keep].join(', ')}`);
if(flag==='--check'||!out){process.exit(bad?1:0);}
// 切換後新版位於舊站根目錄：把 /donggang-wangye/v2 換成 /donggang-wangye。
const live=u=>u.replace(BASE,V1);
// 舊錨點換成新頁的錨點（八天頁 #sN、角頭頁 #pN／#cN／#history）。
const hashJs=old=>/^\/guide\/[1-8]\.html$/.test(old)?`h.replace(/^#section-(\\d+)$/,'#s$1')`:/^\/neighborhoods\//.test(old)?`h.replace(/^#section-(\\d+)$/,'#p$1')`:/^\/carriers\//.test(old)?`h==='#career-history'?'#history':h.replace(/^#section-(\\d+)$/,'#c$1')`:'h';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
for(const r of rows){
  const to=live(r.to);
  const html=`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>頁面已搬移</title><link rel="icon" href="${esc(live(BASE+'/favicon.ico'))}" sizes="48x48"><link rel="apple-touch-icon" href="${esc(live(BASE+'/apple-touch-icon.png'))}"><link rel="canonical" href="https://erotoegnic.github.io${esc(to)}"><meta http-equiv="refresh" content="0; url=${esc(to)}"><script>var h=location.hash;location.replace(${JSON.stringify(to.split('#')[0])}+((${hashJs(r.old)})||${JSON.stringify(to.includes('#')?'#'+to.split('#')[1]:'')}))</script></head><body><p>這一頁已搬到 <a href="${esc(to)}">${esc(to)}</a>。</p></body></html>`;
  const file=path.join(out,r.old);
  await fs.mkdir(path.dirname(file),{recursive:true});
  await fs.writeFile(file,html);
}
console.log('wrote',rows.length,'redirect pages to',out);
