"""Copia para o site (jogo/artes/) as artes que as cartas usam.

Pega as artes prontas (N.jpeg, NNN-apelido.jpeg, carta-*.jpeg e lugar-*.jpeg) de uma pasta, por padrão acervo/artes e suas subpastas geral/, fantasia/... (fora do Git),
reduz para 760 px de largura (nítida no celular, que tem tela de alta densidade) e grava em jogo/artes/ só as que aparecem em jogo/cartas.js.
Também escreve jogo/artes/lista.js, a lista que o jogo usa para saber quais artes existem.
Cenários do tabuleiro: campo-<código>.jpeg (campo-mesa, campo-mesa-dia, campo-academia...) vão para jogo/campos/
com 900 px de largura, e a lista deles para jogo/campos/lista.js. Versões largas (16:9) para o computador:
largo-<código>.png vão para jogo/campos/pc/ com até 1920 px. O código é o da carta de Lugar em cartas.js.
Rode de novo sempre que fizer artes novas ou mudar as cartas, e aumente o ?v=N em jogo/index.html.

Uso:  python -I ferramentas/artes_jogo.py [pasta-das-artes]
      python -I ferramentas/artes_jogo.py --golpes   (só os objetos dos golpes, rápido)
      python -I ferramentas/artes_jogo.py --so=cabeca   (só as cartas com "cabeca" no nome do arquivo, rápido; o resto fica como está)
"""
import hashlib
import json
import subprocess
import re
import sys
from pathlib import Path

from PIL import Image, ImageFilter

RAIZ = Path(__file__).resolve().parent.parent
PASTAS = [a for a in sys.argv[1:] if not a.startswith('--')]
SO = next((a[5:] for a in sys.argv[1:] if a.startswith('--so=')), '')
ORIGEM = Path(PASTAS[0]) if PASTAS else RAIZ / 'acervo' / 'artes'
DESTINO = RAIZ / 'jogo' / 'artes'
NOME = re.compile(r'^(\d{1,3}(-[a-z0-9-]+)?|(?:carta|lugar)-[a-z0-9-]+)\.(jpe?g|png|webp)$', re.I)


def chave(stem):
    """Mesmo jeito do jogo: minúsculas e sem zeros à esquerda nos números puros."""
    s = stem.lower()
    return str(int(s)) if s.isdigit() else s


def usadas():
    js = ''.join((RAIZ / 'jogo' / f).read_text(encoding='utf-8') for f in ('cartas.js', 'cartas-historia.js', 'cartas-historia-espaco.js', 'cartas-historia-musica.js', 'cartas-temas.js', 'cartas-historia-heroi.js', 'cartas-historia-ninja.js', 'cartas-mar.js', 'cartas-oeste.js', 'cartas-neve.js', 'cartas-pedra.js', 'cartas-olimpo.js', 'cartas-mesa.js') if (RAIZ / 'jogo' / f).exists())
    nomes = set()
    for campo in re.findall(r"foto(?:B|H)?: (\[[^\]]*\]|'[^']*')", js):
        nomes.update(chave(n) for n in re.findall(r"'([^']+)'", campo))
    return nomes


def versao(*pastas):
    """Muda só quando alguma imagem da pasta muda: o celular não baixa tudo de novo a cada versão do jogo."""
    h = hashlib.sha1()
    for pasta in pastas:
        for f in sorted([*pasta.glob('*.jpg'), *pasta.glob('*.webp')]):
            h.update(f.name.encode() + f.read_bytes())
    return h.hexdigest()[:8]


def arquivos():
    """As artes ficam em subpastas: acervo/artes/geral, acervo/artes/fantasia... (descartadas fica de fora)."""
    return sorted((f for f in ORIGEM.rglob('*') if f.is_file() and 'descartadas' not in f.parts), key=lambda f: f.name)


LARGURA = 760  # a carta ampliada tem até 320 px na tela; celular tem 2 a 3 pixels por ponto
MINI = 280  # carta na mesa (mão até ~90 px): reduzida aqui com LANCZOS, não serrilha como a grande encolhida pelo celular


TELA = 1296  # v171: arte de quem ocupa a tela inteira (chefes e Sincros): do original, em jogo/artes/grande/


def chefes():
    """As artes de quem entra em tela cheia: quem tem chefe: 1 nos golpes, e todas as Sincros e Fusões da mesa."""
    js = '\n'.join(f.read_text(encoding='utf-8') for f in sorted((RAIZ / 'jogo').glob('*.js')))
    ids = set(re.findall(r'(\w+): \{[^{}\n]*chefe: 1', js)) | set(re.findall(r'^\s*(sinc\w+): \{', js, re.M))
    nomes = set()
    for i in ids:
        for m in re.finditer(r'\b' + i + r'(?::|\W[^\n]{0,40}?) ?\{[^\n]*', js):
            nomes.update(chave(n) for n in re.findall(r"foto: \[?'([^']+)'", m.group(0)))
    return nomes


def temas():
    """v171: os temas novos (jogo/cartas-temas.js) montam o nome da arte no código; quem responde é o node: [todas, as de tela cheia]."""
    js = ("globalThis.window=globalThis;for(const f of ['cartas','cartas-historia','cartas-historia-espaco','cartas-historia-musica','cartas-temas','cartas-historia-heroi','cartas-historia-ninja','cartas-mar','cartas-oeste','cartas-neve','cartas-pedra','cartas-olimpo','cartas-mesa'])require('./jogo/'+f+'.js');"
          "const m=c=>MUNDOS_PC[c.mundo],T=[...Object.values(CARTAS),...Object.values(FICHAS),...Object.values(SINCROS)].filter(m).concat(Object.values(FUSOES_MESA)).flatMap(c=>c.foto);"
          "console.log(JSON.stringify([T,Object.keys(GOLPES_TEMAS).filter(i=>GOLPES_TEMAS[i].chefe).flatMap(i=>(CARTAS[i]||SINCROS[i]).foto)]))")
    t, g = json.loads(subprocess.run(['node', '-e', js], cwd=RAIZ, capture_output=True, text=True, encoding='utf-8', check=True).stdout)
    return set(t), set(g)


