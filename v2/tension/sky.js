import {volume} from './volume.js'
import * as T from 'three'
const V=T.Vector3,S=T.MathUtils.smoothstep, X=new V(1,0,0),Z=new V(0,0,1)
export const hits=[[31.85,3,15,17],[33.17,-4,11,26],[34.7,1,8,36],[49.8,0,11,62]]
// Bake an irregular, lit cloud once. Project it onto view-facing slices at different depths.
function vapor(){
 const c=document.createElement('canvas');c.width=c.height=256
 const ctx=c.getContext('2d')
 let seed=221
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 for(let i=0;i<440;i++){
  const a=rand()*6.283,r=rand()**.55*86,x=128+r*Math.sin(a),y=128+r*Math.cos(a)
  const size=9+rand()*32,light=Math.round(118+.43*y+rand()*41)
  const grad=ctx.createRadialGradient(x,y,0,x,y,size)
  grad.addColorStop(0,'rgba('+light+','+light+','+light+',.52)')
  grad.addColorStop(1,'rgba('+light+','+light+','+light+',0)')
  ctx.fillStyle=grad;ctx.fillRect(x-size,y-size,2*size,2*size)
 }
 return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tex:{value:new T.CanvasTexture(c)}},
 vertexShader:`varying vec2 q; varying vec4 tint;
 void main(){q=uv;vec4 p=viewMatrix*instanceMatrix[3];float d=length(instanceMatrix[0].xyz);
 float a=instanceMatrix[1].y;
 p.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*d;
 tint=vec4(instanceColor,instanceMatrix[2].z*smoothstep(.1*d,.43*d,-p.z));
 gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 q; varying vec4 tint;uniform sampler2D tex;
 void main(){vec4 v=texture2D(tex,q);gl_FragColor=vec4(v.rgb*tint.rgb,v.a*tint.a);}`})
}
export function skyBattle(scene,cam,model,fx,steam,press){
 const root=new T.Group(),obj=new T.Object3D(),color=new T.Color(),p=new V(),dir=new V(),center=new V()
 root.visible=false;scene.add(root);const fog=volume(root,steam),jet=volume(root,press,true)
 function batch(geo,mat,N){
  const m=new T.InstancedMesh(geo,mat,N);m.frustumCulled=false;root.add(m)
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);return m
 }
 const ice=new T.MeshStandardMaterial({color:0x5edcff,emissive:0x075688,flatShading:true,roughness:.18,metalness:.17,side:T.DoubleSide})
 const bird=model.getObjectByName('FX_Pheasant').clone()
 bird.traverse(o=>{o.visible=true;if(o.isMesh){o.material=ice;o.morphTargetInfluences.fill(0)}})
 root.add(bird)
 const {h,jaw,drip,molten,time,rain}=fx,home=h.parent
 const spear=batch(model.getObjectByName('FX_Partisan0').geometry,ice,12),meteor=batch(rain.geometry,rain.material,3)
 const chip=batch(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial(),600)
 const cloud=batch(new T.PlaneGeometry(),vapor(),48)
 const ring=batch(new T.TorusGeometry(1,.016,5,96),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),9)
 const trace=batch(new T.CylinderGeometry(.32,1,1,14,10,true).rotateX(Math.PI/2).translate(0,0,-.5),
 new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{time},
 vertexShader:`uniform float time;varying vec2 q;varying vec3 col;
 void main(){q=uv;col=instanceColor;vec3 v=position;v.xy*=1.+.13*sin(uv.y*22.-time*15.+uv.x*19.);
 gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(v,1.);}`,
 fragmentShader:`uniform float time;varying vec2 q;varying vec3 col;
 void main(){float k=.5+.5*sin(60.*q.x+sin(q.y*14.+time*2.)+4.*q.y+time*3.);
 gl_FragColor=vec4(col+.33*k,(.38+.53*k*k)*pow(1.-q.y,1.6));}`}),18)
 const bolt=batch(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0xff1433}),144)
 const batches=[spear,meteor,trace,chip,cloud,ring,bolt]
 const glow=new T.PointLight(0xffce99,0,42);root.add(glow)
 const veil=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,
 uniforms:{alpha:{value:0}},vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:'uniform float alpha;void main(){gl_FragColor=vec4(.9,.97,1.,alpha);}'}))
 veil.frustumCulled=false;veil.renderOrder=100;root.add(veil)
 function put(m,x,y,z,c){
  obj.scale.set(x,y,z);obj.updateMatrix()
  if(c)m.setColorAt(m.count,color.set(c))
  m.setMatrixAt(m.count++,obj.matrix)
 }
 function tail(at,d,r,l,hot){
  obj.position.copy(at);obj.quaternion.setFromUnitVectors(Z,d)
  put(trace,r,r,l,hot?0xff4910:0x4deaff)
 }
 function salvo(t,k,x,y,z,cold,hot){
  const dt=k-t
  if(dt<=0)return
  const n=k===hits[0][0]?0:k===hits[1][0]?1:2
  const rise=t-27.74-.14*n
  if(t<25.9)return
  if(dt>2.7){
   const aspect=S(rise,0,.33),arc=S(rise,0,k-2.7-27.74-.14*n)
   dir.set(.81,-.57,-.18).normalize()
   p.set(x,y,z).addScaledVector(dir,-40.5)
   p.lerp(hot,1-arc)
   if(rise>0){
    obj.position.copy(p);obj.rotation.set(0,0,1.52-.3*arc)
    put(meteor,.55*aspect,.55*aspect,.55*aspect)
   }
   for(let j=-1;j<=1;j++){
    dir.set(-.82,.39+j*.22,.42+j*.16).normalize()
    p.set(x,y,z).addScaledVector(dir,-35.1).lerp(cold,1-arc)
    const form=S(t,25.93+.11*n,26.43+.11*n)
    p.y+=(.36+j*.62)*(1-arc)
    p.x+=(n-1)*.79*(1-arc)
    p.z-=.36*(1-arc)
    obj.position.copy(p);obj.quaternion.setFromUnitVectors(Z,dir)
    put(spear,.84*form,.84*form,1.11*form)
   }
   return
  }
  const u=(.26+.74*S(2.7-dt,0,.45))*(1-S(.12-dt,0,.12))
  dir.set(.81,-.57,-.18).normalize()
  p.set(x,y,z).addScaledVector(dir,-dt*15-1.26*u)
  obj.position.copy(p);obj.quaternion.setFromUnitVectors(X,dir);put(meteor,2.7*u,2.7*u,2.7*u)
  tail(p,dir,2.22*u,14,true)
  for(let j=-1;j<=1;j++){
   dir.set(-.82,.39+j*.22,.42+j*.16).normalize()
   p.set(x,y,z).addScaledVector(dir,-dt*13-3*u)
   obj.position.copy(p);obj.quaternion.setFromUnitVectors(Z,dir);put(spear,2.7*u,3*u,3*u)
   tail(p,dir,.42*u,11,false)
  }
 }
 const radiance=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
  depthWrite:false,depthTest:false,transparent:true,blending:T.AdditiveBlending,
  uniforms:{age:{value:0},strength:{value:0}},
  vertexShader:`varying vec2 q;void main(){q=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}`,
  fragmentShader:`uniform float age,strength;varying vec2 q;
  void main(){
   float r=length(q),a=atan(q.y,q.x);
   float spokes=pow(abs(sin(12.*a+age+sin(17.*a-age*2.)+.2*cos(33.*a))),9.);
   float star=.78*exp(-abs(q.y)*83.)+.49*exp(-abs(q.x)*57.);
   float flame=exp(-6.*r)+exp(-18.*r)+.19*spokes*exp(-2.6*r);
   vec3 tint=mix(vec3(.33,.77,1.),vec3(1.,.52,.14),smoothstep(-.4,.4,q.x));
   gl_FragColor=vec4(mix(vec3(1.),tint,smoothstep(.02,.45,r)),(flame+star)*(1.-smoothstep(.2,1.,r))*strength);
  }`
 }))
 radiance.renderOrder=8;radiance.frustumCulled=false;root.add(radiance)
 const a=new V(),b=new V()
 function burst(age,x,y,z,big,soft){
  if(age<0||age>(big?4.6:1.27))return
  center.set(x,y,z)
  const r=(big?24:9)*(1-Math.exp(-age*2.5)),f=1-S(age,big?2.56:.6,big?4.6:1.27)
  glow.position.copy(center);glow.intensity=(big?3800:760)*Math.exp(-age*5)
  if(age<.84){
   for(let j=0;j<3;j++){
    obj.position.copy(center);obj.rotation.set(j*.52,j*.34,j)
    put(ring,r*(1+.21*j),r*(1+.21*j),r,j===1?0xffac5e:0xcaffff)
   }
   ring.material.opacity=1-S(age,.3,.84)
  }
  if(age<.55){
   for(let j=0;j<12;j++){
    a.copy(center)
    for(let n=1;n<=11;n++){
     const angle=j*2.4+.13*Math.sin(n*72+j+Math.floor(age*18))
     b.set(Math.cos(angle),Math.sin(angle),.64*Math.cos(j*7)).multiplyScalar(n*(r+.5)*.126).add(center)
     obj.position.lerpVectors(a,b,.5);obj.quaternion.setFromUnitVectors(Z,dir.subVectors(b,a).normalize())
     const w=(big?.14:.071)*(1-n/14)*(1-age/.55)
     put(bolt,w,w,a.distanceTo(b)+w);a.copy(b)
    }
   }
  }
  for(let i=0;i<(big?0:12);i++){
   const angle=2.4*i,d=r*(.18+.6*Math.sin(i*22)**2),size=(big?2.8:1)+r*(.45+.51*Math.cos(i*25)**2)
   obj.position.set(x+d*Math.cos(angle),y+d*Math.sin(angle)+age*(big?4:1),z+r*.54*Math.sin(i*51))
   obj.rotation.set(0,0,0);put(cloud,size,angle+age*.38,f*.89,age<.21?0xfff6dd:Math.cos(angle)>0?0xe0f6ff:0xffeadd)
  }
  if(f<.05)return
  for(let i=0;i<(big?416:128);i++){
   const angle=i*2.4,v=(big?13:7)*(1+Math.cos(37*i)**2),d=v*age
   obj.position.set(x+Math.cos(angle)*d,y+Math.sin(angle)*d-4*age*age,z+d*Math.sin(31*i))
   obj.rotation.set(i,age*6,i+age*3)
   const w=(.023+.14*Math.sin(32*i)**6)*f*(big?1.65:1)
   put(chip,w,w*.65,w*2.6,i%2?0xff681c:i%4?0x56ceff:0xfaffff)
  }
  veil.material.uniforms.alpha.value=(soft?.34:.71)*(1-S(age,0,.28))
 }
 return (now,soft,cold,hot)=>{
  const t=now-10-Math.min(3,Math.max(0,now-46.35))
  if(now<24){
   if(root.visible){home.add(h);h.rotation.set(0,0,0,'XYZ');h.visible=root.visible=false}
   return
  }
  if(!root.visible){root.add(h);root.visible=true}
  fog(now-49.8)
  const age=now-46.35,pressure=contest(age),power=S(age,0,3.33)
  const surge=.5+.5*Math.cos(8*age)
  const charge=S(age,0,.22)*(.18+.74*power+.16*surge)*(1-S(age,3.1,3.42))
  jet(age,pressure,charge)
  for(const m of batches)m.count=0
  glow.intensity=0;veil.material.uniforms.alpha.value=0;time.value=t
  for(const [k,x,y,z] of hits){
   if(k<36)salvo(now,k,x,y,z,cold,hot)
   burst(now-k,x,y,z,k>36,soft)
  }
  radiance.visible=age>0&&age<3.92
  if(radiance.visible){
   const flash=S(age,3.4,3.49)*(1-S(age,3.49,3.92))
   radiance.position.set(pressure,11,62)
   radiance.scale.setScalar(6+9*charge+flash*41)
   radiance.material.uniforms.age.value=age
   radiance.material.uniforms.strength.value=(.67+charge*.64+flash*1.82)*S(age,0,.13)*(1-S(age,3.49,3.92))*(soft?.6:1)
  }
  if(age>0&&age<3.45){
   glow.position.set(pressure,11,61.1);glow.color.setHex(pressure>0?0xff8444:0x83ebff)
   glow.intensity=160+420*charge
   center.set(pressure,11,62)
   for(let j=0;j<3;j++){
    const u=(age*1.28+j/3)%1,r=(1+u*5)*(.72+.56*charge)
    obj.position.copy(center);obj.rotation.set(.21*Math.sin(age*7+j),1.26+.43*Math.sin(age*4+j),age)
    put(ring,r,r,r,j===1?0xff8841:0x9ffbff)
   }
   ring.material.opacity=.26*charge
   for(let j=0;j<9;j++){
    a.copy(center)
    for(let n=1;n<=12;n++){
     const ang=j*2.4+.14*Math.sin(n*18+j+Math.floor(age*16))+.27*age
     b.set(.37*Math.cos(n*3+j)+.17*Math.sin(age*6),Math.sin(ang),Math.cos(ang)).multiplyScalar(n*.54*charge).add(center)
     obj.position.lerpVectors(a,b,.5);obj.quaternion.setFromUnitVectors(Z,dir.subVectors(b,a).normalize())
     const w=.124*charge*(1-n/14)
     put(bolt,w,w,a.distanceTo(b)+w);a.copy(b)
    }
   }
   for(let j=0;j<260;j++){
    const u=(age*(.9+.14*(j%7))+j*.618)%1,sgn=j%2?1:-1,ang=2.4*j+age
    const d=.54+u*charge*8
    obj.position.set(pressure+sgn*(.12+u*u*3),11+d*Math.cos(ang)-u*u,62+d*Math.sin(ang))
    obj.rotation.set(-ang,0,0)
    const w=(1-u)*charge*.09
    put(chip,w,w*3,w,sgn>0?0x9ffaff:0xff7024)
   }
  }else glow.color.setHex(0xffce99)
  veil.visible=veil.material.uniforms.alpha.value>0
  bird.visible=now>38.32&&t<37.04;h.visible=now>39.26&&t<37.04
  if(bird.visible){
   const u=.15+.85*S(t,28.43,31.52),rush=S(t,34.72,36.35),shrink=1-S(t,36.81,37.04)
   const dx=11-7.67*rush,depth=63-3*S(t,30,34.14)+2*rush
   const beat=Math.sin((now-10)*4.5),lift=(1-rush)*Math.sin(t*3.2)
   bird.position.set(pressure+dx-3*(1-S(t,32,34)),11+lift,depth);bird.scale.setScalar(2.15*u*shrink)
   if(now<41.54)bird.position.lerp(cold,1-S(now,38.32,41.54))
   bird.rotation.set(0,-2.81+1.24*S(t,31.53,34.75),.19*lift,'YXZ')
   for(let i=1;i<3;i++){
    const wing=bird.children[i]
    wing.rotation.z=(i===1?-1:1)*(.28+.38*beat)
    wing.morphTargetInfluences[3]=Math.max(0,-beat)*.83
    wing.morphTargetInfluences[4]=Math.max(0,beat)*.77
   }
   tail(bird.position,dir.copy(Z).applyQuaternion(bird.quaternion),1.57*u*shrink,22,false)
   h.position.set(pressure-dx,11-lift,depth+.6*(1-rush));h.scale.setScalar(3.42*u*shrink*S(now,39.26,39.65))
   if(now<41.54)h.position.lerp(hot,1-S(now,39.26,41.54))
   h.rotation.set(.12*lift,1.35*(1-S(t,33.26,35.19)),.09*beat,'YXZ')
   jaw.rotation.z=-.22-.58*S(t,32.6,33.76)+.34*S(t,34.48,35.1)-.34*rush
   if(age>0){
    const squeeze=charge*(.15+.054*Math.sin(age*14))
    bird.scale.z*=1-squeeze;bird.position.x-=3.33*squeeze
    bird.scale.y*=1+.26*charge
    h.scale.x*=1-squeeze;h.position.x+=3.33*squeeze
    h.scale.y*=1+.22*charge
    jaw.rotation.z+=.25*charge+.08*Math.sin(age*13)
   }
   const phase=1.8+1.84*S(t,30.1,36.92)
   time.value=phase+Math.max(age,0);drip(time.value);molten(phase)
   if(h.visible)tail(h.position,dir.copy(X).applyQuaternion(h.quaternion),2.28*u*shrink*S(now,39.26,39.65),20,true)
  }
  // World-space spray crossing the rising flight path, also stable when scrubbing.
  if(t>37.63&&t<40.86){
   for(let i=0;i<136;i++){
    const u=i/136,age=t-37.63-1.94*u
    if(age<0||age>1.25)continue
    const dx=1.4*Math.sin(u*5)+Math.sin(i*8.6)*(2.3+6.6*Math.sin(i*25)**2)
    const y=9+31*u*u+age*(4+5*Math.sin(i))-7*age*age
    obj.position.set(dx-6*u**7+age*Math.cos(i),y,54+21*u+3*Math.cos(21*i)-age*2)
    const w=(i%11===0?.29:.02+.048*Math.cos(i)**2)*S(age,0,.14)*(1-S(age,.84,1.25))
    obj.rotation.set(i%11===0?age*5:.78,i*.06%1-.5,i%11===0?age*3:.13)
    put(chip,w,w*(i%11===0?1.8:7),w*.62,i%11===0?0x3793bc:0xd9fcff)
   }
  }
  for(const m of batches){
   m.visible=m.count>0
   if(m.visible){
    const mat=m.instanceMatrix,col=m.instanceColor
    mat.clearUpdateRanges();mat.addUpdateRange(0,m.count*16);mat.needsUpdate=true
    if(col){col.clearUpdateRanges();col.addUpdateRange(0,m.count*3);col.needsUpdate=true}
   }
  }
 }
}

// Positive X favours magma. Keep both tips on the same moving contact plane.
export function contest(a){
 return -2.35*S(a,0,.79)+4.43*S(a,.79,1.61)-3.37*S(a,1.61,2.32)+1.84*S(a,2.32,2.9)-.55*S(a,2.9,3.38)
}
