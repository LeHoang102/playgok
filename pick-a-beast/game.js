{
const $=s=>document.querySelector(s),app=$('#app'),panel=$('#panel');
const M=[0,100,200,350],LOSS=50,BONUS=50,KEY='gok-beast-v1',B=BANK;
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);
const num=n=>n.toLocaleString('en');

// ---------- random numbers: seeded for the daily stage ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({R,int:(a,b)=>a+Math.floor(R()*(b-a+1)),pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress ----------
const fresh=()=>({v:1,n:0,lv:{main:0},stats:{},best:0,last:'',streak:0,daily:{},finds:[],book:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'gok'),HB=GokHabit({id:'gok-beast',get:()=>S,same:(a,b)=>keyOf(a)===keyOf(b),key:q=>q.q+'|'+q.ok,score:n=>num(n)+' footprints'});
const HP=GokHealth({get:()=>S,asking:()=>view==='dig'&&!busy,save:()=>save(),late(){msg='';HP.hurt(S.cur);finish(0,'b')}});
let S=fresh(),view='home',typed='',msg='',busy=false;
const load=o=>{if(o&&o.v===1){S={...fresh(),...o,lv:o.lv||LV.from(o.stats)};Snd.mute=S.mute}};
const save=()=>STORE.write(S);
// Use the copy from the account if it has more answered questions than this browser.
const link=()=>STORE.connect(d=>{if(d&&d.v===1&&d.n>S.n){const{cur,end}=S;load({...d,cur,end});if(view==='home')render()}return S});
STORE.onchange(()=>{const e=$('#saved');if(e)e.textContent=STORE.note()});

// ---------- building questions ----------
const keyOf=q=>q.id+'|'+q.q+'|'+q.ok;
// Shared sets pick with make(), so a code always gives the same questions. All other runs use HB.deal, which knows what was seen.
function make(topic,tier,k,used){let c=B.list.map((q,i)=>i).filter(i=>B.list[i][0]===topic&&B.list[i][1]===tier&&!used.includes('f'+i));if(!c.length)return null;
 for(let tries=0;tries<12;tries++){const i=k.pick(c),q=build(i,k);if(!isGen(i)||!used.includes(keyOf(q))||tries===11)return q}return null}
const isGen=i=>typeof B.list[i][2]==='function';
function build(i,k){const r=B.list[i],[topic,tier]=r;if(!isGen(i))return{id:'f'+i,topic,tier,q:r[2],opts:k.mix(r[3]),ok:r[3][0],hint:r[4],why:r[5],pic:r[6]};
  const{opts,...z}=r[2](k),q={id:'g'+i,topic,tier,...z,opts:k.mix(opts),ok:opts[0]};return q}

// isQuiz: a topic question, not a special round. nth: how many of them came before this one. stock: how many the bank has of each difficulty.
const isQuiz=p=>typeof p==='string',nth=C=>C.plan.slice(0,C.i).filter(isQuiz).length,stock=t=>[1,2,3].map(n=>B.list.filter(q=>q[0]===t&&q[1]===n).length);
function start(kind,topic,code,guest){const D=kind==='duel'&&HB.read(code);const seed=kind==='daily'?HB.daily(day()):D?D.code:String(Math.random()),k=kit(seeded(seed));let plan;
 if(kind==='topic')plan=Array(5).fill(topic);else if(kind==='fix'||kind==='back')plan=(kind==='back'?HB.due():HB.toFix()).slice(0,7).map(q=>({q}));
 else{plan=k.mix(Object.keys(B.topics));plan.splice(3,0,{name:D?k.int(0,B.names.length-1):+HB.rare(B.names.map((_,i)=>'n'+i),k)[0].slice(1)})}
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),topic,seed,plan,mix:LV.mix(D?D.passes:S.lv.main,k,topic&&stock(topic)),i:0,pts:0,combo:0,log:[],used:[],on:[]};if(kind==='daily')S.cur.day=day();slot();view='dig';Stage.set(0,[]);Stage.mood('idle');save();render()}
function slot(){const C=S.cur,p=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i));typed='';msg='';C.tries=0;C.out=[];C.res=null;HP.ask(C);C.boss=C.solo=false;C.loss=0;C.q=null;C.nm=null;C.said='';
 if(p.q){C.q=p.q;C.step='ask'}else if(p.name!==undefined){C.nm=p.name;C.step='ask'}
 else{C.q=HB.fixed(C)?LV.deal(C,nth(C),x=>make(p,x,k,C.used)):HB.deal(C,k,{tiers:LV.tiers(C,nth(C)),topics:C.topic?[p]:[p,...Object.keys(B.topics).filter(t=>t!==p)],list:(t,x)=>B.list.map((_,i)=>i).filter(i=>B.list[i][0]===t&&B.list[i][1]===x).map(i=>(isGen(i)?'g':'f')+i),made:id=>id[0]==='g',build:id=>build(+id.slice(1),k)});C.step='ask'}
 C.q?HB.sawQ(C,C.q,C.q.id[0]==='g'):HB.saw(C,'n'+C.nm)}

