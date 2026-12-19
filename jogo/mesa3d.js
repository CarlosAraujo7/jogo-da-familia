/* Duelo em Família · mesa 3D do computador (Three.js).
   A mesa de sempre (o DOM do jogo.js) continua por baixo, invisível no campo: ela cuida dos cliques, do arraste,
   das regras e das animações. Esta camada é a "pele": a cada quadro ela lê onde cada casa e cada carta do campo
   estão na tela e desenha um tabuleiro inclinado, com cartas de verdade (espessura, luz, sombra, brilho).
   Como ela segue a carta invisível quadro a quadro, toda animação que já existe (pouso, ataque, tremida,
   desaparecer) aparece em 3D sem precisar ser refeita. Só no computador; o celular não carrega nada disto. */
import * as THREE from 'three';

const T = () => window.MesaTela;
const INCLINA = 34 * Math.PI / 180; // quanto o tabuleiro deita (0 = visto de cima)
const FOV = 32;

let renderer, cena, camera, chao, luz, mesaEl, ativo = false;
const ray = new THREE.Raycaster(), plano = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), tmp = new THREE.Vector3(), ndc = new THREE.Vector2();
const cartas = new Map(); // uid -> { g, alvo, ... }
const casas = [];         // malha das casas vazias, reaproveitadas
const tapetes = [];       // o tapete de cada lado
const texturas = new Map();
const imagens = new Map();
let ultimo = performance.now();
const camBase = new THREE.Vector3();
let DIST = 1000, chaveInclina = '';

/* A mesa de DOM (cliques) é inclinada com o MESMO ângulo e a mesma distância da câmera 3D: assim cada casa e cada
   carta invisível ficam exatamente embaixo do desenho 3D, e o que está longe aparece menor, como numa mesa de verdade. */
function posLayout(el) { let x = 0, y = 0; for (let e = el; e; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } return [x, y]; }
function inclinarDom(liga) {
  const els = [...mesaEl.querySelectorAll('.meu-grade, .op-campo')];
  const chave = liga ? els.map(e => posLayout(e).join(',') + ',' + e.offsetWidth).join(';') + '|' + innerWidth + 'x' + innerHeight : 'off';
  if (chave === chaveInclina && els.every(e => !!e.style.transform === liga)) return;
  chaveInclina = chave;
  for (const e of els) {
    if (!liga) { e.style.transform = ''; e.style.transformOrigin = ''; continue; }
    const [x, y] = posLayout(e);
    e.style.transformOrigin = `${(innerWidth / 2 - x).toFixed(1)}px ${(innerHeight / 2 - y).toFixed(1)}px`;
    e.style.transform = `perspective(${DIST.toFixed(1)}px) rotateX(${(INCLINA * 180 / Math.PI).toFixed(2)}deg)`;
  }
}

function iniciar() {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const cv = renderer.domElement;
  cv.className = 'mesa3d';
  document.body.appendChild(cv);
  cena = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(FOV, 1, 10, 20000);
  cena.add(new THREE.HemisphereLight(0xfff3e0, 0x2a1c12, 1.35));
  luz = new THREE.DirectionalLight(0xfff1d8, 2.1);
  luz.castShadow = true;
  luz.shadow.mapSize.set(2048, 2048);
  luz.shadow.bias = -0.0004;
  luz.shadow.radius = 6;
  cena.add(luz, luz.target);
  // só a sombra das cartas aparece na toalha (o cenário continua sendo a foto de fundo)
  chao = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShadowMaterial({ opacity: 0.38 }));
  chao.rotation.x = -Math.PI / 2;
  chao.receiveShadow = true;
  cena.add(chao);
  addEventListener('resize', ajustar);
  ajustar();
  requestAnimationFrame(quadro);
}

