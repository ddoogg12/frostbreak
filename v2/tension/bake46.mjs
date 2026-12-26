import {simulate} from './bake44.mjs'
import fs from 'node:fs'
const clips={}
for(const mode of ['upper','slam']){
 const sim=simulate(mode==='upper',mode)
 console.log(mode,sim.contact,sim.peak,sim.self,sim.cross,sim.maxGap)
 console.log(sim.frames.filter((_,i)=>i%10===0).map(f=>f.slice(0,3)))
 delete sim.counter
 clips[mode]=sim
}
fs.writeFileSync('flight46.json',JSON.stringify(clips))
