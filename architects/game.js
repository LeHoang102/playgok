{
const $=s=>document.querySelector(s),app=$('#app'),panel=$('#panel');
const M=[0,2,4,7],LOSS=1,BONUS=1,KEY='gok-arch-v1';
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);
const SUB={design:'Design',tech:'Technical',mix:'Mix'},fl=n=>n+(n===1?' floor':' floors');

// ---------- random numbers: seeded for the daily dig ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({R,int:(a,b)=>a+Math.floor(R()*(b-a+1)),pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress ----------
const fresh=()=>({v:1,n:0,lv:{main:0},sub:'mix',stats:{},best:{},last:'',streak:0,daily:{},finds:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'gok'),HB=GokHabit({id:'gok-architects',get:()=>S,same:(a,b)=>a.id===b.id&&a.q===b.q,things:'sketches',score:n=>fl(n)});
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
// A fixed question is known by its drawing, a calculated one by g and its place in the list, a mark-up by drawing and part.
const L=BANK.list,idOf=i=>i<BANK.fixed?L[i][6]:'g'+(i-BANK.fixed);
// Shared sets pick with make(), so a code always gives the same questions. All other runs use HB.deal, which knows what was seen.
function make(topic,tier,k,used){let c=L.map((_,i)=>i).filter(i=>L[i][0]===topic&&L[i][1]===tier&&!used.includes(idOf(i)));if(!c.length)return null;
 return build(k.pick(c),k)}
function build(i,k){const[topic,tier]=L[i],id=idOf(i);
 if(i<BANK.fixed){const[,,q,o,hint,why,pic]=L[i];return{id,topic,tier,q,pic,opts:k.mix(o),ok:o[0],hint,why}}
 const{svg,opts,...q}=L[i][2](k);return{id,topic,tier,pic:svg,...q,...(opts?{opts:k.mix(opts),ok:opts[0]}:{})}}
const spotQ=(d,i)=>{const m=PIC.spots[d].m,[, , , ,name,clue]=m[i],ok='ABCDEFG'[i];return{id:'mark-'+d+i,topic:'spot',tier:2,spot:[d,i],q:`Which letter marks the ${name}?`,opts:m.map((_,j)=>'ABCDEFG'[j]),ok,hint:clue+'.',why:`${ok} is the ${name}. ${clue}.`}};
const picOf=(q,done,out=[])=>q.spot?PIC.spot(q.spot[0],done?q.spot[1]:-1,out.map(x=>q.opts.indexOf(x))).replace('class="pic mark',`class="pic mark${done?' done':''}`):q.pic.startsWith('<svg')?q.pic:PIC.show(q.pic);
const topicName=t=>t==='spot'?'Mark up the drawing':BANK.topics[t];

// isQuiz: a topic question, not a special round. nth: how many of them came before this one. stock: how many the bank has of each difficulty.
const isQuiz=p=>typeof p==='string',nth=C=>C.plan.slice(0,C.i).filter(isQuiz).length,stock=t=>[1,2,3].map(n=>L.filter(q=>q[0]===t&&q[1]===n).length);
function start(kind,topic,code,guest){const D=kind==='duel'&&HB.read(code);if(D)S.sub=Object.keys(SUB)[D.v]||'mix';const sub=S.sub,seed=kind==='daily'?HB.daily(`${day()}|arch|${sub}`):D?D.code:String(Math.random()),k=kit(seeded(seed));let plan;
 if(kind==='topic')plan=Array(5).fill(topic);
 else if(kind==='fix'||kind==='back')plan=(kind==='back'?HB.due():HB.toFix()).slice(0,7).map(q=>({q}));
 else{const a=k.mix(BANK.sets.design),b=k.mix(BANK.sets.tech),one=sub==='design'?a:b,t=sub==='mix'?[a[0],b[0],a[1],b[1],a[2]]:[...one,k.pick(one.slice(0,3))];
  let ds=Object.keys(PIC.spots);const spots=PIC.spots;let d,m;if(D){d=k.pick(ds);m=k.int(0,spots[d].m.length-1)}else{const last=d=>Math.max(...spots[d].m.map((_,i)=>HB.age('mark-'+d+i))),lo=Math.min(...ds.map(last));d=k.pick(ds.filter(d=>last(d)===lo));m=+HB.rare(spots[d].m.map((_,i)=>'mark-'+d+i),k)[0].slice(5+d.length)}
  plan=[t[0],t[1],{spot:[d,m]},t[2],t[3],{name:D?k.int(0,BANK.names.length-1):+HB.rare(BANK.names.map((_,i)=>'n'+i),k)[0].slice(1)},t[4]]}
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),sub:kind==='fix'||kind==='back'?'fix':sub,topic,seed,plan,mix:LV.mix(D?D.passes:S.lv.main,k,topic&&stock(topic)),i:0,depth:0,combo:0,log:[],used:[]};if(kind==='daily')S.cur.day=day();slot();view='dig';Scene.jump(0);Scene.mood('idle');save();render()}
function slot(){const C=S.cur,p=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i));typed='';msg='';C.tries=0;C.out=[];C.res=null;HP.ask(C);C.boss=C.solo=false;C.loss=0;C.q=null;C.nm=null;C.said='';C.step='ask';
 if(p.q)C.q=p.q;else if(p.spot)C.q=spotQ(...p.spot);else if(p.name>=0)C.nm={i:p.name};
 else C.q=HB.fixed(C)?LV.deal(C,nth(C),x=>make(p,x,k,C.used)):HB.deal(C,k,{tiers:LV.tiers(C,nth(C)),topics:C.topic?[p]:[p,...(C.sub==='mix'?Object.keys(BANK.topics):BANK.sets[C.sub]).filter(t=>t!==p)],list:(t,x)=>L.map((_,i)=>i).filter(i=>L[i][0]===t&&L[i][1]===x).map(idOf),made:id=>/^g\d/.test(id),build:id=>build(L.findIndex((_,i)=>idOf(i)===id),k)});
 C.nm?HB.saw(C,'n'+C.nm.i):HB.sawQ(C,C.q,/^g\d/.test(C.q.id))}

