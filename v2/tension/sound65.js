// Reuse the embedded skill and collision stems on the simulation clock.
export function sound65(){
 const ctx=new AudioContext(),bank={},active=new Set()
 let last=-1,index=0
 for(const id of ['voice','rumble','score']){
  const bytes=Uint8Array.from(atob(document.getElementById(id).src.split(',')[1]),v=>v.charCodeAt(0))
  ctx.decodeAudioData(bytes.buffer).then(b=>bank[id]=b)
 }
 function stop(){for(const n of active)n.stop();active.clear()}
 function play(id,start,len,level,pan){
  if(!bank[id]||len<.08)return
  const n=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner(),at=ctx.currentTime
  n.buffer=bank[id];p.pan.value=pan;n.connect(g).connect(p).connect(ctx.destination)
  g.gain.setValueAtTime(0,at).linearRampToValueAtTime(level,at+.024).linearRampToValueAtTime(0,at+len)
  active.add(n);n.onended=()=>active.delete(n);n.start(at,start,len)
 }
 const cues={bird:2.14,spear:6.56,ice:12.04,hound:6.85,meteor:11.31,eruption:1.77}
 function sync(t,log,quiet){
  if(t<last||t-last>.45||quiet){stop();index=log.length}
  last=t
  while(index<log.length){
   const e=log[index++],pan=e.who?.32:-.32
   if(e.type==='cast'){
    const duration=Math.min(cues[e.name]%5,e.at-t)
    if(duration>.55)play(e.who?'rumble':'voice',cues[e.name]-duration,duration+.41,.66,pan)
   }else if(e.force)play('score',e.type==='clash'?46.8:e.force<.4?19.98:18.87,.54,.84,-pan)
  }
 }
 return {stop,sync,resume:()=>ctx.resume()}
}
