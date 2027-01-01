# Jogo da Família: como trabalhar neste projeto

Jogo de cartas satírico (estilo Yu-Gi-Oh!) sobre a família do Carlos, da Virna, do Pedro e da Milena.
Fase atual: **juntar histórias, pessoas e fotos** na Coletânea. As cartas vêm depois.

> Este repositório é **público**. Aqui vão só código, regras e ideias.
> Os dados da família (histórias, pessoas, fotos) ficam na planilha e no Drive do Carlos, nunca no repositório.
> Nunca grave aqui o código da família nem a chave do Gemini.

## Coletânea (site)

- Site: `coletanea/` (GitHub Pages). Servidor: `backend/Code.gs` (Google Apps Script).
- Ao mudar arquivos do site, aumente o `?v=N` em `coletanea/index.html`.
- Ao mudar o `Code.gs`, o Carlos precisa colar o arquivo novo no Apps Script, pôr o código da família na linha 14 e implantar uma **nova versão**.
- Na planilha, a família só deve ler. Para mudar, use o site (o servidor conserta abas mexidas, mas é melhor evitar).

## Quando o Carlos contar histórias aqui no chat (por texto ou áudio transcrito)

1. Separe o que foi dito em **histórias** (uma por acontecimento, com a 1ª linha como título) e **pessoas** (nome e um texto com quem é na família, características, personalidade, manias e bordões).
2. Ajuste o texto: tire vícios de fala e repetições e organize, **sem inventar nada** e mantendo o jeito de falar e as frases famosas entre aspas. Na dúvida, escreva "acho que…", como ele disse.
3. Se uma pessoa já existe, atualize o texto dela em vez de criar outra.
4. Adicione pelo ajudante `ferramentas/coletanea.py` (`listar`, `lote`, `apagar`, `transcrever`, `acervo`). O código da família vai só na variável de ambiente `COLET_CODIGO`; peça ao Carlos se não souber.
5. Apagar é sempre mandar para a lixeira, nunca apagar de vez.

## Acervo para as artes

- `python -I ferramentas/coletanea.py acervo` baixa fotos (numeradas, o número nunca muda), pessoas e histórias para `acervo/`, que fica fora do Git.
- `acervo/PROMPTS-ARTE.txt` tem o estilo base e um prompt por foto para o Gemini. Fotos novas: rode de novo e acrescente os prompts.
- **Progresso e passo a passo das artes ficam em `acervo/CLAUDE.md`** (fora do Git). Leia antes de continuar a gerar.
- Resumo do método:
  - Gere só no site do Gemini, pelo **Claude in Chrome**: o navegador do app abre "Salvar como" a cada download.
  - Use até 4 abas ao mesmo tempo e não interrompa geração lenta.
  - Baixe uma imagem por vez e rode `acervo/renomear.ps1 <nome>` (ex.: `44`, `039-paulo`): ele renomeia e leva a arte da Downloads para `acervo/artes/`, onde ficam todas as artes prontas.
- Recortes de pessoas sem foto sozinha vão para `acervo/fotos/NNN-apelido.jpg` (sempre o **apelido**, porque o nome do arquivo vai para o `jogo/cartas.js`), com um bloco próprio em `PROMPTS-ARTE.txt` logo depois do bloco da foto de origem.

## Mesa de teste (jogo)

- `jogo/` (GitHub Pages): o duelo, no computador e no celular, contra robôs ou online. `cartas.js` tem as cartas da família; `motor.js` tem as regras (estado, ações, efeitos, robôs e turno), sem nada de tela; `jogo.js` tem a tela (desenho, animações, sons e toques). O motor pede tudo o que é visual à `tela` (`Motor.ligar` no jogo.js).
- Teste das regras no terminal: `node ferramentas/duelo_teste.js <semente> <jogadores> <partidas>` roda partidas inteiras entre robôs. No navegador (localhost), `?robo&semente=N` repete a mesma partida.
- Cada carta liga a sua arte pelo campo `foto` (o nome do arquivo, sem extensão). As **artes** das cartas (os desenhos do Gemini) ficam no site, em `jogo/artes/`: o Carlos liberou (17/12/2026). As **fotos** originais continuam fora do repositório.
- Depois de baixar artes novas, rode `python -I ferramentas/artes_jogo.py`: ele copia, reduzidas, só as artes que as cartas usam e atualiza `jogo/artes/lista.js`. Toda arte nova pede uma carta em `cartas.js`.
- Carta de história sem foto boa leva `precisaFoto: true`. O que fotografar para cada uma está em `docs/FOTOS-PARA-CARTAS.md`.
- Ao mudar arquivos do jogo, aumente o `?v=N` em `jogo/index.html`.
- **Para continuar o desenvolvimento** (o que falta, o gosto do Carlos para a mesa e um prompt pronto para o próximo agente): `docs/CONTINUAR.md`. Atualize esse arquivo ao terminar uma etapa.

## Quando chegar a fase das cartas

- **Uma história não é uma carta só.** Cada história pode virar várias cartas: o personagem, uma magia ou "truque", um campo, uma frase famosa, uma reação. E uma carta pode juntar várias histórias. Organize pensando em tudo o que cada história rende.
- Rascunhos de regras e tom: `docs/REGRAS.md`, `docs/LORE.md` e `docs/CRIANDO-CARTAS.md`. As histórias reais da Coletânea valem mais que os exemplos desses documentos. Por exemplo, o apelido Epifany veio de uma comanda de jantar, e não de um copo do McDonald's.
- **Nomes:** as cartas, os documentos, os prompts de arte e os nomes de arquivo são escritos com **apelidos** parecidos (easter egg); só Carlos, Virna, Pedro e Milena têm o nome real em todo lugar. Em 24/12/2026 o Carlos pediu os nomes reais de volta e liberou a publicação: quem troca, na hora de mostrar, é o `jogo/nomes.js` (público, lista `NOMES`). O que ainda não pode ser publicado fica em `jogo/nomes-reais.js` (fora do Git, só no computador dele), com o motivo de cada um; no site, essas pessoas continuam com o apelido. **Pessoa nova:** entra em `acervo/APELIDOS.md` e em `jogo/nomes-reais.js`, e só passa para o `nomes.js` com o sim dele. Fora do `nomes.js`, continue sem escrever nome real de outra pessoa no repositório. A Coletânea continua com os nomes reais.
- Algumas informações são **contexto, não piada**: saúde (física ou mental), vícios, brigas de família e assuntos parecidos. Antes de virar carta, pergunte à família se e como pode zoar.

## Pedidos do Carlos e pendências (lista viva: leia antes de começar e atualize ao terminar)

**Lista completa de tudo o que o Carlos pediu: `docs/PEDIDOS-CARLOS.md`.** Leia antes de começar, faça sem perguntar de volta e marque o que terminar.

**Leis (20/12/2026):**
1. **Agora só se mexe no Modo História, Carlos x Virna, 1x1, no computador.** Tudo novo fica atrás de `hist()` (JS) / `.mesa.hist` (CSS). Em 26/12/2026 ele pediu também a **mesa de 3 e 4 pessoas no computador**, igual ao duelo da história (`quatro()` no JS, `.mesa.pc.hist.m4` no CSS). Em 27/12/2026 ele pediu para levar tudo a **todos os duelos** e, no mesmo dia, que o duelo antigo deixe de existir **em qualquer aparelho**: "é pra ser sempre o atual e com as regras atuais, independente". **Esta lei acabou para o duelo: há uma mesa só, e toda mudança vale para computador e celular.**
2. **Não supor nada: pesquisar antes.** Antes de dizer "no Master Duel é assim", olhar as imagens e o vídeo que o Carlos mandou (`C:\Users\vinic\Videos\2026-12-19 12-34-28.mp4`, o mod em `C:\Users\vinic\OneDrive\Documentos\Yugioh`) ou buscar. Exemplo do erro: no Master Duel o campo do adversário **não** fica menor nem mais longe; os dois campos têm praticamente o mesmo tamanho.

Regras fixas: nunca reverter sem perguntar; testar 1x1 e 4 jogadores, no computador e no celular (em pé e deitado). Os menus do celular continuam os dele.

Feito na v116 (20/12/2026): bordas de ação no estilo Master Duel (dourado = dá para ativar, azul forte = dá para invocar ou agir, azul fraco = Truque/Indireta que só dá para baixar, sem borda = sem ação), correndo como fluxo de energia (errado: o Carlos quer chama parada, corrigido na v117); carta da mão sobe com o mouse; painel da carta à esquerda (nome, carta pequena com nível/ATQ/DEF, faixa do tipo, texto); pouso em um movimento só, sem riscos de luz; rostos de reação de Carlos e Virna (dor, vitória, susto) com balão; cenário do Trono em 2K.

Feito na v117 (20/12/2026, só no Modo História 1x1 do computador, atrás de `hist()`), seguindo a especificação que o Carlos colou:
- Mesa inclinada (perspectiva 1200 px; era 25°, e na v141 caiu para 8° porque dava tontura, 21/12/2026), os dois campos do mesmo tamanho de base e 57 px entre eles. O turno fica à esquerda dessa linha e o medalhão da fase à direita. As cartas do adversário ficam viradas 180°, com o ATQ/DEF de pé.
- Mão:
  - passar o mouse levanta 35 px e aumenta para 1,2x em 100 ms, com brilho ciano;
  - clicar levanta a carta inteira e trava nela (as outras param de reagir ao mouse), com os botões logo acima dela;
  - as casas vazias pulsam.
- Bordas de ação como uma chama parada que tremula; não correm em volta da carta.
- Carta para o campo:
  - uma curva só de 250 ms, de 1,2x até o tamanho da casa;
  - sem nenhum giro: a baixada já sai virada;
  - impacto: tremor de 3 px, onda azulada e o ATQ/DEF acendendo;
  - os raios de luz se espalhando foram tirados.
- Ativação: pulso verde (Truque) ou magenta (Indireta) com o selo do tipo. Efeito de Personagem: pulinho, aura dourada e holograma da arte.
- Corrente: a mesa escurece 30%.
- Ataque e dano:
  - golpe em 150 + 120 + 200 ms, com rastro e clarão branco, e tremor do tamanho da diferença de força;
  - carta destruída racha, se parte em cacos e manda uma luz ao Cemitério;
  - dano em número vermelho, e a Paciência pisca, treme e rola em 500 ms.
