// Caminhada: mapa grande montado por blocos sorteados, em camadas com paralaxe. Nenhuma imagem é de um lugar só.
// Vale em ?caminho. Em paz a câmera abre e os botões de luta somem; quando o bicho aparece, vira combate.
// Peça: altura em unidades do mundo (a personagem tem 76). Lugar novo = uma linha em LUGAR com as peças que já existem.
const ALTO={palmeira:215,palmito:150,coqueiros:230,arvore:222,seca:170,mangue:228,pedras:46,pedra:56,capim:46,flores:44,samambaia:46,tronco:42,casco:108,placa:70,casaRosa:186,casaAzul:190,taverna:258,barraca:128,barco:60,caixas:66,portal:168,peixeira:80,velho:78,crianca:57};
const LUGAR={
 praia:{chao:0,mata:0,grande:['palmeira','palmeira','coqueiros','palmito'],passo:[230,430],miudo:['pedras','capim','capim','flores','barco','caixas'],passoM:[110,240],fundo:['palmeira','coqueiros','palmito'],passoF:[150,330],frente:['capim','samambaia'],passoT:[330,620]},
 vila:{chao:1,mata:0,grande:0,miudo:['flores','capim','caixas','flores'],passoM:[170,300],fundo:['palmeira','coqueiros','palmito','arvore'],passoF:[120,240],frente:['flores','capim'],passoT:[420,760]},
 mata:{chao:2,mata:1,grande:['mangue','arvore','arvore','mangue','seca','palmito'],passo:[150,290],miudo:['samambaia','samambaia','pedra','tronco','flores','casco','capim'],passoM:[80,190],fundo:['arvore','mangue','arvore'],passoF:[90,190],frente:['samambaia','samambaia','capim'],passoT:[240,460]},
 clareira:{chao:2,mata:1,grande:['mangue','arvore'],passo:[190,300],miudo:['samambaia','capim','flores'],passoM:[120,240],fundo:['arvore','mangue','seca'],passoF:[90,170],frente:['samambaia','capim'],passoT:[380,620]}};
const VILAS=['Vila da Maré Mansa','Porto do Caju','Vila Corda Velha','Porto Lua Cheia'];
const FALAS=[['Peixe fresco! Pescado agora!','Cuidado na mata. Tem barril que anda.','Olha o meu barco!'],['Leva um peixe para a viagem!','Ontem ouvi garras no mangue.','Quando eu crescer vou navegar!'],['A maré trouxe coisa estranha.','Eu já fui longe. Tu vai mais.','Tu lutou com o caranguejão?']];
const PL={fundo:.62,frente:1.32}; // paralaxe: 1 = anda junto do chão; menos = longe; mais = perto do olho
// roteiro de blocos: praia, vila, mata, e de novo, com tamanhos sorteados. Mesma semente, mesmo mapa
const fazMapa=(semente,curto,ordem)=>{const r=sorteio(semente),R=[],P={perto:[],fundo:[],frente:[],gente:[]},E=[],de=(a,b)=>a+(b-a)*r(),um=l=>l[r()*l.length|0];let X=0,nv=0,nm=0;
 const lista=ordem||(curto?[['praia',760],['vila',1040],['mata',2300]]:Array.from({length:4},()=>[['praia',de(1200,1900)],['vila',de(1250,1600)],['mata',de(2200,3400)]]).flat());
 for(const[tipo,larg]of lista){const g={tipo,x0:X,x1:X+larg,...LUGAR[tipo]};if(tipo==='vila')g.nome=VILAS[nv%VILAS.length];R.push(g);
  // casas em fila com distância pela largura; o resto é sorteado
  if(tipo==='vila'){let u=X+90;const casas=['casaRosa','barraca','casaAzul','taverna','casaRosa','barraca'],n=curto?4:Math.min(6,(larg-260)/205|0);P.perto.push({n:'portal',x:X+20});const pos=[];for(let i=0;i<n;i++){const c=casas[(i+nv*2)%6],w=c==='barraca'?200:215;u+=w/2;P.perto.push({n:c,x:u,vira:c!=='taverna'&&r()<.4});pos.push(u);u+=w/2+de(4,30)}P.perto.push({n:'portal',x:X+larg-20});g.casas=pos;
   ['peixeira','velho','crianca'].forEach((q,i)=>P.gente.push({n:q,x:(pos[Math.min(n-1,i+(i>1?1:0))]||u)+[62,-70,30][i],fala:FALAS[nv%FALAS.length][i],s:i*1.7+nv}));nv++}
  for(const[ps,l,passo,p,m]of[['perto',g.grande,g.passo,1,90],['perto',g.miudo,g.passoM,1,40],['fundo',g.fundo,g.passoF,PL.fundo,0],['frente',g.frente,g.passoT,PL.frente,60]]){if(!l)continue;let u=g.x0*p+m+de(0,passo[0]),a=[];const raro={casco:0,barco:0,tronco:0,flores:0};while(u<g.x1*p-m){
   // não repete as duas últimas; peça marcante só volta depois de uma tela e meia
   const pode=l.filter(q=>!a.includes(q)&&!(raro[q]&&u-raro[q]<900)),n=um(pode.length?pode:l.filter(q=>!(q in raro)));a=[n,a[0]];if(n in raro)raro[n]=u;P[ps].push({n,x:u,k:de(.86,1.12),vira:r()<.5});u+=de(...passo)}}
  if(tipo==='mata'){P.perto.push({n:'placa',x:X+70});const q=curto?2:2+(r()*2|0);for(let i=0;i<q;i++)E.push({x:X+larg*(curto?[.25,.7][i]:(i+.6)/(q+.2)),ondas:curto?[[[1,0],[2,0]],[[1,1]]][i]:[[Math.min(3,1+nm),0],[1+(nm>1?1:0),nm+i>0?1:0]]});nm++}
  X+=larg}
 for(const k in P)P[k].sort((a,b)=>(ALTO[b.n]>120)-(ALTO[a.n]>120)||a.x-b.x);return{R,P,E,larg:X}};
