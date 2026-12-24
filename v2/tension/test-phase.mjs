import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {unpackCast,coat} from './cast.js'
import {rideTime,punchHit,waveHit} from './phase.js'
import {freezeRadius} from './front.js'
const load=n=>Uint8Array.from(gunzipSync(readFileSync(new URL(n,import.meta.url)))).buffer
const f=coat(unpackCast(load('cast.gz')),load('crust.gz')).slice(52)
assert.ok(f[0].skin.every(x=>x===0))
assert.ok(f[17].lag.some(x=>x!==128))
const covered=i=>f[i].skin.filter((x,j)=>j%2===0&&x>90).length
assert.ok(covered(17)>covered(5))
assert.ok(f[17].skin.some((x,j)=>j%2&&x>110))
assert.ok(Math.abs(freezeRadius(waveHit)-2.78)<.0001)
assert.ok(Math.abs(rideTime(18.916)-punchHit)<.001)
assert.equal(rideTime(20.04),18.04)
for(const [a,b] of [[26,24],[37.5,35.5],[47.6,45.6],[57,55]])assert.equal(rideTime(a),b)
console.log('Thermal state, drag, fracture and scene timing OK')
