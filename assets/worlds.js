(()=>{
'use strict'
const page=document.body.dataset.page,$=(q,p=document)=>p.querySelector(q),all=(q,p=document)=>Array.from(p.querySelectorAll(q)),stage=$('#stage5'),root=document.documentElement
const motion=()=>root.dataset.motion==='on'
function el(tag,c,content=''){const n=document.createElement(tag);n.className=c;n.innerHTML=content;return n}
function tabs(node,fn,initial=0){
 const buttons=all('button',node)
 buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(v=>v.setAttribute('aria-pressed',String(v===b)));fn(i,b)})
 buttons[initial].click()
}
const soundButton=$('#sound')
if(soundButton){
 const drawer=el('dialog','nature','<button class="close" aria-label="Close">×</button><h2>Nature sounds</h2><div class="tabs"><button>Off</button><button>Rain</button><button>Leaves</button></div><label>Volume <input type="range" min="0" max="100" value="20"></label><output aria-live="polite"></output>')
 document.body.append(drawer)
 const a=$('#ambience'),level=$('input',drawer)
 level.oninput=()=>a.volume=level.value/100
 soundButton.onclick=()=>drawer.showModal()
 $('.close',drawer).onclick=()=>drawer.close()
 tabs($('.tabs',drawer),async(i,b)=>{
  a.pause();$('output',drawer).textContent='';soundButton.textContent='Sound off'
  if(!i)return
  a.src=(stage?'../':'')+'assets/'+(i===1?'rain':'leaves')+'.mp3'
  level.oninput()
  try{await a.play();soundButton.textContent=b.textContent}catch(e){if(e.name!=='AbortError')$('output',drawer).textContent='Audio unavailable. Try the other recording.'}
 })
 document.addEventListener('visibilitychange',()=>{if(document.hidden)$('.tabs button',drawer).click()})
}
if(page==='experience'){
 tabs($('.field .tabs'),i=>{
 $('.field output').textContent=['I speak with stakeholders at healthcare facilities across Pune and record primary data in Google Forms.','I check each record for missing entries and inconsistencies before including it in the dataset.','I organise verified records in Excel for downstream market analysis and consulting work.'][i]
 $('.record h3').textContent=['Primary research','Quality checks','Structured datasets'][i]
 all('.record circle').forEach((v,j)=>v.setAttribute('r',i===j?13:6))
 })
}
if(page==='resume'){
 const b=$('.parcel')
 b.onclick=()=>{b.hidden=true;$('.cvbody').hidden=false;$('.cvbody button').focus()}
 tabs($('.cvbody .tabs'),i=>{
 const info=[['AI, full stack and cloud','Python · Java · FastAPI · React · AWS','engineering'],['Evidence and evaluation','Computer vision · Information retrieval · Baseline comparison','research'],['Research & Consulting Intern · Nextyn Advisory','Healthcare fieldwork · Google Forms · Excel','finance'],['Writing and design','Technical articles · Product experiences · Bharatanatyam','writing']][i]
 $('.cvbody output').innerHTML='<h3>'+info[0]+'</h3><p>'+info[1]+'</p><a href="worlds/'+info[2]+'.html">Explore this work ↗</a>'
 })
}
if(page==='contact'){
 const f=$('form'),seal=$('.sealed')
 f.onsubmit=e=>{
 e.preventDefault()
 const data=new FormData(f)
 const href='mailto:amlapatil27@gmail.com?subject='+encodeURIComponent(data.get('subject'))+'&body='+encodeURIComponent(data.get('note'))
 if(motion())f.animate([{transform:'none'},{transform:'rotateX(80deg) scale(.8)'}],340)
 setTimeout(()=>{f.hidden=true;seal.hidden=false;seal.focus();location.href=href},motion()?330:0)
 }
 seal.onclick=()=>{seal.hidden=true;f.hidden=false;$('textarea').focus()}
 $('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('amlapatil27@gmail.com');b.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents($('.visiting a'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Email selected'}}
}
if(!stage)return
const hero=$('.world-hero')
function scene(markup,labels,fn){
 stage.innerHTML='<div class="set">'+markup+'</div><div class="tabs">'+labels.map(t=>'<button>'+t+'</button>').join('')+'</div><output aria-live="polite"></output>'
 tabs($('.tabs',stage),i=>{stage.dataset.step=i;$('output',stage).innerHTML=fn(i)||''})
}
function particles(n,kind){return Array.from({length:n},(_,i)=>'<i class="'+kind+'" style="--x:'+(i*71%100)+'%;--y:'+(i*37%100)+'%;--t:-'+(i*1.87%7)+'s"></i>').join('')}
const map='<svg viewBox="0 0 500 280" aria-hidden="true"><g stroke="currentColor" stroke-width="1" fill="none"><path d="M0 176Q70 223 150 111T350 158T505 41M0 164Q70 211 150 99T350 146T505 29M50 0L110 280M159 0L238 280M368 0L340 280M430 0L454 280M0 75L500 250M0 250L500 180M0 64L500 6"/><path d="M75 213 Q110 197 150 112T350 158L432 70" stroke-width="5" stroke-dasharray="8 8" class="run"/></g><g fill="currentColor"><circle cx="75" cy="213" r="10"/><circle cx="185" cy="75" r="10"/><circle cx="432" cy="70" r="10"/></g></svg>'
const tech=['ai','engineering','security','cloud','design','experiments','environment','research'].includes(page)
const panels=all('article.project').filter(a=>$('.illustration',a))
function view(card){
 const pop=el('dialog','projectview','<div class="bar"><button class="close" aria-label="Close project">×</button><div class="sizes"><button>Phone</button><button>Tablet</button><button>Laptop</button></div></div><div class="focusbody"></div>')
 document.body.append(pop)
 const inside=$('.focusbody',pop)
 inside.innerHTML=card.innerHTML
 $('.feature-open',inside)?.remove()
 const iframe=$('iframe',inside)
 if(iframe){iframe.loading='eager';iframe.height=550}
 $('.close',pop).onclick=()=>pop.close()
 tabs($('.sizes',pop),i=>inside.style.maxWidth=['370px','730px','1100px'][i],2)
 pop.onclose=()=>pop.remove();pop.showModal()
}
if(tech)panels.forEach(card=>{
 const button=el('button','feature-open','Open project ↗')
 button.onclick=()=>view(card)
 $('h3',card).after(button)
})
all('.rail').forEach(rail=>{
 const slides=all('article',rail)
 const paint=()=>slides.forEach(a=>{
 const d=(a.getBoundingClientRect().left-rail.getBoundingClientRect().left)/rail.clientWidth
 a.style.setProperty('--tilt',Math.max(-1,Math.min(1,d))*-16+'deg')
 })
 rail.addEventListener('scroll',paint,{passive:true});paint()
})
const urban=Array.from({length:17},(_,i)=>'<i style="--h:'+(27+i*37%67)+'%;--x:'+(i*6)+'%;--t:'+i*.045+'s"></i>').join('')
if(page==='cloud'){
 scene('<div class="cloudCity">'+urban+'</div><div class="skyline"></div><div class="planets"><button>Thali</button><button>ADK</button><button>Glow</button></div>',['Mausam Thali','Google ADK','Glow Beauty'],i=>{
 all('.planets button').forEach((b,j)=>{b.onclick=()=>view(panels[j]);b.classList.toggle('lit',i===j)})
 return ['Amplify → API Gateway → Lambda → DynamoDB · Bedrock suggests seasonal produce.','ADK → BigQuery MCP · Schema checks precede queries. The barista searches Firestore.','Storefront → PHP → MySQL · A beauty shop hosted on AWS.'][i]})
}
if(page==='engineering'){
 scene('<div class="city">'+urban+'</div><div class="layers"><b>React</b><b>FastAPI</b><b>PostgreSQL</b></div>',['City','Layers','Preview'],i=>['Select a building to open an application.','GreenRoute · React displays routes, FastAPI runs the optimiser, and Supabase stores each run.','Select a project below and switch between phone, tablet and laptop widths.'][i])
 all('.city i').forEach((n,i)=>{const a=panels[i%panels.length];n.title=$('h3',a).textContent;n.onclick=()=>view(a)})
 $('.tabs button:last-child',stage).addEventListener('click',()=>view(panels[0]))
}
if(page==='security'){
 scene('<div class="vault"><i></i></div><div class="tracemap">'+map+'</div><div class="dossiers"><button>Argus</button><button>SentinelAI</button></div>',['Vault','Signals','Case files'],i=>['Turn the dial to enter the security room.','Illustrative activity map · Explore the transaction checks below.','Open a file to inspect its project, evidence and limitations.'][i])
 $('.vault').onclick=()=>all('.tabs button',stage)[1].click()
 all('.dossiers button').forEach((b,i)=>b.onclick=()=>view(panels[i]))
}
if(page==='ai'){
 const panel=$('.panel')
 stage.append(panel)
 $('h2',panel).textContent='A clustering playground'
 $('.panel canvas').style.height='auto'
}
if(page==='experiments'){
 const box=el('div','bench','<button>Routes</button><button>Agents</button><button>DeskOS</button>')
 stage.append(box,el('p','','Drag the objects around the workbench. Tap one to open the experiment.'))
 const balls=all('button',box).map((node,i)=>({node,x:10+i*95,y:25+i*75,vx:1+i*.3,vy:1-i*.8}))
 for(const [i,b] of balls.entries()){
 const n=b.node
 n.onpointerdown=e=>{b.start=e.clientX;b.sy=e.clientY;b.drag=true;b.moved=false;n.setPointerCapture(e.pointerId)}
 n.onpointermove=e=>{if(b.drag){const r=box.getBoundingClientRect();b.x=e.clientX-r.left-40;b.y=e.clientY-r.top-40;b.moved=Math.hypot(e.clientX-b.start,e.clientY-b.sy)>5}}
 n.onpointercancel=n.onpointerup=()=>b.drag=false
 n.onclick=()=>{if(!b.moved)[ $('.demo'),...all('.content') ][i]?.scrollIntoView({block:'start'})}
 }
 function bounce(){
 const width=box.clientWidth-84
 balls.forEach((b,i)=>{
 if(!b.drag&&motion()){
 b.x+=b.vx;b.y+=b.vy
 if(b.x<0||b.x>width)b.vx*=-1
 if(b.y<0||b.y>208)b.vy*=-1
 for(const a of balls.slice(i+1)){let dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy)||1
 if(d<83){let v=((b.vx-a.vx)*dx+(b.vy-a.vy)*dy)/(d*d)
 if(v>0){b.vx-=v*dx;b.vy-=v*dy;a.vx+=v*dx;a.vy+=v*dy}}}
 }
 b.x=Math.min(width,Math.max(0,b.x));b.y=Math.min(208,Math.max(0,b.y));b.node.style.transform='translate('+b.x+'px,'+b.y+'px)'
 });requestAnimationFrame(bounce)
 }bounce()
}
if(page==='design'){
 stage.append($('.panel'));$('.sample .scene')?.remove()
 $('.sample').append(el('div','bottle','<b>Glow</b><small>ROSE SERUM</small>'))
 $('.sample strong').textContent='Glow Beauty'
 const dup=$('.content');if(dup?.textContent.includes('Design case studies'))dup.remove()
}
if(false&&page==='finance'){
 scene('<div class="bank">'+urban+'</div><div class="ticker">FIELDWORK &nbsp; ◆ &nbsp; COSTS &nbsp; ◆ &nbsp; RESEARCH &nbsp; ◆ &nbsp; BUSINESS</div><div class="chart"><svg viewBox="0 0 500 240"><path d="M0 210 L65 183L92 190L170 103L241 148L305 66L350 115L488 17" fill="none" stroke="#ffda86" stroke-width="5"/></svg></div>',['District','Dashboard','Field report'],i=>['A view into business research and operating costs.','Illustrative trend · Change visits and costs in the calculator below.','<a href="../experience.html">Read my Nextyn field notes ↗</a>'][i])
 const deck=$('.project-grid');deck.classList.add('deck')
 const flip=el('button','feature-open','Next report →');flip.onclick=()=>deck.append(deck.firstElementChild);deck.after(flip)
}
if(false&&page==='strategy'){
 scene('<div class="chart">'+map+'</div>',['Listen','Check','Report'],i=>['Start with conversations in the field.','Check the records for gaps before drawing conclusions.','<a href="../experience.html">Explore my work in market research ↗</a>'][i])
}
if(['living','social'].includes(page)){
 const forest=Array.from({length:82},(_,i)=>'<i style="left:'+(i*37%112-12)+'%;height:'+(85-i*.55+Math.sin(i)*13)+'%;--tone:'+(50-i*.45)+'%;--t:-'+(i%9)+'s"></i>').join('')
 const data={
 environment:[['Spring','Summer','Monsoon','Winter'],['New growth','A golden canopy','Rain in the forest','Cooler mornings']],
 living:[['Home','Travel','Garden'],['Track energy use at home.','Compare travel distances in the calculator below.','For my Arduino project, the watering system switches on only below a soil moisture threshold.']],
 social:[['Community','Plogging','Plantation'],['Pune · Select a field note.','Collecting litter while out for a walk or run.','I have taken part in tree plantation drives. <a href="environment.html">See my planting goal ↗</a>']]
 }[page]
 const art=page==='social'?'<div class="map">'+map+'</div>':page==='living'?'<div class="tinyhome"><b>⌂</b><i></i></div>':'<div class="forest">'+forest+'</div>'+particles(32,'rain')
 scene(art,data[0],i=>data[1][i])
 const more=el('div','panels')
 const opts=page==='environment'?[['Trees','Plantation drives · My long-term goal is 500 trees.'],['Routes','GreenRoute compares delivery plans by load, distance and emissions.'],['Water','VARUNA helps locate underwater debris in sonar scans.']]:page==='social'?[['Map','Pune, Maharashtra'],['Journal','Plogging and plantation drives'],['School','Debates, sports and science events']]:[['Mobility','My electric scooter makes charging and route length part of my daily planning.'],['Food','Seasonal choices informed Mausam Thali.'],['Water','My moisture sensor project explored irrigation on demand.']]
 more.innerHTML=opts.map(([a,b])=>'<button><b>'+a+'</b><span>'+b+'</span></button>').join('')
 hero.after(more);tabs(more,()=>{})
}
if(page==='books'||page==='writing'||page==='research'||page==='creation'){
 const library={books:['The manuscript','Writing desk'],research:['Biology','Computer vision','Waypoint'],writing:['GreenRoute','Research notes','My book'],creation:['Story','Design','Editing']}[page]
 const target={writing:['../case-greenroute.html','research.html','books.html'],creation:['writing.html','design.html','video.html'],research:['#journal','#journal','ai.html']}[page]
 const book=$('.reader')
 if(book)book.id='journal'
 if(page==='books'){
 stage.innerHTML='<div class="window">'+particles(46,'rain')+'<div class="bookfloat"><button>Open manuscript</button></div></div>'
 $('.bookfloat button').onclick=()=>{stage.classList.add('openbook');book.scrollIntoView({block:'center'})}
 }else{
 const rack=el('div','miniShelf',library.map((t,i)=>'<a href="'+target[i]+'">'+t+'</a>').join(''))
 if(page==='research'){
  stage.innerHTML='<div class="web">'+particles(27,'node')+'<svg viewBox="0 0 400 200"><path d="M0 100L90 50L200 100L330 30L290 170L90 50L150 160L330 30" fill="none" stroke="#e3be83"/></svg></div>'
  all('a',rack).slice(0,2).forEach((a,i)=>a.onclick=()=>{const keys=all('button',book);keys[0].click();keys[0].click();if(i)keys[1].click()})
 }else if(page==='writing'){
  stage.innerHTML='<div class="window">'+particles(48,'rain')+'<div class="laptop"><b>What went wrong<br>with my first route?</b></div></div>'
 }else{
  stage.innerHTML='<div class="creator"><div class="reel">01 <b>Hook</b></div><div class="reel">02 <b>Frame</b></div><div class="reel">03 <b>Cut</b></div></div>'
 }
 stage.append(rack)
 }
}
if(page==='drawings'||page==='photo'){
 const input=$('#gallery-input'),gallery=$('#gallery-preview')
 stage.innerHTML=page==='drawings'?'<div class="desk"><i></i><i></i><i></i><b>Sketchbook</b></div>':'<div class="exhibit"><i></i><i></i><i></i></div>'
 const demo=$('.demo');$('.notice')?.remove()
 demo.querySelector('h3').textContent=page==='photo'?'Personal exhibition':'Drawing desk'
 demo.querySelector('p').textContent='Choose images for a private preview on this device.'
 const launch=el('button','feature-open',page==='photo'?'Develop photographs':'Lay out drawings')
 launch.onclick=()=>input.click();stage.append(launch)
 input.addEventListener('change',()=>{
 const images=all('img',gallery)
 all('.set5',stage).forEach(x=>x.remove())
 all('i',stage).forEach((x,i)=>{x.replaceChildren();if(images[i]){const img=images[i].cloneNode();x.append(img);x.onclick=()=>images[i].click()}})
 if(page==='drawings'){
 all('i',stage).forEach(x=>{
 x.onpointerdown=e=>{x.setPointerCapture(e.pointerId);x.style.zIndex=5}
 x.onpointermove=e=>{if(!x.hasPointerCapture(e.pointerId))return
 const b=x.parentNode.getBoundingClientRect()
 x.style.left=Math.min(b.width-x.clientWidth,Math.max(0,e.clientX-b.left-x.clientWidth/2))+'px'
 x.style.top=Math.min(b.height-x.clientHeight,Math.max(0,e.clientY-b.top-x.clientHeight/2))+'px'}
 })
 }
 })
}
if(page==='video'){
 const v=$('#video-preview'),input=$('#video-input')
 stage.innerHTML='<div class="theatre"><b>Showreel</b></div><button class="replay">Choose clips</button>'
 $('.replay').onclick=()=>input.click()
 input.addEventListener('change',()=>{
 if(!input.files.length)return
 $('.theatre').classList.add('opened');$('.theatre').append(v)
 const nav=$('.cliprow');if(!nav)return
 stage.append(nav)
 const strip=el('input','scrubber');strip.type='range';strip.min=0;strip.max=1000;strip.value=0;strip.ariaLabel='Video position'
 $('.scrubber')?.remove();stage.append(strip)
 v.ontimeupdate=()=>strip.value=1000*v.currentTime/(v.duration||1)
 strip.oninput=()=>{if(v.duration)v.currentTime=strip.value*v.duration/1000}
 let drag
 all('button',nav).forEach(b=>{b.draggable=true;b.ondragstart=()=>drag=b;b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();if(drag)nav.insertBefore(drag,b)}
 b.onkeydown=e=>{if(e.key==='ArrowLeft'&&b.previousElementSibling)nav.insertBefore(b,b.previousElementSibling);if(e.key==='ArrowRight'&&b.nextElementSibling)nav.insertBefore(b.nextElementSibling,b);b.focus()}})
 })
}
})()
;(()=>{
const $=s=>document.querySelector(s),page=document.body.dataset.page,stage=$('#stage5'),data=window.collection||{},live=()=>document.documentElement.dataset.motion==='on'
function tag(name,cls,text=''){const e=document.createElement(name);e.className=cls;e.textContent=text;return e}
if(page==='recruiter'){
 const filters=tag('div','tabs roleFilter')
 const projects=[...document.querySelectorAll('.project-grid article')]
 $('#work').after(filters)
 const choices={'All projects':/.*/,'AI & data':/Waypoint|VARUNA|Mausam|Argus|Sentinel|ADK/,'Software':/GreenRoute|Mausam|Glow|DeskOS|Waypoint|Argus|Sentinel|VARUNA|ADK|Criterion/,'Security':/Argus|Sentinel/,'Product':/Mausam|GreenRoute|Waypoint|Glow|Criterion/}
 Object.entries(choices).forEach(([name,re])=>{
 const b=tag('button','',name);filters.append(b)
 b.onclick=()=>{for(const f of filters.children)f.setAttribute('aria-pressed',String(b===f));projects.forEach(p=>p.hidden=!re.test(p.querySelector('h3').textContent))}
 });filters.firstChild.click()
}
if(!stage)return
if(page==='ai'){
 const net=tag('div','neural')
 const pts=[3,5,4,2].map((n,i)=>Array.from({length:n},(_,j)=>[12+i*28,(j+1)*40/(n+1)]))
 let svg='<svg viewBox="0 0 108 40" aria-label="Illustration of a neural network">'
 pts.slice(1).forEach((col,i)=>col.forEach(([x,y])=>pts[i].forEach(([u,v])=>svg+='<path d="M'+u+' '+v+'L'+x+' '+y+'"/>')))
 pts.flat().forEach(([x,y],i)=>svg+='<circle cx="'+x+'" cy="'+y+'" r="1.6" style="animation-delay:-'+i*.13+'s"/>')
 net.innerHTML=svg+'</svg>';net.onpointermove=e=>{const b=net.getBoundingClientRect();net.style.setProperty('--light',(e.clientX-b.x)+'px '+(e.clientY-b.y)+'px')}
 $('.world-hero>div').append(net)
}
if(page==='living'){
 const house=$('.tinyhome')
 house.innerHTML='<svg viewBox="0 0 420 250" aria-hidden="true"><circle cx="335" cy="49" r="29" fill="#fff1a1"/><path fill="#94ad73" d="M0 160Q100 74 230 135T430 109V260H0Z"/><ellipse cx="220" cy="213" rx="185" ry="27" fill="#436d50"/><path fill="#fff0c3" d="M97 117L175 46L254 117V207H97Z"/><path fill="#cf956c" d="M254 117H332V207H254Z"/><path fill="#984832" d="M75 125L175 32H270L349 125H247L175 55L96 125Z"/><path fill="#316179" stroke="#f5dc94" stroke-width="2" d="M196 43H265L326 113H258ZM226 78H295M232 43L292 113"/><path fill="#215c50" d="M160 150H195V207H160ZM111 146H144V178H111ZM278 143H308V173H278Z"/><g fill="#3a7753"><circle cx="56" cy="140" r="35"/><circle cx="365" cy="151" r="27"/></g><path d="M56 144V202M365 152V212" stroke="#70452d" stroke-width="8"/></svg>'
 ;['Home','Travel','Garden'].forEach((title,i)=>{const b=tag('button','hotspot',String(i+1));b.ariaLabel=title;b.onclick=()=>stage.querySelectorAll('.tabs button')[i].click();house.append(b)})
}
if(page==='books'&&data.manuscript?.length){
 const section=tag('section','reader')
 for(const entry of data.manuscript){section.append(tag('h2','',entry.title),tag('p','',entry.text))}
 $('.reader').replaceWith(section);$('.bookfloat button').onclick=()=>section.scrollIntoView({block:'center'})
}
if(page==='writing')for(const entry of data.writing||[]){const a=tag('a','',entry.title);a.href=entry.url;$('.miniShelf').append(a)}
const media=page==='dance'?data.mudras:data[page]
if(['photo','drawings','video'].includes(page)&&media?.length){
 const row=tag('div','publicwork')
 for(const entry of media){
 const item=tag('figure',''),picture=tag(page==='video'?'video':'img','')
 picture.src='../media/'+entry.file;picture.alt=entry.title;picture.controls=true;picture.playsInline=true;picture.preload='metadata'
 item.append(picture,tag('figcaption','',entry.title),tag('p','',entry.meaning||''));row.append(item)
 }
 $('.world-hero').after(row)
}
})()
