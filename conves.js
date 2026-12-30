// Convés: cenário e regras do RPG por cima do motor de luta da plataforma. Nada de fruta, armadura ou braço que estica aqui.
const CHAO=198,AGUA=400,HORIZ=118,MUNDO=960,BORDA=[104,MUNDO-104];
function poli(x,cor,...p){x.fillStyle=cor;x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();x.fill()}
function linha(x,cor,l,...p){x.strokeStyle=cor;x.lineWidth=l;x.lineCap='round';x.lineJoin='round';x.beginPath();for(let i=0;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()}
function montarCenario(){const r=sorteio(5),ceu=tela(L,A);degrade(ceu,0,HORIZ+12,[[0,'#5fb3cf'],[70,'#a9dcdf'],[HORIZ+12,'#f3efd6']]);
 const nuvem=(x,X,Y,w)=>{for(let i=0;i<9;i++){const a=i/8,R=w*(.10+.13*Math.sin(a*3.1))*(.8+r()*.4);x.fillStyle='#fffdf2';x.beginPath();x.arc(X+a*w,Y-R*.5,R,0,7);x.fill()}x.clearRect(X-w*.2,Y,w*1.4,w*.3)};
 const nuvens=tela(700,A);for(const[X,Y,w]of[[40,60,110],[250,92,70],[400,48,140],[610,80,64]])nuvem(nuvens,X,Y,w);endurecer(nuvens);
 const ilha=tela(260,60);poli(ilha,'#7fb09c',0,60,30,40,62,22,96,34,130,12,160,30,200,26,236,48,260,60);poli(ilha,'#5f957f',40,60,84,42,126,34,170,44,214,60);endurecer(ilha);
 // navio: do mastro ao costado, desenhado uma vez só
 const n=tela(MUNDO,A),P=['#a8744c','#96643f','#855636'];n.fillStyle='#3d271f';n.fillRect(90,CHAO+34,MUNDO-180,A);for(let i=0;i<5;i++){const y=CHAO+i*7;n.fillStyle=P[i%3];n.fillRect(90-i*2,y,MUNDO-180+i*4,7);n.fillStyle='#5f3a28';n.fillRect(90,y+6,MUNDO-180,1);for(let k=0;k<10;k++)n.fillRect((k*97+i*41)%(MUNDO-200)+100,y,1,6)}
 for(let i=0;i<4;i++){n.fillStyle=i%2?'#5a392b':'#694332';n.fillRect(82+i*5,CHAO+36+i*11,MUNDO-164-i*10,10)}n.fillStyle='#c8923f';n.fillRect(80,CHAO+34,MUNDO-160,3);
 for(const X of[320,650]){n.fillStyle='#4a2e22';n.fillRect(X-7,0,14,CHAO);n.fillStyle='#7a5038';n.fillRect(X-5,0,8,CHAO);n.fillStyle='#96694a';n.fillRect(X-4,0,2,CHAO);for(const y of[70,CHAO-26]){n.fillStyle='#d9c08e';n.fillRect(X-7,y,14,7);n.fillStyle='#a88a5c';n.fillRect(X-7,y+3,14,1)}}
 for(const[a,b]of[[120,220],[380,590],[720,840]]){n.fillStyle='#4a2e22';n.fillRect(a,CHAO-24,b-a,5);n.fillStyle='#8f5f40';n.fillRect(a,CHAO-23,b-a,2);for(let X=a;X<=b;X+=18){n.fillStyle='#4a2e22';n.fillRect(X-2,CHAO-20,5,20);n.fillStyle='#7a5038';n.fillRect(X-1,CHAO-20,2,20)}}
 const barril=X=>{n.fillStyle=TINTA;n.beginPath();n.roundRect(X-11,CHAO-27,22,28,5);n.fill();n.fillStyle='#8a5a3a';n.beginPath();n.roundRect(X-10,CHAO-26,20,26,4);n.fill();n.fillStyle='#a87048';n.fillRect(X-5,CHAO-26,6,26);n.fillStyle='#5b6470';for(const y of[-21,-8])n.fillRect(X-10,CHAO+y,20,3)};[258,280,684].forEach(barril);
 for(const[a,b]of[[320,130],[320,510],[650,460],[650,840]]){linha(n,'#6b5038',1.4,a,-30,b,CHAO-22);for(let i=2;i<9;i++){const u=i/10;linha(n,'#8a6c4c',1,mix(a,b,u),mix(-30,CHAO-22,u),mix(a,b,u*.86+.0),mix(-30,CHAO-22,u))}}
 return{ceu:ceu.canvas,nuvens:nuvens.canvas,ilha:ilha.canvas,navio:n.canvas,lamp:[]}}
function fundo(x,C,c,t){const b=Math.sin(t*.8)*2.5;x.drawImage(C.ceu,0,Math.round(b));x.fillStyle='#5fb3cf';if(b>0)x.fillRect(0,0,L,3);for(let i=0;i<2;i++)x.drawImage(C.nuvens,Math.round(((i*700-c*.08-t*3)%1400+1400)%1400-700),Math.round(b));const H=Math.round(HORIZ+b);x.drawImage(C.ilha,Math.round(330-c*.12),H-56);
 x.fillStyle='#2f86a0';x.fillRect(0,H,L,A);x.fillStyle='#2a7690';x.fillRect(0,H+26,L,A);x.fillStyle='#23657e';x.fillRect(0,H+58,L,A);for(let i=0;i<64;i++){const u=(i*.618)%1,y=H+3+u*96,w=3+u*15,X=((i*137-c*(.15+u*.5)+t*(6+u*22))%(L+60)+L+60)%(L+60)-30;x.fillStyle=i%4?'#5db0be':'#d9f3ea';x.fillRect(X|0,y|0,w*(.6+.4*Math.sin(t*2+i))|0,1)}}
function palco(x,C,c,t){x.drawImage(C.navio,-c,0);const v=Math.sin(t*1.3)*4;for(const X of[320,650]){const a=X-c;if(a<-140||a>L+140)continue;poli(x,'#e9dcbb',a-88,-10,a+88,-10,a+82+v,40,a+v*2,54,a-82+v,40);poli(x,'#cdb98f',a-82+v,40,a+v*2,54,a+82+v,40,a+v*2,47)}}
function agua(){}function brilhos(){}function perto(){} // o motor chama; o convés já se desenha em palco
