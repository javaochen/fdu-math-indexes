"""Generate quantitative figure pairs for the probability book."""

from collections import defaultdict
from math import comb, erf, sqrt
from pathlib import Path

from fanhan_section_figures import BLUE, GOLD, INK, PAPER, PINK, analytical_layout, heading, np, plt

OUT = Path(__file__).resolve().parents[1] / "site/assets/section-figures"


def normal_cdf(x):
    return np.array([.5*(1+erf(float(t)/sqrt(2))) for t in x])


def normal_density(x, mean=0, sd=1):
    return np.exp(-.5*((x-mean)/sd)**2)/(sd*sqrt(2*np.pi))


def legend(ax, **kwargs):
    ax.legend(facecolor=PAPER,labelcolor=INK,**kwargs)


def birthday(a,b):
    n=np.arange(2,71)
    exact=1-np.cumprod(1-np.arange(1,70)/365)
    approximation=1-np.exp(-n*(n-1)/730)
    a.plot(n,exact,color=BLUE,label="Exact")
    a.plot(n,approximation,color=GOLD,ls="--",label="Pair approximation")
    a.axhline(.5,color=INK,alpha=.4)
    a.scatter([23],[exact[21]],color=PINK,zorder=4)
    a.set_xlabel("Number of people",color=INK)
    legend(a)
    b.plot(n,exact-approximation,color=PINK)
    b.set_xlabel("Number of people",color=INK)
    return "At least one birthday match","Exact minus approximation"


def broken_stick(a,b):
    a.plot([0,1],[0,1],color=INK,alpha=.5)
    a.fill([0,.5,.5],[.5,.5,1],color=BLUE,alpha=.7)
    a.fill([.5,.5,1],[0,.5,.5],color=BLUE,alpha=.7)
    a.set(xlim=(0,1),ylim=(0,1),aspect="equal")
    a.set_xlabel("First cut",color=INK)
    a.set_ylabel("Second cut",color=INK)
    u=np.linspace(0,1,301)
    length=np.minimum(u,1-u)
    b.plot(u,length,color=GOLD)
    b.fill_between(u,0,length,color=GOLD,alpha=.29)
    b.text(.5,.15,"Area = 1/4",ha="center",color=INK,fontsize=14)
    b.set_xlabel("First cut",color=INK)
    return "Cuts that make a triangle","Admissible length for second cut"


def uniform_to_atoms(a,b):
    masses=[.2,.55,.25]
    ends=np.r_[0,np.cumsum(masses)]
    for i,color in enumerate((BLUE,GOLD,PINK)):
        a.plot(ends[i:i+2],[i,i],color=color,lw=5)
        b.bar(i,masses[i],color=color,width=.42)
    a.set(xlim=(0,1),yticks=[0,1,2])
    a.set_xlabel("Uniform input u",color=INK)
    b.set(xticks=[0,1,2],ylim=(0,.65))
    b.set_xlabel("Atom x",color=INK)
    return "Step map from a uniform input","Mass = length of the preimage"


def countable_atoms(a,b):
    n=np.arange(1,12)
    a.bar(n,2.**(-n),color=BLUE)
    a.set_xlabel("Atom n",color=INK)
    b.plot(n,1-2.**(-n),"o-",color=GOLD,label=r"$P(X\leq n)$")
    b.plot(n,2.**(-n),"s--",color=BLUE,label=r"$P(X>n)$")
    legend(b)
    return r"$P(X=n)=2^{-n}$","Accumulated mass and the tail"


def bayes_table(a,b):
    prevalence=np.linspace(.001,.2,300)
    sensitivity=.90
    false_positive=.05
    positive=prevalence*sensitivity
    negative=(1-prevalence)*false_positive
    a.plot(prevalence,positive,color=BLUE,label="True positives")
    a.plot(prevalence,negative,color=GOLD,label="False positives")
    a.axvline(.01,color=INK,ls=":")
    legend(a)
    b.plot(prevalence,positive/(positive+negative),color=PINK)
    b.scatter([.01],[.009/(.009+.0495)],color=GOLD,zorder=4)
    b.axvline(.01,color=INK,ls=":")
    for ax in (a,b):
        ax.set_xlabel("Prior probability",color=INK)
    return "Two ways a test can be positive",r"Posterior $P(D\mid +)$"


