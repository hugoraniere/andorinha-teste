// Árvore do soco. custo de animação: N0 número, N1 efeito, N2 variação de pose, N3 movimento novo. pronto = já joga hoje. Nomes provisórios.
const ARVORE={estilo:'Soco',
 tronco:[['Três Tábuas','N3','dois socos e um chute',1],['Coice de Canhão','N3','segura o botão, carrega e chuta longe',1],['Borda Fora','N3','empurra; na beirada, joga no mar',1]],
 ramos:{Impacto:[['Mão Pesada','N0','mais dano no segundo soco'],['Estilhaço','N1','o chute carregado solta lascas que ferem quem está perto'],['Quebra-Quilha','N2','o terceiro golpe desce de cima e derruba'],['Martelo de Proa','N3','final: soco carregado que racha o convés']],
  Passo:[['Pé de Convés','N0','a esquiva volta mais rápido'],['Vento nas Costas','N1','esquivar no susto dobra o golpe seguinte'],['Troca de Bordo','N2','a esquiva atravessa o adversário'],['Maré Dupla','N2','final: repete o último golpe']],
  Guarda:[['Casca Grossa','N0','aguenta uma pancada sem parar o golpe'],['Aparar','N2','toque na hora certa desvia o porrete'],['Devolução','N1','aparar devolve metade do dano'],['Âncora Firme','N2','final: ninguém te move por três segundos']]}};
