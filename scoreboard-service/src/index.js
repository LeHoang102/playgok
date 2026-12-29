// The scoreboard of playgok.com. It stores a nickname, a random key and best scores for each player.
// A player who sets a password can log in elsewhere, so for them it also keeps the saved games. See account.js.
//  GET  /top?board=psle            the 20 best of this week and of all time
//  POST /join   {nick}             a new player: returns {key,nick}. The key stays on the player's device
//  POST /name   {key,nick}         a new nickname, once every 7 days: returns {nick,next}, the time of the next change
//  POST /score  {key,list:[{board,score,week}]}   week: true when the round was played this week
//  POST /leave  {key}              deletes the player and everything kept for them
//  The requests for passwords, saved games and email codes are in account.js.
//  GET  /admin                     a page to remove nicknames, with the ADMIN_KEY
import{DurableObject}from'cloudflare:workers';
import{check,keyOf}from'./names.js';
import{ADMIN}from'./admin.js';
import{account}from'./account.js';
// The best possible score of a 7-question round (9 for Vietnam). Nothing above it is accepted.
// Seven hard questions right the first time, and the bonus for three in a row on the last five.
export const MAX={psle:270,'psle-p4':270,vietnam:27,travel:54000,history:270,music:2700,'pick-a-beast':2700,'k-stan':2700,civil:270,electrical:270,architects:54};
const TOP=20,GAP=4000,KEEP=300*864e5,WAIT=7*864e5,ALL='all';
// Weeks start on Monday at midnight in Singapore.
export const week=(t=Date.now())=>{const d=new Date(t+288e5),n=(d.getUTCDay()+6)%7;return new Date(d.getTime()-n*864e5).toISOString().slice(0,10)};
const SQL=[`CREATE TABLE IF NOT EXISTS players(id INTEGER PRIMARY KEY,hash TEXT NOT NULL UNIQUE,nick TEXT NOT NULL,nkey TEXT NOT NULL UNIQUE,made INTEGER NOT NULL,seen INTEGER NOT NULL,hidden INTEGER NOT NULL DEFAULT 0,named INTEGER NOT NULL DEFAULT 0)`,
 `CREATE TABLE IF NOT EXISTS scores(player INTEGER NOT NULL,board TEXT NOT NULL,period TEXT NOT NULL,score INTEGER NOT NULL,at INTEGER NOT NULL,PRIMARY KEY(player,board,period)) WITHOUT ROWID`,
 `CREATE INDEX IF NOT EXISTS rank ON scores(board,period,score DESC,at)`,
 `CREATE TABLE IF NOT EXISTS banned(nkey TEXT PRIMARY KEY)`,
 // For players with a password. pass and mail are hashes. fails and till: wrong passwords in a row, and the time until which logging in is blocked.
 `CREATE TABLE IF NOT EXISTS auth(player INTEGER PRIMARY KEY,salt TEXT NOT NULL,pass TEXT NOT NULL,mail TEXT,fails INTEGER NOT NULL DEFAULT 0,till INTEGER NOT NULL DEFAULT 0)`,
 `CREATE TABLE IF NOT EXISTS sessions(hash TEXT PRIMARY KEY,player INTEGER NOT NULL,made INTEGER NOT NULL)`,
 `CREATE INDEX IF NOT EXISTS mine ON sessions(player,made)`,
 `CREATE TABLE IF NOT EXISTS saves(player INTEGER PRIMARY KEY,data TEXT NOT NULL,rev INTEGER NOT NULL,at INTEGER NOT NULL)`,
 // Codes sent by email. kind: 'mail' to confirm an address, 'reset' for a new password.
 `CREATE TABLE IF NOT EXISTS codes(player INTEGER NOT NULL,kind TEXT NOT NULL,hash TEXT NOT NULL,mail TEXT NOT NULL,till INTEGER NOT NULL,tries INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(player,kind))`,
 `CREATE TABLE IF NOT EXISTS sent(player INTEGER NOT NULL,at INTEGER NOT NULL)`];
