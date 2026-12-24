"""Blender sculpt for the molten forearm. Local X points towards the ice."""
import bpy as b, numpy as np, math, os
b.ops.wm.read_factory_settings(use_empty=True)
def lobe(x,y,z,a,d,c,theta=0):
 b.ops.mesh.primitive_uv_sphere_add(segments=28,ring_count=16,location=(x,-z,y),rotation=(0,-theta,0))
 ob=b.context.object;ob.scale=(a,c,d)
lobe(.65,.03,0,.56,.404,.563)
lobe(.41,.01,0,.58,.3,.375)
for i in range(4):
 z=(i-1.5)*.287
 x=1.09-.047*abs(i-1)
 lobe(x,.139-.03*i,z,.254,.291,.166,-.07)
 lobe(x-.05,-.146,z,.214,.178,.153,.16)
 lobe(.72,.273-.025*i,z,.43,.194,.155,.134)
lobe(.65,-.13,.429,.361,.186,.205,-.68)
lobe(.858,-.337,.268,.168,.155,.315)
for i in range(15):
 a=i*2.4
 lobe(.375,.236*math.sin(a),.343*math.cos(a),.31+.14*math.sin(i*44),.108,.104,.19*math.sin(a))
b.ops.object.select_all(action='SELECT');b.ops.object.join()
o=b.context.object;b.ops.object.transform_apply(location=True,rotation=True,scale=True)
o.data.remesh_voxel_size=.029;b.ops.object.voxel_remesh()
for kind in ['SMOOTH','DECIMATE','TRIANGULATE']:
 m=o.modifiers.new(kind,kind)
 if kind=='SMOOTH':m.iterations=3;m.factor=.61
 if kind=='DECIMATE':m.ratio=.22
 b.ops.object.modifier_apply(modifier=m.name)
v=np.array([(p.co.x,p.co.z,-p.co.y) for p in o.data.vertices])
f=np.array([list(p.vertices) for p in o.data.polygons])
assert v.shape[0]<65536 and f.shape[1]==3
print('GAUNTLET',v.shape,f.shape)
with open('gauntlet.bin','wb') as file:
 np.uint32(len(v)).tofile(file);np.int16(v*16000).tofile(file);np.uint16(f).tofile(file)
b.ops.wm.save_as_mainfile(filepath=os.path.abspath('Gauntlet.blend'))
