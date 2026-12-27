// The stage: six venues, Gok the pangolin and an animal idol group that dances in time, and a sea of light sticks. One canvas.
{
const VENUES=[{at:0,name:'Practice room',ui:'#0a5f63'},{at:300,name:'Music show',ui:'#a81258'},{at:650,name:'Debut showcase',ui:'#2440b8'},{at:1050,name:'Fan meeting',ui:'#b03418'},{at:1500,name:'Arena tour',ui:'#5b1c96'},{at:2000,name:'Sky stadium',ui:'#17205c'}];
// role, name (the Korean word for the animal), kind, fur
const PLAYERS=[['main dancer','Horangi the tiger','tiger','#ff9a3c'],['lead vocalist','Tokki the rabbit','rabbit','#fff4f4'],['main rapper','Gom the bear','bear','#a9714a'],['lead dancer','Goyangi the cat','cat','#8f93b8'],['main vocalist','Kkachi the magpie','bird','#262347'],['songwriter','Neoguri the raccoon dog','racc','#b59a86'],['maknae','Sudal the otter','otter','#8d5b3c']];
// stage outfits for each venue: jacket, trim, trousers. In the practice room everyone wears their own colours.
const OUT=[0,['#ffffff','#ff3e8a','#ff3e8a'],['#ffe14a','#1c1147','#ffffff'],['#ffb3d1','#ffffff','#ffffff'],['#1c1147','#35d0ba','#1c1147'],['#ffffff','#ffe14a','#dfe5f0']],OWN=['#35d0ba','#ffe14a','#3f6bff','#ff3e8a','#8a4be0','#5bb45f','#ff8a3c'];
const STICK=['#35d0ba','#ff3e8a','#ffe14a'],K='#1c1147';
let cv,c,W=0,H=0,dpr=1,raf=0,fans=0,on=[],mode='idle',modeAt=0,venue=0,cur=0,curT=0,bits=[],born={},small=false,playing=false;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const idx=n=>{let i=0;while(VENUES[i+1]&&n>=VENUES[i+1].at)i++;return i};
const P=(f,s,w)=>{if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||2.4;c.stroke()}};
const cir=(x,y,r,f,s,w)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,7);P(f,s,w)},ell=(x,y,a,b,f,s,w,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);P(f,s,w)},box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},rr=(x,y,w,h,r,f,s,lw)=>{c.beginPath();c.roundRect(x,y,w,h,r);P(f,s,lw)},poly=(a,f,s,w)=>{c.beginPath();a.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();P(f,s,w)};
const grad=(y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const beam=(x,a,w,f)=>{c.save();c.translate(x,-10);c.rotate(a);const L=H*1.1;poly([[-6,0],[6,0],[w,L],[-w,L]],f);c.restore()};
const heartAt=(x,y,k,f)=>{c.save();c.translate(x,y);c.scale(k,k);c.beginPath();c.moveTo(0,9);c.bezierCurveTo(-14,-1,-11,-13,-4,-12);c.bezierCurveTo(-1,-12,0,-9,0,-7);c.bezierCurveTo(0,-9,1,-12,4,-12);c.bezierCurveTo(11,-13,14,-1,0,9);P(f);c.restore()};
const starAt=(x,y,r,f)=>{const a=[];for(let i=0;i<10;i++){const q=i%2?r*.45:r,z=-Math.PI/2+i*Math.PI/5;a.push([x+q*Math.cos(z),y+q*Math.sin(z)])}poly(a,f)};
const write=(s,x,y,z,f)=>{c.fillStyle=f;c.textAlign='center';c.textBaseline='middle';c.font=`400 ${z}px 'Black Han Sans',Nunito,sans-serif`;c.fillText(s,x,y);c.textBaseline='alphabetic'};
// Behind the group. F is the floor line. Returns the two floor colours.
function back(v,F,t){const u=Math.min(W/390,H/260),T=calm.matches?0:t/1000;
 if(v===0){box(0,0,W,F,'#bfeee2');box(0,0,W,F*.12,'#8fdcca');const n=Math.max(3,Math.round(W/150)),w=W/n;for(let i=0;i<n;i++){rr(i*w+4,F*.2,w-8,F*.72,4,'#e9fbff','#3b8f8a',3);c.save();c.beginPath();c.rect(i*w+6,F*.2,w-12,F*.72);c.clip();for(const q of[.15,.4])poly([[i*w+w*q,F*.92],[i*w+w*(q+.12),F*.92],[i*w+w*(q+.5),F*.2],[i*w+w*(q+.38),F*.2]],'#ffffffb0');c.restore()}for(let x=W/n/2;x<W;x+=w){rr(x-w*.3,F*.05,w*.6,7*u,3,'#fffbe0','#3b8f8a',2)}box(0,F*.62,W,5*u,'#e0a45c');box(0,F*.94,W,F*.06,'#5fb8a8');
  for(const s of[0,1]){const x=s?W-46*u:8*u;rr(x,F-58*u,38*u,58*u,5,K);cir(x+19*u,F-18*u,12*u,'#4a4378');cir(x+19*u,F-42*u,7*u,'#4a4378')}return['#eec48f','#d9a066']}
 if(v===1){box(0,0,W,F,'#ff5c9e');c.fillStyle='#ff74ae';for(let i=0;i<24;i+=2){c.beginPath();c.moveTo(W/2,F*.62);const a=i*Math.PI/12+T*.05;c.arc(W/2,F*.62,W+H,a,a+Math.PI/12);c.fill()}const R=Math.min(F*.5,W*.34);cir(W/2,F*.6,R,'#fff','#1c1147',4);cir(W/2,F*.6,R*.86,'#ffe14a');for(let i=0;i<20;i++){const a=i*Math.PI/10;cir(W/2+Math.cos(a)*R*.93,F*.6+Math.sin(a)*R*.93,R*.035,(i+Math.floor(T*3))%2?'#ff3e8a':'#ffb3d1')}for(const s of[.1,.9])for(let j=0;j<3;j++)starAt(W*s+(j%2?14:-10)*u*(s<.5?1:-1),F*(.22+j*.25),(18-j*3)*u,['#fff','#35d0ba','#ffe14a'][j]);
  rr(W/2-70*u,F-13*u,140*u,14*u,3,'#ffffff');rr(W/2-100*u,F-6*u,200*u,8*u,3,'#ffd0e2');return['#ff9cc5','#e83d82']}
 if(v===2){box(0,0,W,F,'#2f55e8');const n=Math.max(9,Math.round(W/38)|1),w=W/n;for(let i=0;i<n;i++){const h=F*(.45+.5*Math.abs(Math.sin(i*1.3+T*1.4)));rr(i*w+w*.22,F-h,w*.56,h+5,w*.28,i%3?'#5b7dff':'#35d0ba')}const bw=Math.min(W*.62,270*u);rr(W/2-bw/2,F*.17,bw,F*.3,10,'#fff',K,4);write('쇼케이스',W/2,F*.325,Math.min(bw*.2,F*.2),'#ff3e8a');box(0,0,W,9*u,K);for(let x=18*u;x<W;x+=44*u){cir(x,12*u,7*u,'#ffe14a',K,2)}beam(W*.12,-.34,F*.24,'#ffffff30');beam(W*.88,.34,F*.24,'#ffffff30');return['#8aa4ff','#4a63cf']}
 if(v===3){box(0,0,W,F,'#ff9a76');c.fillStyle='#ffab8a';for(let y=0,i=0;y<F;y+=34*u,i++)for(let x=i%2*17*u;x<W;x+=34*u){c.beginPath();c.arc(x,y,6*u,0,7);c.fill()}const n=Math.max(8,Math.round(W/30));for(let i=0;i<n;i++){const x=(i+.5)*W/n,y=F*.1+Math.sin(i/(n-1)*Math.PI)*F*.12;ell(x,y,13*u,15*u,['#ff3e8a','#fff','#ffe14a','#35d0ba'][i%4])}const bw=Math.min(W*.6,250*u);poly([[W/2-bw/2,F*.32],[W/2+bw/2,F*.32],[W/2+bw/2-10*u,F*.45],[W/2+bw/2,F*.58],[W/2-bw/2,F*.58],[W/2-bw/2+10*u,F*.45]],'#fff',K,3);write('사랑해요!',W/2,F*.455,Math.min(bw*.19,F*.19),'#e01f74');for(const[x,y,k]of[[.08,.45,2.2],[.92,.42,2.4],[.16,.72,1.5],[.85,.74,1.4]])heartAt(W*x,F*y+Math.sin(T*1.5+x*9)*4,k*u,'#ff3e8a');return['#ffd2b8','#ee7f5c']}
 if(v===4){box(0,0,W,F,'#6a22b0');const pw=W*.27;for(const s of[0,1]){const x=s?W-pw-W*.03:W*.03;rr(x,F*.2,pw,F*.52,8,'#2a0f5c','#35d0ba',4);for(let i=0;i<6;i++){const h=F*(.08+.34*Math.abs(Math.sin(T*2.4+i*1.1+s*2)));box(x+pw*(.1+i*.14),F*.68-h,pw*.09,h,['#ff3e8a','#ffe14a','#35d0ba'][i%3])}}const R=Math.min(F*.4,W*.19);c.beginPath();c.arc(W/2,F*.95,R*1.9,Math.PI,0);P(0,'#ff3e8a',9*u);c.beginPath();c.arc(W/2,F*.95,R*1.6,Math.PI,0);P(0,'#ffe14a',5*u);for(let i=0;i<6;i++)beam(W*(i+.5)/6,Math.sin(T*.9+i*1.3)*.4,F*.18,['#35d0ba38','#ffe14a38','#ff74ae38'][i%3]);box(0,0,W,10*u,K);for(let x=10*u;x<W;x+=24*u)poly([[x,0],[x+12*u,16*u],[x-12*u,16*u]],0,K,2.5);return['#a35bea','#7430b8']}
 box(0,0,W,F,'#1b2470');for(let i=0;i<50;i++)cir((i*.618%1)*W,((i*.377)%1)*F*.4,(i%3+1)*.7,'#ffffffc0');cir(W*.86,F*.17,17*u,'#fff3b0');cir(W*.86+7*u,F*.17-5*u,15*u,'#1b2470');
 for(let i=0;i<3;i++){const z=(T*.35+i*.37)%1,x=W*[.2,.62,.42][i],y=F*[.22,.16,.3][i];if(!calm.matches||i<2)for(let j=0;j<14;j++){const a=j*Math.PI/7,r=(calm.matches?.7:z)*42*u;c.globalAlpha=calm.matches?1:1-z;cir(x+Math.cos(a)*r,y+Math.sin(a)*r,2.6*u,['#ff74ae','#ffe14a','#35d0ba'][i])}c.globalAlpha=1}
 for(let r=0;r<4;r++){ell(W/2,F*(.5+r*.13)+F*.4,W*(.78-r*.05),F*.42,['#2b3590','#263085','#212a78','#1c256c'][r]);const n=Math.round(W/11);for(let i=0;i<n;i++){const a=Math.PI+(i+.5+r*.3)/n*Math.PI,x=W/2+Math.cos(a)*W*(.76-r*.05),y=F*(.5+r*.13)+F*.4+Math.sin(a)*F*.38;if(y<F)cir(x,y,1.9*u,STICK[(i+r+Math.floor(T*1.2+i/6))%3])}}
 rr(W/2-W*.26,F*.42,W*.52,F*.5,[W*.26,W*.26,0,0],'#ff3e8a');rr(W/2-W*.215,F*.5,W*.43,F*.44,[W*.215,W*.215,0,0],'#ffe14a');rr(W/2-W*.17,F*.58,W*.34,F*.36,[W*.17,W*.17,0,0],'#35d0ba');return['#4a56c4','#303a9c']}

// Dance moves, one for each beat. Arm angles: 0 hangs down, 3.1 points straight up. [left, right, lean, crouch]
const MOVES=[[.5,.5,0,6],[2.7,.6,-.1,0],[.5,.5,0,6],[.6,2.7,.1,0],[1.6,1.6,0,3],[2.8,2.8,0,0],[1.6,2.8,.1,3],[2.8,1.6,-.1,3],[.9,.9,-.14,5],[2.4,2.4,0,0],[.9,.9,.14,5],[2.4,2.4,0,0],[1.6,.4,-.08,4],[1.6,1.6,0,0],[.4,1.6,.08,4],[3,3,0,0]];
const REST=[.35,.35,0,0];
const pose=b=>{const i=Math.floor(b),z=Math.min(1,(b-i)/.38),e=1-(1-z)**3,A=MOVES[(i+15)%16],B=MOVES[i%16];return A.map((a,j)=>a+(B[j]-a)*e)};
function face(k,f){const ear='#ff9dc2';
 if(k==='tiger'||k==='bear'||k==='otter'||k==='racc')for(const s of[-1,1]){const r=k==='otter'?6:9;cir(s*20,-18,r,k==='racc'?'#5a463c':f,K,2.4);if(r>6)cir(s*20,-17,4.500,k==='racc'?'#8a7060':'#ffe0c0')}
 if(k==='cat')for(const s of[-1,1])poly([[s*8,-22],[s*25,-39],[s*27,-10]],f,K,2.4);
 if(k==='rabbit')for(const s of[-1,1]){ell(s*11,-42,8,23,f,K,2.4,s*.15);ell(s*11,-42,4,16,ear,0,0,s*.15)}
 ell(0,0,28,25,f,K,2.6);
 if(k==='tiger'){ell(0,10,15,10,'#fff');for(const a of[[[0,-24],[0,-14]],[[-9,-22],[-7,-14]],[[9,-22],[7,-14]],[[-27,-2],[-19,0]],[[27,-2],[19,0]],[[-25,7],[-19,7]],[[25,7],[19,7]]]){c.beginPath();c.moveTo(...a[0]);c.lineTo(...a[1]);P(0,K,3)}}
 if(k==='bear'||k==='otter')ell(0,9,13,10,'#efd2b4');
 if(k==='racc'){for(const s of[-1,1])ell(s*12,-1,10,8,'#5a463c',0,0,s*.35);ell(0,10,12,8,'#f1e4d8')}
 if(k==='bird'){ell(0,14,18,9,'#fff')}
 const dark=k==='racc'||k==='bird';for(const s of[-1,1]){cir(s*11,-3,dark?5.200:4.400,dark?'#fff':K);cir(s*11+(dark?0:1.300),dark?-3:-4.400,dark?2.700:1.500,dark?K:'#fff');cir(s*18,7,4.200,'#ff6fa590')}
 if(k==='bird')poly([[-7,4],[7,4],[0,14]],'#ffb02e',K,2);else{ell(0,5,4,3,K);c.beginPath();c.moveTo(-6,10);c.quadraticCurveTo(0,17,6,10);P(0,K,2.400)}
 if(k==='cat'||k==='otter')for(const s of[-1,1])for(const q of[0,5]){c.beginPath();c.moveTo(s*15,7+q);c.lineTo(s*31,4+q*1.700);P(0,K,1.300)}}
// feet at 0,0 and about 110 tall
function idol(k,f,o,p,tail){const[l,r,lean,dip]=p,step=lean*60;c.save();
 if(k==='tiger'||k==='cat'||k==='otter'||k==='racc'){c.beginPath();c.moveTo(16,-24);c.quadraticCurveTo(44+tail*4,-16,42+tail*7,-46);P(0,K,k==='racc'?17:12);P(0,k==='racc'?'#5a463c':f,k==='racc'?12:7)}
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*9,-30+dip);c.quadraticCurveTo(s*(14+dip),-16,s*13+step*.3,-6);P(0,K,15);P(0,o[2],10);ell(s*14+step*.3,-3,11,5.500,k==='bird'?'#ffb02e':'#fff',K,2.300)}
 c.translate(step*.5,dip);c.rotate(lean);
 rr(-21,-56,42,32,[13,13,8,8],o[0],K,2.600);box(-3,-54,6,29,o[1]);c.beginPath();c.moveTo(-20,-30);c.lineTo(20,-30);P(0,o[1],4);
 for(const s of[-1,1]){const a=s<0?l:r,x=s*18,y=-48,ex=x+Math.sin(a)*s*17,ey=y+Math.cos(a)*17,b=a+.35,hx=ex+Math.sin(b)*s*13,hy=ey+Math.cos(b)*13;c.beginPath();c.moveTo(x,y);c.lineTo(ex,ey);c.lineTo(hx,hy);P(0,K,14);P(0,o[0],9);cir(hx,hy,6.500,f,K,2.300)}
 c.save();c.translate(0,-76);c.rotate(-lean*.6);face(k,f);c.restore();c.restore()}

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
 ell(29,-42,6.500,8.500,'#35d0ba',K,2.400);c.beginPath();c.moveTo(29,-34);c.quadraticCurveTo(38,-10,55,-13);P(0,K,2.600);ell(56,-13,4.500,3.500,K);
 if(m==='dizzy')for(let i=0;i<3;i++){const a=(calm.matches?0:t/300)+i*2.1;cir(38+Math.cos(a)*26,-82+Math.sin(a)*6,3.4,'#ffe27a')}
 c.restore();c.restore()}
