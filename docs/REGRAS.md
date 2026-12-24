# Regras do jogo — Duelo em Família *(nome provisório)*

Um jogo de cartas no estilo Yu-Gi-Oh!, feito para celular, em que as cartas são a nossa família e as nossas histórias, contadas do jeito mais exagerado possível.

As regras seguem a lógica do Yu-Gi-Oh! (invocar, baixar carta virada, revelar, batalhar, encadear respostas) no **formato rápido**, o mesmo do Duel Links: menos zonas, menos vida, partidas curtas. Isso cabe na tela do celular e faz uma partida de 4 pessoas durar uns 20 a 30 minutos, não 2 horas.

> **Versão 0.1, para testar.** Os números (vida, tamanho do baralho, limites) são o ponto de partida. A ideia é jogar, ver o que fica chato ou forte demais, e ajustar aqui.

---

## 1. Dicionário rápido

O jogo troca alguns nomes do Yu-Gi-Oh! por nomes da família. Quem conhece Yu-Gi-Oh! entende tudo pela coluna do meio.

| No nosso jogo | No Yu-Gi-Oh! | O que é |
|---|---|---|
| **Paciência** | Life Points | Sua vida. Chegou a zero, você perdeu a paciência e saiu. |
| **Personagem** | Monstro | As pessoas da família (e amigos, agregados, pets). Atacam e defendem. |
| **Truque** | Magia | Cartas que você usa no seu turno. |
| **Indireta** | Armadilha | Carta baixada virada para baixo que você revela na hora certa para pegar alguém. |
| **Lugar** | Magia Contínua de Campo | Um lugar real da família (a UFC de Russas, a Casa de Russas, a Praia…). Fica para cima atrás, no seu campo, e solta um efeito a cada tantos turnos seus. |
| **Equipamento** | Magia de Equipamento | Presa a um Personagem seu (a camiseta "Valoriza o Teu Gordinho", a Rede). Se ele sai do campo, ela vai junto. |
| **Truque de atributo** | Magia Normal | Eventos (festas, Natais, aniversários): fortalecem por um turno os seus Personagens de um atributo. |
| **Casamento** | Fusão | Dois Personagens viram um só, mais forte. Fica no **Cartório**. |
| **Cartório** | Extra Deck | Pilha separada só com as cartas de Casamento. |
| **Cemitério** | Cemitério | Para onde vão as cartas destruídas ou usadas. |
| **Bloqueado** | Banido | Fora do jogo de vez. Ninguém traz de volta (a não ser que desbloqueiem). |
| **Na moita** | Baixar virado | Personagem em defesa virado para baixo, ou Truque/Indireta baixados. |
| **Revelação** | Flip | Efeito que acontece quando um Personagem na moita é virado para cima. |
| **Sacrifício** | Tributo | Mandar Personagens seus para o Cemitério para chamar um Personagem de nível alto. |
| **Bate-boca** | Corrente (Chain) | Quando um efeito responde a outro. Resolve do último para o primeiro. |
| **Mania** | Skill (Duel Links) | Habilidade pessoal de cada jogador, escolhida antes da partida. |

---

## 2. O que cada jogador tem

- **Baralho:** **40 cartas** (padrão desde 18/12/2026; dá para escolher 30 ou 50 nas opções). No máximo **3 cópias** de cada carta, e no máximo **1 cópia** de cada carta Lendária.
- **Cartório:** até **5 cartas de Casamento**, separadas do baralho.
- **Mania:** 1 habilidade pessoal, escolhida antes de começar (veja a seção 9).
- **Paciência inicial:** depende do modo (seção 6, 7 e 8).

### O campo de cada jogador

```
   [ Personagem ] [ Personagem ] [ Personagem ]        ← 3 zonas de Personagem
   [ Tru/Ind ] [ Tru/Ind ] [ Tru/Ind ]        ← 3 zonas de Truque ou Indireta
   Baralho · Cemitério · Cartório
```

