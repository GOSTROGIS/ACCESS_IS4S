"""Build level2-data.js, level3-data.js and level4-data.js for Gabriel's Study.
Competency text comes from src/outline_levels.json (src/parse_outline.py run on the
SkilledTradesBC program outline). Question counts come from the SLE breakdowns and the
Red Seal exam breakdown listed in each level's sources."""
import json, re
from pathlib import Path
HERE = Path(__file__).resolve().parent

OUT = json.load(open(HERE / 'outline_levels.json', encoding='utf-8'))
CHECKED = '2026-12-07'
OUTLINE = {'label': 'SkilledTradesBC: Refrigeration and Air Conditioning Mechanic Program Outline (harmonized, last updated March 5, 2026)', 'url': 'https://skilledtradesbc.ca/media/2710/download'}
PROFILE = {'label': 'SkilledTradesBC: Refrigeration and Air Conditioning Mechanic Program Profile (March 5, 2026)', 'url': 'https://skilledtradesbc.ca/media/2709/download'}
TRADE = {'label': 'SkilledTradesBC: Refrigeration and Air Conditioning Mechanic trade page (exam information and resources)', 'url': 'https://skilledtradesbc.ca/refrigeration-air-conditioning-mechanic'}
OPSN = {'label': 'SkilledTradesBC: OPSN 2022 018, Standardized Level Exams for Harmonized Levels 2 and 3 (August 19, 2022)', 'url': 'https://skilledtradesbc.ca/media/177/download'}
CHALLENGE = {'label': 'SkilledTradesBC: Challenge a Level Exam', 'url': 'https://skilledtradesbc.ca/challenge-level-exam'}

LINE_NAMES = {
    'A': 'Perform safety related functions', 'B': 'Use tools and equipment', 'C': 'Perform routine trade activities',
    'D': 'Use communication techniques', 'E': 'Apply electrical concepts', 'F': 'Apply refrigeration and air conditioning theory',
    'G': 'Plan refrigeration and air conditioning installations', 'H': 'Install refrigeration and air conditioning systems',
    'I': 'Apply gas utilization theory', 'J': 'Install gas-fired systems', 'K': 'Commission systems',
    'L': 'Service refrigeration and air conditioning systems', 'M': 'Service gas-fired appliances and equipment'}

# % of time, theory %, practical % from "Training Topics and Suggested Time Allocation" in the outline
TIME = {
    2: {'B': (5, 80, 20), 'C': (12, 90, 10), 'E': (12, 100, 0), 'F': (12, 70, 30), 'G': (12, 90, 10), 'H': (24, 100, 0), 'I': (5, 100, 0), 'J': (6, 80, 20), 'L': (12, 100, 0)},
    3: {'B': (4, 100, 0), 'C': (8, 100, 0), 'E': (19, 80, 20), 'F': (10, 100, 0), 'G': (4, 100, 0), 'H': (6, 100, 0), 'I': (2, 100, 0), 'J': (17, 100, 0), 'K': (10, 100, 0), 'L': (10, 80, 20), 'M': (10, 100, 0)},
    4: {'C': (21, 95, 5), 'D': (2, 100, 0), 'E': (21, 90, 10), 'F': (10, 100, 0), 'J': (21, 80, 20), 'K': (10, 80, 20), 'L': (10, 90, 10), 'M': (5, 80, 20)},
}
# questions per competency, from the SLE breakdowns (December 1, 2022)
SLE = {
    2: dict(B5=4, B8=1, C2=1, C3=2, C4=1, C5=1, C6=3, C8=3, C10=1, E1=3, E2=2, E3=3, E4=3, E5=1, F1=5, F2=4, F3=3, G1=1, G2=11,
            H2=19, H3=5, I1=1, I2=2, I4=2, J3=3, J9=3, L1=4, L2=4, L3=2, L4=2),
    3: dict(B8=4, C3=3, C5=2, C8=3, E1=4, E2=4, E3=5, E4=6, F1=4, F2=2, F4=4, G2=4, H2=3, H3=3, I3=2, J1=4, J2=4, J4=2, J5=3,
            J7=2, J9=2, K1=6, K2=4, L2=3, L3=3, L4=4, M1=2, M2=2, M3=4, M5=2),
}
KEEP_CAPS = re.compile(r'[A-Z]{2}|\d|/|^\(')

