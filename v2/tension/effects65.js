import {zone77} from './combat65.js'
import {filaments75,shards75} from './plasma75.js'
import * as T from 'three'
const V=T.Vector3,S=T.MathUtils.smoothstep
export function effects65(scene,rig){
 const {fx,model}=rig
 const ice=new T.MeshStandardMaterial({color:0x92edff,emissive:0x0c547e,roughness:.17,metalness:.22,flatShading:true})
 const fist=fx.fist.clone(),dog=fx.h.clone(),bird=model.getObjectByName('FX_Pheasant').clone()
 dog.traverse(o=>{if(o.isInstancedMesh)o.visible=false})
 bird.traverse(o=>{o.visible=true;if(o.isMesh){o.material=ice;o.morphTargetInfluences?.fill(0)}})
 const shell=rig.shell.clone()
 const shield=new T.Mesh(new T.IcosahedronGeometry(1,1),new T.MeshPhysicalMaterial({color:0x65dbff,transparent:true,opacity:.67,flatShading:true,roughness:.21}))
 const obj=new T.Object3D(),color=new T.Color()
 function batch(g,m,n){
  const mesh=new T.InstancedMesh(g,m,n)
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh);return mesh
 }
 const spear=batch(model.getObjectByName('FX_Partisan0').geometry,ice,5)
 const crystal=batch(new T.ConeGeometry(.28,1,5),ice,46)
 const meteors=batch(fx.rain.geometry,fx.rain.material,7)
 const bits=batch(new T.OctahedronGeometry(1),shards75(),280)
 const streak=batch(new T.PlaneGeometry(1,1),filaments75(),160)
 const wave=batch(new T.TorusGeometry(1,.012,5,60),new T.MeshBasicMaterial({transparent:true,opacity:.63}),4)
 const batches=[spear,crystal,meteors,bits,streak,wave]
 const lamps=[new T.PointLight(0x4ccaff,0,6),new T.PointLight(0xff390a,0,6)]
 scene.add(fist,dog,bird,shell,shield,...lamps)
 const fork=new V(),branch=new V(),point=new V(),d=new V(),target=new V(),src=new V(),Y=new V(0,1,0),X=new V(1,0,0),Z=new V(0,0,1)
 const hotArm={a:new V(),b:new V(),radius:0}
 const impacts=[new V(),new V()]
 function add(mesh,x,y,z,tint){
  if(mesh.count>=mesh.instanceMatrix.count)return
  obj.scale.set(x,y,z);obj.updateMatrix()
  if(tint!==undefined)mesh.setColorAt(mesh.count,color.set(tint))
  mesh.setMatrixAt(mesh.count++,obj.matrix)
 }
 function line(a,b,r,c){
  obj.position.lerpVectors(a,b,.5)
  obj.quaternion.setFromUnitVectors(Y,d.subVectors(a,b).normalize())
  add(streak,r,a.distanceTo(b),r,c)
 }
 return ({t,agents,previous,ride85},actors,soft)=>{
  hotArm.radius=0
  fx.time.value=t
  for(const m of batches)m.count=0
  fist.visible=dog.visible=bird.visible=shell.visible=shield.visible=false
  for(let i=0;i<2;i++){
   const a=actors[i],b=actors[1-i],s=agents[i],m=s.move
   const hue=i?0xff4b12:0x58ddff
   if(a.press>0){
    const w=.34*a.press
    obj.position.copy(a.plant);obj.position.y-=.09;obj.position.x+=.074*a.sign
    obj.rotation.set(0,i,0)
    add(bits,w,.16*w,w*.65,hue)
    for(let k=0;k<6;k++){
     const theta=k*1.047
     obj.position.copy(a.plant)
     obj.position.x+=w*Math.cos(theta);obj.position.y-=.103;obj.position.z+=w*Math.sin(theta)
     obj.rotation.set(.12,-theta,0)
     add(bits,w*.43,w*.064,w*.13,k%2?hue:i?0xffb451:0xc3faff)
    }
   }
   const lamp=lamps[i]
   lamp.position.copy(a.wrist);lamp.intensity=(soft?.46:1)*(a.wind*2.2+a.strike*3)
   if(s.defense?.type==='shield'){
    shield.visible=true;shield.position.copy(a.face);shield.position.x-=.54;shield.position.y-=.34
    shield.scale.set(.24,a.hold*1.11,.79*a.hold);shield.rotation.z=-.17
   }
   if(s.hit?.name==='ice'&&s.hit.force===1){
    const age=t-s.hit.t,thaw=S(age,.14,.75)
    if(age<.75)for(let j=0;j<10;j++){
     const theta=j*2.4,r=.36+thaw*.92
     obj.position.copy(a.pos);obj.position.x+=Math.cos(theta)*r;obj.position.z+=Math.sin(theta)*r
     obj.position.y+=.88+.47*Math.sin(7*j)-thaw**2
     obj.rotation.set(.4*thaw,j,.32*Math.sin(j))
     add(crystal,1-thaw,2.16*(1-thaw),1-thaw)
    }
   }
   if(!m)continue
   if(m.name==='upper'&&agents[1-i].defense?.type==='evade')lamp.intensity*=.28
   const {name,at,launch,start}=m
   const u=S(t,launch,at),life=S(t,start,launch)*(1-S(t,at,at+.31))
   const clash=agents[1-i].move?.at===at
   target.copy(b.face)
   if(!clash&&name==='upper'){target.x+=.112;target.y-=.012}
   else if(!clash&&zone77(name)==='jaw')target.y-=.048
   else if(!clash&&name==='cross')target.lerp(b.pos,.25)
   else target.y-=.28
   if(clash)target.lerp(a.face,.5)
   else if(agents[1-i].defense?.type==='evade')target.z-=(name==='upper'?.46:1.75)*agents[1-i].defense.side*b.hold
   src.copy(name==='kick'?a.toe:a.wrist)
   d.subVectors(target,src).normalize()
   const gap=src.distanceTo(target)
   point.lerpVectors(src,target,u)
   if(ride85&&!clash){
    // Aim at the crossing point, then carry through the space vacated by the rider.
    if(name==='spear'&&t<14){
     target.set(-2.2,4.08,58.13)
     d.subVectors(target,src).normalize()
     point.lerpVectors(src,target,u)
    }
    if(name==='hound'){
     target.set(2.24,4.08,58.04)
     d.subVectors(target,src).normalize()
     point.lerpVectors(src,target,u)
    }
   }
   if(name==='bird'){
    bird.visible=true;bird.scale.setScalar(life*(.052+.138*S(t,launch-.21,launch+.04)+.47*u))
    bird.position.copy(point);bird.position.y+=.61*Math.sin(Math.PI*u)
    bird.quaternion.setFromUnitVectors(Z,d)
    for(let j=1;j<=2;j++)bird.children[j].rotation.z=(j===1?-1:1)*(.38+.67*Math.sin(12*t))
   }else if(name==='spear'){
    for(let k=-2;k<=2;k++){
     obj.position.copy(point);obj.position.y+=k*.33*(1-.8*u);obj.position.z+=Math.sin(k*2.1)*.31
     obj.quaternion.setFromUnitVectors(Z,d);add(spear,life,life,.72*life)
    }
   }else if(name==='ice'){
    for(let k=0;k<36;k++){
     const h=k/36,v=S(u+.2*life,h,h+.19),r=v*(1-S(t,at+.026,m.end))
     obj.position.lerpVectors(src,target,h)
     obj.position.y-=1.14-.56*r;obj.position.z+=.69*Math.sin(k*13)
     obj.rotation.set(.34*Math.sin(k),k,.51)
     add(crystal,r,r*(1.4+1.75*Math.sin(k*3.1)**2),r)
    }
   }else if(name==='hound'){
    dog.visible=true;dog.position.copy(point);dog.scale.setScalar(life*(.25+.68*u))
    dog.quaternion.setFromUnitVectors(X,d);dog.children[1].rotation.z=-.1-.82*S(u,.06,.7)+.57*S(u,.75,1)
   }else if(name==='meteor'){
    for(let k=0;k<7;k++){
     const fall=S(t,launch+k*.048,at+k*.031)
     obj.position.lerpVectors(src,target,fall)
     if(ride85&&t>30&&t<35){
      obj.position.lerpVectors(src,target.set(15.72+2*(k-3),7.1,43.3+Math.sin(k)*3.2),fall)
      obj.position.y+=16*Math.sin(Math.PI*fall)
     }
     obj.position.y+=4.6*Math.sin(Math.PI*fall);obj.position.x+=.48*(k-3)*fall
     obj.position.z+=(clash?.4:1.2)*Math.sin(7*k)*fall
     obj.quaternion.setFromUnitVectors(X,d.set(-a.sign,3.8*Math.cos(Math.PI*fall),0).normalize())
     const w=life*(k===3?.68:.33)*(clash?1-.48*fall:1)
     add(meteors,w,w,w)
    }
   }else if(i){
    fist.visible=true;fist.position.copy(src);fist.quaternion.setFromUnitVectors(X,d)
    const w=life*(ride85&&clash&&at<21?.74:1)*(name==='eruption'?.44+.44*S(t,launch-.08,at-.03):.32)
    const reach=u*life*(ride85&&clash&&at<21?.68:1)*Math.max(0,gap-.46)*.69
    fist.scale.set(w+reach*(clash?1:1-S(t,at,at+.084)),w,w)
    hotArm.a.copy(src);hotArm.b.copy(src).addScaledVector(d,Math.min(gap,fist.scale.x*1.38))
    hotArm.radius=.65*w
   }else{
    shell.visible=true
    rig.clad(shell,src,name==='kick'?a.pos:a.bones.ForearmL.getWorldPosition(point),d,.6+life*(name==="upper"?.26:.97))
   }
   if(name==='bird'||name==='hound'){
    line(src,point,2.1*life,hue)
    lamp.position.copy(point)
   }
   for(let k=0;k<31;k++){
    const f=(t*1.7+k*.618)%1,r=.08+.32*f
    obj.position.copy(lamp.position);obj.position.x-=a.sign*f*.87
    obj.position.y+=Math.cos(k*5)*r;obj.position.z+=Math.sin(k*5)*r
    obj.rotation.set(k,t,k*2)
    const w=.022*life*(1-f)
    add(bits,w,w*1.53,w,k%3?hue:0xffedc2)
   }
  }
  if(previous){
   const {t:when,who,type,force}=previous,age=t-when
   if(age<.61&&force){
    const at=impacts[who]
    if(at.when!==when||at.seed!==agents){
     at.copy(actors[1-who].face)
     if(type!=='clash'&&previous.name==='upper'){at.x+=.12;at.y-=.044}
     else if(type!=='clash'&&zone77(previous.name)==='jaw')at.y-=.048
     else if(type!=='clash'&&previous.name==='cross')at.lerp(actors[1-who].pos,.25)
     else at.y-=.22
     if(type==='clash')at.lerp(actors[who].face,.5)
     at.when=when;at.seed=agents
    }
    const focusHit=previous.name==='upper'&&force===1
    const fade=(1-S(age,.08,.61))*(focusHit?S(age,.022,.116):1),big=type==='clash'
    const lamp=lamps[who]
    lamp.position.copy(at);lamp.intensity+=(soft?2:10)*fade*Math.exp(-age*7)
    obj.position.copy(at);obj.rotation.set(.4,.9,0)
    const radius=(big?5:2.5)*(1-Math.exp(-age*6))
    add(wave,radius,radius,radius,big?0xff4140:0x9feeff)
    for(let k=0;k<126;k++){
     const angle=k*2.4,r=(.25+age*5)*(.52+.68*Math.sin(k*73)**2)
     obj.position.copy(at);obj.position.x+=r*Math.cos(angle)
     obj.position.y+=r*Math.sin(angle)-age*age*4;obj.position.z+=r*Math.sin(k*13)
     obj.rotation.set(angle,age*8,k)
     if(big)obj.quaternion.setFromUnitVectors(Y,d.subVectors(obj.position,at).normalize())
     const w=fade*(.023+.041*Math.cos(k*13)**4)*(big?1.17:1)
     add(bits,w,w*(big?1.9+3*S(age,.15,.34):2.4),w,(big?k%2:who)?(k%3?0xff5613:0xffcc58):0x9aefff)
    }
    if((!focusHit||age>.072)&&age<(big?.46:.29))for(let k=0;k<(big?12:5);k++){
     src.copy(at)
     for(let j=1;j<=7;j++){
      const angle=k*2.4+(big?.14:.23)*Math.sin(k*13+j*11+age*14),r=j*(big?.46:.21)*S(age,0,big?.114:.081)
      point.copy(at);point.x+=Math.sin(angle)*r;point.y+=Math.cos(angle)*r;point.z+=r*.48*Math.sin(k)
      const width=(1-j/9)*(1-S(age,.14,big?.46:.29))*(soft?.41:big?1.13:.92)
      line(src,point,width,big?0xed0025:0xe00821)
      if(big&&j>1&&j<6&&j%2===0){
       fork.lerpVectors(src,point,.56)
       branch.copy(fork)
       branch.x+=r*.29*Math.cos(angle);branch.y-=r*.29*Math.sin(angle);branch.z+=.16*r
       line(fork,branch,width*.49,0xff1734)
      }
      src.copy(point)
     }
    }
   }
  }
  for(const m of batches){
   m.visible=m.count>0
   if(m.visible){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
  }
  return hotArm
 }
}
