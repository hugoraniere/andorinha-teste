// Fase 1: A Andorinha. Joga em manga.html?fase=1. Roteiro em FASE1.md.
// Cena = função geradora: cada yield espera segundos (número) ou até a condição dar certo (função).
// Conversa = lista de [quem, texto, foto ou cara]. Os bonecos e os gestos da Jandira moram em vida.js.
const CARAS=['foco','riso','grito','susto','forca','calma','triste'];
const carregaFase=async im=>{const[i,q,bar,vira,itens]=await Promise.all([im('arte/fase1.webp'),fetch('arte/fase1.json').then(r=>r.json()),im('arte/bar.webp'),im('arte/chefe-vira.webp'),im('arte/itens.webp?v=14')]);ARTE.bau=await im('arte/bau.webp');
 const corta=(n,cor,a)=>{const[x,y,w,h]=q[n],c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,x,y,w,h,0,0,w,h);return cor?tingido(c,cor,a):c},ch=(c,a)=>({C:corta('chefeC',c,a),G:corta('chefeG',c,a),P:corta('chefeP',c,a)});
 const tinta=(c,a)=>tingido(i,c,a);
 ARTE.itens=itens;ARTE.fase={vira:{n:vira,p:tingido(vira,TINTAM,1),b:tingido(vira,'#ffe2b0',.24)},i,q,miP:tinta(TINTAM,1),sombra:tinta('#23332c',.42),miB:tinta('#ffffff',.45),bar,chefe:{n:ch(),b:ch('#ffe2b0',.24),p:ch(TINTAM,1),longe:corta('chefeP','#4a1714',.45)}}};
// peça: [nome, junta no corpo x y, junta na peça x y, tamanho, espelha, ângulo(tempo, fala 0..1)]
const S_=Math.sin,vez=(t,a,b)=>{const u=t%a;return u<b?S_(u/b*Math.PI):0}; // sobe e desce uma vez, dentro de cada volta
const FASE_X={praia:1050,vila:1420,mata:2500,fim:900};
const mapaFase=()=>{const m=fazMapa(11,0,[['praia',FASE_X.praia],['vila',FASE_X.vila],['mata',FASE_X.mata],['clareira',FASE_X.fim]]),V=m.R[1],T=m.P.perto.find(p=>p.n==='taverna'),C=m.R[3];V.nome='Vila da Maré Mansa';
 m.porta=T.x-52;const casa=V.casas;m.portao=V.x1-20;m.P.gente=[{n:'dalva',x:casa[1]+66,s:1},{n:'nonato',x:casa[2]-62,s:2.6},{n:'beto',x:V.x0+150,s:4,some:1}];
 // a clareira fica vazia no meio: é o lugar do chefe
 m.P.perto=m.P.perto.filter(p=>p.x<C.x0+40||p.x>C.x1-120||ALTO[p.n]<50);
 m.bauX=m.R[2].x0+1180;m.pistaX=m.R[2].x0+1470;m.P.perto=m.P.perto.filter(p=>ALTO[p.n]>100||Math.abs(p.x-m.bauX)>62&&Math.abs(p.x-m.pistaX)>50);
 m.chefeX=C.x0+520;m.E=[{id:'praia',x:1e6,ondas:[[1,0]]},{id:'m1',x:m.R[2].x0+620,ondas:[[2,0]]},{id:'m2',x:m.R[2].x0+1650,ondas:[[2,0],[0,1]]},{id:'chefe',x:1e6,casca:1,calado:1,ondas:[[0,0]]}];return m};
