import {course} from './rider'
import {impact} from './wreck'
import {eruption} from './eruption'
import {mantle} from './mantle'
import * as T from 'three'
import {forms} from './forms'
const V=T.Vector3,X=new V(1,0,0),Y=new V(0,1,0)
const S=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
function lava(time){
 return new T.ShaderMaterial({uniforms:{time},side:T.DoubleSide,
 vertexShader:`varying vec3 p,w;uniform float time;
 void main(){p=position;vec3 v=position;
 v+=normal*.016*sin(p.x*9.+time*6.)*sin(p.z*8.+p.y*9.-time*5.);
 vec4 pt=vec4(v,1.);
 #ifdef USE_INSTANCING
 pt=instanceMatrix*pt;
 #endif
 w=(modelMatrix*pt).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 fragmentShader:`varying vec3 p,w;uniform float time;
 float field(vec3 v){return dot(sin(v),cos(v.yzx));}
 void main(){
 vec3 a=p*4.7;a.x-=time*2.;
 a+=.49*sin(a.zxy*1.42+time*2.)+.17*cos(3.4*a.yzx-time);
 float f=field(a)+.34*field(2.42*a)+.14*field(a*6.);
 vec3 n=normalize(cross(dFdx(w),dFdy(w)));
 float rim=pow(1.-abs(dot(n,normalize(cameraPosition-w))),2.);
 float fissure=abs(f+.11*sin(p.z*24.+p.x*19.));
 float heat=1.-smoothstep(.03,1.23,fissure);
 float crust=.52+.31*field(p*17.)+.09*sin(46.*p.y+9.*p.z);
 
 vec3 c=mix(vec3(.12,.034,.022)*(.85+.5*crust),vec3(.88,.045,.008),smoothstep(.02,.39,heat));
 c=mix(c,vec3(1.06,.39,.019),smoothstep(.66,.99,heat));
 c+=vec3(.22,.28,.105)*smoothstep(.95,1.,heat)+rim*vec3(.44,.05,.01)+.068*crust;
 gl_FragColor=vec4(c,1.);}`})
}
function flow(mat,group){
 const raw=Uint8Array.from(atob('MELTDATA'),c=>c.charCodeAt(0)),frames=[]
 let pos=0
 while(pos<raw.length){
  const [n,m]=new Uint16Array(raw.buffer,pos,2);pos+=4
  const v=new Int16Array(raw.buffer,pos,n*3);pos+=6*n
  const idx=new Uint16Array(raw.buffer,pos,m*3);pos+=6*m
  frames.push({v,idx})
 }
 const geo=new T.BufferGeometry(),verts=new T.BufferAttribute(new Float32Array(6000*3),3),indices=new T.BufferAttribute(new Uint16Array(36000),1)
 geo.setAttribute('position',verts);geo.setAttribute('normal',new T.BufferAttribute(new Float32Array(18000),3));geo.setIndex(indices)
 const surface=new T.Mesh(geo,lava(mat.uniforms.time));surface.material.vertexShader=surface.material.vertexShader.replace('p=position;', 'p=position*.42;')
 surface.frustumCulled=false;group.add(surface)
 let last=-1
 return (id,u,center,size)=>{
  surface.visible=u>=0&&u<1
  if(!surface.visible)return
  const frame=(id===1?0:42)+Math.floor(u*(id===1?42:34))
  if(frame!==last){
   const {v,idx}=frames[frame]
   for(let i=0;i<v.length;i+=3)verts.setXYZ(i,v[i+1]/4000,v[i+2]/4000-2.4,v[i]/4000)
   indices.array.set(idx);geo.setDrawRange(0,idx.length);indices.needsUpdate=verts.needsUpdate=true;last=frame
  }
  surface.position.copy(center);surface.scale.setScalar(size*(1-S(u,.65,1)))
 }
}
import {boilingArm} from './boil'
import {castLiquid} from './cast'
export function inferno(layer,red,cam,film,boil,cast,thaw,steamIce,crust){
 const inspect=location.search==='?inspect',skull=red.getObjectByName('Skull');const g=new T.Group();layer.add(g);g.visible=false
 const time={value:0},mat=lava(time),fluid=flow(mat,g)
 const {fist,h,jaw,drip,farHand}=forms(mat);g.add(fist,h);const molten=mantle(h,time,film,mat)
 const boilArm=boilingArm(g,red,fist,boil)
 const liquid=castLiquid(g,red,fist,cast,crust)
 const emberMat=new T.MeshStandardMaterial({color:0xdd3304,emissive:0xff4207,roughness:.24})
 const shatter=eruption(layer,thaw,steamIce)
 const trail=new T.InstancedMesh(new T.ConeGeometry(1,2,12,10),mat,16)
 const wood=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0x633423}),90)
 const rain=new T.InstancedMesh(farHand,mat,16),sparks=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),emberMat,500)
 const flash=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    transparent:true,depthTest:false,depthWrite:false,uniforms:{time},
    vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}`,
    fragmentShader:`varying vec2 p;uniform float time;void main(){
     float u=(time-3.56)*6.8;
     float k=length(p)+.14*sin(11.*p.x+6.*u)*cos(9.*p.y-4.*u);
     float a=smoothstep(0.,.83,u-.17*k)*(1.-smoothstep(.94,2.16,u+.23*k));
     gl_FragColor=vec4(1.,.12+.56*max(0.,1.-k*.71),.043,a);}`}))
 flash.renderOrder=999;flash.frustumCulled=false;g.add(flash)
 // Pressure front propagates outwards from contact, over the fractured face.
 const shock=new T.Mesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{time},
  vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);q.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*q;}`,
  fragmentShader:`uniform float time;varying vec2 v;
  void main(){
   float t=time-2.04,a=atan(v.y,v.x),r=length(v);
   float f=.52+.21*sin(a*22.+t*13.)+.27*cos(a*35.-t*8.);
   float band=exp(-abs(r-.72-.1*f)*21.)*.74;
   float flash=exp(-t*11.)*(1.-smoothstep(.1,1.,r));
   float ray=pow(max(f,.0),4.)*(1.-smoothstep(.42,1.,r));
   vec3 col=mix(vec3(1.,.36,.065),vec3(1.,.96,.72),flash+.75*band);
   gl_FragColor=vec4(col,(flash+band+.61*ray)*(1.-smoothstep(.0,.46,t)));
  }`}))
 g.add(shock)
 const shine=new T.PointLight(0xff5a12,0,11)
 const smoke=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:`varying vec2 q;varying float a;void main(){q=uv*2.-1.;vec4 v=viewMatrix*vec4(instanceMatrix[3].xyz,1.);v.xy+=position.xy*instanceMatrix[0].x;a=instanceMatrix[1].y;gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 q;varying float a;void main(){float r=max(0.,1.-dot(q,q));gl_FragColor=vec4(mix(vec3(1.,.31,.031),vec3(.082,.061,.073),smoothstep(.22,.73,a)),r*r*.4);}`}),84)
 for(const m of [trail,wood,rain,sparks,smoke]){m.frustumCulled=false;g.add(m)}
 g.add(shine)
 const local=new V(),o=new T.Object3D(),wrist=red.getObjectByName('WristR'),p=new V(),aim=new V(),eye=new V(),hit=new V(),vel=new V(),armDir=new V()
 let seed=5283;const rand=()=>((seed=1664525*seed+1013904223>>>0)/4294967296)
 const seeds=Array.from({length:500},()=>[rand(),rand(),rand(),rand()])
 function put(m,i,x,y,z,a,b,c,rx=0,ry=0,rz=0){
  o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.set(a,b,c);o.updateMatrix();m.setMatrixAt(i,o.matrix)
 }
 function finish(m,n){m.count=n;m.visible=n>0;if(n){m.instanceMatrix.clearUpdateRanges();m.instanceMatrix.addUpdateRange(0,n*16);m.instanceMatrix.needsUpdate=true}}
 const update=(seconds,soft,battle=false)=>{
  g.visible=seconds>=0
  if(!g.visible){shatter(false,-1);return}
  const id=Math.min(2,Math.floor(seconds/5)),t=seconds-5*id
  flash.visible=id===1&&t>3.56&&t<3.88;time.value=t;fist.visible=id===0;h.visible=id===1
  let nw=0,nr=0,ns=0,nd=0,roll=0,fov=48
  wrist.getWorldPosition(p);boilArm(id===0,t,p)
  const s=(a,b)=>S(t,a,b)
  const dt=t-[2.04,3.48,impact][id]
  shock.visible=id===0&&dt>=0&&dt<.46
  if(shock.visible){shock.position.set(2.39,2.84,2.11);shock.scale.setScalar((2.6+dt*54)*(soft?.61:1))}
  shatter(id===0,dt,battle)
  if(id===0){
   const baseSize=.26+.53*s(.57,1.61)+2.87*(battle?.175*s(1.61,1.78)+.825*s(1.986,2.19):s(1.59,2.03))-3.46*s(2.26,3.34)
   const swell=s(1.49,1.96)*(1-s(2.18,2.84))
   const size=baseSize*(1+(battle?1.75:1.55)*swell)*(.65+.35*s(1.41,1.72))
   wrist.getWorldQuaternion(fist.quaternion);fist.rotateX(1.45)
   armDir.copy(X).applyQuaternion(fist.quaternion)
   const drive=s(1.54,2.01)-s(2.42,3.24),crush=s(1.995,2.095)-s(2.095,2.33)
   fist.quaternion.slerp(o.quaternion.setFromUnitVectors(X,armDir.set(.91,.41,.015).normalize()),drive)
   if(battle)fist.quaternion.slerp(o.quaternion.setFromUnitVectors(X,armDir.set(1,-.04,.02).normalize()),s(1.52,1.74)*(1-s(1.8,2.02)))
   fist.rotateX(-1.48*drive)
   // Enlarge behind the leading edge so impact does not occur early.
   armDir.copy(X).applyQuaternion(fist.quaternion)
   p.addScaledVector(armDir,-1.29*(size-baseSize)*(1-.22*crush))
   fist.position.copy(p);fist.scale.set(size*(1-.22*crush),size*(1+.17*crush),size*(1+.12*crush))
   for(let j=0;j<88&&t>.51&&t<3.3;j++){
    const angle=j*2.4+1.3*t,f=(t*(.8+.13*(j%5))+j*.618)%1
    const radius=(.32+.21*f)*size
    local.set(size*(1.04-1.23*f),Math.sin(angle)*radius,Math.cos(angle)*radius).applyQuaternion(fist.quaternion).add(p)
    const r=size*.037*Math.sin(f*Math.PI)*s(.51,1.6)
    put(sparks,ns++,local.x,local.y,local.z,r*(1+f*4),r,.8*r,.4*angle,0,.42)
   }
   hit.set(2.45,2.82,.32)
   fluid(0,-1,hit,0)
   const attack=s(.69,1.93),escape=s(2.27,4.65)
   aim.set(-1.22+attack*1.72+escape*7,1.65+.48*attack+1.81*escape,.1)
   eye.set(-.21+1.54*attack+escape*4.3,1.77+.33*attack+escape*5.75,1.52+2.58*attack-.24*escape)
   const wide=s(1.42,2.18)*(1-s(2.59,3.85))
   eye.z+=10.4*wide;eye.y+=1.64*wide;aim.x+=.97*wide
   aim.y+=.63*wide+2.95*escape;eye.x+=2.36*escape
   roll=-.15*attack+.32*escape;fov+=11*attack
  }else if(id===1){
   const u=s(1.23,2.27),chase=s(2.22,3.99)
   h.position.copy(p).add(new V(.13+u*.82+chase*8.63,.06+.12*Math.sin(t*5),.03))
   h.scale.setScalar(.018+u*.94+.69*chase);h.visible=t>1.18
   h.rotation.x=.105*Math.sin(5*t)*s(2.1,2.69)*(1-s(3.28,3.57));h.rotation.z=.09*Math.sin(4*t)+.17*s(2.68,3.4)
   jaw.rotation.z=-.09-.36*s(2.14,2.68)-.44*s(2.91,3.34)+.61*s(3.56,3.93)
   hit.copy(h.position);hit.y-=.28
   fluid(1,(dt-.105)/1.28,hit,.86)
   aim.copy(h.position).lerp(new V(-1,1.73,.11),1-u)
   const swallow=s(3.13,3.66),leave=s(3.69,4.95)
   eye.set(.47+u*3.27+chase*8.63-3.14*swallow+leave*7.1,1.75-.18*chase+leave*2.3,1.32+u*1.41-2.71*chase+leave*2)
   aim.y-=.24*chase;aim.x-=.69*swallow
   const approach=s(2.47,3.26)*(1-s(3.66,4.12))
   local.set(3.61-1.36*s(2.78,3.48)-1.65*s(3.48,3.69),.73-1.08*s(3.26,3.59),1.78*(1-s(2.86,3.41))).multiplyScalar(h.scale.x).applyQuaternion(h.quaternion).add(h.position)
   eye.lerp(local,approach)
   local.set(-.25,-.095-.205*s(3.25,3.57),0).multiplyScalar(h.scale.x).applyQuaternion(h.quaternion).add(h.position)
   aim.lerp(local,approach)
   h.visible=h.visible&&t<3.68;if(h.visible){drip(t);molten(t)}
   fov+=35*chase+6*approach;roll=.12*Math.sin(t*4)*u*(1-.84*approach)
  }else{
   const up=s(1.45,2.07),dive=s(2.07,3.31)
   hit.set(18.98,2.89,11.4)
   for(let i=0;i<16;i++){
    const [a,b,c,d]=seeds[i],rise=i<5
    let age=t-(rise?1.25+i*.245:impact+(i===5?0:(d-.36)*1.51))
    if(rise&&age<0||!rise&&age>(i===5?.145:0))continue
    const size=rise?.28+Math.min(age,.8):i===5?3.68*(1-S(age,.01,.145)):1.82+1.55*c
    const x=rise?-.37+age*(5+5*a):18.98+(i===5?0:26*(a-.5))+age*4
    const y=rise?2+age*36:(i===5?5.74:5.34)-age*(age>0?12:30)+17*Math.min(age,0)**2
    const z=rise?.3+age*(b-.32)*12:11.4+(i===5?0:19*(b-.5))+age*7
    put(rain,nr++,x,y,z,size,size,size,0,.1,rise?1.19:-1.42+.14*S(age,-.18,0))
    const tilt=rise?-.37:.14,stretch=rise?Math.min(1,age*4):1-S(age,0,.1)
    put(trail,nr-1,x-size*.43*stretch,y+(rise?-1:1)*size*1.84*stretch,z-(rise?0:.45*size),size*.48,size*2.25*stretch,size*.49,rise?0:-.23,0,rise?2.8:.19)
    for(let j=0;j<12;j++){
     const d=j/12,v=size*(1-d)*.24,ang=2.4*j+age*6.
     put(sparks,ns++,x+size*(.54*Math.sin(ang)-d*.68),y+(rise?-1:1)*d*size*3.5*stretch,z+size*(.55*Math.cos(ang)-d*.72),v,v*1.92,v,d,d,d)
    }
   }
   const pool=hit.clone();pool.y+=1.1
   fluid(2,(dt-.015)/1.09,pool,1.48)
   const rush=s(3.24,3.96),rise=s(3.84,5.14),turn=s(3.59,4.94)
   eye.set(.63+up*4+dive*8.3+5.21*rush-6.4*rise,
    1.41+up*8.35+dive*.45-4.27*rush-.94*(s(3.21,3.46)-s(3.49,3.75))+26.7*rise,1.77+up*2.61+dive*2.31+8.11*rush+8.3*rise)
   aim.set(-.74+up*7.3+dive*12.42-2*rush-22.4*turn,1.65+up*32.3-29.97*dive+2.8*rush+2.1*rise,.2+up*2.51+dive*8.69+11.45*rush+4*turn)
   if(dt>=-.15)course(dt,eye)
   const watch=s(3.43,3.71)*(1-s(3.96,4.28))
   local.set(18.31,6.22,18.45);aim.lerp(local,watch*.92)
   const look=s(3.45,3.64)*(1-s(3.66,3.81))
   local.set(19.07,8.57,13.5);aim.lerp(local,look*(soft?.53:.84))
   const slam=s(3.84,4.04)*(1-s(4.12,4.46))
   local.set(15.22,3.65+s(4,4.23)*5,12.9+s(4.02,4.24)*2.8);aim.lerp(local,slam*(soft?.42:.97))
   const pass=s(4.27,4.63)
   local.set(-9,12-10*s(4.58,4.97),23+7*s(4.6,4.97));aim.lerp(local,pass)
   fov+=up*23+18*rush-22*rise;roll=.19*up-.38*dive+.45*rush-.36*rise
  }
  liquid(id===0,t,battle)
  const intensity=Math.max(0,1-Math.abs(dt)*1.1)
  shine.position.copy(hit);shine.position.z+=1;shine.intensity=(id===2?110:id===0?105:9)*intensity
  if(dt>=0){
   const scale=[2.52,.73,3.5][id]
   for(let j=0;j<205;j++){
    const [a,b,c,d]=seeds[j],age=dt-.23*d
    if(age<0||age>1.42)continue
    const r=(.014+.088*c*c)*scale*(1-age/1.42)
    const x=Math.cos(a*6.28)*(1+5*c),z=Math.sin(a*6.28)*(1+5*c)
    put(sparks,ns++,hit.x+x*age*scale,hit.y+age*(b*7-6*age)*scale,hit.z+z*age*scale,r,r*(1+2*b),r,a*6,c,b*6)
   }
   for(let j=0;j<(id===2?27:id===0?(battle?3:8):84);j++){
    const [a,b,c,d]=seeds[j],age=dt-.42*d
    if(age<0||age>1.7)continue
    put(smoke,nd++,hit.x+(a-.5)*(1+age)*scale*2,hit.y+age*b*scale*3,hit.z+(c-.5)*scale*2+(id===2?5*s(3.71,4):0),scale*(.45+age*1.39)*(id===2?.56:1),age+.05,1)
   }
  }
  finish(wood,nw);finish(trail,nr);finish(rain,nr);finish(sparks,ns);finish(smoke,nd)
  if(id===0){
   const coil=s(.38,.93)*(1-s(1.16,1.83))
   skull.getWorldPosition(local);local.y+=.055;aim.lerp(local,coil*.92)
   local.add(new V(1.92,.32,1.47));eye.lerp(local,coil)
   const stage=s(.82,1.28)*(1-s(1.49,1.92))
   skull.getWorldPosition(local)
   aim.lerp(local,stage*.75)
   eye.lerp(local.add(new V(1.36,.44,3.84)),stage)
   fov+=coil*8
  }
  if(id===2){
   const launch=s(.49,.97)*(1-s(1.32,1.73))
   eye.lerp(local.set(1.68,1.09,3.52),launch)
   aim.lerp(local.set(-1.01,1.38,.1),launch)
  }
  if(t<1.1){
   const close=1-s(.32,1.1)
   skull.getWorldPosition(local);local.y+=.073;aim.lerp(local,close)
   local.add(new V(.86,.047,.41));eye.lerp(local,close)
   fov-=5*close
  }
  if(inspect){
   skull.getWorldPosition(aim);aim.y+=.116;eye.copy(aim).add(new V(.64*Math.cos(t),.015,.64*Math.sin(t)));fov=41;roll=0;fist.visible=false
  }
  if(cam.aspect<1)eye.lerp(aim,(id===2?-.24*(1-s(3.01,3.43)):-.75)*(id===1?1-s(3.18,3.58):1))
  cam.position.copy(eye);cam.lookAt(aim);cam.rotateZ(soft?0:roll+.064*intensity*Math.sin(67*dt))
  cam.fov=Math.min(105,fov*(cam.aspect<1?1.29:1));cam.updateProjectionMatrix()
 }
 update.grow=t=>shatter(t>11.4,-2.04,true,S(t,11.4,13.2))
 update.fx={fist,h,rain,jaw,drip,molten,time}
 return update
}
