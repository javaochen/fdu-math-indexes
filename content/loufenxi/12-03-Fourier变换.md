---
chapter: 12
chapter_title: Fourier 级数
section: "12.3"
section_title: Fourier 变换
pages: "374–386"
---

### 注 (从 Fourier 级数到 Fourier 变换) @374

取 $T>0$，把 $f|_{[-T,T]}$ 以 $2T$ 为周期延拓，其 Fourier 级数的复形式为

$$
\sum_{n=-\infty}^{+\infty}\left(\frac{1}{2T}\int_{-T}^{T}f(y)\mathrm{e}^{-\frac{\mathrm{i}n\pi y}{T}}\,\mathrm{d}y\right)\mathrm{e}^{\frac{\mathrm{i}n\pi x}{T}}, \tag{12.3.1}
$$

它在 $(-T,T)$ 上收敛到 $f(x)$。当 $f\in C_c^2(\mathbb{R})$ 时 $x\mapsto(1+x^2)\widehat f(x)$ 有界，令 $T\to+\infty$，由控制收敛定理得

$$
f(x)=\int_{\mathbb{R}}\widehat f(y)\mathrm{e}^{2\pi\mathrm{i}xy}\,\mathrm{d}y,\qquad \forall\,x\in\mathbb{R}. \tag{12.3.4}
$$

### 定义 (Fourier 变换) @374

对 $f\in L^1(\mathbb{R})=L^1(\mathbb{R};\mathbb{C})$，称

$$
\widehat f(x)=\mathscr{F}(f)(x)=\int_{\mathbb{R}}f(y)\mathrm{e}^{-2\pi\mathrm{i}xy}\,\mathrm{d}y,\qquad x\in\mathbb{R} \tag{12.3.3}
$$

为 $f$ 的 Fourier 变换。高维时对 $f\in L^1(\mathbb{R}^n)=L^1(\mathbb{R}^n;\mathbb{C})$ 定义为

