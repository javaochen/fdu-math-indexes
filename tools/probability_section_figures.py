"""Worked visual examples for the remaining sections of the probability book."""

from math import comb, erfc, factorial, pi, sqrt

from fanhan_section_figures import BLUE, GOLD, INK, PAPER, PINK, np
from matplotlib.colors import LinearSegmentedColormap
from matplotlib.patches import Rectangle


def legend(ax, **kwargs):
    ax.legend(facecolor=PAPER, labelcolor=INK, fontsize=9, **kwargs)


def grid(ax, values, **options):
    cmap = LinearSegmentedColormap.from_list("probability", [PAPER, "#237f9f", BLUE])
    ax.imshow(values, cmap=cmap, interpolation="nearest", **options)


def hypergeometric(a, b):
    k = np.arange(0, 6)
    exact = [comb(5, j)*comb(10, 5-j)/comb(15, 5) for j in k]
    replacement = [comb(5, j)*(1/3)**j*(2/3)**(5-j) for j in k]
    a.bar(k-.16, exact, width=.32, color=BLUE, label="Without replacement")
    a.bar(k+.16, replacement, width=.32, color=GOLD, label="With replacement")
    legend(a)
    b.bar(k, np.array(exact)-replacement, color=PINK)
    b.axhline(0, color=INK, alpha=.5)
    for ax in (a,b):
        ax.set(xlabel="Marked objects in a sample of 5", xticks=k)
    return "Exact probabilities: 5 marked out of 15", "Without minus with replacement"


