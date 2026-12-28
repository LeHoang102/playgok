{
const BANK=GOK_EE,$=s=>document.querySelector(s),app=$('#app'),panel=$('#panel');
const M=[0,10,20,35,25],LOSS=5,BONUS=5,KEY='gok-ee-v1';
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);
const SUB={core:'Circuits',power:'Power',mix:'Mix'};

// ---------- random numbers: seeded for the daily dig ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({R,int:(a,b)=>a+Math.floor(R()*(b-a+1)),pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress ----------
const fresh=()=>({v:1,n:0,lv:{main:0},sub:'mix',stats:{},best:{},last:'',streak:0,daily:{},finds:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'gok-ee'),HB=GokHabit({id:'gok-electrical',get:()=>S,same:(a,b)=>a.id===b.id&&a.q===b.q,things:'parts',score:n=>n+' MW'});
const HP=GokHealth({get:()=>S,asking:()=>view==='dig'&&!busy,save:()=>save(),late(){msg='';HP.hurt(S.cur);finish(0,'b')}});
let S=fresh(),view='home',typed='',msg='',busy=false;
// A game saved when players still chose the difficulty has no mix yet.
const old=()=>{const C=S.cur;if(C&&!C.mix){C.mix=LV.mix(S.lv.main,kit(Math.random));if(C.step==='pick')slot()}};
const load=o=>{if(o&&o.v===1){S={...fresh(),...o,lv:o.lv||LV.from(o.stats)};old()}};
const save=()=>STORE.write(S);
// Use the copy from the account if it has more answered questions than this browser.
const link=()=>STORE.connect(d=>{if(d&&d.v===1&&d.n>S.n){const{cur,end}=S;load({...d,cur,end});if(view==='home')render()}return S});
STORE.onchange(()=>{const e=$('#saved');if(e)e.textContent=STORE.note()});

// ---------- building questions ----------
// A maker with no arguments is a fixed question, so it is asked only once in a run.
// Shared sets pick with make(), so a code always gives the same questions. All other runs use HB.deal, which knows what was seen.
function make(topic,tier,k,used){const id=i=>'q'+i,L=BANK.list;let c=L.map((q,i)=>i).filter(i=>L[i][0]===topic&&L[i][1]===tier);const un=c.filter(i=>!used.includes(id(i)));c=un.length?un:c.filter(i=>L[i][2].length);if(!c.length)return null;return build(k.pick(c),k)}
function build(i,k){const[topic,tier,f]=BANK.list[i],{svg,opts,...q}=f(k);return{id:'q'+i,topic,tier,pic:svg,...q,...(opts?{opts:k.mix(opts),ok:opts[0]}:{})}}
function fault(k,used,free){const F=BANK.faults,all=F.map((_,i)=>i),un=all.filter(i=>!used.includes('f'+i)),l=un.length?un:all,i=free?+HB.rare(l.map(i=>'f'+i),k)[0].slice(1):k.pick(l),{svg,ids,...q}=F[i](k);return{id:'f'+i,topic:'fault',tier:4,pic:svg,opts:ids,...q}}

// isQuiz: a topic question, not a special round. nth: how many of them came before this one. stock: how many the bank has of each difficulty.
// Generated questions can repeat with new numbers, so they count nine times.
const isQuiz=p=>typeof p==='string'&&p!=='fault',nth=C=>C.plan.slice(0,C.i).filter(isQuiz).length,stock=t=>[1,2,3].map(n=>BANK.list.filter(q=>q[0]===t&&q[1]===n).length*9);
function start(kind,topic,code,guest){const D=kind==='duel'&&HB.read(code);if(D)S.sub=Object.keys(SUB)[D.v]||'mix';const sub=S.sub,seed=kind==='daily'?HB.daily(`${day()}|${sub}`):D?D.code:String(Math.random()),k=kit(seeded(seed));let plan;
 if(kind==='topic')plan=Array(5).fill(topic);
 else if(kind==='fix'||kind==='back')plan=(kind==='back'?HB.due():HB.toFix()).slice(0,7).map(q=>({q}));
 else{const a=k.mix(BANK.sets.core),b=k.mix(BANK.sets.power),p=sub==='mix'?[a[0],b[0],a[1],b[1],a[2]]:sub==='core'?a:b;plan=[p[0],p[1],'fault',p[2],p[3],'fault',p[4]]}
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),sub:kind==='fix'||kind==='back'?'fix':sub,topic,seed,plan,mix:LV.mix(D?D.passes:S.lv.main,k,topic&&stock(topic)),i:0,depth:0,combo:0,log:[],used:[]};if(kind==='daily')S.cur.day=day();slot();view='dig';Scene.jump(0);Scene.mood('idle');save();render()}
function slot(){const C=S.cur,p=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i));typed='';msg='';C.tries=0;C.nudge=0;C.out=[];C.res=null;HP.ask(C);C.boss=C.solo=false;C.loss=0;C.q=null;
 if(p.q){C.q=p.q;C.step='ask'}
 else if(p==='fault'){C.q=fault(k,C.used,!HB.fixed(C));C.step='ask'}
 else{C.q=HB.fixed(C)?LV.deal(C,nth(C),x=>make(p,x,k,C.used)):HB.deal(C,k,{tiers:LV.tiers(C,nth(C)),topics:C.topic?[p]:[p,...(C.sub==='mix'?Object.keys(BANK.topics):BANK.sets[C.sub]).filter(t=>t!==p)],list:(t,x)=>BANK.list.map((_,i)=>i).filter(i=>BANK.list[i][0]===t&&BANK.list[i][1]===x).map(i=>'q'+i),made:id=>BANK.list[id.slice(1)][2].length>0,build:id=>build(+id.slice(1),k)});C.step='ask'}
 HB.sawQ(C,C.q,C.q.id[0]==='q'&&BANK.list[C.q.id.slice(1)][2].length>0)}
