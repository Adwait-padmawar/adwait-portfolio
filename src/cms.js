(()=>{
const A=ADWAIT,{$,$$,esc}=A;
const panel=$("#cms");let draft,section="identity",dirty=false,dl=null;
if(window.claude?.use) window.claude.use("downloads").then(d=>dl=d).catch(()=>{});
const NAMES={identity:"Identity",room:"3D hotspots",software:"Software stack",electronics:"Electronics",art:"Art",sports:"Sports",music:"Music",projects:"Projects",internships:"Internships",leadership:"Leadership",achievements:"Achievements",about:"About",contact:"Contact"};
const label=k=>k.replace(/([A-Z])/g," $1");
const at=p=>p.reduce((o,k)=>o[k],draft);
const tpl=p=>{let d=A.defaults;for(const k of p)d=d?.[typeof k==="number"?0:k];const t=d&&d.length?A.blank(d[0]):"";return t};
const title=(v,i)=>typeof v==="object"?(v.title||v.name||v.group||v.role||v.label||"New item"):`Item ${i+1}`;
const open=new Set();

function field(v,path,key){
  const p=esc(JSON.stringify(path));
  if(Array.isArray(v)) return `<div class="f"><span>${esc(label(String(key)))}</span>${v.map((it,i)=>{const q=esc(JSON.stringify([...path,i]));const ctr=`<div class="row" style="margin:8px 0"><button type="button" class="btn sm" data-a="up" data-p="${q}" aria-label="Move up">↑</button><button type="button" class="btn sm" data-a="down" data-p="${q}" aria-label="Move down">↓</button><button type="button" class="btn sm" data-a="dup" data-p="${q}">Duplicate</button><button type="button" class="btn sm" data-a="del" data-p="${q}">Remove</button></div>`;
      return typeof it==="object"?`<details data-d="${q}" ${open.has(JSON.stringify([...path,i]))?"open":""}><summary>${esc(title(it,i))}</summary><div>${ctr}${fields(it,[...path,i])}</div></details>`:`<div>${field(it,[...path,i],title(it,i))}${ctr}</div>`}).join("")}
      <div><button type="button" class="btn sm" data-a="add" data-p="${p}">+ Add</button></div></div>`;
  if(v&&typeof v==="object") return fields(v,path);
  const id="c_"+path.join("_"),cap=`<span>${esc(label(String(key)))}</span>`;
  if(typeof v==="boolean") return `<label class="f" for="${id}">${cap}<input type="checkbox" id="${id}" data-p="${p}" ${v?"checked":""} style="justify-self:start"></label>`;
  if(key==="image") return `<div class="f">${cap}${A.img(v)?`<img src="${esc(v)}" alt="">`:""}<input type="file" accept="image/*" id="${id}" data-p="${p}" aria-label="Upload image"><input type="text" data-p="${p}" value="${esc(v.startsWith("data:")?"":v)}" placeholder="${v.startsWith("data:")?"Uploaded image stored":"or image URL / file path"}" aria-label="Image URL">${v?`<button type="button" class="btn sm" data-a="noimg" data-p="${p}">Remove image</button>`:""}</div>`;
  const long=String(v).length>60||/note|text|summary|areas|work|problem|architecture|process|results|philosophy|background|description|outcome|subhead|quote|pins/.test(key);
  return `<label class="f" for="${id}">${cap}${long?`<textarea id="${id}" data-p="${p}">${esc(v)}</textarea>`:`<input type="text" id="${id}" data-p="${p}" value="${esc(v)}">`}</label>`;
}
const fields=(o,path)=>Object.entries(o).map(([k,v])=>field(v,[...path,k],k)).join("");

const say=m=>{$("#cmsMsg").textContent=m};
function body(){const b=$(".cms-body",panel),y=b.scrollTop;b.innerHTML=field(draft[section],[section],NAMES[section]);b.scrollTop=y}
function shell(){
  panel.innerHTML=`<div class="cms-head"><strong style="font-family:var(--head)">Edit Archive</strong><select id="cmsSec" aria-label="Section" style="flex:1;width:auto;min-width:130px">${Object.keys(NAMES).map(k=>`<option value="${k}" ${k===section?"selected":""}>${NAMES[k]}</option>`).join("")}</select><button type="button" class="btn sm" data-a="close">Close</button></div>
  <div class="cms-body"></div>
  <div class="cms-foot"><button type="button" class="btn sm solid" data-a="save">Save</button><button type="button" class="btn sm" data-a="json">Export JSON</button><button type="button" class="btn sm" data-a="code">Export code</button><button type="button" class="btn sm" data-a="copy">Copy JSON</button><label class="btn sm" tabindex="0" id="impLabel">Import<input type="file" id="cmsImp" accept=".json,application/json" hidden></label><button type="button" class="btn sm" data-a="reset">Discard local draft</button>
  <div id="cmsMsg" role="status"></div><textarea id="cmsCode" hidden readonly aria-label="Exported data"></textarea></div>`;
  body();
  say(A.store.get(A.KEY)?"A saved draft is active in this browser.":"Saving keeps changes in this browser. Export to publish them.");
}
function commit(){
  A.data=structuredClone(draft);const ok=A.store.set(A.KEY,JSON.stringify(draft));A.renderAll();dirty=false;
  say(ok?"Saved in this browser.":"Applied, but this browser could not store it (storage full or blocked). Export now to keep it.");
}
async function save(filename,text){
  const box=$("#cmsCode");box.hidden=false;box.value=text;
  if(window.claude){ if(dl){try{await dl.save({filename,data:text});say(filename+" saved.")}catch(e){say("Download was not completed. Copy the text below instead.")}} else say("Downloads are unavailable here. Copy the text below.");return}
  const a=document.createElement("a"),u=URL.createObjectURL(new Blob([text],{type:"text/plain"}));a.href=u;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);say(filename+" downloaded.");
}
const json=()=>JSON.stringify(draft,null,2);
function openCms(which){if(typeof which==="string"&&NAMES[which])section=which;draft=structuredClone(A.data);dirty=false;panel.hidden=false;shell();$("#cmsSec").focus()}
function closeCms(){panel.hidden=true;$("#editBtn").focus({preventScroll:true})}
A.openCms=openCms;
$("#editBtn").onclick=()=>panel.hidden?openCms():closeCms();
$("#intAdd").onclick=()=>openCms("internships");

const armed=(b,word)=>{if(b.dataset.armed)return true;b.dataset.armed=1;const o=b.textContent;b.textContent=word;setTimeout(()=>{delete b.dataset.armed;b.textContent=o},3000);return false};
panel.addEventListener("click",async e=>{
  const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,p=b.dataset.p?JSON.parse(b.dataset.p):null;
  if(a==="close"){if(dirty&&!armed(b,"Discard edits?"))return;closeCms()}
  else if(a==="save")commit();
  else if(a==="json")save("portfolio.json",json());
  else if(a==="code")save("data.js","window.PORTFOLIO_DATA = "+json()+";\n");
  else if(a==="copy"){const box=$("#cmsCode");box.hidden=false;box.value=json();if(!await A.copy(box.value,b))box.select();say("Full archive as JSON.")}
  else if(a==="reset"){if(!armed(b,"Confirm discard"))return;A.store.del(A.KEY);A.load();A.renderAll();draft=structuredClone(A.data);dirty=false;shell();say("Draft discarded. Showing the published data.")}
  else if(a==="add"){const list=at(p),t=tpl(p);list.push(structuredClone(t));open.add(JSON.stringify([...p,list.length-1]));dirty=true;body()}
  else if(a==="noimg"){at(p.slice(0,-1))[p.at(-1)]="";dirty=true;body()}
  else{const i=p.at(-1),list=at(p.slice(0,-1));
    if(a==="del"){if(!armed(b,"Confirm remove"))return;list.splice(i,1)}
    if(a==="dup")list.splice(i+1,0,structuredClone(list[i]));
    const j=a==="up"?i-1:a==="down"?i+1:i;if(j!==i&&j>=0&&j<list.length)[list[i],list[j]]=[list[j],list[i]];
    open.clear();dirty=true;body()}
});
panel.addEventListener("toggle",e=>{const d=e.target.dataset?.d;if(d)e.target.open?open.add(d):open.delete(d)},true);
panel.addEventListener("input",e=>{const t=e.target;if(!t.dataset.p||t.type==="file")return;const p=JSON.parse(t.dataset.p);at(p.slice(0,-1))[p.at(-1)]=t.type==="checkbox"?t.checked:t.value;dirty=true});
panel.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();closeCms()}if(e.key==="Enter"&&e.target.id==="impLabel")$("#cmsImp").click()});
panel.addEventListener("change",async e=>{
  const t=e.target;
  if(t.id==="cmsSec"){section=t.value;open.clear();$(".cms-body",panel).scrollTop=0;body();return}
  if(t.id==="cmsImp"){try{const v=JSON.parse(await t.files[0].text());if(!v||typeof v!=="object"||!v.identity)throw 0;draft=A.shape(A.base,v);dirty=true;body();say("Imported. Press Save to apply.")}catch(err){say("That file is not an ADWAIT archive. Choose a portfolio.json exported from here.")}t.value="";return}
  if(t.type==="file"&&t.files[0]){try{const img=await createImageBitmap(t.files[0]),k=Math.min(1,1400/Math.max(img.width,img.height)),c=document.createElement("canvas");c.width=img.width*k;c.height=img.height*k;const g=c.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
      const p=JSON.parse(t.dataset.p);at(p.slice(0,-1))[p.at(-1)]=c.toDataURL("image/jpeg",.82);dirty=true;body();say("Image added. Press Save to apply.")}catch(err){say("That image could not be read. Try a JPEG or PNG.")}}
});
})();
