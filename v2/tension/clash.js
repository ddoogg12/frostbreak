import * as T from 'three'
const S=T.MathUtils.smoothstep,V=T.Vector3
export function contest(a){
 return -3.95*S(a,0,.79)+7.5*S(a,.79,1.61)-6.39*S(a,1.61,2.32)+4.89*S(a,2.32,2.9)-2.05*S(a,2.9,3.38)
}
export function flash(a){
 if(a<0||a>3.99)return 0
 let energy=0
 for(const at of [0,.79,1.61,2.32,2.9,3.45]){
  if(a>=at)energy=Math.exp(-6*(a-at))
 }
 return energy
}
// A single dynamic ribbon mesh. Each strand has independent forks, a fine hot
// core and a wider red sheath. Geometry stays coherent between discharges.
export function lightning(root){
 const geometry=new T.BufferGeometry(),capacity=18*24
 const data=new T.BufferAttribute(new Float32Array(capacity*12),3).setUsage(T.DynamicDrawUsage)
 const uv=new T.BufferAttribute(new Float32Array(capacity*8),2),indices=[]
 for(let i=0;i<capacity;i++){
  const n=4*i
  indices.push(n,n+1,n+2,n+2,n+1,n+3)
  uv.array.set([-1,0,1,0,-1,1,1,1],i*8)
 }
 geometry.setAttribute('position',data);geometry.setAttribute('uv',uv);geometry.setIndex(indices)
 const opacity={value:1}
 const material=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:{opacity},
 vertexShader:`varying float side;void main(){side=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying float side;uniform float opacity;
 void main(){
 float d=abs(side),core=1.-smoothstep(.015,.106,d);
 vec3 red=mix(vec3(.57,.0,.015),vec3(1.,.006,.026),1.-smoothstep(.12,.44,d));
 gl_FragColor=vec4(red+core*vec3(.05,.54,.41),opacity*(1.-smoothstep(.19,.95,d)));
 }`})
 material.forceSinglePass=true
 const mesh=new T.Mesh(geometry,material);mesh.frustumCulled=false;mesh.renderOrder=6;root.add(mesh)
 const prev=new V(),next=new V(),branch=new V(),fork=new V(),side=new V()
 let count=0
 function segment(a,b,r){
  const j=count++*4
  side.set(b.y-a.y,a.x-b.x,0).normalize().multiplyScalar(r)
  data.setXYZ(j,a.x-side.x,a.y-side.y,a.z);data.setXYZ(j+1,a.x+side.x,a.y+side.y,a.z)
  data.setXYZ(j+2,b.x-side.x*.86,b.y-side.y*.86,b.z);data.setXYZ(j+3,b.x+side.x*.86,b.y+side.y*.86,b.z)
 }
 return (a,x,charge,soft,scale=1,y=11,z=62)=>{
  mesh.scale.setScalar(scale);mesh.position.set(x*(1-scale),y-11*scale,z-62*scale)
  mesh.visible=a>=0&&a<3.93
  if(!mesh.visible)return
  const blast=Math.max(0,a-3.45),pulse=flash(a)
  const fade=1-S(blast,.08,.48)
  opacity.value=(soft?.65:.98)*fade
  const length=(5+charge*6+6*pulse+blast*54)*S(a,0,.07)
  count=0
  for(let j=0;j<15;j++){
   const phase=Math.floor(a*6+j*.39),seed=phase*21+j*56
   const theta=j*2.4+.27*Math.sin(seed)+.21*a
   const dx=Math.cos(theta),dy=Math.sin(theta),dz=.66*Math.sin(31*j+1)-.31
   const reach=length*(.6+.4*Math.sin(seed*.7)**2)
   const width=(.27+.26*charge+.33*pulse)*(soft?.76:1)
   prev.set(x,11,62)
   for(let k=1;k<=13;k++){
    const u=k/13,r=reach*u,w=width*(1.08-u)
    const bend=reach*(.048*Math.sin(seed+13.8*k)+.075*Math.sin(j+5*u+2*a))
    next.set(x+dx*r-dy*bend,11+dy*r+dx*bend,62+dz*r+.42*Math.sin(k+seed))
    segment(prev,next,w)
    if(k===4||k===8){
     branch.copy(next)
     for(let l=1;l<=4;l++){
      const d=l*.058*reach,b=(k===4?1:-1)*d*(.67+.26*Math.sin(l*2+seed))
      fork.set(next.x+dx*d-dy*b,next.y+dy*d+dx*b,next.z+d*dz)
      segment(branch,fork,w*(.61-.12*l));branch.copy(fork)
     }
    }
    prev.copy(next)
   }
  }
  geometry.setDrawRange(0,count*6);data.clearUpdateRanges();data.addUpdateRange(0,count*12);data.needsUpdate=true
 }
}
