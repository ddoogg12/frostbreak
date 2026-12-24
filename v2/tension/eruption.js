import * as T from 'three'
import {tracks,deflect,drop,impacts} from './iceContact.js'
import cache from './glacier55.json' with {type:'json'}

// V1 Bullet cache. The original point (-44,-6,10) meets the fist in head-on flight.
import {flashSpray} from './spray26.js'
import {volume} from './volume.js'
export function eruption(group,cacheIce,steam){
 const fog=volume(group,steam,false,true),thermal=new Uint8Array(cacheIce)
 const {cells,hits}=cache,root=new T.Group();group.add(root)
 root.scale.setScalar(.121);root.position.set(6.294,3.096,-.89)
 const vertices=[],indices=[],edges=[],delays=[]

 const offsets=[]
 for(const [p,v,faces,shell] of cells){
  const start=vertices.length/3;offsets.push(start)
  for(const q of v)vertices.push(...q)
  for(const f of faces)for(let j=2;j<f.length;j++)indices.push(start+f[0],start+f[j-1],start+f[j])
  for(const f of shell)for(let i=0;i<f.length;i++){
   for(const j of [f[i],f[(i+1)%f.length]]){
    let [x,y,z]=v[j].map((a,k)=>a+p[k])
    edges.push(x*1.003,y*1.003,z*1.003);delays.push(Math.hypot(x+44,y+6,z-10)*.0049)
   }
  }
 }
 offsets.push(vertices.length/3)
 const geo=new T.BufferGeometry(),local=new Float32Array(vertices),attr=new T.BufferAttribute(new Float32Array(local.length),3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',attr);geo.setIndex(indices)
 const wet=new T.BufferAttribute(new Float32Array(attr.count),1).setUsage(T.DynamicDrawUsage)
 if(thermal.length!==attr.count*33)throw Error('Invalid melt cache')
 geo.setAttribute('melt',wet)
 const age={value:-2}
 const ice=new T.Mesh(geo,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{age},
 vertexShader:`attribute float melt;varying float wetness;varying vec3 w;void main(){wetness=melt;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
 fragmentShader:`varying float wetness;varying vec3 w;uniform float age;void main(){
 vec3 n=normalize(cross(dFdx(w),dFdy(w)));
 float rim=1.-abs(dot(n,normalize(cameraPosition-w)));
 float light=dot(n,normalize(vec3(-.41,.86,.31)))*.5+.5;
 float frost=.5+.25*sin(w.y*11.+sin(w.z*3.)+w.x*1.3)+.25*sin(8.*w.x+6.*w.z);
 vec3 color=mix(vec3(.022,.18,.31),vec3(.69,.941,1.),light*light+.09*frost+.35*rim*rim);
 color+=vec3(.11,.23,.24)*smoothstep(4.,7.,w.y);
 color+=vec3(1.,.31,.08)*exp(-1.3*distance(w,vec3(.97,2.37,.32)))*max(0.,1.-abs(age)*3.);
 float film=smoothstep(.003,.18,wetness)*smoothstep(-.01,.065,age);
 float hot=exp(-max(.0,age)*2.5);
 float shine=pow(max(0.,dot(n,normalize(normalize(cameraPosition-w)+vec3(.12,.8,.37)))),32.);
 color=mix(color,color*.51+vec3(.02,.16,.23)+shine*vec3(.93,1.,1.)+rim*rim*.54,film);
 color+=vec3(1.,.29,.055)*film*(.4+.66*frost)*hot;
 gl_FragColor=vec4(color,1.);}`}))
 ice.frustumCulled=false;root.add(ice)
 const lines=new T.BufferGeometry()
 lines.setAttribute('position',new T.Float32BufferAttribute(edges,3));lines.setAttribute('delay',new T.Float32BufferAttribute(delays,1))
 const seams=new T.LineSegments(lines,new T.ShaderMaterial({uniforms:{age},transparent:true,depthWrite:false,
 vertexShader:`attribute float delay;varying float d;void main(){d=delay;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying float d;uniform float age;void main(){gl_FragColor=vec4(.7,.99,1.,smoothstep(-.18,.01,age-d)*(1.-smoothstep(.04,.3,age)));}`}))
 root.add(seams)
 const dust=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xdffaff}),hits.length*2)
 dust.frustumCulled=false;root.add(dust)
 const m=new T.Matrix4(),p=new T.Vector3(),q=new T.Quaternion(),v=new T.Vector3()
 const stride=cells.length*7
 const spray=flashSpray(group,thermal,attr.count,(j,t)=>{
  let n=0
  while(offsets[n+1]<=j)n++
  const a=Math.round(2.2+t*31)*stride+n*7
  q.set(tracks[a+3],tracks[a+4],tracks[a+5],tracks[a+6]).normalize()
  p.set(tracks[a],tracks[a+1],tracks[a+2]).multiplyScalar(1/64)
  return v.fromArray(local,j*3).applyQuaternion(q).add(p).multiplyScalar(.159).add(new T.Vector3(9.23,3.34,-1.27))
 })
 let last=-1,wasBattle=false
 return (active,dt,battle=false,grow=1)=>{
  root.scale.setScalar(battle?.159:.121)
  root.position.set(battle?9.23:6.294,battle?3.34:3.096,battle?-1.27:-.89)
  root.position.y-=12*(1-grow)
  fog(active?dt+(battle?1.35*T.MathUtils.smoothstep(dt,.14,.63):0):-1);spray(active&&battle?dt:-1)
  root.visible=active;if(!active)return
  age.value=dt
  seams.visible=dt>-.18&&dt<.30
  const f=Math.min(91.999,Math.max(0,dt*31+2.2)),i=Math.floor(f),u=f-i
  if(f===last&&battle===wasBattle)return
  wasBattle=battle
  last=f
  const phase=T.MathUtils.clamp(dt*30,0,31.9999),sample=Math.floor(phase),mix=phase-sample
  const base=sample*attr.count
  const read=j=>tracks[j]*(1-u)+tracks[j+stride]*u
  const shrink=1-.53*T.MathUtils.smoothstep(dt,.19,1.48)
  for(let n=0;n<cells.length;n++){
   const a=i*stride+n*7
   p.set(read(a),read(a+1),read(a+2)).multiplyScalar(1/64)
   q.set(read(a+3),read(a+4),read(a+5),read(a+6)).normalize()
   // Clear the foreground by letting the near fragments fall through the broken shelf.
   if(battle&&dt>.44)p.y-=drop(p.x,dt)
   if(battle&&!impacts.has(n)&&dt>.32) p.y-=28*T.MathUtils.smoothstep(dt,.32,.78)*T.MathUtils.smoothstep(p.z,13,22)
   if(battle)deflect(n,dt,p,q)
   for(let j=offsets[n];j<offsets[n+1];j++){
    const d=dt<=0?0:(thermal[base+j]*(1-mix)+thermal[base+attr.count+j]*mix)/255
    wet.array[j]=d
    v.fromArray(local,j*3).applyQuaternion(q).multiplyScalar(shrink*(1-d)).add(p).toArray(attr.array,j*3)
   }
  }
  attr.needsUpdate=wet.needsUpdate=true
  let count=0
  for(const [frame,a,b] of hits){
   const t=(f-frame)/30;if(t<0||t>.84)continue
   for(const n of [a,b]){
    const k=frame*stride+n*7,r=(.14+.87*((n*17)%23)/23)*(1-t/.84)
    m.makeScale(r,r*.54,r*1.48).setPosition(tracks[k]/64+t*(31*Math.cos(n)-15),tracks[k+1]/64+t*(28*Math.sin(n)-21*t),tracks[k+2]/64+t*(18+36*Math.cos(n*3)))
    dust.setMatrixAt(count++,m)
   }
  }
  dust.count=count;dust.visible=count>0
  if(count){
   dust.instanceMatrix.clearUpdateRanges()
   dust.instanceMatrix.addUpdateRange(0,count*16)
   dust.instanceMatrix.needsUpdate=true
  }
 }
}
