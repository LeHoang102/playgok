// The stage: six venues, Gok the pangolin at the microphone, a seven-piece band and a growing crowd, on one canvas.
{
const VENUES=[{at:0,name:'Street corner',ui:'#0b4f57'},{at:300,name:'Corner café',ui:'#8a2a2a'},{at:650,name:'Jazz club',ui:'#3b1d4e'},{at:1050,name:'Concert hall',ui:'#7c1230'},{at:1500,name:'Open-air festival',ui:'#a03a1c'},{at:2000,name:'Grand arena',ui:'#1d2a78'}];
const PLAYERS=[['drums','kit','Otis the otter','#8d5b3c','round'],['bass','bass','Bruno the bear','#6b4a3a','bear'],['piano','synth','Pearl the panda','#f7f3ee','panda'],['guitar','eguitar','Milo the monkey','#b9793f','monkey'],['trumpet','trumpet','Ella the elephant','#9fb0c0','ele'],['violin','violin','Clara the cat','#f2a24a','cat'],['flute','flute','Remy the rabbit','#f3d9d9','rabbit']];
const SHIRT=['#1fb5a8','#ffc53d','#ef4b4b','#4a90d9','#f58fb0','#5bb45f','#ff8a3c'],K='#2b1230';
let cv,c,W=0,H=0,dpr=1,raf=0,fans=0,on=[],mode='idle',modeAt=0,venue=0,cur=0,curT=0,bits=[],born={},img={},small=false;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const idx=n=>{let i=0;while(VENUES[i+1]&&n>=VENUES[i+1].at)i++;return i};
const P=(f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2.4;c.stroke()}};
const cir=(x,y,r,f,s,w)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,7);P(f,s,w)},ell=(x,y,a,b,f,s,w,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);P(f,s,w)},box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},rr=(x,y,w,h,r,f,s,lw)=>{c.beginPath();c.roundRect(x,y,w,h,r);P(f,s,lw)},poly=(a,f,s,w)=>{c.beginPath();a.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();P(f,s,w)};
const grad=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const pics=()=>{for(const p of PLAYERS){const i=new Image;i.onload=()=>{const o=document.createElement('canvas');o.width=o.height=240;o.getContext('2d').drawImage(i,0,0,240,240);img[p[1]]=o;kick()};i.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="-4 -8 108 112">${Art.icon(p[1])}</svg>`)}};

const bulbs=(y,sag,cols)=>{c.beginPath();for(let x=0;x<=W;x+=12)c.lineTo(x,y+Math.sin(x/W*Math.PI*2.999%Math.PI)*sag);P(0,'#2b1230',2);for(let x=14;x<W;x+=30){const yy=y+Math.sin(x/W*Math.PI*2.999%Math.PI)*sag;cir(x,yy+7,5,cols[(x/30|0)%cols.length])}};
const beam=(x,a,w,f)=>{c.save();c.translate(x,-10);c.rotate(a);const L=H*1.1;poly([[-6,0],[6,0],[w,L],[-w,L]],f);c.restore()};
const drape=(w,f,d)=>{for(const s of[0,1]){c.save();if(s){c.translate(W,0);c.scale(-1,1)}c.beginPath();c.moveTo(-5,-5);c.lineTo(w*1.25,-5);c.bezierCurveTo(w*1.1,H*.35,w*.5,H*.5,w*.62,H*.95);c.lineTo(-5,H*.95);c.closePath();P(f);c.save();c.clip();for(let i=1;i<5;i++){c.beginPath();c.moveTo(w*.26*i,-5);c.bezierCurveTo(w*.24*i,H*.35,w*.09*i,H*.5,w*.14*i,H);P(0,d,w*.05)}c.restore();rr(-6,H*.5,w*.64,8,4,'#ffc53d');c.restore()}};
function back(v,F,t){const u=Math.min(W/390,H/260);
 if(v===0){c.fillStyle=grad(0,F,'#49c2cf','#ffe7b8');c.fillRect(0,0,W,F);cir(W*.8,F*.3,30*u,'#fff3c4');
  const cols=['#ff8f7a','#ffd36b','#7fd1b9','#f7a8c0','#8cb8ee','#ffb067'],w=Math.max(62*u,W/8),h=Math.min(F*.62,190*u);for(let i=0,x=-w*.3;x<W;x+=w,i++){const top=F-h+(i%2)*9*u;box(x,top,w,F-top,cols[i%6]);box(x,top,w,7*u,'#fff');box(x+w-3,top,3,F-top,'#00000022');for(let j=0;j<3;j++){const q=x+w*(.12+j*.28);rr(q,top+18*u,w*.2,h*.3,[w*.1,w*.1,0,0],'#2f7f86');box(q+w*.09,top+18*u,2,h*.3,'#fff');box(q-1,top+20*u+h*.3,w*.23,4*u,'#fff')}box(x+3,F-h*.42,w-6,h*.1,['#fff','#ef4b4b','#1fb5a8'][i%3]);box(x+w*.12,F-h*.3,w*.72,h*.3,'#5a3346')}
  return['#d9a27c','#c08560']}
 if(v===1){box(0,0,W,F,'#e8604f');for(let x=0;x<W;x+=44*u)box(x,0,22*u,F,'#e2564a');const w=Math.min(W*.5,240*u);for(const q of[.02,.98-w*.6/W]){rr(W*q,F*.2,w*.6,F*.42,10,'#ffe7b8',K,4);box(W*q+w*.3-2,F*.2,4,F*.42,K);cir(W*q+w*.16,F*.45,16*u,'#8fd8ee')}rr(W/2-w*.36,F*.16,w*.72,F*.2,8,'#3a2440','#ffc53d',4);c.fillStyle='#fff';c.font=`800 ${15*u}px Nunito,sans-serif`;c.textAlign='center';c.fillText('Live music tonight',W/2,F*.16+F*.1+5*u);bulbs(F*.05,20*u,['#ffe39a','#fff']);return['#7a3b28','#5d2a1d']}
 if(v===2){box(0,0,W,F,'#50286a');c.fillStyle='#5d3279';for(let y=0,i=0;y<F;y+=18*u,i++)for(let x=-(i%2)*20*u;x<W;x+=40*u)c.fillRect(x,y,37*u,15*u);const s=Math.min(1.300,u);c.save();c.translate(W/2,F*.3);c.scale(s,s);c.shadowColor='#ff6fa5';c.beginPath();c.moveTo(-70,20);c.quadraticCurveTo(0,-54,70,20);P(0,'#ff9cc0',7);c.beginPath();c.moveTo(-54,24);c.quadraticCurveTo(0,-34,54,24);P(0,'#7ff0e6',4);c.restore();beam(W*.15,-.36,F*.3,'#ffe39a30');beam(W*.85,.36,F*.3,'#ffe39a30');beam(W*.5,0,F*.34,'#ffe39a2a');return['#8a4a2f','#64331f']}
 if(v===3){c.fillStyle=grad(0,F,'#ffd98a','#e8a13a');c.fillRect(0,0,W,F);const n=Math.max(9,Math.round(W/34)|1),w=W*.76/n;for(let i=0;i<n;i++){const h=F*(.34+.4*(1-Math.abs(i-(n-1)/2)/(n/2))),x=W*.12+i*w;rr(x+2,F-h,w-4,h,w*.3,'#fff0c4','#b36c10',2);poly([[x+w*.3,F-h*.3],[x+w*.7,F-h*.3],[x+w*.5,F-h*.3+w*.7]],'#7a430a')}drape(Math.min(W*.2,150*u),'#c81f46','#9c1233');return['#c98046','#a4602c']}
 if(v===4){c.fillStyle=grad(0,F,'#ff7a59','#ffd98a');c.fillRect(0,0,W,F);cir(W*.5,F*.62,F*.26,'#fff0b8');c.beginPath();c.moveTo(0,F);c.lineTo(0,F*.72);c.quadraticCurveTo(W*.25,F*.5,W*.55,F*.78);c.quadraticCurveTo(W*.8,F*.56,W,F*.74);c.lineTo(W,F);P('#c24a5a');const R=Math.min(F*.2,60*u),wx=W*.86,wy=F*.5;c.save();c.translate(wx,wy);c.beginPath();c.moveTo(-R*.6,F-wy);c.lineTo(0,0);c.lineTo(R*.6,F-wy);P(0,'#7c1f45',4);c.rotate(calm.matches?0:t/9000);cir(0,0,R,0,'#7c1f45',4);for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.beginPath();c.moveTo(0,0);c.lineTo(R,0);P(0,'#7c1f45',2.5);cir(R,0,6*u,['#ffc53d','#1fb5a8','#fff','#ef4b4b'][i%4])}c.restore();for(const[x,y,f]of[[.1,.3,'#1fb5a8'],[.26,.16,'#ef4b4b']]){ell(W*x,F*y,17*u,21*u,f);c.beginPath();c.moveTo(W*x-8*u,F*y+19*u);c.lineTo(W*x-4*u,F*y+28*u);c.moveTo(W*x+8*u,F*y+19*u);c.lineTo(W*x+4*u,F*y+28*u);P(0,K,1.5);rr(W*x-6*u,F*y+28*u,12*u,8*u,2,'#8c4420')}
  bulbs(F*.02,14*u,['#ffe39a','#1fb5a8','#f58fb0']);return['#5bb45f','#3f8f49']}
 c.fillStyle=grad(0,F,'#1c2a86','#c4387c');c.fillRect(0,0,W,F);const T=calm.matches?0:t/1400;for(let i=0;i<6;i++)beam(W*(i+.5)/6,Math.sin(T+i*1.300)*.4,F*.2,['#7ff0e63a','#ffe39a3a','#ff9cc03a'][i%3]);for(const x of[.14,.86]){rr(W*x-W*.1,F*.22,W*.2,F*.36,6,'#0f1748','#7ff0e6',4);for(let i=0;i<5;i++)box(W*x-W*.08+i*W*.034,F*.54-F*(.08+.16*Math.abs(Math.sin(T*3+i+x*4))),W*.024,F*(.08+.16*Math.abs(Math.sin(T*3+i+x*4))),['#ffc53d','#ff6f91','#1fb5a8'][i%3])}
 box(0,0,W,9*u,'#0f1748');for(let x=0;x<W;x+=26*u)cir(x+13*u,11*u,5*u,'#fff3c4');return['#3a2a86','#271a63']}

function critter(k,f,shirt,b){ // feet at 0,0; about 100 tall
 for(const x of[-13,13])ell(x,-3,11,6,K);rr(-24,-50,48,48,20,shirt,K,2.6);c.save();c.translate(0,-66+b);
 const ear='#f58fb0';if(k==='bear'||k==='panda')for(const s of[-1,1]){cir(s*20,-18,10,k==='panda'?K:f,K,2.4);if(k==='bear')cir(s*20,-17,5,'#c99a78')}
 if(k==='round')for(const s of[-1,1])cir(s*23,-14,6,f,K,2.4);if(k==='monkey')for(const s of[-1,1]){cir(s*28,-2,10,f,K,2.4);cir(s*28,-2,5,'#f3c993')}
 if(k==='ele')for(const s of[-1,1]){ell(s*32,-2,17,21,f,K,2.4,s*.2);ell(s*32,-1,10,14,'#d6a9b8',0,0,s*.2)}
 if(k==='cat')for(const s of[-1,1])poly([[s*8,-22],[s*25,-38],[s*27,-10]],f,K,2.4);
 if(k==='rabbit')for(const s of[-1,1]){ell(s*11,-42,8,24,f,K,2.4,s*.15);ell(s*11,-42,4,17,ear,0,0,s*.15)}
 ell(0,0,28,25,f,K,2.6);
 if(k==='panda')for(const s of[-1,1])ell(s*11,-3,8,9,K,0,0,s*.4);if(k==='monkey')ell(0,6,20,17,'#f3c993');if(k==='bear'||k==='round')ell(0,9,13,10,'#efd2b4');
 for(const s of[-1,1]){cir(s*10.5,-3,4.200,k==='panda'?'#fff':K);cir(s*10.5+(k==='panda'?0:1.3),-4.300,k==='panda'?2:1.4,k==='panda'?K:'#fff');cir(s*17,6,4.500,'#f58fb080')}
 if(k==='ele'){c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(2,24,14,20);c.lineCap='round';P(0,K,14);P(0,f,9.500)}else{ell(0,5,4,3,K);c.beginPath();c.moveTo(-6,10);c.quadraticCurveTo(0,17,6,10);P(0,K,2.400)}
 if(k==='cat'||k==='round')for(const s of[-1,1])for(const q of[0,5]){c.beginPath();c.moveTo(s*14,7+q);c.lineTo(s*31,4+q*1.700);P(0,K,1.300)}
 c.restore()}

const scales=(x0,x1,y0,y1,r)=>{let k=0;for(let x=x0;x<=x1;x+=r*.95,k++)for(let y=y0+(k%2)*r*.8;y<=y1;y+=r*1.6)ell(x,y,r*1.15,r*.95,y<(y0+y1)/2-6?'#d98a4b':'#b9652f','#7d3d1c',1.6)};
function gok(m,t,beat){c.lineJoin=c.lineCap='round';const bob=beat!=null?Math.abs(Math.sin(beat*Math.PI))*-5:calm.matches?0:Math.sin(t/480)*1.6,hop=m==='happy'&&!calm.matches?-Math.abs(Math.sin(t/140))*14:0;c.save();c.translate(0,hop);
 for(const x of[-22,16])rr(x-8,-14,17,14,6,'#a85a2b','#7d3d1c',2);
 const tail=()=>{c.beginPath();c.moveTo(-26,-34);c.bezierCurveTo(-56,-36,-74,-20,-84,-3);c.bezierCurveTo(-64,-1,-46,-4,-26,-6);c.closePath()};tail();c.save();P('#b9652f');c.clip();scales(-84,-20,-36,0,8);c.restore();tail();P(0,'#7d3d1c',2.5);
 const body=()=>{c.beginPath();c.moveTo(-36,-8);c.bezierCurveTo(-48,-56+bob,6,-74+bob,30,-44+bob);c.bezierCurveTo(40,-28,38,-12,34,-7);c.closePath()};body();c.save();P('#b9652f');c.clip();scales(-46,36,-66+bob,-14,10);ell(4,-2,40,10,'#f3c993');c.restore();body();P(0,'#7d3d1c',2.5);
 c.save();c.translate(0,bob);c.beginPath();c.moveTo(20,-44);c.bezierCurveTo(24,-70,54,-68,58,-42);c.bezierCurveTo(62,-36,66,-32,70,-28);c.bezierCurveTo(75,-22,70,-17,62,-18);c.bezierCurveTo(48,-14,30,-12,22,-20);c.closePath();P('#f3c993','#7d3d1c',2.5);
 c.beginPath();c.moveTo(17,-40);c.bezierCurveTo(14,-68,40,-74,56,-52);c.bezierCurveTo(44,-54,30,-50,24,-36);c.closePath();P('#d98a4b','#7d3d1c',2.2);
 cir(70,-24,3.4,'#4a2033');cir(38,-23,4.5,'#f0927a');
 if(m==='dizzy'){c.beginPath();c.moveTo(43,-41);c.lineTo(51,-33);c.moveTo(51,-41);c.lineTo(43,-33);P(0,'#4a2033',2.8)}else if(m==='happy'||beat!=null){c.beginPath();c.arc(47,-35,5.5,Math.PI*1.05,Math.PI*1.95);P(0,'#4a2033',3)}else if(!calm.matches&&t%3600<130){c.beginPath();c.moveTo(42,-36);c.lineTo(53,-36);P(0,'#4a2033',2.6)}else{cir(47,-37,6.5,'#fff','#7d3d1c',1.4);cir(48.800,-36.500,3.600,K);cir(50,-38,1.2,'#fff')}
 const sing=beat!=null&&beat%1<.55;if(sing)ell(61,-19,4.500,5.500,'#7a1f38','#7d3d1c',2);else{c.beginPath();c.moveTo(56,-21);c.quadraticCurveTo(60,m==='dizzy'?-24:-17,65,-21);P(0,'#7d3d1c',2)}
 c.beginPath();c.arc(36,-46,27,Math.PI*1.03,Math.PI*1.72);P(0,K,8);P(0,'#ef4b4b',4.500);ell(25,-40,8.500,11.500,'#1fb5a8',K,2.500);ell(25,-40,4,6.500,'#7ff0e6');
 if(m==='dizzy')for(let i=0;i<3;i++){const a=(calm.matches?0:t/300)+i*2.1;cir(38+Math.cos(a)*26,-82+Math.sin(a)*6,3.4,'#ffe27a')}
 c.restore();c.restore()}
// where each player stands, in units of u from the middle: x, depth (0 back, 1 front)
const SPOT=[[0,0],[-1.05,.05],[1.08,.08],[-1.95,.5],[1.95,.5],[-1.5,.95],[1.55,.95]];
function draw(t){c.setTransform(dpr,0,0,dpr,0,0);small=H<190;const F=H*(small?.6:.62),beat=Snd.beat!=null&&Snd.beat>=0&&playing?Snd.beat:null;c.lineJoin=c.lineCap='round';
 const[a,b]=back(venue,F,t);c.fillStyle=grad(F,H,a,b);c.fillRect(0,F,W,H-F);box(0,F-2,W,4,'#2b123055');
 const u=Math.min(W/4.9,H/(small?2.55:3.2),130),s=u/104,cx=W/2,ground=H*(small?.93:.86);
 const order=on.map(i=>i).sort((x,y)=>SPOT[x][1]-SPOT[y][1]);
 for(const i of order){const p=PLAYERS[i],[sx,sy]=SPOT[i],age=Math.min(1,(t-(born[i]||0))/520),en=calm.matches?1:1-(1-age)**3;const x=cx+sx*u+(1-en)*Math.sign(sx||1)*W*.6,y=F+(small?2:u*.1)+sy*(ground-F-u*.18)+(small?u*.14:0),bo=beat!=null?-Math.abs(Math.sin((beat+(i%2)*.5)*Math.PI))*5:calm.matches?0:Math.sin(t/560+i)*1.200;
  ell(x,y,u*.32,u*.07,'#2b123038');c.save();c.translate(x,y+(age<1&&!calm.matches?-Math.sin(age*Math.PI)*u*.4:0));c.scale(s*.92,s*.92);critter(p[4],p[3],SHIRT[i],bo);const im=img[p[1]];if(im){const z={kit:84,synth:72,bass:92,eguitar:74,trumpet:62,violin:58,flute:60}[p[1]],q={kit:[0,-30],synth:[0,-26],bass:[24,-46],eguitar:[2,-30],trumpet:[18,-44],violin:[8,-36],flute:[14,-46]}[p[1]];c.translate(q[0],q[1]+bo*.4);if(beat!=null)c.rotate(Math.sin(beat*Math.PI+i)*.05);c.drawImage(im,-z/2,-z/2,z,z)}c.restore()}
 const gy=ground+(small?u*.03:u*.06);ell(cx,gy,u*.6,u*.09,'#2b123040');c.save();c.translate(cx-u*.12,gy);c.scale(s*1.02,s*1.02);gok(mode,t,beat);c.restore();
 c.save();c.translate(cx+u*.72,gy);c.scale(s,s);c.beginPath();c.moveTo(0,0);c.lineTo(0,-34);c.lineTo(-8,-40);P(0,K,4);ell(0,0,14,4,K);cir(-11,-42,8,'#c4cfd8',K,2.500);c.restore();
 // crowd
 const n=Math.min(44,Math.round(fans/42)+(fans?3:0));for(let i=0;i<n;i++){const h=(i*7919)%97/97,row=i%2,x=((i*.618034)%1)*W,y=H+u*.1-row*u*.13-(beat!=null||mode==='happy'?Math.abs(Math.sin((beat??t/200)*Math.PI*.5+i))*u*.08:0),r=u*(.13+h*.03);cir(x,y-r*.7,r,row?'#4a2348':K);ell(x,y+r*.9,r*1.500,r*1.100,row?'#4a2348':K);if(i%4===0&&(beat!=null||mode==='happy')){c.beginPath();c.moveTo(x+r,y+r*.4);c.lineTo(x+r*1.700,y-r*1.900);P(0,row?'#4a2348':K,r*.55)}}
 for(const q of bits){c.globalAlpha=Math.min(1,Math.max(0,q.l));c.save();c.translate(q.x,q.y);c.rotate(q.a);if(q.n){cir(-3,0,4.500,q.f);c.beginPath();c.moveTo(1,0);c.lineTo(1,-14);c.lineTo(8,-10);P(0,q.f,2.500)}else box(-4,-2.500,8,5,q.f);c.restore()}c.globalAlpha=1;
 if(cur){const k=(performance.now()-curT)/1000,w=k<.35?k/.35:k<.6?1:Math.max(0,1-(k-.6)/.45);if(k>=.4&&venue!==cur.v)venue=cur.v;if(k>1.050)cur=0;for(const q of[0,1]){c.save();if(q){c.translate(W,0);c.scale(-1,1)}const ww=W*.52*w;c.fillStyle='#d62850';c.fillRect(0,0,ww,H);for(let i=0;i<7;i++)box(ww*(i+.55)/7,0,ww/18,H,'#a81839');box(ww-5*w,0,5*w,H,'#ffc53d');c.restore()}if(w>.95){c.fillStyle='#fff';c.textAlign='center';c.font=`400 ${Math.min(34,W/11)}px Shrikhand,Nunito,sans-serif`;c.fillText(VENUES[cur.v].name,W/2,H*.52)}}}
let playing=false;
function tick(t){raf=0;if(!W||document.hidden)return;for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=b.n?-.01:.09;b.a+=b.n?.01:.12;b.l-=b.n?.012:.009}bits=bits.filter(b=>b.l>0);if(playing&&Snd.beat!=null&&!calm.matches&&Math.random()<.09)bits.push({x:W/2+(Math.random()-.5)*W*.6,y:H*.5,vx:(Math.random()-.5),vy:-1.200,a:0,l:1,n:1,f:['#fff','#ffc53d','#7ff0e6'][Math.random()*3|0]});
 if(mode==='happy'&&t-modeAt>1600)mode='idle';draw(t);if(!calm.matches||cur||playing)raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;draw(performance.now());kick()};
globalThis.Stage={VENUES,PLAYERS,idx,
 init(el){cv=el;c=cv.getContext('2d');pics();const sizeRO=new ResizeObserver(fit);sizeRO.observe(cv);document.addEventListener('visibilitychange',kick);document.fonts?.ready.then(kick);fit()},
 mood(m){mode=m;modeAt=performance.now();if(m==='happy'&&!calm.matches)for(let i=0;i<46;i++)bits.push({x:Math.random()*W,y:-10-Math.random()*50,vx:(Math.random()-.5)*2,vy:1+Math.random()*2,a:Math.random()*6,l:1.300,f:['#ffc53d','#ef4b4b','#1fb5a8','#fff','#f58fb0'][i%5]});kick()},
 set(n,players){fans=n;on=[...players];born={};venue=idx(n);cur=0;bits=[];kick()},
 add(n,i){fans=n;if(i!=null&&!on.includes(i)){on.push(i);born[i]=performance.now()}const v=idx(n);if(v!==venue){if(calm.matches)venue=v;else{cur={v};curT=performance.now()}}kick()},
 playing(p){playing=p;kick()}};
}
