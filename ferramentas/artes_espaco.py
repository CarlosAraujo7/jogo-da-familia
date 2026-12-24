"""Artes do Modo História no espaço (campanha 2) feitas a partir das que já existem em acervo/artes/espaco.

Enquanto as artes próprias não saem do Gemini, este script:
- recorta as fichas de corpo inteiro do Carlos e da Virna (fundo cinza liso) e cria a versão vilã por troca de paleta,
  como nos jogos de luta: a Virna em azul-gelo e prata, o Carlos em brasa e carvão (jogo/reacoes/corpo-espaco-*.webp);
- corta os rostos de cada expressão para o painel do duelo (jogo/reacoes/rosto-espaco-*);
- monta a arte provisória dos dois chefes vilões, das cartas novas (recortes de outras artes) e das Sincros;
- monta os 9 cenários largos dos capítulos (1920 x 1080), a partir das artes dos lugares ou desenhados aqui
  (campo de asteroides, nebulosa e buraco negro).

As provisórias ficam em acervo/artes/espaco, com o nome da arte definitiva, e a lista delas em provisorias.json. Quando a arte
do Gemini chegar e for salva com o mesmo nome, ela é que vale: --refazer só troca arquivo que este script gravou.
Uso:  python -I ferramentas/artes_espaco.py [corpos] [cartas] [rostos] [cenarios] [--refazer]   (sem nada: tudo)
"""
import hashlib
import json
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / 'acervo' / 'artes' / 'espaco'
RE = RAIZ / 'jogo' / 'reacoes'
REFAZER = '--refazer' in sys.argv
PARTES = [a for a in sys.argv[1:] if not a.startswith('-')]
LISTA = ORIGEM / 'provisorias.json'
FEITAS = json.loads(LISTA.read_text(encoding='utf-8')) if LISTA.exists() else {}
sha = lambda f: hashlib.sha1(f.read_bytes()).hexdigest()


def abre(nome):
    f = next((a for a in ORIGEM.iterdir() if a.stem == nome), None)
    if not f:
        raise SystemExit('Falta a arte ' + nome)
    im = Image.open(f).convert('RGB')
    if im.width != 864:
        im = im.resize((864, round(im.height * 864 / im.width)), Image.LANCZOS)
    return im


