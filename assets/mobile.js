(()=>{
const page=document.body.dataset.page, prefix=document.body.classList.contains('world')?'../':'';
const dock=document.createElement('nav')
dock.className='dock';dock.ariaLabel='Quick links'
dock.innerHTML=[['Home','index.html','M2 11L12 2L22 11V22H15V14H9V22H2Z'],['Worlds','index.html#worlds','M12 2a10 10 0 1 0 .01 0M2 12H22M12 2Q2 12 12 22Q22 12 12 2'],['Resume','resume.html','M5 2H19V22H5ZM8 8H16M8 12H16M8 16H14'],['Contact','contact.html','M2 5H22V19H2ZM2 5L12 13L22 5'],['Hire','recruiter.html','M2 7H22V21H2ZM8 7V3H16V7M2 12H22']].map(([t,u,d])=>'<a href="'+(u.startsWith('#')?'':prefix)+u+'" '+(u===page+'.html'?'aria-current="page"':'')+'><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'+t+'</a>').join('')
document.body.append(dock)
let last=0
function dots(e){
 if(document.documentElement.dataset.motion==='off'||performance.now()-last<35)return
 last=performance.now()
 for(let i=0;i<5;i++){
 let d=document.createElement('i'),a=Math.random()*6.28,r=10+Math.random()*34
 d.style.cssText='position:fixed;pointer-events:none;z-index:90;border-radius:50%;width:5px;height:5px;left:'+e.clientX+'px;top:'+e.clientY+'px;background:'+['var(--accent)','#cc8765','#cd9d49'][i%3]
 document.body.append(d)
 d.animate([{opacity:1},{transform:'translate('+Math.cos(a)*r+'px,'+Math.sin(a)*r+'px) scale(.1)',opacity:0}],520).onfinish=()=>d.remove()
 }}
addEventListener('pointermove',dots,{passive:true});addEventListener('pointerdown',dots,{passive:true})
})();