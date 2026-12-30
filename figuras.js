// Quem é quem: poses, golpes e roupa de cada um.
const G0=P([0,22.5],10,-.35,-2,[10,0],[-10,0,14],[7,-1],[14,-3]);
const H={guarda:G0,
 j1:P([-2,21.5],2,.5,2,[11,0],[-10,0,8],[7,0],[4,1]),j2:P([6,21],20,-1,-10,[15,0],[-10,0,34],[4,1],[25,-3]),j3:P([4,21.5],14,-.6,-6,[14,0],[-10,0,24],[6,0],[14,0]),
 c1:P([-2,20.5],-4,-1,8,[12,0],[-11,0,6],[-11,-2],[14,-4]),c2:P([10,19.5],31,1,-20,[17,0],[-12,1,52],[31,-1],[-5,4]),c3:P([8,20.5],24,.7,-14,[16,0],[-11,0,40],[17,3],[-3,4]),
 kc:P([-4,17],30,.9,-14,[-17,11,75],[6,0],[13,5],[-13,10]),k1:P([1,20],22,.8,-10,[2,12,40],[4,0],[-8,3],[13,-2]),k2:P([1,25.5],-34,-.9,20,[30,36,-62],[1,0,-20],[-13,4],[9,-8]),k3:P([2,24],-14,-.4,8,[24,16,-10],[-1,0],[-9,3],[10,0]),k4:P([4,18],18,0,-8,[15,0],[-9,0,30],[6,5],[11,1]),
 t1:P([-7,19],-20,-1,14,[14,0,-14],[-13,0],[-24,-3],[17,-3]),t1b:P([-8,18],-24,-1,16,[14,0,-18],[-14,0],[-44,-6],[18,-4]),t2:P([13,17.5],38,1,-26,[21,0],[-14,1,56],[150,2],[-9,3]),t3:P([11,18.5],32,1,-22,[20,0],[-13,0,48],[146,4],[-8,4]),t4:P([4,21],6,.5,0,[15,0],[-10,0,20],[13,-9],[3,3]),
 d1:P([-3,19],-6,.2,6,[12,0],[-13,0,-4],[9,-3],[12,-6]),d2:P([-4,18.5],4,.1,8,[13,0],[-14,0,-6],[11,-9],[11,-11]),
 m1:P([2,20],16,-.9,-6,[14,0],[-12,0,24],[-6,2],[12,-2]),m2:P([4,19.5],22,.9,-14,[15,0],[-12,0,30],[12,-2],[-6,2]),
 r1:P([0,17],34,0,18,[10,0],[-10,0,16],[4,9],[7,9]),r2:P([0,25.5],-16,0,-16,[9,0,-6],[-9,0],[-13,13],[14,13]),r3:P([0,25],-10,0,-4,[9,0],[-9,0],[-11,14],[12,14]),
 v1:P([1,11.5],30,.4,-12,[14,0],[-12,0,34],[9,14],[-6,6]),v2:P([1,10],34,.4,-14,[14,0],[-12,0,38],[9,13],[-7,5]),v3:P([2,20],14,-.4,-8,[13,0],[-12,0,10],[6,4],[13,2]),
 b1:P([-3,21],-8,-.8,-8,[12,0],[-10,0],[-4,-13],[13,1]),b2:P([-6,20],-26,-1,-4,[13,0,-10],[-13,0],[-16,-22],[17,2]),b3:P([15,15.5],44,1,-30,[24,0],[-15,2,60],[28,2],[-11,2]),b4:P([10,18],26,.8,-14,[19,0],[-13,0,44],[20,6],[-7,4]),
 e1:P([-9,17],-34,.4,24,[6,0],[-15,0],[10,4],[-8,-2]),e2:P([-4,19],-12,.2,10,[9,0],[-12,0],[8,2],[-2,2]),
 dor:P([-6,20],-30,.3,-14,[10,3],[-7,0],[12,-2],[-11,-8]),voa:P([0,20],-66,.1,-16,[15,10,-20],[6,17,-10],[13,-9],[-10,-11]),chao:P([-3,5.5],-78,0,-6,[20,1,-60],[13,1,-70],[-7,8],[9,8]),senta:P([-3,9],22,.2,12,[15,0],[-6,1,50],[6,10],[-9,11]),
 sobe:P([1,23],4,.4,-10,[7,12,10],[-5,3,50],[9,-8],[-7,-3]),cai:P([0,23],-3,-.2,8,[8,5,10],[-7,9,30],[9,-11],[-11,-9]),pousa:P([1,13],26,0,-4,[11,0],[-10,0,20],[8,8],[-9,3]),freia:P([-6,19],-16,.2,10,[15,0,-22],[-7,0],[9,2],[-7,3]),
 w1:P([0,25],-4,.2,-2,[8,0],[-8,0],[4,9],[-5,10]),w2:P([0,25.5],-10,.5,-10,[9,0],[-8,0],[6,-16],[-6,12]),x1:P([8,18],30,1,-16,[18,0],[-13,1,50],[24,-2],[-6,3]),
 // marinheiros e capitão
 Mg:P([0,23.5],6,.3,-2,[8,0],[-8,0,8],[10,2],[6,6]),Mm:P([-2,22.5],0,-.4,2,[10,0],[-10,0],[9,-5],[15,-4]),Mt:P([-5,22],-12,-.4,4,[10,0],[-11,0],[5,-6],[11,-5]),
 Ms1:P([-3,22],-14,-.8,4,[10,0],[-9,0],[-6,-15],[10,0]),Ms2:P([8,18.5],34,.9,-18,[17,0],[-11,0,46],[17,7],[-7,3]),Ms3:P([5,20],20,.5,-10,[14,0],[-10,0,24],[13,10],[-5,5]),
 Mf1:P([0,24],-10,0,-22,[7,0],[-7,0],[2,12],[-3,12]),Mf2:P([1,12],8,0,26,[6,0],[-9,1,50],[3,12],[-4,12]),Mf3:P([2,4.5],82,0,8,[-15,1,80],[-18,1,84],[9,-2],[5,5]),
 Cg:P([0,23.5],5,.2,-2,[10,0],[-10,0],[9,9],[-3,15]),Cw:P([-6,22],-24,-1,10,[13,0,-8],[-12,0],[-12,-16],[13,2]),Cs:P([11,17],42,1,-22,[20,0],[-13,0,50],[19,10],[-11,0]),Cr:P([8,19],30,.7,-12,[17,0],[-12,0,30],[16,12],[-7,6]),
 Cf:P([0,23],-3,0,2,[11,0],[-11,0],[6,8],[8,7]),Cu:P([0,21],-16,0,-20,[13,0],[-13,0],[-13,3],[15,3]),Cd:P([-7,19],-24,.4,14,[11,0],[-13,0],[10,0],[-10,-6]),Cz:P([8,19],38,.4,-24,[16,6],[-13,2,60],[-9,4],[8,4]),Cx:P([7,19],26,.9,-12,[17,0],[-12,0,40],[20,2],[-8,4])};
