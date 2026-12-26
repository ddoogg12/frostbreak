import * as T from 'three'
import {contest} from './clash.js'
import clips from './flight44.json' with {type:'json'}
const S=T.MathUtils.smoothstep
export function punch44(t){
 const a=t-46.35,wind=S(t,39.63,42.58),drive=S(t,43.16,46.35)
 const ease=1-S(t,49.84,50.94),load=wind*ease
 const radius=(.27+3.4*wind+3.78*drive)*(1-S(t,49.84,50.04))
 const pressure=contest(a),sx=radius*(1-.19*S(a,0,.12)-.033*S(a,0,.2)*Math.sin(9*a))
 const x=-3.5-6.3*wind+9.8*drive+pressure-1.305*sx*drive
 return {wind,load,drive,radius,sx,x,y:1.46+8.4*wind+1.14*drive+.32*Math.sin(6*a)*load,z:58-10*wind+14*drive}
}
export function dent44(red){
 const upper={value:0},strength={value:0},center={value:new T.Vector3()},p=new T.Vector3()
 const skull=red.getObjectByName('Skull'),anchor=skull
 const seen=new Set()
 red.traverse(o=>{
  if(!o.isMesh||o.material.name!=='Face'||seen.has(o.material))return
  const m=o.material,base=m.onBeforeCompile,tag=m.customProgramCacheKey()
  seen.add(m);m.customProgramCacheKey=()=>tag+'-jaw44'
  m.onBeforeCompile=function(s,r){
   base.call(this,s,r)
   s.uniforms.upper54=upper;s.uniforms.press44=strength;s.uniforms.chin44=center
   s.vertexShader='uniform float upper54;uniform vec3 chin44;uniform float press44;\n'+s.vertexShader.replace('#include <project_vertex>',`
    if(press44>0.){
     vec3 diff=(modelMatrix*vec4(transformed,1.)).xyz-chin44;
     float a=dot(diff,diff)*180.;
     vec3 shift=mix(vec3(-.029,.006,-.005),vec3(-.016,.019,-.003),upper54)*exp(-a)+diff*.17*exp(-.54*a);
     transformed+=transpose(mat3(modelMatrix))*shift*press44;
    }
    #include <project_vertex>`)
  }
 })
 return (t,rising=false)=>{
  upper.value=rising?1:0
  const age=t-54.22-clips.red.contact
  strength.value=(rising?.28:.46)*(S(age,0,.033)-S(age,.038,.117))
  if(strength.value>0){
   anchor.getWorldPosition(center.value)
   center.value.add(rising?p.set(.097,-.018,-.019):p.set(.101,.007,-.035))
  }
 }
}
export function shield44(scene){
 const mat=new T.MeshStandardMaterial({color:0x69dbff,emissive:0x07659c,roughness:.16,metalness:.24,flatShading:true,transparent:true,opacity:.84,side:T.DoubleSide})
 mat.forceSinglePass=true
 const geometry=new T.CylinderGeometry(.86,1,.95,6)
 const ice=new T.InstancedMesh(geometry,mat,37),o=new T.Object3D(),c=new T.Color()
 const cells=[]
 for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++){
  const d=Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r))
  if(d>3)continue
  cells.push([.235*(r+q*.5),.2035*q,d])
 }
 ice.frustumCulled=false;scene.add(ice)
 return t=>{
  ice.visible=t>17.21&&t<19.95
  if(!ice.visible)return
  let n=0
  for(let i=0;i<cells.length;i++){
   const [y,z,d]=cells[i],a=i*2.4
   const grow=S(t,17.21+.065*d,17.65+.068*d)
   const crack=S(t,18.14+.066*d,18.58+.066*d)
   const u=Math.max(0,t-18.73-.048*d-.045*Math.sin(i))
   const size=.138*grow*(1-S(u,.32,.88))*(1-.11*crack)
   if(size<.001)continue
   const flex=.12*S(t,18.04,18.66)*(1-d*.25)
   o.position.set(.52+.026*d*d+flex+u*(1.15+2.1*Math.cos(a)**2),1.43+y+u*(y*4+Math.sin(a)*2)-4*u*u,.42+z+u*(z*4+2.8*Math.cos(a)))
   o.rotation.set(.3*y+u*6*Math.sin(i),u*7,1.57-.3*z+.075*crack*Math.cos(a)+u*5*Math.cos(i))
   o.scale.set(size,.127*grow*(1-S(u,.32,.88)),size)
   o.updateMatrix();ice.setMatrixAt(n,o.matrix)
   ice.setColorAt(n++,c.setRGB(.42+crack*.52,.76+.21*Math.cos(i)**2,1))
  }
  ice.count=n;ice.instanceMatrix.needsUpdate=ice.instanceColor.needsUpdate=true
 }
}
