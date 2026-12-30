// Fase 2, rascunho jogável: os Corta-Corda atacam a vila, a Guarda do Farol chega e toma ela por pirata. Roteiro em FASE2.md.
// Tropa nova = uma linha aqui e uma em KIT.TIPOS (kit.js). alc = até onde a arma chega; ag = pressa do golpe; vel = pressa do passo.
Object.assign(PM,{recuaA:pm({x:-50,y:-405,inc:-.12,cab:.1,tor:-.5,mx:-60,my:-560,ma:0,arma:-.06,lx:240,ly:-560}),estocaA:pm({x:90,y:-370,inc:.34,cab:-.18,tor:.9,mx:400,my:-560,ma:0,arma:.03,lx:220,ly:-480,px:270,fx:-210,fy:-100,fa:.2,cara:'forca'}),
 armaF:pm({x:-40,y:-385,inc:-.08,cab:.08,tor:-.6,mx:-255,my:-800,ma:-.2,ms:-1,arma:-2,lx:250,ly:-560}),riscaF:pm({x:80,y:-370,inc:.4,cab:-.2,tor:.9,mx:390,my:-470,arma:.25,lx:80,ly:-560,px:230,fx:-200,fy:-100,fa:.2,cara:'forca'})});
Object.assign(PM,{
 // malho: sai do ombro, passa por cima da cabeça e crava no chão com as duas mãos
 ergueM:pm({x:-56,y:-405,inc:-.24,cab:.16,tor:-.4,mx:-330,my:-690,ms:-1,arma:-3.75,px:130,fx:-170,cara:'forca'}),desceM:pm({x:86,y:-318,inc:.62,cab:-.3,tor:.7,mx:350,my:-330,arma:.62,px:250,fx:-200,fy:-104,fa:.2,cara:'grito'}),
 // croque: estica rente e puxa de volta
 recuaG:pm({x:-80,y:-395,inc:-.24,cab:.2,tor:-.9,mx:-110,my:-600,arma:-.55,vara:.7,px:120,fx:-180}),estica:pm({x:96,y:-360,inc:.36,cab:-.18,tor:.8,mx:380,my:-520,arma:.06,px:270,fx:-200,fy:-104,fa:.2,cara:'forca'}),fisga:pm({x:-40,y:-385,inc:-.2,cab:.05,tor:-.3,mx:110,my:-500,arma:-.2,px:170,fx:-200,cara:'forca'}),
 // tiro: coronha no ombro, mira, coice; depois a vareta desce pelo cano
 miraM:pm({x:-14,y:-392,inc:.08,cab:.12,tor:.35,mx:165,my:-618,ma:0,arma:0,px:185,fx:-180}),coiceM:pm({x:-62,y:-398,inc:-.14,cab:.02,tor:0,mx:96,my:-650,arma:-.2,px:170,fx:-200,cara:'forca'}),
 varaA:pm({x:-10,y:-350,inc:.12,cab:.14,mx:235,my:-385,arma:-1.25,vara:1.1,px:170,fx:-190}),varaB:pm({x:-10,y:-342,inc:.18,cab:.2,mx:235,my:-370,arma:-1.25,vara:.6,px:170,fx:-190}),
 miraG:pm({x:16,y:-396,inc:.02,cab:.02,tor:.8,mx:430,my:-640,arma:0,lx:40,ly:-440,px:190,fx:-150}),coiceG:pm({x:-30,y:-400,inc:-.16,tor:.4,mx:330,my:-800,arma:-.95,lx:60,ly:-460,px:160,fx:-180,cara:'forca'}),
 cargaG:pm({x:0,y:-372,inc:.2,cab:.18,mx:225,my:-440,arma:-.95,lx:330,ly:-600,px:160,fx:-170}),cargaH:pm({x:0,y:-366,inc:.24,cab:.22,mx:225,my:-430,arma:-.95,lx:300,ly:-530,px:160,fx:-170})});
const VARA=(a,b,d)=>[[.18,a],...[1,2,3,4].flatMap(i=>[[d*(i*.2-.02),b,2],[d*(i*.2+.09),a]]),[d,'guarda']];
Object.assign(TM,{malha:[[.24,'ergueM'],[.465,'ergueM'],[.515,'desceM',2],[.76,'desceM'],[1,'guarda']],croca:[[.22,'recuaG'],[.46,'recuaG'],[.505,'estica',2],[.58,'estica'],[.7,'fisga'],[.95,'guarda']],
 miraM:[[.26,'miraM',3],[9,'miraM']],atiraM:[[.05,'miraM'],[.1,'coiceM',2],[.22,'coiceM'],[.42,'miraM']],recM:VARA('varaA','varaB',1.7),miraG:[[.22,'miraG',3],[9,'miraG']],atiraG:[[.05,'miraG'],[.1,'coiceG',2],[.24,'coiceG'],[.42,'miraG']],recG:VARA('cargaG','cargaH',1.5),
 estoca:[[.22,'recuaA'],[.46,'recuaA'],[.505,'estocaA',2],[.72,'estocaA'],[.95,'guarda']],risca:[[.2,'armaF'],[.46,'armaF'],[.505,'riscaF',2],[.68,'riscaF'],[.95,'guarda']]});
