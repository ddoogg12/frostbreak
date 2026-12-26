import {Vector3,MathUtils} from 'three'
const S=MathUtils.smoothstep,L=MathUtils.lerp
// Read the deterministic duel once. No change to AI state, contact or audio timing.
export function shots74(log){
 const casts=log.filter(e=>e.type==='cast')
 const shots=[]
 for(const impact of log){
  if(impact.type!=='clash')continue
  const pair=casts.filter(e=>e.at<=impact.t+1e-6&&e.at>impact.t-.017)
  if(pair.length!==2)continue
  const lead=pair[0]
  shots.push({...lead,at:impact.t,ice:pair.some(e=>e.name==="ice"),clash:true,start:Math.max(0,lead.t-.20),end:impact.t+1.13})
 }
 for(let i=1;i<shots.length;i++){
  const a=shots[i-1],b=shots[i]
  if(a.end>b.start){
   const split=L(a.at,b.at,.45)
   a.end=split;b.start=split
  }
 }
 for(const e of casts){
  if(e.at-e.t<.86||e.at>79.95)continue
  const start=Math.max(0,e.t-.14),end=e.at+1.2
  if(shots.some(s=>s.end+.45>start&&s.start<end+.45))continue
  shots.push({...e,start,end,clash:false})
 }
 shots.sort((a,b)=>a.start-b.start)
 let side=1
 for(const shot of shots){shot.side=side;side*=-1}
 return shots
}
export function shotAt74(shots,t){
 let lo=0,hi=shots.length
 while(lo<hi){const i=(lo+hi)>>1;if(shots[i].end<=t)lo=i+1;else hi=i}
 const s=shots[lo]
 return {side:s?s.side:shots.length%2?-1:1,pass:s&&t>=s.start?s:null}
}
export function camera74(){
 const face=new Vector3(),fist=new Vector3(),contact=new Vector3(),near=new Vector3(),aim=new Vector3(),lane=new Vector3(),out={}
 return (t,p,actors,aspect,eye,center,fov)=>{
  const {at,side,who,start,end,clash}=p,a=actors[who],b=actors[1-who],dir=who?1:-1
  const portrait=Math.max(0,1/Math.max(.43,aspect)-1)
  const peak=Math.min(p.launch,at-.21)
  const mark=clash?at+.205:L(p.launch,at,.75)
  const time=Math.max(.1,peak-start)
  const enter=S(t,start,start+time*.58)
  const hand=S(t,peak-time*.42,peak+.06)
  const sweep=S(t,peak-.06,(clash?at:mark)-.024)
  const release=S(t,mark+.025,end)
  const tight=enter*(1-sweep)
  const fly=sweep*(1-release)
  const avoid=S(t,peak-.04,mark)*(1-S(t,mark+.08,end-.08))
  face.copy(a.face);face.y+=.026
  fist.copy(a.wrist)
  contact.lerpVectors(a.face,b.face,.5);contact.y-=.22
  // Clear the striking arm by approaching from above, then dolly out along the wrist.
  aim.lerpVectors(face,fist,hand*.76)
  const reach=(.81+.57*hand)*(1+.52*portrait)
  near.copy(aim)
  near.x+=dir*reach*(.86-.50*hand)
  near.y+=.125+.17*hand
  near.z+=side*reach*(.61+.37*hand)
  const rise=p.ice||p.name==='ice'?1:-1
  lane.copy(contact)
  lane.x+=dir*.075
  lane.y+=rise*(clash?(p.ice?.85:.49):p.name==='hound'?1.14:.94)
  lane.z+=side*(mark-t-.024)*(clash?7.5:4.6)
  // Keep a lateral look vector at the crossing, so lookAt never reverses in place.
  const track=clash?.88:1.12
  aim.lerp(contact,sweep)
  aim.x-=dir*track*fly*(clash?.14+.86*S(t,at+.107,mark+.012):1)
  aim.y+=rise*.15*fly
  near.lerp(lane,sweep)
  // Open the composition between the follow-through and the dive.
  const reveal=4*sweep*(1-sweep)
  const expand=clash?Math.min(5.8,portrait*a.face.distanceTo(b.face)*.88):0
  near.z+=side*reveal*(clash?1.72+expand:.74)
  aim.lerp(contact,reveal*(clash?.81:.28))
  const blend=enter*(1-release)
  if(t>=mark)eye.z=2*center.z-eye.z
  eye.lerp(near,blend)
  center.lerp(aim,blend)
  out.fly=fly;out.close=tight;out.slip=rise*avoid
  out.bank=side*dir*((clash?.24:.31)*avoid-.11*Math.sin(release*Math.PI))
  out.fov=L(fov,L(39+hand*13+portrait*6,clash?89:82,sweep)+reveal*portrait*6,blend)
  return out
 }
}
