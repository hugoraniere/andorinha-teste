// Falar, entrar, sair, pintar: balão em cima de quem ou do quê, e tocar nele (ou clicar) faz a Jandira ir até lá.
// Perto: o balão abre com o nome da ação. De longe: só reticências (gente) ou seta (lugar). Dourado = é por ali que a história segue.
// Celular e computador são o mesmo jogo: a letra da tecla só aparece para quem está usando teclado.
let DEDO=matchMedia('(pointer:coarse)').matches;
addEventListener('pointerdown',e=>{if(e.pointerType==='touch')DEDO=true},true);addEventListener('keydown',()=>{DEDO=false},true);
Object.assign(Fase.prototype,{
 lugarDe(a){const g=a.q&&this.mapa.P.gente.find(p=>p.n===a.q);return{g,x:g?g.x:a.x,y:a.y||-92}},
 chama(a){const S=this.passoH;return a.q==='nonato'&&S===1||a.q==='quiteria'&&S===2||a.t==='Entrar'&&S===2||a.t==='Pintar'},
 toque(X,Y,H){if(!this.paz||this.conv||this.quadro||this.troca||this.cena&&!this.indo||this.h.y<0)return false;const v=this.vista,e=H/v.h,wx=v.x+X/e,wy=v.y+Y/e-CHAO;let m=null,k=34;
  for(const a of this.pontos()){const l=this.lugarDe(a),d=Math.abs(wx-l.x);if(d<k&&wy>l.y-34&&wy<16){k=d;m=a}}if(!m)return false;
  this.guia={};this.espera=0;this.indo=m;this.indoT=this.t+.12;this.cena=this.vai(m);this.som('passo',.5);return true},
 *vai(a){const{g}=this.lugarDe(a),h=this.h;if(g)yield*this.aborda({...a,f:()=>{this.indo=null;a.f()}},g,9);
  else{const t=this.t,d=Math.sign(a.x-h.x)||1;if(Math.abs(a.x-h.x)>5){this.guia={[d>0?'D':'A']:1};yield()=>(a.x-h.x)*d<4||this.t-t>9;this.guia={};yield .1}this.indo=null;a.f()}this.indo=null},
 chamados(x,W,H){if(!this.paz||this.conv||this.troca||this.cena&&!this.indo)return;const v=this.vista,e=H/v.h,dt=lim(this.t-(this.chT??this.t),0,.06);this.chT=this.t;const B=this.bal||(this.bal={});
  for(const a of this.pontos()){const l=this.lugarDe(a),D=Math.abs(l.x-this.h.x),id=a.t+(a.q||''),b=B[id]||(B[id]={v:0,p:0}),perto=this.indo===a||!this.indo&&this.acao&&this.acao.t===a.t&&this.acao.q===a.q,ouro=this.chama(a),ve=this.indo===a||!(this.placaL&&this.t-this.placaL.t<2.2)&&(perto||D<(ouro?330:150));
   const m=1-Math.exp(-dt*11);b.v+=((ve?1:0)-b.v)*m;b.p+=((perto?1:0)-b.p)*m;if(b.v<.03)continue;
   const s=H*.045,tecla=perto&&!DEDO&&!filme,X0=(l.x-v.x)*e,Y=(CHAO+l.y-v.y)*e+Math.sin(this.t*2.6+l.x)*H*.004;x.save();x.setTransform(1,0,0,1,0,0);x.font=`900 ${s}px Painel,system-ui`;
   const tx=x.measureText(a.t).width,wF=tx+s*1.5+(tecla?s*1.75:0),w=mix(s*2.1,wF,b.p),h=mix(s*1.35,s*1.95,b.p),foge=a.q?Math.sign(l.x-this.h.x||1)*lim(1-(D-14)/26,0,1)*b.p*w*.42:0,X=lim(X0+foge,w/2+H*.02,W-w/2-H*.02),k=b.v*(1+.05*Math.sin(b.p*Math.PI)),n=lim((X0-X),-w/2+s*.8,w/2-s*.8);x.translate(X0,Y);x.scale(k,k);x.translate(X-X0,-s*.55);
   // um só contorno para o corpo e o bico do balão
   const r=h*.46,c=new Path2D;c.moveTo(-w/2+r,-h);c.lineTo(w/2-r,-h);c.quadraticCurveTo(w/2,-h,w/2,-h+r);c.lineTo(w/2,-r);c.quadraticCurveTo(w/2,0,w/2-r,0);c.lineTo(n+s*.34,0);c.lineTo(n+s*.02,s*.55);c.lineTo(n-s*.34,0);c.lineTo(-w/2+r,0);c.quadraticCurveTo(-w/2,0,-w/2,-r);c.lineTo(-w/2,-h+r);c.quadraticCurveTo(-w/2,-h,-w/2+r,-h);c.closePath();
   x.lineJoin='round';x.save();x.translate(s*.05,s*.1);x.fillStyle='rgba(23,17,15,.28)';x.fill(c);x.restore();x.fillStyle=ouro?'#ffd35c':'#fff8e6';x.fill(c);x.strokeStyle=TINTAM;x.lineWidth=s*.13;x.stroke(c);
   x.fillStyle=TINTAM;if(b.p<.55){x.globalAlpha=1-b.p/.55;if(a.q)for(let i=0;i<3;i++){x.beginPath();x.arc((i-1)*s*.48,-h/2-Math.max(0,Math.sin(this.t*4-i*.8))*s*.13,s*.14,0,7);x.fill()}else{x.beginPath();x.moveTo(-s*.42,-h/2-s*.24);x.lineTo(s*.42,-h/2-s*.24);x.lineTo(0,-h/2+s*.36);x.fill()}}
   if(b.p>.45){x.globalAlpha=lim((b.p-.45)/.4,0,1);x.textAlign='center';x.textBaseline='middle';const o=tecla?s*.85:0;x.fillText(a.t,o,-h/2+s*.04);if(tecla){const q=s*1.3,L=-wF/2+s*.45;x.beginPath();x.roundRect(L,-h/2-q/2,q,q,s*.28);x.fill();x.fillStyle='#fff8e6';x.font=`900 ${s*.86}px Painel,system-ui`;x.fillText('J',L+q/2,-h/2+s*.04)}}
   x.restore()}}
});
