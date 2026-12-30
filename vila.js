// Vila sem luta: Dez Marés (dados na taverna), banca da Dalva (comprar e vender) e o Seu Nonato, que ensina golpe. Regras em FICHA.md.
// Os três são painéis por cima da cena parada. Quem aparece é desenhado pelo jogo; madeira e papel vêm de arte/pausa/.
Object.assign(ITENS,{
 casca:{n:'Casca de caranguejo',c:12,max:20,d:'A Dalva compra. Vira tempero, ela jura.'},
 lenco:{n:'Lenço de bolinha',c:15,veste:'labia',d:'No pescoço, dá +1 de Lábia no dado.'},
 dente:{n:'Dente de tubarão',c:16,veste:'forca',d:'No pescoço, dá +1 de Força no dado.'},
 pena:{n:'Pena de gaivota',c:17,veste:'jeito',d:'No pescoço, dá +1 de Jeito no dado.'}});
const PRECO={caju:2,coco:3,peixe:4,lenco:8,dente:8},VALE={casca:2,caju:1,coco:1,peixe:2,cabeca:1};
// o velho aposta uma coisa por vez; depois da terceira que perde, joga só pela honra
const PREMIO=['coco','peixe','pena'],DEZ=10;
const ENSINO=[{n:'Rodada',d:'Três chutes. O último varre quem está em volta.'},{n:'Gancho de anzol',d:'Soco, chute, soco. O último levanta o bicho do chão.'}],SEGUNDA=5;
const BASE2=[[0,'Os dois','Um de cada vez'],['s2','Cruzado','Mais rápido'],['cotov','Cotovelo','Entra mais fundo']];
{const P=Fase.prototype,V={};for(const n of['pontos','venceu','aplica','combina','montaArena','sairTreino'])V[n]=P[n];
Object.assign(P,{
 // ---------- o que muda no jogo
 venceu(e){V.venceu.call(this,e);const n={praia:1,m1:2,m2:3,chefe:4}[e.id];if(n){this.pega('casca',n);this.guarda()}},
 aplica(n){V.aplica.call(this,n);if(this.passoH>=0||this.arena)for(const g of this.fi?.golpes||[])this.sabe.add(g)},
 combina(k,ant){const n=V.combina.call(this,k,ant),b=this.fi?.base2;return b&&(n==='s2'||n==='cotov')&&this.h.seq==='JJ'&&!(this.idade<1)?b:n},
 montaArena(){V.montaArena.call(this);if(this.armaT==='mao'){this.h.arma='mao';this.titulo.b='Mão nua, como o Seu Nonato gosta'}},
 sairTreino(){this.armaT=0;V.sairTreino.call(this)},
 pontos(){const L=V.pontos.call(this),v=this.viu,S=this.passoH;if(this.arena||S<1)return L;const troca=(q,ok,t,f)=>{const a=L.find(a=>a.q===q);if(!a)return;if(ok){a.t=t;a.f=f}else{const g=a.f;a.f=()=>{g();v[q+'F']=1}}};
  if(this.dentro)troca('velho',v.velhoF,'Jogar dados',()=>this.painel(TELAS.dados));else{if(v.dalva)troca('dalva',1,'Trocar',()=>this.painel(TELAS.banca));if(S>1)troca('nonato',v.nonatoF,'Aprender',()=>this.painel(TELAS.mestre))}return L},
 preco(id){return PRECO[id]-(this.viu.dalvaP?1:0)},
 compra(id){const F=this.fi,p=this.preco(id);if((F.conchas||0)<p||F.bolsa.some(b=>b.id===id&&b.q>=5)||ITENS[id].veste&&this.temItem(id)||!this.pega(id))return 0;F.conchas-=p;this.avisos.pop();this.guarda();return 1},
 vende(id){const F=this.fi,b=F.bolsa.find(b=>b.id===id);if(!b||!VALE[id])return 0;F.conchas=(F.conchas||0)+VALE[id];if(--b.q<1)F.bolsa.splice(F.bolsa.indexOf(b),1);this.som('moeda',.7);this.guarda();return 1},
 aprende(n){const F=this.fi,G=F.golpes||(F.golpes=[]);if(G.includes(n))return 0;if(G.length){if((F.conchas||0)<SEGUNDA)return 0;F.conchas-=SEGUNDA}G.push(n);this.sabe.add(n);this.som('visao',.7);this.guarda();return 1}});
}
// ---------- Dez Marés: soma dados até perto de 10; passou, afundou. Empate é dela. Quem fecha duas rodadas leva.
// Conta pura, sem tela, para o teste poder jogar mil partidas. d = sorteio de 1 a 6.
const premio=j=>{const p=PREMIO[j.viu.velhoN||0];return p&&ITENS[p].veste&&j.temItem(p)?'peixe':p};
const dezMares=(jogo,aposta,d=()=>1+Math.random()*6|0)=>{const m={aposta,eu:[],ele:[],p:[0,0],fase:'vez',blefe:1,mao:1,extra:0,diz:'Rola o primeiro dado.'},so=a=>a.reduce((x,y)=>x+y,0);
 const prova=a=>{const n=d(),s=jogo.soma(a);jogo.ganha('corpo',2);m.prova={a,n,s,ok:n+s>=4};return m.prova.ok},fecha=g=>{m.p[g?0:1]++;m.ganhou=g;m.fase=Math.max(...m.p)>1?'fim':'rodada'};
 Object.assign(m,{soma:so,
  rola(){if(m.fase!=='vez')return;m.prova=null;m.eu.push(d());const t=so(m.eu);if(t>DEZ){if(m.mao){m.fase='passou';m.diz=`${t}. Passou de 10! Dá para sumir com o último dado?`}else{fecha(0);m.diz=`${t}. Passou de 10.`}}else if(t===DEZ){m.fase='dele';m.diz='Dez certinho!'}else m.diz=t<5?'Está raso. Rola mais um.':'Rola mais um ou segura?'},
  some(){if(m.fase!=='passou')return;m.mao=0;if(prova('jeito')){m.eu.pop();m.fase='vez';m.diz='Sumiu na manga. Ele nem piscou.'}else{fecha(0);m.diz='Ele segurou a tua mão. Rodada dele.'}},
  larga(){if(m.fase==='passou'){fecha(0);m.diz='Afundou. Rodada dele.'}},
  para(blefa){if(m.fase!=='vez'||!m.eu.length)return;m.prova=null;m.fase='dele';m.extra=0;m.diz='Vez dele.';if(blefa&&m.blefe){m.blefe=0;m.extra=prova('labia')?1:0;m.diz=m.extra?'“Só isso?” Ele se mordeu: vai rolar um a mais.':'“Bonito blefe, menina.” Ele não caiu.'}},
  // ele joga sozinho: segura em 8 ou mais, sem olhar para o jogo dela
  ele1(){if(m.fase!=='dele')return;const t=so(m.ele);if(t>DEZ){fecha(1);m.diz=`${t}. O velho afundou!`;return}if(t<8||m.extra&&t<DEZ){if(t>=8)m.extra=0;m.ele.push(d());return}const e=so(m.eu);fecha(e>=t);m.diz=e>t?`${e} contra ${t}. Tua!`:e===t?`Empate em ${t}. Empate é de quem tem fome: tua.`:`${t} contra ${e}. Dele.`},
  outra(){if(m.fase!=='rodada')return;m.eu=[];m.ele=[];m.extra=0;m.prova=null;m.fase='vez';m.diz='Nova rodada.'}});return m};
