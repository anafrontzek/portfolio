/* Página Para marcas (/parcerias/): só os números e listas. Edite o bloco abaixo e rode node seo/build.mjs */
(function(){
  /* ===================== EDITAR: números ===================== */
  var ATUALIZADO = "16.12.2026";
  var CONTA = { seguidores:21568, views30:209055, alcance30:43707, engajadas30:8942, interacoes30:16081, visitas30:3758, links30:161,
                naoSeg:32.8, tipo:[["Stories",72.7,"#e10600"],["Reels",27.2,"#efece6"],["Posts",0.1,"#8a877f"]] };
  /* [código do post, marca, título, ano, imagem, views, curtidas, comentários, compartilhamentos, selo] */
  var PUBLIS = [
    ["Deh39kJTf4J","CD Projekt Red","Cyberpunk: Edgerunners · 2ª temporada","2026","/imagens/creator/cyberpunk-capa.jpg?v=2",52300,3537,179,221,"Parceria paga"],
    ["DOKE8uqAJ81","Ford","Mustang Dark Horse · lançamento","2025","/imagens/mustang-dark-horse-ford/capa.webp",2971649,173119,259,333,"Parceria paga"],
    ["DUEjswtADPP","Ford","Ready, Set, Ford!","2026","/imagens/ready-set-ford/capa.webp",28994,1001,108,74,"Parceria paga"],
    ["DPUje8nksGy","Ford","Expedição Ford Bronco","2025","/imagens/expedicao-ford-bronco/capa.webp",17122,484,44,41,"Parceria paga"],
    ["DQphuMiAGTZ","Ford","Expedição Ford Tremor","2025","/imagens/expedicao-ford-tremor/capa.webp",16035,878,74,67,"Parceria paga"],
    ["Dav_8pigRUl","Ford","FIA WEC · 6 Horas de São Paulo","2026","/imagens/fia-wec-6-horas-de-sao-paulo-ford-1/capa.webp",16300,928,46,47,"Parceria paga"],
    ["DdmfOFqR0SY","Ford","FIA WEC · a corrida de longa duração","2026","/imagens/fia-wec-6-horas-de-sao-paulo-ford/capa.gif",5551,294,30,19,"Parceria paga"],
    ["DbbwA08FoSw","Ford","FIA WEC · fotos da experiência","2026","/imagens/fia-wec-6-horas-de-sao-paulo-ford/foto002.gif",0,677,16,10,"Parceria paga"],
    ["DclojnahACC","Ford","Festival Interlagos · abertura","2026","/imagens/festival-interlagos-reels-ford/capa.webp",12300,528,44,44,"Parceria paga"],
    ["DcwlBTUFhqH","Ford","Festival Interlagos · fotos","2026","/imagens/festival-interlagos-ford/capa.webp",10411,551,43,11,"Parceria paga"],
    ["DdB9V2Lxt3W","Ford","Festival Interlagos · na pista","2026","/imagens/festival-interlagos-frames-ford/capa.webp",6087,350,30,9,"Parceria paga"],
    ["DdHxWmblusf","Ford","Postcards · Festival Interlagos","2026","/imagens/festival-interlagos-ford/foto003.webp",0,347,10,9,"Parceria paga"]
  ];
  var VIRAL = { code:"DUTB76OgAss", views:702000, curtidas:47300, coment:495, compart:3928, reposts:388,
                txt:"Um bastidor de set com a <strong>câmera na ventosa</strong> que virou meme entre videomakers: prova de que conteúdo de bastidor real prende a atenção." };
  var BASTIDORES = [
    ["DXFi83RF2bX","Kings","Kings × Carros da Disney · bastidores","2026","/imagens/kings-x-disney-carros/capa.webp",26100,1934,73,229,"Bastidores"],
    ["DWCi3MnjzyI","Eurobike","BMW M2 CS · fotografia noturna","2026","/imagens/bmw-m2cs-eurobike-magazine/capa.webp",22900,1082,43,100,"Collab"],
    ["DgI6B1_BTeu","CD Projekt Red","Cyberpunk: Edgerunners · processo criativo","2026","/imagens/backstage-cyberpunk-edgerunners/capa.webp",12700,744,69,40,"Bastidores"]
  ];
  /* [slug da página do trabalho, título, marca · ano, selo] */
  var WORKS = [
    ["mustang-dark-horse-ford","Mustang Dark Horse","Ford · 2025","Filme de lançamento"],
    ["backstage-cyberpunk-edgerunners","Cyberpunk: Edgerunners · bastidores","CD Projekt Red · 2026","Direção"],
    ["expedicao-ford-bronco","Expedição Ford Bronco","Ford · 2025","Direção e roteiro"],
    ["nascar-brasilia-ford","NASCAR Brasília · Rafa Ferreira","Ford · 2026","Creator"],
    ["kings-x-disney-carros","Kings × Carros da Disney","Kings · 2026","Fashion film"],
    ["lancamento-ferrari-12cilindri","Lançamento Ferrari 12Cilindri","Ferrari · 2025","Evento"],
    ["cadillac-brasil","Cadillac Brasil","Cadillac · 2026","Fotografia"],
    ["bmw-m2cs-eurobike-magazine","BMW M2 CS · Eurobike Magazine","Eurobike · 2026","Editorial"],
    ["aftermovie-formula-4-abarth-fiat","Fórmula 4 · Abarth Fiat","Fiat · 2026","Aftermovie"]
  ];
  /* =========================================================== */

  var EN={"Seguidores":"Followers","Visualizações · 30 dias":"Views · 30 days","Contas alcançadas · 30 dias":"Accounts reached · 30 days","Engajamento sobre o alcance":"Engagement on reach","Interações":"Interactions","Curtidas, comentários, salvos e compartilhamentos em 30 dias.":"Likes, comments, saves and shares in 30 days.","Contas engajadas":"Engaged accounts","Pessoas diferentes que interagiram com o conteúdo.":"Different people who interacted with the content.","Não seguidores":"Non-followers","Das visualizações vêm de quem ainda não me segue.":"Of views come from people who don't follow me yet.","Visitas ao perfil":"Profile visits","Em 30 dias, vindas do conteúdo.":"In 30 days, driven by the content.","Toques em links":"Link taps","Cliques no link da bio em 30 dias.":"Clicks on the bio link in 30 days.","Taxa de engajamento":"Engagement rate","Contas engajadas ÷ contas alcançadas.":"Engaged accounts ÷ accounts reached.","Visualizações somadas":"Total views","Publis listadas":"Posts listed","Curtidas":"Likes","Compartilhamentos":"Shares","Comentários":"Comments","Visualizações por formato · 30 dias":"Views by format · 30 days","visualizações":"views","curtidas · post de fotos":"likes · photo post","Coment.":"Comments","Compart.":"Shares","Ver post ↗":"See post ↗","Ver o reel ↗":"See the reel ↗","Visualizações em um único reel de bastidor":"Views on a single behind-the-scenes reel",
    "Parceria paga":"Paid partnership","Bastidores":"Behind the scenes","Filme de lançamento":"Launch film","Direção":"Direction","Direção e roteiro":"Direction and script","Evento":"Event","Fotografia":"Photography",
    "Cyberpunk: Edgerunners · 2ª temporada":"Cyberpunk: Edgerunners · Season 2","Mustang Dark Horse · lançamento":"Mustang Dark Horse · launch","Expedição Ford Bronco":"Ford Bronco Expedition","Expedição Ford Tremor":"Ford Tremor Expedition","FIA WEC · 6 Horas de São Paulo":"FIA WEC · 6 Hours of São Paulo","FIA WEC · a corrida de longa duração":"FIA WEC · the endurance race","FIA WEC · fotos da experiência":"FIA WEC · experience photos","Festival Interlagos · abertura":"Interlagos Festival · opening","Festival Interlagos · fotos":"Interlagos Festival · photos","Festival Interlagos · na pista":"Interlagos Festival · on track","Postcards · Festival Interlagos":"Postcards · Interlagos Festival","Kings × Carros da Disney · bastidores":"Kings × Disney Cars · behind the scenes","BMW M2 CS · fotografia noturna":"BMW M2 CS · night photography","Cyberpunk: Edgerunners · processo criativo":"Cyberpunk: Edgerunners · creative process","Cyberpunk: Edgerunners · bastidores":"Cyberpunk: Edgerunners · behind the scenes","Kings × Carros da Disney":"Kings × Disney Cars","Lançamento Ferrari 12Cilindri":"Ferrari 12Cilindri launch","Fórmula 4 · Abarth Fiat":"Formula 4 · Abarth Fiat"};
  EN[VIRAL.txt]="A set behind-the-scenes shot with the <strong>camera on a suction mount</strong> that became a meme among videomakers: proof that real behind-the-scenes content holds attention.";
  var LG="pt";try{if(localStorage.getItem("af-lang")==="en")LG="en"}catch(e){}
  var en=function(){return LG==="en"},LOC=function(){return en()?"en-US":"pt-BR"},t=function(s){return en()&&EN[s]||s};
  var nf=function(n){if(n>=1e6)return (+(n/1e6).toFixed(2)).toLocaleString(LOC())+'<span class="u">'+(en()?"M":"mi")+'</span>';if(n>=1e4)return (Math.round(n/100)/10).toLocaleString(LOC())+'<span class="u">'+(en()?"M":"mi")+'l</span>';return n.toLocaleString(LOC())};
  var pct=function(v){return v.toLocaleString(LOC(),{maximumFractionDigits:1})+'<span class="u">%</span>'};
  var $=function(id){return document.getElementById(id)};
  var eng = CONTA.engajadas30/CONTA.alcance30*100;

  function render(){
  $("upd").textContent = ATUALIZADO;
  $("kpis").innerHTML = [[nf(CONTA.seguidores),t("Seguidores")],[nf(CONTA.views30),t("Visualizações · 30 dias")],[nf(CONTA.alcance30),t("Contas alcançadas · 30 dias")],[pct(eng),t("Engajamento sobre o alcance")]]
    .map(function(k){return '<div><b>'+k[0]+'</b><span class="mono mute">'+k[1]+'</span></div>'}).join("");

  $("grid").innerHTML = [
    [nf(CONTA.interacoes30),t("Interações"),t("Curtidas, comentários, salvos e compartilhamentos em 30 dias.")],
    [nf(CONTA.engajadas30),t("Contas engajadas"),t("Pessoas diferentes que interagiram com o conteúdo.")],
    [pct(CONTA.naoSeg),t("Não seguidores"),t("Das visualizações vêm de quem ainda não me segue.")],
    [nf(CONTA.visitas30),t("Visitas ao perfil"),t("Em 30 dias, vindas do conteúdo.")],
    [nf(CONTA.links30),t("Toques em links"),t("Cliques no link da bio em 30 dias.")],
    [pct(eng),t("Taxa de engajamento"),t("Contas engajadas ÷ contas alcançadas.")]
  ].map(function(g){return '<div><span class="mono mute">'+g[1]+'</span><b>'+g[0]+'</b><p>'+g[2]+'</p></div>'}).join("");

  $("bar").innerHTML = '<span class="mono mute">'+t("Visualizações por formato · 30 dias")+'</span><div class="tr">'+CONTA.tipo.map(function(t){return '<i style="width:'+t[1]+'%;background:'+t[2]+'"></i>'}).join("")+'</div><div class="lg mono">'+CONTA.tipo.filter(function(t){return t[1]>=1}).map(function(t){return '<span style="--c:'+t[2]+'">'+t[0]+' '+t[1].toLocaleString(LOC())+'%</span>'}).join("")+'</div>';

  var T=[0,0,0,0]; PUBLIS.forEach(function(p){T[0]+=p[5];T[1]+=p[6];T[2]+=p[7];T[3]+=p[8]});
  $("tot").innerHTML = [[nf(T[0]),t("Visualizações somadas")],[nf(T[1]),t("Curtidas")],[nf(T[3]),t("Compartilhamentos")],[PUBLIS.length,t("Publis listadas")]]
    .map(function(k){return '<div><b>'+k[0]+'</b><span class="mono mute">'+k[1]+'</span></div>'}).join("");

  var card=function(p){
    return '<a class="pub" href="https://www.instagram.com/p/'+p[0]+'/" target="_blank" rel="noopener">'+
      '<div class="im"><img loading="lazy" src="'+p[4]+'" alt="'+p[2]+'"><span class="badge mono">'+t(p[9])+'</span><div class="views">'+(p[5]?nf(p[5])+'<small>'+t("visualizações")+'</small>':nf(p[6])+'<small>'+t("curtidas · post de fotos")+'</small>')+'</div></div>'+
      '<div class="bd"><h3>'+t(p[2])+'<small>'+p[1]+' · '+p[3]+'</small></h3>'+
      '<div class="m"><div><b>'+nf(p[6])+'</b><span class="mono mute">'+t("Curtidas")+'</span></div><div><b>'+nf(p[7])+'</b><span class="mono mute">'+t("Coment.")+'</span></div><div><b>'+nf(p[8])+'</b><span class="mono mute">'+t("Compart.")+'</span></div></div>'+
      '<span class="go mono">'+t("Ver post ↗")+'</span></div></a>'};
  $("cards").innerHTML = PUBLIS.map(card).join("");
  $("bcards").innerHTML = BASTIDORES.map(card).join("");

  $("viral").innerHTML = '<div class="num reveal">'+nf(VIRAL.views)+'</div><div class="reveal"><span class="mono mute">'+t("Visualizações em um único reel de bastidor")+'</span><p style="margin-top:14px">'+t(VIRAL.txt)+'</p>'+
    '<div class="lines"><div><span>'+t("Curtidas")+'</span><span>'+VIRAL.curtidas.toLocaleString(LOC())+'</span></div><div class="x"><span>'+t("Compartilhamentos")+'</span><span>'+VIRAL.compart.toLocaleString(LOC())+'</span></div><div><span>'+t("Comentários")+'</span><span>'+VIRAL.coment.toLocaleString(LOC())+'</span></div><div><span>Reposts</span><span>'+VIRAL.reposts.toLocaleString(LOC())+'</span></div></div>'+
    '<div class="btns mono"><a class="btn" href="https://www.instagram.com/p/'+VIRAL.code+'/" target="_blank" rel="noopener">'+t("Ver o reel ↗")+'</a></div></div>';

  var esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};

  $("works").innerHTML = WORKS.map(function(w,i){return '<a class="work" href="/trabalho/'+w[0]+'/"><div class="im"><img loading="lazy" src="/imagens/'+w[0]+'/capa.webp" alt="'+esc(t(w[1]))+'"><span class="badge mono">'+t(w[3])+'</span></div><div class="cap"><span class="mono mute">'+String(i+1).padStart(2,"0")+'</span><span class="t">'+esc(t(w[1]))+'<small>'+w[2]+'</small></span></div></a>'}).join("");
  }
  render();
  document.addEventListener("af-lang",function(){LG=document.documentElement.lang==="en"?"en":"pt";render();document.querySelectorAll("#viral .reveal").forEach(function(e){e.classList.add("in")})});
})();
