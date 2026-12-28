// World history dig: rules, saved progress and screens.
{
const{Q,P,T,eras,dates}=HISTORY,$=s=>document.querySelector(s),app=$('#app'),panel=$('#panel');
const M=[0,10,20,35],MAPM=20,TIMEM=25,LOSS=5,BONUS=5,KEY='gok-history-v1',LET='ABCD';
const year=(y,about)=>(about?'about ':'')+(y<0?-y+' BC':y<1000?'AD '+y:''+y);

// ---------- random numbers: seeded for the daily dig ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({int:(a,b)=>a+Math.floor(R()*(b-a+1)),pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress ----------
// Questions are saved by id: q = quiz, p = place on the map, t = timeline (its four events). Add new ones at the end of each list.
const fresh=()=>({v:1,n:0,lv:{main:0},stats:{},best:0,last:'',streak:0,daily:{},finds:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'gok-history'),HB=GokHabit({id:'gok-history',get:()=>S,score:n=>n+' m'});
const HP=GokHealth({get:()=>S,asking:()=>view==='dig'&&!busy,save:()=>save(),late(){msg='';order=[];HP.hurt(S.cur);finish(0,'b')}});
let S=fresh(),view='home',msg='',busy=false,order=[];
const known=id=>typeof id==='string'&&(id[0]==='q'?!!Q[id.slice(1)]:id[0]==='p'?!!P[id.slice(1)]:id[0]==='t'&&id.slice(1).split('-').every(i=>T[i]));
// A game saved when players still chose the difficulty has no mix yet.
const old=()=>{const C=S.cur;if(C&&!C.mix){C.mix=LV.mix(S.lv.main,kit(Math.random));if(C.step==='pick')slot()}};
const load=o=>{if(!o||o.v!==1)return;S={...fresh(),...o,lv:o.lv||LV.from(o.stats)};S.miss=S.miss.filter(known);if(S.back)S.back=S.back.filter(b=>known(b.q));S.finds=S.finds.filter(i=>FINDS[i]);if(S.cur&&S.cur.id&&!known(S.cur.id))S.cur=null;old()};
const save=()=>STORE.write(S);
// Use the copy from the account if it has more answered questions than this browser.
const link=()=>STORE.connect(d=>{if(d&&d.v===1&&d.n>S.n){const{cur,end}=S;load({...d,cur,end});if(view==='home')render()}return S});
STORE.onchange(()=>{const e=$('#saved');if(e)e.textContent=STORE.note()});

// ---------- building questions ----------
// Shared sets pick at random, so a code always gives the same questions. All other runs use HB.deal and HB.rare, which know what was seen.
const rare=(ids,used,k,free)=>{const c=ids.filter(i=>!used.includes(i));return!c.length?null:free?HB.rare(c,k)[0]:k.pick(c)};
const quizzes=(era,tier)=>Q.map((q,i)=>'q'+i).filter(i=>{const q=Q[i.slice(1)];return q[0]===era&&q[1]===tier}),quiz=(era,tier,k,used)=>rare(quizzes(era,tier),used,k);
const place=(k,used,free)=>rare(P.map((_,i)=>'p'+i),used,k,free);
const far=(a,b)=>Math.hypot(P[a][2]-P[b][2],P[a][3]-P[b][3])>25;
function timeline(k){for(;;){const c=k.mix(T.map((_,i)=>i)).slice(0,4).sort((a,b)=>a-b);if(c.every((x,i)=>!i||T[x][0]-T[c[i-1]][0]>=(T[x][0]<1500?90:20)))return't'+c.join('-')}}
// Of many possible timelines, take one with the events seen longest ago.
const newTimeline=k=>{const old=id=>id.slice(1).split('-').reduce((s,x)=>s+HB.age('t'+x)+1,0),l=Array.from({length:40},()=>timeline(k));return l.reduce((a,b)=>old(b)<old(a)?b:a)};
// What the player is choosing from, in a shuffled order.
function lay(id,k){if(id[0]==='q')return k.mix([0,1,2,3]);if(id[0]==='t')return k.mix([0,1,2,3]);const me=+id.slice(1),pins=[me];for(const i of k.mix(P.map((_,i)=>i)))if(pins.length<4&&pins.every(j=>far(i,j)))pins.push(i);return k.mix(pins)}
const right=C=>C.id[0]==='p'?C.lay.indexOf(+C.id.slice(1)):C.lay.indexOf(0);
const worth=id=>id[0]==='q'?M[Q[id.slice(1)][1]]:id[0]==='p'?MAPM:TIMEM;
const topicOf=id=>id[0]==='q'?'e'+Q[id.slice(1)][0]:id[0]==='p'?'map':'time';
const TOPICS={e0:eras[0],e1:eras[1],e2:eras[2],e3:eras[3],e4:eras[4],e5:eras[5],map:'Map rounds',time:'Timeline rounds'};
const evs=C=>C.id.slice(1).split('-').map(i=>T[i]);

// isQuiz: a topic question, not a special round. nth: how many of them came before this one. stock: how many the bank has of each difficulty.
const isQuiz=p=>p==='here'||/^e\d$/.test(p),nth=C=>C.plan.slice(0,C.i).filter(isQuiz).length,stock=t=>[1,2,3].map(n=>Q.filter(q=>q[0]===+t[1]&&q[1]===n).length);
function start(kind,topic,code,guest){const D=kind==='duel'&&HB.read(code);const seed=kind==='daily'?HB.daily(day()):D?D.code:String(Math.random());const k=kit(seeded(seed));let plan;
 if(kind==='topic')plan=Array(5).fill(topic);else if(kind==='fix'||kind==='back')plan=(kind==='back'?HB.due():HB.toFix()).slice(0,7).map(id=>'='+id);
 else{const s=k.mix(['map','time']);const e=D?k.mix([0,1,2,3,4,5]).map(x=>'e'+x):['e'+k.int(0,5),'here','here','here','here'];plan=[e[0],e[1],s[0],e[2],e[3],s[1],e[4]]} // a shared set has fixed eras, because 'here' depends on the player's depth
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),topic,seed,plan,mix:LV.mix(D?D.passes:S.lv.main,k,isQuiz(topic)&&stock(topic)),i:0,depth:0,combo:0,log:[],used:[]};if(kind==='daily')S.cur.day=day();slot();view='dig';Scene.jump(0);Scene.mood('idle');save();render()}
function slot(){const C=S.cur,p=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i)),free=!HB.fixed(C);msg='';order=[];C.tries=0;C.out=[];C.res=null;HP.ask(C);C.boss=C.solo=false;C.loss=0;C.id=null;
 if(p[0]==='=')C.id=p.slice(1);else if(p==='map')C.id=place(k,C.used,free);else if(p==='time')C.id=free?newTimeline(k):timeline(k);
 else{C.era=p==='here'?Scene.layer(C.depth):+p[1];C.id=!free?LV.deal(C,nth(C),t=>quiz(C.era,t,k,C.used)):HB.deal(C,k,{tiers:LV.tiers(C,nth(C)),topics:C.topic?[C.era]:[C.era,...eras.map((_,i)=>i).filter(i=>i!==C.era)],list:quizzes,build:i=>i})}
 HB.saw(C,...(C.id[0]==='t'?C.id.slice(1).split('-').map(x=>'t'+x):[C.id]));C.lay=lay(C.id,k);C.step='ask'}

