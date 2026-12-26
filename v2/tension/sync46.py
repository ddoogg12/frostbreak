"""Extend V45 at the apex, preserving all earlier cues."""
from scipy.io import wavfile
import numpy as np,sys
r,w=wavfile.read(sys.argv[1]);assert len(w)==76*r
out=np.zeros((80*r,2));out[:73*r]=w[:73*r];out[77*r:]=w[73*r:]
n=round(.12*r)
out[73*r-n:73*r]*=np.linspace(1,0,n)[:,None]
out[77*r:77*r+n]*=np.linspace(0,1,n)[:,None]
def layer(t,src,d,g,pan=0):
 a,b,l=[round(r*x) for x in (t,src,d)]
 u=np.arange(l)/r
 out[a:a+l]+=w[b:b+l]*np.minimum(1,np.minimum(u/.015,(d-u)/.095))[:,None]*g*[1-pan,1+pan]
for t in [72.86,74.38,75.9]:layer(t,57.93,1.63,.25)
for i,t in enumerate([74.76,75.44,76.12]):
 layer(t-.93,38.92,.47,.49,-.31)
 layer(t-.24,7.41,.44,.45,.16)
 layer(t,34,.31,.49,.18*i-.08)
layer(77.39,19.68,.72,.63,-.14)
wavfile.write('front.wav',r,np.clip(out,-32767,32767).astype('int16'))
