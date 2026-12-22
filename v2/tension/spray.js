import * as T from 'three'
// Seed secondary droplets from exposed points of the baked liquid surface.
export function spray(h,frames,mat){
 const drops=[],tmp=new T.Object3D(),v=new T.Vector3(),axis=new T.Vector3(0,1,0)
 let seed=7301
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 for(let i=30;i<57;i++){
  const {v:p}=frames[i]
  const side=i%2?1:-1
  for(let j=0;j<5;j++){
   let k=-1,best=-Infinity
   const az=rnd()*2.62-.64
   for(let m=3*j;m<p.length;m+=15){
    if(p[m+1]<-1600||p[m]<300)continue
    const score=side*p[m+2]*Math.cos(az)+p[m+1]*Math.sin(az)+p[m]*rnd()*.73
    if(score>best){k=m;best=score}
   }
   if(k<0)continue
   const speed=1.67+rnd()*2.86
   drops.push({x:p[k]*.0001,y:p[k+1]*.0001,z:p[k+2]*.0001,
    start:1.72+(i+1+rnd())/30,vx:(i>43?2.36:-1.65)+3.35*rnd(),
    vy:speed*Math.sin(az),vz:side*(.54+speed*Math.cos(az)),
    r:.013+.055*rnd()**2})
  }
 }
 const mesh=new T.InstancedMesh(new T.SphereGeometry(1,7,4),mat,drops.length)
 mesh.frustumCulled=false;h.add(mesh)
 return t=>{
  let n=0
  for(const d of drops){
   const a=t-d.start
   if(a<=0||a>.49)continue
   const r=d.r*Math.min(1,a*32,5*(.49-a))
   tmp.position.set(d.x+d.vx*a-a*a,d.y+a*(d.vy-3.8*a),d.z+a*d.vz)
   v.set(d.vx-2*a,d.vy-7.6*a,d.vz).normalize();tmp.quaternion.setFromUnitVectors(axis,v)
   tmp.scale.set(r,r*(2.64-3.15*a),r);tmp.updateMatrix();mesh.setMatrixAt(n++,tmp.matrix)
  }
  mesh.visible=n>0;mesh.count=n
  if(n){mesh.instanceMatrix.clearUpdateRanges();mesh.instanceMatrix.addUpdateRange(0,16*n);mesh.instanceMatrix.needsUpdate=true}
 }
}
