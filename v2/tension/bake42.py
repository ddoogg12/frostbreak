"""Bake two local-space reaction clips using the shipped armatures. Run in tension."""
import bpy,json,math
from pathlib import Path
from mathutils import Quaternion,Vector
from math import exp,sin,pi
out={}
def ease(t,a,b):
 x=max(0,min(1,(t-a)/(b-a)))
 return x*x*(3-2*x)
for hot in (False,True):
 bpy.ops.wm.read_factory_settings(use_empty=True)
 file=Path('Caldera.glb' if hot else '../assets/Kuzan.glb')
 if not file.exists():file=Path('../../KuzanStudio/legacy13/Kuzan.glb')
 bpy.ops.import_scene.gltf(filepath=str(file.resolve()))
 arm=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE')
 bones=arm.pose.bones
 arm.animation_data_clear()
 for b in bones:b.matrix_basis.identity()
 bpy.context.view_layer.update()
 # Both rigs bend in the sagittal plane. Convert world rotation to each bone's rest basis.
 front=Vector((1,0,0) if hot else (0,-1,0))
 right=front.cross(Vector((0,0,1)))
 names=['Pelvis','Torso','Neck','Skull','Jaw'] if hot else ['Hips','Chest','Neck','Head']
 for s in ['R','L']:
  names.extend([n+s for n in (['Arm','Elbow','Thigh','Shin','Mantle','Hem'] if hot else ['UpperArm.','Forearm.','UpperLeg.','LowerLeg.'])])
 axes={n:(arm.matrix_world@bones[n].bone.matrix_local).to_quaternion() for n in names}
 scene=bpy.context.scene;scene.render.fps=60
 frames=[]
 for i in range(61):
  t=i/60
  def hit(lag):
   a=t-lag
   return ease(a,0,.105)*(1-ease(a,.16,.62))+.105*sin(26*max(0,a))*exp(-6*max(0,a))
  drive=ease(t,.42,.72)-ease(t,.76,1)
  pelvis=hit(.054);chest=hit(.026 if hot else 0);head=hit(0 if hot else .045)
  rot=[(.14*pelvis-.17*drive,.12*pelvis),((.18 if hot else -.43)*chest-.13*drive,.26*chest-.24*drive),((.21 if hot else -.13)*head,0),((.19 if hot else .05)*head,.36*head)]
  if hot:rot.append((-.22*head,0))
  for d in [1,-1]:
   rot.extend([(.46*hit(.07)-.17*d*drive,.22*d*chest),(-.25*hit(.11),0),(-(.4+.17*d)*pelvis+.31*d*drive,0),(.58*hit(.12)+.27*drive,0)])
   if hot:rot.extend([(.49*hit(.14)-.27*drive,.17*d*chest),(.57*hit(.21)-.31*drive,0)])
  row=[]
  for n,(bend,turn) in zip(names,rot):
   b=bones[n];q=axes[n]
   b.rotation_mode='QUATERNION'
   b.rotation_quaternion=q.inverted()@Quaternion(right,bend)@Quaternion((0,0,1),turn)@q
   b.keyframe_insert(data_path='rotation_quaternion',frame=i+1)
  scene.frame_set(i+1)
  for n in names:
   q=bones[n].matrix_basis.to_quaternion()
   row.extend(round(x*32767) for x in (q.x,q.y,q.z,q.w))
  frames.append(row)
 out['red' if hot else 'cold']={'names':[n.replace('.','') for n in names],'frames':frames}
 print('baked',arm.name,len(names),len(frames))
Path('reaction42.json').write_text(json.dumps(out,separators=(',',':')))
