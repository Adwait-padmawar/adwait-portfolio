(()=>{
const A=ADWAIT,{$,$$,esc}=A;
const get=path=>path.split(".").reduce((o,k)=>o?.[k],A.data);
const tabs=(el,list,active,fn)=>{el.innerHTML=list.map(c=>`<button type="button" class="btn sm" aria-pressed="${c===active}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  el.onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;$$("[data-c]",el).forEach(x=>x.setAttribute("aria-pressed",x===b));fn(b.dataset.c)}};
const picture=(src,i,cat,alt)=>{if(A.img(src)){const m=new Image();m.src=src;m.alt=alt;m.loading="lazy";return m}const c=A.plate(i,cat);c.setAttribute("role","img");c.setAttribute("aria-label",alt+" (placeholder)");return c};

/* 01 art */
const lb=$("#lightbox"), xh=$(".xh"); let artCat="All", shown=[], at=0;
function art(){
  const cats=["All",...new Set(A.data.art.map(a=>a.category).filter(Boolean))];
  if(!cats.includes(artCat))artCat="All";
  const draw=()=>{const box=$("#plates");box.innerHTML="";shown=A.data.art.map((a,i)=>({a,i})).filter(o=>artCat==="All"||o.a.category===artCat);
    shown.forEach(({a,i},n)=>{const b=document.createElement("button");b.type="button";b.className="plate";
      b.innerHTML=`<div class="frame"></div><div class="cap"><b>${esc(a.title)}</b><span class="mono">${esc(a.category)}</span></div>`;
      b.firstChild.append(picture(a.image,i,a.category,a.title));b.onclick=()=>view(n);box.append(b)});
    if(!shown.length)box.innerHTML='<p class="note">No plates yet. Add one in the archive editor.</p>'};
  tabs($("#artTabs"),cats,artCat,c=>{artCat=c;draw()});draw();
}
function view(n){
  at=(n+shown.length)%shown.length;const{a,i}=shown[at];
  lb.innerHTML=`<div class="lb"><figure></figure><aside><span class="mono">Plate ${at+1} of ${shown.length}</span><h3 style="font-size:28px">${esc(a.title)}</h3>
   <dl class="kv"><dt>Medium</dt><dd>${esc(a.medium)}</dd><dt>Size</dt><dd>${esc(a.dimensions)}</dd><dt>Series</dt><dd>${esc(a.category)}</dd></dl>
   <p class="serif" style="font-size:21px">${esc(a.notes)}</p><div class="row"><button class="btn sm" type="button" data-n="-1">← Prev</button><button class="btn sm" type="button" data-n="1">Next →</button><button class="btn sm" type="button" data-n="0">Close</button></div></aside></div>`;
  $("figure",lb).append(picture(a.image,i,a.category,a.title));
  if(!lb.open){lb.showModal()} lb.append(xh);
}
lb.addEventListener("click",e=>{const b=e.target.closest("[data-n]");if(e.target===lb||b&&b.dataset.n==="0")lb.close();else if(b)view(at+ +b.dataset.n)});
lb.addEventListener("keydown",e=>{if(e.key==="ArrowRight")view(at+1);if(e.key==="ArrowLeft")view(at-1)});
lb.addEventListener("close",()=>document.body.append(xh));

/* 02 sport */
function sports(){
  const s=A.data.sports;
  $("#disciplines").innerHTML=s.disciplines.map(d=>`<div class="entry"><div class="mono">${esc(d.cadence)}</div><h3>${esc(d.title)}</h3><p>${esc(d.text)}</p></div>`).join("");
  $("#bench").innerHTML=s.benchmarks.map(b=>`<div><b>${esc(b.value)}</b><span class="mono">${esc(b.label)}</span></div>`).join("");
}
$("#ticks").innerHTML=Array.from({length:60},(_,i)=>`<line x1="100" y1="10" x2="100" y2="${i%5?15:21}" stroke="${i%5?"#777a80":"#d6d6d6"}" transform="rotate(${i*6} 100 100)"/>`).join("");
let on=false,t0=0,acc=0,laps=[];
const now=()=>acc+(on?performance.now()-t0:0);
const fmt=ms=>`${String(Math.floor(ms/60000)).padStart(2,"0")}:${String(Math.floor(ms/1000)%60).padStart(2,"0")}.${String(Math.floor(ms/10)%100).padStart(2,"0")}`;
const tick=()=>{$("#clock").textContent=fmt(now());$("#hand").setAttribute("transform",`rotate(${now()/1000*6} 100 100)`);if(on)requestAnimationFrame(tick)};
$("#cGo").onclick=e=>{if(on){acc=now();on=false}else{t0=performance.now();on=true}e.target.textContent=on?"Stop":"Start";tick()};
$("#cLap").onclick=()=>{if(!on)return;laps.unshift(fmt(now()));$("#laps").innerHTML=laps.map((l,i)=>`<div>Lap ${laps.length-i} · ${l}</div>`).join("")};
$("#cReset").onclick=()=>{on=false;acc=0;laps=[];$("#laps").innerHTML="";$("#cGo").textContent="Start";tick()};

/* stacks */
function inspector(el,group,item){
  el.innerHTML=`<div class="row" style="justify-content:space-between"><span class="mono">${esc(group)}</span><button type="button" class="btn sm" data-x>Close</button></div><h3>${esc(item.name)}</h3><p class="serif">${esc(item.note)}</p>${item.pins?`<div class="pinout">${String(item.pins).split("|").map(p=>esc(p.trim())).join("<br>")}</div>`:""}`;
  $("[data-x]",el).hidden=innerWidth>900;
}
function wire(root,info,data,first){
  const select=(b,open)=>{const[g,i]=b.dataset.k.split(".").map(Number);$$("[data-k]",root).forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});
    inspector(info,data[g].group,data[g].items[i]);info.classList.toggle("show",open)};
  root.onclick=e=>{const b=e.target.closest("[data-k]");if(b)select(b,true)};
  root.onpointerover=e=>{const b=e.target.closest("[data-k]");if(b&&e.pointerType==="mouse")select(b,false)};
  info.onclick=e=>{if(e.target.closest("[data-x]"))info.classList.remove("show")};
  const b=$(`[data-k="${first}"]`,root)||$("[data-k]",root);if(b)select(b,false);else info.innerHTML="";
}
function software(){
  const root=$("#soft");
  root.innerHTML=A.data.software.map((g,a)=>`<div class="module"><h3>${esc(g.group)}</h3><div class="nodes">${g.items.map((s,i)=>`<button type="button" class="node" data-k="${a}.${i}">${esc(s.name)}</button>`).join("")}</div></div>`).join("");
  wire(root,$("#softInfo"),A.data.software,"0.1");
}
function board(){
  const root=$("#board");
  root.innerHTML='<svg class="traces" aria-hidden="true"></svg>'+A.data.electronics.map((g,a)=>`<div class="zone"><span class="mono">${esc(g.group)}</span><div class="chips">${g.items.map((s,i)=>`<button type="button" class="chip" data-k="${a}.${i}">${esc(s.name)}<i></i></button>`).join("")}</div></div>`).join("");
  wire(root,$("#hardInfo"),A.data.electronics,"0.0");traces();
}
function traces(){
  const root=$("#board"),svg=$("svg.traces",root);if(!svg)return;const r=root.getBoundingClientRect();let h="",n=0,last=0,first=0;
  $$(".chip",root).forEach(c=>{const b=c.getBoundingClientRect(),x=b.left-r.left+b.width/2,y=b.top-r.top,bus=y-13;first=first||bus;last=bus;
    const d=`M12 ${bus} H${x-8} L${x} ${bus+7} V${y}`;h+=`<path d="${d}"/>`;if(n++%4===0)h+=`<path class="pulse" style="animation-delay:-${(n%7)*.6}s" d="${d}"/>`});
  svg.innerHTML=`<path d="M12 ${first} V${last}"/>`+h;
}
new ResizeObserver(()=>requestAnimationFrame(traces)).observe($("#board"));
const hideSheet=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)$(".inspect",e.target).classList.remove("show")}));
$$("#stack,#electronics").forEach(s=>hideSheet.observe(s));