// k = quadros; ate = [começo, fim] em que acerta. O começo é o instante em que a arma CHEGA no corpo do outro, não o começo da descida (medido em estudos/videos-29-12.md)
const LUTA={
 s1:{k:[[0,H.guarda],[.055,H.j1],[.10,H.j2,'r'],[.17,H.j3],[.30,H.guarda]],ate:[.07,.13],alc:46,dano:1,emp:50,liga:.17,dur:.30,anda:120,som:'corte',para:.045},
 s2:{k:[[0,H.j3],[.075,H.c1],[.13,H.c2,'r'],[.23,H.c3],[.40,H.guarda]],ate:[.10,.17],alc:52,dano:2,emp:90,liga:.25,dur:.40,anda:170,som:'corte',para:.07,preto:'F'},
 s3:{k:[[0,H.c3],[.11,H.k1],[.19,H.k2,'r'],[.27,H.k2],[.40,H.k3],[.50,H.k4,'r'],[.66,H.guarda]],ate:[.14,.23],alc:58,dano:3,emp:170,sobe:150,liga:.5,dur:.66,anda:110,som:'pesado',para:.10,chute:1},
 // chute solto depois de segurar o botão: a perna vem lá de trás; a força entra em jogo.js, FORCA
 s3c:{k:[[0,H.kc],[.05,H.k1],[.11,H.k2,'r'],[.21,H.k2],[.34,H.k3],[.46,H.k4,'r'],[.64,H.guarda]],ate:[.085,.17],alc:58,dano:3,emp:170,sobe:150,liga:.49,dur:.64,anda:150,som:'pesado',para:.10,chute:1},
 marreta:{k:[[0,H.Cg],[.36,H.Cw],[.62,H.Cw],[.70,H.Cs,'a'],[1,H.Cr],[1.3,H.Cg]],ate:[.68,.745],alc:74,dano:2,emp:330,sobe:170,dur:1.3,anda:110,som:'pesado',para:10/60},
 sabre:{k:[[0,H.Mg],[.26,H.Ms1],[.42,H.Ms1],[.50,H.Ms2,'a'],[.7,H.Ms3],[.95,H.Mg]],ate:[.492,.56],alc:46,dano:1,emp:120,dur:.95,anda:80,som:'corte',para:.05}};
