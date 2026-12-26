// Every sound is made here with Web Audio. There are no recordings.
{
let ac=null,out=null,noise=null,live=null;const f=m=>440*2**((m-69)/12);
const ctx=()=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=.8;out.connect(g).connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}}if(ac.state!=='running')ac.resume().catch(()=>{});return ac};
const osc=(to,type,fr,t,d,v,at=.008,tail=.12)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.setValueAtTime(v,Math.max(t+at,t+d-.02));g.gain.exponentialRampToValueAtTime(.0004,t+d+tail);o.connect(g).connect(to);o.start(t);o.stop(t+d+tail+.02);return[o,g]};
const decay=(to,type,fr,t,d,v)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(to);o.start(t);o.stop(t+d+.02);return o};
const hiss=(to,t,d,v,hz,type='highpass')=>{const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;q.type=type;q.frequency.value=hz;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(q).connect(g).connect(to);s.start(t);s.stop(t+d+.02)};
const V={
piano(to,m,t,d,v){const x=Math.max(.5,d+.35);decay(to,'triangle',f(m),t,x,.26*v);decay(to,'sine',f(m)*2,t,x*.6,.09*v);decay(to,'sine',f(m)*3,t,x*.35,.04*v)},
pluck(to,m,t,d,v){decay(to,'triangle',f(m),t,.32,.32*v);decay(to,'square',f(m),t,.08,.05*v)},
organ(to,m,t,d,v){osc(to,'sine',f(m),t,d,.2*v,.03,.08);osc(to,'sine',f(m)*2,t,d,.08*v,.03,.08);osc(to,'triangle',f(m),t,d,.07*v,.03,.08)},
bass(to,m,t,d,v){decay(to,'triangle',f(m),t,d+.2,.5*v);decay(to,'sine',f(m)/1,t,d+.2,.25*v)},
brass(to,m,t,d,v){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(700,t);q.frequency.linearRampToValueAtTime(2600,t+.06);q.connect(to);osc(q,'sawtooth',f(m),t,d*.9,.13*v,.03,.08)},
string(to,m,t,d,v){const q=ac.createBiquadFilter();q.type='lowpass';q.frequency.value=1900;q.connect(to);osc(q,'sawtooth',f(m),t,d,.055*v,.12,.2);osc(q,'sawtooth',f(m)*1.004,t,d,.055*v,.12,.2)},
flute(to,m,t,d,v){osc(to,'sine',f(m),t,d*.9,.15*v,.04,.08);osc(to,'sine',f(m)*2,t,d*.9,.025*v,.04,.08)},
kick(to,m,t){const o=decay(to,'sine',130,t,.24,.75);o.frequency.exponentialRampToValueAtTime(45,t+.12)},snare(to,m,t){hiss(to,t,.16,.26,1500);decay(to,'triangle',190,t,.1,.22)},hat(to,m,t,d,v){hiss(to,t,.05,.1*v,7000)}};
const stop=()=>{if(live){const L=live;live=null;clearTimeout(L.tm);try{L.g.gain.setTargetAtTime(0,ac.currentTime,.02);setTimeout(()=>L.g.disconnect(),200)}catch{}L.done?.(false)}};
// events: [midi, beat, beats, volume, voice?]
const play=(ev,bpm,voice,done)=>{stop();try{ctx()}catch{done?.(true);return}const g=ac.createGain();g.connect(out);const b=60/bpm,t0=ac.currentTime+.09;let end=0;for(const[m,t,d,v,vo]of ev){V[vo||voice](g,m,t0+t*b,d*b,v);end=Math.max(end,(t+d)*b)}
 const L=live={g,t0,b,ev,end,done};L.tm=setTimeout(()=>{if(live===L){live=null;done?.(true)}},end*1000+350)};
