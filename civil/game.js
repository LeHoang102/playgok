{
const $=s=>document.querySelector(s),app=$('#app'),panel=$('#panel'),KEY='gok-civil-v1',M=[0,10,20,35],BONUS=5,LOSS=5,FALL=15,CRACKS=3,TOP=BANK.topics;
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);

// ---------- random numbers: seeded, so a shared set has the same questions for both players ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({R,int:(a,b)=>a+Math.floor(R()*(b-a+1)),pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress: this browser, and the player's private cloud copy when signed in ----------
const fresh=()=>({v:1,n:0,lv:{main:0},stats:{},best:0,last:'',streak:0,daily:{},finds:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'gok-civil'),HB=GokHabit({id:'gok-civil',get:()=>S,same:(a,b)=>a.id===b.id&&a.svg===b.svg,key:q=>q.q+q.svg,things:'landmarks',score:n=>n+' m'});
const HP=GokHealth({get:()=>S,asking:()=>view==='run'&&!busy,save:()=>save(),late(){msg='';HP.hurt(S.cur);finish(0,'b')}});
let S=fresh(),view='home',typed='',msg='',busy=false;
const sound=()=>({hurt:0,top:0,wreck:[],lost:0,falls:0});
const load=o=>{if(o&&o.v===1){S={...fresh(),...o,lv:o.lv||LV.from(o.stats)};if(S.cur){S.cur={...sound(),...S.cur};if(S.cur.step==='pick')slot()}}}; // 'pick': saved when players still chose a span
const save=()=>STORE.write(S);
// Use the copy from the account if it has more answered questions than this browser.
const link=()=>STORE.connect(d=>{if(d&&d.v===1&&d.n>S.n){const{cur,end}=S;load({...d,cur,end});if(view==='home'){showcase();render()}}return S});
STORE.onchange(()=>{const e=$('#saved');if(e)e.textContent=STORE.note()});

// ---------- building a run ----------
// Shared sets pick with make(), so a code always gives the same questions. All other runs use HB.deal, which knows what was seen.
function make(topic,tier,k,used){let c=BANK.list.map((_,i)=>i).filter(i=>BANK.list[i][0]===topic&&BANK.list[i][1]===tier);const un=c.filter(i=>!used.includes(i));if(un.length)c=un;return build(k.pick(c),k)}
function build(i,k){const[topic,tier]=BANK.list[i],{opts,...q}=BANK.list[i][2](k);return{id:i,topic,tier,...q,...(opts?{opts:k.mix(opts),ok:opts[0]}:{})}}
// How many questions the bank has of each difficulty. They are generated and can repeat with new numbers, so they count nine times.
const stock=t=>[1,2,3].map(x=>BANK.list.filter(q=>q[0]===t&&q[1]===x).length*9);
function start(kind,topic,code,guest){const D=kind==='duel'&&HB.read(code);const seed=kind==='daily'?HB.daily(day()):D?D.code:String(Math.random()),k=kit(seeded(seed));let plan;
 // Every topic question has its topic and its difficulty. The fifth is the harder one.
 const mix=LV.mix(D?D.passes:S.lv.main,k,topic&&stock(topic)),ask=(t,i)=>({t,tier:mix.t[i],boss:i===4,solo:i===4&&mix.solo});
 if(kind==='topic')plan=mix.t.map((_,i)=>ask(topic,i));
 else if(kind==='fix'||kind==='back')plan=(kind==='back'?HB.due():HB.toFix()).slice(0,7).map(q=>({q}));
 else{const t=k.mix(Object.keys(TOP)),e=D?k.mix(BANK.est.map((_,i)=>i)):HB.rare(BANK.est.map((_,i)=>'e'+i),k,2).map(x=>+x.slice(1));const a=t.slice(0,5).map(ask);plan=[a[0],a[1],{est:e[0]},a[2],a[3],{est:e[1]},a[4]]}
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),topic,seed,plan,i:0,depth:0,combo:0,log:[],used:[],...sound()};if(kind==='daily')S.cur.day=day();slot();view='run';Scene.jump(0);save();render()}
function slot(){const C=S.cur,p=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i));typed='';msg='';Object.assign(C,{boss:!!p.boss,solo:!!p.solo,tries:0,out:[],res:null,hit:null,q:null,est:null,step:'ask'});HP.ask(C);
 if(p.q)C.q=p.q;
 else if(p.est!==undefined){const e=BANK.est[p.est],r=.12+k.R()*.2;C.est=p.est;C.val=snap(e,e.lo+(e.hi-e.lo)*(k.R()<.5?r:1-r))}
 else{const t=p.t||p,x=p.tier||2;C.q=HB.fixed(C)?make(t,x,k,C.used):HB.deal(C,k,{tiers:[x,...[1,2,3].filter(y=>y!==x).sort((a,b)=>Math.abs(a-x)-Math.abs(b-x)||(p.boss?b-a:a-b))],topics:C.topic?[t]:[t,...Object.keys(TOP).filter(y=>y!==t)],list:(t,x)=>BANK.list.map((_,i)=>i).filter(i=>BANK.list[i][0]===t&&BANK.list[i][1]===x),made:i=>BANK.list[i][2].length>0,build:i=>build(i,k)})}
 C.q?HB.sawQ(C,C.q,BANK.list[C.q.id][2].length>0):HB.saw(C,'e'+C.est)}
