import {MathUtils} from 'three'
const S=MathUtils.smoothstep
export const elevation=t=>47.6*(S(t,51.18,52.96)-S(t,52.96,54.98))
export const exchange=t=>1.8*S(t,51.05,53.03)+.42*S(t,53.03,53.51)+2.35*S(t,53.51,54.98)
