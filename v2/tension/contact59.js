import {Vector3,MathUtils} from 'three'
// World-space contact samples from the two posed rigs at each hit.
// Keep the impulse at the collision, independent of playback order and recoil.
export const contacts=[
 [53.03,.378,49.059,58.245,0,.22,.29],
 [54.22,.034,49.343,57.983,-.18,.05,.26],
 [55.38,.969,48.862,57.987,.21,-.08,.32],
 [57.03,.510,48.960,58.270,0,.13,.61],
 [65.23,-1.109,1.798,57.934,-.095,.155,.24],
 [71.18,.435,3.060,58.28,0,-.16,.48],
 [72.04,.515,2.507,58.28,0,.09,.41]
].map(([time,x,y,z,dx,dy,dz])=>({time,origin:new Vector3(x,y,z),dx,dy,dz}))
const S=MathUtils.smoothstep
// A short compression, delayed body displacement and one damped return.
// Apply in camera axes after the rail so a reverse angle still pushes away.
export function recoil59(t,cam,soft){
 if(soft||t<53||t>72.74)return
 for(const hit of contacts){
  const u=t-hit.time
  if(u<=0||u>=.68)continue
  const push=S(u,.016,.153)-S(u,.153,.54)-.13*(S(u,.28,.47)-S(u,.47,.68))
  const tap=S(u,0,.031)-S(u,.031,.098)
  const gain=cam.aspect<1?.68:1
  cam.translateZ(gain*hit.dz*(push+.24*tap))
  cam.translateY(gain*hit.dy*(push-.34*tap))
  const side=cam.position.z>58?1:-1
  cam.translateX(gain*hit.dx*side*push)
  cam.rotateZ(-gain*hit.dx*side*(.21*push+.085*tap))
  cam.rotateX(gain*hit.dy*(.08*tap-.055*push))
 }
}