const snap=(e,v)=>+(e.lo+Math.round((v-e.lo)/e.step)*e.step).toFixed(2);

// ---------- damage ----------
// Every wrong answer takes LOSS metres and opens a crack. The third open crack, or running out of hearts, brings down FALL metres more and clears the cracks.
// A right answer on the first try mends one crack. The length never goes below 0.
function hit(C){if(!C.depth)return C.hit={loss:0};const a=C.depth;C.top=Math.max(C.top,a);C.hurt++;const fell=C.hurt>=CRACKS||!!C.dead;C.depth=Math.max(0,a-LOSS-(fell?FALL:0));if(fell){C.falls++;C.wreck=C.wreck.concat(C.depth+6).slice(-4)}if(fell||!C.depth)C.hurt=0;C.lost+=a-C.depth;return C.hit={loss:a-C.depth,fell}}
const crash=C=>{const h=C.hit;h.fell?Snd.fall():Snd.bad();return h.loss?Scene.lose(C.depth,{hurt:C.hurt,wreck:C.wreck,fell:h.fell}):(Scene.mood('bad'),Promise.resolve())};
const calmDown=C=>setTimeout(()=>{if(S.cur===C&&!busy)Scene.mood('idle')},1100);
const state=C=>C.hurt?`${C.hurt===1?'One crack is':'Two cracks are'} open. ${C.hurt===1?'Two more wrong answers':'One more wrong answer'} will bring part of the bridge down.`:'';
const hitText=C=>{const h=C.hit;return!h?'':!h.loss?'There is no bridge to damage yet.':h.fell?`<b>Part of the bridge collapsed. −${h.loss} m</b>`:`<b>The bridge is weaker. −${h.loss} m.</b> ${state(C)}`};

// ---------- answering ----------
const parse=s=>{s=s.replace(/[\s,]/g,'');if(/^\d+\/\d+$/.test(s)){const[a,b]=s.split('/').map(Number);return b?a/b:null}return/^(\d+\.?\d*|\.\d+)$/.test(s)?+s:null};
function answer(v){if(busy)return;const C=S.cur;if(!C||C.step!=='ask'||!C.q)return;const q=C.q;let right;
 if(q.opts)right=v===q.ok;
 else{const x=parse(v);if(x===null){msg=v?'That number can’t be read. Try again.':'Type your answer first.';return render()}right=Math.abs(x-q.a)<=(q.tol||q.a*.01)+1e-9}
 msg='';C.tries++;if(right)return finish(C.tries===1?M[q.tier]:Math.round(M[q.tier]/2),C.tries===1?'g':'h');
 C.out.push(v);typed='';if(!HP.hurt(C)&&C.tries<LV.tries(C)){hit(C);crash(C);calmDown(C);save();return render()}
 finish(0,'b')}
