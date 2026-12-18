// 首頁（2026-12 改版）：繪本插畫首屏，取代原本手機不易操作的 3D 街區首屏。
// 3D 街區保留在 /city-lab.html，平面地圖在 /map.html，首頁只放入口。
import {aboutTopics,chapters,places,people,ensembles,catalogue,itinerary,guideSequence,guideTopics,ritualDetails,ritualStages,articlePath,assignments2027} from './articles.mjs';
import {preFestivalLink} from './flow.mjs';
import {icon} from './art.mjs';

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const url=a=>'/'+articlePath(a);
const arrow=()=>icon('arrow');
const button=(href,label,color='')=>`<a class="button ${color}" href="${href}">${label}${arrow()}</a>`;
// 2027 轎班職務色（對應 assignments.mjs 的 color 文字）。
const swatch={'黃色':'#F2C94C','粉紅色':'#F2A6B8','黑色':'#3E3A39','綠色':'#7DB46C','紫灰色（淡紫）':'#B7A4C4','白色':'#FFFFFF','藍色':'#6FA8D6'};

function hero(){
 return `<section class="home-hero section-shell" id="intro" tabindex="-1"><div class="home-hero-copy" id="home-introduction"><span class="eyebrow">屏東・東港・三年一科</span><h1>東港迎王<br><span class="title-mark">平安祭典</span></h1><p class="home-hero-lead">從七角頭的街庄、王府內外的職務，到八天祭典的每一道科儀。這是一本讀懂東港迎王的文化繪本。</p><div class="hero-actions">${button('/overview.html','先讀迎王全覽','yellow')}<a class="text-link" href="#home-schedule">八天祭典怎麼走 ↓</a></div><div class="home-next" aria-label="下一科迎王">${icon('calendar','home-next-art')}<div><span class="eyebrow">下一科</span><strong>2027 丁未正科</strong><span id="count-status">祭典日期待東隆宮公告</span></div><div class="count-numbers" hidden><span><b id="count-days">—</b> 天</span><span><b id="count-hours">—</b> 時</span><span><b id="count-minutes">—</b> 分</span></div></div></div><figure class="hero-art home-hero-art"><div class="cover-stage" id="cover-stage"><img src="/assets/wangchuan.webp" srcset="/assets/wangchuan-480.webp 480w, /assets/wangchuan-800.webp 800w, /assets/wangchuan.webp 1536w" sizes="(max-width:760px) calc(100vw - 32px), (max-width:1264px) 52vw, 650px" alt="王船經過東隆宮黃金牌樓的繪本插畫" width="1536" height="1024" fetchpriority="high"></div><div class="cover-controls"><button type="button" class="cover-toggle" aria-controls="cover-stage" aria-pressed="false" hidden>播放封面動畫</button></div><figcaption>港邊的風，吹來迎王的故事。</figcaption></figure></section>`;
}

function facts(){
 const items=[['3','年一科','每三年舉行一次正科'],[String(itinerary.length),'天祭典','請王、遶境到送王'],[String(places.length),'角頭','輪流擔任千歲轎班'],[String(ritualStages.length),'道程序','從抽籤到送王後']];
 return `<section class="home-facts section-shell" aria-label="迎王速覽"><ul>${items.map(([n,u,t])=>`<li><b>${n}</b><span>${u}</span><small>${t}</small></li>`).join('')}</ul></section>`;
}

function entries(){
 return `<section class="home-block section-shell" aria-labelledby="home-entries-title"><div class="home-heading"><span class="eyebrow">從這裡翻開</span><h2 id="home-entries-title">六個入口，認識迎王</h2></div><div class="home-entry-grid">${chapters.map((c,i)=>`<a class="home-entry home-entry-${c.color}" href="/${c.path}"><span class="home-entry-num">0${i+1}</span>${icon(c.icon,'home-entry-art')}<strong>${c.title}</strong><small>${c.subtitle}</small></a>`).join('')}</div></section>`;
}

function topics(){
 const [main,...rest]=aboutTopics;
 return `<section class="home-block section-shell home-topics" aria-labelledby="home-topics-title"><div class="home-heading home-heading-row"><div><span class="eyebrow">認識迎王</span><h2 id="home-topics-title">先讀懂王爺、王船與東港</h2><p>為什麼要迎王、為什麼燒王船、為什麼東港人特別拜王爺。</p></div>${button('/about.html','認識迎王全文')}</div><div class="home-topic-grid"><a class="home-topic home-topic-main" href="${url(main)}">${icon(main.icon,'home-topic-art')}<span class="home-topic-kicker">${esc(main.kicker.replace("認識迎王・",""))}</span><strong>${esc(main.title)}</strong><small>${esc(main.lead)}</small><span class="read-link" aria-hidden="true">閱讀 ${arrow()}</span></a>${rest.map(a=>`<a class="home-topic" href="${url(a)}"><span class="home-topic-kicker">${esc(a.kicker.replace("認識迎王・",""))}</span><strong>${esc(a.title)}</strong><small>${esc(a.lead)}</small></a>`).join('')}</div></section>`;
}

