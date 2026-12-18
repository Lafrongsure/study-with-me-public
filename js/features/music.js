/* features/music.js — เสียงฝน เสียงรบกวน และเพลงประจำฉาก */
/* ---------- sound ---------- */
let ac=null,master=null;
const nodes={};
function ctx(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ac=new A();master=ac.createGain();master.gain.value=+$('#vol').value;master.connect(ac.destination)}if(ac.state==='suspended')ac.resume().catch(()=>{});return ac}
function ctxResume(){if(ac&&ac.state==='suspended')ac.resume().catch(()=>{})}
function noise(brown){const a=ac,n=a.sampleRate*4,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(brown){l=(l+0.02*w)/1.02;d[i]=l*3.5}else d[i]=w*0.6}return b}
function toggleSnd(k,btn){
  const a=ctx();if(!a){toast('เบราว์เซอร์นี้เล่นเสียงไม่ได้');return}
  if(nodes[k]){const n=nodes[k];n.g.gain.setTargetAtTime(0,a.currentTime,.25);setTimeout(()=>{try{n.s.stop()}catch(e){}},1200);delete nodes[k]}
  else{const s=a.createBufferSource();s.buffer=noise(k==='brown');s.loop=true;const f=a.createBiquadFilter();if(k==='rain'){f.type='bandpass';f.frequency.value=1500;f.Q.value=.6}else{f.type='lowpass';f.frequency.value=420}const g=a.createGain();g.gain.value=0;s.connect(f).connect(g).connect(master);s.start();g.gain.setTargetAtTime(k==='rain'?.5:.8,a.currentTime,.6);nodes[k]={s,g}}
  const on=!!nodes[k];btn.setAttribute('aria-pressed',on);btn.querySelector('small').textContent=on?'เปิดอยู่':'ปิด';
}
document.querySelectorAll('[data-snd]').forEach(b=>b.onclick=()=>toggleSnd(b.dataset.snd,b));
$('#vol').oninput=e=>{if(master)master.gain.value=+e.target.value};
function chime(){const a=ctx();if(!a)return;[[659,0],[880,.22],[1047,.44]].forEach(([f,t])=>{const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,a.currentTime+t);g.gain.linearRampToValueAtTime(.35,a.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+t+1.4);o.connect(g).connect(master);o.start(a.currentTime+t);o.stop(a.currentTime+t+1.5)})}
/* ---------- scene music (synthesised live, no files) ---------- */
const MUS={
 library:{name:'บ่ายเงียบๆ ในห้องสมุด',bpm:72,sw:.14,ch:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],inst:'rhodes',lead:'rhodes',dr:.6,mel:.35,amb:['clock','pages'],vin:1},
 cafe:{name:'แจ๊สคาเฟ่ตอนสาย',bpm:84,sw:.2,ch:[[50,53,57,60,64],[55,59,62,65],[48,52,55,59,62],[57,61,64,67]],inst:'rhodes',lead:'pluck',dr:.8,mel:.45,amb:['cafe','clink','steam'],vin:1},
 classroom:{name:'คาบว่างแสนสบาย',bpm:80,sw:.1,ch:[[48,52,55,60],[47,50,55,59],[45,48,52,57],[41,45,48,53]],inst:'piano',lead:'piano',dr:.5,mel:.4,amb:['clock','scribble'],vin:0},
 sakura:{name:'กลีบซากุระปลิว',bpm:70,sw:0,ch:[[50,54,57,61],[47,50,54,57],[43,47,50,54],[45,49,52,57]],inst:'pluck',arp:1,lead:'flute',dr:0,mel:.3,amb:['birds','breeze','chimes'],vin:0},
 ocean:{name:'ฟองอากาศใต้ทะเล',bpm:60,sw:0,ch:[[51,55,58,62],[48,51,55,58],[44,48,51,55],[46,50,53,58]],inst:'pad',lead:'bell',arp:1,dr:0,mel:.25,amb:['waves','bubbles','whale'],vin:0},
 bedroom:{name:'ฝนพรำในห้องนอน',bpm:70,sw:.16,ch:[[57,60,64,67],[50,53,57,60],[55,59,62,65],[48,52,55,59]],inst:'rhodes',lead:'rhodes',dr:.7,mel:.3,amb:['rain','thunder'],vin:1},
 rooftop:{name:'ไฟเมืองยามค่ำ',bpm:76,sw:.15,ch:[[53,56,60,63],[58,61,65,68],[51,55,58,62],[56,60,63,67]],inst:'rhodes',lead:'pluck',dr:.8,mel:.35,amb:['city','car','wind'],vin:1},
 bookstore:{name:'กลิ่นหนังสือเก่า',bpm:66,sw:.08,ch:[[55,59,62,66],[52,55,59,62],[57,60,64,67],[50,54,57,60]],inst:'piano',lead:'piano',dr:0,mel:.35,amb:['clock','fire','pages'],vin:1},
 camping:{name:'เพลงรอบกองไฟ',bpm:76,sw:.05,ch:[[43,50,55,59],[50,54,57,62],[52,55,59,64],[48,52,55,60]],inst:'pluck',arp:1,lead:'flute',dr:0,mel:.22,amb:['fire','crickets','owl'],vin:0},
 winter:{name:'หิมะแรกกับเตาผิง',bpm:68,sw:0,ch:[[48,52,55,60],[45,48,52,57],[41,45,48,53],[43,47,50,55]],inst:'bell',arp:1,lead:'bell',dr:0,mel:.25,amb:['fire','wind'],vin:0},
 skyisland:{name:'ลอยอยู่เหนือเมฆ',bpm:72,sw:0,ch:[[50,54,57,62],[45,49,52,57],[47,50,54,59],[43,47,50,55]],inst:'pad',lead:'flute',dr:0,mel:.35,amb:['birds','wind','chimes'],vin:0},
 train:{name:'รถไฟสายทุ่งกว้าง',bpm:88,sw:.12,ch:[[46,50,53,57],[43,46,50,53],[51,55,58,62],[53,57,60,63]],inst:'rhodes',lead:'pluck',dr:.7,mel:.35,amb:['train','horn'],vin:1}};
