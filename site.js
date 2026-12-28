/* Comportamento de todas as páginas do site. Os trabalhos ficam em data.js; os números da página Para marcas, em marcas.js. */
(function(){
const W = window.WORKS.map((r,i)=>({slug:r[0],title:r[1],year:r[2],thumb:u(r[3]),vids:r[4]||[],imgs:(r[5]||[]).map(u),desc:r[6]||"",feat:r[7]||0}));
function u(s){return /^https?:/.test(s)?s:/^imagens\//.test(s)?"/"+s:window.CDN+s}
const mp4=v=>"/"+v.slice(4);
const $=s=>document.querySelector(s);
const PAGE=document.body.dataset.page||"";
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* ---------- idioma PT / EN ---------- */
const EN={
 "nav.brands":"For brands","menu":"Menu","seeall":"See all work","dr.s":"(Where to?)","dr.t":"Tell me<br>what you <span class=\"ser\">need</span>","dr.1p":"Results from my sponsored posts, cases with video and what I deliver as a creator.","dr.1b":"See the page for brands","dr.2p":"Courses filmed in your space and delivered edited, ready for your platform.","dr.2b":"See how it works","dr.3p":"Send me the date, the place and what you need. A loose idea is fine.","ix.h":"All <span class=\"ser\">work</span>","ctab":"Start a conversation",
 "vq.t":"Who it's <span class=\"ser\">for</span>","vq.p":"Professionals in any field who sell courses, train teams or want to teach what they know without worrying about the technical side. I work with monthly packages.","fq.t":"Common <span class=\"ser\">questions</span>","vh":"Video course <span class=\"ser\">production</span>",
 "fq0q":"Do I need a studio?","fq0a":"No. The set is built in your space: office, clinic or living room.",
 "fq1q":"I've never been on camera. Will you help?","fq1a":"Yes. I direct the recording, and the planning before each session is there so you arrive knowing what you'll say.",
 "fq2q":"Is the video ready for Hotmart or another platform?","fq2a":"Yes. You get a final file ready to upload to the platform you use.",
 "pm.creator":"(Creator)","pm.base":"(Based in)","pm.upd":"(Updated)","pm.h":"<span class=\"line\"><span>For</span></span><span class=\"line\"><span>brands<span class=\"acc\">.</span></span></span>","pm.lede":"Director, videomaker and photographer. I <strong>create, film and edit</strong> the content from start to finish, with a cinematic look and the pace of social media. Cars, culture, behind the scenes and, now, home.","pm.real":"Real Instagram metrics · Ana Frontzek ©2026","pm.acc":"The account","pm.30":"Last 30 days","pm.big":"An audience that <em>watches, interacts and saves</em>, and goes beyond my followers.","pm.pub":"Sponsored <span class=\"ser\">posts</span>","pm.res":"Results per post","pm.note":"Public numbers for each Instagram post (@anafrontzek or the brand's profile, as a collab). Tap a card to open the post.","pm.org":"Behind the scenes & <span class=\"ser\">organic</span>","pm.aut":"Original content","pm.del":"What I deliver","pm.f1":"Vertical videos I script, film and edit, with direction, color and music. Posted on my profile or as a collab.","pm.f2t":"UGC for ads","pm.f2":"Short videos with different hooks, made to perform in the brand's paid ads.","pm.f3t":"Photos","pm.f3":"Edited photos of the product in use and in its setting, ready for website, e-commerce and social.","pm.f4":"Real-time stories for events, launches and experiences.","pm.combo":"Nothing here is a fixed package: <span class=\"acc\">we choose together the format that makes the most sense</span> for the brand and the campaign.","pm.wk":"Main <span class=\"ser\">work</span>","pm.ct":"Let's<br>create <span class=\"star\">✱</span>","pm.ctl":"Tell me about the product and the campaign goal and I'll put together a content proposal.","pm.look":"What are you looking for?","pm.t2":"UGC for ads","pm.t3":"Product exchange","pm.t4":"Event coverage","pm.t5":"Film / campaign","pm.bph":"Which brand?","pm.iph":"Product, goal, format... a loose idea is fine.",
 "avail":"Available for projects","nav.works":"Work","nav.index":"Index","nav.va":"Video courses","nav.about":"About","nav.contact":"Contact",
 "h1":"Filmmaker & photographer<br>in São Paulo, Brazil","h2":"Automotive, fashion<br>& music photo and video","h3":"projects","scroll":"Scroll",
 "svc.t":"What I <span class=\"ser\">do</span>","svc.s":"(Services)","sv1":"Direction","sv2":"Scriptwriting","sv3":"Filming","sv4":"Editing","sv5":"Photography","sv6":"Automotive Advertising","sv7":"Event Coverage","sv8":"Creator Content","sv9":"Video Courses",
 "br.t":"Brands I've<br><span class=\"ser\">worked</span> with","ix.t":"Full <span class=\"ser\">index</span>","cr.t":"As a <span class=\"ser\">creator</span>","va.t":"Video <span class=\"ser\">courses</span>","ab.t":"Behind the <span class=\"ser\">camera</span>","br.s":"(Clients)","ft.t":"Featured<br><span class=\"ser\">work</span>","ft.s":"(Selection)","ft.h":"Hover the showcase · click to open a project",
 "f.all2":"Photo + video","f.video":"Video only","f.foto":"Photo only",
 "cr.s":"(Content for brands)","cr.big":"Content made for social, with a <em>cinematic finish</em>. I live the experience, film it and deliver it ready to post.",
 "va.s":"(For courses and experts)","va.big":"Your course looking like <em>a film</em>, not a recorded call.","va.sub":"I bring cinema-grade camera, light and sound to your space and deliver edited lessons, ready for your platform. For professionals in any field, in monthly packages.","va.cta":"Produce my video courses",
 "va.1t":"Planning","va.1p":"Topics, length and order of the lessons. You send script and slides before each session.","va.2t":"Filming","va.2p":"A set built in your space. You and your slides, switched live.","va.3t":"Editing","va.3p":"Cuts, color, clean audio and titles. Motion graphics in your brand identity, if you want.","va.4t":"Delivery","va.4p":"First cut within 5 business days and a final file ready to upload.","va.kit":"Sony A7 IV & FX30 · Sigma 35mm f/1.4 · 24-70mm f/2.8 · Sokani X100 · Colbor CL60 · Hollyland Lark M1",
 "ab.s":"(About)","ab.big":"I'm a creative professional who turns ideas into <em>visual projects with personality</em>.","ab.p0":"I'm a filmmaker and photographer based in São Paulo, Brazil. I work mostly with cars and motorsport, and also with fashion, music, events and advertising.","ab.p1":"I like exploring new possibilities, connecting concept and form, and creating work that communicates with clarity and impact.","ab.p2":"Every project is a chance to understand a need, find a path of its own and bring to life something that makes sense to whoever is on the other side.","st.1":"Projects","st.2":"With video","st.3":"Years","ab.cap":"Ana Frontzek — on set","dc.s":"(Best takes<br>2023 — 2026)",
 "ct.s":"(Contact)","ct.t":"Let's<br>create <span class=\"star\">✱</span> <span class=\"ser\">together</span>",
 "fm.name":"Your name","fm.nameph":"What should I call you?","fm.brand":"Brand / company","fm.opt":"Optional","fm.need":"What do you need?","fm.t1":"Video","fm.t2":"Photography","fm.t3":"Photo + video","fm.t4":"Creator content","fm.t5":"Video courses","fm.t6":"Not sure yet","fm.when":"When?","fm.w1":"No date yet","fm.w2":"This month","fm.w3":"Next few months","fm.idea":"Tell me a bit (optional)","fm.ideaph":"A loose idea is fine. We'll shape it together.","fm.send":"Send on WhatsApp","fm.mail":"or send by email",
 "ft.rights":"All rights reserved","ft.top":"Back to top"
};
const T={pt:{photoVideo:"Foto + Vídeo",video:"Vídeo",photo:"Fotografia",works:"trabalhos",watch:"▶ Assistir",seePhotos:"Ver fotos",seeMore:"Ver mais",older:"Ver anos anteriores",hideOlder:"Ocultar anos anteriores",back:"← Voltar",year:"Ano",type:"Tipo",tags:"Tags",photos:"Fotos",client:"Cliente",area:"Área",credits:"Ficha técnica",next:"Próximo projeto →",all:"Todos",ctaQ:"Quer algo nessa linha?",ctaB:"Vamos conversar →",alsoBrands:"E também:",projects:"Projetos",videos:"Vídeos",place:"Local",role:"Função",delivered:"Entregas",openP:"Ver projeto completo →",soonV:"Vídeo do projeto",projOf:"projetos"},
 en:{photoVideo:"Photo + Video",video:"Video",photo:"Photography",works:"projects",watch:"▶ Watch",seePhotos:"See photos",seeMore:"See more",older:"See previous years",hideOlder:"Hide previous years",back:"← Back",year:"Year",type:"Type",tags:"Tags",photos:"Photos",client:"Client",area:"Field",credits:"Credits",next:"Next project →",all:"All",ctaQ:"Want something like this?",ctaB:"Let's talk →",alsoBrands:"Also:",projects:"Projects",videos:"Videos",place:"Location",role:"Role",delivered:"Delivered",openP:"See full project →",soonV:"Project video",projOf:"projects"}};
let LANG="pt";try{if(localStorage.getItem("af-lang")==="en")LANG="en"}catch(e){}
const t=k=>T[LANG][k];
function applyLang(){
  document.documentElement.lang=LANG==="en"?"en":"pt-BR";
  document.querySelectorAll("[data-i18n]").forEach(el=>{if(el.dataset.pt===undefined)el.dataset.pt=el.innerHTML;const k=el.dataset.i18n;el.innerHTML=LANG==="en"&&EN[k]?EN[k]:el.dataset.pt});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{if(el.dataset.ppt===undefined)el.dataset.ppt=el.placeholder;const k=el.dataset.i18nPh;el.placeholder=LANG==="en"&&EN[k]?EN[k]:el.dataset.ppt});
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===LANG));
  splitCta();
}
const kind=w=>w.vids.length&&w.imgs.length?t("photoVideo"):w.vids.length?t("video"):t("photo");

