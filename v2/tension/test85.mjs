import assert from 'node:assert/strict'
import {director85,path85,duration85} from './director85.js'
import {skills65} from './combat65.js'
const routes=new Set()
for(let i=0;i<100;i++){
 const s=director85(i*17097)
 routes.add(s.events.map(e=>e.name).join())
 assert.deepEqual(s.events.filter(e=>e.type==='clash').map(e=>e.t),[19.4,44.12])
 for(const e of s.events)if(e.type==='cast'){
  assert(skills65[e.name])
  assert(e.t<e.launch&&e.launch<e.at)
 }
 for(const t of [19.4,44.12]){
  const {agents,previous}=s.advance(t)
  assert.equal(previous.t,t)
  assert(agents.every(a=>a.move.at===t&&a.hit))
 }
 assert(s.advance(24).agents.every(a=>!a.move))
 assert.equal(s.advance(0).log.length,0)
}
assert(routes.size>=6)
let last=path85(0,[]),speed=0
for(let f=1;f<=duration85*120;f++){
 const t=f/120,p=path85(t,[])
 assert(p.slice(1).every(Number.isFinite))
 const v=Math.hypot(p[1]-last[1],p[2]-last[2],p[3]-last[3])*120
 assert(v<45)
 speed=Math.max(speed,v)
 if(p[3]<=34&&p[3]>=22&&t<25)assert(Math.abs(p[1])<1.4&&p[2]>2.45&&p[2]<5.6)
 if(t>25&&t<29.5)assert(p[2]<-1.12)
 if(t>30&&t<34&&p[3]>22&&p[3]<34)assert(p[1]>23.6)
 last=p
}
console.log(routes.size,'variations, two clashes, gun deck and surfacing, max speed',speed)
