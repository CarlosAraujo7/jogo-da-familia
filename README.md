# Duelo em Família *(nome provisório)*

Um jogo de cartas estilo Yu-Gi-Oh!, para celular, satirizando a nossa família. Para 2 a 4 pessoas: **X1**, **duplas (2×2)** ou **todos contra todos**.

Este repositório tem duas coisas:

1. **Os documentos do jogo** (pasta `docs/`): regras, lore e o guia de como criar cartas.
2. **A Coletânea** (pastas `coletanea/` e `backend/`): um site sem login, feito para o celular, onde a família toda vai juntando **pessoas, histórias, lugares, ideias de carta e fotos**, inclusive **contando por áudio**, que o Gemini transcreve e organiza. Daí saem as cartas.

| Documento | O que tem |
|---|---|
| [docs/REGRAS.md](docs/REGRAS.md) | Como se joga: turno, invocação, batalha, os 3 modos, regras de quem está ganhando e perdendo. |
| [docs/LORE.md](docs/LORE.md) | O universo do jogo, o tom da zoeira, os lados da mesa, os arquétipos e os Lugares. |
| [docs/CRIANDO-CARTAS.md](docs/CRIANDO-CARTAS.md) | Como uma história vira 4 cartas, exemplos completos (Tio Josenê, Epiphany), números e quantidades. |

### Os próximos passos

1. **Agora:** instalar a Coletânea e todo mundo ir preenchendo (pessoas primeiro, depois histórias).
2. **Depois:** transformar as histórias em cartas na própria Coletânea e jogar umas partidas de teste, até impressas em papel, para ajustar as regras.
3. **Por último:** fazer as artes e o jogo de celular de verdade, com partidas online entre nós quatro. Os dados da Coletânea (planilha + backup em `.json`) viram o banco de cartas do jogo.

---

## A Coletânea

- **Sem login:** cada um escolhe o próprio nome na primeira vez, e o nome aparece ao lado do que escreveu.
- **Abas:** Pessoas · Histórias · Lugares · Cartas · Arquivos (fotos, prints, áudios, vídeos).
- **Tudo ligado:** dentro de uma pessoa aparecem as histórias, as cartas e as fotos dela. Dentro de uma história tem o botão **"Transformar em carta"**.
- **Prévia da carta ao vivo:** enquanto você preenche uma carta, ela vai sendo desenhada com a moldura do tipo (Parente, Mutreta, Indireta…).
- **🎙️ Contar por áudio:** em Pessoas, Histórias e Lugares, grave um áudio (ou use um áudio do WhatsApp). O áudio fica guardado, e o Gemini transcreve e **preenche os campos sozinho** para você conferir e salvar. Ele só preenche os campos vazios, marca as pessoas e o lugar citados, e avisa quem foi citado mas ainda não está cadastrado.
- **Sincroniza sozinho:** a cada 20 segundos (e sempre que você volta para a aba).
- **Nada se perde:** se duas pessoas editarem a mesma coisa ao mesmo tempo, o site mostra as duas versões e você escolhe. Apagar manda para a **Lixeira** (⚙️), de onde dá para recuperar.
- **Planilha legível:** os dados ficam numa Planilha Google com uma coluna por pergunta, para abrir, filtrar e copiar quando quiser.

### Experimentar antes de instalar

Abra `coletanea/index.html` por um servidor local (ou já publicado no GitHub Pages com `API_URL` vazio): ele roda em **modo de teste**, com os exemplos carregados e tudo guardado só no aparelho. A transcrição por áudio não funciona nesse modo.

---

## Instalação (cerca de 20 minutos)

A arquitetura é a mesma do sistema de acompanhamento: **site no GitHub Pages + servidor grátis no Google Apps Script**, que guarda os dados numa Planilha e os arquivos numa pasta do seu Drive.

```
 Celular  ──►  Site no GitHub Pages  ──►  Script no Google  ──┬─►  Planilha (dados)
                (só telas, sem dados)      (servidor)          ├─►  Drive (fotos e áudios)
                                                               └─►  Gemini (transcrição)
```