function ajustar() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // 1 unidade do mundo ≈ 1 pixel no meio da tela
  const d = (h / 2) / Math.tan(FOV * Math.PI / 360);
  DIST = d; chaveInclina = '';
  camera.position.set(0, d * Math.cos(INCLINA), d * Math.sin(INCLINA));
  camera.lookAt(0, 0, 0);
  camBase.copy(camera.position);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  chao.scale.set(w * 4, h * 4, 1);
  const s = Math.max(w, h);
  luz.position.set(-s * 0.35, s * 1.2, s * 0.55);
  Object.assign(luz.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 10, far: s * 4 });
  luz.shadow.camera.updateProjectionMatrix();
}

// ponto da tela (px) -> ponto no tabuleiro (y = 0)
function noTabuleiro(x, y, alvo = new THREE.Vector3()) {
  ndc.set((x / innerWidth) * 2 - 1, -(y / innerHeight) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  return ray.ray.intersectPlane(plano, alvo) || alvo.set(0, 0, 0);
}
function larguraNoTabuleiro(r) {
  const a = noTabuleiro(r.left, r.top + r.height / 2, new THREE.Vector3()), b = noTabuleiro(r.right, r.top + r.height / 2, new THREE.Vector3());
  return a.distanceTo(b);
}
const naTela = v => { tmp.copy(v).project(camera); return { x: (tmp.x + 1) / 2 * innerWidth, y: (1 - tmp.y) / 2 * innerHeight }; };

/* ---------------- desenho das faces (canvas 2D) ---------------- */
const COR = { parente: '#d9a03a', truque: '#2f9e6a', equip: '#d2692a', lugar: '#2f7fc8', indireta: '#b0356f', fusao: '#8a5bd6' };
const FUNDO = { parente: ['#f3dfb4', '#dcae5e'], truque: ['#cdeedb', '#7cc7a0'], equip: ['#f6dcc8', '#e39a68'], lugar: ['#d2e6f8', '#84b6e4'], indireta: ['#f2d2e2', '#cf86aa'], fusao: ['#e4d8f8', '#ad8be6'] };
const W = 300, H = 420;
function imagem(url, pronto) {
  let im = imagens.get(url);
  if (!im) { im = new Image(); im.decoding = 'async'; im.src = url; imagens.set(url, im); }
  if (im.complete && im.naturalWidth) return im;
  im.addEventListener('load', pronto, { once: true });
  return null;
}
function arredondado(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function desenharFrente(g, d, tex) {
  const tipo = d.tipo, cor = COR[tipo] || '#a08060', [f1, f2] = FUNDO[tipo] || ['#eee', '#bbb'];
  g.clearRect(0, 0, W, H);
  arredondado(g, 0, 0, W, H, 16); g.fillStyle = cor; g.fill();
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, f1); gr.addColorStop(1, f2);
  arredondado(g, 9, 9, W - 18, H - 18, 11); g.fillStyle = gr; g.fill();
  // arte
  const ax = 18, ay = 52, aw = W - 36, ah = 250;
  g.save(); arredondado(g, ax, ay, aw, ah, 6); g.clip();
  g.fillStyle = '#2a2220'; g.fillRect(ax, ay, aw, ah);
  const im = d.arte && imagem(d.arte, () => { desenharFrente(g, d, tex); tex.needsUpdate = true; });
  if (im) { const s = Math.max(aw / im.naturalWidth, ah / im.naturalHeight), iw = im.naturalWidth * s, ih = im.naturalHeight * s; g.drawImage(im, ax + (aw - iw) / 2, ay + (ah - ih) * 0.22, iw, ih); }
  g.restore();
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; arredondado(g, ax, ay, aw, ah, 6); g.stroke();
  // nome
  g.fillStyle = 'rgba(255,255,255,.55)'; arredondado(g, 16, 14, W - 32, 32, 6); g.fill();
  g.fillStyle = '#2a1a0c'; g.font = '700 19px "Cinzel", Georgia, serif'; g.textBaseline = 'middle';
  let nome = d.nome; while (g.measureText(nome).width > W - 50 && nome.length > 4) nome = nome.slice(0, -2) + '…';
  g.fillText(nome, 24, 31);
  // tipo e números
  g.fillStyle = 'rgba(255,255,255,.7)'; arredondado(g, 16, 312, W - 32, 92, 8); g.fill();
  g.fillStyle = '#3a2a1a'; g.font = '600 15px system-ui, sans-serif';
  g.fillText(d.rotulo, 26, 330);
  if (tipo === 'parente' || tipo === 'fusao') {
    // a força fica embaixo da carta (como no Master Duel), não na face
    if (d.nivel) { g.fillStyle = '#e8a91c'; g.strokeStyle = '#7a4a08'; g.lineWidth = 2; for (let k = 0; k < Math.min(8, d.nivel); k++) { g.beginPath(); g.arc(W - 34 - k * 22, 372, 8, 0, Math.PI * 2); g.fill(); g.stroke(); } }
  } else {
    g.font = '800 26px "Anton", Impact, sans-serif'; g.fillStyle = cor; g.textAlign = 'center'; g.fillText(d.selo, W / 2, 374); g.textAlign = 'left';
  }
}
function desenharVerso(g) {
  const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#3a2a1e'); gr.addColorStop(1, '#16100b');
  arredondado(g, 0, 0, W, H, 16); g.fillStyle = gr; g.fill();
  g.strokeStyle = '#c9a25a'; g.lineWidth = 5; arredondado(g, 14, 14, W - 28, H - 28, 10); g.stroke();
  g.lineWidth = 1.5; arredondado(g, 24, 24, W - 48, H - 48, 8); g.stroke();
  // rosa dos ventos (o mesmo símbolo do verso da mesa)
  g.save(); g.translate(W / 2, H / 2); g.fillStyle = '#d8b46a';
  for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, -78); g.lineTo(13, 0); g.lineTo(-13, 0); g.closePath(); g.fill(); }
  g.rotate(Math.PI / 4); g.globalAlpha = .6;
  for (let k = 0; k < 4; k++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, -46); g.lineTo(8, 0); g.lineTo(-8, 0); g.closePath(); g.fill(); }
  g.globalAlpha = 1; g.strokeStyle = '#d8b46a'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 32, 0, Math.PI * 2); g.stroke();
  g.restore();
}
function texturaDe(chave, desenho) {
  let t = texturas.get(chave);
  if (t) return t;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  desenho(cv.getContext('2d'), t);
  texturas.set(chave, t);
  if (texturas.size > 400) { const [k, v] = texturas.entries().next().value; v.dispose(); texturas.delete(k); }
  return t;
}
const VERSO = () => texturaDe('verso', g => desenharVerso(g));