// jeito de cada um esperar: soma na guarda. v = pressa da ginga, sobe/vai = quanto balança
const JEITOT={
 faca:{o:{y:46,inc:.2,cab:-.12,mx:-15,my:55,arma:-.05,lx:70,ly:80,px:50,fx:-50},v:8.5,sobe:15,vai:34,mao:26},
 gancho:{o:{x:-8,inc:-.06,cab:.04,mx:70,my:-60,arma:-.5,px:30},anda:1,v:2.7,sobe:7,vai:26,mao:12,gira:.08},
 marreta:{o:{y:4,inc:.02,mx:35,my:60,arma:1.02,px:50,fx:-60},anda:1,v:2.1,sobe:13,vai:9,mao:10,gira:.03},
 recruta:{o:{y:-6,inc:-.07,cab:-.03,mx:10,my:-60,arma:-.62,lx:-70,ly:100},v:11,sobe:4,vai:5,mao:9},
 arpoador:{o:{x:10,y:18,inc:.1,cab:-.08,mx:-110,my:-80,arma:.16,px:70,fx:-60},anda:1,v:3.6,sobe:8,vai:22,mao:14},
 candeia:{o:{y:-10,inc:-.12,cab:.04,mx:75,my:-130,arma:-.92,lx:-250,ly:190,px:-10},anda:1,v:1.7,sobe:6,vai:4,mao:8,gira:.05},
 fuzileiro:{o:{y:-8,inc:-.05,mx:-20,my:75,arma:-.6,px:-20,fx:20},anda:1,v:2.4,sobe:5,vai:5,mao:7,gira:.03},
 garrucha:{o:{x:-6,y:14,inc:.02,mx:75,my:-50,arma:-.3,lx:-190,ly:170,px:30},anda:1,v:3.1,sobe:9,vai:20,mao:12,gira:.12}};
const TROPA={
 faca:{nome:'Pirata da faca',kv:4,vida:5,alc:50,ag:1.4,vel:1.45,dano:1,tm:{sabre:'risca'}},
 gancho:{nome:'Pirata do gancho',kv:5,vida:8,alc:78,ag:1,vel:1.1,def:.3,dano:1,puxa:1,tm:{sabre:'croca'}},
 marreta:{nome:'Bate-Estaca',kv:6,vida:20,alc:76,ag:.8,vel:.8,dano:2,forte:1,tm:{sabre:'malha'}},
 recruta:{nome:'Recruta do Farol',kv:7,vida:7,alc:62,ag:1.1,vel:1.15,def:.4,dano:1},
 arpoador:{nome:'Arpão do Farol',kv:8,vida:9,alc:104,ag:1,vel:1,def:.2,dano:1,tm:{sabre:'estoca'}},
 candeia:{nome:'Cabo Candeia',kv:9,vida:24,alc:74,ag:.9,vel:.9,dano:2,forte:1},
 // quem atira: fica entre perto e longe, mira parado (dá tempo de esquivar, pular ou defender) e recarrega de guarda aberta
 fuzileiro:{nome:'Fuzileiro do Farol',kv:10,vida:6,alc:80,ag:1,vel:.95,dano:1,tm:{sabre:'estoca',mira:'miraM',atira:'atiraM',recarga:'recM'},tiro:{perto:100,longe:158,mira:1.05,rec:1.7,v:560}},
 garrucha:{nome:'Pirata da garrucha',kv:11,vida:5,alc:48,ag:1.1,vel:1.1,dano:1,tm:{mira:'miraG',atira:'atiraG',recarga:'recG'},tiro:{perto:80,longe:138,mira:.85,rec:1.5,v:480}}};
