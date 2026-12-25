# Coletânea · Histórias da Família

O primeiro passo do nosso jogo de cartas da família: **juntar o máximo de histórias, pessoas e fotos**. Depois, com tudo reunido, a gente transforma esse material em cartas.

**Endereço:** fora do ar desde 25/12/2026, a pedido do Carlos.

## Como usar (para a família)

- **Sem login.** Na primeira vez você escolhe o seu nome, e ele aparece ao lado do que você escrever.
- **4 abas:**
  - 📖 **Histórias:** um bloco de texto livre. Escreva do jeito que vier; a primeira linha vira o título na lista.
  - 👤 **Pessoas:** o nome e um texto livre (quem é na família, características, personalidade).
  - 📷 **Fotos:** fotos, prints, áudios e vídeos.
  - ❓ **Perguntas:** mais de 160 perguntas rápidas, com opções para tocar (e "Outro" para escrever), para o Carlos, a Virna, o Pedro e a Milena. Salva sozinho. Cada um escolhe quem é e só vê as próprias respostas. As perguntas ficam em `coletanea/perguntas.js`.
- **🎙️ Prefere falar?** Toque em **Falar em vez de digitar** e vá contando: o texto vai sendo escrito na hora, enquanto você fala. Quando você faz uma pausa, entra um ponto final. Toque em **Parar**, confira e salve. Isso usa o reconhecimento de voz do próprio celular (Chrome no Android, Safari no iPhone). Em navegadores que não têm, o microfone do teclado do celular faz a mesma coisa.
- O que os outros escrevem aparece sozinho, em até 20 segundos.
- Apagou sem querer? ⚙️ → **Lixeira** → Recuperar.

## Onde ficam os dados

- **Textos:** numa **Planilha Google** do Carlos (uma aba por tipo e uma coluna por pergunta).
- **Fotos e áudios:** na pasta **"Jogo da Família - Coletânea"** do Google Drive dele.
- **Para levar tudo para criar as cartas:** ⚙️ → **Baixar uma cópia de tudo (.json)**. Também dá para usar a própria planilha.

Os documentos em `docs/` (regras e lore) são um primeiro rascunho do jogo, para a fase das cartas.

## Mesa de teste do jogo

**Endereço:** fora do ar desde 25/12/2026; o jogo roda só no computador do Carlos (`Jogar.bat`).

Um primeiro protótipo da tela do duelo, para o celular em pé: você contra 1 a 3 pessoas da família, que jogam sozinhas. Serve para testar a mão, o campo, o turno, as respostas fora da vez (cartas viradas que a gente ativa no turno dos outros) e as animações. **As cartas ainda são de mentira** (`jogo/cartas.js`). As cartas de verdade vão sair das histórias da Coletânea. Na tela inicial dá para mudar as opções: quantas cartas na mão, quantas compra, quantas jogadas por turno (como no Monopoly Deal) etc.

---

## Instalação do servidor (só o Carlos, uma vez)

O site fica no GitHub Pages. Os dados, num script do Google na sua conta.

### 1. Criar o script

1. Entre em <https://script.google.com> e clique em **Novo projeto**.
2. Apague o código de exemplo, cole **todo** o arquivo [`backend/Code.gs`](backend/Code.gs) e salve (Ctrl+S).
3. *(Recomendado)* Na linha `const CODIGO_FAMILIA = '';`, coloque um código entre as aspas (ex.: `'pave-do-tio'`). Cada aparelho pede esse código **uma vez só**. Sem ele, qualquer um que descubra o endereço do servidor consegue ver as fotos.
4. Na barra do topo, ao lado de "Depurar", tem uma lista com o nome das funções. Escolha **configurar** e clique em **▶ Executar**.
   - Vai aparecer "Autorização necessária". Clique em **Revisar permissões**, escolha sua conta, depois **Avançado** e **Acessar … (não seguro)**. Clique em **Permitir**. É normal: o script é seu.
   - Embaixo aparece o "Registro de execução", com os links da planilha e da pasta criadas no seu Drive.

### 2. A chave do Gemini (opcional, não é mais usada)

O ditado agora é feito pelo próprio celular, então este passo pode ser pulado. Ele fica aqui caso a gente volte a transcrever áudios prontos.

1. Pegue a chave em <https://aistudio.google.com/apikey> (**Criar chave de API**).
2. No Apps Script, clique na **engrenagem ⚙️ (Configurações do projeto)**, na barra da esquerda.
3. Desça até **Propriedades do script** e clique em **Adicionar propriedade do script**. Nome: `GEMINI_API_KEY`. Valor: a chave. Clique em **Salvar propriedades do script**.
4. Volte ao editor (ícone `< >` na esquerda), escolha **testarGemini** na lista de funções e clique em **▶ Executar**. Ele pede mais uma permissão. No registro, os modelos devem aparecer com `OK`.

A chave fica só no Google e **nunca vai para o site** (o repositório do GitHub é público).

**Rodízio de modelos:** a lista fica em `MODELOS_GEMINI`, no topo do código. Cada áudio começa por um modelo diferente da lista, e se um falhar, o servidor tenta o próximo.

### 3. Publicar e pegar a URL `/exec`

1. No canto superior direito do Apps Script, clique no botão azul **Implantar** → **Nova implantação**.
2. Ao lado de "Selecionar tipo", clique na **engrenagem ⚙️** e escolha **App da Web**.
3. Preencha:
   - **Executar como:** Eu (seu e-mail)
   - **Quem pode acessar:** Qualquer pessoa
4. Clique em **Implantar**. A janela seguinte mostra a **"URL do app da Web"**, que começa com `https://script.google.com/macros/s/` e **termina em `/exec`**. Clique em **Copiar**.
5. Perdeu a janela? Use **Implantar** → **Gerenciar implantações**: a URL aparece lá.

Cole essa URL em `API_URL`, no arquivo [`coletanea/config.js`](coletanea/config.js), e envie para o GitHub.

### Quando o `Code.gs` mudar

Cole o código novo e salve. Depois vá em **Implantar** → **Gerenciar implantações** → ✏️ (editar) → Versão: **Nova versão** → **Implantar**. A URL continua a mesma.

---

## Mudar as perguntas

As perguntas de cada aba ficam em [`coletanea/schema.js`](coletanea/schema.js). Para acrescentar ou mudar uma pergunta, é só editar ali. A planilha ganha a coluna nova sozinha.
