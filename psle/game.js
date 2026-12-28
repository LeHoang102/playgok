{
const BANK={math:GOK_MATH,sci:GOK_SCI,jmath:GOK_JMATH,jsci:GOK_JSCI},$=s=>document.querySelector(s),app=$('#app'),panel=$('#panel');
const M=[0,10,20,35],LOSS=5,BONUS=5,KEY='gok-v1';
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);
const SUB={math:'Math',sci:'Science',mix:'Mix'};
// Two player groups. Each has its own questions, level, best depth and daily dig. pre goes before a subject name in saved keys, lv is the group's name in S.lv.
const GROUP={p56:{n:'P5/P6',t:'PSLE Math and Science',pre:'',lv:'main'},p4:{n:'P4 and below',t:'Easier questions, from P1 up to P4',pre:'j',lv:'p4'}};
const isMath=s=>s.endsWith('math'),key=(sub,g=S.group)=>GROUP[g||'p56'].pre+sub,passes=(g=S.group)=>S.lv[GROUP[g||'p56'].lv]||0;
const inGroup=(q,g=S.group)=>(q.sub[0]==='j')===(g==='p4');

// ---------- random numbers: seeded for the daily dig ----------
const seeded=str=>{let h=1779033703;for(const ch of str)h=Math.imul(h^ch.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const kit=R=>({R,int:(a,b)=>a+Math.floor(R()*(b-a+1)),pick:a=>a[Math.floor(R()*a.length)],mix:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}});
const day=(o=0)=>{const d=new Date;d.setDate(d.getDate()+o);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// ---------- saved progress ----------
const fresh=()=>({v:1,n:0,lv:{main:0,p4:0},group:'',sub:'math',stats:{},best:{},last:'',streak:0,daily:{},finds:[],miss:[],seen:[],cur:null,mute:false});
const LV=GokLevel,STORE=GokProgress(KEY,'gok'),HB=GokHabit({id:'gok',get:()=>S,child:true,same:(a,b)=>a.id===b.id&&a.q===b.q,who:q=>q.sub[0]==='j'?'p4':'main',owner:S=>S.group==='p4'?'p4':'main',score:n=>n+' m'});
const HP=GokHealth({timed:false,get:()=>S,who:C=>GROUP[C.group||'p56'].lv,asking:()=>view==='dig'&&!busy,save:()=>save(),late(){msg='';HP.hurt(S.cur);finish(0,'b')}});
let S=fresh(),view='home',typed='',msg='',busy=false;
// A game saved when players still chose the difficulty has no mix yet.
const old=()=>{const C=S.cur;if(C&&!C.mix){C.mix=LV.mix(passes(C.group||'p56'),kit(Math.random));if(C.step==='pick')slot()}};
const load=o=>{if(o&&o.v===1){S={...fresh(),...o,lv:o.lv||LV.from(o.stats),group:o.group||(o.n?'p56':'')};S.miss=S.miss.map(redraw);const C=S.cur;if(C&&C.step!=='done'&&!C.tries){C.q=C.q&&redraw(C.q);C.plan=C.plan.map(p=>p.q?{q:redraw(p.q)}:p)}old()}};
const save=()=>STORE.write(S);
// Use the copy from the account if it has more answered questions than this browser.
const link=()=>STORE.connect(d=>{if(d&&d.v===1&&d.n>S.n){const{cur,end}=S;load({...d,cur,end});if(view==='home')render()}return S});
STORE.onchange(()=>{const e=$('#saved');if(e)e.textContent=STORE.note()});

// ---------- building questions ----------
const table=x=>x?.head?`<table><thead><tr>${x.head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${x.rows.map(r=>`<tr>${r.map(d=>`<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table>`:x?.circuit?circuit(x.circuit):'';
function circuit(k){const bulb=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="13" class="blank"/><path d="M${x-9} ${y-9}l18 18m0-18l-18 18" class="line"/><text x="${x}" y="${y-18}" class="mid">${t}</text>`,cell='<path d="M30 125H112M130 125H220" class="line"/><path d="M112 111v28" class="line"/><path d="M130 117v16" class="line" style="stroke-width:6"/><text x="121" y="154" class="mid">Battery</text>';
 const s=k==='parallel'?cell+'<path d="M30 125V35H220V125M30 82H220" class="line"/>'+bulb(125,35,'Bulb 1')+bulb(125,82,'Bulb 2'):k==='series'?cell+'<path d="M30 125V45H220V125" class="line"/>'+bulb(85,45,'Bulb 1')+bulb(165,45,'Bulb 2'):cell+'<path d="M30 125V45H140M180 45H220V125" class="line"/>'+bulb(80,45,'Bulb')+'<circle cx="140" cy="45" r="4"/><circle cx="180" cy="45" r="4"/><text x="160" y="30" class="mid">Gap</text>';
 return`<svg viewBox="0 0 250 160" role="img" aria-label="Circuit diagram, ${k}">${s}</svg>`}
const sciPic=(i,s='sci')=>{const x=BANK[s].list[i][6];return(x?.circuit?'':GOK_PIC.row(BANK[s].pics[i]))+table(x)};
// Questions saved before pictures were added get one now.
const redraw=q=>{if(!q||!q.id||/<svg/.test(q.pic))return q;const i=+q.id.slice(q.sub.length);if(q.sub==='sci')return{...q,pic:sciPic(i)};const{svg,opts,...z}=BANK.math.list[i][2](kit(Math.random));return{...q,...z,pic:svg,...(opts?{opts:kit(Math.random).mix(opts),ok:opts[0]}:{})}};
// Shared sets pick with make(), so a code always gives the same questions. All other runs use HB.deal, which knows what was seen.
function make(sub,topic,tier,k,used){const B=BANK[sub],id=i=>sub+i;let c=B.list.map((q,i)=>i).filter(i=>B.list[i][0]===topic&&B.list[i][1]===tier);
 if(!isMath(sub)){c=c.filter(i=>!used.includes(id(i)));return c.length?build(sub,k.pick(c),k):null}
 const un=c.filter(i=>!used.includes(id(i)));return build(sub,k.pick(un.length?un:c),k)}
function build(sub,i,k){const r=BANK[sub].list[i],[topic,tier]=r,id=sub+i;if(!isMath(sub)){const[,,q,o,hint,why]=r;return{id,sub,topic,tier,q,pic:sciPic(i,sub),opts:k.mix(o),ok:o[0],hint,why}}
 const{svg,opts,...q}=r[2](k);return{id,sub,topic,tier,pic:svg||'',...q,...(opts?{opts:k.mix(opts),ok:opts[0]}:{})}}

// isQuiz: a topic question, not a special round. nth: how many of them came before this one. stock: how many the bank has of each difficulty.
// Generated questions can repeat with new numbers, so they count nine times.
const isQuiz=p=>typeof p==='string',nth=C=>C.plan.slice(0,C.i).filter(isQuiz).length,stock=t=>{const[s,x]=t.split('.');return[1,2,3].map(n=>BANK[s].list.filter(q=>q[0]===x&&q[1]===n).length*(isMath(s)?9:1))};
function start(kind,topic,code,guest){const D=kind==='duel'&&HB.read(code);if(D){S.group=D.v>2?'p4':'p56';S.sub=Object.keys(SUB)[D.v%3]||'math'}const p=D?D.passes:passes();const g=S.group,sub=topic?topic.split('.')[0]:S.sub,ms=key('math'),ss=key('sci'),seed=kind==='daily'?HB.daily(`${day()}|${key(sub)}`):D?D.code:String(Math.random()),k=kit(seeded(seed));let plan;
 if(kind==='topic')plan=Array(5).fill(topic);
 else if(kind==='fix'||kind==='back')plan=(kind==='back'?HB.due(lvl()):HB.toFix(lvl())).slice(0,7).map(q=>({q}));
 else{const ts=s=>k.mix(Object.keys(BANK[s].topics)).map(t=>s+'.'+t),a=ts(ms),b=ts(ss),pk=sub==='mix'?[a[0],b[0],a[1],b[1],a[2]]:(sub==='math'?a:b).slice(0,5);// The younger group meets a "name one" round only when its difficulty is open.
  const top=LV.stage(p),nm=s=>{const c=BANK[s].names.map((_,i)=>i).filter(i=>(BANK[s].names[i].lvl||1)<=top);return{name:[s,D?k.pick(c):k.pick(HB.oldest(c.map(i=>'n'+s+i)).map(x=>+x.slice(1+s.length)))]}};
  let n1=nm(sub==='sci'?ss:ms),n2;do n2=nm(sub==='math'?ms:ss);while(n2.name+''===n1.name+''&&D);if(n2.name+''===n1.name+''){const s=n1.name[0],l=BANK[s].names.map((_,i)=>i).filter(i=>(BANK[s].names[i].lvl||1)<=top&&i!==n1.name[1]);n2={name:[s,+HB.rare(l.map(i=>'n'+s+i),k)[0].slice(1+s.length)]}}plan=[pk[0],pk[1],n1,pk[2],pk[3],n2,pk[4]]}
 S.cur={kind,...(D&&{code:D.code,guest:!!guest,first:guest&&guest.first}),group:g,sub:kind==='fix'||kind==='back'?'fix':sub,topic,seed,plan,mix:LV.mix(p,k,topic&&stock(topic)),i:0,depth:0,combo:0,log:[],used:[]};if(kind==='daily')S.cur.day=day();slot();view='dig';Scene.jump(0);Scene.mood('idle');save();render()}
function slot(){const C=S.cur,p=C.plan[C.i],k=kit(seeded(C.seed+'#'+C.i));typed='';msg='';C.tries=0;C.out=[];C.res=null;HP.ask(C);C.boss=C.solo=false;C.loss=0;C.q=null;C.nm=null;
 if(p.q){C.q=p.q;C.step='ask'}
 else if(p.name){const[s,i]=p.name,d=BANK[s].names[i];C.nm={s,i,p:d.make?d.make(k):null};C.step='ask'}
 else{const[s,t]=p.split('.');C.q=HB.fixed(C)?LV.deal(C,nth(C),x=>make(s,t,x,k,C.used)):HB.deal(C,k,{tiers:LV.tiers(C,nth(C)),topics:C.topic?[t]:[t,...Object.keys(BANK[s].topics).filter(x=>x!==t)],list:(t,x)=>BANK[s].list.map((_,i)=>i).filter(i=>BANK[s].list[i][0]===t&&BANK[s].list[i][1]===x).map(i=>s+i),made:()=>isMath(s),build:id=>build(s,+id.slice(s.length),k)});C.step='ask'}
 C.nm?HB.saw(C,'n'+C.nm.s+C.nm.i):HB.sawQ(C,C.q,isMath(C.q.sub))}
const topicName=t=>{const[s,x]=t.split('.');return BANK[s].topics[x]};

// ---------- answering ----------
// A wrong answer takes away LOSS, but never more than the player has.
const slip=C=>{if(LV.lose(C,'depth',LOSS))Scene.jump(C.depth)},minus=C=>{const n=C.loss;return n?`<p class="loss">−${n} m</p>`:''};
const parse=s=>{s=s.replace(/[\s,$]/g,'');if(/^\d+\/\d+$/.test(s)){const[a,b]=s.split('/').map(Number);return b?a/b:null}return/^(\d+\.?\d*|\.\d+)$/.test(s)?+s:null};
const gcd=(a,b)=>b?gcd(b,a%b):a;
function answer(v){if(busy)return;const C=S.cur;if(!C||C.step!=='ask')return;if(C.nm)return nameIt(v);const q=C.q;let right;
 if(q.opts)right=v===q.ok;
 else{const x=parse(v);if(x===null){msg=v?'I can’t read that number. Try again.':'Type your answer first.';return render()}
  right=Math.abs(x-q.a)<1e-6;if(right&&q.simplest){const f=v.split('/').map(Number);if(f.length<2||gcd(f[0],f[1])>1){msg='That is the right value! Now write it as a fraction in its simplest form.';return render()}}}
 msg='';C.tries++;if(right)return finish(C.tries===1?M[q.tier]:Math.round(M[q.tier]/2),C.tries===1?'g':'h');
 C.out.push(v);typed='';if(!HP.hurt(C)&&C.tries<LV.tries(C)){slip(C);Snd.bad();Scene.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Scene.mood('idle')},1100);save();return render()}
 finish(0,'b')}
function nameIt(v){const C=S.cur,{s,i,p}=C.nm,d=BANK[s].names[i],t=v.trim();if(!t){msg='Type your answer first.';return render()}let tier=0,say='';
 if(isMath(s)){const x=parse(t),c=t.replace(/[\s,]/g,'');if(x===null){msg='I can’t read that number. Try again.';return render()}tier=d.rate(x,c,p);if(!tier)say=d.no(x,p,esc(c))}
 else{const m=d.match?null:GOK_SCI.match(d,t);tier=m?m.tier:0;say=m?m.msg:`“${esc(t)}” is not on Gok’s list. It may still be right, so ask a teacher. Try another one.`}
 C.tries++;if(tier){C.said=t;return finish(M[tier],['','n1','n2','n3'][tier])}
 typed='';C.said='';msg=say;if(C.tries>=3){HP.hurt(C);return finish(0,'b')}Snd.bad();Scene.mood('dizzy');setTimeout(()=>{if(S.cur===C&&C.step==='ask')Scene.mood('idle')},1100);save();render()}
async function finish(m,mark){const C=S.cur,T=C.guest?structuredClone(S):S,q=C.q,first=mark==='g'||mark[0]==='n';C.combo=first?C.combo+1:0;const bonus=C.combo>=3?BONUS:0;m=HB.worth(C,m);C.res={m,bonus,mark,lv:mark==='b'||C.guest?null:HP.win(C,LV.win(S.lv,GROUP[C.group||'p56'].lv))};C.step='done';C.log.push({mark,t:q?q.sub+'.'+q.topic:'name',q:mark==='b'&&q?q:null});if(mark==='b')slip(C);C.depth+=m+bonus;T.n++;
 if(q){const k=q.sub+'.'+q.topic,s=T.stats[k]=T.stats[k]||[0,0];s[0]++;if(mark==='g')s[1]++;C.used.push(q.id);
  const same=x=>x.id===q.id&&x.q===q.q;if(mark==='g')T.miss=T.miss.filter(x=>!same(x));else if(!T.miss.some(same))T.miss=T.miss.filter(x=>!inGroup(x,C.group||'p56')).concat(T.miss.filter(x=>inGroup(x,C.group||'p56')).concat(q).slice(-20))}
 HB.note(C,q,mark,{w:C.group==='p4'?'p4':'main',reach:reach(C.depth),best:S.best[key(C.sub,C.group||'p56')]||0,was:C.depth-m-bonus,now:C.depth});
 save();if(m){busy=true;Snd.dig();render();await Scene.go(C.depth,hud);busy=false;if(S.cur!==C)return;Snd.good();if(C.res.lv?.up||C.res.find||C.res.goal)setTimeout(Snd.good,300)}else{Snd.bad();Scene.mood('dizzy')}render();$('#next')?.focus({preventScroll:true})}
// Finds the player can get with this score.
const reach=d=>d>0?FINDS.map((_,i)=>i).filter(i=>FINDS[i].l<=Scene.layer(d)):[];
function next(){const C=S.cur;if(busy||!C)return;if(!C.dead&&C.i+1<C.plan.length){C.i++;slot();Scene.mood('idle');save();return render()}
 // dig over
 const g=C.group||'p56',bk=key(C.sub,g),e={dead:C.dead,depth:C.depth,lost:C.lost,log:C.log,kind:C.kind,sub:C.sub,topic:C.topic,group:g};
 if(C.kind==='daily'||C.kind==='free'){e.best=C.depth>(S.best[bk]||0)&&C.depth>0;if(e.best)S.best[bk]=C.depth}
 if(C.kind==='daily'){const k=C.day+'|'+bk;if(!(k in S.daily)){S.daily[k]=C.depth;const ks=Object.keys(S.daily).sort();while(ks.length>40)delete S.daily[ks.shift()]}}
 const pool=C.guest?[]:reach(C.depth).filter(i=>!S.finds.includes(i));if(pool.length){e.find=HB.pick(pool);S.finds.push(e.find)}
 HB.finish(C,e,C.depth,C.group==='p4'?'p4':'main');S.cur=null;S.end=e;view='end';Scene.mood(e.dead?'idle':'happy');save();render()}

// ---------- finds ----------
const FINDS=[
{l:0,n:'Earthworm',f:'Its tunnels let air and water into the soil.',s:'<path d="M12 60c10-30 20 10 30-14s22-30 34-14" fill="none" stroke="#b5574f" stroke-width="17" stroke-linecap="round"/><path d="M12 60c10-30 20 10 30-14s22-30 34-14" fill="none" stroke="#f19a8c" stroke-width="12" stroke-linecap="round"/><circle cx="75" cy="30" r="2.5" fill="#33172b"/>'},
{l:0,n:'Lost marble',f:'Glass is made by heating sand until it melts.',s:'<circle cx="45" cy="45" r="30" fill="#8fdcf0" stroke="#2b7f9c" stroke-width="3"/><path d="M27 60c4-30 30-6 36-34" fill="none" stroke="#e0457a" stroke-width="9" stroke-linecap="round"/><circle cx="33" cy="32" r="6" fill="#fff"/>'},
{l:1,n:'Tunnel bolt',f:'Steel is mostly iron, so a magnet attracts it.',s:'<path d="M37 34h16v42H37z" fill="#9fb0bb" stroke="#4d5c68" stroke-width="3"/><path d="M37 46h16M37 56h16M37 66h16" stroke="#4d5c68" stroke-width="3"/><path d="M26 14h38l6 11-6 11H26l-6-11z" fill="#c7d3db" stroke="#4d5c68" stroke-width="3"/>'},
{l:1,n:'Old coin',f:'Copper is a metal, but a magnet does not attract it.',s:'<circle cx="45" cy="45" r="31" fill="#d98a4b" stroke="#8a4a1c" stroke-width="3"/><circle cx="45" cy="45" r="23" fill="none" stroke="#8a4a1c" stroke-width="2"/><path d="M45 30l4 10 11 1-8 7 2 11-9-6-9 6 2-11-8-7 11-1z" fill="#ffd9a0"/>'},
{l:2,n:'Shark tooth',f:'Sharks grow new teeth again and again all their lives.',s:'<path d="M16 24c18-10 40-10 58 0-14 14-20 34-29 54-9-20-15-40-29-54z" fill="#fff3dc" stroke="#7a5a6a" stroke-width="3"/><path d="M16 24c18-10 40-10 58 0l-7 9c-14-6-30-6-44 0z" fill="#a48a96"/>'},
{l:2,n:'Ammonite',f:'A sea animal with a coiled shell. It died out about 66 million years ago.',s:'<circle cx="45" cy="45" r="31" fill="#e6c39a" stroke="#8c5f4c" stroke-width="3"/><path d="M76 45a27 27 0 1 0-27 27 21 21 0 0 0 19-23 17 17 0 0 0-19-17 13 13 0 0 0-11 15 9 9 0 0 0 11 7" fill="none" stroke="#8c5f4c" stroke-width="4" stroke-linecap="round"/>'},
{l:3,n:'Amethyst',f:'A purple kind of quartz crystal.',s:'<path d="M20 74l-6-34 12-12 10 14 9-30 13 6 4 28 12-6 4 16-8 18z" fill="#b57bea" stroke="#5e2f94" stroke-width="3" stroke-linejoin="round"/><path d="M45 12l-3 60M62 46l-4 26M26 28l3 44" stroke="#e6cbff" stroke-width="3"/>'},
{l:3,n:'Geode',f:'A plain rock outside, with crystals growing in the hollow inside.',s:'<path d="M12 46c0-24 20-34 36-33s31 14 30 34-18 31-35 30-31-9-31-31z" fill="#7c6a75" stroke="#3a2a35" stroke-width="3"/><path d="M24 46c0-15 12-22 23-21s20 9 19 22-11 19-22 18-20-6-20-19z" fill="#3d97ab"/><path d="M34 48l6-13 6 13zM46 54l7-15 6 15zM36 60l6-9 6 9z" fill="#c4fbf5"/>'},
{l:4,n:'Obsidian',f:'Volcanic glass. It forms when lava cools very quickly.',s:'<path d="M18 62l8-36 24-14 24 22-4 32-26 12z" fill="#33203a" stroke="#150a1a" stroke-width="3" stroke-linejoin="round"/><path d="M26 26l18 16 6-30M44 42l26 24M44 42l0 36" stroke="#8a6a96" stroke-width="2.5" fill="none"/>'},
{l:4,n:'Olivine',f:'A green mineral found in much of the rock deep below Earth’s crust.',s:'<path d="M45 12l28 20v26L45 78 17 58V32z" fill="#9ccc4a" stroke="#47701a" stroke-width="3" stroke-linejoin="round"/><path d="M45 12v22l28-2M45 34L17 32M45 34l14 24 14 0M45 34L31 58H17M31 58h28L45 78z" stroke="#e2f7b0" stroke-width="2.5" fill="none"/>'},
{l:5,n:'Iron heart',f:'Earth’s inner core is a solid ball, mostly iron and nickel.',s:'<path d="M45 76C10 50 12 18 32 18c8 0 12 6 13 10 1-4 5-10 13-10 20 0 22 32-13 58z" fill="#d6603a" stroke="#6e1f10" stroke-width="3"/><path d="M27 32c2-5 6-6 9-5" stroke="#ffd0a0" stroke-width="5" stroke-linecap="round" fill="none"/>'},
{l:5,n:'Gok’s golden drill',f:'Only diggers who reach the core ever find it.',s:'<path d="M28 40h34L45 80z" fill="#ffc928" stroke="#8a5a00" stroke-width="3" stroke-linejoin="round"/><path d="M32 49l24-4M36 59l16-4M40 69l8-3" stroke="#8a5a00" stroke-width="3"/><path d="M22 26h46v14H22z" fill="#fff0b0" stroke="#8a5a00" stroke-width="3"/><path d="M38 10h14v16H38z" fill="#e0457a" stroke="#8a5a00" stroke-width="3"/>'}];
const ic=(s,v=90)=>`<svg viewBox="0 0 ${v} ${v}" aria-hidden="true">${s}</svg>`;

// ---------- sound ----------
const Snd=(()=>{let a;const tone=(f,t,d,ty='triangle',v=.13)=>{if(S.mute)return;try{a=a||new(window.AudioContext||webkitAudioContext);if(a.state==='suspended')a.resume().catch(()=>{});const o=a.createOscillator(),g=a.createGain(),n=a.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(a.destination);o.start(n);o.stop(n+d)}catch{}};
 return{good(){[523,659,784].forEach((f,i)=>tone(f,i*.09,.25))},bad(){tone(180,0,.25,'square',.06);tone(130,.12,.3,'square',.06)},dig(){for(let i=0;i<9;i++)tone(90+i%2*35,i*.08,.09,'sawtooth',.06)},tap(){tone(420,0,.06,'triangle',.06)}}})();

// ---------- drawing the screens ----------
const I={home:'<path d="M4 12l8-7 8 7M7 10v9h10v-9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',on:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9q3 3 0 6M18.500 6.500q5 5.500 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',off:'<path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'};
function hud(d){const h=$('#hud');if(typeof d==='number'){const e=h.querySelector('#dep');if(e)e.textContent=Math.round(d)+' m';paint(d);return}
 const C=S.cur;
 h.innerHTML=(view==='home'?'':`<button data-a="home" aria-label="Home">${ic(I.home,24)}</button>`+LV.chip(passes(view==='dig'?C.group||'p56':view==='end'?S.end.group||'p56':S.group||'p56')))+'<span class="sp"></span>'+(view==='dig'?`<span class="pill"><b class="num" id="dep">${C.depth} m</b></span>`:'')+(view==='home'?'<a class="all" href="../" aria-label="All games"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></g></svg></a>':'')+`<button data-a="mute" aria-label="${S.mute?'Turn sound on':'Turn sound off'}">${ic(S.mute?I.off:I.on,24)}</button>`+(view==='home'?'<button data-share aria-label="Share this game"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500L12 3.500l4 4M6 11v8.500h12V11" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'')}
function paint(d){document.documentElement.style.setProperty('--ui',Scene.LAYERS[Scene.layer(d)].ui)}
const ansText=q=>q.ok||((q.unit==='$'?'$':'')+(q.show||GOK_MATH.fmt(q.a))+(q.unit&&q.unit!=='$'?(q.unit==='%'||q.unit==='°'?'':' ')+q.unit:''));

const lvl=()=>S.group==='p4'?'p4':'main';
const findCard=(i,gold,head)=>{const f=FINDS[i];return`<div class="card find${gold?' hbgold':''}">${ic(f.s)}<div><b>${head}: ${f.n}</b><p>${f.f}</p></div></div>`};
const V={
home(){const w=lvl(),C=S.cur,fix=HB.toFix(w),b=S.best[key(S.sub)],dk=day()+'|'+key(S.sub),done=S.daily[dk];Scene.best(b||0);
 if(!S.group)return`<p class="lead">Answer questions to help Gok dig to the core. Who is playing?</p>${Object.entries(GROUP).map(([k,g])=>`<button class="big ${k==='p4'?'alt':''}" data-a="group" data-v="${k}">${g.n}<small>${g.t}</small></button>`).join('')}<p class="soon">You can change this at any time. Each group has its own level.</p>`;
 return`<div class="subs two" role="group" aria-label="Player group">${Object.entries(GROUP).map(([k,g])=>`<button data-a="group" data-v="${k}" aria-pressed="${S.group===k}">${g.n}</button>`).join('')}</div>
 ${HB.today(w,S.group==='p4'?'Answer Math and Science questions to help Gok dig to the core.':'Answer PSLE questions to help Gok dig to the core.')}
 <div class="subs" role="group" aria-label="Subject">${Object.entries(SUB).map(([k,v])=>`<button data-a="sub" data-v="${k}" aria-pressed="${S.sub===k}">${v}</button>`).join('')}</div>
 ${LV.card(passes(view==='end'?S.end.group||'p56':S.group),HP.line(GROUP[(view==='end'?S.end.group:S.group)||'p56'].lv))}
 ${C?`<button class="big ${HB.rest(w)?'alt':''}" data-a="resume">Continue your ${C.group&&C.group!==S.group||!C.group&&S.group==='p4'?GROUP[C.group||'p56'].n+' ':''}dig<small>Question ${C.i+1} of ${C.plan.length}, ${C.depth} m down</small></button>`:''}
 <button class="big ${C||HB.rest(w)?'alt':''}" data-a="daily">Today’s ${SUB[S.sub]} dig<small>${done!==undefined?`You reached ${done} m. Play again with new questions`:'7 questions, new every day'}</small></button>
 ${HB.back(w)}
 <button class="big alt" data-a="free">Unlimited dig<small>${b?`Your best is ${b} m`:'New questions every time'}</small></button>
 ${fix.length?`<button class="big alt" data-a="fix">Fix-it dig<small>${fix.length} question${fix.length>1?'s':''} to get right this time</small></button>`:''}
 <div class="row"><button class="flat" data-a="topics">Topics and progress</button><button class="flat" data-a="finds">My finds ${S.finds.length}/${FINDS.length}</button></div>
 <button class="flat wide" data-a="duel">Challenge a friend or parent</button>
 ${GokScores.link()}<details><summary>How to play</summary>${LV.how}${HP.how}${HB.how}<p>P5/P6 covers PSLE topics. P4 and below starts with P1 and P2 Math and climbs to P4. Science covers P3 and P4 topics, because Science starts in P3.</p><p>Harder questions dig deeper: easy 10 m, medium 20 m, hard 35 m. Every wrong answer takes away 5 m.</p><p>If you miss, you get a hint and a second try for half the depth.</p><p>In a “Name one” round there are many right answers. Rarer answers dig deeper. We chose the ratings, they do not come from other players. You only lose points there if all three tries miss.</p><p>Three right in a row adds 5 m to every dig until you miss.</p></details>
 <p id="saved">${STORE.note()}</p>
 <p class="soon">English and Chinese tunnels are not open yet.</p>`},
dig(){const C=S.cur,n=C.plan.length;const dots=`<div class="dots" role="img" aria-label="Question ${C.i+1} of ${n}">${C.plan.map((_,i)=>`<i class="${C.log[i]?(C.log[i].mark[0]==='n'?'g':C.log[i].mark):i===C.i?'now':''}"></i>`).join('')}</div>`;
 const streak=C.step==='ask'&&!C.tries&&C.combo>=2?`<p class="fine">${C.combo} in a row! The next right answer digs ${BONUS} m extra.</p>`:'';
 return HP.strip(C)+dots+streak+(C.nm?nameCard(C):qCard(C))},
end(){const e=S.end,L=Scene.LAYERS[Scene.layer(e.depth)],bad=e.log.filter(x=>x.q),ok=e.log.filter(x=>x.mark==='g'||x.mark[0]==='n').length;
 return`${HP.over(e)}<h2>${e.depth?L.name:'Still at the surface'}</h2><p class="num depth">${e.depth} m</p><p>${ok} of ${e.log.length} right first time.${e.lost?` Wrong answers cost you ${e.lost} m.`:''}${e.best?' That is your new best!':e.depth>=200?' You reached the core!':''}</p>
 ${e.find===undefined?'':findCard(e.find,false,'You found')}
 ${LV.card(passes(view==='end'?S.end.group||'p56':S.group),HP.line(GROUP[(view==='end'?S.end.group:S.group)||'p56'].lv))}
 ${HB.end(e,e.depth,S.best[key(e.sub,e.group||'p56')]||0,e.group==='p4'?'p4':'main')}
 ${HB.stop(e.group==='p4'?'p4':'main')}
 <button class="big ${HB.rest(e.group==='p4'?'p4':'main')?'alt':''}" data-a="again">${e.kind==='duel'?'New question set':e.kind==='topic'?'Dig this topic again':'Dig again'}</button>
 <div class="row"><button class="flat" data-a="copy">Copy my result</button><button class="flat" data-a="home">Home</button></div>
 ${bad.length?`<h2>Look at these again</h2>${bad.map(({q})=>`<div class="card"><p class="q">${q.q}</p>${q.pic}<p><b>Answer: ${ansText(q)}</b></p><p>${q.why}</p></div>`).join('')}`:''}`},
topics(){return`<div class="top"><h2>${GROUP[S.group].n} topics</h2><button class="flat" data-a="home">Back</button></div><p>Bars show how often the answer was right first time. Dig a topic for 5 questions.</p>`+['math','sci'].map(x=>[key(x),SUB[x]]).map(([s,nm])=>`<h2>${nm}</h2><div>${Object.entries(BANK[s].topics).map(([k,v])=>{const[a,b]=S.stats[s+'.'+k]||[0,0],p=a?Math.round(b/a*100):0;return`<div class="tp"><b>${v}</b><div class="m"><i style="width:${p}%"></i></div><span>${a?`${b} of ${a} right first time`:'Not tried yet'}</span><button data-a="topic" data-v="${s}.${k}" aria-label="Dig ${v}">Dig</button></div>`}).join('')}</div>`).join('')},
duel:()=>HB.challenge(),
finds(){return`<div class="top"><h2>My finds</h2><button class="flat" data-a="home">Back</button></div><p>Every dig brings up something new. Rare ones are deeper down. ${HB.goldLine()}</p><div class="finds">${FINDS.map((f,i)=>S.finds.includes(i)?`<div class="card${HB.gold(i)}">${ic(f.s)}<b>${f.n}</b><p>${f.f}</p></div>`:`<div class="card lock">${ic(f.s)}<b>${Scene.LAYERS[f.l].name}</b><p>Reach ${Scene.LAYERS[f.l].at||1} m to find it.</p></div>`).join('')}</div>`}};
const pad=frac=>`<div class="keys">${['7','8','9','⌫','4','5','6','/','1','2','3','.','0','00'].map(k=>`<button data-a="key" data-v="${k}" ${k==='⌫'?'aria-label="Delete"':''}>${k}</button>`).join('')}<button class="go" data-a="send">Dig!</button></div>`;
function result(C,why,extra=''){const r=C.res,t=r.mark==='b'?`<p class="res no">${C.late?'Time’s up!':'Too hard to dig through'}</p>${minus(C)}`:`<p class="res ok">${r.mark==='h'?'Got it on the second try':{n1:'Good one',n2:'Clever answer',n3:'Rare answer!'}[r.mark]||'Right!'} +${r.m+r.bonus} m</p>`;
 return`${t}${LV.after(r.lv)}${HP.after(C)}${r.bonus?`<p class="fine">Includes ${r.bonus} m for ${C.combo} in a row.</p>`:''}${extra}<p>${why}</p></div>${HB.after(C,findCard,busy)}<button class="${HB.next(C)}" id="next" data-a="next" ${busy?'disabled':''}>${!C.dead&&C.i+1<C.plan.length?'Next':'See how deep you got'}</button>`}
function qCard(C){const q=C.q,done=C.step==='done';let h=`<div class="card">${LV.tag(C,topicName(q.sub+'.'+q.topic),q.tier,HB.worth(C,M[q.tier])+' m')}<p class="q">${q.q.replace(/(\d|<\/span>) (cm|m|km|kg|g|ℓ|ml|min|h)(?![a-z])/g,'$1\u00a0$2')}</p>${q.pic}`;
 if(q.opts)h+=`<div class="opts">${q.opts.map((o,i)=>`<button class="opt ${C.out.includes(o)?'no':done&&o===q.ok?'yes':''}" data-a="opt" data-v="${i}" ${done||C.out.includes(o)?'disabled':''}>${o}</button>`).join('')}</div>`;
 if(done)return h+result(C,q.why,q.opts?'':`<p><b>Answer: ${ansText(q)}</b></p>`);
 if(C.tries)h+=`${minus(C)}<p class="hint">${q.opts?'':`Not ${esc(C.out[0])}. `}Hint: ${q.hint} One more try for half the depth.</p>`;
 if(msg)h+=`<p class="hint">${msg}</p>`;
 if(!q.opts)h+=`<div class="ans">${q.unit==='$'?'<span>$</span>':''}<output id="out">${esc(typed)}</output>${q.unit&&q.unit!=='$'?`<span>${q.unit}</span>`:''}</div>${pad()}`;
 return h+'</div>'}
function nameCard(C){const{s,i,p}=C.nm,d=BANK[s].names[i],done=C.step==='done';let h=`<div class="card"><p class="q">${isMath(s)?d.q(p):d.q}</p>${isMath(s)?d.pic(p):GOK_PIC.row(d.pic)}`;
 if(done)return h+result(C,isMath(s)?d.why(p):d.why,C.said?`<p>You said <b>${esc(C.said)}</b>.</p>`:msg?`<p>${msg}</p>`:'');
 h+=`<p>${isMath(s)?d.tip:'Many answers are right. Rarer ones dig deeper.'} Up to 35 m.</p>`;if(msg)h+=`<p class="hint">${msg} ${C.tries?`${3-C.tries} ${C.tries===2?'try':'tries'} left.`:''}</p>`;
 return h+(isMath(s)?`<div class="ans"><output id="out">${esc(typed)}</output></div>${pad()}`:`<form id="nf"><div class="ans"><input id="word" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" aria-label="Your answer" placeholder="Type your answer" value="${esc(typed)}"></div><button class="big" style="margin-top:12px">Dig!</button></form>`)+'</div>'}

let shown='';
function render(){if(view==='dig'&&!S.cur)view='home';if(view==='end'&&!S.end)view='home';app.className=view==='home'?'home':view==='dig'?'ask':'';const id=view+(S.cur&&view==='dig'?S.cur.i+S.cur.step:'');const y=panel.scrollTop;panel.innerHTML=V[view]();hud();if(view!=='home')Scene.best(0);
 if(!busy)paint(view==='dig'?S.cur.depth:view==='end'?S.end.depth:0);
 if(id!==shown){shown=id;panel.scrollTop=0;if(view==='dig'&&S.cur.step==='done'&&!busy)$('.res')?.scrollIntoView({block:'nearest'});else panel.focus({preventScroll:true})}else panel.scrollTop=y;
 if(view==='dig'&&S.cur.step==='done'){const r=panel.querySelector('.res');$('#live').textContent=r.textContent;panel.querySelector('#next').scrollIntoView({block:'nearest'})}else $('#live').textContent=msg.replace(/<[^>]+>/g,'')||''}
const type=k=>{if(k==='⌫')typed=typed.slice(0,-1);else if((typed+k).length<=10)typed+=k;const o=$('#out');if(o)o.textContent=typed};
const goHome=()=>{view='home';Scene.jump(0);Scene.mood('idle');render()};
const A={home:goHome,group(v){const first=!S.group;S.group=v;save();render();if(!first)panel.querySelector(`[data-a=group][data-v=${v}]`).focus({preventScroll:true})},mute(){S.mute=!S.mute;save();hud()},sub(v){S.sub=v;save();render();panel.querySelector(`[data-a=sub][data-v=${v}]`).focus({preventScroll:true})},daily:()=>start('daily'),free:()=>start('free'),fix:()=>start('fix'),back:()=>start('back'),
 duel(){view='duel';render()},newset:()=>start('duel',null,HB.code(LV.at(passes()).l,(S.group==='p4'?3:0)+Object.keys(SUB).indexOf(S.sub))),code(){const c=HB.typed();if(c)start('duel',null,c)},replay:v=>start('duel',null,v),guest(){start('duel',null,S.end.code,{first:S.end.depth})},
 topic:v=>start('topic',v),topics(){view='topics';render()},finds(){view='finds';render()},resume(){S.group=S.cur.group||'p56';view='dig';Scene.jump(S.cur.depth);render()},
 opt(v){answer(S.cur.q.opts[v])},key:type,send(){answer(typed)},next,
 again(){const e=S.end;S.group=e.group||'p56';if(e.kind==='duel')return A.newset();if(e.kind==='back')return HB.due(lvl()).length?start('back'):goHome();if(e.kind==='topic')start('topic',e.topic);else if(e.kind==='fix')HB.toFix(lvl()).length?start('fix'):goHome();else{S.sub=e.sub;start('free')}},
 async copy(_,b){const e=S.end,t=`GOK ${e.kind==='daily'?'daily dig':'dig'} (${e.kind==='topic'?topicName(e.topic):SUB[e.sub]||(e.kind==='back'?'Comeback':'Fix-it')}): ${e.depth} m, ${Scene.LAYERS[Scene.layer(e.depth)].name}\n${e.log.map(x=>x.mark==='b'?'🟥':x.mark==='h'?'🟨':'🟩').join('')}${HB.tail(e)}`;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy did not work'}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||(busy&&b.dataset.a!=='mute'&&b.dataset.a!=='home'))return;if(busy&&b.dataset.a==='home')return;if(b.dataset.a!=='opt'&&b.dataset.a!=='send')Snd.tap();A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('submit',e=>{e.preventDefault();typed=$('#word').value;answer(typed)});
document.addEventListener('input',e=>{if(e.target.id==='word')typed=e.target.value});
document.addEventListener('keydown',e=>{if(!$('#out')||e.ctrlKey||e.metaKey||e.altKey)return;if(/^[0-9./]$/.test(e.key)){e.preventDefault();type(e.key)}else if(e.key==='Backspace'){e.preventDefault();type('⌫')}else if(e.key==='Enter'&&!e.target.closest('button')){e.preventDefault();answer(typed)}});

const boot=d=>{try{load(STORE.read())}catch{}if(d&&d.S){load(d.S);view=d.view||'home';typed=d.typed||'';msg=d.msg||''}Scene.init($('#cv'));if(view==='dig'&&S.cur)Scene.jump(S.cur.depth);render();link()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,view,typed,msg}));hot?.ready?hot.ready(boot):boot(hot?.data);
}