**Não existe zona de Lugar no meio.** Cada um joga os seus Lugares e Equipamentos na própria fileira de trás, virados para cima, ocupando um espaço como Truques e Indiretas. Cada jogador tem no máximo 1 Lugar: jogar outro manda o antigo para o Cemitério. O Lugar conta os turnos do dono (aparece "1/3" na carta) e solta o efeito quando o contador fecha.

---

## 3. Tipos de carta

### Personagens (monstros)

Cada Personagem tem:

- **Nível** (1 a 12): o quanto ele "pesa". Define se precisa de sacrifício.
- **ATQ / DEF:** ataque e defesa.
- **Atributo** (o grupo da vida em que o Personagem aparece). São 5 na mesa de teste:
  - 🍻 **Resenha**: amigos, festas, bebida, treino.
  - 💘 **Amor**: os casais e o que é de casal.
  - 🏠 **Família**: tios, tias, pais, irmãos, infância.
  - 🎓 **Estudo**: escola, faculdade, congresso, orientadores.
  - 🐾 **Bicho**: os pets e quem está com eles.
- Cada baralho sorteado tem um **atributo principal**: vem com mais Personagens desse atributo e com os Truques de atributo que fortalecem ele.
- **Papel na família** (equivale ao Tipo): Tio/Tia, Primo/Prima, Vô/Vó, Pai/Mãe, Sogro/Sogra, Cunhado/Cunhada, Irmão/Irmã, Agregado (namorado, amigo), Criança, Pet.
- **Normal ou de Efeito:** o Normal não tem efeito, só um texto engraçado (o "texto de sabor"). O de Efeito tem habilidade.
- **Efeito que você ativa:** alguns Personagens têm um efeito que o dono escolhe a hora de usar, **1 vez por turno**, só na própria vez (ex.: ganhar ATQ até o fim do turno). Muitos cobram um preço: no fim do turno, o Personagem **cansa e fica em defesa**.

### Truques (magias)

Usados no **seu** turno, quando você quiser.

| Tipo | Ícone | Como funciona |
|---|---|---|
| Normal | — | Usa e vai para o Cemitério. |
| Rápido | ⚡ | Pode ser usado em qualquer fase do seu turno. Se estiver baixado, pode ser usado **no turno dos outros** também. |
| Contínuo | ∞ | Fica no campo e vale enquanto estiver lá. |
| Truque de atributo | ✨ | Fortalece até o fim do turno os seus Personagens do atributo da carta. |
| Lugar | 🏛️ | Fica para cima atrás. Pode fortalecer um atributo enquanto estiver lá e solta um efeito a cada N turnos seus. |
| Equipamento | 👕 | Escolha um Personagem seu; fica para cima atrás, preso a ele. |

### Indiretas (armadilhas)

Precisam ser **baixadas na moita primeiro**. Só podem ser reveladas **a partir do turno seguinte de outra pessoa** (não dá para baixar e usar no mesmo turno). Podem ser usadas no turno de qualquer jogador.

| Tipo | Como funciona |
|---|---|
| Normal | Revela, faz o efeito, vai para o Cemitério. |
| Contínua | Revela e fica no campo valendo. |
| Resposta | Só pode responder a outra carta (equivale à Counter Trap). Rápida demais para alguém responder a ela, a não ser com outra Resposta. |

### Casamento (fusão)

Proposta nova, com o botão **Casar** direto do campo: ver `docs/COMBOS-E-FUSOES.md`.

Fica no Cartório. Para chamar, use um Truque de casamento (ex.: **"Casamento no Cartório"**) e mande para o Cemitério os Personagens indicados na carta (da sua mão ou do seu campo). Exemplos: um casal da família, ou dois tios que juntos viram uma coisa pior ainda.

---

## 4. O turno

Cada turno tem 4 momentos, nesta ordem:

