import {filmSurface} from './film.js'
import {waveHit} from './phase.js'
import * as T from 'three'
import {applyRide} from './blastRide.js'
// A single transient colour pass. No extra scene render or readback.
export function heatLens(renderer){
 const film=filmSurface()
 const size=new T.Vector2(),post=new T.Scene(),eye=new T.Camera()
 const target=new T.WebGLRenderTarget(1,1,{colorSpace:T.SRGBColorSpace,depthBuffer:true})
 const spots=Array.from({length:6},()=>new T.Vector4())
 const params=new T.Vector4(),wake=new T.Vector4()
 const mat=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{
  wake:{value:wake},film:{value:film.map},frame:{value:target.texture},params:{value:params},spots:{value:spots}
 },vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`uniform sampler2D frame,film;uniform vec4 wake,params,spots[6];varying vec2 st;
 void main(){
  float t=params.x,heat=params.y,aspect=params.z,gain=params.w;
  vec2 ratio=vec2(aspect,1.),p=(st-.5)*ratio;
  if(wake.z>0.){
   vec2 d=(st-wake.xy)*ratio;
   float edge=dot(d,d);
   float power=gain*wake.z*exp(-1.75*edge);
   vec2 air=d-vec2(.07,.56)*t;
   vec2 fine=sin(air.yx*89.+2.4*cos(air*31.+t*5.));
   vec2 eddy=sin(air.yx*29.+2.1*sin(air*17.-t*4.)+.34*fine);
   vec2 bend=power*(.016*eddy+.004*fine)+gain*wake.w*.029*d*exp(-3.*edge);
   vec3 col=texture2D(frame,clamp(st+bend/ratio,.001,.999)).rgb;
   col+=power*vec3(.21,.048,.006)*(.42+.28*eddy.x+.30*exp(-6.*edge));
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
   return;
  }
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
   glow+=mix(vec3(.21,.48,.82),vec3(1.,.139,.006),hot)*life*(.33*ring+.18*exp(-19.*rad));
   bend+=hot*life*.013*sin(vec2(62.,44.)*d.yx+t*21.)*exp(-9.*rad);
  }
  vec3 layer=texture2D(film,st).rgb;
  if(layer.x>.054){
   float temp=layer.y/max(.01,layer.x);
   float ripple=sin(st.x*121.+cos(st.y*133.))*sin(st.y*81.+st.x*47.);
   float body=smoothstep(.065,.22,layer.x+.044*ripple);
   float edge=smoothstep(.12,.61,layer.x);
   float veins=sin(st.y*174.+sin(st.x*142.))*cos(st.x*101.+st.y*114.);
   float energy=temp*(.52+.42*edge)+.14*ripple+.103*veins;
   float core=smoothstep(.21,1.09,energy);
   vec3 rock=vec3(.007,.005,.006)+vec3(.065,.045,.043)*(.52+.33*ripple+.16*sin(444.*st.x));
   vec3 lava=mix(vec3(.37,.009,.001),vec3(1.52,.39,.023),core);
   float light=smoothstep(.24,.63,energy);
   molten=body*(mix(rock,lava,light)+.058*abs(veins)*edge*temp);
   ash=body;
   bend+=.016*temp*vec2(ripple,sin(st.y*50.+t*18.));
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
 return (scene,cam,age,ride,soft,hotPass)=>{
  if(hotPass){
   wake.copy(hotPass);params.set(age,0,cam.aspect,soft?.32:1)
  }else{
  wake.z=0
  if(!ride||age<4||age>=7.3){renderer.render(scene,cam);return}
  film.update(ride,age,cam.aspect,waveHit,soft)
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
  }
  renderer.getDrawingBufferSize(size)
  target.setSize(size.x,size.y)
  renderer.setRenderTarget(target);renderer.render(scene,cam);renderer.setRenderTarget(null)
  renderer.render(post,eye)
 }
}
