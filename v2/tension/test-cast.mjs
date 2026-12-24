import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import {unpackCast,castLiquid} from './cast.js'
import * as T from 'three'
const data=Uint8Array.from(gunzipSync(readFileSync(new URL('cast.gz',import.meta.url)))).buffer
const f=unpackCast(data)
for(const {v,index,vel} of f){
 assert.equal(v.length,vel.length)
 assert.ok(v.length>0&&index.length%3===0)
 assert.ok(index.every(i=>i<v.length/3))
}
function peak(i,axis){
 let max=-Infinity
 for(let j=axis;j<f[i].v.length;j+=3)max=Math.max(max,f[i].v[j])
 return max/(i<52?14000:4800)
}
assert.ok(peak(0,0)<-.4&&peak(40,0)>1&&peak(52+15,2)>3.5)
const root=new T.Group(),elbow=new T.Object3D(),fist=new T.Object3D()
elbow.name='ElbowR';elbow.position.x=-.5
const play=castLiquid(root,elbow,fist,data,Uint8Array.from(gunzipSync(readFileSync(new URL("crust.gz",import.meta.url)))).buffer)
const [arm,impact]=root.children
for(const t of [0,1.2,2.05,2.6,3.5,1.2,2.05]){
 play(true,t,true)
 assert.equal(arm.visible,t>.25&&t<2.29)
 assert.equal(impact.visible,t>1.992&&t<3.28)
 assert.ok(root.children[2].count<=119)
 for(const mesh of [arm,impact])if(mesh.visible)assert.ok(mesh.geometry.drawRange.count<=mesh.geometry.index.count)
}
play(false,2.05,false)
assert.ok(!arm.visible&&!impact.visible)
console.log('Liquid cache and timeline OK')
