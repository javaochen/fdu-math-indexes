---
chapter: 8
chapter_title: 积分
section: "8.4"
section_title: Newton–Leibniz 公式
pages: "51–63"
---

### 定理 8.4.1 (Newton–Leibniz 公式) @51

设实值函数 $F$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导且导函数 $f$ 有界，则

$$\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)\equiv F(x)\Big|_a^b. \tag{8.4.1}$$

这是微分与积分之间的桥梁，即微积分基本定理。

### 注 8.4.1 (Riemann 可积情形的证明) @51

若 $f$ 在 $[a,b]$ 上 Riemann 可积，则取 $n$ 等分，由微分中值定理有 $\xi_{n,k}\in\left(a+\frac{(k-1)(b-a)}{n},\,a+\frac{k(b-a)}{n}\right)$ 使

$$F(b)-F(a)=\sum_{k=1}^{n}f(\xi_{n,k})\frac{b-a}{n},$$

令 $n\to+\infty$ 即得 (8.4.1)。但定理 8.4.1 的条件不能保证 $f$ 在 $[a,b]$ 上 Riemann 可积。

### 注 (公式的直观：速度与面积) @52

设 $s(t)$ 为质点在时刻 $t$ 的位移，$v=s'$，则 $t_0$ 到 $T>t_0$ 的位移为

$$\int_{t_0}^{T}v(t)\,\mathrm{d}t=s(T)-s(t_0). \tag{8.4.2}$$

几何上，对非负连续 $f$，$S(x)=\int_a^x f(t)\,\mathrm{d}t$ 是 $[a,x]$ 上曲边梯形的面积，$\Delta S\approx f(x)\Delta x$，故 $S'=f$。

### 定理 8.4.2 (连续函数的变上限积分) @52

设实值函数 $f$ 在 $[a,b]$ 上连续，则

$$\frac{\mathrm{d}}{\mathrm{d}x}\int_a^x f(t)\,\mathrm{d}t=f(x),\qquad \forall x\in[a,b]. \tag{8.4.3}$$

端点处按单侧导数理解。因此区间上的连续函数一定有原函数。

### 命题 8.4.3 (变上限积分在连续点处可导) @53

设实值函数 $f$ 在 $[a,b]$ 上可积，在点 $x_0\in[a,b]$ 处连续，则 $F(x)=\int_a^x f(t)\,\mathrm{d}t$ 在 $x_0$ 处可导，且 $F'(x_0)=f(x_0)$。

### 定理 8.4.4 (变限积分求导) @53

设 $f$ 在 $[a,b]$ 上连续，$p,q$ 为 $[\alpha,\beta]$ 上取值于 $[a,b]$ 的可导函数，则在 $[\alpha,\beta]$ 上

$$\frac{\mathrm{d}}{\mathrm{d}x}\int_{q(x)}^{p(x)}f(t)\,\mathrm{d}t=f(p(x))p'(x)-f(q(x))q'(x). \tag{8.4.4}$$

### 注 (含参积分求导公式的特例) @53

在定理 8.4.4 的条件下，若 $f(x,t)=\sum\limits_{k=1}^{m}f_k(t)P_k(x)$，其中 $f_k$ 连续、$P_k$ 为多项式，则

$$\frac{\mathrm{d}}{\mathrm{d}x}\int_{q(x)}^{p(x)}f(x,t)\,\mathrm{d}t=f(p(x))p'(x)-f(q(x))q'(x)+\int_{q(x)}^{p(x)}f_x(x,t)\,\mathrm{d}t. \tag{8.4.5}$$

它是今后含参变量积分求导公式 (10.3.13) 的特例。

### 例 8.4.1 (原函数须在整个区间上有效) @53

计算 $\int_{-1}^{1}\frac{1}{1+x^2}\,\mathrm{d}x$。由 $(\arctan x)'=\frac{1}{1+x^2}$ 得

