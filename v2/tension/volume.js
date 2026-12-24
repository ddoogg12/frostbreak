import * as T from 'three'
// Two density frames on the GPU, unpacked from Blender's Z-up Mantaflow grid.
export function volume(root,bytes){
 const N=64,stride=N**3,frames=bytes.byteLength/stride
 if(frames!==14)throw Error('Steam cache mismatch')
 function slot(){
  const map=new T.Data3DTexture(null,N,N,N)
  map.format=T.RedFormat;map.type=T.UnsignedByteType
  map.minFilter=map.magFilter=T.LinearFilter;map.unpackAlignment=1
  return {value:map,index:-1}
 }
 const a=slot(),b=slot(),fade={value:0},blend={value:0},heat={value:0}
 const m=new T.ShaderMaterial({uniforms:{a,b,fade,blend,heat},transparent:true,side:T.BackSide,depthWrite:false,depthTest:false,
 vertexShader:`varying vec3 pos;
 void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
 fragmentShader:`precision highp sampler3D;
 uniform sampler3D a,b;uniform float fade,blend,heat;varying vec3 pos;
 float density(vec3 uv){
   float v=mix(texture(a,uv).r,texture(b,uv).r,blend);
   vec3 edge=min(uv,1.-uv);
   return v*v*smoothstep(.0,.135,min(edge.x,min(edge.y,edge.z)));
 }
 void main(){
   vec3 D=normalize(pos-cameraPosition),origin=(cameraPosition-vec3(0.,20.,62.))/58.+.5;
   vec3 nearB=-origin/D,farB=(1.-origin)/D;
   vec3 lo=min(nearB,farB),hi=max(nearB,farB);
   float begin=max(0.,max(lo.x,max(lo.y,lo.z))),end=min(hi.x,min(hi.y,hi.z));
   if(end<=begin)discard;
   float stepLen=min(.024,(end-begin)/30.);
   float rand=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
   vec3 q=(origin+D*(begin+rand*stepLen)).xzy;
   vec4 acc=vec4(0.);
   for(int i=0;i<40;i++){
     if(acc.a>.985||begin+float(i)*stepLen>end)break;
     float rho=density(q);
     if(rho>.0008){
       float shade=clamp(.64+2.6*(rho-density(q+vec3(.016,.014,.053)))+.31*q.z,.32,1.);
       vec3 tint=mix(vec3(1.,.84,.71),vec3(.64,.91,1.),smoothstep(.19,.81,q.x));
       vec3 light=mix(tint,vec3(1.),.54)*shade+heat*vec3(.95,.51,.18);
       float alpha=(1.-acc.a)*(1.-exp(-rho*stepLen*152.*fade));
       acc+=vec4(light,1.)*alpha;
     }
     q+=D.xzy*stepLen;
   }
   gl_FragColor=vec4(acc.rgb/max(acc.a,.001),acc.a);
 }`})
 const box=new T.Mesh(new T.BoxGeometry(58,58,58),m)
 box.renderOrder=4;box.position.set(0,20,62);root.add(box)
 function bind(s,i){
  if(s.index===i)return
  s.index=i;s.value.image.data=new Uint8Array(bytes,i*stride,stride);s.value.needsUpdate=true
 }
 return t=>{
  box.visible=t>0&&t<4.35
  if(!box.visible)return
  const u=Math.min(12.999,4.7*t+2.7*(1-Math.exp(-5*t))),i=Math.floor(u)
  if(b.index===i){
   const prev=a.value;a.value=b.value;b.value=prev
   b.index=a.index;a.index=i
  }
  bind(a,i);bind(b,i+1);blend.value=u-i
  fade.value=T.MathUtils.smoothstep(t,0,.16)*(1-T.MathUtils.smoothstep(t,2.8,4.35))
  heat.value=.84*Math.exp(-3*t)
 }
}
