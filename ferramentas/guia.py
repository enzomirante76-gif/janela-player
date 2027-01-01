"""Gera guia.json: a programação das próximas 48 horas dos canais do player.

Fontes: EPG-Scrapper-BR (github.com/marcoshimselfxd/EPG-Scrapper-BR) e a grade oficial da DW.
Usa só a biblioteca padrão do Python. Uso: python ferramentas/guia.py
"""
import json, os, sys, tempfile, time, urllib.request
from datetime import datetime
from xml.etree.ElementTree import iterparse

EPG = 'https://raw.githubusercontent.com/marcoshimselfxd/EPG-Scrapper-BR/main/epg.xml'
DW = {'DW Español': 'https://www.dw.com/graph-api/es/livestream/spanish',
      'DW English': 'https://www.dw.com/graph-api/en/livestream/english'}
# nome no player -> nome no guia
NOMES = {n: n for n in ('TV Brasil', 'Canal Gov', 'TV Câmara', 'Rede Minas', 'SBT News', 'Canal Rural',
    'TV A Crítica', 'TV Aldeia', 'TV Arapuan', 'Amazon Sat', 'Fonte TV', 'Rede Gospel', 'TV Universal', 'TV Evangelizar',
    'RIT TV', 'Rede NGT', 'Rede Brasil', 'RTP Internacional')}
NOMES |= {'Record News': 'Record News HD', 'Times Brasil': 'Times Brasil | Licenciado Exclusivo CNBC', 'Canal FDR': 'Canal FDR HD',
    'RBATV': 'RBA TV HD', 'Rede Meio Norte': 'Meio Norte', 'Boas Novas': 'Rede Boas Novas',
    'Rede Século 21': 'Rede Século 21 HD', 'Novo Tempo': 'TV Novo Tempo'}
LIMITE = 80_000_000


def baixar(url):
    pedido = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (JanelaPlayer guia)'})
    with urllib.request.urlopen(pedido, timeout=90) as r:
        dados = r.read(LIMITE + 1)
    if len(dados) > LIMITE:
        raise ValueError('arquivo grande demais')
    return dados


def minutos(t):  # "20270101002000 -0300" -> minutos desde 1970
    return int(datetime.strptime(t, '%Y%m%d%H%M%S %z').timestamp() // 60)


def main():
    agora = int(time.time() // 60)
    ini, fim = agora - 180, agora + 48 * 60
    guia = {}
    por_id = {v: k for k, v in NOMES.items()}
    try:
        with tempfile.TemporaryFile() as f:
            f.write(baixar(EPG)); f.seek(0)
            for _, e in iterparse(f):
                if e.tag != 'programme':
                    continue
                nome = por_id.get(e.get('channel'))
                if nome:
                    try:
                        a, b = minutos(e.get('start')), minutos(e.get('stop'))
                    except (TypeError, ValueError):
                        a = b = 0
                    titulo = (e.findtext('title') or '').strip()[:120]
                    if titulo and b > a and b > ini and a < fim:
                        guia.setdefault(nome, []).append([a, b, titulo])
                e.clear()
    except Exception as erro:
        print('EPG-Scrapper-BR falhou:', erro, file=sys.stderr)
    for nome, url in DW.items():
        try:
            canal = json.loads(baixar(url))['data']['livestreamChannels'][0]
            for s in canal['nextTimeSlots']:
                a, b = (int(datetime.fromisoformat(s[k].replace('Z', '+00:00')).timestamp() // 60) for k in ('startDate', 'endDate'))
                titulo = ((s.get('program') or {}).get('name') or '').strip()[:120]
                if titulo and b > ini and a < fim:
                    guia.setdefault(nome, []).append([a, b, titulo])
        except Exception as erro:
            print(nome, 'falhou:', erro, file=sys.stderr)
    # Ordena e corta sobreposições: cada programa termina quando o próximo começa.
    for nome, ps in guia.items():
        ps.sort(); limpo = []
        for p in ps:
            if limpo and p[0] <= limpo[-1][0]:
                continue
            if limpo and limpo[-1][1] > p[0]:
                limpo[-1][1] = p[0]
            limpo.append(p)
        guia[nome] = limpo
    if len(guia) < 5:
        sys.exit('Guia quase vazio: mantendo o anterior.')
    destino = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'guia.json')
    with open(destino, 'w', encoding='utf-8') as f:
        json.dump({'atualizado': agora, 'canais': guia}, f, ensure_ascii=False, separators=(',', ':'))
    print(len(guia), 'canais,', sum(map(len, guia.values())), 'programas')


main()
