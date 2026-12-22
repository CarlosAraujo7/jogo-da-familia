"""Copia para o site (jogo/artes/) as artes que as cartas usam.

Pega as artes prontas (N.jpeg, NNN-apelido.jpeg, carta-*.jpeg e lugar-*.jpeg) de uma pasta, por padrão acervo/artes e suas subpastas geral/, fantasia/... (fora do Git),
reduz para 760 px de largura (nítida no celular, que tem tela de alta densidade) e grava em jogo/artes/ só as que aparecem em jogo/cartas.js.
Também escreve jogo/artes/lista.js, a lista que o jogo usa para saber quais artes existem.
Cenários do tabuleiro: campo-<código>.jpeg (campo-mesa, campo-mesa-dia, campo-academia...) vão para jogo/campos/
com 900 px de largura, e a lista deles para jogo/campos/lista.js. Versões largas (16:9) para o computador:
largo-<código>.png vão para jogo/campos/pc/ com até 1920 px. O código é o da carta de Lugar em cartas.js.
Rode de novo sempre que fizer artes novas ou mudar as cartas, e aumente o ?v=N em jogo/index.html.

Uso:  python -I ferramentas/artes_jogo.py [pasta-das-artes]
"""
import hashlib
import json
import re
import sys
from pathlib import Path

from PIL import Image

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = Path(sys.argv[1]) if len(sys.argv) > 1 else RAIZ / 'acervo' / 'artes'
DESTINO = RAIZ / 'jogo' / 'artes'
NOME = re.compile(r'^(\d{1,3}(-[a-z0-9-]+)?|(?:carta|lugar)-[a-z0-9-]+)\.(jpe?g|png|webp)$', re.I)


def chave(stem):
    """Mesmo jeito do jogo: minúsculas e sem zeros à esquerda nos números puros."""
    s = stem.lower()
    return str(int(s)) if s.isdigit() else s


def usadas():
    js = ''.join((RAIZ / 'jogo' / f).read_text(encoding='utf-8') for f in ('cartas.js', 'cartas-historia.js') if (RAIZ / 'jogo' / f).exists())
    nomes = set()
    for campo in re.findall(r"foto(?:B)?: (\[[^\]]*\]|'[^']*')", js):
        nomes.update(chave(n) for n in re.findall(r"'([^']+)'", campo))
    return nomes


def versao(pasta):
    """Muda só quando alguma imagem da pasta muda: o celular não baixa tudo de novo a cada versão do jogo."""
    h = hashlib.sha1()
    for f in sorted(pasta.glob('*.jpg')):
        h.update(f.name.encode() + f.read_bytes())
    return h.hexdigest()[:8]


def arquivos():
    """As artes ficam em subpastas: acervo/artes/geral, acervo/artes/fantasia... (descartadas fica de fora)."""
    return sorted((f for f in ORIGEM.rglob('*') if f.is_file() and 'descartadas' not in f.parts), key=lambda f: f.name)


LARGURA = 760  # a carta ampliada tem até 320 px na tela; celular tem 2 a 3 pixels por ponto
MINI = 280  # carta na mesa (mão até ~90 px): reduzida aqui com LANCZOS, não serrilha como a grande encolhida pelo celular


def main():
    DESTINO.mkdir(parents=True, exist_ok=True)
    querem = usadas()
    feitas = []
    for arq in arquivos():
        if not arq.is_file() or not NOME.match(arq.name) or chave(arq.stem) not in querem:
            continue
        img = Image.open(arq).convert('RGB')
        if img.width > LARGURA:
            img = img.resize((LARGURA, round(img.height * LARGURA / img.width)), Image.LANCZOS)
        img.save(DESTINO / (chave(arq.stem) + '.jpg'), quality=84, optimize=True, progressive=True)
        (DESTINO / 'mini').mkdir(exist_ok=True)
        img.resize((MINI, round(img.height * MINI / img.width)), Image.LANCZOS).save(
            DESTINO / 'mini' / (chave(arq.stem) + '.jpg'), quality=82, optimize=True)
        feitas.append(chave(arq.stem))
    for velho in [*DESTINO.glob('*.jpg'), *DESTINO.glob('mini/*.jpg')]:
        if velho.stem not in feitas:
            velho.unlink()
    feitas.sort()
    (DESTINO / 'lista.js').write_text(
        '/* Gerado por ferramentas/artes_jogo.py: artes que existem em jogo/artes/. */\n'
        'window.ARTES_SITE = ' + json.dumps(feitas) + ';\n'
        'window.ARTES_V = ' + json.dumps(versao(DESTINO)) + ';\n', encoding='utf-8')
    total = sum(f.stat().st_size for f in DESTINO.glob('*.jpg'))
    faltam = sorted(querem - set(feitas))
    print(f'{len(feitas)} artes em {DESTINO} ({total / 1e6:.1f} MB)')
    print('Ainda sem arte:', ', '.join(faltam) or 'nenhuma')


