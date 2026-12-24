/* Locally rendered outdoor gear shopping map; no external tiles, API key or tracking. */
const OUTDOOR_ZONES={
 ginza:{
  id:'ginza',
  label:'银座 · 京桥 · 丸之内',
  sub:'12/30 晚上（顺路吃築地すしくろ）',
  color:'#b75243',
  badge:'NIGHT SHOPPING · 12/30',
  summary:'紧扣 12/30 晚上银座逛街与 INZ 寿司路线：银座主街看始祖鸟／迪桑特水沢，饭后 3 分钟到京桥 Montbell 旗舰店（开到 21:00）；若 20:00 前到东京站侧，可顺逛丸之内 Nanga／猛犸象与大丸 11F 石井体育。',
  walk:{
   title:'银座 → 寿司晚餐 → 京桥 Montbell',
   places:['GINZA SIX Tokyo Japan','DESCENTE GINZA Tokyo Japan','Tsukiji Sushi Kuro Ginza INZ Tokyo Japan','mont-bell Tokyo Kyobashi Japan'],
   note:'4 站全步行：逛 GINZA SIX（伊东屋/始祖鸟）→ 迪桑特银座 → 银座 INZ 1 B1F 晚餐 → 步行 3–5 分钟到京桥 Montbell（21:00 关门）。'
  },
  walk2:{
   title:'有乐町 → 丸之内（Nanga / 猛犸象）→ 大丸石井体育',
   places:['Yurakucho Station Tokyo Japan','KITTE Marunouchi Tokyo Japan','Shin-Marunouchi Building Tokyo Japan','Daimaru Tokyo Japan'],
   note:'4 站步行约 12 分钟：KITTE 逛猛犸象／Snow Peak → 新丸大厦看 Nanga／迪桑特 → 大丸 11F 石井体育（20:00 关门，可试鞋并办免税）。'
  },
  viewBox:'0 0 640 350',
  backdrop:`
   <rect width="640" height="350" rx="12" fill="#f0f1e7"/>
   <path d="M56 32 L118 32 L118 145 L56 145 Z" fill="#dce4d4"/>
   <text x="64" y="54" class="geo-label">皇居方向</text>
   <path d="M210 20 L210 330 M395 20 L395 330 M35 128 L595 128 M35 232 L595 232" stroke="#e2e3d7" stroke-width="2" fill="none"/>
   <rect x="408" y="42" width="120" height="44" rx="6" fill="#e6eadf" stroke="#ced6c4"/>
   <text x="468" y="69" text-anchor="middle" class="geo-label">JR 东京站</text>
   <rect x="96" y="150" width="88" height="30" rx="6" fill="#e6eadf" stroke="#ced6c4"/>
   <text x="140" y="169" text-anchor="middle" class="geo-label">有乐町站</text>
   <text x="530" y="290" class="geo-label">银座核心区</text>
   <text x="528" y="218" class="geo-label">京桥 / 八重洲</text>`,
  stops:[
   {
    n:1,id:'gsix',x:280,y:284,dx:0,dy:30,anchor:'middle',
    short:'GINZA SIX',
    name:'GINZA SIX（5F 始祖鸟 / 4F Goldwin）',
    area:'银座 6 丁目 · 12/30 散步路线内',
    hours:'百货常规 10:30–20:30（12/30–31 以门口告示为准）',
    tax:'✅ 馆内可办免税（按 2026/11 新规先含税付款、离境查验退税）',
    brands:'Arc’teryx 始祖鸟（5F）、Goldwin 快闪/专柜（4F）',
    picks:'始祖鸟全球调价后价格与国内差距不大（Beta Jacket 约 ¥68,200、Atom Hoody 约 ¥49,500），主要优势是码数与配色全、不用配货；旁边的伊东屋也在同一条街。',
    q:'GINZA SIX Tokyo'
   },
   {
    n:2,id:'descente',x:445,y:276,dx:0,dy:30,anchor:'middle',
    short:'DESCENTE 银座',
    name:'DESCENTE GINZA（迪桑特银座旗舰）',
    area:'银座 5 丁目 · 距 GINZA SIX 步行 3 分钟',
    hours:'百货/旗舰常规营业至 20:00 前后（年末提前核对）',
    tax:'✅ 满未税 ¥5,000 通常可办免税（以店内柜台为准）',
    brands:'Descente ALLTERRAIN · 水沢羽绒服 · 滑雪机能线',
    picks:'国内水沢羽绒服专柜常破万，日本本土（约 ¥110,000–¥198,000）叠加汇率与退税常便宜 30%–50%，且日线独占款式多。',
    q:'DESCENTE GINZA Tokyo'
   },
   {
    n:3,id:'inz',x:265,y:202,dx:-16,dy:18,anchor:'end',
    short:'INZ 寿司晚餐',
    name:'築地すしくろ 銀座インズ店（晚餐据点）',
    area:'银座 INZ 1 B1F · 有乐町站 D7 口 1 分钟',
    hours:'11:00–22:00（L.O. 21:30；1/1–1/2 休业）',
    tax:'餐饮现场排队 · 支持信用卡与 Suica（不支二维码）',
    brands:'先逛再吃，或 19:15 吃完再走 4 分钟去京桥 Montbell',
    picks:'不开放网上预约，现场排队等位时若排得长，可以先在有乐町/京桥交界处分头看店。',
    q:'Tsukiji Sushi Kuro Ginza INZ Tokyo'
   },
   {
    n:4,id:'montbell_kyobashi',x:445,y:168,dx:18,dy:5,anchor:'start',
    short:'Montbell 京桥',
    name:'モンベル 東京京橋店（都内旗舰大店）',
    area:'京桥 3-1-1 东京 Square Garden 1–2F · 银座一丁目站 2 分钟',
    hours:'11:00–21:00（比周边百货晚 1 小时关，吃完寿司还来得及）',
    tax:'⚠️ 本店不支持免税（非免税店），但含税价已远低于国内',
    brands:'Montbell 梦倍路全系列（硬壳 / 羽绒 / 徒步裤）',
    picks:'硬壳 Storm Cruiser（¥28,600）、800蓬 Light Alpine Down（¥26,000）、Plasma 1000（¥27,940–¥41,800）、Light Shell / Cliff 裤（¥7,800–¥12,000）。全系亚洲剪裁，闭眼性价比最高。',
    q:'mont-bell Tokyo Kyobashi'
   },
   {
    n:5,id:'marunouchi',x:210,y:96,dx:0,dy:-18,anchor:'middle',
    short:'丸之内 (Nanga/猛犸象)',
    name:'丸之内商圈（新丸大厦 4F ＋ KITTE ＋ Brick Square）',
    area:'东京站丸之内口侧 · 有乐町步行约 8–10 分钟',
    hours:'商铺多为 11:00–20:00/21:00（12/31 提前关门）',
    tax:'✅ 大型商厦内多数直营店支持免税',
    brands:'Nanga（新丸 4F）、Descente（新丸 4F）、Mammut & Snow Peak（KITTE）、Goldwin（Brick Square 1F）',
    picks:'Nanga Aurora 极光羽绒服含税约 ¥49,500（国内常 ¥3,200–4,500）；KITTE 可顺看猛犸象 AF 亚洲版软壳裤与 Snow Peak 阻燃羽绒。',
    q:'Shin-Marunouchi Building Tokyo'
   },
   {
    n:6,id:'ishii_daimaru',x:385,y:96,dx:18,dy:5,anchor:'start',
    short:'大丸 11F 石井体育',
    name:'石井スポーツ 大丸東京店（大丸百货 11F）',
    area:'JR 东京站八重洲北口直连 · 距京桥 Montbell 步行 6 分钟',
    hours:'10:00–20:00（原银座石井与好日山荘均已于 2022 年闭店）',
    tax:'✅ 支持大丸百货免税柜台',
    brands:'La Sportiva 登山鞋、猛犸象、各品牌登山装备',
    picks:'银座最近能买 La Sportiva 并退税的点；但鞋款和尺码库存不如新宿西口店全，若 20:00 前赶不及或断码，改去新宿西口店更稳。',
    q:'Ishii Sports Daimaru Tokyo'
   }
  ]
 },
 shinjuku:{
  id:'shinjuku',
  label:'新宿西口 · 南口 · 东口',
  sub:'12/30 下午 / 12/31 上午（试 La Sportiva 登山鞋最全）',
  color:'#437d80',
  badge:'TRY BOOTS & GEAR · SHINJUKU',
  summary:'离新大久保住宿区仅 1 站山手线，推荐在 12/30 入住酒店后或 12/31 12:30 牛角烤肉之前逛完：石井体育西口店试穿 La Sportiva 登山鞋，南口看 Montbell / L-Breath，东口逛 9 层旗舰 Alpen TOKYO 一站凑免税。',
  walk:{
   title:'新宿石井体育 → Montbell → L-Breath → Alpen',
   places:['Ishii Sports Yodobashi Shinjuku West Tokyo Japan','mont-bell Shinjuku South Exit Tokyo Japan','L-Breath Shinjuku Tokyo Japan','Alpen TOKYO Shinjuku Japan'],
   note:'4 站环新宿步行一圈约 18 分钟：先西口试鞋，再依次逛南口与东口集合店，全程可凑未税 ¥5,000 免税。'
  },
  viewBox:'0 0 640 350',
  backdrop:`
   <rect width="640" height="350" rx="12" fill="#f0f1e7"/>
   <path d="M270 30 L270 320 M60 175 L580 175" stroke="#e2e3d7" stroke-width="2" fill="none"/>
   <rect x="218" y="138" width="128" height="72" rx="8" fill="#e6eadf" stroke="#ced6c4"/>
   <text x="282" y="171" text-anchor="middle" class="geo-label">JR 新宿站</text>
   <text x="282" y="191" text-anchor="middle" class="geo-label">（西口 ⇄ 东口）</text>
   <path d="M282 138 L282 62" stroke="#9aa896" stroke-width="3" stroke-dasharray="6 5"/>
   <text x="282" y="48" text-anchor="middle" class="geo-label">↑ 山手线 1 站回新大久保住宿区</text>
   <text x="95" y="65" class="geo-label">新宿西口电器户外区</text>
   <text x="485" y="65" class="geo-label">新宿东口商圈</text>
   <text x="355" y="315" class="geo-label">新宿南口 / 东南口</text>`,
  stops:[
   {
    n:1,id:'ishii_shinjuku',x:135,y:175,dx:0,dy:-22,anchor:'middle',
    short:'石井体育 西口店',
    name:'石井スポーツ ヨドバシ新宿西口店',
    area:'新宿站西口 Yodobashi 商圈 · 试鞋第一站',
    hours:'12/30 常规营业（一般至 21:00/22:00；12/31 留意早关）',
    tax:'✅ 支持免税（按 2026/11 新规先含税付款，离境查验退税）',
    brands:'La Sportiva 登山鞋（重点！）、Mammut 猛犸象、各品牌硬壳',
    picks:'重点试穿 La Sportiva Aequilibrium Trek GTX（含税约 ¥51,700）、ST GTX（¥62,700）、Trango TRK（¥29,800）、TX4/TX5。欧版偏窄瘦，务必配厚袜试大半码到 1 码！',
    q:'Ishii Sports Yodobashi Shinjuku West Tokyo'
   },
   {
    n:2,id:'montbell_shinjuku',x:250,y:272,dx:-14,dy:6,anchor:'end',
    short:'Montbell 南口',
    name:'モンベル 新宿南口店',
    area:'JR 新宿站南口步行 3 分钟',
    hours:'常规 10:00–21:00（12/31 年末营业时间以门店内通告为准）',
    tax:'部分直营店不免税，购买前先向店员确认；本土原价已比国内低约一半',
    brands:'Montbell 硬壳、羽绒服、软壳裤、抓绒与保暖配件',
    picks:'补齐 12/30 晚上京桥店没来得及试的尺码；亚洲剪裁很贴合身形，适合一次配齐冲锋衣 + 羽绒内胆 + 徒步裤。',
    q:'mont-bell Shinjuku South Exit Tokyo'
   },
   {
    n:3,id:'lbreath',x:405,y:258,dx:18,dy:6,anchor:'start',
    short:'L-Breath 新宿',
    name:'L-Breath 新宿店（多楼层综合户外店）',
    area:'JR 新宿站南口/东南口对面',
    hours:'常规约 11:00–21:00（12/31 多提前至 18:00–20:00 关门）',
    tax:'✅ 大型连锁户外店支持免税（未税满 ¥5,000）',
    brands:'Montbell、Mammut 猛犸象、The North Face、La Sportiva、各类鞋袜',
    picks:'适合同店把衣服、裤子、徒步袜和配件凑满免税门槛；猛犸象裤子记得认准标有 AF（Asian Fit）的亚洲版型。',
    q:'L-Breath Shinjuku Tokyo'
   },
   {
    n:4,id:'alpen',x:475,y:122,dx:0,dy:-20,anchor:'middle',
    short:'Alpen TOKYO',
    name:'Alpen TOKYO（新宿东口 9 层旗舰店）',
    area:'JR 新宿站东口步行 1 分钟',
    hours:'常规至 22:00（12/31 历年多缩为 11:00–20:00）',
    tax:'✅ 整栋楼支持免税',
    brands:'Alpen Outdoors、The North Face 日线、Arc’teryx、登山鞋与露营装备',
    picks:'全东京货最全的综合运动户外商城之一，一站比较各大品牌羽绒、冲锋衣和裤装剪裁最省时。',
    q:'Alpen TOKYO Shinjuku'
   }
  ]
 }
};

