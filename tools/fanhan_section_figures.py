"""Generate the first labelled figures for the Functional Analysis sections."""

from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Polygon, Rectangle


OUT = Path(__file__).resolve().parents[1] / "site/assets/section-figures"
PAPER, INK, BLUE, GOLD = "#141d2a", "#eff5f7", "#7cdede", "#f3bd77"
PINK = "#e990a8"


def analytical_layout():
    fig, axes = plt.subplots(1, 2, figsize=(9.6, 4), dpi=100, facecolor=PAPER)
    fig.subplots_adjust(left=.09,right=.97,bottom=.16,top=.84,wspace=.32)
    for ax in axes:
        ax.set_facecolor(PAPER)
        ax.tick_params(which="both", colors=INK, labelsize=10)
        ax.grid(color="#35455b", alpha=.55)
        for spine in ax.spines.values():
            spine.set_color("#455671")
    return fig, axes


def rational_completion():
    fig, (nested, widths) = analytical_layout()
    n=np.arange(2,10)
    limit=np.sqrt(2)
    left=np.floor(limit*2**n)/2**n
    right=left+2.**(-n)
    nested.hlines(n,left,right,color=BLUE,lw=4)
    nested.scatter(left,n,color=GOLD,s=28,zorder=3)
    nested.scatter(right,n,facecolors=PAPER,edgecolors=BLUE,s=28,zorder=3)
    nested.axvline(limit,ls="--",color=PINK)
    nested.invert_yaxis()
    nested.set_xlabel("Rational endpoints",color=INK)
    nested.set_ylabel("Refinement level",color=INK)
    heading(nested,r"Rational brackets around $\sqrt{2}$")
    widths.semilogy(n,right-left,"o-",color=BLUE,label=r"$b_n-a_n=2^{-n}$")
    widths.semilogy(n,limit-left,"s--",color=GOLD,label=r"$\sqrt{2}-a_n$")
    widths.set_xlabel(r"Refinement $n$",color=INK)
    widths.legend(facecolor=PAPER,labelcolor=INK)
    heading(widths,"Intervals and endpoint errors")
    return fig


def compactness_cover():
    fig, (cover, distances) = analytical_layout()
    angles=np.linspace(0,2*np.pi,401)
    cover.plot(np.cos(angles),np.sin(angles),color=INK,lw=1.5)
    centers=2*np.pi*np.arange(12)/12
    for angle in centers:
        x,y=np.cos(angle),np.sin(angle)
        cover.fill(x+.29*np.cos(angles),y+.29*np.sin(angles),color=BLUE,alpha=.16)
        cover.scatter([x],[y],color=GOLD,s=15,zorder=4)
    cover.set(xlim=(-1.36,1.36),ylim=(-1.36,1.36),aspect="equal")
    heading(cover,r"Circle covered by 12 balls, $\varepsilon=.29$")
    matrix=np.ones((8,8))-np.eye(8)
    distances.imshow(matrix,cmap=matplotlib.colors.ListedColormap(["#232f42","#245465"]),vmin=0,vmax=1)
    distances.grid(False)
    distances.set_xticks(range(8),range(1,9))
    distances.set_yticks(range(8),range(1,9))
    for i in range(8):
        for j in range(8):
            distances.text(j,i,"0" if i==j else r"$\sqrt{2}$",color=INK,ha="center",va="center",fontsize=9)
    heading(distances,r"Distance matrix of $(e_n)$ in $\ell^2$")
    return fig


def shrinking_peaks():
    fig, (curves, norms) = analytical_layout()
    x = np.linspace(-1,1,2049)
    h = 2.**(-np.arange(0,9))
    for index, color in zip((0,2,4), (BLUE,GOLD,PINK)):
        peak = np.maximum(1-np.abs(x)/h[index],0)
        curves.plot(x,peak,color=color,label=fr"$h=2^{{-{index}}}$")
    heading(curves, r"$f_h(x)=\max(1-|x|/h,0)$")
    curves.set_ylim(-.02,1.08)
    curves.legend(facecolor=PAPER,labelcolor=INK,loc="upper right")
    curves.set_xlabel(r"$x$",color=INK)
    for values, color, label in (
        (np.ones_like(h),PINK,r"$\|f_h\|_\infty=1$"),
        (np.sqrt(2*h/3),GOLD,r"$\|f_h\|_2=\sqrt{2h/3}$"),
        (h,BLUE,r"$\|f_h\|_1=h$"),
    ):
        norms.semilogy(np.arange(len(h)),values,"o-",color=color,label=label)
    heading(norms, "Same functions, three norms")
    norms.set_xlabel(r"$n\quad(h=2^{-n})$",color=INK)
    norms.legend(facecolor=PAPER,labelcolor=INK,loc="lower left")
    return fig


