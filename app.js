"use strict";
const byId=l=>l.map(i=>T.find(x=>x.id===i)).filter(Boolean);
const card=x=>{const f=S.fav.includes(x.id);return`<div class="card tool" data-id="${x.id}"><div class="tooltop"><div class="toolico">${x.i}</div><button class="fav ${f?"on":""}" data-fav="${x.id}" aria-label="Favorite">${f?"★":"☆"}</button></div><h3>${x.n}</h3><p>${x.d}</p></div>`};
const grid=l=>l.length?`<div class="grid">${l.map(card).join("")}</div>`:`<div class="empty">${t("empty")}</div>`;
const head=h=>`<div class="secthead"><h2>${h}</h2></div>`;
function page(p,a){
 if(p==="home"){const q=[...new Set([...S.fav,...S.rec])].slice(0,6);
  return`<section class="hero"><span class="eyebrow"><i class="dot"></i> ${T.length}+ FREE TOOLS · PRIVACY-FIRST</span><h1>${t("welcome")}</h1><p>${t("desc")}</p><div class="heroactions"><button class="btn primary" data-go="all">${t("explore")}</button></div></section><div class="stats">${[[t("available"),T.length],[t("used"),S.used],[t("saved"),S.fav.length],[t("recentStat"),S.rec.length]].map(s=>`<div class="stat"><div class="statlabel">${s[0]}</div><div class="statnum">${s[1]}</div></div>`).join("")}</div>${q.length?`<div class="section">${head(t("quick"))}${grid(byId(q))}</div>`:""}<div class="section">${head("Categories")}<div class="actions">${["Password","Text","Image","Developer","Converter","Calculator","Utility"].map(c=>`<button class="btn" data-gc="${c}">${c} · ${T.filter(x=>x.c===c).length}</button>`).join("")}</div></div><div class="section">${head(t("popular"))}${grid(T.slice(0,12))}</div>`}
 if(p==="all")return head(t("all"))+grid(T);
 if(p==="favorites")return head(t("favorites"))+grid(byId(S.fav));
 if(p==="recent")return head(t("recent"))+grid(byId(S.rec));
 if(p==="cat")return head(a)+grid(T.filter(x=>x.c===a));
 if(p==="notes")return head(t("notes"))+`<div class="card"><textarea id="nt" style="min-height:320px" placeholder="${t("enter")}">${S.note.replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea><p class="hint">Saved automatically in this browser.</p></div>`;
 if(p==="privacy")return head(t("privacy"))+`<div class="card"><p class="hint">All tools run inside your browser. Passwords, text and images are never sent to a server. This site uses Google Analytics for anonymous visit statistics only; nothing you type into a tool is shared. Favorites, recent tools and notes are stored only in this browser (localStorage).</p><div class="actions"><button class="btn" id="wipe">Delete all local data</button></div></div>`;
 if(p==="backup")return head(t("backup"))+`<div class="card"><p class="hint">Save your favorites, recent tools and notes to a file, or restore them from one.</p><div class="actions"><button class="btn primary" id="ex">Export backup</button></div><div class="field"><label>Restore from backup file</label><input type="file" id="im" accept=".json"></div></div>`;
 if(p==="about")return head(t("about"))+`<div class="card"><p class="hint">BlueToPassword is a collection of privacy-first browser tools — ${T.length} tools so far. Created by JIGAR SOLANKI.</p></div>`;
 return"";
}
function bind(p){
 if(p==="notes")$("#nt").oninput=e=>{S.note=e.target.value;save()};
 if(p==="privacy")$("#wipe").onclick=()=>{if(confirm("Delete favorites, recents and notes?")){S={fav:[],rec:[],note:"",lang:S.lang,light:S.light,used:0};save();go("home")}};
 if(p==="backup"){$("#ex").onclick=()=>dl("btp-backup.json",new Blob([JSON.stringify(S)],{type:"application/json"}));
  $("#im").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(x=>{try{load(JSON.parse(x));save();toast("✓ Restored");go("home")}catch(err){toast("Invalid backup file")}})}}
}
function go(p,a){
 cur={p,a};document.title="BlueToPassword — 100+ Free Online Tools";
 document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.page?b.dataset.page===p:p==="cat"&&b.dataset.cat===a));
 view.innerHTML=page(p,a);bind(p);$("#sidebar").classList.remove("open");scrollTo(0,0);
}
function openTool(id){
 const x=T.find(a=>a.id===id);if(!x)return;document.title=x.n+" — BlueToPassword";
 S.rec=[id,...S.rec.filter(a=>a!==id)].slice(0,8);S.used++;save();
 view.innerHTML=`<div class="toolpage"><button class="btn" id="bk">${t("back")}</button><h1>${x.i} ${x.n}</h1><p class="hint">${x.d}</p><div class="card" id="tb"></div></div>`;
 $("#bk").onclick=()=>go(cur.p,cur.a);
 try{x.r($("#tb"))}catch(e){$("#tb").textContent="⚠ "+e.message}
 scrollTo(0,0);
}
view.onclick=e=>{
 const f=e.target.closest("[data-fav]");
 if(f){const i=f.dataset.fav;S.fav=S.fav.includes(i)?S.fav.filter(x=>x!==i):[...S.fav,i];save();return go(cur.p,cur.a)}
 const k=e.target.closest("[data-gc]");if(k)return go("cat",k.dataset.gc);const g=e.target.closest("[data-go]");if(g)return go(g.dataset.go);
 const c=e.target.closest(".tool");if(c)openTool(c.dataset.id);
};
document.querySelectorAll(".nav button").forEach(b=>b.onclick=()=>b.dataset.cat?go("cat",b.dataset.cat):go(b.dataset.page));
$("#menu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#search").oninput=e=>{const q=e.target.value.toLowerCase().trim();if(!q)return go(cur.p,cur.a);view.innerHTML=head(t("all"))+grid(T.filter(x=>(x.n+" "+x.d+" "+x.c).toLowerCase().includes(q)))};
addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$("#search").focus()}});
$("#theme").onclick=()=>{S.light=!S.light;document.body.classList.toggle("light",S.light);save()};
function applyLang(){
 if(!words[S.lang])S.lang="en";
 $("#search").placeholder=t("search");$("#language").value=S.lang;document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="ar"?"rtl":"ltr";
 document.querySelectorAll("[data-k]").forEach(e=>e.textContent=t(e.dataset.k));
}
$("#language").onchange=e=>{S.lang=e.target.value;save();applyLang();go(cur.p,cur.a)};
try{if(!localStorage.getItem(STORE))S.light=matchMedia("(prefers-color-scheme: light)").matches}catch(e){}
document.body.classList.toggle("light",S.light);
try{applyLang();go("home")}catch(e){view.innerHTML=`<div class="empty">⚠ ${e.message}</div>`}
