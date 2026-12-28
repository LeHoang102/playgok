{
const{ERAS,Q,EVENTS,FINDS}=VN,$=s=>document.querySelector(s),app=$('#app'),panel=$('#panel');
const KEY='gokvn-v1',MAX=27;
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);

// ---------- random numbers: seeded for the daily voyage ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress. Questions are saved by their number in the bank, so add new ones at the end of the list. ----------
const fresh=()=>({v:1,n:0,lv:{main:0},stats:{},best:0,last:'',streak:0,daily:{},finds:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'gokvn'),HB=GokHabit({id:'gok-vietnam',get:()=>S,things:'treasures',score:n=>lamps(n)});
const HP=GokHealth({get:()=>S,asking:()=>view==='sail'&&!busy,save:()=>save(),late(){msg='';HP.hurt(S.cur);finish(0,'b')}});
let S=fresh(),view='home',end=null,msg='',busy=false;
// A game saved when players still chose the difficulty has no mix yet.
const old=()=>{const C=S.cur;if(C&&!C.mix){C.mix=LV.mix(S.lv.main,kit(Math.random));if(C.step==='pick')slot()}};
const load=o=>{if(o&&o.v===1){S={...fresh(),...o,lv:o.lv||LV.from(o.stats)};old()}};
const save=()=>STORE.write(S);
// Use the copy from the account if it has more answered questions than this browser.
const link=()=>STORE.connect(d=>{if(d&&d.v===1&&d.n>S.n){const{cur,end}=S;load({...d,cur,end});if(view==='home')render()}return S});
STORE.onchange(()=>{const e=$('#saved');if(e)e.textContent=STORE.note()});

// ---------- building a voyage ----------
// A round is {era}, {q:number} for a set question, or {order:true}.
const PLAY={daily:'Today’s voyage',free:'New voyage',era:'Era practice',fix:'Second chances',back:'Comeback questions',duel:'Question set'};
const roundsMax=C=>HB.worth(C,C.plan.length*3);
// isQuiz: a topic question, not a special round. nth: how many of them came before this one. stock: how many the bank has of each difficulty.
const isQuiz=p=>p.era!==undefined,nth=C=>C.plan.slice(0,C.i).filter(isQuiz).length,stock=t=>[1,2,3].map(n=>Q.filter(q=>q[0]===t&&q[1]===n).length);
function start(kind,era,code,guest){const D=kind==='duel'&&HB.read(code);const seed=kind==='daily'?HB.daily(day()):D?D.code:String(Math.random()),k=kit(seeded(seed));
 const plan=kind==='era'?Array.from({length:5},()=>({era})):kind==='fix'||kind==='back'?(kind==='back'?HB.due():HB.toFix()).slice(0,7).map(q=>({q})):[...ERAS.map((_,i)=>({era:i})),{order:true}];
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),era,seed,plan,mix:LV.mix(D?D.passes:S.lv.main,k,kind==='era'&&stock(era)),i:0,lit:0,log:[],used:[]};if(kind==='daily')S.cur.day=day();slot();view='sail';Voyage.jump(eraNow());Voyage.mood('idle');save();render()}
function eraNow(){const C=S.cur,r=C.plan[C.i];return r.order?7:r.q!==undefined?Q[r.q][0]:r.era}
function slot(){const C=S.cur,r=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i));msg='';Object.assign(C,{tries:0,out:[],res:null,boss:false,solo:false,loss:0,q:null,ev:null,set:[]});HP.ask(C);
 if(r.order){const n=EVENTS.length,b=[0,1,2,3].map(j=>{const lo=Math.floor(j*n/4),hi=Math.floor((j+1)*n/4);const l=Array.from({length:hi-lo},(_,i)=>lo+i);return HB.fixed(C)?k.pick(l):+HB.rare(l.map(i=>'e'+i),k)[0].slice(1)});C.ev=k.mix(b);if(C.ev.every((x,i)=>x===b[i]))C.ev.reverse();HB.saw(C,...b.map(i=>'e'+i));C.step='ask'}
 else if(r.q!==undefined)ask(r.q);
 else{const list=(era,t)=>Q.map((_,i)=>i).filter(i=>Q[i][0]===era&&Q[i][1]===t);ask(HB.fixed(C)?LV.deal(C,nth(C),t=>{const c=list(r.era,t).filter(i=>!C.used.includes(i));return c.length?k.pick(c):null}):HB.deal(C,k,{tiers:LV.tiers(C,nth(C)),topics:[r.era],list,build:i=>i}))}}
