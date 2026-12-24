import assert from 'node:assert/strict'
import {PerspectiveCamera,Vector3} from 'three'
import {flight} from './front.js'
import {rally,blows,exchange,elevation} from './rise40.js'
for(const t of blows){
 assert.equal(exchange(t),1.8)
 assert.equal(exchange(t,true),1.8)
 assert.ok(elevation(t)>47.4)
}
for(const soft of [false,true])for(const aspect of [390/844,16/9]){
 const c=new PerspectiveCamera(60,aspect,.033,640),v=new Vector3()
 let passes=0,last=1
 for(let k=52*120;k<=59*120;k++){
  const t=k/120
  flight(t,c,soft);c.updateMatrixWorld()
  if((c.position.z-58)*last<0){passes++;assert.ok(Math.abs(c.position.x-.5)<.2)}
  last=Math.sign(c.position.z-58)||last
  if(blows.some(b=>Math.abs(t-b)<.065)){
   v.set(rally(t).x,elevation(t)+1.54,58.28).project(c)
   assert.ok(Math.abs(v.x)<.5&&Math.abs(v.y)<.5&&v.z<1)
  }
 }
 assert.equal(passes,soft?0:2)
}
