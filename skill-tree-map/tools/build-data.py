"""Turns build/source.json into data/*.json and icons.png. Needs Pillow and curl."""
import json,collections,subprocess,re,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),".."))
os.makedirs("build/icons",exist_ok=True);os.makedirs("data",exist_ok=True)
from urllib.parse import urlparse,urlunparse,parse_qsl,urlencode
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
d=json.load(open('build/source.json'));D=d['disciplines'];T=[t for t in d['orbitalTools'] if t.get('url')]
host=lambda u:re.sub(r'^www\.','',urlparse(u).netloc.lower())
cnt=collections.Counter(host(r['url']) for x in D for s in x['skills'] for r in s['resources'])
doms=list(dict.fromkeys([t['domain'] for t in T]+[h for h,_ in cnt.most_common(70)]))
def get(h):
  p='build/icons/'+h+'.png'
  subprocess.run(['curl','-sSL','-m','15','-o',p,f'https://www.google.com/s2/favicons?domain={h}&sz=128'])
  try: return h,Image.open(p).convert('RGBA').resize((64,64),Image.LANCZOS)
  except Exception: return h,None
ic=[x for x in ThreadPoolExecutor(12).map(get,doms) if x[1]]
print('icons',len(ic),'of',len(doms))
C=14;S=Image.new('RGBA',(C*64,-(-len(ic)//C)*64));pos={}
for i,(h,im) in enumerate(ic): S.paste(im,(i%C*64,i//C*64));pos[h]=i
S.quantize(256,method=Image.FASTOCTREE).save('icons.png',optimize=True)
def clean(u):
  p=urlparse(u);q=[(k,v) for k,v in parse_qsl(p.query) if k not in('ref','fpr')];return urlunparse(p._replace(query=urlencode(q)))
core=dict(cols=C,rows=-(-len(ic)//C),icons=pos,tuition=sum(t['amount'] for t in d['tuitionBenchmarks']),
 disciplines=[dict(id=x['id'],name=x['name'],ring=x['perimeter'],color=x['accent'],summary=x['summary'],links=x['connections'],skills=[dict(id=s['id'],title=s['title'],desc=s['desc'],n=len(s['resources'])) for s in x['skills']]) for x in D],
 tools=[dict(id=t['id'],name=t['name'],tier=t['tier'],orbit=bool(t.get('orbit')),side=t.get('side'),category=t['category'],kind=t['cat'],desc=t['desc'],badge=t['badge'],domain=t['domain'],url=clean(t['url']),color=t['color'],disciplines=t['disciplines']) for t in T])
json.dump(core,open('data/tree.json','w'),ensure_ascii=False,separators=(',',':'))
for x in D:
  rows=[[i,r['title'],r['type'],r['level'],1 if r.get('top') else 0,r.get('author',''),r['url']] for i,s in enumerate(x['skills']) for r in s['resources']]
  open(f"data/{x['id']}.json",'w').write('[\n'+',\n'.join(json.dumps(r,ensure_ascii=False,separators=(',',':')) for r in rows)+'\n]')