// ---------- answering ----------
// A wrong answer takes away LOSS, but never more than the player has.
const slip=C=>{if(LV.lose(C,'depth',LOSS))Scene.jump(C.depth)},minus=C=>{const n=C.loss;return n?`<p class="loss">−${fl(n)}</p>`:''};
const parse=s=>{s=s.replace(/[\s,]/g,'');return/^(\d+\.?\d*|\.\d+)$/.test(s)?+s:null};
const wobble=C=>{Snd.bad();Scene.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Scene.mood('idle')},1100)};
function answer(v){if(busy)return;const C=S.cur;if(!C||C.step!=='ask')return;if(C.nm)return nameIt(v);const q=C.q;if(C.out.includes(v)&&q.opts)return;let right;
 if(q.opts)right=v===q.ok;else{const x=parse(v);if(x===null){msg=v?'I can’t read that number. Try again.':'Type your answer first.';return render()}right=Math.abs(x-q.a)<1e-6}
 msg='';C.tries++;if(right)return finish(C.tries===1?M[q.tier]:Math.floor(M[q.tier]/2),C.tries===1?'g':'h');
 C.out.push(v);typed='';if(!HP.hurt(C)&&C.tries<LV.tries(C)){slip(C);wobble(C);save();return render()}finish(0,'b')}
function nameIt(v){const C=S.cur,d=BANK.names[C.nm.i],t=v.trim();if(!t){msg='Type your answer first.';return render()}const m=BANK.match(d,t);C.tries++;
 if(m){C.said=m.name;return finish(M[m.tier],'n'+m.tier)}
 typed='';msg=`“${esc(t)}” is not on Gok’s list. The list is not complete, so it may still be right. Try another one.`;if(C.tries>=3){HP.hurt(C);return finish(0,'b')}wobble(C);save();render()}
