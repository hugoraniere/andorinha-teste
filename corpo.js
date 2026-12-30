// Corpo com juntas: quadril, coluna, ombros que torcem, dois ossos por membro. Braço longe demais vira braço esticado.
// Pose: q quadril[x,altura] l inclinação g torção do peito (-1 a 1) c cabeça f/b pé perto/longe [x,altura,ponta] F/B mão perto/longe a partir do ombro
const P=(q,l,g,c,f,b,F,B)=>({q,l,g,c,f:[f[0],f[1],f[2]||0],b:[b[0],b[1],b[2]||0],F,B});
const TINTA='#140c20';
function meio(a,b,t){const v=(p,q)=>p.map((n,i)=>n+(q[i]-n)*t);return{q:v(a.q,b.q),l:mix(a.l,b.l,t),g:mix(a.g,b.g,t),c:mix(a.c,b.c,t),f:v(a.f,b.f),b:v(a.b,b.b),F:v(a.F,b.F),B:v(a.B,b.B)}}
const JEITO={s:suave,r:t=>1-(1-t)**4,a:t=>t*t*t,l:t=>t,m:t=>{const c=2.2;return 1+(c+1)*(t-1)**3+c*(t-1)**2}};// m = passa um pouco e volta
function noTempo(k,t){if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return meio(k[i-1][1],k[i][1],JEITO[k[i][2]||'s']((t-k[i-1][0])/(k[i][0]-k[i-1][0])));return k[k.length-1][1]}
// O quadril puxa, o tronco segue, a mão chega por último
function trilha(k,t){const a=noTempo(k,t+.028),b=noTempo(k,t+.012),c=noTempo(k,t),d=noTempo(k,t-.02);return{q:a.q,f:a.f,b:a.b,l:b.l,g:b.g,F:c.F,B:c.B,c:d.c}}
function curva(k,u){let i=1;while(i<k.length-1&&u>k[i][0])i++;const a=k[Math.max(0,i-2)],b=k[i-1],c=k[i],d=k[Math.min(k.length-1,i+1)],t=lim((u-b[0])/(c[0]-b[0]),0,1);return b.slice(1).map((_,j)=>{const[p,q,r,s]=[a[j+1],b[j+1],c[j+1],d[j+1]];return .5*((2*q)+(-p+r)*t+(2*p-5*q+4*r-s)*t*t+(-p+3*q-3*r+s)*t*t*t)})}
// Passada: o pé planta e fica; a fase anda junto com a distância
const PE={corre:[[0,13,0,-14],[.18,0,0,0],[.36,-13,1,42],[.50,-19,11,70],[.68,-3,14,48],[.85,14,8,-4],[1,13,0,-14]],anda:[[0,11,0,-16],[.3,0,0,0],[.58,-11,1,34],[.72,-9,6,46],[.86,4,5,8],[1,11,0,-16]]};
const CICLO={corre:26/.36,anda:22/.58};
function passada(f,m,forca=1){const c=PE[m],p=o=>{const v=curva(c,(f+o)%1);return[v[0]*forca,Math.max(0,v[1])*mix(.5,1,forca),v[2]]},w=Math.cos(f*Math.PI*2),R=m==='corre',s2=Math.sin(f*Math.PI*4-.5);
 return R?{q:[3,21.6+s2*2.1],l:21+s2*2,g:-w*.75,c:-12-s2*2,f:p(0),b:p(.5),F:[2-w*13,5-Math.abs(w)*3+w*4],B:[4+w*13,5-Math.abs(w)*3-w*4]}
         :{q:[1,24+s2*1.1],l:6,g:-w*.4,c:-2,f:p(0),b:p(.5),F:[2-w*9,14-Math.abs(w)*2],B:[2+w*9,14-Math.abs(w)*2]}}
