// 新版資料層：直接讀取舊站的內容模組，依新資訊架構重新組合。
// 內容來源不變（stories.mjs、carriers.mjs 等），第二階段再搬進內容集合。
import {places,carriers,itinerary,guideTopics,guideSequence,ritualDetails,ritualStages,assignments2027,people,ensembles,catalogue,chapters,articlePath} from '../../../articles.mjs';
import {stageFlow,dayStages} from '../../../flow.mjs';
import {carrierHistory} from '../../../carrier-history.mjs';
import {dayLinks} from '../../../day-links.mjs';
import aboutTopics from '../../../about-topics.mjs';

export const BASE='/donggang-wangye/v2';
export const V1='/donggang-wangye';
export const SITE='https://erotoegnic.github.io';

// 舊站網址 → 新版網址（第一階段只有部分頁面，其餘導回舊站）。
export function route(url){
  if(!url)return url;
  if(/^(https?:|mailto:|#)/.test(url))return url;
  const [p,hash]=url.split('#');const h=hash?'#'+hash:'';
  let m;
  if(p==='/'||p==='/index.html')return BASE+'/'+h;
  if((m=p.match(/^\/guide\/([1-8])\.html$/)))return `${BASE}/festival/day-${m[1]}/${h}`;
  if((m=p.match(/^\/(?:neighborhoods|carriers)\/([a-z]+)\.html$/))&&jiaotouSlugs.includes(m[1]))return `${BASE}/people/jiaotou/${m[1]}/`;
  if(['/neighborhoods.html','/carriers.html'].includes(p))return `${BASE}/people/jiaotou/${h}`;
  if(['/guide.html','/overview.html','/rituals.html','/guide/pre-festival.html'].includes(p))return `${BASE}/festival/${h}`;
  return V1+p+h;
}
// 內文 HTML 裡的站內連結一併轉換。
export const html=s=>String(s??'').replace(/href="(\/[^"]*)"/g,(_,u)=>`href="${route(u)}"`);
export const plain=s=>String(s??'').replace(/<[^>]+>/g,'');

// 七角頭：角頭（地方）＋轎班（組織）合併成一頁。
const order=['xiazhong','pu','anhai','dingzhong','xia','lunding','ding'];
export const swatch={'黃色':'#F2C94C','粉紅色':'#F2A6B8','黑色':'#3E3A39','綠色':'#7DB46C','紫灰色':'#B7A4C4','紫灰色（淡紫）':'#B7A4C4','白色':'#FFFFFF','藍色':'#6FA8D6'};
export const jiaotou=order.map(slug=>{
  const place=places.find(p=>p.slug===slug),carrier=carriers.find(c=>c.slug===slug),a=assignments2027.find(x=>x.slug===slug);
  return {slug,name:place.title,temple:place.temple,deity:place.deity,tag:place.tag,placeLead:place.lead,placeText:place.text,placeSections:place.sections,carrierTitle:carrier.title,carrierKicker:carrier.kicker,carrierLead:carrier.lead,carrierSections:carrier.sections,role2027:a.role,color2027:a.color,swatch:swatch[a.color],
    history:carrierHistory.map(r=>({year:r.year,cycle:r.cycle,...(r.assignments[slug]||{})})).filter(r=>r.role)};
});
export const jiaotouSlugs=order;

// 一科迎王：籌備 → 八天 → 每晚 → 送王後。
const stageText=Object.fromEntries(ritualStages.map(s=>[s.title,s]));
export const stages=stageFlow.map(s=>({...s,paragraphs:stageText[s.title]?.paragraphs||[]}));
export const beforeTopics=guideSequence.filter(a=>a.phase==='before');
export const nightTopics=guideTopics.filter(a=>a.phase==='night');
export const afterTopic=guideTopics.find(a=>a.slug==='jialian-sails');
export const days=itinerary.map(d=>({...d,stages:(dayStages[d.number]||[]).map(n=>stages.find(s=>s.number===n)).filter(Boolean),links:dayLinks(d.number).map(l=>({...l,url:route(l.url)})),url:`${BASE}/festival/day-${d.number}/`}));

export {aboutTopics,ritualDetails,people,ensembles,catalogue,chapters,articlePath,assignments2027};
export const v1=a=>route('/'+articlePath(a));
export const aboutUrl=a=>`${V1}/about/${a.slug}.html`;
export const readMinutes=sections=>Math.max(1,Math.round(sections.flatMap(s=>s.paragraphs||[]).map(plain).join('').length/450));