/* ---------------- uma carta 3D ---------------- */
const BORDA = new THREE.MeshStandardMaterial({ color: 0xe9dcc4, roughness: .6 });
function novaCarta() {
  const g = new THREE.Group();
  const corpo = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), BORDA.clone());
  corpo.castShadow = true;
  const fr = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: .42, metalness: .05 }));
  fr.rotation.x = -Math.PI / 2;
  const vs = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: VERSO(), roughness: .5 }));
  vs.rotation.x = Math.PI / 2;
  // brilho embaixo (alvo, pode jogar, escolhida) e brilho por cima (mouse)
  const aura = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: texAura(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  aura.rotation.x = -Math.PI / 2;
  // brilho holográfico: um arco-íris que corre pela face com o mouse (forte ao passar o mouse; leve nas cartas especiais)
  const holo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: texHolo(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  holo.material.map = holo.material.map.clone(); holo.material.map.needsUpdate = true;
  holo.rotation.x = -Math.PI / 2;
  const flip = new THREE.Group(); flip.add(corpo, fr, vs, holo);
  g.add(aura, flip);
  cena.add(g);
  return { g, flip, corpo, fr, vs, aura, holo, holoOp: 0, pos: new THREE.Vector3(), rotY: 0, rotZ: 0, alt: 0, w: 0, op: 1, chave: '', nasceu: performance.now(), auraCor: new THREE.Color(), auraOp: 0 };
}
let _holo;
function texHolo() {
  if (_holo) return _holo;
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64;
  const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 512, 0);
  const cores = ['rgba(255,80,160,0)', 'rgba(255,90,170,.55)', 'rgba(255,220,90,.6)', 'rgba(110,255,170,.55)', 'rgba(90,180,255,.6)', 'rgba(190,110,255,.55)', 'rgba(255,80,160,0)'];
  cores.forEach((c, i) => gr.addColorStop(i / (cores.length - 1), c));
  g.fillStyle = gr; g.fillRect(0, 0, 512, 64);
  _holo = new THREE.CanvasTexture(cv); _holo.wrapS = THREE.RepeatWrapping; _holo.repeat.set(0.6, 1); _holo.rotation = 0.6; _holo.center.set(0.5, 0.5);
  return _holo;
}
let mouseX = 0.5;
addEventListener('pointermove', e => { mouseX = e.clientX / innerWidth; }, { passive: true });

