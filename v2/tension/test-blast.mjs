import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {solveBlast} from './blastRide.js'
import {waveHit} from './phase.js'
import {shellGrid,debris} from './vent.js'
import {ejecta} from './fissure.js'
const data=gunzipSync(readFileSync(new URL('./flashboil.gz',import.meta.url))).buffer
const cells=debris(shellGrid(data),waveHit),drops=ejecta(new Uint8Array(data,data.byteLength-121*4096),waveHit)
for(const soft of [false,true]){
 const {hits,frames}=solveBlast(cells,drops,waveHit,soft)
 console.log(soft,hits.map(h=>[h.hot?'lava':'ice',+(h.age+waveHit).toFixed(3),+h.speed.toFixed(2),+h.local.x.toFixed(2),+h.local.y.toFixed(2)]),Math.max(...frames.filter((v,i)=>i%6===2)))
}
const result=[]
for(const soft of [false,true]){
 const ride=solveBlast(cells,drops,waveHit,soft)
 const {hits,frames}=ride
 assert.ok(hits.some(h=>h.hot)&&hits.some(h=>!h.hot))
 assert.equal(hits.length,ride.contacts.size)
 assert.ok(frames.every(Number.isFinite))
 assert.deepEqual(frames,solveBlast(cells,drops,waveHit,soft).frames)
 for(const h of hits){
  assert.ok(h.impulse>0&&h.speed>0)
  assert.ok(h.age>=h.obj.delay)
  const v=h.obj.speed.clone();v.y-=9.81*(h.age-h.obj.delay)
  assert.ok(h.v.clone().sub(v).dot(h.normal)>0)
 }
 assert.ok(!frames.slice(-12).some(Boolean))
 result.push(Math.max(...frames.filter((v,i)=>i%6===2)))
}
assert.ok(result[0]>.4&&result[1]<.35*result[0])
assert.equal(solveBlast([],[],waveHit,false).hits.length,0)
