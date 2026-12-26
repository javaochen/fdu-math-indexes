"""The two geometric studies for each book's homepage and the shared atlas."""

from cmath import exp, sqrt as complex_sqrt
from math import comb, cos, erf, exp as real_exp, log, pi, sin, sqrt, tau
from random import Random

from fog_book_motifs import samples, stroke


def line(point, start=0, end=tau, count=110, width=1.8, alpha=236):
    return stroke([point(t) for t in samples(count, start, end)], width, alpha)


def axes(*, horizontal=32, vertical=None):
    result = [stroke([(6, horizontal), (58, horizontal)], .65, 110)]
    if vertical is not None:
        result.append(stroke([(vertical, 8), (vertical, 56)], .65, 110))
    return result


def fejer_means():
    def square_wave(t, averaged):
        return sum(sin(k*t)/k * (1-k/14 if averaged else 1) for k in range(1, 14, 2))*4/pi
    return axes() + [line(lambda t: (32+7.5*t, 32-15*square_wave(t, mean)), -pi, pi,
                          width=1.4 if not mean else 2.1, alpha=142 if not mean else 236)
                     for mean in (False, True)]


def bernstein_corner():
    def approximation(n, x):
        return sum(comb(n,k)*x**k*(1-x)**(n-k)*abs(2*k/n-1) for k in range(n+1))
    return [stroke([(7, 11), (32, 52), (57, 11)], 1, 127)] + [
        line(lambda x: (7+50*x, 52-41*approximation(n, x)), 0, 1, width=width)
        for n,width in ((4,1.45),(12,2.05))
    ]


def boundary_layer():
    return axes(horizontal=52) + [
        line(lambda x: (8+48*x, 52-71*n*x/(1+(n*x)**2)), 0, 1, 190, width=1.75, alpha=alpha)
        for n,alpha in ((2,146),(5,188),(12,236))
    ]


def cornu_spiral():
    total = 0j
    points = [total]
    for t in samples(420, .004, 5.2):
        total += exp(1j*t*t*.5)*.01237
        points.append(total)
    z = [-p for p in points[:0:-1]] + points
    return [stroke([(32+17*p.real,32-17*p.imag) for p in z], 1.85)]


def takagi_scales():
    def height(x, levels):
        return sum(abs(2**k*x-round(2**k*x))/2**k for k in range(levels))
    return [line(lambda x: (7+50*x, 53-62*height(x, levels)), 0, 1, 256,
                 width=width, alpha=alpha)
            for levels,width,alpha in ((1,.9,125),(3,1.35,170),(6,1.8,236))]


def tangent_envelope():
    result = [line(lambda x: (32+16*x, 51-16*x*x), -1.5, 1.5, width=2.0)]
    for a in (-1.05, -.65, -.25, .25, .65, 1.05):
        t = max(-1.5, a-.7)
        s = min(1.5, a+.7)
        result.append(stroke([(32+16*x, 51-16*(2*a*x-a*a)) for x in (t,s)], 1.15, 139))
    return result


def jordan_shear():
    return axes() + [line(lambda t: (32+13*(cos(t)+a*sin(t)), 32+15*sin(t)),
                          width=1.65, alpha=alpha)
                     for a,alpha in ((-.9,135),(0,176),(1.24,236))]


def singular_axes():
    a = -.52
    result = [line(lambda t: (27+15*cos(t), 34+15*sin(t)), width=1.2, alpha=122),
              line(lambda t: (32+25*cos(t)*cos(a)-10*sin(t)*sin(a),
                              32+25*cos(t)*sin(a)+10*sin(t)*cos(a)), width=2)]
    for l,t in ((25,a),(10,a+pi/2)):
        result.append(stroke([(32-l*cos(t),32-l*sin(t)),(32+l*cos(t),32+l*sin(t))],1.3,168))
    return result


def conic_pencil():
    result = []
    for t,alpha in ((-.60,174),(.20,236),(.75,149)):
        bound = sqrt(.45 / -t) if t < 0 else 1.1
        for sign in (-1,1):
            result.append(line(lambda y: (32+sign*17*sqrt(max(0,.45+t*y*y)),32+19*y),
                               -bound,bound,width=1.5,alpha=alpha))
    return result


