"""Blender 4.5. Run from tension with -- arm or -- impact."""
import bpy as b, numpy as np,sys,struct,os,math
from pathlib import Path
mode=sys.argv[-1];assert mode in ('arm','impact')
arm=mode=='arm'
b.ops.wm.read_factory_settings(use_empty=True)
sc=b.context.scene;sc.render.fps=30;sc.frame_end=52 if arm else 36
sc.gravity=(.75,0,-1.3) if arm else (0,0,-6.8)
def fluid(o,t):
 m=o.modifiers.new('Liquid','FLUID');m.fluid_type=t;b.context.view_layer.update();return m
def solid(name,xyz,dims,box=False,angle=0):
 if box:b.ops.mesh.primitive_cube_add(size=1,location=xyz)
 else:b.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=xyz)
 o=b.context.object;o.name=name;o.dimensions=dims
 b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 o.rotation_euler.z=angle
 return o
def source(name,xyz,dims,vel,start,end):
 o=solid(name,xyz,dims)
 f=fluid(o,'FLOW').flow_settings;f.flow_type='LIQUID';f.flow_behavior='INFLOW';f.use_initial_velocity=True;f.velocity_coord=vel
 for k in sorted({1,start,end,end+1}):
  f.use_inflow=start<=k<=end;f.keyframe_insert(data_path='use_inflow',frame=k)
 o.hide_render=True;o.display_type='WIRE'
def block(o):
 fluid(o,'EFFECTOR').effector_settings.surface_distance=.001;o.display_type='WIRE'
if arm:
 raw=Path('gauntlet.bin').read_bytes();n=int.from_bytes(raw[:4],'little')
 pts=np.frombuffer(raw,'<i2',3*n,4).reshape(-1,3)/16000
 faces=np.frombuffer(raw,'<u2',offset=4+6*n).reshape(-1,3)
 geo=b.data.meshes.new('Knuckles');geo.from_pydata([(x,-z,y) for x,y,z in pts],[],faces.tolist());geo.update()
 fist=b.data.objects.new('Fist',geo);sc.collection.objects.link(fist);block(fist)
 block(solid('Arm',(-.47,0,0),(1.38,.41,.41)))
 for i in [-1,1]:
  source('Vein',(-.82,i*.167,.19),(.32,.185,.21),(1.52,-i*.06,.22),1,29)
  source('Wrist',(-.12,i*.23,.235),(.34,.22,.24),(1.37,i*.3,.81),13,37)
  source('Surge',(.39,i*.45,.27),(.31,.19,.19),(1.31,i*.38,.53),23,40)
  source('Knuckle',(.76,i*.178,.46),(.25,.22,.19),(1.46,i*.21,.28),30,45)
 source('Boil',(.28,0,.355),(.27,.23,.22),(.95,0,1.54),21,25)
 domain=solid('Arm flow',(.27,0,.02),(3.35,2.46,2.1),True)
else:
 block(solid('Ice face',(.45,.44,-.15),(.4,5.1,4.55),True,-.28))
 block(solid('Ice edge',(-.13,.34,-.16),(.72,.51,3.7),True,.51))
 for j in range(3):
  block(solid('Ice tooth',(-.16,-.61,.76-j*.76),(.44,.62,.27),False))
 source('Strike',(-.94,.1,.06),(1.22,1.21,1.14),(7.8,-.87,1.54),1,3)
 source('Palm',(-.78,-.36,.32),(.72,.52,.65),(4.6,-2.94,2.4),3,5)
 # Individual jets ejected between the ice teeth.
 for i,(x,z,vx,vy,vz) in enumerate([(-.62,.38,-1.37,-9.3,2.43),(-.28,1.04,.5,-7,1.08),(-.5,-.39,-3.74,-6.83,3.51),(.28,.43,1.4,-6.53,3.28),(-.92,.16,-2.25,-9.1,4.1),(-.27,-1.06,-.9,-7.31,2.2)]):
  j=3+i%4
  source('Spurt',(x,-.97,z),(.35,.46,.36),(vx,vy,vz),j,j+1)
 domain=solid('Impact',(-.8,-2.2,.05),(6.7,8.9,6.2),True)
d=fluid(domain,'DOMAIN').domain_settings;d.domain_type='LIQUID';b.context.view_layer.update()
d.resolution_max=64 if arm else 88;d.cache_type='ALL';d.cache_directory=str(Path('flip_v3_'+mode).resolve());d.cache_frame_start=1;d.cache_frame_end=sc.frame_end
d.use_mesh=True;d.mesh_scale=1;d.mesh_particle_radius=1.67 if arm else 1.39;d.flip_ratio=.86
d.use_diffusion=True;d.viscosity_base=2 if arm else 1;d.viscosity_exponent=2;d.surface_tension=.83
for side in ['front','back','left','right','top','bottom']:setattr(d,'use_collision_border_'+side,False)
d.cache_data_format='UNI';d.timesteps_max=7;d.time_scale=.88
sc.frame_set(2);sc.frame_set(1)
path=str(Path(mode+'Flow.blend').resolve())
b.ops.wm.save_as_mainfile(filepath=path)
print('BAKE',b.ops.fluid.bake_all(),flush=True)
b.ops.wm.save_as_mainfile(filepath=path)
dec=domain.modifiers.new('LOD','DECIMATE')
with open(mode+'.raw','wb') as out:
 for k in range(1,sc.frame_end+1):
  sc.frame_set(k);dec.ratio=1
  ev=domain.evaluated_get(b.context.evaluated_depsgraph_get())
  dec.ratio=min(1,(2600 if arm else 4800)/max(1,len(ev.data.polygons)))
  ev=domain.evaluated_get(b.context.evaluated_depsgraph_get())
  mesh=ev.data;mesh.calc_loop_triangles()
  a=np.array([ev.matrix_world@v.co for v in mesh.vertices],dtype='<f4')
  f=np.array([p.vertices[:] for p in mesh.loop_triangles],dtype='<u2')
  print('surface',k,len(a),len(f),flush=True)
  out.write(struct.pack('<HH',len(a),len(f)));out.write(a.tobytes());out.write(f.tobytes())