def sentence(name):
    words = name.split()
    out = [words[0]]
    for w in words[1:]:
        out.append(w if KEEP_CAPS.search(w) else w.lower())
    return ' '.join(out)

def comp(c, q, prefix=''):
    d = {'id': prefix + c['id'], 'name': sentence(c['name']), 'questions': q, 'objectives': c['objectives'],
         'tasks': c['tasks'], 'content': c['content']}
    if c['practical']:
        d['practical'] = c['practical']
    return d

def outline_lines(lv, counts=None, prefix=''):
    lines = []
    for c in OUT[str(lv)]:
        L = c['id'][0]
        if not lines or lines[-1]['id'] != prefix + L:
            t = TIME[lv][L]
            lines.append({'id': prefix + L, 'name': LINE_NAMES[L], 'timePct': t[0], 'theory': t[1], 'practical': t[2], 'competencies': []})
        lines[-1]['competencies'].append(comp(c, (counts or {}).get(c['id'], 0), prefix))
    return lines

def write(lv, data, note):
    s = '/* RAC Mechanic Level %d study map. %s */\nwindow.RAC1=%s;\n' % (lv, note, json.dumps(data, indent=1, ensure_ascii=False))
    open(HERE.parent / ('level%d-data.js' % lv), 'w', encoding='utf-8').write(s)

def facts_sle(lv, hours):
    return [
        ['Exam', 'Level %d Standardized Level Exam: 100 questions. No code book.' % lv, [1]],
        ['Pass mark', 'A blended final mark of 70%%. In technical training the exam counts for 20%% of the Level %d mark.' % lv, [2, 3]],
        ['Technical training', '%d hours at a SkilledTradesBC training provider.' % hours, [4]],
        ['Challenging the level', 'A challenger writes the level exams in sequence. Check eligibility before applying.', [5]],
    ]

for lv, hours, media in ((2, 210, 1268), (3, 300, 1269)):
    sle = {'label': 'SkilledTradesBC: Refrigeration and Air Conditioning Mechanic Harmonized Level %d SLE Breakdown (December 1, 2022)' % lv,
           'url': 'https://skilledtradesbc.ca/media/%d/download' % media}
    lines = outline_lines(lv, SLE[lv])
    assert sum(c['questions'] for l in lines for c in l['competencies']) == 100, lv
    meta = {'trade': 'Refrigeration and Air Conditioning Mechanic', 'level': lv, 'examQuestions': 100, 'pass': 70,
            'title': 'Level %d' % lv, 'examName': 'Level %d Standardized Level Exam' % lv,
            'facts': facts_sle(lv, hours), 'sources': [sle, OUTLINE, OPSN, PROFILE, CHALLENGE, TRADE], 'checked': CHECKED}
    write(lv, {'meta': meta, 'lines': lines}, 'Built from the SkilledTradesBC outline and SLE breakdown listed in meta.sources.')

