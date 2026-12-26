import {counter53} from './counter53.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
import {detail55} from './detail55.js'
import {contactTime} from './impact54.js'
import {attention61} from './attention61.js'
import {impact54} from './impact54.js'
import clips from './impact61.json' with {type:'json'}
const a=ice.scene,b=red.scene
const rig=detail55(a,b),watch=attention61(a,b,rig),transfer=impact54(a,b),play=counter53(a,b)
function sample(t){
 transfer.reset();play.reset()
 rig.apply(t);play.apply(t);transfer.apply(t);watch(t)
 const eyes=[...rig.cold.gaze,...rig.hot.gaze]
 assert(eyes.every(x=>Number.isFinite(x)&&Math.abs(x)<=1))
 return eyes
}
const read=sample(64.12)
for(let k=0;k<=210;k++)sample(63.5+k/120)
assert.deepEqual(sample(64.12),read)
assert(rig.cold.face.y<.15)
const hand=b.getObjectByName('WristR')
hand.position.y+=1
rig.apply(64.12);watch(64.12)
assert(Math.abs(read[1]-rig.cold.gaze.y)>.01)
for(const clip of Object.values(clips)){
 const path=Buffer.from(clip.travel,'base64')
 assert.equal(path.length,1321*6)
 for(const t of [53.03,54.22,55.38,57.03,65.23,71.18,72.04]){
  const f=Math.floor((t-51)*60)
  assert.equal(path.readIntLE(f*6,6),0)
  assert.equal(path.readIntLE((f+1)*6,6),0)
 }
 const k=Math.round((64.49-51)*60)-clip.focus.start
 assert.equal(clip.focus.keys[k][2],1)
}
