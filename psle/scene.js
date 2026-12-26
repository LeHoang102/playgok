// The dig: sky, HDB blocks, six layers of ground and Gok the pangolin, drawn on one canvas.
{
const LAYERS=[
{at:0,name:'Garden soil',c:'#c4582f',d:'#8f3a1e',e:'#e07a45',ui:'#5b2313'},
{at:30,name:'City tunnels',c:'#a8433f',d:'#742a30',e:'#c9645a',ui:'#4d1a22'},
{at:60,name:'Fossil beds',c:'#7a4f86',d:'#523161',e:'#9c6fa8',ui:'#37204a'},
{at:100,name:'Crystal caves',c:'#1f6f86',d:'#124a5e',e:'#3d97ab',ui:'#0d3a4b'},
{at:150,name:'Magma chambers',c:'#7d1836',d:'#4d0c22',e:'#b02a45',ui:'#430a1e'},
{at:200,name:'The core',c:'#f2a01f',d:'#b8620c',e:'#ffc64a',ui:'#5e2c00'}];
const K=6,END=330;let cv,c,W=0,H=0,dpr=1,cam=0,dep=0,mode='idle',spin=0,bits=[],shake=0,raf=0,best=0,modeAt=0;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const layer=m=>{let i=0;while(LAYERS[i+1]&&m>=LAYERS[i+1].at)i++;return i};
let sd=11;const rnd=()=>{sd=Math.imul(sd^sd>>>15,sd|1)+0x6D2B79F5|0;return((sd^sd>>>14)>>>0)/4294967296};
const deco=[];for(let m=4;m<END;m+=3.4){const s=rnd()<.5?-1:1;deco.push({m,s,x:.24+rnd()*.24,r:.6+rnd()*.8,k:rnd(),a:rnd()*6.3})}
const big=[{m:46,s:-1,t:'mrt'},{m:53,s:1,t:'pipe'},{m:80,s:1,t:'skull'},{m:92,s:-1,t:'ammo'},{m:122,s:-1,t:'geode'},{m:138,s:1,t:'geode'},{m:171,s:1,t:'lava'},{m:186,s:-1,t:'lava'}];

const P=(f,s,lw)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||2;c.stroke()}};
const cir=(x,y,r,f,s,lw)=>{c.beginPath();c.arc(x,y,r,0,7);P(f,s,lw)};
const shape=(pts,f,s,lw)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();P(f,s,lw)};
const scaleFill=(x0,x1,y0,y1,r)=>{let k=0;for(let x=x0;x<=x1;x+=r*.95,k++)for(let y=y0+(k%2)*r*.8;y<=y1;y+=r*1.6){c.beginPath();c.ellipse(x,y,r*1.15,r*.95,0,0,7);P(y<(y0+y1)/2-6?'#d98a4b':'#b9652f','#7d3d1c',1.6)}};

function gok(m,t){ // feet at 0,0, facing right
 c.lineJoin=c.lineCap='round';
 if(m==='ball'){c.save();c.translate(0,-32);c.rotate(spin);c.beginPath();c.arc(0,0,32,0,7);c.save();P('#b9652f');c.clip();scaleFill(-34,34,-34,34,10);c.restore();c.beginPath();c.arc(0,0,32,0,7);P(0,'#7d3d1c',2.5);c.beginPath();c.arc(0,0,20,.4,4.6);P(0,'#7d3d1c',2.5);c.restore();return}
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
 c.beginPath();c.moveTo(56,-21);c.quadraticCurveTo(60,m==='dizzy'?-24:-17,65,-21);P(0,'#7d3d1c',2);
 c.beginPath();c.moveTo(16,-44);c.bezierCurveTo(16,-72,50,-74,56,-46);c.closePath();P('#ffc928','#8a5a00',2.5);c.beginPath();c.moveTo(27,-64);c.quadraticCurveTo(24,-54,25,-46);P(0,'#fff0b0',4);
 c.beginPath();c.roundRect(12,-48,52,7,4);P('#ffb400','#8a5a00',2);cir(53,-57,6.5,'#fffbe2','#8a5a00',2);
 if(m==='dizzy')for(let i=0;i<3;i++){const a=(calm.matches?0:t/300)+i*2.1;cir(36+Math.cos(a)*26,-80+Math.sin(a)*6,3.4,'#ffe27a')}
 c.restore();c.restore()}

