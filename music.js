/* Store music, played live by the browser. No recordings, so nothing to license. */
const StoreMusic=(()=>{
const N=m=>440*2**((m-69)/12);
const MIX={
Chill:{bpm:74,sw:.16,ch:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],k:'x.....x...x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',keys:'x.....x...x.....',bass:'x.....x...x.....',mel:[76,0,0,79,0,0,74,0,0,0,72,0,0,71,0,0],crackle:1},
'Hip-hop':{bpm:88,sw:.22,ch:[[57,60,64,67],[57,60,64,67],[53,57,60,64],[55,59,62,65]],k:'x..x....x.x.....',s:'....x.......x..x',h:'x.xxx.x.x.xxx.x.',keys:'x.......x..x....',bass:'x..x....x.x...x.',mel:[0,0,72,0,0,0,69,0,0,0,67,0,69,0,0,0],deep:1},
House:{bpm:121,sw:0,ch:[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,65]],k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',keys:'..x..x....x..x..',bass:'..x...x...x...x.',mel:[0,0,0,0,76,0,0,0,0,0,79,0,0,0,0,0],stab:1},
Jazz:{bpm:116,sw:.33,ch:[[50,53,57,60],[55,59,62,65],[48,52,55,59],[57,61,64,67]],k:'x...............',s:'..........x.....',h:'x...x.x.x...x.x.',keys:'......x.......x.',walk:1,mel:[0,0,74,0,77,0,76,0,0,0,72,0,71,0,69,0],brush:1},
Acoustic:{bpm:92,sw:.06,ch:[[55,59,62,67],[52,55,59,64],[48,52,55,64],[50,54,57,62]],k:'x.......x.......',s:'....x.......x...',h:'................',arp:[0,2,1,3,2,1,3,2,0,2,1,3,2,3,1,2],bass:'x.......x.......',mel:[0,0,0,0,0,0,0,0,79,0,78,0,74,0,0,0],soft:1},
'R&B':{bpm:68,sw:.2,ch:[[53,57,60,64],[55,59,62,65],[52,55,59,62],[57,60,64,67]],k:'x......x..x.....',s:'....x.......x...',h:'x.xxx.x.x.x.x.xx',keys:'x.........x.....',bass:'x......x..x.....',mel:[0,0,76,0,0,74,0,0,72,0,0,0,71,0,69,0],deep:1},
Synth:{bpm:104,sw:0,ch:[[57,60,64,69],[53,57,60,65],[48,52,55,60],[55,59,62,67]],k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',keys:'x..x..x..x..x.x.',bass:'x.x.x.x.x.x.x.x.',mel:[81,0,0,0,79,0,0,0,76,0,0,0,72,0,74,0],stab:1},
Latin:{bpm:94,sw:0,ch:[[57,60,64,67],[53,57,60,64],[48,52,55,60],[55,59,62,65]],k:'x...x...x...x...',s:'...x..x....x..x.',h:'x.x.x.x.x.x.x.x.',keys:'x.....x...x.....',bass:'x..x..x.x..x..x.',mel:[0,0,76,0,0,0,74,0,72,0,0,71,0,0,69,0]}};
let ctx,out,tm=0,cur=null,noise;
const rig=c=>{const o=c.createGain(),z=c.createDynamicsCompressor(),wet=c.createGain(),v=c.createConvolver(),L=c.sampleRate*1.7|0,b=c.createBuffer(2,L,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*(1-i/L)**3}v.buffer=b;wet.gain.value=.16;o.connect(z);o.connect(v);v.connect(wet);wet.connect(z);z.connect(c.destination);const n=c.createBuffer(1,c.sampleRate,c.sampleRate),q=n.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=Math.random()*2-1;return [o,n]};
const env=(c,o,t,a,d,g)=>{const e=c.createGain();e.gain.setValueAtTime(.0001,t);e.gain.linearRampToValueAtTime(g,t+a);e.gain.exponentialRampToValueAtTime(.0001,t+a+d);e.connect(o);return e};
const osc=(c,o,ty,f,t,d,g,a=.005,cut=0)=>{const x=c.createOscillator(),e=env(c,o,t,a,d,g);x.type=ty;x.frequency.setValueAtTime(f,t);if(cut){const l=c.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(cut,t);l.frequency.exponentialRampToValueAtTime(Math.max(120,cut*.3),t+d);x.connect(l);l.connect(e)}else x.connect(e);x.start(t);x.stop(t+a+d+.05);return x};
const hiss=(c,o,nb,t,d,g,ty,f,q=.8)=>{const s=c.createBufferSource(),l=c.createBiquadFilter();s.buffer=nb;l.type=ty;l.frequency.value=f;l.Q.value=q;s.connect(l);l.connect(env(c,o,t,.001,d,g));s.start(t,Math.random()*.6);s.stop(t+d+.05)};
const note=(c,o,p,m,t,d,g)=>{const f=N(m);if(p.stab){osc(c,o,'sawtooth',f,t,.22,g*.5,.004,2200);return}if(p.arp){osc(c,o,'triangle',f,t,d*1.3,g,.003,3200);osc(c,o,'sawtooth',f,t,d*.5,g*.16,.002,2600);return}osc(c,o,'sine',f,t,d,g,.008);osc(c,o,'triangle',f*2,t,d*.45,g*.22,.004);osc(c,o,'sine',f*3.01,t,.12,g*.12,.002)};
const bar=(c,o,nb,p,n,t0)=>{const st=60/p.bpm/4,ch=p.ch[n%4],at=i=>t0+i*st+(i%2?p.sw*st:0),on=(s,i)=>s&&s[i]==='x';for(let i=0;i<16;i++){const t=at(i);
if(on(p.k,i)){const x=osc(c,o,'sine',130,t,p.deep?.34:.22,p.brush?.28:p.soft?.38:.75,.002);x.frequency.exponentialRampToValueAtTime(44,t+.09)}
if(on(p.s,i)){hiss(c,o,nb,t,p.brush?.16:.15,p.brush?.07:p.soft?.09:.24,'bandpass',p.soft?2600:1900);if(!p.brush&&!p.soft)osc(c,o,'triangle',190,t,.09,.16,.001)}
if(on(p.h,i))hiss(c,o,nb,t,p.brush?.2:p.stab?.07:.035,(p.brush?.05:.075)*(i%4?.75:1),'highpass',p.brush?6200:8200);
if(on(p.bass,i))osc(c,o,p.stab?'sawtooth':'triangle',N(ch[0]-12-(p.deep?12:0)+(p.deep?12:0)),t,p.stab?.2:st*3.2,p.stab?.24:.4,.006,p.stab?600:420);
if(p.walk&&i%4===0){const w=[ch[0]-12,ch[1]-12,ch[2]-12,p.ch[(n+1)%4][0]-11][i/4];osc(c,o,'triangle',N(w),t,.36,.42,.006,700)}
if(on(p.keys,i))ch.forEach((m,k)=>note(c,o,p,m,t+k*.006,p.brush?.3:st*6,.085));
if(p.arp)note(c,o,p,ch[p.arp[i]],t,.75,i%4?.13:.19);
const m=p.mel[i];if(m&&(n%4===1||n%4===3))note(c,o,{...p,stab:0,arp:p.arp},m,t,.6,.1)}
if(p.crackle)for(let i=0;i<14;i++)hiss(c,o,nb,t0+Math.random()*st*16,.004,.025,'highpass',3000)};
const stop=()=>{clearInterval(tm);tm=0;if(cur){const g=cur.gain;g.gain.cancelScheduledValues(ctx.currentTime);g.gain.setTargetAtTime(0,ctx.currentTime,.12);const o=g;setTimeout(()=>o.disconnect(),900);cur=null}};
return {kinds:Object.keys(MIX),bar,rig,MIX,
wake(){try{ctx??=new (window.AudioContext||window.webkitAudioContext)();if(!out)[out,noise]=rig(ctx);if(ctx.state!=='running')ctx.resume()}catch{}},
get playing(){return cur?.k||''},
play(k){if(cur?.k===k)return;stop();const p=MIX[k];if(!p||!ctx)return;const g=ctx.createGain();g.gain.value=.0001;g.gain.setTargetAtTime(.5,ctx.currentTime,.35);g.connect(out);cur={k,gain:g};let n=0,t=ctx.currentTime+.12;const L=60/p.bpm*4,go=()=>{if(ctx.state!=='running'){t=ctx.currentTime+.1;return}if(t<ctx.currentTime)t=ctx.currentTime+.05;while(t<ctx.currentTime+1.4){bar(ctx,g,noise,p,n++,t);t+=L}};go();tm=setInterval(go,300)},stop}})();
