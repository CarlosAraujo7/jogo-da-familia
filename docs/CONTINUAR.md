# Para continuar (passagem de bastão)

## Estado em 24/12/2026 (v166)

Leia antes: `CLAUDE.md` (leis e histórico de cada versão), `docs/PEDIDOS-CARLOS.md` (tudo o que ele pediu) e `docs/HISTORIA.md` (as campanhas).

- **v187 (29/12/2026, `?v=264`, publicada em 01/01/2027):** 10ª era, "A Esponja de Ouro" (mundo `olimpo`), completa no código. **Artes:** todas as 131 prontas e no jogo desde 01/01/2027. Textos aprovados por ele em 01/01/2027 (`acervo/TEXTOS-10A-ERA.md`). O baralho Olimpo já aparece no menu.
- **v186 (29/12/2026, `?v=262`):** menu novo, páginas da história com a mesma linguagem do duelo, portal entre as eras, a 9ª era (mundo `pedra`) com todas as artes e Fusão que ataca no turno em que entra. Detalhes no `CLAUDE.md`. **Era nova:** cada `largo-*` precisa do seu `campo-*` (recorte do meio, 900 x 1200), senão o celular fica sem cenário (faltava no Inverno até aqui), e do nome em `LUGARES_HIST` no jogo.js. Publicada com o sim do Carlos. Textos da 9ª era aprovados em 29/12/2026. Depois (`?v=263`, publicada com o sim dele): "Personagem de adversário" virou "Personagem do adversário" em 28 cartas; escreva sempre "do", porque é essa forma que o `texto-cartas.js` troca na mesa de 3 ou 4.
- **v185 (28/12/2026, `?v=256`, no site desde 29/12/2026, com o sim do Carlos):** baralho extra com movimento, sem carregar carta por carta, e dois cliques para ampliar; 8ª era, "O Cobertor Curto" (mundo `neve`): completa: código, equilíbrio, as artes todas (PARTE 23) e o baralho Inverno no menu. **Falta:** o Carlos ver a era e aprovar os textos.
- **v184 (28/12/2026, `?v=255`, publicada em 28/12):** saíram as Fusões `portaria` e `duplaSofrencia`; cenas e vídeos em 1920 x 1080 (`ferramentas/nitidez.py`, rodar sempre depois do `artes_jogo.py`); 7ª era, "A Última Rede na Sombra" (mundo `oeste`), completa: código, equilíbrio, as 128 artes e o baralho Faroeste no menu. Conferida no computador, no celular e na mesa de 4. **Falta:** o Carlos ver a era e aprovar os textos.
- **v183 (28/12/2026, `?v=253`, no site desde 28/12/2026, na `?v=255`, com o sim do Carlos):** 13 Fusões novas, equilíbrio, baralho extra sem clarear e as artes da 6ª era. Detalhes em "Feito na v183" no `CLAUDE.md`. Próximo passo natural: a 7ª era.
- **v182 (28/12/2026, `?v=250`, no site desde 28/12/2026, na `?v=255`, com o sim do Carlos):** 6ª era, "Sorvete ou Feijão?", e o baralho Piratas em todos os duelos. Detalhes em "Feito na v182" no `CLAUDE.md`.
- **v181 (28/12/2026, `?v=248`, no site desde 28/12/2026, na `?v=249`, com o sim do Carlos):** medidores, botão direito volta, baralho extra pelo campo, aba Cartas e baralhos, 20 baralhos prontos, Coletânea fora do menu e a 5ª era. Detalhes no `CLAUDE.md`. As artes da PARTE 19 e os tabuleiros pintados entraram em 28/12 (`?v=249`).
- **v180 (27/12/2026, `?v=245`, no site desde 28/12/2026, na `?v=249`, com o sim do Carlos):** cenas e caminho automáticos, painel do capítulo refeito e a 4ª era, "O Último Pudim". Detalhes em "Feito na v180" no `CLAUDE.md`. As artes da PARTE 18 já estão no jogo (`?v=246`).
- **v179 (27/12/2026, `?v=244`, no site desde 28/12/2026, na `?v=249`, com o sim do Carlos):** a jornada num tabuleiro só, cenas sem piscar, vilão começa, reações e balões novos, bandeja de resposta e derrota sem rabiscos. Detalhes em "Feito na v179" no `CLAUDE.md`. Faltam as artes da PARTE 17 (o Chrome não estava conectado).
- **v176 a v178 (27/12/2026, `?v=243`, no site desde 27/12/2026, com o sim do Carlos):** dados só com o criador da sala, história online (Carlos x Virna), regras conferidas, cartas das campanhas em todos os duelos e a campanha 3, "Só Mais Uma". Detalhes em "Feito na v176 a v178" no `CLAUDE.md`. Falta testar a sala da história em dois aparelhos de verdade.
- **v175 (27/12/2026, `?v=239`, no site desde o mesmo dia, com o sim do Carlos):** um duelo só, em todo aparelho. O celular joga na mesma mesa e com as mesmas regras do computador, em pé, deitado e na sala online. Detalhes em "Feito na v175" no `CLAUDE.md`. Testado só em tela de celular simulada: falta um celular de verdade.
- **v174 (27/12/2026, `?v=225`, publicada junto com a v175):** todo duelo no computador (1x1, online e história) na mesma mesa da de 3 e 4. Detalhes em "Feito na v174" no `CLAUDE.md`. Teste do online: `node ferramentas/online_teste.js 1 2 0 20 mistura`.
- **v173 no site (26/12/2026, `?v=221`)**, com o sim do Carlos, junto com a v170, a v171 e a v172; o que mudou está em "Feito na v172" e "Feito na v173" no `CLAUDE.md`.
- **v171 (26/12/2026, no site desde 27/12/2026, com o sim do Carlos):** escudo que fica, textos e baralhos coerentes, Sincro e Casar pelo baralho extra, e os temas Ninja e Heroínas (`jogo/cartas-temas.js`) na mesa de 3 e 4 do computador. Teste: `node ferramentas/duelo_teste.js 1 4 60 ninja` (ou `heroi`). Detalhes no `CLAUDE.md`.
- **v170 (26/12/2026, na branch `modo-historia`; o site ainda está na v169, e publicar pede o sim do Carlos):** ajustes da mesa de 3 e 4: menu, 8000 de Paciência, Sincro dos quatro, artes nítidas, rachaduras, selos, destaque da vez e tela do fim. Detalhes no `CLAUDE.md`.
- **v169 (26/12/2026, no site desde o mesmo dia, com o sim do Carlos):** a mesa de 3 e 4 pessoas do computador também está no foco. As cartas só dela ficam em `jogo/cartas-mesa.js`; teste as regras com `node ferramentas/duelo_teste.js 1 4 60 familia` (ou `fantasia`, `musica`, `espaco`).
- **Foco:** o duelo, igual no computador e no celular (história, 1x1, 3 e 4 pessoas e online), na branch `modo-historia`.
- **Modo História no site desde 25/12/2026.** O `main` (site) recebeu a `modo-historia`. O trabalho continua na `modo-historia`; levar versões novas para o `main` só com o sim do Carlos. Antes de publicar, teste numa cópia servida em subpasta (`/jogo-da-familia/`), com maiúsculas valendo e sem a pasta `sons-md`, e compare o celular em pé antes e depois. O botão "Marcar o resultado" só aparece no computador dele (localhost).
- **Para testar:** `Jogar.bat` ou `python ferramentas/servidor.py` na pasta do repositório (o `http.server` comum recusa imagens quando o jogo pede muitas de uma vez), e `http://localhost:8767/jogo/`. Duelo entre robôs na tela: abra um capítulo e troque o endereço para `jogo/?historia&robo&assistir&semente=N`.
- **Regras no terminal:** `node ferramentas/duelo_teste.js 1 4 60 mistura` roda duelos entre robôs. `node ferramentas/historia_teste.js 300 Carlos espaco` (ou `Virna`, ou `fantasia`) roda as campanhas; o bem deve vencer de 42% a 64% (use 700 duelos ou mais por capítulo para equilibrar: com poucos, varia demais).
- **Funções de teste em localhost:** `__duelo()` (estado), `__render()`, `__carta(id, dono)`, `__dano(id, n)`, `__destruir`, `__cfg()`, `__som()`, `__tela`, `__CH`.
- **Ao mudar arquivos:** aumente o `?v=` em `jogo/index.html` **e** em `historia/index.html` (as páginas da história carregam as cartas, as campanhas e os desenhos).
- **Animações:** no `element.animate`, a curva das opções vale para a animação inteira. Se há um trecho parado no meio, ponha o `easing` em cada quadro (senão a figura começa a sumir antes da hora).
- **Efeitos no canvas:** um efeito pode criar outro de dentro do próprio passo (v165). `fundo: true` no item põe ele embaixo dos demais.
- **Mundo novo:** além da campanha e das cartas, crie o bloco `body[data-mundo-h="<mundo>"]` no fim do `jogo.css` (letra, metal, cantoneiras e medalhão).
- **Nomes de verdade (v166):** o Carlos pediu de volta e, em 24/12, liberou para o GitHub e o site. Os arquivos continuam com os apelidos; quem troca é o `jogo/nomes.js`, na hora de carregar, com a lista `NOMES`. Em `jogo/nomes-reais.js` (fora do Git) ficam só os que não podem ser publicados. Pessoa nova: `acervo/APELIDOS.md` e `jogo/nomes-reais.js`; para o `nomes.js`, só com o sim dele.
- **Antes de enviar:** nenhum nome real fora do `jogo/nomes.js`, nada de `acervo/`, de `jogo/sons-md/` nem o `jogo/nomes-reais.js`.
- **Carta nova na história:** 1) a carta em `cartas-historia.js` (ou `-espaco.js`); 2) o efeito, se for novo, em `regras-historia.js` (o que faz, quando não pode, e o que o robô sabe); 3) a cena em `cenas-novas.js`; 4) a arte em `artes_reino.py`; 5) o nome dela no `sorteio` do lado certo na campanha.

