import {counter53} from './counter53.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
import {duel63,choose63} from './duel63.js'
assert.equal(choose63(.83,2,0,false,3,true),'evade')
assert.equal(choose63(.83,2,.88,false,3,false),'guard')
assert.equal(choose63(0,2,0,true,3,true),'counter')
assert.equal(choose63(0,4,0,true,3,true),'track')
assert.equal(choose63(0,2,0,true,3,false),'recover')
const b={}
ice.scene.traverse(j=>b[j.name]=j)
const ai=duel63(ice.scene,red.scene,b,()=>{})
const wrist=red.scene.getObjectByName('WristR'),ribs=red.scene.getObjectByName('Torso')
const pos=j=>j.getWorldPosition(new T.Vector3())
const start=pos(b.Head)
const state={duck:.84,drive:.92,power:1}
function check(range,path){
 ai.reset()
 red.scene.position.add(start.clone().sub(pos(ribs))).x+=range
 for(const [i,x] of path.entries()){
  ai.reset()
  wrist.position.copy(wrist.parent.worldToLocal(start.clone().add(new T.Vector3(x,.2,0))))
  ai.apply(i/60,state,false)
 }
 return ai.state.ice
}
assert.equal(check(2,[3,2,1.5,1.6]),'counter')
assert.notEqual(check(5,[3,2,1.5,1.6]),'counter')
assert.notEqual(check(2,[1.6,1.9,2.1]),'counter')
assert.notEqual(check(2,[3,2,1.7,1.3]),'counter')
ai.reset()
assert(pos(b.Head).distanceTo(start)<1e-6)