def fourier_projection():
    fig, (curves, error) = analytical_layout()
    x=np.linspace(-np.pi,np.pi,2001)
    curves.plot(x,np.sign(x),color=INK,alpha=.55,label=r"$f=\mathrm{sgn}(x)$")
    odd=np.arange(1,20,2)
    for modes,color in ((2,BLUE),(7,GOLD)):
        partial=sum(4/np.pi*np.sin(k*x)/k for k in odd[:modes])
        curves.plot(x,partial,color=color,label=fr"$P_{{{modes}}}f$")
        residual=1-8/np.pi**2*np.sum(1/odd[:modes]**2)
        error.scatter([modes],[residual],color=color,s=50,zorder=3)
    heading(curves,"Orthogonal projections")
    curves.set_xticks([-np.pi,0,np.pi],[r"$-\pi$","0",r"$\pi$"])
    curves.legend(facecolor=PAPER,labelcolor=INK,loc="upper left")
    error.semilogy(np.arange(1,11),1-8/np.pi**2*np.cumsum(1/odd**2),"o-",color=INK,alpha=.65)
    heading(error,r"Residual energy $\|f-P_m f\|_2^2$")
    error.set_xlabel("Number of odd sine modes",color=INK)
    error.text(.98,.95,r"$1-\frac{8}{\pi^2}\sum_{k=1}^m(2k-1)^{-2}$",transform=error.transAxes,
               ha="right",va="top",color=INK,fontsize=14)
    return fig


def layout(count):
    fig, axes = plt.subplots(1, count, figsize=(9.6, 4), dpi=100, facecolor=PAPER)
    fig.subplots_adjust(left=.05, right=.95, bottom=.18, top=.86, wspace=.25)
    for ax in axes:
        ax.set(xlim=(-1.3, 1.3), ylim=(-1.25, 1.25), aspect="equal")
        ax.axis("off")
        ax.axhline(0, color="#455671", linewidth=.8)
        ax.axvline(0, color="#455671", linewidth=.8)
    return fig, axes


def heading(ax, text):
    ax.set_title(text, color=INK, fontsize=14, pad=10)


def operator_norm():
    fig, (domain, image) = layout(2)
    A = np.array([[1., 1.], [0., 1.]])
    u, singular, vt = np.linalg.svd(A)
    t = np.linspace(0, 2*np.pi, 361)
    circle = np.array([np.cos(t), np.sin(t)])
    for ax, contour, basis in ((domain,circle,vt.T),(image,A@circle,u*singular)):
        ax.set(xlim=(-1.82,1.82),ylim=(-1.35,1.35))
        ax.fill(*contour, color="#214860")
        ax.plot(*contour, color=INK, alpha=.6)
        for vector,color in zip(basis.T,(GOLD,BLUE)):
            ax.plot([-vector[0],vector[0]], [-vector[1],vector[1]], color=color,lw=2)
            ax.scatter(*vector,color=color,s=23)
        ax.axhline(0,color=PINK,alpha=.65,ls=":")
    heading(domain,r"Input directions $v_1,v_2$")
    heading(image,r"Image axes $\sigma_1u_1,\sigma_2u_2$")
    fig.text(.5,.073,fr"$\|A\|_2={singular[0]:.3f},\quad \min_{{\|x\|_2=1}}\|Ax\|_2={singular[1]:.3f}$",
             color=GOLD,fontsize=14,ha="center")
    return fig


