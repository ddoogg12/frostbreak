import assert from 'node:assert/strict'
import {Object3D,Vector3,Quaternion} from 'three'
import data from './actions77.json' with {type:'json'}
import {skills65} from './combat65.js'
import {action77} from './action77.js'
const seen=[]
for(const [id,{names,clips}] of Object.entries(data)){
 const hot=id==='Akainu'
 assert.equal(names.length,hot?18:33)
 const bones=Object.fromEntries(names.map(n=>[n,new Object3D()]))
 const {play:pose,recoil}=action77(null,bones,hot)
 for(const [name,[keys,raw]] of Object.entries(clips)){
  if(skills65[name])seen.push(name)
  const stride=3+4*names.length,buf=new Int16Array(Uint8Array.from(Buffer.from(raw,'base64')).buffer)
  assert.equal(buf.length,stride*(keys[3]+1))
  assert.equal(keys[0],0)
  for(let j=1;j<4;j++)assert(keys[j]>keys[j-1])
  let peak=0
  const a=new Quaternion(),b=new Quaternion()
  for(let i=3;i<stride;i+=4){
   a.fromArray(buf,i).normalize()
   for(let j=i+stride;j<buf.length;j+=stride){
    b.fromArray(buf,j).normalize()
    peak=Math.max(peak,a.angleTo(b)*180/Math.PI)
    a.copy(b)
   }
   assert(a.angleTo(b.fromArray(buf,i).normalize())<.001,name)
  }
  console.log(name,peak.toFixed(2))
  assert(peak<26)
  if(!skills65[name]){
   assert.equal(keys[3],48)
   const neutral=()=>{for(const n of names)bones[n].quaternion.identity()}
   const sample=(f,force)=>{neutral();const p=new Vector3();recoil({force,zone:name,t:0},f/60,p);return names.map(n=>bones[n].quaternion.angleTo(new Quaternion()))}
   assert(sample(4,0).every(x=>x===0))
   assert(sample(48,1).every(x=>x===0))
   const early=sample(4,1),late=sample(12,1)
   assert(early[name==="jaw"?3:1]>.2)
   assert(late[0]>early[0])
   assert(sample(4,.29)[1]<early[1])
   continue
  }
  const [,wind,travel,rest]=skills65[name],m={name,start:0,launch:wind,at:wind+travel,end:wind+travel+rest}
  for(const t of [0,wind*.67,m.launch,m.at,m.end]){
   const v=new Vector3()
   pose(m,t,v)
   assert(v.length()<1)
   if(t===0||t===m.end)assert(v.length()<.001)
   for(const n of names)assert(Math.abs(bones[n].quaternion.length()-1)<.0001)
  }
 }
}
assert.deepEqual(seen.sort(),Object.keys(skills65).sort())
import {battle65} from './combat65.js'
for(const [seed,t,zone] of [[171,1.24,'jaw'],[63,1.99,'body']]){
 const sim=battle65(seed),{agents,previous}=sim.advance(t)
 const target=1-previous.who
 assert.equal(agents[target].hit.zone,zone)
 assert.equal(agents[target].hit.force,1)
 const fight=sim.advance(t+1.5)
 assert(fight.log.some(e=>e.who===target&&e.t>=t&&e.counter))
}
