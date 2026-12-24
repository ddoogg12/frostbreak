"""Blender 4.5. Conductive skin/ice enthalpy bake driving a 3D Mantaflow gas solve."""
import bpy, numpy as np, tempfile, gzip, math
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.render.fps=24;s.frame_end=48
# Surface cells by height and azimuth. SI per square metre, accelerated heat transfer.
h,a=np.mgrid[0:32,0:32];z=(h+.5)/32*2.12;theta=(a+.5)*math.tau/32
import sys
sys.path.insert(0,str(Path.cwd()))
from basalt import solve
release=4.12
def bake(flux):
 bpy.ops.wm.read_factory_settings(use_empty=True)
 s=bpy.context.scene;s.render.fps=24;s.frame_end=48
 b=bpy.context
 # Blender X,Y,Z maps to game X,Z,Y. Faster vents face the passing camera.
 for j,(x,y,height) in enumerate([(.24,.14,1.29),(-.24,.12,1.35),(.04,-.19,1.61),(.04,.17,.68),(.13,.07,1.78)]):
  bpy.ops.mesh.primitive_uv_sphere_add(segments=16,ring_count=10,radius=.255,location=(x,y,height))
  obj=b.object;mod=obj.modifiers.new('Vent','FLUID');mod.fluid_type='FLOW';b.view_layer.update()
  f=mod.flow_settings;f.flow_type='SMOKE';f.flow_behavior='INFLOW';f.use_initial_velocity=True
  mask=(np.abs(z-height)<.35)&(np.cos(theta-math.atan2(y,x))>0)
  for k in range(1,49):
   t=2.62+k/18;index=round(t*120);amount=float(np.mean(np.asarray(flux[index-3:index+4])[:,mask]))
   burst=math.exp(-((t-release)/.138)**2)
   f.density=min(1,amount*.22);f.temperature=.7+2*burst
   f.velocity_coord=(x*3+burst*(3.9+8*x),y*4+burst*(6.7+9*y),.36+burst*(height-.98)*4)
   f.velocity_normal=.36+burst*3.9;f.use_inflow=amount>.004 and k<=32
   for key in ('density','temperature','velocity_coord','velocity_normal','use_inflow'):f.keyframe_insert(key,frame=k)
 bpy.ops.object.effector_add(type='TURBULENCE',location=(.1,.25,1.55))
 b.object.field.strength=3.3;b.object.field.size=.46
 bpy.ops.mesh.primitive_cube_add(size=6,location=(.54,.83,1.63))
 cube=b.object;m=cube.modifiers.new('Steam','FLUID');m.fluid_type='DOMAIN';b.view_layer.update()
 d=m.domain_settings;d.domain_type='GAS';d.resolution_max=48;d.cache_type='REPLAY'
 d.cache_directory=tempfile.mkdtemp(prefix='breakout-');d.cache_data_format='UNI';d.cache_frame_end=48
 d.vorticity=.86;d.time_scale=1.05;d.use_adaptive_domain=False
 for side in ['front','back','left','right','top','bottom']:setattr(d,'use_collision_border_'+side,False)
 frames=[];feedback=[]
 def grid(p,center):return np.clip(np.floor(24+8*(p-center)).astype(int),0,47)
 index=(grid(z,1.63),grid(.36*np.sin(theta),.83),grid(.36*np.cos(theta),.54))
 for k in range(1,49):
  s.frame_set(k);b.view_layer.update()
  e=cube.evaluated_get(b.evaluated_depsgraph_get()).modifiers[0].domain_settings
  a=np.asarray(e.density_grid,dtype=np.float32).reshape((48,)*3)
  # Gas congestion and dynamic pressure proxy at the shell, not absolute Pa.
  v=np.asarray(e.velocity_grid,dtype=np.float32).reshape(48,48,48,3)
  feedback.append(np.clip(a[index]*(1+np.sum(v[index]**2,axis=-1)*.08),0,1))
  if k%2==0:
   frames.append(np.uint8(np.clip(np.sqrt(np.maximum(a,0))*255,0,255)))
   print('DENSITY',k,a.max(),np.sum(a>.015),flush=True)
 assert frames[15].max()>0
 return frames,feedback
_,flux,_=solve()
_,feedback=bake(flux)
back=np.zeros((721,32,32))
for i in range(721):
 f=(i/120-2.62)*18-1
 if 0<=f<47:
  k=int(f);back[i]=feedback[k]*(1-f+k)+feedback[k+1]*(f-k)
states,corrected,crust=solve(back=back)
print('PRESSURE FEEDBACK',back.max(),np.abs(np.subtract(corrected,flux)).max(),flush=True)
assert back.max()>0 and np.abs(np.subtract(corrected,flux)).max()>0
frames,_=bake(corrected)
Path('flashboil.gz').write_bytes(gzip.compress(np.stack(frames[7:]).tobytes()+np.stack(states).tobytes()+np.stack(crust).tobytes(),6,mtime=0))
