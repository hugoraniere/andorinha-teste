// Técnicas de corpo: um botão, três gestos, sem fruta. Paradas em energia (h.mare), que enche acertando. Abrem com a proficiência de Mãos.
const TEC={quebramar:{n:'Quebra-Mar',c:30,d:.92,g:'Parada',nv:1,t:'Soco que empurra o ar e varre tudo na frente.'},redemoinho:{n:'Redemoinho',c:40,d:1.16,g:'Andando',nv:2,t:'Chutes em giro que avançam e juntam quem está em volta.'},ancora:{n:'Âncora',c:65,d:1.5,g:'Para cima',nv:3,t:'Sobe e desce de calcanhar. O chão abre e joga todo mundo para o alto.'}};
Object.assign(TH,{quebramar:[[.12,'armaForte'],[.36,'armaForte'],[.41,'socoForte',2],[.7,'socoForte'],[.92,'guarda']],
 redemoinho:[[.12,'armaGiro'],[.17,'giro',2],[.98,'giro'],[1.16,'guarda']],
 ancora:[[.12,'crava'],[.2,'sobe'],[.42,'armaCalc'],[.6,'armaCalc'],[.66,'mergulho',2],[.74,'mergulho'],[.8,'crava'],[1.25,'crava'],[1.5,'guarda']]});
