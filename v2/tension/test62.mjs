import {Object3D,Vector3} from 'three'
import {threat62,response62} from './response62.js'
import assert from 'node:assert/strict'
const run=(offset,velocity)=>{
 const check=threat62()
 check(new Vector3(1.6,offset,0),-1,1)
 return check(new Vector3(1.6+velocity/30,offset,0),1/30,1)
}
assert(run(.1,-12)>.5)
assert.equal(run(.1,12),0)
assert.equal(run(2,-12),0)
function rig(names){
 const root=new Object3D()
 for(const name of names){const j=new Object3D();j.name=name;root.add(j)}
 return root
}
function replay(fps,gap){
 const ice=rig(['HandL','Head']),red=rig(['Skull','WristR','ArmR'])
 const wrist=red.getObjectByName('WristR'),hand=ice.getObjectByName('HandL')
 const engine=response62(ice,red,()=>{},{HandR:wrist,UpperArmR:red.getObjectByName('ArmR')})
 let peak=0,duck=0,trigger=0
 for(let n=0;n<3.8*fps;n++){
  const t=63.46+n/fps
  engine.reset()
  assert.equal(ice.position.length()+red.position.length(),0)
  hand.position.set((65.23-t)*9,gap,0)
  wrist.position.set((t-64.18)*10,.22,0)
  engine.apply(t,engine.clock(t))
  peak=Math.max(peak,engine.state.drive)
  if(engine.state.power&&!trigger)trigger=t
  duck=Math.max(duck,engine.state.duck)
 }
 assert(duck>.5)
 if(gap>.5)assert.equal(peak,0)
 else {assert(peak>.94);assert(trigger>65.6&&trigger<65.96)}
}
for(const fps of [12,24,60,120]){replay(fps,.26);replay(fps,.87)}
