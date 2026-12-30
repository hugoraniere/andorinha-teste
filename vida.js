// Vida nas figuras: moradores no traço da Jandira (kit-gente.js) e os gestos dela em paz. Tudo em código, sem imagem.
// Cada morador: nome, tamanho e a pose de agora = função(tempo, fala 0..1, aceno 0..1, pessoa).
const SENTA=o=>({...PH.calma,y:-330,px:235,py:-118,fx:165,fy:-118,banco:1,sentado:1,lx:210,ly:-420,...o});
const NA_MAO={x:190,y:-560};
const MORADOR={
 dalva:{nome:'Dalva',tam:.99,f:()=>GENTE.FICHA.dalva,p:(t,f,o)=>{const s=S_(t*1.7)*8-vez(t,5.5,.8)*70-o*110-f*(24+34*S_(t*3.7));return{...PH.calma,cara:f>.2||o>.2?'riso':'calma',obj:'cesto',mx:195,my:-560+s,ma:-.6,lx:290,ly:-560+s,la:-.4}}},
 nonato:{nome:'Seu Nonato',tam:1.02,f:p=>GENTE.nonato(p.v??1),p:(t,f,o,p)=>{const v=p.v??1,b=v>.45;return b?{...PH.calma,cara:o>.3?'riso':'calma',inc:.19*v,cab:-.13*v,obj:'bengala',objA:f*.1*S_(t*2),mx:205-o*20,my:-560-Math.max(0,S_(t*2.4))*f*130-o*190-vez(t,4.2,.45)*34,ma:.35,lx:f>.3?300+S_(t*4)*40:60,ly:f>.3?-720+S_(t*3.1)*50:-520,la:f>.3?-.5:.3,aberta:f>.3?1:0}
  :{...PH.calma,cara:o>.3?'riso':'calma',tor:.1,mx:20,my:-618,ma:.9,lx:f>.3||o>.2?330+S_(t*4)*40:150,ly:f>.3||o>.2?-760+S_(t*3.1)*60-o*200:-615,la:f>.3||o>.2?-.5:.6,aberta:f>.3||o>.2?1:0}}},
 beto:{nome:'Beto',tam:.64,f:()=>GENTE.FICHA.beto,p:(t,f,o,p)=>({...PH.calma,cara:p.susto?'susto':f>.15||o>.1||vez(t,6,2)>.2?'riso':'calma',obj:'barquinho',mx:215+S_(t*2.4)*18,my:-640+S_(t*2.4)*26-o*330-f*(60+70*S_(t*6))-vez(t,3.6,1)*90,ma:-.1,lx:p.susto?230:130,ly:p.susto?-1000+S_(t*20)*30:-520,aberta:p.susto?1:0,cab:S_(t*2.1)*.05})},
 quiteria:{nome:'Quitéria',tam:1,baixo:27,f:()=>GENTE.FICHA.quiteria,p:(t,f)=>({...PH.calma,cara:vez(t,7,2.4)>.3&&f<.1?'riso':'calma',obj:'pano',mx:200+S_(t*3.2)*60*(1-f)+f*50,my:-640-f*(70+60*S_(t*2.6)),ma:-.2,lx:f>.2?320:180,ly:f>.2?-760+S_(t*3)*50:-600,la:-.4,aberta:f>.2?1:0,cab:S_(t*1.1)*.03})},
 ruivo:{nome:'Ruivo',tam:1,f:()=>GENTE.FICHA.ruivo,p:(t,f)=>{const b=Math.min(1,vez(t,5,2.2)*1.6)*(1-f);return SENTA({cara:f>.2?'susto':b>.6?'calma':'calma',fecha:b>.6,obj:'caneca',objA:-b*.7,mx:mix(230,92,b)+f*S_(t*3)*50,my:mix(-470,-640,b)-f*90,ma:mix(-.1,-.5,b),inc:.06-b*.16,cab:.02-b*.2,lx:200,ly:-430})}},
 tranca:{nome:'Moça da trança',tam:.95,f:()=>GENTE.FICHA.tranca,p:(t,f)=>SENTA({cara:f>.1||vez(t+2,7,2)>.3?'riso':'calma',obj:'cartas',objA:S_(t*1.3)*.06,mx:285,my:-490-vez(t,6,.6)*90-f*(40+50*S_(t*4)),ma:-.5,inc:.05+S_(t*1.5)*.012,cab:vez(t+2,7,1.4)*.08})},
 velho:{nome:'Velho das cartas',tam:.98,f:()=>GENTE.FICHA.velho,p:(t,f)=>SENTA({cara:'foco',obj:'cartas',objA:S_(t*1.1)*.05,mx:285,my:-470-vez(t+3,6,.6)*90,ma:-.5,inc:.13+S_(t*1.2)*.012,cab:-.04-vez(t+1,6.5,1.6)*.1,lx:230,ly:-440-f*Math.max(0,S_(t*6))*110})},
 dorme:{nome:'Dorminhoco',tam:1,ronca:1,f:()=>GENTE.FICHA.dorme,p:(t,f)=>SENTA({fecha:1,cara:'calma',x:-20,inc:.8+S_(t*1.5)*.022-f*.12,cab:.2+S_(t*1.5)*.02-f*.2,mx:330,my:-470,ma:.1,lx:430,ly:-480,la:.1})}};
