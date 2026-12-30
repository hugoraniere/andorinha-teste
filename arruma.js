// Menu "Botões": no celular ela arrasta cada botão (e a fileira de habilidades) para onde quiser; dá para esconder a fileira.
// A posição é guardada em pontos a partir do canto de baixo à direita, então vale em qualquer largura de tela.
{const CHAVE='rpg-botoes',le=()=>{try{return JSON.parse(localStorage.getItem(CHAVE))||{}}catch{return{}}},M=le(),salva=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(M))}catch{}},$=i=>document.getElementById(i),IDS=['J','E','K','P','L','R','barra'];
 const aplica=()=>{const pc=document.body.classList.contains('pc');document.body.classList.toggle('sem-hab',!!M.semHab);for(const i of IDS){const el=$(i);if(!el)continue;const p=!pc&&M[i];for(const[v,n]of[['--r',0],['--b',1]])p?el.style.setProperty(v,p[n]+'px'):el.style.removeProperty(v);el.classList.toggle('movido',!!p)}};
 const painel=document.createElement('div');painel.id='arruma';painel.hidden=true;painel.innerHTML='<p>Arrasta os botões para onde quiser</p><button data-a="hab"></button><button data-a="padrao">Voltar ao padrão</button><button data-a="pronto">Pronto</button>';document.body.append(painel);
 const rotulo=()=>painel.querySelector('[data-a=hab]').textContent=M.semHab?'Mostrar habilidades':'Ocultar habilidades';
 let pega=null;
 window.arrumar=()=>{if(document.body.classList.contains('pc'))painel.querySelector('p').textContent='No computador os botões ficam fixos';rotulo();painel.hidden=false;document.body.classList.add('arruma');jogo.lendo=1};
 painel.onclick=e=>{const a=e.target.dataset?.a;if(a==='hab')M.semHab=!M.semHab;else if(a==='padrao'){for(const i of IDS)delete M[i];delete M.semHab}else if(a==='pronto'){painel.hidden=true;document.body.classList.remove('arruma');jogo.lendo=0}else return;salva();aplica();rotulo()};
 const para=e=>{if(!document.body.classList.contains('arruma')||painel.contains(e.target))return;e.preventDefault();e.stopImmediatePropagation();
  if(e.type==='pointerdown'&&!document.body.classList.contains('pc')){const el=IDS.map($).find(el=>el&&el.contains(e.target));if(el){const r=el.getBoundingClientRect();pega={el,dx:e.clientX-r.left,dy:e.clientY-r.top,w:r.width,h:r.height}}}
  else if(e.type==='pointermove'&&pega){const G=8,lim=(v,a,b)=>Math.max(a,Math.min(b,v)),r=Math.round(lim(innerWidth-(e.clientX-pega.dx)-pega.w,4,innerWidth-pega.w-4)/G)*G,b=Math.round(lim(innerHeight-(e.clientY-pega.dy)-pega.h,4,innerHeight-pega.h-4)/G)*G;M[pega.el.id]=[r,b];aplica()}
  else if(e.type==='pointerup'||e.type==='pointercancel'){if(pega)salva();pega=null}};
 for(const t of['pointerdown','pointermove','pointerup','pointercancel','click'])addEventListener(t,para,true);
 addEventListener('resize',aplica);addEventListener('pointerdown',()=>setTimeout(aplica));setTimeout(aplica,300);aplica()}