def functional_kernels():
    fig, (point, integral) = analytical_layout()
    x=np.linspace(0,1,401)
    for t,color in ((-.55,BLUE),(0,INK),(.55,GOLD)):
        point.plot(x,x-.5+4*t*(x-.5)**2,color=color,label=fr"$\int f={t/3:+.3f}$")
        integral.plot(x,x-.5+t*np.cos(2*np.pi*(x-.5)),color=color,label=fr"$f(1/2)={t:+.2f}$")
        integral.scatter([.5],[t],color=color,s=20,zorder=3)
    for ax in (point,integral):
        ax.set(xlim=(0,1),ylim=(-1.1,1.1))
        ax.axhline(0,color=PINK,alpha=.6,lw=.9)
        ax.axvline(.5,color=INK,alpha=.45,ls=":")
        ax.legend(facecolor=PAPER,labelcolor=INK,loc="upper left")
    heading(point,r"$\ker \delta_{1/2}$: Value fixed at zero")
    heading(integral,r"$\ker \int$: Integral fixed at zero")
    return fig


def convex_separation():
    fig, (geometry, gaps) = analytical_layout()
    t=np.linspace(-np.pi,np.pi,401)
    a,b=1.23,.67
    contact=np.array([a*np.cos(.79),b*np.sin(.79)])
    normal=contact/np.array([a*a,b*b])
    normal/=np.linalg.norm(normal)
    p=contact+.58*normal
    tangent=np.array([-normal[1],normal[0]])
    geometry.fill(a*np.cos(t),b*np.sin(t),color="#214860",edgecolor=BLUE)
    for offset,color in ((contact,BLUE),(p,GOLD)):
        ends=offset[:,None]+tangent[:,None]*np.array([-1.45,1.45])
        geometry.plot(*ends,color=color,ls="--",lw=1.4)
        geometry.scatter(*offset,color=color,s=31,zorder=4)
    geometry.annotate("",xy=p,xytext=contact,arrowprops={"arrowstyle":"<->","color":GOLD,"lw":1.7})
    geometry.text(*(p+.08),r"$p$",color=GOLD,fontsize=13)
    geometry.set(xlim=(-1.45,1.65),ylim=(-1.04,1.42),aspect="equal")
    heading(geometry,"Nearest point and parallel supports")
    angle=np.linspace(0,np.pi,361)
    gap=p[0]*np.cos(angle)+p[1]*np.sin(angle)-np.hypot(a*np.cos(angle),b*np.sin(angle))
    gaps.plot(angle,gap,color=INK,lw=1.4)
    gaps.fill_between(angle,0,gap,where=gap>=0,color=GOLD,alpha=.42)
    gaps.axhline(0,color=BLUE,lw=.8)
    gaps.scatter([np.arctan2(*normal[::-1])],[.58],color=GOLD,s=38,zorder=3)
    gaps.set_xticks([0,np.pi/2,np.pi],["0",r"$\pi/2$",r"$\pi$"])
    gaps.set_xlabel(r"Normal angle $\theta$",color=INK)
    heading(gaps,r"Gap $\langle p,n\rangle-h_C(n)$")
    return fig


def measure_pairing():
    fig, (measure, pairing) = analytical_layout()
    x=np.linspace(0,1,301)
    density=2*x-1
    measure.plot(x,density,color=BLUE,lw=2,label=r"$g(x)=2x-1$")
    measure.fill_between(x,0,density,color=BLUE,alpha=.22)
    measure.annotate("",xy=(.3,1.1),xytext=(.3,0),
                     arrowprops={"arrowstyle":"-|>","color":GOLD,"lw":2.6})
    measure.text(.33,.99,r"$1.1\,\delta_{0.3}$",color=GOLD,fontsize=12)
    measure.axhline(0,color=INK,alpha=.45,lw=.8)
    measure.legend(facecolor=PAPER,labelcolor=INK,loc="lower right")
    heading(measure,"One signed measure")
    index=np.arange(2)
    for j, (values,color,label) in enumerate((
        ([1.1,-.44],GOLD,r"Atom $1.1f(0.3)$"),
        ([0,1/3],BLUE,r"Density $\int fg$"),
        ([1.1,1/3-.44],PINK,r"Total $L(f)$"),
    )):
        positions=index+(j-1)*.22
        pairing.bar(positions,values,width=.19,color=color,label=label,zorder=3)
        for position,value in zip(positions,values):
            pairing.text(position,value+.035 if value>=0 else value-.085,
                         f"{value:.2f}",ha="center",color=INK,fontsize=9)
    pairing.axhline(0,color=INK,alpha=.45,lw=.8)
    pairing.set(ylim=(-.61,1.31))
    pairing.set_xticks(index,[r"$f=1$",r"$f=2x-1$"])
    pairing.legend(facecolor=PAPER,labelcolor=INK,loc="upper right")
    heading(pairing,"Two functions paired with the measure")
    return fig


