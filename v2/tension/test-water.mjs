import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {unpackWater} from './water.js'
import {airspeed} from './plunge.js'
const packed=gunzipSync(readFileSync(new URL('water.gz',import.meta.url)))
const frames=unpackWater(packed.buffer.slice(packed.byteOffset,packed.byteOffset+packed.length))
for(const {vertices,indices} of frames){
 assert.ok(vertices.length>0&&vertices.length<=12000)
 assert.ok(indices.length>0&&indices.length<=24000)
 assert.ok(Math.max(...indices)<vertices.length/3)
}
const peak=f=>Math.max(...f.map(({vertices:v})=>Math.max(...v.filter((_,i)=>i%3===2))))/2400
const entry=peak(frames.slice(0,14)),jet=peak(frames.slice(14))
console.log({entry,jet,frames:frames.length})
assert.ok(entry>1&&jet>3&&airspeed(18.39)>airspeed(17.3))