def main():
    DESTINO.mkdir(parents=True, exist_ok=True)
    querem = usadas()
    t, g = temas()
    querem |= {n for n in t if not SO or SO in n}
    grandes = chefes() | g | {n for n in querem if n.startswith(('carta-sincro-', 'carta-fusao-'))}
    feitas = []
    for arq in arquivos():
        if not arq.is_file() or not NOME.match(arq.name) or chave(arq.stem) not in querem:
            continue
        if SO and SO not in arq.stem:
            continue
        img = Image.open(arq).convert('RGB')
        if img.width > LARGURA:
            img = img.resize((LARGURA, round(img.height * LARGURA / img.width)), Image.LANCZOS)
        img.save(DESTINO / (chave(arq.stem) + '.jpg'), quality=84, optimize=True, progressive=True)
        (DESTINO / 'mini').mkdir(exist_ok=True)
        img.resize((MINI, round(img.height * MINI / img.width)), Image.LANCZOS).save(
            DESTINO / 'mini' / (chave(arq.stem) + '.jpg'), quality=82, optimize=True)
        if chave(arq.stem) in grandes:
            orig = Image.open(arq).convert('RGB')
            g = orig.resize((TELA, round(orig.height * TELA / orig.width)), Image.LANCZOS)
            if orig.width < TELA:  # aumentada: um realce leve devolve o contorno
                g = g.filter(ImageFilter.UnsharpMask(1.6, 55, 2))
            (DESTINO / 'grande').mkdir(exist_ok=True)
            g.save(DESTINO / 'grande' / (chave(arq.stem) + '.webp'), quality=86, method=6)
        feitas.append(chave(arq.stem))
    if SO:
        print('copiadas:', ', '.join(feitas) or 'nenhuma')
        feitas = [f.stem for f in DESTINO.glob('*.jpg')]
    for velho in [*DESTINO.glob('*.jpg'), *DESTINO.glob('mini/*.jpg')]:
        if velho.stem not in feitas:
            velho.unlink()
    feitas.sort()
    (DESTINO / 'lista.js').write_text(
        '/* Gerado por ferramentas/artes_jogo.py: artes que existem em jogo/artes/. */\n'
        'window.ARTES_SITE = ' + json.dumps(feitas) + ';\n'
        'window.ARTES_GRANDES = ' + json.dumps(sorted(f.stem for f in (DESTINO / 'grande').glob('*.webp'))) + ';\n'
        'window.ARTES_V = ' + json.dumps(versao(DESTINO)) + ';\n', encoding='utf-8')
    total = sum(f.stat().st_size for f in DESTINO.glob('*.jpg'))
    faltam = sorted(querem - set(feitas))
    print(f'{len(feitas)} artes em {DESTINO} ({total / 1e6:.1f} MB)')
    print('Ainda sem arte:', ', '.join(faltam) or 'nenhuma')


CAMPOS = RAIZ / 'jogo' / 'campos'
NOME_CAMPO = re.compile(r'^campo-([a-zA-Z0-9-]+)\.(jpe?g|png|webp)$', re.I)
NOME_LARGO = re.compile(r'^largo-([a-zA-Z0-9-]+)\.(jpe?g|png|webp)$', re.I)
NOME_REACAO = re.compile(r'^reacao-([a-z]+-[a-z]+)\.(jpe?g|png|webp)$', re.I)


def tres_rostos(img, i):
    """Quadrado de uma das três colunas: começa um pouco acima da cabeça e fica centrado na pessoa."""
    import numpy as np
    w, h = img.size
    col = w // 3
    a = np.asarray(img).astype(int)[:, i * col:(i + 1) * col]
    fora = np.abs(a - np.asarray(img).astype(int)[4:12, 4:12].mean((0, 1))).sum(2) > 60
    linhas = np.where(fora.mean(1) > .04)[0]
    topo = int(linhas[0]) if len(linhas) else 0
    lado = min(col, h)
    return lado, i * col + (col - lado) // 2, max(0, min(h - lado, topo - round(lado * .06)))


def lista_campos():
    PC, RE = CAMPOS / 'pc', RAIZ / 'jogo' / 'reacoes'
    # miniaturas largas para a lista de tabuleiros dos Ajustes
    (PC / 'mini').mkdir(exist_ok=True)
    for f in PC.glob('*.jpg'):
        m = PC / 'mini' / f.name
        if not f.name.startswith('tab-') and not (m.exists() and m.stat().st_mtime >= f.stat().st_mtime):
            Image.open(f).convert('RGB').resize((384, 216), Image.LANCZOS).save(m, quality=80, optimize=True)
    # escrita também pelo --rostos: rosto novo fora da lista não aparece no jogo
    (CAMPOS / 'lista.js').write_text(
        '/* Gerado por ferramentas/artes_jogo.py: cenários do tabuleiro em jogo/campos/. */\n'
        'window.CAMPOS_SITE = ' + json.dumps(sorted(f.stem for f in CAMPOS.glob('*.jpg'))) + ';\n'
        'window.CAMPOS_V = ' + json.dumps(versao(CAMPOS, PC, RE)) + ';\n'
        'window.CAMPOS_PC = ' + json.dumps(sorted(f.stem for f in PC.glob('*.jpg'))) + ';\n'
        'window.REACOES = ' + json.dumps(sorted(f.stem for f in RE.glob('*.jpg'))) + ';\n'
        'window.CORPOS = ' + json.dumps(sorted(f.stem for f in RE.glob('corpo-*.webp'))) + ';\n'
        'window.ROSTOS = ' + json.dumps(sorted(f.stem[6:] for f in RE.glob('rosto-*.webp'))) + ';\n'
        'window.BUSTOS = ' + json.dumps(sorted(f.stem for f in RE.glob('busto-*.webp'))) + ';\n', encoding='utf-8')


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
    # v168: rostos3-<quem>.png traz dor, vitória e susto lado a lado, com roupa normal (mesa de 3 e 4 no computador)
    for arq in arquivos():
        m = re.match(r'rostos3-([a-z]+)\.(png|jpe?g|webp)$', arq.name)
        if not arq.is_file() or not m:
            continue
        for i, jeito in enumerate(('dor', 'vitoria', 'susto')):
            alvo = RE / f'casa-{m.group(1)}-{jeito}.jpg'
            if alvo.exists() and alvo.stat().st_mtime >= arq.stat().st_mtime:
                continue
            img = Image.open(arq).convert('RGB')
            w, h = img.size
            lado, x, y = tres_rostos(img, i)
            if alvo.stem == 'casa-milena-vitoria':  # o cotovelo da coluna ao lado entrava na borda
                lado, x = lado - 15, x + 15
            img.crop((x, y, x + lado, y + lado)).resize((420, 420), Image.LANCZOS).save(alvo, quality=84, optimize=True, progressive=True)
    # v126: Carlos e Virna de corpo inteiro (corpo-<quem>-<bem|mal>-<jeito>), gerados em fundo verde: tira o verde
    import numpy as np
    for arq in arquivos():
        m = re.match(r'(corpo-(?:espaco-|musica-|heroi-|ninja-|mar-|oeste-|neve-|pedra-|olimpo-)?[a-z]+-(?:bem|mal)-[a-z]+)\.(png|jpe?g)$', arq.name)
        if not arq.is_file() or not m:
            continue
        alvo = RE / (m.group(1) + '.webp')
        if alvo.exists() and alvo.stat().st_mtime >= arq.stat().st_mtime:
            continue
        if m.group(1).startswith(('corpo-heroi-', 'corpo-ninja-', 'corpo-mar-', 'corpo-oeste-', 'corpo-neve-', 'corpo-pedra-', 'corpo-olimpo-')):  # a capa do vilão é verde: só sai o verde do fundo
            img = sem_fundo(Image.open(arq), any(k in arq.name for k in ('corpo-oeste-', 'corpo-neve-', 'corpo-pedra-', 'corpo-olimpo-')) and 'pedra-virna-mal' not in arq.name)
        else:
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
        if m.group(1) in OLHA_ESQUERDA:
            img = img.transpose(Image.FLIP_LEFT_RIGHT)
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
        img.thumbnail((1920, 1920), Image.LANCZOS)  # menor que 1920: o nitidez.py amplia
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
    lista_campos()
    print(f'{len(feitos)} cenários em {CAMPOS}:', ', '.join(feitos))


