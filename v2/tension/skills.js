import * as T from 'three'
export async function technique(scene,camera,model,mixer,cast){
 let skill=0,t=0,area=5,angle=0
 const fx=[]
 model.traverse(o=>{if(o.name.startsWith("FX_")||o.name.startsWith("FrostSkin"))fx.push(o)})
 const bird=model.getObjectByName('FX_Pheasant')
const coldClock={value:0}
const targetBones=['UpperArmR','ForearmR','HandR','Index3R'].map(n=>model.getObjectByName(n))
const path=targetBones.map(()=>new T.Vector3())
const hazeCount=44,hazePos=new Float32Array(hazeCount*3),hazeMeta=new Float32Array(hazeCount*3)
async function loadFlow(){
 const compressed=Uint8Array.from(atob('GASDATA'),s=>s.charCodeAt(0))
 const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))
 const raw=new Uint8Array(await new Response(stream).arrayBuffer())
 if(raw.length!==3145728)throw Error('Jet volume size')
 const atlas=new T.Data3DTexture(raw,128,128,192)
 atlas.format=T.RedFormat;atlas.type=T.UnsignedByteType;atlas.minFilter=atlas.magFilter=T.LinearFilter
 atlas.unpackAlignment=1;atlas.generateMipmaps=false;atlas.needsUpdate=true
 const uniforms={density:{value:atlas},base:{value:new T.Vector3()},next:{value:new T.Vector3()},fraction:{value:0},strength:{value:0},cam:{value:new T.Vector3()}}
 const shader=new T.ShaderMaterial({uniforms,transparent:true,depthTest:false,depthWrite:false,side:T.BackSide,premultipliedAlpha:true,
 vertexShader:`varying vec3 xyz;
 void main(){xyz=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`precision highp sampler3D;
 varying vec3 xyz;
 uniform sampler3D density;uniform vec3 cam,base,next;uniform float fraction,strength;
 void main(){
  vec3 d=normalize(xyz-cam);
  vec3 nearP=(-.5*sign(d)-cam)/(d+vec3(.000001));
  float enter=max(0.,max(nearP.x,max(nearP.y,nearP.z)));
  float len=length(xyz-cam)-enter;
  if(len<.001)discard;
  float ds=len/26.;
  vec3 q=cam+d*(enter+.5*ds)+.5;
  float absorb=0.,ridge=0.;
  for(int i=0;i<26;i++){
   vec3 uv=(q*vec3(31.,31.,63.)+.5)/vec3(128.,128.,192.);
   float a=texture(density,base+uv).r;
   float b=texture(density,next+uv).r;
   float rho=mix(a*a,b*b,fraction);
   float feather=smoothstep(0.,.08,min(q.z,1.-q.z))*smoothstep(0.,.14,.5-max(abs(q.x-.5),abs(q.y-.5)));
   feather*=.24+.76*smoothstep(.06,.41,q.z);
   absorb+=rho*feather;
   ridge+=sqrt(rho)*feather;
   q+=d*ds;
  }
  float thick=1.-exp(-absorb*ds*strength);
  float thin=1.-exp(-ridge*ds*strength*.4);
  gl_FragColor=vec4(vec3(.25,.7,.95)*thin+vec3(.65,.69,.72)*thick,clamp(.44*thin+.75*thick,0.,1.));
 }`})
 const volume=new T.Mesh(new T.BoxGeometry(1,1,1),shader)
 volume.visible=false;volume.frustumCulled=false;volume.renderOrder=3;scene.add(volume)
 const tile=(n,p)=>p.set((n%4)/4,((n>>2)%4)/4,Math.floor(n/16)/3)
 const frames=FLOWTRS
 return f=>{
  volume.visible=skill===0&&area!==3&&area!==1&&area!==2&&f>=58&&f<105
  if(!volume.visible)return
  const n=Math.floor(f)-58,w=f-58-n,A=frames[n],B=frames[n+1]
  tile(n,uniforms.base.value);tile(n+1,uniforms.next.value);uniforms.fraction.value=w
  const L=i=>A[i]+(B[i]-A[i])*w
  volume.position.set(L(0),L(1),L(2));volume.scale.set(L(3),L(3),L(4))
  uniforms.strength.value=L(5)*1.85
  volume.worldToLocal(uniforms.cam.value.copy(camera.position))
 }
}
const gasFlow=await loadFlow()

const vaporGeo=new T.InstancedBufferGeometry()
const plane=new T.PlaneGeometry(1,1)
vaporGeo.index=plane.index
vaporGeo.setAttribute('position',plane.attributes.position)
vaporGeo.setAttribute('uv',plane.attributes.uv)
vaporGeo.setAttribute('centerP',new T.InstancedBufferAttribute(hazePos,3).setUsage(T.DynamicDrawUsage))
vaporGeo.setAttribute('mistData',new T.InstancedBufferAttribute(hazeMeta,3).setUsage(T.DynamicDrawUsage))
const vaporMat=new T.ShaderMaterial({
 transparent:true,blending:T.AdditiveBlending,depthWrite:false,
 vertexShader:`attribute vec3 mistData,centerP;varying vec2 v,tex;
 void main(){
 vec4 p=modelViewMatrix*vec4(centerP,1.);
 p.xy+=position.xy*mistData.x*vec2(1.45,1.);
 gl_Position=projectionMatrix*p;
 v=mistData.yz;tex=uv*2.-1.;}`,
 fragmentShader:`varying vec2 v,tex;
 void main(){
 vec2 p=tex;float d=dot(p,p);
 if(d>1.)discard;
 float gust=sin(6.*p.y+v.y+1.3*sin(p.x*4.+v.y));
 float wisps=cos(16.*p.y+3.*p.x+gust*2.-v.y);
 float a=(1.-d)*(1.-d)*(.69+.24*gust+.07*wisps);
 gl_FragColor=vec4(.52,.9,1.,v.x*a);}`})
const vapor=new T.Mesh(vaporGeo,vaporMat);vapor.frustumCulled=false;scene.add(vapor)
const scratch=new T.Vector3(),windVector=new T.Vector3()
function frost(f){
 coldClock.value=f/30
 vapor.visible=skill===0&&area!==1&&area!==3&&f>33&&f<121
 if(!vapor.visible)return
 for(let j=0;j<4;j++)targetBones[j].getWorldPosition(path[j])

 const N=hazeCount
 vaporGeo.instanceCount=N
 for(let i=0;i<N;i++){

  const v=(i*.618034+f*.022)%1
  const a=i*2.399+f*.126+Math.sin(i*18.71)
  let size,alpha

   const u=Math.min(2.999,v*3),j=Math.floor(u)
   scratch.lerpVectors(path[j],path[j+1],u-j)
   const radius=.079-.042*v+.017*Math.cos(a*2)
   scratch.x+=radius*Math.cos(a);scratch.y+=radius*Math.sin(a);scratch.z+=.035*Math.cos(2*a)
   size=.117+.125*(1-v)
   alpha=.073*smooth(32+26*v,39+26*v,f)*(1-smooth(85,110,f))

  scratch.toArray(hazePos,i*3);hazeMeta[3*i]=size;hazeMeta[3*i+1]=alpha;hazeMeta[3*i+2]=a
 }
 vaporGeo.attributes.centerP.needsUpdate=true;vaporGeo.attributes.mistData.needsUpdate=true
}
// Only the distant silhouette needs fewer radial segments. Keep the original
// high detail index for all close and hand inspection views.
const hair=model.getObjectByName('ringlets0')
const hairGeo=hair.geometry, originalIndex=hairGeo.index
function silhouette(){
 let data=originalIndex.array, out=[]
 for(let o=0;o<data.length;){
  let start=data[o]
  if(start%6===0&&data[o+2]===start+6&&data[o+35]===start+11&&data[o+31]===start){
   for(let i of [0,2,4]){
    let j=(i+2)%6
    out.push(start+i,start+j,start+i+6,start+j,start+j+6,start+i+6)
   }
   o+=36
  }else{out.push(data[o],data[o+1],data[o+2]);o+=3}
 }
 return new T.Uint16BufferAttribute(out,1)
}
const farIndex=silhouette()

const glaze=new Set()
for(const o of fx)if(o.material&&!glaze.has(o.material)){
 const m=o.material;glaze.add(m)
 m.onBeforeCompile=shader=>{
 shader.uniforms.iceTime=coldClock;shader.vertexShader='varying vec3 frostPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfrostPoint=position;')
 shader.fragmentShader='uniform float iceTime;varying vec3 frostPoint;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
 vec3 cell=frostPoint*vec3(21.,17.,20.);
 float flow=iceTime*7.;
 float bands=cell.z+abs(cell.x)*.72+1.3*sin(cell.y*.74-flow*.4)+.6*sin(cell.z*.8+cell.x*.3-flow);
 float vein=pow(max(0.,cos(bands-flow)),6.);
 float glow=.5+.5*cos(.46*bands-flow*.7+sin(cell.x*.38));
 float clarity=smoothstep(.09,.42,diffuseColor.g);
 outgoingLight+=clarity*(vec3(.18,.28,.36)*vein+vec3(.12,.21,.25)*glow);
 
 float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
 float crystal=abs(sin(cell.x+cell.z*.87+sin(cell.y*1.21)+sin(cell.x*.43)*1.4));
 float line=1.-smoothstep(.005,.055+min(.1,fwidth(crystal)*.37),crystal);
 float fleck=smoothstep(.55,.99,sin(cell.y+.55*cell.z+cos(cell.x)));
 outgoingLight+=clarity*vec3(.32,.62,.74)*(rim*.83+line*fleck*.62);
 outgoingLight=mix(outgoingLight,vec3(.77,.96,1.),.17*fleck);
 #include <opaque_fragment>
 `)
 }
}

