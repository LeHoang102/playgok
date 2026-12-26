// The blackout: a waterfront city at dusk, a power line above it and Zap the gecko running along the top wire.
// World units: x = megawatts × K, y = 0 at the quay and negative upwards.
{
const ZONES=[
{at:0,name:'Housing estate',c:['#ff9f7a','#ffd3a1','#5cc1b3']},
{at:30,name:'Market street',c:['#f2695c','#ffd166','#4fb7a8','#f7a8b0']},
{at:60,name:'Hospital',c:['#fff1df','#ffe0c2','#f6d0c0']},
{at:100,name:'City centre',c:['#3fa7a0','#f08a6c','#e9d3b4','#2f8791']},
{at:150,name:'Container port',c:['#ef5f4c','#f4b942','#3b9fb0','#e98cab']},
{at:200,name:'Airport',c:['#fff1df','#f7c59a','#4fb7a8']}];
const K=11,END=290,DARK='#123c45',DARK2='#0e323b',calm=matchMedia('(prefers-reduced-motion: reduce)');
let cv,c,W=0,H=0,dpr=1,s=1,cam=0,dep=0,lit=999,mode='idle',modeAt=0,bits=[],raf=0,best=0,shake=0,black=0,blackTo=0,banner='',bannerAt=0,step=0,job=0;
const zone=m=>{let i=0;while(ZONES[i+1]&&m>=ZONES[i+1].at)i++;return i};
let sd=5;const rnd=()=>{sd=Math.imul(sd^sd>>>15,sd|1)+0x6D2B79F5|0;return((sd^sd>>>14)>>>0)/4294967296};

const P=(f,st,lw)=>{if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw||2;c.stroke()}};
const R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const poly=(p,f,st,lw)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();P(f,st,lw)};
const ci=(x,y,r,f,st,lw)=>{c.beginPath();c.arc(x,y,r,0,7);P(f,st,lw)};
const ln=(p,st,lw)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));P(0,st,lw)};

