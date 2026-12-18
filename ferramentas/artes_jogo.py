"""Copia para o site (jogo/artes/) as artes que as cartas usam.

Pega as artes prontas (N.jpeg, NNN-apelido.jpeg, carta-*.jpeg e lugar-*.jpeg) de uma pasta, por padrão a Downloads,
reduz para 760 px de largura (nítida no celular, que tem tela de alta densidade) e grava em jogo/artes/ só as que aparecem em jogo/cartas.js.
Também escreve jogo/artes/lista.js, a lista que o jogo usa para saber quais artes existem.
Rode de novo sempre que fizer artes novas ou mudar as cartas, e aumente o ?v=N em jogo/index.html.

Uso:  python -I ferramentas/artes_jogo.py [pasta-das-artes]
"""
import json
import re
import sys
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.home() / 'Downloads'
DESTINO = RAIZ / 'jogo' / 'artes'
NOME = re.compile(r'^(\d{1,3}(-[a-z0-9-]+)?|(?:carta|lugar)-[a-z0-9-]+)\.(jpe?g|png|webp)$', re.I)


def chave(stem):
    """Mesmo jeito do jogo: minúsculas e sem zeros à esquerda nos números puros."""
    s = stem.lower()
    return str(int(s)) if s.isdigit() else s


def usadas():
    js = (RAIZ / 'jogo' / 'cartas.js').read_text(encoding='utf-8')
    nomes = set()
    for campo in re.findall(r"foto: (\[[^\]]*\]|'[^']*')", js):
        nomes.update(chave(n) for n in re.findall(r"'([^']+)'", campo))
    return nomes


LARGURA = 760  # a carta ampliada tem até 320 px na tela; celular tem 2 a 3 pixels por ponto


def main():
    DESTINO.mkdir(parents=True, exist_ok=True)
    querem = usadas()
    feitas = []
    for arq in sorted(ORIGEM.iterdir()):
        if not arq.is_file() or not NOME.match(arq.name) or chave(arq.stem) not in querem:
            continue
        img = Image.open(arq).convert('RGB')
        if img.width > LARGURA:
            img = img.resize((LARGURA, round(img.height * LARGURA / img.width)), Image.LANCZOS)
        img.save(DESTINO / (chave(arq.stem) + '.jpg'), quality=84, optimize=True, progressive=True)
        feitas.append(chave(arq.stem))
    for velho in DESTINO.glob('*.jpg'):
        if velho.stem not in feitas:
            velho.unlink()
    feitas.sort()
    (DESTINO / 'lista.js').write_text(
        '/* Gerado por ferramentas/artes_jogo.py: artes que existem em jogo/artes/. */\n'
        'window.ARTES_SITE = ' + json.dumps(feitas) + ';\n', encoding='utf-8')
    total = sum(f.stat().st_size for f in DESTINO.glob('*.jpg'))
    faltam = sorted(querem - set(feitas))
    print(f'{len(feitas)} artes em {DESTINO} ({total / 1e6:.1f} MB)')
    print('Ainda sem arte:', ', '.join(faltam) or 'nenhuma')


if __name__ == '__main__':
    main()
