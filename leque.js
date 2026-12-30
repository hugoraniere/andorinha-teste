// Duas bolinhas na faixa do chão: Fruta e Poderes (técnicas e Brio). Toque abre as habilidades para o lado, com o tempo mais lento; toca numa e fecha.
const ligarLeque=(jogo,poe,som)=>{const $=i=>document.getElementById(i),fig=k=>`<i class="ic" style="background-position:${ICONE[k]%5*25}% ${(ICONE[k]/5|0)*100}%"></i>`,img=u=>`<i class="ic" style="background:url(${u}) 50%/${/tec-/.test(u)?'104%':'86%'} no-repeat"></i>`,rec=k=>Math.max(0,(jogo.rec?.[k]||0)-jogo.t);
 // cada lista é uma fileira; a segunda fica acima da primeira
 const B={M:()=>[(FRUTAS[jogo.fruta]?.p||[]).map((k,i)=>({k,n:PODER[k].n,h:img(FRARTE.poder(k)),c:k==='virar'&&jogo.h.forma?0:jogo.custoFr(k),v:jogo.h.fol,x:k==='virar'&&jogo.h.forma?0:rec(k),usa:()=>{jogo.qualFr=i;poe({},'M')}}))],
  T:()=>[Object.keys(TEC).map((k,i)=>({k,i})).filter(q=>jogo.sabeTec(q.k)).map(({k,i})=>({k,n:TEC[k].n,h:img(TECICO(k)),c:TEC[k].c,v:jogo.h.mare,x:rec(k),usa:()=>{jogo.qualT=i;poe({},'T')}})),
   [['U','braco','Braço preto',CUSTO.cobreLiga,jogo.h.cob],['I','visao','Visão',CUSTO.prumo,jogo.prumo>0],['O','rei','Rei',CUSTO.calmaria,0]].filter(q=>jogo.tem.has(q[0])).map(([k,i,n,c,l])=>({k,n,h:fig(i),c:l?0:c,v:jogo.h.fol,x:0,l,usa:()=>poe({},k)}))]};
 const base=document.createElement('div');base.id='leque';base.hidden=true;document.body.append(base);let ab=null;
 const fecha=()=>{if(!ab)return;$(ab).classList.remove('on');base.hidden=true;jogo.calmo=0;ab=null};
 const abre=b=>{const L=B[b]().filter(f=>f.length);if(!L.length)return;ab=b;jogo.calmo=.22;base.hidden=false;$(b).classList.add('on');
  const x0=Math.min(...['M','T'].map(i=>$(i).getBoundingClientRect()).filter(r=>r.width).map(r=>r.x));base.innerHTML='';
  L.forEach((f,j)=>f.forEach((o,i)=>{const p=document.createElement('div');p.className='pet'+(o.v<o.c||o.x>0?' sem':'');p.dataset.k=o.k;p.dataset.n=base.children.length+1;const z=+document.body.style.getPropertyValue('--z')||1;p.style.left=(x0-(46+(f.length-1-i)*72)*z)/z+'px';p.style.top=(innerHeight-(44+j*76)*z)/z+'px';
   p.innerHTML=`${o.h}<b>${o.l?'ligado':o.c}</b><span>${o.n}</span>${o.x>0?`<em>${Math.ceil(o.x)}</em>`:''}`;p.onpointerdown=e=>{e.preventDefault();som();fecha();o.usa()};base.append(p)}))};
 for(const b in B)$(b).onpointerdown=e=>{e.preventDefault();som();const era=ab;fecha();if(era!==b)abre(b)};
 // tocar em qualquer outra coisa fecha
 addEventListener('keydown',e=>{if(e.repeat||jogo.lendo||jogo.paz)return;if(pc())return;const k=e.key.toLowerCase(),b=k==='m'?'M':k==='t'?'T':0;
  if(b){const era=ab;fecha();if(era!==b&&!$(b).classList.contains('falta')){som();abre(b)}}else if(ab&&+k)base.children[k-1]?.onpointerdown(e);else if(k==='escape')fecha()});
 addEventListener('pointerdown',e=>{if(ab&&!e.target.closest('#leque,#M,#T'))fecha()},true);addEventListener('blur',fecha);
 const barra=document.createElement('div');barra.id='barra';document.body.append(barra);let lista=[],sinal='';const pc=()=>document.body.classList.contains('pc');
 const pinta=()=>{const G=[['Fruta',B.M()[0]],['Poderes',B.T().flat()]].filter(g=>g[1].length),s=JSON.stringify(G.map(([,L])=>L.map(o=>[o.k,o.c,o.v<o.c,Math.ceil(o.x),o.l])));if(s===sinal)return;sinal=s;lista=G.flatMap(g=>g[1]);barra.innerHTML='';let n=0;
  for(const[t,L]of G){const g=document.createElement('div');g.className='grupo';g.innerHTML=`<i>${t}</i>`;for(const o of L){const p=document.createElement('div'),i=n++;p.className='vaga'+(o.v<o.c||o.x>0?' sem':'')+(o.l?' liga':'');p.dataset.k=o.k;p.innerHTML=`${o.h}<kbd>${i+1}</kbd><b>${o.l?'ligado':o.c}</b><span>${o.n}</span>${o.x>0?`<em>${Math.ceil(o.x)}</em>`:''}`;p.onpointerdown=e=>{e.preventDefault();som();lista[i].usa()};g.append(p)}barra.append(g)}};
 addEventListener('keydown',e=>{if(pc()&&!e.repeat&&!jogo.lendo&&!jogo.paz&&+e.key)lista[e.key-1]?.usa()});
 let vez=0;return()=>{if(ab&&(jogo.lendo||jogo.paz))fecha();if(vez++%12)return;if(pc())pinta();
  const F=jogo.fruta,f=$('M'),t=$('T'),P=B.T().flat();f.classList.toggle('falta',!F);t.classList.toggle('falta',!P.length);
  if(F&&f.dataset.s!==F){f.dataset.s=F;f.innerHTML=img(FRARTE.ico(F))+'<span>Fruta</span>';f.setAttribute('aria-label','Habilidades da fruta')}
  if(!t.dataset.s){t.dataset.s=1;t.innerHTML=fig('braco')+'<span>Poderes</span>';t.setAttribute('aria-label','Poderes dela')}
  const l=P.some(o=>o.l);if(t.l!==l){t.l=l;t.classList.toggle('liga',!!l)}}};