Object.assign(PH,{
 calma:pose('sossego',{cara:'calma'}),
 cintura:pose('sossego',{cara:'calma',tor:.05,mx:20,my:-618,ma:.9,lx:150,ly:-615,la:.6}),
 explica:pose('sossego',{cara:'calma',inc:.05,lx:330,ly:-735,la:-.35,mx:-40,my:-520}),
 peito:pose('sossego',{cara:'calma',mx:150,my:-735,ma:-.5,lx:110,ly:-520}),
 mostra:pose('sossego',{cara:'calma',inc:.07,lx:400,ly:-800,la:-.1,mx:-60,my:-530}),
 punho:pose('sossego',{cara:'foco',inc:.06,lx:250,ly:-850,la:-.9,mx:-60,my:-540}),
 alonga:pose('sossego',{cara:'calma',y:-588,inc:-.12,cab:-.16,mx:30,my:-1205,ma:-1.4,lx:120,ly:-1190,la:-1.4}),
 coca:pose('sossego',{cara:'calma',cab:.1,mx:70,my:-985,ma:-1.2,lx:120,ly:-515}),
 baixo:pose('sossego',{cara:'calma',x:-30,y:-352,inc:.4,tor:.1,cab:-.24,mx:120,my:-400,ma:.6,lx:260,ly:-420,la:.5,px:190,fx:-190,fy:-140,fa:.35}),
 pincel:pose('sossego',{cara:'riso',inc:.08,lx:380,ly:-740,la:-.1,mx:-60,my:-520})});