/* ---------- números do Instagram (insights) ---------- */
const IG={Dg6EMIQB5Mm:[17200,318,48,0,62,"fiatbr"],Dg3ugPKhhMY:[21200,262,16,0,37,"fiatbr"],DOKE8uqAJ81:[2971649,173119,259,555,333],DPUje8nksGy:[17122,484,44,51,41],DQphuMiAGTZ:[16035,878,74,65,67],DRfoRzokvm4:[16213,296,11,12,10],"DSC6eP-AK25":[20742,722,58,11,26],DUEjswtADPP:[28994,1001,108,72,74],Dav_8pigRUl:[16300,928,46,58,47],DbbwA08FoSw:[0,677,16,17,10],DclojnahACC:[12300,528,44,32,44],DcwlBTUFhqH:[10411,551,43,15,11],DdB9V2Lxt3W:[6087,350,30,20,9],DdmfOFqR0SY:[5551,294,30,22,19],Deh39kJTf4J:[52300,3537,179,252,221],DeuzYg3GZ4q:[21027,842,29,17,21,"fordbrasil"],DfetcL_lqsR:[55074,6808,77,345,254],DgI6B1_BTeu:[12700,744,69,30,40],DHtkDUHyFlK:[19348,817,102,19,45],DWUooT0klZK:[26647,1001,15,46,45,"eurobikeoficial"],DaB5ibZjMCc:[18952,840,92,16,25],DekJaUMlmtJ:[6466,364,10,8,4],DM82LIYMeWV:[66409,855,25,19,42,"pedrospina"],DNbmXtgyAQb:[47469,702,27,10,9],DTJnf75DCAB:[26854,412,39,11,12],DXkJwZxFqjL:[14655,770,60,21,15],DfNnKh5mi43:[0,607,19,0,0,"fordbrasil"],DfPlviYNsDB:[0,634,12,0,83,"fordbrasil"],DfpyFentw87:[0,350,19,0,88,"fordbrasil"],DgQf6GhowvK:[0,298,12,0,0,"fordbrasil"],DgVzBghh8Nm:[0,423,22,0,24,"fordbrasil"],DgdpiakoyTE:[0,754,13,0,0,"fordbrasil"]};
const IGP={"aftermovie-formula-4-abarth-fiat":["Dg6EMIQB5Mm","Dg3ugPKhhMY"],"fia-wec-6-horas-de-sao-paulo-ford-1":["Dav_8pigRUl","DdmfOFqR0SY"],"fia-wec-6-horas-de-sao-paulo-ford":["DbbwA08FoSw","DeuzYg3GZ4q"],"expedicao-ford-bronco":["DPUje8nksGy"],"expedicao-ford-tremor":["DQphuMiAGTZ"],"fotografia-expedicao-ford-tremor":["DRfoRzokvm4"],"mustang-dark-horse-ford":["DOKE8uqAJ81"],"fotografia-mustang-dark-horse":["DSC6eP-AK25"],"ready-set-ford":["DUEjswtADPP"],"f1-w-ford":["DfetcL_lqsR"],"festival-interlagos-reels-ford":["DclojnahACC","DdB9V2Lxt3W"],"festival-interlagos-ford":["DcwlBTUFhqH"],"backstage-mustang-dark-horse-ford":["DNbmXtgyAQb","DM82LIYMeWV"],"mustang-dark-horse-natal-2025":["DTJnf75DCAB"],"lancamento-ferrari-12cilindri":["DHtkDUHyFlK"],"bmw-m2cs-eurobike-magazine":["DWUooT0klZK"],"cadillac-brasil":["DaB5ibZjMCc","DekJaUMlmtJ"],"making-of-62-anos-mustang-ford":["DXkJwZxFqjL"],"nascar-brasilia-ford":["DgVzBghh8Nm","DgdpiakoyTE"],"nascar-chapeco-ford":["DfPlviYNsDB","DfpyFentw87","DfNnKh5mi43","DgQf6GhowvK"],"backstage-cyberpunk-edgerunners":["DgI6B1_BTeu"]};
const igUrl=c=>`https://www.instagram.com/${IG[c][5]?IG[c][5]+"/":""}p/${c}/`;
const nfmt=n=>{const en=LANG==="en";if(n>=1e6)return (+(n/1e6).toFixed(2)).toString().replace(".",en?".":",")+(en?"M":" mi");if(n>=1e4)return (Math.round(n/100)/10).toString().replace(".",en?".":",")+(en?"K":" mil");return n.toLocaleString(en?"en-US":"pt-BR")};
const nfh=n=>{const s=nfmt(n),m=s.match(/^([\d.,]+)\s?(mi|mil|M|K)$/);return m?`${m[1]}<span class="u">${m[2]}</span>`:s};
const igSum=codes=>{const t=[0,0,0,0,0];codes.forEach(c=>IG[c]&&IG[c].slice(0,5).forEach((v,i)=>t[i]+=v));return t};
const MLBL=[{pt:"Visualizações",en:"Views"},{pt:"Curtidas",en:"Likes"},{pt:"Comentários",en:"Comments"},{pt:"Salvos",en:"Saves"},{pt:"Compartilhamentos",en:"Shares"}];
function igBlock(codes){codes=[...new Set(codes)].filter(c=>IG[c]);if(!codes.length)return "";const t=igSum(codes);
  return `<div class="igb"><span class="mono mute">${LANG==="en"?"On Instagram":"No Instagram"}${codes.length>1?(LANG==="en"?` · ${codes.length} posts`:` · ${codes.length} posts somados`):""}</span><div class="metrics" style="margin-top:10px">${t.map((v,i)=>v?`<div><b>${nfh(v)}</b><span class="mono mute">${MLBL[i][LANG]}</span></div>`:"").join("")}</div><div class="iglinks mono">${codes.map((c,i)=>`<a class="open" href="${igUrl(c)}" target="_blank" rel="noopener">${codes.length>1?(LANG==="en"?"Post ":"Post ")+(i+1):(LANG==="en"?"See post":"Ver post")} ↗</a>`).join("")}</div></div>`}
