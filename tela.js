// Esquiva: toque desvia, segurar defende. O botão de defesa deixou de existir na tela.
{const b=document.getElementById('K');let h=0;const solta=()=>{clearTimeout(h);toq.L=0};b.addEventListener('pointerdown',()=>{clearTimeout(h);h=setTimeout(()=>{toq.L=1},230)});for(const e of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(e,solta);addEventListener('blur',solta)}
// Versão de celular ou de computador, decidida pelo aparelho; se a pessoa tocar ou usar o teclado, troca na hora (toque.js cuida do DEDO).
{// no computador os botões crescem com a janela, na mesma medida aproximada do resto da tela
 const v=()=>{document.body.classList.toggle('pc',!DEDO);document.body.style.setProperty('--z',DEDO?1:Math.max(1,Math.min(1.6,innerHeight/500)).toFixed(2))};addEventListener('resize',v);for(const e of['pointerdown','keydown'])addEventListener(e,()=>setTimeout(v),true);v()}
