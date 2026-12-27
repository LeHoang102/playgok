// Pictures, all drawn for this game: no logos, no real light stick designs and no likenesses of real people.
// Icons sit in a 100 x 100 box. Art.row('cd stick:Label say=Text_here') lines them up. Never show the answer.
{
const K='#1c1147',W='#fff',Y='#ffe14a',YD='#e0a800',P='#ff3e8a',PL='#ffb3d1',PD='#b3125f',M='#35d0ba',MD='#0e8a7c',B='#3f6bff',BL='#a9c4ff',V='#8a4be0',O='#ff8a3c',R='#f0364a',G='#9aa6bd',GL='#dfe5f0',BR='#a8662f',S='#f6cfa3',N='#5bb45f';
const c=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const e=(x,y,a,b,f,s,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${s===0?' stroke="none"':''} ${o}/>`;
const r=(x,y,w,h,f,q=0,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const p=(d,f,s)=>`<path d="${d}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const l=(d,s=K,w=2.6)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const g=(t,x)=>`<g transform="${t}">${x}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const heart=(x,y,k,f,s)=>g(`translate(${x} ${y}) scale(${k})`,p('M0 9C-14-1-11-13-4-12-1-12 0-9 0-7 0-9 1-12 4-12 11-13 14-1 0 9z',f,s));
const star=(x,y,R,f,s)=>p('M'+rep(10,i=>{const q=i%2?R*.45:R,a=-Math.PI/2+i*Math.PI/5;return`${(x+q*Math.cos(a)).toFixed(1)} ${(y+q*Math.sin(a)).toFixed(1)}${i<9?'L':'z'}`}),f,s);
// Text that shrinks to fit. Hangul letters are about twice as wide as Latin ones.
const wide=s=>[...s].reduce((n,ch)=>n+(ch>'\u1100'?1:ch===' '?.3:/[A-Z0-9]/.test(ch)?.64:.52),0);
const word=(s,x,y,w,max=40,f=K)=>{const z=Math.min(max,w/wide(s));return`<text x="${x}" y="${(y+z*.36).toFixed(1)}" style="font:400 ${z.toFixed(1)}px 'Black Han Sans','Nunito',sans-serif;fill:${f};stroke:none;text-anchor:middle">${esc(s)}</text>`};
const lines2=(s,x,y,w,max,f)=>{const a=s.split(' ');if(a.length<2||wide(s)*max<=w)return word(s,x,y,w,max,f);let best=1,d=1e9;for(let i=1;i<a.length;i++){const q=Math.max(wide(a.slice(0,i).join(' ')),wide(a.slice(i).join(' ')));if(q<d){d=q;best=i}}const z=Math.min(max,w/d);return word(a.slice(0,best).join(' '),x,y-z*.54,w,z,f)+word(a.slice(best).join(' '),x,y+z*.54,w,z,f)};
const person=(x,y,k,f,h=K)=>g(`translate(${x} ${y}) scale(${k})`,p('M-16 34q0-22 16-22t16 22z',f)+c(0,0,11,S)+p('M-12 1q-1-14 12-14t12 14q-6-7-12-7T-12 1z',h));
const T={ // icons with text
say:s=>p('M6 18q0-10 10-10h68q10 0 10 10v42q0 10-10 10H44L28 88l2-18H16Q6 70 6 60z',W)+lines2(s,50,39,76,34),
sign:s=>r(3,22,94,46,P,7)+r(8,27,84,36,W,4)+lines2(s,50,45,76,28)+l('M20 68v24M80 68v24',K,4),
cal:s=>r(8,16,84,74,W,8)+p('M8 38V24q0-8 8-8h68q8 0 8 8v14z',P)+l('M28 8v16M72 8v16',K,5)+word(s,50,64,72,34),
tile:s=>r(6,6,88,88,Y,16)+lines2(s,50,50,74,56),
num:s=>c(50,50,42,B)+word(s,50,50,62,46,W)};
const stick=f=>r(43,50,14,42,W,6)+r(43,62,14,6,f,0)+c(50,32,25,f)+c(42,23,6,'#ffffffb0',0)+star(50,33,12,W);
const I={
stick:()=>stick(M),stickp:()=>stick(P),sticky:()=>stick(Y),
goldstick:()=>stick(Y)+l('M12 20l8 5M88 20l-8 5M14 52l8-5M86 52l-8-5',YD,4),
crowd:()=>rep(3,i=>g(`translate(${-32+i*32} ${i%2?-6:6}) scale(1)`,r(46.5,34,7,30,W,3)+c(50,24,11,[M,P,Y][i])))+rep(4,i=>c(14+i*24,80,14,K,0))+p('M0 96q4-14 14-14t14 14q4-14 12-14t12 14q4-14 12-14t12 14q4-14 12-14t12 14z',K,0),
cd:()=>c(50,50,42,GL)+p('M50 50L20 20A42 42 0 0 1 50 8z',PL,0)+p('M50 50L80 80A42 42 0 0 1 50 92z',BL,0)+c(50,50,42,'none')+c(50,50,14,W)+c(50,50,5,K),
album:()=>c(64,50,30,GL)+c(64,50,8,W)+r(8,14,58,72,P,4)+heart(37,50,1.7,Y),
mic:()=>g('rotate(35 50 50)',p('M42 44h16l-4 48h-8z',K)+c(50,28,20,G)+l('M32 22q18 8 36 0M31 32q19 8 38 0M44 10q-6 18 0 38M56 10q6 18 0 38',K,1.8)+r(38,42,24,8,Y,3)),
headset:()=>l('M18 56V46a32 32 0 0 1 64 0v10',K,8)+l('M18 56V46a32 32 0 0 1 64 0v10',P,3.5)+r(10,48,18,28,M,8)+r(72,48,18,28,M,8)+l('M20 76q4 14 24 12',K,4)+e(50,87,9,6,K),
photo:()=>g('rotate(-9 50 50)',r(22,8,56,84,W,6)+r(27,13,46,62,PL,3)+person(50,42,.95,P)+heart(66,82,.55,P)),
trophy:()=>p('M28 10h44v24q0 24-22 26-22-2-22-26z',Y)+l('M28 18H12q0 24 20 26M72 18h16q0 24-20 26',K,4)+r(45,60,10,16,YD)+r(28,76,44,14,K,3)+star(50,33,12,W),
award:()=>c(50,18,9,Y)+p('M38 30h24l-4 34H42z',Y)+l('M50 40v20',YD,3)+r(34,64,32,8,YD,2)+r(28,72,44,18,K,4),
gramo:()=>p('M36 62Q30 40 62 34L90 8q4 34-24 46-12 4-14 12z',Y)+r(22,64,52,26,BR,4)+c(48,77,6,YD),
balloon:()=>l('M50 66Q42 80 52 96')+e(50,38,26,31,W)+p('M44 74h12l-6-9z',W)+e(41,28,5,9,GL,0,'transform="rotate(20 41 28)"'),
balloons:()=>l('M28 60Q44 78 50 96M72 60Q56 78 50 96M50 50V96')+e(26,40,17,21,P)+e(74,40,17,21,B)+e(50,28,18,22,Y),
tv:()=>l('M34 6l16 16L66 6',K,4)+r(6,20,88,62,K,9)+r(13,27,74,48,PL,4)+person(50,45,.85,B)+star(26,38,6,Y)+star(74,38,6,Y)+l('M26 82v10M74 82v10',K,5),
mirror:()=>r(6,8,88,76,BL,4)+l('M36 8v76M65 8v76',K,2.6)+l('M14 34L28 18M44 60L58 44M74 34L88 18',W,4)+p('M0 84h100v10H0z',BR),
stage:()=>p('M20 8L2 74h30zM80 8L98 74H68z','#ffe14a90',0)+r(10,6,80,9,K,3)+c(22,15,6,Y)+c(50,15,6,P)+c(78,15,6,M)+person(50,40,.9,P)+p('M4 72h92l-8 20H12z',V)+l('M8 81h84',W,2),
globe:()=>c(50,50,41,BL)+p('M24 24q18-6 24 6t-10 16-12 12-14-12q0-14 12-22zM58 52q16-4 24 6-4 18-20 24-10-6-6-14-6-8 2-16zM62 14q14 4 22 18-12 6-20-2t-2-16z',N)+c(50,50,41,'none'),
chart:()=>r(6,8,88,82,W,6)+r(18,56,14,24,M)+r(42,40,14,40,B)+r(66,22,14,58,P)+l('M16 44L40 28L58 26L84 12',K,3)+l('M74 11h11v10',K,3),
phone:()=>r(26,4,48,92,K,9)+r(31,12,38,70,W,2)+p('M42 34v24l20-12z',R)+c(50,89,3,W),
clock:()=>c(50,50,41,W)+l('M50 50V24M50 50L68 60',K,5)+rep(12,i=>c(50+33*Math.cos(i*Math.PI/6),50+33*Math.sin(i*Math.PI/6),2.2,K,0)),
people:()=>person(26,38,1,P)+person(74,38,1,M)+person(50,46,1.25,Y),
line:()=>rep(5,i=>person(12+i*19,44+(i%2)*5,.72,[P,M,Y,B,V][i])),
seven:()=>rep(4,i=>person(17+i*22,26,.68,[P,M,Y,B][i]))+rep(3,i=>person(28+i*22,60,.72,[V,O,R][i])),
centre:()=>person(20,34,.8,G)+person(80,34,.8,G)+person(50,40,1.35,P)+l('M50 2v12M44 8l6 7 6-7',K,3.4),
baby:()=>person(20,28,1.05,G)+person(80,28,1.05,G)+person(50,56,.95,P)+l('M50 14v18M43 26l7 8 7-8',K,3.4),
heart:()=>heart(50,54,3.5,P)+e(32,36,5,8,'#ffffffb0',0,'transform="rotate(30 32 36)"'),
hearts:()=>heart(34,42,2,P)+heart(68,64,2,M),
finger:()=>heart(50,16,1,P)+p('M36 92V70Q24 58 28 48q6-5 12 5l5 6 5-26q3-8 10-5 4 3 3 9l-3 13q10-9 15-3 3 4-4 11L62 74v18z',S),
star:()=>star(50,53,46,Y),stars:()=>star(36,40,28,Y)+star(74,70,18,P)+star(78,24,11,M),
crown:()=>p('M8 78L4 28l24 20L50 12l22 36 24-20-4 50z',Y)+r(8,76,84,14,YD,3)+c(50,64,6,P)+c(26,65,4,M)+c(74,65,4,M),
bomb:()=>g('rotate(16 50 50)',rep(3,i=>r(20+i*20,34,20,56,R,4)+r(20+i*20,34,20,8,PD,3))+r(18,56,64,12,K)+l('M50 34Q50 16 66 16',K,4))+star(62,14,11,Y),
butter:()=>p('M10 52l16-22h56l10 22z',Y)+r(10,52,82,24,Y,2)+p('M10 52h22v24H10z','#fff6bd')+e(50,82,48,8,GL)+r(10,52,82,24,'none',2),
sea:()=>c(72,24,14,Y)+p('M0 52q12-12 25 0t25 0 25 0 25 0v44H0z',B)+l('M0 68q12-12 25 0t25 0 25 0 25 0M0 82q12-12 25 0t25 0 25 0 25 0',W,3)+c(38,42,9,S)+l('M44 50l20-14',S,7),
horse:()=>p('M30 92Q26 60 40 48L22 52q-12-2-12-12L36 20l4-14 10 10q26 6 30 36l2 40z',BR)+p('M50 16q30 6 34 44l-10-6-4-10-8 0-4-12-8-2z',K)+c(38,30,3.4,K,0)+l('M14 44L52 40L58 62',Y,4),
building:()=>r(16,8,40,84,BL,3)+r(56,28,30,64,PL,3)+rep(12,i=>r(22+i%3*11,16+(i>>1>>1)*0+Math.floor(i/3)*17,7,10,Y,1))+rep(6,i=>r(62+i%2*11,36+(i>>1)*16,7,9,W,1))+r(30,80,12,12,K),
cherry:()=>l('M32 62Q38 26 62 10Q70 34 70 60',N,5)+c(30,72,18,R)+c(70,72,18,R)+c(24,66,4,W,0)+c(64,66,4,W,0),
planet:()=>c(50,50,27,V)+p('M26 42q24 10 50-2M24 56q26 12 52 0',V)+e(50,52,47,13,'none',1,'transform="rotate(-18 50 52)"')+l('M27 38A27 27 0 0 1 73 36',V,8)+star(14,16,7,Y)+star(86,82,6,Y),
gem:()=>p('M22 14h56l18 24L50 92 4 38z',BL)+p('M22 14L34 38 50 14 66 38 78 14M4 38h92M34 38l16 54 16-54','none'),
ship:()=>l('M50 10v56',K,4)+p('M52 12q28 8 24 40-12 4-24 2z',W)+p('M48 18Q24 26 24 52q12 4 24 0z',K)+p('M6 62h88q-6 26-24 26H28Q10 88 6 62z',BR)+l('M2 92q12-8 24 0t24 0 24 0 24 0',B,5),
shield:()=>p('M50 6l38 12q2 52-38 76Q10 70 12 18z',B)+star(50,46,22,Y),
snake:()=>l('M20 86H66q18 0 18-14T66 58H40q-18 0-18-14t18-14h16',K,17)+l('M20 86H66q18 0 18-14T66 58H40q-18 0-18-14t18-14h16','#3d3280',11)+e(64,28,17,12,'#3d3280')+c(68,24,3.4,Y,0)+l('M80 30l10 3M80 30l9-5',R,3),
hanger:()=>l('M50 24V16q8-2 6-8t-10-2',K,3.4)+p('M50 24L88 46H12z',G)+p('M28 46h44l4 48H54l-4-26-4 26H24z',B)+l('M28 56h44M50 46v22',W,2),
lion:()=>rep(12,i=>c(50+32*Math.cos(i*Math.PI/6),50+32*Math.sin(i*Math.PI/6),13,O))+c(50,50,32,Y,0)+c(39,44,4,K,0)+c(61,44,4,K,0)+p('M43 56h14l-7 8z',K)+l('M50 64q-6 10-14 4M50 64q6 10 14 4'),
tiger:()=>c(24,24,12,O)+c(76,24,12,O)+c(50,52,38,O)+e(50,66,20,15,W,0)+l('M50 16v14M40 18l3 10M60 18l-3 10M14 50h13M15 60l12-2M86 50H73M85 60l-12-2',K,4)+c(36,46,4.5,K,0)+c(64,46,4.5,K,0)+p('M44 58h12l-6 7z',K)+l('M50 65q-5 8-12 4M50 65q5 8 12 4'),
bunny:()=>e(36,26,9,24,W)+e(64,26,9,24,W)+e(36,28,4,15,PL,0)+e(64,28,4,15,PL,0)+c(50,62,30,W)+c(39,58,4,K,0)+c(61,58,4,K,0)+p('M46 67h8l-4 5z',P)+c(30,68,5,PL,0)+c(70,68,5,PL,0),
magnet:()=>p('M14 12h22v40q0 14 14 14t14-14V12h22v40q0 38-36 38T14 52z',R)+r(14,12,22,16,GL)+r(64,12,22,16,GL),
guitar:()=>g('rotate(35 50 50)',p('M46 0h8v46h-8z',K)+p('M50 44c-10-3-17 2-16 10 1 6 3 7 1 11-3 5-8 7-8 14 0 10 11 13 23 13s23-3 23-13c0-7-5-9-8-14-2-4 0-5 1-11 1-8-6-13-16-10z',O)+c(50,64,7,K)+l('M42 82h16',K,4)+l('M48 2V82M52 2V82',W,1)),
radish:()=>p('M36 26q14-8 28 0 14 18 4 40Q62 84 50 96 38 84 32 66q-10-22 4-40z',W)+p('M36 26q14-8 28 0l5 11q-19 9-38 0z','#c9ef9b')+l('M50 24V6M46 24Q38 14 26 10M54 24Q62 14 74 10',N,7),
candy:()=>p('M22 50L4 34v32zM78 50l18-16v32z',P)+c(50,50,28,PL)+l('M50 22q16 14 0 28t0 28M28 34q14 2 22 16M72 66q-14-2-22-16',P,5),
flower:()=>rep(5,i=>e(50+20*Math.cos(i*1.257-1.57),42+20*Math.sin(i*1.257-1.57),15,15,PL))+c(50,42,11,Y)+l('M50 72v24M50 88q14-2 16-12',N,5),
moon:()=>r(0,0,100,100,'#2a1b6b',16)+p('M62 16A36 36 0 1 0 84 66 30 30 0 1 1 62 16z',Y)+star(74,30,8,W)+star(26,22,5,W),
sun:()=>rep(8,i=>g(`rotate(${i*45} 50 50)`,p('M44 16h12L50 2z',O)))+c(50,50,28,Y),
bolt:()=>p('M58 2L18 56h24l-8 42 48-58H54z',Y),
bang:()=>rep(3,i=>g(`translate(${-28+i*28} ${i%2*-8+4})`,p('M42 8h16l-4 54h-8z',[P,Y,M][i])+c(50,78,8,[P,Y,M][i]))),
boom:()=>p('M50 2l10 22 24-14-6 26 20 12-22 10 10 26-24-10-8 24-12-22-26 14 8-26L2 52l22-12L14 12l26 12z',O)+star(50,48,20,Y),
card:()=>g('rotate(-8 50 50)',r(24,8,52,84,W,6)+heart(50,54,2,R)+word('Q',35,22,14,20,R)),
robot:()=>l('M50 18V6',K,4)+c(50,6,5,P)+r(16,18,68,54,BL,12)+r(26,30,48,26,K,8)+c(40,43,6,M,0)+c(60,43,6,M,0)+r(34,72,32,20,V,4)+l('M8 38v16M92 38v16',K,6),
ear:()=>p('M30 40q0-30 26-30t24 30q-2 18-14 26-4 24-22 24-14 0-14-14',S)+l('M42 42q0-18 14-18t12 18q-14 0-12 14',BR,3.4)+c(48,62,9,M)+l('M48 70Q50 88 70 96',K,4),
notes:()=>r(8,12,84,76,W,6)+rep(4,i=>l(`M20 ${30+i*14}h${[54,42,58,34][i]}`,G,4))+l('M62 78L90 36l8 6-28 42-10 4z',K,2)+p('M62 78L90 36l8 6-28 42-10 4z',Y),
door:()=>r(20,6,60,88,M,4)+r(30,16,40,30,W,2)+c(70,56,4,Y)+star(50,31,11,P),
hangul:()=>r(4,4,44,44,P,9)+r(52,4,44,44,M,9)+r(4,52,44,44,B,9)+r(52,52,44,44,Y,9)+word('ㄱ',26,26,32,32,W)+word('ㅏ',74,26,32,32)+word('ㅎ',26,74,32,32,W)+word('ㅗ',74,74,32,32),
king:()=>p('M14 96q0-34 36-34t36 34z',R)+c(50,80,9,Y)+c(50,42,20,S)+p('M34 30q0-20 16-20t16 20z',K)+r(24,26,52,8,K,4)+c(43,42,2.4,K,0)+c(57,42,2.4,K,0)+p('M42 54q8 4 16 0l-8 18z',K),
sad:()=>c(50,50,42,Y)+l('M24 38h18M58 38h18',K,5)+l('M33 38v24M67 38v24',B,7)+l('M38 76q12-10 24 0',K,4),
film:()=>r(8,34,84,56,K,5)+g('rotate(-10 10 34)',r(8,18,84,16,W,3)+rep(4,i=>p(`M${14+i*20} 18h10l-8 16H${6+i*20+2}z`,K,0)))+star(50,62,17,Y),
sword:()=>g('rotate(45 50 50)',p('M45 4l5-8 5 8v58H45z',BL)+r(32,62,36,8,Y,3)+r(46,70,8,20,V,3)+c(50,94,6,Y))+g('rotate(-45 50 50)',p('M45 4l5-8 5 8v58H45z',PL)+r(32,62,36,8,Y,3)+r(46,70,8,20,V,3)+c(50,94,6,Y)),
two:()=>person(28,38,1.2,V)+person(72,38,1.2,P)+word('+',50,46,20,30),
shoes:()=>p('M8 74V48q12 6 22 2l18 14q22 2 26 10v6H8z',P)+r(6,76,70,9,W,4)+l('M34 54l-6 7M42 60l-6 7',W,3.4)+p('M44 46V20q10 6 20 2l14 14q16 2 18 10v4H44z',M)+r(44,48,53,8,W,4),
kimbap:()=>rep(3,i=>c(26+i*24,[60,40,60][i],22,K)+c(26+i*24,[60,40,60][i],17,W,0)+c(21+i*24,[57,37,57][i],5,O,0)+c(31+i*24,[57,37,57][i],5,Y,0)+c(26+i*24,[66,46,66][i],5,N,0)),
pass:()=>r(20,8,60,84,B,6)+c(50,42,18,'none')+l('M32 42h36M50 24q-14 18 0 36M50 24q14 18 0 36',Y,2.4)+l('M34 74h32',Y,4),
q:()=>r(8,8,84,84,PL,18)+word('?',50,50,60,62,PD)};
const icon=n=>{const i=n.indexOf('='),k=i<0?n:n.slice(0,i);if(i>=0&&T[k])return T[k](n.slice(i+1).replace(/_/g,' '));if(!I[k])throw Error('no icon '+n);return I[k]()};
const wrap=x=>`<g stroke="${K}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${x}</g>`;
const row=(str,alt='Picture for the question')=>{const a=str.trim().split(/\s+/),n=a.length;return`<svg class="pic" viewBox="0 -8 ${n*114} 116" role="img" aria-label="${alt}">${a.map((k,i)=>g(`translate(${i*114+7} 0)`,wrap(icon(k)))).join('')}</svg>`};
globalThis.Art={icon:n=>wrap(icon(n)),row,names:Object.keys(I),INK:K};
}
