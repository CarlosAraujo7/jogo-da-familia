# Decks temáticos: a família em outros mundos

> Ideia do Carlos (18/12/2026). Rascunho para conversar com a família antes de virar carta.

## A ideia

Hoje o baralho é a família como ela é: histórias reais, fotos reais, piadas internas.
Os **decks temáticos** são outra coisa: Carlos, Virna, Pedro e Milena **vestidos de outro mundo**.
É o mesmo jogo, com o mesmo motor e as mesmas regras, mas com uma lore inventada: fantasia, música, espaço…

Por que vale a pena:

- **Já dá para fazer as artes.** Temos fotos neutras de cada um sozinho. Com elas, o Gemini pode desenhar a mesma pessoa de mago, de roqueira, de astronauta, sempre com o rosto certo.
- **Não depende de história.** As histórias da Coletânea continuam no baralho da Família. O tema fantasia não precisa que ninguém lembre de nada: é só imaginar.
- **Dá para jogar mundo contra mundo.** O Carlos de Fantasia contra a Virna da Música, por exemplo.

### Sem montar baralho

Montar deck carta por carta (como no Yu-Gi-Oh! de verdade) não combina com o jeito da família jogar.
Cada tema já vem **pronto**: um baralho fechado e equilibrado, o que no Yu-Gi-Oh! se chama *Structure Deck*.
Na tela inicial, cada jogador só escolhe **qual mundo quer jogar**:

```
Seu baralho:  [ Família (sorteado) ]  [ Reinos de Fantasia ]  [ Turnê ]  [ Espaço ]  [ Surpresa ]
```

"Família" é o de hoje, sorteado das cartas reais. "Surpresa" sorteia um mundo.

---

## Regras de nome e de tom (iguais às do jogo)

- **Só Carlos, Virna, Pedro e Milena aparecem com o nome real.** Nos temas, os outros personagens são **inventados** (o Taverneiro, o Dragão do Aluguel…), não parentes com apelido. Assim nenhum tema precisa da tabela de apelidos.
- Os pets podem entrar com o nome do jogo: Amora e a Gata Mãe.
- O tom é o mesmo da LORE: **épico sobre coisas pequenas**. O dragão não guarda ouro, guarda a senha do Wi-Fi.
- Antes de usar um traço de alguém (profissão, mania), confirmar com a pessoa. Nada de saúde, vícios ou briga.

---

## Como encaixa no jogo

O que muda no código é pouco:

1. **Campo novo nas cartas: `mundo`**. As cartas de hoje ficam com `mundo: 'familia'`. As novas recebem `mundo: 'fantasia'`, `'musica'` etc.
2. **Cada mundo tem uma lista pronta de 40 cartas** (o mesmo tamanho do baralho padrão do jogo, que passou para 40), com as cópias já decididas, em vez do sorteio de hoje.
   Com 40 cartas o jogo compra bastante, então cada mundo traz **mais efeitos de comprar e de Invocação Especial** (ver `docs/COMBOS-E-FUSOES.md`).
3. **Os atributos continuam os 5** (Resenha, Amor, Família, Estudo, Bicho). Assim as cartas de um tema combinam entre si e os efeitos de hoje ("todos os Personagens Estudo ganham 300") funcionam sem mudar nada.
4. **As artes** ficam em `jogo/artes/` como as outras (o nome do arquivo vai no campo `foto`).
5. **Efeitos:** a maioria dos efeitos abaixo já existe no motor (o nome técnico vai entre parênteses). Os que dizem **(novo)** precisam ser programados.

---

## Como fazer as artes

1. **Uma ficha por pessoa e por mundo.** Antes das cartas, gerar uma imagem "de referência" de cada um no traje daquele mundo (corpo inteiro, fundo neutro). Depois, toda carta usa a foto neutra **e** essa ficha, para o figurino não mudar de uma carta para outra.
2. **Um estilo base por mundo**, colado no começo de todo prompt daquele mundo (como o estilo base de `acervo/PROMPTS-ARTE.txt`).
3. **O mesmo enquadramento das outras cartas:** a pessoa entre o nome e a caixa de texto (ver a tabela FOCO no jogo).
4. **Os prompts ficam em `acervo/`** (fora do Git), como hoje, porque usam as fotos.

Modelo de prompt (fantasia):

```
[ESTILO BASE FANTASIA] Ilustração de carta, anime épico de fantasia medieval, pintura digital,
luz dramática, cores ricas mas sem neon. Use o rosto da pessoa da foto anexada, sem mudar
traços, idade ou tipo de corpo. Figurino da ficha anexada.
CENA: {o que acontece na carta}. Enquadramento vertical, a pessoa do peito para cima no terço
de cima da imagem, espaço livre embaixo.
```

---

## Mundo 1: Reinos de Fantasia (o mais detalhado, para começar)

**A lore.** Num reino onde tudo é épico, a maior ameaça não é o dragão. É a **Conta**: uma maldição antiga que divide a despesa da taverna sempre errado. Quatro aventureiros formam o grupo que vai acabar com ela. Cada um é a versão heroica do que já é.

### O grupo (sugestões de classe, para a família escolher)