let mOn=false,mNext=0,mStep=0,mProf=null,mTimer=null,mBus=null,mAmb=null,ambNodes=[],nzW=null,nzB=null;
const mtof=m=>440*2**((m-69)/12);
function nbuf(brown){const a=ac;if(brown&&nzB)return nzB;if(!brown&&nzW)return nzW;const b=noise(brown);if(brown)nzB=b;else nzW=b;return b}
function bus(){if(mBus)return;const a=ac;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3200;const dl=a.createDelay(1);dl.delayTime.value=.33;const fb=a.createGain();fb.gain.value=.28;const wet=a.createGain();wet.gain.value=.22;
  mBus=a.createGain();mBus.gain.value=0;mBus.connect(lp);lp.connect(master);lp.connect(dl);dl.connect(fb).connect(dl);dl.connect(wet).connect(master);
  mAmb=a.createGain();mAmb.gain.value=0;mAmb.connect(master)}
function env(g,t,att,dur,v,rel){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+att);g.gain.exponentialRampToValueAtTime(Math.max(v*.2,.0002),t+Math.max(att+.02,dur));g.gain.exponentialRampToValueAtTime(.0001,t+dur+rel)}
function osc(type,f,t,end,dest,detune=0){const o=ac.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=detune;o.connect(dest);o.start(t);o.stop(end);return o}
function voice(t,m,dur,inst,v){const a=ac,f=mtof(m),g=a.createGain();g.connect(mBus);
  if(inst==='rhodes'){env(g,t,.012,dur,v,1);osc('sine',f,t,t+dur+1.2,g);const g2=a.createGain();g2.gain.value=.15;g2.connect(g);osc('triangle',f*2,t,t+dur+1.2,g2);const tr=a.createOscillator(),tg=a.createGain();tr.frequency.value=4.5;tg.gain.value=v*.25;tr.connect(tg).connect(g.gain);tr.start(t);tr.stop(t+dur+1.2)}
  else if(inst==='piano'){env(g,t,.005,dur*.6,v,1.4);osc('triangle',f,t,t+dur+1.5,g);const g2=a.createGain();g2.gain.value=.25;g2.connect(g);osc('sine',f*2.001,t,t+dur+1.5,g2)}
  else if(inst==='pluck'){const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(f*8,t);lp.frequency.exponentialRampToValueAtTime(f*1.5,t+.4);lp.connect(g);env(g,t,.004,.35,v,.9);osc('sawtooth',f,t,t+1.4,lp);osc('triangle',f,t,t+1.4,lp,4)}
  else if(inst==='bell'){env(g,t,.004,.2,v,2.2);osc('sine',f,t,t+2.6,g);const g2=a.createGain();g2.gain.value=.35;g2.connect(g);osc('sine',f*2.76,t,t+1.2,g2);const g3=a.createGain();g3.gain.value=.15;g3.connect(g);osc('sine',f*5.4,t,t+.6,g3)}
  else if(inst==='pad'){const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1200;lp.connect(g);env(g,t,.8,dur,v*.8,1.8);osc('sawtooth',f,t,t+dur+2,lp,-7);osc('sawtooth',f,t,t+dur+2,lp,7)}
  else if(inst==='flute'){env(g,t,.08,dur,v,.5);const o=osc('sine',f,t,t+dur+.6,g);const vb=a.createOscillator(),vg=a.createGain();vb.frequency.value=5.2;vg.gain.value=f*.006;vb.connect(vg).connect(o.frequency);vb.start(t+.15);vb.stop(t+dur+.6)}
  else if(inst==='bass'){const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;lp.connect(g);env(g,t,.01,dur,v,.3);osc('triangle',f,t,t+dur+.4,lp);osc('sine',f,t,t+dur+.4,lp)}}
