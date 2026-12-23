from scipy.io import wavfile
from scipy.signal import butter,sosfilt
import numpy as np
from pathlib import Path
root=Path(__file__).parent
rate=24000
t=np.arange(rate*24)/rate
rng=np.random.default_rng(190)
def s(a,b):
 u=np.clip((t-a)/(b-a),0,1)
 return u*u*(3-2*u)
def noise(h):
 y=sosfilt(butter(3,h,fs=rate,output='sos'),rng.normal(size=t.size))
 return y/y.std()
def pulse(k,d):
 return s(k,k+.012)*np.exp(-np.maximum(0,t-k)/d)
def sample(path,start,dur,at):
 sr,w=wavfile.read(root/path);assert sr==rate
 if w.ndim==2:w=w.mean(axis=1)
 return np.interp(t-at+start,np.arange(len(w))/rate,w/32768)*(s(at,at+.16)-s(at+dur-.18,at+dur))
studio='../assets/Studio.wav' if (root/'../assets/Studio.wav').exists() else '../../KuzanStudio/legacy13/Studio.wav'
base=.88*sample(studio,10,5,5)+.88*sample('rumble.wav',0,5,16)+.48*sample('ride.wav',0,4,0)+.48*sample('ride.wav',8.1,5.5,18.5)
base+=noise(108)*(.04+.08*(s(6.8,7.3)-s(10.8,12))+.12*(s(17.74,18.13)-s(19.9,22)))
for k in [7.04,9.7,13.11,18.04,19.85,21.33]:
 a=np.maximum(t-k,0)
 base+=pulse(k,.48)*(.25*np.sin(6.283*(a*44+1.94*(1-np.exp(-a*28))))+.14*noise(450))
channels=[]
for sign in [-1,1]:
 air=noise(2500)*(.024+.06*(s(0,1)-s(2.6,4))+.076*(s(7.1,8.1)-s(12,15))+.108*(s(18.19,19.9)-s(22.44,24)))
 for k,pan in [(7.21,0),(9.47,1),(10.43,-1),(13.29,-1),(18.24,1),(19.74,-1),(20.81,1),(21.34,-1)]:
  air+=pulse(k,.33)*(.12+.057*sign*pan)*noise(6300)
 for k in np.r_[rng.uniform(7.04,13.7,65),rng.uniform(18.03,22.5,73)]:
  i=int(k*rate);u=t[:1800]
  air[i:i+len(u)]+=.102*np.exp(-u*51)*np.sin(6.283*rng.uniform(640,3400)*u*(1-u*2))
 channels.append(.95*np.tanh(air+base)*(1-s(23.3,24)))
wavfile.write(root/'front.wav',rate,np.round(np.array(channels).T*32767).astype('int16'))