async function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,q=C.q,first=mark==='g'||mark[0]==='n';C.combo=first?C.combo+1:0;const bonus=C.combo>=3?BONUS:0;m=HB.worth(C,m);C.res={m,bonus,mark,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv))};C.step='done';C.log.push({mark,q:mark==='b'&&q?q:null});if(mark==='b')slip(C);C.depth+=m+bonus;T.n++;
 if(q){const s=T.stats[q.topic]=T.stats[q.topic]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(q.id);
  const same=x=>x.id===q.id&&x.q===q.q;if(mark==='g')T.miss=T.miss.filter(x=>!same(x));else if(!T.miss.some(same))T.miss=T.miss.concat(q).slice(-20)}
 HB.note(C,q,mark,{reach:reach(C.depth),best:S.best[C.sub]||0,was:C.depth-m-bonus,now:C.depth});
 save();if(m){busy=true;Snd.dig();render();await Scene.go(C.depth,hud);busy=false;if(S.cur!==C)return;Snd.good();if(C.res.lv?.up||C.res.find||C.res.goal)setTimeout(Snd.good,300)}else{Snd.bad();Scene.mood('dizzy')}render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>d>0?FINDS.map((_,i)=>i).filter(i=>FINDS[i].l<=Scene.layer(d)):[];
function next(){const C=S.cur;if(busy||!C)return;if(!C.dead&&C.i+1<C.plan.length){C.i++;slot();Scene.mood('idle');save();return render()}
 const e={dead:C.dead,depth:C.depth,lost:C.lost,log:C.log,kind:C.kind,sub:C.sub,topic:C.topic};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.depth>(S.best[C.sub]||0);if(e.best)S.best[C.sub]=C.depth}
 if(C.kind==='daily'){const k=C.day+'|'+C.sub;if(!(k in S.daily)){S.daily[k]=C.depth;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.depth).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.depth);S.cur=null;S.end=e;view='end';Scene.mood(e.dead?'idle':'happy');save();render()}