def hahn_banach():
    fig, (left, right) = layout(2)
    heading(left, r"Input space $\ell^1_2$")
    heading(right, r"Dual space $\ell^\infty_2$")
    left.add_patch(Polygon([(1,0),(0,1),(-1,0),(0,-1)], facecolor="#214860", edgecolor=BLUE))
    left.plot([-1,1],[0,0],color=GOLD,lw=3)
    for b,color in ((-1,PINK),(0,INK),(1,BLUE)):
        y=np.linspace(-1,1,301)
        x=.45-b*y
        inside=np.abs(x)+np.abs(y)<=1
        left.plot(x[inside],y[inside],color=color,lw=1.9)
        right.scatter([1],[b],s=34,color=color,zorder=4)
    left.text(0,-1.22,r"$f(x,0)=x$",color=GOLD,ha="center",fontsize=14)
    right.add_patch(Rectangle((-1,-1),2,2,facecolor="#214860",edgecolor=BLUE))
    right.plot([1,1],[-1,1],color=GOLD,lw=3)
    right.text(0,-1.22,r"$a=1,\quad -1\leq b\leq1$",color=GOLD,ha="center",fontsize=14)
    fig.text(.5,.5,r"$\longrightarrow$",color=INK,ha="center",fontsize=22)
    return fig


def shift_spectra():
    fig, (inside, edge) = analytical_layout()
    n = np.arange(12)
    coefficients = .8**n
    inside.vlines(n,0,coefficients,color=BLUE,lw=2)
    inside.scatter(n,coefficients,color=BLUE,s=18)
    inside.plot(n,coefficients*.8,"o--",color=GOLD,ms=4,label=r"$(S^*k)_n=.8k_n$")
    inside.set_ylim(0,1.13)
    inside.set_xlabel(r"Coordinate $n$",color=INK)
    inside.legend(facecolor=PAPER,labelcolor=INK)
    heading(inside,r"Inside: $\lambda=.8,\ k_n=.8^n$")
    size = 2**np.arange(1,9)
    edge.loglog(size,np.sqrt(2/size),"o-",color=GOLD)
    endpoints = edge.inset_axes([.58,.65,.38,.29])
    endpoints.set(xlim=(-.6,8.6),ylim=(-1.2,1.2))
    endpoints.axis("off")
    endpoints.axhline(0,color="#455671",lw=.8)
    endpoints.vlines([0,8],0,[-.8,.8],color=BLUE,lw=2)
    endpoints.scatter([0,8],[-.8,.8],color=BLUE,s=14)
    endpoints.text(4,.57,r"$(S-I)u_N$",ha="center",color=INK,fontsize=10)
    edge.annotate("Only two endpoints contribute",xy=(16,np.sqrt(2/16)),
                  xytext=(3,.17),color=BLUE,fontsize=10,
                  arrowprops={"arrowstyle":"->","color":BLUE})
    edge.set_xlabel(r"Block length $N$",color=INK)
    heading(edge,r"Boundary: $\|(S-I)u_N\|=\sqrt{2/N}$")
    return fig


def dense_circle():
    fig, (circle, distance) = analytical_layout()
    theta = np.linspace(0,2*np.pi,1201)
    circle.plot(np.cos(theta),np.sin(theta),color=INK,alpha=.5)
    for n,color in ((6,GOLD),(18,BLUE)):
        angles=2*np.pi*np.arange(n)/n
        circle.scatter(np.cos(angles),np.sin(angles),color=color,s=18,label=f"{n} points")
        delta=np.abs((theta+np.pi/n)%(2*np.pi/n)-np.pi/n)
        distance.plot(theta/(2*np.pi),2*np.sin(delta/2),color=color,label=f"{n} points")
    circle.set_aspect("equal")
    circle.legend(facecolor=PAPER,labelcolor=INK,loc="upper right")
    heading(circle,"Two finite samples")
    distance.axhline(0,color=PINK,lw=2,label="Dense set")
    distance.set_xlabel("Position around the circle",color=INK)
    heading(distance,"Distance to the sampled set")
    distance.legend(facecolor=PAPER,labelcolor=INK,loc="upper right")
    return fig


