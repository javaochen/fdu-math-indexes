---
chapter: 12
chapter_title: Fourier 级数
section: "12.2"
section_title: Fourier 级数的收敛性
pages: "356–373"
---

### 定义 (Fourier 级数的部分和) @356

对 $f\in L^1_\#(\mathbb{R})$，设其 Fourier 级数为

$$
f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx), \tag{12.2.1}
$$

其部分和记为

$$
S_n(f;x)=a_0+\sum_{k=1}^{n}(a_k\cos kx+b_k\sin kx). \tag{12.2.2}
$$

原书此式常数项印作 $a_0$，按 (12.2.1) 及积分表示的首项应为 $a_0/2$。

### 定义 (Dirichlet 积分与 Dirichlet 核) @356

利用 $\dfrac{1}{2}+\sum_{k=1}^{n}\cos kx=\dfrac{\sin\left(n+\frac{1}{2}\right)x}{2\sin\frac{x}{2}}\ (x\neq2k\pi)$，部分和化为

$$
S_n(f;x)=\frac{1}{\pi}\int_{-\pi}^{\pi}f(\theta+x)\frac{\sin\left(n+\frac{1}{2}\right)\theta}{2\sin\frac{\theta}{2}}\,\mathrm{d}\theta. \tag{12.2.3}
$$

利用被积函数的周期性与对称性，又可写成

$$
S_n(f;x)=\frac{1}{\pi}\int_0^{\pi}\bigl(f(x+\theta)+f(x-\theta)\bigr)\frac{\sin\left(n+\frac{1}{2}\right)\theta}{2\sin\frac{\theta}{2}}\,\mathrm{d}\theta,\qquad \forall n\geqslant0,\ x\in\mathbb{R}. \tag{12.2.4}
$$

(12.2.3) 式中的积分称为 Dirichlet 积分，函数 $\dfrac{\sin\left(n+\frac{1}{2}\right)\theta}{2\pi\sin\frac{\theta}{2}}$ 称为 Dirichlet 核；由 (12.2.2) 积分或 (12.2.4) 中令 $f=1$ 得

$$
\frac{1}{\pi}\int_0^{\pi}\frac{\sin\left(n+\frac{1}{2}\right)\theta}{\sin\frac{\theta}{2}}\,\mathrm{d}\theta=1,\qquad \forall n\geqslant0. \tag{12.2.5}
$$

### 注 (部分和与常数之差) @357

对 $A\in\mathbb{R}$，有

$$
S_n(f;x)-A=\frac{1}{\pi}\int_0^{\pi}\bigl(f(x+\theta)+f(x-\theta)-2A\bigr)\frac{\sin\left(n+\frac{1}{2}\right)\theta}{2\sin\frac{\theta}{2}}\,\mathrm{d}\theta. \tag{12.2.6}
$$

## 局部性原理 @357

### 定理 12.2.1 (局部性原理) @357

设 $f\in L^1_\#(\mathbb{R})$，则任取 $\delta\in(0,\pi)$，$f$ 的 Fourier 级数在点 $x$ 处是否收敛及级数的和均只与 $f$ 在 $(x-\delta,x+\delta)$ 内的值有关。

## 收敛性定理 @357

### 定理 12.2.2 (Dini–Lipchitz 判别法) @357

设 $f\in L^1_\#(\mathbb{R})$，$x_0\in\mathbb{R}$。若 $f(x_0^+)$ 与 $f(x_0^-)$ 均存在，且存在 $\alpha\in(0,1)$、$M>0$、$\delta\in(0,\pi)$ 使 $f$ 在 $x_0$ 附近满足 Hölder 条件

$$
\begin{cases}\left|f(x)-f(x_0^+)\right|\leqslant M|x-x_0|^{\alpha}, & \forall x\in(x_0,x_0+\delta),\\[2pt] \left|f(y)-f(x_0^-)\right|\leqslant M|y-x_0|^{\alpha}, & \forall y\in(x_0-\delta,x_0),\end{cases} \tag{12.2.8}
$$

则