# v161: rostos em traje para o painel do Modo História (o retrato muda de expressão no duelo). Saem das poses de corpo
# inteiro (jogo/reacoes/corpo-*.webp) e, para a expressão calma do lado do bem, das artes das cartas dos chefes.
# Cada linha: arquivo de saída -> (origem, x do rosto, y do rosto, lado do quadrado)
# estas duas poses vieram olhando para a direita; o jogo conta com todas olhando para a esquerda e espelha quem precisa
OLHA_ESQUERDA = {'corpo-espaco-virna-bem-ataque', 'corpo-espaco-virna-mal-ataque'}
ROSTOS = {
    'carlos-bem-calma': ('carta-historia-carlos-guardiao', 432, 268, 400),
    'carlos-bem-ataque': ('corpo-carlos-bem-ataque', 318, 178, 245),
    'carlos-bem-dor': ('corpo-carlos-bem-dor', 225, 122, 270),
    'carlos-bem-susto': ('corpo-carlos-bem-susto', 368, 200, 250),
    'carlos-bem-vitoria': ('corpo-carlos-bem-vitoria', 250, 180, 232),
    'carlos-mal-calma': ('corpo-carlos-mal-ataque', 382, 104, 245),
    'carlos-mal-ataque': ('corpo-carlos-mal-ataque', 382, 104, 245),
    'carlos-mal-dor': ('corpo-carlos-mal-dor', 256, 168, 245),
    'carlos-mal-susto': ('corpo-carlos-mal-susto', 362, 172, 245),
    'carlos-mal-vitoria': ('corpo-carlos-mal-vitoria', 300, 272, 215),
    'virna-bem-calma': ('carta-historia-virna-santuario', 468, 258, 390),
    'virna-bem-ataque': ('corpo-virna-bem-ataque', 335, 108, 260),
    'virna-bem-dor': ('corpo-virna-bem-dor', 245, 112, 272),
    'virna-bem-susto': ('corpo-virna-bem-susto', 350, 142, 272),
    'virna-bem-vitoria': ('corpo-virna-bem-vitoria', 308, 178, 268),
    'virna-mal-calma': ('corpo-virna-mal-ataque', 362, 118, 268),
    'virna-mal-ataque': ('corpo-virna-mal-ataque', 362, 118, 268),
    'virna-mal-dor': ('corpo-virna-mal-dor', 268, 118, 275),
    'virna-mal-susto': ('corpo-virna-mal-susto', 335, 126, 272),
    'virna-mal-vitoria': ('corpo-virna-mal-vitoria', 285, 150, 272),
    # campanha do espaço: medidos na arte do Gemini inteira (756 x 1344), não na recortada
    'espaco-carlos-bem-calma': ('ficha-espaco-carlos', 432, 152, 236),
    'espaco-carlos-bem-ataque': ('corpo-espaco-carlos-bem-ataque', 444, 296, 250),
    'espaco-carlos-bem-dor': ('corpo-espaco-carlos-bem-dor', 305, 262, 260),
    'espaco-carlos-bem-susto': ('corpo-espaco-carlos-bem-susto', 405, 292, 250),
    'espaco-carlos-bem-vitoria': ('corpo-espaco-carlos-bem-vitoria', 408, 262, 250),
    'espaco-carlos-mal-calma': ('carta-espaco-carlos-fornalha', 443, 248, 330),
    'espaco-carlos-mal-ataque': ('corpo-espaco-carlos-mal-ataque', 447, 262, 250),
    'espaco-carlos-mal-dor': ('corpo-espaco-carlos-mal-dor', 460, 268, 250),
    'espaco-carlos-mal-susto': ('corpo-espaco-carlos-mal-susto', 345, 298, 250),
    'espaco-carlos-mal-vitoria': ('corpo-espaco-carlos-mal-vitoria', 402, 330, 250),
    'espaco-virna-bem-calma': ('ficha-espaco-virna', 432, 164, 236),
    'espaco-virna-bem-ataque': ('corpo-espaco-virna-bem-ataque', 385, 290, 265),
    'espaco-virna-bem-dor': ('corpo-espaco-virna-bem-dor', 455, 320, 265),
    'espaco-virna-bem-susto': ('corpo-espaco-virna-bem-susto', 388, 292, 265),
    'espaco-virna-bem-vitoria': ('corpo-espaco-virna-bem-vitoria', 410, 272, 265),
    'espaco-virna-mal-calma': ('carta-espaco-virna-zero', 466, 185, 300),
    'espaco-virna-mal-ataque': ('corpo-espaco-virna-mal-ataque', 400, 225, 280),
    'espaco-virna-mal-dor': ('corpo-espaco-virna-mal-dor', 490, 345, 265),
    'espaco-virna-mal-susto': ('corpo-espaco-virna-mal-susto', 408, 325, 280),
    'espaco-virna-mal-vitoria': ('corpo-espaco-virna-mal-vitoria', 385, 220, 280),
    # campanha da música (27/12/2026), também medidos na arte inteira
    'musica-carlos-bem-calma': ('ficha-musica-carlos', 432, 181, 220),
    'musica-carlos-mal-calma': ('ficha-musica-carlos-mal', 430, 208, 220),
    'musica-virna-bem-calma': ('ficha-musica-virna', 441, 169, 236),
    'musica-virna-mal-calma': ('ficha-musica-virna-mal', 438, 192, 230),
    'musica-carlos-bem-ataque': ('corpo-musica-carlos-bem-ataque', 441, 253, 250),
    'musica-carlos-bem-dor': ('corpo-musica-carlos-bem-dor', 514, 235, 265),
    'musica-carlos-bem-susto': ('corpo-musica-carlos-bem-susto', 414, 240, 260),
    'musica-carlos-bem-vitoria': ('corpo-musica-carlos-bem-vitoria', 408, 245, 280),
    'musica-carlos-mal-ataque': ('corpo-musica-carlos-mal-ataque', 427, 356, 235),
    'musica-carlos-mal-dor': ('corpo-musica-carlos-mal-dor', 324, 303, 250),
    'musica-carlos-mal-susto': ('corpo-musica-carlos-mal-susto', 400, 255, 265),
    'musica-carlos-mal-vitoria': ('corpo-musica-carlos-mal-vitoria', 390, 316, 255),
    'musica-virna-bem-ataque': ('corpo-musica-virna-bem-ataque', 469, 321, 255),
    'musica-virna-bem-dor': ('corpo-musica-virna-bem-dor', 461, 242, 275),
    'musica-virna-bem-susto': ('corpo-musica-virna-bem-susto', 408, 242, 275),
    'musica-virna-bem-vitoria': ('corpo-musica-virna-bem-vitoria', 377, 211, 275),
    'musica-virna-mal-ataque': ('corpo-musica-virna-mal-ataque', 442, 311, 255),
    'musica-virna-mal-dor': ('corpo-musica-virna-mal-dor', 269, 277, 265),
    'musica-virna-mal-susto': ('corpo-musica-virna-mal-susto', 408, 277, 265),
    'musica-virna-mal-vitoria': ('corpo-musica-virna-mal-vitoria', 382, 271, 265),
    # O Último Pudim (27/12/2026)
    'heroi-carlos-bem-calma': ('ficha-heroi-carlos', 432, 190, 235),
    'heroi-carlos-mal-calma': ('ficha-heroi-carlos-mal', 440, 190, 250),
    'heroi-virna-bem-calma': ('ficha-heroi-virna', 420, 180, 230),
    'heroi-virna-mal-calma': ('ficha-heroi-virna-mal', 460, 218, 260),
    'heroi-carlos-bem-ataque': ('corpo-heroi-carlos-bem-ataque', 430, 315, 250),
    'heroi-carlos-bem-dor': ('corpo-heroi-carlos-bem-dor', 332, 311, 265),
    'heroi-carlos-bem-susto': ('corpo-heroi-carlos-bem-susto', 372, 385, 265),
    'heroi-carlos-bem-vitoria': ('corpo-heroi-carlos-bem-vitoria', 402, 325, 265),
    'heroi-carlos-mal-ataque': ('corpo-heroi-carlos-mal-ataque', 398, 372, 240),
    'heroi-carlos-mal-dor': ('corpo-heroi-carlos-mal-dor', 308, 372, 260),
    'heroi-carlos-mal-susto': ('corpo-heroi-carlos-mal-susto', 386, 345, 260),
    'heroi-carlos-mal-vitoria': ('corpo-heroi-carlos-mal-vitoria', 394, 295, 265),
    'heroi-virna-bem-ataque': ('corpo-heroi-virna-bem-ataque', 405, 262, 270),
    'heroi-virna-bem-dor': ('corpo-heroi-virna-bem-dor', 305, 305, 290),
    'heroi-virna-bem-susto': ('corpo-heroi-virna-bem-susto', 380, 290, 280),
    'heroi-virna-bem-vitoria': ('corpo-heroi-virna-bem-vitoria', 378, 232, 280),
    'heroi-virna-mal-ataque': ('corpo-heroi-virna-mal-ataque', 405, 295, 290),
    'heroi-virna-mal-dor': ('corpo-heroi-virna-mal-dor', 385, 285, 300),
    'heroi-virna-mal-susto': ('corpo-heroi-virna-mal-susto', 386, 318, 300),
    'heroi-virna-mal-vitoria': ('corpo-heroi-virna-mal-vitoria', 408, 295, 300),
    'ninja-carlos-bem-calma': ('ficha-ninja-carlos', 437, 207, 245),
    'ninja-carlos-mal-calma': ('ficha-ninja-carlos-mal', 432, 207, 245),
    'ninja-virna-bem-calma': ('ficha-ninja-virna', 425, 195, 235),
    'ninja-virna-mal-calma': ('ficha-ninja-virna-mal', 437, 195, 235),
    'ninja-carlos-bem-ataque': ('corpo-ninja-carlos-bem-ataque', 432, 321, 250),
    'ninja-carlos-bem-dor': ('corpo-ninja-carlos-bem-dor', 292, 311, 260),
    'ninja-carlos-bem-susto': ('corpo-ninja-carlos-bem-susto', 366, 337, 245),
    'ninja-carlos-bem-vitoria': ('corpo-ninja-carlos-bem-vitoria', 402, 231, 275),
    'ninja-carlos-mal-ataque': ('corpo-ninja-carlos-mal-ataque', 422, 321, 245),
    'ninja-carlos-mal-dor': ('corpo-ninja-carlos-mal-dor', 479, 382, 225),
    'ninja-carlos-mal-susto': ('corpo-ninja-carlos-mal-susto', 398, 345, 235),
    'ninja-carlos-mal-vitoria': ('corpo-ninja-carlos-mal-vitoria', 392, 237, 275),
    'ninja-virna-bem-ataque': ('corpo-ninja-virna-bem-ataque', 412, 285, 260),
    'ninja-virna-bem-dor': ('corpo-ninja-virna-bem-dor', 439, 251, 285),
    'ninja-virna-bem-susto': ('corpo-ninja-virna-bem-susto', 396, 301, 260),
    'ninja-virna-bem-vitoria': ('corpo-ninja-virna-bem-vitoria', 386, 251, 285),
    'ninja-virna-mal-ataque': ('corpo-ninja-virna-mal-ataque', 467, 291, 260),
    'ninja-virna-mal-dor': ('corpo-ninja-virna-mal-dor', 430, 281, 290),
    'ninja-virna-mal-susto': ('corpo-ninja-virna-mal-susto', 396, 311, 255),
    'ninja-virna-mal-vitoria': ('corpo-ninja-virna-mal-vitoria', 392, 251, 290),
    'mar-carlos-bem-ataque': ('corpo-mar-carlos-bem-ataque', 429, 329, 250),
    'mar-carlos-bem-dor': ('corpo-mar-carlos-bem-dor', 479, 316, 260),
    'mar-carlos-bem-susto': ('corpo-mar-carlos-bem-susto', 421, 342, 250),
    'mar-carlos-bem-vitoria': ('corpo-mar-carlos-bem-vitoria', 374, 295, 270),
    'mar-carlos-mal-ataque': ('corpo-mar-carlos-mal-ataque', 390, 408, 240),
    'mar-carlos-mal-dor': ('corpo-mar-carlos-mal-dor', 355, 382, 245),
    'mar-carlos-mal-susto': ('corpo-mar-carlos-mal-susto', 403, 421, 240),
    'mar-carlos-mal-vitoria': ('corpo-mar-carlos-mal-vitoria', 400, 321, 275),
    'mar-virna-bem-ataque': ('corpo-mar-virna-bem-ataque', 413, 277, 260),
    'mar-virna-bem-dor': ('corpo-mar-virna-bem-dor', 290, 311, 270),
    'mar-virna-bem-susto': ('corpo-mar-virna-bem-susto', 408, 311, 260),
    'mar-virna-bem-vitoria': ('corpo-mar-virna-bem-vitoria', 390, 303, 265),
    'mar-virna-mal-ataque': ('corpo-mar-virna-mal-ataque', 395, 390, 240),
    'mar-virna-mal-dor': ('corpo-mar-virna-mal-dor', 453, 321, 265),
    'mar-virna-mal-susto': ('corpo-mar-virna-mal-susto', 413, 382, 250),
    'mar-virna-mal-vitoria': ('corpo-mar-virna-mal-vitoria', 387, 303, 275),
    'olimpo-carlos-bem-calma': ('ficha-olimpo-carlos', 425, 190, 260),
    'olimpo-carlos-mal-calma': ('ficha-olimpo-carlos-mal', 428, 262, 270),
    'olimpo-virna-bem-calma': ('ficha-olimpo-virna', 426, 207, 250),
    'olimpo-virna-mal-calma': ('ficha-olimpo-virna-mal', 417, 223, 280),
    'olimpo-carlos-bem-ataque': ('corpo-olimpo-carlos-bem-ataque', 422, 360, 240),
    'olimpo-carlos-mal-ataque': ('corpo-olimpo-carlos-mal-ataque', 392, 415, 250),
    'olimpo-virna-bem-ataque': ('corpo-olimpo-virna-bem-ataque', 414, 275, 250),
    'olimpo-virna-mal-ataque': ('corpo-olimpo-virna-mal-ataque', 402, 290, 270),
    'olimpo-carlos-bem-dor': ('corpo-olimpo-carlos-bem-dor', 365, 240, 290),
    'olimpo-carlos-bem-susto': ('corpo-olimpo-carlos-bem-susto', 355, 378, 230),
    'olimpo-carlos-bem-vitoria': ('corpo-olimpo-carlos-bem-vitoria', 390, 270, 260),
    'olimpo-carlos-mal-dor': ('corpo-olimpo-carlos-mal-dor', 503, 426, 260),
    'olimpo-carlos-mal-susto': ('corpo-olimpo-carlos-mal-susto', 368, 436, 250),
    'olimpo-carlos-mal-vitoria': ('corpo-olimpo-carlos-mal-vitoria', 388, 390, 260),
    'olimpo-virna-bem-dor': ('corpo-olimpo-virna-bem-dor', 432, 265, 250),
    'olimpo-virna-bem-susto': ('corpo-olimpo-virna-bem-susto', 409, 284, 250),
    'olimpo-virna-bem-vitoria': ('corpo-olimpo-virna-bem-vitoria', 403, 272, 250),
    'olimpo-virna-mal-dor': ('corpo-olimpo-virna-mal-dor', 514, 278, 280),
    'olimpo-virna-mal-susto': ('corpo-olimpo-virna-mal-susto', 390, 313, 270),
    'olimpo-virna-mal-vitoria': ('corpo-olimpo-virna-mal-vitoria', 370, 265, 280),
    'pedra-carlos-bem-calma': ('ficha-pedra-carlos', 422, 211, 250),
    'pedra-carlos-mal-calma': ('ficha-pedra-carlos-mal', 432, 275, 270),
    'pedra-virna-bem-calma': ('ficha-pedra-virna', 442, 231, 250),
    'pedra-virna-mal-calma': ('ficha-pedra-virna-mal', 438, 221, 260),
    'pedra-carlos-bem-ataque': ('corpo-pedra-carlos-bem-ataque', 378, 312, 230),
    'pedra-carlos-bem-dor': ('corpo-pedra-carlos-bem-dor', 270, 335, 230),
    'pedra-carlos-bem-susto': ('corpo-pedra-carlos-bem-susto', 352, 437, 224),
    'pedra-carlos-bem-vitoria': ('corpo-pedra-carlos-bem-vitoria', 345, 273, 250),
    'pedra-carlos-mal-ataque': ('corpo-pedra-carlos-mal-ataque', 404, 368, 230),
    'pedra-carlos-mal-dor': ('corpo-pedra-carlos-mal-dor', 289, 401, 237),
    'pedra-carlos-mal-susto': ('corpo-pedra-carlos-mal-susto', 355, 460, 230),
    'pedra-carlos-mal-vitoria': ('corpo-pedra-carlos-mal-vitoria', 388, 322, 263),
    'pedra-virna-bem-ataque': ('corpo-pedra-virna-bem-ataque', 411, 329, 237),
    'pedra-virna-bem-dor': ('corpo-pedra-virna-bem-dor', 296, 362, 243),
    'pedra-virna-bem-susto': ('corpo-pedra-virna-bem-susto', 388, 329, 230),
    'pedra-virna-bem-vitoria': ('corpo-pedra-virna-bem-vitoria', 401, 237, 250),
    'pedra-virna-mal-ataque': ('corpo-pedra-virna-mal-ataque', 394, 352, 237),
    'pedra-virna-mal-dor': ('corpo-pedra-virna-mal-dor', 509, 388, 243),
    'pedra-virna-mal-susto': ('corpo-pedra-virna-mal-susto', 339, 378, 237),
    'pedra-virna-mal-vitoria': ('corpo-pedra-virna-mal-vitoria', 394, 312, 250),
    'neve-carlos-bem-calma': ('ficha-neve-carlos', 443, 208, 250),
    'neve-carlos-mal-calma': ('ficha-neve-carlos-mal', 428, 245, 250),
    'neve-virna-bem-calma': ('ficha-neve-virna', 421, 245, 240),
    'neve-virna-mal-calma': ('ficha-neve-virna-mal', 421, 232, 245),
    'neve-carlos-bem-ataque': ('corpo-neve-carlos-bem-ataque', 403, 359, 227),
    'neve-carlos-bem-dor': ('corpo-neve-carlos-bem-dor', 457, 328, 227),
    'neve-carlos-bem-susto': ('corpo-neve-carlos-bem-susto', 394, 334, 227),
    'neve-carlos-bem-vitoria': ('corpo-neve-carlos-bem-vitoria', 403, 302, 252),
    'neve-carlos-mal-ataque': ('corpo-neve-carlos-mal-ataque', 400, 391, 227),
    'neve-carlos-mal-dor': ('corpo-neve-carlos-mal-dor', 284, 365, 239),
    'neve-carlos-mal-susto': ('corpo-neve-carlos-mal-susto', 356, 378, 227),
    'neve-carlos-mal-vitoria': ('corpo-neve-carlos-mal-vitoria', 384, 328, 271),
    'neve-virna-bem-ataque': ('corpo-neve-virna-bem-ataque', 400, 315, 214),
    'neve-virna-bem-dor': ('corpo-neve-virna-bem-dor', 277, 309, 227),
    'neve-virna-bem-susto': ('corpo-neve-virna-bem-susto', 356, 359, 220),
    'neve-virna-bem-vitoria': ('corpo-neve-virna-bem-vitoria', 378, 284, 239),
    'neve-virna-mal-ataque': ('corpo-neve-virna-mal-ataque', 397, 309, 214),
    'neve-virna-mal-dor': ('corpo-neve-virna-mal-dor', 324, 321, 220),
    'neve-virna-mal-susto': ('corpo-neve-virna-mal-susto', 410, 321, 214),
    'neve-virna-mal-vitoria': ('corpo-neve-virna-mal-vitoria', 378, 246, 252),
    'oeste-carlos-bem-calma': ('ficha-oeste-carlos', 433, 210, 245),
    'oeste-carlos-mal-calma': ('ficha-oeste-carlos-mal', 460, 275, 245),
    'oeste-virna-bem-calma': ('ficha-oeste-virna', 426, 215, 240),
    'oeste-virna-mal-calma': ('ficha-oeste-virna-mal', 440, 238, 245),
    'oeste-carlos-bem-ataque': ('corpo-oeste-carlos-bem-ataque', 413, 294, 255),
    'oeste-carlos-bem-dor': ('corpo-oeste-carlos-bem-dor', 407, 332, 260),
    'oeste-carlos-bem-susto': ('corpo-oeste-carlos-bem-susto', 394, 358, 250),
    'oeste-carlos-bem-vitoria': ('corpo-oeste-carlos-bem-vitoria', 381, 256, 260),
    'oeste-carlos-mal-ataque': ('corpo-oeste-carlos-mal-ataque', 451, 428, 240),
    'oeste-carlos-mal-dor': ('corpo-oeste-carlos-mal-dor', 286, 389, 250),
    'oeste-carlos-mal-susto': ('corpo-oeste-carlos-mal-susto', 388, 478, 245),
    'oeste-carlos-mal-vitoria': ('corpo-oeste-carlos-mal-vitoria', 403, 342, 290),
    'oeste-virna-bem-ataque': ('corpo-oeste-virna-bem-ataque', 400, 288, 250),
    'oeste-virna-bem-dor': ('corpo-oeste-virna-bem-dor', 419, 269, 255),
    'oeste-virna-bem-susto': ('corpo-oeste-virna-bem-susto', 407, 313, 250),
    'oeste-virna-bem-vitoria': ('corpo-oeste-virna-bem-vitoria', 397, 335, 240),
    'oeste-virna-mal-ataque': ('corpo-oeste-virna-mal-ataque', 419, 288, 250),
    'oeste-virna-mal-dor': ('corpo-oeste-virna-mal-dor', 515, 320, 245),
    'oeste-virna-mal-susto': ('corpo-oeste-virna-mal-susto', 413, 310, 250),
    'oeste-virna-mal-vitoria': ('corpo-oeste-virna-mal-vitoria', 391, 288, 250),
    'mar-carlos-bem-calma': ('ficha-mar-carlos', 432, 205, 245),
    'mar-carlos-mal-calma': ('ficha-mar-carlos-mal', 442, 270, 250),
    'mar-virna-bem-calma': ('ficha-mar-virna', 432, 205, 245),
    'mar-virna-mal-calma': ('ficha-mar-virna-mal', 432, 205, 245),
}


