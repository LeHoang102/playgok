// The strait: a cable-stayed bridge that grows span by span from the home shore, drawn on one canvas.
{
const ZONES=[
{at:0,name:'Home shore',a:'#7cc9d4',b:'#f6ecd0',sea:'#1f8a92',hill:'#5fa9a4',ui:'#0c4650'},
{at:30,name:'Mangrove shallows',a:'#6cc3cf',b:'#eaf3d2',sea:'#23877a',hill:'#4f9f86',ui:'#0e4a3e'},
{at:60,name:'Fishing grounds',a:'#4fb0dc',b:'#d6eef0',sea:'#1878a0',hill:'#5b9fb8',ui:'#0b3f5c'},
{at:100,name:'Shipping channel',a:'#ee9f5c',b:'#ffe3b0',sea:'#2f7088',hill:'#b9785e',ui:'#5e2a1c'},
{at:150,name:'Open strait',a:'#74386a',b:'#f88f5e',sea:'#50396c',hill:'#8a4468',ui:'#43204a'},
{at:200,name:'City approach',a:'#0f1836',b:'#40548e',sea:'#141f46',hill:'#1d2a58',ui:'#161e46'}];
const LAND=278,PY=[25,75,125,175,225];
let cv,c,W=0,H=0,dpr=1,cam=0,dep=0,set=1,mode='idle',at=0,shake=0,raf=0,best=0,job=0,wheel=0;
// Damage: hurt = open cracks (0-2), top = longest the bridge has been, wreck = where parts fell, bits = pieces falling now, rig = where truck and crane stand.
let hurt=0,top=0,wreck=[],bits=[],rig=0;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const zone=m=>{let i=0;while(ZONES[i+1]&&m>=ZONES[i+1].at)i++;return i};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixc=(a,b,t)=>{a=hex(a);b=hex(b);return'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join()+')'};
const tone=k=>{const i=zone(cam),n=ZONES[i+1];if(!n)return ZONES[i][k];const t=Math.max(0,1-(n.at-cam)/14);return mixc(ZONES[i][k],n[k],t)};
const rnd=n=>{const x=Math.sin(n*127.1)*43758.5453;return x-Math.floor(x)};
const F=(f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2;c.stroke()}};
const poly=(p,f,s,w)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();F(f,s,w)};
const disc=(x,y,r,f,s,w)=>{c.beginPath();c.arc(x,y,r,0,7);F(f,s,w)};
const box=(x,y,w,h,f,r)=>{c.beginPath();c.roundRect(x,y,w,h,r||0);F(f)};
const line=(x1,y1,x2,y2,s,w)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);F(0,s,w)};
const WEAK=14,sag=m=>{if(!hurt||dep<5)return 0;const s=Math.max(0,(m-dep+WEAK)/WEAK);return s*s*hurt*5.5*U()*Math.min(1,dep/20)};
const U=()=>Math.min(1.75,Math.max(.56,Math.min(H/300,W/480)));
const K=()=>6*U(),X=m=>W*.6+(m-cam)*K(),sea=()=>H*.8,deck=()=>sea()-50*U(),night=()=>Math.max(0,Math.min(1,(cam-165)/35));

