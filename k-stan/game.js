{
const $=s=>document.querySelector(s),app=$('#app'),panel=$('#panel');
const M=[0,100,200,350],LOSS=50,BONUS=50,KEY='gok-kpop-v1',B=BANK;
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);
const num=n=>n.toLocaleString('en');

// ---------- random numbers: seeded for the daily stage ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({R,int:(a,b)=>a+Math.floor(R()*(b-a+1)),pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress ----------
const fresh=()=>({v:1,n:0,lv:{main:0},stats:{},best:0,last:'',streak:0,daily:{},finds:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'gok'),HB=GokHabit({id:'gok-kpop',get:()=>S,same:(a,b)=>keyOf(a)===keyOf(b),key:q=>q.q+'|'+q.ok,score:n=>num(n)+' fans'});
const HP=GokHealth({get:()=>S,asking:()=>view==='dig'&&!busy,save:()=>save(),late(){msg='';Snd.stop();HP.hurt(S.cur);finish(0,'b')}});
let S=fresh(),view='home',typed='',msg='',busy=false,band=0;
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
function start(kind,topic,code,guest){const D=kind==='duel'&&HB.read(code);Snd.stop();const seed=kind==='daily'?HB.daily(day()):D?D.code:String(Math.random()),k=kit(seeded(seed));let plan;
 if(kind==='topic')plan=Array(5).fill(topic);else if(kind==='fix'||kind==='back')plan=(kind==='back'?HB.due():HB.toFix()).slice(0,7).map(q=>({q}));
 else{plan=k.mix(Object.keys(B.topics));plan.splice(3,0,{name:D?k.int(0,B.names.length-1):+HB.rare(B.names.map((_,i)=>'n'+i),k)[0].slice(1)})}
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),topic,seed,plan,mix:LV.mix(D?D.passes:S.lv.main,k,topic&&stock(topic)),i:0,fans:0,combo:0,log:[],used:[],on:[]};if(kind==='daily')S.cur.day=day();slot();view='dig';Stage.set(0,[]);Stage.mood('idle');save();render()}
function slot(){const C=S.cur,p=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i));typed='';msg='';C.tries=0;C.out=[];C.res=null;HP.ask(C);C.boss=C.solo=false;C.loss=0;C.q=null;C.nm=null;C.said='';
 if(p.q){C.q=p.q;C.step='ask'}else if(p.name!==undefined){C.nm=p.name;C.step='ask'}
 else{C.q=HB.fixed(C)?LV.deal(C,nth(C),x=>make(p,x,k,C.used)):HB.deal(C,k,{tiers:LV.tiers(C,nth(C)),topics:C.topic?[p]:[p,...Object.keys(B.topics).filter(t=>t!==p)],list:(t,x)=>B.list.map((_,i)=>i).filter(i=>B.list[i][0]===t&&B.list[i][1]===x).map(i=>(isGen(i)?'g':'f')+i),made:id=>id[0]==='g',build:id=>build(+id.slice(1),k)});C.step='ask'}
 C.q?HB.sawQ(C,C.q,C.q.id[0]==='g'):HB.saw(C,'n'+C.nm)}

// ---------- playing the group's song ----------
const stopBand=()=>{band++;Stage.playing(false)};
const playBand=(on,bars)=>{if(Snd.mute||!on.length)return;const id=++band;Stage.playing(true);Snd.band(on,bars,()=>{if(id===band){Stage.playing(false);const b=$('#band');if(b)b.textContent='Play it again'}})};

// ---------- answering ----------
// A wrong answer takes away LOSS, but never more than the player has.
const slip=C=>{if(LV.lose(C,'fans',LOSS))Stage.add(C.fans)},minus=C=>{const n=C.loss;return n?`<p class="loss">−${n} fans</p>`:''};
const maxTries=C=>LV.tries(C);
function answer(v){if(busy)return;const C=S.cur;if(!C||C.step!=='ask')return;if(C.nm!==null)return nameIt(v);const q=C.q;Snd.stop();msg='';C.tries++;
 if(v===q.ok)return finish(C.tries===1?M[q.tier]:M[q.tier]/2,C.tries===1?'g':'h');
 C.out.push(v);if(!HP.hurt(C)&&C.tries<maxTries(C)){slip(C);Snd.fx('bad');wobble(C);save();return render()}finish(0,'b')}