def oblique_projection():
    result = [stroke([(8, 49),(57, 27)],2,215)]
    for j in range(6):
        x=11+7*j
        y=49-.45*(x-8)
        result.append(stroke([(x+8,12+2*j),(x,y)],1.4,156))
    result.append(line(lambda t:(34+19*cos(t),24+7*sin(t)),width=1.6,alpha=186))
    return result


def orbit(field, initial, steps, dt, project):
    x,y=initial
    result=[]
    for _ in range(steps):
        result.append(project(x,y))
        a,b=field(x,y)
        c,d=field(x+dt*a/2,y+dt*b/2)
        x,y=x+dt*c,y+dt*d
    return result


def van_der_pol():
    field=lambda x,y:(y,.95*(1-x*x)*y-x)
    return [stroke(orbit(field, initial, steps, .031, lambda x,y:(32+9*x,32-6.6*y)), width, alpha)
            for initial,steps,width,alpha in (((.28,.12),285,1.25,150),((2.7,0),263,1.4,171),
                                               ((2.01,.00),228,1.9,232))]


def volterra_orbits():
    field=lambda x,y:(x*(1-y),y*(x-1))
    return [stroke(orbit(field,(x,1),240,.033,lambda x,y:(11+15*x,51-15*y)),1.65,alpha)
            for x,alpha in ((1.36,149),(1.71,190),(2.44,236))]


def dihedral_orbits():
    a=[(32+23*cos(t),32+23*sin(t)) for t in samples(6,.18,tau+.18)][:-1]
    b=[(32+14*cos(-t),32+14*sin(-t)) for t in samples(6,.18,tau+.18)][:-1]
    return [stroke(a+[a[0]],1.7),stroke(b+[b[0]],1.45,183)] + [
        stroke([p,q],1.05,135) for p,q in zip(a,b)
    ]


def modular_cardioid():
    p=[(32+22*cos(t),32+22*sin(t)) for t in samples(35)][:-1]
    return [stroke(p+[p[0]],1.25,164)] + [
        stroke([p[i],p[2*i%len(p)]],.79,150+(i%3)*20) for i in range(len(p))
    ]


def blaschke_levels():
    def point(w):
        z=(w+.40+.09j)/(1+(.40-.09j)*w)
        return 32+23*z.real,32-23*z.imag
    return [line(lambda t:point(r*exp(1j*t)),width=1.75,alpha=alpha)
            for r,alpha in ((.29,210),(.54,193),(.78,224),(1,158))] + [
        line(lambda r:point(r*exp(1j*t)),0,1,34,width=.85,alpha=113) for t in samples(6,0,5*tau/6)
    ]


def square_root_sheets():
    def p(r,t):
        return 32+21*r*r*cos(2*t), 32+10*r*r*sin(2*t)-12*r*cos(t)
    return [line(lambda t:p(r,t),width=1.4,alpha=alpha) for r,alpha in ((.39,150),(.68,194),(1,236))] + [
        line(lambda r:p(r,t),0,1,24,width=.95,alpha=131) for t in samples(8,0,7*tau/8)
    ]


def reflected_walk():
    values=[0,.36,-.08,.43,.59,.88,.76,1,1.24,.98,1.28,1.63,1.41,1.75,1.58,1.87]
    first=values.index(1)
    walk=[(8+48*i/(len(values)-1),49-20*y) for i,y in enumerate(values)]
    mirror=[(8+48*i/(len(values)-1),49-20*(2-y)) for i,y in enumerate(values) if i>=first]
    return [stroke([(7,29),(57,29)],.8,132),stroke(walk,1.85),stroke(mirror,1.5,166)]


def branching_process():
    levels=([32],[21,44],[14,25,39,51],[9,17,32,41,49,56])
    parents=((0,0),(0,0,1,1),(0,0,2,2,3,3))
    result=[]
    for generation,row in enumerate(levels[1:]):
        for child,x in enumerate(row):
            p=levels[generation][parents[generation][child]]
            result.append(stroke([(p,10+13*generation),(x,23+13*generation)],1.8,236-17*generation))
    return result