function junta(ax,ay,bx,by,l1,l2,lado){const dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy)||.01,m=l1+l2;if(d>=m-.05)return[mix(ax,bx,l1/m),mix(ay,by,l1/m),bx,by];const a=Math.acos(lim((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),g=Math.atan2(dy,dx)+a*lado;return[ax+Math.cos(g)*l1,ay+Math.sin(g)*l1,bx,by]}
function osso(S,cor,x0,y0,r0,x1,y1,r1){const a=Math.atan2(y1-y0,x1-x0)+Math.PI/2,c=Math.cos(a),s=Math.sin(a);S.fillStyle=cor;S.beginPath();S.arc(x0,y0,r0,a,a+Math.PI);S.arc(x1,y1,r1,a+Math.PI,a+Math.PI*2);S.closePath();S.fill()}
// Membro de dois ossos com fio escuro por dentro, sombra embaixo e cor em cima
function membro(S,j,o,r,[cor,som]){const[ex,ey,mx,my]=j;osso(S,TINTA,o[0],o[1],r[0]+.9,ex,ey,r[1]+.9);osso(S,TINTA,ex,ey,r[1]+.9,mx,my,r[2]+.9);
 osso(S,som,o[0],o[1],r[0],ex,ey,r[1]);osso(S,som,ex,ey,r[1],mx,my,r[2]);const k=.70,d=q=>q*.24;osso(S,cor,o[0]+d(r[0]),o[1]-d(r[0]),r[0]*k,ex+d(r[1]),ey-d(r[1]),r[1]*k);osso(S,cor,ex+d(r[1]),ey-d(r[1]),r[1]*k,mx+d(r[2]),my-d(r[2]),r[2]*k)}
const PRETO=['#231b33','#0d0916'],BRILHO='#8f7fe0',LUZIR='#efe8ff';
// O preto sobe da mão para o ombro. n = quanto já cobriu
function armadura(S,j,o,r,n,t){if(n<=.02)return;const[ex,ey,mx,my]=j,l2=Math.hypot(mx-ex,my-ey),l1=Math.hypot(ex-o[0],ey-o[1]),T=(l1+l2)*.86*n;const at=d=>d<l2?[mix(mx,ex,d/l2),mix(my,ey,d/l2),mix(r[2],r[1],d/l2)]:[mix(ex,o[0],(d-l2)/l1),mix(ey,o[1],(d-l2)/l1),mix(r[1],r[0],(d-l2)/l1)];
 const N=Math.max(2,Math.ceil(T/3));let a=at(0);for(let i=1;i<=N;i++){const b=at(T*i/N);osso(S,PRETO[1],a[0],a[1],a[2]+.7,b[0],b[1],b[2]+.7);a=b}
 a=at(0);for(let i=1;i<=N;i++){const b=at(T*i/N*.98);osso(S,PRETO[0],a[0]+.6,a[1]-.7,a[2]*.62,b[0]+.6,b[1]-.7,b[2]*.62);a=b}
 const fim=at(T);for(let i=-1;i<=1;i++){const q=at(Math.min(T+2.5+(i?0:2),l1+l2));osso(S,PRETO[1],fim[0]+i*1.6,fim[1]+i*1.6,1.3,q[0]+i*1.8,q[1]+i*1.8,.4)}
 a=at(T*.06);const m=at(T*.5),z=at(T*.9);linha(S,BRILHO,1.1,a[0]+a[2]*.35,a[1]-a[2]*.55,m[0]+m[2]*.35,m[1]-m[2]*.55,z[0]+z[2]*.35,z[1]-z[2]*.55);const g=at(T*((t*1.6)%1));S.fillStyle=LUZIR;S.fillRect(g[0]-.4,g[1]-g[2]*.75,2,1.6)}
// Punho fechado de lado: costas da mão, quatro dedos dobrados e polegar. Serve de 4 a 50 pixels
function punho(S,x,y,a,r,h,pele){const c=h>.5?PRETO:pele,luz=h>.5?BRILHO:null;S.save();S.translate(x,y);S.rotate(a);
 if(r<6){S.fillStyle=TINTA;S.beginPath();S.arc(0,0,r+.9,0,7);S.fill();S.fillStyle=c[1];S.beginPath();S.arc(0,0,r,0,7);S.fill();S.fillStyle=c[0];S.beginPath();S.arc(.4,-.8,r*.7,0,7);S.fill();if(luz){S.fillStyle=luz;S.fillRect(-1,-r*.8,3,1);S.fillStyle=LUZIR;S.fillRect(1.4,-r*.8,1.4,1.4)}S.restore();return}
 const cx=(X,Y,w,H,R,cor)=>{S.fillStyle=cor;S.beginPath();S.roundRect(X,Y,w,H,R);S.fill()};
 cx(-r*1.05,-r*.86,r*1.75,r*1.72,r*.42,TINTA);cx(-r,-r*.8,r*1.6,r*1.6,r*.38,c[1]);cx(-r*.92,-r*.76,r*1.45,r*.95,r*.34,c[0]);
 for(let i=0;i<4;i++){const Y=-r*.86+i*r*.43;cx(r*.12,Y-r*.03,r*.96,r*.47,r*.2,TINTA);cx(r*.17,Y+r*.02,r*.86,r*.38,r*.17,c[1]);cx(r*.24,Y+r*.03,r*.74,r*.2,r*.1,c[0]);if(luz){S.fillStyle=luz;S.fillRect(r*.72,Y+r*.06,r*.2,r*.07)}else{S.fillStyle=pele[2]||'#ffd0a8';S.fillRect(r*.72,Y+r*.06,r*.2,r*.07)}}
 S.save();S.translate(-r*.1,r*.42);S.rotate(-.32);cx(-r*.35,-r*.2,r*1.05,r*.48,r*.24,TINTA);cx(-r*.3,-r*.15,r*.95,r*.38,r*.19,c[1]);cx(-r*.2,-r*.13,r*.8,r*.2,r*.1,c[0]);S.restore();
 if(luz){S.strokeStyle=luz;S.lineWidth=Math.max(1,r*.07);S.lineCap='round';S.beginPath();S.moveTo(-r*.8,-r*.5);S.quadraticCurveTo(-r*.7,-r*.7,-r*.3,-r*.68);S.stroke();S.fillStyle=LUZIR;S.beginPath();S.ellipse(-r*.18,-r*.62,r*.12,r*.06,0,0,7);S.fill()}S.restore()}
// Tecido e cabelo soltos: cada ponta persegue a anterior
class Pano{constructor(n,m,o={}){this.p=Array.from({length:n},()=>[0,0,0,0]);this.m=m;Object.assign(this,{g:150,ar:3.2,v:26},o);this.novo=1}
 passo(x,y,vx,lado,dt,t){const p=this.p;if(this.novo){p.forEach((q,i)=>{q[0]=x-lado*i*this.m;q[1]=y+i;q[2]=q[3]=0});this.novo=0}p[0][0]=x;p[0][1]=y;for(let i=1;i<p.length;i++){const q=p[i],a=p[i-1],ox=q[0],oy=q[1];q[2]+=(-lado*this.v*(1+.5*Math.sin(t*2.3+i))-vx*.25)*dt*3;q[3]+=(this.g+Math.sin(t*9-i*1.1)*90)*dt;q[2]*=1-this.ar*dt;q[3]*=1-this.ar*dt;q[0]+=q[2]*dt;q[1]+=q[3]*dt;const dx=q[0]-a[0],dy=q[1]-a[1],d=Math.hypot(dx,dy)||1;q[0]=a[0]+dx/d*this.m;q[1]=a[1]+dy/d*this.m;q[2]=mix(q[2],(q[0]-ox)/dt,.35);q[3]=mix(q[3],(q[1]-oy)/dt,.35)}}
 pinta(S,c,w0,w1,ox,oy,lado){const p=this.p,X=q=>(q[0]-ox)*lado,Y=q=>q[1]-oy,w=i=>mix(w0,w1,i/(p.length-1));for(let i=1;i<p.length;i++)osso(S,TINTA,X(p[i-1]),Y(p[i-1]),w(i-1)+.8,X(p[i]),Y(p[i]),w(i)+.8);for(let i=1;i<p.length;i++)osso(S,(i>>1)%2?c[0]:c[1],X(p[i-1]),Y(p[i-1]),w(i-1),X(p[i]),Y(p[i]),w(i))}}
class Corpo{
 constructor(o){Object.assign(this,{x:0,y:0,vx:0,vy:0,lado:1,e:1,est:'parado',t:0,fase:0,vida:10,clarao:0,inv:0,trans:1,haki:{F:0,B:0},alvoH:{F:0,B:0},giro:0,amassa:0,boca:0,idade:0,TW:200,TH:150},o);this.max=this.vida;this.mv=1;this.pose=null}
 vai(e,o){this.est=e;this.t=0;this.trans=0;this.feito={};Object.assign(this,o||{});return this}
 uma(k){if(this.feito&&this.feito[k])return false;(this.feito=this.feito||{})[k]=1;return true}
 assenta(p,dt,vel=16){this.trans=Math.min(1,this.trans+dt*vel*.55);this.pose=this.pose&&this.trans<1?meio(this.pose,p,Math.max(this.trans,dt*vel)):p;for(const m of['F','B']){const a=this.alvoH[m],h=this.haki;h[m]+=lim(a-h[m],-dt*3.2,dt*9)}this.amassa*=Math.exp(-dt*13);this.clarao-=dt;this.inv-=dt;this.idade+=dt;this.mv=mix(this.mv,Math.max(0,this.vida)/this.max,1-Math.exp(-dt*3))}
 ossos(){const e=this.e,p=this.pose,r=Math.PI/180,a=p.l*r,Q=[p.q[0]*e,-p.q[1]*e],mt=[Q[0]+Math.sin(a*.7)*8*e,Q[1]-Math.cos(a*.7)*8*e],O=[mt[0]+Math.sin(a*1.15)*9*e,mt[1]-Math.cos(a*1.15)*9*e],og=p.g*5*e;
  const pe=(k,o)=>{const A=[Q[0]+o,Q[1]],B=[k[0]*e,-k[1]*e-2.2*e];return{o:A,j:junta(A[0],A[1],B[0],B[1],13*e,13*e,-1),p:k[2]*r}};const mao=(k,o,y)=>{const A=[O[0]+o,O[1]+2*e+y];return{o:A,j:junta(A[0],A[1],A[0]+k[0]*e,A[1]+k[1]*e,10*e,10*e,1),L:Math.hypot(k[0],k[1])}};
  const ca=(p.l*mix(.45,.92,lim((Math.abs(p.l)-40)/35,0,1))+p.c)*r;return{e,Q,mt,O,ca,C:[O[0]+Math.sin(ca)*9.4*e,O[1]-Math.cos(ca)*9.4*e],F:mao(p.F,1.5*e+og,.6),B:mao(p.B,-1.5*e-og,-.4),f:pe(p.f,(1.6-p.g*1.2)*e),b:pe(p.b,(-1.6+p.g*1.2)*e)}}
 // desenha no quadro próprio; devolve a imagem pronta e o que sobrou para a camada grande (braço esticado)
 pintar(x,cam,luz,M){if(!this.pose)this.anima(0);const W=this.TW,H=this.TH,S=this.tela||(this.tela=tela(W,H)),k=this.k=this.ossos(),am=this.amassa;S.clearRect(0,0,W,H);S.save();S.translate(W/2,H-24);S.scale(this.lado*(1+am*.5),1-am*.42);this.veste(S,k);S.restore();
  const im=endurecer(S,{fio:TINTA,luz,clarao:this.clarao>0?.9:0});for(const y of M?[x,M]:[x]){y.save();if(this.giro){y.translate(Math.round(this.x-cam),Math.round(CHAO+this.y-24*this.e));y.rotate(this.giro);y.drawImage(im,-W/2,-(H-24)+Math.round(24*this.e))}else y.drawImage(im,Math.round(this.x-cam)-W/2,Math.round(CHAO+this.y)-(H-24));y.restore()}return im}
 pe(S,q,c,r=1){const[ex,ey,mx,my]=q.j,e=this.e;S.save();S.translate(mx,my);S.rotate(q.p);osso(S,TINTA,-1.6*e,.4*e,(2.6+.9/e)*e*r,4.6*e,1*e,(1.8+.9/e)*e*r);osso(S,c[1],-1.6*e,.4*e,2.6*e*r,4.6*e,1*e,1.8*e*r);osso(S,c[0],-1*e,-.4*e,1.6*e*r,4*e,.3*e,1.1*e*r);S.restore()}
 braco(S,q,m,r,c,man){const e=this.e,h=this.haki[m];if(q.L>25)return;const a=Math.atan2(q.j[3]-q.j[1],q.j[2]-q.j[0]);const R=r.map(v=>v*e*(1+h*.08));membro(S,q.j,q.o,R,c);if(man)man(S,q,R);armadura(S,q.j,q.o,R,h,this.idade);punho(S,q.j[2],q.j[3],a,(3.9+h*.35)*e*(this.maoG||1),h>.3?1:0,c)}
}
