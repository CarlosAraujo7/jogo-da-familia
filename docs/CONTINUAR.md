# Para continuar (passagem de bastão, 18/12/2026)

Leia antes: `CLAUDE.md`, `docs/REGRAS.md`, `docs/COMBOS-E-FUSOES.md`, `docs/DECKS-TEMATICOS.md`.
Mesa no ar: versão `?v=59` em `jogo/index.html`. Para testar localmente, sirva a pasta do repositório (ex.: `python -m http.server 8767`) e abra `http://localhost:8767/jogo/`. Em localhost, `window.__duelo()` devolve o estado `S`.

## Prompt para o próximo agente

> Continue o Duelo em Família (pasta `jogo/`, JavaScript puro). Responda em português.
> Leia `CLAUDE.md` e `docs/CONTINUAR.md`. A cada mudança no jogo, aumente o `?v=N` em `jogo/index.html`, rode `node --check jogo/jogo.js` e teste no navegador em pé (375x812) e deitado, com 1 e com 3 adversários. Depois faça commit e push na main.
> Próximo passo: o **duelo online** (seção abaixo). Depois, as **fusões (Casamento)** de `docs/COMBOS-E-FUSOES.md`.

## Gosto do Carlos para a mesa (já combinado)

- Nada de neon, emoji ou carta girando. **Dourado** é a cor de tudo o que se ativa: Ativar, Equipar, Invocação Especial e o painel "Quer responder?".
- **Sem botão de Fechar ou Voltar:** tocar fora fecha. Se a carta foi aberta pelo Cemitério ou pelo campo ampliado, tocar fora volta para lá.
- **Sem desfoque no fundo**, só escurecer.
- **Todo botão é "apertável":** afunda e volta (função `apertar()`).
- **"Baixar"**, nunca "na moita", nos botões e nos textos.
- Uma carta que dá para usar agora **brilha e respira**, na mão (`.mao .carta.ativavel`) e no campo.
- Um Truque ativado vai para **uma casa da sua fileira de Truques** e não para o meio.
- O campo do adversário **não tem caixa** em volta, como o seu lado.
- Na defesa, **a casa deita junto** com a carta.
- A carta que pode entrar por Invocação Especial (o Chamado) **diz isso no próprio texto** (`.c-chamado`, gerado a partir de `chamaNomes`). O Chamado vem **só do par do casal**: Carlos e Virna se chamam, e Pedro e Milena se chamam. Quem chama é quem está nos efeitos `casal` (ou no campo `chama`), e não quem a carta busca. O texto mostra um nome só ("com Virna no seu campo").
- O ícone de **Baixar** é o **verso da carta** em miniatura (`.mini-verso`), e não um desenho de ícone.
- A carta ampliada mantém a sombra depois de subir (`.sobre .z-zoom` com `drop-shadow`). Sem isso, a sombra piscava.
- O baralho padrão tem **40 cartas**. Os temas também terão 40.

## O que falta

1. **Duelo online (lockstep)**. A base já está feita:
   - `EU` é o índice do jogador local e `eu()` devolve esse jogador.
   - `sorte()` é o sorteio com semente (`semente`) e `comSorte(fn)` usa essa semente em `montarBaralho`.
   - O plano é que todos rodem o mesmo motor com a mesma semente e troquem só as decisões, por uma função `decidir(P, tipo, fnLocal)`. Se P é local, roda a tela e transmite a decisão. Se é remoto, espera a decisão dele chegar. As cartas viajam como `uid` e os jogadores como `id`.
   - Pontos de decisão:
     - as ações da fase principal: invocar, chamado, ativarMao, ativarCampo, baixar, atacar, efeito, posicao, encerrar;
     - `perguntarHumano` (resposta);
     - `escolherAlvo` e `escolher`, incluindo a escolha dentro de `usarHab`;
     - `descartarExcesso`;
     - o Palpiteiro em `novaVolta`.
   - `S.silencio` precisa passar a ser por jogador.
   - Transporte: PeerJS, no broker público. O id do anfitrião é `"duelofamilia-" + código`, e o anfitrião repassa as mensagens para todos (estrela).
   - Sala: código de 4 letras. Cada um escolhe o seu assento pelo nome. O anfitrião manda `{semente, regras, assentos}`.
   - Tela inicial: separar "Mesa de teste" (contra robôs) de "Duelo" (online).
   - O Apps Script é lento demais para isso. Não precisa estar na mesma rede.
2. **Fusões (Casamento):** o Cartório e o botão dourado "Casar". Ver `docs/COMBOS-E-FUSOES.md`.
3. **Efeitos novos** para o baralho de 40: Reforço, Vasculhar, Embalo e o limite de Invocações Especiais.
4. **Decks temáticos:** o campo `mundo` e a escolha do baralho na tela inicial. Ver `docs/DECKS-TEMATICOS.md`.
5. **Perguntas sem resposta:**
   - O que o Carlos quis dizer com "cerveja".
   - As artes sem carta. As de saúde precisam do OK da família.
6. **Não verificado:** celular deitado com o tabuleiro em pé (`GIRO = -90`), os sons de ouvido e a tela de campeão deitada.