def cantor_staircase():
    points=[(0,0),(1,1)]
    for _ in range(4):
        points=[(x/3,y/2) for x,y in points]+[(2/3+x/3,.5+y/2) for x,y in points]
    return axes(horizontal=52,vertical=8)+[stroke([(8+48*x,52-41*y) for x,y in points],1.9)]


def layer_cake():
    def f(x):
        return 9+34*sin(pi*x)**2*(.88+.12*cos(3*pi*x))
    result=[line(lambda x:(7+50*x,55-f(x)),0,1,width=1.9)]
    for h in (10,16,22,28,34):
        inside=[x for x in samples(100,0,1) if f(x)>=h]
        if inside: result.append(stroke([(7+50*inside[0],55-h),(7+50*inside[-1],55-h)],1.3,158))
    return result


def torus_winding():
    def point(u,v):
        r=16+5*cos(v)
        return 32+r*cos(u),32+.62*r*sin(u)-5*sin(v)
    return [line(lambda t:point(t,v),width=.9,alpha=103) for v in samples(5,0,4*tau/5)] + [
        line(lambda t:point(u,t),width=.9,alpha=103) for u in samples(7,0,6*tau/7)
    ]+[line(lambda t:point(3*t,2*t),count=220,width=1.9)]


def hopf_link():
    project=lambda x,y,z:(28+18*x+5*y,33+11*y-16*z)
    return [line(lambda t:project(cos(t),sin(t),0),width=2),
            line(lambda t:project(.95+.76*cos(t),0,.76*sin(t)),.13,tau-.13,width=1.8,alpha=177)]


def roc_curve():
    phi=lambda x:(1+erf(x/sqrt(2)))/2
    return [stroke([(8,53),(55,12)],1.05,139),stroke([(8,12),(8,53),(55,53)],.8,119)] + [
        line(lambda t:(8+47*phi(t),53-41*phi(t+d)),-3.5,3.5,width=width,alpha=alpha)
        for d,width,alpha in ((.9,1.35,139),(1.7,2.05,236))
    ]


def wilson_bands():
    def edge(p,n,side):
        z=1.96
        return (p+z*z/(2*n)+side*z*sqrt(p*(1-p)/n+z*z/(4*n*n)))/(1+z*z/n)
    return [stroke([(8,53),(55,12)],1.0,111)]+[
        line(lambda p:(8+47*p,53-41*edge(p,n,sign)),0,1,width=1.65,alpha=alpha)
        for n,alpha in ((14,236),(55,166)) for sign in (-1,1)
    ]


def volterra_integral():
    return axes() + [
        line(lambda x:(7+50*x,32-17*sin(2*tau*x)),0,1,width=1.35,alpha=147),
        line(lambda x:(7+50*x,41-13*(1-cos(2*tau*x))),0,1,width=1.9),
    ]


def polar_norms():
    def point(t,p):
        radius=22/(abs(cos(t))**p+abs(sin(t))**p)**(1/p)
        return 32+radius*cos(t),32+radius*sin(t)
    return [line(lambda t:point(t,p),width=width,alpha=alpha)
            for p,width,alpha in ((4,1.75,236),(4/3,1.55,153))]


def helicoid():
    def p(r,u):
        return 32+18*r*cos(u),32+6*r*sin(u)-4.0*u
    return [line(lambda u:p(r,u),-tau*.58,tau*.58,width=1.7 if abs(r)==1 else 1.15,alpha=213 if abs(r)==1 else 144)
            for r in (-1,-.55,0,.55,1)]+[
        stroke([p(-1,u),p(1,u)],1.15,174) for u in samples(9,-tau*.58,tau*.58)
    ]


def torus_curvature():
    def p(u,v):
        r=16+5.6*cos(v)
        return 32+r*cos(u),32+.57*r*sin(u)-5.6*sin(v)
    return [line(lambda t:p(t,v),width=1.7 if v in (0,pi) else 1.1,
                 alpha=236 if v==0 else 150 if v==pi else 119)
            for v in (0,pi/2,pi,3*pi/2)]+[line(lambda t:p(u,t),width=1.05,alpha=148)
                                         for u in samples(8,0,7*tau/8)]


