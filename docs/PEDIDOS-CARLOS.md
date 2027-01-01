# Pedidos do Carlos: lista completa para fazer

Juntei aqui **tudo** o que o Carlos pediu nas 4 conversas (16/12 a 20/12/2026).
Para o agente que for trabalhar:
- Leia antes de começar.
- Faça sem perguntar de volta e sem parar no meio.
- Marque `[x]` só depois de testar no navegador.
- Ao terminar, mude o status aqui e no `CLAUDE.md`.
- Pergunte só se uma regra fixa (abaixo) impedir, ou se dois pedidos se contradisserem.

Os pedidos de regra, efeito e mesa feitos para o celular ou para 4 jogadores contam para todos os duelos: desde 27/12 há um duelo só.
Nomes: neste arquivo, só Carlos, Virna, Pedro e Milena aparecem com o nome real; os outros usam os apelidos das cartas. No jogo, o `jogo/nomes.js` mostra os nomes liberados em 24/12/2026.

## Todos os modos de duelo iguais (pedido de 27/12/2026, v174)

- [x] 1x1 contra o robô com a mesa, as regras, os baralhos e o fim da mesa de 4.
- [x] Online com 2 pessoas (e com 3 ou 4) na mesma mesa, quando todos estão no computador.
- [x] Modo História com o que faltava (zoom do campo do adversário, Esc na escolha de alvo).
- [x] O duelo antigo não existe mais em aparelho nenhum (27/12): "é pra ser sempre o atual e com as regras atuais, independente". O celular, em pé e deitado, e a sala online com celular usam a mesa e as regras atuais. Feito na v175 (`?v=239`); falta testar num celular de verdade e o Carlos aprovar.

## Mesa de 3 e 4 pessoas no computador (pedidos de 26/12/2026, v169)

- [x] Tirar o limite de 4 ações por rodada.
- [x] Trocar a animação das cartas se destruindo ao perder o duelo.
- [x] Lugar entrando sem piscar.
- [x] Balão de fala sem cortar o outro e sem sumir rápido.
- [x] Falas em mais momentos: invocação forte e ataque a outra pessoa.
- [x] Sincro de Carlos e Pedro (amigos) e de Virna e Milena (primas), mais cópias e mais Fusões.
- [x] Os quatro com o mesmo tipo de combo (chamar um parceiro e fazer Sincro), com o equilíbrio medido.
- [x] Sacrifício sem a barra de luz vertical.
- [x] Um Lugar novo não remove o outro.
- [x] Painel lateral da carta mais estreito.
- [x] Ligação entre Personagem e equipamento sem pontilhado (nenhuma animação pontilhada).
- [x] "Tem mais gente na mesa" só quando ainda há mais gente viva.
- [x] Menu suspenso da carta sem piscar nem fechar sozinho.

### Pedidos depois da v173 (26/12/2026)
- [x] Só os sons do Master Duel no código (`?v=223`).
- [x] Carta em campo mostrando só a arte: voltou a aparecer inteira (`?v=224`).
- [x] Baralho extra: sem invocar com dois cliques; clicar na carta abre ela inteira (`?v=224`).

### Pedidos da v173 (26/12/2026)
- [x] Sons errados na mesa de 4. Feito na v173 (`?v=221`); publicada no site em 26/12/2026, com o sim do Carlos.

### Pedidos da v172 (26/12/2026)
- [x] Menu sem os cantos vazando.
- [x] Baralhos com todas as cartas variadas (Mistura), que funcionam entre si.
- [x] Explicar o que é Velocidade 1 (no painel da carta e nas Regras).
- [x] "Ao ativar" sem bloco, só o texto em amarelo.
- [x] Cartas nítidas antes de pousar.
- [x] Fala junto com o rosto de reação dos quatro.
- [x] Efeitos nítidos ao atacar (Dupla do Porão).
- [x] Efeitos de invocação sem piscar (duelos inteiros gravados e comparados quadro a quadro).
- [x] Resolver com dois cliques.
- [x] Entrada da Milena e o Salto no Hiperespaço sem piscada e com tempo de ler.
- [x] Arremesso de Ônibus só em 4 estrelas ou menos.
- [x] Campos dos inimigos maiores, com botão de zoom em cada um.
- [x] Resolução das cartas conferida na mesa, no voo, nas janelas e no baralho extra.
Feito na v172 (`?v=220`), publicada no site em 26/12/2026 com o sim do Carlos, junto com a v170 e a v171.

### Pedidos da v171 (26/12/2026)
- [x] Efeito que se aplica e aparece: o escudo fica no Personagem até ele ser atacado.
- [x] Textos com o quando, o efeito e a graça separados.
- [x] Baralhos coerentes: nada de carta que busca o que o baralho não tem.
- [x] Artes nítidas no Cemitério do adversário e nas invocações que aparecem grandes.
- [x] Ver a carta da Sincro antes de fazer (carta, força e efeito).
- [x] Sincro e casamento pelo baralho extra: pilha em dourado quando dá, opções ao clicar e escolha de quem vai.
- [x] Temas novos: Ninja e Meninas Superestressadas, com as 88 artes e 4 cenários do Gemini. Falta o Carlos aprovar os nomes e as piadas, que foram inventados.

### Ajustes da v170 (26/12/2026)
- [x] Menu que se esticava e mostrava uma barra embaixo a cada clique
- [x] Padrão de 8000 de Paciência também com 3 e 4 pessoas (no computador)
- [x] Reunião do Grupo Chaves só com os quatro no campo; Carlos + Pedro oferece a Sincro dos amigos, também com o Antonio Epifany
- [x] "Já apanhou" mostra 1/2 ou 2/2
- [x] Artes nítidas na Sincro e no campo
- [x] Rachaduras espalhadas por igual no campo
- [x] Coroa explicada ("Na frente") e destaque maior de quem está jogando
- [x] Tela de vitória e encerramento refeita
- [x] Pergunta: comprar 2 com pouca vida é a regra Vitimismo (menor Paciência da mesa, até metade de quem está na frente), que dá para desligar em Regras

## Leis e regras fixas

- **Lei 1 (20/12):** só se mexe no **Modo História, Carlos x Virna, 1x1, no computador**. Tudo novo fica atrás de `hist()` (JS) ou `.mesa.hist` (CSS). As outras mesas (o celular, os 4 jogadores e a mesa de sempre) não mudam. (Acabou em 27/12: há um duelo só, em todo aparelho.)
- **Lei 2 (20/12):** não supor nada, pesquisar antes. Fontes:
  - o vídeo `C:\Users\vinic\Videos\2026-12-19 12-34-28.mp4`;
  - o mod do Master Duel em `C:\Users\vinic\OneDrive\Documentos\Yugioh`;
  - os prints que o Carlos mandar;
  - busca na internet.
