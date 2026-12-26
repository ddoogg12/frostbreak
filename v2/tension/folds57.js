import {BufferAttribute,DynamicDrawUsage,MathUtils} from 'three'
import cache from './folds57.json' with {type:'json'}
const stride=970,S=MathUtils.smoothstep,lerp=MathUtils.lerp
async function decode(src){
 const raw=atob(src),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 const out=new Int8Array(await new Response(stream).arrayBuffer())
 if(out.length!==1601*stride)throw Error('Invalid garment cache')
 for(let i=stride;i<out.length;i++)out[i]+=out[i-stride]
 return out
}
function tailor(model,red,frames){
 const installed=new Set(),pieces=[],bindings=[],sample=new Float32Array(stride)
 function piece(name){
  const o=model.getObjectByName(name),g=o.geometry,m=o.material
  const attr=new BufferAttribute(new Float32Array(4*g.attributes.position.count),4).setUsage(DynamicDrawUsage)
  g.setAttribute('weave57',attr)
  const part={attr,p:g.attributes.position,min:Infinity,max:0}
  pieces.push(part)
  if(installed.has(m))return part
  installed.add(m)
  const base=m.onBeforeCompile,tag=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>tag+'-weave57'
  m.onBeforeCompile=function(s,r){
   base.call(this,s,r)
   s.vertexShader='attribute vec4 weave57;\n'+s.vertexShader
    .replace('#include <skinnormal_vertex>',`objectNormal=normalize(objectNormal+weave57.w*vec3(${red?'-1.,0.,0.':'0.,1.,0.'}));
      #include <skinnormal_vertex>`)
    .replace('#include <skinning_vertex>','transformed+=weave57.xyz;\n#include <skinning_vertex>')
  }
  return part
 }
 function map(part,i,type,v,angle,gain,x=0,y=0,z=0){
  if(gain<.0001)return
  const arm=type<2,rows=arm?16:6,step=arm?1:3,depth=MathUtils.clamp(v,0,1)*rows
  const u=(angle/(Math.PI*2)+1)*10%10,c=Math.floor(u),r=Math.min(rows-1,Math.floor(depth))
  const offset=arm?type*170:340+(type-2)*210
  const k=offset+step*(r*10+c),l=k+(c===9?-9:1)*step
  part.min=Math.min(part.min,i);part.max=Math.max(part.max,i)
  bindings.push({a:part.attr.array,i:i*4,arm,k,l,b:u-c,d:depth-r,gain,x,y,z})
 }
 function sleeve(part,side,start,end){
  const p=part.p
  for(let i=start;i<end;i++){
   const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i)
   const d=red?X/.734:(1.715-Y)/.59
   const t=Math.min(1,d*2),s=Math.max(0,2*d-1)
   const elbow=side?.36:.32
   const x=red?-(Z+(side?-.314:.314)):X-(side?-1:1)*(.266+(elbow-.266)*t+(.313-elbow)*s)
   const y=red?Y-1.61:Z-(.05-.027*t+.117*s)
   const h=Math.max(.018,Math.hypot(x,y))
   const w=S(d,0,.21)*(1-S(d,.84,1))*(red&&side?1-S(d,.41,.55):1)
   map(part,i,side,d,Math.atan2(y,x),w*(red?1.15:.94)/6250,red?0:x/h,red?y/h:0,red?-x/h:y/h)
  }
 }
 function loose(part,side,start,end){
  const p=part.p
  for(let i=start;i<end;i++){
   const k=i-start,row=Math.floor(k/(red?41:49)),v=1-row/(red?6:5)
   // The two decorative cuff rings share the same trajectory as the last panel.
   map(part,i,2+side,v,Math.PI*2*(k%(red?41:49))/(red?40:48),S(v,0,.48)/500)
  }
 }
 function trim(part,side,start,end){
  for(let i=start;i<end;i++)map(part,i,2+side,1,0,1/500)
 }
 function jacket(part,end){
  const p=part.p
  for(let i=0;i<end;i++){
   const v=((red?1.27:1.47)-p.getY(i))/.32
   const across=red?-p.getZ(i):p.getX(i),depth=red?-p.getX(i):-p.getZ(i)
   // Keep the front placket and its buttons in place.
   const w=S(v,0,.83)*(.15+.85*S(Math.abs(across),.08,.186))
   map(part,i,4,v,Math.atan2(depth/.68,across),w/2000)
  }
 }
 if(red){
  const suit=piece('Fabric'),coat=piece('Coat'),gold=piece('Gilt')
  sleeve(suit,0,15945,17265);sleeve(suit,1,13919,14579);jacket(suit,451)
  loose(coat,0,6657,6944);loose(coat,1,6237,6524)
  trim(gold,0,1611,2055);trim(gold,1,0,444)
 }else{
  jacket(piece('Chest_part_33'),343)
  for(let j=0;j<2;j++){
   const k=j?'R':'L',n=j?42:69
   sleeve(piece('Sleeve'+k),j,0,434)
   sleeve(piece('Sleeve_fold'+k),j,0,423)
   loose(piece('Chest_part_'+n),j,0,294)
   for(let r=1;r<4;r++){
    const stripe=piece('Chest_part_'+(n+r))
    trim(stripe,j,0,stripe.p.count)
   }
  }
 }
 let last=-1
 function read(k,l,b,d){
  return lerp(lerp(sample[k],sample[l],b),lerp(sample[k+30],sample[l+30],b),d)
 }
 return time=>{
  if(last===time)return
  last=time
  if(time<0){for(const part of pieces)part.attr.array.fill(0)}
  else{
   const f=MathUtils.clamp(time*20,0,1600),k=Math.min(1599,Math.floor(f)),a=f-k
   for(let i=0;i<stride;i++)sample[i]=lerp(frames[k*stride+i],frames[(k+1)*stride+i],a)
   for(let j=0;j<bindings.length;j++){
    const {a:v,i,arm,k,l,b,d,gain,x,y,z}=bindings[j]
    if(arm){
     const top=lerp(sample[k],sample[l],b),bottom=lerp(sample[k+10],sample[l+10],b)
     const disp=gain*lerp(top,bottom,d)
     v[i]=x*disp;v[i+1]=y*disp;v[i+2]=z*disp
     v[i+3]=MathUtils.clamp((bottom-top)*gain*(red?21:26),-.46,.46)
    }else{
     const across=read(k,l,b,d)*gain,back=read(k+1,l+1,b,d)*gain
     v[i]=red?-back:across;v[i+1]=read(k+2,l+2,b,d)*gain;v[i+2]=red?-across:-back
    }
   }
  }
  for(const {attr,min,max} of pieces){
   attr.clearUpdateRanges();attr.addUpdateRange(min*4,(max-min+1)*4);attr.needsUpdate=true
  }
 }
}
export async function folds57(ice,red){
 const [cold,hot]=await Promise.all([decode(cache.frost),decode(cache.fire)])
 const a=tailor(ice,false,cold),b=tailor(red,true,hot)
 return time=>{a(time);b(time)}
}
