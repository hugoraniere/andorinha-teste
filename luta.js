// Regras do soco no convés. O golpe de segurar, a sequência e a pausa do impacto vêm do motor da plataforma.
Object.assign(LUTA.s1,{alc:44});Object.assign(LUTA.s2,{alc:48,preto:undefined});
// golpe do adversário: porrete, com aviso longo
LUTA.sabre={...LUTA.sabre,alc:44};
class Rival extends Marujo{
 constructor(o={}){super(o);const k=Object.keys(ESPECIES);this.lencoM=this.lenco;this.lenco=[new Pano(6,4),new Pano(5,4,{v:20,g:190})];this.faixa=new Pano(5,3.4,{v:9,g:260});this.colete=new Pano(4,4,{v:10,g:300,ar:5});this.especie=o.especie||k.filter(q=>q!==o.fora)[(o.sorte||0)%2];const b=ESPECIES[this.especie];
  // bando: roupa escura e cinta vermelha, para nunca confundir com o jogador
  this.pr={...b,camisa:['#4c4a5e','#33314a'],calca:['#3a3340','#262130'],cinta:['#d0483c','#8f2c2c']};this.pele=b.pele;this.e=.96;this.mao='nua'}
 anima(dt){const l=this.lenco;this.lenco=this.lencoM;super.anima(dt);this.lenco=l;const T=this.idade,k=this.ossos(),X=q=>this.x+this.lado*q,Y=q=>this.y+q;l.forEach((c,i)=>c.passo(X(k.C[0]-6+i),Y(k.C[1]-1+i*1.6),this.vx,this.lado,dt,T+i));this.faixa.passo(X(k.Q[0]-4),Y(k.Q[1]),this.vx,this.lado,dt,T+4);this.colete.passo(X(k.mt[0]-4.5),Y(k.mt[1]+3),this.vx,this.lado,dt,T+7)}
 veste(S,k){Pessoa.prototype.veste.call(this,S,k)}
 bracoCom(S,q,m,r,c){if(m==='F'&&!['voa','caido','desmaia'].includes(this.est)){const[ex,ey,x,y]=q.j,a=this.est==='sabre'?Math.atan2(y-ey,x-ex)-.35:-1.2;S.save();S.translate(x,y);S.rotate(a);osso(S,TINTA,-4,0,2.6,21,0,4.2);osso(S,'#8a5a3a',-4,0,1.8,21,0,3.4);osso(S,'#b57e52',2,-1,.8,20,-1.2,1.5);S.fillStyle='#d9c08e';S.fillRect(4,-3,3,6);S.restore()}Pessoa.prototype.bracoCom.call(this,S,q,m,r,c)}
 // luz vermelha na borda: de longe se sabe quem é do bando
 pintar(x,cam,luz,M){return super.pintar(x,cam,['#ff5a4a',this.lado>0?-1:1,-1,.85],M)}
 cabeca(S,k,c){Pessoa.prototype.cabeca.call(this,S,k,c)}
 ossos(){return Pessoa.prototype.ossos.call(this)}
}
class Conves extends Jogo{
 zerar(){super.zerar();this.h=new Pessoa({x:450,especie:this.especie||'costeiro',mao:this.mao||'faixa'});this.h.pq=this.h.pele;this.ondaN=0;this.prox=.8;this.nomar=0;for(let i=0;i<90;i++)this.h.anima(DT,this)}
 grita(){}
 // clarão menor e adiantado: quem se vê é o golpe
 efeito(t,x,y,o={}){if(t==='estrela'||t==='anel'){o={...o,f:(o.f||1)*(t==='estrela'?.62:.5)};if(t==='estrela')x+=this.h.lado*7}super.efeito(t,x,y,o)}
 fantasma(){} // o rastro rosa da esquiva parecia falha de desenho
 separa(){const h=this.h,fora=['voa','caido','desmaia'];if(fora.includes(h.est)||h.y<-20||h.est==='esquiva')return;for(const m of this.gente){if(m.mar||fora.includes(m.est))continue;const d=m.x-h.x,s=Math.sign(d)||h.lado,f=(LUTA[h.est]||LUTA[m.est]?36:43)-Math.abs(d);if(f>0){m.x+=s*f*.6;h.x-=s*f*.4}}}
 marujo(x,a,sorte=0){const m=new Rival({x,sorte,fora:this.h.especie,lado:x>this.h.x?-1:1,cer:1,idade:sorte*.7});this.gente.push(m);return m}
 heroi(h,o,dt){const E=h.est,g=LUTA[E],livre=['parado','corre','freia','pousa'].includes(E)||(g&&h.t>g.liga);
  if(o.E&&!(h.antE)&&livre&&h.y>=0){const m=this.vivos().sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0];if(m&&Math.abs(m.x-h.x)<95)h.lado=Math.sign(m.x-h.x)||h.lado;h.vai('empurra');h.fila=0}h.antE=o.E;
  const{A,D,W,J,K}=o,antes=h.est;super.heroi(h,{A,D,W,J,K},dt);
  // esquivar no susto (golpe já saindo) freia o tempo; esquivar à toa, não
  if(h.est==='esquiva'&&antes!=='esquiva'){h.foco=0;this.vermelho=0;const susto=this.gente.some(m=>m.est==='sabre'&&m.t>.2&&m.t<.56&&Math.abs(m.x-h.x)<64);this.lento=susto?.3:1;if(susto)this.efeito('anel',h.x,-28,{d:.3,f:1.4})}
  this.separa();h.x=lim(h.x,BORDA[0]+8,BORDA[1]-8);if(h.vida<h.max&&!this.vivos().length)h.vida=Math.min(h.max,h.vida+dt*2)}
 mandaMarujo(m,dt){if(m.mar){m.t+=dt;m.vy+=620*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.giro+=Math.sign(m.vx)*dt*7;if(m.y>70&&m.uma('agua')){this.som('agua');this.nomar++;this.solta(60,m.x,66,{v:260,ab:.8,g:430,d:.9,l:26,c:['#ffffff','#bff3ee','#4aa3b4'],s:3});for(const p of this.pts)if(p.y>40)p.fundo=1;m.some=this.t}m.anima(dt);return}
  super.mandaMarujo(m,dt);if(m.x<BORDA[0]||m.x>BORDA[1]){m.mar=1;m.vida=0;const s=m.x<BORDA[0]?-1:1;m.vai('voa',{vx:s*Math.max(110,Math.abs(m.vx)),vy:Math.min(m.vy||0,-150),y:Math.min(m.y,-2)});this.som('esquiva',.7)}}
 ondas(){if(this.vivos().length||this.gente.some(m=>m.vida>0))return;this.prox-=DT;if(this.prox>0)return;this.prox=1.3;this.ondaN++;const n=Math.min(4,1+(this.ondaN>>1));for(let i=0;i<n;i++){const s=i%2?-1:1,m=this.marujo(lim(this.h.x+s*(190+i*30),BORDA[0]+20,BORDA[1]-20),'sabre',this.ondaN+i);m.pausa=.6+i*.8}}
}
