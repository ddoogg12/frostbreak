import {battle65,skills65} from './combat65.js'
import assert from 'node:assert/strict'
const traces=new Set(),actions=new Set()
for(let i=0;i<100;i++){
 const sim=battle65(i*343563),{log,agents}=sim.advance(80)
 assert.deepEqual(sim.advance(20).log,log.filter(e=>e.t<=20))
 assert.deepEqual(sim.advance(80).log,log)
 for(const a of agents)assert(a.energy>=0&&a.energy<=100)
 const casts=log.filter(e=>e.type==='cast')
 assert(casts.some(e=>e.counter))
 traces.add(casts.map(e=>e.name).join(','))
 for(const e of log)actions.add(e.type==='cast'?e.name:e.type)
}
assert.equal(traces.size,100)
for(const action of [...Object.keys(skills65),'block','evade','shield','clash','hit'])assert(actions.has(action))
console.log('100 distinct fights, deterministic seeking and full action coverage')