def chebyshev_nodes():
    yield line(lambda t:(32+22*cos(t),40-25*sin(t)),0,pi,width=1.25,alpha=165)
    for i in range(9):
        t=i*pi/8
        x=32+22*cos(t)
        yield stroke([(x,40-25*sin(t)),(x,48)],.94,135)
        yield stroke([(x-.5,48),(x+.5,48)],2.1)
    yield stroke([(8,48),(56,48)],1.3,168)


def difference_gain():
    yield line(lambda t:(32+22*cos(t),32+22*sin(t)),width=1.15,alpha=125)
    for c,alpha in ((.3,170),(.55,236),(.8,157)):
        yield line(lambda t:(32+22*(1-c+c*cos(t)),32-22*c*sin(t)),width=1.55,alpha=alpha)


def dyn_points(points, alpha=175, width=.85):
    return [stroke([(x,y),(x+.23,y+.13)],width,alpha) for x,y in sorted(points)]


def standard_map():
    points=set()
    for i in range(11):
        q,p=tau*(i+.31)/11,.13+.47*i
        for _ in range(155):
            p=(p+.92*sin(q))%tau
            q=(q+p)%tau
            points.add((round(8+48*q/tau,1),round(8+48*p/tau,1)))
    return dyn_points(points,178,.7)


def logistic_bifurcation():
    points=set()
    for i,r in enumerate(samples(142,2.8,4)):
        x=.483
        for j in range(140):
            x=r*x*(1-x)
            if j>=96:
                points.add((round(7+50*i/142,1),round(55-49*x,1)))
    return dyn_points(points,156,.81)


def root_locus():
    def root(z,sign):
        return -1+(-z+sign*complex_sqrt(4-3*z*z))/2
    result=axes(horizontal=32)
    result.append(stroke([(7,32),(33,32)],1.65,169))
    for sign in (-1,1):
        result.append(line(lambda z:(40+12*root(z,sign).real,32-13*root(z,sign).imag),
                           -1,-2.5,width=1.9))
    return result


def reachability_ellipses():
    result=[]
    for time,alpha in ((.6,138),(1.02,182),(1.5,236)):
        a=sqrt(time**3/3)
        b=(time**2/2)/a
        c=sqrt(time-b*b)
        result.append(line(lambda t:(32+17*a*cos(t),32-17*(b*cos(t)+c*sin(t))),width=1.65,alpha=alpha))
    return result


def rarefaction_fan():
    result=[stroke([(32,53),(32,11)],.95,110)]
    for i in range(-4,5):
        result.append(stroke([(32,53),(32+5*i,11)],1.5,214-13*abs(i)))
    for x in (7,13,51,57):
        result.append(stroke([(x,53),(max(3,min(61,x+8*(1 if x>32 else -1))),11)],.9,105))
    return result


def heat_images():
    def kernel(x,time):
        return (real_exp(-(x-.46)**2/time)-real_exp(-(x+.46)**2/time))/sqrt(time)
    return axes(horizontal=52,vertical=8)+[
        line(lambda x:(8+47*x/1.5,52-10*kernel(x,t)),0,1.5,100,width=1.65,alpha=alpha)
        for t,alpha in ((.08,236),(.22,180),(.46,138))
    ]


def logsum_envelope():
    from math import log
    return [stroke([(7,13),(32,49),(57,13)],1.05,109)]+[
        line(lambda x:(32+18*x,49-26*(log(real_exp(k*x)+real_exp(-k*x))/k)), -1.4,1.4,
             width=1.8,alpha=alpha) for k,alpha in ((1.5,151),(3,184),(8,236))
    ]


def sparse_tangency():
    diamond=[(32,16),(48,32),(32,48),(16,32),(32,16)]
    result=[stroke(diamond,1.95),stroke([(32,16),(32,48)],.7,99)]
    for r,alpha in ((.72,127),(1,236),(1.25,163)):
        result.append(line(lambda t:(55-7*r*cos(t),32+12*r*sin(t)),
                           width=1.5,alpha=alpha))
    return result


