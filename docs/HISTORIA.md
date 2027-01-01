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

## A segunda campanha: "O Controle do Ar-Condicionado" (espaço)

A Nave Família está a três meses do planeta Nova Russas, e o computador de bordo só obedece a quem estiver com o controle do ar-condicionado. O lado do bem quer os 23 graus de volta. O lado do mal puxa a temperatura para o seu gosto: o Carlos esquenta tudo e a Virna congela tudo (os textos mudam conforme quem é).

```
1 O Jantar na Ponte
├─ bem → 2 O Cinturão de Meteoros
│        ├─ bem → 3 A Cantina da Estação Lunar ─┬─ bem → 4 A Ponte de Comando
│        │                                       └─ mal → 4 À Beira do Buraco Negro
│        └─ mal → 3 A Casa de Máquinas ─────────┬─ bem → 4 A Ponte de Comando
│                                                └─ mal → 4 À Beira do Buraco Negro
└─ mal → 2 A Câmara de Descompressão
         ├─ bem → 3 A Casa de Máquinas
         └─ mal → 3 A Nebulosa da Gata Mãe ─────┬─ bem → 4 À Beira do Buraco Negro
                                                 └─ mal → 4 A Posse

Finais: A Ponte de Comando       → bem: Vinte e Três Graus · mal: A Virada do Termostato
        À Beira do Buraco Negro  → bem: O Controle no Buraco Negro · mal: A Nave Sauna (Carlos) ou A Nave Geladeira (Virna)
        A Posse                  → bem: O Motim das Toalhas ou dos Cobertores · mal: Bem-vindos a Nova Russas
```

**O termostato** é a regra desta campanha: cada nível de calor dá 200 de ATQ e tira 200 de DEF de todo mundo, e o frio faz o contrário (de 9 a 37 graus). Quem está com o controle muda 1 nível por turno, fora da Batalha. Quem perde Paciência em batalha larga o controle, e o outro pega.

| Capítulo | Acontecimento |
| --- | --- |
| O Jantar na Ponte | O Carlotinho Serve a Sobremesa: quem está sem o controle compra 1 carta |
| O Cinturão de Meteoros | Meteoros à Vista: quem está nas casas marcadas vai para o Cemitério (dá para desviar 1 por turno) |
| A Câmara de Descompressão | A Porta Abriu de Novo: o Personagem mais fraco de cada lado volta para a mão |
| A Cantina da Estação Lunar | A Gravidade Voltou: ataque vira defesa, e defesa vira ataque |
| A Casa de Máquinas | O Reator Bombeia: os dois juntam 1 de Combustível |
| A Nebulosa da Gata Mãe | A Gata Mãe Procura Colo: quem tem Bicho para cima compra 1 carta; quem não tem perde 300 |
| A Ponte de Comando | O Computador de Bordo Pergunta: o ar anda 1 nível para o gosto de quem está com o controle |
| À Beira do Buraco Negro | O Buraco Negro Puxa: cada lado perde 1 carta da fila de trás |
| A Posse | O Hino de Nova Russas: todos os Personagens vão para o ataque |

| Duelista | Habilidade |
| --- | --- |
| Carlos do bem (Cientista de Bordo) | Hipótese Confirmada: junta 2 de Combustível e compra 1 carta |
| Virna do bem (Capitã) | Todos a Postos!: os Personagens dela ganham 500 de ATQ no turno |
| Carlos do mal (Almirante da Fornalha) | Onda de Calor: o adversário perde 400 por nível de calor |
| Virna do mal (Imperatriz do Zero Absoluto) | Nevasca: no próximo turno, ninguém do adversário ataca |

## A terceira campanha: "Só Mais Uma" (música)

A banda da família vai fazer o último show da turnê, e o alvará só deixa tocar mais uma música. O lado do bem quer tocar a música certa e ir para casa. O lado do mal tomou o microfone: o **Carlos** maestro quer uma suíte de quatro horas com nota de rodapé, e a **Virna** diva não deixa o show acabar, bis atrás de bis.