- O celular em pé está perfeito: não se mexe. (Mudou em 27/12: o duelo do celular é o atual.)
- Nunca reverter sem perguntar qual versão.
- A pasta `acervo/` fica como está, fora do Git (20/12).
- Repositório público:
  - nenhum nome real além dos 4, a não ser os liberados em `jogo/nomes.js` (24/12/2026);
  - nada da Coletânea nem fotos originais;
  - sem o código da família e sem a chave do Gemini.
- Saúde, vícios e brigas de família são contexto, não piada. Pergunte antes de virar carta.
- Artes:
  - o Pedro **não usa óculos**;
  - a Milena é **branca, de pele clara**;
  - variar as fotos de referência;
  - tom de exagero leve e fofo, nada de gore ou rosto derretido;
  - estilo sem neon.
- Efeitos visuais:
  - nada de luzes piscando;
  - nada de riscos ou raios de luz se espalhando;
  - nada de pontilhado;
  - nada de neon;
  - nada de quadrado vermelho de seleção.
  - "Se os efeitos não forem bons, só prejudicam."
- Pode importar bibliotecas e efeitos prontos da internet (GSAP, partículas, shaders), muitos, para testar (20/12).
- Usar o Gemini (até 6 abas no Claude in Chrome) para artes e animações, em paralelo com o código.

## A. Pendentes: Modo História 1x1 no computador

### Tela e abertura
- [x] **Tela cheia sempre (20/12):** ao abrir o link do jogo, já fica em tela cheia e não sai mais. Isso substitui o pedido de 19/12 de não abrir em tela cheia. O navegador não deixa entrar em tela cheia sem um clique, então ela entra no primeiro clique e volta sozinha se sair.
- [x] Tela inicial própria do Modo História, com outra interface. O duelo continua parecido. v151: no computador, a capa virou a tela inicial de um jogo: o cenário do capítulo atual em tela cheia, o Carlos e a Virna de corpo inteiro se encarando (cada um na cor do seu lado), o menu à esquerda (Continuar, Nova campanha, Mapa da campanha, mesa de sempre), a barra de progresso dos 4 capítulos e poeira subindo devagar. O **Mapa da campanha** mostra os capítulos por etapa, os caminhos do bem (azul) e do mal (vermelho), o caminho já feito (dourado), onde você está e os 6 finais. No celular continua a capa de antes.

### Carta indo para o campo
- [x] **Mostrar o caminho da carta (20/12):** ela não pode ir quase instantaneamente para cima da casa, parar e só então pousar. O trajeto da mão até a casa tem que ser visto, reto e longo como no Master Duel, e depois vem o pouso agressivo.
- [x] **Primeiro a carta pousa, depois aparece o efeito** e ele é ativado (20/12). O som e o impacto acontecem no exato momento em que a carta bate na mesa, sem aviso depois (19/12).
- [x] Personagem muito forte pousa ainda mais pesado: racha o chão e treme a mesa (18/12). Ataque com mais de 4000 ainda mais estrondoso. v135: golpe de 4000+ com feixe de luz e onda. v145: no Modo História, Personagem de 7 estrelas ou ATQ 2800+ racha o chão da casa ao pousar (arte de rachadura do Gemini), levanta poeira e a mesa afunda mais.
- [x] Carta do adversário vai direto para o campo dele, sem passar pelo meio da tela. Conferido na gravação de 20/12: ela sai do lado dele e pousa na casa.

### Compra de carta
- [x] **Compra como no Master Duel (20/12):** o baralho vai para o meio da tela, faz a animação de puxar a carta e a carta vai para a mão.

### Mão e painel da carta
- [x] **Painel lateral (20/12):** clicar na carta do painel abre a **carta completa**. Só clicar de novo na arte, dentro dela, abre a arte sozinha.
- [x] **Carta que o adversário ativa (20/12):** ao clicar nela, abre a carta completa, não a arte.
- [x] A carta que estou lendo não fecha quando outro jogador age; ela fica aberta até eu fechar (18/12). Conferido no código em 20/12: ela só fecha com uma jogada sua (invocar, atacar, ativar) ou quando começa outro duelo.
- [x] A carta aberta sai da mão crescendo e volta exatamente para o lugar dela, sem tremida no fim (18/12). Conferido na v148 (Modo História no computador), medindo quadro a quadro: sobe, trava e volta às mesmas medidas, sem tremer.
- [x] Mão: confirmar que o hover discreto e o clique que trava a carta continuam sem bugs quando entra carta nova (19/12 e 20/12). Conferido na v148.
- [x] Verso das cartas: sem bug ao passar o mouse e sem o "quadrado estranho" (19/12). Conferido na v148, nas suas cartas baixadas e nas do adversário.

### Campo
- [x] **Defesa não descentraliza nada (20/12):** quando uma carta fica em defesa, o campo e os outros componentes não se mexem. O espaço entre as casas já tem que caber a carta deitada.
- [x] **O campo vai se degradando** conforme o dono perde vida, o meu e o do adversário (20/12). Rachaduras e escurecimento aos poucos, sem pontilhado.
- [x] Os dois campos com praticamente o mesmo tamanho. A perspectiva era de 25° (20/12/2026); em 21/12 o Carlos achou que dava tontura e caiu para 8°.
- [x] Bolinhas de invocação com uma arte melhor, como uma cruz igual à do logo das cartas (19/12). Feito na v111 (estrelas de quatro pontas, as do verso das cartas, no lugar das bolinhas de nível); conferido em 22/12.
- [x] Cemitério menor, mais redondo, na segunda fileira, perto de cada jogador (19/12). Feito na v111 (redondo, ao lado da fileira de trás); conferido em 22/12.
- [x] Baralho longe da mão (19/12). Feito na v111 e ajustado na v137 (fora da placa, no canto); conferido em 22/12.
- [x] Carta posicionada não perde o logo nem dá bug no hover (19/12). Conferido na v148 (verso das cartas baixadas dos dois lados).