const OWN=['scores','auth','sessions','saves','codes','sent']; // tables with a row for a player
// The scores live in one Durable Object with its own SQLite database, which Cloudflare makes by itself on the first visit.
const store=ctx=>{const run=q=>ctx.storage.sql.exec(q.s,...q.v).toArray(),make=(s,v=[])=>({s,v,bind:(...v)=>make(s,v),first:async()=>run({s,v})[0]??null,all:async()=>({results:run({s,v})}),run:async()=>{run({s,v})}});
 return{prepare:s=>make(s),batch:async l=>ctx.storage.transactionSync(()=>l.map(q=>({results:run(q)})))}};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const no=(status,why,more)=>Object.assign(Error(why),{status,why,more});
const find=async(d,key)=>{if(typeof key!=='string'||key.length!==32)throw no(401,'key');const h=await sha(key),p=await d.prepare('SELECT * FROM players WHERE hash=?').bind(h).first()||await d.prepare('SELECT p.* FROM players p JOIN sessions s ON s.player=p.id WHERE s.hash=?').bind(h).first();if(!p)throw no(401,'key');return p};
const good=async(d,raw)=>{const c=check(raw);if(c.why)throw no(422,c.why);if(await d.prepare('SELECT 1 FROM banned WHERE nkey=?').bind(keyOf(c.nick)).first())throw no(422,'word');return c.nick};
const taken=e=>{throw/UNIQUE/.test(String(e))?no(409,'taken'):e};

// The lists are kept for 20 seconds, so that many visitors do not mean many database reads.
const kept=new Map;
async function top(d,board){const w=week(),k=board+w,c=kept.get(k);if(c&&Date.now()-c.t<2e4)return c.v;
 const q=p=>d.prepare('SELECT p.nick,s.score FROM scores s JOIN players p ON p.id=s.player WHERE s.board=? AND s.period=? AND p.hidden=0 ORDER BY s.score DESC,s.at LIMIT ?').bind(board,p,TOP);
 const[a,b]=await d.batch([q(w),q(ALL)]),v={week:a.results,all:b.results,from:w};if(kept.size>60)kept.clear();kept.set(k,{t:Date.now(),v});return v}

const ACT={
 async join(d,b){const nick=await good(d,b.nick),key=hex(crypto.getRandomValues(new Uint8Array(16))),t=Date.now();
  await d.prepare('INSERT INTO players(hash,nick,nkey,made,seen) VALUES(?,?,?,?,0)').bind(await sha(key),nick,keyOf(nick),t).run().catch(taken);return{key,nick}},
 // named: when the nickname was last changed, 0 for never. A player whose nickname was removed can choose another at once.
 async name(d,b){const p=await find(d,b.key),t=Date.now();if(!p.hidden&&t<p.named+WAIT)throw no(429,'soon',{next:p.named+WAIT});const nick=await good(d,b.nick);if(nick===p.nick)return{nick,next:p.named?p.named+WAIT:0};
  await d.prepare('UPDATE players SET nick=?,nkey=?,hidden=0,named=? WHERE id=?').bind(nick,keyOf(nick),t,p.id).run().catch(taken);kept.clear();return{nick,next:t+WAIT}},
 async leave(d,b){const p=await find(d,b.key);await d.batch([...OWN.map(t=>d.prepare(`DELETE FROM ${t} WHERE player=?`).bind(p.id)),d.prepare('DELETE FROM players WHERE id=?').bind(p.id)]);kept.clear();return{}},
 async score(d,b){const p=await find(d,b.key),t=Date.now(),w=week(t);if(p.hidden)throw no(403,'renamed');if(t-p.seen<GAP)throw no(429,'wait');
  if(!Array.isArray(b.list)||!b.list.length||b.list.length>22)throw no(400,'list');
  const put=d.prepare('INSERT INTO scores(player,board,period,score,at) VALUES(?,?,?,?,?) ON CONFLICT(player,board,period) DO UPDATE SET score=excluded.score,at=excluded.at WHERE excluded.score>scores.score'),run=[d.prepare('UPDATE players SET seen=? WHERE id=?').bind(t,p.id)];
  for(const x of b.list){const max=Object.hasOwn(MAX,x?.board)?MAX[x.board]:0;if(!Number.isInteger(x?.score)||x.score<1||x.score>max)throw no(400,'score');
   run.push(put.bind(p.id,x.board,ALL,x.score,t));if(x.week)run.push(put.bind(p.id,x.board,w,x.score,t))}
  await d.batch(run);kept.clear();return{}},
 ...account({find,sha,hex,no,keyOf,WAIT})};

