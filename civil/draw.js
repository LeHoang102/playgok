// Small drawing kit for the question diagrams. Every diagram is a 320 x 150 SVG string.
// Classes (ln, th, dim, load, soil, conc, steel, wat ...) are coloured in style.css.
globalThis.D=(()=>{
const T=(x,y,s,c='')=>`<text x="${x}" y="${y}" class="${c||'mid'}">${s}</text>`;
const P=(d,c='ln')=>`<path d="${d}" class="${c}"/>`;
const R=(x,y,w,h,c='conc',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const C=(x,y,r,c='ln')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const arrow=(x1,y1,x2,y2,c='load')=>{const a=Math.atan2(y2-y1,x2-x1),h=8,q=t=>`${(x2-h*Math.cos(a+t)).toFixed(1)} ${(y2-h*Math.sin(a+t)).toFixed(1)}`;return P(`M${x1} ${y1}L${x2} ${y2}M${q(.45)}L${x2} ${y2}L${q(-.45)}`,c)};
const dim=(x1,x2,y,s)=>P(`M${x1} ${y-6}v12M${x2} ${y-6}v12M${x1} ${y}H${x2}M${x1+6} ${y-3}l-6 3 6 3M${x2-6} ${y-3}l6 3-6 3`,'dim')+T((x1+x2)/2,y+16,s);
const vdim=(y1,y2,x,s,left)=>P(`M${x-6} ${y1}h12M${x-6} ${y2}h12M${x} ${y1}V${y2}M${x-3} ${y1+6}l3-6 3 6M${x-3} ${y2-6}l3 6 3-6`,'dim')+T(left?x-9:x+9,(y1+y2)/2+5,s,left?'end':'start');
const pin=(x,y)=>P(`M${x} ${y}l-10 16h20z`,'sup')+P(`M${x-15} ${y+16}h30M${x-12} ${y+16}l-5 6M${x-4} ${y+16}l-5 6M${x+4} ${y+16}l-5 6M${x+12} ${y+16}l-5 6`);
const roller=(x,y)=>C(x,y+8,8,'sup')+P(`M${x-15} ${y+16}h30M${x-12} ${y+20}h24`);
const wall=(x,y,h=60)=>P(`M${x} ${y-h/2}v${h}`,'th')+P(Array.from({length:6},(_,i)=>`M${x} ${y-h/2+4+i*h/6}l-9 8`).join(''));
const beam=(x1,x2,y,h=9)=>R(x1,y-h,x2-x1,h,'steel');
const udl=(x1,x2,y,s)=>{const n=9,g=(x2-x1)/n;let o=P(`M${x1} ${y-24}H${x2}`,'load');for(let i=0;i<=n;i++)o+=arrow(x1+i*g,y-24,x1+i*g,y-1);return o+T((x1+x2)/2,y-31,s)};
const load=(x,y,s,l=34)=>arrow(x,y-l,x,y-1)+T(x,y-l-6,s);
const ground=(y,x1=0,x2=320,h=150)=>R(x1,y,x2-x1,h-y,'soil')+P(`M${x1} ${y}H${x2}`,'th');
const water=(x1,x2,y,b)=>R(x1,y,x2-x1,b-y,'wat')+P(`M${x1} ${y}H${x2}`,'wl')+P(`M${(x1+x2)/2-6} ${y-10}h12l-6 9z`,'tri');
const truck=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">`+R(0,-26,40,20,'or',2)+P('M42 -22h12l8 9v7H42z','or')+P('M46 -19h7l5 6H46z','wat')+C(11,-4,5,'tyre')+C(30,-4,5,'tyre')+C(52,-4,5,'tyre')+'</g>';
const car=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">`+P('M0 -5v-8l8-2 7-9h16l8 9 8 2v8z','or')+P('M16 -21h7v6H11zM25 -21h5l5 6H25z','wat')+C(11,-4,4.5,'tyre')+C(36,-4,4.5,'tyre')+'</g>';
const man=(x,y)=>C(x,y-26,5,'skin')+P(`M${x-6} ${y-28}q6-9 12 0z`,'or')+P(`M${x-6} ${y-20}h12v11h-12z`,'or')+P(`M${x-3} ${y-9}v9M${x+3} ${y-9}v9`,'th');
const svg=(s,label,h=150)=>`<svg viewBox="0 0 320 ${h}" role="img" aria-label="${label}">${s}</svg>`;
return{T,P,R,C,arrow,dim,vdim,pin,roller,wall,beam,udl,load,ground,water,truck,car,man,svg}})();
