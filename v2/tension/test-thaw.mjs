import * as T from 'three'
import {eruption} from './eruption.js'
import {readFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
import assert from 'node:assert/strict'
const load=name=>Uint8Array.from(gunzipSync(readFileSync(new URL(name,import.meta.url)))).buffer
const ice=load('thaw.gz'),steam=load('boiloff.gz'),group=new T.Group()
const play=eruption(group,ice,steam)
const [fog,root,spray]=group.children,geo=root.children[0].geometry
const {position,melt}=geo.attributes
assert.equal(ice.byteLength,33*position.count)
assert.equal(steam.byteLength,14*52**3)
const data=new Uint8Array(ice)
for(let j=position.count;j<data.length;j++)assert.ok(data[j]>=data[j-position.count])
play(true,-.2,true)
assert.equal(melt.array.some(Boolean),false)
play(true,.57,true)
assert.ok(fog.visible&&spray.visible&&spray.count>0&&spray.count<=156)
assert.ok(melt.array.some(x=>x>.08)&&melt.array.some(x=>x===0))
const saved=position.array.slice()
const control=new T.Group()
const cold=eruption(control,new ArrayBuffer(ice.byteLength),steam)
cold(true,.57,true)
const intact=control.children[1].children[0].geometry.attributes.position
assert.ok(saved.some((x,i)=>Math.abs(x-intact.array[i])>.02))
play(true,2.1,true);assert.ok(!fog.visible&&!spray.visible)
play(true,.57,true);assert.deepEqual(position.array,saved)
play(false,0);assert.ok(group.children.every(m=>!m.visible))
console.log('Melt magnitude, vapor, debris, rewind and cleanup OK')
