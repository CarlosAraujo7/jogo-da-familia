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

- **Só Carlos, Virna, Pedro e Milena aparecem com o nome real.** Decisão do Carlos (18/12/2026): os temas usam **as pessoas que já temos, com o mesmo apelido do jogo** (o Tio Zenê vira o dragão, a Tia Rosely a taverneira…), e as fotos que já estão no acervo. Personagem inventado só quando não houver ninguém que encaixe.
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

## Mundo 1: Reinos de Fantasia (o primeiro a gerar)

**A lore.** Num reino onde tudo é épico, a maior ameaça é o **Dragão do Aluguel**: o Tio Zenê, que guarda uma montanha de ouro e sente dor no peito para gastar uma moeda. Carlos, Virna, Pedro e Milena são o grupo de aventureiros. A família e os amigos são os personagens do reino, cada um na versão heroica do que já é nas cartas.

### O grupo

| Herói | Classe | Por quê (traço que já está nas cartas) | Atributo |
|---|---|---|---|
| **Carlos** | Mago Erudito | o pesquisador, o mestrando | Estudo |
| **Virna** | Clériga do Coração, com a familiar **Amora** | o grande amor, a gata | Amor |
| **Pedro** | Paladino de Ferro e Artífice | o determinado, o engenheiro | Resenha |
| **Milena** | Domadora de Feras, montada numa **lhama de guerra** | as lhamas | Bicho |

### O reino (quem é quem)

| Pessoa (apelido) | No reino | Vem do traço |
|---|---|---|
| **Tio Zenê** | o **Dragão do Aluguel**, o chefe | mão de vaca, casas de aluguel |
| **Tia Rosely** | a Taverneira | "qualquer R$ 100 já ajuda"; rendida pelo Tio Zenê |
| **Tia Bibia** | a Esfinge das Perguntas | as mesmas perguntas de sempre |
| **Dona Lucymar** | a Vigia da Torre | vigia a filha de madrugada |
| **Heitor** | o Cavaleiro Negro | irmão mais velho, de preto e de muque |
| **Paulo Solares** | o Sábio da Torre | responde na hora, some na hora da carta |
| **Good End** | o Grão-Mestre da Guilda | o orientador que bancou a viagem |
| **Caíque** | o Bardo do Coração Partido | levou a namorada no rodízio |
| **Kauã e Ian** | os Recrutas da Guilda | os amigos do Carlos |
| **Gata Mãe e Amora** | Guardiã do Portão e Gata Arcana | as gatas |

### Lista do baralho (40 cartas: 23 Personagens, 10 Truques, 7 Indiretas)

Feita quase toda com efeitos que o motor já tem (nome técnico entre parênteses), para jogar logo. **(novo)** precisa ser programado.

Personagens (23):