### Baralho extra, Sincro e Fusão
- [x] **Baralho extra no canto esquerdo (20/12):** as Sincros e as Fusões ficam ali, visíveis.
- [x] **Só invoca o que ainda está no baralho extra.** Uma Sincro ou Fusão no Cemitério não pode ser invocada de novo.
- [x] **Animação da Sincro melhor (20/12):** mais elaborada e no padrão Master Duel.
- [x] Fusão em furacão: a carta nova sai do centro do redemoinho (19/12). Conferido em 22/12: as Fusões acontecem no Modo História (57 Pedro e Milena de Gala, 8 Virna e as Gatas e 3 Grandes Amores em 90 duelos de teste) e usam o mesmo furacão do computador (`furacaoPc`), com a carta nascendo do centro.
- [x] Sacrifício (Invocação-Tributo): ainda não existe nas regras. Conferido em 20/12: já existe (nível 5 e 6 pede 1, nível 7 ou mais pede 2; a carta forte entra na casa da sacrificada). v131: depois das brasas, um pilar de luz dourada desce na casa, com anel no chão, sem piscar. Os materiais ficam marcados, se dissolvem em luz, um pilar desce e o impacto é mais forte (especificação de 20/12 e pedido de 18/12). A carta forte entra na casa da que foi sacrificada.

### Ataque
- [x] **Ataque mais agressivo (20/12):** a carta recua para pegar impulso e então avança com força.
- [x] **Escolher o alvo do ataque está feio (20/12):** refazer a seta, a mira e o destaque do alvo no estilo Master Duel, sem o quadrado vermelho.
- [x] **Ataque direto (20/12):**
  - hoje a tela buga e a barra de vida do adversário sai do lugar; corrigir;
  - o impacto tem que ser muito maior: golpe no rosto ou avatar do adversário, tremor, dano grande.
- [x] A seta não pode apontar para o jogador quando ele tem Personagem no campo, a não ser que a carta ataque direto (18/12 e 19/12). Conferido em 20/12: o jogador só vira alvo quando não tem nenhum Personagem.
- [x] Efeitos de ataque maiores (chamas, feixe, impulso), sem riscos de luz piscando. v131: medido de perto no vídeo do MD (35,3 a 35,9 s): a batida é uma nuvem de fogo laranja que sobe e se desfaz em cima do alvo, e o número é vermelho com contorno branco. Feito assim, sem os riscos de luz. v133: golpe de ATQ 2500 ou mais solta uma onda de impulso no chão; de 4000 ou mais, um feixe de luz desce no alvo antes da onda. v146: esfera de energia na cor de quem ataca com lascas (como no vídeo do MD), chamas largas no golpe forte, cúpula no ataque direto e ATAQUE DIRETO entrando enquanto a carta sobe.
- [x] Ao atacar Personagem virado para baixo, não mostrar a DEF dele antes de revelar (18/12). v130: no Modo História a carta vira antes do golpe e não há comparação de números.

### Ativação, efeitos e alvos
- [x] **Ativação de carta resposta do adversário está feia (20/12):** fazer como no Master Duel, com a carta grande, o texto do efeito e o tipo.
- [x] **Efeito que mira uma carta (ex.: −500 de ATQ):**
  - hoje vai uma linha fina com uma bolinha até o alvo;
  - tem que ser algo bem mais elaborado: um poder maior, um destaque maior, partículas, impacto no alvo e o número subindo ou caindo (20/12);
  - pode importar efeitos.
- [x] Ao escolher alvo de um efeito (inimigo ou aliado), deixar bem claro quais dá para escolher, com animação boa (19/12). Só dá para escolher cartas viradas para cima (19/12). v148: o resto da mesa escurece bem (cartas, casas e pilhas), os alvos sobem uma vez só com o contorno aparecendo aos poucos (sem pulsar) e a seta é maior; a regra de só mirar carta para cima já valia.
- [x] Menu de resposta ("ativar / deixar passar") como uma mensagem no centro, não uma caixa lateral grande (19/12). No computador ele já é uma mensagem só no meio da mesa; v132: no Modo História o ícone não pulsa mais.
- [x] Quadro com o texto do efeito no alto durante a ativação (chat de descrição).
- [x] O Equipamento só pode ser ativado se houver Personagem virado para cima (18/12). Conferido em 20/12: os 5 Equipamentos miram só Personagem seu virado para cima; sem nenhum, a carta diz "Não tem alvo".

### Dano e Paciência
- [x] Números de dano com animação melhor e sem exagero de tamanho (19/12). v130: um número só, que voa até o painel de quem perdeu, como no Master Duel.
- [x] Ao chegar a 0: impacto final grave e tela de fim. v130: respiro, cena dos dois e VITÓRIA/DERROTA como no Master Duel.

### Reações e falas
- [x] **A tela do personagem com a fala do Carlos ou da Virna fica mais tempo (20/12)**, para dar tempo de ver.

### Fases, menus e histórico
- [x] Faixa para cada fase: Compra, Apoio, Principal 1, Batalha, Principal 2, Final. (v127)
- [x] Botões de Batalha e Fim do turno com uma arte que combine com a mesa; o mesmo vale para o botão de configurações (19/12). v135: no Modo História, o medalhão da fase ganhou uma moldura de bronze e ouro com pedras azuis (gerada no Gemini, `jogo/ui/medalhao.webp`), e os botões, borda de bronze com o ícone dentro do medalhão. v143: o botão de configurações e o do registro do duelo ganharam a mesma moldura do medalhão.
- [x] Histórico do duelo mais completo. v131: no Modo História, "Registro do duelo" agrupado por turno (o mais novo em cima), com a cor e a foto de quem jogou, a carta citada em miniatura (clique abre) e cores para dano, cura, ataque e jogada.
- [x] Tela de fim de duelo com o campeão, a foto de perfil, a comemoração e as estatísticas (18/12 e chat). v130: coroa no vencedor, foto, motivo e placar com os números do duelo.

### Pedidos de 20/12, segunda leva
- [x] Espaço do cemitério e do baralho extra do adversário em relação aos campos (v123).
- [x] Brilho das cartas parado, como no Master Duel: nada pulsando nem rápido (v123).
- [x] Animações 15% mais rápidas (v123).
- [x] Pouso das cartas pela especificação do segundo chat (curva única, duração pela distância, encaixe sutil) (v123).
- [x] Efeitos de ativação sem pulsar, mais elaborados (v123). Conferir com o Carlos se ficou como ele quer.
- [x] Seguir a ordem da lista: faixas das fases, sacrifícios, regras YGO, fim de duelo, histórico, menu de resposta, botões, cemitério, baralhos e artes. Faixas (v127 e v157), sacrifícios (v131), regras (v135 e v147), fim de duelo (v130 e v136), histórico (v131), menu de resposta e janelas (v161 e v162), botões (v135 e v143), cemitério (v136), baralhos por capítulo (v143) e artes da primeira campanha (v120 a v159).

