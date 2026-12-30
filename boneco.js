// Boneco de treino da vila: ensina pouco e tem teto. Quem ensina de verdade é a luta. Regras em FICHA.md.
const BONECO={por:.2,teto:n=>8*(1+n)}; // experiência por golpe e quanto ele ensina no total, por nível de Corpo
{const P=Fase.prototype,V={};for(const n of['zerar','pontos','passo','fere','mandaMarujo','figura','contaGolpe','cenario'])V[n]=P[n];
Object.assign(P,{
 zerar(){this.bon=null;V.zerar.call(this)},
 bonecoX(){return this.passoH>0&&!this.arena&&!this.dentro&&this.mapa.R[1]?.nome?this.mapa.R[1].x1-118:0},
 pontos(){const L=V.pontos.call(this),X=this.bonecoX();if(X&&!this.bon)L.push({x:X-30,y:-100,t:'Treinar',f:()=>this.noBoneco(X)});return L},
 noBoneco(X){const h=this.h,m=this.marujo(X,'sabre',0);Object.assign(m,{tp:'boneco',vida:999,max:999,pausa:1e9});this.gente=[m];this.bon={x:X,m,b:0,v:0};h.x=X-58;h.lado=1;h.vx=0;h.vai('parado');this.paz=0;this.dica='Anda para longe do boneco para parar.';this.modoTela()},
 largaBoneco(){this.bon=null;this.gente=[];this.paz=1;this.dica=null;this.h.cob=0;this.h.vai('parado');this.modoTela();this.guarda()},
 passo(){V.passo.call(this);const b=this.bon;if(!b)return;if(Math.abs(this.h.x-b.x)>150||this.conv||this.cena||this.dentro)return this.largaBoneco();b.v+=(-b.b*170-b.v*7)*DT;b.b+=b.v*DT},
 mandaMarujo(m,dt){if(m.tp!=='boneco')return V.mandaMarujo.call(this,m,dt);Object.assign(m,{x:this.bon?.x??m.x,y:0,vx:0,vy:0,est:'parado',vida:m.max});m.clarao=Math.max(0,(m.clarao||0)-dt)},
 fere(m,o){if(m.tp!=='boneco')return V.fere.call(this,m,o);const b=this.bon;b.v+=(Math.sign(o.emp)||this.h.lado)*(1.4+o.dano*.7);m.clarao=.05;this.som(o.f>1.2?'batida':'bate',.8);this.tremor=Math.max(this.tremor,1.6*o.f);this.efeito('estrela',o.x,o.y,{d:.13,f:o.f});this.faisca(o.x,o.y,o.emp>0?0:Math.PI,8,.8,['#e9d08c','#c9a24e','#8a6a34'])},
 contaGolpe(g,v){if(!this.bon)return V.contaGolpe.call(this,g,v);const c=g.fio?'fio':'mao',B=this.fi.boneco??={},T=BONECO.teto(this.nivel('corpo'));if((B[c]||0)<T){B[c]=(B[c]||0)+BONECO.por;this.ganha(c,BONECO.por)}else if(this.t-(this.bon.av||-9)>5){this.bon.av=this.t;this.diz('O boneco já ensinou tudo. Agora, luta.')}},
 figura(x,q,cor){if(q.tp!=='boneco')V.figura.call(this,x,q,cor)},
 cenario(x,X0,Y0,e,W,H){V.cenario.call(this,x,X0,Y0,e,W,H);const X=this.bonecoX();if(!X||X<X0-60||X>X0+W/e+60)return;const b=lim(this.bon?.b||0,-.5,.5),k=ALTH/1144,g=(l,a,c,o)=>KIT.grupo(l.map(p=>new Path2D(p)),a,c,o),o={t:20,lx:8,ly:-9};x.fillStyle='rgba(40,18,10,.3)';x.beginPath();x.ellipse(X,CHAO-4,20,3,0,0,7);x.fill();x.save();x.translate(X,CHAO-4);x.scale(k,k);KIT.usar(x,0);
  g(['M-150 0 L-120 -46 L120 -46 L150 0Z'],'#8a5d3a','#573820',o);x.rotate(b*.9);g(['M-26 -20 L-26 -560 L26 -560 L26 -20Z'],'#a8743f','#6b4222',o);
  g(['M-330 -640 L330 -668 L330 -618 L-330 -590Z'],'#a8743f','#6b4222',o);
  // corpo de saco com palha, cabeça de coco, chapéu velho
  g(['M-128 -730 Q0 -770 128 -730 Q168 -560 122 -350 Q0 -300 -122 -350 Q-168 -560 -128 -730Z'],'#d8b678','#a07c42',{t:22,lx:16,ly:-14});for(const y of[-660,-430])g([`M-150 ${y} Q0 ${y+42} 150 ${y} L148 ${y+34} Q0 ${y+76} -148 ${y+34}Z`],'#ead9ab','#b08a5c',{t:14,lx:3,ly:-5});KIT.traco([[-52,-590],[52,-500]],16,'#a8382a');KIT.traco([[52,-590],[-52,-500]],16,'#a8382a');
  for(const s of[-1,1])for(let i=0;i<4;i++)KIT.traco([[s*326,-640],[s*(372+i*6),-668+i*18]],11,'#d9b45a');for(let i=-3;i<4;i++)KIT.traco([[i*34,-326],[i*40,-262]],11,'#d9b45a');
  x.save();x.translate(0,-752);x.rotate(b*.7);g(['M-92 -10 Q-116 -150 0 -164 Q116 -150 92 -10 Q0 34 -92 -10Z'],'#8f6a42','#5a3f25',{t:21,lx:12,ly:-12});for(const s of[-1,1]){KIT.traco([[s*38-15,-88],[s*38+15,-58]],11);KIT.traco([[s*38+15,-88],[s*38-15,-58]],11)}KIT.traco([[-34,-28],[0,-20],[34,-28]],10);g(['M-176 -118 Q0 -170 176 -124 Q120 -96 96 -112 Q92 -236 0 -240 Q-92 -236 -98 -108 Q-130 -92 -176 -118Z'],'#d9c08a','#9d8250',{t:20,lx:10,ly:-10});x.restore();x.restore()}
});}