### Quem faz o quê na mesa da história
| Arquivo | O que tem |
| --- | --- |
| `jogo/motor.js` | regras, acontecimentos, habilidades, termostato, robô |
| `jogo/regras-historia.js` | os efeitos das cartas da v166 (moeda, dado, barril, fichas, contínuas...) e o que o robô faz com eles |
| `jogo/nomes.js` | troca os apelidos pelos nomes de verdade, só no computador do Carlos |
| `jogo/jogo.js` | mesa, voo das cartas, corrente, cenas grandes, menus |
| `jogo/efeitos-historia.js` | Sincro e ajudantes de desenho |
| `jogo/golpes-historia.js` | ataque de cada Personagem (técnica, elemento, objeto, nome) |
| `jogo/magias-historia.js` | cena de cada ativação e de cada efeito |
| `jogo/espaco-historia.js` | golpes e cenas da campanha do espaço |
| `jogo/cenas-novas.js` | cena de cada carta da v166, golpes das pessoas novas, moeda, dado, barril, pedágio |
| `jogo/imersao-historia.js`, `jogo/falas-historia.js` | rostos que reagem, falas, cara a cara, cenário vivo, clímax |
| `jogo/capitulo-historia.js` | acontecimento, habilidade, termostato, estrelas na tela |
| `jogo/musica-historia.js` | acontecimentos, habilidades, golpes e cenas da campanha da Música |
| `jogo/heroi-historia.js` | acontecimentos, habilidades, golpes e cenas de "O Último Pudim" |
| `jogo/mar-historia.js` | acontecimentos, habilidades e golpes de "Sorvete ou Feijão?" |
| `historia/campanha.js`, `historia/campanha-espaco.js`, `historia/campanha-musica.js`, `historia/campanha-heroi.js` | textos, caminhos, baralhos e regras de cada capítulo |

### O que falta
1. **Vídeos das cenas da nave** (18, um por capítulo e versão), se o Carlos quiser: a linha "Animação" de cada cena está na PARTE 11 de `acervo/PROMPTS-HISTORIA.txt`. As artes definitivas das duas campanhas estão prontas (26/12/2026).
2. **O Carlos aprovar** a história do espaço, os nomes dos golpes e as falas, que foram inventados.
3. **O Carlos aprovar** a campanha da Música (nomes, falas e história foram inventados). Vídeos das cenas dela ainda não existem.
4. Os itens abertos (`- [ ]`) de `docs/PEDIDOS-CARLOS.md`.

### Mesa de 3 e 4 pessoas no computador (v167, 26/12/2026)

Usa o duelo da história (veja "v167" no `CLAUDE.md`). Falta o Carlos aprovar. Ideias em aberto: Sincros da família e levar a mesma mesa para o 1x1 comum e para o online.

## Prompt para o próximo agente

> Continue o Modo História do Duelo em Família (JavaScript puro, sem build). Responda em português.
> Leia `CLAUDE.md`, `docs/PEDIDOS-CARLOS.md` e `docs/CONTINUAR.md`. Há um duelo só, igual em todo aparelho, e nada se supõe sem pesquisar antes.
> A cada mudança: `node --check`, testes de regras, conferir na tela em 1280x720, 1536x864 e 390x760 (celular em pé), aumentar o `?v=` nos dois `index.html`, atualizar os documentos, commit e push em `modo-historia`.

---

As seções abaixo são de versões antigas (até a v118) e valem como memória do gosto do Carlos e do que já foi tentado.

## Gosto do Carlos para a mesa (já combinado)

