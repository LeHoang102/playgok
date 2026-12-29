// In the main folder run "npx wrangler dev --port 8788 --var ADMIN_KEY:test-password-1", then: node scoreboard-service/test.mjs
import{check}from'./src/names.js';import assert from'node:assert/strict';
const U=process.env.URL||'http://localhost:8788',O={Origin:'https://playgok.com','Content-Type':'application/json'};
const post=async(p,b,h=O)=>{const r=await fetch(U+'/'+p,{method:'POST',headers:h,body:JSON.stringify(b)});return{s:r.status,...await r.json()}},get=async b=>(await fetch(U+'/top?board='+b,{headers:O})).json(),rest=()=>new Promise(r=>setTimeout(r,4100));
for(const n of['BraveOtter42','Grass','Peacock','HàNội','Cocoa','Class5A','Torpedo','Fukuoka','Saltwater','Babirusa','Mèo','Babiloo'.slice(0,3)+'yPanda','Dickens','Assassin7','Scunner'])assert.ok(check(n).nick,n);
for(const n of['fuck','FuuuckYou','Sh1tHead','ĐịtMẹ','d1ck','ass99','Lê Hoàng','ab','a@b.co','91234567','Gok','Admin','n1gga','Kill','<b>hi</b>','averyveryverylong','playgok.com'])assert.ok(check(n).why,n);
const id=Math.random().toString(36).replace(/[^a-z]/g,'').slice(0,5),a=await post('join',{nick:'Tiger'+id}),b=await post('join',{nick:'Panda'+id});assert.equal(a.key.length,32);
assert.equal((await post('join',{nick:'TIGER'+id})).s,409);assert.equal((await post('join',{nick:'Jane Tan'})).why,'space');
assert.equal((await post('join',{nick:'Lion'+id},{...O,Origin:'https://evil.example'})).s,403);
assert.equal((await post('score',{key:a.key,list:[{board:'psle',score:271,week:true}]})).why,'score');
for(const x of[{board:'nope',score:1},{board:'constructor',score:1},{board:'psle',score:1.5},{board:'psle',score:-5},{board:'psle',score:'9'},null])assert.equal((await post('score',{key:a.key,list:[x]})).s,400);
assert.equal((await post('score',{key:a.key,list:[{board:'psle',score:150,week:true},{board:'music',score:900}]})).s,200);
assert.equal((await post('score',{key:a.key,list:[{board:'psle',score:160,week:true}]})).why,'wait');
assert.equal((await post('score',{key:b.key,list:[{board:'psle',score:200,week:true}]})).s,200);
let t=await get('psle');const at=(l,n)=>l.findIndex(x=>x.nick===n+id);assert.ok(at(t.week,'Panda')<at(t.week,'Tiger')&&at(t.week,'Tiger')>=0);assert.equal(at((await get('music')).week,'Tiger'),-1);assert.ok(at((await get('music')).all,'Tiger')>=0);
await rest();assert.equal((await post('score',{key:a.key,list:[{board:'psle',score:90,week:true}]})).s,200);t=await get('psle');assert.equal(t.week[at(t.week,'Tiger')].score,150);
assert.equal((await post('score',{key:'0'.repeat(32),list:[]})).s,401);
const own={...O,Origin:U};assert.equal((await post('admin',{pass:'x'},own)).s,403);assert.equal((await post('admin',{pass:'test-password-1'})).s,403);
assert.ok((await post('admin',{pass:'test-password-1',remove:'Panda'+id},own)).list);t=await get('psle');assert.equal(at(t.week,'Panda'),-1);
assert.equal((await post('score',{key:b.key,list:[{board:'psle',score:1}]})).why,'renamed');assert.equal((await post('join',{nick:'Panda'+id})).why,'word');
assert.equal((await post('name',{key:b.key,nick:'Zebra'+id})).nick,'Zebra'+id);t=await get('psle');assert.ok(at(t.week,'Zebra')>=0);
// One change every 7 days. A removed nickname can be replaced at once, as Panda was above.
const day=864e5,late=await post('name',{key:b.key,nick:'Koala'+id});assert.equal(late.s,429);assert.equal(late.why,'soon');assert.ok(late.next>Date.now()+6.9*day&&late.next<Date.now()+7.1*day);
assert.equal((await post('name',{key:a.key,nick:'ab'})).why,'length');const one=await post('name',{key:a.key,nick:'Lynx'+id});assert.equal(one.nick,'Lynx'+id);assert.ok(one.next>Date.now()+6.9*day);
assert.equal((await post('name',{key:a.key,nick:'Tiger'+id})).why,'soon');

await post('leave',{key:a.key});await post('leave',{key:b.key});t=await get('psle');assert.equal(at(t.all,'Lynx')+at(t.all,'Zebra'),-2);
console.log('Scores and nicknames passed');
let hit=0;for(let i=0;i<110;i++)if((await post('leave',{key:'x'})).s===429)hit++;assert.ok(hit,'rate limit');
console.log('All scoreboard service checks passed');