function ask(i){const C=S.cur;C.q=i;HB.saw(C,i);C.opts=kit(seeded(C.seed+'o'+i)).mix(Q[i][3]);C.step='ask'}

// ---------- answering ----------
// A wrong answer puts out one lantern, if any is lit.
const slip=C=>LV.lose(C,'lit',1),minus=C=>C.loss?`<p class="loss">−${lamps(C.loss)}</p>`:'';
const wrong=()=>{const C=S.cur;slip(C);Snd.bad();Voyage.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Voyage.mood('idle')},1100);save();render()};
function answer(v){const C=S.cur;if(busy||C?.step!=='ask'||C.q===null)return;const q=Q[C.q];C.tries++;if(v===q[3][0])return finish(C.tries===1?q[1]:1,C.tries===1?'g':'h');C.out.push(v);if(!HP.hurt(C)&&C.tries<LV.tries(C))return wrong();finish(0,'b')}
function tapEvent(x){const C=S.cur;if(C.step!=='ask')return;msg='';C.set=C.set.includes(x)?C.set.filter(y=>y!==x):C.set.concat(x);save();render()}
function checkOrder(){const C=S.cur,ok=[...C.ev].sort((a,b)=>a-b),hit=C.set.filter((x,i)=>x===ok[i]).length;if(C.set.length<4)return;C.tries++;if(hit===4)return finish(C.tries===1?3:1,C.tries===1?'g':'h');
 if(!HP.hurt(C)&&C.tries<2){msg=hit?`${hit} of 4 ${hit===1?'is':'are'} in the right place. One more try, for 1 lantern.`:'None are in the right place yet. One more try, for 1 lantern.';C.set=[];return wrong()}finish(0,'b')}
function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,i=C.q;m=HB.worth(C,m);C.step='done';C.res={m,mark,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv))};if(mark==='b')slip(C);C.lit+=m;C.log.push({mark,q:i});T.n++;
 if(i!==null){const k=Q[i][0],s=T.stats[k]=T.stats[k]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(i);if(mark==='g')T.miss=T.miss.filter(x=>x!==i);else if(!T.miss.includes(i))T.miss=T.miss.concat(i).slice(-30)}
 HB.note(C,i,mark,{reach:reach(C.lit),best:S.best,was:C.lit-m,now:C.lit});
 save();if(mark==='b'){Snd.bad();Voyage.mood('dizzy')}else{Snd.good();if(C.res.lv?.up||C.res.find||C.res.goal)setTimeout(Snd.good,420);Voyage.mood('happy')}render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>FINDS.map((_,i)=>i).filter(i=>FINDS[i][3]<=d);
async function next(){const C=S.cur;if(busy||C?.step!=='done')return;Voyage.mood('idle');
 if(!C.dead&&C.i+1<C.plan.length){const from=eraNow();C.i++;slot();save();const to=eraNow();if(to!==from){busy=true;Snd.row();render();await Voyage.go(to);busy=false;return}return render()}
 const e={dead:C.dead,kind:C.kind,era:C.era,lit:C.lit,lost:C.lost,max:roundsMax(C),log:C.log};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.lit>S.best;if(e.best)S.best=C.lit}
 if(C.kind==='daily'){if(!(C.day in S.daily)){S.daily[C.day]=C.lit;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.lit).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.lit);S.cur=null;end=e;view='end';Voyage.mood(e.dead?'idle':'happy');save();render()}

