import * as T from 'three'
import {applyRide} from './blastRide.js'
// A single transient colour pass. No extra scene render or readback.
export function heatLens(renderer){
 const size=new T.Vector2(),post=new T.Scene(),eye=new T.Camera()
 const target=new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace,depthBuffer:true})
 const spots=Array.from({length:6},()=>new T.Vector4())
 const params=new T.Vector4()
 const mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{
  frame:{value:target.texture},params:{value:params},spots:{value:spots}
 },vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D frame;uniform vec4 params,spots[6];varying vec2 st;
 void main(){
  float t=params.x,heat=params.y,aspect=params.z,gain=params.w;
  vec2 ratio=vec2(aspect,1.),p=(st-.5)*ratio;
  float r=length(p);
  float blast=max(0.,t-4.16);
  float shock=exp(-26.*abs(r-3.7*blast))*exp(-6.*blast)*step(4.16,t);
  vec2 bend=p*.092*shock;
  vec3 glow=vec3(.18,.056,.009)*shock;
  float ash=0.;vec3 molten=vec3(0.);
  for(int i=0;i<6;i++){
   vec4 h=spots[i];float a=h.z;
   if(a<0.||a>.72)continue;
   vec2 d=(st-h.xy)*ratio;
   float hot=step(0.,h.w),power=abs(h.w);
   float seed=h.x*37.+h.y*65.;
   d.y+=a*a*.2;
   d.x+=a*.037*sin(seed);
   float rad=length(d);
   if(rad>.33)continue;
   float life=(1.-smoothstep(.12,.69,a))*power;
   float ring=exp(-72.*abs(rad-.74*a))*exp(-10.*a);
   bend+=d*(.38*ring+.09*life*exp(-10.*rad));
   float rough=sin(78.*d.x+sin(91.*d.y)+seed)+cos(92.*d.y+17.*d.x-seed);
   vec2 smear=d*vec2(1.,.81+.19*cos(seed));
   float stretch=1.+.53*sin(34.*a)*exp(-6.*a);
   float radius=(.036+.034*power)*stretch*(.84+.14*sin(seed));
   float edge=length(smear)*(1.+rough*.16+.063*sin(d.x*240.+seed));
   edge=min(edge,3.8*length(d-vec2(.064*sin(seed),.071*cos(seed))));
   float drop=1.-smoothstep(radius*.82,radius,edge);
   float fill=drop*hot*(1.-smoothstep(.29,.64,a));
   float core=1.-smoothstep(.08,.82,edge/radius+.51*a+.14*rough);
   molten+=fill*mix(vec3(.037,.005,.001),vec3(1.24,.102,.002)+vec3(.43,.52,.035)*core,core);
   ash=max(ash,fill*.97);
   glow+=mix(vec3(.21,.48,.82),vec3(1.,.139,.006),hot)*life*(.23*ring+.2*exp(-19.*rad)+(1.-hot)*drop*.9);
   bend+=hot*life*.013*sin(vec2(62.,44.)*d.yx+t*21.)*exp(-9.*rad);

  }
  vec2 flow=vec2(p.x,p.y-t*.53);
  vec2 ripple=sin(flow.yx*42.+sin(flow*22.+t*6.)*2.6)+.48*sin(flow*93.+t*9.);
  bend+=heat*.012*ripple*(1.-.5*smoothstep(.21,.91,r));
  vec2 sampleUV=clamp(st+gain*bend/ratio,.001,.999);
  vec3 c=texture2D(frame,sampleUV).rgb;
  c*=1.-gain*ash;
  c+=gain*(molten+glow*max(.12,1.-ash)+vec3(.23,.038,.003)*heat*smoothstep(.23,.75,r));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`})
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;post.add(quad)
 return (scene,cam,age,ride,soft)=>{
  if(!ride||age<4||age>=5.82){renderer.render(scene,cam);return}
  const heat=applyRide(ride,age,cam)
  const scale=soft?.32:1
  params.set(age,heat,cam.aspect,scale)
  let count=0
  for(let i=ride.hits.length-1;i>=0&&count<spots.length;i--){
   const h=ride.hits[i],a=age-h.age
   if(a<0||a>.72)continue
   const power=Math.min(1,.35+h.speed*.105+h.r*2)
   spots[count++].set(.5+.43*h.local.x,.5+.44*h.local.y,a,h.hot?power:-power)
  }
  for(;count<spots.length;count++)spots[count].z=-1
  renderer.getDrawingBufferSize(size)
  target.setSize(size.x,size.y)
  renderer.setRenderTarget(target);renderer.render(scene,cam);renderer.setRenderTarget(null)
  renderer.render(post,eye)
 }
}
