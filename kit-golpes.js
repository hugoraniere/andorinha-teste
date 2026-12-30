// Golpes, defesas, espada e forças: cada um é pose + trilha. Mesmas medidas de kit-pose.js.
// ---------- corrida e passo: caminho do pé por fase (0 = pé toca na frente), com apoio, empurrão e voo
const CAMINHO=(K,u)=>{u=((u%1)+1)%1;const n=K.length;let i=n-1;while(i>0&&K[i][0]>u)i--;const at=j=>{const q=K[((j%n)+n)%n],w=Math.floor(j/n);return[q[0]+w,q[1],q[2],q[3]]},a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),t=(u-b[0])/(c[0]-b[0]);return[1,2,3].map(z=>{const m1=(c[z]-a[z])/(c[0]-a[0])*(c[0]-b[0]),m2=(d[z]-b[z])/(d[0]-b[0])*(c[0]-b[0]),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*b[z]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*c[z]+(t3-t2)*m2})};
const PASSOH=[[0,225,-132,-.22],[.09,118,-118,0],[.21,-25,-118,.02],[.33,-190,-150,.6],[.43,-275,-255,1.2],[.56,-170,-375,1.45],[.69,60,-385,.95],[.82,235,-300,.25],[.92,275,-195,-.2]];
const PASSOM=[[0,165,-98,-.25],[.12,85,-88,0],[.27,-35,-88,0],[.42,-165,-115,.55],[.55,-170,-200,.95],[.7,0,-215,.6],[.86,150,-160,.05]];
const corridaN=(f,forca=1)=>{const a=CAMINHO(PASSOH,f),b=CAMINHO(PASSOH,f+.5),T=Math.PI*2,s=Math.cos((f-.03)*T),fr=v=>Math.max(0,v);return pose('guarda',{x:10,y:-512+26*Math.cos((f-.1)*T*2),inc:.2+.16*forca,cab:-.16-.04*Math.cos((f-.2)*T*2),tor:-s*.85,mx:85-s*225,my:-640-fr(-s)*45+fr(s)*20,ma:-.15,lx:150+s*215,ly:-660-fr(s)*160+fr(-s)*30,la:-.15,px:a[0],py:a[1],pa:a[2],fx:b[0],fy:b[1],fa:b[2],arma:.35+s*.25,cara:'foco'})};
const passoM=f=>{const a=CAMINHO(PASSOM,f),b=CAMINHO(PASSOM,f+.5),T=Math.PI*2,s=Math.cos((f-.04)*T);return pm({x:6,y:-392+13*Math.cos((f-.12)*T*2),inc:.16,cab:-.06,tor:-s*.6,px:a[0],py:a[1],pa:a[2],fx:b[0],fy:b[1],fa:b[2],mx:110-s*110,my:-450-Math.abs(s)*20,lx:215+s*110,ly:-570-Math.max(0,s)*60,arma:-.35+s*.22})};
Object.assign(PH,{
 // chutes
 armaCima:pose('guarda',{x:-30,y:-430,inc:.2,tor:-.5,cab:-.1,mx:-120,my:-560,lx:300,ly:-640,px:60,py:-118,fx:-170,fy:-125,fa:.1}),
 chuteCima:pose('guarda',{ep:1.28,x:-30,y:-565,inc:-.78,tor:.3,cab:.5,mx:-400,my:-520,ma:-.4,lx:-20,ly:-900,la:-.3,px:235,py:-1075,pa:-1.6,fx:-20,fy:-118,fa:0,cara:'grito'}),
 armaBaixo:pose('guarda',{x:-50,y:-370,inc:.35,tor:-.6,cab:-.2,mx:-190,my:-480,lx:230,ly:-420,px:120,fx:-220,fy:-140,fa:.3}),
 rasteira:pose('guarda',{ep:1.24,x:-90,y:-285,inc:-.12,tor:.5,cab:.05,mx:-330,my:-560,ma:-.3,lx:-190,ly:-190,la:1,px:500,py:-122,pa:-.35,fx:-120,fy:-118,fa:.1,cara:'foco'}),
 chuteReto:pose('guarda',{ep:1.26,x:0,y:-540,inc:-.34,tor:.4,cab:.18,mx:-250,my:-580,ma:-.3,lx:200,ly:-790,px:600,py:-590,pa:-1.15,fx:-60,fy:-118,fa:0,cara:'foco'}),
 // no ar
 sobe:pose('guarda',{x:0,y:-590,inc:.12,cab:-.12,mx:-200,my:-560,lx:270,ly:-960,la:-.2,px:170,py:-400,pa:.35,fx:-120,fy:-170,fa:1.0}),
 cai:pose('guarda',{x:0,y:-570,inc:.05,cab:.1,mx:-230,my:-850,ma:-.2,lx:330,ly:-830,la:-.2,px:150,py:-240,pa:.1,fx:-160,fy:-300,fa:.8}),
 arArma:pose('guarda',{x:-20,y:-590,inc:-.05,tor:-.7,mx:-220,my:-740,lx:260,ly:-700,px:180,py:-430,pa:.4,fx:-90,fy:-330,fa:1}),
 arSoco:pose('guarda',{em:1.18,x:20,y:-590,inc:.42,tor:1,cab:-.18,mx:590,my:-610,ma:0,lx:180,ly:-590,px:60,py:-330,pa:.8,fx:-250,fy:-330,fa:1.3,cara:'grito'}),
 arChute:pose('guarda',{ep:1.24,x:0,y:-600,inc:-.42,tor:.3,cab:.25,mx:-290,my:-650,ma:-.3,lx:190,ly:-880,la:-.3,px:590,py:-540,pa:-1.2,fx:20,fy:-330,fa:.9,cara:'grito'}),
 arCima:pose('guarda',{ep:1.24,x:0,y:-600,inc:-1.02,tor:.2,cab:.6,mx:-420,my:-500,lx:-90,ly:-930,px:170,py:-1120,pa:-1.75,fx:210,fy:-420,fa:.2,cara:'grito'}),
 mergulho:pose('guarda',{ep:1.2,x:-30,y:-600,inc:-.2,tor:.2,cab:.28,mx:-300,my:-840,ma:-.4,lx:210,ly:-1010,la:-.3,px:215,py:-90,pa:.45,fx:60,fy:-400,fa:.6,cara:'grito'}),
 crava:pose('guarda',{x:0,y:-330,inc:.4,tor:.4,cab:-.25,mx:-190,my:-620,lx:250,ly:-190,la:.3,px:230,fx:-210,fy:-140,fa:.4,cara:'foco'}),
 avanca:pose('guarda',{x:60,y:-420,inc:.62,tor:.5,cab:-.4,mx:-210,my:-560,ma:.2,lx:330,ly:-560,px:300,fx:-330,fy:-150,fa:.7}),
 // defesa de braço nu: encolhe e cobre o rosto. Com Cobre: firme, antebraços à frente
 defesa:pose('guarda',{x:-60,y:-455,inc:.16,tor:-.1,cab:.06,mx:265,my:-815,ma:0,lx:345,ly:-880,la:0,px:180,fx:-250,fy:-125,fa:.05,cara:'dor'}),
 defesaC:pose('guarda',{x:-20,y:-450,inc:.1,tor:.35,cab:-.06,mx:340,my:-740,ma:0,lx:330,ly:-880,la:0,px:270,fx:-270,fy:-122,fa:.03,cara:'foco'}),
 aparo:pose('guarda',{em:1.08,x:30,y:-490,inc:.1,tor:.9,cab:-.05,mx:430,my:-960,ma:.1,lx:180,ly:-620,px:260,fx:-240,fy:-140,fa:.3,cara:'grito'}),
 quebrada:pose('dor',{x:-110,y:-440,inc:-.5,cab:-.3,mx:-330,my:-760,lx:240,ly:-900,la:-.4,cara:'dor'}),
 // forças
 fecha:pose('guarda',{x:-10,y:-470,inc:.1,tor:.2,cab:.05,mx:235,my:-690,ma:0,lx:300,ly:-690,la:0,px:220,fx:-250,fy:-122,fa:.03,cara:'grito'}),
 escuta:pose('guarda',{x:-20,y:-535,inc:0,tor:.1,cab:.12,mx:-130,my:-520,ma:.4,lx:345,ly:-600,la:-.2,aberta:1,px:130,fx:-150,fy:-118,fa:0,cara:'foco'}),
 calmaA:pose('guarda',{x:0,y:-592,inc:-.03,tor:.1,cab:-.05,mx:-120,my:-520,ma:.5,lx:290,ly:-1070,la:0,aberta:1,px:90,fx:-90,fy:-118,fa:0,cara:'foco'}),
 calmaB:pose('guarda',{x:0,y:-590,inc:.02,tor:.2,cab:.02,mx:-130,my:-510,ma:.5,lx:400,ly:-560,la:.5,aberta:1,px:90,fx:-90,fy:-118,fa:0,cara:'foco'}),
 // espada: arma = ângulo da lâmina no mundo (0 para a frente, negativo para cima)
 guardaE:pose('guarda',{x:-10,y:-505,inc:.1,tor:.2,mx:300,my:-610,ma:0,lx:-60,ly:-590,la:.2,arma:-.72,px:235,fx:-235,fy:-165,fa:.4}),
 ergueE:pose('guarda',{x:-50,y:-515,inc:-.12,tor:-.9,cab:.06,mx:-120,my:-1000,arma:-2.5,lx:310,ly:-690,px:200,fx:-250,fy:-122,fa:.05}),
 corteE:pose('guarda',{em:1.12,x:80,y:-470,inc:.34,tor:1,cab:-.16,mx:500,my:-500,arma:.62,lx:-120,ly:-640,px:320,fx:-280,fy:-165,fa:.55,cara:'grito'}),
 voltaE:pose('guarda',{x:10,y:-450,inc:.3,tor:-.2,cab:-.12,mx:-90,my:-475,arma:2.72,lx:300,ly:-650,px:250,fx:-250,fy:-135,fa:.2}),
 sobeE:pose('guarda',{em:1.12,x:70,y:-510,inc:-.02,tor:1,cab:0,mx:470,my:-900,arma:-.62,lx:-170,ly:-600,px:300,fx:-270,fy:-160,fa:.5,cara:'grito'}),
 puxaE:pose('guarda',{x:-80,y:-460,inc:.06,tor:-1,cab:0,mx:-190,my:-700,arma:-.04,lx:330,ly:-720,la:0,aberta:1,px:190,fx:-280,fy:-122,fa:.05}),
 furaE:pose('guarda',{em:1.2,x:140,y:-430,inc:.36,tor:1,cab:-.2,mx:680,my:-690,arma:0,lx:-190,ly:-700,px:440,fx:-300,fy:-175,fa:.7,cara:'grito'}),
 baixaE:pose('guarda',{x:-10,y:-400,inc:.38,tor:-.3,cab:-.2,mx:60,my:-425,arma:.72,lx:260,ly:-600,px:200,fx:-230,fy:-125,fa:.1}),
 altoE:pose('guarda',{em:1.12,x:30,y:-570,inc:-.16,tor:.9,cab:.12,mx:370,my:-1080,arma:-1.3,lx:-210,ly:-620,px:200,fx:-140,fy:-165,fa:.4,cara:'grito'}),
 arErgueE:pose('guarda',{x:-10,y:-595,inc:-.1,tor:-.9,mx:-130,my:-980,arma:-2.4,lx:290,ly:-780,px:170,py:-400,pa:.4,fx:-140,fy:-300,fa:1}),
 arCorteE:pose('guarda',{em:1.12,x:20,y:-590,inc:.46,tor:1,cab:-.24,mx:460,my:-470,arma:.8,lx:-150,ly:-760,px:80,py:-340,pa:.7,fx:-260,fy:-330,fa:1.2,cara:'grito'}),
 fincaE:pose('guarda',{x:0,y:-600,inc:.3,tor:.6,cab:-.12,mx:250,my:-470,arma:1.5,lx:200,ly:-600,px:-10,py:-370,pa:.9,fx:-200,fy:-390,fa:1.3,cara:'grito'}),
 cravaE:pose('guarda',{x:0,y:-340,inc:.42,tor:.6,cab:-.2,mx:300,my:-430,arma:1.5,lx:200,ly:-500,px:200,fx:-230,fy:-140,fa:.4,cara:'foco'}),
 defesaE:pose('guarda',{x:-50,y:-465,inc:.08,tor:.4,mx:270,my:-560,ma:0,arma:-1.25,lx:330,ly:-820,la:-.4,aberta:1,px:200,fx:-260,fy:-122,fa:.04}),
 aparoE:pose('guarda',{em:1.05,x:30,y:-490,inc:.06,tor:.9,mx:400,my:-860,arma:-1.0,lx:-160,ly:-600,px:260,fx:-240,fy:-140,fa:.3,cara:'grito'})});
