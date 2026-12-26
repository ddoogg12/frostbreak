import {BufferAttribute,DynamicDrawUsage,MathUtils,Vector3} from 'three'
import cache from './cape56.json' with {type:'json'}
const stride=19*13*3
async function decode(s){
 const raw=atob(s),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 const packed=new Uint8Array(await new Response(stream).arrayBuffer())
 const values=new Int16Array(2401*stride)
 let k=0
 for(let i=0;i<values.length;i++){
  let v=packed[k++]
  if(v&128)v=(v&127)|(packed[k++]<<7)
  values[i]=(i<stride?0:values[i-stride])+((v>>>1)^-(v&1))
 }
 if(k!==packed.length)throw Error('Invalid cloth data')
 return values
}
function bind(actor,red,frames){
 const o=actor.getObjectByName(red?'Coat':'windCape'),g=o.geometry,m=o.material
 const start=red?3178:0,rows=red?31:23,count=rows*73
 const chest=o.skeleton.bones.indexOf(actor.getObjectByName(red?'Torso':'Chest'))
 if(chest<0||g.attributes.position.count!==(red?7090:1679))throw Error('Mantle rig mismatch')
 const attr=size=>new BufferAttribute(new Float32Array(g.attributes.position.count*size),size).setUsage(DynamicDrawUsage)
 const pos=attr(4),norm=attr(3),enabled={value:0}
 g.setAttribute('clothPos56',pos);g.setAttribute('clothNorm56',norm)
 const old=m.onBeforeCompile,tag=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>tag+'-cloth56'
 m.onBeforeCompile=function(s,r){
  old.call(this,s,r)
  s.uniforms.cloth56=enabled
  s.vertexShader='attribute vec4 clothPos56;attribute vec3 clothNorm56;uniform float cloth56;\n'+s.vertexShader
   .replace('#include <skinnormal_vertex>',`#include <skinnormal_vertex>
    float weight56=clothPos56.w*cloth56;
    mat4 chest56=bindMatrixInverse*getBoneMatrix(${chest}.0)*bindMatrix;
    objectNormal=mix(objectNormal,mat3(chest56)*clothNorm56,weight56);`)
   .replace('#include <displacementmap_vertex>',`
    transformed=mix(transformed,(chest56*vec4(clothPos56.xyz,1.)).xyz,weight56);
    #include <displacementmap_vertex>`)
 }
 const grid=new Float32Array(stride),dx=new Vector3(),dy=new Vector3(),tmp=new Vector3()
 // The actual garment has 73 columns. Preserve the shoulder seam and original collar.
 const map=[]
 for(let r=0;r<rows;r++)for(let c=0;c<73;c++){
  const depth=red?r/(rows-1):1-r/(rows-1)
  const x=c*.25,y=depth*12,i=Math.min(17,Math.floor(x)),j=Math.min(11,Math.floor(y))
  map.push([3*(j*19+i),x-i,y-j])
  pos.setW(start+map.length-1,MathUtils.smoothstep(depth,0,.16))
 }
 let last=-1
 return t=>{
  enabled.value=t>=0?1:0
  if(t<0||last===t)return
  last=t
  const phase=MathUtils.clamp(t*30,0,2400),f=Math.min(2399,Math.floor(phase)),u=phase-f
  for(let i=0;i<stride;i++){
   const k=stride*f+i
   grid[i]=MathUtils.lerp(frames[k],frames[k+stride],u)*.001
  }
  const a=pos.array
  for(let l=0;l<count;l++){
   const [base,x,y]=map[l]
   for(let j=0;j<3;j++){
    const k=base+j
    a[4*(start+l)+j]=MathUtils.lerp(MathUtils.lerp(grid[k],grid[k+3],x),MathUtils.lerp(grid[k+57],grid[k+60],x),y)
   }
  }
  for(let l=0;l<count;l++){
   const k=4*(start+l)
   dx.fromArray(a,l%73===72?k:k+4).sub(tmp.fromArray(a,l%73===0?k:k-4))
   dy.fromArray(a,l>=count-73?k:k+292).sub(tmp.fromArray(a,l<73?k:k-292))
   dx.cross(dy).normalize().toArray(norm.array,3*(start+l))
  }
  for(const b of [pos,norm]){
   b.clearUpdateRanges();b.addUpdateRange(start*b.itemSize,count*b.itemSize);b.needsUpdate=true
  }
 }
}
export async function cloth56(ice,hot){
 const [a,b]=await Promise.all([decode(cache.iceRide56),decode(cache.redRide56)])
 const cold=bind(ice,false,a),red=bind(hot,true,b)
 return t=>{cold(t);red(t)}
}
