import assert from 'node:assert/strict'
import {battle65} from './combat65.js'
import {shots74} from './director74.js'
import {tempo75} from './tempo75.js'
let count=0
for(let i=0;i<100;i++){
 const shots=shots74(battle65(i*17097).advance(80).log),clock=tempo75(shots)
 let previous=-1
 for(let f=0;f<=9600;f++){
  const t=f/120,{time,rate}=clock(t)
  assert(time>previous&&time<=t+1e-8&&rate>.17&&rate<2.03)
  previous=time
 }
 for(const {clash,at} of shots)if(clash){
  count++
  assert.equal(clock(at).time,at)
  if(at<78.88){
   assert(Math.abs(clock(at+.24).rate-.18)<1e-5)
   assert(clock(at+.74).rate>2)
   const sample=clock(at+.41).time
   clock(0);assert.equal(clock(at+.41).time,sample)
  }
 }
 assert.equal(clock(80).time,80)
}
console.log(count,'clashes with monotone timing, rewind and exact 80s end')