- Botões de Batalha e Fim do turno na cor padrão. Arte do painel e "ver só a arte" na versão grande (760 px).

Feito na v118 (20/12/2026, só no Modo História 1x1 do computador), depois de medir o vídeo do Master Duel e ler o chat de descrição que o Carlos mandou:
- Carta para o campo como no vídeo: sobe reta e rápida até um pouco acima da casa, levantada da mesa (1,1x, com a sombra embaixo), e desce devagar. São 600 ms para a sua carta e 680 ms para a do adversário.
- A carta do adversário já voa virada para ele (antes virava para você por um instante).
- Tudo 1,5x mais devagar. As mensagens de texto ficam mais tempo, e o golpe segue os tempos do chat: preparação, investida, impacto e volta.
- Sem luzes piscando: sem clarão branco no golpe, sem anéis pulsando na ativação e sem a Paciência piscando. A ativação levanta a carta com um contorno firme da cor do tipo e o selo.
- Corrente como no Master Duel: a mesa escurece, as cartas da corrente aparecem grandes e inclinadas à direita com o número do elo e a palavra CORRENTE, e antes de resolver aparece RESOLVE.
- Só a Indireta (armadilha) baixada espera o próximo turno; o Truque baixado já pode ser usado.
- Os dados nunca empatam na primeira rolada.
- O medalhão de jogadas fica mais à esquerda, logo depois do campo.

Feito na v119 (20/12/2026):
- Sincro, só no Modo História. Dois Personagens seus, para cima e com as mesmas estrelas, vão para o Cemitério, e entra do baralho extra a Sincro com a soma das estrelas (3 + 3 = 6, 4 + 4 = 8). Não gasta a Invocação.
- Cada lado tem 2 Sincros (`window.SINCROS` em `cartas-historia.js`, campo `lado`). A moldura é branca e a animação mostra anéis verdes.
- O robô também faz Sincro, e o `historia_teste` conta quantas acontecem.
- O pouso no campo ficou mais agressivo: a carta sobe rápido, segura no alto e despenca, com tranco, tremor maior e onda dupla.

Feito na v120 (20/12/2026): artes das 4 Sincros e rostos de reação (dor, vitória e susto) do Pedro e da Milena, gerados no Gemini.

Feito na v121 e v122 (20/12/2026, só no Modo História 1x1 do computador): lista completa dos pedidos em `docs/PEDIDOS-CARLOS.md`; tela cheia desde o primeiro clique (e volta se sair); a carta vai ao campo com o caminho visível e o efeito só depois do pouso; clicar no painel ou na carta que o adversário ativou abre a carta inteira; baralho extra no canto (Sincro e Fusão não voltam do Cemitério); defesa sem empurrar o campo; ataque com recuo e ataque direto sem tirar a vida do lugar; efeito de alvo em canvas (esfera com cauda contínua e impacto); compra com o baralho no meio da tela; campo que escurece e racha com a perda de Paciência; falas mais longas; mira sem tracejado nem quadrado vermelho; Sincro com anéis verdes e estrelas; ativação do adversário com a carta grande e um quadro com o texto; sons gravados CC0 em `jogo/sons/` (créditos em `jogo/sons/CREDITOS.txt`) e música mais alta.


