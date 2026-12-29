// Score records and the scoreboard for all players, in every game, on the Scores page (/scores/) and in Settings on the home page.
// This file loads before game.js and adds to GokHabit, so the games themselves do not change.
// The player's own record stays in this browser. A score is only sent once the player has chosen a nickname.
// gok-scores-v1: {v:1, n: rounds counted, me: {key, nick, pw: true with a password}, rev, sh: version and mark of the games saved in the account, next: when the nickname can change again, g: {board: {r: last 10 rounds [score, day, part], b: [best, day], w: [week, best], sa, sw: best scores already sent}}}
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
const call=async(path,body)=>{const r=await fetch(API+path,{signal:AbortSignal.timeout(8000),...(body&&{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})}),o=await r.json();if(!r.ok)throw Object.assign(Error(o.why),{why:o.why,next:o.next,save:o.save,rev:o.rev});return o};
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

// ---------- password, and the saved games in the account ----------
// The password itself never leaves the browser: it is turned into a long key first, slowly, so that guessing it is slow too.
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''),salty=()=>hex(crypto.getRandomValues(new Uint8Array(16)));
const lock=async(pass,salt)=>{const e=new TextEncoder();return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:e.encode('playgok:'+salt)},await crypto.subtle.importKey('raw',e.encode(pass.normalize('NFKC')),'PBKDF2',false,['deriveBits']),256))};
const GAME=/^gok.*-v1$/,here=()=>{const o={};try{for(const k of Object.keys(localStorage).sort())if(GAME.test(k)){const S=get(k);if(S&&S.v===1&&S.n)o[k]=S}}catch{}return o};
const zip=async(t,C,w)=>new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new w(C))).arrayBuffer());
const pack=async o=>{const c={};for(const[k,S]of Object.entries(o)){const x={...S};for(const f of k===KEY?['me','rev','sh','next']:['cur','end'])delete x[f];if(k===KEY){x.g={};for(const[b,{sa,sw,...g}]of Object.entries(S.g))x.g[b]=g}c[k]=x}const t=JSON.stringify(c);if(!window.CompressionStream)return'j'+t;let b='';for(const x of await zip(t,'deflate-raw',CompressionStream))b+=String.fromCharCode(x);return'z'+btoa(b)};
const unpack=async d=>{if(!d)return{};if(d[0]==='j')return JSON.parse(d.slice(1));return JSON.parse(new TextDecoder().decode(await zip(Uint8Array.from(atob(d.slice(1)),x=>x.charCodeAt(0)),'deflate-raw',DecompressionStream)))};
const mark=async d=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(d))).slice(0,12);
// Two copies of the score record become one: the best scores and the latest ten rounds of both.
const both=(a,b)=>{const g={...a.g};for(const[id,y]of Object.entries(b.g||{})){const x=g[id];if(!x){g[id]=y;continue}const w=[x.w,y.w].filter(Boolean).sort((p,q)=>p[0]<q[0]?1:p[0]>q[0]?-1:q[1]-p[1])[0];
 g[id]={...x,r:[...new Map([...x.r,...y.r].map(v=>[JSON.stringify(v),v])).values()].sort((p,q)=>p[1]-q[1]).slice(-10),b:y.b[0]>x.b[0]?y.b:x.b,...(w&&{w})};if(w!==x.w)delete g[id].sw}return{...a,n:Math.max(a.n,b.n||0),g}};
