import {ice47} from './ice47.js'
import {finaleFX} from './encore45.js'
import {punch44} from './contact44.js'
import {contacts} from './contact59.js'
import {elevation,rally,blows} from './rise40.js'
import {contest,flash,lightning} from './clash.js'
export {contest} from './clash.js'
import {crosswind,chill} from './guard.js'
import {volume} from './volume.js'
import * as T from 'three'
const V=T.Vector3,S=T.MathUtils.smoothstep, X=new V(1,0,0),Z=new V(0,0,1)
export const hits=[...chill,[49.8,0,11,62]]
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
 root.visible=false;scene.add(root);const arcs=lightning(root),fog=volume(root,steam),jet=volume(root,press,true)
 function batch(geo,mat,N){
  const m=new T.InstancedMesh(geo,mat,N);m.frustumCulled=false;root.add(m)
  m.instanceMatrix.setUsage(T.DynamicDrawUsage);return m
 }
 const ice=new T.MeshStandardMaterial({color:0x5edcff,emissive:0x075688,flatShading:true,roughness:.18,metalness:.17,side:T.DoubleSide})
 const plumage=ice.clone()
 plumage.color.setHex(0x369fd4);plumage.emissive.setHex(0x032e50)
 plumage.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
   float edge=1.-abs(dot(normalize(vViewPosition),normal));
   outgoingLight+=vec3(.37,.86,1.)*edge*edge*.57;
   #include <opaque_fragment>
  `)
 }
 const bird=model.getObjectByName('FX_Pheasant').clone()
 bird.traverse(o=>{o.visible=true;if(o.isMesh){o.material=plumage;o.morphTargetInfluences.fill(0)}})
 root.add(bird)
 const {time,rain}=fx
 const eruption=fx.fist.clone()
 root.add(eruption)
 const spear=batch(model.getObjectByName('FX_Partisan0').geometry,ice,12),meteor=batch(rain.geometry,rain.material.clone(),3)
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
 meteor.material.uniforms.time=time
 meteor.material.vertexShader='varying float glaze;\n'+meteor.material.vertexShader.replace('p=position;', 'glaze=instanceColor.r;p=position;')
 meteor.material.fragmentShader='varying float glaze;\n'+meteor.material.fragmentShader.replace('gl_FragColor=vec4(c,1.);', `
  float wave=glaze*1.7-.45+p.x*.72+.068*field(p*17.)+.034*field(35.*p);
  vec3 frost=mix(vec3(.055,.27,.49),vec3(.65,.95,1.),.47+.3*n.y+.36*rim+.09*field(p*23.));
  frost+=vec3(.21,.53,.61)*(1.-smoothstep(.01,.064,fissure));
  c=mix(c,frost,smoothstep(.0,.17,wave));
  gl_FragColor=vec4(c,1.);`)
 meteor.setColorAt(0,color.setRGB(0,0,0))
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
 const shards=batch(...shardSurface(),90),ride=airstrike()
 batches.push(shards);scene.userData.airImpact=ride.react
 const defend=crosswind({obj,put,spear,meteor,trace,chip,ring,cloud,glow,bolt})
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
  const r=(big?36:9)*(1-Math.exp(-age*2.5)),f=1-S(age,big?2.56:.6,big?4.6:1.27)
  glow.position.copy(center);glow.intensity=(big?3800:760)*Math.exp(-age*5)
  if(age<.84){
   for(let j=0;j<3;j++){
    obj.position.copy(center);obj.rotation.set(j*.52,j*.34,j)
    put(ring,r*(1+.21*j),r*(1+.21*j),r,j===1?0xffac5e:0xcaffff)
   }
   ring.material.opacity=1-S(age,.3,.84)
  }
  if(!big&&age<.55){
   for(let j=0;j<12;j++){
    a.copy(center)
    for(let n=1;n<=11;n++){
     const angle=j*2.4+.13*Math.sin(n*72+j+Math.floor(age*18))
     b.set(Math.cos(angle),Math.sin(angle),.64*Math.cos(j*7)).multiplyScalar(n*(r+.5)*.126).add(center)
     obj.position.lerpVectors(a,b,.5);obj.quaternion.setFromUnitVectors(Z,dir.subVectors(b,a).normalize())
     const w=(big?.31:.148)*(1-n/14)*(1-age/.55)
     put(bolt,w,w,a.distanceTo(b)+w);a.copy(b)
    }
   }
  }
  for(let i=0;i<(big?(age<1.58?18:0):12);i++){
   const angle=2.4*i,d=r*(.12+.36*Math.sin(i*22)**2),size=(big?2.8:1)+r*(.29+.24*Math.cos(i*25)**2)
   obj.position.set(x+d*Math.cos(angle),y+d*Math.sin(angle)+age*(big?4:1),z+r*(.37*Math.sin(i*51)-.09))
   obj.rotation.set(0,0,0);put(cloud,size,angle+age*.38,f*.41*(1-S(age,.53,1.39)),age<.21?0xfff6dd:Math.cos(angle)>0?0xe0f6ff:0xffeadd)
  }
  if(big&&age<1.28){
   ring.material.opacity=.74*(1-S(age,.14,.76))
   // Two expanding pressure fronts peel off toward the retreating eye.
   for(let j=0;j<2;j++){
    const t=age-.09*j
    if(t<=0)continue
    const size=1+t*20
    obj.position.set(x,y,z-t*39);obj.rotation.set(.06,.04,.7*t)
    put(ring,size,size,size,j?0x97dcff:0xfff7d4)
   }
   for(let i=0;i<60;i++){
    const a=i*2.4,d=age*(5+10*Math.sin(3*i)**2)
    obj.position.set(x+d*Math.cos(a),y+d*Math.sin(a)-age*age*5,z-age*(26+16*Math.cos(12*i)**2))
    obj.rotation.set(a,age*4,i)
    const w=(.035+.23*Math.cos(7*i)**4)*S(age,0,.23)
    put(chip,w,.56*w,w*2.2,i%3?0x9de7ff:0xff5022)
   }
  }
  if(f<.05||age>=1.3)return
  for(let i=0;i<(big?416:128);i++){
   const angle=i*2.4,v=(big?13:7)*(1+Math.cos(37*i)**2),d=v*age
   obj.position.set(x+Math.cos(angle)*d,y+Math.sin(angle)*d-4*age*age,z+d*Math.sin(31*i))
   obj.rotation.set(i,age*6,i+age*3)
   const w=(.023+.14*Math.sin(32*i)**6)*(1-S(age,.78,1.30))*f*(big?1.65:1)
   put(chip,w,w*.65,w*2.6,i%2?0xff681c:i%4?0x56ceff:0xfaffff)
  }
  veil.material.uniforms.alpha.value=(soft?.34:.71)*(1-S(age,0,.28))
 }
 const cuff=batch(new T.IcosahedronGeometry(1,0),plumage,126)
 batches.push(cuff)
 const plates47=ice47(root)
 const hound=fx.h.clone(),phoenix=bird.clone()
 hound.traverse(o=>{if(o.isInstancedMesh)o.visible=false})
 root.add(hound,phoenix)
 const encore=finaleFX({hound,phoenix,trace,meteor,cuff,obj,put,chip,ring,spear,cloud,glow,eruption,arcs,radiance})
 return (now,soft,cold,hot,reply)=>{
  hound.visible=phoenix.visible=false
  const t=now-10-Math.min(3,Math.max(0,now-46.35))
  if(now<24){
   if(root.visible){root.visible=false}
   return
  }
  root.visible=true
  fog(now-49.8)
  const age=now-46.35,pressure=contest(age),power=S(age,0,3.33)
  const surge=.5+.5*Math.cos(8*age)
  const charge=S(age,0,.09)*(.37+.45*power+.13*surge+.23*flash(age))*(1-S(age,3.22,3.44))
  arcs(age,pressure,charge,soft)
  jet(age,pressure,charge)
  for(const m of batches)m.count=0
  glow.intensity=0;veil.material.uniforms.alpha.value=0;time.value=t
  defend(now,cold,hot,soft)
  ride.update(now,soft);ride.render(now,obj,put,shards,chip)
  burst(now-49.8,0,11,62,true,soft)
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
   for(let j=0;j<260;j++){
    const u=(age*(.9+.14*(j%7))+j*.618)%1,sgn=j%2?1:-1,ang=2.4*j+age
    const d=.54+u*charge*8
    obj.position.set(pressure+sgn*(.12+u*u*3),11+d*Math.cos(ang)-u*u,62+d*Math.sin(ang))
    obj.rotation.set(-ang,0,0)
    const w=(1-u)*charge*.09
    put(chip,w,w*3,w,sgn>0?0x9ffaff:0xff7024)
   }
  }else glow.color.setHex(0xffce99)
  if(now>=53.03){
   const {i,age:dt,side}=rally(now)
   const big=i===3,{x,y:sourceY,z}=contacts[i].origin
   const y=big?sourceY+elevation(now)-elevation(blows[i]):sourceY
   if(dt>=0&&dt<(big?.86:.49)){
    const heat=1-S(dt,big?.39:.074,big?.86:.49)
    const delay=big?.078:i===1?.056:.025
    if(dt>delay)arcs((dt-delay)*2.1,x,.46*heat,soft,(big?.234:side?.11:.18)*heat,y,z)
    radiance.visible=true;radiance.position.set(x,y,z)
    radiance.scale.setScalar((big?3:1.7)+2*dt)
    radiance.material.uniforms.age.value=dt
    radiance.material.uniforms.strength.value=heat*(i===1?.09:soft?.32:side?.22:.69)*S(dt,.018,delay+.06)
    const radius=.06+(big?6:3)*(1-Math.exp(-dt*6))
    ring.material.opacity=(i===1?.14:.49)*heat
    obj.position.set(x,y,z);obj.rotation.set(.5,1.03,.3*i)
    put(ring,radius,radius,radius,0xff634a)
   }
   // Analytic scatter. Reuse the meteor instance buffer, including on seeks.
   for(let k=0;k<4;k++){
    const u=now-blows[k]
    if(u<0||u>.88||(k===1&&u<.078))continue
    const {y:baseY,x:origin,z:baseZ}=contacts[k].origin,power=k===3?1.36:1
    for(let j=0;j<(k===3?170:102);j++){
     const a=j*2.4+k,hot=j%2,d=u*power*(2+6*Math.sin(17*j)**2)
     const w=(.009+.035*Math.sin(j*4)**4)*(1-S(u,.22,.88))
     obj.position.set(origin+d*(Math.cos(a)*.74+(hot?.33:-.33)),baseY+d*Math.sin(a)-5*u*u,baseZ+d*Math.sin(j*13))
     obj.rotation.set(a+u*7,j+u*4,a)
     put(chip,w,w*(hot?1.32:2.91),w*.78,hot?(j%4===1?0xff4308:0xffb02a):(j%4?0x43cfff:0xcaffff))
    }
   }
  }
  veil.visible=veil.material.uniforms.alpha.value>0
  bird.visible=now>38.32&&t<37.04;eruption.visible=now>38.04&&t<37.04
  if(bird.visible||eruption.visible){
   const u=.15+.85*S(t,28.43,31.52),rush=S(t,34.72,36.35),shrink=1-S(t,36.81,37.04)
   const reach=2.15+3.95*S(t,30,33.84),dx=1.61*reach+7.6*(1-rush),depth=63-3*S(t,30,34.14)+2*rush
   const beat=Math.sin((now-10)*4.5),lift=(1-rush)*Math.sin(t*3.2)
   bird.position.set(pressure+dx-3*(1-S(t,32,34)),11+lift,depth);bird.scale.setScalar(reach*u*shrink)
   if(now<41.54)bird.position.lerp(cold,1-S(now,38.32,41.54))
   bird.rotation.set(0,-2.81+1.24*S(t,31.53,34.75),.19*lift+.53*S(t,31.1,34.7)+.14*beat*rush,'YXZ')
   for(let i=1;i<3;i++){
    const wing=bird.children[i]
    wing.rotation.z=(i===1?-1:1)*(.33+.46*beat+.28*charge)
    wing.morphTargetInfluences[3]=Math.max(0,-beat)*.83
    wing.morphTargetInfluences[4]=Math.max(0,beat)*.77
   }
   tail(bird.position,dir.copy(Z).applyQuaternion(bird.quaternion),.68*reach*u*shrink,22,false)
   if(age>0){
    const squeeze=charge*(.15+.054*Math.sin(age*14))
    bird.scale.z*=1-squeeze;bird.position.x-=1.61*reach*squeeze
    bird.scale.y*=1+.26*charge
   }
   if(eruption.visible){
    const {sx,radius,drive}=punch44(now)
    eruption.scale.set(sx,radius*(1+.1*charge),radius)
    eruption.rotation.set(-.69-.71*drive,0,0,'YXZ')
    // The gauntlet follows the actual skinned wrist through charge, punch and recoil.
    eruption.position.copy(hot);eruption.position.x-=.035*sx
    time.value=now
   }
  }
  plates47(now-59)
  if(now>=59||(now>54.43&&now<56.18))encore(now-59,hot,cold,soft,reply)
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

import {airstrike,shardSurface} from './airstrike.js'