```
1 Ensaio na Garagem
├─ bem → 2 A Passagem de Som
│        ├─ bem → 3 O Camarim ─────────────────┬─ bem → 4 O Palco Principal
│        │                                      └─ mal → 4 Acabou a Luz
│        └─ mal → 3 O Bar da Tia Rosely ───────┬─ bem → 4 O Palco Principal
│                                               └─ mal → 4 A Reunião de Condomínio
└─ mal → 2 A Van da Turnê
         ├─ bem → 3 O Bar da Tia Rosely
         └─ mal → 3 A Gravadora do Good End ───┬─ bem → 4 Acabou a Luz
                                                └─ mal → 4 A Reunião de Condomínio

Finais: O Palco Principal        → bem: A Música Certa · mal: A Suíte de Quatro Horas (Carlos) ou O Décimo Primeiro Bis (Virna)
        Acabou a Luz             → bem: Mil Lanternas · mal: O Show no Escuro
        A Reunião de Condomínio  → bem: Aprovado por Unanimidade · mal: O Prédio Inteiro Canta
```

**A Plateia** é a regra desta campanha: um medidor na linha do meio. Cada Truque ativado e cada golpe que tira Paciência puxa a plateia 1 passo (são 3 para cada lado). Quem começa o turno com ela toda do seu lado ganha um **bis**: escolhe 1 Truque do próprio Cemitério e põe na mão, e ela volta para o meio. Nos outros duelos as cartas da campanha funcionam sem o medidor.

| Capítulo | Acontecimento |
| --- | --- |
| Ensaio na Garagem | O Vizinho Bate na Parede: o Personagem mais forte em ataque de cada lado vai para a defesa |
| A Passagem de Som | O Paulo Achou o Cabo: o último Truque do Cemitério de cada um volta para a mão |
| A Van da Turnê | A Van Fez a Curva: cada um passa 1 carta sorteada da mão para o outro |
| O Camarim | O Retoque da Maquiagem: cada lado recupera 200 por Personagem para cima |
| O Bar da Tia Rosely | A Comanda Chegou: cada lado perde 150 por Personagem no campo |
| A Gravadora do Good End | Assina Aqui, Por Favor: cada um escolhe 1 das 3 cartas do topo do baralho |
| O Palco Principal | Alguém Gritou "Toca Raul!": a plateia anda 2 passos para quem tem menos Paciência |
| Acabou a Luz | Apagou de Novo: todos os Personagens viram para baixo |
| A Reunião de Condomínio | O Síndico de Roupão: quem está com a plateia perde 300 por passo |

| Duelista | Habilidade |
| --- | --- |
| Carlos do bem (Tecladista Erudito) | Direto no Refrão: recupera 1 Truque do Cemitério e puxa a plateia |
| Virna do bem (Voz Principal) | Agora Só Vocês!: puxa a plateia 2 passos e recupera 800 |
| Carlos do mal (Maestro da Suíte sem Fim) | Pausa para Explicação: no próximo turno o adversário não usa Truques |
| Virna do mal (Diva do Bis Eterno) | Eu Ouvi "Mais Uma"?: 1 Personagem ataca duas vezes |

## Jogar a história online (v176)

- Entrada: "Jogar online, Carlos e Virna" na capa do Modo História, ou a aba Online do menu do jogo. Quem cria a sala escolhe a campanha e o lado de cada um; o outro entra pelo código da sala.
- Quem criou a sala conduz as páginas (capítulo, resultado, mapa); a outra tela acompanha. O progresso online fica guardado separado do jogo contra o robô (`<chave>-online`).
- As regras são as mesmas; todos precisam da mesma versão do jogo. Teste: `node ferramentas/online_teste.js 1 2 0 20 historia:musica`.

## Como o duelo da história funciona (feito em 19/12/2026)