def poisson_boundary():
    return axes(horizontal=53)+[
        line(lambda t:(32+8*t,53-5*(1-r*r)/(1-2*r*cos(t)+r*r)),-pi,pi,160,width=1.7,alpha=alpha)
        for r,alpha in ((.36,143),(.62,190),(.77,236))
    ]


def alternating_projections():
    basis=(cos(.57),sin(.57))
    p=(21.,-17.)
    path=[(32+p[0],32-p[1])]
    for step in range(10):
        if step%2:
            dot=p[0]*basis[0]+p[1]*basis[1]
            p=dot*basis[0],dot*basis[1]
        else:
            p=p[0],0.
        path.append((32+p[0],32-p[1]))
    return [stroke([(7,32),(57,32)],1.25,139),
            stroke([(32-25*basis[0],32+25*basis[1]),(32+25*basis[0],32-25*basis[1])],1.25,139),
            stroke(path,1.95)]


def softmax_regions():
    result=[]
    for angle in samples(2,0,2*tau/3):
        c,s=cos(angle),sin(angle)
        for level,alpha in ((.5,234),(.72,148)):
            points=[]
            for y in samples(54,-1.42,1.42):
                x=2/3*log(level/(1-level)*(real_exp(sqrt(3)*y/2)+real_exp(-sqrt(3)*y/2)))
                points.append((32+14*(c*x-s*y),32+14*(s*x+c*y)))
            result.append(stroke(points,1.55,alpha))
    return result


def residual_flow():
    def warp(x,y):
        return 32+16*(x+.22*sin(4*y)),32+16*(y+.28*sin(3*x))
    return [line(lambda t:warp(s,t),-1.2,1.2,48,width=1.25,alpha=198)
            for s in (-1,-.5,0,.5,1)]+[
        line(lambda t:warp(t,s),-1.2,1.2,48,width=1.35,alpha=222)
        for s in (-1,-.5,0,.5,1)
    ]