// ---------- the sketchbook: one landmark for each finished tower ----------
const FINDS=[
{l:0,p:'pyramid',n:'Great Pyramid of Giza',f:'It was the tallest building in the world for over 3,800 years.'},
{l:0,p:'parthenon',n:'Parthenon, Athens',f:'Hardly a line in it is truly straight. Its floor and columns curve very slightly.'},
{l:1,p:'pagoda',n:'Five-storey pagoda',f:'Japanese timber pagodas flex in earthquakes, and very few have ever fallen in one.'},
{l:1,p:'cathedral',n:'Notre-Dame, Paris',f:'Begun in 1163. It reopened in December 2024 after the fire of 2019.'},
{l:2,p:'florence',n:'Florence Cathedral dome',f:'It is still the largest brick dome in the world.'},
{l:2,p:'rotonda',n:'Villa Rotonda, Vicenza',f:'Palladio gave it the same temple front on all four sides.'},
{l:3,p:'savoye',n:'Villa Savoye, Poissy',f:'Its ground floor curves to match the turning circle of a car.'},
{l:3,p:'falling',n:'Fallingwater, Pennsylvania',f:'Its terraces cantilever over the stream, and were strengthened in 2002.'},
{l:4,p:'pompidou',n:'Centre Pompidou, Paris',f:'Its pipes are colour-coded: blue for air, green for water, yellow for electricity.'},
{l:4,p:'sydney',n:'Sydney Opera House',f:'All its shells are cut from the surface of one imaginary sphere.'},
{l:5,p:'bosco',n:'Bosco Verticale, Milan',f:'Two towers by Stefano Boeri’s studio, with hundreds of trees on their balconies.'},
{l:5,p:'mbs',n:'Marina Bay Sands, Singapore',f:'Its SkyPark is 340 m long and reaches far out past the last tower.'}];
const ic=(s,v=90)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${s}</svg>`;

// ---------- sound ----------
const Snd=(()=>{let a;const tone=(f,t,d,ty='triangle',v=.13)=>{if(S.mute)return;try{a=a||new(window.AudioContext||webkitAudioContext);if(a.state==='suspended')a.resume().catch(()=>{});const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)}catch{}};
 return{good(){[523,659,784].forEach((f,i)=>tone(f,i*.09,.25))},bad(){tone(180,0,.25,'square',.06);tone(130,.12,.3,'square',.06)},dig(){for(let i=0;i<9;i++)tone(90+i%2*35,i*.08,.09,'sawtooth',.06)},tap(){tone(420,0,.06,'triangle',.06)}}})();

// ---------- drawing the screens ----------
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
function hud(d){const h=$('#hud');if(typeof d==='number'){const e=h.querySelector('#dep');if(e)e.textContent=fl(d);paint(d);return}
 h.innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home,24)}</button>`+LV.chip(S.lv.main))+'<span class="sp"></span>'+(view==='dig'?`<span class="pill"><b class="num" id="dep">${fl(S.cur.depth)}</b></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on,24)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'')}
function paint(d){document.documentElement.style.setProperty('--ui',Scene.LAYERS[Scene.layer(d)].ui)}
const ansText=q=>q.spot?`${q.ok}, the ${PIC.spots[q.spot[0]].m[q.spot[1]][4]}`:q.ok||BANK.fmt(q.a)+(q.unit==='%'?'':' ')+q.unit;

const findCard=(i,gold,head)=>{const f=FINDS[i];return`<div class="card find${gold?' hbgold':''}">${PIC.show(f.p)}<div><b class="lab">${head}: ${f.n}</b><p>${f.f}</p></div></div>`};
const V={
home(){const C=S.cur,fix=HB.toFix(),b=S.best[S.sub],done=S.daily[day()+'|'+S.sub];
 return`${HB.today('main','Answer architecture questions to raise Gok’s tower, from temple to sky garden.')}
 <div class="subs" role="group" aria-label="Subject">${Object.entries(SUB).map(([k,v])=>`<button data-a="sub" data-v="${k}" aria-pressed="${S.sub===k}">${v}</button>`).join('')}</div>
 ${LV.card(S.lv.main,HP.line())}
 ${C?`<button class="big" data-a="resume">Continue your tower<small>Question ${C.i+1} of ${C.plan.length}, ${fl(C.depth)} so far</small></button>`:''}
 <button class="big ${C?'alt':''}" data-a="daily">Today’s tower<small>${done!==undefined?`You built ${fl(done)}. Play again with new questions`:'7 questions, new every day'}</small></button>
 ${HB.back()}
 <button class="big alt" data-a="free">Unlimited towers<small>${b?`Your best is ${fl(b)}`:'New questions every time'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Snag list<small>${fix.length} question${fix.length>1?'s':''} to put right</small></button>`:''}
 <div class="row"><button class="flat" data-a="topics">Topics and progress</button><button class="flat" data-a="finds">Sketchbook ${S.finds.length}/${FINDS.length}</button></div>
 <button class="flat wide" data-a="duel">Challenge a friend or parent</button>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>Harder questions add more floors: easy 2, medium 4, hard 7. Every wrong answer takes away 1 floor.</p><p>If you miss, you get a hint and a second try for half the floors.</p><p>In a mark-up round, tap the right letter on the drawing.</p><p>In a “Name one” round, many answers are right and rarer ones add more floors. We chose the ratings, they do not come from other players. You only lose points there if all three tries miss.</p><p>From three right in a row, each right answer adds an extra floor until you miss.</p><p>Technical questions teach general principles. Check your local code before you use a figure on a real project.</p></details>
 <p id="saved">${STORE.note()}</p>`},
dig(){const C=S.cur,n=C.plan.length,dots=`<div class="dots" role="img" aria-label="Question ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?(C.log[i].mark[0]==='n'?'g':C.log[i].mark):i===C.i?'now':''}"></i>`).join('')}</div>`;
 const streak=C.step==='ask'&&!C.tries&&C.combo>=2?`<p class="fine">${C.combo} in a row! The next right answer adds an extra floor.</p>`:'';
 return HP.strip(C)+dots+streak+(C.nm?nameCard(C):qCard(C))},
end(){const e=S.end,l=Scene.LAYERS[Scene.layer(e.depth)],bad=e.log.filter(x=>x.q),ok=e.log.filter(x=>x.mark==='g'||x.mark[0]==='n').length;
 return`${HP.over(e)}<h2>${e.depth?l.name:'Still on the ground'}</h2><p class="num depth">${fl(e.depth)}</p><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${fl(e.lost)}.`:''}${e.best?' That is your new best!':''}${e.depth>=40?' You reached the garden in the sky!':''}</p>
 ${e.find===undefined?'':findCard(e.find,false,'New sketch')}
 ${LV.card(S.lv.main,HP.line())}
 ${HB.end(e,e.depth,S.best[e.sub]||0)}
 <button class="big" data-a="again">${e.kind==='duel'?'New question set':e.kind==='topic'?'Build with this topic again':e.kind==='fix'&&HB.toFix().length?'Back to the snag list':'Build another tower'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Look at these again</h2>${bad.map(({q})=>`<div class="card"><p class="q">${q.q}</p>${picOf(q,true)}<p class="lab">Answer: ${ansText(q)}</p><p>${q.why}</p></div>`).join('')}`:''}`},
topics(){const row=k=>{const[a,b]=S.stats[k]||[0,0],p=a?Math.round(b/a*100):0;return`<div class="tp"><b>${topicName(k)}</b><div class="m"><i style="width:${p}%"></i></div><span>${a?`${b} of ${a} right first time`:'Not tried yet'}</span>${k==='spot'?'':`<button data-a="topic" data-v="${k}" aria-label="Build with ${topicName(k)}">Build</button>`}</div>`};
 return`<div class="top"><h2>Topics</h2><button class="flat" data-a="home">Back</button></div><p>Bars show how often you were right first time. Build with one topic for 5 questions.</p>${['design','tech'].map(s=>`<h2>${SUB[s]}</h2><div>${BANK.sets[s].map(row).join('')}</div>`).join('')}<h2>In every tower</h2><div>${row('spot')}</div>`},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>Sketchbook</h2><button class="flat" data-a="home">Back</button></div><p>Each tower earns a new sketch. Taller towers earn later ones. ${HB.goldLine()}</p><div class="finds">${FINDS.map((f,i)=>S.finds.includes(i)?`<div class="card${HB.gold(i)}">${PIC.show(f.p)}<b class="lab">${f.n}</b><p>${f.f}</p></div>`:`<div class="card lock">${PIC.show(f.p)}<b class="lab">${Scene.LAYERS[f.l].name}</b><p>Build ${fl(Scene.LAYERS[f.l].at||1)} to earn it.</p></div>`).join('')}</div>`}};
