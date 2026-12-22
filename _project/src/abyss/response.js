 // Blend the Blender correctives in mesh space before the armature shader.
 // Sample by scene time, so seeking and replay don't accumulate displacement.
 const response159=(()=>{
  const source=ASSET("impact159"),meshes=new Map(),tracks=[]
  function init(c){
   for(const [actor,regions] of Object.entries(source)){
    for(const [name,[curve,channels]] of Object.entries(regions)){
     const track={actor,name,curve,value:0}
     tracks.push(track)
     for(const [id,[scale,packed]] of Object.entries(channels)){
      const {position:p,normal:n}=c[id].geometry.attributes
      const data=new Int8Array(decode127(packed).buffer)
      if(data.length!==6*p.count)throw Error('Impact topology '+id)
      if(!meshes.has(id))meshes.set(id,{p,n,base:p.array.slice(),normal:n.array.slice(),layers:[],active:false})
      meshes.get(id).layers.push({track,scale,data})
     }
    }
    delete source[actor]
   }
  }
  function pose(c,u){
   if(!tracks.length)init(c)
   const hit=u<60?56.86:u<70?66.88:u<74?72.58:76.58
   const f=(u-hit)*120,i=Math.floor(f),gain=hit===66.88?.52:hit===72.58?.69:1
   let ribs=0,core=0,brace=0,shoulder=0
   for(const t of tracks){
    const a=t.curve
    const live=t.actor==='Teach'||t.actor===(hit<60?'Sengoku':'Newgate')
    t.value=live&&i>=0&&i+1<a.length?gain*(a[i]+(a[i+1]-a[i])*(f-i)):0
    if(hit===72.58&&t.name==='Contact')t.value=0 // pole grip
    if(t.actor==='Teach'){
     if(t.name==='Ribs')ribs=t.value
     if(t.name==='Core')core=t.value
     if(t.name==='Brace')brace=t.value
     if(t.name==='Shoulder')shoulder=t.value
    }
   }
   for(const [id,m] of meshes){
    const skip=id==="palm1"?hit===66.88:id==="palm-1"&&hit!==66.88
    let active=false
    for(const l of m.layers)if(!skip&&l.track.value){active=true;break}
    if(!active&&!m.active)continue
    m.active=active
    const p=m.p.array,n=m.n.array
    p.set(m.base);n.set(m.normal)
    for(const {track,scale,data} of m.layers){
     const w=track.value*(hit===76.58&&track.name==="Contact"?1.24:1)
     if(skip||!w)continue
     for(let j=0,k=0;j<p.length;j+=3,k+=6){
      for(let q=0;q<3;q++){
       p[j+q]+=w*scale*data[k+q]
       n[j+q]+=w/63*data[k+3+q]
      }
     }
    }
    m.p.needsUpdate=m.n.needsUpdate=true
   }
   // Bend before foot IK and before computing attack anchors.
   if(ribs||core||brace||shoulder){
    c.spine.rotation.x+=-.078*ribs+.035*core
    c.spine.rotation.y-=.049*shoulder
    c.teachneck.rotation.x+=.084*core-.042*brace
    c.cloak.rotation.x+=.065*core-.078*brace
    if(hit===76.58){
     c.pelvis.position.y-=.094*brace
     c.pelvis.position.z-=.066*core
    }
   }
  }
  function opponent(chest,face){
   for(const t of tracks){
    if(!t.value||t.actor==='Teach')continue
    if(t.name==='Shoulder')chest.rotation.y+=.044*t.value
    if(t.name==='Ribs')chest.rotation.x-=.064*t.value
    if(t.name==='Core')face.rotation.x+=.088*t.value
   }
  }
  return {pose,opponent}
 })()
