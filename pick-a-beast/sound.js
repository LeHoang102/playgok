// Every sound is made here with Web Audio. There are no recordings.
{
let ac=null,out=null,noise=null;const f=m=>440*2**((m-69)/12);
const ctx=()=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createDynamicsCompressor();const g=ac.createGain();g.gain.value=.8;out.connect(g).connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate*.4,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}}if(ac.state!=='running')ac.resume().catch(()=>{});return ac};
const note=(type,m,t,d,v,to)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f(m),t);if(to)o.frequency.exponentialRampToValueAtTime(f(to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)};
const thud=(t,v)=>{note('sine',45,t,.2,v,30);const s=ac.createBufferSource(),q=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;q.type='lowpass';q.frequency.value=500;g.gain.setValueAtTime(v*.5,t);g.gain.exponentialRampToValueAtTime(.0005,t+.12);s.connect(q).connect(g).connect(out);s.start(t);s.stop(t+.14)};
const wood=(m,t,v)=>{note('triangle',m,t,.22,v);note('sine',m+24,t,.06,v*.4)}; // like a marimba
globalThis.Snd={mute:false,ctx,fx(k){if(this.mute)return;try{ctx()}catch{return}const t=ac.currentTime+.01;
 if(k==='tap')wood(72,t,.18);
 if(k==='good')[67,72,76,79].forEach((m,i)=>wood(m,t+i*.075,.3));
 if(k==='bad'){note('triangle',55,t,.2,.3,50);note('triangle',50,t+.2,.4,.3,42)}
 if(k==='join')[0,.16,.32].forEach((d,i)=>thud(t+d,.35+i*.1));
 if(k==='win')[60,64,67,72,67,72,76,79].forEach((m,i)=>{wood(m,t+i*.11,.3);if(i%2===0)thud(t+i*.11,.35)})}};
}