// ---------- the city, laid out once ----------
const city=[],add=(m,t,o={})=>city.push({m,t,k:rnd(),v:rnd(),...o});
[[-26,'hdb',74,92],[-16,'tree'],[-10,'hdb',60,70],[-3,'hdb',52,108],[4,'tree'],[8,'hdb',84,84],[18,'hdb',58,112],[25,'tree'],[28,'play']].forEach(([m,t,w,h])=>add(m,t,{w,h}));
for(let i=0;i<6;i++)add(32+i*4.300,'shop',{w:45,h:46+(i*37%3)*7});add(58,'tree');
[[62,'ward',80,72],[70.500,'er',74,52],[79,'ward',64,98],[86,'tree'],[89,'ward',58,60],[95.500,'tree']].forEach(([m,t,w,h])=>add(m,t,{w,h}));
[[99,'tower',38,104],[103.500,'tower',46,150],[109,'tower',40,122],[114,'dome',84,50],[123,'tower',44,142],[128.500,'tower',36,108],[133,'wheel',100,100],[143,'tower',42,128]].forEach(([m,t,w,h])=>add(m,t,{w,h}));
[[151,'stack'],[157,'crane'],[166,'stack'],[173,'crane'],[182,'stack'],[189,'crane'],[196,'stack']].forEach(([m,t])=>add(m,t));
[[201,'ctrl'],[206,'term'],[226,'plane'],[243,'term'],[262,'ctrl'],[268,'hdb',70,80],[277,'hdb',60,100],[285,'tree']].forEach(([m,t,w,h])=>add(m,t,{w:w||0,h:h||0}));
const far=Array.from({length:60},(_,i)=>[i*46+rnd()*14,26+rnd()*30,30+rnd()*86]);
const hash=(a,b)=>{const q=Math.sin(a*12.9898+b*78.233)*43758.5453;return q-Math.floor(q)};
const GLOW='#fff0b8';
function wins(b,on,x,y,w,h,dx,dy,ww,wh,dark='#2b5a63'){for(let j=0,q=y;q+wh<=y+h;q+=dy,j++)for(let i=0,p=x;p+ww<=x+w;p+=dx,i++)R(p,q,ww,wh,on?(hash(b.m*7+i,j)<.68?GLOW:dark):'#0b2a32')}
const flag=(b,z)=>ZONES[z].c[Math.floor(b.k*ZONES[z].c.length)];
function shade(col){return col==='#fff1df'||col==='#ffe0c2'?'#e9bfa4':'#00000026'}
function build(b,on,t){const z=zone(Math.max(0,b.m)),{w,h}=b,col=on?flag(b,z):DARK,body=(x,y,W2,H2,f=col)=>{R(x,y,W2,H2,f);R(x+W2*.8,y,W2*.2,H2,on?'#0d2f3830':DARK2)};c.save();c.translate(b.m*K,0);
 if(b.t==='tree'){R(-2,-16,4,16,on?'#7a4b36':DARK2);for(const[x,y,r]of[[0,-26,13],[-10,-20,9],[10,-20,9]])ci(x,y,r,on?'#3f9d6d':DARK2);if(on)ci(-4,-30,6,'#69bd83')}
 if(b.t==='hdb'){body(0,-h,w,h-9);R(3,-9,w-6,9,on?'#0f3a42':DARK2);if(on)for(let i=6;i<w-6;i+=12)R(i,-8,5,8,GLOW);R(0,-h-4,w,5,on?'#fff1df':DARK2);R(w*.3,-h-12,w*.22,9,on?'#fff1df':DARK2);for(let y=-h+8;y<-18;y+=12){if(on)R(0,y+8,w*.8,2,'#fff1df')}wins(b,on,5,-h+7,w*.8-8,h-18,10,12,6,6)}
 if(b.t==='play'){ln([[0,0],[8,-22],[16,0]],on?'#ef5f4c':DARK2,3);ln([[8,-20],[26,-2]],on?'#ffd166':DARK2,4)}
 if(b.t==='shop'){body(0,-h,w,h);poly([[-2,-h],[5,-h-13],[w-5,-h-13],[w+2,-h]],on?'#c8503f':DARK2);for(let i=0;i<3;i++){const x=6+i*12.500;c.beginPath();c.roundRect(x,-h+8,8,16,[4,4,0,0]);P(on?(hash(b.m,i)<.8?GLOW:'#2b5a63'):'#0b2a32')}R(2,-20,w-4,20,on?'#ffe3a0':'#0b2a32');if(on){R(8,-9,w-22,9,'#c8503f');for(let i=0;i<5;i++)poly([[i*9,-22],[i*9+9,-22],[i*9+9,-15],[i*9+4.500,-12],[i*9,-15]],i%2?'#fff1df':'#ef5f4c')}else R(0,-22,w,6,DARK2)}
 if(b.t==='ward'){body(0,-h,w,h);wins(b,on,6,-h+10,w*.8-8,h-22,12,14,8,7);R(0,-h-4,w,4,on?'#5cc1b3':DARK2)}
 if(b.t==='er'){body(0,-h,w,h);R(0,-h-4,w,4,on?'#5cc1b3':DARK2);ci(w*.4,-h+20,13,on?'#ef5f4c':'#0b2a32');if(on){R(w*.4-2.500,-h+12,5,16,'#fff');R(w*.4-8,-h+17.500,16,5,'#fff')}R(10,-13,w-20,13,on?GLOW:'#0b2a32')}
 if(b.t==='tower'){if(b.v<.4){poly([[0,0],[0,-h+14],[w*.5,-h],[w,-h+14],[w,0]],col)}else{R(0,-h,w,h,col)}R(w*.78,-h+(b.v<.4?9:0),w*.22,h-(b.v<.4?9:0),on?'#0d2f3838':DARK2);wins(b,on,4,-h+17,w*.76-6,h-24,7,9,4.500,5.500);if(b.v>.7){ln([[w*.4,-h],[w*.4,-h-20]],on?'#fff1df':DARK2,2);if(on)ci(w*.4,-h-21,2.500,'#ef5f4c')}}
 if(b.t==='dome'){c.beginPath();c.arc(w*.28,0,w*.28,Math.PI,0);P(on?'#e9d3b4':DARK);c.beginPath();c.arc(w*.7,0,w*.33,Math.PI,0);P(on?'#f0c08f':DARK2);if(on)for(const[x,r]of[[w*.28,w*.28],[w*.7,w*.33]])for(let a=.4;a<3;a+=.38){c.beginPath();c.moveTo(x,0);c.lineTo(x-Math.cos(a)*r*.93,-Math.sin(a)*r*.93);P(0,'#c8805f',1.300)}}
 if(b.t==='wheel'){const q=calm.matches?0:t/6000;ln([[30,0],[50,-54],[70,0]],on?'#fff1df':DARK2,4);ci(50,-56,43,0,on?'#ef7d64':DARK2,4);for(let i=0;i<12;i++){const a=i*Math.PI/6+(on?q:0),x=50+Math.cos(a)*43,y=-56+Math.sin(a)*43;ln([[50,-56],[x,y]],on?'#ffd3a199':DARK2,1);ci(x,y,4,on?GLOW:DARK)}}
 if(b.t==='stack'){const C=ZONES[4].c;for(let j=0;j<3;j++)for(let i=0;i<3-(j>1?1+(b.k>.5):0);i++){R(i*25,-13*(j+1),24,12,on?C[(i+j*2+Math.floor(b.k*4))%4]:(i+j)%2?DARK:DARK2);if(on)for(let q=3;q<22;q+=4)R(i*25+q,-13*(j+1)+2,1,8,'#0d2f3830')}if(on){ln([[78,0],[78,-52]],'#fff1df',2);ci(78,-54,4,GLOW)}}
 if(b.t==='crane'){const f=on?'#ef5f4c':DARK2;ln([[8,0],[8,-88]],f,5);ln([[46,0],[46,-88]],f,5);ln([[8,-36],[46,-36]],f,4);ln([[8,0],[46,-36]],f,2);ln([[-52,-88],[74,-88]],f,5);ln([[46,-88],[36,-118],[8,-88]],f,3);ln([[36,-118],[-46,-88]],f,1.500);ln([[36,-118],[72,-88]],f,1.500);ln([[-28,-88],[-28,-56]],on?'#fff1df':DARK2,1.500);R(-40,-56,24,12,on?'#3b9fb0':DARK);if(on)for(const x of[-48,-10,30,70])ci(x,-84,2.500,GLOW)}
 if(b.t==='ctrl'){poly([[10,0],[15,-96],[27,-96],[32,0]],on?'#fff1df':DARK);poly([[2,-112],[40,-112],[33,-94],[9,-94]],on?'#ffd166':DARK2);R(5,-117,32,6,on?'#4fb7a8':DARK2);ln([[21,-117],[21,-132]],on?'#fff1df':DARK2,2);if(on)ci(21,-133,3,'#ef5f4c')}
 if(b.t==='term'){c.beginPath();c.moveTo(0,0);c.lineTo(0,-28);c.quadraticCurveTo(92,-74,184,-28);c.lineTo(184,0);c.closePath();P(on?'#f7c59a':DARK);R(8,-24,168,20,on?GLOW:'#0b2a32');for(let i=20;i<176;i+=16)R(i,-24,2,20,on?'#c8805f':DARK2)}
 if(b.t==='plane'){const f=on?'#fff1df':DARK;c.beginPath();c.moveTo(4,-17);c.quadraticCurveTo(60,-34,128,-28);c.quadraticCurveTo(146,-22,128,-14);c.lineTo(30,-12);c.closePath();P(f);poly([[4,-18],[-8,-46],[8,-46],[26,-24]],on?'#ef5f4c':DARK2);poly([[56,-18],[36,-4],[54,-4],[88,-18]],on?'#c9d6d0':DARK2);for(let i=40;i<118;i+=9)ci(i,-23,2,on?'#2b5a63':DARK2);ci(56,-3,3.500,'#0b2a32');ci(116,-3,3.500,'#0b2a32');ln([[116,-14],[116,-4]],f,2)}
 c.restore()}

