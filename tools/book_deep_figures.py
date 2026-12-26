"""A second set of book illustrations, centered on mechanisms and counterexamples."""

from cmath import exp
from math import cos, erf, exp as real_exp, pi, sin, sqrt, tau

from book_home_figures import axes, line, orbit, samples, stroke


def pointwise_wall():
    curves = [line(lambda x: (7 + 50*x, 52 - 39*x**n), 0, 1, width=1.65, alpha=alpha)
              for n, alpha in ((2, 140), (8, 185), (32, 236))]
    limit = [
        stroke([(7, 52), (54.8, 52)], 1.6, 176),
        line(lambda t: (57 + 1.8*cos(t), 52 + 1.8*sin(t)), width=1, alpha=190),
        stroke([(56.4, 13), (57.6, 13)], 2.6),
    ]
    return curves + limit


def taylor_radius():
    target = line(lambda x: (32 + 19*x, 54 - 37/(1+x*x)), -1.3, 1.3, width=2.1)
    result = [target]
    for n, alpha in ((4, 145), (9, 186), (16, 225)):
        points = []
        for x in samples(210, -1.3, 1.3):
            y = 54 - 37*sum((-x*x)**k for k in range(n+1))
            if 5 <= y <= 59:
                points.append((32+19*x, y))
            elif len(points) >= 2:
                result.append(stroke(points, 1.3, alpha))
                points = []
            else:
                points = []
        if len(points) >= 2:
            result.append(stroke(points, 1.3, alpha))
    return result


def path_limits():
    def project(x, y, z):
        return 32 + 12*(x-y), 42 + 6*(x+y) - 18*z

    result = [line(lambda t: project(t, 0, 0), -1, 1, width=1, alpha=114),
              line(lambda t: project(0, t, 0), -1, 1, width=1, alpha=114)]
    for slope, alpha in ((-1, 169), (.3, 191), (1, 236)):
        value = slope/(1+slope*slope)
        result.append(line(lambda t: project(t, slope*t, value), -1, 1, width=1.8, alpha=alpha))
    return result


def punctured_circulation():
    result = []
    for radius, alpha in ((10, 185), (21, 236)):
        result.append(line(lambda t: (32+radius*cos(t), 32+radius*sin(t)), width=1.55, alpha=alpha))
        for t in (pi/4, 3*pi/4, 5*pi/4, 7*pi/4):
            x, y = 32+radius*cos(t), 32+radius*sin(t)
            ux, uy = -sin(t), cos(t)
            result.append(stroke([(x-4*ux+2*uy,y-4*uy-2*ux), (x,y),
                                  (x-4*ux-2*uy,y-4*uy+2*ux)], 1.45, alpha))
    result.append(stroke([(31,32),(33,32)], 2.5, 180))
    return result


def escaping_integral():
    return axes(horizontal=53) + [
        stroke([(8,53), (8+24/n,53-6*n), (8+48/n,53)], 1.75, alpha)
        for n, alpha in ((2,145),(4,191),(7,236))
    ]


def implicit_fold():
    result = [line(lambda y: (32+20*(y*y*y-y), 32-17*y), -1.38, 1.38, count=160, width=1.95)]
    for x,alpha in ((11,99),(25,144),(39,144),(53,99)):
        result.append(stroke([(x,9),(x,54)], .8, alpha))
    return result


def transient_amplification():
    def point(angle,time):
        a, b = real_exp(-time), real_exp(-2*time)
        x = a*cos(angle)+5*(a-b)*sin(angle)
        y = b*sin(angle)
        return 32+14*x, 32-20*y
    return [line(lambda t: point(t,time), width=1.5, alpha=alpha)
            for time,alpha in ((0,151),(.27,236),(.66,193),(1.28,149))]