function guess(){const C=S.cur;if(busy||!C||C.step!=='ask'||C.est===null)return;const e=BANK.est[C.est],d=Math.abs(C.val-e.a)/e.a;C.off=d;const t=d<=.05?3:d<=.15?2:d<=.3?1:0;if(!t)HP.hurt(C);finish(M[t],t?'n'+t:'b')}
async function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,q=C.q,first=mark==='g'||mark[0]==='n';C.hit=mark==='b'?hit(C):null;const mend=first&&C.hurt>0;if(mend)C.hurt--;C.combo=first?C.combo+1:0;const bonus=C.combo>=3?BONUS:0;m=HB.worth(C,m);C.res={m,bonus,mark,mend,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv))};C.step='done';C.log.push({mark,q:mark==='b'&&q?q:null});C.depth+=m+bonus;C.top=Math.max(C.top,C.depth);T.n++;
 if(q){const s=T.stats[q.topic]=T.stats[q.topic]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(q.id);
  const same=x=>x.id===q.id&&x.svg===q.svg;if(mark==='g')T.miss=T.miss.filter(x=>!same(x));else if(!T.miss.some(same))T.miss=T.miss.concat(q).slice(-20)}
 HB.note(C,q,mark,{reach:reach(C.depth),best:S.best,was:C.depth-m-bonus,now:C.depth});
 save();if(m){busy=true;Snd.build();render();await Scene.go(C.depth,hud,{hurt:C.hurt});busy=false;if(S.cur!==C)return;Snd.good();if(C.res.lv?.up||C.res.find||C.res.goal)setTimeout(Snd.good,300)}else{busy=true;render();await crash(C);busy=false;if(S.cur!==C)return;calmDown(C)}render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>d>0?FINDS.map((_,i)=>i).filter(i=>FINDS[i].l<=Scene.zone(d)):[];
function next(){const C=S.cur;if(busy||!C||C.step!=='done')return;if(!C.dead&&C.i+1<C.plan.length){C.i++;slot();Scene.mood('idle');save();return render()}
 const e={dead:C.dead,depth:C.depth,log:C.log,kind:C.kind,topic:C.topic,lost:C.lost,falls:C.falls,hurt:C.hurt,top:C.top,wreck:C.wreck};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.depth>S.best;if(e.best)S.best=C.depth}
 if(C.kind==='daily'){if(!(C.day in S.daily)){S.daily[C.day]=C.depth;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.depth).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.depth);S.cur=null;S.end=e;view='end';Scene.mood(e.dead?'idle':'good');save();render()}

