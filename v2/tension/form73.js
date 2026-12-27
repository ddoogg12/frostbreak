import {surfaces78} from './impact78.js'
import {BufferAttribute,Vector2,MathUtils} from 'three'
import shapes from './form73.json' with {type:'json'}
const smooth=MathUtils.smoothstep,sat=x=>MathUtils.clamp(x,0,1)
function expand(str,count){
 const bytes=Uint8Array.from(atob(str),c=>c.charCodeAt(0))
 const values=new Int16Array(bytes.buffer),out=new Int16Array(count*3)
 for(let i=0;i<values.length;i+=4){
  const k=(values[i]&65535)*3
  if(k>=out.length)throw Error('V73 vertex outside mesh')
  out[k]=values[i+1];out[k+1]=values[i+2];out[k+2]=values[i+3]
 }
 return out
}
export function anatomy73(root,red,detail){
 const groups=[new Vector2(),new Vector2(),new Vector2(),new Vector2()]
 const seen=new Set(),skin=surfaces78()
 root.traverse(o=>{
  if(!o.isMesh||!Object.hasOwn(shapes,o.name))return
  const [count,base,load,release]=shapes[o.name],g=o.geometry,p=g.attributes.position
  if(p.count!==count)throw Error('V73 mesh mismatch '+o.name)
  const delta=expand(base,count)
  for(let i=0;i<count;i++)p.setXYZ(i,p.getX(i)+delta[3*i]/1e5,p.getY(i)+delta[3*i+1]/1e5,p.getZ(i)+delta[3*i+2]/1e5)
  p.needsUpdate=true
  if(!load&&!release)return
  const face=/^(Face|sculpted)$/.test(o.name)
  const id=face?0:/Sleeve|Hand|Lava/.test(o.name)?2:/Coat|Cape/.test(o.name)?3:1
  const wave=skin.bind(o.name,g)
  const m=o.material
  g.setAttribute('load73',new BufferAttribute(expand(load,count),3,true))
  g.setAttribute('fire73',new BufferAttribute(expand(release,count),3,true))
  if(seen.has(m))return
  seen.add(m)
  const old=m.onBeforeCompile,key=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>key+'-73-'+id+(wave?'-78':'')
  m.onBeforeCompile=function(shader,r){
   old.call(this,shader,r)
   shader.uniforms.flex73={value:groups[id]}
   shader.vertexShader='uniform vec2 flex73;attribute vec3 load73,fire73;\n'+shader.vertexShader.replace('#include <skinning_vertex>',`
    transformed+=.32767*(load73*flex73.x+fire73*flex73.y);
    #include <skinning_vertex>`)
   if(wave){
    shader.uniforms.wave78={value:wave}
    shader.vertexShader='uniform vec2 wave78;attribute vec4 impact78;\n'+shader.vertexShader.replace('#include <skinning_vertex>',`
     transformed+=.12*impact78.xyz*mix(wave78.x,wave78.y,impact78.w);
     #include <skinning_vertex>`)
   }
   shader.fragmentShader='uniform vec2 flex73;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 geom73=cross(dFdx(vViewPosition),dFdy(vViewPosition));
    geom73*=inversesqrt(max(dot(geom73,geom73),1.e-20));
    vec3 n73=normalize(normal+.22*geom73);
    vec3 view73=normalize(vViewPosition);
    float rim73=pow(1.-abs(dot(n73,view73)),3.);
    float fold73=clamp(dot(geom73-normal,vec3(.23,.75,.06)),-.42,.42);
    outgoingLight*=1.+fold73*(.1+.18*flex73.x);
    outgoingLight+=rim73*${face?'vec3(.124,.055,.03)':'vec3(.046,.072,.1)'}*(.53+.47*flex73.y);
    #include <opaque_fragment>`)
  }
 })
 function pose(t,load,fire,bruise=0){
  groups[0].set(sat(load+.38*bruise),sat(fire+.22*bruise))
  groups[1].set(sat(load+.065+.048*Math.sin(t*3.5)),sat(fire+.54*bruise))
  groups[2].set(sat(.71*load+.4*fire),sat(fire+.22*bruise))
  groups[3].set(0,sat(.18+.67*fire+.34*bruise+.12*Math.sin(6*t)))
 }
 function story(t){
  skin.apply(null,t)
  pose(t,detail.face.x,Math.abs(detail.cape.x)*.8+detail.face.w,detail.face.z)
 }
 return {pose,story,impact:skin.apply}
}
export function acting73(a,s,other,t,detail,form,red){
 const m=s.move,dt=m?t-m.launch:9,age=s.hit?t-s.hit.t:9
 const pulse=(t,a,b,c,d)=>smooth(t,a,b)-smooth(t,c,d)
 const load=m?smooth(t,m.start,m.launch)*(1-smooth(dt,0,.32)):0
 const fire=m?pulse(dt,-.11,.078,.17,.55)*(1-smooth(t,m.at,m.end)):0
 const hit=(s.hit?.force||0)*pulse(age,0,.06,.11,.34)
 const breath=.5+.5*Math.sin(t*3.35+s.phase)
 const exert=sat(load*.73+.5*fire+.29*a.hold+.26*hit)
 const blink=Math.max(hit*.91,pulse((t+s.phase)%4.37,2.35,2.41,2.44,2.53)*(1-exert))
 const effort=fire*(red?.87:.68)
 const compression=m?.name==='eruption'?pulse(t-m.at,-.19,-.025,.03,.19):0
 form.impact(s.hit,t)
 form.pose(t,load+.26*a.hold+.25*compression,Math.min(1,fire+.29*a.strike+.64*compression),hit)
 detail.face.set(.09+.53*exert,blink,.56*hit,.49*effort+.2*hit)
 const dy=other.face.y-a.face.y,dz=other.face.z-a.face.z
 detail.gaze.set(MathUtils.clamp(a.sign*(.19+.43*dz),-.8,.8),MathUtils.clamp(dy*.62,-.7,.7))
 detail.cape.set(.28*load+.34*fire,.42*fire+.13*Math.sin(t*5),.39*a.strike+.12*Math.sin(t*5-1))
 const jaw=.025+.03*breath+effort
 const face=a.faceMesh||a.actor.getObjectByName(red?'Face':'sculpted')
 const w=face.morphTargetInfluences
 if(red){
  w[0]=sat(.19+.73*exert);w[1]=sat(.1+.61*load+.36*hit);w[2]=sat(.18+.65*load+.49*fire)
  const bone=a.bones.Jaw
  if(bone){a.jawRest??=bone.quaternion.clone();bone.quaternion.copy(a.jawRest);bone.rotateZ(-.123*jaw)}
 }else{
  w[0]=jaw;w[1]=.1+.62*exert;w[2]=.21*effort;w[3]=.19*load;w[4]=.12*load
  for(const o of a.mouth73){
   const v=o.morphTargetInfluences
   v[0]=jaw;v[1]=.19*load;v[2]=.21*effort;v[3]=.26*load
  }
 }
}
