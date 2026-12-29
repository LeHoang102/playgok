// Passwords, saved games and the recovery email.
// The browser turns a password into a long key with PBKDF2 before it is sent (see scores.js), and only a hash of that key is stored.
// The recovery email is stored only as a hash too: a player who forgot the password types the address again, and it must match.
//  POST /password {key,salt,pass,old}     sets or changes the password. old: the key of the present one, if there is one
//  POST /salt     {nick}                  the salt a browser needs before it can log in
//  POST /login    {nick,pass}             a new key for this browser, and the saved games: {key,nick,next,save,rev}
//  POST /logout   {key}
//  POST /save     {key,rev,data}          keeps the saved games. If another browser saved since rev: 409 with {save,rev}
//  POST /load     {key,rev}               the saved games, if they are newer than rev
//  POST /email    {key,email}             sends a code to a new recovery address. Empty: removes the address
//  POST /confirm  {key,code}
//  POST /forgot   {nick,email}            sends a code if both belong together. The answer is the same if they do not
//  POST /reset    {nick,code,salt,pass}   a new password; answers like /login
const TRIES=8,BLOCK=15*6e4,LIFE=15*6e4,HOUR=36e5,PER_HOUR=3,PER_DAY=90,BROWSERS=10;
export const account=({find,sha,hex,no,keyOf,WAIT})=>{
 const rand=n=>hex(crypto.getRandomValues(new Uint8Array(n))),is=(s,n)=>typeof s==='string'&&s.length===n&&/^[0-9a-f]+$/.test(s);
 const auth=(d,id)=>d.prepare('SELECT * FROM auth WHERE player=?').bind(id).first(),byNick=(d,nick)=>d.prepare('SELECT p.* FROM players p JOIN auth a ON a.player=p.id WHERE p.nkey=?').bind(keyOf(String(nick??'').normalize('NFC').trim())).first();
 const lock=(pass,salt)=>sha(pass+':'+salt),mailHash=(m,salt)=>sha('mail:'+m+':'+salt);
 const address=m=>{const s=String(m??'').trim().toLowerCase();if(s.length>120||!/^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}$/.test(s))throw no(422,'email');return s};
 // Too many wrong passwords block a nickname for a while, whoever types them.
 // The try is counted before the password is checked, so that many guesses at the same moment all count.
 const guard=async(d,id,pass)=>{const t=Date.now(),a=await auth(d,id);if(a.till>t)throw no(429,'blocked');const n=(a.till?0:a.fails)+1;await d.prepare('UPDATE auth SET fails=?,till=? WHERE player=?').bind(n,n>=TRIES?t+BLOCK:0,id).run();
  if(!is(pass,64)||await lock(pass,a.salt)!==a.pass)throw no(403,'wrong');await d.prepare('UPDATE auth SET fails=0,till=0 WHERE player=?').bind(id).run()};
 const open=async(d,p)=>{const key=rand(16),t=Date.now(),s=await d.prepare('SELECT data,rev FROM saves WHERE player=?').bind(p.id).first();
  await d.batch([d.prepare('INSERT INTO sessions(hash,player,made) VALUES(?,?,?)').bind(await sha(key),p.id,t),d.prepare('DELETE FROM sessions WHERE player=? AND hash NOT IN(SELECT hash FROM sessions WHERE player=? ORDER BY made DESC,rowid DESC LIMIT ?)').bind(p.id,p.id,BROWSERS)]);
  return{key,nick:p.nick,next:p.named?p.named+WAIT:0,save:s?.data||'',rev:s?.rev||0}};
 // A new password logs out every other browser.
 const others=async(d,p,hash)=>[d.prepare('DELETE FROM sessions WHERE player=? AND hash<>?').bind(p.id,hash),...(p.hash===hash?[]:[d.prepare('UPDATE players SET hash=? WHERE id=?').bind(await sha(rand(16)),p.id)])];
 const send=async(d,env,p,kind,to,mail)=>{const t=Date.now(),n=await d.prepare('SELECT count(*) AS day,coalesce(sum(player=? AND at>?),0) AS mine FROM sent WHERE at>?').bind(p.id,t-HOUR,t-864e5).first();
  if(n.mine>=PER_HOUR||n.day>=PER_DAY)throw no(429,'mails');const code=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e8).padStart(8,'0');
  await d.batch([d.prepare('INSERT INTO sent(player,at) VALUES(?,?)').bind(p.id,t),d.prepare('INSERT OR REPLACE INTO codes(player,kind,hash,mail,till,tries) VALUES(?,?,?,?,?,0)').bind(p.id,kind,await sha(code+':'+p.id),mail,t+LIFE)]);
  const text=(kind==='reset'?`Someone asked for a new password for the player ${p.nick} on playgok.com.`:`The player ${p.nick} on playgok.com wants to use this address to get back in if they forget their password.`)+`\n\nCode: ${code}\n\nIt works for 15 minutes. If this was not you or your child, you can ignore this email.`;
  const r=await fetch(env.MAIL_URL||'https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.MAIL_FROM,to:[to],subject:kind==='reset'?'Your code for a new GOK password':'Your GOK code',text})});
  if(!r.ok){console.error('mail',r.status);throw no(502,'mail')}};
 const code=async(d,p,kind,x)=>{const c=await d.prepare('SELECT * FROM codes WHERE player=? AND kind=?').bind(p.id,kind).first();if(!c||c.till<Date.now()||c.tries>=5)throw no(403,'code');
  await d.prepare('UPDATE codes SET tries=tries+1 WHERE player=? AND kind=?').bind(p.id,kind).run();if(await sha(String(x??'').replace(/\s/g,'')+':'+p.id)!==c.hash)throw no(403,'code');
  await d.prepare('DELETE FROM codes WHERE player=? AND kind=?').bind(p.id,kind).run();return c};
 const canMail=env=>{if(!env.RESEND_KEY)throw no(503,'nomail')},ready=b=>{if(!is(b.salt,32)||!is(b.pass,64))throw no(400,'pass')};
 return{
  async password(d,b){const p=await find(d,b.key),a=await auth(d,p.id);ready(b);if(a)await guard(d,p.id,b.old);const mine=await sha(b.key);
   // The hash of the email depends on its own salt, which stays the same.
   await d.batch([a?d.prepare('UPDATE auth SET salt=?,pass=? WHERE player=?').bind(b.salt,await lock(b.pass,b.salt),p.id):d.prepare('INSERT INTO auth(player,salt,pass) VALUES(?,?,?)').bind(p.id,b.salt,await lock(b.pass,b.salt)),d.prepare("DELETE FROM codes WHERE player=? AND kind='reset'").bind(p.id),...(a?await others(d,p,mine):[])]);return{}},
  async salt(d,b){const p=await byNick(d,b.nick),a=p&&await auth(d,p.id);return{salt:a?a.salt:(await sha('none:'+keyOf(String(b.nick??'')))).slice(0,32)}},
  async login(d,b){const p=await byNick(d,b.nick);if(!p)throw no(403,'wrong');await guard(d,p.id,b.pass);return open(d,p)},
  async logout(d,b){const p=await find(d,b.key);if(!await auth(d,p.id))throw no(403,'nopass');const h=await sha(b.key);await d.prepare('DELETE FROM sessions WHERE hash=?').bind(h).run();if(p.hash===h)await d.prepare('UPDATE players SET hash=? WHERE id=?').bind(await sha(rand(16)),p.id).run();return{}},
  async save(d,b){const p=await find(d,b.key);if(!await auth(d,p.id))throw no(403,'nopass');if(typeof b.data!=='string'||b.data.length>65000||!/^[zj]/.test(b.data))throw no(400,'data');
   const s=await d.prepare('SELECT data,rev FROM saves WHERE player=?').bind(p.id).first(),rev=s?.rev||0;if(rev!==(b.rev||0))throw no(409,'newer',{save:s?.data||'',rev});
   await d.prepare('INSERT OR REPLACE INTO saves(player,data,rev,at) VALUES(?,?,?,?)').bind(p.id,b.data,rev+1,Date.now()).run();return{rev:rev+1}},
  async load(d,b){const p=await find(d,b.key),s=await d.prepare('SELECT data,rev FROM saves WHERE player=?').bind(p.id).first(),a=await auth(d,p.id),r={mail:!!a?.mail,rev:s?.rev||0};return s&&s.rev!==b.rev?{...r,save:s.data}:r},
  async email(d,b,env){const p=await find(d,b.key),a=await auth(d,p.id);if(!a)throw no(403,'nopass');await guard(d,p.id,b.pass);if(!b.email){await d.batch([d.prepare('UPDATE auth SET mail=NULL WHERE player=?').bind(p.id),d.prepare('DELETE FROM codes WHERE player=?').bind(p.id)]);return{}}
   canMail(env);const m=address(b.email);await send(d,env,p,'mail',m,await mailHash(m,'p'+p.id));return{}},
  async confirm(d,b){const p=await find(d,b.key),c=await code(d,p,'mail',b.code);await d.prepare('UPDATE auth SET mail=? WHERE player=?').bind(c.mail,p.id).run();return{}},
  async forgot(d,b,env){canMail(env);const m=address(b.email),p=await byNick(d,b.nick),a=p&&await auth(d,p.id);if(a?.mail&&a.mail===await mailHash(m,'p'+p.id))await send(d,env,p,'reset',m,a.mail).catch(e=>{if(!e.status)throw e});return{}},
  async reset(d,b){ready(b);const p=await byNick(d,b.nick);if(!p)throw no(403,'code');await code(d,p,'reset',b.code);
   await d.batch([d.prepare('UPDATE auth SET salt=?,pass=?,fails=0,till=0 WHERE player=?').bind(b.salt,await lock(b.pass,b.salt),p.id),...await others(d,p,'')]);return open(d,p)}}};
