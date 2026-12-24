"""Artes provisórias das cartas novas do Modo História (v166): reino e nave.

Cada carta é uma função curta que monta a cena com ferramentas/montagem.py. As artes vão para acervo/artes/historia
(reino) e acervo/artes/espaco (nave) com o nome da arte definitiva; a lista delas fica em provisorias.json. Quando a
versão pintada no Gemini for salva com o mesmo nome, ela é que vale: --refazer só troca o que este script gravou.
Uso:  python -I ferramentas/artes_reino.py [parte do nome ...] [--refazer] [--prancha=arquivo.jpg]   (sem nada: todas)
Depois: python -I ferramentas/artes_jogo.py
"""
import hashlib
import json
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import numpy as np  # noqa: E402
from PIL import Image  # noqa: E402

from montagem import ACERVO, H, W, Cena, da_ficha, filhote, gente, junta, matiz, objeto, recorta_arte  # noqa: E402
from artes_espaco import degrau, f1, im8, ruido  # noqa: E402

OURO, FOGO, VERDE, AZUL, ROSA, ROXO, LUA = (1, .78, .36), (1, .52, .20), (.45, 1, .55), (.45, .75, 1), (1, .55, .68), (.62, .42, .95), (.72, .82, 1)
A = {}


def arte(nome):
    def _(f):
        A[nome] = f
        return f
    return _


# ================= pessoas do reino =================
@arte('historia-josineide')
def _():
    c = Cena('torre', y=.1, z=1.25, borra=1.6).brilho(.80, .34, .55, VERDE, .5)
    c.coisa('cristal', .80, .37, .62, giro=-7, borda=.2, luz=.12).brilho(.80, .33, .16, (.8, 1, .85), .35)
    c.voa('cristal', 7, (.52, .06, 1, .72), (.05, .11), sem=3, giro=50, evita=(.8, .37, .24), borda=.2)
    c.pessoa('josineide', 'magia', .37, .115, 1.16)
    return c.faiscas(46, (.45, .05, 1, .75), (.6, 1, .7), (1, 2.6)).fim()


@arte('historia-seu-placido')
def _():
    c = Cena('arena-castelo', x=.5, y=.5, z=1.0, borra=1.6).brilho(.5, .30, .7, (1, .72, .45), .35)
    c.pessoa('seu-placido', 'gancho', .48, .17, 1.18, segura=('espada', .66, 72, .15))
    return c.faiscas(26, (.1, .3, .95, .9), (1, .8, .5)).fim()


@arte('historia-jordelia')
def _():
    c = Cena('arena-floresta', x=.25, y=.4, z=1.15, borra=1.6)
    c.pessoa('jordelia', 'golpe', .36, .12, 1.16)
    for x, y, t, g, b in ((.86, .245, .46, 3, 0), (.93, .43, .40, -4, 1.4), (.80, .10, .36, 8, 2.2)):
        c.coisa('flecha', x, y, t, giro=g, borra=b)
    c.voa('folhinha', 9, (.02, .04, 1, .7), (.035, .065), sem=5, borra=(0, 2), evita=(.36, .3, .24))
    return c.faiscas(40, (0, .05, 1, .7), (.95, 1, .7), (1, 2.4)).fim()


@arte('historia-nilo')
def _():
    c = Cena('taverna', y=.05, z=1.2, borra=1.8).brilho(.5, .32, .7, OURO, .22)
    c.pessoa('nilo', 'carrega', .49, .12, 1.10)
    c.brilho(.20, .26, .2, AZUL, .5).coisa('pocao-limpo', .19, .27, .27, giro=14)
    c.brilho(.82, .24, .2, VERDE, .5).coisa('pocao-limpo', .82, .25, .27, giro=-18, cor=(-85, 1.05, 1), esp=True)
    c.brilho(.80, .56, .2, (.9, .6, .3), .35).coisa('luta-caneca-casa', .81, .565, .25, giro=-6)
    return c.faiscas(30, (0, .05, 1, .75), (.7, .9, 1), (1, 2.6)).fim()


@arte('historia-camelia')
def _():
    c = Cena('trono', y=.15, z=1.15, borra=1.4).raios(.5, .30, (1, .85, .5), 14, .32, larg=.7).brilho(.5, .30, .6, OURO, .5)
    c.pessoa('camelia', 'gancho', .47, .17, 1.18, luz=.05, segura=('espada', .64, 76, .15, {'luz': .1}))
    return c.faiscas(60, (.05, .05, .95, .8), (1, .85, .5)).fim()


@arte('historia-duda')
def _():
    c = Cena('torre-sombria', y=.0, z=1.2, borra=1.6, tom=(.95, .92, 1.08)).brilho(.78, .20, .6, (.80, .72, 1), .45)
    for x, y, t, g, b in ((.80, .15, .34, -28, 0), (.92, .38, .24, -34, .8), (.62, .06, .20, -24, 1.4), (.12, .14, .20, -30, 1.6)):
        c.brilho(x, y, t * .5, OURO, .35).coisa('estrela', x, y, t, giro=g, borra=b, amb=0, sombra=0, esp=True)
    c.pessoa('duda', 'golpe', .40, .12, 1.14)
    return c.faiscas(80, (0, .02, 1, .75), (.85, .80, 1), (1, 2.6)).fim()


@arte('historia-chiquinho')
def _():
    c = Cena('estrada', x=.5, y=.7, z=1.2, esp=True, borra=1.4, tom=(1.08, .94, .78)).brilho(.85, .15, .7, OURO, .5)
    c.pessoa('chiquinho', 'vitoria', .44, .115, 1.16)
    c.coisa('mala', .83, .585, .40, giro=-4)
    c.coisa('imp-poeira', .5, .93, 1.2, alfa=.6, borra=2, sombra=0)
    return c.faiscas(30, (0, .1, 1, .8), (1, .85, .6), (1, 2.6)).fim()


@arte('historia-karolyanne')
def _():
    c = Cena('torre-sombria', y=.0, z=1.15, borra=1.4, tom=(1.1, .82, .86)).brilho(.7, .12, .9, FOGO, .45)
    for x, y, t, g, b in ((.82, .13, .40, -138, 0), (.20, .20, .30, -132, .8), (.93, .42, .24, -140, 1.2), (.44, .05, .22, -130, 1.8)):
        c.brilho(x, y, t * .6, FOGO, .5).coisa('fogo', x, y, t, giro=g, borra=b, amb=0, sombra=0)
    c.pessoa('karolyanne', 'gancho', .48, .135, 1.16)
    return c.faiscas(70, (0, .05, 1, .85), FOGO, (1.2, 3.4)).fim(tom=(1.03, .97, .96))


@arte('historia-anamary')
def _():
    c = Cena('trono', y=.2, z=1.2, borra=1.4).brilho(.68, .2, .55, OURO, .42)
    c.voa('moeda', 9, (.02, .05, .98, .62), (.05, .10), sem=11, giro=60, borra=(0, 1.6), evita=(.46, .32, .24))
    c.pessoa('anamary', 'vitoria', .46, .12, 1.16)
    c.voa('moeda', 8, (.5, .04, .98, .5), (.07, .12), sem=21, giro=70, evita=(.46, .32, .22))
    c.voa('moeda', 4, (.05, .5, .95, .72), (.15, .22), sem=31, giro=60, borra=(2.5, 4), evita=(.46, .4, .3))
    return c.faiscas(40, (.3, .05, 1, .7), OURO).fim()


@arte('historia-carlito')
def _():
    c = Cena('arena-taverna', x=.5, y=.62, z=2.1, borra=2.4, claro=.92).brilho(.5, .42, .8, FOGO, .45)
    c.pessoa('carlito', 'gancho', .47, .18, 1.16, segura=('martelo', .58, 58, .22))
    c.coisa('bigorna', .76, .74, .52)
    c.brilho(.74, .63, .28, FOGO, .6)
    return c.faiscas(110, (.35, .3, 1, .72), FOGO, (1.2, 3.6)).fim()


@arte('historia-placido-bardo')
def _():
    c = Cena('arena-taverna', x=.62, y=.35, z=1.35, borra=1.8).brilho(.75, .28, .6, OURO, .5)
    c.coisa('imp-notas', .80, .30, .66, amb=.2, sombra=0, alfa=.95)
    c.pessoa('placido', 'magia', .38, .115, 1.18)
    c.voa('notas', 5, (.05, .06, .98, .62), (.10, .16), sem=6, giro=18, evita=(.42, .32, .27), sombra=.2)
    return c.faiscas(50, (.3, .05, 1, .7), OURO).fim()


@arte('historia-virna-cupido')
def _():
    c = Cena('arena-castelo', x=.2, y=.5, z=1.1, borra=2, tom=(1.06, .92, .96)).brilho(.75, .22, .6, ROSA, .5)
    c.voa('coracao', 9, (.02, .05, .98, .7), (.05, .11), sem=8, giro=24, borra=(0, 1.8), evita=(.42, .36, .27))
    c.poe(objeto('corpo-virna-bem-ataque'), .43, .11, 1.12, topo=True)
    c.coisa('flechado', .83, .40, .36, giro=10).brilho(.83, .36, .2, ROSA, .3)
    return c.faiscas(50, (.3, .05, 1, .75), ROSA).fim()


def cravada():
    """A flecha sem a ponta: é a que já entrou na madeira."""
    f = objeto('flecha')
    return f.crop((0, 0, round(f.width * .84), f.height))


@arte('historia-pedro-escudo')
def _():
    c = Cena('salao', y=.2, z=1.1, borra=1.6).brilho(.8, .2, .6, OURO, .35)
    c.pessoa('pedro', 'carrega', .46, .11, 1.12)
    c.coisa('imp-forte', .80, .30, .42, amb=0, sombra=0, alfa=.9)
    c.coisa('escudo', .58, .60, .66, giro=8, borda=.6)
    c.coisa(cravada(), .73, .49, .30, giro=212, sombra=.4).coisa(cravada(), .60, .68, .28, giro=196, sombra=.4)
    return c.faiscas(50, (.5, .15, 1, .6), OURO).fim()