// ---------- landmarks to collect ----------
const st='stroke="#23323a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
const FINDS=[
{l:0,n:'Pantheon, Rome',f:'Its dome, 43.3 m across, is still the largest ever built in unreinforced concrete.',s:`<path d="M14 46a31 27 0 0 1 62 0z" fill="#e6d9bf" ${st}/><path d="M12 46h66v28H12z" fill="#d3c19d" ${st}/><path d="M24 50l21-12 21 12z" fill="#f4ebd7" ${st}/><path d="M28 52v22M39 52v22M51 52v22M62 52v22" fill="none" ${st}/>`},
{l:0,n:'Pont du Gard, France',f:'This Roman aqueduct carries water channels on three tiers of stone arches.',s:`<path d="M6 22h78v52H72V60a8 8 0 0 0-16 0v14H53V60a8 8 0 0 0-16 0v14H34V60a8 8 0 0 0-16 0v14H6z" fill="#e3c48d" ${st}/><path d="M6 32h78M6 48h78M14 48v-6a5 5 0 0 1 10 0v6M32 48v-6a5 5 0 0 1 10 0v6M50 48v-6a5 5 0 0 1 10 0v6M68 48v-6a5 5 0 0 1 10 0v6" fill="none" ${st}/>`},
{l:1,n:'The Iron Bridge, England',f:'Built in 1779, it was the first major bridge made of cast iron.',s:`<path d="M4 36Q45 18 86 36" fill="none" stroke="#a83a2a" stroke-width="7"/><path d="M14 72a31 34 0 0 1 62 0M22 72a23 26 0 0 1 46 0M24 30v22M36 26v14M54 26v14M66 30v22" fill="none" stroke="#a83a2a" stroke-width="3.5"/><path d="M4 34h10v40H4zM76 34h10v40H76z" fill="#d3c19d" ${st}/>`},
{l:1,n:'Forth Bridge, Scotland',f:'Its huge steel cantilevers have carried trains since 1890.',s:`<path d="M4 54L26 18 45 48 64 18 86 54M4 54Q26 74 45 56 64 74 86 54M26 18v50M64 18v50M12 41l14 12 12-14M78 41L64 53 52 39" fill="none" stroke="#c0392b" stroke-width="3.5" stroke-linejoin="round"/><path d="M2 52h86" stroke="#7d2413" stroke-width="3"/>`},
{l:2,n:'Brooklyn Bridge, New York',f:'Opened in 1883, it pioneered steel wire for suspension cables.',s:`<path d="M20 14h16v60H20zM56 14h16v60H56z" fill="#cda678" ${st}/><path d="M25 50V30q3-7 6 0v20zM61 50V30q3-7 6 0v20z" fill="#7d5a3a"/><path d="M2 46L28 18Q46 66 64 18L88 46M2 54h86" fill="none" ${st}/>`},
{l:2,n:'Panama Canal locks',f:'The locks lift ships about 26 m to cross the land, filled by gravity alone.',s:`<path d="M4 60h26V44h28V28h28v48H4z" fill="#59b3c4" ${st}/><path d="M30 38v38M58 22v54" ${st}/><path d="M34 36h22l-4 10H38z" fill="#d93a20" ${st}/><path d="M40 28h9v8h-9z" fill="#fff" ${st}/>`},
{l:3,n:'Hoover Dam, USA',f:'An arch-gravity dam. Cooling pipes in the concrete carried away the heat of hydration.',s:`<path d="M4 12l20 14v50H4zM86 12L66 26v50h20z" fill="#b5744c" ${st}/><path d="M22 24q23 12 46 0l-6 52H28z" fill="#ece5d6" ${st}/><path d="M32 30l3 44M45 31v44M58 30l-3 44" fill="none" stroke="#b8ae9a" stroke-width="2.5"/>`},
{l:3,n:'Golden Gate Bridge, USA',f:'Its paint colour is called International Orange. It opened in 1937.',s:`<path d="M2 58h86" stroke="#d9472b" stroke-width="5"/><path d="M22 10v66M66 10v66" stroke="#d9472b" stroke-width="7"/><path d="M2 48L22 14Q44 80 66 14L88 48M32 35v20M40 47v8M48 47v8M56 35v20" fill="none" stroke="#a8301a" stroke-width="2.5"/>`},
{l:4,n:'Channel Tunnel',f:'Two rail tunnels with a service tunnel between them, bored mostly through chalk marl.',s:`<path d="M4 18h82v56H4z" fill="#d9d3bf" ${st}/><circle cx="24" cy="48" r="15" fill="#33424b" ${st}/><circle cx="66" cy="48" r="15" fill="#33424b" ${st}/><circle cx="45" cy="42" r="6" fill="#33424b" ${st}/><path d="M16 42q8-9 16 0v12H16zM58 42q8-9 16 0v12H58z" fill="#f4b400"/>`},
{l:4,n:'Akashi Kaikyō Bridge, Japan',f:'Its main span is 1,991 m. The 1995 earthquake stretched the unfinished bridge by almost 1 m.',s:`<path d="M2 60h86" stroke="#6b8f9c" stroke-width="5"/><path d="M20 8v68M70 8v68" stroke="#7fa6b4" stroke-width="7"/><path d="M2 46L20 12Q45 84 70 12L88 46M30 34v24M38 46v12M45 48v10M52 46v12M60 34v24" fill="none" stroke="#3f5f6c" stroke-width="2.5"/>`},
{l:5,n:'Millau Viaduct, France',f:'Its deck was launched out horizontally from both ends, over seven piers.',s:`<path d="M0 74q45 14 90 0v16H0z" fill="#8fbf7a"/><path d="M22 78V16M68 78V16M45 82V8" stroke="#8b979d" stroke-width="4"/><path d="M2 46h86" stroke="#23323a" stroke-width="4"/><path d="M45 12L31 45M45 12l14 33M45 20l-8 25M45 20l8 25M22 20L10 45M22 20l12 25M68 20L56 45M68 20l12 25" stroke="#23323a" stroke-width="1.800"/>`},
{l:5,n:'Burj Khalifa, Dubai',f:'Its three wings brace a central core and step back in a spiral to confuse the wind.',s:`<path d="M45 4l3 22h5v16h7v16h7v20H23V62h6V46h6V32h6V26z" fill="#a9c6d3" ${st}/><path d="M45 26v50M35 46v30M54 42v34" stroke="#5c7f8f" stroke-width="2"/>`}];
const ic=(s,v=90)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${s}</svg>`;

// ---------- sound ----------
const Snd=(()=>{let a;const tone=(f,t,d,ty='triangle',v=.12)=>{if(S.mute)return;try{a=a||new(window.AudioContext||webkitAudioContext);if(a.state==='suspended')a.resume().catch(()=>{});const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)}catch{}};
 return{good(){[392,523,659].forEach((f,i)=>tone(f,i*.09,.28))},bad(){tone(170,0,.25,'square',.05);tone(125,.13,.3,'square',.05)},build(){for(let i=0;i<5;i++){tone(820+i*40,i*.2,.05,'square',.035);tone(150,i*.2,.08,'triangle',.1)}},fall(){for(let i=0;i<7;i++)tone(150-i*14,i*.11,.32,'sawtooth',.07);tone(60,.7,.7,'triangle',.16)},tap(){tone(420,0,.05,'triangle',.05)}}})();

// ---------- screens ----------
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
function hud(d){const h=$('#hud');if(typeof d==='number'){const e=h.querySelector('#dep');if(e)e.textContent=Math.round(d)+' m';paint(d);return}
 h.innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home,24)}</button>`+LV.chip(S.lv.main))+'<span class="sp"></span>'+(view==='run'?`<span class="pill ${S.cur.hit?.loss&&(S.cur.step==='ask'||S.cur.res?.mark==='b')?'lost':''}"><b class="num" id="dep">${busy&&S.cur.res?S.cur.depth-S.cur.res.m-S.cur.res.bonus:S.cur.depth} m</b><span class="pips" role="img" aria-label="${S.cur.hurt} of ${CRACKS} cracks">${[2,1,0].map(i=>`<i class="${i<S.cur.hurt?'x':''}"></i>`).join('')}</span></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on,24)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'')}
const paint=d=>document.documentElement.style.setProperty('--ui',Scene.ZONES[Scene.zone(d)].ui);
const num=x=>Number(x).toLocaleString('en');
const ansText=q=>q.ok||(q.show||BANK.fmt(q.a))+(q.unit?(q.unit==='%'?'':' ')+q.unit:'');
const unbreak=s=>s.replace(/(\d) (mm²?|m³?|km\/h|kNm?|kPa|MPa|GPa|kg|m\/s²?|kN\/m³?|s|km)(?![a-z])/g,'$1\u00a0$2');
const findCard=(i,gold,head)=>{const f=FINDS[i];return`<div class="card find${gold?' hbgold':''}">${ic(f.s)}<div><b>${head}: ${f.n}</b><p>${f.f}</p></div></div>`};
const V={
home(){const C=S.cur,fix=HB.toFix(),done=S.daily[day()],b=S.best;
 return`${HB.today('main','Answer civil engineering questions to build a bridge across the strait.')}
 ${LV.card(S.lv.main,HP.line())}
 ${C?`<button class="big" data-a="resume">Continue your bridge<small>Question ${C.i+1} of ${C.plan.length}, ${C.depth} m built</small></button>`:''}
 <button class="big ${C?'alt':''}" data-a="daily">Today’s bridge<small>${done!==undefined?`You built ${done} m. Play again with new questions`:'7 questions, new every day'}</small></button>
 ${HB.back()}
 <button class="big alt" data-a="free">Unlimited bridge<small>${b?`Your best is ${b} m`:'New questions every time'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Repair job<small>${fix.length} question${fix.length>1?'s':''} to get right this time</small></button>`:''}
 <div class="row"><button class="flat" data-a="topics">Topics and progress</button><button class="flat" data-a="finds">Landmarks ${S.finds.length}/${FINDS.length}</button></div>
 <button class="flat wide" data-a="duel">Challenge a friend or parent</button>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>Harder questions build further: easy 10 m, medium 20 m, hard 35 m.</p><p>If you miss, you get a hint and a second try for half the length.</p><p>Estimate rounds have one try: within 5% builds 35 m, within 15% builds 20 m, within 30% builds 10 m.</p><p>Typed answers count if they are within 1%, except staff levels, which need two decimals.</p><p>Every wrong answer takes away ${LOSS} m and opens a crack in the bridge. The third crack, or running out of hearts, brings down ${FALL} m more. A right answer on the first try mends one crack.</p><p>Three right in a row adds 5 m to every span until you miss.</p></details>
 <p id="saved">${STORE.note()}</p>
 <p class="fine">For learning and practice. Real design follows the codes in force where you work.</p>`},
run(){const C=S.cur,n=C.plan.length,dots=`<div class="dots" role="img" aria-label="Question ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?(C.log[i].mark[0]==='n'?'g':C.log[i].mark):i===C.i?'now':''}"></i>`).join('')}</div>`;
 const note=C.step!=='ask'||C.tries?'':[C.hurt===CRACKS-1&&'Two cracks are open. One more wrong answer will bring part of the bridge down.',C.combo>=2&&`${C.combo} in a row. The next right answer builds ${BONUS} m extra.`].filter(Boolean).join(' ');
 return HP.strip(C)+dots+(note?`<p class="fine">${note}</p>`:'')+(C.est!==null?estCard(C):qCard(C))},
end(){const e=S.end,z=Scene.ZONES[Scene.zone(e.depth)],bad=e.log.filter(x=>x.q),ok=e.log.filter(x=>x.mark==='g'||x.mark[0]==='n').length;
 return`${HP.over(e)}<h2>${e.depth?z.name:'Still on the shore'}</h2><p class="num depth">${e.depth} m</p><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${e.lost} m${e.falls?`, and part of the bridge collapsed${e.falls>1?` ${e.falls} times`:''}`:''}.`:''}${e.best?' That is your new best.':''}</p>
 ${e.find===undefined?'':findCard(e.find,false,'New landmark')}
 ${LV.card(S.lv.main,HP.line())}
 ${HB.end(e,e.depth,S.best)}
 <button class="big" data-a="again">${e.kind==='duel'?'New question set':e.kind==='topic'?'Practise this topic again':'Build another bridge'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Inspect these again</h2>${bad.map(({q})=>`<div class="card"><p class="q">${unbreak(q.q)}</p>${q.svg}<p><b>Answer: ${ansText(q)}</b></p><p>${unbreak(q.why)}</p></div>`).join('')}`:''}`},
topics(){return`<div class="top"><h2>Topics</h2><button class="flat" data-a="home">Back</button></div><p>Bars show how often you were right first time. Practise a topic for 5 questions.</p><div>${Object.entries(TOP).map(([k,v])=>{const[a,b]=S.stats[k]||[0,0];return`<div class="tp"><b>${v}</b><div class="m"><i style="width:${a?Math.round(b/a*100):0}%"></i></div><span>${a?`${b} of ${a} right first time`:'Not tried yet'}</span><button data-a="topic" data-v="${k}" aria-label="Practise ${v}">Practise</button></div>`}).join('')}</div>`},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>Landmarks</h2><button class="flat" data-a="home">Back</button></div><p>Every bridge you build earns a famous structure. Longer bridges unlock more of them. ${HB.goldLine()}</p><div class="finds">${FINDS.map((f,i)=>S.finds.includes(i)?`<div class="card${HB.gold(i)}">${ic(f.s)}<b>${f.n}</b><p>${f.f}</p></div>`:`<div class="card lock">${ic(f.s)}<b>${Scene.ZONES[f.l].name}</b><p>${f.l?`Build ${Scene.ZONES[f.l].at} m to earn it.`:'Build any bridge to earn it.'}</p></div>`).join('')}</div>`}};
const pad=()=>`<div class="keys">${['7','8','9','⌫','4','5','6','/','1','2','3','.','0','00'].map(k=>`<button data-a="key" data-v="${k}" ${k==='⌫'?'aria-label="Delete"':k==='/'?'aria-label="Divided by"':''}>${k}</button>`).join('')}<button class="go" data-a="send">Build</button></div>`;
function result(C,why,extra=''){const r=C.res,t=r.mark==='b'?`<p class="res no">${C.late?'Time’s up!':C.q?'Not this time':'Too far off'}</p><p class="dmg">${hitText(C)}</p>`:`<p class="res ok">${{g:'Right',h:'Right on the second try',n1:'In the right range',n2:'Good estimate',n3:'Excellent estimate'}[r.mark]}. +${r.m+r.bonus} m</p>`;
 return`${t}${LV.after(r.lv)}${HP.after(C)}${r.mend?`<p class="fine">You mended a crack. ${C.hurt?'One is still open.':'The bridge is sound again.'}</p>`:''}${r.bonus?`<p class="fine">Includes ${r.bonus} m for ${C.combo} in a row.</p>`:''}${extra}<p>${unbreak(why)}</p></div>${HB.after(C,findCard,busy)}<button class="${HB.next(C)}" id="next" data-a="next" ${busy?'disabled':''}>${!C.dead&&C.i+1<C.plan.length?'Next':'See your bridge'}</button>`}