Feito na v123 (20/12/2026, só no Modo História 1x1 do computador): baralho, extra e cemitério do adversário com o mesmo espaço (~28 px) até as casas; bordas de ação, casas vazias e medalhão com brilho parado, sem pulsar; tudo 15% mais rápido (ritmo 1,3x em vez de 1,5x); pouso pela especificação do segundo chat do Carlos (curva de Bézier só, ease-in-out cúbico, duração pela distância entre 480 e 760 ms, escala diminuindo aos poucos, sombra que se define e encaixe sutil 97% → 102% → 100%; a mesa só treme com Personagem forte); efeitos de ativação (Personagem, Truque e Indireta) com brilho firme, anel no chão e energia subindo, sem pulsar.
Feito na v124 (20/12/2026, só no Modo História 1x1 do computador): a carta comprada já vira com a frente certa; a compra da Virna é só a carta indo do baralho para a mão (o baralho indo ao meio parecia compra de duas; nas regras ela sempre comprou 1); a Sincro sai do baralho extra, espera no alto sobre os anéis com a mesa escurecida e desce até a casa; o escuro da corrente sempre sai quando a corrente acaba; sons próprios e curtos para abrir carta, menu, corrente e botões (o "rasgar" era o som de cartas em leque); seleção de alvo sem círculos nem cantos: contorno claro e firme e uma setinha parada, dourado com o mouse em cima; o Modo História abre sempre a mesa do computador, mesmo num navegador sem a preferência salva.
Feito na v125 (20/12/2026): a tela cheia não sai mais ao ir do menu para a história e para o duelo (`historia/casca.js`: em tela cheia, a página de cima fica parada e as próximas abrem num quadro por cima; use `irPara(url)` para trocar de página); sons do Modo História refeitos em camadas, longos e graves como os medidos no vídeo do Master Duel (cada som já vem completo, sem somar outro por cima).
Feito na v126 (20/12/2026): reação de corpo inteiro (`reacaoCorpo`, artes `jogo/reacoes/corpo-<quem>-<bem|mal>-<jeito>.webp`, recortadas do fundo verde pelo `artes_jogo.py`) e cenas grandes da história no duelo (`cenaHist`: antes dos dados, na metade da Paciência, por um fio e no fim; imagens em `jogo/cenas/cena-<capítulo>-<c|v>.jpg`, c = Carlos herói). Enquanto a pose não existir, volta o rosto de antes.
Feito na v127 (20/12/2026): faixa de cada fase (Compra, Apoio, Principal 1, Batalha, Principal 2, Final) como no vídeo do Master Duel, na linha entre os campos, azul na sua vez e vermelha na dele; sons do próprio Master Duel, tirados do jogo instalado para `jogo/sons-md/` (fora do Git, porque o repositório é público: só tocam no computador do Carlos; no site ficam os de antes). Para extrair de novo: UnityPy + fsb5 lendo `masterduel_Data/data.unity3d` e `resources.resource`.
Feito na v128 e v129 (20/12/2026, só no Modo História 1x1 do computador), depois de medir o campo e o pouso no vídeo do Master Duel:
- Campo nas medidas do MD: casas quadradas e coladas (6 px), cada campo numa placa firme e escura, com a borda de fora azul (o seu) ou vermelha (o dele).
- Pouso: a carta sobe em pé, para um instante no alto da casa com a sombra embaixo e deita na mesa; o brilho branco do encaixe aparece no fim. A cópia que voa fica na `#camada` (na mesa ela sumia quando a mesa se redesenhava).
- Sons do MD sem estouro (`saidaLimpa`: sem compressor, eco nem filtro); som na compra dos dois; nenhuma carta compra 2 por turno (o Pergaminho da Senha agora cura 400).
- A ativação do adversário só mostra a carta grande, sem girar; primeiro a carta e depois o efeito; sem o selo gigante na Armadilha; a Sincro só aparece depois dos anéis.
- Faixas de fase maiores e mais demoradas.
- O campo não racha nem escurece mais com a perda de Paciência (`desgaste` desligado).
- Corrente de elos de metal de verdade (`correnteElosHist`), sem tracejado; seta de ataque cheia (`setaHist`), fina na carta e larga no alvo.
- Cenas da história no tamanho em que foram geradas, numa moldura, sem zoom, e a abertura do capítulo contada em legendas (`H.abertura`, vindo de `campanha.js`).
Feito na v130 (20/12/2026, só no Modo História 1x1 do computador), depois de gravar duelos inteiros quadro a quadro (ferramenta de gravação no rascunho: Chrome sem tela + CDP, `?historia&robo&assistir&semente=N`) e comparar com o vídeo do Master Duel:
- Ritmo: a tela parada no duelo caiu de 22 vezes (40,7 s) para 7 (17,2 s), contando as 4 da abertura narrada. As faixas de fase seguem os tempos do MD (troca de vez 270 + 470 + 130 ms; fase 130 + 670 + 100 ms), e o medalhão muda antes da faixa.
- Ataque como no MD: a carta sobe na direção da câmera (400 ms), segura e mergulha (120 ms); sem a comparação de ATQ antes do golpe; o dano é um número dourado que nasce em cima de quem apanhou e voa até o painel de Paciência dele (sem o número branco no meio e sem repetir o "−3100"). Personagem virado é revelado antes do golpe.
- Corrente sem linha entre as cartas (como no MD): CORRENTE e RESOLVE mais curtos e cada elo mostrado grande com o número quando resolve.
- Sincro: a carta nasce grande no meio da tela, numa explosão de luz com dois anéis girando, segura, vai para o alto da casa e desce pelos anéis verdes (como a invocação do baralho extra no MD).
- Fim do duelo como no MD: um respiro, a cena dos dois, VITÓRIA ou DERROTA em letras que se juntam por cima da mesa, faixa com o motivo, os dois duelistas com a coroa no vencedor e o placar (dano causado, maior golpe, invocados, Sincros, ativadas, ataques, Personagens no Cemitério, rodadas e minutos).
- Cenas da história de todos os 9 capítulos, nas duas versões (só Carlos e Virna); 12 poses de corpo inteiro (ataque, dor e vitória de cada lado); cenários novos da taverna (era uma escrivaninha com livros), do trono (era cópia do covil) e do covil do dragão. As antigas ficam em `acervo/artes-antigas/`, fora de `acervo/artes/` para o `artes_jogo.py` não ler.
- O jogo inteiro (menu, duelos e Modo História) pode ser instalado como app no computador: `app-pc.webmanifest`, `sw-pc.js` e `app-pc.js` na raiz trocam o manifesto só no computador (o do celular continua o de sempre). No menu do computador aparece "Instalar o jogo no computador" quando o navegador oferece.
Feito na v131 e v132 (20/12/2026, só no Modo História 1x1 do computador):
- Registro do duelo agrupado por turno, com a cor e a foto de quem jogou e a carta citada em miniatura.
- Sacrifício: depois das brasas, um pilar de luz dourada desce na casa (a regra de Invocação-Tributo já existia).
- Sincro do adversário: a revelação fica no meio da mesa (antes saía da tela) e as órbitas são elipses inteiras.
- Golpe como no vídeo do MD: nuvem de fogo laranja em cima do alvo (sem riscos de luz) e número vermelho com contorno branco.
- Poses de susto dos quatro lados (16 poses de corpo inteiro) e cenas dos 6 finais da campanha nas duas versões (`jogo/cenas/cena-fim-<final>-<c|v>.jpg`, na página "Fim da campanha").
Feito na v133 a v135 (21/12/2026, só no Modo História 1x1 do computador):
- Velocidade de magia como no Yu-Gi-Oh: Truque normal, Lugar e Equipamento = 1 (não respondem); Truque Rápido e Indireta = 2; Indireta que anula uma ativação = 3, e contra ela só entra outra 3 (`velocidade` no `motor.js`). O painel da carta mostra a velocidade.
- Golpe de ATQ 2500 ou mais solta uma onda de impulso no chão; de 4000 ou mais, um feixe de luz desce no alvo antes (`impulsoHist`).
- Medalhão da fase e botões de Batalha e Fim do turno com arte própria (`jogo/ui/medalhao.webp`, gerada no Gemini e recortada do fundo verde).
Feito na v136 a v139 (21/12/2026, só no Modo História 1x1 do computador), pelos pedidos de 21/12 em `docs/PEDIDOS-CARLOS.md`:
- Sons do MD sem estouro: um som só por ação (sempre o mesmo) e cada um no volume medido (`NIVEL`, `medir`), com limitador suave.
- Pouso num movimento contínuo (sem sair num flash e ficar lento no alto). O golpe anima uma cópia na `#camada`, por cima da placa do adversário.
- Campo: baralho, extra e cemitério fora da placa, dos dois lados; o número do baralho do adversário alinhado; casas 10% menores, com mais distância entre os campos e até a mão; sem o traço azul.
- Rachaduras de parede em casas sorteadas conforme a Paciência cai (`rachasHist`); trinca na tela no ataque direto forte (`rachaTela`).
- Golpe final mais lento, com impulso; depois o campo e a mão de quem perdeu se quebram um a um, e só então vêm a cena e a VITÓRIA. O fim não tem mais a tabela de números nem a Paciência que sobrou.
- Sincro: não soma estrelas (4 + 4 = Sincro de 4); as 4 Sincros viraram de 3 e 4 estrelas. A do adversário aparece de pé para você.
- Faixas de fase que abrem do meio e com o texto deslizando. Painel da carta mais largo e arredondado, perfil com um canto cortado, sem "jogadas sem limite".
- Botão "Fase principal 2"; clicar no baralho do adversário mostra quantas cartas ele tem; arrastar uma Indireta abre o menu com "Baixar"; a mão do adversário reage ao mouse; a armadilha do adversário sem o anel roxo.
- Página do capítulo cabe na tela (cena à esquerda, texto à direita). Na abertura narrada o clique passa a frase e Esc pula, com um aviso.
Feito na v140 (21/12/2026, só no Modo História 1x1 do computador):
- Efeitos de Personagem ao defender e ao ser virado (`habHist` com `quando: 'defender'` e `'virar'`, só na história); o robô baixa virado quem tem esse efeito.
- Sincros de 1 e 2 estrelas (Soneca da Guilda, Taverna Cheia, Turno da Madrugada, Fofoca do Reino), com Personagens de 1 e 2 estrelas só na história (`nivelHist`).
- Sincro mais fluida: os anéis começam enquanto os materiais se desfazem e a carta espera mais baixo.
- Menu de configurações próprio (`verMenuHist`): velocidade das animações, cenas no meio do duelo, abertura narrada, volume dos efeitos e da música (`volHist`, `som.volumes`), tela cheia e registro do duelo.
- Artes com gente genérica refeitas com os rostos de quem já tem carta (Sincros, Guarda da Coroa, Feitiço, Cela, Portal, Vassourada, Rugido, Bênção, Muralha, Oração, Marmita, Baú Falso, Esfinge e Conta do Dragão). Prompts na PARTE 6 e 7 de `acervo/PROMPTS-HISTORIA.txt`. O `acervo/colar.ps1` guarda a arte anterior em `acervo/artes-antigas/` antes de gravar por cima.
Feito na v141 (21/12/2026, só no Modo História 1x1 do computador):
- Tela preta ao começar o duelo: a página do capítulo escurecia antes de trocar e, em tela cheia, o duelo abria dentro dela. O `casca.js` agora desfaz o escurecer antes de abrir a próxima página.
- Campo inclinado só 8° (`--incl-hist`) e 20% menor.
- Pouso no plano do campo (`voarHist`): a cópia voa dentro de uma caixa com a mesma inclinação do campo, então chega inteira e no tamanho da casa, dos dois lados. O voo antigo, reto na tela, ficou como `voarHistTela`, para quando não dá para medir.
- Rachaduras do tabuleiro com artes do Gemini (`acervo/artes/geral/racha-leve|media|forte.png`, fundo verde); `python -I ferramentas/rachas_jogo.py` grava `jogo/ui/racha-N-V.webp`. Cada uma aparece maior que a casa, para ver a pedra quebrada.
- "Fase principal 2" cabe no balão.
- `Jogar.bat` na raiz liga o servidor local (porta 8767) se não estiver ligado e abre o menu do jogo.
Feito na v142 (21/12/2026, só no Modo História 1x1 do computador):
- Campo nas medidas do Master Duel em tela cheia (carta de ~71 px em 720 px de altura, casas de 1,6x a carta, coladas), encolhendo só o necessário para caber a mão (`caber` em `tamanhos`); o seu perfil fica preso no canto de baixo e o campo do adversário desce para o perfil dele não cobrir o baralho extra.
- Pouso medido quadro a quadro no vídeo do MD: sobe até acima da casa (1,15x, com a sombra embaixo), paira e cai rápido; o brilho vem logo depois.
- 16 cartas novas da história (8 de cada lado) com efeitos novos no `motor.js`: refletir, encerrarBatalha, adormecer, abraco, blindar, trocarAD, chamarIguais, flechas, roubarAtacante, pedagio, semBatalha, roubarCemiterio, emprestar, descartarAtivador, desafio e cobranca (`travaBatalha`, `volta` para o controle que volta ao dono, alvo `parenteQualquer`). O robô sabe usar todas, e o `historia_teste` conta quantas vezes cada uma entra. Artes na PARTE 8 de `acervo/PROMPTS-HISTORIA.txt`.
Feito na v143 (21/12/2026, só no Modo História):
- Baralho próprio em cada capítulo: `duelo.tema` tem, por lado, as cartas que saem (`tira`), as que entram (`poe`, marcadas com ✦) e o estilo (ex.: "Casa cheia: cura e Paciência sobrando"), mostrado no cartão do duelista. O baralho sai sempre de `CAMPANHAS.fantasia.montar()`, usado pela página e pelo `historia_teste`.
- Botões de configurações e do registro do duelo com a moldura do medalhão.
- A página da história carrega `campanha.js` e as cartas com a versão nova (estava em `?v=5`).
Feito na v144 (21/12/2026, só no Modo História 1x1 do computador):
- Pouso firme: o ponto alto do voo fica no caminho da carta (um pouco antes da casa, levantado para a câmera), sem passar da casa e voltar; sem o encaixe 97% → 102%; a ativação na casa só acende, sem subir.
- Ativação mais fluida (medida na gravação: Cela 6 s, Truque com alvo 5 s): carta grande de 1,1 a 2 s (`destaqueHist`), o efeito começa enquanto ela sai e com a carta ainda acesa (`ativacaoHist`), esfera mais rápida (`raioHist`) e corrente com esperas menores.
Feito na v145 (21/12/2026, só no Modo História 1x1 do computador):
- Pouso que vai direto ao lugar certo: o fim do voo é medido na carta real (`voarHist` põe a cópia no fim, compara com `el` na tela e corrige posição e tamanho) e o caminho é reto, só desacelerando, com a carta se erguendo para a câmera no meio.
- Personagem muito forte (peso 3) racha o chão da casa ao pousar (`.racha-pouso`, arte `jogo/ui/racha-3-N.webp`), com poeira e a mesa afundando mais.
Feito na v146 (21/12/2026, só no Modo História 1x1 do computador), pelo golpe do vídeo do Master Duel:
- Golpe com uma esfera de energia na cor de quem ataca (azul no bem, roxo no mal) que explode em cima do alvo e solta lascas (`esferaGolpe`); com ATQ 2500 ou mais, chamas largas sobem do alvo (`chamasHist`); no ataque direto, uma cúpula clara em volta de quem apanhou (`cupulaHist`).
- ATAQUE DIRETO entra enquanto a carta sobe e sai antes da batida (`letreiro` tipo `'junta rapido'`); a faixa antiga do motor não aparece mais no Modo História.
Feito na v147 (21/12/2026, só no Modo História): efeito rápido de Personagem, como o do Yu-Gi-Oh (`habHist` com `quando: 'rapido'` e `gatilho`: ataque, invocacao, ativacao ou livre). O Personagem para cima responde na vez do adversário, 1 vez por turno, com velocidade 2, e fica no campo depois (`habRapido`, `fonteRapida` no `motor.js`). Têm efeito rápido: Clériga (o atacante perde 600), Domadora (invocado de ATQ 1500+ pega no sono), Plácido (para o ataque) e Good End (+500 de ATQ a um seu). O `historia_teste` conta os efeitos rápidos. Ao mudar `cartas-historia.js`, aumente também o `?v=` em `historia/index.html`: o baralho do duelo sai de lá.
Feito na v148 (21/12/2026, só no Modo História 1x1 do computador): escolha de alvo mais clara (o resto da mesa escurece, o alvo sobe uma vez com o contorno e a seta é maior); conferidos no navegador a carta da mão que trava e volta sem tremer e o verso das cartas sem bug no hover.
Feito na v149 (21/12/2026, só no Modo História 1x1 do computador), pelo pouso medido de novo no vídeo do MD (24,95 a 26,3 s):
- A carta vai da mão até acima da casa, erguida para a câmera e um pouco maior, com a sombra já na casa (42% do voo); segura no alto (24%) e cai reta, acelerando, na casa medida (34%).
- Ao tocar, uma luz branca sobe pelas bordas (`bordaLuzHist`) e o emblema da posição aparece grande por cima por ~0,7 s (`emblemaHist`: espadas cruzadas em ataque, escudo em defesa; carta virada e Truque não têm).
- O efeito "ao entrar" só começa depois do emblema; Personagem sem efeito ao entrar não acende mais.
- Sem o contorno da casa que girava antes da carta em defesa chegar (`.casa` escondida no Modo História); a carta que ainda voa fica escondida se a mesa se redesenhar (`voando`).
Feito na v150 (21/12/2026, só no Modo História 1x1 do computador), com a receita dos efeitos tirada do próprio Master Duel instalado (UnityPy lendo `masterduel_Data/data.unity3d`: `fxp_somldg_Hand_001`, `fxp_somldg_Special_S1/S2_001`, `fxp_OverFrame_Landing`, `fxp_hit*_S2_001`; só tempos, tamanhos e curvas, redesenhados no canvas, nenhuma textura do jogo no repositório):
- Pouso (`pousoMD`): todo Personagem em pé solta uma parede de luz quente pelas bordas (0 → 1 em 15% → 0 em 1 s) e um clarão na carta; o emblema entra 0,11 s depois. Peso 2: anel no chão, sombra em volta, coroa dourada de 0,3 s, moldura de pontas, faíscas e poeira de 1,8 s. Peso 3: tudo 1,5x, contorno da moldura em arco-íris (aos 0,6 s) e brilhos flutuando.
- Golpe (`golpeMD`, junto da esfera): anel de choque de 0,2 s, estrela de luz que encolhe em 0,4 s, luz no meio por 2 s, anel largo de 1 s e três estouros menores em volta.
Feito na v151 (22/12/2026, só no Modo História do computador): tela inicial própria (`capaPC` em `historia/index.html`, só com `min-width: 1000px` e mouse): cenário do capítulo atual em tela cheia, Carlos e Virna de corpo inteiro (poses de ataque, a do bem espelhada) se encarando, menu à esquerda, progresso dos 4 capítulos e poeira em canvas; botão "Mapa da campanha" (`mapa()`) com as etapas, os caminhos do bem e do mal, o caminho feito e os 6 finais. Conferidos e marcados em `docs/PEDIDOS-CARLOS.md`: estrelas no lugar das bolinhas, cemitério redondo e baralho longe da mão (v111), e a Fusão em furacão no Modo História.
Feito na v152 (22/12/2026, só no Modo História): segunda versão da arte das 6 cartas dos 4 que se repetem no baralho (Carlos Mago, Rede, Virna Clériga, Virna e Amora, Pedro Paladino e Dorminhoco), geradas no Gemini com outra foto e outra pose (PARTE 9 de `acervo/PROMPTS-HISTORIA.txt`). A carta tem `fotoB`; no Modo História o motor marca a 2ª cópia com `arteB` e o `arteDe` do jogo.js usa a arte nova. O `artes_jogo.py` também copia as artes de `fotoB`. Vídeos das cenas: o Gemini só dá 720p; ficaram parados até o Carlos decidir.
Feito na v153 (22/12/2026, só no Modo História):
- Vídeo da cena pequeno na página do capítulo (`CENAS_VIDEO` em `jogo/cenas/lista.js`, até 860 px, com a imagem parada de capa). O `artes_jogo.py` copia `acervo/videos/cena-*.mp4` sem som, recomprimidos com o ffmpeg; os ruins ficam em `acervo/videos/descartados/`. Por enquanto só a ponte (versão do Carlos herói).
- Pouso: sem as faixas de luz retas que subiam acima da carta (pareciam pilares dourados na casa de cima); a luz fica colada na borda e a coroa e a moldura de pontas ficam perto da carta. O emblema (`emblemaHist`) tem o tamanho da carta, por cima da arte embranquecida, com espadas largas como no MD. A carta virada acende ao deitar (`pousoMD(er, 1, true)`: luz fria, clarão e poeira).
Feito na v154 (22/12/2026, só no Modo História):
- Vídeos das cenas da taverna (as duas versões), da ponte da Virna e da masmorra do Carlos (5 no total, com o da ponte do Carlos). O Gemini bloqueia novos vídeos depois de uns 4 seguidos e libera horas depois; faltam masmorra-v e os capítulos 3 e 4 (textos de animação em `acervo/PROMPTS-CENAS.txt`, "VÍDEOS DAS CENAS"; `acervo/pegavideo.sh <nome>` leva o vídeo da Downloads e faz uma prancha).
- Emblema do pouso com arte desenhada no Gemini (`jogo/ui/emblema-espadas.webp` e `emblema-escudo.webp`, recortadas do verde pelo `artes_jogo.py`), no lugar do desenho em SVG, que ficou só de reserva.
- Pouso do Personagem forte mais leve: 90 pontas na moldura em vez de 150, sem degradê nem sombra borrada em cada uma.
Feito na v155 e v156 (22/12/2026, só no Modo História): mais vídeos das cenas na página do capítulo (masmorra-v, covil c e v, estrada c e v, dragao-c; 11 no total). Faltam dragao-v, torre, torreSombria e coroacao (c e v).
Feito na v157 (22/12/2026, só no Modo História): som de início no DUELO! (`som.inicio`, SE_DUEL_START); emblema do pouso como luz translúcida que cresce e se desfaz; carta baixada que vira devagar ao ser ativada ou revelada (~0,56 s, erguendo um pouco); Sincro numa escala de tempo só (estrelas esperam no alto dos anéis e descem com a carta), sem o destaque repetido depois do pouso e com o som de Sincro do MD; faixas de Compra e Apoio só quando a fase tem algo, e todas ~35% mais rápidas.
Feito na v158 (23/12/2026, só no Modo História): vídeos do dragão da Virna, da torre (c e v) e da torre sombria do Carlos na página do capítulo (15 no total).
Feito na v159 (23/12/2026, só no Modo História): vídeos da torre sombria da Virna e da coroação (c e v). Com eles, os 9 capítulos têm vídeo nas duas versões (18 no total).
Feito na v160 (23/12/2026, só no Modo História 1x1 do computador):
- Sincro refeita (`jogo/efeitos-historia.js`): do clique ao pouso caiu de ~4,5 s para ~3,4 s, com anéis, estrelas e carta numa escala de tempo só; o efeito "ao entrar" só começa depois do pouso.
- Ataque próprio de cada Personagem e Sincro (`jogo/golpes-historia.js`, tabela `GOLPES`: técnica, elemento e nome): martelo, espada, flechas, vassoura, alaúde, caneca, travesseiro, lhamas, gatas, boletos, grimório, coroa, bafo, feixe de luz etc. Personagem sem golpe próprio usa a técnica `corpo` com o elemento do atributo. Os chefes ganham uma faixa com o rosto e o nome do golpe no 1º ataque (e em todo golpe final); dá para desligar em Configurações.
- A carta destruída some conforme o golpe (queima, corta, vira pétalas ou plumas, é varrida...).
- Objetos dos golpes pintados no Gemini (`acervo/artes/geral/golpe-*` e `golpes-*`, prompts na PARTE 10 de `acervo/PROMPTS-HISTORIA.txt`); `python -I ferramentas/artes_jogo.py --golpes` recorta só eles para `jogo/golpes/`.
- O letreiro ATAQUE DIRETO sai antes da batida.
Feito na v161 (23/12/2026, só no Modo História 1x1 do computador):
- Cada carta ativada e cada efeito de Personagem tem a sua cena (`jogo/magias-historia.js`: `MAGIA` por carta, `POR_FX` por efeito, `HAB` por Personagem), com objetos desenhados em `jogo/golpes/desenhos.js` (SVG; os pintados no Gemini entram depois pelo mesmo nome). Os chefes têm uma entrada própria (`chefeFx`).
- Imersão (`jogo/imersao-historia.js`): retratos em traje que reagem (`jogo/reacoes/rosto-*`, cortados das poses pelo `artes_jogo.py --rostos`), falas curtas em balão (`jogo/falas-historia.js`), os dois cara a cara antes dos dados (fala de cada um em `falas` no capítulo), cenário vivo (fogo, névoa, poeira) e tensão quando alguém está com 25% da Paciência ou menos (bordas da tela e música `DECISAO`). Tudo desliga em Configurações.
- Mesa: a placa do campo tem a cor do lugar (`data-lugar`, `--pl-*`) e cantoneiras de bronze (`--cantos`); os dois painéis têm o mesmo tamanho; cursor próprio; as janelas do duelo (configurações, registro, cemitério, baralho extra, resposta, descarte) usam a mesma moldura (`.sobre.hist-pc`).
- Corrente mais curta, com o selo do elo se partindo quando ele resolve; a janela de descarte não cobre mais a mão; o painel não pula mais no tremor do golpe.
- Cinco cenários largos estavam trocados desde a v116 (ponte, masmorra, estrada, torre e torre sombria) e foram corrigidos.
Feito na v162 (24/12/2026, só no computador), pelo pedido do Carlos ("tem erros, como as fotos de perfil, os textos aparecem cortados"):
- Texto das cartas: nome, tipo e efeito se ajustam sozinhos ao espaço da carta (307 cartas medidas, nenhuma corta) e o painel da esquerda mostra o texto inteiro.
- Fotos de perfil: rosto em traje também no registro, na espera, no fim do duelo e na página do capítulo; quem perde continua com o rosto (antes virava uma caveira).
- Páginas da história (capa, lados, capítulo, mapa, galeria, resultado e final) cabem na tela sem cortar; janelas do duelo com botão de fechar, Esc e rolagem por dentro da moldura; pelo menos metade de cada carta da mão aparece em janela baixa.
- Regras novas no `motor.js` (só na história): acontecimento do capítulo, habilidade de duelista, estrelas e ar-condicionado (`S.evento`, `P.duelista`, `S.est`, `S.termo`).
Feito na v163 (24/12/2026, só no Modo História 1x1 do computador): a jogabilidade nova na tela, em `jogo/capitulo-historia.js`:
- **Acontecimento do capítulo** (`duelo.evento`: rodada, esfinge, ronda, todosPerdem, solavanco, boleto, roteador, escuro, torcida e os 9 do espaço): selo à esquerda da linha do meio com a contagem dos turnos, faixa com o texto quando acontece (a primeira vez dá tempo de ler; clique ou tecla pula) e uma cena própria para cada um (tabela `EV`).
- **Habilidade de duelista** (`habilidades` na campanha): botão junto do painel de cada um, que carrega quando se perde 2000 de Paciência e vale 1 vez por duelo; corte com o corpo inteiro, o nome e a fala, e uma cena para cada uma (tabela `HB`). O robô também usa.
- **Estrelas do capítulo**: vencer e mais 2 objetivos (`OBJETIVOS` em `campanha.js`); a janela do selo mostra o andamento, e a página do resultado e o mapa guardam as estrelas.
- Casas marcadas (meteoros), "Desviar" no menu da carta, contador de combustível, turno no escuro e gelo ou calor nas bordas da tela já funcionam e entram com a campanha do espaço.
- Os desenhos dos acontecimentos e das habilidades ficam em `jogo/golpes/desenhos.js` (`ICONE_CAP` liga cada um ao seu) e aparecem também nas páginas da história, no lugar dos emojis.
- Fim do duelo sem as sobras da mesa antiga (faixa "saiu do jogo" e gritos de gibi); narração do capítulo na fonte da história.
Feito na v164 (24/12/2026, só no Modo História 1x1 do computador): **campanha 2 no ar, "O Controle do Ar-Condicionado"** (Nave Família), escolhida na entrada do Modo História:
- Dados em `historia/campanha-espaco.js` (9 capítulos, 6 finais) e cartas em `jogo/cartas-historia-espaco.js`. Regra própria: o termostato (`S.termo`), que muda o ATQ e a DEF de todo mundo; o Combustível aparece no painel de cada um.
- `jogo/espaco-historia.js`: 33 golpes (14 técnicas novas, elemento gelo), a cena de cada Truque e Indireta do espaço e a dos efeitos dos Personagens. Os objetos ficam em `jogo/golpes/desenhos-espaco.js`. O selo dos golpes no espaço são órbitas, e a carta destruída pelo frio congela e se parte.
- Nove lugares com cenário vivo e placa na cor de cada um, falas próprias (`FALAS_HIST.espaco`), cara a cara e rostos em uniforme; a mesa ganha geada ou brilho de calor nas bordas conforme a temperatura.
- **As artes novas eram provisórias até 26/12/2026** (agora são do Gemini): recortes das artes que já existiam, feitos por `ferramentas/artes_espaco.py` (o que ele fez está em `acervo/artes/espaco/provisorias.json`; ele nunca escreve por cima de arte nova). Enquanto não há cena pintada (`cena-<capítulo>-<c|v>`), a abertura e as páginas montam o cenário com os dois de corpo inteiro. Enquanto não há poses de dor e vitória, as cenas do meio e do fim usam quadros grandes cortados das cartas (`jogo/reacoes/busto-espaco-*`). Pedidos definitivos na PARTE 11 de `acervo/PROMPTS-HISTORIA.txt`.
- Entrada dos chefes com o nome partido em título e complemento (`partirNome`), e a cena final escura até o VITÓRIA entrar (`segura` em `cenaHist`).
- Tempos corrigidos: no `element.animate`, a curva (`easing`) dada nas opções vale para a animação inteira, e não para cada trecho. Por isso reações, balões, a faixa do golpe e as figuras do fim começavam a sumir antes da metade do tempo. **Em animação com trecho parado, ponha a curva dentro de cada quadro.**
- Equilíbrio medido com 600 duelos por capítulo, dos dois lados: o bem vence de 42% a 64% nas duas campanhas. O baralho do mal no espaço passou a ter de 31 a 38 cartas.
- Em tela de 1920 px as páginas da história crescem 1,2x (`--z` em `historia.css`; dentro delas, toda medida em `vh`/`vw` é dividida por `var(--z, 1)`).
- Para montar uma campanha nova sem o Carlos ver pela metade: `emObras: true` nela, e `localStorage['duelo-dev'] = '1'` no navegador de teste.
Feito na v165 (24/12/2026, só no Modo História 1x1 do computador):
- **O resultado da batalha se lê na mesa**: quando a defesa segura, um escudo de aço se ergue (na nave, um campo de força de hexágonos), o golpe para nele e o dano volta para quem atacou; quem perde o ataque leva um contra-ataque na cor do defensor; no empate os dois caem (`anteparo`, `ergue` e `revide` em `golpes-historia.js`, `res` em `ataqueHist`). "Segurou!", "Empate!", "Anulado!", "Protegido!" e "+700 ATQ" passaram de ~13 px para um tamanho que dá para ler (`avisoHist`).
- Efeito que nascia dentro de outro se perdia (`partRodar`): por isso o estouro de cada flecha, tiro, espada, gata e meteoro nunca tinha aparecido. Um item com `fundo: true` é desenhado embaixo dos outros.
- **Cada mundo com a sua letra e o seu metal**: `body[data-mundo-h]` e as variáveis no fim do `jogo.css` (`--f-tit`, `--texto`, `--metal`, `--couro`, `--fio`, `--cantos`, `--medalhao`). No reino, bronze, com a pedra redonda nas cantoneiras e balões na letra de livro. Na nave, aço com luzes âmbar (`jogo/ui/medalhao-nave.svg`) e letra de painel, igual às páginas da campanha. Um mundo novo só precisa do seu bloco de variáveis.
- Conferido com teclado e mouse: Esc fecha cada janela do duelo, e um clique encurta a Sincro (de ~4,6 s para ~2,6 s).
Feito na v166 (24/12/2026, só no Modo História 1x1 do computador), pelo pedido do Carlos ("acho muito pouco mesmo... todas as cartas armadilhas se resumem a anulo o ataque e destruo o monstro"):
- **90 cartas novas** (25 Personagens, 33 Truques e 32 Indiretas; 68 no reino e 22 na nave), com efeitos em `jogo/regras-historia.js`. As Indiretas foram de 23 para 55, com 37 efeitos diferentes; só parar o ataque ou destruir quem atacou ficou em 1 carta (eram 8). Efeitos novos: mudar o alvo do golpe, moeda, dado, barril que passa de colo, fichas (`FICHAS`), cópia, contínuas com contagem de turnos, escolher 1 de 3 cartas ou 1 de 2 efeitos, trocar cartas da mão, esquecer o efeito, atacar duas vezes, atacar por cima etc.
- **Metade de cada baralho é sorteada** (`sorteio` na campanha: pessoas, truques e indiretas), com a semente `E.semente`: a página e o duelo mostram o mesmo baralho, e "Duelar de novo" sorteia outro.
- **Robô**: baixa 1 ou 2 cartas por turno, no máximo 2 ou 3 viradas, e responde só quando vale a pena (antes enchia a fileira). O que ele sabe de cada efeito novo fica em `Motor.BOT`, no `regras-historia.js`.
- **Pessoas novas** no reino (pelos apelidos): Josineide, Seu Plácido, Jordélia, Nilo, Camélia, Duda, Chiquinho, Karolyanne, Tia Anamary, Carlito e a arte nova do Plácido, com golpe próprio e rosto na faixa do golpe (`ROSTO`).
- Cena própria de cada carta e golpe em `jogo/cenas-novas.js`; objetos em `jogo/golpes/desenhos-novos.js`.
- **Medalhinhas** na carta do campo com o que vale nela (presa, sem efeito, pavio aceso, turnos que faltam) e o texto no painel da esquerda. "Ver os baralhos" mostra a carta inteira ao passar o mouse.
- Balão de fala depois do botão da habilidade (tampava ele) e dois sons que as cenas pediam e não existiam: `quedinha` e `ronco`. Som novo numa cena precisa existir em `SONS` no jogo.js; se não existir, fica mudo sem avisar.
- Texto da Invocação Especial corrigido (`chamaNomes`): só carta de 5 estrelas ou mais fala em sacrifício.
- **Nomes de verdade**: os arquivos continuam com apelidos, e o `jogo/nomes.js` troca ao carregar. No mesmo dia o Carlos liberou os nomes para o GitHub e o site (v113 e v114 do site); em `jogo/nomes-reais.js` só ficaram nomes que nenhuma carta usa.
- **As 95 artes novas são do Gemini** desde 25/12/2026 (PARTE 12 de `acervo/PROMPTS-HISTORIA.txt`); as montagens de antes (`ferramentas/artes_reino.py`) estão em `acervo/artes-antigas/`. Ao trocar a arte de um Personagem, acerte a altura do rosto dele em `ROSTO` (faixa do golpe). Copiar uma só: `python -I ferramentas/artes_jogo.py --so=<nome>`.
- Equilíbrio com 1000 duelos por capítulo, dos dois lados: o bem vence de 45% a 64% nas duas campanhas. As mesas de sempre não mudaram (digitais `98917442` e `cf547e06`).
Feito em 26/12/2026 (só no Modo História 1x1 do computador): **artes definitivas da campanha da nave** no lugar das provisórias (87 pedidos no Gemini). As cenas pintadas substituem as montadas nas aberturas e nas páginas; as 16 poses de corpo inteiro substituem os quadros `busto-espaco-*` (o código ainda aceita `busto-<mundo>-*` para uma campanha nova sem poses). `artes_jogo.py` recorta os rostos da nave das poses (`ROSTOS`, `espaco-*`) e vira as duas poses que vieram olhando para a direita (`OLHA_ESQUERDA`). O `artes_espaco.py` não mexe mais em corpos nem rostos. Cenário largo se baixa pelo menu da imagem no Gemini ("Baixar"): vem em 2688 x 1512; pela fila vem em 1344 x 756.
Feito na v167 (26/12/2026, `?v=208`, só na mesa de 3 e 4 pessoas do computador), pelo pedido do Carlos ("a versão de 4 pessoas está ultrapassada faz tempo, vamos atualizar ela igual aos duelos do modo história"):
- `S.nova` (motor.js) liga as regras e o ritmo do duelo da história: vale na história e na mesa de 3 ou 4 no computador (`tela.mesaNova`), nunca no online nem no celular. `S.historia` ficou só para o que é do capítulo. `hist()` vale para as duas mesas; `quatro()` é só a de 3 ou 4.
- Três campos inteiros em cima, cada um com o painel do dono, e o seu embaixo. Quem procura "o adversário" numa cena usa `rival(P, ...pistas)` (o alvo, quem atacou ou ativou), e o campo de alguém é `campoDe(id)`: nunca o primeiro `.op-campo`.
- Na vez dos robôs só entram as faixas de troca de vez e de Batalha, e as animações duram 70%. O fim (`fim4`) mostra todos na ordem de chegada; quem sai pode assistir ou ver o placar.
- Falas em `FALAS_HIST.familia`. Os quadros grandes de reação usam roupa normal desde a v168 (`reacoes/casa-<quem>-<jeito>.jpg`, recortados de `acervo/artes/geral/rostos3-<quem>.png` pelo `artes_jogo.py`; prompts na PARTE 13 de `acervo/PROMPTS-HISTORIA.txt`). No mundo da fantasia continuam os de fantasia (`reacoes/<quem>-<jeito>.jpg`). O mundo da família não tem Sincros, só as Fusões.
- Teste das regras: `node ferramentas/duelo_teste.js 1 4 60 nova [mundo]`.
Feito na v169 (26/12/2026, `?v=216`), pelas 12 observações do Carlos sobre a mesa de 3 e 4 pessoas do computador (o que é de animação vale também na história):
- Sem limite de jogadas; um Lugar novo não tira o outro (o robô para em 2); troca de cenário sem piscar; ligação do equipamento num cordão contínuo (nada pontilhado); painel da carta com até 350 px; o menu em cima da carta e o painel não somem nem se refazem quando a mesa se redesenha (`manterFlut`).
- Fim de quem perde: o campo e a mão se desfazem numa onda só, no jeito do último golpe (`quebraFinal`, `GH.ultimoE`), sem cacos. Sacrifício: selo no chão e brasas que entram nele (`sacrificioHist`), sem a coluna de luz.
- Balões: um por pessoa, sem cortar outro, e a plateia comenta golpe nos outros, invocação forte e saída de alguém (`plateia` na `imersao-historia.js`). Frases "tem mais gente na mesa" só com 3 ou mais vivos.
- **Cartas só dessa mesa em `jogo/cartas-mesa.js`:** Sincros de dupla (`pede`: Carlos e Pedro amigos, Virna e Milena primas) nos quatro mundos, Sincros da Família e da Música, 2 Fusões (`uniao`: Juntar no lugar de Casar) e `COMBOS_MESA` (cada um dos quatro chama o parceiro com o efeito `chamarPar`, 1 vez por turno). Sincro de 3 e 4 estrelas tem 2 cópias, e `comDuplas` garante as duplas no baralho da Família. Celular, online, 1x1 e história não usam nada disso. Artes: PARTE 14 de `acervo/PROMPTS-HISTORIA.txt`.
- O botão de Sincro e de Fusão diz qual carta sai. Equilíbrio em 200 duelos por mundo: ninguém passou de 31% nem ficou abaixo de 19%.
Feito na v170 (26/12/2026, `?v=217`), pelos 9 ajustes do Carlos na mesa de 3 e 4 pessoas (arte nítida e rachaduras valem também na história):
- Menu do computador: a tela não se estica mais a cada clique (o palco entrava deslizando 18 px e criava uma barra embaixo; agora só aparece, e só ao trocar de aba).
- 8000 de Paciência para todos na mesa de 3 e 4 do computador (`mesaDeQuatro` no motor; "Paciência no grupo" some das Regras). Celular e online seguem com 7000 em 4 pessoas.
- "A Reunião do Grupo Chaves" (`juntos: true`): só com Carlos, Virna, Pedro e Milena no campo, de qualquer estrela; carta de dupla vale pelos dois. 8 estrelas, 3800/3200. As Sincros de dupla reconhecem a pessoa pelo nome ou pelo papel (`temPessoa`): "Antonio Epifany" é o Pedro.
- Arte nítida (`nitidez`): o navegador encolhia a arte sem suavizar no campo inclinado; agora ela é reduzida uma vez para 1,7x o tamanho em que aparece. Trocar pela versão grande piora. Sincro e cópias que voam grandes usam a arte inteira.
- Rachaduras: metade não aparecia (o fundo da casa por mundo ganhava no CSS) e o sorteio caía num lado só. Agora se espalham por igual.
- Selos (`selosMesa`): "Na frente" no lugar da coroa solta, "Apanhou 1/2" e "Protegido 2/2", com explicação ao passar o mouse. Quem joga acende na cor da pessoa, os outros escurecem, e a placa do meio traz o rosto e "Vez de…".
- Fim (`fim4`): retrato emoldurado de quem ganhou, ordem de chegada com quem tirou cada um e até três destaques. O motor guarda de quem veio cada golpe (`causa`, `S.briga`, `golpeMax`, `por` em `S.saidas`). Teste no localhost: `__fim()`.
Feito na v171 (26/12/2026, `?v=219`), pelos pedidos do Carlos sobre efeitos, textos, baralhos e temas (vale na história e na mesa de 3 e 4 do computador):
- Escudo que fica: a carta que protege põe um escudo visível no Personagem até ele ser atacado. O texto das cartas separa quando acontece, o efeito e a graça (`jogo/texto-cartas.js`). Baralhos coerentes (`jogo/baralhos.js`): carta que pede outra só entra com o que ela pede (`ferramentas/baralhos_teste.js`). Artes nítidas no Cemitério e nas aparições grandes.
- **Sincro e Casar/Juntar saem do baralho extra**, e não mais do menu da carta no campo (`verExtra` no jogo.js; `combosExtra`, `podeExtra` e `extraPronto` no motor.js). A pilha acende em dourado quando dá para fazer algum; a janela mostra as opções, a carta inteira e quem vai, e a pessoa escolhe quando há mais de uma combinação. Celular, online e 1x1 comum continuam pelo menu da carta.
- **Temas novos, só na mesa de 3 e 4 do computador** (`jogo/cartas-temas.js`, `MUNDOS_PC`): `ninja` (Vila Oculta do Cafezinho) e `heroi` (Meninas Superestressadas), ~41 cartas e 4 Sincros cada, sem nomes nem símbolos dos desenhos originais. Um tema só aparece no menu quando todas as artes dele existem (`mundoPronto`). Copiar as artes: `python -I ferramentas/artes_jogo.py --so=ninja` (ou `heroi`). Prompts na PARTE 15 de `acervo/PROMPTS-HISTORIA.txt`. No tabuleiro automático, o duelo começa no cenário do tema (`CASA_TEMA` no jogo.js), e cada Lugar novo tem o seu.

