import * as T from 'three'
import {track} from './flight'
export function blast(scene){
 let seed=10092
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const plane=new T.PlaneGeometry(1,1)
 const fog=new T.InstancedMesh(plane,new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
  vertexShader:`varying vec2 u;varying float power;void main(){
   vec4 mv=viewMatrix*vec4(instanceMatrix[3].xyz,1.);
   mv.xy+=position.xy*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
   u=uv*2.-1.;power=instanceMatrix[2].z;
   gl_Position=projectionMatrix*mv;
  }`,
  fragmentShader:`varying vec2 u;varying float power;
  void main(){float q=max(0.,1.-dot(u,u));float v=q*q*power;
  gl_FragColor=vec4(.82,.96,1.,v);}`
 }),430)
 fog.frustumCulled=false;fog.renderOrder=4;scene.add(fog)
 const m=new T.Matrix4(),gates=[8.27,8.92,9.6,10.32,10.94,11.58,12.24,12.87].map(k=>[k,...track(k).slice(1,4)])
 const dust=Array.from({length:430},(_,i)=>[rand(),rand(),rand(),rand(),i%2?1:-1])
 return t=>{
  fog.visible=t>4.78&&t<14.1
  if(!fog.visible)return
  let n=0
  const cloud=(x,y,z,w,h,a)=>{m.makeScale(w,h,a);m.setPosition(x,y,z);fog.setMatrixAt(n++,m)}
  dust.forEach(([a,b,c,d,s],i)=>{
   if(i<140){
    const u=t-5.215
    if(u<0||u>1.39)return
    const r=.2+u*(18+3*a),k=b*6.283
    cloud(r*Math.cos(k),.09+u*c*2.1,r*Math.sin(k),.31+u*4,.22+u*(1.4+d*3),.46*(1-u/1.39))
   }else if(i<200){
    const u=t-5.21
    if(u<0||u>.25)return
    const k=a*6.283,r=.15+u*5.8
    cloud(r*Math.cos(k),1.54+r*Math.sin(k),.3+u*18,.17+b*.36,.19+c*.24,.52*(1-u/.25))
   }else{
    const [k,x,y,z]=gates[i%8],u=t-k+.46
    if(u<0||u>1.4)return
    cloud(x+s*(2.8+a*5-u*3),y+3.2+b*4-u*8,z+c*7-2,1.2+d*4,1.2+d*4,.29*Math.sin(u*2.24))
   }
  })
  fog.count=n;fog.instanceMatrix.needsUpdate=true
 }
}
