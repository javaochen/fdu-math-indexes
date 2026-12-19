---
chapter: 7
chapter_title: 应用
section: "7.5"
section_title: Poisson 方程
pages: "211–212"
---

### 命题 (Poisson 方程的体位势特解) @211

根据第 1 节的公式 (7.5) 式

$$u(M)=-\frac{1}{4\pi}\iiint_{D^+}\frac{\Delta u}{r_{PM}}\,\mathrm{d}\Omega_P+\frac{1}{4\pi}\iint_S\frac{1}{r_{PM}}\frac{\partial u}{\partial n}\,\mathrm{d}S_P-\frac{1}{4\pi}\iint_S u\frac{\partial}{\partial n}\left(\frac{1}{r_{PM}}\right)\mathrm{d}S_P,$$

可以猜想在体 $D^+$ 上的空间质量分布的体位势

$$U(M)=-\frac{1}{4\pi}\iiint_{D^+}\frac{F(D)}{r_{PM}}\,\mathrm{d}\Omega_P$$

应是 Poisson 方程

$$\Delta u=F(x,y,z) \tag{7.44}$$

的一个特解。事实确是如此，例如当函数 $F(x,y,z)$ 在区域 $D^+$ 内具有一阶连续偏导数时，就可以直接验证上述结论。要知其详细情况，可参阅专著[25]。

### 命题 (Poisson 方程边值问题化为 Laplace 方程边值问题) @211

这样，对于 Poisson 方程 (7.44) 的各种边值问题的求解，总可以利用上述它的特解 $U(M)$ 化为 Laplace 方程的相应边值问题求解。例如，若要在区域 $D^+$ 内求方程 (7.44) 的解 $u(M)$ 使在边界曲面 $S$ 上满足定解条件

$$u|_S=f,$$

可作代换

$$w=u-U,$$

以引进新的未知函数 $w$，则函数 $w$ 就满足 Laplace 方程，在曲面 $S$ 上所应满足的边界条件就是

$$w|_S=f-U|_S.$$

对后者，可利用第二节所述方法求出 $w$，从而也就可以得到原先 Poisson 方程的 Dirichlet 问题的解：

$$u=w+U.$$

### 命题 (Poisson 方程齐次 Dirichlet 问题的 Green 函数解) @212

特别是，考虑 Poisson 方程 (7.44) 的齐次 Dirichlet 问题

$$\begin{cases}\Delta u=F(x,y,z), & \text{点 } M(x,y,z)\in D^+,\\ u|_S=0.\end{cases} \tag{7.45}$$

假设已经知道方程 $\Delta u=0$ 关于区域 $D^+$ 的 Green 函数 $Z(M;M_1)$，它是空间内两点 $M$ 与 $M_1$ 的对称函数，具有形式

$$Z(M;M_1)=-\frac{1}{4\pi}\cdot\frac{1}{r_{MM_1}}+g(M;M_1),$$

其中 $g(M;M_1)$ 作为点 $M$ 的函数，在区域 $D^+$ 内调和，在曲面 $S$ 上满足条件

$$g\big|_S=\frac{1}{4\pi}\cdot\frac{1}{r_{MM_1}}\bigg|_S.$$

则可证明边值问题 (7.45) 的解可以表为

$$u(M)=\iiint_{D^+}Z(M;M_1)F(M_1)\,\mathrm{d}\Omega_{M_1}. \tag{7.46}$$

这个结论的证明过程，可参阅[25]。
