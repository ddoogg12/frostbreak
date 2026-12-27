import assert from 'node:assert/strict'
import {Object3D,Vector3,Quaternion} from 'three'
import data from './actions79.json' with {type:'json'}
import {skills65} from './combat65.js'
import {action79} from './action79.js'
const seen=[]
for(const [id,{names,clips}] of Object.entries(data)){
 const hot=id==='Akainu'
 assert.equal(names.length,hot?18:33)
 const bones=Object.fromEntries(names.map(n=>[n,new Object3D()]))
 const {play:pose,recoil}=action79(null,bones,hot)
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
import {flight79,dash79,travel79} from './flight79.js'
const m={name:'cross',launch:1,at:2,end:2.5}
assert.equal(dash79(1,m),0)
assert.equal(dash79(2,m),1)
assert(dash79(1.25,m)<.05&&dash79(1.75,m)>.62)
assert.equal(travel79(2.5,m),0)
const empty=flight79([])
assert.deepEqual(empty(4,0),{x:0,y:0,z:0,press:0})
const fixed=flight79([{type:'cast',who:1,t:0,...m}])
assert(fixed(1.52,1).y>.4&&fixed(1.52,0).y===0)
assert(fixed(2.24,1).press>.97)
const cancel=flight79([{type:'cast',who:1,t:0,...m},{t:.4,who:0,name:'cross',type:'hit',force:1}])
assert.equal(cancel(1.52,1).y,0)
for(let i=0;i<100;i++){
 const sim=battle65(i*17097),flight=flight79(sim.advance(80).log)
 for(const who of [0,1]){
  const first={...flight(.9,who)}
  let y=0
  for(let j=0;j<=4800;j++){
   const point=flight(j/60,who)
   assert(point.press>=0&&point.press<=1&&point.y>=0)
   assert(Math.abs(point.y-y)<.2)
   y=point.y
  }
  assert.deepEqual(flight(.9,who),first)
 }
}
console.log('100 deterministic flight paths, cutoffs, takeoff and landing checked')