// ---------- the animal that joins after a right answer ----------
const soft=n=>n.replace(/^(Parasauro|Pachycephalo|Tricera|Velocirap|Brachio)/,'$1&shy;');
const has=n=>Art.names.includes(n),tiles=q=>!q.text&&q.opts.every(has),shot=q=>q.sil||has(q.ok)?Art.beast(q.sil||q.ok):q.pic;
const joiner=C=>{const q=C.q,free=n=>!C.on.includes(n),a=q&&(q.sil||q.ok);if(a&&has(a)&&free(a))return a;const k=q?q.topic:{dino:'dino',fish:'fish',nofly:'bird',insect:'bug',seamam:'mam',reptile:'rep'}[B.names[C.nm].id];
 const pool=B.beasts.filter(x=>x.k===k&&free(x.n)).map(x=>x.n),fresh=pool.filter(n=>!S.book.includes(n));return HB.pick(fresh.length?fresh:pool)};

// ---------- answering ----------
// A wrong answer takes away LOSS, but never more than the player has.
const slip=C=>{if(LV.lose(C,'pts',LOSS))Stage.add(C.pts)},minus=C=>{const n=C.loss;return n?`<p class="loss">−${n} footprints</p>`:''};
const maxTries=C=>LV.tries(C);
function answer(v){if(busy)return;const C=S.cur;if(!C||C.step!=='ask')return;if(C.nm!==null)return nameIt(v);const q=C.q;msg='';C.tries++;
 if(v===q.ok)return finish(C.tries===1?M[q.tier]:M[q.tier]/2,C.tries===1?'g':'h');
 C.out.push(v);if(!HP.hurt(C)&&C.tries<maxTries(C)){slip(C);Snd.fx('bad');wobble(C);save();return render()}finish(0,'b')}
const wobble=C=>{Stage.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Stage.mood('idle')},1200)};
function nameIt(v){const C=S.cur,d=B.names[C.nm],t=v.trim();if(!t){msg='Type your answer first.';return render()}const m=B.match(d,t),tier=m?m.tier:0;C.tries++;
 if(tier){C.said=t;return finish(M[tier],'n'+tier)}
 typed='';msg=m?m.msg:`“${esc(t)}” is not on Gok’s list. It may still be right, but try another one.`;if(C.tries>=3){HP.hurt(C);return finish(0,'b')}Snd.fx('bad');wobble(C);save();render()}