Feito na v172 (26/12/2026, `?v=220`), pelos 13 ajustes do Carlos (vale na história e na mesa de 3 e 4 do computador; celular, online e 1x1 comum não mudam):
- Menu: os baralhos ficam em duas linhas de quatro, dentro da caixa.
- **Baralho Mistura** (só na mesa de 3 e 4 do computador, e já vem escolhido na primeira vez): cartas de todos os temas, com os pares garantidos e nenhuma carta que pede outra ausente (`baralhoMistura` em `cartas-mesa.js`; o `baralhos_teste.js` confere). As cartas só da história ficam de fora.
- Velocidade explicada no painel da carta ("Velocidade 1: só na sua vez") e na aba Regras (`VELOCIDADE` no jogo.js). "Ao ativar" e os outros são só texto amarelo, sem bloco.
- **Campo do adversário:** cartas ~20% maiores, só com a arte, e um botão de zoom no painel de cada um (`verCampo4`), com setas para o próximo adversário. O duelo espera enquanto a janela está aberta. Janelas ficam por cima dos efeitos (`#camada:has(...)`).
- Fala junto com o rosto de reação (`rostoFala` na `imersao-historia.js`), embaixo do campo de quem falou.
- **Dois cliques resolvem** (`duploNa`): no baralho extra, na mão, na carta do campo e no descarte.
- Efeito errado: Arremesso de Ônibus só alcança 4 estrelas ou menos (`parenteAdv4`), e `alvosPossiveis` passou a olhar o `nivelMax`.
- Nitidez: cópias que voam, atacam ou crescem usam a arte inteira; a faixa do golpe usa a arte grande.
- **Piscadas, achadas gravando duelos inteiros quadro a quadro:** trocar o `src` de uma arte deixa a carta em branco por alguns quadros (a Sincro ao descer, a entrada dos chefes). Use `prepararArte` antes e `ArteInteira` na cópia: a imagem entra já decodificada. O clarão de tela inteira do Casamento e do pouso forte saiu na mesa nova.