// ---------- answering ----------
// A wrong answer takes away LOSS, but never more than the player has.
const slip=C=>{if(LV.lose(C,'depth',LOSS))Scene.jump(C.depth)},minus=C=>{const n=C.loss;return n?`<p class="loss">−${n} m</p>`:''};
function answer(i){const C=S.cur;if(busy||!C||C.step!=='ask'||C.out.includes(i))return;const q=C.id;
 let ok;if(q[0]==='t'){if(order.length<4)return;ok=order.every((o,n)=>C.lay[o]===n)}else ok=i===right(C);
 C.tries++;if(ok)return finish(C.tries===1?worth(q):Math.round(worth(q)/2),C.tries===1?'g':'h');
 if(q[0]==='t'){const n=order.filter((o,j)=>C.lay[o]===j).length;msg=`${n?n+' in the right place':'None in the right place yet'}. Hint: the oldest is “${evs(C)[0][1]}”.`;order=[]}else C.out.push(i);
 if(!HP.hurt(C)&&C.tries<LV.tries(C)){slip(C);Snd.bad();Scene.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Scene.mood('idle')},1100);save();return render()}
 finish(0,'b')}
async function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,id=C.id,k=topicOf(id);msg='';C.combo=mark==='g'?C.combo+1:0;const bonus=C.combo>=3?BONUS:0;m=HB.worth(C,m);C.res={m,bonus,mark,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv))};C.step='done';C.log.push({mark,id:mark==='b'?id:null});if(mark==='b')slip(C);C.depth+=m+bonus;T.n++;
 const s=T.stats[k]=T.stats[k]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(id);
 if(mark==='g')T.miss=T.miss.filter(x=>x!==id);else if(!T.miss.includes(id))T.miss=T.miss.concat(id).slice(-20);
 HB.note(C,id,mark,{reach:reach(C.depth),best:S.best,was:C.depth-m-bonus,now:C.depth});
 save();if(m){busy=true;Snd.dig();render();await Scene.go(C.depth,hud);busy=false;if(S.cur!==C)return;Snd.good();if(C.res.lv?.up||C.res.find||C.res.goal)setTimeout(Snd.good,300)}else{Snd.bad();Scene.mood('dizzy')}render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>d>0?FINDS.map((_,i)=>i).filter(i=>FINDS[i][0]<=Scene.layer(d)):[];
