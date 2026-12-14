"""Original line studies inspired by the books, shared by all reading pages."""

from cmath import exp
from math import acos, atan2, cos, cosh, pi, sin, sqrt, tan, tanh, tau
from random import Random


def samples(count, start=0, stop=tau):
    return (start + (stop - start) * i / count for i in range(count + 1))


def stroke(points, width=1.8, alpha=236):
    return points, width, alpha


def fejer_kernels():
    yield stroke([(7, 50), (57, 50)], 1.0, 100)
    for n, width, alpha in ((4, 1.35, 145), (8, 1.9, 236)):
        points = []
        for t in samples(144, -2.6, 2.6):
            value = (sin(n * t / 2) / (n * sin(t / 2))) ** 2 if t else 1
            points.append((32 + 9.4 * t, 50 - (35 if n == 8 else 26) * value))
        yield stroke(points, width, alpha)


def fourier_epicycle():
    def point(t):
        z = exp(1j * t) + .40 * exp(-3j * t) + .19 * exp(5j * t)
        return 32 + 15 * z.real, 32 + 15 * z.imag

    yield stroke((point(t + .28) for t in samples(144)), 2)


def oscillatory_envelope():
    for sign in (-1, 1):
        yield stroke(((8 + 48*x, 32 + sign*20*x*x) for x in samples(32, 0, 1)), 1.1, 115)
    yield stroke(((8 + 48*x, 32 + 20*x*x*sin(11/x)) for x in samples(170, .055, 1)), 1.95)


def quadratic_levels():
    for sign in (-1, 1):
        for c, alpha in ((.15, 236), (.53, 148)):
            yield stroke(((32 + sign*15*sqrt(c+y*y), 32 + 14*y) for y in samples(34, -1.35, 1.35)), 1.55, alpha)
            yield stroke(((32 + 15*x, 32 + sign*14*sqrt(c+x*x)) for x in samples(34, -1.35, 1.35)), 1.55, alpha)


def conic_polar():
    rx, ry, px, py = 20, 14, 24, -19

    def point(t):
        return 29 + rx*cos(t), 35 + ry*sin(t)

    angle = atan2(py/ry, px/rx)
    offset = acos(1/sqrt((px/rx)**2 + (py/ry)**2))
    a, b = point(angle-offset), point(angle+offset)
    yield stroke((point(t) for t in samples(72)), 1.85)
    yield stroke([a, (29+px, 35+py), b], 1.4, 180)
    yield stroke([a, b], 1.1, 122)


def pendulum_phase():
    for energy, alpha in ((.02, 145), (.75, 195), (1, 236), (1.45, 144)):
        bound = acos(-energy) if energy <= 1 else pi
        for side in (-1, 1):
            yield stroke(((32+7.1*t, 32+side*8.5*sqrt(max(0, 2*(energy+cos(t)))))
                          for t in samples(72, -bound, bound)), 1.45, alpha)


def quaternion_graph():
    a = [(32+23*cos(i*pi/2), 32+23*sin(i*pi/2)) for i in range(4)]
    b = [(32+16*cos((i+.5)*pi/2), 32+16*sin((i+.5)*pi/2)) for i in range(4)]
    for i, p in enumerate(a):
        for j, q in enumerate(b):
            yield stroke([p, q], 1.2, 189 if (j-i)%4 < 2 else 100)
    for x, y in a+b:
        yield stroke([(x-.65, y), (x+.65, y)], 2.25)


def joukowski_curves():
    for radius, alpha in ((1.13, 236), (1.35, 190), (1.57, 131)):
        def points():
            for t in samples(120):
                z = -.13 + .08j + radius * exp(1j*t)
                w = z + 1/z
                yield 32+10*w.real, 32+21*w.imag
        yield stroke(points(), 1.55, alpha)


def brownian_bridges():
    rng = Random(401)
    walks = [[0], [0]]
    for walk in walks:
        for _ in range(24):
            walk.append(walk[-1] + rng.gauss(0, 1))
    paths = [[v - i*walk[-1]/24 for i, v in enumerate(walk)] for walk in walks]
    scale = 17/max(abs(v) for path in paths for v in path)
    for path, alpha in zip(paths, (156, 236)):
        yield stroke(((7+50*i/24, 32+scale*v) for i, v in enumerate(path)), 1.55, alpha)


def fat_cantor():
    intervals = [(7, 57)]
    for level in range(5):
        for a, b in intervals:
            yield stroke([(a, 15+9*level), (b, 15+9*level)], 2.3, 236-16*level)
        half_gap = 25/4**(level+1)
        intervals = [pair for a, b in intervals for pair in
                     ((a, (a+b)/2-half_gap), ((a+b)/2+half_gap, b))]


def klein_immersion():
    def point(u, v):
        a, b = sin(v), sin(2*v)
        radius = 2.25 + cos(u/2)*a - sin(u/2)*b
        z = sin(u/2)*a + cos(u/2)*b
        return 32+6.5*radius*cos(u), 32+3.7*radius*sin(u)-6.2*z

    for v in (0, .65, 1.8):
        yield stroke((point(u, v) for u in samples(96, 0, 2*tau)), 1.25, 182)
    for u in (0, tau/3, 2*tau/3):
        yield stroke((point(u, v) for v in samples(36)), 1.3, 222)


def gaussian_geodesics():
    yield stroke([(8, 51), (56, 51)], 1.0, 105)
    for center, radius, alpha in ((22, 14, 168), (41, 15, 168), (32, 21, 236)):
        yield stroke(((center+radius*cos(t), 51-1.65*radius*sin(t)) for t in samples(42, 0, pi)), 1.75, alpha)