Feito na v173 (26/12/2026, `?v=221`), sons da mesa de 3 e 4 do computador (achados anotando cada som de um duelo inteiro, com os sons do MD e com os do site):
- Os sons carregam no menu e o duelo espera por eles (`som.preparar`). Sem abertura narrada, a mão inicial e o "DUELO!" saíam no som sintetizado.
- "Fulano começa" tocava o som da sua vez; agora só a faixa da vez toca, com o som certo. No site, a vez dos robôs e as fases não têm mais silêncio.
- Som igual repetido quase junto (dano nos três, mão dos quatro) toca uma vez só (`tocouEm`). Quem sai do duelo e o Casamento têm som próprio (`fora`, `fusao`).

Feito em 26/12/2026 (`?v=223`), a pedido do Carlos: o Modo História e a mesa de 3 e 4 do computador tocam **sempre e só** os sons do Master Duel (`jogo/sons-md/`, lista `MD_SONS`, um arquivo por ação), inclusive vitória, derrota e a contagem da Paciência. O código não usa mais a pasta `jogo/sons/`. Sem a `sons-md` (no site), toca o som sintetizado (`SINT`).

Feito em 26/12/2026 (`?v=224`), correção da v172: na mesa de 3 e 4, as cartas dos adversários voltaram a aparecer **inteiras** (nome, moldura e texto), no voo e no campo; esconder o texto tinha sido ideia minha, e o Carlos viu como defeito. No baralho extra, clicar numa carta abre ela inteira e, ao fechar, a janela volta no mesmo ponto; **só o botão** faz a Sincro ou o Casamento (sem dois cliques).