function sky(){const g=c.createLinearGradient(0,0,0,sea());g.addColorStop(0,tone('a'));g.addColorStop(1,tone('b'));c.fillStyle=g;c.fillRect(0,0,W,H);
 const n=night(),u=U();if(n){c.fillStyle='#fff';for(let i=0;i<60;i++){c.globalAlpha=n*(.3+rnd(i)*.7);c.fillRect(rnd(i+9)*W,rnd(i+50)*sea()*.7,1.8,1.800)}c.globalAlpha=1}
 const p=Math.min(1,cam/195),sx=W*(.82-.12*p),sy=H*(.2+.62*p*p);if(p<1)disc(sx,sy,26*u,p>.5?'#fff0b8':'#fffbe0');
 if(n){c.globalAlpha=n;disc(W*.56,H*.2,17*u,'#fdf6dc');disc(W*.56+7*u,H*.2-4*u,15*u,tone('a'));c.globalAlpha=1}
 c.fillStyle=n?'#ffffff18':'#ffffffb0';for(let i=0;i<5;i++){let x=((rnd(i+3)*1.4*W-cam*u*(.5+rnd(i)))%(W*1.4)+W*1.4)%(W*1.4)-W*.2,y=H*(.12+rnd(i+20)*.24),r=(.6+rnd(i+7)*.6)*u;c.beginPath();c.ellipse(x,y,44*r,8*r,0,0,7);c.ellipse(x-8*r,y-7*r,20*r,12*r,0,0,7);c.ellipse(x+15*r,y-4*r,15*r,8*r,0,0,7);c.fill()}
 // two rows of hills, slower than the bridge
 for(const[sp,h,al]of[[.12,46,.45],[.25,28,1]]){c.globalAlpha=al;c.fillStyle=tone('hill');c.beginPath();c.moveTo(0,sea());for(let x=0;x<=W+12;x+=12){const q=(x/u+cam*6*sp)*.011+sp*40;c.lineTo(x,sea()-(h*(.55+.3*Math.sin(q)+.22*Math.sin(q*2.3+1)))*u)}c.lineTo(W+12,sea());c.fill()}c.globalAlpha=1}
function city(){const u=U(),n=night(),x0=X(LAND);if(x0>W+260*u)return;for(let i=0;i<16;i++){const w=(20+rnd(i+31)*18)*u,h=(50+rnd(i+77)*120)*u,x=x0+i*27*u-30*u,y=sea()-h;box(x,y,w,h+4,i%3?'#26376e':'#314685');c.fillStyle='#ffd98a';for(let a=0;a<(w/u-6)/7;a++)for(let b=0;b<h/u/9-2;b++)if(rnd(i*91+a*7+b*13)<.5){c.globalAlpha=.35+.65*n;c.fillRect(x+(4+a*7)*u,y+(6+b*9)*u,3.5*u,4.5*u)}c.globalAlpha=1}}
function waves(t){const y=sea(),u=U();c.fillStyle=tone('sea');c.fillRect(0,y,W,H-y);c.lineCap='round';for(let r=0;r<5;r++){const yy=y+(7+r*13)*u;if(yy>H)break;c.strokeStyle='#ffffff'+['40','34','2a','20','18'][r];c.lineWidth=2.200*u;const g=74*u,off=(cam*K()*(.8+r*.12)+(calm.matches?0:t*.008*(r+1)))%g;for(let x=-g-off+(r%2)*30*u;x<W+g;x+=g){c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(x+10*u,yy-4*u,x+22*u,yy);c.stroke()}}}

