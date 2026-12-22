import numpy as np,wave
from scipy.signal import butter,sosfilt
sr=24000;t=np.arange(sr*15)/sr;r=np.random.default_rng(4)
def noise(a,b):return sosfilt(butter(3,[a,b],fs=sr,btype='band',output='sos'),r.normal(size=len(t)))
def pulse(k,d):return np.exp(-np.maximum(t-k,0)/d)*(t>k)
def swell(k,d):return np.exp(-((t-k)/d)**2)
low=noise(32,320);mid=noise(290,1450);hi=noise(1400,8100)
a=(low*.25+.014*hi)*(.5+.5*np.sin(t*7)**2)
for k in [2.04,8.48,13.46]:
 age=np.maximum(t-k,0)
 a+=swell(k-.21,.38)*(.56*low+.11*mid)
 a+=pulse(k,.62)*(.95*low+.32*mid+.14*hi+.43*np.sin(6.283*(42*age-2.8*np.exp(-age*21))))
a+=swell(7.82,.67)*(.43*low+.19*mid+.1*np.sin(t*410+13*np.sin(t*11)))
for k in [11.32,11.8,12.35,12.56,13.2,13.61,14.35]:a+=swell(k,.13)*(.32*mid+.78*low)
for k in r.uniform(0,15,260):
 i=int(k*sr);d=t[:min(1720,len(t)-i)];a[i:i+len(d)]+=r.uniform(.04,.18)*np.sin(6.28*r.uniform(130,1300)*d*(1+8*d))*np.exp(-d*85)
for i,k in enumerate([13.46,13.81,14.18,14.52]):
 age=np.maximum(0,t-k)
 a+=pulse(k,.29)*(.46*low+.23*mid+.12*hi+.3*np.sin(6.283*(age*(68-i*4)+1.4*(1-np.exp(-age*31)))))
 for j in range(8):
  a+=pulse(k+.028*j,.029)*(.16*hi+.14*np.sin(t*(980+j*98)))
a+=swell(14.48,.36)*(.45*mid+.049*hi)
a*=np.clip(np.minimum(t*5,(15-t)*4),0,1)
with wave.open('rumble.wav','wb') as w:
 w.setparams((1,2,sr,0,'NONE','none'));w.writeframes((np.tanh(a)*29000).astype('<i2').tobytes())
