"""Run Blender -b -P bake66.py in the animation workspace with the V53 rigs."""
import bpy,math,struct,json,base64,os
from mathutils import Quaternion as Q,Vector as V
def quat(r):return Q((r[3],*r[:3])).normalized()
def pulse(x,a,b,c):
 u=max(0,min(1,(x-a)/(b-a) if x<b else (c-x)/(c-b)))
 return u*u*(3-2*u)
out={}
convert=Q((1,0,0),math.pi/2)
for hot,name in enumerate(('Kuzan','Akainu')):
 bpy.ops.wm.open_mainfile(filepath=os.path.abspath(name+'53.blend'))
 sc=bpy.context.scene
 arm=next(o for o in sc.objects if o.type=='ARMATURE')
 sc.frame_set(165)
 arm.animation_data_clear()
 sc.render.fps=60;sc.frame_start=1;sc.frame_end=244
 sc.timeline_markers.clear()
 data=json.load(open(name+'52.json'));rest=data['rest']
 bones=[next(b for b in arm.pose.bones if b.name.replace('.','')==n) for n in data['names']]
 basis=[(convert@quat(r[3:7])).inverted()@(arm.matrix_world@b.bone.matrix_local).to_quaternion() for b,r in zip(bones,rest)]
 base=[quat(r[10:]) for r in rest]
 raw=base64.b64decode(json.load(open('motion53.json'))[name]['stream'])
 guard=[struct.unpack_from('<7h',raw,(164*20+i)*14) for i in range(20)]
 parents=[]
 for i,b in enumerate(bones):
  p=data['parents'][i]
  parents.append(quat(guard[0][3:]) if p<0 else parents[p]@quat(guard[p+1][3:]))
 for k,label in enumerate(('Cast follow through','Slip to counter','Catch and reload','Chamber')):
  sc.timeline_markers.new(label,frame=k*61+1)
  for f in range(61):
   t=f/60;sgn=-1 if hot else 1
   r=[Q() for b in bones]
   def bend(i,z=0,y=0,x=0):r[i]=Q((0,0,1),sgn*z)@Q((0,1,0),sgn*y)@Q((1,0,0),x)
   hips=pulse(t,0,.22,.86);chest=pulse(t,.045,.31,.94)
   armload=pulse(t,.08,.4,.96);hand=pulse(t,.16,.49,1);spring=pulse(t,.32,.64,1)
   turn=[.22,-.36,.28,-.32][k];lean=[.12,-.19,.21,-.14][k]
   bend(1,lean*hips-.07*spring,turn*hips)
   bend(2,lean*chest-.11*spring,turn*chest,.11*chest if k==1 else 0)
   bend(3,-lean*.46*chest,-turn*.55*chest)
   bend(4,-lean*.4*armload,-turn*.55*armload)
   for j in [5,12]:
    primary=(j==12)==bool(hot);w=1 if primary else -.62
    bend(j,.1*armload*w,-turn*w*armload*.62)
    bend(j+1,(-.35 if k==3 else .24)*w*armload,-.16*w*armload,.09*spring)
    bend(j+2,(.44 if primary else .23)*hand,-turn*w*.34*hand)
    bend(j+3,-.14*hand*w,.19*spring*w)
    bend(j+4,-.29*w*chest,.11*hips*w)
    bend(j+5,(.25 if primary else .13)*armload)
    bend(j+6,-.16*hand)
   for i,b in enumerate(bones):
    q=quat(guard[i+1][3:]);B=basis[i];P=parents[i]
    b.rotation_mode='QUATERNION'
    b.rotation_quaternion=(B.inverted()@base[i].inverted()@P.inverted()@r[i]@P@q@B).normalized()
    b.keyframe_insert(data_path='rotation_quaternion',frame=k*61+f+1,group=b.name)
 arm.animation_data.action.name=name+' V66 Combo transitions'
 stream=bytearray()
 for f in range(244):
  sc.frame_set(f+1)
  for i,b in enumerate(bones):
   if not i:continue
   B=basis[i]
   q=(quat(guard[i+1][3:]).inverted()@base[i]@B@b.rotation_quaternion@B.inverted()).normalized()
   if q.w<0:q.negate()
   stream.extend(struct.pack('<4h',*(round(x*32766) for x in (q.x,q.y,q.z,q.w))))
 out[name]=dict(names=data['names'][1:],stream=base64.b64encode(stream).decode())
 sc.frame_set(20)
 bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(name+'66.blend'),compress=True)
json.dump(out,open('combo66.json','w'),separators=(',',':'))