const pad=()=>`<div class="keys">${['7','8','9','⌫','4','5','6','00','1','2','3','.','0'].map(k=>`<button data-a="key" data-v="${k}" ${k==='⌫'?'aria-label="Delete"':''}>${k}</button>`).join('')}<button class="go" data-a="send">Build</button></div>`;
function result(C,why,extra=''){const r=C.res,t=r.mark==='b'?`<p class="res no">${C.late?'Time’s up!':'No floors this time'}</p>${minus(C)}`:`<p class="res ok">${r.mark==='h'?'Got it on the second try':{n1:'Good one',n2:'Clever answer',n3:'Rare answer!'}[r.mark]||'Right!'} +${fl(r.m+r.bonus)}</p>`;
 return`${t}${LV.after(r.lv)}${HP.after(C)}${r.bonus?`<p class="fine">Includes an extra floor for ${C.combo} in a row.</p>`:''}${extra}<p>${why}</p></div>${HB.after(C,findCard,busy)}<button class="${HB.next(C)}" id="next" data-a="next" ${busy?'disabled':''}>${!C.dead&&C.i+1<C.plan.length?'Next':'See your tower'}</button>`}
function qCard(C){const q=C.q,done=C.step==='done';let h=`<div class="card">${LV.tag(C,topicName(q.topic),q.tier,fl(HB.worth(C,M[q.tier])))}<p class="q">${q.q.replace(/(\d) (mm|m|m²|°C)(?![a-z])/g,'$1\u00a0$2')}</p>${picOf(q,done,C.out)}`;
 if(q.opts)h+=`<div class="opts ${q.spot?'abc':''}">${q.opts.map((o,i)=>`<button class="opt ${C.out.includes(o)?'no':done&&o===q.ok?'yes':''}" data-a="opt" data-v="${i}" ${done||C.out.includes(o)?'disabled':''}>${o}</button>`).join('')}</div>`;
 if(done)return h+result(C,q.why,q.opts?'':`<p class="lab">Answer: ${ansText(q)}</p>`);
 if(C.tries)h+=`${minus(C)}<p class="hint">${q.opts?'':`Not ${esc(C.out[0])}. `}Hint: ${q.hint} One more try for ${fl(HB.worth(C,Math.floor(M[q.tier]/2)))}.</p>`;
 if(msg)h+=`<p class="hint">${msg}</p>`;
 if(!q.opts)h+=`<div class="ans"><output id="out">${esc(typed)}</output><span>${q.unit}</span></div>${pad()}`;
 return h+'</div>'}
