import {BufferAttribute,Vector2,MathUtils} from 'three'
import data from './impact78.json' with {type:'json'}
const S=MathUtils.smoothstep
export function surfaces78(){
 const waves=[new Vector2(),new Vector2(),new Vector2()]
 function bind(name,g){
  const row=data.meshes[name]
  if(!row)return null
  const [n,group,scale,str]=row
  if(n!==g.attributes.position.count)throw Error('V78 '+name)
  const raw=atob(str),out=new Int16Array(n*4)
  for(let i=0;i<raw.length;i+=6){
   const j=4*(raw.charCodeAt(i)+256*raw.charCodeAt(i+1))
   for(let k=0;k<3;k++)out[j+k]=Math.round((raw.charCodeAt(i+2+k)<<24>>24)*scale*32767/(.12*127))
   out[j+3]=Math.round(raw.charCodeAt(i+5)*32767/255)
  }
  g.setAttribute('impact78',new BufferAttribute(out,4,true))
  return waves[group]
 }
 function apply(hit,t){
  const frame=hit?(t-hit.t)*60:99
  if(!hit?.force||frame<0||frame>=48){for(const v of waves)v.set(0,0);return}
  const k=Math.floor(frame),u=frame-k
  const force=hit.force*(hit.type==='clash'?.63:1),jaw=hit.zone==='jaw'
  for(let i=0;i<6;i++){
   const a=data.curves[i],amp=i<2?(jaw?1:.065):i===2&&jaw?.45:1
   waves[i>>1].setComponent(i%2,force*amp*MathUtils.lerp(a[k],a[k+1],u))
  }
 }
 return {bind,apply,waves}
}
// Fixed endpoints, positive speed, with a short low-speed interval around contact.
export function accents78(log,shots){
 const beats=[]
 for(const e of log){
  if(e.force!==1||!['upper','punch','cross'].includes(e.name))continue
  if(e.t<.52||e.t>79.42||e.t-(beats.at(-1)?.t??-9)<1.12)continue
  if(shots.some(s=>s.clash&&e.t+.56>s.at&&e.t-.48<s.at+1.12))continue
  beats.push({...e,zoom:!shots.some(s=>s.end>e.t-.51&&s.start<e.t+.36)})
 }
 const out={time:0,rate:1,hush:0,close:0,beat:null}
 return t=>{
  out.time=t;out.rate=1;out.hush=out.close=0;out.beat=null
  for(const e of beats){
   const x=t-e.t
   if(x<-.5)break
   if(x>=.55)continue
   const span=x<0?.32:.41,u=Math.min(1,Math.abs(x)/span),k=.91
   // t' = t - k*x*(1-u²)^3
   const m=1-u*u
   out.time=t-k*x*m*m*m
   out.rate=1-k*m*m*(1-7*u*u)
   out.hush=S(x,-.155,-.077)*(1-S(x,-.021,.006))
   out.close=e.zoom?S(x,-.50,-.054)*(1-S(x,.094,.35)):0
   out.beat=e
   break
  }
  return out
 }
}