@arte('historia-milena-carroceira')
def _():
    c = Cena('estrada', y=.45, z=1.05, borra=1.6)
    c.coisa('carroca', .10, .60, .56, giro=9, borra=.8)
    c.pessoa('milena', 'gancho', .37, .10, .84)
    c.coisa('lhama', .55, .53, .92, giro=5, borda=.5)
    c.coisa('imp-poeira', .30, .80, .95, alfa=.75, borra=1.8, sombra=0).coisa('imp-poeira', .85, .86, .7, alfa=.6, borra=2.6, sombra=0)
    c.voa('pedra-bola', 7, (.05, .6, .95, .82), (.03, .07), sem=4, borra=(0, 2))
    return c.fim()


@arte('historia-carlos-disfarce')
def _():
    c = Cena('arena-trono', x=.35, y=.35, z=1.2, borra=1.8).brilho(.5, .25, .6, OURO, .3)
    im = objeto('corpo-carlos-bem-vitoria')
    im = junta(im, objeto('disfarce'), .452, .183, .235, -2)
    c.coisa('elmo', .13, .30, .26, giro=8, borra=.6).coisa('capa', .13, .62, .40, giro=4, borra=.6)
    c.coisa('coroaouro', .87, .27, .24, giro=-8, borra=.6).coisa('gorro', .87, .50, .25, giro=-6, borra=.6)
    c.poe(im, .52, .07, 1.22, topo=True)
    return c.faiscas(24, (.05, .05, .95, .7), OURO, (1, 2.4)).fim()


def carlotinho():
    k = 1.3416
    P = [(135, 283), (105, 255), (112, 222), (146, 208), (180, 128), (245, 72), (330, 58), (395, 84), (440, 128), (452, 166), (478, 188), (512, 250), (520, 312), (488, 342), (462, 330), (455, 362), (420, 384), (372, 392), (330, 388), (290, 350), (264, 330), (240, 347), (198, 342), (174, 308), (182, 270), (196, 236), (176, 246), (170, 272)]
    f = recorta_arte('fantasia/carta-fantasia-carlotinho.png', [(x * k, y * k) for x, y in P], 'carlotinho')
    return Image.open(f).convert('RGBA')


@arte('historia-carlotinho-bolso')
def _():
    c = Cena('taverna', y=1, z=1.35, borra=1.2).brilho(.5, .2, .7, OURO, .35)
    c.sombra(.5, .80, .46, .07, .6)
    c.coisa('caneca', .87, .40, .42, borra=1.8).coisa('vela', .12, .34, .30, borra=1.8).brilho(.12, .26, .2, OURO, .5)
    s = objeto('saco'); c.coisa(s, .5, .56, .78)
    c.coisa(carlotinho(), .50, .335, .50, giro=4)
    b = np.asarray(s).copy(); h = b.shape[0]; yy = np.arange(h)[:, None] / h; xx = np.arange(b.shape[1])[None] / b.shape[1]
    corte = .33 + .13 * np.sqrt(np.clip(1 - ((xx - .5) / .36) ** 2, 0, 1))
    b[..., 3] = (b[..., 3] * np.clip((yy - corte) * 60, 0, 1)).astype(np.uint8)
    c.coisa(Image.fromarray(b, 'RGBA'), .5, .56, .78, sombra=0)
    return c.faiscas(26, (.05, .05, .95, .7), OURO, (1, 2.6)).fim()


@arte('historia-amora-vidas')
def _():
    c = Cena('arena-rua', x=.05, y=.35, z=1.3, borra=1.8).brilho(.5, .3, .7, LUA, .32)
    for k, (x, y, h) in enumerate([(.14, .36, .46), (.86, .36, .46), (.26, .17, .42), (.74, .17, .42), (.08, .13, .36), (.92, .13, .36)]):
        c.pessoa('amora', ('guarda', 'golpe', 'pulo', 'forte', 'carrega', 'gancho')[k], x, y, h, esp=x > .5, alfa=.72, tinta=((.80, .90, 1), .7), sombra=0, borra=.6)
    c.pessoa('amora', 'vitoria', .50, .16, .92, borda=.8)
    return c.faiscas(46, (0, .05, 1, .75), LUA).fim()


@arte('historia-bibia-inquisidora')
def _():
    c = Cena('masmorra', y=.1, z=1.15, borra=1.6).brilho(.3, .2, .5, OURO, .35)
    c.pessoa('bibia', 'vitoria', .42, .115, 1.16)
    for x, y, t, g in ((.80, .19, .22, 10), (.93, .42, .16, -14), (.10, .22, .15, 12)):
        c.coisa('interroga', x, y, t, giro=g)
    c.coisa('lupa', .74, .55, .42, giro=8)
    return c.faiscas(26, (0, .05, 1, .7), OURO, (1, 2.4)).fim()


@arte('historia-zene-cofre')
def _():
    c = Cena('covil', y=.75, z=1.05, borra=1.2).brilho(.5, .45, .8, OURO, .32)
    c.pessoa('zene', 'defesa', .46, .115, 1.10)
    c.coisa('corrente', .80, .52, .46, giro=-4).coisa('saco', .17, .62, .42, giro=5)
    c.voa('moeda', 9, (.05, .56, .95, .78), (.06, .12), sem=9, giro=60, borra=(0, 1.2))
    return c.faiscas(40, (0, .2, 1, .8), OURO).fim()


@arte('historia-heitor-fiscal')
def _():
    c = Cena('cripta', y=.3, z=1.1, borra=1.4).brilho(.2, .2, .5, OURO, .3)
    c.coisa('contalonga', .15, .42, .72, giro=7, borra=.5)
    c.pessoa('heitor', 'magia', .52, .125, 1.12)
    c.coisa('catraca', .83, .66, .50, borda=.5)
    return c.faiscas(20, (0, .05, 1, .7), OURO, (1, 2.4)).fim()


@arte('historia-lucymar-dormir')
def _():
    c = Cena('arena-rua', x=.92, y=.3, z=1.2, borra=1.6, tom=(.86, .9, 1.05)).brilho(.18, .17, .42, LUA, .42)
    c.coisa('lua', .17, .17, .27, amb=0, luz=.15)
    c.pessoa('lucymar', 'gancho', .52, .17, 1.12, segura=(objeto('vela').rotate(-90, expand=True), .44, 88, .22))
    c.brilho(.68, .07, .34, OURO, .6)
    c.coisa('ronco', .17, .44, .30, giro=4).coisa('gorro', .85, .55, .30, giro=-10)
    return c.faiscas(40, (0, .03, 1, .6), LUA, (1, 2.2)).fim()


@arte('historia-placido')
def _():
    c = Cena('salao', y=.25, z=1.1, borra=1.8).raios(.5, .0, OURO, 9, .30, larg=.8).brilho(.5, .25, .7, OURO, .4)
    c.sombra(.52, .86, .34, .04, .6)
    c.pessoa('placido', 'pulo', .47, .10, .98)
    c.coisa('caneca', .14, .70, .30, borra=.4).coisa('caneca', .85, .74, .34, esp=True, borra=.4)
    c.voa('notas', 5, (.03, .06, .97, .42), (.10, .16), sem=21, giro=14, evita=(.47, .28, .27))
    return c.faiscas(50, (0, .05, 1, .7), OURO).fim()


# ================= truques do reino =================
@arte('historia-mapa')
def _():
    c = Cena('taverna', y=1, z=1.45, borra=1.0).brilho(.2, .1, .6, OURO, .35).sombra(.5, .42, .52, .24, .45)
    c.coisa('mapa', .50, .39, .96, giro=-6, escuro=.05)
    c.coisa('caneca', .87, .64, .42, giro=4, borra=.8).coisa('lupa', .24, .60, .42, giro=10)
    c.coisa('vela', .09, .20, .34, borra=1.2).brilho(.09, .10, .22, OURO, .55)
    return c.fim()


@arte('historia-cardapio')
def _():
    c = Cena('salao', y=.4, z=1.15, borra=2.2).brilho(.3, .2, .6, OURO, .3).sombra(.5, .72, .5, .06, .55)
    c.coisa('cardapio', .47, .39, .80, giro=-3)
    c.coisa('caneca', .82, .60, .36).coisa('panela', .20, .65, .38).coisa('pizza', .56, .73, .42, giro=8)
    return c.faiscas(18, (0, .05, 1, .7), OURO, (1, 2.4)).fim()


@arte('historia-ninhada')
def _():
    c = Cena('estrada', y=.9, z=1.3, borra=1.8, claro=1.06).brilho(.7, .1, .7, (1, .95, .7), .3)
    m, b = filhote(objeto('lhama'), .86, .20, k=.85), filhote(objeto('lhamabranca'), .86, .20, k=.85)
    c.sombra(.66, .52, .28, .03, .5).sombra(.38, .70, .32, .035, .5)
    c.coisa(b, .66, .345, .62).coisa(m, .38, .53, .72)
    c.voa('folhinha', 8, (.02, .04, 1, .7), (.03, .06), sem=2, borra=(0, 2))
    c.coisa('imp-poeira', .45, .78, .8, alfa=.55, borra=2, sombra=0)
    return c.fim()


@arte('historia-barril')
def _():
    c = Cena('salao', y=.35, z=1.15, borra=1.8).brilho(.70, .22, .5, FOGO, .4)
    c.pessoa('zene', 'vitoria', .33, .10, 1.10)
    c.sombra(.70, .84, .32, .04, .6).coisa('barril', .70, .53, .82, giro=2)
    c.brilho(.785, .24, .16, (1, .85, .5), .8)
    return c.faiscas(60, (.55, .08, 1, .45), FOGO).fim()


