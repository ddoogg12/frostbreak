"""Run with Blender in background from this directory. Bakes an additive pose clip."""
import bpy,math,json,os
from mathutils import Quaternion as Q,Vector
from math import sin,cos,exp,pi
if 'Admiral' not in bpy.data.objects:
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=os.path.abspath('Caldera.glb'))
arm=bpy.data.objects['Admiral']
s=bpy.context.scene
s.frame_set(round(5.16*s.render.fps)+1)
bones=arm.pose.bones
names=['Pelvis','Torso','Neck','Skull','Jaw']+[x+k for k in 'LR' for x in ['Shoulder','Arm','Elbow','Wrist','Mantle','Hem']]
rest={n:bones[n].matrix_basis.copy() for n in names}
arm.animation_data_clear()
s.render.fps=60;s.frame_start=1;s.frame_end=349
def ramp(t,a,b):
 x=min(1,max(0,(t-a)/(b-a)));return x*x*(3-2*x)
frames=[]
for i in range(349):
 t=i/60
 def S(a,b):return ramp(t,a,b)
 load=S(.35,3.98)-S(3.96,4.18)
 quake=(S(.4,1.55)-S(3.85,4.04))*(.009+.016*S(1.8,3.8))*(sin(t*57)+.4*sin(t*87))
 blow=S(3.95,4.17)-S(4.45,5.68)
 echo=max(0,t-4.17);jolt=sin(23*echo)*exp(-4.7*echo)
 strain=.065*load+.11*S(3.2,3.97)*(1-S(3.97,4.18))
 out=[]
 def key(n,x=0,y=0,z=0):
  q=Q((0,0,1),z)@Q((0,1,0),y)@Q((1,0,0),x)
  pb=bones[n];pb.matrix_basis=rest[n]@q.to_matrix().to_4x4()
  pb.rotation_mode='QUATERNION';pb.keyframe_insert(data_path='rotation_quaternion',frame=i+1)
  out.extend(round(v,6) for v in (q.x,q.y,q.z,q.w))
 key('Pelvis',quake*.4,-.03*load,.04*load)
 key('Torso',quake,strain-.15*blow+.048*jolt+quake,-.11*load+.08*blow)
 key('Neck',0,.06*load-.075*blow,-quake)
 key('Skull',-quake*.5,.045*load-.14*blow+.045*jolt,.09*load)
 key('Jaw',0,.27*(S(3.88,4.12)-S(4.39,4.81))+.024*load)
 for k,d in [('L',1),('R',-1)]:
  key('Shoulder'+k,d*(.12*load-.16*blow),quake,d*(-.24*load+.22*blow))
  key('Arm'+k,d*(.03*load+.76*blow+quake),.26*load-.29*blow,d*.27*blow)
  key('Elbow'+k,0,-.42*load+.15*blow,quake)
  key('Wrist'+k,quake*2,-.15*load,.08*blow)
  for delay,n in [(.07,'Mantle'),(.16,'Hem')]:
   fly=S(4+delay,4.24+delay)-S(4.31+delay,5.56+delay)
   key(n+k,d*.19*fly,fly*(.46+.09*sin(t*18)),d*.08*fly)
 frames.append(out)
s.frame_set(247)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Breakout.blend'))
with open('breakout.json','w') as f:json.dump(dict(names=names,frames=frames),f,separators=(',',':'))