Feito na v174 (27/12/2026, `?v=225`), pelo pedido do Carlos ("os modos de duelo estão diferentes entre si... atualize tudo"): **todo duelo no computador usa a mesma mesa**, de 2 a 4 pessoas, contra robô, online ou na história.
- `S.nova` vale em qualquer duelo no computador (`tela.mesaNova`), e não só com 3 ou 4. `quatro()` continua sendo só a mesa com mais de 2 pessoas (`.m4`); **`semCap()`** é a mesa nova fora da história, de 2 a 4: use ele para o que não é do capítulo (fim do duelo `fim4`, roupa normal nas reações, cenário).
- 1x1 contra o robô: 8 baralhos (com Mistura, Ninja e Heroínas), Sincros e Fusões pelo baralho extra, sem limite de jogadas, fim com retrato e destaques.
- Online: a sala joga na mesa nova só quando **todos** estão no computador e na mesma versão do jogo (`REDE.mesas`, `salaNova`, `on.nova`); com um celular na sala, vale a mesa clássica para todos, porque as regras têm que ser iguais em todos os aparelhos. A sala avisa qual mesa é. Quem cria a sala no computador agora escolhe os baralhos.
- Online: tudo o que é sorteio de regra usa `sorte()`/`comSorte()`, nunca `Math.random`. O baralho "Surpresa" dava um baralho diferente em cada aparelho e o duelo saía de sincronia (defeito antigo, corrigido). Teste: `node ferramentas/online_teste.js [semente] [pessoas] [robôs] [partidas] [mundo]`.
- História: botão de zoom no campo do adversário e Esc cancela a escolha de alvo, como na mesa de 4.
- Carta da Sincro que ficava presa na tela para quem trocava de aba no meio da animação: com a aba escondida os quadros param e o duelo segue; efeito que cria coisas no meio do passo precisa conferir se já acabou (`acabou` em `efeitos-historia.js`).
- Regras das mesas clássicas (celular e sala mista) iguais às de antes, com os mesmos digitais.