// Figura da técnica: solta no botão, no bloco preto dentro da pausa. Arte em cordel, estudos/lote-17.
const TECICO=(k,bloco)=>`arte/${bloco?'pausa/':''}tec-${TEC[k]?k:'quebramar'}.webp?v=21`;
{const P=Fase.prototype,V={};for(const n of['zerar','heroi','frente','fundoDe','montaArena'])V[n]=P[n];const CINZA=['#17110f','#c9a473','#ecd6ab'];
Object.assign(P,{
 zerar(){this.tecs=[];V.zerar.call(this)},
 montaArena(){V.montaArena.call(this);if(!this.ataque&&!this.comTudo){this.h.mare=100;this.dica='Segura o botão da técnica e desliza para trocar.'}},
 sabeTec(k){return!!this.arena||!(this.idade<1)&&this.nivel('mao')>=TEC[k].nv},
 temTec(){return Object.keys(TEC).some(k=>this.sabeTec(k))},
 heroi(h,o,dt){if(h!==this.h)return V.heroi.call(this,h,o,dt);if(this.conv||this.cena||this.troca||this.paz)o={...o,T:0};const novo=o.T&&!h.antT;h.antT=o.T;const iT=novo?this.qualT??(o.W?2:o.D||o.A?1:0):0;if(novo)this.qualT=null;
  if(novo&&this.temTec()&&h.vida>0&&h.y>-70&&!TEC[h.est]&&!PODER[h.est]&&!['voa','caido','dor','quebrada','calmaria','esquiva','morde'].includes(h.est)&&!(GOLPES[h.est]&&!h.acertou&&h.t<GOLPES[h.est].ate[1])){const d=(o.D?1:0)-(o.A?1:0),k=Object.keys(TEC)[iT],T=TEC[k];
   if(!this.sabeTec(k))this.diz(`${T.n}: abre com Mãos nível ${T.nv}`);else if(h.mare<T.c)this.diz('Falta energia: acerta golpes para encher');
   else{h.mare-=T.c;h.y=h.vy=h.vx=0;h.arma='mao';h.seq='';h.bf=null;h.wT=0;const m=this.proximo(260);if(d)h.lado=d;else if(m)h.lado=Math.sign(m.x-h.x)||h.lado;h.vai(k);h.inv=Math.max(h.inv,T.d-.1);h.dirT=h.lado;if(k==='ancora')this.cortaOlho('jan',T.n,'#a8382a');else this.diz(T.n.toUpperCase());this.som('sobe',.4);return}}
  if(TEC[h.est])return this.moveTec(h,o,dt);V.heroi.call(this,h,o,dt)},
 bateTec(m,o){const v=m.vida;this.fere(m,{x:m.x,y:Math.min(-14,(m.y||0)-42),f:1.4,...o,emp:m.casca?0:o.emp,sobe:m.casca||m.forte&&!o.abre?0:o.sobe});if(o.ar)m.clarao=0,this.efx=this.efx.filter(z=>z.tipo!=='estrela');this.contaGolpe?.({chute:o.chute},Math.min(v,v-m.vida));this.combo=this.t-this.comboT<1.5?this.combo+1:1;this.comboT=this.t;if((m.forte||m.casca)&&m.vida>0&&o.tonto)m.vai('tonto')},
 moveTec(h,o,dt){const e=h.est,t=h.t+=dt,vivos=()=>this.gente.filter(m=>m.vida>0&&!m.mi&&!['desmaia','fim'].includes(m.est));h.ant=o;h.cansa=Math.max(h.cansa,.1);
  if(e==='quebramar'){h.vx*=Math.exp(-dt*12);if(t<.36)this.tremor=Math.max(this.tremor,1.5*t/.36);if(t>.4&&h.uma('b')){this.tecs.push({k:e,x:h.x+h.lado*40,l:h.lado,t:this.t,bate:new Set});this.som('batida');this.som('esquiva',.8);this.tremor=5;this.mexe(.3);this.parada=.05;h.vx=-h.lado*150}}
  if(e==='redemoinho'){const g=t>.14&&t<.98;h.vx=g?h.dirT*175:h.vx*Math.exp(-dt*10);h.lado=g&&Math.floor((t-.14)/.085)%2?-h.dirT:h.dirT;if(t>.14&&h.uma('g')){this.tecs.push({k:e,t:this.t,dura:.86});this.som('esquiva');this.mexe(.4)}
   for(let i=0;i<5;i++)if(t>.2+i*.15&&h.uma('r'+i)){const fim=i===4;this.som(fim?'pesado':'corte',.8);this.tremor=Math.max(this.tremor,fim?9:4);if(fim)this.parada=.08;for(const m of vivos()){const d=m.x-h.x;if(Math.abs(d)>98||m.y<-110)continue;const s=Math.sign(d)||h.dirT;this.bateTec(m,fim?{dano:2.5,emp:s*330,sobe:250,chute:1,tonto:1,f:1.6}:{dano:1,emp:h.dirT*170-s*Math.max(0,Math.abs(d)-40)*3,sobe:0,chute:1,f:1})}this.poeira(h.x,10,1.2)}}
  if(e==='ancora'){h.vx=0;const q=lim((t-.16)/.3,0,1),c=lim((t-.6)/.1,0,1);h.y=t<.16?0:-118*(1-(1-q)**2)*(1-c*c);if(t>.16&&h.uma('p')){this.poeira(h.x,16,1.6);this.som('esquiva')}if(t>.2&&t<.58){const m=this.proximo(170);if(m)h.x+=lim(m.x-h.lado*26-h.x,-190*dt,190*dt)}
   if(t>=.7&&h.uma('b')){h.y=0;h.amassa=.35;this.tecs.push({k:e,x:h.x+h.lado*20,t:this.t});this.som('quebra');this.som('batida');this.tremor=17;this.parada=.11;this.quadroT=this.t;this.mexe(1.2);this.foco={x:h.x+h.lado*20,y:-8,t:this.t};for(const i of[-60,0,60])this.efeito('trinca',h.x+h.lado*20+i,0,{d:2.4});for(const m of vivos()){const d=Math.abs(m.x-h.x);if(d<230)this.bateTec(m,{dano:d<80?6:4,emp:(Math.sign(m.x-h.x)||1)*130,sobe:400-d*.5,abre:1,tonto:1,f:1.6})}}}
  if(t>TEC[e].d){h.lado=h.dirT;h.y=0;h.vai('parado')}h.x=lim(h.x+h.vx*dt,BORDA[0]+8,BORDA[1]-8);h.anima(dt,this);
  for(const a of this.tecs)if(a.k==='quebramar'){const X=a.x+a.l*this.sopro(this.t-a.t);for(const m of vivos())if(!a.bate.has(m)&&(X-m.x)*a.l>-20&&(m.x-a.x)*a.l>-40&&m.y>-110){a.bate.add(m);this.bateTec(m,{dano:4,emp:a.l*400,sobe:190,tonto:1,f:.45,ar:1})}}},
 // ---------- efeitos em tinta: crescentes de ar, fita de vento e pedra que salta
 crescente(x,X,Y,l,R,g,c){x.beginPath();x.arc(X-l*R*.55,Y,R,l>0?-1.15:Math.PI-1.15,l>0?1.15:Math.PI+1.15);x.quadraticCurveTo(X+l*(R*.45-g*2),Y,X-l*R*.55+l*Math.cos(1.15)*R,Y+(l>0?-1:1)*Math.sin(1.15)*R);x.closePath();x.strokeStyle=TINTAM;x.lineWidth=4.4;x.stroke();x.fillStyle=c;x.fill()},
 // ---------- Quebra-Mar: ar empurrado. Fio que afina nas pontas, frente que entorta o fundo, poeira solta. Nada tem contorno
 sopro(u){return 300*(1-(1-lim(u/.42,0,1))**1.9)},
 fio(x,L,w,c,a=1){const N=L.length-1;if(N<2||w<.15)return;const A=[],B=[];for(let i=0;i<=N;i++){const p=L[Math.max(0,i-1)],q=L[Math.min(N,i+1)],d=Math.hypot(q[0]-p[0],q[1]-p[1])||1,k=i/N,e=w*Math.sin(Math.PI*k**1.7)**.8*.5,n=[-(q[1]-p[1])/d*e,(q[0]-p[0])/d*e];A.push([L[i][0]+n[0],L[i][1]+n[1]]);B.push([L[i][0]-n[0],L[i][1]-n[1]])}
  const o=x.globalAlpha,f=(dy,cor,g)=>{x.globalAlpha=o*g;x.fillStyle=cor;x.beginPath();A.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]+dy));for(let i=N;i>=0;i--)x.lineTo(B[i][0],B[i][1]+dy);x.fill()};f(1.1,'#2b2430',a*.3);f(0,c,a);x.globalAlpha=o},
 pintaSopro(x,a,u){const l=a.l,Y=CHAO-46,D=this.sopro(u),X=a.x+l*D,f=1-lim((u-.2)/.24,0,1);
  // poeira: mancha macia que nasce quando a frente passa, corre um pouco e se desfaz
  const m=this.po0||(this.po0=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const y=c.getContext('2d'),g=y.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(236,218,184,.95)');g.addColorStop(.5,'rgba(224,202,164,.45)');g.addColorStop(1,'rgba(206,180,140,0)');y.fillStyle=g;y.fillRect(0,0,64,64);return c})());
  const nasce=s=>.42*(1-(1-lim(s/300,0,1))**(1/1.9));for(let i=0;i<15;i++){const s=8+i*20,v=u-nasce(s);if(v<=0||v>.55)continue;const k=v/.55,r=(11+i*7%9)*(.5+1.7*k**.6),px=a.x+l*(s+34*(1-(1-k)**2)),py=CHAO+1-r*.35-k*(6+i*5%9);x.globalAlpha=(1-k)**1.4*lim(k*8,0,1)*.7;x.drawImage(m,px-r*1.7,py-r,r*3.4,r*2)}x.globalAlpha=1;
  // o ar comprimido entorta o que está atrás
  if(f>.05&&D>8){const R=30+D*.09,M=x.getTransform(),e=(q,o)=>x.ellipse(X-l*R*.5+l*o,Y,R*.62*q,R*1.25*q,0,-1.571,1.571,l<0);x.save();x.beginPath();e(1,0);x.ellipse(X-l*R*.5-l*7,Y,R*.42,R*1.25,0,1.571,-1.571,l>0);x.clip();const z=11*f*l*Math.abs(M.a),p=M.transformPoint(new DOMPoint(X-l*R*.2,Y)),W=R*1.4*Math.abs(M.a),H=R*1.35*M.d,cv=x.canvas,x0=Math.max(0,p.x-W),y0=Math.max(0,p.y-H),w=Math.min(cv.width,p.x+W)-x0,h=Math.min(cv.height,p.y+H)-y0;x.setTransform(1,0,0,1,0,0);if(w>1&&h>1)x.drawImage(cv,x0,y0,w,h,x0-z,y0,w,h);x.restore();
   // frente: três pinceladas soltas e um eco fino
   for(const[b,c,w,o]of[[-1.3,-.28,4.2,0],[-.16,.62,5.2,1],[.74,1.34,3.4,0],[-.95,.12,1.8,-8],[.24,1.1,1.6,-12],[-.5,.4,1,-18]]){const L=[];for(let j=0;j<=10;j++){const t=b+(c-b)*j/10+Math.sin(u*17+o)*.07;L.push([X-l*R*.5+l*(o+Math.cos(t)*R*.62),Y+Math.sin(t)*R*1.25])}this.fio(x,L,w*f*lim(D/40,0,1),'#fffaf0',.95)}}
  // fios de vento: curtos, nascem espalhados no caminho, ondulam e enrolam para fora como rolo de vento; o rabo alcança a cabeça
  for(let i=0;i<15;i++){const r=i*.618%1,q=i*.377%1,g=i&1?1:-1,y0=g*(.12+.88*r),b0=q*165,C=8+r*11,U=46+(i*.723%1)*62,T=U+C*6.4,v=u-nasce(b0)-r*.04,dur=.4+q*.16,anda=v=>T*(1-(1-lim(v/dur,0,1))**1.8),s1=anda(v),s0=anda(v-.075-r*.05);if(v<=0||s1-s0<2)continue;const L=[];for(let j=0;j<=20;j++){const s=s0+(s1-s0)*j/20,b=Math.min(s,U),th=Math.max(0,s-U)/C,z=C*Math.max(.3,1-th*.12),k=b/U;L.push([a.x+l*(b0+b+z*Math.sin(th)),Y+y0*(10+b0*.12+15*k*k)+Math.sin(k*3.6+i*1.9)*(2+r*4)+g*z*(1-Math.cos(th))])}this.fio(x,L,1.2+q*1.7,i%5===2?'#f3dfae':'#fffaf0',.9)}
  // punho: leque curto na saída
  if(u<.12){const k=u/.12;EFX.luz(x,a.x,Y,26,'255,244,214',.5*(1-k));for(let i=0;i<6;i++){const g=(i-2.5)*.36,b=6+k*30,e=b+18*(1-k);this.fio(x,[0,.33,.66,1].map(j=>[a.x+l*Math.cos(g)*(b+(e-b)*j),Y+Math.sin(g)*(b+(e-b)*j)]),1.8*(1-k),'#fffaf0')}}
  // ciscos do chão: sobem, giram e caem
  for(let i=0;i<16;i++){const s=14+i*17.5,v=u-nasce(s);if(v<=0)continue;const px=a.x+l*(s+(50+i*41%80)*v*(1-v*.5)),py=CHAO-(50+i*29%85)*v+190*v*v;if(py>CHAO+2)continue;x.save();x.translate(px,py);x.rotate(v*(7+i%5*2)*(i&1?1:-1)+i);x.fillStyle=['#6d5138','#cdb285','#8c7a4a'][i%3];x.beginPath();x.ellipse(0,0,1.3+i%4*.55,.6+i%3*.25,0,0,7);x.fill();x.restore()}},
 // fita de vento: afina nas pontas, metade passa atrás dela e metade na frente
 fita(x,cx,Y,a,b,i,t,frente){const g=(t*11+i*2.1)%6.283,N=22,A=[],B=[];for(let j=0;j<=N;j++){const k=j/N,w=g+k*4.3,s=Math.sin(w);if((s>0)!==!!frente){if(A.length)break;continue}const e=b*Math.sin(k*3.14)**.7,X=cx+Math.cos(w)*a,y=Y+s*a*.24+(k-.5)*9;A.push([X,y-e]);B.push([X,y+e])}if(A.length<3)return;const p=(L,R)=>{x.beginPath();L.forEach((q,n)=>x[n?'lineTo':'moveTo'](...q));[...R].reverse().forEach(q=>x.lineTo(...q));x.closePath()};p(A,B);x.strokeStyle=TINTAM;x.lineWidth=3.2;x.stroke();x.fillStyle=i%3===1?'#f0b93a':'#fff3d6';x.fill();p(A.map((q,n)=>[q[0],q[1]*.4+B[n][1]*.6]),B);x.fillStyle=i%3===1?'#c98524':'#9fd3d4';x.fill()},
 pintaTecs(x,fr){const h=this.h,t=this.t;x.save();x.lineJoin=x.lineCap='round';
  // o ar corre para o punho antes do soco
  if(fr&&h.est==='quebramar'&&h.t<.42){const X=h.x-h.lado*22,Y=CHAO-56,F=lim(h.t/.1,0,1);for(let i=0;i<8;i++){const u=h.t*2.5-i*.085;if(u<=0||u>=1)continue;const L=[],a0=i*2.399,R=46+i%3*13;for(let j=0;j<=9;j++){const k=lim(u*1.25-.25*(1-j/9),0,1),r=R*(1-k)**1.3,a=a0+h.lado*k*2.3;L.push([X+Math.cos(a)*r,Y+Math.sin(a)*r*.8])}this.fio(x,L,1.7*F*Math.sin(u*3.14),i%4?'#fffaf0':'#f3dfae')}}
  this.tecs=this.tecs.filter(a=>t-a.t<({quebramar:1.05,redemoinho:a.dura,ancora:.9})[a.k]);
  for(const a of this.tecs){const u=t-a.t;
   if(a.k==='quebramar'&&fr)this.pintaSopro(x,a,u);
   if(a.k==='redemoinho'){const s=lim(u/.12,0,1)*(1-lim((u-a.dura+.14)/.14,0,1));if(s>.05)for(let i=0;i<5;i++)this.fita(x,h.x+Math.sin(t*9+i*.9)*4,CHAO-9-i*21,(36+i*8.5)*s,3.6+i*.5,i,t,fr);if(fr){const E=[];for(let i=0;i<9;i++){const w=t*13+i*.7;E.push([h.x+Math.cos(w)*(42+i%3*7)*s,CHAO+3+Math.sin(w)*5,(4.4+i%3*1.6)*s])}this.espuma(x,E,CINZA)}}
   if(a.k==='ancora'&&fr){const v=lim(u/.5,0,1),f=1-lim((u-.45)/.45,0,1),q=1-(1-v)**2;
    // rachadura que abre, poeira que rola para os lados, pedra que salta
    x.globalAlpha=f;x.fillStyle=TINTAM;for(const s of[-1,1]){x.beginPath();x.moveTo(a.x,CHAO-1);let y=0;const N=8,L=190*q;for(let i=1;i<=N;i++)x.lineTo(a.x+s*L*i/N,CHAO+3+(i%2?5:-2));for(let i=N-1;i>=0;i--)x.lineTo(a.x+s*L*i/N,CHAO+3+(i%2?5:-2)+6*(1-i/N)+2);x.fill()}x.globalAlpha=1;
    const E=[];for(const s of[-1,1])for(let i=0;i<8;i++)E.push([a.x+s*(24+q*185-i*13),CHAO+2-(i%3)*6-Math.sin(i*.7)*9*(1-v*.4),(12-i)*f*(.7+(i%2)*.4)]);this.espuma(x,E,CINZA);
    for(let i=0;i<13;i++){const s=i%2?1:-1,vx=s*(24+(i*47%150)),vy=230+(i*61%150),X=a.x+vx*u*1.2,Y=CHAO-vy*u+380*u*u,r=4+(i*7%6);if(Y>CHAO+4)continue;const w=u*9*s+i;x.beginPath();for(let j=0;j<5;j++){const b=w+j*1.257,k=r*(j%2?.8:1.15);x[j?'lineTo':'moveTo'](X+Math.cos(b)*k,Y+Math.sin(b)*k)}x.closePath();x.strokeStyle=TINTAM;x.lineWidth=3.6;x.stroke();x.fillStyle=i%3?'#a8764a':'#d9b98a';x.fill()}}}
  // a âncora de tinta desce junto com ela
  if(!fr&&h.est==='ancora'&&h.t>.44&&h.t<.86){const s=lim((h.t-.44)/.1,0,1)*(1-lim((h.t-.74)/.12,0,1)),X=h.x+h.lado*14,Y=CHAO+Math.min(0,h.y)-66;x.globalAlpha=s;x.translate(X,Y);const d=()=>{x.beginPath();x.moveTo(0,-46);x.lineTo(0,58);x.moveTo(-26,-26);x.lineTo(26,-26);x.moveTo(-50,18);x.quadraticCurveTo(-40,58,0,62);x.quadraticCurveTo(40,58,50,18);x.moveTo(-60,30);x.lineTo(-50,14);x.lineTo(-36,28);x.moveTo(60,30);x.lineTo(50,14);x.lineTo(36,28);x.stroke();x.beginPath();x.arc(0,-57,11,0,7);x.stroke()};for(const[c,w]of[[TINTAM,17],['#ffd35c',11],['#fff3d6',4]]){x.strokeStyle=c;x.lineWidth=w;d()}x.globalAlpha=1;x.translate(-X,-Y);if(h.t>.6){x.strokeStyle='#fff3d6';x.lineWidth=2.6;for(let i=0;i<8;i++){const q=X-56+i*16;x.beginPath();x.moveTo(q,Y-70-(i*29%40));x.lineTo(q,Y-120-(i*29%40));x.stroke()}}}
  x.restore()},
 fundoDe(...a){V.fundoDe.apply(this,a);this.pintaTecs(a[0],0)},
 frente(x){V.frente.call(this,x);this.pintaTecs(x,1)}
});}