HOME_FIGURES = {
    "loufenxi": (("傅里叶平均怎样抹平跳跃", "部分和在跳点附近振荡，Fejér 平均把过渡变得平缓。", fejer_means),
                 ("伯恩斯坦多项式逼近折角", "提高次数后，圆滑的多项式逐渐贴近绝对值函数。", bernstein_corner)),
    "shufen": (("随尺度移动的峰", "函数列的峰向零靠近，峰高在图中保持可见。", boundary_layer),
               ("振荡积分的科尔纽螺线", "把余弦与正弦的振荡积分作坐标，两端各自卷入一个极限点。", cornu_spiral)),
    "xiehuimin": (("折线的逐级叠加", "每加一级三角波，就在已有折线上刻出更细的起伏。", takagi_scales),
                  ("切线族的包络", "切点沿抛物线移动，一族直线描出同一条曲线。", tangent_envelope)),
    "gaodai": (("若尔当块的剪切流", "圆沿不变方向被剪切，行列式为一，面积随之保持。", jordan_shear),
              ("单位圆的奇异方向", "线性映射把单位圆送成椭圆，长短轴显示伸缩最明显的方向。", singular_axes)),
    "gaodai_fudao": (("二次型的一族水平集", "改变平方项的系数，水平集在椭圆与双曲线之间过渡。", conic_pencil),
                    ("斜投影的平行纤维", "沿同一方向投影，来自同一条平行线的点落到同一个像点。", oblique_projection)),
    "changwei": (("范德波尔振子的极限环", "从环内和环外出发的轨线逐渐靠近同一个周期轨道。", van_der_pol),
                 ("捕食者与猎物的闭轨", "改变初始种群会改变轨道大小，两类种群仍沿环交替变化。", volterra_orbits)),
    "choudai": (("二面体群的两层轨道", "旋转在各层内连接顶点，反射把两层的对应顶点连起来。", dihedral_orbits),
                ("模乘在圆上画出心形", "将编号为 k 的点与编号为 2k 的点相连，弦族勾出弯曲的包络。", modular_cardioid)),
    "fubian": (("圆盘自同构的等模线", "同心圆经分式线性变换后移向一侧，单位圆保持原位。", blaschke_levels),
               ("平方根的两片曲面", "沿底面绕原点一圈，连续选取的平方根落到另一片。", square_root_sheets)),
    "gailv": (("随机游走的反射原理", "路径第一次到达界线后，把后续一段沿界线反射。", reflected_walk),
              ("分枝过程的一棵族谱", "同代的个体可以留下不同数量的后代，局部灭绝与继续分枝同时发生。", branching_process)),
    "shibian": (("康托阶梯", "删去区间对应平台，增量集中在逐级留下的细区间。", cantor_staircase),
                 ("按高度切分积分", "对非负函数逐层取超水平集，曲线下的面积被拆成水平切片。", layer_cake)),
    "tuopu": (("环面上的 (3,2) 绕行", "路径沿环面的两个基本方向分别绕行三次和两次。", torus_winding),
              ("霍普夫链环", "两个圆相互套住，其中一个圆穿过另一个圆所围的圆片。", hopf_link)),
    "tongji": (("阈值扫出的 ROC 曲线", "移动判定阈值，比较两组分离程度下真阳性率与假阳性率的关系。", roc_curve),
               ("Wilson 区间随样本量变化", "同一观测比例下，样本量增加会收窄区间带。", wilson_bands)),
    "fanhan": (("Volterra 积分算子的一个切面", "两条曲线各用自己的零线。输入 sin(4πx) 积分后与 1−cos(4πx) 成比例，起点和终点同为零。", volterra_integral),
               ("互为极集的范数球", "两条边界分别为 ℓ⁴ 和 ℓ⁴⁄³ 的单位球。它们在坐标轴上交于同样的四个点，沿对角线方向一个鼓出、一个收进。", polar_norms)),
    "weifenjihe": (("旋成的螺面", "直线一边旋转一边沿轴移动，网格显出这张直纹曲面的螺旋形。", helicoid),
                    ("环面曲率的内外分区", "内侧和外侧分别形成负、正高斯曲率区域，过渡沿两条平行圈。", torus_curvature)),
    "NumericalDE": (("切比雪夫–洛巴托节点", "把半圆上的等角点投到直径，插值节点便自然聚向区间两端。", chebyshev_nodes),
                    ("迎风差分的放大因子", "改变 CFL 数，放大因子的轨迹在复平面上画出不同的圆。", difference_gain)),
    "feixianxing": (("标准映射的相空间切片", "不同初值的迭代在同一相图里留下岛状轨道和散开的点。", standard_map),
                    ("倍周期分岔", "随参数变化，长期迭代值从单支分成多支并逐渐铺开。", logistic_bifurcation)),
    "kongzhi": (("三极点系统的根轨迹", "增益升高时，一对极点从实轴分离成共轭分支。", root_locus),
                ("双积分器的可达椭圆", "受相同能量约束时，延长控制时间会同时改变可达域的方向和大小。", reachability_ellipses)),
    "shuwuli": (("稀疏波的特征线扇", "从同一初始间断发出的特征线张开，填充中间的连续过渡。", rarefaction_fan),
                ("半轴热核的镜像", "以反号镜像抵消边界值，热峰扩散时仍在端点保持为零。", heat_images)),
    "youhua": (("尖角的对数和指数平滑", "改变温度参数，可让平滑曲线逐渐贴近绝对值的尖角。", logsum_envelope),
                ("稀疏约束的角点", "目标等高线与菱形约束相接，解沿坐标轴取得零分量。", sparse_tangency)),
    "xushengzhi": (("泊松核向边界聚集", "径向参数趋近一时，圆周上的权重越来越集中于一个方向。", poisson_boundary),
                    ("交替投影的折线路径", "轮流投影到两条子空间，折线逐步趋向它们的交点。", alternating_projections)),
    "nndl": (("三类的 Softmax 等置信线", "给定一类的概率阈值后，曲线沿着另外两类的竞争方向弯曲。", softmax_regions),
             ("残差位移扭动坐标网", "恒等映射加上随位置变化的位移，规则网格被折成流线。", residual_flow)),
}
