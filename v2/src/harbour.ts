import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
let seed=1863
export const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export function harbour(scene:T.Scene){
 const pieces:T.BufferGeometry[]=[]
 function add(g:T.BufferGeometry,col:number,x=0,y=0,z=0){
  if(g.index)g=g.toNonIndexed()
  g.deleteAttribute('uv');g.translate(x,y,z);g.computeVertexNormals()
  const c=new T.Color(col),n=g.attributes.position.count,data=new Float32Array(n*3)
  for(let i=0;i<n;i++)c.toArray(data,i*3)
  g.setAttribute('color',new T.BufferAttribute(data,3));pieces.push(g)
 }
 function box(x:number,y:number,z:number,w:number,h:number,d:number,c:number){add(new T.BoxGeometry(w,h,d),c,x,y,z)}
 function rod(a:T.Vector3,b:T.Vector3,r:number,c:number,r2=r){
  const d=b.clone().sub(a),g=new T.CylinderGeometry(r2,r,d.length(),7)
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(v(0,1,0),d.normalize()))
  add(g,c,...a.clone().lerp(b,.5).toArray())
 }
 function finish(){
  const g=mergeGeometries(pieces);pieces.splice(0)
  return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.78,flatShading:true}))
 }
 const ink=0x172d40,trim=0xe8c585,wood=0x7f4934,white=0xe2e5dd
 for(let i=0;i<24;i++){
  const z=i-11.5,w=3.6*(1-.68*(z/12)**4),y=.37*(z/7)**2
  box(0,y+.56,z,w*2,3.2,1.06,ink)
  box(0,y+2.54,z,w*2.04,1,1.055,white)
  box(0,y+3.28,z,w*2.03,.45,1.045,wood)
  for(const h of [1.89,3.07,3.56,4.24])box(0,y+h,z,w*2.065,.11,1.06,h===4.24?ink:trim)
  for(const s of [-1,1]){
   box(s*w,y+3.89,z,.092,.75,.11,ink)
   if(i%2===1){
    box(s*w,y+2.54,z,.4,.72,.85,ink)
    rod(v(w*s,y+2.56,z),v((w+1.36)*s,y+2.69,z),.29,ink,.19)
    rod(v((w+1.15)*s,y+2.67,z),v((w+1.32)*s,y+2.69,z),.24,trim)
   }
  }
 }
 for(const z of [-7,0,7]){
  const top=z===0?22:17
  rod(v(0,3,z),v(0,top+2,z),.31,wood,.095)
  for(const s of [-1,1]){
   rod(v(s*3,4,z),v(0,top,z),.035,ink)
   rod(v(0,top,z),v(0,4,11*s),.03,ink)
   for(let j=1;j<=9;j++)rod(v(s*(3-3*j/11),4+(top-4)*j/11,z-.61),v(s*(3-3*j/11),4+(top-4)*j/11,z+.61),.025,wood)
  }
  for(const h of [top,top-5.2]){
   const w=h===top?4.25:5.28
   rod(v(-w-.45,h,z),v(w+.45,h,z),.11,wood)
   const g=new T.PlaneGeometry(w*2,4.86,12,9),p=g.attributes.position
   for(let i=0;i<p.count;i++){
    const x=p.getX(i)/w,u=(2.43-p.getY(i))/4.86
    p.setXYZ(i,x*w*(1+.08*u),-u*(4.19+.67*x*x),-Math.sin(u*2.74)*(1.35-.7*x*x))
   }
   add(g,white,0,h,z)
   for(let j=0;j<10;j++){
    const x=w*(j/5-1),end=x+w/5
    rod(v(x,h-.11,z-.1),v(end,h-.11,z-.1),.097,0x296084)
   }
   rod(v(-.83,h-1.45,z-1.24),v(0,h-2.23,z-1.49),.13,0x245984)
   rod(v(.83,h-1.45,z-1.24),v(0,h-2.23,z-1.49),.13,0x245984)
  }
  box(1,top+1.45,z,2,1.03,.046,0x234865)
 }
 const ship=finish()
 const fleet=[[12,70,.14],[-11,49,-.11],[18,16,-.21],[-20,2,.23],[-14,-37,.26],[16,-69,-.11],[-16,-102,-.18]].map(([x,z,a],i)=>{
  const m=ship.clone();m.rotation.y=a;m.position.set(x,0,z);scene.add(m);return m
 })
 // Tiered fortress, sea walls and watchtowers
 for(let x=-84;x<=84;x+=8){
  box(x,4,-178,8.1,14,12,0x8ba6b4)
  for(let j=0;j<4;j++)box(x+j*2-3,11.7,-172,1.21,2,1.8,0xc6d2cb)
  for(let i=0;i<3;i++)box(x+i*2-2,6,-171.93,.7,2,.3,ink)
 }
 for(const x of [-60,-34,0,34,60]){
  for(let j=0;j<(x===0?6:3);j++){
   const w=(x===0?43:23)-j*(x===0?5:4),h=13+6.6*j
   box(x,h,-185,w,7,18,white)
   for(let i=-w/2+1;i<w/2;i+=2)box(x+i,h,-175.9,.93,3,.16,ink)
   box(x,h+2,-185,w+4,.81,21,wood)
   add(new T.CylinderGeometry(.45,.73,4,4).rotateY(.785).scale(w+6,1,24),0x29485b,x,h+4,-185)
   for(const s of [-1,1])rod(v(x+s*w/2,h+2,-174),v(x+s*(w/2+4),h+4,-174),.22,trim)
  }
 }
 for(let i=0;i<100;i++)add(new T.DodecahedronGeometry(1).scale(12+rand()*25,rand()*58+9,22),0x7494af,(rand()-.5)*410,-4,-236-rand()*55)
 scene.add(finish())
 const base=new T.Mesh(new T.DodecahedronGeometry(1,1).scale(3.6,1.36,3.2),new T.MeshStandardMaterial({color:0xa4e4ff,flatShading:true}))
 base.position.y=-.37;scene.add(base)
 // Irregular fracture planes, deep blue at the core and pale thin edges.
 const chunk=new T.DodecahedronGeometry(1)
 const verts=chunk.attributes.position,tones=[]
 for(let i=0;i<verts.count;i++){
  const x=verts.getX(i),y=verts.getY(i),z=verts.getZ(i)
  const r=.84+.15*Math.sin(53*x+41*y+23*z)
  verts.setXYZ(i,x*r+.22*y,y*r+.13*z,z*r)
  const c=new T.Color(0x2677a7).lerp(new T.Color(0xe1ffff),.45+.36*y+.17*x)
  tones.push(c.r,c.g,c.b)
 }
 chunk.computeVertexNormals();chunk.setAttribute('color',new T.Float32BufferAttribute(tones,3))
 const ice=new T.MeshStandardMaterial({vertexColors:true,metalness:.11,roughness:.18,flatShading:true})
 ice.onBeforeCompile=program=>{
  program.fragmentShader=program.fragmentShader.replace('#include <opaque_fragment>',[
   'float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.);',
   'outgoingLight+=vec3(.41,.73,.87)*rim+vec3(.025,.083,.11);',
   '#include <opaque_fragment>'
  ].join('\n'))
 }
 const shards=new T.InstancedMesh(chunk,ice,640)
 scene.add(shards);shards.frustumCulled=false
 const bits=Array.from({length:640},(_,i)=>({s:i%2?1:-1,z:52-rand()*198,y:rand()*38,h:1+rand()**2*10,angle:rand(),r:rand()}))
 const obj=new T.Object3D()
 return (t:number)=>{
  fleet.forEach((m,i)=>{
   const u=T.MathUtils.smoothstep(t,7.57,9.65)
   m.rotation.z=Math.sin(1.35*t+i)*.081+u*(i%2?-.55:.57)
   m.position.y=.25*Math.sin(2*t+i)+u*(i>2?4.8:1.4)
  })
  shards.visible=t>7.25
  if(!shards.visible)return
  bits.forEach(({s,z,y,h,angle,r},i)=>{
   let u=T.MathUtils.smoothstep(t- Math.abs(z)*.009-r*.47,7.3,8.64)
   const a=Math.max(0,t-8.8-angle*2.1)
   const wall=30-13*T.MathUtils.smoothstep(-z,0,35)+4*Math.cos(z*.122)+9*Math.sin(y/46*3.5)
   obj.position.set(s*(wall-2.2+r*4),y+2,z)
   obj.scale.set(.52+h*.35,h,.65+h*.25).multiplyScalar(u+.0001)
   obj.rotation.set(angle-.44,angle*6,s*(.3+r*.91))
   if(i<59){
    obj.position.set(s*(2+angle*14),35+r*13-a*a*8,-14-r*96)
    obj.rotation.x+=a*1.7;obj.rotation.y+=a
    obj.scale.multiplyScalar(.58)
   }
   if(i<3){
    const age=t-[10.88,11.63,12.38][i]
    obj.position.set([2.5,-1.7,2.8][i],7.4-21*age,[-37,-58,-82][i])
    obj.rotation.set(.48+age,2*age,s*.61+age);obj.scale.set(2.55,5.4,3.25)
   }
   obj.updateMatrix();shards.setMatrixAt(i,obj.matrix)
  })
  shards.instanceMatrix.needsUpdate=true
 }
}
