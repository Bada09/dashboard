import json,re,unicodedata
KW={'escuta':['escuta','escutar','ouvi','ouvir','ecoute','ecouter','entendimento','compreender','compreensao','atento','atenta'],
'empatia':['empatia','empatico','empatica','acolh','empathie','empathique','chaleur','chaleureux','compreensivo'],
'emocoes':['calma','calmo','calme','controle emocional','sangue frio','serenidade','sereno','tranquil','paciencia','paciente'],
'assertividade':['assertiv','clareza','claro','clara','clair','direct','objetiv','vago','vague','hesita'],
'padroes':['luxo','luxe','padrao','padroes','standard','excelencia','excellence','sur-mesure','requinte','prestige','premium','vip'],
'objeccoes':['reclama','objection','insatisf','queixa','plainte','contrarie','reclamacao'],
'personalizacao':['personaliz','personnalis','nome do cliente','nome do hospede','prenom','sur mesure','ocasiao especial'],
'conhecimento_rede':['rede','reseau','instalac','infrastructure','estabelecimento','etablissement'],
'criatividade':['criativ','creativ','original','surpreend','surprenant','inventivo'],
'aconselhamento':['aconselh','conseil','recomend','sugest','orient','hierarquiz'],
'produtos':['produto','cardapio','menu','prato','plat','vinho','vin','quarto','chambre','suite'],
'relacionamento':['relacionamento','relation','confianca','confiance','proximidade','vinculo','lien'],
'crise':['crise','conflito','conflit','tenso','tendu','urgencia','urgence','alcoolizado','ivre']}
KEYS=list(KW)
def norm(s):
    s=unicodedata.normalize('NFD',str(s or '').lower()); return ''.join(c for c in s if unicodedata.category(c)!='Mn')
RE={k:re.compile(r'(?<![a-z0-9])(?:'+'|'.join(re.escape(norm(w)) for w in v)+')') for k,v in KW.items()}
def tags(lines,n=4):
    t=norm('\n'.join(lines[:n])); return {k for k in KEYS if RE[k].search(t)}
