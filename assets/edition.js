(()=>{
const $=q=>document.querySelector(q), page=document.body.dataset.page,hero=$('.world-hero'),dock=$('.dock')
const live=()=>document.documentElement.dataset.motion==='on'
function read(k){try{return localStorage.getItem('av-'+k)}catch{}}
function save(k,v){try{localStorage.setItem('av-'+k,v)}catch{}}
let y=scrollY
addEventListener('scroll',()=>{if(Math.abs(scrollY-y)>8){dock.classList.toggle('away',scrollY>y&&scrollY>65&&innerWidth<941&&scrollY+innerHeight<document.body.scrollHeight-80);y=scrollY}},{passive:true})
if(page==='index'&&live()&&!location.hash&&!read('seen5')){
 const intro=document.createElement('div')
 intro.className='opening'
 intro.innerHTML='<div class="folio"><strong><i>Amla Patil</i>The Amlaverse</strong></div><button>Skip intro</button>'
 document.body.append(intro)
 const done=()=>{intro.remove();save('seen5','1')}
 intro.querySelector('button').onclick=done
 intro.querySelector('button').focus({preventScroll:true})
 intro.onkeydown=e=>{if(['Escape','Tab'].includes(e.key))done()}
 setTimeout(done,2480)
}
function add(title,markup){
 const a=document.createElement('section');a.className='panel';a.innerHTML='<h2>'+title+'</h2>'+markup;hero.after(a);return a
}
function selector(title,labels,change){
 const a=add(title,'<nav>'+labels.map(t=>'<button>'+t+'</button>').join('')+'</nav><output aria-live="polite"></output>')
 const bs=[...a.querySelectorAll('button')]
 bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));a.lastChild.innerHTML=change(i)||''})
 bs[0].click()
}
function reader(entries){
 const a=add('','<div aria-live="polite"></div><nav><button aria-label="Previous page">←</button><span></span><button aria-label="Next page">→</button></nav>')
 a.className='reader';a.style.touchAction='pan-y';let pos=0,x,y
 const [l,r]=a.querySelectorAll('button')
 function show(i){
 pos=i;const inner=a.querySelector('div')
 inner.innerHTML='<h2>'+entries[i][0]+'</h2><p>'+entries[i][1]+'</p>'
 a.querySelector('span').textContent=(i+1)+' / '+entries.length
 l.disabled=!i;r.disabled=i===entries.length-1
 if(live())inner.animate([{transform:'perspective(600px) rotateY(-42deg)',opacity:.2},{transform:'none',opacity:1}],380)
 }
 l.onclick=()=>show(pos-1);r.onclick=()=>show(pos+1)
 a.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 a.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>Math.max(42,Math.abs(e.changedTouches[0].clientY-y)))(dx>0?l:r).click()}
 show(0)
}
if(page==='books')reader([['Book in Progress','Amla Patil · A manuscript in the making.'],['From my writing desk','The first excerpt is still under wraps.'],['Reader correspondence','<a href="mailto:amlapatil27@gmail.com?subject=Book%20in%20progress">Send me a note about the book ↗︎</a>']])
if(page==='research')reader([['From biology to vision','How might a model tell the difference between a change in a cell and a change in microscope lighting?'],['A question about data','If all the images from one slide appear in training and testing, could the model simply recognise the slide?'],['A study idea','Compare a random split against a split by slide. Look at the mistakes by lighting condition. This is a proposed study.']])
if(page==='design'){
 const a=add('Style the storefront','<nav><label>Colour <input type="color" value="#782747"></label><button>Change type</button><button>Flip layout</button></nav><div class="sample"><strong>Glow Beauty</strong></div>')
 const sample=a.lastChild;a.querySelector('input').oninput=e=>sample.style.background=e.target.value
 const [font,flip]=a.querySelectorAll('button');font.onclick=()=>sample.classList.toggle('sans');flip.onclick=()=>sample.classList.toggle('flip')
}
if(page==='living'||page==='finance'){
 const living=page==='living'
 const a=add(living?'Travel footprint estimate':'Fieldwork budget simulator','<label>'+(living?'Distance in km':'Visits')+' <input type="range" min="0" max="100" value="20"></label> <label>'+(living?'Emission factor in g CO₂/km':'Cost per visit in ₹')+' <input type="number" min="0" value="50"></label><output></output><p>Illustrative inputs. Replace both with your own values.</p>')
 const [n,m]=a.querySelectorAll('input')
 a.oninput=()=>a.querySelector('output').textContent=n.value+(living?' km · '+(n.value*Math.max(0,m.value)/1000).toFixed(2)+' kg CO₂':' visits · ₹'+(n.value*Math.max(0,m.value)).toLocaleString('en-IN'))
 a.oninput()
}
if(page==='ai'){
 const a=add('Group the dots','<p>Tap to add points. Step through k-means to move each centre to the average of its group.</p><canvas width="800" height="320" aria-label="Clustering scatter plot"></canvas><nav><button>Next step</button><button>Reset</button></nav><output></output>')
 const c=a.querySelector('canvas'),g=c.getContext('2d'),colors=['#ef9682','#b692ff','#7fe4ec']
 let points,centres,step
 function draw(){
 g.clearRect(0,0,800,320)
 for(const [x,y] of points){const ds=centres.map(([u,v])=>Math.hypot(u-x,v-y)),i=ds.indexOf(Math.min(...ds));g.fillStyle=colors[i];g.beginPath();g.arc(x,y,7,0,7);g.fill()}
 centres.forEach(([x,y],i)=>{g.strokeStyle=colors[i];g.lineWidth=4;g.strokeRect(x-14,y-14,28,28)})
 a.lastChild.textContent=points.length+' points · Step '+step
 }
 function reset(){centres=[[100,80],[200,100],[680,200]];step=0;points=Array.from({length:57},(_,i)=>[150+i%3*242+Math.sin(i*3.1)*99,140+i%3*23+Math.cos(i*7)*90]);draw()}
 const [go,again]=a.querySelectorAll('button');again.onclick=reset;go.onclick=()=>{
 const groups=[[],[],[]];for(const p of points){const d=centres.map(([x,y])=>Math.hypot(p[0]-x,p[1]-y));groups[d.indexOf(Math.min(...d))].push(p)}
 centres=groups.map((v,i)=>v.length?[0,1].map(j=>v.reduce((s,p)=>s+p[j],0)/v.length):centres[i]);step++;draw()}
 c.onclick=e=>{points.push([e.offsetX*800/c.clientWidth,e.offsetY*320/c.clientHeight]);draw()};reset()
}
if(page==='video'){
 const v=$('#video-preview'),input=$('#video-input')
 input.multiple=true;let url
 input.addEventListener('change',()=>{
 $('.cliprow')?.remove()
 if(!input.files.length)return
 const row=document.createElement('nav');row.className='cliprow'
 for(const f of input.files){const b=document.createElement('button');b.textContent=f.name;b.onclick=()=>{if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);v.src=url;v.play().catch(()=>{})};row.append(b)}
 v.after(row)
 })
}
})()