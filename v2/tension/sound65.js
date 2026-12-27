// Reuse the embedded skill and collision stems on the simulation clock.
export function sound65(){
 const ctx=new AudioContext(),bank={},active=new Set()
 const master=ctx.createGain()
 const low=ctx.createBiquadFilter();low.type='lowpass';low.frequency.value=20000
 master.connect(low).connect(ctx.destination)
 const deckCues=[[21.34,18.87,.81,-.55],[22.32,19.98,.4,.64],[23.26,18.87,.75,.41],[24.8,15.12,1.45,0],[29.55,16.69,1.19,0]]
 let surge=false,last=-1,index=0,hits=0,contactAt=-1
 for(const id of ['voice','rumble','score']){
  const bytes=Uint8Array.from(atob(document.getElementById(id).src.split(',')[1]),v=>v.charCodeAt(0))
  ctx.decodeAudioData(bytes.buffer).then(b=>bank[id]=b)
 }
 // Filtered air noise follows the pass continuously, independent of render rate.
 const air=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),level=ctx.createGain(),stereo=ctx.createStereoPanner()
 air.buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate)
 const noise=air.buffer.getChannelData(0)
 for(let i=0;i<noise.length;i++)noise[i]=Math.random()*2-1
 level.gain.value=0;filter.type='bandpass';filter.Q.value=.69;air.loop=true
 air.connect(filter).connect(stereo).connect(level).connect(master);air.start()
 function stop(){level.gain.setTargetAtTime(0,ctx.currentTime,.024);for(const n of active)n.stop();active.clear()}
 function play(id,start,len,level,pan){
  if(!bank[id]||len<.08)return
  const n=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner(),at=ctx.currentTime
  n.buffer=bank[id];p.pan.value=pan;n.connect(g).connect(p).connect(master)
  g.gain.setValueAtTime(0,at).linearRampToValueAtTime(level,at+.024).linearRampToValueAtTime(0,at+len)
  active.add(n);n.onended=()=>active.delete(n);n.start(at,start,len)
 }
 const cues={bird:2.14,spear:6.56,ice:12.04,hound:6.85,meteor:11.31,eruption:1.77}
 function sync(t,{ride85,depth=0,log,wind,sweep,boost,rate,hush=0,pan:positions,contact},quiet){
  const now=ctx.currentTime
  if(!quiet){
   low.frequency.setTargetAtTime(19500-19060*depth,now,.042)
   if(ride85&&t-last<.25)for(const [at,start,len,pan] of deckCues){
    if(last<at&&t>=at)play(at<24?'score':'rumble',start,len,.88,pan)
   }
   master.gain.setTargetAtTime(1-.967*hush,now,hush>.1?.011:.003)
   level.gain.setTargetAtTime(.36*wind,now,.047)
   filter.frequency.setTargetAtTime(125+wind*870+boost*990,now,.055)
   stereo.pan.setTargetAtTime(sweep*.78,now,.045)
  }
  if(t<last||t-last>.45||quiet){stop();index=log.length}
  if(!quiet&&contact.hits>hits&&t-contactAt>.15){
   play('score',contact.hot?18.87:19.98,.23,.21+.28*contact.power,sweep*.6)
   contactAt=t
  }
  if(!quiet&&!surge&&boost>.54&&t-last<.2&&t>=last)play('score',19.98,.32,.42,sweep*.65)
  surge=boost>.54
  hits=contact.hits
  if(t<last)contactAt=-1
  last=t
  while(index<log.length){
   const e=log[index++],pan=positions[e.who]
   if(e.type==='cast'){
    const duration=Math.min(cues[e.name]%5,e.at-t)
    if(duration>.55)play(e.who?'rumble':'voice',cues[e.name]-duration,duration+.41,.66,pan)
   }else if(e.force)play('score',e.type==='clash'?46.8:e.force<.4?19.98:18.87,.54,.84,e.type==='clash'?0:positions[1-e.who])
  }
 }
 return {stop,sync,resume:()=>ctx.resume()}
}
