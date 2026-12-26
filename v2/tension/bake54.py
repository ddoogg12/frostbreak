"""Additive contact animation on the linked V53 rigs, 60 samples per second."""
import bpy,json,math,os,base64,struct
from mathutils import Vector as V,Quaternion as Q
from math import exp,sin,pi
def S(t,a,b):
 u=max(0,min(1,(t-a)/(b-a)));return u*u*(3-2*u)
def pulse(t,start,peak,end):
 x=t-start
 if x<=0:return 0
 return S(t,start,peak)*(1-S(t,peak,end))*(.72+.28*exp(-8*max(0,t-peak)))-.14*(S(t,end-.09,end)-S(t,end,end+.18))
def quat(v):return Q((v[-1],*v[:-1])).normalized()
X=(1,0,0);Y=(0,1,0);Z=(0,0,1)
def motion(t,hot):
 # Parent-relative impulses specified in stage axes. Head leads on jaw hits;
 # ribcage leads on body hits. Hands and feet lag the rotating trunk.
 d=[Q() for _ in range(19)]
 def turn(i,z,y=0,x=0):d[i]=Q(Z,z)@Q(Y,y)@Q(X,x)@d[i]
 sign=1 if hot else -1
 for hit,amp,kind in [(53.03,.47,'clash'),(54.22,.68,'jaw'),(55.38,.91,'rib'),(57.03,.76,'clash'),(60.37,.39,'guard'),(60.93,.44,'guard'),(61.49,.55,'guard'),(65.23,1,'jaw'),(71.18,.73,'clash'),(72.04,.83,'clash')]:
  u=t-hit
  if u<-.25 or u>1:continue
  victim=hot if kind in ('jaw','guard') else not hot if kind=='rib' else True
  def p(a,b,c):return amp*pulse(u,a,b,c)
  if not victim:
   # Compress into the strike and rotate past it before recovering.
   drive=p(-.19,-.078,.01);release=p(.003,.097,.38)
   turn(1,sign*(-.084*drive+.044*release),sign*.09*drive)
   turn(2,sign*(.117*drive-.08*release),-sign*.14*drive)
   turn(4,-sign*.07*drive,sign*.064*drive)
   turn(12 if hot else 5,-sign*.11*release)
   continue
  if kind=='jaw':
   head=p(.002,.066,.29);neck=p(.014,.093,.34)
   turn(4,.315*head,-.132*head,.059*head)
   turn(3,.15*neck,-.049*neck)
   turn(2,.124*p(.04,.139,.4),.071*neck)
   turn(1,.073*p(.078,.21,.49),-.046*p(.078,.21,.49))
  elif kind=='rib':
   fold=p(.002,.076,.33)
   turn(2,.235*fold,.141*fold)
   turn(1,-.091*p(.024,.12,.43))
   turn(3,-.15*p(.034,.11,.24))
   turn(4,.144*p(.103,.2,.44))
  else:
   shock=p(.008,.086,.31)
   turn(2,sign*.143*shock,sign*.1*shock)
   turn(1,sign*.066*p(.039,.15,.37))
   turn(4,-sign*.108*p(.024,.115,.38))
  for side,k in [(-1,5),(1,12)]:
   lag=p(.042,.146,.42)
   turn(k,-sign*.128*p(.018,.103,.34),.087*side*lag)
   turn(k+1,-sign*.144*lag,side*.104*lag)
   turn(k+2,sign*.173*p(.082,.188,.48))
   turn(k+3,sign*.118*p(.11,.21,.43))
   turn(k+4,-sign*(.112+.044*side)*p(.106,.225,.51))
   turn(k+5,sign*.174*p(.152,.265,.52))
   turn(k+6,-sign*.09*p(.189,.29,.54))
 slip=S(t,63.88,64.12)-S(t,64.19,64.56)
 if not hot:
  turn(1,-.072*slip,.13*slip);turn(2,.185*slip,-.17*slip);turn(4,-.122*slip,.12*slip)
  load=S(t,64.51,64.94)-S(t,64.97,65.22)
  turn(1,.105*load,-.161*load);turn(2,.074*load,.33*load);turn(4,-.15*load,-.16*load)
  turn(6,.32*load);turn(7,.21*load)
 else:
  # The missed punch opens the guard. The elbow gives way before the shoulder rebounds.
  openArm=S(t,64.35,64.94)-S(t,65.46,65.98)
  turn(13,-1.06*openArm,-.34*openArm)
  turn(14,-.51*openArm)
  turn(2,-.057*slip,.1*slip);turn(4,.054*slip,-.072*slip)
 return d
