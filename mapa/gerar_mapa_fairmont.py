"""Gera o objeto DATA do Mapa de Competências · Fairmont Sprint Pilot a partir do fairmont.html (RAW_SIMULATIONS).
Uso: python3 gerar_mapa_fairmont.py fairmont.html sims.json SAIDA.json [--ate AAAA-MM-DD] [--sem NOME]
sims.json: saída de extract.py (debriefing dividido e perfil de competências calculados pelo próprio dashboard)."""
import json, re, sys, ast, collections
from datetime import datetime, date, timedelta
sys.path.insert(0, __import__('os').path.dirname(__file__))
from common import KEYS, RE, norm, tags

args = [a for a in sys.argv[1:] if not a.startswith('--')]
ATE = date.fromisoformat(sys.argv[sys.argv.index('--ate') + 1]) if '--ate' in sys.argv else None
SEM = sys.argv[sys.argv.index('--sem') + 1] if '--sem' in sys.argv else None
if ATE: args = [a for a in args if a != str(ATE)]
if SEM: args = [a for a in args if a != SEM]
HTML, SIMS, OUT = args[:3]

html = open(HTML, encoding='utf-8').read()
i = html.index('RAW_SIMULATIONS = ') + len('RAW_SIMULATIONS = ')
RAW = json.JSONDecoder().raw_decode(html[i:])[0]
ex = re.search(r"excludedNames = (\[[^\]]*\])", html).group(1)
EXCL = [norm(x) for x in json.loads(ex.replace("'", '"'))]
SPRINT_USERS = re.findall(r"'([^']+)'", html[html.index('SPRINT_USERS = ['):html.index('];', html.index('SPRINT_USERS = ['))])
CASES = [r'escolha do prato', r'problema noturno', r'check-?out', r'insatisf']
FIX = {'mariath caio': 'Caio Mariath'}
def quem(n):
    t = set(norm(n).split())
    for u in SPRINT_USERS:
        if set(norm(u).split()) <= t: return u
def pdate(s): return datetime.strptime(s, '%d/%m/%Y').date()
def fmt(d): return d.strftime('%d/%m/%Y')
def secs(d):
    m = re.match(r'(?:(\d+)m)?\s*(?:(\d+)s)?', d or ''); return int(m.group(1) or 0) * 60 + int(m.group(2) or 0)
AREA = lambda sc: 'Recepção' if re.search(r'RECEPCIONISTA|RECEPÇÃO', sc.upper()) else 'Royal Service'
CEN = lambda sc: re.sub(r'^\[[^\]]*\]\s*', '', sc).strip()

# ── runs: todas as simulações iniciadas pelos colaboradores do sprint nos use cases do sprint ──
runs = collections.defaultdict(list)
for r in RAW:
    nm = norm(r['name'])
    if any(x in nm for x in EXCL): continue
    u = quem(r['name']); sc = r.get('scenario') or ''
    if not u or not any(re.search(c, sc, re.I) for c in CASES): continue
    if SEM and u == SEM: continue
    q = pdate(r['date'])
    if ATE and q > ATE: continue
    try: msgs = ast.literal_eval(r['messages']) if isinstance(r.get('messages'), str) else (r.get('messages') or [])
    except Exception: msgs = []
    hum = sum(1 for m in msgs if m.get('role') == 'HUMAN')
    aval = r.get('score') is not None and bool((r.get('feedback') or '').strip())
    runs[u].append({'q': q, 'humanas': hum, 'aval': aval, 'seg': secs(r.get('dur')), 'cen': CEN(sc), 'area': AREA(sc)})

# ── sessões avaliadas (do dashboard: VALID_SIMS no modo Sprint, com nota e debriefing) ──
sessoes = []
for s in json.load(open(SIMS, encoding='utf-8'))['valid']:
    if not s['sprint'] or s['score'] is None or not s['fb']: continue
    u = quem(s['name']); q = pdate(s['date'])
    if (ATE and q > ATE) or (SEM and u == SEM): continue
    sessoes.append({'nome': u, 'q': q, 'score': s['score'], 'cen': CEN(s['scenario']), 'area': AREA(s['scenario']),
                    'S': tags(s['st']), 'G': tags(s['im']), 'mtxt': '\n'.join(s['im'][:4]), 'prof': s['prof']})
sessoes.sort(key=lambda s: s['q'])  # sort estável: mantém a ordem do dashboard no mesmo dia