// O que ela ganha, uma coisa por luta vencida. Começa sem nada: mão nua, dois socos, chute, pulo e esquiva.
// Texto = combo de COMBOS; lista = [tecla ou peça, nome, para que serve, ícone]
const LICOES=['Três tempos',['luvas','Luvas de couro','Todo soco bate mais forte','soco'],['L','Defesa','Segura o botão para aparar a pancada','defende'],'Dois punhos',['Q','Espada','Alcança mais longe','corte'],'Rodada',['U','Braço preto','Bate mais forte e gasta fôlego','braco'],'Gancho de anzol',['I','Visão','Mostra o golpe antes de ele sair','visao'],'Calcanhar no convés',['O','Rei','Derruba os fracos em volta','rei'],'Maré cheia'];
const VIVO=!Q.has('filme')&&!Q.has('foto'),GUARDA=Q.has('fase')?'piratas-fase1':'piratas-caminho',le=()=>{try{return VIVO&&JSON.parse(localStorage.getItem(GUARDA))||{}}catch{return{}}};
const tingido=(i,cor,a)=>{const c=silhueta(i,cor),x=c.getContext('2d');if(a<1){const d=document.createElement('canvas');d.width=i.width;d.height=i.height;const y=d.getContext('2d');y.drawImage(i,0,0);y.globalAlpha=a;y.globalCompositeOperation='source-atop';y.drawImage(c,0,0);return d}return c};
const carregaCaminho=async im=>{const n=['longe-mar','longe-mata','meio','chao','natureza','vila','bicho'],[is,q,b]=await Promise.all([Promise.all(n.map(k=>im(`arte/${k}.webp`))),fetch('arte/caminho.json').then(r=>r.json()),fetch('arte/bicho.json').then(r=>r.json())]);
 const A=ARTE.cam={q,peca:{},bq:b};n.forEach((k,i)=>A[k]=is[i]);for(const f of['natureza','vila'])for(const k in q[f])A.peca[k]=[f,...q[f][k]];
 A.palido=tingido(A.natureza,'#dcebd8',.34);A.escuro=tingido(A.natureza,'#14241f',.82);
 if(Q.has('fase'))await carregaFase(im);
 A.bichos={n:A.bicho,p:silhueta(A.bicho,TINTAM),b:tingido(A.bicho,'#ffffff',.38),noite:tingido(A.bicho,'#1b2140',.42),carta:tingido(A.bicho,'#e9d9ac',.62),longe:tingido(A.bicho,'#4a1714',.45),fila:tingido(A.bicho,'#33403a',.38)}};
