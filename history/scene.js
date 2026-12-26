// The dig: old wonders on the horizon, six layers of history and Gok the pangolin, drawn on one canvas.
{
const LAYERS=[
{at:0,name:'Modern times',c:'#3f7f8e',d:'#28596a',e:'#67a9b5',ui:'#173c49'},
{at:20,name:'Age of revolutions',c:'#a2503d',d:'#743223',e:'#c97660',ui:'#4c1f17'},
{at:45,name:'Age of sail',c:'#3a6fa6',d:'#254d7a',e:'#6699cc',ui:'#173352'},
{at:75,name:'Middle Ages',c:'#667a43',d:'#475829',e:'#8ea267',ui:'#2f3b1a'},
{at:110,name:'Classical world',c:'#c4683a',d:'#8f4523',e:'#e39061',ui:'#592711'},
{at:150,name:'First civilisations',c:'#e0a63c',d:'#a9721d',e:'#f7cb71',ui:'#5b3a08'}];
const K=6,END=330;let cv,c,W=0,H=0,dpr=1,cam=0,dep=0,mode='idle',spin=0,bits=[],shake=0,raf=0,best=0,modeAt=0;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const layer=m=>{let i=0;while(LAYERS[i+1]&&m>=LAYERS[i+1].at)i++;return i};
let sd=11;const rnd=()=>{sd=Math.imul(sd^sd>>>15,sd|1)+0x6D2B79F5|0;return((sd^sd>>>14)>>>0)/4294967296};
const deco=[];for(let m=4;m<END;m+=3.4){const s=rnd()<.5?-1:1;deco.push({m,s,x:.24+rnd()*.24,r:.6+rnd()*.8,k:rnd(),a:rnd()*6.3})}
// Buried things reuse the question pictures, turned into images once.
const img={},pic=n=>{let i=img[n];if(!i){i=img[n]=new Image;i.onload=()=>kick();i.src='data:image/svg+xml,'+encodeURIComponent(PIC.icon(n,240))}return i.complete&&i.naturalWidth?i:null};
const put=(n,x,y,w,a=0)=>{const i=pic(n);if(!i)return;c.save();c.translate(x,y);c.rotate(a);c.drawImage(i,-w/2,-w*.47,w,w*.94);c.restore()};
const big=[[8,1,'car'],[14,-1,'sputnik'],[27,-1,'loco'],[37,1,'gears'],[53,1,'caravel'],[65,-1,'cannon'],[84,-1,'longship'],[98,1,'knight'],[119,1,'warrior'],[135,-1,'ruin'],[160,-1,'tomb'],[176,1,'olmec'],[193,-1,'ziggurat'],[212,1,'lawstone'],[230,-1,'mask'],[250,1,'tpillars'],[270,-1,'henge'],[290,1,'handaxe']].map(([m,s,t])=>({m,s,t}));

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
 c.beginPath();c.moveTo(20,-46);c.bezierCurveTo(18,-76,32,-70,37,-66);c.bezierCurveTo(44,-72,56,-70,54,-46);c.closePath();P('#8a5a34','#4d2f18',2.5);c.beginPath();c.moveTo(20,-50);c.lineTo(54,-50);P(0,'#d5483b',6);
 c.beginPath();c.ellipse(37,-45,33,5.5,.03,0,7);P('#a06c40','#4d2f18',2.5);
 if(m==='dizzy')for(let i=0;i<3;i++){const a=(calm.matches?0:t/300)+i*2.1;cir(36+Math.cos(a)*26,-80+Math.sin(a)*6,3.4,'#ffe27a')}
 c.restore();c.restore()}

const X=m=>W/2+Math.sin(m*.085)*Math.min(W*.09,60)*Math.min(1,m/12);
const base=()=>H*(H<240?.82-.06*Math.min(1,cam/12):.76-.2*Math.min(1,cam/12));
const Y=m=>base()+(m-cam)*K;

