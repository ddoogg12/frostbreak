import {barrel,evade,rollAngle} from './barrel.js'
import * as T from 'three'
const S=T.MathUtils.smoothstep
// Absolute audio time, eye, gaze, lens and bank. Cubic interpolation preserves
// velocity across the waterline. The impact solver hands off during the fall.
const route=[
 [14.4,14,12,15,-10,12,24,85,0],
 [14.72,9.1,9.7,14.8,-1,-5,22,91,-.39],
 [15.12,6,-1.12,14.6,-2,-8,22,105,-.56],
 [15.51,3.5,-6.7,16.5,-4,-6,25,86,-.23],
 [15.94,1,-7.1,20,-4,-.5,28,72,.14],
 [16.35,-1.6,-5.7,21,-3,6,30,78,.23],
 [16.72,-2.8,-1.12,22,-2,6,34,101,-.11],
 [17.04,-2.8,3.32,25,.4,5.3,34,97,-.34],
 [17.39,-2.1,5.4,30,1,5.4,40,87,-.22],
 [17.81,-4,8.8,36,-11,6,45,94,.37],
 [18.13,-5,14.3,40,-12,5,46,98,.44],
 [18.62,-4,30,44,-10,3,44,84,.14],
 [19,-2,38,45,-5,2,43,70,0]
]
function sample(t,out){
 let i=0
 while(i<route.length-2&&route[i+1][0]<t)i++
 const a=route[Math.max(i-1,0)],b=route[i],c=route[i+1],d=route[Math.min(i+2,route.length-1)]
 const h=c[0]-b[0],u=(t-b[0])/h
 for(let k=1;k<b.length;k++)out[k]=b[k]+(c[k]-b[k])*u*u*(3-2*u)+h*u*(1-u)*((1-u)*(c[k]-a[k])/(c[0]-a[0])-u*(d[k]-b[k])/(d[0]-b[0]))
}
const probe=new Float64Array(9),prev=new Float64Array(9)
export function airspeed(t){
 if(t<16.72||t>=18.7)return 0
 sample(t,probe);sample(t-.04,prev)
 return Math.hypot(probe[1]-prev[1],probe[2]-prev[2],probe[3]-prev[3])/.04
}
export function plunge(scene,cam){
 const values=new Float64Array(9),eye=new T.Vector3(),aim=new T.Vector3(),guide=new T.Object3D()
 const sea=new T.Scene(),clock={value:0},burst={value:0}
 const uniforms={t:clock,burst}
 const noise=`
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
 float surf(vec2 p){return .53*n(p)+.28*n(2.1*p)+.13*n(4.3*p)+.06*n(p*9.1);}
 `
 const dome=new T.Mesh(new T.SphereGeometry(80,40,24),new T.ShaderMaterial({uniforms,side:T.BackSide,depthWrite:false,
 vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
 fragmentShader:`uniform float t;varying vec3 ray;`+noise+`
 void main(){
  vec3 d=normalize(ray);
  float h=max(.02,d.y),depth=max(.12,-1.12-cameraPosition.y);
  vec2 p=cameraPosition.xz+d.xz*depth/h;
  float a=surf(p*vec2(.64,1.3)+vec2(.5,-1.)*t);
  float b=surf(p*vec2(1.5,3.)+a*1.7+t*.33);
  float sun=max(0.,dot(d,normalize(vec3(-.24,.92,.4))));
  float window=smoothstep(.47,.83,h+.33*(a-.51));
  float shaft=surf(vec2(d.x*14.+d.z*4.+d.y*2.+t*.4,d.y*.8+t*.25));
  vec3 col=mix(vec3(.003,.022,.067),vec3(.012,.29,.38),smoothstep(-.46,.86,d.y));
  col+=vec3(.11,.62,.65)*pow(shaft,3.)*(.25+sun);
  float caustic=exp(-abs(a*.65+b*.35-.56)*39.);
  vec3 light=vec3(.08,.48,.59)+vec3(.56,.61,.58)*(b*.7+caustic*.62+1.85*pow(sun,24.));
  vec2 hull=(p-vec2(4.,30.))/vec2(3.3,11.4);
  light*=.16+.84*smoothstep(.76,1.08,length(hull)+.22*(a-.5));
  col=mix(col,light,window*.86);
  gl_FragColor=vec4(col,1.);
 }`}))
 dome.frustumCulled=false;sea.add(dome)
 // Rising bubbles at different depths create parallax as the eye changes pitch.
 const cloud=new T.BufferGeometry(),points=new Float32Array(745*3)
 for(let i=0;i<points.length;i++)points[i]=(Math.sin(i*45.971)*43758.54%1+1)%1
 cloud.setAttribute('position',new T.BufferAttribute(points,3))
 const bubbles=new T.Points(cloud,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
 vertexShader:`uniform float t; varying float fade;void main(){
 vec3 p=vec3(position.x*19.-9.,mod(position.y*16.+(t-15.)*(2.+position.z*4.),16.)-16.,position.z*21.+14.);
 p.x+=.45*sin(t*4.+p.y);vec4 v=viewMatrix*vec4(p,1.);
 fade=smoothstep(.25,2.,-v.z)*(1.-smoothstep(5.,15.,-v.z));
 gl_PointSize=clamp((18.+92.*pow(position.y,5.))/max(.1,-v.z),1.,51.);
 gl_Position=projectionMatrix*v;}`,
 fragmentShader:`varying float fade;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;
 float glint=1.-smoothstep(.06,.38,length(p+vec2(.27,.58)));
 gl_FragColor=vec4(.45+glint,.87+glint,1.,fade*(.07+.54*smoothstep(.6,.91,r)+glint));}`}))
 bubbles.frustumCulled=false;sea.add(bubbles)
 // Small, buoyant splinters follow the wake. Drag bleeds off their entry speed.
 const scraps=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({color:0x052332}),39)
 scraps.frustumCulled=false
 sea.add(scraps)
 const piece=new T.Object3D()
 function drift(t){
  const age=t-15.12
  for(let i=0;i<scraps.count;i++){
   const a=age-.53*Math.sin(i*2.68)**2
   const speed=1-Math.exp(-Math.max(a,0)*3.7)
   const size=(.033+.057*Math.sin(i*8)**2)*S(a,0,.09)
   piece.position.set(3.4+8*Math.cos(i*2.4)-speed*3.1,-1.5-speed*(3+4*Math.cos(i)**2)+age,17+8*Math.sin(i*2.4)+speed*2)
   piece.rotation.set(i+a*1.5,speed*3+i,2*i+speed)
   piece.scale.set(size*1.3,size,size*(3+i%10))
   piece.updateMatrix();scraps.setMatrixAt(i,piece.matrix)
  }
  scraps.instanceMatrix.needsUpdate=true
 }
 // One screen-space pass only while crossing the surface and shedding droplets.
 function spray(parent){
  const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,transparent:true,depthTest:false,depthWrite:false,
   vertexShader:`varying vec2 p;void main(){p=position.xy;gl_Position=vec4(p,0.,1.);}`,
   fragmentShader:`varying vec2 p;uniform float t,burst;`+noise+`
   void main(){
    float radius=length(p);
    float foam=surf(p*5.-p*sin(t*3.)*1.6+vec2(0.,t*5.));
    float v=burst*(.36+.68*foam+.32*radius);
    gl_FragColor=vec4(mix(vec3(.18,.61,.75),vec3(.96,1.,1.),foam+.28*burst),min(.96,v));
   }`}))
  m.frustumCulled=false;m.renderOrder=12000;parent.add(m);return m
 }
 const flyby=barrel(scene)
 const airSpray=spray(scene),deepSpray=spray(sea)
 function update(t,soft){
  flyby(t)
  clock.value=t
  const hit=Math.abs(t-15.12),rise=Math.abs(t-16.72)
  burst.value=1-S(Math.min(hit,rise),.015,.145)
  airSpray.visible=deepSpray.visible=burst.value>.001
  if(t<14.44)return scene
  sample(t,values)
  const [,x,y,z,ax,ay,az,fov,bank]=values
  eye.set(x,y,z);aim.set(ax,ay,az)
  evade(t,eye,soft)
  if(!soft)aim.y+=2.3*S(t,17.18,17.4)*(1-S(t,17.4,17.57))
  const mix=S(t,14.44,14.8)
  guide.position.copy(eye);guide.lookAt(aim);guide.rotateY(Math.PI)
  const pulse=k=>t<k?0:Math.sin(48*(t-k))*Math.exp(-9*(t-k))
  if(!soft){
   guide.rotateZ(rollAngle(t,soft)+bank*(1-S(t,16.82,17.22))+.13*pulse(15.12)-.13*pulse(16.72)+.085*pulse(17.81))
   guide.rotateX(.12*pulse(15.12)+.09*pulse(16.72))
  }
  cam.position.lerp(eye,mix);cam.quaternion.slerp(guide.quaternion,mix)
  cam.fov=T.MathUtils.lerp(cam.fov,soft?77:Math.min(108,fov+6*S(t,17.26,17.53)*(1-S(t,17.66,18.28))+(cam.aspect<1?13:0)),mix)
  cam.updateProjectionMatrix()
  if(t>=15.12&&t<16.72){drift(t);return sea}
  return scene
 }
 return update
}
