(()=>{
const A = window.ADWAIT = {};
const KEY = "adwait.archive.v2";
A.KEY = KEY;
A.defaults = JSON.parse(JSON.stringify(window.PORTFOLIO_DATA));
A.base = A.defaults;
A.$ = (s,r=document)=>r.querySelector(s);
A.$$ = (s,r=document)=>[...r.querySelectorAll(s)];
A.esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
A.url = v => /^https?:\/\//i.test(v||"") ? v : "";
A.img = v => /^(data:image\/|https?:\/\/|\.?\/?[\w\- ]+[\w\-./ ]*\.(png|jpe?g|gif|webp)$)/i.test(v||"") ? v : "";
A.reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
A.store = {
  get(k){try{return localStorage.getItem(k)}catch(e){return null}},
  set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}
};
/* keep imported or stored data in the expected shape */
A.blank = x => Array.isArray(x) ? [] : x && typeof x==="object" ? Object.fromEntries(Object.entries(x).map(([k,v])=>[k,A.blank(v)])) : typeof x==="boolean" ? false : typeof x==="number" ? 0 : "";
A.schema = x => Array.isArray(x) ? (x.length?[A.schema(x[0])]:[]) : x && typeof x==="object" ? Object.fromEntries(Object.entries(x).map(([k,v])=>[k,A.schema(v)])) : A.blank(x);
A.shape = (d,v) => {
  if(Array.isArray(d)){ if(!Array.isArray(v)) return structuredClone(d); const t=d.length?A.schema(d[0]):""; return v.map(i=>A.shape(t,i)); }
  if(d && typeof d==="object"){ const o={}; for(const k in d) o[k]=A.shape(d[k], v && typeof v==="object" ? v[k] : undefined); return o; }
  return typeof v===typeof d ? v : structuredClone(d);
};
/* a saved draft wins over the published data */
A.ACCENT={systems:"#38bdf8",hardware:"#34d399",art:"#f472b6",music:"#a78bfa",sports:"#a3e635",finance:"#fbbf24",internships:"#fb7185",projects:"#fb923c"};
A.scene = k => (window.ADWAIT_SCENES||{})[k] || "";
A.load = () => {
  let d = A.base; const raw = A.store.get(KEY);
  if(raw){ try{ d = A.shape(A.base, JSON.parse(raw)); }catch(e){} }
  A.data = structuredClone(d);
};
/* carry a first-version draft forward: keep the person's edits, take the new projects and hotspots */
try{ const old=A.store.get("adwait.archive.v1"); if(old&&!A.store.get(KEY)){ const o=JSON.parse(old), was=["Risk-Bounded Portfolio Optimiser","Wireless Pulse & SpO2 Node","Addressable LED Matrix Engine","Monochrome Portrait Series"];
  o.projects=[...A.base.projects,...(o.projects||[]).filter(p=>!was.includes(p.title))]; delete o.room; delete o.internships;
  if(o.achievements)o.achievements=o.achievements.filter(a=>a.title!=="Add telecom or industry internship");
  A.store.set(KEY,JSON.stringify(A.shape(A.base,o))); } }catch(e){}
A.load();
A.fit = (cv) => {               // crisp canvas at its CSS size
  const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio||1,2);
  const w = Math.max(1,Math.round(r.width)), h = Math.max(1,Math.round(r.height));
  if(cv.width!==w*dpr||cv.height!==h*dpr){cv.width=w*dpr;cv.height=h*dpr}
  const g = cv.getContext("2d"); g.setTransform(dpr,0,0,dpr,0,0); g.clearRect(0,0,w,h);
  return [g,w,h];
};
A.rng = seed => () => (seed = (seed*16807) % 2147483647) / 2147483647;
A.gauss = r => Math.sqrt(-2*Math.log(r()||1e-9))*Math.cos(2*Math.PI*r());

/* placeholder plates: drawn, clearly marked, replaced by uploads */
A.plate = (i,cat) => {
  const c=document.createElement("canvas"); c.width=600; c.height=[760,600,820,780,500,700][i%6];
  const g=c.getContext("2d"), r=A.rng(97+i*131), W=c.width, H=c.height;
  g.fillStyle="#111112"; g.fillRect(0,0,W,H);
  if(cat==="Poster"){ g.fillStyle="#e8e8e8"; g.font="700 150px 'Space Grotesk',sans-serif";
    ["FORM","VOID","LINE","TONE"].forEach((t,k)=>{g.globalAlpha=1-k*.22; g.fillText(t,30,190+k*150)}); g.globalAlpha=1; g.fillRect(30,H-70,W-60,2);
  } else if(cat==="Motion"){ for(let k=0;k<26;k++){g.strokeStyle=`rgba(230,230,230,${k/30})`;g.lineWidth=1.5;g.beginPath();g.ellipse(W/2,H/2,60+k*8,30+k*3,k*.12,0,7);g.stroke()}
  } else {
    /* tonal studies built from hatching: a profile bust for charcoal, a still life otherwise */
    g.fillStyle="#1a1a1b"; g.fillRect(34,34,W-68,H-100);
    const hatch=(shape,n,light)=>{g.save();g.beginPath();shape();g.clip();
      const gr=g.createLinearGradient(W*.25,H*.2,W*.75,H*.75);gr.addColorStop(0,light);gr.addColorStop(1,"#1b1b1c");g.fillStyle=gr;g.fillRect(0,0,W,H);
      for(let k=0;k<n;k++){const x=r()*W,y=r()*H,l=10+r()*30,v=r()<.5?20:235;g.strokeStyle=`rgba(${v},${v},${v},${.05+r()*.16})`;g.lineWidth=.6+r()*1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+l*.6,y-l*.8);g.stroke()}g.restore()};
    const u=Math.min(W/600,(H-60)/700), P=(x,y)=>[W/2+(x-300)*u,H*.47+(y-350)*u];
    const M=p=>g.moveTo(...P(...p)), C=(a,b,c)=>g.bezierCurveTo(...P(...a),...P(...b),...P(...c)), L=p=>g.lineTo(...P(...p));
    if(cat==="Charcoal"){
      hatch(()=>{M([190,640]);C([200,540],[270,540],[262,455]);C([180,400],[150,250],[215,165]);C([285,75],[430,110],[425,240]);L([430,275]);L([468,345]);L([434,356]);L([438,385]);L([424,398]);L([434,416]);C([428,470],[390,470],[352,462]);C([345,540],[440,545],[490,640]);g.closePath()},1900,"#e2e2e2");
      hatch(()=>{M([262,455]);C([180,400],[150,250],[215,165]);C([285,75],[430,110],[425,240]);C([370,170],[300,200],[300,300]);C([300,370],[290,420],[262,455])},900,"#4a4a4c");
    } else {
      hatch(()=>{M([80,520]);L([250,470]);L([250,270]);L([80,310]);g.closePath()},500,"#d0d0d0");
      hatch(()=>{M([250,470]);L([350,520]);L([350,320]);L([250,270]);g.closePath()},400,"#66666a");
      hatch(()=>g.arc(...P(400,440),110*u,0,7),900,"#efefef");
      hatch(()=>{M([260,590]);L([350,330]);L([440,590]);C([420,620],[280,620],[260,590])},700,"#bcbcbc");
    }
  }
  g.fillStyle="rgba(245,245,245,.6)"; g.font="500 17px 'JetBrains Mono',monospace"; g.fillText("PLACEHOLDER PLATE",24,H-28);
  return c;
};
})();
