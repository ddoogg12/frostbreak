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
// Sample the two armatures independently. The defender raises his guard
// before the incoming strike. Both reach the same contact pose on impact.
export function exchange(t,red=false){
 if(t<53.03)return 1.8*S(t,51.05,53.03)
 if(t>=57.03)return 1.8+.42*S(t,57.03,57.51)+2.35*S(t,57.51,58.98)
 const {age,side}=rally(t)
 const counter=side===(red?-1:1)
 return 1.8-.62*(1-S(age,counter?-.44:-.32,0)+S(age,.068,counter?.49:.39))
}
