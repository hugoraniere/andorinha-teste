// A caçada (infância): o siri leva a tinta e a gaivota ladra leva o pincel. Rastro, dado de olho vivo, coqueiro, chute no ar e armadilha.
// viu.c = passo da caçada: 0 procurar, 1 subir, 2 gaivota, 3 mangue, 4 armadilha, 5 pintar. Nada aqui trava: errar o dado muda a cena, não o caminho.
const COQ=640,COQH=300,FUNDO_ARM=1960,RAMO=1660,GAI=[770,1400];
// centro do tronco do coqueiro, do chão até os cocos: [altura 0..1 da imagem, x 0..1]
const TRONCO=[[1,.287],[.85,.285],[.8,.284],[.7,.296],[.6,.326],[.5,.37],[.45,.398],[.4,.43]];
const troncoX=alt=>{const v=1-(alt+15)/COQH;let i=1;while(i<TRONCO.length-1&&TRONCO[i][0]>v)i++;const[a,x]=TRONCO[i-1],[b,y]=TRONCO[i];return COQ+(mix(x,y,lim((v-a)/(b-a),0,1))-.287)*COQH*417/540};
const TOPO=150;
{const P=Fase.prototype,V={};for(const n of['zerar','heroi','poe','mira','passo','cenario','barras','fere','mandaMiudo','miudo','desenhaMiudo','venceu','chama','chamados','figura','diz','frente'])V[n]=P[n];
Object.assign(P,{
 passoC(){return this.viu.c||0},
 mapaMenina(){const m=this.mapa=fazMapa(23,0,[['praia',1500],['mata',760],['praia',760],['vila',1420]]),longe=(p,...l)=>l.every(([x,r])=>Math.abs(p.x-x)>r);
  m.P.gente=[{n:'nonato',x:TABUA-300,s:2.6,some:1}];
  m.P.perto=m.P.perto.filter(p=>ALTO[p.n]<100?longe(p,[400,70],[520,70],[COQ,60],[RAMO,60],[FUNDO_ARM,130],[TABUA,130]):longe(p,[COQ+50,250],[FUNDO_ARM,110],[TABUA-40,170])&&p.n!=='placa');
  m.P.perto.push({n:'palmeira',x:COQ+.213*COQH*417/540,k:COQH/ALTO.palmeira},{n:'flores',x:400,k:1},{n:'pedras',x:520,k:1},{n:'mangue',x:FUNDO_ARM-170,k:1},{n:'mangue',x:FUNDO_ARM+250,k:1.05,vira:1},{n:'tronco',x:FUNDO_ARM+150,k:1.1},{n:'samambaia',x:FUNDO_ARM-95,k:1.1},{n:'samambaia',x:FUNDO_ARM+30,k:.9});
  m.P.perto.sort((a,b)=>(ALTO[b.n]>120)-(ALTO[a.n]>120)||a.x-b.x);m.P.frente=m.P.frente.filter(p=>longe(p,[COQ*PL.frente,330],[FUNDO_ARM*PL.frente,380],[TABUA*PL.frente,420]));
  const c=this.passoC();m.E=[{id:'gai',x:905,mi:1,calado:1,ondas:[['gaivota']]},{id:'arm',x:1e6,mi:1,calado:1,ondas:[['siri','siri'],['siri','siri','siri'],['ladrao']]}];m.E[0].feito=c!==2;MUNDO=m.larg;BORDA[0]=10;BORDA[1]=MUNDO-10;this.lugar=null},
 zerar(){this.dado=this.gai=this.lad=this.cai=null;this.cocos=[];this.olhou={};V.zerar.call(this);if(this.passoH<0&&this.viu.inf){const c=this.passoC(),h=this.h;h.x=[lim(this.salvo||200,200,COQ-60),COQ-60,840,1500,1740,TABUA-160][c];if(c===2)this.poeGaivota();if(c===1)this.ladNoCoqueiro();if(c===4)this.poeLadrao()}},
 ladNoCoqueiro(){this.lad={x:troncoX(TOPO)+2,y:-TOPO-44,lado:-1,q:'parado'}},
 poeGaivota(){this.gai={x:930,y:0,lado:-1,q:'pousa',pincel:1}},
 poeLadrao(){this.lad={x:FUNDO_ARM+148,y:-36,lado:-1,q:'danca'}},
 // ---------- começo: cada ladrão tem o seu motivo, e os dois já estão na praia
 *menina(){const h=this.h;this.troca={t:this.t-.36,ok:1};this.quadro=null;h.x=70;this.titulo={t:this.t+.3,a:'A Andorinha',b:'Fase 1'};this.gai={x:268,y:0,lado:-1,q:'pousa'};this.guia={D:1};yield()=>h.x>180;this.guia={};yield 1.6;
  yield this.fala([['jan','Três luas é muito tempo.','triste'],['jan','Vou pintar uma andorinha bem grande. Aí ela acha a praia de longe!','riso'],['jan','E tu, dona gaivota, nem vem. Pincel não é meia.','foco']]);
  this.lad={x:h.x+300,y:0,lado:-1,q:'corre',al:[h.x+30,0],v:230};yield()=>!this.lad.al;this.som('esquiva',.8);this.lad.pote=1;this.poeira(h.x+30,8,1);h.vai('dor');yield .35;
  this.lad.lado=1;this.lad.al=[COQ+40,0];this.lad.v=175;this.gai.q='voa';this.gai.al=[h.x+30,-30];this.gai.v=150;yield()=>!this.gai.al;this.gai.lado=-1;yield .22;this.gai.pincel=1;this.som('estica',.6);this.gai.lado=1;this.gai.al=[h.x+420,-210];this.gai.v=230;h.lado=1;yield .3;
  yield this.fala([['jan','Ei! A minha TINTA!','grito'],['jan','E o meu PINCEL! Ladra de meia!','grito']]);yield .4;this.gai=this.lad=null;
  yield this.fala([['jan','Ele está pingando azul. É só seguir as gotas.','foco']]);this.viu.inf=1;this.viu.c=0;this.salvo=h.x;this.guarda()},
 // ---------- o dado mora em ficha.js (rola); aqui ele ganha +1 a cada vez que ela já procurou
 *procura(q){const n=this.olhou.n||0,certo=q==='coqueiro';this.h.lado=q==='coqueiro'?1:this.h.lado;this.procurando=this.t;const ok=certo||(yield*this.rola(4,n));this.procurando=0;this.olhou.n=n+1;
  if(!ok){yield this.fala([q==='flores'?['jan',n?'Outra joaninha. Oi, outra joaninha.':'Uma joaninha. Oi, joaninha.','riso']:['jan',n?'Pedra. Pedra. Outra pedra.':'Um tatuí. Tu viu um siri? Não? Tá.','calma']]);this.dizC='Procura de novo: agora o dado ganha +'+(n+1);this.dizT=this.t;return}
  this.viu.c=1;this.salvo=this.h.x;this.guarda();this.ladNoCoqueiro();this.brilhaT=this.t;yield this.fala([['jan',certo?'Tem azul no tronco! Ele subiu aqui!':'A gota aqui tem pontinha. Aponta para o coqueiro!','riso'],['jan','Siri que sobe em árvore. Essa é nova.','foco']])},
 *ramo(){this.procurando=this.t;const ok=yield*this.rola(4,1);this.procurando=0;this.viu.esperta=ok?1:0;this.viu.c=4;this.salvo=this.h.x;this.guarda();this.poeLadrao();this.brilhaT=this.t;
  yield this.fala(ok?[['jan','Uma, duas, três... são MUITAS patinhas.','susto'],['jan','É armadilha. Então quem vai dar susto sou eu.','foco']]:[['jan','Patinha para lá, patinha para cá. É ele!','riso'],['jan','Um siri só. Moleza.','riso']])},
 pontosC(){const c=this.passoC(),L=(x,y,t,f)=>({x,y,t,f:()=>{this.cena=f()}});if(c===0)return[L(400,-52,'Olhar',()=>this.procura('flores')),L(520,-56,'Olhar',()=>this.procura('pedras')),L(COQ-16,-80,'Olhar',()=>this.procura('coqueiro'))];
  if(c===1)return[{x:COQ-16,y:-84,t:'Subir',f:()=>this.sobe()}];if(c===3)return[L(RAMO,-50,'Olhar',()=>this.ramo())];return c>=5&&!this.pintando?[{x:TABUA-30,t:'Pintar',y:-84,f:()=>{this.cena=this.pinta()}}]:[]},
 chama(a){return a.t==='Olhar'||a.t==='Subir'||V.chama.call(this,a)},
 metaC(){return['Procura para onde o siri foi','Sobe no coqueiro atrás do siri','Pega o pincel da gaivota','Segue as gotas até o mangue','Acha o siri da tinta','Pinta a andorinha na tábua'][this.passoC()]},
 limC(){return[COQ+110,COQ+110,GAI[1]+20,RAMO+40,FUNDO_ARM+130,TABUA+40][this.passoC()]},
 avisoC(){return['A gota some por aqui. Vou olhar direito.','Ele está lá em cima. Eu ouvi a patinha.','Sem pincel não tem andorinha.','Tem rastro no chão. Melhor olhar.','',''][this.passoC()]},
 // ---------- subir no coqueiro: para cima sobe, para os lados troca de lado, coco derruba um pedaço
 sobe(){const h=this.h;h.esc={a:4,f:0,l:-1,cair:0};h.vx=0;h.vy=0;h.vai('escala');this.cocoT=this.t+1.3;this.dizC='Segura para cima. Coco caindo? Troca de lado!';this.dizT=this.t+1.5;this.som('passo')},
 escala(h,o,dt){const e=h.esc,b=o.W||o.P||o.J,d=(o.D?1:0)-(o.A?1:0);h.t+=dt;h.ant=o;e.cair=Math.max(0,e.cair-dt);
  if(!this.cena&&!this.conv){if(d&&d!==e.d){const l=-d===e.l?d:e.l;if(l!==e.l){e.l=l;this.som('esquiva',.5)}}e.d=d;const v=e.cair>0?-150:b?46:o.S?-80:0;e.a+=v*dt;if(v>0){const k=Math.floor(e.f*2);e.f+=v*dt/26;if(Math.floor(e.f*2)!==k)this.som('passo',.6)}else if(v<0)e.f-=dt*3;
   if(e.a<=0){h.esc=null;h.y=0;h.x=COQ-26;h.lado=1;h.vai('parado');return}
   if(this.t>this.cocoT&&e.a<TOPO-34){const l=e.l;this.cocos.push({l,a:TOPO+16,v:0,t:this.t});this.cocoT=this.t+1.9}
   if(e.a>=TOPO){e.a=TOPO;this.cena=this.vista_()}}
  e.x=(e.x??e.l)+(e.l-(e.x??e.l))*(1-Math.exp(-dt*16));h.y=-e.a;h.x=troncoX(e.a)+e.x*13;h.lado=-e.l;h.vx=h.vy=0;h.anima(dt,this)},
 andaCocos(){const h=this.h;for(const c of this.cocos){if(this.t-c.t<.55)continue;c.v+=560*DT;c.a-=c.v*DT;if(h.esc&&!h.esc.cair&&c.l===h.esc.l&&!c.b&&Math.abs(c.a-h.esc.a-30)<20){c.b=1;c.v=-90;c.fora=1;h.esc.cair=.34;this.som('bate',.8);this.efeito('estrela',h.x,h.y-44,{d:.15,f:1});this.tremor=4;this.cocoT=this.t+1.5}if(c.a<0&&!c.q){c.q=1;c.v=-110;c.a=1;c.fora=1;this.som('batida',.3);this.poeira(troncoX(0)+c.l*20,6,.7)}if(c.fora)c.dx=(c.dx||0)+DT*46}this.cocos=this.cocos.filter(c=>c.a>-1&&this.t-c.t<5)},
 *vista_(){const h=this.h;this.dizC=0;h.lado=1;this.alto=1;yield .3;if(this.lad){this.som('esquiva',.8);this.lad.pote=1;this.lad.lado=1;this.lad.q='corre';this.lad.al=[COQ+190,0];this.lad.v=300;yield()=>!this.lad.al;this.poeira(this.lad.x,9,1);this.lad.al=[COQ+520,0];this.lad.v=210}
  this.poeGaivota();yield 1.1;yield this.fala([['jan','Ele pulou! Foi para o mangue.','susto'],['jan','E a ladra de meia está ali. Com o meu pincel!','foco']]);this.lad=null;this.viu.c=2;this.mapa.E[0].feito=0;this.salvo=COQ+130;this.guarda();
  h.esc=null;h.vy=-150;h.vx=150;h.vai('pulo');this.guia={D:1};yield()=>h.y>=0;this.alto=0;this.guia={};yield .2},
 // ---------- gaivota: nunca ataca. Foge, cansa, e só um golpe no ar alcança
 miudo(tipo,i){if(tipo==='gaivota'){const g=this.gai||{x:this.h.x+110,y:0};V.miudo.call(this,'gaivota',i);const m=this.gente.at(-1);Object.assign(m,{foge:1,vida:3,max:3,x:g.x,y:g.y-1,lado:1,folego:1.5});m.vai('plana');this.gai=null;this.som('estica',.6);this.dica='Ela voa alto. Pula e bate no ar!';return}
  V.miudo.call(this,'siri',i);const m=this.gente.at(-1);m.y-=i*18;if(tipo==='ladrao'){Object.assign(m,{gr:1.55,pote:1,vida:9,max:9,pausa:1.1});this.lad=null;this.tremor=5}else if(this.viu.esperta&&this.luta?.i===0){m.pausa=2.6}},
 mandaMiudo(m,dt){if(!m.foge)return V.mandaMiudo.call(this,m,dt);const h=this.h,d=m.x-h.x,D=Math.abs(d),ar=h.y<-8;m.t+=dt;m.fase+=dt;
  if(m.est==='dor'){m.vx*=Math.exp(-dt*3);if(m.t>.35){m.vai('plana');m.dir=-Math.sign(d)||1;m.passa=.75;m.folego=1.5}}
  else{m.folego-=dt;const cansada=m.folego<0;if(m.folego<-1.7)m.folego=1.3+this.r();if(m.passa>0)m.passa-=dt;else m.dir=Math.sign(d)||1;if(m.x>GAI[1]-34&&m.dir>0||m.x<GAI[0]+34&&m.dir<0){if(D<110&&!cansada){m.dir*=-1;m.passa=.9}}
   const v=m.passa>0?215:ar?26:cansada?22:D<120?168:0;m.vx+=(m.dir*v-m.vx)*(1-Math.exp(-dt*6));m.cansada=cansada&&!(m.passa>0);const Y=(m.passa>0?-112:m.cansada?-62:-80)+Math.sin(this.t*4)*4;m.y+=(Y-m.y)*(1-Math.exp(-dt*5));if(Math.abs(m.vx)>40)m.lado=Math.sign(m.vx);else if(m.cansada)m.lado=-Math.sign(d)||1}
  m.x=lim(m.x+m.vx*dt,GAI[0]+10,GAI[1]-10);m.anima(dt)},
 fere(m,o){if(!m.foge)return V.fere.call(this,m,o);const h=this.h;if(h.y>-8){if(this.t-(this.altoT||-9)>1.6){this.altoT=this.t;this.diz('Muito alto! Pula antes de bater')}return}
  if(m.est==='dor'||m.passa>0&&m.t<.2)return;m.vida--;m.clarao=.05;m.baque=this.t;m.vx=o.emp*.5;m.vai('dor');this.som('bate',.8);this.som('estica',.7);this.efeito('estrela',m.x,m.y-12,{d:.14,f:1});this.tremor=3;for(let i=0;i<5;i++)(this.penas||(this.penas=[])).push({x:m.x,y:m.y-10,vx:(this.r()-.5)*90,t:this.t+i*.02,s:this.r()*6});
  if(m.vida<=0){this.gente=this.gente.filter(q=>q!==m);this.gai={x:m.x,y:m.y,lado:1,q:'voa',al:[m.x+420,-300],v:240};this.cai={x:m.x,y:m.y,t:this.t}}else this.diz(m.vida>1?'Quase soltou!':'Mais um!')},
 desenhaMiudo(x,m,cor){if(m.gr){x.save();x.translate(m.x,CHAO);x.scale(m.gr,m.gr);x.translate(-m.x,-CHAO);if(m.pote&&!['voa','caido'].includes(m.est))this.peca(x,'pote0',m.x,CHAO+m.y-19,.075,Math.sin(this.t*9)*.06);V.desenhaMiudo.call(this,x,m,cor);x.restore()}else V.desenhaMiudo.call(this,x,m,cor);
  if(m.foge&&cor!=='p'){this.pincel(x,m.x+m.lado*17,CHAO+m.y-10,m.lado);if(m.cansada)for(let i=0;i<2;i++){const u=(this.t*1.6+i*.5)%1;x.globalAlpha=1-u;x.fillStyle='#7fc4f0';x.strokeStyle=TINTAM;x.lineWidth=.8;x.beginPath();x.arc(m.x-m.lado*(6+u*10),CHAO+m.y-28-u*8,2,0,7);x.fill();x.stroke();x.globalAlpha=1}}},
 pincel(x,X,Y,l,r=0){x.save();x.translate(X,Y);x.scale(l,1);x.rotate(r+.25);x.lineCap='round';for(const[c,w]of[[TINTAM,4],['#a4683a',2.2]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(-11,0);x.lineTo(7,0);x.stroke()}x.fillStyle='#3f86d8';x.strokeStyle=TINTAM;x.lineWidth=1;x.beginPath();x.moveTo(6,-2.6);x.quadraticCurveTo(12,-3,15,0);x.quadraticCurveTo(12,3,6,2.6);x.closePath();x.fill();x.stroke();x.restore()},
 // ---------- fim de cada pedaço
 venceu(e){if(e.id!=='gai'&&e.id!=='arm')return V.venceu.call(this,e);this.salvo=this.h.x;this.dica=null;if(e.id==='gai')this.cena=this.posGaivota();else{this.potes=2;this.pote={c:0,x:this.h.x+this.h.lado*46,t:this.t};this.cena=this.posArm()}},
 *posGaivota(){const h=this.h,c=this.cai;if(c){const x=c.x;yield*this.vaiAte(lim(x-Math.sign(x-h.x)*14,GAI[0],GAI[1]));this.cai=null;this.som('moeda');this.efeito('anel',h.x,-26,{d:.3,f:.8})}this.viu.c=3;this.guarda();h.lado=1;yield this.fala([['jan','Meu pincel! A meia pode ficar.','riso'],['jan','Agora a tinta. As gotas vão para o mangue.','foco']]);this.brilhaT=this.t},
 *armadilha(){const h=this.h,ok=this.viu.esperta,e=this.mapa.E[1];this.guia={D:1};yield()=>h.x>FUNDO_ARM-46;this.guia={};h.lado=1;yield .4;if(!this.lad)this.poeLadrao();
  yield this.fala([['jan','Achei! Devolve a minha tinta!','grito']]);this.olhosT=this.t;this.som('urro',.35);yield 1.5;h.lado=-1;yield .4;h.lado=1;
  yield this.fala(ok?[['jan','Eu contei as patinhas. Podem sair!','foco']]:[['jan','Por que tem tanto olho no mato?','susto'],['jan','Ah. Era armadilha.','foco']]);e.x=h.x;if(this.lad){this.lad.al=[FUNDO_ARM+126,-104];this.lad.v=150}this.dicaC=this.t;this.dica=ok?'Eles não te viram. Bate primeiro!':'Eles caem dos dois lados!'},
 *posArm(){const h=this.h;this.olhosT=0;yield 1.4;this.viu.c=5;this.potes=3;this.guarda();yield this.fala([['jan','Tinta: tenho. Pincel: tenho.','riso'],['jan','Agora sim. A andorinha!','riso']]);this.troca={t:this.t,f:()=>{h.x=TABUA-190;h.lado=1;h.vx=0;this.vis=null;this.salvo=h.x;this.guarda()}};yield 1},
 // ---------- ligações com o resto da fase
 boba(){return this.passoH<0&&!this.treino},
 diz(n){V.diz.call(this,this.boba()&&NOME_BOBO[n]||n)},
 frente(x){if(this.boba())this.arcos=[];V.frente.call(this,x)},
 // bundada: ela vira de costas para bater
 figura(x,q,cor){const v=q===this.h&&this.boba()&&q.est==='cotov'&&q.t<.3;if(v)q.lado*=-1;V.figura.call(this,x,q,cor);if(v)q.lado*=-1},
 chamados(x,W,H){if(!this.h.esc)V.chamados.call(this,x,W,H)},
 heroi(h,o,dt){if(h.esc)return this.escala(h,this.conv||this.troca?{}:o,dt);V.heroi.call(this,h,o,dt)},
 poe(q,eu,p,dt){if(eu&&q.esc){const s=S_(q.esc.f*Math.PI*2);p=q.esc.cair>0?{...PH.sossego,cara:'susto',inc:-.1,mx:210,my:-1000,lx:230,ly:-1040,px:150,py:-300,fx:190,fy:-220,pa:-.5,fa:-.5}:{...PH.sossego,cara:this.conv?'calma':'foco',y:-565+s*8,inc:.1,cab:-.16,mx:225,my:-930+s*120,ma:-.6,lx:245,ly:-930-s*120,la:-.6,px:190,py:-270-s*75,pa:-.45,fx:170,fy:-270+s*75,fa:-.45}}
  if(eu&&this.boba()&&BOBO[q.est]){const g=GOLPES[q.est],k=q.t<g.ate[0]?0:q.t<=Math.min(g.ate[1],.3)+.06?1:2;p={...PH.guarda,...BOBO[q.est](q.t,k)}}
  if(eu&&this.procurando&&!this.conv){const u=S_((this.t-this.procurando)*5);p={...PH.baixo,cara:'foco',cab:-.05+u*.12,lx:240,ly:-900,la:-.9}}return V.poe.call(this,q,eu,p,dt)},
 mira(al){V.mira.call(this,al);if(DEDO&&!this.paz&&!this.dentro)al.x+=al.H*.2;if(this.passoH>=0)return;const h=this.h;if(h.esc||this.alto){al.H=this.alto?345:255;al.x=this.alto?COQ+200:COQ+30}else if(this.luta?.e.id==='gai')al.H=Math.max(al.H,205);else if(this.luta?.e.id==='arm'||this.olhosT)al.H=Math.max(al.H,195);
  // na armadilha a câmera guarda todos os siris na parte livre da tela, entre o joystick e os botões
  if(this.luta?.e.id==='arm'&&!this.cena){const X=[h.x,...this.vivos().map(m=>lim(m.x,h.x-200,h.x+200))],a=Math.min(...X),b=Math.max(...X);al.H=lim((b-a+70)/1.16,195,250);al.x=(a+b)/2+(DEDO?al.H*.14:0)}},
 passo(){V.passo.call(this);if(this.dicaC&&this.t-this.dicaC>4){this.dicaC=0;this.dica=null}if(this.passoH>=0)return;if(this.boba())this.riscos=[];const h=this.h,c=this.passoC();for(const a of[this.gai,this.lad])if(a?.al){const dx=a.al[0]-a.x,dy=a.al[1]-a.y,D=Math.hypot(dx,dy),v=a.v*DT;if(D<=v){a.x=a.al[0];a.y=a.al[1];a.al=null}else{a.x+=dx/D*v;a.y+=dy/D*v}}
  this.andaCocos();if(this.cai&&this.cai.y<0){this.cai.vy=(this.cai.vy||-60)+500*DT;this.cai.y=Math.min(0,this.cai.y+this.cai.vy*DT);if(this.cai.y===0)this.som('passo',.8)}if(this.penas)this.penas=this.penas.filter(p=>this.t-p.t<1.6);
  if(this.luta?.e.id==='gai'&&!this.luta.fim){BORDA[0]=GAI[0]-40;BORDA[1]=GAI[1]+10}
  if(c===4&&this.paz&&!this.luta&&!this.cena&&!this.conv&&this.mapa.E[1].x>1e5&&h.x>FUNDO_ARM-120)this.cena=this.armadilha()},
 ator(x,a,n,k,dy=0,r=0,sy=1){const[A,B,w,h]=ARTE.fase.q[n];x.save();x.translate(a.x,CHAO+a.y+dy);x.scale(-a.lado*k,k*sy);x.rotate(r);x.drawImage(ARTE.fase.i,A,B,w,h,-w/2,-h,w,h);x.restore()},
 gota(x,X,Y,r,s){const f=sorteio(s);x.beginPath();x.ellipse(X,Y,r,r*.42,0,0,7);x.fill();x.stroke();for(let i=0;i<2;i++){x.beginPath();x.ellipse(X+(f()-.5)*r*4,Y+(f()-.5)*r,r*.3,r*.16,0,0,7);x.fill()}},
 rastro(x){const c=this.passoC(),h=this.h,t=this.t;if(!this.viu.inf&&!this.lad?.pote)return;const g=[];for(let X=235;X<372;X+=22)g.push([X,1]);if(c>=1)for(let X=392;X<COQ-20;X+=26)g.push([X,1]);if(c>=2)for(let X=COQ+190;X<1500;X+=46)g.push([X,c>=3?1:.4]);if(c>=3)for(let X=1500;X<RAMO-10;X+=26)g.push([X,1]);if(c>=4)for(let X=RAMO+20;X<FUNDO_ARM+70;X+=24)g.push([X,1]);
  const b=t-(this.brilhaT??-9);x.fillStyle='#3f86d8';x.strokeStyle='#1d4d86';x.lineWidth=.7;for(const[X,a]of g){if(!this.viu.inf&&X>this.lad.x-8)continue;const o=lim((b*420-Math.abs(X-h.x))/60,0,1)*lim(3.2-b,0,1);x.globalAlpha=a*.92;this.gota(x,X,CHAO-1+S_(X)*3,2.7+S_(X*3)*.7+o*1.6,X|0)}x.globalAlpha=1;
  // patinhas em volta das gotas, na entrada do mangue: quem olha bem vê que são muitas
  if(c>=3){x.strokeStyle='rgba(70,40,20,.55)';x.lineWidth=1;const f=sorteio(5);for(let i=0;i<46;i++){const X=RAMO-60+f()*330,Y=CHAO-5+f()*9;x.beginPath();x.moveTo(X,Y);x.lineTo(X+2.4,Y+1.6);x.moveTo(X+4,Y);x.lineTo(X+2.8,Y+1.6);x.stroke()}}
  if(c===1||c===0&&Math.abs(h.x-COQ)<70)for(let a=16;a<TOPO;a+=19){const X=troncoX(a)+S_(a)*4;x.fillStyle='#3f86d8';x.strokeStyle='#1d4d86';x.lineWidth=.6;x.beginPath();x.ellipse(X,CHAO-15-a,2.4+S_(a*2)*.9,3.4+S_(a*5)*1.4,S_(a)*.6,0,7);x.fill();x.stroke()}},
 olhos(x){const c=this.passoC();if(c!==4&&!this.olhosT)return;const t=this.t,u=this.olhosT?lim((t-this.olhosT)*2,0,1):0;if(this.luta&&!u)return;const f=sorteio(9);for(let i=0;i<9;i++){const X=FUNDO_ARM-190+i*46+(f()-.5)*18,Y=CHAO-25-f()*9-(i%3===2?16:0),p=f()*6,v=Math.max(u>i/12?1:0,i%3===1?.6*lim(1-(X-this.h.x-40)/120,0,1):0);if(v<.05)continue;x.globalAlpha=v*(this.luta?.4:.92);const[A,B,w,h]=ARTE.fase.q.siri,k=.13,sob=(1-Math.min(1,v))*9-Math.max(0,S_(t*3+p))*2;x.drawImage(ARTE.fase.sombra,A,B,w,h,X-w*k/2,Y-h*k/2+sob,w*k,h*k)}x.globalAlpha=1},
 cenario(x,X0,Y0,e,W,H){V.cenario.call(this,x,X0,Y0,e,W,H);if(this.passoH>=0||this.treino||this.quadro)return;const t=this.t;this.rastro(x);this.olhos(x);
  for(const c of this.cocos){const X=troncoX(Math.max(0,c.a))+c.l*(13+(c.dx||0)),q=t-c.t,Y=CHAO-15-c.a,tr=q<.55?S_(t*60)*1.6:0;x.save();x.translate(X+tr,Y);x.rotate(c.fora?q*7:0);x.fillStyle='#8a5a32';x.strokeStyle=TINTAM;x.lineWidth=1.6;x.beginPath();x.ellipse(0,0,7,8,0,0,7);x.fill();x.stroke();x.fillStyle='#b98450';x.beginPath();x.ellipse(-2,-3,2,2.6,.4,0,7);x.fill();x.restore();if(q<.55){x.font='900 15px Painel,system-ui';x.textAlign='center';x.lineWidth=3.4;x.strokeStyle=TINTAM;x.fillStyle='#ff6a4a';x.strokeText('!',X,Y+24);x.fillText('!',X,Y+24);x.textAlign='left'}}
  const L=this.lad;if(L){const co=L.q==='corre',s=S_(t*32),dy=co?-Math.abs(S_(t*16))*5:L.q==='danca'?-Math.abs(S_(t*7))*7:0,g=L.q==='danca'?1.35:1;this.ator(x,L,'siri',.115*g,dy,co?s*.1:S_(t*7)*.08);if(L.pote||this.viu.inf)this.peca(x,'pote0',L.x,CHAO+L.y-21*g+dy,.085*g,s*(co?.14:.05))}
  const G=this.gai;if(G){const v=G.q==='voa';if(v)this.ator(x,G,'gaiV',.12,S_(t*15)*-2.5,0,1+S_(t*15)*.2);else this.ator(x,G,'gaiP',.12,0,0,1+S_(t*3)*.02);if(G.pincel)this.pincel(x,G.x+G.lado*17,CHAO+G.y-(v?11:23),G.lado)}
  if(!this.viu.inf&&!this.lad?.al&&!(G&&G.pincel)&&(G||this.titulo))this.pincel(x,this.h.x+this.h.lado*11,CHAO-21,this.h.lado,-.7);
  if(this.cai)this.pincel(x,this.cai.x,CHAO+this.cai.y-3,1,this.cai.y<0?t*9:-.25);
  for(const p of this.penas||[]){const u=t-p.t;if(u<0)continue;x.globalAlpha=lim(1.6-u,0,1);x.save();x.translate(p.x+p.vx*(1-Math.exp(-u*2)),Math.min(CHAO,CHAO+p.y+u*22));x.rotate(S_(u*5+p.s));x.fillStyle='#fffdf4';x.strokeStyle=TINTAM;x.lineWidth=.8;x.beginPath();x.ellipse(0,0,5,1.8,0,0,7);x.fill();x.stroke();x.restore()}x.globalAlpha=1},
 barras(x,W,H){V.barras.call(this,x,W,H);x.setTransform(1,0,0,1,0,0);if(this.passoH>=0)return;
  if(this.dizC&&this.t-this.dizT<4.2&&!this.conv&&!this.dado&&!this.troca){x.globalAlpha=lim((4.2-(this.t-this.dizT))*2,0,1);this.faixaDica(x,this.dizC,W/2,H*.135,H);x.globalAlpha=1}}});
// tempo do golpe, parte (0 prepara, 1 bate, 2 se recompõe)
const BOBO={
 s1:(t,k)=>k===0?{cara:'susto',inc:-.2,lx:-40,ly:-1090,la:-1,aberta:1,mx:-120,my:-560}:k===1?{cara:'riso',fecha:1,pisca:1,inc:.5,cab:.22,fx:-330,fy:-330,fa:.9,lx:430,ly:-600,la:.5,aberta:1,mx:-240,my:-760}:{cara:'calma',inc:.1,lx:250,ly:-540,aberta:1},
 s2:(t,k)=>{const a=t*30;return{cara:'susto',inc:.2+S_(a*.5)*.25,cab:-.12,lx:150+Math.cos(a)*270,ly:-760+S_(a)*290,la:a,aberta:1,mx:150-Math.cos(a)*270,my:-760-S_(a)*290,ma:a,px:190,fx:-190}},
 cotov:(t,k)=>k===0?{cara:'riso',x:60,y:-520,inc:.3,mx:220,my:-560,lx:240,ly:-540}:{cara:'riso',x:-190,y:-430,inc:.86,cab:-.35,mx:270,my:-430,lx:310,ly:-410,px:120,py:-118,fx:10,fy:-118},
 c1:(t,k)=>k===0?{cara:'foco',inc:.15,px:-200,py:-300,pa:.7}:k===1?{cara:'susto',inc:-.5,cab:.16,px:440,py:-400,pa:-.9,fx:-30,fy:-118,mx:-260,my:-1010,lx:120,ly:-1100,aberta:1}:{cara:'susto',inc:S_(t*26)*.3,px:120,py:-200,fx:-40,mx:-330,my:-820+S_(t*30)*120,lx:330,ly:-820-S_(t*30)*120,aberta:1},
 arSoco:(t,k)=>({cara:'riso',pisca:k===1?1:0,inc:.4,lx:k?420:40,ly:k?-600:-1100,aberta:1,mx:-260,my:-900,px:-120,py:-330,fx:-200,fy:-260}),
 arChute:(t,k)=>({cara:'susto',inc:k?-.55:.3,cab:.2,px:k?410:120,py:k?-470:-420,pa:-.8,fx:k?380:60,fy:k?-380:-360,fa:-.8,mx:-230,my:-1010,lx:60,ly:-1120,aberta:1}),
 mergulho:t=>({cara:'riso',pisca:1,y:-470,inc:.62+S_(t*20)*.2,cab:.15,px:170,py:-440,pa:-.5,fx:130,fy:-400,fa:-.5,mx:210,my:-430,lx:230,ly:-470})};
BOBO.s3=BOBO.chuteCima=BOBO.c1;BOBO.gancho=BOBO.s2;BOBO.arCima=BOBO.arSoco;
const NOME_BOBO={Soco:'Tapinha',Cruzado:'Moinho',Cotovelo:'Bundada','Chute reto':'Chutinho','Chute que derruba':'Chutão!','Chute para cima':'Chuta o céu'};for(const[k,n]of[['arSoco','Tapa voador'],['arChute','Chute voador'],['arCima','Tapa no alto'],['mergulho','Bombinha'],['rasteira','Rasteirinha']])NOME_BOBO[NOMES[k]]=n;
// piloto: joga a caçada só apertando botão
const base=pilotoFase;pilotoFase=()=>{const j=jogo,h=j.h,o={},p=j.pil||(j.pil={prox:0,n:0});if(!(j.passoH<0)||j.conv||j.cena||j.troca)return base();const c=j.passoC();
 if(h.esc){o.W=1;const k=j.cocos.find(k=>!k.fora&&k.l===h.esc.l&&k.a>h.esc.a);if(k)o[k.l<0?'D':'A']=1;return o}
 if(j.paz&&!j.luta){const toca=x=>{if(Math.abs(h.x-x)<14){if(j.t>p.prox){p.prox=j.t+.4;o.J=1}}else o[h.x<x?'D':'A']=1;return o};if(c===0)return toca((j.olhou.n||0)%2?520:400);if(c===1)return toca(COQ-16);if(c===3)return toca(RAMO);if(c===5)return toca(TABUA-30);o.D=1;return o}
 const g=j.gente.find(m=>m.foge&&m.vida>0);if(!g)return base();const d=g.x-h.x;if(h.y<-1){if(d*h.lado<0)o[d>0?'D':'A']=1;else if(Math.abs(d)>30)o[d>0?'D':'A']=1;if(h.y<-34&&Math.abs(d)<52&&!GOLPES[h.est]&&j.n%4===0)o.E=1;return o}if(Math.abs(d)<58&&(d*h.lado>0)&&g.passa<=0|0||Math.abs(d)<58&&g.cansada)o.P=j.n%6<3?1:0;o[d>0?'D':'A']=1;return o}}