const wobble=C=>{Stage.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Stage.mood('idle')},1200)};
function nameIt(v){const C=S.cur,d=B.names[C.nm],t=v.trim();if(!t){msg='Type your answer first.';return render()}const m=B.match(d,t),tier=m?m.tier:0;C.tries++;
 if(tier){C.said=t;return finish(M[tier],'n'+tier)}
 typed='';msg=m?m.msg:`“${esc(t)}” is not on Gok’s list. It may still be right, but try another one.`;if(C.tries>=3){HP.hurt(C);return finish(0,'b')}Snd.fx('bad');wobble(C);save();render()}
function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,q=C.q,first=mark==='g'||mark[0]==='n';C.combo=first?C.combo+1:0;const bonus=C.combo>=3?BONUS:0;m=HB.worth(C,m);C.res={m,bonus,mark,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv))};C.step='done';C.log.push({mark,t:q?q.topic:'name',q:mark==='b'&&q?q:null});if(mark==='b')slip(C);C.fans+=m+bonus;T.n++;
 if(q){const s=T.stats[q.topic]=T.stats[q.topic]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(q.id[0]==='f'?q.id:keyOf(q));
  const same=x=>keyOf(x)===keyOf(q);if(mark==='g')T.miss=T.miss.filter(x=>!same(x));else if(!T.miss.some(same))T.miss=T.miss.concat(q).slice(-14)}
 HB.note(C,q,mark,{reach:reach(C.fans),best:S.best,was:C.fans-m-bonus,now:C.fans});
 if(m){C.on.push(C.i);Stage.add(C.fans,C.i);Stage.mood('happy');Snd.fx('good');if(C.res.lv?.up||C.res.find||C.res.goal)setTimeout(()=>Snd.fx('clap'),250);setTimeout(()=>{if(S.cur===C&&C.step==='done')playBand(C.on,2)},520)}else{Snd.fx('bad');Stage.mood('dizzy')}
 save();render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>d>0?FINDS.map((_,i)=>i).filter(i=>FINDS[i].v<=Stage.idx(d)):[];
function next(){const C=S.cur;if(!C||C.step!=='done')return;stopBand();Snd.stop();if(!C.dead&&C.i+1<C.plan.length){C.i++;slot();Stage.mood('idle');save();return render()}
 const e={dead:C.dead,fans:C.fans,lost:C.lost,log:C.log,kind:C.kind,topic:C.topic,on:C.on,n:C.plan.length};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.fans>S.best;if(e.best)S.best=C.fans}
 if(C.kind==='daily'){if(!(C.day in S.daily)){S.daily[C.day]=C.fans;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.fans).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.fans);S.cur=null;S.end=e;view='end';Stage.mood(e.fans&&!e.dead?'happy':'idle');save();render();if(e.on.length){if(!Snd.mute)Snd.fx('clap');setTimeout(()=>{if(view==='end'&&S.end===e)playBand(e.on,8)},500)}}