// ---------- the line ----------
const SP=18,WY=-128,SAG=17,wireY=(m,o=0)=>{const u=((m%SP)+SP)%SP/SP;return WY+o+SAG*4*u*(1-u)};
function pylon(m,on){const x=m*K,f='#0a262d',y=WY;c.save();c.translate(x,0);ln([[-15,0],[-4,y+16],[-3,y-10],[3,y-10],[4,y+16],[15,0]],f,3);for(let i=0,h=0;i<5;i++,h-=22){const a=15-i*2.300,b=15-(i+1)*2.300;ln([[-a,h],[b,h-22]],f,1.500);ln([[a,h],[-b,h-22]],f,1.500)}ln([[-22,y+18],[22,y+18]],f,3);ln([[-16,y],[16,y]],f,3);for(const[p,q]of[[0,y-4]])ci(p,q,3.500,on?'#ff6d4d':'#3b5f66');c.restore()}

function zap(m,t){ // feet on the wire at 0,0, facing right
 c.lineCap=c.lineJoin='round';const run=m==='run',b=calm.matches?0:run?Math.sin(step*.9)*2:Math.sin(t/520)*1.200,G='#a9d94f',D='#5f8f24',L='#e4f3a6',hop=m==='happy'&&!calm.matches?-Math.abs(Math.sin(t/150))*11:0;c.save();c.translate(0,hop);
 const tw=calm.matches?0:Math.sin(t/(run?90:600))*6;c.beginPath();c.moveTo(-22,-15);c.bezierCurveTo(-40,-22,-52,-4,-66,-12+tw);P(0,D,11);c.beginPath();c.moveTo(-22,-15);c.bezierCurveTo(-40,-22,-52,-4,-66,-12+tw);P(0,G,7);
 const leg=(x,p,f)=>{const a=run?Math.sin(step*.9+p)*9:0;c.beginPath();c.moveTo(x,-12);c.quadraticCurveTo(x+a*.4-5,-6,x+a,-1);P(0,D,8);c.beginPath();c.moveTo(x,-12);c.quadraticCurveTo(x+a*.4-5,-6,x+a,-1);P(0,f,4.500);for(const q of[-4,0,4])ci(x+a+q,-.5,2,f)};
 leg(-14,3.140,'#86b838');leg(18,0,'#86b838');
 c.beginPath();c.moveTo(-28,-13+b);c.bezierCurveTo(-24,-30+b,10,-32+b,26,-24+b);c.bezierCurveTo(32,-14+b,18,-5+b,-4,-5+b);c.bezierCurveTo(-18,-5+b,-28,-8+b,-28,-13+b);P(G,D,2.500);c.beginPath();c.ellipse(2,-9+b,20,3.600,0,0,7);P(L);for(const[x,y]of[[-14,-20],[-4,-23],[6,-22]])ci(x,y+b,2.500,'#7fb033');
 leg(-20,0,G);leg(12,3.140,G);
 c.beginPath();c.ellipse(38,-29+b,20,14.500,.06,0,7);P(G,D,2.500);c.beginPath();c.ellipse(42,-22+b,13,5,0,0,7);P(L);
 if(m==='dizzy'){ln([[37,-38+b],[45,-30+b]],'#1b3a2a',2.500);ln([[45,-38+b],[37,-30+b]],'#1b3a2a',2.500)}else if(m==='happy'){c.beginPath();c.arc(42,-32+b,6,3.400,6.100);P(0,'#1b3a2a',2.800)}else if(!calm.matches&&!run&&t%3400<120)ln([[36,-34+b],[48,-34+b]],'#1b3a2a',2.500);else{ci(42,-35+b,7.500,'#fff',D,1.500);ci(44,-34.500+b,4,'#1b3a2a');ci(45.500,-36+b,1.300,'#fff')}
 c.beginPath();c.moveTo(47,-23+b);c.quadraticCurveTo(52,(m==='dizzy'?-27:-19)+b,57,-25+b);P(0,D,2);ci(33,-24+b,3,'#ff9f7a');
 c.beginPath();c.moveTo(18,-39+b);c.bezierCurveTo(17,-60+b,46,-61+b,51,-42+b);c.closePath();P('#ff6d4d','#8f2c1b',2.500);c.beginPath();c.moveTo(28,-54+b);c.quadraticCurveTo(25,-47+b,26,-42+b);P(0,'#ffc0a8',3.500);c.beginPath();c.roundRect(14,-43+b,44,5.500,3);P('#ff8a6c','#8f2c1b',1.800);poly([[37,-55+b],[31,-47+b],[36,-47+b],[33,-41+b],[42,-49+b],[37,-49+b]],'#fff3c4');
 if(m==='dizzy')for(let i=0;i<3;i++){const a=(calm.matches?0:t/300)+i*2.100;ci(34+Math.cos(a)*24,-68+Math.sin(a)*5,3,'#ffe08a')}
 c.restore()}

