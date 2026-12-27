// The flight: Gok's plane crosses sea and land, past eight stops around the world, drawn on one canvas.
{
const LAP=35400;
const STOPS=[
{at:0,name:'Singapore',sky:['#4fc3dc','#dff5e6'],land:'#58b26a',far:'#a3d9cf',ui:'#0b4b5a',art:['mbs']},
{at:4200,name:'India',sky:['#b9a0e2','#ffe3c4'],land:'#a9a24a',far:'#e8bd94',ui:'#7a2a45',art:['taj']},
{at:8700,name:'Egypt',sky:['#59b9d6','#ffedc0'],land:'#e8bd6b',far:'#f0d6a0',ui:'#7a3f12',art:['pyramid']},
{at:11900,name:'France',sky:['#8f9fe0','#ffdfe0'],land:'#74bb6b',far:'#b9c3e6',ui:'#373a80',art:['eiffel']},
{at:17700,name:'New York',sky:['#58b4e6','#e8f3fb'],land:'#8b97a5',far:'#a9c4d8',ui:'#17456e',art:['liberty']},
{at:21900,name:'San Francisco',sky:['#ee9296','#ffe6bd'],land:'#c79a5c',far:'#e9b48e',ui:'#7d2618',art:['golden']},
{at:30100,name:'Japan',sky:['#7cc6ea','#ffe4ec'],land:'#6db57a',far:'#c3cfe8',ui:'#8a2348',art:['torii']},
{at:LAP,name:'Home in Singapore',sky:['#4fc3dc','#dff5e6'],land:'#58b26a',far:'#a3d9cf',ui:'#0b4b5a',art:['mbs']}];
let PX=.15; // pixels for each km, more on big screens
// Things beside the landmarks: icon or drawing, km from the stop, size, height above the ground.
const BITS=[[0,'palm-tree',-900,64],[0,'palm-tree',1050,74],[0,'palm-tree',1400,52],[1,'elephant',-1050,66],[1,'palm-tree',1100,78],[2,'camel',-1050,58],[2,'palm-tree',1150,76],[2,'camel',1450,44],[3,'deciduous-tree',-800,62],[3,'deciduous-tree',-1150,46],[3,'evergreen-tree',850,64],[3,'deciduous-tree',1150,54],[4,'taxi',850,46],[4,'deciduous-tree',1250,56],[5,'evergreen-tree',-1650,70],[5,'evergreen-tree',1650,78],[5,'cactus',-2150,54],[4,'bison',2350,58],[6,'mount-fuji',1250,120],[6,'cherry-blossom',-950,40],[6,'cherry-blossom',-1200,30],[7,'palm-tree',-900,64],[7,'palm-tree',1050,74]];
const SEA=[[2050,'sailboat',50],[2500,'dolphin',40],[6500,'passenger-ship',66],[10200,'sailboat',46],[10500,'sailboat',34],[14000,'spouting-whale',64],[15400,'passenger-ship',70],[25200,'spouting-whale',68],[27200,'sailboat',46],[28100,'dolphin',42],[32400,'passenger-ship',66],[33300,'dolphin',38]];
let cv,c,W=0,H=0,dpr=1,dep=0,cam=0,mode='idle',modeAt=0,raf=0,best=0,puffs=[],tilt=0,job=0,low=0;const pics={};
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const layer=k=>{let i=0;while(STOPS[i+1]&&k>=STOPS[i+1].at)i++;return i};
const near=k=>{const m=k%LAP;let b=0;STOPS.forEach((s,i)=>{if(Math.abs(s.at-m)<Math.abs(STOPS[b].at-m))b=i});return b};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const lerp=(a,b,t)=>{const x=hex(a),y=hex(b);return`rgb(${x.map((v,i)=>Math.round(v+(y[i]-v)*t))})`};
// Turn SVG art into bitmaps once, so that each frame only copies pixels.
const pic=(key,svg,w,h)=>{const im=new Image;im.onload=()=>{const o=document.createElement('canvas');o.width=w;o.height=h;try{o.getContext('2d').drawImage(im,0,0,w,h);pics[key]=o;kick()}catch{}};im.src='data:image/svg+xml,'+encodeURIComponent(svg)};
const loadArt=()=>{const S=GOK_ART.S;for(const k of['mbs','taj','pyramid','eiffel','liberty','golden','torii'])pic(k,`<svg ${S} width="760" height="400" viewBox="-90 -50 380 200">${GOK_ART.A[k][1]()}</svg>`,760,400);
 for(const k of new Set([...BITS.map(b=>b[1]),...SEA.map(b=>b[1])]))pic(k,`<svg ${S} width="192" height="192" viewBox="0 0 32 32">${GOK_ICONS[k]}</svg>`,192,192)};

const P=(f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.stroke()}};
const cir=(x,y,r,f,s,w)=>{c.beginPath();c.arc(x,y,r,0,7);P(f,s,w)};
const ell=(x,y,a,b,f,s,w)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);P(f,s,w)};
const path=(d,f,s,w)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.stroke(p)}};
const INK='#4a2033',RED='#e2463a',DK='#a82a2c';
function plane(t){c.save();c.lineJoin=c.lineCap='round';
 path('M-70-6L-96-40q-3-6 5-6h14q6 0 10 6l18 28z','#ffc928',INK,2.5);
 // Gok in the seat
 c.save();c.translate(-2,-20);
 path('M-24 8Q-30-24-6-32 18-38 26-10l2 20z','#b9652f','#7d3d1c',2.5);for(const[x,y]of[[-16,-8],[-6,-18],[-4,-4],[-18,4],[6,-22]])ell(x,y,6.5,5.5,'#d98a4b','#7d3d1c',1.4);
 path('M8-22Q24-40 40-28L58-12q5 6-3 9Q34 4 12-2z','#f3c993','#7d3d1c',2.5);cir(58,-8,3.4,INK);cir(27,-3,4.5,'#f0927a');
 path('M2-18Q2-46 26-46 44-44 44-26 26-34 10-14z','#7a4a2c',INK,2.5);path('M4-24l38-8','', '#ffc928',5);
 if(mode==='dizzy'){cir(36,-21,9,'#dff5fb',INK,2.5);path('M32-25l8 8M40-25l-8 8','',INK,2.6)}
 else{cir(36,-21,9,'#dff5fb',INK,2.5);if(mode==='happy')path('M31-19q5-7 10 0','',INK,2.8);else if(!calm.matches&&t%3600<130)path('M31-21h10','',INK,2.6);else{cir(38,-20.5,4.2,'#2b1420');cir(39.500,-22.200,1.400,'#fff')}}
 path(mode==='dizzy'?'M44-4q4-4 8-1':'M42-5q5 5 10 0','','#7d3d1c',2);
 const w=calm.matches?0:Math.sin(t/90)*5;path(`M-4 0Q-30 ${-6+w}-46 ${2-w}l-4 10Q-28 ${6+w}-2 10z`,'#ffc928',INK,2);
 c.restore();
 path('M-84-14Q-50-16-36-12L-28-4H36Q74-10 80 4 82 22 52 28 0 34-40 20-72 10-84-14z',RED,INK,2.5);
 path('M-80-9Q-40 14 20 18T80 8Q80 23 52 28 0 34-40 20-68 10-80-9z',DK);path('M-84-14Q-50-16-36-12L-28-4H36Q74-10 80 4 82 22 52 28 0 34-40 20-72 10-84-14z','',INK,2.5);
 path('M-60-6L-30 6H56','','#fff3dc',4);
 path('M36-5L46-20q4 4 5 14z','#dff5fbcc',INK,2);
 path('M-34 12L-52 32q-3 6 6 6H4q10 0 14-8l10-16z','#ffc928',INK,2.5);path('M-50 34l4-4H12l8-6-4 8q-4 6-12 6h-50z','#d99a12');
 path('M20 28l-6 16M44 27l4 16','',INK,3.5);cir(14,46,8,'#33172b');cir(48,45,8,'#33172b');cir(14,46,3,'#fff');cir(48,45,3,'#fff');
 ell(82,6,7,9,'#ffc928',INK,2.5);const k=calm.matches?.8:low===1?.12:Math.abs(Math.sin(t/(mode==='fly'?18:34)));ell(90,6,3.5,34*k+4,'#ffffffb0',INK,1.6);
 if(mode==='dizzy')for(let i=0;i<3;i++){const a=(calm.matches?0:t/300)+i*2.1;cir(24+Math.cos(a)*26,-78+Math.sin(a)*6,3.4,'#ffe27a','#8a5a00',1)}
 c.restore()}

