{
const B=GOK_TRAVEL,$=s=>document.querySelector(s),app=$('#app'),panel=$('#panel');
const KM=[0,2000,4000,7000],LOSS=1000,BONUS=1000,KEY='gok-travel-v1';
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);
const km=n=>Math.round(n).toLocaleString('en')+' km';

// ---------- random numbers: seeded for the daily trip ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({int:(a,b)=>a+Math.floor(R()*(b-a+1)),pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress ----------
const fresh=()=>({v:1,n:0,lv:{main:0},stats:{},best:0,last:'',streak:0,daily:{},finds:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'travel'),HB=GokHabit({id:'gok-travel',get:()=>S,same:(a,b)=>a.id===b.id,things:'stamps',score:n=>km(n)});
const HP=GokHealth({get:()=>S,asking:()=>view==='dig'&&!busy,save:()=>save(),late(){msg='';HP.hurt(S.cur);finish(0,'b')},words:{one:'fuel can',many:'fuel cans',lost:'You lost a fuel can.',gone:'Out of fuel! Emergency landing.',again:'You have 3 full fuel cans again.',full:'Your fuel cans are full again.',
 icon:'<path d="M5 8.500L9 4h9a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M12 4V2.500h5V4M9 11l7 6M16 11l-7 6" fill="none"/>'}});
let S=fresh(),view='home',typed='',msg='',busy=false;
// A game saved when players still chose the difficulty has no mix yet.
const old=()=>{const C=S.cur;if(C&&!C.mix){C.mix=LV.mix(S.lv.main,kit(Math.random));if(C.step==='pick')slot()}};
const load=o=>{if(o&&o.v===1){S={...fresh(),...o,lv:o.lv||LV.from(o.stats)};old()}};
const save=()=>STORE.write(S);
// Use the copy from the account if it has more answered questions than this browser.
const link=()=>STORE.connect(d=>{if(d&&d.v===1&&d.n>S.n){const{cur,end}=S;load({...d,cur,end});if(view==='home')render()}return S});
STORE.onchange(()=>{const e=$('#saved');if(e)e.textContent=STORE.note()});

// ---------- building a trip ----------
// Shared sets pick with make(), so a code always gives the same questions. All other trips use HB.deal, which knows what was seen.
function fit(topic,tier,used){let c=B.list.filter(q=>q.topic===topic&&q.tier===tier&&!used.includes(q.id));
 // Two questions about the same country should not meet on one trip.
 const land=x=>x.replace(/^(map|cap|flag)-/,''),u=used.map(land),d=c.filter(q=>!u.includes(land(q.id)));return d.length?d:c}
const make=(topic,tier,k,used)=>{const c=fit(topic,tier,used);return c.length?build(k.pick(c),k):null};
function build(e,k){const{topic,tier}=e,{opts,...q}=e.make(k);return{id:e.id,topic,tier,...q,opts:k.mix(opts),ok:opts[0]}}
// isQuiz: a topic question, not a special round. nth: how many of them came before this one. stock: how many the bank has of each difficulty.
const isQuiz=p=>typeof p==='string',nth=C=>C.plan.slice(0,C.i).filter(isQuiz).length,stock=t=>[1,2,3].map(n=>B.list.filter(q=>q.topic===t&&q.tier===n).length);
function start(kind,topic,code,guest){const D=kind==='duel'&&HB.read(code);const seed=kind==='daily'?HB.daily(day()+'|travel'):D?D.code:String(Math.random()),k=kit(seeded(seed));let plan;
 if(kind==='topic')plan=Array(5).fill(topic);
 else if(kind==='fix'||kind==='back')plan=(kind==='back'?HB.due():HB.toFix()).slice(0,7).map(q=>({q}));
 else{const t=k.mix(Object.keys(B.topics)),[a,b]=D?k.mix(B.names.map((_,i)=>i)):HB.rare(B.names.map((_,i)=>'n'+i),k,2).map(x=>+x.slice(1));plan=[t[0],t[1],{name:a},t[2],t[3],{name:b},t[4]]}
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),topic:topic||null,seed,plan,mix:LV.mix(D?D.passes:S.lv.main,k,topic&&stock(topic)),i:0,depth:0,combo:0,log:[],used:[]};if(kind==='daily')S.cur.day=day();slot();view='dig';Scene.jump(0);Scene.mood('idle');save();render()}
function slot(){const C=S.cur,p=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i));typed='';msg='';C.tries=0;C.out=[];C.res=null;HP.ask(C);C.boss=C.solo=false;C.loss=0;C.q=null;C.nm=null;C.said='';
 if(p.q){C.q=p.q;C.step='ask'}else if(p.name!==undefined){C.nm={i:p.name};C.step='ask'}
 else{C.q=HB.fixed(C)?LV.deal(C,nth(C),x=>make(p,x,k,C.used)):HB.deal(C,k,{tiers:LV.tiers(C,nth(C)),topics:C.topic?[p]:[p,...Object.keys(B.topics).filter(t=>t!==p)],list:(t,x)=>fit(t,x,C.used).map(q=>q.id),build:id=>build(B.list.find(q=>q.id===id),k)});C.step='ask'}
 HB.saw(C,C.nm?'n'+C.nm.i:C.q.id)}