# ---------- cor ----------
def hsv(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx, mn = a.max(-1), a.min(-1)
    d = mx - mn
    h = np.zeros_like(mx)
    m = d > 1e-6
    k = m & (mx == r); h[k] = ((g - b)[k] / d[k]) % 6
    k = m & (mx == g) & (mx != r); h[k] = (b - r)[k] / d[k] + 2
    k = m & (mx == b) & (mx != r) & (mx != g); h[k] = (r - g)[k] / d[k] + 4
    return h * 60, np.where(mx > 0, d / np.maximum(mx, 1e-6), 0), mx


def rgb(h, s, v):
    h = (h % 360) / 60
    i = np.floor(h).astype(int) % 6
    f = h - np.floor(h)
    p, q, t = v * (1 - s), v * (1 - s * f), v * (1 - s * (1 - f))
    return np.stack([np.choose(i, [v, q, p, p, t, v]), np.choose(i, [t, v, v, q, p, p]), np.choose(i, [p, p, t, v, v, q])], -1)


def degrau(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def faixa_matiz(h, a, b, borda=6):
    """1 dentro da faixa de matiz [a, b], caindo a 0 em `borda` graus (dá a volta no 360)."""
    c, r = (a + b) / 2, (b - a) / 2
    d = np.abs((h - c + 180) % 360 - 180)
    return 1 - degrau(d, r, r + borda)


def troca(a, mascara, h, s, v):
    n = rgb(np.broadcast_to(h, a.shape[:2]), np.clip(s, 0, 1), np.clip(v, 0, 1))
    return a * (1 - mascara[..., None]) + n * mascara[..., None]


def paleta_virna(a):
    """Vinho vira azul-gelo, dourado vira prata."""
    h, s, v = hsv(a)
    vinho = faixa_matiz(h, 326, 356, 5) * degrau(s, .28, .42) * degrau(v, .04, .1)
    a = troca(a, vinho, 209 + (((h - 342 + 180) % 360) - 180) * .25, s * .74, v * 1.1 + .035)
    ouro = faixa_matiz(h, 32, 58, 3.5) * degrau(s, .4, .5) * degrau(v, .14, .24)
    return troca(a, ouro, 208, s * .16, v * 1.04 + .02)


def paleta_carlos(a, regiao=None, jaleco=None):
    """Azul-marinho vira brasa; o jaleco branco vira carvão. `regiao` e `jaleco` limitam onde (0 a 1)."""
    h, s, v = hsv(a)
    um = np.ones(a.shape[:2])
    azul = faixa_matiz(h, 204, 238, 6) * degrau(s, .2, .34) * degrau(v, .05, .1) * (1 - degrau(v, .62, .74)) * (um if regiao is None else regiao)
    b = troca(a, azul, 9, s * 1.12, v * 1.06)
    # o jaleco inteiro (do branco ao contorno suavizado) numa curva só, para não sobrar pontinho claro na borda do traço
    claro = (1 - degrau(s, .13, .24)) * (um if jaleco is None else jaleco)
    return troca(b, claro, 14, np.full_like(s, .2), np.minimum(v, .055 + .235 * v ** 1.7))


def grade(a, mult, sat=1.0, gama=1.0):
    c = a.mean(-1, keepdims=True)
    return np.clip((c + (a - c) * sat) ** gama * np.array(mult), 0, 1)


# ---------- recorte das fichas ----------
def recorta(im, sementes=()):
    a = np.asarray(im).astype(np.float32)
    h, w = a.shape[:2]
    # o fundo é um cinza quase liso: a cor dele em cada ponto sai dos cantos (interpolada)
    q = 14
    c = [a[:q, :q].mean((0, 1)), a[:q, -q:].mean((0, 1)), a[-q:, :q].mean((0, 1)), a[-q:, -q:].mean((0, 1))]
    yy, xx = np.mgrid[0:h, 0:w]
    ty, tx = (yy / (h - 1))[..., None], (xx / (w - 1))[..., None]
    fundo = (c[0] * (1 - tx) + c[1] * tx) * (1 - ty) + (c[2] * (1 - tx) + c[3] * tx) * ty
    dist = np.abs(a - fundo).max(-1)
    parecido = dist < 11
    rot, n = nd.label(parecido)
    borda = np.unique(np.concatenate([rot[0], rot[-1], rot[:, 0], rot[:, -1]]))
    fora = np.isin(rot, borda[borda > 0])
    for x, y in sementes:  # vãos fechados (entre o braço e o corpo, entre as pernas)
        if rot[y, x] > 0:
            fora |= rot == rot[y, x]
        else:
            print('  semente fora do fundo:', (x, y), a[y, x])
    fora = nd.binary_closing(fora, iterations=1) | fora
    dentro = ~fora
    # tira ilhas soltas
    r2, n2 = nd.label(dentro)
    tam = nd.sum(dentro, r2, range(1, n2 + 1))
    dentro = r2 == (1 + int(np.argmax(tam)))
    # borda suave: na faixa de 2 px junto do fundo, o quanto o pixel já escureceu em relação ao fundo (o contorno é preto)
    perto = nd.distance_transform_edt(dentro) <= 2.2
    lum, lf = a.mean(-1), fundo.mean(-1)
    parte = np.clip((lf - lum) / (lf - 40), 0, 1)
    alfa = np.where(dentro, np.where(perto, np.clip(parte * 1.25, 0, 1), 1), 0)
    cor = np.where(perto[..., None] & (alfa[..., None] > .02), (a - fundo * (1 - alfa[..., None])) / np.maximum(alfa[..., None], .02), a)
    return np.clip(cor, 0, 255) / 255, alfa


def luz_de_borda(cor, alfa, tom, dx, dy, forca):
    """Um filete de luz colorida no contorno do lado (dx, dy), como a luz do cenário batendo na figura."""
    s = nd.shift(alfa, (dy, dx), order=1, mode='constant')
    f = np.clip(alfa - s, 0, 1) * alfa
    f = nd.gaussian_filter(f, .8) * alfa * forca
    return np.clip(cor + np.array(tom) * f[..., None], 0, 1)


def salva_corpo(cor, alfa, nome):
    alvo = RE / (nome + '.webp')
    img = Image.fromarray((np.dstack([cor, alfa]) * 255 + .5).astype(np.uint8), 'RGBA')
    caixa = img.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()
    img = img.crop(caixa)
    img.save(alvo, 'WEBP', quality=88, method=6)
    print('corpo', nome, img.size)


# ---------- ruído para a geada e o calor ----------
def ruido(h, w, escala, sem=0, oitavas=4):
    g = np.random.default_rng(sem)
    out = np.zeros((h, w)); amp = 1; tot = 0
    for o in range(oitavas):
        e = max(2, int(escala / 2 ** o))
        gr = g.random((h // e + 3, w // e + 3))
        z = nd.zoom(gr, (h / (gr.shape[0] - 2), w / (gr.shape[1] - 2)), order=3)[:h, :w]
        out += z * amp; tot += amp; amp *= .5
    return np.clip(out / tot, 0, 1)


def geada(a, sem=3):
    """Geada de janela: ramos de gelo que crescem das bordas para dentro, com um véu branco atrás."""
    import cv2
    h, w = a.shape[:2]
    g = np.random.default_rng(sem)
    E = 2  # desenha no dobro do tamanho e reduz, para o traço sair fino
    tela = np.zeros((h * E, w * E), np.float32)

    def ramo(x, y, ang, comp, grosso, nivel):
        passo = 7 * E
        n = int(comp / 7)
        curva = g.normal(0, .012)
        for k in range(n):
            r = 1 - k / max(1, n)
            nx, ny = x + np.cos(ang) * passo, y + np.sin(ang) * passo
            cv2.line(tela, (int(x), int(y)), (int(nx), int(ny)), float(.35 + .65 * r), max(1, int(round(grosso * E * (.35 + .65 * r)))), cv2.LINE_AA)
            if nivel and k % 2 == 1:
                for sinal in (-1, 1):
                    ramo(nx, ny, ang + sinal * g.uniform(.85, 1.1), comp * .34 * r * g.uniform(.6, 1.1), grosso * .6, nivel - 1)
            x, y = nx, ny
            ang += curva + g.normal(0, .03)

    for _ in range(46):
        lado = g.integers(0, 4)
        c = g.uniform(70, 230) * (1.25 if g.random() < .3 else 1)
        p = g.random()
        x, y, ang = [(p * w, -4, np.pi / 2), (p * w, h + 4, -np.pi / 2), (-4, p * h, 0), (w + 4, p * h, np.pi)][lado]
        ramo(x * E, y * E, ang + g.normal(0, .45), c, 2.2, 2)
    r = cv2.resize(tela, (w, h), interpolation=cv2.INTER_AREA)
    yy, xx = np.mgrid[0:h, 0:w]
    beira = np.minimum(np.minimum(xx, w - xx) / w, np.minimum(yy, h - yy) / h)
    veu = (1 - degrau(beira, 0, .13 + .09 * ruido(h, w, 150, sem + 2))) * (.45 + .5 * ruido(h, w, 60, sem + 3))
    v = np.clip(veu * .8 + np.clip(r * 1.25, 0, 1) * .82 + nd.gaussian_filter(r, 5) * .35, 0, .95)
    return a * (1 - v[..., None]) + np.array([.9, .97, 1.0]) * v[..., None]


def calor(a, sem=5):
    """Ar tremendo embaixo, um clarão de forno e brasas subindo."""
    h, w = a.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(float)
    f = degrau(yy / h, .45, 1)
    dx = np.sin(yy / 15 + np.sin(xx / 70) * 1.6) * 5 * f
    b = np.stack([nd.map_coordinates(a[..., c], [yy, np.clip(xx + dx, 0, w - 1)], order=1) for c in range(3)], -1)
    n = ruido(h, w, 150, sem)
    luz = degrau(yy / h, .52, 1.02) * (.45 + .8 * n)
    b = 1 - (1 - b) * (1 - np.array([1, .45, .12]) * np.clip(luz, 0, 1)[..., None] * .5)
    g = np.random.default_rng(sem + 1)
    br = np.zeros((h, w))
    for _ in range(70):
        x, y, r = g.random() * w, h * (1 - g.random() ** 1.6 * .8), .8 + g.random() * 2.6
        x0, x1, y0, y1 = int(max(0, x - 9)), int(min(w, x + 10)), int(max(0, y - 9)), int(min(h, y + 10))
        if x1 > x0 and y1 > y0:
            d = np.hypot(xx[y0:y1, x0:x1] - x, yy[y0:y1, x0:x1] - y)
            br[y0:y1, x0:x1] = np.maximum(br[y0:y1, x0:x1], np.exp(-(d / r) ** 2) + .3 * np.exp(-(d / (r * 2.6)) ** 2))
    return 1 - (1 - b) * (1 - np.array([1, .72, .34]) * np.clip(br, 0, 1)[..., None])


def pode(nome):
    """Dá para gravar: não existe ainda, ou existe, foi este script que fez e pediram para refazer."""
    alvo = ORIGEM / (nome + '.png')
    if not alvo.exists():
        return not any(f.stem == nome for f in ORIGEM.iterdir())
    return REFAZER and FEITAS.get(nome) == sha(alvo)


def carta(nome, a):
    """a: matriz de 0 a 1, ou uma função que a devolve (só roda se for gravar)."""
    if not pode(nome):
        print('já existe, não mexo:', nome)
        return
    a = a() if callable(a) else a
    alvo = ORIGEM / (nome + '.png')
    im = a if isinstance(a, Image.Image) else Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))
    im.save(alvo)
    FEITAS[nome] = sha(alvo)
    LISTA.write_text(json.dumps(FEITAS, indent=1, sort_keys=True), encoding='utf-8')
    print('provisória', alvo.name, im.width, 'x', im.height)


def amplia(im, caixa, w=864):
    c = im.crop(caixa)
    c = c.resize((w, round(w * c.height / c.width)), Image.LANCZOS)
    return c.filter(ImageFilter.UnsharpMask(1.6, 70, 2))


def corpos():
    RE.mkdir(exist_ok=True)
    carlos, virna = abre('ficha-espaco-carlos'), abre('ficha-espaco-virna')
    cor, alfa = recorta(carlos, [(432 + 0, 940), (272, 660)])
    salva_corpo(cor, alfa, 'corpo-espaco-carlos-bem-ataque')
    abaixo = degrau(np.mgrid[0:cor.shape[0], 0:cor.shape[1]][0], 222, 236)
    # o jaleco vai do pescoço para baixo, menos o aparelho que ele segura
    fora = Image.new('L', carlos.size, 0)
    ImageDraw.Draw(fora).polygon([(478, 556), (590, 530), (604, 588), (640, 590), (684, 656), (520, 702)], fill=255)
    abaixo = abaixo * (1 - np.asarray(fora.filter(ImageFilter.GaussianBlur(1.5))) / 255)
    x = grade(paleta_carlos(cor, None, abaixo), (1.04, .96, .9), 1.02)
    salva_corpo(luz_de_borda(x, alfa, (1, .46, .16), 4, -2, .95), alfa, 'corpo-espaco-carlos-mal-ataque')
    cor, alfa = recorta(virna, [(447, 960)])
    salva_corpo(cor, alfa, 'corpo-espaco-virna-bem-ataque')
    x = grade(paleta_virna(cor), (.93, .99, 1.07), .96)
    salva_corpo(luz_de_borda(x, alfa, (.5, .82, 1), -4, -2, .8), alfa, 'corpo-espaco-virna-mal-ataque')


def chefes():
    if not pode('carta-espaco-carlos-fornalha') and not pode('carta-espaco-virna-zero'):
        return
    base = np.asarray(amplia(abre('carta-espaco-autodestruicao'), (432, 82, 864, 658))).astype(np.float32) / 255
    h, w = base.shape[:2]
    m = Image.new('L', (w, h), 0)
    E = w / 648
    ImageDraw.Draw(m).polygon([(x * E, y * E) for x, y in ((352, 292), (394, 316), (446, 402), (545, 426), (602, 520), (650, 562), (650, 870), (-2, 870), (-2, 452), (60, 438), (92, 380), (128, 398), (190, 470), (214, 500), (262, 478), (330, 402), (343, 330))], fill=255)
    c = paleta_carlos(base, None, np.asarray(m.filter(ImageFilter.GaussianBlur(2))) / 255)
    carta('carta-espaco-carlos-fornalha', calor(grade(c, (1.14, .86, .66), 1.05)))
    base = np.asarray(amplia(abre('carta-espaco-virna-capita').transpose(Image.FLIP_LEFT_RIGHT), (0, 132, 765, 1152))).astype(np.float32) / 255
    carta('carta-espaco-virna-zero', geada(grade(paleta_virna(base), (.8, .95, 1.12), .9)))


# ---------- cartas provisórias ----------
f1 = lambda im: np.asarray(im.convert('RGB')).astype(np.float32) / 255
im8 = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8))


