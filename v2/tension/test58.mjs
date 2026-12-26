import assert from 'node:assert/strict'
import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
import {fabric58} from './fabric58.js'
const update=fabric58(ice.scene,red.scene)
const shader={fragmentShader:T.ShaderLib.standard.fragmentShader,uniforms:{}}
red.scene.getObjectByName('Fabric').material.onBeforeCompile(shader)
assert.equal(shader.fragmentShader.split('float bounce58').length,2)
assert.ok(shader.fragmentShader.includes('wave58='))
const u=shader.uniforms,a=new T.Vector3(1,0,0),b=new T.Vector3(3,0,0)
update(57.03,a,b,false)
assert.equal(u.strike58.value.x,2)
assert.equal(u.power58.value.z,1)
update(57.23,a,b,false)
assert.ok(u.power58.value.y>1&&u.power58.value.z<.4)
update(65.23,a,b,true)
assert.ok(u.strike58.value.equals(red.scene.getObjectByName('Skull').getWorldPosition(new T.Vector3())))
assert.equal(u.power58.value.z,.48)
update(-1)
assert.equal(u.power58.value.x,0)
update(55.38,a,b,false)
assert.ok(u.strike58.value.equals(b))