// ---------- answering ----------
// A wrong answer takes away LOSS, but never more than the player has.
const slip=C=>{if(LV.lose(C,'depth',LOSS))Scene.jump(C.depth)},minus=C=>{const n=C.loss;return n?`<p class="loss">−${km(n)}</p>`:''};
const wobble=C=>{Snd.bad();Scene.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Scene.mood('idle')},1100)};
function answer(v){if(busy)return;const C=S.cur;if(!C||C.step!=='ask')return;if(C.nm)return nameIt(v);const q=C.q;msg='';C.tries++;
 if(v===q.ok)return finish(C.tries===1?KM[q.tier]:KM[q.tier]/2,C.tries===1?'g':'h');
 C.out.push(v);if(!HP.hurt(C)&&C.tries<LV.tries(C)){slip(C);wobble(C);save();return render()}finish(0,'b')}
function nameIt(v){const C=S.cur,d=B.names[C.nm.i],t=v.trim();if(!t){msg='Type a country first.';return render()}
 const m=B.match(d,t);if(!m.tier&&!m.n&&t!==C.odd){C.odd=t;msg=`I don’t know a country called “${esc(t)}”. Check the spelling. This did not use up a try.`;return render()}
 C.tries++;if(m.tier){C.said=m.n;return finish(KM[m.tier],'n'+m.tier)}
 typed='';msg=m.say||`I don’t know a country called “${esc(t)}”.`;if(C.tries>=3){HP.hurt(C);return finish(0,'b')}wobble(C);save();render()}
async function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,q=C.q,first=mark==='g'||mark[0]==='n';C.combo=first?C.combo+1:0;const bonus=C.combo>=3?BONUS:0;m=HB.worth(C,m);C.res={m,bonus,mark,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv))};C.step='done';C.log.push({mark,t:q?q.topic:'name',q:mark==='b'&&q?q:null});if(mark==='b')slip(C);C.depth+=m+bonus;T.n++;
 if(q){const s=T.stats[q.topic]=T.stats[q.topic]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(q.id);
  T.miss=T.miss.filter(x=>x.id!==q.id);if(mark!=='g')T.miss=T.miss.concat(q).slice(-20)}
 HB.note(C,q,mark,{reach:reach(C.depth),best:S.best,was:C.depth-m-bonus,now:C.depth});
 save();if(m){busy=true;Snd.fly();render();await Scene.go(C.depth,hud);busy=false;if(S.cur!==C)return;Snd.good();if(C.res.lv?.up||C.res.find||C.res.goal)setTimeout(Snd.good,300)}else{Snd.bad();Scene.mood('dizzy');if(C.dead)Scene.land()}render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>d>0?STAMPS.filter(s=>s[0]<=Scene.layer(d)).map(s=>s[1]):[];
