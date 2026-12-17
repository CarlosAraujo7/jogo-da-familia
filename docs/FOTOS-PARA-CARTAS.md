# Fotos para as cartas de história

Algumas cartas nascem de uma **história**, e não de uma foto. Por exemplo, a "Antonio Epifany" é sobre a comanda do jantar, mas não existe foto da comanda. Essas cartas já estão no jogo, marcadas com `precisaFoto: true` em `jogo/cartas.js`. Enquanto a arte não chega, elas aparecem com um emoji.

Este arquivo diz que foto procurar (ou tirar) para cada uma. Aqui só vão apelidos: a tabela que liga apelido e nome real fica fora do repositório.

## Como a arte de uma carta de história é montada

A arte não é chute. O prompt junta **quem** (uma foto que já existe da pessoa) com **o contexto da história**, que sai das respostas da família. Exemplo: a Milena tem um carro preto e já existe foto dela. Então o prompt da "Milimóvel Estressado" diz: "esta é a Milena; coloque ela dirigindo um carro preto, o Milimóvel, estressada no trânsito".

Para cada carta, o Claude pergunta o que falta (cor do carro, como é a lanchonete, como é o chaveiro…) e monta o prompt com a foto de referência certa. A arte se chama `carta-<código>` (por exemplo, `carta-milimovel`).

No `jogo/cartas.js`, o campo `foto` pode ser uma lista, como `['carta-grupo-chaves', '54']`. O jogo usa a primeira arte que existir no aparelho. Na galeria (botão "Ver todas as cartas" na tela inicial, ou `jogo/#cartas`), os filtros **Sem arte** e **Precisa foto** mostram o que ainda falta.

## Lugares

Os Lugares (o "campo" de cada partida) podem ser lugares reais da vida dos quatro: um campus, um bairro, uma loja, uma cidade. Para cada um, basta **uma foto do lugar** (pode ser da internet ou do Street View) e, se quiser, uma foto de quem aparece lá. O Gemini redesenha o lugar no estilo das cartas. A lista de lugares fica fora do repositório, junto do acervo.

## Como mandar

1. **Uma foto da pessoa** com o rosto bem visível, de frente, com boa luz. Dessa foto o Gemini tira o rosto.
2. **Uma foto do objeto ou do lugar da história**, se tiver: a comanda, o chaveiro, a lanchonete, o carro. Ela é opcional, mas deixa a arte muito mais fiel.
3. **Foto encenada vale!** Se a cena nunca foi fotografada, dá para refazer: a Virna fazendo cara de nojo, a Milena brava no volante. Pode exagerar na cara.
4. Mande no chat do Claude, com um nome de arquivo que descreva a foto, do mesmo jeito das outras ("milena dirigindo brava.jpeg"). Print de Instagram também serve, porque a barra do celular é cortada.
5. Se a foto tiver mais gente, diga quem é quem. A pessoa da carta vira um recorte (`NNN-apelido.jpg`) com arte própria.

Com as duas fotos, o prompt da arte manda usar o **rosto** da primeira e o **objeto** da segunda na mesma cena.

## Fotos que faltam

| Carta | Foto da pessoa | Foto do objeto ou da cena (opcional) |
|---|---|---|
| Antonio Epifany | O Pedro num restaurante ou jantando (hoje usa provisoriamente a foto 49) | A comanda escrita "Antonio Epifany", ou qualquer comanda para servir de modelo |
| Good End, o Orientador Pai | O orientador do mestrado, de preferência com o Carlos no congresso de Belo Horizonte | O crachá ou o pôster do congresso |
| Marmita pro Mendigo | O Tio Zenê na lanchonete, perto do balcão | Uma marmita de alumínio ou de isopor |
| O Quartinho Secreto | O Tio Zenê e a Tia Rosely, de preferência numa foto antiga | Uma locadora antiga, prateleira de DVDs ou fitas |
| O Tapuru | A Virna com cara de nojo (pode ser encenada) | Nenhuma: o tapuru é desenhado fofo |
| Milimóvel Estressado | A Milena no volante do Milimóvel, com cara brava (pode ser encenada) | O Milimóvel por fora |
| Dava Para Vender | A Tia Anamary | O caça-palavras religioso que o Carlos fez |
| O Batman nos Vingadores | Ninguém da família precisa aparecer | O chaveiro do Batman na chave de casa e, se der, a vendinha da rua |

## Outras histórias que podem virar carta com uma foto nova

- **Grande Amor:** os dois se chamando de "grande amor". Hoje a carta usa a foto da praia (48).
- **Time iPhone x time Xiaomi:** a Virna e a Milena com o iPhone, e o Carlos e o Pedro com o Xiaomi. Pode virar um Lugar.
- **A família grudada:** uma foto de muita gente da família junta.
- **O Pedro no forró:** o Pedro dançando forró.

## Ainda sem carta, esperando a família dizer se pode zoar

Estes assuntos são contexto, não piada (veja o `CLAUDE.md`): saúde, vícios, brigas de família e parecidos. Ficaram de fora até a família dizer se e como pode zoar:

- os dramas de madrugada;
- os assuntos dos pais;
- as histórias de hospital;
- o primo músico (o "Plácido Júnior");
- o dinheiro da faculdade de Medicina da Camélia.