- Nada de neon, emoji ou carta girando. **Dourado** é a cor de tudo o que se ativa: Ativar, Equipar, Invocação Especial e o painel "Quer responder?".
- **Sem botão de Fechar ou Voltar:** tocar fora fecha. Se a carta foi aberta pelo Cemitério ou pelo campo ampliado, tocar fora volta para lá.
- **Sem desfoque no fundo**, só escurecer.
- **Todo botão é "apertável":** afunda e volta (função `apertar()`).
- **"Baixar"**, nunca "na moita", nos botões e nos textos.
- Uma carta que dá para usar agora (invocar, baixar ou ativar, na mão ou no campo) ganha uma **energia amarela forte em volta** (`.ativavel .face`, animação `energia`). As animações infinitas seguem a variável `--fase`, que o `render()` acerta a cada desenho para não recomeçarem.
- Botões e cartas não tremem: o `apertar()` só põe a classe `.apertado` (nada de animação dupla), e as cartas da mão deslizam quando o leque muda.
- O efeito de entrada acontece **junto** com a chegada da carta (o `seloFx` não espera).
- O botão **Ativar** do aviso de resposta é amarelo (`.bt.especial`), e o tempo para responder é **15 s** (depois o jogo segue).
- **Fotos de perfil** dos 4 em `jogo/perfis/` (recortes de artes; o Pedro sem óculos). A foto que a pessoa põe no aparelho tem prioridade. A coroa do líder fica **em cima da foto**, e não antes do nome.
- Um Truque ativado vai para **uma casa da sua fileira de Truques** e não para o meio.
- O campo do adversário **não tem caixa** em volta, como o seu lado.
- Na defesa, **a casa deita junto** com a carta.
- A carta que pode entrar por Invocação Especial (o Chamado) **diz isso no próprio texto** (`.c-chamado`, gerado a partir de `chamaNomes`). O Chamado vem **só do par do casal**: Carlos e Virna se chamam, e Pedro e Milena se chamam. Quem chama é quem está nos efeitos `casal` (ou no campo `chama`), e não quem a carta busca. O texto mostra um nome só ("com Virna no seu campo").
- O ícone de **Baixar** é o **verso da carta** em miniatura (`.mini-verso`), e não um desenho de ícone.
- A carta ampliada mantém a sombra depois de subir (`.sobre .z-zoom` com `drop-shadow`). Sem isso, a sombra piscava.
- O baralho padrão tem **40 cartas**. Os temas também terão 40.
- **Defesa:** a carta **deita** e fica **do mesmo tamanho** que em pé (a casa dela alarga 40% e a fileira encolhe um pouco para caber; conta em `tamanhos()`). Nada de escudo ou ícone em cima. A troca de posição tem um giro com quique.
- **Atacar, Passar a vez, Jogadas** (no centro) e **Atacar / Pôr em defesa** (na carta ampliada) são **só ícone e nome, sem fundo e sem vermelho** (`.bt-turno`), como no Master Duel.
- A invocação normal também acende ao pousar (`seloFx`).
- Ao ampliar uma carta, o fundo escurece inteiro logo no começo (220 ms).
- **Fusões:** nada de carta dividida com metade de uma arte e metade de outra. Cada fusão tem **uma arte nova** dela (gerada no Gemini). Enquanto não existe, usa uma arte provisória que já existe (segundo item do campo `foto`).
- Os materiais da fusão são **por pessoa, não por carta**: qualquer carta do Pedro com qualquer carta da Milena, qualquer Carlos com qualquer Virna.

## Modo História no computador: medido no vídeo do Master Duel (v118, 20/12/2026)

- Os quadros do vídeo saem com `ffmpeg -ss <s> -t <s> -i vídeo -vf "fps=10,scale=384:-1,drawtext=fontfile=C\\:/Windows/Fonts/arial.ttf:text='%{pts\:hms}',tile=5x6"`. Sem o fontfile, o ffmpeg trava.
- Pouso: de 24,9 s a 25,6 s do vídeo. Ativação e corrente: de 111,5 s a 117,5 s.
- `R()` vale 1,5x no Modo História (a função `lento()`), então tudo o que usa `espera()` fica mais calmo.
- Para testar, o painel do navegador tem que estar à vista; escondido, as animações não andam.

## Modo História no computador: especificação de mesa (v117, 20/12/2026)

Lei nova: só se mexe no Modo História 1x1 do computador. O código novo fica em `hist()` (jogo.js) e `.mesa.pc.hist` (fim do jogo.css). O bloco "Modo História (computador, 1x1)" do jogo.js tem as funções novas:
- `linhaHist`;
- `voarHist`: a carta voa como uma cópia por cima da mesa, porque o campo está inclinado em 3D;
- `impactoHist`, `ativacaoHist`, `efeitoMonstroHist`, `ataqueHist`, `estilhacarHist`, `numeroHist` e `contarHist`.

Para testar:
- na página `historia/`, clique em Duelar;
- ou abra `jogo/?historia&robo&semente=5` (o robô joga pelos dois, usando o duelo guardado na sessionStorage).

O navegador guarda o jogo.js antigo: depois de editar, faça `fetch(url, {cache:'reload'})` dos arquivos ou aumente o `?v=`.

## Computador: bordas, painel e reações (v116, 20/12/2026)

- Bordas como no Master Duel, que correm em volta da carta: dourado (`.ativavel`), azul forte (`.aro-azul`: Personagem que dá para invocar ou carta do campo com ação) e azul fraco (`.aro-azul-fraco`: Truque/Indireta da mão que só dá para baixar). Montadas em `htmlCarta`.
- Painel da carta (`fichaPc` no `lerCarta`): no 1x1 vai do topo até a sua Paciência; com mais gente fica abaixo dos adversários.
- Pouso: um movimento só da mão até a casa e um aro fino de encaixe (sem riscos de luz, poeira nem tremor no computador).
- Reações: `tela.reacao(P, 'dor'|'vitoria'|'susto')`. O motor chama no `dano` (golpe de 1000 ou mais: dor; de 2000 ou mais: quem bateu comemora). `entradaEpica` faz o adversário se assustar. As artes são `acervo/artes/geral/reacao-<quem>-<jeito>.png`; o `artes_jogo.py` corta em quadrado e manda para `jogo/reacoes/` (lista em `window.REACOES`).
- O que falta está na lista viva do `CLAUDE.md` (Pedidos do Carlos e pendências).