const X=m=>W/2+Math.sin(m*.085)*Math.min(W*.09,60)*Math.min(1,m/12);
const base=()=>H*(H<240?.82-.06*Math.min(1,cam/12):.76-.2*Math.min(1,cam/12));
const Y=m=>base()+(m-cam)*K;

function sky(g){const s=Math.min(1.5,Math.max(.8,H/420));const gr=c.createLinearGradient(0,g-H*.8,0,g);gr.addColorStop(0,'#4fc3dc');gr.addColorStop(1,'#d8f3e4');c.fillStyle=gr;c.fillRect(0,0,W,g+4);
 cir(W*.86,g-H*.6,26*s,'#fff2b8');for(const[x,y,r]of[[.16,.5,1],[.62,.62,.8],[.93,.42,.7]]){c.fillStyle='#ffffffcc';c.beginPath();c.ellipse(W*x,g-H*y,36*r*s,10*r*s,0,0,7);c.ellipse(W*x-10*s,g-H*y-8*r*s,16*r*s,12*r*s,0,0,7);c.fill()}
 c.fillStyle='#a5dcd0';c.beginPath();c.moveTo(0,g);for(let i=0;i<=8;i++)c.lineTo(W*i/8,g-(26+((i*37)%5)*9)*s);c.lineTo(W,g);c.fill();
 const hd=(x,w,h,a,b)=>{c.fillStyle=a;c.fillRect(x,g-h,w,h);c.fillStyle=b;c.fillRect(x+w*.82,g-h,w*.18,h);c.fillRect(x,g-h-5*s,w,5*s);for(let y=g-h+8*s;y<g-18*s;y+=13*s){c.fillStyle='#ffffff99';c.fillRect(x,y+7*s,w*.82,2*s);c.fillStyle='#3f6f86';for(let q=x+5*s;q<x+w*.78;q+=12*s)c.fillRect(q,y,7*s,6*s)}c.fillStyle='#00000030';c.fillRect(x,g-11*s,w,11*s);c.fillStyle='#fff';for(let q=x+4*s;q<x+w-3*s;q+=16*s)c.fillRect(q,g-11*s,4*s,11*s)};
 const u=Math.min(W,620*s);hd(W*.03,u*.17,128*s,'#ffd9b0','#f29a6b');hd(W*.03+u*.19,u*.12,92*s,'#fbe9dc','#ec7f73');hd(W*.97-u*.2,u*.2,108*s,'#fff0c9','#5fb3c4');
 const tree=(x,q)=>{c.fillStyle='#7a4a2c';c.fillRect(x-3*q,g-32*q,6*q,32*q);for(const[a,b,r,f]of[[0,-44,22,'#2f8f57'],[-17,-36,15,'#267a49'],[17,-37,16,'#267a49'],[-5,-52,13,'#48ad6c']])cir(x+a*q,g+b*q,r*q,f)};
 tree(W*.97-u*.24,s*1.05);tree(W*.03+u*.35,s*.8);tree(W*.985,s*.9)}