const floats=[{m:36,t:'man'},{m:42,t:'man'},{m:50,t:'man'},{m:58,t:'man'},{m:70,t:'boat'},{m:86,t:'farm'},{m:126,t:'ship'},{m:160,t:'buoy'},{m:187,t:'buoy'},{m:204,t:'boat'}];
function thing(f,t){const u=U(),x=X(f.m);if(x<-170*u||x>W+170*u)return;c.save();c.translate(x,sea()+(f.t==='man'?0:5*u)+(calm.matches||f.t==='man'||f.t==='farm'?0:Math.sin(t/700+f.m)*1.5));c.scale(u,u);
 if(f.t==='man'){c.lineCap='round';for(const d of[-15,-8,0,8,15]){c.beginPath();c.moveTo(0,-19);c.quadraticCurveTo(d,-14,d*1.1,3);F(0,'#5a3d2c',2.600)}for(const[a,b,r,q]of[[-12,-26,12,'#1f7a4c'],[12,-26,12,'#1f7a4c'],[0,-33,15,'#2f9a5d'],[-5,-38,8,'#55b877']])disc(a,b,r,q)}
 if(f.t==='boat'){poly([[-26,-9],[28,-9],[20,4],[-20,4]],'#d93a20');c.fillStyle='#fff';c.fillRect(-23,-9,49,3);box(-14,-22,18,14,'#fff6e0',2);box(-10,-19,9,6,'#2c6b86');line(12,-9,12,-32,'#5a3d2c',2.5);line(12,-30,30,-14,'#5a3d2c',1.5)}
 if(f.t==='farm'){for(let i=-42;i<=42;i+=14)line(i,-16,i,6,'#6d4a33',3);box(-48,-18,96,5,'#94694a');box(-26,-36,30,19,'#e9c58c');poly([[-31,-35],[-11,-47],[9,-35]],'#a5452f');box(-20,-30,8,13,'#5a3d2c')}
 if(f.t==='ship'||f.t==='ship2'){const g=f.t==='ship2'?-1:1;c.scale(g,1);poly([[-92,-13],[92,-13],[78,9],[-84,9]],'#26323c');poly([[-86,3],[82,3],[78,9],[-84,9]],'#a5301f');box(-82,-34,24,22,'#f5efe2',2);box(-79,-30,18,5,'#2c6b86');const q=['#2f8f9d','#d9a441','#c9512f','#5f7fae','#e9e1d0'];for(let i=0;i<8;i++)for(let j=0;j<(i===7?1:2);j++)box(-50+i*16,-23-j*9,15,9,q[(i*3+j*2+(g<0?1:0))%5])}
 if(f.t==='buoy'){poly([[-9,0],[9,0],[4,-20],[-4,-20]],'#d93a20');box(-13,-2,26,6,'#7d2413',3);disc(0,-24,4,'#ffe27a')}
 c.restore()}

function shore(){const u=U(),x=X(3),y=sea(),d=deck();if(x<-10)return;poly([[-20,d+7*u],[x-10*u,d+7*u],[x+3*u,d+20*u],[x+12*u,y+3*u],[x+34*u,H+5],[-20,H+5]],'#b78a5c');poly([[-20,d+30*u],[x+2*u,d+34*u],[x+10*u,y],[x+34*u,H+5],[-20,H+5]],'#96683f');poly([[-20,d+2*u],[x-8*u,d+2*u],[x-6*u,d+13*u],[-20,d+13*u]],'#3f9a5f');
 // site office and flag
 const o=x-150*u;box(o,d-26*u,58*u,28*u,'#f7f3e8',2*u);box(o,d-30*u,58*u,6*u,'#d93a20',2*u);for(let i=0;i<2;i++)box(o+(7+i*16)*u,d-19*u,11*u,9*u,'#2c6b86');box(o+42*u,d-19*u,10*u,21*u,'#5a3d2c');
 for(const[a,k]of[[-200,1],[-78,.8]]){box(x+a*u-2.500*u,d-22*u*k,5*u,24*u*k,'#6d4a33');disc(x+a*u,d-34*u*k,16*u*k,'#2f8f57');disc(x+(a-9)*u,d-27*u*k,11*u*k,'#267a49')}}