### Parte 1: o servidor no Google

1. Entre em <https://script.google.com> → **Novo projeto** (nome sugerido: *Coletânea Jogo da Família*).
2. Apague o código de exemplo, cole **todo o conteúdo de `backend/Code.gs`** e salve.
3. **(Recomendado) Código da família:** no topo do código, troque `const CODIGO_FAMILIA = '';` por um código só de vocês (ex.: `'pave-do-tio-2026'`). Cada aparelho pergunta esse código **uma única vez**. Sem ele, qualquer pessoa que achar o endereço do servidor (ele aparece no `config.js`, que é público) consegue ver e mexer na coletânea e nas fotos. Faça isso no editor do Google, não no arquivo do computador.
4. No menu de funções escolha **`configurar`** → **Executar**. Autorize (Revisar permissões → sua conta → Avançado → Acessar → Permitir). O registro mostra os links da planilha e da pasta criadas.
5. **Implantar → Nova implantação** → tipo **App da Web**: *Executar como:* **Eu**; *Quem pode acessar:* **Qualquer pessoa**. Copie a URL (termina em `/exec`).
6. Teste: abra a URL no navegador. Deve aparecer `{"ok":true,"servico":"coletanea-jogo-da-familia"…}`.

### Parte 2: o áudio com Gemini

A chave do Gemini fica **só no servidor do Google**, nunca no site (o repositório é público e qualquer um leria a chave lá).

1. Pegue a sua chave em <https://aistudio.google.com/apikey>.
2. No Apps Script: ⚙️ **Configurações do projeto** → **Propriedades do script** → **Adicionar propriedade**: nome `GEMINI_API_KEY`, valor = a sua chave. Salve.
3. No menu de funções escolha **`testarGemini`** → **Executar** (vai pedir uma permissão nova, para acessar serviços externos). O registro mostra quais modelos do rodízio responderam `OK`.
4. **Implantar → Gerenciar implantações → ✏️ → Versão: Nova versão → Implantar**, para o site passar a usar o código novo (a URL continua a mesma).

**Rodízio de modelos:** a lista fica em `MODELOS_GEMINI`, no topo do `Code.gs` (hoje: `gemini-3.8-flash`, `gemini-3.6-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`). Cada transcrição começa pelo próximo modelo da lista, e se um estiver sem cota ou fora do ar, o servidor tenta o seguinte. Isso espalha o uso entre as cotas gratuitas de cada modelo. Quando o Google aposentar algum, troque o nome ali (a página [Gemini deprecations](https://ai.google.dev/gemini-api/docs/deprecations) lista os aposentados) e rode `testarGemini` de novo.

**Limites:** cada áudio pode ter até 7 minutos (`MAX_AUDIO_MIN` no `config.js`). Para histórias longas, grave em partes: cada transcrição nova é acrescentada no campo "Transcrição dos áudios", sem apagar as anteriores.

### Parte 3: o site no GitHub Pages

1. Em `coletanea/config.js`, cole a URL `/exec` em `API_URL` e o endereço do repositório em `REPO_URL` (para os links das regras aparecerem no ⚙️).
2. Crie um repositório **público** no GitHub (ex.: `jogo-da-familia`) e envie **tudo, menos a pasta `backend`** (opcional: ela não tem segredo nenhum, porque o código e a chave ficam no Google).
3. **Settings → Pages → Deploy from a branch → main → / (root)**.
4. O endereço da coletânea fica: `https://SEU-USUARIO.github.io/jogo-da-familia/coletanea/`. Mande para a família (e o código da família, se você definiu um).

### Atualizar o servidor depois

Sempre que trocar o `Code.gs`: cole o novo código, salve e faça **Gerenciar implantações → ✏️ → Nova versão → Implantar**.

---

## Mudar as perguntas

Todas as perguntas de cada aba estão em [`coletanea/schema.js`](coletanea/schema.js). Para acrescentar um campo, uma opção (um novo "Lado da mesa", um novo temperamento) ou mudar um texto, é só editar ali. A planilha ganha a coluna nova sozinha.