def nitido(im, w, h=None, voltas=3, forca=.42):
    """Amplia um desenho e refaz o contorno: depois do Lanczos, cada volta puxa a borda para o lado mais próximo
    (filtro de choque), o que devolve o traço firme do desenho em vez do borrado da ampliação."""
    h = h or round(im.height * w / im.width)
    if w <= im.width * 1.15:
        return im.resize((w, h), Image.LANCZOS)
    a = cv2.resize(np.asarray(im.convert('RGB')), (w, h), interpolation=cv2.INTER_LANCZOS4).astype(np.float32) / 255
    k = np.ones((3, 3), np.uint8)
    for _ in range(voltas):
        g = cv2.GaussianBlur(cv2.cvtColor(a, cv2.COLOR_RGB2GRAY), (0, 0), 1.4)
        lap = cv2.Laplacian(g, cv2.CV_32F, ksize=3)
        quanto = np.clip(np.abs(lap) * 26, 0, 1)[..., None] * forca
        a = a * (1 - quanto) + np.where((lap < 0)[..., None], cv2.dilate(a, k), cv2.erode(a, k)) * quanto
    a = cv2.bilateralFilter(a, 5, .05, 2)
    return im8(a)


def corte(nome, x, y, larg, espelha=False, gira=False):
    """Um pedaço 3:4 da arte `nome` (x, y e largura em fração da largura e da altura), do tamanho de uma carta."""
    im = abre(nome)
    w = larg * im.width
    x0, y0 = x * im.width, y * im.height
    c = im.crop((round(x0), round(y0), round(x0 + w), round(y0 + w * 4 / 3)))
    if gira:
        c = c.transpose(Image.ROTATE_180)
    if espelha:
        c = c.transpose(Image.FLIP_LEFT_RIGHT)
    return nitido(c, 864, 1152)


