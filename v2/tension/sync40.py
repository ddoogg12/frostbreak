"""Retiming existing effects from the V39 front.wav mix."""
from pathlib import Path
from scipy.io import wavfile
import numpy as np
import sys
r,w=wavfile.read(sys.argv[1])
out=w.astype(float)
for at,src,d,g in [(28.4,53.35,.34,.70),(28.82,56.8,.82,.45),(57.02,19.99,.62,.27),
                   (57.57,38.92,.28,.32),(58.10,38.92,.25,.23),
                   (60.03,53.35,.39,.68),(60.51,56.8,.82,.57)]:
 a,b,n=round(at*r),round(src*r),round(d*r)
 u=np.arange(n)/r
 gain=np.minimum(1,np.minimum(u/.009,(d-u)/.09))
 out[a:a+n]+=w[b:b+n]*gain[:,None]*g
wavfile.write(Path(__file__).with_name('front.wav'),r,np.clip(out,-32767,32767).astype('int16'))
