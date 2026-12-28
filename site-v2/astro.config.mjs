import {defineConfig} from 'astro/config';
import {BASE,SITE} from './deploy.mjs';
// 部署路徑由 deploy.mjs 決定：預覽在 /donggang-wangye/v2/，DEPLOY=live 時在 /donggang-wangye/。
export default defineConfig({
  site:SITE,
  base:BASE,
  trailingSlash:'always',
  build:{format:'directory',inlineStylesheets:'always'},
  compressHTML:true,
  vite:{server:{fs:{allow:['..']}}}
});
