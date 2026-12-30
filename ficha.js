// Ficha: experiência por uso, habilidades, atributos do dado, mochila e o menu de pausa. Regras em FICHA.md.
// Três caminhos sobem sozinhos com o uso. Atributo é escolha: um ponto por nível de Corpo, e só conta no dado.
const LIMITE={mao:[20,60,120],fio:[15,45,90],corpo:[10,25,45,70,100]};
const ESCOLA={mao:{n:'Mãos',s:'Sobe com soco e chute',i:0},fio:{n:'Espada',s:'Sobe com corte',i:5},corpo:{n:'Corpo',s:'Sobe com dado e luta vencida',i:2}};
// a: 1 = ativa (tem um gesto), 0 = passiva (vale sempre)
const HABIL={
 mao:[{id:'calo',n:'Mão calejada',a:0,d:'Todo soco bate mais forte.'},{id:'investida',n:'Investida',a:1,d:'Esquiva e logo Soco ou Chute: ela atravessa e derruba.'},{id:'embalo',n:'Embalo',a:0,d:'A cada 5 golpes seguidos, volta fôlego.'}],
 fio:[{id:'fio',n:'Fio vivo',a:0,d:'Todo corte bate mais forte.'},{id:'arrasto',n:'Corte de arrasto',a:1,d:'Segura Corte e solta: avança cortando todos.'},{id:'troco',n:'Troco',a:0,d:'Aparou? O próximo corte vale muito mais.'}],
 corpo:[{id:'pulmao',n:'Pulmão de mergulho',a:0,d:'O fôlego volta mais rápido.'},{id:'respira',n:'Respirar fundo',a:1,d:'Botão Respira: vida e fôlego, uma vez por luta.'},{id:'leve',n:'Pé leve',a:0,d:'A esquiva cansa menos.'}]};
const ATR={olho:{n:'Olho',d:'Achar pista',ok:'Achou!',i:7},labia:{n:'Lábia',d:'Convencer',ok:'Colou!',svg:'Falar'},forca:{n:'Força',d:'Arrombar',ok:'Foi!',i:6},jeito:{n:'Jeito',d:'Mão leve',ok:'Nem viu!',svg:'Ação'}};
// c = lugar em arte/itens.webp (4 por 3). hist = item da história, some no jogo novo
const ITENS={caju:{n:'Caju',c:0,d:'Volta 3 de vida.',usa:j=>j.cura(3)},peixe:{n:'Peixe seco',c:1,d:'Volta 5 de vida.',usa:j=>j.cura(5)},coco:{n:'Água de coco',c:2,d:'Enche o fôlego e volta 2 de vida.',usa:j=>{const f=j.h.fol<100;j.h.fol=100;return j.cura(2)||f}},
 cabeca:{n:'Cabeça de peixe',c:3,d:'Joga na luta: os bichos param para cheirar.',usa:j=>j.isca()},chave:{n:'Chave velha',c:4,hist:1,d:'Estava no cinto do dorminhoco. Abre alguma coisa.'},
 colar:{n:'Colar de concha',c:5,hist:1,veste:'olho',d:'No pescoço, dá +1 de Olho no dado.'},bilhete:{n:'Bilhete',c:6,hist:1,d:'“Corda nova só depois. A velha, tu corta. Nada de nome em papel.”'}};