function next(){const C=S.cur;if(busy||!C||C.step!=='done')return;if(!C.dead&&C.i+1<C.plan.length){C.i++;slot();Scene.mood('idle');save();return render()}
 const e={dead:C.dead,depth:C.depth,lost:C.lost,log:C.log,kind:C.kind,topic:C.topic};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.depth>S.best;if(e.best)S.best=C.depth}
 if(C.kind==='daily'){if(!(C.day in S.daily)){S.daily[C.day]=C.depth;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.depth).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.depth);S.cur=null;S.end=e;view='end';Scene.mood(e.depth&&!e.dead?'happy':'idle');save();render()}

// ---------- stamps: stop on the route, drawing, name, fact ----------
const STAMPS=[
[0,'petronas','Petronas Towers','A bridge joins the two towers on the 41st and 42nd floors.'],
[0,'angkor','Angkor Wat','It faces west, so people come to see the sun rise behind it.'],
[0,'mbs','Marina Bay','The pool on the roof is 150 metres long.'],
[1,'borobudur','Borobudur','More than 500 Buddha statues sit on its terraces.'],
[1,'taj','Taj Mahal','Its white marble seems to change colour through the day.'],
[2,'petra','Petra','You reach it through a narrow gap in the rock called the Siq.'],
[2,'hagia','Hagia Sophia','Its dome is about 55 metres above the floor.'],
[2,'pyramid','Pyramids of Giza','The Great Pyramid was the tallest building on Earth for more than 3,800 years.'],
[3,'pisa','Tower of Pisa','Engineers made it lean a little less, so that it would not fall.'],
[3,'colosseum','Colosseum','A cloth roof once gave the crowd shade.'],
[3,'eiffel','Eiffel Tower','It grows by a few centimetres on hot days, because iron expands.'],
[4,'christ','Christ the Redeemer','Lightning strikes the statue several times each year.'],
[4,'liberty','Statue of Liberty','She was brown at first. Her copper skin slowly turned green.'],
[5,'chichen','Chichén Itzá','Clap in front of the steps and the echo sounds like a bird.'],
[5,'machu','Machu Picchu','The Inca fitted its best stones together without mortar.'],
[5,'golden','Golden Gate Bridge','Each main cable holds more than 27,000 thin wires.'],
[6,'greatwall','Great Wall','All its parts together are about 21,000 km long.'],
[6,'torii','Itsukushima gate','It stands on the seabed by its own weight.'],
[7,'opera','Sydney Opera House','More than a million tiles cover its roofs.'],
[7,'moai','Easter Island','Many of the heads have whole bodies buried under them.']];
const TINT=['#0b7a8c','#c2566b','#c07a1e','#5257b0','#2a6fa8','#c04a30','#c23a66','#0b7a8c'];
const stamp=([l,k,n])=>{let h='';for(let i=0;i<14;i++)h+=`<circle cx="${8+i*14.15}" cy="0" r="4.500"/><circle cx="${8+i*14.15}" cy="164" r="4.500"/>`;for(let i=0;i<11;i++)h+=`<circle cx="0" cy="${8+i*14.8}" r="4.500"/><circle cx="200" cy="${8+i*14.8}" r="4.500"/>`;
 return`<svg class="stamp" viewBox="0 0 200 164" aria-hidden="true"><mask id="mk"><rect width="200" height="164" fill="#fff"/><g fill="#000">${h}</g></mask><g mask="url(#mk)"><rect width="200" height="164" fill="#fffdf6"/><rect x="12" y="12" width="176" height="140" fill="${TINT[l]}"/><svg x="16" y="16" width="168" height="108" viewBox="42 0 236 152" preserveAspectRatio="xMidYMid slice">${GOK_ART.landmark(k)}</svg><text x="100" y="143" text-anchor="middle" fill="#fff" style="font:900 ${n.length>17?13.500:15.500}px Nunito,sans-serif">${n}</text></g></svg>`};
