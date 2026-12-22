import bpy,os
s=bpy.context.scene
a=next(o for o in s.objects if o.type=='ARMATURE')
print(len(a.pose.bones),'bones')
for k in [1,39,55,57,68,106,151,212,301,355,451,490,528,601]:
 s.frame_set(k);print(k,tuple(round(q,4) for q in a.pose.bones['WristR'].head))
for o in s.objects:
 if o.type!='MESH':continue
 print(o.name,len(o.data.vertices))
 assert all(abs(sum(g.weight for g in v.groups)-1)<.001 for v in o.data.vertices)
print('OK')
