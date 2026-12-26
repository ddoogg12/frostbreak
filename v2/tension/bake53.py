"""V52 Blender rig basis + sampled two-fighter contact choreography. Run from tension."""
import gzip,bpy,os,json,math,base64,struct
from mathutils import Vector as V,Quaternion as Q
from math import pi,sin
def S(x,a,b):
 x=max(0,min(1,(x-a)/(b-a)));return x*x*(3-2*x)
def quat(a):return Q((a[-1],*a[:-1])).normalized()
def window(t,a,b,c,d):return S(t,a,b)-S(t,c,d)
data=json.load(open('motion52.json'))
source=json.load(gzip.open('duel53.json.gz'))
convert=Q((1,0,0),pi/2)
hits=[53.03,54.22,55.38,57.03,60.37,60.93,61.49,64.18,65.23,67.76,68.44,69.12,71.18,72.04]
# Contact time, anticipation length, recovery, source release frame (seconds), weight.
cues=[
 [(53.03,.86,.4,2.14,.48),(54.22,.65,.48,1.98,.33),(55.19,.44,.49,12.04,-.22),(57.03,.95,.59,2.14,.55),
  *[(h-.49,.36,.28,6.56,.47) for h in hits[4:7]],(62.8,.78,.58,12.04,.32),(64.14,.61,.45,12.04,.54),(65.23,.63,.6,2.14,.64),
  *[(h-.18,.43,.33,6.56,.38) for h in hits[9:12]],(71.18,.91,.79,2.14,.52)],
 [(53.03,.91,.55,1.77,.45),(54.09,.55,.32,6.85,.26),(55.38,.75,.55,1.77,.55),(57.03,.85,.55,1.77,.56),
  *[(h,.37,.3,6.85,.46) for h in hits[4:7]],(62.9,.82,.46,6.85,.34),(64.18,.67,.52,1.77,.55),(65.11,.4,.45,6.85,-.22),
  *[(h-.92,.42,.36,11.31,.39) for h in hits[9:12]],(71.18,.93,.75,1.77,.65)]]
