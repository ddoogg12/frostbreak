import {counter53} from './counter53.js'
import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
import {folds57} from './folds57.js'
import {cloth56} from './cape56.js'
import {detail55} from './detail55.js'
detail55(ice.scene,red.scene)
await cloth56(ice.scene,red.scene)
const play=await folds57(ice.scene,red.scene)
const piece=(m,n)=>m.scene.getObjectByName(n).geometry.getAttribute('weave57')
const coat=piece(red,'Coat'),gold=piece(red,'Gilt'),cold=piece(ice,'SleeveL'),hot=piece(red,'Fabric'),loose=piece(ice,'Chest_part_42'),jacket=piece(ice,'Chest_part_33')
const len=(a,k)=>Math.hypot(a.getX(k),a.getY(k),a.getZ(k))
const max=(a,k,n)=>{let peak=0;for(let j=k;j<k+n;j++)peak=Math.max(peak,len(a,j));return peak}
const shot=t=>{
 play(t)
 return [max(cold,0,434),max(hot,13919,660),max(hot,0,451),max(jacket,0,343),len(coat,6237),len(loose,0)]
}
for(const t of [63.95,64.03,64.11,64.2,64.3,65,72.35,78.31])console.log(t,shot(t).map(x=>Math.round(1000*x)))
const still=shot(63.95),pulse=shot(64.11)
assert(pulse[4]>still[4]+.05&&pulse[5]>still[5]+.05)
let maxJump=0,prev=new T.Vector3(),cur=new T.Vector3()
for(let i=0;i<=1600;i++){
 const d=shot(i/20)
 assert(d.every(x=>Number.isFinite(x)&&x<.35))
 assert(d[0]<.021&&d[1]<.022)
 cur.fromBufferAttribute(coat,6237)
 if(i)maxJump=Math.max(maxJump,cur.distanceTo(prev))
 prev.copy(cur)
 assert(cur.distanceTo(new T.Vector3().fromBufferAttribute(gold,0))<.00001)
 assert(len(coat,6237+6*41)===0)
 assert(len(coat,4000)===0)
}
const at=t=>{play(t);return new T.Vector3().fromBufferAttribute(coat,6237)}
const mid=at(64.125)
assert(mid.distanceTo(at(64.1).lerp(at(64.15),.5))<1e-6)
assert.deepEqual(shot(64.11),pulse)
play(-1)
for(const b of [hot,cold,gold,coat,jacket,loose])assert(b.array.every(x=>x===0))
for(const m of [ice,red])m.scene.traverse(o=>{
 if(!o.geometry?.attributes.weave57)return
 const shader={uniforms:{},vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader}
 o.material.onBeforeCompile(shader,{})
 assert.equal(shader.vertexShader.split('attribute vec4 weave57;').length,2)
})
console.log('Peak trim step',maxJump)