| Carta | Nív | ATQ/DEF | Attr | Efeito | Cópias |
|---|---|---|---|---|---|
| **Carlos, Mago Erudito** | 4 | 1600/1400 | Estudo | Ao entrar: compre 1 carta (comprar). | 2 |
| **Carlos, Arquimago da Biblioteca** | 7 | 2700/2300 | Estudo | Ao entrar: 1 Personagem de adversário perde 800 de ATQ (enfraquecer). Com a Virna no campo, +500 (casal). | 1 |
| **Virna, Clériga do Coração** | 4 | 1200/1800 | Amor | Ao entrar: recupere 800 (curar). | 2 |
| **Virna e Amora, a Familiar** | 6 | 2200/2000 | Bicho | +300 de ATQ por outro Bicho (porAliado). Com o Carlos no campo, +500 (casal). | 1 |
| **Pedro, Paladino de Ferro** | 4 | 1800/1500 | Resenha | 1 vez por turno: +600 neste turno, depois cansa (turbo). | 2 |
| **Pedro, Artífice Engenheiro** | 6 | 2400/1900 | Estudo | Ao entrar: busque a Espada Longa de Família (buscar). Com a Milena no campo, +500 (casal). | 1 |
| **Milena, Domadora de Feras** | 4 | 1700/1300 | Bicho | Ao entrar: busque a Lhama de Guerra (buscar). | 2 |
| **Milena na Lhama de Guerra** | 7 | 2800/2100 | Bicho | Ao entrar: os Personagens dos adversários perdem 400 (enfraquecerTodos). Com o Pedro no campo, +500 (casal). | 1 |
| **Lhama de Guerra** | 3 | 1300/1100 | Bicho | Com a Milena no campo, +400 (casal). | 1 |
| **Amora, Gata Arcana** | 3 | 1000/1200 | Bicho | Entra pelo Chamado da Virna. Ao entrar: 1 Personagem de adversário perde 500 (enfraquecer). | 1 |
| **Gata Mãe, Guardiã do Portão** | 4 | 900/2100 | Bicho | Sete vidas: do Cemitério volta para a mão (voltarMao). | 1 |
| **Tio Zenê, o Dragão do Aluguel** | 8 | 3200/2800 | Família | Entra pelo Chamado da Tia Rosely, sem sacrifício. Mão de Vaca: +100 de ATQ por carta na sua mão (maoCheia). Ao entrar: cada adversário perde 500 (danoTodos). | 1 |
| **Tia Rosely, a Taverneira** | 3 | 800/1600 | Família | Ao entrar: "qualquer R$ 100 já ajuda" (cem). Com o Tio Zenê no campo, +600 (casal). | 1 |
| **Tia Bibia, a Esfinge das Perguntas** | 3 | 1000/1500 | Família | No começo do seu turno: cada adversário perde 100 (danoTodos). | 1 |
| **Dona Lucymar, a Vigia da Torre** | 4 | 1000/2000 | Família | Os Personagens com "Virna" no nome ganham 700 de DEF e 200 de ATQ (aura). | 1 |
| **Heitor, o Cavaleiro Negro** | 5 | 2100/1600 | Família | +400 de ATQ por cada Carlos no campo (porAliado). | 1 |
| **Paulo Solares, o Sábio da Torre** | 4 | 1500/1500 | Estudo | Ao entrar: compre 2. Ao sair: descarte 2 aleatórias. | 1 |
| **Good End, o Grão-Mestre da Guilda** | 6 | 2200/2200 | Estudo | Os seus outros Personagens Estudo ganham 500 de ATQ (aura). | 1 |
| **Caíque, o Bardo do Coração Partido** | 3 | 1100/800 | Amor | Se for o único Personagem no seu campo, +800 (sozinho). | 1 |

Truques (10):

| Carta | Tipo | Efeito | Cópias |
|---|---|---|---|
| **Bola de Fogo Acadêmica** | Truque | 1 Personagem de adversário perde 700 de ATQ (enfraquecer). | 2 |
| **Poção de Vida** | Rápido | Recupere 1000 (curar). | 2 |
| **Pergaminho Antigo** | Truque | Compre 2 cartas (comprar). | 1 |
| **Sino da Guilda** | Truque | Invoque do baralho um Personagem de nível 4 ou menos (invocarDoBaralho). | 1 |
| **Espada Longa de Família** | Equipamento | +500 de ATQ; num Pedro, +1000 (equipar). | 1 |
| **Taverna da Tia Rosely** | Lugar | Em todo turno seu, recupere 250 (lugar com curar). | 1 |
| **Masmorra da Senha do Wi-Fi** | Lugar | A cada 3 turnos seus, compre 2 (lugar com comprar). | 1 |
| **Rolar o d20** | Truque | Role o dado: 1 a 9, compre 1; 10 a 19, compre 2; 20, compre 3 **(novo)**. | 1 |

Indiretas (7):

| Carta | Quando | Efeito | Cópias |
|---|---|---|---|
| **Escudo Arcano** | atacarem você | Anule o ataque (anularAtaque). | 2 |
| **Baú Falso** | atacarem você | Destrua o atacante (destruirAtacante). | 1 |
| **Contramágica** | ativarem algo | Anule a ativação (anularAtivacao). | 1 |
| **Emboscada do Cavaleiro Negro** | invocarem um forte | Destrua o invocado (destruirInvocado). | 1 |
| **A Conta do Dragão** | atacarem você | O atacante perde 800 de ATQ (enfraquecerAtacante). | 1 |
| **Reforços da Guilda** | atacarem você | Anule o ataque, e um Personagem de nível 4 ou menos vem do baralho para o seu campo (anularAtaque + invocarDoBaralho). | 1 |