/* ---------------- partículas (carta destruída) e tremida da câmera ---------------- */
const lascas = [];
let tremor = 0;
const LASCA = new THREE.PlaneGeometry(1, 1);
function estilhacar3d(c, cor) {
  const n = 46, base = c.g.position, w = c.w;
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(LASCA, new THREE.MeshBasicMaterial({ color: i % 3 ? cor : 0xfff1d0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    const s = w * (0.03 + Math.random() * 0.07);
    m.scale.set(s, s * (0.6 + Math.random()), 1);
    m.position.set(base.x + (Math.random() - 0.5) * w, base.y + 4, base.z + (Math.random() - 0.5) * w * 1.4);
    const ang = Math.random() * Math.PI * 2, v = w * (0.8 + Math.random() * 1.6);
    lascas.push({ m, vx: Math.cos(ang) * v, vz: Math.sin(ang) * v * 0.8, vy: w * (1.5 + Math.random() * 2.5), rx: (Math.random() - 0.5) * 14, ry: (Math.random() - 0.5) * 14, vida: 0.7 + Math.random() * 0.5, t: 0 });
    cena.add(m);
  }
}
function andarLascas(dt) {
  for (let i = lascas.length - 1; i >= 0; i--) {
    const l = lascas[i]; l.t += dt;
    l.vy -= l.m.scale.x * 0 + 900 * dt;
    l.m.position.x += l.vx * dt; l.m.position.y = Math.max(1, l.m.position.y + l.vy * dt); l.m.position.z += l.vz * dt;
    l.m.rotation.x += l.rx * dt; l.m.rotation.y += l.ry * dt;
    l.m.material.opacity = Math.max(0, 1 - l.t / l.vida);
    if (l.t >= l.vida) { cena.remove(l.m); l.m.material.dispose(); lascas.splice(i, 1); }
  }
}
const COR3 = { parente: 0xffc36a, truque: 0x5fe3a0, equip: 0xff9a5a, lugar: 0x6fb6ff, indireta: 0xff6fae, fusao: 0xc49bff };

let _aura;
function texAura() {
  if (_aura) return _aura;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), gr = g.createRadialGradient(64, 64, 20, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.55, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return (_aura = new THREE.CanvasTexture(cv));
}

/* ---------------- tabuleiro e casas (como no Master Duel) ----------------
   Um tabuleiro só por duelo (com 1 adversário, os dois lados juntos), sem borda colorida.
   Cada casa é uma placa em relevo, colada na vizinha, e a carta fica em cima dela. */
const ALT_CASA = 3.2;
let _placa;
function texPlaca() {
  if (_placa) return _placa;
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 176;
  const g = cv.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 176); gr.addColorStop(0, '#6e665c'); gr.addColorStop(1, '#5c554c');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 176);
  g.strokeStyle = 'rgba(255,244,224,.22)'; g.lineWidth = 2; g.strokeRect(7, 7, 114, 162);
  g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.strokeRect(1, 1, 126, 174);
  _placa = new THREE.CanvasTexture(cv); _placa.colorSpace = THREE.SRGBColorSpace;
  return _placa;
}
const LADO_PLACA = new THREE.MeshStandardMaterial({ color: 0x2e2620, roughness: .95 });
function casa(k) {
  if (!casas[k]) {
    const topo = new THREE.MeshStandardMaterial({ map: texPlaca(), roughness: .9, emissive: new THREE.Color(0) });
    const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), [LADO_PLACA, LADO_PLACA, topo, LADO_PLACA, LADO_PLACA, LADO_PLACA]);
    m.receiveShadow = true; m.castShadow = false; cena.add(m); casas[k] = m; m.userData.topo = topo;
  }
  return casas[k];
}
function texTabuleiro(meio) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 512;
  const g = cv.getContext('2d');
  g.shadowColor = 'rgba(10,7,5,.85)'; g.shadowBlur = 26;
  g.fillStyle = 'rgba(24,19,15,.62)'; arredondado(g, 30, 30, 452, 452, 22); g.fill();
  g.shadowBlur = 0;
  g.strokeStyle = 'rgba(255,240,215,.10)'; g.lineWidth = 2; arredondado(g, 38, 38, 436, 436, 18); g.stroke();
  if (meio != null) { g.strokeStyle = 'rgba(255,240,215,.16)'; g.lineWidth = 2; g.beginPath(); g.moveTo(60, 30 + 452 * meio); g.lineTo(452, 30 + 452 * meio); g.stroke(); }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// tabuleiro = um plano; a textura tem 30 px de borda esfumada de cada lado (de 512)
