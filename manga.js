// Convés em traço de mangá: mesmas regras e tempos do motor, com poses desenhadas no lugar do boneco de peças.
const CHAO=198,AGUA=400,BORDA=[84,636],PISO=.752;let MUNDO=720;
const montarCenario=()=>({lamp:[]});
const Q=new URLSearchParams(location.search);if(Q.has('fase'))Q.set('caminho','1');
const EST={A:'A',C:'C'}[(Q.get('estilo')||'K').toUpperCase()]||'K';
// quadros do atlas: 0 guarda 1 arma 2 soco 3 cruzado 4 joelho 5 chute 6 desvia 7 dor 8-11 corre 12 agacha 13 pula 14 pousa 15 vence
const ALTH=76,ALTR=82,ARTE={},TINTAM='#17110f';
const carrega=async()=>{const im=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(Error('faltou '+u));i.src=u});if(EST==='K')ARTE.icones=await im('arte/icones.webp?v=14');if(Q.has('caminho')&&EST==='K')return carregaCaminho(im);ARTE.fundo=await im('arte/conves.webp');if(EST==='K')return;for(const q of['heroi','rival']){const[i,m]=await Promise.all([im(`arte/${EST}-${q}.webp`),fetch(`arte/${EST}-${q}.json`).then(r=>r.json())]);ARTE[q]={...m,i,b:silhueta(i,'#fff'),p:silhueta(i,TINTAM)}}};
const silhueta=(i,cor)=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-in';x.fillStyle=cor;x.fillRect(0,0,c.width,c.height);return c};