CAMPOS = RAIZ / 'jogo' / 'campos'
NOME_CAMPO = re.compile(r'^campo-([a-zA-Z0-9-]+)\.(jpe?g|png|webp)$', re.I)
NOME_LARGO = re.compile(r'^largo-([a-zA-Z0-9-]+)\.(jpe?g|png|webp)$', re.I)
NOME_REACAO = re.compile(r'^reacao-([a-z]+-[a-z]+)\.(jpe?g|png|webp)$', re.I)


def campos():
    """Cenários do tabuleiro: só acrescenta ou troca (nunca apaga os que já estão no site)."""
    CAMPOS.mkdir(parents=True, exist_ok=True)
    for arq in arquivos():
        m = NOME_CAMPO.match(arq.name)
        if not arq.is_file() or not m:
            continue
        img = Image.open(arq).convert('RGB')
        if img.width > 900:
            img = img.resize((900, round(img.height * 900 / img.width)), Image.LANCZOS)
        img.save(CAMPOS / (m.group(1) + '.jpg'), quality=78, optimize=True, progressive=True)
    # versões largas (16:9) para o computador: largo-<código>.png vão para jogo/campos/pc/
    PC = CAMPOS / 'pc'
    PC.mkdir(exist_ok=True)
    for arq in arquivos():
        m = NOME_LARGO.match(arq.name)
        if not arq.is_file() or not m:
            continue
        alvo = PC / (m.group(1) + '.jpg')
        if alvo.exists() and alvo.stat().st_mtime >= arq.stat().st_mtime:
            continue
        img = Image.open(arq).convert('RGB')
        if img.width > 1920:
            img = img.resize((1920, round(img.height * 1920 / img.width)), Image.LANCZOS)
        img.save(alvo, quality=93, optimize=True, progressive=True, subsampling=0)
    # rostos de reação do duelo (computador): reacao-<quem>-<jeito>.png vão para jogo/reacoes/ em 420 px
    RE = RAIZ / 'jogo' / 'reacoes'
    RE.mkdir(exist_ok=True)
    for arq in arquivos():
        m = NOME_REACAO.match(arq.name)
        if not arq.is_file() or not m:
            continue
        alvo = RE / (m.group(1) + '.jpg')
        if alvo.exists() and alvo.stat().st_mtime >= arq.stat().st_mtime:
            continue
        img = Image.open(arq).convert('RGB')
        w, h = img.size
        lado = min(w, h)  # quadrado no meio (algumas vêm 16:9)
        img = img.crop(((w - lado) // 2, (h - lado) // 2, (w + lado) // 2, (h + lado) // 2)).resize((420, 420), Image.LANCZOS)
        img.save(alvo, quality=82, optimize=True, progressive=True)
    # v126: Carlos e Virna de corpo inteiro (corpo-<quem>-<bem|mal>-<jeito>), gerados em fundo verde: tira o verde
    import numpy as np
    for arq in arquivos():
        m = re.match(r'(corpo-[a-z]+-(?:bem|mal)-[a-z]+)\.(png|jpe?g)$', arq.name)
        if not arq.is_file() or not m:
            continue
        alvo = RE / (m.group(1) + '.webp')
        if alvo.exists() and alvo.stat().st_mtime >= arq.stat().st_mtime:
            continue
        a = np.asarray(Image.open(arq).convert('RGB')).astype(np.float32)
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        verde = g - np.maximum(r, b)
        alfa = np.clip(1 - (verde - 18) / 50, 0, 1)
        g2 = np.where(alfa < 1, np.minimum(g, np.maximum(r, b) + 6), g)  # tira o verde que vaza nas bordas
        rgba = np.dstack([r, g2, b, alfa * 255]).astype(np.uint8)
        img = Image.fromarray(rgba, 'RGBA')
        caixa = img.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()
        if caixa:
            img = img.crop(caixa)
        img.thumbnail((1000, 1000), Image.LANCZOS)
        img.save(alvo, 'WEBP', quality=86, method=6)
    # v153: emblemas da posição no pouso (emblema-espadas, emblema-escudo), gerados em fundo verde: vão para jogo/ui/ sem o verde
    UI = RAIZ / 'jogo' / 'ui'
    for arq in arquivos():
        m = re.match(r'(emblema-[a-z]+)\.(png|jpe?g)$', arq.name)
        if not arq.is_file() or not m:
            continue
        alvo = UI / (m.group(1) + '.webp')
        if alvo.exists() and alvo.stat().st_mtime >= arq.stat().st_mtime:
            continue
        a = np.asarray(Image.open(arq).convert('RGB')).astype(np.float32)
        r, g, b = a[..., 0], a[..., 1], a[..., 2]
        verde = g - np.maximum(r, b)
        alfa = np.clip(1 - (verde - 18) / 50, 0, 1)
        g2 = np.where(alfa < 1, np.minimum(g, np.maximum(r, b) + 6), g)
        img = Image.fromarray(np.dstack([r, g2, b, alfa * 255]).astype(np.uint8), 'RGBA')
        caixa = img.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()
        if caixa:
            img = img.crop(caixa)
        img.thumbnail((512, 512), Image.LANCZOS)
        img.save(alvo, 'WEBP', quality=88, method=6)
    # v126: cenas da história (cena-<capítulo>-<c|v>, 16:9) para a abertura do capítulo e o meio do duelo
    CENAS = DESTINO.parent / 'cenas'
    CENAS.mkdir(exist_ok=True)
    for arq in arquivos():
        m = re.match(r'(cena-[A-Za-z0-9-]+)\.(png|jpe?g)$', arq.name)
        if not arq.is_file() or not m:
            continue
        alvo = CENAS / (m.group(1) + '.jpg')
        if alvo.exists() and alvo.stat().st_mtime >= arq.stat().st_mtime:
            continue
        img = Image.open(arq).convert('RGB')
        img.thumbnail((1600, 1600), Image.LANCZOS)
        img.save(alvo, quality=93, optimize=True, progressive=True, subsampling=0)
    # v153: vídeos das cenas (acervo/videos/cena-<capítulo>-<c|v>.mp4, do Gemini, 720p), pequenos na página do capítulo.
    # Os ruins ficam em acervo/videos/descartados/. Sem som e recomprimidos com o ffmpeg para ficarem leves no site.
    import shutil, subprocess
    VID = RAIZ / 'acervo' / 'videos'
    ff = shutil.which('ffmpeg')
    for arq in sorted(VID.glob('cena-*.mp4')) if VID.exists() else []:
        alvo = CENAS / arq.name
        if alvo.exists() and alvo.stat().st_mtime >= arq.stat().st_mtime:
            continue
        if not ff:
            print('Sem ffmpeg: o vídeo', arq.name, 'não foi copiado')
            continue
        subprocess.run([ff, '-y', '-loglevel', 'error', '-i', str(arq), '-an', '-c:v', 'libx264', '-crf', '24', '-preset', 'slow',
                        '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(alvo)], check=True)
    (CENAS / 'lista.js').write_text('/* Gerado por ferramentas/artes_jogo.py: cenas da história em jogo/cenas/. */\n'
        'window.CENAS = ' + json.dumps(sorted(f.stem for f in CENAS.glob('cena-*.jpg'))) + ';\n'
        'window.CENAS_VIDEO = ' + json.dumps(sorted(f.stem for f in CENAS.glob('cena-*.mp4'))) + ';\n'
        'window.CENAS_V = ' + json.dumps(versao(CENAS)) + ';\n', encoding='utf-8')
    # miniaturas para escolher o tabuleiro no menu (leves, para não baixar os cenários inteiros)
    (CAMPOS / 'mini').mkdir(exist_ok=True)
    for f in CAMPOS.glob('*.jpg'):
        mini = CAMPOS / 'mini' / f.name
        if not mini.exists() or mini.stat().st_mtime < f.stat().st_mtime:
            im = Image.open(f)
            im.resize((150, round(im.height * 150 / im.width)), Image.LANCZOS).save(mini, quality=72, optimize=True)
    feitos = sorted(f.stem for f in CAMPOS.glob('*.jpg'))
    (CAMPOS / 'lista.js').write_text(
        '/* Gerado por ferramentas/artes_jogo.py: cenários do tabuleiro em jogo/campos/. */\n'
        'window.CAMPOS_SITE = ' + json.dumps(feitos) + ';\n'
        'window.CAMPOS_V = ' + json.dumps(versao(CAMPOS)) + ';\n'
        'window.CAMPOS_PC = ' + json.dumps(sorted(f.stem for f in PC.glob('*.jpg'))) + ';\n'
        'window.REACOES = ' + json.dumps(sorted(f.stem for f in RE.glob('*.jpg'))) + ';\n'
        'window.CORPOS = ' + json.dumps(sorted(f.stem for f in RE.glob('corpo-*.webp'))) + ';\n', encoding='utf-8')
    print(f'{len(feitos)} cenários em {CAMPOS}:', ', '.join(feitos))


if __name__ == '__main__':
    main()
    campos()