/* ---------- áreas ---------- */
const AREAS=[
 ["auto","Automotivo","Automotive",/ford|mustang|bronco|tremor|porsche|911|gt3|gt2|bmw|audi|f1|byd|sealion|cadillac|abarth|subaru|wrx|honda|s2000|civic|veneron|jdm|drift|selfmeet|select-car|racing|velozes|wekfest|midnight|motorgrid|hb20|ferrari|cf-moto|wec|interlagos|split-customs|eclipse|soukoukai|carro-baixo|furiozza|mkstreet|autoconcept|tcr|classic-series|reuniao-off|piaz|ballas|macan|bexp|nascar|fiat/],
 ["marcas","Grandes marcas","Major brands",/ford|mustang|bronco|tremor|cadillac|ferrari|bmw|audi|porsche|byd|nike|campari|hellmans|kings|abarth|cf-moto|subaru|hb20|cyberpunk|fiat/],
 ["moda","Moda","Fashion",/fashion|zafira|ballas|difee|desfile|luchiari|kings|nike|well-collective|fenzi|classic-series|poka-pala/],
 ["musica","Música","Music",/batalha|bda|cynthia|carla-sol|corazon|catherine|videoclipe|atividade|anjosbaratas|pocah|poka-pala|interestadual/],
 ["eventos","Eventos","Events",/aftermovie|jdm-culture|selfmeet|select-car|wekfest|midnight|velozes|festival|wec|racing-track|reuniao-off|bexp|lancamento|porsche-cup|copa-hb20|motorgrid|bda|batalha|interestadual|pocah|furiozza|travessia|kitesurf|desfile|gt-series|aniversario|nascar|inauguracao/],
 ["pub","Publicidade","Advertising",/ford|byd|cadillac|abarth|cf-moto|kings|nike|campari|hellmans|bem-bolado|mimos|sao-gualter|brasedo|paito|veneron|eurobike|fenzi|classic-series|split-customs|zafira|subaru|teaser|publicidade|ferrari|audi|raio-x|macan|cyberpunk|fiat/],
 ["backstage","Backstage","Backstage",/backstage|lembrancas|still-para-videoclipe|natal-2025|making-of/],
 ["ensaio","Ensaios","Creative shoots",/after-a-break-up/],
 ["autoral","Autoral","Personal",/bariloche|semelhantes|demo-reel|postcards|best-of/]];
const areasOf=w=>{const a=AREAS.filter(x=>x[3].test(w.slug)).map(x=>x[0]);return a.length?a:["autoral"]};
const areaName=k=>{const a=AREAS.find(x=>x[0]===k);return LANG==="en"?a[2]:a[1]};
const CLIENTS=[[/ford|mustang|bronco|tremor/,"Ford"],[/byd/,"BYD"],[/cadillac/,"Cadillac"],[/abarth/,"Abarth · Fiat"],[/fuelture/,"Fuelture · Fiat"],[/cf-moto/,"CF Moto"],[/kings/,"Kings Sneakers"],[/nike/,"Well Collective · Nike"],[/campari/,"Campari"],[/hellmans/,"Hellmann's · NBA · BDA"],[/eurobike/,"Eurobike Magazine"],[/paito/,"Paito Imports & Antunes Custom"],[/veneron/,"Veneron"],[/jdm/,"JDM Culture"],[/selfmeet/,"Selfmeet"],[/motorgrid/,"Motorgrid"],[/midnight/,"Midnight Club"],[/batalha|bda/,"Batalha da Aldeia"],[/porsche-cup/,"Porsche Cup Brasil"],[/hb20/,"Hyundai"],[/ferrari/,"Ferrari"],[/fenzi/,"Fenzi"],[/classic-series/,"Classic Series"],[/difee/,"Difee Cult"],[/bem-bolado/,"Bem Bolado"],[/mimos/,"Mimos"],[/sao-gualter/,"São Gualter"],[/brasedo/,"Brasero · WorldClass"],[/piaz/,"Valentina Piaz"],[/zafira/,"Záfira"],[/ballas/,"Ballas Club"],[/autoconcept/,"AutoConcept · Motakulture"],[/split-customs/,"Split Customs"],[/subaru/,"Subaru"],[/semelhantes/,"Semelhantes"],[/macan/,"Igor Finzi"],[/cyberpunk/,"CD Projekt Red"]];
const clientOf=w=>{const c=CLIENTS.find(x=>x[0].test(w.slug));return c?c[1]:""};
const splitDesc=d=>{const cr=[],tx=[];(d||"").split("\n").forEach(l=>{const m=l.match(/^([^:]{2,48}):\s*(.+)$/);if(m&&!/https?$/i.test(m[1]))cr.push([m[1].trim(),m[2].trim()]);else if(l.trim())tx.push(l)});return {cr,tx:tx.join("\n")}};
function tags(w){const t=[],T=w.title.toLowerCase();
  [["aftermovie","Aftermovie"],["reels","Reels"],["fashion film","Fashion Film"],["backstage","Backstage"],["publicidade","Publicidade"],["teaser","Teaser"],["short film","Short Film"],["postcards","Postcards"],["expedição","Expedição"]].forEach(([k,v])=>T.includes(k)&&t.push(v));
  t.push(kind(w));return [...new Set(t)];}
const pad=n=>String(n).padStart(2,"0");
const vsrc=id=>id.startsWith("yt:")?"https://www.youtube-nocookie.com/embed/"+id.slice(3)+"?rel=0&modestbranding=1&playsinline=1&color=white":/^https?:/.test(id)?id:"https://www-ccv.adobe.io/v1/player/ccv/"+id+"/embed?bgcolor=%230a0a0a&lazyLoading=true&api_key=BehancePro2View";

/* counts */
const put=(s,v)=>{const e=$(s);if(e)e.textContent=v};
put("#nworks",W.length);put("#s-total",W.length);put("#s-video",W.filter(w=>w.vids.length).length);

/* marquee */
const pool=W.filter((w,i)=>i%2===0).slice(0,24), pool2=W.filter((w,i)=>i%2===1).slice(0,24);
const strip=(arr,rev)=>{const h=arr.map(w=>`<a href="/trabalho/${w.slug}/"><img loading="lazy" src="${w.thumb}" alt="${esc(w.title)}"></a>`).join("");return `<div class="track${rev?" rev":""}">${h}${h}</div>`};
if($("#marquee"))$("#marquee").innerHTML=strip(pool)+strip(pool2,true);

