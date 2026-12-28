// Reasons to come back, the same in every Games of Knowledge game: a gentle streak, a daily goal, surprise finds,
// comeback questions and question sets to share. No storage in this file: everything is kept in the game's own S.
// S.hb    for each player group: {s: days played, last: last day counted, d: day of the count, c: questions that day}
// S.back  missed questions waiting to return: [{q, due}]
// S.gold  finds that were found again and turned golden
// S.seen  what the player was shown, oldest first
// S.today the last "today's game" that was started
// S.sets  shared question sets already played: [{c: code, n: first score}]
globalThis.GokHabit=({id,get,same=(a,b)=>a===b,who=()=>'main',owner=()=>'main',child=false,score,things='finds',luck=1/3,key=q=>q.q+'|'+(q.ok??q.a)})=>{
 const GOAL=10,WAIT=3,ABC='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
 const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
 const days=n=>`${n}-day streak`,qs=n=>`${n} question${n===1?'':'s'}`;
 // Progress saved before this file existed: keep the streak, and let old misses return like new ones.
 const st=()=>{const S=get();S.hb=S.hb||{[owner(S)]:{s:S.streak||0,last:S.last||'',d:'',c:0}};S.back=S.back||S.miss.map(q=>({q,due:day(WAIT)}));S.gold=S.gold||[];S.sets=S.sets||[];return S};
 const me=w=>{const h=st().hb;return h[w]=h[w]||{s:0,last:'',d:'',c:0}};
 const count=w=>{const h=me(w);return h.d===day()?h.c:0},done=(w='main')=>count(w)>=GOAL;
 // A day counts once, for today's game or for the daily goal. Missed days change nothing.
 const mark=(w='main')=>{const h=me(w);if(h.last!==day()){h.s++;h.last=day()}};
 const due=(w='main')=>st().back.filter(b=>who(b.q)===w&&b.due<=day()).map(b=>b.q);
 const rest=(w='main')=>child&&done(w);
 const streak=w=>{const h=me(w);return!h.s?'':h.last===day()?`${days(h.s)}.`:h.last===day(-1)?`${days(h.s)}. Play today to add another day.`:`Your ${days(h.s)} was paused, not lost. Play today to carry on.`};
 const back=w=>{const n=due(w).length;return n?`<button class="big alt" data-a="back">Comeback questions<small>${n===1?'1 question you missed is':n+' questions you missed are'} back, for double points</small></button>`:''};
 // A code holds the level (1 to 10), a variant (subject, group), three random letters and a check letter that also depends on the game.
 const check=s=>{let h=0;for(const c of id+s)h=(h*31+c.charCodeAt(0))%9973;return ABC[h%32]};

 // ---------- questions already seen ----------
 // S.seen lists what the player was shown, oldest first: the id of a question or special round, and id~xyz for one version
 // of a question that is made with new numbers or pictures. A question counts as soon as it is on the screen.
 const VERSIONS=300,NEAR=20; // versions remembered; how many places back a question maker may not come from
 const age=i=>get().seen.lastIndexOf(i),oldest=l=>{const a=Math.min(...l.map(age));return l.filter(i=>age(i)===a)};
 const mark3=s=>{let h=7;for(let i=0;i<s.length;i++)h=Math.imul(h,31)+s.charCodeAt(i)|0;return((h>>>0)%46656).toString(36)};
 const version=q=>q.id+'~'+mark3(key(q));
 return{
  GOAL,done,rest,mark,due,back,
  // The same questions for both players of a shared set.
  fixed:C=>C.kind==='duel',
  // Today's game is the same all day the first time. Playing it again makes a new one.
  daily(s){const S=get();if(S.today===s)return String(Math.random());S.today=s;return s},
  // Remember what is on the screen now.
  saw(C,...ids){C.ids=(C.ids||[]).concat(ids);if(C.guest)return;const S=get();let over=0;S.seen=S.seen.filter(x=>!ids.includes(x)).concat(ids);
   over=S.seen.filter(x=>typeof x==='string'&&x.includes('~')).length-VERSIONS;if(over>0)S.seen=S.seen.filter(x=>!(typeof x==='string'&&x.includes('~')&&over-->0))},
  sawQ(C,q,made){this.saw(C,q.id,...(made?[version(q)]:[]))},
  age,oldest,
  // Special rounds: n of the ids seen longest ago, in random order.
  rare(ids,k,n=1){return k.mix(ids).sort((a,b)=>age(a)-age(b)).slice(0,n)},
  // Choose a question. tiers: difficulties, best first. topics: the topic, then others that may stand in for it.
  // list(topic, tier) gives ids, made(id) is true for questions made with new numbers, build(id) makes the question.
  // A new question comes first, then a new version of a made one, at most one difficulty harder than wanted, and only then the question seen longest ago.
  deal(C,k,{tiers,topics:[own,...rest],list,made=()=>false,build}){
   const near=tiers.filter(t=>t-tiers[0]<2),all=[own,...k.mix(rest)],ran=C.ids||[],recent=get().seen.slice(-NEAR);
   const ids=(ts,xs)=>xs.map(x=>ts.map(t=>list(t,x).filter(i=>!ran.includes(i)))),first=ls=>ls.flat().find(l=>l.length);
   const unseen=ls=>{const l=first(ls.map(r=>r.map(l=>l.filter(i=>age(i)<0))));return l&&build(k.pick(l))};
   const again=l=>{for(const i of l.filter(i=>made(i)&&!recent.includes(i)).sort((a,b)=>age(a)-age(b)))for(let n=0;n<12;n++){const q=build(i);if(age(version(q))<0)return q}};
   const want=ids(all,[tiers[0]]),more=ids(all,near.slice(1));
   return unseen(want)??again(want[0][0])??unseen(more)??again(want[0].slice(1).flat())??again(more.flat(2))??(()=>{
    let l=[...want,...more].flat(2);if(!l.length)l=all.flatMap(t=>tiers.flatMap(x=>list(t,x)).filter(i=>!ran.includes(i)));if(!l.length)l=all.flatMap(t=>tiers.flatMap(x=>list(t,x)));
    l=oldest(l);const i=k.pick(l);let q=build(i);for(let n=0;made(i)&&n<12&&age(version(q))>=0;n++)q=build(i);return q})()},
  isBack:C=>C.kind==='back',
  // Missed questions that are not waiting on the comeback button.
  toFix(w='main'){const d=due(w);return get().miss.filter(q=>who(q)===w&&!d.some(x=>same(x,q)))},
  // Call once after every answered question, before saving. q is null for special rounds that are not kept.
  note(C,q,mk,{w='main',reach=[],best=0,was=0,now=0}={}){if(C.guest)return;const S=st(),h=me(w),r=C.res;
   if(q!=null){const old=S.back.some(b=>same(b.q,q));
    if(mk!=='g'){const mine=S.back.filter(b=>!same(b.q,q)).concat({q,due:day(WAIT)}),over=mine.filter(b=>who(b.q)===w).length-20;let cut=over;S.back=mine.filter(b=>!(who(b.q)===w&&cut-->0))}
    else if(old&&C.kind==='back')S.back=S.back.filter(b=>!same(b.q,q))}
   // In the children's game, surprises stop at the daily goal, so nothing is missed by stopping there.
   if(mk==='g'&&!C.found&&!(child&&done(w))&&(C.boss||C.kind==='back'||C.combo===3)&&Math.random()<luck){
    const pool=reach.filter(i=>!S.finds.includes(i)||!S.gold.includes(i));
    if(pool.length){const i=pool[Math.floor(Math.random()*pool.length)],gold=S.finds.includes(i);(gold?S.gold:S.finds).push(i);C.found=true;r.find={i,gold}}}
   if((C.kind==='daily'||C.kind==='free')&&best>0&&was<=best&&now>best)r.passed=best;
   h.c=count(w)+1;h.d=day();if(h.c===GOAL){r.goal=true;mark(w)}},
  // Call when a run is over. e is what the end screen gets.
  finish(C,e,n,w='main'){if(C.kind==='duel'){e.code=C.code;if(C.guest){e.guest=true;e.first=C.first;return}const S=st(),o=S.sets.find(x=>x.c===C.code);if(o)e.prev=o.n;else S.sets=[{c:C.code,n}].concat(S.sets).slice(0,10)}if(C.kind==='daily')mark(w)},
  pick:pool=>pool[Math.floor(Math.random()*pool.length)],
  // ---------- question sets ----------
  code(level,v=0){let s=ABC[Math.min(level,10)-1]+ABC[v];for(let i=0;i<3;i++)s+=ABC[Math.floor(Math.random()*32)];return s+check(s)},
  read(c){const s=String(c||'').toUpperCase().replace(/[\s-]/g,'');if(s.length!==6||[...s].some(x=>!ABC.includes(x))||check(s.slice(0,5))!==s[5])return null;const l=ABC.indexOf(s[0])+1;if(l>10)return null;let p=0;for(let i=1;i<l;i++)p+=i+4;return{code:s,passes:p,v:ABC.indexOf(s[1])}},
  typed(){const x=document.querySelector('#code'),r=this.read(x.value);if(!r){document.querySelector('#codemsg').textContent=x.value.trim()?'That code does not work in this game. Check each letter.':'Type the code first.';x.focus()}return r&&r.code},
  // ---------- pieces of screens ----------
  today(w='main',lead=''){const c=count(w),t=streak(w);return(!get().n&&lead?`<p class="lead">${lead}</p>`:'')+(done(w)
   ?`<div class="hbdone"><b>Done for today!</b> You answered ${qs(c)}. ${t}${child?' Time for a rest. Everything will be here when you come back.':' See you next time.'}</div>`
   :`<div class="hbday"><b>Today: ${c} of ${GOAL} questions</b><div class="lvbar" aria-hidden="true"><i style="width:${c/GOAL*100}%"></i></div>${t?`<span>${t}</span>`:''}</div>`)},
  worth:(C,n)=>C.kind==='back'?n*2:n,
  // Between the answer card and the Next button. card(i, gold, heading) draws one find.
  after(C,card,busy){const r=C.res,last=C.dead||C.i+1>=C.plan.length;return(r.passed?`<p class="hbbest">You passed your best of ${score(r.passed)}!</p>`:'')
   +(r.find?card(r.find.i,r.find.gold,r.find.gold?'It turned golden':'Surprise find'):'')
   +(r.goal?`<div class="hbdone"><b>Daily goal done!</b> That is ${GOAL} questions today. ${child?'Well done! You can stop here.':'You can stop here, or play on.'}</div>`:'')
   +(r.goal&&!last?`<button class="big${child?'':' alt'}" data-a="home" ${busy?'disabled':''}>Stop for today<small>Your place is saved</small></button>`:'')},
  next:C=>C.res.goal&&child&&!C.dead&&C.i+1<C.plan.length?'big alt':'big',
  end(e,n,best,w='main'){let h=!e.best&&best&&(e.kind==='daily'||e.kind==='free')?`<p class="hbbest">Your best is ${score(best)}.</p>`:'';
   if(e.code)h+=e.guest?`<div class="card hbset"><p class="q">Same questions, two scores</p><div class="two"><p>First player<b>${score(e.first)}</b></p><p>Second player<b>${score(n)}</b></p></div><p>${n===e.first?'It is a tie!':n>e.first?'The second player wins this one.':'The first player wins this one.'}</p></div>`
    :`<div class="card hbset"><p class="q">Your code: <b class="code">${e.code}</b></p><p>Anyone who enters it in this game gets the same questions. Then compare your scores.${e.prev!=null?` Your first score on this set was ${score(e.prev)}.`:''}</p><button class="opt" data-a="guest">Pass to a second player on this device. Their answers do not change your progress.</button></div>`;
   if(done(w)&&!e.guest)h+=this.today(w);return h+(e.kind!=='back'&&!e.guest&&!rest(w)?back(w):'')},
  stop:w=>rest(w)?'<button class="big" data-a="home">Finish for today</button>':'',
  challenge(){const l=st().sets.slice(0,5);return`<div class="top"><h2>Challenge</h2><button class="flat" data-a="home">Back</button></div><p>Play a set of questions, then give its code to a friend or parent. They get the same questions, so you can compare scores.</p>
   <button class="big" data-a="newset">New question set</button>
   <div class="card hbset"><label for="code"><b>I have a code</b></label><div class="enter"><input id="code" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" placeholder="6 letters or numbers"><button class="opt" id="codego" data-a="code">Play</button></div><p id="codemsg" role="status"></p></div>
   ${l.length?`<h2>Sets you played</h2><div>${l.map(x=>`<div class="hbrow"><b class="code">${x.c}</b><span>First score: ${score(x.n)}</span><button class="flat" data-a="replay" data-v="${x.c}" aria-label="Play set ${x.c} again">Play again</button></div>`).join('')}</div>`:''}`},
  tail:e=>(e.code?`\nPlay the same questions with code ${e.code}`:'')+'\nhttps://playgok.com/pick-a-beast/',
  gold:i=>st().gold.includes(i)?' hbgold':'',
  goldLine:()=>`Surprises can turn up while you play. One you already have turns golden.${st().gold.length?` Golden so far: ${st().gold.length}.`:''}`,
  how:`<p>Gok remembers the questions you have seen and brings you new ones first.</p><p>The daily goal is ${GOAL} questions. A day counts for your streak when you reach the goal or finish today’s game. If you miss a day, the streak waits for you.</p><p>A question you miss comes back after ${WAIT} days for double points. Get it right first time then, and it is done.</p><p>Surprise ${things} can turn up when you get a harder question or a comeback question right first time, or three in a row.${child?' They stop once you reach the daily goal, so you miss nothing by resting.':''}</p>`};
};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='code'){e.preventDefault();document.querySelector('#codego').click()}});