const topicName=t=>t==='fault'?'Find the fault':BANK.topics[t];

// ---------- answering ----------
// A wrong answer takes away LOSS, but never more than the player has.
const slip=C=>{if(LV.lose(C,'depth',LOSS))Scene.jump(C.depth)},minus=C=>{const n=C.loss;return n?`<p class="loss">−${n} MW</p>`:''};
const parse=s=>{s=s.replace(/[\s,]/g,'');return/^(\d+\.?\d*|\.\d+)$/.test(s)?+s:null};
const close=(x,q)=>q.exact?x===q.a:Math.abs(x-q.a)<=Math.max(Math.abs(q.a)*.02,1e-9);
function answer(v){if(busy)return;const C=S.cur;if(!C||C.step!=='ask')return;const q=C.q;let right;if(C.out.includes(v))return;
 if(q.opts)right=v===q.ok;
 else{const x=parse(v);if(x===null){msg=v?'I can’t read that number. Try again.':'Type your answer first.';return render()}right=close(x,q);
  if(!right&&!C.nudge&&x>0&&q.a>0&&!q.exact){const e=Math.log10(x/q.a);if(Math.abs(e)>.9&&[3,6].some(n=>Math.abs(Math.abs(e)-n)<.009)){C.nudge=1;msg=`Right digits, wrong unit. The answer is in ${q.unit}.`;typed='';return render()}}}
 msg='';C.tries++;if(right)return finish(C.tries===1?M[q.tier]:Math.round(M[q.tier]/2),C.tries===1?'g':'h');
 C.out.push(v);typed='';if(!HP.hurt(C)&&C.tries<LV.tries(C)){slip(C);Snd.bad();Scene.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Scene.mood('idle')},1100);save();return render()}
 finish(0,'b')}
async function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,q=C.q,first=mark==='g';C.combo=first?C.combo+1:0;const bonus=C.combo>=3?BONUS:0;m=HB.worth(C,m);C.res={m,bonus,mark,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv))};C.step='done';C.log.push({mark,t:q.topic,q:mark==='b'?q:null});if(mark==='b')slip(C);C.depth+=m+bonus;T.n++;
 if(q){const k=q.topic,s=T.stats[k]=T.stats[k]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(q.id);
  const same=x=>x.id===q.id&&x.q===q.q;if(mark==='g')T.miss=T.miss.filter(x=>!same(x));else if(!T.miss.some(same))T.miss=T.miss.concat(q).slice(-20)}
 HB.note(C,q,mark,{reach:reach(C.depth),best:S.best[C.sub]||0,was:C.depth-m-bonus,now:C.depth});
 save();if(m){busy=true;Snd.dig();render();await Scene.go(C.depth,hud);busy=false;if(S.cur!==C)return;Snd.good();if(C.res.lv?.up||C.res.find||C.res.goal)setTimeout(Snd.good,300)}else{Snd.bad();Scene.mood('dizzy')}render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>d>0?FINDS.map((_,i)=>i).filter(i=>FINDS[i].l<=Scene.zone(d)):[];