$$
\lim_{n\to+\infty}S_n(f;x_0)=\frac{f(x_0^+)+f(x_0^-)}{2}. \tag{12.2.9}
$$

### 引理 12.2.3 (Dirichlet 引理) @358

设 $\delta>0$，$f$ 在 $[0,\delta]$ 上单调，则

$$
\lim_{p\to\infty}\int_0^{\delta}\frac{f(x)-f(0^+)}{x}\sin px\,\mathrm{d}x=0. \tag{12.2.10}
$$

### 定理 12.2.4 (Dirichlet–Jordan 判别法) @358

设 $f\in L^1_\#(\mathbb{R})$，$x_0\in\mathbb{R}$，且存在 $\delta\in(0,\pi)$ 使 $f$ 在 $[x_0-\delta,x_0+\delta]$ 上是两个单调函数之和，则 (12.2.9) 式成立。

## Fourier 级数的逐项可积性 @359

### 定理 12.2.5 (Fourier 级数的逐项可积性) @359

设 $f\in L^1_\#(\mathbb{R})$，其 Fourier 级数为 (12.2.1) 式，则 $\sum_{n=1}^{\infty}\dfrac{b_n}{n}$ 收敛，且对任何 $x\in\mathbb{R}$ 有

$$
\int_0^{x}f(t)\,\mathrm{d}t=\frac{a_0x}{2}+\sum_{n=1}^{\infty}\int_0^{x}(a_n\cos nt+b_n\sin nt)\,\mathrm{d}t, \tag{12.2.13}
$$

即

$$
\int_0^{x}f(t)\,\mathrm{d}t=\frac{a_0x}{2}+\sum_{n=1}^{\infty}\frac{b_n}{n}+\sum_{n=1}^{\infty}\left(-\frac{b_n\cos nx}{n}+\frac{a_n\sin nx}{n}\right). \tag{12.2.14}
$$

## 非 Fourier 级数而逐点收敛的三角级数 @360

### 例 (处处收敛但非 Fourier 级数的三角级数) @360

定理 12.2.5 表明存在处处收敛但不是 Fourier 级数的三角级数：$\sum_{n=2}^{\infty}\dfrac{\sin nx}{\ln n}$ 在 $\mathbb{R}$ 上处处收敛，而 $\sum_{n=2}^{\infty}\dfrac{1}{n\ln n}$ 发散，故它不是 Fourier 级数；也可直接证明其和 $S$ 在 $[0,2\pi]$ 上不是 Lebesgue 可积的。

## Fourier 级数的一致收敛性 @361

### 引理 12.2.6 @361

设 $g$ 是 $[a,b]\times[c,d]$ 上的连续函数，则

$$
\lim_{p\to\infty}\sup_{x\in[a,b]}\left|\int_c^{d}g(x,t)\sin pt\,\mathrm{d}t\right|=0. \tag{12.2.17}
$$

### 定理 12.2.7 (Hölder 连续函数的一致收敛性) @361

设 $f$ 以 $2\pi$ 为周期且 Hölder 连续，则 $f$ 的 Fourier 级数一致收敛到 $f$。

### 定理 12.2.8 (两个单调函数之和的一致收敛性) @362

设 $f\in C_\#(\mathbb{R})$，且 $f$ 为两个单调函数之和，则 $f$ 的 Fourier 级数一致收敛到 $f$。

### 注 (Weierstrass 第二逼近定理) @363

利用定理 12.2.7 和定理 12.2.8 都可以证明 Weierstrass 第二逼近定理。

## Fourier 级数的奇异性 @363

### 注 (连续不足以保证收敛) @363

$f$ 的连续性不足以保证其 Fourier 级数收敛。据 Fikhtengol'tz《微积分学教程》，关于 Fourier 级数奇异性的例子最早由 Du Bois-Reymond（1876）给出；Lebesgue（1906）给出了一个连续函数的例子，其 Fourier 级数处处收敛但不一致收敛。

## Fejér 积分 @363

### 定义 (Cesàro 平均、Fejér 积分与 Fejér 核) @363

对 Fourier 级数的部分和作平均，得

