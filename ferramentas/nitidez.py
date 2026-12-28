"""Deixa nítido o que aparece em tela cheia: cenas, vídeos e cenários que o Gemini entregou menores que a tela (1344 x 756 e 720p).
Amplia por IA na placa de vídeo (Real-ESRGAN para desenho, pacote realesrgan-ncnn-py) e grava em 1920 x 1080 no site.
Uso, depois do artes_jogo.py: python ferramentas/nitidez.py [fotos|videos] [parte do nome]
Só refaz o que ainda está pequeno. Os originais em acervo/ não mudam. No fim o programa pode acusar falha ao fechar (é da biblioteca): vale a linha "PRONTO".
"""
import os, re, subprocess, sys, time
from pathlib import Path
from PIL import Image
from realesrgan_ncnn_py import Realesrgan

RAIZ = Path(__file__).resolve().parent.parent
ART, VID, CEN = RAIZ / 'acervo' / 'artes', RAIZ / 'acervo' / 'videos', RAIZ / 'jogo' / 'cenas'
PC, GRANDE = RAIZ / 'jogo' / 'campos' / 'pc', RAIZ / 'jogo' / 'artes' / 'grande'
L, A, GPU = 1920, 1080, 1  # GPU 1 = NVIDIA; 0 = Intel (4 vezes mais lenta)
modo = sys.argv[1] if len(sys.argv) > 1 else 'fotos'
so = sys.argv[2] if len(sys.argv) > 2 else ''
ia = Realesrgan(gpuid=GPU, model=0)  # animevideov3 x2: o mesmo nas fotos e nos vídeos, para uma virar a outra sem salto


def fontes():
    return {f.stem: f for f in sorted(ART.rglob('*')) if f.is_file() and 'descartadas' not in f.parts and f.suffix.lower() in ('.png', '.jpg', '.jpeg', '.webp')}


def grava(img, alvo, larg):
    img = img.resize((larg, round(img.height * larg / img.width)), Image.LANCZOS)
    tmp = alvo.with_name('_' + alvo.name)
    img.save(tmp, **({'quality': 88, 'method': 6} if alvo.suffix == '.webp' else {'quality': 90, 'optimize': True, 'progressive': True, 'subsampling': 0}))
    os.replace(tmp, alvo)


def fotos():
    F, n = fontes(), 0
    for nome, f in F.items():
        if so not in nome:
            continue
        if nome.startswith('cena-'):
            alvo, larg = CEN / (nome + '.jpg'), L
        elif nome.startswith('largo-'):
            alvo, larg = PC / (nome[6:] + '.jpg'), L
        else:
            alvo, larg = GRANDE / (nome + '.webp'), 1296
        if not alvo.exists():
            continue
        orig = Image.open(f)
        if alvo.parent == GRANDE:
            if orig.width >= larg or marca(alvo):
                continue
        elif Image.open(alvo).width >= larg:
            continue
        orig = orig.convert('RGB')
        grava(orig if orig.width >= larg else ia.process_pil(orig), alvo, larg)
        if alvo.parent == GRANDE:
            FEITAS.open('a', encoding='utf-8').write(f'{alvo.name} {alvo.stat().st_size}\n')
        n += 1
    print('PRONTO', n, 'fotos', flush=True)


# as artes grandes já saem com 1296 do artes_jogo.py, só que esticadas: a lista diz quais já passaram por aqui
FEITAS = RAIZ / 'acervo' / 'nitidas.txt'


def marca(alvo):
    return FEITAS.exists() and f'{alvo.name} {alvo.stat().st_size}\n' in FEITAS.read_text(encoding='utf-8')


def videos():
    n = 0
    for f in sorted(VID.glob('cena-*.mp4')):
        alvo = CEN / f.name
        if so not in f.name:
            continue
        info = lambda v: subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'csv=p=0', str(v)], capture_output=True, text=True).stdout.strip().split(',')
        if alvo.exists() and int(info(alvo)[0]) >= L:
            continue
        w, h, fps = info(f)[:3]
        w, h, t, k = int(w), int(h), time.time(), 0
        tmp = alvo.with_name('_' + alvo.name)
        ent = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
        sai = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{w * 2}x{h * 2}', '-r', fps, '-i', '-', '-an', '-vf', f'scale={L}:{A}:flags=lanczos',
                                '-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-threads', '4', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(tmp)], stdin=subprocess.PIPE)
        while len(q := ent.stdout.read(w * h * 3)) == w * h * 3:
            sai.stdin.write(ia.process_pil(Image.frombytes('RGB', (w, h), q)).tobytes())
            k += 1
        sai.stdin.close()
        if sai.wait() == 0 and k:
            os.replace(tmp, alvo)
            n += 1
        print(f.stem, k, 'quadros', round(time.time() - t), 's', alvo.stat().st_size // 1024, 'KB', flush=True)
    print('PRONTO', n, 'vídeos', flush=True)


(videos if modo == 'videos' else fotos)()
