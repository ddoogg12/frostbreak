import * as T from 'three'
import bake from './wreck57.json' with {type:'json'}
const [spec,base64]=bake
const V=T.Vector3,S=T.MathUtils.smoothstep
export const impact=3.46
// Hull center, heading and delay of magazine ignition
const fleet=[[18,16,-.21,0],[4,30,.13,.35],[-11,14,-.27,.72],[-12,45,.24,1.06]]
export function wreckage(port,scene){
 const raw=atob(base64),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 const sim=new Int16Array(bytes.buffer)
 const root=new T.Group();scene.add(root);root.visible=false
 const originals=port.children.slice(0,4),geo=originals[2].geometry.clone()
 const xyz=geo.attributes.position,tag=new Float32Array(xyz.count)
 // Each triangle belongs to one body, so a fracture won't stretch its edges.
 for(let i=0;i<xyz.count;i+=3){
  const mean=k=>(xyz.array[3*i+k]+xyz.array[3*i+3+k]+xyz.array[3*i+6+k])/3
  const x=mean(0),y=mean(1),z=mean(2)
  const row=Math.min(13,Math.max(0,Math.floor(z*14/24+7)))
  const layer=y>3.16+.37*(z/7)**2?3:Math.abs(x)>1.84?(x>0?1:2):0
  tag.fill(y>5.25?57+Math.round(T.MathUtils.clamp(z/7,-1,1)):row*4+layer,i,i+3)
 }
 geo.setAttribute('bodyId',new T.BufferAttribute(tag,1))
 const matrices=new Float32Array(4*59*16),tex=new T.DataTexture(matrices,4,236,T.RGBAFormat,T.FloatType)
 const ignition={value:-1}
 const mat=originals[2].material.clone()
 mat.onBeforeCompile=shader=>{
  shader.uniforms.motion={value:tex}
  shader.uniforms.ignition=ignition
  shader.fragmentShader='uniform float ignition; varying vec3 rest;varying float delay;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float age=ignition-delay;
   float grain=sin(rest.x*71.+sin(rest.z*2.3)*1.8)*.044+sin(rest.x*113.+sin(rest.z*3.8))*.029;
   if (rest.y>3.16+.37*pow(abs(rest.z)/7.,2.)&&rest.y<4.39+.37*pow(abs(rest.z)/7.,2.)){
    float plank=fract(rest.x*2.9);
    float seam=smoothstep(.0,.04,min(plank,1.-plank));
    diffuseColor.rgb=(vec3(.32,.135,.047)+grain)*(.43+.54*seam+.07*sin(floor(rest.x*2.9)*3.3));
   }
   float scorch=age*29.-length(rest-vec3(0.,4.,delay==0.?-4.7:1.6))+sin(rest.x*3.+sin(rest.y*4.))+sin(rest.z*5.+rest.y)*.73;
   diffuseColor.rgb*=1.-.79*smoothstep(.0,4.,scorch);
   diffuseColor.rgb+=vec3(1.5,.19,.012)*(1.-smoothstep(.11,1.12,abs(scorch)))*smoothstep(.0,.08,age);
   if(rest.y>6.&&scorch>3.1)discard;`)
  shader.vertexShader='uniform sampler2D motion; attribute float bodyId; varying vec3 rest;varying float delay;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   rest=position;delay=gl_InstanceID==0?0.:gl_InstanceID==1?.35:gl_InstanceID==2?.72:1.06;
   int k=int(bodyId)+59*gl_InstanceID;
   mat4 pose=mat4(texelFetch(motion,ivec2(0,k),0),texelFetch(motion,ivec2(1,k),0),texelFetch(motion,ivec2(2,k),0),texelFetch(motion,ivec2(3,k),0));
   vec3 modelPos=position;
   if(gl_InstanceID==0&&bodyId==56.&&position.y>6.)modelPos.y+=max(0.,17.-position.y)*.31;
   vec3 transformed=(pose*vec4(modelPos,1.)).xyz;`)
 }
 const ships=new T.InstancedMesh(geo,mat,4),planks=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.88}),4*92)
 const splints=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.78}),280)
 const fire=new T.InstancedMesh(new T.PlaneGeometry(),new T.ShaderMaterial({
  depthWrite:false,transparent:true,vertexShader:`varying vec2 uv0;varying float age;varying float seed;
  void main(){uv0=uv*2.-1.;vec4 v=viewMatrix*instanceMatrix[3];v.xy+=position.xy*instanceMatrix[0].x;age=instanceMatrix[1].y;seed=instanceMatrix[2].z;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec2 uv0;varying float age;varying float seed;
  float noise(vec2 p){return sin(p.x+sin(p.y*1.6))*cos(p.y+sin(p.x*.9));}
  void main(){
   vec2 p=uv0*4.+seed;p.y-=age*5.;
   float v=noise(p)+.45*noise(p*2.7)+.16*noise(p*7.4);
   float r=length(uv0)+.117*v;
   float density=(1.-smoothstep(.32,1.,r))*(1.-smoothstep(.57,1.21,age));
   float hot=1.-smoothstep(.13,.55,age+.19*r+.098*v);
   vec3 c=mix(vec3(.075,.065,.069)+.054*v,vec3(1.,.13,.005),hot);
   c+=vec3(.79,.76,.29)*smoothstep(.55,1.,hot)*(1.-.52*r);
   gl_FragColor=vec4(c,density*.67);}`
 }),148)
 for(const m of [ships,planks,splints,fire]){m.frustumCulled=false;root.add(m)}
 const o=new T.Object3D(),a=new V(),b=new V(),p=new V(),q=new T.Quaternion(),q2=new T.Quaternion(),mat4=new T.Matrix4(),one=new V(1,1,1)
 const bases=fleet.map(([x,z,yaw],i)=>{
  o.position.set(x,-.82,z);o.rotation.set(0,yaw,0);o.updateMatrix();ships.setMatrixAt(i,o.matrix)
  return o.matrix.clone()
 })
 const anchors=spec.map(([p],j)=>new V(-p[2]*.31,j>=56&&j<=58?(j===57?13.2:10.8):p[1]*.31+1.6,p[0]*.272))
 const burn=fleet.map((_,i)=>new V(0,3.71,i===0?-4.7:1.6).applyMatrix4(bases[i]))
 const tone=new T.Color()
 for(let i=0;i<368;i++)planks.setColorAt(i,tone.setHex([0x774028,0x542d20,0xb47d4a,0x4b3023][i%4]))
 for(let i=0;i<280;i++)splints.setColorAt(i,tone.setHex(i%4===0?0xff740e:i%3?0x4c281a:0x9d6036))
 let nf=0,ns=0,np=0
 function puff(x,y,z,size,t,seed){
  mat4.makeScale(size,t,seed).setPosition(x,y,z);fire.setMatrixAt(nf++,mat4)
 }
 function shard(x,y,z,w,l,d,angle,tilt){
  o.position.set(x,y,z);o.rotation.set(angle,tilt,angle*.72);o.scale.set(w,l,d);o.updateMatrix();splints.setMatrixAt(ns++,o.matrix)
 }
 function update(mesh,count){
  mesh.count=count;mesh.visible=count>0
  if(count){mesh.instanceMatrix.clearUpdateRanges();mesh.instanceMatrix.addUpdateRange(0,count*16);mesh.instanceMatrix.needsUpdate=true}
 }
 return (active,t)=>{
  for(const ship of originals)ship.visible=!active
  root.visible=active;if(!active)return
  ignition.value=t-impact;nf=ns=np=0
  for(let i=0;i<4;i++){
   const age=t-impact-fleet[i][3],origin=burn[i],step=368*7
   const frame=Math.max(0,Math.min(88.999,age*44)),f=Math.floor(frame),u=frame-f
   let k=f*step+i*644
   for(let j=0;j<92;j++,k+=7){
    const pivot=anchors[j]
    if(age<=0){
     if(j<59)mat4.identity().toArray(matrices,(59*i+j)*16)
     continue
    }
    const [start,dims]=spec[j]
    a.set(sim[k],sim[k+1],sim[k+2]);b.set(sim[k+step],sim[k+step+1],sim[k+step+2])
    a.lerp(b,u).multiplyScalar(1/64)
    p.set(-(a.z-start[2])*.31,(a.y-start[1])*.31,(a.x-start[0])*.272).add(pivot)
    q.set(-sim[k+5],sim[k+4],sim[k+3],sim[k+6]).normalize()
    q2.set(-sim[k+step+5],sim[k+step+4],sim[k+step+3],sim[k+step+6]).normalize()
    q.slerp(q2,u)
    if(j<59){
     a.copy(pivot).applyQuaternion(q);b.subVectors(p,a)
     mat4.compose(b,q,one).toArray(matrices,(59*i+j)*16)
    }
    if(j>=56&&j<60)continue
    const w=S(age,0,.13)
    a.set(dims[2]*(j<56?.168:.31),dims[1]*.251,dims[0]*.256).multiplyScalar(w)
    mat4.compose(p,q,a).premultiply(bases[i]);planks.setMatrixAt(np++,mat4)
   }
   // V64 burning timber carries the blast from one magazine to the next.
   if(i>0&&age<0){
    const duration=fleet[i][3]-fleet[i-1][3]
    for(let j=0;j<5;j++){
     const v=1+(age-j*.012)/duration
     if(v<0||v>=1)continue
     a.lerpVectors(burn[i-1],origin,v);a.y+=(11+j*2.1)*v*(1-v)
     shard(a.x,a.y,a.z,.14,1.6,.14,4*v+j,j);puff(a.x,a.y,a.z,2.6,.04,j)
    }
   }
   if(age<=0)continue
   if(i===0){
    // Additional splinters cross the dive corridor in world space.
    for(let j=0;j<17;j++){
     const lag=.017*j,dt=age-lag,pass=.27+.09*Math.sin(j*8.12)**2
     if(dt<0||dt>.92)continue
     const u=dt/pass,side=j%2?1:-1
     const k=S(impact+lag+pass,3.24,3.96)
     const targetX=12.93+5.21*k+side*(.39+1.22*Math.cos(j*4)**2)
     const targetY=10.21-4.27*k-.94*(1-S(impact+lag+pass,3.49,3.75))+1.16*Math.sin(3.7*j)
     const targetZ=6.69+8.11*k+1.52
     const w=(.055+.112*Math.sin(j)**2)*(1-S(dt,.59,.92))
     shard(origin.x+(targetX-origin.x)*u,origin.y+(targetY-origin.y)*u+dt*(pass-dt)*11,origin.z+(targetZ-origin.z)*u,w,w*(3+7*Math.cos(j)**2),w*.7,j*3+dt*9,j+dt*7)
    }
   }
   for(let j=0;j<32;j++){
    const ang=j*2.4,life=age-.14*Math.sin(ang*1.6)**2
    if(life<=0||life>1.26)continue
    const r=(1-Math.exp(-life*5))*(1.1+4.28*Math.cos(j*2.7)**2)
    const x=origin.x+r*Math.cos(ang),y=origin.y+life*(5+9*Math.sin(j*4.32)**2-3*life),z=origin.z+r*Math.sin(ang)
    puff(x,y,z,(1.1+(i===0?3.26:5.1)*S(life,0,.32))*(.72+.55*Math.sin(j)**2),life*(.71+.42*Math.cos(j)**2),j*3.7)
    const w=.036+.081*Math.cos(j*3)**2
    shard(x+r*Math.cos(ang),y+life*(7-14*life),z+r*Math.sin(ang),w,w*(5+10*Math.cos(ang)**2),w,ang+life*9,ang)
   }
  }
  tex.needsUpdate=true;update(planks,np);update(splints,ns);update(fire,nf)
 }
}