function pylon(m,ghost){const u=U(),x=X(m),d=deck(),y=sea(),h=104*u;if(x<-160*u||x>W+160*u)return;
 if(ghost&&m<=top+7){poly([[x-15*u,y+8*u],[x+15*u,y+8*u],[x+12*u,y-6*u],[x-12*u,y-6*u]],'#d8d0c2');poly([[x-10*u,y-5*u],[x-7*u,d+4*u],[x-3*u,d+12*u],[x+1*u,d-3*u],[x+4*u,d+9*u],[x+7*u,d+2*u],[x+10*u,y-5*u]],'#b0301a');for(const k of[-5,0,5])line(x+k*u,d+8*u,x+(k*1.7)*u,d-9*u,'#5a3d2c',1.3*u);return}
 if(ghost){c.save();c.setLineDash([5*u,5*u]);c.strokeStyle='#ffffffb0';c.lineWidth=1.5;c.beginPath();c.moveTo(x-10*u,y);c.lineTo(x-4*u,d-h);c.lineTo(x+4*u,d-h);c.lineTo(x+10*u,y);c.stroke();c.restore();return}
 for(let i=1;i<=7;i++)for(const s of[-1,1]){const q=m+s*i*3.2;if(q>dep+.01||q<3)continue;const y0=d-h+(8+i*4)*u;if(s>0&&hurt&&q>dep-3.4*hurt){c.beginPath();c.moveTo(x,y0);c.quadraticCurveTo(x+(8+i*2)*u,y0+20*u,x+(5+i*3)*u,y0+(34+i*3)*u);F(0,night()>.5?'#ffb7a0':'#fff4e8',1.6*u);continue}line(x,y0,X(q),d+sag(q),night()>.5?'#ffb7a0':'#fff4e8',1.6*u)}
 poly([[x-15*u,y+8*u],[x+15*u,y+8*u],[x+12*u,y-6*u],[x-12*u,y-6*u]],'#d8d0c2');poly([[x-10*u,y-5*u],[x-4*u,d-h],[x+4*u,d-h],[x+10*u,y-5*u]],'#e2482c');poly([[x+1*u,y-5*u],[x+1*u,d-h],[x+4*u,d-h],[x+10*u,y-5*u]],'#b0301a');disc(x,d-h-3*u,2.6*u,'#ffe27a')}
function damage(t,y,tip){ // cracks through the deck, crumbs, and a warning sign over the weak part
 const u=U(),n=Math.max(.85,u);if(tip<5)return;
 for(const[g,k]of[[3.2,1],[6.6,1],[9.4,2],[12,2]]){const m=tip-g;if(k>hurt||m<1)continue;const x=X(m),e=y+sag(m);c.lineJoin='round';c.beginPath();c.moveTo(x-1*n,e-1);c.lineTo(x+2.500*n,e+3.500*u);c.lineTo(x-2*n,e+6.500*u);c.lineTo(x+1.500*n,e+12*u);F(0,'#1a0f0c',2.600*n);c.beginPath();c.moveTo(x+2.500*n,e+3.500*u);c.lineTo(x+7*n,e+6*u);F(0,'#1a0f0c',1.500*n)}
 if(!calm.matches)for(let i=0;i<hurt*3;i++){const p=(t/900+i*.37)%1,m=tip-3.2-(i%hurt)*3.4;c.globalAlpha=1-p;box(X(m)+(rnd(i)*8-4)*u,y+sag(m)+12*u+p*p*46*u,3*u,3*u,'#8f7a6a')}c.globalAlpha=1;
 const x=X(tip)+4*n,e=y+sag(tip)-46*u-10*n+(calm.matches?0:Math.sin(t/260)*2);poly([[x,e-13*n],[x+14*n,e+11*n],[x-14*n,e+11*n]],hurt>1?'#ff5a3c':'#ffcf3f','#1a282e',2.500*n);box(x-1.600*n,e-5*n,3.200*n,8*n,'#1a282e',1);box(x-1.600*n,e+5*n,3.200*n,3.200*n,'#1a282e',1)}