// ---------- backstage finds ----------
const FINDS=[
{v:0,n:'Dance shoes',i:'shoes',f:'Trainees often practise for years before a debut. These have seen every step.'},
{v:0,n:'Gimbap to go',i:'kimbap',f:'Rice, vegetables and egg rolled in seaweed. Easy to eat between rehearsals.'},
{v:1,n:'Lucky photocard',i:'photo',f:'Albums hide one at random, and fans trade until they find their favourite.'},
{v:1,n:'Music show trophy',i:'trophy',f:'Korean TV music shows crown a winner almost every week.'},
{v:2,n:'White balloon',i:'balloon',f:'Before light sticks, fans waved balloons. White was the colour of H.O.T.'},
{v:2,n:'Headset mic',i:'headset',f:'It leaves both hands free, so you can sing and dance together.'},
{v:3,n:'Crispy radish',i:'radish',f:'Radish is “moo” in Korean. MAMAMOO’s light stick is shaped like one.'},
{v:3,n:'Letter to the fans',i:'notes',f:'Many idols write to their fans by hand to mark a debut anniversary.'},
{v:4,n:'Tour passport',i:'pass',f:'In 2002 BoA reached number one in Japan, and K-pop began to travel.'},
{v:4,n:'Leader’s crown',i:'crown',f:'G-Dragon came up with BIGBANG’s first light stick. It has a yellow crown.'},
{v:5,n:'Gold record',i:'cd',f:'BTS’s “Butter” spent ten weeks at number one in the United States in 2021.'},
{v:5,n:'Gok’s golden light stick',i:'goldstick',f:'Only groups that fill the Sky stadium ever find it.'}];
const pic=n=>`<svg viewBox="-4 -8 108 112" aria-hidden="true">${Art.icon(n)}</svg>`,ic=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`;
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};

// ---------- drawing the screens ----------
function hud(){const C=S.cur;$('#hud').innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home)}</button>`+LV.chip(S.lv.main))+'<span class="sp"></span>'+(view==='dig'?`<span class="pill"><b class="num">${num(C.fans)} fans</b></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'');
 document.documentElement.style.setProperty('--ui',Stage.VENUES[Stage.idx(view==='dig'?C.fans:view==='end'?S.end.fans:0)].ui)}
const findCard=(i,gold,head)=>{const f=FINDS[i];return`<div class="card find${gold?' hbgold':''}">${pic(f.i)}<div><b>${head}: ${f.n}</b><p>${f.f}</p></div></div>`};
const V={
home(){const C=S.cur,fix=HB.toFix(),b=S.best,done=S.daily[day()];
 return`${HB.today('main','Answer K-pop questions to build Gok’s idol group. Each one you get right adds a member.')}
 ${LV.card(S.lv.main,HP.line())}
 ${C?`<button class="big" data-a="resume">Back to your stage<small>Question ${C.i+1} of ${C.plan.length}, ${num(C.fans)} fans so far</small></button>`:''}
 <button class="big ${C?'alt':''}" data-a="daily">Today’s stage<small>${done!==undefined?`You drew ${num(done)} fans. Play again with new questions`:'7 questions, new every day'}</small></button>
 ${HB.back()}
 <button class="big alt" data-a="free">New stage<small>${b?`Your best crowd is ${num(b)}`:'Different questions every time'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Practise your misses<small>${fix.length} question${fix.length>1?'s':''} to get right this time</small></button>`:''}
 <div class="row"><button class="flat" data-a="topics">Topics and progress</button><button class="flat" data-a="finds">Backstage ${S.finds.length}/${FINDS.length}</button></div>
 <button class="flat wide" data-a="duel">Challenge a friend or parent</button>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>Harder questions bring in more fans: easy 100, medium 200, hard 350. Every wrong answer loses 50 fans.</p><p>If you miss, you get a hint and a second try for half the fans.</p><p>In a “Name one” question there are many right answers. Rarer answers bring more fans. We chose the ratings, they do not come from other players. You only lose points there if all three tries miss.</p><p>Three right in a row adds 50 fans to every question until you miss.</p><p>No sound? Turn up the volume and switch off silent mode.</p><p>This is an independent quiz made for fun. It is not connected with any artist, label or film. The drawings and the music were made for this game. Facts were checked in December 2026.</p></details>
 <p id="saved">${STORE.note()}</p>`},
dig(){const C=S.cur,n=C.plan.length;const dots=`<div class="dots" role="img" aria-label="Question ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?(C.log[i].mark[0]==='n'?'g':C.log[i].mark):i===C.i?'now':''}"></i>`).join('')}</div>`;
 const streak=C.step==='ask'&&!C.tries&&C.combo>=2?`<p class="fine">${C.combo} in a row! The next right answer brings ${BONUS} extra fans.</p>`:'';
 return HP.strip(C)+dots+streak+(C.nm!==null?nameCard(C):qCard(C))},
end(){const e=S.end,bad=e.log.filter(x=>x.q),ok=e.log.filter(x=>x.mark==='g'||x.mark[0]==='n').length,away=e.n-e.on.length;
 return`${HP.over(e)}<h2>${e.fans?Stage.VENUES[Stage.idx(e.fans)].name:'The lights stay off'}</h2><p class="num depth">${num(e.fans)} fans</p><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${num(e.lost)} fans.`:''}${e.best?' That is your biggest crowd yet!':''} ${away?e.on.length?`Your group has Gok and ${e.on.length} member${e.on.length>1?'s':''}. ${away} spot${away>1?'s are':' is'} still open.`:'Gok is still looking for members.':'The whole group made its debut!'}</p>
 ${e.on.length?`<button class="big alt" id="band" data-a="band">Watch your group perform</button>`:''}
 ${e.find===undefined?'':findCard(e.find,false,'Found backstage')}
 ${LV.card(S.lv.main,HP.line())}
 ${HB.end(e,e.fans,S.best)}
 <button class="big" data-a="again">${e.kind==='duel'?'New question set':e.kind==='topic'?'Play this topic again':'Play a new stage'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Look at these again</h2>${bad.map(({q})=>`<div class="card"><p class="q">${q.q}</p>${q.pic}<p><b>Answer:</b> ${q.ok}</p><p>${q.why}</p></div>`).join('')}`:''}`},
topics(){return`<div class="top"><h2>Topics</h2><button class="flat" data-a="home">Back</button></div><p>Bars show how often you were right first time. Play a topic for 5 questions.</p><div>${Object.entries(B.topics).map(([k,v])=>{const[a,b]=S.stats[k]||[0,0];return`<div class="tp"><b>${v}</b><div class="m"><i style="width:${a?Math.round(b/a*100):0}%"></i></div><span>${a?`${b} of ${a} right first time`:'Not tried yet'}</span><button data-a="topic" data-v="${k}" aria-label="Play ${v}">Play</button></div>`}).join('')}</div>`},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>Backstage</h2><button class="flat" data-a="home">Back</button></div><p>Every stage turns up something new. The best things are in bigger venues. ${HB.goldLine()}</p><div class="finds">${FINDS.map((f,i)=>S.finds.includes(i)?`<div class="card${HB.gold(i)}">${pic(f.i)}<b>${f.n}</b><p>${f.f}</p></div>`:`<div class="card lock">${pic(f.i)}<b>${Stage.VENUES[f.v].name}</b><p>Draw ${num(Stage.VENUES[f.v].at||100)} fans to find it.</p></div>`).join('')}</div>`}};
function result(C,why,extra=''){const r=C.res,p=Stage.PLAYERS[C.i],t=r.mark==='b'?`<p class="res no">${C.late?'Time’s up!':'Missed the beat'}</p>${minus(C)}`:`<p class="res ok">${r.mark==='h'?'Got it on the second try':{n1:'Good one',n2:'Clever answer',n3:'Rare answer!'}[r.mark]||'Right!'} +${r.m+r.bonus} fans</p>`;
 return`${t}${LV.after(r.lv)}${HP.after(C)}${extra}<p>${why}</p><p class="join">${r.m?`${p[1]} joins as ${p[0]}.`:`The ${p[0]} spot stays open.`}${r.bonus?` Includes ${r.bonus} fans for ${C.combo} in a row.`:''}</p></div>${HB.after(C,findCard,false)}<button class="${HB.next(C)}" id="next" data-a="next">${!C.dead&&C.i+1<C.plan.length?'Next question':'Start the show'}</button>`}