const ic=(s,v=24)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${s}</svg>`;
const PLANE='<path d="M10.500 13.500L3 15.500v-2l7.500-5V4a1.500 1.500 0 0 1 3 0v4.500l7.500 5v2l-7.500-2V18l2.500 2v1.500L12 20.500l-4 1V20l2.500-2z" fill="currentColor" transform="rotate(90 12 12)"/>';

// ---------- sound ----------
const Snd=(()=>{let a;const tone=(f,t,d,ty='triangle',v=.13,to)=>{if(S.mute)return;try{a=a||new(window.AudioContext||webkitAudioContext);if(a.state==='suspended')a.resume().catch(()=>{});const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)}catch{}};
 return{good(){[523,659,784].forEach((f,i)=>tone(f,i*.09,.25))},bad(){tone(180,0,.25,'square',.06);tone(130,.12,.3,'square',.06)},fly(){tone(80,0,1.6,'sawtooth',.045,210);tone(121,.05,1.5,'triangle',.06,320)},tap(){tone(420,0,.06,'triangle',.06)}}})();

// ---------- drawing the screens ----------
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
function hud(d){const h=$('#hud');if(typeof d==='number'){const e=h.querySelector('#dep');if(e)e.textContent=km(d);paint(d);return}
 h.innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home)}</button>`+LV.chip(S.lv.main))+'<span class="sp"></span>'+(view==='dig'?`<span class="pill"><b class="num" id="dep">${km(busy?S.cur.depth-S.cur.res.m-S.cur.res.bonus:S.cur.depth)}</b></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'')}
function paint(d){document.documentElement.style.setProperty('--ui',Scene.STOPS[Scene.layer(d)].ui)}
const place=d=>{const L=Scene.layer(d);return L===7?'All the way around the world!':L?`You flew past ${Scene.STOPS[L].name}`:d?'You left Singapore':'Still on the runway'};
const names=x=>x?B.topics[x]:'';

const findCard=(i,gold,head)=>{const f=STAMPS.find(s=>s[1]===i);return`<div class="card find${gold?' hbgold':''}">${stamp(f)}<div><b>${head}: ${f[2]}</b><p>${f[3]}</p></div></div>`};
const V={
home(){const C=S.cur,fix=HB.toFix(),b=S.best,done=S.daily[day()];Scene.best(b);
 return`${HB.today('main','Answer travel questions to fly Gok around the world.')}
 ${LV.card(S.lv.main,HP.line())}
 ${C?`<button class="big" data-a="resume">Continue your trip<small>Question ${C.i+1} of ${C.plan.length}, ${km(C.depth)} flown</small></button>`:''}
 <button class="big ${C?'alt':''}" data-a="daily">Today’s trip<small>${done!==undefined?`You flew ${km(done)}. Play again with new questions`:'7 questions, new every day'}</small></button>
 ${HB.back()}
 <button class="big alt" data-a="free">Unlimited trips<small>${b?`Your best is ${km(b)}`:'New questions every time'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Second chance trip<small>${fix.length} question${fix.length>1?'s':''} to get right this time</small></button>`:''}
 <div class="row"><button class="flat" data-a="topics">Topics and progress</button><button class="flat" data-a="finds">My stamps ${S.finds.length}/${STAMPS.length}</button></div>
 <button class="flat wide" data-a="duel">Challenge a friend or parent</button>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>Harder questions fly further: easy 2,000 km, medium 4,000 km, hard 7,000 km. Every wrong answer takes away 1,000 km.</p><p>If you miss, you get a hint and a second try for half the distance.</p><p>In a “Name a country” round there are many right answers. Rarer answers fly further. We chose the ratings, they do not come from other players. You only lose points there if all three tries miss.</p><p>Three right in a row adds 1,000 km to every flight until you miss. The route is 35,400 km, about the real distance between the stops.</p><p class="fine">Maps: Natural Earth. Flags: flag-icons. Small icons: Microsoft Fluent Emoji.</p></details>
 <p id="saved">${STORE.note()}</p>`},
dig(){const C=S.cur,n=C.plan.length,dots=`<div class="dots" role="img" aria-label="Question ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?(C.log[i].mark[0]==='n'?'g':C.log[i].mark):i===C.i?'now':''}"></i>`).join('')}</div>`;
 const streak=C.step==='ask'&&!C.tries&&C.combo>=2?`<p class="fine">${C.combo} in a row! The next right answer flies ${BONUS.toLocaleString('en')} km extra.</p>`:'';
 return HP.strip(C)+dots+streak+(C.nm?nameCard(C):qCard(C))},
end(){const e=S.end,bad=e.log.filter(x=>x.q),ok=e.log.filter(x=>x.mark==='g'||x.mark[0]==='n').length,L=Scene.layer(e.depth);
 return`${HP.over(e)}<h2>${e.dead&&!e.depth?'Back on the ground in Singapore':place(e.depth)}</h2><p class="num depth">${km(e.depth)}</p><div class="route" role="img" aria-label="Stop ${L+1} of 8">${Scene.STOPS.map((_,i)=>`<i class="${e.depth&&i<=L?'on':''}"></i>`).join('')}</div><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${km(e.lost)}.`:''}${e.best?' That is your new best!':''}${L<7&&e.depth?` ${km(Scene.STOPS[L+1].at-e.depth)} more to ${L===6?'get home':Scene.STOPS[L+1].name}.`:''}</p>
 ${e.find===undefined?'':findCard(e.find,false,'New stamp')}
 ${LV.card(S.lv.main,HP.line())}
 ${HB.end(e,e.depth,S.best)}
 <button class="big" data-a="again">${e.kind==='duel'?'New question set':e.kind==='topic'?'Fly this topic again':'Fly again'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Look at these again</h2>${bad.map(({q})=>`<div class="card"><p class="q">${q.q}</p>${GOK_ART.draw(q.pic)}<p><b>Answer: ${q.ok}</b></p><p>${q.why}</p></div>`).join('')}`:''}`},
topics(){return`<div class="top"><h2>Topics</h2><button class="flat" data-a="home">Back</button></div><p>Bars show how often you were right first time. Fly a topic for 5 questions.</p><div>${Object.entries(B.topics).map(([k,v])=>{const[a,b]=S.stats[k]||[0,0];return`<div class="tp"><b>${v}</b><div class="m"><i style="width:${a?Math.round(b/a*100):0}%"></i></div><span>${a?`${b} of ${a} right first time`:'Not tried yet'}</span><button data-a="topic" data-v="${k}" aria-label="Fly ${v}">Fly</button></div>`}).join('')}</div>`},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>My stamps</h2><button class="flat" data-a="home">Back</button></div><p>Every trip brings home a new stamp. Fly further for the rarer ones. ${HB.goldLine()}</p><div class="finds">${STAMPS.map(s=>S.finds.includes(s[1])?`<div class="card${HB.gold(s[1])}">${stamp(s)}<p>${s[3]}</p></div>`:`<div class="card lock">${stamp(s)}<p>${s[0]?`Fly ${km(Scene.STOPS[s[0]].at)} to find it.`:'Finish a trip to find it.'}</p></div>`).join('')}</div>`}};
function result(C,why,extra=''){const r=C.res,t=r.mark==='b'?`<p class="res no">${C.late?'Time’s up!':'No take-off this time'}</p>${minus(C)}`:`<p class="res ok">${r.mark==='h'?'Got it on the second try':{n1:'Good one',n2:'Clever answer',n3:'Rare answer!'}[r.mark]||'Right!'} +${km(r.m+r.bonus)}</p>`;
 return`${t}${LV.after(r.lv)}${HP.after(C)}${r.bonus?`<p class="fine">Includes ${km(r.bonus)} for ${C.combo} in a row.</p>`:''}${extra}<p>${why}</p></div>${HB.after(C,findCard,busy)}<button class="${HB.next(C)}" id="next" data-a="next" ${busy?'disabled':''}>${!C.dead&&C.i+1<C.plan.length?'Next':'See how far you flew'}</button>`}