for(const k in TROPA){const o=KIT.TIPOS[TROPA[k].kv];MORADOR[k]={nome:TROPA[k].nome,f:()=>({pele:o.pele,cabelo:[o.cabelo||'#3d2c28','#17100e'],pano:o.pano,camisa:o.camisa||o.colete||o.calca,faixa:o.faixa,fitaM:o.fitaM,lencoM:o.lencoM,casaco:o.casaco,barba:o.barba?1:0})}}
{const P=Fase.prototype,V={};for(const n of['poe','bicho','bate','mandaMarujo','montaArena','sairTreino','venceu','cenario','busto','apanha','barras','passo','frente','zerar'])V[n]=P[n];
Object.assign(P,{
 // ---------- entrar e sair: igual ao treino, não mexe na história
 atacar(){this.marco=0;this.ataque=1;this.etapa=0;this.comTudo=1;this.frutaX=0;this.armaT=0;this.treinar()},
 sairTreino(){this.ataque=0;this.fimA=0;V.sairTreino.call(this)},
 montaArena(){V.montaArena.call(this);if(!this.ataque)return;this.cenaG=null;const h=this.h,r=this.mapa.R[1];h.arma='mao';h.mare=60;h.x=r.x0+560;this.arenaT=0;this.titulo={t:this.t,a:this.etapa?'A Guarda do Farol':'A vila em chamas',b:'Fase 2'};this.tp=null;this.cena=this.etapa?this.guardaChega():this.piratas()},
 leva(id,tp,dica){this.dica=dica||null;this.mapa.E=[{id,x:this.h.x,calado:1,tp,ondas:tp.map(l=>[l.length,0])}];this.passou=0;return()=>this.passou===id},
 // na luta a cena espera guardada: com cena aberta os botões não respondem
 passo(){if(this.ataque)this.placaL=null;if(this.ataque&&this.cena&&this.luta&&this.passou===0){this.cenaG=[this.cena,this.espera];this.cena=null;this.passou=null}V.passo.call(this);if(this.chumbo?.length||this.fumo?.length)this.voaChumbo(DT*(this.prumo>0?.42:1))},
 venceu(e){if(!this.ataque||!e.tp)return V.venceu.call(this,e);this.passou=e.id;if(this.cenaG){[this.cena,this.espera]=this.cenaG;this.cenaG=null}this.h.vida=Math.min(this.h.max,this.h.vida+6);this.ganha('corpo',3);this.guarda()},
 bicho(x,f,n){const k=this.luta?.e.tp?.[this.luta.i][n];if(!k)return V.bicho.call(this,x,f,n);const T=TROPA[k],s=Math.sign(x-this.h.x)||1,m=this.marujo(lim(this.h.x+s*(205+n*24),BORDA[0]-14,BORDA[1]+14),'sabre',0);Object.assign(m,{tp:k,kv:T.kv,tm:T.tm,vida:T.vida,max:T.vida,forte:T.forte,pausa:.7+n*.8,lado:-s});return m},
 // ---------- cada um luta do seu jeito
 poe(q,eu,p,dt){p=V.poe.call(this,q,eu,p,dt);const J=!eu&&JEITOT[q.tp];if(!J)return p;const E=q.est,alvo=E==='parado'?1:E==='corre'?J.anda||.55:0;q.jw=(q.jw??alvo)+(alvo-(q.jw??alvo))*(1-Math.exp(-dt*(alvo?9:26)));const k=q.jw;if(k<.01)return p;p={...p};if(J.anda&&E==='corre')for(const n of['mx','my','lx','ly','arma'])p[n]+=(PM.guarda[n]-p[n])*k*.85;for(const n in J.o)p[n]=(p[n]||0)+J.o[n]*k;
  const w=(q.idade||0)*J.v+(q.id||0)*1.7,s=Math.sin(w),b=Math.sin(w/2);p.y+=s*J.sobe*k;p.x+=b*J.vai*k;p.inc+=Math.sin(w/2-.6)*.03*k;p.tor+=Math.sin(w/2-.9)*.14*k;p.cab-=Math.sin(w/2-1.2)*.04*k;p.my+=Math.sin(w-.9)*J.mao*k;p.ly+=Math.sin(w-1.5)*J.mao*k;p.mx+=b*J.vai*.8*k;p.lx+=b*J.vai*.8*k;p.arma+=Math.sin(w/2-1.4)*(J.gira||.06)*k;return p},
 bate(q,g,so){const T=TROPA[q.tp];return V.bate.call(this,q,T?{...g,alc:T.alc,dano:T.dano,emp:T.puxa?-150:g.emp}:g,so)},
 mandaMarujo(m,dt){const T=TROPA[m.tp];if(!T)return V.mandaMarujo.call(this,m,dt);const h=this.h,d=h.x-m.x,D=Math.abs(d),E=m.est;if(T.tiro&&m.vida>0&&!m.apaga&&['parado','corre','mira','atira','recarga'].includes(E)&&!(this.calma&&h.est==='calmaria'))return this.mandaTiro(m,dt*(this.prumo>0?.42:1),T);
  // arma comprida bate de longe: para antes de encostar
  if(T.alc>75&&m.vida>0&&['parado','corre'].includes(E)&&D<T.alc-10&&D>40&&!(this.calma&&h.est==='calmaria')){m.t+=dt;m.lado=Math.sign(d)||1;m.vx=0;if(E==='corre')m.vai('parado');m.pausa=(m.pausa??.6)-dt;if(m.pausa<0&&h.vida>0&&!['voa','caido'].includes(h.est)){if(this.gente.some(q=>q!==m&&q.est==='sabre'))m.pausa=.3;else{m.pausa=1.1+this.r()*1.2;m.vai('sabre')}}m.anima(dt);return}
  V.mandaMarujo.call(this,m,dt*(E==='sabre'?T.ag:1));if(m.est==='corre')m.x+=m.vx*dt*(T.vel-1)},
 // ---------- tiro
 zerar(){this.chumbo=[];this.fumo=[];V.zerar.call(this)},
 mandaTiro(m,dt,T){const h=this.h,Q=T.tiro,E=m.est,d=h.x-m.x,D=Math.abs(d),L=Math.sign(d)||1,outro=this.gente.some(q=>q!==m&&(q.est==='mira'||q.est==='sabre')&&q.vida>0);m.t+=dt;
  if(E==='mira'){m.vx=0;if(m.t<Q.mira-.24)m.lado=L;if(m.uma('c'))this.som('ferro',.22);if(m.t>Q.mira)m.vai(h.vida>0?'atira':'parado')}
  else if(E==='atira'){if(m.uma('p')){const[X,Y]=this.pontaDe(m)||[m.x+m.lado*40,-56];this.chumbo.push({x:X,y:lim(Y,-68,-46),v:m.lado*Q.v,t:0,d:m});this.som('tiro');this.tremor=Math.max(this.tremor,3);for(let i=0;i<9;i++)this.fumo.push({x:X,y:Y,t:this.t,i,l:m.lado});m.vx=-m.lado*70}m.vx*=Math.exp(-dt*8);m.x+=m.vx*dt;if(m.t>.45)m.vai('recarga')}
  else if(E==='recarga'){m.vx=0;if(m.t>Q.rec){m.vai('parado');m.pausa=.35+this.r()*.6}}
  else{m.lado=L;m.pausa=(m.pausa??.6)-dt;const v=D>Q.longe?1:D<Q.perto&&D>T.alc-14?-.7:0;if(D<T.alc-10&&m.pausa<0&&h.vida>0&&!outro&&!['voa','caido'].includes(h.est)){m.pausa=1.2;m.vai('sabre')}else if(v&&(v>0||m.x>BORDA[0]+6&&m.x<BORDA[1]-6)){if(E!=='corre')m.vai('corre');m.vx=L*v*62*T.vel;m.x+=m.vx*dt}else{if(E==='corre')m.vai('parado');m.vx=0;if(m.pausa<0&&h.vida>0&&!outro)m.vai('mira')}}
  m.x=lim(m.x,BORDA[0]-20,BORDA[1]+20);m.anima(dt)},
 voaChumbo(dt){const h=this.h;for(const b of this.chumbo){b.t+=dt;b.x+=b.v*dt;const s=Math.sign(b.v);if(b.volta){const m=this.vivos().find(m=>Math.abs(m.x-b.x)<16);if(m){b.fim=1;this.fere(m,{dano:3,emp:s*150,sobe:0,x:m.x,y:-50,f:1.1})}continue}const d=(h.x-b.x)*s;if(d>14||d<-16||b.foi)continue;if(h.y<-26||h.inv>0||['voa','caido'].includes(h.est)){b.foi=1;continue}
   this.apanha({lado:s,x:h.x-s*30,vx:0,vida:9,vai(){}},{dano:1,emp:110,para:.06});if(h.est==='aparo'){b.v*=-1.25;b.volta=1;b.x+=Math.sign(b.v)*20;this.diz('Devolveu o tiro!')}else b.fim=1}this.chumbo=this.chumbo.filter(b=>!b.fim&&b.t<1);this.fumo=this.fumo.filter(f=>this.t-f.t<1.1)},
 // ponta da arma na cena, tirada do próprio desenho
 pontaDe(m){const p=m.ks?.ponta,o=KIT.TIPOS[m.kv];if(!p)return null;const k=ALTR/985*(o.k||1)*(m.esc||1);return[m.x+m.lado*k*p[0],m.y+k*(p[1]-6)]},
 // ---------- o que avisa: brilho antes do golpe, rastro no golpe, linha de mira antes do tiro
 frente(x){V.frente.call(this,x);const t=this.t;x.save();x.lineCap='round';
  for(const m of this.gente){const T=TROPA[m.tp];if(!T||m.vida<=0)continue;const E=m.est,p=['sabre','mira'].includes(E)&&this.pontaDe(m),r=m.ras||(m.ras=[]);if(p&&E==='sabre'&&m.t>.45&&m.t<.62&&r.at(-1)?.t!==t)r.push({x:p[0],y:p[1]+CHAO,t});while(r.length&&t-r[0].t>.13)r.shift();
   if(r.length>3){const L=r.map(q=>[q.x,q.y]);this.fio(x,L,T.forte?11:7.5,'#fffaf0',.85);this.fio(x,L.map(([a,b],i)=>[a-m.lado*4,b+5]),T.forte?5:3,'#fffaf0',.5)}
   const brilho=(X,Y,u,R)=>{const s=Math.sin(Math.PI*u);if(s<=0)return;EFX.luz(x,X,Y,R*1.5,'255,226,150',.55*s);for(let i=0;i<4;i++){const a=i*1.571+u*.9,l=R*s*(i%2?.6:1);this.fio(x,[0,.35,.7,1].map(k=>[X+Math.cos(a)*l*k,Y+Math.sin(a)*l*k]),3.4*s,'#fffdf2')}};
   if(p&&E==='sabre')brilho(p[0],p[1]+CHAO,lim((m.t-.26)/.2,0,1),T.forte?17:12);
   if(p&&E==='mira'){const Q=T.tiro,u=lim((m.t-.24)/(Q.mira-.24),0,1),X=p[0],Y=p[1]+CHAO,D=Math.max(0,(this.h.x-X)*m.lado),n=u>.77?1:0;if(u>0&&D>6){x.setLineDash(n?[]:[9,6]);x.lineDashOffset=-t*40;for(const[c,w]of[[TINTAM,n?6:4],[n?'#fff1c4':'#ff4a30',n?3.4:2]]){x.strokeStyle=c;x.lineWidth=w;x.globalAlpha=n?1:.45+.5*u;x.beginPath();x.moveTo(X+m.lado*4,Y);x.lineTo(X+m.lado*D,Y);x.stroke()}x.setLineDash([]);x.globalAlpha=1}if(n)brilho(X,Y,lim((u-.77)/.23,0,1),14)}}
  // fumaça de pólvora: sai em jato e vira nuvem
  const c=this.fum0||(this.fum0=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const y=c.getContext('2d'),g=y.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(244,240,230,.9)');g.addColorStop(.55,'rgba(222,216,204,.4)');g.addColorStop(1,'rgba(205,200,190,0)');y.fillStyle=g;y.fillRect(0,0,64,64);return c})());
  for(const f of this.fumo){const u=(t-f.t)/1.1;if(u<0||u>=1)continue;const k=1-(1-u)**3,R=(4+f.i*1.1)*(.5+1.5*k),X=f.x+f.l*(4+f.i*5.5*k+k*8),Y=CHAO+f.y+Math.sin(f.i*2.4)*7*k-k*k*(10+f.i*2);x.globalAlpha=(1-u)**1.5*.6;x.drawImage(c,X-R*1.35,Y-R*.8,R*2.7,R*1.6);if(f.i===0&&u<.07){x.globalAlpha=1;EFX.luz(x,f.x,CHAO+f.y,54,'255,190,90',.9);for(let i=0;i<7;i++){const a=(i-3)*.36,l=i%2?14:24;this.fio(x,[0,.4,.75,1].map(q=>[f.x+f.l*Math.cos(a)*l*q,CHAO+f.y+Math.sin(a)*l*q]),4.6,i%2?'#ffd35c':'#fffbe0')}}}x.globalAlpha=1;
  for(const b of this.chumbo){const s=Math.sign(b.v),L=Math.min(70,Math.abs(b.v)*b.t);this.fio(x,[0,.35,.7,1].map(k=>[b.x-s*L*(1-k),CHAO+b.y]),6,TINTAM);this.fio(x,[0,.35,.7,1].map(k=>[b.x-s*L*(1-k),CHAO+b.y]),2.6,'#fff1c4');x.fillStyle=TINTAM;x.beginPath();x.arc(b.x,CHAO+b.y,4,0,7);x.fill();x.fillStyle='#ffe9a8';x.beginPath();x.arc(b.x+s*.4,CHAO+b.y-.5,2.4,0,7);x.fill()}x.restore()},
 // ---------- cenas
 povo(){const m=this.mapa,L=['dalva','nonato','beto'];for(const n of L){const p=m.P.gente.find(p=>p.n===n);p.some=0;p.susto=1;p.al=m.porta+(n==='beto'?14:n==='dalva'?-14:0)}return()=>{let ok=1;for(const n of L){const p=m.P.gente.find(p=>p.n===n);if(p.al==null)p.some=1;else ok=0}return ok}},
 // marco: quem cai no chefe volta no chefe, não no começo
 *piratas(){const h=this.h;h.lado=1;if(this.marco!==1){const b=this.beto(h.x+58,-1);b.susto=1;yield 1.7;
  yield this.fala([['beto','Jandira! Tem um navio preto no cais!','susto'],['beto','Eles estão cortando tudo que é corda!','susto'],['jan','Corda? Leva todo mundo para o bar. Já.','grito']]);this.povo();yield 1.2;
  yield this.leva('p1',[['faca','faca'],['faca','gancho'],['garrucha','faca'],['gancho','garrucha','faca']],'O gancho te puxa. Esquiva ou corta antes.');yield .7;for(const n of['dalva','nonato','beto'])this.mapa.P.gente.find(p=>p.n===n).some=1;
  yield this.fala([['gancho','Uma menina derrubou quatro!','susto'],['faca','Chama o Bate-Estaca!']]);this.marco=1}else{for(const n of['dalva','nonato','beto'])this.mapa.P.gente.find(p=>p.n===n).some=1;yield .8}this.cortaOlho('marreta','Bate-Estaca','#7a2a34');yield CORTE;
  yield this.leva('p2',[['marreta','faca']],'Quebra a barra azul com golpe pesado ou defesa na hora. Brilho vermelho: esquiva!');yield .9;
  yield this.fala([['jan','Este corte na corda. É igual ao do barco da minha mãe.','corda'],['jan','Quem pagou vocês?','foco'],['marreta','Olha a moeda. E reza para não conhecer.'],['jan','Tem um farol nela.','susto']]);yield*this.guardaChega()},
 *guardaChega(){const h=this.h;this.etapa=1;for(const n of['dalva','nonato','beto'])this.mapa.P.gente.find(p=>p.n===n).some=1;this.chegaF=this.t;if(this.marco!==2){this.marco=0;this.som('concha',.7);yield 1.6;
  yield this.fala([['recruta','Alto! Em nome do Farol!'],['jan','Até que enfim! Os piratas fugiram pelo...','riso'],['candeia','Casa queimada. Gente no chão. E ela de pé.'],['jan','Eu DEFENDI a vila!','grito'],['candeia','Todo pirata diz isso. Prendam.']]);
  yield this.leva('g1',[['recruta','recruta'],['fuzileiro','recruta'],['arpoador','fuzileiro'],['recruta','arpoador','fuzileiro']],'Linha vermelha é mira: esquiva, pula ou defende.');yield .7;
  yield this.fala([['arpoador','Cabo, ela só bate em quem bate nela.','susto'],['candeia','Quem te perguntou?']]);this.marco=2}else yield .8;this.cortaOlho('candeia','Cabo Candeia','#1f5a68');yield CORTE;
  yield this.leva('g2',[['candeia']],'Pula o fogo. Defende na hora certa para abrir a guarda dele.');yield .9;const d=this.mapa.P.gente.find(p=>p.n==='dalva');d.some=0;d.susto=0;d.x=this.mapa.porta;d.al=h.x+(this.mapa.porta>h.x?1:-1)*54;yield()=>d.al==null;h.lado=Math.sign(d.x-h.x)||1;d.lado=-h.lado;
  yield this.fala([['dalva','Ela salvou a gente! Eu vi tudo!'],['candeia','Viu? Então a senhora também ganha cartaz.'],['jan','A moeda do pirata é igual à tua.','foco'],['candeia','O Farol paga quem precisa. Dos dois lados.'],['jan','Dalva, cuida do Beto. Eu vou descobrir quem acende esse farol.','foco']]);
  this.marco=0;h.vai('vence');yield 1.2;if(this.fechoFarol)yield*this.fechoFarol();this.fimF=this.t;yield .9;this.fimA=1;this.mostraFimA?.();yield()=>0},
 // ---------- vila à noite, fogo e o facho do farol
 fogo(x,X,Y,s,i){EFX.carrega();EFX.fogo(x,X,Y+3,s*1.25,this.t,i)},
 // ---------- bandeiras: a preta dos Corta-Corda desce quando a branca do Farol sobe, no mesmo mastro
 pano(q){const M=this.panos||(this.panos={});if(M[q])return M[q];const c=M[q]=document.createElement('canvas');c.width=378;c.height=258;const x=c.getContext('2d'),I=TINTAM,B='#f3ead2',F=(p,f,l=9)=>{const k=new Path2D(p);if(f){x.fillStyle=f;x.fill(k)}if(l){x.strokeStyle=I;x.lineWidth=l;x.stroke(k)}};x.lineJoin=x.lineCap='round';x.translate(9,9);
  if(q==='preta'){F('M0 0 L352 6 L330 40 L360 74 L334 112 L358 150 L326 178 L346 236 L0 240Z','#241c26',14);x.save();x.clip(new Path2D('M0 0 L352 6 L330 40 L360 74 L334 112 L358 150 L326 178 L346 236 L0 240Z'));x.fillStyle='#8a3350';x.fillRect(0,0,26,250);x.restore();
   // faca e gancho cruzados atrás
   x.save();x.translate(172,126);for(const s of[-1,1]){x.save();x.scale(s,1);x.rotate(.62);F('M-13 -118 L13 -118 L13 -70 L-13 -70Z','#8a5a33',7);if(s>0)F('M-12 74 L12 74 L15 -70 Q2 -78 -15 -70Z',B,7);else F('M-8 -70 L8 -70 L8 60 Q8 104 -30 98 Q-58 90 -52 54 L-36 56 Q-38 80 -22 82 Q-8 82 -8 60Z',B,7);x.restore()}
   // caveira de lenço
   F('M-58 -8 Q-62 -74 0 -78 Q62 -74 58 -8 Q56 16 38 26 L36 58 Q0 74 -36 58 L-38 26 Q-56 16 -58 -8Z',B,9);F('M-62 -22 Q-60 -88 0 -90 Q62 -88 62 -22 Q0 -46 -62 -22Z','#8a3350',8);F('M58 -34 Q92 -46 98 -18 Q82 -18 78 -4 Q66 -14 56 -20Z','#8a3350',7);
   x.fillStyle=I;for(const s of[-1,1]){x.beginPath();x.ellipse(s*25,2,17,15,s*.35,0,7);x.fill()}F('M0 14 L-8 30 L8 30Z',I,3);for(const X of[-18,0,18])F(`M${X} 42 L${X} 62`,0,6);x.restore();
   // a corda cortada
   for(const[s,p]of[[1,'M62 206 Q100 224 152 210'],[2,'M190 206 Q236 226 288 204']]){F(p,0,20);x.strokeStyle='#e0c288';x.lineWidth=11;x.stroke(new Path2D(p))}for(const X of[152,190])for(const e of[-9,0,9])F(`M${X} 208 L${X+(X<170?14:-14)} ${208+e}`,0,4)}
  else{F('M0 0 L356 0 L356 240 L0 240Z','#fbf7ea',14);x.fillStyle='#2f66a0';x.fillRect(5,5,346,38);x.fillRect(5,197,346,38);x.save();x.translate(178,120);x.strokeStyle='#2f66a0';x.lineWidth=9;for(const s of[-1,1])for(const[a,b]of[[-40,-52],[-34,-34],[-28,-16]]){x.beginPath();x.moveTo(s*34,a);x.lineTo(s*104,b*1.1);x.stroke()}F('M-24 66 L-14 -18 L14 -18 L24 66Z','#c23b2c',8);x.fillStyle='#fbf7ea';x.fillRect(-15,14,30,16);F('M-17 -46 L17 -46 L17 -18 L-17 -18Z','#ffd35c',8);F('M-24 -46 L0 -68 L24 -46Z','#2f66a0',8);x.restore()}
  const m=M[q]=document.createElement('canvas');m.width=189;m.height=129;const y=m.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,189,129);return m},
 mastro(x,X,i){const t=this.t,u=this.etapa?this.chegaF?lim((t-this.chegaF)/1.5,0,1):1:0,q=u<.5?'preta':'branca',s=JEITO.r(u<.5?u*2:(1-u)*2),A=120,c=this.pano(q),w=72,h=49,Y=CHAO-A+8+s*(A-h-26);
  x.save();x.lineCap='round';for(const[l,k]of[[8,TINTAM],[4.6,'#8a5a33']]){x.strokeStyle=k;x.lineWidth=l;x.beginPath();x.moveTo(X,CHAO+3);x.lineTo(X,CHAO-A);x.stroke()}x.fillStyle=TINTAM;x.beginPath();x.arc(X,CHAO-A-3,5.6,0,7);x.fill();x.fillStyle='#dfa733';x.beginPath();x.arc(X,CHAO-A-3,3.6,0,7);x.fill();
  // o pano ondula em tiras, mais solto na ponta
  const N=42,o=k=>Math.sin(k*5.2-t*6.5+i)*5.5*k**.8+k*k*4;for(let n=0;n<N;n++){const k=n/N,d=o(k+.02)-o(k);x.drawImage(c,k*c.width,0,c.width/N+1,c.height,X+2+k*w,Y+o(k),w/N+.6,h);if(d>0){x.globalAlpha=Math.min(.34,d*.5);x.fillStyle='#17110f';x.fillRect(X+2+k*w,Y+o(k)+2,w/N+.2,h-5);x.globalAlpha=1}}
  x.restore()},
 cenario(x,X0,Y0,e,W,H){V.cenario.call(this,x,X0,Y0,e,W,H);if(this.praiaMar&&!this.dentro)return this.praiaDaIlha(x,X0,Y0,e,W,H);if(!this.ataque||this.dentro)return;const w=W/e,h=H/e,t=this.t,g=x.createLinearGradient(0,Y0,0,CHAO);g.addColorStop(0,'rgba(20,14,48,.74)');g.addColorStop(.62,'rgba(74,22,40,.5)');g.addColorStop(1,'rgba(150,56,22,.3)');x.fillStyle=g;x.fillRect(X0-9,Y0-9,w+18,h+18);
  // o facho varre o céu quando a Guarda chega
  if(this.chegaF&&this.etapa){const a=Math.sin((t-this.chegaF)*.9)*.5,X=X0+w*.08,Y=CHAO-150,s=lim((t-this.chegaF)*2,0,1);x.save();x.globalAlpha=.3*s;x.fillStyle='#fff2c4';x.translate(X,Y);x.rotate(a-.25);x.beginPath();x.moveTo(0,-3);x.lineTo(w*1.2,-46);x.lineTo(w*1.2,46);x.lineTo(0,3);x.fill();x.restore()}
  const c=this.mapa.R[1].casas;c.forEach((X,i)=>{if(X<X0-120||X>X0+w+120)return;const f=this.etapa?.6:1;for(let k=0;k<3;k++){const u=(t*.16+k/3+i*.13)%1;x.globalAlpha=.34*Math.sin(u*Math.PI);x.fillStyle='#2a1a24';x.beginPath();x.arc(X-20+k*24+u*46,CHAO-118-u*120,(9+u*26)*f,0,7);x.fill()}x.globalAlpha=1;for(const[a,b,s]of i%2?[[-46,-84,40],[36,-94,48]]:[[-36,-92,46],[48,-80,38]]){const Y=CHAO+b,F=s*f,l=x.createRadialGradient(X+a,Y-F*.4,2,X+a,Y-F*.4,F*2.6);l.addColorStop(0,'rgba(255,160,60,.8)');l.addColorStop(1,'rgba(255,120,40,0)');x.fillStyle=l;x.fillRect(X+a-F*2.6,Y-F*3,F*5.2,F*5.2);{const s=x.createRadialGradient(X+a,Y-F*.1,F*.2,X+a,Y-F*.1,F*1.15);s.addColorStop(0,'rgba(18,8,12,.75)');s.addColorStop(1,'rgba(18,8,12,0)');x.fillStyle=s;x.fillRect(X+a-F*1.2,Y-F*1.3,F*2.4,F*2.4)}this.fogo(x,X+a-F*.52,Y,F*.62,i*3+a);this.fogo(x,X+a+F*.5,Y,F*.7,i*5+a);this.fogo(x,X+a,Y+2,F,i*3+a+1)}});
  {const a=this.mapa.R[1].x0;for(const[i,X]of[a+640,a+1010].entries())if(X>X0-100&&X<X0+w+20)this.mastro(x,X,i*2)}
  x.fillStyle='#ffc25a';for(let i=0;i<16;i++){const u=(t*(.1+i%4*.03)+i*.17)%1,X=X0+((i*.618+t*.02)%1)*w;x.globalAlpha=1-u;x.fillRect(X+Math.sin(t*2+i)*6,CHAO-u*190,1.7,1.7)}x.globalAlpha=1},
 // ---------- rosto da tropa na caixa de fala: o corpo do jogo, de perto, no mesmo carimbo
 busto(x,n,X,Y,R,fala,susto){const T=TROPA[n];if(!T)return V.busto.call(this,x,n,X,Y,R,fala,susto);const o=KIT.TIPOS[T.kv],k=R/235,b=fala?Math.sin(this.t*9)*R*.02:0;x.save();KIT.usar(x,0);x.translate(X+R*.12,Y+R+b);x.scale(-k,k);x.translate(0,590+292*((o.tr||1)-1));KIT.marujo({...PM.guarda,mx:60,my:-150,lx:60,ly:-150,solto:1,cab:fala?Math.sin(this.t*5)*.05:0,cara:susto?'susto':fala&&this.t*5%1<.45?'grito':'foco'},(this.rt||(this.rt={}))[n]??={},DT,0,o);x.restore()},
 barras(x,W,H){V.barras.call(this,x,W,H);if(!this.ataque||this.paz)return;const c=this.gente.find(m=>(m.tp==='marreta'||m.tp==='candeia')&&m.vida>0);if(!c)return;x.setTransform(1,0,0,1,0,0);const w=H*.5,u=H/390,v=Math.max(0,c.vida/c.max);c.vidaL=Math.max(v,(c.vidaL??v)-.004);this.barraTinta(x,W*.5-w/2,H*.155,w,13*u,v,c.vidaL,['#c8553b','#8f2f2a'],u,TROPA[c.tp].nome)}
});}

