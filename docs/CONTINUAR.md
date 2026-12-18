# Para continuar (passagem de bastão, 18/12/2026)

Leia antes: `CLAUDE.md`, `docs/REGRAS.md`, `docs/COMBOS-E-FUSOES.md`, `docs/DECKS-TEMATICOS.md`.
Mesa no ar: versão `?v=73` em `jogo/index.html`. Para testar localmente, sirva a pasta do repositório (ex.: `python -m http.server 8767`) e abra `http://localhost:8767/jogo/`. Em localhost, `window.__duelo()` devolve o estado `S` e `window.__render()` redesenha a mesa (útil para montar uma situação de teste).

## Prompt para o próximo agente

> Continue o Duelo em Família (pasta `jogo/`, JavaScript puro). Responda em português.
> Leia `CLAUDE.md` e `docs/CONTINUAR.md`. A cada mudança no jogo, aumente o `?v=N` em `jogo/index.html`, rode `node --check jogo/jogo.js` e teste no navegador em pé (375x812) e deitado, com 1 e com 3 adversários. Depois faça commit e push na main.
> O duelo online, as fusões, o deck Fantasia e as cartas do deck Música já existem. Próximo passo: terminar as artes da Música e ligar o mundo (item 4 de "O que falta"), depois o equilíbrio com 3 e 4 jogadores (item 7).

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
   - As artes novas das fusões estão prontas (v69). Falta o Truque "Casamento no Cartório" (casar com um noivo da mão). O Quarteto ainda não apareceu num teste normal: confirme num duelo.
3. **Efeitos novos** para o baralho de 40: Reforço, Vasculhar, Embalo e o limite de Invocações Especiais.
4. **Decks temáticos: Fantasia feito (v70).** Cartas com `mundo` ficam fora do sorteio da Família; cada mundo tem a coleção em `window.DECKS` e `baralhoDoMundo()` sorteia o baralho dela. Escolha na tela inicial ("Seu baralho" e "Baralho dos robôs"; no online, quem cria a sala escolhe). A galeria tem filtros "Mundo Família", "Mundo Fantasia" e "Fusões". Falta equilibrar Fantasia contra Família.
   - **Mundo Música (Turnê da Família), v73:** as 36 cartas estão em `cartas.js` (`mundo: 'musica'`, 52 cópias), com a mecânica **Setlist** (Truques com `crescendo` ganham força a cada Truque que você já ativou no turno) e o efeito `buffTodos` (Palco). O mundo **só aparece para escolher quando todas as artes dele estão no jogo** (`window.mundoPronto`). Artes: `acervo/artes/musica/` (detalhes em `docs/DECKS-TEMATICOS.md`). Quando faltar só rodar, rode `python -I ferramentas/artes_jogo.py` e o mundo aparece sozinho. Num teste de Música contra Música (com o mundo forçado), o Pedro e a Milena da banda casaram em **Pedro e Milena de Gala** cedo: as fusões valem para todos os mundos, de propósito.
5. **Perguntas sem resposta:**
   - O que o Carlos quis dizer com "cerveja".
   - As artes sem carta. As de saúde precisam do OK da família.
7. **Partidas completas com robôs (18/12/2026, `?robo`, ritmo rápido):**
   - **4 jogadores:** 34 turnos, cerca de 17 min (no ritmo normal, com gente, passaria de 25 min). A Milena saiu **na 2ª rodada**: ficou sem Personagens e todos atacaram direto nela. **3 jogadores:** 8 rodadas, 12 min; o Carlos saiu na 3ª rodada pelo mesmo motivo. Nenhum erro de JavaScript.
   - **Feito (v73):** com 3 ou mais, o robô espalha os ataques (prefere o líder e evita quem já apanhou na rodada, a não ser que dê para acabar com ele): `alvoDeAtaqueBot`. O placar final agora ordena por Paciência quem ficou até o fim.
   - **Para decidir com o Carlos:** com 4, a partida é longa. Opções: começar com 6000 de Paciência quando há 4 jogadores, ou proteger quem está sem Personagens no campo por uma rodada.
   - Quando a pessoa perde num duelo de 3 ou 4, o jogo acaba para ela; dá para pensar em "continuar assistindo".
6. **Não verificado:** celular deitado com o tabuleiro em pé (`GIRO = -90`), os sons de ouvido e a tela de campeão deitada.