ACAO = {
    'escuta': 'Antes de responder, reformular em uma frase o pedido do hóspede e confirmar se entendeu.',
    'empatia': 'Abrir toda interação com saudação pelo nome + frase de acolhimento antes de qualquer informação.',
    'emocoes': 'Manter tom calmo e ritmo pausado nos momentos de tensão; respirar antes de responder.',
    'assertividade': 'Fechar cada resposta com uma proposta concreta (o quê, quando, quem) em vez de opções vagas.',
    'padroes': 'Revisar o vocabulário de luxo da casa e trocar expressões informais por equivalentes do padrão Fairmont.',
    'objeccoes': 'Acolher a reclamação sem justificar, pedir desculpas e propor a solução com prazo.',
    'personalizacao': 'Registrar e reutilizar 1 preferência do hóspede em cada simulação (nome, ocasião, gosto).',
    'conhecimento_rede': 'Conhecer os serviços e espaços do hotel para indicar a opção certa sem consultar terceiros.',
    'criatividade': 'Propor um detalhe surpresa adequado ao contexto do hóspede (ir além do script).',
    'aconselhamento': 'Treinar recomendações hierarquizadas: 1 sugestão principal justificada + 1 alternativa.',
    'produtos': 'Revisar cardápio, carta de vinhos e categorias de quarto; treinar descrição de 3 itens-chave.',
    'relacionamento': 'Fechar cada interação com um gancho de relacionamento (próximo contato, oferta de ajuda futura).',
    'crise': 'Nos imprevistos, assumir o problema, dar autonomia à solução e informar o próximo passo com horário.',
}
def media(xs): return round(sum(xs) / len(xs), 1) if xs else None
def validas(ls): return [s['score'] for s in ls if s['score'] and s['score'] > 0]
def dom(lista, minimo):
    out = {}
    for k in KEYS:
        S = sum(1 for s in lista if k in s['S']); G = sum(1 for s in lista if k in s['G'])
        out[k] = {'s': S, 'g': G, 'v': round(S / (S + G) * 100) if S + G >= minimo else None}
    return out
def exemplo(k, lista):
    for s in reversed(lista):
        if k not in s['G']: continue
        for ln in s['mtxt'].split('\n'):
            l = ln.strip(' -•*\t')
            if len(l) > 12 and RE[k].search(norm(l)):
                l = re.sub(r'\*\*', '', l).strip()
                return l if len(l) <= 200 else l[:199].rstrip() + '…'
