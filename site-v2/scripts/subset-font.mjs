// 粉圓字型（SIL OFL）只用在標題、導覽、按鈕等顯示文字；內文用系統字。
// 兩層子集：huninn.woff2 收多數頁面共用的字（導覽、頁尾、常用標題字），
// 每頁再補一個只含該頁其餘標題字的小檔（font-family: HuninnPage），寫進該頁 <head>。
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
const dist=new URL('../dist/',import.meta.url).pathname;
const root=new URL('../../',import.meta.url).pathname;
import {BASE} from '../deploy.mjs';
const FONT_TAGS=new Set(['h1','h2','h3','h4','strong','button','dt']);
const FONT_CLASS=/(?:^|\s)(brand|nav|nav-toggle|btn|eyebrow|jump|chip|crumbs|status|part|toc-part)(?:\s|$)/;
const VOID=new Set(['img','br','meta','link','input','hr','source','wbr']);
function displayText(html){
  html=html.replace(/<head[\s\S]*?<\/head>|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g,'');
  const stack=[];let out='';const re=/<(\/?)([a-zA-Z0-9]+)([^>]*)>|([^<]+)/g;let m;
  while((m=re.exec(html))){
    if(m[4]!==undefined){if(stack.some(Boolean))out+=m[4].replace(/&[a-z]+;|&#\d+;/g,'');continue;}
    const tag=m[2].toLowerCase();
    if(m[1]){stack.pop();continue;}
    if(VOID.has(tag)||/\/\s*$/.test(m[3]))continue;
    stack.push(FONT_TAGS.has(tag)||FONT_CLASS.test((m[3].match(/class="([^"]*)"/)||[])[1]||''));
  }
  return out.replace(/\s+/g,'');
}
const pages=[];
for(const rel of await fs.readdir(dist,{recursive:true}))if(rel.endsWith('.html')){const html=await fs.readFile(path.join(dist,rel),'utf8');pages.push({rel,html,chars:new Set(displayText(html))});}
const freq=new Map();for(const p of pages)for(const c of p.chars)freq.set(c,(freq.get(c)||0)+1);
const base='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ，。、：；！？「」『』（）—…·・→←↑↓↗ ';
const common=new Set([...base,...[...freq].filter(([,n])=>n>=Math.max(3,pages.length*0.12)).map(([c])=>c)]);
const jobs=[{text:[...common].join(''),out:path.join(dist,'fonts/huninn.woff2')}];
await fs.mkdir(path.join(dist,'fonts/p'),{recursive:true});
for(const p of pages){
  const extra=[...p.chars].filter(c=>!common.has(c)).sort().join('');
  if(!extra)continue;
  const name=crypto.createHash('sha256').update(extra).digest('hex').slice(0,10)+'.woff2';
  p.font=name;
  if(!jobs.some(j=>j.out.endsWith(name)))jobs.push({text:extra,out:path.join(dist,'fonts/p',name)});
}
const jobFile=path.join(dist,'fonts/.jobs.json');
await fs.writeFile(jobFile,JSON.stringify(jobs));
execFileSync(process.env.PYTHON||'python3',['-c',`
import json,sys
from fontTools import subset
from fontTools.ttLib import TTFont
jobs=json.load(open(sys.argv[2]))
opts=subset.Options();opts.flavor='woff2';opts.hinting=False;opts.layout_features=['*']
for j in jobs:
    f=TTFont(sys.argv[1]);s=subset.Subsetter(opts);s.populate(text=j['text']);s.subset(f);subset.save_font(f,j['out'],opts)
`,path.join(root,'font-source/Huninn-Regular.ttf'),jobFile],{stdio:'inherit'});
await fs.unlink(jobFile);
for(const p of pages){
  if(!p.font)continue;
  const face=`<style>@font-face{font-family:HuninnPage;font-display:swap;src:url('${BASE}/fonts/p/${p.font}') format('woff2')}</style>`;
  await fs.writeFile(path.join(dist,p.rel),p.html.replace('</head>',face+'</head>'));
}
await fs.copyFile(path.join(root,'public/assets/Huninn-OFL.txt'),path.join(dist,'fonts/Huninn-OFL.txt'));
const sizes=await Promise.all(jobs.map(j=>fs.stat(j.out).then(s=>s.size)));
const perPage=pages.filter(p=>p.font).map(p=>sizes[jobs.findIndex(j=>j.out.endsWith(p.font))]);
console.log(`font: common ${common.size} chars ${sizes[0]} bytes; per-page max ${Math.max(...perPage)} median ${perPage.sort((a,b)=>a-b)[perPage.length>>1]} bytes; ${jobs.length-1} page files`);