const crystal=(x,y,a,l,f,g)=>{c.save();c.translate(x,y);c.rotate(a);shape([[-l*.18,0],[-l*.2,-l*.75],[0,-l],[l*.2,-l*.75],[l*.18,0]],f);shape([[0,0],[0,-l],[-l*.2,-l*.75],[-l*.18,0]],g);c.restore()};
function item(d,i,L){const x=W/2+d.s*d.x*W*1.02,y=Y(d.m),r=d.r;c.save();
 if(i===0){if(d.k<.35){c.beginPath();c.moveTo(x-16*r,y);c.bezierCurveTo(x-6*r,y-12*r,x+4*r,y+12*r,x+15*r,y-2);P(0,'#f19a8c',6*r)}else if(d.k<.6){c.beginPath();c.moveTo(x,y-22);c.quadraticCurveTo(x+10*r,y,x-3,y+20*r);c.moveTo(x+4,y-4);c.lineTo(x+15*r,y+9);P(0,'#e8b27a',3)}else{c.beginPath();c.ellipse(x,y,14*r,9*r,d.a,0,7);P(L.d);c.beginPath();c.ellipse(x-2,y-2,9*r,5*r,d.a,0,7);P(L.e)}}
 else if(i===1){c.beginPath();c.roundRect(x-15*r,y-7*r,30*r,14*r,3);P(d.k<.5?L.d:L.e);if(d.k>.7)cir(x,y-14*r,5*r,'#ffd36b','#a5701c',2)}
 else if(i===2){if(d.k<.5){c.translate(x,y);c.rotate(d.a);c.fillStyle='#f3e3cf';c.fillRect(-13*r,-3*r,26*r,6*r);for(const[a,b]of[[-13,-4],[-13,4],[13,-4],[13,4]])cir(a*r,b*r,5*r,'#f3e3cf')}else{c.beginPath();c.ellipse(x,y,15*r,7*r,d.a,0,7);P(d.k<.75?L.d:L.e)}}
 else if(i===3){const f=['#8ff0ea','#f49ad8','#b9f07a'][d.k*3|0],g=['#57c9d1','#cf64b2','#86c84a'][d.k*3|0];const a=d.s<0?.9:-.9;crystal(x,y,a-.5,22*r,g,f);crystal(x,y,a+.4,18*r,f,g);crystal(x,y,a,32*r,f,g)}
 else if(i===4){c.beginPath();c.ellipse(x,y,20*r,10*r,0,0,7);P('#ff6a2b');c.beginPath();c.ellipse(x,y-1,13*r,5.5*r,0,0,7);P('#ffc53d')}
 else{c.translate(x,y);c.rotate(d.a);const l=14*r;shape([[0,-l],[l*.28,-l*.28],[l,0],[l*.28,l*.28],[0,l],[-l*.28,l*.28],[-l,0],[-l*.28,-l*.28]],d.k<.5?'#fff3b5':'#ffdc70')}
 c.restore()}
function feature(b){const s=Math.min(1.35,Math.max(.75,W/560)),x=W/2+b.s*W*.33,y=Y(b.m);c.save();c.translate(x,y);c.scale(s,s);
 if(b.t==='mrt'){cir(0,0,46,'#d9d2c9');cir(0,0,38,'#2c1a26');c.fillStyle='#6b5a60';c.fillRect(-32,22,64,5);c.beginPath();c.roundRect(-24,-27,48,48,10);P('#f7f5f0');c.fillStyle='#d8262f';c.fillRect(-24,2,48,9);c.beginPath();c.roundRect(-18,-20,36,18,5);P('#2f5b70');cir(-15,15,3.6,'#fff2a0');cir(15,15,3.6,'#fff2a0')}
 if(b.t==='pipe'){c.fillStyle='#79b7bd';c.fillRect(-60,-11,W,22);c.fillStyle='#b8e0e0';c.fillRect(-60,-8,W,5);c.fillStyle='#4e8d96';c.fillRect(-64,-15,12,30);c.fillRect(20,-15,10,30);for(let i=0;i<2;i++){c.beginPath();c.ellipse(-70,9+i*15,3.5,5.5,0,0,7);P('#8fdcf0')}}
 if(b.t==='skull'){const f='#f3e3cf';c.beginPath();c.moveTo(48,-22);c.bezierCurveTo(30,-46,-4,-40,-18,-24);c.lineTo(-52,-12);c.quadraticCurveTo(-60,2,-50,8);c.lineTo(30,12);c.quadraticCurveTo(54,8,48,-22);P(f);cir(8,-17,10,'#523161');cir(34,-14,6,'#523161');cir(-42,-4,3,'#523161');for(let i=0;i<8;i++)shape([[-48+i*9,8],[-40+i*9,8],[-44+i*9,18]],f);c.beginPath();c.moveTo(-46,24);c.lineTo(28,24);c.quadraticCurveTo(44,22,44,10);P(0,f,9)}
 if(b.t==='ammo'){cir(0,0,34,'#e6c39a');c.beginPath();for(let a=0;a<15;a+=.15){const r=33-a*2.1;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}P(0,'#8c5f4c',3.5);for(let a=0;a<6.2;a+=.4){c.beginPath();c.moveTo(Math.cos(a)*22,Math.sin(a)*22);c.lineTo(Math.cos(a+.12)*32,Math.sin(a+.12)*32);P(0,'#b98a66',2.5)}}
 if(b.t==='geode'){c.beginPath();c.ellipse(0,0,56,38,0,0,7);P('#0b3443');c.beginPath();c.ellipse(0,0,50,32,0,0,7);P('#7a49b0');for(let i=0;i<13;i++){const a=i/13*6.283;crystal(Math.cos(a)*47,Math.sin(a)*29,a-1.57,26,i%2?'#d6a8ff':'#b57bea',i%2?'#b57bea':'#8f55cc')}}
 if(b.t==='lava'){c.beginPath();c.moveTo(-64,0);c.bezierCurveTo(-60,-40,40,-46,64,-4);c.bezierCurveTo(60,30,-50,34,-64,0);P('#2f0615');c.beginPath();c.moveTo(-60,4);c.quadraticCurveTo(0,-6,61,4);c.bezierCurveTo(50,28,-46,30,-60,4);P('#ff6a2b');c.beginPath();c.ellipse(0,9,44,8,0,0,7);P('#ffc53d')}
 c.restore()}