### Pedidos de 20/12, terceira leva
- [x] A carta puxada do baralho bugava a frente (v124).
- [x] A Sincro vinha do baralho normal; agora sai do baralho extra, com animação imersiva como a da Fusão (v124).
- [x] Som de expandir a carta longo demais; o som de "rasgar" em todos os botões; cada coisa com o seu som (v124).
- [x] A tela escurecia na corrente e não voltava (v124).
- [x] Seleções com círculos: trocar por efeitos melhores (v124). Conferir com o Carlos.
- [x] O inimigo parecia comprar duas cartas: nas regras compra 1; era a animação (v124).
- [ ] Gerar artes e animações no Gemini em várias abas, antes de esgotar o limite: cenas da própria história (não de cenário), na abertura de cada capítulo e maiores no meio do duelo, **só com o Carlos e a Virna** (nunca Pedro nem Milena). v130: cenas dos 9 capítulos nas duas versões e 12 poses de corpo inteiro prontas; faltam as animações ("Animar") e as poses de susto. v131: poses de susto prontas e cenas dos 6 finais da campanha nas duas versões (Carlos herói e Virna heroína). v159: os 9 capítulos com vídeo nas duas versões. Falta a campanha 2 (24/12): os pedidos estão prontos na PARTE 11 de `acervo/PROMPTS-HISTORIA.txt`, mas a extensão do Claude no Chrome está desconectada e só o Carlos pode entrar de novo.
- [x] Histórias e imagens no decorrer dos duelos, antes e depois também (não só na abertura do capítulo). v126: cena grande de cinema antes dos dados, na metade da Paciência, "por um fio" e no fim; a abertura do capítulo mostra a cena. Falta gerar as cenas dos outros capítulos e as poses que faltam.
- [x] Trocar o bloquinho quadrado de reação (quando toma dano) pelo Carlos e pela Virna de corpo inteiro, com interações melhores (dor, vitória, susto, ataque). v126: feito no código (corpo grande pelo lado, movimento próprio de cada reação); prontas só as poses de dor do Carlos (bem e mal) e da Virna (bem). v130: prontas ataque, dor e vitória dos quatro lados. v131: susto pronto também (16 poses).
- [ ] Seguir fielmente as pendências de efeitos deste documento. v160: golpe próprio de cada Personagem. v161: cena de cada ativação e efeito. v164: o mesmo para as cartas do espaço. v165: o resultado da batalha aparece na mesa (escudo quando a defesa segura, contra-ataque, empate) e cada flecha, tiro ou meteoro estoura ao chegar. Falta o Carlos dizer o que ainda não ficou bom.
- [x] Ao trocar do menu para a história, a tela cheia não pode sair (v125: a página de cima vira uma casca e as próximas abrem num quadro por cima, sem trocar de página).
- [x] Efeitos sonoros adequados (v125: medidos no vídeo do Master Duel, onde cada som dura 1,5 a 2,5 s com grave forte e eco; os nossos eram estalos de 0,05 a 0,3 s. Refeitos em camadas: estalo + grave + sopro + brilho + eco). Conferir com o Carlos.

### Pedidos de 21/12 (depois de jogar a v135)
O Carlos gostou muito do estado geral ("tá ficando legal"); o que mais incomoda é o som e o pouso da carta.
- [x] (v136) Sons estourados, altos e exagerados: só baixar uma carta faz um estrondo de ação grande. O som de comprar carta também parece estourado. O de clicar no menu está bom.
- [x] (v136) Cada ação tem um som só, sempre o mesmo (baixar virada é sempre o mesmo som). Não variar o som a cada pouso.
- [x] (v136) Pouso: a carta sai da mão num flash rápido demais e fica lenta em cima do campo antes de assentar. Fazer um movimento contínuo, sem esse contraste. É o maior problema.
- [x] (v137) Baralho, extra e cemitério vazam pela lateral da placa do campo: ficam fora da placa, dos dois lados.
- [x] (v137) No baralho do adversário, o número (ex.: 16) está desalinhado da carta; no extra dele está certo.
- [x] (v137) Menu que aparece ao clicar numa carta: mais largo e com os cantos levemente arredondados.
- [x] (v137) Quadro do perfil com a Paciência: hoje muito arredondado; quer uma ponta cortada e o resto levemente arredondado.
- [x] (v137) Faixas das fases (os traços de Fase de Batalha etc.): animação ainda seca, melhorar.
- [x] (v136) Ataque: a carta passa por baixo da placa do campo; tem que ir por cima. Ver a colisão entre as cartas no Master Duel.
- [x] (v137) Sincro do adversário: a carta grande apareceu de cabeça para baixo para mim. Ver no MD como aparece a invocação do adversário.
- [x] (v137) Mais distância entre os dois campos (no MD as duas zonas extras do meio dão profundidade) e entre a mão e o campo.
- [x] (v137) O campo se deteriora com a perda de Paciência: rachaduras como muro rachado aparecendo em casas aleatórias (agora ele quer; antes tinha pedido para tirar o escurecer).
- [x] (v137) Ataque direto com mais peso, principalmente o forte: uma animação mais dolorosa que uma névoa de cores.
- [x] (v137) Golpe final: mais lento, como se pegasse impulso; bate, termina de destruir o campo, as cartas da mão do adversário são destruídas uma por uma, e só então aparece VITÓRIA.
- [x] (v137) Tirar o placar de estatísticas do fim (dano causado, maior golpe...). Manter "Paciência de X reduzida a 0", sem mostrar a Paciência que sobrou.
- [x] (v137) Página do capítulo: precisa rolar para ler; tem que caber na tela. Clicar na abertura narrada pula sem explicar.
- [x] (v137) Traço azul acima das cartas no meu lado do campo (na placa): tirar, não precisa.
- [x] (v137) Arrastar uma armadilha para o campo tem que abrir o menu de decisão ("Baixar"), mesmo que seja a única opção.
- [x] (v140) Sincro mais perto da mecânica e da fluidez do MD: os anéis começam enquanto os materiais se desfazem, e a carta espera mais baixo antes de descer.
- [x] (v140) Mais efeitos de Personagem em defesa e ao virar (efeito ao ser virado): 9 Personagens ganharam um efeito ao defender ou ao ser virado, só na história.
- [x] (v140) Mais Sincros, de 1, 2, 3 e 4 estrelas (mais fracas), com sentido. A Sincro NÃO soma estrelas: dois de 4 estrelas dão uma Sincro de 4 estrelas, com algum ganho (efeito ou ATQ/DEF maiores), com equilíbrio. Feito na v137: a Sincro não soma mais (as 4 viraram de 3 e 4 estrelas, com ATQ acima dos dois materiais e o efeito ao entrar). v140: 4 Sincros de 1 e 2 estrelas e Personagens de 1 e 2 estrelas na história.
- [x] (v137) Passar o mouse nas cartas da mão do adversário: um movimento pequeno.
- [x] (v137) Clicar no baralho do adversário mostra quantas cartas tem, como já acontece no extra dele.
- [x] (v137) Tirar o "jogadas sem limite" embaixo do meu perfil.
- [x] (v140) Menu de configurações ainda para ajeitar: painel próprio com Duelo (velocidade das animações, cenas, abertura narrada), Som (efeitos e música, cada um com volume) e Tela.
- [x] (v137) Depois da Batalha, o botão diz "Fase principal": chamar de "Fase principal 2" e deixar claro.
- [x] (v136) Ativação de armadilha do adversário: tirar o círculo roxo em volta da carta (o resto do efeito ele gostou).
- Gostou: seta de ataque, artes, casamento (virar a carta) "100% perfeito", abrir a carta e o cemitério.