$$
\sigma_n(f;x)=\frac{1}{n}\sum_{k=0}^{n-1}S_k(f;x)=\frac{1}{2n\pi}\int_{-\pi}^{\pi}f(x+t)\left(\frac{\sin\frac{nt}{2}}{\sin\frac{t}{2}}\right)^2\mathrm{d}t,\qquad n\geqslant1. \tag{12.2.18}
$$

其中的积分称为 Fejér 积分，函数 $\dfrac{1}{2n\pi}\left(\dfrac{\sin\frac{nt}{2}}{\sin\frac{t}{2}}\right)^2$ 称为 Fejér 核；令 $f\equiv1$ 得

$$
\frac{1}{n\pi}\int_0^{\pi}\left(\frac{\sin\frac{nt}{2}}{\sin\frac{t}{2}}\right)^2\mathrm{d}t=1,\qquad \forall n\geqslant1. \tag{12.2.19}
$$

### 定理 12.2.9 (Fejér 定理) @363

设 $f\in L^1_\#(\mathbb{R})$，$x_0\in\mathbb{R}$。若 $f(x_0^+)$ 与 $f(x_0^-)$ 存在，则

$$
\lim_{n\to+\infty}\sigma_n(f;x_0)=\frac{f(x_0^+)+f(x_0^-)}{2}. \tag{12.2.20}
$$

### 定理 12.2.10 (Fejér 积分的一致收敛性) @364

设 $f\in C_\#(\mathbb{R})$，则 $\sigma_n(f;\cdot)$ 一致收敛到 $f(\cdot)$。

### 注 (Fejér 积分优于 Dirichlet 积分之处) @364

定理 12.2.10 蕴含 Weierstrass 第二逼近定理。由 Stolz 定理，若 $S_n(f;x)$ 收敛到 $A$，则 $\sigma_n(f;x)$ 也收敛到 $A$，故若 $f$ 的 Fourier 级数在某连续点 $x_0$ 收敛，则必收敛到 $f(x_0)$。两种积分均为 $1$ 且都具有局部性，但 Dirichlet 核的绝对值在 $[-\pi,\pi]$ 上的积分无界，Fejér 核非负，其绝对值积分即有界。

## 平方可积函数 Fourier 级数的性质 @365

### 定义 (标准正交系及其 Fourier 系数) @365

称 $[0,2\pi]$ 上平方可积的函数列 $\{\psi_n\}_{n=0}^{\infty}$ 为标准正交（函数）系，如果

$$
\int_0^{2\pi}\psi_k(x)\psi_j(x)\,\mathrm{d}x=\begin{cases}1, & k=j,\\ 0, & k\neq j,\end{cases}\qquad k,j\geqslant0. \tag{12.2.23}
$$

对 $f\in L^2[0,2\pi]$，令 $c_n=\int_0^{2\pi}f(x)\psi_n(x)\,\mathrm{d}x\ (n=0,1,2,\cdots)$，则称 $\sum_{n=0}^{\infty}c_n\psi_n$ 为 $f$ 对应于 $\{\psi_n\}_{n=0}^{\infty}$ 的 Fourier 级数，$\{c_n\}$ 为 $f$ 的 Fourier 系数。

### 定理 (最佳均方逼近) @365

对任何数列 $\{\beta_n\}_{n=0}^{\infty}$ 有

$$
\int_0^{2\pi}\left|f(x)-\sum_{k=0}^{n}\beta_k\psi_k(x)\right|^2\mathrm{d}x=\int_0^{2\pi}\left|f(x)-\sum_{k=0}^{n}c_k\psi_k(x)\right|^2\mathrm{d}x+\sum_{k=0}^{n}\left|c_k-\beta_k\right|^2. \tag{12.2.25}
$$

故用 $\psi_0,\psi_1,\cdots,\psi_n$ 的线性组合最小化 $\left\|f-\sum\beta_k\psi_k\right\|_{L^2[0,2\pi]}$ 时，最佳当且仅当 $\beta_k=c_k\ (k=0,1,\cdots,n)$，即 Fourier 级数具有最佳均方逼近性质。

### 定理 (Bessel 不等式) @366