// ---------- telas. Cada uma: título, html(jogo, m) e o que cada botão faz. m = memória do painel enquanto está aberto
const cara=(n,q='')=>`<canvas class="cara" data-n="${n}" data-c="${q}"></canvas>`,itf=c=>`<i class="fig" style="background-position:${c%4*100/3}% ${(c/4|0)*25}%"></i>`,concha=n=>`<span class="conchas">${itf(14)}<b>${n||0}</b></span>`;
const dadoH=n=>`<i class="dd">${{1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]}[n].map(k=>`<u style="left:${16+k%3*26}%;top:${16+(k/3|0)*26}%"></u>`).join('')}</i>`;
const cel=(id,q,on,k='i',p=0)=>`<button class="vaga ${on?'on':''}" data-${k}="${id}" aria-label="${ITENS[id].n}">${itf(ITENS[id].c)}${q>1?`<b>${q}</b>`:''}${p?`<em>${p}${itf(14)}</em>`:''}</button>`;
const TELAS={
 achada:{t:'Fruta estranha',html(j,m){const k=j.achada,f=FRUTAS[k],s=j.sabeFr;return`<section class="quadro achada"><img src="${FRARTE.ico(k)}" alt=""></section><section class="papel achada"><h2>${s?'Fruta '+j.nomeFr(k):'Que fruta é esta?'}</h2><p>${s?`<b>${f.tipo}${f.sub?' '+f.sub:''}.</b> ${f.t}`:'Tem desenho estranho e cheiro de nada. Pode dar um poder ótimo, ou um péssimo.'}</p>${s?`<div class="tres">${f.p.map(q=>`<span><img src="${FRARTE.poder(q)}" alt="">${PODER[q].n}</span>`).join('')}</div>`:''}<p><b>Quem come afunda feito pedra: nunca mais nada.</b> E só se come uma na vida.</p></section><section class="papel pe"><p>${s?'Agora tu sabe. Vale a pena?':'O Seu Nonato já navegou muito. Talvez conheça.'}</p><button class="bt" data-f="guarda">Guardar</button><button class="bt" data-f="come">${s?'Comer':'Comer sem saber'}</button></section>`},
  f(j,m,k){setTimeout(()=>{if(k==='come')j.cena=j.comer();else j.guardaFr()});return 0}},
 dados:{t:'Dez Marés',html(j,m){const F=j.fi,pr=premio(j);
   if(!m.g){const C=F.bolsa.filter(b=>VALE[b.id]);if(m.ap&&!C.some(b=>b.id===m.ap))m.ap=0;m.ap??=C[0]?.id||0;
    return`<section class="quadro lado2">${cara('velho')}<h2>O velho aposta</h2><div class="fila">${pr?cel(pr,1,0,'n'):'<p>Só a honra.</p>'}</div></section><section class="quadro lado2">${cara('jan')}<h2>Tu aposta</h2><div class="fila">${C.slice(0,5).map(b=>cel(b.id,b.q,b.id===m.ap)).join('')||'<p>Bolso vazio. Se perder, lava caneca.</p>'}</div></section>
    <section class="papel pe"><p>${m.nota||`<b>${C.length?'Toca no que vai apostar.':'Hoje é de graça.'}</b> Soma dados até perto de 10. Passou, afundou. Empate é teu. Duas rodadas levam.`}</p><button class="bt" data-f="joga">Jogar</button></section>`}
   const g=m.g,lado=(n,a,p,vez,c)=>`<section class="quadro mesa1${vez?' vez':''}">${cara(n,c)}<div class="pl">${[0,1].map(i=>`<i class="${p>i?'on':''}">${itf(14)}</i>`).join('')}<small>Rodadas</small></div><strong>${a.length?g.soma(a)+'<small>de 10</small>':''}</strong><div class="fila">${a.map(dadoH).join('')}</div></section>`,v=g.prova,at=a=>`${ATR[a].n} +${j.soma(a)}`;
   const B={vez:`<button class="bt" data-f="rola">Rolar</button>${g.eu.length?`<button class="bt" data-f="para">Segurar</button>${g.blefe?`<button class="bt" data-f="blefa">Provocar<small>${at('labia')}</small></button>`:''}`:''}`,passou:`<button class="bt" data-f="some">Sumir dado<small>${at('jeito')}</small></button><button class="bt" data-f="larga">Aceitar</button>`,dele:'',rodada:'<button class="bt" data-f="outra">Outra rodada</button>',fim:'<button class="bt" data-f="fim">Fechar mesa</button>'}[g.fase];
   return lado('jan',g.eu,g.p[0],g.fase==='vez'||g.fase==='passou',g.ganhou===1?'riso':g.fase==='passou'?'susto':'')+lado('velho',g.ele,g.p[1],g.fase==='dele',g.ganhou===0?'':g.ganhou?'susto':'')+`<section class="papel pe"><p>${v?`<b>Dado ${v.n}${v.s?` + ${v.s} de ${ATR[v.a].n} = ${v.n+v.s}`:''}, precisava de 4.</b> `:''}${m.fim||g.diz}</p><div class="bts">${B}</div></section>`},
  i(j,m,id){m.ap=id},n(j,m,id){m.nota=ITENS[id].d},
  f(j,m,k,de){if(k==='joga'){m.g=dezMares(j,m.ap);j.som('passo',.8);return}if(k==='fim')return 0;const g=m.g,a=g.fase;({rola:g.rola,para:()=>g.para(),blefa:()=>g.para(1),some:g.some,larga:g.larga,outra:()=>{g.outra();g.ganhou=undefined}})[k]?.();j.som(k==='rola'?'bate':'passo',.6);this.segue(j,m,de)},
  // a vez dele anda sozinha, um dado de cada vez
  segue(j,m,de){const g=m.g;if(g.fase==='fim'&&!m.fim)this.paga(j,m);if(g.fase==='dele')m.w=setTimeout(()=>{if(!m.vivo)return;g.ele1();j.som('bate',.5);this.segue(j,m,de);de()},m.pressa??780)},
  paga(j,m){const g=m.g,F=j.fi,n=j.viu.velhoN||0,pr=premio(j);if(g.p[0]>1){j.ganha('corpo',3);if(pr){j.pega(pr);j.viu.velhoN=n+1}m.fim=`<b>${g.diz}</b> `+(pr?`${ITENS[pr].n}: na mochila.`:'“Ganhou de mim e da minha paciência.”');j.som('moeda',.8)}else{const b=F.bolsa.find(b=>b.id===g.aposta);if(b&&--b.q<1)F.bolsa.splice(F.bolsa.indexOf(b),1);m.fim=`<b>${g.diz}</b> `+(b?`Ele comeu a aposta: ${ITENS[b.id].n.toLowerCase()}.`:'A pia de canecas te espera.')}j.guarda()}},
 banca:{t:'Banca da Dalva',html(j,m){const F=j.fi,B=F.bolsa.filter(b=>VALE[b.id]),V=Object.keys(PRECO);if(m.l==='v'&&!B.some(b=>b.id===m.s))m.s=0;if(!m.s){m.nota??='Toca num item dela para comprar, ou num teu para vender.';m.l=B.length?'v':'c';m.s=B.length?B[0].id:V[0]}const I=ITENS[m.s],c=m.l==='c',p=c?j.preco(m.s):VALE[m.s],tem=c&&I.veste&&j.temItem(m.s),pode=c?!tem&&(F.conchas||0)>=p:1;
   return`<section class="quadro lado2">${cara('dalva')}<h2>Ela vende</h2><div class="fila">${V.filter(id=>!(ITENS[id].veste&&j.temItem(id))||id===m.s&&c).map(id=>cel(id,1,c&&m.s===id,'c',j.preco(id))).join('')}</div></section><section class="quadro lado2">${cara('jan')}<h2>Tu vende</h2><div class="fila">${B.slice(0,5).map(b=>cel(b.id,b.q,!c&&m.s===b.id,'v',VALE[b.id])).join('')||'<p>Nada que ela queira.</p>'}</div></section>
   <section class="papel pe"><p><b>${I.n}.</b> ${m.nota||I.d}</p><span class="custa">${tem?'Já é teu':itf(14)+p}</span><button class="bt" data-f="ok" ${pode?'':'disabled'}>${c?'Comprar':'Vender'}</button></section>`},
  c(j,m,id){m.s=id;m.l='c';m.nota=0},v(j,m,id){m.s=id;m.l='v';m.nota=0},f(j,m){const c=m.l==='c';if(c?j.compra(m.s):j.vende(m.s))m.nota=c?'Na mochila. “Volta sempre, magrela.”':0;else m.nota='Não coube na mochila.'}},
 mestre:{t:'Seu Nonato ensina',html(j,m){const F=j.fi,G=F.golpes||[],e=ENSINO[m.e??=0],sabe=n=>j.sei().some(c=>c.n===n),tem=sabe(e.n),custo=G.length?SEGUNDA:0,b2=F.base2||0,C=COMBOS.find(c=>c.n===e.n);m.ve??=C.g;
   return`<section class="quadro cartas">${ENSINO.map((g,i)=>{const c=COMBOS.find(c=>c.n===g.n);return`<button class="carta ${m.e===i&&!m.b?'on':''}" data-e="${i}"><b>${g.n}</b><span>${[...c.s].map(k=>`<i class="t ${k}"></i>`).join('')}</span><small>${sabe(g.n)?'Já sabe':G.length?itf(14)+SEGUNDA:'De graça'}</small></button>`}).join('')}</section>
   <section class="palco"><canvas class="mostra"></canvas><div class="nome">${m.b?BASE2.find(b=>b[0]===b2)[1]:e.n}</div></section>
   <section class="quadro cartas"><h2>Teu 2º soco</h2>${BASE2.map(([k,n,d])=>`<button class="carta fina ${b2===k?'on':''}" data-b="${k}"><b>${n}</b><small>${d}</small></button>`).join('')}</section>
   <section class="papel pe">${cara('nonato')}<p>${m.nota||(m.b?'O segundo soco é gosto. Troca quando quiser.':`<b>${tem?'Esse tu já sabe.':G.length?'Este custa 5 conchas.':'O primeiro é presente. Escolhe um.'}</b> ${e.d}`)}</p>${tem||m.b?'<button class="bt" data-f="treina">Treinar já</button>':`<button class="bt" data-f="ok" ${(F.conchas||0)>=custo?'':'disabled'}>Aprender${custo?`<small>${custo} conchas</small>`:''}</button>`}</section>`},
  e(j,m,k){m.e=+k;m.b=0;m.nota=0;m.ve=COMBOS.find(c=>c.n===ENSINO[k].n).g},b(j,m,k){const v=k==='0'?0:k;j.fi.base2=v;m.b=1;m.nota=0;m.ve=v?['s1',v]:['s1','s2','s1','cotov'];j.guarda()},
  f(j,m,k){if(k==='treina'){setTimeout(()=>{j.armaT='mao';j.treinar()});return 0}if(j.aprende(ENSINO[m.e].n))m.nota='<b>Aprendeu!</b> Está na lista de Golpes. Quer testar?'}}};
