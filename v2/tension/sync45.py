"""Edit existing effects only. Input is the 66-second V44 mix."""
from scipy.io import wavfile
import numpy as np,sys
r,w=wavfile.read(sys.argv[1])
assert len(w)==66*r
out=np.zeros((76*r,2))
out[:len(w)]=w
def cue(t,src,length,g):
 a,b,n=map(lambda v: round(v*r),(t,src,length))
 u=np.arange(n)/r
 out[a:a+n]+=w[b:b+n]*g*np.minimum(1,np.minimum(u/.014,(length-u)/min(.14,length/3)))[:,None]
for j in range(6):cue(65.72+1.7*j,57.9,1.78,.25)
for t in [1.37,1.93,2.49]:
 cue(66+t-.53,38.92,.4,.51)
 cue(66+t,34,.46,.93)
for t,src,d,g in [(2.71,7.41,1.57,.76),(4.56,56.8,.87,.85),(5.18,19.99,.54,.7),(6.23,61.22,.64,.95),(7.15,38.92,.6,.6),(8.18,53.35,.77,.86),(9.04,56.8,.95,.9)]:
 cue(66+t,src,d,g)
out[-int(.34*r):]*=np.linspace(1,0,int(.34*r))[:,None]
wavfile.write('front.wav',r,np.clip(out,-32767,32767).astype('int16'))
