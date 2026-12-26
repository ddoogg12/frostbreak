import * as T from 'three'
import fs from 'node:fs'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
globalThis.self=globalThis;globalThis.createImageBitmap=async()=>({width:1,height:1})
const get=async file=>{const b=fs.readFileSync(file);return (await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),''))}
const ice=await get('../assets/Kuzan.glb'),red=await get('Caldera.glb')
const map=JSON.parse(fs.readFileSync('profiles52.json'))
for(const [name,{scene,animations}] of [['Kuzan',ice],['Akainu',red]]){
 const bones=Object.values(map[name].bones).map(n=>scene.getObjectByName(n.replace('.','')))
 const mx=new T.AnimationMixer(scene)
 for(const a of animations)mx.clipAction(a).play()
 const sample=()=>{scene.updateMatrixWorld(true);return bones.map(b=>[...b.getWorldPosition(new T.Vector3()).toArray(),...b.getWorldQuaternion(new T.Quaternion()).toArray(),...b.position.toArray(),...b.quaternion.toArray()])}
 const rest=sample(),frames=[]
 for(let i=0;i<=450;i++){
 mx.setTime(Math.min(14.999,i/30+(name==='Kuzan'?1/30:0))+(name==='Kuzan'?0:5))
 frames.push(sample())
 }
 if(name==='Akainu')frames[0]=frames[1]
 fs.writeFileSync(name+'52.json',JSON.stringify({names:bones.map(b=>b.name),rest,frames,parents:bones.map(b=>bones.indexOf(b.parent))}))
}
