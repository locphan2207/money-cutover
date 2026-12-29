#!/usr/bin/env python3
"""words.py shorts/<name>   Prints a short code for the words in a script, so a READY can be tied to exactly those words.
Covers what is said, the captions, the small print and the post caption. Pauses ("gap") can change without changing the code.
Also checks that the small print in scene.js, if it is drawn, is the small print in sources.md."""
import hashlib,json,re,sys
E=sys.argv[1].rstrip('/');L=json.load(open(E+'/script.json'));src=open(E+'/sources.md').read()
def sec(name):
    m=re.search(r'^## '+name+r'\n(.*?)(?=^## |\Z)',src,re.S|re.M)
    if not m: sys.exit(f'{E}/sources.md has no "## {name}" section')
    return m.group(1).strip()
bad=[]
ids=[l['id'] for l in L]
if len(set(ids))<len(ids): bad.append('two lines share an id')
if ids[1]!='cut' or ids[-1]!='close': bad.append('the second line must be "cut" and the last one "close"')
rows=[[c.strip() for c in r.split('|')[1:3]] for r in re.findall(r'^\| `.*',sec('Small print'),re.M)]
sp=[p.strip() for _,w in rows if w!='none' for p in w.split(' / ')]
bad+=[f'small print names a line that is not in the script: {i}' for i,_ in rows if i.strip('`') not in ids]
bad+=[f'small print is too wide ({len(p)} characters, 75 at most): {p}' for p in sp if len(p)>75]
try:
    foot=re.sub(r"\b[seW]\('[^']*'",'',re.search(r'foot:(\[.*?\]\])',open(E+'/scene.js').read(),re.S).group(1))
    drawn=re.findall(r"'([^']+)'",foot)
    bad+=[f'drawn but not in sources.md: {x}' for x in drawn if x not in sp]+[f'in sources.md but not drawn: {x}' for x in sp if x not in drawn]
except FileNotFoundError: pass
print('words',hashlib.sha256(json.dumps([[l['id'],l['say'],l['cap']] for l in L]+[sec('Small print'),sec('Post caption')]).encode()).hexdigest()[:8])
if bad: print('PROBLEMS\n- '+'\n- '.join(bad)); sys.exit(1)
