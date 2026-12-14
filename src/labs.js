(()=>{
const A=ADWAIT,{$,$$}=A;
const pct=v=>(v*100).toFixed(1)+"%";

/* ── finance lab ── */
const cv=$("#finCanvas"),side=$("#finSide");
const P={cap:.6,rf:.04,conf:.95,vol:.2,days:10,size:20,fast:20,slow:80,cost:10,seed:7};
const ASSETS=[["Alpha",.09,.16],["Beta",.13,.27],["Gamma",.06,.08],["Delta",.11,.22],["Epsilon",.04,.05]];
const COR=[[1,.6,.2,.4,0],[.6,1,.1,.5,-.1],[.2,.1,1,.2,.3],[.4,.5,.2,1,0],[0,-.1,.3,0,1]];
const ctl=(k,label,min,max,step,f)=>`<label class="ctl" for="f_${k}"><span>${label}<b id="v_${k}">${f(P[k])}</b></span><input type="range" id="f_${k}" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${P[k]}"></label>`;
const read=rows=>`<div class="read">${rows.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join("")}</div>`;
const axes=(g,w,h,x,y)=>{g.strokeStyle="#2a2a2e";g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(0,h*i/6);g.lineTo(w,h*i/6);g.moveTo(w*i/6,0);g.lineTo(w*i/6,h);g.stroke()}g.fillStyle="#777a80";g.font="11px 'JetBrains Mono',monospace";g.fillText(y,10,18);g.textAlign="right";g.fillText(x,w-10,h-10);g.textAlign="left"};
const path=(g,pts,col,lw=1.6)=>{g.strokeStyle=col;g.lineWidth=lw;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
let book=null;
const newBook=()=>{const r=Math.random;book={mid:100,bids:Array.from({length:20},()=>40+r()*80|0),asks:Array.from({length:20},()=>40+r()*80|0),last:"No order sent yet"}};
newBook();
const market=buy=>{const q=book[buy?"asks":"bids"];let left=P.size*10,cost=0,i=0;const best=book.mid+(buy?.05:-.05);
  while(left>0&&i<q.length){const take=Math.min(left,q[i]);cost+=take*(best+(buy?1:-1)*i*.05);left-=take;q[i]-=take;if(!q[i])i++;else break}
  const filled=P.size*10-left;if(!filled)return;const vwap=cost/filled;book.mid+=(buy?1:-1)*i*.05;q.splice(0,i);while(q.length<20)q.push(40+Math.random()*80|0);
  book.last=`${buy?"Bought":"Sold"} ${filled} @ ${vwap.toFixed(3)} · ${Math.abs((vwap-best)/best*1e4).toFixed(1)} bps slip`};

const MODELS={
 "Portfolio":{ui:()=>ctl("cap","Max weight per asset",.2,1,.05,pct)+ctl("rf","Risk-free rate",0,.08,.005,pct),
  draw(g,w,h){const r=A.rng(P.seed),all=[];let best,low;
    for(let n=0;n<6000&&all.length<2500;n++){let x=ASSETS.map(()=>-Math.log(r()||1e-9)*(r()<.35?.15:1));const s=x.reduce((a,b)=>a+b);x=x.map(v=>v/s);if(Math.max(...x)>P.cap+1e-9)continue;
      let m=0,v=0;x.forEach((a,i)=>{m+=a*ASSETS[i][1];x.forEach((b,j)=>v+=a*b*ASSETS[i][2]*ASSETS[j][2]*COR[i][j])});const sd=Math.sqrt(v),o={x,m,sd,sh:(m-P.rf)/sd};all.push(o);if(!best||o.sh>best.sh)best=o;if(!low||sd<low.sd)low=o}
    if(!best)for(const k of [1]){const x=ASSETS.map(()=>.2);let m=0,v=0;x.forEach((a,i)=>{m+=a*ASSETS[i][1];x.forEach((b,j)=>v+=a*b*ASSETS[i][2]*ASSETS[j][2]*COR[i][j])});best=low={x,m,sd:Math.sqrt(v),sh:(m-P.rf)/Math.sqrt(v)};all.push(best)}
    const X=s=>s/.3*(w-40)+20,Y=m=>h-30-(m-.03)/.11*(h-60);axes(g,w,h,"annual volatility →","expected return ↑");
    all.forEach(o=>{g.fillStyle=`rgba(214,214,214,${Math.max(.08,Math.min(.8,o.sh*.7))})`;g.fillRect(X(o.sd),Y(o.m),2.4,2.4)});
    [[best,"#8b8e94","max Sharpe"],[low,"#ffffff","min risk"]].forEach(([o,c,t])=>{g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.arc(X(o.sd),Y(o.m),8,0,7);g.stroke();g.fillStyle=c;g.fillText(t,X(o.sd)+13,Y(o.m)+4)});
    return read([["Max-Sharpe return",pct(best.m)],["Volatility",pct(best.sd)],["Sharpe",best.sh.toFixed(2)],...best.x.map((v,i)=>[ASSETS[i][0],pct(v)])])+`<p class="note">Random-search frontier over five simulated assets, long only.</p>`}},
 "VaR / CVaR":{ui:()=>ctl("conf","Confidence",.9,.99,.005,pct)+ctl("vol","Annual volatility",.05,.6,.01,pct)+ctl("days","Horizon (days)",1,30,1,v=>v),
  draw(g,w,h){const r=A.rng(P.seed),N=12000,s=P.vol*Math.sqrt(P.days/252),xs=[];
    for(let i=0;i<N;i++){const fat=r()<.05?2.6:1;xs.push(A.gauss(r)*fat*s/Math.sqrt(.95+.05*6.76))}
    xs.sort((a,b)=>a-b);const k=Math.max(1,Math.floor((1-P.conf)*N)),var_=-xs[k],cvar=-xs.slice(0,k).reduce((a,b)=>a+b,0)/k;
    let z=0,lo=0,hi=5;for(let i=0;i<50;i++){z=(lo+hi)/2;const t=1/(1+.2316419*z),tail=.39894228*Math.exp(-z*z/2)*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));tail>1-P.conf?lo=z:hi=z}
    const R=4*s,B=70,bins=Array(B).fill(0);xs.forEach(x=>{const b=Math.floor((x+R)/(2*R)*B);if(b>=0&&b<B)bins[b]++});const mx=Math.max(...bins),X=v=>(v+R)/(2*R)*w;axes(g,w,h,"return over horizon →","frequency");
    bins.forEach((n,i)=>{g.fillStyle=X(-var_)>i*w/B?"#8b8e94":"#55575d";g.fillRect(i*w/B+1,h-24-n/mx*(h-70),w/B-2,n/mx*(h-70))});
    [[-var_,"#f5f5f5","VaR",40],[-cvar,"#8b8e94","CVaR",58]].forEach(([v,c,t,y])=>{path(g,[[X(v),26],[X(v),h-24]],c);g.fillStyle=c;g.fillText(t,X(v)+6,y)});
    return read([["VaR (simulated)",pct(var_)],["CVaR (expected shortfall)",pct(cvar)],["VaR (normal formula)",pct(z*s)]])+`<p class="note">12,000 draws with a fat-tail mixture, so the normal formula can be compared against the tail.</p>`}},
 "Order book":{ui:()=>ctl("size","Order size (×10 units)",1,60,1,v=>v*10)+`<div class="row"><button type="button" class="btn sm" data-mk="1">Market buy</button><button type="button" class="btn sm" data-mk="0">Market sell</button></div>`,
  draw(g,w,h){axes(g,w,h,"price →","cumulative depth");const cum=a=>a.reduce((o,v)=>(o.push((o.at(-1)||0)+v),o),[]),b=cum(book.bids),a=cum(book.asks),mx=Math.max(b.at(-1),a.at(-1));
    [[b,-1,"#ffffff"],[a,1,"#8b8e94"]].forEach(([c,d,col])=>{const pts=[];c.forEach((v,i)=>{const x=w/2+d*(8+i*(w/2-8)/20),x2=w/2+d*(8+(i+1)*(w/2-8)/20),y=h-28-v/mx*(h-60);pts.push([x,y],[x2,y])});
      g.fillStyle=col;g.globalAlpha=.16;g.beginPath();g.moveTo(pts[0][0],h-28);pts.forEach(p=>g.lineTo(...p));g.lineTo(pts.at(-1)[0],h-28);g.fill();g.globalAlpha=1;path(g,pts,col)});
    const bb=book.bids[0],ba=book.asks[0],micro=((book.mid+.05)*bb+(book.mid-.05)*ba)/(bb+ba);
    return read([["Mid",book.mid.toFixed(2)],["Spread","0.10"],["Top imbalance",pct((bb-ba)/(bb+ba))],["Microprice",micro.toFixed(3)]])+`<p class="note">${book.last}. Simulated book.</p>`}},
 "Backtest":{ui:()=>ctl("fast","Fast average",5,50,1,v=>v+"d")+ctl("slow","Slow average",30,200,5,v=>v+"d")+ctl("cost","Cost per trade",0,50,1,v=>v+" bps")+`<button type="button" class="btn sm" data-seed>New price path</button>`,
  draw(g,w,h){const r=A.rng(P.seed*13+1),N=756,px=[100];let drift=.0004;for(let i=1;i<N;i++){if(r()<.012)drift=(r()-.47)*.003;px.push(px[i-1]*Math.exp(drift+.012*A.gauss(r)))}
    const ma=(i,n)=>{let s=0;for(let k=i-n+1;k<=i;k++)s+=px[k];return s/n};let pos=0,eq=1,trades=0,peak=1,dd=0;const e=[],bh=[],rets=[];const start=200;
    for(let i=start;i<N;i++){const ret=px[i]/px[i-1]-1,want=ma(i-1,P.fast)>ma(i-1,P.slow)?1:0;let net=want*ret;if(want!==pos){net-=P.cost/1e4;trades++;pos=want}eq*=1+net;rets.push(net);peak=Math.max(peak,eq);dd=Math.max(dd,1-eq/peak);e.push(eq);bh.push(px[i]/px[start-1])}
    const all=[...e,...bh],lo=Math.min(...all),hi=Math.max(...all),pt=(v,i)=>[i/(e.length-1)*w,h-28-(v-lo)/(hi-lo||1)*(h-60)];axes(g,w,h,"trading days →","equity · grey is buy and hold");
    path(g,bh.map(pt),"#777a80");path(g,e.map(pt),"#f5f5f5",2);
    const m=rets.reduce((a,b)=>a+b,0)/rets.length,sd=Math.sqrt(rets.reduce((a,b)=>a+(b-m)**2,0)/rets.length);
    return read([["Strategy return",pct(eq-1)],["Buy and hold",pct(bh.at(-1)-1)],["Max drawdown",pct(dd)],["Sharpe (rf 0)",(sd?m/sd*Math.sqrt(252):0).toFixed(2)],["Position changes",trades]])+`<p class="note">Signal uses yesterday's close, so there is no look-ahead. Synthetic prices.</p>`}}
};
let model="Portfolio",out;
const draw=()=>{const[g,w,h]=A.fit(cv);out.innerHTML=MODELS[model].draw(g,w,h)};
const mount=()=>{side.innerHTML=MODELS[model].ui()+"<div></div>";out=side.lastElementChild;draw()};
$("#finTabs").innerHTML=Object.keys(MODELS).map(m=>`<button type="button" class="btn sm" data-m="${m}" aria-pressed="${m===model}">${m}</button>`).join("");
$("#finTabs").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;model=b.dataset.m;$$("[data-m]",$("#finTabs")).forEach(x=>x.setAttribute("aria-pressed",x===b));mount()};
side.addEventListener("input",e=>{const k=e.target.dataset.k;if(!k)return;P[k]=+e.target.value;
  const f={cap:pct,rf:pct,conf:pct,vol:pct,size:v=>v*10,fast:v=>v+"d",slow:v=>v+"d",cost:v=>v+" bps",days:v=>v}[k];$("#v_"+k).textContent=f(P[k]);draw()});