# Level 4: the final exam is the Red Seal interprovincial exam (2024 RSOS)
RS = [
    ('A', 'Performs common occupational skills', [
        ('A1', 'Maintains safe and healthy workplace', 8, ['Maintains safe work environment', 'Performs lock-out, tag-out and isolation procedures', 'Uses personal protective equipment (PPE) and safety equipment', 'Participates in healthy and respectful work environment']),
        ('A2', 'Maintains continuous learning', 1, ['Upskills in new trade practices and procedures', 'Upskills in emerging technologies']),
        ('A3', 'Uses communication and mentoring techniques', 1, ['Uses communication techniques', 'Uses mentoring techniques'])]),
    ('B', 'Performs routine trade activities', [
        ('B4', 'Uses tools and equipment', 5, ['Uses hand tools', 'Uses portable and stationary power tools', 'Uses piping and tubing connecting tools and equipment', 'Uses recovery, recycling and charging tools and equipment', 'Uses evacuation tools and equipment', 'Uses diagnostic and measuring tools and equipment', 'Uses electrical tools and equipment', 'Uses access equipment', 'Uses rigging, hoisting and lifting equipment', 'Uses digital technology']),
        ('B5', 'Organizes work', 4, ['Interprets drawings and specifications', 'Uses reference material and documentation', 'Plans job tasks and procedures']),
        ('B6', 'Performs work site preparation', 4, ['Prepares work site', 'Handles materials and supplies']),
        ('B7', 'Performs trade-specific activities', 7, ['Connects piping and tubing', 'Performs leak and pressure tests on systems', 'Evacuates systems', 'Uses refrigerants, gases and oils', 'Performs field wiring of systems', 'Applies sealants, adhesives and insulation'])]),
    ('C', 'Plans installation', [
        ('C8', 'Plans installation of standard and high efficiency HVAC/R systems', 6, ['Performs HVAC/R system design', 'Selects HVAC/R equipment, components and accessories', 'Determines placement of HVAC/R equipment, components and accessories', 'Performs HVAC/R material take-off']),
        ('C9', 'Plans installation of control systems', 4, ['Performs control system design', 'Selects control system components and accessories', 'Determines placement of control system components and accessories', 'Performs control system material take-off']),
        ('C10', 'Plans retrofits', 6, ['Analyzes energy efficiency of current system', 'Determines requirements for retrofits', 'Analyzes distribution requirements for retrofits', 'Performs design and sizing of retrofit equipment and components', 'Plans retrofit of control systems'])]),
    ('D', 'Performs installation', [
        ('D11', 'Installs HVAC/R systems', 16, ['Confirms system layout', 'Assembles HVAC/R equipment, components and accessories', 'Places HVAC/R equipment, components and accessories', 'Retrofits HVAC/R equipment refrigerants and refrigerant oils', 'Retrofits HVAC/R equipment, components and accessories', 'Installs fasteners, brackets and hangers', 'Installs HVAC/R piping and tubing', 'Applies HVAC/R holding charge']),
        ('D12', 'Installs control systems', 10, ['Places control system components', 'Connects control systems', 'Retrofits control systems'])]),
    ('E', 'Performs commissioning', [
        ('E13', 'Commissions new and retrofitted HVAC/R and control system components', 12, ['Performs pre-start-up checks for HVAC/R systems', 'Performs start-up of HVAC/R systems', 'Performs start-up checks for control systems', 'Completes HVAC/R system charge', 'Sets up primary and secondary HVAC/R system components']),
        ('E14', 'Verifies system performance', 10, ['Verifies/sets operating parameters', 'Verifies system integration', 'Performs system optimization', 'Completes commissioning documentation'])]),
    ('F', 'Performs maintenance and service', [
        ('F15', 'Maintains HVAC/R systems', 9, ['Inspects HVAC/R systems', 'Performs predictive and scheduled maintenance on HVAC/R systems', 'Tests HVAC/R system components and accessories', 'Optimizes integrated system performance']),
        ('F16', 'Services HVAC/R systems', 13, ['Troubleshoots HVAC/R systems', 'Repairs HVAC/R systems']),
        ('F17', 'Maintains and services control systems', 9, ['Performs maintenance and inspection on control systems', 'Troubleshoots control systems', 'Calibrates operating and safety controls', 'Repairs control systems'])]),
]
CHATTER4 = [
    ['Heavy on refrigeration troubleshooting. Most questions had two near-right answers: study the concepts, not memorized formulas.', 'https://www.reddit.com/r/SkilledTradesOntario/comments/1s5m908/wrote_the_313a_this_past_monday/'],
    ['When two answers look alike, the safer one with more safety steps tended to be right.', 'https://hvac-talk.com/threads/my-experience-writing-and-passing-the-c-of-q-313a-ontario-canada.2222095/'],
    ['Remembered questions: multiplex rack with one compressor full of oil and one empty, freezestat location in a make-up air unit, best holding charge and its pressure, pneumatic system test pressure, EPR placement on a multi-temp system, micron gauge placement, finding an ammonia leak, the purpose of a CPR and whether CPR and EPR can share a system, and what flash gas does to a TXV seat over time.', 'https://hvac-talk.com/threads/my-experience-writing-and-passing-the-c-of-q-313a-ontario-canada.2222095/'],
    ['Know ammonia, rigging safety, defrost timer diagrams, piping and heat load calculations. Carrier rooftop wiring, oil pressure failure switches, P-H diagrams and psychrometrics came up too.', 'https://www.reddit.com/r/refrigeration/comments/st48an/313a_ontario_exam_prep/'],
    ['A bit of everything: check the nameplate voltage and phase before craning a unit to the roof, a load calculation, psychrometric and enthalpy questions, troubleshooting from wiring diagrams, pipe sizing for velocity and oil return, round to rectangular duct sizing and air balancing.', 'https://www.reddit.com/r/refrigeration/comments/1g975mh/help_challenge_red_seal_refrigeration_and_ac/'],
    ['A writer who failed with 63 of 125 said drilling thousands of practice questions did not match the real exam. Others say understand the theory instead. One recalled many R-717 and ice machine troubleshooting questions.', 'https://www.reddit.com/r/refrigeration/comments/1tcilmj/failed_my_313a_refrigeration_exam_63125_need/'],
    ['A critical thinking test with few long calculations and some red herrings. Expect safety, tools and even oil burner questions. Refrigeration heavier than comfort cooling.', 'https://www.reddit.com/r/refrigeration/comments/1h4fyko/313a_exam_level_1_prep/'],
]
rs_lines = []
for L, name, tasks in RS:
    comps = []
    for cid, cname, q, subs in tasks:
        num = cid[1:]
        comps.append({'id': cid, 'name': cname, 'questions': q,
                      'objectives': ['Red Seal task %s-%s: %s.' % (L, num, cname)],
                      'tasks': ['%s-%s.%02d %s' % (L, num, i + 1, s) for i, s in enumerate(subs)]})
    rs_lines.append({'id': L, 'name': name, 'competencies': comps})
