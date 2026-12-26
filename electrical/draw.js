// Drawings for the questions: circuit symbols (IEC style), one-line diagrams, waveforms and panels.
// A part runs from point 1 to point 2: part('r',x1,y1,x2,y2,'label'). Labels sit above a level part and to the right of an upright one.
{
const f1=v=>+v.toFixed(1);
const line=(d,c='w')=>`<path d="${d}" class="${c}"/>`;
const wire=(...p)=>line('M'+p.map(q=>q.join(' ')).join('L'));
const T=(x,y,s,c='',z=0)=>`<text x="${f1(x)}" y="${f1(y)}" class="${c}"${z?` style="font-size:${z}px"`:''}>${s}</text>`;
const M=(x,y,s,z)=>T(x,y,s,'mid',z);
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3.4" class="dot"/>`;
const node=(x,y)=>`<circle cx="${x}" cy="${y}" r="4" class="open"/>`;
const gnd=(x,y)=>line(`M${x} ${y}v8M${x-10} ${y+8}h20M${x-6} ${y+12}h12M${x-2.5} ${y+16}h5`);
const box=(x,y,w,h,s,c='body')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" class="${c}"/>`+s.split('|').map((l,i,a)=>M(x+w/2,y+h/2+5+(i-(a.length-1)/2)*15,l)).join('');
const arrow=(x1,y1,x2,y2,c='w')=>{const a=Math.atan2(y2-y1,x2-x1),k=8,q=.45;return line(`M${x1} ${y1}L${x2} ${y2}M${f1(x2-k*Math.cos(a-q))} ${f1(y2-k*Math.sin(a-q))}L${x2} ${y2}L${f1(x2-k*Math.cos(a+q))} ${f1(y2-k*Math.sin(a+q))}`,c)};
const cir=(r,c='body')=>`<circle r="${r}" class="${c}"/>`;
const tri='<path d="M-8-9L8 0L-8 9z" class="body"/>';
// half length, shape on the x axis, upright text
const B={
 r:[18,'<rect x="-18" y="-7.500" width="36" height="15" class="body"/>'],
 var:[18,'<rect x="-18" y="-7.500" width="36" height="15" class="body"/><path d="M-13 14L14-14M6-13.500h8v8" class="w"/>'],
 z:[20,'<rect x="-20" y="-9" width="40" height="18" class="body"/>'],
 c:[4,'<path d="M-4-12v24M4-12v24" class="k"/>'],
 l:[20,'<path d="M-20 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0a5 5 0 0 1 10 0" class="k"/>'],
 bat:[4,'<path d="M-4-13v26" class="k"/><path d="M4-7v14" class="k" style="stroke-width:6"/>'],
 v:[15,cir(15)+'<path d="M-10-3.500v7M-13.500 0h7M7-3.500v7" class="w"/>'],
 ac:[15,cir(15),'~'],i:[15,cir(15)+'<path d="M9 0H-8M-2-5l-6 5l6 5" class="w"/>'],
 d:[8,tri+'<path d="M8-9v18" class="k"/>'],
 zen:[8,tri+'<path d="M12-12l-4 3v18l-4 3" class="k"/>'],
 led:[8,tri+'<path d="M8-9v18" class="k"/><path d="M0-13l7-9m-4 1l4-1v4M8-13l7-9m-4 1l4-1v4" class="w"/>'],
 pv:[15,'<rect x="-15" y="-11" width="30" height="22" class="pv"/><path d="M-5-11v22M5-11v22M-15 0h30" class="grid"/>'],
 sw:[14,'<circle cx="-12" r="2.500" class="open"/><circle cx="12" r="2.500" class="open"/><path d="M-10-2L10-11" class="k"/>'],
 swc:[14,'<circle cx="-12" r="2.500" class="open"/><circle cx="12" r="2.500" class="open"/><path d="M-10-1.500H10" class="k"/>'],
 lamp:[13,cir(13)+'<path d="M-9-9L9 9M9-9L-9 9" class="w"/>'],
 fuse:[15,'<rect x="-15" y="-6" width="30" height="12" class="body"/><path d="M-15 0h30" class="w"/>'],
 cb:[9,'<rect x="-9" y="-9" width="18" height="18" class="body"/><path d="M-6-6L6 6M6-6L-6 6" class="w"/>'],
 V:[14,cir(14),'V'],A:[14,cir(14),'A'],M:[19,cir(19),'M'],G:[19,cir(19),'G'],
 load:[20,'<rect x="-20" y="-10" width="40" height="20" class="load"/>'],
 tr:[17,'<circle cx="-6" r="11" class="ring"/><circle cx="6" r="11" class="ring"/>'],
 ct:[8,cir(8,'ring')+'<path d="M-9 0h18" class="w"/>']};
function part(k,x1,y1,x2,y2,lb='',o={}){const[h,s,t]=B[k],a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1),cx=(x1+x2)/2,cy=(y1+y2)/2,ux=Math.cos(a),uy=Math.sin(a),up=Math.abs(uy)>.7,hh={r:8,z:9,c:12,l:7,bat:13,v:15,ac:15,i:15,pv:11,led:22,sw:11,var:14,fuse:6,cb:9,M:19,G:19,load:10,V:14,A:14,lamp:13,tr:12,ct:8}[k]||10;
 let g=L>h*2?line(`M${f1(x1)} ${f1(y1)}L${f1(cx-ux*h)} ${f1(cy-uy*h)}M${f1(cx+ux*h)} ${f1(cy+uy*h)}L${f1(x2)} ${f1(y2)}`):'';
 g+=`<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(a*180/Math.PI)})">${s}</g>`;if(t)g+=M(cx,cy+6,t,t==='~'?22:16);
 if(lb){const ls=lb.split('|'),n=ls.length;g+=up?ls.map((l,i)=>T(cx+(o.left?-1:1)*(hh+6),cy+5+(i-(n-1)/2)*15,l,o.left?'end':'')).join(''):ls.map((l,i)=>M(cx,o.below?cy+hh+14+i*15:cy-hh-5-(n-1-i)*15,l)).join('')}
 return g}
