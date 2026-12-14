(()=>{
const A=ADWAIT,{$,$$}=A;
A.renderAll=()=>{A.renderSections();A.renderTracks();A.renderRoom();$("#editBtn").hidden=!(A.data.identity.showEditButton||location.hash==="#edit")};
A.renderSections();A.renderTracks();A.startRoom();
$("#editBtn").hidden=!(A.data.identity.showEditButton||location.hash==="#edit");
addEventListener("hashchange",()=>{if(location.hash==="#edit"){$("#editBtn").hidden=false;A.openCms()}});

/* self-hosted: a portfolio.json beside index.html overrides the built-in data */
if(window.ADWAIT_STANDALONE&&location.protocol.startsWith("http"))
  fetch("portfolio.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(j=>{if(j){A.base=A.shape(A.defaults,j);A.load();A.renderAll()}}).catch(()=>{});

/* nav */
const menu=$("#menuBtn"),links=$("#navLinks");
menu.onclick=()=>menu.setAttribute("aria-expanded",links.classList.toggle("open"));
links.onclick=e=>{if(e.target.tagName==="A"){links.classList.remove("open");menu.setAttribute("aria-expanded",false)}};
const map={electronics:"#stack"};
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const h=map[e.target.id]||"#"+e.target.id;$$("a",links).forEach(a=>a.classList.toggle("on",a.getAttribute("href")===h))}),{rootMargin:"-35% 0px -60% 0px"});
$$("main section[id]").forEach(s=>spy.observe(s));

A.fx&&A.fx();

/* magnetic crosshair */
if(matchMedia("(pointer:fine)").matches){
  const xh=$(".xh");let x=-100,y=-100,cx=x,cy=y,target=null,force=false;
  A.cursorLock=v=>force=v;
  const size=(w,h)=>{xh.style.width=w+"px";xh.style.height=h+"px";xh.style.margin=`${-h/2}px 0 0 ${-w/2}px`};
  addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;document.documentElement.classList.add("has-xh");x=e.clientX;y=e.clientY;
    const t=e.target.closest?.(".btn,.node,.chip,.pin,.mark,.nav nav a,[data-magnet]");target=t&&t.offsetWidth<340?t:null},{passive:true});
  document.addEventListener("pointerleave",()=>document.documentElement.classList.remove("has-xh"));
  const run=()=>{requestAnimationFrame(run);let tx=x,ty=y,w=30,h=30;
    const r=target&&target.isConnected?target.getBoundingClientRect():null;
    if(r&&(x<r.left-8||x>r.right+8||y<r.top-8||y>r.bottom+8))target=null;
    if(r&&target){tx=r.left+r.width/2+(x-r.left-r.width/2)*.12;ty=r.top+r.height/2+(y-r.top-r.height/2)*.12;w=r.width+10;h=r.height+10}else if(force){w=h=46}
    const k=A.reduced?1:.4;cx+=(tx-cx)*k;cy+=(ty-cy)*k;xh.classList.toggle("lock",!!target||force);size(w,h);xh.style.transform=`translate(${cx}px,${cy}px)`};
  run();
}
})();
