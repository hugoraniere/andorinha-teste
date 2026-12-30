// Aba "Árvore" da pausa: mostra os nós de arvore.js, gasta pontos e guarda em jogo.fi.arv.
// Os golpes novos ainda não existem no combate: aprender só marca o nó.
// Treinadores e joguinhos também não existem: por enquanto basta ter o passo anterior e um ponto.
// No treino ("Experimentar") os pontos são de brinquedo e o que se aprende não é salvo.
const ARVTELA=(jogo,mostra)=>{let sel='est1_a';
 const PONTOS_TREINO=12,W=820,H=312,X=c=>50+c*104,Y=r=>38+r*76;
 // id: coluna, linha
 const ONDE={soco:[0,0],chute:[0,1],bloqueio:[0,2],esquiva:[1,2],est1_a:[1,0],est1_b:[2,0],est1_c:[3,0],est2_a:[1,1],est2_b:[2,1],est2_c:[3,1],fruta_base:[0,3],fruta_1:[1,3],fruta_2:[2,3],fruta_3:[3,3],fruta_4:[4,3],fruta_5:[5,3]};
 const no=id=>ARVORE.nos.find(n=>n.id===id);
 const icone=id=>id==='chute'||id==='esquiva'?`<i class="ai sp" style="background-position:${id==='chute'?25:75}% 0%"></i>`:`<img class="ai" src="arte/ic/arv-${id.replace('_','-')}.webp" alt="">`;
 const estado=()=>{const treino=!!jogo.arena,arv=treino?(jogo.arvTreino??={}):(jogo.fi.arv??={}),sabe={soco:1,chute:1,bloqueio:1,esquiva:1,...arv};if(jogo.fruta)sabe.fruta=sabe.fruta_base=1;
  const total=treino?PONTOS_TREINO:ARVORE.pontosPorNivel*jogo.nivel('corpo');return{treino,arv,sabe,pts:Math.max(0,total-Object.keys(arv).length),pode:n=>!sabe[n.id]&&n.precisa.every(p=>sabe[p])}};
 const corda=(E,de,para)=>{const[c1,r1]=ONDE[de],[c2,r2]=ONDE[para],on=E.sabe[de]&&E.sabe[para],quase=E.sabe[de]&&E.pode(no(para)),pula=c2-c1>1,
   d=pula?`M${X(c1)} ${Y(r1)-30}Q${(X(c1)+X(c2))/2} ${Y(r1)-50} ${X(c2)} ${Y(r2)-30}`:`M${X(c1)+29} ${Y(r1)}H${X(c2)-29}`;
  return`<path d="${d}" stroke="#17110f" stroke-width="10"/><path d="${d}" stroke="${on?'#f2b63a':quase?'#f1e2bd':'#6b5647'}" stroke-width="5"${quase?' stroke-dasharray="7 5"':''}/>`};
 const html=()=>{const E=estado(),n=no(sel),sabe=E.sabe[sel],pode=E.pode(n),falta=n.precisa.filter(p=>!E.sabe[p]),
   botao=sabe?'<span class="ja">Aprendido</span>':pode?E.pts?'<button class="go" data-ap="1">Aprender · 1</button>':'<span class="nao">Sem pontos. Suba de nível.</span>':`<span class="nao">${falta.includes('fruta')?'Coma uma fruta primeiro':'Precisa de '+falta.map(p=>no(p).curto).join(' e ')}</span>`;
  return`<div id="arvm"><div class="quadroA"><svg width="612" height="${H}" viewBox="0 0 612 ${H}" fill="none" stroke-linecap="round">${ARVORE.nos.flatMap(n=>n.precisa.filter(p=>ONDE[p]).map(p=>corda(E,p,n.id))).join('')}</svg>${ARVORE.nos.map(n=>{const[c,r]=ONDE[n.id],e=E.sabe[n.id]?2:E.pode(n)?1:0;return`<button class="no e${e}${sel===n.id?' sel':''}" data-av="${n.id}" aria-label="${n.curto}" style="left:${X(c)-35}px;top:${Y(r)-35}px">${icone(n.id)}${e?'':'<u></u>'}</button>`}).join('')}<span class="pts"><b>${E.pts}</b>ponto${E.pts===1?'':'s'}</span></div>
<div class="info"><div class="big">${icone(sel)}</div><h3>${n.curto}</h3><p>${n.d}</p>${botao}</div></div>`};
 // a tela é desenhada em 820x312 e encolhe ou cresce para caber embaixo do cabeçalho
 const assenta=f=>{const a=f.querySelector('#arvm'),h=f.querySelector('header');if(!a)return;const topo=h.offsetTop+h.offsetHeight,k=Math.min((f.clientWidth-16)/W,(f.clientHeight-topo-10)/H);a.style.transform=`scale(${k})`;a.style.left=(f.clientWidth-W*k)/2+'px';a.style.top=topo+(f.clientHeight-topo-H*k)/2+'px'};
 const liga=f=>{for(const e of f.querySelectorAll('[data-av]'))e.onclick=()=>{sel=e.dataset.av;mostra()};const b=f.querySelector('[data-ap]');if(b)b.onclick=()=>{const E=estado();if(!E.pts||!E.pode(no(sel)))return;E.arv[sel]=1;if(!E.treino)jogo.guarda();jogo.som('visao',.7);mostra()};assenta(f)};
 const css=document.createElement('style');css.textContent=`
#arvm{position:absolute;width:${W}px;height:${H}px;display:flex;gap:10px;font-family:Painel,system-ui;transform-origin:0 0}
#arvm .quadroA{position:relative;width:612px;height:${H}px;border-radius:14px;background:radial-gradient(120% 100% at 40% 30%,#4a3224,#24160f);border:3px solid #17110f;box-shadow:inset 0 0 0 3px #8a5a32,inset 0 0 40px #0008;box-sizing:border-box}
#arvm svg{position:absolute;left:-3px;top:-3px}
#arvm .no{position:absolute;width:64px;height:64px;margin:0;padding:0;border-radius:50%;box-sizing:content-box;display:grid;place-items:center;border:3px solid #17110f;background:radial-gradient(circle at 40% 30%,#fff3d4,#dcc38c);cursor:pointer}
#arvm .ai{width:54px;height:54px;display:block;border-radius:50%}
#arvm .ai.sp{background:url(arte/icones.webp?v=21) 0 0/500% 200%}
#arvm .e2{box-shadow:0 0 0 3px #f2b63a,0 0 0 6px #17110f}
#arvm .e1{box-shadow:0 0 0 3px #f1e2bd,0 0 16px 4px #ffe9a8aa}
#arvm .e0{background:radial-gradient(circle at 40% 30%,#8d7c68,#4d3f33)}
#arvm .e0 .ai{filter:grayscale(1) brightness(.55);opacity:.85}
#arvm .e0 u{position:absolute;right:-3px;bottom:-1px;width:15px;height:12px;border-radius:3px;background:#e9c98a;border:2px solid #17110f}
#arvm .e0 u:before{content:"";position:absolute;left:2px;top:-9px;width:7px;height:7px;border:2px solid #e9c98a;border-bottom:0;border-radius:6px 6px 0 0}
#arvm .sel{outline:3px dashed #fff;outline-offset:7px}
#arvm .pts{position:absolute;right:10px;top:10px;display:flex;align-items:center;gap:6px;background:#17110f;border-radius:20px;padding:4px 12px 4px 6px;color:#f1e2bd;font-weight:900;font-size:13px}
#arvm .pts b{min-width:24px;height:24px;border-radius:12px;background:#f2b63a;color:#17110f;display:grid;place-items:center;font-size:15px}
#arvm .info{width:198px;height:${H}px;box-sizing:border-box;border-radius:6px;background:#efe0bb;border:3px solid #17110f;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:8px;color:#17110f;text-align:center}
#arvm .big{width:112px;height:112px;border-radius:50%;border:4px solid #17110f;box-shadow:0 0 0 4px #f2b63a;background:radial-gradient(circle at 40% 30%,#fff8e2,#dcc38c);display:grid;place-items:center}
#arvm .big .ai{width:100px;height:100px}
#arvm h3{margin:4px 0 0;font-size:24px;font-weight:900}
#arvm p{margin:0;font-size:13px;font-weight:700;opacity:.75}
#arvm .go{margin-top:6px;background:#b3264a;color:#fff8e6;border:3px solid #17110f;border-radius:12px;padding:12px 22px;font:900 16px Painel,system-ui;box-shadow:0 4px 0 #17110f;cursor:pointer}
#arvm .ja,#arvm .nao{margin-top:6px;font-weight:900;font-size:14px}
#arvm .ja{color:#2f6b4a}#arvm .nao{color:#8a2038}
/* seis abas: na tela pequena elas apertam para o cabeçalho caber */
@media(max-width:620px){#folha.pausa header{font-size:12px}#folha.pausa nav{gap:2px}#folha.pausa nav button{font-size:11px;padding-left:4px!important;padding-right:4px!important}#folha.pausa header .bt{font-size:11px;padding-left:5px!important;padding-right:5px!important}}`;
 document.head.append(css);
 return{html,liga,assenta,pontos:()=>estado().pts}};