- **Tela própria:** `historia/index.html` é a tela inicial do modo história (capa, escolha dos lados, capítulos, resultado e finais). Lá dentro, o duelo é a mesa de sempre (`jogo/`).
- **O caminho:** o botão "Duelar" monta o duelo do capítulo, guarda em `sessionStorage` (`duelo-historia-duelo`) e abre `jogo/?historia`. A mesa lê isso, joga Carlos contra Virna e, no fim, grava quem venceu (`duelo-historia-resultado`) e mostra "Continuar a história". A campanha lê o resultado e segue pelo caminho do vencedor.
- **Quem joga:** você escolhe com quem joga (Carlos ou Virna); o outro lado é o robô ou, na sala online, a outra pessoa.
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

O baralho de um duelo = a base do lado + as cartas do protagonista (pelo nome) + o **chefe** do protagonista (do capítulo 3 em diante) + o **reforço** do capítulo + tudo o que esse lado **ganhou** nos capítulos anteriores. Assim os dois crescem juntos ao longo da história. Na tela do capítulo, "Ver os baralhos" mostra tudo (✦ = novas do capítulo), e passar o mouse num nome mostra a carta inteira ao lado.

**Metade do baralho é sorteada (v166).** Cada lado tem um núcleo fixo e três listas grandes (`sorteio`: `pessoas`, `truques` e `indiretas`), de onde saem cartas diferentes a cada duelo. O sorteio usa a semente da campanha (`E.semente`), então a página mostra o mesmo baralho que vai para a mesa; "Duelar de novo" sorteia outro. Em cada baralho entram de 9 a 17 cartas diferentes das do duelo anterior.

**Cartas da v166** (90 no total: 68 no reino e 22 na nave), com efeitos em `jogo/regras-historia.js`:
- **Indiretas:** eram 23, e 8 delas só paravam o ataque ou destruíam quem atacou. Agora são 55, com 37 efeitos diferentes: mudar o alvo do golpe, copiar a compra do adversário, devolver o dano, trocar cura por dano, cair junto, esquecer o efeito, sortear no dado, cobrar pedágio por ataque, criar fichas, trocar cartas da mão e outros.
- **Truques:** moeda, dado, barril que passa de colo em colo e estoura, escolher 1 de 3 cartas, escolher 1 de 2 efeitos, fichas (lhaminhas, guardinhas, drones), cópia, queda de braço e capas que mudam o ataque.
- **Personagens:** 10 pessoas que faltavam, mais versões novas de quem já estava no jogo.
- **Medalhinhas:** a carta do campo mostra o que está valendo nela (presa, sem efeito, pavio aceso, turnos que faltam). O texto completo aparece no painel da esquerda.
- **Robô:** baixa 1 ou 2 cartas por turno, no máximo 2 ou 3 viradas ao mesmo tempo, e responde só quando vale a pena. Antes enchia a fileira.

**Cartas novas** (`jogo/cartas-historia.js`, 17): os 4 chefes (Carlos Guardião da Senha e Virna Luz do Santuário no bem; Carlos Arquimago Proibido e Virna Feiticeira da Coroa Partida no mal), Pedro Sentinela, Milena Batedora, Guarda da Coroa, o Pergaminho da Senha (Lugar: compra 1 por turno), Oração da Clériga (traz do Cemitério para o campo), Vassourada da Tia Rosely (destrói a fila de trás), Bênção da Guilda, Muralha da Guilda, Portal de Volta para Casa, Ritual da Senha, Rugido do Dragão, Feitiço da Coroa e Cela da Masmorra. Dois efeitos novos no motor: `reviver` e `destruirFundoAdv`.

**Equilíbrio:** `node ferramentas/historia_teste.js 300 Carlos espaco` (ou `Virna`, ou `fantasia`, e no fim o nome de um capítulo) roda 300 duelos robô contra robô em cada capítulo e mostra quantas vezes cada lado venceu; leva poucos segundos. Com menos de 200 duelos o resultado varia demais para decidir alguma coisa. Em 24/12/2026 (v166), com 1000 duelos por capítulo, o bem vence de 45% a 64% nas duas campanhas, com qualquer um dos dois do lado do bem.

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
3. ~~**Duelo de verdade entre os dois:** online.~~ Feito na v176.
4. ~~**Efeitos de história na mesa:** fala dos personagens no começo e no fim do duelo, entrada especial dos chefes.~~ Feito na v161.
5. **Mais campanhas:** a do Espaço entrou na v164, com artes provisórias (os pedidos definitivos estão na PARTE 11 de `acervo/PROMPTS-HISTORIA.txt`). A da Música entrou na v178, já com artes definitivas (PARTE 16).