function tapete(k, meio) {
  const chave = meio == null ? 'x' : meio.toFixed(2);
  if (!tapetes[k]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: 1 }));
    m.rotation.x = -Math.PI / 2; m.receiveShadow = true; m.renderOrder = -1; cena.add(m); tapetes[k] = m;
  }
  const m = tapetes[k];
  if (m.userData.chave !== chave) { if (m.material.map) m.material.map.dispose(); m.material.map = texTabuleiro(meio); m.material.needsUpdate = true; m.userData.chave = chave; }
  return m;
}
// retângulo da tela -> retângulo no tabuleiro (centro, largura pela borda de baixo, fundo)
function retNoTabuleiro(l, t, r, b) {
  const a = noTabuleiro((l + r) / 2, t, new THREE.Vector3()), z = noTabuleiro((l + r) / 2, b, new THREE.Vector3());
  const w = larguraNoTabuleiro({ left: l, right: r, top: b, height: 0 });
  return { x: (a.x + z.x) / 2, z: (a.z + z.z) / 2, w, d: Math.abs(z.z - a.z) };
}
const uniao = rs => rs.reduce((u, r) => ({ left: Math.min(u.left, r.left), top: Math.min(u.top, r.top), right: Math.max(u.right, r.right), bottom: Math.max(u.bottom, r.bottom) }), { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 });