/* featured: mostruário (destaques 1 + mais trabalhos 2) */
const FW=W.filter(w=>w.feat===1).concat(W.filter(w=>w.feat===2)),deck=$("#deck"),stage=$("#stage");
const short=w=>{const d=(w.desc||"").split("\n").find(l=>l.trim()&&!/@/.test(l))||"";return d.length>120?d.slice(0,118)+"…":d};
function renderDeck(){if(!deck)return;deck.innerHTML=FW.map((w,i)=>`<div class="fcard" data-slug="${w.slug}"><img loading="lazy" src="${w.thumb}" alt="${esc(w.title)}"><span class="tag mono">${pad(i+1)}</span><div class="ov"><span class="mono mute">${w.year} · ${areasOf(w).map(areaName).slice(0,2).join(" · ")}</span><h3><a href="/trabalho/${w.slug}/">${esc(w.title)}</a></h3>${clientOf(w)?`<p>${esc(clientOf(w))}</p>`:short(w)?`<p>${esc(short(w))}</p>`:""}<span class="go mono">${w.vids.length?t("watch"):t("seePhotos")} →</span></div></div>`).join("");
$("#fcount").textContent=FW.length+" "+t("works");}
renderDeck();
let fcs=deck?[...deck.children]:[];let fact=0,fx=[];
const flat=()=>matchMedia("(max-width:820px),(hover:none)").matches;
function layDeck(){if(!deck)return;if(flat()){fcs.forEach(c=>{c.style.transform="";c.style.zIndex="";c.classList.remove("act")});return}
  const W0=deck.clientWidth,cw=fcs[0].offsetWidth,n=fcs.length,step=(W0-cw)/(n-1);fx=[];
  fcs.forEach((c,i)=>{const d=i-fact,x=i*step;fx.push(x+cw/2);
    let t;if(d===0)t=`translate(${x}px,-50%) translateY(-14px) perspective(1400px) rotateY(0deg) scale(1.12)`;
    else{const k=Math.min(Math.abs(d),4);t=`translate(${x+(d<0?-1:1)*Math.max(0,24-6*k)}px,-50%) perspective(1400px) rotateY(${d<0?38:-38}deg) scale(${1-.03*k})`}
    c.style.transform=t;c.style.zIndex=d===0?200:100-Math.abs(d);c.classList.toggle("act",d===0)});}
if(stage)stage.addEventListener("mousemove",e=>{if(flat())return;const r=deck.getBoundingClientRect(),x=e.clientX-r.left;let b=0,bd=1e9;fx.forEach((c,i)=>{const dd=Math.abs(c-x);if(dd<bd){bd=dd;b=i}});if(b!==fact){fact=b;layDeck()}});
if(stage)stage.addEventListener("click",e=>{if(flat()||e.target.closest(".fcard"))return;location.hash="#/trabalho/"+FW[fact].slug});
addEventListener("resize",layDeck);layDeck();

/* marcas: faixa de logos */
/* [arquivo, altura] = logo · [nome] = escrito na fonte do site · cor:1 mantém as cores originais */
const LG=[{f:"ford.svg",h:44},{f:"nascar.svg",h:26},{w:"Kings"},{f:"byd.svg",h:20},{f:"cadillac.svg",h:52},{f:"porsche.svg",h:46},{f:"ferrari.svg",h:48},{w:"FIA WEC"},{f:"audi.svg",h:60},{f:"bmw.svg",h:42},{w:"Motakulture"},
 {f:"cdpr.svg",h:28,cor:1},{f:"hyundai.svg",h:40},{f:"subaru.svg",h:44},{f:"nike.svg",h:34},{f:"nba.svg",h:46},{w:"Campari"},{f:"cfmoto.svg",h:20},{w:"Abarth"},{f:"fiat.svg",h:42},{w:"Hellmann's"},{w:"Fuelture"},{w:"JDM Culture"}];
const LAR={"audi.svg":1.0,"bmw.svg":1.0,"byd.svg":4.0,"cadillac.svg":1.0,"cdpr.svg":7.436,"cfmoto.svg":5.071,"ferrari.svg":1.0,"fiat.svg":1.0,"ford.svg":1.0,"hyundai.svg":1.0,"nascar.svg":5.79,"nba.svg":1.0,"nike.svg":1.0,"porsche.svg":1.0,"subaru.svg":1.0};
const lgi=x=>x.f?`<span class="lg" role="img" aria-label="${x.f.replace(".svg","").toUpperCase()}" style="--h:${x.h}px;--ar:${LAR[x.f]||1};--m:url(/imagens/marcas/${x.f})"></span>`:`<span class="wm" style="--h:30px">${esc(x.w)}</span>`;
const half=12,L1=LG.slice(0,half).map(lgi).join(""),L2=LG.slice(half).map(lgi).join("");
if($("#logos"))$("#logos").innerHTML=`<div class="lt">${L1}${L1}${L1}</div><div class="lt rev">${L2}${L2}${L2}</div>`;
const BR=["Ford","BYD","Cadillac","Abarth","Porsche Cup","Ferrari","Audi","BMW","Hyundai","Subaru","Nike","Campari","Hellmann's","NBA","Kings","CF Moto","FIA WEC","CD Projekt Red","NASCAR Brasil","Eurobike","JDM Culture","Paito Imports","Veneron","Batalha da Aldeia","Midnight Club","Motorgrid","Selfmeet","WekFest","Classic Series","Fenzi","Brasero","Difee Cult","Bloco da Pocah"];