@arte('historia-tudo-nada')
def _():
    c = Cena('arena-castelo', x=.75, y=.45, z=1.2, borra=2, tom=(1.12, .86, .74)).brilho(.5, .35, .9, FOGO, .55)
    c.coisa('imp-fogo', .5, .33, 1.12, amb=0, sombra=0)
    c.coisa('chamas', .5, .76, 1.15, amb=0, sombra=0, alfa=.9)
    c.pessoa('pedro', 'vitoria', .5, .13, 1.12, borda=.9)
    return c.faiscas(110, (0, .05, 1, .85), FOGO).fim()


@arte('historia-mais-uma')
def _():
    c = Cena('arena-taverna', x=.55, y=.2, z=1.25, borra=1.8, claro=.9).brilho(.5, .22, .7, OURO, .55).raios(.5, .0, OURO, 10, .35, larg=.8)
    c.pessoa('placido', 'gancho', .50, .115, .86)
    c.voa('notas', 6, (.03, .06, .97, .45), (.09, .14), sem=12, giro=16, evita=(.5, .3, .26))
    c.multidao([('nilo', 'gancho'), ('duda', 'gancho'), ('carlito', 'gancho'), ('jordelia', 'gancho'), ('zene', 'gancho')], .50, .60, sem=5)
    return c.faiscas(50, (0, .05, 1, .55), OURO).fim()


@arte('historia-faxina')
def _():
    c = Cena('salao', y=.9, z=1.2, borra=1.8, claro=1.05).brilho(.5, .3, .7, OURO, .3)
    c.coisa('imp-vento', .66, .42, .86, sombra=0, alfa=.75)
    c.voa('pergaminho', 4, (.45, .08, .98, .62), (.13, .2), sem=3, giro=80, borra=(0, 1.4)).voa('figurinha', 3, (.45, .08, .98, .62), (.12, .16), sem=8, giro=90, borra=(0, 1.2))
    c.coisa('meia', .88, .50, .20, giro=-24)
    c.pessoa('milena', 'golpe', .36, .115, 1.12)
    c.coisa('vassoura', .66, .60, .78, giro=-38)
    c.coisa('imp-poeira', .74, .82, .8, alfa=.8, borra=1.4, sombra=0)
    return c.fim()


@arte('historia-bazar')
def _():
    c = Cena('arena-rua', x=.8, y=.55, z=1.15, borra=2, claro=1.05).brilho(.5, .25, .8, OURO, .32)
    c.coisa('capa', .13, .34, .42, giro=3, borra=.6).coisa('espada', .87, .33, .56, giro=80, borra=.6)
    c.pessoa('josineide', 'vitoria', .50, .10, 1.02)
    c.coisa('engradado', .20, .72, .46).coisa('engradado', .80, .73, .48, esp=True)
    c.coisa('elmo', .20, .525, .28, giro=-4).coisa('escudo', .80, .53, .34, giro=8).coisa('coroaouro', .50, .66, .26)
    return c.faiscas(24, (0, .05, 1, .7), OURO, (1, 2.6)).fim()


@arte('historia-encomenda')
def _():
    c = Cena('torre', y=.0, z=1.3, borra=1.8).brilho(.5, .12, .7, OURO, .4).sombra(.5, .82, .45, .05, .6)
    c.coisa('engradado', .50, .62, .74)
    c.coisa('pombo', .50, .27, .56)
    c.voa('folhinha', 5, (.02, .05, 1, .5), (.03, .05), sem=4, cor=(0, .1, 1.4), borra=(0, 1.5))
    return c.faiscas(24, (0, .05, 1, .7), OURO, (1, 2.4)).fim()


@arte('historia-silencio')
def _():
    c = Cena('torre', y=.25, z=1.1, borra=1.6)
    c.pessoa('rejane', 'magia', .40, .15, 1.10)
    c.fala('PSIU!', .73, .20, .54, tam=150, cor=(150, 24, 18))
    c.coisa('livro', .82, .60, .40, giro=-10)
    return c.faiscas(20, (0, .05, 1, .7), OURO, (1, 2.2)).fim()


@arte('historia-cara-coroa')
def _():
    c = Cena('salao', y=.2, z=1.2, borra=2.6, claro=.86).brilho(.5, .36, .7, OURO, .5)
    c.pessoa('zene', 'guarda', .22, .16, .98, borra=1.4)
    c.coisa('moedacoroa', .82, .22, .34, giro=16, borra=1).coisa('moedacara', .60, .42, .62, giro=-8, luz=.06)
    return c.faiscas(60, (.2, .05, 1, .75), OURO).fim()


@arte('historia-divide-conta')
def _():
    c = Cena('taverna', y=1, z=1.4, borra=1.0).brilho(.5, .1, .7, OURO, .3)
    e = objeto('contalonga'); e = e.resize((round(e.width * 1.75), e.height), Image.LANCZOS); a = np.asarray(e).copy(); w = a.shape[1]; yy, xx = np.mgrid[0:a.shape[0], 0:w]
    meio = w * .5 + np.interp(np.arange(a.shape[0]), np.arange(0, a.shape[0] + 40, 38), np.tile([-14, 14], a.shape[0])[:len(np.arange(0, a.shape[0] + 40, 38))])[:, None]
    esq, dir_ = a.copy(), a.copy(); esq[..., 3] = np.where(xx < meio, esq[..., 3], 0); dir_[..., 3] = np.where(xx >= meio, dir_[..., 3], 0)
    c.sombra(.5, .45, .42, .28, .4)
    c.coisa(Image.fromarray(esq, 'RGBA'), .43, .40, .98, giro=9).coisa(Image.fromarray(dir_, 'RGBA'), .59, .40, .98, giro=-9)
    c.coisa('caneca', .14, .56, .40).coisa('pizza', .84, .63, .46, giro=10)
    c.voa('moeda', 6, (.2, .60, .8, .78), (.08, .12), sem=6, giro=50)
    return c.fim()


@arte('historia-traz-mais')
def _():
    c = Cena('salao', y=.1, z=1.15, borra=1.8).brilho(.5, .2, .8, OURO, .4)
    c.pessoa('carlito', 'vitoria', .14, .20, .86, borra=.7).pessoa('duda', 'guarda', .86, .20, .84, esp=True, borra=.7)
    c.pessoa('jordelia', 'vitoria', .34, .15, .90).pessoa('nilo', 'vitoria', .68, .12, .94, esp=True)
    c.pessoa('chiquinho', 'vitoria', .51, .235, .92)
    t = Cena('taverna', y=1, z=1.9, borra=.6).a
    yy = np.arange(H)[:, None, None] / H; m = degrau(yy, .600, .612)
    c.a = c.a * (1 - m) + t * m
    c.sombra(.5, .60, .7, .03, .5)
    for x, y, q in ((.12, .60, .22), (.33, .64, .25), (.66, .63, .24), (.88, .60, .22)):
        c.coisa('caneca', x, y, q)
    c.coisa('pizza', .50, .70, .40)
    return c.faiscas(30, (0, .05, 1, .6), OURO).fim()


@arte('historia-ferias')
def _():
    c = Cena('arena-praia', x=.1, y=.5, z=1.0, borra=1.2)
    c.sombra(.74, .72, .34, .035, .45).coisa('guardasol', .74, .37, .86, giro=6)
    c.pessoa('heitor', 'vitoria', .36, .14, 1.02, amb=1.0)
    c.sombra(.80, .70, .22, .03, .5).coisa('mala', .82, .62, .40, giro=-3)
    return c.fim(tom=(1.02, 1, .97))


@arte('historia-imitacao')
def _():
    c = Cena('arena-castelo', x=.5, y=.5, z=1.05, borra=1.8).brilho(.5, .2, .8, OURO, .25)
    c.pessoa('seu-placido', 'gancho', .27, .15, 1.0, segura=('espada', .54, 74, .15))
    n = junta(gente('nilo', 'gancho'), objeto('panela'), .43, .135, .46, 6)
    c.pessoa('nilo', 'gancho', .73, .17, .98, segura=('vassoura', .62, 74, .30))
    return c.faiscas(20, (0, .05, 1, .7), OURO, (1, 2.4)).fim()


@arte('historia-queda-braco')
def _():
    c = Cena('salao', y=.2, z=1.15, borra=2).brilho(.5, .33, .6, OURO, .5)
    c.pessoa('carlito', 'golpe', .25, .15, .98).pessoa('pedro', 'golpe', .75, .15, 1.0, esp=True)
    c.coisa('imp-soco', .5, .325, .27, amb=0, sombra=0, alfa=.92)
    t = Cena('taverna', y=1, z=1.9, borra=.6).a
    m = degrau(np.arange(H)[:, None, None] / H, .620, .632); c.a = c.a * (1 - m) + t * m
    c.sombra(.5, .62, .7, .03, .5).coisa('caneca', .12, .66, .26, giro=-10).coisa('caneca', .88, .66, .26, giro=14)
    return c.faiscas(60, (.2, .1, .8, .6), OURO).fim()


@arte('historia-martelo-carlito')
def _():
    c = Cena('arena-taverna', x=.5, y=.62, z=2.2, borra=3, claro=.8).brilho(.45, .45, .9, FOGO, .5)
    c.sombra(.52, .82, .44, .05, .6).coisa('bigorna', .52, .64, .88)
    c.coisa('imp-forte', .40, .475, .56, amb=0, sombra=0, alfa=.95)
    c.coisa('martelo', .60, .28, .92, giro=222, borda=.6)
    return c.faiscas(150, (.05, .2, .95, .7), FOGO, (1.2, 4)).fim()