def natural_density(a, b):
    n = np.arange(1, 121)
    a.semilogx(n, (n//2)/n, color=BLUE, label="Even integers")
    a.semilogx(n, np.minimum(n, 5)/n, color=GOLD, label="First five integers")
    a.axhline(.5, color=BLUE, alpha=.35, ls="--")
    legend(a)
    n = np.arange(1, 2049)
    blocks = (np.floor(np.log2(n)).astype(int) % 2 == 0)
    b.semilogx(n, np.cumsum(blocks)/n, color=PINK)
    for limit in (1/3, 2/3):
        b.axhline(limit, color=INK, alpha=.4, ls="--")
    for ax in (a,b):
        ax.set(xlabel="Cutoff N", ylim=(0,1.04))
    return "Natural density can exist", "Alternating dyadic blocks have no density"


def set_limits(a, b):
    index = np.arange(1, 13)
    x = np.linspace(0,1,401)
    left = x[None,:] <= (1/index)[:,None]
    right = np.maximum(np.abs(x[None,:]-(index % 2)[:,None])-.5,0) == 0
    for ax,sets in ((a,left),(b,right)):
        grid(ax,sets,aspect="auto",extent=(0,1,12.5,.5))
        ax.set(xlabel="Point x", ylabel="Set index n", yticks=[1,4,8,12])
    return "Shrinking sets: both limits are {0}", "Alternating halves: limsup is [0, 1]"


def pairwise(a, b):
    for ax, pairs in ((a,[(0,0),(0,1),(1,0),(1,1)]),(b,[(0,0),(1,1)])):
        for i,j in pairs:
            ax.scatter(i,j,s=620,color=BLUE if (i+j)%2 == 0 else PINK)
            ax.text(i,j,str(i^j),ha="center",va="center",color=PAPER,fontsize=13)
        ax.set(xlim=(-.4,1.4),ylim=(-.4,1.4),xticks=[0,1],yticks=[0,1],xlabel="X",ylabel="Y")
    return "Four equiprobable (X,Y); color/label = X XOR Y", "Fix XOR = 0: X and Y become equal"


def expectation(a, b):
    x = np.array([-2,1,4])
    p = np.array([.5,.25,.25])
    for ax, values in ((a,x),(b,2*x-3)):
        ax.vlines(values, 0, p, color=BLUE, lw=3)
        ax.scatter(values,p,color=BLUE)
        ax.axvline(values@p,color=GOLD,ls="--",label=f"Mean = {values@p:g}")
        ax.set(ylim=(0,.56),xticks=values)
        legend(ax)
    return "Masses and balance point of X", "Shift and stretch: Y = 2X - 3"


def variance_bound(a,b):
    r = np.linspace(1,4,190)
    a.plot(r,1/r**2,color=GOLD,label=r"$1/t^2$")
    a.plot(r,[erfc(v/sqrt(2)) for v in r],
           color=BLUE,label="Normal tail")
    a.set(xlabel="Threshold t", ylabel="Probability")
    legend(a)
    t = 2.5
    p = 1/(2*t*t)
    b.bar([-t,0,t],[p,1-2*p,p],width=.4,color=[PINK,BLUE,PINK])
    b.set(xticks=[-t,0,t],ylim=(0,1))
    b.text(0,.54,"0.84",color=PAPER,ha="center")
    for x in (-t,t):
        b.text(x,p+.04,"0.08",color=INK,ha="center")
    return "Chebyshev bound with unit variance", "A distribution attaining the bound at t = 2.5"


def common_means(a,b):
    k=list(range(13))
    pmfs = [
        [comb(12,j)*.25**j*.75**(12-j) for j in k],
        [np.exp(-3)*3**j/factorial(j) for j in k],
        [0]+[(1/3)*(2/3)**(j-1) for j in k[1:]],
    ]
    names = ["Binomial(12, 1/4)", "Poisson(3)", "Geometric(1/3)"]
    for name, p, color in zip(names,pmfs,(BLUE,GOLD,PINK)):
        shift = -.23 if color == BLUE else (.23 if color == PINK else 0)
        pos = np.array(k)+shift
        a.bar(pos,p,width=.21,color=color,label=name)
        b.bar(pos,np.array(k)*p,width=.21,color=color)
    legend(a)
    for ax in (a,b):
        ax.set(xlabel="Value k",xticks=k[::2])
    return "Three probability laws of mean 3", "Contributions to the mean: k times P(X=k)"


def measurable(a,b):
    for ax, cuts, colors in ((a,[0,.25,.65,1],[BLUE,GOLD,BLUE]),(b,[0,.25,.43,.65,1],[BLUE,PINK,GOLD,BLUE])):
        for lo,hi,color in zip(cuts,cuts[1:],colors):
            ax.axvspan(lo,hi,color=color,alpha=.23)
        for edge in (.25,.65):
            ax.axvline(edge,color=INK,ls=":")
        values = [1 if c in (BLUE,PINK) else 0 for c in colors]
        ax.stairs(values,cuts,color=BLUE,lw=2.5)
        ax.set(xlim=(0,1),ylim=(-.22,1.32),yticks=[0,1],xlabel="Sample point")
    return "Preimage of 1 is a union of atoms", "A cut inside one atom is not measurable"


def joint_law(a,b):
    p = np.array([[.21,.09,.10],[.04,.21,.35]])
    for ax,m in ((a,p),(b,np.outer(p.sum(axis=1),p.sum(axis=0)))):
        grid(ax,m,vmin=0,vmax=.38)
        for (i,j),value in np.ndenumerate(m):
            ax.text(j,i,f"{value:.2f}",ha="center",va="center",color=INK if value < .25 else PAPER)
        ax.set(xticks=range(3),yticks=range(2),xlabel="X",ylabel="Y")
    return "Observed joint mass", "Same marginals, independent coupling"


def strong_law(a,b):
    rng = np.random.default_rng(719)
    paths = rng.integers(0,2,(24,4096))
    n = np.arange(1,4097)
    means = paths.cumsum(axis=1)/n
    for line,color in zip(means,(BLUE,GOLD,PINK,INK)):
        a.semilogx(n,line,color=color,alpha=.85)
    last_bad = np.where(abs(means-.5)>.1,n,0).max(axis=1)
    b.step(n,[(last_bad>=k).mean() for k in n],where="post",color=GOLD)
    b.set(xscale="log",xlabel="Start of the remaining trajectory",ylabel="Fraction of 24 trajectories")
    a.axhspan(.4,.6,color=BLUE,alpha=.15)
    a.set(xlabel="Number of tosses",ylabel="Running fraction of heads")
    return "Running means along four sample paths", "Any later exit from [0.4, 0.6] by step 4096"


def maximal_inequality(a,b):
    n = 20
    thresholds = np.arange(5,16)
    for boundary in (3,6,10):
        path = np.r_[0,np.cumsum(np.r_[np.ones(boundary),-np.ones(boundary),np.resize([1,-1],n-2*boundary)])]
        a.step(np.arange(n+1),path,where="post",alpha=.8)
    for height in (-6,6):
        a.axhline(height,color=PINK,ls="--")
    a.set(xlabel="Step k",ylabel="Partial sum")
    probabilities = []
    for boundary in thresholds:
        keep = {0:1.}
        for _ in range(n):
            keep = {j:.5*(keep.get(j-1,0)+keep.get(j+1,0)) for j in range(1-boundary,boundary)}
        probabilities.append(1-sum(keep.values()))
    b.plot(thresholds,probabilities,"o-",color=BLUE,label="Exact exit probability")
    b.plot(thresholds,n/thresholds**2,"--",color=GOLD,label=r"Bound $20/t^2$")
    b.set(xlabel="Boundary t")
    legend(b)
    return "Paths with the same endpoint can cross earlier", "Probability of any crossing by step 20"


def uniform_integrability(a,b):
    x = np.geomspace(1,128,200)
    for ax, values in ((a,(8,16,32,64)),(b,(8,16,32,64))):
        for n,color in zip(values,(BLUE,GOLD,PINK,INK)):
            weight = 1 if ax is a else 1/np.sqrt(n)
            ax.step(x,weight*(x<n),where="post",color=color,label=f"n={n}")
        ax.set(xscale="log",xlabel="Cutoff K",ylim=(-.04,1.08))
        legend(ax,loc="upper right")
    return r"Tail expectation of $n,1_{{U<1/n}}$", r"Tail expectation of $sqrt{n},1_{{U<1/n}}$"


def weak_convergence(a,b):
    x = np.linspace(-.8,.8,501)
    for n,color in zip((2,5,12),(BLUE,GOLD,PINK)):
        a.step(x,(x>=1/n).astype(int),where="post",color=color,label=f"n={n}")
    a.step(x,(x>=0).astype(int),where="post",color=INK,ls="--",label="Limit")
    n = np.arange(1,31)
    b.plot(n,np.exp(-(1/n)**2/.18),".-",color=BLUE)
    b.axhline(1,color=INK,ls="--",alpha=.55)
    legend(a)
    a.set(xlabel="x")
    b.set(xlabel="Index n",ylim=(0,1.07))
    return "CDFs can fail to converge at a jump", r"$E[g(X_n)]\to g(0)$, for $g(x)=e^{-x^2/0.18}$"


def uniqueness(a,b):
    t = np.linspace(-38,38,1201)
    x = np.linspace(-2.2,2.2,440)
    phi = .35*np.exp(-.8j*t)+.65*np.exp(.65j*t)
    a.plot(t,phi.real,color=BLUE,label="Real")
    a.plot(t,phi.imag,color=PINK,label="Imaginary")
    a.set_xlim(-12,12)
    legend(a)
    for sigma,color in ((.25,BLUE),(.12,GOLD)):
        integrand = np.real(np.exp(-1j*x[:,None]*t)*phi)*np.exp(-.5*(sigma*t)**2)
        values = integrand.sum(axis=1)*(t[1]-t[0])/(2*pi)
        b.plot(x,values,color=color,label=f"smoothing SD {sigma}")
    b.axvline(-.8,color=INK,alpha=.35)
    b.axvline(.65,color=INK,alpha=.35)
    a.set(xlabel="Frequency t")
    b.set(xlabel="Recovered location x")
    legend(b)
    return "Two atoms encoded by the characteristic function", "Fourier inversion after Gaussian smoothing"


def iid_clt(a,b):
    x = np.linspace(-3.3,4,500)
    normal = np.exp(-x*x/2)/np.sqrt(2*pi)
    for ax,n in ((a,2),(b,12)):
        y = n+np.sqrt(n)*x
        density = np.where(y>0,np.sqrt(n)*np.maximum(y,0)**(n-1)*np.exp(-y)/factorial(n-1),0)
        ax.plot(x,density,color=BLUE,label="Exact standardized sum")
        ax.plot(x,normal,"--",color=GOLD,label="Standard normal")
        ax.set(xlabel="Standardized sum",ylim=(0,.49))
        legend(ax)
    return "Two exponential summands", "Twelve exponential summands"


def monotone_class(a,b):
    for ax,m in ((a,np.array([[1,1,0,0],[1,1,0,0],[0,0,0,0],[0,0,0,0]])),
                 (b,np.array([[1,1,1,1],[1,1,1,1],[0,0,2,2],[0,0,2,2]]))):
        grid(ax,m,vmin=0,vmax=2,extent=(0,1,0,1))
        ax.set(xlabel="x",ylabel="y",xticks=[0,.5,1],yticks=[0,.5,1])
    a.add_patch(Rectangle((0,.5),.5,.5,fill=False,ec=GOLD,lw=2))
    b.axvline(.5,color=INK,alpha=.4)
    b.axhline(.5,color=INK,alpha=.4)
    return "One generating rectangle", "Disjoint cells build the shaded union"


def independent_groups(a,b):
    for ax,dependent in ((a,False),(b,True)):
        values = np.eye(4)/4 if dependent else np.full((4,4),1/16)
        grid(ax,values,vmin=0,vmax=.25)
        for (i,j),value in np.ndenumerate(values):
            ax.text(j,i,"1/4" if value==.25 else ("1/16" if value else "0"),
                    ha="center",va="center",color=PAPER if value==.25 else INK)
        ax.set(xticks=range(4),yticks=range(4),xticklabels=["00","01","10","11"],
               yticklabels=["00","01","10","11"],xlabel="Group A",ylabel="Group B")
    return "Independent groups: all joint atoms factor", "Same uniform group marginals, B copies A"


SECTION_FIGURES = {
    "1.3": hypergeometric, "1.5": natural_density, "2.1": set_limits, "3.1": pairwise,
    "4.1": expectation, "4.3": variance_bound, "4.4": common_means, "5.1": measurable,
    "6.1": joint_law, "7.2": strong_law, "7.3": maximal_inequality, "7.4": uniform_integrability,
    "7.5": weak_convergence, "8.2": uniqueness, "9.2": iid_clt,
    "10.1": monotone_class, "10.2": independent_groups,
}
