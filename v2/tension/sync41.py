"""Extend the effects bed with crossfades. Input is V40 front.wav."""
import sys
import numpy as np
from scipy.io import wavfile
r,w=wavfile.read(sys.argv[1])
w=w.astype(float)
out=np.concatenate([w[:60*r],np.zeros_like(w[:4*r]),w[60*r:]])
for j in range(4):
 a=round((59.96+j)*r)
 n=round(1.16*r)
 u=np.arange(n)/r
 mix=np.minimum(1,np.minimum( u/(.04 if j==0 else .16),(1.16-u)/(.12 if j==3 else .16)))[:,None]
 out[a:a+n]+=w[round(58.65*r):round(58.65*r)+n]*mix*.55
out[round(59.96*r):60*r]-=w[round(59.96*r):60*r]*np.linspace(0,1,round(.04*r))[:,None]
out[64*r:round(64.12*r)]-=w[60*r:round(60.12*r)]*np.linspace(1,0,round(.12*r))[:,None]
for at,src,d,g in [(60.03,53.35,.43,.8),(61.22,19.99,.55,.76),(62.38,53.35,.52,.91),(60.59,38.92,.44,.46),(62.81,38.92,.5,.54)]:
 a,b,n=round(at*r),round(src*r),round(d*r)
 u=np.arange(n)/r
 out[a:a+n]+=w[b:b+n]*np.minimum(1,np.minimum(u/.008,(d-u)/.12))[:,None]*g
wavfile.write('front.wav',r,np.clip(out,-32767,32767).astype('int16'))
