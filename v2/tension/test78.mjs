import assert from 'node:assert/strict'
import {BufferGeometry,BufferAttribute} from 'three'
import data from './impact78.json' with {type:'json'}
import {surfaces78,accents78} from './impact78.js'
import {shots74} from './director74.js'
import {tempo75} from './tempo75.js'
import {battle65} from './combat65.js'
const skin=surfaces78()
for(const [name,[n,group]] of Object.entries(data.meshes)){
 const g=new BufferGeometry()
 g.setAttribute('position',new BufferAttribute(new Float32Array(3*n),3))
 assert.equal(skin.bind(name,g),skin.waves[group])
 assert(g.attributes.impact78.array.some(x=>x!==0))
}
const hit={t:0,force:1,zone:'jaw'}
const peaks=[2,4,5,8,10,15]
for(let i=0;i<6;i++){
 const c=data.curves[i]
 assert.equal(c.indexOf(Math.max(...c)),peaks[i])
 assert(c[0]===0&&c[48]===0&&Math.min(...c)<0)
}
skin.apply(hit,2/60);assert.equal(skin.waves[0].x,1)
skin.apply({...hit,force:0},2/60);assert(skin.waves.every(v=>v.length()===0))
skin.apply(hit,1);assert(skin.waves.every(v=>v.length()===0))
let count=0,zoom=0
for(let i=0;i<=100;i++){
 const log=battle65(i===0?171:i*17097).advance(80).log,shots=shots74(log)
 const base=tempo75(shots),clock=accents78(log,shots)
 let last=-1
 for(let f=0;f<=9600;f++){
  const {time,rate,hush}=clock(base(f/120).time)
  assert(time>last&&rate>0&&hush>=0&&hush<=1)
  last=time
 }
 assert.equal(last,80)
 for(const e of log){
  if(!e.force)continue
  const p=clock(e.t)
  if(p.beat?.t!==e.t)continue
  assert.equal(p.time,e.t);assert(p.rate<.10)
  if(p.close>.99)zoom++
  count++
  assert.equal(clock(e.t-.066).hush,1)
 }
}
console.log(count,zoom)
assert(count>0&&zoom>0)
