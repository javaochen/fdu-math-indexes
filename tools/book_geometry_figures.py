"""Further geometric illustrations, sampled from explicit mathematical models."""

from cmath import exp as cexp
from math import comb, cos, erf, exp, pi, sin, sqrt, tanh, tau

from book_home_figures import line, orbit, samples, stroke


def bernstein_weights():
    n = 8
    return [line(lambda t: (8+48*t, 54-37*comb(n,k)*t**k*(1-t)**(n-k)),
                 0, 1, width=1.35, alpha=160+8*k) for k in range(n+1)]


def radical_axes():
    circles = [(23,23,13),(40,27,16),(28,40,12)]
    result = [line(lambda t:(x+r*cos(t),y+r*sin(t)),width=1.5,alpha=192) for x,y,r in circles]
    for i,(x,y,r) in enumerate(circles):
        u,v,s = circles[i-1]
        dx,dy = u-x,v-y
        t = (dx*dx+dy*dy+r*r-s*s)/(2*(dx*dx+dy*dy))
        cx,cy = x+t*dx,y+t*dy
        length = 24/sqrt(dx*dx+dy*dy)
        result.append(stroke([(cx-length*dy,cy+length*dx),(cx+length*dy,cy-length*dx)],
                             1.2,176))
    return result


def secant_envelope():
    result = []
    for u in samples(12, -1.06, 1.06):
        result.append(line(lambda x: (32+20*x, 39-12*(2*u*x-u*u)),
                           -1.19, 1.19, 2, width=.8, alpha=114))
    result.append(line(lambda x: (32+20*x,39-12*x*x), -1.21, 1.21, width=2.1))
    return result


def singular_matrix_locus():
    result = [stroke([(6,32),(58,32)],.75,117),stroke([(32,6),(32,58)],.75,117)]
    for product,alpha in ((.3,131),(1,235),(1.65,159)):
        for sign in (-1,1):
            result.append(line(lambda t:(32+11*sign*t,32-11*sign*product/t),
                               product/2.2,2.2,width=1.55,alpha=alpha))
    return result


def projection_residual():
    result = [stroke([(10,44),(47,51),(57,33),(20,26),(10,44)], 1.4, 169)]
    for x,y in ((24,37),(36,40),(47,42)):
        result.extend((stroke([(x,y),(x-4,y-20)], 1.15, 155),
                       stroke([(x-4,y-20),(x-2,y-20)], 2),
                       stroke([(x+3,y+.6),(x+2,y-3),(x-1,y-3.6)], .85, 177)))
    return result


def phase_flow():
    result = []
    for u in (-1.7,-1.15,-.5,.5,1.15,1.7):
        for alpha,step in ((190,.026),(123,-.026)):
            points = orbit(lambda x,y:(y,x-x**3-.36*y), (u,0), 75, step,
                           lambda x,y:(32+12*x,32-12*y))
            result.append(stroke([(max(4,min(60,x)),max(4,min(60,y))) for x,y in points],
                                 1.25, alpha))
    return result


def pascal_residues():
    result = []
    for row in range(27):
        for col in range(row+1):
            residue = comb(row,col)%3
            if residue:
                x,y = 32+1.85*(col-row/2),7+1.85*row
                result.append(stroke([(x-.38,y),(x+.38,y)],1.2,118+59*residue))
    return result


def joukowski():
    def project(z):
        w = z + .74/z
        return 32+11*w.real,32-13*w.imag
    result = [line(lambda t: project(r*cexp(1j*t)), width=1.5, alpha=205)
              for r in (.9,1.12,1.38,1.66)]
    return result + [line(lambda r:project(r*cexp(1j*t)), .9, 1.66, 25,
                          width=.8,alpha=110) for t in tuple(samples(13))[:-1]]


def brownian_bridge_covariance():
    def p(s,t):
        return 32+22*(s-t), 39+14*(s+t-1)-80*(min(s,t)-s*t)
    levels = tuple(samples(9,0,1))
    return [line(lambda t:p(s,t),0,1,48,width=1.1,alpha=203) for s in levels] + [
        line(lambda s:p(s,t),0,1,48,width=1.1,alpha=148) for t in levels] + [
        line(lambda t:p(t,t),0,1,width=1.9)]


def cantor_distribution():
    result = []
    for n in (2,4,6):
        for j in range(2**n):
            x=sum(2*((j >> (n-k)) & 1)/3**k for k in range(1,n+1))
            y=7+2.5*n
            result.append(stroke([(8+48*x,y),(8+48*(x+3**-n),y)],1.2,150))
        points=[(8,54)]
        count=2**n
        for j in range(count):
            x=sum(2*((j >> (n-k)) & 1)/3**k for k in range(1,n+1))
            points.extend(((8+48*x,54-27*j/count),(8+48*(x+3**-n),54-27*(j+1)/count)))
        points.append((56,27))
        result.append(stroke(points,1.45,99+21*n))
    return result


