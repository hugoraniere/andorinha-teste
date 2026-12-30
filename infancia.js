// Começo da fase 1: a Jandira de 8 anos, três bichinhos bobos, e os anos passando no treino.
// Tudo soma na classe Fase. A menina é a mesma boneca em código: h.tam (tamanho) e h.cr (cabeça grande, bermuda).
const TABUA=2720,TREINO=2605;
// k = tamanho no mundo por ponto da imagem; todos olham para a esquerda no desenho
const MIUDO={siri:{k:.115,v:3,a:'siri',c:'siriV'},gaivota:{k:.12,v:4,a:'gaiP',b:'gaiV',c:'gaiP'},baiacu:{k:.115,v:4,a:'baiP',b:'baiC',c:'baiC'}};
// ela não esperou: foi atrás todo ano, e cada vez chegou mais longe
const TENTA=[[['voz','Três luas passaram. Ela não voltou. Então eu fui.'],['voz','A jangada desmontou.']],[['voz','Com onze anos fui de canoa. Cheguei até a pedra grande. A canoa, não.']],[['voz','Com catorze passei da pedra. A tempestade não deixou.']]];
Object.assign(Fase.prototype,{
 fotoIdade(){const h=this.h,u=this.idade??1;h.tam=mix(.6,1,u);h.cr=1-u;if(this.treino&&!this.quadro)h.x=TREINO-8-34*h.tam},
 mapaMenina(){const m=this.mapa;for(const p of m.P.gente)p.some=1;m.E=[{id:'i1',x:330,mi:1,calado:1,ondas:[['siri'],['siri','siri']]},{id:'i2',x:560,mi:1,calado:1,ondas:[['siri','siri']]},{id:'i3',x:760,mi:1,calado:1,ondas:[['siri'],['siri','siri','siri']]}];m.E.forEach((e,i)=>e.feito=i<this.potes);m.P.perto=m.P.perto.filter(p=>p.x<TREINO-150||p.x>TABUA+60||ALTO[p.n]<30);m.P.frente=m.P.frente.filter(p=>p.x<TREINO-350||p.x>TABUA+900)},
 *menina(){const h=this.h;this.troca={t:this.t-.36,ok:1};this.quadro=null;h.x=70;this.titulo={t:this.t+.3,a:'A Andorinha',b:'Fase 1'};this.guia={D:1};yield()=>h.x>180;this.guia={};yield 2;
  yield this.fala([['jan','Três luas é muito tempo.','triste'],['jan','Vou pintar uma andorinha bem grande. Aí ela acha a praia de longe!','riso']]);
  this.foge={x:h.x+26,t:this.t};this.som('esquiva',.7);yield .5;h.lado=1;yield this.fala([['jan','Ei! As minhas TINTAS!','grito']]);this.viu.inf=1;this.salvo=h.x;this.guarda();this.dicaLuta()},
 andaPote(){if(this.pote&&this.t-this.pote.t>1.05){this.potes++;this.pote=null;this.som('moeda');this.efeito('anel',this.h.x,-30,{d:.3,f:.8});this.guarda()}},
 pegaPote(){const h=this.h;this.pote={c:this.potes,x:h.x+h.lado*46,t:this.t};this.salvo=h.x},
 *pinta(){const h=this.h,m=this.mapa;yield*this.vaiAte(TABUA-34);h.lado=1;this.pintando=this.t;for(let i=0;i<4;i++){yield .5;this.som('esquiva',.35)}yield .5;h.vai('vence');yield .9;
  const n=m.P.gente.find(p=>p.n==='nonato');n.some=0;n.x=TABUA-300;n.lado=1;n.al=TABUA-92;yield()=>n.al===null;n.lado=1;h.lado=-1;
  yield this.fala([['nonato','Bonita andorinha. E bonito tapa naquele siri.'],['jan','Foi soco.','foco'],['nonato','Soco tem o polegar do lado de fora, menina.'],['jan','Se em três luas ela não voltar, eu vou buscar.','foco'],['nonato','Nesse mar? Então aprende a brigar e a remar.']]);yield*this.anos()},
 *vaiAte(x){const h=this.h,t=this.t;if(Math.abs(x-h.x)>5){const d=Math.sign(x-h.x);this.guia={[d>0?'D':'A']:1};yield()=>(x-h.x)*d<4||this.t-t>4;this.guia={};yield .15}},
 // os anos passam: quatro idades no mesmo lugar, o sol e a lua correndo entre elas
 *anos(){const h=this.h,n=this.mapa.P.gente.find(p=>p.n==='nonato');this.troca={t:this.t,f:()=>{h.x=TREINO-34;h.lado=1;h.vx=0;n.x=TREINO-112;n.lado=1;this.treino={x:TREINO,b:-9};this.vis=null}};yield 1;
  const bate=function*(s){for(const k of s){h.lado=1;this.guia={[k]:1};yield .13;this.guia={};const T=this.treino;T.b=this.t;T.f=k==='E'?1.4:1;this.som('bate',.8);this.efeito('estrela',T.x-6,-38*h.tam-6,{d:.13,f:.9+(this.idade||0)*.5});this.faisca(T.x-6,-40*h.tam,0,7,.8);yield .27}yield .35}.bind(this);
  const L=[[0,8,'JJ',['nonato','Polegar para fora. De novo.']],[.36,11,'JJE',['nonato','Melhor. O mar bate mais forte que isso.']],[.7,14,'JEJ',['nonato','Tu vai de novo, não vai?']],[1,18,'JJEE',0]];
  for(const[i,[u,a,s,f]]of L.entries()){if(i){const de=this.idade,t=this.t;this.som('visao',.5);this.dia={t,d:1.7};yield()=>{const k=lim((this.t-t)/1.7,0,1);this.idade=mix(de,u,k*k*(3-2*k));return k>=1};this.dia=null}
   this.anosT={a,t:this.t};yield .5;yield*bate(s);if(i===3){this.treino.q=this.t;this.som('quebra',.8);this.tremor=9;this.poeira(TREINO,16,1.6);this.efeito('anel',TREINO,-34,{d:.3,f:1.4});yield 1}if(f)yield this.fala([f]);if(i<3){this.troca={t:this.t,f:()=>{this.quadro={n:3,k:i,t:this.t,z:[.5,.5,.5,.5]}}};yield .8;const t=this.t;yield this.fala(TENTA[i]);yield()=>this.t-t>3.5;this.troca={t:this.t,f:()=>{this.quadro=null;this.vis=null}};yield .8}}
  yield this.fala([['nonato','Pronto. Esse era o último poste da vila.'],['jan','Já fui no norte, no sul e na pedra grande. Nada.','triste'],['nonato','Força tu tem. Falta saber para onde.']]);h.vai('parado');this.passoH=0;this.salvo=0;this.guarda();yield*this.acha()},
 *pulaAnos(){this.h.vai('parado');this.passoH=0;this.salvo=0;this.guarda();this.idade=1;this.adulta();yield*this.praia()},
 adulta(){this.idade=1;this.treino=this.pintando=this.anosT=this.dia=null;this.mapa=mapaFase();MUNDO=this.mapa.larg;BORDA[1]=MUNDO-10;this.barco={x:this.mapa.chefeX,t:0};for(const e of this.mapa.E)e.feito=0;this.lugar=this.regiao(70)},
 *acha(){this.quadro={n:2,t:this.t,z:[.6,.45,.4,.72],de:null};yield .5;yield this.fala([['voz','Um dia, o mar respondeu.'],['voz','Andorinha sabe voltar. Então eu vou descobrir de onde ela veio.']]);
  this.adulta();yield*this.praia()},
 // ---------- bichinhos: todos avisam antes, todos ficam bobos depois
 miudo(tipo,i){const h=this.h,s=i%2?-1:1,m=this.marujo(lim(h.x+s*(130+i*24),BORDA[0]+16,BORDA[1]-16),'sabre',0),M=MIUDO[tipo];Object.assign(m,{bicho:1,mi:tipo,vida:M.v,max:M.v,y:-190-i*30,vy:60,lado:-s,pausa:.7+i*.6,esc:.5});m.vai('chega')},
 mandaMiudo(m,dt){const h=this.h,E=m.est,d=h.x-m.x,D=Math.abs(d),da=(n,e)=>this.apanha({lado:Math.sign(d)||m.lado,x:m.x,vai:()=>{},vx:0,vida:9},{dano:n,emp:e,para:.05}),vai=(e,p)=>{m.vai(e);if(p!=null)m.pausa=p},ave=m.mi==='gaivota',toca=()=>D<17&&h.y>-26&&m.uma('g')&&da(1,95);
  if(['voa','caido','desmaia'].includes(E))return Caminho.prototype.mandaMarujo.call(this,m,dt);m.t+=dt;
  const cai=e=>{m.vy+=900*dt;m.y+=m.vy*dt;if(m.y>=0){m.y=0;m.vy=0;m.baque=this.t;this.som('passo',.8);this.poeira(m.x,5,.6);vai(e);return 1}};
  if(E==='chega'){if(ave){m.y+=(-62-m.y)*(1-Math.exp(-dt*3));if(m.t>1)vai('plana')}else if(cai('parado'))m.vx=0}
  else if(E==='plana'){m.lado=Math.sign(d)||1;m.vx=(h.x-m.lado*92+Math.sin(this.t*1.7)*26-m.x)*2;m.y+=(-62+Math.sin(this.t*4)*5-m.y)*dt*5;m.pausa-=dt;if(m.pausa<0&&h.vida>0)vai('prepara')}
  else if(E==='parado'||E==='corre'){m.pausa-=dt;m.lado=Math.sign(d)||m.lado;const L=m.mi==='baiacu'?105:58;if(D>L+14){m.vx=m.lado*88;if(E!=='corre')vai('corre')}else{m.vx=0;if(E!=='parado')vai('parado')}m.fase+=Math.abs(m.vx)*dt/26;if(m.pausa<0&&D<L+30&&h.vida>0&&!['voa','caido'].includes(h.est))vai('prepara')}
  else if(E==='prepara'){m.vx=ave?-m.lado*20:0;if(m.t>(m.mi==='baiacu'?.75:.6)){vai('bote');this.som('esquiva',.8);if(m.mi==='siri'){m.vy=-215;m.y=-1;m.vx=lim(d*2.1,-170,170)}else if(ave){m.vx=lim(d*2.3,-260,260)}else m.vx=m.lado*230}}
  else if(E==='bote'){if(m.mi==='siri'){toca();cai('tonto')}else if(ave){m.y=Math.min(0,m.y+128*dt);toca();if(m.y>=0){m.baque=this.t;this.poeira(m.x,7,.8);this.som('passo');vai('tonto')}}else{m.giro=(m.giro||0)+m.vx*dt/15;m.y=-Math.abs(Math.sin(m.t*9))*7;toca();const b=m.x<BORDA[0]+18||m.x>BORDA[1]-18;if(b)m.vx*=-1;if(m.t>1.15){m.y=0;m.giro=0;vai('tonto')}}}
  else if(E==='tonto'){m.vx*=Math.exp(-dt*9);if(m.t>(ave?1.7:1.15)){if(ave){vai('sobe')}else vai('parado',.7+this.r()*.8)}}
  else if(E==='sobe'){m.y-=110*dt;m.vx=-m.lado*60;if(m.y<-58)vai('plana',1.2+this.r())}
  else{m.vx*=Math.exp(-dt*7);if(m.y<0){m.vy+=900*dt;m.y=Math.min(0,m.y+m.vy*dt)}if(m.t>.32)vai(ave?'sobe':'parado',.5)}
  m.x=lim(m.x+m.vx*dt,BORDA[0]+12,BORDA[1]-12);m.anima(dt)},
 fereMiudo(m,o){const duro=m.mi==='baiacu'&&['prepara','bote'].includes(m.est);if(duro){o={...o,dano:o.dano*.34};this.som('estica',.6)}m.vida-=o.dano;m.clarao=.05;m.vx=o.emp*(duro?1.3:.8);m.amassa=.5;m.baque=this.t;this.som('bate',.8);this.golpes=this.t-this.golpeT<1.6?this.golpes+1:1;this.golpeT=this.t;const Y=Math.min(-16,m.y-14);this.faisca(o.x,Y,o.emp>0?0:Math.PI,8,.9);this.efeito('estrela',m.x,Y,{d:.12,f:.9});this.tremor=Math.max(this.tremor,2.5);
  if(m.vida<=0){m.lado=o.emp>0?-1:1;m.vai('voa',{vy:-240,vx:o.emp*1.1,y:Math.min(m.y,-2),quica:0,morto:1});this.som(m.mi==='gaivota'?'estica':'moeda',.7)}else if(!duro){if(m.y<0)m.vy=0;m.vai('dor')}},
 desenhaMiudo(x,m,cor){const M=MIUDO[m.mi],A=ARTE.fase,E=m.est,T=this.t,t=m.t,voa=E==='voa'||E==='caido',ar=['chega','plana','bote','sobe','prepara','dor'].includes(E)&&m.mi==='gaivota'&&m.y<-3,cheio=m.mi==='baiacu'&&(E==='prepara'&&t>.15||E==='bote');
  const n=voa?M.c:ar||cheio?M.b:E==='tonto'&&m.mi==='siri'?M.c:M.a,[a,b,w,h]=A.q[n],k=M.k*(ar?1.02:1);let sx=1,sy=1,r=0,dy=0;const q=T-(m.baque??-9);if(q<.35){const s=Math.sin(q*24)*Math.exp(-q*9)*.45;sy-=s;sx+=s*.7}
  if(E==='corre'){r=Math.sin(m.fase*6.28)*.13;dy=-Math.abs(Math.sin(m.fase*6.28))*4}else if(E==='parado'){sy+=Math.sin(T*5+m.x*.05)*.035}else if(E==='plana'||E==='sobe'||E==='chega'){const f=Math.sin(T*(E==='sobe'?26:15));if(ar){sy+=f*.2;dy=-f*2.5}}
  else if(E==='prepara'){if(m.mi==='baiacu'){const u=lim(t/.6,0,1);sx=sy=.7+u*.42+Math.sin(T*50)*.03}else if(ar){r=.35;sy+=Math.sin(T*30)*.1}else{sy=.74+Math.sin(T*55)*.04;sx=1.16}}else if(E==='bote'){r=m.mi==='siri'?-.35:m.mi==='baiacu'?(m.giro||0)*m.lado*-1:.55}else if(E==='tonto'){r=Math.sin(t*9)*.1*Math.exp(-t)}
  if(voa)r=E==='voa'?(m.giro||0)*-m.lado:m.mi==='siri'?0:2.8;const im=cor==='p'?A.miP:m.clarao>0?A.miB:A.i,meio=voa||m.mi==='baiacu'&&E==='bote';
  x.save();x.translate(m.x,CHAO+m.y+dy);x.scale(-m.lado*k*sx,k*sy);if(meio)x.translate(0,-h/2);x.rotate(-r);x.drawImage(im,a,b,w,h,-w/2,meio?-h/2:-h,w,h);x.restore();
  if(cor==='p')return;if(E==='prepara'){const Y=CHAO+m.y-h*k-9;x.font='900 15px Painel,system-ui';x.textAlign='center';x.lineWidth=3.4;x.strokeStyle=TINTAM;x.fillStyle='#ff6a4a';x.strokeText('!',m.x,Y);x.fillText('!',m.x,Y);x.textAlign='left'}
  if(E==='tonto')for(let i=0;i<3;i++){const u=T*5+i*2.1;x.fillStyle='#ffd35c';x.strokeStyle=TINTAM;x.lineWidth=1;x.beginPath();x.arc(m.x+Math.cos(u)*11,CHAO+m.y-h*k-5+Math.sin(u)*3,2,0,7);x.fill();x.stroke()}},
 // ---------- tábua, poste, potes e o céu que corre
 peca(x,n,X,Y,k,r=0,px=.5,py=1){const[a,b,w,h]=ARTE.fase.q[n];x.save();x.translate(X,Y);x.rotate(r);x.scale(k,k);x.drawImage(ARTE.fase.i,a,b,w,h,-w*px,-h*py,w,h);x.restore()},
 cenaMenina(x){const t=this.t;if(this.passoH>=0&&!this.treino)return;this.peca(x,'tabua',TABUA,CHAO+2,.2);const u=this.pintando?lim((t-this.pintando)/2.4,0,1):0;if(u>0){const[,,,h]=ARTE.fase.q.tabua;x.save();x.translate(TABUA,CHAO+2-h*.2*.66);x.beginPath();x.rect(-26,-22,52*u,44);x.clip();this.peca(x,'ave',0,0,.2,0,.5,.5);x.restore()}
  if(this.potes>=3)[0].forEach(i=>this.peca(x,'pote'+i,TABUA+30+i*13,CHAO+3+i%2*3,.085));
  const T=this.treino;if(T){const q=t-T.b,s=q<.8?Math.sin(q*26)*Math.exp(-q*6)*.2*(T.f||1):0;if(T.q)this.peca(x,'posteQ',T.x+8,CHAO+3,.2,0);else this.peca(x,'poste',T.x,CHAO+3,.2,Math.max(s,-.1))}
  const f=this.foge;if(f){const q=t-f.t,X=f.x+Math.max(0,q-.25)*150;if(q>3)this.foge=null;else{x.save();x.translate(X,CHAO-Math.abs(Math.sin(q*16))*5);x.scale(-1,1);const[a,b,w,h]=ARTE.fase.q.siri;x.rotate(Math.sin(q*32)*.1);x.scale(.115,.115);x.drawImage(ARTE.fase.i,a,b,w,h,-w/2,-h,w,h);x.restore();this.peca(x,'pote0',X,CHAO-22-Math.abs(Math.sin(q*16))*5,.085,Math.sin(q*32)*.15)}}
  const p=this.pote;if(p){const q=t-p.t,h=this.h,k=lim((q-.7)/.35,0,1);this.peca(x,'pote'+p.c,mix(p.x,h.x,k*k),CHAO-Math.abs(Math.sin(Math.min(q/.7,1)*Math.PI*1.5))*34*(1-q*.6)-k*34,.12,0)}},
 pintaDia(x,W,H){const d=this.dia;if(!d)return;const u=lim((this.t-d.t)/d.d,0,1),v=(u*3)%1,n=lim(1.4-Math.abs(v-.5)*4.6,0,1),c=lim(1-Math.abs(Math.abs(v-.5)-.27)*9,0,1),b=Math.min(1,u*8,(1-u)*8);x.setTransform(1,0,0,1,0,0);x.save();x.globalCompositeOperation='multiply';x.globalAlpha=b*c*.6;x.fillStyle='#ff9a5e';x.fillRect(0,0,W,H);x.globalAlpha=b*n*.82;x.fillStyle='#38508e';x.fillRect(0,0,W,H);x.restore();
  for(const[o,cor]of[[0,'#ffd35c'],[.5,'#f3efe0']]){const a=((v+o+.25)%1)*2;if(a>1)continue;const X=W*a,Y=H*(.42-Math.sin(a*Math.PI)*.3);x.globalAlpha=b;x.fillStyle=cor;x.strokeStyle=TINTAM;x.lineWidth=H*.008;x.beginPath();x.arc(X,Y,H*.055,0,7);x.fill();x.stroke();x.globalAlpha=1}},
 pintaAnos(x,W,H){const a=this.anosT;if(!a||this.dia||this.quadro)return;const u=this.t-a.t;x.globalAlpha=lim(u*3,0,1);this.letra(x,a.a+' anos',W/2,H*.16+(1-lim(u*4,0,1))*H*.03,H*.085,'#ffd35c');x.globalAlpha=1}});
