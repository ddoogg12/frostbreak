import {counter53} from './counter53.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
import {cloth56} from './cape56.js'
const update=await cloth56(ice.scene,red.scene)
const robe=red.scene.getObjectByName('Coat'),cape=ice.scene.getObjectByName('windCape')
const hem=3178+30*73+36
function sample(t){
 update(t)
 return new T.Vector3().fromBufferAttribute(robe.geometry.attributes.clothPos56,hem)
}
for(let f=0;f<=2400;f++){
 const p=sample(f/30)
 assert(Number.isFinite(p.length())&&p.length()<3)
 for(const [o,start,n] of [[robe,3178,31],[cape,0,23]]){
  const a=o.geometry.attributes.clothPos56,b=o.geometry.attributes.clothNorm56
  assert.equal(a.getW(start),o===robe?0:1)
  assert.equal(a.getW(start+(n-1)*73),o===robe?1:0)
  const i=start+73*6+36
  assert(Math.abs(new T.Vector3().fromBufferAttribute(b,i).length()-1)<.001)
 }
}
const before=sample(72.23),lag=sample(72.46),release=sample(72.94)
assert(lag.x>before.x+.25 && release.x<lag.x-.22)
sample(12);sample(78);assert(lag.distanceTo(sample(72.46))<1e-6)
assert(sample(72.45).distanceTo(sample(72.45-1/60).lerp(sample(72.45+1/60),.5))<1e-5)
console.log({before,lag,release})
