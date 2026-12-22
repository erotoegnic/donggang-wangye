// 產生 dist/sitemap.xml：列出所有內容頁（排除 404 與 noindex 以外的轉址頁）。
// 預覽期間全站 noindex，robots.txt 也不引用這份 sitemap；正式切換、開放收錄時再一起啟用。
import {readdirSync,readFileSync,writeFileSync,statSync} from 'node:fs';
import {join,relative} from 'node:path';
const dist=new URL('../dist/',import.meta.url).pathname;
const site=process.env.SITEMAP_ORIGIN||'https://erotoegnic.github.io';
const base=process.env.SITEMAP_BASE||'/donggang-wangye/v2';
const pages=[];
const walk=d=>{for(const f of readdirSync(d)){const p=join(d,f);if(statSync(p).isDirectory())walk(p);else if(f==='index.html')pages.push(p);}};
walk(dist);
const today=new Date().toISOString().slice(0,10);
const urls=pages.map(p=>{
  const html=readFileSync(p,'utf8');
  if(/http-equiv="refresh"/i.test(html))return null;
  const rel='/'+relative(dist,p).replace(/index\.html$/,'');
  const depth=rel.split('/').filter(Boolean).length;
  return {loc:site+base+rel,priority:depth===0?'1.0':depth===1?'0.8':depth===2?'0.6':'0.5'};
}).filter(Boolean).sort((a,b)=>a.loc.localeCompare(b.loc));
const xml=`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}\n</urlset>\n`;
writeFileSync(join(dist,'sitemap.xml'),xml);
console.log(`sitemap.xml：${urls.length} 個網址`);
