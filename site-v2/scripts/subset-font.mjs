// 依建置後所有頁面實際用到的字，產生一個 Huninn 子集字型（SIL OFL）。
import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const dist=new URL('../dist/',import.meta.url).pathname;
const root=new URL('../../',import.meta.url).pathname;
let text='';
for(const rel of await fs.readdir(dist,{recursive:true}))if(rel.endsWith('.html'))text+=(await fs.readFile(path.join(dist,rel),'utf8')).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,'');
text+='0123456789０１２３４５６７８９abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ，。、：；！？「」『』（）—…·・→←↑↓↗';
await fs.mkdir(path.join(dist,'fonts'),{recursive:true});
execFileSync(process.env.PYTHON||'python3',['-m','fontTools.subset',path.join(root,'font-source/Huninn-Regular.ttf'),'--text='+[...new Set(text)].join(''),'--flavor=woff2','--output-file='+path.join(dist,'fonts/huninn.woff2'),'--no-hinting','--layout-features=*'],{stdio:'inherit'});
await fs.copyFile(path.join(root,'public/assets/Huninn-OFL.txt'),path.join(dist,'fonts/Huninn-OFL.txt'));
const {size}=await fs.stat(path.join(dist,'fonts/huninn.woff2'));
console.log('font subset:',[...new Set(text)].length,'chars,',size,'bytes');