function next(){const C=S.cur;if(busy||!C)return;if(!C.dead&&C.i+1<C.plan.length){C.i++;slot();Scene.mood('idle');save();return render()}
 // dig over
 const e={dead:C.dead,depth:C.depth,lost:C.lost,log:C.log,kind:C.kind,sub:C.sub,topic:C.topic};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.depth>(S.best[C.sub]||0)&&C.depth>0;if(e.best)S.best[C.sub]=C.depth}
 if(C.kind==='daily'){const k=C.day+'|'+C.sub;if(!(k in S.daily)){S.daily[k]=C.depth;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.depth).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.depth);S.cur=null;S.end=e;view='end';Scene.mood(e.dead?'idle':'happy');save();render()}

// ---------- finds ----------
const FINDS=[
{l:0,n:'Cartridge fuse',f:'Its thin wire melts first, so the cable behind it does not.',s:'<path d="M20 32h50v26H20z" fill="#e4f0ee" stroke="#0c2b33" stroke-width="3"/><path d="M10 28h16v34H10zM64 28h16v34H64z" fill="#e0a13c" stroke="#0c2b33" stroke-width="3"/><path d="M26 45q10-8 19 0t19 0" fill="none" stroke="#c8432f" stroke-width="3"/>'},
{l:0,n:'Filament lamp',f:'About 95% of its energy leaves as heat. Only a little becomes light.',s:'<path d="M45 8a26 26 0 0 0-14 48v8h28v-8A26 26 0 0 0 45 8z" fill="#ffe9a8" stroke="#0c2b33" stroke-width="3"/><path d="M34 62h22v14H34zM40 76h10v6H40z" fill="#9db4b6" stroke="#0c2b33" stroke-width="3"/><path d="M38 60l-4-24 6 6 5-7 5 7 6-6-4 24" fill="none" stroke="#c8432f" stroke-width="3"/>'},
{l:1,n:'220 Ω resistor',f:'Red, red, brown: 2, 2 and one zero. The gold band means 5% tolerance.',s:'<path d="M4 45h82" stroke="#0c2b33" stroke-width="4"/><rect x="18" y="30" width="54" height="30" rx="13" fill="#e9cfa2" stroke="#0c2b33" stroke-width="3"/><path d="M29 31v28M38 31v28" stroke="#d5301c" stroke-width="5"/><path d="M47 31v28" stroke="#7a4527" stroke-width="5"/><path d="M61 31v28" stroke="#c99a2e" stroke-width="5"/>'},
{l:1,n:'Relay',f:'A small current in the coil switches a much larger one.',s:'<path d="M12 72h66M22 72V40h26v32" fill="#ffc9b5" stroke="#0c2b33" stroke-width="3"/><path d="M22 47h26M22 54h26M22 61h26" stroke="#c8432f" stroke-width="3"/><path d="M14 30h48M62 30v-8M70 72V26h-12" fill="none" stroke="#0c2b33" stroke-width="4"/><circle cx="58" cy="30" r="5" fill="#e0a13c"/>'},
{l:2,n:'Blue LED',f:'Its inventors won the 2014 Nobel Prize in Physics. It made white LED lamps possible.',s:'<path d="M28 52V32a17 17 0 0 1 34 0v20z" fill="#5aa9ee" stroke="#0c2b33" stroke-width="3"/><path d="M22 52h46v9H22z" fill="#3b82c9" stroke="#0c2b33" stroke-width="3"/><path d="M36 61v22M54 61v16" stroke="#0c2b33" stroke-width="4"/><path d="M36 26q3-7 9-7" stroke="#fff" stroke-width="4" fill="none"/>'},
{l:2,n:'Vacuum tube',f:'The ENIAC computer of 1945 used about 18 000 of these.',s:'<path d="M27 66V28q0-20 18-20t18 20v38z" fill="#d6ecea" stroke="#0c2b33" stroke-width="3"/><path d="M36 60V32h18v28M36 40h18M36 48h18" fill="none" stroke="#0c2b33" stroke-width="3"/><path d="M45 58V36" stroke="#e2603f" stroke-width="4"/><path d="M23 66h44v9H23z" fill="#0c2b33"/><path d="M31 75v8M45 75v8M59 75v8" stroke="#0c2b33" stroke-width="3"/>'},
{l:3,n:'Glass insulator',f:'If a disc fails, its toughened glass shatters. Line crews can spot the gap from the ground.',s:'<path d="M45 6v78" stroke="#0c2b33" stroke-width="5"/><path d="M18 28q27-20 54 0l-6 7H24zM18 48q27-20 54 0l-6 7H24zM18 68q27-20 54 0l-6 7H24z" fill="#7fd0c4" stroke="#0c2b33" stroke-width="3" stroke-linejoin="round"/>'},
{l:3,n:'Leyden jar',f:'The first capacitor, from the 1740s. It was a glass jar with metal inside and out.',s:'<path d="M26 34h38v44H26z" fill="#d6ecea" stroke="#0c2b33" stroke-width="3"/><path d="M26 48h38v30H26z" fill="#e0a13c" stroke="#0c2b33" stroke-width="3"/><path d="M32 26h26v9H32z" fill="#9b6239" stroke="#0c2b33" stroke-width="3"/><path d="M45 14v46" stroke="#0c2b33" stroke-width="3"/><circle cx="45" cy="12" r="6" fill="#e0a13c" stroke="#0c2b33" stroke-width="3"/>'},
{l:4,n:'First transistor',f:'Bell Labs, December 1947. It was made of germanium, not silicon.',s:'<path d="M20 60h50v14H20z" fill="#9db4b6" stroke="#0c2b33" stroke-width="3"/><path d="M26 24h38L45 60z" fill="#ffc9b5" stroke="#0c2b33" stroke-width="3" stroke-linejoin="round"/><path d="M26 24l17 34M64 24L47 58" stroke="#e0a13c" stroke-width="4"/><path d="M45 24V8M26 24H10M64 24h16" stroke="#0c2b33" stroke-width="3"/>'},
{l:4,n:'555 timer',f:'Designed by Hans Camenzind and on sale since 1972. It is still made today.',s:'<path d="M24 18h-10M24 34h-10M24 50h-10M24 66h-10M66 18h10M66 34h10M66 50h10M66 66h10" stroke="#8aa0a3" stroke-width="6"/><rect x="22" y="8" width="46" height="70" rx="4" fill="#0c2b33"/><path d="M38 8a7 7 0 0 0 14 0" fill="#4f6b70"/><text x="45" y="52" text-anchor="middle" style="fill:#fff;stroke:none;font:700 20px Saira,sans-serif">555</text>'},
{l:5,n:'IGBT module',f:'It switches hundreds of amps thousands of times a second in trains and wind turbines.',s:'<rect x="10" y="26" width="70" height="46" rx="5" fill="#0c2b33"/><path d="M20 34h14v18H20zM40 34h14v18H40zM60 34h12v18H60z" fill="#e0a13c"/><circle cx="27" cy="43" r="3" fill="#0c2b33"/><circle cx="47" cy="43" r="3" fill="#0c2b33"/><circle cx="66" cy="43" r="3" fill="#0c2b33"/><path d="M22 26V14M32 26V14M42 26V14" stroke="#e0a13c" stroke-width="4"/>'},
{l:5,n:'Superconducting cable',f:'Kept cold by liquid nitrogen, it carries DC with practically no resistance.',s:'<circle cx="45" cy="45" r="34" fill="#9db4b6" stroke="#0c2b33" stroke-width="3"/><circle cx="45" cy="45" r="26" fill="#bfe9f2" stroke="#0c2b33" stroke-width="3"/><circle cx="45" cy="45" r="16" fill="#e0a13c" stroke="#0c2b33" stroke-width="3"/><path d="M45 29v32M31 37l28 16M59 37L31 53" stroke="#0c2b33" stroke-width="2"/>'}];
const ic=(s,v=90)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${s}</svg>`;

// ---------- sound ----------
const Snd=(()=>{let a;const tone=(f,t,d,ty='triangle',v=.13)=>{if(S.mute)return;try{a=a||new(window.AudioContext||webkitAudioContext);if(a.state==='suspended')a.resume().catch(()=>{});const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)}catch{}};
 return{good(){[523,659,784].forEach((f,i)=>tone(f,i*.09,.25))},bad(){tone(180,0,.25,'square',.06);tone(130,.12,.3,'square',.06)},dig(){for(let i=0;i<10;i++)tone(200+i*45,i*.06,.08,'sawtooth',.035)},tap(){tone(420,0,.06,'triangle',.06)}}})();

// ---------- drawing the screens ----------
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
function hud(d){const h=$('#hud');if(typeof d==='number'){const e=h.querySelector('#dep');if(e)e.textContent=Math.round(d)+' MW';return}
 const C=S.cur;
 h.innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home,24)}</button>`+LV.chip(S.lv.main))+'<span class="sp"></span>'+(view==='dig'?`<span class="pill"><b class="num" id="dep">${C.depth} MW</b></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on,24)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'')}
const ansText=q=>q.ok||BANK.f3(q.a)+(q.unit?(/[%°]/.test(q.unit)?'':' ')+q.unit:'');

const findCard=(i,gold,head)=>{const f=FINDS[i];return`<div class="card find${gold?' hbgold':''}">${ic(f.s)}<div><b>${head}: ${f.n}</b><p>${f.f}</p></div></div>`};
const V={
home(){const C=S.cur,fix=HB.toFix(),b=S.best[S.sub],done=S.daily[day()+'|'+S.sub];
 return`${HB.today('main','The city has lost power. Answer electrical engineering questions to send Zap down the line and switch it back on.')}
 <div class="subs" role="group" aria-label="Question set">${Object.entries(SUB).map(([k,v])=>`<button data-a="sub" data-v="${k}" aria-pressed="${S.sub===k}">${v}</button>`).join('')}</div>
 ${LV.card(S.lv.main,HP.line())}
 ${C?`<button class="big" data-a="resume">Continue your shift<small>Question ${C.i+1} of ${C.plan.length}, ${C.depth} MW restored</small></button>`:''}
 <button class="big ${C?'alt':''}" data-a="daily">Today’s shift<small>${done!==undefined?`You restored ${done} MW. Play again with new questions`:'7 questions, new every day'}</small></button>
 ${HB.back()}
 <button class="big alt" data-a="free">Unlimited shift<small>${b?`Your best is ${b} MW`:'New questions and numbers every time'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Repair shift<small>${fix.length} question${fix.length>1?'s':''} to get right this time</small></button>`:''}
 <div class="row"><button class="flat" data-a="topics">Topics and progress</button><button class="flat" data-a="finds">Parts shelf ${S.finds.length}/${FINDS.length}</button></div>
 <button class="flat wide" data-a="duel">Challenge a friend or parent</button>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>Harder questions restore more power: easy 10 MW, medium 20 MW, hard 35 MW. Every wrong answer takes away 5 MW.</p><p>In “Find the fault”, read the measurements and tap the failed part for 25 MW.</p><p>If you miss, you get a hint and a second try for half the power. Three right in a row adds 5 MW each time until you miss.</p><p>Typed answers within 2% count as right, so three figures are enough. Have a calculator ready.</p></details>
 <p id="saved">${STORE.note()}</p>
 <p class="soon">Supply values follow Singapore and IEC practice: 230/400 V, 50 Hz. This is for practice only, so check the current code before real work.</p>`},
dig(){const C=S.cur,n=C.plan.length;const dots=`<div class="dots" role="img" aria-label="Question ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?(C.log[i].mark):i===C.i?'now':''}"></i>`).join('')}</div>`;
 const streak=C.step==='ask'&&!C.tries&&C.combo>=2?`<p class="fine">${C.combo} in a row! The next right answer adds ${BONUS} MW extra.</p>`:'';
 return HP.strip(C)+dots+streak+qCard(C)},
end(){const e=S.end,L=Scene.ZONES[Scene.zone(e.depth)],bad=e.log.filter(x=>x.q),ok=e.log.filter(x=>x.mark==='g').length;
 return`${HP.over(e)}<h2>${e.depth?`Power is back to the ${L.name.toLowerCase()}`:'Still in the dark'}</h2><p class="num depth">${e.depth} MW</p><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${e.lost} MW.`:''}${e.best?' That is your new best!':e.depth>=200?' The whole city is lit!':''}</p>
 ${e.find===undefined?'':findCard(e.find,false,'You found')}
 ${LV.card(S.lv.main,HP.line())}
 ${HB.end(e,e.depth,S.best[e.sub]||0)}
 <button class="big" data-a="again">${e.kind==='duel'?'New question set':e.kind==='topic'?'Practise this topic again':'Start another shift'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Look at these again</h2>${bad.map(({q})=>`<div class="card"><p class="q">${q.q}</p>${q.pic}<p><b>Answer: ${ansText(q)}</b></p><p>${nb(q.why)}</p></div>`).join('')}`:''}`},
topics(){return`<div class="top"><h2>Topics</h2><button class="flat" data-a="home">Back</button></div><p>Bars show how often the answer was right first time. Practise a topic for 5 questions.</p>`+['core','power'].map(s=>`<h2>${SUB[s]}</h2><div>${BANK.sets[s].map(k=>{const[a,b]=S.stats[k]||[0,0],p=a?Math.round(b/a*100):0;return`<div class="tp"><b>${topicName(k)}</b><div class="m"><i style="width:${p}%"></i></div><span>${a?`${b} of ${a} right first time`:'Not tried yet'}</span><button data-a="topic" data-v="${k}" aria-label="Practise ${topicName(k)}">Go</button></div>`}).join('')}</div>`).join('')},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>Parts shelf</h2><button class="flat" data-a="home">Back</button></div><p>Each shift brings back one part. The rarer ones are further down the line. ${HB.goldLine()}</p><div class="finds">${FINDS.map((f,i)=>S.finds.includes(i)?`<div class="card${HB.gold(i)}">${ic(f.s)}<b>${f.n}</b><p>${f.f}</p></div>`:`<div class="card lock">${ic(f.s)}<b>${Scene.ZONES[f.l].name}</b><p>Restore ${Scene.ZONES[f.l].at||1} MW to find it.</p></div>`).join('')}</div>`}};
const pad=()=>`<div class="keys">${['7','8','9','⌫','4','5','6','.','1','2','3','0'].map(k=>`<button data-a="key" data-v="${k}" ${k==='⌫'?'aria-label="Delete"':''}>${k}</button>`).join('')}<button class="go" data-a="send">Send power</button></div>`;
function result(C,why,extra=''){const r=C.res,t=r.mark==='b'?`<p class="res no">${C.late?'Time’s up!':'Still dark here'}</p>${minus(C)}`:`<p class="res ok">${r.mark==='h'?'Right on the second try':'Right!'} +${r.m+r.bonus} MW</p>`;
 return`${t}${LV.after(r.lv)}${HP.after(C)}${r.bonus?`<p class="fine">Includes ${r.bonus} MW for ${C.combo} in a row.</p>`:''}${extra}<p>${why}</p></div>${HB.after(C,findCard,busy)}<button class="${HB.next(C)}" id="next" data-a="next" ${busy?'disabled':''}>${!C.dead&&C.i+1<C.plan.length?'Next':'See how far you got'}</button>`}
