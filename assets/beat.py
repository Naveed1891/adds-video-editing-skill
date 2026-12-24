"""Synthesise a clean, beat-driven track for the HopeTex 'One Dot' ad.
120 BPM, 31.2s, numpy-only. Accents land on the scene changes (every 2s downbeat).
Two energy halves (light era -> dark era) with a riser into the 10s flip and a finale tail.
Writes public/hoptex-beat.wav (44.1k stereo, 16-bit)."""
import numpy as np, wave, struct, os

SR = 44100
DUR = 31.2
BPM = 120.0
beat = 60.0 / BPM            # 0.5s
step = beat / 4              # 16th = 0.125s
N = int(DUR * SR)
t = np.arange(N) / SR
L = np.zeros(N); R = np.zeros(N)

def idx(sec): return int(sec * SR)

def add(buf, sig, at):
    i = idx(at); j = min(N, i + len(sig))
    buf[i:j] += sig[:j - i]

def env(n, a, d, s=0.0, r=0.0, sl=0.7):
    e = np.ones(n)
    a=int(a*SR); d=int(d*SR); r=int(r*SR)
    if a>0: e[:a]=np.linspace(0,1,a)
    if d>0: e[a:a+d]=np.linspace(1,sl,min(d,n-a))
    e[a+d:]=sl
    if r>0: e[-r:]*=np.linspace(1,0,r)
    return e

def lowpass(x, cutoff):
    # one-pole
    a = np.exp(-2*np.pi*cutoff/SR)
    y = np.zeros_like(x); p=0.0
    for i in range(len(x)):
        p = (1-a)*x[i] + a*p; y[i]=p
    return y

def kick(strength=1.0, dur=0.32):
    n=int(dur*SR); tt=np.arange(n)/SR
    f=np.linspace(120,42,n)
    body=np.sin(2*np.pi*np.cumsum(f)/SR)
    click=np.sin(2*np.pi*1400*tt)*np.exp(-tt*120)*0.5
    e=np.exp(-tt*9)
    return (body*e + click*np.exp(-tt*40))*strength

def hat(dur=0.05, strength=0.5, open=False):
    n=int((0.14 if open else dur)*SR); tt=np.arange(n)/SR
    noise=np.random.uniform(-1,1,n)
    noise=noise-lowpass(noise,6000)   # highpass-ish
    e=np.exp(-tt*(22 if open else 70))
    return noise*e*strength

def clap(strength=0.7):
    n=int(0.22*SR); tt=np.arange(n)/SR
    noise=np.random.uniform(-1,1,n)
    noise=noise-lowpass(noise,1200)
    e=np.zeros(n)
    for off in (0,0.009,0.018):
        o=int(off*SR); e[o:]+=np.exp(-(tt[:n-o])*34)
    e=e/ e.max()
    tail=np.exp(-tt*16)
    return noise*(e*0.8+tail*0.4)*strength

def tone(freq, dur, kind='saw', cutoff=2200, a=0.005, d=0.12, sl=0.4, r=0.05, amp=0.3):
    n=int(dur*SR); tt=np.arange(n)/SR
    if kind=='saw':
        x=2*(tt*freq - np.floor(0.5+tt*freq))
    elif kind=='square':
        x=np.sign(np.sin(2*np.pi*freq*tt))
    else:
        x=np.sin(2*np.pi*freq*tt)
    x=lowpass(x,cutoff)
    e=env(n,a,d,sl=sl,r=r)
    return x*e*amp

def sub(freq, dur, amp=0.5):
    n=int(dur*SR); tt=np.arange(n)/SR
    x=np.sin(2*np.pi*freq*tt)+0.25*np.sin(2*np.pi*freq*2*tt)
    e=env(n,0.006,0.05,sl=0.85,r=0.06)
    return x*e*amp

def note(name):
    base={'A':110.0,'B':123.47,'C':130.81,'D':146.83,'E':164.81,'F':174.61,'G':196.00}
    return base[name]

# ---- arrangement ----
nsteps=int(DUR/step)
# chord roots per 2s bar (Am - F - C - G vibe), low era then high era
roots=['A','F','C','G','A','F','C','G','A','F','C','G','A','F','C','G']