const gx=()=>W<700?W*.34:W*.4;
function draw(t){c.setTransform(dpr,0,0,dpr,0,0);if(black!==blackTo)black+=Math.sign(blackTo-black)*Math.min(.06,Math.abs(blackTo-black));
 const q=H>460?Math.min(120,H*.16):18*s,g=H-q,b=black;
 const sky=(a,m,e,al)=>{c.globalAlpha=al;const G=c.createLinearGradient(0,0,0,g);G.addColorStop(0,a);G.addColorStop(.55,m);G.addColorStop(1,e);c.fillStyle=G;c.fillRect(0,0,W,g+2)};
 sky('#2c8a92','#f3b78e','#ff8467',1);if(b)sky('#0c2c35','#1f535c','#b8644f',b);c.globalAlpha=1;
 const sx=W*(H>300?.72:.6),sr=Math.max(24,Math.min(70,H*.12));ci(sx,g-Math.min(150*s,H*.42),sr,b>.5?'#e39272':'#fff0c9');
 for(const[x,y,r]of[[.46,.09,1],[.5,.18,.8],[.86,.36,.9]]){c.fillStyle=b>.5?'#2c626b':'#ffd9b8';c.beginPath();c.roundRect(W*x-40*r*s,H*y,86*r*s,9*r*s,9);c.fill();c.beginPath();c.roundRect(W*x-14*r*s,H*y-7*r*s,46*r*s,9*r*s,9);c.fill()}
 c.save();c.translate((Math.random()-.5)*shake,g);c.scale(s,s);const VW=W/s,ox=cam*K-gx()/s;
 c.fillStyle=b>.5?'#1d4c55':'#e08f77';for(const[x,w,h]of far){const X=((x-ox*.3)%2700+2700)%2700-60;if(X<VW)c.fillRect(X,-h,w,h)}
 c.translate(-ox,0);const lo=ox/K-24,hi=(ox+VW)/K+6;
 if(b>.5&&lit>0){const e=Math.min(lit*K,ox+VW+40);if(e>ox){const G=c.createLinearGradient(0,-150,0,0);G.addColorStop(0,'#ffb07a00');G.addColorStop(1,'#ffb07a66');c.fillStyle=G;c.fillRect(ox-20,-150,e-ox+20,150)}}
 for(const o of city)if(o.m>lo&&o.m<hi)build(o,lit>=o.m+(o.w||20)/K*.5||lit>=900,t);
 R(ox-20,-2,VW+40,q/s+4,'#0b2d35');R(ox-20,-3,VW+40,4,'#2b6a70');
 // water with the lights in it
 R(ox-20,5,VW+40,q/s,b>.5?'#0f3d47':'#2a7f87');for(const o of city)if(o.m>lo&&o.m<hi&&o.w&&(lit>=o.m||lit>=900)){c.globalAlpha=.5;for(let i=0;i<4;i++)R(o.m*K+6+i*o.w/4,8+i%2*4,5,Math.min(q/s-10,30+i*13%34),i%2?'#ffd9a0':'#ff9f7a');c.globalAlpha=1}
 // wires
 for(let i=Math.floor(lo/SP);i*SP<hi;i++)pylon(i*SP,lit>=i*SP);
 for(const o of[22,0]){const a=Math.floor(lo),p=[],h=[];for(let m=a;m<=hi+1;m+=1){p.push([m*K,wireY(m,o)]);if(m<=lit)h.push([m*K,wireY(m,o)])}if(lit<hi)h.push([lit*K,wireY(lit,o)]);ln(p,'#0a262d',2.200);if(h.length>1)ln(h,b>.5?'#ffcf6b':'#0a262d',2.400)}
 if(best>5&&best>dep+3){const x=best*K;c.setLineDash([5,5]);ln([[x,0],[x,-170]],'#fff1df',2);c.setLineDash([]);c.font='700 13px Saira,sans-serif';c.textAlign='left';c.fillStyle='#fff1df';c.fillText('Your best',x+6,-160)}
 for(const p of bits){c.globalAlpha=Math.max(0,p.l);ln([[p.x,p.y],[p.x-p.vx*2,p.y-p.vy*2]],p.f,2.200)}c.globalAlpha=1;
 {const y=wireY(dep),y2=wireY(dep+2);c.save();c.translate(dep*K,y);c.rotate(Math.atan2(y2-y,2*K)*.7);if(mode==='run'){const G=c.createRadialGradient(0,-14,4,0,-14,80);G.addColorStop(0,'#ffe9a0aa');G.addColorStop(1,'#ffe9a000');c.fillStyle=G;c.fillRect(-90,-100,180,180)}zap(mode,t);c.restore()}
 c.restore();
 const ba=t-bannerAt;if(banner&&ba<2200){c.globalAlpha=Math.min(1,(2200-ba)/400);c.font=`700 ${H>300?24:17}px Saira,sans-serif`;c.textAlign='center';const w=c.measureText(banner).width+30,y=H>300?H*.1:H-(H>200?48:36);c.beginPath();c.roundRect(W/2-w/2,y,w,H>300?42:30,21);P('#fff1df');c.fillStyle='#0d3b44';c.fillText(banner,W/2,y+(H>300?29:21));c.globalAlpha=1}}
