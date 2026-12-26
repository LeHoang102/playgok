// The site: a skyline, a tower crane and a tower whose floors run through building history, drawn on one canvas.
{
const LAYERS=[
{at:0,name:'Ancient temple',sky:['#f58f78','#ffe2b8'],ui:'#7a1f45'},
{at:6,name:'Medieval cathedral',sky:['#6fc6de','#ffe6cf'],ui:'#5d2468'},
{at:13,name:'Renaissance palace',sky:['#3fa9d8','#d2eff2'],ui:'#2a4388'},
{at:21,name:'Modernist slab',sky:['#2a7cc8','#a6dcf0'],ui:'#17557f'},
{at:30,name:'High-tech tower',sky:['#4a3a9c','#f5899c'],ui:'#4a2a80'},
{at:40,name:'Garden in the sky',sky:['#130d36','#4d2b7c'],ui:'#1c1545'}];
const FH=34,FW=170,SHOW=[0,0,1,1,2,2,3,3,4,4,5];
let cv,c,W=0,H=0,dpr=1,cam=0,dep=0,home=true,mode='idle',modeAt=0,drop=null,dust=[],shake=0,raf=0,best=0,job=0;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const layer=m=>{let i=0;while(LAYERS[i+1]&&m>=LAYERS[i+1].at)i++;return i};
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,t)=>{a=hex(a);b=hex(b);return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t))})`};
const P=(f,s,lw)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||2;c.stroke()}};
const cir=(x,y,r,f,s,lw)=>{c.beginPath();c.arc(x,y,r,0,7);P(f,s,lw)};
const shape=(pts,f,s,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();P(f,s,lw)};
const scaleFill=(x0,x1,y0,y1,r)=>{let k=0;for(let x=x0;x<=x1;x+=r*.95,k++)for(let y=y0+(k%2)*r*.8;y<=y1;y+=r*1.6){c.beginPath();c.ellipse(x,y,r*1.15,r*.95,0,0,7);P(y<(y0+y1)/2-6?'#d98a4b':'#b9652f','#7d3d1c',1.6)}};

function gok(m,t){ // feet at 0,0, facing right
 c.lineJoin=c.lineCap='round';
 const bob=calm.matches?0:Math.sin(t/480)*1.6,hop=m==='happy'&&!calm.matches?-Math.abs(Math.sin(t/140))*14:0;c.save();c.translate(0,hop);
 for(const x of[-22,16]){c.beginPath();c.roundRect(x-8,-14,17,14,6);P('#a85a2b','#7d3d1c',2);for(let i=0;i<3;i++)shape([[x-7+i*6,-3],[x-2+i*6,-3],[x-3+i*6,3]],'#fff3dc')}
 const tail=()=>{c.beginPath();c.moveTo(-26,-34);c.bezierCurveTo(-56,-36,-74,-20,-84,-3);c.bezierCurveTo(-64,-1,-46,-4,-26,-6);c.closePath()};tail();c.save();P('#b9652f');c.clip();scaleFill(-84,-20,-36,0,8);c.restore();tail();P(0,'#7d3d1c',2.5);
 const body=()=>{c.beginPath();c.moveTo(-36,-8);c.bezierCurveTo(-48,-56+bob,6,-74+bob,30,-44+bob);c.bezierCurveTo(40,-28,38,-12,34,-7);c.closePath()};body();c.save();P('#b9652f');c.clip();scaleFill(-46,36,-66+bob,-14,10);c.beginPath();c.ellipse(4,-2,40,10,0,0,7);P('#f3c993');c.restore();body();P(0,'#7d3d1c',2.5);
 c.save();c.translate(0,bob);
 c.beginPath();c.moveTo(20,-44);c.bezierCurveTo(38,-58,54,-44,70,-28);c.bezierCurveTo(75,-22,70,-17,62,-18);c.bezierCurveTo(48,-14,30,-12,22,-20);c.closePath();P('#f3c993','#7d3d1c',2.5);
 cir(70,-24,3.4,'#4a2033');cir(38,-23,4.5,'#f0927a');
 if(m==='dizzy'){c.beginPath();c.moveTo(41,-39);c.lineTo(50,-30);c.moveTo(50,-39);c.lineTo(41,-30);P(0,'#4a2033',2.8)}
 else if(m==='happy'){c.beginPath();c.arc(46,-32,6,Math.PI*1.05,Math.PI*1.95);P(0,'#4a2033',3)}
 else{const bl=!calm.matches&&t%3600<130;if(bl){c.beginPath();c.moveTo(40,-34);c.lineTo(52,-34);P(0,'#4a2033',2.6)}else{cir(46,-34,7,'#fff','#7d3d1c',1.4);cir(48,-33.5,3.8,'#2b1420');cir(49.4,-35.2,1.3,'#fff')}}
 cir(46,-34,10.5,0,'#2a1020',3.4);c.beginPath();c.moveTo(36,-36);c.lineTo(20,-42);P(0,'#2a1020',3); // round glasses
 c.beginPath();c.moveTo(56,-21);c.quadraticCurveTo(60,m==='dizzy'?-24:-17,65,-21);P(0,'#7d3d1c',2);
 c.beginPath();c.moveTo(16,-44);c.bezierCurveTo(16,-72,50,-74,56,-46);c.closePath();P('#ffc928','#8a5a00',2.5);c.beginPath();c.moveTo(27,-64);c.quadraticCurveTo(24,-54,25,-46);P(0,'#fff0b0',4);
 c.beginPath();c.roundRect(12,-48,52,7,4);P('#ffb400','#8a5a00',2);cir(53,-57,6.5,'#fffbe2','#8a5a00',2);
 if(m==='dizzy')for(let i=0;i<3;i++){const a=(calm.matches?0:t/300)+i*2.1;cir(36+Math.cos(a)*26,-80+Math.sin(a)*6,3.4,'#ffe27a')}
 c.restore();c.restore()}


const box=(x,y,w,h,f,s,lw)=>{c.beginPath();c.rect(x,y,w,h);P(f,s,lw)};
const INK='#2a1020';
const arch=(x,b,w,h,pointed)=>{c.beginPath();c.moveTo(x,b);c.lineTo(x,b-h+w/2);if(pointed){c.quadraticCurveTo(x+w*.1,b-h+w*.1,x+w/2,b-h-2);c.quadraticCurveTo(x+w*.9,b-h+w*.1,x+w,b-h+w/2)}else c.arc(x+w/2,b-h+w/2,w/2,Math.PI,0);c.lineTo(x+w,b);c.closePath()};
// one floor, FW wide and FH high, with its top left corner at 0,0
const FLOOR=[
()=>{box(0,0,FW,FH,'#5b2b33');for(let i=0;i<7;i++){box(5+i*24.5,9,15,FH-13,'#f6e0b8',INK,1.5);c.fillStyle='#d9b57c';c.fillRect(14+i*24.5,10,5,FH-15)}box(-5,0,FW+10,8,'#f6e0b8',INK,1.8);box(-3,FH-5,FW+6,5,'#e6c892',INK,1.5)},
i=>{box(0,0,FW,FH,'#b9aebb',INK,1.8);for(let q=0;q<6;q++){arch(9+q*26.5,FH-3,19,27,1);P(['#e2457e','#3fa9d8','#ffd23f'][(q+i)%3],INK,1.6);c.beginPath();c.moveTo(18.5+q*26.5,5);c.lineTo(18.5+q*26.5,FH-3);P(0,INK,1.3)}for(const x of[-5,FW-3])box(x,0,8,FH,'#9b8fa0',INK,1.5)},
()=>{box(0,0,FW,FH,'#f0a868',INK,1.8);for(let q=0;q<5;q++){box(13+q*31.5,11,18,20,'#fff3dc',INK,1.3);box(17+q*31.5,14,10,17,'#3d5a86');q%2?shape([[11+q*31.5,11],[22+q*31.5,4],[33+q*31.5,11]],'#fff3dc',INK,1.3):(c.beginPath(),c.arc(22+q*31.5,11,10,Math.PI,0),c.closePath(),P('#fff3dc',INK,1.3))}box(-6,-1,FW+12,5,'#fff3dc',INK,1.5)},
()=>{box(0,0,FW,FH,'#fff',INK,1.8);box(5,9,FW-10,15,'#6cc3e0',INK,1.5);for(let q=1;q<8;q++)box(5+q*20,9,1.5,15,INK);c.fillStyle='#ffffff80';shape([[20,23],[34,10],[44,10],[30,23]],'#ffffff70');box(0,FH-4,FW,4,'#d9d3dc')},
i=>{box(0,0,FW,FH,'#bfe4f0',INK,1.8);for(let q=0;q<4;q++){c.beginPath();c.moveTo(8+q*38.5,3);c.lineTo(46+q*38.5,FH-3);c.moveTo(46+q*38.5,3);c.lineTo(8+q*38.5,FH-3);P(0,'#6d6378',3)}for(let q=0;q<5;q++)box(5+q*38.5,0,6,FH,'#8d8398',INK,1.3);box(-12,0,9,FH,'#e2457e',INK,1.5);box(FW+3,0,9,FH,'#ffd23f',INK,1.5);box(-4,0,FW+8,4,'#6d6378')},
i=>{box(6,0,FW-12,FH,'#3f7d96',INK,1.5);for(let q=0;q<6;q++)box(14+q*25,9,17,18,'#ffe9a0');box(-10,FH-6,FW+20,6,'#fff',INK,1.6);for(let q=0;q<13;q++)cir(-4+q*15,FH-10-(q*7+i*5)%5,7.5,(q+i)%3?'#4fae6b':'#8fd08f')}];

const k=()=>home?Math.min(1.25,Math.max(.42,(H-64)/(SHOW.length*FH+66))):Math.min(1.25,Math.max(.6,H/330));
const cx=()=>home?(W<700?W*.67:W*.6):W/2;
const gy=()=>home?H-22:H*(.8-.14*Math.min(1,cam/2))+cam*FH*k();
function sky(){const L=home?1:layer(cam),n=LAYERS[Math.min(5,L+1)],a=LAYERS[L],t=home?0:Math.min(1,Math.max(0,(cam-a.at)/((n.at-a.at)||1)));const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,mixc(a.sky[0],n.sky[0],t));g.addColorStop(1,mixc(a.sky[1],n.sky[1],t));c.fillStyle=g;c.fillRect(0,0,W,H);
 const night=home?0:Math.min(1,Math.max(0,(cam-32)/9));if(night){c.fillStyle='#fff';for(let i=0;i<60;i++){c.globalAlpha=night*(.4+(i%5)*.15);const s=1+i%3*.7;c.fillRect((i*97.3)%W,(i*61.7)%H,s,s)}c.globalAlpha=1}
 const sy=H*.3;cir(W*(home?.12:.27),home?H*.62:sy+night*10,home?24:20,night>.5?'#fff6d8':'#fff3b0');
 const s=Math.max(.7,Math.min(1.3,W/600));for(let i=0;i<16;i++){const y=gy()*.6+H*.05-i*H*.42-(home?H*.35:0),x=((i*.37+.08)%1)*W;if(y<-30||y>H)continue;c.fillStyle=night>.5?'#ffffff22':'#ffffffb8';c.beginPath();c.ellipse(x,y,44*s,9*s,0,0,7);c.ellipse(x-12*s,y-7*s,18*s,11*s,0,0,7);c.ellipse(x+12*s,y-5*s,14*s,8*s,0,0,7);c.fill()}}
// far landmarks, paler than the tower: pyramid, dome, spire, gherkin, stepped tower
function skyline(){const g=home?H-22:H*.8+(gy()-H*.8)*.45;if(g-150>H)return;const s=Math.max(.8,Math.min(1.7,H/230))*(W>700?1.2:1),far=home?'#f3b7a3':'#d9778a',mid=home?'#e08a86':'#b9557a';
 for(let o=-20,n=0;o<W+100;o+=300*s,n++){const at=(x,h)=>[o+x*s,g-h*s];c.fillStyle=far;
  shape([at(-10,0),at(42,62),at(94,0)],far);box(...at(104,58),30*s,58*s,far);shape([at(104,58),at(119,104),at(134,58)],far);c.beginPath();c.ellipse(...at(178,34),30*s,34*s,0,Math.PI,0);P(far);box(...at(148,36),60*s,36*s,far);box(...at(174,84),8*s,20*s,far);
  c.beginPath();c.moveTo(...at(226,0));c.bezierCurveTo(...at(214,60),...at(228,96),...at(240,100));c.bezierCurveTo(...at(252,96),...at(266,60),...at(254,0));P(far);
  for(const[x,w,h]of[[20,26,30],[64,22,44],[90,34,24],[138,20,40],[206,30,28],[262,34,46]])box(...at(x,h),w*s,h*s,mid)}
 const y=gy();c.fillStyle=home?'#5d2468':'#7a3350';if(y<H+40){box(-10,y,W+20,H,home?'#c9603f':'#c9603f');box(-10,y,W+20,6,'#e58a5c')}}
function crane(x,y,s,hookX,hookY){c.save();c.translate(x,y);c.scale(s,s);const h=Math.min(900,(gy()-y)/s);c.lineCap='round';
 c.beginPath();for(const q of[-7,7]){c.moveTo(q,0);c.lineTo(q,h)}for(let i=0;i<h/14;i++){c.moveTo(-7,i*14);c.lineTo(7,i*14+14)}P(0,'#d42f6c',2.6);
 c.beginPath();c.moveTo(-230,-2);c.lineTo(66,-2);c.moveTo(-230,-2);c.lineTo(-210,-14);c.lineTo(0,-14);for(let i=0;i<15;i++){c.moveTo(-14*i,-14);c.lineTo(-14*i-7,-2);c.lineTo(-14*i-14,-14)}c.moveTo(0,-2);c.lineTo(0,-44);c.lineTo(-150,-14);c.moveTo(0,-44);c.lineTo(60,-4);P(0,'#d42f6c',2.6);
 box(40,-2,24,16,'#6d6378',INK,1.5);box(-12,-2,18,20,'#ffd23f',INK,1.8);box(-9,2,9,9,'#bfe4f0');c.restore();
 c.beginPath();c.moveTo(hookX,y-2*s);c.lineTo(hookX,hookY);P(0,INK,1.5)}
function draw(t){c.setTransform(dpr,0,0,dpr,0,0);sky();if(shake)c.translate(0,(Math.random()-.5)*shake);skyline();
 const s=k(),x=cx(),g=gy(),n=home?SHOW.length:dep,topY=g-n*FH*s,er=i=>home?SHOW[i]:layer(i);
 const cr=x+(FW/2+34)*s,cy=topY-(home?118:122)*s,fx=drop?drop.x:0,sw=calm.matches?0:Math.sin(t/900)*6;
 if(!home||W>700)crane(cr,cy,s,x+(drop?fx*s:-70*s+sw),drop?topY-(FH+6)*s:cy+34*s);
 if(!home&&best>dep+2){const y=g-best*FH*s;if(y>-20){c.setLineDash([7,6]);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);P(0,'#fff',2.5);c.setLineDash([]);c.font='700 13px Jost,sans-serif';c.textAlign='left';c.fillStyle='#fff';c.beginPath();c.roundRect(8,y-12,104,24,4);c.fill();c.fillStyle=INK;c.fillText('Your best '+best,16,y+5)}}
 for(let i=Math.max(0,home?0:Math.floor((g-H)/(FH*s))-1);i<n;i++){const y=g-(i+1)*FH*s;if(y<-FH*2)break;c.save();c.translate(x-FW/2*s,y);c.scale(s,s);c.lineJoin='round';FLOOR[er(i)](i);c.restore()}
 if(!n&&!home){c.save();c.translate(x,g);c.scale(s,s);box(-FW/2-8,-5,FW+16,9,'#d5d0d8',INK,1.8);for(let i=0;i<6;i++){c.beginPath();c.moveTo(-66+i*26,-5);c.lineTo(-66+i*26,-15);P(0,'#6d6378',2.5)}c.restore()}
 if(drop){c.save();c.translate(x-FW/2*s+drop.x*s,topY-FH*s);c.scale(s,s);FLOOR[er(n)](n);c.restore()}
 for(const b of dust){c.globalAlpha=Math.max(0,b.l);cir(b.x,b.y,b.r,'#fff')}c.globalAlpha=1;
 c.save();c.translate(x-(home?0:4)*s,topY-(drop?drop.up*s:0)-(n||home?0:4));const q=home?Math.min(1.2,Math.max(.62,s*1.15)):s*1.05;c.scale(q,q);gok(mode,t);c.restore()}

function tick(t){raf=0;if(!W||document.hidden)return;if(shake)shake=Math.max(0,shake-.6);for(const b of dust){b.x+=b.vx;b.y-=.3;b.r+=.25;b.l-=.035}dust=dust.filter(b=>b.l>0);
 const d=dep-cam;cam=Math.abs(d)<.01||calm.matches?dep:cam+d*.12;if(mode==='happy'&&!home&&t-modeAt>1500)mode='idle';draw(t);if(!calm.matches)raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;draw(performance.now());kick()};
globalThis.Scene={LAYERS,layer,
 init(el){cv=el;c=cv.getContext('2d');const ro=new ResizeObserver(fit);ro.observe(cv);document.addEventListener('visibilitychange',kick);fit()},
 mood(m){mode=m;modeAt=performance.now();if(m==='dizzy'&&!calm.matches)shake=9;kick()},
 best(m){best=m;kick()},
 jump(m,isHome=false){job++;home=isHome;drop=null;dust=[];dep=cam=m;kick()},
 // adds floors one at a time; onStep gets the new count
 go(m,onStep){const id=++job;if(calm.matches||document.hidden){dep=cam=m;onStep?.(m);kick();return Promise.resolve()}
  return new Promise(done=>{const D=Math.max(190,Math.min(400,1700/(m-dep)));let t0=performance.now();mode='idle';
   const f=()=>{if(id!==job)return done();const p=Math.min(1,(performance.now()-t0)/D);drop={x:300*(1-p)**2.2,up:FH*Math.min(1,p*1.7)+Math.sin(p*Math.PI)*22};
    if(p<1)return setTimeout(f,15);
    drop=null;dep++;shake=5;const s=k(),x=cx(),y=gy()-(dep-1)*FH*s;for(let i=0;i<10;i++){const q=i%2?1:-1;dust.push({x:x+q*FW/2*s,y,vx:q*(.5+Math.random()*2),r:2+Math.random()*4,l:.9})}
    onStep?.(dep);if(dep>=m){mode='happy';modeAt=performance.now();return done()}t0=performance.now();setTimeout(f,15)};f();kick()})}};
}