function rubble(m){const u=U(),x=X(m),y=sea();if(x<-60*u||x>W+60*u||m<7)return;c.save();c.beginPath();c.rect(x-60*u,y-60*u,120*u,66*u);c.clip();for(const[dx,a,w]of[[-16,-.7,30],[8,.5,34],[26,-1.1,20]]){c.save();c.translate(x+dx*u,y+4*u);c.rotate(a);box(-w/2*u,-6*u,w*u,4*u,'#d8d0c2');box(-w/2*u,-2*u,w*u,7*u,'#a3341f');c.restore()}c.restore()}
function pieces(){const u=U(),y=sea();for(const b of bits){if(b.wait>0)continue;c.save();if(b.splash){const p=b.splash;c.globalAlpha=1-p;for(let i=0;i<5;i++){const a=-.5-i*.53;disc(b.x+Math.cos(a)*26*u*p,y+Math.sin(a)*(60*p-52*p*p)*u,(4-p*2)*u,'#eafaff')}c.beginPath();c.ellipse(b.x,y+3*u,(8+30*p)*u,(2+5*p)*u,0,0,7);F(0,'#eafaff',2*u)}else{c.translate(b.x,b.y);c.rotate(b.a);box(-b.w/2,0,b.w,4*u,'#f4eee0');box(-b.w/2,4*u,b.w,6*u,'#c23a20');box(-b.w/2,9*u,b.w,2*u,'#8f2413')}c.restore()}}
function stepBits(){const u=U();for(const b of bits){if(b.wait>0){b.wait--;continue}if(b.splash){b.splash+=.035;continue}b.vy+=.32*u;b.y+=b.vy;b.x+=b.vx;b.a+=b.va;if(b.y>sea())b.splash=.01}bits=bits.filter(b=>!(b.splash>=1))}
function road(t){const u=U(),y=deck(),a=Math.max(-5,X(-60)),L=2.5;
 // planned line ahead
 c.save();c.setLineDash([5*u,5*u]);c.strokeStyle='#ffffffb0';c.lineWidth=1.5;c.beginPath();c.moveTo(X(dep),y);c.lineTo(X(LAND),y);c.moveTo(X(dep),y+8*u);c.lineTo(X(LAND),y+8*u);c.stroke();c.restore();
 const seg=(x1,x2,yy)=>{box(x1,yy,x2-x1+.6,4*u,'#f4eee0');box(x1,yy+4*u,x2-x1+.6,6*u,'#c23a20');box(x1,yy+9*u,x2-x1+.6,2*u,'#8f2413')};
 const solid=set>=1?dep:Math.max(0,dep-9+9*set);const weak=hurt&&set>=1?Math.max(0,solid-WEAK):solid;seg(a,X(weak),y);for(let m=weak;m<solid-.01;m+=.5)seg(X(m),X(Math.min(solid,m+.5)),y+sag(m));
 for(let m=solid;m<dep-.01;m+=L){const p=Math.min(1,(dep-m)/9+set),e=Math.min(L,dep-m);seg(X(m)+1,X(m+e)-1,y-(1-p)*(1-p)*70*u);if(p<1)line(X(m+e/2),y-(1-p)*(1-p)*70*u,X(m+e/2),y-78*u,'#3b3b3b',1.2*u)}
 for(let m=Math.max(0,Math.floor(cam-W/K())),z=m+W/K()*1.6;m<Math.min(z,solid);m+=4){line(X(m),y+sag(m),X(m),y+sag(m)-5*u,'#f4eee0',1.4*u);if(m%12===0&&night()>.2){line(X(m),y,X(m),y-15*u,'#d8d0c2',1.5*u);disc(X(m)+3*u,y-15*u,2.4*u,'#ffe9a0');c.globalAlpha=.2*night();disc(X(m)+3*u,y-14*u,9*u,'#ffe9a0');c.globalAlpha=1}}
 line(Math.max(a,X(0)),y-5*u,X(weak),y-5*u,'#f4eee0',1.4*u);if(hurt)damage(t,y,solid);
 if(top>dep+2&&dep>1){const x=X(dep),e=y+sag(dep);poly([[x-1,e],[x+5*u,e+1*u],[x+2*u,e+4*u],[x+7*u,e+7*u],[x-1,e+11*u]],'#8f2413');for(const k of[2,5,8])line(x,e+k*u,x+(9+k%3*2)*u,e+(k+4)*u,'#4a3a33',1.3*u)}
 for(let m=Math.max(0,Math.floor((cam-W/K())/10)*10);m<LAND&&X(m)<W;m+=10)if(m%50===0&&m){c.font=`700 ${Math.max(12,12*u)}px "Barlow Condensed",sans-serif`;c.textAlign='center';c.lineJoin='round';c.lineWidth=4;c.strokeStyle='#10242bcc';c.strokeText(m+' m',X(m),y+24*u);c.fillStyle='#fff';c.fillText(m+' m',X(m),y+24*u)}
 // erection crane at the tip
 c.save();const lean=sag(rig);c.translate(X(rig)-4*u,y+lean);c.rotate(lean/(60*u));c.translate(-X(rig)+4*u,-y);const x=X(rig)-4*u,k='#f4b400';line(x-10*u,y,x-10*u,y-28*u,k,3*u);line(x-2*u,y,x-10*u,y-28*u,k,2.500*u);line(x-24*u,y-2*u,x-10*u,y-28*u,k,2*u);line(x-14*u,y-28*u,x+22*u,y-34*u,k,3*u);line(x+20*u,y-34*u,x+20*u,y-(mode==='bad'?12:18)*u,'#333',1.5*u);box(x+17*u,y-(mode==='bad'?13:19)*u,6*u,4*u,'#333',1);c.restore()}
