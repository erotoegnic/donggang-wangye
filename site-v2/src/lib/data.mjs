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

// 舊站網址 → 新版網址。舊站每一個頁面都在這裡有對應；只有互動地圖（map.html、city-lab.html）仍留在舊站。
const festivalSlugs=new Set([...guideTopics.map(a=>a.slug),...ritualDetails.map(a=>a.slug)]);
// 2027 丁未正科：東隆宮海報公告，請王國曆 10 月 30 日（農曆十月初二），送王 11 月 6 日（農曆十月初九）。
// 首頁與觀禮指南依 startDate 輸出 Event 結構化資料。各天細項（遷船、遶境分區等）東隆宮尚未公告，仍沿用 2024 甲辰科儀程。
export const festival2027={name:'2027 丁未正科東港迎王平安祭典',startDate:'2027-10-30',endDate:'2027-11-06',
  range:'2027 年 10 月 30 日（六）至 11 月 6 日（六）',lunar:'農曆十月初二至初九',
  dayDates:{1:'2027/10/30（六）・農曆十月初二',8:'2027/11/6（六）・農曆十月初九'}};
export const BUILD_DATE=new Date().toISOString().slice(0,10);
export const ORG_ID='https://erotoegnic.github.io/donggang-wangye/v2/#org';
export const eventLd=f=>({'@type':'Event',name:f.name,description:'屏東東港東隆宮三年一科的迎王平安祭典，八天七夜從請水到送王。',eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',startDate:f.startDate,...(f.endDate?{endDate:f.endDate}:{}),location:{'@type':'Place',name:'東港東隆宮',address:{'@type':'PostalAddress',addressLocality:'東港鎮',addressRegion:'屏東縣',addressCountry:'TW'}},organizer:{'@type':'Organization',name:'東港東隆宮',url:'https://www.66.org.tw/'}});
export const hubs={'/about.html':'/about/','/kings.html':'/about/kings/','/people.html':'/people/roles/','/troupes.html':'/people/troupes/','/neighborhoods.html':'/people/jiaotou/','/carriers.html':'/people/jiaotou/','/guide.html':'/festival/','/overview.html':'/festival/','/rituals.html':'/festival/#stages','/guide/pre-festival.html':'/festival/','/troupes/group-dahan-music.html':'/people/roles/music/'};
export function route(url){
  if(!url)return url;
  if(/^(https?:|mailto:|#)/.test(url))return url;
  const [p,hash]=url.split('#');let h=hash?'#'+hash:'';
  let m;
  if(p==='/'||p==='/index.html')return BASE+'/'+h;
  if(hubs[p]){if(hubs[p].startsWith('/festival/'))h=({'#festival-days':'#days','#pre-festival':'#before','#pre-procedures':'#before','#festival-procedures':'#during','#second-night':'#night'})[h]||h;const u=BASE+hubs[p];return u.includes('#')?(h?u.split('#')[0]+h:u):u+(p==='/guide/pre-festival.html'&&!h?'#before':h);}
  if((m=p.match(/^\/guide\/([1-8])\.html$/)))return `${BASE}/festival/day-${m[1]}/${h.replace(/^#section-(\d+)$/,'#s$1')}`;
  if((m=p.match(/^\/(neighborhoods|carriers)\/([a-z]+)\.html$/))&&jiaotouSlugs.includes(m[2])){
    h=h==='#career-history'?'#history':h.replace(/^#section-(\d+)$/,(_,n)=>'#'+(m[1]==='neighborhoods'?'p':'c')+n);
    return `${BASE}/people/jiaotou/${m[2]}/${h}`;
  }
  if((m=p.match(/^\/(guide|rituals)\/([a-z0-9-]+)\.html$/))&&festivalSlugs.has(m[2]))return `${BASE}/festival/${m[2]}/${h}`;
  if((m=p.match(/^\/people\/([a-z0-9-]+)\.html$/)))return `${BASE}/people/roles/${m[1]}/${h}`;
  if((m=p.match(/^\/troupes\/([a-z0-9-]+)\.html$/)))return `${BASE}/people/troupes/${m[1]}/${h}`;
  if((m=p.match(/^\/about\/([a-z0-9-]+)\.html$/)))return `${BASE}/about/${m[1]}/${h}`;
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
export const days=itinerary.map(d=>({...d,stages:(dayStages[d.number]||[]).map(n=>stages.find(s=>s.number===n)).filter(Boolean),links:dayLinks(d.number).map(l=>({...l,url:route(l.url)})),url:`${BASE}/festival/day-${d.number}/`,date2027:festival2027.dayDates[d.number]||null}));

export {aboutTopics,ritualDetails,people,ensembles,catalogue,chapters,articlePath,assignments2027};
export const v1=a=>route('/'+articlePath(a));
export const aboutUrl=a=>`${BASE}/about/${a.slug}/`;
export const readMinutes=sections=>Math.max(1,Math.round(sections.flatMap(s=>s.paragraphs||[]).map(plain).join('').length/450));

// 第二階段：所有文章統一成一種格式，給 Article 樣板與目錄頁使用。
import {relatedFor} from '../../../flow.mjs';
import {background} from '../../../articles.mjs';
export {background};
const fallbackArt={temple:'temple-donglong',map:'palace',person:'carrier-yellow',book:'blessing',drum:'lantern',mask:'wudu',wave:'boat',leaf:'offerings',flag:'flag',boat:'boat'};
const artFor=a=>a.slug==='chief'?'grand-chief':['inner-outer','deputy','advisers'].includes(a.slug)?'official-black':a.slug==='marshal'?'carrier-white':a.slug==='night-patrol'?'carrier-blue':/eight-generals|shijia/.test(a.slug)?'eighth':fallbackArt[a.icon]||a.icon||'boat';
const sectionLabel={guide:'一科迎王',rituals:'一科迎王',people:'職務',troupes:'陣頭與藝陣',about:'認識迎王'};
const hubUrl={guide:'/festival/',rituals:'/festival/#stages',people:'/people/roles/',troupes:'/people/troupes/',about:'/about/'};
const navKey={guide:'festival',rituals:'festival',people:'people',troupes:'people',about:'about'};
const fig=f=>({...f,src:BASE+f.src});
const norm=(a,family)=>({...a,family,url:route('/'+articlePath(a)),art:artFor(a),section:sectionLabel[a.category],hub:BASE+hubUrl[a.category],nav:navKey[a.category],
  sections:a.sections.map(s=>({...s,figures:s.figures?.map(fig)})),
  related:(()=>{try{return relatedFor(a).map(l=>({...l,url:route(l.url)}));}catch{return [];}})()});
export const festivalTopics=[...guideTopics,...ritualDetails].map(a=>norm(a,'festival'));
export const roles=people.map(a=>norm(a,'roles'));
export const troupeTraditions=ensembles.map(a=>norm(a,'troupes'));
export const troupeGroups=catalogue.map(a=>norm(a,'troupes'));
export const aboutArticles=aboutTopics.map(a=>norm({...a,category:'about'},'about'));
export const allArticles=[...festivalTopics,...roles,...troupeTraditions,...troupeGroups,...aboutArticles];
export const familyOf=a=>a.category==='troupes'?[...troupeTraditions,...troupeGroups]:allArticles.filter(x=>x.family===a.family&&x.category===a.category);
export const pathOf=url=>url.slice(BASE.length);
import {articleSummary} from '../../../seo.mjs';
export {articleSummary};
export {chiefHistory} from '../../../chief-history.mjs';
export {deputyHistory} from '../../../deputy-history.mjs';
export {kingHistory} from '../../../king-history.mjs';
export const jiaotouName=slug=>jiaotou.find(j=>j.slug===slug)?.name;
// 地方：沿用舊站地圖已核對座標（OpenStreetMap 等來源）的地點。
import placeData from './places.json' with {type:'json'};
const {pins,categories:placeCategories}=placeData;
const titleOf=url=>{const a=allArticles.find(x=>x.url===route(url));if(a)return plain(a.title);const j=url.match(/^\/(?:neighborhoods|carriers)\/([a-z]+)\.html$/);if(j)return (url.startsWith('/carriers')?'轎班：':'')+jiaotou.find(x=>x.slug===j[1]).name;const d=url.match(/^\/guide\/(\d)\.html$/);if(d){const x=days.find(y=>y.number===+d[1]);return `第 ${x.number} 天・${x.title}`;}return {'/about.html':'認識迎王','/rituals.html':'十三道程序','/kings.html':'歷科大千歲尊姓'}[url.split('#')[0]]||url;};
export const mapPlaces=pins.map(p=>({id:p.id,title:p.title,category:p.category,lat:p.lat,lng:p.lng,art:p.art?.[0],url:route(p.url),urlTitle:titleOf(p.url),related:(p.related||[]).map(u=>({url:route(u),title:titleOf(u)}))}));
export {placeCategories};