function qCard(C){const q=C.q,done=C.step==='done';let h=`<div class="card">${LV.tag(C,B.topics[q.topic],q.tier,km(HB.worth(C,KM[q.tier])))}<p class="q">${q.q}</p>${GOK_ART.draw(q.pic)}<div class="opts">${q.opts.map((o,i)=>`<button class="opt ${C.out.includes(o)?'no':done&&o===q.ok?'yes':''}" data-a="opt" data-v="${i}" ${done||C.out.includes(o)?'disabled':''}>${o}</button>`).join('')}</div>`;
 if(done)return h+result(C,q.why);if(C.tries)h+=`${minus(C)}<p class="hint">Hint: ${q.hint} One more try for half the distance.</p>`;return h+'</div>'}
function nameCard(C){const d=B.names[C.nm.i],done=C.step==='done';let h=`<div class="card"><p class="q">${d.q}</p>${GOK_ART.draw(d.v,done?d.t.flat():[])}`;
 if(done)return h+result(C,'The right answers are in gold on the map. '+d.why,C.said?`<p>You said <b>${esc(C.said)}</b>.</p>`:msg?`<p>${msg}</p>`:'');
 h+=`<p>Many answers are right. Rarer ones fly further, up to 7,000 km.</p>`;if(msg)h+=`<p class="hint">${msg} ${C.tries?`${3-C.tries} ${C.tries===2?'try':'tries'} left.`:''}</p>`;
 return h+`<form id="nf"><div class="ans"><input id="word" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go" aria-label="Your answer" placeholder="Type a country" value="${esc(typed)}"></div><button class="big" style="margin-top:12px">Take off!</button></form></div>`}