/* creator */
const WS=Object.fromEntries(W.map(w=>[w.slug,w]));
const CR=[
 {b:"Ford",lbl:{pt:"Creator Ford",en:"Ford creator"},match:/ford|mustang|bronco|tremor/,cases:[
  {s:"nascar-brasilia-ford",n:{pt:"NASCAR Brasília · Rafa Ferreira",en:"NASCAR Brasília · Rafa Ferreira"},pl:"Brasília, DF",ro:{pt:"Cobertura da piloto no dia da corrida: reels, stories e fotos",en:"Race-day driver coverage: reels, stories and photos"},d:[{pt:"reel trend static shots",en:"static shots trend reel"},{pt:"reel real time",en:"real-time reel"},{pt:"combo de stories",en:"stories set"}]},
  {s:"nascar-chapeco-ford",vert:1,n:{pt:"NASCAR Chapecó · Rafa Ferreira",en:"NASCAR Chapecó · Rafa Ferreira"},pl:"Chapecó, SC",ro:{pt:"Direção, captação e edição da cobertura da 8ª etapa",en:"Direction, filming and editing of round 8 coverage"},d:[{pt:"reel residual",en:"recap reel"},{pt:"stories da corrida",en:"race stories"}]},
  {s:"fia-wec-6-horas-de-sao-paulo-ford-1",ph:"fia-wec-6-horas-de-sao-paulo-ford",n:{pt:"FIA WEC · 6 Horas de São Paulo",en:"FIA WEC · 6 Hours of São Paulo"},pl:"Interlagos, SP",ro:{pt:"Captação, edição, entrevista com piloto e legendas",en:"Filming, editing, driver interview and captions"},d:[{pt:"filme da experiência",en:"experience film"},{pt:"entrevista com piloto",en:"driver interview"}]},
  {s:"expedicao-ford-bronco",ph:"fotografia-expedicao-ford-bronco",n:{pt:"Expedição Ford Bronco",en:"Ford Bronco Expedition"},pl:"Poços de Caldas, MG",ro:{pt:"Produção, direção e roteiro",en:"Production, direction and script"},d:[{pt:"filme da expedição",en:"expedition film"}]},
  {s:"expedicao-ford-tremor",ph:"fotografia-expedicao-ford-tremor",n:{pt:"Expedição Ford Tremor",en:"Ford Tremor Expedition"},ro:{pt:"Produção, direção, roteiro, edição e color",en:"Production, direction, script, editing and color"},d:[{pt:"filme da expedição",en:"expedition film"}]},
  {s:"mustang-dark-horse-ford",ph:"fotografia-mustang-dark-horse",n:{pt:"Mustang Dark Horse",en:"Mustang Dark Horse"},ro:{pt:"Filme de lançamento e fotos",en:"Launch film and photos"},d:[{pt:"filme de lançamento",en:"launch film"}]},
  {s:"ready-set-ford",n:{pt:"Ready, Set, Ford!",en:"Ready, Set, Ford!"},ro:{pt:"Experiência em pista como creator",en:"On-track creator experience"},d:[{pt:"filme da experiência",en:"experience film"}]},
  {s:"f1-w-ford",pl:"Interlagos, SP",n:{pt:"F1 com a Ford",en:"F1 with Ford"},ro:{pt:"Fotografia da experiência",en:"Experience photography"},d:[]},
  {s:"festival-interlagos-reels-ford",ph:"festival-interlagos-ford",xv:"festival-interlagos-frames-ford",n:{pt:"Festival Interlagos",en:"Interlagos Festival"},pl:"Interlagos, SP",ro:{pt:"Reels, frames verticais e fotos",en:"Reels, vertical frames and photos"},d:[]}]},
 {b:"CD Projekt Red",lbl:{pt:"CD Projekt Red",en:"CD Projekt Red"},cases:[
  {mp4:"/cyberpunk.mp4",igc:["Deh39kJTf4J"],poster:"/imagens/creator/cyberpunk-capa.jpg?v=2",vert:1,n:{pt:"Cyberpunk: Edgerunners · 2ª temporada",en:"Cyberpunk: Edgerunners · Season 2"},y:"2026",pl:"São Paulo, SP",ro:{pt:"Direção e produção da ação de divulgação",en:"Direction and production of the launch content"},team:"Henry Majolo (DF) · Sorriso (câmera) · Mat (assist.)",d:[{pt:"vídeo vertical de divulgação",en:"vertical launch video"}]},
  {s:"backstage-cyberpunk-edgerunners",igc:["DgI6B1_BTeu"],n:{pt:"Bastidores · processo criativo",en:"Behind the scenes · creative process"},pl:"São Paulo, SP",ro:{pt:"Direção e edição do vídeo de bastidores",en:"Direction and editing of the behind-the-scenes video"},team:"Henry Majolo (DF) · Sorriso (câmera) · Mat (assist.)",d:[{pt:"reel de bastidores (4:3)",en:"behind-the-scenes reel (4:3)"}]}]}];
let crB=0,crC=0;
const L=o=>o?(o[LANG]||o.pt):"";
function crTot(){if(!$("#crtot"))return;const c=CR[crB];const ws=c.match?W.filter(w=>c.match.test(w.slug)):[];
  const codes=[...new Set(c.cases.flatMap(k=>k.igc||[k.s,k.ph,k.xv].filter(Boolean).flatMap(x=>IGP[x]||[])))],tt=igSum(codes);
  $("#crtot").innerHTML=`${ws.length?`<div><b>${ws.length}</b><span class="mono mute">${t("projects")} ${c.b}</span></div>`:`<div><b>${codes.length}</b><span class="mono mute">posts</span></div>`}<div><b>${nfh(tt[0])}</b><span class="mono mute">${LANG==="en"?"Instagram views":"Views no Instagram"}</span></div><div><b>${nfh(tt[1])}</b><span class="mono mute">${LANG==="en"?"Likes":"Curtidas"}</span></div>`}
function renderCreator(){crTot();if(!$("#crcase"))return;
  $("#crtabs").innerHTML=CR.map((c,i)=>`<button type="button" data-cb="${i}" class="${i===crB?"on":""}">${L(c.lbl)}</button>`).join("");
  const cs=CR[crB].cases;$("#crcases").style.display=cs.length>1?"":"none";$("#crcases").innerHTML=cs.length>1?cs.map((k,i)=>{const w=WS[k.s];return `<button type="button" data-cc="${i}" class="${i===crC?"on":""}"><span class="th"><img loading="lazy" src="${w?w.thumb:k.poster}" alt=""></span><span class="cy">${pad(i+1)} · ${w?w.year:k.y}</span><span class="nm">${esc(L(k.n))}</span></button>`}).join(""):"";
  const k=cs[crC],w=k.s?WS[k.s]:null,ph=k.ph?WS[k.ph]:null,xv=k.xv?WS[k.xv]:null;
  const nPh=(w?w.imgs.length:0)+(ph?ph.imgs.length:0),nV=(w?w.vids.length:0)+(xv?xv.vids.length:0);
  const del=[];if(nV)del.push([nV,LANG==="en"?(nV>1?"videos delivered":"video delivered"):(nV>1?"vídeos entregues":"vídeo entregue")]);if(nPh)del.push([nPh,LANG==="en"?"photos":"fotos"]);(k.d||[]).forEach(x=>del.push(["·",L(x)]));
  const yt=w&&w.vids.find(v=>v.startsWith("yt:"));
  const met=igBlock(k.igc||[k.s,k.ph,k.xv].filter(Boolean).flatMap(x=>IGP[x]||[]));
  $("#crcase").classList.toggle("vert",!!k.vert);
  const m4=!k.mp4&&w&&w.vids.find(v=>v.startsWith("mp4:"));
  const vid=k.mp4||m4?`<div class="vid"><video controls playsinline preload="none" poster="${k.mp4?k.poster:mp4(m4).replace(/\.mp4$/,".jpg")}" controlslist="nodownload" src="${k.mp4||mp4(m4)}"></video></div>`:k.soon?`<div class="vid soon"><div><span class="mono todo">⚠ ${LANG==="en"?"Add video link":"Falta o link do vídeo"}</span><p class="mono mute" style="margin-top:8px">${t("soonV")} — CD Projekt Red</p></div></div>`
    :`<div class="vid" data-yt="${yt?yt.slice(3):""}" data-open="${w.slug}"><img src="${w.thumb}" alt="${esc(L(k.n))}"><span class="play mono">${yt?t("watch"):t("seePhotos")}</span></div>`;
  $("#crcase").innerHTML=`${vid}<div class="sheet"><span class="mono mute">${CR[crB].b}${w?" · "+w.year:k.y?" · "+k.y:""}</span><h3>${esc(L(k.n))}</h3>
   <dl class="mono"><dt>${t("client")}</dt><dd>${CR[crB].b}</dd>${k.pl?`<dt>${t("place")}</dt><dd>${k.pl}</dd>`:""}<dt>${t("role")}</dt><dd>${L(k.ro)}</dd>${k.team?`<dt>${LANG==="en"?"Team":"Equipe"}</dt><dd>${k.team}</dd>`:""}</dl>
   ${met}<span class="mono mute">${t("delivered")}</span><ul class="del" style="margin-top:10px">${del.map(d=>`<li><b>${d[0]}</b><span>${d[1]}</span></li>`).join("")}</ul>
   <div style="display:flex;gap:22px;flex-wrap:wrap">${w?`<a class="open mono" href="/trabalho/${w.slug}/">${w.vids.length?(LANG==="en"?"Watch the film →":"Ver o filme →"):(LANG==="en"?"See photos →":"Ver as fotos →")}</a>`:""}${ph&&ph.imgs.length?`<a class="open mono" href="/trabalho/${ph.slug}/">${LANG==="en"?"See photos →":"Ver fotos →"}</a>`:""}${xv?`<a class="open mono" href="/trabalho/${xv.slug}/">${LANG==="en"?"See verticals →":"Ver verticais →"}</a>`:""}</div></div>`;
}
renderCreator();
if($("#creator"))$("#creator").addEventListener("click",e=>{const b=e.target.closest("[data-cb]");if(b){crB=+b.dataset.cb;crC=0;renderCreator();return}
  const c=e.target.closest("[data-cc]");if(c){crC=+c.dataset.cc;renderCreator();return}
  const v=e.target.closest(".vid[data-yt]");if(v){e.stopPropagation();if(v.dataset.yt){v.innerHTML=`<iframe allow="autoplay; fullscreen" allowfullscreen src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1"></iframe>`;v.removeAttribute("data-yt")}else if(v.dataset.open)location.hash="#/trabalho/"+v.dataset.open}},true);