function sky(g){const s=Math.min(1.5,Math.max(.8,H/420)),gr=c.createLinearGradient(0,g-H*.8,0,g);gr.addColorStop(0,'#f59a6e');gr.addColorStop(1,'#ffe9b8');c.fillStyle=gr;c.fillRect(0,0,W,g+4);
 cir(W*.6,g-H*.3,38*s,'#fff6d6');for(const[x,y,r]of[[.16,.5,1],[.62,.62,.8],[.93,.42,.7]]){c.fillStyle='#ffffff99';c.beginPath();c.ellipse(W*x,g-H*y,36*r*s,8*r*s,0,0,7);c.fill()}
 c.fillStyle='#f2bd86';c.beginPath();c.moveTo(0,g);for(let i=0;i<=40;i++)c.lineTo(W*i/40,g-(30+Math.sin(i*.42+1)*14)*s);c.lineTo(W,g);c.fill();
 c.fillStyle='#e39f68';c.beginPath();c.moveTo(0,g);for(let i=0;i<=40;i++)c.lineTo(W*i/40,g-(14+Math.sin(i*.3+4)*10)*s);c.lineTo(W,g);c.fill();
 const u=Math.min(W,620*s),z=(n,x,w)=>put(n,x,g-w*.41,w);z('pagoda',W*.03+u*.31,u*.17);z('pyramid',W*.03+u*.12,u*.27);z('hagia',W*.98-u*.27,u*.16);z('parthenon',W*.98-u*.11,u*.22)}

const DECO=[['apple','phone','mic'],['bicorne','chain','tophat'],['coins','book','spice'],['bow','coins','shield'],['laurel','corinth','paper'],['seal','handaxe','oracle']];
function item(d,i,L){const x=W/2+d.s*d.x*W*1.02,y=Y(d.m),r=d.r;if(d.k<.4)put(DECO[i][d.k*7.5|0],x,y,30+r*12,d.a%1-.5);else{c.beginPath();c.ellipse(x,y,14*r,8*r,d.a,0,7);P(d.k<.7?L.d:L.e)}}
function feature(b){const s=Math.min(1.35,Math.max(.75,W/560)),x=W/2+b.s*W*.33,y=Y(b.m),L=LAYERS[layer(b.m)];c.beginPath();c.ellipse(x,y,56*s,44*s,0,0,7);P(L.d);c.beginPath();c.ellipse(x,y+3*s,50*s,38*s,0,0,7);P(L.e);put(b.t,x,y,76*s)}

function draw(t){
 c.setTransform(dpr,0,0,dpr,0,0);const sx=shake?(Math.random()-.5)*shake:0;c.translate(sx,shake?(Math.random()-.5)*shake:0);
 const g=Y(0),top=cam-base()/K-2,bot=cam+(H-base())/K+2;if(g>-10)sky(g);
 for(let i=0;i<6;i++){const L=LAYERS[i],y=Y(L.at),e=LAYERS[i+1]?Y(LAYERS[i+1].at)+14:H+20;if(e<-10||y>H+20)continue;c.beginPath();c.moveTo(-10,e);c.lineTo(-10,y);if(i)for(let x=-10;x<=W+20;x+=16)c.lineTo(x,y+Math.sin(x*.03+i)*7);else c.lineTo(W+10,y);c.lineTo(W+10,e);c.closePath();c.fillStyle=L.c;c.fill();
  c.strokeStyle=L.d+'66';c.lineWidth=5;for(let m=L.at+9;m<(LAYERS[i+1]?.at||END);m+=13){if(m<top||m>bot)continue;c.beginPath();for(let x=-10;x<=W+20;x+=24)c.lineTo(x,Y(m)+Math.sin(x*.018+m)*9);c.stroke()}}
 for(const d of deco)if(d.m>top-6&&d.m<bot+6&&!big.some(b=>b.s===d.s&&Math.abs(b.m-d.m)<11)){const i=layer(d.m);item(d,i,LAYERS[i])}
 for(const b of big)if(b.m>top-12&&b.m<bot+12)feature(b);
 if(g>-20){c.fillStyle='#d9a54f';c.fillRect(-10,g-5,W+20,11);c.fillStyle='#b98235';for(let x=-6;x<W+10;x+=13)shape([[x,g+5],[x+9,g+5],[x+4,g+12]],'#d9a54f')}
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
