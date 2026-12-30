// Chefes da fase 2: guarda de verdade, golpes variados e fases.
// Regras que ele ensina: soco na guarda não tira vida e ele revida; a guarda (barra azul) quebra com golpe pesado, técnica ou defesa na hora certa; brilho branco dá para defender, brilho vermelho só esquivando ou pulando.
const CHEFES={
 marreta:{vida:56,guarda:100,volta:15,aberto:2.1,limite:.5,grito:'Agora eu cansei!',pausa:[.95,.6],golpes:[['malho','duplo'],['investe','chao','duplo','malho']]},
 candeia:{vida:60,guarda:120,volta:18,aberto:1.9,limite:.6,grito:'Fuzileiros, a mim!',pausa:[.8,.5],golpes:[['cajado','varre','brasas'],['varre','brasas','triplo','cajado']]}};
// ate: quando acerta · ag: velocidade · fura: não dá para defender · de: distância em que ele escolhe
const GOLPE_C={
 malho:{tm:'malha',ag:.85,ate:[.47,.6],dur:1,alc:84,dano:2,emp:210,forte:1},
 duplo:{tm:'malha',ag:1.35,ate:[.47,.6],dur:.8,alc:78,dano:1,emp:70,seg:'malho'},
 chao:{tm:'malha',ag:.72,ate:[.47,.6],dur:1.05,alc:70,dano:2,emp:200,fura:1,onda:1,longe:1},
 investe:{tm:'investeC',ag:.9,ate:[.42,.86],dur:1.2,alc:52,dano:2,emp:270,fura:1,anda:330,longe:1},
 cajado:{ag:.95,ate:[.47,.6],dur:.95,alc:80,dano:2,emp:190,forte:1},
 varre:{tm:'estoca',ag:1.3,ate:[.47,.6],dur:.78,alc:92,dano:1,emp:60,seg:'cajado'},
 triplo:{tm:'estoca',ag:1.5,ate:[.47,.6],dur:.72,alc:92,dano:1,emp:45,seg:'varre'},
 brasas:{ag:.75,ate:[9,9],dur:1.05,alc:60,dano:1,emp:60,fogo:1,fura:1,longe:1},
 revide:{tm:'revideC',ag:1,ate:[.2,.34],dur:.56,alc:70,dano:2,emp:230}};
Object.assign(PM,{tontoL:{...PM.tonto,arma:-.75,mx:20,my:-380},ombroA:pm({x:-50,y:-360,inc:-.12,cab:.1,tor:-.5,mx:-40,my:-420,arma:-2.9,px:120,fx:-200}),ombroC:pm({x:70,y:-345,inc:.55,cab:-.3,tor:.8,mx:-60,my:-420,arma:-2.9,lx:150,ly:-420,aberta:.8,px:240,fx:-220,fy:-110,fa:.3,cara:'grito'}),
 empA:pm({x:-40,y:-385,inc:-.1,tor:-.3,mx:70,my:-520,arma:-1.2}),empB:pm({x:90,y:-365,inc:.3,cab:-.1,tor:.9,mx:330,my:-560,arma:-1.3,px:250,fx:-190,fy:-104,cara:'grito'}),
 urroC:pm({x:-20,y:-420,inc:-.22,cab:.25,tor:0,mx:-150,my:-560,arma:-2.2,lx:330,ly:-640,aberta:1,px:170,fx:-200,cara:'grito'})});
