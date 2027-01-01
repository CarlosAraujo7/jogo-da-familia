/* Mostra como o texto de cada carta aparece no duelo novo (quando | regra ~ graça). Uso: node ferramentas/textos_teste.js [parte do nome] */
'use strict';
const path = require('path'); globalThis.window = globalThis;
for (const f of ['artes/lista.js', 'cartas.js', 'cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-historia-musica.js', 'cartas-temas.js', 'cartas-historia-heroi.js', 'cartas-historia-ninja.js', 'cartas-mar.js', 'cartas-oeste.js', 'cartas-neve.js', 'cartas-pedra.js', 'cartas-olimpo.js', 'cartas-mesa.js', 'texto-cartas.js']) { try { require(path.join(__dirname, '..', 'jogo', f)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } }
const so = (process.argv[2] || '').toLowerCase();
for (const [id, c0] of Object.entries({ ...CARTAS, ...SINCROS, ...FUSOES_MESA, ...(globalThis.FUSOES || {}) })) {
  const c = c0.naHistoria ? { ...c0, ...c0.naHistoria } : c0, T = textoPartes(c); if (so && !(id + c.nome).toLowerCase().includes(so)) continue;
  if (T.partes.length || T.graca.length) console.log(`${T.partes.length ? '' : '!! '}${id}: ${T.partes.map(p => `[${p.q}] ${p.x}`).join(' ')}${T.graca.length ? ' ~ ' + T.graca.join(' / ') : ''}`);
}