def volterra_iteration():
    from math import factorial
    fig, (curves, errors) = analytical_layout()
    t=np.linspace(0,1,301)
    curves.plot(t,np.exp(t),color=INK,lw=2,label=r"$e^t$")
    for n,color in ((1,PINK),(2,BLUE),(4,GOLD)):
        curves.plot(t,sum(t**k/factorial(k) for k in range(n+1)),color=color,label=fr"$y_{n}$")
    heading(curves,r"$y_{n+1}=1+\int_0^t y_n(s)\,ds$")
    curves.set_xlabel(r"$t$",color=INK)
    curves.legend(facecolor=PAPER,labelcolor=INK,loc="upper left")
    n=np.arange(1,9)
    errors.semilogy(n,[1/factorial(int(k)) for k in n],"o-",color=BLUE,label=r"$\|y_n-y_{n-1}\|_\infty$")
    errors.semilogy(n,[np.e-sum(1/factorial(j) for j in range(int(k)+1)) for k in n],
                    "s--",color=GOLD,label=r"$\|e^t-y_n\|_\infty$")
    errors.set_xlabel(r"Iteration $n$",color=INK)
    heading(errors,"Successive differences and error")
    errors.legend(facecolor=PAPER,labelcolor=INK)
    return fig


def fredholm():
    fig, axes = layout(3)
    t = np.linspace(0,2*np.pi,361)
    for ax, lam in zip(axes, (.3,1,1.7)):
        x,y = (1-lam)*np.cos(t),np.sin(t)
        ax.plot(x,y,color=BLUE,lw=2.3)
        ax.scatter([1-lam],[0],color=GOLD,zorder=4,s=33)
        if lam==1:
            ax.plot([-1,1],[0,0],color=GOLD,lw=2,ls=":")
            ax.scatter([.45],[.48],marker="x",s=65,color=PINK,zorder=5)
            ax.text(.45,.66,r"$b\notin\mathrm{ran}$",ha="center",color=PINK,fontsize=10)
            ax.text(-1,-.22,"Kernel",color=GOLD,fontsize=10)
        heading(ax,fr"$\lambda={lam:g}$")
        ax.text(0,-1.27,fr"$1-\lambda={1-lam:.1f}$",color=GOLD,ha="center",fontsize=13)
    fig.text(.5,.08,r"$(I-\lambda P)(x,y)=((1-\lambda)x,y)$",
             color=INK,fontsize=14,ha="center")
    return fig


def nested_intervals():
    fig, ax = plt.subplots(figsize=(9.6,4),dpi=100,facecolor=PAPER)
    ax.set(xlim=(0,1),ylim=(0,4.65))
    ax.axis("off")
    intervals=[(.07,.93),(.23,.75),(.43,.64),(.49,.57)]
    holes=[(.02,.95,.98),(.13,.19,.83),(.31,.41,.71),(.46,.60,.62)]
    for i,((left,right),points) in enumerate(zip(intervals,holes)):
        y=4-i
        ax.hlines(y,0,1,color="#455671",lw=1)
        ax.hlines(y,left,right,color=BLUE,lw=7,alpha=.71)
        ax.scatter([left,right],[y,y],color=BLUE,s=30)
        ax.scatter(points,[y]*len(points),marker="x",s=64,color=PINK)
        ax.text(.015,y+.15,fr"$I_{i+1}$",color=INK,fontsize=14)
        ax.text(.99,y+.15,fr"$|I_{i+1}|={right-left:.2f}$",ha="right",color=INK,fontsize=13)
        if i+1<len(intervals):
            a,b=intervals[i+1]
            ax.plot([a,a],[y,y-1],ls=":",color=GOLD,alpha=.7)
            ax.plot([b,b],[y,y-1],ls=":",color=GOLD,alpha=.7)
    ax.axvline(.53,color=GOLD,ls="--",alpha=.7)
    ax.text(.53,.3,"Common point along the nested construction",ha="center",color=GOLD,fontsize=12)
    heading(ax,"Baire construction · nested inside successive open sets")
    return fig