function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,q=C.q,first=mark==='g'||mark[0]==='n';C.combo=first?C.combo+1:0;const bonus=C.combo>=3?BONUS:0;m=HB.worth(C,m);C.res={m,bonus,mark,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv))};C.step='done';C.log.push({mark,t:q?q.topic:'name',q:mark==='b'&&q?q:null});if(mark==='b')slip(C);C.pts+=m+bonus;T.n++;
 if(q){const s=T.stats[q.topic]=T.stats[q.topic]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(q.id[0]==='f'?q.id:keyOf(q));
  const same=x=>keyOf(x)===keyOf(q);if(mark==='g')T.miss=T.miss.filter(x=>!same(x));else if(!T.miss.some(same))T.miss=T.miss.concat(q).slice(-14)}
 HB.note(C,q,mark,{reach:reach(C.pts),best:S.best,was:C.pts-m-bonus,now:C.pts});
 if(m){const j=C.res.join=joiner(C);C.on.push(j);if(!C.guest&&!S.book.includes(j)){S.book.push(j);C.res.fresh=true}Stage.add(C.pts,j);Stage.mood('happy');Snd.fx('good');const tune=C.res.lv?.up||C.res.find||C.res.goal?'win':'join';setTimeout(()=>Snd.fx(tune),380)}else{Snd.fx('bad');Stage.mood('dizzy')}
 save();render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>d>0?FINDS.map((_,i)=>i).filter(i=>FINDS[i].v<=Stage.idx(d)):[];
function next(){const C=S.cur;if(!C||C.step!=='done')return;if(!C.dead&&C.i+1<C.plan.length){C.i++;slot();Stage.mood('idle');save();return render()}
 const e={dead:C.dead,pts:C.pts,lost:C.lost,log:C.log,kind:C.kind,topic:C.topic,on:C.on,n:C.plan.length};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.pts>S.best;if(e.best)S.best=C.pts}
 if(C.kind==='daily'){if(!(C.day in S.daily)){S.daily[C.day]=C.pts;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.pts).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.pts);S.cur=null;S.end=e;view='end';Stage.mood(e.pts&&!e.dead?'happy':'idle');save();render();if(e.on.length){Stage.march();Snd.fx('win')}}

