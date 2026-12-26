import {MathUtils,Vector3,Quaternion} from 'three'
import clips from './motion53.json' with {type:'json'}
const S=MathUtils.smoothstep
export function bind(actor,clip){
 const nodes=[actor,...clip.names.map(n=>actor.getObjectByName(n))]
 const saved=nodes.map(()=>({p:new Vector3(),q:new Quaternion()}))
 const q=new Quaternion(),r=new Quaternion(),v=new Vector3()
 let frames,active=false
 const stride=nodes.length*7
 function prepare(){
  if(frames)return
  const raw=atob(clip.stream),bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  frames=new Int16Array(bytes.buffer)
 }
 function reset(){
  if(!active)return
  for(let i=0;i<nodes.length;i++){
   nodes[i].quaternion.copy(saved[i].q)
   nodes[i].position.copy(saved[i].p)
  }
  active=false
 }
 function apply(t,w,blend=1){
  if(w<=0)return
  prepare()
  const f=MathUtils.clamp((t-51)*30,0,660),k=Math.min(659,Math.floor(f)),a=f-k
  for(let i=0;i<nodes.length;i++){
   const b=nodes[i],o=k*stride+7*i,h=o+stride
   saved[i].q.copy(b.quaternion);saved[i].p.copy(b.position)
   q.fromArray(frames,o+3).normalize();r.fromArray(frames,h+3).normalize()
   q.slerp(r,a)
   // Blend back to the airborne guard without scrubbing intermediate attacks.
   const guard=164*stride+7*i
   if(blend<1)q.slerp(r.fromArray(frames,guard+3).normalize(),1-blend)
   b.quaternion.slerp(q,w)
   for(let j=0;j<3;j++)v.setComponent(j,MathUtils.lerp(frames[o+j],frames[h+j],a)/(i?8000:480))
   if(blend<1)for(let j=0;j<3;j++)v.setComponent(j,MathUtils.lerp(frames[guard+j]/(i?8000:480),v.getComponent(j),blend))
   b.position.lerp(v,w)
  }
  active=true
 }
 return {prepare,reset,apply}
}
export function counter53(ice,fire){
 const a=bind(ice,clips.Kuzan),b=bind(fire,clips.Akainu)
 return {reset(){a.reset();b.reset()},prepare(){a.prepare();b.prepare()},apply(t){
  // Hand control to the existing physics clips during the uppercut and dive.
  const rag=S(t,65.08,65.23)-S(t,65.68,66.19)+S(t,71.06,71.18)-S(t,71.43,71.83)
  const w=1-rag
  a.apply(t,w);b.apply(t,w)
 }}
}
