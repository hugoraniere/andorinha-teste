// Rosto em cordel: o busto é o mesmo desenho do jogo; aqui só muda a tinta, como carimbo de madeira. Itens e habilidades: ferramentas/lote11-arte.py.
// Refaz dez vezes por segundo, com cara de gravura animada, e guarda o último carimbo de cada pessoa.
const CORDEL=(()=>{const N=280,cv=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c},cor=h=>{const v=parseInt(h.slice(1),16);return(255<<24|(v&255)<<16|(v>>8&255)<<8|v>>16)>>>0};
 const PAPEL=cor('#efe3c4'),TINTA=cor('#1a1512'),BARRO=cor('#d09a68'),ESCURO=cor('#b06f40'),TIJOLO=cor('#a8382a'),PAPEIS='ISsHhBwKkCc',luz=h=>{const v=parseInt(h.slice(1),16);return(v>>16)*.3+(v>>8&255)*.59+(v&255)*.11};
 // sorteio fixo e mancha suave: a mesma madeira toda vez
 let sem=7;const dado=()=>(sem=sem*16807%2147483647)/2147483647,mancha=(e,f)=>{const n=Math.ceil(N/e)+2,g=Float32Array.from({length:n*n},()=>(dado()*2-1)*f),o=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const a=x/e,b=y/e,i=a|0,j=b|0,s=t=>t*t*(3-2*t),u=s(a-i),v=s(b-j);o[y*N+x]=(g[j*n+i]*(1-u)+g[j*n+i+1]*u)*(1-v)+(g[(j+1)*n+i]*(1-u)+g[(j+1)*n+i+1]*u)*v}return o};
 let D,F,M;const talha=()=>{D=new Int32Array(N*N);F=new Uint8Array(N*N);M=new Uint8Array(N*N);const a=mancha(4.5,1.7),b=mancha(4.5,1.7),r=mancha(19,.35),t=mancha(12,10),h=mancha(28,7),m=mancha(11,3.6),q=N/2,li=v=>Math.max(0,Math.min(N-1,v|0)),mod=(v,p)=>(v%p+p)%p;
  for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){D[i]=li(y+a[i])*N+li(x+b[i]);const d=Math.hypot(x-q,y-q),l=Math.min(x,y,N-1-x,N-1-y)-m[i];
   F[i]=l<4?0:l<11?2:mod(Math.atan2(y-q,x-q)*18/Math.PI+r[i],2)<.42&&d>N*.4?2:1; // 0 fora, 1 papel, 2 tinta
   if(l>=4&&l<11)F[i]=3; // 3 moldura, passa na frente da pessoa
   M[i]=(mod(x+y+t[i],7.2)<2.9?1:0)|(mod(x-y*.6+h[i]*2,15)<2.5?2:0)|(mod(x*.35+y+h[i],25)<2?4:0)}};
 // cada cor do desenho vira um papel: I tinta, S pele, s sombra da pele, H cabelo, h brilho, B papel, w papel com talho, K tijolo, k tijolo com talho, C preto riscado
 const lista=o=>{const L=[['#17100e','I'],['#fffdf6','B'],['#f3c12f','B'],['#e0ab35','B']],p=(c,a,b)=>c&&L.push([c[0],a],[c[1],b]),claro=c=>luz(c[0])>168,ruivo=c=>{const v=parseInt(c[0].slice(1),16);return(v>>16)-(v&255)>110};let ver=0;
  if(o==='jan')return L.concat([['#4a3430','H'],['#3d2a27','H'],['#2d1e1b','H'],['#241816','H'],['#7d5f54','h'],['#b57046','S'],['#bb7549','S'],['#884a2d','s'],['#a9673a','s'],['#f1ecdc','B'],['#b08030','K']]);
  p(o.pele,'S','s');const cb=o.cabelo||['#4a3430','#2d1e1b'],lu=GENTE.mistura(cb[0],'#ffffff',.28);L.push([lu,luz(cb[0])>150?'B':ruivo(cb)?'K':'h']);if(luz(cb[0])>150)p(cb,'B','w'),L.push(['#777068','w']);else if(ruivo(cb))p(cb,'K','k'),ver=1;else p(cb,'H','H');
  if(o.topo==='palha')L.push(['#e8bd5a','B'],['#b98a35','w'],['#9a6d24','w'],[o.fitaC||'#5a4030','I']);if(o.pano)claro(o.pano)?p(o.pano,'B','w'):(p(o.pano,'K','k'),ver=1);if(o.fitaM)p(o.fitaM,'K','k');if(o.lencoM)p(o.lencoM,'K','k');if(o.casaco)p(o.casaco,'B','w');
  p(o.camisa,...(claro(o.camisa)?['B','w']:ver||o.barba?['C','C']:['K','k']));p(o.colete,...(ver||o.topo==='trança'?['C','C']:['K','k']));p(o.avental,...(o.avental&&claro(o.avental)?['B','w']:['C','C']));p(o.faixa,'K','k');if(o.listra)L.push([o.listra,'I']);return L};
 const mapas={},cache={},papel=(m,r,g,b)=>{const k=r>>3<<10|g>>3<<5|b>>3;let v=m.t[k];if(!v){let q=1e9;for(const[R,G,B,p]of m.L){const d=(R-r)**2+(G-g)**2+(B-b)**2;if(d<q){q=d;v=p}}m.t[k]=v}return v};
 const carimba=(j,n,chave,fala,susto)=>{if(!D)talha();const c=cache[n]||(cache[n]={s:cv(),o:cv()});c.x??=c.s.getContext('2d',{willReadFrequently:true});c.y??=c.o.getContext('2d');c.im??=c.y.createImageData(N,N);
  const m=mapas[chave]||(mapas[chave]={pele:luz(n==='jan'?'#b57046':MORADOR[n].f({}).pele[0])<142?ESCURO:BARRO,t:new Uint8Array(32768),L:lista(n==='jan'?'jan':MORADOR[n].f(j.mapa.P.gente.find(p=>p.n===n)||{})).map(([h,p])=>{const v=parseInt(h.slice(1),16);return[v>>16,v>>8&255,v&255,PAPEIS.indexOf(p)+1]})});
  c.x.setTransform(1,0,0,1,0,0);c.x.clearRect(0,0,N,N);j.busto(c.x,n,N/2,N/2,N/2,fala,susto);const s=c.x.getImageData(0,0,N,N).data,o=new Uint32Array(c.im.data.buffer),em=i=>i>=0&&i<N*N&&s[i*4+3]>127;
  for(let i=0;i<N*N;i++){const f=F[i];if(!f){o[i]=0;continue}if(f===3){o[i]=TINTA;continue}const d=D[i],a=d*4;
   if(s[a+3]<128){o[i]=f===1||em(d+11)||em(d-11)||em(d+11*N)||em(d-11*N)?PAPEL:TINTA;continue}
   const t=M[i];switch(PAPEIS[papel(m,s[a],s[a+1],s[a+2])-1]){case'S':o[i]=m.pele;break;case's':o[i]=t&1?TINTA:m.pele;break;case'H':o[i]=t&4?PAPEL:TINTA;break;case'h':case'B':o[i]=PAPEL;break;case'w':o[i]=t&1?TINTA:PAPEL;break;case'K':o[i]=TIJOLO;break;case'k':o[i]=t&1?TINTA:TIJOLO;break;case'C':o[i]=t&2?PAPEL:TINTA;break;default:o[i]=TINTA}}
  c.y.putImageData(c.im,0,0);return c};
 return{prepara(){if(!D)talha()},rosto(j,x,n,X,Y,R,fala,susto){const k=n+(n==='nonato'?Math.round(((j.mapa.P.gente.find(p=>p.n===n)||{}).v??1)*4):''),t=performance.now(),e=k+(n==='jan'?j.idade:'')+(fala?1:0)+(susto?1:0);let c=cache[n];if(!c||c.e!==e||t-c.t>95||t<c.t){c=carimba(j,n,k,fala,susto);c.e=e;c.t=t}
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(c.o,X-R*1.04,Y-R*1.04,R*2.08,R*2.08)}}})();
setTimeout(CORDEL.prepara,1500);
Fase.prototype.rosto=function(...a){CORDEL.rosto(this,...a)};
