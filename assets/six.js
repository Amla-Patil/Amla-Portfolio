(()=>{
const $=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>[...p.querySelectorAll(s)],page=document.body.dataset.page
const motion=()=>document.documentElement.dataset.motion==='on'&&!matchMedia('(prefers-reduced-motion:reduce)').matches
const node=(tag,cls,text='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
const clamp=(x,max=1)=>Math.min(max,Math.max(0,x))
const svg=shapes=>'<svg viewBox="0 0 400 150" aria-hidden="true">'+shapes+'</svg>'
const trophy=svg('<g transform="translate(125 1)" stroke="#d6a458" stroke-width="5" fill="none"><path d="M31 24H9Q9 73 51 69M119 24H141Q141 73 99 69"/><path fill="#edc67b" d="M30 14H120Q115 79 81 83V110H103V117H47V110H69V83Q35 76 30 14Z"/><path fill="#4d1e22" d="M35 120H115V135H35Z"/><path stroke="#fff5c9" d="M46 26Q48 49 58 58"/></g>')
const fin=svg('<g fill="#16584b" stroke="#87b599" stroke-width="1">'+[47,84,65,113,44,72,105,83,57,106,68,91,115,83].map((h,i)=>'<path d="M'+(i*29)+' 150v-'+h+'h24v'+h+'z"/>').join('')+'</g><path class="trace6" d="M5 121L68 83L130 99L201 58L244 77L331 33L388 17M365 12L388 17L379 37" fill="none" stroke="#f9d38e" stroke-width="5"/>')
const ad=svg('<circle cx="207" cy="72" r="69" fill="#ffe6a0"/><g transform="rotate(-14 190 80)" stroke="#612436" stroke-width="4"><path fill="#8f2541" d="M145 88L158 133H186L172 81Z"/><rect x="119" y="51" width="78" height="42" rx="18" fill="#be3f44"/><path fill="#fff4db" d="M162 50L260 16V126L162 94Z"/><ellipse cx="260" cy="71" rx="19" ry="55" fill="#a62d44"/><g class="pulse6" fill="none" stroke-width="6"><path d="M297 53L337 35M296 73H350M297 94L329 115"/></g></g>')
function cover(e,art,cl){e.classList.add('cover6',cl);e.innerHTML=art}
if(page==='index'){
 cover($('.financeTile .tile-art'),fin,'fin6');cover($('.strategyTile .tile-art'),ad,'ad6')
 cover($('.achievementsTile .tile-art'),trophy,'gold6')
 cover($('.danceTile .tile-art'),'<span class="ghungroo">Bharatanatyam</span><div class="silk left"></div><div class="silk right"></div>','rang6')
}
if(page==='finance'||page==='strategy'){
 const f=page==='finance';cover($('#stage5'),f?fin:ad,f?'fin6':'ad6')
 if(f){
 const deck=$('.project-grid'),b=node('button','feature-open','Next report →');deck.classList.add('deck');b.onclick=()=>deck.append(deck.firstElementChild);deck.after(b)
 const field=$('.panel'),meter=node('meter','meter6');meter.max=100
 const input=$('input',field);meter.value=input.value;input.addEventListener('input',()=>meter.value=input.value);field.append(meter)
 }
}
if(page==='achievements'){
 $('.cup').innerHTML=trophy
 all('.medallion').forEach((e,i)=>e.innerHTML=i===0||i===3?trophy:svg('<g fill="#eaca8b" stroke="#b08750" stroke-width="4"><path d="M154 14H245V80H154Z" fill="#751c37"/><circle cx="200" cy="85" r="48"/><circle cx="200" cy="85" r="36" fill="none"/><path d="M178 86L194 101L224 68" fill="none" stroke="#7e3b28" stroke-width="9"/></g>'))
}
if(page==='dance'){
 document.documentElement.style.setProperty('--header6',$('.top').offsetHeight+'px');const data=window.collection||{},stage=$('.rang'),track=$('.filmtrack'),strip=$('.segments'),box=$('.shot'),labels=['Ghungroos','Eyes','Lips','Jewellery','Mudras','Silk pleats','Silhouette','Full pose']
 const slots=labels.map((label,i)=>({label,src:data.dance?.[i]?'../media/'+data.dance[i]:''}))
 let shots=[],timer,active=-1,playing=false,replaying=false
 for(let i=0;i<17;i++)$('.footlights').append(node('i',''))
 for(let i=0;i<24;i++){let p=node('i','');p.style.cssText='left:'+((i*37)%100)+'%;animation-delay:-'+(i*.45)+'s';$('.blossoms').append(p)}
 function show(i){
 if(active===i)return
 active=i;const s=shots[i];box.replaceChildren();const label=strip.children[i];strip.scrollTo({left:label.offsetLeft-strip.firstChild.offsetLeft-strip.clientWidth/2+label.offsetWidth/2,behavior:'instant'})
 if(s.src){
 const film=/\.(mp4|webm|mov|m4v)$/i.test(s.src)||s.video
 const media=node(film?'video':'img','')
 if(film){media.muted=true;media.playsInline=true;media.loop=true;media.autoplay=true}else media.alt=s.label
 media.src=s.src;box.append(media)
 }
 stage.dataset.beat=i;stage.dataset.media=String(!!s.src);stage.dataset.open=String(i>0||!!s.src)
 $('.caption strong').textContent=s.label
 $('.caption span').textContent=s.detail||''
 $('#progress').textContent=(i+1)+' / '+shots.length
 ;[...strip.children].forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))
 }
 function stop(){clearInterval(timer);playing=false;$('#startfilm').textContent='Play intro';$('#skipfilm').hidden=true}
 function release(){replaying=false;track.style.height='';track.classList.remove('playing6');$('#replay').textContent='Scroll replay'}
 function play(){
 stop();release();active=-1;show(0);playing=true;$('#startfilm').textContent='Pause';$('#skipfilm').hidden=false
 timer=setInterval(()=>{if(active<shots.length-1)show(active+1);if(active===shots.length-1)stop()},1600)
 }
 function sync(){
 if(!replaying)return
 const y=$('.cinestick').getBoundingClientRect().top-track.getBoundingClientRect().top
 show(Math.round(clamp(y/(track.offsetHeight-$('.cinestick').offsetHeight))*(shots.length-1)))
 }
 function seek(i){
 stop()
 if(replaying){const top=track.getBoundingClientRect().top+scrollY-$('.top').offsetHeight-8;scrollTo({top:top+i*(track.offsetHeight-$('.cinestick').offsetHeight)/(shots.length-1),behavior:'instant'})}
 show(i)
 }
 function prepare(){
 stop();release();active=-1;shots=slots.filter(x=>x.src)
 if(!shots.length)shots=[{label:'The opening',detail:'Ten years of Bharatanatyam'},{label:'Rhythm',detail:'Footwork and timing'},{label:'Abhinaya',detail:'Expression and gesture'},{label:'Arangetram',detail:'Tilak Smarak Mandir · Pune'}]
 if(shots.length===1)shots.push({label:'Arangetram',detail:'Tilak Smarak Mandir · Pune'})
 strip.replaceChildren()
 shots.forEach((s,i)=>{const b=node('button','',s.label);b.onclick=()=>seek(i);strip.append(b)})
 show(shots.length-1)
 }
 slots.forEach((s,i)=>{
 const label=node('label','',s.label),file=node('input','');file.type='file';file.accept='image/*,video/*'
 file.onchange=()=>{if(!file.files.length)return;if(s.src.startsWith('blob:'))URL.revokeObjectURL(s.src);s.video=file.files[0].type.startsWith('video');s.src=URL.createObjectURL(file.files[0]);prepare()}
 label.append(file);$('#shots').append(label)
 })
 prepare()
 $('#localplay').onclick=()=>{$('.choose').open=false;track.scrollIntoView({block:'start'});play()}
 $('#skipfilm').onclick=()=>{stop();show(shots.length-1)}
 $('#startfilm').onclick=()=>playing?stop():play()
 $('#replay').onclick=()=>{stop();if(replaying){release();track.scrollIntoView();return}replaying=true;track.classList.add('playing6');track.style.height='calc('+$('.cinestick').offsetHeight+'px + '+(shots.length-1)*52+'vh)';$('#replay').textContent='Exit replay';scrollBy({top:track.getBoundingClientRect().top-$('.top').offsetHeight-8,behavior:'instant'});sync()}
 addEventListener('scroll',sync,{passive:true})
 let start;stage.ontouchstart=e=>start=e.touches[0].clientX;stage.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>48)seek(clamp(active+(dx<0?1:-1),shots.length-1))}
 try{if(!sessionStorage.getItem('recital-v6')&&motion()){sessionStorage.setItem('recital-v6','1');play()}}catch{}
 for(const [id,items] of [['hands',data.mudras],['performances',data.performances]])if(items?.length){
 const host=$('#'+id);host.hidden=false
 const row=node('div','publicwork')
 for(const m of items){
 const card=node('figure',''),pic=node(/\.(mp4|webm|mov)$/i.test(m.file)?'video':'img','');pic.src='../media/'+m.file;pic.alt=m.title;pic.controls=true;pic.playsInline=true
 const text=node('p','',m.meaning||'');const title=node('button','',m.title);text.hidden=true;title.onclick=()=>text.hidden=!text.hidden
 card.append(pic,title,text);row.append(card)
 }host.append(row)
 }
}
if(page==='environment'||page==='index'){
 const host=page==='index'?$('.environmentTile .tile-art'):$('.canopy')
 host.replaceChildren()
 const canvas=node('canvas','landscape');host.append(canvas)
 let season=0
 function paint(){
 const c=canvas.getContext('2d'),w=canvas.width=1200,h=canvas.height=500
 const colors=[['#f6df9a','#80ae71','#194d39'],['#ffeabe','#bca34f','#254933'],['#adc5bf','#468477','#103733'],['#f9e7c5','#8faba3','#334d50']][season]
 let seed=433;const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,colors[0]);g.addColorStop(1,colors[1]);c.fillStyle=g;c.fillRect(0,0,w,h)
 c.fillStyle='#fff3c9';c.beginPath();c.arc(872,121,69,0,7);c.fill()
 for(let layer=0;layer<6;layer++){
 const z=layer/5,y=214+layer*58
 c.globalAlpha=.22+.15*layer;c.fillStyle=colors[2]
 c.beginPath();c.moveTo(0,h);for(let i=0;i<=1200;i+=8)c.lineTo(i,y+Math.cos(i/109+layer)*34);c.lineTo(w,h);c.fill()
 for(let n=0;n<140-layer*19;n++){
 let x=rand()*w,base=y+Math.cos(x/109+layer)*34+13,size=(.34+rand())*(42+z*195)
 if(Math.abs(x-850)<z*172+45)size*=.33
 c.fillStyle=colors[2];c.fillRect(x-size*.023,base-size*.9,size*.046,size*.92)
 for(let j=0;j<5;j++){
 const r=(.075+.034*j)*size,tip=base-size+j*size*.127
 c.beginPath();c.moveTo(x,tip);c.lineTo(x-r,tip+size*.32);c.lineTo(x,tip+size*.28);c.lineTo(x+r,tip+size*.32);c.fill()
 }
 }
 }
 c.globalAlpha=.56;c.fillStyle=colors[0];c.beginPath();c.moveTo(850,250);c.bezierCurveTo(720,360,1020,382,716,500);c.lineTo(888,500);c.bezierCurveTo(1050,382,735,360,850,250);c.fill()
 }
 paint()
 if(page==='environment'){
 const data=window.collection||{}
 const total=data.planted
 $('#count6').textContent=Number.isInteger(total)&&total>=0?total+' planted · '+Math.max(0,500-total)+' to go':'Plantation drives · Pune'
 if(Number.isInteger(total)&&total>=0){const m=node('progress','');m.max=500;m.value=total;$('#count6').append(m)}
 function choose(i){all('.treeTabs button').forEach((n,j)=>n.setAttribute('aria-pressed',String(i===j)));$('#note6').textContent=['I’ve joined tree plantation drives. My long-term goal is to plant 500 trees.','Plogging brings two everyday activities together. I collect litter while walking or running.','My delivery planner compares load and distance to estimate fuel use and emissions.'][i]}
 all('.treeTabs button').forEach((b,i)=>b.onclick=()=>choose(i));choose(0)
 const flecks=$('.leaves6')
 for(let i=0;i<44;i++){let x=node('i','');x.style.cssText='left:'+i*31%100+'%;animation-delay:-'+(i*.79%7)+'s';flecks.append(x)}
 all('.seasons button').forEach((b,i)=>b.onclick=()=>{season=i;all('.seasons button').forEach((n,j)=>n.setAttribute('aria-pressed',String(j===i)));flecks.dataset.weather=i;paint();window.seasonChange?.(i)})
 $('.seasons button').click()
 window.pickTree=choose
 }
}
// Tie vertical travel to the project row, with a native horizontal fallback.
for(const rail of all('.rail')){
 const cards=all(':scope > article',rail)
 if(cards.length<2||!$('iframe',rail))continue
 const nav=rail.previousElementSibling,track=node('div','track6'),pin=node('div','pin6')
 nav.before(track);track.append(pin);pin.append(nav,rail)
 const skip=node('button','end6','Skip projects ↓');nav.append(skip)
 const hint=node('small','hint6','Scroll ↓ to browse →');nav.append(hint)
 let dist=0,top=0,active=false,manual=false,frame
 function update(){
 if(!active||manual)return
 const y=track.getBoundingClientRect().top
 rail.scrollLeft=clamp(top-y,dist)
 }
 function queue(){cancelAnimationFrame(frame);frame=requestAnimationFrame(update)}
 function refresh(){
 top=$('.top').offsetHeight+12
 pin.style.top=top+'px'
 dist=Math.max(0,cards.at(-1).offsetLeft-cards[0].offsetLeft)
 active=motion()&&innerHeight>480&&dist>0
 track.classList.toggle('locked6',active)
 track.style.height=active?pin.offsetHeight+dist+'px':''
 skip.hidden=hint.hidden=!active
 update()
 }
 function go(x){
 if(active){const y=scrollY+track.getBoundingClientRect().top-top+clamp(x,dist);window.scrollTo({top:y,behavior:'instant'});rail.scrollLeft=clamp(x,dist)}
 else rail.scrollTo({left:x,behavior:'instant'})
 }
 rail.jump=i=>{if(cards[i])go(cards[i].offsetLeft-cards[0].offsetLeft)}
 skip.onclick=()=>window.scrollBy({top:track.getBoundingClientRect().bottom-top,behavior:'instant'})
 let startX=0,startY=0
 rail.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true})
 rail.addEventListener('touchend',e=>{if(!active)return;const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)){const step=dist/(cards.length-1);rail.jump(clamp(Math.round(rail.scrollLeft/step)-Math.sign(dx),cards.length-1))}},{passive:true})
 rail.addEventListener('wheel',e=>{if(active&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();go(rail.scrollLeft+e.deltaX)}},{passive:false})
 rail.addEventListener('focusin',e=>{const a=e.target.closest('article');if(active&&a&&Math.abs(a.offsetLeft-cards[0].offsetLeft-rail.scrollLeft)>90)rail.jump(cards.indexOf(a))})
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',refresh)
 new ResizeObserver(refresh).observe(pin)
 new MutationObserver(refresh).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']})
 refresh()
}
})()
