import * as T from 'three'
import C from './cannon.cjs'
const V=C.Vec3, Q=C.Quaternion, up=new V(0,1,0),tmp=new V(),turn=new Q()
// Board index, distance along deck, facing, blast velocity, spin.
// Once released there are no animation targets or corrections towards the eye.
const stations=[
 [1,13.62,.73,-5,23,4,5],
 [4,11.64,-.38,2,28,-6,-4],
 [6,13.81,.25,1,36,4,3],
 [8,11.63,-.6,6,21,-2,6],
 [10,13.76,-1.16,8,26,6,-5]
]
export function deckCrew(world){
 const crew=stations.map(([index,z,yaw,vx,vy,vz,spin],id)=>{
  const parts=[],joints=[],group=8<<id
  function part(name,m,w,h,d,parent,at,top,angle,twist){
   const body=new C.Body({mass:m,shape:new C.Box(new V(w*.5,h*.5,d*.5)),linearDamping:.09,angularDamping:.52,collisionFilterGroup:group,collisionFilterMask:255^group})
   body.sailor=id+1
   parts.push({body,name,parent,at,top})
   if(parent){
    // Same-sailor pairs are already masked, skip the redundant constraint pair scan.
    const joint=new C.ConeTwistConstraint(parent,body,{pivotA:at,pivotB:top,axisA:up,axisB:up,angle,twistAngle:twist,collideConnected:true})
    joints.push(joint)
   }
   return body
  }
  const hip=part('hip',13,.34,.23,.24)
  const chest=part('chest',23,.41,.48,.25,hip,new V(0,.105,0),new V(0,-.23,0),.61,.47)
  part('head',5,.21,.27,.225,chest,new V(0,.26,0),new V(0,-.15,0),.61,.77)
  for(const s of [-1,1]){
   const arm=part('arm',3.4,.134,.31,.135,chest,new V(.238*s,.16,0),new V(0,.155,0),1.98,1.2)
   part('wrist',2.3,.115,.37,.118,arm,new V(0,-.155,0),new V(0,.18,0),1.65,.35)
   const leg=part('thigh',8,.164,.423,.18,hip,new V(.104*s,-.065,0),new V(0,.21,0),1.13,.49)
   part('calf',5.1,.14,.468,.157,leg,new V(0,-.21,0),new V(0,.226,0),1.12,.18)
  }
  return {index,z,yaw,vx,vy,vz,spin,parts,joints,id,free:false}
 })
 function pose(g,t){
  const {id,parts,index,z,yaw}=g,root=parts[0].body
  const f=T.MathUtils.smoothstep(t,-.44+id*.045,.31+id*.028),wave=.065*Math.sin(5*t+id*3)
  root.position.set(14.55+.41*index,4.14-.087*f,z)
  root.quaternion.setFromEuler(0,yaw+wave,0)
  for(let i=1;i<parts.length;i++){
   const {body,parent,at,top}=parts[i]
   if(i===1)turn.setFromEuler(.12+f*.38+wave,.15*Math.sin(id+t*3),wave)
   else if(i===2)turn.setFromEuler(-.26-f*.35,wave*3,.04)
   else{
    const s=i<7?-1:1,k=(i-3)%4
    if(k===0)turn.setFromEuler(-.48-f*(1.12+.46*s)-wave,0,s*(.28+f*.4))
    if(k===1)turn.setFromEuler(-.68-f*.6,s*.21,-s*.39)
    if(k===2)turn.setFromEuler(-.14-.32*f+s*.14,0,s*.2)
    if(k===3)turn.setFromEuler(.25+.63*f,0,-s*.1)
   }
   parent.quaternion.mult(turn,body.quaternion)
   parent.quaternion.vmult(at,tmp);parent.position.vadd(tmp,body.position)
   body.quaternion.vmult(top,tmp);body.position.vsub(tmp,body.position)
  }
 }
 function release(board,speed){
  for(const g of crew)if(!g.free&&g.index===board){
   g.free=true
   for(const {body,name} of g.parts){
    body.velocity.set(g.vx,g.vy+Math.min(3,speed*.28),g.vz)
    if(name==='arm'||name==='wrist')body.velocity.x+=(body.position.x-g.parts[0].body.position.x)*8
    body.velocity.z+=g.spin*(body.position.y-4)
    body.angularVelocity.set(g.spin,1.3-g.id,g.spin*.54)
    body.force.setZero();body.torque.setZero();body.aabbNeedsUpdate=true
    world.addBody(body);body.updateInertiaWorld(true)
   }
   for(const joint of g.joints)world.addConstraint(joint)
  }
 }
 function reset(){
  for(const g of crew){
   if(g.free){
    for(const joint of g.joints)world.removeConstraint(joint)
    for(const {body} of g.parts)world.removeBody(body)
   }
   g.free=false;pose(g,-1)
  }
 }
 reset()
 return {crew,release,reset,brace(t){for(const g of crew)if(!g.free)pose(g,t)}}
}

