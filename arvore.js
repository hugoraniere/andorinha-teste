// Árvore de habilidades (rascunho dos nomes; os números são a sugestão do estudo, ainda podem mudar).
// Nada ganha sozinho: cada nó tem uma regra de liberação. lib: 'livre' (já sabe), 'treinador' (NPC numa ilha),
// 'missao' (joguinho: ex. cortar bambu com espada, acertando o tempo das teclas) ou 'ambos'.
// precisa: ids que vêm antes. Pontos: 2 por nível de personagem.
const ARVORE={pontosPorNivel:2,nos:[
 // básico: começa com os ataques de base
 {id:'soco',ramo:'basico',nome:'Soco',lib:'livre',precisa:[]},
 {id:'chute',ramo:'basico',nome:'Chute',lib:'livre',precisa:[]},
 {id:'bloqueio',ramo:'basico',nome:'Bloqueio',lib:'livre',precisa:[]},
 {id:'esquiva',ramo:'basico',nome:'Esquiva',lib:'livre',precisa:[]},
 // estilos de combate: cada treinador muda o tipo de soco
 {id:'est1_a',ramo:'estilo',nome:'Estilo da Ilha 1, passo 1',lib:'treinador',precisa:['soco'],ilha:1},
 {id:'est1_b',ramo:'estilo',nome:'Estilo da Ilha 1, passo 2',lib:'ambos',precisa:['est1_a'],ilha:1},
 {id:'est1_c',ramo:'estilo',nome:'Estilo da Ilha 1, passo 3',lib:'missao',precisa:['est1_b'],ilha:1},
 {id:'est2_a',ramo:'estilo',nome:'Estilo da Ilha 2, passo 1',lib:'treinador',precisa:['chute'],ilha:2},
 {id:'est2_b',ramo:'estilo',nome:'Estilo da Ilha 2, passo 2',lib:'ambos',precisa:['est2_a'],ilha:2},
 {id:'est2_c',ramo:'estilo',nome:'Estilo da Ilha 2, passo 3',lib:'missao',precisa:['est2_b'],ilha:2},
 // Akuma no Mi: a fruta dá o básico dela primeiro, depois as habilidades da árvore
 {id:'fruta_base',ramo:'fruta',nome:'Básico da fruta',lib:'livre',precisa:['fruta'],fruta:1},
 {id:'fruta_1',ramo:'fruta',nome:'Habilidade 1 da fruta',lib:'missao',precisa:['fruta_base'],fruta:1},
 {id:'fruta_2',ramo:'fruta',nome:'Habilidade 2 da fruta',lib:'missao',precisa:['fruta_1'],fruta:1},
 {id:'fruta_3',ramo:'fruta',nome:'Habilidade 3 da fruta',lib:'treinador',precisa:['fruta_1'],fruta:1},
 {id:'fruta_4',ramo:'fruta',nome:'Habilidade 4 da fruta',lib:'ambos',precisa:['fruta_2','fruta_3'],fruta:1},
 {id:'fruta_5',ramo:'fruta',nome:'Habilidade 5 da fruta',lib:'missao',precisa:['fruta_4'],fruta:1}
]};
// quais nós a pessoa já destravou: sabe[id]=1; uma regra de liberação só vira 'sabe' quando a condição acontece
const pode=(id,sabe,fazMissao,estaComTreinador)=>{const n=ARVORE.nos.find(q=>q.id===id);if(!n||sabe[id])return false;if(!n.precisa.every(p=>sabe[p]||p==='soco'||p==='chute'||p==='bloqueio'||p==='esquiva'||p==='fruta'))return false;
 if(n.lib==='livre')return true;if(n.lib==='treinador')return!!estaComTreinador;if(n.lib==='missao')return!!fazMissao;return!!(fazMissao&&estaComTreinador)};
if(typeof window!=='undefined')window.ARVORE=ARVORE,window.podeAprender=pode;