Object.assign(TM,{tontoL:[[.06,'cabeca',2],[.25,'tontoL'],[9,'tontoL']],tontoC:[[.06,'cabeca',2],[.25,'tonto'],[9,'tonto']],investeC:[[.2,'ombroA'],[.4,'ombroA'],[.46,'ombroC',2],[.86,'ombroC'],[1.15,'guarda']],revideC:[[.1,'empA'],[.17,'empA'],[.21,'empB',2],[.36,'empB'],[.55,'guarda']],urro:[[.18,'empA'],[.32,'urroC',2],[1,'urroC'],[1.25,'guarda']]});
{const P=Fase.prototype,V={};for(const n of['bicho','fere','mandaMarujo','frente','barras','zerar','passo','leva','apanha'])V[n]=P[n];
Object.assign(P,{
 zerar(){this.ondasC=[];this.brasas=[];V.zerar.call(this)},
 leva(...a){this.ondasC=[];this.brasas=[];return V.leva.apply(this,a)},
 bicho(x,f,n){const m=V.bicho.call(this,x,f,n),C=m&&CHEFES[m.tp];if(C)this.titulo=null,Object.assign(m,{chf:1,vida:C.vida,max:C.vida,grd:C.guarda,fs:0,nb:0,pausa:1.1,ulg:''});return m},
 // ---------- a guarda
 fere(m,o){const C=m.chf&&CHEFES[m.tp],h=this.h;
  if(!C||m.vida<=0){const T=TROPA[m.tp];
   // os comuns também levantam a arma de vez em quando; golpe pesado passa
   if(T&&!C&&T.def&&m.vida>0&&o.dano<2&&(m.y||0)>-3&&['parado','corre'].includes(m.est)&&(h.x-m.x)*m.lado>0&&this.r()<T.def){m.vai('bloco');m.vx=Math.sign(o.emp||h.lado)*50;m.pausa=Math.min(m.pausa??.4,.25);this.som('ferro',.6);this.efeito('estrela',o.x,o.y,{d:.1,f:.7});return}
   return V.fere.call(this,m,o)}
  const E=m.est,s=Math.sign(o.emp)||h.lado,frente=(h.x-m.x)*m.lado>0;if(E==='urro'){this.som('ferro',.4);return}
  if(frente&&['parado','corre','bloco'].includes(E)){const pes=(o.f||1)>=1.4,q=(pes?lim(o.dano*6,14,36):3.5)*(h.cob?1.35:1);m.grd-=q;m.grdT=this.t;if(!pes)m.nb++;this.som('ferro',.8);this.parada=.035;this.tremor=Math.max(this.tremor,2);this.efeito('estrela',o.x,o.y,{d:.1,f:.7+q*.01});this.faisca(o.x,o.y,s>0?Math.PI:0,8,.8,['#ffffff','#bfe3ff','#5d86ad']);
   if(m.grd<=0)return this.quebraC(m,s);m.vai('bloco');m.vx=s*(q>14?70:26);if(h.y>=0&&GOLPES[h.est])h.vx=-s*60;if(m.nb>=2&&h.y>-10){m.nb=0;this.golpeC(m,'revide')}return}
  const aberto=E==='tonto',t=m.t,f=m.feito,v=m.vida-o.dano*(aberto?1.2:frente?.45:1),lim0=!m.fs?m.max*C.limite:0;
  if(lim0&&v<=lim0){V.fere.call(this,m,{...o,dano:0,sobe:0});m.vida=lim0;return this.viraC(m,C)}
  V.fere.call(this,m,{...o,dano:m.vida-v,sobe:v<=0?o.sobe:0});m.apaga=0;
  // não perde o golpe por apanhar: só a guarda quebrada para ele
  if(m.vida>0){m.est=E;m.t=t;m.feito=f;m.vx=s*(aberto?45:12);if(aberto)m.tomou=(m.tomou||0)+o.dano}},
 quebraC(m,s){const C=CHEFES[m.tp];m.grd=0;m.nb=0;m.tomou=0;m.tm={...m.tm,tonto:m.tp==='candeia'?'tontoL':'tontoC'};m.vai('tonto');m.vx=s*80;m.fimT=C.aberto;this.som('quebra',.8);this.som('batida',.6);this.tremor=9;this.parada=.12;this.lento=.3;this.efeito('anel',m.x,-54,{d:.35,f:2});this.efeito('estrela',m.x,-60,{f:1.8});this.diz('Guarda quebrada! Bate agora')},
 viraC(m,C){m.fs=1;m.grd=C.guarda;m.nb=0;m.vai('urro');m.vx=0;this.som('urro',.8);this.tremor=11;this.parada=.1;this.cortaOlho(m.tp,C.grito,m.tp==='marreta'?'#7a2a34':'#1f5a68');const h=this.h;if(Math.abs(h.x-m.x)<90&&h.y>-30){h.vx=Math.sign(h.x-m.x||1)*260;if(!['voa','caido'].includes(h.est)&&h.y>=0)h.vai('dor');h.inv=Math.max(h.inv,.8)}
  if(m.tp==='candeia')this.reforco('fuzileiro')},
 reforco(k){const T=TROPA[k],s=Math.sign(this.h.x-BORDA[0]-(BORDA[1]-BORDA[0])/2)||1,x=s>0?BORDA[0]-14:BORDA[1]+14,m=this.marujo(x,'sabre',0);Object.assign(m,{tp:k,kv:T.kv,tm:T.tm,vida:T.vida,max:T.vida,pausa:1.4,lado:s,cer:1});if(!this.gente.includes(m))this.gente.push(m)},
 // ---------- a cabeça dele
 golpeC(m,n){const G=GOLPE_C[n],T=TROPA[m.tp];m.gc=G;m.gn=n;m.tm={...T.tm,sabre:G.tm||T.tm?.sabre||'sabre'};if(!G.tm&&m.tp==='candeia')m.tm={sabre:'sabre'};m.vai('sabre');m.lado=Math.sign(this.h.x-m.x)||m.lado},
 mandaMarujo(m,dt){const C=m.chf&&CHEFES[m.tp];if(!C||m.vida<=0||m.apaga||this.calma&&this.h.est==='calmaria')return V.mandaMarujo.call(this,m,dt);if(this.prumo>0)dt*=.42;const h=this.h,E=m.est,d=h.x-m.x,D=Math.abs(d),L=Math.sign(d)||1,r=m.fs;m.t+=dt;
  if(m.grd<C.guarda&&E!=='tonto'&&this.t-(m.grdT||-9)>2)m.grd=Math.min(C.guarda,m.grd+C.volta*dt);if(this.t-(m.grdT||0)>1.4)m.nb=0;
  if(E==='sabre'){const G=m.gc||GOLPE_C.malho;m.t+=dt*(G.ag*(r?1.1:1)-1);const u=m.t,on=u>G.ate[0]&&u<G.ate[1];m.vx=on&&G.anda?m.lado*G.anda:u>G.ate[0]-.08&&u<G.ate[0]+.05?m.lado*(G.forte?70:130):m.vx*Math.exp(-dt*10);m.x+=m.vx*dt;if(u<.3)m.lado=L;
   if(G.fura&&m.uma('av'))this.som('urro',.35);if(u>.43&&m.uma('z'))this.som(G.forte||G.fura?'pesado':'corte',.7);if(on)this.bateC(m,G);
   if(u>.5&&G.onda&&m.uma('o')){this.som('quebra',.7);this.tremor=10;const X=m.x+m.lado*60;this.efeito('trinca',X,0,{d:2.4});this.poeira(X,20,1.8);for(const s of r?[-1,1]:[m.lado])this.ondasC.push({x:X,v:s*205,t:0})}else if(u>.5&&G.forte&&m.uma('o')){this.som('batida',.5);this.tremor=Math.max(this.tremor,5);this.poeira(m.x+m.lado*58,9,1.2)}
   if(u>.5&&G.fogo&&m.uma('o')){this.som('jato',.6);const p=this.pontaDe(m)||[m.x+m.lado*50,-40];for(const k of r?[-62,0,62]:[-34,34])this.brasas.push({x:lim(h.x+h.vx*.25+k,BORDA[0],BORDA[1]),x0:p[0],y0:p[1],t:0,i:this.brasas.length})}
   if(u>G.dur){if(G.seg&&h.vida>0)this.golpeC(m,G.seg);else{m.vai('parado');m.pausa=C.pausa[r]*(.8+this.r()*.6)}}}
  else if(E==='tonto'){m.vx*=Math.exp(-dt*7);m.x+=m.vx*dt;if(m.t>m.fimT||m.tomou>C.vida*.26){m.grd=C.guarda;m.tomou=0;this.golpeC(m,'revide')}}
  else if(E==='urro'){m.vx=0;if(m.t>1.25){m.vai('parado');m.pausa=.3}}
  else if(E==='bloco'){m.vx*=Math.exp(-dt*9);m.x+=m.vx*dt;m.lado=L;if(m.t>.36)m.vai('parado')}
  else if(['parado','corre'].includes(E)){m.lado=L;m.pausa-=dt;const o=this.gente.some(q=>q!==m&&(q.est==='sabre'||q.est==='mira')&&q.vida>0);
   if(m.pausa<0&&h.vida>0&&!['voa','caido'].includes(h.est)&&!(o&&!r)){let g=C.golpes[r].filter(n=>n!==m.ulg&&(D<GOLPE_C[n].alc-6||GOLPE_C[n].longe));if(D>110)g=g.filter(n=>GOLPE_C[n].longe);if(g.length){const n=g[this.r()*g.length|0];m.ulg=n;this.golpeC(m,n);m.anima(dt);return}}
   if(D>62){m.vx=L*(r?86:66);m.x+=m.vx*dt;m.fase+=Math.abs(m.vx)*dt/(CICLO.corre*.8*(m.e||1));if(E!=='corre')m.vai('corre')}else{m.vx=0;if(E==='corre')m.vai('parado')}}
  else return m.t-=dt,V.mandaMarujo.call(this,m,dt);
  m.x=lim(m.x,BORDA[0]-10,BORDA[1]+10);m.anima(dt)},
 bateC(m,G){const h=this.h,d=(h.x-m.x)*m.lado;if(d<-10||d>G.alc||h.y<-46||h.inv>0||!m.uma('b'))return;if(G.fura&&h.est==='defesa')h.vai('parado');const T=m.t,f=m.feito;this.apanha(m,{dano:G.dano,emp:G.emp,para:.08});
  // defesa na hora certa não derruba: come um pedaço da guarda
  if(m.est==='tonto'||m.est==='dor'){const p=m.est==='tonto'?40:18;m.grd-=p;m.grdT=this.t;if(m.grd<=0)return this.quebraC(m,-m.lado);m.vai('bloco');m.vx=-m.lado*120;m.pausa=.7;this.diz(p>20?'Aparou! A guarda dele cedeu':'Braço preto: a guarda dele cede')}},
 passo(){V.passo.call(this);if(this.ondasC?.length||this.brasas?.length)this.perigos(DT*(this.prumo>0?.42:1))},
 perigos(dt){const h=this.h,livre=()=>h.inv<=0&&!['voa','caido'].includes(h.est)&&h.vida>0;
  for(const o of this.ondasC){o.t+=dt;o.x+=o.v*dt;if(this.n%4===0)this.poeira(o.x,2,.7);if(!o.f&&Math.abs(h.x-o.x)<13&&h.y>-12&&livre()){o.f=1;if(h.est==='defesa')h.vai('parado');this.apanha({lado:Math.sign(o.v),x:h.x-Math.sign(o.v)*30,vx:0,vida:9,vai(){}},{dano:1,emp:150,para:.06})}}this.ondasC=this.ondasC.filter(o=>o.t<1.15);
  for(const b of this.brasas){b.t+=dt;if(b.t>.75&&!b.c){b.c=1;this.som('batida',.35);this.poeira(b.x,5,.8)}if(b.t>.8&&b.t<3.4&&Math.abs(h.x-b.x)<15&&h.y>-16&&livre()){if(h.est==='defesa')h.vai('parado');this.apanha({lado:Math.sign(h.x-b.x)||1,x:b.x,vx:0,vida:9,vai(){}},{dano:1,emp:140,para:.05})}}this.brasas=this.brasas.filter(b=>b.t<3.8)},
 // ---------- o que se vê
 frente(x){V.frente.call(this,x);const t=this.t;x.save();x.lineJoin=x.lineCap='round';
  // brilho vermelho na arma: este não dá para defender
  for(const m of this.gente){if(!m.chf||m.vida<=0||m.est!=='sabre'||!m.gc?.fura)continue;const u=lim((m.t-.12)/.32,0,1);if(u<=0||u>=1)continue;const p=this.pontaDe(m)||[m.x,-60],s=Math.sin(u*Math.PI),X=p[0],Y=p[1]+CHAO;EFX.luz(x,X,Y,40,'255,70,40',.8*s);for(let i=0;i<6;i++){const a=i*1.047+u,l=22*s*(i%2?.6:1);this.fio(x,[0,.35,.7,1].map(k=>[X+Math.cos(a)*l*k,Y+Math.sin(a)*l*k]),4*s,'#ff5a3a')}}
  for(const o of this.ondasC||[]){const k=Math.min(1,o.t*7)*lim((1.15-o.t)*5,0,1),s=Math.sign(o.v);x.save();x.translate(o.x,CHAO+3);x.scale(s,1);for(const[a,b,w]of[[-24,11,9],[-12,19,10],[2,27,11]]){x.beginPath();x.moveTo(a-w,0);x.lineTo(a-w*.3,-b*k*.7);x.lineTo(a+w*.5,-b*k);x.lineTo(a+w,0);x.closePath();x.fillStyle='#a9774a';x.strokeStyle=TINTAM;x.lineWidth=2.4;x.fill();x.stroke();x.beginPath();x.moveTo(a+w*.4,-b*k*.86);x.lineTo(a+w*.1,-b*k*.3);x.strokeStyle='#e2b37c';x.lineWidth=1.8;x.stroke()}x.restore()}
  for(const b of this.brasas||[]){const X=b.x;if(b.t<.75){const u=b.t/.75,Y=mix(b.y0,-4,u)-Math.sin(u*Math.PI)*64,A=mix(b.x0,X,u);x.globalAlpha=.35+.5*u;x.strokeStyle='#ff5a3a';x.lineWidth=1.8;x.beginPath();x.ellipse(X,CHAO+2,16*(1.3-.3*u),4,0,0,7);x.stroke();x.globalAlpha=1;EFX.fogo(x,A,CHAO+Y+6,15,t,b.i)}else{const k=lim((b.t-.75)*8,0,1)*lim((3.8-b.t)*2.5,0,1);EFX.luz(x,X,CHAO-10,46,'255,140,50',.5*k);EFX.fogo(x,X,CHAO+4,30*k,t,b.i);EFX.fogo(x,X-9,CHAO+4,20*k,t+1,b.i+2)}}x.globalAlpha=1;x.restore()},
 barras(x,W,H){V.barras.call(this,x,W,H);const m=this.ataque&&!this.paz&&this.gente.find(m=>m.chf&&m.vida>0);if(!m)return;const C=CHEFES[m.tp],u=H/390,w=H*.42,X=W*.5-w/2,Y=H*.155+19*u,v=lim(m.grd/C.guarda,0,1),q=m.est==='tonto';x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=TINTAM;x.beginPath();x.roundRect(X-2.5*u,Y-2.5*u,w+5*u,11*u,5*u);x.fill();x.fillStyle=q?(this.n%16<8?'#ffd35c':'#fff3c8'):v<.3?'#ff9a5c':'#7db7dd';x.beginPath();x.roundRect(X,Y,Math.max(4*u,w*(q?1-lim(m.t/m.fimT,0,1):v)),6*u,3*u);x.fill();x.restore()}
});}
