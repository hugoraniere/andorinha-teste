// Boitatá com peças pintadas (cabeça, boca aberta, corpo que se repete e rabo). Sem elas carregadas, vale o desenho anterior.
{const BOI={},velha={cobra:FRARTE.cobra,cabeca:FRARTE.cabeca},curva=FRARTE.curva,S=Math.sin;
for(const k of['cabeca','boca','corpo','rabo']){BOI[k]=new Image();BOI[k].src=`arte/boi-${k}.webp`}
Object.assign(FRARTE,{
 cobra(x,P0,w,op={}){const C=BOI.corpo,T=BOI.rabo;if(!C.width||!T.width)return velha.cobra(x,P0,w,op);const P=curva(P0,op.n||8),D=[0];for(let i=1;i<P.length;i++)D[i]=D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const L=D[D.length-1];if(L<4)return;
  const em=d=>{let i=1;while(i<P.length-1&&D[i]<d)i++;const u=(d-D[i-1])/(D[i]-D[i-1]||1),a=P[i-1],b=P[i];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[1]-a[1],b[0]-a[0])]};
  // a chama do dorso fica sempre do lado de cima, para onde quer que a cobra vá
  const poe=(d,f)=>{const[X,Y,a]=em(d);x.save();x.translate(X,Y);x.rotate(a);if(Math.cos(a)<0)x.scale(1,-1);f(w(d/L));x.restore()};
  const ini=L*.2,passo=4;poe(ini,r=>{const k=2.9*r/T.height;x.drawImage(T,-T.width*k+4,-T.height*k*.55,T.width*k,T.height*k)});
  let u=0;for(let d=ini;d<L;d+=passo)poe(d,r=>{const k=2*r/(C.height*.62),sw=(passo+4)/k,sx=24+u%(C.width-48-sw);x.drawImage(C,sx,0,sw,C.height,-1,-r-C.height*.37*k,passo+4,C.height*k);u+=passo/k})},
 cabeca(x,X,Y,l,rot,s,boca=.5,t=0){const I=boca>.62?BOI.boca:BOI.cabeca;if(!I.width)return velha.cabeca(x,X,Y,l,rot,s,boca,t);const k=.37+S(t*7)*.004;x.save();x.translate(X,Y);x.scale(l*s,s);x.rotate(rot+.42);x.drawImage(I,-86*k,-196*k,I.width*k,I.height*k);x.restore()}});}