def compact_ellipses():
    turn = -.49
    for n in range(5):
        a, b = 23*.76**n, 13*.58**n
        yield stroke(((32+a*cos(t)*cos(turn)-b*sin(t)*sin(turn),
                       32+a*cos(t)*sin(turn)+b*sin(t)*cos(turn)) for t in samples(64)), 1.5, 235-22*n)


def pseudosphere():
    def point(u, v):
        radius = 21/cosh(u)
        return 32+radius*cos(v), 48-17*(u-tanh(u))+.34*radius*sin(v)

    for u in (0, .55, 1.08, 1.60, 2.15):
        yield stroke((point(u, v) for v in samples(48)), 1.4, 221)
    for v in samples(5, 0, 5*tau/6):
        yield stroke((point(u, v) for u in samples(32, 0, 2.15)), 1.15, 144)


def rk4_stability():
    def boundary(t):
        lo, hi, direction = 0, 5, exp(1j*t)
        for _ in range(16):
            r = (lo+hi)/2
            z = -1+r*direction
            if abs(1+z+z*z/2+z**3/6+z**4/24) < 1:
                lo = r
            else:
                hi = r
        return -1+(lo+hi)/2*direction

    z = [boundary(t) for t in samples(112)]
    yield stroke(((44+12.5*v.real, 32+7.5*v.imag) for v in z), 2.1)
    yield stroke([(7, 32), (55, 32)], 1.0, 100)
    yield stroke([(44, 9), (44, 55)], 1.0, 100)


def henon_attractor():
    x = y = 0
    pixels = set()
    for i in range(6200):
        x, y = 1-1.4*x*x+y, .3*x
        if i > 100:
            pixels.add((round(32+18*x, 1), round(32-52*y, 1)))
    for x, y in sorted(pixels):
        yield stroke([(x, y), (x+.30, y+.12)], 1.01, 155)


def nyquist_loop():
    yield stroke([(8, 32), (56, 32)], 1.0, 112)
    yield stroke([(22, 10), (22, 54)], 1.0, 112)
    for sign in (-1, 1):
        z = [(1+1j*sign*tan(t))**-3 for t in samples(90, 0, 1.53)]
        yield stroke(((22+33*v.real, 32+24*v.imag) for v in z), 1.8)


def nodal_plate():
    yield stroke([(10, 10), (54, 10), (54, 54), (10, 54), (10, 10)], 1.35, 162)
    # Nodal set of sin(x) sin(5y) + .7 sin(5x) sin(y) on the square.
    for root in (-1, 1):
        for side in (-1, 1):
            points = []
            for x in samples(128, 0, 1):
                c = cos(pi*x)**2
                delta = 144-64*(1+.7*(16*c*c-12*c+1))
                square = (12+root*sqrt(delta))/32 if delta >= 0 else -1
                if 0 <= square <= 1:
                    y = acos(sqrt(square))/pi
                    points.append((10+44*x, 32+side*44*(y-.5)))
                elif points:
                    yield stroke(points, 1.65)
                    points = []
            if points:
                yield stroke(points, 1.65)


def descent_contours():
    turn = -.44

    def point(x, y):
        return 32+21*x*cos(turn)-21*y*sin(turn), 32+21*x*sin(turn)+21*y*cos(turn)

    for level in (.45, .76, 1.1, 1.35):
        yield stroke((point(level*cos(t), level*sin(t)/sqrt(7)) for t in samples(56)), 1.25, 122)
    yield stroke((point(1.0*.76**n, .32*(-.68)**n) for n in range(12)), 2.1)


def rademacher_ladders():
    for row in range(4):
        points = []
        span = 48/2**(row+1)
        y = 13+12*row
        for j in range(2**(row+1)):
            height = y+(-1 if j%2 else 1)*(3.7-.35*row)
            points.extend(((8+span*j, height), (8+span*(j+1), height)))
        yield stroke(points, 1.6, 228-24*row)


def relu_folds():
    def point(u, v):
        return (31+19*(u+.29*max(v-.12, 0)),
                32+17*(v+.42*max(u, 0)-.38*max(-u-v, 0)))

    for s in (-1, -.5, 0, .5, 1):
        alpha = 234 if s in (-1, 0, 1) else 160
        yield stroke((point(s, t) for t in samples(32, -1, 1)), 1.45, alpha)
        yield stroke((point(t, s) for t in samples(32, -1, 1)), 1.45, alpha)


# One new study inspired by each book. The frontend draws from the entire atlas.
BOOK_MOTIFS = (
    ("loufenxi", fejer_kernels), ("shufen", fourier_epicycle), ("xiehuimin", oscillatory_envelope),
    ("gaodai", quadratic_levels), ("gaodai_fudao", conic_polar), ("changwei", pendulum_phase),
    ("choudai", quaternion_graph), ("fubian", joukowski_curves), ("gailv", brownian_bridges),
    ("shibian", fat_cantor), ("tuopu", klein_immersion), ("tongji", gaussian_geodesics),
    ("fanhan", compact_ellipses), ("weifenjihe", pseudosphere), ("NumericalDE", rk4_stability),
    ("feixianxing", henon_attractor), ("kongzhi", nyquist_loop), ("shuwuli", nodal_plate),
    ("youhua", descent_contours), ("xushengzhi", rademacher_ladders), ("nndl", relu_folds),
)