function qCard(C){const q=C.q,done=C.step==='done';let h=`<div class="card">${LV.tag(C,TOP[q.topic],q.tier,HB.worth(C,M[q.tier])+' m')}<p class="q">${unbreak(q.q)}</p>${q.svg}`;
 if(q.opts)h+=`<div class="opts">${q.opts.map((o,i)=>`<button class="opt ${C.out.includes(o)?'no':done&&o===q.ok?'yes':''}" data-a="opt" data-v="${i}" ${done||C.out.includes(o)?'disabled':''}>${o}</button>`).join('')}</div>`;
 if(done)return h+result(C,q.why,q.opts?'':`<p><b>Answer: ${ansText(q)}</b></p>`);
 if(C.tries)h+=`<p class="dmg">${hitText(C)}</p><p class="hint">${q.opts?'':`Not ${esc(C.out[0])}. `}Hint: ${unbreak(q.hint)} One more try for half the length.</p>`;
 if(msg)h+=`<p class="hint">${msg}</p>`;
 if(!q.opts)h+=`<div class="ans"><output id="out">${esc(typed)}</output>${q.unit?`<span>${q.unit}</span>`:''}</div>${pad()}`;
 return h+'</div>'}
function estCard(C){const e=BANK.est[C.est],done=C.step==='done',at=v=>Math.max(0,Math.min(100,(v-e.lo)/(e.hi-e.lo)*100));let h=`<div class="card"><p class="tag"><span>Estimate</span><b class="t0">Up to 35 m</b></p><p class="q">${e.q}</p>${e.svg}<p class="val"><output id="val">${num(C.val)}</output> ${e.unit}</p>`;
 if(done)return h+`<div class="scale"><i class="ok" style="left:${at(e.a*.95)}%;width:${at(e.a*1.05)-at(e.a*.95)}%"></i><b style="left:${at(C.val)}%"></b></div><div class="ends"><span>${num(e.lo)}</span><span>${num(e.hi)}</span></div>`+result(C,e.why,C.late?'':`<p>You were ${C.off<.005?'spot on':`${C.off<.1?(C.off*100).toFixed(1):Math.round(C.off*100)}% off`}.</p>`);
 return h+`<input type="range" id="est" min="${e.lo}" max="${e.hi}" step="${e.step}" value="${C.val}" aria-label="Your estimate in ${e.unit}"><div class="ends"><span>${num(e.lo)}</span><div><button data-a="nudge" data-v="-1" aria-label="A little less">−</button><button data-a="nudge" data-v="1" aria-label="A little more">+</button></div><span>${num(e.hi)}</span></div><button class="big" data-a="guess">Lock in my estimate</button><p class="note">One try. The closer you are, the longer the span, up to 35 m.</p></div>`}