const fichaNova=(g={})=>({xp:{mao:0,fio:0,corpo:0,...g.xp},atr:{olho:0,labia:0,forca:0,jeito:0,...g.atr},pts:g.pts??1,bolsa:(g.bolsa||[]).filter(b=>ITENS[b.id]),veste:g.veste||0,conchas:g.conchas||0,golpes:g.golpes||[],boneco:g.boneco||{},base2:g.base2||0,...Object.fromEntries(['camp','noites','fruta','achada','sabeFr','frutaPaga','maestria','velhoN'].filter(k=>g[k]).map(k=>[k,g[k]]))});
{const P=Fase.prototype,V={};for(const n of['extra','guarda','recomeca','zerar','heroi','escolhe','bater','apanha','passo','pontos','venceu','bicho','barras','cenario','mandaMarujo'])V[n]=P[n];
Object.assign(P,{
 // ---------- guardar: quem já tinha progresso começa a ficha vazia, sem perder nada
 extra(){return{...V.extra.call(this),fi:this.fi}},
 guarda(){if(!this.arena)return V.guarda.call(this);if(VIVO)try{localStorage.setItem(GUARDA,JSON.stringify({...le(),fi:this.fi}))}catch{}},
 recomeca(fica){const f=fica&&this.fi;this.arena=0;this.fi=f?this.semHistoria(f):undefined;V.recomeca.call(this);if(f)this.guarda()},
 semHistoria(f){f.bolsa=f.bolsa.filter(b=>!ITENS[b.id].hist);f.veste=0;return f},
 zerar(){this.fi??=fichaNova(le().fi);const novo=this.passoH===undefined;V.zerar.call(this);if(novo&&this.passoH<0&&!this.viu.inf&&!this.arena)this.semHistoria(this.fi);
  Object.assign(this,{avisos:[],ganho:null,respirou:null});this.h.trocoT=this.h.esqT=-9;if(this.arena)this.montaArena()},
 // ---------- experiência por uso
 nivel(c){return LIMITE[c].filter(v=>this.fi.xp[c]>=v).length},
 hab(id){for(const c in HABIL){const i=HABIL[c].findIndex(h=>h.id===id);if(i>=0)return this.nivel(c)>i}return false},
 ganha(c,n){if(!(n>0)||this.arena)return;const a=this.nivel(c);this.fi.xp[c]+=n;this.ganho={c,t:this.t};for(let i=a;i<this.nivel(c);i++){const h=HABIL[c][i];if(c==='corpo')this.fi.pts++;this.avisa(h?h.n:'Corpo '+(i+1),h?h.d:'Um ponto de atributo para gastar na pausa.','icones',ESCOLA[c].i,`${ESCOLA[c].n} ${i+1}`);this.som('visao',.7);if(this.paz)this.guarda()}},
 avisa(n,d,f,i,s){this.avisos.push({n,d,f,i,s})},
 // quanto o golpe soma; combate.js pergunta antes de cada acerto
 bonus(g){const h=this.h;let b=0;if(g.fio){if(this.hab('fio'))b+=.5;if(h.troca){b+=3;h.troca=0;h.trocoT=-9}}else if(!g.chute&&this.hab('calo'))b+=.5;if(h.extra){b+=1}return b},
 contaGolpe(g,v){this.ganha(g.fio?'fio':'mao',v);if(this.hab('embalo')&&this.combo&&this.combo%5===0)this.h.fol=Math.min(100,this.h.fol+20)},
 fura(){return Math.max(.1,.3-.04*this.nivel('corpo'))},
 arMax(){return!(this.idade<1)&&this.nivel('mao')>1?4:2},
 escolhe(k,o){const h=this.h;h.extra=0;if((k==='E'||h.arma!=='espada')&&h.y>=-1&&!o.W&&!o.S&&!(this.idade<1)&&this.hab('investida')&&this.t-h.esqT<.55){h.esqT=-9;h.seq='';h.extra='Investida';return k==='E'?'voadora':'punhos'}return V.escolhe.call(this,k,o)},
 bater(n,o){const h=this.h,ar=n==='corteC'&&h.est==='carga'&&this.hab('arrasto')&&h.fol>=17;if(ar){h.extra='Corte de arrasto';this.gasta(8);n='e3'}else if(n!=='punhos'&&n!=='voadora')h.extra=0;V.bater.call(this,n,o);if(h.extra&&GOLPES[h.est]?.forte){this.diz(h.extra+'!');h.passo=Math.max(h.passo||0,ar?620:430);this.poeira(h.x,10,1.4)}else h.extra=0;h.troca=GOLPES[h.est]?.fio&&this.t-h.trocoT<1.6;if(h.troca)this.diz('Troco!')},
 apanha(q,g){const h=this.h;V.apanha.call(this,q,g);if(h.est==='aparo'&&h.uma('ap')){this.ganha('corpo',1);if(this.hab('troco'))h.trocoT=this.t}},
 heroi(h,o,dt){V.heroi.call(this,h,o,dt);if(h!==this.h)return;if(this.hab('pulmao')&&h.cansa<0&&h.est!=='defesa'&&!h.cob&&!h.forma&&!h.fera)h.fol=Math.min(100,h.fol+dt*4);
  if(h.est==='esquiva'){h.esqT=this.t;if(h.uma('lv')){if(this.hab('leve'))h.fol=Math.min(100,h.fol+6);if(!this.paz&&this.gente.some(m=>['sabre','garra','investe','bote'].includes(m.est)&&m.t>.15&&m.t<.95&&Math.abs(m.x-h.x)<95))this.ganha('corpo',1)}}
  if(o.R&&!h.antR&&this.podeRespirar()&&!this.conv&&!this.cena){this.respirou=this.luta;this.cura(3);h.fol=100;h.vx=0;h.vai('prumo');h.inv=Math.max(h.inv,.5);this.som('concha',.7);this.efeito('anel',h.x,-40,{d:.4,f:1.6});this.diz('Respira fundo')}h.antR=o.R},
 podeRespirar(){const h=this.h;return this.hab('respira')&&!this.paz&&this.luta&&this.respirou!==this.luta&&h.vida>0&&h.y===0&&!['voa','caido'].includes(h.est)},
 cura(n){const h=this.h;if(h.vida<=0||h.vida>=h.max)return 0;h.vida=Math.min(h.max,h.vida+n);return 1},
 isca(){const v=this.vivos();if(this.paz||!v.length)return 0;for(const m of v){m.vx=0;if(m.casca){if(['parado','corre'].includes(m.est))m.vai('tonto');m.pausa=1.5}else m.pausa=3.4}this.diz('Os bichos foram cheirar o peixe');return 1},
 // ---------- mochila: 12 espaços, item igual empilha
 pega(id,n=1){const B=this.fi.bolsa,b=B.find(b=>b.id===id);if(b)b.q=Math.min(ITENS[id].max||5,b.q+n);else if(B.length<12)B.push({id,q:n});else return 0;this.avisa(ITENS[id].n,ITENS[id].d.startsWith('“')?'Dá para ler na mochila.':ITENS[id].d,'itens',ITENS[id].c,'Na mochila');this.som('moeda',.7);return 1},
 temItem(id){return this.fi.bolsa.some(b=>b.id===id)},
 usaItem(id){const I=ITENS[id],B=this.fi.bolsa,b=B.find(b=>b.id===id);if(!b)return 0;if(I.veste){this.fi.veste=this.fi.veste===id?0:id;this.guarda();return 1}if(!I.usa||!I.usa(this))return 0;if(--b.q<1)B.splice(B.indexOf(b),1);this.guarda();return 1},
 // ---------- dado: 1 a 6, mais o atributo, mais o que ajuda. Precisa chegar no número
 soma(a){return this.fi.atr[a]+(ITENS[this.fi.veste]?.veste===a?1:0)},
 *rola(alvo,extra=0,atr='olho'){const n=1+(VIVO?Math.random():this.r())*6|0,a=this.soma(atr),ok=n+extra+a>=alvo;this.dado={t:this.t,n,extra,a,atr,alvo,ok};this.som('passo',.8);yield .35;this.som('passo',.6);yield .35;this.som('bate',.5);yield .25;this.som(ok?'moeda':'estica',.7);yield 1.7;this.dado=null;this.ganha('corpo',4);return ok},
 // ---------- os testes da fase 1, todos fora da luta. Errar muda o que acontece e nunca fecha o caminho
 pontos(){if(this.arena)return[];const L=V.pontos.call(this),v=this.viu,troca=(q,fez,t,cena)=>{const a=L.find(a=>a.q===q);if(!a||v[q])return;if(!v[fez]){const f=a.f;a.f=()=>{f();v[fez]=1}}else{a.t=t;a.f=()=>{this.cena=cena()}}};
  if(this.dentro){const a=L.find(a=>a.q==='dorme');if(a&&!v.dorme&&!v.dormeF){a.f=()=>{v.dormeF=1;this.fala([['dorme','Zzz... terra à vista... zzz...'],['dorme','...não. Era a mesa.'],['jan','Tem uma chave no cinto dele.','foco']])}}else troca('dorme','dormeF','Pegar chave',()=>this.maoLeve());return L}
  if(this.passoH>0)troca('dalva','dalvaF','Pechinchar',()=>this.pechincha());
  if(this.passoH===3){const m=this.mapa;if(!v.bau)L.push({x:m.bauX-30,y:-58,t:this.temItem('chave')?'Abrir':'Forçar',f:()=>{this.cena=this.bau()}});if(!v.pista&&!m.E[2].feito)L.push({x:m.pistaX,y:-50,t:'Olhar',f:()=>{this.cena=this.pista()}})}return L},
 *pechincha(){yield this.fala([['jan','Dalva, um peixe por este barbante?','riso']]);const ok=yield*this.rola(4,0,'labia');this.viu.dalva=1;if(ok)this.viu.dalvaP=1;
  yield this.fala(ok?[['dalva','Barbante bom é difícil. Leva o peixe. E um caju, vai.']]:[['dalva','Por ISSO? Leva a cabeça e não conta para ninguém.'],['jan','Ela está sorrindo para mim.','susto']]);if(ok){this.pega('peixe');this.pega('caju')}else this.pega('cabeca');this.guarda()},
 *maoLeve(){this.procurando=this.t;const ok=yield*this.rola(4,0,'jeito');this.procurando=0;this.viu.dorme=1;yield this.fala(ok?[['jan','Dorme, dorme...','riso'],['dorme','Zzz... obrigado, mãe...']]:[['dorme','Hum? Não, mãe, essa é minha... zzz...'],['jan','Ele abraçou a chave. Deixa. Eu tenho braço.','foco']]);if(ok)this.pega('chave');this.guarda()},
 *bau(){const m=this.mapa,v=this.viu,ch=this.temItem('chave');this.h.lado=m.bauX>this.h.x?1:-1;let ok=ch;if(!ch){this.procurando=this.t;ok=yield*this.rola(5,v.bauN||0,'forca');this.procurando=0}
  if(!ok){v.bauN=(v.bauN||0)+1;this.guarda();yield this.fala([['jan',v.bauN>1?'A tampa mexeu. O meu ombro também.':'Nem mexeu. De novo.','forca']]);return}
  v.bau=1;if(ch)this.fi.bolsa=this.fi.bolsa.filter(b=>b.id!=='chave');this.som('quebra',.6);this.poeira(m.bauX,10,1.4);this.tremor=4;this.efeito('anel',m.bauX,-24,{d:.35,f:1.2});yield .5;
  yield this.fala([['jan',ch?'A chave do dorminhoco! Como ele perdeu um baú?':'Abriu! E eu nem precisei de chave.','riso'],['jan','Um colar, um coco e um bilhete sem nome.','foco']]);this.pega('colar');this.fi.veste='colar';this.pega('coco');this.pega('bilhete');this.guarda()},
 *pista(){this.procurando=this.t;const ok=yield*this.rola(4,0,'olho');this.procurando=0;this.viu.pista=ok?1:2;this.guarda();yield this.fala(ok?[['jan','Galho quebrado. Ainda está molhado.','foco'],['jan','Tem dois de tocaia ali na frente. Agora quem espera sou eu.','riso']]:[['jan','Folha. Folha. Folha com cara de folha.','calma'],['jan','Nada. Pode ir tranquila.','riso']])},
 bicho(x,f,n){V.bicho.call(this,x,f,n);if(this.luta?.e.id==='m2'&&this.luta.i===0&&this.viu.pista===1){this.gente.at(-1).pausa=3.6;if(!n)this.diz('Ela viu antes: eles demoram')}},
 // ---------- luta vencida também traz coisa de comer
 venceu(e){if(e.id==='arena'){this.ondaA=(this.ondaA||0)+1;this.arenaT=this.t+1.6;this.h.vida=this.h.max;this.ganha('corpo',2);this.guarda();return}const d={praia:'caju',m1:'coco',m2:'caju'}[e.id];if(d)this.pega(d);this.ganha('corpo',3);V.venceu.call(this,e)},
 // ---------- treino: espada emprestada, bichos sem fim. Só para testar: não anda a história nem dá experiência
 treinar(){if(!this.arena){if(!this.dentro&&this.passoH>=0&&this.paz)this.salvo=this.h.x;this.guarda()}this.arena=1;this.ondaA=0;Object.assign(this,{passoH:4,viu:{},potes:0,cena:null,conv:null,quadro:null,espera:0});this.aplica(5);this.salvo=FASE_X.praia+FASE_X.vila+900;this.h.vida=this.h.max;this.zerar()},
 sairTreino(){this.guarda();this.arena=0;this.h.vida=this.h.max;this.passoH=this.licao=this.mapa=this.salvo=this.semente=this.viu=undefined;this.zerar()},
 montaArena(){this.barco=null;this.cena=null;this.idade=1;this.h.arma='espada';this.h.x=this.salvo;this.mapa.E=[];this.arenaT=this.t+1.8;this.titulo={t:this.t,a:'Treino',b:'Só para testar, não dá experiência'}},
 passo(){V.passo.call(this);if(this.arena&&this.arenaT&&this.t>this.arenaT&&this.paz&&!this.luta&&this.h.vida>0){this.arenaT=0;const n=this.ondaA;this.mapa.E=[{id:'arena',x:this.h.x,calado:1,ondas:[n%3===2?[1,1]:[Math.min(3,1+n),0]]}]}
  const a=this.avisos[0];if(a&&this.paz&&!this.conv&&!this.quadro&&!this.dado&&!this.troca){a.t??=this.t;if(this.t-a.t>3)this.avisos.shift()}},
 // ---------- desenho: baú, dado, avisos e a linha de experiência
 cenario(x,X0,Y0,e,W,H){V.cenario.call(this,x,X0,Y0,e,W,H);const m=this.mapa;if(this.dentro||this.passoH<1||!m.bauX||this.arena)return;const I=ARTE.bau;if(m.bauX>X0-60&&m.bauX<X0+W/e+60){const c=this.viu.bau?1:0,k=50;x.fillStyle='rgba(40,18,10,.3)';x.beginPath();x.ellipse(m.bauX,CHAO-7,25,3.4,0,0,7);x.fill();x.drawImage(I,c*192,0,192,192,m.bauX-k/2,CHAO-4-k,k,k)}
  if(!this.viu.pista&&!m.E[2].feito){x.strokeStyle='rgba(60,34,18,.7)';x.lineWidth=1.5;const f=sorteio(3);for(let i=0;i<9;i++){const X=m.pistaX-40+i*11,Y=CHAO-6+f()*8;x.beginPath();x.moveTo(X,Y);x.lineTo(X+4,Y+2.4);x.lineTo(X+7,Y-.6);x.stroke()}}},
 barras(x,W,H){V.barras.call(this,x,W,H);x.setTransform(1,0,0,1,0,0);const u=H/390,g=this.ganho;
  if(g&&!this.paz&&this.t-g.t<1.8){const L=LIMITE[g.c],n=this.nivel(g.c),a=n?L[n-1]:0,k=n<L.length?(this.fi.xp[g.c]-a)/(L[n]-a):1,X=16*u,Y=49*u;x.globalAlpha=lim((1.8-this.t+g.t)*3,0,1);x.fillStyle=TINTAM;x.fillRect(X-2*u,Y-2*u,104*u,9*u);x.fillStyle='#5fe3b0';x.fillRect(X,Y,100*u*k,5*u);x.font=`700 ${10*u}px Painel,system-ui`;x.lineWidth=3*u;x.strokeStyle='#fff8e6';x.fillStyle=TINTAM;x.strokeText(ESCOLA[g.c].n,X+108*u,Y+6*u);x.fillText(ESCOLA[g.c].n,X+108*u,Y+6*u);x.globalAlpha=1}
  const a=this.avisos[0];if(a?.t!==undefined&&this.paz&&!this.conv&&!this.quadro&&!this.dado){const q=this.t-a.t,z=H*.13,o=lim(q*5,0,1)*lim((3-q)*4,0,1);x.globalAlpha=o;x.font=`900 ${H*.046}px Painel,system-ui`;const w1=x.measureText(a.n).width;x.font=`700 ${H*.034}px Painel,system-ui`;const w=z+Math.max(w1,x.measureText(a.d).width,x.measureText(a.s).width)+H*.07,X=W/2-w/2,Y=H*.135-(1-JEITO.r(lim(q*4,0,1)))*H*.05,I=ARTE[a.f];x.fillStyle='#17110ff0';x.strokeStyle='#e9c98a';x.lineWidth=H*.005;x.beginPath();x.roundRect(X,Y,w,H*.17,H*.025);x.fill();x.stroke();
   if(a.f==='itens'){x.fillStyle='#efe3c4';x.fillRect(X+H*.017,Y+H*.022,z-H*.004,z-H*.004);x.drawImage(I,a.i%4*192,(a.i/4|0)*192,192,192,X+H*.022,Y+H*.027,z-H*.014,z-H*.014)}else x.drawImage(I,a.i%5*I.width/5,(a.i/5|0)*I.height/2,I.width/5,I.height/2,X+H*.015,Y+H*.02,z,z);x.fillStyle='#5fe3b0';x.fillText(a.s,X+z+H*.035,Y+H*.043);x.fillStyle='#e9d9ac';x.fillText(a.d,X+z+H*.035,Y+H*.146);x.font=`900 ${H*.046}px Painel,system-ui`;x.fillStyle='#fff8e6';x.fillText(a.n,X+z+H*.035,Y+H*.097);x.globalAlpha=1}
  if(this.dado)this.pintaDado(x,W,H)},
 pintaDado(x,W,H){const d=this.dado,A=ATR[d.atr],u=this.t-d.t,k=JEITO.r(lim(u*5,0,1)),s=H*.2,rola=u<.95,q=lim(u/.95,0,1),n=rola?1+((u*17|0)*5+d.n)%6:d.n,Y=H*.36-Math.abs(S_(q*Math.PI*2.5))*H*.12*(1-q);x.fillStyle='rgba(23,17,15,.5)';x.fillRect(0,0,W,H);
  x.save();x.translate(W/2-(1-q)*H*.3,Y);x.rotate((1-q)**2*-9);x.scale(k,k);x.beginPath();x.roundRect(-s/2+s*.05,-s/2+s*.09,s,s,s*.2);x.fillStyle=TINTAM;x.fill();x.beginPath();x.roundRect(-s/2,-s/2,s,s,s*.2);x.fillStyle=rola?'#fff3d6':d.ok?'#ffd35c':'#f0dcc0';x.fill();x.lineWidth=s*.055;x.strokeStyle=TINTAM;x.stroke();x.fillStyle=TINTAM;const o=s*.26;for(const[a,b]of{1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n]){x.beginPath();x.arc(a*o,b*o,s*.085,0,7);x.fill()}x.restore();
  this.letra(x,'Teste de '+A.n,W/2,H*.17,H*.06,'#8fdcd2');const p=[`${d.n}`,...(d.a?[`${d.a} de ${A.n}`]:[]),...(d.extra?[`${d.extra} de insistir`]:[])],T=d.n+d.a+d.extra;if(!rola){this.letra(x,p.length>1?`${p.join(' + ')} = ${T}`:p[0],W/2,H*.57,H*.06);this.letra(x,d.ok?A.ok:`Precisava de ${d.alvo}`,W/2,H*.655,H*.055,d.ok?'#ffd35c':'#ffb59a')}else this.letra(x,`Precisa de ${d.alvo} ou mais`,W/2,H*.57,H*.045)}});
}
// ---------- menu de pausa: quatro abas numa tela. Para o jogo enquanto está aberto
// combos: os que ela sabe primeiro, depois os que a proficiência abre, com o que falta
const golpesHtml=jogo=>{const s=new Set(jogo.sei()),falta=jogo.tem?LICOES.length-jogo.licao:0,seta=c=>`<div class="g${s.has(c)?'':' fora'}"><span>${c.n}<small>${s.has(c)?c.ar?'No ar':c.a?'Espada':'Mãos':`Abre com ${ESCOLA[c.pr[0]].n} nível ${c.pr[1]}`}</small></span><div>${[...c.s.replace(/_(.)/g,(m,k)=>k.toLowerCase())].map(k=>{const K=k.toUpperCase();return`<i class="t ${c.a&&K==='J'?'F':K}${k!==K?' anel':''}"></i>`}).join('')}</div></div>`;
 return`<p>Botão com anel: solta tudo, espera o anel encher e bate.</p>`+COMBOS.filter(c=>s.has(c)).map(seta).join('')+(jogo.fi?COMBOS.filter(c=>c.pr&&!s.has(c)).map(seta).join(''):'')+(jogo.tem?LICOES.slice(0,jogo.licao).filter(l=>typeof l!=='string').map(l=>`<div class="g"><span>${l[1]}<small>${l[2]}</small></span><div><i class="t" style="background-position:${ICONE[l[3]]%5*25}% ${(ICONE[l[3]]/5|0)*100}%"></i></div></div>`).join('')+(falta?`<p>Faltam ${falta} da história.</p>`:'')+'<p class="fz"><button class="zera">Começar do zero</button></p>':'')};