## Computador: menu, corrente, furacão e cenários em 2K (v115, 19/12/2026)
- **Menu do computador novo** (`htmlInicioPc`): barra lateral com as abas (Duelar, Online, Modo História, Cartas, Regras, Som, Tabuleiro, Fotos) e o palco ao lado. "Quem é você?" com avatares grandes à esquerda e as escolhas à direita. O celular continua com o menu antigo.
- **Tela cheia** no primeiro clique (opção `telaCheia`, em Som e ritmo). Se a pessoa sai da tela cheia, o jogo não força de novo.
- **Baralho e Cemitério ao lado do campo** (`lado-bar`/`lado-gel`), zoom menor (mão mais longe do tabuleiro).
- **Ligação Personagem–Equipamento** só aparece com o mouse em cima de uma das duas (`elosHov`).
- **Personagens com moldura de cobre** no computador, para não confundir com o **aro de ativação**, que agora é um anel dourado que corre em volta da carta (`@property --aro`).
- **1x1:** só quem começa não ataca na 1ª rodada (`semAtaque` no motor).
- **Corrente (Chain):** com 2 ou mais elos, cada carta ganha um selo numerado preso aos outros por uma corrente dourada. Resolve do último para o primeiro: o selo brilha, a carta resolve e o selo se parte (`correnteElo`, `correnteResolve`, `correnteParte`, `correnteFim`, chamados pelo `corrente()` do motor). Só no computador.
- **Fusão em furacão** (`furacaoPc`): as cartas sobem para um funil de anéis de vento que gira cada vez mais rápido, cada carta gira no próprio eixo, as de trás ficam menores e escuras, e tudo é sugado para o centro. O celular mantém o redemoinho antigo.
- **Pouso:** a carta sobe num arco, chega grande e inclinada em cima da casa e bate encaixando (aro de luz que trava, onda de choque no pano e tremor nas cartas pesadas).
- **Música:** 6 canções que se revezam a cada 24 compassos (Abertura, Marcha do duelo, Balada da sala, Galope, Suspense, Festa), cada uma com levada, andamento e tema próprios, com um prato na virada.
- **Cenários largos em 2K** (2720×1530) para o computador: `acervo/artes/*/largo-<id>.png` → `jogo/campos/pc/<id>.jpg` pelo `artes_jogo.py` (lista em `window.CAMPOS_PC`). No celular continuam os cenários em pé.
- Em localhost, `window.__tela` dá acesso às funções da tela, para testar efeitos pelo console.
- **Falta (pedidos do Carlos):** personagens aparecendo na tela com falas e reações durante o duelo (ex.: Carlos com cara de dor depois de um golpe forte, precisa de retratos de reação no Gemini); cenas animadas da história (o Gemini tem "Animar"); mais efeitos de ataque (chamas, feixes de luz, raio laser); regras do Yu-Gi-Oh que ainda faltam (velocidade de magia, armadilha só no turno seguinte ao baixar, equipamento destruído junto, uma vez por turno) e ajustar as cartas a elas.

## Foco: só o computador (19/12/2026)
O Carlos decidiu que daqui para a frente o foco é **somente a versão de computador**. Trabalhe e teste só no computador, em 1920×1080 e 1536×790. A versão de celular fica como está: não precisa de teste nem de opção nova.

## Computador usa a mesa do celular (v109, 19/12/2026)

- O Carlos não gostou da mesa do computador (nem da 3D): "tenta passar do jeito que está no celular para o desktop". **A prioridade é sempre o duelo com 4 pessoas.**
- Agora o padrão no computador é a mesa do celular em pé, **exatamente igual à do celular** (v110: tirei o cenário desfocado nos lados e a coluna mais larga da v109, que ele achou horríveis: "completamente igual ao estilo do celular"). A classe `largo` no `<html>` só serve para não usar o modo deitado em tela larga. Não mude nada visual só para o computador sem ele pedir.
- **v111 (19/12/2026):** o Carlos disse que o celular em pé está perfeito e pediu melhorias só na "Mesa do computador" (opção do menu). Feito: a mesa 3D (Three.js) saiu de vez; a carta sob o mouse não cai mais quando a mesa se redesenha (classe `.hov` guardada em `hovUid`); a carta grande fica no espaço livre à esquerda do seu campo e cresce a partir da carta clicada; clicar na arte dela mostra só a arte; cartas baixadas não voam mais como retângulo vazio e passam por cima da mão; as do adversário saem da mão dele já visíveis e viram no ar; Cemitério pequeno e redondo ao lado da fileira de trás (dos dois lados); baralho longe da mão; sem escolher casa (vai para a primeira livre) e sem clique na casa vazia; a seta de ataque não trava no adversário que tem Personagens; "Quer responder?" virou uma mensagem no meio; botões, medalhão e menu do turno escuros com aro dourado; nível em estrelas de quatro pontas; sem tela cheia automática com mouse; trilha de duelo gerada (`trilhaPc`) e efeitos mais macios com eco (`saida` no computador). Nada disso muda o celular. Falta: efeitos de ataque mais vistosos e testar no Chrome dele com 4 jogadores.
- A mesa do computador (Master Duel, com a 3D) continua no menu como "Mesa do computador" (`cfg.telaPc === 'pc'`); o Three.js só é baixado nesse caso.

## Tabuleiro do Master Duel (v108, 19/12/2026)

- O Carlos achou ruim a delimitação (caixa escura com borda azul/vermelha em cada lado). Agora é um tabuleiro só (com 1 adversário, os dois lados juntos, com uma linha fina no meio), sem borda colorida, e cada casa é uma placa em relevo colada na vizinha, com a carta em cima.
- **A mesa de DOM também é inclinada** (`inclinarDom` no mesa3d.js): `.meu-grade` e `.op-campo` recebem `perspective(DIST) rotateX(34deg)` com a origem no centro da tela, igual à câmera. Assim desenho 3D e cliques ficam no mesmo lugar e o de longe aparece menor. Os tamanhos são medidos no mundo (`retNoTabuleiro`).
- Com a 3D ligada (`tres3d()` no jogo.js) o campo do computador pode ser um pouco maior e o do adversário tem o mesmo tamanho do seu.

## Mesa 3D, parte 2 (v107, 19/12/2026)

- Pilhas de baralho e Cemitério em 3D (altura conforme o número de cartas; o Cemitério mostra a última carta), lascas quando a carta vai para o Cemitério, câmera que treme no golpe forte (`tremer(el, true)` chama `Mesa3D.tremer`), brilho holográfico na carta do campo sob o mouse e nas especiais, carta da mão inclina para o lado do mouse.
- Acertos vistos em 1920 px: a mão mostra 80% da carta (`MAO_VIS`), número do baralho em selo redondo, campos de cima começam depois da engrenagem (2 ou 3 adversários), tapete medido pela borda de baixo.
- **Testar a versão do computador no Chrome do Carlos (Claude in Chrome), não no painel do app**: o painel corta a tela de 1920 px nos prints e não roda requestAnimationFrame entre prints. Se precisar usar o painel, `Mesa3D.passos(60)` anda os quadros na hora. `?robo` faz o robô jogar por você; para clicar de verdade, use `?semente=N`.

## Mesa 3D do computador (v106, 19/12/2026)

