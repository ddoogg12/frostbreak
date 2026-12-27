import * as T from 'three'
import {path85} from './director85.js'
import {breach85} from './breach85.js'
const S=T.MathUtils.smoothstep
const dodge=(t,at)=>S(t,at-.36,at)*(1-S(t,at+.038,at+.49))
const strikes=[[6.34,.23,-1],[9.55,.33,1],[11.27,.23,-1],[13.46,.3,1],[19.4,1.28,1],[21.34,.57,-1],[23.26,.46,1],[24.8,.33,-1],[29.6,.42,1],[34.6,.3,1],[38.62,.18,-1],[44.12,.86,-1]]
export function ride85(scene,harbour,cam,rider){
 const g=new T.Group();scene.add(g)
 const deck=breach85(g,harbour.children[0]),path=new Float64Array(8)
 const lens=new T.Vector4(),mat=new T.ShaderMaterial({
 uniforms:{u:{value:lens}},transparent:true,depthWrite:false,depthTest:false,
 vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 st;uniform vec4 u;
 void main(){
 vec2 p=st-.5;float t=u.x;
 float shafts=.5+.5*sin(28.*p.x+6.*p.y+sin(p.x*15.+t)*2.+t);
 float s=length(p);float flash=u.z;
 vec3 water=mix(vec3(.002,.044,.12),vec3(.03,.54,.70),pow(st.y,1.8)*(.8+.2*shafts));
 vec2 q=vec2(17.*p.x,11.*p.y-t*2.7);float h=fract(sin(dot(floor(q),vec2(12.33,75.8)))*4263.);
 float ring=length(fract(q)-.5);
 float drops=smoothstep(.84,.99,h)*(1.-smoothstep(.08,.135,ring))*u.w;
 float mist=clamp(u.y*(.71+.41*s)+flash+drops,0.,1.);
 gl_FragColor=vec4(mix(water,vec3(.87,.98,1.),clamp(flash*1.4+drops,0.,1.)),mist);
 }`})
 const screen=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 screen.frustumCulled=false;screen.renderOrder=999;g.add(screen)
 const shock={origin:new T.Vector3(0,0,-.68),distance:1.2},pan=[0,0],v=new T.Vector3()
 function draw(state,actors,soft,render){
  const t=state.t,p=path85(t,path)
  let latest=null
  for(const e of strikes){if(t<e[0])break;latest=e}
  if(latest){
   shock.t=latest[0];shock.force=latest[1];shock.side=latest[2]
   shock.hot=latest[2]>0;shock.mixed=latest[1]>.7
  }
  const age=latest?t-latest[0]:99
  const damp=soft?.2:1
  const shake=latest?latest[1]*Math.exp(-age*7)*damp:0
  const body=rider.advance(t,latest?shock:null,null,.33,p[6]*damp)
  const slip=dodge(t,11.23)-dodge(t,13.53)
  cam.position.set(p[1],p[2]-.32*slip,p[3]+.58*slip)
  cam.rotation.set(p[5]+shake*.114*Math.sin(age*44),-p[4],(p[6]+.28*slip)*damp+shake*.16*Math.sin(age*36),'YXZ')
  cam.translateX(body.x*.54*damp);cam.translateY(body.y*.23*damp);cam.translateZ(body.z*.42*damp)
  cam.rotateZ(body.roll*.58*damp)
  cam.fov=rideFov(p[7],damp,cam.aspect)+shake*5
  cam.updateProjectionMatrix();cam.updateMatrixWorld(true)
  deck(t,cam)
  const depth=S(-cam.position.y,.83,1.64)
  const flash=(latest?Math.exp(-age*9)*latest[1]:0)+.57*Math.exp(-Math.abs(t-29.6)*6)
  lens.set(t,depth,flash*(soft?.22:.78),S(t,29.45,29.71)-S(t,29.8,31.46))
  screen.visible=lens.y+lens.z+lens.w>.002
  render(state,actors,cam,soft)
  state.contact=rider.debris.state
  for(let j=0;j<2;j++)pan[j]=T.MathUtils.clamp(v.copy(actors[j].face).project(cam).x,-.86,.86)
  state.pan=pan;state.depth=depth;state.sweep=p[6];state.wind=.24+.66*S(p[7],69,99);state.boost=0
  state.hush=.93*((S(t,19.04,19.32)-S(t,19.36,19.41))+(S(t,43.8,44.02)-S(t,44.08,44.13)))
 }
 return {group:g,draw}
}
function rideFov(f,damp,aspect){return Math.min(112,71+(f-71)*(.44+.56*damp)+Math.max(0,1-aspect)*29)}
