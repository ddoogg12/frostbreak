import {simulation} from './physics.js'
import * as T from 'three'
import {track} from './flight.js'
import {ConvexGeometry} from 'three/examples/jsm/geometries/ConvexGeometry.js'
export function glacier(scene,data){
 let seed=39
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const V=T.Vector3,o=new T.Object3D(),ice=new T.ShaderMaterial({
 uniforms:{age:{value:0}},vertexShader:`varying vec3 pos,norm,local;void main(){
 local=position;pos=(instanceMatrix*vec4(position,1.)).xyz;
 mat3 m=mat3(instanceMatrix);norm=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
 gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
 fragmentShader:`uniform float age; varying vec3 pos,norm,local;
 void main(){
 vec3 ray=cameraPosition-pos;float r=length(ray);ray/=r;
 vec3 N=normalize(norm);float rim=pow(1.-abs(dot(N,ray)),3.);
 vec3 q=local*.48+pos*.021;
 float band=q.x*1.2+q.z*.75+q.y*1.22+.29*sin(q.y*4.+q.x*2.)+.09*sin(q.x*11.+q.y*17.+q.z*12.);
 float strike=age-5.23-length(pos.xz)*.046;
 float pulse=exp(-abs(strike)*4.);
 float branch=abs(sin(dot(q,vec3(2.31,-1.8,1.7))+.29*sin(band*6.)+.11*sin(q.z*14.+q.x*22.)));
 float crack=(1.-smoothstep(.01,.032+fwidth(branch),branch))*smoothstep(-.15,.12,strike);
 float thread=abs(sin(band*1.6+.63*sin(3.*band+pos.y*.37)));
 float seam=1.-smoothstep(.0,.024+fwidth(thread),thread);
 float sun=max(0.,dot(N,normalize(vec3(-.52,.81,.34))));
 vec3 c=mix(vec3(.012,.115,.24),vec3(.13,.62,.83),.14+.52*sun+.11*clamp(local.y,-1.,1.)+.09*sin(band));
 c+=vec3(.42,.71,.83)*(rim*.74+.095*seam+(.09+.8*pulse)*crack+.24*pulse+.51*pow(sun,8.));
 c=mix(c,vec3(.84,.96,1.),smoothstep(.44,.96,N.y)*.86);
 gl_FragColor=vec4(mix(c,vec3(.57,.8,.95),smoothstep(12.,106.,r)),1.);
 #include <colorspace_fragment>
 }`})
 const simulate=simulation(scene,ice,data)
 const rocks=[]
 for(let i=0;i<3;i++){
  const pts=[]
  for(let j=0;j<8;j++)for(let s of [-1,1]){
   let a=j*.7854,l=.64+rnd()*.39
   pts.push(new V(Math.sin(a)*l+.17*s,s*(.53+rnd()*.46),Math.cos(a)*l))
  }
  const geo=new ConvexGeometry(pts)
  const batch=new T.InstancedMesh(geo,ice,92);batch.frustumCulled=false;scene.add(batch)
  const items=[]
  for(let j=0;j<92;j++){
   const side=j%2?1:-1,z=-7-rnd()*149,h=3+rnd()**2*23
   items.push([side*(15+rnd()*8),rnd()*4+h*.39,z,1+rnd()*3.2,h,2+rnd()*4,side,rnd(),rnd()])
  }
  rocks.push([batch,items])
 }
 for(const [batch,items] of rocks){
  items.forEach(([x,y,z,w,h,d,s,a,b],j)=>{
   o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(a*.34-.17,b*3,s*.18*b)
   o.updateMatrix();batch.setMatrixAt(j,o.matrix)
  })
 }
 return (t,z,check)=>{ice.uniforms.age.value=t;simulate(t,z,check)}
}
