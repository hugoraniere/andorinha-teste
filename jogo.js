// Luta na plataforma. Passo fixo: ao vivo e no filme dá igual.
const DT=1/120;
// Habilidades: tudo o que a tela precisa saber sobre cada uma mora aqui
const HAB={
 J:{nome:'Sequência',tipo:'corpo',txt:'Dois socos e um chute que joga o marinheiro para cima.',espera:0,ic:'punho'},
 U:{nome:'Soco Jato',tipo:'fruta',txt:'O braço vira correnteza, estica e fura a fila inteira.',espera:1.6,ic:'jato'},
 I:{nome:'Temporal de Socos',tipo:'fruta',txt:'Dezenas de punhos de água de uma vez só.',espera:6,ic:'temporal'},
 S:{nome:'Casco Negro',tipo:'armadura',txt:'Segura: os braços escurecem e nada passa.',espera:0,ic:'casco'},
 K:{nome:'Pressentir',tipo:'visao',txt:'Sente o golpe antes dele sair e escapa.',espera:.7,ic:'olho'},
 O:{nome:'Vontade do Rei',tipo:'rei',txt:'Quem tem espírito fraco desmaia na hora.',espera:12,ic:'coroa'},
 P:{nome:'Fervura',tipo:'turbo',txt:'O sangue ferve: mais rápido e mais forte por 9 segundos.',espera:14,ic:'fogo'},
 L:{nome:'Punho da Baleia',tipo:'armadura',txt:'O punho incha, escurece e afunda até capitão.',espera:16,ic:'baleia'}};
const TIPO={corpo:['Corpo','#ffcb52'],fruta:['Fruta da Maré','#4fd8c8'],armadura:['Haki de armadura','#8f7fe0'],visao:['Haki de visão','#ff5a5f'],rei:['Haki do rei','#ff2b4a'],turbo:['Fruta da Maré','#ff8fa0']};
const ROTEIRO=[[0,2.05,'D'],[3.22,3.3,'K'],[4.02,4.08,'J'],[4.2,4.26,'J'],[4.45,4.5,'J'],[5.55,6.95,'S'],[7.35,7.4,'U'],[10.05,10.1,'O'],[19.6,19.65,'P'],[21.7,21.75,'I'],[24.1,24.15,'L']];
const FILME=[[0,j=>{for(const[x,a,s]of[[590,'fuzil',1],[545,'sabre',0],[625,'fuzil',2]])j.marujo(x,a,s).cer=null}],
 [1.0,j=>j.gente.forEach((m,i)=>m.vaiAte=[508,486,540][i])],[2.7,j=>j.gente[0].vai('mira')],[3.3,j=>j.gente[0].vai('atira')],[3.62,j=>{j.gente[1].vaiAte=j.h.x+44}],[4.0,j=>j.gente[1].vai('sabre')],
 [4.7,j=>{for(const[x,s]of[[720,3],[760,4]]){const m=j.marujo(x,'fuzil',s);m.cer=null;m.vaiAte=x===720?515:572}}],[5.2,j=>j.vivos().slice(0,2).forEach(m=>m.vai('mira'))],
 ...[5.85,6.1,6.32,6.55].map((t,i)=>[t,j=>{const v=j.vivos();v[i%v.length]?.vai('atira')}]),
 [8.35,j=>{for(const[x,s,d]of[[700,5,460],[725,6,490],[750,7,522],[180,8,372],[150,9,345],[775,10,550]]){const m=j.marujo(x,'sabre',s);m.cer=null;m.vaiAte=d}}],
 [12.1,j=>j.chefao(560)],[18.1,j=>{j.c.vaiAte=j.h.x+88}],[14.0,j=>{j.c.vaiAte=j.h.x+62}],[14.9,j=>{j.c.vai('marreta');j.h.lado=1}],[15.44,j=>j.h.vai('s2',{seq:0})],[17.0,j=>{j.c.lado=Math.sign(j.h.x-j.c.x);j.c.vai('soru')}],[20.95,j=>{j.c.vai('ferro');j.grita('Corpo de Ferro!','marinha',0,j.c);j.som('ferro')}],[27.2,j=>j.h.vai('vence')]];
