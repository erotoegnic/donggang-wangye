import {defineConfig} from 'astro/config';
// 第一階段預覽：部署在 GitHub Pages 的 /donggang-wangye/v2/ 子路徑，與舊站並存。
export default defineConfig({
  site:'https://erotoegnic.github.io',
  base:'/donggang-wangye/v2',
  trailingSlash:'always',
  build:{format:'directory',inlineStylesheets:'always'},
  compressHTML:true,
  vite:{server:{fs:{allow:['..']}}}
});