### Pedidos de 21/12 (depois de jogar a v140)
- [x] (v141) Às vezes a tela fica preta ao entrar, e ao clicar em "Começar o duelo" a tela fica preta com o duelo rodando por trás. Causa: a página do capítulo escurece antes de trocar e, em tela cheia, o duelo abria dentro dela.
- [x] (v141) Pouso: a carta era posicionada "pela bunda" (deitava aos poucos) e com um zoom estranho, dos dois lados. Agora ela voa no próprio plano do campo e chega inteira de uma vez, no tamanho da casa.
- [x] (v141) Tabuleiro com zoom demais: campo 20% menor (era 10%).
- [x] (v141) A inclinação do campo dá tontura: caiu de 25° para 8° (`--incl-hist`).
- [x] (v141) O texto "Fase principal 2" não cabia no balão: agora numa linha, com a legenda menor embaixo.
- [x] (v141) Rachaduras do tabuleiro com artes próprias (Gemini, três forças: leve, média e forte, cada uma em 3 variações), em vez de traços em código. `ferramentas/rachas_jogo.py` tira o fundo verde e grava em `jogo/ui/`.
- [x] (v142) Cartas mais variadas e com jogabilidade melhor: hoje quase toda armadilha é "quando atacar, destruo o monstro", e os truques são aumentar ATQ e destruir. Quer bem mais cartas e efeitos mais trabalhados (exemplos: tomar o controle por um turno, anular o ataque e devolver o dano, travar uma fase do adversário, pegar uma carta do Cemitério dele, efeitos que dependem de quem está no campo).
  - Feito: 16 cartas novas só da história, 8 de cada lado, com efeitos que não existiam: devolver o dano do ataque (Espelho), encerrar a Batalha (Hora da Janta), adormecer o atacante (Canção de Ninar), cura por quantos Personagens você tem (Abraço), proteger a família de destruição no turno (Ninguém Mexe), trocar ATQ e DEF (Troca de Plantão), chamar do baralho um de mesmas estrelas (Mutirão), dano por quantos Personagens você tem (Arqueira), tomar o atacante por um turno (Lábia), cortar o ATQ pela metade (Pedágio), anular e fazer descartar (Multa), proibir a Batalha do próximo turno (Toque de Recolher), pegar um Personagem do Cemitério dele (Brechó), pegar um Personagem dele emprestado até o fim do turno (Empréstimo), duelo forçado entre dois Personagens (Desafio) e dano pela mão dele (Cobrador). Saíram dos baralhos o Baú Falso e a Contramágica do lado mal, e caíram cópias repetidas de Sino, Bênção e Muralha.
- [x] (v142) O campo ficou com pouco zoom ("ficou ruim"): agora segue as medidas do Master Duel em tela cheia (carta de 71 px em 720 px de altura, casas quadradas e coladas), diminuindo só o necessário para caber a mão e os perfis.
- [x] (v142) O pouso ainda não estava 100%: refeito quadro a quadro pelo vídeo do MD (sobe até um pouco acima da casa, maior e com a sombra embaixo, paira e cai rápido; o brilho vem logo depois).

### Pedidos de 21/12 (depois de jogar a v143)
- [x] (v144) No pouso a carta dava uma quicada. Medido quadro a quadro: ela chegava na casa, subia de novo para "pairar" acima dela e só então descia; ao encostar ainda encolhia e crescia (97% → 102%). Agora o ponto alto fica no caminho, levantado para a câmera, e a carta desce direto e para firme. Também não sobe mais 8 px logo depois do pouso quando ativa um efeito (só acende).
- [x] (v145) O pouso ainda não ia direto para o lugar certo. Nos quadros ampliados, a cópia que voa terminava maior e mais baixa que a carta de verdade e pulava para o lugar na troca. Agora o fim do voo é medido na carta real (posição e tamanho) e o caminho é reto da mão até a casa: a carta só desacelera, se ergue para a câmera no meio e assenta.
- [x] (v144) Ativar armadilha e afins não estava fluido. Medido na gravação: a Cela levava 6 s (2,7 s de carta grande parada, 1 s de brilho e só então o efeito) e os Truques com alvo, 5 s. No Master Duel a carta da corrente fica grande ~1,2 s. Agora a carta grande fica de 1,1 a 2 s, o efeito começa enquanto ela sai e enquanto a carta ainda brilha, a esfera carrega e voa mais rápido e a corrente (CORRENTE, elo grande e RESOLVE) espera menos.

### Sons e música
- [x] **Sons ruins (20/12):** trocar por sons no estilo do Master Duel. Os sons originais da Konami não podem ir para um repositório público (direitos autorais). Usar bibliotecas livres (CC0, como Kenney e Freesound) parecidas, ou gerar.
- [ ] Os sons não podem ser curtos nem abafados: têm que ser soltos e encorpados (18/12 e 19/12). Por exemplo, um "pá" no golpe, uma destruição de verdade e variedade para não repetir.
- [x] Som de dados que pareça dados, tocando junto com a animação (18/12).
- [ ] Música:
  - o volume está baixo (19/12); [x] mais alto no Modo História (v121)
  - ouvir e ajustar as 6 músicas que se revezam.

### Regras perto do Yu-Gi-Oh
- [x] Velocidade de magia, Equipamento destruído junto com o alvo, "uma vez por turno" e sacrifícios. Ajustar os efeitos das cartas a isso. Conferido em 20/12: efeito de Personagem ativado é uma vez por turno, o Equipamento cai junto, o sacrifício existe e só cartas baixadas desde o turno anterior respondem (Truque não responde, como magia normal). v147: efeitos rápidos de Personagem feitos (Clériga, Domadora, Plácido e Good End). v133: velocidade de magia no Modo História: Truque normal, Lugar e Equipamento têm velocidade 1 (não respondem); Truque Rápido e Indireta, 2; Indireta que anula uma ativação (Contramágica), 3. Contra uma velocidade 3 só entra outra 3. O painel da carta mostra a velocidade.
- [x] Sem limite de ações por rodada no Modo História (pedido de 20/12). Conferido: as regras da campanha usam `jogadas: 0` (sem limite); só a Invocação continua uma por turno, como no Yu-Gi-Oh.