// where each member stands, in units of u from the middle: x, depth (0 back, 1 front)
const SPOT=[[-.92,.5],[.92,.5],[-1.75,.25],[1.75,.25],[0,0],[-1.36,-.2],[1.36,-.2]];
function draw(t){c.setTransform(dpr,0,0,dpr,0,0);small=H<190;const F=H*(small?.62:.64),live=playing&&Snd.beat!=null&&Snd.beat>=0,beat=live?Snd.beat:null;c.lineJoin=c.lineCap='round';
 const[a,b]=back(venue,F,t);c.fillStyle=grad(F,H,a,b);c.fillRect(0,F,W,H-F);box(0,F-2,W,4,'#1c114755');
 const u=Math.min(W/4.5,H/(small?2.35:2.9),135),s=u/108,cx=W/2,ground=H*(small?.9:.86);
 const p=beat!=null?pose(beat):mode==='happy'&&!calm.matches?pose((t-modeAt)/230+1):REST.map((x,i)=>i===3&&!calm.matches?1.5+Math.sin(t/420)*1.500:x);
 const order=on.map(i=>i).sort((x,y)=>SPOT[x][1]-SPOT[y][1]);
 for(const i of order){const m=PLAYERS[i],[sx,sy]=SPOT[i],age=Math.min(1,(t-(born[i]||0))/560),en=calm.matches?1:1-(1-age)**3,x=cx+sx*u+(1-en)*Math.sign(sx||1)*W*.6,y=F+u*(small?.1:.16)+sy*(ground-F)*.8;const o=venue?OUT[venue]:[OWN[i],'#fff',K],k=s*(.84+sy*.14);
  ell(x,y,u*.3,u*.06,'#1c114738');c.save();c.translate(x,y-(age<1&&!calm.matches?Math.sin(age*Math.PI)*u*.4:0));c.scale(k,k);idol(m[2],m[3],o,sx>0&&i%2?[p[0],p[1],p[2],p[3]]:p,calm.matches?0:Math.sin(t/300+i));c.restore()}
 const gy=ground+u*.05;ell(cx,gy,u*.6,u*.09,'#1c114740');c.save();c.translate(cx-u*.04,gy);c.scale(s*.98,s*.98);if(beat!=null&&!calm.matches)c.rotate(Math.sin(beat*Math.PI)*.05);gok(mode,t,beat);c.restore();
 // a sea of light sticks
 const n=Math.min(Math.round(W/9),Math.round(fans/36)+(fans?4:0)),up=beat!=null||mode==='happy';for(let i=0;i<n;i++){const h=(i*7919)%97/97,back=i%2,x=((i*.618034)%1)*W,y=H+u*.07-back*u*.12,r=u*(.095+h*.025),sw=calm.matches?0:Math.sin((beat??t/900)*Math.PI*(up?1:.5)+(i%3))*.28,col=STICK[i%3];cir(x,y-r*.6,r,back?'#3a2d78':K);ell(x,y+r,r*1.500,r*1.100,back?'#3a2d78':K);if(i%4!==3){c.save();c.translate(x+r*1.100,y);c.rotate(sw);rr(-r*.16,-r*2.300,r*.32,r*2.300,r*.16,'#fff');if(venue>3){c.globalAlpha=.3;cir(0,-r*2.700,r*1.050,col);c.globalAlpha=1}cir(0,-r*2.700,r*.62,col,'#fff',1.200);c.restore()}}
 for(const q of bits){c.globalAlpha=Math.min(1,Math.max(0,q.l));if(q.n)heartAt(q.x,q.y,.75,q.f);else{c.save();c.translate(q.x,q.y);c.rotate(q.a);box(-4,-2.500,8,5,q.f);c.restore()}}c.globalAlpha=1;
 if(cur){const k=(performance.now()-curT)/1000,w=k<.35?k/.35:k<.75?1:Math.max(0,1-(k-.75)/.4);if(k>=.4&&venue!==cur.v)venue=cur.v;if(k>1.150)cur=0;const n=6,h=H/n;for(let i=0;i<n;i++){const ww=W*Math.min(1,w*1.25);box(i%2?W-ww:0,i*h-1,ww,h+2,['#ff3e8a','#ffe14a','#35d0ba'][i%3])}if(w>.95&&cur){const z=Math.min(40,W/9);rr(W*.06,H*.5-z*.95,W*.88,z*1.9,z*.4,K);write(VENUES[cur.v].name,W/2,H*.5,z,'#fff')}}}
