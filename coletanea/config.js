// ============================================================================
//  CONFIGURAÇÃO DO SITE
//  Este arquivo é público (fica no GitHub). NÃO coloque senhas nem a chave do
//  Gemini aqui: a chave vai no Apps Script (veja o README).
// ============================================================================
window.APP_CONFIG = {
  // URL do "App da Web" do Google Apps Script (termina em /exec).
  // Deixe vazio para usar o MODO DE TESTE (tudo fica só no aparelho).
  API_URL: 'https://script.google.com/macros/s/AKfycbwb3va4-ShcGTtwYerOk4bCFqgquLesnYFvGXU60wKA9iJo8wHXGSEjVc8o5W8LZfw4XA/exec',

  // Endereço do repositório no GitHub (para os links das regras e da lore).
  REPO_URL: 'https://github.com/CarlosAraujo7/jogo-da-familia',

  // Botões rápidos de "Quem está preenchendo?".
  JOGADORES: ['Carlos', 'Virna', 'Pedro', 'Milena'],

  // De quantos em quantos segundos o site busca o que os outros mudaram.
  POLL_SECONDS: 20,

  // Tamanho máximo de cada arquivo, em MB (igual ou menor que TAMANHO_MAXIMO_MB do Code.gs).
  MAX_UPLOAD_MB: 25,

  // Duração máxima de cada gravação de áudio, em minutos.
  MAX_AUDIO_MIN: 7,
};