function qCard(C){const q=C.q,done=C.step==='done';let h=`<div class="card">${LV.tag(C,B.topics[q.topic],q.tier,HB.worth(C,M[q.tier])+' fans')}<p class="q">${q.q}</p>${q.pic}`;
 h+=`<div class="opts">${q.opts.map((o,i)=>`<button class="opt ${C.out.includes(o)?'no':done&&o===q.ok?'yes':''}" data-a="opt" data-v="${i}" ${done||C.out.includes(o)?'disabled':''}>${o}</button>`).join('')}</div>`;
 if(done)return h+result(C,q.why);
 if(C.tries)h+=`${minus(C)}<p class="hint">Hint: ${q.hint} One more try for half the fans.</p>`;return h+'</div>'}
function nameCard(C){const d=B.names[C.nm],done=C.step==='done';let h=`<div class="card"><p class="q">${d.q}</p>${Art.row(d.pic)}`;
 if(done)return h+result(C,d.why,C.said?`<p>You said <b>${esc(C.said)}</b>.</p>`:msg?`<p>${msg}</p>`:'');
 h+=`<p>Many answers are right. Rarer ones bring more fans, up to 350.</p>`;if(msg)h+=`<p class="hint">${msg}${C.tries?` ${3-C.tries} ${C.tries===2?'try':'tries'} left.`:''}</p>`;
 return h+`<form id="nf"><div class="ans"><input id="word" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="Your answer" placeholder="Type your answer" value="${esc(typed)}"></div><button class="big" style="margin-top:12px">Answer</button></form></div>`}