1. **Compra** — compre **2 cartas**. (Quem começa a partida não compra no primeiro turno.) Sem cartas na mão, a compra é a mesma: 2.
2. **Preparação** — alguns efeitos acontecem aqui ("na sua Fase de Preparação…"). Também é aqui que entram as regras de quem está perdendo (seção 7).
3. **Sua jogada** — tudo livre, **em qualquer ordem**, até você passar a vez:
   - fazer **1 Invocação Normal** ou **baixar 1 Personagem na moita** (as duas coisas contam como a mesma; é uma por turno);
   - **1 Chamado** (Invocação Especial, veja abaixo) e quantas outras Invocações Especiais as cartas permitirem;
   - no máximo **4 jogadas** no turno: cada carta jogada ou baixada gasta 1 (ativar o que já está no campo não gasta);
   - usar Truques e baixar Truques/Indiretas na moita;
   - mudar a posição de cada Personagem seu **uma vez** (não vale para quem entrou neste turno, nem para quem já atacou);
   - atacar com cada Personagem em ataque **uma vez**. Dá para atacar, jogar mais cartas e atacar de novo com outro Personagem.
4. **Fim** — se tiver mais de **6 cartas** na mão, descarte até ficar com 6. Passa a vez.

### Na mesa de teste (celular)

- **Um toque** numa carta já amplia para ler; tocar na arte ampliada mostra só a arte. Nas suas cartas do campo, os botões do que dá para fazer (pôr em defesa, ativar, usar efeito) ficam logo abaixo da carta ampliada.
- **Jogar é arrastando.** Ao soltar a carta num espaço, aparece a escolha: Personagem → *Invocar*, *Na moita* ou *Voltar para a mão*; Truque → *Ativar*, *Baixar virado* ou *Voltar para a mão*.
- Carta sua no campo que dá para ativar agora ganha **borda dourada** (só você vê). 
- Enquanto você lê uma carta ampliada, os outros jogadores **esperam** você fechar.
- O botão no canto de cada adversário **dá um zoom no campo dele**, do jeito que está na mesa; tocar de novo recolhe. Tocar numa carta do campo ampliado abre a carta.
- Cada tipo tem um selo no canto da arte: Truque (verde), Indireta (vinho, triângulo de alerta), Lugar (alfinete), Equipamento (escudo), Rápido (raio).

> Não existe Principal 1, Batalha e Principal 2 separadas como no Yu-Gi-Oh!: no celular, ficar trocando de fase só atrapalha. Onde uma carta disser "na Fase de Batalha", leia "quando atacar".

### Invocação

| Nível do Personagem | O que precisa |
|---|---|
| 1 a 4 | Nada. Invoca direto. |
| 5 ou 6 | 1 Sacrifício (1 Personagem seu vai para o Cemitério). |
| 7 ou mais | 2 Sacrifícios. |

- **Em ataque:** virado para cima, de pé.
- **Na moita:** virado para baixo, de lado (defesa). Quando for virado para cima (por ataque ou porque você mudou a posição), ativa o efeito de **Revelação**, se tiver.

### Invocação Especial: o Chamado

- Na mesa, o botão se chama **Invocação Especial** e fica dourado, como o Ativar. Quando outro jogador faz uma, ela é anunciada com destaque.

- Um Personagem cujo texto **cita alguém** (ex.: "Com a Virna no seu campo…") pode entrar **da mão sem gastar a invocação do turno**, se essa pessoa estiver **para cima no seu campo**: ela "chama" o outro. Quem tem 5 estrelas ou mais entra também **sem sacrifício** (quem tem até 4 nunca precisa de sacrifício, e por isso o texto da carta dele não fala nisso).
- O Chamado **não gasta a Invocação Normal** (dá para chamar e ainda invocar), mas gasta 1 jogada. É **1 Chamado por turno**.
- Algumas cartas também fazem Invocação Especial: **Grande Amor, Vem Aqui!** chama uma carta do Carlos ou da Virna da mão ou do baralho; os Lugares que trazem gente do baralho também contam.

