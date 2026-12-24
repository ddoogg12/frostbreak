import * as T from 'three'
const S=T.MathUtils.smoothstep
export const waveHit=7.04+2.78/7.6
export const punchHit=17.774
export const rideTime=t=>t<17.5?t:t<19.98?17.5+(t-17.5)*.48/2.48:t<21.22?t-2:t<26.6?19.22+(t-21.22)*.38/5.38:t-7
// Keep the moving skin, shadow and garment surfaces intact during both phase changes.
export function reactions(layer,red){
 const state={value:new T.Vector3()},seen=new Set()
 red.traverse(o=>{
  if(!o.isMesh||seen.has(o.material))return
  const m=o.material;seen.add(m)
  const compile=m.onBeforeCompile,tag=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>tag+'-freeze27'
  m.onBeforeCompile=function(s,r){
   compile.call(this,s,r)
   s.uniforms.response=state
   s.vertexShader='varying vec3 phasePoint;\n'+s.vertexShader.replace('#include <project_vertex>',`phasePoint=(modelMatrix*vec4(transformed,1.)).xyz;
    #include <project_vertex>`)
   s.fragmentShader='varying vec3 phasePoint;uniform vec3 response;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    if(response.x+response.y>0.){
     vec3 u=phasePoint*vec3(10.,7.,9.);
     float f=sin(u.x+sin(u.y)*1.4+response.z)*cos(u.z+u.y)+.37*sin(3.1*u.z+u.x*2.3);
     vec3 grid=phasePoint*vec3(5.,4.,5.)+.044*vec3(sin(5.*u.y),cos(6.*u.x),sin(5.*u.z));
     vec3 edge=abs(fract(grid+grid.yzx*.56-grid.zxy*.38)-.5);
     float lines=1.95*min(edge.x,min(edge.y,edge.z))+.08*abs(f);
     float cover=smoothstep(phasePoint.y-.2,phasePoint.y+.15,2.8*response.x-.36+f*.13);
     float cell=abs(fract(dot(floor(phasePoint*9.),vec3(.373,.731,.591)))-.5);
     float heat=smoothstep(.0,.25,response.y)*smoothstep(.02,.75,response.y-.54*lines-.12*cell+.14*(1.-abs(phasePoint.y-1.35)));
     float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
     vec3 frost=vec3(.1,.46,.75)*(.59+.38*f)+vec3(.45,.64,.72)*rim+vec3(.45,.73,.86)*(1.-smoothstep(.02,.085,lines));
     outgoingLight=mix(outgoingLight,frost,.73*cover);
     vec3 rock=mix(vec3(.036,.003,.001),vec3(1.52,.047,.002),1.-smoothstep(.04,.72,lines));
     rock+=vec3(1.6,.74,.08)*(1.-smoothstep(.015,.17,lines));
     outgoingLight=mix(outgoingLight,rock,heat*(1.-.41*smoothstep(1.64,1.85,phasePoint.y)));
    }
    #include <opaque_fragment>`)
  }
 })
 const shards=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({color:0xa1e9ff,roughness:.18,metalness:.22,emissive:0x124766,flatShading:true}),130)
 const o=new T.Object3D()
 layer.add(shards);shards.frustumCulled=false
 const mist=new T.InstancedMesh(new T.PlaneGeometry(),new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{power:{value:0}},
  vertexShader:`varying vec2 st;void main(){
   st=uv-.5;vec4 center=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   center.xy+=st*instanceMatrix[0].x;gl_Position=projectionMatrix*center;
  }`,
  fragmentShader:`varying vec2 st;uniform float power;void main(){
   float cloud=1.-smoothstep(.03,.48,length(st)+.025*sin(28.*st.y+3.*cos(20.*st.x)));
   gl_FragColor=vec4(.84,.93,1.,power*cloud);
  }`
 }),26)
 mist.frustumCulled=false;layer.add(mist)
 const ring=new T.Mesh(new T.TorusGeometry(1,.026,6,64),new T.MeshBasicMaterial({color:0xffd18a,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
 ring.rotation.y=1.12;layer.add(ring)
 return (t,long=false)=>{
  const hit=t-punchHit
  ring.visible=hit>=0&&hit<.126
  if(ring.visible){
   ring.position.set(1.15+hit*7,1.48,.46+hit*5)
   ring.scale.setScalar(.23+hit*19)
   ring.material.opacity=1-S(hit,0,.126)
  }
  const age=t-waveHit,a=!long?age:age<.65?age:age<2.45?.65+(age-.65)*.12:age<4.12?.866+(age-2.45)*.31:1.3837+(age-4.12)*.75,ice=S(a,0,.48)-S(a,1.08,1.92),magma=S(a,.9,1.74)-S(a,1.95,2.53)
  state.value.set(ice,magma,Math.max(0,a-.85)*5)
  mist.visible=long&&age>3.37&&age<5.56
  if(mist.visible){
   mist.material.uniforms.power.value=.28*(S(age,3.37,4.2)-S(age,4.25,5.56))
   for(let j=0;j<26;j++){
    const b=j*2.4,t=Math.max(0,age-4.08),r=.43+t*(.84+.33*Math.sin(j))
    o.position.set(-1.15+r*Math.cos(b),.35+1.13*(j/26)+t*(.5+Math.sin(j*5)),r*Math.sin(b))
    o.rotation.set(0,0,0);o.scale.setScalar(.38+.9*t+.25*Math.cos(j))
    o.updateMatrix();mist.setMatrixAt(j,o.matrix)
   }
   mist.instanceMatrix.needsUpdate=true
  }
  shards.visible=a>0&&a<2.53
  if(!shards.visible)return
  for(let i=0;i<130;i++){
   const y=.04+1.91*(i/130),b=i*2.4,r=(long&&y>1.7?.17:.25)+.15*Math.sin(i*17)**2
   const lift=S(a-.18*y,0,.16),u=Math.max(0,(long?age-4.08:a-1.23)-(long?.15:.37)*Math.sin(i*32)**2)
   const size=(long?1-.94*S(y,1.43,1.65)*(1-S(u,0,.17)):1)*lift*(1-S(u,.15,.83))*(.037+.071*Math.sin(i)**2)
   o.position.set(-1.16+Math.cos(b)*(r+u*(long?5.45:2.78)),y+u*((long?1.5:0)+2.9*Math.cos(i*44)-5*u),Math.sin(b)*(.71*r+u*3.1))
   o.rotation.set(.26+u*6,b,Math.cos(b)*.41+u*4);o.scale.set(size*.6,size*1.94,size)
   o.updateMatrix();shards.setMatrixAt(i,o.matrix)
  }
  shards.instanceMatrix.needsUpdate=true
 }
}