## A quarta era: "O Último Pudim" (Russópolis, v180, 27/12/2026)

Num futuro distante, Russópolis só come pílula, e o último pudim do mundo mora num museu. Um dos dois é o herói de capa; o outro quer o pudim. São 9 capítulos e 6 finais, como nas outras.

- **O Sinal no Céu** é a regra desta era (`S.sinal`, bloco SINAL do `motor.js`): acende 1 luz quando um Personagem seu é destruído e quando você perde Paciência em batalha. Com as 3 acesas, no começo do seu turno você compra 1 carta, os seus Personagens ganham 400 de ATQ até o fim do turno e as luzes se apagam. Ajuda quem está perdendo.
- **Arquivos:** `historia/campanha-heroi.js`, `jogo/cartas-historia-heroi.js` (34 cartas, 1 ficha e 4 Sincros), `jogo/heroi-historia.js` (acontecimentos, habilidades, golpes e cenas) e `jogo/golpes/desenhos-heroi.js`.
- **Artes de reserva:** cada carta tem `foto: [nova, reserva]`, e cada cenário tem `reserva`. A arte nova entra sozinha quando existir. Pedidos na PARTE 18; pacote com `acervo/pacote18.py`. As artes entraram em 27/12 (`?v=246`), com as alturas em `ROSTO` e os recortes em `ROSTOS`. Os tabuleiros pintados entraram em 28/12.
- **Equilíbrio (300 duelos por capítulo e lado):** o bem vence de 45% a 70%.

## A quinta era: "O Bule Sem Fundo" (a Vila Oculta do Cafezinho, v181, 28/12/2026)

Num futuro tão distante que parece antigamente, uma vila na serra guarda um bule que nunca esvazia. O bem quer servir todo mundo. O mal quer o bule só para si: o Carlos para não dormir e terminar de ler três mil pergaminhos; a Virna porque ninguém devolve as xícaras dela.

- **Sem regra própria, de propósito:** o Carlos reclamou de efeitos que não ficam claros. Só o acontecimento muda em cada lugar.
- **Capítulos:** A Casa do Café Coado → Neblina no Bambuzal ou A Ponte de Corda → O Exame da Vila, O Mercado das Lanternas ou A Fonte Termal → O Templo dos Mil Degraus, A Cachoeira de Café ou O Ninho da Lhama Gigante. Seis finais.
- **Equilíbrio** (150 a 400 duelos por capítulo e lado): o bem vence de 43% a 64%.
- **Artes:** PARTE 19, no jogo desde 28/12 (`?v=249`), com `ROSTO` em `jogo/ninja-historia.js` e `ROSTOS` no `artes_jogo.py`. A reserva (`foto: [nova, reserva]`) só entra se faltar um arquivo.

## A sexta era: "Sorvete ou Feijão?" (O Mar de Domingo, v182, 28/12/2026)

Mais adiante ainda, o mundo virou mar, e todo mundo procura um pote de sorvete lendário. Ninguém sabe se dentro tem sorvete ou feijão. O bem quer abrir o pote na frente de todos, com uma colher para cada um. O mal quer o pote só para si: o Carlos cavando onde houver um X, a Virna trancando tudo em sete freezers.

- **Sem regra própria:** só o acontecimento muda em cada lugar.
- **Capítulos:** O Porto de Domingo → A Ilha dos Quarenta X ou A Calmaria → O Cemitério de Navios, O Jangadão ou O Recife da Música Boa → O Farol na Tempestade, A Gruta do Freezer ou O Abraço do Polvo Gigante. Seis finais.
- **Equilíbrio** (300 duelos por capítulo e lado): o bem vence de 43% a 64%.
- **Artes:** todas prontas e no jogo (28/12/2026): PARTE 20 e 21 de `acervo/PROMPTS-HISTORIA.txt`.