function mixer(t){ // the site truck, wheels at 0,0, facing right
 const u=Math.max(.72,U()*.95),go=mode==='go',hop=mode==='good'&&!calm.matches?-Math.abs(Math.sin((t-at)/130))*6:go?Math.sin(t/40)*.8:0;c.save();c.translate(X(rig)-68*U()-10*u,deck()+hop+sag(rig-11));c.scale(u,u);
 c.fillStyle='#00000030';c.fillRect(-34,-1.500-hop,70,2.500);box(-34,-14,66,6,'#33393f',2);
 c.save();c.translate(-10,-27);c.rotate(-.16);c.beginPath();c.moveTo(-23,-6);c.quadraticCurveTo(-6,-20,18,-8);c.lineTo(18,8);c.quadraticCurveTo(-6,19,-23,7);c.closePath();F('#f6f1e4');c.save();c.clip();const s=calm.matches?0:(t/(go?14:70))%22;for(let i=-3;i<4;i++)poly([[-30+i*22+s,-20],[-20+i*22+s,-20],[-6+i*22+s,20],[-16+i*22+s,20]],'#d93a20');c.fillStyle='#0000001c';c.fillRect(-30,4,60,20);c.restore();c.beginPath();c.moveTo(-23,-6);c.quadraticCurveTo(-6,-20,18,-8);c.lineTo(18,8);c.quadraticCurveTo(-6,19,-23,7);c.closePath();F(0,'#33393f',1.800);c.restore();
 poly([[-35,-30],[-28,-34],[-31,-16],[-38,-14]],'#33393f');
 c.beginPath();c.moveTo(12,-9);c.lineTo(12,-36);c.lineTo(26,-36);c.quadraticCurveTo(34,-34,36,-21);c.lineTo(36,-9);c.closePath();F('#f4b400','#33393f',1.800);poly([[18,-32],[26,-32],[31,-21],[18,-21]],'#bfeaf0');disc(23,-24,3.500,'#e8b48c');poly([[18.500,-25],[27.500,-25],[26,-29],[20,-29]],'#fff');box(33,-15,5,4,mode==='bad'?'#ff5a3c':'#fff6c0',1);
 if(mode==='bad'&&(calm.matches||t%400<220)){disc(20,-39,3.500,'#ff5a3c');c.globalAlpha=.3;disc(20,-39,10,'#ff5a3c');c.globalAlpha=1}else disc(20,-38.500,2.500,'#e87a1c');
 for(const x of[-24,-8,24]){disc(x,-6,6.500,'#23282d');disc(x,-6,2.800,'#cfd6da');c.save();c.translate(x,-6);c.rotate(wheel);line(-2.500,0,2.500,0,'#23282d',1.300);c.restore()}c.restore()}
