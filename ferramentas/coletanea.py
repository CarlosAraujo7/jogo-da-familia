"""Ajudante da Coletânea para usar pelo computador (com o Claude).

  python -I ferramentas/coletanea.py listar
  python -I ferramentas/coletanea.py lote <arquivo.json>      # adiciona histórias e pessoas
  python -I ferramentas/coletanea.py apagar <colecao> <id>...  # manda para a lixeira
  python -I ferramentas/coletanea.py transcrever <áudio>       # transcreve pelo Gemini do servidor
  python -I ferramentas/coletanea.py acervo [pasta]            # baixa fotos, pessoas e histórias (padrão: acervo/)

A pasta acervo/ fica fora do Git (dados da família não vão para o repositório público).

O código da família vem da variável de ambiente COLET_CODIGO (nunca o grave em arquivo).
Formato do lote: {"historias": ["texto (1ª linha = título)", ...],
                  "pessoas": [{"nome": "...", "texto": "..."}, ...],
                  "acrescentar": [{"nome": "pessoa que já existe", "texto": "juntado ao fim"}], "autor": "Carlos"}
"""
import base64, json, os, subprocess, sys, tempfile, urllib.request, uuid

DIR = os.path.dirname(os.path.abspath(__file__))


def url():
    cfg = open(os.path.join(DIR, '..', 'coletanea', 'config.js'), encoding='utf-8').read()
    i = cfg.index("API_URL: '") + len("API_URL: '")
    return cfg[i:cfg.index("'", i)]


def chamar(p):
    p = dict(p, codigo=os.environ.get('COLET_CODIGO', ''))
    req = urllib.request.Request(url(), data=json.dumps(p).encode('utf-8'), headers={'Content-Type': 'text/plain'})
    with urllib.request.urlopen(req, timeout=300) as r:
        j = json.loads(r.read().decode('utf-8'))
    if not j.get('ok'):
        sys.exit('ERRO do servidor: %s %s' % (j.get('error'), j.get('message')))
    return j


def salvar(col, item, legivel, autor):
    item = dict(item, id=str(uuid.uuid4()), apagado=False)
    legivel = dict(legivel, **{'Criado por': autor})
    return chamar({'acao': 'salvar', 'colecao': col, 'autor': autor, 'base': '', 'item': item, 'legivel': legivel})['item']


def listar():
    for i in chamar({'acao': 'sync', 'desde': ''})['itens']:
        if i['_col'] == 'arquivos':
            continue
        nome = i.get('nome') or (i.get('texto') or '').split('\n')[0]
        print('%-9s %s %s | %s' % (i['_col'], 'LIXEIRA' if i.get('apagado') else 'ativa  ', i['id'], nome[:70]))


def lote(arq):
    d = json.load(open(arq, encoding='utf-8'))
    autor = d.get('autor', 'Carlos')
    for t in d.get('historias', []):
        t = t.strip()
        salvar('historias', {'texto': t}, {'A história': t}, autor)
        print('história:', t.split('\n')[0][:70])
    for p in d.get('pessoas', []):
        salvar('pessoas', {'nome': p['nome'], 'texto': p.get('texto', '').strip()},
               {'Nome': p['nome'], 'Sobre a pessoa': p.get('texto', '').strip()}, autor)
        print('pessoa:', p['nome'])
    if d.get('acrescentar'):
        acrescentar(d['acrescentar'], autor)


def acrescentar(lista, autor):
    """Junta texto ao fim do texto de pessoas que já existem (procura pelo nome exato)."""
    pessoas = [i for i in chamar({'acao': 'sync', 'desde': ''})['itens'] if i['_col'] == 'pessoas' and not i.get('apagado')]
    for a in lista:
        alvo = [p for p in pessoas if p.get('nome', '').strip().lower() == a['nome'].strip().lower()]
        if len(alvo) != 1:
            print('NÃO ACHEI (ou achei mais de uma):', a['nome'])
            continue
        p = dict(alvo[0])
        base = p['atualizado']
        p.pop('_col', None)
        p['texto'] = ((p.get('texto') or '').rstrip() + '\n\n' + a['texto'].strip()).strip()
        chamar({'acao': 'salvar', 'colecao': 'pessoas', 'autor': autor, 'base': base, 'item': p,
                'legivel': {'Nome': p['nome'], 'Sobre a pessoa': p['texto'], 'Criado por': p.get('criadoPor') or autor}})
        print('atualizada:', p['nome'])


def apagar(col, ids):
    for i in ids:
        r = chamar({'acao': 'apagar', 'colecao': col, 'id': i, 'autor': 'Carlos'})
        print('lixeira:', i, (r.get('item') or {}).get('nome') or '')


