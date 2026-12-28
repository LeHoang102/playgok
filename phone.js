// Gok asks to come along to the phone's home screen, on every page of playgok.com. Phones and tablets only.
// Browsers do not let a page show its own message while it is being closed, so Gok asks at the nearest moments:
// on the way out of a game, after a finished round, and when the player comes back from another app or tab.
// Gok never asks during a question, before anything is played, or inside the installed app.
{
const ROOT=new URL('.',document.currentScript.src).href,ASK='gok-phone',DAY=864e5,WAIT=[3,14]; // days to wait after the first and second "Not now"; the third is the last
const ua=navigator.userAgent,ipad=/iPad/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),ios=ipad||/iPhone|iPod/.test(ua),android=/Android/.test(ua);
const inApp=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
// Browsers inside other apps, such as Facebook or Zalo, cannot add to the home screen.
const inside=/FBAN|FBAV|Instagram|Line\/|Zalo|MicroMessenger|TikTok|musical_ly|; wv\)/i.test(ua)||(ios&&!/Safari\//.test(ua));
const thing=ipad?'iPad':android&&!/Mobile/.test(ua)?'tablet':'phone';
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const saves=()=>{const o={};try{for(const k of Object.keys(localStorage))if(/^gok.*-v1$/.test(k)){const S=read(k);if(S&&S.v===1&&S.n)o[k]=S}}catch{}return o};

// ---------- taking the levels along on iPhone and iPad ----------
// Apple gives the installed app its own empty storage, and copies only cookies when it is added (iOS 17.2 and later).
// So the levels wait in cookies that only the app's start page, /app/, can see. That page puts them back.
// Questions already seen go along too, so that they do not come back in the app. If everything is too big, the history gets shorter first,
// then the scoreboard stays behind. The levels always go first.
const DROP=['cur','end','miss','back','daily'],SCORES='gok-scores-v1',SIZE=3500,MOST=2; // two cookies: a bigger request could be refused by the server
const cookie=(i,v,age)=>{document.cookie=`gok${i}=${v};path=/app/;max-age=${age};samesite=lax${location.protocol==='https:'?';secure':''}`};
const press=async o=>{const buf=await new Response(new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer();
 return btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,'')};
const seen=f=>o=>{for(const S of Object.values(o))if(Array.isArray(S.seen))S.seen=f(S.seen)};
const LESS=[()=>{},seen(l=>l.filter(x=>!String(x).includes('~'))),seen(l=>l.slice(-80)),seen(l=>l.slice(-30)),seen(()=>[]),o=>{delete o[SCORES]}];
async function pack(){try{const o=saves();if(!Object.keys(o).length||!window.CompressionStream)return;for(const S of Object.values(o))for(const k of DROP)delete S[k];
 let s='';for(const cut of LESS){cut(o);s=await press(o);if(s.length<=SIZE*MOST)break}if(s.length>SIZE*MOST)return;
 for(let i=0;i<MOST;i++){const v=s.slice(i*SIZE,(i+1)*SIZE);cookie(i,v,v?604800:0)}}catch{}}
globalThis.GokPhone={inApp,
 // Used by /app/. A game is only replaced by a copy with more answered questions.
 async unpack(){try{const c=Object.fromEntries(document.cookie.split('; ').map(x=>x.split('=')));let s='';for(let i=0;i<MOST;i++)s+=c['gok'+i]||'';if(!s)return;
  const raw=Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0));
  const o=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).json();
  for(const[k,S]of Object.entries(o))if(/^gok.*-v1$/.test(k)&&S.v===1&&S.n>(read(k)?.n||0))localStorage.setItem(k,JSON.stringify(S));
  for(let i=0;i<MOST;i++)cookie(i,'',0)}catch{}}};

// ---------- when to ask ----------
let offer=null,box=null,asked=false;
addEventListener('beforeinstallprompt',e=>{if(!android)return;e.preventDefault();offer=e});
addEventListener('appinstalled',()=>{put(ASK,{done:true});navigator.storage?.persist?.().catch(()=>{});box?.close()});
const can=()=>{if(asked||box||inApp||inside||!(ios||offer||(android&&/Firefox/.test(ua))))return false;
 const a=read(ASK)||{};if(a.done||(a.no||0)>WAIT.length||Date.now()<(a.next||0))return false;
 return!document.querySelector('#app.ask')&&Object.keys(saves()).length>0};