def simpson(a,b):
    values=np.array([[.90,.30],[.80,.20]])
    weight=np.array([[.2,.8],[.8,.2]])
    x=np.arange(2)
    for j,color,label in ((0,BLUE,"A"),(1,GOLD,"B")):
        a.bar(x+(j-.5)*.32,values[j],width=.30,color=color,label=label)
        b.bar(j,values[j,0]*weight[j,0],color=color,width=.48)
        b.bar(j,values[j,1]*weight[j,1],bottom=values[j,0]*weight[j,0],
              color=color,alpha=.43,width=.48)
        b.text(j,np.dot(values[j],weight[j])+.025,f"{np.dot(values[j],weight[j]):.2f}",
               color=INK,ha="center")
    a.set(xticks=x,xticklabels=["Stratum 1","Stratum 2"],ylim=(0,1))
    b.set(xticks=x,xticklabels=["A: 20% in stratum 1","B: 80% in stratum 1"],ylim=(0,1))
    legend(a)
    return "A leads within both strata","Unequal weights reverse the ranking"


def tail_sum(a,b):
    n=np.arange(1,12)
    a.bar(n,.35*.65**(n-1),color=BLUE)
    a.set(xlabel="Possible value n")
    b.bar(n,.65**(n-1),color=GOLD,alpha=.65)
    b.plot(n,np.cumsum(.65**(n-1)),"o-",color=BLUE,label="Partial sum")
    b.axhline(1/.35,ls=":",color=INK,label="Exact mean 1/.35")
    legend(b)
    a.xaxis.label.set_color(INK)
    return "Geometric probability masses","Tail bars sum to the mean"


def sample_mean(a,b):
    p=.35
    for n,color in ((8,BLUE),(32,GOLD),(128,PINK)):
        k=np.arange(n+1)
        weights=np.array([comb(n,int(j))*p**j*(1-p)**(n-j) for j in k])
        a.plot(k/n,np.cumsum(weights),color=color,label=f"n = {n}")
    a.axvline(p,color=INK,ls=":")
    legend(a)
    n=2.**np.arange(2,11)
    b.loglog(n,p*(1-p)/n,"o-",color=GOLD)
    b.set_xlabel("Sample size n",color=INK)
    return "CDFs of the Bernoulli sample mean",r"Exact variance $p(1-p)/n$"


def exponential_quantile(a,b):
    x=np.linspace(0,4,350)
    u=np.linspace(.001,.98,350)
    q=-np.log1p(-u)
    a.plot(x,1-np.exp(-x),color=BLUE)
    b.plot(u,q,color=GOLD)
    for probability in (.25,.5,.75):
        location=-np.log1p(-probability)
        a.scatter([location],[probability],color=GOLD,zorder=4)
        b.scatter([probability],[location],color=BLUE,zorder=4)
    a.set_xlabel("x",color=INK)
    b.set_xlabel("Uniform input u",color=INK)
    return r"CDF $F(x)=1-e^{-x}$",r"Quantile $-\,\log(1-u)$"


def shrinking_density(a,b):
    x=np.linspace(-.22,1.08,401)
    for h,color in ((1,BLUE),(.40,GOLD),(.15,PINK)):
        a.plot([-.2,0,0,h,h,1.05],[0,0,1/h,1/h,0,0],color=color,label=f"h = {h:g}")
        b.plot(x,np.clip(x/h,0,1),color=color)
    b.step(x,(x>=0).astype(float),where="post",color=INK,ls="--")
    legend(a)
    return r"Density $h^{-1}\mathbf{1}_{(0,h)}$","CDFs and the limiting point mass"