let shown='';
function render(){if(view==='run'&&!S.cur)view='home';if(view==='end'&&!S.end)view='home';app.className=view==='home'?'home':view==='run'?'ask':'';const id=view+(view==='run'?S.cur.i+S.cur.step:''),y=panel.scrollTop;panel.innerHTML=V[view]();hud();Scene.best(view==='home'?0:S.best);
 if(!busy)paint(view==='run'?S.cur.depth:view==='end'?S.end.depth:showDepth());
 if(id!==shown){shown=id;panel.scrollTop=0;if(!(view==='run'&&S.cur.step==='done'))panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='run'&&S.cur.step==='done'){$('#live').textContent=$('.res').textContent+' '+($('.dmg')?.textContent||'');$('#next').scrollIntoView({block:'nearest'})}else{$('#live').textContent=msg||(view==='run'&&$('.dmg')?.textContent)||'';if(S.cur?.tries&&view==='run')[...document.querySelectorAll('.hint')].pop()?.scrollIntoView({block:'nearest'})}}
const type=k=>{if(k==='⌫')typed=typed.slice(0,-1);else if((typed+k).length<=10)typed+=k;const o=$('#out');if(o)o.textContent=typed};
const showDepth=()=>Math.max(56,Math.min(S.best,265)),showcase=()=>{Scene.jump(showDepth());$('#title').classList.toggle('night',showDepth()>135)};
const goHome=()=>{view='home';showcase();render()};
const setVal=v=>{const C=S.cur,e=BANK.est[C.est];C.val=snap(e,Math.max(e.lo,Math.min(e.hi,v)));$('#val').textContent=num(C.val)};
const A={home:goHome,mute(){S.mute=!S.mute;save();hud()},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(S.lv.main).l)),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,S.end.code,{first:S.end.depth})},
 topic:v=>start('topic',v),topics(){view='topics';render()},finds(){view='finds';render()},resume(){view='run';Scene.jump(S.cur.depth,S.cur);save();render()},
 opt(v){answer(S.cur.q.opts[v])},key:type,send(){answer(typed)},guess,nudge(v){setVal(S.cur.val+v*BANK.est[S.cur.est].step);$('#est').value=S.cur.val},next,
 again(){const e=S.end;if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due().length?start('back'):goHome();if(e.kind==='topic')start('topic',e.topic);else if(e.kind==='fix'&&HB.toFix().length)start('fix');else start('free')},
 async copy(_,b){const e=S.end,t=`GOK Civil Engineers (${e.kind==='daily'?`daily bridge, ${day()}`:e.kind==='topic'?TOP[e.topic]:{fix:'repair job',back:'comeback questions',duel:'question set'}[e.kind]||'unlimited bridge'}): ${e.depth} m, ${Scene.ZONES[Scene.zone(e.depth)].name}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||(busy&&b.dataset.a!=='mute'))return;if(!['opt','send','guess'].includes(b.dataset.a))Snd.tap();A[b.dataset.a](b.dataset.a==='nudge'?+b.dataset.v:b.dataset.v,b)});
document.addEventListener('input',e=>{if(e.target.id==='est')setVal(+e.target.value)});
document.addEventListener('change',e=>{if(e.target.id==='est')save()});
document.addEventListener('keydown',e=>{if(!$('#out')||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[0-9./]$/.test(e.key)){e.preventDefault();type(e.key)}else if(e.key==='Backspace'){e.preventDefault();type('⌫')}else if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();answer(typed)}});

const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';typed=d.typed||'';msg=d.msg||''}Scene.init($('#cv'));if(view==='run'&&S.cur)Scene.jump(S.cur.depth,S.cur);else if(view==='end'&&S.end)Scene.jump(S.end.depth,S.end);else showcase();render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,typed,msg}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