assert sum(c['questions'] for l in rs_lines for c in l['competencies']) == 125
meta4 = {'trade': 'Refrigeration and Air Conditioning Mechanic', 'level': 4, 'examQuestions': 125, 'pass': 70,
         'title': 'Level 4 and Red Seal', 'examName': 'Red Seal interprovincial exam', 'blueprintNote': 'Questions per major work activity and task, from the Red Seal exam breakdown for the 2024 standard.',
         'facts': [
             ['Exam', 'Red Seal interprovincial exam: 125 multiple-choice questions, four options each. No code book. Based on the 2024 Red Seal Occupational Standard, active in BC as of June 22, 2026.', [1, 3, 6]],
             ['Question types', 'Knowledge and recall 25 to 35%, procedural and application 40 to 50%, critical thinking 15 to 25%.', [1]],
             ['Pass mark', '70% on the exam. To write it after Level 4 technical training, the final in-school mark must be at least 70%.', [4]],
             ['Formulas and acronyms', 'The formula sheet and acronym sheet are handed out with the exam.', [1]],
             ['Gasfitter Class B', 'Technical Safety BC exam: needs Levels 1 to 3, at least 4,657 of the 6,210 work-based hours, and a seat on a Level 4 class list.', [4]],
         ],
         'sources': [
             {'label': 'Red Seal: Refrigeration and Air Conditioning Mechanic exam information', 'url': 'https://red-seal.ca/eng/trades/refrig-ac-mech/exam-information.shtml'},
             {'label': 'Red Seal: Refrigeration and Air Conditioning Mechanic examination weightings (task matrix)', 'url': 'https://red-seal.ca/eng/trades/refrig-ac-mech/exam-weightings.shtml'},
             {'label': 'SkilledTradesBC: Refrigeration and Air Conditioning Mechanic inter-provincial exam table (2024 RSOS)', 'url': 'https://skilledtradesbc.ca/media/2921/download'},
             OUTLINE, PROFILE, TRADE,
             {'label': 'Red Seal Occupational Standard: Refrigeration and Air Conditioning Mechanic (2024)', 'url': 'https://red-seal.ca/_conf/assets/custom/docms/refrig-ac-mech/rsos.pdf'},
         ], 'chatter': CHATTER4, 'checked': CHECKED}
training = outline_lines(4, None, 'T')
write(4, {'meta': meta4, 'lines': rs_lines, 'training': training},
      'Exam lines are the Red Seal 2024 tasks; training holds the Level 4 competencies from the SkilledTradesBC outline.')
print('ok', [len(OUT[k]) for k in '234'])
