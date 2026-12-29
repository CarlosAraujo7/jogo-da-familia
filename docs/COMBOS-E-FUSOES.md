# Combos, Invocação Especial e Fusões (Casamentos)

> Revisão pedida pelo Carlos em 18/12/2026, junto com o baralho padrão de 40 cartas. É um rascunho para testar na mesa: os números mudam depois de jogar.

## Por que mexer nisso agora

Com 40 cartas o baralho demora mais para acabar, e o jogo compra 2 por turno. Isso abre espaço para:

- **mais efeitos de comprar e buscar**: a mão gira, e você acha as peças do combo;
- **mais Invocação Especial**: botar mais de um Personagem no turno, sem gastar a Invocação Normal;
- **fusões (Casamentos)**: o ponto alto, quando duas cartas da mesma história se encontram.

---

## 1. O que já existe e funciona como combo

| Peça | O que faz hoje | Combina com |
|---|---|---|
| **Casal** (`casal`) | "Com a Virna no seu campo, +600" | O Chamado: a pessoa citada chama a outra. |
| **Chamado** | Personagem que cita alguém entra sem sacrifício, se esse alguém estiver para cima no campo | Casal; buscar. |
| **Buscar** | "Ao entrar: busque a Milena no baralho" | Chamado no turno seguinte (ou no mesmo, se sobrar jogada). |
| **Por aliado** (`porAliado`) | +300 por cada outro Resenha | Baralhos de um atributo só. |
| **Truque de atributo** (`buffAttr`) | Todos os Amor +400 neste turno | Campo cheio de um atributo. |
| **Invocar do baralho** | Lugares e Truques que trazem gente | Encher o campo para um ataque grande. |

O combo básico já funciona: **Virna, o Grande Amor** entra e busca o Pedro; o Pedro é chamado pela Milena; o casal ganha +500 cada.

---

## 2. Invocação Especial mais visível (feito na mesa, v55)

A Invocação Especial agora se anuncia como um efeito:

- o botão se chama **Invocação Especial** (antes era "Chamado") e fica **dourado, brilhando**, igual ao Ativar;
- quando um adversário faz uma, aparece o mesmo destaque de quando ele ativa um efeito ("Virna fez uma Invocação Especial", "Chamado por…"), e a carta ganha o selo de luz.

Assim ninguém perde o momento em que entrou um Personagem "de graça".

---

## 3. Novos efeitos para o baralho de 40

Efeitos pensados para girar a mão e encadear invocações. Os que já existem no motor estão marcados com ✓.

**Comprar e buscar**
- ✓ Ao entrar: compre 1 carta.
- ✓ Ao entrar: busque no baralho uma carta que cite fulano.
- **Ao sair: compre 1 carta** (o Personagem que "deixa um recado"). Já existe com `quando: 'sair'`.
- **Troca de mão:** descarte 1, compre 2. *(novo)*
- **Vasculhar:** olhe as 3 de cima do baralho, pegue 1 e mande as outras para o fundo. *(novo)*

**Invocação Especial**
- ✓ Chamado (cita alguém que está no campo).
- ✓ Invocar do baralho um Personagem de nível 4 ou menos.
- **Atalho do Cemitério:** se você tem 3 ou mais Personagens no Cemitério, este entra sem sacrifício. *(novo)*
- **Reforço:** quando um Personagem seu é destruído, invoque da mão um de nível 3 ou menos. *(novo)*
- **Visita surpresa:** Indireta que, quando atacam você, invoca da mão um Personagem em defesa, e ele vira o alvo. *(novo)*

**Encadear no mesmo turno (combo)**
- **Embalo:** cada Invocação Especial que você já fez neste turno dá +200 de ATQ ao próximo Personagem que entrar. *(novo)*
- **Corrente da família:** ao ser chamado, este Personagem também pode chamar outro (o Chamado continua 1 por turno, mas este não conta). *(novo, use pouco)*

Para não ficar forte demais: no máximo **3 Invocações Especiais por turno**. Esse limite pode virar opção na tela de regras.

---

## 4. Fusões: o Casamento

### A ideia do Carlos

Se você tem a **Virna e o Carlos** no campo, eles podem virar **Os Grandes Amores**. Se tem o **Pedro e a Milena**, viram o casal deles. Não precisa ser uma carta específica: **qualquer carta do Pedro + qualquer carta da Milena** servem.