/* logic analyzer: real framing for one byte */
const bit=(v,n)=>Array.from({length:n},(_,i)=>(v>>(n-1-i))&1);
function frames(proto,c){
  if(proto==="UART"){const d=bit(c,8).reverse();return{note:`8N1: idle high, start bit low, 8 data bits least significant first, stop bit high.`,rows:[["TX",[1,1,0,...d,1,1,1]]]}}
  if(proto==="SPI"){const cs=[1],sck=[0],mo=[0];bit(c,8).forEach(b=>{cs.push(0,0);sck.push(0,1);mo.push(b,b)});cs.push(1);sck.push(0);mo.push(0);return{note:"Mode 0, most significant bit first. Data is sampled on each rising clock edge.",rows:[["CS",cs],["SCK",sck],["MOSI",mo]]}}
  if(proto==="I2C"){const bits=[...bit(0x3C,7),0,0,...bit(c,8),0];const scl=[1,1],sda=[1,0];bits.forEach(b=>{scl.push(0,1);sda.push(b,b)});scl.push(0,1,1);sda.push(0,0,1);return{note:"Write to address 0x3C: start, 7 address bits, write bit, ACK, data byte, ACK, stop.",rows:[["SCL",scl],["SDA",sda]]}}
  const raw=[0,...bit(0x123,11),0,0,0,...bit(1,4),...bit(c,8)];let crc=0;raw.forEach(b=>{const nx=b^((crc>>14)&1);crc=(crc<<1)&0x7fff;if(nx)crc^=0x4599});
  const out=[];let run=0,prev=-1,st=0;[...raw,...bit(crc,15)].forEach(b=>{out.push(b);run=b===prev?run+1:1;prev=b;if(run===5){prev=1-b;out.push(prev);run=1;st++}});
  return{note:`Standard frame, ID 0x123, 1 data byte, CRC-15 0x${crc.toString(16).toUpperCase().padStart(4,"0")}, ${st} stuff bit${st===1?"":"s"}. 0 is dominant; the ACK slot is shown as driven by a receiver.`,rows:[["BUS",[1,1,...out,1,0,1,1,1,1,1,1,1,1]]]};
}
let proto="UART";
function bus(){
  let c=($("#busChar").value||"A").charCodeAt(0);if(c>255)c=63;
  const f=frames(proto,c),[g,w,h]=A.fit($("#bus")),rh=h/f.rows.length;
  g.font="11px 'JetBrains Mono',monospace";
  f.rows.forEach(([name,s],r)=>{const lo=r*rh+rh*.82,hi=r*rh+rh*.2,dx=(w-48)/s.length;g.fillStyle="#777a80";g.fillText(name,0,(lo+hi)/2+4);
    g.strokeStyle=r===f.rows.length-1?"#9a9ca2":"#ffffff";g.lineWidth=1.5;g.beginPath();s.forEach((v,i)=>{const x=44+i*dx,y=v?hi:lo;i?g.lineTo(x,y):g.moveTo(x,y);g.lineTo(x+dx,y)});g.stroke()});
  $("#busNote").textContent=`'${String.fromCharCode(c)}' = 0x${c.toString(16).toUpperCase().padStart(2,"0")}. ${f.note}`;
}
tabs($("#busTabs"),["UART","SPI","I2C","CAN"],proto,p=>{proto=p;bus()});
$("#busChar").oninput=bus; new ResizeObserver(bus).observe($("#bus"));