const ground=()=>H*.8;
function draw(t){if(!W)return;c.setTransform(dpr,0,0,dpr,0,0);const g=ground(),lap=Math.floor(cam/LAP),m=cam%LAP,i=layer(m),A=STOPS[i],B=STOPS[i+1]||A,q=B===A?0:Math.max(0,Math.min(1,((m-A.at)/(B.at-A.at)-.3)/.4));
 const gr=c.createLinearGradient(0,0,0,g);gr.addColorStop(0,lerp(A.sky[0],B.sky[0],q));gr.addColorStop(1,lerp(A.sky[1],B.sky[1],q));c.fillStyle=gr;c.fillRect(0,0,W,g+2);
 const cx=W*.7,X=km=>cx+(km-cam)*PX,PX0=W*.3,u=Math.min(1.5,Math.max(.5,H/330));
 cir(W*.8-(m/LAP)*W*.5,g-H*.5,26*u,'#fff6cf');
 // far hills and clouds slide more slowly than the ground
 c.fillStyle=lerp(A.far,B.far,q);c.beginPath();c.moveTo(-10,g);for(let x=-10;x<=W+20;x+=10){const z=(x+cam*PX*.3)*.012/u;c.lineTo(x,g-(26+16*Math.sin(z)+9*Math.sin(z*2.3+1))*u)}c.lineTo(W+20,g);c.fill();
 c.fillStyle='#ffffffd9';const D=230*u,o=(cam*PX*.45+(calm.matches?0:t*.006))%D;for(let k=-1;k*D-o<W+D;k++){const x=k*D-o,s=k+Math.floor((cam*PX*.45+(calm.matches?0:t*.006))/D),y=g-H*(.32+.36*((s*37%10+10)%10)/10);c.beginPath();c.ellipse(x,y,34*u,9*u,0,0,7);c.ellipse(x-9*u,y-8*u,16*u,12*u,0,0,7);c.ellipse(x+11*u,y-5*u,13*u,9*u,0,0,7);c.fill()}
 // sea
 const sea=c.createLinearGradient(0,g,0,H);sea.addColorStop(0,'#3fa9c6');sea.addColorStop(1,'#1b6f92');c.fillStyle=sea;c.fillRect(0,g-3,W,H-g+3);
 c.strokeStyle='#a5e0ec88';c.lineWidth=2.5;c.lineCap='round';for(let k=0;k<14;k++){const sp=W+120,x=((k*97-cam*PX*(1+k%3*.12))%sp+sp)%sp-60,y=g+8+(k*29%Math.max(8,H-g-12));c.beginPath();c.moveTo(x,y);c.lineTo(x+22+k%3*10,y);c.stroke()}
 const put=(k,x,y,w,h)=>{if(pics[k]&&x+w>0&&x<W)c.drawImage(pics[k],x,y,w,h)};
 for(const L of[lap-1,lap,lap+1]){if(L<0)continue;const off=L*LAP;
  for(const[km,k,s]of SEA)put(k,X(off+km)-s*u/2,g-s*u*.72+(calm.matches?0:Math.sin(t/600+km)*2),s*u,s*u);
  STOPS.forEach((S,j)=>{if(j===7||(j===0&&L===0&&0))return;const x=X(off+S.at),half=(j===4?1500:j===5?2100:1750)*PX;
   if(x<-900||x>W+900)return;
   // land: New York and San Francisco share one continent
   const R=j===4?X(off+STOPS[5].at)-x+10:half,Lf=half,wet=S.name==='San Francisco'||j===4||j===6;c.fillStyle=S.land;c.beginPath();c.moveTo(x-Lf,g+4);c.bezierCurveTo(x-Lf*.7,g-12*u,x-Lf*.4,g-9*u,x,g-8*u);if(j===4){c.lineTo(x+R,g-8*u)}else c.bezierCurveTo(x+R*.4,g-9*u,x+R*.7,g-12*u,x+R,g+4);c.lineTo(x+R*(j===4?1:.94),g+10*u);c.lineTo(x-Lf*.94,g+10*u);c.fill();
   c.fillStyle='#0000001f';c.fillRect(x-Lf*.94,g+4*u,Lf*.94+R*(j===4?1:.94),6*u);
   if(j===5||j===6){c.fillStyle='#3fa9c6';const v=(j===5?150:92)*u;c.beginPath();c.ellipse(x,g+4*u,v,15*u,0,0,7);c.fill()}
   const by=g-(j===5||j===6?-3:7)*u,k=(H<200?1.05:1.2)*u;
   for(const[jj,n,d,s]of BITS)if(jj===j&&n==='mount-fuji')put(n,x+d*PX-s*u/2,g-s*u*.96,s*u,s*u);
   put(S.art[0],x-190*k,by-200*k,380*k,200*k);
   for(const[jj,n,d,s]of BITS)if(jj===j&&n!=='mount-fuji')put(n,x+d*PX-s*u/2,g-(s*.95+4)*u,s*u,s*u);
   // sign
   const name=S.name==='France'?'Paris':S.name;c.font=`800 ${Math.max(13,14*u)}px Nunito,sans-serif`;c.textAlign='center';const w=c.measureText(name).width+22,hh=Math.max(22,24*u),y=Math.min(H-hh-4,g+13*u);c.fillStyle='#ffffff';c.beginPath();c.roundRect(x-w/2,y,w,hh,hh/2);c.fill();c.fillStyle='#33172b';c.fillText(name,x,y+hh*.7)})}
 if(best>300&&best>dep+500){const x=PX0+(best-cam)*PX;if(x<W+80){c.setLineDash([7,6]);c.beginPath();c.moveTo(x,0);c.lineTo(x,g);c.strokeStyle='#33172b';c.lineWidth=3;c.stroke();c.setLineDash([]);c.textAlign='center';c.font='800 13px Nunito,sans-serif';c.fillStyle='#33172b';c.beginPath();c.roundRect(x-42,g*.55,84,26,13);c.fill();c.fillStyle='#ffc928';c.fillText('Your best',x,g*.55+18)}}
 for(const b of puffs){c.globalAlpha=Math.max(0,b.l)*.85;cir(b.x,b.y,b.r,b.f)}c.globalAlpha=1;
 const s=u*(H<200?.72:.82),home=H>240,up=home?H*.36:H*.4,y=g-up+(up-46*s)*low+(calm.matches?0:Math.sin(t/520)*4*u*(1-low*.7)),hop=mode==='happy'&&!calm.matches?-Math.abs(Math.sin((t-modeAt)/230))*16*u:0,jx=mode==='dizzy'&&!calm.matches?Math.sin(t/38)*4:0;
 c.save();c.translate(PX0+(dep-cam)*PX+jx,y+hop);c.rotate(tilt+(mode==='dizzy'?.13:0));c.scale(s,s);plane(t);c.restore()}

