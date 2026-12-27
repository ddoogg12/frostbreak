"""Blender 4.5, V73 armatures. Author in duel coordinates, solve the limbs,
key local rotations and read back the evaluated Blender actions at 60 Hz."""
import bpy,json,math,base64,struct,os
from mathutils import Quaternion as Q,Vector as V
X,Y,Z=V((1,0,0)),V((0,1,0)),V((0,0,1))
def quat(v):return Q((v[3],*v[:3])).normalized()
def S(x,a,b):
 u=max(0,min(1,(x-a)/(b-a)));return u*u*(3-2*u)
def pulse(t,a,b,c,d):return S(t,a,b)-S(t,c,d)
def axis(a,b):return a.normalized().rotation_difference(b.normalized())
# Back chamber XYZ, extended wrist ray XYZ, torso coil, load depth, drive, bank.
profiles={
 'bird':((-.065,-.17,.32),(1,.13,-.26),.49,.15,.32,-.14),
 'spear':((.04,.45,.32),(.95,-.23,-.12),.35,.08,.21,.22),
 'ice':((.22,.38,.25),(.67,-.76,.15),.13,.24,.15,-.09),
 'punch':((.09,-.16,.21),(1,.08,-.28),.38,.09,.27,.12),
 'kick':((.12,.09,.19),(.36,.37,.63),.51,.17,.24,.34),
 'upper':((.02,-.54,.15),(.58,.84,-.17),.44,.26,.29,-.2),
 'eruption':((-.11,-.18,.38),(1,.07,-.21),.58,.22,.40,.12),
 'hound':((-.11,-.17,.46),(.98,-.11,-.28),.45,.13,.34,.26),
 'meteor':((.21,-.5,.16),(.27,.98,.17),.28,.23,.12,-.22),
 'cross':((.07,-.26,.27),(.98,.12,-.35),.43,.12,.28,.12)}
