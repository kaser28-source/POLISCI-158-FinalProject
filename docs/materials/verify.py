import csv,json,pathlib
p=pathlib.Path(__file__).resolve().parent; root=p.parent
def rows(name):
 with open(p/name,encoding='utf-8-sig',newline='') as f:return list(csv.DictReader(f))
data=json.loads((root/'data/assessments.json').read_text()); cases=data['cases']; src={int(r['omb_record_ordinal']):r for r in rows('inventory_extract.csv')}; primary={(r['pilot_key'],r['field']):r for r in rows('research_primary_judgments.csv')}; pilot={(r['pilot_key'],r['disclosure_field']):r for r in rows('pilot_reassessment.csv')}; assert len(cases)==len(src)==39 and len(primary)==117 and len(pilot)==72
for c in cases:
 s=src[c['ordinal']]; assert (s['agency'],s['id'],s['use_case_name'])==(c['agency'],c['id'],c['name']); assert len(c['fields'])==4
 for field,d in c['fields'].items():
  assert d['original']==s[field]; key=(c['key'],field)
  if key in primary: assert d['classification']==primary[key]['classification'] and d['original']==primary[key]['original_text']
  if key in pilot: assert d['classification']==pilot[key]['v2_1_code'] and d['original']==pilot[key]['original_text']
  assert d['human']=='Not reviewed' and d['adjudicated'] is None
assert sum(d['origin']=='New website assessment' for c in cases for d in c['fields'].values())==21
assert (root/'data.js').read_text()=='window.EXPLORER_DATA = '+(root/'data/assessments.json').read_text()+';\n'
print('PASS: 39 identities, 156 exact field texts, 117 primary and 72 pilot labels, 21 new secondary labels, review status, and JavaScript payload.')