### Como funciona (proposta)

1. **O Cartório** é uma pilha separada, fora das 40 cartas, que todo jogador tem, com as fusões disponíveis. Na mesa de teste, todos têm todas.
2. Na sua vez, se você tem os dois "materiais" **para cima no seu campo**, aparece no menu deles a opção dourada **Casar** (o mesmo estilo de Ativar e de Invocação Especial).
3. Os dois materiais vão para o Cemitério e a fusão entra **no lugar de um deles**, como **Invocação Especial**. Não gasta a Invocação Normal, mas gasta 1 jogada.
4. **A fusão pode atacar no turno em que entra** (mudou em 29/12/2026: a trava antiga parecia defeito, e a Sincro nunca teve).
5. Quando a fusão sai do campo, ela volta para o Cartório, não para o Cemitério, e pode casar de novo depois.

A versão com o Truque **Casamento no Cartório**, que já estava em `REGRAS.md`, fica como um extra: com ele, dá para usar um material **da mão** em vez do campo.

### Fusões iniciais

| Fusão | Materiais | Nív | ATQ/DEF | Efeito | Arte |
|---|---|---|---|---|---|
| **Os Grandes Amores** | qualquer Carlos + qualquer Virna | 8 | 3000/3000 | Ao entrar: recupere 1500 de Paciência. Enquanto estiver no campo, os seus Personagens Amor não podem ser destruídos em batalha. | Nova: casal junto (pode partir de "Carlos, o Grande Amor" + "Virna, o Grande Amor"). |
| **Pedro e Milena de Gala** (versão fusão) | qualquer Pedro + qualquer Milena | 8 | 3100/2600 | Ao entrar: os Personagens dos adversários perdem 500 de ATQ (a Milena se estressou e o Pedro treinou). Pode atacar duas vezes se o adversário tiver 2 ou mais Personagens. | Já existe: a foto 67, "de Gala". |
| **Virna e as Gatas** | qualquer Virna + Amora ou Gata Mãe | 6 | 2300/2500 | Sempre: +300 de ATQ por Bicho no seu campo. | Nova: Virna com as duas gatas. |
| **O Quarteto** | Carlos, Virna, Pedro e Milena (4 materiais) | 10 | 4000/4000 | Ao entrar: destrua todos os Personagens dos adversários. Difícil de montar de propósito. | Nova: os quatro juntos. |

A carta de hoje **Pedro e Milena de Gala** pode virar a fusão de vez, saindo do baralho e indo para o Cartório. Assim a arte que já existe ganha um papel especial.

### As artes das fusões

São três jeitos, do mais simples ao mais caro:

1. **Usar uma arte que já tem os dois juntos.** É o caso de "de Gala" (foto 67). Não custa nada.
2. **Montar uma arte nova a partir das artes dos dois.** Mandar ao Gemini as duas artes (ex.: "Carlos, o Grande Amor" e "Virna, o Grande Amor") pedindo os dois juntos na mesma cena, no mesmo estilo. Como o rosto já está certo nas artes, a junção sai fiel.
3. **Na mesa, enquanto a arte não existe:** a carta de fusão mostra as **duas artes lado a lado**, cortadas na diagonal, com um anel dourado no meio. Isso dá para programar já e serve de reserva para qualquer fusão nova.

### O efeito na mesa

1. Os dois materiais se levantam e **voam um para o outro**.
2. Dá um **clarão dourado** e o selo de luz, como no Ativar.
3. A fusão cai com **peso 3**: rachadura e onda, igual à pancada de 2 sacrifícios.
4. O texto em lapada diz **"Casamento!"**.

---

## 5. Ordem para programar

1. **Cartório e o botão Casar.** Começar com os materiais "qualquer Carlos + qualquer Virna", reconhecidos pelo nome da carta, que é como o `casal` já faz.
2. **A carta de fusão com as duas artes lado a lado**, como reserva para as que ainda não têm arte.
3. **Os efeitos de comprar, buscar e Reforço** que faltam.
4. **O Embalo** e o limite de 3 Invocações Especiais por turno.
5. Testar 1 contra 1 e com 4 jogadores, e ajustar os números.