function timeline(){
 const before=guideSequence.slice(0,3);
 const stops=[{label:'迎王前',title:'迎王前的科儀',lead:before.map(a=>a.title).join('・'),href:preFestivalLink.url,tone:'before'},
  ...itinerary.map(d=>({label:`第 ${d.number} 天`,title:d.title,lead:d.lead,href:url(d),tone:'day'})),
  {label:'送王後',title:guideTopics.find(a=>a.slug==='jialian-sails').title,lead:'送王之後，嘉蓮宮擇時降帆，一科迎王圓滿。',href:'/guide/jialian-sails.html#section-2',tone:'after'}];
 return `<section class="home-block home-schedule" id="home-schedule" aria-labelledby="home-schedule-title"><div class="section-shell home-heading home-heading-row"><div><span class="eyebrow">跟著時序讀迎王</span><h2 id="home-schedule-title">一科迎王，從請王到送王</h2></div>${button('/guide.html','完整祭典流程')}</div><ol class="home-timeline" tabindex="0" aria-label="迎王時序，可左右滑動">${stops.map(s=>`<li class="home-stop is-${s.tone}"><a href="${s.href}"><span class="home-stop-label">${s.label}</span><strong>${esc(s.title)}</strong><small>${esc(s.lead)}</small><span class="read-link" aria-hidden="true">閱讀 ${arrow()}</span></a></li>`).join('')}</ol></section>`;
}

function neighborhoods(){
 return `<section class="home-block section-shell" id="home-map" aria-labelledby="home-places-title"><div class="home-heading home-heading-row"><div><span class="eyebrow">七角頭</span><h2 id="home-places-title">走進東港的七個角頭</h2><p>2027 丁未正科，七角頭依抽定職務擔任千歲轎班。</p></div><div class="home-map-links">${button('/map.html','平面地圖','yellow')}<a class="text-link" href="/city-lab.html">立體街區 ↗</a><a class="text-link" href="/neighborhoods.html">繪本地圖 ↗</a></div></div><div class="home-place-grid">${assignments2027.map(a=>{const p=places.find(x=>x.slug===a.slug);return `<a class="home-place" href="${url(p)}"><span class="home-place-swatch" style="--swatch:${swatch[a.color]||'#ddd'}" aria-hidden="true"></span><span class="home-place-role">2027・${esc(a.role)}</span><strong>${esc(p.title)}</strong><span class="home-place-temple">${esc(p.temple)}・${esc(p.deity)}</span><small>${esc(p.tag)}</small></a>`;}).join('')}<a class="home-place home-place-more" href="/carriers.html"><span class="home-place-role">轎班與歷科職務</span><strong>七角頭轎班 →</strong><small>1952 年以來的職務輪值與轎班故事</small></a></div></section>`;
}

function ritual(){
 return `<section class="section-shell featured-story home-ritual"><div class="featured-art blue">${icon('boat','large-art')}</div><div><span class="eyebrow">迎王，早在八天之前開始</span><h2>一科迎王，<br>全東港一起完成。</h2><p>上一科送王後隔兩天，七角頭在東隆宮抽定下一科職務，接著安排王船建造、中軍府安座與祭典人員遴選。</p>${button('/rituals.html','認識一科迎王的十三程序')}</div></section>`;
}

function index(){
 const cols=[['職務介紹','/people.html',people],['陣頭與藝陣','/troupes.html',[...ensembles,...catalogue].slice(0,12)],['科儀細讀','/guide.html',[...ritualDetails,...guideTopics.filter(a=>!guideSequence.slice(0,3).includes(a))].slice(0,12)]];
 return `<section class="home-block section-shell home-index" aria-labelledby="home-index-title"><div class="home-heading"><span class="eyebrow">延伸閱讀</span><h2 id="home-index-title">人物、陣頭與科儀</h2></div><div class="home-index-grid">${cols.map(([t,h,list])=>`<div><h3><a href="${h}">${t} →</a></h3><ul>${list.map(a=>`<li><a href="${url(a)}">${esc(a.title)}</a></li>`).join('')}</ul></div>`).join('')}</div></section>`;
}

// 舊版首頁地點卡分享連結為 /?item=…，轉到平面地圖。用相對路徑以支援子路徑部署。
const legacyItem=`<script>if(/[?&]item=/.test(location.search))location.replace('map.html'+location.search+location.hash)</script>`;

export const homeBody=ad=>legacyItem+hero()+facts()+entries()+topics()+timeline()+neighborhoods()+ritual()+index()+`<div class="section-shell ad-shell">${ad}</div>`;