def torus_identification():
    def p(u,v):
        r=18+5.5*cos(v)
        return 32+r*cos(u),32+.58*r*sin(u)-6*sin(v)
    return [line(lambda t:p(t,v),width=1.35,alpha=195) for v in (0,pi/2,pi,3*pi/2)] + [
        line(lambda t:p(u,t),width=.8,alpha=112) for u in tuple(samples(9))[:-1]] + [
        line(lambda t:p(t,3*t),width=1.75,alpha=226)]


def likelihood_sections():
    result = [stroke([(32,12),(32,53)],.8,101)]
    for level, alpha in ((.57,235),(.68,201),(.82,169),(.96,142)):
        right = []
        for z in samples(120,-.74,1.1):
            mu_squared = 2*exp(2*z)*(level-z)-1
            if mu_squared >= 0:
                right.append((32+13*sqrt(mu_squared),51-15*exp(z)))
        result.append(stroke(right+[(64-x,y) for x,y in reversed(right)]+right[:1],1.45,alpha))
    return result


def weak_unit_vectors():
    result = []
    for i in range(9):
        x=8+i*6
        result.append(stroke([(x,51),(x,13)], 1.45, 226-12*i))
        result.append(stroke([(x,51),(x,51-28/(i+1))],2.15,149))
    return result + [stroke([(7,51),(57,51)],.65,119),
        line(lambda t:(8+48*t,51-28/(1+8*t)),0,1,width=1.2,alpha=198)]


def helicoid_sections():
    def p(r,t):
        return 32+21*r*cos(t), 55-7.5*t+9*r*sin(t)
    return [line(lambda t:p(r,t),0,tau,width=1.25,alpha=175) for r in (-1,-.5,0,.5,1)] + [
        stroke([p(-1,t),p(1,t)],1.1,126) for t in samples(13)]


def stability_lobes():
    def p(z):
        return 48+26*z.real,32-19*z.imag
    return [
        line(lambda t:p(scale*(cexp(1j*t)-1)),width=1.6,alpha=alpha)
        for scale,alpha in ((.32,147),(.54,173),(.8,225))] + [
        stroke([(7,32),(57,32)],.75,108),stroke([(48,8),(48,56)],.75,108)]


def cobweb_doubling():
    f=lambda x:3.45*x*(1-x)
    p=lambda x,y:(8+48*x,56-48*y)
    result=[stroke([p(0,0),p(1,1)],1,123),
            line(lambda x:p(x,f(x)),0,1,width=1.45)]
    x=.15
    points=[p(x,0)]
    for _ in range(19):
        y=f(x)
        points.extend((p(x,y),p(y,y)))
        x=y
    return result+[stroke(points,1.05,182)]


def reachable_sets():
    result = []
    for n in (2,4,7):
        vectors = [(1.9*(j+.5),3) for j in range(n)]
        vertices = []
        for angle in samples(100):
            signs = [1 if cos(angle)*x+sin(angle)*y >= 0 else -1 for x,y in vectors]
            x = sum(sign*v[0] for sign,v in zip(signs,vectors))
            y = sum(sign*v[1] for sign,v in zip(signs,vectors))
            point = 32+.45*x+.43*y,32-.88*y
            if not vertices or vertices[-1] != point:
                vertices.append(point)
        result.append(stroke(vertices+[vertices[0]],1.55,135+14*n))
    return result


def heat_kernel_slices():
    return [line(lambda x:(32+16*x+4*i, 17+8*i-7*exp(-x*x/(4*t))/sqrt(t)),
                 -1.35,1.35,width=1.6,alpha=230-22*i)
            for i,t in enumerate((.18,.28,.43,.65,1.0))]


def barrier_path():
    result=[stroke([(15,49),(55,49)],1,143),stroke([(15,49),(15,10)],1,143)]
    for r in (.26,.52,.78,1.05):
        result.append(line(lambda t:(15+27*r*cos(t),49-27*r*sin(t)),0,pi/2,
                           width=1.25,alpha=153))
    result.append(line(lambda t:(15+38*t,49-30*sqrt(t)),0,1,width=1.9))
    return result


def mollified_corner():
    return [line(lambda x:(32+20*x,48-24*(x*erf(x/e)+e/sqrt(pi)*exp(-(x/e)**2))),
                 -1.16,1.16,width=1.45,alpha=alpha)
            for e,alpha in ((.1,230),(.3,170),(.62,132))] + [
        stroke([(9,20),(32,48),(55,20)],.85,125)]


def tanh_gradient():
    result = []
    for scale in (.6,1.0,1.9,3.2):
        result.append(line(lambda t:(32+20*t,17-9*tanh(scale*t)), -1.17,1.17,
                           width=1.4,alpha=156))
        result.append(line(lambda t:(32+20*t,54-7*scale*(1-tanh(scale*t)**2)), -1.17,1.17,
                           width=1.4,alpha=215))
    return result


