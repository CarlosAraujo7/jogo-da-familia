"""Prepara as artes das cartas para passar para o celular.

Pega as artes prontas (N.jpeg, NNN-apelido.jpeg e carta-*.jpeg) de uma pasta, por padrão a Downloads,
reduz para 420 px de largura e grava em acervo/artes-jogo/ (fora do Git).
Depois é só mandar essa pasta para o celular (Drive, cabo ou WhatsApp para você mesmo)
e, na tela inicial da mesa, tocar em "Escolher imagens" e selecionar todas.

Uso:  python -I ferramentas/artes_jogo.py [pasta-das-artes]
"""
import re
import sys
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / 'Downloads'
DESTINO = RAIZ / 'acervo' / 'artes-jogo'
NOME = re.compile(r'^(\d{1,3}(-[a-z0-9-]+)?|carta-[a-z0-9-]+)\.(jpe?g|png|webp)$', re.I)


def main():
    DESTINO.mkdir(parents=True, exist_ok=True)
    feitas = 0
    for arq in sorted(ORIGEM.iterdir()):
        if not arq.is_file() or not NOME.match(arq.name):
            continue
        img = Image.open(arq).convert('RGB')
        if img.width > 420:
            img = img.resize((420, round(img.height * 420 / img.width)), Image.LANCZOS)
        img.save(DESTINO / (arq.stem + '.jpg'), quality=84)
        feitas += 1
    total = sum(f.stat().st_size for f in DESTINO.glob('*.jpg'))
    print(f'{feitas} artes em {DESTINO} ({total / 1e6:.1f} MB no total)')


if __name__ == '__main__':
    main()