// a ilha dos caranguejos com as imagens pintadas: mar ao longe, coqueiros em três distâncias e areia
Fase.prototype.praiaDaIlha=function(x,X0,Y0,e,W,H){const A=ARTE.cam,cx=X0+W/e/2,g=(CHAO-Y0)*e,z=(e*276/H)**.35,a=X0-4,b=X0+W/e+4,T=this.praiaMar,M=T==='mangue',R=T==='pedras',im=A[M?'longe-mata':'longe-mar'];
 x.setTransform(1,0,0,1,0,0);{const h=H*1.04*z,w=h*im.width/im.height;this.repete(x,im,0,im.height,w,g-H*.29*z-h*(M?.542:.667),h,cx*H/276*.045+w*.3,W,1)}
 {const[sy,sh]=A.q.meio[M?1:0],f=e*mix(1,276*e/H,-.35),h=(M?212:112)*f,w=h*A.meio.width/sh;this.repete(x,A.meio,sy,sh,w,g-13*e-h,h,cx*f*.32+w*.2,W)}
 x.setTransform(e,0,0,e,-X0*e,-Y0*e);
 const fila=(nomes,passo,de)=>{const L=[];for(let n=Math.floor((de-300)/passo);n*passo<de+b-a+300;n++){const r=Math.abs(Math.sin(n*12.9898)*43758.5)%1;L.push({n:nomes[(r*97|0)%nomes.length],x:n*passo+r*passo*.5,k:.82+r*.3,vira:r>.5})}return L};
 const d=cx*.28;this.pecas(x,fila(M?['mangue','mangue','arvore']:R?['pedras','seca','pedra']:['palmeira','palmito','coqueiros'],170,a-d),null,a-d,b-d,-d,CHAO-24,.55);
 this.faixa(x,M?2:0,a,b);
 this.pecas(x,fila(M?['samambaia','tronco','capim','mangue','flores']:R?['pedras','pedra','capim','seca']:['coqueiros','pedras','palmeira','capim','tronco','pedra'],290,a),null,a,b,0,CHAO-15,.85);if(R){x.fillStyle='rgba(60,40,90,.28)';x.fillRect(a,Y0-9,b-a,H/e+18)}};
