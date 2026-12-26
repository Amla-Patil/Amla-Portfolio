const root=document.documentElement;
const toggle=document.querySelector('#motion');
let preference;try{preference=localStorage.getItem('amla-motion')}catch{}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function motion(){const off=preference==='off'||(!preference&&reduce.matches)||(!preference&&((navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=2||navigator.connection?.saveData));root.dataset.motion=off?'off':'on';toggle.textContent=off?'Lightweight':'Immersive';toggle.setAttribute('aria-pressed',String(off));toggle.title='Switch between lightweight and immersive modes'}
toggle.addEventListener('click',()=>{preference=root.dataset.motion==='off'?'on':'off';try{localStorage.setItem('amla-motion',preference)}catch{}motion()});motion();reduce.addEventListener?.('change',motion);
const menu=document.querySelector('#menu'),drawer=document.querySelector('#world-nav');
menu.addEventListener('click',()=>{const open=drawer.hidden;drawer.hidden=!open;menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'Close worlds':'All worlds'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.hidden){drawer.hidden=true;menu.setAttribute('aria-expanded','false');menu.textContent='All worlds';menu.focus()}});
const visible=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){let io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('entered');io.unobserve(entry.target)}}),{threshold:.05});visible.forEach(el=>io.observe(el));document.documentElement.classList.add('js') }
const animated=document.querySelectorAll('.kinetic');
if('IntersectionObserver'in window){let io=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('offscreen',!e.isIntersecting)),{rootMargin:'80px'});animated.forEach(el=>io.observe(el))}
const localImgs=document.querySelector('#gallery-input');let urls=[];
const gallery=document.querySelector('#gallery-preview'),lightbox=document.querySelector('#lightbox');
if(localImgs){localImgs.addEventListener('change',()=>{urls.forEach(URL.revokeObjectURL);urls=[];gallery.replaceChildren();for(const f of Array.from(localImgs.files).slice(0,18)){if(!f.type.startsWith('image/'))continue;const url=URL.createObjectURL(f);urls.push(url);let b=document.createElement('button');b.className='gallery-photo';let i=new Image();i.src=url;i.alt=f.name;b.append(i);b.addEventListener('click',()=>{lightbox.querySelector('img').src=url;lightbox.querySelector('img').alt=f.name;lightbox.showModal()});gallery.append(b)}});lightbox.querySelector('button').addEventListener('click',()=>lightbox.close());window.addEventListener('pagehide',()=>urls.forEach(URL.revokeObjectURL))}
const videoInput=document.querySelector('#video-input'),video=document.querySelector('#video-preview');
if(videoInput){let url;videoInput.addEventListener('change',()=>{const f=videoInput.files[0];if(!f||!f.type.startsWith('video/'))return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);video.src=url;video.hidden=false;document.querySelector('#video-empty').hidden=true});window.addEventListener('pagehide',()=>{if(url)URL.revokeObjectURL(url)})}
const scan=document.querySelector('#scan');
if(scan){const items=[['Token approval','Approval permits spending a token balance. Review the delegate and allowance.','Review'],['Unknown program','The program is unverified. Unknown does not mean malicious.','Unverified'],['Standard transfer','A transfer still needs recipient and amount verification.','Check details']];const result=document.querySelector('#scan-result');scan.addEventListener('change',()=>{let x=items[Number(scan.value)];result.replaceChildren();const h=document.createElement('strong');h.textContent=x[0]+' · '+x[2];const p=document.createElement('p');p.textContent=x[1];result.append(h,p)});}
const steps=document.querySelectorAll('[data-step]');
steps.forEach(b=>b.addEventListener('click',()=>{steps.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));document.querySelector('#pipeline-info').textContent=b.dataset.step}));
const canvas=document.querySelector('#route-canvas');
if(canvas){const ctx=canvas.getContext('2d');let pts=[];function route(){let un=pts.map((_,i)=>i).slice(1),order=[0];while(un.length){const last=pts[order.at(-1)];un.sort((a,b)=>Math.hypot(pts[a].x-last.x,pts[a].y-last.y)-Math.hypot(pts[b].x-last.x,pts[b].y-last.y));order.push(un.shift())}return [...order,0]}function dist(order){return order.slice(1).reduce((s,n,i)=>s+Math.hypot(pts[n].x-pts[order[i]].x,pts[n].y-pts[order[i]].y),0)}function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#111a35';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#26334f';for(let x=0;x<canvas.width;x+=30){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke()}for(let y=0;y<canvas.height;y+=30){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke()}let a=route();ctx.strokeStyle='#9de3da';ctx.lineWidth=3;ctx.beginPath();a.forEach((id,i)=>i?ctx.lineTo(pts[id].x,pts[id].y):ctx.moveTo(pts[id].x,pts[id].y));ctx.stroke();pts.forEach((p,i)=>{ctx.fillStyle=i?'#b4c8ff':'#f4a4bc';ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.fill()});document.querySelector('#route-result').textContent='Nearest-neighbour route: '+Math.round(dist(a))+' illustration units';}function reset(){pts=Array.from({length:12},()=>({x:25+Math.random()*(canvas.width-50),y:25+Math.random()*(canvas.height-50)}));draw()}document.querySelector('#new-route').addEventListener('click',reset);reset()}

const still=()=>root.dataset.motion==='off'||reduce.matches;
const demos=[...document.querySelectorAll('.illustration')];
function refreshDemos(){
 for(const frame of demos)frame.src=frame.dataset.file+(still()?'?still':'');
}
window.addEventListener('message',event=>{
 const frame=demos.find(f=>f.contentWindow===event.source);
 if(frame&&Number.isFinite(event.data?.demoHeight))frame.height=Math.min(1900,Math.max(110,event.data.demoHeight+4));
});
refreshDemos();
new MutationObserver(refreshDemos).observe(root,{attributes:true,attributeFilter:['data-motion']});
document.querySelectorAll('.world:not([data-page=finance],[data-page=achievements],[data-page=living],[data-page=creation]) .project-grid').forEach(rail=>{
 const slides=[...rail.children];if(slides.length<2||!rail.querySelector('.project'))return;
 rail.classList.add('rail');rail.tabIndex=0;rail.setAttribute('role','region');rail.setAttribute('aria-label','Project carousel');
 const nav=document.createElement('div');nav.className='rail-nav';
 nav.innerHTML='<button aria-label="Previous project">‹</button><span></span><button aria-label="Next project">›</button>';
 rail.before(nav);
 const [prev,count,next]=nav.children;
 let index=0;
 function update(){
 const start=rail.getBoundingClientRect().left;
 index=slides.reduce((best,s,i)=>Math.abs(s.getBoundingClientRect().left-start)<Math.abs(slides[best].getBoundingClientRect().left-start)?i:best,0);
 count.textContent=(index+1)+' / '+slides.length;prev.disabled=index===0;next.disabled=index===slides.length-1;
 }
 function move(delta){if(rail.jump)return rail.jump(index+delta);const s=slides[index+delta];if(s)rail.scrollBy({left:s.getBoundingClientRect().left-rail.getBoundingClientRect().left,behavior:still()?'instant':'smooth'})}
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);
 rail.addEventListener('keydown',e=>{if(e.target===rail&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}});
 rail.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
});
