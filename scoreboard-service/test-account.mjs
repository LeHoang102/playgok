// Passwords, saved games and the recovery email. In the main folder run: npx wrangler dev --port 8788 --var RESEND_KEY:test --var MAIL_URL:http://localhost:8790
// then: node scoreboard-service/test-account.mjs. Emails go to the small server below, not to anyone.
import assert from'node:assert/strict';import{createServer}from'node:http';
const U=process.env.URL||'http://localhost:8788',mails=[];const box=createServer((q,r)=>{let t='';q.on('data',x=>t+=x).on('end',()=>{mails.push(JSON.parse(t));r.end('{}')})}).listen(8790);
const post=async(p,b)=>{const r=await fetch(U+'/'+p,{method:'POST',headers:{Origin:'https://playgok.com'},body:JSON.stringify(b)});return{s:r.status,...await r.json()}};
const id=Math.random().toString(36).replace(/[^a-z]/g,'').slice(0,5),nick='Otter'+id,h=(c,k=64)=>c.repeat(k),salt=h('a',32),salt2=h('b',32);
const a=await post('join',{nick});assert.equal((await post('save',{key:a.key,rev:0,data:'zAA'})).why,'nopass');
assert.equal((await post('login',{nick,pass:h('1')})).why,'wrong');assert.equal((await post('password',{key:a.key,salt,pass:'short'})).s,400);
assert.equal((await post('password',{key:a.key,salt,pass:h('1')})).s,200);assert.equal((await post('salt',{nick:nick.toUpperCase()})).salt,salt);assert.equal((await post('salt',{nick:'Nobody'+id})).salt.length,32);
assert.equal((await post('save',{key:a.key,rev:0,data:'zAA'})).rev,1);assert.equal((await post('save',{key:a.key,rev:0,data:'zBB'})).save,'zAA');
const b=await post('login',{nick,pass:h('1')});assert.equal(b.save,'zAA');assert.equal(b.rev,1);assert.notEqual(b.key,a.key);assert.equal((await post('save',{key:b.key,rev:1,data:'zCC'})).rev,2);assert.equal((await post('load',{key:a.key,rev:1})).save,'zCC');assert.equal((await post('load',{key:a.key,rev:2})).save,undefined);
assert.equal((await post('password',{key:b.key,salt:salt2,pass:h('2'),old:h('9')})).why,'wrong');assert.equal((await post('password',{key:b.key,salt:salt2,pass:h('2'),old:h('1')})).s,200);assert.equal((await post('load',{key:a.key})).s,401);assert.equal((await post('load',{key:b.key})).s,200);
assert.equal((await post('email',{key:b.key,pass:h('2'),email:'nope'})).why,'email');assert.equal((await post('email',{key:b.key,pass:h('2'),email:'Parent@Example.com'})).s,200);assert.equal(mails[0].to[0],'parent@example.com');const code=m=>m.text.match(/\d{8}/)[0];
assert.equal((await post('confirm',{key:b.key,code:'1'})).why,'code');assert.equal((await post('confirm',{key:b.key,code:code(mails[0])})).s,200);assert.equal((await post('load',{key:b.key})).mail,true);
assert.equal((await post('forgot',{nick,email:'other@example.com'})).s,200);assert.equal(mails.length,1);assert.equal((await post('forgot',{nick,email:'parent@example.com'})).s,200);assert.equal(mails.length,2);
const c=await post('reset',{nick,code:code(mails[1]),salt,pass:h('3')});assert.equal(c.save,'zCC');assert.equal((await post('load',{key:b.key})).s,401);assert.equal((await post('reset',{nick,code:code(mails[1]),salt,pass:h('3')})).why,'code');
assert.equal((await post('logout',{key:c.key})).s,200);assert.equal((await post('load',{key:c.key})).s,401);
// Guesses made at the same moment all count.
const g=await Promise.all(Array.from({length:12},()=>post('login',{nick,pass:h('7')})));assert.ok(g.filter(x=>x.why==='wrong').length<=8&&g.some(x=>x.why==='blocked'));assert.equal((await post('login',{nick,pass:h('3')})).why,'blocked');
box.close();console.log('All account checks passed');
