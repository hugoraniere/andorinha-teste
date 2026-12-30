// Partida inteira: fase 1 (praia ao chefe) -> fase 2 (ataque à vila) -> vila livre, com noites de ataque que pagam conchas, forças que abrem e a fruta à venda.
// Guardado na ficha: camp 1 = fase 2, 2 = vila livre; noites = quantas venceu; fruta, achada e maestria.
const FRUTA_PRECO=20,pagaNoite=n=>Math.min(30,8+n*3),ONDAS_N=n=>{const[a,b,c]=n%2?['recruta','arpoador','candeia']:['faca','gancho','marreta'],z=n%2?'fuzileiro':'garrucha',L=[[a,a],[a,b]];if(n)L[1]=[a,z];if(n>1)L.push([c,z]);if(n>3)L.push([a,b,z]);if(n>5)L.push(['marreta','candeia']);return L};
{const P=Fase.prototype,V={};for(const n of['zerar','treinar','sairTreino','recomeca','aplica','ganha','sabeTec','montaArena','pontos','passo','provar','atacar','comer','guardaFr','cenario','semHistoria'])V[n]=P[n];
Object.assign(P,{
 semHistoria(f){for(const k of['camp','noites','fruta','achada','frutaPaga','maestria','sabeFr','velhoN'])delete f[k];return V.semHistoria.call(this,f)},
 // ---------- entrar, sair, continuar
 entraCamp(){const F=this.fi;this.arena=1;this.semente??=le().semente||7;this.historia=1;this.livre=F.camp===2?1:0;this.ataque=this.livre?0:1;this.etapa=0;this.marco=0;this.comTudo=this.surpresa=this.armaT=0;this.cena=this.conv=null;this.fruta=F.fruta||null;this.provando=this.fruta?1:0;this.maestria=F.maestria||(F.maestria={});if(this.fruta)EFX.carrega();this.entrando=1;this.treinar()},
 fora(){this.historia=this.livre=0;this.maestria={}},
 treinar(){if(!this.entrando)this.fora();this.entrando=0;V.treinar.call(this)},
 provar(id){this.fora();V.provar.call(this,id)},atacar(){this.fora();V.atacar.call(this)},
 sairTreino(){if(this.fi?.camp){this.guarda();return this.entraCamp()}V.sairTreino.call(this)},
 recomeca(f){this.fora();this.ataque=0;this.fruta=null;V.recomeca.call(this,f)},
 zerar(){if(this.passoH===undefined&&!this.arena&&!Q.has('passo')&&!Q.has('licao')&&!filme){const g=le();if(g.fi?.camp||g.passoH>=4){this.fi??=fichaNova(g.fi);this.fi.camp||=1;Object.assign(this,{passoH:4,viu:{},potes:0,tombos:0,tempo:0});V.zerar.call(this);return this.entraCamp()}}if(this.livre)this.ataque=0;V.zerar.call(this)},
 // ---------- na partida vale o que ela aprendeu de verdade; cada noite vencida abre mais
 aplica(n){V.aplica.call(this,this.historia?Math.min(12,5+(this.fi.noites||0)*2):n)},
 ganha(c,n){const a=this.arena;if(this.historia)this.arena=0;V.ganha.call(this,c,n);this.arena=a},
 sabeTec(k){return this.historia?this.nivel('mao')>=TEC[k].nv:V.sabeTec.call(this,k)},
 // ---------- vila livre
 montaArena(){V.montaArena.call(this);if(!this.historia)return;this.arenaT=0;if(!this.livre){this.titulo.b='Fase 2';return}
  const F=this.fi,h=this.h,a=this.mapa.R[1].x0;this.passoH=3;this.viu={bau:1,pista:1,dorme:1,dalva:1,dalvaF:1,nonatoF:1,velhoF:1,velhoN:F.velhoN||0};this.cena=null;h.x=a+530;h.arma='mao';h.mare=60;h.fol=100;this.povoVolta();this.frutaX=0;
  if(!F.fruta){this.achada=F.achada||(F.achada=this.sorteia());this.sabeFr=F.sabeFr||0;this.frutaX=a+800}
  this.titulo={t:this.t,a:'Vila da Maré Mansa',b:F.noites?`${F.noites} ${F.noites>1?'noites vencidas':'noite vencida'}`:'Livre, mas de olho no mar'};this.dica='Na fogueira tu chama a noite. Conchas compram na Dalva.';this.dicaC=this.t+7},
 povoVolta(){for(const p of this.mapa.P.gente){p.some=0;p.susto=0;p.al=null}const b=this.mapa.P.gente.find(p=>p.n==='beto');if(b)b.x=this.mapa.R[1].x0+190},
 fogueira(){return this.mapa.R[1].x0+600},
 pontos(){if(!this.livre)return V.pontos.call(this);if(this.ataque||this.cena)return[];this.arena=0;const L=V.pontos.call(this),F=this.fi;this.arena=1;if(this.dentro)return L;const n=F.noites||0;
  if(F.frutaPaga&&!F.fruta&&!this.sabeFr){const a=L.find(a=>a.q==='nonato');if(a){a.t='Mostrar';a.f=()=>{this.cena=this.mostra()}}}
  L.push({x:this.fogueira(),y:-70,t:`Noite ${n+1}`,f:()=>{this.cena=this.noite()}});
  if(this.frutaX)L.push({x:this.frutaX,y:-62,t:F.frutaPaga?'Fruta':`Fruta: ${FRUTA_PRECO} conchas`,f:()=>{if(!F.frutaPaga){if((F.conchas||0)<FRUTA_PRECO){this.fala([['jan',`Vinte conchas por uma fruta torta? Tenho ${F.conchas||0}.`],['jan','Uma noite de vigia paga bem. Ou a Dalva compra casca.']]);return}F.conchas-=FRUTA_PRECO;F.frutaPaga=1;this.som('moeda',.8);this.guarda()}this.painel(TELAS.achada)}});return L},
 *mostra(){yield*this.reconhece();this.fi.sabeFr=1;this.guarda()},
 guardaFr(){if(this.livre)return this.diz('Fica na caixa até tu decidir');V.guardaFr.call(this)},
 *comer(){this.frutaX=0;yield*V.comer.call(this)},
 *noite(){const F=this.fi,n=F.noites||0,h=this.h,g=n%2;this.troca={t:this.t,f:()=>{this.ataque=1;this.etapa=g;this.chegaF=g?this.t:0}};this.som('concha',.7);yield 1.2;yield this.fala([g?['recruta','Procurada! Em nome do Farol!','grito']:['faca','A do cartaz está aqui! Vale um baú!','grito'],['jan',['Beto, bar. Já.','De novo a farda.','Perdeu o caminho de casa?','Trouxeram o cabo desta vez.'][n%4],'foco']]);
  this.povo();yield .8;yield this.leva('n'+n,ONDAS_N(n));yield 1;const q=pagaNoite(n);F.conchas=(F.conchas||0)+q;F.noites=n+1;this.troca={t:this.t,f:()=>{this.ataque=0;this.chegaF=0;this.mapa.E=[];this.povoVolta();h.vida=h.max;h.fol=100}};yield 1;
  const de=5+n*2,l=LICOES.slice(de,de+2).find(l=>typeof l!=='string');this.aplica(0);this.avisa(`${q} conchas`,'A vila paga quem fica de pé.','itens',14,`Noite ${n+1} vencida`);if(l){this.aula={c:{n:l[1],s:'',f:l[2],i:ICONE[l[3]]},t:this.t};this.som('visao',.7)}this.guarda()},
 passo(){V.passo.call(this);if(!this.livre)return;const F=this.fi;F.velhoN=this.viu.velhoN||0;if(this.arenaT){this.arenaT=0;if(this.fruta&&!F.fruta){F.fruta=this.fruta;delete F.achada;this.povoVolta();this.guarda()}}},
 cenario(x,X0,Y0,e,W,H){V.cenario.call(this,x,X0,Y0,e,W,H);if(!this.livre||this.dentro)return;EFX.carrega();const X=this.fogueira(),Y=CHAO-4;x.lineCap='round';for(const[a,b]of[[-13,7],[13,-7]])for(const[w,c]of[[8,TINTAM],[4.6,'#8a5a33']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(X+a,Y);x.lineTo(X+b,Y-7);x.stroke()}EFX.fogo(x,X,Y-3,30,this.t);EFX.luz(x,X,Y-16,this.ataque?120:60,'255,150,60',.4)}
});}
