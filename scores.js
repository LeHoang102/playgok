// Score records and the scoreboard for all players, in every game, on the Scores page (/scores/) and in Settings on the home page.
// This file loads before game.js and adds to GokHabit, so the games themselves do not change.
// The player's own record stays in this browser. A score is only sent once the player has chosen a nickname.
// gok-scores-v1: {v:1, n: rounds counted, me: {key, nick}, next: when the nickname can change again, g: {board: {r: last 10 rounds [score, day, part], b: [best, day], w: [week, best], sa, sw: best scores already sent}}}
{
const API='https://playgok.leminh-hoang.workers.dev'; // address of the scoreboard service, without a slash at the end. Empty: only the player's own record is shown
const KEY='gok-scores-v1',ROOT=new URL('.',document.currentScript.src).href;
const com=n=>n.toLocaleString('en'),of=(a,b=a+'s')=>n=>com(n)+' '+(n===1?a:b),m=n=>com(n)+' m',P2='PSLE Math and Science';
// max: the best possible round. The service checks it too, in its own list.
const B={'pick-a-beast':{n:'Pick-a-Beast',k:'gok-beast-v1',u:of('footprint'),max:2700},vietnam:{n:'Vietnam History Voyage',k:'gokvn-v1',u:of('lantern'),max:27},travel:{n:'Gok Goes Travelling',k:'gok-travel-v1',u:n=>com(n)+' km',max:54000},history:{n:'World history dig',k:'gok-history-v1',u:m,max:270},
 psle:{n:P2+', P5/P6',k:'gok-v1',u:m,max:270},'psle-p4':{n:P2+', P4 and below',k:'gok-v1',u:m,max:270,go:'psle',lv:'p4'},music:{n:'Gok’s Big Gig',k:'gok-music-v1',u:of('fan'),max:2700},'k-stan':{n:'K-stan',k:'gok-kpop-v1',u:of('fan'),max:2700},
 architects:{n:'GOK Architects',k:'gok-arch-v1',u:of('floor'),max:54},civil:{n:'GOK Civil Engineers',k:'gok-civil-v1',u:m,max:270},electrical:{n:'Grid Rescue',k:'gok-ee-v1',u:n=>com(n)+' MW',max:270}};
const PART={math:'Math',sci:'Science',mix:'Mix',design:'Design',tech:'Technical',core:'Circuits',power:'Power'};
const esc=s=>String(s).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`),$=s=>document.querySelector(s);
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const num=d=>d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate(),when=n=>n?new Date(n/1e4|0,(n/100|0)%100-1,n%100).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):'';
// Weeks start on Monday at midnight in Singapore, as in the service.
const week=(t=Date.now())=>{const d=new Date(t+288e5);return new Date(d.getTime()-(d.getUTCDay()+6)%7*864e5).toISOString().slice(0,10)};

// ---------- the player's own record ----------
// The first time, it starts from what each game already saved: the best score and the first try of each day.
const old=id=>{const S=get(B[id].k),g={r:[],b:[0,0]};if(!S)return g;const p4=k=>k[0]==='j',mine=k=>!id.startsWith('psle')||p4(k)===(id==='psle-p4'),part=k=>id==='psle-p4'?k.slice(1):k,from=+week().replace(/-/g,'');
 for(const[k,n]of Object.entries(S.daily||{}).sort()){const[d,p='']=k.split('|');if(!n||!mine(p))continue;const day=+d.replace(/-/g,'');g.r.push(p?[n,day,part(p)]:[n,day]);if(n>g.b[0])g.b=[n,day];if(day>=from&&n>(g.w?.[1]||0))g.w=[week(),n]}
 g.r=g.r.slice(-10);for(const[k,n]of typeof S.best==='object'?Object.entries(S.best||{}):[['',S.best||0]])if((k?mine(k):true)&&n>g.b[0])g.b=[n,0];return g};
const load=()=>{const o=get(KEY),D=o&&o.v===1?o:{v:1,n:0,me:null,g:{}};for(const id in B)if(!D.g[id]){const g=old(id);if(g.b[0]){D.g[id]=g;D.n=D.n||1}}return D};
const edit=f=>{const D=load(),r=f(D);put(KEY,D);return r};
const add=(id,n,part)=>edit(D=>{const g=D.g[id]=D.g[id]||{r:[],b:[0,0]},d=num(new Date),w=week();D.n++;g.r=g.r.concat([part?[n,d,part]:[n,d]]).slice(-10);if(n>g.b[0])g.b=[n,d];if(n&&(g.w?.[0]!==w||n>g.w[1])){if(g.w?.[0]!==w)delete g.sw;g.w=[w,n]}});
const weekBest=g=>g?.w?.[0]===week()?g.w[1]:0;

// ---------- the scoreboard service ----------
const call=async(path,body)=>{const r=await fetch(API+path,{signal:AbortSignal.timeout(8000),...(body&&{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})}),o=await r.json();if(!r.ok)throw Object.assign(Error(o.why),{why:o.why,next:o.next});return o};
let line=Promise.resolve(); // one request that changes something at a time
const queue=f=>line=line.then(f,f);
// Sends every best score that the service does not have yet. A score that could not be sent goes along the next time.
const send=()=>queue(async()=>{const D=load();if(!API||!D.me||D.me.hid)return;const list=[],w=week();
 for(const[id,g]of Object.entries(D.g)){if(!B[id])continue;const a=g.b[0],x=weekBest(g),ok=n=>n>0&&n<=B[id].max&&Number.isInteger(n);if(ok(x)&&x>(g.sw||0))list.push({board:id,score:x,week:true});if(ok(a)&&a>(g.sa||0)&&a>x)list.push({board:id,score:a,week:false})}
 if(!list.length)return;const go=()=>call('/score',{key:D.me.key,list});
 try{await go().catch(e=>{if(e.why!=='wait')throw e;return new Promise(r=>setTimeout(r,4500)).then(go)});edit(N=>{for(const x of list){const g=N.g[x.board];if(!g)continue;g.sa=Math.max(g.sa||0,x.score);if(x.week&&g.w?.[0]===w)g.sw=x.score}})}
 catch(e){if(e.why==='key')edit(N=>{N.me=null;fresh(N)});else if(e.why==='renamed')edit(N=>{N.me.hid=1});else throw e}});
const fresh=D=>{for(const g of Object.values(D.g)){delete g.sa;delete g.sw}};
const WHY={space:'Use one word, without spaces.',length:'Use 3 to 14 letters or numbers.',letters:'Use only letters and numbers, with at least one letter.',digits:'Use at most 3 numbers.',word:'That nickname can’t be used. Try another one.',taken:'Someone already has that nickname. Try another one.'};
const pick=a=>a[Math.random()*a.length|0],idea=()=>pick(['Brave','Happy','Swift','Lucky','Sunny','Clever','Cosmic','Jolly','Mighty','Turbo','Fuzzy','Magic'])+pick(['Otter','Panda','Tiger','Gecko','Koala','Robin','Whale','Lynx','Rhino','Bee','Yak','Dino'])+(10+Math.random()*90|0);

// ---------- pieces of screens ----------
// A nickname can change once every 7 days. The service checks it. Leaving starts the 7 days too, so that leaving and joining again is no way around it.
const WAIT=7*864e5,wait=D=>!D.me?.hid&&D.next>Date.now()?D.next:0,day=t=>new Date(t).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const form=(why='',go='Join')=>`<div class="scjoin"><label for="scnick"><b>${why||'Join the scoreboard'}</b></label><p>Make up a nickname. <b>Don’t use your real name</b>, because everyone can see it. We keep only your nickname and best scores. <a href="${ROOT}privacy/#scoreboard">Privacy</a></p><div class="scin"><input id="scnick" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go" placeholder="Nickname"><button data-sc="join">${go}</button></div><div class="scideas"><span>Ideas:</span>${[idea(),idea(),idea()].map(x=>`<button data-sc="idea">${x}</button>`).join('')}</div><p id="scmsg" role="status"></p></div>`;
const table=(rows,id,me,n)=>{const nick=me&&!me.hid&&me.nick;let last=null,pos=0;const at=rows.findIndex(r=>r.nick===nick);return rows.length?`<ol class="sctop">${rows.map((r,i)=>{if(r.score!==last){pos=i+1;last=r.score}return i<n||i===at?`<li class="${i===at?'me':''}${pos<4?' p'+pos:''}"><i>${pos}</i><b>${esc(r.nick)}${i===at?' <small>(you)</small>':''}</b><span>${B[id].u(r.score)}</span></li>`:''}).join('')}</ol>`:''};
const player=D=>{const me=D.me,w=wait(D);return!me?w?`<p>You left the scoreboard. You can join again on ${day(w)}.</p>`:form():me.hid?form('Please choose another nickname','Save'):ask==='name'?form('Change your nickname','Save')+'<p class="scfine">You can change it once every 7 days.</p><div class="scbtns"><button data-sc="keep">Keep my nickname</button></div>'
 :ask==='leave'?`<p>Take <b>${esc(me.nick)}</b> and all your scores off the scoreboard? Your own record on this device stays. You can join again after 7 days.</p><div class="scbtns"><button data-sc="leave">Yes, take me off</button><button data-sc="keep">No, stay</button></div>`
 :`<p>You play as <b class="scme">${esc(me.nick)}</b></p>${w?`<p class="scfine">You can change your nickname again on ${day(w)}.</p>`:''}<div class="scbtns">${w?'':'<button data-sc="name">Change nickname</button>'}<button data-sc="askleave">Leave the scoreboard</button></div>`};
const none={week:'No scores this week yet. Be the first!',all:'No scores yet. Be the first!'},away='The scoreboard can’t be reached right now. Your scores are safe on this device and will be added later.';
const seen={};const top=async id=>seen[id]=await call('/top?board='+id);

// ---------- in the games ----------
let board='',card=null;
const all=id=>`<a class="opt sclink" href="${ROOT}scores/#${id}">All my scores${API?' and scoreboards':''}</a>`;
const inner=(id,state)=>{const D=load(),g=D.g[id];if(!API)return`<p class="q">My last rounds</p>${rounds(g,id,5)}${all(id)}`;
 const t=seen[id],mine=weekBest(g);return`<p class="q">Scoreboard this week</p>${t?table(t.week,id,D.me,5)||`<p>${none.week}</p>`:`<p>${state==='away'?away:'Loading the scoreboard…'}</p>`}
 ${t&&D.me&&!D.me.hid&&mine&&!t.week.some(r=>r.nick===D.me.nick)?`<p>${state==='away'?away:`Your best this week is ${B[id].u(mine)}. The top 20 is still ahead of you.`}</p>`:''}
 ${!D.me||D.me.hid?player(D):''}${all(id)}`};
const draw=(id,state)=>{const c=$('#sccard');if(c&&c.dataset.id===id&&!$('#scnick')?.value)c.innerHTML=inner(id,state)};
const refresh=async id=>{if(!API)return;let bad='';try{await send()}catch{bad='away'}try{await top(id)}catch{bad='away'}draw(id,bad)};
const done=new WeakSet;
const make=globalThis.GokHabit;
if(make)globalThis.GokHabit=o=>{const H=make(o),slug=$('#app').dataset.game,{end,today}=H,id=w=>w==='p4'?slug+'-p4':slug;
 // What the game saved before this file existed is copied now, before a round ends, so that no round counts twice.
 edit(D=>{for(const x in B)if((B[x].go||x)===slug)D.g[x]=D.g[x]||old(x)});
 H.today=(w='main',lead='')=>{if(lead)board=id(w);return today.call(H,w,lead)};
 // Only the daily round and the free round count, as for the best score in each game. A second player on this device does not count.
 H.end=(e,n,best,w='main')=>{const h=end.call(H,e,n,best,w);if(e.guest||!['daily','free'].includes(e.kind))return h;const b=id(w);
  if(!done.has(e)){done.add(e);add(b,n,e.sub);delete seen[b];card=b;setTimeout(()=>refresh(b))}return`${h}<div class="card sccard" id="sccard" data-id="${b}">${inner(b)}</div>`};
 return H};
globalThis.GokScores={link:()=>`<a class="flat wide sclink" href="${ROOT}scores/#${board}">My scores${API?' and scoreboard':''}</a>`};

// ---------- the player's last rounds ----------
const rounds=(g,id,n=10)=>g&&g.r.length?`<ol class="scrow">${g.r.slice(-n).reverse().map(([s,d,p])=>`<li><span>${when(d)}${p&&PART[p]?`, ${PART[p]}`:''}</span><i aria-hidden="true"><u style="width:${s/(g.b[0]||1)*100}%"></u></i><b>${B[id].u(s)}</b></li>`).join('')}</ol>`:'<p>Finish a daily or a new round, and it shows up here.</p>';

// ---------- the Scores page ----------
const page=$('#scores');let tab='week',cur='',ask='';
const level=id=>{const p=get(B[id].k)?.lv?.[B[id].lv||'main']||0;let l=1,x=p;while(x>=l+4)x-=l+++4;return l};
const lately=D=>Object.keys(D.g).filter(id=>B[id]&&D.g[id].r.length+D.g[id].b[0]).sort((a,b)=>(D.g[b].r.at(-1)?.[1]||0)-(D.g[a].r.at(-1)?.[1]||0));
function show(state){const D=load(),mine=lately(D),g=D.g[cur],t=seen[cur],me=D.me,x=$('#scnick')?.value;const w=weekBest(g);
 page.innerHTML=`${API?`<section class="sccard">${player(D)}</section>`:''}
 <label class="scpick"><span>Game</span><select id="scgame">${Object.entries(B).map(([id,b])=>`<option value="${id}"${id===cur?' selected':''}>${b.n}</option>`).join('')}</select></label>
 <div class="sctwo${API?'':' one'}">${API?`<section class="sccard"><h2>Scoreboard</h2><div class="sctabs" role="group" aria-label="Period"><button data-sc="tab" data-v="week" aria-pressed="${tab==='week'}">This week</button><button data-sc="tab" data-v="all" aria-pressed="${tab==='all'}">All time</button></div>${t?table(t[tab],cur,me,20)||`<p>${none[tab]}</p>`:`<p>${state==='away'?away:'Loading the scoreboard…'}</p>`}${tab==='week'?'<p class="scfine">A new week starts every Monday.</p>':''}</section>`:''}
 <section class="sccard"><h2>My record</h2>${g&&g.r.length+g.b[0]?`<div class="scbig"><p>Best<b>${B[cur].u(g.b[0])}</b>${g.b[1]?`<small>${when(g.b[1])}</small>`:''}</p><p>This week<b>${w?B[cur].u(w):'None yet'}</b></p><p>Level<b>${level(cur)}</b></p></div><h3>Last rounds</h3>${rounds(g,cur)}`:'<p>You haven’t finished a round of this game on this device yet.</p>'}<a class="scplay" href="${ROOT}${B[cur].go||cur}/">Play ${esc(B[cur].n.split(',')[0])}</a></section></div>
 ${mine.length>1?`<section class="sccard"><h2>My best in every game</h2><div class="scall">${mine.map(id=>`<button data-sc="game" data-v="${id}"><span>${B[id].n}</span><b>${B[id].u(D.g[id].b[0])}</b></button>`).join('')}</div></section>`:''}`;
 if(x&&$('#scnick'))$('#scnick').value=x}
async function choose(id){cur=B[id]?id:lately(load())[0]||'pick-a-beast';show();if(!API)return;let bad='';try{await send()}catch{}try{const c=cur;await top(c)}catch{bad='away'}show(bad)}
if(page){edit(()=>{});addEventListener('hashchange',()=>choose(location.hash.slice(1)));page.addEventListener('change',e=>{if(e.target.id==='scgame'){history.replaceState(null,'','#'+e.target.value);choose(e.target.value).then(()=>{});$('#scgame').focus()}});choose(location.hash.slice(1))}

// ---------- Settings, on the home page ----------
let box=null;
function settings(){const D=load(),mine=lately(D);box.innerHTML=`<div class="sctitle"><h2 id="scset-t">Settings</h2><button data-sc="close" aria-label="Close"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button></div>
 <h3>Nickname</h3>${API?player(D):'<p>You can choose a nickname when the scoreboard for all players opens. It is coming soon.</p>'}<h3>My best scores</h3>${mine.length?`<div class="scall">${mine.map(id=>`<a href="${ROOT}scores/#${id}"><span>${B[id].n}</span><b>${B[id].u(D.g[id].b[0])}</b></a>`).join('')}</div>`:'<p>Finish a round in any game, and your best score shows up here.</p>'}<a class="scplay" href="${ROOT}scores/">All my scores${API?' and scoreboards':''}</a>`}
const open=()=>{if(!box){box=document.createElement('dialog');box.id='scset';box.className='sccard';box.setAttribute('aria-labelledby','scset-t');document.body.append(box);box.addEventListener('click',e=>{if(e.target===box)box.close()});box.addEventListener('close',()=>{ask='';box.innerHTML=''})}ask='';settings();box.showModal()};
const view=()=>box?.open?settings():show();

// ---------- buttons ----------
const say=t=>{const e=$('#scmsg');if(e)e.textContent=t};
const again=()=>{if(box?.open){settings();send().catch(()=>{})}else if(page)choose(cur);else refresh(card)};
const DO={idea(b){$('#scnick').value=b.textContent;$('#scnick').focus({preventScroll:true});say('')},tab(b){tab=b.dataset.v;show();page.querySelector(`[data-sc=tab][data-v=${tab}]`).focus()},game(b){history.replaceState(null,'','#'+b.dataset.v);choose(b.dataset.v);$('#scgame').scrollIntoView({block:'center'});$('#scgame').focus({preventScroll:true})},
 settings:()=>open(),close(){box.close()},name(){ask='name';view();$('#scnick').focus()},askleave(){ask='leave';view();$('[data-sc=keep]').focus()},keep(){ask='';view();$('[data-sc=askleave]').focus()},
 leave:()=>queue(async()=>{try{await call('/leave',{key:load().me.key})}catch(e){if(e.why!=='key'){alertless('That did not work. Try again in a minute.');return}}edit(D=>{D.me=null;D.next=Math.max(D.next||0,Date.now()+WAIT);fresh(D)});ask='';for(const k in seen)delete seen[k];again()}),
 join:b=>queue(async()=>{const nick=$('#scnick').value.trim(),me=load().me;if(!nick)return say('Type a nickname first.');b.disabled=true;say('One moment…');
  try{const r=await call(me?'/name':'/join',me?{key:me.key,nick}:{nick});edit(D=>{D.n=D.n||1;D.me=me?{key:me.key,nick:r.nick}:{key:r.key,nick:r.nick};D.next=r.next||0});ask='';$('#scnick').value='';for(const k in seen)delete seen[k];again()}
  catch(e){if(e.why==='soon'){edit(D=>{D.next=e.next});ask='';$('#scnick').value='';again();return}if(e.why==='key'){edit(D=>{D.me=null;fresh(D)});say('Tap Join once more.')}else say(WHY[e.why]||'That did not work. Try again in a minute.')}b.disabled=false})};
const alertless=t=>{const p=$('.scbtns');if(p)p.insertAdjacentHTML('afterend',`<p role="status">${t}</p>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(b&&!b.disabled)DO[b.dataset.sc](b)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='scnick'){e.preventDefault();$('[data-sc=join]').click()}});
}