// Of two copies of a game, the one with more answered questions stays. now: the game that is open, which keeps its own copy in memory.
const merge=(mine,theirs,now)=>{const o={...mine};for(const[k,S]of Object.entries(theirs))if(GAME.test(k)&&S?.v===1&&k!==KEY&&S.n>(o[k]?.n||0)){o[k]={...S,cur:null};if(k!==now)put(k,o[k])}if(theirs[KEY]){const D=both(load(),theirs[KEY]);put(KEY,D);o[KEY]=D}return o};
// Brings the account and this browser to the same state. Returns true if something new came in.
const sync=now=>queue(async()=>{const D=load();if(!API||!D.me?.pw)return false;let o=here(),data=await pack(o),sh=await mark(data),rev=D.rev||0,news=false;
 try{const take=async d=>{o=merge(o,await unpack(d),now);data=await pack(o);sh=await mark(data);news=true};
  if(sh===D.sh){const x=await call('/load',{key:D.me.key,rev});if(!x.save)return false;rev=x.rev;const was=sh;await take(x.save);if(was===sh){edit(N=>{N.rev=rev});return false}if(await mark(x.save)===sh){edit(N=>{N.rev=rev;N.sh=sh});return true}}
  for(let i=0;i<3;i++)try{rev=(await call('/save',{key:D.me.key,rev,data})).rev;edit(N=>{N.rev=rev;N.sh=sh});return news}catch(e){if(e.why!=='newer')throw e;rev=e.rev;await take(e.save)}
 }catch(e){if(e.why==='key')edit(N=>{N.me=null;fresh(N)});throw e}return news});

// ---------- pieces of screens ----------
// A nickname can change once every 7 days. The service checks it. Leaving starts the 7 days too, so that leaving and joining again is no way around it.
const WAIT=7*864e5,wait=D=>!D.me?.hid&&D.next>Date.now()?D.next:0,day=t=>new Date(t).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
const form=(why='',go='Join')=>`<div class="scjoin"><label for="scnick"><b>${why||'Join the scoreboard'}</b></label><p>Make up a nickname. <b>Don’t use your real name</b>, because everyone can see it. We keep only your nickname and best scores.${why?'':' After you join, you can set a password to play on other devices.'} <a href="${ROOT}privacy/#scoreboard">Privacy</a></p><div class="scin"><input id="scnick" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go" placeholder="Nickname"><button data-sc="join">${go}</button></div><div class="scideas"><span>Ideas:</span>${[idea(),idea(),idea()].map(x=>`<button data-sc="idea">${x}</button>`).join('')}</div><p id="scmsg" role="status"></p></div>`;
const table=(rows,id,me,n)=>{const nick=me&&!me.hid&&me.nick;let last=null,pos=0;const at=rows.findIndex(r=>r.nick===nick);return rows.length?`<ol class="sctop">${rows.map((r,i)=>{if(r.score!==last){pos=i+1;last=r.score}return i<n||i===at?`<li class="${i===at?'me':''}${pos<4?' p'+pos:''}"><i>${pos}</i><b>${esc(r.nick)}${i===at?' <small>(you)</small>':''}</b><span>${B[id].u(r.score)}</span></li>`:''}).join('')}</ol>`:''};
const page=$('#scores');
// Forms for the password and the recovery email, in Settings and on the Scores page. f: [name, label, type, autocomplete, more attributes]
let box=null,ask='',mail=false,hasMail=false,got=null,who='',note='';
const field=([n,l,t,a,x=''])=>`<label><span>${l}</span><input name="${n}" type="${t}" autocomplete="${a}" ${x} required></label>`;
const PASS=['pass','Password','password','current-password'],NEW=['fresh','New password, at least 8 characters','password','new-password','minlength="8" maxlength="80"'],CODE=['code','Code from the email','text','one-time-code','inputmode="numeric" maxlength="12"'],MAIL=['email','Email','email','email','maxlength="120"'];
const NICK=()=>['nick','Nickname','text','username',`maxlength="14" autocapitalize="off" spellcheck="false" value="${esc(who)}"`];
const sheet=(id,title,text,fields,go,back='Cancel')=>`<form class="scjoin scform" data-form="${id}" novalidate><b class="sclead">${title}</b>${text?`<p>${text}</p>`:''}${fields.map(field).join('')}${fields.some(f=>f[2]==='password')?'<label class="scshow"><input type="checkbox" data-show> Show password</label>':''}<p id="scmsg" role="status">${note}</p><div class="scbtns"><button class="go">${go}</button><button type="button" data-sc="keep">${back}</button></div></form>`;
const forgot=()=>mail?'<div class="scbtns"><button data-sc="ask" data-v="forgot">Forgot your password?</button></div>':'<p class="scfine">Forgot your password? It can’t be reset yet. You can still join with a new nickname.</p>';
const FORMS={
 login:()=>sheet('login','Log in','Your nickname, best scores and levels come to this browser.',[NICK(),PASS],'Log in')+`<div id="scforgot">${forgot()}</div>`,
 setpass:()=>sheet('setpass','Set a password',`Then you can log in as <b>${esc(who)}</b> on any phone or computer. We then also save your levels and scores for you. Don’t use a password from another site, and write it down somewhere safe. <a href="${ROOT}privacy/#password">Privacy</a>${mail?'':' <b>A forgotten password can’t be reset yet.</b>'}`,[NEW],'Save'),
 newpass:()=>sheet('newpass','Change your password','Other browsers will be logged out.',[['pass','Current password','password','current-password'],NEW],'Save'),
 email:()=>sheet('email',hasMail?'Change the recovery email':'Add a recovery email','This is optional, and only used to reset a forgotten password. <b>Under 13? Ask a parent to use theirs.</b> We keep a scrambled copy that we can’t read, so remember which address you used. <a href="'+ROOT+'privacy/#password">Privacy</a>',[MAIL,PASS],'Send a code')+(hasMail?'<div class="scbtns"><button data-sc="ask" data-v="noemail">Remove the recovery email</button></div>':''),
 noemail:()=>sheet('noemail','Remove the recovery email','Then a forgotten password can’t be reset.',[PASS],'Remove'),
 confirm:()=>sheet('confirm','Check your email','We sent a code with 8 numbers. It works for 15 minutes. If you can’t find it, look in the spam folder.',[CODE],'Confirm'),
 forgot:()=>sheet('forgot','Forgot your password?','Type your nickname and its recovery email. If they belong together, we send a code there.',[NICK(),MAIL],'Send a code'),
 reset:()=>sheet('reset','Choose a new password','If the nickname and email belong together, a code with 8 numbers is on its way. It works for 15 minutes.',[NICK(),CODE,NEW],'Save and log in'),
 merge:()=>`<p><b>Welcome back, ${esc(got.nick)}!</b></p><p>This browser already has progress in some games. What should happen to it?</p><div class="scbtns"><button class="go" data-sc="bring" data-v="add">It’s mine, add it to my account</button><button data-sc="bring" data-v="only">It’s not mine, use only my account</button></div><p class="scfine">With the second choice, the progress that is in this browser now is deleted.</p>`,
 logout:()=>`<p><b>Log out of this browser?</b></p><p>Your progress is kept in your account and removed from this browser. Log in again to get it back.</p><p id="scmsg" role="status">${note}</p><div class="scbtns"><button data-sc="logout">Log out</button><button data-sc="keep">Stay</button></div>`,
 leave:()=>`<p>Take <b>${esc(who)}</b> and all your scores off the scoreboard? ${load().me?.pw?'Your password and the games saved in your account are deleted too. ':''}Your own record on this device stays. You can join again after 7 days.</p><div class="scbtns"><button data-sc="leave">Yes, take me off</button><button data-sc="keep">No, stay</button></div>`};
