// Boitatá: um desenho inteiro (boca fechada e aberta) dobrado em malha ao longo do corpo, sem peça colada.
// Sem a imagem carregada, vale o desenho anterior.
{const A=new Image(),B=new Image(),velha={cobra:FRARTE.cobra,cabeca:FRARTE.cabeca},curva=FRARTE.curva,S=Math.sin;
A.src='arte/boi-a.webp';B.src='arte/boi-b.webp';
// linha do meio do bicho dentro da imagem (1243x234), da ponta do rabo ao focinho
const ESP=[[0,122],[50,160],[100,180],[160,185],[230,170],[310,157],[390,165],[460,188],[530,196],[600,182],[660,160],[720,145],[780,152],[850,180],[910,200],[960,197],[1010,175],[1060,135],[1100,112],[1160,108],[1243,112]],
 eixo=u=>{let i=1;while(i<ESP.length-1&&ESP[i][0]<u)i++;const a=ESP[i-1],b=ESP[i];return a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])},
 PESC=1000,GROSSO=64;
let boca=.5;
// um triângulo da imagem levado para um triângulo da tela (um pouco maior, para não sobrar fresta)
const tri=(x,I,s,d)=>{const[[u0,v0],[u1,v1],[u2,v2]]=s,[[x0,y0],[x1,y1],[x2,y2]]=d,den=u0*(v1-v2)+u1*(v2-v0)+u2*(v0-v1),cx=(x0+x1+x2)/3,cy=(y0+y1+y2)/3;
 const q=(p,c,i)=>(p[0]*(c[1]-c[2])+p[1]*(c[2]-c[0])+p[2]*(c[0]-c[1]))/i;
 const xs=[x0,x1,x2],ys=[y0,y1,y2],vs=[v0,v1,v2],us=[u0,u1,u2];
 x.save();x.beginPath();d.forEach(([X,Y],i)=>{const h=Math.hypot(X-cx,Y-cy)||1;x[i?'lineTo':'moveTo'](X+(X-cx)/h*.7,Y+(Y-cy)/h*.7)});x.closePath();x.clip();
 x.transform(q(xs,vs,den),q(ys,vs,den),(x0*(u2-u1)+x1*(u0-u2)+x2*(u1-u0))/den,(y0*(u2-u1)+y1*(u0-u2)+y2*(u1-u0))/den,
  (x0*(u1*v2-u2*v1)+x1*(u2*v0-u0*v2)+x2*(u0*v1-u1*v0))/den,(y0*(u1*v2-u2*v1)+y1*(u2*v0-u0*v2)+y2*(u0*v1-u1*v0))/den);
 x.drawImage(I,0,0);x.restore()};
// P: caminho da ponta do rabo até o fim; grosso: grossura do corpo na tela; ate: onde a imagem acaba (PESC = sem cabeça)
// caminho refeito em passos iguais e alisado: curva fechada demais dobra o desenho sobre si mesmo
const alisa=P=>{const D=[0];for(let i=1;i<P.length;i++)D[i]=D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const L=D.at(-1),n=Math.max(2,Math.ceil(L/6));let i=1;
 let Q=Array.from({length:n+1},(_,j)=>{const s=L*j/n;while(i<P.length-1&&D[i]<s)i++;const f=(s-D[i-1])/(D[i]-D[i-1]||1);return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f]});
 for(let r=0;r<22;r++)Q=Q.map((q,j)=>j&&j<n?[(Q[j-1][0]+q[0]*2+Q[j+1][0])/4,(Q[j-1][1]+q[1]*2+Q[j+1][1])/4]:q);return Q};
const bicho=(x,P0,grosso,ate,l,t,I)=>{const P=alisa(P0),D=[0];for(let i=1;i<P.length;i++)D[i]=D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const L=D.at(-1);if(L<8)return;
 const k=grosso/GROSSO,cab=ate>PESC?Math.min((ate-PESC)*k,L*.6):0,corpo=L-cab,onde=u=>u<=PESC?u/Math.min(ate,PESC)*corpo:corpo+(u-PESC)/(ate-PESC)*cab;
 const em=s=>{let i=1;while(i<P.length-1&&D[i]<s)i++;const f=(s-D[i-1])/(D[i]-D[i-1]||1);return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f]};
 const col=u=>{const s=onde(u),[X,Y]=em(s),a=em(Math.max(0,s-20)),b=em(Math.min(L,s+20)),h=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/h*l,ny=(b[0]-a[0])/h*l,
   solto=Math.max(0,Math.min(1,(PESC-u)/420)),o=S(t*5-u*.012)*4.5*solto*Math.min(1,u/120),m=eixo(u),p=v=>[X+nx*((v-m)*k+o),Y+ny*((v-m)*k+o)];return{u,cima:p(0),baixo:p(234)}};
 let a=col(0);for(let u=0;u<ate;){u=Math.min(ate,u+(u<PESC?28:60));const b=col(u);
  tri(x,I,[[a.u,0],[b.u,0],[a.u,234]],[a.cima,b.cima,a.baixo]);tri(x,I,[[b.u,0],[b.u,234],[a.u,234]],[b.cima,b.baixo,a.baixo]);a=b}};
Object.assign(FRARTE,{
 cobra(x,P0,w,op={}){if(!A.width||!B.width)return velha.cobra(x,P0,w,op);const P=curva(P0,op.n||8),fim=P.at(-1),l=Math.sign(fim[0]-P[0][0])||1,t=op.t||0,grosso=2*w(.6);
  if(op.crina===.62)return bicho(x,P,grosso*1.15,PESC,l,t,A); // metade cobra: sai da cintura, sem cabeça
  const bote=op.olhos===0,g=bote?grosso:grosso*.86,cab=243*g/GROSSO,cauda=bote?[]:[[P[0][0]-l*g*3.6,P[0][1]+2],[P[0][0]-l*g*1.8,P[0][1]+4]];
  const ponta=[];for(let i=1;i<=6;i++){const d=cab*i/6;ponta.push([fim[0]+l*d,fim[1]+d*.07+S(t*2.2)*2*i/6])}
  bicho(x,[...cauda,...P,...ponta],g,1243,l,t,boca>.62?B:A)},
 // a cabeça já vem no desenho; aqui só se guarda a abertura da boca
 cabeca(x,X,Y,l,rot,s,b=.5,t=0){if(!A.width||!B.width)return velha.cabeca(x,X,Y,l,rot,s,b,t);boca=b}});}