## A sétima era: "A Última Rede na Sombra" (O Oeste do Meio-Dia, v184, 28/12/2026)

- **Onde:** um sertão de faroeste em que é sempre meio-dia. Sobrou uma sombra só, a do último juazeiro, com uma rede armada nela. O bem quer revezar a soneca; o mal quer a rede só para si.
- **Quem é quem:** bem: Carlos, o Xerife da Soneca, ou Virna, a Vaqueira da Boa Sombra. Mal: Carlos, o Barão da Sombra, ou Virna, a Coronela do Meio-Dia.
- **Capítulos:** bodega → trem ou caatinga → rodeio, mina ou cidade fantasma → juazeiro, rua principal ou açude. Seis finais (`rodizioSoneca`, `sombraCercada`, `umaHora`, `donoDaCidade`, `choveu`, `nuvemNoBalde`).
- **Sem armas de fogo:** estilingue, laço, coco e poeira. Vale para carta, golpe e arte nova desse mundo.
- **Sem regra própria**, como a 5ª e a 6ª: os acontecimentos usam contas que já existiam (`EVENTOS` no `motor.js`).
- **Arquivos:** `historia/campanha-oeste.js`, `jogo/cartas-oeste.js` (coleção `oes*` e campanha `sol*`), `jogo/oeste-historia.js`, `jogo/golpes/desenhos-oeste.js`. O baralho Faroeste vale em todos os duelos.
- **Artes:** prontas e no jogo (PARTE 22 de `acervo/PROMPTS-HISTORIA.txt`): cartas, Sincros, 30 cenas, 16 poses, rostos, cenários e o tabuleiro.
- Textos, nomes e falas são inventados: falta o Carlos aprovar.

## A oitava era: "O Cobertor Curto" (O Inverno de Cem Domingos, v185, 28/12/2026)

- **Onde:** faz cem domingos que é inverno, porque o Sol dorme embaixo do Último Cobertor, a colcha costurada com um retalho de cada era. O bem quer dividir a colcha; o mal quer se enrolar nela sozinho.
- **Quem é quem:** bem: Carlos, o Guardião da Fogueira, ou Virna, a Costureira do Inverno. Mal: Carlos, o Conde do Casulo, ou Virna, a Imperatriz do Pé Gelado.
- **Capítulos:** cabana → lago ou trilha → iglus, bondinho ou mamute → pico, palácio ou aurora. Seis finais (`solAcordou`, `casuloPerfeito`, `palacioDerreteu`, `tronoGelado`, `colchaDoCeu`, `ceuDobrado`).
- **Sem regra própria**, como a 5ª, a 6ª e a 7ª: os acontecimentos usam contas que já existiam (`EVENTOS` no `motor.js`).
- **Arquivos:** `historia/campanha-neve.js`, `jogo/cartas-neve.js` (coleção `nev*` e campanha `frio*`), `jogo/neve-historia.js`, `jogo/golpes/desenhos-neve.js`. O baralho da neve vale em todos os duelos e aparece no menu quando todas as artes existirem.
- **Equilíbrio** (500 duelos por capítulo, dos dois lados): o bem vence de 44% a 64%.
- **Artes:** PARTE 23 de `acervo/PROMPTS-HISTORIA.txt` (`acervo/pacote23.py`), todas prontas e no jogo desde 28/12/2026.
- Textos, nomes e falas são inventados: falta o Carlos aprovar.

## A nona era: "O Primeiro Domingo" (A Idade da Segunda-Feira, v186, 29/12/2026)

- Mundo `pedra`, sem regra própria: os acontecimentos reaproveitam contas que já existiam, e só `solucou` é novo. Os cartões dos capítulos estão em `historia/campanha-pedra.js`.
- Artes na PARTE 24 de `acervo/PROMPTS-HISTORIA.txt`. Medido com 350 duelos por capítulo, dos dois lados: o bem vence de 40% a 63%.
- Textos, nomes e falas são inventados, e o Carlos aprovou em 29/12/2026.

