// 舊站網址 → 新版的轉址頁。正式切換（v2 取代舊站根目錄）時使用：
//   DEPLOY=live node scripts/redirects.mjs <輸出資料夾>      （--check：只檢查對應，不寫檔）
// 每個舊頁面輸出一個 noindex 的 meta refresh 頁，附 canonical 與可點的連結。
// --check：只檢查每個舊網址都對應到 dist/ 裡實際存在的新頁面與錨點，不寫檔。
import fs from 'node:fs/promises';
import path from 'node:path';
import {route,BASE,V1,SITE,LIVE} from '../src/lib/data.mjs';
import {PREVIEW_BASE} from '../deploy.mjs';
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
// 只在正式部署（DEPLOY=live）時寫檔：此時 BASE 已是 /donggang-wangye，舊站封存在 V1（/donggang-wangye/v1）。
if(!LIVE){console.error('寫轉址頁需以 DEPLOY=live 執行（新版在根目錄時才有意義）');process.exit(1);}
// 舊錨點換成新頁的錨點（八天頁 #sN、角頭頁 #pN／#cN／#history）。
const hubHash=JSON.stringify({'#festival-days':'#days','#pre-festival':'#before','#pre-procedures':'#before','#festival-procedures':'#during','#second-night':'#night'});
const hashJs=old=>['/guide.html','/overview.html','/rituals.html','/guide/pre-festival.html'].includes(old)?`(${hubHash}[h]||h)`:/^\/guide\/[1-8]\.html$/.test(old)?`h.replace(/^#section-(\\d+)$/,'#s$1')`:/^\/neighborhoods\//.test(old)?`h.replace(/^#section-(\\d+)$/,'#p$1')`:/^\/carriers\//.test(old)?`h==='#career-history'?'#history':h.replace(/^#section-(\\d+)$/,'#c$1')`:'h';
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;');
const page=(to,hashExpr='h')=>`<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>頁面已搬移</title><link rel="icon" href="${esc(BASE+'/favicon.ico')}" sizes="48x48"><link rel="apple-touch-icon" href="${esc(BASE+'/apple-touch-icon.png')}"><link rel="canonical" href="${SITE}${esc(to.split('#')[0])}"><meta http-equiv="refresh" content="0; url=${esc(to)}"><script>var h=location.hash;location.replace(${JSON.stringify(to.split('#')[0])}+((${hashExpr})||${JSON.stringify(to.includes('#')?'#'+to.split('#')[1]:'')}))</script></head><body><p>這一頁已搬到 <a href="${esc(to)}">${esc(to)}</a>。</p></body></html>`;
// 不覆蓋已存在的檔案：舊站 /index.html 與新版首頁同一個位置，必須保留新版首頁。
let skipped=[];
const write=async(rel,html)=>{const file=path.join(out,rel);try{await fs.access(file);skipped.push(rel);return;}catch{}await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,html);};
// 1. 舊站 90 頁 → 新版對應頁。
for(const r of rows)await write(r.old,page(r.to,hashJs(r.old)));
// 2. 互動地圖 → 舊站封存版。
for(const f of keep)await write('/'+f,page(`${V1}/${f}`));
// 3. 預覽網址 /donggang-wangye/v2/… → 根目錄同一頁（分享出去的預覽連結不失效）。
const pages=[];const walk=async d=>{for(const e of await fs.readdir(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())await walk(p);else if(e.name==='index.html')pages.push('/'+path.relative(dist,d)+(path.relative(dist,d)?'/':''))}};
await walk(dist);
const previewDir=PREVIEW_BASE.slice(BASE.length); // '/v2'
for(const pg of pages)await write(path.join(previewDir,pg.replace(/^\//,''),'index.html'),page(BASE+pg.replace(/^\/+/,'/')));
if(skipped.length)console.log('kept existing (not overwritten):',skipped.join(', '));
console.log(`wrote ${rows.length} old-page + ${keep.size} map + ${pages.length} preview redirects to ${out}`);
