import {counter53} from './counter53.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
import {anatomy73,acting73} from './form73.js'
import shapes from './form73.json' with {type:'json'}
assert.equal(Object.keys(shapes).length,19)
for(const [i,{scene:actor}] of [ice,red].entries()){
 const detail={face:new T.Vector4(),gaze:new T.Vector2(),cape:new T.Vector3()}
 const bones={},mouth73=[]
 actor.traverse(o=>{
  if(o.isBone)bones[o.name]=o
  if(o.name.startsWith('Cel_speech')&&o.morphTargetInfluences)mouth73.push(o)
 })
 const form=anatomy73(actor,i,detail)
 const a={actor,bones,mouth73,hold:0,strike:0,sign:i?1:-1,face:new T.Vector3()}
 const s={move:{start:.1,launch:1,at:1.4,end:2},phase:1}
 const o=actor.getObjectByName(i?'Face':'sculpted')
 const face=o.geometry
 for(const ch of ['load73','fire73'])assert(face.attributes[ch].array.some(x=>x!==0))
 const frames=[]
 for(const t of [0,.85,1.08,2.1]){
  acting73(a,s,a,t,detail,form,i)
  frames.push([...o.morphTargetInfluences])
  assert([...detail.face,...detail.gaze,...frames.at(-1)].every(Number.isFinite))
 }
 assert.notDeepEqual(frames[0],frames[1])
 assert.notDeepEqual(frames[1],frames[2])
}
