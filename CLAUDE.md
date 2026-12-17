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

## Mesa de teste (jogo)

- `jogo/` (GitHub Pages): protótipo do duelo no celular em pé, contra robôs. `cartas.js` tem cartas de teste genéricas; `jogo.js` tem o motor e as animações.
- Ao mudar arquivos do jogo, aumente o `?v=N` em `jogo/index.html`.

## Quando chegar a fase das cartas

- **Uma história não é uma carta só.** Cada história pode virar várias cartas: o personagem, uma magia ou "mutreta", um campo, uma frase famosa, uma reação. E uma carta pode juntar várias histórias. Organize pensando em tudo o que cada história rende.
- Rascunhos de regras e tom: `docs/REGRAS.md`, `docs/LORE.md` e `docs/CRIANDO-CARTAS.md`. As histórias reais da Coletânea valem mais que os exemplos desses documentos. Por exemplo, o apelido Epifany veio de uma comanda de jantar, e não de um copo do McDonald's.
- Algumas informações são **contexto, não piada**: saúde (física ou mental), vícios, brigas de família e assuntos parecidos. Antes de virar carta, pergunte à família se e como pode zoar.
