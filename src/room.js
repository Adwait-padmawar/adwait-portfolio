(()=>{
const A=ADWAIT, {$,$$,esc}=A;
const stage=$("#stage"), cv=$("#room"), drawer=$("#drawer"), studio=$("#studio");
let api=null, current=null, lastFocus=null;

const info = id => A.data.room.find(r=>r.id===id);
const WINGS=["sports","finance","music"];
const home_=()=>{const w=$(".wing",drawer);if(w){const n=w.firstElementChild;if(n){$("#wings").append(n);if(n.id==="w-music")A.stopSound&&A.stopSound()}}};
function panel(id,s){
  if(id==="internships") return A.data.internships.map(n=>`<div class="mini"><div class="mono">${esc(n.organisation)} · ${esc(n.period)}</div><h4>${esc(n.domain)}</h4><p>${esc(n.summary)}</p><div class="row">${String(n.areas).split(",").map(t=>`<span class="tag">${esc(t.trim())}</span>`).join("")}</div></div>`).join("");
  if(id==="projects") return `<div class="plist">${A.data.projects.map((p,i)=>`<button type="button" data-pr="${i}" aria-pressed="false">${esc(p.title)}</button>`).join("")}</div><div id="prView"></div>`;
  return "";
}
function preview(i){
  const p=A.data.projects[i],box=$("#prView");if(!p||!box)return;
  $$("[data-pr]",drawer).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.pr===i));
  box.innerHTML=`<div class="mini"><div class="mono">${esc(p.category)}</div><p>${esc(p.problem)}</p><button type="button" class="btn solid" data-case="${i}">Open case study →</button></div>`;
  box.firstChild.prepend(A.visual(p,i));api&&api.pick(i);
}
function openDrawer(id){
  const s=info(id); if(!s) return;
  if(!current) lastFocus=document.activeElement; current=id; home_();
  const wing=WINGS.includes(id), hasCv=!wing&&id!=="projects";
  drawer.classList.toggle("wide",wing);drawer.style.setProperty("--c",A.ACCENT[id]);
  drawer.innerHTML=`<div class="row" style="justify-content:space-between"><span class="mono">${esc(s.wing)}</span><button class="btn sm" type="button" data-close>Close ✕</button></div>
   <h3>${esc(s.title)}</h3><img class="print" src="${A.scene({systems:"tower",hardware:"lens",art:"paper",music:"vinyl",sports:"track",finance:"library",internships:"tower",projects:"lens"}[id])}" alt="">${hasCv?'<canvas id="hudCv" aria-hidden="true"></canvas>':""}<p style="color:var(--mute)">${esc(s.text)}</p>
   <div class="mono" style="color:var(--silver)">${esc(s.tags)}</div>${wing?'<div class="wing"></div>':panel(id,s)}${!wing&&document.getElementById(s.target)?`<a class="btn solid" href="#${esc(s.target)}">${id==="art"?"Open the gallery":"See it on the page"} →</a>`:""}`;
  if(wing) $(".wing",drawer).append($("#w-"+id));
  drawer.scrollTop=0;drawer.classList.add("open"); $("[data-close]",drawer).focus({preventScroll:true});
  api && api.focus(id);
  if(id==="projects") preview(0);
}
function closeDrawer(){ if(!current) return; current=null; drawer.classList.remove("open"); home_(); api&&api.focus(null); lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true}); }
drawer.addEventListener("click",e=>{
  if(e.target.closest("[data-close]")) return closeDrawer();
  const p=e.target.closest("[data-pr]"); if(p) return preview(+p.dataset.pr);
  const c=e.target.closest("[data-case]"); if(c){const i=+c.dataset.case;closeDrawer();A.showProject(i)}
});
addEventListener("keydown",e=>{ if(e.key==="Escape") closeDrawer(); });

