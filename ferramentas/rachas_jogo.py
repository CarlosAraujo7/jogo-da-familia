"""Rachaduras do tabuleiro do Modo História (pedido do Carlos, 21/12/2026: artes próprias em vez de linhas em código).

Lê acervo/artes/geral/racha-leve.png, racha-media.png e racha-forte.png (geradas no Gemini, num fundo verde puro),
tira o verde e grava em jogo/ui/ três variações de cada uma (original, espelhada e de ponta-cabeça):
racha-1-0.webp … racha-3-2.webp (1 = leve, 2 = média, 3 = forte). O jogo escolhe uma por casa.

uso: python -I ferramentas/rachas_jogo.py
"""
from pathlib import Path
from PIL import Image, ImageOps
import numpy as np

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / 'acervo' / 'artes' / 'geral'
DESTINO = RAIZ / 'jogo' / 'ui'
NIVEIS = {1: 'racha-leve', 2: 'racha-media', 3: 'racha-forte'}


def sem_verde(im: Image.Image) -> Image.Image:
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    verde = g - np.maximum(r, b)              # quanto o pixel puxa para o verde
    alfa = np.clip(1 - (verde - 25) / 70, 0, 1)  # bem verde some; pedra (cinza) fica
    # tira o reflexo verde das bordas
    g2 = np.minimum(g, np.maximum(r, b) + 8)
    out = np.dstack([r, g2, b, alfa * 255]).astype(np.uint8)
    return Image.fromarray(out, 'RGBA')


def main():
    DESTINO.mkdir(parents=True, exist_ok=True)
    for n, nome in NIVEIS.items():
        arq = ORIGEM / f'{nome}.png'
        if not arq.exists():
            print('falta', arq.name)
            continue
        im = sem_verde(Image.open(arq))
        im.thumbnail((512, 512))
        vars_ = [im, ImageOps.mirror(im), im.rotate(180)]
        for v, x in enumerate(vars_):
            x.save(DESTINO / f'racha-{n}-{v}.webp', 'WEBP', quality=86, method=6)
        print('ok', nome)


if __name__ == '__main__':
    main()
