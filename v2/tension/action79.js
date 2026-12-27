import rest76 from './fingers76.json' with {type:'json'}
import {Quaternion,Vector3,MathUtils} from 'three'
import data from './actions79.json' with {type:'json'}
export function action79(actor,bones,hot){
 const {names,clips}=data[hot?'Akainu':'Kuzan']
 const nodes=names.map(n=>bones[n]),channels={},stride=3+4*nodes.length
 const fingers=hot?[]:rest76.map(([local])=>new Quaternion().fromArray(local))
 for(const [id,[keys,raw]] of Object.entries(clips)){
  const bytes=atob(raw),u=new Uint8Array(bytes.length)
  for(let i=0;i<u.length;i++)u[i]=bytes.charCodeAt(i)
  const samples=new Int16Array(u.buffer)
  // Transform the Blender hand-space offsets into each digit's own local axes once.
  if(!hot){
   const q=new Quaternion()
   for(let j=0;j<rest76.length;j++){
    const basis=new Quaternion().fromArray(rest76[j][1]),inv=basis.clone().invert()
    for(let offset=3+4*(18+j);offset<samples.length;offset+=stride){
     q.fromArray(samples,offset).normalize().premultiply(inv).multiply(basis)
     samples[offset]=Math.round(q.x*32766);samples[offset+1]=Math.round(q.y*32766)
     samples[offset+2]=Math.round(q.z*32766);samples[offset+3]=Math.round(q.w*32766)
    }
   }
  }
  channels[id]={keys,samples}
 }
 const a=new Quaternion(),b=new Quaternion(),p=new Vector3()
 const id=new Quaternion()
 function recoil(hit,t,pos){
  if(!hit?.force)return
  const f=(t-hit.t)*60
  if(f<0||f>=48)return
  const k=Math.floor(f),frac=f-k,w=hit.force*(hit.type==='clash'?.72:1)
  const {samples}=channels[hit.zone||'body']
  let o=k*stride
  for(let j=0;j<3;j++,o++)p.setComponent(j,MathUtils.lerp(samples[o],samples[o+stride],frac)/16000)
  pos.addScaledVector(p,w)
  for(let i=0;i<18;i++,o+=4){
   a.fromArray(samples,o).normalize().slerp(b.fromArray(samples,o+stride).normalize(),frac)
   nodes[i].quaternion.multiply(a.slerp(id,1-w))
  }
 }
 function play(m,t,pos,hit){
  for(let i=0;i<fingers.length;i++)nodes[i+18].quaternion.copy(fingers[i])
  let weight=1
  if(!m&&hit?.interrupted&&t-hit.t<.22){
   weight=1-MathUtils.smoothstep(t-hit.t,0,.22)
   m=hit.interrupted;t=hit.t
  }
  if(!m)return 0
  const {keys,samples}=channels[m.name]
  const phase=t<m.launch?0:t<m.at?1:2
  const left=phase===0?m.start:phase===1?m.launch:m.at
  const right=phase===0?m.launch:phase===1?m.at:m.end
  const f=MathUtils.lerp(keys[phase],keys[phase+1],MathUtils.clamp((t-left)/(right-left),0,1))
  const k=Math.min(Math.floor(f),keys[3]-1),alpha=f-k
  let o=k*stride
  for(let j=0;j<3;j++,o++)p.setComponent(j,MathUtils.lerp(samples[o],samples[o+stride],alpha)/16000)
  pos.addScaledVector(p,weight)
  for(let i=0;i<nodes.length;i++,o+=4){
   a.fromArray(samples,o).normalize().slerp(b.fromArray(samples,o+stride).normalize(),alpha)
   if(i<18){if(weight===1)nodes[i].quaternion.copy(a);else nodes[i].quaternion.slerp(a,weight)}
   else nodes[i].quaternion.multiply(a.slerp(id,1-weight))
  }
  return weight*MathUtils.smoothstep(f,0,keys[1]*.51)*(1-MathUtils.smoothstep(f,keys[2],keys[3]))
 }
 const guard=channels[hot?'cross':'punch']
 const prepared=[0,1,2,3,8,9,10,15,16,17].map(i=>{
  const o=Math.round(guard.keys[1]*.48)*stride+3+4*i
  return {bone:nodes[i],q:new Quaternion().fromArray(guard.samples,o).normalize()}
 })
 function balance(weight){
  if(weight<=0)return
  for(const {bone,q} of prepared)bone.quaternion.slerp(q,weight)
 }
 return {play,recoil,balance}
}