def transcrever(arq):
    out = os.path.join(tempfile.mkdtemp(), 'a.mp3')  # mono 16 kHz 32 kbps: leve e bom para fala
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', arq, '-ac', '1', '-ar', '16000', '-b:a', '32k', out], check=True)
    j = chamar({'acao': 'transcrever', 'colecao': 'historias', 'autor': 'Carlos', 'mime': 'audio/mp3',
                'dados': base64.b64encode(open(out, 'rb').read()).decode(), 'campos': [{'k': 'texto', 'l': 'A história'}]})
    r = j.get('resultado') or {}
    print(r.get('transcricao') or (r.get('campos') or {}).get('texto') or '')


EXT = {'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif',
       'video/mp4': '.mp4', 'audio/mpeg': '.mp3', 'audio/mp4': '.m4a', 'audio/ogg': '.ogg', 'audio/webm': '.webm'}


def acervo(pasta):
    """Baixa tudo para a pasta. As fotos viram 001.jpg, 002.jpg… e o número de cada uma
    nunca muda (fica guardado em fotos.json); fotos novas ganham os próximos números."""
    os.makedirs(os.path.join(pasta, 'fotos'), exist_ok=True)
    itens = chamar({'acao': 'sync', 'desde': ''})['itens']
    ativos = [i for i in itens if not i.get('apagado')]
    mapa_arq = os.path.join(pasta, 'fotos.json')
    mapa = json.load(open(mapa_arq, encoding='utf-8')) if os.path.exists(mapa_arq) else []
    por_id = {m['id']: m for m in mapa}
    arquivos = sorted([i for i in ativos if i['_col'] == 'arquivos'], key=lambda i: i.get('criado') or '')
    for a in arquivos:
        m = por_id.get(a['id'])
        if not m:
            m = {'num': len(mapa) + 1, 'id': a['id']}
            mapa.append(m)
            por_id[a['id']] = m
        m.update({'nome_original': a.get('nome', ''), 'descricao': a.get('descricao', ''), 'pessoas': a.get('pessoas', []),
                  'historia': a.get('historia', ''), 'mime': a.get('mime', ''), 'enviado_por': a.get('criadoPor', '')})
        m['arquivo'] = '%03d%s' % (m['num'], EXT.get(a.get('mime', ''), os.path.splitext(a.get('nome', ''))[1] or '.bin'))
        destino = os.path.join(pasta, 'fotos', m['arquivo'])
        if os.path.exists(destino) and os.path.getsize(destino) == a.get('tamanho'):
            continue
        partes, n, total = [], 0, 1
        while n < total:
            r = chamar({'acao': 'baixar', 'colecao': 'arquivos', 'id': a['id'], 'parte': n})
            partes.append(base64.b64decode(r['dados']))
            total, n = r['total'], n + 1
        open(destino, 'wb').write(b''.join(partes))
        print('baixou', m['arquivo'], '<-', a.get('nome', ''))
    for m in mapa:
        m['apagada'] = m['id'] not in {a['id'] for a in arquivos}
    json.dump(mapa, open(mapa_arq, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    with open(os.path.join(pasta, 'fotos.txt'), 'w', encoding='utf-8') as f:
        for m in mapa:
            if m['apagada']:
                continue
            extra = ' | '.join(x for x in [m['descricao'], ', '.join(m['pessoas']), m['historia']] if x)
            f.write('%s  %s%s\n' % (m['arquivo'], os.path.splitext(m['nome_original'])[0], ('  | ' + extra) if extra else ''))
    with open(os.path.join(pasta, 'pessoas.txt'), 'w', encoding='utf-8') as f:
        for p in sorted([i for i in ativos if i['_col'] == 'pessoas'], key=lambda i: i.get('nome', '').lower()):
            f.write('## %s\n%s\n\n' % (p.get('nome', ''), (p.get('texto') or '').strip()))
    with open(os.path.join(pasta, 'historias.txt'), 'w', encoding='utf-8') as f:
        for h in sorted([i for i in ativos if i['_col'] == 'historias'], key=lambda i: i.get('criado') or ''):
            f.write('%s\n\n---\n\n' % (h.get('texto') or '').strip())
    print('pronto:', len(arquivos), 'arquivos em', pasta)


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    a = sys.argv[1:]
    {'listar': lambda: listar(), 'lote': lambda: lote(a[1]), 'apagar': lambda: apagar(a[1], a[2:]),
     'transcrever': lambda: transcrever(a[1]),
     'acervo': lambda: acervo(a[1] if len(a) > 1 else os.path.join(DIR, '..', 'acervo'))}[a[0]]()
