"""Montador das artes provisórias do Modo História: junta pessoas recortadas, objetos e cenários numa cena só.

Fica fora daqui o que é de cada carta (ferramentas/artes_reino.py). Aqui estão o recorte do fundo verde, a ampliação
que mantém o traço firme e a classe Cena, que põe cada coisa no lugar com a luz do cenário:
  - a figura recebe a cor do ambiente, escurece para baixo, ganha um filete de luz do lado da luz e um pouco do fundo
    na borda (é o que faz o recorte parecer desenhado ali);
  - tudo projeta sombra; no fim a cena inteira passa por um brilho leve, uma correção de cor, o grão do papel e a vinheta.

O material fica em acervo/recortes (fora do Git): origem.json diz de onde veio cada pessoa, sempre pelo apelido.
Medidas: x e y vão de 0 a 1 na carta inteira (864 x 1152). Na mesa só aparece a faixa de y 0,09 a 0,67.
"""
import json
import math
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as nd

sys.path.insert(0, str(Path(__file__).resolve().parent))
from artes_espaco import degrau, grao, nitido, vinheta, f1, im8  # noqa: E402

RAIZ = Path(__file__).resolve().parent.parent
ACERVO = RAIZ / 'acervo'
REC = ACERVO / 'recortes'
OBJ = ACERVO / 'desenhos' / 'objetos'
ORIGEM = json.loads((REC / 'origem.json').read_text(encoding='utf-8'))
NOVO = Path(ORIGEM['pasta'])
W, H = 864, 1152


# ---------- recorte ----------
def sem_verde(im):
    """Tira o fundo verde. Verde por dentro da figura é roupa e fica (só o que toca o fundo vira transparente)."""
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    b = np.concatenate([a[:6].reshape(-1, 3), a[-6:].reshape(-1, 3), a[:, :6].reshape(-1, 3), a[:, -6:].reshape(-1, 3)])
    v = b[(b[:, 1] - np.maximum(b[:, 0], b[:, 2])) > 60]
    fundo = np.median(v, axis=0) if len(v) > 50 else np.array([0, 177, 64], np.float32)
    d = np.sqrt(((a - fundo) ** 2).sum(-1))
    beira = nd.binary_dilation(d < 34, iterations=6 if a.shape[0] > 900 else 3)
    alfa = np.where(beira, np.clip((d - 26) / 74, 0, 1), 1.0)
    cor = np.where(beira[..., None], (a - fundo * (1 - alfa[..., None])) / np.maximum(alfa[..., None], .05), a)
    g = np.where(beira, np.minimum(cor[..., 1], np.maximum(cor[..., 0], cor[..., 2]) + 6), cor[..., 1])
    cor = np.dstack([cor[..., 0], g, cor[..., 2]])
    rot, n = nd.label(alfa > .3)
    if n > 1:  # sujeira solta sai; pedaço grande solto (uma mão, um chapéu) fica
        tam = nd.sum(alfa > .3, rot, range(1, n + 1))
        alfa = alfa * np.isin(rot, 1 + np.nonzero(tam > tam.max() * .004)[0])
    im = Image.fromarray(np.dstack([np.clip(cor, 0, 255), alfa * 255]).astype(np.uint8), 'RGBA')
    cx = im.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()
    return im.crop(cx)


def gente(nome, pose):
    """A pessoa recortada, no maior tamanho que existe."""
    f = REC / 'gente' / f'{nome}-{pose}.png'
    if not f.exists():
        q = ORIGEM['pessoas'][nome]
        o = next((p for e in ('png', 'jpeg', 'jpg') for p in [NOVO / 'originais' / f'luta-{q}-{pose}.{e}'] if p.exists()), None)
        im = sem_verde(Image.open(o)) if o else Image.open(NOVO / 'poses' / f'luta-{q}-{pose}.webp').convert('RGBA')
        f.parent.mkdir(parents=True, exist_ok=True)
        im.save(f)
    return sem_resto(Image.open(f).convert('RGBA'))


def sem_resto(im):
    """Tira o verde do fundo que sobrou nas pontas do cabelo (só perto da borda e só o verde bem vivo; a roupa verde fica)."""
    a = np.asarray(im).astype(np.float32).copy()
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    alto, baixo = a[..., :3].max(-1), a[..., :3].min(-1)
    perto = nd.distance_transform_edt(al > 128) < 14
    vivo = np.clip(((alto - baixo) / np.maximum(alto, 1) - .62) / .14, 0, 1) * np.clip((g - np.maximum(r, b) - 16) / 22, 0, 1) * perto
    a[..., 1] = g * (1 - vivo) + np.minimum(g, np.maximum(r, b)) * vivo
    a[..., 3] = al * (1 - .55 * vivo)
    return Image.fromarray(a.astype(np.uint8), 'RGBA')


