# Modo História: Carlos contra Virna

Proposta nova do Carlos (19/12/2026). Fica na branch `modo-historia` e vira o novo foco do projeto.

## A ideia

- Duelo **só entre Carlos e Virna**. Pedro, Milena e o resto da família viram **figurantes**: aparecem nas cartas, nas falas e como ajudantes, mas não duelam.
- O jogo é uma **campanha de histórias**. Antes de começar, escolhe-se quem fica do **lado do bem** e quem fica do **lado do mal**. Dá para trocar a cada campanha.
- Cada capítulo termina num duelo. Se o bem vencer, a história segue por um caminho; se o mal vencer, segue por outro, até um dos finais.
- O duelo em si é o mesmo da mesa de sempre (`jogo/motor.js`). Muda a interface de fora: a escolha dos lados, o texto de cada capítulo, o mapa da campanha e os finais.

## A primeira campanha: "A Senha Perdida do Reino" (fantasia medieval)

No Reino de Russas, a Senha do Wi-Fi Lendária mantém as torres conectadas. Numa noite de festa na taverna, o lado do mal a rouba para governar o reino; o lado do bem vai atrás dela.

São 4 capítulos por campanha (9 capítulos no total, porque a história se divide) e 6 finais:

```
1 A Noite da Taverna
├─ bem → 2 A Ponte da Esfinge
│        ├─ bem → 3 O Covil do Dragão do Aluguel ─┬─ bem → 4 A Torre do Sábio
│        │                                         └─ mal → 4 A Torre Sombria
│        └─ mal → 3 A Estrada das Lhamas ─────────┬─ bem → 4 A Torre do Sábio
│                                                  └─ mal → 4 A Torre Sombria
└─ mal → 2 A Masmorra da Senha
         ├─ bem → 3 A Estrada das Lhamas
         └─ mal → 3 O Dragão Contratado ──────────┬─ bem → 4 A Torre Sombria
                                                   └─ mal → 4 A Coroação

Finais: A Torre do Sábio   → bem: O Reino Reconectado · mal: A Virada na Última Hora
        A Torre Sombria    → bem: Vitória com Conta para Pagar · mal: O Reino Offline
        A Coroação         → bem: A Redenção · mal: Soberano de Russas
```

Quem vence leva vantagem: a história piora para quem perde (por exemplo, o vilão que vence a taverna leva o Heitor e prende o herói na masmorra), e cada vitória põe uma carta nova no baralho do vencedor até o fim da campanha.

## Como o duelo da história funciona (feito em 19/12/2026)

- **Tela própria:** `historia/index.html` é a tela inicial do modo história (capa, escolha dos lados, capítulos, resultado e finais). Lá dentro, o duelo é a mesa de sempre (`jogo/`).
- **O caminho:** o botão "Duelar" monta o duelo do capítulo, guarda em `sessionStorage` (`duelo-historia-duelo`) e abre `jogo/?historia`. A mesa lê isso, joga Carlos contra Virna e, no fim, grava quem venceu (`duelo-historia-resultado`) e mostra "Continuar a história". A campanha lê o resultado e segue pelo caminho do vencedor.
- **Quem joga:** você escolhe com quem joga (Carlos ou Virna); o outro lado é o robô. Ainda falta duelar os dois de verdade (online ou no mesmo aparelho).
- **Regras do 1x1** (em `CAMPANHAS.fantasia.regras`): **sem limite de jogadas**, 1 Invocação Normal por turno (como no Yu-Gi-Oh), 8000 de Paciência, mão de 5, compra 1, limite de 7 na mão, 5 casas. As regras da mesa normal continuam guardadas como estavam.
- **Cada capítulo** muda o duelo: Paciência a mais para um lado, cartas que já começam no campo ou na mão, cartas a mais no baralho e o cenário da mesa (`cenario`).
- **O motor** só muda quando o duelo vem da história (`globalThis.HISTORIA_DUELO`): `prepararCapitulo()` em `jogo/motor.js` aplica o capítulo; a faixa com o nome do capítulo aparece antes do "Duelo!".

## O que muda em cada capítulo (v162 e v163)

Todo capítulo tem um **acontecimento**, que se repete sozinho a cada poucos turnos, e três **estrelas** (vencer e mais dois objetivos). Cada duelista tem uma **habilidade**, que carrega quando ele perde 2000 de Paciência e vale 1 vez por duelo.

| Capítulo | Acontecimento |
| --- | --- |
| A Noite da Taverna | Rodada da Casa: cada um compra 1 carta |
| A Ponte da Esfinge | A Esfinge Quer Saber: quem tem mais Paciência perde 300 e o outro compra 1 carta |
| A Masmorra da Senha | A Ronda do Heitor: todo Personagem virado aparece, em defesa |
| O Covil do Dragão do Aluguel | O Dragão Ronca: cada um perde 300 de Paciência |
| A Estrada das Lhamas | Buraco na Estrada: cada um troca 1 carta da mão por outra do baralho |
| O Dragão Contratado | O Boleto Venceu: cada um perde 100 de Paciência por carta na mão |
| A Torre do Sábio | O Roteador Reiniciou: cada um pega 1 Truque do baralho |
| A Torre Sombria | As Velas se Apagam: ninguém responde naquele turno |
| A Coroação | A Praça Torce: quem está atrás recupera 600 de Paciência |