---

## 5. Batalha

Igual ao Yu-Gi-Oh!:

- **Ataque contra Personagem em ataque:** quem tem mais ATQ vence. O perdedor vai para o Cemitério e o dono dele perde de Paciência **a diferença**. Empate: os dois vão para o Cemitério, ninguém perde Paciência.
- **Ataque contra Personagem em defesa:** se o ATQ for maior que a DEF, o defensor vai para o Cemitério (sem dano). Se for menor, quem atacou perde a diferença. Empate: nada acontece.
- **Ataque direto:** só é possível se o jogador alvo **não tiver nenhum Personagem**. Ele perde o ATQ inteiro.
- Atacar um Personagem na moita vira ele para cima (e ativa a Revelação dele antes do cálculo).

---

## 6. Modo X1 (1 contra 1)

- **Paciência:** 8000 cada.
- **Dado:** antes do duelo, cada um rola um dado; quem tirar mais começa (empate rola de novo). Quem começa **não compra e não ataca** no primeiro turno.
- Mão inicial: 4 cartas.
- Vence quem zerar a Paciência do outro, ou se o outro precisar comprar e não tiver cartas no baralho.

---

## 7. Modo Todos contra Todos (4 jogadores)

O modo principal. Cada um por si, sentados em roda (sentido horário, ordem sorteada).

### Básico

- **Paciência:** 8000 cada. Mão inicial: 4 cartas. Compra 2 por turno. Limite da mão: 6 (com 7, descarta 1 no fim do turno).
- **Dado:** antes do duelo, todo mundo rola um dado; quem tirar mais começa e a roda segue dali (empate rola de novo).
- **Rodada de chegada:** na primeira volta da mesa, **ninguém ataca** (todo mundo ainda está cumprimentando a família). Quem começa também não compra.
- **Atacar:** a cada ataque, você escolhe **qual jogador** e qual Personagem dele vai atacar. Dá para atacar jogadores diferentes no mesmo turno.
- **"O adversário" nas cartas:** quando uma carta fala "o adversário", **você escolhe 1** adversário. "Todos os adversários" ou "cada jogador" valem para todos.
- **Bate-boca com 4:** depois que alguém ativa um efeito, a vez de responder passa em sentido horário a partir de quem está jogando o turno. Cada um pode responder ou passar. Quando todos passarem, resolve do último para o primeiro. (No celular, o aplicativo faz isso sozinho e dá uns segundos para cada um decidir.)

### Regras para quem está ganhando e para quem está perdendo

O problema de todo jogo de 4 é a panelinha: três se juntam e massacram um. Estas regras seguram isso:

- 👑 **A Coroa (quem está ganhando):** o jogador com **mais Paciência** está com a Coroa. Várias cartas dizem "o jogador com a Coroa…" (ex.: perde 500, não pode ativar Indiretas neste turno). Em empate, ninguém está com a Coroa.
- 🛡️ **"Já apanhei hoje":** se você já foi atacado por **2 jogadores diferentes** desde o seu último turno, ninguém mais pode atacar você até o seu próximo turno.
- 😭 **Vitimismo (quem está perdendo):** se, na sua Fase de Preparação, você tiver **a menor Paciência da mesa** e ela for **no máximo metade** da Paciência de quem está com a Coroa, compre **1 carta a mais**.

### Quem sai

- Ao chegar a 0 de Paciência (ou não ter carta para comprar), o jogador sai. Todas as cartas dele saem do jogo.

### Fim de jogo

- Vence o **último com Paciência**.

---

## 8. Modo Duplas (2 contra 2)