side.addEventListener("click",e=>{const m=e.target.closest("[data-mk]");if(m){market(m.dataset.mk==="1");draw()}if(e.target.closest("[data-seed]")){P.seed++;draw()}});
mount();new ResizeObserver(draw).observe(cv);
let finSeen=false;new IntersectionObserver(([e])=>finSeen=e.isIntersecting).observe(cv);
setInterval(()=>{if(model!=="Order book"||!finSeen||A.reduced||document.hidden)return;for(const q of [book.bids,book.asks]){const i=Math.random()*20|0;q[i]=Math.max(10,q[i]+((Math.random()-.5)*40|0))}draw()},450);

/* ── sound deck ── */
let ac,filter,wet,an,data,drone=null;
function audio(){
  if(ac){ac.resume();return true}
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;ac=new C();
  filter=ac.createBiquadFilter();an=ac.createAnalyser();an.fftSize=1024;data=new Uint8Array(an.frequencyBinCount);
  const master=ac.createGain();master.gain.value=.55;const comp=ac.createDynamicsCompressor();
  const verb=ac.createConvolver(),len=ac.sampleRate*2.6,ir=ac.createBuffer(2,len,ac.sampleRate);
  for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
  verb.buffer=ir;wet=ac.createGain();
  filter.connect(master);filter.connect(verb);verb.connect(wet);wet.connect(master);master.connect(comp);comp.connect(an);an.connect(ac.destination);
  apply();return true;
}
const apply=()=>{$("#cutV").textContent=$("#cut").value+" Hz";$("#relV").textContent=(+$("#rel").value).toFixed(1)+" s";$("#verbV").textContent=Math.round($("#verb").value*100)+"%";
  if(filter){filter.frequency.value=+$("#cut").value;wet.gain.value=+$("#verb").value}};