由正交性展开平方得

$$
\int_0^{2\pi}\left|f(x)-\sum_{k=0}^{n}c_k\psi_k(x)\right|^2\mathrm{d}x=\int_0^{2\pi}|f(x)|^2\,\mathrm{d}x-\sum_{k=0}^{n}|c_k|^2, \tag{12.2.26}
$$

从而 $\sum_{k=0}^{n}|c_k|^2\leqslant\int_0^{2\pi}|f(x)|^2\mathrm{d}x$，令 $n\to\infty$ 得 Bessel 不等式

$$
\sum_{n=0}^{\infty}|c_n|^2\leqslant\int_0^{2\pi}|f(x)|^2\,\mathrm{d}x. \tag{12.2.29}
$$

对三角函数系 $\dfrac{1}{\sqrt{2\pi}},\dfrac{\sin x}{\sqrt{\pi}},\dfrac{\cos x}{\sqrt{\pi}},\dfrac{\sin2x}{\sqrt{\pi}},\dfrac{\cos2x}{\sqrt{\pi}},\cdots$，即

$$
\frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)\leqslant\frac{1}{\pi}\int_0^{2\pi}|f(x)|^2\,\mathrm{d}x. \tag{12.2.31}
$$

### 定理 12.2.11 (平方可积函数的 Fourier 级数) @366

设 $f,g\in L^2[0,2\pi]$，其 Fourier 级数依次为

$$
f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx), \tag{12.2.32}
$$

$$
g(x)\sim\frac{\alpha_0}{2}+\sum_{n=1}^{\infty}(\alpha_n\cos nx+\beta_n\sin nx), \tag{12.2.33}
$$

则

$$
\lim_{n\to+\infty}\int_0^{2\pi}\left|S_n(f;x)-f(x)\right|^2\mathrm{d}x=0, \tag{12.2.34}
$$

$$
\frac{1}{\pi}\int_0^{2\pi}f(x)g(x)\,\mathrm{d}x=\frac{a_0\alpha_0}{2}+\sum_{n=1}^{\infty}(a_n\alpha_n+b_n\beta_n); \tag{12.2.35}
$$

特别地成立 Parseval 等式

$$
\frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)=\frac{1}{\pi}\int_0^{2\pi}|f(x)|^2\,\mathrm{d}x. \tag{12.2.36}
$$

## $p$ 次可积函数 Fourier 级数的性质 @367

### 注 ($L^p$ 中 Fejér 平均与部分和的收敛性) @367

对任何 $p\in[1,+\infty)$，若 $f\in L^p[0,2\pi]$，则 $\sigma_n(f;\cdot)$ 在 $L^p[0,2\pi]$ 意义下收敛到 $f(\cdot)$，即 $\lim\limits_{n\to+\infty}\|\sigma_n(f;\cdot)-f(\cdot)\|_{L^p[0,2\pi]}=0$。但 $p\neq2$ 时 $\lim\limits_{n\to+\infty}\|S_n(f;\cdot)-f(\cdot)\|_{L^p[0,2\pi]}=0$ 是否对一切 $f\in L^p[0,2\pi]$ 成立是相当困难的问题：$p=1$ 时不成立，$p=+\infty$ 时也不成立（否则蕴含一致收敛），而 $p\in(1,+\infty)$ 时成立。

### 定理 12.2.12 (推广的逐项积分定理) @368

设 $p,q>1$ 为对偶数，$f\in L^p_\#(\mathbb{R})$ 的 Fourier 级数为 (12.2.32)，又设 $g\in L^q_{\mathrm{loc}}(\mathbb{R})$，则对任何 $x\in\mathbb{R}$ 成立

$$
\int_0^{x}f(t)g(t)\,\mathrm{d}t=\frac{a_0}{2}\int_0^{x}g(t)\,\mathrm{d}t+\sum_{n=1}^{\infty}\int_0^{x}(a_n\cos nt+b_n\sin nt)g(t)\,\mathrm{d}t. \tag{12.2.42}
$$

特别地，若 $g\in L^q_\#(\mathbb{R})$ 且其 Fourier 级数为 (12.2.33)，则 (12.2.35) 式成立。