- O Carlos acha o celular quase impecável e o computador horrível: o celular não deve mudar.
- `jogo/mesa3d.js` (módulo, Three.js 0.170 do jsDelivr via importmap no index.html): só carrega com mouse (`hover: hover` e `pointer: fine`) e só liga com `pc()`.
- É uma "pele": o campo de DOM continua por baixo (cliques, arraste, animações), com `.pos` das cartas transparente (classe `tres` no `<html>`). A cada quadro a camada lê o retângulo de cada casa e carta do campo, projeta no tabuleiro inclinado (34°) e desenha a carta 3D ali (espessura, luz, sombra, brilho de alvo/escolhida/efeito, virar e deitar macio). Por isso as animações de DOM (pouso, ataque, tremida, sumir) aparecem em 3D sozinhas.
- Faces desenhadas em canvas (arte, nome, nível); a força continua no `.forca-md` do DOM, reposicionado embaixo da carta 3D.
- Dados da carta: `window.MesaTela` no jogo.js. Para desligar a 3D em teste: classe `sem3d` no `<html>`.
- Próximo: mão e pilhas em 3D, efeito holográfico ao passar o mouse, partículas na destruição, câmera que treme no ataque forte.

## Regras separadas da tela (v105, 19/12/2026)

- Passo 1 do plano com o Carlos (separar regras e visual, depois a mesa em Three.js, depois TypeScript).
- `jogo/motor.js`: estado da partida, ações, efeitos (`FX`), corrente, robôs, turno, `novoJogo` e `partida`. Não toca na página.
- Tudo o que é visual passa pela ponte `tela` (o jogo.js preenche com `Object.assign(tela, {...})` no fim do arquivo). Sem tela, as chamadas não fazem nada; `decidir`, `querAssistir` e `nEspNovo` precisam de resposta (veja `ferramentas/duelo_teste.js`).
- O jogo.js pega as funções do motor com `const { ... } = window.Motor` no começo. `S`, `EU` e `cfg` são repassados pelo motor com `tela.estado()` quando a partida começa.
- Conferido: as partidas automáticas com semente 11 (4 jogadores), 21 e 22 (2 jogadores) saíram idênticas às de antes da separação, linha por linha do registro. No terminal, 100 partidas sem erro.
- Próximo: trocar as chamadas soltas da ponte (render, numero, fx...) por acontecimentos com nome (carta invocada, dano, destruída), que a mesa em Three.js vai escutar.

## Posições e menus do Master Duel (v104, 19/12/2026)

- Conferido nos quadros do vídeo do Carlos. No duelo de 2:
  - Seu Cemitério fica à direita dos seus Personagens; a fileira de Truques fica embaixo, do mesmo tamanho.
  - Seu baralho fica no canto de baixo à direita, meio cortado pela borda.
  - O adversário é o espelho: Cemitério à esquerda dos Personagens dele e baralho no canto de cima à esquerda. O campo dele é 14% menor que o seu.
- Menus: a barra de cima saiu.
  - A engrenagem (menu) fica no canto de cima à esquerda.
  - O botão redondo do histórico fica embaixo à direita.
  - Os botões do turno saem do medalhão quando você clica nele ("Batalha"/"Fase principal" e "Fim do turno"). Na sua vez, o medalhão pulsa.

## Mão em arco e movimento macio (v103, 19/12/2026)

- Seu campo no PC: no máximo 150 px ou 13% da altura da tela (antes ia a 190 e ficava enorme). Fica centralizado na altura.
- A mão não depende mais do campo (`maoPc()`: 15% da altura, entre 110 e 168 px) e fica em arco leve: as cartas das pontas giram e descem um pouco.
- Ao passar o mouse, a carta endireita e sobe em 0,34 s; volta em 0,42 s. As vizinhas não se mexem.
- Invocar no PC: a carta desliza numa curva só e assenta macia, sem o quique pesado do celular.
- O Carlos pediu "literalmente igual ao Master Duel". Seguimos a disposição e o tempo do vídeo, mas sem tirar código, imagens ou sons do mod (são da Konami e o repositório é público).

## Mesa do computador no posicionamento do Master Duel (v102, 19/12/2026)

- Pedido do Carlos: tabuleiro melhor, sem marcar onde vão Truques e Personagens, sem emoji, margens e lugares arrumados, mão parada, cliques e botões Ativar/Baixar sem defeito, Cemitério só como pilha, sem a linha azul em cima das cartas.
- Casas vazias sem ícone, só a moldura. Os ícones de fileira (`rot()`) e os emojis (💍 da Fusão, ⛽ do Lugar) saíram.
- Seu lado: o Cemitério fica ao lado dos Personagens e o baralho ao lado dos Truques, como no Master Duel. O adversário tem o espelho disso, do lado esquerdo. No duelo de 2, a mão dele sai da borda de cima, no meio.
- Cemitério no PC (`htmlGel`): uma pilha com o número; as cartas abrem ao clicar.
- Placares nos cantos: o seu embaixo à esquerda e o do adversário em cima à direita (duelo de 2), com "PV" grande.
- Medalhão da vez (`htmlMedalhao`): Rodada N mais a fase (Compra, Jogadas, Batalha, Fim) ou o nome de quem joga. Azul na sua vez, vermelho na dos outros, laranja na batalha.
- Força grande embaixo das cartas do campo (`.forca-md`), em verde quando aumentada e vermelho quando reduzida.
- Mão: escolher uma carta só troca a classe `sel` (não redesenha, por isso ela não pula mais). Só a carta sob o mouse ou a escolhida sobe; as vizinhas ficam paradas. Nada de "respirar" ou piscar no PC.
- Botões em cima da carta: `posFlut()` acerta a posição a cada desenho da mesa.
- Com 2 ou 3 adversários, os campos deles usam a largura inteira da tela (`.ops-largo`).

## Ritmo e interface do Master Duel (v101, 19/12/2026)
O Carlos gravou um duelo inteiro do Master Duel. Esta versão copia o ritmo dele, sem usar nada do jogo (arte, nome ou som).
- **Computador:** o campo tem 5 + 5 casas (`S.esp`; no online e no celular vale a regra "Espaços no campo"). A carta grande deixou de ficar sempre na tela: só aparece no canto de cima, à esquerda, quando você clica numa carta, e fecha quando você clica fora ou aperta Esc. O histórico saiu da tela e fica no topo (clique para ver tudo).
- **Botões em cima da carta** (computador): clicar numa carta sua mostra botões redondos em cima dela (Invocar, Baixar, Atacar…), como no Master Duel (`acoesFlut`).
- **Faixa de fase** (`faixa(txt, sub, cor, {grande|pequena})`): uma fita corre pela mesa, azul na sua vez e vermelha na dos outros. A faixa grande anuncia a vez; a pequena, a "Fase de batalha" na primeira investida do turno.
- **Letreiro** (`letreiro`): o DUELO! se monta letra por letra depois que as cartas chegam na mão. No fim aparece VITÓRIA! ou DERROTA antes do placar. "Ataque direto" atravessa a tela.
- **Mira** (`mirar`): antes de cada investida, um feixe azul sai do atacante até o alvo e um anel trava em cima dele.
- **Compra revelada** (`revelarCompra`): na sua vez, a carta comprada sai do baralho, vira no meio da tela com um anel dourado e voa para a mão. Fica desligada no modo `?robo`.
- **Brilho da vez:** uma linha azul pulsa embaixo do seu campo na sua vez e uma vermelha em cima do campo de quem está jogando. O número da Paciência cresce enquanto conta.
- **Para testar:** a janela do navegador precisa estar visível; escondida, as animações não rodam.