Object.assign(PM,{bloco:pm({x:-30,y:-385,inc:-.05,tor:.4,mx:225,my:-560,arma:-1.35,lx:310,ly:-650,px:140,fx:-190,cara:'forca'}),tonto:pm({x:-50,y:-375,inc:-.2,cab:.3,mx:-60,my:-330,arma:1.9,lx:180,ly:-360,aberta:1,px:120,py:-88,fx:-170,cara:'dor'})});
// golpes de combo, com nome comum: cotovelo, gancho, dois punhos, joelhada, chute alto, chute rodado, calcanhar
Object.assign(PH,{
 armaCotov:pose('guarda',{x:-40,y:-470,inc:.02,tor:-.8,cab:0,mx:-150,my:-690,lx:300,ly:-740,px:210,fx:-240,fy:-125,fa:.05}),
 cotovelo:pose('guarda',{x:130,y:-455,inc:.3,tor:1.1,cab:-.08,mx:70,my:-880,ma:-.9,lx:-40,ly:-560,px:330,fx:-260,fy:-165,fa:.55,cara:'grito'}),
 armaGancho:pose('guarda',{x:-20,y:-375,inc:.42,tor:-.8,cab:-.2,mx:-40,my:-360,ma:.3,lx:310,ly:-640,px:220,fx:-230,fy:-130,fa:.1}),
 gancho:pose('guarda',{em:1.24,x:90,y:-590,inc:-.12,tor:1,cab:.26,mx:475,my:-1075,ma:-1.2,lx:-130,ly:-600,px:180,fx:-150,fy:-185,fa:.55,cara:'grito'}),
 armaPunhos:pose('guarda',{x:-90,y:-425,inc:.16,tor:-.5,cab:-.06,mx:-330,my:-560,ma:.5,lx:-250,ly:-470,px:170,fx:-290,fy:-122,fa:.05,cara:'foco'}),
 punhos:pose('guarda',{em:1.2,el:1.2,x:130,y:-420,inc:.44,tor:.4,cab:-.24,mx:660,my:-600,ma:0,lx:660,ly:-740,la:0,px:400,fx:-310,fy:-170,fa:.65,cara:'grito'}),
 joelhada:pose('guarda',{ep:1.16,x:90,y:-590,inc:-.3,tor:.4,cab:.16,mx:-190,my:-560,ma:.2,lx:210,ly:-850,la:-.3,px:300,py:-500,pa:.55,fx:-90,fy:-175,fa:.8,cara:'grito'}),
 armaAlto:pose('guarda',{x:-20,y:-540,inc:-.1,tor:-.7,cab:.05,mx:-160,my:-730,lx:290,ly:-690,px:130,py:-420,pa:.5,fx:-40,fy:-118,fa:0}),
 alto:pose('guarda',{ep:1.34,x:-50,y:-572,inc:-.82,tor:.5,cab:.55,mx:-380,my:-470,ma:-.4,lx:60,ly:-820,la:-.3,px:470,py:-960,pa:-1.2,fx:-20,fy:-118,fa:0,cara:'grito'}),
 armaGiro:pose('guarda',{x:20,y:-470,inc:.3,tor:-1.3,cab:-.1,mx:60,my:-620,lx:-160,ly:-640,px:140,fx:-60,fy:-240,fa:.7}),
 giro:pose('guarda',{ep:1.36,x:-70,y:-520,inc:-1.02,tor:-.6,cab:.62,mx:-430,my:-560,ma:-.4,lx:-330,ly:-420,la:.4,px:640,py:-640,pa:-1.45,fx:-30,fy:-118,fa:0,cara:'grito'}),
 armaCalc:pose('guarda',{ep:1.22,x:-20,y:-585,inc:-.5,tor:.2,cab:.35,mx:-330,my:-560,lx:20,ly:-880,px:200,py:-1130,pa:-1.7,fx:-20,fy:-150,fa:.3,cara:'foco'}),
 calcanhar:pose('guarda',{ep:1.2,x:60,y:-440,inc:.3,tor:.4,cab:-.2,mx:-230,my:-690,lx:190,ly:-700,px:470,py:-150,pa:-.35,fx:-200,fy:-150,fa:.4,cara:'grito'})});
