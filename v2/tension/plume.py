"""Blender Mantaflow collision plume. Run from the source folder with blender -b -t 6 -P plume.py."""
import bpy, tempfile, numpy as np, gzip, os
from pathlib import Path
b=bpy.context
bpy.ops.wm.read_factory_settings(use_empty=True)
s=b.scene
s.frame_start=1;s.frame_end=64;s.render.fps=24
def sphere(p,r):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=r,location=p)
 return b.object
for i in [-1,1,0]:
 o=sphere((i*.48,0,-1.65),.55 if i else .74)
 mod=o.modifiers.new('Steam','FLUID');mod.fluid_type='FLOW';b.view_layer.update()
 f=mod.flow_settings;f.flow_type='SMOKE';f.flow_behavior='INFLOW';f.density=1;f.temperature=2
 f.use_initial_velocity=True;f.velocity_coord=(-i*2.6,0,1.6);f.velocity_normal=1.45 if i else 1.85
 f.use_inflow=True;f.keyframe_insert('use_inflow',frame=6);f.use_inflow=False;f.keyframe_insert('use_inflow',frame=7)
bpy.ops.object.effector_add(type='TURBULENCE',location=(0,0,-.4))
b.object.field.strength=3.4;b.object.field.size=.7
bpy.ops.mesh.primitive_cube_add(size=10)
cube=b.object;m=cube.modifiers.new('Vapor','FLUID');m.fluid_type='DOMAIN';b.view_layer.update()
d=m.domain_settings;d.domain_type='GAS';d.resolution_max=int(os.getenv('GRID',64));d.cache_type='REPLAY'
d.cache_directory=tempfile.mkdtemp(prefix='steam-');d.cache_data_format='UNI';d.cache_frame_end=64
d.vorticity=.65;d.time_scale=.52;d.use_adaptive_domain=False
for side in ['front','back','left','right','top','bottom']:setattr(d,'use_collision_border_'+side,False)
out=[]
for k in range(1,int(os.getenv('NFRAMES',28))+1):
 s.frame_set(k);b.view_layer.update()
 e=cube.evaluated_get(b.evaluated_depsgraph_get()).modifiers[0].domain_settings
 a=np.asarray(e.density_grid,dtype=np.float32).reshape((d.resolution_max,)*3)
 print('DENSITY',k,a.max(),np.sum(a>.015),flush=True)
 if k%2==0:out.append(np.uint8(np.clip(np.sqrt(a)*255,0,255)))
assert out[-1].max()>0
Path('steam.gz').write_bytes(gzip.compress(np.stack(out).tobytes(),6,mtime=0))