const GEAR_CHEATSHEET=[
 {cat:'户外登山鞋',brand:'La Sportiva（拉思珀蒂瓦）',models:'Aequilibrium Trek GTX（国内常 2,000–2,800 元 → 日本含税约 ¥51,700，退税后约 1,950 元）｜Trango TRK GTX（约 ¥29,800）｜Aequilibrium ST GTX（约 ¥62,700）',tip:'小红书共识：欧版鞋楦偏窄瘦，配厚徒步袜务必比日常运动鞋买大半码至 1 码，在新宿石井体育试脚最稳。'},
 {cat:'硬壳冲锋衣',brand:'Montbell / Mammut / Goldwin',models:'Montbell Storm Cruiser（约 ¥28,600，退税/汇率后约国内半价）；始祖鸟 Beta Jacket（¥68,200）调价后国内差价已不大，主要图配色与尺码全。',tip:'追求极致性价比选 Montbell；想要高颜值都市机能选 Goldwin 或猛犸象折扣款。'},
 {cat:'羽绒服',brand:'Montbell / Nanga / Descente 水沢',models:'Montbell Light Alpine Down Parka 800蓬（约 ¥26,000）｜Plasma 1000（¥27,940–¥41,800）｜Nanga Aurora（¥49,500）｜迪桑特水沢（¥110,000–¥198,000）',tip:'Nanga 在新丸大厦 4F、水沢在银座 5 丁目新旗舰店；水沢相比国内专柜常省 30%–50%。'},
 {cat:'户外徒步裤',brand:'Montbell / Mammut AF / TNF 日线 / 山与道',models:'Montbell Light Shell（¥9,000–¥12,000）、Cliff Light（¥7,800–¥11,000）｜Mammut Runbold（¥18,000–¥26,000）｜TNF Alpine Light（¥17,000–¥24,000）',tip:'Montbell 本土款即亚洲版型；买猛犸象或 TNF 优先看标签上的 AF（Asian Fit），山与道约 ¥18,000–¥25,000 需碰库存。'}
];