function next(){const C=S.cur;if(busy||!C)return;if(!C.dead&&C.i+1<C.plan.length){C.i++;slot();Scene.mood('idle');save();return render()}
 const e={dead:C.dead,depth:C.depth,lost:C.lost,log:C.log,kind:C.kind,topic:C.topic};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.depth>S.best;if(e.best)S.best=C.depth}
 if(C.kind==='daily'){if(!(C.day in S.daily)){S.daily[C.day]=C.depth;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.depth).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.depth);S.cur=null;S.end=e;view='end';Scene.mood(e.dead?'idle':'happy');save();render()}

// ---------- finds: layer, picture, name, fact ----------
const FINDS=[
[0,'sputnik','Sputnik model','The real Sputnik 1 was about 58 cm wide, not much bigger than a beach ball.'],
[0,'mic','Radio microphone','In the 1920s, radio brought live voices into people’s homes.'],
[1,'phone','Early telephone','Alexander Graham Bell was granted his telephone patent in 1876.'],
[1,'loco','Toy steam train','The first public steam railway opened in England in 1825.'],
[2,'coins','Pieces of eight','Spanish silver coins were used for trade around the world.'],
[2,'book','Printed book','By 1500, European presses had printed millions of books.'],
[3,'astrolabe','Astrolabe','It could tell the time from the Sun and stars.'],
[3,'knight','Great helm','It protected a knight’s whole head, but it was hard to see out of.'],
[4,'corinth','Greek helmet','It was hammered from bronze and often had a crest of horsehair.'],
[4,'laurel','Laurel wreath','Romans gave laurel wreaths to generals who had won.'],
[5,'seal','Indus seal','Thousands of these small stamps have been found. No one can read them yet.'],
[5,'mask','Golden mask','Tutankhamun’s mask holds more than 10 kg of gold.']];
const ic=(s,v=90)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${s}</svg>`;

// ---------- sound ----------
const Snd=(()=>{let a;const tone=(f,t,d,ty='triangle',v=.13)=>{if(S.mute)return;try{a=a||new(window.AudioContext||webkitAudioContext);if(a.state==='suspended')a.resume().catch(()=>{});const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)}catch{}};
 return{good(){[523,659,784].forEach((f,i)=>tone(f,i*.09,.25))},bad(){tone(180,0,.25,'square',.06);tone(130,.12,.3,'square',.06)},dig(){for(let i=0;i<9;i++)tone(90+i%2*35,i*.08,.09,'sawtooth',.06)},tap(){tone(420,0,.06,'triangle',.06)}}})();

// ---------- drawing the screens ----------
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
function hud(d){const h=$('#hud');if(typeof d==='number'){const e=h.querySelector('#dep');if(e)e.textContent=Math.round(d)+' m';paint(d);return}
 h.innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home,24)}</button>`+LV.chip(S.lv.main))+'<span class="sp"></span>'+(view==='dig'?`<span class="pill"><b class="num" id="dep">${S.cur.depth} m</b></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on,24)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'')}
function paint(d){document.documentElement.style.setProperty('--ui',Scene.LAYERS[Scene.layer(d)].ui)}
const lookBack=id=>{const n=id.slice(1);if(id[0]==='q'){const q=Q[n];return`<div class="card"><p class="q">${q[2]}</p>${PIC.scene(q[6],q[0])}<p><b>Answer: ${q[3][0]}</b></p><p>${q[5]}</p></div>`}
 if(id[0]==='p'){const p=P[n];return`<div class="card"><p class="q">Where is ${low(p[0])}?</p>${PIC.map([[p[2],p[3]]],{0:'yes'})}<p>${p[4]}</p></div>`}
 return`<div class="card"><p class="q">From oldest to newest</p><div class="opts">${n.split('-').map((i,j)=>evRow(T[i],j+1,1)).join('')}</div></div>`};
const low=s=>s.replace(/^The /,'the ');
const evRow=(e,n,show)=>`<div class="opt ev on"><i>${n}</i>${PIC.icon(e[2],50)}<span>${show?`<b>${year(e[0],e[3])}</b>`:''}${e[1]}</span></div>`;

const findCard=(i,gold,head)=>{const f=FINDS[i];return`<div class="card find${gold?' hbgold':''}">${PIC.icon(f[1],84)}<div><b>${head}: ${f[2]}</b><p>${f[3]}</p></div></div>`};
const V={
home(){const C=S.cur,fix=HB.toFix(),b=S.best,done=S.daily[day()];Scene.best(b);
 return`${HB.today('main','Every right answer sends Gok deeper into the past, from the Moon landing to the first cities.')}
 ${LV.card(S.lv.main,HP.line())}
 ${C?`<button class="big" data-a="resume">Continue your dig<small>Question ${C.i+1} of ${C.plan.length}, ${C.depth} m down</small></button>`:''}
 <button class="big ${C?'alt':''}" data-a="daily">Today’s dig<small>${done!==undefined?`You reached ${done} m. Play again with new questions`:'7 questions, new every day'}</small></button>
 ${HB.back()}
 <button class="big alt" data-a="free">Unlimited dig<small>${b?`Your best is ${b} m`:'Play as many as you like'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Fix-it dig<small>${fix.length} question${fix.length>1?'s':''} to get right this time</small></button>`:''}
 <div class="row"><button class="flat" data-a="topics">Eras and progress</button><button class="flat" data-a="finds">My finds ${S.finds.length}/${FINDS.length}</button></div>
 <button class="flat wide" data-a="duel">Challenge a friend or parent</button>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>Harder questions dig deeper: easy 10 m, medium 20 m, hard 35 m. Every wrong answer takes away 5 m. The deeper you are, the older the questions get.</p><p>Map rounds ask you to find a place. Timeline rounds ask you to put four events in order.</p><p>If you miss, you get a hint and a second try for half the depth. Three right in a row adds 5 m to every dig until you miss.</p></details>
 <p id="saved">${STORE.note()}</p>`},
dig(){const C=S.cur,n=C.plan.length,dots=`<div class="dots" role="img" aria-label="Question ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?C.log[i].mark:i===C.i?'now':''}"></i>`).join('')}</div>`;
 const streak=C.step==='ask'&&!C.tries&&C.combo>=2?`<p class="fine">${C.combo} in a row! The next right answer digs ${BONUS} m extra.</p>`:'';
 return HP.strip(C)+dots+streak+card(C)},
end(){const e=S.end,L=Scene.layer(e.depth),bad=e.log.filter(x=>x.id),ok=e.log.filter(x=>x.mark==='g').length;
 return`${HP.over(e)}<h2>${e.depth?eras[L]:'Still at the surface'}</h2><p class="num depth">${e.depth} m</p><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${e.lost} m.`:''}${e.best?' That is your new best!':L===5?' You reached the first civilisations!':''}</p>
 ${e.find===undefined?'':findCard(e.find,false,'You found')}
 ${LV.card(S.lv.main,HP.line())}
 ${HB.end(e,e.depth,S.best)}
 <button class="big" data-a="again">${e.kind==='duel'?'New question set':'Dig again'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Look at these again</h2>${bad.map(x=>lookBack(x.id)).join('')}`:''}`},
topics(){return`<div class="top"><h2>Eras</h2><button class="flat" data-a="home">Back</button></div><p>Bars show how often you were right first time. Dig one for 5 questions.</p><div>${Object.entries(TOPICS).map(([k,v])=>{const[a,b]=S.stats[k]||[0,0];return`<div class="tp"><b>${v}${k[0]==='e'?`<br><span>${dates[k[1]]}</span>`:''}</b><div class="m"><i style="width:${a?Math.round(b/a*100):0}%"></i></div><span>${a?`${b} of ${a} right first time`:'Not tried yet'}</span><button data-a="topic" data-v="${k}" aria-label="Dig ${v}">Dig</button></div>`}).join('')}</div>`},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>My finds</h2><button class="flat" data-a="home">Back</button></div><p>Every dig brings up something new until you have them all. Older ones are deeper down. ${HB.goldLine()}</p><div class="finds">${FINDS.map((f,i)=>S.finds.includes(i)?`<div class="card${HB.gold(i)}">${PIC.icon(f[1],84)}<b>${f[2]}</b><p>${f[3]}</p></div>`:`<div class="card lock">${PIC.icon(f[1],84)}<b>${eras[f[0]]}</b><p>Reach ${Scene.LAYERS[f[0]].at||1} m to find it.</p></div>`).join('')}</div>`}};

