// Poses por alvo: onde está o quadril, o quanto inclina, onde vão as mãos e os pés. O esqueleto resolve o resto.
// x,y quadril · inc inclinação · cab cabeça · tor giro do tronco · m* mão de perto · l* mão de longe · p* pé de perto · f* pé de longe
const PH={
 guarda:{x:-10,y:-520,inc:.14,cab:0,tor:0,mx:205,my:-672,ma:-.1,ms:1,lx:352,ly:-705,la:-.15,ls:1,px:230,py:-118,pa:0,fx:-215,fy:-178,fa:.42,cara:'foco'}};
const pose=(b,o)=>({...PH[b],...o});
Object.assign(PH,{
 armaSoco:pose('guarda',{x:-112,y:-448,inc:-.13,tor:-.95,cab:.1,lx:10,ly:-625,la:.2,mx:120,my:-735,px:170,fx:-265,fy:-122,fa:.05,cara:'foco'}),
 soco:pose('guarda',{el:1.1,x:122,y:-462,inc:.32,tor:1.15,cab:-.12,lx:700,ly:-706,la:0,mx:70,my:-600,ma:-.3,px:352,fx:-262,fy:-160,fa:.5,cara:'foco'}),
 armaCruz:pose('guarda',{x:-88,y:-438,inc:.04,tor:-1.35,cab:-.02,mx:-255,my:-700,ma:.3,ms:1,lx:270,ly:-660,px:210,fx:-240,fy:-125,fa:.05,cara:'grito'}),
 cruzado:pose('guarda',{x:134,y:-456,inc:.34,tor:1.2,cab:-.16,em:1.24,mx:690,my:-740,ma:0,ms:1,lx:210,ly:-560,px:372,fx:-250,fy:-172,fa:.55,cara:'grito'}),
 joelho:pose('guarda',{x:-14,y:-540,inc:.06,tor:-.7,cab:0,mx:60,my:-640,lx:330,ly:-780,px:190,py:-390,pa:.35,fx:-20,fy:-118,fa:0,cara:'foco'}),
 chute:pose('guarda',{ep:1.32,x:10,y:-572,inc:-.6,tor:.3,cab:.42,mx:-330,my:-560,ma:-.4,lx:130,ly:-860,la:-.3,px:575,py:-800,pa:-1.0,fx:26,fy:-140,fa:.22,cara:'grito'}),
 // a volta não refaz o caminho da ida: o golpe passa, o peso cai na frente e só depois a guarda fecha
 segueSoco:pose('guarda',{x:66,y:-470,inc:.24,tor:.5,cab:-.1,lx:430,ly:-560,la:.35,mx:150,my:-700,px:330,fx:-225,fy:-140,fa:.3,cara:'foco'}),
 segueCruz:pose('guarda',{x:104,y:-438,inc:.4,tor:1.3,cab:-.22,mx:400,my:-500,ma:.6,lx:130,ly:-690,px:372,fx:-190,fy:-165,fa:.5,cara:'foco'}),
 segueAlto:pose('guarda',{x:50,y:-545,inc:.02,tor:.7,cab:.05,mx:250,my:-900,ma:-1.5,lx:120,ly:-660,px:230,fx:-180,fy:-140,fa:.3,cara:'foco'}),
 segueDois:pose('guarda',{x:80,y:-425,inc:.42,tor:.2,cab:-.2,mx:380,my:-450,ma:.5,lx:420,ly:-540,la:.5,px:385,fx:-240,fy:-145,fa:.4,cara:'foco'}),
 segueChute:pose('guarda',{x:70,y:-478,inc:.2,tor:.55,cab:-.08,mx:-60,my:-600,ma:.2,lx:330,ly:-700,px:350,py:-150,pa:-.18,fx:-130,fy:-165,fa:.5,cara:'foco'}),
 desvia:pose('guarda',{x:-80,y:-455,inc:-.42,tor:.2,cab:.18,mx:10,my:-560,ma:-.6,lx:190,ly:-700,la:-.5,px:190,fx:-230,fy:-120,fa:0,aberta:1,cara:'susto'}),
 dor:pose('guarda',{x:-90,y:-500,inc:-.35,tor:-.2,cab:-.22,mx:-140,my:-560,ma:.2,lx:210,ly:-560,px:150,fx:-240,fy:-125,fa:0,aberta:1,cara:'dor'}),
 agacha:pose('guarda',{x:-40,y:-360,inc:.42,tor:-.5,cab:-.22,mx:-180,my:-470,ma:.2,lx:300,ly:-560,px:210,fx:-270,fy:-150,fa:.4,cara:'foco'}),
 pulo:pose('guarda',{x:0,y:-600,inc:.1,cab:-.05,mx:-170,my:-690,lx:300,ly:-820,px:150,py:-330,pa:.3,fx:-150,fy:-260,fa:.7,cara:'foco'}),
 vence:pose('guarda',{x:0,y:-572,inc:-.04,tor:.2,cab:-.04,mx:-86,my:-560,ma:.9,ms:1,lx:300,ly:-1130,la:0,ls:1,px:80,fx:-80,fy:-118,fa:0,cara:'riso'})});
