import assert from 'node:assert/strict'
import {chill,fists} from './guard.js'
import {rideTime,punchHit} from './phase.js'
import * as T from 'three'
const p=new T.Vector3(),d=p.clone(),v=p.clone()
for(const [i,shot] of fists.entries()){
 shot.sample(shot.start,p,d,v)
 assert.ok(p.y>16&&p.distanceTo(shot.origin)<1e-7)
 for(let j=0;j<=100;j++){
  shot.sample(shot.start+(shot.end-shot.start)*j/100,p,d,v)
  assert.ok(v.y<0&&Math.abs(d.length()-1)<1e-7)
 }
 assert.ok(p.distanceTo(new T.Vector3(...chill[i].slice(1)))<1e-6)
}
assert.ok(Math.abs(rideTime(18.916)-punchHit)<.001)
for(const [audio,scene] of [[32.09,25.09],[36.04,29.04],[43.15,36.15],[44.5,37.5],[53.35,46.35],[56.8,49.8]]){
 assert.ok(Math.abs(rideTime(audio)-scene)<.001)
}