/* director's cut: toca só quando aparece na tela */
const dcv=$("#dcv"),dcpp=$("#dcpp");let dcUser=false;
if(dcv){new IntersectionObserver(es=>es.forEach(x=>{if(dcUser)return;if(x.isIntersecting){const p=dcv.play();if(p&&p.catch)p.catch(()=>{})}else dcv.pause()}),{threshold:.25}).observe(dcv);
dcpp.addEventListener("click",()=>{dcUser=true;if(dcv.paused){dcv.play();dcpp.textContent="❚❚ Pausar"}else{dcv.pause();dcpp.textContent="▶ Play"}});}

/* vamos criar juntos: letras acendem no mouse */
function splitCta(){const cta=$("#cta");if(!cta)return;[...cta.childNodes,...cta.querySelectorAll(".ser")].flatMap(n=>n.nodeType===1&&n.classList.contains("ser")?[...n.childNodes]:[n]).forEach(n=>{if(n.nodeType===3){const fr=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){fr.append(" ");return}const wd=document.createElement("span");wd.style.whiteSpace="nowrap";[...w].forEach(c=>{const s=document.createElement("span");s.className="ch";s.textContent=c;wd.append(s)});fr.append(wd)});n.replaceWith(fr)}})}
splitCta();const cta=$("#cta");
if(cta)cta.addEventListener("mouseover",e=>{const c=e.target.closest(".ch");if(!c)return;c.classList.add("on");clearTimeout(c._t);c._t=setTimeout(()=>c.classList.remove("on"),220)});

/* index: carrossel por ano, 10 por vez */
const STEP=PAGE==="trabalhos"?999:10;let FILTER="all",AREA="all";
const ok=w=>(AREA==="all"||areasOf(w).includes(AREA))&&(FILTER==="all"||(FILTER==="video"?w.vids.length:w.imgs.length));
function renderAreas(){if(!$("#areas"))return;$("#areas").innerHTML=`<button data-a="all" class="${AREA==="all"?"on":""}">${t("all")}<span class="n">${W.length}</span></button>`+AREAS.map(a=>`<button data-a="${a[0]}" class="${AREA===a[0]?"on":""}">${areaName(a[0])}<span class="n">${W.filter(w=>areasOf(w).includes(a[0])).length}</span></button>`).join("")}
renderAreas();
if($("#areas"))$("#areas").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;AREA=b.dataset.a;renderAreas();years.forEach(y=>shown[y]=STEP);renderIndex();});
const years=[...new Set(W.map(w=>w.year))].sort((a,b)=>b-a);
const shown={};years.forEach(y=>shown[y]=STEP);let ALLY=true;const NY=99;
const card=w=>`<article class="card" data-slug="${w.slug}"><div class="im"><img loading="lazy" draggable="false" src="${w.thumb}" alt="${esc(w.title)}"><span class="badge mono">${areaName(areasOf(w)[0])}</span></div><div class="cap"><span class="mono mute">${pad(W.indexOf(w)+1)}</span><a class="t" href="/trabalho/${w.slug}/">${esc(w.title)}</a></div></article>`;
function renderIndex(){if(!$("#index"))return;
  const ys=ALLY?years:years.slice(0,NY),hid=years.slice(NY);
  $("#index").innerHTML=ys.map(y=>{const list=W.filter(w=>w.year===y&&ok(w));if(!list.length)return"";
    const vis=list.slice(0,shown[y]),rest=list.length-vis.length;
    return `<div class="yr reveal in" data-y="${y}"><div class="yr-head"><span class="y">${y}</span><div class="meta"><span class="mono mute">${list.length} ${t("works")}</span><div class="arrows"><button data-dir="-1" aria-label="Anterior">←</button><button data-dir="1" aria-label="Próximo">→</button></div></div></div>
     <div class="rail">${vis.map(card).join("")}${rest>0?`<button class="more" data-more="${y}"><b>→</b><span class="mono">${t("seeMore")}</span></button>`:""}</div></div>`}).join("")+(hid.length?`<div class="older"><button class="oldbtn mono" data-older>${ALLY?t("hideOlder")+" ↑":t("older")+" ("+hid.join(" · ")+") ↓"}</button></div>`:"");
  document.querySelectorAll(".rail").forEach(setupRail);
}
function setupRail(r){
  const head=r.previousElementSibling,[pv,nx]=head.querySelectorAll(".arrows button");
  const upd=()=>{pv.disabled=r.scrollLeft<5;nx.disabled=r.scrollLeft+r.clientWidth>=r.scrollWidth-5};
  r.addEventListener("scroll",upd,{passive:true});upd();
  head.querySelector(".arrows").addEventListener("click",e=>{const b=e.target.closest("button");if(b)r.scrollBy({left:+b.dataset.dir*r.clientWidth*.85})});
  let down=false,sx=0,sl=0,moved=false;
  r.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;down=true;moved=false;sx=e.clientX;sl=r.scrollLeft});
  addEventListener("pointermove",e=>{if(!down)return;const d=e.clientX-sx;if(Math.abs(d)>5){moved=true;r.classList.add("drag")}r.scrollLeft=sl-d});
  addEventListener("pointerup",()=>{if(!down)return;down=false;r.classList.remove("drag")});
  r.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
}
renderIndex();
if($("#index"))$("#index").addEventListener("click",e=>{if(e.target.closest("[data-older]")){ALLY=!ALLY;renderIndex();if(!ALLY)$("#indice").scrollIntoView();return;}const m=e.target.closest("[data-more]");if(!m)return;e.stopPropagation();
  const y=m.dataset.more,r=m.closest(".yr").querySelector(".rail"),x=r.scrollLeft;shown[y]+=STEP;renderIndex();
  const nr=document.querySelector(`.yr[data-y="${y}"] .rail`);nr.style.scrollBehavior="auto";nr.scrollLeft=x;nr.style.scrollBehavior="";nr.scrollBy({left:nr.clientWidth*.6})});
if($("#filters"))$("#filters").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  document.querySelectorAll("#filters button").forEach(x=>x.classList.toggle("on",x===b));FILTER=b.dataset.f;years.forEach(y=>shown[y]=STEP);renderIndex();});

/* clicks */
document.addEventListener("click",e=>{
  const go=e.target.closest("[data-go]");if(go){e.preventDefault();scrollTo({top:0,behavior:"smooth"});return}
  const lk=e.target.closest('a[href^="/trabalho/"]');if(lk){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();location.hash="#/trabalho/"+lk.getAttribute("href").split("/")[2];return}
  const card=e.target.closest("[data-slug]");if(card){location.hash="#/trabalho/"+card.dataset.slug;}
});

