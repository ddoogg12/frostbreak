import * as T from 'three'
// Two density frames on the GPU, unpacked from Blender's Z-up Mantaflow grid.
export function volume(root,bytes,jet=false,ice=false,vent=false){
 const N=vent?48:ice?52:jet?36:64,stride=N**3,frames=vent?17:bytes.byteLength/stride
 if(frames!==(vent?17:ice?14:jet?18:14))throw Error('Steam cache mismatch')
 function slot(){
  const map=new T.Data3DTexture(null,N,N,N)
  map.format=T.RedFormat;map.type=T.UnsignedByteType
  map.minFilter=map.magFilter=T.LinearFilter;map.unpackAlignment=1
  return {value:map,index:-1}
 }
 const a=slot(),b=slot(),fade={value:0},blend={value:0},heat={value:0}
 const m=new T.ShaderMaterial({uniforms:{a,b,fade,blend,heat,center:{value:new T.Vector3()},span:{value:new T.Vector3()}},defines:vent?{VENT:1}:ice?{BOILOFF:1}:jet?{JET:1}:{PLUME:1},transparent:true,side:T.BackSide,depthWrite:false,depthTest:false,
 vertexShader:`varying vec3 pos;
 void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`precision highp sampler3D;
 uniform vec3 center,span;uniform sampler3D a,b;uniform float fade,blend,heat;varying vec3 pos;
 float density(vec3 uv){
   #ifdef JET
   uv.x+=.04*sin(uv.z*24.+uv.y*11.+heat*2.)+.026*cos(uv.y*21.-uv.z*42.);
   #endif
   float v=mix(texture(a,uv).r,texture(b,uv).r,blend);
   vec3 edge=min(uv,1.-uv);
   #ifdef JET
   v*=exp(-3.8*abs(uv.x-.5)-5.*dot(uv.yz-.5,uv.yz-.5));
   #endif
   return v*v*smoothstep(.0,.135,min(edge.x,min(edge.y,edge.z)));
 }
 void main(){
   vec3 D=normalize((pos-cameraPosition)/span),origin=(cameraPosition-center)/span+.5;
   vec3 nearB=-origin/D,farB=(1.-origin)/D;
   vec3 lo=min(nearB,farB),hi=max(nearB,farB);
   float begin=max(0.,max(lo.x,max(lo.y,lo.z))),end=min(hi.x,min(hi.y,hi.z));
   if(end<=begin)discard;
   #ifdef VENT
   float stepLen=(end-begin)/26.;
   #elif defined(JET)
   float stepLen=(end-begin)/26.;
   #elif defined(PLUME)
   float stepLen=(end-begin)/25.;
   #else
   float stepLen=min(.024,(end-begin)/30.);
   #endif
   float rand=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
   vec3 q=(origin+D*(begin+rand*stepLen)).xzy;
   vec4 acc=vec4(0.);
   for(int i=0;i<40;i++){
     if(acc.a>.975||begin+float(i)*stepLen>end)break;
     float rho=density(q);
     if(rho>.0008){
       float shade=clamp(.64+2.6*(rho-density(q+vec3(.016,.014,.053)))+.31*q.z,.32,1.);
       vec3 tint=mix(vec3(1.,.84,.71),vec3(.64,.91,1.),smoothstep(.19,.81,q.x));
       vec3 light=mix(tint,vec3(1.),.54)*shade+heat*vec3(.95,.51,.18);
       #ifdef PLUME
       float backlit=clamp(.38+5.8*(rho-density(q+vec3(.023,-.019,.044)))+.56*q.z,.15,1.);
       light=mix(vec3(.16,.28,.39),vec3(.85,.95,1.),backlit)+heat*vec3(.94,.39,.12);
       #endif
       #ifdef JET
       float mixSide=smoothstep(.34,.66,q.x);
       vec3 glow=mix(vec3(1.55,.29,.014),vec3(.055,.62,1.47),mixSide);
       float core=exp(-abs(q.x-.5)*9.)*smoothstep(.001,.09,rho);
       light=glow*(.39+shade*.64)+core*vec3(1.4,1.38,1.04)*heat;
       #endif
       #ifdef BOILOFF
       vec3 lit=mix(vec3(.49,.72,.87),vec3(1.08,1.12,1.14),shade);
       float base=1.-smoothstep(.23,.61,q.z);
       light=lit*(.56+.59*shade)+base*heat*vec3(1.,.38,.08);
       #endif
       float alpha=(1.-acc.a)*(1.-exp(-rho*stepLen*152.*fade));
       acc+=vec4(light,1.)*alpha;
     }
     q+=D.xzy*stepLen;
   }
   #ifdef PLUME
   gl_FragColor=vec4(acc.rgb/max(acc.a,.001),acc.a*.52*smoothstep(.012,.64,fade));
   #elif defined(BOILOFF)
   float opacity=mix(.54,.97,smoothstep(-.17,.31,D.y));
   gl_FragColor=vec4(acc.rgb/max(acc.a,.001),acc.a*opacity);
   #else
   gl_FragColor=vec4(acc.rgb/max(acc.a,.001),acc.a);
   #endif
 }`})
 const box=new T.Mesh(new T.BoxGeometry(),m);box.scale.setScalar(58)
 box.renderOrder=4;box.position.set(0,20,62);root.add(box)
 function bind(s,i){
  if(s.index===i)return
  s.index=i;s.value.image.data=new Uint8Array(bytes,i*stride,stride);s.value.needsUpdate=true
 }
 return (t,x=0,energy=0)=>{
  box.visible=t>0&&t<(vent?1.92:ice?1.9:jet?3.64:4.35)
  if(!box.visible)return
  if(!jet&&!ice&&!vent){
   if(t>=1.97){box.visible=false;return}
   const spread=T.MathUtils.smoothstep(t,.23,1.14)
   box.scale.set(23+48*spread,26+44*spread,23+54*spread)
   box.position.set(0,13+9*T.MathUtils.smoothstep(t,.08,2.1),62-6*spread)
  }
  if(jet){
   box.position.set(x,11,62)
   box.scale.set(4.1+energy,5.6+4*energy,4+3*energy)
  }
  if(ice){
   box.position.set(2.42,7,.33)
   box.scale.setScalar(16)
  }
  if(vent){
   const expansion=1+.62*T.MathUtils.smoothstep(t,.62,1.12)
   box.position.set(-1.16+.54*expansion,1.63,.83*expansion)
   box.scale.set(6*expansion,6,6*expansion)
  }
  m.uniforms.center.value.copy(box.position);m.uniforms.span.value.copy(box.scale)
  const u=vent?Math.min(15.999,t*7.65):ice?Math.min(12.999,7.1*t):jet?Math.min(16.999,t*4.9):Math.min(12.999,4.7*t+2.7*(1-Math.exp(-5*t))),i=Math.floor(u)
  if(b.index===i){
   const prev=a.value;a.value=b.value;b.value=prev
   b.index=a.index;a.index=i
  }
  bind(a,i);bind(b,i+1);blend.value=u-i
  fade.value=(jet||vent||ice?1:1.12)*T.MathUtils.smoothstep(t,.03,1.1)*(1-T.MathUtils.smoothstep(t,.91,1.97))
  heat.value=.84*Math.exp(-3*t)
  if(vent){
   fade.value=(.035+1.43*T.MathUtils.smoothstep(t,.59,.98))*(1-T.MathUtils.smoothstep(t,1.49,1.91))
   heat.value=.14*Math.exp(-Math.abs(t-.63)*4)
  }
  if(ice){
   fade.value=1.07*T.MathUtils.smoothstep(t,0,.19)*(1-T.MathUtils.smoothstep(t,1.52,1.9))
   heat.value=.86*Math.exp(-1.87*t)
  }
  if(jet){
   fade.value=(.12+.25*energy)*T.MathUtils.smoothstep(t,0,.18)*(1-T.MathUtils.smoothstep(t,3.43,3.64))
   heat.value=.55+energy*1.35
  }
 }
}