### 定理 12.2.13 @369

设 $f\in L^1_\#(\mathbb{R})$ 的 Fourier 级数为 (12.2.32)，又设 $g$ 在 $[a,b]$ 上单调，或存在 $\alpha\in(0,1)$ 使 $g\in C^{\alpha}[a,b]$，则

$$
\int_a^{b}f(x)g(x)\,\mathrm{d}x=\frac{a_0}{2}\int_a^{b}g(x)\,\mathrm{d}x+\sum_{n=1}^{\infty}\int_a^{b}(a_n\cos nx+b_n\sin nx)g(x)\,\mathrm{d}x. \tag{12.2.43}
$$

### 例 12.2.1 @370

利用例 12.1.1 及定理 12.2.4 或定理 12.2.2，得

$$
\sum_{n=1}^{\infty}\frac{\sin nx}{n}=\frac{\pi-x}{2},\qquad x\in(0,2\pi). \tag{12.2.44}
$$

### 例 12.2.2 @370

利用 Fourier 级数计算 $\sum_{n=1}^{\infty}\dfrac{1}{n^2}$、$\sum_{n=1}^{\infty}\dfrac{1}{n^4}$。对 (12.2.44) 在 $[0,x]$ 上逐项积分得 $\dfrac{2\pi x-x^2}{4}=\sum_{n=1}^{\infty}\dfrac{1-\cos nx}{n^2}$；再积分或对 (12.2.44) 用 Parseval 等式得 $\sum\dfrac{1}{n^2}=\dfrac{\pi^2}{6}$，并有

$$
\sum_{n=1}^{\infty}\frac{\cos nx}{n^2}=\frac{\pi^2}{6}-\frac{x(2\pi-x)}{4},\qquad x\in[0,2\pi]. \tag{12.2.45}
$$

将其积分两次得 $\sum_{n=1}^{\infty}\dfrac{1-\cos nx}{n^4}=\dfrac{x^2(2\pi-x)^2}{48}$，再积分或用 Parseval 等式得 $\sum_{n=1}^{\infty}\dfrac{1}{n^4}=\dfrac{\pi^4}{90}$。

### 例 12.2.3 @371

设 $\alpha\neq0$，由例 12.1.3 及 Fourier 级数的收敛性，

$$
\sum_{n=1}^{\infty}\frac{1}{n^2+\alpha^2}=-\frac{1}{2\alpha^2}+\frac{\pi}{2\alpha}\tanh(\alpha\pi).
$$

### 例 12.2.4 @371

设 $\alpha$ 非整，由例 12.1.4 及 Fourier 级数的收敛性，

$$
\sum_{n=1}^{\infty}\frac{1}{n^2-\alpha^2}=\frac{1}{2\alpha^2}-\frac{\pi\cot(\alpha\pi)}{2\alpha}.
$$

例 10.4.5 中曾得到上式对 $\alpha\in(0,1)$ 成立。

### 例 12.2.5 (热传导方程) @371

设 $f\in C(\mathbb{R})$ 以 $1$ 为周期，求解关于 $x$ 的周期解：

$$
\begin{cases}u_t(t,x)=u_{xx}(t,x), & t\geqslant0,\ x\in\mathbb{R},\\ u(0,x)=f(x), & x\in\mathbb{R}.\end{cases} \tag{12.2.47}
$$

用分离变量法，$\varphi''=C\varphi$ 有周期为 $1$ 的非平凡解的充要条件是 $C=-4n^2\pi^2$，得形式解

$$
u(t,x)=a_0+\sum_{n=1}^{\infty}\mathrm{e}^{-4n^2\pi^2t}(a_n\cos2n\pi x+b_n\sin2n\pi x), \tag{12.2.48}
$$

其中系数由初值条件

$$
f(x)=u(0,x)=a_0+\sum_{n=1}^{\infty}(a_n\cos2n\pi x+b_n\sin2n\pi x) \tag{12.2.49}
$$

确定；在何种条件下 (12.2.48)—(12.2.49) 给出唯一解，本书不展开讨论。