Fase.figuraBase=Fase.prototype.figura;
Object.assign(Fase.prototype,{
 // ---------- Jandira em paz: respira, pisca, gesticula quando fala, acena com a cabeça quando ouve, se distrai quando espera
 falando(n){const c=this.conv;return!!c&&this.quem()===n&&(this.t-c.t)*42<c.l[c.i][1].length},
 postura(q){const c=this.conv,t=this.t;let r;
  if(this.pintando&&t-this.pintando<2.6&&!c){const s=t*8;r={...PH.pincel};r.lx+=S_(s*.6)*70;r.ly+=S_(s)*110;return r}
  if(c){const[n,s,ex]=c.l[c.i],u=t-c.t;if(n==='jan'){const cara=CARAS.includes(ex)?ex:'calma',g=cara==='triste'?'peito':cara==='foco'||cara==='grito'?'punho':cara==='riso'?'mostra':['explica','cintura','mostra'][(c.i+s.length)%3],f=this.falando('jan')?1:.25;
    r={...PH[g],cara};if(g!=='cintura'){r.lx+=S_(u*6.5)*22*f;r.ly+=S_(u*8.2+1)*30*f}r.cab+=S_(u*7)*.05*f;r.inc+=S_(u*3.1)*.03*f}
   else{r={...PH[c.i%2?'cintura':'calma']};r.cab+=vez(u,2.1,.5)*.13}return r}
  // esperando o jogador: um gesto de cada vez, com calma entre eles
  r={...PH.calma};if(q.gi)this.girou=t;const u=Math.min(q.t,t-(this.girou??-9))-3;if(!this.cena&&!this.troca&&q.est==='parado'&&u>0){const v=u%13;if(v<2){r={...PH.alonga};r.inc+=S_(v*3)*.05}else if(v>4.2&&v<6.2){r={...PH.coca};r.mx+=S_(v*17)*14}else if(v>8.4&&v<11.4){r={...PH.cintura};r.cab+=S_(v*2.2)*.12}}
  r.inc+=S_(t*.9)*.012;return q.bx>.01?mescla(r,PH.baixo,q.bx):r},
 // ---------- virar de lado: junta os pés, baixa um pouco, troca de lado no meio e abre de novo. Nunca vira tira fina.
 giro(q,dur=.24){const l=q.lado||1;q.lv??=l;if(l!==q.lv&&!q.gi)q.gi=this.t+1e-6;if(!q.gi)return 0;const g=(this.t-q.gi)/dur;if(g>=.5)q.lv=l;if(g>=1||g<-.1){q.gi=0;return 0}return S_(g*Math.PI)},
 junta(p,k){if(!k)return p;p={...p};for(const n of['px','fx'])p[n]*=1-.8*k;for(const n of['mx','lx'])p[n]+=(40-p[n])*.55*k;p.y+=22*k;p.inc*=1-.8*k;p.cab+=.12*k;if(k>.5&&!p.fecha)p.cara='vira';return p},
 figura(x,q,cor){if(q!==this.h||!this.paz||!['parado','freia','corre'].includes(q.est)){if(q===this.h){q.lv=q.lado;q.gi=0;q.gk=0}return Fase.figuraBase.call(this,x,q,cor)}const l=q.lado;q.gk=this.giro(q,.18);q.lado=q.lv;Fase.figuraBase.call(this,x,q,cor);q.lado=l},
 poe(q,eu,p,dt){if(eu){const b=this.teclas?.S&&!this.conv&&!this.cena&&!this.teclas.A&&!this.teclas.D&&['parado','freia'].includes(q.est)?1:0;q.bx=(q.bx||0)+(b-(q.bx||0))*(1-Math.exp(-dt*14));if(q.bx>.01&&this.pazN<1&&q.est==='parado')p=mescla(p,PH.baixo,q.bx*(1-this.pazN))}p=Caminho.prototype.poe.call(this,q,eu,p,dt);if(eu){p.pisca=GOLPES[q.est]?0:(this.t+.4)%3.3<.12||(this.t%7.9)<.11?1:0;p.boca=this.falando('jan')?Math.abs(S_(this.t*11))*(.55+.45*S_(this.t*3.7)):0;p=this.junta(p,q.gk)}return p},
 // ---------- moradores: passeiam quando ela está longe, param, viram e cumprimentam quando ela chega
 passeia(){if(this.dentro)return;const h=this.h,livre=this.paz&&!this.conv&&!this.cena&&!this.troca&&this.passoH>0;
  for(const p of this.mapa.P.gente){const R={nonato:[30,17],dalva:[18,19],beto:[70,95]}[p.n];if(!R||p.some||p.al!=null)continue;const D=Math.abs(p.x-h.x);
   if(!livre||D<125){if(p.anda)p.anda=0;if(livre&&D<112&&this.t-(p.oi??-99)>14)p.oi=this.t;continue}
   if(p.casa===undefined||Math.abs(p.x-p.casa)>R[0]+30){p.casa=p.x;p.vaiX=p.x;p.para=this.t+1+p.s%2}
   if(Math.abs(p.vaiX-p.x)<1.5){if(p.anda){p.anda=0;p.para=this.t+1.6+1.3*Math.abs(S_(this.t+p.s))}else if(this.t>p.para)p.vaiX=p.casa+R[0]*(p.x>p.casa?-1:1)*(.55+.45*Math.abs(S_(this.t*3+p.s)))}
   else{const s=Math.sign(p.vaiX-p.x);p.anda=1;p.lado=-s;p.x+=s*R[1]*DT;p.fa=(p.fa||0)+R[1]*DT/(R[1]>50?34:44)}}},
 // ---------- desenho do morador: anda com o passo do kit, fala, pisca e acompanha quem fala
 posa(p,T,f,o){const D=MORADOR[p.n];let r={...D.p(T,f,o,p)};if(p.corre||p.anda){const c=corridaN(p.corre?this.t*1.9:p.fa||0,p.corre?.8:0),k=p.corre?1:.62;for(const n of['px','fx'])r[n]=c[n]*k;for(const n of['py','fy'])r[n]=-118+(c[n]+118)*k;r.pa=c.pa*k;r.fa=c.fa*k;r.y=mix(-572,c.y,p.corre?1:.3);r.inc+=p.corre?.22:.04;if(p.corre){r.lx=c.lx;r.ly=c.ly}}
  const fala=this.falando(p.n);r.pisca=r.fecha||(T%3.7<.13||T%8.3<.11)?1:0;r.boca=fala?Math.abs(S_(this.t*11))*(.6+.4*S_(this.t*4.3)):0;if(fala&&r.cara==='riso')r.cara='calma';r.y+=S_(T*2)*4;r.cab+=f*S_(T*4.4)*.06+(this.conv&&!f?vez(T,2.7,.5)*.1:0);r.inc+=f*S_(T*2.2)*.02;return r},
 boneco(x,p,y0=CHAO-7){if(p.n==='mesa'){const A=ARTE.fase,[a,b,w,h]=A.q.mesa,k=.13;x.drawImage(A.i,a,b,w,h,p.x-w*k/2,y0+p.y-h*k,w*k,h*k);return}
  const D=MORADOR[p.n],T=this.t+p.s*3,L=this.conv&&this.quem()===p.n,dt=lim(this.t-(p.vt??this.t),0,.06);p.vt=this.t;p.fv=(p.fv||0)+((L?this.falando(p.n)?1:.35:0)-(p.fv||0))*(1-Math.exp(-dt*9));
  const o=Math.min(1,1.6*vez(lim(this.t-(p.oi??-9),0,1.3),1.31,1.3)),pu=p.corre?Math.abs(S_(this.t*12))*3:p.n==='beto'?o*Math.abs(S_(this.t*11))*7:0;if(p.n==='nonato')p.v=this.passoH<0?this.idade:1;
  if(!p.fixo&&!p.atras){x.fillStyle='rgba(40,18,10,.3)';x.beginPath();x.ellipse(p.x,y0,15*D.tam,3.2,0,0,7);x.fill()}
  const gk=p.fixo||p.atras?0:this.giro(p),vira=1-.16*gk,lv=p.fixo||p.atras?p.lado||1:p.lv,k=ALTH/1144*D.tam;// redesenha a figura 20 vezes por segundo numa folha própria; nos quadros do meio só cola: metade do peso, e o olho não nota
  const E=x.getTransform().d,z=k*E,C=p.cv||(p.cv=document.createElement('canvas')),w=Math.ceil(1500*z),h=Math.ceil(1620*z);
  if(gk||p.gkA||!(this.t-(p.cvT??-9)<.049)||this.t<p.cvT||Math.abs(p.cvZ/z-1)>.03){const d=lim(this.t-(p.cvT??this.t),0,.06);p.cvT=this.t;p.cvZ=z;if(C.width!==w||C.height!==h){C.width=w;C.height=h}const y=C.getContext('2d');y.setTransform(1,0,0,1,0,0);y.clearRect(0,0,w,h);y.setTransform(z,0,0,z,750*z,1450*z);KIT.usar(y,0);p.gkA=gk;GENTE.gente(this.junta(this.posa(p,T,p.fv,o),gk),p.st||(p.st={}),d,0,D.f(p));KIT.usar(x,0)}
  x.save();x.translate(p.x,y0+(p.y||0)-pu+(D.baixo||0));x.scale(-lv*k*vira,k);x.drawImage(C,-750,-1450,C.width/p.cvZ,C.height/p.cvZ);x.restore();
  if(D.ronca)for(let i=0;i<3;i++){const u=(this.t*.35+i/3)%1;x.globalAlpha=S_(u*Math.PI);x.font=`900 ${7+u*7}px Painel,system-ui`;x.lineWidth=2.4;x.strokeStyle='#fff8e6';x.fillStyle=TINTAM;const X=p.x-18+u*16,Y=y0-58-u*26;x.strokeText('z',X,Y);x.fillText('z',X,Y);x.globalAlpha=1}},
 // retrato da caixa de fala: o mesmo desenho do corpo, só que de perto
 busto(x,n,X,Y,R,fala,susto){const T=this.t,b=fala?S_(T*9)*R*.02:0;x.save();KIT.usar(x,0);
  const pisca=T%3.3<.12?1:0,boca=fala?Math.abs(S_(T*11))*(.6+.4*S_(T*3.7)):0,cab=fala?S_(T*5)*.04:S_(T*1.3)*.015;
  if(n==='jan'){const cr=1-(this.idade??1),k=R/(250+cr*90);x.translate(X-R*(.1+cr*.08),Y+R+b);x.scale(k,k);x.translate(0,730+cr*10);KIT.heroi({...PH.sossego,cr,cab,pisca,boca,semLuva:this.tem&&!this.tem.has('luvas'),cara:CARAS.find(c=>c===this.conv?.l[this.conv.i][2])||'calma'},this.rj||(this.rj={}),DT,0)}
  else{const D=MORADOR[n],q=this.mapa.P.gente.find(p=>p.n===n)||{},F=D.f(q),k=R/(F.cz?350:F.topo==='palha'?330:290);x.translate(X+R*.12,Y+R+b);x.scale(-k,k);x.translate(0,F.cz?730:F.barba>1?690:725);(this.rg||(this.rg={}))[n]??={};GENTE.gente({...PH.calma,cab,pisca:n==='dorme'?1:pisca,boca,cara:susto?'susto':n==='velho'?'foco':'calma'},this.rg[n],DT,0,F)}x.restore()}
});