/* ---------------- a cada quadro: copia a mesa invisível ---------------- */
const suave = (a, b, k) => a + (b - a) * k;
function quadro(agora, manual) {
  if (!manual) requestAnimationFrame(quadro);
  const dt = Math.min(0.05, (agora - ultimo) / 1000); ultimo = agora;
  const t = T();
  mesaEl = mesaEl || document.getElementById('mesa');
  const liga = !!(t && t.ativo());
  if (liga !== ativo) {
    ativo = liga;
    renderer.domElement.style.display = ativo ? '' : 'none';
    document.documentElement.classList.toggle('tres', ativo);
    dispatchEvent(new Event('resize')); // a mesa refaz as medidas (com a 3D o campo pode ser maior)
    if (!ativo) { for (const [, c] of cartas) cena.remove(c.g); cartas.clear(); inclinarDom(false); }
  }
  if (!ativo) return;
  inclinarDom(true);
  const k = 1 - Math.exp(-dt * 22); // quanto a carta 3D anda até a invisível neste quadro (macio, sem atraso visível)

  // tabuleiro: com 1 adversário, um só para os dois lados; com mais, um para cada campo (medido no mundo, casa por casa)
  const meu = mesaEl.querySelector('.meu-grade'), ops = [...mesaEl.querySelectorAll('.op-campo')];
  const caixa = el => {
    const b = { x0: 1e9, x1: -1e9, z0: 1e9, z1: -1e9 };
    for (const x of el.querySelectorAll('.slot, .lado:not(.vazio)')) {
      const r = x.getBoundingClientRect(); if (!r.width) continue;
      const q = retNoTabuleiro(r.left, r.top, r.right, r.bottom);
      b.x0 = Math.min(b.x0, q.x - q.w / 2); b.x1 = Math.max(b.x1, q.x + q.w / 2); b.z0 = Math.min(b.z0, q.z - q.d / 2); b.z1 = Math.max(b.z1, q.z + q.d / 2);
    }
    return b;
  };
  const grupos = [];
  if (meu && ops.length === 1) grupos.push([caixa(ops[0]), caixa(meu)]);
  else { if (meu) grupos.push([caixa(meu)]); ops.forEach(o => grupos.push([caixa(o)])); }
  grupos.forEach((bs, i) => {
    const u = bs.reduce((a, b) => ({ x0: Math.min(a.x0, b.x0), x1: Math.max(a.x1, b.x1), z0: Math.min(a.z0, b.z0), z1: Math.max(a.z1, b.z1) }));
    const pad = 20, x0 = u.x0 - pad, x1 = u.x1 + pad, z0 = u.z0 - pad, z1 = u.z1 + pad;
    let meio = null;
    if (bs.length === 2) meio = ((bs[0].z1 + bs[1].z0) / 2 - z0) / (z1 - z0);
    const ext = 512 / 452, m = tapete(i, meio);
    m.visible = u.x1 > u.x0; m.position.set((x0 + x1) / 2, 0.2, (z0 + z1) / 2); m.scale.set((x1 - x0) * ext, (z1 - z0) * ext, 1);
  });
  for (let i = grupos.length; i < tapetes.length; i++) tapetes[i].visible = false;

  // casas: uma placa em relevo em cada casa (também embaixo das cartas), coladas umas nas outras
  let nc = 0;
  for (const linha of mesaEl.querySelectorAll('.linha')) {
    const ss = [...linha.querySelectorAll('.slot')].map(x => [x, x.getBoundingClientRect()]).filter(([, r]) => r.width);
    if (!ss.length) continue;
    const gx = ss.length > 1 ? (ss[1][1].left - ss[0][1].right) : 8, gy = 8;
    for (const [el, r] of ss) {
      const q = retNoTabuleiro(r.left - gx / 2 + 1.5, r.top - gy / 2 + 1, r.right + gx / 2 - 1.5, r.bottom + gy / 2 - 1);
      const m = casa(nc++);
      m.visible = true; m.position.set(q.x, ALT_CASA / 2 + 0.3, q.z); m.scale.set(q.w, ALT_CASA, q.d);
      const esc = el.classList.contains('escolhida') || el.classList.contains('alvo-casa');
      m.userData.topo.emissive.set(esc ? 0x6a5020 : 0x000000);
    }
  }
  for (let i = nc; i < casas.length; i++) casas[i].visible = false;

  // cartas do campo
  const vistas = new Set();
  for (const el of mesaEl.querySelectorAll('.slot .carta[data-uid]')) {
    const uid = el.dataset.uid, d = t.carta(uid);
    if (!d) continue;
    vistas.add(uid);
    let c = cartas.get(uid);
    const r = el.getBoundingClientRect(), sr = el.closest('.slot').getBoundingClientRect();
    const centro = noTabuleiro(r.left + r.width / 2, r.top + r.height / 2);
    const qs = retNoTabuleiro(sr.left, sr.top, sr.right, sr.bottom);
    const wBase = Math.min(qs.w, qs.d / 1.4) * 0.92;
    // a carta invisível ocupa a casa toda; maior que a casa = está voando (pouso, ataque)
    const escala = Math.max(0.2, r.width / Math.max(1, sr.width));
    if (!c) { c = novaCarta(); cartas.set(uid, c); c.pos.copy(centro); c.w = wBase; c.alt = 160; c.op = 0; }
    // a carta invisível sobe (voo do pouso, ataque): a 3D levanta do tabuleiro
    const alt = Math.max(0, (escala - 1) * 260) + (el.matches(':hover') ? 14 : 0) + (el.classList.contains('mirando') ? 30 : 0);
    const virada = el.dataset.virada === '1', meu = d.minha;
    const op = parseFloat(getComputedStyle(el).opacity) || 0;
    c.pos.lerp(centro, k); c.w = suave(c.w, wBase, k); c.alt = suave(c.alt, alt, k * 0.8); c.op = suave(c.op, op, k);
    c.rotY = suave(c.rotY, (meu ? 0 : Math.PI) + (d.defesa ? Math.PI / 2 : 0), k * 0.7);
    c.rotZ = suave(c.rotZ, virada ? Math.PI : 0, k * 0.6);
    const ch = virada ? 'v' : `${uid}|${d.nome}|${d.arte || ''}`;
    if (ch !== c.chave) { c.chave = ch; if (!virada) c.fr.material.map = texturaDe(ch, (g, tx) => desenharFrente(g, d, tx)); c.fr.material.needsUpdate = true; }
    const esp = c.w * 0.012 + 1.2;
    c.g.position.set(c.pos.x, c.alt + esp / 2 + ALT_CASA + 0.6, c.pos.z);
    c.g.rotation.y = c.rotY;
    c.flip.rotation.z = c.rotZ;
    c.corpo.scale.set(c.w, esp, c.w * 1.4);
    c.fr.scale.set(c.w * 0.985, c.w * 1.4 * 0.985, 1); c.fr.position.y = esp / 2 + 0.05;
    c.vs.scale.set(c.w * 0.985, c.w * 1.4 * 0.985, 1); c.vs.position.y = -esp / 2 - 0.05;
    for (const m of [c.corpo.material, c.fr.material, c.vs.material]) { m.transparent = c.op < 0.99; m.opacity = c.op; }
    // brilho: alvo / escolhida em azul, efeito pronto em dourado, mouse em branco
    const cl = el.classList;
    const corA = cl.contains('alvo') || cl.contains('mirado') ? 0xff4a5e : cl.contains('sel') || cl.contains('pode') || cl.contains('mirando') ? 0x58c8ff : cl.contains('ativavel') || cl.contains('responde') ? 0xffc850 : el.matches(':hover') ? 0xfff2d8 : null;
    const pulso = 0.75 + 0.25 * Math.sin(agora / 260);
    c.auraOp = suave(c.auraOp, corA == null ? 0 : (cl.contains('alvo') ? pulso : 0.85) * c.op, k);
    if (corA != null) c.aura.material.color.set(corA);
    c.aura.material.opacity = c.auraOp;
    c.tipo = d.tipo; c.onde = d.onde;
    const holoAlvo = virada ? 0 : el.matches(':hover') ? 0.55 : d.especial ? 0.16 : 0;
    c.holoOp = suave(c.holoOp, holoAlvo * c.op, k * 0.6);
    c.holo.visible = c.holoOp > 0.01; c.holo.material.opacity = c.holoOp;
    c.holo.material.map.offset.x = mouseX * 1.4 + agora / 9000 + c.pos.x / 900;
    c.holo.scale.set(c.w * 0.985, c.w * 1.4 * 0.985, 1); c.holo.position.y = esp / 2 + 0.12;
    c.aura.visible = c.auraOp > 0.02;
    c.aura.scale.set(c.w * 1.5, c.w * 1.4 * 1.32, 1); c.aura.position.y = -c.alt - esp / 2 + 0.3;
  }
  // cartas que saíram do campo: somem subindo um pouco
  for (const [uid, c] of cartas) {
    if (vistas.has(uid)) continue;
    if (!c.saiu) {
      c.saiu = true;
      const agoraEm = t.carta(uid);
      if (agoraEm && agoraEm.onde === 'cemiterio') { estilhacar3d(c, COR3[c.tipo] || 0xffe0a0); c.op = Math.min(c.op, 0.5); }
    }
    c.op -= dt * 3.2; c.alt += dt * 60;
    if (c.op <= 0) { cena.remove(c.g); cartas.delete(uid); continue; }
    for (const m of [c.corpo.material, c.fr.material, c.vs.material]) { m.transparent = true; m.opacity = c.op; }
    c.g.position.y = c.alt; c.aura.visible = false;
  }
  pilhas(t, k);
  andarLascas(dt);
  // tremida: a câmera balança e volta, mais forte no golpe grande
  if (tremor > 0.001) {
    tremor *= Math.exp(-dt * 7);
    const a = tremor * 9;
    camera.position.copy(camBase).add(tmp.set((Math.random() - 0.5) * a, (Math.random() - 0.5) * a * 0.5, (Math.random() - 0.5) * a));
    camera.lookAt(0, 0, 0);
  } else if (tremor) { tremor = 0; camera.position.copy(camBase); camera.lookAt(0, 0, 0); }
  renderer.render(cena, camera);
}