function nhit(t,dest,type,freq,q,v,dec,brown){const a=ac,s=a.createBufferSource();s.buffer=nbuf(brown);const f=a.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=a.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dec);s.connect(f).connect(g).connect(dest);s.start(t,Math.random()*1.5);s.stop(t+dec+.05)}
function kick(t,v){const a=ac,o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.28);o.connect(g).connect(mBus);o.start(t);o.stop(t+.3)}
function chirp(t,dest,f0,f1,d,v){const a=ac,o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(dest);o.start(t);o.stop(t+d+.02)}
function loopN(brown,type,freq,q,v,lfo){const a=ac,s=a.createBufferSource();s.buffer=nbuf(brown);s.loop=true;const f=a.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q;const g=a.createGain();g.gain.value=v;s.connect(f).connect(g).connect(mAmb);s.start();ambNodes.push(s);
  if(lfo){const o=a.createOscillator(),og=a.createGain();o.frequency.value=lfo[0];og.gain.value=lfo[1];o.connect(og).connect(lfo[2]==='f'?f.frequency:g.gain);o.start();ambNodes.push(o)}}
function startAmb(list){for(const k of list){
  if(k==='rain')loopN(false,'bandpass',1500,.6,.22);
  if(k==='waves')loopN(true,'lowpass',500,.7,.35,[.09,.25]);
  if(k==='fire')loopN(true,'lowpass',300,.7,.12);
  if(k==='wind')loopN(false,'bandpass',500,1.2,.05,[.07,300,'f']);
  if(k==='breeze')loopN(false,'bandpass',800,.9,.025,[.05,300,'f']);
  if(k==='city')loopN(true,'lowpass',220,.7,.2);
  if(k==='cafe')loopN(true,'bandpass',480,1.4,.22,[.3,.05]);
  if(k==='train')loopN(true,'lowpass',160,.8,.3)}}
