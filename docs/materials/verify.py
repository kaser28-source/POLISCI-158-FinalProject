#!/usr/bin/env python3
"""Reproduce final descriptive statistics and check source and published data; Python 3 only."""
import csv,hashlib,json
from pathlib import Path
from collections import Counter
p=Path(__file__).resolve().parent
assert hashlib.sha256((p/'omb_snapshot.csv').read_bytes()).hexdigest()=='a62721202ca4b110ce3c53ffdb688d05ad27a35971a7afda4f1179b2493e31d0'
assert hashlib.sha256((p/'codebook.md').read_bytes()).hexdigest()=='92ab3fdc51ca374c2ddf6334faaa4ebf6f1e965191ffc53055b4e2d2f347278f'
assert hashlib.sha256((p/'final_classifications.json').read_bytes()).hexdigest()=='49fb06b40d6383d2dfc936d9e903f7fc3979e245bada901979c85413a890dceb'
with (p/'omb_snapshot.csv').open(encoding='utf-8-sig',newline='') as f: source=list(csv.DictReader(f))
with (p/'filtered_39_cases.csv').open(encoding='utf-8-sig',newline='') as f: sample=list(csv.DictReader(f))
fields=('problem_solved','benefits','system_outputs','data_description')
assert len(sample)==39
for r in sample:
 o=source[int(r['omb_record_ordinal'])-1]
 assert all(r[k]==o[k] for k in ('agency','id','use_case_name',*fields))
final=json.loads((p/'final_classifications.json').read_text())['judgments']; assert len(final)==156
website=json.loads((p.parent/'data/assessments.json').read_text()) if (p.parent/'data/assessments.json').exists() else None
if website:
 lookup={(c['verification_key'],f):d for c in website['cases'] for f,d in c['fields'].items()}
 assert len(lookup)==156
 for r in final:
  d=lookup[r['case_key'],r['field']]
  assert d['original']==r['original_text'] and all(d[k]==r[k] for k in ('classification','notes','retention_rationale','status','unknown_reason'))
 assert (p.parent/'data.js').read_text()=='window.EXPLORER_DATA = '+(p.parent/'data/assessments.json').read_text()+';\n'
# Match each final case to the frozen sample using all four exact field texts.
groups={}
for r in final: groups.setdefault(r['case_key'],{})[r['field']]=r
assert len(groups)==39
joined=[]; used=set()
for key,rs in groups.items():
 assert set(rs)==set(fields)
 match=[(i,s) for i,s in enumerate(sample) if all(s[f]==rs[f]['original_text'] for f in fields)]
 assert len(match)==1 and match[0][0] not in used
 i,s=match[0]; used.add(i)
 joined.extend((s['agency'],f,rs[f]['classification']) for f in fields)
assert Counter(r['status'] for r in final)=={'reassessed':89,'retained':50,'pending_spot_check':17}
def count(agency=None, fs=fields):
 a=[x for x in joined if (agency is None or x[0]==agency) and x[1] in fs]; return (sum(x[2]=='Informative' for x in a),sum(x[2]!='Not Applicable' for x in a))
assert count()==(99,156) and count(fs=fields[:3])==(86,117) and count(fs=fields[3:])==(13,39)
assert [count(a,fields[:3]) for a in ('DHS','HHS','DOE')]==[(25,27),(42,48),(19,42)]
assert [count(fs=(f,)) for f in fields]==[(27,39),(31,39),(28,39),(13,39)]
with (p/'final_submission/table1.csv').open(newline='') as f:
 for row in csv.DictReader(f):
  ag=None if row['agency']=='Total' else row['agency']
  cases=sum(1 for r in sample if ag is None or r['agency']==ag)
  assert (int(row['use_cases']),int(row['primary_responses']),int(row['secondary_responses']))==(cases,cases*3,cases)
with (p/'final_submission/table2.csv').open(newline='') as f:
 assert [r['category'] for r in csv.DictReader(f)]==['Informative','Partial','Unknown','Not Applicable','Conflicting Evidence']
with (p/'final_submission/classified_responses.csv').open(newline='') as f:
 rows=list(csv.DictReader(f)); assert len(rows)==156
 finalmap={(r['case_key'],r['field']):r for r in final}
 assert len({(r['case_key'],r['field']) for r in rows})==156
 for r in rows:
  j=finalmap[r['case_key'],r['field']]; assert r['classification']==j['classification'] and r['review_status']==j['status']
with (p/'final_submission/table3.csv').open(newline='') as f:
 for row in csv.DictReader(f):
  ag=None if row['agency']=='Total' else row['agency']
  for prefix,fs in [('primary',fields[:3]),('secondary',fields[3:]),('overall',fields)]:
   n,d=count(ag,fs); assert (int(row[prefix+'_informative']),int(row[prefix+'_denominator']))==(n,d) and row[prefix+'_percent']==f'{100*n/d:.2f}'
with (p/'final_submission/figure1.csv').open(newline='') as f:
 for row in csv.DictReader(f):
  n,d=count(None if row['agency']=='All Agencies' else row['agency'],(row['field'],)); assert (int(row['informative']),int(row['denominator']),row['percent'])==(n,d,f'{100*n/d:.2f}')
print('PASS: source hashes, 39 cases, 156 field joins, review provenance, final counts, submission tables and figure data'+(', website payload' if website else '')+'.')
