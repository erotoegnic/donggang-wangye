// 王船各部位的動畫圖示（示意圖，非實船比例）。每個圖示是一段內嵌 SVG，動畫寫在 iconCss。
// 圖示預設是完成後的樣子；動畫從「還沒裝上」開始，關閉動態效果時直接顯示完成樣子。
const INK='var(--ink,#2F2B29)',PAPER='var(--paper,#FFFCF6)',P2='var(--paper-2,#F6F0E4)',GOLD='var(--gold,#F3CC6B)',RED='var(--vermilion,#B5452F)',SEA='var(--sea,#3F6E86)',SEABG='var(--sea-bg,#E3EEF3)';
const HULL='M26,64 Q36,98 70,108 L182,110 Q206,102 216,52 L200,55 Q120,72 26,64 Z';
const svg=(label,body)=>`<svg class="wc-icon" viewBox="0 0 240 150" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const water=`<path class="wc-wave" d="M-20,104 q10,-5 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 V150 H-20 Z" fill="${SEABG}"/>`;
const hull=(fill=P2,extra='')=>`<path d="${HULL}" fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round" ${extra}/>`;
const clip=id=>`<defs><clipPath id="${id}"><path d="${HULL}"/></clipPath></defs>`;
const masts=`<g stroke="${INK}" stroke-width="1.5" opacity=".25"><line x1="72" y1="66" x2="72" y2="30"/><line x1="120" y1="65" x2="120" y2="20"/><line x1="168" y1="60" x2="168" y2="30"/></g>`;
const sail=(x1,x2,yt,yb,cls,d)=>{let b='';for(let y=yt+8;y<yb;y+=8)b+=`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;return `<g class="${cls}" style="animation-delay:${d}s"><path d="M${x1},${yb} L${x1+3},${yt} Q${(x1+x2)/2},${yt-5} ${x2},${yt+3} L${x2},${yb} Z" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/><g stroke="${INK}" stroke-width="1" opacity=".6">${b}</g></g>`;};

export const partIcons={
  '龍骨':svg('龍骨示意',`${water}${hull(PAPER,'stroke-dasharray="4 4" opacity=".55"')}<rect class="wc-grow-x" x="60" y="108" width="128" height="7" rx="2" fill="${RED}" stroke="${INK}" stroke-width="1.5"/>`),

  '船肋':svg('船肋示意',`${clip('wc-c-rib')}${water}${hull(PAPER,'stroke-dasharray="4 4" opacity=".55"')}<g clip-path="url(#wc-c-rib)">${[44,58,72,86,100,114,128,142,156,170,184,198].map((x,i)=>`<line class="wc-drop" style="animation-delay:${(i*0.12).toFixed(2)}s" x1="${x}" y1="48" x2="${x}" y2="114" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`).join('')}</g><rect x="60" y="108" width="128" height="5" fill="${INK}" opacity=".5"/>`),

  '大波':svg('大波示意',`${clip('wc-c-db')}${water}${hull()}<g clip-path="url(#wc-c-db)"><path class="wc-slide" d="M20,66 Q120,76 210,57 L212,66 Q120,86 24,76 Z" fill="${RED}" stroke="${INK}" stroke-width="1.2"/></g>`),

  '束帶（コシ）':svg('束帶示意',`${clip('wc-c-sd')}${water}${hull()}<g clip-path="url(#wc-c-sd)" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"><path class="wc-draw" d="M30,80 Q120,92 212,70" pathLength="100"/><path class="wc-draw" style="animation-delay:.5s" d="M34,87 Q120,99 212,79" pathLength="100"/></g><g fill="none" stroke="${INK}" stroke-width="1" clip-path="url(#wc-c-sd)"><path d="M30,77 Q120,89 212,67"/><path d="M34,90 Q120,102 212,82"/></g>`),

  '立盆、水底':svg('立盆與水底示意',`${clip('wc-c-lp')}${water}${hull(PAPER)}<g clip-path="url(#wc-c-lp)"><rect class="wc-rise" x="20" y="86" width="200" height="12" fill="${GOLD}"/><rect class="wc-rise" style="animation-delay:.6s" x="20" y="98" width="200" height="20" fill="${SEA}"/></g>${hull('none')}<text x="226" y="94" font-size="9" fill="${INK}" text-anchor="end" opacity=".8">立盆</text><text x="140" y="132" font-size="9" fill="${INK}" text-anchor="middle" opacity=".8">水底</text>`),

  '烏穩':svg('烏穩示意',`${clip('wc-c-ow')}${water}${hull()}<g clip-path="url(#wc-c-ow)"><path class="wc-draw" d="M24,74 Q120,86 214,64" pathLength="100" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`),

  '隔艙':svg('隔艙示意',`${clip('wc-c-gc')}${water}${hull(PAPER)}<g clip-path="url(#wc-c-gc)">${[50,64,78,92,106,146,176].map((x,i)=>`<rect class="wc-drop" style="animation-delay:${(i*0.18).toFixed(2)}s" x="${x-1.5}" y="50" width="3" height="66" fill="${i===4||i===5?RED:INK}"/>`).join('')}<rect class="wc-pulse" x="108" y="62" width="37" height="48" fill="${RED}" opacity=".15"/></g>${hull('none')}<g font-size="9" fill="${INK}" text-anchor="middle"><text x="70" y="44">前五艙</text><text x="126" y="44" fill="${RED}">五王艙</text><text x="182" y="40">後二艙</text></g>`),

  '甲板':svg('甲板示意（俯看）',`<path d="M18,75 Q38,44 90,41 L192,43 Q216,45 222,52 L222,98 Q216,105 192,107 L90,109 Q38,106 18,75 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2"/><g stroke="${INK}" stroke-width="1" opacity=".55">${[50,58,66,74,82,90,98].map((y,i)=>`<line class="wc-draw" style="animation-delay:${(i*0.1).toFixed(2)}s" x1="${y<60||y>92?60:34}" y1="${y}" x2="214" y2="${y}" pathLength="100"/>`).join('')}</g>${[[46,68],[68,68],[170,68]].map(([x,y],i)=>`<rect class="wc-pop" style="animation-delay:${(0.8+i*0.15).toFixed(2)}s" x="${x}" y="${y}" width="15" height="15" rx="2" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/>`).join('')}<rect class="wc-pop" style="animation-delay:1.3s" x="106" y="58" width="40" height="34" rx="3" fill="${RED}" stroke="${INK}" stroke-width="1.5"/><text x="126" y="79" font-size="9" fill="${PAPER}" text-anchor="middle">五王厝</text><text x="120" y="132" font-size="9" fill="${INK}" text-anchor="middle" opacity=".8">從上往下看</text>`),

  '五王厝':svg('五王厝示意',`${water}${masts}${hull()}<circle class="wc-glow" cx="130" cy="50" r="26" fill="${GOLD}" opacity=".35"/><g class="wc-pop"><rect x="114" y="48" width="32" height="17" fill="${RED}" stroke="${INK}" stroke-width="1.5"/><path d="M104,50 Q110,47 113,40 L147,40 Q150,47 156,50 Z" fill="${GOLD}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/><path d="M118,40 Q130,33 142,40" fill="none" stroke="${INK}" stroke-width="1.5"/><rect class="wc-flicker" x="126" y="53" width="8" height="12" fill="${GOLD}" stroke="${INK}" stroke-width="1"/></g>`),

  '大公厝':svg('大公厝示意',`${water}${masts}${hull()}<g stroke="${INK}" stroke-width="1.5"><rect x="180" y="40" width="30" height="16" fill="${P2}"/><rect x="184" y="27" width="22" height="13" fill="${P2}"/><path d="M180,27 L210,27 L206,21 L184,21 Z" fill="${RED}" stroke-linejoin="round"/></g>${[[185,45],[197,45],[189,31],[199,31]].map(([x,y],i)=>`<rect class="wc-light" style="animation-delay:${(i*0.35).toFixed(2)}s" x="${x}" y="${y}" width="6" height="6" fill="${GOLD}" stroke="${INK}" stroke-width="1"/>`).join('')}<text x="195" y="16" font-size="9" fill="${INK}" text-anchor="middle">二層</text>`),

  '桅與帆':svg('三桅三帆示意',`${water}${hull()}<g stroke="${INK}" stroke-width="2.2" stroke-linecap="round"><line x1="72" y1="66" x2="72" y2="22"/><line x1="120" y1="65" x2="120" y2="6"/><line x1="168" y1="60" x2="168" y2="20"/></g>${sail(74,100,28,62,'wc-hoist',0)}${sail(122,154,12,60,'wc-hoist',.4)}${sail(170,196,26,56,'wc-hoist',.8)}<path class="wc-flag" d="M120,6 L136,9 L120,13 Z" fill="${RED}" stroke="${INK}" stroke-width="1"/>`),

  '錠與絞車':svg('錠與絞車示意',`${water}${hull()}<g class="wc-spin"><circle cx="42" cy="60" r="7" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/><path d="M42,53 V67 M35,60 H49" stroke="${INK}" stroke-width="1.5"/></g><g class="wc-anchor"><rect x="23" y="62" width="1.6" height="52" fill="${INK}"/><g transform="translate(24,116)" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"><line x1="0" y1="-4" x2="0" y2="12"/><path d="M-9,6 Q0,16 9,6"/><line x1="-6" y1="0" x2="6" y2="0"/></g></g><path d="M42,60 L25,63" stroke="${INK}" stroke-width="1.2"/>`),

  '舵':svg('升降式船舵示意',`${water}${hull()}<g class="wc-rudder"><rect x="214" y="42" width="3" height="40" fill="${INK}"/><path d="M206,72 L222,72 L226,118 Q214,124 204,116 Z" fill="${RED}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/></g><g class="wc-arrow" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"><path d="M234,84 V106 M230,88 L234,84 L238,88 M230,102 L234,106 L238,102"/></g>`),

  '龍目':svg('龍目示意（船頭放大）',`<path d="M10,30 Q40,128 130,140 L250,140 L250,26 Q120,46 10,30 Z" fill="${P2}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path class="wc-wave" d="M-20,126 q10,-5 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 V150 H-20 Z" fill="${SEABG}"/><g transform="translate(96,76)"><path d="M-36,0 Q0,-26 36,0 Q0,26 -36,0 Z" fill="${PAPER}" stroke="${INK}" stroke-width="2.5"/><circle class="wc-dot" r="11" fill="${INK}"/><circle class="wc-dot" style="animation-delay:.2s" r="4" fill="${RED}"/><path class="wc-blink" d="M-36,0 Q0,-26 36,0 Q0,26 -36,0 Z" fill="${GOLD}" stroke="${INK}" stroke-width="2.5"/></g><circle class="wc-spark" cx="96" cy="76" r="30" fill="none" stroke="${GOLD}" stroke-width="3"/>`),

  '船上配備':svg('船上配備示意',`${water}${masts}${hull()}${[[58,74],[96,77],[150,74]].map(([x,y],i)=>`<g class="wc-recoil" style="animation-delay:${(i*0.5).toFixed(2)}s"><rect x="${x-14}" y="${y-2.5}" width="16" height="5" rx="2" fill="${INK}"/></g><circle class="wc-puff" style="animation-delay:${(i*0.5).toFixed(2)}s" cx="${x-18}" cy="${y}" r="4" fill="${PAPER}" stroke="${INK}" stroke-width="1"/>`).join('')}<g class="wc-bob"><path d="M84,58 Q96,66 110,58 Z" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/></g><rect x="138" y="52" width="12" height="11" fill="${P2}" stroke="${INK}" stroke-width="1.5"/><rect x="143" y="44" width="3" height="8" fill="${INK}"/>${[0,.6,1.2].map(d=>`<circle class="wc-smoke" style="animation-delay:${d}s" cx="144.5" cy="40" r="3" fill="${INK}" opacity=".3"/>`).join('')}<g stroke="${INK}" stroke-width="1.2" fill="${PAPER}"><rect x="160" y="50" width="9" height="8"/><path d="M159,50 L164.5,46 L170,50 Z"/><rect x="172" y="50" width="9" height="8"/><path d="M171,50 L176.5,46 L182,50 Z"/></g>`)
};

export const iconCss=`
.wc-icon{display:block;width:100%;height:auto;margin-bottom:10px;border-radius:12px;background:var(--paper,#FFFCF6)}
.wc-icon *{transform-box:fill-box}
.wc-wave{animation:wc-wave 6s linear infinite}
.wc-grow-x{transform-origin:left center;animation:wc-grow-x 4s ease-out infinite}
.wc-drop{animation:wc-drop 4s ease-out infinite both}
.wc-slide{animation:wc-slide 4s ease-out infinite}
.wc-draw{stroke-dasharray:100;animation:wc-draw 4s ease-out infinite both}
.wc-rise{transform-origin:center bottom;animation:wc-rise 4s ease-out infinite both}
.wc-pulse{animation:wc-pulse 2s ease-in-out infinite}
.wc-pop{transform-origin:center bottom;animation:wc-pop 4s ease-out infinite both}
.wc-glow{transform-origin:center;animation:wc-glow 2.6s ease-in-out infinite}
.wc-flicker{animation:wc-flicker 1.6s ease-in-out infinite}
.wc-light{animation:wc-light 3s ease-in-out infinite both}
.wc-hoist{transform-origin:center bottom;animation:wc-hoist 4.5s ease-out infinite both}
.wc-flag{transform-origin:left center;animation:wc-flag 1.2s ease-in-out infinite alternate}
.wc-spin{transform-origin:center;animation:wc-spin 4s ease-in-out infinite}
.wc-anchor{animation:wc-anchor 4s ease-in-out infinite}
.wc-rudder{animation:wc-rudder 4s ease-in-out infinite}
.wc-arrow{animation:wc-pulse 2s ease-in-out infinite}
.wc-dot{transform-origin:center;animation:wc-pop 4s ease-out .8s infinite both}
.wc-blink{transform-origin:center;transform:scaleY(0);animation:wc-blink 4s ease-in-out infinite}
.wc-spark{transform-origin:center;opacity:0;animation:wc-spark 4s ease-out infinite}
.wc-recoil{animation:wc-recoil 1.5s ease-out infinite}
.wc-puff{transform-origin:center;opacity:0;animation:wc-puff 1.5s ease-out infinite}
.wc-bob{transform-origin:center;animation:wc-bob 2.4s ease-in-out infinite}
.wc-smoke{transform-origin:center;animation:wc-smoke 1.8s ease-out infinite}
.wc-icon:not(.on) *{animation-play-state:paused}
@keyframes wc-wave{to{transform:translateX(20px)}}
@keyframes wc-grow-x{0%{transform:scaleX(0)}35%,85%{transform:scaleX(1)}100%{transform:scaleX(1);opacity:.4}}
@keyframes wc-drop{0%{transform:translateY(-40px);opacity:0}25%,85%{transform:none;opacity:1}100%{opacity:.3}}
@keyframes wc-slide{0%{transform:translateX(-120px);opacity:0}35%,85%{transform:none;opacity:1}100%{opacity:.4}}
@keyframes wc-draw{0%{stroke-dashoffset:100}35%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:.4}}
@keyframes wc-rise{0%{transform:scaleY(0)}30%,85%{transform:scaleY(1)}100%{opacity:.4}}
@keyframes wc-pulse{0%,100%{opacity:.15}50%{opacity:.5}}
@keyframes wc-pop{0%{transform:scale(0);opacity:0}25%{transform:scale(1.12);opacity:1}35%,85%{transform:scale(1)}100%{opacity:.4}}
@keyframes wc-glow{0%,100%{transform:scale(.8);opacity:.15}50%{transform:scale(1.1);opacity:.45}}
@keyframes wc-flicker{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes wc-light{0%{fill:var(--paper-2,#F6F0E4)}30%,80%{fill:var(--gold,#F3CC6B)}100%{fill:var(--paper-2,#F6F0E4)}}
@keyframes wc-hoist{0%{transform:scaleY(.08)}40%,85%{transform:scaleY(1)}100%{transform:scaleY(1);opacity:.5}}
@keyframes wc-flag{from{transform:skewY(-8deg) scaleX(.85)}to{transform:skewY(8deg) scaleX(1)}}
@keyframes wc-spin{0%,10%{transform:rotate(0)}50%,60%{transform:rotate(360deg)}100%{transform:rotate(0)}}
@keyframes wc-anchor{0%,10%{transform:translateY(-22px)}50%,60%{transform:none}100%{transform:translateY(-22px)}}
@keyframes wc-rudder{0%,15%{transform:translateY(-18px)}50%,65%{transform:none}100%{transform:translateY(-18px)}}
@keyframes wc-blink{0%,8%{transform:scaleY(1)}20%,70%{transform:scaleY(0)}74%{transform:scaleY(1)}78%,100%{transform:scaleY(0)}}
@keyframes wc-spark{0%,62%{transform:scale(.4);opacity:0}70%{opacity:1}90%,100%{transform:scale(1.3);opacity:0}}
@keyframes wc-recoil{0%,100%{transform:none}10%{transform:translateX(5px)}}
@keyframes wc-puff{0%{transform:scale(.2);opacity:0}15%{opacity:1}60%,100%{transform:scale(2);opacity:0}}
@keyframes wc-bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-3px) rotate(3deg)}}
@keyframes wc-smoke{0%{transform:translateY(0) scale(.6);opacity:.4}100%{transform:translateY(-22px) scale(1.6);opacity:0}}
@media (prefers-reduced-motion:reduce){.wc-icon *{animation:none!important}}
`;

// 圖示進入畫面才播放，離開就暫停。
export const iconScript=`{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{rootMargin:'40px'});document.querySelectorAll('.wc-icon').forEach(el=>io.observe(el));}`;
