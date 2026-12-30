// Um esqueleto só para todas as espécies. Espécie muda proporção e encaixes; os movimentos são os mesmos.
// perna, tronco, braco = comprimento · larg = grossura · cab = cabeça. Nomes provisórios: quem decide é a skill de nomes.
const ESPECIES={
 costeiro:{nome:'Costeiro',perna:1,tronco:1,braco:1,larg:1,cab:1,pele:['#b56b45','#874b3a','#e0a075'],calca:['#3f5668','#283848'],camisa:['#e8d9b4','#bfa987'],cinta:['#e0a030','#a8701f'],solto:['#3a2730','#291a22']},
 recifal:{nome:'Recifal',perna:.80,tronco:1.06,braco:1.04,larg:1.34,cab:1.06,pele:['#7c7396','#544c70','#aaa2c4'],calca:['#5a4636','#3b2d25'],camisa:['#c9b28e','#97805f'],cinta:['#3f8f86','#2a635f'],solto:['#ff8a62','#c9543f']},
 macarico:{nome:'Maçarico',perna:1.28,tronco:.94,braco:1.02,larg:.74,cab:.86,pesc:1.42,pele:['#d8c4a4','#a48c72','#f4e6cc'],calca:['#7a3f4c','#542b37'],camisa:['#f0eee2','#bdbab4'],cinta:['#4d7ea8','#33567a'],solto:['#f6f1e2','#4a4550']}};