/* ---------------- baralho e Cemitério: pilhas de cartas de verdade ---------------- */
const pilhas3d = new Map();
function pilhas(t, k) {
  const vistas = new Set();
  for (const el of mesaEl.querySelectorAll('.pilha[data-baralho], .gel.pilha-gel[data-jog]')) {
    const gel = el.classList.contains('gel'), id = +(gel ? el.dataset.jog : el.dataset.baralho), chave = (gel ? 'g' : 'b') + id;
    const info = t.pilha(gel ? 'gel' : 'baralho', id); if (!info) continue;
    vistas.add(chave);
    let p = pilhas3d.get(chave);
    if (!p) {
      const g = new THREE.Group();
      const corpo = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: gel ? 0x9b8f80 : 0xd9ccb4, roughness: .8 }));
      corpo.castShadow = true; corpo.receiveShadow = true;
      const topo = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: VERSO(), roughness: .5 }));
      topo.rotation.x = -Math.PI / 2;
      g.add(corpo, topo); cena.add(g);
      p = { g, corpo, topo, alt: 0, chave: '' };
      pilhas3d.set(chave, p);
    }
    const r = el.getBoundingClientRect(), w = larguraNoTabuleiro(r) * 0.96;
    const c = noTabuleiro(r.left + r.width / 2, r.top + r.height / 2);
    const alvo = info.n ? 2 + Math.min(info.n, 40) * 0.55 : 0;
    p.alt = suave(p.alt, alvo, k);
    p.g.visible = info.n > 0 && r.width > 0;
    p.g.position.set(c.x, 0.5, c.z);
    // as pilhas dos cantos são um pouco giradas (como na mesa de DOM)
    const giro = parseFloat(getComputedStyle(el.closest('.baralho-canto') || el).rotate) || 0;
    p.g.rotation.y = -giro * Math.PI / 180 + (info.minha ? 0 : Math.PI);
    p.corpo.scale.set(w, Math.max(0.1, p.alt), w * 1.4); p.corpo.position.y = p.alt / 2;
    p.topo.scale.set(w * 0.98, w * 1.4 * 0.98, 1); p.topo.position.y = p.alt + 0.1;
    // o Cemitério mostra a última carta que caiu nele; o baralho, o verso
    const ch = gel && info.topo ? info.topo : 'verso';
    if (ch !== p.chave) {
      p.chave = ch;
      const d = ch !== 'verso' && t.carta(ch);
      p.topo.material.map = d ? texturaDe(`${ch}|${d.nome}|${d.arte || ''}`, (g, tx) => desenharFrente(g, d, tx)) : VERSO();
      p.topo.material.color.set(d ? 0xb8b0a6 : 0xffffff);
      p.topo.material.needsUpdate = true;
    }
  }
  for (const [ch, p] of pilhas3d) if (!vistas.has(ch)) p.g.visible = false;
}

try { iniciar(); window.Mesa3D = { ligado: () => ativo, tremer: (f = 1) => { tremor = Math.min(2, tremor + f); },
  // para testes: anda n quadros na hora (o painel de teste não roda requestAnimationFrame sozinho)
  passos: (n = 60) => { for (let i = 0; i < n; i++) { ultimo -= 16.7; quadro(performance.now(), true); } } }; }
catch (e) { console.warn('Mesa 3D desligada:', e); }