const later=()=>{const n=((read(ASK)||{}).no||0)+1;put(ASK,{no:n,next:Date.now()+(WAIT[n-1]||0)*DAY})};
if(!inApp&&!inside&&(ios||android)){
 if(ios)pack();
 let away=0;
 document.addEventListener('visibilitychange',()=>{if(document.hidden)away=Date.now();else if(away&&Date.now()-away>3000&&can())setTimeout(()=>{if(can())ask('back')},400)});
 // Capture, so that this runs before the game or the browser acts on the tap.
 document.addEventListener('click',e=>{const a=e.target.closest('#hud a.all');
  if(a){if(can()){e.preventDefault();ask('leave',a.href)}return}
  if(e.target.closest('[data-a=home]')&&document.querySelector('#panel [data-a=again]'))setTimeout(()=>{if(can())ask('round')},700)},true)}

// ---------- what Gok says ----------
const level=()=>{let top=1;for(const S of Object.values(saves())){let p=Math.max(0,...Object.values(S.lv||{})),l=1;while(p>=l+4)p-=l+++4;top=Math.max(top,l)}return top};
const SAY={leave:'Wait for me!',round:'Good game!',back:'You came back!'};
const shareIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.500M8 7l4-3.500L16 7M8.500 10H6v10.500h12V10h-2.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const plusIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8.500v7M8.500 12h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function ask(why,go){asked=true;const l=level(),d=box=document.createElement('dialog');d.id='gokphone';d.setAttribute('aria-labelledby','gokphone-t');
 d.innerHTML=`<img class="gok" src="${ROOT}img/gok-happy.webp" width="504" height="300" alt=""><div class="in"><h2 id="gokphone-t">${SAY[why]}</h2>
 <p>${l>1?`You reached <b>level ${l}</b>! `:''}Put me on your ${thing}, and your ${ios?'games are':'levels will be waiting,'} one tap away${ios?' next time':''}.</p>
 <button class="yes">${offer?`Add Gok to my ${thing}`:'Show me how'}</button><button class="no">Not now</button></div>`;
 document.body.append(d);let going=false,shown=false;
 const leave=()=>{if(go&&!going){going=true;location.href=go}};
 d.addEventListener('close',()=>{const a=read(ASK)||{};if(shown)put(ASK,{no:WAIT.length,next:Date.now()+14*DAY});else if(!a.done)later();d.remove();box=null;leave()});
 d.addEventListener('click',e=>{if(e.target===d)d.close()});
 d.querySelector('.no').onclick=()=>d.close();
 d.querySelector('.yes').onclick=async()=>{
  if(offer){const o=offer;offer=null;try{o.prompt();const c=await o.userChoice;if(c.outcome==='accepted')put(ASK,{done:true})}catch{}return d.close()}
  shown=true;if(ios)pack();
  d.querySelector('.in').innerHTML=`<h2 id="gokphone-t" tabindex="-1">Three little taps</h2><ol>${ios
   ?`<li><span>Tap <b>Share</b> ${shareIcon} in your browser. If you can’t see it, tap <b>•••</b> first.</span></li><li><span>Scroll down and tap <b>Add to Home Screen</b> ${plusIcon}</span></li><li><span>Tap <b>Add</b>. Hello, Gok!</span></li>`
   :`<li><span>Tap the <b>menu</b> button in your browser.</span></li><li><span>Tap <b>Add to Home screen</b> ${plusIcon}</span></li><li><span>Tap <b>Add</b>. Hello, Gok!</span></li>`}</ol>
  ${ios?'<p class="fine">Your levels should come along. If one is missing in the app, it is still safe here in your browser.</p>':''}<button class="yes">OK, got it</button>`;
  d.querySelector('h2').focus();
  // Stay on this page after the steps: the player still needs the browser's own menu.
  d.querySelector('.yes').onclick=()=>{going=true;d.close()}};
 d.showModal()}
}