def bake(version,motion,shift=None,eyes=None,units=24000):
 rag=json.load(open('rag54.json'))
 out={};convert=Q(X,pi/2)
 for hot,name in enumerate(['Kuzan','Akainu']):
  bpy.ops.wm.open_mainfile(filepath=os.path.abspath(name+'53.blend'))
  arm=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE')
  arm.animation_data_clear()
  sc=bpy.context.scene;sc.render.fps=60;sc.frame_start=1;sc.frame_end=1321
  for marker in sc.timeline_markers:marker.frame=marker.frame*2-1
  data=json.load(open(name+'52.json'));rest=data['rest'];parents=data['parents']
  bones=[next(b for b in arm.pose.bones if b.name.replace('.','')==n) for n in data['names']]
  offsets=[(convert@quat(r[3:7])).inverted()@(arm.matrix_world@b.bone.matrix_local).to_quaternion() for b,r in zip(bones,rest)]
  base=[quat(r[10:]) for r in rest]
  raw=base64.b64decode(json.load(open('motion53.json'))[name]['stream'])
  def frame(f):
   if str(f) in rag:return rag[str(f)][hot]
   result=[]
   for j in range(20):
    x,y,z,a,b,c,d=struct.unpack_from('<7h',raw,(f*20+j)*14)
    result.append([v/(8000 if j else 480) for v in (x,y,z)]+[a,b,c,d])
   return result
  origin=arm.location.copy();travel=bytearray()
  targets=[]
  prev={};samples=[];pack=bytearray();times=[]
  for f in range(1321):
   k=f//2;alpha=(f%2)/2;left=frame(k);right=frame(min(660,k+1))
   rotations=[quat(l[3:]).slerp(quat(r[3:]),alpha) for l,r in zip(left,right)]
   world=[rotations[0]];changes=motion(51+f/60,hot)
   if shift:
    arm.location=origin+convert@shift(51+f/60,hot)
    arm.keyframe_insert(data_path='location',frame=f+1)
   if eyes:
    for n,value in zip(('FocusX','FocusY','Attention'),eyes(51+f/60,hot)):
     arm[n]=float(value)
     arm.keyframe_insert(data_path='["'+n+'"]',frame=f+1,group='Eye direction')
   samples.append(rotations)
   for i,b in enumerate(bones):
    parent=world[parents[i]+1];q=rotations[i+1]
    world.append(parent@q)
    target=parent.inverted()@changes[i]@parent@q
    basis=offsets[i]
    r=(basis.inverted()@base[i].inverted()@target@basis).normalized()
    if i in prev and prev[i].dot(r)<0:r.negate()
    prev[i]=r
    p=V(left[i+1][:3]).lerp(V(right[i+1][:3]),alpha)
    b.location=basis.inverted()@base[i].inverted()@(p-V(rest[i][7:10]))
    b.rotation_mode='QUATERNION';b.rotation_quaternion=r
    for key in ('location','rotation_quaternion'):b.keyframe_insert(data_path=key,frame=f+1,group=b.name)
  arm.animation_data.action.name=name+' Contact transfer '+version
  for f in range(1321):
   sc.frame_set(f+1);values=[]
   if eyes:targets.append([round(arm[n],5) for n in ('FocusX','FocusY','Attention')])
   if shift:
    delta=convert.inverted()@(arm.location-origin)
    travel.extend(struct.pack('<3h',*(round(x*units) for x in delta)))
   for i,b in enumerate(bones):
    if i==0:continue
    basis=offsets[i]
    q=(samples[f][i+1].inverted()@base[i]@basis@b.rotation_quaternion@basis.inverted()).normalized()
    if q.w<0:q.negate()
    values.extend(round(x*32766) for x in (q.x,q.y,q.z,q.w))
   if any(values[j] for j in range(len(values)) if j%4!=3):
    times.append(f);pack.extend(struct.pack('<72h',*values))
  out[name]=dict(names=data['names'][1:],times=times,stream=base64.b64encode(pack).decode())
  if eyes:
   active=[i for i,v in enumerate(targets) if v[2]>0]
   start=max(0,min(active)-1)
   out[name]['focus']=dict(start=start,keys=targets[start:max(active)+2])
  if shift:out[name]["units"]=units;out[name]["travel"]=base64.b64encode(travel).decode()
  sc.frame_set(859);bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+version+'.blend'),compress=True)
 json.dump(out,open('impact'+version+'.json','w'),separators=(',',':'))
if __name__=='__main__':bake('54',motion)
