import assert from 'node:assert/strict'
import * as T from 'three'
import {crosswind,chill,strikes,guard} from './guard.js'
const obj=new T.Object3D(),glow=new T.PointLight()
const ring={material:{}},meteor={},spear={},chip={},cloud={},trace={},bolt={}
const counts=new Map(),freeze=[]
function put(m,x,y,z,c){
 assert.ok([x,y,z,...obj.position.toArray()].every(Number.isFinite))
 counts.set(m,(counts.get(m)||0)+1)
 if(m===meteor)freeze.push(c.r)
}
const show=crosswind({obj,put,spear,meteor,chip,cloud,trace,ring,bolt,glow})
const cold=new T.Vector3(1.3,2,0),hot=new T.Vector3(-.4,1.8,.36)
function frame(t){counts.clear();freeze.length=0;show(t,cold,hot,false)}
for(let i=0;i<3;i++){
 const t=strikes[i],pose=guard(t)
 frame(t+.02)
 if(i===1){assert.ok(pose.z< -1&&pose.y>.35);assert.ok(!counts.has(bolt))}
 else{assert.ok(pose.drive>.98&&counts.has(bolt)&&counts.has(meteor))}
 frame(chill[i][0]+.07)
 assert.ok(freeze.some(f=>f>.99))
 assert.ok(counts.get(chip)>=272)
}
for(let i=24*120;i<35*120;i++){
 frame(i/120)
 for(const [m,limit] of [[ring,9],[bolt,144],[meteor,3],[spear,12],[cloud,48],[trace,18],[chip,600]])assert.ok((counts.get(m)||0)<=limit)
}
