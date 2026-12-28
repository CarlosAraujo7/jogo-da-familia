/* A campanha da Vila Oculta do Cafezinho no Modo História ("O Bule Sem Fundo") · v181
   A cena de cada acontecimento e de cada habilidade de duelista, e o golpe de cada Personagem do mundo ninja (os da era e os do baralho).
   As cartas usam a cena do efeito (POR_FX, em magias-historia.js e cenas-novas.js). Ferramentas: GH, MH e CH.kit. */
window.NinjaHistoria = function (T) {
  'use strict';
  const { GH, MH, CH, VW, VH } = T;
  const { mix, eo, ei, eio, lim, ms, espera, soma, tinta, luz, cena, solta, PAL, GOLPES, ROSTO } = GH;
  // a altura do rosto na arte de cada um (faixa do golpe)
  Object.assign(ROSTO, { vilaCarlosInsone: 19, vilaVirnaXicaras: 25, vilaCarlosNoites: 40, vilaVirnaInventario: 35, vilaHeitorTelhado: 27, vilaCarlotinhoEspiao: 31, vilaCarlosMestre: 31, vilaVirnaBule: 18, vilaCarlosSelos: 30, vilaVirnaLanterna: 22, vilaPedroTronco: 28, vilaMilenaPipa: 18, sincVilaDupla: 40, sincVilaCoador: 40, sincVilaClones: 40, sincVilaCobranca: 32 });
  const { MAGIA, rio, vapor, poeira, gotas, treme, caixa, campo, painel, baralho, tranco, gel } = MH;
  const { mostra, linha, some, voa, chuva, cartasDe, vivos, som, mg } = CH.kit, { EV, HB } = CH, el = c => caixa(T.el(c));
  const daMesa = () => vivos().flatMap(P => cartasDe(P));
  // a xícara vai do meio da mesa para cada um
  const serve = async (o, L, l0) => { som('golpeSolta', 'voo'); await Promise.all(vivos().map((P, i) => voa(o, L, painel(P), { D: 420, l0, l1: L.U * .8, giro: 0, vira: i ? -1 : 1 }))); };

  Object.assign(EV, {
    // A Casa: a chaleira pula na chama, e sai uma xícara para cada um
    async chaleira() { const L = linha(), l = L.U * 2; som('agua'); vapor(L.x, L.y - l * .4, L.U * 1.4, '#f4ece0', ms(1200), { n: 11, a: .45, sobe: 2.2 }); mostra('bule', ms(860), t => ({ x: L.x, y: L.y - Math.abs(Math.sin(t / 70)) * L.U * .06, l: l * eo(t / ms(200)), g: Math.sin(t / 60) * .04 }), 120); await espera(ms(780)); await serve('xicarinha', L, L.U * .9); },
    // O Bambuzal: a neblina atravessa a mesa e fica um instante
    async neblina() { const D = ms(1500); mg('vento'); cena(D, (cx, t) => { const s = Math.min(1, t / ms(420)) * some(t, D, ms(480)); tinta(cx); for (let i = 0; i < 9; i++) { const x = ((i * .37 + t / D * .5) % 1.3 - .15) * VW(), y = VH() * (.12 + .095 * i), r = VW() * .24, g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(222,232,226,${.36 * s})`); g.addColorStop(1, 'rgba(222,232,226,0)'); cx.fillStyle = g; cx.fillRect(x - r, y - r, r * 2, r * 2); } }); await espera(D * .7); },
    // A Ponte: a onda passa pela mesa, uma carta depois da outra
    async balanco() { const L = linha(); som('ferro'); const A = daMesa().sort((a, b) => a.x - b.x); A.forEach((b, i) => setTimeout(() => tranco(b, 0, -L.U * .3, 520), ms(60) * i)); mostra('ponteta', ms(1150), t => ({ x: L.x, y: L.y + Math.sin(t / 110) * L.U * .16, l: L.U * 3.2 * eo(t / ms(200)), g: Math.sin(t / 150) * .07 }), 220); treme(4, 500); await espera(ms(960)); },
    // O Exame: a folha de prova desce para cada um
    async prova() { const L = linha(), l = L.U * 1.9; som('abrir'); mostra('provinha', ms(760), t => ({ x: L.x, y: mix(-l, L.y, eo(t / ms(320))), l, g: (1 - eo(t / ms(320))) * .5 }), 120); await espera(ms(680)); som('golpeSolta', 'voo'); await Promise.all(vivos().map((P, i) => { const b = baralho(P) || painel(P); return b && voa('provinha', L, b, { D: 420, l0: l, l1: L.U * .8, giro: 1, vira: i ? -1 : 1 }); })); },
    // O Mercado: duas sacolas trocam de lado, por cima da mesa
    async pechincha() { const L = linha(), V = vivos().map(painel); if (V.length < 2) return; som('golpeSolta', 'voo'); mostra('lanterninha', ms(1100), t => ({ x: L.x, y: L.y, l: L.U * 1.5 * eo(t / ms(200)), g: Math.sin(t / 200) * .12, antes: cx => { soma(cx); luz(cx, L.x, L.y, L.U * 1.5, '#ffbf6a', .35); } }), 220); await Promise.all([voa('sacola', V[0], V[1], { D: 820, l0: L.U, l1: L.U, giro: 1 }), voa('sacola', V[1], V[0], { D: 820, l0: L.U, l1: L.U, giro: 1, vira: -1 })]); som('marcar'); },
    // A Fonte: o vapor sobe de quem está no campo, e a Paciência volta
    async banho() { const L = linha(); som('agua'); for (const b of daMesa()) vapor(b.x, b.y, L.U * .9, '#f2f6f4', ms(1200), { n: 7, a: .5, sobe: 1.8 }); mostra('bule', ms(900), t => ({ x: L.x, y: L.y + Math.sin(t / 160) * L.U * .08, l: L.U * 1.4 * eo(t / ms(200)) }), 200); await espera(ms(560)); mg('brilho'); await Promise.all(vivos().map(P => { const f = campo(P), a = painel(P); return f && a && rio({ x: f.x, y: f.y }, a, PAL.luz, { D: 360, w: L.U * .6, n: 8 }); })); },
    // O Templo: o sino vai e volta uma vez, e todo mundo senta
    async sinotemplo() { const L = linha(), D = ms(1500), l = L.U * 2.2; mostra('sino', D, t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)), g: Math.sin(t / ms(190)) * .3 * (1 - t / D) }), 220); await espera(ms(300)); som('sino'); treme(5, 420); await espera(ms(520)); som('sino'); for (const b of daMesa()) tranco(b, 0, L.U * .12, 420); await espera(ms(420)); },
    // A Cachoeira: a onda leva o que estava solto atrás
    async correnteza() { const V = ms(1250), L = linha(), l = L.U * 3.8; som('agua'); mostra('ondacafe', V, t => { const u = t / V; return { x: mix(-l * .6, VW() + l * .6, u), y: L.y + Math.sin(u * 9) * L.U * .16, l }; }, 40); treme(4, 460); for (const b of daMesa()) tranco(b, L.U * .16, 0, 680); await espera(V * .82); },
    // O Ninho: a Lhama não escolhe lado
    async cuspida() { const L = linha(), l = L.U * 2.3, D = ms(1500); som('ronco'); mostra('lhama', D, t => ({ x: L.x, y: L.y + Math.abs(Math.sin(t / 130)) * -L.U * .08, l: l * eo(t / ms(220)), g: -.16 * eio(lim((t - ms(330)) / ms(160))) }), 240); await espera(ms(560)); som('golpeSolta', 'investida'); await Promise.all(vivos().map(P => { const a = painel(P); return a && rio({ x: L.x, y: L.y - l * .2 }, a, PAL.divino, { D: 380, w: L.U * .8, peca: 'baba', n: 12 }); })); som('golpeBate', 'terra', true); treme(6, 320); vivos().forEach(P => { const a = painel(P); a && gotas(a.x, a.y, L.U * .9, 'baba', 10, 1); }); await espera(ms(320)); },
  });

  Object.assign(HB, {
    async borra(P) { const L = linha(), b = baralho(P) || painel(P), l = L.U * 1.8; som('abrir'); mostra('xicarinha', ms(1200), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)), g: Math.sin(t / 240) * .16 }), 200); vapor(L.x, L.y - l * .4, L.U, '#f4ece0', ms(1000), { n: 8, a: .45, sobe: 2 }); await espera(ms(820)); mg('brilho'); if (b) await rio(L, b, PAL.luz, { D: 340, w: L.U * .5, n: 8 }); },
    async serve(P) { const L = linha(), f = campo(P), l = L.U * 1.9; som('agua'); mostra('bule', ms(1250), t => ({ x: L.x, y: L.y, l: l * eo(t / ms(200)), g: .42 * eio(lim((t - ms(260)) / ms(260))) }), 220); await espera(ms(560)); const A = cartasDe(P); mg('sai'); await Promise.all((A.length ? A : [f || painel(P)]).map((a, i) => voa('xicarinha', L, a, { D: 380 + i * 40, l0: L.U * .5, l1: L.U * .7, giro: 0 }))); mg('brilho'); await espera(ms(220)); },
    async vigilia(P) { const L = linha(), b = baralho(P) || painel(P); som('abrir'); chuva(12, ms(1100), (cx, k, q) => solta(cx, 'papel', k.v % 4, L.x + (k.v - .5) * L.U * 7, mix(-L.U, L.y + L.U * 1.4 * k.k, eo(q)), L.U * .42 * k.k, k.g * .3 + q, Math.min(1, (1 - q) * 5))); await espera(ms(720)); if (b) await rio(b, L, PAL.arcano, { D: 320, w: L.U * .5, n: 8 }); await espera(ms(200)); },
    async devolve(P, D, alvo) { const a = alvo && el(alvo), b = painel(P) || linha(); if (!a) return; som('golpeSolta', 'voo'); await voa('xicarinha', b, a, { D: 420, l0: a.w * .6, l1: a.w * .95, giro: 1 }); som('carimbo'); treme(3, 180); tranco(a, 0, 6, 240); await espera(ms(320)); await voa('xicarinha', a, b, { D: 380, l0: a.w * .95, l1: a.w * .5, giro: 0 }); },
  });

  Object.assign(GOLPES, {
    vilaCarlosInsone: { t: 'orbe', o: 'pergaminho', n3: 1, e: 'trevas', n: 'Três Mil Páginas', chefe: 1 }, vilaVirnaXicaras: { t: 'orbe', o: 'xicarinha', n3: 1, e: 'divino', n: 'Devolução Imediata', chefe: 1 }, vilaCarlosNoites: { t: 'corpo', e: 'trevas', n: 'Sem Pregar o Olho' }, vilaVirnaInventario: { t: 'orbe', o: 'xicarinha', e: 'trevas', n: 'Faltou Uma' },
    vilaHeitorTelhado: { t: 'lamina', e: 'trevas', n: 'Telha Solta' }, vilaCarlotinhoEspiao: { t: 'travesseiro', e: 'trevas', n: 'Fofura Suspeita' }, vilaCarlosMestre: { t: 'coluna', e: 'arcano', n: 'Técnica do Coador', chefe: 1 }, vilaVirnaBule: { t: 'martelo', o: 'bule', e: 'luz', n: 'Bule na Testa', chefe: 1 },
    vilaCarlosSelos: { t: 'orbe', o: 'pergaminho', e: 'arcano', n: 'Selo Errado que Deu Certo' }, vilaVirnaLanterna: { t: 'orbe', o: 'lanterninha', e: 'fogo', n: 'Luz na Cara' }, vilaPedroTronco: { t: 'corpo', e: 'terra', n: 'Mão de Lenha' }, vilaMilenaPipa: { t: 'corpo', e: 'vento', n: 'Rasante de Pipa' },
    sincVilaDupla: { t: 'dupla', e: 'vento', n: 'Entrada sem Bater', chefe: 1 }, sincVilaCoador: { t: 'caneca', e: 'terra', n: 'Rodada Quente' }, sincVilaClones: { t: 'espadas', e: 'trevas', n: 'Meia-Noite em Ponto', chefe: 1 }, sincVilaCobranca: { t: 'boletos', e: 'trevas', n: 'Porta em Porta' },
  });
  for (const id in GOLPES) if (/^(vila|sincVila)/.test(id) && !GH.TEC[GOLPES[id].t]) { console.warn('golpe sem técnica', id, GOLPES[id].t); GOLPES[id].t = 'corpo'; }
};