// Each rigid segment shares one vertex-coloured mesh across the squad.
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export function uniforms(root){
 const white=0xf5eee0,navy=0x122344,blue=0x216ab3,skin=0xc58158,boot=0x251b1d
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.79})
 const meshes={}
 let parts=[]
 function add(geo,c,x,y,z,rx=0,rz=0){
  geo.rotateX(rx);geo.rotateZ(rz);geo.translate(x,y,z)
  const color=new T.Color(c),rgb=new Float32Array(geo.attributes.position.count*3)
  for(let i=0;i<rgb.length;i+=3)color.toArray(rgb,i)
  geo.setAttribute('color',new T.BufferAttribute(rgb,3));geo.deleteAttribute('uv');parts.push(geo)
 }
 const oval=(c,x,y,z,a,b,d,rz=0)=>add(new T.SphereGeometry(1,12,8).scale(a,b,d),c,x,y,z,0,rz)
 const tube=(c,y,a,b,h,d=1,x=0,z=0,rz=0)=>add(new T.CylinderGeometry(a,b,h,14).scale(1,1,d),c,x,y,z,0,rz)
 const line=(c,x,y,z,w,h,d,rz=0)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,0,rz)
 function batch(name,n=5){
  const mesh=new T.InstancedMesh(mergeGeometries(parts),mat,n)
  mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  root.add(mesh);meshes[name]=mesh;parts=[]
 }
 tube(navy,0,.177,.19,.21,.73)
 tube(boot,.065,.185,.18,.062,.79);line(0xd0a55c,0,.065,.145,.071,.05,.01)
 batch('hip')
 tube(white,-.04,.238,.17,.39,.68)
 oval(white,0,.13,0,.25,.124,.151)
 tube(skin,.246,.079,.097,.127)
 tube(blue,.208,.145,.193,.055,.8)
 for(const s of [-1,1]){
  line(navy,.077*s,.132,.148,.049,.218,.023,-s*.83)
  line(blue,.032*s,-.017,.155,.047,.147,.027,s*.29)
  line(blue,.056*s,.117,-.154,.133,.026,.013,-s*.55)
  oval(blue,s*.086,.057,-.16,.031,.016,.01)
 }
 oval(blue,0,.052,.16,.044,.041,.03)
 batch('chest')
 oval(skin,0,0,.01,.114,.154,.119)
 oval(skin,0,-.064,.043,.093,.09,.092)
 oval(boot,0,.051,-.045,.117,.103,.091)
 oval(skin,0,-.032,.13,.02,.033,.022)
 oval(0x471f1e,0,-.09,.126,.04,.03,.012)
 line(white,0,-.077,.138,.059,.009,.006)
 for(const s of [-1,1]){
  oval(skin,.111*s,-.022,0,.025,.042,.023)
  oval(white,.045*s,.002,.12,.029,.014,.009)
  oval(0x171118,.045*s,.002,.129,.008,.012,.004)
  line(boot,.045*s,.023,.125,.065,.01,.009,-s*.27)
 }
 oval(white,0,.113,-.005,.134,.096,.141)
 tube(white,.087,.132,.13,.075,1.08)
 oval(blue,0,.055,.114,.144,.013,.102)
 // Naval insignia on the cap.
 for(const s of [-1,1])line(blue,s*.021,.103,.142,.052,.011,.006,-s*.51)
 line(blue,0,.087,.142,.01,.036,.006)
 batch('head')
 oval(skin,0,-.016,0,.081,.181,.081)
 oval(white,0,.123,0,.099,.116,.1)
 tube(white,.072,.096,.098,.123)
 tube(blue,.012,.1,.1,.02)
 batch('arm',10)
 oval(skin,0,.061,0,.07,.155,.069)
 tube(skin,-.012,.063,.043,.211)
 oval(skin,0,-.136,0,.061,.081,.048)
 for(let i=0;i<4;i++)oval(skin,(i-1.5)*.023,-.176,.021,.014,.046,.022)
 batch('wrist',10)
 tube(navy,0,.107,.08,.426,.99)
 oval(navy,0,.188,0,.108,.109,.109)
 tube(0x263656,-.13,.088,.083,.031)
 batch('thigh',10)
 oval(navy,0,.205,0,.084,.094,.091)
 tube(navy,.068,.083,.066,.276)
 tube(boot,-.091,.088,.072,.227)
 oval(boot,0,-.191,.058,.086,.064,.158)
 oval(0x121315,0,-.224,.058,.089,.032,.163)
 batch('calf',10)
 const rotation=new T.Quaternion(),matrix=new T.Matrix4(),unit=new T.Vector3(1,1,1)
 return crew=>{
  for(const key in meshes)meshes[key].count=0
  for(const g of crew)for(const {body,name} of g.parts){
   const mesh=meshes[name]
   matrix.compose(body.position,rotation.copy(body.quaternion),unit)
   mesh.setMatrixAt(mesh.count++,matrix)
  }
  for(const key in meshes)meshes[key].instanceMatrix.needsUpdate=true
 }
}