function tick(t){raf=0;if(!W||document.hidden)return;for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=b.n?-.01:.09;b.a+=b.n?.01:.12;b.l-=b.n?.012:.009}bits=bits.filter(b=>b.l>0);if(playing&&Snd.beat!=null&&!calm.matches&&Math.random()<.09)bits.push({x:W/2+(Math.random()-.5)*W*.6,y:H*.5,vx:(Math.random()-.5),vy:-1.200,a:0,l:1,n:1,f:['#fff','#ff74ae','#ffe14a'][Math.random()*3|0]});
 if(mode==='happy'&&t-modeAt>1600)mode='idle';draw(t);if(!calm.matches||cur||playing)raf=requestAnimationFrame(tick)}
const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
const fit=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;draw(performance.now());kick()};
globalThis.Stage={VENUES,PLAYERS,idx,
 init(el){cv=el;c=cv.getContext('2d');const sizeRO=new ResizeObserver(fit);sizeRO.observe(cv);document.addEventListener('visibilitychange',kick);document.fonts?.ready.then(kick);fit()},
 mood(m){mode=m;modeAt=performance.now();if(m==='happy'&&!calm.matches)for(let i=0;i<46;i++)bits.push({x:Math.random()*W,y:-10-Math.random()*50,vx:(Math.random()-.5)*2,vy:1+Math.random()*2,a:Math.random()*6,l:1.300,f:['#ffe14a','#ff3e8a','#35d0ba','#fff','#8a4be0'][i%5]});kick()},
 set(n,players){fans=n;on=[...players];born={};venue=idx(n);cur=0;bits=[];kick()},
 add(n,i){fans=n;if(i!=null&&!on.includes(i)){on.push(i);born[i]=performance.now()}const v=idx(n);if(v!==venue){if(calm.matches)venue=v;else{cur={v};curT=performance.now()}}kick()},
 playing(p){playing=p;kick()}};
}
