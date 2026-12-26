import {Quaternion} from 'three'
import clips from './combo66.json' with {type:'json'}
export function combo66(bones,hot){
 const {names,stream}=clips[hot?'Akainu':'Kuzan']
 const data=new Int16Array(Uint8Array.from(atob(stream),c=>c.charCodeAt(0)).buffer)
 const chain=names.map(n=>bones[n])
 const q=new Quaternion(),r=new Quaternion(),id=new Quaternion()
 function layer(k,phase,weight){
  if(phase<=0||phase>=1||weight<=0)return
  const f=phase*60,lo=Math.floor(f),stride=chain.length*4
  let j=(61*k+lo)*stride
  for(const b of chain){
   q.fromArray(data,j).normalize();r.fromArray(data,j+stride).normalize()
   b.quaternion.multiply(q.slerp(r,f-lo).slerp(id,1-weight))
   j+=4
  }
 }
 return (state,t)=>{
  const s=state.agents[hot],m=s.move
  for(let i=state.log.length-1;i>=0;i--){
   const e=state.log[i]
   if(t-e.t>3.6)break
   if(e.who!==hot)continue
   if(e.type==='cast')layer(0,(t-e.at)/1.04,m&&m.start>e.at?.58:.9)
   if(e.type==='defense')layer(e.name==='evade'?1:2,(t-e.t)/1.08,.84)
  }
  if(m)layer(3,(t-m.start)/(m.launch-m.start+.19),m.counter?.74:.88)
 }
}