// ---------- sound ----------
const Snd=(()=>{let a;const tone=(f,t,d,ty='triangle',v=.13)=>{if(S.mute)return;try{a=a||new(window.AudioContext||webkitAudioContext);if(a.state==='suspended')a.resume().catch(()=>{});const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)}catch{}};
 // five-note scale, like a đàn tranh
 return{good(){[392,440,523,587,784].forEach((f,i)=>tone(f,i*.08,.4))},bad(){tone(196,0,.3);tone(165,.14,.4)},row(){[262,294,349,392,440,392].forEach((f,i)=>tone(f,i*.24,.4,'triangle',.07))},tap(){tone(440,0,.07,'triangle',.06)}}})();

// ---------- drawing the screens ----------
const ic=(s,v=24)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${s}</svg>`;
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
const lamp='<svg viewBox="0 0 20 26" aria-hidden="true"><path d="M10 1v4M10 20v5" stroke="#2b1519" stroke-width="2"/><rect x="2.500" y="5" width="15" height="15" rx="6.500" fill="#e8452e" stroke="#2b1519" stroke-width="1.800"/><path d="M7 6q-2 6 0 13M13 6q2 6 0 13" stroke="#ffd35c" stroke-width="1.600" fill="none"/></svg>';
const lamps=n=>`${n} lantern${n===1?'':'s'}`;
const RANK=[[0,'River beginner'],[7,'Deckhand'],[13,'Sailor'],[18,'Captain'],[23,'Admiral'],[27,'Dragon captain']];
const rank=(n,max)=>RANK.filter(r=>r[0]<=n*MAX/max).pop()[1];
const EI=['drum','trung','onepillar','general','bookabc','ngomon','longbien','skyline'];
const picOf=(q,opts,done)=>q[6]==='map'?VNART.map(opts,done?q[3][0]:null):VNART.pic(done&&q[7]||q[6]);

function hud(){const C=S.cur;$('#hud').innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home)}</button>`+LV.chip(S.lv.main))+'<span class="sp"></span>'+(view==='sail'?`<span class="pill" aria-label="${lamps(C.lit)}">${lamp}<b class="num">${C.lit}</b></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'')}

const findCard=(i,gold,head)=>{const f=FINDS[i];return`<div class="card find${gold?' hbgold':''}">${VNART.badge(f[2])}<div><b>${head}: ${f[0]}</b><p>${f[1]}</p></div></div>`};
const V={
home(){const C=S.cur,fix=HB.toFix(),done=S.daily[day()];
 return`${HB.today('main','Sail with Gok from the Hùng kings to today. Answer questions to light the lanterns on your boat.')}
 ${LV.card(S.lv.main,HP.line())}
 ${C?`<button class="big" data-a="resume">Continue your voyage<small>Stop ${C.i+1} of ${C.plan.length}, ${lamps(C.lit)} lit</small></button>`:''}
 <button class="big ${C?'alt':''}" data-a="daily">Today’s voyage<small>${done!==undefined?`You lit ${lamps(done)}. Play again with new questions`:'8 eras and a final round, new every day'}</small></button>
 ${HB.back()}
 <button class="big alt" data-a="free">New voyage<small>${S.best?`Your best is ${S.best} of ${MAX} lanterns`:'Different questions every time'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Second chances<small>${fix.length} question${fix.length>1?'s':''} to get right this time</small></button>`:''}
 <div class="row"><button class="flat" data-a="eras">Timeline and practice</button><button class="flat" data-a="finds">Treasures ${S.finds.length}/${FINDS.length}</button></div>
 <button class="flat wide" data-a="duel">Challenge a friend or parent</button>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>Each stop is one era. Easy questions light 1 lantern, medium 2 and hard 3.</p><p>A wrong answer puts out 1 lantern. If you miss, you get a hint and a second try for 1 lantern.</p><p>The last round asks you to put four events in order.</p><p>Every finished voyage can bring up a treasure. The best ones need more lanterns.</p></details>
 <p id="saved">${STORE.note()}</p>`},
sail(){const C=S.cur,n=C.plan.length,r=C.plan[C.i],e=ERAS[eraNow()],dots=`<div class="dots" role="img" aria-label="Stop ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?C.log[i].mark:i===C.i?'now':''}"></i>`).join('')}</div>`;
 return HP.strip(C)+dots+`<div class="era"><h2>${r.order?'Final round':e.n}</h2>${r.order?'':`<p><b>${e.d}</b></p>`}</div>`+(r.order?orderCard(C):qCard(C))},
end(){const e=end,bad=e.log.filter(x=>x.mark==='b'&&x.q!==null),ok=e.log.filter(x=>x.mark==='g').length;
 return`${HP.over(e)}<h2>${rank(e.lit,e.max)}</h2><p class="num depth">${lamp}${e.lit}<small>of ${e.max}</small></p><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${lamps(e.lost)}.`:''}${e.best?' That is your new best!':''}</p>
 ${e.find===undefined?'':findCard(e.find,false,'Treasure found')}
 ${LV.card(S.lv.main,HP.line())}
 ${HB.end(e,e.lit,S.best)}
 <button class="big" data-a="again">${e.kind==='duel'?'New question set':e.kind==='era'?'Practise this era again':'Sail again'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Look at these again</h2>${bad.map(({q:i})=>{const q=Q[i];return`<div class="card ask">${picOf(q,q[3],true)}<p class="q">${q[2]}</p><p><b>Answer: ${q[3][0]}</b></p><p>${q[5]}</p></div>`}).join('')}`:''}`},
eras(){return`<div class="top"><h2>Timeline</h2><button class="flat" data-a="home">Back</button></div><p>Eight eras, oldest first. Practise one for 5 questions.</p><div class="tl">${ERAS.map((e,i)=>{const[a,b]=S.stats[i]||[0,0];return`<div class="card">${VNART.badge(EI[i])}<div><h3>${e.n}</h3><p class="d">${e.d}</p></div><p class="t">${e.t}</p><div class="z"><div class="m"><i style="width:${a?b/a*100:0}%"></i></div><span>${a?`${b} of ${a} right`:'Not tried yet'}</span><button data-a="era" data-v="${i}" aria-label="Practise ${e.n}">Practise</button></div></div>`}).join('')}</div>`},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>Treasures</h2><button class="flat" data-a="home">Back</button></div><p>Finish a voyage to bring one up. More lanterns reach rarer treasures. ${HB.goldLine()}</p><div class="finds">${FINDS.map((f,i)=>S.finds.includes(i)?`<div class="card${HB.gold(i)}">${VNART.badge(f[2])}<p><b>${f[0]}</b></p><p>${f[1]}</p></div>`:`<div class="card lock">${VNART.badge(f[2])}<p><b>Not found yet</b></p><p>Needs ${lamps(f[3])}</p></div>`).join('')}</div>`}};