### História, cartas e artes
- [x] Baralhos próprios para cada duelo da história e cartas com efeitos e estratégias maiores, para combos no 1x1 (20/12). v142: 16 cartas novas com efeitos variados. v143: cada capítulo tem um tema por lado (`duelo.tema` em `campanha.js`: troca cartas genéricas por cartas do lugar), com o estilo do baralho escrito no cartão de cada duelista.
- [x] Cenas da história animadas (botão "Animar" do Gemini). 22/12: o Gemini só entrega vídeo em 720p (sem opção de 1080p), e o Carlos achou a qualidade ruim em tela cheia. Feitos 2 de teste, fora do Git (`acervo/videos/cena-ponte-c.mp4`, bom; `cena-masmorra-c.mp4`, com o rosto da Virna mudando no meio). O Carlos decidiu: pequeno na página do capítulo (v153, só a ponte por enquanto; os vídeos vão em `acervo/videos/cena-<capítulo>-<c|v>.mp4` e o `artes_jogo.py` copia, sem som e recomprimidos). Na v154 saíram taverna (c e v), ponte-v e masmorra-c; na v155, masmorra-v e covil-v; na v156, covil-c, estrada (c e v) e dragao-c. na v158 (23/12), dragao-v, torre (c e v) e torreSombria-c. na v159 (23/12), torreSombria-v e coroacao (c e v). Completo: 18 vídeos, 9 capítulos nas duas versões.
- [x] Mais artes variadas dos 4, com bases diferentes, e não sempre a mesma ficha (19/12). v152: segunda versão (outra foto de referência, outra pose e outro lugar) das 6 cartas dos 4 que aparecem repetidas no baralho da história: Carlos Mago, Carlos na Rede, Virna Clériga, Virna e Amora, Pedro Paladino e Pedro Dorminhoco. No Modo História, a 2ª cópia de cada uma usa a arte nova (`fotoB` em `cartas.js`, `arteB` marcado pelo motor).
- [x] (v140) A Sincro precisa de arte em cada carta nova; o Gemini faz em paralelo.
- [x] (v140) Artes com gente genérica (Sincros, cartas da história) refeitas com os rostos dos nossos personagens (qualquer figurante; Carlos e Virna seguem os protagonistas).

## B. Já feitos no Modo História (conferir que continuam)
- [x] v116: bordas Master Duel (dourado ativa, azul forte invoca, azul fraco só baixa); rostos de reação de Carlos e Virna.
- [x] v117:
  - mesa inclinada;
  - hover que levanta 35 px;
  - clique que trava a carta, com os botões acima dela;
  - borda em chama parada;
  - sem giro ao baixar;
  - ativação verde ou magenta com selo;
  - corrente escurece a mesa;
  - destruição em cacos;
  - Paciência rolando;
  - botões na cor padrão.
- [x] v118:
  - voo levantado;
  - carta do adversário já vira para ele;
  - tudo 1,5x mais devagar;
  - sem clarões;
  - corrente com cartas grandes, CORRENTE e RESOLVE;
  - só a armadilha espera o turno;
  - dados sem empate;
  - medalhão de jogadas mais à esquerda.
- [x] v119: Sincro com duas iguais; robô que faz Sincro; pouso mais agressivo.
- [x] v120: artes das 4 Sincros; rostos de Pedro e Milena.
- [x] v128/v129 (lista de 20/12 à tarde):
  - áudio sem estouro;
  - campo e pouso medidos no Master Duel;
  - ativação do adversário sem giro;
  - faixas de fase maiores;
  - carta antes do efeito;
  - corrente de elos (sem pontilhado);
  - seta de ataque nova;
  - som na compra;
  - sem compra dupla;
  - campo sem rachar;
  - Sincro depois dos anéis;
  - sem ícone gigante;
  - cenas nítidas com a história em legendas.
- [ ] Efeitos com cara profissional (nível After Effects) em todas as ações: ainda falta (pedido de 20/12).

## C. Registrados, mas congelados pela Lei 1 (celular, 4 jogadores, Coletânea)
Não mexer, a não ser que o Carlos libere.
- Celular: tudo o que foi pedido de 17/12 a 19/12 está feito e aprovado ("perfeito").
  - Arrastar para invocar, seta de ataque, modo deitado, layouts, temas, cartas legíveis e cores por tipo.
  - Duelo online (PeerJS).
  - Mundos Fantasia, Música e Espaço.
