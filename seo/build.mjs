// Gera o site inteiro a partir de seo/secoes/ e data.js: início, /trabalhos/, /parcerias/, /gravacao-de-videoaulas/, /sobre/, /contato/ e as páginas que o Google lê: /trabalho/<slug>/, /trabalhos/, /uso-de-imagens/, páginas de serviço, sitemap.xml, robots.txt e 404.html
// Uso: node seo/build.mjs   (rode sempre que mudar o data.js)
import fs from "node:fs";import path from "node:path";import {fileURLToPath} from "node:url";
import crypto from "node:crypto";
import {SERVICOS} from "./servicos.mjs";
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."),SITE="https://anafrontzek.com";
const rd=f=>fs.readFileSync(path.join(ROOT,f),"utf8");
const out=(f,s)=>{const p=path.join(ROOT,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const window={};new Function("window",rd("data.js"))(window);new Function("window",rd("aspect.js"))(window);
const home=rd("site.js");
const grab=n=>{const m=home.match(new RegExp(`const ${n}=(\\[[\\s\\S]*?\\]);\\n`));if(!m)throw new Error("não achei "+n+" no site.js");return new Function("return "+m[1])()};
const AREAS=grab("AREAS"),CLIENTS=grab("CLIENTS");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const u=s=>/^https?:/.test(s)?s:/^imagens\//.test(s)?"/"+s:window.CDN+s;
const abs=s=>/^https?:/.test(s)?s:SITE+s;
const W=window.WORKS.map(r=>({slug:r[0],title:r[1],year:r[2],raw:r[3],thumb:u(r[3]),vids:r[4]||[],imgs:r[5]||[],desc:r[6]||"",feat:r[7]||0}));
const areasOf=w=>{const a=AREAS.filter(x=>x[3].test(w.slug)).map(x=>x[0]);return a.length?a:["autoral"]};
const areaName=k=>AREAS.find(x=>x[0]===k)[1];
const clientOf=w=>(CLIENTS.find(x=>x[0].test(w.slug))||[,""])[1];
const kind=w=>w.vids.length&&w.imgs.length?"Vídeo e fotografia":w.vids.length?"Vídeo":"Fotografia";
const nice=w=>w.title.replace(/\s+\|\s+/g," · ");
const splitDesc=d=>{const cr=[],tx=[];d.split("\n").forEach(l=>{const m=l.match(/^([^:]{2,48}):\s*(.+)$/);if(m&&!/https?$/i.test(m[1]))cr.push([m[1].trim(),m[2].trim()]);else if(l.trim())tx.push(l.trim())});return {cr,tx}};
// tamanho real da imagem (evita a página "pular" enquanto carrega)
function size(rel){try{const b=fs.readFileSync(path.join(ROOT,rel));
  if(b.toString("latin1",0,4)==="RIFF"){const t=b.toString("latin1",12,16);
    if(t==="VP8X")return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
    if(t==="VP8L"){const v=b.readUInt32LE(21);return [(v&0x3fff)+1,((v>>14)&0x3fff)+1]}
    return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]}
  if(b[0]===0xff){let i=2;while(i<b.length){const m=b[i+1],l=b.readUInt16BE(i+2);if(m>=0xc0&&m<=0xcf&&![0xc4,0xc8,0xcc].includes(m))return [b.readUInt16BE(i+7),b.readUInt16BE(i+5)];i+=2+l}}
}catch(e){}return null}
const img=(rel,alt,extra="")=>{const s=/^https?:/.test(rel)?null:size(rel.replace(/^\//,""));return `<img src="${esc(u(rel.replace(/^\//,"")))}" alt="${esc(alt)}"${s?` width="${s[0]}" height="${s[1]}"`:""} ${extra}>`};
const cut=(s,n)=>{s=s.replace(/\s+/g," ").trim();if(s.length<=n)return s;return s.slice(0,n).replace(/\s+\S*$/,"").replace(/[,.;:\s]+$/,"")+"…"};

const WA=t=>"https://wa.me/5511952412611?text="+encodeURIComponent(t);
const PERSON={"@type":"Person","@id":SITE+"/#ana",name:"Ana Frontzek",url:SITE+"/",image:SITE+"/sobre-ana.jpg",jobTitle:["Filmmaker","Fotógrafa","Diretora"],sameAs:["https://www.instagram.com/anafrontzek/","https://www.linkedin.com/in/anafrontzek"]};
const crumbs=l=>({"@type":"BreadcrumbList",itemListElement:l.map(([n,h],i)=>({"@type":"ListItem",position:i+1,name:n,item:SITE+h}))});
const ld=g=>`<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":g}).replace(/</g,"\\u003c")}</script>`;

/* ---------- páginas principais ---------- */
const MENU=[["inicio","/","nav.home","Início"],["trabalhos","/trabalhos/","nav.works","Trabalhos"],["marcas","/parcerias/","nav.brands","Para marcas"],["videoaulas","/gravacao-de-videoaulas/","nav.va","Videoaulas"],["sobre","/sobre/","nav.about","Sobre"],["contato","/contato/","nav.contact","Contato"]];
const S=n=>rd(`seo/secoes/${n}.html`).trimEnd();
const v=f=>`/${f}?v=${crypto.createHash("md5").update(rd(f)).digest("hex").slice(0,8)}`; // muda sozinho quando o arquivo muda
const FONTS='<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">';
const headOf=({url,title,desc,image="/imagens/og.jpg",graph})=>`<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE+url}">
<meta name="robots" content="max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ana Frontzek">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE+url}">
<meta property="og:image" content="${esc(abs(image))}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png?v=2" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
${ld(graph)}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${FONTS}`;
const site=({id,head,body,loader="",css=[],js=[]})=>{const a=cl=>MENU.map(([k,h,i,n])=>`<a href="${h}"${k===id?' class="here" aria-current="page"':""} data-i18n="${i}">${n}</a>`).join("\n    ");
return `${head}
<link rel="stylesheet" href="${v("site.css")}">${css.map(f=>`\n<link rel="stylesheet" href="${v(f)}">`).join("")}
</head>
<body data-page="${id}">
${loader}
<a href="/" class="brand" aria-label="Ana Frontzek — início"><img src="/logo_1.png?v=1" alt="Frontzek"></a>
<nav aria-label="Principal">
  <div class="links mono">
    <span class="avail"><span class="dot"></span><span data-i18n="avail">Disponível para projetos</span></span>
    ${a()}
    <button type="button" class="mono" id="menubtn" aria-expanded="false" data-i18n="menu">Menu</button>
    <span class="lang" role="group" aria-label="Idioma"><button type="button" data-lang="pt" class="on">PT</button><button type="button" data-lang="en">EN</button></span>
  </div>
  <div class="panel">${a()}</div>
</nav>

<main id="home">
${body}

  <footer class="mono mute">
    <nav class="fnav" aria-label="Serviços e trabalhos">${SERVICOS.map(s=>`<a href="/${s.slug}/">${s.menu}</a>`).join("")}<a href="/uso-de-imagens/">Uso de imagens</a></nav>
    <span>© 2026 Ana Frontzek — <span data-i18n="ft.rights">Todos os direitos reservados</span> · CNPJ 59.774.033/0001-31 · São Paulo, SP</span>
    <a href="#" data-go="top"><span data-i18n="ft.top">Voltar ao topo</span> ↑</a>
  </footer>
</main>

<div id="project" aria-hidden="true"></div>
<div id="lightbox"><img alt=""></div>

<script src="${v("data.js")}"></script>
<script src="${v("aspect.js")}"></script>
${js.map(f=>`<script src="${v(f)}"></script>\n`).join("")}<script src="${v("site.js")}"></script>
</body>
</html>
`};
{const cr=(n,u)=>crumbs([["Início","/"],[n,u]]),anos=W.map(w=>+w.year),ult=Math.max(...anos);
out("index.html",site({id:"inicio",head:S("head-inicio"),loader:S("loader"),body:["abertura","marcas","destaques","caminhos","directors-cut","chamada"].map(S).join("\n\n")}));
out("trabalhos/index.html",site({id:"trabalhos",body:S("indice")+"\n\n"+S("chamada"),head:headOf({url:"/trabalhos/",title:"Trabalhos de vídeo e fotografia | Ana Frontzek",desc:`${W.length} trabalhos de vídeo e fotografia de Ana Frontzek: automotivo, moda, música, eventos e publicidade, de 2023 a ${ult}.`,
 graph:[PERSON,cr("Trabalhos","/trabalhos/"),{"@type":"CollectionPage",name:"Trabalhos de Ana Frontzek",url:SITE+"/trabalhos/",about:{"@id":SITE+"/#ana"}}]})
 }).replace('<div id="index"></div>',`<div id="index">${[...new Set(W.map(w=>w.year))].sort((a,b)=>b-a).map(y=>`<h2>${y}</h2><ul>${W.filter(w=>w.year===y).map(w=>`<li><a href="/trabalho/${w.slug}/">${esc(nice(w))}</a></li>`).join("")}</ul>`).join("")}</div>`));
out("parcerias/index.html",site({id:"marcas",css:["marcas.css"],js:["marcas.js"],body:S("para-marcas").replace("{{marcas}}",S("marcas").trim()),head:headOf({url:"/parcerias/",title:"Para marcas: creator e filmmaker em São Paulo | Ana Frontzek",desc:"Criação de conteúdo para marcas: métricas de Ana Frontzek no Instagram, resultados de publis com Ford e CD Projekt Red, cases em vídeo e contato.",
 graph:[PERSON,cr("Para marcas","/parcerias/"),{"@type":"Service",name:"Criação de conteúdo para marcas",serviceType:"Conteúdo como creator e UGC",url:SITE+"/parcerias/",provider:{"@id":SITE+"/#ana"},areaServed:{"@type":"Country",name:"Brasil"}}]})}));
const va=SERVICOS.find(s=>s.slug==="gravacao-de-videoaulas");
out("gravacao-de-videoaulas/index.html",site({id:"videoaulas",body:`${S("videoaulas")}

  <section class="split reveal"><h2 data-i18n="vq.t">Para <span class="ser">quem é</span></h2><div><p data-i18n="vq.p">${va.blocos[0][1].replace(/<\/?p>/g,"")}</p></div></section>
  <section class="split reveal"><h2 data-i18n="fq.t">Perguntas <span class="ser">comuns</span></h2><div>${va.faq.map((f,i)=>`<h3 data-i18n="fq${i}q">${f[0]}</h3><p data-i18n="fq${i}a">${f[1]}</p>`).join("")}</div></section>

${S("chamada")}`,head:headOf({url:"/gravacao-de-videoaulas/",title:va.title,desc:va.desc,image:"/videoaulas-thumb.jpg",
 graph:[PERSON,cr("Videoaulas","/gravacao-de-videoaulas/"),{"@type":"Service",name:va.servico,serviceType:va.servico,description:va.desc,url:SITE+"/gravacao-de-videoaulas/",provider:{"@id":SITE+"/#ana"},areaServed:[{"@type":"City",name:"São Paulo"},{"@type":"Country",name:"Brasil"}]}]})}));
out("sobre/index.html",site({id:"sobre",body:["sobre","servicos","chamada"].map(S).join("\n\n"),head:headOf({url:"/sobre/",title:"Sobre Ana Frontzek, filmmaker e fotógrafa em São Paulo",desc:"Quem é Ana Frontzek: filmmaker e fotógrafa em São Paulo, com trabalhos de carros e corridas, moda, música, eventos e publicidade.",image:"/sobre-ana.jpg",graph:[PERSON,cr("Sobre","/sobre/"),{"@type":"AboutPage",url:SITE+"/sobre/",about:{"@id":SITE+"/#ana"}}]})}));
out("contato/index.html",site({id:"contato",body:S("contato"),head:headOf({url:"/contato/",title:"Contato e orçamento | Ana Frontzek",desc:"Fale com Ana Frontzek pelo WhatsApp, e-mail ou Instagram e peça um orçamento de vídeo, fotografia, conteúdo para marcas ou videoaulas.",graph:[PERSON,cr("Contato","/contato/"),{"@type":"ContactPage",url:SITE+"/contato/",about:{"@id":SITE+"/#ana"}}]})}));}

function page({url,title,desc,image,graph,body,cls="",noindex=false}){return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${SITE+url}">
<meta name="robots" content="max-image-preview:large">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ana Frontzek">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE+url}">
<meta property="og:image" content="${esc(abs(image))}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png?v=2" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/seo/pagina.css?v=1">
${graph?ld(graph):""}
</head>
<body${cls?` class="${cls}"`:""}>
<header class="bar"><a href="/" aria-label="Ana Frontzek, página inicial"><img src="/logo_1.png" alt="Ana Frontzek" width="1200" height="535"></a>
<nav class="mono" aria-label="Principal">${MENU.map(([k,h,,n],i)=>`<a${i>1&&i<5?' class="hid"':""} href="${h}">${n}</a>`).join("")}</nav></header>
<main>
${body}
</main>
<footer class="mono">
<nav aria-label="Serviços">${SERVICOS.map(s=>`<a href="/${s.slug}/">${s.menu}</a>`).join("")}<a href="/trabalhos/">Todos os trabalhos</a><a href="/uso-de-imagens/">Uso de imagens</a></nav>
<p><a href="mailto:contato@anafrontzek.com">contato@anafrontzek.com</a> · <a href="https://www.instagram.com/anafrontzek/" rel="noopener">Instagram</a> · <a href="https://www.linkedin.com/in/anafrontzek" rel="noopener">LinkedIn</a></p>
<p class="mute">© 2026 Ana Frontzek · CNPJ 59.774.033/0001-31 · São Paulo, SP</p>
</footer>
</body>
</html>
`}
const card=(w,h="h3")=>`<a class="card" href="/trabalho/${w.slug}/">${img(w.raw,`${nice(w)}: ${kind(w).toLowerCase()} de Ana Frontzek`,'loading="lazy"')}<span class="mono mute">${w.year} · ${areaName(areasOf(w)[0])}</span><${h}>${esc(nice(w))}</${h}></a>`;
const crumbHtml=l=>`<nav class="crumb mono mute" aria-label="Você está em">${l.map(([n,h],i)=>i<l.length-1?`<a href="${h}">${esc(n)}</a> / `:`<span>${esc(n)}</span>`).join("")}</nav>`;

/* ---------- páginas de trabalho ---------- */
const vbox=(v,w,i)=>{const pb=window.ASPECT[v]||56.25,t=`${nice(w)}, vídeo ${i+1}`;
  const inner=v.startsWith("mp4:")?`<video controls playsinline preload="none" poster="/${v.slice(4).replace(/\.mp4$/,".jpg")}" src="/${v.slice(4)}" title="${esc(t)}"></video>`
   :`<iframe loading="lazy" allowfullscreen allow="autoplay; fullscreen" title="${esc(t)}" src="${esc(v.startsWith("yt:")?`https://www.youtube-nocookie.com/embed/${v.slice(3)}?rel=0&playsinline=1`:/^https?:/.test(v)?v:`https://www-ccv.adobe.io/v1/player/ccv/${v}/embed?bgcolor=%230a0a0a&lazyLoading=true&api_key=BehancePro2View`)}"></iframe>`;
  return `<div class="v${pb>100?" vert":""}" style="aspect-ratio:100/${pb}">${inner}</div>`};
for(const w of W){
  const url=`/trabalho/${w.slug}/`,T=nice(w),{cr,tx}=splitDesc(w.desc),ar=areasOf(w),cl=clientOf(w),k=kind(w);
  const has=/v[ií]deo|film|reel|fotografia|fotos|capta|backstage|making/i.test(T);
  const title=`${T}${has?"":`: ${k.toLowerCase()}`} | Ana Frontzek`;
  const lead=tx.join(" ").replace(/@/g,"");
  const auto=`${k} de ${w.year} por Ana Frontzek, filmmaker e fotógrafa em São Paulo.`;
  const desc=lead.length>70?cut(lead,155):cut(`${T}. ${lead&&!T.toLowerCase().includes(lead.toLowerCase())?lead.replace(/\.$/,"")+". ":""}${auto}`,158);
  const gal=w.vids.length?w.imgs:(w.imgs.length?w.imgs:[]);
  const C=[["Início","/"],["Trabalhos","/trabalhos/"],[T,url]];
  const work={"@type":"CreativeWork","@id":SITE+url+"#trabalho",name:T,url:SITE+url,description:desc,image:abs(w.thumb),dateCreated:w.year,inLanguage:"pt-BR",creator:{"@id":SITE+"/#ana"},genre:ar.map(areaName)};
  const graph=[PERSON,work,crumbs(C)];
  if(gal.length)graph.push({"@type":"ImageGallery",name:`${T}: fotos`,image:gal.slice(0,20).map((g,i)=>({"@type":"ImageObject",contentUrl:abs(u(g)),name:`${T}, foto ${i+1}`,creator:{"@id":SITE+"/#ana"},creditText:"Ana Frontzek",copyrightNotice:"© Ana Frontzek",license:SITE+"/uso-de-imagens/",acquireLicensePage:SITE+"/uso-de-imagens/#pedir"}))});
  const rel=W.filter(x=>x!==w).map(x=>[x,areasOf(x).filter(a=>ar.includes(a)).length+(cl&&clientOf(x)===cl?2:0)]).sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]);
  const sv=SERVICOS.filter(s=>s.match(w,ar)).slice(0,3);
  out(`trabalho/${w.slug}/index.html`,page({url,title,desc,image:w.thumb,graph,cls:"work",body:`${crumbHtml(C)}
<div class="head"><h1>${esc(T)}</h1>
<dl class="mono">${cl?`<dt>Cliente</dt><dd>${esc(cl)}</dd>`:""}<dt>Ano</dt><dd>${w.year}</dd><dt>Área</dt><dd>${ar.map(areaName).join(", ")}</dd><dt>Tipo</dt><dd>${k}</dd></dl></div>
<div class="txt">${tx.map(p=>`<p>${esc(p)}</p>`).join("")}<p class="mute">${auto}</p>
${cr.length?`<h2 class="mono">Ficha técnica</h2><dl class="cred">${cr.map(c=>`<dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd>`).join("")}</dl>`:""}</div>
${w.vids.length?`<section class="vids" aria-label="Vídeos">${w.vids.map((v,i)=>vbox(v,w,i)).join("")}</section>`:""}
${gal.length?`<section class="gal" aria-label="Fotos">${gal.map((g,i)=>img(g,`${T}, foto ${i+1} de ${gal.length}, por Ana Frontzek`,i<2&&!w.vids.length?'fetchpriority="high"':'loading="lazy"')).join("")}</section>`:""}
${!w.vids.length&&!gal.length?img(w.raw,T):""}
<section class="cta"><h2>Quer algo <em>nessa linha?</em></h2><a class="btn" href="${esc(WA(`Oi Ana! Vi o trabalho "${T}" no seu site e queria conversar sobre um projeto.`))}" rel="noopener">Conversar no WhatsApp</a>${sv.length?`<p class="mono">${sv.map(s=>`<a href="/${s.slug}/">${s.menu}</a>`).join("")}</p>`:""}</section>
<section><h2>Trabalhos <em>parecidos</em></h2><div class="grid">${rel.map(x=>card(x)).join("")}</div></section>`}));
}

/* ---------- páginas de serviço ---------- */
for(const s of SERVICOS.filter(s=>s.slug!=="gravacao-de-videoaulas")){const url=`/${s.slug}/`,C=[["Início","/"],[s.menu,url]];
  const pick=s.pick.map(x=>{const w=W.find(w=>w.slug===x);if(!w)throw new Error("slug inexistente em servicos.mjs: "+x);return w});
  const more=W.filter(w=>!pick.includes(w)&&s.match(w,areasOf(w)));
  const hero=s.hero||pick[0].raw;
  out(`${s.slug}/index.html`,page({url,title:s.title,desc:s.desc,image:u(hero),cls:"svc",
   graph:[PERSON,crumbs(C),{"@type":"Service",name:s.servico,serviceType:s.servico,description:s.desc,url:SITE+url,provider:{"@id":SITE+"/#negocio"},areaServed:[{"@type":"City",name:"São Paulo"},{"@type":"Country",name:"Brasil"}]},{"@type":"ProfessionalService","@id":SITE+"/#negocio",name:"Ana Frontzek",url:SITE+"/",image:SITE+"/imagens/og.jpg",telephone:"+55 11 95241-2611",address:{"@type":"PostalAddress",addressLocality:"São Paulo",addressRegion:"SP",addressCountry:"BR"}}],
   body:`${crumbHtml(C)}<h1>${s.h1}</h1><p class="lead">${s.lead}</p>
<a class="btn" href="${esc(WA(s.wa))}" rel="noopener">Pedir orçamento no WhatsApp</a>
<div class="hero">${img(hero,s.heroAlt,'fetchpriority="high"')}</div>
${s.blocos.map(b=>`<section class="bl"><h2>${b[0]}</h2><div>${b[1]}</div></section>`).join("")}
<section><h2>Trabalhos <em>selecionados</em></h2><div class="grid">${pick.map(x=>card(x)).join("")}</div></section>
<section class="bl"><h2>Perguntas <em>comuns</em></h2><div class="faq">${s.faq.map(f=>`<h3>${f[0]}</h3><p>${f[1]}</p>`).join("")}</div></section>
${more.length?`<section><h2 class="sm">Mais ${s.mais}</h2><ul class="list">${more.map(w=>`<li><a href="/trabalho/${w.slug}/">${esc(nice(w))}</a> <span class="mono mute">${w.year}</span></li>`).join("")}</ul></section>`:""}
<section class="cta"><h2>Vamos criar <em>juntos?</em></h2><a class="btn" href="${esc(WA(s.wa))}" rel="noopener">Conversar no WhatsApp</a><p class="mono">${SERVICOS.filter(x=>x!==s).slice(0,5).map(x=>`<a href="/${x.slug}/">${x.menu}</a>`).join("")}</p></section>`}))}

/* ---------- uso de imagens (campos license e acquireLicensePage do Google) ---------- */
{const C=[["Início","/"],["Uso de imagens","/uso-de-imagens/"]],wa=WA("Oi Ana! Vi uma imagem no seu site e queria pedir autorização de uso.");
out("uso-de-imagens/index.html",page({url:"/uso-de-imagens/",title:"Uso de imagens | Ana Frontzek",desc:"Regras de uso das fotos e vídeos publicados no site de Ana Frontzek e como pedir autorização.",image:"/imagens/og.jpg",graph:[PERSON,crumbs(C)],
 body:`${crumbHtml(C)}<h1>Uso de <em>imagens</em></h1><p class="lead">As fotos e os vídeos deste site são protegidos por direitos autorais. Para usar qualquer um deles, peça autorização antes.</p>
<section class="bl"><h2>O que <em>pode</em></h2><div><p>Compartilhar o link das páginas deste site.</p></div></section>
<section class="bl"><h2>O que precisa de <em>autorização</em></h2><div><ul><li>Publicar as imagens em site, rede social, revista ou anúncio</li><li>Cortar, editar ou mudar a cor</li><li>Imprimir ou vender</li><li>Usar para treinar inteligência artificial</li></ul><p>Clientes seguem o que foi combinado no contrato ou na proposta de cada trabalho.</p></div></section>
<section class="bl" id="pedir"><h2>Como <em>pedir</em></h2><div><p>Mande o link da imagem, onde ela vai aparecer e por quanto tempo. Você também pode escrever para <a href="mailto:contato@anafrontzek.com">contato@anafrontzek.com</a>.</p><p><a class="btn" style="text-decoration:none;color:#fff" href="${esc(wa)}" rel="noopener">Pedir autorização no WhatsApp</a></p></div></section>`}))}

/* ---------- 404, robots, sitemap ---------- */
out("404.html",page({url:"/404.html",title:"Página não encontrada | Ana Frontzek",desc:"Essa página não existe.",image:"/imagens/og.jpg",noindex:true,body:`<h1>Essa cena <em>foi cortada.</em></h1><p class="lead">A página que você procurou não existe ou mudou de lugar.</p><a class="btn" href="/">Ir para o início</a> <a class="btn alt" href="/trabalhos/">Ver os trabalhos</a>`}));
out("robots.txt",`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const x=s=>esc(s);
const entry=(p,imgs=[])=>`<url><loc>${SITE+p}</loc>${[...new Set(imgs)].map(i=>`<image:image><image:loc>${x(encodeURI(decodeURI(abs(i))))}</image:loc></image:image>`).join("")}</url>`;
out("sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${[entry("/",["/imagens/og.jpg","/sobre-ana.jpg"]),...SERVICOS.map(s=>entry(`/${s.slug}/`)),entry("/trabalhos/"),entry("/parcerias/"),entry("/sobre/",["/sobre-ana.jpg"]),entry("/contato/"),entry("/uso-de-imagens/"),...W.map(w=>entry(`/trabalho/${w.slug}/`,[w.thumb,...w.imgs.map(u)]))].join("\n")}\n</urlset>\n`);

/* remove páginas de trabalhos que saíram do data.js */
for(const d of fs.readdirSync(path.join(ROOT,"trabalho")))if(!W.some(w=>w.slug===d))fs.rmSync(path.join(ROOT,"trabalho",d),{recursive:true});
console.log(`ok: ${W.length} trabalhos, ${SERVICOS.length} serviços, ${W.length+SERVICOS.length+6} endereços no sitemap`);
