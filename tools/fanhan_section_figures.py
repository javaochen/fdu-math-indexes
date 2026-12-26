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


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for section, draw in (("1.2",shrinking_peaks),("1.3",fourier_projection),
                          ("1.4",dense_circle),("1.5",volterra_iteration),
                          ("2.3",hahn_banach),("4.1",shift_spectra),("4.3",fredholm)):
        figure=draw()
        figure.savefig(OUT/f"fanhan-{section}.webp", pil_kwargs={"quality":85})
        plt.close(figure)