def perfil(lista, minimo, pessoas_de=None, notas_metades=True):
    n = len(lista); ini, rec = lista[: n // 2], lista[n // 2:]
    if n < 2: ini, rec = [], lista
    si = media(validas(ini)) if notas_metades and ini else None; sr = media(validas(rec)) if notas_metades and ini else None
    D, Di, Dr = dom(lista, minimo), dom(ini, minimo), dom(rec, minimo)
    evo = {k: {'ini': Di[k]['v'] if ini else None, 'rec': Dr[k]['v'] if ini else None,
               'delta': (Dr[k]['v'] - Di[k]['v']) if ini and Di[k]['v'] is not None and Dr[k]['v'] is not None else None} for k in KEYS}
    prios = []
    if n >= 1:
        cand = []
        for i, k in enumerate(KEYS):
            g = sum(1 for s in rec if k in s['G'])
            if g: cand.append((-(g / len(rec)), D[k]['v'] if D[k]['v'] is not None else 999, i, k, g))
        for _, _, _, k, g in sorted(cand)[:3]:
            cs = collections.Counter(s['cen'] for s in rec if k in s['G'])
            p = {'k': k, 'taxa': round(g / len(rec) * 100), 'g': g, 'dom': D[k]['v'], 'tend': evo[k]['delta'],
                 'cenario': cs.most_common(1)[0][0] if cs else None, 'acao': ACAO[k], 'exemplos': [x for x in [exemplo(k, rec)] if x]}
            if pessoas_de: p['pessoas'] = pessoas_de(k)
            prios.append(p)
    evoluiu = [{'k': k, 'ini': evo[k]['ini'], 'rec': evo[k]['rec'], 'delta': evo[k]['delta'], 'tipo': 'dominio'}
               for k in KEYS if evo[k]['delta'] is not None and evo[k]['delta'] >= 10]
    evoluiu.sort(key=lambda x: -x['delta'])
    if ini:
        res = []
        for k in KEYS:
            v = sum(1 for s in ini if k in s['G'])
            if v and not any(k in s['G'] for s in rec) and not any(x['k'] == k for x in evoluiu):
                res.append({'k': k, 'tipo': 'resolvido', 'vezes': v})
        evoluiu += sorted(res, key=lambda x: -x['vezes'])
    fortes = [k for k in sorted(KEYS, key=lambda k: -(D[k]['v'] or -1)) if D[k]['v'] is not None and D[k]['v'] >= 60][:3]
    return {'n': n, 'score': media(validas(lista)), 'scoreIni': si, 'scoreRec': sr,
            'deltaScore': round(sr - si, 1) if si is not None and sr is not None else None,
            'deltaPct': round((sr - si) / si * 100, 1) if si and sr is not None else None,
            'dom': D, 'evo': evo, 'prios': prios, 'evoluiu': evoluiu, 'fortes': fortes}

todos = sorted([r for rs in runs.values() for r in rs], key=lambda r: r['q'])
INICIO, FIM = todos[0]['q'], todos[-1]['q']
SEMANAS_PROG = max(1, ((FIM - INICIO).days + 1) / 7)
SPRINT_INI = date(2026, 10, 1)
nsem = max(6, (FIM - SPRINT_INI).days // 7 + 1)
SEMS = [(SPRINT_INI + timedelta(days=7 * w), SPRINT_INI + timedelta(days=7 * w + 6)) for w in range(nsem)]
IDX = ['Escuta', 'Personalizacao', 'Empatia', 'Crises', 'Padroes']
def indice(ls):
    v = [s for s in ls if s['score'] and s['score'] > 0]
    if not v: return None
    o = {k: round(sum(s['prof'][k] for s in v) / len(v), 1) for k in IDX}
    o['Performance'] = media([s['score'] for s in v]); o['sessoes'] = len(v); return o
def etapas(ix): return {'acolh': ix['Empatia'], 'esc': ix['Escuta'], 'rec': ix['Personalizacao'], 'enc': ix['Personalizacao'], 'recl': ix['Crises']} if ix else None

nomes = sorted({s['nome'] for s in sessoes}, key=lambda n: (-sum(1 for s in sessoes if s['nome'] == n), norm(n)))
pessoas = []
for nome in nomes:
    ls = [s for s in sessoes if s['nome'] == nome]
    p = perfil(ls, 2)
    rs = sorted(runs[nome], key=lambda r: r['q'])
    area = collections.Counter(s['area'] for s in ls).most_common(1)[0][0]
    serie = []
    v = [s for s in ls if s['score'] and s['score'] > 0]
    for w, (a, b) in enumerate(SEMS, 1):
        if a > FIM: break
        ix = indice([s for s in ls if s['q'] <= b])
        if ix: serie.append({**ix, 'sem': w, 'ate': b.strftime('%d/%m')})
    atual = indice(ls)
    p.update({'nome': nome, 'area': area, 'segmento': 'Colaborador', 'ultima': fmt(ls[-1]['q']), 'serie': [s['score'] for s in v],
              'equipe': area, 'cidade': None, 'email': None,
              'runs': len(rs), 'runsComFala': sum(1 for r in rs if r['humanas'] > 0),
              'primeiroRun': fmt(rs[0]['q']), 'ultimoRun': fmt(rs[-1]['q']), 'diasAtivos': len({r['q'] for r in rs}),
              'runsSemana': round(len(rs) / SEMANAS_PROG, 1), 'semanasAtivas': len({(r['q'] - INICIO).days // 7 for r in rs}),
              'runs30': sum(1 for r in rs if (FIM - r['q']).days < 30),
              'cenarios': dict(collections.Counter(s['cen'] for s in ls)),
              'indice': {'atual': atual, 'antes': indice([s for s in ls if s['q'] < SPRINT_INI]), 'serie': serie},
              'indiceEtapas': etapas(atual)})
    pessoas.append(p)
def etapas_grupo(ps):
    com = [p for p in ps if p['indiceEtapas']]; tot = sum(p['indice']['atual']['sessoes'] for p in com)
    return {f: round(sum(p['indiceEtapas'][f] * p['indice']['atual']['sessoes'] for p in com) / tot, 1) for f in ['acolh', 'esc', 'rec', 'enc', 'recl']} if com else None
def recentes_com_gap(k, filtro=lambda s: True):
    out = []
    for p in pessoas:
        ls = [s for s in sessoes if s['nome'] == p['nome'] and filtro(s)]
        if ls and any(k in s['G'] for s in ls[len(ls) // 2:]): out.append(p['nome'])
    return out
geral = perfil(sessoes, 3, pessoas_de=recentes_com_gap, notas_metades=False); geral['indiceEtapas'] = etapas_grupo(pessoas)
areas = []
for area in [a for a, _ in collections.Counter(s['area'] for s in sessoes).most_common()]:
    ls = [s for s in sessoes if s['area'] == area]
    a = perfil(ls, 3, pessoas_de=lambda k, area=area: recentes_com_gap(k, lambda s: s['area'] == area), notas_metades=False)
    a.update({'nome': area, 'pessoas': len({s['nome'] for s in ls}), 'indiceEtapas': etapas_grupo([p for p in pessoas if p['area'] == area])})
    areas.append(a)
meses = []; y, m = INICIO.year, INICIO.month
while (y, m) <= (FIM.year, FIM.month):
    ls = [s for s in sessoes if (s['q'].year, s['q'].month) == (y, m)]
    rr = [r for r in todos if (r['q'].year, r['q'].month) == (y, m)]
    meses.append({'m': f'{y}-{m:02d}', 'score': media(validas(ls)), 'n': len(ls), 'runs': len(rr), 'lideranca': 0,
                  'motivo': None if ls else 'sem simulações', 'colaboradores': len({s['nome'] for s in ls})})
    y, m = (y + 1, 1) if m == 12 else (y, m + 1)
def grupo(f):
    xs = [r for r in todos if f(r)]
    return {'n': len(xs), 'min': round(sum(r['seg'] for r in xs) / len(xs) / 60, 1) if xs else 0}
pratica = {'horas': round(sum(r['seg'] for r in todos) / 3600, 1), 'contagem': {'iniciadas': len(todos),
    'avaliadas': grupo(lambda r: r['aval']), 'conversaSemAval': grupo(lambda r: not r['aval'] and r['humanas'] >= 3),
    'curtas': grupo(lambda r: not r['aval'] and 1 <= r['humanas'] < 3), 'semFala': grupo(lambda r: not r['aval'] and r['humanas'] == 0)}}
EQ = lambda u: 'Recepção' if SPRINT_USERS.index(u) >= 5 else 'Royal Service'
usuarios = [{'nome': u, 'area': EQ(u), 'runs': len(runs[u]), 'avaliadas': sum(1 for s in sessoes if s['nome'] == u)} for u in SPRINT_USERS]
usuarios.sort(key=lambda x: (x['area'] != 'Royal Service', x['runs'] == 0, x['nome']))
casos = []
for area, nm in [('Royal Service', 'Escolha do prato no servico de quarto'), ('Royal Service', 'Resolver um problema noturno'),
                 ('Recepção', 'Transformar o check-out em momento marcante'), ('Recepção', 'Lidar com cliente insatisfeito')]:
    rr = [r for r in todos if r['cen'] == nm]
    rot = {'Escolha do prato no servico de quarto': 'Escolha do prato no serviço de quarto', 'Resolver um problema noturno': 'Cliente irritado com problema noturno'}.get(nm, nm)
    casos.append({'area': area, 'nome': rot, 'runs': len(rr), 'avaliadas': sum(1 for s in sessoes if s['cen'] == nm),
                  'pessoas': len({u for u, rs in runs.items() for r in rs if r['cen'] == nm})})
semanasDet = []
for w, (a, b) in enumerate(SEMS, 1):
    rr = [(u, r) for u, rs in runs.items() for r in rs if a <= r['q'] <= b]
    semanasDet.append({'n': w, 'de': a.strftime('%d/%m'), 'ate': b.strftime('%d/%m'), 'runs': len(rr),
                       'avaliadas': sum(1 for s in sessoes if a <= s['q'] <= b), 'pessoas': sorted({u for u, _ in rr})})
sprint = {'antesInicio': sum(1 for r in todos if r['q'] < SPRINT_INI), 'semanasDet': semanasDet, 'inicio': fmt(SPRINT_INI),
          'fim': fmt(SEMS[-1][1]), 'semanas': len(SEMS), 'lider': 'Lucas', 'usuarios': usuarios, 'casos': casos,
          'semNota': sum(1 for s in sessoes if s['q'] >= SPRINT_INI and not s['score']), 'spotCoaching': '21/10/2026'}
planilha = [{'nome': u['nome'], 'nomeMapa': u['nome'], 'cidade': None, 'equipe': u['area'], 'email': None, 'runs': u['runs']} for u in sorted(usuarios, key=lambda x: x['nome'])]
skills = json.load(open(sys.argv[sys.argv.index('--skills') + 1])) if '--skills' in sys.argv else None
out = {'gerado': (datetime.now(__import__('datetime').timezone.utc).replace(tzinfo=None) - timedelta(hours=3)).strftime('%d/%m/%Y %H:%M'),
       'empresas': [{'id': 'fairmont', 'nome': 'Fairmont', 'skills': skills, 'sessoes': len(sessoes), 'pessoasTotal': len(pessoas),
                     'periodo': [fmt(sessoes[0]['q']), fmt(sessoes[-1]['q'])], 'geral': geral, 'areas': areas, 'pessoas': pessoas,
                     'meses': meses, 'pratica': pratica, 'runsTotal': len(todos), 'semanasPrograma': round(SEMANAS_PROG, 1),
                     'inicioRuns': fmt(INICIO), 'ultimoRun': fmt(FIM), 'periodoDump': [fmt(INICIO), fmt(FIM)], 'semAvaliacao': [],
                     'planilha': planilha, 'sprint': sprint}]}
json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False)
print('sessões', len(sessoes), 'pessoas', len(pessoas), 'runs', len(todos), 'período', out['empresas'][0]['periodo'], 'semanas', len(SEMS))
