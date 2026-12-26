import {Vector3,Vector4} from 'three'

// Actor clock, after impact retiming. The second coordinate chooses the contact anchor.
const hits=[[53.03,0],[54.22,1],[55.38,2],[57.03,0],[60.37,2],[60.93,2],[61.49,2],[65.23,1],[71.18,0],[72.04,0]]
const panels=['windCape','Chest_part_33','Chest_part_42','Chest_part_69','SleeveL','SleeveR','Sleeve_foldL','Sleeve_foldR']
const light=`
uniform vec3 frost58, lava58, strike58;
uniform vec4 power58;
float bounce58(vec3 ray,vec3 n){
 float r2=dot(ray,ray);
 return (.24+.76*max(0.,dot(ray,n)*inversesqrt(.001+r2)))/(1.+3.6*r2);
}
`
const shade=`
// Reconstruct fabric orientation after skinning and both cloth bakes.
vec3 dx58=dFdx(vViewPosition), dy58=dFdy(vViewPosition);
if(power58.x>0.){
 vec3 g58=cross(dx58,dy58);
 g58*=inversesqrt(max(dot(g58,g58),1.e-24));
 vec3 n58=normalize(normal+.48*g58);
 vec3 key58=mat3(viewMatrix)*normalize(vec3(-.54,.84,.32));
 float fold58=clamp(dot(g58-normal,key58),-.56,.48);
 vec3 a58=(viewMatrix*vec4(frost58,1.)).xyz+vViewPosition;
 vec3 b58=(viewMatrix*vec4(lava58,1.)).xyz+vViewPosition;
 vec3 h58=(viewMatrix*vec4(strike58,1.)).xyz+vViewPosition;
 float d58=length(h58);
 float wave58=1.-smoothstep(.05,.46,abs(d58-power58.y));
 vec3 fill58=vec3(.08,.57,1.)*bounce58(a58,n58)+vec3(1.,.16,.028)*bounce58(b58,n58);
 vec3 pulse58=power58.z*(.48*wave58+1.7*bounce58(h58,n58))*vec3(1.,.79,.58);
 vec3 cloth58=outgoingLight*(.92+.47*fold58);
 cloth58+= (.21+.54*diffuseColor.rgb)*(power58.w*fill58+pulse58);
 outgoingLight=mix(outgoingLight,cloth58,power58.x);
}
#include <opaque_fragment>`
export function fabric58(ice,red){
 const cold=new Vector3(),hot=new Vector3(),hit=new Vector3(),power=new Vector4(0,0,0,0)
 const skull=red.getObjectByName('Skull')
 const materials=new Set()
 for(const [root,names] of [[ice,panels],[red,['Coat','Fabric']]]){
  for(const name of names){
   const m=root.getObjectByName(name).material
   if(materials.has(m))continue
   materials.add(m)
   const prior=m.onBeforeCompile,tag=m.customProgramCacheKey()
   m.customProgramCacheKey=()=>tag+'-fabric58'
   m.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer)
    Object.assign(shader.uniforms,{frost58:{value:cold},lava58:{value:hot},strike58:{value:hit},power58:{value:power}})
    shader.fragmentShader=light+shader.fragmentShader.replace('#include <opaque_fragment>',shade)
   }
  }
 }
 return (t,a,b,soft)=>{
  power.set(0,0,0,0)
  if(t<=52.22||t>=72.8)return
  cold.copy(a);hot.copy(b)
  let age=1,anchor=0
  for(const [time,target] of hits)if(t>=time){age=t-time;anchor=target}
  if(anchor===1)skull.getWorldPosition(hit)
  else if(anchor===2)hit.copy(hot)
  else hit.lerpVectors(cold,hot,.5)
  const k=soft?.48:1
  power.set(Math.min(1,(t-52.22)*4,(72.8-t)*4),age*6.8,k*Math.exp(-age*6.6),k*.95)
 }
}