["cut","rel","verb"].forEach(id=>$("#"+id).oninput=apply);apply();
A.audio={level:()=>{if(!an)return null;an.getByteFrequencyData(data);return data}};
const freq=n=>261.6256*Math.pow(2,n/12);
function note(n){
  if(!audio())return;const t=ac.currentTime,g=ac.createGain(),rel=+$("#rel").value;g.connect(filter);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.25+rel);
  [[1,$("#wave").value,1],[2.001,"sine",.25]].forEach(([m,type,a])=>{const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.value=freq(n)*m;v.gain.value=a;o.connect(v);v.connect(g);o.start(t);o.stop(t+rel+.4)});
  const k=$(`[data-n="${n}"]`,$("#keys"));if(k){k.classList.add("on");setTimeout(()=>k.classList.remove("on"),180)}
  loop();
}
const KB="awsedftgyhujk",NAMES=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],keys=$("#keys");
{let whites=0;const total=8;for(let n=0;n<13;n++){const black=NAMES[n%12].length>1,b=document.createElement("button");b.type="button";b.dataset.n=n;b.className="key"+(black?" black":"");b.textContent=KB[n].toUpperCase();b.setAttribute("aria-label","Play "+NAMES[n%12]);
  if(black){b.style.left=`${(whites-.3)/total*100}%`;b.style.width=`${.6/total*100}%`}else whites++;
  b.onpointerdown=()=>note(n);b.onclick=e=>{if(e.detail===0)note(n)};keys.append(b)}}