function stopAmb(){for(const n of ambNodes){try{n.stop()}catch(e){}}ambNodes=[]}
function ambEvent(t,pos,spb){const L=mProf.amb,a=ac;
  if(L.includes('clock')&&pos%2===0)nhit(t,mAmb,'highpass',3500,1,.025,.03);
  if(L.includes('birds')&&Math.random()<.05){const b=2400+Math.random()*1800;for(let i=0,n=2+Math.random()*3|0;i<n;i++)chirp(t+i*.09,mAmb,b,b*(1.2+Math.random()*.4),.07,.035)}
  if(L.includes('fire'))for(let i=0;i<3;i++)if(Math.random()<.35)nhit(t+Math.random()*spb,mAmb,'bandpass',1800+Math.random()*2500,2,.05+Math.random()*.06,.02+Math.random()*.03);
  if(L.includes('bubbles')&&Math.random()<.12)chirp(t+Math.random()*spb,mAmb,260+Math.random()*200,800+Math.random()*400,.12,.04);
  if(L.includes('clink')&&Math.random()<.025){const f=2100+Math.random()*900;chirp(t,mAmb,f,f,.5,.03);chirp(t+.005,mAmb,f*1.5,f*1.5,.35,.015)}
  if(L.includes('crickets')&&Math.random()<.2)for(let i=0;i<3;i++)chirp(t+i*.05,mAmb,4300,4300,.035,.012);
  if(L.includes('car')&&Math.random()<.008){const s=a.createBufferSource();s.buffer=nbuf(true);const f=a.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(200,t);f.frequency.linearRampToValueAtTime(900,t+1.5);f.frequency.linearRampToValueAtTime(200,t+3);const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.18,t+1.5);g.gain.linearRampToValueAtTime(.0001,t+3);s.connect(f).connect(g).connect(mAmb);s.start(t);s.stop(t+3.1)}
  if(L.includes('train')&&(pos===0||pos===1||pos===4||pos===5))nhit(t,mAmb,'bandpass',700,3,.18,.07,true);
  if(L.includes('pages')&&Math.random()<.012){const n=ac.createBufferSource();n.buffer=nbuf(false);const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(1800,t);f.frequency.linearRampToValueAtTime(4200,t+.18);f.Q.value=.8;const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.06,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+.25);n.connect(f).connect(g).connect(mAmb);n.start(t,Math.random());n.stop(t+.3)}
  if(L.includes('scribble')&&Math.random()<.03)for(let i=0,n=4+Math.random()*6|0;i<n;i++)nhit(t+i*(.05+Math.random()*.05),mAmb,'bandpass',3000+Math.random()*1500,3,.025,.04);
  if(L.includes('steam')&&Math.random()<.006){const n=ac.createBufferSource();n.buffer=nbuf(false);const f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=3800;const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.3);g.gain.linearRampToValueAtTime(.04,t+1.4);g.gain.exponentialRampToValueAtTime(.0001,t+2);n.connect(f).connect(g).connect(mAmb);n.start(t,Math.random());n.stop(t+2.1)}
  if(L.includes('chimes')&&Math.random()<.025){const sc=[1568,1760,2093,2349,2637];for(let i=0,n=2+Math.random()*4|0;i<n;i++){const f=sc[Math.random()*5|0],tt=t+i*(.12+Math.random()*.2),o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,tt);g.gain.linearRampToValueAtTime(.025,tt+.005);g.gain.exponentialRampToValueAtTime(.0001,tt+1.8);o.connect(g).connect(mAmb);o.start(tt);o.stop(tt+1.9)}}
  if(L.includes('owl')&&Math.random()<.004){[0,.55,.8].forEach((d,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(i?370:400,t+d);o.frequency.linearRampToValueAtTime(i?330:360,t+d+.3);g.gain.setValueAtTime(.0001,t+d);g.gain.linearRampToValueAtTime(.05,t+d+.05);g.gain.exponentialRampToValueAtTime(.0001,t+d+.35);o.connect(g).connect(mAmb);o.start(t+d);o.stop(t+d+.4)})}
  if(L.includes('thunder')&&Math.random()<.0015){const n=ac.createBufferSource();n.buffer=nbuf(true);const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=140;const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.35,t+.4);g.gain.exponentialRampToValueAtTime(.0001,t+4);n.connect(f).connect(g).connect(mAmb);n.start(t,Math.random());n.stop(t+4.1)}
  if(L.includes('horn')&&Math.random()<.0025)[[523,0],[659,0]].forEach(([fq])=>{const o=ac.createOscillator(),lp=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=fq;lp.type='lowpass';lp.frequency.value=1200;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.03,t+.15);g.gain.setValueAtTime(.03,t+1);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);o.connect(lp).connect(g).connect(mAmb);o.start(t);o.stop(t+1.7)});
  if(L.includes('whale')&&Math.random()<.003){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(170,t);o.frequency.linearRampToValueAtTime(260,t+1.2);o.frequency.linearRampToValueAtTime(140,t+3);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.06,t+.6);g.gain.exponentialRampToValueAtTime(.0001,t+3.2);o.connect(g).connect(mAmb);o.start(t);o.stop(t+3.3)}
  if(L.includes('fire')&&Math.random()<.02)nhit(t,mAmb,'bandpass',900,1.2,.14,.06);
  const fa=curFest()&&FEST[curFest()].amb;
  if(fa==='jingle'&&pos%2===0&&Math.random()<.6)for(let i=0;i<4;i++)nhit(t+i*.035,mAmb,'highpass',6500,1,.035,.05);
  if(fa==='pops'&&Math.random()<.04){nhit(t,mAmb,'lowpass',180,.7,.25,.35,true);for(let i=0;i<6;i++)nhit(t+.08+Math.random()*.5,mAmb,'bandpass',2500+Math.random()*2000,2,.04,.03)}
  if(fa==='splash'&&Math.random()<.05)nhit(t,mAmb,'bandpass',1400,.6,.12,.35);
  if(mProf.vin&&Math.random()<.3)nhit(t+Math.random()*spb,mBus,'highpass',2500,.7,.012+Math.random()*.02,.01)}
