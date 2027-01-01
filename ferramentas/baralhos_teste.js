/* Confere se os baralhos fazem sentido: monta muitos e conta as cartas que pedem algo que o baralho não tem.
   Uso: node ferramentas/baralhos_teste.js [quantos] */
'use strict';
const path = require('path'), R = f => { try { require(path.join(__dirname, '..', f)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; } };
globalThis.window = globalThis;
['artes/lista.js', 'cartas.js', 'cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-historia-musica.js', 'cartas-temas.js', 'cartas-historia-heroi.js', 'cartas-historia-ninja.js', 'cartas-mar.js', 'cartas-oeste.js', 'cartas-neve.js', 'cartas-pedra.js', 'cartas-olimpo.js', 'cartas-mesa.js', 'baralhos.js'].forEach(f => R('jogo/' + f));
const sorteado = globalThis.montarBaralho, n = +(process.argv[2] || 60);
const soma = (T, F) => { for (const f of F) { const k = `${CARTAS[f.id].nome} (${f.o}: tem ${f.tem})`; T[k] = (T[k] || 0) + 1; } };
const mostra = (rot, a, b, T) => console.log(`${rot}: ${(a / n).toFixed(1)} pedidos sem resposta por baralho antes, ${(b / n).toFixed(1)} depois${b ? '\n   ' + Object.entries(T).sort((x, y) => y[1] - x[1]).slice(0, 8).map(x => `${x[1]}x ${x[0]}`).join('\n   ') : ''}`);
for (const m of Object.keys(MUNDOS)) {
  let a = 0, b = 0; const T = {}, tipos = [0, 0, 0];
  for (let k = 0; k < n; k++) { const L = baralhoDoMundo(m, 40); a += Baralhos.falhas(L, { mesa: true }).length; const N = comDuplas(L, m), F = Baralhos.falhas(N, { mesa: true }); b += F.length; soma(T, F); if (N.length !== L.length) throw Error('tamanho mudou'); for (const id of N) tipos[CARTAS[id].tipo === 'parente' ? 0 : CARTAS[id].tipo === 'truque' ? 1 : 2]++; const c = {}; for (const id of N) if ((c[id] = (c[id] || 0) + 1) > 2) throw Error('3 cópias de ' + id); }
  mostra(MUNDOS[m] + ` (${tipos.map(x => (x / n).toFixed(0)).join('/')})`, a, b, T);
}
{ // v172: a Mistura (todos os mundos juntos)
  let b = 0, pior = 99, ext = 0; const T = {}, M = {};
  for (let k = 0; k < n; k++) {
    const L = baralhoMistura(40), F = Baralhos.falhas(L, { mesa: true }); b += F.length; soma(T, F); ext += L.extra.length; if (L.length !== 40 || L.some(x => !CARTAS[x])) throw Error('Mistura com carta errada');
    const m = {}; L.forEach(x => { const w = CARTAS[x].mundo || 'familia'; m[w] = (m[w] || 0) + 1; M[w] = (M[w] || 0) + 1 / n; }); pior = Math.min(pior, ...Object.values(m).filter((_, i) => Object.keys(m)[i] !== 'mesa'), Object.keys(m).length < 6 ? 0 : 99);
    if (Object.values(L.reduce((o, x) => (o[x] = (o[x] || 0) + 1, o), {})).some(q => q > 2)) throw Error('mais de 2 cópias');
  }
  console.log(`Mistura: ${(b / n).toFixed(2)} pedidos sem resposta por baralho; ${(ext / n).toFixed(0)} no baralho extra; mundo com menos cartas: ${pior}; média por mundo: ${Object.entries(M).map(([w, q]) => w + ' ' + q.toFixed(0)).join(', ')}`, T);
}
R('historia/campanha.js'); R('historia/campanha-espaco.js'); R('historia/campanha-musica.js'); R('historia/campanha-heroi.js'); R('historia/campanha-ninja.js'); R('historia/campanha-mar.js'); R('historia/campanha-oeste.js'); R('historia/campanha-neve.js'); R('historia/campanha-pedra.js'); R('historia/campanha-olimpo.js');
for (const [id, K] of Object.entries(CAMPANHAS)) for (const lado of ['bem', 'mal']) for (const eu of ['Carlos', 'Virna']) { let a = 0, t = 0; const T = {}; for (const cap of Object.keys(K.capitulos)) for (let k = 0; k < 6; k++) { const L = K.montar(lado, eu, cap, [], 's' + k).todas, F = Baralhos.falhas(L, { rival: eu === 'Carlos' ? 'Virna' : 'Carlos' }); a += F.length; t++; soma(T, F); } console.log(`${id} ${lado} ${eu}: ${(a / t).toFixed(1)} por baralho · ${Object.entries(T).sort((x, y) => y[1] - x[1]).slice(0, 5).map(x => `${x[1]}/${t} ${x[0]}`).join(' · ')}`); }