function draw(t){
 c.setTransform(dpr,0,0,dpr,0,0);const sx=shake?(Math.random()-.5)*shake:0;c.translate(sx,shake?(Math.random()-.5)*shake:0);
 const g=Y(0),top=cam-base()/K-2,bot=cam+(H-base())/K+2;if(g>-10)sky(g);
 for(let i=0;i<6;i++){const L=LAYERS[i],y=Y(L.at),e=LAYERS[i+1]?Y(LAYERS[i+1].at)+14:H+20;if(e<-10||y>H+20)continue;c.beginPath();c.moveTo(-10,e);c.lineTo(-10,y);if(i)for(let x=-10;x<=W+20;x+=16)c.lineTo(x,y+Math.sin(x*.03+i)*7);else c.lineTo(W+10,y);c.lineTo(W+10,e);c.closePath();c.fillStyle=L.c;c.fill();
  c.strokeStyle=L.d+'66';c.lineWidth=5;for(let m=L.at+9;m<(LAYERS[i+1]?.at||END);m+=13){if(m<top||m>bot)continue;c.beginPath();for(let x=-10;x<=W+20;x+=24)c.lineTo(x,Y(m)+Math.sin(x*.018+m)*9);c.stroke()}}
 for(const d of deco)if(d.m>top-6&&d.m<bot+6&&!big.some(b=>b.s===d.s&&Math.abs(b.m-d.m)<11)){const i=layer(d.m);item(d,i,LAYERS[i])}
 for(const b of big)if(b.m>top-12&&b.m<bot+12)feature(b);
 if(g>-20){c.fillStyle='#3da35d';c.fillRect(-10,g-5,W+20,11);c.fillStyle='#2f8a4b';for(let x=-6;x<W+10;x+=13)shape([[x,g+5],[x+9,g+5],[x+4,g+12]],'#3da35d')}
 // shaft
 const w=dep>.2?46:0;if(w){for(const[q,f]of[[w+7,0],[w,1]]){c.beginPath();const a=Math.max(-1,top-4);const z=dep-30/K;c.moveTo(X(a),Y(a));for(let m=a+1.5;m<z;m+=1.5)c.lineTo(X(m),Y(m));c.lineTo(X(dep),Y(z));c.lineCap=c.lineJoin='round';c.lineWidth=q*2;c.strokeStyle=f?'#24101f':LAYERS[layer(dep)].d;c.stroke()}
  if(g>-20){c.save();c.beginPath();c.rect(-10,-10,W+20,g+5);c.clip();c.translate(0,0);sky(g);c.restore()}
  const gx=X(dep),gy=Y(dep)-50,gl=c.createRadialGradient(gx+30,gy,4,gx+30,gy,120);gl.addColorStop(0,'#fff0a066');gl.addColorStop(1,'#fff0a000');c.fillStyle=gl;c.fillRect(gx-100,gy-130,260,260)}
 // depth marks
 c.font='800 13px Nunito,sans-serif';c.textAlign='left';for(let m=Math.max(10,Math.ceil(top/10)*10);m<bot;m+=10){c.fillStyle='#ffffffd0';c.fillRect(0,Y(m)-1,m%50?9:18,3);if(m%20===0){c.fillStyle='#fff';c.strokeStyle='#0006';c.lineWidth=3;c.strokeText(m+' m',22,Y(m)+5);c.fillText(m+' m',22,Y(m)+5)}}
 if(best>5&&best>dep+3){const y=Y(best);c.setLineDash([7,6]);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.strokeStyle='#ffc928';c.lineWidth=3;c.stroke();c.setLineDash([]);c.textAlign='right';c.fillStyle='#ffc928';c.beginPath();c.roundRect(W-122,y-12,112,24,12);c.fill();c.fillStyle='#3a1830';c.fillText('Your best '+best+' m',W-19,y+5)}
 for(const b of bits){c.globalAlpha=Math.max(0,b.l);c.save();c.translate(b.x,b.y);c.rotate(b.a);c.fillStyle=b.f;c.fillRect(-b.r,-b.r,b.r*2,b.r*2);c.restore()}c.globalAlpha=1;
 c.save();c.translate(X(dep),Y(dep)+(dep>.2?3:0));const s=dep>.2?.62+.12:Math.min(1.6,Math.max(1,H/360));c.scale(s,s);if(dep>.2&&mode!=='ball')c.translate(6,0);gok(mode,t);c.restore()}

