import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {battle65} from './combat65.js'
import {camera74,shots74,shotAt74} from './director74.js'
const actors=[1,-1].map(d=>({face:new Vector3(1.65*d,2,.13*d),wrist:new Vector3(.89*d,1.84,.21*d)}))
const direct=camera74(),eye=new Vector3(),center=new Vector3()
let n=0
for(let seed=0;seed<100;seed++){
 const sim=battle65(seed*17097),log=sim.advance(80).log
 const shots=shots74(log)
 assert.deepEqual(shots.filter(s=>s.clash).map(s=>s.at),log.filter(e=>e.type==='clash').map(e=>e.t))
 sim.advance(0)
 assert.deepEqual(sim.advance(80).log,log)
 let end=0,side=1
 for(const s of shots){
  assert(s.start>=end&&s.at>s.start&&s.end>s.at)
  assert.equal(s.side,side)
  assert.equal(shotAt74(shots,s.at).pass,s)
  for(const aspect of [390/844,16/9]){
   const frame=t=>{
    eye.set(0,2,6*side);center.set(0,2,0)
    const o=direct(t,s,actors,aspect,eye,center,51)
    assert(eye.distanceTo(center)>.25)
    assert([o.close,o.fly,o.bank,o.fov,...center,...eye].every(Number.isFinite))
    return o
   }
   const peak=Math.min(s.launch,s.at-.21)
   assert(frame(s.start+.61*(peak-s.start)).close>.95)
   for(let t=s.start;t<s.end;t+=1/30)frame(t)
   if(s.clash){
    frame(s.at-.1);assert(eye.z*side>0)
    frame(s.at+.30);assert(eye.z*side<0)
   }
  }
  side*=-1;end=s.end;n+=Number(s.clash)
 }
}
console.log(n,'clashes on 100 unique seeds')