@arte('historia-uniao-pequenos')
def _():
    c = Cena('arena-rua', x=.1, y=.5, z=1.15, borra=1.8).brilho(.5, .3, .7, OURO, .35)
    def busto(im, x0, y0, x1, y1, some=.30):
        im = im.crop((round(im.width * x0), round(im.height * y0), round(im.width * x1), round(im.height * y1))); a = np.asarray(im).copy()
        yy = np.arange(a.shape[0])[:, None] / a.shape[0]; xx = np.abs(np.arange(a.shape[1])[None] / a.shape[1] - .5) * 2
        a[..., 3] = (a[..., 3] * (1 - degrau(yy, 1 - some, 1)) * (1 - degrau(xx, .86, 1))).astype(np.uint8)
        return Image.fromarray(a, 'RGBA')
    c.sombra(.5, .985, .36, .03, .6)
    c.coisa('sobretudo', .50, .62, 1.10, giro=0, cor=(0, 1.5, 1.12), borda=.6)
    c.coisa(busto(objeto('lhamabranca'), .70, 0, 1, .46), .505, .715, .30, sombra=0)
    c.coisa(busto(gente('amora', 'guarda'), .14, 0, .92, .34), .50, .50, .35, sombra=0)
    c.coisa(carlotinho(), .50, .245, .50, giro=3)
    return c.faiscas(24, (0, .05, 1, .7), OURO, (1, 2.4)).fim()