/* project view */
const P=$("#project"),TITLE=document.title;
function openProject(slug){
  const i=W.findIndex(w=>w.slug===slug);if(i<0)return closeProject();
  const w=W[i],n=W[(i+1)%W.length];
  const gal=w.vids.length?w.imgs:w.imgs.filter(x=>x!==w.thumb);
  const side=gal.length||w.vids.length;
  const hv=w.vids.filter(v=>!(window.ASPECT[v]>100)), vv=w.vids.filter(v=>window.ASPECT[v]>100);
  const box=v=>v.startsWith("mp4:")?`<div class="vbox" style="padding-bottom:${window.ASPECT[v]||56.25}%"><video controls playsinline preload="none" controlslist="nodownload" poster="${mp4(v).replace(/\.mp4$/,".jpg")}" src="${mp4(v)}"></video></div>`:`<div class="vbox" style="padding-bottom:${window.ASPECT[v]||56.25}%"><iframe loading="lazy" allowfullscreen allow="autoplay; fullscreen" title="${esc(w.title)}" src="${vsrc(v)}"></iframe></div>`;
  P.innerHTML=`
   <div class="bar mono"><a href="#/" class="close" data-close>${t("back")}</a><span class="mute">${pad(i+1)} / ${W.length}</span></div>
   ${side?'<div class="pc">':''}<div class="p-head">
     ${side?`<span class="mono mute">${kind(w)}</span>`:""}<h1>${esc(w.title.split(" | ")[0])}${clientOf(w)&&!w.title.toLowerCase().includes(clientOf(w).split(" ")[0].toLowerCase())?`<span class="p-client">${esc(clientOf(w))}</span>`:""}</h1>
     <div class="p-meta mono">${clientOf(w)?`<span class="mute">${t("client")}</span><span>${esc(clientOf(w))}</span>`:""}<span class="mute">${t("year")}</span><span>${w.year}</span><span class="mute">${t("area")}</span><span class="p-areas">${areasOf(w).map(a=>`<span>${areaName(a)}</span>`).join("")}</span><span class="mute">${t("type")}</span><span>${kind(w)}</span>${gal.length?`<span class="mute">${t("photos")}</span><span>${gal.length}</span>`:""}</div>
     ${IGP[w.slug]?`<div class="p-ig">${igBlock(IGP[w.slug])}</div>`:""}
     <div class="p-desc">${(()=>{const sd=splitDesc(w.desc);return (sd.tx?esc(sd.tx):(sd.cr.length?"":`<span class="mute">${kind(w)} — ${w.year}</span>`))+(sd.cr.length?`<div class="mono mute" style="margin:${sd.tx?"18px":"0"} 0 10px">${t("credits")}</div><dl class="credits">${sd.cr.map(c=>`<dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd>`).join("")}</dl>`:"")})()}</div>
   </div>
   ${!w.vids.length&&!gal.length?`<div class="p-cover"><img src="${w.thumb}" alt=""></div>`:""}
   <div class="p-body">
     ${hv.length?`<div class="vids h">${hv.map(box).join("")}</div>`:""}
     ${vv.length?`<div class="vids v">${vv.map(box).join("")}</div>`:""}
     ${gal.length?`<div class="gx" data-n="${gal.length}"><div class="gx-view"><div class="gx-track">${gal.map((s,k)=>`<div class="gx-s${k?"":" on"}"><img ${k<3?"":'loading="lazy" '}src="${s}" alt="${esc(w.title)} — foto ${k+1}"></div>`).join("")}</div><div class="gx-ov"><span class="mono mute">${pad(1)} — ${pad(gal.length)}</span><b>${esc(w.title)}</b></div></div><div class="gx-prog"><i style="width:${100/gal.length}%"></i></div><div class="gx-foot"><span class="gx-cnt mono">${pad(1)} / ${pad(gal.length)}</span><div class="gx-strip">${gal.map((s,k)=>`<img loading="lazy" src="${s}" alt="" data-k="${k}"${k?"":' class="on"'}>`).join("")}</div><div class="gx-nav"><button type="button" data-gx="-1" aria-label="Foto anterior">‹</button><button type="button" data-gx="1" aria-label="Próxima foto">›</button></div></div></div>`:""}
   </div>${side?'</div>':''}
   <div class="p-cta"><b>${t("ctaQ")}</b><a class="btn" href="#/" data-ctafrom="${w.slug}">${t("ctaB")}</a></div>
   <a class="next" href="/trabalho/${n.slug}/"><span class="mono mute">${t("next")}</span><div class="t">${esc(n.title)}</div></a>`;
  gxInit();P.scrollTop=0;P.classList.add("open");P.setAttribute("aria-hidden","false");document.body.classList.add("lock");
  document.title=w.title+" — Ana Frontzek";
}
function gxInit(){const g=P.querySelector(".gx");if(!g)return;const tr=g.querySelector(".gx-track"),sl=[...tr.children],th=[...g.querySelectorAll(".gx-strip img")],st=g.querySelector(".gx-strip"),n=sl.length,cnt=g.querySelector(".gx-cnt"),ov=g.querySelector(".gx-ov span"),pr=g.querySelector(".gx-prog i");let cur=0;
 const go=k=>{k=Math.max(0,Math.min(n-1,k));const s=sl[k];tr.scrollTo({left:s.offsetLeft-(tr.clientWidth-s.clientWidth)/2})};
 const set=k=>{if(k===cur)return;sl[cur].classList.remove("on");th[cur].classList.remove("on");cur=k;sl[k].classList.add("on");th[k].classList.add("on");cnt.textContent=pad(k+1)+" / "+pad(n);ov.textContent=pad(k+1)+" — "+pad(n);pr.style.width=((k+1)/n*100)+"%";const t=th[k];st.scrollTo({left:t.offsetLeft-st.offsetLeft-(st.clientWidth-t.clientWidth)/2});const nx=sl[k+1]&&sl[k+1].querySelector("img");if(nx)nx.loading="eager"};
 let raf;tr.addEventListener("scroll",()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const c=tr.scrollLeft+tr.clientWidth/2;let b=0,bd=1e9;sl.forEach((s,i)=>{const d=Math.abs(s.offsetLeft+s.clientWidth/2-c);if(d<bd){bd=d;b=i}});set(b)})},{passive:true});
 g.addEventListener("click",e=>{const b=e.target.closest("[data-gx]");if(b){go(cur+ +b.dataset.gx);return}const t=e.target.closest(".gx-strip img");if(t){go(+t.dataset.k);return}const im=e.target.closest(".gx-s img");if(im){const k=sl.indexOf(im.parentNode);if(k!==cur){go(k);return}$("#lightbox img").src=im.src;$("#lightbox").classList.add("on")}});
 g._go=d=>go(cur+d);
}
function closeProject(){P.classList.remove("open");P.setAttribute("aria-hidden","true");document.body.classList.remove("lock");document.title=TITLE;setTimeout(()=>{if(!P.classList.contains("open"))P.innerHTML=""},800)}
function route(){const m=location.hash.match(/^#\/trabalho\/(.+)$/);m?openProject(decodeURIComponent(m[1])):closeProject()}
window.addEventListener("hashchange",route);
P.addEventListener("click",e=>{
  if(e.target.closest("[data-close]")){e.preventDefault();history.pushState(null,"","#/");route();}
  const im=e.target.closest(".gallery img");if(im){$("#lightbox img").src=im.src;$("#lightbox").classList.add("on")}
});
$("#lightbox").addEventListener("click",()=>$("#lightbox").classList.remove("on"));
document.addEventListener("keydown",e=>{if((e.key==="ArrowRight"||e.key==="ArrowLeft")&&P.classList.contains("open")&&!$("#lightbox").classList.contains("on")){const g=P.querySelector(".gx");if(g&&g._go){e.preventDefault();g._go(e.key==="ArrowRight"?1:-1)}}if(e.key==="Escape"){if($("#lightbox").classList.contains("on"))$("#lightbox").classList.remove("on");else if(P.classList.contains("open")){history.pushState(null,"","#/");route();}}});

/* contato -> WhatsApp com mensagem pronta (simples: só nome é pedido) */
const wf=$("#wform"),wpv=$("#wpv");
const sel=g=>{const b=wf.querySelector(`[data-g="${g}"] button.on`);return b?b.textContent.trim():""};
if(wf)wf.querySelectorAll(".types").forEach(gr=>gr.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;gr.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));wmsg()}));
function pick(g,i){if(!wf)return;const bs=wf.querySelectorAll(`[data-g="${g}"] button`);bs.forEach((x,k)=>x.classList.toggle("on",k===i));wmsg()}
function wmsg(ref){if(!wf)return "";const d=new FormData(wf),en=LANG==="en";
  if(ref)wmsg.ref=ref;const r=wmsg.ref;
  const mk=PAGE==="marcas";
  const t0=mk?(en?`Hi Ana! I came from your page for brands.\n\nName: ${d.get("nome")||"—"}${d.get("marca")?"\nBrand: "+d.get("marca"):""}\nLooking for: ${sel("tipo")}\nWhen: ${sel("prazo")}\n\n${d.get("ideia")||""}`:`Oi Ana! Vim pela sua página para marcas.\n\nNome: ${d.get("nome")||"—"}${d.get("marca")?"\nMarca: "+d.get("marca"):""}\nProcuro: ${sel("tipo")}\nPra quando: ${sel("prazo")}\n\n${d.get("ideia")||""}`):en?`Hi Ana! I found you through your portfolio.\n\nName: ${d.get("nome")||"—"}${d.get("marca")?"\nBrand: "+d.get("marca"):""}\nI need: ${sel("tipo")}\nWhen: ${sel("prazo")}${r?"\nReference: "+r:""}\n\n${d.get("ideia")||""}`
    :`Oi Ana! Vim pelo seu portfólio.\n\nNome: ${d.get("nome")||"—"}${d.get("marca")?"\nMarca: "+d.get("marca"):""}\nPreciso de: ${sel("tipo")}\nPra quando: ${sel("prazo")}${r?"\nReferência: "+r:""}\n\n${d.get("ideia")||""}`;
  const txt=t0.trim();wpv.textContent=txt;$("#wmail").href="mailto:contato@anafrontzek.com?subject="+encodeURIComponent(mk?(en?"Content partnership":"Parceria de conteúdo")+" — "+(d.get("marca")||"via site"):en?"Project — via portfolio":"Projeto — via portfólio")+"&body="+encodeURIComponent(txt);return txt}
