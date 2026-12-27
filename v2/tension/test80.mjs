import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get(fs.existsSync('../assets/Kuzan.glb')?'../assets/Kuzan.glb':'../../KuzanStudio/legacy13/Kuzan.glb'),red=await get('Caldera.glb')
import {body80} from './body80.js'
for(const [hot,actor] of [ice.scene,red.scene].entries()){
 const bones={},rest=[]
 actor.traverse(b=>{if(b.isBone){bones[b.name]=b;rest.push([b,b.quaternion.clone(),b.position.clone()])}})
 actor.rotation.y=hot?0:-Math.PI/2
 const sign=hot?1:-1,sim=body80({bones,sign,face:new T.Vector3()},hot)
 assert.equal(sim.bodies.length,18);assert.equal(sim.world.constraints.length,17)
 function run(hz,force=1){
  sim.reset()
  const hit={t:.2,zone:hot?'jaw':'body',name:hot?'upper':'cross',force}
  const source=new T.Vector3(0,0,.15)
  let peak=0,turn=0
  for(let i=0;i<=hz*1.2;i++){
   for(const [b,q] of rest)b.quaternion.copy(q)
   const t=i/hz
   const p=sim.advance(t,t>=.2?hit:null,source)
   assert(Number.isFinite(p.length()))
   peak=Math.max(peak,-p.x*sign)
   for(const [b,q,v] of rest){
    assert(b.position.equals(v))
    assert(Number.isFinite(b.quaternion.w))
    turn=Math.max(turn,b.quaternion.angleTo(q))
   }
   if(i===Math.round(.3*hz)&&force===1){
    assert(sim.bodies.every(b=>b.velocity.length()>.01))
    assert(sim.bodies[3].velocity.distanceTo(sim.bodies[8].velocity)>.001)
   }
   if(t>1.1)assert(p.length()<.01)
  }
  assert.equal(sim.hits,force?1:0)
  return {peak,turn}
 }
 const a=run(60),b=run(30),c=run(120),evade=run(60,0),blocked=run(60,.29)
 assert(a.peak>.8&&a.peak<2&&a.turn>.1&&a.turn<.73)
 assert(Math.abs(a.peak-b.peak)<.02&&Math.abs(a.peak-c.peak)<.02)
 assert(evade.peak===0&&blocked.peak<a.peak*.35)
 sim.reset()
 const dodge={type:'evade',at:.3,side:-1}
 for(let f=0;f<=39;f++){
  for(const [b,q] of rest)b.quaternion.copy(q)
  const v=sim.advance(f/120,null,new T.Vector3(),dodge)
  if(f===39)assert(v.z<0)
 }
 assert.equal(sim.hits,0)
 console.log(hot?'Akainu':'Kuzan',a,blocked.peak)
}
import {battle65} from './combat65.js'
import {action79} from './action79.js'
const sim=battle65(63)
assert.equal(sim.advance(1.15).agents[1].hit.type,'evade')
assert.equal(sim.advance(2).agents[0].hit.name,'cross')
for(const [hot,actor] of [ice.scene,red.scene].entries()){
 const bones={},rest=[]
 actor.traverse(b=>{if(b.isBone){bones[b.name]=b;rest.push([b,b.quaternion.clone()])}})
 const body=body80({bones,sign:hot?1:-1,face:new T.Vector3()},hot)
 const motion=action79(actor,bones,hot),pos=new T.Vector3(),hand=new T.Vector3()
 const fight=battle65(63)
 let peak=0
 for(let f=0;f<=4800;f++){
  const t=f/60,s=fight.advance(t).agents[hot]
  for(const [bone,q] of rest)bone.quaternion.copy(q)
  motion.play(s.move,t,pos.set(0,0,0),s.hit)
  const delta=body.advance(t,s.hit,hand,s.defense)
  assert(Number.isFinite(delta.length())&&delta.length()<2.16)
  if(!hot&&t>=2&&t<2.5)peak=Math.max(peak,delta.x)
  for(const b of body.bodies)assert(Number.isFinite(b.angularVelocity.length())&&b.velocity.length()<90)
 }
 if(!hot)assert(peak>.8)
 assert(body.hits>1)
 console.log('80s animated fight',hot,body.hits)
}