Feito na v175 (27/12/2026, `?v=239`), pelo pedido do Carlos ("entrando pelo celular fica o modelo antigo de duelo, mas ele não é pra existir mais"): **um duelo só, em todo aparelho.** Onde as notas acima dizem "só no computador" ou "o celular não muda", isso acabou.
- Regras: `S.nova` é sempre verdadeiro. Saíram as opções de espaços, jogadas por turno, Paciência no grupo e tipo de mesa. Celular tem Mistura, Ninja, Heroínas, Sincros, Fusões pelo baralho extra e 8000 de Paciência.
- Tela: a mesa é sempre `.mesa.pc.hist`. `cel()` diz se a tela é estreita; aí entra o arranjo em pé (`.mesa.cel`, `html.cel`, medidas em `tamanhosCel()`): adversário em cima, linha do meio, seu campo, seu painel com as pilhas e a mão. Com 3 ou 4 pessoas, cada adversário é uma faixa. **Ao criar janela ou efeito novo, confira também em 390 x 760.**
- Celular deitado (`cfg.tela`): usa a mesa larga do computador; `ajustarTela()` muda a largura da página para 1280 só durante o duelo.
- Medidas de tela: use `VW()`/`VH()` no JS e `calc(N * var(--vw))` no CSS, nunca `innerWidth` nem `vw` puro (a página pode estar girada). Texto solto na mesa passa por `cabeX(d)`, para não sair pela borda.
- Online: celular e computador jogam na mesma sala. Todos precisam estar na mesma versão (`?v=` do jogo.js); a sala avisa quem precisa recarregar.
- **Não teste a sala online com `?robo`:** o robô gasta o sorteio da partida só no aparelho dele, e os dois se desencontram (uma pessoa não gasta). Para conferir a sala, jogue por cliques nas duas abas, ou use o `online_teste.js`, que já desconta isso.
- Testes sem o modo antigo: `node ferramentas/duelo_teste.js [semente] [jogadores] [partidas] [mundo]`. Os digitais `98917442` e `cf547e06` não valem mais.

Feito na v176 a v178 (27/12/2026, `?v=243`), pelo pedido do Carlos (dados, cartazes, história online, regras, mais histórias e cartas novas em todos os duelos):
- **Online:** só quem criou a sala rola os dados; todos veem a mesma animação.
- **Cartazes das campanhas:** a largura não muda mais com o mouse (era o que quebrava os textos).
- **História online, Carlos x Virna:** quem cria a sala conduz as páginas e o outro acompanha; o progresso fica separado do jogo contra o robô. Detalhes em `docs/HISTORIA.md`.
- **Regra do Carlos: carta nova vai para todos os duelos**, inclusive online e contra robôs. As cartas das campanhas entram nos baralhos normais do seu mundo (cerca de 40%) e na Mistura (`cartasDaHistoria` no motor.js). Carta com efeito que depende da campanha (o termostato, por exemplo) leva `foraDaHistoria`, com o que ela faz nos outros duelos; `textoMesa` ajusta o texto quando há mais de 2 pessoas.
- **Regras conferidas com o texto:** `node ferramentas/regras_teste.js` (70 contas). Corrigidos efeitos que supunham só 2 jogadores. Baralho refeito com o Cemitério deixa Sincro e Fusão no Cemitério, e `reviver` não traz Sincro. O robô passa para o ataque quem está em defesa quando há alvo que valha a pena.
- **Campanha 3, "Só Mais Uma" (música):** `historia/campanha-musica.js`, `jogo/cartas-historia-musica.js` (32 cartas, 1 ficha e 4 Sincros), `jogo/musica-historia.js` (acontecimentos, habilidades, golpes e cenas) e `jogo/golpes/desenhos-musica.js`. Regra própria: a Plateia (`S.plateia`). Artes do Gemini na PARTE 16 de `acervo/PROMPTS-HISTORIA.txt`; fila com `acervo/pacote16.py`.
- **Tablet e janela baixa:** confira também em 1024 x 768 e 1280 x 608. Com menos de 1200 px as laterais da mesa encolhem (`HUD`), e o termostato e a Plateia nunca ficam atrás da placa do turno.
- Para rodar o equilíbrio depressa, um processo por capítulo em paralelo (300 a 500 duelos cada). Medido: música de 48% a 68% para o bem; na nave, a Cantina subiu para 44% a 51%.

Feito na v179 (27/12/2026, `?v=244`), pelo pedido do Carlos (interface coerente, cenas sem piscar, reações, resposta, derrota e as histórias ligadas):
- **Uma jornada só, "O Domingo das Três Relíquias"** (`historia/jornada.js`, `historia/historia.js` refeito, `historia/tabuleiro.css`): título, quem é quem, tabuleiro com os dois peões, paradas com escolha entre os capítulos, passagens entre Reino, Nave e Turnê, e epílogo. Detalhes em `docs/HISTORIA.md`. Os textos são inventados: falta ele aprovar.
- **Cenas:** um tocador só (`tocar`), com duas camadas e a imagem decodificada antes de aparecer; um clique passa uma frase. Uma cortina cobre a troca de página (`#cortina`).
- **Sem dados na história:** o vilão sempre começa (`abrirHistoria`).
- **Reações** em `jogo/baloes.js`: ficam na margem ao lado do campo, uma por pessoa, e cada tipo de balão tem o seu formato (dor, ataque, susto, vitória, pensamento, fala). Nada de reação nova por fora dele.
- **Hora de responder** em `jogo/resposta.js`: bandeja embaixo, com a mesa escurecida e a jogada do adversário acesa. Setas trocam a carta, Enter ativa, Esc deixa passar.
- **Derrota:** o campo se apaga e vira cinza (`campoCai`); a trinca na tela saiu, e as rachaduras são no máximo 3 casas.
- **Servidor local:** `ferramentas/servidor.py` (usado pelo `Jogar.bat`). O `http.server` do Python recusava imagens quando o jogo pedia muitas de uma vez.

Feito na v180 (27/12/2026, `?v=245`), pelo pedido do Carlos (menu do capítulo com defeito, histórias corridas e automáticas, mais histórias "meio que Legend of Zelda"):
- **Automático:** as cenas passam sozinhas no tempo de ler, com Pausar e Pular (um clique só adianta); depois do duelo e da parada o caminho segue sozinho (`sozinho` em `historia/historia.js`). O relógio usa `requestAnimationFrame`: em painel escondido a cena para, e isso não é defeito.
- **A jornada virou "A Lenda do Domingo"**, sem número fixo de eras: em cada uma os dois ressurgem. Era nova entra em `historia/jornada.js` (`ordem`, `mundos`, `lugar`, `casas`, `passagens`).
- **4ª era, "O Último Pudim" (mundo `heroi`)**, com a regra do Sinal no Céu (`S.sinal`), 34 cartas e 4 Sincros, que também entram em todos os duelos. Detalhes em `docs/HISTORIA.md`.
- **Artes da PARTE 18 no jogo desde a noite de 27/12 (`?v=246`):** cartas, Sincros, 30 cenas, 16 poses, rostos, 8 cenários e o tabuleiro do Reino. Os 5 tabuleiros pintados estão no jogo desde 28/12 (`?v=249`).

