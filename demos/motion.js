
(function(){
  var W=640,H=320,P=[],raf2=0,reduce=location.search.includes("still")||window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var NS="http://www.w3.org/2000/svg";
  function dist(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
  function len(t){var s=0;for(var i=0;i<t.length;i++)s+=dist(P[t[i]],P[t[(i+1)%t.length]]);return s}
  function nn(){var un=[];for(var i=1;i<P.length;i++)un.push(i);var t=[0];
    while(un.length){var c=t[t.length-1],bi=0,bd=1e9;
      for(var j=0;j<un.length;j++){var d=dist(P[c],P[un[j]]);if(d<bd){bd=d;bi=j}}
      t.push(un[bi]);un.splice(bi,1)}return t}
  function twoopt(t){t=t.slice();var imp=true;
    while(imp){imp=false;
      for(var i=1;i<t.length-1;i++)for(var k=i+1;k<t.length;k++){
        var a=t[i-1],b=t[i],c=t[k],d=t[(k+1)%t.length];
        if(dist(P[a],P[c])+dist(P[b],P[d])<dist(P[a],P[b])+dist(P[c],P[d])-1e-9){
          t=t.slice(0,i).concat(t.slice(i,k+1).reverse(),t.slice(k+1));imp=true}}}
    return t}
  function path(t){return t.map(function(i,n){return(n?"L":"M")+P[i].x.toFixed(1)+" "+P[i].y.toFixed(1)}).join(" ")+" Z"}
  function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
  function draw(){
    var svg=document.getElementById("map");if(!svg)return;
    P=[{x:W/2,y:H/2}];
    for(var i=0;i<12;i++)P.push({x:40+Math.random()*(W-80),y:30+Math.random()*(H-60)});
    var t1=nn(),t2=twoopt(t1),l1=len(t1),l2=len(t2);
    svg.innerHTML="";
    for(var x=0;x<=W;x+=40)svg.appendChild(el("line",{x1:x,y1:0,x2:x,y2:H,stroke:"var(--grid)","stroke-width":1}));
    for(var y=0;y<=H;y+=40)svg.appendChild(el("line",{x1:0,y1:y,x2:W,y2:y,stroke:"var(--grid)","stroke-width":1}));
    svg.appendChild(el("path",{d:path(t2),fill:"none",stroke:"var(--rule)","stroke-width":16,"stroke-linejoin":"round"}));
    svg.appendChild(el("path",{id:"base",d:path(t1)}));
    svg.appendChild(el("path",{id:"route",d:path(t2)}));
    for(var j=1;j<P.length;j++)svg.appendChild(el("circle",{cx:P[j].x,cy:P[j].y,r:5,"class":"stop"}));
    svg.appendChild(el("rect",{x:P[0].x-8,y:P[0].y-8,width:16,height:16,"class":"depot"}));
    document.getElementById("d1").textContent=Math.round(l1);
    var pct=Math.round((1-l2/l1)*100);
    document.getElementById("d2").textContent=Math.round(l2)+(pct>0?" ("+pct+"% shorter)":" (no change)");
    var r=document.getElementById("route"),L=r.getTotalLength();
    if(!reduce){r.style.strokeDasharray=L;r.style.strokeDashoffset=L;r.getBoundingClientRect();r.style.transition="stroke-dashoffset 1.8s ease";r.style.strokeDashoffset=0}
    cancelAnimationFrame(raf2);
    var tr=el("g",{});tr.innerHTML='<rect x="-13" y="-7" width="15" height="12" rx="2.5" fill="var(--route)"/><rect x="4" y="-3" width="10" height="8" rx="2.5" fill="var(--base)"/><circle cx="-7" cy="6" r="3" fill="var(--ink)"/><circle cx="8" cy="6" r="3" fill="var(--ink)"/>';svg.appendChild(tr);
    var t0=performance.now();
    (function step(n){var f=reduce?0:((n-t0)/9000)%1,d=f*L,pt=r.getPointAtLength(d),p2=r.getPointAtLength((d+2)%L),ang=Math.atan2(p2.y-pt.y,p2.x-pt.x)*57.3,fl=Math.cos(ang/57.3)<0?-1:1;tr.setAttribute("transform","translate("+pt.x+" "+pt.y+") rotate("+ang+") scale(1.25 "+fl+")");if(!reduce)raf2=requestAnimationFrame(step)})(t0);
  }
  var hooks={sc:function(t){var s=0,rows=t.parentNode.querySelectorAll('[data-v]');rows.forEach(function(r){s+=+r.dataset.v});var g=Math.round(s/rows.length*100),n=t.querySelector('b'),t0=performance.now(),d=reduce?1:1200;(function f(x){var p=Math.min((x-t0)/d,1);n.textContent=Math.round(g*p)+'%';if(p<1)requestAnimationFrame(f)})(t0)}};
  function play(a){
    var ts=[].slice.call(a.querySelectorAll('[data-t]')),end=0;a._run=true;
    ts.forEach(function(t){end=Math.max(end,+t.dataset.t)});
    if(reduce){ts.forEach(function(t){t.classList.add('on');if(t.dataset.c)hooks[t.dataset.c](t)});return}
    ts.forEach(function(t){setTimeout(function(){t.classList.add('on');if(t.dataset.c)hooks[t.dataset.c](t)},+t.dataset.t)});
    setTimeout(function(){a.classList.add('rs');ts.forEach(function(t){t.classList.remove('on')});void a.offsetWidth;a.classList.remove('rs');a._run=false;setTimeout(function(){if(a._vis&&!a._run)play(a)},700)},end+4500)
  }
  function runAnims(){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target._vis=e.isIntersecting;if(e.isIntersecting&&!e.target._run)play(e.target)})},{threshold:.05});
    document.querySelectorAll('.anim').forEach(function(a){io.observe(a)})
  }
runAnims();document.getElementById("again")?.addEventListener("click",draw);draw();
new ResizeObserver(()=>parent.postMessage({demoHeight:document.body.offsetHeight},'*')).observe(document.body);
})();