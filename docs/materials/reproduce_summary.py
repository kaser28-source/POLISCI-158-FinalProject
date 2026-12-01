"""Reproduce descriptive primary counts from the preserved judgments, not new coding."""
import collections,csv,pathlib
p=pathlib.Path(__file__).resolve().parent
with (p/'research_primary_judgments.csv').open(encoding='utf-8-sig',newline='') as f: rows=list(csv.DictReader(f))
print('scope,agency,field,informative,total')
for scope in ('pilot','full'):
 for agency in ('DHS','HHS','DOE'):
  for field in ('all_primary','problem_solved','benefits','system_outputs'):
   group=[r for r in rows if r['agency']==agency and (scope=='full' or r['origin']=='prior_pilot') and (field=='all_primary' or r['field']==field)]
   print(f"{scope},{agency},{field},{sum(r['classification']=='Informative' for r in group)},{len(group)}")
