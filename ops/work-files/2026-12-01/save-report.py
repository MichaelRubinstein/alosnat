# Usage: python -X utf8 save-report.py "<unique substring in report>" <out-file-name>
# Saves a guardian report (delivered as an agent message) verbatim from the session transcript.
import json, sys
needle, name = sys.argv[1], sys.argv[2]
T = "C:/Users/ADMIN/.claude/projects/C--Users-ADMIN-Documents-projects-Alosnat-New-Website/ce0b39d7-aada-4f89-b114-ad8546cd045d.jsonl"
seen = {}
def walk(o):
    if isinstance(o, str):
        if needle in o and 'save-report' not in o and 'Subagent hand-back' in o:
            start = o.find('GUARDIAN:') if 'GUARDIAN:' in o else o.find(needle)
            t = o[start:]
            end = t.find('</agent-message>')
            seen[len(o)] = t[:end] if end >= 0 else t
    elif isinstance(o, dict): [walk(v) for v in o.values()]
    elif isinstance(o, list): [walk(v) for v in o]
for line in open(T, encoding='utf8'):
    try: walk(json.loads(line))
    except Exception: pass
if not seen: sys.exit('not found')
t = seen[max(seen)]
open(f"C:/Users/ADMIN/Documents/projects/Alosnat New Website/ops/work-files/2026-12-01/{name}", 'w', encoding='utf8').write("# Saved verbatim by the main session from the guardian's message.\n\n" + t)
print(name, len(t))