// direções do soco, golpes de segurar e a investida de chute
Object.assign(PH,{
 armaForte:pose('guarda',{x:-120,y:-430,inc:-.1,tor:-1.2,cab:.04,mx:-270,my:-660,ma:.1,lx:300,ly:-720,px:180,fx:-300,fy:-122,fa:.05,cara:'foco'}),
 socoForte:pose('guarda',{em:1.32,x:170,y:-425,inc:.46,tor:1.2,cab:-.24,mx:760,my:-640,ma:0,lx:-170,ly:-640,px:430,fx:-320,fy:-175,fa:.7,cara:'grito'}),
 socoBaixo:pose('guarda',{em:1.16,x:70,y:-330,inc:.56,tor:1,cab:-.34,mx:560,my:-300,ma:.12,lx:60,ly:-520,px:320,fx:-270,fy:-140,fa:.4,cara:'foco'}),
 socoDiag:pose('guarda',{em:1.24,x:100,y:-540,inc:.1,tor:1.1,cab:.12,mx:590,my:-985,ma:-.75,lx:-140,ly:-600,px:300,fx:-240,fy:-170,fa:.55,cara:'grito'}),
 armaMarreta:pose('guarda',{x:-30,y:-560,inc:-.16,tor:-.9,cab:.1,mx:-60,my:-1120,ma:-1.6,lx:300,ly:-760,px:180,fx:-190,fy:-122,fa:.1,cara:'foco'}),
 socoDesce:pose('guarda',{em:1.16,x:120,y:-400,inc:.62,tor:1,cab:-.36,mx:530,my:-310,ma:.8,lx:-150,ly:-650,px:350,fx:-280,fy:-160,fa:.55,cara:'grito'}),
 voadora:pose('guarda',{ep:1.32,x:60,y:-600,inc:-.5,tor:.4,cab:.32,mx:-250,my:-640,ma:-.3,lx:150,ly:-900,la:-.3,px:690,py:-600,pa:-1.45,fx:60,fy:-380,fa:1,cara:'grito'}),
 arMarretaA:pose('guarda',{x:-20,y:-600,inc:-.24,tor:0,cab:.16,mx:-90,my:-1110,ma:-1.6,lx:20,ly:-1130,la:-1.6,px:170,py:-420,pa:.5,fx:-150,fy:-330,fa:1.1,cara:'foco'}),
 arMarreta:pose('guarda',{x:0,y:-600,inc:.74,tor:.2,cab:-.44,mx:330,my:-300,ma:1.3,lx:400,ly:-340,la:1.3,px:0,py:-360,pa:1,fx:-210,fy:-400,fa:1.4,cara:'grito'}),
 arSocoCima:pose('guarda',{em:1.2,x:0,y:-600,inc:-.14,tor:1,cab:.34,mx:260,my:-1190,ma:-1.4,lx:-140,ly:-680,px:120,py:-350,pa:.7,fx:-160,fy:-300,fa:1,cara:'grito'})});
