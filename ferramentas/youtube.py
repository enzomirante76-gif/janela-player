"""Gera youtube.json: os vídeos mais novos de canais oficiais do YouTube.

Usa o feed público de cada canal e o oEmbed do YouTube para ficar só com vídeos que o dono deixa tocar
em outros sites. Shorts ficam de fora. Só biblioteca padrão. Uso: python ferramentas/youtube.py
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from xml.etree import ElementTree as ET

CANAIS = {
    'Infantil': {'UCBAb_DK4GYZqZR9MFA7y2Xg': 'Galinha Pintadinha', 'UC0cGVh96osM7yqMu0ENSKKQ': 'Mundo Bita',
        'UCV4XcEqBswMCryorV_gNENw': 'Turma da Mônica', 'UC-adUJnjdrRnRlOJGoDtTqw': 'O Show da Luna!',
        'UCGs6qb1ohFhDzeHbYeJlsAA': 'Palavra Cantada', 'UCZcsG6kUpOLQZZpTMSAernw': 'Bob Zoom',
        'UCe-BBpsnL89BMr6WbvBQ9dw': 'Patati Patatá', 'UCSTRjDcHo-SmlUxftZbguIg': 'TV Rá Tim Bum'},
    'Futebol e esporte': {'UCgCKagVhzGnZcuP9bSMgMCg': 'ge tv',
        'UCFjrDmEnxrG5TRGVO0TPHLA': 'Desimpedidos', 'UCs-6sCz2LJm1PrWQN4ErsPw': 'TNT Sports Brasil',
        'UCw5-xj3AKqEizC7MvHaIPqA': 'ESPN Brasil', 'UCaf4uhI8ItLyM_6kZ5I5Zdw': 'Paulistão',
        'UCADFFCsD8JQBa9RQmyisjpA': 'Time Brasil TV', 'UCf9WJPpsh5BHDY-OeISgIqA': 'N Sports'},
    'Música': {'UCFV9qv5deOsJ_AF7k_t4h3A': 'Tiny Desk Brasil', 'UCffDXn7ycAzwL2LDlbyWOTw': 'KondZilla',
        'UCNUQK9mQoqi4yNXw2_Rj6SA': 'GR6 Explode', 'UCEATCATai_oafDuqKssZITw': 'Som Livre',
        'UC4FK6Ki675LB-rkbD8O7ayg': 'Ivete Sangalo', 'UCiRYHu6rOl1klmJQwKmdgzA': 'BaianaSystem',
        'UCi7ikzbPDK_IOvZn7rOPUVg': 'Showlivre', 'UCVN82Qid2Al8bPBr9I0FxVQ': 'MTV Brasil'},
    'Humor': {'UCEWHPFNilsT0IfQfutVzsag': 'Porta dos Fundos', 'UC033rpv7OKk-QYfrvwl5s8Q': 'TV Quase',
        'UCgOObQ-WkK2EA4CwXWspHGQ': 'Comedy Central Brasil', 'UC-PjJT0RVURj_L6D8D3WIww': 'Castro Brothers'},
    'Curiosidades e ciência': {'UCKHhA5hN2UohhFDfNXB_cvQ': 'Manual do Mundo', 'UCn9Erjy00mpnWeLnRqhsA1g': 'Ciência Todo Dia',
        'UClu474HMt895mVxZdlIHXEA': 'Nerdologia', 'UCH2VZQBLFTOp6I_qgnBJCuQ': 'Canal Nostalgia',
        'UC_Fk7hHbl7vv_7K8tYqJd5A': 'SpaceToday', 'UCCYb8bp7v9maNk5n3nfw-Lg': 'Em Poucas Palavras',
        'UCrSM1UV_KLAdTzgxyxl3POw': 'Olá, Ciência!', 'UCYhTgGdeaBbbZ-h_LVJ_6bw': 'Pesquisa FAPESP',
        'UCFupUY6CNLg5Z7U7u4oEb5w': 'National Geographic Brasil', 'UCQwHYU3ZbSLG6LOVwtvuozg': 'Planeta Aves'},
    'Notícias': {'UCvdwhh_fDyWccR42-rReZLw': 'CNN Brasil', 'UCthbIFAxbXTTQEC7EcQvP1Q': 'BBC News Brasil',
        'UCkJ8uPxz6UvoI6ihgQJZnww': 'DW Brasil', 'UCVFbXI6Gu8U2f9Gjtxw4A-Q': 'UOL',
        'UCP391YRAjSOdM_bwievgaZA': 'Jovem Pan News', 'UCoa-D_VfMkFrCYodrOC9-mA': 'Band Jornalismo',
        'UC376n347Ob5Lwzq2WGzF1AA': 'SBT News', 'UCuiLR4p6wQ3xLEm15pEn1Xw': 'Record News',
        'UCjOJvvYe6tyEHY21OD33h8A': 'TV Cultura', 'UCSv9d0kQegylHWpP83jWSQg': 'TV Brasil'},
}
DESTINO = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'youtube.json')
NS = {'a': 'http://www.w3.org/2005/Atom', 'y': 'http://www.youtube.com/xml/schemas/2015'}


def baixar(url, vezes):
    for i in range(vezes):
        try:
            p = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (JanelaPlayer)'})
            with urllib.request.urlopen(p, timeout=25) as r:
                return r.read(3_000_000)
        except urllib.error.HTTPError as e:
            if e.code in (400, 401, 403):
                return None  # o dono não permite incorporar
        except OSError:
            pass
        time.sleep(1.5 + i)
    raise OSError('sem resposta')


def videos(canal):
    raiz = ET.fromstring(baixar('https://www.youtube.com/feeds/videos.xml?channel_id=' + canal, 7))
    saida = []
    for e in raiz.findall('a:entry', NS):
        link = e.find('a:link', NS).get('href')
        vid = e.findtext('y:videoId', '', NS)
        if '/shorts/' in link or not re.fullmatch(r'[\w-]{11}', vid):
            continue
        ver = 'https://www.youtube.com/oembed?format=json&url=' + urllib.parse.quote('https://www.youtube.com/watch?v=' + vid, safe='')
        try:
            if baixar(ver, 3) is None:
                continue
        except OSError:
            continue
        data = datetime.fromisoformat(e.findtext('a:published', '', NS)).timestamp()
        saida.append([vid, e.findtext('a:title', '', NS).strip()[:140], int(data // 60)])
    return saida


def main():
    try:
        with open(DESTINO, encoding='utf-8') as f:
            antes = {c['id']: c for c in json.load(f)['canais']}
    except (OSError, ValueError, KeyError):
        antes = {}
    todos = [(tema, cid, nome) for tema, cs in CANAIS.items() for cid, nome in cs.items()]

    def um(t):
        tema, cid, nome = t
        try:
            vs = videos(cid)
        except Exception as erro:
            print(nome, 'falhou:', erro, file=sys.stderr)
            vs = []
        # O feed traz só 15 itens, muitos deles Shorts: guarda também os vídeos já vistos, por até 60 dias.
        novos, limite = {v[0] for v in vs}, time.time() // 60 - 60 * 1440
        velhos = [v for v in antes.get(cid, {}).get('videos', []) if v[0] not in novos]
        vs = sorted(vs + [v for v in velhos if v[2] > limite], key=lambda v: -v[2])[:30] or velhos
        return {'id': cid, 'nome': nome, 'grupo': tema, 'videos': vs} if vs else None

    with ThreadPoolExecutor(4) as ex:
        canais = [c for c in ex.map(um, todos) if c]
    if len(canais) < 8:
        sys.exit('Poucos canais responderam: mantendo o arquivo anterior.')
    with open(DESTINO, 'w', encoding='utf-8') as f:
        json.dump({'atualizado': int(time.time() // 60), 'canais': canais}, f, ensure_ascii=False, separators=(',', ':'))
    print(len(canais), 'de', len(todos), 'canais,', sum(len(c['videos']) for c in canais), 'vídeos')


main()