const login=()=>`<p class="scor">Already have a nickname with a password? ${page||box?'<button data-sc="ask" data-v="login">Log in</button>':`<a href="${ROOT}#login">Log in</a>`}</p>`;
const ask2=(v,t)=>`<button data-sc="ask" data-v="${v}">${t}</button>`;
const player=D=>{const me=D.me,w=wait(D);if(me)who=me.nick;if(FORMS[ask]&&(ask!=='merge'||got))return FORMS[ask]();
 return!me?(w?`<p>You left the scoreboard. You can join again on ${day(w)}.</p>`:form())+login():me.hid?form('Please choose another nickname','Save'):ask==='name'?form('Change your nickname','Save')+`<p class="scfine">You can change it once every 7 days.${me.pw?' You log in with the new one from then on.':''}</p><div class="scbtns"><button data-sc="keep">Keep my nickname</button></div>`
 :`<p>You play as <b class="scme">${esc(me.nick)}</b></p>${note?`<p class="scgood" role="status">${note}</p>`:''}${me.pw?`<p class="scfine">Your progress is saved in your account.${mail?hasMail?' A recovery email is set.':' There is no recovery email yet.':''}</p>`:`<div class="scjoin"><b class="sclead">Play on another device?</b><p>Set a password. Then you can log in there and carry on with your levels and scores.</p><div class="scbtns"><button class="go" data-sc="ask" data-v="setpass">Set a password</button></div></div>`}
 ${w?`<p class="scfine">You can change your nickname again on ${day(w)}.</p>`:''}<div class="scbtns">${me.pw?(mail?ask2('email',hasMail?'Recovery email':'Add recovery email'):'')+ask2('newpass','Change password')+ask2('logout','Log out'):''}${w?'':'<button data-sc="name">Change nickname</button>'}${ask2('leave','Leave the scoreboard')}</div>`};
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
const done=new WeakSet,saved=new WeakSet;
const make=globalThis.GokHabit;
if(make)globalThis.GokHabit=o=>{const H=make(o),slug=$('#app').dataset.game,{end,today}=H,id=w=>w==='p4'?slug+'-p4':slug;
 // What the game saved before this file existed is copied now, before a round ends, so that no round counts twice.
 edit(D=>{for(const x in B)if((B[x].go||x)===slug)D.g[x]=D.g[x]||old(x)});
 H.today=(w='main',lead='')=>{if(lead)board=id(w);return today.call(H,w,lead)};
 // Only the daily round and the free round count, as for the best score in each game. A second player on this device does not count.
 H.end=(e,n,best,w='main')=>{const h=end.call(H,e,n,best,w);if(!e.guest&&!saved.has(e)){saved.add(e);setTimeout(()=>sync(B[slug].k).catch(()=>{}),2500)}if(e.guest||!['daily','free'].includes(e.kind))return h;const b=id(w);
  if(!done.has(e)){done.add(e);add(b,n,e.sub);delete seen[b];card=b;setTimeout(()=>refresh(b))}return`${h}<div class="card sccard" id="sccard" data-id="${b}">${inner(b)}</div>`};
 return H};