function nameCard(C){const d=BANK.names[C.nm.i],done=C.step==='done';let h=`<div class="card"><p class="q">${d.q}</p>${PIC.show(d.pic)}`;
 if(done)return h+result(C,d.why,C.said?`<p>Your answer: <b class="lab">${esc(C.said)}</b></p>`:msg?`<p>${msg.replace(' Try another one.','')}</p>`:'');
 h+='<p>Many answers are right. Rarer ones add more floors, up to 7.</p>';if(msg)h+=`<p class="hint">${msg}${C.tries?` ${3-C.tries} ${C.tries===2?'try':'tries'} left.`:''}</p>`;
 return h+`<form id="nf"><div class="ans"><input id="word" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="Your answer" placeholder="Type your answer" value="${esc(typed)}"></div><button class="big" style="margin-top:12px">Build</button></form></div>`}

let shown='';
function render(){if(view==='dig'&&!S.cur)view='home';if(view==='end'&&!S.end)view='home';app.className=view==='home'?'home':view==='dig'?'ask':'';const id=view+(S.cur&&view==='dig'?S.cur.i+S.cur.step:''),y=panel.scrollTop;panel.innerHTML=V[view]();hud();Scene.best(view==='dig'&&['daily','free'].includes(S.cur.kind)?S.best[S.cur.sub]||0:0);
 if(!busy)paint(view==='dig'?S.cur.depth:view==='end'?S.end.depth:0);
 if(id!==shown){shown=id;panel.scrollTop=0;panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='dig'&&S.cur.step==='done'){$('#live').textContent=panel.querySelector('.res').textContent;panel.querySelector('#next').scrollIntoView({block:'nearest'})}else{$('#live').textContent=msg;if(view==='dig'&&(S.cur.tries||msg))panel.querySelector('.hint')?.scrollIntoView({block:'nearest'})}}
const type=k=>{if(k==='⌫')typed=typed.slice(0,-1);else if((typed+k).length<=9)typed+=k;const o=$('#out');if(o)o.textContent=typed};
const goHome=()=>{view='home';Scene.jump(0,true);Scene.mood('idle');render()};
const A={home:goHome,mute(){S.mute=!S.mute;save();hud()},sub(v){S.sub=v;save();render();panel.querySelector(`[data-v=${v}]`).focus()},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(S.lv.main).l,Object.keys(SUB).indexOf(S.sub))),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,S.end.code,{first:S.end.depth})},
 topic:v=>start('topic',v),topics(){view='topics';render()},finds(){view='finds';render()},resume(){view='dig';Scene.jump(S.cur.depth);render()},
 opt(v){if(view==='dig'&&S.cur.q?.opts)answer(S.cur.q.opts[v])},key:type,send(){answer(typed)},next,
 again(){const e=S.end;if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due().length?start('back'):goHome();if(e.kind==='topic')start('topic',e.topic);else if(e.kind==='fix')HB.toFix().length?start('fix'):goHome();else{S.sub=e.sub;start('free')}},
 async copy(_,b){const e=S.end,t=`GOK Architects ${e.kind==='daily'?'daily tower':'tower'} (${e.kind==='topic'?topicName(e.topic):SUB[e.sub]||(e.kind==='back'?'Comeback':'Snag list')}): ${fl(e.depth)}, ${e.depth?Scene.LAYERS[Scene.layer(e.depth)].name:'still on the ground'}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||(busy&&b.dataset.a!=='mute'))return;if(b.dataset.a!=='opt'&&b.dataset.a!=='send')Snd.tap();A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('submit',e=>{e.preventDefault();typed=$('#word').value;answer(typed)});
document.addEventListener('input',e=>{if(e.target.id==='word')typed=e.target.value});
document.addEventListener('keydown',e=>{if(!$('#out')||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[0-9./]$/.test(e.key)){e.preventDefault();type(e.key)}else if(e.key==='Backspace'){e.preventDefault();type('⌫')}else if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();answer(typed)}});

const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';typed=d.typed||'';msg=d.msg||''}Scene.init($('#cv'));const n=view==='dig'&&S.cur?S.cur.depth:view==='end'&&S.end?S.end.depth:-1;Scene.jump(Math.max(0,n),n<0);render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,typed,msg}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