### Cartas extras (13, para fechar 50 imagens)

Entram na coleção com 1 cópia cada. A coleção da Fantasia tem **53 cartas**; o baralho da partida sai dela, sorteado no tamanho das regras.

| Carta | Tipo | Efeito |
|---|---|---|
| **Pedro, o Guarda que Não Acorda** | Personagem 3 · 300/2300 · Resenha | Normal: um muro que dorme. |
| **Carlos e a Rede Levitante** | Personagem 3 · 600/2000 · Estudo | No começo do seu turno, recupere 300 (soneca). |
| **Carlotinho, o Golem de Pelúcia** | Personagem 4 · 1200/2000 · Bicho | Ao sair, compre 1. |
| **Plácido, o Menestrel do Rock** | Personagem 4 · 1600/1000 · Resenha | Os outros Resenha ganham 300 de ATQ (aura). |
| **Venâncio, o Ilusionista do Cristal Verde** | Personagem 4 · 1500/1300 · Estudo | Ao entrar, 1 Personagem de adversário perde 600. |
| **Tia Rejane, a Mãe Orgulhosa do Reino** | Personagem 3 · 800/1600 · Família | As cartas da Milena ganham 500 de ATQ e 300 de DEF (aura). |
| **A Senha do Wi-Fi Lendária** | Truque | Busque o Tio Zenê e compre 1. |
| **A Marmita do Aventureiro** | Truque | Traga para a mão o Personagem mais forte do Cemitério (resgatar). |
| **Grande Amor, Vem Aqui!** | Truque | Chame da mão ou do baralho um Carlos ou uma Virna (até nível 7) e recupere 500. |
| **Banho de Emergência na Gata** | Truque | Destrua 1 Personagem de nível 4 ou menos de um adversário. |
| **A Pizza Encantada da Guilda** | Truque Rápido | 1 Personagem seu ganha 700 de ATQ. |
| **A Carruagem Estressada** | Indireta (atacarem você) | Destrua o atacante e quem atacou perde 300. |
| **A Pergunta da Esfinge** | Indireta (invocarem) | O invocado volta para a mão do dono. |

**Artes:** 4 fichas de figurino + 46 cartas diferentes = **50 imagens**, em `acervo/artes/fantasia/`. Os prompts estão em `acervo/PROMPTS-FANTASIA.txt` (fora do Git, porque dizem qual foto anexar), já na ordem de gerar: primeiro as fichas, depois as cartas que mais aparecem.

**Para jogar: feito (v70).** As cartas estão em `jogo/cartas.js` com `mundo: 'fantasia'` (códigos `fant…`), a coleção em `window.DECKS.fantasia` e o sorteio em `baralhoDoMundo()`. Na tela inicial: "Seu baralho" e "Baralho dos robôs" (Família, Fantasia ou Surpresa).

---

## Outros mundos (esboço)

Para cada um: a lore em uma frase, o que cada um faz (sugestão, para a família escolher) e a mecânica que dá a cara do mundo.

### Mundo 2: Turnê da Família (música), em produção (18/12/2026)
- **Lore:** a família é uma banda em turnê, e o maior inimigo é o som do vizinho.
- **Papéis (sugestão minha, a família pode trocar):** Carlos tecladista e maestro (camisa azul-marinho, colete preto, óculos), Virna vocalista (vestido rosa-queimado, jaqueta branca), Pedro baterista (regata preta, munhequeiras vermelhas, **sem óculos**), Milena guitarrista (jaqueta de couro verde, guitarra vermelha). Gosto musical é pessoal: se alguém quiser outro instrumento, refaço a ficha e as cartas dele.
- **Mecânica, Setlist (programada):** cada Truque que você ativa no turno conta na Setlist. Os Truques com **crescendo** (Microfonia!, Passagem de Som, O Lanche do Camarim) ganham +200 por Truque que você já ativou no mesmo turno. **A Setlist Rabiscada** compra 2 e abre a sequência.
- **Lugares:** **O Palco Principal** dá +300 de ATQ a todos os seus Personagens em todo turno seu; **Ensaio na Garagem** compra 1 carta a cada 2 turnos.
- **Baralho:** 36 cartas diferentes, 52 cópias (o jogo sorteia 40): a banda (4 básicas, 4 fortes com "casal" entre Carlos/Virna e Pedro/Milena), a turnê (Plácido, Tio Zenê, Tia Rosely, Tia Bibia, Dona Lucymar, Heitor, Paulo, Good End, Caíque, Venâncio, Tia Rejane, os Roadies Kauã e Ian), os mascotes (Amora, Gata Mãe, Carlotinho), o inimigo inventado (O Vizinho da Caixa de Som), 8 Truques e 4 Indiretas ("Toca Raul!", O Cabo Solto, Acabou a Luz, O Síndico Reclamou).
- **Onde está:** as cartas já estão em `jogo/cartas.js` (`mundo: 'musica'`). O mundo **só aparece para escolher quando todas as artes estiverem no jogo** (`mundoPronto`), então dá para ir publicando aos poucos. Prompts em `acervo/PROMPTS-MUSICA.txt`; artes em `acervo/artes/musica/`.

