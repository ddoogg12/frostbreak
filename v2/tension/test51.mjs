import {aerial50} from './aerial50.js'
import * as T from 'three'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'')).scene}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
import {castLayer} from './cast51.js'
const tracks=JSON.parse(fs.readFileSync('tracks51.json'))
for(const [actor,isRed,keys] of [[ice,false,['bird','spear','ice']],[red,true,['eruption','hound','meteor']]]){
 const layer=castLayer(actor,isRed,()=>{})
 const chest=actor.getObjectByName(isRed?'Torso':'Chest')
 const init=chest.quaternion.clone()
 for(const [i,key] of keys.entries()){
  assert.equal(tracks[key].length,61)
  assert(tracks[key].every(row=>row.length===8&&row.every(Number.isFinite)))
  let peak=0
  for(let n=0;n<100;n++){
   layer.clip(5*i+n*.05)
   actor.updateMatrixWorld(true)
   actor.traverse(b=>{if(b.isBone)assert(b.matrixWorld.elements.every(Number.isFinite))})
   peak=Math.max(peak,chest.quaternion.angleTo(init))
   layer.reset()
   assert(chest.quaternion.equals(init))
  }
  assert(peak>.01,key)
 }
}