const mapaBar=()=>({R:[{tipo:'bar',x0:0,x1:480,chao:0,mata:0}],E:[],larg:480,P:{perto:[],fundo:[],frente:[],gente:[{n:'quiteria',x:428,y:-48,s:0,lado:1,atras:1},{n:'tranca',x:150,y:-13,s:1,lado:-1,fixo:1},{n:'velho',x:226,y:-13,s:2,lado:1,fixo:1},{n:'mesa',x:187,y:-10,s:0,lado:1,fixo:1},{n:'dorme',x:290,y:-14,s:3,lado:1,fixo:1},{n:'mesa',x:258,y:-10,s:0,lado:1,fixo:1},{n:'ruivo',x:343,y:-9,s:1.4,lado:-1,fixo:1}]}});
const META=['','Fala com o Seu Nonato, na vila','Acha a Quitéria, no Bar do Peixe Torto','Segue pela mata atrás do barco',''];
// virada do chefe: segundos, e as duas vistas em arte/chefe-vira.webp (três quartos, frente)
const VIRA=.68,VISTA=[[0,0,709,580,.252,2],[713,0,532,580,.26,-7],[1249,0,529,580,.267,0]];
class Fase extends Caminho{
 extra(){return{passoH:this.passoH,potes:this.potes,tombos:this.tombos,tempo:this.tempo|0,viu:this.viu}}
 recomeca(){this.passoH=-1;this.potes=0;this.tombos=this.tempo=0;this.viu={};this.morreu=0;super.recomeca()}
 zerar(){if(this.passoH===undefined){const g=le();this.passoH=+(Q.get('passo')??g.passoH??-1);this.potes=g.potes||0;this.tombos=g.tombos||0;this.tempo=g.tempo||0;this.viu=g.viu||{};if(this.passoH>=4&&!Q.has('passo')){this.passoH=-1;this.potes=0;this.viu={}}}
  this.dentro=0;this.mapa=mapaFase();const R=this.mapa.R,morreu=this.h&&this.h.vida<=0;if(morreu)this.tombos++;
  if(this.licao===undefined&&Q.has('passo'))this.licaoI=+(Q.get('licao')??([0,1,1,2,5][this.passoH]||0));
  super.zerar();if(this.licaoI!==undefined){this.aplica(this.licaoI);this.licaoI=undefined}
  Object.assign(this,{conv:null,cena:null,espera:0,quadro:null,guia:{},casca:null,barco:null,troca:null,acao:null,indo:null,dica:null,titulo:null,fimF:0,avisoT:-9,treino:null,pintando:0,anosT:null,dia:null,pote:null,foge:null,idade:this.passoH<0?0:1});
  const h=this.h,S=this.passoH;if(!this.salvo)h.x=[70,R[1].x0+60,R[1].x0+300,this.mapa.portao+60,this.mapa.portao+60][S];if(Q.has('x'))h.x=+Q.get('x');for(const e of this.mapa.E)e.feito=e.x<h.x-20||S>=4;this.barco={x:this.mapa.chefeX,t:0};
  if(S<0){const s=this.salvo;this.mapaMenina();this.barco=null;h.x=70;if(this.viu.inf){h.x=Math.max(200,s||0);this.dicaLuta()}else this.cena=this.abertura()}
  else if(S===0){this.salvo=0;h.x=70;if(this.viu.praia){h.x=300;this.mapa.E[0].x=430;this.beto(560,-1).some=0;this.dicaLuta()}else this.cena=this.acha()}else this.betoCasa();this.fotoIdade();this.modoTela()}
 modoTela(){super.modoTela();this.telaDe='';this.tela()}
 tela(){if(filme)return;const c=[this.conv||this.quadro||this.cena&&!this.indo||this.troca?'cena':'',this.quadro?'abre':'',this.acao&&this.paz?'agir':''].join(' ');if(c===this.telaDe)return;this.telaDe=c;const b=document.body.classList;for(const k of['cena','abre','agir'])b.toggle(k,c.includes(k))}
 // ---------- cenas e conversa
 fala(l,fim){this.conv={l,i:0,t:this.t,fim};if(this.h.est==='vence')this.h.vai('parado');this.h.vx*=.3;return()=>!this.conv}
 avanca(){const c=this.conv;if(!c)return;const n=c.l[c.i][1].length;if((this.t-c.t)*42<n){c.t=this.t-n/42-.01;return}c.i++;c.t=this.t;this.som('passo',.7);if(c.i>=c.l.length){this.conv=null;c.fim?.()}}
 rodaCena(){if(!this.cena)return;const e=this.espera;if(typeof e==='function'?!e():this.t<e)return;const c=this.cena,r=c.next();if(this.cena!==c){this.espera=0;return}if(r.done){this.cena=null;this.espera=0;this.guia={}}else this.espera=typeof r.value==='number'?this.t+r.value:r.value}
 pulaAbertura(){if(!this.quadro)return;if(this.quadro.n===3){this.quadro=this.conv=this.troca=null;this.espera=0;this.guia={};this.cena=this.pulaAnos();return}this.quadro=null;this.conv=null;this.espera=0;this.cena=this.passoH<0?this.menina():this.acha2()}
 *acha2(){this.idade=1;yield*this.praia()}
 beto(x,lado=1){const b=this.mapa.P.gente.find(p=>p.n==='beto');b.x=x;b.lado=lado;b.some=0;b.al=null;return b}
 betoCasa(){const b=this.beto(this.mapa.R[1].x0+190,1);b.susto=0;return b}
 dicaLuta(){this.dica='Soco e Chute batem. Esquiva sai do golpe.'}
 *abertura(){const q=(n,z)=>this.quadro={n,t:this.t,z,de:this.quadro};
  q(0,[.5,.62,.42,.66]);yield .5;yield this.fala([['voz','Minha mãe dizia que barco precisa de um bicho que saiba voltar.'],['voz','A gente pintou uma andorinha.']]);
  q(1,[.45,.5,.72,.5]);yield .5;yield this.fala([['voz','Ela saiu com o sol. Disse que voltava em três luas.'],['voz','Eu tinha oito anos.']]);
  yield*this.menina()}
 *praia(){const h=this.h;this.troca={t:this.t-.36,ok:1};this.quadro=null;h.x=70;this.titulo={t:this.t+.3,a:'Dez anos depois',b:'Jandira, 18 anos'};this.guia={D:1};yield()=>h.x>250;this.guia={};yield 1.4;
  yield this.fala([['jan','A tábua veio com a corrente. Veio de lá para cá.'],['beto','SOCORRO! O barril tá andando!','susto']]);
  const b=this.beto(h.x+330,-1);b.susto=1;b.al=h.x-52;const e=this.mapa.E[0];yield()=>b.al===null;b.lado=1;yield .15;
  yield this.fala([['beto','Jandira, aquilo ali tem PERNA!','susto'],['jan','Fica atrás de mim.','foco']]);b.al=h.x-150;this.viu.praia=1;e.x=h.x;this.dicaLuta()}
 *posPraia(){const h=this.h,b=this.beto(h.x-190,1);this.dica=null;yield 2.6;b.susto=0;b.al=h.x-48;yield()=>b.al===null;b.lado=1;h.lado=-1;
  yield this.fala([['beto','Tu derrubou ele com a MÃO!'],['jan','Olha este barril. Tem a andorinha.','andorinha'],['beto','Esse desenho? Tem um monte na mata.'],['beto','Mostra a tábua para o Seu Nonato. Vem, ele está na vila!']]);
  h.lado=1;b.al=h.x+360;yield 1;this.passoH=1;this.salvo=h.x;this.guarda();yield()=>b.al===null;this.betoCasa()}
 *posM2(){yield 2.8;yield this.fala([['jan','O chão está riscado. Arrastaram um barco por aqui.'],['jan','Não. O barco veio andando.']])}
 *chega(){const h=this.h,m=this.mapa;this.guia={D:1};yield()=>h.x>m.chefeX-215;this.guia={};yield .5;yield this.fala([['jan','A andorinha no casco. É o barco dela!','andorinha'],['jan','Mãe? Tu tá aí?','susto']]);
  this.som('quebra',.5);this.barco.acorda=this.t;this.tremor=6;yield .7;this.tremor=8;this.som('urro',1);yield 1;yield this.fala([['jan','Sai de dentro. Esse barco tem dona!','grito']]);this.viu.chefe=1;this.guarda();m.E[3].x=h.x}
 // chega na distância de conversa antes de falar, para um não cobrir o outro
 *aborda(a,g,max=1){const h=this.h,l=g.fixo?1:h.x>g.x+8?1:-1,al=g.fixo?a.x:g.x+l*46,t=this.t;if(Math.abs(al-h.x)>5){const d=Math.sign(al-h.x);this.guia={[d>0?'D':'A']:1};yield()=>(al-h.x)*d<4||this.t-t>max;this.guia={};yield .12}h.lado=Math.sign(g.x-h.x)||h.lado;if(!g.fixo)g.lado=h.x>g.x?-1:1;a.f()}
 *final(){const h=this.h,m=this.mapa,k=this.casca;yield 1.8;const d=k.lado;h.lado=k.x>h.x?1:-1;yield this.fala([['jan','Dorme aí, bicho. Agora deixa eu ver.']]);
  // corta para o lado do casco: ela olha para dentro do barco, o bicho dorme atrás
  this.troca={t:this.t,f:()=>{const a=m.R[3].x0+(d>0?330:200),b=MUNDO-(d>0?200:330);k.x=lim(k.x,a,b);h.x=k.x-d*158;h.lado=d;h.vx=0;this.gente=[k];this.vis=null}};yield 1.1;
  yield this.fala([['jan','Vazio. Sem bilhete. Sem ninguém.','triste'],['jan','Tem uma coisa enrolada na lona...','espada']]);this.ensina();yield 3;
  const b=this.beto(h.x-d*230,d);b.al=h.x-d*62;yield()=>b.al===null;b.lado=d;h.lado=-d;
  yield this.fala([['beto','É a espada dela?'],['jan','É. E olha a corda da âncora. Não arrebentou.','corda'],['jan','Foi cortada. De faca.','foco'],['beto','Quem corta a corda de um barco com gente dentro?','susto'],['jan','É isso que eu vou perguntar.','foco']]);
  this.passoH=4;this.guarda();h.vai('vence');yield 1.2;this.fimF=this.t;yield .9;this.mostraFim?.();yield()=>0}
 venceu(e){this.salvo=this.h.x;if(e.mi)this.pegaPote();this.dica=null;if(e.id==='praia')this.cena=this.posPraia();if(e.id==='m2'){this.salvo=this.mapa.R[3].x0-60;this.cena=this.posM2()}if(e.id==='chefe')this.cena=this.final();this.guarda()}
 // ---------- o que dá para fazer aqui: falar, entrar, sair
 pontos(){const S=this.passoH,F=(...l)=>()=>this.fala(l),m=this.mapa;
  if(this.dentro)return[{x:52,t:'Sair',f:()=>this.vaiPara(0)},{x:400,t:'Falar',y:-104,q:'quiteria',f:()=>this.quiteria()},{x:188,t:'Falar',y:-74,q:'velho',f:F(['velho','Ela rouba.'],['tranca','Ele perde. Roubar dá trabalho.'],['velho','Viu? Confessou.'])},{x:262,t:'Falar',y:-100,q:'dorme',f:F(['dorme','Zzz... terra à vista... zzz...'],['dorme','...não. Era a mesa.'])},{x:330,t:'Falar',y:-78,q:'ruivo',f:F(['ruivo','Eu não bebo. Eu esvazio caneca.'],['ruivo','É um trabalho. Alguém tem que fazer.'])}];
  if(S<0)return this.pontosC();if(S===0)return[];
  const g=n=>m.P.gente.find(p=>p.n===n),L=[{x:m.porta,t:'Entrar',y:-92,f:()=>this.vaiPara('bar')}];
  if(S>0)L.push({x:g('nonato').x,q:'nonato',t:'Falar',y:-104,f:S>1?F(['nonato',S>2?'As luvas do finado? Então a Quitéria confia em ti.':'O bar é a casa de dois andares, com o peixe na placa.']):()=>this.fala([['jan','Seu Nonato, o mar respondeu. Olha esta tábua.'],['nonato','A andorinha da tua mãe. Dez anos depois.'],['jan','Ela voltou?','triste'],['nonato','O barco, talvez. Ela, só tu para descobrir.'],['nonato','A Quitéria viu uma vela no mangue. Bar do Peixe Torto, casa de dois andares.']],()=>{this.passoH=Math.max(this.passoH,2);this.guarda()})},
   {x:g('dalva').x,q:'dalva',t:'Falar',y:-92,f:S>2?F(['dalva','Vai para a mata? Se achar meu balde, traz.'],['dalva','Se achar quem levou, traz também.']):F(['dalva','Peixe fresco! Este não morde.'],['dalva','Este mordeu ontem. Já conversamos.'])},
   {x:g('beto').x,q:'beto',t:'Falar',y:-70,f:S>2?F(['beto','Quando eu crescer vou ter um barco. Com canhão.'],['beto','E um cachorro. O cachorro atira o canhão.']):F(['beto',S>1?'O bar é aquele alto! Eu não posso entrar. Ainda.':'O Seu Nonato é o de chapéu de palha!'])});return L}
 quiteria(){if(this.passoH>=3)return this.fala([['quiteria','Volta inteira. A primeira caneca de caju é por conta da casa.']]);
  this.fala([['quiteria','Entra, Jandira. A casa é torta, mas o chão é firme.'],['jan','Tu viu a Andorinha? O barco da minha mãe?'],['quiteria','Faz um mês. Entrou no mangue de noite, sem ninguém no leme.'],['quiteria','Desde então, barril cria perna e freguês meu não volta da mata.'],['jan','Eu vou lá.','foco'],['quiteria','De mão nua? Vai quebrar os dedos.'],['quiteria','Toma. Eram do meu finado, que brigava até com onda.']],()=>{this.passoH=3;if(this.licao<2)this.ensina();this.salvo=this.mapaFora?.x||this.salvo;this.guarda()})}
 vaiPara(l){this.som('batida',.35);this.troca={t:this.t,f:()=>{const h=this.h;if(l){this.mapaFora={m:this.mapa,x:h.x};this.dentro=l;this.mapa=mapaBar();h.x=74;h.lado=1}else{this.mapa=this.mapaFora.m;h.x=this.mapaFora.x;this.dentro=0;h.lado=1}MUNDO=this.mapa.larg;this.lugar=this.regiao(h.x);h.vx=0;this.vis=null;BORDA[0]=l?44:10;BORDA[1]=l?412:MUNDO-10}}}
 heroi(h,o,dt){if(this.conv||this.cena||this.troca)o=this.conv||this.troca?{}:this.guia;super.heroi(h,o,dt)}
 bate(q,g,so){return super.bate(q,q===this.h&&this.idade<1?{...g,alc:g.alc*mix(.74,1,this.idade)}:q===this.h&&this.casca?{...g,alc:g.alc+38}:g,so)}
 passo(){this.fotoIdade();const o=this.teclas||{},an=this.tecA||{},novo=(this.conv?['J','E','P','K']:['J','E']).find(k=>o[k]&&!an[k]);this.tecA=o;const h=this.h;
  if(this.conv){if(novo)this.avanca();else if(filme&&(this.t-this.conv.t)*42>this.conv.l[this.conv.i][1].length+42*1.15)this.avanca()}
  else if(novo&&this.acao&&this.paz&&!this.cena&&!this.troca){const a=this.acao,g=a.q&&this.mapa.P.gente.find(p=>p.n===a.q);this.teclas={};if(g)this.cena=this.aborda(a,g);else a.f()}
  if(this.indo&&this.t>this.indoT&&(o.A||o.D||o.P||!this.paz)){this.indo=this.cena=null;this.espera=0;this.guia={}}
  if(this.conv||this.troca)this.teclas={};super.passo();this.rodaCena();this.andaPote();if(this.passoH<4)this.tempo+=DT;
  if(this.troca){const c=this.troca;if(!c.ok&&this.t-c.t>.35){c.ok=1;c.f()}if(this.t-c.t>.75)this.troca=null}
  for(const p of this.mapa.P.gente)if(p.al!=null){const d=p.al-p.x;p.lado=-Math.sign(d)||1;p.corre=1;p.anda=0;if(Math.abs(d)<4){p.x=p.al;p.al=null;p.corre=0}else p.x+=Math.sign(d)*190*DT}
  this.passeia();this.acao=null;if(this.paz&&!this.conv&&!this.cena&&!this.troca&&h.y===0){let k=36;for(const p of this.pontos()){const d=Math.abs(p.x-h.x);if(d<k){k=d;this.acao=p}}}
  // a mata só abre depois de falar no bar; a clareira começa a cena do chefe
  if(!this.dentro&&this.paz&&!this.luta){const lim_=this.passoH<0?this.limC():this.passoH<3?this.mapa.portao-34:MUNDO-90;BORDA[1]=lim_;if(this.passoH<0){if(this.avisoC()&&h.x>lim_-14&&!h.esc&&this.t-this.avisoT>6&&!this.conv&&!this.cena){this.avisoT=this.t;this.fala([['jan',this.avisoC()]])}}else if(this.passoH<3&&h.x>lim_-10&&this.t-this.avisoT>6&&!this.conv&&!this.cena){this.avisoT=this.t;this.fala([['jan',this.passoH<2?'Ainda não. O Seu Nonato conhece barcos.':'Ainda não. A Quitéria viu o barco.']])}
   if(this.passoH===3&&this.barco&&h.x>this.mapa.R[3].x0+120&&!this.cena&&!this.conv){const e=this.mapa.E[3];if(e.x>1e5){if(this.viu.chefe)e.x=h.x;else this.cena=this.chega()}}}
  this.tela()}
 // ---------- Casca-Velha: três golpes, todos avisados antes
 chamaCasca(){const m=this.marujo(this.mapa.chefeX,'sabre',0);Object.assign(m,{casca:1,bicho:1,vida:46,max:46,lado:-1,pausa:1,toma:0,n:0,esc:1});this.casca=m;this.barco=null;BORDA[0]=this.mapa.R[3].x0+60;BORDA[1]=MUNDO-60;this.nomeC=this.t;this.som('urro',1);this.tremor=8}
 mandaMarujo(m,dt){if(m.mi)return this.mandaMiudo(m,dt);if(!m.casca)return super.mandaMarujo(m,dt);const h=this.h,E=m.est,d=h.x-m.x,D=Math.abs(d),br=m.vida<m.max/2?1.22:1,vai=(e,p)=>{m.vai(e);if(p!=null)m.pausa=p},da=(dano,emp)=>this.apanha({lado:Math.sign(d)||m.lado,x:m.x,vai:e=>{if(e==='tonto'||e==='dor'){m.vai('tonto');m.vx=0}},vx:0,vida:9},{dano,emp,para:.08});m.t+=dt*(this.prumo>0?.5:1);
  // levantado por uma habilidade em qualquer estado, ele cai de volta no chão (antes só caía no pulo)
  if(m.y<0&&E!=='pula'&&E!=='fim'){m.vy=(m.vy||0)+1100*dt;m.y+=m.vy*dt;if(m.y>=0){m.y=0;m.vy=0;m.baque=this.t;this.tremor=Math.max(this.tremor,6);this.poeira(m.x,12,1.4);this.som('batida',.5)}}
  if(E==='fim'){m.vx=0;m.anima(dt);return}
  if(m.vida<=0){vai('fim');m.y=0;return}
  if(!m.berrou&&m.vida<m.max/2&&['parado','corre'].includes(E)){m.berrou=1;vai('berra')}
  else if(E==='parado'||E==='corre'||E==='sabre'){m.pausa-=dt*br;if(D>30&&d*m.lado<0&&this.t-(m.viT??-9)>1.2){m.viT=this.t;m.de=m.lado;vai('vira',Math.max(m.pausa,.2));m.vx=0;m.anima(dt);return}const perto=D<98;if(!perto){m.vx=m.lado*78*br;if(E!=='corre')m.vai('corre');m.fase+=Math.abs(m.vx)*dt/90}else{m.vx=0;if(E!=='parado')m.vai('parado')}
   if(m.pausa<0&&h.vida>0&&!['voa','caido'].includes(h.est)){const l=['garra','garra','investe','garra','pula'],g=l[m.n%5];if(g!=='garra'||perto||m.pausa<-1.1){m.n++;vai(g==='garra'&&!perto?'investe':g,1.05)}}}
  else if(E==='garra'){m.vx=m.t>.62&&m.t<.76?m.lado*160:0;if(m.t>.62&&m.uma('z'))this.som('pesado');if(m.t>.7&&m.t<.86&&d*m.lado>-12&&D<108&&h.y>-52&&m.uma('g'))da(2,190);if(m.t>.72&&m.uma('c')){this.tremor=5;this.som('batida',.5);this.poeira(m.x+m.lado*72,10,1.4);this.efeito('trinca',m.x+m.lado*72,0,{d:1.4})}if(m.t>1.25)vai('parado')}
  else if(E==='investe'){if(m.t<.8)m.vx=-m.lado*16;else{m.vx=m.lado*345*br;m.fase+=dt*5;if(m.uma('z'))this.som('jato',.9);if(this.n%5===0)this.poeira(m.x-m.lado*40,4,1.2);if(D<56&&h.y>-32&&m.uma('g'))da(2,240);const b=m.lado>0?BORDA[1]-44:BORDA[0]+44;if((m.x-b)*m.lado>=0){m.x=b;this.tremor=10;this.som('quebra',.7);this.poeira(m.x+m.lado*50,14,1.8);vai('tonto',.6);this.diz('Bateu sozinho. Aproveita!')}else if(m.t>1.75)vai('parado',.9)}}
  else if(E==='pula'){if(m.t>.6&&m.uma('p')){m.vy=-560;m.y=-1;m.vx=lim(d,-230,230)/1.02;this.som('esquiva');this.poeira(m.x,14,1.6)}if(m.y<0){m.vy+=1100*dt;m.y+=m.vy*dt;if(m.y>=0){m.y=0;m.vy=0;m.vx=0;m.baque=this.t;this.tremor=11;this.som('batida');this.som('quebra',.4);this.efeito('trinca',m.x,0,{d:2.4});this.poeira(m.x-34,16,1.8);this.poeira(m.x+34,16,1.8);if(Math.abs(h.x-m.x)<92&&h.y>-14)da(2,230);vai('assenta')}}}
  else if(E==='vira'){m.vx=0;if(m.uma('p1'))this.som('passao',.5);if(m.t>=VIRA/2&&m.uma('l')){m.lado=-m.de;this.som('passao',.7);this.poeira(m.x-30,7,1.1);this.poeira(m.x+30,7,1.1);this.tremor=Math.max(this.tremor,2)}if(m.t>VIRA)vai('parado')}
  else if(E==='assenta'){if(m.t>.85)vai('parado')}
  else if(E==='berra'){if(m.uma('u')){this.som('urro');this.tremor=9;this.diz('Chamou ajuda!')}if(m.t>.7&&m.uma('c')){const s=-(Math.sign(d)||1)*-1;for(const i of[0,1])this.bicho(lim(h.x+s*(105+i*75),BORDA[0]+20,BORDA[1]-20),0,i)};if(m.t>1.2)vai('parado',2)}
  else if(m.t>(E==='tonto'?1.9:.42))vai('parado',E==='tonto'?.5:.35);if(E==='tonto'||E==='dor')m.vx*=Math.exp(-dt*8);
  m.x=lim(m.x+m.vx*dt,BORDA[0]+40,BORDA[1]-40);m.anima(dt)}
 separa(){const mi=this.gente.filter(m=>m.mi);if(mi.length){const h=this.h,g=this.gente;this.gente=g.filter(m=>!m.mi);super.separa();this.gente=g;for(const m of mi)if(['parado','corre','prepara','tonto','dor'].includes(m.est)&&m.y>-20&&h.y>-10){const d=m.x-h.x,f=22-Math.abs(d);if(f>0)m.x+=(Math.sign(d)||h.lado)*f*.6}return}
  const c=this.casca;if(!c||!this.gente.includes(c))return super.separa();const x=c.x,solto=c.est==='fim'||c.y<-2||c.est==='investe'&&c.t>.8;if(solto)this.gente=this.gente.filter(m=>m!==c);super.separa();if(solto)this.gente.unshift(c);else{const d=c.x-x;c.x=x;this.h.x-=d;const h=this.h,e=h.x-c.x,f=76-Math.abs(e);if(f>0&&e*c.lado>0&&h.y>-10&&!['voa','caido','esquiva'].includes(h.est))h.x+=Math.sign(e)*f*.5}}
 fere(m,o){if(m.mi)return this.fereMiudo(m,o);if(!m.casca)return super.fere(m,o);const t=m.est==='tonto',dano=o.dano*(t?1.5:1);m.vida-=dano;m.clarao=.05;m.amassa=.12;m.toma+=dano;this.som(o.f>1.2?'batida':'bate',.9);this.golpes=this.t-this.golpeT<1.6?this.golpes+1:1;this.golpeT=this.t;this.faisca(o.x,o.y,o.emp>0?0:Math.PI,10,1);this.efeito('estrela',o.x,o.y,{d:.13,f:o.f});this.tremor=Math.max(this.tremor,3*o.f);
  if(m.vida<=0){m.vai('fim');m.y=0;m.fimT=this.t;this.quadroT=this.t;this.foco={x:m.x,y:-50,t:this.t};this.parada=.22;this.lento=.18;this.tremor=12;this.som('quebra');this.diz('Casca-Velha caiu');for(const q of this.gente)if(q!==m&&q.vida>0)q.apaga=this.t+.1}
  else if(m.toma>=13&&['parado','corre','garra','assenta','vira'].includes(m.est)&&!(m.est==='garra'&&m.t>.55)){m.toma=0;m.vai('dor')}}
 mira(al){super.mira(al);const c=this.casca;if(this.dentro){al.H=185;al.x=this.h.x+this.h.lado*20}else if(c&&!this.paz){al.H=lim(Math.abs(c.x-this.h.x)*.5+175-c.y*.35,205,268);al.x=(this.h.x+c.x)/2}else if(this.cena&&this.barco&&this.h.x>this.mapa.R[3].x0){al.H=232;al.x=this.h.x+110}if(this.passoH===3&&this.cena&&c&&c.vida<=0){al.H=225;al.x=this.h.x+c.lado*62}if((this.conv||this.cena)&&!this.dentro&&this.h.x<this.mapa.R[3].x0)al.H=Math.min(al.H,215);if(this.idade<1&&!this.dentro){al.H=Math.min(al.H,this.treino?mix(165,205,this.idade):178);if(this.treino)al.x=TREINO-30}if(this.conv&&!this.quadro)al.F=.69}
 pecaChefe(x,im,X,Y,jx,jy,r,e){x.save();x.translate(X,Y);x.rotate(r);x.scale(e,e);x.drawImage(im,-im.width*jx,-im.height*jy);x.restore()}
 // virada: de lado, três quartos, quase de frente, frente, e o mesmo do outro lado. VISTA traz o recorte, o tamanho e
 // quanto cada desenho anda para a cara seguir uma linha só. Um pulinho por troca; nunca espreme nem mistura dois desenhos
 desenhaVira(x,q,J){const A=ARTE.fase,I=J===A.chefe.p?A.vira.p:J===A.chefe.b?A.vira.b:A.vira.n,u=lim((q.t/VIRA-.12)/.76,0,.999),n=u*6|0,[sx,sy,w,h,k,d]=VISTA[[0,1,2,2,1,0][n]],l=n<3?q.de:-q.de,b=S_((u*3%1)*Math.PI),am=(q.amassa||0)*.15;
  x.save();x.translate(q.x+l*d,CHAO+4-b*5);x.rotate(S_(u*Math.PI*2)*-.02*q.de);x.scale(l*k*(1+(.5-b)*.03+am),k*(1-(.5-b)*.03-am));x.drawImage(I,sx,sy,w,h,-w/2,-h,w,h);x.restore()}
 desenhaCasca(x,q,J){if(q.est==='vira'&&q.t>VIRA*.12&&q.t<VIRA*.88)return this.desenhaVira(x,q,J);const A=ARTE.fase.chefe,I=J||A.n,E=q.est,t=q.t,T=this.t,dt=lim(T-(q.bt??T),0,.05);q.bt=T;
  let a={r:S_(T*1.6)*.015,g:.12+S_(T*1.6)*.06,y:S_(T*3.2)*1.2,d:0,n:0},v=16;
  if(E==='dormindo'){a={r:-.06+S_(T*1.1)*.012,g:.3,y:34,d:0,n:3};v=90}else if(E==='corre'){a.r=S_(q.fase*12.6)*.025;a.y=-3-Math.abs(S_(q.fase*12.6))*4;a.n=1}
  else if(E==='garra'){if(t<.62){const k=JEITO.r(lim(t/.4,0,1));a.g=-1.25*k+(t>.4?S_(T*60)*.02:0);a.r=-.12*k;a.d=-14*k}else if(t<.95){a.g=.34;a.r=.08;a.d=34;v=70}}
  else if(E==='investe'){if(t<.8){a.r=.13;a.g=.75;a.d=-10+S_(T*70)*1.4;a.y=8}else{a.r=.09;a.g=.05;a.d=16;a.n=1;v=40}}
  else if(E==='pula'){if(t<.6){a.y=26;a.r=.02;a.g=.7}else{a.n=2;a.g=-.9;a.r=-.1;v=30}}
  else if(E==='vira'){a.y=t<VIRA/2?20:9;a.g=t<VIRA/2?.2:-.25;a.r=t<VIRA/2?-.05:.03;v=45}else if(E==='assenta'){a.y=22;a.g=.8;a.r=.03}else if(E==='berra'){a.r=-.2;a.g=-1.1+S_(T*40)*.05;a.y=-8}
  else if(E==='tonto'){a.r=S_(t*7)*.07;a.g=.14;a.y=10}else if(E==='dor'){a.r=-.12;a.g=-.4;a.d=-12;v=50}else if(E==='fim'){a={r:-.12,g:.36,y:40,d:0,n:3};v=8}
  const s=q.bs||(q.bs={...a});for(const k of['r','g','y','d'])s[k]+=(a[k]-s[k])*(1-Math.exp(-dt*v));
  const k=.158,b=T-(q.baque??-9),sq=b<.4?S_(b*17)*Math.exp(-b*8)*.22:(q.amassa||0)*.15;x.save();x.translate(q.x+s.d*q.lado,CHAO+(q.y||0));x.scale((E==='vira'&&t<VIRA/2?q.de:q.lado)*k*(1+sq*.5),k*(1-sq));
  const perna=(im,X,i,fr)=>{const f=q.fase*6.28*1.6+i*2.1+(fr?0:3.1);let r=(1-i)*-.12+.05,y=0;if(a.n===1){r+=S_(f)*.26;y=-Math.max(0,Math.cos(f))*34}else if(a.n===2)r+=-.5+S_(T*20+i*2)*.25;else if(a.n===3)r-=.75;else r+=S_(T*1.6+i)*.015;r-=s.y*.006;this.pecaChefe(x,im,X,-268+s.y*2.2+y,.09,.27,r,.8)};
  for(let i=0;i<3;i++)perna(J?I.P:A.longe,-330+i*150,i,0);x.save();x.translate(-60,-120+s.y*2.4);x.rotate(s.r);x.translate(60,120);x.drawImage(I.C,-820,-130-I.C.height);if(!J&&a.n===3)for(const X of[949,1077]){const u=X-820,v=310-130-I.C.height;x.fillStyle='#d8392f';x.strokeStyle='#1a0f0d';x.lineWidth=9;x.beginPath();x.ellipse(u,v,48,46,0,0,7);x.fill();x.beginPath();x.moveTo(u-40,v+8);x.quadraticCurveTo(u,v+36,u+42,v+6);x.stroke()}x.restore();for(let i=0;i<3;i++)perna(I.P,-420+i*165,i,1);
  x.save();x.translate(-60,-120+s.y*2.4);x.rotate(s.r);x.translate(60,120);this.pecaChefe(x,I.G,70,-255,.075,.74,s.g,.92);x.restore();x.restore()}
 figura(x,q,cor){if(q.mi)return this.desenhaMiudo(x,q,cor);if(!q.casca)return super.figura(x,q,cor);const A=ARTE.fase.chefe;if(q.est==='pula'&&q.y<-4&&cor!=='p'){x.strokeStyle='#c8322c';x.lineWidth=2.2;x.setLineDash([7,5]);x.beginPath();x.ellipse(q.x,CHAO+1,88,9,0,0,7);x.stroke();x.setLineDash([])}this.desenhaCasca(x,q,cor==='p'?A.p:0);if(cor!=='p'&&q.clarao>0){x.globalAlpha=.38;this.desenhaCasca(x,q,A.b);x.globalAlpha=1}
  // uma luz atrás dela e um estouro grande no contato: na frente do bicho vermelho dá para ler quem bate
  if(cor!=='p'&&q.vida>0){const h=this.h,D=Math.abs(h.x-q.x);if(D<130){const Y=CHAO+h.y-46,g=x.createRadialGradient(h.x,Y,6,h.x,Y,44);g.addColorStop(0,'rgba(255,248,230,.26)');g.addColorStop(.6,'rgba(255,248,230,.09)');g.addColorStop(1,'rgba(255,248,230,0)');x.fillStyle=g;x.fillRect(h.x-60,Y-60,120,120)}
   if(q.clarao>0&&GOLPES[h.est])this.estouro(x,h.x+h.lado*46,CHAO+h.y-54,30,(this.t*20)|0,.3)}
  if(q.est==='tonto')for(let i=0;i<3;i++){const a=this.t*4+i*2.1,X=q.x+q.lado*20+Math.cos(a)*26,Y=CHAO-118+S_(a)*6;x.font='900 13px Painel,system-ui';x.lineWidth=3;x.strokeStyle=TINTAM;x.fillStyle='#ffd35c';x.strokeText('✦',X,Y);x.fillText('✦',X,Y)}}
 // ---------- bonecos
 moradores(x,a,b){for(const p of this.mapa.P.gente)if(!p.some&&!p.atras&&p.x>a-80&&p.x<b+80)this.boneco(x,p)}
 cenario(x,X0,Y0,e,W,H){if(!this.dentro){super.cenario(x,X0,Y0,e,W,H);this.cenaMenina(x);if(this.barco){const q=this.dorm||(this.dorm={est:'dormindo',lado:-1,fase:0,t:0,amassa:0});q.x=this.barco.x;const ac=this.barco.acorda;q.est=ac?(this.t-ac>.8?'berra':'parado'):'dormindo';q.t=ac?this.t-ac:0;if(q.x>X0-150&&q.x<X0+W/e+150){x.fillStyle='rgba(40,18,10,.3)';x.beginPath();x.ellipse(q.x+10,CHAO+1,80,6,0,0,7);x.fill();this.desenhaCasca(x,q)}}return}
  const f=ARTE.fase.bar,w=480,h=w*f.height/f.width,y=CHAO-h*.785;x.fillStyle='#2a1a10';x.fillRect(X0-9,Y0-9,W/e+18,H/e+18);x.drawImage(f,0,y,w,h);
  // Quitéria fica atrás do balcão: desenha, e o balcão volta por cima
  const q=this.mapa.P.gente.find(p=>p.atras);this.boneco(x,q,y+h*.585-q.y);const c=.722,l=.556;x.drawImage(f,f.width*c,f.height*l,f.width*(1-c),f.height*(1-l),w*c,y+h*l,w*(1-c),h*(1-l));
  // a luz das lanternas respira
  for(const[u,v]of[[.262,.38],[.5,.38],[.75,.385]]){const g=x.createRadialGradient(w*u,y+h*v,2,w*u,y+h*v,46),a=.2+S_(this.t*3+u*20)*.03+S_(this.t*11+u*9)*.015;g.addColorStop(0,`rgba(255,214,120,${a})`);g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.fillRect(w*u-46,y+h*v-46,92,92)}
  this.moradores(x,X0,X0+W/e)}
 baloes(){}
 // ---------- por cima de tudo
 quem(){const c=this.conv;return c?c.l[c.i][0]:0}
 quebraLinha(x,s,w){const o=[];let l='';for(const p of s.split(' ')){if(l&&x.measureText(l+' '+p).width>w){o.push(l);l=p}else l=l?l+' '+p:p}o.push(l);return o}
 pintaConversa(x,W,H){const c=this.conv;if(!c)return;const[n,s,ex]=c.l[c.i],voz=n==='voz',eu=n==='jan',u=lim((this.t-c.t)*42,0,s.length)|0,fs=H*.052,mg=Math.max(W*.03,H*.05),L=Math.min(W-mg*2,H*1.75),X=(W-L)/2,A=H*(voz?.2:.25),Y=H-A-H*.045,R=A*.5;x.setTransform(1,0,0,1,0,0);
  if(!voz&&ex&&!CARAS.includes(ex))this.foto(x,ex,W/2,H*.35,H*.21,this.t-c.t);
  x.fillStyle='#17110fee';x.strokeStyle='#e9c98a';x.lineWidth=H*.005;x.beginPath();x.roundRect(X,Y,L,A,H*.03);x.fill();x.stroke();const ro=voz?0:A*.92,tx=voz?X+H*.05:eu?X+ro+H*.06:X+H*.05,w=L-ro-H*(voz?.1:.12);
  if(!voz){this.rosto(x,n,eu?X+R*.98:X+L-R*.98,Y+R*.86-H*.012,R*.88,u<s.length,ex==='susto');const nm=eu?'Jandira':MORADOR[n].nome;x.font=`900 ${fs*.82}px Painel,system-ui`;x.fillStyle=eu?'#ffd35c':'#8fdcd2';x.textAlign='left';x.fillText(nm,tx,Y+fs*1.15)}
  x.font=`700 ${fs}px Painel,system-ui`;x.fillStyle='#fff8e6';const ls=this.quebraLinha(x,s,w);let k=u;ls.forEach((l,i)=>{const p=l.slice(0,Math.max(0,k));k-=l.length+1;x.fillText(p,tx,Y+(voz?fs*1.55:fs*2.4)+i*fs*1.2)});
  if(u>=s.length){const b=S_(this.t*6)*H*.006,Z=X+(voz||eu?L-H*.05:L-ro-H*.05);x.fillStyle='#ffd35c';x.beginPath();x.moveTo(Z-H*.018,Y+A-H*.05+b);x.lineTo(Z+H*.018,Y+A-H*.05+b);x.lineTo(Z,Y+A-H*.026+b);x.fill()}}
 // a prova na mão: um recorte que aparece no meio da conversa
 foto(x,n,X,Y,R,t){const k=JEITO.r(lim(t*4,0,1)),A=ARTE.fase;x.save();x.translate(X,Y);x.rotate(-.04);x.scale(k,k);x.beginPath();x.roundRect(-R*1.25,-R,R*2.5,R*2,R*.1);x.fillStyle=n==='andorinha'?'#8a6238':'#ead9ab';x.fill();x.lineWidth=R*.07;x.strokeStyle='#fff8e6';x.stroke();x.lineWidth=R*.025;x.strokeStyle=TINTAM;x.stroke();x.clip();const[a,b]=A.q.chefeC;
  if(n==='andorinha')x.drawImage(A.i,a+378,b+396,170,136,-R*1.25,-R,R*2.5,R*2);else if(n==='espada'){const I=ARTE.icones;x.drawImage(I,0,I.height/2,I.width/5,I.height/2,-R*.95,-R*.95,R*1.9,R*1.9)}
  else{for(const[q,z]of[[TINTAM,.34],['#c49a5a',.26]]){x.strokeStyle=q;x.lineWidth=R*z;x.lineCap='butt';x.beginPath();x.moveTo(-R*1.4,-R*.35);x.quadraticCurveTo(-R*.6,R*.3,R*.12,0);x.stroke()}x.strokeStyle='#8a6432';x.lineWidth=R*.04;for(let i=0;i<9;i++){const u=i/9,X=-R*1.3+u*R*1.35,Y=-R*.28+Math.sin(u*2.6)*R*.36;x.beginPath();x.moveTo(X,Y-R*.12);x.lineTo(X+R*.1,Y+R*.12);x.stroke()}x.strokeStyle='#c8322c';x.lineWidth=R*.05;x.setLineDash([R*.12,R*.08]);x.beginPath();x.moveTo(R*.3,-R*.7);x.lineTo(R*.08,R*.7);x.stroke();x.setLineDash([])}x.restore()}
 faixaDica(x,s,X,Y,H,max){let z=H*.04;x.font=`700 ${z}px Painel,system-ui`;if(max){z*=Math.min(1,max/(x.measureText(s).width+z*1.8));x.font=`700 ${z}px Painel,system-ui`}const w=x.measureText(s).width+z*1.8;x.fillStyle='#17110fd8';x.beginPath();x.roundRect(X-w/2,Y,w,z*1.95,z);x.fill();x.fillStyle='#fff8e6';x.textAlign='center';x.fillText(s,X,Y+z*1.35);x.textAlign='left'}
 letra(x,s,X,Y,z,c='#fff8e6'){x.font=`900 ${z}px Painel,system-ui`;x.textAlign='center';x.lineJoin='round';x.lineWidth=z*.2;x.strokeStyle=TINTAM;x.fillStyle=c;x.strokeText(s,X,Y);x.fillText(s,X,Y);x.textAlign='left'}
 barras(x,W,H){const h=this.h,v=this.vista,e=H/v.h;super.barras(x,W,H);this.pintaDia(x,W,H);x.setTransform(1,0,0,1,0,0);this.pintaAnos(x,W,H);
  if(this.quadro){this.pintaQuadro(x,W,H);this.pintaConversa(x,W,H);return}
  // o que dá para fazer, escrito em cima de quem ou do quê
  this.chamados(x,W,H);
  const m=this.passoH<0?this.metaC():META[this.passoH],au=this.aula&&this.t-this.aula.t<4.6,pl=this.placaL&&this.t-this.placaL.t<3.2;if(m&&this.paz&&!this.conv&&!this.cena&&!au&&!pl){const s=H*.038;x.font=`700 ${s}px Painel,system-ui`;const w=x.measureText(m).width+s*2;x.fillStyle='#17110fd8';x.beginPath();x.roundRect(W/2-w/2,H*.03,w,s*2.1,s);x.fill();x.fillStyle='#ffd35c';x.textAlign='center';x.fillText(m,W/2,H*.03+s*1.4);x.textAlign='left'}
  if(this.dica&&!this.paz)this.faixaDica(x,this.dica,document.body.classList.contains('pc')?W*.62:this.tem?.has('O')?W*.455:W*.58,H*(document.body.classList.contains('pc')||document.body.classList.contains('sem-hab')?.03:.18),H,this.tem?.has('O')?W*.4:0);
  const c=this.casca;if(c&&c.vida>0&&!this.paz){const w=H*.62,X=W/2-w/2,Y=H*.075;this.letra(x,'Casca-Velha',W/2,Y-H*.012,H*.042,'#ffb59a');x.fillStyle=TINTAM;x.beginPath();x.roundRect(X-H*.007,Y-H*.0,w+H*.014,H*.036,H*.01);x.fill();x.fillStyle='#d0483c';x.fillRect(X,Y+H*.007,w*Math.max(0,c.vida/c.max),H*.022);x.fillStyle='#fff8e6';x.fillRect(X+w/2-1,Y+H*.007,2,H*.022)}
  const t=this.titulo;if(t){const u=this.t-t.t;if(u>4)this.titulo=null;else if(u>0){x.globalAlpha=lim(u*2,0,1)*lim((4-u)*2,0,1);this.letra(x,t.a,W/2,H*.2,H*.12);this.letra(x,t.b,W/2,H*.27,H*.052,'#ffd35c');x.globalAlpha=1}}
  this.pintaConversa(x,W,H);const q=this.troca;let s=q?1-Math.abs(lim((this.t-q.t)/.7,0,1)*2-1):0;if(this.fimF)s=lim((this.t-this.fimF)/.8,0,.86);if(s>0){x.setTransform(1,0,0,1,0,0);x.globalAlpha=lim(s*1.3,0,1);x.fillStyle=TINTAM;x.fillRect(0,0,W,H);x.globalAlpha=1}}
}
// roteiro do vídeo e do teste: joga a fase inteira só apertando botão
let pilotoFase=()=>{const j=jogo,h=j.h,t=j.t,o={},p=j.pil||(j.pil={prox:0,n:0});if(j.conv||j.cena||j.troca)return o;
 if(j.paz){const S=j.passoH;if(S<0&&j.pote)return o;const toca=x=>{if(Math.abs(h.x-x)<14){if(t>p.prox){p.prox=t+.4;o.J=1}}else o[h.x<x?'D':'A']=1;return o},g=n=>j.mapa.P.gente.find(q=>q.n===n).x;if(j.dentro)return toca(S<3?400:52);if(S<0&&j.potes>2)return toca(TABUA-30);if(S===1)return toca(g('nonato'));if(S===2)return toca(j.mapa.porta);o.D=1;return o}
 const c=j.casca;if(c&&c.vida>0){const x=c.x-h.x,d=Math.abs(x),s=x>0?'D':'A',f=x>0?'A':'D';
  if(c.est==='garra'&&c.t>.5&&c.t<.75&&d<115){o.K=1;return o}if(c.est==='investe'&&c.t>.7&&d<150&&h.y===0){o.P=1;return o}if(c.est==='pula'&&c.t>.5){if(d<120)o[f]=1;if(h.fol>20&&c.vy>250&&d<100)o.K=1;return o}}
 return andarilho()};