def objeto(nome):
    """Objeto pintado (jogo/golpes), poder do jogo novo, recorte guardado em acervo/recortes ou desenho em vetor."""
    for f in (REC / 'coisa' / f'{nome}.png', RAIZ / 'jogo' / 'golpes' / f'{nome}.webp', RAIZ / 'jogo' / 'reacoes' / f'{nome}.webp', REC / 'poder' / f'{nome}.webp', OBJ / f'{nome}.png'):
        if f.exists():
            return Image.open(f).convert('RGBA')
    for p in ('poderes', 'objetos'):
        o = NOVO / p / f'{nome}.webp'
        if o.exists():
            f = REC / 'poder' / f'{nome}.webp'
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_bytes(o.read_bytes())
            return Image.open(f).convert('RGBA')
    raise SystemExit('Falta o objeto ' + nome)


APELIDO = {'salao': ('fantasia', 'lugar-fantasia-taverna.jpeg'), 'cripta': ('fantasia', 'lugar-fantasia-masmorra.jpeg')}


def recorta_arte(arq, pontos, nome, voltas=6):
    """Recorta uma figura de uma arte nossa: um contorno grosso à mão e o GrabCut acha a borda. Guarda em acervo/recortes/coisa."""
    f = REC / 'coisa' / f'{nome}.png'
    if f.exists():
        return f
    a = np.asarray(Image.open(ACERVO / 'artes' / arq).convert('RGB'))
    dentro = np.zeros(a.shape[:2], np.uint8)
    cv2.fillPoly(dentro, [np.array(pontos, np.int32)], 1)
    m = np.full(a.shape[:2], cv2.GC_BGD, np.uint8)
    m[cv2.dilate(dentro, np.ones((25, 25), np.uint8)) > 0] = cv2.GC_PR_BGD
    m[dentro > 0] = cv2.GC_PR_FGD
    m[cv2.erode(dentro, np.ones((41, 41), np.uint8)) > 0] = cv2.GC_FGD
    cv2.grabCut(a[..., ::-1].copy(), m, None, np.zeros((1, 65)), np.zeros((1, 65)), voltas, cv2.GC_INIT_WITH_MASK)
    d = np.isin(m, (cv2.GC_FGD, cv2.GC_PR_FGD))
    rot, n = nd.label(nd.binary_opening(d, iterations=2))
    d = nd.binary_fill_holes(rot == 1 + int(np.argmax(nd.sum(d, rot, range(1, n + 1)))))
    al = degrau(cv2.GaussianBlur(d.astype(np.float32), (0, 0), 1.6), .30, .75)
    im = Image.fromarray(np.dstack([a, (al * 255).astype(np.uint8)]), 'RGBA')
    f.parent.mkdir(parents=True, exist_ok=True)
    im.crop(im.getchannel('A').getbbox()).save(f)
    return f


def da_ficha(nome, arq, caixa=None, sementes=()):
    """Recorta uma ficha de fundo cinza liso (o Pedro e a Milena da nave)."""
    f = REC / 'coisa' / f'{nome}.png'
    if not f.exists():
        from artes_espaco import recorta
        im = Image.open(ACERVO / 'artes' / arq).convert('RGB')
        im = im.crop(caixa) if caixa else im
        cor, al = recorta(im, sementes)
        o = Image.fromarray((np.dstack([cor, al]) * 255 + .5).astype(np.uint8), 'RGBA')
        f.parent.mkdir(parents=True, exist_ok=True)
        o.crop(o.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()).save(f)
    return Image.open(f).convert('RGBA')