let shown='';
function render(){if(view==='dig'&&!S.cur)view='home';if(view==='end'&&!S.end)view='home';app.className=view==='home'?'home':view==='dig'?'ask':'';const id=view+(S.cur&&view==='dig'?S.cur.i+S.cur.step:''),y=panel.scrollTop;panel.innerHTML=V[view]();hud();
 if(id!==shown){shown=id;panel.scrollTop=0;panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='dig'&&S.cur.step==='done'){const r=panel.querySelector('.res');$('#live').textContent=r.textContent;const pr=panel.getBoundingClientRect();panel.scrollTop+=Math.min(r.getBoundingClientRect().top-pr.top-70,Math.max(0,panel.scrollHeight));}
 else{$('#live').textContent=msg.replace(/<[^>]+>/g,'')||'';if(view==='dig'&&(S.cur.tries||msg))panel.querySelector('.hint')?.scrollIntoView({block:'nearest'})}}
const HOME=[0,1,2,3,4,5,6];
const goHome=()=>{stopBand();Snd.stop();view='home';Stage.set(0,HOME);Stage.mood('idle');render()};
const A={home:goHome,mute(){S.mute=!S.mute;Snd.mute=S.mute;if(S.mute){stopBand();Snd.stop()}save();hud()},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(S.lv.main).l)),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,S.end.code,{first:S.end.fans})},
 topic:v=>start('topic',v),topics(){view='topics';render()},finds(){view='finds';render()},resume(){view='dig';Stage.set(S.cur.fans,S.cur.on);render()},
 opt(v){answer(S.cur.q.opts[v])},next,band(_,b){if(S.mute)A.mute();b.textContent='Playing…';playBand(S.end.on,8)},
 again(){const e=S.end;if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due().length?start('back'):goHome();if(e.kind==='topic')start('topic',e.topic);else start('free')},
 async copy(_,b){const e=S.end,t=`K-stan, ${e.kind==='daily'?'today’s stage':e.kind==='topic'?B.topics[e.topic]:{fix:'practice',back:'comeback questions',duel:'question set'}[e.kind]||'a new stage'}: ${num(e.fans)} fans, ${Stage.VENUES[Stage.idx(e.fans)].name}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(!S.mute)try{Snd.ctx()}catch{}if(!['opt','next','band','mute'].includes(b.dataset.a))Snd.fx('tap');A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('submit',e=>{e.preventDefault();typed=$('#word').value;answer(typed)});
document.addEventListener('input',e=>{if(e.target.id==='word')typed=e.target.value});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopBand();Snd.stop()}});

const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';typed=d.typed||'';msg=d.msg||''}Stage.init($('#cv'));if(view==='dig'&&S.cur)Stage.set(S.cur.fans,S.cur.on);else if(view==='end'&&S.end)Stage.set(S.end.fans,S.end.on);else Stage.set(0,HOME);render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,typed,msg}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