FILME.sort((a,b)=>a[0]-b[0]);
const CARGA=.6,FORCA=u=>{const g=LUTA.s3c;return{...g,alc:g.alc+u*10,dano:g.dano+u*3,emp:g.emp+u*330,sobe:g.sobe+u*60,anda:g.anda+u*110,para:g.para+u*.067,f:1.3+u*1.1}};
class Jogo{
 constructor(modo){this.modo=modo;this.C=montarCenario();this.x=tela(L,A);this.M=tela(L,A);this.G=tela(L,A);this.nada=tela(L,A);this.zerar()}
 zerar(){this.r=sorteio(11);this.t=0;this.n=0;this.cam=0;this.camf=0;this.tremor=0;this.parada=0;this.pts=[];this.ev=[];this.escuro=0;this.efx=[];this.tiros=[];this.gente=[];this.c=null;this.gritos=[];this.fama=30000;this.famaAlvo=30000;this.golpes=0;this.golpeT=-9;this.soco=0;this.perto=1;this.lento=1;this.onda=null;this.rec={};this.usou={};this.corte=null;this.ondaN=0;this.prox=1;this.passoF=0;this.caiu=0;this.ficha=null;this.vermelho=0;
  this.h=new Heroi({x:130})}
 marujo(x,arma='sabre',sorte=0){const m=new Marujo({x,arma,sorte,lado:x>this.h.x?-1:1,cer:1,idade:sorte*.7});this.gente.push(m);return m}
 chefao(x){this.c=new Capitao({x,y:-280,vy:380,lado:x>this.h.x?-1:1,est:'cai',cer:this.modo!=='filme'});return this.c}
 vivos(){return this.gente.filter(m=>m.vida>0&&!['desmaia','voa','caido'].includes(m.est))}
 som(n,v=1){this.ev.push([+this.t.toFixed(3),n,v]);if(this.tocar)this.tocar(n,v)}
 grita(txt,tipo,forte=0,quem=null){this.gritos.push({txt,tipo,t:this.t,forte,quem:quem||this.h});this.gritos=this.gritos.slice(-3)}
 usa(k){const a=HAB[k];this.rec[k]=this.t;this.usou[k]=this.t;this.ficha={k,t:this.t};return a}
 pode(k){return this.t-(this.rec[k]??-99)>=HAB[k].espera}
 solta(n,x,y,o){const r=this.r;for(let i=0;i<n;i++){const a=(o.a??-Math.PI/2)+(r()-.5)*(o.ab??2),v=(o.v??80)*(.35+r()*.85);this.pts.push({x:x+(r()-.5)*(o.l??4),y:y+(r()-.5)*(o.al??4),vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g??260,t:0,d:(o.d??.5)*(.6+r()*.6),c:o.c,s:o.s??2,at:o.at??1,bola:o.bola,cresce:o.cresce||0,tras:o.tras})}}
 poeira(x,n=8,f=1,y=-2){this.solta(n,x,y,{a:-Math.PI/2,ab:3.1,v:44*f,g:-8,d:.6,l:18*f,c:['#e0a088','#a8687a','#6a4460'],s:4,at:3.4,bola:1,cresce:3*f})}
 vapor(x,y,n=2,f=1){this.solta(n,x,y,{tras:1,a:-Math.PI/2,ab:1.6,v:62*f,g:-70,d:.75,l:18,al:16,c:['#fff6f4','#ffd0d4','#c88a9c'],s:4,at:1.6,bola:1,cresce:4})}
 faisca(x,y,a,n=16,f=1,c){this.solta(n,x,y,{a,ab:2.2,v:270*f,g:240,d:.36,c:c||['#ffffff','#ffe08a','#ff7a4a'],s:2.4,at:4})}
 efeito(tipo,x,y,o={}){this.efx.push({tipo,x,y,t:0,d:.25,f:1,...o})}
 raios(x,y,R,n,d=.2){for(let i=0;i<n;i++){const a=this.r()*6.28;this.efeito('raio',x,y,{d:d*(.6+this.r()*.7),x2:x+Math.cos(a)*R*(.6+this.r()*.6),y2:y+Math.sin(a)*R*(.5+this.r()*.5),s:this.r()*1e4|0})}}
 botoes(){if(this.modo!=='filme')return this.teclas||{};const o={};for(const[a,b,k]of ROTEIRO)if(this.t>=a&&this.t<b)o[k]=1;return o}
 passo(){this.t+=DT;this.n++;const f=this.modo==='filme';if(f)while(this.passoF<FILME.length&&this.t>=FILME[this.passoF][0])FILME[this.passoF++][1](this);
  for(const e of this.efx)e.t+=DT;this.efx=this.efx.filter(e=>e.t<e.d);this.gritos=this.gritos.filter(g=>this.t-g.t<1.5);this.soco*=Math.exp(-DT*9);this.vermelho*=Math.exp(-DT*5);this.tremor*=Math.exp(-DT*7);if(this.corte&&this.t-this.corte.t>.85)this.corte=null;
  if(this.parada>0){this.parada-=DT;if(!f){const o=this.botoes(),v=this.h.ant||{};for(const k in o)if(o[k]&&!v[k])(this.presas=this.presas||{})[k]=1}this.h.clarao-=DT;for(const m of this.gente)m.clarao-=DT;if(this.c)this.c.clarao-=DT;return}
  this.lento+=(1-this.lento)*DT*5;const dt=DT*this.lento;const{h}=this;
  // toque dado com o quadro congelado no impacto vale no primeiro passo depois dele
  const pr=this.presas;this.presas=null;this.heroi(h,pr?{...this.botoes(),...pr}:this.botoes(),dt);for(const m of this.gente)this.mandaMarujo(m,dt);if(this.c)this.mandaCapitao(this.c,dt);this.balas(dt);
  for(const p of this.pts){p.t+=dt;p.vy+=p.g*dt;p.vx*=1-p.at*dt;if(p.bola)p.vy*=1-p.at*.6*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g>100&&p.y>0&&!p.fundo){p.y=0;p.vy*=-.35;p.vx*=.6}}this.pts=this.pts.filter(p=>p.t<p.d);
  this.gente=this.gente.filter(m=>!(m.some&&m.some<this.t));
  if(this.famaAlvo>this.fama&&this.n%5===0){this.fama=Math.min(this.famaAlvo,this.fama+Math.max(50,Math.ceil((this.famaAlvo-this.fama)/900)*50));if(this.n%10===0)this.som('moeda',.5)}
  this.filmadora(dt);if(!f)this.ondas()}
 filmadora(dt){const h=this.h,c=this.c,al=c&&c.vida>0?(h.x+c.x)/2:h.x+h.lado*(this.modo==='filme'?46:36);const alvo=lim(al-L/2,0,MUNDO-L);this.camf+=(alvo-this.camf)*(1-Math.exp(-dt*(h.est==='jato'?6:3.2)));this.cam=this.camf;
  const E=h.est,pz=E==='rei'?(h.t<.55?1.16:.94):E==='ferve'?1.2:E==='baleia'?(h.t<1.1?1.05:.92):E==='choque'?1.18:E==='defesa'?1.08:E==='temporal'?1.06:E==='vence'?1.22:1;this.pz=(this.pz??1)+(pz-(this.pz??1))*(1-Math.exp(-dt*6));
  const es=E==='rei'&&h.t>.2?1:E==='baleia'&&h.t<1.3?.75:E==='choque'?.5:0;this.escuro+=(es-this.escuro)*(1-Math.exp(-dt*(es?9:4)))}
 // segurar J: o soco (ou o chute da sequência) sai na hora e, com o botão ainda apertado, vira carga; soltar chuta
 // forca vai de 0 a 1 em CARGA segundos; com 0 o chute vale o mesmo que o do toque rápido
 heroi(h,o,dt){h.t+=dt*(h.calor>.5&&!['baleia','ferve','rei'].includes(h.est)?1.22:1);const novo=k=>o[k]&&!(h.ant||{})[k],E=h.est,g=E==='s3c'?FORCA(h.forca||0):LUTA[E],livre=['parado','corre','freia','pousa','vence'].includes(E),ch=h.y>=0;h.foco=(h.foco||0)-dt;
  h.energia=Math.min(1,h.energia+dt*(E==='defesa'?-.10:.07));const quente=h.quenteAte>this.t;h.calor+=((quente?1:0)-h.calor)*dt*4;if(h.calor>.3&&this.n%8===0)this.solta(1,h.x-h.lado*7,-34+h.y,{a:-Math.PI/2,ab:1.4,v:50,g:-60,d:.7,l:10,al:14,c:['#fff6f4','#ffd0d4','#c88a9c'],s:2,at:1.4,bola:1,cresce:4,tras:1});
  const alvoPerto=(d=130)=>{let m=null;for(const q of[...this.vivos(),...(this.c&&this.c.vida>0?[this.c]:[])]){const k=Math.abs(q.x-h.x);if(k<d){d=k;m=q}}return m};
  const golpe=k=>{const m=alvoPerto();if(m&&Math.abs(m.x-h.x)<95)h.lado=Math.sign(m.x-h.x)||h.lado;else if(o.D)h.lado=1;else if(o.A)h.lado=-1;h.vai(k);h.fila=0};
  if(!o.J)h.seg=0;else if(novo('J'))h.seg=this.t;const segura=h.seg&&this.modo!=='filme'&&ch;
  if((livre||(g&&h.t>g.liga)||E==='carga')&&!h.caiuFora){
   if(novo('U')&&ch&&this.pode('U')){golpe('jato');this.usa('U')}
   else if(novo('I')&&ch&&this.pode('I')){golpe('temporal');this.usa('I');this.grita('Temporal de Socos!','fruta',1);const m=alvoPerto();if(m)h.inv=1.5}
   else if(novo('O')&&ch&&this.pode('O')){h.vai('rei');this.usa('O');h.inv=1.7;this.som('concha',.8)}
   else if(novo('P')&&ch&&this.pode('P')){h.vai('ferve');this.usa('P');h.inv=1.3;this.som('sobe',.8)}
   else if(novo('L')&&ch&&this.pode('L')){golpe('baleia');this.usa('L');h.inv=2.3;this.corte={t:this.t,txt:'Punho da Baleia!'};this.som('sobe')}
   else if(novo('K')&&this.pode('K')){h.vai('esquiva');this.usa('K');h.inv=.45;h.foco=.7;h.dir=o.D?1:o.A?-1:0;this.som('visao');this.grita('Pressentir','visao');this.vermelho=.6;this.lento=.35}
   else if(livre&&o.S&&ch){h.vai('defesa');this.usa('S');this.som('ferro',.8);this.grita('Casco Negro!','armadura')}
   else if(livre&&novo('J')){if(ch)golpe('s1')}
   else if(livre&&novo('W')&&ch){h.vy=-330;h.y=-.1;h.vai('pulo');this.poeira(h.x,7);this.som('esquiva',.6)}}
  if(g&&novo('J')&&h.t>.04)h.fila=1;
  if(g){if(h.t<g.ate[1]&&h.t>g.ate[0]-.05)h.vx=h.lado*g.anda*(this.bate(h,g,1)?0.3:1);else h.vx*=Math.exp(-dt*14);if(h.t>g.ate[0]-.04&&h.uma('z')){this.som(g.som,.9);if(g.chute){const u=E==='s3c'?h.forca||0:0;this.efeito('meia',h.x+h.lado*10,-26,{d:.22+u*.08,lado:h.lado,f:1+u*.45,quente:u>.5});if(u>.5){this.poeira(h.x-h.lado*10,12,1.5);this.fantasma(h,'#ffb347',.2)}}}
   if(h.t>g.ate[0]&&h.t<g.ate[1])this.bate(h,g);if(h.est!==E);else if(segura&&(E==='s3'?h.t>=.09&&h.t<g.ate[0]:!g.chute&&!h.fila&&h.t>g.liga&&this.t-h.seg>.24)){h.vai('carga');h.deChute=E==='s3'}else if(h.fila&&h.t>g.liga&&!g.chute){golpe(E==='s1'?'s2':'s3')}else if(h.t>g.dur)h.vai('parado')}
  else if(E==='carga'){const u=lim(h.t/CARGA,0,1);h.vx*=Math.exp(-dt*12);if(o.D)h.lado=1;else if(o.A)h.lado=-1;
   // a força cresce no pé: brilho que aumenta e faísca subindo
   const px=h.x-h.lado*17,py=-11;this.luz={x:px,y:py,t:this.t,f:.25+u*.75};if(this.n%(u<.5?4:2)===0)this.pts.push({x:px+(this.r()-.5)*9,y:py+(this.r()-.5)*8,vx:-h.lado*20*this.r(),vy:-30-70*u*this.r(),g:0,t:0,d:.26+u*.2,c:['#ffffff','#fff0a0','#ff9a3a'],s:2+u*4,at:1});if(this.n%22===0)this.efeito('anel',px,py,{d:.2,f:.22+u*.38})
   if(u>=1&&h.uma('cheio')){this.som('ferro',.45);this.efeito('anel',h.x+h.lado*6,-20,{d:.25,f:.8});this.poeira(h.x,8)}
   if(h.est==='carga'&&(!segura||h.t>2)){golpe('s3c');h.forca=u;h.seg=0}}
  else if(E==='esquiva'){h.vx=(h.dir||-h.lado)*150*Math.max(0,1-h.t/.3);if(this.n%5===0)this.fantasma(h,'#ff5a6a',.34);if(h.t>.5)h.vai('parado')}
  else if(E==='defesa'){h.vx*=Math.exp(-dt*7);if(!o.S||h.energia<=0)h.vai('parado')}
  else if(E==='jato'){h.vx*=Math.exp(-dt*9);if(h.t>.05&&h.uma('p')){this.som('estica');this.grita('Soco Jato!','fruta')}if(h.t>.2&&h.uma('h'))this.som('ferro',.5);
   if(h.t>.445&&h.uma('b')){this.som('jato');this.poeira(h.x-h.lado*12,10,1.2);this.tremor=5;let n=0;const X0=h.x;for(const m of[...this.vivos(),...(this.c&&this.c.vida>0?[this.c]:[])]){const d=(m.x-X0)*h.lado;if(d>-6&&d<178){this.fere(m,{dano:3,emp:h.lado*(280+d*.3),sobe:m.chefe?0:150,x:m.x-h.lado*6,y:-30,f:1.4});n++}}if(n)this.parada=.1;this.efeito('anel',X0+h.lado*158,-32,{d:.3,f:1.1})}if(h.t>.86)h.vai('parado')}
  else if(E==='temporal'){const m=alvoPerto(230);if(h.t<.2&&m)h.vx=lim((m.x-h.lado*62-h.x)*12,-800,800);else h.vx*=Math.exp(-dt*12);if(h.t>.05&&h.t<.2&&this.n%3===0)this.fantasma(h,'#ff9aa8',.22);
   if(h.t>.2&&h.t<1.3&&this.t-(h.ultimo||0)>.075){h.ultimo=this.t;this.som('corte',.5);for(const m of[...this.vivos(),...(this.c&&this.c.vida>0?[this.c]:[])]){const d=(m.x-h.x)*h.lado;if(d>0&&d<118)this.fere(m,{dano:m.chefe?.45:1,emp:h.lado*(m.chefe?24:120),x:m.x-h.lado*(8+this.r()*8),y:-16-this.r()*36,f:.7,leve:1,sobe:m.vida<=1?160:0})}}
   if(h.t>1.44&&h.uma('fim')){this.som('jato');for(const m of[...this.vivos(),...(this.c&&this.c.vida>0?[this.c]:[])]){const d=(m.x-h.x)*h.lado;if(d>0&&d<130){this.fere(m,{dano:3,emp:h.lado*330,sobe:m.chefe?0:200,x:m.x-h.lado*8,y:-34,f:1.7});this.parada=.13}}}if(h.t>1.82)h.vai('parado')}
  else if(E==='rei'){h.vx=0;if(h.t<.5&&this.n%4===0){const a=this.r()*6.28;this.pts.push({x:h.x+Math.cos(a)*60,y:-26+Math.sin(a)*40,vx:-Math.cos(a)*150,vy:-Math.sin(a)*100,g:0,t:0,d:.36,c:['#ff2b4a','#2a0a18'],s:2,at:0})}
   if(h.t>.55&&h.uma('b')){this.som('trovao');this.grita('Vontade do Rei!','rei',1);this.tremor=11;this.soco=.1;this.onda={x:h.x,y:-28,t:this.t,f:1};this.raios(h.x,-30,150,8,.4);for(const m of this.vivos())m.apaga=this.t+Math.abs(m.x-h.x)/300+.05;if(this.c&&this.c.vida>0){this.c.vx=h.lado*160}this.poeira(h.x,16,1.8)}
   if(h.t>.55&&h.t<1.35&&this.n%9===0)this.raios(h.x+(this.r()-.5)*60,-30,70+this.r()*70,1,.22);if(h.t>1.6)h.vai('parado')}
  else if(E==='ferve'){h.vx=0;if(h.t>.16&&h.uma('a')){this.som('batida',.6);this.tremor=4;this.poeira(h.x+h.lado*12,8)}if(h.t>.25&&this.n%6===0)this.vapor(h.x-h.lado*8,-14,1,1.1);if(h.t>.85&&h.uma('b')){this.som('vapor');this.grita('Fervura!','turbo',1);h.quenteAte=this.t+(this.modo==='filme'?6.6:9);this.vapor(h.x-16,-20,12,2.2);this.vapor(h.x+16,-20,12,2.2);this.efeito('anel',h.x,-24,{d:.4,f:1.5,c:'#ffd0d4'});this.tremor=6;this.soco=.05}if(h.t>1.2)h.vai('parado')}
  else if(E==='baleia'){h.vx*=Math.exp(-dt*10);for(const[q,i]of[[.24,0],[.44,1],[.66,2]])if(h.t>q&&h.uma('i'+i)){this.som('infla',.7+i*.15);this.vapor(h.x-h.lado*20,-52,5)}if(h.t>.78&&h.uma('h')){this.som('ferro');this.raios(h.x-h.lado*34,-72,56,5,.3)}
   if(h.t>1.12&&h.uma('g')){this.som('pesado');this.grita('Punho da Baleia!','armadura',2)}if(h.t>1.21&&h.uma('b')){const X=h.x+h.lado*92;this.som('quebra');this.som('trovao',.7);this.parada=.17;this.tremor=16;this.soco=.12;this.onda={x:X,y:-28,t:this.t,f:1.3};this.raios(X,-30,120,9,.4);this.faisca(X+h.lado*30,-30,h.lado>0?0:Math.PI,60,1.6,['#ffffff','#cdbcff','#4fd8c8']);this.poeira(X,26,2.4);this.efeito('trinca',X,0,{d:3.5});
     for(const m of[...this.vivos(),...(this.c&&this.c.vida>0?[this.c]:[])]){const d=(m.x-h.x)*h.lado;if(d>-10&&d<175)this.fere(m,{dano:this.modo==='filme'?99:12,emp:h.lado*430,sobe:270,x:X,y:-32,f:2.4,fim:1})}}if(h.t>2.2)h.vai('parado')}
  else if(E==='choque'){h.vx=0;if(h.t>1.1)h.vai('parado')}
  else if(E==='dor'){h.vx*=Math.exp(-dt*6);if(h.t>.42)h.vai('parado')}
  else if(E==='voa'){h.vy+=720*dt;h.y+=h.vy*dt;h.x+=h.vx*dt;h.giro+=-h.lado*dt*4*(h.quica?.4:1);if(h.y>=0){h.y=0;if(!h.quica){h.quica=1;h.vy=-120;h.vx*=.55;this.som('batida',.6);this.poeira(h.x,12,1.3)}else{h.giro=0;h.vai('caido');h.vy=0;this.poeira(h.x,8)}}}
  else if(E==='caido'){h.vx*=Math.exp(-dt*5);if(Math.abs(h.vx)>30&&this.n%6===0)this.poeira(h.x,2,.6);if(h.vida<=0){h.t=Math.min(h.t,.3);h.morto=(h.morto||this.t);if(this.t-h.morto>2){const F=this.fama;this.zerar();this.fama=this.famaAlvo=F}}else if(h.t>1.05)h.vai('parado')}
  else if(E==='pulo'){const d=(o.D?1:0)-(o.A?1:0);if(d){h.vx+=(d*150-h.vx)*(1-Math.exp(-dt*7));h.lado=d}}
  else if(h.est===E){const d=(o.D?1:0)-(o.A?1:0),V=h.calor>.5?210:150;
   if(d){h.vx+=(d*V-h.vx)*(1-Math.exp(-dt*9));if(E!=='corre')h.vai('corre');h.lado=d}else{if(E==='corre'&&Math.abs(h.vx)>90){h.vai('freia');this.poeira(h.x+h.lado*12,6,.8)}else if(E==='corre'||(E==='freia'&&h.t>.26)||(E==='pousa'&&h.t>.2))h.vai('parado');h.vx*=Math.exp(-dt*(E==='freia'?7:12));if(['parado','vence'].includes(E)&&E!=='vence'){const m=alvoPerto();if(m)h.lado=Math.sign(m.x-h.x)||h.lado}}
   if(h.est==='corre'){const f=h.fase;h.fase+=Math.abs(h.vx)*dt/CICLO.corre;if(Math.floor(f*2+.1)!==Math.floor(h.fase*2+.1)){this.som('passo',.6);this.poeira(h.x-h.lado*6,2,.5)}}}
  if(E!=='voa'){if(h.y<0||h.vy<0){h.vy+=820*dt;h.y+=h.vy*dt;if(h.y>=0){h.y=0;h.vy=0;if(E==='pulo'){h.vai('pousa');h.amassa=.35;this.poeira(h.x,7);this.som('passo')}}}h.x+=h.vx*dt}
  h.x=lim(h.x,40,MUNDO-60);if(this.c&&this.c.vida>0&&this.c.y===0&&!['esquiva','temporal','voa'].includes(E)){const d=this.c.x-h.x;if(Math.abs(d)<34)h.x-=(Math.sign(d)||1)*(34-Math.abs(d))*.15}h.ant=o;h.anima(dt,this)}
 // só pergunta (so=1) ou bate
 bate(q,g,so){let n=0;const al=q===this.h?[...this.vivos(),...(this.c&&this.c.vida>0&&this.c.y===0?[this.c]:[])]:[this.h];for(const m of al){const d=(m.x-q.x)*q.lado;if(d<-8||d>g.alc||m.y<-46)continue;n++;if(so)continue;const id='a'+(m.id||(m.id=++this.ids||(this.ids=1)));if(!q.uma(id))continue;
   if(q!==this.h){this.apanha(q,g);continue}this.fere(m,{dano:g.dano*(q.calor>.5?1.5:1),emp:q.lado*g.emp,sobe:g.sobe||0,x:mix(q.x,m.x,.68),y:g.chute?-38:-32,f:g.f||(g.dano>1?1.3:1)});if(g.f>2){this.som('quebra',.7);this.tremor=11;this.soco=.09;this.efeito('trinca',m.x,0,{d:2.5});this.poeira(m.x,14,1.7);this.faisca(m.x,-30,q.lado>0?0:Math.PI,26,1.7,['#fffbe0','#ffcb52','#ff7a2a'])}this.parada=g.para}return n}
 fere(m,o){const h=this.h;if(m.chefe&&m.est==='ferro'&&!o.fim){m.baque=1;this.som('ferro',.8);this.faisca(o.x,o.y,h.lado>0?Math.PI:0,5,.8,['#ffffff','#bdb9cf']);m.vida-=o.dano*.35;m.vx=o.emp*.3}else{m.vida-=o.dano;m.clarao=.04;m.vx=o.emp;m.amassa=.25;this.som(o.leve?'bate':o.f>1.2?'batida':'bate',o.leve?.5:.9)}
  this.golpes=this.t-this.golpeT<1.6?this.golpes+1:1;this.golpeT=this.t;this.faisca(o.x,o.y,o.emp>0?0:Math.PI,o.leve?5:16*o.f|0,o.f);this.efeito('estrela',o.x,o.y,{d:o.leve?.09:.13,f:o.f});if(!o.leve){this.efeito('anel',o.x,o.y,{d:.22,f:o.f*.6});this.tremor=Math.max(this.tremor,3*o.f);this.soco=Math.max(this.soco,.02*o.f)}this.luz={x:o.x,y:o.y,t:this.t,f:o.f};
  if(m.vida<=0||(!m.chefe&&o.sobe)){m.lado=o.emp>0?-1:1;if(m.vida<=0||o.sobe){m.vai('voa',{vy:-(o.sobe||190),vx:o.emp*(m.chefe?.62:1),y:-2,quica:0,morto:m.vida<=0});if(m.chefe){m.morto=1;m.vy=-300}}if(m.vida<=0&&!m.pago){m.pago=1;this.famaAlvo+=m.chefe?90000:3000}}
  else if(m.chefe){if(o.f>1.5||(m.est!=='marreta'&&m.est!=='choque'&&m.est!=='ferro'&&!o.leve))m.vai('dor')}else m.vai('dor')}
 apanha(q,g){const h=this.h;if(h.inv>0||['voa','caido'].includes(h.est))return;if(h.est==='defesa'){h.baque=1;h.vx=q.lado*g.emp*.55;h.energia-=.12;this.som('ferro');this.parada=.06;this.tremor=5;this.faisca(h.x+h.lado*16,-34,h.lado>0?-.6:Math.PI+.6,18,1,['#ffffff','#cdbcff','#8f7fe0']);this.efeito('estrela',h.x+h.lado*16,-34,{d:.12,f:1.1});return}
  if(q.chefe&&['s2','jato'].includes(h.est)){this.chocar(q);return}h.vida-=g.dano;h.clarao=.05;h.inv=1.1;this.parada=g.para;this.vermelho=1;this.tremor=8;this.som('batida');this.faisca(h.x,-32,q.lado>0?0:Math.PI,20,1.1);this.efeito('estrela',h.x,-32,{d:.14,f:1.4});if(q.chefe||h.vida<=0){h.lado=-q.lado;h.vai('voa',{vx:q.lado*Math.min(g.emp,230),vy:-190,y:-2,quica:0,giro:0})}else{h.vai('dor');h.vx=q.lado*g.emp}}
 chocar(q){const h=this.h;h.lado=Math.sign(q.x-h.x)||1;q.lado=-h.lado;const m=(h.x+q.x)/2;h.x=m-h.lado*37;q.x=m+h.lado*37;h.vai('choque');q.vai('choque');h.inv=1.2;h.vx=q.vx=0;this.briga={x:m-h.lado*2,t:this.t};this.som('ferro');this.som('trovao',.8);this.parada=.1;this.tremor=12;this.onda={x:m,y:-40,t:this.t,f:1.1};this.raios(m,-42,130,8,.35);this.poeira(h.x,10,1.4);this.poeira(q.x,10,1.4);this.efeito('trinca',m,0,{d:3})}
 fantasma(q,c,d){if(!q.tela)return;const g=tela(q.TW,q.TH);g.drawImage(q.tela.canvas,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,q.TW,q.TH);this.efeito('fant',q.x,q.y,{im:g.canvas,d,w:q.TW,h:q.TH})}
 balas(dt){const h=this.h;for(const b of this.tiros){b.t+=dt;b.x+=b.v*dt;if(b.fim)continue;const d=(h.x-b.x)*Math.sign(b.v);if(d<13&&d>-14&&h.y>-30){if(h.est==='defesa'){b.fim=1;h.baque=.7;this.som('ferro',.7);const X=h.x+h.lado*15;this.faisca(X,b.y,h.lado>0?-.5:Math.PI+.5,9,1,['#ffffff','#cdbcff','#ffe08a']);this.efeito('estrela',X,b.y,{d:.1,f:.7});this.efeito('risca',X,b.y,{d:.2,x2:X+h.lado*90,y2:b.y-70-this.r()*40});this.tremor=2.5}
    else if(h.inv<=0&&!['voa','caido'].includes(h.est)){b.fim=1;this.apanha({lado:Math.sign(b.v)},{dano:1,emp:90,para:.05})}}}this.tiros=this.tiros.filter(b=>!b.fim&&b.t<2)}
 mandaMarujo(m,dt){m.t+=dt;const h=this.h,E=m.est,g=LUTA[E];
  if(m.apaga&&this.t>m.apaga&&E!=='desmaia'){m.apaga=0;m.vida=0;m.vai('desmaia');m.vx=0;m.some=this.t+(4.5);if(!m.pago){m.pago=1;this.famaAlvo+=3000}}
  if(E==='voa'){m.vy+=760*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.giro+=Math.sign(m.vx||1)*dt*(m.quica?2:7);if(m.y>=0){m.y=0;if(m.quica<1){m.quica=1;m.vy=-130;m.vx*=.6;this.som('batida',.4);this.poeira(m.x,8)}else{m.giro=0;m.vai('caido');m.vy=0;this.poeira(m.x,5,.7);if(m.vida<=0)m.some=this.t+(3)}}}
  else if(E==='caido'){m.vx*=Math.exp(-dt*6);m.x+=m.vx*dt;if(m.vida>0&&m.t>.7)m.vai('parado')}
  else if(E==='desmaia'){if(m.t>.66&&m.uma('c')){this.poeira(m.x+m.lado*8,5,.8);this.som('passao',.5)}}
  else if(E==='dor'){m.vx*=Math.exp(-dt*7);m.x+=m.vx*dt;if(m.t>.5)m.vai('parado')}
  else if(g){m.vx=m.t>g.ate[0]-.06&&m.t<g.ate[1]?m.lado*g.anda:0;m.x+=m.vx*dt;if(m.t>g.ate[0]-.04&&m.uma('z'))this.som('corte',.7);if(m.t>g.ate[0]&&m.t<g.ate[1])this.bate(m,g);if(m.t>g.dur)m.vai('parado')}
  else if(E==='mira'){if(m.cer&&m.t>.75)m.vai('atira')}
  else if(E==='atira'){if(m.uma('p')){const X=m.x+m.lado*36*m.e;this.tiros.push({x:X,y:-37,v:m.lado*560,t:0});this.som('tiro');this.efeito('estrela',X+m.lado*4,-37,{d:.08,f:.9});this.vapor(X,-38,2,.5);m.vx=-m.lado*40}m.vx*=Math.exp(-dt*9);m.x+=m.vx*dt;if(m.t>.6)m.vai(m.cer?'parado':'mira')}
  else{let al=m.vaiAte;if(m.cer){const d=h.x-m.x,L0=m.arma==='fuzil'?165:44;m.lado=Math.sign(d)||1;m.pausa=(m.pausa??.5+this.r())-dt;if(Math.abs(d)>L0+8)al=h.x-m.lado*(L0-2+(m.sorte%3)*9);else{al=null;if(m.pausa<0&&h.vida>0){m.pausa=1.3+this.r()*1.6;m.vai(m.arma==='fuzil'?'mira':'sabre')}}}
   if(al!=null&&Math.abs(al-m.x)>4){m.lado=Math.sign(al-m.x);m.vx+=(m.lado*118-m.vx)*(1-Math.exp(-dt*9));if(E!=='corre')m.vai('corre');m.fase+=Math.abs(m.vx)*dt/(CICLO.corre*.8*m.e);m.x+=m.vx*dt}else if(E==='corre'||m.vaiAte!=null){m.vaiAte=null;m.vx=0;m.lado=Math.sign(h.x-m.x)||1;if(E==='corre')m.vai('parado')}}
  m.anima(dt)}
 mandaCapitao(c,dt){c.t+=dt;const h=this.h,E=c.est,g=LUTA[E],d=h.x-c.x;c.ferro=E==='ferro';
  if(E==='cai'){c.vy+=600*dt;c.y+=c.vy*dt;if(c.y>=0){c.y=0;c.vai('pousa');c.amassa=.5;this.tremor=13;this.som('quebra',.7);this.poeira(c.x-14,18,2);this.poeira(c.x+14,18,2);this.efeito('trinca',c.x,0,{d:4});this.onda={x:c.x,y:0,t:this.t,f:.8}}}
  else if(E==='pousa'){if(c.t>.45&&c.uma('u')){this.som('urro');this.tremor=4;this.grita('Pirata!','marinha',0,c)}if(c.t>1.25)c.vai('parado')}
  else if(g){c.vx=c.t>g.ate[0]-.06&&c.t<g.ate[1]?c.lado*g.anda:0;c.x+=c.vx*dt;if(c.t>.12&&c.uma('f'))this.som('ferro',.5);if(c.t>g.ate[0]-.05&&c.uma('z'))this.som('pesado');if(c.t>g.ate[0]){if(c.t<g.ate[1])this.bate(c,g);if(c.t>g.ate[1]-.02&&c.uma('b')){const X=c.x+c.lado*58;this.som('batida');this.tremor=8;this.poeira(X,18,1.8);this.efeito('trinca',X,0,{d:2.5})}}if(c.t>g.dur)c.vai('parado')}
  else if(E==='choque'){const B=this.briga;if(this.n%5===0){this.raios(B.x,-42,36+this.r()*60,2,.16);this.faisca(B.x,-42,-Math.PI/2,4,.9,['#ffffff','#cdbcff','#ff5a6a'])}this.tremor=Math.max(this.tremor,3.5);if(c.t>.78){this.som('quebra',.8);this.tremor=12;this.soco=.08;this.onda={x:B.x,y:-40,t:this.t,f:1.2};this.efeito('anel',B.x,-42,{d:.4,f:2.2});c.vai('dor');c.vx=-c.lado*230;h.vai('freia');h.vx=-h.lado*260;this.poeira(h.x,8,1.2)}}
  else if(E==='dor'){c.vx*=Math.exp(-dt*6);c.x+=c.vx*dt;if(c.t>.6)c.vai('parado')}
  else if(E==='soru'){if(c.t>.12&&c.t<.42){if(c.uma('s')){this.som('esquiva');this.poeira(c.x,12,1.4)}if(this.n%4===0)this.fantasma(c,'#bcd0ff',.2);const al=h.x-c.lado*44;c.x+=(al-c.x)*(1-Math.exp(-dt*20))}if(c.t>.40&&c.uma('b')){c.vai('marreta');c.t=.6}}
  else if(E==='ferro'){c.vx*=Math.exp(-dt*8);c.x+=c.vx*dt;if(c.t>1.05&&!(h.est==='temporal'&&h.t<1.4))c.vai('parado')}
  else if(E==='voa'){c.vy+=560*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.giro+=Math.sign(c.vx)*dt*6;if(c.y>50&&c.uma('agua')){this.caiu={x:c.x,t:this.t};this.som('agua');this.solta(130,c.x,24,{v:290,ab:1,g:430,d:1.2,l:40,c:['#fff0d8','#9fe6e4','#4aa3b4'],s:3});this.solta(70,c.x,24,{v:370,ab:.35,g:520,d:1.2,l:18,c:['#ffffff','#bff3ee','#4aa3b4'],s:4});for(const p of this.pts)if(p.y>8)p.fundo=1;this.tremor=5}c.anima(dt);return}
  else{c.lado=Math.sign(d)||1;if(c.cer&&h.vida>0){c.pausa=(c.pausa??1)-dt;if(['temporal','jato'].includes(h.est)&&h.t<.3&&this.r()<.03){c.vai('ferro');this.grita('Corpo de Ferro!','marinha',0,c);this.som('ferro')}else if(Math.abs(d)>70){c.vx+=(c.lado*62-c.vx)*(1-Math.exp(-dt*7));if(E!=='anda')c.vai('anda');if(c.pausa<-1.6){c.pausa=1.4;c.vai('soru')}}else if(c.pausa<0){c.pausa=.9+this.r()*.8;c.vai('marreta')}else c.vx*=Math.exp(-dt*9)}else if(c.vaiAte!=null){const k=c.vaiAte-c.x;if(Math.abs(k)>5){c.vx+=(Math.sign(k)*85-c.vx)*(1-Math.exp(-dt*7));if(E!=='anda')c.vai('anda')}else{c.vaiAte=null;c.vx=0}}else c.vx*=Math.exp(-dt*9);
   if(c.est==='anda'){const f=c.fase;c.fase+=Math.abs(c.vx)*dt/(CICLO.anda*c.e);c.x+=c.vx*dt;if(Math.floor(f*2)!==Math.floor(c.fase*2)){this.som('passao',.7);this.tremor=Math.max(this.tremor,1.5)}if(Math.abs(c.vx)<14)c.vai('parado')}
  }
  c.x=lim(c.x,50,MUNDO-70);c.anima(dt)}
 ondas(){ // ao vivo: três levas, depois o capitão
  if(this.vivos().length||(this.c&&!this.caiu))return;if(this.caiu&&this.t-this.caiu.t>3){this.c=null;this.caiu=null;this.ondaN=0}this.prox-=DT;if(this.prox>0)return;this.prox=1.6;this.ondaN++;if(this.ondaN===4){this.chefao(lim(this.h.x+110,120,MUNDO-120));return}for(let i=0;i<1+this.ondaN;i++)this.marujo(lim(this.h.x+(i%2?-1:1)*(270+i*34),60,MUNDO-80),i%3===2?'fuzil':'sabre',this.r()*20|0)}
}