// The band's own tune: eight bars, seven players. Written for this game.
const CH=[[48,64,67,72],[45,64,69,72],[41,65,69,72],[43,62,67,71]];
const PART=[
b=>[[0,b*4,.2,1,'kick'],[0,b*4+1,.2,1,'snare'],[0,b*4+2,.2,1,'kick'],[0,b*4+2.5,.2,1,'kick'],[0,b*4+3,.2,1,'snare'],...[0,1,2,3,4,5,6,7].map(i=>[0,b*4+i/2,.1,i%2?1:.6,'hat'])],
(b,c)=>[[c[0]-12,0,.9],[c[0]-12,1.5,.4],[c[0]-5,2,.9],[c[0],3,.4],[c[0]-5,3.500,.4]].map(([m,t,d])=>[m,b*4+t,d,.95,'bass']),
(b,c)=>[.5,1.5,2.5,3.5].flatMap(t=>c.slice(1).map(m=>[m,b*4+t,.35,.42,'piano'])),
(b,c)=>[1,2,3,2,1,2,3,2].map((i,j)=>[c[i]+(j===4?0:0),b*4+j/2,.4,.55,'pluck']),
(b)=>[[[76,0,.5],[79,.5,1],[76,1.5,.5],[74,2,.5],[72,2.5,1.5]],[[72,0,.5],[76,.5,1],[74,1.5,.5],[72,2,.5],[69,2.5,1.5]],[[69,0,.5],[72,.5,1],[74,1.5,.5],[77,2,1],[76,3,1]],[[74,0,1.5],[71,1.5,.5],[74,2,1],[79,3,1]],[[76,0,.5],[79,.5,1],[84,1.5,.5],[83,2,.5],[79,2.5,1.5]],[[81,0,.5],[79,.5,1],[76,1.5,.5],[74,2,.5],[72,2.5,1.5]],[[77,0,.5],[76,.5,.5],[74,1,.5],[72,1.5,.5],[74,2,1],[69,3,1]],[[71,0,1],[74,1,1],[72,2,2]]][b].map(([m,t,d])=>[m,b*4+t,d,.8,'brass']),
(b,c)=>b===7?[[74,28,2,1,'string'],[76,30,2,1,'string']]:[[[79,76],[76,72],[77,81],[79,74]][b%4][0],[[79,76],[76,72],[77,81],[79,74]][b%4][1]].map((m,i)=>[m,b*4+i*2,2,1,'string']),
(b,c)=>b===7?[[83,28,.5,.9,'flute'],[86,28.5,.5,.9,'flute'],[91,29,1,.9,'flute'],[88,30,2,.9,'flute']]:[[c[3]+12,2.5,.5],[c[2]+12,3,.5],[c[3]+12,3.500,.5]].map(([m,t,d])=>[m,b*4+t,d,.75,'flute'])];
const band=(on,bars,done)=>{const ev=[];for(let b=0;b<bars;b++){const ch=b===7?[48,64,67,72]:CH[b%4];on.forEach(i=>ev.push(...PART[i](b,b===7&&i!==1?(i===2||i===3?CH[0]:ch):ch)))}play(ev,108,'piano',done)};
globalThis.Snd={mute:false,ctx,stop,play,band,
 get beat(){return live?(ac.currentTime-live.t0)/live.b:null},
 get level(){if(!live)return 0;const t=(ac.currentTime-live.t0)/live.b;let v=0;for(const e of live.ev)if(e[1]<=t&&t<e[1]+Math.max(.3,e[2]))v=Math.max(v,1-(t-e[1])/Math.max(.6,e[2]*1.6));return v},
 fx(k){if(this.mute)return;try{ctx()}catch{return}const t=ac.currentTime+.01;if(k==='tap')V.pluck(out,76,t,.1,.35);if(k==='bad'){V.brass(out,50,t,.18,.8);V.brass(out,46,t+.2,.4,.8)}if(k==='good')[72,76,79,84].forEach((m,i)=>V.pluck(out,m,t+i*.07,.2,.7));if(k==='clap')for(let i=0;i<26;i++)hiss(out,t+Math.random()*1.1,.04,.12*Math.random()+.03,1400,'bandpass')}};
}