const result=(C,why)=>{const r=C.res;return`<p class="res ${r.mark==='b'?'no':'ok'}">${r.mark==='b'?C.late?'Time’s up!':'Not this time':(r.mark==='h'?'Got it on the second try':'Right!')+(r.m?` +${lamps(r.m)}`:'')}</p>${r.mark==='b'?minus(C):''}${LV.after(r.lv)}${HP.after(C)}${why}</div>${HB.after(C,findCard,false)}<button class="${HB.next(C)}" id="next" data-a="next">${!C.dead&&C.i+1<C.plan.length?(C.plan[C.i+1].era===undefined||C.kind==='era'?'Next':'Sail on'):'See your lanterns'}</button>`};
function qCard(C){const q=Q[C.q],done=C.step==='done',map=q[6]==='map';
 let h=`<div class="card ask">${LV.tag(C,'',q[1],lamps(HB.worth(C,q[1])))}${picOf(q,C.opts,done)}<p class="q">${q[2]}</p>`;
 if(C.tries&&!done)h+=`${minus(C)}<p class="hint">Not quite. Hint: ${q[4]} One more try for ${lamps(HB.worth(C,1))}.</p>`;
 h+=`<div class="opts">${C.opts.map((o,i)=>done&&o!==q[3][0]&&!C.out.includes(o)?'':`<button class="opt ${C.out.includes(o)?'no':done&&o===q[3][0]?'yes':''}" data-a="opt" data-v="${i}" ${done||C.out.includes(o)?'disabled':''}>${map?`<i>${'ABCD'[i]}</i>`:''}<span>${o}</span></button>`).join('')}</div>`;
 return done?h+result(C,`<p>${q[5]}</p>`):h+'</div>'}