globalThis.GokScores={link:()=>`<a class="flat wide sclink" href="${ROOT}scores/#${board}">My scores${API?' and scoreboard':''}</a>`};

// ---------- the player's last rounds ----------
const rounds=(g,id,n=10)=>g&&g.r.length?`<ol class="scrow">${g.r.slice(-n).reverse().map(([s,d,p])=>`<li><span>${when(d)}${p&&PART[p]?`, ${PART[p]}`:''}</span><i aria-hidden="true"><u style="width:${s/(g.b[0]||1)*100}%"></u></i><b>${B[id].u(s)}</b></li>`).join('')}</ol>`:'<p>Finish a daily or a new round, and it shows up here.</p>';

// ---------- the Scores page ----------
let tab='week',cur='';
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
function settings(){const D=load(),mine=lately(D);box.innerHTML=`<div class="sctitle"><h2 id="scset-t">Settings</h2><button data-sc="close" aria-label="Close"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button></div>
 <h3>Nickname</h3>${API?player(D):'<p>You can choose a nickname when the scoreboard for all players opens. It is coming soon.</p>'}<h3>My best scores</h3>${mine.length?`<div class="scall">${mine.map(id=>`<a href="${ROOT}scores/#${id}"><span>${B[id].n}</span><b>${B[id].u(D.g[id].b[0])}</b></a>`).join('')}</div>`:'<p>Finish a round in any game, and your best score shows up here.</p>'}<a class="scplay" href="${ROOT}scores/">All my scores${API?' and scoreboards':''}</a>`}
const open=()=>{if(!box){box=document.createElement('dialog');box.id='scset';box.className='sccard';box.setAttribute('aria-labelledby','scset-t');document.body.append(box);box.addEventListener('click',e=>{if(e.target===box)box.close()});box.addEventListener('close',()=>{ask='';note='';got=null;box.innerHTML=''})}ask='';note='';settings();box.showModal();info()};
const view=()=>box?.open?settings():show();
// Whether emails can be sent, and whether this player has a recovery email.
const info=async()=>{if(!API)return;try{mail=(await call('/info')).mail;if($('#scforgot'))$('#scforgot').innerHTML=forgot();const D=load();if(mail&&D.me?.pw)hasMail=(await call('/load',{key:D.me.key,rev:D.rev||0})).mail;if(!ask&&(box?.open||page)&&!typing())view()}catch{}};
const typing=()=>[...document.querySelectorAll('#scset input,#scores input')].some(x=>x.value||x===document.activeElement);
// The home page and the Scores page get the newest progress from the account when they open.
const home=()=>$('#setbtn')||page;if(home()){if(load().me?.pw)sync().then(x=>{if(x&&!ask&&!typing())page?show():box?.open||location.reload()},e=>{console.debug(e)});if(page)info();if(!page&&['#login','#settings'].includes(location.hash)){const l=location.hash==='#login'&&!load().me;history.replaceState(null,'',location.pathname);open();if(l){ask='login';view()}else{note=sessionStorage.getItem('gok-note')||'';sessionStorage.removeItem('gok-note');view()}}}

