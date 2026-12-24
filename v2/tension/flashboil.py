"""Blender 4.5. Conductive skin/ice enthalpy bake driving a 3D Mantaflow gas solve."""
import bpy, numpy as np, tempfile, gzip, math
from pathlib import Path
bpy.ops.wm.read_factory_settings(use_empty=True)
s=bpy.context.scene;s.render.fps=24;s.frame_end=48
# Surface cells by height and azimuth. SI per square metre, accelerated heat transfer.
h,a=np.mgrid[0:32,0:32];z=(h+.5)/32*2.12;theta=(a+.5)*math.tau/32
patch=np.sin(theta*3+z*7)*np.cos(z*13-theta)+.35*np.sin(7*theta-16*z)
mass=917*(.0015+.038*(.5+.5*np.cos(3*theta+5*z))**2+.004*(1-patch*.5))
warm=2100*14;fusion=334000;boil=warm+fusion+4180*100;latent=2256000
skin=np.full_like(z,28.);H=np.zeros_like(z);capacity=2630*.019*1200
source=2.15+.47*(1.55-z)**2+.28*patch
release=4.12
def smooth(x):
 x=np.clip(x,0,1);return x*x*(3-2*x)
def lap(x):
 return np.roll(x,1,1)+np.roll(x,-1,1)+np.vstack((x[0],x[:-1]))+np.vstack((x[1:],x[-1]))-4*x
states=[];flux=[];reservoir=np.zeros_like(H)
for i in range(721):
 t=i/120;dt=1/120
 core=28+1172*smooth((t-source)/1.05)
 temp=np.minimum(0,H/2100-14)+np.clip((H-warm-fusion)/4180,0,100)
 liquid=np.clip((H-warm)/fusion,0,1)
 vap=np.clip((H-boil)/latent,0,1)
 # Melt film insulates the skin until pressure cracks vent at the shout.
 q=(6500+1600*patch)*(1-.42*liquid+2.4*smooth((t-3.9)/.21))*(1-vap)*np.maximum(0,skin-temp)
 q=np.minimum(q,(boil+latent-H)*mass/dt)
 skin+=dt*((core-skin)*5.2+1.6*lap(skin)-q/capacity)
 H+=dt*q/mass
 steam=np.maximum(0,np.clip((H-boil)/latent,0,1)-vap)*mass
 reservoir+=steam
 out=reservoir*(1-np.exp(-dt*(1.1+34*smooth((t-4.033)/.11))))
 reservoir-=out;flux.append(out/dt)
 if i%6==0:states.append(np.uint8(255*np.clip(np.stack([liquid,skin/1180,vap],-1),0,1)))
for i in (60,70,80,83,90,100):print('SURFACE',i/20,np.mean(states[i],axis=(0,1)),np.mean(flux[i*6]),flush=True)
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
frames=[]
for k in range(1,49):
 s.frame_set(k);b.view_layer.update()
 e=cube.evaluated_get(b.evaluated_depsgraph_get()).modifiers[0].domain_settings
 a=np.asarray(e.density_grid,dtype=np.float32).reshape((48,)*3)
 if k%2==0:
  frames.append(np.uint8(np.clip(np.sqrt(np.maximum(a,0))*255,0,255)))
  print('DENSITY',k,a.max(),np.sum(a>.015),flush=True)
assert frames[15].max()>0
Path('flashboil.gz').write_bytes(gzip.compress(np.stack(frames[7:]).tobytes()+np.stack(states).tobytes(),6,mtime=0))
