import {MathUtils} from 'three'
const S=MathUtils.smoothstep
export const blows=[53.03,54.22,55.38,57.03]
export const elevation=t=>47.6*(S(t,51.18,52.96)-S(t,56.96,58.98))
export function rally(t){
 let i=0
 while(i<3&&t>=blows[i]+.51)i++
 const age=t-blows[i],side=[0,-1,1,0][i]
 const reach=S(age,-.44,0)-S(age,.075,.49)
 const recoil=S(age,.025,.19)-S(age,.19,.49)
 return {i,age,side,reach,recoil,x:.5+side*(.49*reach+.31*recoil)}
}
// Sample the two armatures independently. The defender draws back
// before the incoming strike while the attacker extends.
export function exchange(t,red=false){
 if(t<=53.03)return 1.8*S(t,51.05,53.03)
 if(t>=57.03)return 1.8+.42*S(t,57.03,57.51)+2.35*S(t,57.51,58.98)
 const jab=t-(red?56.13:53.63)
 const hit=t-(red?55.38:54.22)
 const defend=t-(red?54.22:55.38)
 const thrust=Math.max(S(jab,-.22,0)-S(jab,.035,.27),S(hit,-.27,0)-S(hit,.075,.39))
 const guard=S(defend,-.38,-.14)-S(defend,.22,.47)
 return 1.8-.62*(1-thrust)-.32*guard+.62*(1-S(t,53.098,53.52))+.62*S(t,56.68,57.03)
}