function tick(t){raf=0;if(!W||document.hidden)return;if(shake)shake=Math.max(0,shake-.6);for(const p of bits){p.x+=p.vx;p.y+=p.vy;p.vy+=.25;p.l-=.035}bits=bits.filter(p=>p.l>0);if(mode==='happy'&&t-modeAt>1500)mode='idle';draw(t);if(!calm.matches||black!==blackTo)raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;s=Math.min(1.9,Math.max(.6,Math.min(H/290,W/330)));dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;draw(performance.now());kick()};
globalThis.Scene={ZONES,zone,
 init(el){cv=el;c=cv.getContext('2d');const ro=new ResizeObserver(fit);ro.observe(cv);document.addEventListener('visibilitychange',kick);fit()},
 mood(m){mode=m;modeAt=performance.now();if(m==='dizzy'&&!calm.matches)shake=8;kick()},best(m){best=m;kick()},
 home(){job++;dep=cam=112;lit=999;blackTo=0;mode='idle';banner='';bits=[];kick()},
 jump(m){job++;const was=blackTo;dep=cam=lit=m;blackTo=1;bits=[];mode='idle';if(!was&&!m){banner='Blackout!';bannerAt=performance.now()}kick()},
 go(m,onStep){const id=++job,z0=zone(dep),say=()=>{const z=zone(m);banner=z>z0?`${ZONES[z].name} reached`:'';bannerAt=performance.now()};if(calm.matches){dep=cam=lit=m;mode='idle';say();onStep?.(m);kick();return Promise.resolve()}
  return new Promise(done=>{const a=dep,t0=performance.now(),D=Math.min(1900,600+Math.abs(m-a)*32);mode='run';const f=()=>{if(id!==job)return done();const t=performance.now(),p=Math.min(1,(t-t0)/D),e=p<.5?2*p*p:1-(-2*p+2)**2/2;dep=lit=a+(m-a)*e;cam+=(dep-cam)*.16;if(p===1)cam=dep;step=t/45;const C=['#fff3c4','#ffcf6b','#ff8a6c'];for(let i=0;i<2;i++)bits.push({x:dep*K-10,y:wireY(dep)-2,vx:-1-Math.random()*4,vy:-2.500+Math.random()*3,l:1,f:C[Math.random()*3|0]});
   onStep?.(dep);if(p<1)setTimeout(f,15);else{mode='happy';modeAt=t;say();done()}};f();kick()})}};
}