let outdoorZone='ginza',selectedStoreIdx=0;

function outdoorMapSVG(z){
 const stops=z.stops;
 let paths='';
 stops.slice(1).forEach((b,i)=>{
  const a=stops[i];
  const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
  const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
  const off=i%2?-20:20;
  const d=`M ${a.x} ${a.y} Q ${mx-dy/len*off} ${my+dx/len*off} ${b.x} ${b.y}`;
  paths+=`<path d="${d}" fill="none" stroke="${z.color}" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#out-arrow-${z.id})" class="route-line"/>`;
 });
 return `<svg viewBox="${z.viewBox}" class="route-svg outdoor-svg" role="group" aria-label="${z.label}户外购物路线示意图">
  <defs><marker id="out-arrow-${z.id}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="${z.color}"/></marker></defs>
  ${z.backdrop}
  <g aria-hidden="true">${paths}</g>
  ${stops.map((s,i)=>{
   const sel=selectedStoreIdx===i;
   return `<g role="button" tabindex="0" data-store-idx="${i}" aria-label="第${s.n}站 ${s.name}" aria-pressed="${sel}" class="store-pin ${sel?'is-selected':''}">
    <circle cx="${s.x}" cy="${s.y}" r="${sel?15:12}" fill="${sel?'var(--red)':z.color}" stroke="#fffef8" stroke-width="3"/>
    <text x="${s.x}" y="${s.y+5}" text-anchor="middle" class="store-num">${s.n}</text>
    <text x="${s.x+s.dx}" y="${s.y+s.dy}" text-anchor="${s.anchor}" class="store-label">${s.short}</text>
   </g>`;
  }).join('')}
  <g class="north" transform="translate(-570 0)" aria-hidden="true"><path d="M608 22 l-5 13 h10Z" fill="#778878"/><text x="608" y="52" text-anchor="middle">N</text></g>
 </svg>`;
}