def gaussian_projection(a,b):
    x=np.linspace(-3,3,180)
    u,v=np.meshgrid(x,x)
    for rho,color in ((-.7,GOLD),(0,INK),(.7,BLUE)):
        a.contour(u,v,(u*u-2*rho*u*v+v*v)/(1-rho*rho),levels=[1,4],colors=[color])
        sd=sqrt(2+2*rho)
        b.plot(x,normal_density(x,sd=sd),color=color,label=fr"$\rho={rho:g}$")
    a.set_aspect("equal")
    legend(b)
    return "Equal marginals, different joint contours",r"Projection $X+Y$ with variance $2+2\rho$"


def uniform_sum(a,b):
    a.fill([0,1,1,0],[0,0,1,1],color=BLUE,alpha=.15)
    for s,color in ((.4,BLUE),(1,GOLD),(1.6,PINK)):
        lo,hi=max(0,s-1),min(1,s)
        a.plot([lo,hi],[s-lo,s-hi],lw=2,color=color)
        b.scatter([s],[1-abs(1-s)],color=color,s=48,zorder=4)
    a.set(xlim=(0,1),ylim=(0,1),aspect="equal")
    b.plot([0,1,2],[0,1,0],color=INK,lw=2)
    b.set_xlabel("s = x + y",color=INK)
    return "Slices of the unit square","Density of the sum"


def escaping_expectation(a,b):
    for n,color in ((2,BLUE),(4,GOLD),(8,PINK)):
        a.plot([0,1/n,1/n,1],[n,n,0,0],color=color,label=f"n = {n}")
    legend(a)
    n=np.arange(1,16)
    b.plot(n,1/n,"o-",color=BLUE,label=r"$P(X_n>1/2)$")
    b.plot(n,np.ones_like(n),color=GOLD,label=r"$E[X_n]$")
    legend(b)
    return r"$X_n=n\,\mathbf{1}_{(0,1/n)}$","Probability falls, expectation stays"


def moving_intervals(a,b):
    row=0
    for m in range(2,6):
        width=2**-m
        a.plot([0,width],[m,m],color=BLUE,lw=4)
        for j in range(2**m):
            b.plot([j*width,(j+1)*width],[row,row],color=GOLD,lw=2)
            row+=1
    for ax in (a,b):
        ax.axvline(.38,color=PINK,ls="--")
        ax.set(xlim=(0,1))
        ax.set_xlabel("Sample point",color=INK)
        ax.invert_yaxis()
    return "Shrinking intervals at the origin","Intervals sweep the unit segment repeatedly"


def phase_amplitude(a,b):
    t=np.linspace(-4,4,501)
    amplitude=np.exp(-t*t/2)
    for h,color in ((0,BLUE),(1.4,GOLD)):
        a.plot(t,amplitude*np.cos(h*t),color=color,label=fr"$\mu={h:g}$")
        b.plot(t,amplitude*np.sin(h*t),color=color)
    for ax in (a,b):
        ax.plot(t,amplitude,":",color=INK,alpha=.65)
        ax.plot(t,-amplitude,":",color=INK,alpha=.65)
        ax.set_xlabel("Frequency t",color=INK)
    legend(a)
    return "Real part of the characteristic function","Imaginary part within the same envelope"


def mass_escape(a,b):
    t=np.linspace(-4,4,501)
    for sd,color in ((1,BLUE),(3,GOLD),(8,PINK)):
        a.plot(t,np.exp(-.5*(sd*t)**2),color=color,label=fr"$\sigma={sd}$")
        b.plot(t,normal_density(t,sd=sd),color=color)
    a.scatter([0],[1],color=INK,zorder=5)
    legend(a)
    b.axvspan(-1,1,color=BLUE,alpha=.10)
    return "Pointwise limit jumps at t = 0","Mass leaves every fixed window"