function card(C){const id=C.id,n=id.slice(1),done=C.step==='done',ok=right(C);let h='<div class="card">',why,hint;
 const cls=i=>C.out.includes(i)?'no':done&&i===ok?'yes':'',off=i=>done||C.out.includes(i)?'disabled':'';
 if(id[0]==='q'){const q=Q[n];why=q[5];hint=q[4];h+=`${LV.tag(C,`${eras[q[0]]}, ${dates[q[0]]}`,q[1],HB.worth(C,M[q[1]])+' m')}<p class="q">${q[2]}</p>${PIC.scene(q[6],q[0])}<div class="opts">${C.lay.map((o,i)=>`<button class="opt ${cls(i)}" data-a="opt" data-v="${i}" ${off(i)}>${q[3][o]}</button>`).join('')}</div>`}
 else if(id[0]==='p'){const p=P[n];why=p[4];hint=C.out.length?`Pin ${LET[C.out[0]]} is ${low(P[C.lay[C.out[0]]][0])}.`:'';const mk={};C.lay.forEach((_,i)=>mk[i]=cls(i));h+=`<p class="q">Where is ${low(p[0])}?</p><p class="clue">${p[1]}. Tap a pin or a letter.</p>${PIC.map(C.lay.map(i=>[P[i][2],P[i][3]]),mk)}<div class="four">${C.lay.map((_,i)=>`<button class="opt ${cls(i)}" data-a="opt" data-v="${i}" aria-label="Pin ${LET[i]}" ${off(i)}>${LET[i]}</button>`).join('')}</div>`}
 else{const E=evs(C);h+=`<p class="q">Put these in order, oldest first.</p>`;if(done){why='';h+=`<div class="opts">${E.map((e,i)=>evRow(e,i+1,1)).join('')}</div>`}
  else h+=`<p class="clue">Tap the oldest event, then the next. Tap again to undo.</p><div class="opts">${C.lay.map((o,i)=>{const at=order.indexOf(i);return`<button class="opt ev ${at<0?'':'on'}" data-a="ev" data-v="${i}" aria-pressed="${at>=0}"><i>${at<0?'':at+1}</i>${PIC.icon(E[o][2],50)}<span>${E[o][1]}</span></button>`}).join('')}</div>${msg?`${minus(C)}<p class="hint">${msg} One more try for half the depth.</p>`:''}<button class="big" data-a="send" ${order.length<4?'disabled':''}>Dig!</button>`}
 if(done){const r=C.res;return h+(r.mark==='b'?`<p class="res no">${C.late?'Time’s up!':'Too hard to dig through'}</p>${minus(C)}`:`<p class="res ok">${r.mark==='h'?'Got it on the second try':'Right!'} +${r.m+r.bonus} m</p>`)+LV.after(r.lv)+HP.after(C)+(r.bonus?`<p class="fine">Includes ${r.bonus} m for ${C.combo} in a row.</p>`:'')+(why?`<p>${why}</p>`:'')+`</div>${HB.after(C,findCard,busy)}<button class="${HB.next(C)}" id="next" data-a="next" ${busy?'disabled':''}>${!C.dead&&C.i+1<C.plan.length?'Next':'See how deep you got'}</button>`}
 if(C.tries&&id[0]!=='t')h+=`${minus(C)}<p class="hint">${id[0]==='q'?'Hint: ':''}${hint} One more try for half the depth.</p>`;
 return h+'</div>'}