// ---------- moldura dos painéis: desenha, liga os botões e anima os rostos
const ligarPainel=(jogo,abre)=>{const f=document.getElementById('folha');let T,m,r=0;
 const som=(c,t)=>{const j0=jogo.t;jogo.t=t;return()=>jogo.t=j0};
 const vive=()=>{if(!m?.vivo)return;if(f.hidden){fecha();return}const d=Math.min(2,devicePixelRatio||1),t=performance.now()/1000;
  for(const c of f.querySelectorAll('canvas')){const q=c.getBoundingClientRect(),W=q.width*d|0,H=q.height*d|0;if(!W)continue;if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,q.width,q.height);
   if(c.className==='cara'){const s=q.width,volta=som(c,t);jogo.rosto(x,c.dataset.n,s/2,s/2,s*.46,0,c.dataset.c==='susto');volta()}
   else{const h=m.h||(m.h={vx:0,vy:0,y:0,lado:1,arma:'mao',cobN:0,idade:9,est:'parado',t:0,ks:{}}),dt=Math.min(.04,t-(m.t0??t));m.t0=t;const L=[...m.ve,'fim'];if(m.veA!==m.ve){m.veA=m.ve;m.i=-1;h.est='parado';h.t=9}
    h.t+=dt*.8;const dur=h.est==='parado'?.7:GOLPES[h.est].dur;if(h.t>dur){m.i=(m.i+1)%L.length;h.est=L[m.i]==='fim'?'parado':L[m.i];h.t=0;if(h.est!=='parado')h.id=(h.id||0)+1}
    const p={...mola(h,poseDe(h,1),dt,46),semLuva:!jogo.tem.has('luvas'),temEspada:jogo.tem.has('Q')},k=q.height*.8/1190;x.fillStyle='#17110f66';x.beginPath();x.ellipse(q.width*.45,q.height-8,q.height*.2,6,0,0,7);x.fill();x.translate(q.width*.45,q.height-7);x.scale(k,k);KIT.usar(x,0);KIT.heroi(p,h.ks,dt,0)}}
  r=requestAnimationFrame(vive)};
 const fecha=()=>{if(m){m.vivo=0;clearTimeout(m.w)}cancelAnimationFrame(r);m=null;f.style.background=''};
 const pinta=()=>{if(!m?.vivo)return;f.className='pausa mesa '+T.k;f.innerHTML=`<header><nav><button class="on" tabindex="-1">${T.t}</button></nav><div class="topoD">${concha(jogo.fi.conchas)}<button class="volta bt">Voltar</button></div></header>`+T.html(jogo,m);
  f.querySelector('.volta').onclick=()=>{fecha();abre(0)};for(const k of'incvefb')if(T[k])for(const e of f.querySelectorAll(`section [data-${k}]`))e.onclick=()=>{if(T[k](jogo,m,e.dataset[k],pinta)===0){fecha();abre(0)}else pinta()}};
 // sair no meio da partida com aposta na mesa: perde a aposta, para não virar jeito de escapar
 jogo.painel=t=>{jogo.painel.pinta=pinta;fecha();T=t;T.k=Object.keys(TELAS).find(k=>TELAS[k]===t);m={vivo:1};jogo.lendo=1;f.hidden=false;pinta();vive();return m}};