// ---------- the explorer's bag ----------
const FINDS=[
{v:0,n:'Magnifying glass',i:'lens',f:'Most animals on Earth are tiny. This is how you meet them.'},
{v:0,n:'Blue feather',i:'feather',f:'Many blue feathers have no blue colour in them. Their shape bends the light.'},
{v:1,n:'Giant egg',i:'egg',f:'An ostrich egg weighs about as much as 24 hen’s eggs.'},
{v:1,n:'Muddy paw print',i:'paw',f:'Count the toes. Cats and dogs show four of them in a print.'},
{v:2,n:'Honeycomb',i:'honey',f:'Bees build their wax cells with six sides, so there are no gaps.'},
{v:2,n:'Perfect web',i:'web',f:'Some spiders eat their old web and build a new one.'},
{v:3,n:'Scallop shell',i:'shell',f:'A scallop can swim by clapping its shell. It has dozens of tiny eyes.'},
{v:3,n:'Shark tooth',i:'tooth',f:'A shark can lose thousands of teeth in its life. New ones keep coming.'},
{v:4,n:'Reindeer antler',i:'antler',f:'Reindeer drop their antlers and grow new ones every year.'},
{v:4,n:'Six-sided snowflake',i:'snow',f:'Snow keeps a polar bear’s den warm, because it holds so much air.'},
{v:5,n:'Bug in amber',i:'amber',f:'Sticky tree resin trapped it, then turned hard over millions of years.'},
{v:5,n:'Golden dinosaur footprint',i:'goldfoot',f:'Only explorers who reach Dinosaur valley ever find it.'}];
const pic=n=>Art.icon(n),ic=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`;
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};

// ---------- drawing the screens ----------
function hud(){const C=S.cur;$('#hud').innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home)}</button>`+LV.chip(S.lv.main))+'<span class="sp"></span>'+(view==='dig'?`<span class="pill"><b class="num">${num(C.pts)} footprints</b></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'');
 document.documentElement.style.setProperty('--ui',Stage.VENUES[Stage.idx(view==='dig'?C.pts:view==='end'?S.end.pts:0)].ui)}
const findCard=(i,gold,head)=>{const f=FINDS[i];return`<div class="card find${gold?' hbgold':''}">${pic(f.i)}<div><b>${head}: ${f.n}</b><p>${f.f}</p></div></div>`};
const V={
home(){const C=S.cur,fix=HB.toFix(),b=S.best,done=S.daily[day()];
 return`${HB.today('main','Help Gok meet every beast! Answer a question right and an animal joins his trek.')}
 ${LV.card(S.lv.main,HP.line())}
 ${C?`<button class="big" data-a="resume">Back to your trek<small>Question ${C.i+1} of ${C.plan.length}, ${num(C.pts)} footprints so far</small></button>`:''}
 <button class="big ${C?'alt':''}" data-a="daily">Today’s trek<small>${done!==undefined?`You made ${num(done)} footprints. Play again with new questions`:'7 questions, new every day'}</small></button>
 ${HB.back()}
 <button class="big alt" data-a="free">New trek<small>${b?`Your best is ${num(b)} footprints`:'Different questions every time'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Practise your misses<small>${fix.length} question${fix.length>1?'s':''} to get right this time</small></button>`:''}
 <div class="row"><button class="flat" data-a="topics">Topics and progress</button><button class="flat" data-a="book">Beast book ${S.book.length}/${Art.names.length}</button></div>
 <div class="row"><button class="flat" data-a="finds">Explorer’s bag ${S.finds.length}/${FINDS.length}</button><button class="flat" data-a="duel">Challenge a friend</button></div>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>Harder questions make more footprints: easy 100, medium 200, hard 350. Every wrong answer loses 50.</p><p>If you miss, you get a hint and a second try for half the footprints.</p><p>Every animal that joins you goes into your beast book. There are ${Art.names.length} to meet.</p><p>In a “Name one” question there are many right answers. Rarer answers make more footprints. We chose the ratings, they do not come from other players. You only lose footprints there if all three tries miss.</p><p>Three right in a row adds 50 footprints to every question until you miss.</p><p>Weights are rough, for a large adult. Dinosaur facts are the best guesses of scientists, and they can change.</p></details>
 <p id="saved">${STORE.note()}</p>`},
dig(){const C=S.cur,n=C.plan.length;const dots=`<div class="dots" role="img" aria-label="Question ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?(C.log[i].mark[0]==='n'?'g':C.log[i].mark):i===C.i?'now':''}"></i>`).join('')}</div>`;
 const streak=C.step==='ask'&&!C.tries&&C.combo>=2?`<p class="fine">${C.combo} in a row! The next right answer makes ${BONUS} extra footprints.</p>`:'';
 return HP.strip(C)+dots+streak+(C.nm!==null?nameCard(C):qCard(C))},
end(){const e=S.end,bad=e.log.filter(x=>x.q),ok=e.log.filter(x=>x.mark==='g'||x.mark[0]==='n').length,k=e.on.length;
 return`${HP.over(e)}<h2>${e.pts?`You reached: ${Stage.VENUES[Stage.idx(e.pts)].name}`:'Gok stayed at home'}</h2><p class="num depth">${num(e.pts)}<small>footprints</small></p><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${num(e.lost)} footprints.`:''}${e.best?' That is your best trek yet!':''} ${k?k===e.n?'Every beast came along!':`${k} beast${k>1?'s':''} came along.`:'No beasts came along this time.'}</p>
 ${k?`<div class="team">${e.on.map(n=>`<figure>${Art.beast(n)}<figcaption>${soft(n)}</figcaption></figure>`).join('')}</div>`:''}
 ${e.find===undefined?'':findCard(e.find,false,'Found on the way')}
 ${LV.card(S.lv.main,HP.line())}
 ${HB.end(e,e.pts,S.best)}
 <button class="big" data-a="again">${e.kind==='duel'?'New question set':e.kind==='topic'?'Play this topic again':'Play a new trek'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Look at these again</h2>${bad.map(({q})=>`<div class="card"><p class="q">${q.q}</p>${shot(q)}<p><b>Answer:</b> ${q.ok}</p><p>${q.why}</p></div>`).join('')}`:''}`},
book(){return`<div class="top"><h2>Beast book</h2><button class="flat" data-a="home">Back</button></div><p>${S.book.length===Art.names.length?'You have met every beast. Well done, explorer!':`You have met ${S.book.length} of ${Art.names.length}. Answer questions right to meet the rest.`}</p>${Object.entries(B.topics).map(([k,v])=>`<h3>${v}</h3><div class="finds">${B.beasts.filter(x=>x.k===k).map(x=>S.book.includes(x.n)?`<div class="card">${Art.beast(x.n)}<b>${soft(x.n)}</b><p>${x.f}</p></div>`:`<div class="card lock">${Art.beast(x.n,'sil')}<b>Not met yet</b></div>`).join('')}</div>`).join('')}`},
topics(){return`<div class="top"><h2>Topics</h2><button class="flat" data-a="home">Back</button></div><p>Bars show how often you were right first time. Play a topic for 5 questions.</p><div>${Object.entries(B.topics).map(([k,v])=>{const[a,b]=S.stats[k]||[0,0];return`<div class="tp"><b>${v}</b><div class="m"><i style="width:${a?Math.round(b/a*100):0}%"></i></div><span>${a?`${b} of ${a} right first time`:'Not tried yet'}</span><button data-a="topic" data-v="${k}" aria-label="Play ${v}">Play</button></div>`}).join('')}</div>`},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>Explorer’s bag</h2><button class="flat" data-a="home">Back</button></div><p>Every trek turns up something new. The best things are far from home. ${HB.goldLine()}</p><div class="finds">${FINDS.map((f,i)=>S.finds.includes(i)?`<div class="card${HB.gold(i)}">${pic(f.i)}<b>${f.n}</b><p>${f.f}</p></div>`:`<div class="card lock">${pic(f.i)}<b>${Stage.VENUES[f.v].name}</b><p>Make ${num(Stage.VENUES[f.v].at||100)} footprints to find it.</p></div>`).join('')}</div>`}};
function result(C,why,extra=''){const r=C.res,j=r.join,t=r.mark==='b'?`<p class="res no">${C.late?'Time’s up!':'Not this time'}</p>${minus(C)}`:`<p class="res ok">${r.mark==='h'?'Got it on the second try':{n1:'Good one',n2:'Clever answer',n3:'Rare answer!'}[r.mark]||'Right!'} +${r.m+r.bonus} footprints</p>`;
 return`${t}${LV.after(r.lv)}${HP.after(C)}${extra}<p>${why}</p>${r.bonus?`<p>That includes ${r.bonus} for ${C.combo} in a row.</p>`:''}${j?`<div class="join">${Art.beast(j)}<p><b>${j} joined the trek!</b> ${r.fresh?`New in your beast book.${why.includes(B.of(j).f)?'':' '+B.of(j).f}`:''}</p></div>`:''}</div>${HB.after(C,findCard,false)}<button class="${HB.next(C)}" id="next" data-a="next">${!C.dead&&C.i+1<C.plan.length?'Next question':'Finish the trek'}</button>`}
