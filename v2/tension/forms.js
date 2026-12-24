import {face,wake} from './face'
import * as T from 'three'
export function forms(mat){
 const bytes=Uint8Array.from(atob('SCULPTDATA'),c=>c.charCodeAt(0))
 let offset=0
 function read(){
  const [n,m]=new Uint16Array(bytes.buffer,offset,2);offset+=4
  const raw=new Int16Array(bytes.buffer,offset,n*3);offset+=6*n
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(raw,x=>x/9000),3))
  geo.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer,offset,m*3),1));offset+=6*m
  geo.computeVertexNormals();return geo
 }
 const hot=mat.clone();hot.uniforms.time=mat.uniforms.time;hot.side=T.FrontSide
 hot.vertexShader=hot.vertexShader.replace('varying vec3','varying vec3 N;varying vec3').replace('p=position;', 'N=normal;p=position;').replace('*.016','*.009')
 hot.fragmentShader=hot.fragmentShader.replace('varying vec3','varying vec3 N;varying vec3').replace('a.x-=time*2.;','a.y+=time*.93;a.x+=time*.74;').replace('gl_FragColor=',`
 vec3 nn=normalize(N);
 float light=.32+.68*smoothstep(-.35,.87,dot(nn,normalize(vec3(.52,.89,.41))));
 float edge=1.-smoothstep(.21,.78,abs(nn.z));
 c=mix(c,vec3(.78,.032,.003),.22)*light+vec3(.24,.018,.001)*heat;
 c+=vec3(.45,.15,.009)*pow(heat,5.)+vec3(.17,.023,.003)*rim;
 gl_FragColor=`)
 const coal=new T.MeshStandardMaterial({color:0x210707,emissive:0x3b0803,roughness:.44})
 const gold=new T.MeshBasicMaterial({color:0xffaa31})
 const fist=new T.Mesh(read(),hot),h=new T.Group(),jaw=new T.Group()
 h.add(new T.Mesh(read(),hot),jaw);jaw.position.set(.04,-.15,0)
 jaw.add(new T.Mesh(read(),hot));h.add(new T.Mesh(read(),coal));jaw.add(new T.Mesh(read(),coal))
 h.add(new T.Mesh(read(),gold));jaw.add(new T.Mesh(read(),gold))
 const farHand=read()
 const glove=hot.clone();glove.uniforms.time=mat.uniforms.time
 glove.fragmentShader=glove.fragmentShader.replace('gl_FragColor=',`
 float grooves=(1.-smoothstep(.003,.025,abs(fract(p.z/.242+.5)-.5)*.242))*smoothstep(.11,.42,p.x)*(1.-smoothstep(.29,.39,abs(p.z)))*smoothstep(-.23,-.08,p.y);
 c*=1.-.86*grooves;
 gl_FragColor=`)
 const raw=Uint8Array.from(atob('GLOVEFORM'),c=>c.charCodeAt(0)).buffer
 const n=new Uint32Array(raw,0,1)[0],geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(raw,4,n*3),x=>x/16000),3))
 geo.setIndex(new T.BufferAttribute(new Uint16Array(raw,4+n*6),1));geo.computeVertexNormals()
 fist.geometry=geo
 glove.fragmentShader=glove.fragmentShader.replace('c*=1.-.86*grooves;',`
 float ridge=abs(fract((p.z+.575)/.2875)-.5);
 float seam=smoothstep(.32,.485,ridge)*smoothstep(.6,1.03,p.x);
 float curl=(1.-smoothstep(.012,.056,abs(p.y+.057+.035*sin(8.*p.z))))*smoothstep(.93,1.14,p.x);
 seam=max(seam,curl);
 c=mix(c,vec3(.039,.003,.001),.95*seam);
 c+=vec3(.3,.09,.005)*smoothstep(.74,.99,heat);`)
 fist.material=glove;face(h,read,hot);wake(h,mat.uniforms.time)
 const basalt=hot.clone();basalt.uniforms.time=mat.uniforms.time
 basalt.fragmentShader=basalt.fragmentShader.replace('p*vec3(6.8,3.4,5.1)','p*vec3(17.,23.,20.)').replace('gl_FragColor=',`
 c=mix(vec3(.049,.008,.003)+.032*crust,c*.78,smoothstep(.87,.999,heat)*.38+.34*rim);
 gl_FragColor=`)
 h.children.find(x=>x.material===coal).material=basalt
 jaw.children.find(x=>x.material===coal).material=basalt
 const teeth=hot.clone();teeth.uniforms.time=mat.uniforms.time
 teeth.fragmentShader=teeth.fragmentShader.replace('gl_FragColor=',`
 c=mix(vec3(.62,.035,.007),vec3(1.,.87,.29),smoothstep(.045,.27,abs(p.y)))+.18*c;
 gl_FragColor=`)
 h.children.find(x=>x.material===gold).material=teeth
 jaw.children.find(x=>x.material===gold).material=teeth
 const throat=new T.Mesh(new T.SphereGeometry(1,20,14),mat)
 throat.scale.set(.34,.38,.37);throat.position.set(.034,-.165,0);h.add(throat)
 const glow=new T.Mesh(new T.PlaneGeometry(1.38,1.38),new T.ShaderMaterial({
 transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{time:mat.uniforms.time},
 vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 v;uniform float time;void main(){float r=max(0.,1.-length(v));gl_FragColor=vec4(1.,.19,.012,r*r*(1.2+.22*sin(time*28.)+3.*smoothstep(3.52,3.65,time)));}`}))
 glow.rotation.y=Math.PI/2;glow.position.set(.53,-.266,0);h.add(glow)
 const syrup=mat.clone();syrup.uniforms.time=mat.uniforms.time
 syrup.vertexShader=syrup.vertexShader.replace('p=position;', 'p=position*.124+instanceMatrix[3].xyz;')
 syrup.fragmentShader=syrup.fragmentShader.replace('vec4(c,1.)','vec4(c*.59+vec3(.54,.076,.004),1.)')
 const ooze=new T.InstancedMesh(new T.SphereGeometry(1,8,5),syrup,40)
 ooze.frustumCulled=false;h.add(ooze)
 const o=new T.Object3D(),p=new T.Vector3(),q=new T.Vector3(),Y=new T.Vector3(0,1,0)
 function drip(t){
  glow.visible=t>2.52;glow.scale.setScalar(.02+T.MathUtils.smoothstep(t,2.52,2.96)+3.9*T.MathUtils.smoothstep(t,3.47,3.63))
  glow.position.x=.53-.53*T.MathUtils.smoothstep(t,3.52,3.68);let count=0
  function drop(pos,r,l,dx){
   o.position.copy(pos);o.scale.set(r,l,r);q.set(dx,1,0).normalize()
   o.quaternion.setFromUnitVectors(Y,q);o.updateMatrix();ooze.setMatrixAt(count++,o.matrix)
  }
  for(let i=0;i<12;i++){
   const k=6+(i>>1),side=i%2?1:-1,lower=k>=8
   const f=(t*(1.42+.32*Math.sin(i*7))+i*.618)%1
   const x=(lower?.43+(k-8)*.228:k<3?.04+.144*k:.49+(k-3)*.167)
   p.set(x,lower?-.097:k<3?.14:-.018,side*(lower?.26:k<3?.624-.032*k:.315))
   if(lower)p.applyQuaternion(jaw.quaternion).add(jaw.position)
   const r=(.025+.019*Math.sin(f*3.14))*(1-.38*f),l=(.54+.35*Math.cos(i*43)**2)*f*f
   const back=.14+.67*f+.31*T.MathUtils.smoothstep(t,2.86,3.45)
   if(f<.79){p.x-=l*back*.5;p.y-=l*.5;drop(p,r*(1-.58*f),l*.65+.018,back);p.x-=l*back*.5;p.y-=l*.5}
   else{p.x-=l*back+(f-.79)*.93;p.y-=l+(f-.79)*.71}
   drop(p,r,r*1.41,back)
  }
  for(let i=0;i<16;i++){
   const a=i*2.39996,f=(t*2.04+i*.475)%1,r=(.019+.037*Math.cos(i*54)**2)*Math.sin(f*Math.PI)**.5
   const d=i%3===0?.318:.589
   p.set(i%3===0?.66+.55*Math.sin(i):-.87+.99*Math.cos(i*9),.125+d*Math.sin(a)*.88,d*Math.cos(a))
   if(f>.76){p.y+=.36*(f-.76);p.x-=.9*(f-.76)}
   drop(p,r,r*1.23,.42)
  }
  ooze.instanceMatrix.clearUpdateRanges();ooze.instanceMatrix.addUpdateRange(0,count*16);ooze.count=count;ooze.instanceMatrix.needsUpdate=true
 }
 return {fist,h,jaw,drip,farHand}
}