def cubic_collision():
    result = axes(vertical=32)
    # Given the real root a, divide z³-3z+s by z-a.
    for sign in (-1,1):
        values=[]
        for a in samples(90, -2.78, -1.12):
            values.append((-a+sign*(12-3*a*a)**.5)/2)
        result.append(stroke([(32+12*complex(z).real,32-13*complex(z).imag) for z in values],
                             1.75, 236 if sign>0 else 173))
    result.append(stroke([(8,32),(57,32)], .75, 120))
    return result


def area_and_shear():
    def point(x,y,t):
        return 32+12*(x+t*y),32-13*y
    corners=[(-1,-1),(1,-1),(1,1),(-1,1),(-1,-1)]
    return [stroke([point(x,y,t) for x,y in corners], 1.7, alpha)
            for t,alpha in ((-.9,141),(0,170),(1.15,236))]


def gram_area():
    start=(13,45)
    fixed=(40,45)
    result=[]
    for angle,alpha in ((1.0,236),(.55,175),(.15,134)):
        a=(19*cos(angle),-25*sin(angle))
        end=(start[0]+a[0],start[1]+a[1])
        far=(fixed[0]+a[0],fixed[1]+a[1])
        result.append(stroke([start,end,far,fixed,start],1.5,alpha))
    return result


def delayed_solutions():
    return axes(horizontal=53)+[
        line(lambda x: (8+48*x,53-44*max(x-start,0)**2),0,1,width=1.75,alpha=alpha)
        for start,alpha in ((0,236),(.18,196),(.39,156),(.60,126))
    ]


def duffing_separatrix():
    result=[]
    for energy, alpha in ((-.16,145),(0,236),(.24,182)):
        bound=sqrt(1+sqrt(1+4*energy))
        gap=sqrt(1-sqrt(1+4*energy)) if energy<0 else 0
        ranges=((-bound,-gap),(gap,bound)) if gap else ((-bound,bound),)
        for a,b in ranges:
            for side in (-1,1):
                result.append(line(lambda x: (32+13.4*x,32-side*19*sqrt(max(0,2*energy+x*x-x**4/2))),
                                   a,b,count=140,width=1.6,alpha=alpha))
    return result


def fano_plane():
    top, left, right = (32,9),(9,53),(55,53)
    p=(20.5,31)
    q=(43.5,31)
    r=(32,53)
    center=(32,38.33)
    result=[stroke([top,left,right,top],1.6),
            stroke([top,r],1.3,152), stroke([left,q],1.3,152), stroke([right,p],1.3,152)]
    radius = (11.5**2 + 22**2) / 44
    result.append(line(lambda t: (32 + radius*cos(t), 53 - radius + radius*sin(t)),
                       width=1.6, alpha=204))
    for x,y in (top,left,right,p,q,r,center):
        result.append(stroke([(x-.6,y),(x+.6,y)],2.6,236))
    return result


def paley_residues():
    modulus=13
    residues={k*k%modulus for k in range(1,modulus)}
    nodes=[(32+23*cos(t),32+23*sin(t)) for t in samples(modulus)][:-1]
    result=[stroke(nodes+[nodes[0]],.8,116)]
    for a in range(modulus):
        for b in range(a+1,modulus):
            if (b-a)%modulus in residues:
                result.append(stroke([nodes[a],nodes[b]],.85,165 if b-a in (3,10) else 105))
    for x,y in nodes:
        result.append(stroke([(x-.45,y),(x+.45,y)],2.1))
    return result


def cubic_harmonic_grid():
    def point(z, branch):
        w=z**(1/3)*exp(2j*pi*branch/3)
        return 32+20*w.real,32-20*w.imag
    result=[]
    for k in range(3):
        for v in (-.55,-.25,.25,.55):
            result.append(line(lambda x: point(x+1j*v,k),-1,1,64,width=1.3,alpha=205))
            result.append(line(lambda y: point(v+1j*y,k),.04,1,40,width=1.05,alpha=143))
            result.append(line(lambda y: point(v+1j*y,k),-1,-.04,40,width=1.05,alpha=143))
    return result


