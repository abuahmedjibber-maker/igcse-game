/* Engineering the Vision · Module 17 · shared mission game engine
   Qitaf Higher Institute Training · Professional Qualification Programme
   A mission page defines window.MISSION (see data.js in each folder) and then loads this file. */
(function(){
"use strict";
const RAW = window.MISSION;
if(!RAW){document.body.insertAdjacentHTML("beforeend","<p style='padding:20px'>Mission data missing.</p>");return}

const DISC = {
  civil:{label:"Civil",who:"Eng. Faisal Al-Otaibi",ini:"FO",role:"Package Manager: structures and metro interchange",col:"var(--civil)"},
  elec:{label:"Electrical",who:"Eng. Noura Al-Qahtani",ini:"NQ",role:"Substation, smart grid and solar canopies",col:"var(--elec)"},
  mech:{label:"Mechanical",who:"Eng. Abdullah Al-Harbi",ini:"AH",role:"District cooling plant and HVAC",col:"var(--mech)"}
};
const PAL = ["#E3B95A","#7CC6E8","#A9EBC8","#F2846F","#C9B8F0","#F2D592"];
const DEFAULT_CAST = [["FO","Eng. Faisal Al-Otaibi","Civil · structures and metro interchange","var(--civil)"],["NQ","Eng. Noura Al-Qahtani","Electrical · substation, smart grid, solar","var(--elec)"],["AH","Eng. Abdullah Al-Harbi","Mechanical · district cooling and HVAC","var(--mech)"],["SD","Eng. Saad Al-Dossary","Client representative, Wahat Development Co.","#A9EBC8"],["JK","Mr. Kim Ji-ho","JV Project Director (Korean), formal","#C9B8F0"],["SH","Ms. Sarah Hughes","Lead consultant (British), direct","#F2D592"],["LW","Mr. Li Wei","MEP subcontractor manager (Chinese), relationship-first","#F2846F"],["ER","Ms. Elena Ruiz","BIM Manager (Spanish), works remotely from Madrid","#7CC6E8"]];

/* ---------- state ---------- */
const PKEY = "qitaf-m17-profile";
const KEY = "qitaf-m17-mission"+RAW.num+"-v1";
function rd(k){try{const r=localStorage.getItem(k);return r?JSON.parse(r):null}catch(e){return null}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let P = rd(PKEY);
if(!P){const m1=rd("qitaf-m17-mission01-v1");P={name:m1&&m1.name||"",disc:m1&&m1.disc||"",timer:m1?m1.timer!==false:true,sound:m1?m1.sound!==false:true}}
let S = Object.assign({res:{},mist:[],hist:[],unlockAll:false}, rd(KEY)||{});
function save(){wr(PKEY,P);wr(KEY,S)}

function resolve(o){
  if(Array.isArray(o))return o.map(resolve);
  if(o&&typeof o==="object"){
    const k=Object.keys(o);
    if(k.length&&k.length<=3&&k.every(x=>x==="civil"||x==="elec"||x==="mech"))return resolve(o[P.disc]!==undefined?o[P.disc]:o.civil);
    const r={};k.forEach(x=>r[x]=resolve(o[x]));return r;
  }
  return o;
}
let M = resolve(RAW);
const ST = ()=>M.stations.map((s,i)=>Object.assign({id:"s"+(i+1),n:String(i+1).padStart(2,"0")},s));

/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
function h(html){const t=document.createElement("template");t.innerHTML=html.trim();return t.content.firstElementChild}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function strip(s){const d=document.createElement("div");d.innerHTML=String(s);return d.textContent}
function ini(name){return String(name).replace(/^(Eng\.|Mr\.|Ms\.|Mrs\.|Dr\.)\s*/,"").split(/\s+/).map(w=>w[0]).join("").slice(0,2).toUpperCase()}
function totalPts(){return Object.values(S.res).reduce((s,r)=>s+(r.score||0),0)}
function doneCount(){return ST().filter(s=>S.res[s.id]&&S.res[s.id].done).length}
function stars(r){if(!r||!r.max)return 0;const p=r.score/r.max;return p>=.9?3:p>=.7?2:p>=.5?1:0}
/* ---------- scoring: accuracy alone decides percent, stars, badge and certificate; speed points are extra ---------- */
function ratio(r){return r&&r.max?r.score/r.max:0}
function better(a,b){const x=ratio(a),y=ratio(b);return x>y||(x===y&&(a.bonus||0)>=(b.bonus||0))}
function bonusPts(){return Object.values(S.res).reduce((s,r)=>s+(r.bonus||0),0)}
function pts(score,bonus){return score+(bonus?' <span class="spd">+'+bonus+' speed</span>':"")}
/* saves made before version 2 mixed the speed bonus into score and max: count them against the accuracy maximum, never lower than before */
function migrate(ids,fair){
  if(S.v===2)return;
  const old=Object.values(S.res).reduce((s,r)=>s+(r.score||0),0),last=S.hist&&S.hist[S.hist.length-1];
  ids.forEach(id=>{const r=S.res[id],f=fair(id);if(r&&f&&r.max>f){const sc=Math.min(r.score,f);r.bonus=r.score-sc;r.score=sc;r.max=f}});
  if(ids.every(id=>S.res[id]&&S.res[id].done)){S.kept=true;if(last&&last.pts===old)last.pts=totalPts()}
  S.v=2;
}
/* ---------- save and resume inside a station ---------- */
function checkpoint(k,g){S.run=S.run||{};S.run[CUR.st.id]={k,g:g||null,score:CUR.score,max:CUR.max,bonus:CUR.bonus,disc:P.disc,sig:sig(CUR.st),at:Date.now()};save()}
function ckItem(o,k){checkpoint(CUR.gi,{o,k})}
function ckGame(){checkpoint(CUR.gi+1,null)}
function getRun(st){const r=S.run&&S.run[st.id];return r&&r.disc===P.disc&&r.sig===sig(st)&&r.score<=r.max?r:null}
function dropRun(id){if(S.run)delete S.run[id]}
function prog(n,shuf){const g=CUR.g;CUR.g=null;
  if(g&&Array.isArray(g.o)&&g.o.length===n&&g.o.every(x=>x>=0&&x<n)&&g.k>0&&g.k<n)return {o:g.o.slice(),k:g.k};
  const o=Array.from({length:n},(x,i)=>i);return {o:shuf?shuffle(o):o,k:0}}
function resumeNote(run){return run?`<div class="panel row" style="justify-content:space-between"><div><b style="font-family:var(--f-display)">You stopped in the middle of this station.</b><div class="small muted">${run.score} points are saved. Continue from there, or start the station again.</div></div><div class="row"><button class="btn gold" id="rsGo">Continue</button><button class="btn ghost" id="rsNew">Start again</button></div></div>`:""}
/* ---------- focus and scrolling ---------- */
function focusOn(e){if(!e)return;if(!/^(BUTTON|A|INPUT)$/.test(e.tagName))e.setAttribute("tabindex","-1");e.focus({preventScroll:true})}
function toTop(){window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
/* accuracy maximum of each game */
function fairGame(g){switch(g.type){
  case "mcq":return g.items.length*10;case "twostep":return g.items.length*15;case "sort":return g.cards.length*10;
  case "match":case "memory":return g.pairs.length*10;
  case "order":return g.rounds.reduce((s,r)=>s+r.parts.length*10+(r.trap?10:0),0);
  case "boss":return g.stages.length*15+(g.criteria||[]).filter(c=>c.id!=="time").length*5}return 0}
function sig(st){return st.games.map(g=>g.type+fairGame(g)).join()}
migrate(ST().map(s=>s.id),id=>{const s=ST().find(x=>x.id===id);return s.games.reduce((a,g)=>a+fairGame(g),0)});
function badgeOn(pct){return doneCount()===ST().length&&(pct>=70||!!S.kept)}
function starHtml(n){return '<span class="stars" aria-label="'+n+' of 3 stars">'+[0,1,2].map(i=>i<n?"★":'<span class="off">★</span>').join("")+"</span>"}
const app=$("#app");

/* ---------- HUD ---------- */
function buildHud(){
  const n=ST().length;
  $("#hud").innerHTML=`<div class="in">
    <div class="brand"><b>ENGINEERING THE VISION</b><span>Module 17 · ${esc(M.code||("Mission "+M.num))} · <a href="../" style="color:var(--gold2)">All missions</a></span></div>
    <div class="sp"></div>
    <span class="chip" id="hudName" hidden></span>
    <span class="chip">Points <span class="mono" id="hudPts">0</span></span>
    <span class="chip">Stations <span class="mono" id="hudSt">0/${n}</span></span>
    <button class="iconbtn" id="sndBtn" title="Sound on or off">Sound: on</button>
    <button class="iconbtn" id="mapBtn" hidden>Mission map</button></div>`;
  $("#sndBtn").onclick=()=>{P.sound=!P.sound;save();hud()};
  $("#mapBtn").onclick=()=>{stopAll();renderMap()};
}
function hud(){
  $("#hudPts").innerHTML=pts(totalPts(),bonusPts());
  $("#hudSt").textContent=doneCount()+"/"+ST().length;
  const n=$("#hudName");
  if(P.name){n.hidden=false;n.textContent=P.name+(P.disc?" · "+DISC[P.disc].label:"")}else n.hidden=true;
  $("#sndBtn").textContent="Sound: "+(P.sound?"on":"off");
}

/* ---------- sound + fx ---------- */
let AC=null;
function tone(f,d,type,v){if(!P.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.value=f;o.connect(g);g.connect(AC.destination);const t=AC.currentTime;g.gain.setValueAtTime(v||.06,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d)}catch(e){}}
const sfx={ok(){tone(660,.12,"triangle");setTimeout(()=>tone(990,.16,"triangle"),90)},no(){tone(180,.25,"sawtooth",.04)},win(){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>tone(f,.22,"triangle"),i*120))},tick(){tone(1200,.04,"square",.02)}};
function pop(txt,x,y){const p=h('<div class="pop">'+txt+'</div>');p.style.left=(x||innerWidth/2)+"px";p.style.top=(y||innerHeight/2)+"px";document.body.appendChild(p);setTimeout(()=>p.remove(),1000)}
function toast(t){const e=h('<div class="toast" role="status">'+esc(t)+'</div>');document.body.appendChild(e);setTimeout(()=>e.remove(),2200)}
function confetti(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const c=$("#confetti"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;
  const P2=Array.from({length:160},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:4+Math.random()*5,a:Math.random()*6,c:PAL[Math.floor(Math.random()*5)]}));
  let t=0;(function f(){x.clearRect(0,0,c.width,c.height);P2.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.a+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++t<220)requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})();
}
function speak(text){try{if(!("speechSynthesis" in window)){toast("Listening is not supported in this browser");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(strip(text).replace(/[“”…]/g," "));u.lang="en-GB";u.rate=.95;const vs=speechSynthesis.getVoices();const v=vs.find(v=>/en-GB/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
let timers=[];
function stopTimers(){timers.forEach(t=>clearInterval(t));timers=[]}
function stopAll(){stopTimers();try{speechSynthesis.cancel()}catch(e){}}
function foot(){return `<footer><span>Qitaf Higher Institute Training · Professional Qualification Programme for the Engineering Sector</span><span>Module 17 · Engineering the Vision · ${esc(M.code||("Mission "+M.num+" of 8"))}</span></footer>`}

/* =========================================================
   HOME
   ========================================================= */
function renderHome(){
  stopAll();$("#mapBtn").hidden=true;hud();
  const resume=P.name&&P.disc&&Object.keys(S.res).length+Object.keys(S.run||{}).length>0;
  const cast=(M.cast||DEFAULT_CAST);
  app.innerHTML="";
  const el=h(`<section class="fade-in">
    <div class="hero">
      <div class="stack">
        <div class="ar">البرنامج التدريبي في اللغة الإنجليزية</div>
        <div class="eyebrow">Module 17 · ${esc(M.week)} · ${esc(M.code||("Mission "+M.num))}</div>
        <h1>${M.headline}</h1>
        <p class="lead">${M.intro}</p>
        <div class="scenario"><b>The scenario.</b> ${M.scenario}</div>
      </div>
      <form class="panel stack" id="startForm" autocomplete="off">
        <div class="field"><label for="nm">YOUR FULL NAME (for the certificate)</label><input id="nm" maxlength="48" required value="${esc(P.name)}" placeholder="e.g. Eng. Khalid Al-Shehri"></div>
        <div class="field"><label>CHOOSE YOUR DISCIPLINE</label>
          <div class="disc" role="group" aria-label="Discipline">
            ${Object.entries(DISC).map(([k,v])=>`<button type="button" data-d="${k}" aria-pressed="${P.disc===k}"><span class="av" style="background:${v.col}">${v.ini}</span><span style="min-width:0"><b>${v.label}</b><span>Play as ${v.who.replace("Eng. ","")}</span></span></button>`).join("")}
          </div></div>
        <div class="toggles">
          <label class="tog"><input type="checkbox" id="tmr" ${P.timer?"checked":""}> 30-second timer (fast answers earn extra speed points)</label>
          <label class="tog"><input type="checkbox" id="snd" ${P.sound?"checked":""}> Sound effects</label>
        </div>
        <div class="row">
          <button class="btn gold" type="submit">${resume?"Continue mission":"Start mission"}</button>
          ${resume?'<button class="btn ghost" type="button" id="reset">Start this mission again</button>':""}
        </div>
        <p class="small muted" id="err" style="margin:0" hidden></p>
      </form>
    </div>
    ${M.objectives?`<div class="panel" style="margin-top:22px"><div class="infohead"><h3>By the end of this mission you can</h3><span class="eyebrow">Badge: ${esc(M.badge)}</span></div><ul class="crit">${M.objectives.map(o=>`<li class="y"><span class="dot">✓</span>${o}</li>`).join("")}</ul></div>`:""}
    <div class="panel" style="margin-top:22px">
      <div class="infohead"><h3>${esc(M.castTitle||"Meet the WAHAT team")}</h3><span class="muted small">Project WAHAT Smart District (fictional), north Riyadh · Client: Wahat Development Company · Main contractor: Saudi–Korean JV</span></div>
      <div class="grid3">${cast.map(p=>`<div class="row" style="flex-wrap:nowrap"><span class="av" style="background:${p[3]||"#C9B8F0"}">${p[0]}</span><div style="min-width:0"><b style="font-family:var(--f-display)">${p[1]}</b><div class="small muted">${p[2]}</div></div></div>`).join("")}</div>
    </div>
    <div id="share"></div>
    ${foot()}
  </section>`);
  app.appendChild(el);
  el.querySelectorAll(".disc button").forEach(b=>b.onclick=()=>{el.querySelectorAll(".disc button").forEach(x=>x.setAttribute("aria-pressed","false"));b.setAttribute("aria-pressed","true");P.disc=b.dataset.d});
  $("#startForm").onsubmit=e=>{e.preventDefault();const n=$("#nm").value.trim();const er=$("#err");
    if(n.length<3){er.hidden=false;er.textContent="Type your full name so it can appear on your certificate.";return}
    if(!P.disc){er.hidden=false;er.textContent="Choose your discipline: Civil, Electrical or Mechanical.";return}
    P.name=n;P.timer=$("#tmr").checked;P.sound=$("#snd").checked;save();M=resolve(RAW);sfx.ok();renderMap()};
  const r=$("#reset");if(r)r.onclick=()=>{if(!confirm("Start this mission again? This clears your station scores, mistakes and badge for this mission on this device. It cannot be undone."))return;S={v:2,res:{},mist:[],hist:S.hist,unlockAll:false};save();renderHome();focusOn($("#nm"))};
  shareBox($("#share"));
}
function shareBox(host){
  let top=true;try{top=window.self===window.top}catch(e){top=false}
  if(!top||!/^https?:/.test(location.protocol))return;
  const url=location.href.split("#")[0];
  host.appendChild(h(`<div class="panel" style="margin-top:22px"><div class="row" style="align-items:flex-start;gap:20px"><div id="qrbox" class="qr" aria-label="QR code for this game"></div><div class="stack" style="flex:1;min-width:220px;gap:8px"><div class="eyebrow">For the trainer</div><h3>Students join here</h3><p class="muted" style="margin:0">Show this QR code on the projector. Students scan it with their phone camera, type their name, and play. Progress is saved on each student's own device.</p><p class="mono small" style="margin:0;word-break:break-all;color:var(--gold2)">${esc(url)}</p><div class="row"><button class="btn ghost" id="cpy">Copy link</button></div></div></div></div>`));
  $("#cpy").onclick=()=>{navigator.clipboard.writeText(url).then(()=>toast("Link copied"),()=>toast("Copy the link above"))};
  try{if(window.QRCode)new QRCode($("#qrbox"),{text:url,width:150,height:150,colorDark:"#071F19",colorLight:"#ffffff"})}catch(e){}
}

/* =========================================================
   MAP
   ========================================================= */
function unlocked(i){if(S.unlockAll||i===0)return true;const prev=ST()[i-1];return !!(S.res[prev.id]&&S.res[prev.id].done)}
function renderMap(){
  stopAll();$("#mapBtn").hidden=true;hud();window.scrollTo(0,0);
  const d=DISC[P.disc];const sts=ST();const dc=doneCount();
  app.innerHTML="";
  const el=h(`<section class="fade-in">
    <div class="maphead">
      <div class="stack" style="gap:6px"><div class="eyebrow">Mission map · ${esc(P.name)} · ${d.label} engineer</div><h2>${sts.length} stations to the ${esc(M.badge)} badge</h2>
      <p class="muted" style="margin:0">Each station opens with an infographic briefing, then a challenge. Three stars at 90%+, two at 70%+, one at 50%+. Finish all stations with 70% or more overall to earn the badge.</p></div>
      <div class="stack" style="gap:6px;min-width:220px"><div class="row" style="justify-content:space-between"><span class="small muted">Mission progress</span><span class="mono small">${dc}/${sts.length}</span></div><div class="prog"><i style="width:${dc/sts.length*100}%"></i></div></div>
    </div>
    <div class="stations">
      ${sts.map((s,i)=>{const r=S.res[s.id];const ok=unlocked(i);return `<button class="st ${s.boss?"boss":""}" data-i="${i}" ${ok?"":"disabled"}>
        <div class="row" style="justify-content:space-between"><span class="num">STATION ${s.n}</span><span class="tag">${esc(s.skill)}</span></div>
        <h3>${s.title}</h3><p>${s.blurb}</p>
        <div class="foot">${r&&r.done?starHtml(stars(r))+`<span class="mono small">${r.score}/${r.max}${r.bonus?` <span class="spd">+${r.bonus} speed</span>`:""}</span>`:ok?`<span class="small" style="color:var(--gold)">${getRun(s)?"Continue · "+getRun(s).score+" points saved →":"Start →"}</span><span></span>`:'<span class="lock">Locked · finish station '+sts[i-1].n+'</span><span></span>'}</div>
      </button>`}).join("")}
    </div>
    <div class="row" style="margin-top:20px;justify-content:space-between">
      <div class="row">${dc===sts.length?'<button class="btn gold" id="deb">Open your debrief and certificate</button>':""}<button class="btn ghost" id="home">Change name or discipline</button></div>
      <button class="iconbtn" id="unl" title="Trainer option">${S.unlockAll?"Trainer: all stations open":"Trainer: open all stations"}</button>
    </div>
    ${foot()}
  </section>`);
  app.appendChild(el);
  el.querySelectorAll(".st").forEach(b=>b.onclick=()=>openStation(+b.dataset.i));
  $("#home").onclick=renderHome;
  $("#unl").onclick=()=>{S.unlockAll=!S.unlockAll;save();renderMap()};
  const db=$("#deb");if(db)db.onclick=renderDebrief;
  if(!BOOT)focusOn($("h2",el));
}

/* =========================================================
   STATION SHELL
   ========================================================= */
let CUR=null,BOOT=false;
const GAMELABEL={mcq:"Quiz",sort:"Sort",match:"Match",memory:"Memory",order:"Build",twostep:"Respond",boss:"Live scenario"};
function openStation(i,again){
  stopAll();const st=ST()[i];if(again===true){dropRun(st.id);save()}
  const run=getRun(st);CUR=run?{st,i,score:run.score,max:run.max,bonus:run.bonus||0,gi:run.k,g:run.g}:{st,i,score:0,max:0,bonus:0,gi:0,g:null};$("#mapBtn").hidden=false;hud();window.scrollTo(0,0);
  app.innerHTML="";
  app.appendChild(h(`<section class="fade-in">
    <div class="sthead"><div class="stack" style="gap:6px"><div class="eyebrow">Station ${st.n} · ${esc(st.skill)}</div><h2>${st.title}</h2></div>
    <div class="stack" style="gap:8px;align-items:flex-end"><div class="steps" id="steps"></div><span class="chip">Station score <span class="mono" id="stScore">0</span></span></div></div>
    <div id="stage" class="stack"></div>
    ${foot()}
  </section>`));
  const steps=["Infographic"].concat(st.games.map(g=>g.label||GAMELABEL[g.type]||"Game"));
  setSteps(steps,0);
  learnThen(resumeNote(run)+renderLearn(st.learn||[]),run?"Continue where you stopped":st.startLabel,()=>{
    (function next(){const k=CUR.gi;if(k<st.games.length){setSteps(steps,k+1);runGame(st.games[k],()=>{CUR.gi=k+1;CUR.g=null;toTop();next()})}else{setSteps(steps,steps.length);finishStation()}})();
  });
  showScore();
  if(run){$("#rsGo").onclick=()=>$("#lt").click();$("#rsNew").onclick=()=>openStation(i,true)}
  focusOn($(".sthead h2"));
}
function runGame(g,done){
  switch(g.type){
    case "mcq":return mcq(g.items,done,g.qlabel,g.shuffle!==false);
    case "sort":return sorter(g,done);
    case "match":return matcher(g,done);
    case "memory":return memory(g,done);
    case "order":return orderGame(g,done);
    case "twostep":return twostep(g,done);
    case "boss":return boss(g,done);
    default:return done();
  }
}
function setSteps(names,cur){$("#steps").innerHTML=names.map((n,i)=>`<span class="${i<cur?"done":i===cur?"on":""}">${i<cur?"✓ ":""}${esc(n)}</span>`).join("")}
function award(p,m,b){CUR.score+=p;CUR.max+=m;CUR.bonus+=b||0;showScore()}
function showScore(){$("#stScore").innerHTML=pts(CUR.score,CUR.bonus);const pr=S.res[CUR.st.id]||{};$("#hudPts").innerHTML=pts(totalPts()-(pr.score||0)+CUR.score,bonusPts()-(pr.bonus||0)+CUR.bonus)}
function stage(){return $("#stage")}
function miss(q,y,c){S.mist.push({st:strip(CUR.st.title),q:strip(q),y:strip(y),c:strip(c)});if(S.mist.length>120)S.mist.shift();save()}
function learnThen(html,btnLabel,next){
  const s=stage();s.innerHTML="";
  const el=h(`<div class="stack fade-in">${html}<div class="row" style="justify-content:flex-end"><button class="btn gold" id="lt">${esc(btnLabel||"Start the challenge")} →</button></div></div>`);
  s.appendChild(el);
  el.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
  $("#lt").onclick=()=>{sfx.ok();stopAll();toTop();next()};
}
function finishStation(){
  const st=CUR.st;const prev=S.res[st.id];
  const r={score:CUR.score,max:CUR.max,bonus:CUR.bonus,done:true,at:Date.now()};
  const kept=!!(prev&&prev.done&&!better(r,prev));if(!kept)S.res[st.id]=r;
  dropRun(st.id);save();hud();sfx.win();confetti();
  const n=stars(r);const sts=ST();const nextI=CUR.i+1;
  const s=stage();s.innerHTML="";
  s.appendChild(h(`<div class="panel fade-in stack" style="align-items:center;text-align:center;padding:34px 22px">
    <div class="eyebrow">Station ${st.n} complete</div>
    <div style="font-size:44px">${starHtml(n)}</div>
    <h2 style="font-size:34px">${CUR.score} / ${CUR.max} points</h2>
    <p class="muted" style="margin:0;max-width:52ch">${n===3?"Outstanding. You could do this on a real project tomorrow.":n===2?"Strong work. Review the explanations you missed, then move on.":n===1?"You passed. Replay later to earn more stars.":"Replay this station to build your confidence before the boss level."}${kept?" Your earlier best result ("+prev.score+"/"+prev.max+(prev.bonus?", speed bonus +"+prev.bonus:"")+") is kept.":""}</p>
    ${CUR.bonus?`<p class="small" style="margin:0;color:var(--gold2)">Speed bonus: +${CUR.bonus} extra points. They do not change your percentage or stars.</p>`:""}
    <div class="row" style="justify-content:center">
      ${nextI<sts.length?`<button class="btn gold" id="nx">Next: ${strip(sts[nextI].title)} →</button>`:`<button class="btn gold" id="db2">Open your debrief →</button>`}
      <button class="btn ghost" id="rp">Replay station</button><button class="btn ghost" id="mp">Mission map</button></div></div>`));
  const nx=$("#nx");if(nx)nx.onclick=()=>openStation(nextI);
  const d2=$("#db2");if(d2)d2.onclick=()=>doneCount()===sts.length?renderDebrief():renderMap();
  $("#rp").onclick=()=>openStation(CUR.i,true);$("#mp").onclick=renderMap;focusOn($("h2",s));
}

/* =========================================================
   INFOGRAPHIC BLOCKS
   ========================================================= */
function panel(title,eyebrow,body,src){return `<div class="panel"><div class="infohead"><h3>${title||""}</h3>${eyebrow?`<span class="eyebrow">${eyebrow}</span>`:""}</div>${body}${src?`<div class="src">${src}</div>`:""}</div>`}
function renderLearn(blocks){return blocks.map(b=>{const f=BLOCK[b.type];return f?f(b):""}).join("")}
const BLOCK={
  scenario:b=>`<div class="scenario">${b.title?`<b>${b.title}.</b> `:""}${b.text}</div>`,
  callout:b=>`<div class="fb ${b.tone==="bad"?"no":"ok"}">${b.title?`<b>${b.title}</b> `:""}${b.text}</div>`,
  tiles:b=>panel(b.title,b.eyebrow,`<div class="tiles ${b.alt?"alt":""}">${b.items.map(t=>`<div class="tile"${t.wide?' style="grid-column:span 2"':""}>${t.big?`<div class="big"${t.col?` style="color:${t.col}"`:""}>${t.big}</div>`:""}<p${t.big?"":' style="font-size:16px;margin:0"'}>${t.p}</p>${t.small?`<small>${t.small}</small>`:""}</div>`).join("")}</div>`+(b.note?`<p class="small" style="margin:12px 0 0;color:var(--mint)">${b.note}</p>`:""),b.src),
  cards:b=>panel(b.title,b.eyebrow,`<div class="${b.cols===2?"grid2":"grid3"}">${b.items.map(t=>`<div class="tile">${t.k?`<div class="mono small" style="color:var(--gold)">${t.k}</div>`:""}<div class="row" style="justify-content:space-between;gap:6px"><b style="font-family:var(--f-display);color:var(--gold2)">${t.h}</b>${t.ar?`<span dir="rtl" lang="ar" class="small muted">${t.ar}</span>`:""}</div><p>${t.p}</p>${t.say?`<button class="iconbtn" style="margin-top:8px" data-say="${esc(strip(t.say===true?t.h:t.say))}">Hear it</button>`:""}</div>`).join("")}</div>`+(b.note?`<p class="small" style="margin:12px 0 0;color:var(--mint)">${b.note}</p>`:""),b.src),
  table:b=>panel(b.title,b.eyebrow,`<div class="scroll-x"><table class="t ${b.cls||""}"><thead><tr>${b.cols.map(c=>`<th>${c}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>`<td${i===0?' style="font-weight:700"':""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`+(b.note?`<div class="fb ${b.noteTone==="good"?"ok":"no"}" style="margin-top:12px">${b.note}</div>`:""),b.src),
  compare:b=>panel(b.title||"Language clinic",b.eyebrow||"Weak → strong",`<div class="scroll-x"><table class="t"><thead><tr><th>Weak · what engineers often say</th><th>Strong · what a professional says</th><th>Why it works</th></tr></thead><tbody>${b.rows.map(r=>`<tr><td class="weak">${r[0]}</td><td class="strong">${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody></table></div>`,b.src),
  phrases:b=>panel(b.title||"Phrase bank",b.eyebrow,`<div class="${b.groups.length===2?"grid2":"grid3"} phr">${b.groups.map(g=>`<div class="tile"><b style="font-family:var(--f-display);color:var(--gold2)">${g.h}</b><ul>${g.items.map(x=>`<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>`+(b.note?`<p class="small" style="margin:12px 0 0;color:var(--mint)">${b.note}</p>`:""),b.src),
  dialogue:b=>panel(b.title,b.eyebrow||"Model dialogue",`${b.setting?`<p class="small muted" style="margin:0 0 12px">${b.setting}</p>`:""}<div class="dlg">${b.lines.map(l=>`<div class="msg"><span class="av" style="background:${l.col||"#C9B8F0"}">${ini(l.w)}</span><div class="bub"><span class="who">${l.w}</span>${l.x}</div></div>`).join("")}</div>${b.notice?`<div class="notice"><div class="eyebrow" style="margin-bottom:8px">Notice</div><ul class="crit">${b.notice.map(n=>`<li class="y"><span class="dot">✓</span>${n}</li>`).join("")}</ul></div>`:""}<div class="row" style="margin-top:12px"><button class="btn ghost" data-say="${esc(b.lines.map(l=>strip(l.x)).join(" "))}">Listen to the dialogue</button></div>`),
  steps:b=>{const n=b.items.length,W=Math.max(720,n*190),w=(W-40)/n;
    const svg=`<svg viewBox="0 0 ${W} 120" width="100%" style="min-width:${Math.min(W,n*150)}px;display:block" role="img" aria-label="${esc(strip(b.title))}">
      ${b.items.map((it,i)=>{const x=20+i*w,c=it.col||PAL[i%PAL.length];return `<path d="M${x} 18 h${w-26} l22 32 l-22 32 h-${w-26} ${i?"l22 -32 z":"z"}" fill="${c}" fill-opacity=".14" stroke="${c}"/>
        <text x="${x+(i?34:16)}" y="58" font-family="Cairo, sans-serif" font-weight="900" font-size="${(it.k||"").length>2?16:26}" fill="${c}">${esc(it.k||(i+1))}</text>
        <text x="${x+(i?34:16)+((it.k||"").length>2?0:30)}" y="${(it.k||"").length>2?78:58}" font-family="JetBrains Mono, monospace" font-weight="700" font-size="12" fill="${c}">${esc(String(it.h).toUpperCase().slice(0,Math.floor(w/9)))}</text>`}).join("")}
    </svg>`;
    return panel(b.title,b.eyebrow,`<div class="scroll-x">${svg}</div><div class="flowlist" style="--n:${Math.min(n,6)}">${b.items.map((it,i)=>`<div class="tile"><div class="k">${esc(it.k||(i+1))}</div><b>${it.h}</b><p>${it.p}</p>${it.ex?`<p class="small" style="color:var(--gold2);margin-top:6px">${it.ex}</p>`:""}</div>`).join("")}</div>`+(b.note?`<p class="small" style="margin:12px 0 0;color:var(--mint)">${b.note}</p>`:""),b.src)},
  bars:b=>{const items=b.items,max=b.max||Math.max(...items.map(i=>i.value)),rowH=44,lw=Math.min(420,Math.max(140,Math.max(...items.map(i=>String(i.label).length))*7.4+24)),W=Math.max(640,lw+420),H=items.length*rowH+20;
    const svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:460px;display:block" role="img" aria-label="${esc(strip(b.title))}">
      ${items.map((it,i)=>{const y=10+i*rowH,bw=Math.max(4,(W-lw-90)*it.value/max),c=it.col||PAL[i%PAL.length];return `<text x="${lw-10}" y="${y+24}" text-anchor="end" font-family="Tajawal, sans-serif" font-size="14" fill="#DCEBE4">${esc(it.label)}</text>
        <rect x="${lw}" y="${y+8}" width="${W-lw-90}" height="22" rx="5" fill="#DCEBE4" fill-opacity=".05"/>
        <rect x="${lw}" y="${y+8}" width="${bw}" height="22" rx="5" fill="${c}"/>
        <text x="${lw+bw+8}" y="${y+25}" font-family="Cairo, sans-serif" font-weight="800" font-size="15" fill="#EAF3EE">${esc(it.display||it.value)}</text>`}).join("")}
    </svg>`;
    return panel(b.title,b.eyebrow,`<div class="scroll-x">${svg}</div>`+(b.note?`<p class="small" style="margin:12px 0 0;color:var(--mint)">${b.note}</p>`:""),b.src)},
  scale:b=>{const W=900,H=200;
    const svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:680px;display:block" role="img" aria-label="${esc(strip(b.title))}">
      <defs><linearGradient id="sg${b.title.length}" x1="0" x2="1"><stop offset="0" stop-color="#7CC6E8"/><stop offset="1" stop-color="#E3B95A"/></linearGradient></defs>
      <rect x="60" y="94" width="${W-120}" height="12" rx="6" fill="url(#sg${b.title.length})" fill-opacity=".85"/>
      <text x="60" y="140" font-family="JetBrains Mono, monospace" font-weight="700" font-size="13" fill="#7CC6E8">← ${esc(b.left)}</text>
      <text x="${W-60}" y="140" text-anchor="end" font-family="JetBrains Mono, monospace" font-weight="700" font-size="13" fill="#E3B95A">${esc(b.right)} →</text>
      ${b.items.map((it,i)=>{const x=60+(W-120)*it.pos/100,up=i%2===0;return `<circle cx="${x}" cy="100" r="9" fill="#071F19" stroke="#F2D592" stroke-width="3"/>
        <line x1="${x}" y1="${up?88:112}" x2="${x}" y2="${up?60:160}" stroke="#F2D592" stroke-opacity=".4"/>
        <text x="${x}" y="${up?36:178}" text-anchor="middle" font-family="Cairo, sans-serif" font-weight="800" font-size="14" fill="#EAF3EE">${esc(it.label)}</text>
        <text x="${x}" y="${up?52:194}" text-anchor="middle" font-family="Tajawal, sans-serif" font-size="11.5" fill="#9DBDB0">${esc(it.note||"")}</text>`}).join("")}
    </svg>`;
    return panel(b.title,b.eyebrow,`<div class="scroll-x">${svg}</div>`+(b.note?`<p class="small" style="margin:12px 0 0;color:var(--mint)">${b.note}</p>`:""),b.src)},
  checklist:b=>panel(b.title,b.eyebrow,`<ul class="crit">${b.items.map(x=>{const bad=typeof x==="object"&&x.bad;const t=typeof x==="object"?x.t:x;return `<li class="${bad?"n":"y"}"><span class="dot">${bad?"✕":"✓"}</span>${t}</li>`}).join("")}</ul>`,b.src),
  model:b=>panel(b.title,b.eyebrow||"Model text",`<div class="script" style="white-space:pre-wrap">${b.text}</div><div class="row" style="margin-top:10px"><button class="btn ghost" data-say="${esc(strip(b.text))}">Listen</button>${b.note?`<span class="small muted">${b.note}</span>`:""}</div>`)
};

/* =========================================================
   GAME ENGINES
   ========================================================= */
function mcq(list,done,label,shuf){
  const s=stage();s.innerHTML="";const pr=prog(list.length,shuf),items=pr.o.map(i=>list[i]);let k=pr.k;
  const box=h('<div class="qcard fade-in"></div>');s.appendChild(box);
  function show(){
    stopTimers();
    const it=items[k];const a=it.a||0;const order=it.keep?it.o.map((t,i)=>({t,i})):shuffle(it.o.map((t,i)=>({t,i})));
    box.innerHTML=`<div class="qtop"><span class="mono small muted">${esc(label||"Question")} ${k+1}/${items.length}</span><div class="qbar"><i style="width:${k/items.length*100}%"></i></div><span class="timer" id="tm">${P.timer?"30s":""}</span></div>
      ${it.ctx?`<div class="ctx">${it.ctx}</div>`:""}<div class="q">${it.q}</div>
      <div class="opts">${order.map((o,j)=>`<button class="opt" data-i="${o.i}"><span class="k">${"ABCDE"[j]}</span><span>${o.t}</span></button>`).join("")}</div><div id="fbx" aria-live="polite"></div>`;
    focusOn($(".q",box));
    let left=30,answered=false;
    if(P.timer){const tm=$("#tm",box);const iv=setInterval(()=>{left--;tm.textContent=left+"s";if(left<=5){tm.classList.add("low");sfx.tick()}if(left<=0){clearInterval(iv);answer(-1)}},1000);timers.push(iv)}
    box.querySelectorAll(".opt").forEach(b=>b.onclick=e=>answer(+b.dataset.i,e));
    function answer(i,e){
      if(answered||!box.isConnected)return;answered=true;stopTimers();
      const ok=i===a;const bonus=ok&&P.timer?Math.min(5,Math.floor(left/6)):0;
      award(ok?10:0,10,bonus);
      box.querySelectorAll(".opt").forEach(b=>{b.disabled=true;const v=+b.dataset.i;if(v===a)b.classList.add("right");else if(v===i)b.classList.add("wrong")});
      if(ok){sfx.ok();if(e)pop("+10"+(bonus?" · speed +"+bonus:""),e.clientX,e.clientY)}else{sfx.no();miss(it.q,i<0?"(time ran out)":it.o[i],it.o[a])}
      k<items.length-1?ckItem(pr.o,k+1):ckGame();
      $("#fbx",box).innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?(bonus?"Correct. Speed bonus: +"+bonus+" extra.":"Correct."):i<0?"Time's up.":"Not quite."}</b> ${it.why||""}</div><div class="next"><button class="btn gold" id="nq">${k<items.length-1?"Next question":"Continue"} →</button></div>`;
      $("#nq",box).onclick=()=>{k++;if(k<items.length)show();else done()};$("#nq",box).focus({preventScroll:true});
    }
  }
  show();
}

function sorter(cfg,done){
  const s=stage();s.innerHTML="";
  const bins=cfg.bins.map((b,i)=>Object.assign({col:PAL[i%PAL.length]},b));
  const cards=shuffle(cfg.cards).map((c,i)=>({...c,id:i,tries:0,placed:false}));
  let sel=null,left=cards.length;
  const el=h(`<div class="panel fade-in"><div class="infohead"><h3>${cfg.title||"Sort the cards"}</h3><span class="mono small muted" id="left">${left} cards left</span></div>
    <div class="pool" id="pool"></div><p class="hint">${cfg.hint||"Tap a card, then tap the box it belongs to. On a computer you can also drag it."} First try: 10 points. Second try: 5.</p>
    <div class="bins n${bins.length}">${bins.map(b=>`<button class="bin" data-b="${b.id}"><div class="bh" style="background:${b.col}">${b.label}<div style="font-family:var(--f-body);font-weight:500;font-size:12.5px;opacity:.8">${b.sub||""}</div></div><div class="bb"></div></button>`).join("")}</div></div>`);
  s.appendChild(el);
  const pool=$("#pool",el);focusOn($("h3",el));
  cards.forEach(c=>{const b=h(`<button class="card" draggable="true" aria-pressed="false">${c.t}</button>`);c.el=b;pool.appendChild(b);
    b.onclick=()=>{if(c.placed)return;if(sel)sel.el.setAttribute("aria-pressed","false");sel=c;b.setAttribute("aria-pressed","true")};
    b.ondragstart=ev=>{sel=c;ev.dataTransfer.setData("text/plain",String(c.id))}});
  el.querySelectorAll(".bin").forEach(bin=>{
    bin.onclick=e=>{if(sel)drop(sel,bin,e)};
    bin.ondragover=ev=>{ev.preventDefault();bin.classList.add("hot")};
    bin.ondragleave=()=>bin.classList.remove("hot");
    bin.ondrop=ev=>{ev.preventDefault();bin.classList.remove("hot");const c=cards[+ev.dataTransfer.getData("text/plain")];if(c&&!c.placed)drop(c,bin,ev)};
  });
  function drop(c,bin,e){
    c.el.setAttribute("aria-pressed","false");sel=null;
    if(bin.dataset.b===c.b){const p=c.tries===0?10:5;award(p,10);place(c,bin,"ok");sfx.ok();if(e&&e.clientX)pop("+"+p,e.clientX,e.clientY)}
    else{c.tries++;sfx.no();c.el.classList.remove("shake");void c.el.offsetWidth;c.el.classList.add("shake");
      if(c.tries>=2){award(0,10);place(c,el.querySelector(`.bin[data-b="${c.b}"]`),"miss");miss("Sort: "+c.t,"wrong box twice",bins.find(b=>b.id===c.b).label)}}
  }
  function place(c,bin,cls){c.placed=true;c.el.classList.add(cls);c.el.draggable=false;$(".bb",bin).appendChild(c.el);left--;$("#left",el).textContent=left+" cards left";
    if(left===0){const n=h('<div class="next"><button class="btn gold">Continue →</button></div>');el.appendChild(n);ckGame();$("button",n).onclick=done;$("button",n).focus({preventScroll:true})}}
}

function matcher(cfg,done){
  const s=stage();s.innerHTML="";
  const L=shuffle(cfg.pairs.map((p,i)=>({...p,i}))),R=shuffle(cfg.pairs.map((p,i)=>({...p,i})));
  let selL=null,left=L.length;const tries={};
  const el=h(`<div class="panel fade-in"><div class="infohead"><h3>${cfg.title||"Match the pairs"}</h3><span class="mono small muted" id="left">${left} to match</span></div><p class="hint" style="margin:0 0 12px">${cfg.hint||"Tap an item on the left, then its partner on the right."}</p>
    <div class="match"><div class="col" id="cl"></div><div class="col" id="cr"></div></div></div>`);
  s.appendChild(el);focusOn($("h3",el));
  L.forEach(p=>{const b=h(`<button class="card" aria-pressed="false"><span class="lab">${p.t}</span>${p.sub?`<span class="small muted">${p.sub}</span>`:""}</button>`);p.el=b;$("#cl",el).appendChild(b);
    b.onclick=()=>{if(p.done)return;L.forEach(x=>x.el.setAttribute("aria-pressed","false"));selL=p;b.setAttribute("aria-pressed","true")}});
  R.forEach(p=>{const b=h(`<button class="card">${p.d}</button>`);p.el=b;$("#cr",el).appendChild(b);
    b.onclick=e=>{if(p.done)return;if(!selL){toast("First tap an item on the left");return}
      if(selL.i===p.i){const t=tries[p.i]||0;const pts=t===0?10:t===1?5:2;award(pts,10);
        [selL.el,p.el].forEach(x=>{x.classList.add("ok");x.setAttribute("aria-pressed","false")});p.el.insertAdjacentHTML("afterbegin",`<span class="pairnum">${strip(selL.t)}</span>`);
        selL.done=p.done=true;selL=null;left--;$("#left",el).textContent=left+" to match";sfx.ok();pop("+"+pts,e.clientX,e.clientY);
        if(left===0){const n=h('<div class="next"><button class="btn gold">Continue →</button></div>');el.appendChild(n);ckGame();$("button",n).onclick=done;focusOn($("button",n))}}
      else{tries[selL.i]=(tries[selL.i]||0)+1;sfx.no();p.el.classList.remove("shake");void p.el.offsetWidth;p.el.classList.add("shake");if(tries[selL.i]===2)miss("Match: "+selL.t,strip(p.d).slice(0,90),selL.d)}}});
}

function memory(cfg,done){
  const pairs=cfg.pairs;const s=stage();s.innerHTML="";
  const deck=shuffle(pairs.flatMap((p,i)=>[{i,side:"t",x:p.t},{i,side:"d",x:p.d}]));
  let open=[],found=0,moves=0,lock=false;const t0=Date.now();const maxPts=pairs.length*10;
  const el=h(`<div class="panel fade-in"><div class="infohead"><h3>${cfg.title||"Memory match: term ↔ meaning"}</h3><span class="mono small muted"><span id="mv">0</span> moves · <span id="fd">0</span>/${pairs.length} pairs</span></div>
    <p class="hint" style="margin:0 0 12px">Flip two cards. Find each term and its meaning. Fewer moves = more points (perfect game: ${pairs.length} moves).</p><div class="mem"></div><div class="small arx" style="margin-top:12px;min-height:22px;color:var(--gold2)" aria-live="polite"></div></div>`);
  s.appendChild(el);focusOn($("h3",el));
  deck.forEach((c,ix)=>{const b=h(`<button class="mc" aria-label="Hidden card ${ix+1}"><div class="in"><div class="fr">${ix+1}</div><div class="bk ${c.side==="t"?"term":""}">${c.x}</div></div></button>`);c.el=b;$(".mem",el).appendChild(b);
    b.onclick=()=>{if(lock||c.el.classList.contains("flip"))return;c.el.classList.add("flip");c.el.setAttribute("aria-label",strip(c.x));open.push(c);tone(500+open.length*120,.06,"triangle",.03);
      if(open.length===2){moves++;$("#mv",el).textContent=moves;const [a,b2]=open;
        if(a.i===b2.i){a.el.classList.add("done");b2.el.classList.add("done");open=[];found++;$("#fd",el).textContent=found;sfx.ok();const pr=pairs[a.i];$(".arx",el).innerHTML=`<b>${pr.t}</b>${pr.ar?` · <span dir="rtl" lang="ar">${pr.ar}</span>`:""}`;
          if(found===pairs.length){const extra=Math.max(0,moves-pairs.length);const pts=Math.max(Math.round(maxPts/3),maxPts-extra*4);award(pts,maxPts);
            $(".arx",el).innerHTML=`All ${pairs.length} pairs in ${moves} moves (${Math.round((Date.now()-t0)/1000)} s). <b>+${pts} points.</b>`;
            const n=h('<div class="next"><button class="btn gold">Continue →</button></div>');el.appendChild(n);ckGame();$("button",n).onclick=done;focusOn($("button",n))}}
        else{lock=true;setTimeout(()=>{a.el.classList.remove("flip");b2.el.classList.remove("flip");open=[];lock=false},950)}}}});
}

/* order: build a sequence (framework moves, email parts, meeting steps). rounds may carry disc:"civil|elec|mech" — the player's discipline goes first */
function orderGame(cfg,done){
  let rounds=cfg.rounds.slice();
  if(rounds.some(r=>r.disc)){rounds.sort((a,b)=>(b.disc===P.disc)-(a.disc===P.disc))}
  const pr=prog(rounds.length,false);let r=pr.k;(function nxt(){if(r<rounds.length){orderRound(cfg,rounds[r],r+1,rounds.length,()=>{r++;nxt()},()=>{r<rounds.length-1?ckItem(pr.o,r+1):ckGame()})}else done()})();
}
function orderRound(cfg,R,idx,total,done,checked){
  const s=stage();s.innerHTML="";const labels=R.slots||cfg.slots;const n=R.parts.length;
  const frags=shuffle(R.parts.map((t,i)=>({t,i})).concat(R.trap?[{t:R.trap,i:-1}]:[]));
  const slots=new Array(n).fill(null);let sel=null;
  const cols=n<=4?n:n<=6?3:4;
  const el=h(`<div class="panel fade-in"><div class="infohead"><h3>${R.title||cfg.title||"Put it in the right order"}</h3><span class="mono small muted">Round ${idx}/${total}</span></div>
    <p class="hint" style="margin:0 0 12px">${cfg.hint||"Tap a piece, then tap the place it belongs."}${R.trap?" One piece is a trap: leave it out.":""}</p>
    <div class="pool"></div><div class="slots" style="grid-template-columns:repeat(${cols},minmax(0,1fr))">${slots.map((x,i)=>`<button class="slot" data-s="${i}"><div class="sh">${i+1}${labels&&labels[i]?" · "+labels[i]:""}</div><div class="sb muted">Tap to place</div></button>`).join("")}</div>
    <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost clr">Clear</button><button class="btn gold chk" disabled>Check</button></div><div class="res"></div></div>`);
  if(innerWidth<640)$(".slots",el).style.gridTemplateColumns="1fr";
  s.appendChild(el);
  const pool=$(".pool",el);
  function drawPool(){pool.innerHTML="";frags.forEach(f=>{if(slots.includes(f))return;const b=h(`<button class="card" aria-pressed="${sel===f}">${f.t}</button>`);b.onclick=()=>{sel=f;drawPool();focusOn($('[aria-pressed="true"]',pool))};pool.appendChild(b)})}
  function drawSlots(){el.querySelectorAll(".slot").forEach((sl,i)=>{const f=slots[i];sl.classList.toggle("filled",!!f);$(".sb",sl).innerHTML=f?f.t:"Tap to place";$(".sb",sl).classList.toggle("muted",!f)});$(".chk",el).disabled=slots.some(x=>!x)}
  el.querySelectorAll(".slot").forEach((sl,i)=>sl.onclick=()=>{if(!sel){if(slots[i]){slots[i]=null;drawPool();drawSlots()}return}const at=slots.indexOf(sel);if(at>-1)slots[at]=null;slots[i]=sel;sel=null;tone(700,.05,"triangle",.03);drawPool();drawSlots()});
  $(".clr",el).onclick=()=>{slots.fill(null);sel=null;drawPool();drawSlots()};
  $(".chk",el).onclick=()=>{
    let pts=0;el.querySelectorAll(".slot").forEach((sl,i)=>{const ok=slots[i].i===i;sl.classList.add(ok?"ok":"miss");sl.disabled=true;if(ok)pts+=10});
    const trapAvoided=!R.trap||!slots.some(f=>f.i===-1);if(R.trap&&trapAvoided)pts+=10;const mx=n*10+(R.trap?10:0);award(pts,mx);
    pts>=mx*.8?sfx.ok():sfx.no();
    if(pts<mx)miss((R.title||cfg.title||"Order"),"pieces out of order"+(trapAvoided?"":" + used the trap"),(labels?labels.join(" → "):"see the model order"));
    $(".chk",el).disabled=true;$(".clr",el).disabled=true;pool.querySelectorAll("button").forEach(b=>b.disabled=true);checked();
    $(".res",el).innerHTML=`<div class="fb ${pts===mx?"ok":"no"}"><b>${pts}/${mx}.</b> ${R.trap?(trapAvoided?"You left out the trap. ":"You used the trap piece. ")+`<span class="muted">${R.trapWhy||""}</span>`:(R.why||"")}</div>
      <div class="stack" style="margin-top:14px;gap:10px"><div class="eyebrow">The model, in order</div><div class="script">${R.parts.map((p,i)=>`<mark>${labels&&labels[i]?labels[i]:(i+1)}:</mark> ${p}`).join(R.joiner===undefined?" ":R.joiner)}</div>
      <div class="row" style="justify-content:space-between"><button class="btn ghost lis">Listen to the model</button><button class="btn gold nb">Continue →</button></div></div>`;
    $(".lis",el).onclick=()=>speak(R.parts.join(" "));$(".nb",el).onclick=()=>{try{speechSynthesis.cancel()}catch(e){}done()};focusOn($(".res .fb",el));
  };
  drawPool();drawSlots();focusOn($("h3",el));
}

/* twostep: classify the situation, then choose the best response */
function twostep(cfg,done){
  const pr=prog(cfg.items.length,cfg.shuffle!==false),items=pr.o.map(i=>cfg.items[i]);
  const s=stage();s.innerHTML="";let k=pr.k;const box=h('<div class="qcard fade-in"></div>');s.appendChild(box);
  function show(){
    const it=items[k];const a=it.a||0;
    box.innerHTML=`<div class="qtop"><span class="mono small muted">${esc(cfg.qlabel||"Situation")} ${k+1}/${items.length}</span><div class="qbar"><i style="width:${k/items.length*100}%"></i></div></div>
      <div class="msg"><span class="av" style="background:${it.col||"#C9B8F0"}">${ini(it.who||"?")}</span><div class="bub"><span class="who">${it.who||""}</span><span style="font-size:18px;font-family:var(--f-display);font-weight:700">${it.q}</span></div></div>
      <div style="margin-top:16px"><div class="ctx">Step 1 · ${cfg.step1||"What type is this?"}</div><div class="opts t1" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${cfg.types.map((t,i)=>`<button class="opt" data-i="${i}"><span>${t}</span></button>`).join("")}</div></div>
      <div class="t2wrap"></div>`;
    focusOn($(".bub",box));
    box.querySelectorAll(".t1 .opt").forEach(b=>b.onclick=e=>{
      const i=+b.dataset.i,ok=i===it.type;award(ok?5:0,5);ok?sfx.ok():sfx.no();if(ok)pop("+5",e.clientX,e.clientY);else miss("Type: "+it.q,cfg.types[i],cfg.types[it.type]);
      box.querySelectorAll(".t1 .opt").forEach(x=>{x.disabled=true;const v=+x.dataset.i;if(v===it.type)x.classList.add("right");else if(v===i)x.classList.add("wrong")});
      const ord=shuffle(it.o.map((t,i)=>({t,i})));
      $(".t2wrap",box).innerHTML=`<div style="margin-top:18px"><div class="ctx">Step 2 · ${cfg.step2||"Choose the best response"}</div><div class="opts t2">${ord.map((o,j)=>`<button class="opt" data-i="${o.i}"><span class="k">${"ABCD"[j]}</span><span>${o.t}</span></button>`).join("")}</div></div><div class="fbx" aria-live="polite"></div>`;focusOn($(".t2wrap .ctx",box));
      box.querySelectorAll(".t2 .opt").forEach(b2=>b2.onclick=e2=>{
        const j=+b2.dataset.i,ok2=j===a;award(ok2?10:0,10);ok2?sfx.ok():sfx.no();if(ok2)pop("+10",e2.clientX,e2.clientY);else miss(it.q,it.o[j],it.o[a]);
        box.querySelectorAll(".t2 .opt").forEach(x=>{x.disabled=true;const v=+x.dataset.i;if(v===a)x.classList.add("right");else if(v===j)x.classList.add("wrong")});
        $(".fbx",box).innerHTML=`<div class="fb ${ok2?"ok":"no"}"><b>${cfg.types[it.type]}.</b> ${it.why||""}</div><div class="next"><button class="btn gold nq">${k<items.length-1?"Next":"Continue"} →</button></div>`;
        $(".nq",box).onclick=()=>{k++;k<items.length?show():done()};k<items.length-1?ckItem(pr.o,k+1):ckGame();focusOn($(".nq",box));
      });
    });
  }
  show();
}

/* boss: live branching scenario with clock, two meters and success criteria */
function boss(cfg,done){
  const base={score:CUR.score,max:CUR.max,bonus:CUR.bonus};
  const s=stage();s.innerHTML="";
  const stg=cfg.stages;const T=cfg.clock||180;const me=DISC[P.disc];
  let k=0,m1=50,m2=50,inv=0,got=0;const cnt={};const picked=[];const t0=Date.now();
  const crit=cfg.criteria||[];
  const meters=cfg.meters||["Your credibility","Client confidence"];
  const el=h(`<div class="stage fade-in">
    <div class="panel"><div class="infohead"><h3>${cfg.title||"Live scenario"}</h3><span class="mono small muted bk"></span></div><div class="chat" role="log"></div><div class="ch" style="margin-top:14px"></div></div>
    <div class="stack">
      <div class="panel"><div class="eyebrow">Clock</div><div class="clock">${Math.floor(T/60)}:${String(T%60).padStart(2,"0")}</div><p class="small muted" style="margin:6px 0 0">${cfg.clockNote||"Finish inside the time limit. Finishing early earns extra speed points."}</p></div>
      <div class="panel"><div class="meter"><div class="lab"><span>${meters[0]}</span><span class="mono v1">50</span></div><div class="bar"><i class="b1" style="width:50%;background:var(--gold)"></i></div></div>
        <div class="meter" style="margin:0"><div class="lab"><span>${meters[1]}</span><span class="mono v2">50</span></div><div class="bar"><i class="b2" style="width:50%;background:var(--sky)"></i></div></div></div>
      <div class="panel"><div class="eyebrow" style="margin-bottom:10px">Success criteria</div><ul class="crit">${crit.map(c=>`<li data-c="${c.id}"><span class="dot"></span>${c.label}</li>`).join("")}</ul></div>
    </div></div>`);
  s.appendChild(el);
  const chat=$(".chat",el);
  function add(w,x,cls){const isMe=w==="me",isC=w==="coach";const ii=isC?"⚑":isMe?me.ini:ini(w);
    const bg=isMe?me.col:isC?"transparent":"#C9B8F0";
    chat.appendChild(h(`<div class="msg ${cls||""} fade-in"><span class="av" style="background:${bg};${isC?"border:1px dashed var(--line);color:var(--gold)":""}">${ii}</span><div class="bub"><span class="who">${isMe?me.who+" (you)":isC?"Coach":w}</span>${x}</div></div>`));chat.scrollTop=chat.scrollHeight}
  const iv=setInterval(()=>{const left=T-Math.floor((Date.now()-t0)/1000);const L=Math.max(0,left);$(".clock",el).textContent=Math.floor(L/60)+":"+String(L%60).padStart(2,"0");if(left<=20)$(".clock",el).style.color="var(--bad)"},500);timers.push(iv);
  function meter(){m1=Math.max(0,Math.min(100,m1));m2=Math.max(0,Math.min(100,m2));$(".v1",el).textContent=m1;$(".b1",el).style.width=m1+"%";$(".v2",el).textContent=m2;$(".b2",el).style.width=m2+"%"}
  function mark(id,y){const li=el.querySelector(`[data-c="${id}"]`);if(!li)return;li.className=y?"y":"n";$(".dot",li).textContent=y?"✓":"✕"}
  function met(c,used){if(c.id==="noinv")return inv===0;if(c.id==="time")return used<=T;return (cnt[c.id]||0)>=(c.need||1)}
  function step(){
    const st=stg[k];$(".bk",el).textContent="Step "+(k+1)+"/"+stg.length+(st.t?" · "+strip(st.t):"");
    (st.say||[]).forEach(m=>add(m.w,m.x,m.w==="coach"?"coach":""));
    const ord=shuffle(st.o.map((o,i)=>({...o,i})));
    $(".ch",el).innerHTML=`<div class="ctx">${st.prompt||"Your move"}</div><div class="opts">${ord.map((o,j)=>`<button class="opt" data-i="${o.i}"><span class="k">${"ABCD"[j]}</span><span>${o.x}</span></button>`).join("")}</div>`;
    focusOn($(".ch .ctx",el));
    $(".ch",el).querySelectorAll(".opt").forEach(b=>b.onclick=e=>{
      const o=st.o[+b.dataset.i];add("me",o.x,"me");picked.push({x:o.x,script:st.script!==false});
      const c=o.c||0;m1+=c;m2+=Math.round(c*.8);if(o.inv)inv++;meter();
      if(o.ok){got+=15;sfx.ok();pop("+15",e.clientX,e.clientY);[].concat(o.crit||[]).forEach(id=>{cnt[id]=(cnt[id]||0)+1;const cc=crit.find(x=>x.id===id);if(cc&&met(cc))mark(id,true)})}
      else{sfx.no();const best=st.o.find(x=>x.ok)||st.o[0];miss((cfg.title||"Scenario")+" · "+(st.t||"step "+(k+1)),o.x,best.x)}
      add("coach",(o.ok?"✓ ":"✕ ")+(o.fb||""),"coach");
      $(".ch",el).innerHTML="";k++;
      setTimeout(()=>{if(!el.isConnected)return;if(k<stg.length)step();else end()},550);
    });
  }
  function end(){
    stopTimers();const used=Math.round((Date.now()-t0)/1000);
    let nmet=0;crit.forEach(c=>{const y=met(c,used);if(y)nmet++;mark(c.id,y)});
    const inTime=crit.some(c=>c.id==="time")&&used<=T?1:0;
    const tb=(used<=T?Math.min(20,Math.round((T-used)/6)):0)+inTime*5;
    award(got+(nmet-inTime)*5,fairGame(cfg),tb);ckGame();
    const win=m2>=(cfg.winAt||80)&&inv===0;
    const W=win?cfg.win:cfg.lose;if(W)add(W.w,W.x);
    win?(sfx.win(),confetti()):sfx.no();
    const script=picked.filter(p=>p.script).map(p=>p.x).join(" ");
    $(".ch",el).innerHTML=`<div class="fb ${win?"ok":"no"}"><b>${win?(cfg.winTitle||"Outcome: success."):(cfg.loseTitle||"Outcome: not there yet.")}</b> Time ${Math.floor(used/60)}:${String(used%60).padStart(2,"0")} · ${nmet}/${crit.length} success criteria · ${esc(meters[0].toLowerCase())} ${m1}/100${tb?" · speed bonus +"+tb+" extra":""}.</div>
      <div class="stack" style="margin-top:14px;gap:10px"><div class="eyebrow">What you said</div><div class="script">${script}</div>
      ${cfg.perform?`<p class="small muted" style="margin:0"><b style="color:var(--gold2)">Perform step:</b> ${cfg.perform}</p>`:""}
      <div class="row" style="justify-content:space-between"><button class="btn ghost lis">Listen to yourself</button><div class="row"><button class="btn ghost again">Replay</button><button class="btn gold fin">Finish station →</button></div></div></div>`;
    $(".lis",el).onclick=()=>speak(script);$(".fin",el).onclick=()=>{try{speechSynthesis.cancel()}catch(e){}done()};
    $(".again",el).onclick=()=>{Object.assign(CUR,base);showScore();base.max?checkpoint(CUR.gi,null):dropRun(CUR.st.id);save();toTop();boss(cfg,done)};
    focusOn($(".ch .fb",el));
  }
  if(cfg.intro)add("coach",cfg.intro,"coach");
  step();
}

/* =========================================================
   DEBRIEF + CERTIFICATE
   ========================================================= */
function renderDebrief(){
  stopAll();$("#mapBtn").hidden=false;hud();window.scrollTo(0,0);
  const sts=ST();
  const tot=totalPts(),max=sts.reduce((s,x)=>s+((S.res[x.id]||{}).max||0),0),pct=max?Math.round(tot/max*100):0;
  const allDone=doneCount()===sts.length,cert=allDone&&pct>=70,badge=badgeOn(pct),bon=bonusPts();
  const C=2*Math.PI*70;
  if(allDone&&(!S.hist.length||S.hist[S.hist.length-1].pts!==tot)){S.hist.push({at:Date.now(),pct,pts:tot});if(S.hist.length>12)S.hist.shift()}
  S.final={pct,pts:tot,done:allDone,badge,at:Date.now()};save();
  app.innerHTML="";
  const el=h(`<section class="fade-in">
    <div class="sthead"><div class="stack" style="gap:6px"><div class="eyebrow">${esc(M.code||("Mission "+M.num))} debrief</div><h2>${esc(M.badge)}: ${allDone?"Mission Complete":"Mission in progress"}</h2></div></div>
    <div class="grid2">
      <div class="panel row" style="gap:22px;align-items:center;flex-wrap:wrap">
        <svg class="ring" viewBox="0 0 170 170" role="img" aria-label="Score ${pct}%"><circle cx="85" cy="85" r="70" fill="none" stroke="#0B2C23" stroke-width="16"/><circle cx="85" cy="85" r="70" fill="none" stroke="#E3B95A" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C*pct/100} ${C}" transform="rotate(-90 85 85)"/><text x="85" y="88" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="38" fill="#EAF3EE">${pct}%</text><text x="85" y="112" text-anchor="middle" font-family="JetBrains Mono" font-size="12" fill="#9DBDB0">${tot} / ${max} pts</text></svg>
        <div class="stack" style="gap:6px;flex:1;min-width:200px"><b style="font-family:var(--f-display);font-size:20px">${esc(P.name)}</b><span class="muted">${DISC[P.disc].label} engineer · ${doneCount()}/${sts.length} stations</span>
        <span style="color:${cert?"var(--good)":"var(--gold2)"}">${cert?"Badge and certificate unlocked (70%+ across all stations).":allDone?(badge?"You already hold the badge and you keep it. Score 70% or more to unlock the certificate.":"Score 70% or more overall to earn the badge and the certificate.")+" Replay any station: your best result counts.":"Finish all stations with 70% or more overall to earn the badge."}</span>${bon?`<span class="small muted">Speed bonus: +${bon} extra points, not part of the percentage.</span>`:""}</div>
      </div>
      <div class="panel row" style="gap:18px;align-items:center;flex-wrap:nowrap">${badgeSVG(badge)}<div class="stack" style="gap:6px"><div class="eyebrow">Badge ${badge?"earned":"locked"}</div><b style="font-family:var(--f-display);font-size:22px">${esc(M.badge)}</b><span class="small muted">${esc(M.badgeNote||("Badge "+parseInt(M.num,10)+" of 8 towards the “Vision Communicator” certificate."))}</span></div></div>
    </div>
    <div class="grid2" style="margin-top:16px">
      <div class="panel"><div class="infohead"><h3>Five things to keep</h3></div><ol class="keep">${M.keep.map(k=>`<li>${k}</li>`).join("")}</ol></div>
      <div class="panel"><div class="infohead"><h3>Station breakdown</h3></div><div class="brk">${sts.map(s=>{const r=S.res[s.id];const p=r&&r.max?Math.round(r.score/r.max*100):0;return `<div class="r"><span>${s.n} · ${strip(s.title).replace("Boss Level: ","")}</span><span class="b"><i style="width:${p}%;background:${p>=70?"var(--gold)":"var(--bad)"}"></i></span><span class="mono small" style="text-align:right">${r?p+"%":"–"}</span></div>`}).join("")}</div></div>
    </div>
    ${M.portfolio?`<div class="panel" style="margin-top:16px"><div class="infohead"><h3>Portfolio challenge</h3><span class="eyebrow">${esc(M.portfolioDue||"Due before the next mission")}</span></div><p style="margin:0;color:var(--mint)">${M.portfolio}</p></div>`:""}
    ${M.extraDebrief?renderLearn(M.extraDebrief):""}
    <div class="grid2" style="margin-top:16px">
      <div class="panel"><div class="infohead"><h3>Review your mistakes</h3><span class="mono small muted">${S.mist.length}</span></div>
        <div class="review">${S.mist.length?S.mist.slice(-40).reverse().map(m=>`<div class="it"><div class="small muted">${esc(m.st)}</div><div>${esc(m.q)}</div><div class="y small">Your answer: ${esc(m.y)}</div><div class="c small">Best answer: ${esc(m.c)}</div></div>`).join(""):'<p class="muted" style="margin:0">No mistakes recorded. Excellent.</p>'}</div></div>
      <div class="panel stack"><div class="infohead" style="margin:0"><h3>Send your result to the trainer</h3></div>
        <div class="script mono small" id="sum" style="white-space:pre-wrap">${esc(summary(pct,tot,max))}</div>
        <div class="row"><button class="btn gold" id="cp">Copy result</button><span class="small muted">Paste it into the class WhatsApp group or an email.</span></div>
        ${S.hist.length>1?`<div class="eyebrow">Your attempts</div><div class="small mono muted">${S.hist.map(x=>new Date(x.at).toLocaleDateString("en-GB")+" · "+x.pct+"%").join("<br>")}</div>`:""}
      </div>
    </div>
    <div class="panel" style="margin-top:16px"><div class="infohead"><h3>Your certificate</h3>${cert?"":'<span class="small muted">Locked</span>'}</div><div id="certBox"></div></div>
    <div class="row" style="margin-top:18px"><button class="btn ghost" id="back">Back to the mission map</button>${M.next?`<a class="btn gold" href="${M.next.href}" style="text-decoration:none">${esc(M.next.label)} →</a>`:""}</div>
    ${foot()}
  </section>`);
  app.appendChild(el);
  el.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>speak(b.dataset.say));
  if(badge){sfx.win();confetti()}
  focusOn($("h2",el));
  $("#cp").onclick=()=>{const t=$("#sum").textContent;navigator.clipboard.writeText(t).then(()=>toast("Result copied"),()=>{const r=document.createRange();r.selectNodeContents($("#sum"));const sl=getSelection();sl.removeAllRanges();sl.addRange(r);toast("Selected: press Ctrl+C to copy")})};
  $("#back").onclick=renderMap;
  if(cert)buildCert(pct);else $("#certBox").innerHTML='<p class="muted" style="margin:0">Complete every station with an overall score of 70% or more to unlock your certificate.</p>';
}
function summary(pct,tot,max){
  return `Module 17 · ${M.code||("Mission "+M.num)} · ${M.badge}
Name: ${P.name}
Discipline: ${DISC[P.disc].label}
Score: ${tot}/${max} (${pct}%)${bonusPts()?"\nSpeed bonus: +"+bonusPts()+" extra points":""}
Stations: ${doneCount()}/${ST().length}
${ST().map(s=>{const r=S.res[s.id];return s.n+" "+strip(s.title).replace("Boss Level: ","")+": "+(r?Math.round(r.score/r.max*100)+"% "+"★".repeat(stars(r)):"not done")}).join("\n")}
Date: ${new Date().toLocaleDateString("en-GB")}`;
}
function badgeSVG(on){
  return `<svg class="badge" viewBox="0 0 150 150" role="img" aria-label="${esc(M.badge)} badge" style="opacity:${on?1:.35};filter:${on?"none":"grayscale(1)"}">
    <g transform="translate(75 75)">
      <rect x="-52" y="-52" width="104" height="104" fill="#0F392E" stroke="#E3B95A" stroke-width="3" transform="rotate(45)"/>
      <rect x="-52" y="-52" width="104" height="104" fill="none" stroke="#E3B95A" stroke-width="3"/>
      <circle r="40" fill="#0B2C23" stroke="#F2D592" stroke-width="2"/>
      <text y="-10" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="9" fill="#DCEBE4">${esc(M.badgeTop||"MISSION")}</text>
      <text y="22" text-anchor="middle" font-family="Cairo" font-weight="900" font-size="30" fill="#F2D592">${esc(M.badgeMark||M.num)}</text>
    </g></svg>`;
}
function hijri(d){try{return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"long",year:"numeric"}).format(d)}catch(e){return ""}}
function buildCert(pct){
  const box=$("#certBox");box.innerHTML='<p class="muted">Preparing your certificate…</p>';
  const go=()=>{
    const W=1600,H=1130,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
    const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#0B3A2E");g.addColorStop(1,"#062019");x.fillStyle=g;x.fillRect(0,0,W,H);
    x.strokeStyle="rgba(227,185,90,.08)";x.lineWidth=1.2;for(let i=0;i<W;i+=64)for(let j=0;j<H;j+=64){x.save();x.translate(i+32,j+32);x.rotate(Math.PI/4);x.strokeRect(-18,-18,36,36);x.restore()}
    x.strokeStyle="#E3B95A";x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);x.lineWidth=1.5;x.strokeRect(60,60,W-120,H-120);
    x.textAlign="center";
    x.fillStyle="#F2D592";x.font="700 26px Tajawal, sans-serif";x.fillText("البرنامج التدريبي في اللغة الإنجليزية",W/2,140);
    x.fillStyle="#9DBDB0";x.font="500 22px 'JetBrains Mono', monospace";x.fillText("QITAF HIGHER INSTITUTE TRAINING  ·  PROFESSIONAL QUALIFICATION PROGRAMME",W/2,185);
    x.fillStyle="#EAF3EE";x.font="900 72px Cairo, sans-serif";x.fillText(M.certTitle||"Certificate of Achievement",W/2,300);
    x.fillStyle="#9DBDB0";x.font="400 30px Tajawal, sans-serif";x.fillText("This certifies that",W/2,380);
    x.fillStyle="#E3B95A";let nf=76;do{x.font="800 "+nf+"px Cairo, sans-serif";nf-=2}while(nf>=40&&x.measureText(P.name).width>1300);x.fillText(P.name,W/2,475,1300);
    x.strokeStyle="rgba(227,185,90,.5)";x.lineWidth=2;x.beginPath();x.moveTo(W/2-420,505);x.lineTo(W/2+420,505);x.stroke();
    x.fillStyle="#DCEBE4";x.font="400 30px Tajawal, sans-serif";
    x.fillText(DISC[P.disc].label+" Engineer  ·  has completed "+(M.code||("Mission "+M.num))+" of Module 17, Engineering the Vision,",W/2,565);
    x.fillText("and earned the "+M.badge+" badge with an overall score of "+pct+"%.",W/2,610);
    x.fillStyle="#F2D592";x.font="800 40px Cairo, sans-serif";x.fillText(M.badge.toUpperCase(),W/2,700);
    x.fillStyle="#9DBDB0";x.font="400 24px Tajawal, sans-serif";x.fillText(M.certSkills||"",W/2,745);
    x.save();x.translate(W/2,860);x.strokeStyle="#E3B95A";x.lineWidth=4;x.strokeRect(-55,-55,110,110);x.rotate(Math.PI/4);x.strokeRect(-55,-55,110,110);x.restore();
    x.beginPath();x.arc(W/2,860,42,0,Math.PI*2);x.fillStyle="#0B2C23";x.fill();x.strokeStyle="#F2D592";x.lineWidth=2;x.stroke();
    x.fillStyle="#F2D592";x.font="900 24px Cairo, sans-serif";x.fillText(M.badgeMark?String(M.badgeMark):"M"+M.num,W/2,869);
    const d=new Date();
    x.textAlign="left";x.fillStyle="#9DBDB0";x.font="400 22px Tajawal, sans-serif";
    x.fillText("Date: "+d.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}),150,930);
    const hj=hijri(d);if(hj)x.fillText("Hijri: "+hj,150,965);
    x.textAlign="right";x.strokeStyle="rgba(220,235,228,.5)";x.beginPath();x.moveTo(W-450,930);x.lineTo(W-150,930);x.stroke();
    x.fillText("Trainer",W-150,965);
    x.textAlign="center";x.fillStyle="#6E9486";x.font="400 18px 'JetBrains Mono', monospace";x.fillText("Module 17 · Engineering the Vision · Advanced Communication Skills for Saudi Engineers in the Vision 2030 Era",W/2,1040);
    const url=c.toDataURL("image/png");
    box.innerHTML=`<img class="certimg" alt="Certificate for ${esc(P.name)}" src="${url}"><div class="row" style="margin-top:12px"><button class="btn gold" id="dl">Download certificate (PNG)</button><button class="btn ghost" id="pr">Print</button><span class="small muted">On a phone you can also press and hold the image to save it.</span></div>`;
    $("#pr").onclick=()=>{const w=window.open("");if(w){w.document.write('<title>Certificate</title><img src="'+url+'" style="width:100%" onload="print()">');w.document.close()}else toast("Allow pop-ups to print")};
    $("#dl").onclick=()=>{const a=document.createElement("a");a.href=url;a.download=(M.badge+"-"+P.name).replace(/[^A-Za-z0-9]+/g,"-")+".png";document.body.appendChild(a);a.click();a.remove()};
  };
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go);
}

/* boot */
document.title=(M.badge||"Mission")+" · "+(M.code||("Mission "+M.num));
buildHud();hud();
BOOT=true;if(P.name&&P.disc)renderMap();else renderHome();BOOT=false;
})();
