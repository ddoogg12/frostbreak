"""Run with Blender in background, from a writable project directory."""
import bpy as b, numpy as np, struct, os, sys
from pathlib import Path
root=Path(__file__).resolve().parent
os.chdir(root)
entry='entry' in sys.argv
name='entry' if entry else 'jet'
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene
sc.render.fps=30
sc.frame_end=38 if entry else 62
def obj(label,pos,size,role,sphere=False):
 if sphere:b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,location=pos)
 else:b.ops.mesh.primitive_cube_add(location=pos)
 ob=b.context.object;ob.name=label;ob.dimensions=size
 b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 m=ob.modifiers.new('Mantaflow','FLUID');m.fluid_type=role;b.context.view_layer.update()
 return ob,m
W=6 if entry else 7
pool,m=obj('Water',(0,0,-.59),(W-.1,W-.1,1.15),'FLOW')
f=m.flow_settings;f.flow_type='LIQUID';f.flow_behavior='GEOMETRY'
if entry:
 ball,m=obj('Impact',(0,0,1.74),(1.18,1.22,1.54),'EFFECTOR',True)
 for i,z in [(1,1.74),(8,-.45),(13,-1.74)]:
  ball.location=(.032*(i-7),.013*(i-7),z);ball.keyframe_insert(data_path='location',frame=i)
 m.effector_settings.subframes=4
 # A short annular impulse represents entrained air escaping around the impact.
 for i in range(10):
  a=i*.62831853;x,y=np.cos(a),np.sin(a)
  tube,m=obj('Rim'+str(i),(.78*x,.78*y,-.095),(.47,.47,.36),'FLOW',True)
  f=m.flow_settings;f.flow_type='LIQUID';f.flow_behavior='INFLOW'
  f.use_initial_velocity=True;f.velocity_coord=(3*x,3*y,6.5+2*np.sin(5*a+.5))
  for k in (1,4,5,8,9):
   f.use_inflow=5<=k<=8;f.keyframe_insert(data_path='use_inflow',frame=k)
else:
 for i,(x,y,w,vx,vy,vz,end) in enumerate([(0,0,1.33,.45,.12,13.8,12),(.66,.16,.72,3,1.2,9,8),(-.62,-.12,.74,-3,-.5,10,9),(0,.65,.68,-.2,2.9,8,7)]):
  tube,m=obj('Pulse'+str(i),(x,y,-.23),(w,w,.59),'FLOW',True)
  f=m.flow_settings;f.flow_type='LIQUID';f.flow_behavior='INFLOW'
  f.use_initial_velocity=True;f.velocity_coord=(vx,vy,vz)
  for k in (1,end,end+1):
   f.use_inflow=k<=end;f.keyframe_insert(data_path='use_inflow',frame=k)
sc.frame_set(1)
h=5 if entry else 11
o,m=obj('FLIP water',(0,0,h/2-1.2),(W,W,h),'DOMAIN')
d=m.domain_settings;d.domain_type='LIQUID';b.context.view_layer.update()
d.resolution_max=68 if entry else 86
d.cache_frame_start=1;d.cache_frame_end=sc.frame_end;d.cache_type='ALL';d.cache_directory=str(root/(name+'-cache'))
d.use_mesh=True;d.mesh_scale=1;d.mesh_particle_radius=1.62;d.flip_ratio=.96
d.cache_data_format='UNI';d.timesteps_max=8;d.use_collision_border_top=False
sc.frame_set(2);sc.frame_set(1)
b.ops.wm.save_as_mainfile(filepath=str(root/(name+'.blend')))
print('BAKE',b.ops.fluid.bake_all(),flush=True)
b.ops.wm.save_as_mainfile(filepath=str(root/(name+'.blend')))
dec=o.modifiers.new('Playback','DECIMATE')
with open(name+'.bin','wb') as out:
 for k in range(1,sc.frame_end+1):
  sc.frame_set(k);dec.ratio=1
  ev=o.evaluated_get(b.context.evaluated_depsgraph_get())
  dec.ratio=min(1,7500/max(1,len(ev.data.polygons)))
  ev=o.evaluated_get(b.context.evaluated_depsgraph_get())
  mesh=ev.data;mesh.calc_loop_triangles()
  a=np.array([ev.matrix_world@v.co for v in mesh.vertices])
  f=np.array([p.vertices[:] for p in mesh.loop_triangles])
  f=f[(a[f,2].max(axis=1)>-.12)&(np.abs(a[f,:2]).max(axis=(1,2))<W*.489)]
  idx,rev=np.unique(f.flatten(),return_inverse=True);a=a[idx]
  print('surface',k,len(a),len(f),a[:,2].max() if len(a) else 0,flush=True)
  out.write(struct.pack('<HH',len(a),len(f)))
  out.write(np.round(a*2400).astype('<i2').tobytes());out.write(rev.astype('<u2').tobytes())