def binomial_clt(a,b):
    for n,color in ((12,BLUE),(48,GOLD)):
        k=np.arange(n+1)
        z=(k-n/2)/(sqrt(n)/2)
        exact=np.cumsum(np.array([comb(n,int(j)) for j in k],dtype=float)/2.**n)
        a.step(z,exact,where="post",color=color,label=f"n = {n}")
        b.plot(z,exact-normal_cdf(z),"o-",ms=2,color=color)
        b.plot(z,exact-normal_cdf(z+1/sqrt(n)),ls="--",color=color)
    z=np.linspace(-3,3,501)
    a.plot(z,normal_cdf(z),color=INK,alpha=.6,label="Normal")
    a.set(xlim=(-3,3))
    b.set(xlim=(-3,3))
    legend(a)
    b.axhline(0,color=INK,alpha=.5)
    return "Standardized binomial CDFs","Normal errors · dashed adds continuity correction"


def dominant_term(a,b):
    x=np.linspace(-3,3,501)
    small=.22
    means=sqrt(1-small*small)
    mixture=.5*(normal_density(x,-means,small)+normal_density(x,means,small))
    a.plot(x,normal_density(x),color=INK,label="Standard normal")
    a.plot(x,mixture,color=PINK,label="One dominant sign")
    legend(a)
    b.bar([0,1],[means**2,small**2],color=[PINK,BLUE],width=.55)
    b.set(xticks=[0,1],xticklabels=["One sign","Gaussian remainder"],ylim=(0,1.1))
    return "Equal total variance, different laws","Share of total variance"


def conditional_projection(a,b):
    x=np.linspace(0,1,801)
    f=lambda t: np.sin(2*np.pi*t)+.75*t
    primitive=lambda t:-np.cos(2*np.pi*t)/(2*np.pi)+.375*t*t
    a.plot(x,f(x),color=INK)
    for n,color in ((2,GOLD),(4,BLUE)):
        edges=np.linspace(0,1,n+1)
        means=n*np.diff(primitive(edges))
        a.stairs(means,edges,color=color,label=f"{n} cells")
    legend(a)
    for n in (1,2,4,8,16,32):
        edges=np.linspace(0,1,n+1)
        means=n*np.diff(primitive(edges))
        error=np.mean((f(x)-means[np.minimum((n*x).astype(int),n-1)])**2)
        b.loglog(n,error,"o",color=GOLD)
    b.set_xlabel("Number of cells",color=INK)
    return "Average within each partition cell","Mean square error of conditional averages"


def stopped_walk(a,b):
    steps=12
    laws={False:{0:1.},True:{0:1.}}
    for j in range(steps+1):
        for stopped,color in ((False,BLUE),(True,GOLD)):
            law=laws[stopped]
            a.plot(j,sum(x*x*p for x,p in law.items()),"o",color=color,ms=4)
            if j==steps:
                points=sorted(law)
                b.bar(np.array(points)+(.16 if stopped else -.16),[law[k] for k in points],
                      width=.32,color=color,alpha=.85,label="Stopped" if stopped else "Free")
            next_law=defaultdict(float)
            for k,p in law.items():
                if stopped and abs(k)==2:
                    next_law[k]+=p
                else:
                    next_law[k-1]+=p/2
                    next_law[k+1]+=p/2
            laws[stopped]=next_law
    legend(b)
    a.set_xlabel("Step n",color=INK)
    return "Second moment · free and stopped","Final law after 12 steps"


FIGURES = {
    "1.2": birthday, "1.4": broken_stick, "2.2": countable_atoms, "2.3": uniform_to_atoms,
    "3.2": simpson, "3.3": bayes_table, "4.2": tail_sum, "4.5": sample_mean,
    "5.2": exponential_quantile, "5.3": shrinking_density, "6.2": gaussian_projection, "6.3": uniform_sum,
    "7.1": escaping_expectation, "7.2": moving_intervals, "8.1": phase_amplitude, "8.3": mass_escape,
    "9.1": binomial_clt, "9.3": dominant_term, "10.3": conditional_projection, "10.4": stopped_walk,
}

if __name__ == "__main__":
    OUT.mkdir(parents=True,exist_ok=True)
    for section,draw in FIGURES.items():
        fig,axes=analytical_layout()
        for ax,title in zip(axes,draw(*axes)):
            heading(ax,title)
        fig.savefig(OUT/f"gailv-{section}.webp",pil_kwargs={"quality":84})
        plt.close(fig)