class Caminho extends Combate{
 ensina(){const l=LICOES[this.licao];if(l){this.aplica(this.licao+1);const c=COMBOS.find(c=>c.n===l);this.aula={c:c||{n:l[1],s:'',f:l[2],i:ICONE[l[3]]},t:this.t};this.som('visao',.7);this.guarda()}}
 // n = quantas lutas já ensinaram algo
 aplica(n){this.licao=n;const L=LICOES.slice(0,n);this.sabe=new Set([...COMBOS.filter(c=>!c.de).map(c=>c.n),...L.filter(l=>typeof l==='string')]);this.tem=new Set(L.filter(l=>typeof l!=='string').map(l=>l[0]))}
 guarda(){if(VIVO)try{localStorage.setItem(GUARDA,JSON.stringify({licao:this.licao,semente:this.semente,salvo:this.salvo,...this.extra?.()}))}catch{}}
 recomeca(){try{localStorage.removeItem(GUARDA)}catch{}this.mapa=this.salvo=this.semente=this.licao=undefined;this.zerar()}
 zerar(){if(this.licao===undefined){const g=le();this.semente=g.semente||+(Q.get('mapa')||7);this.salvo=g.salvo;this.aplica(Math.min(LICOES.length,+(Q.get('licao')??g.licao??0)))}this.mapa??=fazMapa(this.semente,filme||Q.has('curto'));super.zerar();this.aula=null;MUNDO=this.mapa.larg;BORDA[0]=10;BORDA[1]=MUNDO-10;this.semOndas=1;this.luta=null;this.paz=1;this.pazN=1;this.lugar=null;this.placaL=null;this.alerta=-9;this.h.x=this.salvo||150;for(const e of this.mapa.E)if(e.x>this.h.x)e.feito=0;this.modoTela()}
 modoTela(){if(!filme)document.body.classList.toggle('paz',!!this.paz)}
 regiao(x){return this.mapa.R.find(r=>x<r.x1)||this.mapa.R.at(-1)}
 passo(){super.passo();const h=this.h;this.pazN+=lim((this.paz?1:0)-this.pazN,-DT*2.4,DT*1.1);
  const r=this.regiao(h.x);if(r!==this.lugar){this.lugar=r;if(r.nome){this.placaL={n:r.nome,t:this.t};this.salvo=r.x0+120;this.guarda()}}
  if(this.paz&&r.nome&&h.vida>0)h.vida=Math.min(h.max,h.vida+DT*1.5);
  {let m=null,k=96;for(const p of this.mapa.P.gente){const d=Math.abs(p.x-h.x);if(d<k){k=d;m=p}if(d<260&&d>26){const l=h.x>p.x?-1:1;if(l!==(p.lado||1)&&p.al==null&&!p.anda&&!p.fixo&&!p.atras){p.lado=l;p.gt=this.t}}}for(const p of this.mapa.P.gente)p.f=lim((p.f||0)+(p===m&&this.paz?DT*5:-DT*7),0,1)}
  // fim do mapa: outra praia, outro mapa
  if(this.paz&&h.x>MUNDO-60&&!this.sai)this.sai=this.t;if(this.sai&&this.t-this.sai>.7){this.sai=0;this.salvo=150;if(!filme){this.semente++;this.mapa=fazMapa(this.semente,Q.has('curto'));this.guarda()}const v=h.vida,a=h.arma;this.zerar();Object.assign(this.h,{vida:v,arma:a});this.entra=this.t}
  if(h.vida<=0)return;const L=this.luta;
  if(!L){const e=this.mapa.E.find(e=>!e.feito&&Math.abs(h.x-e.x)<30);if(e){e.feito=1;this.paz=0;this.luta={e,i:-1,t:this.t+.55};this.alerta=this.t;BORDA[0]=lim(e.x-235,10,MUNDO);BORDA[1]=lim(e.x+235,0,MUNDO-10);this.som('quebra',.35);this.tremor=3;this.modoTela()}return}
  if(L.fim){if(this.t>L.fim){this.luta=null;this.paz=1;h.cob=0;if(!L.e.calado)this.ensina();this.venceu?.(L.e);BORDA[0]=10;BORDA[1]=MUNDO-10;h.vida=Math.min(h.max,h.vida+2);this.modoTela()}return}
  if(this.gente.some(m=>m.vida>0)){L.t=this.t+.7;return}if(this.t<L.t)return;
  const o=L.e.ondas[++L.i];if(!o){L.fim=this.t+.7;this.diz('Caminho livre');if(['parado','freia'].includes(h.est))h.vai('vence');return}
  if(L.e.casca)this.chamaCasca();if(L.e.mi)o.forEach((k,i)=>this.miudo(k,i));let n=0;const cria=f=>{const s=(n+(h.lado>0?0:1))%2?-1:1;this.bicho(lim(h.x+s*(118+(n>>1)*52),BORDA[0]+20,BORDA[1]-20),f,n++)};for(let i=0;i<o[0];i++)cria(0);for(let i=0;i<o[1];i++)cria(1)}
 bicho(x,f,n){const m=this.marujo(x,'sabre',0);Object.assign(m,{bicho:1,y:-215-n*26,cai:1,vy:120,vida:5,max:5,pausa:.9+n*.75});if(f){m.forte=1;m.vida=m.max=14;m.esc=1.34}}
 heroi(h,o,dt){if(this.tem){o={...o};for(const k of'LQUIO')if(!this.tem.has(k))o[k]=0}super.heroi(h,o,dt);if(this.h===h&&this.paz&&h.est==='corre'){const v=165;if(Math.abs(h.vx)>v)h.vx=Math.sign(h.vx)*v}}
 mandaMarujo(m,dt){if(m.cai){m.t+=dt;m.vy+=900*dt;m.y+=m.vy*dt;if(m.y>=0){m.y=0;m.vy=0;m.cai=0;m.amassa=.5;m.baque=this.t;this.poeira(m.x-14,9,1.4);this.poeira(m.x+14,9,1.4);this.som('batida',.55);this.tremor=Math.max(this.tremor,m.forte?7:4)}m.anima(dt);return}super.mandaMarujo(m,dt)}
 // ---------- câmera: em paz mostra o lugar; na luta chega perto
 mira(al){const u=this.pazN,k=u*u*(3-2*u);if(k>0){al.H=mix(al.H,276,k);if(this.paz)al.x=this.h.x+this.h.lado*46}if(!this.paz)al.H=lim(al.H,158,205)}
 // repete a imagem de lado, uma vez normal e outra espelhada: a emenda some sempre
 repete(x,im,sy,sh,w,y,h,desl,W,reto){for(let k=Math.floor(desl/w);k*w-desl<W;k++){const X=k*w-desl;if(k&1&&!reto){x.save();x.translate(X+w,0);x.scale(-1,1);x.drawImage(im,0,sy,im.width,sh,0,y,w+.6,h);x.restore()}else x.drawImage(im,0,sy,im.width,sh,X,y,w+.6,h)}}
 pesoMata(c){let w=0;for(const r of this.mapa.R)if(r.mata)w=Math.max(w,lim((c-r.x0+190)/380,0,1)*lim((r.x1+190-c)/380,0,1));return w*w*(3-2*w)}
 pecas(x,l,folha,a,b,X0,yb,esc=1){const A=ARTE.cam;for(const p of l){const[f,sx,sy,sw,sh]=A.peca[p.n],h=ALTO[p.n]*(p.k||1)*esc,w=h*sw/sh;if(p.x+w/2<a||p.x-w/2>b)continue;const arv=h>140*esc&&f==='natureza',v=arv?Math.sin(this.t*1.1+p.x*.013)*.011:0;x.save();x.translate(p.x-X0,yb);x.transform(p.vira?-1:1,0,v,1,0,0);x.drawImage(folha||A[f],sx,sy,sw,sh,-w/2,-h,w,h);x.restore()}}
 // faixa de chão entre a e b, presa no mundo; a segunda chega aos poucos por cima da primeira
 faixa(x,q,a,b){const A=ARTE.cam,[sy,sh]=A.q.chao[q],T=840,k=A.chao.width/T,h=sh/k;for(let i=Math.floor(a/T);i*T<b;i++){const u=Math.max(a,i*T)-i*T,v=Math.min(b,i*T+T)-i*T;if(v<=u)continue;x.save();if(i&1){x.translate(i*T+T,0);x.scale(-1,1);x.drawImage(A.chao,(T-v)*k,sy,(v-u)*k,sh,T-v-.2,CHAO-35,v-u+.4,h)}else{x.translate(i*T,0);x.drawImage(A.chao,u*k,sy,(v-u)*k,sh,u-.2,CHAO-35,v-u+.4,h)}x.restore()}}
 cenario(x,X0,Y0,e,W,H){const A=ARTE.cam,cx=X0+W/e/2,g=(CHAO-Y0)*e,z=(e*276/H)**.35,m=this.pesoMata(cx);x.setTransform(1,0,0,1,0,0);
  // o fundo distante quase não anda: fica guardado pronto e só é refeito quando muda um ponto na tela
  const chave=[W,H,Math.round(cx*H/276*.045),m>0&&Math.round(cx*H/276*.06),Math.round(g),Math.round(z*500),Math.round(m*60)].join();
  if(chave!==this.fundoChave){this.fundoChave=chave;const c=this.fundoPronto||=document.createElement('canvas');if(c.width!==W||c.height!==H){c.width=W;c.height=H}const y=c.getContext('2d');y.clearRect(0,0,W,H);y.imageSmoothingQuality='medium';
   const longe=(im,hz,p,al)=>{const h=H*1.04*z,w=h*im.width/im.height;y.globalAlpha=al;this.repete(y,im,0,im.height,w,g-H*.29*z-h*hz,h,cx*H/276*p+w*.3,W,1);y.globalAlpha=1};
   if(m<1)longe(A['longe-mar'],.667,.045,1);if(m>0)longe(A['longe-mata'],.542,.06,m)}
  x.drawImage(this.fundoPronto,0,0);
  // sobra embaixo da imagem do mar, se a câmera sobe no pulo
  const meio=(i,alt,p,al)=>{const[sy,sh]=A.q.meio[i],f=e*mix(1,276*e/H,-.35),h=alt*f,w=h*A.meio.width/sh;x.globalAlpha=al;this.repete(x,A.meio,sy,sh,w,g-13*e-h,h,cx*f*p+w*.2,W);x.globalAlpha=1};
  if(m<1)meio(0,112,.32,1-m);if(m>0)meio(1,212,.36,m);
  // árvores do fundo: as mesmas peças, menores e mais claras, andando menos que o chão
  const ef=e*.74;x.setTransform(ef,0,0,ef,W/2,g-17*e);const P=PL.fundo,c=cx*P;this.pecas(x,this.mapa.P.fundo,A.palido,c-W/ef/2,c+W/ef/2,c,0);
  x.setTransform(e,0,0,e,-X0*e,-Y0*e);const a=X0-2,b=X0+W/e+2,R=this.mapa.R;
  R.forEach((r,i)=>{const p=Math.max(a,r.x0),q=Math.min(b,r.x1+(i<R.length-1?90:400));if(q>p)this.faixa(x,r.chao,i?Math.max(p,r.x0+90):Math.min(p,a),q);if(i&&r.x0-90<b&&r.x0+90>a)for(let k=0;k<36;k++){const u=r.x0-90+k*5;if(u+5<a||u>b)continue;x.globalAlpha=(k+.5)/36;this.faixa(x,r.chao,u,u+4.6);x.globalAlpha=1}});
  this.pecas(x,this.mapa.P.perto,0,a,b,0,CHAO-15);
  // na luta o fundo clareia um pouco: quem briga fica na frente
  if(this.pazN<1){const v=.3*(1-this.pazN),g=x.createLinearGradient(0,CHAO-75,0,CHAO-14);g.addColorStop(0,`rgba(226,236,214,${v})`);g.addColorStop(1,'rgba(226,236,214,0)');x.fillStyle=g;x.fillRect(a-9,Y0-9,W/e+22,CHAO-5-Y0)}this.moradores(x,a,b)}
 moradores(x,a,b){const A=ARTE.cam,h=this.h;for(const p of this.mapa.P.gente){if(p.x<a-60||p.x>b+60)continue;const[f,sx,sy,sw,sh]=A.peca[p.n],al=ALTO[p.n],w=al*sw/sh,t=this.t*2.1+p.s,d=h.x-p.x,pula=p.n==='crianca'&&Math.abs(d)<95?Math.abs(Math.sin(this.t*7))*7:0;x.fillStyle='rgba(40,18,10,.3)';x.beginPath();x.ellipse(p.x,CHAO-7,w*.36,3.2,0,0,7);x.fill();x.save();x.translate(p.x,CHAO-7-pula);{const g=lim((this.t-(p.gt??-9))*7,0,1);x.transform((p.lado||1)*(1-.3*Math.sin(g*Math.PI)),0,Math.sin(t*.5)*.012,1+Math.sin(t)*.012+.05*Math.sin(g*Math.PI),0,0)}x.drawImage(A[f],sx,sy,sw,sh,-w/2,-al,w,al);x.restore();}}
 baloes(x,W,H){const v=this.vista,e=H/v.h;for(const p of this.mapa.P.gente){if(!(p.f>0))continue;const s=H*.041,k=JEITO.r(p.f),X0=(p.x-v.x)*e,Y=(CHAO-ALTO[p.n]-17-v.y)*e;x.font=`700 ${s}px Painel,system-ui`;const w=x.measureText(p.fala).width+s*1.4,h=s*2,X=lim(X0,w/2+8,W-w/2-8);x.save();x.translate(X0,Y);x.scale(k,k);x.translate(X-X0,0);x.lineJoin='round';x.beginPath();x.roundRect(-w/2,-h,w,h,s*.55);x.moveTo(X0-X-s*.45,-1);x.lineTo(X0-X+s*.1,s*.75);x.lineTo(X0-X+s*.5,-1);x.fillStyle=x.strokeStyle=TINTAM;x.lineWidth=s*.24;x.stroke();x.fillStyle='#fff8e6';x.fill();x.fillStyle=TINTAM;x.textAlign='center';x.fillText(p.fala,0,-h*.34);x.textAlign='left';x.restore()}}
 barras(x,W,H){const v=this.vista,e=H/v.h,cx=v.x+v.w/2,A=ARTE.cam;
  // primeiro plano: folhas escuras que passam mais rápido que o chão. Somem na luta para não tapar golpe
  if(this.pazN>.02){const f=e*1.5,c=cx*PL.frente;x.setTransform(f,0,0,f,W/2,H+H*.13+(1-this.pazN)*H*.25);this.pecas(x,this.mapa.P.frente,A.escuro,c-W/f/2,c+W/f/2,c,0,1.25)}
  x.setTransform(1,0,0,1,0,0);this.baloes(x,W,H);const hud=Math.max(1-this.pazN,this.h.vida<this.h.max*.6?1:0);if(hud>.02){x.save();x.translate(0,0);x.globalAlpha=hud;super.barras(x,W,H);x.restore()}
  const h=this.h,a=this.t-this.alerta;if(a<.75){const s=H*.13*JEITO.r(lim(a*7,0,1)),X=(h.x-v.x)*e,Y=(CHAO+h.y-92-v.y)*e;x.setTransform(1,0,0,1,0,0);x.font=`900 ${s}px Painel,system-ui`;x.textAlign='center';x.lineJoin='round';x.lineWidth=s*.22;x.strokeStyle=TINTAM;x.fillStyle='#ffd35c';x.strokeText('!',X,Y);x.fillText('!',X,Y);x.textAlign='left'}
  // nome do lugar, como numa placa
  const p=this.placaL;if(p&&this.t-p.t<3.2){const u=this.t-p.t,s=H*.075,o=lim(u*2.5,0,1)*lim((3.2-u)*2,0,1);x.setTransform(1,0,0,1,0,0);x.globalAlpha=o;x.font=`900 ${s}px Painel,system-ui`;x.textAlign='center';x.lineJoin='round';x.lineWidth=s*.22;x.strokeStyle=TINTAM;x.fillStyle='#fff8e6';x.strokeText(p.n,W/2,H*.2);x.fillText(p.n,W/2,H*.2);x.textAlign='left';x.globalAlpha=1}
  // cartão do golpe aprendido: nome e os toques, com a pausa desenhada
  const L=this.aula;if(L&&this.t-L.t<4.6&&!(p&&this.t-p.t<3.2)){const q=this.t-L.t,z=H*.1,o=lim(q*4,0,1)*lim((4.6-q)*3,0,1),nb=L.c.s.replace(/_/g,'').length,w=z*(1+(nb-1)*1.3),B=Math.max(w+z,H*.75),Y=H*.025-(1-JEITO.r(lim(q*3,0,1)))*H*.2;x.setTransform(1,0,0,1,0,0);x.globalAlpha=o;x.fillStyle=TINTAM;x.beginPath();x.roundRect(W/2-B/2,Y,B,H*(!L.c.s||L.c.s.includes('_')?.345:.285),H*.03);x.fill();x.textAlign='center';x.fillStyle='#ffd35c';x.font=`700 ${H*.04}px Painel,system-ui`;x.fillText(L.c.s?'Golpe novo':'Ela ganhou',W/2,Y+H*.053);x.fillStyle='#fff8e6';x.font=`900 ${H*.062}px Painel,system-ui`;x.fillText(L.c.n,W/2,Y+H*.118);x.textAlign='left';if(!L.c.s){const I=ARTE.icones,k=z*1.15;x.drawImage(I,L.c.i%5*I.width/5,(L.c.i/5|0)*I.height/2,I.width/5,I.height/2,W/2-k/2,Y+H*.135,k,k);x.textAlign='center';x.fillStyle='#ffd35c';x.font=`700 ${H*.036}px Painel,system-ui`;x.fillText(L.c.f,W/2,Y+H*.305);x.textAlign='left'}else this.sinais(x,L.c.s,(W-w)/2+z/2,Y+H*.205,z,(q*2.1)%(nb+1.5));if(L.c.s.includes('_')){x.globalAlpha=o;x.textAlign='center';x.fillStyle='#ffd35c';x.font=`700 ${H*.036}px Painel,system-ui`;{const k=L.c.s.indexOf('_'),m=(q*2.1)%(nb+1.5);x.fillStyle='#5fe3b0';x.fillText(m>=k?'Agora!':m>=k-1?'Solta e espera o anel…':'Bate normal',W/2,Y+H*.315)};x.textAlign='left'};x.globalAlpha=1}
  const s=this.sai?lim((this.t-this.sai)/.6,0,1):this.entra!==undefined&&this.t-this.entra<.6?1-(this.t-this.entra)/.6:0;if(s>0){x.setTransform(1,0,0,1,0,0);x.globalAlpha=s;x.fillStyle=TINTAM;x.fillRect(0,0,W,H);x.globalAlpha=1}}
 // ---------- a personagem em paz: braços soltos em vez de guarda
 poe(q,eu,p,dt){if(eu&&this.pazN>.02&&['parado','freia'].includes(q.est))p=mescla(p,this.postura?this.postura(q):PH.sossego,this.pazN);return super.poe(q,eu,p,dt)}
 // ---------- caranguejo do barril: quatro peças, tudo calculado, nada quadro a quadro
 figura(x,q,cor){if(!q.bicho)return super.figura(x,q,cor);const A=ARTE.cam,B=A.bichos,I=cor==='p'?B.p:q.clarao>0?B.b:this.prumoN>.3?B.carta:this.calmaN>.25?B.noite:B.n,F=I===B.n?B.longe:I,E=q.est,D=Math.abs(q.x-this.h.x),espera=I===B.n&&(q.vida<=0||D>84&&q.est!=='voa'&&this.gente.some(m=>m!==q&&m.vida>0&&Math.abs(m.x-this.h.x)<D)),Z=espera?B.fila:I,t=q.t,T=this.t+(q.sorte||0)+q.x*.01,dt=lim(this.t-(q.bt??this.t),0,.05);q.bt=this.t;
  // alvo de cada junta: corpo, garra grande, garra pequena, altura, empurrão, pernas
  let a={r:Math.sin(T*2.2)*.02,g:.1+Math.sin(T*2.2)*.08,p:-.1+Math.sin(T*2.2+1)*.12,y:Math.sin(T*4.4)*.7,d:0,n:0},v=20;
  if(E==='corre'){a.r=Math.sin(q.fase*12.6)*.035;a.y=-1.5-Math.abs(Math.sin(q.fase*12.6))*2;a.n=1;a.g=-.15}
  else if(E==='sabre'){if(t<.47){const k=JEITO.r(lim(t/.24,0,1));a.g=-1.55*k+(t>.24?Math.sin(this.t*60)*.03:0);a.r=-.17*k;a.d=-9*k;a.p=.3*k}else if(t<.74){a.g=.62;a.r=.13;a.d=17;a.p=-.7;v=75}}
  else if(E==='dor'){a.r=-.26;a.g=-.7;a.p=-.9;a.d=-5;v=60}else if(E==='bloco'){a.g=-.75;a.p=-.5;a.d=-3;a.r=-.05;v=50}else if(E==='tonto'){a.r=Math.sin(t*9)*.12;a.g=1;a.p=.9;a.y=3}
  else if(E==='voa'||q.cai){a.g=-1.1;a.p=-1.1;a.n=2;v=40}else if(E==='caido'||E==='desmaia'){a.g=-.9;a.p=-.5;a.n=q.vida>0?3:4;v=30}
  a.o=-q.lado*25*(q.esc||1);const s=q.bs||(q.bs={...a,n:0});s.o+=(a.o-s.o)*(1-Math.exp(-dt*12));for(const k of['r','g','p','y','d'])s[k]+=(a[k]-s[k])*(1-Math.exp(-dt*v));
  // de pernas para o ar quando cai; roda no voo
  const vira=E==='voa'?-Math.min(3.14,t*8):E==='caido'&&!(q.vida>0&&t>.72)||E==='desmaia'?-3.14:0;q.bv=(q.bv||0)+(vira-(q.bv||0))*(1-Math.exp(-dt*(vira?45:14)));
  const k=.1077*(q.esc||1)*1.06,am=(q.amassa||0),b=this.t-(q.baque??-9),sq=b<.3?Math.sin(b*21)*Math.exp(-b*9)*.35:am*.2;x.save();x.translate(q.x+s.o+(s.d+(this.parada>0&&E==='dor'?Math.sin(this.t*170)*2.2:0))*q.lado,CHAO+(q.y||0));x.scale(q.lado*k*(1+sq*.6),k*(1-sq));x.translate(0,s.y*8);if(Math.abs(q.bv)>.01){x.translate(0,-290);x.rotate(q.bv);x.translate(0,290)}
  const des=(im,n,X,Y,jx,jy,r,e=1,fl=1)=>{const[sx,sy,w,h]=A.bq[n];x.save();x.translate(X,Y);x.rotate(r);x.scale(e*fl,e);x.drawImage(im,sx,sy,w,h,-jx,-jy,w,h);x.restore()},perna=(im,X,i,fr)=>{const f=q.fase*6.28*2+i*2.1+(fr?0:3.1);let r=i*-.13+.12,y=0;if(a.n===1){r+=Math.sin(f)*.38;y=-Math.max(0,Math.cos(f))*26}else if(a.n>=2)r+=(a.n===4?.5:Math.sin(this.t*(a.n===3?17:26)+i*1.9+(fr?0:1.5))*.5)-.25;else r+=Math.sin(T*2.2+i)*.02;des(im,'perna',X,-205+y,30,85,r,1.18)};
  for(let i=0;i<3;i++)perna(F,-20+i*92,i,0);x.save();x.translate(-90,-60);x.rotate(s.r);x.translate(90,60);des(F,'pinca',190,-240,30,45,s.p,1);des(Z,'corpo',0,0,470,548,0);x.restore();for(let i=0;i<3;i++)perna(Z,-55+i*92,i,1);x.save();x.translate(-90,-60);x.rotate(s.r);x.translate(90,60);des(Z,'garra',45,-215,34,165,s.g,1.08);x.restore();x.restore()}
}
PH.sossego=pose('guarda',{x:0,y:-584,inc:.02,tor:.15,cab:0,mx:-70,my:-505,ma:.5,ms:1,lx:120,ly:-510,la:.4,px:75,py:-118,pa:0,fx:-75,fy:-118,fa:0,cara:'foco'});
// roteiro do vídeo: só aperta botões
const andarilho=()=>{const j=jogo,h=j.h,t=j.t,o={},p=j.pil||(j.pil={n:0,prox:0});if(j.paz){const g=j.mapa.P.gente.find(g=>!g.viu&&h.x>g.x-46&&h.x<g.x+60);if(g){p.fala??=t;if(t-p.fala<1.25)return o;g.viu=1;p.fala=undefined}o.D=1;if(j.regiao(h.x).tipo==='praia'&&h.x>330&&h.x<420)o.P=1;return o}
 const m=j.proximo(500);if(!m||m.cai)return o;const x=m.x-h.x,d=Math.abs(x),am=j.gente.find(q=>q.est==='sabre'&&q.t>.3&&q.t<.5&&Math.abs(q.x-h.x)<88);if(am&&!['s1','s2','s3','e1','e2'].includes(h.est)){o.K=1;return o}
 if(h.fol<18)p.foge=t+1.5;if(t<p.foge&&!am){if(d<120)o[x>0?'A':'D']=1;return o}if(j.tem.has('U')&&m.forte&&!h.cob&&h.fol>40&&t>p.prox){o.U=1;p.prox=t+.3;return o}if(d>(m.casca?86:66)){o[x>0?'D':'A']=1;return o}if(t>p.prox){p.prox=t+.13;p.n++;o[p.n%7===6?'E':'J']=1;if(p.n%14===13)o.W=1}return o};
const rodaCaminho=()=>{jogo.teclas=jogo.fala?pilotoFase():andarilho();jogo.passo()};
