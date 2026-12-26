"""Generate the first labelled figures for the Functional Analysis sections."""

from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Circle, Polygon, Rectangle


OUT = Path(__file__).resolve().parents[1] / "site/assets/section-figures"
PAPER, INK, BLUE, GOLD = "#141d2a", "#eff5f7", "#7cdede", "#f3bd77"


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
    left.text(0,-1.22,r"$f(x,0)=x$",color=GOLD,ha="center",fontsize=14)
    right.add_patch(Rectangle((-1,-1),2,2,facecolor="#214860",edgecolor=BLUE))
    right.plot([1,1],[-1,1],color=GOLD,lw=3)
    right.scatter([1]*3,[-1,0,1],s=24,color=INK,zorder=3)
    right.text(0,-1.22,r"$a=1,\quad -1\leq b\leq1$",color=GOLD,ha="center",fontsize=14)
    fig.text(.5,.5,r"$\longrightarrow$",color=INK,ha="center",fontsize=22)
    return fig


def shift_spectra():
    fig, axes = layout(2)
    for ax, title, explanation in zip(
        axes, (r"$S$ / Forward shift", r"$S^*$ / Backward shift"),
        ("Residual spectrum", "Point spectrum")
    ):
        ax.add_patch(Circle((0,0),1,facecolor="#214860",edgecolor=BLUE,linewidth=2))
        ax.axhline(0,color="#48657c",lw=.8)
        ax.scatter([.55],[0],color=GOLD,zorder=4)
        ax.text(.55,.12,r"$\lambda$",ha="center",color=GOLD,fontsize=14)
        ax.text(0,-.58,explanation,ha="center",color=INK,fontsize=12)
        ax.text(0,-1.21,"Boundary · Continuous spectrum",ha="center",color=BLUE,fontsize=10)
        heading(ax,title)
    fig.text(.5,.08,r"$k_\lambda=(1,\lambda,\lambda^2,\ldots),\quad S^*k_\lambda=\lambda k_\lambda$",
             color=GOLD, fontsize=13, ha="center")
    return fig


def fredholm():
    fig, axes = layout(3)
    t = np.linspace(0,2*np.pi,361)
    for ax, lam in zip(axes, (.3,1,1.7)):
        x,y = (1-lam)*np.cos(t),np.sin(t)
        ax.plot(x,y,color=BLUE,lw=2.3)
        ax.scatter([1-lam],[0],color=GOLD,zorder=4,s=33)
        heading(ax,fr"$\lambda={lam:g}$")
        ax.text(0,-1.27,fr"$1-\lambda={1-lam:.1f}$",color=GOLD,ha="center",fontsize=13)
    fig.text(.5,.08,r"$(I-\lambda P)(x,y)=((1-\lambda)x,y)$",
             color=INK,fontsize=14,ha="center")
    return fig


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    for section, draw in (("2.3",hahn_banach),("4.1",shift_spectra),("4.3",fredholm)):
        figure=draw()
        figure.savefig(OUT/f"fanhan-{section}.webp", pil_kwargs={"quality":85})
        plt.close(figure)