$$
\widehat f(x)=\mathscr{F}(f)(x)=\int_{\mathbb{R}^n}f(y)\mathrm{e}^{-2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y,\qquad x\in\mathbb{R}^n. \tag{12.3.5}
$$

不同文献的定义形式略有不同，但都是 $\int_{\mathbb{R}^n}\alpha f(y)\mathrm{e}^{-\beta\mathrm{i}x\cdot y}\,\mathrm{d}y$ 的形状，本质相同；(12.3.5) 的形式使变换与逆变换最具对称性。

### 定义 (速降函数) @375

称 $\mathbb{R}^n$ 上无穷次可导的复值函数 $\varphi$ 为速降函数，又称 Schwarz 函数，如果

$$
\sup_{x\in\mathbb{R}}\left|x^{\alpha}\frac{\partial^{|\beta|}\varphi}{\partial x^{\beta}}(x)\right|<+\infty,\qquad \forall\,\alpha,\beta\in\mathbb{N}^n, \tag{12.3.6}
$$

这等价于

$$
\lim_{x\to\infty}x^{\alpha}\frac{\partial^{|\beta|}\varphi}{\partial x^{\beta}}(x)=0,\qquad \forall\,\alpha,\beta\in\mathbb{N}^n. \tag{12.3.7}
$$

速降函数全体记为 $\mathscr{S}=\mathscr{S}(\mathbb{R}^n)$。原书 (12.3.6) 的 $\sup$ 下标印作 $x\in\mathbb{R}$，与 $\varphi$ 定义在 $\mathbb{R}^n$ 上不一致。

### 注 (速降函数的刻画与封闭性) @375

速降函数即各阶偏导数乘任何多项式后在无穷远处仍趋于零的光滑函数。易见 $C_c^{\infty}(\mathbb{R}^n;\mathbb{C})\subset\mathscr{S}$，$x\mapsto\mathrm{e}^{-|x|^2}$ 是速降函数；速降函数的各阶偏导函数仍为速降函数，速降函数乘多项式仍为速降函数。

### 定理 12.3.1 (导数与 Fourier 变换) @375

设 $f\in\mathscr{S}$（记 $f^{(\alpha)}=\dfrac{\partial^{|\alpha|}f}{\partial x^{\alpha}}$），则 $\widehat f\in\mathscr{S}$，且对任何多重指标 $\alpha$ 成立

$$
\frac{\partial^{|\alpha|}}{\partial x^{\alpha}}\widehat f(x)=(-2\pi\mathrm{i})^{|\alpha|}\int_{\mathbb{R}^n}y^{\alpha}f(y)\mathrm{e}^{-2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y, \tag{12.3.8}
$$

$$
\mathscr{F}\left(f^{(\alpha)}\right)(x)=(2\pi\mathrm{i})^{|\alpha|}x^{\alpha}\widehat f(x). \tag{12.3.9}
$$

一般地，对多重指标 $\alpha,\beta\in\mathbb{N}^n$ 有

$$
x^{\beta}\frac{\partial^{|\alpha|}}{\partial x^{\alpha}}\widehat f(x)=\frac{(-2\pi\mathrm{i})^{|\alpha|}}{(2\pi\mathrm{i})^{|\beta|}}\int_{\mathbb{R}^n}\frac{\partial^{|\beta|}}{\partial y^{\beta}}\left(y^{\alpha}f(y)\right)\mathrm{e}^{-2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y. \tag{12.3.10}
$$

### 定理 12.3.2 (平移变换与 Fourier 变换) @376

设 $f\in\mathscr{S}$，$x_0\in\mathbb{R}^n$，则

$$
\left(f(x_0+\cdot)\right)^{\wedge}(x)=\mathrm{e}^{2\pi\mathrm{i}\langle x_0,x\rangle}\widehat f(x),\qquad \left(\mathrm{e}^{-2\pi\mathrm{i}\langle x_0,\cdot\rangle}f(\cdot)\right)^{\wedge}(x)=\widehat f(x+x_0).
$$

原书两式指数中印作 $\langle x_0,\cdot\rangle$，按 $\langle x_0,x\rangle$ 记。

### 定义 (Fourier 逆变换) @376

$$
\check f(x)=\mathscr{F}^{-1}(f)(x)=\int_{\mathbb{R}^n}f(y)\mathrm{e}^{2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y,\qquad x\in\mathbb{R}^n, \tag{12.3.14}
$$

称为 $f$ 的 Fourier 逆变换。

### 定理 12.3.3 (Fourier 反演) @376

设 $f\in\mathscr{S}$，则

$$
f(x)=\int_{\mathbb{R}^n}\widehat f(y)\mathrm{e}^{2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y,\qquad \forall\,x\in\mathbb{R}^n. \tag{12.3.15}
$$

即速降函数上 $\mathscr{F}^{-1}\mathscr{F}f=f$。

### 定理 12.3.4 (卷积与乘积的 Fourier 变换) @377

设 $f,g\in\mathscr{S}$，则

$$
(f*g)^{\wedge}(x)=\widehat f(x)\widehat g(x),\qquad \forall\,x\in\mathbb{R}^n, \tag{12.3.17}
$$

$$
(fg)^{\wedge}(x)=\left(\widehat f*\widehat g\right)(x),\qquad \forall\,x\in\mathbb{R}^n. \tag{12.3.18}
$$

证明中用到 $\check f(x)=\widehat f(-x)$ 及 $(f*g)^{\vee}(x)=\check f(x)\check g(x)$。

### 定理 12.3.5 (内积形式的 Parseval 等式) @377

设 $f,g\in\mathscr{S}$，则

$$
\int_{\mathbb{R}^n}f(x)\overline{g(x)}\,\mathrm{d}x=\int_{\mathbb{R}^n}\widehat f(x)\overline{\widehat g(x)}\,\mathrm{d}x. \tag{12.3.20}
$$

### 定理 12.3.6 (Plancherel 定理) @378

设 $f\in\mathscr{S}$，则

$$
\int_{\mathbb{R}^n}|f(x)|^2\,\mathrm{d}x=\int_{\mathbb{R}^n}|\widehat f(x)|^2\,\mathrm{d}x. \tag{12.3.21}
$$

它是定理 12.3.5 中取 $g=f$ 的特例。

### 推论 12.3.7 (Fourier 变换的 $L^{2m}$ 估计) @378

设整数 $m\geqslant1$，$f\in\mathscr{S}$，则

$$
\|\widehat f\|_{2m}\leqslant\|f\|_{\frac{2m}{2m-1}}. \tag{12.3.22}
$$

证明由卷积的 Young 不等式（定理 8.7.7）作用于 $f$ 的 $m$ 次卷积得到。

### 定理 12.3.8 (Hausdorff–Young 不等式) @378

设 $p\in[1,2]$，$q$ 为其对偶数，则对任何 $f\in\mathscr{S}$ 成立

$$
\|\widehat f\|_q\leqslant\|f\|_p. \tag{12.3.23}
$$

它由 Marcinkiewicz 插值定理 8.9.8、$\|\widehat f\|_{\infty}\leqslant\|f\|_1$ 与 Plancherel 定理得到。

### 例 12.3.1 @378

计算 $\left(\chi_{[-\frac12,\frac12]}\right)^{\wedge}$。解：直接积分得

$$
\left(\chi_{[-\frac12,\frac12]}\right)^{\wedge}(x)=\int_{-\frac12}^{\frac12}\mathrm{e}^{-2\pi\mathrm{i}xy}\,\mathrm{d}y=\frac{\sin\pi x}{\pi x}.
$$

### 例 12.3.2 (Gauss 函数的 Fourier 变换) @379

设 $f(x)=\mathrm{e}^{-\pi|x|^2}$（$x\in\mathbb{R}^n$），计算 $\widehat f$。方法：令 $g(z)=\int_{-\infty}^{+\infty}\mathrm{e}^{-\pi y^2}\mathrm{e}^{-2\pi yz}\,\mathrm{d}y$，由 $g$ 在 $\mathbb{C}$ 内解析及解析函数唯一性得 $g(\mathrm{i}x)=\mathrm{e}^{-\pi x^2}$。结论：$\widehat f(x)=\mathrm{e}^{-\pi|x|^2}$，即 $\widehat f=f$。

### 例 12.3.3 (Weierstrass 函数) @379

设 $0<a<1$，$ba\geqslant1$，则

$$
W(x)=\sum_{n=1}^{\infty}a^n\cos b^nx,\qquad S(x)=\sum_{n=1}^{\infty}a^n\sin b^nx
$$

在 $\mathbb{R}$ 上处处连续但无处可微。特别地，$\displaystyle\sum_{n=1}^{\infty}\frac{\cos2^nx}{2^n}$ 与 $\displaystyle\sum_{n=1}^{\infty}\frac{\sin2^nx}{2^n}$ 处处连续但无处可微。方法：取 $\varphi=\check\psi$，其中 $\psi\in C_c^{\infty}$，$\psi(1)=1$，$\operatorname{supp}\psi\subseteq\left[\frac1b,b\right]$；由可导性导出 $\frac{b^k}{4\pi}a^k\mathrm{e}^{-\mathrm{i}b^kx_0}\to0$，与 $ab\geqslant1$ 矛盾。

### 注 (速降函数的各阶矩可全为零) @380

例 12.3.3 中的函数 $\varphi\in\mathscr{S}$ 不恒为零，但满足

$$
\int_{\mathbb{R}}x^n\varphi(x)\,\mathrm{d}x=0,\qquad \forall\,n\geqslant0,
$$

这与有界区间上的情形不同。

### 例 12.3.4 (处处连续但处处不 Hölder 连续) @380

$$
g(x)=\sum_{n=1}^{\infty}\frac{\cos2^nx}{n^2}
$$

在 $\mathbb{R}$ 上处处连续，但处处不满足任何 $\alpha\in(0,1)$ 阶 Hölder 条件。

### 例 12.3.5 (热传导方程的求解) @380

设 $f\in\mathscr{S}$，求解

$$
\begin{cases}u_t(t,x)=\Delta_xu(t,x), & t\geqslant0,\ x\in\mathbb{R}^n,\\ u(0,x)=f(x), & x\in\mathbb{R}^n.\end{cases} \tag{12.3.26}
$$

方法：对空间变量作 Fourier 变换得常微分方程 $\widehat u_t=-4\pi^2|x|^2\widehat u$，解得 $\widehat u(t,x)=\widehat f(x)\mathrm{e}^{-4\pi^2t|x|^2}$，再作逆变换并用例 12.3.2。结论：

$$
u(t,x)=\int_{\mathbb{R}^n}f(x-2\sqrt{\pi t}\,y)\mathrm{e}^{-\pi|y|^2}\,\mathrm{d}y,\qquad t\geqslant0,\ x\in\mathbb{R}^n, \tag{12.3.27}
$$

它确实是 (12.3.26) 的唯一解。

### 例 12.3.6 (Heisenberg 不确定性原理) @381

设 $\psi\in\mathscr{S}$ 满足 $\displaystyle\int_{\mathbb{R}^n}|\psi(x)|^2\,\mathrm{d}x=1$，则

$$
\left(\int_{\mathbb{R}^n}|x|^2|\psi(x)|^2\,\mathrm{d}x\right)\left(\int_{\mathbb{R}^n}|\xi|^2|\widehat\psi(\xi)|^2\,\mathrm{d}\xi\right)\geqslant\frac{n^2}{16\pi^2}, \tag{12.3.28}
$$

等号成立当且仅当 $\psi(x)=A\mathrm{e}^{-B|x|^2}$，其中 $B>0$，$|A|=\left(\frac{2B}{\pi}\right)^{\frac{n}{4}}$。一般地，对 $x_0,\xi_0\in\mathbb{R}^n$ 有

$$
\left(\int_{\mathbb{R}^n}|x-x_0|^2|\psi(x)|^2\,\mathrm{d}x\right)\left(\int_{\mathbb{R}^n}|\xi-\xi_0|^2|\widehat\psi(\xi)|^2\,\mathrm{d}\xi\right)\geqslant\frac{n^2}{16\pi^2}. \tag{12.3.29}
$$

### 注 (不确定性原理的概率解释) @382

量子力学中 $|\psi|^2$ 是粒子位置的概率分布，$|\widehat\psi|^2$ 是其频率（对应动量）的概率分布。$\displaystyle\int_{\mathbb{R}^3}|x-x_0|^2|\psi|^2\,\mathrm{d}x$ 越小表示位置越集中在 $x_0$ 附近；(12.3.29) 表明此时 $\displaystyle\int_{\mathbb{R}^n}|\xi-\xi_0|^2|\widehat\psi|^2\,\mathrm{d}\xi$ 越大，无论 $\xi_0$ 取何值。即位置越确定，动量越不确定，反之亦然。

## $L^1(\mathbb{R}^n)+L^2(\mathbb{R}^n)$ 上的 Fourier 变换 @382

（以下两个小标题下的内容为原书选讲内容。）

### 定义 ($L^2$ 上的 Fourier 变换) @382

设 $f\in L^2(\mathbb{R}^n)$，取 $\{f_k\}\subset\mathscr{S}$ 使 $\|f_k-f\|_{L^2(\mathbb{R}^n)}\to0$。由 Plancherel 定理，$\{\widehat f_k\}$ 是 $L^2(\mathbb{R}^n)$ 中的 Cauchy 列，从而强收敛于某 $g\in L^2$，把 $g$ 定义为 $f$ 的 Fourier 变换。$g$ 与 $\{f_k\}$ 的选取无关；若 $f\in L^1\cap L^2$，则 $g$ 几乎处处等于 $\widehat f$。

### 定义 ($L^1+L^2$ 上的 Fourier 变换) @382

若 $f\in L^1(\mathbb{R}^n)+L^2(\mathbb{R}^n)$，即存在 $f_1\in L^1$、$f_2\in L^2$ 使 $f=f_1+f_2$，定义 $\widehat f=\widehat f_1+\widehat f_2$；此定义与 $f_1,f_2$ 的选取无关。当 $p\in(1,2)$ 时 $L^p\subset L^1+L^2$，由 Hausdorff–Young 不等式，若 $\{\varphi_k\}\subset\mathscr{S}$ 在 $L^p$ 中强收敛于 $f$，则 $\{\widehat\varphi_k\}$ 在 $L^{p'}$ 中强收敛于某 $g$，且 $g$ 几乎处处等于 $\widehat f$。

### 注 (推广后仍无条件成立的性质) @383

(1) 对 $f\in L^1+L^2$ 与 $x_0\in\mathbb{R}^n$，平移公式与定理 12.3.2 相同；(2) 对 $f\in L^2(\mathbb{R}^n)$，Plancherel 等式成立；(3) 对 $p\in[1,2]$ 与 $f\in L^p(\mathbb{R}^n)$，$\|\widehat f\|_{p'}\leqslant\|f\|_p$；(4) 当 $\|\psi\|_{L^2(\mathbb{R}^n)}=1$ 时，(12.3.28) 成立。原书 (1) 的条件印作 $f\in L^1(\mathbb{R})+L^2(\mathbb{R}^2)$。

### 注 (需附加条件的运算性质) @383

在一定条件下可建立：(5) 记 $g(x)=x^{\alpha}f(x)$，则 $\dfrac{\partial^{|\alpha|}\widehat f}{\partial x^{\alpha}}=(-2\pi\mathrm{i})^{|\alpha|}\widehat g$；(6) 对任何 $\alpha\in\mathbb{N}^n$，$(f^{(\alpha)})^{\wedge}(x)=(2\pi\mathrm{i})^{|\alpha|}x^{\alpha}\widehat f(x)$（a.e. $x\in\mathbb{R}^n$）；(7) $(f*g)^{\wedge}=\widehat f\widehat g$，$(fg)^{\wedge}=\widehat f*\widehat g$，这时同时涉及变换与卷积的推广。

### 注 (反演推广的困难) @383

反演式 $f(x)=\displaystyle\int_{\mathbb{R}^n}\widehat f(y)\mathrm{e}^{2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y$（a.e.）的推广有相当大困难：除要求 $f\in L^1+L^2$ 且 $\widehat f\in L^1$ 外，还需更强的条件。对 $f\in L^2(\mathbb{R}^n)$，若 $\{g_k\}\subset\mathscr{S}$ 在 $L^2$ 中强收敛于 $\widehat f$，则 $\{\check g_k\}$ 在 $L^2$ 中强收敛于 $f$；但对 $p\in[1,2]$，$f\in L^p$ 只保证 $\widehat f\in L^{p'}$，不能保证相应的 $\{\check g_k\}$ 在 $L^p$ 中强收敛于 $f$。

## Borwein 积分 @383

### 定义 (函数集 $X_a$) @384

对 $a>0$，定义 $\mathbb{R}$ 上的函数集

$$
X_a=\left\{f\ \middle|\ f\ \text{非负，偶},\ \operatorname{supp}f=\left[-\frac{a}{2},\frac{a}{2}\right],\ f\ \text{在}\ \left(-\frac{a}{2},\frac{a}{2}\right)\ \text{内 Lipschitz 连续}\right\}.
$$

### 注 ($X_a$ 的基本性质) @384

(1) 若 $a,b>0$，$f\in X_a$，$g\in X_b$，则 $f*g\in X_{a+b}$，且

$$
\int_{\mathbb{R}}(f*g)(x)\,\mathrm{d}x=\int_{\mathbb{R}}f(x)\,\mathrm{d}x\int_{\mathbb{R}}g(x)\,\mathrm{d}x,
$$

即 $(f*g)^{\wedge}(0)=\widehat f(0)\widehat g(0)$。

(2) 若 $f\in X_a$，则 $\widehat f$ 是实函数，且 $\displaystyle\int_{\mathbb{R}}\widehat f(x)\,\mathrm{d}x=f(0)$。

### 定理 (Borwein 积分恒等式) @384

设 $a_k>0\ (1\leqslant k\leqslant n)$，$a_0=1$，$h_a=\dfrac{1}{a}\chi_{(-\frac{a}{2},\frac{a}{2})}$，$f_k=h_{a_k}$，$A=\sum_{k=1}^{n}a_k$。则 $f_k\in X_{a_k}$，$\displaystyle\int_{\mathbb{R}}h_a=1$，$\widehat h_a(x)=\dfrac{\sin a\pi x}{a\pi x}$，且 $F=f_1*\cdots*f_n\in X_A$，$\displaystyle\int_{-A/2}^{A/2}F=1$。于是

$$
\frac{2}{\pi}\int_0^{+\infty}\frac{\sin x}{x}\cdot\frac{\sin a_1x}{a_1x}\cdots\frac{\sin a_nx}{a_nx}\,\mathrm{d}x=\int_{-\frac12}^{\frac12}F(t)\,\mathrm{d}t,
$$

右端当且仅当 $A\leqslant1$ 时为 $1$；当 $A>1$ 时小于 $1$。

### 推论 (Borwein 积分的整数特例) @384

取 $a_j=\dfrac{1}{100j+1}$，令

$$
n=\max\left\{k\ \middle|\ \sum_{j=1}^{k}\frac{1}{100j+1}\leqslant1\right\}\approx1.53411787\times10^{43},
$$

则对非负整数 $k$，当且仅当 $k\leqslant n$ 时

$$
\int_0^{+\infty}\frac{\sin x}{x}\cdot\frac{\sin\frac{x}{101}}{\frac{x}{101}}\cdots\frac{\sin\frac{x}{100k+1}}{\frac{x}{100k+1}}\,\mathrm{d}x=\frac{\pi}{2}. \tag{12.3.31}
$$

### 定理 (Borwein 积分的一般形式) @385

任取 $g_1,\cdots,g_n\in X_1$ 满足 $\displaystyle\int_{-\frac12}^{\frac12}g_k(x)\,\mathrm{d}x=1$，$a_1,\cdots,a_n>0$，则当且仅当 $a_1+\cdots+a_n\leqslant1$ 时成立

$$
\int_0^{\infty}\frac{\sin x}{x}\,\widehat g_1\left(\frac{a_1x}{\pi}\right)\widehat g_2\left(\frac{a_2x}{\pi}\right)\cdots\widehat g_n\left(\frac{a_nx}{\pi}\right)\mathrm{d}x=\frac{\pi}{2}. \tag{12.3.32}
$$

### 注 (由 $g$ 计算 $\widehat g$ 的对照表) @385

取上式中 $X_1$ 内的四个 $g$，对应的 $\widehat g$ 如下：

| $g(x)$ | $\widehat g(x)$ |
| --- | --- |
| $\frac{\pi\cos\pi x}{2}\chi_{(-\frac12,\frac12)}(x)$ | $\frac{\cos\pi x}{1-4x^2}$ |
| $\frac{\cos x}{2\sin\frac12}\chi_{(-\frac12,\frac12)}(x)$ | $\frac{1}{2\sin\frac12}\left(\frac{\sin\frac{2\pi x+1}{2}}{2\pi x+1}+\frac{\sin\frac{2\pi x-1}{2}}{2\pi x-1}\right)$ |
| $\frac{\pi}{2}|\sin\pi x|\chi_{(-\frac12,\frac12)}(x)$ | $\frac{1-2x\sin\pi x}{1-4x^2}$ |
| $\frac{3(1-4x^2)}{2}\chi_{(-\frac12,\frac12)}(x)$ | $\frac{3\sin\pi x-3\pi x\cos\pi x}{\pi^3x^3}$ |

### 定理 (由对照表导出的四个 Borwein 积分) @385

对正数 $a_1,\cdots,a_n$，当且仅当 $a_1+\cdots+a_n\leqslant1$ 时成立

$$
\int_0^{\infty}\frac{\sin x}{x}\cdot\frac{\pi^2\cos a_1x}{\pi^2-4a_1^2x^2}\cdots\frac{\pi^2\cos a_nx}{\pi^2-4a_n^2x^2}\,\mathrm{d}x=\frac{\pi}{2}, \tag{12.3.33}
$$

$$
\frac{1}{2^n\sin^n\frac12}\int_0^{\infty}\frac{\sin x}{x}\prod_{k=1}^{n}\left(\frac{\sin\frac{2a_kx+1}{2}}{2a_kx+1}+\frac{\sin\frac{2a_kx-1}{2}}{2a_kx-1}\right)\mathrm{d}x=\frac{\pi}{2}, \tag{12.3.34}
$$

$$
\int_0^{\infty}\frac{\sin x}{x}\cdot\frac{\pi^2-2a_1\pi x\sin a_1x}{\pi^2-4a_1^2x^2}\cdots\frac{\pi^2-2a_n\pi x\sin a_nx}{\pi^2-4a_n^2x^2}\,\mathrm{d}x=\frac{\pi}{2}, \tag{12.3.35}
$$

$$
3^n\int_0^{\infty}\frac{\sin x}{x}\cdot\frac{\sin a_1x-a_1x\cos a_1x}{a_1^3x^3}\cdots\frac{\sin a_nx-a_nx\cos a_nx}{a_n^3x^3}\,\mathrm{d}x=\frac{\pi}{2}. \tag{12.3.36}
$$
