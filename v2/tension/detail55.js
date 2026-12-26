import {BufferAttribute,MathUtils,ShaderChunk,Vector4,Vector3,Vector2} from 'three'
import focus61 from './impact61.json' with {type:'json'}
import data from './detail55.json' with {type:'json'}
function bytes(s){
 const raw=atob(s),out=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i)
 return out.buffer
}
// Separate attributes preserve mixer-controlled lip sync and the existing GLB morph arrays.
function install(o,d,uniforms,face,uvEye){
 const g=o.geometry,m=o.material
 if(g.attributes.position.count!==d.count)throw Error('V55 mesh mismatch '+o.name)
 let declarations='',offset=''
 d.delta.forEach((text,j)=>{
  const a=new Int16Array(bytes(text)),v=new Int16Array(3*d.count)
  for(let i=0;i<a.length;i+=4){
   const n=a[i]*3
   v[n]=a[i+1];v[n+1]=a[i+2];v[n+2]=a[i+3]
  }
  g.setAttribute('shift55_'+j,new BufferAttribute(v,3,true))
  declarations+='attribute vec3 shift55_'+j+';\n'
  const weight=face?(j<4?'face55['+j+']':'gaze55['+(j-4)+']'):'cape55['+j+']'
  offset+='transformed+=shift55_'+j+'*'+weight+'*'+(face?'0.032767':'0.32767')+';\n'
 })
 const base=m.onBeforeCompile,tag=m.customProgramCacheKey()
 m.customProgramCacheKey=()=>tag+'-detail55-'+o.name
 m.onBeforeCompile=function(s,r){
  base.call(this,s,r)
  Object.assign(s.uniforms,uniforms)
  s.vertexShader=declarations+'uniform vec4 face55;uniform vec2 gaze55;uniform vec3 cape55;\n'+s.vertexShader.replace('#include <skinning_vertex>',offset+'#include <skinning_vertex>')
  if(uvEye){
   const map=ShaderChunk.map_fragment.replace('vMapUv','eye55')
   s.fragmentShader='uniform vec2 gaze55;uniform vec4 face55;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec2 eye55=vMapUv;
    vec2 delta55=vec2(abs(eye55.x-.5)-.139,eye55.y-.534);
    float region55=1.-smoothstep(.035,.102,length(delta55*vec2(.74,1.45)));
    eye55-=gaze55*vec2(.016,.009)*region55*(1.-face55.y);
    eye55.y+=clamp(delta55.y*1.32,-.035,.035)*region55*face55.y;
    `+map)
  }
 }
}
function bind(model,red){
 const d=red?data.Akainu:data.Kuzan,track=new Int16Array(bytes(d.stream))
 const face=new Vector4(),gaze=new Vector2(),cape=new Vector3()
 const uniforms={face55:{value:face},gaze55:{value:gaze},cape55:{value:cape}}
 for(const key of red?['Face','Coat']:['sculpted','windCape']){
  install(model.getObjectByName(key),d[key],uniforms,key==='Face'||key==='sculpted',key==='sculpted')
 }
 const {start,keys}=focus61[red?"Akainu":"Kuzan"].focus
 function sample(t){
  const f=MathUtils.clamp((t-51)*60,0,1320),k=Math.min(1319,Math.floor(f)),u=f-k
  for(let i=0;i<9;i++){
   const n=k*9+i,x=MathUtils.lerp(track[n],track[n+9],u)/32000
   if(i<4)face.setComponent(i,x)
   else if(i<6)gaze.setComponent(i-4,x)
   else cape.setComponent(i-6,x)
  }
  const a=keys[k-start],b=keys[k+1-start]
  if(a&&b){
   const w=MathUtils.lerp(a[2],b[2],u)
   if(w>0){
    face.y*=1-w
    gaze.x=MathUtils.lerp(gaze.x,MathUtils.lerp(a[0],b[0],u),w)
    gaze.y=MathUtils.lerp(gaze.y,MathUtils.lerp(a[1],b[1],u),w)
   }
  }
 }
 return {sample,face,gaze,cape}
}
export function detail55(ice,red){
 const cold=bind(ice,false),hot=bind(red,true)
 const S=MathUtils.smoothstep
 const coldCue=[2.14,6.56,12.04],hotCue=[1.77,6.85,11.31]
 const duelIce=[7.04,24.54,26.99,28.42,30.88,33.17,38.29,46.35,50.32]
 const duelFire=[11.54,17.774,26.99,28.42,30.88,32.12,43.16,46.35,50.32]
 function early(rig,t,cues,red,hit){
  let brace=.14,air=0
  for(const h of cues){
   const u=t-h
   brace+=.69*(S(u,-.67,-.075)-S(u,.04,.46))
   air+=S(u,-.14,.15)-S(u,.22,.68)
  }
  const age=t-hit
  const fade=(1-S(t,50.56,51))*S(t,0,.2)
  const close=S(age,-.01,.057)-S(age,.13,.27)
  rig.face.set(Math.min(1,brace)*fade,close*fade,0,.46*close*fade)
  rig.gaze.set((red?1:-1)*.27,Math.sin(2*t)*.12-.16).multiplyScalar(fade*(1-close))
  rig.cape.set(.31*air,.22*air+.11*Math.sin(6*t),.15*air+.19*Math.sin(6*t-1.3)).multiplyScalar(fade)
 }
 return {cold,hot,apply(t,duel=true){
  if(t>=51){cold.sample(t);hot.sample(t);return}
  early(cold,t,duel?duelIce:coldCue,false,duel?17.774:-1)
  early(hot,t,duel?duelFire:hotCue,true,duel?7.4:-1)
 }}
}
