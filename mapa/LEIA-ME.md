# Atualizar o Mapa de Competências (Fairmont Sprint Pilot)

Depois que o robô atualizar o `fairmont.html` com um dump novo:

```bash
pip install playwright && playwright install chromium
python3 mapa/extract.py "$PWD/fairmont.html"              # gera sims.json com o debriefing dividido pelo próprio dashboard
python3 mapa/gerar_mapa_fairmont.py fairmont.html sims.json novo.json --skills mapa/skills.json
python3 - <<'P'
import json
p='mapa_competencias_sprint.html'; s=open(p,encoding='utf-8').read()
i=s.index('const DATA = ')+13; _,end=json.JSONDecoder().raw_decode(s[i:])
s=s[:i]+json.dumps(json.load(open('novo.json')),ensure_ascii=False,separators=(',',':'))+s[i+end:]
open(p,'w',encoding='utf-8').write(s)
P
```
Opções: `--ate AAAA-MM-DD` corta os dados numa data.