- **Paciência compartilhada por dupla:** 6000. Se chegar a 0, a dupla perde.
- **Ordem:** alterna as duplas: Dupla A (1º jogador) → Dupla B (1º) → Dupla A (2º) → Dupla B (2º).
- Cada um tem o próprio baralho, mão e campo. Não pode ver a mão do parceiro (mas pode conversar à vontade — é para ter resenha).
- **Rodada de chegada:** ninguém ataca na primeira volta.
- **Ajudar o parceiro:** suas Indiretas podem ser ativadas para proteger os Personagens do parceiro.
- 💍 **Casamento entre duplas:** uma vez por turno, ao fazer um Casamento, você pode usar como material **1 Personagem do campo do parceiro** (se ele concordar). Casal jogando junto tem que poder casar as cartas.
- Não é permitido atacar o parceiro (por mais que dê vontade).

---

## 9. Manias (habilidade de cada jogador)

Antes da partida cada jogador escolhe 1 Mania. Ela não é carta: fica ao lado do campo e vale o jogo todo. A ideia é que **cada um de nós tenha a sua Mania própria**, baseada no próprio jeito. Exemplos genéricos para começar:

| Mania | Efeito |
|---|---|
| **"Eu avisei"** | Uma vez por partida: quando um Personagem seu for destruído em batalha, compre 2 cartas. |
| **"Só mais cinco minutinhos"** | Uma vez por partida: não ataque neste turno e recupere 1000 de Paciência. |
| **"Deixa que eu resolvo"** | Uma vez por partida: pegue 1 Indireta do seu Cemitério e baixe na moita. |
| **"Tô só olhando"** | Uma vez por partida: olhe a mão inteira de um adversário. |
| **"Sempre atrasado"** | Seu primeiro turno é o último da rodada de chegada, mas você começa com 5 cartas na mão. |

---

## 10. Como escrever o texto de uma carta

Para o efeito ficar claro (e o aplicativo conseguir entender depois), use sempre o mesmo jeito de escrever:

- **Quando acontece:** "Quando esta carta é Invocada…", "Revelação:", "Na sua Fase de Preparação:", "Quando um Personagem seu é atacado…".
- **Limite:** "Uma vez por turno:", "Uma vez por partida:".
- **Custo antes, efeito depois, separados por dois-pontos ou "para":** "Descarte 1 carta para destruir 1 Personagem."
- **Alvo:** "escolha 1 Personagem que um adversário controla", "o jogador com a Coroa", "cada jogador".
- O texto engraçado vai **separado**, no texto de sabor, em itálico. O efeito precisa ser curto.

Exemplos completos de cartas estão em [CRIANDO-CARTAS.md](CRIANDO-CARTAS.md).

---

## 11. Módulo opcional: Modo Resenha 🍻

Para jogar presencialmente, todo mundo junto. Algumas cartas têm o selo 🍻 e só entram no baralho no Modo Resenha. Elas pedem algo na vida real:

- **Votação:** "Todos apontam ao mesmo tempo para quem tem mais chance de [algo]. O mais votado perde 500 de Paciência."
- **Desafio:** "Imite o Tio Zenê pedindo desconto. Se a mesa rir, compre 2 cartas. Se não quiser, perca 300."
- **Aliança:** "Escolha 1 adversário. Até o seu próximo turno, vocês não podem se atacar."

---

## 12. Perguntas para decidir depois de testar

> Na mesa de teste (`jogo/`) já dá para ligar e desligar a Rodada de chegada, o Dado, "Já apanhei hoje" e o Vitimismo em Regras, na tela inicial (Palpiteiro e "Tá tarde, gente" saíram em 18/12/2026). A Coroa aparece ao lado do nome de quem tem mais Paciência, e a carta de teste **Fofoca no Grupo** tira 700 de quem está com ela.

- 8000 de Paciência com 4 jogadas por turno deixa a partida longa demais?
- A regra "Já apanhei hoje" protege demais?
- Os Lugares (efeito a cada N turnos) e os Equipamentos estão fortes ou fracos demais?
- O Chamado (1 Invocação Especial por turno) está fácil demais?