$$\int_{-1}^{1}\frac{\mathrm{d}x}{1+x^2}=\arctan x\Big|_{-1}^{1}=\frac{\pi}{2}. \tag{8.4.6}$$

而 $-\arctan\frac{1}{x}$ 在 $x=0$ 处间断，不是 $[-1,1]$ 上的原函数，用它算得 $-\frac{\pi}{2}$ 是错的；分 $[-1,0]$ 与 $[0,1]$、以单侧极限作端点函数值虽可算对，但不值得推荐。

## 定积分的分部积分 @54

### 定理 8.4.5 (定积分的分部积分) @54

设实值函数 $F,G$ 在 $[a,b]$ 上可导，且 $F',G'\in L^1[a,b]$，则

$$\int_a^b F(x)G'(x)\,\mathrm{d}x=F(x)G(x)\Big|_a^b-\int_a^b F'(x)G(x)\,\mathrm{d}x. \tag{8.4.9}$$

### 例 8.4.2 (Wallis 型积分) @55

设 $n\geqslant 0$，则

$$\int_0^{\frac{\pi}{2}}\sin^{2n}x\,\mathrm{d}x=\frac{(2n-1)!!}{(2n)!!}\cdot\frac{\pi}{2},\qquad n\geqslant 1, \tag{8.4.10}$$

$$\int_0^{\frac{\pi}{2}}\sin^{2n+1}x\,\mathrm{d}x=\frac{(2n)!!}{(2n+1)!!},\qquad n\geqslant 0. \tag{8.4.11}$$

记 $I_n=\int_0^{\frac{\pi}{2}}\sin^n x\,\mathrm{d}x$，分部积分得 $I_n=\frac{n-1}{n}I_{n-2}\ (n\geqslant 2)$，迭代即得。

## 定积分的变量代换 @55

### 定理 8.4.6 (定积分的变量代换) @55

设 $[a,b]\subseteq[c,d]$，实函数 $f\in C[c,d]$。若 $\varphi\in C^1[\alpha,\beta]$ 满足 $\varphi([\alpha,\beta])\subseteq[c,d]$、$\varphi(\alpha)=a$、$\varphi(\beta)=b$，则

$$\int_a^b f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t. \tag{8.4.12}$$

此处对 $f,\varphi$ 的假设较强，更一般的结果见定理 8.6.1 与 8.6.2。

### 例 8.4.3 (用对称性计算定积分) @55

计算 $\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x$ 与 $\int_0^{\pi}\sin^2x\,\mathrm{d}x$。令 $x=\pi-t$ 得 $I=\pi\int_0^{\pi}\frac{\sin t}{1+\cos^2t}\,\mathrm{d}t-I$，故

