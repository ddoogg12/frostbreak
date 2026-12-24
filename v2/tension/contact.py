"""Bake the opposing jet density in Blender Mantaflow, for the pre-flash contact."""
from pathlib import Path
import bpy, numpy as np, tempfile, gzip
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.render.fps=30
def obj():
 bpy.context.view_layer.update()
 return bpy.context.object
for sign in [-1,1]:
 bpy.ops.mesh.primitive_uv_sphere_add(radius=.46,location=(sign*1.46,0,0))
 m=obj().modifiers.new('Pressure','FLUID');m.fluid_type='FLOW';obj()
 f=m.flow_settings;f.flow_type='SMOKE';f.flow_behavior='INFLOW';f.density=1;f.temperature=.1
 f.use_initial_velocity=True;f.velocity_normal=.38
 for k,p in [(1,1),(10,-.7),(20,1),(29,-.8),(36,0)]:
  f.velocity_coord=(-sign*(7+sign*p*3),.2*p,.36)
  f.keyframe_insert('velocity_coord',frame=k)
bpy.ops.object.effector_add(type='TURBULENCE')
obj().field.strength=2;obj().field.size=.6
bpy.ops.mesh.primitive_cube_add(size=7)
cube=obj();m=cube.modifiers.new('Front','FLUID');m.fluid_type='DOMAIN';obj()
d=m.domain_settings;d.domain_type='GAS';d.resolution_max=36;d.cache_type='REPLAY'
d.cache_directory=tempfile.mkdtemp(prefix='cross-');d.cache_data_format='UNI';d.cache_frame_end=36
d.vorticity=1.25;d.time_scale=1;d.use_adaptive_domain=False
for side in ['front','back','left','right','top','bottom']:setattr(d,'use_collision_border_'+side,False)
out=[]
for k in range(1,37):
 s.frame_set(k);obj()
 e=cube.evaluated_get(bpy.context.evaluated_depsgraph_get()).modifiers[0].domain_settings
 a=np.asarray(e.density_grid,dtype='f').reshape((36,)*3)
 if not k%2:
  print('contact',k,a.max(),a[:,:,17:19].max(),flush=True)
  out.append(np.uint8(np.clip(np.sqrt(a)*255,0,255)))
assert len(out)==18 and out[-1].max()>0
Path('contact.gz').write_bytes(gzip.compress(np.stack(out).tobytes(),6,mtime=0))
