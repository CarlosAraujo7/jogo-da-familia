/* Duelo em Família · o texto da carta em partes (v171): QUANDO acontece, O QUE faz e a GRAÇA, que antes vinha no meio da regra
   e confundia. Lê os textos de sempre, sem mudar nenhum: textoPartes(carta) → { partes: [{ q, x }], graca: [...] }.
   Só o duelo novo usa (Modo História e mesa de 3 e 4 no computador). Conferir: node ferramentas/textos_teste.js */
(() => {
  const maiuscula = s => s.charAt(0).toUpperCase() + s.slice(1);
  const GAT = { ataque: 'Quando te atacarem', invocacao: 'Quando o adversário invocar', ativacao: 'Quando o adversário ativar uma carta', livre: 'A qualquer momento', dano: 'Quando você perder Paciência', cura: 'Quando o adversário recuperar Paciência', compra: 'Quando o adversário comprar por efeito', destruido: 'Quando um Personagem seu cair', fimTurno: 'No fim do turno do adversário' };
  const QUANDO = { entrar: 'Ao entrar', sair: 'Ao sair do campo', turno: 'No começo do seu turno', venceu: 'Ao vencer uma batalha', causou: 'Ao tirar Paciência em batalha', virar: 'Ao ser virado', defender: 'Ao ser atacado em defesa', ativar: '1 vez por turno, na sua vez', sempre: 'Enquanto estiver no campo', mao: 'Da mão, na vez do adversário', renascer: 'No começo da sua vez, do Cemitério', rapido: 'Efeito rápido, 1 vez por turno' };
  // o começo do texto que só repete o "quando"
  const COMECO = /^(ao (entrar|sair)( do campo)?|no começo d[eo] (cada )?(seu )?turno( seu)?|quando (um|o) adversário (te )?atacar( direto)?( você)?|virad[oa] no campo, quando te atacarem|quando for para o cemitério|quando for atacado em defesa|ao ser virado|1 vez por turno|uma vez por turno|fica no campo|a qualquer momento|da mão|efeito rápido \(1 vez por turno\)|enquanto ele estiver (no campo|para cima)|quando (ela|ele) (vence uma batalha|tira paciência em batalha)|quando você perder paciência|no fim do turno do adversário|rápido( \(dá para usar quando te atacarem\))?)$/i;
  const REGRA = /\d|\bcompr(e|a|am)\b|busqu|recuper|\bperde|\bperca|ganh|\bmand(e|a) |de volta|volta para|\bvolta do|anule|anulad|descart|destru|invoc|escolh|\btrag(a|am)\b|\btraz\b|ataqu|\batac|ativ(ar|e|ou)\b|cemitério|defesa|\bdef\b|\batq\b|vira(m|do|dos)? para|efeito|do baralho|no baralho|sacrif|casamento|\bmão\b|fusão|dobro|dobra|metade|junte|gaste|combustível|termostato|controle|mesmo|equipe|escudo|copi|preso|presa|fichas?\b|todos os|cemit|troque|troca|devolv|crescendo|respond|estrelas|para o campo|no seu campo|paciência|veja|role|pague|jogue|topo/i;
  const GRACA = [/^\(?no xingamento/, /^a carta demorou/i, /a chapa ganhou!?$/i, /^chegou a conta/i, /^a carta de recomendação/i, /era só uma fase/i, /^dói gastar/i, /tem calourada$/i, /pode trazer mais!?$/i, /a conta chega/i, /^é proibido/i, /^por que você fez/i, /^eu estou nervoso/i, /^presente bom/i, /^quem mexe na senha/i, /^ninguém sai da rede/i, /^citou a/i, /^deixou a/i, /^leu a/i, /^levou um/i, /^esqueceu uma/i, /quando ele chegou, já/i, /^saiu do dentista/i, /^bom para fazer sincro/i, /^respondeu na hora/i, /^o copiloto/i, /^os recrutas/i, /^cobrou/i, /mesmas perguntas/i, /^a carruagem/i, /^a lhama passa/i, /^o Milimóvel/i, /^todo mundo parou/i, /^acharam/i, /^trouxeram/i, /^passou/i, /^filmando/i, /^no ar$/i, /^a plateia/i, /^os meteoros/i, /^a escotilha/i, /^tudo apagou/i, /^ele vê o filtro/i, /^"e o namoro/i, /^ele trava/i, /^de tanto nojo/i, /^o Cavaleiro Negro/i, /^o baú/i, /^o golpe bate/i, /^a grade cai$/i, /comer ele sabe/i, /já tinham avisado/i, /^o escudo segura/i, /^o adversário virou/i];
  // frases que são regra mesmo sem número nem verbo de regra
  const SIM = /vai junto|não acontece nada|crescendo|as viradas|empate|amarrad|serve no seu|passa a lutar|ele volta$|dá para usar/i;
  const soGraca = s => SIM.test(s) ? false :  GRACA.some(r => r.test(s.trim().replace(/[.!?]+$/, ''))) || !REGRA.test(s.replace(/"[^"]*"/g, ''));
  // corta em frases e no "dois-pontos", sem cortar dentro de aspas nem de parênteses
  function pedacos(t) {
    const L = []; let a = '', asp = false, par = 0;
    for (let i = 0; i < t.length; i++) {
      const c = t[i]; a += c; if (c === '"') asp = !asp; if (c === '(') par++; if (c === ')') par--;
      const fimFrase = /[.!?:]/.test(c) || (c === '"' && !asp && /[.!?]/.test(t[i - 1] || ''));
      if (fimFrase && !asp && par <= 0 && (i + 1 >= t.length || t[i + 1] === ' ')) { L.push(a.trim()); a = ''; }
    }
    if (a.trim()) L.push(a.trim());
    return L;
  }
  function separa(texto, q) {
    const regra = [], graca = []; let quando = q;
    const P = pedacos(String(texto || ''));
    P.forEach((s, i) => {
      const nu = s.replace(/[:.!]+$/, '');
      if (COMECO.test(nu)) return;
      if (/^em todo turno seu/i.test(nu) && s.endsWith(':')) { regra.push('Em todo turno seu:'); const d = nu.replace(/^em todo turno seu,? ?/i, ''); if (d) graca.push(maiuscula(d) + '.'); return; }
      const m = i === 0 && s.endsWith(':') && /^((quando|a cada|em todo|no fim|depois de|no começo)[^:]*):$/i.exec(s); // "Quando um adversário Invocar um Personagem com 1500 ou mais de ATQ:"
      if (m) { quando = maiuscula(m[1]); return; }
      if (soGraca(s)) { graca.push(maiuscula(/^\(/.test(nu) ? nu.replace(/^\(|\)$/g, '') : nu) + (/[!?"…]$/.test(s.replace(/:$/, '')) ? '' : '.')); return; }
      // a graça depois da regra: "(a ressaca)", "(ninguém foi convidado)"
      let x = s.replace(/ ?\(([^)]*)\)/g, (t, d) => /você ativa/.test(d) ? '' : soGraca(d) ? (graca.push(maiuscula(d) + '.'), '') : t);
      regra.push(maiuscula(x));
    });
    return { q: quando, x: regra.join(' ').replace(/(Em todo turno seu: )(.)/, (t, a, l) => a + l.toLowerCase()).replace(/:$/, '.').replace(/: ([A-ZÀ-Ú])/g, ': $1'), graca };
  }
  // textos em que a regra e a graça estão na mesma frase: aqui, já separados
  const ATQ = 'Quando te atacarem', INV = 'Quando um adversário invocar um Personagem';
  const MAO = {
    filtroPanico: [[INV, 'Ele volta para a mão do dono.'], 'Viu o filtro e se assustou.'],
    fantEsfinge: [[INV, 'Ele volta para a mão do dono.'], '"e o namoro?". Ele trava e não sabe responder.'],
    fantBauFalso: [[ATQ, 'Esta carta entra no campo como Personagem (ATQ 1000, DEF 1800) e recebe o golpe.'], 'O baú abre a boca.'],
    histMuralha: [[ATQ, 'O dano desta batalha vira Paciência para você.'], 'O golpe bate na muralha.'],
    histSilencio: [['Rápido', 'O adversário não pode usar Truques no próximo turno dele (ou no resto deste, se for a vez dele).']],
    rodizio: [['Fica no campo', 'Em todo turno seu: compre 1 carta e perca 300 de Paciência. O Caíque ganha 500 de ATQ.'], 'Pode trazer mais! A conta chega, mas comer ele sabe.'],
    histCaraCoroa: [['Ao ativar', 'Jogue a moeda.'], ['Cara', 'O Personagem mais forte do adversário vai para o Cemitério. Se não tiver ninguém, ele perde 1000 de Paciência.'], ['Coroa', 'Você perde 500 de Paciência.']],
    histDado: [[ATQ, 'Role 1 dado.'], ['1', 'Nada acontece.'], ['2 ou 3', 'O atacante perde metade do ATQ.'], ['4 ou 5', 'O ataque para.'], ['6', 'O ataque para, e metade do golpe volta nele.']],
    histErrou: [[ATQ, 'O golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.']],
    naveRota: [[ATQ, 'O golpe vai para outro Personagem do próprio adversário. Se ele só tiver esse, o ataque para.']],
    histBarril: [['Ao ativar', 'Escolha 1 Personagem do adversário. No fim do próximo turno dele, ele vai para o Cemitério e o dono perde 500 de Paciência.'], 'O barril estoura.'],
    navePanela: [['Ao ativar', 'Escolha 1 Personagem do adversário. No fim do próximo turno dele, ele vai para o Cemitério e o dono perde 500 de Paciência.'], 'A panela estoura.'],
    histGrupo: [['Ao ativar', 'Compre 1 carta. Com dois dos quatro (Carlos, Virna, Pedro ou Milena) para cima no seu campo, compre 2.']],
    espCarlosBuraco: [['Ao entrar', 'Se você tiver 2 de Combustível, gaste 2: o Personagem mais forte dos adversários vai para o Cemitério.'], ['Enquanto estiver no campo', 'Com a Virna no seu campo, ganha 500 de ATQ e DEF.'], 'O buraco negro puxa.'],
    lixo: [['Quando um adversário ativar um Truque ou Indireta', 'Anule a ativação. A carta volta para a mão dele, e ele perde 400 de Paciência.'], 'É proibido jogar lixo no lixo.'],
  };
  for (const [id, L] of Object.entries(MAO)) { const c = (window.CARTAS || {})[id]; const t = c && (c.naHistoria || c); if (t) { t.resumo = L.filter(Array.isArray).map(([q, x]) => ({ q, x })); t.resumoG = L.filter(x => typeof x === 'string'); } }
  window.textoPartes = function (c, habs) {
    const partes = [], graca = [];
    const poe = r => { if (r.x) partes.push({ q: r.q, x: r.x }); graca.push(...r.graca); };
    if (c.resumo) { partes.push(...c.resumo); graca.push(...(c.resumoG || [])); }
    else if (c.tipo === 'parente') for (const h of habs || [].concat(c.hab || [])) poe(separa(h.texto, h.quando === 'rapido' && h.gatilho && h.gatilho !== 'livre' ? `Efeito rápido · ${GAT[h.gatilho].toLowerCase()}` : QUANDO[h.quando] || ''));
    else poe(separa(c.efeito, c.tipo === 'indireta' ? GAT[c.gatilho] || '' : c.sub === 'lugar' || c.sub === 'continua' ? 'Fica no campo' : c.sub === 'equip' ? 'Equipamento' : c.sub === 'rapida' ? 'Rápido' : 'Ao ativar'));
    return { partes, graca };
  };
  // em HTML, com os números e quem o texto cita em destaque. nomes: os que a carta procura ou fortalece
  const limpa = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  window.textoHtml = function (c, habs) {
    const T = window.textoPartes(c, habs), N = [...new Set((window.Baralhos ? window.Baralhos.pede(c.id, { mesa: true }) : []).flatMap(p => p.cita || []))].sort((a, b) => b.length - a.length);
    const RN = N.length ? new RegExp(`(^|[^\\p{L}])(${N.map(x => limpa(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})(?!\\p{L})`, 'gu') : null;
    const realce = s => { let h = limpa(s).replace(/([+−-]?\d+(?: ou \d+)?(?: (?:cartas?|Personagens?|turnos?|estrelas?|Truques?|fichas?|de (?:ATQ e DEF|ATQ|DEF|Paciência|Combustível)|graus|nível|níveis))?)(?!\d|;)/g, '<b class="tn">$1</b>'); if (RN) h = h.replace(RN, '$1<b class="tc">$2</b>'); return h; };
    return T.partes.map(p => `<span class="tp">${p.q ? `<b class="tq">${limpa(p.q)}</b> ` : ''}${realce(p.x)}</span>`).join('') + (T.graca.length ? `<i class="tg">${limpa(T.graca.join(' '))}</i>` : '');
  };
  /* v177 · com 3 ou 4 pessoas na mesa, "o adversário" precisa dizer quem é: um à sua escolha, cada um deles, ou quem está com
     mais Paciência (é nele que caem os efeitos sem alvo). Muda só a carta daquele duelo, nunca a original. */
  const NA_FRENTE = new Set(['espiarMao', 'amigoSecreto', 'calar', 'dividir', 'caraCoroa']), CADA = new Set(['danoTodos', 'flechas', 'cobranca', 'cem', 'ondaCalor', 'hiperespaco', 'descartarAdv']);
  function paraMesa(t, h) {
    if (!t || !/advers|dos dois lados|os dois compram|dá para o outro/i.test(t)) return t;
    const frente = 'o adversário com mais Paciência', fx = [h.fx, ...[].concat(h.mais || []).map(x => x.fx)];
    const T = [
      [/Cada um escolhe 1 carta da própria mão e dá para o outro\. Depois, os dois compram 1 carta/, `Você e ${frente} escolhem 1 carta da própria mão e trocam. Depois, os dois compram 1 carta`],
      [/No próximo turno do adversário, ninguém dele ataca/, 'No próximo turno de cada adversário, ninguém dele ataca'],
      [/No turno do adversário, ele só pode atacar esse/, 'Até a sua próxima vez, quem atacar você só pode atacar esse'],
      [/o adversário só pode atacar /, 'quem atacar você só pode atacar '],
      [/o adversário não pode responder/, 'ninguém pode responder'],
      [/dos dois lados/g, 'de todo mundo'], [/no seu e no do adversário/, 'no de qualquer pessoa'],
      [/no fim do turno do adversário/i, 'No fim do turno de um adversário'],
      [/\bna vez do adversário/g, 'na vez dos outros'],
      [/por (\d) turnos (dele|do adversário)/, 'por $1 turnos dos adversários'],
      [/([Qq])uando (o|um) adversário/g, '$1uando um adversário'],
      [/ou mais dele ataca/, 'ou mais dos adversários ataca'],
      [/ perca? Paciência: o adversário perde/i, ' perder Paciência: quem causou perde'],
      [/([Oo])s Personagens do adversário/g, '$1s Personagens dos adversários'],
      [/fila de trás do adversário/g, 'fila de trás dos adversários'],
      [/Cemitério do adversário/g, 'Cemitério dos adversários'],
      [/[Oo] Personagem mais forte do adversário/g, m => m[0] + (NA_FRENTE.has(h.fx) ? ` Personagem mais forte d${frente}` : ' Personagem mais forte dos adversários')],
      [/do Personagem mais forte do adversário/g, 'do Personagem mais forte dos adversários'],
      [/\bPersonagem((?: para cima| de nível 4 ou menos)?) do adversário/g, 'Personagem$1 de um adversário'],
    ];
    for (const [a, b] of T) t = t.replace(a, b);
    if (fx.includes('atropelar')) return t.replace(/O adversário perde a metade/, 'O dono de quem caiu perde a metade').replace('do ATQ de quem caiu', 'do ATQ dele');
    if (fx.includes('troco')) return t.replace(/o adversário perde a mesma/i, 'quem causou perde a mesma');
    if (fx.some(f => NA_FRENTE.has(f))) return t.replace(/([Oo]) adversário(?! com)/g, (m, o) => o + frente.slice(1)).replace(/\bdo adversário(?! com)/g, 'd' + frente);
    if (fx.some(f => CADA.has(f))) t = t.replace(/\bO adversário/g, 'Cada adversário').replace(/\bo adversário/g, 'cada adversário').replace(/carta na mão dele/, 'carta na própria mão');
    else if (h.alvo === 'jogadorAdv') t = t.replace(/\bO adversário/g, '1 adversário à sua escolha').replace(/\bo adversário/g, '1 adversário à sua escolha');
    return t;
  }
  window.textoMesa = c => {
    if (c.efeito) c.efeito = paraMesa(c.efeito, c);
    if (c.resumo) c.resumo = c.resumo.map(r => ({ q: paraMesa(r.q, c), x: paraMesa(r.x, c) }));
    for (const k of ['hab', 'habHist']) if (c[k]) { const L = [].concat(c[k]).map(h => (h.texto ? { ...h, texto: paraMesa(h.texto, h) } : h)); c[k] = Array.isArray(c[k]) ? L : L[0]; }
    return c;
  };
})();
