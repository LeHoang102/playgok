// Levels, the same in every Games of Knowledge game. No storage and no page events in this file.
// Everyone starts at level 1. Passing a question, on the first or second try, counts as one pass.
// S.lv holds the passes, one number for each player group, such as {main:12}. The level is always worked out from it.
{
const NEED=l=>l+4; // passes needed to go from level l to level l+1: 5, 6, 7 ...
const at=p=>{let l=1;while(p>=NEED(l))p-=NEED(l++);return{l,have:p,need:NEED(l),left:NEED(l)-p}};
// Questions come in fives: four normal ones in random order, then a harder one.
// ROWS: difficulties of the four normal ones (1 easy, 2 medium, 3 hard) at each level. The last row stays for all later levels.
const ROWS=[[1,1,1,1],[1,1,1,1],[1,1,1,2],[1,1,2,2],[1,2,2,2],[2,2,2,2],[2,2,2,3],[2,2,3,3],[2,3,3,3],[3,3,3,3]],TOP=ROWS.length;
const SOLO=7; // from this level the fifth question is a hard one with one try and no hint
const TIER=['','Easy','Medium','Hard'];
// Difficulties to try, nearest first. up: prefer harder over easier.
const near=(t,up)=>[1,2,3].sort((a,b)=>Math.abs(a-t)-Math.abs(b-t)||(up?b-a:a-b));
const bar=i=>`<div class="lvbar" aria-hidden="true"><i style="width:${Math.round(i.have/i.need*100)}%"></i></div>`;
const more=i=>`${i.left} more to level ${i.l+1}`;
const ahead=l=>l<SOLO?`Challenge questions start at level ${SOLO}`:l<TOP?`Every level is harder, up to level ${TOP}`:'You are on the hardest questions';
globalThis.GokLevel={
 at,
 // Progress saved before levels existed: count the questions already right first time.
 from:stats=>({main:Object.values(stats||{}).reduce((s,x)=>s+(x[1]||0),0)}),
 // Count one pass. Returns what the result screen needs.
 win(lv,who='main'){const a=at(lv[who]||0).l;lv[who]=(lv[who]||0)+1;const i=at(lv[who]);return{...i,up:i.l>a}},
 // Rough stage for special rounds that have easier and harder versions: 1, 2 or 3.
 stage:p=>{const l=at(p).l;return l<3?1:l<5?2:3},
 // Difficulties for one run. t[0] to t[3] are the normal questions, t[4] is the harder one.
 // stock: how many questions of each difficulty there are, needed when a whole run uses one topic.
 mix(p,k,stock){const l=at(p).l,solo=l>=SOLO,row=k.mix(ROWS[Math.min(l,TOP)-1]);const top=l===1?2:3;if(!stock)return{t:[...row,top],solo};
  // The harder one is taken first. If the topic is so small that a normal question would be just as hard, the harder one moves up.
  const fill=top=>{const s=[0,...stock],take=(t,up)=>{const x=near(t,up).find(x=>s[x]>0)||t;s[x]--;return x},h=take(top,true);return{t:[...row.map(x=>take(x)),h],solo}};
  const r=fill(top);return !solo&&top<3&&r.t.slice(0,4).some(x=>x>=r.t[4])?fill(3):r},
 // Pick topic question number n of run C. make(tier) builds one, or returns null if there are none left.
 // tiers: only the difficulties to try, best first.
 tiers(C,n){const i=n%5;C.boss=i===4;C.solo=C.boss&&C.mix.solo;return near(C.mix.t[i],C.boss)},
 deal(C,n,make){for(const t of this.tiers(C,n)){const q=make(t);if(q!=null)return q}return null},
 tries:C=>C.solo?1:2,
 // Take points away for a wrong answer, never below 0. key: where run C keeps its points.
 lose(C,key,n){C.loss=Math.min(C[key],n);C[key]-=C.loss;C.lost=(C.lost||0)+C.loss;return C.loss},
 // Line above a question: topic, difficulty and what it is worth.
 tag:(C,topic,tier,worth)=>`<p class="tag"><span>${topic}</span><b class="${C.boss?'boss':'t'+tier}">${C.boss?C.solo?'Challenge':'Harder question':TIER[tier]}, ${worth}</b></p>${C.solo&&C.step==='ask'?'<p class="solo">One try, no hint.</p>':''}`,
 chip:p=>{const i=at(p);return`<span class="pill lvchip" role="img" aria-label="Level ${i.l}">Lv ${i.l}</span>`},
 // extra: a line from another file, such as the hearts left for this level.
 card:(p,extra='')=>{const i=at(p);return`<div class="lvcard"><b class="lvnum"><small>Level</small>${i.l}</b><div><b>${more(i)}</b>${bar(i)}<span>${ahead(i.l)}</span>${extra}</div></div>`},
 after:w=>!w?'':w.up?`<p class="lvup"><b>Level ${w.l}!</b> ${w.l<=TOP?'Your next game has harder questions.':'Keep going!'}</p>`:`<p class="lvline">Level ${w.l}. ${more(w)}.</p>`,
 how:`<p>You start at level 1. Every question you pass, on the first or second try, takes you closer to the next level.</p><p>Easy and hard questions come mixed, and every fifth one is harder than the rest. The mix gets harder with every level up to level ${TOP}. From level ${SOLO}, the fifth question is a challenge: a hard question with one try and no hint.</p>`};
}