| Herói | Classe sugerida | Por quê (traço que já está nas cartas) | Atributo |
|---|---|---|---|
| **Carlos** | Mago Erudito | o pesquisador, o mestrando | Estudo |
| **Virna** | Clériga do Coração, com a familiar **Amora** | o grande amor, a gata | Amor |
| **Pedro** | Paladino de Ferro (ou Artífice, a versão engenheiro) | o determinado, o engenheiro | Resenha |
| **Milena** | Domadora de Feras, montada numa **lhama de guerra** | as lhamas | Bicho |

### Mecânicas do mundo

- **Grupo de aventureiros (novo):** se no seu campo houver Personagens de **classes diferentes**, todos ganham +200 de ATQ por classe a mais. Isso premia montar o grupo inteiro.
- **Rolar o d20 (novo):** algumas cartas rolam o dado (a mesma animação do "Quem começa?"). Com 15 ou mais, o efeito vem dobrado; com 1, dá errado de um jeito engraçado.
- **Masmorra (Lugar com progresso):** a cada turno seu ela sobe um andar (o contador que os Lugares já têm). No 3º andar você compra 2 cartas; no 5º, invoca o chefe do mundo.

### Lista do baralho (40 cartas)

Personagens (22):

| Carta | Nív | ATQ/DEF | Efeito | Cópias |
|---|---|---|---|---|
| **Carlos, Mago Erudito** | 4 | 1600/1400 | Ao entrar: compre 1 carta (comprar). | 2 |
| **Carlos, Arquimago da Biblioteca** | 7 | 2700/2300 | Ao entrar: um Personagem de um adversário perde 800 de ATQ (enfraquecer). Com a Virna no campo, +500 (casal). | 1 |
| **Virna, Clériga do Coração** | 4 | 1200/1800 | Ao entrar: recupere 800 de Paciência (curar). | 2 |
| **Virna e Amora, a Familiar** | 6 | 2200/2000 | Sempre: +300 de ATQ por Bicho no seu campo (porAliado). | 1 |
| **Pedro, Paladino de Ferro** | 4 | 1800/1500 | 1 vez por turno: +600 de ATQ neste turno, depois cansa (turbo, igual ao Pedro, o Determinado). | 2 |
| **Pedro, Artífice Engenheiro** | 6 | 2400/1900 | Ao entrar: traga um Truque de Equipamento do baralho para a mão (buscar). | 1 |
| **Milena, Domadora de Feras** | 4 | 1700/1300 | Ao entrar: um Bicho do baralho vem para a mão (buscar). | 2 |
| **Milena na Lhama de Guerra** | 7 | 2800/2100 | Com o Pedro no campo, +500 (casal). Ao entrar: os Personagens dos adversários perdem 400 de ATQ (enfraquecerTodos). | 1 |
| **Lhama de Guerra** | 3 | 1300/1100 | Bicho. Com a Milena no campo, +400. | 2 |
| **O Taverneiro** | 2 | 600/1500 | Ao sair: compre 1 carta. | 1 |
| **Goblin da Conta Errada** | 3 | 1400/600 | Ao entrar: um adversário descarta 1 carta aleatória (descartar). | 1 |
| **Bardo Viajante** | 3 | 1100/1000 | Ao entrar: compre 1 carta (comprar). | 2 |
| **Recruta da Guilda** | 2 | 800/800 | Ao ser destruído: invoque do baralho um Personagem de nível 4 ou menos (invocarDoBaralho). | 2 |
| **Amora, Gata Arcana** | 3 | 1000/1200 | Bicho. Com a Virna no campo, entra por Invocação Especial (Chamado). | 1 |
| **Gata Mãe, Guardiã do Portão** | 4 | 900/2100 | Bicho. Enquanto estiver em defesa, os seus outros Personagens não podem ser atacados **(novo)**. | 1 |

Truques (11):

| Carta | Tipo | Efeito | Cópias |
|---|---|---|---|
| **Bola de Fogo Acadêmica** | Truque | Um Personagem de um adversário perde 700 de ATQ (enfraquecer). | 2 |
| **Poção de Vida** | Rápido | Recupere 1000 de Paciência (curar). | 2 |
| **Rolar o d20** | Truque | Role o dado: 1 a 9, compre 1 carta; 10 a 19, compre 2; 20, compre 3 **(novo)**. | 1 |
| **Espada Longa de Família** | Equipamento | +500 de ATQ; num Paladino, +1000 (equipar). | 1 |
| **Masmorra da Senha do Wi-Fi** | Lugar | Masmorra (ver acima). | 1 |
| **Taverna do Fim da Noite** | Lugar | Em todo turno seu, recupere 250 (lugar com curar). | 1 |
| **Chamado da Guilda** | Truque | Invoque do baralho um Personagem de nível 4 ou menos (invocarDoBaralho). | 1 |
| **Pergaminho Antigo** | Truque | Compre 2 cartas (comprar). | 1 |
| **Ressurreição no Templo** | Truque | Traga do seu Cemitério para o campo o Personagem mais forte **(novo: hoje o resgatar leva para a mão)**. | 1 |

Indiretas (7):