def resolvent_poles():
    result = []
    for weight in (.12,.25,.48):
        for a,b in ((-.95,.70),(1.3,2.3)):
            result.append(line(lambda x:(21+14*x,34-11*weight/(1-x)),
                               a,b,width=1.45,alpha=205))
    return result + [stroke([(35,7),(35,57)],.8,120),stroke([(7,34),(57,34)],.8,120)]


def nystrom_nodes():
    result=[]
    for n,y in ((5,22),(11,49)):
        result.append(line(lambda t:(8+48*t,y-13*exp(-36*(t-.57)**2)),0,1,width=1.45))
        for t in samples(n,0,1):
            z=y-13*exp(-36*(t-.57)**2)
            result.append(stroke([(8+48*t,y),(8+48*t,z)],1.05,159))
            result.append(stroke([(7.55+48*t,z),(8.45+48*t,z)],2.1,213))
    return result


GEOMETRY_FIGURES = {
    "loufenxi": ("Bernstein 基函数的接力", "同次数各基函数的峰值依次移动。每条竖截线上，所有基函数的高度之和恒为一。", bernstein_weights),
    "shufen": ("三个圆的等幂轴相交", "每对圆的等幂点排成直线。三条两两比较得到的直线，竟在一点相交。", radical_axes),
    "xiehuimin": ("切线簇的上包络", "每一条切线都在抛物线下方，逐点取切线的上确界会恢复原曲线。", secant_envelope),
    "gaodai": ("奇异矩阵落在双曲线上", "对角线为 x、y、非对角元都为一的对称矩阵，沿 xy=1 失去可逆性。", singular_matrix_locus),
    "gaodai_fudao": ("投影残差与平面的直角", "三个投影点落在同一平面上，各自的残差沿共同法向。", projection_residual),
    "changwei": ("阻尼下的相平面", "沿位移轴上的不同初值积分，同一阻尼系统的前后向轨迹勾勒出两个势阱。", phase_flow),
    "choudai": ("Pascal 三角形里的两种余数", "把二项式系数按模三染色，能看见零系数留下的孔洞和两种非零余数。", pascal_residues),
    "fubian": ("两股坐标线的共形变形", "映射 z + a/z 把同心圆和径向线变为椭圆、双曲线的坐标网。", joukowski),
    "gailv": ("布朗桥的协方差折脊", "固定两个端点后，协方差曲面 min(s,t)−st 在对角线折起，四周边界都落在零平面。", brownian_bridge_covariance),
    "shibian": ("从折线到 Cantor 分布", "每轮将质量分给剩下的区间。分布函数的平坦段越积越多，极限仍然连续。", cantor_distribution),
    "tuopu": ("环面上的两条方向", "加粗的闭轨绕环面长方向一圈、短方向三圈，两种绕行可以分别计数。", torus_identification),
    "tongji": ("正态似然在标准差方向的偏斜", "样本均值为零、样本二阶矩为一时，等似然线关于均值轴左右对称，沿标准差方向则向上拉长。", likelihood_sections),
    "fanhan": ("单位向量的弱收敛", "左图把恒定的单位范数与按 1/n 衰减的一组内积并列。右图补出范数距离矩阵，任意两个不同的标准单位向量相距 √2。", weak_unit_vectors),
    "weifenjihe": ("螺旋面的直线截面", "每个角度给出一条经过轴线的直母线，沿固定半径移动却得到螺线。", helicoid_sections),
    "NumericalDE": ("显式 Euler 的稳定圆", "步长改变时，λ 平面上的稳定域是彼此相切的圆。它们都经过原点。", stability_lobes),
    "feixianxing": ("倍周期后的蛛网", "交替读函数图像与对角线，迭代落到两点之间来回跳动。", cobweb_doubling),
    "kongzhi": ("有界输入的可达多边形", "每个时间步的有界输入贡献一条线段。线段逐步相加，在位置与速度平面形成嵌套的可达集。", reachable_sets),
    "shuwuli": ("热核的剖面随时间展开", "把连续的时间截面错开排列，可同时看到峰值下降与分布变宽。", heat_kernel_slices),
    "youhua": ("对数障碍的中心路径", "在正象限最小化 x+y²/2，障碍参数减小时，两坐标分别以一次和平方根的速度贴近角点。", barrier_path),
    "xushengzhi": ("角点如何被平滑", "用不同宽度的高斯核卷积绝对值函数，尖点附近得到一组圆滑过渡。", mollified_corner),
    "nndl": ("激活变陡，梯度向中心聚拢", "上排是不同增益的 tanh，下排是导数。增益越大，梯度峰越集中。", tanh_gradient),
    "jifen": ("Fredholm 预解式穿过极点", "秩一算子贡献的预解项带有 1/(1−λ) 因子，极点两侧方向相反。", resolvent_poles),
    "atkinson": ("Nyström 节点怎样接住窄峰", "对同一积分核截面使用两套节点，比较节点加密前后采到的峰高。", nystrom_nodes),
}