function tick(t){raf=0;if(!W)return;if(document.hidden){return}
 if(shake)shake=Math.max(0,shake-.5);for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.35;b.a+=.2;b.l-=.028}bits=bits.filter(b=>b.l>0);
 if(mode==='happy'&&t-modeAt>1500)mode='idle';draw(t);if(!calm.matches)raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);draw(performance.now());kick()};
let job=0;
globalThis.Scene={LAYERS,layer,
 init(el){cv=el;c=cv.getContext('2d');const ro=new ResizeObserver(fit);ro.observe(cv);document.addEventListener('visibilitychange',kick);fit()},
 mood(m){mode=m;modeAt=performance.now();if(m==='dizzy'&&!calm.matches)shake=9;kick()},
 best(m){best=m;kick()},
 jump(m){job++;dep=cam=m;bits=[];if(mode==='ball')mode='idle';kick()},
 go(m,onStep){const id=++job;if(calm.matches){dep=cam=m;mode='idle';onStep?.(m);kick();return Promise.resolve()}
  return new Promise(done=>{const a=dep,t0=performance.now(),D=Math.min(1900,600+Math.abs(m-a)*32);let last=0;mode='ball';const f=()=>{if(id!==job)return done();const t=performance.now(),p=Math.min(1,(t-t0)/D),e=p<.5?2*p*p:1-(-2*p+2)**2/2;dep=a+(m-a)*e;cam+=(dep-cam)*.16;if(p===1)cam=dep;spin=t/70;shake=p<.95?3:0;
   if(t-last>34){last=t;const L=LAYERS[layer(dep)];for(let i=0;i<3;i++)bits.push({x:X(dep)+(Math.random()-.5)*60,y:Y(dep)-6,vx:(Math.random()-.5)*7,vy:-3-Math.random()*5,a:0,r:2+Math.random()*5,l:1,f:[L.e,L.d,L.c][i]})}
   onStep?.(dep);if(p<1)setTimeout(f,15);else{mode='happy';modeAt=t;done()}};f();kick()})}};
}
