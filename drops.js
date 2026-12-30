// O que cada um larga ao cair: bicho deixa casca (a Dalva compra); pirata de ilha deixa ouro.
// Na vila não: lá quem paga é a noite vencida.
{const P=Fase.prototype,V={passo:P.passo,barras:P.barras};
P.passo=function(){V.passo.call(this);for(const m of this.gente||[]){if(m.vida>0||m.largou)continue;m.largou=1;if(m.foge)continue;const bicho=!!(m.bicho||m.mi),n=bicho?1:2+(Math.random()*4|0),S=this.saque||(this.saque={ouro:0,casca:0});
  if(bicho){S.casca+=n;const B=this.fi?.bolsa;if(B&&!this.praiaMar){const b=B.find(b=>b.id==='casca');if(b)b.q=Math.min(ITENS.casca.max,b.q+n);else if(B.length<12)B.push({id:'casca',q:n})}}
  else if(this.praiaMar)S.ouro+=n;else continue;
  // o que caiu fica no chão até ela passar perto
  const L=this.quedas||(this.quedas=[]);for(let i=0;i<Math.min(n,4);i++){const k=Math.random();L.push({x:m.x,y:-30,vx:(k-.5)*150,vy:-170-Math.random()*90,t:this.t,o:!bicho,v:i?0:n})}this.som('passo',.5)}
 const h=this.h,dt=DT;if(this.quedas){for(const q of this.quedas){const u=this.t-q.t,d=h.x-q.x;
   if(q.voa!==undefined){const k=Math.min(1,(this.t-q.voa)/.28);q.x=q.de[0]+(h.x-q.de[0])*k*k;q.y=q.de[1]+(-48-q.de[1])*k-Math.sin(k*Math.PI)*34;if(k>=1){q.fim=1;this.ganhou(q)}continue}
   q.vy+=900*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y>=0){q.y=0;if(q.vy>60){q.vy*=-.45;q.vx*=.6}else q.vy=q.vx=0}
   if(u>.55&&(Math.abs(d)<64&&h.y>-60||u>7)){q.voa=this.t;q.de=[q.x,q.y]}}
  this.quedas=this.quedas.filter(q=>!q.fim)}
 if(this.pegou)this.pegou=this.pegou.filter(p=>this.t-p.t<2.6)};
P.ganhou=function(q){const L=this.pegou||(this.pegou=[]),id=q.o?'ouro':'casca';this.som('moeda',.5);this.efeito('anel',this.h.x,this.h.y-48,{d:.2,f:.6});if(!q.v)return;
 let p=L.find(p=>p.id===id);if(p){p.n+=q.v;p.t=this.t;p.bate=this.t}else L.push({id,n:q.v,t:this.t,t0:this.t,bate:this.t})};
const ITEM={casca:{c:12,n:'Casca de caranguejo'},ouro:{c:14,n:'Ouro'}};
const figura=(x,id,X,Y,R)=>{const I=ARTE.itens,c=ITEM[id].c,w=I.width/4,h=I.height/5;x.drawImage(I,c%4*w,(c/4|0)*h,w,h,X-R,Y-R,R*2,R*2)};
P.barras=function(x,W,H){V.barras.call(this,x,W,H);const v=this.vista;if(!v||!ARTE.itens)return;const e=H/v.h;x.save();x.setTransform(1,0,0,1,0,0);
 for(const q of this.quedas||[]){const X=(q.x-v.x)*e,Y=(CHAO+q.y-13-v.y)*e,R=9*e,chao=q.y===0&&q.voa===undefined,f=chao?Math.sin((this.t-q.t)*5+q.x)*1.5*e:0;
  x.fillStyle='rgba(40,18,10,.28)';x.beginPath();x.ellipse(X,(CHAO-6-v.y)*e,R*.8,R*.22,0,0,7);x.fill();figura(x,q.o?'ouro':'casca',X,Y+f,R);
  if(chao){const k=((this.t-q.t)*1.3+q.x*.01)%1;if(k<.3){const s=Math.sin(k/.3*Math.PI)*R*.7;x.strokeStyle='#fff6c8';x.lineWidth=e*1.6;x.beginPath();x.moveTo(X+R*.5-s,Y-R*.5);x.lineTo(X+R*.5+s,Y-R*.5);x.moveTo(X+R*.5,Y-R*.5-s);x.lineTo(X+R*.5,Y-R*.5+s);x.stroke()}}}
 // aviso do que entrou: cartão com a figura, somando o que chega junto
 x.textBaseline='middle';(this.pegou||[]).forEach((p,i)=>{const u=H*(H>600?.06:.085),entra=Math.min(1,(this.t-p.t0)*6),some=Math.min(1,(2.6-(this.t-p.t))*3),pula=1+Math.max(0,.18-(this.t-p.bate))*1.2,txt=`+${p.n} ${ITEM[p.id].n}`;
  x.font=`900 ${u*.42}px Painel,system-ui`;const w=x.measureText(txt).width+u*1.55,X=12-(1-entra)*w,Y=H*(document.body.classList.contains('pc')?.23:.34)+i*u*1.18;x.globalAlpha=some;x.fillStyle='#17110fee';x.strokeStyle='#e9c98a';x.lineWidth=u*.06;x.beginPath();x.roundRect(X,Y,w,u,u*.5);x.fill();x.stroke();
  x.fillStyle='#f6e7c4';x.beginPath();x.arc(X+u*.55,Y+u*.5,u*.56*pula,0,7);x.fill();x.stroke();figura(x,p.id,X+u*.55,Y+u*.5,u*.45*pula);x.fillStyle='#fff8e6';x.fillText(txt,X+u*1.25,Y+u*.54)});x.restore()};}