if(wf)wf.addEventListener("input",()=>wmsg());wmsg();
if(wf)wf.addEventListener("submit",e=>{e.preventDefault();const a=document.createElement("a");a.href="https://wa.me/5511952412611?text="+encodeURIComponent(wmsg());a.target="_blank";a.rel="noopener";document.body.append(a);a.click();a.remove();});
/* pedidos vindos de outras páginas chegam em /contato/ já preenchidos */
const askFor=(tipo,ref)=>{if(PAGE==="contato"){history.pushState(null,"",location.pathname);route();if(ref)wmsg(ref);pick("tipo",tipo);wf.scrollIntoView({behavior:"smooth"});return}
  try{sessionStorage.setItem("af-ask",JSON.stringify([tipo,ref||""]))}catch(e){}location.href="/contato/"};
if(PAGE==="contato")try{const a=JSON.parse(sessionStorage.getItem("af-ask")||"null");sessionStorage.removeItem("af-ask");if(a){if(a[1])wmsg(a[1]);pick("tipo",a[0])}}catch(e){}
document.addEventListener("click",e=>{const v=e.target.closest("[data-va]");if(v){e.preventDefault();askFor(4);return}
  const c=e.target.closest("[data-ctafrom]");if(c){e.preventDefault();const w=WS[c.dataset.ctafrom];askFor(w.vids.length&&w.imgs.length?2:w.vids.length?0:1,w.title)}});

/* menu no celular */
const mb=$("#menubtn");if(mb){const set=o=>{document.body.classList.toggle("menu",o);mb.setAttribute("aria-expanded",o)};
  mb.addEventListener("click",()=>set(!document.body.classList.contains("menu")));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")set(false)});}

/* troca de idioma */
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{LANG=b.dataset.lang;try{localStorage.setItem("af-lang",LANG)}catch(e){}
  applyLang();renderDeck();fcs=deck?[...deck.children]:[];layDeck();renderAreas();renderIndex();renderCreator();wmsg();fit();const m=location.hash.match(/^#\/trabalho\/(.+)$/);if(m)openProject(decodeURIComponent(m[1]));document.dispatchEvent(new Event("af-lang"));}));
applyLang();if(LANG==="en"){renderDeck();fcs=deck?[...deck.children]:[];renderAreas();renderIndex();renderCreator();wmsg()}

/* proteção: sem clique direito, arrastar, salvar página ou ver código pelo atalho */
document.addEventListener("contextmenu",e=>{if(!e.target.closest("input,textarea"))e.preventDefault()});
document.addEventListener("dragstart",e=>{if(e.target.closest("img,video,a"))e.preventDefault()});
document.addEventListener("keydown",e=>{const k=(e.key||"").toLowerCase(),m=e.ctrlKey||e.metaKey;
  if((m&&(k==="s"||k==="u"||k==="p"))||(m&&e.shiftKey&&(k==="i"||k==="j"||k==="c"))||(m&&e.altKey&&(k==="i"||k==="u"))||k==="f12")e.preventDefault()});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* fit hero name to width (whatever font loads) */
function fit(){const h=document.querySelector('#top.home h1');if(!h)return;h.style.fontSize='100px';const sp=h.querySelectorAll('.line>span');let w=0;sp.forEach(x=>w=Math.max(w,x.scrollWidth));const avail=h.clientWidth-2*parseFloat(getComputedStyle(h).paddingLeft);h.style.fontSize=Math.min(320,100*avail/w*0.98)+'px';}
fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
/* loader: logo animado no PC; iPhone/Mac (Safari) entra direto */
const done=()=>{if(done.x)return;done.x=1;if($("#loader"))$("#loader").classList.add("done");document.body.classList.add("ready");route();
  if(/^#[a-z-]+$/.test(location.hash)){const el=document.getElementById(location.hash.slice(1));if(el)setTimeout(()=>el.scrollIntoView(),60)}};
let seen=false;try{seen=!!sessionStorage.getItem("af-intro");sessionStorage.setItem("af-intro","1")}catch(e){}
const cnt=$("#count"),bar=$("#barfill"),iv=$("#introv");
if(!iv||seen||document.documentElement.classList.contains("apple"))requestAnimationFrame(done);
else{const t0=performance.now();let started=false;const pl=iv.play();if(pl&&pl.catch)pl.catch(()=>{});
  (function tick(){const el=performance.now()-t0,d=iv.duration||3;if(iv.currentTime>0)started=true;
    let pr=started?iv.currentTime/d:(el>1800?(el-1800)/700:0);pr=Math.min(1,pr);
    cnt.textContent=String(Math.round(pr*100)).padStart(3,"0");bar.style.transform=`scaleX(${pr})`;
    if(iv.ended||pr>=1||el>6000)setTimeout(done,350);else requestAnimationFrame(tick);})();}
})();