- Coletânea: site simples, histórias por texto ou áudio, perguntas por pessoa.
- Ideias antigas ainda abertas fora do Modo História: mais 20 cartas por mundo; fotos de perfil.
- [x] Pouso com destaque, como no Master Duel (21/12, depois da v148): sobe acima da casa, segura e cai; luz nas bordas e emblema da posição. Feito na v149.
- [x] Efeitos maiores e pouso com impacto como no Master Duel, pesquisando no próprio jogo (21/12): receita do pouso e do golpe tirada dos arquivos do MD. Feito na v150. Tag Force e Duel Links não estão instalados; a busca na internet não trouxe dados técnicos deles.
- [x] Pouso das cartas (22/12): a carta virada não tinha destaque nenhum, e o Personagem para cima mostrava as espadas soltas e linhas douradas fora da carta. Na v153 as faixas retas que subiam acima da carta saíram (luz colada na borda), o emblema ficou do tamanho da carta, por cima da arte embranquecida, com espadas largas como no vídeo do MD, e a carta virada acende com luz fria e poeira ao deitar.
- [x] Espadas da invocação artificiais (22/12): trocadas por uma arte desenhada no Gemini (espadas e escudo), na v154.
- [x] Pouso do Personagem forte travando (22/12): efeito mais leve na v154 (menos pontas, sem sombra borrada).
- [x] Som no DUELO! do começo (22/12): toca o som de início de duelo do Master Duel (SE_DUEL_START; no site, estrondo e choque). Feito na v157.
- [x] Espadas da invocação muito sólidas (22/12): o emblema virou luz translúcida, que cresce e se desfaz borrando ao sumir. Feito na v157.
- [x] Ativação da armadilha abrupta (22/12): a carta baixada se ergue, vira de lado em ~0,56 s e assenta (antes virava em 150 ms). Feito na v157.
- [x] Sincro fora do tempo (22/12): tudo numa escala de tempo só; as estrelas sobem e esperam no alto dos anéis e descem junto com a carta; a carta grande que reaparecia depois do pouso ("fez uma Sincro") saiu; som de Sincro do MD. Feito na v157.
- [x] Faixas de fase (22/12): sem a Fase de Compra quando não há compra (1º turno) e sem a Fase de Apoio quando nada acontece nela; ~35% mais rápidas. Feito na v157.
- [x] Efeitos de ataques especiais (23/12): cada Personagem e Sincro ataca do jeito dele, com elemento, objeto e nome de golpe; chefes com faixa. Feito na v160.
- [x] Animação de Sincro ruim e atrasada (23/12): refeita, do clique ao pouso em ~3,4 s (antes ~4,5 s). Feito na v160; falta o Carlos aprovar.
- [x] "E afins" (23/12): cada carta ativada e cada efeito de Personagem com a sua cena (Rugido, Vassourada, Muralha, Cela...) e entrada especial dos 4 chefes. Feito na v161.
- [x] Ajustes de interface para mais imersão (23/12): retratos em traje que reagem, falas em balão, os dois cara a cara antes dos dados, cenário vivo, tensão na Paciência baixa (tela e música), campo com a cor do lugar e janelas do duelo com a moldura da mesa. Feito na v161; falta o Carlos aprovar.
- [x] Revisão dos erros (23/12): fotos de perfil e textos cortados. Feito na v162 (cartas, páginas da história e janelas do duelo).
- [x] Jogabilidade nova (23/12): acontecimento em cada capítulo, habilidade de duelista e estrelas. Regras na v162, tela na v163; falta o Carlos aprovar os nomes e as falas, que foram inventados.
- [x] Próxima história (23/12): campanha 2, "O Controle do Ar-Condicionado" (Nave Família), com 9 capítulos, 6 finais, o termostato, 33 golpes, cena de cada carta e falas próprias. No ar na v164 (24/12), com **artes provisórias**. Falta o Carlos aprovar a história, os nomes e as falas, que foram inventados.
- [x] Artes definitivas da campanha 2 (26/12): 2 fichas dos vilões, 2 chefes, 4 Sincros, 18 cartas, 9 cenários, 30 cenas, 16 poses e 24 objetos dos golpes, geradas no Gemini, conferidas e no jogo no computador do Carlos (`?v=206`). A carta da Virna Capitã foi refeita com os óculos dela. No site, só quando ele disser. Vídeos das cenas da nave ainda não existem.
- [x] Mais imersão na interface (24/12): a mesa da nave com metal, cantoneiras, medalhão e letra próprios (era o bronze do reino), balões na letra de cada mundo e avisos da batalha legíveis. Feito na v165; falta o Carlos aprovar.
- [x] Texto errado de sacrifício (24/12): a Lhama tem 3 estrelas e dizia que entrava "sem sacrifício" com a Milena em campo. Agora diz "Invocação Especial: com Milena no seu campo, pode entrar da mão sem gastar a invocação do turno". Só quem tem 5 estrelas ou mais fala em sacrifício. Feito na v166.
- [x] Muito mais cartas, com efeitos variados de verdade (24/12): 90 cartas novas (25 Personagens, 33 Truques e 32 Indiretas), cada uma com cena própria. As Indiretas passaram de 23 para 55, com 37 efeitos diferentes. Feito na v166.
- [x] Robô que sempre enchia o campo de armadilhas (24/12): baixa 1 ou 2 por turno, no máximo 2 ou 3 viradas, e só responde quando vale a pena. Metade de cada baralho é sorteada, então o mesmo capítulo muda a cada duelo. Feito na v166.
- [x] Pessoas e artes novas da pasta do jogo de luta (24/12): 10 pessoas novas no reino, e a arte nova do Plácido. Feito na v166. As cartas são ficção de fantasia: falta a família aprovar.
- [x] Nomes de verdade de volta no jogo e nas cartas (24/12). Feito na v166, no computador dele.
- [x] Publicar os nomes reais no GitHub e no site (24/12, com o sim dele): lista em `jogo/nomes.js`, no ar na v113 do site. O último nome que estava de fora entrou na v114, também com o sim dele.
- [x] Artes definitivas das cartas da v166 (25/12): as 95 da PARTE 12 (72 do reino e 23 da nave) geradas no Gemini, conferidas uma a uma e no jogo. Publicadas no site no mesmo dia, com o sim do Carlos (`?v=203`).
- [x] Repositório privado e site fora do ar (25/12): pedido e **cancelado no mesmo dia**. O repositório continua público, e o site (jogo e Coletânea) voltou como estava, na v114.
- [x] Modo História no site (25/12, com o sim dele): publicado com as duas campanhas. Aparece no menu do computador; o celular continua como estava.
- [x] Mesa de 4 pessoas igual ao duelo do Modo História (26/12): no computador, a mesa de 3 e 4 usa o campo, os golpes, as cenas de cada carta, os sons, as janelas, a corrente e as regras do duelo da história, com fim próprio (a ordem de quem saiu). Feito na v167 (`?v=208`); falta o Carlos aprovar. O duelo online e o celular continuam como estavam.
- [x] Rostos de reação dos quatro com roupa normal na mesa de 3 e 4 (26/12, com o sim dele): 12 rostos (dor, vitória e susto) gerados no Gemini. Feito na v168 (`?v=209`); falta o Carlos aprovar.
- [x] Dados no online (27/12): só o criador da sala clica, e a animação aparece para todos. Feito na v176.
- [x] Textos que mudavam de formato ao passar o mouse entre as histórias (27/12). Feito na v176.
- [x] Modo História online, Carlos contra a Virna de verdade (27/12). Feito na v176; falta testar com dois aparelhos.
- [x] Conferir se as regras batem com as cartas (27/12): `ferramentas/regras_teste.js`, 70 contas certas. Feito na v177.
- [x] Mais histórias no Modo História (27/12): campanha 3, "Só Mais Uma", com 9 capítulos, 6 finais, a regra da Plateia e artes próprias. Feito na v178; falta o Carlos aprovar a história, os nomes e as falas, que foram inventados.
- [x] **Regra fixa** (27/12): toda carta nova, inclusive da história, vai também para os duelos online e contra robôs. Feito na v177.
- [x] Entrada do Modo História clara (27/12): tela de título com um botão só (Começar ou Continuar), depois "Quem é quem" e o tabuleiro. Feito na v179; falta o Carlos aprovar.
- [x] Cenas que piscavam, pior ao clicar (27/12): um tocador só para todas, com as imagens prontas antes de aparecer e uma frase por clique. Feito na v179.
- [x] Sem dados na história; o vilão sempre começa (27/12). Feito na v179.
- [x] Reações mais bem colocadas, balões menores e um formato para cada reação (27/12): ao lado do campo, nunca por cima das cartas (no celular, sobre a borda do campo). Feito na v179.
- [x] Hora de responder ao adversário (27/12): a mesa escurece, a jogada dele acende e as suas cartas sobem numa bandeja embaixo. Feito na v179.
- [x] Efeito de derrota sem rabiscos (27/12): o campo se apaga e vira cinza; a trinca na tela saiu, e as rachaduras das casas são no máximo 3. Feito na v179.
- [x] História com trajetória num tabuleiro e as três campanhas ligadas (27/12): "O Domingo das Três Relíquias". Feito na v179; falta o Carlos aprovar os textos, que foram inventados.
- [ ] Artes próprias da jornada (tabuleiros pintados, fenda, eras, prólogo e epílogo): pedidos na PARTE 17 de `acervo/PROMPTS-HISTORIA.txt`. Por enquanto as cenas são montadas com as artes que já existem.
- [x] Painel do capítulo cortado e confuso (27/12, com captura de tela): informações em blocos, rolagem própria e o botão Duelar sempre à vista. Feito na v180.
- [x] Histórias corridas e automáticas ao entrar (27/12): as cenas passam sozinhas no tempo de ler, e o caminho segue sozinho depois do duelo e da parada; clicar só adianta, e dá para pausar ou pular. Feito na v180.
- [x] Mais histórias, no jeito de lenda que sempre volta (27/12): a jornada virou "A Lenda do Domingo", sem número fixo de eras, e entrou a 4ª era, "O Último Pudim" (Russópolis, num futuro distante). Feito na v180; falta o Carlos aprovar a história, os nomes e as falas, que foram inventados.
- [x] Artes próprias de "O Último Pudim" (27/12): cartas, 4 Sincros, fichas, 30 cenas, 16 poses e 8 cenários, da PARTE 18 de `acervo/PROMPTS-HISTORIA.txt`, já no jogo (`?v=246`).
- [x] Tabuleiros pintados das cinco eras (28/12/2026, `?v=249`).
- [x] Combustível sem medidor e efeitos pouco claros (28/12): medidores de Combustível e de Crescendo no painel, com o que cada um faz. Feito na v181.
- [x] Coletânea fora do menu e sem acesso pelo jogo (28/12). Feito na v181; a pasta e os dados continuam guardados.
- [x] Ícone em cima do perfil na mesa de 4 (28/12). Feito na v181.
- [x] "Voltar ao menu" no menu do duelo (28/12). Feito na v181.
- [x] Botão direito do mouse volta uma tela, como no Master Duel (28/12). Feito na v181.
- [x] Sem o botão de ampliar o campo do adversário no 1x1 (28/12). Feito na v181.
- [x] Baralho extra com animação, escolha mais rápida e materiais clicados no campo (28/12). Feito na v181.
- [x] Aba de cartas travada e desorganizada (28/12): busca, filtros e seções. Feito na v181.
- [x] Baralhos prontos por jogador e por tipo (28/12): 20 baralhos. Feito na v181; falta o Carlos aprovar nomes e descrições, que foram inventados.
- [x] Cartas da história nos baralhos e no jogo normal (28/12): as 232 entram na Mistura, e 103 também estão nos baralhos prontos. Feito na v181.
- [x] Mais Modo História (28/12): 5ª era, "O Bule Sem Fundo". Feito na v181; falta o Carlos aprovar a história, os nomes e as falas, que foram inventados.
- [x] Artes de "O Bule Sem Fundo" (28/12/2026, `?v=249`): 28 cartas e Sincros, 30 cenas, 16 poses, 8 cenários e o tabuleiro. Falta o Carlos ver.
- [x] Continuar aumentando o Modo História (28/12): 6ª era, "Sorvete ou Feijão?", e o baralho Piratas em todos os duelos. Feito na v182; falta o Carlos aprovar a história, os nomes e as falas, que foram inventados.
- [x] Baralho extra: cartas que não dá para fazer apareciam claras e só depois escureciam (28/12). Feito na v183.
- [x] Mais Fusões (28/12): 13 novas, com arte própria. Feito na v183; falta o Carlos aprovar nomes e frases, que foram inventados.
- [x] Equilibrar melhor o jogo (28/12): Personagens de sacrifício, robô, baralhos prontos e capítulos. Feito na v183.
- [x] Artes da 6ª era, "Sorvete ou Feijão?" (28/12). Feito na v183; falta o Carlos ver.
- [x] Tirar as Fusões que não fazem sentido (28/12): as duas saíram. v184.
- [x] Cenas e vídeos em tela cheia com qualidade ruim (28/12): cenas e vídeos refeitos em 1920 x 1080; o Carlos aprovou em 29/12. v184.
- [x] Outra história (28/12): 7ª era, "A Última Rede na Sombra", com todas as artes. v184; falta o Carlos ver e aprovar os textos.
- [x] Baralho extra (28/12): a pilha se mexe com o mouse, a janela abre com todas as cartas prontas, um clique seleciona e dois cliques seguidos ampliam. v185.
- [x] Continuar aumentando o Modo História (28/12): 8ª era, "O Cobertor Curto". v185; artes completas em 28/12; falta o Carlos aprovar os textos.

