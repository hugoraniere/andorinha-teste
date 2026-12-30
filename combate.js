// Combate do RPG no traço em código: tudo se emenda, tudo custa. Só vale em ?estilo=K.
// Fôlego: corpo e poderes gastam (esquiva, defesa, golpe pesado, Braço preto, Visão e Rei); volta sozinho.
// Energia (h.mare): enche acertando e fica guardada para as habilidades da fruta, que ainda não existem.
const CUSTO={esquiva:18,defende:24,pesado:9,leve:4,cobreLiga:12,cobreSeg:9,cobreDefende:9,prumo:40,calmaria:70};
// ate = janela do acerto · solta = de onde já emenda · dh = altura do acerto acima do chão da personagem · al = meia altura
const GOLPES={
 s1:{ate:[.055,.13],solta:.13,dur:.27,alc:60,dano:1,emp:45,dh:48,al:34,para:.035,anda:150,som:'corte',c:'leve',seg:'s2'},
 s2:{ate:[.07,.15],solta:.15,dur:.32,alc:62,dano:1,emp:60,dh:50,al:34,para:.045,anda:170,som:'corte',c:'leve',seg:'s3'},
 s3:{ate:[.11,.2],solta:.26,dur:.46,alc:66,dano:2,emp:215,sobe:205,dh:55,al:40,para:.09,anda:150,som:'pesado',c:'pesado',chute:1,forte:1},
 c1:{ate:[.09,.17],solta:.18,dur:.36,alc:68,dano:2,emp:110,dh:40,al:34,para:.055,anda:150,som:'corte',c:'leve',chute:1,seg:'s3'},
 cotov:{ate:[.08,.16],solta:.16,dur:.32,alc:60,dano:1,emp:60,dh:55,al:34,para:.055,anda:210,som:'bate',c:'leve'},
 gancho:{ate:[.12,.22],solta:.22,dur:.44,alc:66,dano:2,emp:18,sobe:350,dh:62,al:56,para:.085,anda:170,som:'pesado',c:'pesado',forte:1},
 punhos:{ate:[.16,.26],solta:.3,dur:.52,alc:74,dano:3,emp:330,sobe:120,dh:48,al:40,para:.11,anda:300,som:'pesado',c:'pesado',forte:1},
 joelhada:{ate:[.1,.2],solta:.19,dur:.38,alc:66,dano:2,emp:70,dh:44,al:38,para:.06,anda:260,som:'bate',c:'leve',chute:1},
 alto:{ate:[.11,.2],solta:.2,dur:.4,alc:66,dano:2,emp:80,dh:70,al:40,para:.06,anda:150,som:'corte',c:'leve',chute:1},
 giro:{ate:[.15,.26],solta:.29,dur:.52,alc:78,dano:3,emp:300,sobe:170,dh:50,al:44,para:.1,anda:230,som:'pesado',c:'pesado',chute:1,forte:1},
 calcanhar:{ate:[.22,.31],solta:.34,dur:.54,alc:66,dano:3,emp:40,sobe:150,dh:30,al:52,para:.12,anda:170,som:'pesado',c:'pesado',chute:1,forte:1,chao:1},
 chuteCima:{ate:[.1,.22],solta:.22,dur:.46,alc:62,dano:2,emp:22,sobe:385,dh:62,al:60,para:.08,anda:190,som:'pesado',c:'pesado',chute:1,forte:1,cima:1},
 rasteira:{ate:[.1,.2],solta:.21,dur:.42,alc:62,dano:1,emp:55,sobe:135,dh:8,al:26,para:.05,anda:190,som:'corte',c:'leve',chute:1,forte:1},
 arSoco:{ar:1,ate:[.07,.18],solta:.16,dur:.32,alc:60,dano:1,emp:50,sobe:150,dh:38,al:44,para:.045,som:'corte',c:'leve'},
 arChute:{ar:1,ate:[.075,.22],solta:.2,dur:.36,alc:66,dano:2,emp:230,sobe:120,dh:34,al:44,para:.075,som:'pesado',c:'leve',chute:1},
 arCima:{ar:1,ate:[.09,.24],solta:.22,dur:.38,alc:48,dano:2,emp:20,sobe:310,dh:78,al:58,para:.07,som:'pesado',c:'leve',chute:1,cima:1},
 mergulho:{ar:1,ate:[.12,9],solta:9,dur:9,alc:40,dano:2,emp:60,sobe:0,desce:1,dh:6,al:31,para:.08,som:'pesado',c:'pesado',chute:1,forte:1,fim:'crava'},
 e1:{ate:[.08,.17],solta:.17,dur:.34,alc:82,dano:2,emp:55,dh:44,al:46,para:.05,anda:170,som:'corte',c:'leve',seg:'e2',fio:1},
 e2:{ate:[.075,.17],solta:.17,dur:.34,alc:82,dano:2,emp:65,dh:50,al:50,para:.05,anda:150,som:'corte',c:'leve',seg:'e3',fio:1},
 e3:{ate:[.105,.2],solta:.25,dur:.44,alc:102,dano:3,emp:240,sobe:150,dh:46,al:26,para:.1,anda:330,som:'pesado',c:'pesado',fio:1,forte:1},
 // direções do soco: cima levanta, diagonal pega quem vem do alto, baixo fura a guarda, descendo derruba
 socoCima:{ate:[.1,.22],solta:.22,dur:.44,alc:62,dano:2,emp:18,sobe:365,dh:64,al:58,para:.08,anda:170,som:'pesado',c:'pesado',forte:1,cima:1},
 socoDiag:{ate:[.1,.2],solta:.2,dur:.4,alc:68,dano:1.5,emp:70,sobe:210,dh:74,al:50,para:.065,anda:190,som:'bate',c:'leve',forte:1},
 socoBaixo:{ate:[.08,.17],solta:.17,dur:.36,alc:62,dano:1,emp:10,dh:22,al:28,para:.05,anda:160,som:'bate',c:'leve',forte:1},
 socoDesce:{ate:[.12,.22],solta:.24,dur:.46,alc:64,dano:2,emp:30,sobe:90,dh:28,al:50,para:.1,anda:200,som:'pesado',c:'pesado',forte:1,chao:1},
 voadora:{ate:[.09,.28],solta:.3,dur:.5,alc:78,dano:3,emp:330,sobe:170,dh:48,al:44,para:.11,anda:300,som:'pesado',c:'pesado',chute:1,forte:1},
 // segurar e soltar: soco, chute e corte têm cada um o seu
 socoC:{ate:[.08,.2],solta:.28,dur:.5,alc:78,dano:3,emp:300,sobe:120,dh:48,al:42,para:.12,anda:280,som:'pesado',c:'pesado',forte:1},
 chuteC:{ate:[.08,.2],solta:.28,dur:.5,alc:72,dano:2.5,emp:260,sobe:240,dh:54,al:44,para:.11,anda:220,som:'pesado',c:'pesado',chute:1,forte:1},
 corteC:{ate:[.08,.2],solta:.28,dur:.52,alc:90,dano:3.5,emp:120,sobe:90,dh:44,al:52,para:.12,anda:220,som:'pesado',c:'pesado',fio:1,forte:1,chao:1},
 ePes:{ate:[.09,.2],solta:.28,dur:.52,alc:92,dano:3.5,emp:220,sobe:90,dh:44,al:52,para:.11,anda:220,som:'pesado',c:'pesado',fio:1,forte:1},
 eBaixo:{ate:[.09,.19],solta:.2,dur:.42,alc:72,dano:2,emp:20,sobe:120,dh:12,al:30,para:.06,anda:190,som:'corte',c:'leve',fio:1,forte:1},
 arSocoCima:{ar:1,ate:[.08,.2],solta:.18,dur:.36,alc:50,dano:1.5,emp:15,sobe:290,dh:76,al:56,para:.06,som:'bate',c:'leve',cima:1},
 arMarreta:{ar:1,ate:[.12,9],solta:9,dur:9,alc:46,dano:2.5,emp:40,sobe:0,desce:1,dh:12,al:34,para:.09,som:'pesado',c:'pesado',forte:1,fim:'crava'},
 eArCima:{ar:1,ate:[.08,.2],solta:.19,dur:.36,alc:60,dano:2,emp:20,sobe:300,dh:74,al:60,para:.06,som:'corte',c:'leve',fio:1,cima:1},
 eCima:{ate:[.085,.2],solta:.21,dur:.42,alc:62,dano:2,emp:22,sobe:385,dh:66,al:66,para:.08,anda:190,som:'pesado',c:'pesado',fio:1,forte:1,cima:1},
 eAr:{ar:1,ate:[.075,.18],solta:.16,dur:.34,alc:76,dano:2,emp:60,sobe:160,dh:32,al:52,para:.05,som:'corte',c:'leve',fio:1},
 eMergulho:{ar:1,ate:[.12,9],solta:9,dur:9,alc:38,dano:3,emp:60,sobe:0,desce:1,dh:0,al:27,para:.09,som:'pesado',c:'pesado',fio:1,forte:1,fim:'cravaE'}};
