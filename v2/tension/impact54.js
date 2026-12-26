import {MathUtils,Quaternion,Vector3} from 'three'
import data from './impact62.json' with {type:'json'}
const S=MathUtils.smoothstep
// Ease through impact without moving the audio cue or changing the next attack.
export function contactTime(t){
 for(const h of [54.22,55.38,57.03,65.23,71.18]){
  const age=t-h
  if(age>0&&age<.46){
   const jaw=h===65.23
   return t-(jaw?.063:.023)*S(age,0,jaw?.135:.085)*(1-S(age,.15,.46))
  }
 }
 return t
}
function layer(actor,clip){
 const joints=clip.names.map(n=>actor.getObjectByName(n))
 const saved=joints.map(()=>new Quaternion()),q=new Quaternion(),r=new Quaternion()
 const lookup=new Int16Array(1322).fill(-1)
 const baseline=new Vector3(),shift=new Vector3(),next=new Vector3()
 let frames,travel,active=false,translated=false
 function prepare(){
  if(frames)return
  clip.times.forEach((t,k)=>lookup[t]=k)
  const raw=atob(clip.stream),bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  frames=new Int16Array(bytes.buffer)
  const path=atob(clip.travel)
  travel=new Int16Array(Uint8Array.from(path,c=>c.charCodeAt(0)).buffer)
 }
 function reset(){
  if(translated){actor.position.copy(baseline);translated=false}
  if(!active)return
  for(let j=0;j<joints.length;j++)joints[j].quaternion.copy(saved[j])
  active=false
 }
 function apply(t,weight){
  if(t<51||t>73)return
  prepare()
  const f=(t-51)*60,k=Math.floor(f),a=lookup[k],b=lookup[k+1]
  shift.fromArray(travel,k*3).lerp(next.fromArray(travel,Math.min(1320,k+1)*3),f-k)
  if(shift.lengthSq()>0){
   baseline.copy(actor.position)
   actor.position.addScaledVector(shift,weight/(clip.units||24000))
   translated=true
  }
  if(a<0&&b<0)return
  for(let j=0;j<joints.length;j++){
   const dst=joints[j].quaternion
   saved[j].copy(dst)
   if(a<0)q.identity();else q.fromArray(frames,72*a+4*j).normalize()
   if(b<0)r.identity();else r.fromArray(frames,72*b+4*j).normalize()
   q.slerp(r,f-k)
   if(weight<1)q.slerp(r.identity(),1-weight)
   dst.multiply(q).normalize()
  }
  active=true
 }
 return {prepare,reset,apply}
}
export function impact54(ice,hot){
 const a=layer(ice,data.Kuzan),b=layer(hot,data.Akainu)
 const fist=ice.getObjectByName('HandL'),head=hot.getObjectByName('Skull')
 const goal=new Vector3(),actual=new Vector3(),saved=new Vector3()
 let moved=false
 return {
  prepare(){a.prepare();b.prepare()},
  reset(){if(moved)ice.position.copy(saved);moved=false;a.reset();b.reset()},
  apply(t,weight=1){
   if(weight<=0)return
   a.apply(t,weight);b.apply(t,weight)
   const u=t-65.23
   if(u<=-.31||u>=.235)return
   saved.copy(ice.position);moved=true
   // Load low, then sweep the ice knuckles past the chin. Release before launch.
   const load=S(u,-.31,-.122)*(1-S(u,-.11,.007))
   const follow=S(u,.005,.098)*(1-S(u,.098,.235))
   ice.position.x+=.084*load-.09*follow
   ice.position.y+=-.255*load+.19*follow
   const w=S(u,-.115,-.003)*(1-S(u,.023,.089))
   if(w>0){
    head.getWorldPosition(goal);fist.getWorldPosition(actual)
    goal.x+=.299-.056*S(u,-.095,.038)
    goal.y+=-.34+.195*S(u,-.095,.044)
    goal.z-=.017
    ice.position.addScaledVector(goal.sub(actual).clampLength(0,.24),w)
   }
  }
 }
}