## 29/12/2026

- [x] Tirar um dos amigos de todo o jogo e da galeria (o nome está em `acervo/APELIDOS.md`). Publicado no site e na galeria (`?v=257`). Não voltar a usar em carta, arte nem texto.
- [x] Interface mais homogênea, fluida e enxuta, e com personalidade como a do duelo, no menu e no resto (29/12): menu único no computador e no celular, e páginas da história com a mesma linguagem. Feito na v186.
- [x] Portal animado e interativo no fim de cada história, para clicar e ir à seguinte (29/12). Feito na v186, com uma moldura por era; falta o Carlos ver.
- [x] 9ª era, "O Primeiro Domingo" (29/12): feita na v186, com todas as artes. Textos aprovados pelo Carlos em 29/12/2026.
- [x] 10ª era, "A Esponja de Ouro" (29/12): história, cartas, baralho, golpes e testes prontos. Artes (PARTE 27 de `acervo/PROMPTS-HISTORIA.txt`): todas as 131 prontas e no jogo desde 01/01/2027. Textos aprovados e publicada no site em 01/01/2027 (`?v=264`). Depois de publicar: na entrada da história, em telas de ~1024 px, o 10º ícone saía da moldura; corrigido e publicado em 01/01/2027 (`tabuleiro.css?v=265`).

## 29/12/2026 — Fusão que não atacava

- [x] Milena, Montada na Lhama, com a carta de atacar duas vezes e a de mais ATQ, não atacava: era a trava "Fusão não ataca no turno em que entra", que saiu.