// o acerto vale quando a pose do golpe chega, nunca antes: o tempo sai da trilha
for(const n in GOLPES){const t=TH[n].find(q=>q[2]===2)[0],g=GOLPES[n];g.ate=[t-.004,Math.max(g.ate[1],t+.07)];g.solta=Math.max(g.solta,t+.05)}
// arco da lâmina ou do pé: centro, raio, de qual ângulo a qual
const ARCO={ePes:[8,-48,68,-2.2,.95],e1:[8,-48,60,-2.1,.75],e2:[8,-46,60,1.0,-1.0],eCima:[8,-52,62,.85,-1.7],eAr:[6,-46,58,-2,.95],chuteCima:[-2,-38,50,.7,-1.35],arCima:[-2,-42,50,.7,-1.6],gancho:[6,-46,46,1.1,-1.5],alto:[-2,-44,52,.5,-1.1],giro:[-2,-46,58,1.2,-.35],calcanhar:[-2,-46,54,-1.5,.75],socoCima:[6,-46,46,1.1,-1.5],socoDiag:[8,-46,50,.7,-.9],socoDesce:[6,-44,50,-1.6,.7],voadora:[0,-42,58,.5,-.3],chuteC:[-2,-42,56,.8,-.4],corteC:[8,-48,68,-2.2,.95],eBaixo:[8,-30,60,-.9,.6],eArCima:[8,-50,58,.8,-1.7],arSocoCima:[4,-50,46,.8,-1.6]};
// Combos: J soco, E chute, _ pausa (soltar tudo um instante e bater quando o corpo brilha). Combo novo = uma linha.
// de: 0 = já sabe; os outros a caminhada ensina, na ordem de LICOES (caminho.js)
const COMBOS=[
 {n:'Um, dois',s:'JJ',g:['s1','s2'],de:0},
 {n:'Três tempos',s:'JJJ',g:['s1','s2','s3'],de:1},
 {n:'Dois punhos',s:'JJ_J',g:['s1','s2','punhos'],de:1},
 {n:'Rodada',s:'EEE',g:['c1','alto','giro'],de:2},
 {n:'Gancho de anzol',s:'JEJ',g:['s1','joelhada','gancho'],de:3},
 {n:'Calcanhar no convés',s:'E_E',g:['c1','calcanhar'],de:4},
 {n:'Maré cheia',s:'JJEE',g:['s1','s2','joelhada','giro'],de:5},
 // espada: a:'fio'. pr = abre com proficiência [caminho, nível], não com a história
 {n:'Três cortes',s:'JJJ',g:['e1','e2','e3'],de:0,a:'fio'},
 {n:'Marreta',s:'J_J',g:['s1','socoDesce'],de:99,pr:['mao',1]},
 {n:'Coice e troco',s:'EJJ',g:['c1','cotov','socoCima'],de:99,pr:['mao',1]},
 {n:'Moinho',s:'EEJ',g:['c1','alto','socoDesce'],de:99,pr:['mao',2]},
 {n:'Chuva de socos',s:'JJJJ',g:['arSoco','arSoco','arSoco','arMarreta'],de:99,pr:['mao',2],ar:1},
 {n:'Vendaval',s:'JEEJ',g:['s1','joelhada','alto','socoC'],de:99,pr:['mao',3]},
 {n:'Corta e chuta',s:'JJE',g:['e1','e2','giro'],de:99,pr:['fio',1],a:'fio'},
 {n:'Fio e fundo',s:'J_J',g:['e1','corteC'],de:99,pr:['fio',2],a:'fio'},
 {n:'Onda de aço',s:'JEJ',g:['e1','joelhada','eCima'],de:99,pr:['fio',3],a:'fio'}];
