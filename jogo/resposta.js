/* v179 · A hora de responder (pedido do Carlos em 27/12/2026: a janela antiga era "rispida, feia e anticlimax").
   O jogo respira: a mesa escurece devagar, quem ameaça e quem está na mira continuam acesos, e as suas cartas que podem entrar sobem de baixo, inteiras,
   como se saíssem da mão. Passar o mouse (ou tocar) mostra o texto; "Ativar" usa a carta. O tempo é um fio que encolhe em cima.
   A bandeja é uma peça só, fora do desenho da mesa: ela entra e sai uma vez, sem se refazer.
   r = { texto, cand, ms, origem, alvo, ativar(c), passar(), silenciar() }, montado pelo perguntarHumano no jogo.js. */
window.RespostaDuelo = function (T) {
  let viva = null;
  const mesa = () => document.getElementById('mesa');
  // quem ameaça e quem está na mira ficam acesos (a mesa pode se redesenhar: por isso é chamada também depois de cada desenho)
  function foco() {
    const M = mesa(); if (!M) return; M.classList.toggle('respondendo', !!viva && !viva.espera);
    M.querySelectorAll('.rsp-foco').forEach(e => e.classList.remove('rsp-foco')); if (!viva) return;
    for (const c of [viva.r.origem, viva.r.alvo, ...viva.r.cand]) { const e = c && c.uid && M.querySelector(`[data-uid="${c.uid}"]`); if (e) e.classList.add('rsp-foco'); }
  }
  function abrir(r) {
    fechar(true);
    const d = document.createElement('div'), um = r.cand.length === 1, o = r.origem; d.className = 'rsp'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Responder');
    d.innerHTML = `${r.ms ? '<div class="rsp-tempo"><i></i></div>' : ''}
      <div class="rsp-cima">${o ? `<div class="rsp-ori">${T.htmlCarta(o, { solta: true, virada: !!o.moita && o.dono !== T.eu(), semPos: true })}</div>` : ''}<p>${T.esc(r.texto)}</p></div>
      <div class="rsp-meio"><div class="rsp-cartas" style="--n:${r.cand.length}">${r.cand.map((c, i) => `<button class="rsp-c" data-i="${i}" aria-label="${T.esc(c.nome)}">${T.htmlCarta(c, { solta: true, inteira: true, semPos: true })}</button>`).join('')}</div>
        <div class="rsp-tx"><small></small><b></b><p></p></div></div>
      <div class="rsp-bts"><button class="rsp-bt forte" data-r="ativar">Ativar</button><button class="rsp-bt" data-r="passar">Deixar passar</button><button class="rsp-fino" data-r="silenciar">Não perguntar mais neste turno</button></div>`;
    document.body.append(d);
    const v = viva = { r, d, i: 0, espera: false }, L = [...d.querySelectorAll('.rsp-c')], tx = d.querySelector('.rsp-tx');
    const mostra = i => { v.i = i; const c = r.cand[i], g = c.tipo === 'parente'; L.forEach((e, k) => e.classList.toggle('on', k === i)); tx.children[0].textContent = g ? 'Efeito rápido' : c.tipo === 'indireta' ? 'Indireta' : 'Truque Rápido'; tx.children[1].textContent = c.nome; tx.children[2].textContent = T.efeito(c); };
    const ativar = () => { if (v !== viva || v.espera) return; r.ativar(r.cand[v.i]); };
    L.forEach((e, i) => { e.onpointerenter = ev => { if (ev.pointerType === 'mouse') mostra(i); }; e.onclick = () => mostra(i); e.onfocus = () => mostra(i); });
    d.querySelector('[data-r="ativar"]').onclick = ativar; d.querySelector('[data-r="passar"]').onclick = () => v === viva && r.passar(); d.querySelector('[data-r="silenciar"]').onclick = () => v === viva && r.silenciar();
    v.tecla = e => {
      if (v !== viva || v.espera || document.querySelector('.sobre')) return; const n = r.cand.length;
      if (e.key === 'Escape') r.passar(); else if (e.key === 'Enter' || e.key === ' ') { if (e.target.closest && e.target.closest('[data-r="passar"],[data-r="silenciar"]')) return; ativar(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') mostra((v.i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n); else return;
      e.preventDefault(); e.stopImmediatePropagation();
    };
    addEventListener('keydown', v.tecla, true); mostra(0); tempo(r.ms); foco(); void d.offsetWidth; d.classList.add('entra');
  }
  function tempo(ms) { const t = viva && viva.d.querySelector('.rsp-tempo'); if (!t) return; t.innerHTML = '<i></i>'; t.firstChild.animate([{ transform: 'none' }, { transform: 'scaleX(0)' }], { duration: Math.max(1, ms), fill: 'forwards' }); }
  // enquanto se escolhe o alvo, a bandeja desce; se a pessoa cancela, ela volta com o tempo que sobrou
  function esperar(sim, ms = 0) { if (!viva) return; viva.espera = sim; viva.d.classList.toggle('desce', sim); if (!sim) tempo(ms); foco(); }
  function fechar(ja = false) {
    if (!viva) return; const v = viva; viva = null; removeEventListener('keydown', v.tecla, true); foco();
    v.d.classList.remove('entra'); v.d.classList.add('sai'); if (ja) v.d.remove(); else setTimeout(() => v.d.remove(), 260);
  }
  return { abrir, esperar, fechar, foco, get aberta() { return !!viva; } };
};
