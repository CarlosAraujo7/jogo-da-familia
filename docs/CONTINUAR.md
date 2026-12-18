# Para continuar (passagem de bastão, 18/12/2026)

Leia antes: `CLAUDE.md`, `docs/REGRAS.md`, `docs/COMBOS-E-FUSOES.md`, `docs/DECKS-TEMATICOS.md`.
Mesa no ar: versão `?v=63` em `jogo/index.html`. Para testar localmente, sirva a pasta do repositório (ex.: `python -m http.server 8767`) e abra `http://localhost:8767/jogo/`. Em localhost, `window.__duelo()` devolve o estado `S`.

## Prompt para o próximo agente

> Continue o Duelo em Família (pasta `jogo/`, JavaScript puro). Responda em português.
> Leia `CLAUDE.md` e `docs/CONTINUAR.md`. A cada mudança no jogo, aumente o `?v=N` em `jogo/index.html`, rode `node --check jogo/jogo.js` e teste no navegador em pé (375x812) e deitado, com 1 e com 3 adversários. Depois faça commit e push na main.
> O duelo online já existe (seção "Duelo online" abaixo). Próximo passo: as **fusões (Casamento)** de `docs/COMBOS-E-FUSOES.md`.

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
- **Defesa:** a carta **deita** e fica **do mesmo tamanho** que em pé (a casa dela alarga 40% e a fileira encolhe um pouco para caber; conta em `tamanhos()`). Nada de escudo ou ícone em cima. A troca de posição tem um giro com quique.
- **Atacar, Passar a vez, Jogadas** (no centro) e **Atacar / Pôr em defesa** (na carta ampliada) são **só ícone e nome, sem fundo e sem vermelho** (`.bt-turno`), como no Master Duel.
- A invocação normal também acende ao pousar (`seloFx`).
- Ao ampliar uma carta, o fundo escurece inteiro logo no começo (220 ms).

## O que falta

1. **Duelo online: feito (v60–63).** Como funciona:
   - Tela inicial: "Contra robôs" ou "Online". Online: **Criar sala** (código de 4 letras) ou **Entrar** com o código; o link `jogo/#sala-ABCD` (botão Convidar) entra direto. Cada um toca no seu nome; quem criou escolhe quantos robôs ocupam os lugares livres e começa. Vale a regra de quem criou (`REGRAS`), sem gravar no celular dos outros.
   - Lockstep: todos rodam o mesmo motor com a mesma `semente`. Toda decisão de pessoa passa por `decidir(P, tipo, fnLocal, fnRobo)`, numerada por `S.nDec`: a sua roda a tela e manda; a dos outros espera chegar. Tipos: `cmd` (ações da vez, executadas por `rodar(P, cmd)`: invocar, ativarMao, ativarCampo, baixar, atacar, efeito, posicao, encerrar), `resposta`, `alvo`, `descarte`, `palpite`. Cartas viajam como `uid`, jogadores como `id` (`ser`/`des`). O robô também joga por comandos (`jogar`).
   - Cada decisão leva uma `assinatura()` do jogo; se não bater, conta em `REDE.dessinc` e avisa no registro.
   - Transporte: PeerJS 1.5.4 (unpkg) no broker público; anfitrião `duelofamilia-CÓDIGO` repassa tudo (estrela). Quem sai no meio passa a vez dali em diante (mensagem `saiu`, igual em todos). Se o anfitrião cai, o duelo para. Revanche: botão do anfitrião no placar.
   - Teste em localhost: `?robo` faz o seu lado jogar sozinho (e mandar as decisões). `window.__rede` mostra o estado da rede. Testado: 2 celulares (iframes) + 1 robô até o fim, sem desencontro; revanche; uma pessoa saindo no meio.
   - **Falta:** reconectar quem caiu (hoje vira "só passa a vez"); trocar o anfitrião se ele cair; testar em 2 celulares de verdade em redes diferentes (alguns 4G precisam de servidor TURN, que o PeerJS público não dá).
2. **Fusões (Casamento):** o Cartório e o botão dourado "Casar". Ver `docs/COMBOS-E-FUSOES.md`.
3. **Efeitos novos** para o baralho de 40: Reforço, Vasculhar, Embalo e o limite de Invocações Especiais.
4. **Decks temáticos:** o campo `mundo` e a escolha do baralho na tela inicial. Ver `docs/DECKS-TEMATICOS.md`.
5. **Perguntas sem resposta:**
   - O que o Carlos quis dizer com "cerveja".
   - As artes sem carta. As de saúde precisam do OK da família.
6. **Não verificado:** celular deitado com o tabuleiro em pé (`GIRO = -90`), os sons de ouvido e a tela de campeão deitada.
