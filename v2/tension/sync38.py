"""Edit the existing 62s mix. Input is front.wav from revision 1e4c4c3 or score.py."""
import numpy as np
from scipy.io import wavfile
from pathlib import Path
import sys
root=Path(__file__).parent
def read(file):
 r,x=wavfile.read(file)
 assert r==24000
 return x.astype(np.float32).reshape(len(x),-1)
r=24000
src=read(sys.argv[1])
ak=read(root/'rumble.wav')
ku=read(root/('../assets/Studio.wav' if (root/'../assets/Studio.wav').exists() else '../../KuzanStudio/legacy13/Studio.wav'))
out=src.copy()
def atten(a,b,amount):
 k,l=round(a*r),round(b*r)
 t=np.arange(l-k)/r
 out[k:l]*=np.interp(t,[0,.12,b-a-.12,b-a],[1,amount,amount,1])[:,None]
def layer(data,off,dur,at,gain):
 a,n,b=round(off*r),round(dur*r),round(at*r)
 env=np.minimum(1,np.minimum(np.arange(n)/(.014*r),np.arange(n)[::-1]/(.11*r)))
 out[b:b+n]+=gain*data[a:a+n]*env[:,None]
# Remove the previous simultaneous barrage and hound cue. Preserve the opening,
# close-up dialogue and steam explosion, using existing wind for the crossfades.
atten(31.88,49.74,0)
for t in [31.83,36.34,40.85,45.36]:layer(src,26.7,4.7,t,.63)
layer(ku,5,4.82,32.09,.72)
layer(ak,10,4.84,36.04,.63)
layer(ku,0,4.93,43.15,.76)
layer(ak,0,4.93,44.5,.67)
# The slowed punch contacts at 18.916 s and the body lands around 20.78 s.
for at in [18.916,20.78,33.99,35.42,38.07,39.04,40.36,53.35,54.14,54.96,55.67,56.8]:
 layer(src,20.0,.43,at-.038,.46 if at<50 else .32)
# Only limit peaks above headroom.
peak=np.maximum(1,np.abs(out)/32500)
wavfile.write(root/'front.wav',r,np.round(out/peak).astype('int16'))
