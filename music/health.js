// The 20-second clock and the three hearts, the same in every Games of Knowledge game. No storage in this file.
// Hearts belong to a level, not to one run. Every wrong answer costs one, and so does running out of time.
// At zero the run ends and the level starts again with full hearts. Reaching a new level fills them too.
// timed:false leaves the clock out, for a game whose questions need longer. The hearts work the same.
// S.hp    hearts left for each player group, such as {main:2}. Missing means full.
// C.left  milliseconds left for the question on screen. It only runs while that question can be seen.
// C.hp    hearts of a shared question set. Both players start it with three, and it never sends anyone back.
// C.dead  set when the hearts run out: {l: level that starts again, set: true for a shared question set}
globalThis.GokHealth=({get,who=()=>'main',asking,late,save,words={},timed=true})=>{
 const MAX=3,TIME=20000,LV=GokLevel;
 const W={one:'heart',many:'hearts',lost:'You lost a heart.',gone:'Out of hearts!',again:'You have 3 hearts again.',full:'Your hearts are full again.',
  icon:'<path d="M12 20.500C3 14 2 9.500 3.500 6.500 5.500 3 10 3.500 12 7c2-3.500 6.500-4 8.500-.5C22 9.500 21 14 12 20.500z"/>',...words};
 const own=w=>get().hp?.[w]??MAX,set=(w,n)=>{const S=get();S.hp={...S.hp,[w]:n}};
 const left=C=>C.dead?0:C.hp??own(who(C)),secs=C=>Math.ceil((C.left??TIME)/1000);
 const row=n=>`<span class="hprow" role="img" aria-label="${n} of ${MAX} ${W.many}">${Array.from({length:MAX},(_,i)=>`<svg viewBox="0 0 24 24" class="${i<n?'':'off'}" aria-hidden="true">${W.icon}</svg>`).join('')}</span>`;
 let last=performance.now();
 setInterval(()=>{const now=performance.now(),d=Math.min(now-last,1000);last=now;const C=get().cur;if(!C||C.step!=='ask'||!timed||document.hidden||!asking())return;
  const was=secs(C);C.left=Math.max(0,(C.left??TIME)-d);const s=secs(C),el=document.querySelector('.hpclock');
  if(el){el.querySelector('i').style.width=C.left/TIME*100+'%';if(s!==was){el.querySelector('b').textContent=s;el.classList.toggle('low',s<=5);if(s===10||s===5)document.querySelector('#live').textContent=`${s} seconds left`}}
  if(!C.left){C.late=true;late(C)}},100);
 // Leaving the page keeps the time that was left, so coming back does not give a fresh clock.
 const keep=()=>{if(get().cur?.step==='ask')save()};addEventListener('pagehide',keep);document.addEventListener('visibilitychange',()=>{if(document.hidden)keep()});
 return{
  // Call when a new question is set up.
  ask(C){C.left=TIME;C.late=false;if(C.kind==='duel')C.hp=C.hp??MAX},
  // Call once for every wrong answer, before anything else happens. Returns true when the hearts are gone.
  hurt(C){const w=who(C),n=left(C)-1;if(C.hp!=null)C.hp=n;else set(w,n);
   if(n<1){const S=get(),i=LV.at(S.lv[w]||0);C.dead={l:i.l,set:C.hp!=null};if(C.hp==null){S.lv[w]=(S.lv[w]||0)-i.have;set(w,MAX)}}return!!C.dead},
  // Call with the result of a passed question.
  win(C,w){if(w?.up)set(who(C),MAX);return w},
  strip:C=>`<div class="hpbar">${row(left(C))}${timed&&C.step==='ask'?`<span class="hpclock${secs(C)<=5?' low':''}" role="timer" aria-label="Time left"><span><i style="width:${(C.left??TIME)/TIME*100}%"></i></span><b>${secs(C)}</b></span>`:''}</div>`,
  after:C=>C.dead?`<p class="hpgone"><b>${W.gone}</b> ${C.dead.set?'This question set ends here.':`Level ${C.dead.l} starts again.`}</p>`
   :C.res?.mark==='b'?`<p class="hpline">${W.lost} ${left(C)} left${C.hp==null?' for this level':''}.</p>`:C.res?.lv?.up?`<p class="hpline">${W.full}</p>`:'',
  over:e=>e.dead?`<div class="hpgone"><b>${W.gone}</b> ${e.dead.set?'The question set ended early.':`You are back at the start of level ${e.dead.l}. ${W.again}`}</div>`:'',
  line:(w='main')=>`<div class="hpown">${row(own(w))}<span>for this level</span></div>`,
  how:`${timed?'<p>You have 20 seconds for each question, including the second try. If time runs out, it counts as a wrong answer.</p>':''}<p>You have ${MAX} ${W.many} for each level. Every wrong answer costs one ${W.one}. When they are gone, you go back to the start of the level. A new level fills them up again. A “Name” round costs one only if you do not find an answer.</p>`};
};
