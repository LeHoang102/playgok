// The voyage: a river that runs through eight eras, and Gok the pangolin in a dragon boat hung with lanterns.
{
const{at,g,icons:N,h:{p,l,c,e,r,rep,K}}=VNART;
// sky top, sky bottom, far hills, bank, water, panel colour
const LOOK=[
['#f7b267','#ffe9b8','#8dbfa0','#4f9d62','#3f9aa0','#17504b'],
['#e98a5b','#ffd9a0','#a8a06a','#8c8f45','#3d8b91','#6a2c18'],
['#8fd0d6','#fdeec5','#86bfa4','#5aa35f','#4ca3ac','#7c2030'],
['#d9533f','#ffc27a','#a0604f','#7a7a3c','#2f7680','#5c1a1a'],
['#f3a6a0','#ffe5c4','#93b69c','#6aa15a','#4a9fae','#1d4568'],
['#b487b8','#ffd6c2','#8f86a8','#5f9a63','#4a8fa8','#54244f'],
['#c9b26a','#fff0bd','#9aa06c','#7d9148','#5b9c98','#4b3a16'],
['#27416e','#ff9a6b','#5a5f8c','#3c6f6a','#2b6a86','#123c5a']];
const LAND=[
[['peak',322,1.35,0],['bamboo',165,1.5],['temple',215,1.5],['house',385,1.2],['drum',438,1.25],['bamboo',500,1.6],['palm',70,1.4]],
[['chamtower',420,1.9],['chamtower',470,1.4],['palm',520,1.5],['trung',190,1.55],['soldier',120,1.15],['soldier',90,1.1],['palm',40,1.5],['house',350,1]],
[['pine',130,1.6],['onepillar',200,1.75],['pine',262,1.2],['citadel',420,1.7],['pine',510,1.7],['khuevan',60,1.4]],
[['stonegate',420,1.45],['turtletower',185,1.75],['pine',250,1.3],['general',500,1.5],['soldier',540,1.2],['pine',90,1.5],['soldier',340,1.1]],
[['coveredbridge',430,1.45],['lantern',345,1.1],['lantern',515,1.1],['stelet',150,1.35],['stelet',215,1.35],['house',60,1.5],['palm',270,1.3]],
[['ngomon',420,1.6],['urn',215,1.35],['blossom',290,1.4],['warelephant',130,1.5],['pine',540,1.6],['pine',30,1.4]],
[['longbien',420,1.15],['podium',190,1.45],['vm',120,1.2],['people',262,1.2],['palm',50,1.6]],
[['skyline',215,2],['skyline',400,1.7],['benthanh',440,1.15],['motorbike',340,1.05],['palm',90,1.6],['flags',90,1]]];
const world=document.querySelector('#world');
const tile=(L,i)=>`<svg class="tile" viewBox="0 0 600 300" style="left:calc(var(--s)*${i*600}px)">${p(`M0 214v-34q70-22 150-8t150-4 160 6 140 6v34z`,L[3],0)}${p(`M0 214v-20q90-10 200-2t220-2 180 4v20z`,'#00000018',0)}${g(LAND[i].map(([n,x,k,y=4])=>at(x,196+y-(n==='longbien'?0:0),N[n](),k)).join(''))}</svg>`;

// ---------- the boat ----------
const O='#7d3d1c';
const spots=[];for(const[x0,y0,x1,y1,n,sag]of[[22,96,132,14,13,16],[132,14,262,74,14,18]])for(let i=0;i<n;i++){const q=(i+.6)/n;spots.push([x0+(x1-x0)*q,y0+(y1-y0)*q+Math.sin(q*Math.PI)*sag])}
const scales=(x0,x1,y0,y1)=>{let s='',k=0;for(let x=x0;x<=x1;x+=9.500,k++)for(let y=y0+(k%2)*8;y<=y1;y+=16)s+=`<ellipse cx="${x}" cy="${y}" rx="11" ry="9.5" fill="${y<(y0+y1)/2-6?'#d98a4b':'#b9652f'}" stroke="${O}" stroke-width="1.4"/>`;return s};
const body='M-36-8C-48-56 6-74 30-44C40-28 38-12 34-7z',tail='M-26-34C-56-36-74-20-84-3C-64-1-46-4-26-6z';
const gok=`<g stroke="${O}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><clipPath id="gt"><path d="${tail}"/></clipPath><clipPath id="gb"><path d="${body}"/></clipPath><path d="${tail}" fill="#b9652f"/><g clip-path="url(#gt)">${scales(-84,-20,-36,0)}</g><path d="${tail}" fill="none"/><path d="${body}" fill="#b9652f"/><g clip-path="url(#gb)">${scales(-46,36,-66,-14)}<ellipse cx="4" cy="-2" rx="40" ry="10" fill="#f3c993" stroke="none"/></g><path d="${body}" fill="none"/><path d="M20-44C38-58 54-44 70-28C75-22 70-17 62-18C48-14 30-12 22-20z" fill="#f3c993"/><circle cx="70" cy="-24" r="3.2" fill="#4a2033" stroke="none"/><circle cx="38" cy="-23" r="4.500" fill="#f0927a" stroke="none"/><g class="ok"><circle cx="46" cy="-34" r="7" fill="#fff" stroke-width="1.4"/><circle cx="48" cy="-33.500" r="3.800" fill="#2b1420" stroke="none"/><circle cx="49.400" cy="-35.200" r="1.300" fill="#fff" stroke="none"/><path d="M56-21q4 4 9 0" fill="none"/></g><g class="hap" stroke="#4a2033" fill="none" stroke-width="3"><path d="M40-32q6-8 12 0M55-22q5 6 10 0"/></g><g class="diz" stroke="#4a2033" fill="none" stroke-width="2.800"><path d="M41-39l9 9M50-39l-9 9M56-19q4-4 9 0"/></g><path d="M2-46L38-76 74-44q-36 12-72-2z" fill="#f4dba0"/><path d="M20-46L38-75 56-44M11-54q27 9 54 0" fill="none" stroke="#c9973f" stroke-width="1.600"/></g>`;
const boat=()=>`<svg id="boat" viewBox="-6 -4 312 176">${g(`<path d="M132 118V12" stroke="${K}" stroke-width="7" fill="none"/><path d="M132 118V12" stroke="#8a5230" stroke-width="3.500" fill="none"/>`+p('M133 12q16-6 28 2q-8 8 0 14q-14-5-28 0z','#d5402c')+`<path d="M22 96Q66 74 132 14Q188 62 262 74" stroke="${K}" stroke-width="1.600" fill="none"/>`)}<g id="lan"></g><g transform="translate(168 121) scale(.92)">${gok}</g>${g(p('M8 98q-4-14 8-18q-2 14 14 22q60 18 180 6q18-4 20-26q0-24 22-30q18-4 30 8l14 8q4 8-6 11l-16 2q-12 2-14 18q-2 40-40 52q-90 16-170 2Q18 146 8 98z','#c8372a')+p('M14 116q100 24 236-6q-4 12-10 20q-110 24-218 2q-6-8-8-16z','#f3b631')+rep(9,i=>`<path d="M${40+i*22} ${127+Math.sin(i/8*3.14)*4}q6-9 12 0" stroke="#93201d" stroke-width="2.600" fill="none"/>`)+c(272,66,3.4,'#fff4de')+c(273,66,1.6,K,0)+l('M262 54q-10-14-20-12M270 53q-2-14-12-20','#f3b631',4)+l('M296 74q10 6 6 18M290 76q2 10-6 14','#f3b631',2.500)+p('M246 62l-14-6 4 14-12 0 8 12-10 6 12 6','#f3b631')+l('M282 76q8 1 14-2',K,1.800))}</svg>`;

world.innerHTML=`<div id="sky"></div><svg id="far" viewBox="0 0 2400 300" preserveAspectRatio="none">${p('M0 230V130'+rep(8,i=>`q60-${50+i*23%50} 130-${i*17%30}t170 ${i*17%30}`)+'V230z','currentColor',0)}</svg><div id="strip">${LOOK.map(tile).join('')}</div><div id="water"><i></i><i></i></div>${boat()}<div id="front"><i></i></div>`;
const root=document.documentElement,lan=document.querySelector('#lan'),boatEl=document.querySelector('#boat');
let era=0,W=0,s=1,job=0;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const look=i=>{const L=LOOK[i],q={'--sky1':L[0],'--sky2':L[1],'--far':L[2],'--water':L[4],'--ui':L[5]};for(const k in q)root.style.setProperty(k,q[k])};
const place=()=>{world.style.setProperty('--x',(W/2-(era*600+300)*s).toFixed(1)+'px');world.style.setProperty('--fx',(-era*110*s).toFixed(1)+'px')};
const fit=()=>{const b=world.parentElement.getBoundingClientRect();if(!b.width)return;W=b.width;s=Math.min(1.75,Math.max(.42,b.height/300));world.style.setProperty('--s',s.toFixed(3));world.classList.add('still');place();void world.offsetWidth;world.classList.remove('still')};
const ro=new ResizeObserver(fit);ro.observe(world.parentElement);
let shown=0;
globalThis.Voyage={LOOK,
 lights(n,max=27){const N2=Math.min(max,27),off=max<27?Math.floor((27-max)/2):0;lan.innerHTML=spots.map(([x,y],i)=>{const j=i-off;if(j<0||j>=N2)return'';const on=j<n;return`<g class="${on&&j>=shown?'pop':''}" style="transform-origin:${x}px ${y}px">${on?`<circle cx="${x}" cy="${y+7}" r="10" fill="#ffe27a" opacity=".45"/>`:''}<path d="M${x} ${y}v3" stroke="${K}" stroke-width="1.500"/><rect x="${x-4.600}" y="${y+2.500}" width="9.200" height="10" rx="4.500" fill="${on?'#ff5a36':'#00000030'}" stroke="${on?K:'#2b151999'}" stroke-width="1.400"/>${on?`<rect x="${x-1.500}" y="${y+4.500}" width="3" height="6" rx="1.500" fill="#ffe27a"/>`:''}</g>`}).join('');shown=n},
 mood(m){boatEl.setAttribute('class',m)},
 jump(i){job++;era=i;look(i);world.classList.add('still');place();void world.offsetWidth;world.classList.remove('still')},
 go(i){if(i===era)return Promise.resolve();if(calm.matches){this.jump(i);return Promise.resolve()}const id=++job;era=i;look(i);boatEl.classList.add('sail');place();return new Promise(ok=>setTimeout(()=>{if(id===job)boatEl.classList.remove('sail');ok()},1700))}};
Voyage.jump(0);fit();
}
