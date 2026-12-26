from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import json
R=Path(__file__).parent
class Doc(HTMLParser):
 def __init__(self):super().__init__();self.ids=[];self.links=[];self.h1=0;self.title=0
 def handle_starttag(self,t,attrs):
  d=dict(attrs)
  if 'id'in d:self.ids.append(d['id'])
  if t=='h1':self.h1+=1
  if t=='title':self.title+=1
  if t=="iframe":self.links.append(d.get("data-file",d.get("src")))
  if t in ['a','link','script','audio','img']:
   k="href" if t in ["a","link"] else "src"
   if d.get(k):self.links.append(d[k])
def parse(f):
 d=Doc();d.feed(f.read_text(encoding='utf8'));return d
pages=[*R.glob('*.html'),*sorted((R/'worlds').glob('*.html'))]
assert len(pages)==26
docs={f.resolve():parse(f) for f in pages}
count=0
for f,d in docs.items():
 assert d.h1==1 and d.title==1, (f,d.h1,d.title)
 assert len(set(d.ids))==len(d.ids), (f,d.ids)
 for link in d.links:
  p=urlsplit(link)
  if p.scheme or p.netloc:continue
  dest=(f.parent/unquote(p.path)).resolve() if p.path else f
  assert dest.is_file(), (f,link)
  if p.fragment and dest in docs:assert p.fragment in docs[dest].ids,(f,link)
  count+=1
 assert all(k in d.ids for k in ['main','menu','motion','world-nav']),f
assert all((R/'worlds'/f'{n}.html').is_file() for n in ['cloud','security','photo','video','writing','research'])
assert 'id="ambience"' not in (R/'recruiter.html').read_text()
assert 'autoplay' not in (R/'index.html').read_text()
print(f'PASS: {len(pages)} pages; {count} valid local references; unique IDs and heading structure; recruiter and audio checks.')
cloud=(R/'worlds/cloud.html').read_text()
assert 'GreenRoute' not in cloud and all(x in cloud for x in ('Google ADK','Mausam Thali','Glow Beauty'))
for i in range(10):
 demo=R/'demos'/f'{i}.html'
 assert 'motion.js' in demo.read_text() and 'motion.css' in demo.read_text()
 assert any(f'demos/{i}.html' in f.read_text() for f in pages)
print('PASS: 10 embedded demonstrations and Cloud selection')
assert '<h3>Mausam Thali</h3>' in (R/'recruiter.html').read_text()