function outdoorMap(){
 const z=OUTDOOR_ZONES[outdoorZone];
 if(selectedStoreIdx>=z.stops.length)selectedStoreIdx=0;
 const s=z.stops[selectedStoreIdx];
 const walkCard=b=>`<article><span>Google 步行串点 · ${b.places.length}站</span><h4>${b.title}</h4><a href="${googleDirections(b.places,'walking')}" target="_blank" rel="noopener noreferrer">在 Google 地图打开串联路线 ↗</a><small>${b.note}</small></article>`;
 content.innerHTML=`<section class="chapter">
  <div class="eyebrow">OUTDOOR GEAR SHOPPING MAP</div>
  <h2 class="panel-title">东京户外买买买 · 分区路线图</h2>
  <p>点击地图上的数字标记或下方门店卡片查看品牌、参考日元价、免税与营业提示；支持一键打开 Google 地图步行串联。</p>
  <div class="outdoor-zone-switch" role="tablist" aria-label="选择购物片区">
   <button data-outdoor-zone="ginza" aria-pressed="${outdoorZone==='ginza'}">① 银座·京桥·丸之内（12/30 晚）</button>
   <button data-outdoor-zone="shinjuku" aria-pressed="${outdoorZone==='shinjuku'}">② 新宿西口—东口（试鞋主站）</button>
  </div>
  <div class="outdoor-banner">
   <span class="map-day-eyebrow">${z.badge}</span>
   <p>${z.summary}</p>
  </div>
  <div class="route-map-body is-detail">
   <div class="route-map-canvas">${outdoorMapSVG(z)}</div>
   <div class="route-map-detail">
    <div class="stop-inspector" aria-live="polite">
     <span class="map-day-eyebrow">第 ${s.n} / ${z.stops.length} 站 · ${s.area}</span>
     <h3>${s.name}</h3>
     <p><b>主打品牌：</b>${s.brands}</p>
     <p><b>营业参考：</b>${s.hours}</p>
     <p><b>免税说明：</b>${s.tax}</p>
     <div class="next-leg"><small>怎么买最值</small><p>${s.picks}</p></div>
     <a class="map" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q)}" target="_blank" rel="noopener noreferrer">打开这一站 Google 地图 ↗</a>
     <div class="stop-paging">
      <button data-store-idx="${selectedStoreIdx-1}" ${selectedStoreIdx===0?'disabled':''}>← 上一家</button>
      <button data-store-idx="${selectedStoreIdx+1}" ${selectedStoreIdx===z.stops.length-1?'disabled':''}>下一家 →</button>
     </div>
    </div>
   </div>
  </div>
  <div class="walk-route-cards">${walkCard(z.walk)}${z.walk2?walkCard(z.walk2):''}</div>
  <h3 class="section-space">本区门店顺序速览</h3>
  <div class="outdoor-store-list">
   ${z.stops.map((st,i)=>`<button class="store-chip ${selectedStoreIdx===i?'active':''}" data-store-idx="${i}"><b>${st.n}. ${st.short}</b><span>${st.brands}</span></button>`).join('')}
  </div>
  <h3 class="section-space">重点装备怎么挑（国内贵 · 日本划算）</h3>
  <div class="gear-grid">
   ${GEAR_CHEATSHEET.map(g=>`<article class="info-card"><small>${g.cat}</small><h3>${g.brand}</h3><p>${g.models}</p><p class="fine-print">${g.tip}</p></article>`).join('')}
  </div>
  <div class="notice"><b>年末营业与 2026/11 新退税提醒：</b>① <b>12/31（大晦日）</b>多数百货与户外店会提前到 <b>18:00–20:00</b> 关门，<b>1/1</b> 银座商圈大多休息，建议把集中购物放在 <b>12/30 下午/晚上</b> 或 <b>12/31 上午（12:30 牛角烤肉之前）</b>；② 2026/11/1 起日本实行「先含税付款、离境机场查验后退税」，买大件冲锋衣、羽绒服和登山鞋时<b>切勿提前塞进托运行李</b>，且 Montbell 京桥直营店不支持免税（但含税价已很低）。</div>
 </section>`;
}

document.addEventListener('click',e=>{
 const zBtn=e.target.closest('[data-outdoor-zone]');
 const sBtn=e.target.closest('[data-store-idx]');
 const openOutdoor=e.target.closest('[data-open-outdoor]');
 if(zBtn){outdoorZone=zBtn.dataset.outdoorZone;selectedStoreIdx=0;outdoorMap();return;}
 if(sBtn&&!sBtn.disabled){const n=+sBtn.dataset.storeIdx;if(n>=0&&n<OUTDOOR_ZONES[outdoorZone].stops.length){selectedStoreIdx=n;outdoorMap();}return;}
 if(openOutdoor){if(openOutdoor.dataset.openOutdoor)outdoorZone=openOutdoor.dataset.openOutdoor;selectedStoreIdx=0;view='outdoor';render();document.querySelector('.journal').scrollIntoView({behavior:'smooth',block:'start'});}
});
document.addEventListener('keydown',e=>{
 if(e.target.matches('g[data-store-idx]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}
});