def bar_of(sec): return int(sec//2)

for s in range(nsteps):
    tsec=s*step
    b16=s%16       # within 2-bar(4s)? use 16-step bar = 2s
    bar=bar_of(tsec)
    era2 = tsec>=11  # dark era fuller
    light = tsec<10
    # kick: 4 on the floor (every beat = every 4 steps)
    if s%4==0 and tsec<30.4:
        st = 1.0 if era2 else 0.8
        if tsec<3: st*=0.0 if tsec<0.5 else 0.6   # soft intro
        add(L, kick(st), tsec); add(R, kick(st), tsec)
    # clap/snare on beats 2 & 4 (steps 4 and 12 of the 16-grid) in dark era, lighter in light
    if b16 in (4,12) and tsec>2.0 and tsec<30.2:
        st=0.75 if era2 else 0.42
        c=clap(st); add(L,c,tsec); add(R,c,tsec)
    # hats: 8ths with accent; open hat before downbeats
    if s%2==0 and tsec>1.0 and tsec<30.4:
        op = (b16==14)
        st=0.33*(1.2 if era2 else 1.0)*(1.0 if s%4==0 else 0.7)
        h=hat(strength=st, open=op)
        # slight stereo spread
        add(L,h,tsec); add(R,hat(strength=st*0.9, open=op),tsec+0.004)
    # bass: root on each beat in dark era, on downbeats in light
    if (s%4==0 if era2 else s%8==0) and tsec<30.2 and tsec>2.5:
        f=note(roots[bar%len(roots)])/2.0  # one octave down
        bs=sub(f, beat*(1 if era2 else 2)*0.9, amp=0.5 if era2 else 0.34)
        add(L,bs,tsec); add(R,bs,tsec)
    # pluck arp: offbeat, brighter in light era (the 'flow')
    if s%2==1 and tsec>3.0 and tsec<30.0:
        r=note(roots[bar%len(roots)])
        third=r*(6/5); fifth=r*(3/2); oct=r*2
        pick=[r,fifth,third,oct][(s//2)%4]
        cut=2600 if light else 1800
        amp=0.16 if light else 0.12
        pl=tone(pick, 0.26, kind='saw', cutoff=cut, amp=amp)
        pan=0.5+0.4*np.sin(s*0.7)
        add(L,pl*(1-pan*0.3),tsec); add(R,pl*(1-(1-pan)*0.3),tsec+0.003)

# riser into the flip at 10s
rn=idx(10.0)-idx(8.6); tt=np.arange(rn)/SR
noise=np.random.uniform(-1,1,rn)
riser=noise*lowpass(np.ones(rn),200)  # dummy, shape below
riser=noise*np.linspace(0,1,rn)**2
riser=lowpass(riser, 1200)
riser*=np.linspace(0,0.5,rn)
add(L,riser,8.6); add(R,riser,8.6)
# impact booms at flip (10s) and finale (23s)
for at in (10.0, 23.0):
    add(L,kick(1.2,0.5),at); add(R,kick(1.2,0.5),at)
    cn=int(0.5*SR); ctt=np.arange(cn)/SR
    boom=np.sin(2*np.pi*np.linspace(90,38,cn)*ctt*0+2*np.pi*55*ctt)*np.exp(-ctt*6)*0.5
    add(L,boom,at); add(R,boom,at)

# gentle sidechain pump (duck on each kick) for cohesion
pump=np.ones(N)
for s in range(nsteps):
    if s%4==0:
        i=idx(s*step); d=int(0.18*SR)
        seg=np.linspace(0.45,1.0,d)
        pump[i:i+len(seg)]=np.minimum(pump[i:i+len(seg)],seg) if i+len(seg)<=N else pump[i:i+len(seg)]
L*=pump; R*=pump

# master: soft tanh limiter + fade in/out
def master(x):
    x=np.tanh(x*0.9)
    x[:idx(0.15)]*=np.linspace(0,1,idx(0.15))
    x[-idx(0.6):]*=np.linspace(1,0,idx(0.6))
    m=np.max(np.abs(x));
    if m>0: x=x/m*0.95
    return x
L=master(L); R=master(R)

os.makedirs('public', exist_ok=True)
out='public/hoptex-beat.wav'
with wave.open(out,'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    inter=np.empty(N*2); inter[0::2]=L; inter[1::2]=R
    w.writeframes((inter*32767).astype('<i2').tobytes())
print('wrote', out, round(os.path.getsize(out)/1e6,2),'MB', 'peakL',round(float(np.max(np.abs(L))),3))
