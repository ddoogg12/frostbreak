import assert from 'node:assert/strict'
import {dynamicPressure} from './wake.js'
import {airstrike} from './airstrike.js'
assert.equal(dynamicPressure(20),4*dynamicPressure(10))
for(const soft of [true,false]){
 const a=airstrike(),still=airstrike(true,1,0)
 a.update(31.55,soft)
 const heat=a.wake.heat
 assert.ok(heat>.75&&a.wake.pressure>0)
 a.update(31.76,soft)
 assert.ok(a.wake.heat<heat&&a.wake.heat>.15)
 assert.ok(soft?a.wake.offset.length()<.1:a.wake.offset.length()>.2)
 a.update(32.21,soft);still.update(32.21,soft)
 assert.ok(a.avoidance.distanceTo(still.avoidance)>.009)
 assert.ok(a.wake.offset.length()>.01&&still.wake.offset.length()===0)
 const state=a.wake.offset.clone()
 a.update(34.39,soft)
 assert.ok(a.wake.heat<.006&&a.wake.offset.length()<.002)
 assert.ok(a.stats.ice>0&&a.stats.fist>0)
 a.update(32.21,soft)
 assert.ok(a.wake.offset.equals(state))
}