def inverse_instability():
    fig, (columns, norms) = analytical_layout()
    n=np.arange(1,15)
    columns.vlines(n,0,1/n,color=BLUE,lw=2)
    columns.scatter(n[:7],1/n[:7],color=GOLD,s=33)
    columns.scatter(n[7:],1/n[7:],facecolors="none",edgecolors=BLUE,s=28)
    columns.axvline(7.5,color=INK,ls="--",alpha=.55)
    columns.set_xlabel(r"Coordinate $n$",color=INK)
    heading(columns,r"Target $y_n=1/n$ and its truncation")
    size=2**np.arange(0,8)
    tail=np.sqrt(np.pi**2/6-np.cumsum(1/np.arange(1,size[-1]+1)**2)[size-1])
    norms.loglog(size,np.sqrt(size),"o-",color=GOLD,label=r"$\|T^{-1}y^{(N)}\|=\sqrt{N}$")
    norms.loglog(size,tail,"s-",color=BLUE,label=r"$\|y-y^{(N)}\|$")
    norms.set_xlabel(r"Cutoff $N$",color=INK)
    norms.legend(facecolor=PAPER,labelcolor=INK,loc="center right")
    heading(norms,r"$T(x)_n=x_n/n$")
    return fig


def adjoint_geometry():
    fig, (left,right)=layout(2)
    v=np.array([.8,.6])
    u=np.array([-.6,.8])
    for ax,active in ((left,v),(right,u)):
        orthogonal=np.array([-active[1],active[0]])
        ax.plot(*np.column_stack((-active,active)),lw=3,color=GOLD)
        ax.plot(*np.column_stack((-orthogonal,orthogonal)),lw=2,ls="--",color=BLUE)
        ax.scatter(*active,s=34,color=GOLD,zorder=3)
        ax.scatter(*orthogonal,s=27,color=BLUE,zorder=3)
    heading(left,r"$\operatorname{ran}T^*=\mathbb{R}v,\quad\ker T=v^\perp$")
    heading(right,r"$\operatorname{ran}T=\mathbb{R}u,\quad\ker T^*=u^\perp$")
    fig.text(.50,.54,r"$T=uv^\top\ \rightarrow$",ha="center",color=GOLD,fontsize=14)
    fig.text(.50,.43,r"$\leftarrow\ T^*=vu^\top$",ha="center",color=BLUE,fontsize=14)
    return fig


def compact_tail():
    fig, (shape,tail)=analytical_layout()
    t=np.linspace(0,2*np.pi,401)
    for k,color in ((1,INK),(2,GOLD),(4,BLUE)):
        shape.plot(np.cos(t),np.sin(t)/k,color=color,label=fr"$x_1,x_{k}$" if k!=1 else "Unit circle")
    shape.set_aspect("equal")
    shape.legend(facecolor=PAPER,labelcolor=INK,loc="upper right")
    heading(shape,"Two-coordinate sections")
    n=np.arange(1,13)
    tail.stem(n,1/n,linefmt=BLUE,markerfmt="o",basefmt=" ")
    tail.axvline(4.5,color=GOLD,ls="--")
    tail.scatter([5],[.2],color=GOLD,zorder=3)
    tail.annotate(r"$\|T-T_4\|=1/5$",xy=(5,.2),xytext=(6,.48),color=GOLD,
                  arrowprops={"arrowstyle":"->","color":GOLD})
    tail.set_xlabel(r"Coordinate $n$",color=INK)
    heading(tail,r"$T=\mathrm{diag}(1,1/2,1/3,\ldots)$")
    return fig