const nb=s=>s.replace(/(\d) (V|A|mA|W|kW|kVA|MVA|kV|Hz|kHz|MHz|Ω|mΩ|kΩ|MΩ|mH|kA|Ah|ms|mV|pu)(?![A-Za-z])/g,'$1\u00a0$2');
function qCard(C){const q=C.q,done=C.step==='done',st=o=>C.out.includes(o)?'no':done&&o===q.ok?'yes':'',two=q.opts&&q.opts.every(o=>o.replace(/<[^>]+>/g,'').length<21);
 const pic=q.pic.replace(/data-v="([^"]+)" class="spot"/g,(m,o)=>`data-v="${o}" class="spot ${st(o)}"`);let h=`<div class="card">${q.topic==='fault'?'<p class="res">Find the fault</p>':LV.tag(C,topicName(q.topic),q.tier,HB.worth(C,M[q.tier])+' MW')}<p class="q">${nb(q.q)}</p>${pic}`;
 if(q.opts)h+=`<div class="opts ${two?'two':''}">${q.opts.map((o,i)=>`<button class="opt ${st(o)}" data-a="opt" data-v="${i}" ${done||C.out.includes(o)?'disabled':''}>${o}</button>`).join('')}</div>`;
 if(done)return h+result(C,nb(q.why),q.opts?'':`<p><b>Answer: ${ansText(q)}</b></p>`);
 if(C.tries)h+=`${minus(C)}<p class="hint">${q.opts?'':`Not ${esc(C.out[0])}. `}Hint: ${nb(q.hint)} One more try for half the power.</p>`;
 if(msg)h+=`<p class="hint">${msg}</p>`;
 if(!q.opts)h+=`<div class="ans"><output id="out">${esc(typed)}</output>${q.unit?`<span>${q.unit}</span>`:''}</div>${pad()}`;
 return h+'</div>'}