const corrida=f=>{const T=Math.PI*2,pe=u=>{u=((u%1)+1)%1;if(u<.45){const k=u/.45;return[KIT.mx(230,-250,k),-118-Math.max(0,k-.65)*110,Math.max(0,k-.6)*1.3]}const k=(u-.45)/.55;return[KIT.mx(-250,230,k*k*(3-2*k)),-157-Math.sin(k*3.14)*230,.52+Math.sin(k*3.14)*.65-k*.75]},a=pe(f),b=pe(f+.5),s=Math.cos(f*T);return pose('guarda',{x:0,y:-520-Math.abs(Math.sin(f*T+.5))*26,inc:.3,cab:-.14,tor:-s*.5,mx:20-s*190,my:-600-Math.abs(s)*50,ma:-.2,lx:130+s*190,ly:-610-Math.abs(s)*50,px:a[0],py:a[1],pa:a[2],fx:b[0],fy:b[1],fa:b[2],cara:'foco'})};
const mescla=(a,b,k)=>{const o={};for(const n in b)o[n]=typeof b[n]==='number'?KIT.mx(a[n]??(n==='aberta'||n==='tras'?0:b[n]),b[n],k):k>.35?b[n]:a[n];for(const n of['em','el','ep']){const u=a[n]??1,v=b[n]??1;if(u!==1||v!==1)o[n]=KIT.mx(u,v,k)}for(const n of['aberta','tras','giro','desce','arma']){if(b[n]===undefined&&a[n]!==undefined)o[n]=a[n]*(1-k);else if(b[n]!==undefined&&a[n]===undefined)o[n]=b[n]*k};return o};

PH.voa=pose('dor',{giro:-.75,desce:120,x:0,y:-520,inc:.1,cab:.1,px:210,py:-250,pa:-.3,fx:60,fy:-150,lx:300,ly:-800,mx:120,my:-820,cara:'grito'});
PH.caido=pose('dor',{giro:-1.52,desce:402,x:0,y:-520,inc:.02,cab:-.05,px:120,py:-118,pa:-.2,fx:-20,fy:-110,lx:190,ly:-640,mx:-20,my:-430,cara:'dor'});
PH.empurrao=pose('cruzado',{lx:560,ly:-650,mx:590,my:-700,aberta:1});
const PM={guarda:{x:0,y:-400,inc:.04,cab:0,tor:0,mx:150,my:-440,ma:-.2,ms:1,lx:285,ly:-610,la:-.3,ls:1,px:150,py:-88,pa:0,fx:-140,fy:-88,fa:0,arma:-.3,vara:1,cara:'foco'}};const pm=o=>({...PM.guarda,...o});
Object.assign(PM,{ergue:pm({x:-40,y:-410,inc:-.2,cab:.12,tor:-.5,mx:-225,my:-880,ma:-.2,ms:-1,arma:-2.2,lx:230,ly:-520,cara:'forca'}),desce:pm({x:70,y:-345,inc:.55,cab:-.25,tor:.8,mx:380,my:-330,ma:.1,arma:.4,lx:330,ly:-390,px:230,fx:-190,fy:-100,fa:.15,cara:'forca'}),
 cabeca:pm({arma:2.3,x:-60,y:-400,inc:-.4,cab:-.25,mx:-210,my:-480,lx:190,ly:-720,la:-.5,aberta:1,px:110,py:-150,pa:-.35,fx:-160,cara:'grito'}),barriga:pm({arma:1.7,x:-50,y:-370,inc:.5,cab:.12,mx:-90,my:-350,lx:120,ly:-440,la:.4,px:140,fx:-160,cara:'dor'}),
 voa:pm({arma:2.4,giro:-.62,desce:60,inc:-.25,cab:-.3,mx:210,my:-640,ma:.2,lx:400,ly:-640,la:0,aberta:1,px:330,py:-300,pa:-.6,fx:240,fy:-150,fa:-.3,cara:'dor'}),caido:pm({arma:1.2,giro:-1.5,desce:268,inc:0,cab:-.1,mx:-60,my:-300,lx:200,ly:-560,aberta:1,px:120,py:-80,fx:-40,fy:-60,cara:'dor'})});
