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

- `jogo/` (GitHub Pages): protótipo do duelo no celular em pé, contra robôs. `cartas.js` tem as cartas da família; `motor.js` tem as regras (estado, ações, efeitos, robôs e turno), sem nada de tela; `jogo.js` tem a tela (desenho, animações, sons e toques). O motor pede tudo o que é visual à `tela` (`Motor.ligar` no jogo.js).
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
