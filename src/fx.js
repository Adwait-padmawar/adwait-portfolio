(()=>{
const A=ADWAIT,{$,$$}=A;

/* meteor cursor: tapered tail + sparks on one composited canvas */
function meteor(){
  if(A.reduced||!matchMedia("(pointer:fine)").matches)return;
  const cv=$("#meteor"),g=cv.getContext("2d");let W=0,H=0,tail=[],sparks=[],head=null,run=false;
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)};
  size();addEventListener("resize",size);
  const LIFE=340;
  addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;const x=e.clientX,y=e.clientY,t=performance.now();
    if(head){const dx=x-head.x,dy=y-head.y,v=Math.hypot(dx,dy);
      if(v>6&&sparks.length<90)for(let i=0;i<Math.min(3,v/16|0||1);i++)sparks.push({x:x-dx*Math.random()*.6,y:y-dy*Math.random()*.6,vx:-dx*.03+(Math.random()-.5)*1.6,vy:-dy*.03+(Math.random()-.5)*1.6,l:1})}
    head={x,y};tail.push({x,y,t});if(tail.length>60)tail.shift();if(!run){run=true;requestAnimationFrame(frame)}},{passive:true});
  document.addEventListener("pointerleave",()=>{tail=[];head=null});
  function frame(now){
    g.clearRect(0,0,W,H);g.globalCompositeOperation="lighter";g.lineCap="round";
    tail=tail.filter(p=>now-p.t<LIFE);
    for(let i=1;i<tail.length;i++){const a=tail[i-1],b=tail[i],k=Math.max(0,1-(now-b.t)/LIFE)*(i/tail.length);
      g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);
      g.strokeStyle=`rgba(200,205,215,${k*.16})`;g.lineWidth=k*16;g.stroke();
      g.strokeStyle=`rgba(255,255,255,${k*.9})`;g.lineWidth=k*3.6;g.stroke()}
    if(head&&tail.length){const r=g.createRadialGradient(head.x,head.y,0,head.x,head.y,16);r.addColorStop(0,"rgba(255,255,255,.75)");r.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=r;g.fillRect(head.x-16,head.y-16,32,32)}
    sparks=sparks.filter(s=>(s.l-=.03)>0);
    for(const s of sparks){s.x+=s.vx;s.y+=s.vy;s.vy+=.045;g.fillStyle=`rgba(255,255,255,${s.l})`;g.fillRect(s.x,s.y,1+s.l,1+s.l)}
    if(tail.length||sparks.length)requestAnimationFrame(frame);else{run=false;g.clearRect(0,0,W,H)}
  }
}

/* scroll flip + fade; classes are removed afterwards so sticky and fixed children behave */
function reveal(){
  if(A.reduced||!("IntersectionObserver" in window))return;
  const sel=".sec-head,.intro,.about>div,.studio-bar,.shell,.intern,.proj,.module,.board,.scope,.plate,.tl article,.led,.term";
  const clean=el=>el.classList.remove("rv","rv-y","rv-r","rv-in");
  const io=new IntersectionObserver(es=>{let n=0;es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);
    setTimeout(()=>{el.classList.add("rv-in");setTimeout(()=>clean(el),1100)},Math.min(n++,5)*90)})},{rootMargin:"0px 0px -9% 0px",threshold:0});
  $$(sel).forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*.9)return;el.classList.add("rv");
    if(el.matches(".intern,.about>div")){el.classList.add("rv-y");if(!el.nextElementSibling)el.classList.add("rv-r")}io.observe(el)});
}

/* renders of the seven references: hero and section backdrops */
function scenes(){
  Object.entries({about:"library",projects:"lens",internships:"tower",art:"paper",leadership:"vinyl",achievements:"track",contact:"chrome"}).forEach(([id,k])=>{
    const sec=document.getElementById(id),m=new Image();if(!sec)return;m.src=A.scene(k);m.alt="";m.className="motif";sec.prepend(m)});
}

A.fx=()=>{A.hero&&A.hero();scenes();meteor();reveal()};
})();