## Mesa do computador no estilo Master Duel (v100, 19/12/2026)
- O Carlos pediu a mão **na frente, embaixo**, como no Master Duel. Agora: leitor da carta e histórico à esquerda, seu placar no canto de baixo à esquerda, adversários em cima, seu campo no meio, **mão embaixo saindo da borda** (aparece 62% da carta, `MAO_VIS`), e os botões Atacar/Passar a vez numa coluna à direita (`DIR()`), como o botão de fase do Master Duel.
- Hover da mão: a carta sobe e cresce devagar (0,32 s, com leve "quique") e as vizinhas abrem espaço. O hover seco era o `translate` sem transição.
- No computador o tema é sempre escuro (`ehComputador()`, `temaClaro()`): o botão de tema some do topo e do menu, e "Adversários lado a lado/faixas" também (não vale no pc).
- Tela inicial no pc: duas colunas (jogar à esquerda, Regras aberta e ajustes à direita); menu do duelo em grade de 2 colunas.
- Sons: todos os efeitos passam por `saida()` (corta graves abaixo de 55 Hz, realce de presença em 1,8 kHz e de agudos em 3,2 kHz, compressor leve), e os filtros passa-baixa dos estalos abriram ~1,9×. A música de fundo não mudou.
- Num duelo de 2, o seu campo fica maior que o do adversário (o dele encolhe primeiro) e a barra dele fica centralizada.

## Versão de computador (v99, 19/12/2026)
- Com mouse e janela larga (`pc()`: `pointer: fine`, largura ≥ 1000 e mais larga que alta), a mesa vira o layout do computador: a classe `.pc` vai na mesa, no `html` e no fundo. O menu troca "Celular em pé/deitado" por "Mesa do computador / do celular" (`cfg.telaPc`).
- Parte do layout deitado (`deitado()` é verdadeiro no pc), mas sem os tetos do celular: coluna da esquerda `HUD()` (250–380 px) com o **leitor** (a carta sob o mouse, grande, `lerCarta`) e o histórico; adversários lado a lado em cima; botões do turno no meio da mesa; seu campo embaixo; a mão empilhada à direita (`maoCol()` 150–220 px).
- O seu campo para de crescer antes de o leitor ficar menor que 240 px. Testado em 1920×1080 e 1536×790 (o notebook do Carlos com escala), com 2 e 4 jogadores.
- O fundo cobre a tela inteira (no celular ele é a faixa vertical do meio).
- Plano da família: duas janelas do jogo no mesmo notebook (uma em cada monitor) com o MouseMux, um mouse para cada pessoa. Testado e funcionou; a troca de foco entre as janelas não atrapalha (o jogo só usa o mouse).

## O que mudou na v95–v98 (19/12/2026)
- **Cor por tipo:** Personagem dourado, Truque verde, Equipamento laranja, Lugar azul, Indireta vinho, Fusão roxo (`tipoClasse` agora devolve `equip` e `fusao`). A moldura fica em `.frente::before`, para brilho de seleção/ativar não apagá-la. Texto da carta rola sem barra.
- **Carta virada:** splash do centro da carta para fora (`baixadaFx`), e o pouso sorteado usa sempre o anel nela.
- **Casamento:** giro mais curto (1,45 s) e que acelera logo.
- **Alvo de efeito só em Personagem virado para cima** (`alvosPossiveis`).
- **Destruição:** a carta some de baixo para cima e vira pó e fagulhas que sobem (`estilhacar`), sem cacos quadrados.
- **Equipamento:** linha tracejada dourada entre ele e o Personagem (`elos()`), e um elo nos dois; a etiqueta "→ nome" (que virava "0S") saiu.
- **Números:** contam até o valor; dano chega inclinado com um risco vermelho e sai deslizando; cura com anel verde.
- **Cartas do adversário tremendo:** `aproveitarSobra` mudava `--ow` uns 4% a cada desenho (a sobra do meio varia com o texto). Agora só muda com mais de 8% de diferença, e ajuste pequeno na mesma casa não anima. Teste: `window.__destruir(c)` destrói uma carta.

## O que mudou na v93 (19/12/2026)
- **Números e gritos de batalha ~1/3 menores** (bloco no fim do jogo.css).
- **Pouso variado:** `pousar` sorteia 4 jeitos sem repetir o anterior (anel e poeira, moldura que se abre, estrelinhas nos cantos, vento para os lados); `som.voo` e `som.baque` têm 4 variações cada, também sem repetir.
- **Selo da carta baixada centrado:** media a carta no meio do voo; agora mede a casa do campo.
- **"Quer responder?":** o Deixar passar não ocupa mais a largura toda.
- **Lugar/Equipamento de adversário** vêm para o meio da tela (destaque); na casa deles só se via um quadradinho com faíscas.
- **Texto da carta aberta rola no celular:** a carta aberta de frente não usa mais 3D (no Android a rolagem dentro de preserve-3d não pegava). Falta confirmar no celular.
- **Aviso de escolha** (adversário, alvo): caixa com a miniatura da carta que pediu, o que fazer e Cancelar, no meio da mesa (em cima cobria o adversário). Enquanto escolhe, tocar em qualquer carta abre para reler.
- **Redemoinho do Casamento:** 5,5 voltas que aceleram até um giro rapidíssimo, o tufão sobe e cai de uma pancada (baque forte e tremor) no puf. 110 quadros e sem drop-shadow (no celular, com 28 quadros, o giro rápido pulava).
- **Logo nova** (icones/, ?v=5): três cartas em leque com o verso do jogo (estrela de 4 pontas no círculo), marrom e dourado, sem coração. Gerada por script PIL (não está no repositório; refazer à mão se precisar).

## O que mudou na v90 (19/12/2026)
- **Fusão nasce do redemoinho:** depois do "puf", a carta da fusão sai do centro (pequena, girando), cresce no ar e voa até a casa dela (`centroFusao` em `casarFx` → `animar`).
- **Nitidez:** três coisas deixavam as cartas "lavadas", inclusive a aberta: `will-change: transform` (o Chrome guardava a carta na resolução do início da animação), sombra por `filter: drop-shadow` e `rotateY(0deg)` na carta de frente (agora `none`). O painel de texto da carta aberta ficou sólido.
- **Artes em dois tamanhos:** `artes_jogo.py` gera também `jogo/artes/mini/` (280 px, LANCZOS) para a mesa; a grande (760 px) só na carta aberta. Encolher a grande 15× serrilhava. O Carlos NÃO quer cartas simplificadas na mesa: a carta tem que ser igual à aberta (testei tirar o texto e ele pediu para voltar).
- **Brilho da mão:** o dourado agora é só para jogada especial (Truque/Equipamento/Lugar ativável e Invocação Especial). Invocação normal não brilha. Borda fina e um brilho que passa por dentro da carta, sem halo que vaza.
- **Botões da carta aberta:** brilho lento passando no Invocar/Ativar e pulsação leve no Baixar; a cruz do ícone do Baixar ficou centrada.
- **Posição:** `mudarPosicao` recusa troca no turno em que a carta entrou, mudou ou atacou (também para robôs/online). Quando um efeito põe em defesa (cansou, Indireta), aparece "Cansou: defesa" / "Efeito: defesa" sobre a carta e o registro diz que foi efeito.

