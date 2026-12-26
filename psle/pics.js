// Pictures for the questions. Every icon is drawn in a 64 x 64 box; row() lines icons up with labels.
// row('sun plant:Plant_A > ?') : name, optional @parameter, optional :label (_ is a space, | a new line). Never label the answer.
{
const K='#33172b';
const c=(x,y,r,f,s)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const e=(x,y,a,b,f,s)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const r=(x,y,w,h,f,q=0,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const p=(d,f,s)=>`<path d="${d}" fill="${f}"${s===0?' stroke="none"':''}/>`;
const l=(d,s=K,w=2)=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}"/>`;
const t=(x,y,s,z=13,a='middle')=>`<text x="${x}" y="${y}" stroke="none" style="font-size:${z}px;text-anchor:${a}">${s}</text>`;
const G='#4cae6a',GD='#2f8a4b',B='#b9793f',BD='#7a4a2c',W='#8fdcf0',WD='#4fb3d4',Y='#ffc928',R='#e0523f',M='#b9c6cf',MD='#7d8d98',S='#f3c993',O='#f29a4b',PK='#f7a8b8',PU='#a573d6',WH='#fff';
const glass=(x,y,w,h,lv,f=W)=>r(x,y+h*(1-lv),w,h*lv,f,2,0)+l(`M${x} ${y}V${y+h-3}q0 3 3 3H${x+w-3}q3 0 3-3V${y}`);
const flame=(x,y,k=1)=>p(`M${x} ${y}c${-10*k} ${-8*k} ${-4*k} ${-14*k} 0 ${-22*k}c${4*k} ${8*k} ${10*k} ${14*k} 0 ${22*k}z`,O)+p(`M${x} ${y}c${-4*k} ${-4*k} ${-2*k} ${-7*k} 0 ${-10*k}c${2*k} ${3*k} ${4*k} ${6*k} 0 ${10*k}z`,Y,0);
const drop=(x,y,k=1)=>p(`M${x} ${y-6*k}q${6*k} ${8*k} 0 ${10*k}q${-6*k} ${-2*k} 0 ${-10*k}z`,WD);
const thermo=(x,y,lv=.6)=>r(x-3,y,6,34,WH,3)+c(x,y+38,6,R)+l(`M${x} ${y+38}V${y+34-28*lv}`,R,3);
const bird=(f,bk,ft)=>p('M14 34q4-12 16-8l8 2q-2-14 6-18q10 0 10 9q-2 16-10 24q-16 10-26 2q-6-4-4-11z',f)+c(47,17,2,K,0)+p(`M53 17l9 2-9 4z`,bk)+l('M30 47v11m-4 0h8M38 46v12m-4 0h8',ft,2.5);
const mag=(x,y,a='N',b='S')=>r(x,y,20,16,R)+r(x+20,y,20,16,'#4a7fd0')+t(x+10,y+12,a,11)+t(x+30,y+12,b,11);
const seg=(x,f,n=6)=>c(x,20,7,f)+e(x,32,6,7,f)+e(x,48,8,11,f)+(n===6?l(`M${x-5} 28l-12-6M${x-6} 32h-14M${x-5} 36l-12 8M${x+5} 28l12-6M${x+6} 32h14M${x+5} 36l12 8`):'');
const plant=(leaf=1,x=32)=>l(`M${x} 46V14`,GD,4)+(leaf?p(`M${x} 34q-16 0-18-14q16 0 18 14z`,G)+p(`M${x} 28q16 0 18-14q-16 0-18 14z`,G)+p(`M${x} 18q-10-2-10-12q10 2 10 12z`,G):'');
const pot=p('M18 44h28l-4 16H22z',O)+r(16,41,32,6,O,1);
const person=(f,x=32)=>c(x,17,10,S)+p(`M${x-10} 15q1-11 10-11t10 11q-10-5-20 0z`,K,0)+p(`M${x-15} 58q0-28 15-28t15 28z`,f)+c(x-4,18,1.4,K,0)+c(x+4,18,1.4,K,0)+l(`M${x-3} 22q3 3 6 0`,K,1.5);
const car=(f)=>p('M6 44v-10l8-2 6-12h22l8 12 8 3v9z',f)+p('M23 24h8v8H18zM35 24h6l6 8H35z',W)+c(19,46,7,K)+c(45,46,7,K)+c(19,46,2.5,WH,0)+c(45,46,2.5,WH,0);
const cup=f=>p('M14 18h32l-4 40H18z',f)+l('M46 26q12 0 9 11q-2 8-12 8',K,3);
const bread=(m)=>p('M10 26q-4-14 12-14h20q16 0 12 14l-2 30H12z','#e8b46c')+p('M15 27q-3-10 8-10h18q11 0 8 10l-2 24H17z','#ffe9c2',0)+(m?[[24,28],[36,24],[40,38],[28,42]].map(q=>c(...q,4,'#5f9e6a',0)).join(''):'');
const flower=(f,x=32)=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="13" rx="6.500" ry="9" fill="${f}" transform="rotate(${a} ${x} 22)"/>`).join('')+c(x,22,5.5,Y);
const chair=f=>r(16,8,6,50,f,1)+r(16,34,30,6,f,1)+r(41,38,5,20,f,1)+r(16,10,22,6,f,1)+r(16,21,22,6,f,1);
const gut=c(32,10,8,S)+p('M20 20h24q8 14 4 42H16q-4-28 4-42z',S)+l('M32 13v14',R,3.5)+p('M30 27q14-2 10 8q-6 6-12 2q-2-5 2-10z',PK)+l('M22 57V41h20v17',PU,4.5)+l('M27 46h10q3 3 0 5h-9q-3 3 0 5h8',O,3.500);
const heart=(x,y,k)=>p(`M${x} ${y+10*k}c${-18*k} ${-12*k} ${-12*k} ${-24*k} ${-5*k} ${-22*k}q${4*k} 0 ${5*k} ${5*k}q${1*k} ${-5*k} ${5*k} ${-5*k}c${7*k} ${-2*k} ${13*k} ${10*k} ${-5*k} ${22*k}z`,R);
const lungs=(x,y)=>l(`M${x} ${y-12}v10m0 0l-6 5m6-5l6 5`,K,3)+p(`M${x-3} ${y}q-14 0-15 20q8 4 14-2z`,PK)+p(`M${x+3} ${y}q14 0 15 20q-8 4-14-2z`,PK);
const spring=(x,len,m)=>l(`M${x-10} 4h20M${x} 4v3`+Array.from({length:6},(_,i)=>`l${i%2?-12:i?12:6} ${len/7}`).join('')+`l6 ${len/7}`,K,2)+(m?r(x-7,len+7,14,10,MD,2):'');
const I={
q:()=>r(10,8,44,48,'#fbeff4',10)+t(32,42,'?',30),
mushroom:()=>p('M26 34h12l3 24H23z','#fff3dc')+p('M6 36q0-28 26-28t26 28z',R)+c(20,24,4,WH,0)+c(35,17,4,WH,0)+c(46,28,3.5,WH,0),
candle:()=>r(24,28,16,32,'#fff3dc',2)+l('M32 28v-6')+flame(32,24),
river:()=>r(4,14,56,44,G,6)+p('M22 14q-8 12 6 20t-4 24h22q8-14-6-24t-2-20z',WD)+l('M30 24q4 3 0 6M36 44q4 4 0 8',WH),
toycar:()=>car(R),
bat:()=>p('M32 24q-8-10-28-8q8 6 6 18q8-4 10 4q6-4 12 6q6-10 12-6q2-8 10-4q-2-12 6-18q-20-2-28 8z','#7a5a78')+e(32,30,7,12,'#5b4059')+p('M26 20l1-9 5 5 5-5 1 9z','#5b4059')+c(29,24,1.5,WH,0)+c(35,24,1.5,WH,0),
plant:()=>pot+plant(),
leaf:()=>p('M8 54q-4-40 46-46q4 48-46 46z',G)+l('M10 53L46 16M22 41v-14M22 41h14M32 31V19M32 31h12',GD),
animalP:()=>seg(32,'#8a5a3a'),
animalQ:()=>c(32,22,8,'#6b5a78')+c(32,42,13,'#6b5a78')+l('M25 24Q10 14 6 26M25 27Q8 24 4 40M26 29Q14 34 8 52M27 31Q20 42 18 58M39 24Q54 14 58 26M39 27Q56 24 60 40M38 29Q50 34 56 52M37 31Q44 42 46 58'),
bread:()=>bread(0)+drop(50,14),breaddry:()=>bread(0),mouldy:()=>bread(1)+drop(52,14),
duck:()=>p('M8 40q10 4 18-6q-6-22 10-24q14 0 10 16q14 10 4 24q-28 14-42-10z',Y)+c(38,18,2,K,0)+p('M46 17l12 3-11 5z',O),
penguin:()=>e(32,34,17,26,K)+e(32,39,11,19,WH,0)+c(27,19,2,WH,0)+c(37,19,2,WH,0)+p('M28 23h8l-4 6z',O)+e(24,60,7,3,O)+e(40,60,7,3,O),
ostrich:()=>l('M40 32Q50 24 46 10',S,6)+c(46,9,5,S)+p('M50 8l9 2-9 3z',O)+c(47,8,1.3,K,0)+e(27,34,18,12,'#51415a')+p('M10 30q-10-4-6-10q6 0 10 6z',WH)+l('M24 46v14h5M32 45v15h5',S,3.500),
window:()=>r(8,6,48,48,BD,2)+r(13,11,17,38,W)+r(34,11,17,38,W)+l('M17 22l8-8M38 24l9-9',WH,2.5)+r(4,54,56,5,B,1),
boot:()=>p('M20 6h20v34q18 2 18 16H20z',Y)+r(18,54,42,6,MD,2)+l('M20 14h20')+drop(10,20)+drop(52,16),
strip:()=>r(22,2,20,5,MD)+r(28,7,8,26,O)+p('M22 34h20l4 24H18z',M)+t(32,52,'g',14),
towel:()=>r(6,8,52,4,BD,2)+p('M14 10h36v46H14z',PK)+l('M14 46h36M14 41h36',WH,3)+drop(56,40),
cloth:(n)=>glass(12,26,40,34,.55)+p('M20 6h24v36q-6 4-12 0t-12 0z',['',PU,O,G][n]||PU),
sunk:()=>glass(8,10,48,50,.8)+r(20,50,24,7,PU,2),bent:()=>l('M10 48Q32 4 54 48','#33172b',11)+l('M10 48Q32 4 54 48',PU,7),
butterfly:()=>p('M32 30Q14 2 6 16q-2 16 24 18q-20 2-14 16q8 8 16-12q8 20 16 12q6-14-14-16q26-2 24-18q-8-14-26 14z',O)+e(32,34,3,14,K)+l('M31 21q-3-9-8-10M33 21q3-9 8-10')+c(16,20,3,WH,0)+c(48,20,3,WH,0),
chicken:()=>bird(WH,O,O)+p('M42 11q0-6 4-5q3-4 5 0q4 0 3 6z',R),
frog:()=>e(32,42,22,14,G)+c(21,24,8,G)+c(43,24,8,G)+c(21,23,3,K,0)+c(43,23,3,K,0)+l('M20 40q12 9 24 0')+l('M12 50l-6 8h12M52 50l6 8H46',GD,4),
mosquito:()=>e(32,24,6,8,'#6b5a78')+c(32,12,5,'#6b5a78')+l('M32 15v12',K,1.500)+l('M32 32q2 14-4 24','#6b5a78',5)+e(17,22,14,5,'#dff3f8')+e(47,22,14,5,'#dff3f8')+l('M27 28L14 40l-2 16M29 30L20 44v16M37 28l13 12 2 16M35 30l9 14v16'),
pond:()=>e(32,42,29,17,WD)+l('M14 40q4-3 8 0M36 48q5-3 10 0',WH)+l('M50 34V14M55 36V20',GD,3)+r(47.500,10,5,11,BD,2),
seedling:()=>r(4,30,56,30,BD,3)+p('M24 44q0-10 9-10t9 10q0 9-9 9t-9-9z','#e8b46c')+l('M33 34q-3-8 3-16',G,4)+l('M33 53v7M30 52l-5 6M36 52l5 6',S)+r(4,30,56,2,K,0,0),
eggs:()=>p('M4 46q28-20 56-2q-20 18-56 2z',G)+[[22,38],[31,34],[40,38],[27,44],[37,45]].map(q=>e(...q,4.5,5.5,'#fff3dc')).join(''),
larva:()=>p('M4 52q28-10 56-2v5H4z',G)+[12,21,30,39].map(x=>c(x,42,7,'#b6d85a')).join('')+c(49,39,8,'#b6d85a')+c(51,37,1.6,K,0),
pupa:()=>l('M6 8h52',BD,5)+l('M32 10v6')+p('M32 14q14 8 10 26q-4 14-10 20q-6-6-10-20q-4-18 10-26z','#9c8b4a')+l('M23 30h18M22 40h20'),
clip:()=>l('M22 18v26a10 10 0 0 0 20 0V16a7 7 0 0 0-14 0v26a4 4 0 0 0 8 0V20',MD,4),
coin:()=>c(32,34,22,'#d98a4b')+c(32,34,16,'none')+t(32,41,'5',20),
can:()=>r(16,10,32,48,M,5)+r(16,22,32,22,R)+e(32,11,16,4,WH),
ruler:()=>r(2,24,60,17,Y,2)+l('M10 24v8M18 24v5M26 24v8M34 24v5M42 24v8M50 24v5'),
magnets:()=>`<g transform="translate(-18 0)">${mag(0,24,'S','N')}</g>`+`<g transform="translate(18 0)">${mag(24,24,'N','S')}</g>`,
magnet:()=>`<g transform="translate(-16 -16) scale(1.5)">${mag(12,24)}</g>`,barR:()=>r(2,20,60,24,M)+t(32,38,'R',18),
nail:()=>`<g transform="rotate(8 32 44)">${r(4,40,50,7,MD,1)+p('M54 40l8 3.500-8 3.500z',MD)+r(1,35,5,17,MD,1)}</g><g transform="rotate(-28 34 22)">${mag(14,14)}</g>`,
board:()=>r(26,4,12,56,'#d9a566'),
flowerblue:()=>l('M32 28v24',GD,4)+flower(WH)+glass(18,36,28,24,.7,'#4a7fd0'),
stem:()=>r(18,2,28,60,G,3)+r(23,2,5,60,WH,0)+r(36,2,5,60,'#d6f0a8',0)+l('M18 20Q4 18 2 8M46 34q14-2 16-12',GD,5),
ringed:()=>r(24,2,16,58,BD,1)+r(26,28,12,11,'#ffe9c2')+p('M24 14Q8 14 4 4q16-2 20 10zM40 12q14-2 20-10q-18-2-20 10z',G)+l('M46 34h10m-10 0l4-4m-4 4l4 4',R,2.500),
cylleaf:()=>plant(1,32)+l('M32 40v18',GD,4)+glass(18,34,28,26,.75)+r(18,38,28,4,Y,0),
cylbare:()=>plant(0,32)+l('M32 40v18',GD,4)+glass(18,34,28,26,.75)+r(18,38,28,4,Y,0),
gut:()=>gut,rice:()=>p('M12 30q4-14 20-14t20 14z',WH)+p('M6 30h52q-2 26-26 26T6 30z','#4a7fd0')+l('M40 22L58 4M45 24L62 9',BD,3),
runner:()=>c(38,10,7,S)+l('M36 18L28 36',R,9)+l('M35 20l12 8 8-6M33 22l-12 4-4 10',S,4)+l('M29 36l12 8-4 14M27 37l-8 12-14 1',K,5),
box:(n)=>r(12,16,40,32,'#fbe0c0',6)+t(32,38,n,18),
potato:()=>e(32,34,24,17,'#e8b46c')+c(24,30,2,B,0)+c(40,38,2,B,0),potatoes:()=>[[14,24],[30,20],[46,24],[20,38],[36,36],[50,40],[12,50],[28,50],[44,52]].map(q=>r(q[0]-5,q[1]-5,10,10,'#e8b46c',2)).join(''),
balloon:()=>e(32,24,17,20,R)+p('M29 44h6l2 5H27z',R)+l('M32 49q-5 6 1 13')+e(26,17,4,6,'#ffffff99',0),
lamp:()=>p('M18 28L26 6h12l8 22z',Y)+l('M32 28v26',K,4)+r(20,54,24,6,MD,2)+l('M14 34l-6 6M32 34M50 34l6 6',O,2.500),
drum:()=>r(12,26,40,28,R,3)+e(32,26,20,8,'#fff3dc')+l('M8 6l20 18M56 6L38 23',BD,3),
shadow:()=>person('#4a7fd0',22)+p('M12 58h20l28 4H30z','#00000055',0),
ice:()=>p('M10 22l20-10 24 8v26L34 58 10 48z',W)+l('M10 22l24 9 20-11M34 31v27')+l('M16 34l8 10',WH,3),
water:()=>glass(16,8,32,50,.65),
tallglass:()=>glass(22,4,20,56,.8),bowl:()=>p('M6 34h52q-3 22-26 22T6 34z',W)+l('M4 34h56',K,2.5),
football:()=>c(32,34,24,WH)+p('M32 24l9 7-3 11H26l-3-11z',K)+l('M32 24V10M41 31l13-4M38 42l8 11M26 42l-8 11M23 31l-13-4'),
pump:()=>r(24,22,14,34,'#4a7fd0',2)+l('M31 22V8M20 7h22',K,4)+l('M38 50h12q8 0 8-14',K,3)+r(16,56,30,5,K,1),
cyl:(v)=>{const h=v*.5;return r(20,58-h,24,h,W,0,0)+l('M20 4v54h24V4M14 60h36')+[20,40,60,80,100].map(q=>l(`M44 ${58-q*.5}h-7`,K,1.500)).join('')+(v>50?e(29,53,6,4,MD):'')+(v>72?e(38,51,4,5,MD):'')},
upglass:()=>glass(4,14,56,46,.78)+p('M22 28q0-4 4-4h12q4 0 4 4v26H22z','#ffffffb0'),
book:()=>p('M32 18Q18 8 4 14v38q14-6 28 4q14-10 28-4V14Q46 8 32 18z',WH)+l('M32 18v38M10 24q8-2 16 3M10 33q8-2 16 3M54 24q-8-2-16 3M54 33q-8-2-16 3'),
eye:()=>p('M4 32Q32 4 60 32Q32 60 4 32z',WH)+c(32,32,12,'#8a5a3a')+c(32,32,5.5,K)+c(35,28,2.5,WH,0),
sun:()=>Array.from({length:8},(_,i)=>`<path d="M32 3v9" stroke="${O}" stroke-width="4" transform="rotate(${i*45} 32 32)"/>`).join('')+c(32,32,15,Y),
moon:()=>p('M42 8A25 25 0 1 0 56 44A21 21 0 0 1 42 8z','#f3ecc0'),mirror:()=>e(32,26,18,22,W)+l('M24 24l12-12M28 32l12-12',WH,3)+r(28,48,8,12,BD,2),
wall:()=>r(8,8,48,48,'#fdf6f0')+l('M8 20h48M8 32h48M8 44h48M24 8v12M42 8v12M16 20v12M34 20v12M50 20v12M24 32v12M42 32v12M16 44v12M34 44v12M50 44v12','#d9c6d0',1.500),
torch:()=>p('M4 24h26l10-8v32l-10-8H4z','#4a7fd0')+r(39,14,6,36,Y,1)+l('M49 20l12-6M49 32h13M49 44l12 6',Y,3)+r(12,20,9,5,R,1),
toy:()=>c(18,16,7,B)+c(46,16,7,B)+c(32,22,15,B)+e(32,46,14,14,B)+e(32,27,6,5,S)+c(26,19,2,K,0)+c(38,19,2,K,0)+c(32,25,2,K,0)+c(16,42,5,B)+c(48,42,5,B),
screen:()=>r(24,4,10,56,'#fdf6f0')+l('M18 60h22',K,3),
sheet:(n)=>r(22,8,20,46,['#dff3f8','#f6efe0','#d9a566'][n-1])+(n==='1'?l('M26 22l8-8',WH):''),
sensor:()=>r(12,14,40,42,MD,6)+c(32,28,8,K)+r(20,42,24,9,'#c9f2da',2),
tin:()=>r(16,12,32,42,M)+e(32,54,16,5,M)+r(17,40,30,14,M,0,0)+e(32,12,16,5,WH),
soup:()=>l('M40 30L58 4',MD,4)+p('M6 30h48q-2 26-24 26T6 30z',R)+e(30,30,24,5,O)+l('M18 20q-4-5 0-9M28 18q-4-5 0-9'),
block:(f)=>p('M8 22l12-10h36L44 22z',f)+r(8,22,36,34,f)+p('M44 22l12-10v34L44 56z',f),
chairm:()=>chair(M),chairw:()=>chair(B),
jar:()=>r(14,18,36,42,'#dff3f8',6)+r(18,34,28,22,PU,4)+r(12,6,40,13,M,2)+l('M20 8v9M28 8v9M36 8v9M44 8v9')+drop(58,8)+drop(6,8),
hotcup:()=>cup(WH)+thermo(30,6,.7),tub:()=>p('M4 28h56q0 26-14 26H18Q4 54 4 28z',WH)+e(32,28,28,5,W)+l('M16 54v6M48 54v6',K,3)+l('M10 26V10q0-4 6-4',MD,4),
flower:()=>l('M32 28v32',GD,4)+p('M32 50q14 0 16-12q-14 0-16 12z',G)+flower(PK),
flowercut:()=>l('M32 40v20',GD,4)+p('M12 20q2 22 20 22t20-22q-10 0-14 8q-2-12-6-14q-4 2-6 14q-4-8-14-8z',PK)+l('M32 32V10',GD,4)+c(32,9,4,Y)+l('M22 34l-4-12M42 34l4-12',S,2.500)+l('M12 18l8 6m0-6l-8 6M44 18l8 6m0-6l-8 6',R,2),
bee:()=>e(24,20,8,11,'#dff3f8')+e(38,20,8,11,'#dff3f8')+e(32,36,20,13,Y)+l('M26 24v24M36 24v24',K,5)+c(47,33,2,K,0)+l('M50 27l6-7M46 25l3-8'),
feather:()=>l('M30 60Q30 30 20 12',GD,4)+p('M20 14q-8 0-10-8q10 0 10 8zM23 20q10-4 8-12q-10 2-8 12z','#b9b48a')+l('M26 28q12 0 20 12M46 40l-2 14M46 40l5 13M46 40l9 9M42 35l-2 13M39 32l-4 12','#c9a66b',2),
wing:()=>p('M22 44Q30 4 58 6Q58 30 34 50z','#e2c48c')+l('M28 44Q40 24 54 10M34 44q12-10 18-22',BD,1.500)+e(22,50,10,8,BD),
sperm:()=>c(42,32,18,'#ffd9d0')+c(42,32,6,O)+e(12,20,5,3.500,WH)+l('M7 20q-3-3-6 0',K,1.500)+e(12,40,5,3.500,WH)+l('M7 40q-3 3-6 0',K,1.500),
steamglass:()=>glass(14,28,36,32,.6)+l('M22 22q-4-5 0-10M32 22q-4-5 0-12M42 22q-4-5 0-10',WD,3),
icetherm:()=>`<g transform="translate(-6 14) scale(.75)">${I.ice()}</g>`+thermo(52,6,.2),
coldcan:()=>I.can()+[[14,30],[51,24],[12,46],[52,44],[24,52],[40,16]].map(q=>drop(...q,.8)).join(''),
shirt:()=>l('M0 6h64',BD,2)+p('M20 8l-16 10 6 11 7-4v32h30V25l7 4 6-11L44 8q-12 8-24 0z','#4a7fd0')+drop(26,63,.8)+drop(40,62,.8),
tray:(f)=>(f?p('M14 34h36l-5 20H19z',W)+l('M12 34h40',K,3):p('M4 34h56l-6 20H10z',W)+l('M2 34h60',K,3))+(f==='w'?l('M4 12h30q8 0 6-6M4 21h44q8 0 6 6',MD,3):''),
heatbeaker:()=>glass(14,4,36,34,.6)+r(20,15,11,10,WH,1)+r(33,17,11,10,WH,1)+l('M8 40h48M12 40l-4 22M52 40l4 22')+flame(32,62,.8),
airpie:()=>c(32,32,26,'#dff3f8')+p('M32 32V6A26 26 0 0 0 7 25z',O)+t(38,44,'?',20),
fish:()=>p('M44 32l16-13v26z',O)+e(30,32,22,14,O)+c(17,28,2.500,K,0)+l('M26 22q5 10 0 20M34 19l4-9 6 11'),
guppies:()=>[[10,6],[26,24],[2,38]].map(q=>`<g transform="translate(${q}) scale(.5)">${I.fish()}</g>`).join('')+l('M58 62V44M52 62V50',GD,3),
lungs:()=>`<g transform="translate(-14 -2) scale(1.44)">${lungs(32,20)}</g>`+l('M16 2v15m0 0l-5-5m5 5l5-5M48 17V2m0 0l-5 5m5-5l5 5',WD,3),
heart:()=>heart(32,38,1.700),
loop:()=>lungs(32,14)+l('M46 24q14 16-8 28m0 0l7-1m-7 1l3-6M24 52q-22-12-8-28m0 0l-6 4m6-4l1 7',R,3)+heart(32,52,.9)+t(61,44,'M')+t(3,44,'N'),
bulb:()=>c(32,24,18,'#fff1c2')+r(24,41,16,14,MD,2)+l('M26 28l4-8 4 8 4-8M24 46h16M24 50h16'),
battery:()=>r(6,20,46,24,G,3)+r(52,27,6,10,MD)+t(17,37,'−',16)+t(42,37,'+',16),
wire:()=>l('M4 46C10 6 26 60 34 28S52 10 60 20',R,5)+c(4,46,3,MD)+c(60,20,3,MD),
house:()=>p('M4 28L32 6l28 22z',R)+r(10,28,44,32,'#fff3dc')+r(16,34,12,10,Y)+r(36,34,12,10,Y)+r(27,46,10,14,BD),
bubbles:()=>glass(10,8,44,52,.85)+l('M30 58q-6-14 2-28M36 58q8-12 2-24',GD,4)+[[24,30],[38,24],[30,18],[42,38],[20,44]].map(q=>c(...q,2.500,WH)).join(''),
coverleaf:()=>I.leaf()+`<g transform="rotate(-45 32 32)">${r(22,16,15,34,K,1)}</g>`,
bus:()=>r(4,12,56,36,R,5)+[9,22,35].map(x=>r(x,18,10,11,W,1)).join('')+r(49,18,8,22,W,1)+c(17,48,7,K)+c(45,48,7,K)+c(17,48,2.500,WH,0)+c(45,48,2.500,WH,0),
kettle:()=>p('M16 20h28l6 38H10z',M)+p('M12 34L2 24l6-3 8 7z',M)+l('M44 24q16 2 8 24',K,4)+l('M22 20q8-10 16 0',K,3)+l('M50 57h12',K,3),
slide:()=>l('M12 14v46M22 14v46M12 26h10M12 38h10M12 50h10',MD,3)+l('M20 16q10 2 16 20t26 20',O,6)+c(19,4,4,S)+r(15,8,8,9,'#4a7fd0',3),
windup:()=>car(G)+l('M2 30h8M2 25v10',Y,4),
marble:()=>c(32,10,7,'#4a7fd0')+l('M32 20v20m0 0l-4-5m4 5l4-5',MD,2.500)+r(8,46,48,15,'#c98a63',2),
hen:()=>I.chicken(),egg:()=>p('M32 6q18 18 18 34t-18 18T14 40T32 6z','#fff3dc'),friedegg:()=>p('M8 34q0-20 20-18q22-8 28 12q4 20-18 22Q10 56 8 34z',WH)+c(32,33,9,Y),
dropball:()=>l('M4 6h16l12 6',S,7)+c(38,24,9,R)+l('M4 60h56',K,3)+l('M30 38v8M46 38v8',MD,2),
throwball:()=>c(32,12,9,R)+l('M24 26v7M40 26v7',MD,2)+p('M18 46q2-6 6 0v6h16v-6q4-6 6 0l-3 14H21z',S),
pushbox:()=>r(20,16,34,32,B)+l('M20 32h34')+l('M4 32h12m0 0l-5-5m5 5l-5 5',R,3)+l('M2 50h60',K,3),
chain:()=>c(18,34,14,MD)+c(18,34,5,WH)+c(50,34,8,MD)+l('M18 19h32M18 49h32',K,4)+l('M22 19h28M22 49h28',WH,1)+l('M36 10l3-6h8l2 8',Y,4),
kick:()=>p('M4 10h16l4 26 16 6v10H8z','#4a7fd0')+c(50,46,10,WH)+p('M50 41l5 4-2 5h-6l-2-5z',K),
spring:(v)=>spring(32,18.6+v*.0744,+v),
grass:()=>r(2,54,60,7,BD,2)+l('M10 55Q8 34 4 26M18 55Q20 30 14 14M28 55Q28 30 32 12M38 55Q38 34 48 18M48 55Q50 38 60 32',G,4.500),
hopper:()=>e(30,36,20,7,'#9ccc4a')+c(50,32,7,'#9ccc4a')+c(52,30,1.500,K,0)+l('M24 38L14 14 6 54M36 42l-2 14M44 40l2 16M54 27l8-14',GD,3),
snake:()=>l('M6 54h36q12 0 10-10t-14-8H22q-10 0-8-10t14-8h16',K,11)+l('M6 54h36q12 0 10-10t-14-8H22q-10 0-8-10t14-8h16',PU,7.500)+c(47,18,7,PU)+c(49,16,1.600,K,0)+l('M54 19l6 2',R),
log:()=>r(4,34,50,20,BD,8)+e(54,44,6,10,S)+e(54,44,3,5,'none')+l('M14 40h24M10 47h20',K,1.500)+p('M4 60q20-10 56 0z',B),
cactus:()=>r(25,8,15,46,G,7)+l('M25 38H14V24M40 32h11V18',K,10)+l('M26 38H14V24M39 32h12V18',G,6.500)+l('M29 16l-3-3M36 24l4-3M30 34l-4-3M35 44l4-3')+p('M4 54h56v6H4z','#f0d08a'),
waterplant:()=>r(4,20,56,40,WD,4)+l('M18 60q-8-16 2-34M32 60q8-18-2-36M46 60q-8-14 2-32',GD,5),
tadpole:()=>l('M30 32q12-10 16 0t14 0',K,5)+e(20,32,14,11,'#6b5a78')+c(14,29,2,WH,0),
heron:()=>l('M38 34Q50 26 42 16t2-10',M,5)+c(45,8,5,M)+p('M49 7l14 3-14 3z',O)+c(46,7,1.300,K,0)+e(28,36,16,9,M)+l('M26 45v16M33 45v16',O,2.500),
flock:()=>[[14,18],[32,10],[50,18],[24,36],[44,36]].map(([x,y])=>l(`M${x-9} ${y}q5-6 9 2q4-8 9-2`,K,3)).join('')+c(54,54,6,Y),
bear:()=>e(28,38,23,14,WH)+c(50,26,10,WH)+c(44,17,3.500,WH)+c(55,17,3.500,WH)+c(52,25,1.500,K,0)+c(59,28,2,K,0)+r(9,44,9,15,WH,3)+r(36,44,9,15,WH,3),
wind:()=>l('M4 22h38q10 0 8-10M4 34h48q10 0 8 10M4 46h24q8 0 6 8',WD,4),
spores:()=>c(26,26,20,'#fffbe8')+[[18,20],[28,16],[34,26],[24,30],[16,31],[30,36]].map(q=>c(...q,2.500,B)).join('')+l('M41 41l17 17',BD,7),
spark:()=>p('M36 2L12 36h16l-6 26 28-36H34z',Y),
pan:()=>r(4,28,40,22,MD,4)+l('M44 34h18',K,8)+flame(24,62,.45),
tree:()=>r(27,36,10,24,BD)+c(20,26,13,G)+c(44,26,13,G)+c(32,16,14,G),
seeds:()=>p('M32 14q10-14 20-8q-4 12-20 8z',G)+c(32,36,21,R)+p('M32 20q12 16 0 32q-12-16 0-32z','#fff3dc')+e(28,36,2.500,5,BD)+e(36,36,2.500,5,BD),
clouds:()=>e(24,30,18,11,WH)+e(40,26,16,13,WH)+l('M8 50h26q8 0 6-7M14 58h34',WD,3),
night:()=>r(4,4,56,56,'#2b2550',6)+c(44,18,6,'#f3ecc0',0)+t(26,48,'?',24).replace('<text','<text fill="#fff" class="lt"'),
// everyday things for the word problems
bell:()=>p('M32 6q16 2 16 24l6 16H10l6-16Q16 8 32 6z',Y)+c(32,51,6,O),person:n=>person(['#4a7fd0',R,G,PU][n||0]),girl:()=>person(PK),boy:()=>person('#4a7fd0'),
juice:()=>p('M16 16h32l-5 44H21z','#d6f0a8')+l('M34 16L42 2',R,3)+c(48,16,8,'#b6d85a')+c(48,16,4,WH),tea:()=>p('M16 14h32l-5 46H21z','#d9a77a')+r(13,9,38,6,WH,2)+l('M32 9V0',PU,5)+[[25,54],[32,55],[39,54],[28,48],[36,48]].map(q=>c(...q,3,K)).join(''),
bun:()=>p('M8 44q-2-28 24-28t24 28q-24 10-48 0z','#e8a850')+l('M22 24l4 5M34 21l3 6M44 28l2 5','#fff3dc',2.500),pen:()=>`<g transform="rotate(45 32 32)">${r(26,0,12,44,'#4a7fd0',2)+p('M26 44h12l-6 14z',S)+r(26,0,12,8,R,2)}</g>`,
note:v=>r(2,14,60,36,'#bfe6c9',3)+c(32,32,12,WH)+t(32,37,'$'+v,+v>99?10:13),wallet:()=>r(4,16,54,40,B,5)+r(36,28,26,16,BD,4)+c(45,36,3,Y)+r(10,10,38,8,'#bfe6c9',1),
meal:()=>c(32,34,26,WH)+c(32,34,17,'#fbe0c0')+c(27,31,6,R)+c(38,36,7,G),'school bag':()=>r(12,16,40,44,R,10)+l('M22 16q0-12 10-12t10 12',K,3)+r(18,36,28,18,Y,4)+l('M18 43h28'),
'pair of shoes':()=>p('M4 22h14q8 14 24 14v10H4z',WH)+p('M18 36h14q8 14 26 14v10H18z','#4a7fd0')+l('M18 54h40',WH),'badminton racket':()=>e(24,20,16,19,'#eef7fa')+l('M12 12h24M9 20h30M12 29h24M17 4v32M24 1v38M31 4v32',MD,1)+l('M30 38l20 24',R,5),
watch:()=>r(22,0,20,64,PU,3)+c(32,32,18,WH)+l('M32 21v11l8 5',K,3),tablet:()=>r(8,4,48,56,K,5)+r(13,9,38,42,W,2)+c(32,55,2.500,WH,0),
printer:()=>r(18,4,28,18,WH)+r(6,20,52,24,MD,4)+r(16,36,32,24,WH)+l('M21 44h22M21 51h16')+c(50,27,2.500,G),tap:()=>r(4,14,30,10,MD,2)+p('M30 14h12q12 0 12 14H44q0-4-6-4h-8z',MD)+r(18,4,5,10,MD)+r(10,1,21,5,R,2)+drop(49,40,1.300)+drop(49,56,1.300),
tank:()=>glass(4,14,56,46,.35),leaktank:()=>glass(4,8,52,44,.35)+drop(59,52,1.200)+drop(59,62,.8),carpark:()=>r(8,4,30,30,'#4a7fd0',4)+t(23,27,'P',24).replace('<text','<text class="lt"')+l('M23 34v26',MD,4)+`<g transform="translate(26 26) scale(.58)">${car(R)}</g>`,
cards:()=>`<g transform="rotate(-12 28 34)">${r(12,12,26,38,O,3)}</g><g transform="rotate(10 38 34)">${r(26,12,26,38,Y,3)+p('M39 21l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z',R)}</g>`,stamp:()=>r(12,8,40,48,WH)+r(17,13,30,38,W)+p('M17 44l10-14 8 9 5-6 7 11v7H17z',G)+`<rect x="12" y="8" width="40" height="48" fill="none" stroke-dasharray="3 3"/>`,
beads:()=>c(32,34,22,'none')+Array.from({length:12},(_,i)=>c(32+22*Math.cos(i*.5236),34+22*Math.sin(i*.5236),5.200,[R,Y,'#4a7fd0'][i%3])).join(''),marbles:()=>r(12,14,40,46,'#dff3f8',7)+r(16,7,32,8,M,2)+[[22,52,R],[33,52,Y],[43,51,G],[27,42,'#4a7fd0'],[39,41,PU],[20,40,O],[33,32,R]].map(q=>c(q[0],q[1],5.500,q[2])).join(''),
stickers:()=>c(20,22,14,Y)+l('M14 24q6 7 12 0')+p('M44 24l5 10 11 1-8 8 2 11-10-5-10 5 2-11-8-8 11-1z',PK),robot:()=>r(16,8,32,22,M,4)+r(12,33,40,24,R,4)+c(25,19,3,K)+c(39,19,3,K)+l('M32 8V1')+c(32,2,2,Y)+l('M20 57v6M44 57v6',MD,5),club:()=>[14,32,50].map((x,i)=>`<g transform="translate(${x-16} ${i===1?0:10}) scale(.5)">${person([R,'#4a7fd0',G][i])}</g>`).join('')+r(6,44,52,14,Y,3),
ricebag:()=>p('M14 14h36q8 24 2 46H12Q6 38 14 14z','#fff3dc')+p('M14 14q18 8 36 0l-4-8H18z',O)+t(32,44,'Rice',13),
};
const lab=(x,y,s)=>String(s).split('|').map((q,i)=>`<text x="${x.toFixed(1)}" y="${y+i*15}" class="mid" stroke="none">${q}</text>`).join('');
const wrap=(w,h,s,alt)=>`<svg class="pic" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt||'Picture for this question'}">${s}</svg>`;
function row(spec,o={}){const its=(Array.isArray(spec)?spec:spec.split(' ').map(s=>{const[,n,a,b]=s.match(/^([^@:]+)(?:@([^:]*))?(?::(.*))?$/);return[n,b&&b.replace(/_/g,' '),a]}));
 const sym=n=>'>+=|'.includes(n),tot=its.reduce((s,i)=>s+(sym(i[0])?.38:1),0),cell=Math.min(its.length===1?116:96,316/tot),z=Math.min(its.length===1?100:76,cell-8),W0=320,L=Math.max(0,...its.map(i=>i[1]?String(i[1]).split('|').length:0));let x=(W0-cell*tot)/2,s='';
 for(const[n,b,a]of its){const w=sym(n)?cell*.38:cell,m=x+w/2;if(sym(n))s+=n==='>'?l(`M${m-7} ${z/2+4}h13m0 0l-5-5m5 5l-5 5`,K,3):n==='|'?l(`M${m} 6v${z}`,'#d9c6d0',2):`<text x="${m}" y="${z/2+12}" class="mid" style="font-size:22px">${n}</text>`;
  else{const f=I[n==='?'?'q':n];if(!f)throw Error('no icon '+n);s+=`<g transform="translate(${(m-z/2).toFixed(1)} 4) scale(${(z/64).toFixed(3)})" stroke="${K}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${f(a)}</g>`;if(b)s+=lab(m,z+20,b)}x+=w}
 return wrap(W0,Math.ceil(z+10+L*15),s,o.alt||'Picture: '+its.filter(i=>!sym(i[0])).map(i=>i[1]?String(i[1]).replace(/\|/g,' '):/animal|night/.test(i[0])?'picture':i[0]==='?'?'unknown':i[0]).join(', '))}