const PAUSA=[.17,.8]; // segundos parado, depois do golpe, em que o próximo toque conta como pausa
const NOMES={s1:'Soco',s2:'Cruzado',cotov:'Cotovelo',gancho:'Gancho',punhos:'Dois punhos',joelhada:'Joelhada',alto:'Chute alto',giro:'Chute rodado',calcanhar:'Calcanhar',s3:'Chute que derruba',c1:'Chute reto',chuteCima:'Chute para cima',rasteira:'Rasteira',arSoco:'Soco no ar',arChute:'Chute no ar',arCima:'Chute no ar, para cima',mergulho:'Chute para baixo',e1:'Corte',e2:'Corte de volta',e3:'Estocada',eCima:'Corte para cima',eAr:'Corte no ar',eMergulho:'Lâmina para baixo',socoCima:'Soco para cima',socoDiag:'Soco na diagonal',socoBaixo:'Soco baixo',socoDesce:'Marretada',voadora:'Voadora',socoC:'Soco carregado',chuteC:'Chute carregado',corteC:'Corte carregado',ePes:'Golpe pesado',eBaixo:'Corte baixo',arSocoCima:'Soco no ar, para cima',arMarreta:'Marretada no ar',eArCima:'Corte no ar, para cima',defesa:'Defesa: segura quase tudo',aparo:'Aparar na hora certa',esquiva:'Esquiva'};
class Combate extends Manga{
 zerar(){super.zerar();const h=this.h;Object.assign(h,{fol:100,mare:50,arma:'mao',cob:0,cobN:0,cansa:0,bf:null});Object.assign(this,{prumo:0,prumoN:0,calma:null,calmaN:0,arcos:[],nome:null,combo:0,comboT:-9})}
 diz(n){this.nome={n,t:this.t}}
 gasta(q){const h=this.h;h.fol=Math.max(0,h.fol-q);h.cansa=.45}
 proximo(d,f=()=>1){const h=this.h;let m=null;for(const q of this.gente)if(q.vida>0&&!['desmaia','caido'].includes(q.est)&&f(q)){const k=Math.abs(q.x-h.x);if(k<d){d=k;m=q}}return m}
 escolhe(k,o){const h=this.h,ar=h.y<-1,esp=h.arma==='espada',cima=o.W,baixo=o.S,ant=GOLPES[h.est];
  const boba=this.boba?.(),lado=o.A||o.D;if(k==='J'&&!boba){if(ar){if(baixo||!esp&&(h.arN||0)>=3)return esp?'eMergulho':'arMarreta';if(cima)return esp?'eArCima':'arSocoCima'}else if(cima||baixo){h.seq='';return cima?esp?'eCima':lado?'socoDiag':'socoCima':esp?'eBaixo':lado?'socoDesce':'socoBaixo'}}
  if(ar){if(baixo&&(!DEDO||k==='E'))return esp?'eMergulho':'mergulho';if(cima)return'arCima';return k==='E'?esp?'eMergulho':'arChute':esp?'eAr':'arSoco'}
  if(cima||baixo){h.seq='';return cima?esp?'eCima':'chuteCima':esp?'eBaixo':'rasteira'}
  {const n=this.combina(k,ant);if(n)return n}if(k==='E'&&esp)return'ePes';if(k==='E')return(h.est==='c1'||h.est==='s2')&&(!this.sabe||this.sabe.has('Três tempos'))?'s3':'c1';
  if(ant&&ant.seg&&h.t<ant.dur+.1){if(esp)return/^e[12]$/.test(h.est)?ant.seg:'e1';return/^s[12]$/.test(h.est)?ant.seg:h.est==='c1'?'s2':'s1'}
  if(h.ult&&this.t-h.ultT<.28){const u=GOLPES[h.ult];if(u&&u.seg&&(esp?/^e/:/^s/).test(u.seg)&&/^[se]\d$/.test(h.ult))return u.seg}return esp?'e1':'s1'}
 // procura o próximo golpe entre os combos que ela sabe
 sei(){const T=this.tem;return COMBOS.filter(c=>c.a==='fio'&&T&&!T.has('Q')?0:!this.sabe||this.sabe.has(c.n)||c.pr&&this.nivel?.(c.pr[0])>=c.pr[1])}
 daMao(){const f=this.h.arma==='espada';return this.sei().filter(c=>!c.ar&&!!c.a===f)}
 combina(k,ant){const h=this.h,q=ant?0:this.t-h.ultT,perto=h.seq&&(ant||q<PAUSA[1]),L=perto?[...(!ant&&q>=PAUSA[0]?[h.seq+'_'+k]:[]),...(ant||q<.28?[h.seq+k]:[])]:[];
  const S=this.daMao();for(const s of[...L,k])for(const c of S)if(c.s.startsWith(s)){const n=c.g[s.replace(/_/g,'').length-1];h.seq=s;h.fim=S.some(d=>d.s!==s&&d.s.startsWith(s))?null:S.find(d=>d.s===s)||null;
   // a base alterna: uma volta com cruzado, outra com cotovelo
   if(s==='JJ'&&n==='s2'){h.volta=(h.volta||0)+1;if(h.volta%2===0)return'cotov'}return n}h.seq='';return 0}
 bater(n,o){const h=this.h,g=GOLPES[n];const c=CUSTO[g.c];if(g.c==='pesado'&&h.fol<c){n=g.ar?(h.arma==='espada'?'eAr':'arSoco'):h.arma==='espada'?'e1':'s1';h.seq=n==='s1'?'J':'';h.fim=null}const G=GOLPES[n];
  const d=(o.D?1:0)-(o.A?1:0),m=this.proximo(110);if(d&&!(m&&Math.abs(m.x-h.x)<30))h.lado=d;else if(m)h.lado=Math.sign(m.x-h.x)||h.lado;
  this.gasta(CUSTO[G.c]);h.arN=G.ar?G.desce?9:(h.arN||0)+1:0;h.vai(n);h.acertou=0;h.carga=0;h.ult=n;h.bf=null;h.brilha=0;if(h.fim&&h.fim.de){this.diz(h.fim.n+'!');this.fechou=h.fim.n}else this.diz(NOMES[n]);if(h.fim){h.seqT=this.t;h.seqU=h.seq;h.seq='';h.fim=null}
  // passo até o alvo: o golpe leva o corpo junto, sem atravessar
  if(!G.ar){const f=this.proximo(150,q=>(q.x-h.x)*h.lado>0),v=f?Math.abs(f.x-h.x)-(G.alc+(f.casca?38:0))*.78:0;h.passo=f?lim(v/Math.max(.05,G.ate[0]),0,G.anda*2.2):G.anda*.5}else if(!G.desce){
   // no ar o golpe busca a altura e a distância de quem está voando
   const f=this.proximo(110,q=>q.y<-6);h.vy=f?lim((f.y+(f.vy||0)*.09-38+G.dh-h.y)/.1,-300,460):Math.min(h.vy,-40);if(f){const w=Math.abs(f.x-h.x)-(G.cima?18:40);h.lado=Math.sign(f.x-h.x)||h.lado;h.vx=h.lado*lim(w/.1,-160,260)}}}
 acerta(){const h=this.h,g=GOLPES[h.est];if(!g||h.t<g.ate[0]||h.t>g.ate[1])return;for(const m of this.gente){if(m.vida<=0||['desmaia','caido'].includes(m.est))continue;const d=(m.x-h.x)*h.lado,alt=-(m.y||0)+38,mh=-h.y+g.dh;if(d<(g.cima||g.desce?-26:-10)||d>g.alc||Math.abs(alt-mh)>g.al+(g.desce?0:g.ar?8:30))continue;const id='a'+(m.id||(m.id=++this.ids||(this.ids=1)));if(!h.uma(id))continue;
   // o capataz se protege: soco comum bate no porrete; Cobre ou golpe pesado abre
   if(m.forte&&!m.chf&&!h.cob&&!g.forte&&['parado','corre','bloco'].includes(m.est)&&(m.x-h.x)*m.lado<0){m.nb=this.t-(m.bt0||-9)<1.6?(m.nb||0)+1:1;m.bt0=this.t;if(m.nb>3){m.nb=0;m.vai('tonto');m.vx=h.lado*70;this.som('quebra',.5);this.tremor=5;this.parada=.07;this.efeito('estrela',mix(h.x,m.x,.6),-50,{f:1.3});this.diz('Abriu a guarda dele');h.acertou=1;continue}m.vai('bloco');m.vx=0;h.vx=-h.lado*90;this.som('ferro',.7);this.parada=.04;this.efeito('estrela',mix(h.x,m.x,.6),-50,{f:.8});h.acertou=1;continue}
   const ar=m.y<-3,leve=g.c==='leve'&&!g.ar&&!g.sobe&&!ar,dano=g.dano+(h.cob?1:0)+(this.tem&&this.tem.has('luvas')&&!g.chute&&!g.fio?.5:0)+Math.round((h.carga||0)*3)+(this.bonus?.(g)||0),v0=m.vida;let sobe=g.sobe||0;if(ar&&!sobe)sobe=130;if(m.forte&&!ar&&sobe&&!g.cima&&m.vida>dano)sobe=h.cob?sobe:0;
   this.fere(m,{dano,emp:h.lado*(leve?0:g.emp+(h.carga||0)*200),sobe,x:mix(h.x,m.x,.68),y:Math.min(-10,mix(m.y-42,h.y-g.dh,.5)),f:g.forte?1.5:g.dano>1?1.15:.95});h.acertou=1;h.mare=Math.min(100,h.mare+5);this.combo=this.t-this.comboT<1.5?this.combo+1:1;this.comboT=this.t;this.contaGolpe?.(g,Math.min(v0,v0-m.vida));this.parada=g.para;
   if(g.chao){this.efeito('trinca',m.x,0,{d:1.8});this.poeira(m.x-10,8,1.4);this.poeira(m.x+10,8,1.4);this.tremor=8}
   if(g.desce){m.vy=Math.max(m.vy,120);h.vy=-170;h.vai('pulo');this.quadroT=this.t;this.foco={x:m.x,y:m.y-30,t:this.t};return}
   if(g.forte&&(m.vida<=0||sobe>200)){this.foco={x:mix(h.x,m.x,.7),y:h.y-g.dh,t:this.t};if(m.vida<=0)this.quadroT=this.t}}}
 fere(m,o){const y=m.y;Jogo.prototype.fere.call(this,m,o);if(y<-3)m.y=y;m.qualDor=o.y>-46?1:0;if(this.h.cob)this.som('ferro',.35);if(m.vida>0&&m.forte)m.pausa=Math.max(m.pausa||0,.35)}
 apanha(q,g){const h=this.h,de=(q.x-h.x)*h.lado>-4;if(h.inv>0||['voa','caido'].includes(h.est))return;const X=mix(h.x,q.x,.42);
  // Prumo: o corpo sai sozinho, mas paga fôlego
  if(this.prumo>0&&h.fol>=12&&!GOLPES[h.est]){this.gasta(12);h.lado=Math.sign(q.x-h.x)||h.lado;h.vai('esquiva');h.dir=0;h.inv=.3;this.som('esquiva');return}
  if(h.est==='defesa'&&de){if(h.t<.17){h.vai('aparo');h.inv=.35;h.mare=Math.min(100,h.mare+15);h.fol=Math.min(100,h.fol+15);q.vai('tonto');q.vx=-q.lado*110;this.lento=.3;this.parada=.09;this.som('ferro');this.som('batida',.5);this.efeito('estrela',X+h.lado*6,-60,{f:1.4});this.efeito('anel',X,-56,{d:.3,f:1.6});this.tremor=4;this.diz('Aparou! Adversário aberto');return}
   if(h.cob){this.gasta(CUSTO.cobreDefende);q.vai('dor');q.vx=-q.lado*170;q.vida-=1;if(q.vida<=0)q.vida=1;h.vx=q.lado*20;this.som('ferro');this.parada=.06;this.tremor=4;this.efeito('estrela',X+h.lado*5,-54,{f:1.1});this.faisca(X,-54,h.lado>0?0:Math.PI,16,1,['#ffffff','#aeb9cc','#3b4254']);this.diz('Defesa com braço preto: ele se machuca');return}
   this.gasta(CUSTO.defende);h.vida=Math.max(Math.min(h.vida,.5),h.vida-g.dano*this.fura());h.vx=q.lado*130;this.som('bate',.8);this.parada=.045;this.tremor=2.5;this.poeira(h.x,5,.8);this.efeito('estrela',X,-56,{f:.7});this.diz(NOMES.defesa);if(h.fol<=0){h.vai('quebrada');h.vida-=1;h.vx=q.lado*170;this.som('quebra',.5);this.tremor=7;this.diz('Sem fôlego: a defesa abre')}return}
  if(h.est==='defesa')h.vai('parado');
  Jogo.prototype.apanha.call(this,q,{...g,dano:h.cob?Math.max(0,g.dano-1):g.dano});this.foco={x:h.x,y:-50,t:this.t}}
 // quanto da pancada passa pela defesa de braço nu
 fura(){return .3}
 heroi(h,o,dt){const E=h.est,cong=this.calma&&this.calma.t0;
  if(h.cob){h.fol-=CUSTO.cobreSeg*dt;if(h.fol<=0){h.fol=0;h.cob=0;h.cansa=.9;this.diz('Sem fôlego: o braço volta ao normal')}}h.cobN+=lim((h.cob?1:0)-h.cobN,-dt*4,dt*4.5);h.cansa-=dt;if(h.cansa<0&&E!=='defesa'&&!h.cob&&!h.forma&&!h.fera)h.fol=Math.min(100,h.fol+dt*(this.paz?42:10));h.mare=Math.min(100,h.mare+dt*2);
  if(this.prumo>0)this.prumo-=dt;this.prumoN+=lim((this.prumo>0?1:0)-this.prumoN,-DT*4,DT*7);
  const an=h.ant||{},novo=k=>o[k]&&!an[k];for(const k of['J','E','K','P'])if(novo(k))h.bf={k,t:this.t};if(novo('W'))h.wT=this.t;
  if(['voa','caido'].includes(E)||h.vida<=0){h.bf=null;h.ant={};Jogo.prototype.heroi.call(this,h,{},dt);h.ant=o;h.x=lim(h.x,BORDA[0]+8,BORDA[1]-8);return}
  h.t+=dt;let g=GOLPES[E];const ar=h.y<-.5||h.vy<0,livre=['parado','corre','freia','pousa','defesa','vence'].includes(E)||(E==='pulo')||(['crava','cravaE','fecha','prumo','aparo'].includes(E)&&h.t>.12)||(E==='esquiva'&&h.t>.2),emenda=g&&(h.t>g.solta||h.acertou&&h.t>g.ate[0]+.06),bf=h.bf&&this.t-h.bf.t<.22?h.bf:null;
  // guardar o toque e soltar assim que o corpo permite: é isso que deixa fluido
  if(bf){const k=bf.k;if(k==='K'&&h.fol>=CUSTO.esquiva*.6&&!ar&&(livre||g&&(h.t>g.ate[1]||h.t<g.ate[0]*.6)||h.acertou)){const susto=this.gente.some(m=>m.est==='sabre'&&m.t>.2&&m.t<.56&&Math.abs(m.x-h.x)<70);h.dir=o.D?1:o.A?-1:0;h.vai('esquiva');h.inv=.27;h.bf=null;this.gasta(CUSTO.esquiva);this.som('esquiva',.8);this.poeira(h.x,6,.9);this.diz(NOMES.esquiva);if(susto){this.lento=.3;h.mare=Math.min(100,h.mare+10);this.efeito('anel',h.x,-28,{d:.3,f:1.4})}}
   else if(k==='P'&&!ar&&(livre||emenda&&h.acertou||g&&h.t>g.solta))this.pula(h,o);
   else if((k==='J'||k==='E')&&(livre||emenda)&&(!ar||(h.arN||0)<(this.arMax?.()||2)))this.bater(this.escolhe(k,o),o)}
  // a hora da pausa: o corpo dá um sinal quando já vale bater
  if(h.seq&&!GOLPES[h.est]){const q=this.t-h.ultT;if(['esquiva','dor','voa','pulo','defesa'].includes(h.est)||q>PAUSA[1])h.seq='';else if(!h.brilha&&q>=PAUSA[0]&&this.daMao().some(c=>c.s.startsWith(h.seq+'_'))){h.brilha=this.t;this.efeito('anel',h.x+h.lado*6,-52,{d:.28,f:1.1});this.som('passo',.5)}}
  // cima sozinho pula; cima com golpe, golpeia para cima
  if(o.W&&h.wT&&!(DEDO&&this.fala)&&this.t-h.wT>(this.esperaW||.09)&&!ar&&['parado','corre','freia','pousa'].includes(h.est)){h.wT=0;this.pula(h,o)}if(!o.W)h.wT=0;
  for(const k of'JE')if(novo(k)&&!o.S&&!o.W){h.seg=this.t;h.segK=k}if(!o[h.segK]||o.S||o.W)h.seg=0;
  if((h.segK==='J'?/^(s1|s2|cotov|e1|e2)$/:/^(c1|alto|joelhada|s3)$/).test(h.est)&&!this.boba?.()&&h.seg&&this.t-h.seg>.24&&h.t>GOLPES[h.est].solta&&!h.bf&&h.fol>12){h.vai('carga');h.seq='';h.tm={carga:h.segK==='E'?'cargaE':h.arma==='espada'?'cargaL':'cargaS'}}
  if(livre||emenda&&!ar){if(novo('Q')){h.arma=h.arma==='espada'?'mao':'espada';this.som('ferro',.45);this.diz(h.arma==='espada'?'Puxa a espada':'Guarda a espada')}
   if(novo('U')){if(h.cob){h.cob=0}else if(h.fol>=CUSTO.cobreLiga){h.cob=1;this.gasta(CUSTO.cobreLiga);this.som('ferro',.9);if(!ar)h.vai('fecha');this.efeito('anel',h.x,h.y-50,{d:.3,f:1.5});this.diz('BRAÇO PRETO: bate e defende mais forte')}}
   if(novo('I')&&h.fol>=CUSTO.prumo&&!ar&&this.prumo<=0){this.gasta(CUSTO.prumo);this.prumo=5;h.vai('prumo');this.som('visao');this.diz('VISÃO: mostra o golpe antes')}
   if(novo('O')&&h.fol>=CUSTO.calmaria&&!ar){this.gasta(CUSTO.calmaria);h.vai('calmaria');h.inv=1.4;h.vx=0;this.calma={t0:this.t,x:h.x};this.som('concha',.5);this.diz('REI: derruba os fracos')}}
  g=GOLPES[h.est];const e=h.est,d=(o.D?1:0)-(o.A?1:0);
  if(g){if(!g.ar){if(h.t<g.ate[0]+.02)h.vx=h.lado*(h.passo||0);else h.vx*=Math.exp(-dt*13)}else if(g.desce){if(h.t<.12){h.vy=Math.min(h.vy,-30);h.vx*=Math.exp(-dt*8)}else h.vy=640}else if(d)h.t>g.ate[1]&&(h.vx+=(d*170-h.vx)*(1-Math.exp(-dt*5)));
   if(h.t>g.ate[0]-.02&&h.uma('z')){this.som(g.som,.9);if(e==='rasteira')this.poeira(h.x+h.lado*34,7,1);if(ARCO[e])this.arcos.push({n:e,t:this.t,cu:h.cob})}
   this.acerta();if(h.est===e&&!g.desce){if(h.t>g.dur)h.vai(h.y<-1?'pulo':'parado',{t:h.y<-1?.2:0});else if(!g.ar&&d&&h.t>g.solta+.06&&!h.bf){h.ultT=this.t;h.vai('corre')}if(GOLPES[h.est]===undefined)h.ultT=this.t}}
  else if(e==='carga'){const u=lim(h.t/CARGA,0,1);h.vx*=Math.exp(-dt*12);if(d)h.lado=d;if(u>=1&&h.uma('cheio')){this.som('ferro',.45);this.efeito('anel',h.x,-30,{d:.25,f:1.3})}if(!o[h.segK]||h.t>2){this.bater(h.segK==='E'?'chuteC':h.arma==='espada'?'corteC':'socoC',o);h.t=.05;h.carga=u;this.poeira(h.x,8+u*12,1+u)}}
  else if(e==='esquiva'){const v=h.dir||-h.lado;h.vx=v*330*Math.max(0,1-h.t/.3);if(h.t>.3)h.vai(d?'corre':'parado')}
  else if(e==='defesa'){h.vx*=Math.exp(-dt*9);if(!o.L)h.vai('parado')}
  else if(e==='quebrada'){h.vx*=Math.exp(-dt*6);if(h.t>.9)h.vai('parado')}
  else if(['aparo','crava','cravaE','fecha','prumo'].includes(e)){h.vx*=Math.exp(-dt*10);if(h.t>(e==='prumo'?.42:.3)||d&&h.t>.2)h.vai('parado')}
  else if(e==='calmaria'){h.vx=0;if(h.t>.62&&h.uma('b')){this.calma.t=this.t;this.calma.alvos=this.vivos().map((m,i)=>({m,i,d:Math.abs(m.x-h.x)/420}));this.tremor=9;this.som('batida',.8);for(const m of this.vivos()){if(m.forte){m.vai('tonto');m.pausa=1.6}else m.apaga=this.t+Math.abs(m.x-h.x)/420+.05}}if(h.t>1.45){h.vai('parado')}}
  else if(e==='dor'){h.vx*=Math.exp(-dt*6);if(h.t>.36)h.vai('parado')}
  else if(e==='pulo'){if(d){h.vx+=(d*185-h.vx)*(1-Math.exp(-dt*9));h.lado=d}else h.vx*=Math.exp(-dt*1.5)}
  else if(e!=='vence'||d){const V=195;if(o.L&&!ar&&h.fol>4&&e!=='esquiva'){const m=this.proximo(120);if(m)h.lado=Math.sign(m.x-h.x)||h.lado;h.vai('defesa')}
   else if(d){h.vx+=(d*V-h.vx)*(1-Math.exp(-dt*(h.vx*d<0?18:13)));if(e!=='corre')h.vai('corre');h.lado=d}else{if(e==='corre'){if(Math.abs(h.vx)>130)this.poeira(h.x+h.lado*8,4,.7);h.vai(Math.abs(h.vx)>130?'freia':'parado')}else if((e==='freia'&&h.t>.16)||(e==='pousa'&&h.t>.12))h.vai('parado');h.vx*=Math.exp(-dt*14);if(e==='parado'){const m=this.proximo(130);if(m)h.lado=Math.sign(m.x-h.x)||h.lado}}
   if(h.est==='corre'){const f=h.fase;h.fase+=Math.abs(h.vx)*dt/79;if(Math.floor(f*2)!==Math.floor(h.fase*2)){this.som('passo',.6);this.poeira(h.x-h.lado*8,2,.5)}}}
  if(h.y<0||h.vy<0){h.vy+=1000*dt;h.y+=h.vy*dt;if(h.y>=0){h.y=0;h.vy=0;const G=GOLPES[h.est];if(G&&G.desce){h.vai(G.fim);h.amassa=.3;this.som('batida');this.tremor=7;this.poeira(h.x-12,12,1.6);this.poeira(h.x+12,12,1.6);this.efeito('trinca',h.x+h.lado*14,0,{d:2.2});for(const m of this.vivos())if(Math.abs(m.x-h.x)<62&&m.y>-10)this.fere(m,{dano:1,emp:Math.sign(m.x-h.x||1)*120,sobe:m.forte?0:170,x:m.x,y:-14,f:1})}else{h.vai('pousa');h.amassa=.25;this.poeira(h.x,6);this.som('passo')}}}
  h.x+=h.vx*dt;h.ant=o;h.anima(dt,this);if(!cong||h.est!=='calmaria')this.separa();h.x=lim(h.x,BORDA[0]+8,BORDA[1]-8);if(h.vida<h.max&&!this.vivos().length)h.vida=Math.min(h.max,h.vida+dt*2)}
 pula(h,o){h.arN=0;const d=(o.D?1:0)-(o.A?1:0);h.vy=-400;h.y=-.6;h.bf=null;h.vai('pulo');if(d)h.vx=d*175;this.poeira(h.x,7);this.som('esquiva',.6)}
 // quem está no chão não é arrastado: ela para no corpo dele. Só golpe pesado tira do lugar
 separa(){const h=this.h;if(h.y<-20||h.est==='esquiva'&&h.dir)return;const g=this.gente.map(m=>[m,m.x]),x=h.x;super.separa();const d=h.x-x;let v=0;for(const[m,a]of g){const q=m.x-a;if(!q||m.casca||m.mi||m.est==='corre'||h.vx*(a-x)<=0||Math.abs(h.vx)<20)continue;m.x=a;v-=q}if(v)h.x=x+d+lim(v*.5,-3.2,3.2)}
 marujo(x,a,s=0){const m=super.marujo(x,a,s);if(s>=2&&s%3===2)this.vira(m);return m}
 vira(m){m.forte=1;m.vida=m.max=14;m.kv=2;m.esc=1.13;return m}
 mandaMarujo(m,dt){const c=this.calma,h=this.h;if(c&&h.est==='calmaria'&&h.t<.62){m.kt=undefined;return}const k=this.prumo>0?.42:1;
  if(m.est==='bloco'||m.est==='tonto'){m.t+=dt*k;m.vx*=Math.exp(-dt*7);m.x=lim(m.x+m.vx*dt,BORDA[0]-20,BORDA[1]+20);if(m.t>(m.est==='tonto'?1.2:.4)){m.vai('parado');if(m.pausa>.5)m.pausa=.3}m.anima(dt);return}if(m.apaga&&this.t>m.apaga&&m.est!=='desmaia'){m.apaga=0;m.vida=0;m.vx=0;m.vai('desmaia');m.some=this.t+1.25;this.som('passao',.4);return}
  // fila: só o da frente de cada lado encosta; os outros esperam a vez a um passo
  if(m.cer&&['parado','corre'].includes(m.est)){const L=Math.sign(m.x-h.x)||1,D=Math.abs(m.x-h.x),r=this.vivos().filter(q=>q!==m&&(q.x-h.x)*L>0&&Math.abs(q.x-h.x)<D).length;if(r&&D<64+r*52){m.lado=-L;m.t+=dt*k;m.vx=0;if(D<44+r*48){m.x=lim(m.x+L*45*dt*k,BORDA[0]-20,BORDA[1]+20)}if(m.est==='corre')m.vai('parado');m.anima(dt);return}}super.mandaMarujo(m,dt*k)}
 // ---------- desenho
 poe(q,eu,p,dt){const g=/^(corre)$/.test(q.est);p=mola(q,p,dt,q.est==='caido'||q.est==='voa'||q.est==='desmaia'?70:g?75:q.kJ===2?0:eu?40:46);if(eu){p.espada=q.arma==='espada';p.temEspada=!this.tem||this.tem.has('Q');p.semLuva=this.tem&&!this.tem.has('luvas');p.cobre=q.cobN;if(q.est==='parado'){
   // na luta ginga na ponta do pé; em paz só respira
   const k=Math.min(1,q.t/.25)*(this.paz||q.fol<22?.3:1),w=q.idade*6.6,s=Math.sin(w),b=Math.sin(w/2);p.y+=(s*22-12)*k;p.x+=b*36*k;p.inc+=Math.sin(w/2-.5)*.035*k;p.tor+=Math.sin(w/2-.8)*.16*k;p.cab-=Math.sin(w/2-1.1)*.03*k;p.my+=Math.sin(w-.9)*17*k;p.mx+=(b*34+Math.sin(w-.4)*10)*k;p.ly+=Math.sin(w-1.4)*20*k;p.lx+=(b*34+Math.sin(w/2-1.2)*18)*k;const c=Math.max(0,s)*k;p.fy-=c*14;p.fa+=c*.09;p.pa+=Math.max(0,-b)*.05*k}
  if(q.est==='pulo'){const v=lim((q.vy||0)/330,-1,1),c=1-Math.abs(v),k=Math.min(1,q.t/.1),d=Math.max(0,v);p.inc+=(c*.1-v*.07)*k;p.py-=c*70*k;p.fy-=c*95*k;p.fx+=c*40*k;p.pa+=c*.2*k;p.my-=d*110*k;p.mx-=d*30*k;p.ly-=d*60*k;p.cab+=d*.1*k;p.y+=c*14*k}if(q.fol<22&&q.est==='parado'){p.inc+=.16;p.cab-=.05;p.y+=22+Math.sin(q.idade*11)*9}}return p}
 corDe(q){if(this.prumoN>.3)return c=>c===KIT.INK?'#12324a':`color-mix(in srgb,${c} 34%,#e9d9ac)`;if(this.calmaN>.25)return c=>c===KIT.INK?c:`color-mix(in srgb,${c} 58%,#1b2140)`;return 0}
 fundoDe(x,X,Y,W,H){const t=this.t;const c=this.calma;this.calmaN=c?lim((t-c.t0)/.35,0,1)*lim((2.3-t+c.t0)/.5,0,1):0;
  // Prumo: o convés vira carta náutica
  if(this.prumoN>0){x.save();x.globalAlpha=this.prumoN*.9;x.fillStyle='#ead9ab';x.fillRect(X-9,Y-9,W+18,H+18);x.globalAlpha=this.prumoN;x.strokeStyle='#8a7a4e';x.lineWidth=.35;const s=(t*6)%28;x.beginPath();for(let a=Math.floor(X/28)*28;a<X+W;a+=28){x.moveTo(a,Y);x.lineTo(a,Y+H)}for(let b=CHAO-280;b<Y+H;b+=28){x.moveTo(X,b);x.lineTo(X+W,b)}x.stroke();x.strokeStyle='#1d4d66';x.lineWidth=.8;for(let i=1;i<7;i++){const R=i*34+s*1.2;x.globalAlpha=this.prumoN*(.55-i*.07);x.beginPath();x.ellipse(this.h.x,CHAO,R,R*.2,0,0,7);x.stroke()}x.globalAlpha=this.prumoN;x.lineWidth=1.4;x.beginPath();x.moveTo(X,CHAO+1);x.lineTo(X+W,CHAO+1);x.stroke();
   for(let i=0;i<16;i++){const a=i*Math.PI/8;x.lineWidth=i%4?.3:.8;x.beginPath();x.moveTo(X+W*.93,Y+H*.13);x.lineTo(X+W*.93+Math.cos(a)*(i%4?14:20),Y+H*.13+Math.sin(a)*(i%4?14:20));x.stroke()}
   // o golpe que ainda vai sair, desenhado antes: a pose futura em azul e o arco por onde o porrete passa
   for(const m of this.vivos()){if(m.est!=='sabre'||m.t>.5||m.tp)continue;const k=ALTR/985*(m.esc||1),u=lim(m.t/.12,0,1);x.save();if(m.bicho)x.scale(0,0);x.globalAlpha=.4*u*this.prumoN;x.translate(m.x+m.lado*6,CHAO);x.scale(m.lado*k,k);KIT.usar(x,()=>'#2f86a8');KIT.marujo(PM.desce,m.fant||(m.fant={}),0,0,KIT.TIPOS[m.kv??0]);x.restore();x.save();x.translate(m.x,CHAO);x.scale(m.lado,1);x.globalAlpha=u*this.prumoN;x.strokeStyle='#c8322c';x.lineWidth=2.6;x.setLineDash([6,4]);x.lineDashOffset=-t*60;x.beginPath();x.arc(4,-46,56,-2.1,.65);x.stroke();x.setLineDash([]);const a=.65,px=4+Math.cos(a)*56,py=-46+Math.sin(a)*56;x.beginPath();for(const s of[-1,1]){x.moveTo(px-6,py-6*s);x.lineTo(px+6,py+6*s)}x.stroke();x.restore()}x.restore()}
  // Trovoada: o céu fecha, o raio sai do corpo e desce em cada um
  if(this.calmaN>0){x.save();x.globalAlpha=this.calmaN*.74;x.fillStyle='#1b2140';x.fillRect(X-9,Y-9,W+18,H+18);const cl=c.t?Math.exp(-(t-c.t)*13):0;if(cl>.05){x.globalAlpha=cl*.75;x.fillStyle='#fff4cf';x.fillRect(X-9,Y-9,W+18,H+18)}
   if(c.t){const u=(t-c.t)/.7;if(u<1)for(const[w,s]of[[7,TINTAM],[4,'#ffd35c']]){x.globalAlpha=1-u*u;x.strokeStyle=s;x.lineWidth=w*(1-u*.7);x.beginPath();x.ellipse(c.x,CHAO,18+u*330,4+u*22,0,0,7);x.stroke()}}x.restore()}}
 // um raio: quebra em pontas, com galhos, contorno de tinta por fora
 raio(x,x0,y0,x1,y1,w,s,galho=2){const r=sorteio(s|0),n=Math.max(4,Math.hypot(x1-x0,y1-y0)/13|0),dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,p=[];for(let i=0;i<=n;i++){const u=i/n,k=i&&i<n?(r()-.5)*(i%2?17:9):0;p.push([x0+dx*u-dy/l*k,y0+dy*u+dx/l*k])}const T=[p];for(let g=0;g<galho;g++){const i=1+r()*(n-2)|0,[a,b]=p[i],an=Math.atan2(dy,dx)+(r()<.5?-1:1)*(.5+r()*.6),L=12+r()*20;T.push([[a,b],[a+Math.cos(an)*L*.5+r()*5,b+Math.sin(an)*L*.5],[a+Math.cos(an+.35)*L,b+Math.sin(an+.35)*L]])}x.lineJoin='miter';x.lineCap='butt';for(const[c,g]of[[TINTAM,w+2.6],['#ffc93f',w],['#fffbe6',w*.45]])for(const[i,q]of T.entries()){x.strokeStyle=c;x.lineWidth=i?g*.6:g;x.beginPath();for(const a of q)x.lineTo(...a);x.stroke()}}
 trovoada(x){const c=this.calma,t=this.t,h=this.h;if(!c||this.calmaN<.2)return;const k=t*22|0,r=sorteio(k*7+3);
  // juntando: raios curtos em volta do corpo; depois um grande para cada adversário
  if(!c.t||t-c.t<.5)for(let i=0;i<5;i++){const e=i%2?1:-1,a=Math.PI/2-e*(1.05+r()*.95),R=11+r()*7,L=(c.t?34:16+34*lim((t-c.t0)/.6,0,1))*(.6+r()*.6),X=h.x+Math.cos(a)*R,Y=CHAO-42+Math.sin(a)*R;this.raio(x,X,Y,X+Math.cos(a)*L,Y+Math.sin(a)*L,1.7,k*31+i,1)}
  if(c.t)for(const q of c.alvos||[]){const u=t-c.t-q.d;if(u<0||u>.3)continue;this.raio(x,q.m.x+30,CHAO-330,q.m.x,CHAO-(u<.12?70:2),4.4*(1-u*2),k*13+q.i*97,4);x.fillStyle='#fffbe6';for(let i=0;i<3;i++)this.raio(x,q.m.x,CHAO-3,q.m.x+(r()-.5)*70,CHAO-2-r()*12,1.5,k*17+i+q.i*9,0)}}
 frente(x){const h=this.h,t=this.t;this.trovoada(x);this.arcos=this.arcos.filter(a=>t-a.t<.17);for(const a of this.arcos){if(h.est==='dor')continue;const[cx,cy,R,A0,A1]=ARCO[a.n],u=(t-a.t)/.17,f=v=>mix(A0,A1,lim(v,0,1)),a1=f(JEITO.r(lim(u*2.6,0,1))),a0=f(u*1.7-.4),lua=(r0,g,c)=>{x.fillStyle=c;x.beginPath();const n=20;for(let i=0;i<=n;i++){const b=mix(a0,a1,i/n);x.lineTo(cx+Math.cos(b)*r0,cy+Math.sin(b)*r0)}for(let i=n;i>=0;i--){const v=i/n,b=mix(a0,a1,v),r=r0-g*Math.sin(v**1.7*Math.PI*.9);x.lineTo(cx+Math.cos(b)*r,cy+Math.sin(b)*r)}x.closePath();x.fill()},w=(/^e/.test(a.n)?17:11)*(1-u*.6);x.save();x.beginPath();x.rect(h.x-200,CHAO-400,400,402);x.clip();x.translate(h.x,CHAO+h.y);x.scale(h.lado,1);lua(R+1.3,w+2.6,TINTAM);lua(R,w,a.cu?'#3b4254':/^e/.test(a.n)?'#d5e6ea':'#fff0cc');lua(R-1,w*.5,'#fffdf4');x.restore()}
  if(GOLPES[h.est]&&GOLPES[h.est].desce&&h.t>.13){x.fillStyle=TINTAM;for(const[a,l]of[[-9,40],[0,58],[9,34],[16,22]]){x.beginPath();x.moveTo(h.x+a-1.2,CHAO+h.y-66);x.lineTo(h.x+a+1.2,CHAO+h.y-66);x.lineTo(h.x+a,CHAO+h.y-66-l);x.fill()}}
  if(h.est==='esquiva'&&h.t<.18){const s=Math.sign(h.vx)||1;x.fillStyle=TINTAM;for(const[y,l]of[[-62,34],[-44,48],[-27,30]]){x.beginPath();x.moveTo(h.x-s*20,CHAO+y-1);x.lineTo(h.x-s*20,CHAO+y+1);x.lineTo(h.x-s*(20+l),CHAO+y);x.fill()}}}
 placa(x,W,H){const n=this.nome;if(!n||this.conv||this.t-n.t>1.3)return;const s=Math.round(H*.046),u=lim((this.t-n.t)*9,0,1);x.setTransform(1,0,0,1,0,0);x.font=`900 ${s}px Painel,system-ui`;const w=x.measureText(n.n).width+s*1.3,X=(W-w)/2,Y=H*.89;x.globalAlpha=1-lim((this.t-n.t-1)/.3,0,1);x.fillStyle=TINTAM;x.beginPath();x.moveTo(X-s*.3,Y);x.lineTo(X+w*u+s*.3,Y);x.lineTo(X+w*u-s*.1,Y+s*1.6);x.lineTo(X-s*.7,Y+s*1.6);x.fill();x.save();x.clip();x.fillStyle='#fff8e6';x.fillText(n.n,X+s*.45,Y+s*1.14);x.restore();x.globalAlpha=1}
 // três barras: vida, fôlego, maré
 // vida e fôlego: medalhão de cordel com o rosto dela e duas barras de tinta. O que ela acabou de perder fica claro e escorre depois
 barraTinta(x,X,Y,w,g,v,q,[c,e],u,nome,pisca){const p=(a,b)=>{x.beginPath();x.moveTo(X-a,Y-b);x.lineTo(X+w+a*1.2+g*.3,Y-b);x.lineTo(X+w+a*.6-g*.3,Y+g+b);x.lineTo(X-a,Y+g+b);x.closePath()};
  p(3.4*u,3.4*u);x.fillStyle=TINTAM;x.fill();p(1.7*u,1.7*u);x.fillStyle='#e9d7a8';x.fill();p(0,0);x.fillStyle='#2b1814';x.fill();x.save();x.clip();const W=w+g*.3,k=z=>{x.beginPath();x.moveTo(X,Y);x.lineTo(X+W*z,Y);x.lineTo(X+W*z-g*.6,Y+g);x.lineTo(X,Y+g);x.closePath()};
  if(q>v){k(q);x.fillStyle='#fff0b8';x.fill()}if(v>0){k(v);x.fillStyle=pisca?'#fff3d8':c;x.fill();x.save();x.clip();x.fillStyle=e;x.fillRect(X,Y+g*.62,W,g);x.fillStyle='#ffffff66';x.fillRect(X,Y+g*.14,W,g*.16);x.restore()}
  x.strokeStyle='#17110f66';x.lineWidth=1.3*u;for(let i=1;i<4;i++){const T=X+W*i/4;x.beginPath();x.moveTo(T,Y);x.lineTo(T-g*.6,Y+g);x.stroke()}x.restore();
  if(nome){x.save();x.font=`800 ${Math.min(13.5,g/u*.8)*u}px Painel,system-ui`;x.textAlign='right';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle=TINTAM;x.lineWidth=3.2*u;x.fillStyle='#fff8e6';x.strokeText(nome,X+w-g*.5,Y+g*.54);x.fillText(nome,X+w-g*.5,Y+g*.54);x.restore()}}
 barras(x,W,H){const h=this.h,u=H/390,X=14*u,R=28*u,V=lim(h.vida/h.max,0,1),F=lim(h.fol/100,0,1);x.setTransform(1,0,0,1,0,0);const d=this;
  if(h.vidaL==null||h.vidaL<V)h.vidaL=V;if(h.vidaL>V+.002){h.vidaE=(h.vidaE??this.t);if(this.t-h.vidaE>.45||this.t<h.vidaE)h.vidaL=Math.max(V,h.vidaL-.012)}else h.vidaE=null;const levou=h.vidaL>V+.002&&this.t-h.vidaE<.45,s=levou?Math.sin(this.t*70)*2*u:0,B=X+R*1.55+s;
  this.barraTinta(x,B,13*u,142*u,20*u,V,h.vidaL,['#dd4a3c','#a92c2b'],u,'Vida',V<.25&&V>0&&this.n%40<8);this.barraTinta(x,B,42*u,118*u,15*u,F,F,h.cob?['#b9a184','#8d755a']:['#f0b93a','#c5851f'],u,'Fôlego',h.fol<22&&this.n%30<12||h.cob&&this.n%24<8);
  const cx=X+R+s,cy=10*u+R;x.fillStyle=TINTAM;x.beginPath();x.arc(cx,cy,R+1.5*u,0,7);x.fill();x.fillStyle=V<.25?'#dd4a3c':'#e0a93c';x.beginPath();x.arc(cx,cy,R-1*u,0,7);x.fill();x.fillStyle=TINTAM;x.beginPath();x.arc(cx,cy,R-4*u,0,7);x.fill();
  // o carimbo do rosto só é refeito quando a cara muda
  const q=(levou?1:0)+'|'+(this.idade||'')+'|'+Math.round(R),m=this.medalha||(this.medalha={c:document.createElement('canvas')});if(m.q!==q){m.q=q;const n=m.c.width=m.c.height=Math.ceil(R*4);const y=m.c.getContext('2d');this.rosto?.(y,'jan',n/2,n/2,n*.56,0,levou)}
  x.save();x.beginPath();x.arc(cx,cy,R-5.2*u,0,7);x.clip();x.drawImage(m.c,cx-R,cy-R,R*2,R*2);x.restore();let y=66*u;
  if(this.combo>2&&this.t-this.comboT<1.2){x.font=`900 ${30*u}px Painel,system-ui`;x.lineWidth=6*u;x.strokeStyle=TINTAM;x.fillStyle='#ffe16b';const s=this.combo+' golpes';const z=filme?X:X+92*u;x.strokeText(s,z,y+34*u);x.fillText(s,z,y+34*u)}}
 // um botão desenhado; com anel = espera encher para bater (é o mesmo sinal no cartão, na lista e na luta)
 toque(x,k,X,Y,u,a,anel){const I=ARTE.icones;x.globalAlpha=a;x.fillStyle=TINTAM;x.beginPath();x.arc(X,Y,u*(anel===undefined?.5:.64),0,7);x.fill();if(anel!==undefined){x.lineWidth=u*.12;x.strokeStyle='#2f4f4a';x.beginPath();x.arc(X,Y,u*.55,0,7);x.stroke();x.strokeStyle=anel>=1?'#f2fff8':'#5fe3b0';x.beginPath();x.arc(X,Y,u*.55,-1.571,-1.571+6.283*lim(anel,0,1));x.stroke()}x.fillStyle=k==='J'?'#c9566a':'#e0a24a';x.beginPath();x.arc(X,Y,u*.43,0,7);x.fill();if(I)x.drawImage(I,(k==='J'?0:1)*I.width/5,0,I.width/5,I.height/2,X-u*.4,Y-u*.4,u*.8,u*.8);x.globalAlpha=1}
 sinais(x,s,X,Y,u,feito){const q=[...s.replace(/_(.)/g,(m,c)=>c.toLowerCase())];q.forEach((c,i)=>{const e=c!==c.toUpperCase();this.toque(x,c.toUpperCase(),X+i*u*1.3,Y,u,i<=feito?1:.45,e?(i<feito?1:i-feito<1?feito%1||0:0):undefined)})}
 // na luta: só o próximo toque, grande, acima dela. Se cabe pausa, o anel vai enchendo
 trilha(x,W,H){const h=this.h,s=h.seq;if(!s||!this.vista)return;const v=this.vista,e=H/v.h,u=H*(filme?.105:.095),g=GOLPES[h.est],q=g?-Math.max(0,g.dur-h.t):this.t-h.ultT,op=[];for(const c of this.daMao()){if(this.so&&c.s!==this.so||!c.s.startsWith(s)||c.s===s)continue;const p=c.s[s.length]==='_',k=c.s[s.length+(p?1:0)],n=k+(p?'_':'');if(!p&&!g&&q>.28)continue;if(!op.includes(n))op.push(n)}
  if(!op.length||this.treino)return;op.sort((a,b)=>a.length-b.length);x.setTransform(1,0,0,1,0,0);const n=Math.min(3,op.length),X=lim((h.x-v.x)*e-(n-1)*u*.7,W*(filme?.05:.36),W*(filme?.95:.55)-(n-1)*u*1.4),Y=Math.max(u*.8,(CHAO+h.y-104-v.y)*e-u*.5);op.slice(0,3).forEach((n,i)=>{const p=n[1],cheio=p&&h.brilha,z=u*(cheio?1.12+Math.sin(this.t*22)*.06:1);this.toque(x,n[0],X+i*u*1.4,Y,z,1,p?cheio?1:lim((q+.3)/(PAUSA[0]+.3),0,.97):undefined)})}
 pintaManga(x,W,H){super.pintaManga(x,W,H);this.barras(x,W,H);this.trilha(x,W,H);this.placa(x,W,H)}
}