// ---------- buttons ----------
// Removes the games of one player from this browser. The sound setting and the save-to-phone message are not touched.
const clear=()=>{try{for(const k of Object.keys(localStorage))if(GAME.test(k))localStorage.removeItem(k); // and the copy that phone.js keeps for the iPhone app
 for(const i of[0,1])document.cookie=`gok${i}=;path=/app/;max-age=0;samesite=lax${location.protocol==='https:'?';secure':''}`}catch{}};
const bring=async(x,add)=>{const o=await unpack(x.save);let D=load();if(!add){clear();D={v:1,n:0,g:{}}}D={...D,n:D.n||1,me:{key:x.key,nick:x.nick,pw:true},next:x.next||0,rev:x.rev};delete D.sh;fresh(D);put(KEY,D);merge(here(),o);got=null;try{await sync();await send()}catch{}
 sessionStorage.setItem('gok-note','Welcome back! Your progress is here.');if(page)location.reload();else{location.hash='settings';location.reload()}};
// After logging in: if this browser has progress of its own, the player says whose it is.
const enter=x=>{const D=load();if(Object.keys(here()).some(k=>k!==KEY)||Object.values(D.g).some(g=>g.b[0])){got=x;ask='merge';note='';view()}else return bring(x,true)};
const SEND={
 async login(f){const{salt}=await call('/salt',{nick:f.nick});await enter(await call('/login',{nick:f.nick,pass:await lock(f.pass,salt)}))},
 async setpass(f){const salt=salty(),me=load().me;await call('/password',{key:me.key,salt,pass:await lock(f.fresh,salt)});edit(D=>{D.me.pw=true;delete D.sh});await sync().catch(()=>{});ask=mail?'email':'';note=mail?'Your password is saved. You can also add a recovery email now.':'Your password is saved. You can log in with it on another device.';view()},
 async newpass(f){const salt=salty(),me=load().me,old=(await call('/salt',{nick:me.nick})).salt;await call('/password',{key:me.key,salt,pass:await lock(f.fresh,salt),old:await lock(f.pass,old)});ask='';note='Your new password is saved.';view()},
 async email(f){const me=load().me,{salt}=await call('/salt',{nick:me.nick});await call('/email',{key:me.key,email:f.email,pass:await lock(f.pass,salt)});ask='confirm';note='';view()},
 async noemail(f){const me=load().me,{salt}=await call('/salt',{nick:me.nick});await call('/email',{key:me.key,email:'',pass:await lock(f.pass,salt)});hasMail=false;ask='';note='The recovery email is removed.';view()},
 async confirm(f){await call('/confirm',{key:load().me.key,code:f.code});hasMail=true;ask='';note='Your recovery email is set.';view()},
 async forgot(f){await call('/forgot',{nick:f.nick,email:f.email});who=f.nick;ask='reset';note='';view()},
 async reset(f){const salt=salty();await enter(await call('/reset',{nick:f.nick,code:f.code,salt,pass:await lock(f.fresh,salt)}))}};
