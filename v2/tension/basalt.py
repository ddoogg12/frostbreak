"""Finite volume thermal flow in a wrapped slab. Axes: inward depth, height, azimuth.
Blender Python/NumPy. Enthalpy in J/kg, exchange per m². Cinematic forcing and
accelerated transport; the outer visible plume is a separate Mantaflow bake.
"""
import numpy as np
def smooth(x):
 x=np.clip(x,0,1);return x*x*(3-2*x)
def solve(insulated=False,back=None):
 h,a=np.mgrid[0:32,0:32];z=(h+.5)/32*2.12;theta=(a+.5)*np.pi/16
 patch=np.sin(theta*3+z*7)*np.cos(z*13-theta)+.35*np.sin(7*theta-16*z)
 mass=917*(.0015+.057*(.5+.5*np.cos(3*theta+5*z))**2+.004*(1-patch*.5))
 source=2.03+.47*(1.55-z)**2+.23*patch
 warm=2100*14;fusion=334000;boil=warm+fusion+4180*100;latent=2256000
 dt=1/120;cp=1200;solid=cp*870;L=390000+cp*260
 H=np.zeros_like(z);gas=H.copy();damage=H.copy();peak=H.copy()
 depth=np.arange(10)[:,None,None]
 E=np.full((10,32,32),cp*28.);flow=np.zeros((3,*E.shape));p=np.zeros_like(E)
 # Positive-face fluxes; no-through walls on radial and vertical boundaries.
 def diff(x,k):
  y=np.roll(x,-1,k)-x
  if k==0:y[-1]=0
  if k==1:y[:,-1]=0
  return y
 def div(x,k):return x-np.roll(x,1,k)
 def lap(x):return sum(div(diff(x,k),k) for k in range(3))
 def phase(e):
  melt=np.clip((e-solid)/L,0,1)
  return (e-390000*melt)/cp,melt
 flux=[];states=[];crust=[];error=0.;exchanged=0.;maxflow=0.
 for i in range(721):
  t=i*dt
  # Internal transformation followed by cooling, then a second pressure/heat pulse.
  pulse=np.exp(-((t-4.12)/.115)**2)
  force=smooth((t-source+.08*depth)/.45)
  drive=(1-smooth((t-source-.53)/.25))+.95*smooth((t-3.96)/.19)
  E+=dt*(cp*1220+390000-E)*force*(.04+18*drive+6*depth/9)
  T,m=phase(E)
  temp=np.minimum(0,H/2100-14)+np.clip((H-warm-fusion)/4180,0,100)
  liquid=np.clip((H-warm)/fusion,0,1)
  vap=np.clip((H-boil)/latent,0,1)
  # Correct interface pressure using exterior gas loading from the predictor.
  ambient=0 if back is None else back[i]
  pressure=gas/(.24+gas)
  load=pressure+.28*ambient
  # Darcy drag from the mushy zone and viscosity diffusion. Velocity in cells/s.
  flow[1]+=dt*(T-700)*.036
  flow[2]+=dt*(10+7*patch)*force
  flow[0]-=dt*(5+55*pulse)*force
  flow[0,0]+=dt*55*load
  for k in range(3):
   u=flow[k]
   u+=dt*(1.8*lap(u)-sum(u0*diff(u,j)*.5+u0*np.roll(diff(u,j),1,j)*.5 for j,u0 in enumerate(flow)))
   u/=1+dt*(.8+90*(1-m)**2)
   np.clip(u,-14,14,out=u)
  flow[0,-1]=0;flow[1,:,-1]=0
  rhs=sum(div(u,k) for k,u in enumerate(flow))
  for _ in range(10):p+=.145*(lap(p)-rhs)
  for k,u in enumerate(flow):u-=diff(p,k)
  # Conservative upwind transport and thermal diffusion (insulated end faces).
  net=cp*.57*lap(T)
  for k,u in enumerate(flow):
   net-=div(u*np.where(u>0,E,np.roll(E,-1,k)),k)
  E+=dt*net
  # The same heat flux leaves magma and enters the ice/water film.
  HTC=(6700+1420*patch)*(1-.32*liquid+1.2*pressure-.44*ambient+2.5*damage)*(1-vap)
  energy=dt*HTC*np.maximum(0,T[0]-temp)*(not insulated)
  energy=np.minimum(energy,np.minimum((boil+latent-H)*mass,np.maximum(0,E[0])*7.89))
  before=E[0]*7.89+H*mass
  E[0]-=energy/7.89;H+=energy/mass
  error=max(error,float(np.abs(E[0]*7.89+H*mass-before).max()))
  exchanged+=energy.mean()
  gas+=mass*np.maximum(0,np.clip((H-boil)/latent,0,1)-vap)
  gas+=dt*2*(div(diff(gas,0),0)+np.roll(gas,1,1)+np.roll(gas,-1,1)-2*gas)
  skin,f=phase(E[0]);peak=np.maximum(peak,f)
  shell=peak*(1-f)
  stress=.43*pressure-.18*ambient+.14*np.abs(p[0])/6+.24*shell+1.48*pulse
  failure=np.maximum(0,stress-(.83+.14*patch+.18*shell))
  damage+=(1-damage)*(1-np.exp(-dt*38*failure))
  out=gas*(1-np.exp(-dt*(.62+39*damage)/(1+1.45*ambient)))
  gas-=out;flux.append(out/dt)
  maxflow=max(maxflow,np.abs(flow).max())
  if i%6==0:
   states.append(np.uint8(255*np.clip(np.stack([liquid,skin/1180,vap],-1),0,1)))
   crust.append(np.uint8(255*np.clip(np.stack([shell,damage,pressure,np.linalg.norm(flow[:,1],axis=0)/10],-1),0,1)))
  if i in (336,372,420,456,480,492,504,540,600):
   print('THERMAL',t,'ice melt, skin, core, shell, pressure, rupture, flux',np.round([liquid.mean(),skin.mean(),T[5].mean(),shell.mean(),pressure.mean(),damage.mean(),flux[-1].mean()],3),flush=True)
 assert np.isfinite(E).all() and error<1e-5 and maxflow<30
 print('EXCHANGE J/m²',exchanged,'residual',error,'peak flow',maxflow,flush=True)
 return states,flux,crust
if __name__=='__main__':solve()