const olho=(S,x,y,f)=>{S.fillStyle='#fffaf0';S.fillRect(x,y,3.2,3.4);S.fillStyle=f||'#1b1020';S.fillRect(x+1.5,y+.5,1.7,2.6)};
class Heroi extends Corpo{
 constructor(o){super({vida:16,pele:['#b56b45','#874b3a','#e0a075'],pq:['#d98a72','#a8564e','#ffc9a8'],TW:210,TH:150,...o});this.lenco=[new Pano(9,4.4),new Pano(8,4,{v:20,g:190})];this.faixa=new Pano(7,3.6,{v:9,g:260});this.colete=new Pano(4,4,{v:10,g:300,ar:5});this.calor=0;this.energia=1}
 anima(dt,j){const t=this.t,g=LUTA[this.est],E=this.est,T=this.idade;let p;this.boca=0;this.alvoH={F:0,B:0};this.punhoR=0;
  if(g){p=trilha(g.k,t);if(g.preto&&t<g.ate[1]+.12)this.alvoH[g.preto]=1;this.boca=t>g.ate[0]-.03&&t<g.ate[1]+.06?1:0}
  else if(E==='corre'){p=passada(this.fase,'corre',lim(Math.abs(this.vx)/100,.45,1));if(this.calor>.3)p={...p,l:p.l+12,F:[-15,2],B:[-12,3]}}
  else if(E==='freia')p=trilha([[0,H.freia],[.16,H.freia],[.28,H.guarda]],t);
  else if(E==='carga'){const u=lim(t/CARGA,0,1);p=trilha([[0,this.deChute?H.k1:H.guarda],[.14,H.kc,'r'],[9,H.kc]],t);p={...p,q:[p.q[0]-u*3+Math.sin(T*64)*u,p.q[1]-u*3],l:p.l+u*8}}
  else if(E==='esquiva')p=trilha([[0,H.guarda],[.06,H.e1,'r'],[.24,H.e1],[.42,H.e2],[.5,H.guarda]],t);
  else if(E==='defesa'){p=trilha([[0,H.d1],[.08,H.d2,'m'],[9,H.d2]],t);const q=this.baque||0;p={...p,q:[p.q[0]-q*5,p.q[1]-q*2],l:p.l-q*8};this.baque=q*Math.exp(-dt*12);this.alvoH={F:1,B:1}}
  else if(E==='jato'){p=trilha([[0,H.guarda],[.16,H.t1],[.36,H.t1b],[.44,H.t2,'a'],[.56,H.t3],[.70,H.t4,'m'],[.86,H.guarda]],t);this.punhoR=t<.36?6:t<.56?10:7;this.alvoH.F=t>.12&&t<.72?1:0;this.boca=t>.34&&t<.62?1:0}
  else if(E==='temporal'){const u=Math.sin(t*46);p=t<.18?trilha([[0,H.guarda],[.12,H.t1],[.18,H.m1]],t):t<1.28?meio(H.m1,H.m2,.5+.5*u):trilha([[1.28,H.m2],[1.38,H.c1],[1.46,H.c2,'r'],[1.62,H.c3],[1.82,H.guarda]],t);this.alvoH={F:t<1.6?1:0,B:t<1.3?1:0};this.boca=t>.15&&t<1.6?1:0}
  else if(E==='rei'){p=trilha([[0,H.guarda],[.3,H.r1],[.5,H.r1],[.58,H.r2,'r'],[1.35,H.r3],[1.6,H.guarda]],t);if(t>.55&&t<1.3)p={...p,l:p.l+Math.sin(T*70)*.8}}
  else if(E==='ferve'){const b=t>.22&&t<.85?Math.sin(t*34)*.5+.5:0;p=trilha([[0,H.guarda],[.18,H.v1,'r'],[.85,H.v1],[.95,H.v3,'m'],[1.2,H.guarda]],t);if(b)p=meio(p,H.v2,b)}
  else if(E==='baleia'){p=trilha([[0,H.guarda],[.18,H.b1],[.5,H.b2],[1.12,H.b2],[1.24,H.b3,'a'],[1.6,H.b3],[1.9,H.b4],[2.2,H.guarda]],t);this.alvoH.F=t<1.95?1:0;this.boca=t>1&&t<1.6?1:0}
  else if(E==='choque'){const u=Math.sin(T*90)*.6;p=trilha([[0,H.c1],[.07,H.x1,'r'],[9,H.x1]],t);p={...p,q:[p.q[0]+u,p.q[1]],F:[p.F[0]+u,p.F[1]]};this.alvoH.F=1;this.boca=1}
  else if(E==='dor')p=trilha([[0,H.dor],[.22,H.dor],[.42,H.guarda]],t);
  else if(E==='voa')p=H.voa;else if(E==='caido')p=trilha([[0,H.chao],[.4,H.chao],[.62,H.senta],[.85,H.v1],[1.05,H.guarda]],t);
  else if(E==='pulo')p=meio(H.sobe,H.cai,lim(.5+this.vy/360,0,1));else if(E==='pousa')p=trilha([[0,H.pousa],[.06,H.pousa],[.2,H.guarda]],t);
  else if(E==='vence')p=trilha([[0,H.guarda],[.3,H.w1],[.55,H.w2,'m']],t);else p=G0;
  if(E==='parado'){const r=Math.sin(T*5.2),s=Math.sin(T*2.6);p={...p,q:[p.q[0]+s*.7,p.q[1]+r*.9],F:[p.F[0]+s*.8,p.F[1]+r*.7],B:[p.B[0]+Math.cos(T*2.6)*1.1,p.B[1]+Math.sin(T*5.2+1)*.8],l:p.l+r}}
  if(E==='vence'||E==='parado')this.boca=E==='vence'&&t>.5?2:0;this.assenta(p,dt,g?42:E==='jato'||E==='temporal'||E==='baleia'?38:18);
  const k=this.ossos(),X=q=>this.x+this.lado*q,Y=q=>this.y+q;const rx=Math.cos(k.ca),ry=Math.sin(k.ca);this.lenco.forEach((c,i)=>c.passo(X(k.C[0]-6.4*rx+i),Y(k.C[1]-1-6.4*ry+i*1.6),this.vx,this.lado,dt,T+i));this.faixa.passo(X(k.Q[0]-4),Y(k.Q[1]),this.vx,this.lado,dt,T+4);this.colete.passo(X(k.mt[0]-4.5),Y(k.mt[1]+3),this.vx,this.lado,dt,T+7)}
 veste(S,k){const c=this.calor>.02?this.pele.map((v,i)=>mistura(v,this.pq[i],this.calor)):this.pele,L=this.lado,e=k.e,calca=['#4d4486','#2f2a59'],pe=['#7a4636','#512c2c'];const perna=(q,s)=>{membro(S,q.j,q.o,[4.4,3.5,2.4],s?[calca[1],'#231f45']:calca);const m=q.j,mx=mix(m[0],m[2],.5),my=mix(m[1],m[3],.5);osso(S,TINTA,mx,my,3,m[2],m[3],2.8);osso(S,s?c[1]:c[0],mx,my,2.1,m[2],m[3],1.9);osso(S,s?'#1d1a3b':'#6b60ad',mx-.2,my-.6,2.9,mx,my,2.9);this.pe(S,q,s?[pe[1],'#3a1f24']:pe,.92)};
  this.braco(S,k.B,'B',[3.5,3,2.5],[c[1],mistura(c[1],'#3a1f2c',.4)]);
  this.lenco[1].pinta(S,['#1c7f86','#176a75'],2.6,1.2,this.x,this.y,L);this.lenco[0].pinta(S,['#2fb3a4','#249a93'],3.1,1.3,this.x,this.y,L);
  perna(k.b,1);this.faixa.pinta(S,['#d8433f','#b8323a'],2.3,1.3,this.x,this.y,L);
  const[qx,qy]=k.Q,[mx,my]=k.mt,[ox,oy]=k.O,g=this.pose.g;
  // tronco em dois pedaços, colete aberto, barriga à mostra
  osso(S,TINTA,qx,qy-1,5.4,mx,my,5.7);osso(S,TINTA,mx,my,5.7,ox,oy+2.5,7);osso(S,c[1],qx,qy-1,4.5,mx,my,4.8);osso(S,c[1],mx,my,4.8,ox,oy+2.5,6.1);osso(S,c[0],qx+1.2,qy-1,3,mx+1.4,my-.4,3.4);osso(S,c[0],mx+1.4,my-.4,3.4,ox+1.6,oy+2,4.4);
  S.fillStyle=c[1];S.fillRect(mx+1.6,my+1,3,1);S.fillRect(mix(mx,qx,.55)+1.6,mix(my,qy,.55),2.4,1);
  this.colete.pinta(S,['#efe2c4','#cdb79c'],3.4,1.4,this.x,this.y,L);osso(S,'#cdb79c',mix(qx,mx,.35)-2.6,mix(qy,my,.35),2.6,ox-3,oy+3,4.4);osso(S,'#efe2c4',mix(qx,mx,.45)-1.6,mix(qy,my,.45),1.8,ox-1.6,oy+2.4,3.6);osso(S,'#efe2c4',ox+4+g,oy+2,1.9,mix(ox,mx,.75)+4.2+g,mix(oy,my,.75)+2,1.2);
  perna(k.f,0);osso(S,TINTA,qx-3.6,qy-.6,2.9,qx+3.6,qy-.6,2.9);osso(S,'#b8323a',qx-3.6,qy-.6,2.1,qx+3.6,qy-.6,2.1);osso(S,'#e8584c',qx-2,qy-1.2,1.1,qx+3.8,qy-1.2,1.1);
  this.cabeca(S,k,c);this.braco(S,k.F,'F',[3.9,3.3,2.7],c)}
 cabeca(S,k,c){const e=k.e;osso(S,TINTA,k.O[0],k.O[1]+1,3.2,k.C[0],k.C[1]+3,3.2);osso(S,c[1],k.O[0],k.O[1]+1,2.3,k.C[0],k.C[1]+3,2.3);S.save();S.translate(k.C[0],k.C[1]);S.rotate(k.ca);
  for(const[a,b,x,y]of[[-3,3,-9.5,5.5],[-4,1,-10,1.5],[-1,5,-6,9]])osso(S,TINTA,a,b,3.2,x,y,.8);const O=(x,y,r,f)=>{S.fillStyle=f;S.beginPath();S.arc(x,y,r,0,7);S.fill()};O(0,0,7.6,TINTA);O(0,0,6.7,c[1]);O(.9,-.5,5.8,c[0]);
  S.fillStyle='#2a1826';for(const[a,b,x,y]of[[-3,3,-8.6,5],[-4,1,-9,1.4],[-2,4.5,-5.6,8]])osso(S,'#2a1826',a,b,2.4,x,y,.5);O(-3.6,1.4,3.5,'#2a1826');O(-1.6,1.6,1.7,c[0]);S.fillStyle='#ffcb52';S.fillRect(-2.2,3.2,1.6,1.8);
  const f=this.foco>0?'#ff3b4e':'#1b1020';if(this.est==='caido'||this.est==='voa'||this.est==='dor'){linha(S,'#1b1020',1.2,2.4,.4,5,1.8);linha(S,'#1b1020',1.2,2.4,2.2,5,.6)}else{olho(S,2.2,-1,f);S.fillStyle='#2a1826';S.save();S.translate(3.6,-2);S.rotate(this.est==='parado'||this.est==='vence'?.05:.32);S.fillRect(-2.4,-.7,4.8,1.4);S.restore();S.fillRect(6,-.6,1,2.2)}
  if(this.boca===1){S.fillStyle='#5a1524';S.fillRect(2.6,3.2,3.6,2.8);S.fillStyle='#fff';S.fillRect(2.8,3,3.2,.9)}else if(this.boca===2){S.fillStyle='#fff';S.fillRect(1.6,3.2,4.4,1.7);S.fillStyle='#5a1524';S.fillRect(1.6,4.8,4,.7)}else{S.fillStyle=c[1];S.fillRect(3,4,3,.9)}
  S.fillStyle=TINTA;S.beginPath();S.arc(0,-1.4,8,Math.PI*.96,Math.PI*2.03);S.fill();S.fillStyle='#1c7f86';S.beginPath();S.arc(0,-1.6,7.2,Math.PI*.97,Math.PI*2.02);S.fill();S.fillStyle='#2fb3a4';S.beginPath();S.arc(.8,-2.2,5.9,Math.PI*1.02,Math.PI*1.98);S.fill();S.fillStyle='#1c7f86';S.fillRect(-7.2,-2.9,14.6,1.9);S.fillStyle='#8ff0dc';S.fillRect(1,-6.6,3,1.2);O(-7,-1.4,2,'#249a93');S.restore()}
}
function mistura(a,b,t){const p=rgb(a),q=rgb(b);return`rgb(${p.map((v,i)=>Math.round(mix(v,q[i],lim(t,0,1)))).join()})`}
class Marujo extends Corpo{
 constructor(o){super({vida:3,TW:170,TH:130,arma:'sabre',...o});const r=this.sorte||0;this.pele=[['#d99a78','#a86a58'],['#8a5238','#613629'],['#c08058','#8f5842'],['#edb898','#bd8068']][r%4];this.e=[1,.94,1.05,.98][r%4];this.lenco=new Pano(3,3,{v:6,g:220})}
 anima(dt){const t=this.t,E=this.est,T=this.idade+(this.sorte||0);let p;const g=LUTA[E];this.boca=0;
  if(g){p=trilha(g.k,t);this.boca=t>.4?1:0}else if(E==='corre'){p=passada(this.fase,'corre',.8);p=this.arma==='fuzil'?{...p,F:[7,4+Math.sin(this.fase*12.6)],B:[13,2+Math.sin(this.fase*12.6)],g:.2}:{...p,F:[4+p.F[0]*.4,-9]}}
  else if(E==='mira')p=trilha([[0,H.Mg],[.22,H.Mm],[9,H.Mm]],t);else if(E==='atira'){p=trilha([[0,H.Mt],[.05,H.Mt],[.26,H.Mm],[.6,H.Mm]],t)}
  else if(E==='dor')p=trilha([[0,H.dor],[.3,H.dor],[.5,H.Mg]],t);else if(E==='voa')p=H.voa;else if(E==='caido')p=H.chao;
  else if(E==='desmaia')p=trilha([[0,H.Mf1],[.16,H.Mf1],[.42,H.Mf2,'a'],[.68,H.Mf3,'a'],[9,H.Mf3]],t);else{const r=Math.sin(T*4);p={...H.Mg,q:[0,23.5+r*.6],F:[10,2+r],B:[6,6+r*.8]}}
  this.assenta(p,dt,g?34:16);const k=this.ossos();this.lenco.passo(this.x+this.lado*(k.O[0]-3),this.y+k.O[1]+2,this.vx,this.lado,dt,T)}
 veste(S,k){const e=k.e,c=this.pele,az=['#36589c','#223a70'],br=['#f3eee4','#b9b7cc'],perna=(q,s)=>{membro(S,q.j,q.o,[4.2*e,3.5*e,3.2*e],s?[az[1],'#192b55']:az);this.pe(S,q,['#3a2a34','#241a26'])};
  const man=s=>(S,q,R)=>{const m=q.j;osso(S,TINTA,q.o[0],q.o[1],R[0]+1.2,m[0],m[1],R[1]+1.2);osso(S,s?br[1]:br[1],q.o[0],q.o[1],R[0]+.3,m[0],m[1],R[1]+.3);osso(S,s?'#a3a2ba':br[0],q.o[0]+.5,q.o[1]-.7,R[0]*.7,m[0]+.5,m[1]-.7,R[1]*.7);osso(S,az[0],m[0],m[1],R[1]+.3,m[0],m[1],R[1]+.3)};
  this.braco(S,k.B,'B',[3.6,3,2.5],[c[1],c[1]],man(1));perna(k.b,1);const[qx,qy]=k.Q,[mx,my]=k.mt,[ox,oy]=k.O;
  osso(S,TINTA,qx,qy-1,5.6*e,mx,my,6*e);osso(S,TINTA,mx,my,6*e,ox,oy+2.5,7.2*e);osso(S,br[1],qx,qy-1,4.7*e,mx,my,5.1*e);osso(S,br[1],mx,my,5.1*e,ox,oy+2.5,6.3*e);osso(S,br[0],qx+1,qy-1.4,3.2*e,mx+1.3,my-.6,3.6*e);osso(S,br[0],mx+1.3,my-.6,3.6*e,ox+1.4,oy+2,4.5*e);
  perna(k.f,0);osso(S,TINTA,qx-3.6,qy-.4,2.4,qx+3.8,qy-.4,2.4);osso(S,'#5a3a34',qx-3.6,qy-.4,1.6,qx+3.8,qy-.4,1.6);S.fillStyle='#ffcb52';S.fillRect(qx+1.8,qy-1.8,2.6,2.6);
  this.lenco.pinta(S,az,2.6,1.2,this.x,this.y,this.lado);poli(S,az[0],ox-6*e,oy-1,ox+6.4*e,oy-1,ox+3*e,oy+7*e,ox-1,oy+3);poli(S,az[1],ox-6*e,oy-1,ox-1,oy+3,ox-5*e,oy+6);
  osso(S,c[1],ox,oy,2.3,k.C[0],k.C[1]+3,2.4);S.save();S.translate(k.C[0],k.C[1]);S.rotate(k.ca);S.scale(e,e);const O=(x,y,r,f)=>{S.fillStyle=f;S.beginPath();S.arc(x,y,r,0,7);S.fill()};O(0,0,7.3,TINTA);O(0,0,6.4,c[1]);O(.9,-.5,5.6,c[0]);O(-4,1,3.2,['#3a2420','#1d1418','#6b3f28','#c08a48'][this.sorte%4]);O(-1.8,1.6,1.6,c[0]);
  const E=this.est;if(E==='desmaia'){S.fillStyle='#fff';S.fillRect(2,-1.2,3.6,3.6);S.fillStyle='#e8f4ff';S.fillRect(3,4,3.4,1.6);S.fillRect(5,5,1.4,2)}else if(['dor','voa','caido'].includes(E)){linha(S,'#1b1020',1.2,2.2,-.4,5,1);linha(S,'#1b1020',1.2,2.2,2,5,.8);S.fillStyle='#5a1524';S.fillRect(3,3.6,2.6,2)}else{olho(S,2.4,-.9);S.fillStyle='#3a2420';S.fillRect(2,-2.2,4,1.1);S.fillStyle=this.boca?'#5a1524':c[1];S.fillRect(3,3.6,this.boca?3:2.6,this.boca?2.2:.9)}
  if(!this.semChapeu){S.fillStyle=TINTA;S.beginPath();S.roundRect(-8.4,-10.4,16.8,7.4,3);S.fill();S.fillStyle=br[1];S.beginPath();S.roundRect(-7.5,-9.6,15,5,2.4);S.fill();S.fillStyle=br[0];S.fillRect(-4,-9.4,11,2.6);S.fillStyle=az[0];S.fillRect(-7.4,-5.4,15,2.2);S.fillStyle='#ffcb52';S.fillRect(4.6,-5.2,1.8,1.6)}S.restore();
  const q=k.F.j;S.save();S.translate(q[2],q[3]);const an=this.est==='sabre'?(k.F.j[2]>k.O[0]+2?lim(Math.atan2(q[3]-q[1],q[2]-q[0]),-2,1.2)-.25:-2.2):this.est==='corre'?-1.7:-1;
  if(!['voa','caido','desmaia'].includes(E)){if(this.arma==='fuzil'){const b=k.B.j;S.rotate(['mira','atira'].includes(E)?Math.atan2(b[3]-q[3],b[2]-q[2]):-.55);linha(S,TINTA,4.4,-9,2.4,24,-1);linha(S,'#7a4a34',2.8,-9,2.4,8,0);linha(S,'#8c8fa8',1.8,8,-.6,24,-1)}
   else{S.rotate(an);linha(S,TINTA,3.8,0,0,13,-2,25,-1);linha(S,'#dfe6f5',2,1,0,13,-2,24.4,-1);linha(S,'#ffcb52',2.4,0,-3,1,3)}}S.restore();
  this.braco(S,k.F,'F',[3.8,3.2,2.7],c,man(0))}
}
class Capitao extends Corpo{
 constructor(o){super({vida:22,TW:260,TH:190,e:1.36,chefe:1,pele:['#d08a68','#97584c'],...o});this.capa=[new Pano(8,7,{v:16,g:260,ar:4}),new Pano(8,7,{v:12,g:300,ar:4}),new Pano(5,6,{v:14,g:260})]}
 anima(dt){const t=this.t,E=this.est,T=this.idade,g=LUTA[E];let p;this.boca=0;this.alvoH={F:0,B:0};
  if(g){p=trilha(g.k,t);this.alvoH.F=t>.1&&t<.95?1:0;this.boca=t>.6?1:0}else if(E==='anda')p=passada(this.fase,'anda');else if(E==='soru')p=trilha([[0,H.Cg],[.1,H.Cz,'r'],[9,H.Cz]],t);
  else if(E==='cai')p=H.Cu;else if(E==='pousa')p=trilha([[0,H.Cs],[.2,H.Cs],[.5,H.Cu],[1,H.Cu],[1.25,H.Cg]],t),this.boca=t>.45?1:0;else if(E==='ferro')p={...H.Cf,q:[Math.sin(T*80)*(this.baque||0)*2,23]};
  else if(E==='choque'){p=trilha([[0,H.Cw],[.07,H.Cx,'r'],[9,H.Cx]],t);p={...p,q:[p.q[0]+Math.sin(T*85)*.6,p.q[1]]};this.alvoH.F=1;this.boca=1}else if(E==='dor')p=trilha([[0,H.Cd],[.3,H.Cd],[.6,H.Cg]],t);else if(E==='voa')p=H.voa;else{const r=Math.sin(T*2.4);p={...H.Cg,q:[0,23.5+r*.5],F:[9,9+r*.6],B:[-3,15+r*.5]}}
  this.baque=(this.baque||0)*Math.exp(-dt*10);this.assenta(p,dt,g?30:14);const k=this.ossos(),L=this.lado;[[-9,1],[-3,2],[8,2]].forEach((o,i)=>this.capa[i].passo(this.x+L*(k.O[0]+o[0]),this.y+k.O[1]+o[1],this.vx,L,dt,T+i*2))}
 veste(S,k){const e=k.e,c=this.ferro?['#a7a3b8','#6a6680']:this.pele,az=['#2c4684','#1c2d5c'],br=['#f4efe4','#bdb9cf'],perna=(q,s)=>{membro(S,q.j,q.o,[5.4*e,4.3*e,3.6*e],s?[az[1],'#14214a']:az);this.pe(S,q,['#2e2230','#1b1420'],1.2)};const L=this.lado,X=q=>(q[0]-this.x)*L,Y=q=>q[1]-this.y;
  // casaco nos ombros, mangas vazias balançando
  const a=this.capa[0].p,b=this.capa[1].p;S.fillStyle=TINTA;S.beginPath();a.forEach(q=>S.lineTo(X(q)-3,Y(q)));[...b].reverse().forEach(q=>S.lineTo(X(q)+3,Y(q)+2));S.fill();S.fillStyle=br[1];S.beginPath();a.forEach(q=>S.lineTo(X(q)-2,Y(q)));[...b].reverse().forEach(q=>S.lineTo(X(q)+2,Y(q)));S.fill();for(let i=1;i<a.length;i++)osso(S,br[0],X(a[i-1])-.4,Y(a[i-1]),2.2,X(a[i]),Y(a[i]),2);
  const man=(S,q,R)=>{const m=q.j;osso(S,TINTA,q.o[0],q.o[1],R[0]+1,m[0],m[1],R[1]+1.2);osso(S,az[1],q.o[0],q.o[1],R[0]+.2,m[0],m[1],R[1]+.4);osso(S,az[0],q.o[0]+.6,q.o[1]-1,R[0]*.7,m[0]+.6,m[1]-.8,R[1]*.75)};
  this.braco(S,k.B,'B',[5,4.3,3.7],[c[1],c[1]],man);perna(k.b,1);const[qx,qy]=k.Q,[mx,my]=k.mt,[ox,oy]=k.O;
  osso(S,TINTA,qx,qy-1,7*e,mx,my,8.4*e);osso(S,TINTA,mx,my,8.4*e,ox,oy+3,10*e);osso(S,az[1],qx,qy-1,6.2*e,mx,my,7.6*e);osso(S,az[1],mx,my,7.6*e,ox,oy+3,9.2*e);osso(S,az[0],qx+1.5,qy-1.5,4.2*e,mx+2,my-1,5.4*e);osso(S,az[0],mx+2,my-1,5.4*e,ox+2,oy+2,6.8*e);
  perna(k.f,0);poli(S,br[0],ox+3,oy-2,ox+11*e,oy,mix(ox,mx,.8)+5*e,mix(oy,my,.8)+4);S.fillStyle='#c22f3a';poli(S,'#c22f3a',ox+5*e,oy,ox+8*e,oy,ox+6.4*e,my);S.fillStyle='#ffcb52';for(const v of[.35,.7,1])S.fillRect(mix(ox,qx,v)+7*e-v*3,mix(oy,qy,v)+4-v*4,2,2);osso(S,TINTA,qx-5*e,qy-1,3.6,qx+5*e,qy-1,3.6);osso(S,'#6b4030',qx-5*e,qy-1,2.6,qx+5*e,qy-1,2.6);S.fillStyle='#ffe08a';S.fillRect(qx+3*e,qy-4,5,6);
  this.capa[2].pinta(S,br,4,3,this.x,this.y,L);osso(S,TINTA,ox-9*e,oy+1.5,4.6*e,ox-1,oy-1.5,4*e);osso(S,br[1],ox-9*e,oy+1.5,3.9*e,ox-1,oy-1.5,3.4*e);osso(S,br[0],ox-8*e,oy,2.9*e,ox-1,oy-2.4,2.5*e);S.fillStyle='#ffcb52';S.beginPath();S.ellipse(ox-9*e,oy-1.5*e,5*e,2.1*e,-.15,0,7);S.fill();for(let i=0;i<5;i++)linha(S,'#e0a030',1.3,ox-12*e+i*2.2*e,oy,ox-12.4*e+i*2.2*e,oy+4*e);
  S.save();S.translate(k.C[0],k.C[1]);S.rotate(k.ca);S.scale(e,e);const O=(x,y,r,f)=>{S.fillStyle=f;S.beginPath();S.arc(x,y,r,0,7);S.fill()};osso(S,c[1],0,2,4,-2,8,4.4);O(0,0,7.3,TINTA);S.fillStyle=TINTA;S.beginPath();S.roundRect(-3,0,11.4,9.4,3);S.fill();O(0,0,6.5,c[1]);S.fillStyle=c[1];S.beginPath();S.roundRect(-2.4,0,10,8.6,2.6);S.fill();O(1,-.4,5.5,c[0]);S.fillStyle=c[0];S.beginPath();S.roundRect(-.6,0,7.6,7,2);S.fill();
  O(-3.8,1.4,3,'#3a2420');S.fillStyle='#fff';S.fillRect(2.6,-1,3,2.6);S.fillStyle='#1b1020';S.fillRect(4.2,-.8,1.4,2.2);poli(S,'#3a2420',1.6,-3,6.8,-1.4,6.8,-.2,1.6,-1.6);S.fillStyle=this.boca?'#5a1524':c[1];S.fillRect(2.6,5.4,4,this.boca?2.6:1);poli(S,'#4a2c22',1,3.2,7.6,2.8,8.8,5.6,5,4.8,1.6,5.8);linha(S,c[1],1,6.6,-3,7.4,1.6);
  S.fillStyle=TINTA;S.beginPath();S.ellipse(0,-7.4,11,5.6,-.08,0,7);S.fill();S.fillStyle=br[1];S.beginPath();S.ellipse(-.4,-8,10,4.6,-.08,0,7);S.fill();S.fillStyle=br[0];S.beginPath();S.ellipse(.6,-9,8,3,-.08,0,7);S.fill();S.fillStyle=az[1];S.fillRect(-6.8,-5.6,14.2,2.4);poli(S,'#1b1420',2.4,-3.4,10.6,-2.4,7.6,-4.8);S.fillStyle='#ffcb52';S.fillRect(2.6,-9.4,3,3.4);S.restore();
  // cassetete de ferro, também endurece
  const q=k.F.j;S.save();S.translate(q[2],q[3]);const h=this.haki.F,E=this.est,an=E==='marreta'?(this.t<.62?-2.1:lim((this.t-.62)/.08,0,1)*2.6-2.1):E==='choque'?-.35:E==='voa'?1:-1.15;S.rotate(an);linha(S,TINTA,8,-5,0,38,0);linha(S,h>.4?PRETO[0]:'#5c5870',5.6,-5,0,38,0);linha(S,h>.4?BRILHO:'#a6a2bd',1.4,8,-2,37,-2);for(let i=0;i<4;i++){S.fillStyle=h>.4?LUZIR:'#d8d4ea';S.fillRect(14+i*6,-1,2,2)}linha(S,'#ffcb52',7,5,0,6,0);S.restore();
  this.braco(S,k.F,'F',[5.4,4.6,4],c,man)}
}