def sem_cinza(img):
    """Tira o fundo cinza liso das fichas: só o que está ligado às bordas da imagem."""
    import numpy as np
    from PIL import ImageDraw, ImageFilter
    img = img.convert('RGB')
    g = img.copy()
    for p in ((0, 0), (g.width - 1, 0), (0, g.height - 1), (g.width - 1, g.height - 1)):
        ImageDraw.floodfill(g, p, (255, 0, 255), thresh=46)
    fora = (np.asarray(g) == (255, 0, 255)).all(-1)
    al = Image.fromarray((~fora * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
    img.putalpha(al)
    return img


def rostos():
    import numpy as np
    RE = RAIZ / 'jogo' / 'reacoes'
    L = 184
    for nome, (origem, x, y, lado) in ROSTOS.items():
        f = RE / (origem + '.webp')
        inteira = origem.startswith(('corpo-espaco-', 'corpo-musica-', 'corpo-heroi-', 'corpo-ninja-', 'corpo-mar-', 'corpo-oeste-', 'corpo-neve-', 'corpo-pedra-', 'corpo-olimpo-', 'ficha-'))
        if inteira or not f.exists():
            f = next((a for a in arquivos() if a.stem == origem), None)
        if not f:
            print('Rosto sem origem:', nome, origem)
            continue
        img = sem_cinza(Image.open(f)) if origem.startswith('ficha-') else sem_fundo(Image.open(f), any(k in origem for k in ('corpo-oeste-', 'corpo-neve-', 'corpo-pedra-', 'corpo-olimpo-')) and 'pedra-virna-mal' not in origem) if inteira else Image.open(f).convert('RGBA')
        m = lado // 2
        # fundo do retrato: azul-noite no bem, vinho escuro no mal, mais claro atrás da cabeça
        c1, c2 = ((74, 104, 156), (18, 26, 46)) if '-bem-' in nome else ((122, 48, 84), (26, 14, 30))
        yy, xx = np.mgrid[0:L, 0:L]
        t = np.clip(np.hypot(xx - L / 2, yy - L * .42) / (L * .72), 0, 1)[..., None]
        fundo = Image.fromarray((np.array(c1) * (1 - t) + np.array(c2) * t).astype(np.uint8), 'RGB')
        corte = img.crop((x - m, y - m, x + m, y + m)).resize((L, L), Image.LANCZOS)
        fundo.paste(corte, (0, 0), corte)
        fundo.save(RE / f'rosto-{nome}.webp', 'WEBP', quality=88, method=6)
    print(len(list(RE.glob('rosto-*.webp'))), 'rostos em', RE)


# v160: objetos dos golpes especiais do Modo História (jogo/golpes-historia.js). As folhas golpes-*.png têm quatro objetos
# numa grade 2x2 (fundo verde), e golpe-<nome>.png tem um só; cada objeto vira jogo/golpes/<nome>.webp sem o fundo.
FOLHAS = {
    'golpes-armas': ['martelo', 'espada', 'flecha', 'escudo'],
    'golpes-taverna': ['vassoura', 'alaude', 'caneca', 'travesseiro'],
    'golpes-magia': ['grimorio', 'coroa', 'livro', 'cristal'],
    'golpes-cobranca': ['boleto', 'saco', 'moeda', 'corrente'],
    # campanha do espaço (PARTE 11 dos prompts)
    'golpes-ar': ['controle', 'leque', 'casaco', 'pilha'],
    'golpes-oficina': ['chave', 'halter', 'caixa', 'antena'],
    'golpes-naves': ['navinha', 'caca', 'nave', 'foguete'],
    'golpes-cantina': ['pudim', 'prato', 'xicara', 'frasco'],
    'golpes-casco': ['meteoro', 'escotilha', 'bota', 'capacete'],
    'golpes-painel': ['tela', 'botao', 'fivela', 'capsula'],
}
GIRA_COR = {'cristal': -85}  # o cristal é gerado azul (verde sumiria no fundo) e vira verde aqui


def sem_fundo(img, limpa=False):
    """Tira o fundo verde sem furar os verdes do desenho: só sai o que tem a cor do fundo e a borda encostada nele."""
    import numpy as np
    from PIL import ImageFilter
    a = np.asarray(img.convert('RGB')).astype(np.float32)
    h, w = a.shape[:2]
    q = max(8, min(h, w) // 40)
    cantos = np.concatenate([a[:q, :q].reshape(-1, 3), a[:q, -q:].reshape(-1, 3), a[-q:, :q].reshape(-1, 3), a[-q:, -q:].reshape(-1, 3)])
    fundo = np.median(cantos, axis=0)
    dist = np.sqrt(((a - fundo) ** 2).sum(-1))
    e_fundo = Image.fromarray(((dist < 58) * 255).astype(np.uint8))
    # tira pontos soltos do que se achou ser fundo e abre uma faixa de 5 px, onde a borda é suavizada
    e_fundo = e_fundo.filter(ImageFilter.MedianFilter(5))
    perto = np.asarray(e_fundo.filter(ImageFilter.MaxFilter(11))) > 0
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    verde = g - np.maximum(r, b)
    alfa = np.where(perto, np.clip(1 - (verde - 14) / 46, 0, 1), 1)
    alfa = np.where(np.asarray(e_fundo) > 0, 0, alfa)
    g2 = np.where(perto | (limpa & (verde > 34)), np.minimum(g, np.maximum(r, b) + 4), g)  # o verde que vaza na borda; limpa: também os restinhos nas lentes e nos cachos
    return Image.fromarray(np.dstack([r, g2, b, alfa * 255]).astype(np.uint8), 'RGBA')


def golpes():
    import numpy as np
    DEST = RAIZ / 'jogo' / 'golpes'
    DEST.mkdir(exist_ok=True)

    def grava(img, nome, arq):
        caixa = img.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox()
        if not caixa:
            return
        img = img.crop(caixa)
        if nome in GIRA_COR:
            al = img.getchannel('A')
            hsv = np.asarray(img.convert('RGB').convert('HSV')).copy()
            hsv[..., 0] = (hsv[..., 0].astype(int) + round(GIRA_COR[nome] * 255 / 360)) % 256
            img = Image.fromarray(hsv, 'HSV').convert('RGB').convert('RGBA')
            img.putalpha(al)
        img.thumbnail((680, 680), Image.LANCZOS)
        img.save(DEST / (nome + '.webp'), 'WEBP', quality=88, method=6)
        print('golpe', nome, img.size)

    def vazio(soma):
        """A linha mais vazia perto do meio, para separar os objetos."""
        n = len(soma)
        a, b = int(n * .34), int(n * .66)
        faixa = np.convolve(soma, np.ones(9) / 9, 'same')[a:b]
        bons = np.flatnonzero(faixa <= faixa.min() + 1e-6)
        return a + int(bons[len(bons) // 2])

    for arq in arquivos():
        if arq.stem in FOLHAS:
            nomes = FOLHAS[arq.stem]
            if all((DEST / (n + '.webp')).exists() and (DEST / (n + '.webp')).stat().st_mtime >= arq.stat().st_mtime for n in nomes):
                continue
            img = sem_fundo(Image.open(arq))
            al = np.asarray(img.getchannel('A')).astype(np.float32) / 255
            y = vazio(al.sum(1))
            x1, x2 = vazio(al[:y].sum(0)), vazio(al[y:].sum(0))
            for n, c in zip(nomes, [(0, 0, x1, y), (x1, 0, img.width, y), (0, y, x2, img.height), (x2, y, img.width, img.height)]):
                grava(img.crop(c), n, arq)
        elif re.match(r'golpe-[a-z]+$', arq.stem):
            n = arq.stem[6:]
            if (DEST / (n + '.webp')).exists() and (DEST / (n + '.webp')).stat().st_mtime >= arq.stat().st_mtime:
                continue
            img = Image.open(arq)
            grava(img if img.mode == 'RGBA' and img.getpixel((0, 0))[3] == 0 else sem_fundo(img), n, arq)  # v166: a que já vem recortada fica como está
    prontos = sorted(f.stem for f in DEST.glob('*.webp'))
    h = hashlib.sha1()
    for n in prontos:
        h.update(n.encode() + (DEST / (n + '.webp')).read_bytes())
    (DEST / 'lista.js').write_text('/* Gerado por ferramentas/artes_jogo.py: objetos dos golpes que existem em jogo/golpes/. */\n'
        'window.GOLPES_ART = ' + json.dumps(prontos) + ';\n'
        'window.GOLPES_V = ' + json.dumps(h.hexdigest()[:8]) + ';\n', encoding='utf-8')
    print(f'{len(prontos)} objetos de golpe:', ', '.join(prontos) or 'nenhum')


def portais():
    """v186: as molduras dos portais (portal-<mundo>, fundo verde) vão para jogo/ui/ sem o verde, com o buraco do meio medido (em % da imagem)."""
    import numpy as np
    UI = RAIZ / 'jogo' / 'ui'
    medidas = {}
    for arq in sorted(arquivos()):
        m = re.match(r'portal-([a-z]+)\.(png|jpe?g)$', arq.name)
        if not m:
            continue
        img = sem_fundo(Image.open(arq))
        img = img.crop(img.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox())
        lado = max(img.size)
        q = Image.new('RGBA', (lado, lado))
        q.paste(img, ((lado - img.width) // 2, (lado - img.height) // 2))
        q.thumbnail((900, 900), Image.LANCZOS)
        al, n = np.asarray(q.getchannel('A')), q.width
        cx = cy = n / 2
        for _ in range(4):  # do meio para fora, até bater na moldura: o centro e o raio do buraco
            raios = []
            for ang in np.linspace(0, 2 * np.pi, 120, endpoint=False):
                d = 0
                while d < n * .49 and al[int(cy + np.sin(ang) * d) % n, int(cx + np.cos(ang) * d) % n] < 128:
                    d += 1
                raios.append((cx + np.cos(ang) * d, cy + np.sin(ang) * d, d))
            r = np.array(raios)
            cx, cy = np.median([r[:, 0].max(), r[:, 0].min()]), np.median([r[:, 1].max(), r[:, 1].min()])
        medidas[m.group(1)] = {'x': round(cx / n * 100, 1), 'y': round(cy / n * 100, 1), 'r': round((float(np.percentile(r[:, 2], 97)) / n + .012) * 100, 1)}
        q.save(UI / f'portal-{m.group(1)}.webp', 'WEBP', quality=88, method=6)
    (UI / 'portais.js').write_text('/* Gerado por ferramentas/artes_jogo.py --portais: a moldura de cada portal e onde fica o buraco dela (centro e raio, em %). */\n'
        'window.PORTAIS = ' + json.dumps(medidas) + ';\n', encoding='utf-8')
    print('portais:', medidas)


def gente():
    """v186: os quatro em pé no menu (gente-<quem>-<pronto|susto>, fundo verde) vão para jogo/reacoes/ recortados, com a base na borda de baixo."""
    for arq in sorted(arquivos()):
        m = re.match(r'(gente-[a-z]+-(?:pronto|susto))\.(png|jpe?g)$', arq.name)
        if not m:
            continue
        img = sem_fundo(Image.open(arq), True)
        cx = img.getchannel('A').point(lambda v: 255 if v > 60 else 0).getbbox()
        img = img.crop((0, max(0, cx[1] - 8), img.width, cx[3]))
        img.thumbnail((620, 760), Image.LANCZOS)
        img.save(RAIZ / 'jogo' / 'reacoes' / f'{m.group(1)}.webp', 'WEBP', quality=88, method=6)
        print(m.group(1), img.size)


if __name__ == '__main__':
    if '--gente' in sys.argv:
        gente()
        sys.exit()
    if '--portais' in sys.argv:
        portais()
        sys.exit()
    if '--rostos' in sys.argv:
        rostos()
        lista_campos()
        sys.exit()
    if SO:
        main()
        sys.exit()
    if '--golpes' not in sys.argv:
        main()
        rostos()
        campos()
        portais()
        gente()
    golpes()
