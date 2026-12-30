// Banco de sons feito por conta. O mesmo serve ao jogo (WebAudio) e ao filme (node).
const TAXA=44100;
const SONS=(()=>{let sem=9;const R=()=>{sem=sem*16807%2147483647;return sem/1073741824-1};
 const faz=(d,f)=>{const n=d*TAXA|0,o=new Float32Array(n),e={};for(let i=0;i<n;i++)o[i]=f(i/TAXA,i/n,e);for(let i=0;i<300&&i<n;i++)o[n-1-i]*=i/300;return o};
 const pb=(e,k,v,c)=>e[k]=(e[k]||0)+(v-(e[k]||0))*c,S=Math.sin,X=Math.exp,PI2=Math.PI*2;
 return{
 passo:()=>faz(.09,(t,u,e)=>pb(e,'a',R(),.12)*X(-t*55)*1.6+S(PI2*95*t)*X(-t*60)*.35),
 passao:()=>faz(.3,(t,u,e)=>pb(e,'a',R(),.05)*X(-t*18)*2+S(PI2*(58-t*40)*t)*X(-t*16)*.8),
 corte:()=>faz(.2,(t,u,e)=>{const v=pb(e,'a',R(),.25+.45*S(Math.PI*u));return(v-pb(e,'b',v,.12))*S(Math.PI*u)**2*1.1}),
 pesado:()=>faz(.38,(t,u,e)=>{const v=pb(e,'a',R(),.05+.2*u);return v*S(Math.PI*u)**3*2.4}),
 bate:()=>faz(.28,(t,u,e)=>pb(e,'a',R(),.55)*X(-t*38)*.9+S(PI2*(120*X(-t*9)+45)*t)*X(-t*15)*.9),
 batida:()=>faz(.7,(t,u,e)=>pb(e,'a',R(),.2)*X(-t*11)*1.1+S(PI2*(70*X(-t*6)+34)*t)*X(-t*6)*1.1),
 esquiva:()=>faz(.26,(t,u,e)=>{const v=pb(e,'a',R(),.35-.2*u);return(v-pb(e,'b',v,.05))*(1-u)**2*Math.min(1,t*60)*.9}),
 concha:()=>faz(1.5,(t,u)=>(S(PI2*196*t+S(PI2*5*t)*.6)*.4+S(PI2*294*t)*.25+S(PI2*392*t)*.12)*Math.min(1,t*5)*(1-u)**.7*.6),
 sobe:()=>faz(1.7,(t,u,e)=>{const v=pb(e,'a',R(),.02+.16*u*u);return(v*2.6*u*u+S(PI2*(34+30*u)*t)*.45*u)*Math.min(1,(1-u)*12)}),
 quebra:()=>faz(1.9,(t,u,e)=>pb(e,'a',R(),.34*X(-t*2)+.03)*X(-t*2.4)*1.7+S(PI2*(62*X(-t*4)+30)*t)*X(-t*3.6)*1.1),
 agua:()=>faz(1.1,(t,u,e)=>{const v=pb(e,'a',R(),.3*X(-t*3)+.05);return v*X(-t*4)*1.7+S(PI2*(300+200*S(t*31))*t)*X(-t*9)*.12}),
 urro:()=>faz(1,(t,u,e)=>{const f=92-24*u+S(t*37)*5;e.p=(e.p||0)+f/TAXA;const s=(e.p%1)*2-1;return pb(e,'a',s*.7+R()*.35,.13)*S(Math.PI*Math.min(1,u*1.15))**.6*.9}),
 moeda:()=>faz(.12,(t)=>(S(PI2*1318*t)+S(PI2*1976*t)*.6)*X(-t*38)*.22),
 tambor:()=>faz(.5,(t,u,e)=>S(PI2*(88*X(-t*12)+48)*t)*X(-t*9)*.8+pb(e,'a',R(),.3)*X(-t*70)*.3),
 corda:()=>faz(.5,(t)=>{let s=0;for(let k=1;k<7;k++)s+=S(PI2*73.4*k*t)/k*X(-t*(5+k*2));return s*.3}),
 ferro:()=>faz(.7,(t,u,e)=>(S(PI2*1240*t)*.5+S(PI2*1873*t)*.35+S(PI2*2790*t)*.2)*X(-t*9)*.5+pb(e,'a',R(),.6)*X(-t*60)*.7),
 visao:()=>faz(.5,(t,u)=>(S(PI2*(1700+900*u)*t)*.4+S(PI2*3400*t)*.12)*X(-t*8)*Math.min(1,t*90)*.6),
 estica:()=>faz(.34,(t,u,e)=>{e.p=(e.p||0)+(120+420*u*u)/TAXA;return(S(PI2*e.p)*.5+S(PI2*e.p*2)*.25)*Math.min(1,t*40)*(1-u)**.4*.6}),
 jato:()=>faz(.6,(t,u,e)=>{const v=pb(e,'a',R(),.5*X(-t*7)+.05);return v*X(-t*6)*1.6+S(PI2*(150*X(-t*10)+40)*t)*X(-t*9)*.9}),
 infla:()=>faz(.32,(t,u,e)=>{e.p=(e.p||0)+(70+170*u)/TAXA;return S(PI2*e.p)*S(Math.PI*u)*.8+pb(e,'a',R(),.2)*S(Math.PI*u)*.3}),
 vapor:()=>faz(1.1,(t,u,e)=>{const v=R();return(v-pb(e,'a',v,.25))*X(-t*2.6)*Math.min(1,t*50)*.55}),
 trovao:()=>faz(1.6,(t,u,e)=>pb(e,'a',R(),.5*X(-t*6)+.04)*X(-t*2.4)*1.5*(.7+.3*S(t*47))+S(PI2*(48*X(-t*2)+24)*t)*X(-t*2.6)*.9),
 tiro:()=>faz(.4,(t,u,e)=>pb(e,'a',R(),.7*X(-t*16)+.08)*X(-t*15)*1.5+S(PI2*(160*X(-t*30)+50)*t)*X(-t*22)*.8),
 mar:()=>{const o=faz(8,(t,u,e)=>{const v=pb(e,'a',R(),.045);return v*(.35+.3*S(PI2*t/8)+.18*S(PI2*t/4+1))*1.1});const f=8820,n=o.length;for(let i=0;i<f;i++)o[i]=o[i]*(i/f)+o[n-f+i]*(1-i/f);return o.slice(0,n-f)}
 }})();
const VOL={passo:.28,passao:.6,corte:.5,pesado:.7,bate:.75,batida:.9,esquiva:.5,concha:.5,sobe:.75,quebra:1,agua:.8,urro:.6,moeda:.5,tambor:.42,corda:.42,mar:.35,ferro:.5,visao:.45,estica:.55,jato:.75,infla:.6,vapor:.5,trovao:.8,tiro:.55};
if(typeof module!=='undefined')module.exports={SONS,VOL,TAXA};