/* live telemetry drawn into screens and the HUD */
function paint(id,g,w,h,t){
  g.fillStyle="#060707"; g.fillRect(0,0,w,h); g.lineWidth=Math.max(1,w/300);
  const line=(fn,col)=>{g.strokeStyle=col;g.beginPath();for(let x=0;x<=w;x+=3){const y=fn(x);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()};
  const fs=Math.round(h/13); g.font=`${fs}px 'JetBrains Mono',monospace`;
  if(id==="systems"){
    const rows=["$ ./matching_engine --pin 2","[rx] feed seq ok","[book] bid/ask updated","[risk] limits checked","[tx] order routed","$ perf stat -e cycles","[sim] p99 sampled","[log] heartbeat"];
    const off=Math.floor(t*3);
    for(let i=0;i<10;i++){g.fillStyle=["#38bdf8","#34d399","#a78bfa","#fbbf24"][(i+off)%4];g.globalAlpha=.35+i/15;g.fillText(rows[(i+off)%rows.length],w*.04,(i+1)*h/11)}
    g.globalAlpha=1;
  } else if(id==="risk"){
    for(let i=0;i<6;i++)for(let j=0;j<4;j++){const v=(Math.sin(i*2.1+j*1.3+t*.7)+1)/2;g.fillStyle=`hsla(${48-v*48},95%,58%,${.25+v*.7})`;g.fillRect(w*.04+i*w*.154,h*.55+j*h*.105,w*.144,h*.095)}
    line(x=>h*.27-Math.exp(-((x/w-.3)**2)*40)*h*.16+Math.sin(x*.09+t*4)*h*.015,"#38bdf8");
    g.fillStyle="#cbd5e1";g.fillText("LATENCY (sim) / RISK MATRIX",w*.04,h*.08);
  } else if(id==="hardware"){
    g.strokeStyle="#12382c";for(let i=1;i<10;i++){g.beginPath();g.moveTo(i*w/10,0);g.lineTo(i*w/10,h);g.moveTo(0,i*h/10);g.lineTo(w,i*h/10);g.stroke()}
    line(x=>h*.3+(Math.sin(x/w*19+t*5)>0?-1:1)*h*.13,"#34d399");
    line(x=>h*.72+Math.sin(x/w*26-t*4)*h*.14,"#fbbf24");
  } else if(id==="music"){
    const n=40,an=A.audio&&A.audio.level();
    for(let i=0;i<n;i++){const v=an?an[i*3]/255:(Math.sin(i*.55+t*2.4)*Math.sin(i*.21-t)+1)/2.6;g.fillStyle=`hsl(${190+i*4},90%,65%)`;g.fillRect(i*w/n+1,h/2-v*h*.42,w/n-2,v*h*.84+2)}
  } else if(id==="finance"){
    for(let i=0;i<14;i++){const d=(Math.abs(i-6.5))/7,v=d*.8+Math.sin(i*3+t*2)*.08+.12;g.fillStyle=i<7?"rgba(52,211,153,.85)":"rgba(251,113,133,.85)";g.fillRect(i*w/14+2,h-v*h*.6,w/14-4,v*h*.6)}
    line(x=>h*.36-Math.sqrt(x/w)*h*.24,"#fbbf24");
    for(let i=0;i<60;i++){g.fillStyle="#38bdf8";const x=(i*47%97)/97*w;g.fillRect(x,h*.4-Math.sqrt(x/w)*h*.24+(i*31%23)/23*h*.14,2,2)}
  } else if(id==="art"){
    if(!paint.art){const c=A.plate(0,"Charcoal"),x=c.getContext("2d"),gr=x.createLinearGradient(0,0,c.width,c.height);[[0,"#22d3ee"],[.4,"#818cf8"],[.65,"#f472b6"],[1,"#fbbf24"]].forEach(p=>gr.addColorStop(...p));x.globalCompositeOperation="color";x.fillStyle=gr;x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation="overlay";x.globalAlpha=.55;x.fillRect(0,0,c.width,c.height);paint.art=c}
    g.drawImage(paint.art,0,0,w,h);
  } else if(id==="internships"){
    const rows=["STM-1  FRAME 125us   OK","OTN    FEC           ON","MPLS   LABEL SWITCH  UP","FIBER  1550nm        LIT","CAN    ID 0x123      ACK","I2C    0x3C          ACK","SPI    MODE 0        OK","RELAY  CH 01-32      READY"];
    const off=Math.floor(t*1.6);for(let i=0;i<8;i++){g.fillStyle=i===(off%8)?"#fff":["#fb7185","#38bdf8","#fbbf24","#34d399"][i%4];g.fillText(rows[i],w*.04,(i+1)*h/9.4)}
  } else if(id==="projects"){
    g.fillStyle="#0b2a63";g.fillRect(0,0,w,h);g.strokeStyle="#1d4b9b";for(let i=1;i<14;i++){g.beginPath();g.moveTo(i*w/14,0);g.lineTo(i*w/14,h);g.moveTo(0,i*h/9);g.lineTo(w,i*h/9);g.stroke()}
    g.strokeStyle="#e8e8e8";g.strokeRect(w*.08,h*.18,w*.24,h*.5);g.beginPath();g.arc(w*.55,h*.45,h*.22,0,7);g.stroke();g.strokeRect(w*.7,h*.3,w*.22,h*.3);
    g.beginPath();g.moveTo(w*.32,h*.45);g.lineTo(w*.43,h*.45);g.moveTo(w*.67,h*.45);g.lineTo(w*.7,h*.45);g.stroke();g.fillStyle="#e8e8e8";g.fillText("BLUEPRINT / REV A",w*.08,h*.86);
  } else if(id==="sports"){
    g.fillStyle="#14603f";g.fillRect(w*.1,h*.12,w*.8,h*.76);g.strokeStyle="#e8fbe0";g.strokeRect(w*.1,h*.12,w*.8,h*.76);g.beginPath();g.moveTo(w/2,h*.12);g.lineTo(w/2,h*.88);g.moveTo(w*.1,h/2);g.lineTo(w*.9,h/2);g.stroke();
    const p=(t*.6)%2, k=p<1?p:2-p;g.fillStyle="#fb923c";g.beginPath();g.arc(w*(.14+k*.72),h*(.62-Math.sin(k*Math.PI)*.4),h*.035,0,7);g.fill();
  }
}

function build(){
  const T=THREE;
  const renderer=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:"high-performance"});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<700?1.5:1.75));
  renderer.outputEncoding=T.sRGBEncoding; renderer.toneMapping=T.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15;
  renderer.shadowMap.enabled=innerWidth>=700; renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.physicallyCorrectLights=false;
  const scene=new T.Scene(); scene.background=new T.Color(0x06050f); scene.fog=new T.Fog(0x06050f,34,62);
  const camera=new T.PerspectiveCamera(36,1,.1,120);

  /* studio softboxes baked into an environment map so chrome has something to reflect */
  const env=new T.Scene(); env.background=new T.Color(0x0b0b0c);
  [[0,9,0,8,8,3],[-9,3,2,1,7,2],[9,4,-2,2,5,1.4],[0,3,10,9,2,.8],[2,2,-10,3,6,1]].forEach(([x,y,z,w,h,i])=>{
    const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(x<0?i*.45:i,x>0?i*.6:i*.9,i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)});
  const pm=new T.PMREMGenerator(renderer); scene.environment=pm.fromScene(env,.03).texture; pm.dispose();

  const std=(color,metalness,roughness,extra)=>new T.MeshStandardMaterial(Object.assign({color,metalness,roughness},extra));
  const chrome=std(0xd6d6d6,1,.16), steel=std(0x777a80,.95,.34), graphite=std(0x1c1c1e,.55,.42), black=std(0x0b0b0c,.6,.22),
        wall=std(0x1b1d3a,.15,.85,{envMapIntensity:.3}), copper=std(0xe9a15a,1,.26,{emissive:0x3a1e08}), paper=std(0xcfccc4,0,.9);
  const glow=c=>new T.MeshBasicMaterial({color:c,toneMapped:false});
  const screens=[];
  const screen=(id,w,h,pw=384)=>{const c=document.createElement("canvas");c.width=pw;c.height=Math.round(pw*h/w);
    const tex=new T.CanvasTexture(c);tex.encoding=T.sRGBEncoding;tex.anisotropy=4;const g=c.getContext("2d");
    screens.push({id,g,c,tex});return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,toneMapped:false}))};
  const add=(p,geo,mat,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
  const box=(p,w,h,d,mat,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),mat,x,y,z);
  const cyl=(p,r1,r2,h,mat,x,y,z,s=24)=>add(p,new T.CylinderGeometry(r1,r2,h,s),mat,x,y,z);
  const table=(p,w,d,h,top)=>{box(p,w,.09,d,top,0,h,0);[-1,1].forEach(a=>[-1,1].forEach(b=>box(p,.07,h,.07,chrome,a*(w/2-.12),h/2,b*(d/2-.12))))};

  /* shell: floor, two walls, chrome trims, floor grid */
  const floor=add(scene,new T.PlaneGeometry(18,14),std(0x17131f,.55,.4,{envMapIntensity:.55})); floor.rotation.x=-Math.PI/2; floor.castShadow=false;
  const grid=new T.GridHelper(18,18,0x3d3568,0x262244); grid.position.y=.004; grid.scale.z=14/18; scene.add(grid);
  box(scene,18,6,.2,wall,0,3,-7.1); box(scene,.2,6,14,wall,-9.1,3,0);
  [[18,.03,.03,0,.12,-6.98],[18,.02,.03,0,5.6,-6.98],[.03,.03,14,-8.98,.12,0],[.03,.02,14,-8.98,5.6,0],[.04,6,.04,-8.98,3,-6.98]].forEach(a=>box(scene,a[0],a[1],a[2],chrome,a[3],a[4],a[5]));
  for(let x=-6;x<=6;x+=3) box(scene,.012,5.4,.02,steel,x,2.85,-6.98);
  const word=document.createElement("canvas");word.width=1024;word.height=200;
  const wt=new T.CanvasTexture(word);wt.encoding=T.sRGBEncoding;
  const drawWord=()=>{const g=word.getContext("2d");g.clearRect(0,0,1024,200);g.fillStyle="#d6d6d6";g.font="700 170px 'Space Grotesk',sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(A.data.identity.name,512,105,1000);wt.needsUpdate=true};
  drawWord(); document.fonts&&document.fonts.ready.then(drawWord);
  const sign=new T.Mesh(new T.PlaneGeometry(5.6,1.1),new T.MeshBasicMaterial({map:wt,transparent:true,opacity:.55}));sign.position.set(.2,4.6,-6.97);scene.add(sign);

  scene.add(new T.HemisphereLight(0xaab6ff,0x3a1c10,.5));
  const key=new T.DirectionalLight(0xffffff,.28); key.position.set(6,11,8); scene.add(key);

  const stations={}, hits=[];
  const sc0=document.createElement("canvas");sc0.width=sc0.height=128;{const g=sc0.getContext("2d"),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,.55)");r.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=r;g.fillRect(0,0,128,128)}
  const soft=new T.CanvasTexture(sc0);
  const station=(id,x,z,ry,view,pinY)=>{
    const g=new T.Group(); g.position.set(x,0,z); g.rotation.y=ry; scene.add(g);
    /* gallery spotlight + visible beam */
    const col=new T.Color(A.ACCENT[id]);
    const s=new T.SpotLight(new T.Color(0xffffff).lerp(col,.7),1.6,13,.52,.75,1.2); s.position.set(x*.82,6.6,z*.82+1.2); s.target=g; scene.add(s);
    if(id==="art"||id==="music"){s.castShadow=true;s.shadow.mapSize.set(1024,1024);s.shadow.bias=-.0004}
    const beam=new T.Mesh(new T.ConeGeometry(1.7,6.4,32,1,true),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.04,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));
    beam.position.set(x,3.2,z); scene.add(beam);
    const ring=new T.Mesh(new T.RingGeometry(1.78,1.8,64),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.8}));
    const rug=new T.Mesh(new T.CircleGeometry(1.78,48),new T.MeshBasicMaterial({map:soft,color:col,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending}));
    rug.rotation.x=-Math.PI/2;rug.position.set(x,.008,z);scene.add(rug);
    ring.rotation.x=-Math.PI/2; ring.position.set(x,.012,z); scene.add(ring);
    const hit=new T.Mesh(new T.BoxGeometry(3.2,2.8,2.4),new T.MeshBasicMaterial()); hit.position.y=1.4; hit.visible=false; hit.userData.id=id; g.add(hit); hits.push(hit);
    stations[id]={g,col,ring,beam,light:s,view,anchor:new T.Vector3(x,pinY,z)};
    return g;
  };
  const anim=[];

  /* 1 · workstation */
  let g=station("systems",-5.6,-4.6,.45,{az:.35,el:.24,r:6.6,y:1.6},3);
  table(g,3.1,1.25,1.05,graphite);
  [-1,1].forEach((s,i)=>{const m=new T.Group();m.position.set(s*.74,1.82,-.25);m.rotation.y=-s*.22;g.add(m);box(m,1.4,.9,.05,black,0,0,0);
    const sc=screen(i?"risk":"systems",1.32,.82);sc.position.z=.028;m.add(sc);cyl(m,.03,.03,.34,chrome,0,-.58,-.03);box(m,.42,.025,.28,chrome,0,-.72,0)});
  box(g,1.15,.04,.34,black,0,1.12,.3); for(let i=0;i<12;i++)for(let j=0;j<4;j++)box(g,.07,.015,.055,steel,-.5+i*.09,1.148,.19+j*.072);
  box(g,.55,.9,.8,graphite,1.15,.45,0); box(g,.02,.6,.02,glow(0x38bdf8),1.15,.5,.41);
  box(g,.75,.08,.7,std(0x1d6fa5,.2,.7),0,.62,1.05); box(g,.75,.85,.08,std(0x1d6fa5,.2,.7),0,1.08,1.4); cyl(g,.05,.05,.6,chrome,0,.3,1.05);

  /* 2 · electronics bench */
  g=station("hardware",0,-5.2,0,{az:.05,el:.42,r:6,y:1.3},2.9);
  table(g,3.3,1.5,1,graphite);
  box(g,1.15,.75,.5,steel,-.95,1.43,-.3); const sc=screen("hardware",.72,.54,320); sc.position.set(-1.1,1.45,-.045); g.add(sc);
  [0,1,2].forEach(i=>{const k=cyl(g,.06,.06,.05,chrome,-.55,1.62-i*.18,-.03);k.rotation.x=Math.PI/2});
  const pcb=box(g,1.15,.03,.8,std(0x0f6b45,.4,.45),.35,1.065,.1);
  [[-.45,-.25,.3,-.25,.3,.05],[-.45,.0,-.1,.0,-.1,.28],[.45,-.3,.1,-.3,.1,-.1],[.45,.22,.2,.22,.2,.3],[-.5,.25,-.25,.25,-.25,-.1]].forEach(p=>{
    for(let i=0;i<4;i+=2){const x1=p[i],z1=p[i+1],x2=p[i+2],z2=p[i+3];box(g,Math.abs(x2-x1)+.018,.008,Math.abs(z2-z1)+.018,copper,.35+(x1+x2)/2,1.086,.1+(z1+z2)/2)}});
  box(g,.3,.07,.3,black,.35,1.12,.1); for(let i=0;i<6;i++){box(g,.02,.02,.07,chrome,.23+i*.048,1.09,-.08);box(g,.02,.02,.07,chrome,.23+i*.048,1.09,.28)}
  const leds=[];box(g,.66,.05,.66,black,1.2,1.07,.15);
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){const m=glow(0x222222);box(g,.045,.02,.045,m,.92+i*.08,1.1,-.13+j*.08);leds.push([i,j,m])}
  [-.3,0,.3].forEach((x,i)=>add(g,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.95+x*.4,1.15,-.03),new T.Vector3(-.5+x,1.4,.4),new T.Vector3(-.05+x*.6,1.09,.3)]),24,.012,6),[std(0xef4444,.3,.4),std(0xfacc15,.3,.4),std(0x3b82f6,.3,.4)][i]));
  anim.push(t=>leds.forEach(([i,j,m])=>{const v=Math.max(0,Math.sin(Math.hypot(i-3.5,j-3.5)*1.5-t*3));m.color.setHSL((i+j)/16+t*.05,.95,.06+v*.55)}));

  /* 3 · easel + drafting table */
  g=station("art",5.8,-4.4,-.5,{az:-.38,el:.18,r:6.4,y:1.8},3.55);
  const ez=new T.Group();ez.position.set(-.35,0,-.2);g.add(ez);
  [-.62,.62].forEach(x=>{const l=cyl(ez,.035,.035,3,chrome,x,1.48,.05);l.rotation.z=x*.1});
  const bl=cyl(ez,.035,.035,3,chrome,0,1.4,-.5);bl.rotation.x=.33;
  box(ez,1.6,.07,.14,chrome,0,1.05,.14); box(ez,1.38,1.74,.07,paper,0,1.97,.07);
  const art=screen("art",1.24,1.6,384);art.position.set(0,1.97,.108);ez.add(art);
  const dt=new T.Group();dt.position.set(1.15,0,.65);dt.rotation.y=-.35;g.add(dt);table(dt,1.3,.9,.9,black);
  box(dt,.8,.035,.55,steel,0,.965,0);box(dt,.64,.006,.42,std(0x050505,.8,.12),0,.987,0);
  const pen=cyl(dt,.015,.008,.5,chrome,.48,.975,.1);pen.rotation.x=Math.PI/2;pen.rotation.z=.4;
  for(let i=0;i<3;i++){const c=cyl(dt,.02,.02,.4,black,-.5+i*.07,.97,.25);c.rotation.x=Math.PI/2}

  /* 4 · piano + sound sculpture */
  g=station("music",5.9,1.7,-1.0,{az:-.95,el:.34,r:6.8,y:1.3},3.15);
  const sh=new T.Shape();sh.moveTo(-1.15,.55);sh.lineTo(1.15,.55);sh.lineTo(1.15,-.1);sh.bezierCurveTo(1.15,-.8,.35,-.55,.1,-1.05);sh.bezierCurveTo(-.2,-1.65,-1.15,-1.55,-1.15,-.8);sh.closePath();
  const body=add(g,new T.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2}),black,0,.82,0);body.rotation.x=-Math.PI/2;body.rotation.z=0;body.scale.y=-1;body.material=black;body.material.side=T.DoubleSide;
  body.scale.y=1;
  box(g,2.3,.1,.34,black,0,1,.72);
  for(let i=0;i<22;i++){box(g,.094,.04,.27,paper,-1.0+i*.096,1.07,.73);if(![2,6].includes(i%7)&&i<21)box(g,.055,.045,.16,black,-.952+i*.096,1.1,.67)}
  [[-1,.45],[1,.45],[-.75,-1.1]].forEach(([x,z])=>cyl(g,.07,.04,.82,chrome,x,.41,z));
  const lid=box(g,2.15,.04,1.25,black,0,1.55,-.45);lid.rotation.x=.45;
  box(g,.9,.1,.4,std(0x6d28d9,.1,.75),0,.58,1.4);[-.38,.38].forEach(x=>box(g,.05,.55,.05,chrome,x,.28,1.4));
  const rings=[0,1,2,3].map(i=>{const r=add(g,new T.TorusGeometry(.2+i*.11,.02,10,80),std([0xa78bfa,0x38bdf8,0xf472b6,0xfbbf24][i],.85,.2,{emissive:[0x2a1860,0x07344a,0x4a1030,0x4a3005][i]}),0,2.35,-.45);return r});
  anim.push(t=>{const l=A.audio&&A.audio.level();rings.forEach((r,i)=>{const v=l?l[4+i*8]/255:0;r.rotation.x=t*(.35+i*.13)+i;r.rotation.y=t*(.22+i*.08);r.scale.setScalar(1+v*.55)})});

  /* 5 · sport */
  g=station("sports",-6,2.3,.95,{az:.95,el:.32,r:6.2,y:1.4},3.3);
  cyl(g,.45,.52,1,std(0x2f6b2a,.3,.5),0,.5,0,48); add(g,new T.TorusGeometry(.46,.012,8,64),chrome,0,1.02,0).rotation.x=Math.PI/2;
  const sc2=new T.Group();sc2.position.set(0,2,0);g.add(sc2);
  add(sc2,new T.SphereGeometry(.2,32,16,0,Math.PI*2,Math.PI/2,Math.PI/2),chrome,0,-.3,0);cyl(sc2,.2,.2,.07,black,0,-.27,0);
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,p0=new T.Vector3(Math.cos(a)*.16,-.24,Math.sin(a)*.16),p1=new T.Vector3(Math.cos(a)*.52,.48,Math.sin(a)*.52);
    const q=cyl(sc2,.008,.008,p0.distanceTo(p1),chrome,0,0,0,6);q.position.copy(p0).add(p1).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),p1.clone().sub(p0).normalize())}
  [[.29,.05],[.43,.3]].forEach(([r,y])=>add(sc2,new T.TorusGeometry(r,.009,6,48),steel,0,y,0).rotation.x=Math.PI/2);
  sc2.rotation.z=.3;
  const ball=add(g,new T.IcosahedronGeometry(.34,1),std(0xfb923c,.35,.4,{flatShading:true,emissive:0x2a1000}),1.05,.34,.45);
  add(ball,new T.IcosahedronGeometry(.345,1),new T.MeshBasicMaterial({color:0x111111,wireframe:true}));
  const orbit=add(g,new T.TorusGeometry(.85,.008,6,100),copper,0,2,0);
  const rk=add(g,new T.TorusGeometry(.33,.03,8,40),std(0xef4444,.5,.3),-1.05,1.25,0);rk.scale.y=1.25;const rks=cyl(g,.025,.025,.85,black,-1.1,.45,0);rk.rotation.z=.06;rks.rotation.z=.06;
  anim.push(t=>{sc2.rotation.y=t*.5;orbit.rotation.x=Math.PI/2+Math.sin(t*.7)*.35;orbit.rotation.y=Math.cos(t*.5)*.35});

  /* 6 · market ledger monolith */
  g=station("finance",.2,-1,0,{az:.25,el:.66,r:6.2,y:1},2.55);
  box(g,.85,.85,.65,chrome,0,.43,0);
  box(g,2.7,.07,1.6,std(0x9aa0a8,.3,.05,{transparent:true,opacity:.28}),0,.9,0);
  [[2.72,.02,.02,0,.9,.81],[2.72,.02,.02,0,.9,-.81],[.02,.02,1.62,1.36,.9,0],[.02,.02,1.62,-1.36,.9,0]].forEach(a=>box(g,a[0],a[1],a[2],chrome,a[3],a[4],a[5]));
  const fs=screen("finance",2.45,1.38,512);fs.rotation.x=-Math.PI/2;fs.position.y=.945;g.add(fs);
  const bars=[];for(let i=0;i<14;i++)bars.push(box(g,.09,1,.09,std(i<7?0x34d399:0xfb7185,.5,.3,{emissive:i<7?0x0a3d2a:0x46101c}),-1.04+i*.16,1.1,-.52));
  anim.push(t=>bars.forEach((b,i)=>{const v=.08+Math.abs(i-6.5)*.055+Math.sin(i*3+t*2)*.035;b.scale.y=v;b.position.y=.95+v/2}));

  /* 7 · server rack + telecom terminal */
  g=station("internships",-7.5,-1.1,Math.PI/2,{az:1.12,el:.2,r:6.8,y:1.8},3.95);
  box(g,1.5,3.1,.8,std(0x0d0d0f,.75,.3),0,1.57,-.25);
  [-.77,.77].forEach(x=>[-.66,.16].forEach(z=>box(g,.05,3.2,.05,chrome,x,1.6,z)));
  const rackLeds=[];
  for(let u=0;u<9;u++){const y=.28+u*.32;if(u===5)continue;box(g,1.36,.24,.04,u%3?graphite:steel,0,y,.17);
    for(let p=0;p<(u%2?10:6);p++){const m=glow(0x222222);box(g,.035,.035,.02,m,-.55+p*.075,y+.04,.2);rackLeds.push([u,p,m])}
    [.38,.5].forEach(x=>cyl(g,.035,.035,.03,chrome,x,y,.2).rotation.x=Math.PI/2)}
  const term=screen("internships",1.3,.56,448);term.position.set(0,1.9,.2);g.add(term);
  const fibres=[0,1,2].map(i=>{const c=new T.CatmullRomCurve3([new T.Vector3(.45-i*.12,2.6-i*.32,.22),new T.Vector3(.95+i*.12,1.7-i*.2,.55),new T.Vector3(.7,.45+i*.1,.5),new T.Vector3(.2-i*.3,.28+i*.32,.22)]);
    add(g,new T.TubeGeometry(c,48,.012,6),std([0xfacc15,0x22d3ee,0xfb7185][i],.2,.4));const d=add(g,new T.SphereGeometry(.04,10,8),glow(0xffffff));return [c,d,i]});
  anim.push(t=>{rackLeds.forEach(([u,p,m])=>{const v=Math.sin(t*(2+(u*7+p*3)%5)+u*3+p)>.25?.9:.09;m.color.setHex([0x34d399,0x34d399,0xfbbf24,0x38bdf8][(u+p)%4]).multiplyScalar(v)});fibres.forEach(([c,d,i])=>c.getPointAt((t*.28+i*.33)%1,d.position))});

  /* 8 · prototype shelf + blueprint table */
  g=station("projects",.4,3.5,0,{az:0,el:.38,r:5.8,y:1.25},2.8);
  table(g,3.3,1.3,.82,std(0x111113,.6,.3));
  const bp=screen("projects",3.1,1.1,512);bp.rotation.x=-Math.PI/2;bp.position.y=.87;g.add(bp);
  [-1.6,1.6].forEach(x=>box(g,.04,1.1,.04,chrome,x,1.4,-.55));box(g,3.24,.04,.4,graphite,0,1.5,-.5);
  const models=[0,1,2,3,4].map(i=>{const m=new T.Group();m.position.set(-1.28+i*.64,1.56,-.5);g.add(m);
    const ring=new T.Mesh(new T.TorusGeometry(.27,.008,6,48),glow(0xfb923c));ring.rotation.x=Math.PI/2;ring.visible=false;m.add(ring);return {m,ring}});
  { const v=models[0].m;box(v,.4,.46,.28,std(0x2563eb,.5,.35),0,.24,0);for(let r=0;r<4;r++)for(let c=0;c<3;c++){box(v,.11,.09,.02,black,-.125+c*.125,.08+r*.107,.15);box(v,.04,.012,.02,chrome,-.125+c*.125,.08+r*.107,.165)} }
  { const v=models[1].m,sc=screen("risk",.46,.32,320);sc.position.set(0,.3,.02);v.add(sc);box(v,.5,.36,.03,black,0,.3,0);box(v,.04,.14,.04,chrome,0,.07,0) }
  { const v=models[2].m;const b=new T.Group();b.position.y=.22;b.rotation.x=1.05;v.add(b);box(b,.52,.03,.34,std(0x0e7490,.3,.5),0,0,0);for(let r=0;r<4;r++)for(let c=0;c<8;c++)box(b,.042,.06,.052,std(0x1d4ed8,.2,.5),-.21+c*.06,.045,-.11+r*.073);for(let c=0;c<8;c++)box(b,.03,.02,.02,chrome,-.21+c*.06,.025,.155) }
  const tiles=[];{ const v=models[3].m;box(v,.42,.42,.04,black,0,.26,0);for(let i=0;i<8;i++)for(let j=0;j<8;j++){const m=glow(0x222222);box(v,.032,.032,.02,m,-.157+i*.045,.103+j*.045,.03);tiles.push([i,j,m])} }
  { const v=models[4].m;box(v,.24,.1,.36,chrome,0,.12,0);const top=box(v,.24,.09,.36,graphite,0,.26,-.02);top.rotation.x=-.2;box(v,.16,.012,.12,glow(0xf472b6),0,.315,.04) }
  let picked=-1; const pickModel=i=>{picked=i};
  anim.push(t=>{tiles.forEach(([i,j,m])=>{const v=Math.max(.05,Math.sin(i*.8+j*.55-t*3));m.color.setHSL((i+j)/16+t*.08,.95,v*.6)});
    models.forEach((o,i)=>{const on=i===picked;o.ring.visible=on;o.m.position.y+=((on?1.68:1.54)-o.m.position.y)*.12;o.m.rotation.y=on?Math.sin(t*1.4)*.45:0})});

  /* scenery from the references: library wall, running track, floodlight, turntable */
  const books=new T.InstancedMesh(new T.BoxGeometry(1,1,1),std(0xffffff,.15,.65),520), o3=new T.Object3D(), rb=A.rng(41);let bn=0;
  for(const [x0,x1] of [[-8.8,-3.6],[3.6,8.8]]){for(let row=0;row<5;row++){const y=.5+row*.72;box(scene,x1-x0,.04,.3,black,(x0+x1)/2,y,-6.86);
    for(let x=x0+.06;x<x1-.1&&bn<520;){const w=.06+rb()*.1,h=.34+rb()*.3;o3.position.set(x+w/2,y+.02+h/2,-6.88);o3.scale.set(w*.82,h,.22);o3.updateMatrix();books.setMatrixAt(bn,o3.matrix);books.setColorAt(bn++,new T.Color([0x9f3a38,0xc98a2e,0x2f6f62,0x34598f,0x6b4a8e,0xb8b0a0][rb()*6|0]));x+=w}}}
  books.count=bn;scene.add(books);
  const shaft=new T.Mesh(new T.PlaneGeometry(2.4,9),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.035,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}));
  shaft.position.set(-5.8,3,-4.8);shaft.rotation.z=-.55;scene.add(shaft);
  [2.2,2.55,2.9].forEach(r=>{const a=new T.Mesh(new T.RingGeometry(r,r+.025,64,1,Math.PI*.95,Math.PI*.8),new T.MeshBasicMaterial({color:0xffe9d6,side:T.DoubleSide}));a.rotation.x=-Math.PI/2;a.position.set(-5.4,.015,2.1);scene.add(a)});
  {const tk=new T.Mesh(new T.RingGeometry(2.08,3.02,64,1,Math.PI*.95,Math.PI*.8),new T.MeshBasicMaterial({color:0x8f3524,side:T.DoubleSide}));tk.rotation.x=-Math.PI/2;tk.position.set(-5.4,.011,2.1);scene.add(tk)}
  [0x38bdf8,0x34d399,0xa78bfa,0xf472b6,0xfbbf24,0xfb923c].forEach((c,i)=>box(scene,2.96,.055,.03,glow(c),-7.5+i*3,5.82,-6.98));
  [0xfb7185,0xa3e635,0xfbbf24].forEach((c,i)=>box(scene,.03,.055,4.6,glow(c),-8.98,5.82,-4.7+i*4.66));
  cyl(scene,.03,.05,4.4,steel,-8.4,2.2,5);box(scene,.5,.2,.12,glow(0xffffff),-8.35,4.45,4.95);
  const deck=new T.Group();deck.position.set(7.6,0,4.4);deck.rotation.y=-.6;scene.add(deck);table(deck,1.5,1.2,.75,black);
  const disc=new T.Group();disc.position.set(-.12,.83,0);deck.add(disc);cyl(disc,.5,.5,.035,std(0x050505,.8,.18),0,0,0,64);
  [.2,.28,.36,.44].forEach(r=>add(disc,new T.TorusGeometry(r,.003,4,80),steel,0,.022,0).rotation.x=Math.PI/2);
  cyl(disc,.14,.14,.04,std(0xef4444,.2,.5),0,.01,0);box(disc,.05,.012,.16,black,.05,.035,0);
  const arm=box(deck,.04,.03,.66,chrome,.5,.9,-.02);arm.rotation.y=.42;
  anim.push(t=>disc.rotation.y=-t*1.6);

  /* dust in the light */
  const dg=new T.BufferGeometry(), dp=new Float32Array(900), r=A.rng(11);
  for(let i=0;i<900;i+=3){dp[i]=(r()-.5)*17;dp[i+1]=r()*5.5;dp[i+2]=(r()-.5)*13}
  dg.setAttribute("position",new T.BufferAttribute(dp,3));
  const dust=new T.Points(dg,new T.PointsMaterial({color:0xaaaaaa,size:.018,transparent:true,opacity:.5}));scene.add(dust);

  /* camera rig */
  const home={az:.42,el:.5,r:19.5,tx:0,ty:.7,tz:-.9};
  const goal={...home}, cur={...home,r:28,az:.9};
  let aspect=1, focused=null;
  const fitR=()=>home.r*Math.max(1,1.5/aspect)**.78;
  const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;aspect=w/h;renderer.setSize(w,h,false);camera.aspect=aspect;camera.updateProjectionMatrix();if(!focused)goal.r=fitR()};
  new ResizeObserver(resize).observe(stage); resize(); cur.r=goal.r+6;
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const limit=()=>{goal.az=clamp(goal.az,-1.25,1.35);goal.el=clamp(goal.el,.06,1.25);goal.r=clamp(goal.r,3.2,46);goal.tx=clamp(goal.tx,-7,7);goal.ty=clamp(goal.ty,.2,4);goal.tz=clamp(goal.tz,-6,5)};

  api={
    focus(id){
      focused=id;
      if(!id){Object.assign(goal,home,{r:fitR()});camera.clearViewOffset();return}
      const s=stations[id],v=s.view,p=s.g.position;
      Object.assign(goal,{az:v.az,el:v.el,r:v.r*Math.max(1,1.1/aspect),tx:p.x,ty:v.y,tz:p.z});
    },
    pick:pickModel,
    zoom(f){goal.r*=f;limit()}, reset(){closeDrawer();api.focus(null)},
    orbit(a,e){goal.az+=a;goal.el+=e;limit()},
    refresh(){drawWord();paint.art=null}
  };

  /* pointer: orbit, pan, pinch, pick */
  const pts=new Map(); let moved=0, pinch=0, hover=null;
  const ray=new T.Raycaster(), m2=new T.Vector2();
  const pick=e=>{const b=cv.getBoundingClientRect();m2.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);ray.setFromCamera(m2,camera);const h=ray.intersectObjects(hits)[0];return h?h.object.userData.id:null};
  const pan=(dx,dy)=>{const k=cur.r*.0012,c=Math.cos(cur.az),s=Math.sin(cur.az);goal.tx-=dx*k*c;goal.tz+=dx*k*s;goal.ty+=dy*k;limit()};
  cv.addEventListener("pointerdown",e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY,b:e.button,s:e.shiftKey});moved=0;pinch=0;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener("pointermove",e=>{
    const p=pts.get(e.pointerId);
    if(!p){hover=pick(e);A.cursorLock&&A.cursorLock(!!hover);return}
    const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
    if(pts.size>1){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch){goal.r*=pinch/d;limit()}pinch=d;pan(dx/2,dy/2);return}
    if(p.s||p.b===2||p.b===1)pan(dx,dy);else api.orbit(-dx*.005,dy*.004);
  });
  const up=e=>{const had=pts.delete(e.pointerId);pinch=0;if(had&&e.type==="pointerup"&&moved<7){const id=pick(e);id?openDrawer(id):closeDrawer()}};
  cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  cv.addEventListener("pointerleave",()=>{hover=null;A.cursorLock&&A.cursorLock(false)});
  cv.addEventListener("contextmenu",e=>e.preventDefault());
  cv.addEventListener("wheel",e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();api.zoom(Math.exp(e.deltaY*.004))},{passive:false});
  cv.addEventListener("keydown",e=>{const k={ArrowLeft:[.12,0],ArrowRight:[-.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];
    if(k){e.preventDefault();api.orbit(...k)}else if(e.key==="+"||e.key==="=")api.zoom(.85);else if(e.key==="-")api.zoom(1.18)});

  /* pins (keyboard path into every station) */
  const pins=$("#pins"), pinEls={};
  A.renderPins=()=>{pins.innerHTML="";A.data.room.forEach(s=>{if(!stations[s.id])return;const b=document.createElement("button");b.type="button";b.className="pin";b.textContent=s.wing.split(" &")[0];b.style.setProperty("--c",A.ACCENT[s.id]);b.setAttribute("aria-label","Open "+s.title);b.onclick=()=>openDrawer(s.id);
    b.onmouseenter=()=>hover=s.id;b.onmouseleave=()=>hover=null;pins.append(b);pinEls[s.id]=b})};
  A.renderPins();

  let visible=true, last=0, scr=0, t=0;
  new IntersectionObserver(([e])=>visible=e.isIntersecting,{rootMargin:"100px"}).observe(stage);
  const v=new T.Vector3();
  const frame=now=>{
    requestAnimationFrame(frame);
    const dt=Math.min(.05,(now-last)/1000||.016);last=now;
    if(!visible||document.hidden||studio.classList.contains("is2d"))return;
    if(!A.reduced)t+=dt;
    const k=A.reduced?1:1-Math.exp(-dt*4.2);
    for(const p in goal)cur[p]+=(goal[p]-cur[p])*k;
    camera.position.set(cur.tx+cur.r*Math.cos(cur.el)*Math.sin(cur.az),cur.ty+cur.r*Math.sin(cur.el),cur.tz+cur.r*Math.cos(cur.el)*Math.cos(cur.az));
    camera.lookAt(cur.tx,cur.ty,cur.tz);
    /* shift the subject clear of the drawer */
    if(focused){const w=stage.clientWidth,h=stage.clientHeight;w>700?camera.setViewOffset(w,h,Math.min(drawer.offsetWidth,w*.7)/2,0,w,h):camera.setViewOffset(w,h,0,h*.26,w,h)}
    anim.forEach(f=>f(t)); dust.rotation.y=Math.sin(t*.05)*.1;
    if(now-scr>90){scr=now;screens.forEach(s=>{paint(s.id,s.g,s.c.width,s.c.height,t);s.tex.needsUpdate=true})}
    const hc=$("#hudCv");if(current&&hc&&hc.offsetWidth){const[g,w,h]=A.fit(hc);paint(current,g,w,h,t)}
    for(const id in stations){const s=stations[id],on=id===hover||id===focused;
      s.ring.material.color.copy(s.col);if(on)s.ring.material.color.set(0xffffff);s.ring.material.opacity=on?1:.8;
      s.beam.material.opacity=on?.1:.04;s.light.intensity+=((on?2.6:1.6)-s.light.intensity)*k;
      const el=pinEls[id];if(!el)continue;
      v.copy(s.anchor).project(camera);const w=stage.clientWidth,h=stage.clientHeight;
      const x=(v.x+1)/2*w,y=(1-v.y)/2*h;
      el.style.display=v.z<1&&x>0&&x<w&&y>0&&y<h&&(!focused||focused===id)?"":"none";
      el.style.transform=`translate(${clamp(x-el.offsetWidth/2,4,w-el.offsetWidth-4)}px,${y-el.offsetHeight}px)`;
      el.classList.toggle("hot",on&&!focused)}
    renderer.render(scene,camera);
  };
  requestAnimationFrame(frame);
}