def logarithm_sheet():
    def point(r, t):
        return 32+16*r*cos(t),51+7*r*sin(t)-3.5*t
    return [line(lambda t: point(r,t),0,2*tau,count=192,width=w,alpha=a)
            for r,w,a in ((.43,1.2,151),(.7,1.4,180),(1,1.85,236))] + [
        stroke([point(.43,t),point(1,t)], .8, 108) for t in samples(12,0,2*tau)
    ]


def characteristic_limit():
    return axes(horizontal=51) + [
        line(lambda x: (32+5.4*x,51-38*cos(x/sqrt(n))**n),-4.45,4.45,160,width=1.55,alpha=alpha)
        for n,alpha in ((2,132),(6,187),(16,215))
    ] + [line(lambda x: (32+5.4*x,51-38*real_exp(-x*x/2)),-4.45,4.45,width=2)]


def conditional_gaussian():
    result=[line(lambda t: (32+21*cos(t),32-13*cos(t)-12*sin(t)),width=1.7),
            stroke([(10,47),(54,17)],1.15,167)]
    for x in (19,26,33,40,47):
        y=32-13*(x-32)/21
        result.append(stroke([(x,y-11),(x,y+11)],1.05,136))
        result.append(stroke([(x-.55,y),(x+.55,y)],2.1,210))
    return result