def filhote(im, cx, cy, r=.30, k=.62, achata=.80):
    """De bicho adulto para filhote: a cabeça (em cx, cy) cresce e o corpo encurta."""
    im = im.convert('RGBA'); w, h = im.width, im.height
    M = int(w * .18); b = Image.new('RGBA', (w + 2 * M, h + 2 * M)); b.paste(im, (M, M))
    a = np.asarray(b).astype(np.float32); a[..., :3] *= a[..., 3:] / 255
    H2, W2 = a.shape[:2]
    yy, xx = np.mgrid[0:H2, 0:W2].astype(np.float32)
    px, py, R = M + cx * w, M + cy * h, r * w
    d = np.hypot(xx - px, yy - py) / (R * 1.9)
    f = 1 - k * .62 * (1 - degrau(d, .28, 1))
    q = cv2.remap(a, px + (xx - px) * f, py + (yy - py) * f, cv2.INTER_CUBIC, borderValue=0)
    q[..., 3] = np.clip(q[..., 3], 0, 255); q[..., :3] = np.clip(q[..., :3] * 255 / np.maximum(q[..., 3:], 1), 0, 255)
    o = Image.fromarray(q.astype(np.uint8), 'RGBA'); o = o.crop(o.getchannel('A').getbbox())
    return o.resize((round(o.width * achata), o.height), Image.LANCZOS)


def mao(im, lado='alto'):
    """Onde fica o punho na pose, em fração do recorte: o ponto mais alto (gancho, vitória) ou o mais à direita (golpe)."""
    al = np.asarray(im.getchannel('A')) > 120
    if lado == 'alto':
        n = max(4, int(al.shape[0] * .085)); ys, xs = np.nonzero(al[:n])
        return xs.mean() / al.shape[1], n * .56 / al.shape[0]
    n = max(4, int(al.shape[1] * .15)); ys, xs = np.nonzero(al[:, -n:])
    return 1 - n * .52 / al.shape[1], ys.mean() / al.shape[0]


def cenario(nome):
    if nome in APELIDO:
        return Image.open(ACERVO / 'artes' / APELIDO[nome][0] / APELIDO[nome][1]).convert('RGB')
    for f in (ACERVO / 'artes' / 'historia' / f'campo-historia-{nome}.png', ACERVO / 'artes' / 'historia' / f'largo-historia-{nome}.png', ACERVO / 'artes' / 'fantasia' / f'lugar-fantasia-{nome}.jpeg',
              ACERVO / 'artes' / 'espaco' / f'{nome}.png', ACERVO / 'artes' / 'geral' / f'{nome}.png', REC / 'cena' / f'{nome}.jpg'):
        if f.exists():
            return Image.open(f).convert('RGB')
    o = next((p for p in (NOVO / 'originais' / f'luta-{nome}.jpeg', NOVO / 'cenarios' / f'{nome}.jpg') if p.exists()), None)
    if not o:
        raise SystemExit('Falta o cenário ' + nome)
    f = REC / 'cena' / f'{nome}.jpg'
    f.parent.mkdir(parents=True, exist_ok=True)
    Image.open(o).convert('RGB').save(f, quality=95)
    return Image.open(f).convert('RGB')


# ---------- tamanho e cor ----------
def escala(im, h):
    """Leva um recorte para a altura h. Ao ampliar, refaz o contorno (nitido) sem deixar halo escuro na borda."""
    h = max(2, int(round(h)))
    w = max(2, int(round(im.width * h / im.height)))
    a = np.asarray(im)
    al = a[..., 3].astype(np.float32) / 255
    if al.min() < 1:
        idx = nd.distance_transform_edt(al < .6, return_distances=False, return_indices=True)
        cor = a[..., :3][idx[0], idx[1]]  # a cor da borda se espalha para fora
    else:
        cor = a[..., :3]
    c = nitido(Image.fromarray(cor), w, h) if w > im.width * 1.15 else Image.fromarray(cor).resize((w, h), Image.LANCZOS)
    m = cv2.resize(al, (w, h), interpolation=cv2.INTER_CUBIC if w > im.width else cv2.INTER_AREA)
    if w > im.width * 1.3:
        m = degrau(cv2.GaussianBlur(m, (0, 0), .8), .22, .78)
    return np.dstack([np.asarray(c).astype(np.float32) / 255, np.clip(m, 0, 1)]).astype(np.float32)


def matiz(im, giro=0, sat=1.0, claro=1.0):
    """Gira as cores de um recorte (poção azul vira verde, presente vermelho vira azul)."""
    a = np.asarray(im).copy()
    h = cv2.cvtColor(a[..., :3], cv2.COLOR_RGB2HSV).astype(np.float32)
    h[..., 0] = (h[..., 0] + giro / 2) % 180
    h[..., 1] = np.clip(h[..., 1] * sat, 0, 255)
    h[..., 2] = np.clip(h[..., 2] * claro, 0, 255)
    a[..., :3] = cv2.cvtColor(h.astype(np.uint8), cv2.COLOR_HSV2RGB)
    return Image.fromarray(a, 'RGBA')


