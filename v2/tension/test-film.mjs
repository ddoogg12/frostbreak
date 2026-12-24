import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {solveBlast} from './blastRide.js'
import {waveHit} from './phase.js'
import {shellGrid,debris} from './vent.js'
import {ejecta} from './fissure.js'
const data=gunzipSync(readFileSync(new URL('./flashboil.gz',import.meta.url))).buffer
const cells=debris(shellGrid(data),waveHit),drops=ejecta(new Uint8Array(data,data.byteLength-121*4096),waveHit)
import {filmBake} from './film.js'
for(const soft of [false,true]){
 const ride=solveBlast(cells,drops,waveHit,soft)
 const {frames,metrics:m}=filmBake(ride.hits,16/9,waveHit,soft)
 console.log(soft,m.fall,m.cold,m.release.length,Math.min(...m.release),Math.max(...m.release),frames.at(-1).filter((v,i)=>i%4===1&&v<.55).length)
}
for(const soft of [false,true]){
 const ride=solveBlast(cells,drops,waveHit,soft)
 for(const aspect of [16/9,390/844]){
  const {frames,metrics:m}=filmBake(ride.hits,aspect,waveHit,soft)
  assert.ok(m.fall>.1&&m.cold>50)
  assert.ok(m.release.length===frames.at(-1).length/4)
  assert.ok(m.release.every(t=>t>13&&t<14.1))
  assert.ok(frames.every(f=>f.every(Number.isFinite)))
  assert.ok(frames.at(-1).every((v,i)=>i%4!==1||v>.52))
  assert.deepEqual(frames,filmBake(ride.hits,aspect,waveHit,soft).frames)
 }
}
