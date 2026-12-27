import {MathUtils} from 'three'
import {skills65} from './combat65.js'
const S=MathUtils.smoothstep
// Delayed push-off, high speed in the last half, short braking interval.
export function dash79(t,m){
 const u=MathUtils.clamp((t-m.launch)/(m.at-m.launch),0,1)
 const q=u*u*(1.65-.65*u)
 return q*q*(3-2*q)
}
export function travel79(t,m){
 if(!m||skills65[m.name][4]>=3.6)return 0
 const recovery=S(t,m.at+.035,m.end)
 return dash79(t,m)*(1-recovery)
}
// Use the same fixed simulation clock for seeking and real-time playback.
// Stamp ballistic arcs and impact impulses once. Two tracks, xyz + foot pressure.
export function flight79(events){
 const size=4802,tracks=[new Float32Array(4*size),new Float32Array(4*size)]
 function stamp(start,end,fn){
  for(let i=Math.max(0,Math.floor(60*start));i<=Math.min(size-1,Math.ceil(60*end));i++)fn(i*4,i/60)
 }
 for(let index=0;index<events.length;index++){
  const e=events[index]
  const own=tracks[e.who],other=tracks[1-e.who],sign=e.who?1:-1
  if(e.type==='cast'){
   const melee=skills65[e.name][4]<3.6,up=e.name==='upper'
   const start=e.launch-(melee?.056:.094)
   let cancelled
   for(let j=index+1;j<events.length&&events[j].t<e.at;j++){
    const h=events[j]
    if(h.who!==e.who&&h.force===1){cancelled=h;break}
   }
   if(cancelled&&cancelled.t<=start)continue
   const end=e.at+(up?.385:melee?.24:.35)
   const speed=melee?(up?3.35:e.who?1.95:2.45):e.name==='meteor'?4.95:1.94
   stamp(start,end+.135,(o,t)=>{
    const u=MathUtils.clamp((t-start)/(end-start),0,1)
    const w=cancelled?1-S(t,cancelled.t,cancelled.t+.22):1
    const arc=(end-start)*speed*u*(1-u)*w*(up?.24+.76*S(t,e.at-.085,e.at+.13):1)
    own[o+1]+=arc
    own[o+2]+=arc*(up?.16:e.who?-.34:.38)
    own[o+3]=Math.max(own[o+3],w*(S(t,end-.08,end)-S(t,end+.018,end+.135)))
   })
  }else if(e.force&&e.type!=='clash'){
   // Preserve forward momentum through contact. Both fighters relocate before separating.
   const push=sign*e.force*(e.name==='upper'?1.28:1.03)
   stamp(e.t,e.t+2.35,(o,t)=>{
    const age=t-e.t,step=push*(S(age,0,.49)-S(age,.61,2.35))
    own[o]+=step;other[o]+=.17*step
    other[o+2]-=.33*step
    if(e.name==='upper'){
     const v=MathUtils.clamp(age/.84,0,1)
     other[o+1]+=.48*v*(1-v)*e.force
    }
   })
  }
 }
 const out=[{},{}]
 return (t,i)=>{
  const f=MathUtils.clamp(t*60,0,4800),k=Math.floor(f),u=f-k,j=k*4,a=tracks[i],p=out[i]
  p.x=MathUtils.lerp(a[j],a[j+4],u)
  p.y=MathUtils.lerp(a[j+1],a[j+5],u)
  p.z=MathUtils.lerp(a[j+2],a[j+6],u)
  p.press=MathUtils.lerp(a[j+3],a[j+7],u)
  return p
 }
}