def quente(a, k=1.0):
    return grade(a, (1 + .16 * k, 1 - .06 * k, 1 - .3 * k), 1.04)


def frio(a, k=1.0):
    return grade(a, (1 - .26 * k, 1 - .02 * k, 1 + .14 * k), .92)


def divide(a, b, inclina=.24, linha=(1, .96, .88)):
    """Duas artes numa só, separadas por uma diagonal com um filete claro."""
    h, w = a.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    d = (xx / w - .5) + (yy / h - .5) * inclina * 2
    m = degrau(d * w, -1.2, 1.2)[..., None]
    c = a * (1 - m) + b * m
    f = np.exp(-(d * w / 3.2) ** 2)[..., None]
    return c * (1 - f) + np.array(linha) * f


def visor(texto, cor, w=864, h=1152):
    """O painel do termostato na parede: moldura de metal, visor escuro e o número em segmentos."""
    fundo = f1(nitido(abre('carta-espaco-briga-ar').crop((300, 0, 564, 352)), w, h))
    fundo = cv2.GaussianBlur(fundo.astype(np.float32), (0, 0), 14) * .62
    im = im8(fundo)
    d = ImageDraw.Draw(im)
    def caixa(x0, y0, x1, y1, r, claro, escuro, borda=(18, 22, 26)):
        lum = Image.new('RGB', (1, y1 - y0))
        for y in range(y1 - y0):
            t = y / (y1 - y0)
            lum.putpixel((0, y), tuple(round(a + (b - a) * t) for a, b in zip(claro, escuro)))
        m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle((x0, y0, x1, y1), r, fill=255)
        g = Image.new('RGB', im.size); g.paste(lum.resize((x1 - x0, y1 - y0)), (x0, y0))
        im.paste(g, (0, 0), m)
        d.rounded_rectangle((x0, y0, x1, y1), r, outline=borda, width=7)
    caixa(112, 236, 752, 936, 46, (150, 164, 172), (84, 97, 106))
    caixa(150, 274, 714, 898, 30, (112, 125, 133), (66, 78, 87))
    caixa(196, 326, 668, 640, 18, (16, 26, 28), (8, 14, 16))
    # números de sete segmentos, com um halo discreto
    seg = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abfgcd'}
    luz = Image.new('L', im.size, 0); L = ImageDraw.Draw(luz)
    x, y, a, b, e = 252, 378, 120, 210, 24
    for ch in texto:
        for s_ in seg[ch]:
            p = {'a': (x + e, y, x + a - e, y + e), 'd': (x + e, y + b - e, x + a - e, y + b), 'g': (x + e, y + b // 2 - e // 2, x + a - e, y + b // 2 + e // 2),
                 'f': (x, y + e // 2, x + e, y + b // 2 - 4), 'b': (x + a - e, y + e // 2, x + a, y + b // 2 - 4), 'e': (x, y + b // 2 + 4, x + e, y + b - e // 2), 'c': (x + a - e, y + b // 2 + 4, x + a, y + b - e // 2)}[s_]
            L.rounded_rectangle(p, 8, fill=255)
        x += a + 34
    L.ellipse((x + 2, y - 4, x + 44, y + 38), outline=255, width=11)
    b0 = f1(im); m = np.asarray(luz).astype(np.float32) / 255; c = np.array(cor)
    halo = cv2.GaussianBlur(m, (0, 0), 16) * .5
    b0 = 1 - (1 - b0) * (1 - c * halo[..., None]); b0 = b0 * (1 - m[..., None]) + c * m[..., None]
    im = im8(b0); d = ImageDraw.Draw(im)
    # botões e parafusos
    for cx, sinal in ((318, '-'), (546, '+')):
        d.ellipse((cx - 72, 696, cx + 72, 840), fill=(52, 62, 70), outline=(18, 22, 26), width=7)
        d.ellipse((cx - 56, 706, cx + 56, 818), fill=(134, 148, 157))
        d.rectangle((cx - 30, 756, cx + 30, 770), fill=(24, 30, 35))
        if sinal == '+':
            d.rectangle((cx - 7, 733, cx + 7, 793), fill=(24, 30, 35))
    for px, py in ((138, 262), (726, 262), (138, 910), (726, 910)):
        d.ellipse((px - 12, py - 12, px + 12, py + 12), fill=(196, 206, 212), outline=(24, 28, 32), width=3)
        d.line((px - 7, py - 5, px + 7, py + 5), fill=(60, 68, 74), width=3)
    return f1(im)


def boneco(nome, sementes, altura):
    cor, alfa = recorta(abre(nome) if isinstance(nome, str) else nome, sementes)
    a = np.dstack([cor, alfa])
    ys, xs = np.nonzero(alfa > .5)
    a = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA')
    return im.resize((round(im.width * altura / im.height), altura), Image.LANCZOS)


def cartas():
    chefes()
    C = {
        'carta-espaco-carlos-casaco': lambda: corte('carta-espaco-briga-ar', 0, .13, .5),
        'carta-espaco-virna-leque': lambda: corte('carta-espaco-briga-ar', .53, .15, .47),
        'carta-espaco-kaua': lambda: corte('carta-espaco-cadetes', .04, .15, .56),
        'carta-espaco-ian': lambda: corte('carta-espaco-cadetes', .46, .0, .54),
        'carta-espaco-no-maximo': lambda: quente(f1(corte('carta-espaco-alien-ar', .08, .36, .5)), .55),
        'carta-espaco-gravidade': lambda: corte('carta-espaco-cadetes', 0, 0, 1, gira=True),
        'carta-espaco-reentrada': lambda: quente(f1(corte('carta-espaco-tia-rejane', .02, .03, .42)), .5),
        'carta-espaco-atalho': lambda: corte('carta-espaco-milena-hiperespaco', .48, .06, .52, espelha=True),
        'carta-espaco-cinto': lambda: corte('carta-espaco-milena-piloto', .26, .42, .56),
        'carta-espaco-passeio': lambda: corte('carta-espaco-descompressao', .02, .02, .72, espelha=True),
        'carta-espaco-conta': lambda: corte('carta-espaco-tio-zene', .3, .42, .56),
        'carta-espaco-pilhas': lambda: corte('carta-espaco-venancio', .1, .46, .52),
        'carta-espaco-vinte-tres': lambda: visor('23', (.62, 1, .78)),
        'carta-espaco-sinal': sinal,
        'carta-espaco-manutencao': lambda: corte('carta-espaco-paulo', .2, .12, .62),
        'carta-espaco-choque': choque,
        'carta-sincro-nave-gemeos': gemeos,
        'carta-sincro-nave-gatos': gatos,
        'carta-sincro-nave-tripulacao': tripulacao,
    }
    for nome, faz in C.items():
        carta(nome, faz)


def sinal():
    """Os monitores da Tia Bibia fora do ar."""
    im = corte('carta-espaco-tia-bibia', .0, .4, .44)
    a = f1(im); g = np.random.default_rng(3)
    h, s_, v = hsv(a)
    tela = nd.binary_opening((faixa_matiz(h, 90, 170, 12) * (s_ > .18) * (v < .62)) > .5, iterations=3)
    tela = nd.binary_closing(tela, iterations=14)
    tela = cv2.GaussianBlur(tela.astype(np.float32), (0, 0), 2)
    chuv = nd.zoom(g.random((a.shape[0] // 4, a.shape[1] // 5)), (4, 5), order=0)
    chuv = np.pad(chuv, ((0, a.shape[0] - chuv.shape[0]), (0, a.shape[1] - chuv.shape[1])), mode='edge')
    linhas = .82 + .18 * np.sin(np.arange(a.shape[0]) / 2.4)[:, None]
    est = (.2 + .62 * chuv) * linhas
    b = np.stack([est * .92, est, est * 1.02], -1)
    return a * (1 - tela[..., None]) + b * tela[..., None]


def choque():
    a = f1(corte('carta-espaco-briga-ar', .1, .06, .8))
    return divide(calor(quente(a, 1.3)), geada(frio(a, 1.1), 8), .16)


def gemeos():
    im = abre('carta-espaco-alien-ar')
    a = f1(im)
    h, s_, v = hsv(a)
    # a pele azul do gêmeo do quente vira laranja; o gelo do painel vira brasa pelo filtro de calor
    pele = faixa_matiz(h, 178, 214, 10) * degrau(s_, .16, .3)
    yy = np.mgrid[0:a.shape[0], 0:a.shape[1]][0] / a.shape[0]
    pele = pele * (1 - degrau(yy, .6, .66))
    b = troca(a, pele, 14, s_ * 1.12, v * 1.04)
    b = calor(quente(b, 1.0), 9)[:, ::-1]
    cima = f1(nitido(im8(a).crop((110, 60, 794, 756)), 864, 879))
    baixo = f1(nitido(im8(b).crop((70, 60, 754, 756)), 864, 879))
    tela_a = np.zeros((1152, 864, 3), np.float32); tela_b = np.zeros_like(tela_a)
    tela_a[:879] = cima; tela_b[1152 - 879:] = baixo
    yy, xx = np.mgrid[0:1152, 0:864]
    d = (yy - 576) + (xx - 432) * .42
    m = degrau(d, -1.4, 1.4)[..., None]
    c = tela_a * (1 - m) + tela_b * m
    f = np.exp(-(d / 4) ** 2)[..., None]
    return c * (1 - f) + np.array([1, .97, .9]) * f


def gatos():
    """A frota: a Imperatriz no trono em cima e a Amora de capacete avançando embaixo."""
    a = f1(corte('carta-espaco-gata-mae', .06, .08, .88))
    b = f1(corte('carta-espaco-amora', .0, .06, 1, espelha=True))
    yy, xx = np.mgrid[0:1152, 0:864]
    ta = np.zeros_like(a); ta[:1152 - 70] = a[70:]
    tb = np.zeros_like(b); tb[330:] = b[:1152 - 330]
    d = (yy - 545) - (xx - 432) * .34
    m = degrau(d, -1.4, 1.4)[..., None]
    c = ta * (1 - m) + tb * m
    f = np.exp(-(d / 4) ** 2)[..., None]
    return c * (1 - f) + np.array([1, .95, .84]) * f


def tripulacao():
    """A foto oficial: os quatro na Ponte de Comando."""
    fundo = abre('lugar-espaco-ponte').crop((86, 0, 778, 922))
    fundo = im8(cv2.GaussianBlur(f1(nitido(fundo, 864, 1152)), (0, 0), 2.2) * .8)
    mil = abre('ficha-espaco-milena')
    mil = mil.crop((0, 0, round(864 * .425), 1152))
    G = [(boneco('ficha-espaco-pedro', [], 900), 40, 176), (boneco(mil, [], 820), 628, 262),
         (boneco('ficha-espaco-carlos', [(432, 940)], 1010), 170, 226), (boneco('ficha-espaco-virna', [(447, 960)], 940), 388, 300)]
    tela = fundo.convert('RGBA')
    for im, x, y in G:
        som = Image.new('RGBA', tela.size, (0, 0, 0, 0))
        som.paste((0, 0, 0, 120), (x - 10, y + 8), im.getchannel('A'))
        tela = Image.alpha_composite(tela, som.filter(ImageFilter.GaussianBlur(14)))
        camada = Image.new('RGBA', tela.size, (0, 0, 0, 0)); camada.paste(im, (x, y), im)
        tela = Image.alpha_composite(tela, camada)
    a = f1(tela)
    yy = np.mgrid[0:1152, 0:864][0] / 1152
    return grade(a, (1.02, .99, .95), 1.0) * (1 - .35 * degrau(yy, .82, 1.02))[..., None]


# ---------- rostos do painel do duelo ----------
def rostos():
    # nome: (arte, x do centro, y do centro, lado) em pixels da arte de 864 de largura; 'q' e 'f' = luz quente ou fria do vilão
    R = {
        'carlos-bem-calma': ('ficha-espaco-carlos', 432, 158, 208, ''), 'carlos-bem-ataque': ('carta-espaco-carlos-cientista', 482, 318, 400, ''),
        'carlos-bem-vitoria': ('carta-espaco-carlos-buraco-negro', 468, 262, 372, ''), 'carlos-bem-dor': ('carta-espaco-diario', 470, 330, 360, ''), 'carlos-bem-susto': ('carta-espaco-briga-ar', 284, 300, 270, ''),
        'virna-bem-calma': ('ficha-espaco-virna', 432, 172, 210, ''), 'virna-bem-ataque': ('carta-espaco-virna-capita', 374, 330, 330, ''),
        'virna-bem-vitoria': ('carta-espaco-virna-comando', 452, 270, 372, ''), 'virna-bem-dor': ('carta-espaco-briga-ar', 650, 345, 262, ''), 'virna-bem-susto': ('carta-espaco-autodestruicao', 272, 332, 270, ''),
        'carlos-mal-calma': ('carta-espaco-carlos-fornalha', 330, 400, 520, ''), 'carlos-mal-ataque': ('carta-espaco-carlos-fornalha', 330, 380, 440, ''),
        'carlos-mal-vitoria': ('carta-espaco-carlos-buraco-negro', 468, 262, 372, 'q'), 'carlos-mal-dor': ('carta-espaco-diario', 470, 330, 360, 'q'), 'carlos-mal-susto': ('carta-espaco-briga-ar', 284, 300, 270, 'q'),
        'virna-mal-calma': ('carta-espaco-virna-zero', 538, 270, 340, ''), 'virna-mal-ataque': ('carta-espaco-virna-zero', 538, 262, 290, ''),
        'virna-mal-vitoria': ('carta-espaco-virna-comando', 452, 270, 372, 'f'), 'virna-mal-dor': ('carta-espaco-briga-ar', 650, 345, 262, 'f'), 'virna-mal-susto': ('carta-espaco-autodestruicao', 272, 332, 270, 'f'),
    }
    for nome, (arte, x, y, lado, luz) in R.items():
        im = abre(arte)
        a = f1(im.crop((x - lado // 2, y - lado // 2, x + lado // 2, y + lado // 2)).resize((184, 184), Image.LANCZOS))
        if luz == 'q':
            a = grade(paleta_carlos(a), (1.16, .88, .7), 1.03)
        if luz == 'f':
            a = grade(paleta_virna(a), (.8, .95, 1.12), .92)
        im8(a).filter(ImageFilter.UnsharpMask(1, 60, 2)).save(RE / f'rosto-espaco-{nome}.webp', 'WEBP', quality=88, method=6)
    print(len(R), 'rostos em', RE)


def main():
    for nome, faz in (('corpos', corpos), ('cartas', cartas), ('rostos', rostos)):
        if not PARTES or nome in PARTES:
            faz()


if __name__ == '__main__':
    main()
