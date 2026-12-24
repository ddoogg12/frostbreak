from scipy.io import wavfile
from scipy.signal import butter,sosfilt
import numpy as np
from pathlib import Path
root=Path(__file__).parent
rate=24000
t=np.arange(rate*52)/rate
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
base+=.69*sample(studio,5,5,25.09)+.56*sample('rumble.wav',10,5,26.46)
base+=.73*sample(studio,0,5,36.15)+.62*sample('rumble.wav',5,5,37.5)
base*=1-.81*(s(46.23,46.68)-s(46.8,46.85))
for k in [31.85,33.17,34.7,46.8]:
 a=np.maximum(t-k,0)
 base+=pulse(k,.64 if k<36 else 1.28)*(.44*np.sin(6.283*(a*38+2.55*(1-np.exp(-a*36))))+.26*noise(250))
channels=[]
for sign in [-1,1]:
 air=noise(2500)*(.024+.06*(s(0,1)-s(2.6,4))+.076*(s(7.1,8.1)-s(12,15))+.108*(s(18.19,19.9)-s(22.44,24)))
 for k,pan in [(7.21,0),(9.47,1),(10.43,-1),(13.29,-1),(18.24,1),(19.74,-1),(20.81,1),(21.34,-1)]:
  air+=pulse(k,.33)*(.12+.057*sign*pan)*noise(6300)
 for k in np.r_[rng.uniform(7.04,13.7,65),rng.uniform(18.03,22.5,73)]:
  i=int(k*rate);u=t[:1800]
  air[i:i+len(u)]+=.102*np.exp(-u*51)*np.sin(6.283*rng.uniform(640,3400)*u*(1-u*2))
 air+=noise(1050)*(.1*(s(24,26)-s(30,31))+.19*(s(47.6,48.9)-s(49.6,51.7)))
 for k,pan in [(31.85,-1),(33.17,1),(34.7,0),(46.8,0),(47.04,sign)]:
  air+=pulse(k,.44 if k<36 else 1.06)*(.18+.079*pan*sign)*noise(7300)
 for k,pan in [(42,-1),(43.82,1),(44.85,-1),(48.76,1)]:
  air+=noise(1750)*(.16+.078*pan*sign)*(s(k-.78,k)-s(k,k+.61))
 channels.append(.95*np.tanh(air+base)*(1-s(50.6,52)))
# Extend the clash with overlapping portions of the existing impact and wind tracks.
mix=np.array(channels).T
cut=int(46.2*rate)
out=np.zeros((rate*55,2))
out[:cut]=mix[:cut]
out[cut+3*rate:]=mix[cut:]
def overlay(at,start,length,gain):
 i=round(at*rate);j=round(start*rate);n=round(length*rate)
 env=np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/(.08*rate))
 out[i:i+n]+=mix[j:j+n]*(env*gain)[:,None]
edge=round(.12*rate)
out[cut-edge:cut]*=np.linspace(1,0,edge)[:,None]
out[cut+3*rate:cut+3*rate+edge]*=np.linspace(0,1,edge)[:,None]
overlay(46,37,3.45,.57)
for at,start in [(46.35,31.75),(47.14,33.07),(47.96,34.6),(48.67,31.75)]:
 overlay(at-.1,start,.78,.62)
# Stretch the approach to the strike and layer existing impacts, without shifting the later cues.
a,b=round(17.5*rate),round(17.98*rate)
part=np.stack([np.interp(np.linspace(a,b-1,b-a+2*rate),np.arange(a,b),c[a:b]) for c in out.T],axis=1)
out=np.concatenate((out[:a],part,out[b:]))
overlay(8.86,31.75,.84,.43)
overlay(18.815,33.07,.92,.72)
# Crossfade the extra recovery beat using the same battle recordings.
i=round(21.22*rate)
out=np.concatenate((out[:i],np.zeros((rate*5,2)),out[i:]))
out[i-edge:i]*=np.linspace(1,0,edge)[:,None]
out[i+5*rate:i+5*rate+edge]*=np.linspace(0,1,edge)[:,None]
overlay(21.1,37,5.25,.57)
overlay(22.04,31.75,.94,.32)
overlay(24.42,33.07,1.16,.64)
# Short vocal tail from the supplied IMG_1762.MOV. Reuse existing transients.
x=np.round(np.clip(out,-1,1)*32767).astype('int16')
y=x.astype(float)
def mix(src,at,gain):
 n=len(src);k=round(at*rate)
 env=np.minimum(1,np.minimum(np.arange(n),np.arange(n)[::-1])/(.035*rate))
 y[k:k+n]+=src.reshape(n,-1)*env[:,None]*gain
def cut(src,a,d):return src[round(a*rate):round((a+d)*rate)]
_,voice=wavfile.read(root/'break.wav')
y[round(11.05*rate):round(12.62*rate)]*=np.interp(np.arange(round(12.62*rate)-round(11.05*rate))/rate,[0,.22,1.18,1.57],[1,.24,.24,1])[:,None]
mix(voice,11.43,1.32)
mix(cut(x,19.98,.66),11.665,.34)
mix(cut(x,18.87,.32),20.746,.76)
# Use the existing ice fracture and thump cues at the two blocks and the first freeze.
for at,source,d,gain in [(33.93,19.98,.51,.61),(35.36,19.98,.53,.58),(37.99,18.87,.39,.42)]:
 mix(cut(x,source,d),at,gain)
wavfile.write(root/'front.wav',rate,y.clip(-32767,32767).astype('int16'))