function draw(t){c.setTransform(dpr,0,0,dpr,0,0);if(shake)c.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);sky();city();waves(t);for(const f of floats)thing(f,t);for(const m of PY)pylon(m,m>dep+(m<=top+7?13:7));for(const m of wreck)rubble(m);shore();road(t);pieces();mixer(t);
 if(best>5&&best>dep+6&&X(best)<W){const u=U(),x=X(best),y=deck();line(x,y,x,y-46*u,'#fff',2);poly([[x,y-46*u],[x+26*u,y-38*u],[x,y-30*u]],'#f4b400')}}
function tick(t){raf=0;if(!W||document.hidden)return;if(shake)shake=Math.max(0,shake-.5);stepBits();if(mode==='good'&&t-at>1300)mode='idle';draw(t);if(!calm.matches)raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;draw(performance.now());kick()};
globalThis.Scene={ZONES,zone,
 init(el){cv=el;c=cv.getContext('2d');const ro=new ResizeObserver(fit);ro.observe(cv);document.addEventListener('visibilitychange',kick);document.fonts?.ready.then(kick);fit()},
 mood(m){mode=m;at=performance.now();if(m==='bad'&&!calm.matches)shake=7;kick()},
 best(m){best=m;kick()},
 // d: the damage to show, from the current game. Left out, the bridge is sound.
 jump(m,d){job++;dep=cam=rig=m;bits=[];hurt=d?.hurt||0;top=Math.max(m,d?.top||0);wreck=d?.wreck||[];set=1;mode='idle';kick()},
 go(m,onStep,d){const id=++job;hurt=d?.hurt||0;top=Math.max(top,m);if(calm.matches){dep=cam=rig=m;set=1;mode='idle';onStep?.(m);kick();return Promise.resolve()}
  return new Promise(done=>{const a=dep,t0=performance.now(),D=Math.min(2300,800+Math.abs(m-a)*38);mode='go';const f=()=>{if(id!==job)return done();const p=Math.min(1,(performance.now()-t0)/D),q=Math.min(1,p/.82),e=q<.5?2*q*q:1-(-2*q+2)**2/2,o=dep;dep=a+(m-a)*e;rig=dep;set=Math.max(0,(p-.78)/.22);cam+=(dep-cam)*.2;if(p===1){cam=dep;set=1}wheel+=(dep-o)*1.2;onStep?.(dep);if(p<1)setTimeout(f,15);else{mode='good';at=performance.now();done()}};f();kick()})},
 // A wrong answer: the truck and crane back away, then the end of the deck breaks off piece by piece down to m.
 lose(m,d){const id=++job;const a=dep;top=Math.max(top,a);set=1;if(calm.matches||a<=m){dep=cam=rig=m;hurt=d.hurt;wreck=d.wreck;mode='bad';at=performance.now();kick();return Promise.resolve()}
  const big=d.fell;hurt=big?2:Math.max(hurt,1);mode='bad';at=performance.now();shake=big?14:7;const t0=at,L=2.5,D=big?1500:800;let cut=a;
  return new Promise(done=>{const f=()=>{if(id!==job)return done();const t=performance.now()-t0,u=U();rig=a+(m-a)*Math.min(1,t/320);
    while(cut>m+.01&&t>300+(a-cut)/L*(big?95:120)){const n=Math.max(m,cut-L);if(n>4&&bits.length<40)bits.push({x:X((n+cut)/2),y:deck()+sag((n+cut)/2),w:(cut-n)*K(),vx:(Math.random()-.4)*1.2*u,vy:0,a:0,va:(Math.random()-.4)*.09,wait:0});cut=n;dep=cut;if(big)shake=10}
    cam+=(dep-cam)*.1;if(t<D)setTimeout(f,15);else{dep=cam=rig=m;hurt=d.hurt;wreck=d.wreck;mode='idle';done()}};f();kick()})}};
}