$("#deck").addEventListener("keydown",e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.tagName==="SELECT")return;const i=KB.indexOf(e.key.toLowerCase());if(i>=0){e.preventDefault();note(i)}});
const SCAPES={"Obsidian drone":[-24,-17,-12],"Harbour at 5 AM":[-20,-13,-5,-1],"Charcoal room":[-21,-14,-9,-6]};
const scapes=$("#scapes");
scapes.innerHTML=Object.keys(SCAPES).map(s=>`<button type="button" class="btn sm" aria-pressed="false" data-s="${s}">▶ ${s}</button>`).join("");
scapes.onclick=e=>{const b=e.target.closest("[data-s]");if(!b||!audio())return;const was=drone&&drone.name;
  if(drone){const d=drone,t=ac.currentTime;d.g.gain.setTargetAtTime(0,t,.4);d.o.forEach(o=>o.stop(t+2.5));drone=null}
  if(was!==b.dataset.s){const g=ac.createGain();g.gain.value=0;g.gain.setTargetAtTime(.09,ac.currentTime,1);g.connect(filter);
    const o=SCAPES[b.dataset.s].flatMap((n,i)=>[-4,4].map(c=>{const o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),v=ac.createGain();o.type=i?"sine":"triangle";o.frequency.value=freq(n);o.detune.value=c;
      l.frequency.value=.05+i*.037;lg.gain.value=.35;v.gain.value=.5;l.connect(lg);lg.connect(v.gain);o.connect(v);v.connect(g);o.start();l.start();return [o,l]}).flat());
    drone={name:b.dataset.s,g,o}}
  $$("[data-s]",scapes).forEach(x=>{const on=!!drone&&drone.name===x.dataset.s;x.setAttribute("aria-pressed",on);x.textContent=(on?"■ ":"▶ ")+x.dataset.s});loop()};
A.stopSound=()=>{const b=drone&&$$("[data-s]",scapes).find(x=>x.dataset.s===drone.name);b&&b.click()};
let running=false,quiet=0;
function vizFrame(){
  const[g,w,h]=A.fit($("#viz"));const d=A.audio.level();let e=0;
  for(let i=0;i<96;i++){const v=d?d[i*2]/255:0;e+=v;g.fillStyle=`rgba(214,214,214,${.25+v*.75})`;g.fillRect(i*w/96+1,h/2-v*h*.46-1,w/96-2,v*h*.92+2)}
  if(an){const td=new Uint8Array(an.fftSize);an.getByteTimeDomainData(td);g.strokeStyle="#8b8e94";g.beginPath();for(let x=0;x<w;x+=2){const y=td[x/w*td.length|0]/255*h;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
  quiet=e<.3&&!drone?quiet+1:0;if(an&&quiet<60)requestAnimationFrame(vizFrame);else running=false;
}
function loop(){quiet=0;if(!running){running=true;requestAnimationFrame(vizFrame)}}
new ResizeObserver(()=>{if(!running)vizFrame()}).observe($("#viz"));
A.renderTracks=()=>{$("#tracks").innerHTML=`<div class="mono">Performance archive</div>`+A.data.music.map((m,i)=>`<div class="track"><span class="mono">${String(i+1).padStart(2,"0")}</span><div><b>${A.esc(m.title)}</b><div class="note">${A.esc(m.context)}</div></div>${A.url(m.link)?`<a class="btn sm" href="${A.esc(m.link)}" target="_blank" rel="noopener">Listen ↗</a>`:'<span class="mono">No link yet</span>'}</div>`).join("")};
})();