let shown='';
function render(){if(view==='dig'&&!S.cur)view='home';if(view==='end'&&!S.end)view='home';app.className=view==='home'?'home':view==='dig'?'ask':'';const id=view+(S.cur&&view==='dig'?S.cur.i+S.cur.step:''),y=panel.scrollTop;panel.innerHTML=V[view]();hud();if(view!=='home')Scene.best(0);
 if(!busy)paint(view==='dig'?S.cur.depth:view==='end'?S.end.depth:0);
 if(id!==shown){shown=id;panel.scrollTop=0;if(!(view==='dig'&&S.cur.step==='done'))panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='dig'&&S.cur.step==='done'){$('#live').textContent=panel.querySelector('.res').textContent;panel.querySelector('#next').scrollIntoView({block:'nearest'})}
 else{$('#live').textContent=(msg||(view==='dig'&&S.cur.tries&&S.cur.q?'Not that one. Hint: '+S.cur.q.hint:'')).replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(n));if(view==='dig'&&(msg||S.cur.tries))panel.querySelector('.hint')?.scrollIntoView({block:'nearest'})}}
const goHome=()=>{view='home';Scene.jump(0);Scene.mood('idle');render()};
const A={home:goHome,mute(){S.mute=!S.mute;save();hud()},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(S.lv.main).l)),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,S.end.code,{first:S.end.depth})},
 topic:v=>start('topic',v),topics(){view='topics';render()},finds(){view='finds';render()},resume(){view='dig';Scene.jump(S.cur.depth);if(S.cur.dead)Scene.land();render()},
 opt(v){answer(S.cur.q.opts[v])},next,
 again(){const e=S.end;if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due().length?start('back'):goHome();if(e.kind==='topic')start('topic',e.topic);else if(e.kind==='fix')HB.toFix().length?start('fix'):goHome();else start('free')},
 async copy(_,b){const e=S.end,t=`Gok Goes Travelling, ${e.kind==='daily'?'daily trip':e.kind==='topic'?names(e.topic):{fix:'second chance trip',back:'comeback questions',duel:'question set'}[e.kind]||'unlimited trip'}: ${km(e.depth)}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||(busy&&b.dataset.a!=='mute'))return;if(b.dataset.a!=='opt')Snd.tap();A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('submit',e=>{e.preventDefault();typed=$('#word').value;answer(typed)});
document.addEventListener('input',e=>{if(e.target.id==='word')typed=e.target.value});

const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';typed=d.typed||'';msg=d.msg||''}Scene.init($('#cv'));if(view==='dig'&&S.cur){Scene.jump(S.cur.depth);if(S.cur.dead)Scene.land()}render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,typed,msg}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
