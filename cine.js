// Cinema da luta: corte com os olhos no meio da tela, balanço, chacoalho e borrão no golpe pesado. Nada disso muda regra.
// Quem pede "menos movimento" no aparelho recebe um terço do balanço.
const CALMO=matchMedia('(prefers-reduced-motion:reduce)').matches?.3:1,CORTE=.8;
{const P=Fase.prototype,V={};for(const n of['passo','pintaManga','zerar','barras'])V[n]=P[n];
Object.assign(P,{
 zerar(){V.zerar.call(this);this.borra=0;this.giraT=-9;this.focoV=this.foco?.t;this.corte=null},
 // q: 'jan' ou um tipo de TROPA · txt: nome do golpe ou de quem chega · cor: fundo da faixa. O mundo para enquanto a faixa está aberta
 cortaOlho(q,txt,cor){this.corte={t:this.t,q,txt,cor};this.parada=Math.max(this.parada,CORTE-.06);this.som('visao',.8)},
 mexe(f){this.borra=Math.max(this.borra||0,f);this.giraT=this.t;this.giraF=(this.giraF>0?-1:1)*f},
 passo(){V.passo.call(this);if(this.foco&&this.foco.t!==this.focoV){this.focoV=this.foco.t;this.mexe(.6)}this.borra*=Math.exp(-DT*9)},
 // o borrão entra antes das barras: a luta borra, os números não
 barras(x,W,H){const b=(this.borra||0)*CALMO,v=this.vista;
  // borrão que abre a partir do golpe: a própria tela, maior e transparente, por cima
  if(b>.07&&v){const f=this.foco||{x:this.h.x,y:-45},X=(f.x-v.x)*H/v.h,Y=(CHAO+f.y-v.y)*H/v.h;x.setTransform(1,0,0,1,0,0);x.globalAlpha=.36;for(const k of[1+b*.045,1+b*.09])x.drawImage(x.canvas,X-X*k,Y-Y*k,W*k,H*k);x.globalAlpha=1}V.barras.call(this,x,W,H)},
 pintaManga(x,W,H){V.pintaManga.call(this,x,W,H);
  if(this.corte)this.pintaCorte(x,W,H);if(!!this.corte!==this.corteB){this.corteB=!!this.corte;document.body?.classList.toggle('corte',this.corteB)}
  // balanço da tela inteira, sem custo de desenho
  const u=this.t-this.giraT,g=u<.6?this.giraF*CALMO*2*Math.exp(-u*7)*Math.cos(u*26):0,s=Math.abs(g)<.02?'':`rotate(${g.toFixed(2)}deg) scale(${(1+Math.abs(g)*.045).toFixed(3)})`;if(s!==this.giraS){this.giraS=s;if(x.canvas.style)x.canvas.style.transform=s}},
 pintaCorte(x,W,H){const c=this.corte,u=this.t-c.t,e=JEITO.r(lim(u/.13,0,1))*lim((CORTE-u)/.12,0,1);if(e<=0)return;const m=H*.4,h=H*.2*e,k=H*.055,r=sorteio(5);x.save();x.setTransform(1,0,0,1,0,0);x.fillStyle=`rgba(23,17,15,${.55*e})`;x.fillRect(0,0,W,H);
  const faixa=(a,s)=>{x.beginPath();x.moveTo(0,m-h-a+k*s);x.lineTo(W,m-h-a-k*s);x.lineTo(W,m+h+a-k*s);x.lineTo(0,m+h+a+k*s);x.closePath()};faixa(H*.034*e,1);x.fillStyle=TINTAM;x.fill();faixa(H*.02*e,1);x.fillStyle='#efe3c4';x.fill();faixa(0,.9);x.fillStyle=c.cor;x.fill();x.clip();
  for(let i=0;i<30;i++){const y=m+(r()*2-1)*H*.25,l=W*(.12+r()*.3),X=W-((u*W*2.6+r()*W*1.5)%(W*1.5))+W*.1,g=H*(.004+r()*.012);x.fillStyle=i%3?'#fff8e62e':'#17110f55';x.beginPath();x.moveTo(X,y);x.lineTo(X+l,y-g-l*.05);x.lineTo(X+l,y+g-l*.05);x.fill()}
  const K=H*.4/150,X=W*.5-(1-JEITO.r(lim(u/.2,0,1)))*W*.5+u*W*.035;x.translate(X,m+H*.012);x.rotate(-.05);x.scale(K,K);KIT.usar(x,0);
  if(c.q==='jan')KIT.cabecaH(-80,112,0,'foco',1);else KIT.cabecaR(-70,118,0,'foco',{...KIT.TIPOS[TROPA[c.q].kv],st:this.stC||(this.stC={}),dt:DT,vento:-900});x.restore();
  x.save();x.setTransform(1,0,0,1,0,0);if(u<.09){x.globalAlpha=1-u/.09;x.fillStyle='#fff8e6';x.fillRect(0,0,W,H);x.globalAlpha=1}
  const z=H*.13,q=lim((u-.12)/.12,0,1);if(q>0){x.globalAlpha=q*e;x.translate(W*.5+(1-q)*W*.2,m+H*.36);x.rotate(-.05);this.letra(x,c.txt,0,0,z,'#ffe39a')}x.restore()}
});}