def junta(base, topo, x, y, t, giro=0):
    """Cola um recorte sobre outro antes de ir para a cena (o elmo na cabeça, os óculos no rosto). x, y e t em fração da base."""
    b = base.convert('RGBA')
    k = t * b.width / topo.width
    c = topo.resize((max(1, round(topo.width * k)), max(1, round(topo.height * k))), Image.LANCZOS)
    c = c.rotate(giro, expand=True, resample=Image.BICUBIC)
    px, py = round(x * b.width - c.width / 2), round(y * b.height - c.height / 2)
    e, d, ci, bx = max(0, -px), max(0, px + c.width - b.width), max(0, -py), max(0, py + c.height - b.height)
    if e or d or ci or bx:
        n = Image.new('RGBA', (b.width + e + d, b.height + ci + bx)); n.paste(b, (e, ci)); b = n; px += e; py += ci
    b.alpha_composite(c, (px, py))
    return b


FONTE = Path('C:/Windows/Fonts/comicbd.ttf')
AMB = {  # a cor que o lugar joga em cima das figuras e a luz da borda (cor, de onde vem, força)
    'taverna': ((1.03, .93, .80), (1, .70, .34), 5, -3), 'arena-taverna': ((1.03, .93, .80), (1, .72, .38), 5, -3),
    'torre': ((1.02, .93, .84), (1, .74, .42), -5, -4), 'torre-sombria': ((.80, .90, 1.04), (.45, .76, 1), 5, -4),
    'masmorra': ((.88, .90, .90), (1, .68, .34), 5, -3), 'covil': ((1.02, .89, .74), (1, .66, .24), 5, 4),
    'trono': ((.92, .91, .98), (1, .88, .66), -4, -5), 'arena-trono': ((.90, .90, .98), (1, .88, .66), -4, -5),
    'ponte': ((.98, .91, .98), (1, .74, .50), -5, -4), 'estrada': ((1.02, 1.01, .96), (1, .98, .82), -4, -5),
    'arena-floresta': ((.95, 1.01, .91), (.94, 1, .66), -4, -5), 'arena-praia': ((1.04, .92, .82), (1, .72, .42), -5, -3),
    'arena-castelo': ((.95, .90, 1.0), (1, .70, .46), 5, -4), 'arena-rua': ((.80, .84, 1.02), (1, .80, .48), 5, -3),
    'estacao': ((.92, .96, 1.02), (.70, .88, 1), -4, -4),
}