function setView(flat){
  if(flat) closeDrawer();
  studio.classList.toggle("is2d",flat);
  $("#v2d").setAttribute("aria-pressed",flat);$("#v3d").setAttribute("aria-pressed",!flat);
  if(!flat&&!api) start();
}
function start(){
  try{ if(!window.THREE) throw 0; build(); }
  catch(e){ api=null; console.warn("3D unavailable",e); studio.classList.add("is2d"); $("#v3d").disabled=true; $("#v3d").textContent="3D unavailable";
    $("#v2d").setAttribute("aria-pressed","true");$("#v3d").setAttribute("aria-pressed","false"); }
}
$("#v3d").onclick=()=>setView(false); $("#v2d").onclick=()=>setView(true);
stage.addEventListener("click",e=>{const b=e.target.closest("[data-cam]");if(!b||!api)return;({in:()=>api.zoom(.82),out:()=>api.zoom(1.22),reset:()=>api.reset()})[b.dataset.cam]()});

A.renderRoom=()=>{
  $("#flat").innerHTML=A.data.room.map(s=>`<button type="button" data-open="${esc(s.id)}"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><span class="mono">Open →</span></button>`).join("");
  if(api){api.refresh();A.renderPins&&A.renderPins()}
};
$("#flat").addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)openDrawer(b.dataset.open)});
A.openStation=id=>{openDrawer(id);studio.scrollIntoView({block:"start"})};
A.startRoom=()=>{ A.renderRoom(); if(A.reduced) setView(true); else start(); };
})();