let mel=72;
function sched(step,t,spb){const P=mProf,bar=Math.floor(step/8)%P.ch.length,pos=step%8,ch=P.ch[bar],barLen=spb*8;
  if(P.arp){const pat=[0,1,2,3,2,1,2,3];voice(t,ch[pat[pos]%ch.length]+12,spb*1.6,P.inst,.06);if(pos===0)voice(t,ch[0],barLen,'pad',.03)}
  else{if(pos===0)ch.forEach(n=>voice(t+Math.random()*.02,n,barLen*.85,P.inst,.045));if(pos===5&&Math.random()<.5)ch.slice(1).forEach(n=>voice(t,n,spb*2,P.inst,.025))}
  if(pos===0||pos===4)voice(t,ch[0]-12-(ch[0]>52?12:0),spb*3,'bass',.09);
  if(pos>0&&Math.random()<P.mel){const tones=ch.map(n=>n+12).concat(ch.map(n=>n+24));let best=tones[0];for(const n of tones)if(Math.abs(n-mel-(Math.random()*8-4))<Math.abs(best-mel))best=n;mel=best;voice(t,mel,spb*(1+Math.random()),(curFest()&&FEST[curFest()].lead)||P.lead,.05)}
  if(P.dr){if(pos===0||(pos===5&&Math.random()<.5))kick(t,.22*P.dr);if(pos===2||pos===6)nhit(t,mBus,'bandpass',1800,.8,.07*P.dr,.14);nhit(t,mBus,'highpass',7500,.7,(pos%2?.012:.025)*P.dr,.04)}
  ambEvent(t,pos,spb)}
