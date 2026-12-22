 // Each triangular sliver starts on a segment of the actual Crush fracture.
 // One batch; all motion is a function of elapsed time, including on seek.
 const slivers161=(()=>{
  const pos=[],centres=[],bary=[],seeds=[]
  for(let i=0;i<verts155.length;i+=18){
   const a=V().fromArray(verts155,i),b=V().fromArray(verts155,i+6)
   const distance=Math.hypot(a.y,a.z)
   if(distance>48)continue
   const f=.5+.5*sin(i*27.33+2),width=(i%36?1:-1)*(.24+.67*f)
   const c=a.clone().lerp(b,.12+.77*f)
   c.y+=width*(b.z-a.z);c.z-=width*(b.y-a.y);c.x+=.6*f
   const centre=a.clone().add(b).add(c).multiplyScalar(1/3)
   for(const [k,v] of [a,b,c].entries()){
    pos.push(v.x,v.y,v.z);centres.push(centre.x,centre.y,centre.z)
    bary.push(+(k===0),+(k===1),+(k===2));seeds.push(f)
   }
  }
  const geo=new T.BufferGeometry()
  for(const [n,d] of [['position',pos],['centre',centres],['bary',bary],['seed',seeds]])
   geo.setAttribute(n,new T.Float32BufferAttribute(d,n==='seed'?1:3))
  const material=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
   uniforms:{age:{value:0},strength:{value:1}},
   vertexShader:`
    attribute vec3 centre,bary;attribute float seed;
    uniform float age,strength;
    varying vec3 edge;varying float alpha,glint;
    void main(){
     float r=length(centre.yz),t=max(0.,age-.34-r*.003-.12*seed);
     float turn=t*(4.+8.*seed);
     vec3 v=position-centre;
     v.xy=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*v.xy;
     vec3 p=centre+v;
     p.x+=strength*(27.*smoothstep(.03,.63,age)+t*(44.+seed*88.));
     p.yz+=t*(centre.yz*.67+vec2(6.*seed-12.*t,5.*sin(seed*76.)));
     vec4 view=modelViewMatrix*vec4(p,1.);
     edge=bary;glint=pow(abs(cos(turn+.9)),9.);
     alpha=smoothstep(.0,.12,t)*(1.-smoothstep(.37,.91,t))*smoothstep(1.,9.,-view.z);
     gl_Position=projectionMatrix*view;
    }`,
   fragmentShader:`
    varying vec3 edge;varying float alpha,glint;
    void main(){
     float d=min(edge.x,min(edge.y,edge.z));
     float rim=1.-smoothstep(0.,max(.032,2.1*fwidth(d)),d);
     vec3 col=mix(vec3(.28,.018,.055),vec3(1.,.56,.43),rim);
     gl_FragColor=vec4(mix(col,vec3(1.,.91,.85),glint),alpha*(.22+.73*rim+.44*glint));
    }`})
  const mesh=new T.Mesh(geo,material)
  mesh.frustumCulled=false;mesh.visible=false;root.add(mesh)
  return mesh
 })()
 function crushRide161(clock){
  const a=clock-56.86,E=(x,y)=>hill((a-x)/(y-x))
  const motion=calm.matches?.18:1
  slivers161.visible=a>.31&&a<1.61
  if(slivers161.visible){
   slivers161.material.uniforms.age.value=a
   slivers161.material.uniforms.strength.value=motion
   slivers161.position.set(17,55,206)
  }
  if(a<=-.46||a>=2.32)return 0
  const hold=E(-.46,-.032)*(1-E(1.59,2.32))
  const travel=E(.014,.65),blast=E(.59,.98),after=Math.max(0,a-.63)
  const sway=motion*Math.exp(-5*after)*sin(after*21)
  const push=motion*(blast+.19*E(.86,1.58))
  if(glass155.visible){
   for(const ring of rings151)ring.material.opacity*=.27+.73*E(.93,1.41)
   glass155.position.x=17+motion*34*travel
   glass155.scale.setScalar(.56+.22*travel+.58*blast)
   glass155.children[1].material.opacity*=1-E(.32,.63)
   ruby155.uniforms.pulse.value*=1-E(.57,1.12)
  }
  localCam.lerp(p.set(73-8*travel*motion+93*push+5*sway,55+2*travel+20*push-3*sway,211-4*travel-24*push),hold)
  target.lerp(p.set(17,55-10*push,206+4*push),hold)
  eye161.set(hold,hold*(.12*push+.048*sway),hold*(10*push-4*travel*motion))
  return hold
 }
 const eye161=V()