/* 8x8 matrix */
const rows=[0x18,0x24,0x42,0x42,0x7E,0x42,0x42,0x00];
const mx=$("#matrix");
const hex=()=>$("#mxOut").textContent=`const uint8_t glyph[8] = {${rows.map(r=>"0x"+r.toString(16).toUpperCase().padStart(2,"0")).join(", ")}};`;
const paintMx=()=>{mx.innerHTML="";for(let y=0;y<8;y++)for(let x=0;x<8;x++){const b=document.createElement("button");b.type="button";b.setAttribute("aria-label",`Pixel row ${y+1} column ${x+1}`);b.setAttribute("aria-pressed",!!(rows[y]&(128>>x)));b.onclick=()=>{rows[y]^=128>>x;b.setAttribute("aria-pressed",!!(rows[y]&(128>>x)));hex()};mx.append(b)}hex()};
paintMx();
$("#mxClear").onclick=()=>{rows.fill(0);paintMx()};
A.copy=async(text,btn,fallbackEl)=>{try{await navigator.clipboard.writeText(text);if(btn){const o=btn.textContent;btn.textContent="Copied";setTimeout(()=>btn.textContent=o,1400)}return true}
  catch(e){if(fallbackEl){const r=document.createRange();r.selectNodeContents(fallbackEl);const s=getSelection();s.removeAllRanges();s.addRange(r)}if(btn)btn.textContent="Select + copy";return false}};
$("#mxCopy").onclick=e=>A.copy($("#mxOut").textContent,e.target,$("#mxOut"));