function mtick(){if(!mOn||!ac)return;const P=mProf,base=60/P.bpm/2;while(mNext<ac.currentTime+.3){const spb=base*(mStep%2?1-P.sw:1+P.sw);sched(mStep,mNext,base);mNext+=spb;mStep++}}
function ambList(id){let L=(MUS[id]||MUS.library).amb.slice();if(typeof curTod==='function'&&curTod()==='night'){L=L.map(k=>k==='birds'?'crickets':k);if(['sakura','skyisland','camping','rooftop'].includes(id)&&!L.includes('crickets'))L.push('crickets')}return L}
function setProf(id){if(!ac)return;mProf=MUS[id]||MUS.library;mProf=Object.assign({},mProf,{amb:ambList(id)});stopAmb();startAmb(mProf.amb);mStep=0;mNext=ac.currentTime+.15;renderMus()}
function musicOn(on){const a=ctx();if(!a){toast('เบราว์เซอร์นี้เล่นเสียงไม่ได้');return}bus();mOn=on;LS.set('music',on);
  const tt=a.currentTime;mBus.gain.cancelScheduledValues(tt);mAmb.gain.cancelScheduledValues(tt);mBus.gain.setTargetAtTime(on?.9:0,tt,.6);mAmb.gain.setTargetAtTime(on||aOn?.8:0,tt,.6);
  if(on){setProf(bg);clearInterval(mTimer);mTimer=setInterval(mtick,60)}else{clearInterval(mTimer);setTimeout(()=>{if(!mOn&&!aOn)stopAmb()},2500)}renderMus()}
function renderMus(){const on=mOn;for(const b of [$('#musBtn'),$('#musQuick')]){if(!b)continue;b.setAttribute('aria-pressed',on)}$('#musBtn small').textContent=on?'เปิดอยู่':'ปิด';$('#musQuick').textContent=on?'♪ เพลงเปิด':'♪ เปิดเพลง';$('#musName').textContent=on?'กำลังเล่น: '+(MUS[bg]||MUS.library).name:'แต่ละฉากมีเพลงกับเสียงบรรยากาศของตัวเอง'}
$('#musBtn').onclick=()=>musicOn(!mOn);
document.addEventListener('click',e=>{if(e.target.closest('#musQuick'))musicOn(!mOn)});

/* ---------- เสียงบรรยากาศประจำฉาก (เปิดได้โดยไม่ต้องเปิดเพลง) ---------- */
let aOn=false,aTimer=null,aNext=0,aStep=0;
function ambTick(){if(!aOn||!ac||!mProf)return;const spb=.42;while(aNext<ac.currentTime+.3){if(!mOn)ambEvent(aNext,aStep%8,spb);aNext+=spb;aStep++}}
function ambOn(on){const a=ctx();if(!a){toast('เบราว์เซอร์นี้เล่นเสียงไม่ได้');return}bus();aOn=on;LS.set('ambOn',on);const tt=a.currentTime;mAmb.gain.cancelScheduledValues(tt);mAmb.gain.setTargetAtTime(on||mOn?.8:0,tt,.6);
  if(on){if(!mOn){mProf=Object.assign({},MUS[bg]||MUS.library,{amb:ambList(bg)});stopAmb();startAmb(mProf.amb)}aNext=a.currentTime+.15;clearInterval(aTimer);aTimer=setInterval(ambTick,60)}else{clearInterval(aTimer);setTimeout(()=>{if(!mOn&&!aOn)stopAmb()},2500)}renderAmb()}
function renderAmb(){const b=$('#ambBtn');if(!b)return;b.setAttribute('aria-pressed',aOn);b.querySelector('small').textContent=aOn?'เปิดอยู่':'ปิด';const n=$('#ambName');if(n)n.textContent=aOn?'เสียงของ'+(SCENES[bg]?SCENES[bg].name:'ฉากนี้'):''}
$('#ambBtn').onclick=()=>ambOn(!aOn);
// เปลี่ยนฉากแล้วเปลี่ยนเสียงบรรยากาศตาม
const _setProf=setProf;setProf=function(id){_setProf(id);renderAmb()};
setInterval(()=>{if(aOn&&!mOn&&ac&&mProf&&mProf!==MUS[bg]&&(mProf.name!==(MUS[bg]||MUS.library).name)){mProf=Object.assign({},MUS[bg]||MUS.library,{amb:ambList(bg)});stopAmb();startAmb(mProf.amb);renderAmb()}},1000);
