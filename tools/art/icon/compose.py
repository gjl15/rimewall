import numpy as np,sys
from PIL import Image, ImageFilter
D='/path/to/icon/'      # solo/ holds film.py's --solo render (look_still.js, STILL=2, frame 1230)
c=np.load(D+'solo/01230.npy').astype('f4'); al=np.load(D+'solo/01230.alpha.npy').astype('f4')[...,None].clip(0,1)
def gb(a,s):
    t=np.arange(-3*s,3*s+1); k=np.exp(-t*t/(2.*s*s)); k/=k.sum(); return np.apply_along_axis(lambda v:np.convolve(v,k,'same'),0,np.apply_along_axis(lambda v:np.convolve(v,k,'same'),1,a)).astype('f4')
N=1024; F=2048; sc,ox,oy=[float(v) for v in (sys.argv[1:4] or (1.0,-40,30))]
def place(a):
    h=int(1280*sc); im=[Image.fromarray(a[...,k]).resize((h,h),Image.LANCZOS) for k in range(a.shape[2])]; out=np.zeros((N,N,a.shape[2]),'f4')
    for k,m in enumerate(im):
        cv=Image.new('F',(N,N),0); cv.paste(m,(int(ox),int(oy))); out[...,k]=np.asarray(cv)
    return out
fg,a=place(c*1.0),place(al).clip(0,1)
y,x=np.mgrid[0:N,0:N].astype('f4')
ss=lambda e0,e1,v:(lambda t:t*t*(3-2*t))(np.clip((v-e0)/(e1-e0),0,1)); x/=N; y/=N; r=np.hypot(x-.56,(y-.44)*1.05)
lin=lambda h: np.array([int(h[i:i+2],16)/255 for i in (0,2,4)],'f4')**2.2
bg=lin('0a1330')[None,None]*(1-y[...,None]*.55)+lin('2f8fe0')*np.exp(-(r/.36)**2)[...,None]*1.15+lin('9fe4ff')*np.exp(-(r/.17)**2)[...,None]*.55
rng=np.random.default_rng(4); sn=np.zeros((N,N),'f4')
for _ in range(70):
    px,py,s=rng.random()*N,rng.random()*N,rng.uniform(1.6,6.5); sn+=np.exp(-((x*N-px)**2+(y*N-py)**2)/(2*s*s))*rng.uniform(.15,.7)
bg+=sn[...,None]*lin('d8f1ff')*.55
im=bg*(1-a)+fg
br=np.maximum(im-1.0,0); bl=np.stack([gb(br[...,k],16) for k in range(3)],2); im=im+bl*.6
t=im*1.12; t=np.clip((t*(2.51*t+.03))/(t*(2.43*t+.59)+.14),0,1); g=t@np.array([.3,.59,.11],'f4'); t=np.clip(g[...,None]+(t-g[...,None])*1.12,0,1)
o=Image.fromarray((t*255+.5).astype('u1')); o.save(D+'icon-1024.png'); s=Image.new('RGB',(1024+260,1024),(28,28,30)); s.paste(o,(0,0)); s.paste(o.resize((180,180),Image.LANCZOS),(1064,60)); s.paste(o.resize((120,120),Image.LANCZOS),(1064,290)); s.paste(o.resize((58,58),Image.LANCZOS),(1064,460)); s.save(D+'icon-sheet.png')

# the launch screen: the same head, small, on the app's own background colour
sp=np.zeros((2732,2732,3),'f4')+np.array([11,16,32],'f4'); Y,X=np.mgrid[0:2732,0:2732].astype('f4'); m=1300; q=np.asarray(o.resize((m,m),Image.LANCZOS)).astype('f4'); u,v=np.mgrid[0:m,0:m].astype('f4')/m*2-1; w=1-ss(.55,.98,np.hypot(u,v)); k=(2732-m)//2; sp[k:k+m,k:k+m]=sp[k:k+m,k:k+m]*(1-w[...,None])+q*w[...,None]; Image.fromarray((sp+.5).astype('u1')).save(D+'splash.png',optimize=True)