## O que mudou na v84 (18/12/2026)
- **Animação do Casamento (fusão) nova, pedida pelo Carlos:** os noivos se levantam, entram num redemoinho (espiral achatada que fecha e acelera, 2,6 voltas em 1,5 s, com riscos de vento e faíscas sugadas para o centro) e somem num "puf" (clarão, anel dourado, raios e fumaça). A fusão cai logo depois. Noivos da mão encolhem para o tamanho das cartas do campo. Quem sumiu no puf não voa de novo para o Cemitério (`semVoo`). Código: `casarFx()`.

## O que mudou na v82 (18/12/2026)
- **Em pé numa tela larga** (computador, painel do navegador do app), a mesa fica no formato de um celular (Redmi Note 12/13, 393 x 873): largura no máximo 45% da altura (`larguraCol()` e o `@media (min-aspect-ratio: 3/5)` no fim do `jogo.css`). Nos celulares (até 3:5) nada muda. O Carlos gosta de ver assim; antes, com o painel largo, os campos dos adversários escorregavam para a direita.

## O que mudou na v80 e v81 (18/12/2026)
- **Confronto na batalha (`confronto()`):** quando um Personagem ataca outro, as duas forças aparecem grandes em cima das cartas (ATQ ou DEF); a maior cresce dourada, a menor treme e cai vermelha (no empate, as duas tremem). Substitui o "1400 × 1500" pequeno.
- **Número de dano e cura na sua barra** sai logo acima dela, para o contador da Paciência continuar visível rodando (antes o "+500" cobria o "8000").
- **Ganhou ou perdeu ATQ:** a carta acende com uma moldura dourada (e faíscas subindo) ou vermelha, pelo `flutuar` de qualquer texto com "ATQ". **Cura:** faíscas verdes sobem da barra de quem se recuperou.
- **Paciência no grupo (`cfg.pacGrupo`, padrão "Menor"):** com 3 jogadores, cada um começa com 500 a menos; com 4, com 1000 a menos (8000 vira 7000). Com 6000 (v80), a partida de 4 durou só 20 turnos e alguém ainda saía na 2ª rodada; com 7000 (v81), 47 turnos em 15 rodadas (6,2 min no ritmo rápido), e o 1º só saiu na 7ª rodada. O resumo da tela inicial já mostra o valor certo; a barra usa `S.pacInicio` como cheia. Vale no online (está em `REGRAS`).
- **"Sem ninguém em casa":** com 3 ou mais e "Já apanhei hoje" ligado, quem está sem Personagem no campo fica protegido depois de apanhar de 1 pessoa (antes eram 2), até a vez dele. Era o que fazia alguém sair na 2ª rodada com 4 jogadores.
- **Continuar assistindo:** contra os robôs, quem perde escolhe "Continuar assistindo" ou "Ver o placar". Assistindo, o meio da mesa mostra o botão "Ver o placar" (ele reage ao apertar, `pointerdown`, porque a mesa se refaz o tempo todo na vez dos robôs). `S.assistindo`; o laço da partida para quando `S.fim`.
- **Truque "Casamento no Cartório"** (Família, `fx: 'cartorio'`): faz a fusão mais forte que der, com noivos do campo ou da mão (`materiaisComMao`, `melhorCasamento`). Não gasta jogada a mais e não pede resposta de novo. Sem noivos, não brilha ("Faltam os noivos"). O robô usa quando dá. Arte provisória: a 67 (Pedro e Milena no casamento); a arte própria vai se chamar `carta-cartorio`.

## O que mudou na v77 (18/12/2026)
- **Som e efeito no instante do pouso:** o brilho (`seloFx`), o "Chegou com tudo!", o "Efeito!" de entrada, o som da magia e o selo da carta baixada esperavam a animação inteira terminar (uns 300 ms depois do "tum"). Agora `pousar()` guarda a hora exata em que cada carta bate na mesa (`pouso(c)`), e `invocar`, `baixar`, `ativarDaMao` e `casar` soltam tudo nesse momento. Medido em 4 jogadores, em pé e deitado: o brilho sai no mesmo milissegundo do "tum". **Regra:** efeito novo de entrada espera `pouso(c)`, nunca o `await render()` inteiro.
- **Mundo Espaço jogável:** as 40 artes estão no jogo e o Espaço aparece na escolha de baralho. Testado 4 jogadores Espaço (em pé): sem erros nem imagem quebrada; Combustível funcionando.
- **Milena da Fantasia refeita** com pele clara (ficha, Domadora e Lhama).

## O que mudou na v76 (18/12/2026, pedidos do Carlos)
- **Fotos de perfil:** Pedro e Milena recortados de novo (o rosto inteiro aparece). Fonte: `acervo/artes/geral/104.jpeg` e `136.jpeg`; os arquivos são `jogo/perfis/*.jpg?v=2`.
- **Brilho amarelo (energia):** na mão, só brilha o que dá para invocar ou ativar agora. Indireta (e Truque que só dá para baixar virado) **não brilha**, mas ainda dá para tocar e baixar. **Equipamento só brilha e só mira Personagem seu virado para cima** (em ataque ou em defesa): `alvosPossiveis(P, tipo, c)` filtra `moita` quando `c.sub === 'equip'`.
- **Som no celular:** o áudio agora destrava em qualquer toque (`pointerdown`, `touchend`, `click`, `keydown`) até o contexto rodar, toca um som mudo dentro do toque (o Safari pede) e usa `navigator.audioSession.type = 'playback'` para o modo silencioso do iPhone não cortar. **Não verificado num celular de verdade**: pergunte ao Carlos se voltou.
- **Música de fundo (nova):** gerada na hora pelo Web Audio, bem baixinha, com o clima do baralho de quem joga: Família (caixinha de música), Fantasia (harpa), Música (piano elétrico com sétimas), Espaço (sons flutuando). Liga e desliga no Menu ("Música") e nas opções (`cfg.musica`); para na tela inicial, no fim do duelo e com a aba escondida. Código em `som.musica` (`TEMAS`). O Gemini não gera música neste fluxo, por isso é sintetizada.
- **Regras padrão:** cada jogador começa com **5 cartas** e compra **1 por rodada** (`maoInicial: 5`, `compra: 1`, migração `versao: 6` para quem tinha 4 e 2).
- **Mundo Espaço (Nave Família):** 36 cartas em `cartas.js` (`mundo: 'espaco'`, 52 cópias), escondido até as 40 artes estarem no jogo. Mecânica **Combustível**: `P.combustivel` (até 9); a Ponte de Comando junta 1 por turno (a carta mostra "N ⛽"), Pedro engenheiro e Venâncio também juntam. Efeitos novos: `combustivel`, `hiperespaco` (gasta tudo: dano por marcador), `buracoNegro` (gasta 2, destrói o mais forte), bônus `porCombustivel` e `devolver` (Raio Trator). Com 5 mundos, a escolha quebra em duas linhas (CSS `:has(> :nth-child(5))`). Testado 1x1 Espaço x Espaço (mundo forçado): sem erros, Combustível e Botão de Autodestruição funcionaram.
- **Falta testar na v76:** celular deitado e 4 jogadores (só testei em pé, 1x1).

