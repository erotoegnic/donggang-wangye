// 部署位置的唯一設定。
//   預設（預覽）：新版在 /donggang-wangye/v2/，舊站在 /donggang-wangye/。
//   DEPLOY=live（正式）：新版在 /donggang-wangye/，舊站封存在 /donggang-wangye/v1/（互動地圖仍在那裡）。
export const LIVE=process.env.DEPLOY==='live';
export const SITE='https://erotoegnic.github.io';
export const BASE=LIVE?'/donggang-wangye':'/donggang-wangye/v2';
export const V1=LIVE?'/donggang-wangye/v1':'/donggang-wangye';
export const PREVIEW_BASE='/donggang-wangye/v2';
