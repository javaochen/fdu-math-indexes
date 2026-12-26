"""Render the quantitative versions of the five older homepage illustrations."""

from math import sqrt
from pathlib import Path

from fanhan_section_figures import BLUE, GOLD, INK, PINK, analytical_layout, heading, np, plt
from probability_figures import legend

OUT = Path(__file__).resolve().parents[1] / "site/assets/book-figures"


def volterra(a,b):
    x=np.linspace(0,1,401)
    for k,color in ((1,BLUE),(2,GOLD),(4,PINK)):
        w=2*np.pi*k
        a.plot(x,np.sin(w*x),color=color,alpha=.82,label=f"k = {k}")
        b.plot(x,(1-np.cos(w*x))/w,color=color)
        b.axhline(2/w,color=color,ls=":",alpha=.45)
    legend(a,loc="upper right")
    return r"Input $\sin(2\pi kx)$",r"Integral $(1-\cos(2\pi kx))/(2\pi k)$"


def polar(a,b):
    t=np.linspace(0,2*np.pi,361)
    for p,color in ((4,BLUE),(4/3,GOLD)):
        r=(np.abs(np.cos(t))**p+np.abs(np.sin(t))**p)**(-1/p)
        a.plot(r*np.cos(t),r*np.sin(t),color=color,label=f"p = {p:.3g}")
        b.plot(t/np.pi,r,color=color)
    a.set_aspect("equal")
    legend(a,loc="lower left")
    b.axhline(1,color=INK,alpha=.4)
    b.set_xlabel(r"Direction $\theta/\pi$",color=INK)
    return "Unit balls of conjugate norms","Radius along the same Euclidean ray"


def cobweb(a,b):
    f=lambda x:.65*np.cos(x)
    t=np.linspace(0,1.07,300)
    a.plot(t,t,color=INK,alpha=.6)
    a.plot(t,f(t),color=BLUE)
    values=[1.02]
    for _ in range(13):
        values.append(float(f(values[-1])))
    for x,y in zip(values,values[1:]):
        a.plot([x,x,y],[x,y,y],color=GOLD,lw=1)
    fixed=.55
    for _ in range(70):
        fixed=float(f(fixed))
    a.scatter([fixed],[fixed],color=PINK,zorder=4)
    a.set_aspect("equal")
    b.semilogy(np.arange(len(values)),np.abs(np.array(values)-fixed),"o-",color=GOLD)
    b.set_xlabel("Iteration n",color=INK)
    return r"$x_{n+1}=0.65\cos x_n$",r"Actual error $|x_n-x_*|$"


def compact_spectrum(a,b):
    n=np.arange(1,41)
    z=np.exp(1.25j*n)/n**.82
    a.scatter(z.real,z.imag,c=n,cmap="plasma",s=29)
    a.scatter([0],[0],marker="+",color=INK,s=44)
    a.set_aspect("equal")
    for i in (0,1,2):
        a.annotate(str(i+1),(z[i].real,z[i].imag),xytext=(6,4),textcoords="offset points",color=INK)
    b.loglog(n,np.abs(z),"o-",ms=3,color=GOLD,label=r"$|\lambda_n|=n^{-0.82}$")
    b.set_xlabel("Diagonal index n",color=INK)
    legend(b)
    return r"Diagonal eigenvalues $e^{1.25in}/n^{0.82}$","Distance to the origin"


def weak_vectors(a,b):
    n=np.arange(1,20)
    a.plot(n,np.ones_like(n),"o-",color=INK,label=r"$\|e_n\|=1$")
    a.vlines(n,0,1/n,color=BLUE,lw=1.6)
    a.scatter(n,1/n,color=BLUE,s=14,label=r"$\langle e_n,v\rangle=1/n$")
    legend(a)
    distance=np.full((8,8),sqrt(2))
    np.fill_diagonal(distance,0)
    b.imshow(distance,cmap="cividis",vmin=0,vmax=sqrt(2))
    for i in range(8):
        b.text(i,i,"0",ha="center",va="center",color=INK)
    b.set(xticks=range(8),xticklabels=range(1,9),yticks=range(8),yticklabels=range(1,9))
    b.set_xlabel(r"Off-diagonal distance: $\sqrt{2}$",color=INK)
    return "Pairing with one fixed square-summable vector","Norm distances between the unit vectors"


if __name__ == "__main__":
    OUT.mkdir(parents=True,exist_ok=True)
    for index,draw in enumerate((volterra,polar,cobweb,compact_spectrum,weak_vectors),1):
        fig,axes=analytical_layout()
        fig.set_size_inches(7.2,4.8)
        for ax,title in zip(axes,draw(*axes)):
            heading(ax,title)
            ax.title.set_fontsize(10)
            ax.tick_params(which="both",labelsize=8)
        fig.savefig(OUT/f"fanhan-{index}.webp",pil_kwargs={"quality":84})
        plt.close(fig)