| Carta | Quando | Efeito | Cópias |
|---|---|---|---|
| **Escudo Arcano** | atacarem você | Anule o ataque (anularAtaque). | 2 |
| **Armadilha do Baú Falso** | atacarem você | Destrua o atacante (destruirAtacante). | 1 |
| **Contramágica** | ativarem algo | Anule a ativação (anularAtivacao). | 1 |
| **Emboscada na Estrada** | invocarem um forte | Destrua o invocado (destruirInvocado). | 1 |
| **Dividir a Conta Errado** | atacarem você | O atacante perde 800 de ATQ (enfraquecerAtacante). | 1 |
| **Reforços!** | atacarem você | Invoque da mão um Personagem de nível 4 ou menos, em defesa, e ele vira o alvo do ataque **(novo)**. | 1 |

Chefe do mundo: **O Dragão do Aluguel** (nível 8, 3200/2800). Fica fora das 40 cartas e só entra pela Masmorra. Ao entrar, cada adversário perde 500 de Paciência (danoTodos).

---

## Outros mundos (esboço)

Para cada um: a lore em uma frase, o que cada um faz (sugestão, para a família escolher) e a mecânica que dá a cara do mundo.

### Mundo 2: Turnê da Família (música)
- **Lore:** a família é uma banda em turnê, e o maior inimigo é o som do vizinho.
- **Papéis:** cada um escolhe o seu instrumento e estilo. Perguntar a cada um, porque gosto musical é pessoal.
- **Mecânica, Setlist (novo):** cada Truque ativado no mesmo turno aumenta o efeito do próximo (+100, +200, +300…), como uma música que vai crescendo. O Lugar **Palco** dá +300 de ATQ a quem estiver em ataque.
- **Inimigos inventados:** o Vizinho da Caixa de Som, o Técnico de Som Atrasado, a Plateia que Pede "Toca Raul".

### Mundo 3: Nave Família (espaço)
- **Lore:** uma nave em que ninguém concorda com o ar-condicionado.
- **Papéis sugeridos:** Carlos cientista de bordo, Pedro engenheiro de máquinas, Virna capitã, Milena oficial médica (se ela topar, pela carta de jaleco).
- **Mecânica, Combustível (novo):** o Lugar **Ponte de Comando** junta 1 marcador por turno. Algumas cartas gastam marcadores para efeitos fortes.

### Mundo 4: Faroeste do Interior
- **Lore:** duelos ao meio-dia por causa da última fatia de bolo.
- **Mecânica, Duelo ao meio-dia (novo):** uma Indireta que, quando atacam você, faz os dois Personagens compararem o ATQ rolando o dado junto.

### Mundo 5: Sessão da Tarde de Terror
- **Lore:** filme de terror em que o monstro só aparece quando alguém diz "vou ali rapidinho".
- **Mecânica, Assombração:** os Personagens que vão para o Cemitério voltam como Fantasmas fracos no fim do turno (resgatar, só que direto para o campo).

---

### Mais ideias de mundo (40 cartas cada)

- **Vila Ninja:** a família num anime de ninjas. Vale a vibe (clãs, técnicas com selos de mão, o grupo de quatro com um mestre), mas **sem nada do Naruto em si**: nada de nomes, vilas, bandanas, símbolos ou personagens dele. Os clãs, as técnicas e os vilões são nossos. Mecânica: **Selos de mão (novo)**, em que cada Truque ninja pede de 1 a 3 cartas descartadas como "selos", e quanto mais selos, mais forte.
- **Liga de Heróis do Bairro:** super-heróis com poderes de coisas pequenas (a Visão de Raio-X para Achar o Controle). Mecânica: **Identidade secreta**, com Personagens que entram virados e ficam muito mais fortes quando viram.
- **Piratas do Açude:** navio, tesouro e a disputa pelo melhor lugar na rede. Mecânica: **Saque**, em que destruir um Personagem rouba uma carta aleatória da mão do dono.
- **Cozinha de Domingo:** competição de culinária. Mecânica: **Receita**, em que juntar 3 ingredientes (Truques) no campo libera um prato (um Personagem forte).
- **Copa da Família:** futebol de várzea. Mecânica: **Escalação**, com bônus para cada posição diferente no campo (goleiro, zagueiro, atacante…).
- **Cyberpunk Fortaleza:** um futuro de neon (só na lore: na arte, cores sóbrias, como pede o visual do jogo). Mecânica: **Hackear**, que vira uma carta do adversário por um turno.

## Ordem de trabalho sugerida

1. A família escolhe as classes da Fantasia (ou troca o mundo inicial) e a ordem dos outros mundos.
2. Gerar as 4 fichas de figurino da Fantasia com as fotos neutras.
3. Gerar as artes: são 31 diferentes (30 cartas do baralho, já descontando as cópias, mais o Dragão).
4. Programar o campo `mundo`, a lista pronta e a escolha de baralho na tela inicial.
5. Programar as mecânicas novas da Fantasia (Grupo, d20, Masmorra).
6. Testar Fantasia contra Família na mesa de teste e equilibrar os números.
7. Só então começar o segundo mundo.