def symmetric_kernel():
    fig, axes=analytical_layout()
    x=np.linspace(0,1,220)
    modes=[np.sqrt(2)*np.sin(k*np.pi*x) for k in (1,2,3)]
    components=[weight*np.outer(mode,mode) for weight, mode in zip((1,.35,-.3),modes)]
    for ax, values, title in zip(axes,(sum(components),sum(components[1:])),
                                 (r"Full kernel $K(s,t)$",r"Residual $K-e_1(s)e_1(t)$")):
        surface = ax.imshow(values,origin="lower",extent=(0,1,0,1),cmap="RdBu_r",vmin=-1.8,vmax=1.8)
        ax.plot([0,1],[0,1],color=INK,ls=":",alpha=.62)
        ax.grid(False)
        ax.set_xlabel(r"$s$",color=INK)
        ax.set_ylabel(r"$t$",color=INK)
        heading(ax,title)
    scale = fig.colorbar(surface,ax=axes,orientation="horizontal",shrink=.48,pad=.16,fraction=.05)
    scale.ax.tick_params(colors=INK,labelsize=9)
    return fig


def shift_index():
    fig,(circle,basis)=layout(2)
    t=np.linspace(0,2*np.pi,401)
    circle.plot(np.cos(t),np.sin(t),color=BLUE,lw=2)
    for angle in (0,np.pi/2,np.pi,3*np.pi/2):
        circle.annotate("",xy=(np.cos(angle+.24),np.sin(angle+.24)),
                        xytext=(np.cos(angle),np.sin(angle)),arrowprops={"arrowstyle":"->","color":GOLD})
    heading(circle,r"Symbol $z$: winding $+1$")
    basis.clear()
    basis.axis("off")
    basis.set(xlim=(-.5,4.5),ylim=(-.6,1.6))
    for i in range(4):
        basis.text(i,1.19,fr"$e_{i}$",color=INK,ha="center",fontsize=15)
        basis.text(i,.12,fr"$e_{i}$",color=PINK if i==0 else GOLD,ha="center",fontsize=15)
        basis.annotate("",xy=(i+1,.39),xytext=(i,1.04),arrowprops={"arrowstyle":"->","color":BLUE})
    basis.text(4,.12,r"$\cdots$",color=GOLD,ha="center",fontsize=15)
    basis.text(0,-.22,"Cokernel",ha="center",color=PINK,fontsize=11)
    heading(basis,r"$T_z e_n=e_{n+1}$")
    fig.text(.5,.065,r"$\dim\ker T_z=0,\qquad\dim\mathrm{coker}\,T_z=1,\qquad\mathrm{ind}\,T_z=-1$",
             color=GOLD,fontsize=13,ha="center")
    return fig


def spectral_projection():
    fig, (slices, products)=analytical_layout()
    x=np.linspace(0,1,601)
    f=lambda t: .7+.24*np.cos(3*np.pi*t)
    edges=np.linspace(0,1,5)
    for a,b,color in zip(edges[:-1],edges[1:],(BLUE,GOLD,PINK,INK)):
        t=np.linspace(a,b,101)
        slices.fill_between(t,0,f(t),color=color,alpha=.25)
        slices.plot(t,f(t),color=color,lw=2)
        products.plot(t,((a+b)/2)*f(t),color=color,lw=2)
    products.plot(x,x*f(x),color=INK,lw=1.1,ls="--",label=r"$xf(x)$")
    products.legend(facecolor=PAPER,labelcolor=INK,loc="upper left")
    for ax in (slices,products):
        ax.set(xlim=(0,1),ylim=(0,1.04))
        ax.set_xticks(edges)
    heading(slices,r"Spectral slices $E(I)f=\mathbf{1}_I f$")
    heading(products,r"Midpoint multiplier versus $M_xf$")
    return fig


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for section, draw in (("1.1",rational_completion),("1.2",shrinking_peaks),("1.3",fourier_projection),
                          ("1.4",dense_circle),("1.5",volterra_iteration),("1.6",compactness_cover),
                          ("2.1",operator_norm),("2.2",functional_kernels),("2.3",hahn_banach),
                          ("2.4",convex_separation),("2.5",measure_pairing),
                          ("3.1",nested_intervals),("3.2",inverse_instability),("3.3",adjoint_geometry),
                          ("4.1",shift_spectra),("4.2",compact_tail),("4.3",fredholm),
                          ("4.4",symmetric_kernel),("4.5",shift_index),("4.6",spectral_projection)):
        figure=draw()
        figure.savefig(OUT/f"fanhan-{section}.webp", pil_kwargs={"quality":85})
        plt.close(figure)
