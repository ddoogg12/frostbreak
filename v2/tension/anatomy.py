# A continuous clavicle-to-neck surface with a central notch and paired SCM tendons.
def collar():
 rows=np.array([[1.416,.042,.18,.09],[1.48,.077,.215,.055],[1.535,.132,.238,-.04],[1.587,.175,.214,-.123],[1.632,.234,.163,-.143],[1.66,.238,.124,-.135],[1.69,.182,.106,-.126],[1.726,.139,.087,-.116],[1.77,.119,.076,-.113],[1.828,.11,.055,-.107]])
 P=[];C=[];F=[];n=64
 for j,z in enumerate(np.linspace(1.416,1.828,54)):
  w,front,back=[np.interp(z,rows[:,0],col) for col in rows.T[1:]]
  for k in range(n):
   a=k*2*pi/n;y=w*sin(a);u=abs(y);f=max(0,cos(a))
   x=(front+back)*.5+(front-back)*.5*cos(a)
   tendon=bump(u-.035-.57*(z-1.62),z-1.69,.018,.112)
   notch=bump(y,z-1.604,.026,.021)
   clav=bump(u-.098,z-1.60-.235*u,.111,.012)
   pec=bump(u-.061,z-1.546,.045,.043)
   x+=f*(.014*tendon+.013*clav-.014*notch+.015*pec+.008*bump(y,z-1.682,.022,.024))
   value=.93+.085*tendon+.076*clav-.31*notch-.16*bump(y,z-1.539,.011,.071)-.19*bump(u-.086,z-1.593-.23*u,.109,.013)
   value*=1-.52*bump(u,z-1.734,.15,.058)
   P.append((x,y,z));C.append(np.array(tint)*value)
   p=j*n+k;q=j*n+(k+1)%n
   if j:F.append((p-n,q-n,q,p))
 append('Face','Neck',P,F,C)
def deform(o,mat,groups):
 if mat not in ['Face','Fabric','Coat']:return
 basis=o.shape_key_add(name='Basis')
 P=np.array([v.co[:] for v in basis.data]);x,y,z=P.T;u=abs(y)
 G=np.array(groups)
 def key(name,dx,dy,dz):
  target=o.shape_key_add(name=name)
  A=P+np.column_stack(np.broadcast_arrays(dx,dy,dz))
  target.data.foreach_set('co',A.astype('f').ravel())
  controls[name]=target
 if mat=='Face':
  fac=((G=='Skull')|(G=='Jaw'))*np.clip((x-.058)/.047,0,1)
  neck=G=='Neck'
  scowl=fac*bump(u-.039,z-1.905,.046,.014)
  cheek=fac*bump(u-.076,z-1.86,.039,.02)
  sneer=fac*bump(u-.055,z-1.825,.028,.026)
  masseter=fac*bump(u-.102,z-1.79,.036,.038)
  key('Scowl',.004*scowl+.004*cheek+.003*sneer,.006*masseter*np.sign(y),-.006*scowl+.004*cheek+.003*sneer)
  lips=fac*bump(u-.056,z-1.807,.04,.027)
  key('Clench',.005*masseter+.002*lips,.003*lips*np.sign(y)+.005*y*masseter,.003*lips+.0015*cheek)
  tension=neck*bump(u-.041-.56*(z-1.63),z-1.66,.025,.114)
  key('Tendons',.011*tension+.008*neck*bump(y,z-1.55,.106,.06),.045*y*neck,.004*tension)
 if mat=='Fabric':
  biceps=np.isin(G,['ArmR','ArmL'])*bump(x,0,.22,1)
  quad=np.isin(G,['ThighR','ThighL'])*bump(z-.807,0,.145,1)
  calf=np.isin(G,['ShinR','ShinL'])*bump(z-.345,0,.098,1)
  chest=(G=='Torso')*bump(z-1.507,0,.153,1)
  key('Brace',.083*x*(quad+calf)+.052*x*chest,(y-np.sign(y)*.314)*biceps*.127+(y-np.sign(y)*.145)*.095*(quad+calf)+.03*y*chest,(z-1.61)*biceps*.131)
 if mat=='Coat':
  cape=np.isin(G,['Cape','MantleR','MantleL'])*np.clip((1.65-z)*1.55,0,1)
  key('Wake',-.077*cape,np.sin(15*x+11*z)*.066*cape,.08*cape)
collar()
controls={}
