import * as T from 'three'
// The only framebuffer copy happens while beads are visible. Each quad covers
// a single droplet, keeping refraction work proportional to the wet area.
export function windshield(scene){
 const size=new T.Vector2(),origin=new T.Vector2()
 const geo=new T.InstancedBufferGeometry()
 const plane=new T.PlaneGeometry(2,2)
 geo.index=plane.index;geo.setAttribute('position',plane.attributes.position)
 const drops=new Float32Array(4*134)
 for(let i=0;i<drops.length;i++){
  const k=Math.sin(i*78.235+4.73)*8594.482
  drops[i]=k-Math.floor(k)
 }
 geo.instanceCount=drops.length/4
 geo.setAttribute('seed',new T.InstancedBufferAttribute(drops,4))
 const uniforms={frame:{value:null},resolution:{value:size},time:{value:0},wind:{value:0}}
 const mat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms,
 vertexShader:`
  attribute vec4 seed;
  uniform vec2 resolution;
  uniform float time,wind;
  varying vec2 q;
  varying float alpha;
  varying vec2 slope;
  void main(){
   vec2 start=seed.xy*1.96-.98;
   float delay=.15+1.17*seed.w;
   float dt=max(0.,time-delay);
   float pull=dt*dt*(1.1+2.6*seed.z)*wind;
   vec2 dir=normalize(start+vec2(.32*sin(6.*seed.y),.35));
   vec2 center=start+pull*dir;
   center.y-=.07*min(time,delay)*(.2+seed.z);
   float width=(.006+.058*pow(seed.z,4.))*(1.-.6*smoothstep(.0,.84,pull));
   vec2 p=position.xy;
   float elong=1.+min(2.9,6.*dt*wind);
   vec2 axis=vec2(dir.y,-dir.x);
   vec2 offset=(axis*p.x+dir*p.y*elong)*width*min(resolution.x,resolution.y)/resolution;
   q=p; slope=dir;
   alpha=smoothstep(.0,.085,time-.09*seed.w)*(1.-smoothstep(.42,1.1,pull));
   gl_Position=vec4(center+offset,0.,1.);
  }`,
 fragmentShader:`
  uniform sampler2D frame;uniform vec2 resolution;
  varying vec2 q;varying vec2 slope;varying float alpha;
  void main(){
   vec2 p=q;p.x*=1.12-.31*q.y;
   float r=length(p);
   if(r>.98)discard;
   vec2 n=vec2(slope.y,-slope.x)*p.x+slope*p.y;
   vec2 uv=gl_FragCoord.xy/resolution;
   vec3 c=texture2D(frame,uv-n*(.025+.054*r)*resolution.y/resolution).rgb;
   float glint=1.-smoothstep(.015,.26,length(n-vec2(-.32,.49)));
   float edge=smoothstep(.66,.95,r);
   c*=.93-.62*edge;
   c+=vec3(.83,.97,1.)*(glint*1.14+.73*edge*max(0.,-n.y+.4*n.x));
   gl_FragColor=vec4(c,alpha*(1.-smoothstep(.83,.98,r))*.94);
  }`})
 const lens=new T.Mesh(geo,mat)
 lens.frustumCulled=false;lens.renderOrder=13000;scene.add(lens)
 lens.onBeforeRender=renderer=>{
  renderer.getDrawingBufferSize(size)
  const tex=uniforms.frame.value
  if(!tex||tex.image.width!==size.x||tex.image.height!==size.y){
   tex?.dispose()
   const next=new T.FramebufferTexture(size.x,size.y)
   next.minFilter=next.magFilter=T.LinearFilter
   uniforms.frame.value=next
  }
  renderer.copyFramebufferToTexture(origin,uniforms.frame.value)
 }
 return (t,speed)=>{
  lens.visible=t>=16.72&&t<18.7
  uniforms.time.value=t-16.72;uniforms.wind.value=.65+Math.min(1.75,speed*.05)
 }
}