Feito na v181 (28/12/2026, `?v=248`), pelas considerações do Carlos (vale em todo duelo e aparelho, salvo onde diz):
- **Todo efeito que junta alguma coisa tem um medidor à vista** (`jogo/medidores.js`: Combustível e Crescendo): quanto há, quanto falta e para que serve. **Regra dele: não criar recurso novo sem medidor.** A 5ª era não tem regra própria por isso.
- **Botão direito volta uma tela** (`historia/casca.js` + `window.voltarTela`). "Voltar ao menu" no lugar de "Alterar opções". A engrenagem não cobre mais o perfil na mesa de 4. Ampliar o campo do adversário só existe com mais de 2 pessoas.
- **A Coletânea saiu do menu**, e a página inicial do site abre direto o jogo. Só o acesso saiu: a pasta `coletanea/`, a planilha e o Drive continuam.
- **Baralho extra:** animação ao abrir, e os materiais da Sincro ou da Fusão se escolhem clicando nos Personagens destacados no campo.
- **Cartas e baralhos** (`jogo/colecao.js`): busca, filtros e seções, desenhando só o que aparece na tela.
- **20 baralhos prontos** (`jogo/decks.js`, `DECKS_PRONTOS`): por pessoa, por estilo e por atributo. Cada pessoa escolhe o seu, inclusive na sala online; os robôs podem jogar "cada um com o seu". Baralho novo: conferir com `node ferramentas/decks_teste.js` e `node ferramentas/online_teste.js 1 2 0 20 decks`.
- **5ª era, "O Bule Sem Fundo" (mundo `ninja`, a Vila do Cafezinho):** `historia/campanha-ninja.js`, `jogo/cartas-historia-ninja.js` (24 cartas e 4 Sincros, também em todos os duelos), `jogo/ninja-historia.js`, `jogo/golpes/desenhos-ninja.js`. Os acontecimentos reaproveitam contas que já existiam (`EVENTOS`, no fim do bloco no `motor.js`). Artes da PARTE 19 no jogo desde 28/12 (`?v=249`): cartas, Sincros, 30 cenas, 16 poses, rostos, 8 cenários e o tabuleiro.
- O nome da cena vem do id do capítulo (`cena-<id>-<c|v>`): **id de capítulo não pode se repetir entre campanhas**.
- A página do capítulo diz quanto de Paciência o lado do mal ganha por jogar primeiro.

Feito na v182 (28/12/2026, `?v=250`), pelo pedido do Carlos ("pode continuar aumentando o modo história"):
- **6ª era, "Sorvete ou Feijão?" (mundo `mar`, O Mar de Domingo):** `historia/campanha-mar.js`, `jogo/cartas-mar.js`, `jogo/mar-historia.js` (acontecimentos, habilidades e golpes, com `ROSTO`), `jogo/golpes/desenhos-mar.js`. 60 cartas, 1 ficha e 6 Sincros. Sem regra própria, como a 5ª era.
- **Baralho novo, Piratas,** em todos os duelos (robôs, online e Mistura): o primeiro mundo que nasceu com a coleção e a campanha juntas. As cartas da campanha têm `historia: true` e também entram nos duelos comuns.
- Os acontecimentos reaproveitam contas que já existiam (`EVENTOS` no `motor.js`); só `semvento` é novo.

Feito na v183 (28/12/2026, `?v=253`), pelo pedido do Carlos (baralho extra, mais Fusões, equilíbrio, mais cartas e história):
- **Baralho extra:** as cartas que não dá para fazer já saem escuras da pilha (a cópia que voa leva o filtro da carta da janela, `abreExtraFx`), e continuam escuras quando escolhidas.
- **13 Fusões novas** (`jogo/cartas-mesa.js`, `FUSOES_MESA`): 7 de qualquer mundo e uma de cada um dos outros 6 mundos (`mundo`: os dois precisam ser daquele mundo; `deOnde` é o texto que aparece). `uniao: true` é dupla, e não casal: o botão diz Juntar. O baralho extra de cada um só traz as Fusões que o baralho dele consegue fazer (`cartorio` no motor.js), na história também.
- **Equilíbrio:** Personagens de 5 e 7 estrelas mais fortes (o sacrifício não compensava), robô que usa melhor sacrifício, reforço e Fusão, 6 baralhos prontos refeitos e capítulos tortos ajustados. Medidor: `node ferramentas/equilibrio_teste.js`. Quem começa vence uns 49%. Entre robôs, dar Paciência a mais quase não muda o resultado: o que equilibra um capítulo é carta no baralho ou na mão.
- **6ª era com as artes próprias** (PARTE 20 e 21 de `acervo/PROMPTS-HISTORIA.txt`): cenas, finais, poses, rostos, cenários e o tabuleiro.

Feito na v184 (28/12/2026, `?v=255`), pelo pedido do Carlos (Fusões sem sentido, cenas em tela cheia com qualidade ruim, outra história):
- **Fusões:** saíram `portaria` e `duplaSofrencia`.
- **Cenas e vídeos em 1920 x 1080:** `python ferramentas/nitidez.py` amplia; rode sempre depois do `artes_jogo.py`, que copia no tamanho original.
- **7ª era, "A Última Rede na Sombra" (mundo `oeste`, O Oeste do Meio-Dia):** `historia/campanha-oeste.js`, `jogo/cartas-oeste.js`, `jogo/oeste-historia.js`, `jogo/golpes/desenhos-oeste.js`. Sem regra própria e **sem armas de fogo**. O baralho Faroeste vale em todos os duelos.
- **Rostos de uma era nova:** além das poses, `ROSTOS` no `artes_jogo.py` precisa do jeito `calma` (sai da ficha). Sem ele, o painel do duelo mostra a carta inteira em miniatura.

Feito na v185 (28/12/2026, `?v=256`), pelos pedidos do Carlos (continuar o modo história; baralho extra com movimento, sem carregar carta por carta, e dois cliques para ampliar):
- **Baralho extra:** a pilha sobe com o mouse; a janela só aparece com todas as artes prontas (`xtPronta`, adiantadas por `xtAdianta`); **um clique só seleciona, dois cliques seguidos ampliam** (`duploNa`), e só o botão faz a Sincro ou o Casamento.
- **8ª era, "O Cobertor Curto" (mundo `neve`, O Inverno de Cem Domingos):** `historia/campanha-neve.js`, `jogo/cartas-neve.js`, `jogo/neve-historia.js`, `jogo/golpes/desenhos-neve.js`. Sem regra própria. O baralho vale em todos os duelos.
- **Cenário largo do Gemini:** baixar pelo menu da imagem e rodar `python -I -X utf8 acervo/largos.py <mundo>`, que descobre qual é qual.

Feito na v186 (29/12/2026, `?v=262`), pelos pedidos do Carlos (interface com a personalidade do duelo, portal entre as histórias, 9ª era):
- **Um menu só, no computador e no celular** (`palcoMenu`, `NAV` e `htmlDuelo` no jogo.js; estilo em `jogo/menu.css`): placas de couro com cantoneiras de metal, medalhão no item escolhido, os quatro de pé com as cartas na mão (`reacoes/gente-<quem>-<pronto|susto>.webp`) e o fundo, a letra e o metal do mundo do baralho escolhido. Só o que muda na tela se anima (`morfa`). Mundo novo: `--pl-*` em `.mn` e `CASA_MENU` no jogo.js.
- **Molduras divididas** (`jogo/molduras.css`): as cantoneiras de metal do duelo, do menu e das páginas da história vêm do mesmo lugar. Carregar antes do `jogo.css` e do `historia.css`.
- **Páginas da história** com a mesma linguagem (fim do `historia/tabuleiro.css`): botão principal sempre dourado, e na barra do tabuleiro cada era é uma medalha; só a atual mostra o nome, então cabem quantas eras vierem.
- **Monitor grande:** a partir de 1600 px de largura o menu cresce junto (`zoom` no fim do `jogo/menu.css`). Confira também em 1920 x 1080.
- **Fusão ataca no turno em que entra** (29/12/2026, o Carlos viu a trava antiga como defeito). Vale em todo duelo; o caso dele está no `regras_teste.js`.
- **Portal no fim de cada era** (`historia/portal.js`, `portal()` no `historia.js`): moldura própria de cada mundo (`jogo/ui/portal-<mundo>.webp`), o próximo lugar girando dentro, reage ao mouse e ao toque, e um clique (ou Enter) atravessa. Era nova: moldura no Gemini, `artes_jogo.py --portais` e uma entrada em `AR` no `portal.js`.
- **9ª era, "O Primeiro Domingo" (mundo `pedra`, A Idade da Segunda-Feira):** `historia/campanha-pedra.js`, `jogo/cartas-pedra.js`, `jogo/pedra-historia.js`, `jogo/golpes/desenhos-pedra.js`. Sem regra própria. Baralho novo, Pré-História, em todos os duelos. Todas as artes prontas (PARTE 24 de `acervo/PROMPTS-HISTORIA.txt`). A capa da Virna vilã é verde: no recorte, `pedra-virna-mal` não passa pela limpeza de verde.
- Baralho pronto que muda sozinho com carta nova: compare `node ferramentas/equilibrio_teste.js 200 77 <baralho> mistura` antes e depois (o `d-mestres` tinha caído para 24%; voltou a 45%).

Feito na v187 (29/12/2026, `?v=264`, publicada em 01/01/2027, com os textos aprovados por ele): **10ª era, "A Esponja de Ouro" (mundo `olimpo`, O Olimpo da Louça Suja):** `historia/campanha-olimpo.js`, `jogo/cartas-olimpo.js`, `jogo/olimpo-historia.js`, `jogo/golpes/desenhos-olimpo.js`. Sem regra própria. Baralho Olimpo em todos os duelos e a Fusão `oliAbraco`. Artes: todas as 131 prontas e no jogo desde 01/01/2027. PARTE 27 de `acervo/PROMPTS-HISTORIA.txt`, com `acervo/pacote27.py`; o portal está na PARTE 25.

**Cenas da história (20/12/2026):** cenas animadas da própria história (não de cenário), na abertura de cada capítulo e maiores no meio do duelo. **Nelas aparecem só o Carlos e a Virna**: nunca Pedro, Milena nem outra pessoa. Prompts em `acervo/PROMPTS-CENAS.txt`.
Pendente (lista completa em `docs/PEDIDOS-CARLOS.md`):
- A especificação pedia giro no meio do voo para a carta baixada; ficou sem giro, porque ele pediu isso direto.
- Sacrifícios (Invocação-Tributo) ainda não existem nas regras: a animação de tributo da especificação espera essa regra.
- Efeitos de ataque maiores (chamas, feixe de luz, laser, impulso), sem os riscos de luz que ele não gosta.
- Do chat de descrição, ainda falta: fases com faixa para cada uma (Compra, Apoio, Principal 1, Batalha, Principal 2, Final), histórico do duelo mais completo e estatísticas no fim.
- Regras mais perto do Yu-Gi-Oh: velocidade de magia, equipamento destruído junto com o alvo, uma vez por turno, sacrifícios; ajustar os efeitos das cartas a isso.
- Ouvir e ajustar as 6 músicas que se revezam (v115).