// Frozen fraction crossing times, Blender vertex order expanded at glTF seams.
const frozen=new Uint16Array(Uint8Array.from(atob('FREEZEDATA'),c=>c.charCodeAt(0)).buffer)
let offset=0
const plumage=['FX_IceBreast','FX_Wing-1','FX_Wing1'].map(n=>model.getObjectByName(n))
const ice=plumage[0].material.clone(),baseShader=plumage[0].material.onBeforeCompile
ice.customProgramCacheKey=()=>'plumage11'
ice.onBeforeCompile=shader=>{
 baseShader(shader)
 shader.vertexShader='attribute float freezeAt; varying float age; uniform float iceTime;\n'+shader.vertexShader.replace('frostPoint=position;', 'frostPoint=position; age=iceTime*30.-freezeAt/256.;')
 shader.fragmentShader='varying float age;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
 #include <clipping_planes_fragment>
 if(age<-.14) discard;
 `).replace('#include <opaque_fragment>',`
 float edge=1.-smoothstep(-.14,1.55,age);
 outgoingLight=mix(outgoingLight,vec3(.53,1.16,1.46),edge*.88);
 #include <opaque_fragment>
 `)
}
for(const o of plumage){
 const end=offset+o.geometry.attributes.position.count
 o.geometry.setAttribute('freezeAt',new T.BufferAttribute(frozen.subarray(offset,end),1))
 o.material=ice;offset=end
}
if(offset!==frozen.length)throw Error('Invalid ice time map')

const eye=new T.Vector3(),focus=new T.Vector3()
const smooth=(a,b,v)=>{let x=T.MathUtils.clamp((v-a)/(b-a),0,1);return x*x*(3-2*x)}
function director(){
 const f=t*30+1, travel=smooth(68,98,f), recovery=smooth(121,146,f)
 const wide=Math.max(1,1.58/camera.aspect)
 if(skill===0){
 const u=smooth(23,66,f),v=smooth(66,94,f)*(1-recovery),s=travel*(1-recovery)
 focus.set(-.1-.18*u,1.62-.13*u,.22+.38*u)
 if(bird)focus.lerp(bird.position,v)
 const build=smooth(59,72,f)-smooth(74,84,f)
 focus.z+=.23*build;focus.y-=.046*build+.1*u*(1-v)
 let dist=(3.56+.48*u+13.35*s+3.2*(v-s)-.24*build)*wide
 let a=.26+.61*u-.68*s+.32*(smooth(71,81,f)-smooth(81,94,f))
 eye.set(dist*Math.sin(a),.22+1.75*s,dist*Math.cos(a))
 const pass=smooth(102,120,f)
 if(f>102){
  const hold=1-smooth(118,146,f)
  focus.lerp(new T.Vector3(-.45,1.78,12.8),pass*hold)
  eye.lerp(new T.Vector3(1.3,-.12,6.5*Math.min(1.2,wide)),pass*hold)
 }
 }else if(skill===1){
 const v=smooth(16,46,f)-smooth(80,115,f)
 focus.set(0,1.37+.34*v,.21+.95*(smooth(53,76,f)-smooth(76,105,f)))
 eye.set(.92+3.4*v,.24+1.6*v,6.3+1.6*v).multiplyScalar(wide)
 }else{
 const v=smooth(46,86,f)-smooth(115,149,f)
 focus.set(0,1.28-.79*v+.35*(smooth(3,38,f)-smooth(39,61,f)),.13+.55*v)
 eye.set(1.95+1.75*v,.42+5.74*v,6.2+5.7*v).multiplyScalar(wide)
 }
 eye.applyAxisAngle(new T.Vector3(0,1,0),angle*Math.PI/2-(angle===1?Math.PI/4:angle===2?Math.PI/2:angle===3?Math.PI/2:0))
 camera.position.copy(eye).add(focus);camera.lookAt(focus)
}
// Ice chips in the wake. A single instanced draw, no per-frame geometry creation.
const shards=new T.InstancedMesh(new T.OctahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xc4faff,transparent:true,opacity:.62,depthWrite:false,blending:T.AdditiveBlending}),144)
shards.instanceMatrix.setUsage(T.DynamicDrawUsage);shards.frustumCulled=false;scene.add(shards)
const chip=new T.Object3D()
function mist(f){
 const power=skill===0?smooth(52,76,f)-smooth(114,132,f):skill===1?smooth(26,50,f)-smooth(78,99,f):smooth(51,76,f)-smooth(113,146,f)
 shards.visible=power>.01&&area!==1&&area!==3
 if(!shards.visible)return
 const N=area===2?16:skill===0?44:144;shards.count=N
 for(let i=0;i<N;i++){
  const a=i*2.39996+f*.054+Math.sin(i*12.32)*.82,b=((i*47%239)/239+f*(.013+.004*(i%4))+.06*Math.sin(i*3.51)+1)%1,h=Math.sin(b*Math.PI)
  let radius=(.07+.46*b)*(.83+.27*Math.cos(i*32.13)),size=.009*(1+(i%5)*.3)*power*h
  if(skill===0){
   const v=smooth(67,94,f)
   radius*=.34+v*4.5
   chip.position.set(-.32+Math.sin(a)*radius,1.48+Math.cos(a)*radius,.25+b*.82+Math.max(0,bird.position.z-.8)*b)
   size*=.26+v*1.2
  }else if(skill===1)chip.position.set(Math.sin(a)*1.45,1.29+Math.cos(a)*1.38,b*6)
  else{radius*=10;chip.position.set(Math.cos(a)*radius,h*(.2+i%7*.16),Math.sin(a)*radius+.7)}
  chip.rotation.set(.1*Math.sin(a),.1*Math.cos(a),a)
  chip.scale.set(size*.45,size,skill===2?size:5*size);chip.updateMatrix();shards.setMatrixAt(i,chip.matrix)
 }
 shards.instanceMatrix.needsUpdate=true
}

 return function preview(at){
 skill=at<0?3:Math.min(2,Math.floor(at/5));t=at%5
 if(at<0){vapor.visible=shards.visible=false;gasFlow(0);for(const a of fx)a.visible=false;return}
 camera.fov=28;camera.updateProjectionMatrix()
 const atOffset=Math.min(14.99999,skill*5+t+1/30);if(atOffset>=mixer.time)mixer.update(atOffset-mixer.time);else mixer.setTime(atOffset);
 cast.clip(at)
 for(let o of fx){
  o.visible=o.name.startsWith('FrostSkin')?o.morphTargetInfluences.some(v=>v>.02):o.scale.x>.001
  if(o===bird&&area===2)o.visible=false
 }
 const f=t*30+1
 if(skill===0){plumage[0].visible=f>64.5;plumage[1].visible=plumage[2].visible=f>69.6}
 if(bird&&area===5&&skill===0&&f>126)bird.visible=false
 
 if(area===5)director()
 mist(f);frost(f);
 gasFlow(f)
 }
}