function qCard(C){const q=C.q,done=C.step==='done';let h=`<div class="card">${LV.tag(C,B.topics[q.topic],q.tier,HB.worth(C,M[q.tier])+' footprints')}<p class="q">${q.q}</p>${q.sil?Art.beast(q.sil,done?'':'sil'):q.pic}`;const tl=tiles(q);
 h+=`<div class="opts${tl?' pick':''}">${q.opts.map((o,i)=>`<button class="opt ${C.out.includes(o)?'no':done&&o===q.ok?'yes':''}" data-a="opt" data-v="${i}" ${done||C.out.includes(o)?'disabled':''}${tl&&q.blind&&!done?` aria-label="Picture ${i+1}"`:''}>${tl?Art.beast(o)+(q.blind&&!done?'':`<span>${o}</span>`):o}</button>`).join('')}</div>`;
 if(done)return h+result(C,q.why);
 if(C.tries)h+=`${minus(C)}<p class="hint">Hint: ${q.hint} One more try for half the footprints.</p>`;return h+'</div>'}
function nameCard(C){const d=B.names[C.nm],done=C.step==='done';let h=`<div class="card"><p class="q">${d.q}</p>${Art.row(d.pic)}`;
 if(done)return h+result(C,d.why,C.said?`<p>You said <b>${esc(C.said)}</b>.</p>`:msg?`<p>${msg}</p>`:'');
 h+=`<p>Many answers are right. Rarer ones make more footprints, up to 350.</p>`;if(msg)h+=`<p class="hint">${msg}${C.tries?` ${3-C.tries} ${C.tries===2?'try':'tries'} left.`:''}</p>`;
 return h+`<form id="nf"><div class="ans"><input id="word" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="Your answer" placeholder="Type your answer" value="${esc(typed)}"></div><button class="big" style="margin-top:12px">Answer</button></form></div>`}