out={}
for red,name in enumerate(['Kuzan','Akainu']):
 d=data[name];raw=base64.b64decode(d['stream'])
 original=json.load(open(name+'52.json'))
 rest=original['rest'];parents=original['parents']
 F=len(source)
 def at(k,j):
  x,y,z,a,b,c,e=struct.unpack_from('<7h',raw,(k*19+j)*14)
  return Q((e,a,b,c)).normalized()
 # Recover Blender's local rotation contribution relative to the underlying GLB.
 def diff(sec,j):
  f=sec*30;k=int(f)
  def offset(n):return quat(original['frames'][n][j][10:]).inverted()@at(n,j)
  return offset(k).slerp(offset(k+1),f-k)
 frames=[]
 for i,row in enumerate(source):
  t=51+i/30
  loc=[V(b[:3]) for b in row[red]]
  rot=[quat(b[3:]) for b in row[red]]
  for h,pre,post,clip,w in cues[red]:
   age=t-h
   if not -pre<age<post:continue
   a=age/pre if age<0 else age/post
   phase=clip+min(a,0)*.91+max(a,0)*.57
   # Retain exact kick/hand contacts. Larger load in the hips, later follow-through in the wrists.
   force=w*window(a,-1,-.45,.4,1)*(.98-.88*window(age,-.16,-.025,.029,.16))
   for j in range(1,19):
    leg=j in (9,10,11,16,17,18)
    if leg and 67.1<t<71:continue
    delay=0 if j<3 else .027 if j<5 else .019+.018*((j-5)%7)
    amp=.43 if leg else .68 if j in (7,8,14,15) else 1
    inc=diff(phase-delay,j);rot[j+1]=rot[j+1]@Q().slerp(inc if force>=0 else inc.inverted(),abs(force)*amp)
  # Counter-rotate the shoulder and pelvis while slipping under the right fist.
  side=window(t,63.63,64.12,64.26,64.93)
  if not red:
   rot[2]=rot[2]@Q((0,1,0),-.22*side)
   rot[3]=rot[3]@Q((0,1,0),.43*side)
   rot[5]=rot[5]@Q((0,1,0),-.21*side)
  else:
   # Keep the free arm in a continuous raised guard across the three meteor releases.
   hold=window(t,66.22,66.95,68.91,69.64)
   for j in [5,6,7,8]:rot[j+1]=rot[j+1].slerp(at(336,j),hold)
  # Bring the overhead counter across the duck instead of passing metres behind.
  near=window(t,63.69,64.17,64.24,64.81)
  loc[0]+=V((1.16,-.56,-1.49) if red else (0,0,1.29))*near
  # The launch starts on the last frame of an unrelated GLB root track.
  if i and i<12:
   mix=S(i,1,12)
   for j in range(20):
    rot[j]=frames[0][1][j].slerp(rot[j],mix)
    if j or red:loc[j]=frames[0][0][j].lerp(loc[j],mix)
  frames.append((loc,rot))
 # Diffuse high angular velocities on the rotation sphere. Keep the contact samples sharp.
 for repeat in range(9):
  new=[]
  for i,(P,R) in enumerate(frames):
   if i==0 or i==F-1:new.append((P,R));continue
   t=51+i/30;gap=min(abs(t-h) for h in hits)
   pp,rp=frames[i-1];pn,rn=frames[i+1]
   pos=[];rot=[]
   for j,q in enumerate(R):
    if j==0 and repeat>1:pos.append(P[j]);rot.append(q);continue
    m=rp[j].slerp(q,.5).slerp(q.slerp(rn[j],.5),.5)
    angle=2*math.acos(min(1,abs(q.dot(m))))
    keep=S(gap,.015,.14)
    mix=max(.96*S(angle,.035,.23),(.44 if j else .36)*keep)
    rot.append(q.slerp(m,mix))
    pos.append(P[j].lerp((pp[j]+pn[j])*.5,.29*keep if repeat<3 else 0))
   new.append((pos,rot))
  frames=new
 # Limit isolated quaternion flips in elbow/wrist chains with bidirectional blending.
 for j in [6,7,8,9,13,14,15,16]:
  for order in (range(1,F),range(F-2,-1,-1)):
   for i in order:
    a=frames[i-order.step][1][j];b=frames[i][1][j]
    ang=2*math.acos(min(1,abs(a.dot(b))))
    if ang>.44:frames[i][1][j]=a.slerp(b,.44/ang)
 bpy.ops.wm.open_mainfile(filepath=os.path.abspath(name+'52.blend'))
 arm=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE')
 arm.animation_data_clear()
 sc=bpy.context.scene;sc.frame_start=1;sc.frame_end=F;sc.render.fps=30
 bones=[next(b for b in arm.pose.bones if b.name.replace('.','')==n) for n in d['names']]
 offsets=[(convert@quat(r[3:7])).inverted()@(arm.matrix_world@b.bone.matrix_local).to_quaternion() for b,r in zip(bones,rest)]
 base=[quat(r[10:]) for r in rest]
 prev={};encoded=bytearray()
 for f,(loc,rot) in enumerate(frames):
  for i,b in enumerate(bones):
   basis=offsets[i]
   v=basis.inverted()@base[i].inverted()@(loc[i+1]-V(rest[i][7:10]))
   r=(basis.inverted()@base[i].inverted()@rot[i+1]@basis).normalized()
   if i in prev and prev[i].dot(r)<0:r.negate()
   prev[i]=r
   b.rotation_mode='QUATERNION';b.rotation_quaternion=r;b.location=v
   for key in ('location','rotation_quaternion'):b.keyframe_insert(data_path=key,frame=f+1,group=b.name)
 arm.animation_data.action.name=name+' Linked counter 53'
 for t in hits:sc.timeline_markers.new('Impact %.2f'%t,frame=round((t-51)*30)+1)
 for f in range(F):
  sc.frame_set(f+1)
  loc,rot=frames[f]
  encoded.extend(struct.pack('<7h',*[round(x*480) for x in loc[0]],*[round(x*32766) for x in (rot[0].x,rot[0].y,rot[0].z,rot[0].w)]))
  for i,b in enumerate(bones):
   basis=offsets[i]
   q=(base[i]@basis@b.rotation_quaternion@basis.inverted()).normalized()
   p=V(rest[i][7:10])+base[i]@basis@b.location
   encoded.extend(struct.pack('<7h',*[round(x*8000) for x in p],*[round(x*32766) for x in (q.x,q.y,q.z,q.w)]))
 out[name]=dict(names=d['names'],stream=base64.b64encode(encoded).decode())
 sc.frame_set(1);bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'53.blend'),compress=True)
json.dump(out,open('motion53.json','w'),separators=(',',':'))