let shown='';
function render(){if(view==='dig'&&!S.cur)view='home';if(view==='end'&&!S.end)view='home';app.className=view==='home'?'home':view==='dig'?'ask':'';const id=view+(S.cur&&view==='dig'?S.cur.i+S.cur.step:''),y=panel.scrollTop;panel.innerHTML=V[view]();hud();if(view!=='home')Scene.best(0);
 if(!busy)paint(view==='dig'?S.cur.depth:view==='end'?S.end.depth:0);
 if(id!==shown){shown=id;panel.scrollTop=0;if(!(view==='dig'&&S.cur.step==='done'))panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='dig'&&S.cur.step==='done'){$('#live').textContent=panel.querySelector('.res').textContent;panel.querySelector('#next').scrollIntoView({block:'nearest'})}else{const t=view==='dig'&&panel.querySelector('.hint');$('#live').textContent=t?t.textContent:'';if(t&&order.length===0)t.scrollIntoView({block:'nearest'})}}
const goHome=()=>{view='home';Scene.jump(0);Scene.mood('idle');render()};
const A={home:goHome,mute(){S.mute=!S.mute;save();hud()},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(S.lv.main).l)),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,S.end.code,{first:S.end.depth})},
 topic:v=>start('topic',v),topics(){view='topics';render()},finds(){view='finds';render()},resume(){view='dig';Scene.jump(S.cur.depth);render()},
 opt(v){answer(+v)},send(){answer()},next,
 ev(v){v=+v;if(S.cur.step!=='ask')return;const i=order.indexOf(v);if(i<0)order.push(v);else order.splice(i,1);render();panel.querySelector(`.ev[data-v="${v}"]`)?.focus({preventScroll:true});if(order.length===4)panel.querySelector('[data-a=send]').scrollIntoView({block:'nearest'})},
 again(){const e=S.end;if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due().length?start('back'):goHome();if(e.kind==='topic')start('topic',e.topic);else if(e.kind==='fix')HB.toFix().length?start('fix'):goHome();else start('free')},
 async copy(_,b){const e=S.end,t=`GOK World history ${e.kind==='daily'?'daily dig':'dig'}${e.kind==='topic'?` (${TOPICS[e.topic]})`:''}: ${e.depth} m, ${eras[Scene.layer(e.depth)]}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||(busy&&b.dataset.a!=='mute'))return;if(!['opt','send'].includes(b.dataset.a))Snd.tap();A[b.dataset.a](b.dataset.v,b)});

const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';msg=d.msg||'';order=d.order||[]}Scene.init($('#cv'));if(view==='dig'&&S.cur)Scene.jump(S.cur.depth);render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,msg,order}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
