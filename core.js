"use strict";
const $=s=>document.querySelector(s),view=$("#view"),STORE="btp_toolkit_v2";
let S={fav:[],rec:[],note:"",lang:"en",light:false,used:0},cur={p:"home"};
const load=d=>{if(!d||typeof d!=="object")return;if(Array.isArray(d.fav))S.fav=d.fav.filter(x=>typeof x==="string");if(Array.isArray(d.rec))S.rec=d.rec.filter(x=>typeof x==="string").slice(0,8);if(typeof d.note==="string")S.note=d.note;if(typeof d.lang==="string")S.lang=d.lang;if(typeof d.light==="boolean")S.light=d.light;if(Number.isFinite(d.used))S.used=d.used};
try{load(JSON.parse(localStorage.getItem(STORE)||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}};
const t=k=>(words[S.lang]||words.en)[k]||words.en[k];
const toast=m=>{const e=$("#toast");e.textContent=m;e.classList.add("show");clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove("show"),1800)};
const copy=s=>navigator.clipboard.writeText(s).then(()=>toast("✓ "+t("copy")),()=>toast("Copy failed"));
const dl=(n,b)=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};
const rnd=n=>{const a=new Uint32Array(1),lim=4294967296-4294967296%n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n};
const hex=async(a,s)=>[...new Uint8Array(await crypto.subtle.digest(a,new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,"0")).join("");
// text-in / text-out helper: acts = [[label, fn(text)]]
function tx(b,acts,hide){
 b.innerHTML=`${hide?"":`<div class="field"><textarea id="i" placeholder="${t("enter")}"></textarea></div>`}<div class="actions">${acts.map((a,i)=>`<button class="btn ${i?"":"primary"}" data-i="${i}">${a[0]}</button>`).join("")}<button class="btn" id="cp">${t("copy")}</button></div><div class="output" id="o"></div>`;
 b.querySelectorAll("[data-i]").forEach(x=>x.onclick=async()=>{try{$("#o").textContent=await acts[x.dataset.i][1](hide?"":$("#i").value)}catch(e){$("#o").textContent="⚠ "+e.message}});
 $("#cp").onclick=()=>copy($("#o").textContent);
}