let shown='';
function render(){if(view==='dig'&&!S.cur)view='home';if(view==='end'&&!S.end)view='home';app.className=view==='home'?'home':view==='dig'?'ask':'';const id=view+(S.cur&&view==='dig'?S.cur.i+S.cur.step:''),y=panel.scrollTop;panel.innerHTML=V[view]();hud();
 if(id!==shown){shown=id;panel.scrollTop=0;panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='dig'&&S.cur.step==='done'){const r=panel.querySelector('.res');$('#live').textContent=r.textContent;const pr=panel.getBoundingClientRect();panel.scrollTop+=Math.min(r.getBoundingClientRect().top-pr.top-70,Math.max(0,panel.scrollHeight));}
 else{$('#live').textContent=msg.replace(/<[^>]+>/g,'')||'';if(view==='dig'&&(S.cur.tries||msg))panel.querySelector('.hint')?.scrollIntoView({block:'nearest'})}}
const HOME=['Lion','T. rex','Elephant','Giraffe','Flamingo','Penguin'];
const goHome=()=>{view='home';Stage.set(0,HOME);Stage.mood('idle');render()};
const A={home:goHome,mute(){S.mute=!S.mute;Snd.mute=S.mute;save();hud()},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(S.lv.main).l)),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,S.end.code,{first:S.end.pts})},
 topic:v=>start('topic',v),topics(){view='topics';render()},finds(){view='finds';render()},book(){view='book';render()},resume(){view='dig';Stage.set(S.cur.pts,S.cur.on);render()},
 opt(v){answer(S.cur.q.opts[v])},next,
 again(){const e=S.end;if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due().length?start('back'):goHome();if(e.kind==='topic')start('topic',e.topic);else start('free')},
 async copy(_,b){const e=S.end,t=`${document.title}, ${e.kind==='daily'?'today’s trek':e.kind==='topic'?B.topics[e.topic]:{fix:'practice',back:'comeback questions',duel:'question set'}[e.kind]||'a new trek'}: ${num(e.pts)} footprints, ${Stage.VENUES[Stage.idx(e.pts)].name}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(!S.mute)try{Snd.ctx()}catch{}if(!['opt','next','mute'].includes(b.dataset.a))Snd.fx('tap');A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('submit',e=>{e.preventDefault();typed=$('#word').value;answer(typed)});
document.addEventListener('input',e=>{if(e.target.id==='word')typed=e.target.value});
const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';typed=d.typed||'';msg=d.msg||''}Stage.init($('#cv'));if(view==='dig'&&S.cur)Stage.set(S.cur.pts,S.cur.on);else if(view==='end'&&S.end)Stage.set(S.end.pts,S.end.on,true);else Stage.set(0,HOME);render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,typed,msg}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