## A décima era: "A Esponja de Ouro" (O Olimpo da Louça Suja, v187, 29/12/2026)

- Depois do primeiro almoço do mundo ninguém lavou a louça: a pilha virou um monte, e o monte virou o Olimpo. Quem segura a Esponja de Ouro decide de quem é a vez de lavar.
- Capítulos: `banquete`, `labirinto` / `lete`, `oraculo` / `corrida` / `cavalo`, `pia` / `julgamento` / `hidra`; seis finais. Sem regra própria.
- Arquivos: `historia/campanha-olimpo.js`, `jogo/cartas-olimpo.js` (`oli...` é a coleção, `louca...` é a campanha), `jogo/olimpo-historia.js`, `jogo/golpes/desenhos-olimpo.js`. Contas novas em `EVENTOS`: `esqueci`, `curvafechada`, `cavaloabriu`, `balanca` e `goteira`.
- Paródia de mitologia, sem chamar ninguém da família de deus.
- Textos, nomes e falas são inventados, e o Carlos aprovou em 01/01/2027. Artes todas prontas.
- Enquanto um cenário não está pintado, vale o `reserva` do capítulo e, nas passagens, `CAMPOS_RESERVA`.
- Equilíbrio com 1000 duelos por capítulo, dos dois lados: o bem vence de 43% a 61%.

## O portal entre as eras (v186)

- No fim de cada era, os dois ficam diante de um portal com a cara daquele mundo e o próximo lugar girando dentro. Clicar, tocar ou Enter atravessa; "Ver o tabuleiro" volta ao mapa, onde o portal também aparece pequeno, no fim do caminho.
- Desenho em `historia/portal.js`; a moldura é `jogo/ui/portal-<mundo>.webp`.

## A jornada: "A Lenda do Domingo" (v179 e v180, 27/12/2026)

As campanhas são uma lenda só, no jeito de Zelda: em toda era os dois ressurgem, um do bem e outro do mal, com uma relíquia no meio. Ordem de hoje: O Reino (a Senha), A Nave (o Controle), A Turnê (o Microfone), Russópolis (o Último Pudim), A Vila do Cafezinho (o Bule), O Mar de Domingo (o Pote de Sorvete), O Oeste do Meio-Dia (a Última Rede) e O Inverno de Cem Domingos (o Último Cobertor). Sempre cabe uma era nova no fim. O epílogo conta quem ficou com mais relíquias, com texto para empate.

- **Corrida e automática (v180):** as cenas passam sozinhas (`tocar`), e depois do duelo e da parada o caminho segue sozinho (`sozinho`). Clicar adianta; há Pausar e Pular; rolar o painel cancela a contagem. A escolha da parada e o Duelar continuam com a pessoa.

- **Caminho da tela:** título → quem é quem → cena → tabuleiro → duelo → resultado no tabuleiro → parada → próximo lugar. No fim de cada mundo, uma passagem (a fenda, "e muitas eras se passaram", de paz ou de trevas, conforme quem venceu) leva os dois ao seguinte; depois do último vem o epílogo.
- **Paradas:** entre dois capítulos há uma casa com uma escolha que vale para o próximo duelo (Paciência a mais ou uma carta na mão).
- **Sem dados:** o vilão sempre começa. O equilíbrio de cada capítulo se acerta com a Paciência a mais do vilão (`comeca`) e, na Ponte, com uma carta na mão dele (`maoInicial`).
- **Online:** quem criou a sala conduz (cenas, escolhas e passos); o outro acompanha tudo ao mesmo tempo.
- **Arquivos:** textos em `historia/jornada.js`, telas em `historia/historia.js`, estilo em `historia/tabuleiro.css`. Um mundo novo precisa de entrada em `ordem`, `mundos`, `lugar`, `casas` e `passagens`.
- **Tabuleiro pintado:** se existir o cenário largo `tab-<mundo>`, ele entra sozinho no lugar do fundo borrado.