/* projects */
let pCat="All";
function visual(cat,i){
  const c=document.createElement("canvas");c.width=600;c.height=380;const g=c.getContext("2d"),r=A.rng(31+i*77);
  g.fillStyle="#0d0d0e";g.fillRect(0,0,600,380);
  if(cat.startsWith("Hardware")){g.lineWidth=2;for(let k=0;k<22;k++){g.strokeStyle=k%5?"#3a3b3f":"#ffffff";let x=r()*600,y=r()*380;g.beginPath();g.moveTo(x,y);const x2=x+(r()-.5)*260;g.lineTo(x2,y);g.lineTo(x2+40,y+40);g.stroke();g.strokeRect(x-4,y-4,8,8)}g.fillStyle="#1c1c1e";g.fillRect(220,130,160,120);g.strokeStyle="#d6d6d6";g.strokeRect(220,130,160,120)}
  else if(cat.startsWith("Art"))return A.plate(i,"Graphite");
  else{for(let k=0;k<5;k++){g.strokeStyle=k?"#4a4c52":"#d6d6d6";g.lineWidth=k?1:2;let y=250;g.beginPath();g.moveTo(0,y);for(let x=8;x<=600;x+=8){y+=(r()-.53)*22;y=Math.max(30,Math.min(350,y));g.lineTo(x,y)}g.stroke()}}
  g.fillStyle="#777a80";g.font="500 14px 'JetBrains Mono',monospace";g.fillText("ILLUSTRATION · REPLACE WITH YOUR OWN",20,360);return c;
}
function projects(){
  const cats=["All",...new Set(A.data.projects.map(p=>p.category).filter(Boolean))];
  if(!cats.includes(pCat))pCat="All";
  const draw=()=>{const box=$("#projList");box.innerHTML="";
    A.data.projects.forEach((p,i)=>{if(pCat!=="All"&&p.category!==pCat)return;
      const d=document.createElement("article");d.className="proj";d.dataset.i=i;
      d.innerHTML=`<button type="button" aria-expanded="false"><span class="mono">${esc(p.year)}</span><h3>${esc(p.title)} ${p.template?'<span class="badge">Draft</span>':""}</h3><span class="mono">${esc(p.category)}</span><span class="x" aria-hidden="true">+</span></button><div class="case" hidden></div>`;
      const btn=d.firstChild,body=d.lastChild;
      btn.onclick=()=>{const open=body.hidden;body.hidden=!open;d.classList.toggle("open",open);btn.setAttribute("aria-expanded",open);
        if(open&&!body.children.length){const tags=String(p.tags).split(",").map(t=>t.trim()).filter(Boolean);
          body.innerHTML=`<div class="vis"></div><div>${[["Problem & objective",p.problem],["System architecture & my contribution",p.architecture],["Engineering / creative process",p.process],["Results & outcomes",p.results]].map(([h,t])=>`<div class="blk"><h4>${h}</h4><p>${esc(t)}</p></div>`).join("")}
          <div class="row">${tags.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div><div class="row" style="margin-top:16px">${[["Live",p.live],["GitHub",p.github]].filter(l=>A.url(l[1])).map(([n,u])=>`<a class="btn sm" href="${esc(u)}" target="_blank" rel="noopener">${n} ↗</a>`).join("")}</div></div>`;
          $(".vis",body).replaceWith(A.visual(p,i))}};
      box.append(d)});
    if(!box.children.length)box.innerHTML='<p class="note">Nothing in this category yet. Add a project in the archive editor.</p>'};
  tabs($("#projTabs"),cats,pCat,c=>{pCat=c;draw()});draw();
}

A.visual=(p,i)=>{if(A.img(p.image))return picture(p.image,i,"",p.title);const c=visual(p.category,i);c.setAttribute("aria-hidden","true");return c};
A.showProject=i=>{const all=$('#projTabs [data-c="All"]');all&&all.click();const el=$(`.proj[data-i="${i}"]`);if(!el)return;const b=el.firstChild;if(b.getAttribute("aria-expanded")!=="true")b.click();el.classList.remove("rv","rv-in");el.scrollIntoView({block:"start"});b.focus({preventScroll:true})};
function internships(){
  $("#internList").innerHTML=A.data.internships.map((n,i)=>`<article class="intern"><div class="mono">${esc(n.organisation)} · ${esc(n.period)}</div><h3>${esc(n.domain)}</h3><p class="serif">${esc(n.summary)}</p><div class="row">${String(n.areas).split(",").map(t=>`<span class="tag">${esc(t.trim())}</span>`).join("")}</div><p><span class="mono">Work · </span>${esc(n.work)}</p><p><span class="mono">Outcome · </span>${esc(n.outcome)}</p></article>`).join("");
}