@arte('historia-fechadura')
def _():
    d = Cena('arena-trono', x=.5, y=.2, z=1.5, borra=1).brilho(.5, .35, .6, OURO, .4)
    d.poe(objeto('corpo-virna-mal-vitoria'), .5, .16, .80, topo=True)
    dentro = d.fim(v=.1)
    r = ruido(H, W // 6, 60, 4); r = np.repeat(r, 6, 1)[:, :W]; fino = np.random.default_rng(3).random((1, W)) * .5 + ruido(H, W, 26, 9) * .5
    xx = np.arange(W)[None] / W; yy = np.arange(H)[:, None] / H
    prancha = np.floor(xx * 5) ; junta_ = np.abs(xx * 5 - np.round(xx * 5)) < .012
    tom = .30 + .16 * r + .10 * fino + (np.sin(prancha * 12.9) * .035)
    m = tom[..., None] * np.array([1.25, .82, .50]); m = np.where(junta_[..., None], m * .25, m)
    c = Cena(a=np.clip(m, 0, 1), amb='masmorra').escurece(.45, .5, .36, .75)
    cx, cy = .5, .33; X, Y = (xx - cx), (yy - cy) * H / W
    def furo(k):
        bola = np.hypot(X, Y) < .205 * k
        saia = (Y > 0) & (Y < .50 + .03 * (k - 1)) & (np.abs(X) < (.085 + .20 * np.clip(Y, 0, 1)) * k)
        return (bola | saia).astype(np.float32)
    import cv2
    placa = cv2.GaussianBlur(furo(1.34), (0, 0), 1.2)[..., None]; borda = cv2.GaussianBlur(furo(1.10), (0, 0), 1.2)[..., None]; buraco = cv2.GaussianBlur(furo(1.0), (0, 0), 1.0)[..., None]
    som = cv2.GaussianBlur(furo(1.40), (0, 0), 18)[..., None]
    c.a *= 1 - .55 * som
    metal = np.array([.86, .62, .28]) * (.62 + .5 * (1 - yy) + .22 * ruido(H, W, 90, 6))[..., None]
    a = c.a * (1 - placa) + np.clip(metal, 0, 1) * placa
    a = a * (1 - borda) + np.clip(metal * .42, 0, 1) * borda
    luz = cv2.GaussianBlur(dentro.astype(np.float32), (0, 0), 1)
    a = a * (1 - buraco) + luz * buraco
    return Cena(a=a, amb='masmorra').brilho(.5, .36, .42, OURO, .16).fim(v=.4)


@arte('historia-amigo-secreto')
def _():
    c = Cena('arena-taverna', x=.5, y=.35, z=1.25, borra=2).brilho(.5, .3, .8, OURO, .45)
    c.pessoa('rosely', 'golpe', .15, .15, .98).pessoa('nilo', 'golpe', .85, .13, 1.0, esp=True)
    c.coisa('presente', .50, .40, .44, giro=-4, borda=.5)
    c.sombra(.5, .80, .6, .05, .5).coisa('presente', .24, .69, .40, giro=5, cor=(230, 1, .95)).coisa('presente', .78, .70, .38, giro=-6, cor=(110, .8, .9)).coisa('meia', .51, .71, .34, giro=12)
    return c.faiscas(40, (0, .05, 1, .7), OURO).fim()


@arte('historia-grupo')
def _():
    Q = [('arena-castelo', objeto('corpo-carlos-bem-vitoria'), .52, 1.55, .5), ('arena-floresta', objeto('corpo-virna-bem-vitoria'), .52, 1.62, .4), ('masmorra', gente('pedro', 'vitoria'), .5, 1.55, .3), ('estrada', gente('milena', 'vitoria'), .46, 1.75, .5)]
    a = np.zeros((H, W, 3), np.float32)
    for k, (f, im, x, alt, fx) in enumerate(Q):
        q = Cena(f, x=fx, y=.4, z=1.5, borra=2.2).brilho(.5, .3, .7, OURO, .25)
        q.poe(im, x, .06, alt, topo=True)
        r = q.fim(v=.15)[60:60 + H // 2]
        a[(k // 2) * (H // 2):(k // 2) * (H // 2) + H // 2, (k % 2) * (W // 2):(k % 2 + 1) * (W // 2)] = r[:, W // 4:W // 4 + W // 2]
    a[H // 2 - 5:H // 2 + 5] = (.95, .88, .72); a[:, W // 2 - 5:W // 2 + 5] = (.95, .88, .72)
    c = Cena(a=a, amb='torre')
    for t, x, y, q, g, e, z in (('BOM\nDIA!', .25, .455, .36, -6, False, 104), ('bom\ndia', .77, .445, .34, 5, True, 104), ('BOM DIA', .51, .545, .42, 2, False, 104), ('kkkk', .83, .60, .26, -8, True, 130), ('?', .14, .60, .20, 8, False, 190)):
        c.fala(t, x, y, q, tam=z, giro=g, esp=e)
    return c.fim(v=.2)


@arte('historia-capa')
def _():
    c = Cena('arena-castelo', x=.28, y=.4, z=1.15, borra=1.8).brilho(.6, .2, .7, OURO, .4)
    c.coisa('capa', .55, .52, 1.12, giro=-5)
    c.pessoa('nilo', 'vitoria', .47, .10, 1.10)
    c.coisa('moeda', .87, .60, .16, giro=10)
    return c.faiscas(30, (0, .05, 1, .7), OURO, (1, 2.6)).fim()


@arte('historia-grita')
def _():
    c = Cena('arena-castelo', x=.7, y=.5, z=1.1, borra=1.8, tom=(1.06, .92, .86)).brilho(.75, .22, .6, FOGO, .3)
    c.pessoa('karolyanne', 'carrega', .31, .16, 1.10)
    c.fala('VEM!', .765, .185, .46, tam=165, cor=(160, 30, 16), giro=6)
    c.coisa('escudo', .80, .60, .42, giro=-10)
    return c.faiscas(40, (.3, .05, 1, .75), FOGO).fim()


@arte('historia-telhado')
def _():
    c = Cena('arena-rua', x=.95, y=.05, z=1.35, borra=2).brilho(.22, .18, .5, LUA, .5)
    c.coisa('lua', .20, .17, .30, amb=0, luz=.2)
    c.coisa('telhas', .32, .74, 1.25, giro=7).coisa('telhas', .92, .82, 1.2, giro=-9)
    c.pessoa('duda', 'joelho', .56, .11, .84, giro=-8)
    c.coisa('luta-gata-corre', .22, .55, .40, giro=7)
    c.voa('pedra-bola', 5, (.4, .55, .8, .72), (.03, .05), sem=3, cor=(0, 1.3, 1.1))
    return c.faiscas(50, (0, .03, 1, .5), LUA, (1, 2)).fim()


@arte('historia-esqueceu')
def _():
    c = Cena('torre', y=.1, z=1.2, borra=1.8, sat=.85).brilho(.7, .2, .5, LUA, .25)
    c.pessoa('karolyanne', 'vitoria', .42, .115, 1.14)
    c.fala('. . .', .80, .19, .40, tam=190, esp=True)
    c.coisa('interroga', .13, .24, .20, giro=14).coisa('interroga', .86, .46, .16, giro=-16).coisa('interroga', .16, .50, .13, giro=-8)
    return c.fim()


def guardinha():
    im = gente('heitor', 'guarda')
    return junta(im, objeto('elmo'), .555, .088, .40, 7)


@arte('historia-guardas')
def _():
    c = Cena('arena-castelo', x=.05, y=.55, z=1.15, borra=1.6, tom=(.82, .86, 1.04), claro=.9).brilho(.5, .15, .6, LUA, .3)
    c.pessoa(guardinha(), None, .27, .15, .98, giro=6).pessoa(guardinha(), None, .73, .17, .96, giro=-7, esp=True)
    c.coisa('ronco', .52, .20, .30, giro=0).coisa('ronco', .92, .15, .18, giro=8)
    c.coisa('sino', .50, .60, .30, giro=-12)
    return c.fim()


# ================= indiretas do reino =================
@arte('historia-errou')
def _():
    c = Cena('masmorra', y=.2, z=1.05, borra=1.6).brilho(.55, .3, .6, OURO, .4)
    c.pessoa('zene', 'dor', .80, .16, .98)
    c.pessoa('heitor', 'golpe', .24, .13, 1.0)
    c.coisa('imp-soco', .555, .325, .24, amb=0, sombra=0)
    c.coisa('interroga', .88, .17, .16, giro=-10)
    return c.faiscas(36, (.3, .1, .8, .6), OURO).fim()


@arte('historia-tambem-quero')
def _():
    c = Cena('salao', y=.2, z=1.15, borra=1.8).brilho(.5, .35, .6, OURO, .45)
    c.pessoa('chiquinho', 'magia', .17, .14, 1.0).pessoa('rosely', 'magia', .83, .15, 1.0, esp=True)
    c.coisa('pizza', .5, .36, .50, giro=6, borda=.5)
    t = Cena('taverna', y=1, z=1.9, borra=.6).a
    m = degrau(np.arange(H)[:, None, None] / H, .640, .652); c.a = c.a * (1 - m) + t * m
    c.sombra(.5, .64, .7, .03, .5).coisa('caneca', .50, .66, .26)
    return c.faiscas(24, (.2, .05, .8, .5), OURO, (1, 2.6)).fim()


def some_baixo(im, de=.45):
    """Desfaz a parte de baixo do desenho (nuvem pintada com a base reta)."""
    a = np.asarray(im).copy(); yy = np.arange(a.shape[0])[:, None] / a.shape[0]
    a[..., 3] = (a[..., 3] * (1 - degrau(yy, de, .98))).astype(np.uint8)
    return Image.fromarray(a, 'RGBA')


@arte('historia-xarope')
def _():
    c = Cena('taverna', y=1, z=1.4, borra=1.2, tom=(.92, 1.02, .82)).brilho(.5, .3, .7, VERDE, .32)
    c.sombra(.52, .73, .30, .045, .6)
    c.coisa(some_baixo(objeto('nuvem')), .5, .22, .9, cor=(-90, 2.2, .9), alfa=.6, sombra=0, borra=2).coisa('xarope', .52, .42, .84, giro=3)
    c.coisa('pocao-limpo', .17, .57, .34, giro=20, borra=.8).coisa('interroga', .85, .24, .20, giro=-10)
    return c.faiscas(40, (.05, .05, .95, .6), VERDE, (1, 3)).fim()


@arte('historia-mexeu')
def _():
    c = Cena('arena-rua', x=.5, y=.6, z=1.1, borra=1.6).brilho(.5, .2, .9, OURO, .35)
    for n, x, y, h, e in (('zene', .12, .17, .72, False), ('camelia', .88, .17, .72, True), ('bibia', .30, .13, .74, False), ('carlito', .70, .12, .76, True), ('lucymar', .50, .10, .74, False)):
        c.pessoa(n, 'carrega', x, y, h, esp=e, borra=.8, escuro=.35)
    c.pessoa('rosely', 'carrega', .22, .25, .86).pessoa('seu-placido', 'carrega', .80, .24, .88, esp=True)
    c.pessoa('duda', 'carrega', .51, .29, .92)
    return c.coisa('imp-poeira', .5, 1.0, 1.3, alfa=.6, borra=2, sombra=0).fim()


@arte('historia-cai-junto')
def _():
    c = Cena('ponte', y=.1, z=1.15, borra=1.8).nevoa(.85, (.80, .74, .86), .7, alt=.35)
    c.pessoa('pedro', 'dor', .66, .10, .88, giro=-30).pessoa('heitor', 'dor', .34, .22, .92, giro=24)
    c.voa('pedra-bola', 10, (.02, .05, .98, .85), (.04, .10), sem=7, borra=(0, 2.2), evita=(.5, .4, .30))
    return c.nevoa(1.0, (.80, .74, .86), .8, sem=9, alt=.2).fim()


@arte('historia-troco')
def _():
    c = Cena('salao', y=.2, z=1.15, borra=2.2).brilho(.65, .35, .7, OURO, .5)
    c.pessoa('zene', 'magia', .30, .13, 1.12)
    c.voa('moeda', 10, (.55, .10, 1, .66), (.08, .15), sem=14, giro=70, borra=(0, 1))
    c.voa('moeda', 3, (.60, .20, .98, .66), (.26, .34), sem=5, giro=40, borra=(1.8, 3))
    return c.faiscas(50, (.4, .05, 1, .7), OURO).fim()


@arte('historia-cofrinho')
def _():
    c = Cena('taverna', y=1, z=1.4, borra=1.2).brilho(.5, .3, .7, OURO, .35).sombra(.48, .62, .42, .05, .6)
    c.coisa('porquinho', .47, .40, .84, giro=-3)
    c.coisa('martelo', .76, .17, .54, giro=212)
    c.voa('moeda', 9, (.12, .56, .92, .74), (.08, .14), sem=2, giro=50).coisa('pergaminho', .82, .60, .26, giro=-14)
    return c.faiscas(30, (.1, .1, .95, .7), OURO).fim()


@arte('historia-deixa')
def _():
    c = Cena('ponte', y=.35, z=1.1, borra=1.6).brilho(.78, .3, .6, OURO, .45)
    c.poe(objeto('corpo-virna-bem-susto'), .16, .22, .74, topo=True, borra=1)
    c.coisa('imp-forte', .80, .33, .56, amb=0, sombra=0)
    c.pessoa('carlito', 'defesa', .52, .12, 1.10)
    for x, y, t, g in ((.86, .20, .34, 170), (.90, .40, .36, 186), (.88, .55, .30, 200)):
        c.coisa('flecha', x, y, t, giro=g)
    c.coisa('remendo', .20, .64, .24, giro=20)
    return c.faiscas(50, (.45, .1, 1, .65), OURO).fim()


@arte('historia-cansaco')
def _():
    c = Cena('salao', y=.5, z=1.1, borra=2, tom=(1.05, .95, .80)).brilho(.8, .12, .6, OURO, .4)
    c.pessoa('heitor', 'dor', .42, .13, 1.10)
    c.coisa('ronco', .79, .20, .36, giro=2).coisa('travesseiro', .78, .55, .46, giro=-8).coisa('panela', .17, .64, .34)
    return c.fim()


@arte('historia-catraca')
def _():
    c = Cena('ponte', y=.6, z=1.1, borra=1.4).brilho(.5, .2, .8, (1, .8, .55), .25)
    c.sombra(.46, .83, .34, .04, .6).coisa('catraca', .46, .47, 1.0)
    c.coisa('moedacoroa', .80, .22, .26, giro=12).coisa('saco', .82, .60, .40, giro=-4)
    return c.faiscas(24, (.5, .05, 1, .7), OURO, (1, 2.6)).fim()


@arte('historia-cabeca')
def _():
    c = Cena('cripta', y=.25, z=1.15, borra=1.8).brilho(.5, .2, .6, OURO, .3)
    c.pessoa('seu-placido', 'dor', .36, .175, 1.08)
    c.coisa('viga', .56, .155, 1.24, giro=0, borda=.5)
    c.coisa('imp-soco', .25, .165, .22, amb=0, sombra=0)
    return c.faiscas(26, (.1, .1, .7, .4), OURO).fim()


@arte('historia-cinco-minutos')
def _():
    c = Cena('arena-rua', x=.02, y=.1, z=1.6, borra=5, claro=.72).brilho(.20, .16, .5, LUA, .4)
    c.coisa('lua', .18, .17, .24, amb=0, luz=.2)
    t = Cena('taverna', y=1, z=1.9, borra=.6, tom=(.66, .72, .98)).a
    m = degrau(np.arange(H)[:, None, None] / H, .560, .572); c.a = c.a * (1 - m) + t * m
    c.sombra(.5, .60, .5, .05, .6)
    c.coisa('travesseiro', .38, .54, .78, giro=-6).coisa('gorro', .30, .38, .40, giro=10)
    c.coisa('ampulheta', .76, .41, .70, giro=5, borda=.6).coisa('ronco', .50, .18, .28)
    return c.faiscas(40, (0, .03, 1, .5), LUA, (1, 2)).fim()


@arte('historia-dado')
def _():
    c = Cena('taverna', y=1, z=1.3, borra=1.2).brilho(.5, .15, .8, OURO, .35)
    c.poe(objeto('corpo-carlos-mal-ataque'), .55, .07, .90, topo=True, borra=1.4, escuro=.4)
    t = Cena('taverna', y=1, z=1.9, borra=.6).a
    m = degrau(np.arange(H)[:, None, None] / H, .500, .512); c.a = c.a * (1 - m) + t * m
    c.sombra(.42, .66, .30, .05, .6).coisa('dadocheio', .40, .50, .56, giro=14, borda=.5)
    c.sombra(.82, .69, .16, .03, .5).coisa('dadocheio', .82, .62, .26, giro=-22, borra=.8)
    return c.faiscas(24, (.1, .2, .9, .7), OURO).fim()


@arte('historia-eco')
def _():
    c = Cena('torre-sombria', y=.15, z=1.1, borra=1.6).brilho(.4, .3, .7, AZUL, .3)
    for x, h, a, y in ((.86, .50, .30, .26), (.74, .64, .45, .22), (.60, .82, .62, .17)):
        c.pessoa('duda', 'carrega', x, y, h, alfa=a, tinta=((.62, .82, 1), .8), sombra=0, borra=1.0)
    c.pessoa('duda', 'carrega', .36, .11, 1.10)
    return c.faiscas(36, (.4, .05, 1, .7), AZUL, (1, 2.6)).fim()


@arte('historia-pirata')
def _():
    c = Cena('masmorra', y=.1, z=1.15, borra=1.8, sat=.9).brilho(.72, .3, .55, AZUL, .35)
    im = gente('camelia', 'carrega'); a = np.asarray(im).copy(); g = np.random.default_rng(5)
    for y0 in range(0, a.shape[0], 34):  # a cópia sai em faixas deslocadas, como fita gravada por cima
        d = int(g.normal(0, 9)) if g.random() < .6 else 0
        a[y0:y0 + 34] = np.roll(a[y0:y0 + 34], d, 1)
    a[::7, :, :3] = (a[::7, :, :3] * .55).astype(np.uint8)
    c.pessoa('camelia', 'carrega', .29, .13, 1.05)
    c.pessoa(Image.fromarray(a, 'RGBA'), None, .75, .14, 1.03, tinta=((.60, .86, 1), .72), alfa=.9, sombra=.2, esp=True)
    return c.faiscas(30, (.5, .05, 1, .7), AZUL, (1, 2.4)).fim()


@arte('historia-pressa')
def _():
    c = Cena('estrada', y=.8, z=1.15, borra=2)
    for k, (x, a) in enumerate(((.16, .18), (.27, .30))):
        c.pessoa('chiquinho', 'joelho', x, .14, 1.02, alfa=a, borra=5, sombra=0)
    c.pessoa('chiquinho', 'joelho', .46, .12, 1.05, giro=-7)
    b = matiz(objeto('bota'), 0, .2, .55); c.coisa(b, .85, .24, .28, giro=-34, cor=(-90, 2.2, .9))
    c.coisa('mala', .85, .58, .34, giro=24)
    c.voa('pergaminho', 3, (.55, .1, 1, .7), (.12, .17), sem=6, giro=80, borra=(0, 1))
    return c.coisa('imp-poeira', .38, .92, 1.1, alfa=.8, borra=2, sombra=0).fim()


@arte('historia-cavaleiro-negro')
def _():
    c = Cena('trono', y=.1, z=1.15, borra=2, claro=.62, tom=(.86, .84, 1.08)).brilho(.62, .28, .6, ROXO, .4)
    c.coisa('imp-sombra', .52, .40, 1.25, amb=0, sombra=0, alfa=.85, borra=1.5)
    c.pessoa('heitor', 'gancho', .48, .17, 1.12, borda=.9, segura=('espada', .66, 60, .15, {'luz': .1}))
    c.coisa('sombra', .16, .60, .5, amb=0, sombra=0, alfa=.8, giro=160, borra=1)
    return c.faiscas(40, (0, .05, 1, .8), ROXO, (1, 3)).fim(tom=(.98, .97, 1.04))


@arte('historia-velas')
def _():
    c = Cena('taverna', y=1, z=1.3, borra=1.8, claro=.42, tom=(.62, .74, 1.12)).brilho(.5, .25, .6, LUA, .22)
    for x, y, t, b in ((.14, .34, .40, 1.2), (.86, .33, .40, 1.2), (.32, .42, .52, 0), (.68, .43, .54, 0), (.50, .52, .62, 0)):
        c.sombra(x, y + t * .36, t * .34, .03, .5).coisa('velaoff', x, y, t, borra=b, amb=.4, tinta=((.72, .84, 1.1), .35))
    import cv2
    m = np.zeros((H, W), np.float32); g = np.random.default_rng(3)
    for x, y in ((.32, .245), (.68, .25), (.50, .315), (.14, .21), (.86, .20)):
        px = x * W; fase = g.uniform(0, 6)
        for k in range(120):
            q = k / 120; cv2.circle(m, (int(px + np.sin(q * 9 + fase) * 26 * q), int(y * H - q * 210)), int(5 + 20 * q), float(.75 * (1 - q)), -1, cv2.LINE_AA)
    m = cv2.GaussianBlur(m, (0, 0), 9)[..., None] * .6; c.a = c.a * (1 - m) + np.array([.72, .78, .88]) * m
    return c.fim(v=.5, sat=.9)


@arte('historia-figurinha')
def _():
    def fig(im, x0, y0, w, cor):
        f = objeto('figurinha').copy(); a = np.asarray(f).astype(np.float32)
        W2, H2 = f.width, f.height; q = Image.new('RGB', (W2, H2), cor); jan = (round(W2 * .115), round(H2 * .11), round(W2 * .885), round(H2 * .755))
        jw, jh = jan[2] - jan[0], jan[3] - jan[1]
        p = Cena('arena-castelo' if cor[0] > 100 else 'masmorra', x=.5, y=.4, z=1.6, borra=3).brilho(.5, .4, .7, OURO if cor[0] > 100 else LUA, .5)
        p.poe(im, x0, y0, w, topo=True); r = im8(p.fim(v=.1)).crop((0, 60, W, 60 + round(W * jh / jw))).resize((jw, jh), Image.LANCZOS)
        base = Image.fromarray(a.astype(np.uint8), 'RGBA'); base.paste(r, jan[:2]); return base
    c = Cena('taverna', y=1, z=1.45, borra=1.4).brilho(.5, .2, .8, OURO, .4)
    c.sombra(.3, .43, .28, .20, .4).sombra(.72, .43, .28, .20, .4)
    c.coisa(fig(filhote(objeto('lhama'), .86, .20), .46, .22, .62, (40, 60, 90)), .27, .41, .56, giro=9)
    c.brilho(.72, .38, .42, OURO, .55).coisa(fig(gente('camelia', 'vitoria'), .5, .12, 1.25, (200, 150, 40)), .72, .39, .60, giro=-8, luz=.06)
    return c.faiscas(70, (.45, .1, 1, .7), OURO, (1.2, 3.4)).fim()


@arte('historia-cheque')
def _():
    c = Cena('torre', y=1, z=1.7, borra=3).brilho(.2, .15, .6, OURO, .35)
    t = Cena('taverna', y=1, z=1.9, borra=.8).a
    m = degrau(np.arange(H)[:, None, None] / H, .260, .275); c.a = c.a * (1 - m) + t * m
    c.sombra(.5, .45, .50, .16, .45).coisa('cheque', .50, .42, .96, giro=-7, escuro=.05)
    c.coisa('livro', .82, .22, .40, giro=6, borra=1).coisa('vela', .13, .20, .32, borra=.8).brilho(.13, .12, .2, OURO, .5).coisa('saco', .80, .65, .34, giro=-5).coisa('moeda', .22, .63, .14, giro=20)
    return c.fim()


@arte('historia-heranca')
def _():
    c = Cena('taverna', y=1, z=1.35, borra=1.2).brilho(.5, .2, .8, OURO, .4)
    c.coisa('vela', .11, .24, .34, borra=1.2).brilho(.11, .14, .22, OURO, .55).coisa('coroaouro', .84, .17, .34, giro=10, borra=.8)
    c.sombra(.5, .46, .40, .22, .45).coisa('pergaminho', .47, .37, .78, giro=-4, escuro=.05)
    c.coisa('portachave', .80, .53, .38, giro=-14).coisa('panela', .18, .60, .40)
    c.voa('moeda', 7, (.40, .60, .95, .75), (.08, .13), sem=4, giro=40)
    return c.faiscas(40, (.05, .05, .95, .7), OURO, (1, 3)).fim()


# ================= fichas do reino =================
@arte('historia-lhaminha')
def _():
    c = Cena('arena-floresta', x=.5, y=.7, z=1.3, borra=2, claro=1.05).brilho(.5, .25, .7, (1, .95, .7), .35)
    c.sombra(.50, .70, .36, .04, .5).coisa(filhote(objeto('lhamabranca'), .86, .20, k=.92), .50, .42, .92)
    c.voa('folhinha', 7, (.02, .05, 1, .7), (.03, .06), sem=6, borra=(0, 2), evita=(.5, .4, .34))
    return c.fim()


@arte('historia-guardinha')
def _():
    c = Cena('masmorra', y=.2, z=1.15, borra=1.6).brilho(.2, .2, .5, OURO, .3)
    c.pessoa(guardinha(), None, .46, .10, 1.10, giro=5)
    return c.coisa('ronco', .83, .20, .40, giro=2).fim()


@arte('historia-bau-morde')
def _():
    c = Cena('covil', y=.7, z=1.1, borra=1.6).brilho(.5, .4, .8, FOGO, .3)
    c.sombra(.5, .74, .46, .05, .6).coisa('bautampa', .50, .27, .90, giro=7).coisa('baubase', .50, .55, .88, giro=-2)
    c.voa('moeda', 6, (.08, .62, .92, .78), (.07, .12), sem=5, giro=50)
    return c.faiscas(40, (.1, .1, .9, .7), FOGO).fim()


# ================= a nave =================
def nave(quem):
    """As figuras da nave: Carlos e Virna já recortados; Pedro e Milena saem das fichas de fundo cinza."""
    if quem == 'pedro':
        return da_ficha('nave-pedro', 'espaco/ficha-espaco-pedro.png', None, [(535, 453), (294, 321), (215, 297)])
    if quem == 'milena':
        return da_ficha('nave-milena', 'espaco/ficha-espaco-milena.jpeg', (40, 280, 720, 2120), [(319, 1527), (484, 800)])
    return objeto(f'corpo-espaco-{quem}-ataque')


CIANO, AMBAR, LARANJA = (.52, .88, 1), (1, .74, .36), (1, .62, .28)


@arte('espaco-carlos-holograma')
def _():
    c = Cena('largo-espaco-ponte', x=.2, y=.4, z=1.15, borra=1.6, claro=.72).brilho(.5, .35, .7, CIANO, .35)
    a = np.asarray(nave('carlos-bem')).copy(); a[::6, :, 3] = (a[::6, :, 3] * .45).astype(np.uint8); a[3::6, :, 3] = (a[3::6, :, 3] * .8).astype(np.uint8)
    for k in (180, 420, 610):
        a[k:k + 16] = np.roll(a[k:k + 16], 14, 1)
    c.poe(Image.fromarray(a, 'RGBA'), .5, .10, 1.02, topo=True, tinta=((.50, .88, 1.05), .86), alfa=.88, sombra=0, borda=.9, escuro=.1)
    c.brilho(.5, .99, .6, CIANO, .9, chato=3.2)
    return c.faiscas(60, (.1, .1, .9, .95), CIANO, (1, 2.6)).fim(tom=(.97, 1, 1.03))


@arte('espaco-virna-navegadora')
def _():
    import cv2
    c = Cena('largo-espaco-nebulosa', x=.72, y=.4, z=1.1, borra=.8).brilho(.75, .28, .6, (.8, .6, 1), .25)
    g = np.random.default_rng(12); P = [(.50, .13), (.63, .22), (.60, .38), (.76, .15), (.82, .33), (.94, .22), (.90, .48), (.74, .50)]
    m = np.zeros((H, W), np.float32)
    for a, b in ((0, 1), (1, 2), (1, 3), (3, 4), (4, 5), (4, 6), (6, 7), (7, 2), (4, 2)):
        cv2.line(m, (int(P[a][0] * W), int(P[a][1] * H)), (int(P[b][0] * W), int(P[b][1] * H)), .62, 3, cv2.LINE_AA)
    for x, y in P:
        cv2.circle(m, (int(x * W), int(y * H)), 9, 1.0, -1, cv2.LINE_AA); cv2.circle(m, (int(x * W), int(y * H)), 19, .55, 2, cv2.LINE_AA)
    v = np.clip(m + cv2.GaussianBlur(m, (0, 0), 7) * .9, 0, 1)[..., None] * np.array([.75, .92, 1.0]); c.a = 1 - (1 - c.a) * (1 - np.clip(v, 0, 1) * .95)
    c.poe(nave('virna-bem'), .36, .09, 1.14, topo=True, esp=True)
    return c.faiscas(70, (0, .02, 1, .8), (.85, .92, 1), (1, 2.4)).fim()


@arte('espaco-pedro-escotilha')
def _():
    c = Cena('largo-espaco-camara', x=.42, y=.3, z=1.15, borra=1.4, claro=.9).brilho(.78, .30, .5, AMBAR, .3)
    c.coisa('escotilha', .67, .36, .92, giro=18, borda=.6)
    c.poe(nave('pedro'), .36, .08, 1.12, topo=True)
    c.coisa('vento', .84, .56, .46, giro=-160, amb=0, alfa=.7, sombra=0).coisa('engrenagem', .88, .15, .20, borra=.8)
    return c.faiscas(50, (.45, .1, 1, .65), AMBAR).fim()


@arte('espaco-milena-re')
def _():
    import cv2
    c = Cena('largo-espaco-meteoros', x=.62, y=.3, z=1.1, borra=1, tom=(.86, .94, 1.12))
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); g = np.random.default_rng(8); m = np.zeros((H, W), np.float32)
    for _ in range(90):
        an, r = g.uniform(0, 6.283), g.uniform(.20, .85); q = g.uniform(.06, .20); x0, y0 = .62 + np.cos(an) * r, .30 + np.sin(an) * r * W / H
        cv2.line(m, (int(x0 * W), int(y0 * H)), (int((x0 + np.cos(an) * q) * W), int((y0 + np.sin(an) * q * W / H) * H)), float(g.uniform(.3, .9)), int(g.integers(2, 5)), cv2.LINE_AA)
    c.a = 1 - (1 - c.a) * (1 - cv2.GaussianBlur(m, (0, 0), 1.2)[..., None] * np.array([.8, .92, 1.0]) * .8)
    c.brilho(.64, .30, .5, CIANO, .45).coisa('navinha', .66, .27, .74, giro=8, esp=True, borda=.6)
    c.poe(nave('milena'), .33, .15, 1.10, topo=True)
    c.coisa('interroga', .88, .50, .16, giro=-12)
    return c.fim()


@arte('espaco-piloto-automatico')
def _():
    c = Cena('largo-espaco-ponte', x=.5, y=1, z=1.2, borra=1.4).brilho(.5, .30, .6, CIANO, .25)
    c.coisa('cadeira', .5, .66, .80, borra=1.2, escuro=.3)
    c.coisa('manche', .5, .37, .84, borda=.5).brilho(.5, .30, .22, CIANO, .28)
    return c.coisa('xicara', .85, .62, .24).faiscas(24, (0, .05, 1, .6), CIANO, (1, 2.2)).fim()


@arte('espaco-sucata')
def _():
    c = Cena('largo-espaco-maquinas', x=.05, y=.6, z=1.1, borra=2, claro=.9).brilho(.5, .3, .7, AMBAR, .3).sombra(.5, .78, .6, .07, .6)
    for n, x, y, t, g in (('antena', .24, .25, .42, -14), ('maquina', .74, .30, .62, 9), ('caixapreta', .22, .62, .44, 6), ('engrenagem', .52, .46, .44, 12), ('capacete', .80, .63, .34, -8), ('pilha', .49, .68, .22, -40), ('chave', .50, .24, .46, 48), ('engrenagem', .36, .74, .22, 0)):
        c.coisa(n, x, y, t, giro=g)
    return c.faiscas(40, (.05, .1, .95, .7), AMBAR).fim()


@arte('espaco-radio-grampeado')
def _():
    c = Cena('largo-espaco-comando', x=.05, y=.6, z=1.3, borra=1.6, claro=.85).brilho(.5, .36, .6, AMBAR, .3).sombra(.48, .60, .42, .05, .55)
    c.coisa('radio', .47, .40, .80, giro=-3).coisa('lupa', .80, .54, .42, giro=6).coisa('antena', .16, .18, .30, borra=1)
    return c.coisa('interroga', .84, .19, .16, giro=12).faiscas(20, (0, .05, 1, .7), AMBAR, (1, 2.4)).fim()


@arte('espaco-drones')
def _():
    c = Cena('largo-espaco-camara', x=.02, y=.4, z=1.15, borra=1.6).brilho(.62, .52, .4, AMBAR, .5)
    c.coisa('drone', .33, .27, .60, giro=8, borda=.6).coisa('drone', .72, .43, .66, giro=-7, esp=True, borda=.6).coisa('drone', .86, .14, .26, borra=1.4)
    c.coisa('chave', .30, .58, .44, giro=40)
    return c.faiscas(110, (.35, .42, .85, .72), AMBAR, (1.2, 3.6)).fim()


@arte('espaco-folga-marte')
def _():
    import cv2
    c = Cena('largo-espaco-nebulosa', x=.62, y=.2, z=1.2, borra=1.2, tom=(1.0, .62, .62), sat=.7, claro=.75).brilho(.2, .12, .5, (1, .8, .6), .5)
    r = ruido(H, W, 180, 5); f = ruido(H, W, 34, 8); xx = np.arange(W)[None] / W; yy = np.arange(H)[:, None] / H
    for y0, amp, cor, k in ((.40, .07, (.50, .20, .14), 2.1), (.50, .04, (.72, .32, .19), 1.2), (.60, .02, (.86, .45, .26), .6)):
        lin = y0 + amp * np.sin(xx * 6.283 * k + y0 * 20) * .6 + amp * (cv2.GaussianBlur(r.astype(np.float32), (0, 0), 20)[:1] - .5) * 2.4
        m = degrau(yy, lin, lin + .006)[..., None]; som = (.72 + .42 * f + .16 * np.sin((yy - lin) * 90 + f * 7) * (1 - yy))[..., None]
        c.a = c.a * (1 - m) + np.clip(np.array(cor) * som, 0, 1) * m
    c.lb = (1, .74, .5); c.am = (1.05, .90, .82)
    c.sombra(.62, .70, .34, .035, .5).coisa('guardasol', .63, .36, .84, giro=8).coisa('cadeira', .36, .55, .52, giro=-10, cor=(-30, .8, 1.1)).coisa('capacete', .36, .37, .30, giro=-8).coisa('mala', .83, .63, .30)
    return c.faiscas(40, (0, .02, 1, .35), (1, .85, .75), (1, 2.2)).fim()


@arte('espaco-panela')
def _():
    c = Cena('largo-espaco-cantina', x=.03, y=.3, z=1.15, borra=1.6).brilho(.5, .5, .8, FOGO, .35).sombra(.5, .62, .44, .05, .6)
    c.coisa(some_baixo(objeto('chamas'), .60), .5, .62, .78, amb=0, sombra=0).coisa('panelapressao', .5, .44, .88, giro=-3, borda=.5)
    c.coisa(some_baixo(objeto('nuvem')), .5, .13, .60, sombra=0, alfa=.85, amb=.2).coisa('imp-soco', .56, .235, .22, amb=0, sombra=0, alfa=.9)
    return c.faiscas(50, (.1, .1, .9, .65), FOGO).fim()


@arte('espaco-maquina-lanches')
def _():
    c = Cena('largo-espaco-cantina', x=.98, y=.3, z=1.1, borra=1.6).brilho(.4, .3, .6, AMBAR, .25)
    c.sombra(.42, .86, .34, .03, .6).coisa('maquina', .42, .46, 1.02, borda=.5)
    c.coisa('moeda', .82, .26, .22, giro=14).coisa('xicara', .82, .62, .32)
    return c.faiscas(20, (.5, .05, 1, .6), AMBAR, (1, 2.4)).fim()


@arte('espaco-oxigenio')
def _():
    c = Cena('largo-espaco-comando', x=.95, y=.3, z=1.15, borra=1.8, claro=.8).brilho(.5, .35, .6, (1, .35, .3), .28)
    c.sombra(.46, .80, .24, .03, .6).coisa('oxigenio', .46, .43, .92, giro=4, borda=.6)
    c.coisa('capacete', .80, .60, .40, giro=-8)
    return c.faiscas(40, (.55, .05, 1, .5), CIANO, (1.4, 4)).fim()


@arte('espaco-limite-carga')
def _():
    c = Cena('largo-espaco-camara', x=.62, y=.4, z=1.1, borra=1.6).brilho(.4, .25, .6, AMBAR, .35)
    c.coisa('cargamax', .36, .40, .92, giro=-3, borda=.5)
    c.poe(nave('pedro'), .80, .20, .98, topo=True, escuro=.3)
    return c.coisa('caixote', .13, .72, .34).faiscas(20, (0, .05, .7, .6), AMBAR, (1, 2.4)).fim()


@arte('espaco-capsula')
def _():
    c = Cena('largo-espaco-nebulosa', x=.98, y=.4, z=1.15, borra=1).brilho(.44, .62, .5, FOGO, .6)
    c.coisa('fogo', .40, .70, .62, giro=76, amb=0, sombra=0).coisa('capsula', .50, .37, .72, giro=-14, borda=.7)
    c.voa('pedra-bola', 5, (.02, .05, .98, .75), (.05, .12), sem=8, borra=(0, 1.6), evita=(.5, .4, .32), cor=(0, .4, .8))
    return c.faiscas(60, (.2, .5, .7, .85), FOGO).fim()


@arte('espaco-clone')
def _():
    import cv2
    c = Cena('largo-espaco-camara', x=.5, y=.5, z=1.0, borra=2, tom=(.72, 1.0, 1.0), claro=.7).brilho(.30, .4, .6, (.4, 1, .95), .35)
    tubo = objeto('clone'); base = np.asarray(tubo).copy()
    def dentro(x, alt, y, corpo, h, topo):
        c.poe(corpo, x, topo, h, topo=True, tinta=((.55, 1.0, 1.0), .55), escuro=.1, sombra=0)
    for x, h, b in ((.14, .50, 1.2), (.87, .50, 1.2)):
        c.coisa('clone', x, .36, .80 * h / .5 * .72, borra=b, alfa=.96)
    # o tubo da frente: vidro com o clone dentro, sem a sombra desenhada
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); x0, x1, y0, y1 = .27 * W, .73 * W, .105 * H, .80 * H
    m = (degrau(xx, x0, x0 + 3) * (1 - degrau(xx, x1 - 3, x1)) * degrau(yy, y0, y0 + 3) * (1 - degrau(yy, y1 - 3, y1)))[..., None]
    lado = np.abs((xx / W - .5) / .23); agua = np.array([.16, .52, .56]) * (1.15 - .55 * lado ** 2)[..., None]
    c.a = c.a * (1 - m * .88) + np.clip(agua, 0, 1) * m * .88
    antes = c.a.copy(); dentro(.50, 0, 0, nave('carlos-bem'), .86, .16); c.a = antes * (1 - m) + c.a * m
    bol = np.zeros((H, W), np.float32); g = np.random.default_rng(4)
    for _ in range(26):
        cv2.circle(bol, (int(g.uniform(.30, .70) * W), int(g.uniform(.13, .78) * H)), int(g.uniform(4, 15)), .8, 3, cv2.LINE_AA)
    brilho = np.exp(-((xx / W - .33) / .018) ** 2) * .55 + np.exp(-((xx / W - .665) / .010) ** 2) * .35
    v = np.clip(bol * .7 + brilho, 0, 1)[..., None] * m; c.a = 1 - (1 - c.a) * (1 - v * np.array([.8, 1, 1]))
    b = np.asarray(tubo); k = tubo.width
    tampa = tubo.crop((0, 0, k, round(tubo.height * .165))); pe = tubo.crop((0, round(tubo.height * .835), k, tubo.height))
    c.coisa(tampa, .5, .085, .62, borda=.4).coisa(pe, .5, .82, .62, borda=.4)
    return c.fim(tom=(.96, 1.02, 1.02))


@arte('espaco-airbag')
def _():
    c = Cena('largo-espaco-ponte', x=.5, y=.7, z=1.3, borra=1.6).brilho(.5, .3, .7, (1, 1, 1), .15)
    c.poe(nave('carlos-bem'), .50, .06, 1.30, topo=True)
    c.coisa('airbag', .50, .50, .92, borda=.4)
    c.voa('boleto', 3, (.05, .06, .95, .5), (.12, .17), sem=7, giro=70, evita=(.5, .3, .3)).coisa('imp-poeira', .5, .80, 1.1, alfa=.5, sombra=0, borra=2, cor=(0, .1, 1.3))
    return c.fim()


@arte('espaco-caixa-preta')
def _():
    c = Cena('largo-espaco-meteoros', x=.55, y=.4, z=1.15, borra=1.2).brilho(.5, .38, .6, LARANJA, .28)
    c.coisa('caixapreta', .50, .39, .80, giro=-9, borda=.6)
    c.voa('engrenagem', 5, (.03, .08, .97, .70), (.07, .14), sem=6, borra=(0, 1.4), evita=(.5, .39, .40)).voa('pedra-bola', 5, (.03, .05, .97, .75), (.04, .09), sem=9, cor=(0, .3, .8), borra=(0, 2), evita=(.5, .39, .40))
    return c.faiscas(50, (0, .05, 1, .8), (.9, .95, 1), (1, 2.2)).fim()


@arte('espaco-eco')
def _():
    c = Cena('largo-espaco-posse', x=.5, y=.4, z=1.0, borra=2, tom=(.70, .84, 1.12), claro=.75).brilho(.45, .3, .7, CIANO, .3)
    for x, h, a, y in ((.88, .52, .32, .25), (.77, .66, .46, .21), (.63, .84, .62, .16)):
        c.poe(nave('virna-bem'), x, y, h, topo=True, alfa=a, tinta=((.60, .86, 1.05), .85), sombra=0, borra=1)
    c.poe(nave('virna-bem'), .37, .09, 1.12, topo=True)
    return c.faiscas(30, (.4, .05, 1, .7), CIANO, (1, 2.4)).fim()


@arte('espaco-rota')
def _():
    c = Cena('largo-espaco-ponte', x=.78, y=.55, z=1.2, borra=1.6).brilho(.5, .36, .6, CIANO, .25).sombra(.5, .66, .40, .04, .5)
    c.coisa('gps', .49, .40, .78, giro=-5, borda=.5).coisa('navinha', .82, .17, .32, giro=160, borra=.6)
    return c.coisa('interroga', .14, .21, .16, giro=12).faiscas(26, (0, .05, 1, .6), CIANO, (1, 2.4)).fim()


@arte('espaco-porta')
def _():
    c = Cena('largo-espaco-camara', x=.5, y=.4, z=1.0, borra=1.4).brilho(.5, .32, .7, AMBAR, .4)
    p = objeto('portanave'); c.coisa(p, .05, .44, 1.05, borda=.4).coisa(p, .95, .44, 1.05, borda=.4)
    c.poe(nave('pedro'), .50, .09, 1.08, topo=True)
    c.coisa('xicara', .76, .60, .26, giro=-8)
    return c.faiscas(24, (.2, .05, .8, .6), AMBAR, (1, 2.4)).fim()


@arte('espaco-hora-extra')
def _():
    c = Cena('largo-espaco-maquinas', x=.98, y=.3, z=1.15, borra=1.8, claro=.85).brilho(.4, .25, .6, AMBAR, .3)
    c.coisa('relogioponto', .40, .40, .92, borda=.5).coisa('xicara', .82, .60, .32)
    return c.coisa('ronco', .82, .22, .34).coisa('gorro', .39, .075, .34, giro=8).faiscas(20, (0, .05, 1, .7), AMBAR, (1, 2.2)).fim()


@arte('espaco-reembolso')
def _():
    c = Cena('largo-espaco-posse', x=.98, y=.4, z=1.15, borra=1.6).brilho(.5, .35, .7, AMBAR, .35)
    c.voa('moeda', 8, (.05, .06, .95, .68), (.08, .15), sem=17, giro=60, borra=(0, 1.6), evita=(.5, .40, .30))
    c.coisa('contalonga', .70, .36, .62, giro=-14).coisa('cartao', .43, .42, .74, giro=9, borda=.5)
    return c.faiscas(36, (0, .05, 1, .7), OURO).fim()


@arte('espaco-drone')
def _():
    c = Cena('largo-espaco-camara', x=.03, y=.35, z=1.2, borra=2).brilho(.5, .35, .6, CIANO, .28)
    c.coisa('drone', .50, .37, .92, giro=-4, borda=.6).coisa('chave', .60, .60, .40, giro=24)
    return c.faiscas(60, (.3, .45, .9, .7), AMBAR, (1.2, 3.2)).fim()


# ================= gravação =================
def pasta(nome):
    return ACERVO / 'artes' / ('espaco' if nome.startswith('espaco') else 'historia')


def lista(nome):
    return pasta(nome) / ('provisorias-v166.json')


sha = lambda f: hashlib.sha1(f.read_bytes()).hexdigest()


def faz(nome):
    alvo = pasta(nome) / f'carta-{nome}.png'
    im8(A[nome]()).save(alvo)
    return nome, sha(alvo)


def main():
    from PIL import Image, ImageDraw
    quais = [a for a in sys.argv[1:] if not a.startswith('-')]
    refazer = '--refazer' in sys.argv
    pr = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--prancha=')), None)
    nomes = [n for n in A if not quais or any(q in n for q in quais)]
    feitas = {}
    for f in {lista(n) for n in nomes}:
        if f.exists():
            feitas.update(json.loads(f.read_text(encoding='utf-8')))
    fila = []
    for n in nomes:
        ja = [f for f in pasta(n).glob(f'carta-{n}.*')]
        if not ja or (refazer and len(ja) == 1 and feitas.get(n) == sha(ja[0])):
            fila.append(n)
    with ProcessPoolExecutor(3) as p:
        for n, h in p.map(faz, fila):
            f = lista(n); d = json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}
            d[n] = h; f.write_text(json.dumps(d, indent=1, sort_keys=True), encoding='utf-8')
            print('provisória', n, flush=True)
    if pr:
        w, h, c = 300, 400, 6
        s = Image.new('RGB', (w * c, (h + 14) * ((len(nomes) + c - 1) // c)), (30, 30, 34)); d = ImageDraw.Draw(s)
        for k, n in enumerate(nomes):
            f = next(pasta(n).glob(f'carta-{n}.*')); im = Image.open(f).convert('RGB').resize((w - 4, h), Image.LANCZOS)
            s.paste(im, (k % c * w, k // c * (h + 14) + 14)); d.text((k % c * w + 4, k // c * (h + 14) + 1), n, fill='white')
        s.save(pr, quality=88); print(pr, s.size)


if __name__ == '__main__':
    main()