// ---------- number pictures ----------
const col=['#ffd9a0','#bfe3f5','#c9f2da','#f7c6d6'];
const N={row,
 tiles(a){const w=a.map(q=>Math.max(26,String(q).length*11+14)),T=w.reduce((s,q)=>s+q+4,0);let x=(320-T)/2,s='';a.forEach((q,i)=>{const op=/^[−+×÷()=]$/.test(q);s+=r(x,op?18:10,w[i],op?30:46,op?'#fff':col[i%4],7)+`<text x="${x+w[i]/2}" y="39" class="mid" stroke="none" style="font-size:18px">${q}</text>`;x+=w[i]+4});return wrap(320,64,`<g stroke="${K}" stroke-width="1.8">${s}</g>`,'Number tiles')},
 place(v){const [a,b='']=String(v).split('.'),H=['Ones','Tens','Hund.','Thou.','10 th.','100 th.','Mil.'],D=['Tenths','Hundr.','Thous.'],n=a.length+b.length,w=Math.min(56,312/n);let x=(320-w*n)/2,s='';[...a,...b].forEach((d,i)=>{const h=i<a.length?H[a.length-1-i]:D[i-a.length];s+=r(x,4,w,20,'#f6e9ef')+r(x,24,w,38,col[i<a.length?0:1])+`<text x="${x+w/2}" y="18" class="mid" stroke="none" style="font-size:${w<48?10.500:12}px">${h}</text><text x="${x+w/2}" y="51" class="mid" stroke="none" style="font-size:22px">${d}</text>`;x+=w});if(b)s+=c((320-w*n)/2+w*a.length,54,4.500,K);return wrap(320,68,`<g stroke="${K}" stroke-width="1.5">${s}</g>`,'Place value chart')},
 bars(a){const h=a.length*36+4;return wrap(320,h,`<g stroke="${K}" stroke-width="1.800">${a.map((b,i)=>{const L=b.l?70:10,w=(b.w||1)*(b.r?210:300-(b.l?60:0)),u=w/b.n,y=6+i*36;return(b.l?`<text x="62" y="${y+18}" class="end" stroke="none">${b.l}</text>`:'')+Array.from({length:b.n},(_,j)=>r(L+j*u,y,u,26,j<(b.k??b.n)?col[i%4]:WH)).join('')+(b.t||[]).map(([at,s])=>`<text x="${L+at*w}" y="${y+18}" class="mid" stroke="none">${s}</text>`).join('')+(b.r?`<text x="${L+w+8}" y="${y+18}" stroke="none">${b.r}</text>`:'')}).join('')}</g>`,'Bar picture')},
 dots(groups,per=12){let y=10,s='';groups.forEach(([n,lb,k=n],g)=>{if(lb){s+=`<text x="10" y="${y+4}" stroke="none">${lb}</text>`;y+=16}for(let i=0;i<n;i++)s+=c(34+(i%per)*(252/(per-1)),y+Math.floor(i/per)*17+2,6.500,i<k?['#f29a4b','#4a9fd8'][g]:WH);y+=Math.ceil(n/per)*17+8});return wrap(320,y,`<g stroke="${K}" stroke-width="1.5">${s}</g>`,'Counters')},
 balance(a,b){return wrap(320,112,`<g stroke="${K}" stroke-width="2" stroke-linejoin="round">${p('M160 34l16 66h-32z',O)+r(120,98,80,8,BD,2)+l('M50 34h220',K,5)+l('M70 34L40 74M70 34l30 40M250 34l-30 40M250 34l30 40')+p('M28 74h84q-6 16-42 16t-42-16z',M)+p('M208 74h84q-6 16-42 16t-42-16z',M)+r(42,46,56,28,col[0],5)+r(222,46,56,28,col[1],5)}</g><text x="70" y="65" class="mid">${a}</text><text x="250" y="65" class="mid">${b}</text>`,'Balance scale')},
 alg(q){const it=[];q.forEach(([n,k,m])=>{if(m)it.push(m);for(let i=0;i<n;i++)it.push(k)});let x=8,y=6,s='';for(const k of it){const w=k==='−'||k==='+'?18:k===1?13:22;if(x+w>312){x=8;y+=32}s+=k==='−'||k==='+'?`<text x="${x+8}" y="${y+20}" class="mid" stroke="none" style="font-size:20px">${k}</text>`:k===1?c(x+5.500,y+13,5.500,col[1]):r(x,y,19,26,col[0],4)+`<text x="${x+9.500}" y="${y+18}" class="mid" stroke="none">${k}</text>`;x+=w}return wrap(320,y+34,`<g stroke="${K}" stroke-width="1.5">${s}</g>`,'Algebra blocks')},
 line(a,b,ticks,mark){const X=v=>24+(v-a)/(b-a)*272;return wrap(320,62,l('M10 28h300',K,2.500)+ticks.map(([v,s])=>l(`M${X(v)} 20v16`)+`<text x="${X(v)}" y="54" class="mid">${s}</text>`).join('')+(mark?`<path d="M${X(mark[0])} 28H${X(mark[1])}" stroke="${Y}" stroke-width="9" opacity=".8"/><text x="${(X(mark[0])+X(mark[1]))/2}" y="16" class="mid">?</text>`:''),'Number line')},
 ribbon(L,f){return wrap(320,82,`<g stroke="${K}" stroke-width="1.800">${r(10,22,300,20,PK,2)+r(10,58,46,16,PK,2)}</g>`+l('M10 14h300M10 9v10M310 9v10',K,1.500)+`<rect x="134" y="4" width="52" height="16" fill="#fff"/><text x="160" y="17" class="mid">${L} m</text><text x="64" y="71">one piece is ${f} m</text>`,'Ribbon')}
};
globalThis.GOK_PIC={...N,icons:I};
}