// ---------- the admin page ----------
const admin=async(d,b,env)=>{if(!env.ADMIN_KEY||env.ADMIN_KEY.length<12)throw no(403,'nokey');if(await sha(String(b.pass))!==await sha(env.ADMIN_KEY))throw no(403,'pass');
 // Removing hides the player until they pick another nickname. The removed nickname cannot be used again.
 if(b.remove){const k=keyOf(String(b.remove));await d.batch([d.prepare('INSERT OR IGNORE INTO banned VALUES(?)').bind(k),d.prepare('UPDATE players SET hidden=1 WHERE nkey=?').bind(k)]);kept.clear()}
 if(b.wipe){const k=keyOf(String(b.wipe));await d.prepare('DELETE FROM scores WHERE player=(SELECT id FROM players WHERE nkey=?)').bind(k).run();kept.clear()}
 return{list:(await d.prepare('SELECT nick,made,hidden FROM players ORDER BY id DESC LIMIT 300').all()).results}};

async function answer(req,env,d){const url=new URL(req.url),from=req.headers.get('Origin'),own=from===url.origin,ok=own||String(env.ORIGINS).split(',').includes(from);
  const head={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',Vary:'Origin',...(ok&&{'Access-Control-Allow-Origin':from})},say=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:head});
  if(req.method==='OPTIONS')return new Response(null,{status:204,headers:{...head,'Access-Control-Allow-Methods':'GET, POST','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'86400'}});
  const what=url.pathname.slice(1);
  try{
   if(req.method==='GET'){if(what==='admin')return new Response(ADMIN,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'"}});
    if(what==='info')return say({mail:!!env.RESEND_KEY});if(what!=='top')throw no(404,'path');const b=url.searchParams.get('board');if(!Object.hasOwn(MAX,b))throw no(404,'board');return say(await top(d,b))}
   if(req.method!=='POST'||!(what==='admin'||Object.hasOwn(ACT,what)))throw no(404,'path');if(!ok||what==='admin'&&!own)throw no(403,'origin');
   const text=await req.text();if(text.length>(what==='save'?70000:4000))throw no(413,'size');let b;try{b=JSON.parse(text)}catch{}if(!b||typeof b!=='object')throw no(400,'json');
   return say(what==='admin'?await admin(d,b,env):await ACT[what](d,b,env))
  }catch(e){return e.status?say({why:e.why,...e.more},e.status):(console.error(e),say({why:'error'},500))}}
 
// Old weeks go after a week, and players who have not played for 300 days go completely.
const tidy=d=>{const t=Date.now(),old='SELECT id FROM players WHERE max(made,seen,coalesce((SELECT at FROM saves WHERE player=id),0))<?';
 return d.batch([d.prepare('DELETE FROM scores WHERE period<>? AND period<?').bind(ALL,week(t-7*864e5)),d.prepare('DELETE FROM codes WHERE till<?').bind(t),d.prepare('DELETE FROM sent WHERE at<?').bind(t-864e5),
  ...OWN.map(x=>d.prepare(`DELETE FROM ${x} WHERE player IN(${old})`).bind(t-KEEP)).sort((a,b)=>a.s.includes('FROM saves WHERE player IN')-b.s.includes('FROM saves WHERE player IN')),d.prepare('DELETE FROM players WHERE max(made,seen)<? AND id NOT IN(SELECT player FROM saves)').bind(t-KEEP)])};
export class Board extends DurableObject{
 constructor(ctx,env){super(ctx,env);this.d=store(ctx);for(const s of SQL)ctx.storage.sql.exec(s)}
 fetch(req){return answer(req,this.env,this.d)}
 async tidy(){await tidy(this.d)}}
const board=env=>env.BOARD.get(env.BOARD.idFromName('all'));
export default{
 async fetch(req,env){
  if(req.method==='POST'&&env.LIMIT&&!(await env.LIMIT.limit({key:req.headers.get('CF-Connecting-IP')||''})).success){const from=req.headers.get('Origin');
   return new Response('{"why":"busy"}',{status:429,headers:{'Content-Type':'application/json',Vary:'Origin',...(String(env.ORIGINS).split(',').includes(from)&&{'Access-Control-Allow-Origin':from})}})}
  return board(env).fetch(req)},
 scheduled:(_,env)=>board(env).tidy()};