function tick(t){raf=0;if(!W||document.hidden)return;for(const b of puffs){b.x+=b.vx;b.y+=b.vy;b.r+=.25;b.l-=.03}puffs=puffs.filter(b=>b.l>0);if(mode==='happy'&&t-modeAt>1500)mode='idle';draw(t);if(!calm.matches)raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;PX=.15*Math.max(1,Math.min(1.5,H/330));dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;draw(performance.now());kick()};
globalThis.Scene={STOPS,LAP,layer,
 init(el){cv=el;c=cv.getContext('2d');loadArt();const ro=new ResizeObserver(fit);ro.observe(cv);document.addEventListener('visibilitychange',kick);document.fonts?.ready.then(kick);fit()},
 mood(m){mode=m;modeAt=performance.now();kick()},
 best(k){best=k;kick()},
 jump(k){job++;dep=cam=k;puffs=[];tilt=0;low=0;if(mode==='fly')mode='idle';kick()},
 // Out of fuel: glide down to the ground or the sea and stay there until the next jump.
 land(){const id=++job;if(calm.matches){low=1;return kick()}const t0=performance.now();let last=0;const f=()=>{if(id!==job)return;const t=performance.now(),p=Math.min(1,(t-t0)/1900);low=1-(1-p)**2;tilt=.2*Math.sin(p*Math.PI);if(t-last>90&&p<.9){last=t;const u=Math.min(1.5,Math.max(.5,H/330));puffs.push({x:W*.3-30*u,y:ground()-H*.4*(1-low)-40*u,vx:-1.500,vy:-1.500-Math.random(),r:(4+Math.random()*4)*u,l:1,f:'#5b5560'})}if(p<1)setTimeout(f,15);else{tilt=0;low=1}};f();kick()},
 go(k,onStep){const id=++job;if(calm.matches){dep=cam=k;mode='idle';onStep?.(k);kick();return Promise.resolve()}
  return new Promise(done=>{const a=dep,t0=performance.now(),T=Math.min(2600,1000+Math.abs(k-a)*.2);let last=0;mode='fly';const f=()=>{if(id!==job)return done();const t=performance.now(),p=Math.min(1,(t-t0)/T),e=p<.5?2*p*p:1-(-2*p+2)**2/2;dep=a+(k-a)*e;const lead=Math.sin(p*Math.PI)*W*.1/PX;cam=dep-lead;tilt=-.16*Math.sin(p*Math.PI*2)*(p<.5?1:.6);
   if(t-last>45){last=t;const u=Math.min(1.5,Math.max(.5,H/330));puffs.push({x:W*.3+lead*PX-84*u,y:ground()-H*.38,vx:-5-Math.random()*3,vy:(Math.random()-.5)*.8,r:(3+Math.random()*5)*u,l:1,f:'#fff'})}
   onStep?.(dep);if(p<1)setTimeout(f,15);else{tilt=0;cam=dep;mode='happy';modeAt=t;done()}};f();kick()})}};
}
