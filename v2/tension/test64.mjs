import {planner64,windows} from './tactics64.js'
import assert from 'node:assert/strict'
import clips from './reply64.json' with {type:'json'}
let seed=71
const plan=planner64(()=>((seed=seed*16807%2147483647)/2147483647))
const orders=new Set(),skills=new Set()
let last
for(let n=0;n<100;n++){
 plan.begin()
 for(let k=0;k<windows.length;k++){
  const choice=plan.decide(k,2+k,.13)
  assert.equal(choice,plan.decide(k,1,1))
  assert.notEqual(choice.skill,k===0?last:plan.picks[k-1].skill)
  skills.add(choice.skill)
 }
 last=plan.picks[0].skill
 orders.add(plan.picks.map(x=>x.red?'A':'K').join(''))
}
assert(orders.size>6)
assert.equal(skills.size,4)
assert.equal(planner64(()=>.5).decide(0,6,0).red,false)
assert.equal(planner64(()=>.5).decide(0,1,0).red,true)
for(const actor of Object.values(clips)){
 const bytes=Buffer.from(actor.stream,'base64')
 assert.equal(bytes.length,49*75*2)
 for(const k of [0,48])for(let i=0;i<3;i++)assert(Math.abs(bytes.readInt16LE(k*150+2*i))<3)
}
console.log(orders.size,'orders',skills)