$$\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac{\pi}{2}\int_0^{\pi}\frac{\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac{\pi^2}{4};$$

又 $\sin^2x=\frac{1}{2}(\sin^2x+\cos^2x)$ 在 $[0,\pi]$ 上积分给出 $\int_0^{\pi}\sin^2x\,\mathrm{d}x=\frac{\pi}{2}$。要点是借助对称性，定积分可以算出原函数非初等的结果。

## 带积分型余项的 Taylor 公式 @56

### 定理 8.4.7 (带积分型余项的 Taylor 公式) @56

设函数 $f$ 在区间 $(a,b)$ 内有 $n+1$ 阶连续导数，$x_0\in(a,b)$，则对 $x\in(a,b)$ 成立

$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+\int_{x_0}^{x}\frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t. \tag{8.4.13}$$

## Wallis 公式与 Stirling 公式 @57

### 定理 (Wallis 公式) @57

由 (8.4.10)—(8.4.11) 及 (8.3.38) 得

$$\frac{\pi}{2}=\prod_{k=1}^{\infty}\frac{(2k)^2}{(2k-1)(2k+1)}=\frac{2}{1}\cdot\frac{2}{3}\cdot\frac{4}{3}\cdot\frac{4}{5}\cdots\frac{2n}{2n-1}\cdot\frac{2n}{2n+1}\cdots \tag{8.4.14}$$

### 注 (Euler 公式) @57

Wallis 公式是下列 Euler 公式在 $x=\frac{1}{2}$ 时的特例（参见习题 2.7.B 第 5 题）：

$$\sin\pi x=\pi x\prod_{n=1}^{\infty}\left(1-\frac{x^2}{n^2}\right),\qquad \forall x\in\mathbb{R}. \tag{8.4.15}$$

### 定理 (Stirling 公式) @57

$$n!=\left(\frac{n}{\mathrm{e}}\right)^n\sqrt{2\pi n}\,(1+o(1)),\qquad n\to+\infty. \tag{8.4.16}$$

证明思路：令 $b_n=\frac{n!\,\mathrm{e}^n}{n^n\sqrt{n}}$，由 $\ln\frac{b_{n+1}}{b_n}=-\frac{1}{12n^2}+o\left(\frac{1}{n^2}\right)$ 及比较判别法知 $\{b_n\}$ 收敛于正数，再用 Wallis 公式定出极限 $\sqrt{2\pi}$。

## 可积的导函数的 Newton–Leibniz 公式 @58

### 定义 (上、下半连续函数) @58

设 $E\subseteq\mathbb{R}^n$。称 $g:E\to[-\infty,+\infty]$ 为上（下）半连续函数，若对任何 $x\in E'$ 成立

$$g(x)\geqslant\varlimsup_{y\to x}g(y)\qquad \left(g(x)\leqslant\varliminf_{y\to x}g(y)\right).$$

### 例 (半连续函数的典型例子) @58

$g(x)=\begin{cases}0,&x\neq 0,\\ -1,&x=0\end{cases}$ 是 $\mathbb{R}$ 上的下半连续函数；$h(x)=\begin{cases}0,&x\neq 0,\\ 1,&x=0\end{cases}$ 是 $\mathbb{R}$ 上的上半连续函数（图 8.8）。

### 注 (上、下半连续函数的基本性质) @59

性质 1：$-f$ 上半连续当且仅当 $f$ 下半连续。性质 2：$f$ 连续当且仅当它既上又下半连续。性质 3：上（下）半连续当且仅当各 $\{g<\alpha\}$（$\{g>\alpha\}$）为 $E$ 中相对开集。性质 4：开集的特征函数下半连续，闭集的特征函数上半连续。性质 5：上（下）半连续函数之和仍上（下）半连续。性质 6：一列上半连续函数的下确界仍上半连续，一列下半连续函数的上确界仍下半连续，故连续函数列的下确界上半连续、上确界下半连续。性质 7：紧集上有下界的下半连续函数取到最小值。

### 定理 8.4.8 (Vitali–Carathéodory 定理) @59

设 $E\subseteq\mathbb{R}^n$ 可测，$f\in L^1(E)$ 且 $f$ 处处有限，则对任何 $\varepsilon>0$，存在 $E$ 上的上半连续函数 $\psi$ 与下半连续函数 $\varphi$，使 $\psi\leqslant f\leqslant\varphi$ 且

$$\int_E(\varphi(x)-\psi(x))\,\mathrm{d}x<\varepsilon.$$

### 定理 8.4.9 (可积导函数的 Newton–Leibniz 公式) @60

设实值函数 $f\in L^1[a,b]$，且有原函数 $F$，则 (8.4.1) 式成立，即

$$\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a).$$

## 混合偏导与求导次序无关的一个条件 @61

### 定理 8.4.10 (混合偏导相等的一个充分条件) @61

设二元实函数 $f$ 在点 $(x_0,y_0)$ 的一个邻域内有定义，$f_y(\cdot,y_0)$ 存在，$f_{xy}$ 有界，且 $f_{xy}(\cdot,y_0)$ 在点 $x_0$ 处连续，则 $f_{yx}(x_0,y_0)$ 存在，且

$$f_{yx}(x_0,y_0)=f_{xy}(x_0,y_0).$$