// Encaixe da mão: aparece na silhueta e não pede movimento novo
const MAOS={nua:'Mão nua',faixa:'Faixa',luva:'Luva',manopla:'Manopla'};
// Empurrão de convés: um clipe novo que já serve às três espécies
H.ep1=P([-5,20],-10,0,6,[13,0],[-12,0,10],[2,1],[3,-1]);H.ep2=P([10,17.5],38,0,-26,[15,0],[-19,0,54],[18,-9],[19,1]);H.ep3=P([8,19],28,0,-18,[14,0],[-16,0,40],[17,-6],[18,3]);
// Esquiva: passo atrás de guarda alta, sem sentar
H.es1=P([-7,20.5],-20,-.3,14,[15,0,-22],[-10,0,6],[9,-9],[14,-10]);H.es2=P([-3,21.5],-6,-.3,4,[12,0,-8],[-10,0,10],[8,-4],[14,-6]);
LUTA.empurra={k:[[0,H.guarda],[.10,H.ep1],[.17,H.ep1],[.23,H.ep2,'a'],[.36,H.ep3],[.56,H.guarda]],ate:[.215,.30],alc:40,dano:1,emp:420,liga:.4,dur:.56,anda:160,som:'batida',para:.07};
class Pessoa extends Heroi{
 constructor(o={}){super(o);this.muda(o.especie||'costeiro');this.mao=o.mao||'nua'}
 muda(k){this.especie=k;this.pr=ESPECIES[k];this.pele=this.pr.pele;for(const p of[...this.lenco,this.faixa,this.colete])p.novo=1}
 anima(dt,j){if(this.est==='esquiva'){const g=LUTA.esquiva;LUTA.esquiva={k:[[0,H.guarda],[.06,H.es1,'r'],[.28,H.es1],[.42,H.es2],[.5,H.guarda]],ate:[9,9]};super.anima(dt,j);LUTA.esquiva=g}else super.anima(dt,j);this.alvoH={F:0,B:0};this.haki={F:0,B:0}}
 // as mesmas poses, com comprimento de osso próprio. O pé continua no chão porque altura e passo crescem com a perna
 ossos(){const e=this.e,p=this.pose,{perna:a,tronco:t,braco:b,larg:g}=this.pr||ESPECIES.costeiro,r=Math.PI/180,l=p.l*r,Q=[p.q[0]*e,-(p.q[1]*a)*e],mt=[Q[0]+Math.sin(l*.7)*8*t*e,Q[1]-Math.cos(l*.7)*8*t*e],O=[mt[0]+Math.sin(l*1.15)*9*t*e,mt[1]-Math.cos(l*1.15)*9*t*e],og=p.g*5*e*g;
  const pe=(k,o)=>{const A=[Q[0]+o,Q[1]],B=[k[0]*a*e,-k[1]*a*e-2.2*e];return{o:A,j:junta(A[0],A[1],B[0],B[1],13*a*e,13*a*e,-1),p:k[2]*r}},mao=(k0,o,y)=>{/* braço nunca estica além do osso */const n=Math.hypot(k0[0],k0[1]),f=Math.min(1,19.5/(n||1)),k=[k0[0]*f,k0[1]*f],A=[O[0]+o,O[1]+2*e+y];return{o:A,j:junta(A[0],A[1],A[0]+k[0]*b*e,A[1]+k[1]*b*e,10*b*e,10*b*e,1),L:Math.hypot(k[0],k[1])}};
  const ca=(p.l*mix(.45,.92,lim((Math.abs(p.l)-40)/35,0,1))+p.c)*r,n=9.4*this.pr.cab*(this.pr.pesc||1)*e;return{e,Q,mt,O,ca,C:[O[0]+Math.sin(ca)*n,O[1]-Math.cos(ca)*n],F:mao(p.F,1.5*e+og,.6),B:mao(p.B,-1.5*e-og,-.4),f:pe(p.f,(1.6-p.g*1.2)*e*g),b:pe(p.b,(-1.6+p.g*1.2)*e*g)}}
 veste(S,k){const R=this.pr,c=this.pele,w=R.larg,L=this.lado,[qx,qy]=k.Q,[mx,my]=k.mt,[ox,oy]=k.O,cam=R.camisa,g=this.pose.g;
  const perna=(q,s)=>{membro(S,q.j,q.o,[4.4*w,3.4*w,2.5*w],s?[R.calca[1],mistura(R.calca[1],'#140c20',.35)]:R.calca);this.pe(S,q,s?['#4a3230','#33211f']:['#6e4a38','#4a3028'],.95*Math.max(.85,Math.min(1.2,w)))};
  this.bracoCom(S,k.B,'B',[3.5*w,3*w,2.5*w],[c[1],mistura(c[1],'#241830',.4)]);
  if(this.especie==='macarico'){this.colete.pinta(S,[R.solto[1],R.solto[0]],3.6,2,this.x,this.y,L)}
  perna(k.b,1);this.faixa.pinta(S,R.cinta,2.2,1.2,this.x,this.y,L);
  osso(S,TINTA,qx,qy-1,5.4*w,mx,my,5.8*w);osso(S,TINTA,mx,my,5.8*w,ox,oy+2.5,7*w);osso(S,cam[1],qx,qy-1,4.5*w,mx,my,4.9*w);osso(S,cam[1],mx,my,4.9*w,ox,oy+2.5,6.1*w);osso(S,cam[0],qx+1.4,qy-1.2,3*w,mx+1.5,my-.6,3.5*w);osso(S,cam[0],mx+1.5,my-.6,3.5*w,ox+1.6,oy+1.8,4.5*w);
  poli(S,c[0],ox+1+g,oy-1,ox+6*w+g,oy+1,ox+3.4*w+g,oy+7);
  if(this.especie==='recifal')for(const[x,y,r]of[[-6,1,3.2],[-3,-3,2.8],[-8,5,2.4]]){const X=ox+x*w*.8,Y=oy+y;S.fillStyle=TINTA;S.beginPath();S.arc(X,Y,r+.9,0,7);S.fill();S.fillStyle=R.solto[1];S.beginPath();S.arc(X,Y,r,0,7);S.fill();S.fillStyle=R.solto[0];S.fillRect(X-.6,Y-r*.6,1.8,1.6)}
  perna(k.f,0);osso(S,TINTA,qx-3.6*w,qy-.6,2.9,qx+3.6*w,qy-.6,2.9);osso(S,R.cinta[1],qx-3.6*w,qy-.6,2.1,qx+3.6*w,qy-.6,2.1);osso(S,R.cinta[0],qx-2*w,qy-1.2,1.1,qx+3.8*w,qy-1.2,1.1);
  this.cabeca(S,k,c);this.bracoCom(S,k.F,'F',[3.9*w,3.3*w,2.7*w],c)}
 bracoCom(S,q,m,r,c){this.maoG=mix(1,this.pr.larg,.5);this.braco(S,q,m,r,c);const palma=this.est==='empurra'&&this.t>.17&&this.t<.42;const[ex,ey,x,y]=q.j,a=Math.atan2(y-ey,x-ex),k=this.maoG,s=m==='B';if(this.mao==='nua'&&!palma)return;S.save();S.translate(x,y);S.rotate(a);S.scale(k*(s&&this.mao==='manopla'?.78:1),k*(s&&this.mao==='manopla'?.78:1));
  const cx=(X,Y,w,h,R,cor)=>{S.fillStyle=cor;S.beginPath();S.roundRect(X,Y,w,h,R);S.fill()};
  if(palma){const v={nua:[c[1],c[0]],faixa:['#b9ad98','#fff6e0'],luva:['#7c2434','#dd5a5c'],manopla:['#4c596a','#cfdbe6']}[this.mao];cx(-3,-9.4,8.4,18.4,3,TINTA);cx(-2.2,-8.6,6.8,16.8,2.4,v[0]);cx(-1,-8,4.6,14,1.8,s?v[0]:v[1]);for(const Y of[-4.4,-.4,3.6])cx(1.4,Y,3.6,1,.4,v[0])}
  else if(this.mao==='faixa'){const f=s?'#b9ad98':'#fff6e0',z=s?'#8f2c2c':'#d0483c';linha(S,TINTA,4.2,-9,1.5,-14,5+Math.sin(this.idade*9)*2,-19,7+Math.sin(this.idade*9+1)*3);linha(S,z,2.4,-9,1.5,-14,5+Math.sin(this.idade*9)*2,-19,7+Math.sin(this.idade*9+1)*3);cx(-11.5,-4.4,15.5,8.8,2.8,TINTA);cx(-10.7,-3.6,14,7.2,2.2,f);for(const X of[-8.4,-4.2,0])linha(S,z,1.7,X,-3,X+2,3)}
  else if(this.mao==='luva'){cx(-6.6,-3.9,4.4,7.8,1.4,TINTA);cx(-5.9,-3.2,3.2,6.4,1,s?'#7c6a4e':'#e6c98c');cx(-3.6,-5.8,11,11.6,5,TINTA);cx(-2.8,-5,9.4,10,4.4,s?'#6e2632':'#a83344');if(!s){cx(-1.6,-4.5,6.6,4.4,2.2,'#dd5a5c');cx(-1,2,5,2.4,1.2,'#7c2434')}}
  else{cx(-9,-4.2,6,8.4,1.4,TINTA);cx(-8.2,-3.4,4.6,6.8,1,s?'#3f4a58':'#6f7f92');cx(-3.8,-6.1,11.6,12.2,2,TINTA);cx(-3,-5.3,10,10.6,1.4,s?'#4c596a':'#8c9db0');if(!s){cx(-2.4,-4.8,8.6,3.2,1,'#cfdbe6');for(const Y of[-3.2,0,3.2])cx(5.2,Y-1,2,2,.6,'#f0c050')}}
  S.restore()}
 cabeca(S,k,c){const R=this.pr,e=R.cab,E=this.especie,L=this.lado;osso(S,TINTA,k.O[0],k.O[1]+1,3.2*R.larg,k.C[0],k.C[1]+3,3.2);osso(S,c[1],k.O[0],k.O[1]+1,2.3*R.larg,k.C[0],k.C[1]+3,2.3);
  if(E==='costeiro')this.lenco[0].pinta(S,R.solto,2.8,1,this.x,this.y,L);
  S.save();S.translate(k.C[0],k.C[1]);S.rotate(k.ca);S.scale(e,e);const O=(x,y,r,f)=>{S.fillStyle=f;S.beginPath();S.arc(x,y,r,0,7);S.fill()},bate=['caido','voa','dor'].includes(this.est);
  if(E==='recifal'){poli(S,TINTA,5,-5,4,-12.4,.4,-10.4,-2.4,-14,-5.4,-9.8,-10.6,-10.6,-9.6,-5.4,-13,-1.6,-8,1.6,-4,0);poli(S,R.solto[1],4,-5,3.2,-10.6,.2,-9,-2.6,-12.2,-5.2,-8.4,-9.2,-9,-8.4,-4.8,-11,-1.6,-7.4,.4,-3,0);for(const[x,y]of[[2.6,-9],[-2.4,-10.6],[-7.8,-7.8],[-9.4,-1.8]])linha(S,R.solto[0],1.5,-1.5,-3,x,y)}
  O(0,0,7.6,TINTA);O(0,0,6.7,c[1]);O(.9,-.5,5.8,c[0]);
  if(E==='costeiro'){S.fillStyle=TINTA;S.beginPath();S.arc(-.4,-1.6,8,Math.PI*.80,Math.PI*1.92);S.fill();S.fillStyle=R.solto[0];S.beginPath();S.arc(-.4,-1.6,7,Math.PI*.82,Math.PI*1.9);S.fill();O(-7,-1,2.6,R.solto[0]);S.fillStyle=R.cinta[0];S.fillRect(-7.6,.4,2.4,1.6);O(-1.4,1.8,1.6,c[0])}
  if(E==='recifal'){S.fillStyle=c[1];S.beginPath();S.roundRect(.5,-4,7.4,2.6,1.2);S.fill();for(const[x,y]of[[-3,-3],[-4,1],[-1.6,-4.6]])O(x,y,1.1,c[2]);S.fillStyle=c[0];S.beginPath();S.roundRect(-1,1.6,8,5.6,2);S.fill()}
  if(E==='macarico'){const b=Math.sin(this.idade*7)*.8-Math.min(3,Math.abs(this.vx||0)*.012);for(const[X,Y,q]of[[-5,-15,1],[-10,-11.5,0],[-12.5,-6,1]]){osso(S,TINTA,-3,-4,2.6,X+b,Y,1.7);osso(S,R.solto[q],-3,-4,1.8,X+b,Y,.9)}S.fillStyle=R.solto[1];S.beginPath();S.arc(-.6,-1.6,7,Math.PI*.95,Math.PI*1.75);S.fill();poli(S,TINTA,4,-1.6,19.5,5,4.4,4.8);poli(S,'#e8963a',4.6,-.4,17.4,4.6,4.8,3.8);poli(S,'#b86a28',4.8,2.2,17.4,4.6,4.8,3.9)}
  if(bate){linha(S,'#1b1020',1.2,2.4,-1.2,5,.4);linha(S,'#1b1020',1.2,2.4,.8,5,-.6)}else{olho(S,2,E==='macarico'?-2.6:-1);S.fillStyle=E==='recifal'?c[1]:'#2a1826';S.save();S.translate(3.6,E==='macarico'?-3.6:-2);S.rotate(.24);S.fillRect(-2.4,-.7,4.8,1.3);S.restore()}
  if(E!=='macarico'){if(this.boca===1){S.fillStyle='#5a1524';S.fillRect(2.6,3.2,3.6,2.8);S.fillStyle='#fff';S.fillRect(2.8,3,3.2,.9)}else{S.fillStyle=c[1];S.fillRect(3,4,3,.9)}}
  S.restore()}
}