class Cena:
    def __init__(s, nome=None, x=.5, y=.5, z=1.0, esp=False, borra=1.0, claro=1.0, tom=(1, 1, 1), sat=1.0, amb=None, sem=1, a=None):
        s.sem = sem
        s.am, s.lb, s.dx, s.dy = AMB.get(amb or nome, AMB['taverna'] if nome in AMB else AMB['estacao'])
        if a is not None:
            s.a = a.astype(np.float32)
            return
        if nome is None:
            s.a = np.ones((H, W, 3), np.float32) * np.array(tom, np.float32)
            return
        im = cenario(nome)
        h = im.height / z
        w = h * W / H
        if w > im.width:
            w = im.width; h = w * H / W
        x0, y0 = (im.width - w) * x, (im.height - h) * y
        im = im.crop((round(x0), round(y0), round(x0 + w), round(y0 + h)))
        if esp:
            im = im.transpose(Image.FLIP_LEFT_RIGHT)
        im = nitido(im, W, H) if im.width * 1.15 < W else im.resize((W, H), Image.LANCZOS)
        a = f1(im).astype(np.float32)
        if borra:
            a = cv2.GaussianBlur(a, (0, 0), borra)
        c = a.mean(-1, keepdims=True)
        s.a = np.clip((c + (a - c) * sat) * claro * np.array(tom, np.float32), 0, 1).astype(np.float32)

    # ---- luz ----
    def brilho(s, x, y, r, cor, f=.6, chato=1.0):
        """Clarão redondo e macio (soma de luz)."""
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        d = np.hypot(xx - x * W, (yy - y * H) * chato) / (r * W)
        g = (np.exp(-d * d * 2.6) * f)[..., None] * np.array(cor, np.float32)
        s.a = 1 - (1 - s.a) * (1 - np.clip(g, 0, 1))
        return s

    def sombra(s, x, y, rx, ry, f=.6):
        """Mancha escura no chão, embaixo do que está de pé."""
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        d = np.hypot((xx - x * W) / (rx * W), (yy - y * H) / (ry * H))
        s.a = s.a * (1 - f * (1 - degrau(d, .25, 1)))[..., None]
        return s

    def escurece(s, f=.4, x=.5, y=.4, r=.6):
        """Deixa claro só em volta de (x, y): o resto cai na sombra."""
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        d = np.hypot(xx - x * W, (yy - y * H) * .8) / (r * W)
        s.a = s.a * (1 - f * degrau(d, .35, 1.25))[..., None]
        return s

    def raios(s, x, y, cor, n=16, f=.35, sem=3, larg=.5):
        """Raios de luz largos e macios saindo de um ponto, atrás da figura."""
        g = np.random.default_rng(sem)
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        ang = np.arctan2(yy - y * H, xx - x * W)
        d = np.hypot(xx - x * W, yy - y * H) / H
        v = np.zeros((H, W), np.float32)
        for k in range(n):
            a0 = (k + g.uniform(-.25, .25)) / n * 2 * math.pi - math.pi
            dif = np.abs((ang - a0 + math.pi) % (2 * math.pi) - math.pi)
            v += np.clip(1 - dif / (math.pi / n * larg * g.uniform(.6, 1.2)), 0, 1) * g.uniform(.5, 1)
        v = cv2.GaussianBlur(v, (0, 0), 3) * np.exp(-d * 2.4) * f
        s.a = 1 - (1 - s.a) * (1 - np.clip(v[..., None] * np.array(cor, np.float32), 0, 1))
        return s

    # ---- figuras e objetos ----
    def poe(s, im, x, y, h, esp=False, giro=0, amb=1.0, borda=.55, sombra=.38, escuro=.26, envolve=.3, borra=0, alfa=1.0, topo=False, tinta=None, luz=0):
        """Põe um recorte com o centro em (x, y) (ou o topo em y, se topo=True) e altura h (fração da carta)."""
        if esp:
            im = im.transpose(Image.FLIP_LEFT_RIGHT)
        c = escala(im, h * H)
        if giro:
            q = cv2.getRotationMatrix2D((c.shape[1] / 2, c.shape[0] / 2), giro, 1)
            nw = int(c.shape[0] * abs(q[0, 1]) + c.shape[1] * abs(q[0, 0])) + 4
            nh = int(c.shape[0] * abs(q[0, 0]) + c.shape[1] * abs(q[0, 1])) + 4
            q[0, 2] += nw / 2 - c.shape[1] / 2; q[1, 2] += nh / 2 - c.shape[0] / 2
            m = c.copy(); m[..., :3] *= m[..., 3:]
            m = cv2.warpAffine(m, q, (nw, nh), flags=cv2.INTER_CUBIC)
            m[..., 3] = np.clip(m[..., 3], 0, 1)
            m[..., :3] = np.clip(m[..., :3] / np.maximum(m[..., 3:], .004), 0, 1)
            c = m
        ch, cw = c.shape[:2]
        cor, al = np.clip(c[..., :3], 0, 1), np.clip(c[..., 3], 0, 1)
        if borra:
            pm = cv2.GaussianBlur(cor * al[..., None], (0, 0), borra); al = cv2.GaussianBlur(al, (0, 0), borra); cor = pm / np.maximum(al[..., None], .004)
        if amb:
            cor = cor * (1 + (np.array(s.am, np.float32) - 1) * amb)
        if tinta is not None:  # (cor, quanto): puxa tudo para uma cor (fantasma, holograma)
            t = np.array(tinta[0], np.float32)
            cor = cor * (1 - tinta[1]) + (cor.mean(-1, keepdims=True) * .85 + .15) * t * 1.35 * tinta[1]
        if escuro:
            yy = np.linspace(0, 1, ch, dtype=np.float32)[:, None, None]
            cor = cor * (1 - escuro * degrau(yy, .40, 1.05))
        if borda:
            u = max(1.0, ch / 900)
            d = nd.shift(al, (-s.dy * u, -s.dx * u), order=1, mode='constant')
            f = cv2.GaussianBlur((np.clip(al - d, 0, 1) * al).astype(np.float32), (0, 0), .9 * u) * al * borda
            cor = 1 - (1 - np.clip(cor, 0, 1)) * (1 - np.clip(f[..., None] * np.array(s.lb, np.float32), 0, 1))
        if luz:
            cor = cor * (1 + luz)
        px, py = int(round(x * W - cw / 2)), int(round(y * H - (0 if topo else ch / 2)))
        s._cola(np.clip(cor, 0, 1), al * alfa, px, py, sombra, envolve)
        return s

    def _cola(s, cor, al, px, py, sombra, envolve):
        ch, cw = al.shape
        if sombra:
            M = 60
            m = np.zeros((ch + 2 * M, cw + 2 * M), np.float32); m[M:-M, M:-M] = al
            m = cv2.GaussianBlur(m, (0, 0), 20)
            s._mult(m, px - M + 9, py - M + 15, sombra)
        x0, y0, x1, y1 = max(0, px), max(0, py), min(W, px + cw), min(H, py + ch)
        if x1 <= x0 or y1 <= y0:
            return
        r = (slice(y0 - py, y1 - py), slice(x0 - px, x1 - px)); t = (slice(y0, y1), slice(x0, x1))
        c, m, b = cor[r], al[r][..., None], s.a[t]
        if envolve:  # um pouco da luz do fundo entra pela borda da figura
            v = cv2.GaussianBlur(1 - al, (0, 0), 6)[r][..., None] * envolve
            c = c * (1 - v) + np.maximum(c, cv2.GaussianBlur(b, (0, 0), 16)) * v
        s.a[t] = b * (1 - m) + c * m

    def _mult(s, m, px, py, f):
        ch, cw = m.shape
        x0, y0, x1, y1 = max(0, px), max(0, py), min(W, px + cw), min(H, py + ch)
        if x1 > x0 and y1 > y0:
            s.a[y0:y1, x0:x1] *= (1 - f * m[y0 - py:y1 - py, x0 - px:x1 - px])[..., None]

    def pessoa(s, nome, pose, x, topo, alt, segura=None, lado='alto', **k):
        """alt: altura do corpo inteiro em fração da carta; topo: onde fica o ponto mais alto da pose.
        segura: (objeto, tamanho, giro, onde se pega de 0 a 1 [, opções]): vai atrás do punho, como se a mão segurasse."""
        im = gente(nome, pose) if isinstance(nome, str) else nome
        if segura:
            o, t, g, onde = segura[:4]; ex = segura[4] if len(segura) > 4 else {}
            u, v = mao(im, lado); w = alt * H * im.width / im.height / W
            if k.get('esp'):
                u = 1 - u; g = 180 - g; ex = {**ex, 'vira': True}
            if k.get('giro'):
                r = math.radians(k['giro']); dx, dy = (u - .5) * w * W, (v - .5) * alt * H
                u, v = .5 + (dx * math.cos(r) + dy * math.sin(r)) / (w * W), .5 + (-dx * math.sin(r) + dy * math.cos(r)) / (alt * H)
            q = objeto(o) if isinstance(o, str) else o
            if ex.pop('vira', False):
                q = q.transpose(Image.FLIP_TOP_BOTTOM)
            r = math.radians(g); L = t * (.5 - onde)
            s.coisa(q, x + (u - .5) * w + L * math.cos(r), topo + v * alt - L * math.sin(r) * W / H, t, giro=g, **{'borda': .5, 'amb': .8, **ex})
        return s.poe(im, x, topo, alt, topo=True, **k)

    def coisa(s, nome, x, y, t, giro=0, cor=None, **k):
        """t: o lado maior do objeto, em fração da largura da carta. cor: (giro do matiz, saturação, claro)."""
        im = objeto(nome) if isinstance(nome, str) else nome
        if cor:
            im = matiz(im, *cor)
        h = t * W * (im.height / max(im.size)) / H
        k = {'borda': .35, 'escuro': .12, 'envolve': .16, **k}
        return s.poe(im, x, y, h, giro=giro, **k)

    def voa(s, nome, n, caixa, tam, sem=1, giro=180, borra=(0, 0), alfa=1.0, cor=None, evita=None, **k):
        """Espalha n cópias de um objeto pela caixa (x0, y0, x1, y1). evita: (x, y, raio) que fica livre."""
        g = np.random.default_rng(sem * 97 + 5)
        im = objeto(nome) if isinstance(nome, str) else nome
        if cor:
            im = matiz(im, *cor)
        feitos = 0
        for _ in range(n * 12):
            if feitos >= n:
                break
            x, y = g.uniform(caixa[0], caixa[2]), g.uniform(caixa[1], caixa[3])
            if evita and math.hypot(x - evita[0], (y - evita[1]) * H / W) < evita[2]:
                continue
            feitos += 1
            t, b = g.uniform(*tam), g.uniform(*borra)
            s.coisa(im, x, y, t, giro=g.uniform(-giro, giro), borra=b if b > .4 else 0, alfa=alfa, esp=g.random() < .5 and giro > 20, **{'sombra': .22, **k})
        return s

    def faiscas(s, n, caixa, cor=(1, .72, .3), tam=(1.2, 3.6), sem=4, f=1.0):
        """Pontinhos de luz (brasas, vaga-lumes, poeira no sol)."""
        g = np.random.default_rng(sem)
        m = np.zeros((H, W), np.float32)
        for _ in range(n):
            x, y, r = g.uniform(caixa[0], caixa[2]) * W, g.uniform(caixa[1], caixa[3]) * H, g.uniform(*tam)
            cv2.circle(m, (int(x * 8), int(y * 8)), int(r * 8), float(g.uniform(.5, 1)), -1, cv2.LINE_AA, 3)
        v = np.clip(m + cv2.GaussianBlur(m, (0, 0), 7) * 2.2 + cv2.GaussianBlur(m, (0, 0), 2) * .5, 0, 1) * f
        s.a = 1 - (1 - s.a) * (1 - np.clip(v[..., None] * np.array(cor, np.float32), 0, 1))
        return s

    def nevoa(s, y=.8, cor=(.85, .88, .92), f=.5, sem=6, alt=.3):
        """Névoa ou fumaça baixa."""
        from artes_espaco import ruido
        n = cv2.resize(ruido(H // 4, W // 4, 60, sem).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC)
        yy = (np.arange(H, dtype=np.float32) / H)[:, None]
        v = np.clip(np.exp(-((yy - y) / alt) ** 2) * (n * 1.7 - .35), 0, 1)[..., None] * f
        s.a = s.a * (1 - v) + np.array(cor, np.float32) * v
        return s

    def fala(s, texto, x, y, t, tam=80, giro=0, cor=(36, 22, 12), esp=False):
        """Balão de fala com letra de gibi."""
        im = objeto('balaofala')
        if esp:
            im = im.transpose(Image.FLIP_LEFT_RIGHT)
        im = im.copy(); d = ImageDraw.Draw(im)
        ft = ImageFont.truetype(str(FONTE), tam)
        d.multiline_text((im.width * .5, im.height * .40), texto, font=ft, fill=cor, anchor='mm', align='center', spacing=2)
        return s.coisa(im, x, y, t, giro=giro, amb=.35, escuro=0)

    def multidao(s, nomes, y, alt, sem=2, tom=(.10, .07, .08)):
        """Plateia em silhueta, na frente de tudo."""
        g = np.random.default_rng(sem)
        for k, (n, p) in enumerate(nomes):
            im = gente(n, p); a = np.asarray(im).copy()
            a[..., :3] = (np.array(tom) * 255 * g.uniform(.8, 1.3)).astype(np.uint8)
            s.poe(Image.fromarray(a, 'RGBA'), (k + .5) / len(nomes) + g.uniform(-.03, .03), y + g.uniform(0, .05), alt * g.uniform(.92, 1.08), esp=g.random() < .5, topo=True, amb=0, borda=.55, sombra=0, escuro=0, envolve=.1, borra=1.2)
        return s

    # ---- fim ----
    def fim(s, tom=(1, 1, 1), sat=1.05, contraste=1.06, v=.34, brilho=.20, papel=.014):
        a = np.clip(s.a, 0, 1)
        claro = cv2.GaussianBlur(np.clip(a - .62, 0, 1) * 1.6, (0, 0), 22)
        a = 1 - (1 - a) * (1 - np.clip(claro * brilho * 2, 0, 1))
        c = a.mean(-1, keepdims=True)
        a = np.clip(c + (a - c) * sat, 0, 1)
        a = np.clip((a - .46) * contraste + .46, 0, 1) * np.array(tom, np.float32)
        a = grao(np.clip(a, 0, 1), papel, s.sem)
        return np.clip(vinheta(a, v), 0, 1)