const SEGUE={soco:'segueSoco',cruzado:'segueCruz',cotovelo:'segueCruz',socoForte:'segueCruz',socoDesce:'segueCruz',gancho:'segueAlto',socoDiag:'segueAlto',punhos:'segueDois',giro:'segueChute',alto:'segueChute',joelhada:'segueChute'};
const solta=(a,b,ini,bate,fica,fim,g='guarda')=>{const s=g==='guarda'&&SEGUE[b],q=fica-.02;return s?[[ini,a],[bate,b,2],[q,b],[q+(fim-q)*.42,s,3],[fim+.05,g,3]]:[[ini,a],[bate,b,2],[fica,b],[fim,g]]};
Object.assign(TH,{
 s1:solta('armaSoco','soco',.055,.08,.15,.27),s2:solta('armaCruz','cruzado',.065,.095,.18,.32),s3:[[.085,'joelho'],[.13,'chute',2],[.22,'chute'],[.34,'segueChute',3],[.52,'guarda',3]],
 c1:[[.075,'joelho'],[.11,'chuteReto',2],[.18,'chuteReto'],[.27,'segueChute',3],[.41,'guarda',3]],chuteCima:[[.075,'armaCima'],[.12,'chuteCima',2],[.25,'chuteCima'],[.34,'joelho'],[.46,'guarda']],rasteira:[[.08,'armaBaixo'],[.12,'rasteira',2],[.23,'rasteira'],[.32,'agacha'],[.42,'guarda']],

 socoC:solta('armaForte','socoForte',.06,.1,.27,.5),chuteC:[[.06,'joelho'],[.1,'chute',2],[.26,'chute'],[.38,'segueChute',3],[.55,'guarda',3]],corteC:solta('ergueE','corteE',.06,.1,.28,.52,'guardaE'),ePes:solta('ergueE','corteE',.06,.1,.28,.52,'guardaE'),eBaixo:solta('voltaE','cravaE',.08,.115,.23,.42,'guardaE'),eArCima:solta('arErgueE','altoE',.06,.1,.22,.36,'cai'),
 socoCima:solta('armaGancho','gancho',.085,.12,.25,.44),socoDiag:solta('armaGancho','socoDiag',.08,.115,.23,.4),socoBaixo:solta('armaSoco','socoBaixo',.065,.1,.2,.36),socoDesce:solta('armaMarreta','socoDesce',.1,.135,.27,.46),voadora:[[.07,'joelho'],[.11,'voadora',2],[.3,'voadora'],[.4,'agacha'],[.5,'guarda']],
 arSocoCima:solta('arArma','arSocoCima',.055,.09,.22,.36,'cai'),arMarreta:[[.1,'arMarretaA'],[.14,'arMarreta',2]],cargaS:[[.16,'armaForte']],cargaE:[[.16,'joelho']],cargaL:[[.16,'ergueE']],
 cotov:solta('armaCotov','cotovelo',.06,.09,.17,.32),gancho:solta('armaGancho','gancho',.09,.125,.26,.44),punhos:solta('armaPunhos','punhos',.13,.165,.32,.52),joelhada:solta('armaGancho','joelhada',.07,.11,.21,.38),alto:solta('armaAlto','alto',.08,.12,.22,.4),giro:solta('armaGiro','giro',.12,.165,.31,.52),calcanhar:[[.13,'armaCalc'],[.19,'armaCalc'],[.225,'calcanhar',2],[.36,'calcanhar'],[.54,'guarda']],
 pulo:[[.09,'sobe']],cai:[[.2,'cai']],arSoco:[[.06,'arArma'],[.09,'arSoco',2],[.2,'arSoco'],[.32,'cai']],arChute:[[.06,'arArma'],[.095,'arChute',2],[.24,'arChute'],[.36,'cai']],arCima:[[.07,'sobe'],[.11,'arCima',2],[.24,'arCima'],[.38,'cai']],mergulho:[[.1,'arArma'],[.14,'mergulho',2]],crava:[[.03,'crava',2],[.16,'crava'],[.32,'guarda']],
 esquiva:[[.05,'desvia'],[.2,'desvia'],[.32,'guarda']],avanca:[[.05,'avanca'],[.2,'avanca'],[.32,'guarda']],pousa:[[.04,'agacha',.6],[.16,'guarda']],
 defesa:[[.06,'defesa']],defesaC:[[.08,'defesaC']],aparo:[[.03,'aparo',2],[.16,'aparo'],[.32,'guarda']],quebrada:[[.05,'quebrada',2],[.5,'quebrada'],[.9,'guarda']],
 fecha:[[.1,'fecha',2],[.24,'fecha'],[.38,'guarda']],prumo:[[.14,'escuta'],[.34,'escuta'],[.5,'guarda']],calmaria:[[.28,'calmaA'],[.5,'calmaA'],[.72,'calmaB'],[1.25,'calmaB'],[1.5,'guarda']],
 e1:solta('ergueE','corteE',.075,.11,.2,.34,'guardaE'),e2:solta('voltaE','sobeE',.07,.105,.2,.34,'guardaE'),e3:solta('puxaE','furaE',.1,.13,.26,.44,'guardaE'),eCima:solta('baixaE','altoE',.075,.115,.24,.42,'guardaE'),
 eAr:solta('arErgueE','arCorteE',.065,.1,.21,.34,'cai'),eMergulho:[[.09,'arErgueE'],[.13,'fincaE',2]],cravaE:[[.03,'cravaE',2],[.18,'cravaE'],[.34,'guardaE']],defesaE:[[.06,'defesaE']],aparoE:[[.03,'aparoE',2],[.16,'aparoE'],[.32,'guardaE']]});
