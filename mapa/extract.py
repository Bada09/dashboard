import json,sys
from playwright.sync_api import sync_playwright
src=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page()
    pg.add_init_script("sessionStorage.setItem('fhLoggedIn','1');sessionStorage.setItem('fairmont_authenticated','true')")
    pg.route("**/*", lambda r: r.continue_() if r.request.url.startswith('file:') else r.abort())
    pg.goto('file://'+src); pg.wait_for_timeout(4000)
    out=pg.evaluate("""() => FULL_SIMS.map(s => { const p = splitFeedbackSections(s.feedback||''); const prof = getSimSkillProfile(s);
      return {name:s.name, date:s.date, dur:s.dur, score:s.score, scenario:s.scenario, finished:s.finished, interactions:s.interactions,
        fb:(s.feedback||'').length, sprint:isSprintSim(s), area:getArea(s.scenario), S:tagSkills(p.strengths), G:tagSkills(p.improvements),
        st:p.strengths, im:p.improvements, prof:prof.skills, src:prof.source, nmsg:(s.messages||[]).filter(m=>m.role==='HUMAN').length} })""")
    raw=pg.evaluate("() => RAW_SIMULATIONS.map(s=>({name:s.name,date:s.date,dur:s.dur,interactions:s.interactions,scenario:s.scenario,score:s.score,fb:(s.feedback||'').length}))")
    json.dump({'valid':out,'raw':raw},open('sims.json','w'),ensure_ascii=False)
    print(len(out),len(raw))
    b.close()
