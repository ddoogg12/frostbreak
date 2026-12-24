import * as T from 'three'
const S=T.MathUtils.smoothstep
export function rebirth(layer,model){
 const seen=new Set(),state={value:new T.Vector2()}
 model.traverse(o=>{
  if(!o.isMesh||/^(FX_|FrostSkin)/.test(o.name))return
  for(const m of [].concat(o.material)){
   if(seen.has(m)||!m.isMeshStandardMaterial&&!m.isMeshBasicMaterial&&!m.isMeshToonMaterial)continue
   seen.add(m)
   const compile=m.onBeforeCompile,key=m.customProgramCacheKey()
   m.customProgramCacheKey=()=>key+'-rebuild28'
   m.onBeforeCompile=function(s,r){
    compile.call(this,s,r);s.uniforms.rebuild=state
    s.vertexShader='varying vec3 rPoint;\n'+s.vertexShader.replace('#include <project_vertex>','rPoint=(modelMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>')
    s.fragmentShader='varying vec3 rPoint;uniform vec2 rebuild;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     if(rebuild.x>0.){
      vec3 cell=floor(rPoint*vec3(12.,9.,14.));
      float seed=fract(sin(dot(cell,vec3(74.3,91.7,37.1)))*472.36);
      float rim=abs(rPoint.y+seed*.19-rebuild.y);
      if(rPoint.y+seed*.19>rebuild.y)discard;
      vec3 frost=mix(vec3(.024,.23,.44),vec3(.44,.92,1.32),seed);
      outgoingLight=mix(outgoingLight,.38*outgoingLight+frost+vec3(.43,.85,1.)*(1.-smoothstep(.0,.19,rim)),rebuild.x);
     }
     #include <opaque_fragment>`)
   }
  }
 })
 const o=new T.Object3D(),mat=new T.MeshStandardMaterial({color:0xbcefff,emissive:0x206497,roughness:.17,metalness:.28,flatShading:true})
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(),mat,144)
 const g=model.getObjectByName('FX_Partisan0').geometry.clone()
 g.computeBoundingBox();const size=g.boundingBox.getSize(new T.Vector3())
 g.center();g.scale(.14/size.x,.14/size.y,1.22/size.z)
 const spears=new T.InstancedMesh(g,mat,5)
 layer.add(shards,spears);shards.frustumCulled=spears.frustumCulled=false
 const v=new T.Vector3(),z=new T.Vector3(0,0,1),end=new T.Vector3()
 return (t,hand)=>{
  const rise=S(t,21.81,23.45),ice=S(t,21.39,21.94)-S(t,23.42,24.1)
  state.value.set(ice,3-2.85*(S(t,21.39,21.96)-rise))
  shards.visible=t>20.04&&t<25.9;spears.visible=t>23.56&&t<25.14
  if(!shards.visible)return
  for(let i=0;i<144;i++){
   const k=i*2.4,h=i/144,a=k+t*(2.3+h),f=Math.sin(i*53)**2
   const dt=Math.max(0,t-20.04),r=(.4+1.14*f)*(1-rise)*S(dt,0,.64)
   let scale=(.044+.079*f)*(.11+.89*S(t,21.36,22.13))*S(dt,0,.15)*(1-S(t,22.34+h,22.91+h))
   o.position.set(2.32-.94*S(dt,0,1.2)+r*Math.cos(a),.08+2*h*(1-.83*S(dt,.21,1.16)+.83*rise)+r*.3*Math.sin(a),.58+r*Math.sin(a))
   if(t>24.48){
    const d=Math.max(0,t-24.54-h*.32)
    o.position.set(-1.08+Math.cos(k)*d*3,1.46+d*(f*4-1-5*d),.24+Math.sin(k)*d*4)
    scale=(.035+.052*f)*S(d,0,.05)*(1-S(d,.36,.96))
   }
   o.rotation.set(k+t*4,a,.4*Math.sin(k+t));o.scale.set(scale*.61,scale*1.94,scale)
   o.updateMatrix();shards.setMatrixAt(i,o.matrix)
  }
  shards.instanceMatrix.needsUpdate=true
  if(!spears.visible)return
  for(let i=0;i<5;i++){
   const a=i*2.51,u=t-23.56-i*.078,travel=S(u,.54,.98),scale=S(u,0,.43)*(1-S(u,.98,1.21))
   end.set(-1.08,1.44+.17*Math.cos(a),.2+.16*Math.sin(a))
   v.set(hand.x-.4,hand.y+.49*Math.cos(a),hand.z+.48*Math.sin(a))
   o.position.copy(v).lerp(end,travel);o.quaternion.setFromUnitVectors(z,end.sub(v).normalize())
   o.scale.setScalar(scale);o.updateMatrix();spears.setMatrixAt(i,o.matrix)
  }
  spears.instanceMatrix.needsUpdate=true
 }
}