Object.assign(TM,{bloco:[[.05,'bloco',2],[.3,'bloco'],[.42,'guarda']],tonto:[[.06,'cabeca',2],[.25,'tonto'],[1,'tonto'],[1.2,'guarda']]});
const COM_ESPADA={guarda:'guardaE',sobe:'sobeEsp',cai:'caiEsp'};
// no ar com a espada: lâmina à frente, longe do rosto
PH.sobeEsp={...PH.sobe,mx:330,my:-690,arma:-.25};PH.caiEsp={...PH.cai,mx:340,my:-720,arma:-.45};
// mola: tronco, cabeça e mãos chegam um pouco depois e passam do ponto. Tira a parada seca entre poses
const MOLA={x:1.15,y:1.15,inc:1,tor:1,cab:.72,mx:.95,my:.95,lx:.85,ly:.85,ma:.8,la:.8,arma:.9};
const mola=(q,p,dt,w)=>{const s=q.mola||(q.mola={}),r={...p};for(const n in MOLA){const v=p[n];if(v===undefined)continue;let c=s[n];if(!c||w===0){s[n]=[v,c&&dt>0?KIT.M.max(-9e3,KIT.M.min(9e3,(v-c[0])/dt))*.35:0];continue}const f=w*MOLA[n],N=Math.max(1,Math.ceil(dt*f/.35)),d=dt/N;for(let i=0;i<N;i++){c[1]+=((v-c[0])*f*f-2*.72*f*c[1])*d;c[0]+=c[1]*d}r[n]=c[0]}return r};
