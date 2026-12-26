// Pictures. Icons are drawn in a 100 x 100 box. Art.row('violin flute:Label') lines icons up; never label the answer.
// Art.staff('C4q D4e | Rq') draws music: letter, accidental, octave, length (w h q e s), optional dot.
{
const K='#2b1230',W='#fff',WD='#c9713a',WL='#e79a5c',WX='#8c4420',Y='#ffc53d',YD='#d18a12',YL='#ffe39a',R='#ef4b4b',RD='#b52a3c',T='#1fb5a8',TD='#0f7f7a',M='#c4cfd8',MD='#8595a3',B='#3a2440',C='#fff1dc',P='#f58fb0',G='#5bb45f',S='#8fd8ee';
const c=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const e=(x,y,a,b,f,s,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${s===0?' stroke="none"':''} ${o}/>`;
const r=(x,y,w,h,f,q=0,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const p=(d,f,s)=>`<path d="${d}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const l=(d,s=K,w=2.4)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const g=(t,x)=>`<g transform="${t}">${x}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const tube=(d,f,w,hi)=>l(d,K,w+4.6)+l(d,f,w)+(hi?l(d,hi,w*.28):'');
const lines=(n,x0,dx,y0,y1,s=K,w=1.2)=>l(rep(n,i=>`M${x0+i*dx} ${y0}V${y1}`),s,w);
// bowed string body, upright, centred on x=50
const fiddle=(pin)=>(pin?l('M50 88v11',K,3):'')+p('M50 38c-10-3-20 1-19 11 1 7 5 8 5 13s-9 7-9 16c0 10 12 13 23 13s23-3 23-13c0-9-9-11-9-16s4-6 5-13c1-10-9-14-19-11z',WD)+p('M50 41c-8-2-15 0-15 8 0 6 5 8 5 14s-9 8-9 15c0 4 2 6 5 8-1-14 8-14 9-24 0-9-2-14 5-21z',WL,0)+l('M41 58q-5 5-1 12M59 58q5 5 1 12',K,2.4)+p('M47 14h6l2 50h-10z',B)+r(43,69,14,3,YL,1)+p('M46 74h8l2 13H44z',B)+lines(4,47.2,1.9,16,74,'#f3e6d6',.8)+p('M46 14q-2-12 5-11t3 11z',WX)+l('M41 8h5M54 11h6M41 13h5',K,3);
const bow=g('rotate(24 80 50)',l('M80 8V92',WX,3.4)+l('M84 10V90','#f7ead6',2)+r(78,82,8,8,B,1));
const cup=(x,y)=>p(`M${x} ${y-13}q-9 11-24 11v5q15 0 24 11z`,Y);
const drumTop=(x,y,a,b,f=C)=>e(x,y,a,b,f);
const barrel=(x,y,w,h,f,b=8)=>p(`M${x} ${y}v${h}a${w/2} ${b} 0 0 0 ${w} 0v-${h}z`,f);
const keysH=(x,y,w,h,n)=>r(x,y,w,h,W,1)+l(rep(n-1,i=>`M${x+w/n*(i+1)} ${y}v${h}`),K,1.2)+rep(n-1,i=>[2,6].includes(i%7)?'':r(x+w/n*(i+1)-w/n*.3,y,w/n*.6,h*.6,K,0,0));
const wind=(f,bell,rings,holes,top)=>g('rotate(38 50 50)',r(46,14,8,66,f,3)+(bell?p('M46 74q-1 12-8 18h24q-7-6-8-18z',f):'')+rep(rings,i=>r(44.5,20+i*(56/rings),11,3.4,M,1))+rep(holes,i=>c(50,27+i*8,2.5,holes>6?M:K,holes>6?1:0))+(top||''));
const note=(x,y,k=1,f=K)=>g(`translate(${x} ${y}) scale(${k})`,e(0,0,8,6,f,0,'transform="rotate(-20)"')+l('M7-2V-30',f,3)+l('M7-30q3 9 11 11q3 6-1 12',f,3.4));
const lute=(n,body)=>g('rotate(35 50 50)',p('M46 2h8l1 50H45z',B)+body+lines(n,50-(n-1)*.9,1.8,6,76,'#fff3df',.8)+r(43,72,14,4,B,1)+p('M44 1h12l-1-9H45z',WX)+rep(2,i=>l(`M40 ${-1-i*5}h4M56 ${-1-i*5}h4`,K,3)));
const I={
q:()=>r(14,14,72,72,'#ffe1ea',16)+`<text x="50" y="67" class="qm">?</text>`,
violin:()=>g('rotate(-14 50 50)',fiddle())+bow,viola:()=>g('rotate(-14 50 50)',fiddle())+bow,cello:()=>fiddle(1)+bow,bass:()=>fiddle(1),
guitar:()=>lute(6,p('M50 38c-10-3-17 2-16 10 1 6 3 8 1 12-3 5-9 8-9 16 0 12 12 15 24 15s24-3 24-15c0-8-6-11-9-16-2-4 0-6 1-12 1-8-6-13-16-10z',WL)+c(50,60,7.5,B)+p('M46 6h8v44h-8z',B,0)),
eguitar:()=>lute(6,p('M50 50c-8 4-14-12-22-8-6 3 0 13 0 19 0 7-7 9-6 17 2 12 17 13 28 13s26-1 28-13c1-8-6-10-6-17 0-6 4-12-1-15-7-3-13 8-21 4z',R)+r(41,58,18,4,B,1)+r(41,65,18,4,B,1)+c(66,78,3,YL)+c(66,86,2.5,YL)),
ukulele:()=>g('translate(12 12) scale(.8)',lute(4,p('M50 44c-9-3-15 2-14 9 1 5 2 6 1 10-2 5-8 6-8 13 0 11 11 13 21 13s21-2 21-13c0-7-6-8-8-13-1-4 0-5 1-10 1-7-5-12-14-9z',Y)+c(50,62,6,B)+p('M46 6h8v50h-8z',B,0))),
banjo:()=>lute(5,c(50,68,23,M)+c(50,68,18.5,C)+rep(10,i=>c(50+20.7*Math.cos(i*.628),68+20.7*Math.sin(i*.628),1.3,K,0))+p('M45.500 6h9l.5 48h-10z',B,0)),
balalaika:()=>lute(3,p('M50 42L18 90q32 8 64 0z',WL)+c(50,64,4,B)),
sitar:()=>g('rotate(28 50 50)',c(50,6,7,WL)+p('M44 4h12v58H44z',WX)+rep(9,i=>l(`M42 ${12+i*5}h16`,Y,1.8))+p('M50 56c-13 0-20 9-20 19s9 17 20 17 20-7 20-17-7-19-20-19z',WD)+p('M37 70q3-10 12-11-7 8-7 26-7-5-5-15z',WL,0)+r(43,77,14,4,C,1)+lines(4,47,2,2,84,'#fff3df',.8)+rep(5,i=>l(`M57 ${14+i*9}h7`,K,3))),
erhu:()=>r(48,4,4,76,WX,1)+l('M52 14h12M52 24h12',K,4)+p('M38 74l5-8h16l5 8-5 8H43z',WD)+e(51,74,6,7,'#8fa06a')+r(40,82,24,5,B,2)+l('M53 16V70M56 26V70',W,1.2)+l('M55 72Q80 50 74 10',WX,3)+l('M54 68L74 10','#f7ead6',1.6),
koto:()=>g('rotate(-14 50 50)',p('M4 46q46-12 92 0v13q-46-10-92 0z',WL)+l(rep(5,i=>`M7 ${47+i*2.300}q43-11 86 0`),K,.9)+rep(7,i=>p(`M${20+i*9} ${50-Math.sin((i+1)/8*3.1)*5+(i%2)*3}l3-7 3 7z`,W))+r(8,60,6,10,WX,1)+r(86,60,6,10,WX,1)),
danbau:()=>p('M8 68h78l6 10H6z',WD)+l('M12 70h70',WL,3)+l('M16 68Q20 30 6 14',K,3.4)+p('M11 48q0-9 7-9t6 9l-2 7h-9z',Y)+l('M18 46L82 68',W,1.8)+l('M18 46L82 68',K,.8)+r(78,60,8,9,B,2)+c(30,73,1.6,K,0),
harp:()=>p('M22 90L30 12h8L34 90z',Y)+p('M30 12q12-10 20 4t30 0l4 8q-16 14-32 4T34 24z',Y)+p('M34 90Q70 74 80 22l5 2Q80 80 46 92z',WL)+l(rep(9,i=>`M${38+i*4.6} ${25+Math.sin(i*.8)*3+(i>5?2:0)}V${86-i*i*.55}`),K,1.1)+r(18,88,34,7,YD,3),
piano:()=>l('M22 60v32M78 60v32M52 60v28',K,5)+p('M12 50L20 8Q46 0 58 20T88 44z',B)+p('M18 46L25 13Q46 8 54 24T80 43z','#5d3a66',0)+l('M66 50L58 24',YL,2)+r(10,46,80,17,B,3)+keysH(15,53,70,9,14)+r(36,84,20,5,YD,2),
upright:()=>r(14,14,72,76,WD,4)+r(20,20,60,24,WL,2)+r(10,50,80,14,B,2)+keysH(14,53,72,10,14)+r(20,70,60,14,WX,2)+l('M46 84v6M54 84v6',Y,3),
organ:()=>rep(9,i=>{const h=[30,42,54,66,74,66,54,42,30][i];return r(8+i*9.500,78-h,8,h,i%2?Y:YL,3)+p(`M${10+i*9.500} 66h4l-2 6z`,K,0)})+r(6,74,88,20,WX,3)+keysH(24,78,52,8,12),
accordion:()=>g('rotate(-6 50 50)',p('M30 22h40v56H30z',R)+l(rep(6,i=>`M${34+i*6.500} 20v60`),K,2)+l(rep(6,i=>`M${37+i*6.500} 22v56`),'#ff9d8c',1.4)+r(8,18,22,64,RD,5)+r(70,18,22,64,RD,5)+r(74,22,8,56,W,1)+l(rep(8,i=>`M74 ${28+i*6.500}h8`),K,1.2)+rep(12,i=>c(14+i%2*9,28+(i>>1)*9,2.6,YL))),
harmonica:()=>g('rotate(-10 50 50)',r(8,36,84,28,M,7)+r(8,45,84,11,B,2)+rep(9,i=>r(12+i*8.6,47,5.500,7,W,1,0))+l('M18 41h64',W,2)),
trumpet:()=>tube('M10 44H78M34 44Q22 44 22 54t12 10H60Q70 64 70 54t-10-10',Y,5,YL)+cup(94,44)+r(3,40,8,8,M,2)+rep(3,i=>r(38+i*8,34,6,34,YL,2)+l(`M${41+i*8} 34v-6`,K,2.4)+c(41+i*8,27,2.6,M)),
trombone:()=>tube('M8 34H78Q90 34 90 44T78 54H30',Y,4,YL)+tube('M30 54Q22 54 22 62t8 8H60',Y,4,YL)+p('M94 70q-20 0-36-3v6q16-3 36 10z',Y)+p('M58 66q24 0 36-13v34q-12-13-36-15z',Y)+r(3,30,7,8,M,2)+l('M62 34v20M54 34v20',K,3.400),
horn:()=>tube('M26 16Q40 16 48 24',Y,4,YL)+`<circle cx="46" cy="50" r="25" fill="none" stroke="${K}" stroke-width="10"/><circle cx="46" cy="50" r="25" fill="none" stroke="${Y}" stroke-width="5.500"/>`+tube('M34 44q12-10 22 2t-6 18q-14 0-14-12',Y,4,YL)+p('M62 60q10 10 6 36 20-2 28-28-22 2-28-14z',Y)+e(83,83,19,7,YD,1,'transform="rotate(-47 83 83)"')+r(20,12,8,7,M,2)+rep(3,i=>c(38+i*7,37-i*1.500,2.7,M)),
tuba:()=>p('M22 8h48q-10 12-10 34H32Q32 20 22 8z',Y)+e(46,8,24,5.500,YD)+tube('M34 42v32q0 14 14 14t14-14V40',Y,8,YL)+tube('M62 58h10q8 0 8-10t-8-10H58',Y,5,YL)+tube('M34 56H22',Y,4)+r(14,51,8,9,M,2)+rep(3,i=>r(42+i*6,48,4.500,22,YL,1)+l(`M${44+i*6} 48v-5`,K,2)),
flute:()=>g('rotate(-24 50 50)',r(3,45,94,8,M,4)+r(12,43,17,12,'#dde6ec',3)+e(20,46,4,2.4,K,0)+r(30,43,4,12,W,1)+r(72,43,4,12,W,1)+rep(8,i=>c(39+i*(i>5?5.8:5.2)+(i>5?6:0),46,2.7,W))),
piccolo:()=>g('translate(22 22) scale(.56)',I.flute()),
clarinet:()=>wind(B,1,5,5,p('M46 15q0-12 4-13t4 13z',B)+l('M46 40h-7v16M54 34h7v20',M,2.6)),
oboe:()=>wind('#4b2a22',1,6,7,l('M50 15V2',WL,3.600)),
recorder:()=>wind(C,0,2,6,p('M45 16q1-14 5-14t5 14z',C)+r(47,17,6,4,K,0,0)+p('M45 78h10l1 10H44z',C)),
sax:()=>p('M30 14q4 26 8 50 3 26 24 26 24 0 26-34l-18-2q0 20-8 20-7 0-9-14-4-24-9-46z',Y)+e(79,54,13,6,YD,1,'transform="rotate(8 79 54)"')+tube('M37 14Q32 4 20 8',Y,5)+p('M22 4L8 8v7l14-2z',B)+rep(5,i=>c(41+i*2,28+i*10,3.600,YL))+l('M36 28l4 34M66 88l8-20',K,1.8),
bagpipe:()=>l('M44 40L28 4M54 38L52 2M62 40L76 6',K,8)+l('M44 40L28 4M54 38L52 2M62 40L76 6',WX,4)+rep(3,i=>r([24,48,72][i],[2,0,4][i],9,7,C,2))+p('M20 52q0-18 30-16t34 18q0 20-28 20T20 52z',R)+l('M30 40l10 34M46 36l10 38M64 38l8 30M22 50l60-4M22 60l62-2',Y,1.6)+tube('M42 72L36 96',WX,4)+l('M80 46L95 34',K,5),
didge:()=>g('rotate(-22 50 50)',p('M2 45h64l32-7v26l-32-7H2z',WX)+e(97,51,4,12.600,B)+l('M22 45v12M26 45v12M60 45v12',Y,3)+rep(6,i=>c(33+i*4.4,51,1.5,C,0))+l('M72 44v14M78 43v16',C,2.600)),
alphorn:()=>p('M4 10l5-3 58 62q10 10 28 6l2 16q-28 8-42-10z',WL)+e(96,83,4,9,B,1,'transform="rotate(-6 96 83)"')+p('M2 96l22-30 14 20 6-8 12 18z',S)+p('M24 66l6 8-6 3-5-4z',W),
panpipes:()=>rep(8,i=>r(14+i*9,20,8,70-i*7,i%2?WL:Y,3)+e(18+i*9,21,3,1.600,K,0))+r(10,34,80,6,RD,2)+r(10,44,80,4,T,2),
drum:()=>barrel(18,40,64,36,R)+l('M18 48l12 26 14-22 12 26 14-26 12 20',YL,2)+e(50,40,32,11,C)+l('M30 14l26 24M76 10L50 36',WX,4)+c(56,38,3.400,WL)+c(50,36,3.400,WL),
bongo:()=>barrel(10,36,36,36,WD,6)+barrel(48,34,42,44,WD,7)+e(28,36,18,7,C)+e(69,34,21,8,C)+l('M10 48q18 9 36 0M48 48q20 9 42 0',M,3),
kit:()=>c(50,66,25,W)+c(50,66,20,R)+l('M14 22v70M86 22v70',MD,2.6)+e(16,24,15,4.500,Y,1,'transform="rotate(-12 16 24)"')+e(84,22,16,4.500,Y,1,'transform="rotate(12 84 22)"')+barrel(26,28,20,14,T,4)+e(36,28,10,4.500,C)+barrel(54,28,20,14,T,4)+e(64,28,10,4.500,C)+barrel(4,56,26,14,T,5)+e(17,56,13,5,C)+barrel(68,58,28,26,T,5)+e(82,58,14,5,C)+l('M32 92l-6 5M68 92l6 5',K,3),
timpani:()=>p('M8 40q2 42 42 42t42-42z',YD)+p('M14 46q6 30 30 34-16-10-20-34z',YL,0)+e(50,40,42,13,C)+l('M20 78l-6 18M80 78l6 18M50 82v14',K,4)+l('M30 6l16 28M74 4L58 34',WX,3.400)+c(47,35,5.500,W)+c(57,35,5.500,W),
djembe:()=>p('M16 18q2 28 24 40l-8 34q18 8 36 0l-8-34q22-12 24-40z',WD)+p('M22 28q4 20 20 30l-6 32 6 2 8-36Q32 42 30 26z',WL,0)+l('M16 26l12 20 10-20 12 22 12-22 10 20 12-20',C,1.8)+e(50,18,34,11,C)+l('M16 25q34 18 68 0',RD,3)+l('M36 72q14 5 28 0',Y,3),
tabla:()=>barrel(52,42,38,38,WD,7)+e(71,42,19,8,C)+e(71,42,8,3.500,K)+l('M54 52l6 26 8-24 8 26 8-26 5 20',C,1.4)+p('M4 46q0 38 24 38t24-38z',M)+e(28,46,24,10,C)+e(32,47,9,4,K)+e(28,88,20,5,RD)+e(71,88,17,5,RD),
taiko:()=>l('M24 60L12 96M76 60l12 36M18 84h64',WX,6)+c(50,46,36,RD)+c(50,46,29,C)+rep(18,i=>c(50+32.500*Math.cos(i*.349),46+32.500*Math.sin(i*.349),1.700,YL,0))+p('M50 46a11 11 0 0 1 10-16q-8-6-16 0a14 14 0 0 0 6 16zM50 46a11 11 0 0 1 9 17q9-4 10-13a14 14 0 0 0-19-4zM50 46a11 11 0 0 1-19-1q-1 9 7 15a14 14 0 0 0 12-14z',K,0)+l('M4 14l26 20M96 14L70 34',WL,4.500),
gong:()=>l('M10 96V10H90V96M4 96h14M82 96h14',WX,6)+l('M34 12v14M66 12v14',K,2)+c(50,52,29,Y)+c(50,52,22,YL)+c(50,52,9,YD)+l('M94 74L76 58',WX,4)+c(75,57,6,R),
steelpan:()=>barrel(8,34,84,30,M,14)+e(50,34,42,17,'#e6edf1')+e(50,37,34,12,MD)+[[30,36],[42,43],[58,43],[70,36],[60,30],[40,30],[50,36]].map(a=>e(...a,6.500,3.600,M)).join('')+l('M22 4l16 24M84 4L66 28',WX,3.400)+c(39,29,3.600,R)+c(65,29,3.600,R)+l('M26 72l-6 24M74 72l6 24',K,3),
angklung:()=>l('M12 92H88M16 92V10M84 92V18M50 92V14M14 24h72',WX,4)+[[22,34],[36,26],[58,38],[72,30]].map(([x,h])=>p(`M${x} ${h}h8v54h-8z`,Y)+e(x+4,h,4,2,YL)+l(`M${x} ${h+20}h8`,WX,2)).join('')+r(20,82,26,7,WL,3)+r(54,82,28,7,WL,3),
mbira:()=>r(16,24,68,70,WD,8)+r(22,46,56,5,M,2)+rep(9,i=>r(23.500+i*6,[24,18,14,9,6,9,14,18,24][i],4.500,62-[24,18,14,9,6,9,14,18,24][i],i%2?M:'#e6edf1',2))+c(50,79,8,B),
kora:()=>r(47,2,6,60,WX,2)+c(50,70,25,WL)+c(50,70,8,B)+l('M34 60V22M66 60V22',WX,4)+l(rep(5,i=>`M48 ${10+i*7}L${42-i*2} 78M52 ${10+i*7}L${58+i*2} 78`),C,1.200)+r(36,77,28,4,B,1),
shamisen:()=>lute(3,r(33,62,34,28,C,5)+r(33,62,34,5,B,1,0)),
triangle:()=>tube('M66 82H16L48 22l26 48',M,4,W)+l('M48 20V6',R,2)+tube('M94 40L74 56',M,2.600),
tambourine:()=>c(50,50,38,WD)+c(50,50,30,C)+rep(8,i=>{const a=i*.785+.39,x=50+34*Math.cos(a),y=50+34*Math.sin(a);return e(x,y,7,3.4,Y,1,`transform="rotate(${a*57.3+90} ${x} ${y})"`)}),
cymbals:()=>e(32,54,14,36,Y,1,'transform="rotate(-14 32 54)"')+e(34,53,5,11,YD,1,'transform="rotate(-14 34 53)"')+e(70,48,14,36,Y,1,'transform="rotate(14 70 48)"')+e(72,49,5,11,YD,1,'transform="rotate(14 72 49)"')+l('M76 48q14-4 18 6M30 54q-16-2-20 8',RD,4)+l('M50 14V4M42 16l-5-9M58 16l5-9',R,3),
maracas:()=>[[-24,30,R],[24,70,T]].map(([a,x,f])=>g(`rotate(${a} ${x} 50)`,l(`M${x} 50V92`,WX,5)+e(x,32,15,20,f)+l(`M${x-14} 32q14 8 28 0`,YL,3)+c(x-5,22,2.600,W,0))).join(''),
castanets:()=>e(36,46,23,26,WX)+e(36,46,11,13,WD)+e(66,62,23,26,WX,1,'transform="rotate(24 66 62)"')+e(66,62,11,13,WD,1,'transform="rotate(24 66 62)"')+l('M34 20q18-22 36 16',R,4),
xylophone:()=>l('M6 30L94 44M6 78L94 60',WX,5)+rep(8,i=>r(8+i*10.600,22+i*2.6,8.500,64-i*5.6,[R,'#f58a3c',Y,G,T,'#4a90d9','#8b6bd6',P][i],3)+c(12.200+i*10.600,28+i*2.800,1.300,K,0))+l('M40 4L62 34M90 6L74 36',K,2.600)+c(62,34,4.500,W)+c(74,36,4.500,W),
theremin:()=>r(24,54,46,22,WD,3)+r(29,59,18,12,B,2)+c(56,65,3.500,Y)+c(64,65,3.500,Y)+l('M66 54V6',M,3.600)+l('M24 66H12q-8 0-8-7t8-7h8',M,3.600)+l('M46 76v18M32 95h28',K,4)+l('M76 18q7 8 0 16M83 12q12 14 0 28',T,2.600),
synth:()=>r(6,30,88,42,B,5)+r(11,36,26,12,S,2)+rep(5,i=>c(46+i*9.500,42,3.300,[R,Y,T,P,W][i]))+keysH(11,53,78,16,14)+l('M20 72l-6 22M80 72l6 22',MD,4),
celesta:()=>I.upright(),
gramophone:()=>r(14,70,60,22,WD,3)+e(42,70,28,7,B)+e(42,69,9,2.400,R)+l('M62 66Q74 60 66 50T62 40',K,7)+l('M62 66Q74 60 66 50T62 40',YD,3)+p('M58 44Q50 20 26 16 50-6 88 12 98 34 82 50q-4-12-24-6z',Y)+p('M34 16Q56 4 84 16 90 30 80 42 72 20 34 16z',YD,0)+l('M74 82h12v8',K,3),
vinyl:()=>c(50,50,42,B)+l('M50 16a34 34 0 0 1 34 34M50 24a26 26 0 0 1 26 26M16 50a34 34 0 0 0 34 34','#7a5a82',2)+c(50,50,14,R)+c(50,50,3,W),
goldrec:()=>r(8,8,84,84,B,4)+c(50,46,32,Y)+l('M50 20a26 26 0 0 1 26 26M24 46a26 26 0 0 0 26 26',YL,2.600)+c(50,46,10,R)+c(50,46,2.400,W)+r(36,82,28,6,YL,1),
cassette:()=>r(8,22,84,56,T,6)+r(16,28,68,26,C,3)+r(28,38,44,14,B,7)+c(38,45,5,W)+c(62,45,5,W)+p('M28 78l4-14h36l4 14z',TD),
walkman:()=>r(30,14,46,66,'#4a90d9',6)+r(37,30,32,36,B,3)+c(45,48,5,W)+c(61,48,5,W)+rep(4,i=>r(36+i*9,9,7,5,M,1))+l('M30 30Q8 34 12 60M12 60q-4 26 18 30',K,2.600)+c(12,64,8,'#f58a3c')+c(34,90,8,'#f58a3c'),
cd:()=>c(50,50,41,'#e6edf1')+p('M50 50L20 22a41 41 0 0 1 22-12z',P,0)+p('M50 50L78 80a41 41 0 0 1-20 10z',S,0)+p('M50 50L84 28a41 41 0 0 1 6 14z',YL,0)+c(50,50,12,W)+c(50,50,6,MD),
tv:()=>l('M34 6l16 18L68 4',K,3)+r(8,22,84,62,WD,8)+r(15,29,56,48,S,8)+c(81,40,4,Y)+c(81,54,4,Y)+note(38,64,.9),
mic:()=>g('rotate(28 50 50)',p('M42 46h16l-4 46h-8z',B)+c(50,28,20,M)+l('M32 22h36M31 30h38M42 10v36M50 8v40M58 10v36',MD,1.600)+r(38,44,24,6,Y,2)),
goldmic:()=>g('rotate(28 50 50)',p('M42 46h16l-4 46h-8z',R)+c(50,28,20,Y)+l('M32 22h36M31 30h38M42 10v36M50 8v40M58 10v36',YD,1.600)+r(38,44,24,6,YL,2)),
metronome:()=>p('M36 8h28l18 84H18z',WD)+p('M42 18h16l8 56H34z',C)+l('M50 74L68 14',K,3)+r(58,30,10,9,Y,1)+r(26,76,48,10,WX,2),
baton:()=>g('rotate(-38 50 50)',p('M26 48.500L98 49.500v1.500L26 53z',W)+p('M4 50q0-9 10-8l14 5v7l-14 5q-10 0-10-9z',WL)),
score:()=>p('M8 24q22-12 42 0v62q-20-10-42 0z',W)+p('M92 24q-22-12-42 0v62q20-10 42 0z',C)+l(rep(4,i=>`M14 ${32+i*12}q16-6 30 0M56 ${32+i*12}q16-6 30 0`),MD,1.800)+[[22,42],[34,40],[66,53],[78,52],[24,66],[70,30]].map(([x,y])=>note(x,y,.42)).join(''),
quill:()=>r(12,30,56,60,C,2)+l('M18 46h40M18 52h40M18 58h40M18 72h40M18 78h40',MD,1.600)+note(28,60,.5)+note(44,56,.5)+p('M50 72Q56 30 92 6 92 44 56 68z',S)+l('M48 78Q62 44 90 8',K,2)+p('M74 78h18l3 16H71z',B),
bust:()=>p('M26 88q0-20 24-20t24 20z',M)+r(24,86,52,9,MD,2)+p('M42 58h16v14q-8 6-16 0z',M)+p('M32 34q0-22 18-22t18 22q0 26-18 30-18-4-18-30z','#e6edf1')+[[30,26],[26,38],[29,50],[70,26],[74,38],[71,50],[38,14],[50,10],[62,14]].map(a=>c(...a,8,W)).join('')+l('M41 38h5M54 38h5M50 40v8l-3 1M44 55q6 3 12 0',K,2.200),
ear:()=>p('M30 40q0-30 24-30t24 28q0 14-12 24-6 6-8 16-3 14-15 12-10-2-10-14','#f3b98c')+l('M40 40q0-19 14-19t13 17q0 9-9 13-10 5-4 13',K,3),
hall:()=>r(4,4,92,92,RD,4)+p('M16 90V34q34-26 68 0v56z',YL)+l('M22 90V38q28-20 56 0v52',YD,2)+p('M4 4h92v14Q50 30 4 18z',R)+p('M4 14q18 40 4 82H4zM96 14q-18 40-4 82h4z',R)+r(12,84,76,12,WX,1)+rep(5,i=>c(26+i*12,76,5,B)+r(21+i*12,80,10,9,B,3)),
masks:()=>p('M44 34h48q2 46-24 52-26-6-24-52z',S)+l('M54 54l9-3M83 54l-9-3M58 74q10-12 20 0',K,3.600)+p('M8 12h48q2 46-24 52Q6 58 8 12z',Y)+l('M17 32q5-6 10 0M37 32q5-6 10 0M20 43q12 14 24 0',K,3.600),
ballet:()=>p('M24 12q14 8 14 34 6 30 20 40 6 6-2 8-20 0-34-30Q14 40 14 16z',P)+p('M46 8q14 4 18 30 8 24 24 34 6 6-2 10-22 0-38-26Q40 40 38 12z','#ffc2d4')+l('M22 40Q44 22 62 32M24 50Q50 30 66 44',R,2.600),
swan:()=>p('M4 78h92v14H4z',S,0)+p('M28 78Q10 66 20 48q16 10 34 4 18-8 30 2 10 20-14 26z',W)+l('M30 56Q18 36 30 26t18-14',K,12)+l('M30 56Q18 36 30 26t18-14',W,8)+c(48,14,7,W)+p('M53 11l12 5-12 4z','#f58a3c')+c(49,13,1.500,K,0)+l('M44 62q18 4 32-4',M,2.600)+l('M8 86h26M52 88h34',W,2.400),
sun:()=>r(4,4,92,92,S,8)+c(50,46,17,Y)+l(rep(8,i=>{const a=i*.785;return`M${50+23*Math.cos(a)} ${46+23*Math.sin(a)}L${50+31*Math.cos(a)} ${46+31*Math.sin(a)}`}),YD,4)+p('M4 78q24-16 46 0t46-4v14q0 8-8 8H12q-8 0-8-8z',G),
planet:()=>r(4,4,92,92,'#33245e',8)+c(50,52,20,'#f58a3c')+l('M34 46h32M31 54h38M36 62h28','#ffc58f',3)+e(50,52,36,8,'none',1,`transform="rotate(-18 50 52)" style="stroke:${YL};stroke-width:4"`)+[[18,20],[80,18],[26,82],[84,76],[50,14]].map(a=>c(...a,1.800,W,0)).join(''),
wolf:()=>p('M14 14l22 18h28l22-18-4 38-18 28q-14 10-28 0L18 52z',MD)+p('M36 58q14-10 28 0l-6 18q-8 6-16 0z',W)+e(50,64,6,4.500,K)+l('M50 68v6',K,2)+p('M28 42l14 6-10 4zM72 42l-14 6 10 4z',YL)+c(36,48,2,K,0)+c(64,48,2,K,0),
globe:()=>c(50,46,36,S)+p('M26 22q12-8 22-4t-2 14-12 14-14-2 6-22zM58 34q14-6 24 4t-6 22-12 16-8-20 2-22zM30 60q10 0 10 8t-6 8-8-16z',G)+l('M22 90h56M50 82v8',K,4),
ship:()=>p('M10 66h80l-12 22H22z',R)+r(26,48,44,18,W,2)+r(36,30,10,18,Y,1)+r(52,30,10,18,Y,1)+rep(4,i=>c(33+i*10,57,2.800,S))+l('M2 92q8-6 16 0t16 0 16 0 16 0 16 0 16 0',TD,3),
dancer:()=>c(48,14,8,'#d9915f')+p('M40 10q2-10 12-6 8 6 2 12-6-8-14-6z',K,0)+c(57,8,4,R)+p('M40 24h16l4 20H38z',R)+p('M38 44h22l28 46q-12 6-18 0-8 8-16 0-8 8-18 0-8 6-16-2z',R)+l('M34 62q16 8 34 0M28 76q22 10 48 0',YL,3)+l('M42 28Q26 22 28 6M56 28q18-2 16-20','#d9915f',5),
hat:()=>e(50,74,46,14,Y)+p('M30 74Q30 28 50 28t20 46q-20 8-40 0z',Y)+l('M30 66q20 9 40 0',R,5)+l('M12 78l6-6 6 6 6-5M88 78l-6-6-6 6-6-5',T,2.600),
headphones:()=>l('M18 58Q18 14 50 14t32 44',K,9)+l('M18 58Q18 14 50 14t32 44',R,4.500)+r(8,50,22,34,T,9)+r(70,50,22,34,T,9)+r(24,54,8,26,B,3)+r(68,54,8,26,B,3),
turntable:()=>r(6,20,88,64,M,6)+c(42,52,27,B)+c(42,52,18,'none')+c(42,52,9,R)+c(42,52,2,W)+l('M80 30v24L62 66',K,4)+c(80,30,6,W)+r(74,68,14,6,Y,2),
speaker:()=>r(24,6,52,88,B,6)+c(50,28,12,MD)+c(50,28,5,K)+c(50,64,19,MD)+c(50,64,8,K)+l('M14 40q-8 14 0 28M86 40q8 14 0 28',T,3.600),
crown:()=>p('M12 78L6 30l22 18L50 16l22 32 22-18-6 48z',Y)+c(50,16,5,R)+c(6,30,4,T)+c(94,30,4,T)+r(12,74,76,12,YD,2)+c(50,80,4,R)+c(30,80,3,T)+c(70,80,3,T),
bridge:()=>r(4,4,92,92,'#ffb98a',8)+c(70,30,12,YL,0)+p('M4 70h92v18q0 8-8 8H12q-8 0-8-8z',S,0)+[[10,40],[24,30],[38,46],[54,24],[68,42],[80,34]].map(([x,y],i)=>r(x,y,12,72-y,[R,T,WD,'#5d3a66',Y,TD][i],0)+rep(3,j=>r(x+4,y+6+j*8,4,4,YL,0,0))).join('')+l('M8 80h20M50 84h30',W,2.400),
city:()=>I.bridge(),
trophy:()=>p('M28 10h44q0 44-22 48-22-4-22-48z',Y)+l('M28 18H12q0 22 20 24M72 18h16q0 22-20 24',K,7)+l('M28 18H12q0 22 20 24M72 18h16q0 22-20 24',YD,3)+r(45,56,10,18,YD)+r(28,74,44,14,B,3)+l('M38 18q0 20 8 30',YL,4),
kazoo:()=>g('rotate(-20 50 50)',p('M6 44h60l28 4v8l-28 6H6q-4-9 0-18z',T)+c(56,42,10,R)+c(56,42,5,C)+e(8,53,3,7,TD)),
coffee:()=>e(46,86,38,7,M)+p('M16 40h58q0 40-20 44H36Q16 80 16 40z',W)+l('M74 48q18-2 14 14T68 70',K,4)+e(45,40,29,8,WX)+note(42,68,.7,R)+l('M34 28q-6-8 0-16M48 26q-6-8 0-16M62 28q-6-8 0-16',MD,3),
amp:()=>r(10,18,80,72,B,6)+r(16,38,68,46,WX,3)+l(rep(8,i=>`M${20+i*8} 40v42`)+rep(5,i=>`M17 ${46+i*8}h66`),B,1.600)+rep(5,i=>c(24+i*13,28,4,YL))+l('M36 18q14-14 28 0',K,4),
ticket:()=>g('rotate(-12 50 50)',p('M6 30h88v14a7 7 0 0 0 0 14v14H6V58a7 7 0 0 0 0-14z',R)+l('M30 32v40',YL,2.600)+note(62,60,.9,W)),
};
I.bassoon=()=>g('rotate(20 50 50)',r(46,6,9,84,RD,3)+r(56,34,7,54,RD,3)+l('M56 44q-22-2-26-20',M,3)+rep(4,i=>r(44.500,20+i*18,12,3,M,1))+r(45,2,11,6,C,2));
const icon=n=>{if(!I[n])throw Error('no icon '+n);return`<g stroke="${K}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${I[n]()}</g>`};
const esc=s=>s.replace(/_/g,' ');
const row=(str,alt='Picture for the question')=>{const a=str.trim().split(/\s+/).map(s=>s.split(':')),n=a.length,lab=a.some(x=>x[1]),w=lab?124:112;
 return`<svg class="pic" viewBox="0 -8 ${n*w} ${lab?136:116}" role="img" aria-label="${alt}">${a.map(([k,t],i)=>g(`translate(${i*w+(w-100)/2} 0)`,icon(k))+(t?`<text x="${i*w+w/2}" y="123" class="mid">${esc(t)}</text>`:'')).join('')}</svg>`};

// ---------- music notation ----------
const GL=globalThis.GLYPH,gl=(n,x,y,f='currentColor')=>`<path transform="translate(${x} ${y})" d="${GL[n][0]}" fill="${f}"/>`;
const L='CDEFGAB',SEMI=[0,2,4,5,7,9,11],LEN={w:4,h:2,q:1,e:.5,s:.25};
const read=s=>{const m=/^([A-GR])(##|#|b|n)?(\d)?([whqes])(\.)?(!)?$/.exec(s);if(!m)throw Error('bad note '+s);const[,a,ac,o,d,dot,hot]=m;const i=L.indexOf(a);return{rest:a==='R',pos:i+7*o,ac:ac||'',midi:a==='R'?null:12*(+o+1)+SEMI[i]+({'#':1,'b':-1}[ac]||0),d,beats:LEN[d]*(dot?1.5:1),dot:!!dot,hot:!!hot}};
const parse=str=>str.trim().split(/\s+/).filter(x=>x&&x!=='|'&&x!=='||').map(read);
const BASE={g:30,f:18,c:24,perc:30};
function staff(str,{clef='g',key=0,time,end=false,alt='Music notation',min=190,name}={}){
 let x=8,o='',lo=48,hi=-14;const base=BASE[clef];const Yp=p=>40-(p-base)*5;
 if(clef==='perc'){hi=2;lo=52}else{o+=gl(clef,x,clef==='g'?30:clef==='f'?10:20);x+=36;if(clef==='g'){hi=-20;lo=58}}
 if(key){const sh=[38,35,39,36,33,37,34],fl=[34,37,33,36,32,35,31],off=clef==='f'?-14:0,arr=key>0?sh:fl;for(let i=0;i<Math.abs(key);i++){o+=gl(key>0?'sharp':'flat',x,40-(arr[i]+off-base)*5);x+=10}x+=8}
 if(time){const[a,b]=time.split('/');const wd=GL['t'+b[0]][1],wa=[...a].reduce((s,d)=>s+GL['t'+d][1],0);let ax=x+(Math.max(wd,wa)-wa)/2;for(const d of a){o+=gl('t'+d,ax,10);ax+=GL['t'+d][1]}o+=gl('t'+b,x+(Math.max(wd,wa)-wd)/2,30);x+=Math.max(wd,wa)+12}
 for(const t of str.trim().split(/\s+/)){if(!t)continue;if(t==='|'||t==='||'){o+=`<path d="M${x} 0V40" stroke="currentColor" stroke-width="1.600"/>`;x+=t==='||'?0:13;if(t==='||')end=true;continue}
  const n=read(t),col=n.hot?'#d8264f':'currentColor';
  if(n.rest){o+=gl({w:'r1',h:'r2',q:'r4',e:'r8',s:'r16'}[n.d],x,n.d==='w'?10:20,col);if(n.dot)o+=`<circle cx="${x+16}" cy="15" r="2.200" fill="${col}"/>`;x+=26;continue}
  const y=Yp(n.pos);if(n.ac){o+=gl({'#':'sharp',b:'flat',n:'nat'}[n.ac],x,y,col);x+=12}
  const hd=n.d==='w'?'whole':n.d==='h'?'half':'black',w=GL[hd][1];
  for(let q=50;q<=y;q+=10)o+=`<path d="M${x-4} ${q}h${w+8}" stroke="currentColor" stroke-width="1.600"/>`;for(let q=-10;q>=y;q-=10)o+=`<path d="M${x-4} ${q}h${w+8}" stroke="currentColor" stroke-width="1.600"/>`;
  o+=gl(hd,x,y,col);
  if(n.d!=='w'){const up=n.pos<base+4,sx=up?x+w-.6:x+.6,ty=up?y-35:y+35;o+=`<path d="M${sx} ${y+(up?-1.700:1.700)}V${ty}" stroke="${col}" stroke-width="1.300"/>`;if(n.d==='e'||n.d==='s')o+=gl('f'+(up?'u':'d')+(n.d==='e'?'8':'16'),sx-.6,ty,col);lo=Math.max(lo,ty,y+6);hi=Math.min(hi,ty,y-6)}else{lo=Math.max(lo,y+6);hi=Math.min(hi,y-6)}
  if(n.dot)o+=`<circle cx="${x+w+6}" cy="${y-(n.pos%2===base%2?5:0)}" r="2.200" fill="${col}"/>`;
  x+=w+({w:26,h:18,q:14,e:11,s:9}[n.d])+(n.dot?6:0)}
 const wid=Math.max(x+4,min);const E=end?x+2:wid-4;
 return`<svg class="staff" viewBox="0 ${hi-6} ${wid} ${lo-hi+12}" role="img" aria-label="${alt}">${[0,10,20,30,40].map(q=>`<path d="M4 ${q}H${E}" stroke="currentColor" stroke-width="1.200"/>`).join('')}${o}<path d="M4 0V40" stroke="currentColor" stroke-width="1.200"/>${end?`<path d="M${E-6} 0V40" stroke="currentColor" stroke-width="1.600"/><path d="M${E-1.500} 0V40" stroke="currentColor" stroke-width="4"/>`:''}</svg>`}
// one big symbol on its own
const sym=(n,alt='A music symbol')=>{if(n==='cresc'||n==='dim')return`<svg class="staff" viewBox="0 0 160 60" role="img" aria-label="${alt}"><path d="${n==='cresc'?'M150 10L10 30L150 50':'M10 10L150 30L10 50'}" fill="none" stroke="currentColor" stroke-width="3"/></svg>`;
 if(n==='repeat')return`<svg class="staff" viewBox="0 -8 160 56" role="img" aria-label="${alt}">${[0,10,20,30,40].map(q=>`<path d="M20 ${q}H138" stroke="currentColor"/>`).join('')}<path d="M130 0V40" stroke="currentColor" stroke-width="1.800"/><path d="M136 0V40" stroke="currentColor" stroke-width="5"/><circle cx="122" cy="15" r="2.700"/><circle cx="122" cy="25" r="2.700"/></svg>`;
 return`<svg class="staff sym" viewBox="-30 -34 ${GL[n][1]+60} 68" role="img" aria-label="${alt}">${gl(n,0,n==='g'?12:n==='f'?-6:n==='segno'||n==='coda'?14:n==='fermata'?6:n==='flat'?6:0)}</svg>`};
const noteBig=(d,alt)=>{const rest=d[0]==='R',n=d.replace('R','');if(rest)return`<svg class="staff" viewBox="0 -10 120 60" role="img" aria-label="${alt||'A rest'}">${[0,10,20,30,40].map(q=>`<path d="M4 ${q}H116" stroke="currentColor"/>`).join('')}${gl({w:'r1',h:'r2',q:'r4',e:'r8',s:'r16'}[n],54,n==='w'?10:20,'#d8264f')}</svg>`;
 return staff('B4'+d+'!',{min:110,alt:alt||'A note on the staff'})};
// piano keys from C, marking midi notes
const keys=(marks=[],from=60,to=77,labels={})=>{const wh=[],bk=[];for(let m=from;m<=to;m++)([1,3,6,8,10].includes(m%12)?bk:wh).push(m);const X=m=>wh.filter(w=>w<m).length*26;const w=wh.length*26;
 return`<svg class="keysvg" viewBox="-3 -3 ${w+6} 116" role="img" aria-label="Piano keys, ${marks.length} marked">${wh.map(m=>`<rect x="${X(m)}" y="0" width="26" height="110" rx="3" fill="${marks.includes(m)?P:W}" stroke="${K}" stroke-width="2"/>`+(marks.includes(m)?c(X(m)+13,92,7,R):'')+(labels[m]?`<text x="${X(m)+13}" y="98" class="mid">${labels[m]}</text>`:'')).join('')}${bk.map(m=>`<rect x="${X(m)-8}" y="0" width="16" height="68" rx="2" fill="${marks.includes(m)?R:K}" stroke="${K}" stroke-width="2"/>`+(marks.includes(m)?c(X(m),54,5,W):'')).join('')}</svg>`};
// music history timeline; mark one era with a question mark
const time=q=>{const E=[['Baroque',1600,1750,'#f7a072'],['Classical',1750,1820,Y],['Romantic',1820,1900,P],['Modern',1900,2000,S]],X=y=>10+(y-1590)*.9;return`<svg class="pic" viewBox="0 0 390 96" role="img" aria-label="Timeline from 1600 to 2000">${E.map(([n,a,b,f])=>`<rect x="${X(a)}" y="26" width="${(b-a)*.9}" height="36" fill="${f}" stroke="${K}" stroke-width="2"/><text x="${X((a+b)/2)}" y="49" class="mid">${q===n||q==='all'&&n!=='Modern'?'?':n}</text><text x="${X(a)}" y="80" class="mid" style="font-size:12px">${a}</text>`).join('')}</svg>`};
globalThis.Art={icon,row,staff,sym,noteBig,keys,time,parse,names:Object.keys(I),has:n=>!!I[n]};
}
