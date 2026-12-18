// 把舊站的去背原稿插畫轉成小尺寸 WebP，放到 public/art/；複製封面插畫。
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import {rasterArt} from '../../raster-art-data.mjs';
const root=new URL('../../',import.meta.url).pathname;
const out=new URL('../public/art/',import.meta.url).pathname;
await fs.mkdir(out,{recursive:true});
for(const [name,a] of Object.entries(rasterArt)){
  const target=path.join(out,name+'.webp');
  try{await fs.access(target);continue;}catch{}
  await sharp(path.join(root,a.still)).resize(240,240,{fit:'inside'}).webp({quality:86,effort:6}).toFile(target);
}
for(const f of ['wangchuan.webp','wangchuan-800.webp','wangchuan-480.webp'])await fs.copyFile(path.join(root,'public/assets',f),path.join(out,f));
console.log('art ready:',Object.keys(rasterArt).length);
