"""Functional analysis silhouettes for the shared 36-pixel atlas."""

from math import cos, pi, sin

from fog_book_motifs import samples, stroke


def graph(function, start=-1, stop=1, width=1.8, alpha=232):
    return stroke(((32 + 23*x, 32 - 23*function(x))
                   for x in samples(80, start, stop)), width, alpha)


def balls():
    for p in (1, 2, 4, 16):
        yield stroke(((32 + 21*cos(t)/(abs(cos(t))**p + abs(sin(t))**p)**(1/p),
                       32 + 21*sin(t)/(abs(cos(t))**p + abs(sin(t))**p)**(1/p))
                      for t in samples(112)), 1.3)


def ellipses():
    for i in range(5):
        yield stroke(((32 + 23*cos(t), 32 + 22*sin(t)/(1+i*.65))
                      for t in samples(88)), 1.35)


def support():
    yield stroke(((32 + 20*cos(t), 35 + 16*sin(t)) for t in samples(90)))
    for side in (-1, 1):
        yield stroke([(8, 35+side*16), (56, 35+side*16)], 1.25, 155)
    yield stroke([(32, 35), (32, 9)], 1.5)


def projection():
    yield stroke([(11, 49), (53, 49), (53, 30), (11, 30), (11, 49)], 1.2, 120)
    yield stroke([(13, 40), (48, 40), (48, 8), (13, 40)])
    yield stroke([(43, 40), (43, 35), (48, 35)], 1.25)


def alternating():
    origin, base, slope = 53, 49, .75
    yield stroke([(8, base), (56, base)], 1.25, 145)
    yield stroke([(8, base+slope*(8-origin)), (56, base+slope*(56-origin))], 1.25, 145)
    x = 10
    points = [(x, base)]
    for _ in range(5):
        x = origin+(x-origin)/(1+slope*slope)
        points.extend(((x, base+slope*(x-origin)), (x, base)))
    yield stroke(points, 1.7)


def sine_family():
    for n in (1, 2, 4):
        yield graph(lambda x: (2-n)*.29 + .24*sin(n*pi*x), width=1.55)


def spikes():
    for scale in (1, .62, .34):
        yield stroke([(9, 54), (9+22*scale, 54), (9+25*scale, 54-42/(1+scale)),
                      (9+31*scale, 54), (55, 54)], 1.45)


def diagonal():
    for i in range(6):
        x = 10 + 8*i
        half = 3.5/(1+.27*i)
        yield stroke([(x-half, x-half), (x+half, x-half), (x+half, x+half),
                      (x-half, x+half), (x-half, x-half)], 1.6)


def spectrum():
    yield stroke([(8, 33), (57, 33)], 1.05, 128)
    for n in range(1, 8):
        x = 12 + 42/n
        yield stroke([(x, 29), (x, 37)], 1.65)


def orbit():
    yield graph(lambda x: x, width=1.15, alpha=140)
    yield graph(lambda x: .25+.52*x)
    points = [(-.94, -.94)]
    x = -.94
    for _ in range(6):
        y = .25+.52*x
        points.extend(((x, y), (y, y)))
        x = y
    yield stroke([(32+23*x, 32-23*y) for x, y in points], 1.4)


def partial_sums():
    for n in (1, 3, 7):
        yield graph(lambda x: .68*sum(sin(j*pi*x)/j for j in range(1, n+1, 2)))


def volterra():
    for n in (1, 2, 3):
        yield graph(lambda x: .77*(1-cos(n*pi*(x+1)/2))/n-.72, width=1.45)


def compact_tail():
    for i in range(9):
        x = 10+5.5*i
        height = 39/(1+.42*i)
        yield stroke([(x, 52), (x, 52-height)], 1.8)


def weak_pairing():
    yield stroke([(10, 33), (54, 33)], 1.1, 130)
    for i in range(8):
        x = 11+6*i
        yield stroke([(x, 33), (x, 33-(-1)**i*22/(1+.52*i))], 1.8)


def quotient():
    for offset in (-17, -7, 4, 14):
        yield stroke([(10, 32+offset+7), (54, 32+offset-7)], 1.4)
    yield stroke([(28, 8), (38, 55)], 1.7)


def tangent():
    yield graph(lambda x: abs(x), width=2)
    for slope in (-.65, 0, .65):
        yield graph(lambda x: slope*x, width=1.2, alpha=157)


FANHAN_MOTIFS = (
    ("范数单位球", balls), ("算子压缩的椭圆", ellipses),
    ("支撑直线", support), ("正交分解", projection),
    ("交替投影", alternating), ("不同频率的正交函数", sine_family),
    ("收窄的尖峰", spikes), ("对角算子", diagonal),
    ("谱点向零聚集", spectrum), ("压缩迭代", orbit),
    ("傅里叶部分和", partial_sums), ("Volterra 积分轮廓", volterra),
    ("紧算子的对角尾部", compact_tail), ("弱配对衰减", weak_pairing),
    ("商空间的平行陪集", quotient), ("凸函数的支撑斜率", tangent),
)