## O que falta

0. ~~Ajustes da mesa pedidos pelo Carlos~~: **feito (v71–73)**. Ver "Gosto do Carlos" acima.
1. **Duelo online: feito (v60–63).** Como funciona:
   - Tela inicial: "Contra robôs" ou "Online". Online: **Criar sala** (código de 4 letras) ou **Entrar** com o código; o link `jogo/#sala-ABCD` (botão Convidar) entra direto. Cada um toca no seu nome; quem criou escolhe quantos robôs ocupam os lugares livres e começa. Vale a regra de quem criou (`REGRAS`), sem gravar no celular dos outros.
   - Lockstep: todos rodam o mesmo motor com a mesma `semente`. Toda decisão de pessoa passa por `decidir(P, tipo, fnLocal, fnRobo)`, numerada por `S.nDec`: a sua roda a tela e manda; a dos outros espera chegar. Tipos: `cmd` (ações da vez, executadas por `rodar(P, cmd)`: invocar, ativarMao, ativarCampo, baixar, atacar, efeito, posicao, encerrar), `resposta`, `alvo`, `descarte`, `palpite`. Cartas viajam como `uid`, jogadores como `id` (`ser`/`des`). O robô também joga por comandos (`jogar`).
   - Cada decisão leva uma `assinatura()` do jogo; se não bater, conta em `REDE.dessinc` e avisa no registro.
   - Transporte: PeerJS 1.5.4 (unpkg) no broker público; anfitrião `duelofamilia-CÓDIGO` repassa tudo (estrela). Quem sai no meio passa a vez dali em diante (mensagem `saiu`, igual em todos). Se o anfitrião cai, o duelo para. Revanche: botão do anfitrião no placar.
   - Teste em localhost: `?robo` faz o seu lado jogar sozinho (e mandar as decisões). `window.__rede` mostra o estado da rede. Testado: 2 celulares (iframes) + 1 robô até o fim, sem desencontro; revanche; uma pessoa saindo no meio.
   - **Falta:** reconectar quem caiu (hoje vira "só passa a vez"); trocar o anfitrião se ele cair; testar em 2 celulares de verdade em redes diferentes (alguns 4G precisam de servidor TURN, que o PeerJS público não dá).
2. **Fusões (Casamento): feito (v65–68).** As fusões ficam em `window.FUSOES` (`cartas.js`), no Cartório de cada jogador (`P.cartorio`), fora do baralho. Com os noivos para cima no campo, a carta deles brilha e, na carta ampliada, aparece o botão dourado **Casar** (comando `casar`, que também passa pela rede). Os noivos voam um para o outro, clarão dourado e a fusão cai com peso no lugar do primeiro. Gasta 1 jogada, não gasta a Invocação Normal e a fusão não ataca no turno em que entra. Quando sai do campo (destruída ou devolvida), volta para o Cartório. O robô casa quando pode. O Cartório aparece no Menu.
   - Fusões: **Os Grandes Amores** (Carlos + Virna; cura 1500 e protege os outros Amor na batalha), **Pedro e Milena de Gala** (saiu do baralho; −500 nos adversários e ataque duplo), **Virna e as Gatas** (Virna + Amora ou Gata Mãe) e **O Quarteto** (os quatro; destrói os Personagens dos adversários).
   - As artes novas das fusões estão prontas (v69). O Truque "Casamento no Cartório" saiu na v80. O Quarteto ainda não apareceu num teste normal: confirme num duelo.
3. **Efeitos novos** para o baralho de 40: Reforço, Vasculhar, Embalo e o limite de Invocações Especiais.
4. **Decks temáticos: Fantasia feito (v70).** Cartas com `mundo` ficam fora do sorteio da Família; cada mundo tem a coleção em `window.DECKS` e `baralhoDoMundo()` sorteia o baralho dela. Escolha na tela inicial ("Seu baralho" e "Baralho dos robôs"; no online, quem cria a sala escolhe). A galeria tem filtros "Mundo Família", "Mundo Fantasia" e "Fusões". Falta equilibrar Fantasia contra Família.
   - **Mundo Música (Turnê da Família), v75, jogável:** as 36 cartas estão em `cartas.js` (`mundo: 'musica'`, 52 cópias), com a mecânica **Setlist** (Truques com `crescendo` ganham força a cada Truque que você já ativou no turno) e o efeito `buffTodos` (Palco). As 40 artes estão prontas. Um mundo novo **só aparece para escolher quando todas as artes dele estão no jogo** (`window.mundoPronto`). Artes: `acervo/artes/musica/` (detalhes em `docs/DECKS-TEMATICOS.md`). Quando faltar só rodar, rode `python -I ferramentas/artes_jogo.py` e o mundo aparece sozinho. Num teste de Música contra Música (com o mundo forçado), o Pedro e a Milena da banda casaram em **Pedro e Milena de Gala** cedo: as fusões valem para todos os mundos, de propósito.
5. **Perguntas sem resposta:**
   - O que o Carlos quis dizer com "cerveja".
   - As artes sem carta. As de saúde precisam do OK da família.
7. **Partidas completas com robôs (18/12/2026, `?robo`, ritmo rápido):**
   - **4 jogadores:** 34 turnos, cerca de 17 min (no ritmo normal, com gente, passaria de 25 min). A Milena saiu **na 2ª rodada**: ficou sem Personagens e todos atacaram direto nela. **3 jogadores:** 8 rodadas, 12 min; o Carlos saiu na 3ª rodada pelo mesmo motivo. Nenhum erro de JavaScript.
   - **Feito (v73):** com 3 ou mais, o robô espalha os ataques (prefere o líder e evita quem já apanhou na rodada, a não ser que dê para acabar com ele): `alvoDeAtaqueBot`. O placar final agora ordena por Paciência quem ficou até o fim.
   - **Feito (v80):** Paciência menor no grupo (6000 com 4), proteção de quem está sem Personagens e "Continuar assistindo". Medido na v81: 4 robôs, ritmo rápido, 6,2 min, 47 turnos, 1º eliminado na 7ª rodada, sem erros.
6. **Não verificado:** celular deitado com o tabuleiro em pé (`GIRO = -90`), os sons de ouvido e a tela de campeão deitada.
