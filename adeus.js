// Para onde ir, a despedida da vila e a partida no barquinho, que emenda no mar.
{const P=Fase.prototype,V={barras:P.barras,pontos:P.pontos};
P.destino=function(){if(!this.paz||this.luta||this.conv||this.cena||this.quadro||this.troca||this.dentro||this.arena&&!this.livre)return null;const S=this.passoH,m=this.mapa;
 if(this.livre)return{x:m.R[1].x0+70,n:'Cais: partir'};if(S<0)return this.limC?{x:this.limC(),n:'Pista'}:null;
 const q=S===1&&m.P.gente.find(p=>p.n==='nonato');return q?{x:q.x,n:'Seu Nonato'}:S===2&&m.porta?{x:m.porta,n:'Bar do Peixe Torto'}:S===3&&m.chefeX?{x:m.chefeX,n:'Atrás do barco'}:null};
P.barras=function(x,W,H){V.barras.call(this,x,W,H);const d=this.destino(),v=this.vista;if(!d||!v||d.x>v.x+40&&d.x<v.x+v.w-40)return;
 const esq=d.x<v.x+40,t=`${esq?'◀  ':''}${d.n} · ${Math.round(Math.abs(d.x-this.h.x)/20)} passos${esq?'':'  ▶'}`,s=H*.036;x.save();x.setTransform(1,0,0,1,0,0);x.font=`900 ${s}px Painel,system-ui`;const l=x.measureText(t).width+s*1.4,X=W/2-l/2,Y=H*.13;
 x.fillStyle='rgba(23,17,15,.6)';x.beginPath();x.roundRect(X,Y,l,s*1.8,s*.9);x.fill();x.fillStyle='#ffe9b8';x.textAlign='center';x.textBaseline='middle';x.fillText(t,W/2,Y+s*.95);x.restore()};
P.pontos=function(){const L=V.pontos.call(this);if(this.livre&&!this.ataque&&!this.cena&&!this.dentro)L.push({x:this.mapa.R[1].x0+70,y:-70,t:'Partir',f:()=>{this.cena=this.despede()}});return L};
P.despede=function*(){const h=this.h,g=this.mapa.P.gente,x=h.x;['dalva','nonato','beto'].forEach((n,i)=>{const p=g.find(q=>q.n===n);if(p){p.some=0;if(Math.abs(p.x-x)>300)p.x=x+260+i*40;p.al=x+48+i*38}});h.lado=1;h.vx=0;yield 1.8;
 yield this.fala([['dalva','Então é hoje.'],['jan','A Andorinha está consertada. Se eu ficar mais um dia, fico o resto da vida.','calma'],['dalva','Leva este peixe seco. E come antes de ficar ruim, não depois.'],['nonato','A tábua do leme é nova. O leme puxa ao contrário, não briga com ele.'],['nonato','Encostou numa praia estranha, amarra o barco e olha o chão antes do mato.'],['beto','Quando voltar, me ensina o soco?'],['jan','Quando eu voltar, tu já vai ter inventado um.','riso'],['jan','Cuidem da vila. Eu vou atrás do resto da história.','foco']]);
 this.troca={t:this.t,f:()=>partida(this)};yield()=>0};
// o bote sai para o horizonte, no fim de tarde
const partida=j=>{j.lendo=1;const c=document.createElement('canvas'),x=c.getContext('2d'),B=new Image(),F=new Image();B.src='arte/mar-barcos.webp';F.src='arte/longe-mar.webp';
 c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:55;touch-action:none';document.body.append(c);let t0=0,fim=0;const acaba=()=>{if(fim)return;fim=1;c.remove();(j.abreMar??=ligarMar(j))()};c.onpointerdown=()=>{if(performance.now()-t0>1500)acaba()};
 const q=T=>{if(fim)return;t0||=T;const u=(T-t0)/1000,W=c.width=innerWidth,H=c.height=innerHeight,hz=H*.6,a=Math.min(1,u/6);
  if(F.width){const h=H*1.5,w=h*F.width/F.height;x.drawImage(F,-(w-W)*(.2+a*.1),hz-h*.667,w,h)}x.fillStyle='rgba(240,140,90,.28)';x.fillRect(0,0,W,H);
  if(B.width){const g=H*(.66-.46*a),X=W*(.2+.45*a),Y=H*.86-(H*.86-hz-H*.03)*a+Math.sin(u*2.2)*4*(1-a);x.drawImage(B,0,0,220,220,X-g/2,Y-g*.75,g,g)}
  x.font=`900 ${H*.07}px Painel,system-ui`;x.textAlign='center';x.lineJoin='round';x.lineWidth=H*.016;x.strokeStyle='#17110f';x.fillStyle='#fff3d6';x.globalAlpha=Math.min(1,Math.max(0,u-1));x.strokeText('Até logo, Maré Mansa.',W/2,H*.16);x.fillText('Até logo, Maré Mansa.',W/2,H*.16);x.globalAlpha=1;
  if(u>7)acaba();else requestAnimationFrame(q)};requestAnimationFrame(q)};
window.partida=partida;}
// as imagens do mar vão baixando enquanto se joga, para não faltar pedaço quando ela zarpa
addEventListener('load',()=>setTimeout(()=>{for(const n of['barcos','barcos-recolhida','vila','grande','farol','recife','ui-placa','ui-rosa','ui-lanterna','ui-cana','ui-knob','ui-solta','ui-recolhe','ui-diario','piratas','icones'])new Image().src=`arte/mar-${n}.webp?v=30`},2500));
