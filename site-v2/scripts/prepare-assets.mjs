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

// 陣頭專文的人物圖卡（金甲神將、二十四司）：與舊站相同規格 480×720。
for(const [dir,re] of [['jinjia',/^jinjia-[0-9]{2}-[a-z]+[.]png$/],['24si',/^24si-(?:[0-9]{2}-[a-z]+|xie|fan)[.]png$/]]){
  const dest=path.join(new URL('../public/assets/',import.meta.url).pathname,dir);
  await fs.mkdir(dest,{recursive:true});
  for(const name of (await fs.readdir(path.join(root,'art-source',dir))).filter(n=>re.test(n))){
    const target=path.join(dest,name.replace(/\.png$/,'.webp'));
    try{await fs.access(target);continue;}catch{}
    const built=path.join(root,'dist/assets',dir,path.basename(target));
    try{await fs.copyFile(built,target);continue;}catch{}
    await sharp(path.join(root,'art-source',dir,name)).resize(480,720,{fit:'inside'}).webp({quality:84,effort:6}).toFile(target);
  }
}
console.log('figures ready');

// 地點清單：home-map.mjs 匯入時會讀取相對路徑的檔案，不能被 Astro 打包，先在這裡輸出成 JSON。
const {pins,categories}=await import(path.join(root,'home-map.mjs'));
await fs.writeFile(new URL('../src/lib/places.json',import.meta.url),JSON.stringify({categories,pins:pins.map(({id,title,category,lat,lng,url,related,art})=>({id,title,category,lat,lng,url,related,art}))}));
console.log('places ready:',pins.length);