const andaM=f=>{const s=Math.sin(f*6.283),c=Math.cos(f*6.283);return pm({y:-398-Math.abs(s)*14,inc:.1,tor:s*.3,px:c*150,py:-88-Math.max(0,-s)*70,pa:Math.max(0,-s)*.3,fx:-c*150,fy:-88-Math.max(0,s)*70,fa:Math.max(0,s)*.3,mx:120+c*-40,lx:270+c*50,ly:-600})};
// trilhas: [até quando, pose, jeito de chegar]; a primeira parte sempre da pose em que o corpo já estava
const TH={parado:[[.13,'guarda']],freia:[[.08,'agacha',.35],[.3,'guarda']],s1:[[.075,'armaSoco'],[.098,'soco',2],[.2,'soco'],[.36,'guarda']],s2:[[.09,'armaCruz'],[.118,'cruzado',2],[.26,'cruzado'],[.44,'guarda']],s3:[[.12,'joelho'],[.176,'chute',2],[.36,'chute'],[.5,'joelho'],[.7,'guarda']],s3c:[[.06,'joelho'],[.106,'chute',2],[.32,'chute'],[.45,'joelho'],[.62,'guarda']],empurra:[[.15,'agacha'],[.19,'empurrao',2],[.32,'empurrao'],[.42,'guarda']],carga:[[.22,'agacha']],esquiva:[[.075,'desvia'],[.34,'desvia'],[.5,'guarda']],dor:[[.04,'dor',2],[.18,'dor'],[.42,'guarda']],voa:[[.09,'voa']],pulo:[[.12,'pulo']],pousa:[[.05,'agacha',.6],[.22,'guarda']],vence:[[.12,'agacha',.5],[.34,'vence']],caido:[[.07,'caido'],[.48,'caido'],[.8,'agacha']],desmaia:[[.1,'caido']]};
const TM={parado:[[.16,'guarda']],sabre:[[.2,'ergue'],[.46,'ergue'],[.505,'desce',2],[.72,'desce'],[.95,'guarda']],dor:[[.04,'cabeca',2],[.2,'cabeca'],[.5,'guarda']],dor2:[[.04,'barriga',2],[.24,'barriga'],[.5,'guarda']],voa:[[.08,'voa',2]],caido:[[.08,'caido'],[.48,'caido'],[.85,'barriga']],desmaia:[[.1,'caido']]};
// Como uma pose vira a outra: o quadril sai primeiro, o tronco vem atrás, a mão chega por último e em curva; pé que muda de lugar dá passo
const ORD={x:1.55,y:1.55,inc:1.3,tor:1.35,cab:.92,px:1.4,py:1.4,pa:1.4,fx:1.4,fy:1.4,fa:1.4};
const chega=(a,b,u,j)=>{const cv=v=>{v=Math.min(1,v);return j===2?v*v:j===3?v*v*(3-2*v):1-(1-v)**3},o=mescla(a,b,cv(u));for(const n in ORD)if(typeof a[n]==='number'&&typeof b[n]==='number')o[n]=KIT.mx(a[n],b[n],cv(u*ORD[n]));
 const S=Math.sin(Math.PI*cv(u));for(const[X,Y]of[['mx','my'],['lx','ly']]){const dx=b[X]-a[X],dy=b[Y]-a[Y],l=Math.hypot(dx,dy);if(!(l>90))continue;const g=(dx>=0?1:-1)*S*Math.min(110,l*.17);o[X]+=dy/l*g;o[Y]-=dx/l*g}
 for(const[X,Y]of[['px','py'],['fx','fy']]){const d=Math.abs(b[X]-a[X]);if(d>34&&a[Y]>-190&&b[Y]>-190)o[Y]-=Math.sin(Math.PI*Math.min(1,u*1.4))*Math.min(62,d*.34)}return o};