const svg=(w,h,s,lb='Circuit for this question')=>`<svg viewBox="0 -5 ${w} ${h+10}" role="img" aria-label="${lb}">${s}</svg>`;
// a rectangle loop: source on the left, parts along the top, parts down the right
const npn=(x,y)=>line(`M${x-22} ${y}h16`)+line(`M${x-6} ${y-12}v24`,'k')+line(`M${x-6} ${y-5}L${x+10} ${y-15}V${y-28}M${x-6} ${y+5}L${x+10} ${y+15}V${y+28}M${x+3} ${y+15}l7 0l-3-7`);
const mos=(x,y)=>line(`M${x-24} ${y+8}h14`)+line(`M${x-10} ${y-11}v22M${x-5} ${y-13}v7M${x-5} ${y-3.5}v7M${x-5} ${y+6}v7`,'k')+line(`M${x-5} ${y-10}H${x+10}V${y-28}M${x-5} ${y+10}H${x+10}V${y+28}M${x-5} ${y}H${x+10}V${y+10}M${x+2} ${y-4}l-6 4l6 4`);
const opamp=(x,y,top='−')=>`<path d="M${x} ${y-30}L${x+54} ${y}L${x} ${y+30}z" class="body"/>`+M(x+10,y-10,top,17)+M(x+10,y+20,top==='−'?'+':'−',17);
const gate=(k,x,y,lb='')=>{const n=/^N|XN/.test(k)&&k!=='NOT'||k==='NOT',b=k.replace(/^N(?=AND|OR)/,'').replace('XNOR','XOR');let s=b==='AND'?`<path d="M${x} ${y-17}h18a17 17 0 0 1 0 34h-18z" class="body"/>`:b==='NOT'?`<path d="M${x} ${y-14}l30 14l-30 14z" class="body"/>`:`<path d="M${x-3} ${y-17}q26-1 41 17q-15 18-41 17q10-17 0-34z" class="body"/>`+(b==='XOR'?line(`M${x-9} ${y-17}q10 17 0 34`,'k'):'');const e=b==='AND'?35:b==='NOT'?30:38;return s+(n?`<circle cx="${x+e+4}" cy="${y}" r="4" class="body"/>`:'')+(lb?M(x+15,y+5,lb):'')};
// waveform: f(t) with t 0..1, returns -1..1
const wave=(x,y,w,h,f,c='tr')=>{let d='';for(let i=0;i<=120;i++)d+=(i?'L':'M')+f1(x+w*i/120)+' '+f1(y-h*f(i/120));return line(d,c)};
const axes=(x,y,w,up,dn=0)=>arrow(x,y+dn,x,y-up)+arrow(x,y,x+w,y);
const table=(h,rows)=>`<table><thead><tr>${h.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const plate=(name,rows)=>svg(320,30+rows.length*22+10,`<rect x="24" y="4" width="272" height="${rows.length*22+32}" rx="8" class="plate"/><circle cx="34" cy="14" r="3" class="dot"/><circle cx="286" cy="14" r="3" class="dot"/>`+M(160,23,name)+rows.map(([a,b],i)=>T(42,47+i*22,a)+T(278,47+i*22,b,'end')).join(''),name);
// a tappable place on a fault drawing
const spot=(id,x,y,w=54,h=40)=>`<g data-a="spot" data-v="${id}" class="spot"><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="9"/></g>`;
const loop=(src,sl,tops,rights,o={})=>{const n=tops.length,x0=62,x1=o.x1||252,y0=o.y0||38,y1=o.y1||138,w=(x1-x0)/(n||1);let s=part(src,x0,y0,x0,y1,'')+sl.split('|').map((l,i,a)=>T(x0-20,(y0+y1)/2+5+(i-(a.length-1)/2)*15,l,'end')).join('');
 s+=n?tops.map(([k,l],i)=>part(k,x0+i*w,y0,x0+(i+1)*w,y0,l)).join(''):wire([x0,y0],[x1,y0]);
 const m=rights.length,h=(y1-y0)/(m||1);s+=m?rights.map(([k,l],i)=>part(k,x1,y0+i*h,x1,y0+(i+1)*h,l)).join(''):wire([x1,y0],[x1,y1]);return s+wire([x0,y1],[x1,y1])};
globalThis.EE={line,wire,T,M,dot,node,gnd,box,arrow,part,svg,npn,mos,opamp,gate,wave,axes,table,plate,spot,loop,f1};
}
