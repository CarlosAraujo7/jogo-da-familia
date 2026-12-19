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

## Arquivos

- `historia/campanha.js`: tudo o que é da campanha, em dados. Cada capítulo tem a abertura (o texto), a regra do duelo daquele capítulo (Paciência extra, cartas que já começam no campo ou na mão, cartas a mais no baralho) e as duas saídas (`bem` e `mal`), com o texto, o próximo capítulo e a carta ganha. Os textos usam `{heroi}`, `{vilao}` (o nome) e `{Heroi}`, `{Vilao}` (o título do papel).
- `historia/index.html`: a interface da campanha. **Por enquanto** ela deixa ler a história inteira escolhendo à mão quem venceu cada duelo, para revisar o texto e os caminhos. O progresso fica salvo no navegador (`duelo-historia`).
- Os baralhos usam as cartas do mundo Fantasia que já existem. As cartas que ainda faltam (o Carlos e a Virna do lado do mal, e o Pergaminho da Senha) estão listadas em `CAMPANHAS.fantasia.NOVAS`.

## Próximos passos

1. **O Carlos revisa a história**: os textos, os caminhos e os finais. Ajustar o que não combinar com a família (lembrar: saúde, vícios e brigas são contexto, não piada).
2. **Ligar o duelo de verdade**: o botão do capítulo abre a mesa (`jogo/`) com um duelo Carlos x Virna já configurado (2 jogadores, os baralhos e as regras do capítulo) e, no fim, volta para a campanha com o resultado. Caminho sugerido: `historia/` guarda a configuração em `sessionStorage` e abre `jogo/?historia`; o `jogo.js` lê essa configuração, pula a tela inicial e, no fim do duelo, grava quem venceu e volta.
3. **Modos de jogo**: os dois no mesmo aparelho (passando a vez), online (a sala que já existe) e contra o robô (para treinar um lado).
4. **Artes novas** no Gemini: o Carlos e a Virna do mal, o Pergaminho da Senha e uma arte por capítulo (os capítulos usam as artes das cartas por enquanto).
5. **Mais campanhas** depois desta: o Espaço e a Música já têm cartas prontas.