out={}
for hot,name in enumerate(['Kuzan','Akainu']):
 bpy.ops.wm.open_mainfile(filepath=os.path.abspath(name+'73.blend'))
 sc=bpy.context.scene;sc.frame_set(1);sc.timeline_markers.clear()
 arm=next(o for o in sc.objects if o.type=='ARMATURE')
 arm.animation_data_clear()
 d=json.load(open(name+'52.json'));parents=d['parents']
 bones=[next(b for b in arm.pose.bones if b.name.replace('.','')==n) for n in d['names']]
 raw=base64.b64decode(json.load(open('motion53.json'))[name]['stream'])
 guard=[struct.unpack_from('<7h',raw,(164*20+i)*14) for i in range(1,20)]
 rot=[quat(v[3:]) for v in guard];loc=[V(v[:3])/8000 for v in guard]
 base=[quat(r[10:]) for r in d['rest']]
 convert=Q(X,math.pi/2)
 basis=[(convert@quat(r[3:7])).inverted()@(arm.matrix_world@b.bone.matrix_local).to_quaternion() for b,r in zip(bones,d['rest'])]
 side=1 if hot else -1;orient=Q(Y,0 if hot else -math.pi/2)
 active=12 if hot else 5;off=17-active
 fingers=[];fingerbase=[]
 if not hot:
  for digit in ('Thumb','Index','Middle','Ring','Little'):
   for j in range(1,4):
    b=arm.pose.bones[digit+str(j)+'.L'];fingers.append(b)
    fingerbase.append((arm.matrix_world@b.bone.matrix_local).to_quaternion())
 def stage(v):return V((side*v[0],v[1],v[2]))
 # Planted feet in the moving duel frame. Keep shin length and ankle orientation.
 bindPose=[];xyz=[]
 for i,p in enumerate(parents):
  P=bindPose[p] if p>=0 else orient
  bindPose.append(P@rot[i]);xyz.append((xyz[p] if p>=0 else V())+P@loc[i])
 def plant(local,shift,t,skill,react=False):
  q=[];pos=[]
  for i,p in enumerate(parents):
   P=q[p] if p>=0 else orient
   q.append(P@local[i]);pos.append((pos[p] if p>=0 else shift)+P@loc[i])
  front=16 if hot else 9
  for i in [9,16]:
   if skill=='kick' and i==9:continue
   lead=i==front
   if react:
    reach=pulse(t,.13 if not lead else .21,.36 if not lead else .44,.52,.98)
    lift=pulse(t,.12,.23,.24,.37) if not lead else pulse(t,.21,.33,.35,.46)
    step=(-.29 if not lead else -.11)*reach
    heel=.30*lift
   else:
    step=(.36 if lead else .16)*pulse(t,.23 if lead else .44,.46 if lead else .65,.79,.99)
    lift=pulse(t,.21,.31,.32,.46) if lead else pulse(t,.42,.53,.54,.67)
    heel=(.14 if lead else .31)*lift
   goal=xyz[i+2]+stage((step,.115*lift,(.046 if lead else -.046)*lift))
   if not react:
    # Lead knee folds towards the ribs while the opposite leg drives out behind.
    melee=skill in ('kick','upper','eruption','cross','punch')
    fold=pulse(t,.015,.215,.31,.49) if melee else pulse(t,0,.135,.16,.33)
    fly=pulse(t,.34,.62,.74,.95) if melee else pulse(t,.21,.43,.65,.90)
    tuck=pulse(t,.69,.84,.87,1)
    stride=(.87 if hot else 1.0)*(1 if melee else .58)
    if lead:
     goal+=stage((.12*fold+.17*fly-.12*tuck,.19*fold+.245*fly+.18*tuck,.066*fly))*stride
     heel+=.21*fold+.32*fly
    else:
     goal+=stage((-.18*fold-.415*fly,.07*fold+.41*fly+.115*tuck,-.054*fly))*stride
     heel+=.49*fly+.18*tuck
   ray=goal-pos[i];a=loc[i+1].length;b=loc[i+2].length
   length=max(abs(a-b)+.02,min(a+b-.004,ray.length));ray.normalize()
   if not react:
    limit=a+b-.013
    length=limit-.087*math.log1p(math.exp((limit-(goal-pos[i]).length)/.087))
   h=(length*length+a*a-b*b)/(2*length)
   pole=stage((1,.05,.19 if lead else -.19))
   joint=ray*h+(pole-ray*ray.dot(pole)).normalized()*math.sqrt(max(0,a*a-h*h))
   u=axis(pos[i+1]-pos[i],joint)@q[i];v=axis(pos[i+2]-pos[i+1],ray*length-joint)@q[i+1]
   foot=Q(Z,-side*heel)@bindPose[i+2]
   w=pulse(t,0,.17,.81,1)
   if skill=='meteor':w*=1-.34*pulse(t,.38,.61,.77,.96)
   for j,r in enumerate([q[1].inverted()@u,u.inverted()@v,v.inverted()@foot]):
    local[i+j]=local[i+j].slerp(r,w)
 def reaction(skill,t):
  face=skill=='jaw'
  def wave(delay):return pulse(t,delay,delay+.086,delay+.116,delay+.46)
  snap=wave(0);rib=wave(.056 if face else .013);hip=wave(.128 if face else .084)
  lag=wave(.18);catch=pulse(t,.32,.51,.55,.80);push=pulse(t,.54,.74,.76,1)
  local=rot.copy();q=[]
  for i,p in enumerate(parents):
   P=q[p] if p>=0 else orient
   z=y=x=0
   if i==1:z=.14*hip-.23*catch+.08*push;y=.23*hip-.15*catch
   if i==2:z=(.31 if face else -.53)*rib-.16*catch+.09*push;y=.24*rib;x=-.14*rib
   if i==3:z=.17*(snap if face else hip)-.17*catch;y=.14*snap
   if i==4:z=(.32 if face else -.21)*snap-.13*lag+.18*catch;y=(.41 if face else .11)*snap-.13*catch
   if i in (5,12):z=.19*rib-.12*lag;y=(.24 if i==active else -.17)*hip
   if i in (6,13):z=.48*hip-.26*catch;x=(.31 if i==6 else -.31)*lag
   if i in (7,14):z=-.42*lag+.33*catch
   if i in (8,15):z=.23*lag-.16*catch
   r=Q(Z,z*side)@Q(Y,y*side)@Q(X,x)
   q.append(r@P@rot[i]);local[i]=P.inverted()@q[i]
  shift=stage((-.16*hip-.11*catch+.083*push,(.108 if face else -.102)*hip-.19*catch+.053*push,.092*rib))
  plant(local,shift,t,skill,True)
  return local,shift
 def pose(skill,t):
  chamber,ray,twist,depth,drive,bank=profiles[skill]
  ranged=skill in ('bird','spear','ice','hound','meteor')
  # Projectile casts release at .48. Physical strikes finish near .73.
  end=.48 if ranged else .712
  start=end-(.235 if ranged else .32)
  def force(lag):return pulse(t,start+lag,end-.106+lag,.749+lag*.18,.955+lag*.32)
  load=pulse(t,0,start*.81,start,end-.055)
  hip=force(0);spine=force(.032);shoulder=force(.063);elbow=force(.094);wrist=force(.116)
  brake=pulse(t,.72,.821,.84,1)
  turn=-twist*(.59*load-.61*hip)
  delta=[Q() for b in bones]
  def bend(i,z=0,y=0,x=0):delta[i]=Q(Z,z*side)@Q(Y,y*side)@Q(X,x)
  # Counter-rotate the ribcage before the pelvis commits, then level the eyes.
  brace=pulse(t,.01,.16 if ranged else .25,.20 if ranged else .35,.42 if ranged else .54)
  thrust=pulse(t,.20 if ranged else .40,.39 if ranged else .59,.53 if ranged else .66,.78 if ranged else .87)
  tilt=thrust*(.09 if ranged else .17 if hot else .215)
  bend(1,.066*load-.22*hip-tilt,turn-.11*brace,bank*(load-.55*hip))
  bend(2,-.21*brace-.13*spine+.18*brake,-twist*(.37*load-.42*spine),-.54*bank*load)
  bend(3,.085*brace+.14*spine+.54*tilt,-.54*turn)
  bend(4,-.04*load+.15*shoulder+.38*tilt,-.69*turn,.06*brake)
  bend(active,.18*shoulder-.13*load,.14*shoulder-.10*load)
  bend(off,.19*load-.13*shoulder,.21*load-.29*spine)
  bend(off+1,-.28*load+.19*spine,-.28*load)
  bend(off+2,.48*load-.24*elbow)
  bend(off+3,.15*brake-.21*load)
  for j in [9,16]:
   front=j==(16 if hot else 9)
   bend(j,(.48 if front else .24)*load-(.12 if front else .53)*hip+.24*brake,(-.22 if front else .19)*load)
   bend(j+1,-.46*load+.19*spine-.29*brake)
   bend(j+2,.17*spine+.24*brake)
  follow=pulse(t,end,.67 if ranged else .755,.76,.96)
  delta[1]=Q(Y,side*.09*follow)@delta[1]
  delta[2]=Q(Z,side*.103*follow)@delta[2]
  delta[active]=Q(Y,side*.12*follow)@delta[active]
  delta[off+4]=Q(Z,side*.18*follow)@delta[off+4]
  q=[];pos=[];local=[]
  for i,b in enumerate(bones):
   p=parents[i];P=q[p] if p>=0 else orient
   pos.append(pos[p]+P@loc[i] if p>=0 else orient@loc[i])
   q.append(delta[i]@P@rot[i]);local.append(P.inverted()@q[i])
  def solve(i,target,pole,w,tip):
   p=parents[i];a=(pos[i+1]-pos[i]).length;b=(pos[i+2]-pos[i+1]).length
   ray=target.normalized();length=max(abs(a-b)+.026,min(a+b-.0015,target.length))
   h=(length*length+a*a-b*b)/(2*length)
   joint=ray*h+(pole-ray*ray.dot(pole)).normalized()*math.sqrt(max(0,a*a-h*h))
   u=axis(pos[i+1]-pos[i],joint)@q[i]
   v=axis(pos[i+2]-pos[i+1],ray*length-joint)@q[i+1]
   for j,r in enumerate([q[p].inverted()@u,u.inverted()@v,v.inverted()@tip]):
    local[i+j]=local[i+j].slerp(r,w)
  weight=pulse(t,.0,.18,.78,1)
  aim=stage(chamber).lerp(stage(ray).normalized()*(.695 if hot else .60),elbow)
  if skill=='hound':aim.z+=.16*math.sin(math.pi*elbow)
  if skill=='bird':aim.y+=.16*math.sin(math.pi*elbow)
  if skill=='upper':aim.x+=side*.24*math.sin(math.pi*elbow)
  palm=q[active+3]
  forward=stage(ray).normalized()
  # Palm rest direction in model coordinates, expressed in wrist local space.
  handaxis=quat(d['rest'][active+3][3:7]).inverted()@(X if hot else V((0,-.95,.31)))
  tip=axis(palm@handaxis,forward)@palm
  solve(active+1,aim,V((0,-1,.54)),weight,palm.slerp(tip,.26+.74*wrist))
  if skill in ('ice','meteor'):
   vec=stage((ray[0],ray[1],-ray[2]))
   solve(off+1,stage((.18,-.2,-.27)).lerp(vec*.64,shoulder),V((0,-1,-.65)),weight,q[off+3])
  if skill=='kick':
   goal=stage((.36,-.41,.17)).lerp(stage((1.085,.16,-.07)),elbow)
   solve(9,goal,stage((1,1,.21)),weight,Q(Z,side*.62*wrist)@q[11])
  shift=stage((-.17*load+drive*hip-.06*brake+.095*follow,-depth*load+(.24 if skill in ('upper','meteor') else .055)*spine-.048*brake+.078*follow,bank*.36*(load-hip)))
  shift.y-=.094*hip+.064*brake+(.042 if ranged else .087)*brace
  shift.x+=side*(.068*thrust-.052*brace)
  shift.z+=bank*.36*(brace-thrust)
  plant(local,shift,t,skill)
  return local,shift
 clips={};sc.render.fps=60
 for skill in (list(profiles)[6:] if hot else list(profiles)[:6])+['jaw','body']:
  react=skill in ('jaw','body')
  arm.animation_data_create()
  action=bpy.data.actions.new(name+' V79 '+skill);action.use_fake_user=True
  arm.animation_data.action=action
  arm.rotation_mode='QUATERNION'
  restOrigin=arm.location.copy()
  wind,travel,recovery={'bird':(1.21,.81,.69),'spear':(.7,.55,.49),'ice':(1.32,.71,.88),'punch':(.47,.27,.49),'kick':(.42,.27,.52),'upper':(.36,.25,.49),'hound':(.89,.61,.64),'meteor':(1.13,.92,.74),'eruption':(.8,.41,.76),'cross':(.41,.27,.53)}.get(skill,(.1,.19,.51))
  times=[0,round(wind*60),round((wind+travel)*60),round((wind+travel+recovery)*60)]
  action.pose_markers.new('Release').frame=times[1]+1;action.pose_markers.new('Contact').frame=times[2]+1
  if not react:
   action.pose_markers.new('Gather').frame=1+round(times[1]*.67)
   action.pose_markers.new('Drive').frame=1+round(.51*(times[2]-times[1]))+times[1]
  prev={}
  release=.48 if skill in ('bird','spear','ice','hound','meteor') else .712
  poses=[] if react else [pose(skill,u)[0] for u in [0,release-.24,release+.02]]
  def between(a,b,k):return a.slerp(b,max(0,min(1,k)))
  for f in range(times[3]+1):
   j=0 if f<=times[1] else 1 if f<=times[2] else 2
   t=[0,.48,.73][j]+[.48,.25,.27][j]*(f-times[j])/(times[j+1]-times[j])
   if react:
    t=f/times[-1]
    local,shift=reaction(skill,t)
   else:local,shift=pose(skill,t)
   # Interpolate solved shoulder, elbow and palm landmarks in local joint space.
   # This avoids branch switches when the wrist path crosses the pole line.
   groups=[] if react else [active+1]
   if skill in ('ice','meteor'):groups.append(off+1)
   if skill=='kick':groups.append(9)
   for first in groups:
    for j in range(3):
     idx=first+j;neutral,ready,extended=[p[idx] for p in poses]
     lag=j*.03
     pull=S(t,lag,(.226 if release<.6 else .355)+lag)
     push=S(t,release-(.22 if release<.6 else .233)+lag,release-.043+lag)
     settle=S(t,.741+lag,.98+lag*.3)
     target=between(between(between(neutral,ready,pull),extended,push),neutral,settle)
     flutter=pulse(t,release,.69 if release<.6 else .76,.79,.965)
     if j==1:target=target@Q(X,.113*flutter)
     if j==2:target=target@Q(Y,.155*flutter)
     local[idx]=target
   arm.location=restOrigin+convert@orient.inverted()@shift
   arm.keyframe_insert(data_path='location',frame=f+1)
   for i,b in enumerate(bones):
    B=basis[i]
    r=(B.inverted()@base[i].inverted()@local[i]@B).normalized()
    if i in prev and prev[i].dot(r)<0:r.negate()
    prev[i]=r
    b.rotation_mode='QUATERNION';b.rotation_quaternion=r
    b.location=B.inverted()@base[i].inverted()@(loc[i]-V(d['rest'][i][7:10]))
    for key in ('location','rotation_quaternion'):b.keyframe_insert(data_path=key,frame=f+1,group=b.name)
   for i,b in enumerate(fingers):
    n,j=divmod(i,3);lag=.013*j+.007*n
    curl=pulse(t,.01,.21,.32+lag,.50+lag) if skill in ('bird','ice','spear') else pulse(t,0,.34,.78,.99)
    curl*=.63 if skill in ('bird','ice','spear') else .96
    spread=pulse(t,.365+lag,.49+lag,.74,.985)
    if react:curl=spread=0
    B=fingerbase[i]
    r=Q(Y,(.42 if n else -.36)*curl*(1.25 if j==1 else .86))@Q(X,(n-2)*.055*spread if j==0 else 0)
    b.rotation_mode='QUATERNION';b.rotation_quaternion=B.inverted()@r@B
    b.keyframe_insert(data_path='rotation_quaternion',frame=f+1,group=b.name)
  buf=bytearray()
  for f in range(times[3]+1):
   sc.frame_set(f+1)
   shift=orient@convert.inverted()@(arm.location-restOrigin)
   buf.extend(struct.pack('<3h',*(round(x*16000) for x in shift)))
   for i,b in enumerate(bones+fingers):
    if i==0:continue
    if i<len(bones):
     B=basis[i];q=base[i]@B@b.rotation_quaternion@B.inverted()
    else:
     B=fingerbase[i-len(bones)];q=convert.inverted()@B@b.rotation_quaternion@B.inverted()@convert
    if react and i<len(bones):q=rot[i].inverted()@q
    q.normalize()
    if q.w<0:q.negate()
    buf.extend(struct.pack('<4h',*(round(x*32766) for x in (q.x,q.y,q.z,q.w))))
  clips[skill]=[times,base64.b64encode(buf).decode()]
  print(skill,times)
  action['duration']=times[3]
 out[name]=dict(names=d['names'][1:]+[b.name.replace('.','') for b in fingers],clips=clips)
 arm.animation_data.action=next(a for a in bpy.data.actions if a.name==name+' V79 '+('cross' if hot else 'upper'))
 sc.frame_start=1;sc.frame_end=int(arm.animation_data.action['duration'])+1
 sc.frame_set(1)
 bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'79.blend'),compress=True)
json.dump(out,open('actions79.json','w'),separators=(',',':'))