let shown='';
function render(){if(view==='dig'&&!S.cur)view='home';if(view==='end'&&!S.end)view='home';app.className=view==='home'?'home':view==='dig'?'ask':'';const id=view+(S.cur&&view==='dig'?S.cur.i+S.cur.step:'');const y=panel.scrollTop;panel.innerHTML=V[view]();hud();Scene.best(view==='dig'&&['daily','free'].includes(S.cur.kind)?S.best[S.cur.sub]||0:0);
 if(id!==shown){shown=id;panel.scrollTop=0;if(view==='dig'&&S.cur.step==='done'&&!busy)$('.res')?.scrollIntoView({block:'nearest'});else panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='dig'&&S.cur.step==='done'){const r=panel.querySelector('.res');$('#live').textContent=r.textContent;panel.querySelector('#next').scrollIntoView({block:'nearest'})}else $('#live').textContent=msg.replace(/<[^>]+>/g,'')||''}
const type=k=>{if(k==='⌫')typed=typed.slice(0,-1);else if((typed+k).length<=10)typed+=k;const o=$('#out');if(o)o.textContent=typed};
const goHome=()=>{view='home';Scene.home();render()};
const A={home:goHome,mute(){S.mute=!S.mute;save();hud()},sub(v){S.sub=v;save();render();panel.querySelector(`[data-v=${v}]`).focus()},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(S.lv.main).l,Object.keys(SUB).indexOf(S.sub))),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,S.end.code,{first:S.end.depth})},
 topic:v=>start('topic',v),topics(){view='topics';render()},finds(){view='finds';render()},resume(){view='dig';Scene.jump(S.cur.depth);render()},
 opt(v){answer(S.cur.q.opts[v])},spot(v){if(S.cur?.step==='ask')answer(v)},key:type,send(){answer(typed)},next,
 again(){const e=S.end;if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due().length?start('back'):goHome();if(e.kind==='topic')start('topic',e.topic);else if(e.kind==='fix')HB.toFix().length?start('fix'):goHome();else{S.sub=e.sub;start('free')}},
 async copy(_,b){const e=S.end,t=`Grid Rescue, ${e.kind==='daily'?'daily shift':'shift'} (${e.kind==='topic'?topicName(e.topic):SUB[e.sub]||(e.kind==='back'?'Comeback':'Repair')}): ${e.depth} MW, ${Scene.ZONES[Scene.zone(e.depth)].name}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||(busy&&b.dataset.a!=='mute'&&b.dataset.a!=='home'))return;if(busy&&b.dataset.a==='home')return;if(!/^(opt|spot|send)$/.test(b.dataset.a))Snd.tap();A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('keydown',e=>{if(!$('#out')||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[0-9.]$/.test(e.key)){e.preventDefault();type(e.key)}else if(e.key==='Backspace'){e.preventDefault();type('⌫')}else if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();answer(typed)}});

const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';typed=d.typed||'';msg=d.msg||''}Scene.init($('#cv'));if(view==='dig'&&S.cur)Scene.jump(S.cur.depth);else if(view==='end'&&S.end)Scene.jump(S.end.depth);else Scene.home();render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,typed,msg}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