function orderCard(C){const done=C.step==='done',list=done?[...C.ev].sort((a,b)=>a-b):C.ev;
 let h=`<div class="card"><p class="q">${done?'The right order':'Tap these events in order, oldest first.'}</p>`;if(msg)h+=`${minus(C)}<p class="hint">${msg}</p>`;
 h+=`<div class="opts">${list.map((x,i)=>{const e=EVENTS[x],k=C.set.indexOf(x);return`<button class="opt ev ${done?(k===i?'yes':'miss'):k>=0?'on':''}" data-a="ev" data-v="${x}" ${done?'disabled':`aria-pressed="${k>=0}"`}>${VNART.badge(e[3])}<span>${e[1]}</span>${done?`<b>${e[2]}</b>`:`<i>${k>=0?k+1:''}</i>`}</button>`}).join('')}</div>`;
 return done?h+result(C,''):h+`</div><button class="big" data-a="check" ${C.set.length<4?'disabled':''}>Check the order</button>`}

let shown='';
function render(){if(view==='sail'&&!S.cur)view='home';if(view==='end'&&!end)view='home';const C=S.cur;app.className=view==='home'?'home':view==='sail'?'ask':'';const id=view+(view==='sail'?C.i+C.step:''),y=panel.scrollTop;panel.innerHTML=V[view]();hud();
 view==='sail'?Voyage.lights(C.lit,roundsMax(C)):view==='end'?Voyage.lights(end.lit,end.max):Voyage.lights(S.best);
 if(id!==shown){shown=id;panel.scrollTop=0;panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='sail'&&C.step==='done'){$('#live').textContent=panel.querySelector('.res').textContent;panel.querySelector('#next').scrollIntoView({block:'nearest'})}else $('#live').textContent=msg||(view==='sail'&&C.tries?'Not quite. Try again.':'')}
const goHome=()=>{view='home';Voyage.jump(0);Voyage.mood('idle');render()};
const A={home:goHome,mute(){S.mute=!S.mute;save();hud()},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(S.lv.main).l)),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,end.code,{first:end.lit})},
era:v=>start('era',+v),
 eras(){view='eras';render()},finds(){view='finds';render()},resume(){view='sail';Voyage.jump(eraNow());render()},
 opt(v){answer(S.cur.opts[v])},ev:v=>tapEvent(+v),check:checkOrder,next,
 again(){const e=end;if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due().length?start('back'):goHome();e.kind==='era'?start('era',e.era):e.kind==='fix'?(HB.toFix().length?start('fix'):goHome()):start('free')},
 async copy(_,b){const e=end,t=`GOK Vietnam History Voyage (${e.kind==='era'?ERAS[e.era].n:PLAY[e.kind]}): ${e.lit} of ${e.max} lanterns, ${rank(e.lit,e.max)}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||(busy&&b.dataset.a!=='mute'))return;if(!['opt','next','check'].includes(b.dataset.a))Snd.tap();A[b.dataset.a](b.dataset.v,b)});

const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';end=d.end||null;msg=d.msg||''}if(view==='sail'&&S.cur)Voyage.jump(eraNow());render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,end,msg}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