const NO={wrong:'The nickname or password is not right.',blocked:'Too many wrong passwords. Wait 15 minutes, then try again.',code:'That code is not right, or it is too old.',email:'Check the email address.',mails:'Too many emails today. Try again later.',mail:'The email could not be sent. Try again later.',nomail:'Emails are not switched on yet.',busy:'Too many people are playing from here right now. Wait a minute.',key:'You were logged out here. Log in again.'};
document.addEventListener('submit',async e=>{const f=e.target.closest('[data-form]');if(!f)return;e.preventDefault();e.stopImmediatePropagation();const v=Object.fromEntries([...f.querySelectorAll('input[name]')].map(x=>[x.name,x.type==='password'||x.name==='pass'||x.name==='fresh'?x.value:x.value.trim()]));
 if(Object.values(v).some(x=>!x))return say('Fill in every box first.');if(v.fresh!=null){if([...v.fresh].length<8)return say('Use at least 8 characters.');if(v.fresh.toLowerCase().includes((v.nick||who||'\n').toLowerCase())||/^(.)\1+$|^(password|12345678|qwerty)/i.test(v.fresh))return say('That password is too easy to guess. Try another one.')}
 const b=f.querySelector('.go');b.disabled=true;say('One moment…');try{await SEND[f.dataset.form](v)}catch(x){if(x.why==='key'){edit(D=>{D.me=null;fresh(D)});ask='login';note=NO.key;view()}else say(NO[x.why]||'That did not work. Try again in a minute.')}b.disabled=false},true);
document.addEventListener('change',e=>{if(e.target.matches('[data-show]'))for(const x of e.target.closest('form').querySelectorAll('[name=pass],[name=fresh]'))x.type=e.target.checked?'text':'password'});
const say=t=>{const e=$('#scmsg');if(e)e.textContent=t};
const again=()=>{if(box?.open){settings();send().catch(()=>{})}else if(page)choose(cur);else refresh(card)};
const DO={idea(b){$('#scnick').value=b.textContent;$('#scnick').focus({preventScroll:true});say('')},tab(b){tab=b.dataset.v;show();page.querySelector(`[data-sc=tab][data-v=${tab}]`).focus()},game(b){history.replaceState(null,'','#'+b.dataset.v);choose(b.dataset.v);$('#scgame').scrollIntoView({block:'center'});$('#scgame').focus({preventScroll:true})},
 settings:()=>open(),close(){box.close()},name(){note='';ask='name';view();$('#scnick').focus()},ask(b){note='';ask=b.dataset.v;view();$('.scform input:not([value]),.scform input[value=""],.scform input,[data-sc=keep]')?.focus()},keep(){ask='';note='';view();$('.scbtns button,#scnick')?.focus()},
 bring:b=>bring(got,b.dataset.v==='add'),
 async logout(){say('Saving your progress…');try{await sync()}catch{return say('Your progress could not be saved, so you are still logged in. Try again in a minute.')}try{await call('/logout',{key:load().me?.key})}catch(e){if(e.why!=='key')return say('That did not work. Try again in a minute.')}clear();location.reload()},
 leave:()=>queue(async()=>{try{await call('/leave',{key:load().me.key})}catch(e){if(e.why!=='key'){alertless('That did not work. Try again in a minute.');return}}edit(D=>{D.me=null;delete D.rev;delete D.sh;D.next=Math.max(D.next||0,Date.now()+WAIT);fresh(D)});ask='';for(const k in seen)delete seen[k];again()}),
 join:b=>queue(async()=>{const nick=$('#scnick').value.trim(),me=load().me;if(!nick)return say('Type a nickname first.');b.disabled=true;say('One moment…');
  try{const r=await call(me?'/name':'/join',me?{key:me.key,nick}:{nick});edit(D=>{D.n=D.n||1;D.me=me?{key:me.key,nick:r.nick,...(me.pw&&{pw:true})}:{key:r.key,nick:r.nick};D.next=r.next||0});ask='';$('#scnick').value='';for(const k in seen)delete seen[k];again()}
  catch(e){if(e.why==='soon'){edit(D=>{D.next=e.next});ask='';$('#scnick').value='';again();return}if(e.why==='key'){edit(D=>{D.me=null;fresh(D)});say('Tap Join once more.')}else say(WHY[e.why]||'That did not work. Try again in a minute.')}b.disabled=false})};
const alertless=t=>{const p=$('.scbtns');if(p)p.insertAdjacentHTML('afterend',`<p role="status">${t}</p>`)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(b&&!b.disabled)DO[b.dataset.sc](b)});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='scnick'){e.preventDefault();$('[data-sc=join]').click()}});
}