| Duelista | Habilidade |
| --- | --- |
| Carlos do bem | Deixa Eu Pesquisar: vê 3 Truques do baralho e fica com 1 |
| Virna do bem | Abraço que Cura: recupera Paciência por Personagem |
| Carlos do mal | Página Arrancada: o adversário descarta 1 carta |
| Virna do mal | Ordem da Coroa: 1 Personagem do adversário se ajoelha (vira para baixo) |

Os dados ficam em `historia/campanha.js` (`duelo.evento`, `duelo.objetivos` e `habilidades`), as regras em `jogo/motor.js` e a tela em `jogo/capitulo-historia.js`.

## Baralhos

Dois estilos, para dar estratégia no 1x1:
- **Bem (A Guilda):** chama aliados do baralho, cura, protege, devolve e traz gente de volta do Cemitério.
- **Mal (A Coroa Partida):** destrói, enfraquece, rouba Personagens e cobra caro (o Rugido do Dragão limpa o campo, mas custa 1000).

O baralho de um duelo = a base do lado + as cartas do protagonista (pelo nome) + o **chefe** do protagonista (do capítulo 3 em diante) + o **reforço** do capítulo + tudo o que esse lado **ganhou** nos capítulos anteriores. Assim os dois crescem juntos ao longo da história. Na tela do capítulo, "Ver os baralhos" mostra tudo (✦ = novas do capítulo).

**Cartas novas** (`jogo/cartas-historia.js`, 17): os 4 chefes (Carlos Guardião da Senha e Virna Luz do Santuário no bem; Carlos Arquimago Proibido e Virna Feiticeira da Coroa Partida no mal), Pedro Sentinela, Milena Batedora, Guarda da Coroa, o Pergaminho da Senha (Lugar: compra 1 por turno), Oração da Clériga (traz do Cemitério para o campo), Vassourada da Tia Rosely (destrói a fila de trás), Bênção da Guilda, Muralha da Guilda, Portal de Volta para Casa, Ritual da Senha, Rugido do Dragão, Feitiço da Coroa e Cela da Masmorra. Dois efeitos novos no motor: `reviver` e `destruirFundoAdv`.

**Equilíbrio:** `node ferramentas/historia_teste.js 30 Carlos` (ou `Virna`) roda 30 duelos robô contra robô em cada capítulo e mostra quantas vezes cada lado venceu. Hoje o bem vence de 30% a 55% (os capítulos do caminho sombrio são de propósito mais difíceis para o bem).

## Artes

Os prompts para o Gemini estão em `acervo/PROMPTS-HISTORIA.txt` (fora do Git): 2 fichas do Carlos e da Virna do mal, 7 personagens, 10 truques/objetos e 8 cenários verticais para a mesa de cada capítulo. Enquanto a arte não chega, a carta mostra o emoji e os capítulos usam artes que já existem.

## Arquivos

- `historia/index.html`: a tela do modo história.
- `historia/campanha.js`: a campanha em dados (textos, caminhos, regras de cada duelo, baralhos, chefes, finais).
- `jogo/cartas-historia.js`: as cartas novas.
- `ferramentas/historia_teste.js`: o teste de equilíbrio no terminal.
- `jogo/efeitos-historia.js` (Sincro e desenho), `jogo/golpes-historia.js` (ataque de cada Personagem), `jogo/magias-historia.js` (cena de cada ativação), `jogo/imersao-historia.js` (retratos, falas, cara a cara, cenário vivo, clímax) e `jogo/falas-historia.js` (as falas dos duelistas).

## Próximos passos

1. **O Carlos revisa** a história, os caminhos, os finais e as cartas novas (lembrar: saúde, vícios e brigas são contexto, não piada).
2. **Gerar as artes** no Gemini (fichas do mal primeiro) e os cenários dos capítulos.
3. **Duelo de verdade entre os dois:** online (a sala que já existe, com as regras e os baralhos da história) ou no mesmo aparelho.
4. ~~**Efeitos de história na mesa:** fala dos personagens no começo e no fim do duelo, entrada especial dos chefes.~~ Feito na v161.
5. **Mais campanhas:** a do Espaço ("O Controle do Ar-Condicionado", `historia/campanha-espaco.js` e `jogo/cartas-historia-espaco.js`) tem história, regras e baralhos prontos e está escondida (`emObras`) até as artes e a mesa ficarem prontas. A de Música vem depois.
