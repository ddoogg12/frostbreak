import * as T from 'three'

// Separate materials preserve the original story's animation uniforms.
export function visuals72(scene,water,rider){
 const glacial=new T.Vector4(),lava=new T.Vector4()
 for(const [i,m] of water.children.entries()){
  const old=m.material
  if(!old?.isShaderMaterial)continue
  const mat=m.material=old.clone()
  mat.uniforms={...old.uniforms,cold72:{value:glacial},hot72:{value:lava}}
  mat.fragmentShader='uniform vec4 hot72,cold72;\n'+old.fragmentShader
  if(i===0)mat.fragmentShader=mat.fragmentShader.replace('gl_FragColor=vec4(col,1.);',`
   col*=mix(vec3(.86,.93,.98),vec3(.46,.65,.87),smoothstep(.08,.55,h));
   col+=vec3(1.,.58,.29)*pow(sun,24.)*.38;
   gl_FragColor=vec4(col,1.);`)
  if(i===1)mat.fragmentShader=mat.fragmentShader.replace('gl_FragColor=vec4(mix(c,',`
   vec3 N=normalize(cross(dFdx(w),dFdy(w)));
   vec3 V=normalize(cameraPosition-w);
   float edge=pow(1.-abs(dot(V,N)),4.);
   c=mix(c*vec3(.62,.78,.92),vec3(.54,.76,.96),edge*.52);
   vec2 drift=vec2(a-.5,b-.5)*1.6;
   vec2 r=(w.xz-cameraPosition.xz)*vec2(1.,.65);
   vec2 hc=(hot72.xz-cameraPosition.xz)*vec2(1.,.65);
   vec2 ic=(cold72.xz-cameraPosition.xz)*vec2(1.,.65);
   c+=(.24+glint+1.6*a*a)*(
      vec3(1.,.19,.026)*hot72.w*exp(-length(r-hc+drift)*.57)
     +vec3(.03,.62,1.)*cold72.w*exp(-length(r-ic+drift)*.54));
   gl_FragColor=vec4(mix(c,`)
  if(i>1)mat.fragmentShader=mat.fragmentShader.replace('col=mix(col,ice,freeze);',`
   float rim=pow(1.-abs(dot(N,normalize(cameraPosition-w))),3.);
   ice*=vec3(.43,.64,.83);
   ice+=vec3(.35,.79,1.)*(rim*.53+.46*pow(r,4.));
   col=mix(col,ice,freeze);`)
 }
 const frame=new T.Group(),obj=new T.Object3D()
 scene.add(frame)
 const ice=new T.MeshStandardMaterial({color:0x91e7ff,metalness:.24,roughness:.14,flatShading:true,emissive:0x14597c})
 const hot=new T.MeshStandardMaterial({color:0x380f0a,roughness:.77,flatShading:true})
 hot.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 crust;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncrust=position;')
  s.fragmentShader='varying vec3 crust;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    float f=abs(sin(crust.y*6.+sin(crust.z*6.5)+1.7*sin(crust.x*4.)+sin(dot(crust,vec3(9.,12.,8.)))*.53));
    outgoingLight=outgoingLight*.31+vec3(1.45,.046,.002)*(1.-smoothstep(.18,.96,f))+vec3(1.,.74,.04)*(1.-smoothstep(.0,.17,f));
    #include <opaque_fragment>`)
 }
 const batches=[ice,hot].map((m,i)=>{
  const b=new T.InstancedMesh(i?new T.IcosahedronGeometry(1,1):new T.OctahedronGeometry(1),m,16)
  b.frustumCulled=false;frame.add(b);return b
 })
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=128
 const ctx=canvas.getContext('2d'),grad=ctx.createRadialGradient(64,64,0,64,64,64)
 for(const [v,a] of [[0,1],[.13,.61],[.42,.18],[1,0]])grad.addColorStop(v,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const tex=new T.CanvasTexture(canvas)
 const glow=[0x55ceff,0xff5008,0xffbf82].map(color=>{
  const o=new T.Sprite(new T.SpriteMaterial({color,map:tex,blending:T.AdditiveBlending,depthWrite:false}))
  scene.add(o);return o
 })
 const mist=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,color:0xddeeff}),24)
 mist.frustumCulled=false;scene.add(mist)
 const origin=new T.Vector3()
 let stamp=-1,log=null
 return (state,actors,cam,soft)=>{
  frame.position.copy(cam.position);frame.quaternion.copy(cam.quaternion)
  for(const b of batches)b.count=0
  for(const p of rider.debris.pool)if(p.world){
   const size=p.radius*Math.min(1,p.life*8,Math.max(0,(p.position.distanceTo(rider.parts[2].position)-.13)*5))
   obj.position.copy(p.position);obj.quaternion.copy(p.quaternion)
   obj.scale.set(.87*size,p.hot?size:1.48*size,.82*size);obj.updateMatrix()
   const b=batches[+p.hot];b.setMatrixAt(b.count++,obj.matrix)
  }
  for(const b of batches){b.visible=b.count>0;b.instanceMatrix.needsUpdate=true}
  for(let i=0;i<2;i++){
   const a=actors[i],g=glow[i],p=a.wrist
   const heat=(a.wind*.6+a.strike)*(soft?.47:1)
   g.position.copy(p).lerp(cam.position,.061)
   g.material.opacity=.47*heat;g.scale.setScalar(1.9+heat)
   ;(i?lava:glacial).set(p.x,p.y,p.z,heat)
  }
  const e=state.previous,age=e?state.t-e.t:10
  const flash=glow[2]
  flash.visible=mist.visible=!!e?.force&&age<.91
  if(!mist.visible)return
  if(stamp!==e.t||log!==state.log){
   origin.copy(actors[1-e.who].face);origin.y-=.28
   if(e.type==='clash')origin.lerp(actors[e.who].face,.5)
   stamp=e.t;log=state.log
  }
  const power=(soft?.26:1)*(e.type==='clash'?1:e.force*.61)
  flash.position.copy(origin);flash.material.opacity=power*Math.exp(-age*9)
  flash.scale.setScalar(2.4+age*7)
  mist.material.opacity=power*.32*(1-T.MathUtils.smoothstep(age,.21,.91))
  for(let j=0;j<24;j++){
   const a=j*2.4,r=age*(1.4+.94*Math.sin(j*3.8))
   obj.position.copy(origin);obj.position.x+=r*Math.cos(a);obj.position.y+=r*Math.sin(a)+age*.66
   obj.position.z+=r*Math.sin(j*6.1)
   obj.quaternion.copy(cam.quaternion);obj.scale.setScalar(.37+age*(1.56+.78*Math.sin(j)))
   obj.updateMatrix();mist.setMatrixAt(j,obj.matrix)
  }
  mist.instanceMatrix.needsUpdate=true
 }
}
