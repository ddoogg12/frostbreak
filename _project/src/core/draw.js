primer39.add(summit76.stage.children.at(-1),true);
let lastRank75=-1,lastSpeed75=-1;function draw(now,frame){if(!vr102.begin(now,frame))return;optics97.clock.value=mode==="viewer"?inspectionClock.elapsed:time;$('cast3').hidden=mode!=='intro'||playingFilm;viewRide.hidden=flying34||mode==='viewer'||(playingFilm&&previewOnly);if(playingFilm){let elapsed=Math.min(.12,(now-prev)/1000);prev=now;renderFilm(elapsed);vr102.next();return}if(mode==="viewer"){prev=now;showModel();vr102.next();return}
let dt=clamp((now-prev)/1000,0,.12);prev=now;clock+=dt;
 // Keep the shot on the same clock as the combined dialogue. Cap drift correction.
 if(mode==='race'&&activeVoice===16&&benStart>=0&&!audioEl.paused&&!audioEl.ended&&audioEl.readyState>=2&&audioEl.currentTime>0){
   const lag=time-benStart-.98-audioEl.currentTime
   if(Math.abs(lag)<.7)benStart+=clamp(lag*.18,-dt*.19,dt*.19)
 }
 for(let i=0;i<6;i++)step(dt/6);
let s=me.s,x=me.x,y=rideHeight(s),boost=me.v>65*sectorSpeed(s);asphalt.material.uniforms.burstAt.value.set(X(3114),-3114,benStart<0?-50:time-benStart-14.73);
if(ac){gain.gain.setTargetAtTime(muted||mode!=='race'?0:(activeVoice>=1&&activeVoice<=7||activeVoice===9||activeVoice>=12)&&!audioEl.ended?.05:s>3160?.062:.12,ac.currentTime,.04);engine.frequency.value=45+me.v*1.8*ride84.thrust;wind.frequency.value=110+(190+me.v*12+Math.max(0,1-Math.abs(1020-s)/210)*3100)*ride84.thrust}
shelf100.visible=flying34;asphalt.visible=verge.visible=gates100.visible=!flying34;for(let b of bikes){if(flying34){b.root.visible=false;continue}let z=b.s;let offset=b.x-me.x,avoid=b.i?clamp((10-Math.abs(z-s))/7)*Math.max(0,3.3-Math.abs(offset))*(offset>=0?1:-1):0;b.root.visible=!b.i||z-s> -4.5;if(flying34&&b.i){let drift=pass35(z,66,114,327,406)+pass35(z,1642,1702,1805,1845)+pass35(z,2012,2076,2830,2890);avoid+=drift*((b.i%2?1:-1)*(7.7+2.4*sin(b.i*17)**2)-b.x-avoid)}
 b.root.position.set(X(z)+clamp(b.x+avoid,-11.6,11.6),rideHeight(z),-z);b.root.rotation.order='YXZ';b.root.rotation.y=yaw(z)-b.dx*.009;b.root.rotation.x=Math.atan(rideHeight(z+1)-rideHeight(z));b.p.rotation.z=-b.dx*.024;b.p.position.y=.99+.067*sin(clock*5+b.i);for(let f of b.fire)f.scale.z=(.4+rand()*.25)*(b.v>65*sectorSpeed(z)?4:b.v/80+.3);b.dot.style.left=clamp(z*100/finish,0,100)+'%'}
pilot87.clear();if(!flying34)for(const jet of palmJets)jet.stream.visible=false;action(s);hazeFX(s);if(s<1250)ocean();cam.position.set(X(s-6.45)+x*.92,y+2.85,s*-1+6.45);cam.lookAt(X(s+11)+x*.86,y+1.12+2.35*Math.max(...cast.map(r=>clamp(1-Math.abs(s-r[2])/165))),-s-11);cam.position.y+=shake*.22*sin(time*77);cam.rotateZ(shake*.021*sin(time*65)-me.dx*.003+flash*.058*sin(time*85));cam.position.y+=flash*sin(time*115);cam.fov+=(shake*6+(boost?79-cam.fov:66+13*Math.max(...cast.map(r=>clamp(1-Math.abs(s-r[2])/165)))-cam.fov))*Math.min(1,dt*5);blizzard(s);let rideOn=aboard&&(mode==='race'||mode==='pause');let effects=rideOn?riderView(s,x,boost):null;if(rideOn)me.root.visible=false;if(rideOn&&flying34){me.root.position.y+=flight34(s,3);soar34(s)};thermalFront(s);crossing(s);duelOnTrack(s);ridePark(s,rideOn);let baseLens=cam.fov;followCast(s);duelFollow(s,effects);chase(s);lightRide(s,effects);
if(rideOn&&flying34)ride35(s);
if(rideOn&&flying34)ride36(s);else if(flying34&&mode==='end')$('msg').innerText='';
bay37.run(s,rideOn&&flying34);
crater39.update(s,rideOn&&flying34)

iceRun40.update(s,rideOn&&flying34)
if(skyCamera41){if(rideOn&&flying34)skyCamera41();skyCamera41=null}
broadside42.run(s,rideOn&&flying34);if(s>=2895&&s<2990&&finish===4200)aimLight70?.()
rift43.run(s,rideOn&&flying34)
collision99(s,rideOn&&flying34,rideOn)
crossing44.run(s,rideOn&&flying34)
stable39(s,dt,rideOn&&(flying34||s>=3160))
effects=flyout39(s,dt,effects);
summit76();if(rideOn&&flying34)ride84.head(s,dt);rescue112.visibility(s);ride107.update(s,dt,regular107());tide120.frame(s,dt);if(rideOn&&regular107())marcoShot131?.(s);dynamics156.apply(s,dt);bind157.frame(s);vr102.track(s);sonic89.tick(s,rideOn&&flying34,dt);if(mode==='race'||mode==='pause'){front34(me.s);spatial34.run(s)
front35(s);}else {front34(-1);front35(-1)}
if(mode==='intro'){
 const upright=innerWidth<=630&&innerHeight>520||innerWidth<=innerHeight;
 const drift=.18*sin(.23*clock);
 cam.position.set(X(0)-(upright?6.65:5.85)+drift,y+2.23,1.94+drift);
 cam.lookAt(X(0),y+1.38,0);
 cam.fov=upright?64:55;
 if(upright)cam.rotateX(-.245);else cam.rotateY(Math.atan(.225*Math.min(2.3,cam.aspect)));
}
cam.updateProjectionMatrix();sky.position.copy(cam.position);
if(!flying34&&lastRank75!==rank){$('pos').innerHTML='<b>'+rank+'</b> / 8';lastRank75=rank}
const speed75=Math.round(me.v*3.6)
if(lastSpeed75!==speed75){$('vel').innerHTML='<b>'+speed75+'</b>';lastSpeed75=speed75}$('bar').style.width=me.fuel+'%';$('info').textContent=time.toFixed(2)+' s　 /　 '+Math.max(0,Math.ceil(finish-s))+' m';
if(mode==='race')$('msg').innerText=flying34?'':benStart>=0&&time-benStart<16.7?'':count>0?Math.ceil(count/.8):time<.75?(flying34?'이륙':'GO !'):me.boost>0?'BOOST !':'';
$('shade').style.backgroundColor='rgba(200,255,255,'+Math.max(whiteout,flash*2)+')';
if(pack.visible&&!flying34)$('shade').style.backgroundColor='rgba(255,88,12,'+(.49*bellRide((s-1150)/30-20.99,.25))+')';
// Reuse scene matrices for the reflection and main pass. Skip subpixel details in fog.
for(const [patch,range] of scenery){
 const {x,z}=patch.position
 patch.visible=!(epoch76>=0&&time-epoch76<26&&x< -63&&z< -3840)&&Math.abs(cam.position.z-z)<range&&!(flying34&&s>513&&s<789&&z< -500&&z> -906&&x<X(-z)-12&&x> -264)&&!(flying34&&s>1460&&s<1880&&z< -1430&&z> -1910&&x>24&&x<230)&&!(flying34&&s>2710&&s<3280&&z< -2910&&z> -3230&&x<X(-z)-15&&x> -175)&&!(flying34&&s>2370&&s<2910&&z< -2420&&z> -2980&&x<X(-z)-18&&x> -245)&&!(flying34&&s>800&&s<1110&&z< -740&&z> -1260&&x<X(-z)-26&&x> -300)&&!(flying34&&z< -3270&&z> -3685&&x>X(-z)+10&&x<220)&&!(flying34&&z< -1900&&z> -2295&&x<X(-z)-12&&x> -205)
 }
lightSlots39.update(s);tide120.mask();
scene.updateMatrixWorld();syncBlue69?.();scene.matrixWorldAutoUpdate=false;
// Road is hidden below the deck, the smoke volume and the sky during the climb.
const reflect=!(epoch76>=0&&time-epoch76<(regular107()?131:26))&&mobileFrame++%(regular107()?ride107.period():phoneMode?3:2)===0&&!(flying34&&benStart>=0&&time-benStart>13.5&&time-benStart<16.41);
scene.traverseVisible(o=>{
 if(!o.isMesh||o.isInstancedMesh||!o.frustumCulled||o.layers.mask!==1||!o.geometry.boundingSphere)return;
 const m=o.matrixWorld.elements,r=o.geometry.boundingSphere.radius;
 const d=Math.abs(m[14]-cam.position.z);
 if(d<55)return;
 const radius=r*Math.sqrt(Math.max(m[0]**2+m[1]**2+m[2]**2,m[4]**2+m[5]**2+m[6]**2,m[8]**2+m[9]**2+m[10]**2));
 if((d>520&&radius<25)||(d>170&&radius<d*.003)){o.layers.mask=0;culled.push(o)}
 else if(reflect&&radius<d*.026){o.layers.mask=2;refOnly.push(o)}
});
if(reflect)reflectRoad(s);
for(let o of refOnly)o.layers.mask=1;refOnly.length=0;
lens74U.clock74.value=flying34&&benStart>=0&&(mode==="race"||mode==="pause")?time-benStart:-1
lens74U.ratio74.value=cam.aspect
if(vr102.active)vr102.stereo(s);else if(!dive88.render(rideOn&&flying34))daylightPass(s);
lightSlots39.release();
for(let o of culled)o.layers.mask=1;culled.length=0;scene.matrixWorldAutoUpdate=true;tide120.restore();if(vr102.active){cam.fov=baseLens;vr102.finish();vr102.next();return}if(flying34&&benStart>=0&&gasDepth51&&(mode==='race'||mode==='pause'))gas73(time-benStart,gasDepth51,gasWidth51,gasHeight51);cam.fov=baseLens;if(effects)cockpitRide(...effects);else visor.style.opacity=0;

cinders74(lens74U.clock74.value);
if(gasDepth51&&s>3629&&s<3853&&(mode==="race"||mode==="pause"))gas51(s,gasDepth51,gasWidth51,gasHeight51);
if(s>3890&&s<3970&&(mode==="race"||mode==="pause"))crater39.render59();
if(s>3250&&s<3975&&(mode==="race"||mode==="pause"))visor63.render(s);
if(!primed51&&gasDepth51&&(mode==="intro"||count>0)){primed51=true;cinders74(14.41);gas73(14.94,gasDepth51,gasWidth51,gasHeight51,true);gas51(3634,gasDepth51,4,4,true)}
ride84.draw(rideOn&&flying34);dive88.lens(rideOn&&flying34);primer39.warm();vr102.next()}
vr102.next()

;window.frostReady127=true;