/* timeline, ledger, about */
function leadership(){$("#tl").innerHTML=A.data.leadership.map(l=>`<article><span class="mono">${esc(l.period)}</span><div><h3>${esc(l.role)}</h3><div class="org">${esc(l.organisation)}</div><p>${esc(l.text)}</p><p class="out"><span class="mono">Outcome · </span>${esc(l.outcome)}</p></div></article>`).join("")}
let aCat="All";
function achievements(){
  const cats=["All",...new Set(["Engineering & Hackathon","National Sports","Telecom & Industry","Creative & Cultural",...A.data.achievements.map(a=>a.category).filter(Boolean)])];
  if(!cats.includes(aCat))aCat="All";
  const draw=()=>{const box=$("#achList");box.innerHTML="";
    [...A.data.achievements].sort((a,b)=>String(b.date).localeCompare(String(a.date))).filter(a=>aCat==="All"||a.category===aCat).forEach(a=>{
      const d=document.createElement("div");d.className="led";
      d.innerHTML=`<button type="button" aria-expanded="false"><span class="mono">${esc(a.date)}</span><b>${esc(a.title)}</b><span class="mono">${esc(a.category)}</span></button><div class="body" hidden><p>${esc(a.description)}</p>${A.img(a.image)?`<img src="${esc(a.image)}" alt="Certificate or photo for ${esc(a.title)}">`:'<div class="proof mono">Certificate / photo not added yet</div>'}</div>`;
      d.firstChild.onclick=()=>{const b=d.lastChild;b.hidden=!b.hidden;d.firstChild.setAttribute("aria-expanded",!b.hidden)};box.append(d)});
    if(!box.children.length)box.innerHTML='<p class="note">No entries in this category yet.</p>'};
  tabs($("#achTabs"),cats,aCat,c=>{aCat=c;draw()});draw();
}

/* contact */
function contact(){
  const c=A.data.contact;
  $("#chans").innerHTML=[["Email",c.email],["GitHub",c.github],["LinkedIn",c.linkedin],["Instagram",c.instagram]].map(([n,v])=>{
    const u=A.url(v);return `<div class="chan"><span class="mono">${n}</span><span>${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(v.replace(/^https?:\/\/(www\.)?/,""))}</a>`:v?esc(v):'<span class="note">Add in Edit Archive</span>'}</span>${v?`<button type="button" class="btn sm" data-copy="${esc(v)}">Copy</button>`:"<span></span>"}</div>`}).join("");
  $("#mSend").textContent=c.formEndpoint?"Send message":"Prepare message";$("#mMail").hidden=true;
}
$("#chans").onclick=e=>{const b=e.target.closest("[data-copy]");if(b)A.copy(b.dataset.copy,b,b.previousElementSibling)};
$("#msgForm").onsubmit=async e=>{
  e.preventDefault();const f=e.target,st=$("#mStatus"),c=A.data.contact;
  if(!f.checkValidity()){st.textContent="Add your name, a valid email and a message.";return}
  const name=$("#mName").value,from=$("#mFrom").value,text=$("#mText").value,body=`${text}\n\n${name}\n${from}`;
  if(A.url(c.formEndpoint)){st.textContent="Sending…";
    try{const r=await fetch(c.formEndpoint,{method:"POST",headers:{Accept:"application/json"},body:new FormData(f)});if(!r.ok)throw 0;st.textContent="Message sent.";f.reset()}
    catch(err){st.textContent="It did not send. Copy your message and email it directly."}return}
  const ok=await A.copy(body);
  st.textContent=(ok?"Message copied. ":"Copy your message from the box above. ")+(c.email?`Send it to ${c.email}.`:"No email address is set yet.")+" Nothing has been sent from this page.";
  if(c.email){const m=$("#mMail");m.href=`mailto:${encodeURIComponent(c.email).replace("%40","@")}?subject=${encodeURIComponent("Hello from "+name)}&body=${encodeURIComponent(body)}`;m.hidden=false}
};

A.renderSections=()=>{
  $$("[data-t]").forEach(el=>el.textContent=get(el.dataset.t)??"");
  art();sports();software();board();projects();internships();leadership();achievements();contact();
  $("#caps").innerHTML=A.data.about.capabilities.map(x=>`<li>${esc(x)}</li>`).join("");
  $("#fronts").innerHTML=A.data.about.frontiers.map(x=>`<li>${esc(x)}</li>`).join("");
};
})();
