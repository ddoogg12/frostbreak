import * as T from 'three'
import data from './spray.json'
const bytes=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0)).buffer
export function magma(group,red){
 const u={value:0},hot={value:0}
 red.traverse(o=>{
  if(!o.isMesh)return
  o.frustumCulled=false
  if(!o.name.startsWith('Lava'))return
  const m=o.material
  m.onBeforeCompile=s=>{
   s.uniforms.clock=u;s.uniforms.hot=hot
   s.vertexShader='uniform float clock,hot;varying vec3 q;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   q=(position-vec3(.73,1.61,.314))*13.;
   float b=sin(4.5*q.x-12.*clock+cos(q.y*4.2))*sin(q.z*4.7+sin(q.x*3.)-5.*clock);
   transformed+=normal*(.002+.006*hot)*b;
   `)
   s.fragmentShader='uniform float clock,hot;varying vec3 q;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 p=q;p.x-=clock*.73;
    float a=sin(2.32*p.x+1.45*sin(p.y*3.12+clock)+.66*sin(p.z*4.1));
    float b=cos(3.16*p.z+2.*sin(p.y*2.3+1.4*a+clock*.83));
    float f=abs(.62*a+.53*b+.23*sin(5.9*p.y+2.*b)+.13*sin(9.*p.x+5.*p.z+clock));
    float edge=1.-smoothstep(.03,.37+.07*hot,f);
    float core=1.-smoothstep(.0,.116,f);
    float lava=.36+.48*hot+.1*sin(clock*12.+p.x*3.);
    outgoingLight=.13*outgoingLight+vec3(.045,.004,.003)+lava*vec3(1.45,.038,.001)*edge+core*core*vec3(1.6,.44,.018)*lava;
    #include <opaque_fragment>
   `)
  }
 })
 const track=new Int16Array(bytes(data[0])),info=new Float32Array(bytes(data[1])),n=info.length/3
 const fluid=new T.ShaderMaterial({
 vertexShader:`varying vec3 viewN;varying vec3 l;varying vec3 pigment;
 void main(){l=position;viewN=normalize(normalMatrix*mat3(instanceMatrix)*normal);
 pigment=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 viewN;varying vec3 l;varying vec3 pigment;
 void main(){
 float heat=pigment.g;
 float n=abs(sin(l.x*4.+cos(l.y*4.)+l.z*2.));
 float shine=pow(max(0.,dot(normalize(viewN),normalize(vec3(.3,.7,.6)))),9.);
 float skin=smoothstep(.06,.73,n)*(.62+.38*viewN.y);
 vec3 col=mix(vec3(.22,.012,.007),vec3(1.,.24,.018),clamp(heat*1.33+skin*.6-.25,0.,1.));
 col+=vec3(.8,.48,.15)*((1.-skin)*heat*heat+shine*.56);
 gl_FragColor=vec4(col,1.);
 }`})
 const mesh=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),fluid,3*n+40)
 const halo=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
 transparent:true,blending:T.AdditiveBlending,depthWrite:false,
 vertexShader:`varying vec2 disk;void main(){disk=uv*2.-1.;vec4 view=modelViewMatrix*vec4(instanceMatrix[3].xyz,1.);
 view.xy+=position.xy*instanceMatrix[0].x;gl_Position=projectionMatrix*view;}`,
 fragmentShader:`varying vec2 disk;void main(){float a=max(0.,1.-dot(disk,disk));gl_FragColor=vec4(1.,.128,.011,.145*a*a*a);}`
 }),3*n+40)
 const matrix=new T.Matrix4();halo.frustumCulled=false;halo.renderOrder=4;group.add(halo)
 mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(mesh)
 const fire=new T.PointLight(0xff4f13,0,1.8);group.add(fire)
 const elbow=red.getObjectByName("ElbowR"),origin=new T.Vector3(),end=new T.Vector3(),prev=new T.Vector3()
 const wrist=red.getObjectByName('WristR'),o=new T.Object3D(),p=new T.Vector3(),q=new T.Vector3(),v=new T.Vector3(),up=new T.Vector3(0,1,0),tint=new T.Color()
 const read=(i,f,d)=>d.fromArray(track,3*(f*n+i))
 const smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
 let count
 function draw(x,y,z,r,vel,k){
  o.position.set(x,y,z);o.scale.set(r,r+Math.min(r*2.65,vel.length()*.71),r);o.quaternion.setFromUnitVectors(up,vel.normalize());o.updateMatrix()
  matrix.makeScale(8*r,8*r,8*r);matrix.setPosition(x,y,z);halo.setMatrixAt(count,matrix);mesh.setMatrixAt(count,o.matrix);mesh.setColorAt(count++,tint.setRGB(1,k,0))
 }
 return (t,preview=false)=>{
  u.value=t;hot.value=.12+.88*(smooth(t,.5,1.8)-smooth(t,2.3,3.46))
  wrist.getWorldPosition(fire.position);fire.position.x+=.045;fire.position.z+=.19
  fire.intensity=hot.value*(.42+.11*Math.sin(t*51)+.74*Math.exp(-Math.abs(t-1.84)*11))
  count=0
  elbow.getWorldPosition(origin);wrist.getWorldPosition(end)
  for(let i=0;i<36;i++){
   const phase=(i*.618+t*(1.76+i%3*.21))%1,ang=i*2.4+phase*1.2
   const r=(.005+.011*Math.sin(phase*Math.PI))*hot.value
   const h=.099+.019*phase
   p.lerpVectors(origin,end,.09+.88*(i%13)/13)
   q.subVectors(end,origin).normalize()
   v.set(0,Math.cos(ang),Math.sin(ang));v.addScaledVector(q,-v.dot(q)).normalize()
   p.addScaledVector(v,h)
   draw(p.x,p.y,p.z,r,v.multiplyScalar(r*.49),.3+.69*phase)
  }
  for(let j=0;!preview&&j<2;j++){
   const age=(t-(j?2.22:1.8))*(j?1.27:.98)
   if(age<0||age>=1.5)continue
   const f=Math.min(89,Math.floor(age*60)),w=age*60-f
   for(let i=0;i<n;i++){
    if(age<info[3*i])continue
    read(i,f,p);read(i,f+1,q);v.subVectors(q,p);p.lerp(q,w).multiplyScalar((j?.056:.039)/190)
    const rad=info[i*3+1]*(j?.032:.025)*(1-smooth(age,.58,1.5))
    p.x*=.94;v.x*=.94;const y=1.55+p.y
    if(y<-.04||p.z>1.04&&p.z<1.37&&Math.abs(p.x)<.13)continue
    draw(p.x,y,.28+p.z,rad,v.multiplyScalar(.00031),Math.min(1,info[3*i+2]*(1-age*.74)))
    if(i%13&&age<.225&&age>=info[3*(i-1)]&&prev.distanceToSquared(p)<.0064&&count<3*n+36){
      q.lerpVectors(prev,p,.5)
      draw(q.x,1.55+q.y,.28+q.z,rad*.71,v.subVectors(prev,p).multiplyScalar(.65),.78)
    }
    prev.copy(p)
   }
  }
  halo.count=count;halo.instanceMatrix.needsUpdate=true;mesh.count=count;mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
 }
}
