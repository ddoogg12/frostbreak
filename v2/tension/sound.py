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
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
rate,old=sr,(np.tanh(a)*29000).astype('<i2')
t=np.arange(19*rate)/rate
rng=np.random.default_rng(718)
def s(a,b):
 u=np.clip((t-a)/(b-a),0,1)
 return u*u*(3-2*u)
def filt(x,f):return sosfilt(butter(3,f,fs=rate,output='sos'),x)
def noise(f):
 y=filt(rng.normal(size=t.size),f)
 return y/y.std()
def pulse(at,d):
 return s(at,at+.025)*np.exp(-np.maximum(t-at,0)/d)
source=np.zeros_like(t);source[:len(old)]=old/32768.
sea=s(15.1,15.19)-s(16.67,16.8)
base=source+.048*noise(116)*(s(14.5,15.1)-s(18.25,19))
for at in [15.104,16.72,16.94,17.81]:
 a=np.maximum(t-at,0)
 base+=pulse(at,.45)*(.26*np.sin(6.283*(39*a+.99*(1-np.exp(-19*a))))+.1*noise(155))
channels=[]
for sign in [-1,1]:
 air=base+noise(1600)*(.071*(s(14.4,15.1)-s(15.25,15.4))+.077*(s(16.62,16.91)-s(18.6,19)))
 for at,pan in [(16.94,-1),(17.81,1)]:
  air+=(.17+.05*sign*pan)*noise(1400)*pulse(at,.37)+.055*noise(5700)*pulse(at+.04,.21)
 air+=noise(7000)*(.19*pulse(15.044,.26)+.17*pulse(16.695,.31))
 muffled=filt(air,295)*.67+noise(110)*.033
 for at in rng.uniform(15.09,16.71,86):
  a=np.maximum(t-at,0)
  muffled+=.032*np.sin(6.283*rng.uniform(250,910)*a*(1+a*3))*pulse(at,.024)
 channels.append(np.where(t<14.4,source,.94*np.tanh(air*(1-sea)+muffled*sea)*(1-s(18.67,19))))
# The stereo field follows the bank and the three closest passes.
roll=2*np.pi*s(17.06,18.87)
wind=noise(1150)*(s(16.88,17.56)-s(18.33,18.96))
stereo=np.array(channels).T
for ch,sign in enumerate((-1,1)):
 stereo[:,ch]+=.086*wind*(1.+sign*.54*np.sin(roll))
for k,d,pan,gain in [(17.54,.106,1,.21),(18.014,.054,1,.12),(18.169,.065,-1,.15)]:
 u=(t-k)/d
 env=np.exp(-u*u)
 fly=env*(.59*noise(270)+.4*noise(3700)+.38*np.sin(6.283*d*(175*u-56*np.log(np.cosh(np.clip(u,-20,20))))))
 for ch,sign in enumerate((-1,1)):
  stereo[:,ch]+=gain*fly*(1.+sign*pan*.8*np.tanh(u+.49))
wavfile.write('rumble.wav',rate,np.round(np.clip(stereo,-.999,.999)*32767).astype('int16'))
