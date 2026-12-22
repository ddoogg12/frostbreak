import {spray} from './spray'
import * as T from 'three'
// The cache is in head space. Retain only one dynamic vertex/index buffer on the GPU.
export function mantle(h,clock,buffer,materialBase){
 const frames=[]
 let offset=0,maxV=0,maxI=0
 while(offset<buffer.byteLength){
  const [n,m]=new Uint16Array(buffer,offset,2);offset+=4
  const v=new Int16Array(buffer,offset,n*3);offset+=n*6
  const index=new Uint16Array(buffer,offset,m*3);offset+=m*6
  const vel=new Int8Array(buffer,offset,n*3);offset+=n*3+(n%2)
  frames.push({v,index,vel});maxV=Math.max(maxV,n);maxI=Math.max(maxI,m*3)
 }
 if(frames.length!==60)throw Error('Invalid face FLIP cache')
 const geo=new T.BufferGeometry()
 const pos=new T.BufferAttribute(new Int16Array(maxV*3),3).setUsage(T.DynamicDrawUsage)
 const speed=new T.BufferAttribute(new Int8Array(maxV*3),3).setUsage(T.DynamicDrawUsage)
 const idx=new T.BufferAttribute(new Uint16Array(maxI),1).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',pos);geo.setAttribute('speed',speed);geo.setIndex(idx)
 const phase={value:0}
 const material=new T.ShaderMaterial({uniforms:{clock,phase},side:T.FrontSide,
 vertexShader:`attribute vec3 speed;uniform float phase;varying vec3 p,w;
 void main(){
  p=position*.0001+speed*(phase/1200.);
  w=(modelMatrix*vec4(p,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
 }`,
 fragmentShader:`varying vec3 p,w;uniform float clock;
 float f(vec3 a){return dot(sin(a),cos(a.zxy));}
 void main(){
  vec3 n=normalize(cross(dFdx(w),dFdy(w)));
  vec3 V=normalize(cameraPosition-w);
  float edge=1.-clamp(dot(n,V),0.,1.);
  vec3 a=p*vec3(7.7,5.3,6.5)+vec3(1.3,2.1,.18)*clock;
  a+=.72*sin(a.yzx*1.25+clock*1.7)+.22*sin(3.7*a.zxy-clock*2.);
  float crust=abs(f(a)+.27*f(a*2.9)+.082*f(a*6.8));
  float heat=1.-smoothstep(.03,1.48,crust);
  vec3 c=mix(vec3(.125,.012,.005),vec3(.96,.048,.002),smoothstep(.07,.52,heat));
  c=mix(c,vec3(1.,.62,.045),smoothstep(.72,1.,heat));
  c+=vec3(.5,.123,.017)*edge*edge+vec3(.4,.31,.14)*pow(max(0.,dot(n,normalize(V+vec3(.36,.8,.52)))),18.);
  gl_FragColor=vec4(c,1.);
 }`})
 const surface=new T.Mesh(geo,material)
 surface.frustumCulled=false;h.add(surface)
 const molten=materialBase.clone();molten.uniforms.time=clock
 molten.vertexShader=molten.vertexShader.replace('p=position;', 'p=position*.12+instanceMatrix[3].xyz;')
 molten.fragmentShader=molten.fragmentShader.replace('vec4(c,1.)','vec4(c*.65+vec3(.43,.08,.01),1.)')
 const scatter=spray(h,frames,molten)
 let last=-1
 function upload(attr,source){
  attr.array.set(source);attr.clearUpdateRanges();attr.addUpdateRange(0,source.length);attr.needsUpdate=true
 }
 return t=>{
  scatter(t);const sample=(t-1.72)*30-1
  surface.visible=sample>=-.5
  if(!surface.visible)return
  const i=Math.min(59,Math.round(sample));phase.value=sample-i
  if(i===last)return
  const {v,index,vel}=frames[i]
  upload(pos,v);upload(speed,vel);upload(idx,index);geo.setDrawRange(0,index.length);last=i
 }
}