def typewriter_sequence():
    for row, n in enumerate((1,2,4,8)):
        y=13+12*row
        for j in range(n):
            start=8+48*j/n
            yield stroke([(start+1,y),(start+48/n-1,y)],3.8,140+((j+row)%3)*35)
        if row:
            for j in range(n//2):
                parent=8+48*(2*j+1)/n
                for side in (-1,1):
                    yield stroke([(parent,y-10),(parent+side*24/n,y-2)],.7,111)


def weak_oscillations():
    result=[]
    for i, n in enumerate((2,5,11)):
        y=16+16*i
        result.append(stroke([(8,y),(56,y)],.65,100))
        result.append(line(lambda x: (8+48*x,y-5.6*sin(n*tau*x)),0,1,count=220,width=1.35,alpha=220))
    return result


def universal_cover():
    def point(t):
        return 32+19*cos(t),47+7*sin(t)-2.6*t
    return [line(point,0,2*tau,count=185,width=1.85),
            line(lambda t:(32+19*cos(t),51+7*sin(t)),width=1.1,alpha=139)]+[
        stroke([point(t),(32+19*cos(t),51+7*sin(t))],.9,112) for t in (.3,2.25,4.9,7.25,10.7)
    ]


def boundary_cancellation():
    a,b,c,d=(9,39),(34,11),(55,32),(30,54)
    return [stroke([a,b,c,d,a],2),stroke([a,c],1.25,133),stroke([(22,28),(16,30),(19,24)],1.35,178),
            stroke([(41,42),(45,36),(46,42)],1.35,178),
            stroke([(38,36),(34,33),(34,39)],1.3,187),stroke([(26,38),(30,35),(30,41)],1.3,155)]


def bayesian_update():
    return axes(horizontal=53)+[
        line(lambda x: (32+8*x,53-amp*real_exp(-.5*((x-mu)/sigma)**2)),-3,3,count=90,width=w,alpha=a)
        for mu,sigma,amp,w,a in ((-.96,1.05,23,1.4,156),(1.02,.87,27,1.4,178),
                                 (.21,.67,36,2.0,236))
    ]


def power_curves():
    return [stroke([(8,53),(55,53)],.8,123),stroke([(24,8),(24,56)],.8,123)]+[
        line(lambda x: (8+47*(x+2)/6,53-43*(1+erf((x-cut)/sqrt(2)))/2),-2,4,
             width=1.65,alpha=a) for cut,a in ((.65,236),(1.2,175),(1.75,132))
    ]


def contraction_cobweb():
    f=lambda x:.65*cos(x)
    def p(x,y): return 9+48*x/1.05,54-44*y/1.05
    result=[stroke([p(0,0),p(1.05,1.05)],1,130),
            line(lambda x:p(x,f(x)),0,1.05,width=1.8)]
    x=1.02
    path=[p(x,0)]
    for _ in range(9):
        y=f(x)
        path.extend((p(x,y),p(y,y)))
        x=y
    return result+[stroke(path,1.3,201)]


def compact_spectrum():
    result=axes(vertical=32)
    for n in range(1,26):
        z=exp(1j*1.25*n)/n**.82
        x,y=32+29*z.real,32-32*z.imag
        result.append(stroke([(x-.35,y),(x+.35,y)],max(1.05,2.9-n*.055),235-n*3))
    return result


def ellipse_evolute():
    a,b=24,15
    return [line(lambda t: (32+a*cos(t),32+b*sin(t)),width=1.35,alpha=157),
            line(lambda t: (32+(a*a-b*b)/a*cos(t)**3,32-(a*a-b*b)/b*sin(t)**3),
                 width=1.9)] + [
        stroke([(32+a*cos(t),32+b*sin(t)),(32+(a*a-b*b)/a*cos(t)**3,32-(a*a-b*b)/b*sin(t)**3)],
               .72,106) for t in samples(6,.23,tau+.23)
    ]


def gauss_saddle():
    # Unit normals of z=(x²-y²)/2.
    def point(u,v):
        x,y,z=-u,v,1
        scale=sqrt(x*x+y*y+z*z)
        return 32+22*(x+.35*y)/scale,50-30*(z+.6*y)/scale
    return [line(lambda t:point(s,t),-1.1,1.1,54,width=1.35,alpha=210)
            for s in (-1,-.5,0,.5,1)]+[
        line(lambda t:point(t,s),-1.1,1.1,54,width=1.15,alpha=156)
        for s in (-1,-.5,0,.5,1)
    ]


def runge_interpolation():
    f=lambda x:1/(1+25*x*x)
    result=[line(lambda x:(32+24*x,53-38*f(x)),-1,1,width=2.0)]
    for nodes,alpha in ((list(samples(10,-1,1)),158),
                        ([cos(t) for t in samples(10,0,pi)],210)):
        weights=[]
        for i,x in enumerate(nodes):
            product=1
            for j,y in enumerate(nodes):
                if i!=j: product*=x-y
            weights.append(1/product)
        def value(x):
            for node in nodes:
                if abs(node-x)<1e-9: return f(node)
            terms=[w/(x-y) for w,y in zip(weights,nodes)]
            return sum(a*f(y) for a,y in zip(terms,nodes))/sum(terms)
        points=[]
        for x in samples(175,-1,1):
            y=53-38*value(x)
            if 6<=y<=60:
                points.append((32+24*x,y))
            else:
                if len(points)>1: result.append(stroke(points,1.35,alpha))
                points=[]
        if len(points)>1: result.append(stroke(points,1.35,alpha))
    return result


def finite_element_hat():
    def point(u,v,w=0):
        return 32+11*(u-v),39+6*(u+v)-24*w
    result=[]
    for u in (-1,0,1):
        result.append(stroke([point(u,-1),point(u,1)],1,121))
        result.append(stroke([point(-1,u),point(1,u)],1,121))
    for u,v in ((-1,0),(-1,-1),(0,-1),(1,0),(1,1),(0,1)):
        result.append(stroke([point(u,v),point(0,0,1)],1.8))
    return result


def lorenz_wings():
    x,y,z=.4,1.1,22
    points=[]
    for i in range(3500):
        dx,dy,dz=10*(y-x),x*(28-z)-y,x*y-8*z/3
        x,y,z=x+.006*dx,y+.006*dy,z+.006*dz
        if i>150 and i%3==0:
            points.append((32+1.21*x,57-1.05*z))
    return [stroke(points[:len(points)//2],.9,146),
            stroke(points[len(points)//2:],1.12,220)]


def hopf_bifurcation():
    result=[]
    for radius, alpha in ((.19,146),(1.22,210)):
        r=radius
        points=[]
        for t in samples(185,0,2.1*tau):
            r += .032*(r-r**3)
            points.append((32+18*r*cos(t),32+18*r*sin(t)))
        result.append(stroke(points,1.45,alpha))
    result.append(line(lambda t:(32+18*cos(t),32+18*sin(t)),width=1.3,alpha=177))
    return result


def observability_strips():
    result=[]
    x,y=35,33
    for angle,alpha in ((.15,220),(.95,187),(1.7,163)):
        a,b=cos(angle),sin(angle)
        for offset in (-1.7,1.7):
            result.append(stroke([(x-24*a-offset*b,y-24*b+offset*a),(x+24*a-offset*b,y+24*b+offset*a)],
                                 1.05,alpha))
    result.append(stroke([(34.5,33),(35.5,33)],2.3,236))
    return result


def lqr_trajectories():
    root=sqrt(3)
    def project(x,y):
        return 32+14*x,32-10*y
    def level(t, scale):
        y = scale * sin(t) / sqrt(2 / root)
        x = scale * cos(t) / sqrt(root) - y / root
        return project(x, y)
    result=[]
    for scale,a in ((.6,134),(1.1,159),(1.65,192)):
        result.append(line(lambda t: level(t, scale), width=1.2, alpha=a))
    field=lambda x,y: (y,-x-root*y)
    for initial in ((1.37,.3),(1.04,-1.22),(-1.33,.8)):
        result.append(stroke(orbit(field,initial,165,.036,project),1.75,222))
    return result


def harmonic_mean():
    result=[]
    # A real harmonic cubic, sampled on concentric circles as a lifted graph.
    def p(r,t):
        x,y=r*cos(t),r*sin(t)
        return 32+22*x,34+10*y-15*(x*x*x-3*x*y*y)
    for r in (.33,.65,1):
        result.append(line(lambda t:p(r,t),width=1.55,alpha=232))
    for t in samples(6,0,5*tau/6):
        result.append(line(lambda r:p(r,t),0,1,27,width=1.05,alpha=145))
    return result


def waves_split():
    def pulse(x):
        return cos(x*pi/2)**2 if abs(x)<=1 else 0
    result=[]
    for j,t in enumerate((0,.72,1.36)):
        y=15+16*j
        result.append(stroke([(7,y),(57,y)],.7,93))
        result.append(line(lambda x:(32+8*x,y-9*(pulse(x-t)+pulse(x+t))/2),
                           -3.06,3.06,count=125,width=1.55,alpha=220))
    return result


def conjugate_gradient():
    turn=.40
    def p(x,y):
        return 32+16*(x*cos(turn)-y*sin(turn)),32+16*(x*sin(turn)+y*cos(turn))
    result=[line(lambda t:p(r*cos(t),r*sin(t)/2),width=1.05,alpha=142) for r in (.42,.86,1.27,1.55)]
    x,y=1.24,.57
    a=(x*x+16*y*y)/(x*x+64*y*y)
    second=(x-a*x,y-4*a*y)
    return result+[stroke([p(x,y),p(*second),p(0,0)],1.95)]


def soft_threshold():
    result=axes(vertical=32)
    result.append(stroke([(9,55),(55,9)],.95,113))
    for cutoff,alpha in ((.33,175),(.66,236)):
        result.append(line(lambda x:(32+19*x,32-19*(max(x-cutoff,0)+min(x+cutoff,0))),
                           -1.21,1.21,120,width=1.8,alpha=alpha))
    return result


def orthogonal_energy():
    coefficients = (1, .74, .51, .42, .32, .24, .18)
    baseline = 42
    result = [stroke([(7, baseline), (57, baseline)], .7, 102)]
    staircase = [(8, baseline)]
    partial_energy = 0
    for index, coefficient in enumerate(coefficients, 1):
        x = 8 + 7 * index
        staircase.append((x, baseline - 15 * partial_energy))
        partial_energy += coefficient**2
        staircase.append((x, baseline - 15 * partial_energy))
        result.append(stroke([(x, baseline), (x, baseline + 15*coefficient)], 1.2, 162))
    return result + [stroke(staircase, 1.8, 232)]


def green_kernel():
    def point(u,v):
        return 32+21*(u-v),40+9*(u+v-1)-26*min(u,v)
    return [line(lambda t:point(s,t),0,1,32,width=1.35,alpha=201)
            for s in (0,.25,.5,.75,1)]+[
        line(lambda t:point(t,s),0,1,32,width=1.35,alpha=170)
        for s in (0,.25,.5,.75,1)
    ]+[line(lambda t:point(t,t),0,1,32,width=1.9)]


def attention_peaks():
    logits=lambda q: (real_exp(-3.1*(q+.56)**2),real_exp(-3.1*(q-.58)**2),.37)
    result=axes(horizontal=52)
    for key,alpha in ((0,236),(1,194),(2,131)):
        result.append(line(lambda q:(32+19*q,52-43*logits(q)[key]/sum(logits(q))),-1.27,1.27,
                           130,width=1.65,alpha=alpha))
    return result


def convolution_shift():
    result=[]
    for row, shift in enumerate((-.57,.52)):
        y=20+24*row
        result.append(stroke([(7,y),(57,y)],.8,110))
        result.append(stroke([(32+15*shift,y),(32+15*shift,y-13)],1.1,147))
        result.append(line(lambda x:(32+15*x,y-12*real_exp(-5*(x-shift)**2)),
                           -1.6,1.6,105,width=1.75,alpha=229))
    return result


DEEP_FIGURES = {
    "loufenxi": (("逐点极限的薄层", "xⁿ 在 [0,1) 逐点趋零，在 x=1 恒等于 1。曲线的爬升挤向右端。", pointwise_wall),
                 ("泰勒截断的边界", "展开 1/(1+x²) 时，截断多项式在 |x|<1 内逐步贴合，跨过边界后误差随阶数放大。", taylor_radius)),
    "shufen": (("路径极限分叉", "沿不同斜率靠近原点，xy/(x²+y²) 的值停在不同高度。", path_limits),
               ("绕孔的环流", "旋度为零的旋转场，在围住缺口的闭合曲线上仍有环流。", punctured_circulation)),
    "xiehuimin": (("积分量藏进窄峰", "峰宽缩小、峰高增加，逐点极限为零却留下固定的积分量。", escaping_integral),
                  ("隐函数的折返", "把三次关系反过来解，曲线在两个折点处失去局部的单值分支。", implicit_fold)),
    "gaodai": (("稳定矩阵的暂态放大", "特征值为 −1 和 −2，单位圆在整体收缩前仍会沿某个方向被拉长。", transient_amplification),
              ("重根前后的根轨迹", "三次多项式跨过重根时，一对根由实轴分离为共轭复根。", cubic_collision)),
    "gaodai_fudao": (("剪切保持的面积", "改变同一个正方形的斜度，行列式仍给出相同面积。", area_and_shear),
                    ("Gram 行列式趋于零", "两列向量逐渐平行时，张成的平行四边形被压成一条线。", gram_area)),
    "changwei": (("晚一点出发的解", "对 y′=2√y 和初值 y(0)=0，解可以在零处停留任意久，再沿抛物线离开。", delayed_solutions),
                 ("双势阱的分离曲线", "临界能量把两侧单独的闭轨，与能穿过两个势阱的轨道分开。", duffing_separatrix)),
    "choudai": (("二元域里的法诺平面", "七个非零向量构成七点模型，每条线对应三个相加为零的向量。", fano_plane),
                ("二次剩余画出的佩利图", "模 13 的差是非零平方时连边，有限域的运算变成旋转对称的网。", paley_residues)),
    "fubian": (("立方映射下的调和网", "把两组垂直网线拉回到立方根的三个分支，网格在原点周围分成三组。", cubic_harmonic_grid),
               ("对数的螺旋楼梯", "围绕原点一圈，连续延拓的对数虚部升高一个完整周期。", logarithm_sheet)),
    "gailv": (("特征函数在原点附近叠合", "标准化的对称随机游走，其特征函数逐渐贴近高斯曲线。", characteristic_limit),
              ("条件正态的切片", "固定横坐标后，截面的中心顺着斜线移动，散布宽度保持相同。", conditional_gaussian)),
    "shibian": (("打字机序列", "二进区间的示性函数从左到右扫过 [0,1)。区间越切越细，每个点仍反复取到 0 和 1。", typewriter_sequence),
                 ("快振荡的弱消失", "正弦波保持原有振幅，频率越高，与固定测试函数相乘后的积分越接近零。", weak_oscillations)),
    "tuopu": (("圆上的提升路径", "圆周上看似反复的绕行，提升到覆盖空间后沿螺线不断向前。", universal_cover),
              ("公共边怎样抵消", "两个同向放置的三角形相加，公共边的两个诱导方向正好相反。", boundary_cancellation)),
    "tongji": (("先验、似然与后验的收缩", "正态先验和正态似然合在一起，后验中心靠向先验且分布变窄。", bayesian_update),
               ("阈值换来怎样的功效", "用更严格的判定阈值，零假设下更少误报，同一效应也更难检出。", power_curves)),
    "fanhan": (("压缩映射的蛛网", "竖线读取 0.65cos(x)，横线把这个值送回输入轴。每个折角对应一次迭代，交点满足 x=0.65cos(x)。", contraction_cobweb),
               ("谱点的累积方向", "相邻谱点的辐角增加 1.25 弧度，而模长按 n⁻⁰·⁸² 递减。原点是这列离散谱点的唯一聚点。", compact_spectrum)),
    "weifenjihe": (("椭圆曲率中心的尖点", "光滑椭圆的曲率中心连成另一条曲线，在轴端对应处形成尖点。", ellipse_evolute),
                    ("鞍面的高斯映射", "把曲面各点的单位法向量搬到球面，原来的参数网在球面上重新分布。", gauss_saddle)),
    "NumericalDE": (("等距插值怎样失控", "同样的次数，等距节点和切比雪夫节点给出不同的端点振荡。", runge_interpolation),
                     ("有限元节点的帽函数", "一个节点取一，邻点取零，在各三角形内线性延伸成分片曲面。", finite_element_hat)),
    "feixianxing": (("洛伦兹轨道的双翼", "一条确定的轨线在两个区域之间来回切换，长期描出两片翼状结构。", lorenz_wings),
                    ("极限环如何吸引两侧", "径向速度在临界半径两边变号，内轨外扩，外轨内收。", hopf_bifurcation)),
    "kongzhi": (("多次观测交成一个状态", "每次标量读数把状态限制在一条带内，独立方向的读数逐步收紧交集。", observability_strips),
                ("调节器穿过代价等高线", "二次代价画成椭圆，双积分器的闭环轨迹穿过这些层级朝原点移动。", lqr_trajectories)),
    "shuwuli": (("调和函数在圆周上的平衡", "高低起伏分散在每个圆周上，平均值却回到中心。", harmonic_mean),
                ("波峰向两边分开", "零初速度时，初始形状拆成一对相反方向传播的半幅波。", waves_split)),
    "youhua": (("共轭方向穿过椭圆等高线", "在二维二次型上，正确选择第二个共轭方向可以在两步内到达极小点。", conjugate_gradient),
                ("近端映射留下零平台", "软阈值把一段输入压到零，两端同时保留平移后的线性分支。", soft_threshold)),
    "xushengzhi": (("正交分量怎样累计能量", "把每个分量的平方逐项相加，得到截断展开所保留的总能量。", orthogonal_energy),
                    ("积分算子的折脊核", "核函数 min(x,t) 沿主对角线改变表达式，两个平面在折脊处相接。", green_kernel)),
    "nndl": (("注意力在两个位置之间转移", "查询沿一条线移动时，归一化权重从一个键转移到另一个键。", attention_peaks),
             ("卷积跟着输入一起移动", "同一卷积核处理两个平移的脉冲，输出形状随输入作相同平移。", convolution_shift)),
}
