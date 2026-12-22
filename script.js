(()=>{
"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY="neurotype.v1",RANKS=[["Rookie",0],["Operator",300],["Cyber Agent",1000],["Elite Hacker",2500],["Ghost Protocol",5000],["Neural Overlord",10000]];
const WORDS="the of and to in is you that it was for on are with they be at one have this from by not but what all when can your which their if do will about how up out them then she many some so these would other into more her two like him see time could no make than been who now my made over did down only way find use may water long little very after where most know get through back much go good new write our me man too any day same right look think also around come work three must because does part even place well such here take why help put different away again old great tell say small every still name home big give air line own read last never end while might next sound below something both few always show large often together world going want school keep food life enough kind head page earth need far hand high light night story white hard near better best today young sun grid neon cipher signal pulse data core node code byte link net port hack drone chrome ghost circuit matrix laser vector quantum syntax kernel binary static glitch proxy cloud pixel orbit pilot street rain steel glass wire power switch memory render stream shadow engine".split(" ");
const HACK=["sudo","ssh","root","0xFF","grep","chmod","kill -9","ping","decrypt","firewall","payload","bypass","exploit","token","hash","sync()","uplink","./breach","trace","mount","proxy","daemon","cipher","override","192.168.0.1","login","inject","packet","backdoor","nmap","reboot","/dev/null"];
const PARA=["The rain never stops in the lower districts, and the neon signs turn every puddle into a mirror of pink and blue light.","A good operator does not rush the keys, because every mistake leaves a trace that the security daemons are trained to follow.","Deep inside the old network, forgotten servers still hum quietly, guarding secrets that nobody remembers how to unlock.","Speed comes from rhythm, and rhythm comes from calm hands that already know where every letter lives on the board.","The courier slipped through the crowd with a stolen drive taped under her jacket and a countdown ticking behind her eyes.","Tonight the grid is awake, the towers are humming, and the only thing standing between you and the core is practice.","Accuracy first, then speed, then style: that is the order every legend of the grid learned before anyone knew their name."];
const MIS=[
{n:"First Breach",w:15,a:90,x:60,t:"The city never sleeps and neither does the grid. Type this line to breach the first firewall."},
{n:"Neon Alley",w:25,a:92,x:90,t:"Rain falls on chrome streets while holographic ads flicker above the crowd. Stay calm and keep your hands steady."},
{n:"Data Heist",w:35,a:93,x:140,t:"Slip past the guards, copy the encrypted files and vanish before the system notices that anything was ever touched."},
{n:"Ghost Signal",w:45,a:94,x:200,t:"A ghost signal rises from the old network, whispering coordinates that only a fast and precise operator can decode in time to save the district."},
{n:"Core Meltdown",w:60,a:95,x:300,t:"Alarms scream across the reactor floor as the core begins to overheat. Route the power, vent the coolant and reboot every failing node before the whole tower goes dark."},
{n:"Neural Overlord",w:75,a:96,x:450,t:"You have crossed every firewall, outrun every daemon and rewritten every rule of the grid. One final lock remains between you and the throne, and it opens only for a perfect run."}];
/* ---------- storage ---------- */
const def=()=>({runs:[],xp:0,theme:"cyber",custom:"",streak:0,last:"",mist:{},missions:{},daily:{},set:{mute:false,keys:true,ui:true,stop:true}});
let D=def();
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&Array.isArray(r.runs)){D=Object.assign(def(),r);D.set=Object.assign(def().set,r.set)}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(e){}};
const dk=(d=new Date())=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
const rankOf=xp=>{let i=0;RANKS.forEach((r,j)=>{if(xp>=r[1])i=j});return i};
const fmt=s=>s>=3600?Math.floor(s/3600)+"h "+Math.floor(s%3600/60)+"m":Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0");
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
/* ---------- sound ---------- */
let AC;
function tone(f,d,type,g,to){if(D.set.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
const sKey=bad=>{if(!D.set.keys)return;const r=Math.random(),t=D.theme;
if(t==="gaming")bad?tone(110,.09,"sawtooth",.04,55):tone(500+r*150,.04,"square",.03,950);
else if(t==="barbie")bad?tone(260,.1,"sine",.05,170):tone(700+r*350,.07,"sine",.05,1200);
else if(t==="type"){if(bad)tone(90,.08,"triangle",.08,50);else{tone(170+r*30,.05,"triangle",.07,80);tone(2200,.018,"square",.012,900)}}
else bad?tone(130,.05,"square",.04,70):tone(320+r*80,.035,"square",.035,160)};
const sUI=(f=660)=>{if(!D.set.ui)return;const t=D.theme;
if(t==="gaming")tone(f,.08,"square",.035,f*2);
else if(t==="barbie")tone(f*1.3,.16,"sine",.05,f*2.2);
else if(t==="type")tone(f*2.2,.35,"triangle",.045,f*2.2);
else tone(f,.1,"sine",.05,f*1.6)};
/* ---------- background ---------- */
const bg=$("#bg"),bx=bg.getContext("2d"),RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
let W,H,P=[],off=0,TC={g:"157,77,255",d:"0,240,255"};
function rs(){W=bg.width=innerWidth;H=bg.height=innerHeight;P=Array.from({length:Math.min(50,Math.floor(W/22))},()=>({x:Math.random()*W,y:Math.random()*H,v:.15+Math.random()*.45,r:Math.random()*1.6+.6}))}
function frame(){bx.clearRect(0,0,W,H);const hz=H*.5;bx.strokeStyle="rgba("+TC.g+",.22)";bx.beginPath();
for(let i=-14;i<=14;i++){bx.moveTo(W/2+i*W*.03,hz);bx.lineTo(W/2+i*W*.22,H)}
off=(off+.012)%1;for(let k=0;k<12;k++){const t=(k+off)/12,y=hz+(H-hz)*t*t;bx.moveTo(0,y);bx.lineTo(W,y)}bx.stroke();
bx.fillStyle="rgba("+TC.d+",.55)";for(const p of P){p.y-=p.v;if(p.y<0){p.y=H;p.x=Math.random()*W}bx.fillRect(p.x,p.y,p.r,p.r)}
if(!RM)requestAnimationFrame(frame)}
addEventListener("resize",rs);rs();frame();
/* ---------- typing engine ---------- */
const tx=$("#text"),inp=$("#inp");
let cfg=null,text="",typed="",sp=[],running=false,done=false,t0=0,timer=0,keys=0,errs=0,mist={},samples=[],lastSec=0,rival=40,LH=40;
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const pick=(a,n,r)=>Array.from({length:n},()=>a[Math.floor(r()*a.length)]).join(" ");
function gen(c){if(c.text)return c.text;if(c.kind==="custom")return D.custom||PARA[0];const r=c.seed?rng(c.seed):Math.random;
if(c.kind==="para"){const p=[...PARA].sort(()=>r()-.5);return p.concat(p).join(" ")}
if(c.kind==="hack")return pick(HACK,24,r);
return pick(WORDS,c.n||260,r)}
function setup(c){clearInterval(timer);cfg=c;text=gen(c);typed="";inp.value="";running=done=false;keys=errs=0;mist={};samples=[];lastSec=0;
const d=D.runs.slice(-10).map(r=>r.w);rival=Math.max(35,Math.round(avg(d)*.95));
tx.innerHTML=[...text].map(ch=>"<span>"+(ch==="<"?"&lt;":ch==="&"?"&amp;":ch)+"</span>").join("");sp=[...tx.children];sp[0].className="cur";tx.scrollTop=0;
tx.className="txt"+(c.mode==="hack"?" term":"");LH=parseFloat(getComputedStyle(tx).lineHeight)||40;
$("#mt").textContent={classic:"Practice",mission:"Mission: "+(c.m?c.m.n:""),hack:"Hacker Mode",race:"Neon Race",daily:"Daily Cyber Challenge"}[c.mode];
$("#chips").hidden=c.mode!=="classic";$("#track").hidden=c.mode!=="race";
$$("[data-t]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.t===c.time));$$("[data-k]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===c.kind));
$("#tm").textContent=c.time;$("#wp").textContent=0;$("#ac").textContent="100%";$("#pb").style.width="0";$("#me").style.left=$("#rv").style.left="0";
$("#arena").hidden=false;$("#cust").hidden=true;$("#res").hidden=true;$("#hint").hidden=false;if(!$("#v-practice").hidden)inp.focus()}
const CL={classic:{mode:"classic",time:60,kind:"words"}};let base=CL.classic;
function stats(el){let ok=0;for(let i=0;i<typed.length;i++)if(typed[i]===text[i])ok++;const m=Math.max(el,1)/60;return{ok,wpm:ok/5/m,raw:typed.length/5/m,acc:keys?(keys-errs)/keys*100:100}}
function start(){running=true;t0=performance.now();$("#hint").hidden=true;timer=setInterval(tick,100)}
function tick(){const el=(performance.now()-t0)/1000,s=stats(el);
$("#tm").textContent=cfg.time?Math.max(0,Math.ceil(cfg.time-el)):Math.floor(el);$("#wp").textContent=Math.round(s.wpm);$("#ac").textContent=Math.round(s.acc)+"%";$("#pb").style.width=Math.min(100,cfg.time?el/cfg.time*100:typed.length/text.length*100)+"%";
if(Math.floor(el)>lastSec){lastSec=Math.floor(el);samples.push(s.wpm)}
if(cfg.mode==="race"){const f=n=>"calc((100% - 46px)*"+Math.min(1,n)+")";$("#me").style.left=f(typed.length/text.length);$("#rv").style.left=f(el*rival*5/60/text.length)}
if(cfg.time&&el>=cfg.time)finish(cfg.time)}
function paint(prev){const n=Math.max(prev,typed.length);for(let i=Math.max(0,Math.min(prev,typed.length)-1);i<=n&&i<sp.length;i++)sp[i].className=i<typed.length?(typed[i]===text[i]?"ok":"no"):i===typed.length?"cur":"";
const c=sp[Math.min(typed.length,sp.length-1)];tx.scrollTop=Math.max(0,c.offsetTop-LH-8)}
inp.addEventListener("input",()=>{if(done)return;const prev=typed.length;let v=inp.value.slice(0,text.length),bad=false;
if(!running&&v.length)start();
if(D.set.stop!==false&&v.length>prev){let t=typed;for(const ch of v.slice(prev)){keys++;if(ch===text[t.length]){t+=ch;sKey(0)}else{errs++;mist[text[t.length]]=(mist[text[t.length]]||0)+1;sKey(1);bad=true;break}}v=t}else for(let i=prev;i<v.length;i++){keys++;if(v[i]!==text[i]){errs++;mist[text[i]]=(mist[text[i]]||0)+1;sKey(1)}else sKey(0)}
typed=v;inp.value=v;paint(prev);if(bad){const s=sp[typed.length];if(s){s.classList.add("fl");setTimeout(()=>s.classList.remove("fl"),220)}}if(v.length>=text.length)finish((performance.now()-t0)/1000)});
inp.addEventListener("paste",e=>e.preventDefault());
tx.addEventListener("click",()=>inp.focus());
function finish(el){if(done)return;done=true;running=false;clearInterval(timer);el=Math.max(1,cfg.time?Math.min(el,cfg.time):el);
const s=stats(el),sm=samples.slice(1);let cons=100;
if(sm.length>2){const m=avg(sm),sd=Math.sqrt(avg(sm.map(x=>(x-m)**2)));cons=m?Math.max(0,100-sd/m*100):0}
const full=typed.length>=text.length,rec=keys>=5;let xp=Math.round(s.ok/5*(s.acc/100)**2),msg="",good=false;
const old=rankOf(D.xp);
if(cfg.mode==="mission"){const m=cfg.m;good=full&&s.wpm>=m.w&&s.acc>=m.a;
if(good){msg="Mission cleared";if(!D.missions[cfg.i]){xp+=m.x;msg+=" · +"+m.x+" bonus XP";D.missions[cfg.i]=1}}
else msg="Not cleared. Needs "+m.w+"+ WPM, "+m.a+"%+ accuracy and the full text."}
if(cfg.mode==="daily"){good=s.wpm>=20&&s.acc>=92;if(good){msg="Daily goal reached";if(!D.daily[dk()]){xp+=50;D.daily[dk()]=1;msg+=" · +50 bonus XP"}}else msg="Daily goal: 20+ WPM at 92%+ accuracy"}
if(cfg.mode==="race"){good=full&&typed.length/text.length>=Math.min(1,el*rival*5/60/text.length);msg=good?"You won the race":"The rival wins this one"}
if(cfg.mode==="hack"){good=full&&s.acc>=90;msg=good?"Terminal breached":"Access denied. Finish all commands at 90%+ accuracy."}
const pb=rec&&D.runs.length>0&&Math.round(s.wpm)>Math.max(...D.runs.map(r=>r.w));
if(rec){D.runs.push({t:Date.now(),w:Math.round(s.wpm),a:Math.round(s.acc*10)/10,c:Math.round(cons),d:Math.round(el),m:cfg.mode,x:xp});if(D.runs.length>500)D.runs.shift();
D.xp+=xp;for(const k in mist)D.mist[k]=(D.mist[k]||0)+mist[k];
const t=dk(),y=dk(new Date(Date.now()-864e5));if(D.last!==t){D.streak=D.last===y?D.streak+1:1;D.last=t}save()}
const up=rankOf(D.xp)>old;sUI(good||up?880:440);if(good||up)setTimeout(()=>sUI(1100),130);
$("#arena").hidden=true;const r=$("#res");r.hidden=false;
r.innerHTML=`<h2>Run complete</h2>${msg?`<div class="msg ${good?"g":"b"}">${msg}</div>`:""}${up?`<div class="msg g">Rank up: ${RANKS[rankOf(D.xp)][0]}</div>`:""}${pb?`<div class="msg g">New personal best</div>`:""}
<div class="rs"><div class="tile"><b>${Math.round(s.wpm)}</b><small>WPM</small></div><div class="tile"><b>${s.acc.toFixed(1)}%</b><small>Accuracy</small></div><div class="tile"><b>${Math.round(s.raw)}</b><small>Raw WPM</small></div><div class="tile"><b>${Math.round(cons)}%</b><small>Consistency</small></div><div class="tile"><b>${s.ok}/${typed.length}</b><small>Correct / typed chars</small></div><div class="tile"><b>${errs}</b><small>Wrong keystrokes</small></div><div class="tile"><b>${fmt(el)}</b><small>Time</small></div><div class="tile"><b>+${xp}</b><small>XP earned</small></div></div>
${rec?"":"<small>Run too short to record.</small>"}<div class="acts"><button class="btn pri" id="again">TRY AGAIN</button><a class="btn" href="#profile" style="display:inline-flex;align-items:center;text-decoration:none">DASHBOARD</a></div>`;
$("#again").onclick=()=>{sUI();setup(cfg)};$("#again").focus()}
/* chips */
$$("[data-t]").forEach(b=>b.onclick=()=>{sUI(520);base={...base,time:+b.dataset.t};setup(base)});
$$("[data-k]").forEach(b=>b.onclick=()=>{sUI(520);if(b.dataset.k==="custom"){openCust();return}base={...base,kind:b.dataset.k};setup(base)});
const ct=$("#ct");
function normText(s){return s.replace(/[\u2018\u2019\u201B]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/[\u2013\u2014]/g,"-").replace(/\u2026/g,"...").replace(/\s+/g," ").trim()}
function cc(){const n=normText(ct.value).length;$("#cc").textContent=n+" characters"+(n<10?" (add at least 10)":n>3000?" (only the first 3000 are used)":"");$("#cs").disabled=n<10}
function openCust(){clearInterval(timer);running=false;ct.value=D.custom||"";$("#arena").hidden=true;$("#res").hidden=true;$("#cust").hidden=false;cc();ct.focus()}
ct.addEventListener("input",cc);
$("#cs").onclick=()=>{D.custom=normText(ct.value).slice(0,3000).trim();save();base={...base,kind:"custom"};sUI();setup(base)};
$("#cx").onclick=()=>{sUI(400);setup(base)};
/* ---------- launchers ---------- */
const launch=c=>{sUI();setup(c);location.hash="practice";go("practice")};
$("#go").onclick=()=>{base={mode:"classic",time:60,kind:"words"};launch(base)};
$("#bh").onclick=()=>launch({mode:"hack",time:60,kind:"hack"});
$("#br").onclick=()=>launch({mode:"race",time:60,kind:"words",n:45});
$("#bd").onclick=()=>{const d=new Date();launch({mode:"daily",time:60,kind:"words",n:90,seed:d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()})};
$("#mis").onclick=e=>{const b=e.target.closest("[data-m]");if(!b||b.disabled)return;const i=+b.dataset.m;launch({mode:"mission",time:90,kind:"words",text:MIS[i].t,m:MIS[i],i})};
/* ---------- views ---------- */
const cv_=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function line(cv,data,col){const dpr=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;const c=cv.getContext("2d");c.scale(dpr,dpr);c.clearRect(0,0,w,h);
c.font="11px "+getComputedStyle(document.body).fontFamily;c.fillStyle=cv_("--mu");
if(data.length<2){c.fillText("Complete 2 runs to see your progress.",10,h/2);return}
const mx=Math.max(...data)*1.1||1,mn=0,p=28;c.strokeStyle="rgba("+cv_("--hl")+",.15)";c.beginPath();for(let i=0;i<4;i++){const y=p/2+(h-p*1.2)*i/3;c.moveTo(p,y);c.lineTo(w-6,y);c.fillText(Math.round(mx-(mx-mn)*i/3),0,y+4)}c.stroke();
c.strokeStyle=col;c.lineWidth=2;c.shadowColor=col;c.shadowBlur=8;c.beginPath();data.forEach((v,i)=>{const x=p+(w-p-8)*i/(data.length-1),y=p/2+(h-p*1.2)*(1-(v-mn)/(mx-mn));i?c.lineTo(x,y):c.moveTo(x,y)});c.stroke()}
function radar(cv,vals,labs){const dpr=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;const c=cv.getContext("2d");c.scale(dpr,dpr);c.clearRect(0,0,w,h);
const cx=w/2,cy=h/2+4,R=Math.min(w,h)/2-30,n=vals.length,pt=(i,r)=>[cx+Math.sin(i/n*6.2832)*R*r,cy-Math.cos(i/n*6.2832)*R*r];
c.strokeStyle="rgba("+cv_("--hl")+",.3)";c.lineWidth=1;[.33,.66,1].forEach(r=>{c.beginPath();for(let i=0;i<n;i++){const[x,y]=pt(i,r);i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath();c.stroke()});
c.fillStyle=cv_("--mu");c.font="11px "+getComputedStyle(document.body).fontFamily;c.textAlign="center";labs.forEach((l,i)=>{const[x,y]=pt(i,1.2);c.fillText(l,x,y+4)});
c.beginPath();vals.forEach((v,i)=>{const[x,y]=pt(i,Math.max(.04,v/100));i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath();c.fillStyle="rgba("+cv_("--hl")+",.2)";c.strokeStyle=cv_("--cy");c.lineWidth=2;c.shadowColor=cv_("--cy");c.shadowBlur=10;c.fill();c.stroke()}
function rHome(){const r=D.runs;$("#h1").textContent=r.length;$("#h2").textContent=r.length?Math.round(avg(r.map(x=>x.w))):"–";$("#h3").textContent=r.length?avg(r.map(x=>x.a)).toFixed(1)+"%":"–";$("#h4").textContent=RANKS[rankOf(D.xp)][0]}
function rCh(){$("#mis").innerHTML=MIS.map((x,i)=>{const dn=D.missions[i],lk=i&&!D.missions[i-1];return`<li class="${lk?"lock":""}"><div><b>${i+1}. ${x.n}</b><small>${x.w}+ WPM, ${x.a}%+ accuracy, +${x.x} XP</small></div>${dn?'<span class="tg">CLEARED</span>':""}<button class="btn sm" data-m="${i}" ${lk?"disabled":""}>${lk?"LOCKED":dn?"REPLAY":"START"}</button></li>`}).join("");
$("#dstat").textContent=D.daily[dk()]?"Completed today. Bonus XP claimed.":"Goal: 20+ WPM at 92%+ accuracy for +50 XP."}
function rLB(){const t=[...D.runs].sort((a,b)=>b.w-a.w||b.a-a.a).slice(0,10);
$("#lb").innerHTML=t.length?`<table><tr><th>#</th><th>WPM</th><th>Accuracy</th><th>Mode</th><th>Date</th></tr>${t.map((r,i)=>`<tr><td>${i+1}</td><td style="color:var(--cy)">${r.w}</td><td>${r.a}%</td><td>${r.m}</td><td>${new Date(r.t).toLocaleDateString()}</td></tr>`).join("")}</table>`:"<p>No runs yet. Finish a test and it appears here.</p>"}
function rProf(){const r=D.runs,ri=rankOf(D.xp),nx=RANKS[ri+1],secs=r.reduce((a,b)=>a+b.d,0);
$("#pt").innerHTML=[[r.length?Math.max(...r.map(x=>x.w)):0,"Personal best WPM"],[r.length?avg(r.map(x=>x.a)).toFixed(1)+"%":"–","Average accuracy"],[fmt(secs),"Total practice time"],[D.xp,"XP"],[RANKS[ri][0],"Rank"],[D.streak,"Day streak"]].map(a=>`<div class="tile"><b${typeof a[0]==="string"&&a[0].length>7?' style="font-size:17px"':""}>${a[0]}</b><small>${a[1]}</small></div>`).join("");
$("#rk").textContent=nx?(nx[1]-D.xp)+" XP to "+nx[0]:"Maximum rank reached";$("#rb").style.width=nx?(D.xp-RANKS[ri][1])/(nx[1]-RANKS[ri][1])*100+"%":"100%";
$("#lad").innerHTML=RANKS.map((x,i)=>`<li class="${i===ri?"on":""}"><span>${x[0]}</span><small>${x[1]} XP</small></li>`).join("");
$("#hist").innerHTML=r.length?`<table><tr><th>Date</th><th>Mode</th><th>WPM</th><th>Acc</th><th>Time</th></tr>${r.slice(-10).reverse().map(x=>`<tr><td>${new Date(x.t).toLocaleDateString()}</td><td>${x.m}</td><td>${x.w}</td><td>${x.a}%</td><td>${fmt(x.d)}</td></tr>`).join("")}</table>`:"<p>No runs yet.</p>";
$("#s1").checked=D.set.keys;$("#s2").checked=D.set.ui;$("#s3").checked=D.set.stop!==false;
requestAnimationFrame(()=>{line($("#c1"),r.slice(-30).map(x=>x.w),cv_("--cy"));
const w=r.map(x=>x.w),sp=avg(w),ac=avg(r.map(x=>x.a)),co=avg(r.map(x=>x.c));let dl=0;if(r.length>=6){const l=w.slice(-5),p=w.slice(-10,-5);dl=avg(l)-avg(p.length?p:w.slice(0,1))}
const vals=[Math.min(100,sp),ac,co,Math.max(0,Math.min(100,50+dl*5)),Math.min(100,secs/60/120*100)];radar($("#c2"),r.length?vals:[0,0,0,0,0],["Speed","Accuracy","Consistency","Growth","Volume"]);
const ms=Object.entries(D.mist).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>(k===" "?"space":k)+" ×"+v).join(", ");
$("#dna").innerHTML=r.length?`<p style="margin:8px 0 4px">ID <b style="color:var(--cy)">NT-${vals.map(v=>Math.round(v).toString(16).padStart(2,"0")).join("").toUpperCase()}</b></p><small>Speed ${Math.round(sp)} WPM · Accuracy ${ac.toFixed(1)}% · Consistency ${Math.round(co)}%</small><small>Trend: ${r.length>=6?(dl>=0?"+":"")+dl.toFixed(1)+" WPM vs your previous 5 runs":"needs 6 runs"}</small><small>Most missed keys: ${ms||"none"}</small>`:"<small>Your DNA builds after your first run.</small>"})}
function go(v){if(!$("#v-"+v))v="home";$$(".view").forEach(e=>e.hidden=e.id!=="v-"+v);$$("nav a").forEach(a=>a.dataset.v===v?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
if(v==="home")rHome();if(v==="challenges")rCh();if(v==="records")rLB();if(v==="profile")rProf();
if(v==="practice"){if(!cfg)setup(base);else if(!done)inp.focus()}else{if(running){clearInterval(timer);running=false;setup(cfg)}}scrollTo(0,0)}
addEventListener("hashchange",()=>go(location.hash.slice(1)));
$$("nav a,.logo").forEach(a=>a.addEventListener("click",()=>sUI(560)));
document.addEventListener("keydown",e=>{if($("#v-practice").hidden||!$("#cust").hidden)return;
if(e.key==="Escape"){e.preventDefault();sUI(400);setup(cfg);return}
if(!$("#res").hidden||e.ctrlKey||e.metaKey||e.altKey||e.key.length!==1)return;
if(document.activeElement!==inp&&document.activeElement.tagName!=="BUTTON")inp.focus()});
/* settings */
const mute=$("#mute");const sm=()=>{mute.textContent=D.set.mute?"Sound off":"Sound on";mute.setAttribute("aria-pressed",D.set.mute)};
mute.onclick=()=>{D.set.mute=!D.set.mute;save();sm();sUI()};sm();
$("#s1").onchange=e=>{D.set.keys=e.target.checked;save();sKey(0)};$("#s2").onchange=e=>{D.set.ui=e.target.checked;save();sUI()};$("#s3").onchange=e=>{D.set.stop=e.target.checked;save();sUI()};
let wp=0;$("#wipe").onclick=function(){if(!wp){wp=1;this.textContent="Click again to erase everything";setTimeout(()=>{wp=0;this.textContent="Erase all progress"},4000);return}
const s=D.set,th=D.theme;D=def();D.set=s;D.theme=th;save();wp=0;this.textContent="Erase all progress";rProf()};
const TH={cyber:["Cyber","157,77,255","0,240,255"],gaming:["Gaming","255,42,42","57,255,20"],barbie:["Barbie","255,72,176","214,20,111"],type:["Old Typewriter","122,110,90","40,30,15"]};
const ts=$("#theme");ts.innerHTML=Object.entries(TH).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join("");
function applyTheme(k){if(!TH[k])k="cyber";D.theme=k;document.documentElement.dataset.theme=k;document.documentElement.classList.toggle("lt",k==="barbie"||k==="type");ts.value=k;TC.g=TH[k][1];TC.d=TH[k][2];if(RM)frame()}
ts.onchange=()=>{applyTheme(ts.value);save();sUI(700);if(!$("#v-profile").hidden)rProf()};
applyTheme(D.theme);
go(location.hash.slice(1)||"home");
})();