// pose segurada continua viva: passa um pouco do ponto e assenta
const segura=(a,b,u)=>{const o={...b},g=Math.sin(Math.PI*Math.sqrt(u))*.12;for(const n of['x','y','inc','tor','cab','mx','my','lx','ly'])if(typeof a[n]==='number'&&typeof b[n]==='number')o[n]=b[n]+(b[n]-a[n])*g*(n==='cab'?1.6:1);return o};
// virar: o corpo começa de onde estava, espelhado, e gira até o lado novo
const espelha=p=>{const o={...p};for(const n of['x','mx','lx','px','fx','inc','tor'])if(typeof o[n]==='number')o[n]=-o[n];return o};
// a pose de agora, para herói (eu) ou marujo; fica viva entre uma ação e outra
const poseDe=(q,eu)=>{const L=q.lado,ig=q.idade||0;if(q.kL!==undefined&&q.kL!==L&&q.kP&&!/^(voa|caido|desmaia|dor)/.test(q.est)){q.kM=espelha(q.kP);q.kG=ig;if(q.mola)for(const n of['x','mx','lx','inc','tor'])if(q.mola[n])q.mola[n]=[-q.mola[n][0],-q.mola[n][1]]}q.kL=L;let r=poseBase(q,eu);if(q.kM){const w=(ig-q.kG)/.1;if(w>=0&&w<1&&q.idade)r=mescla(q.kM,r,.34+.66*w*(2-w));else q.kM=null}return q.kP=r};
const poseBase=(q,eu)=>{let E=q.est;const P=eu?PH:PM;if(!eu&&E==='dor'&&q.qualDor)E='dor2';if(q.kE!==E||q.t<q.kT-1e-6){q.k0=q.kP||P.guarda;q.kE=E}q.kT=q.t;let r;
 const esp=eu&&q.arma==='espada',nm=n=>esp&&COM_ESPADA[n]||n;if(eu&&E==='pulo'&&q.vy>60)E='cai';if(eu&&E==='defesa')E=esp?'defesaE':q.cob?'defesaC':'defesa';if(eu&&E==='esquiva'&&q.dir===q.lado)E='avanca';if(E!==q.kV){q.kV=E;q.k0=q.kP||P.guarda;q.kI=q.t}if(E==='corre')r=mescla(q.k0,eu?corridaN(q.fase,Math.min(1,Math.abs(q.vx)/190)):passoM(q.fase),Math.min(1,q.t/.12));else{const T=(eu?TH:TM)[q.tm&&q.tm[E]||E]||[[.13,'guarda']];const qt=E==='cai'?q.t-q.kI:q.t;let a=q.k0,ap=a,t0=0;r=P[nm(T.at(-1)[1])];if((E==='caido'||E==='desmaia')&&q.vida<=0)r=P.caido;else for(const[t1,n,j=1]of T){let b=P[nm(n)];if(j<1)b=mescla(P.guarda,b,j);if(qt<t1){const u=Math.max(0,(qt-t0)/(t1-t0));r=/^(dor|voa)/.test(E)&&t0===0?mescla(a,b,.7+.3*u):a===b&&t0?segura(ap,b,u):chega(a,b,u,j);q.kJ=j;break}q.kJ=0;if(a!==b)ap=a;a=b;t0=t1}}return q.kP=r};
