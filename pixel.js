// Ferramentas de pixel: sorteio repetível, tela pequena, contorno e luz de borda.
const L=480,A=270;
function sorteio(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;return x};
const mix=(a,b,t)=>a+(b-a)*t,lim=(v,a,b)=>v<a?a:v>b?b:v,suave=t=>t*t*(3-2*t);
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
// Tira o borrado das bordas. o.fio = contorno, o.luz = [cor, dx, dy, força], o.clarao = 0 a 1
function endurecer(x,o={}){
  const w=x.canvas.width,h=x.canvas.height,im=x.getImageData(0,0,w,h),d=im.data,m=new Uint8Array(w*h);
  for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>118?1:0;
  const f=o.fio&&rgb(o.fio),l=o.luz&&rgb(o.luz[0]),cl=o.clarao||0;
  for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=y*w+X,k=i*4;
    if(m[i]){d[k+3]=255;
      for(let c=0;c<3;c++)d[k+c]=Math.round(d[k+c]/9)*9;
      if(l){const nx=X+o.luz[1],ny=y+o.luz[2];const a=nx<0||nx>=w||!m[y*w+nx],b=ny<0||!m[ny*w+X];
        const q=(a?o.luz[3]:0)+(b?o.luz[3]*.55:0);if(q)for(let c=0;c<3;c++)d[k+c]=mix(d[k+c],l[c],Math.min(q,.95))}
      if(cl)for(let c=0;c<3;c++)d[k+c]=mix(d[k+c],255,cl);
    }else{const viz=f&&((X&&m[i-1])||(X<w-1&&m[i+1])||(y&&m[i-w])||(y<h-1&&m[i+w]));
      if(viz){d[k]=f[0];d[k+1]=f[1];d[k+2]=f[2];d[k+3]=255}else d[k+3]=0}}
  x.putImageData(im,0,0);return x.canvas}
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
// Degradê com pontilhado de pixel. paradas = [[y,cor],...]
function degrade(x,y0,y1,paradas){const w=x.canvas.width,im=x.getImageData(0,y0,w,y1-y0),d=im.data,P=paradas.map(p=>[p[0],rgb(p[1])]);
  const N=5;for(let y=y0;y<y1;y++){let k=0;while(k<P.length-2&&y>=P[k+1][0])k++;const q=lim((y-P[k][0])/(P[k+1][0]-P[k][0]),0,1)*N;
    for(let X=0;X<w;X++){const lim_=(B4[(y&3)*4+(X&3)]+.5)/16,s=Math.min(N,Math.floor(q)+(q%1>lim_?1:0))/N,i=((y-y0)*w+X)*4;for(let c=0;c<3;c++)d[i+c]=mix(P[k][1][c],P[k+1][1][c],s);d[i+3]=255}}
  x.putImageData(im,0,y0)}
// Letra de 3x5, só o necessário
const LET={A:'757 55',B:'656 56'};
const G={'0':'75557','1':'26227','2':'71747','3':'71717','4':'55711','5':'74717','6':'74757','7':'71122','8':'75757','9':'75717','.':'00002',' ':'00000','R':'75655','E':'74647','C':'74447','O':'75557','M':'57755','P':'75744','N':'75555','S':'74717','A':'75755','D':'65556','I':'72227','V':'55552','T':'72222','L':'44447','G':'74557','U':'55557','H':'55755','F':'74644','+':'02720'};
function escrever(x,t,X,Y,cor,e=1){x.fillStyle=cor;for(const ch of t){const g=G[ch]||G[' '];for(let r=0;r<5;r++)for(let c=0;c<3;c++)if(+g[r]>>(2-c)&1)x.fillRect(X+c*e,Y+r*e,e,e);X+=4*e}return X}