### Mundo 3: Nave Família (espaço), em produção (18/12/2026)
- **Lore:** uma nave em que ninguém concorda com o ar-condicionado (o inimigo é O Alien do Ar-Condicionado).
- **Papéis (sugestão, a família pode trocar):** Carlos cientista de bordo (macacão azul-marinho e jaleco branco), Virna capitã (uniforme vinho com faixa dourada e capa branca), Pedro engenheiro de máquinas (macacão laranja, regata cinza, chave inglesa, **sem óculos**), Milena piloto (jaqueta verde com gola de pelo e lhama de pelúcia no cinto). A Milena ficou piloto, e não oficial médica, para não depender da carta de jaleco.
- **Mecânica, Combustível (programada):** cada jogador tem até 9 de Combustível. **A Ponte de Comando** junta 1 por turno; Pedro, o Engenheiro, junta 1 ao entrar; Venâncio, o Guardião do Cristal, junta 1 por turno. Gastam: **Milena e o Salto no Hiperespaço** (300 de dano por marcador, em cada adversário), **Botão de Autodestruição (de Brincadeira)** (400 por marcador) e **Carlos e a Teoria do Buraco Negro** (gasta 2 e destrói o Personagem mais forte dos adversários). **Pedro e o Reator no Braço** ganha 300 de ATQ por marcador.
- **Baralho:** 36 cartas diferentes, 52 cópias, na mesma estrutura da Música (a tripulação, a frota e a base com os mesmos parentes, os mascotes, o inimigo, 8 Truques e 4 Indiretas: A Briga do Ar-Condicionado, Chuva de Meteoros, A Câmara de Descompressão e "Base, Temos um Problema").
- **Onde está:** as cartas já estão em `jogo/cartas.js` (`mundo: 'espaco'`), escondidas até as 40 artes estarem no jogo. Prompts em `acervo/PROMPTS-ESPACO.txt`; artes em `acervo/artes/espaco/`; progresso em `acervo/CLAUDE.md`.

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

> **Feitos na v171 (26/12/2026):** a Vila Ninja (`ninja`, Vila Oculta do Cafezinho) e as Heroínas (`heroi`, Meninas Superestressadas), em `jogo/cartas-temas.js`, só na mesa de 3 e 4 do computador.

## Ordem de trabalho sugerida

1. A família escolhe as classes da Fantasia (ou troca o mundo inicial) e a ordem dos outros mundos.
2. Gerar as 4 fichas de figurino da Fantasia com as fotos neutras.
3. ~~Gerar as artes~~: **feito (18/12/2026)**. As 50 (4 fichas e 46 cartas) estão em `acervo/artes/fantasia/`; as outras artes ficam em `acervo/artes/geral/`.
4. ~~Programar o campo `mundo`, a lista pronta e a escolha de baralho~~: **feito (v70)**.
5. ~~Mecânicas novas (d20, Masmorra, Reforços)~~: feito (v70). O "Grupo" ainda é só lore.
6. Testar Fantasia contra Família na mesa de teste e equilibrar os números.
7. ~~Segundo mundo (Música)~~: **feito (v75)**.
8. Terceiro mundo (Espaço): cartas e Combustível programados (v76); faltam artes (ver `acervo/CLAUDE.md`).
