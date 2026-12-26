import assert from 'node:assert/strict'
import {Object3D,Vector3,Quaternion} from 'three'
import data from './actions76.json' with {type:'json'}
import {skills65} from './combat65.js'
import {action76} from './action76.js'
const seen=[]
for(const [id,{names,clips}] of Object.entries(data)){
 const hot=id==='Akainu'
 assert.equal(names.length,hot?18:33)
 const bones=Object.fromEntries(names.map(n=>[n,new Object3D()]))
 const pose=action76(null,bones,hot)
 for(const [name,[keys,raw]] of Object.entries(clips)){
  seen.push(name)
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
