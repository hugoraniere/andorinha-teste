// O que cada um larga ao cair: bicho deixa casca (a Dalva compra); pirata de ilha deixa ouro.
// Na vila não: lá quem paga é a noite vencida.
{const P=Fase.prototype,V={passo:P.passo,barras:P.barras};
P.passo=function(){V.passo.call(this);for(const m of this.gente||[]){if(m.vida>0||m.largou)continue;m.largou=1;if(m.foge)continue;const bicho=!!(m.bicho||m.mi),n=bicho?1:2+(Math.random()*4|0),S=this.saque||(this.saque={ouro:0,casca:0});
  if(bicho){S.casca+=n;const B=this.fi?.bolsa;if(B&&!this.praiaMar){const b=B.find(b=>b.id==='casca');if(b)b.q=Math.min(ITENS.casca.max,b.q+n);else if(B.length<12)B.push({id:'casca',q:n})}}
  else if(this.praiaMar)S.ouro+=n;else continue;
  (this.quedas||(this.quedas=[])).push({x:m.x,t:this.t,txt:bicho?'+1 casca':`+${n} ouro`,o:!bicho});this.som('moeda',.45)}
 if(this.quedas)this.quedas=this.quedas.filter(q=>this.t-q.t<1.4)};
P.barras=function(x,W,H){V.barras.call(this,x,W,H);const v=this.vista;if(!v||!this.quedas?.length)return;const e=H/v.h,s=H*.04;x.save();x.setTransform(1,0,0,1,0,0);x.textAlign='center';x.textBaseline='middle';x.font=`900 ${s}px Painel,system-ui`;x.lineJoin='round';x.lineWidth=s*.22;x.strokeStyle='#17110f';
 for(const q of this.quedas){const u=this.t-q.t,X=(q.x-v.x)*e,Y=(CHAO-34-v.y)*e-Math.min(1,u*3)*s*1.6-u*s*.8;x.globalAlpha=Math.min(1,(1.4-u)*2.5);x.fillStyle=q.o?'#ffd35c':'#e88a5a';x.beginPath();x.arc(X,Y-s,s*.42,0,7);x.fill();x.stroke();x.strokeText(q.txt,X,Y);x.fillText(q.txt,X,Y)}x.restore()};}
