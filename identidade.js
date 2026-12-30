// Ícones na identidade visual (xilogravura): poderes, frutas, ações e Respira vêm de arte/ic/.
{const IC=k=>`arte/ic/${k}.webp`;
Object.assign(FRARTE,{poder:k=>IC(k),ico:k=>IC('fruta-'+k)});
const nomes={Falar:'falar',Entrar:'entrar',Sair:'sair',Olhar:'olhar',Subir:'subir',Pintar:'pintar',Comer:'comer','Ação':'acao'},img=(k,t)=>`<img src="${IC(k)}" alt="" style="width:${t};height:${t};pointer-events:none">`;
window.ICONE_ACAO=t=>img(nomes[t]||'acao','76%');
const r=document.querySelector('#R svg');if(r)r.outerHTML=img('respira','76%')}
