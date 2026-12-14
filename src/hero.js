(()=>{
const A=ADWAIT,{$}=A;
/* first screen: the name built from coloured particles, ringed by eight objects that open the studio stations */
A.hero=()=>{
  const T=window.THREE,hero=$("#hero"),cv=$("#orbit"),layer=$("#orbs");if(!T||!cv)return;
  let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return}
  const dpr=Math.min(devicePixelRatio||1,1.75);R.setPixelRatio(dpr);R.outputEncoding=T.sRGBEncoding;
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,10,9000);
  scene.add(new T.HemisphereLight(0xffffff,0x221833,.85));
  const l1=new T.DirectionalLight(0xffffff,.9);l1.position.set(-2,3,4);scene.add(l1);
  const l2=new T.DirectionalLight(0x7dd3fc,.5);l2.position.set(4,-1,2);scene.add(l2);

  /* objects, each built at unit size */
  const mat=(c,e=.22)=>new T.MeshStandardMaterial({color:c,roughness:.3,metalness:.35,emissive:new T.Color(c).multiplyScalar(e)});
  const white=mat(0xf5f5f5),dark=mat(0x1f2440,.1);
  const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
  const box=(p,w,h,d,m,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),m,x,y,z),cyl=(p,a,b,h,m,x,y,z,s=24)=>add(p,new T.CylinderGeometry(a,b,h,s),m,x,y,z),ball=(p,r,m,x,y,z)=>add(p,new T.SphereGeometry(r,24,18),m,x,y,z);
  const make={
    systems(g,c){box(g,1.7,1.1,.12,mat(c),0,.1,0);box(g,1.45,.86,.05,dark,0,.1,.07);[.3,.1,-.1].forEach((y,i)=>box(g,[.8,1.05,.6][i],.07,.02,mat([0x34d399,c,0xfbbf24][i],.8),-.55+[.4,.525,.3][i],y,.11));box(g,.14,.3,.1,white,0,-.6,0);box(g,.7,.08,.4,white,0,-.75,0)},
    hardware(g,c){box(g,1.05,1.05,.2,mat(c),0,0,0);box(g,.55,.55,.06,dark,0,0,.13);for(let i=0;i<5;i++){const k=-.36+i*.18;[[k,.66,.08,.28],[k,-.66,.08,.28],[.66,k,.28,.08],[-.66,k,.28,.08]].forEach(([x,y,w,h])=>box(g,w,h,.06,mat(0xfbbf24,.3),x,y,0))}},
    art(g,c){const d=add(g,new T.CylinderGeometry(.75,.75,.12,40),mat(c),0,0,0);d.rotation.x=Math.PI/2;[0x22d3ee,0xfbbf24,0xa3e635,0xf5f5f5,0x8b5cf6].forEach((col,i)=>{const a=.5+i*.95;ball(g,.13,mat(col,.45),Math.cos(a)*.45,Math.sin(a)*.45,.08)});const br=new T.Group();br.rotation.z=-.75;br.position.set(.45,-.1,.3);cyl(br,.05,.07,1.5,mat(0xfbbf24),0,0,0);cyl(br,0,.12,.34,white,0,.9,0);g.add(br)},
    music(g,c){const m=mat(c,.35);[[-.42,-.5],[.42,-.32]].forEach(([x,y])=>{const n=ball(g,.27,m,x,y,0);n.scale.set(1.2,.85,.8);cyl(g,.05,.05,1.15,m,x+.27,y+.56,0)});const b=box(g,.94,.2,.1,m,.27,.71,0);b.rotation.z=.21},
    sports(g,c){add(g,new T.SphereGeometry(.34,24,16,0,6.3,1.57,1.57),white,0,-.4,0);cyl(g,.34,.34,.14,mat(c),0,-.33,0);const up=new T.Vector3(0,1,0);for(let i=0;i<14;i++){const a=i/14*6.283,p=new T.Vector3(Math.cos(a)*.27,-.27,Math.sin(a)*.27),q=new T.Vector3(Math.cos(a)*.75,.72,Math.sin(a)*.75),s=cyl(g,.05,.015,p.distanceTo(q),mat(i%2?c:0xf5f5f5),0,0,0,6);s.position.copy(p).add(q).multiplyScalar(.5);s.quaternion.setFromUnitVectors(up,q.clone().sub(p).normalize())}add(g,new T.TorusGeometry(.55,.028,8,40),mat(c),0,.3,0).rotation.x=1.57},
    finance(g,c){[[-.6,-.25,.5,0x34d399],[-.2,0,.7,0xfb7185],[.2,.15,.6,0x34d399],[.6,.4,.75,c]].forEach(([x,y,h,col])=>{const m=mat(col,.35);box(g,.24,h,.24,m,x,y,0);box(g,.04,h+.4,.04,m,x,y,0)})},
    internships(g,c){box(g,1,1.6,.55,mat(c),0,0,0);for(let i=0;i<5;i++){const y=-.58+i*.29;box(g,.82,.2,.04,dark,0,y,.29);for(let k=0;k<3;k++)box(g,.07,.07,.03,mat([0x34d399,0xfbbf24,0x38bdf8][(i+k)%3],1),-.3+k*.13,y,.32)}},
    projects(g,c){const b=new T.BoxGeometry(1.15,1.15,1.15);g.add(new T.LineSegments(new T.EdgesGeometry(b),new T.LineBasicMaterial({color:c})));add(g,new T.OctahedronGeometry(.56),mat(c,.3),0,0,0).material.flatShading=true;[-.575,.575].forEach(x=>[-.575,.575].forEach(y=>[-.575,.575].forEach(z=>ball(g,.07,white,x,y,z))))}
  };
  const orbs=A.data.room.filter(s=>make[s.id]).map((s,i)=>{
    const g=new T.Group(),body=new T.Group(),c=A.ACCENT[s.id];make[s.id](body,c);g.add(body);
    const ring=add(g,new T.TorusGeometry(1.25,.012,6,72),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.55}));scene.add(g);
    const b=document.createElement("button");b.type="button";b.className="orb";b.style.setProperty("--c",c);b.setAttribute("aria-label","Open "+s.title);b.innerHTML=`<span>${A.esc(s.wing.split(" &")[0])}</span>`;
    const o={id:s.id,g,body,ring,b,i,hot:0,s:1,x:0,y:0};
    b.onclick=()=>A.openStation(s.id);b.onpointerenter=b.onfocus=()=>o.hot=1;b.onpointerleave=b.onblur=()=>o.hot=0;layer.append(b);return o});

  /* particle name */
  const uni={dpr:{value:dpr}};
  const pmat=new T.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,
    vertexShader:"attribute float size;attribute vec3 tint;varying vec3 v;uniform float dpr;void main(){v=tint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=size*dpr;}",
    fragmentShader:"varying vec3 v;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(v,smoothstep(.5,.25,d));}"});
  let pts=null,pos,home,vel,n=0,W=1,H=1;
  const stops=["#22d3ee","#818cf8","#f472b6","#fb7185","#fbbf24"].map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255));
  function build(scatter){
    const name=A.data.identity.name,c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});
    const font=s=>`700 ${s}px "Space Grotesk",system-ui,sans-serif`;g.font=font(100);
    const want=Math.min(W*(W<700?.9:.68),1080),fs=Math.min(100*want/(g.measureText(name).width||1),H*.34);
    g.font=font(fs);g.textAlign="center";g.textBaseline="middle";g.fillStyle="#fff";g.fillText(name,W/2,H/2);
    const step=Math.max(2.7,fs/66),data=g.getImageData(0,0,W,H).data,list=[];
    for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step)if(data[((y|0)*W+(x|0))*4+3]>140)list.push([x-W/2,H/2-y]);
    n=list.length;pos=new Float32Array(n*3);home=new Float32Array(n*3);vel=new Float32Array(n*3);
    const tint=new Float32Array(n*3),size=new Float32Array(n),half=want/2;
    list.forEach(([x,y],i)=>{home.set([x,y,0],i*3);
      pos.set(scatter?[(Math.random()-.5)*W*1.4,(Math.random()-.5)*H*1.4,(Math.random()-.5)*600]:[x,y,0],i*3);
      const k=Math.max(0,Math.min(.999,(x+half)/want))*(stops.length-1),j=k|0,f=k-j,lift=Math.random()<.12?.45:0;
      tint.set([0,1,2].map(q=>{const v=stops[j][q]+(stops[j+1][q]-stops[j][q])*f;return v+(1-v)*lift}),i*3);size[i]=step*(1.05+Math.random()*.55)});
    if(pts){scene.remove(pts);pts.geometry.dispose()}
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.BufferAttribute(pos,3));geo.setAttribute("tint",new T.BufferAttribute(tint,3));geo.setAttribute("size",new T.BufferAttribute(size,1));
    pts=new T.Points(geo,pmat);pts.frustumCulled=false;scene.add(pts);
  }
  const SLOTS=[[-.37,.31],[-.13,.36],[.13,.34],[.37,.29],[-.38,-.27],[-.14,-.33],[.14,-.31],[.37,-.26]];
  const TALL=[[-.27,.4],[.27,.4],[-.3,.23],[.3,.23],[-.3,-.21],[.3,-.21],[-.27,-.36],[.27,-.36]];
  function size(first){
    W=hero.clientWidth|0;H=hero.clientHeight|0;if(!W||!H)return;R.setSize(W,H,false);
    cam.aspect=W/H;cam.position.z=H/2/Math.tan(15*Math.PI/180);cam.updateProjectionMatrix();build(first&&!A.reduced);
    const slots=W/H<1?TALL:SLOTS,u=Math.max(19,Math.min(46,Math.min(W,H)*.05));
    orbs.forEach(o=>{const p=slots[o.i%8];o.x=p[0]*W;o.y=p[1]*H;o.s=u})
  }
  const mouse={x:1e5,y:1e5,nx:0,ny:0};
  hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();mouse.x=e.clientX-r.left-W/2;mouse.y=H/2-(e.clientY-r.top);mouse.nx=mouse.x/W;mouse.ny=mouse.y/H},{passive:true});
  const away=()=>{mouse.x=mouse.y=1e5};hero.addEventListener("pointerleave",away);hero.addEventListener("pointercancel",away);hero.addEventListener("pointerup",e=>{if(e.pointerType!=="mouse")away()});
  cv.addEventListener("click",e=>{const r=hero.getBoundingClientRect(),x=e.clientX-r.left-W/2,y=H/2-(e.clientY-r.top);
    for(let i=0;i<n;i++){const j=i*3,dx=pos[j]-x,dy=pos[j+1]-y,d=Math.hypot(dx,dy)||1;if(d<260){const f=(1-d/260)*34;vel[j]+=dx/d*f;vel[j+1]+=dy/d*f;vel[j+2]+=(Math.random()-.5)*f*3}}});

  function frame(t){
    if(!A.reduced){const RAD=Math.max(70,W*.075);
      for(let i=0;i<n;i++){const j=i*3;let ax=(home[j]-pos[j])*.035,ay=(home[j+1]-pos[j+1])*.035,az=(home[j+2]-pos[j+2])*.035;
        const dx=pos[j]-mouse.x,dy=pos[j+1]-mouse.y,d2=dx*dx+dy*dy;if(d2<RAD*RAD){const d=Math.sqrt(d2)||1,f=(1-d/RAD)*5.5;ax+=dx/d*f;ay+=dy/d*f;az+=f*2}
        vel[j]=(vel[j]+ax)*.84;vel[j+1]=(vel[j+1]+ay)*.84;vel[j+2]=(vel[j+2]+az)*.84;pos[j]+=vel[j];pos[j+1]+=vel[j+1];pos[j+2]+=vel[j+2]}
      pts.geometry.attributes.position.needsUpdate=true}
    orbs.forEach(o=>{const bob=A.reduced?0:Math.sin(t*1.1+o.i*1.7)*o.s*.22,px=A.reduced?0:mouse.nx*(14+o.i%3*9),py=A.reduced?0:mouse.ny*(10+o.i%2*8);
      const x=o.x-px,y=o.y+bob-py,k=o.s*(o.hot?1.3:1);o.g.position.set(x,y,0);o.g.scale.setScalar(o.g.scale.x+(k-o.g.scale.x)*(A.reduced?1:.15));
      o.body.rotation.y=Math.sin(t*.7+o.i)*.65;o.body.rotation.x=.12+Math.sin(t*.5+o.i*2)*.12;o.ring.rotation.x=1.25+Math.sin(t*.4+o.i)*.25;o.ring.rotation.y=Math.sin(t*.3+o.i)*.3;
      o.b.style.transform=`translate(${W/2+x}px,${H/2-y}px)`});
    R.render(scene,cam);
  }
  let visible=true,started=false;
  const start=()=>{if(started)return;started=true;size(true);if(!n){return}hero.classList.add("live");frame(0);
    new ResizeObserver(()=>{if((hero.clientWidth|0)!==W||Math.abs((hero.clientHeight|0)-H)>60){size(false);frame(0)}}).observe(hero);
    new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(hero);
    if(!A.reduced){let last=0;(function loop(now){requestAnimationFrame(loop);if(!visible||document.hidden||now-last<15)return;last=now;frame(now/1000)})(0)}};
  /* wait for the display face so the particles take its shape, but never for long */
  Promise.race([document.fonts?document.fonts.load('700 100px "Space Grotesk"'):0,new Promise(r=>setTimeout(r,1200))]).then(start,start);
};
})();
