# 积分方程论及其应用

作者：陈传璋等

源文件：积分方程论及其应用_(陈传璋等著).pdf

> 扫描版，无文本层。PDF = 印刷 + 7。共 7 章，书末有习题汇编、附录 A（线性积分方程的数值解法）、附录 B（第一种 Fredholm 积分方程的不适定性）。

> 本文件由数学命题索引自动生成，包含正文陈述与已录入习题；习题可能尚未完全录入。

## 第1章 绪论

### 1.1 发展历史概述（p1–4）

**定义 (积分方程)** @1

**积分方程**是指在积分号下出现未知函数的方程。未知函数以线性（一次）形式出现的称为**线性积分方程**，否则就称为**非线性积分方程**。

**构造 (Abel 积分方程)** @2

1823 年，N. H. Abel 提出了在地球引力场中一个质点的下落问题：在一个垂直平面内，求一个质点在垂直等加速条件下下落所经的路径，使其下落的时间总是等于下落距离 $h$ 的已知函数 $T(h)$。Abel 从下落质点的动能和位能之间的关系着手，引入新函数 $u(y)$（令 $\mathrm{d}s=-u(y)\,\mathrm{d}y$），得到所谓的 **Abel 积分方程**

$$\int_0^h \frac{u(y)\,\mathrm{d}y}{\sqrt{2g(h-y)}}=T(h).$$

这是关于未知函数 $u(y)$ 的积分方程，其特点是：积分上限是可变的，在积分号外不出现未知函数 $u(y)$，而且被积函数中 $\frac{1}{\sqrt{2g(h-y)}}$ 在积分上限 $y=h$ 处是奇异的。

**定义 (Fredholm 积分方程)** @3

1899 年，I. Fredholm 在给他老师 Mittag-Leffler 的一封信中提出了如下形式的积分方程：

$$\varphi(x)+\lambda\int_0^1 F(x,y)\varphi(y)\,\mathrm{d}y=\xi(x), \tag{1.1}$$

其中 $F(x,y)$ 是定义在正方形 $0\leqslant x,y\leqslant 1$ 上的已知连续函数，$\xi(x)$ 是给定在区间 $0\leqslant x\leqslant 1$ 上的连续函数，而 $\varphi(x)$ 是未知函数。Fredholm 认为，积分方程 (1.1) 的解可以表示为两个 $\lambda$ 的整函数的商。

**定理 (Fredholm 第二定理)** @3

1900 年，Fredholm 建立了与函数 $F(x,y)$ 有关的行列式 $D(\lambda)$ 和 $D(x,y;\lambda)$，证明了它们都是 $\lambda$ 的整函数，并证明了：如果 $\lambda$ 是函数 $D(\lambda)$ 的一个零点，那么积分方程 (1.1) 的齐次方程

$$\varphi(x)+\lambda\int_0^1 F(x,y)\varphi(y)\,\mathrm{d}y=0$$

有不恒等于零的解。这个结果就是现在一般的积分方程书籍中所说的 **Fredholm 第二定理**。

**定理 (Fredholm 第一定理)** @3

1903 年，Fredholm 对积分方程 (1.1) 作了进一步的阐述，他取 $\lambda=1$，证明了如下结果：如果 $D(1)\neq 0$，则有一个且只有一个函数 $\varphi(x)$ 满足积分方程 (1.1)，这个函数就是积分方程的解，它可表为

$$\varphi(x)=\xi(x)-\int_0^1 \frac{D(x,y;1)}{D(1)}\xi(y)\,\mathrm{d}y.$$

这就是现在一般的积分方程书籍中所说的 **Fredholm 第一定理**。

**定义 (奇异积分方程)** @4

与 Fredholm 积分方程理论本质上完全不同的一类积分方程是奇异积分方程，其有代表性的形式为下列积分方程：

$$A(t)\varphi(t)+\frac{1}{\pi i}\int_L \frac{K(t,\tau)}{\tau-t}\varphi(\tau)\,\mathrm{d}\tau=\eta(t),\quad t\in L, \tag{1.2}$$

其中 $L$ 是平面上的光滑曲线，系数 $A(t)$、自由项 $\eta(t)$ 和 $K(t,\tau)$ 都是曲线弧 $L$ 上按 Hölder 意义连续的已知函数，$\varphi(t)$ 是未知函数。积分方程 (1.2) 中的积分在一定条件下是按 Cauchy 主值的意义存在的。

**定义 (Wiener–Hopf 方程)** @4

在二十世纪二十年代初研究大气辐射传输问题时，提出了另一类积分区域是无穷的奇异积分方程，其重要例子是下面的 **Wiener–Hopf 方程**：

$$\varphi(x)-\int_0^\infty K(x-y)\varphi(y)\,\mathrm{d}y=\psi(x),\qquad 0<x<\infty,$$

其中 $K(x)$ 与 $\psi(x)$ 是已知函数。相应于 Fredholm 定理，对上述两类奇异积分方程有 F. Noether 定理。

### 1.2 主要内容介绍（p4–8）

**定义 (Fredholm 型积分方程)** @4

称以下形式的积分方程

$$\int_a^b K(x,y)\varphi(y)\,\mathrm{d}y=\xi(x) \tag{1.3}$$

$$\varphi(x)+\lambda\int_a^b K(x,y)\varphi(y)\,\mathrm{d}y=\xi(x) \tag{1.4}$$

$$A(x)\varphi(x)+\lambda\int_a^b K(x,y)\varphi(y)\,\mathrm{d}y=\xi(x) \tag{1.5}$$

分别为 **Fredholm 型第一种、第二种、第三种积分方程**，其中 $K(x,y)$ 是定义在矩形区域 $a\leqslant x\leqslant b$，$a\leqslant y\leqslant b$ 上的已知连续函数，称为积分方程的**核**，$\lambda$ 是参数，系数 $A(x)$ 和自由项 $\xi(x)$ 都是确定在区间 $a\leqslant x\leqslant b$ 上的已知连续函数，$\varphi(x)$ 是未知函数。显然，第一种方程和第二种方程是第三种积分方程 (1.5) 当 $A(x)$ 分别为 $0$ 和 $1$ 时的特殊情形，所以上述三种积分方程本质上有区别的只是第一种积分方程 (1.3) 和第二种积分方程 (1.4)。

**注 (Fredholm 型第二类方程与迭代法)** @5

Fredholm 型第二种积分方程 (1.4) 的未知函数 $\varphi(x)$ 在积分号外以相加的形式出现，因此可用迭代法求解。但是当这种积分方程有特征值问题，即相应的齐次积分方程对某些参数 $\lambda$ 值有非零解时，迭代法就没有意义了。对这种积分方程，Fredholm 建立了系统的理论，即 **Fredholm 理论**。

**注 (核不连续的情形)** @5

当积分方程 (1.4) 的核 $K(x,y)$ 不连续时，例如设 $K(x,y)$ 为绝对平方可积，则 Fredholm 的所有结果都可推广，只是证明稍繁复些。

**定义 (弱奇性核与迭代核)** @5

如果积分方程 (1.4) 的核 $K(x,y)$ 具有形式

$$K(x,y)=\frac{H(x,y)}{|x-y|^\alpha}\qquad (0<\alpha<1),$$

其中 $H(x,y)$ 是有界函数，则称这样的 $K(x,y)$ 为**弱奇性核**。对弱奇性核施行积分运算，并记

$$K^{(p+q)}(x,y)=\int_a^b K^{(p)}(x,t)K^{(q)}(t,y)\,\mathrm{d}t,\qquad K^{(1)}(x,y)=K(x,y),$$

即得迭代核。（原书第一式右端印作 $K^{(q)}(t,s)$，$s$ 应为 $y$。）

**命题 (弱奇性核方程的 Fredholm 型性质)** @5

只要 $p+q>\dfrac{1}{1-\alpha}$，就得到一个有界核 $K^{(p+q)}(x,y)$，弱奇性消失了。因此，具有弱奇性核的积分方程具备 Fredholm 型积分方程的一切特性和结论。

**定义 (Volterra 型积分方程)** @5

如果积分方程 (1.3) 和 (1.4) 的核 $K(x,y)$ 具有性质

$$K(x,y)=0,\qquad x<y,$$

则它们分别取如下形式：

$$\int_a^x K(x,y)\varphi(y)\,\mathrm{d}y=\xi(x) \tag{1.6}$$

$$\varphi(x)+\lambda\int_a^x K(x,y)\varphi(y)\,\mathrm{d}y=\xi(x) \tag{1.7}$$

分别称为 **Volterra 型第一种、第二种积分方程**，其特点是积分上限是变量。（原书 (1.7) 的积分上限印作 $b$，应为 $x$。）

**注 (Volterra 型与 Fredholm 型第二类方程的本质差别)** @6

Volterra 型第二种积分方程 (1.7) 和 Fredholm 型第二种积分方程 (1.4) 的本质差别是：前者对于一切 $\lambda$ 值，总是可用逐次迭代法求解；而后者会出现特征值问题。

**定义 (Fredholm 型与 Volterra 型积分方程组)** @6

Fredholm 型第二种积分方程和 Volterra 型第二种积分方程的理论，可推广到多个未知函数的积分方程组的情形。这时，未知的 $\varphi(x)$ 和已知的 $\xi(x)$ 分别视为未知函数向量 $\varphi(x)=(\varphi_1(x),\cdots,\varphi_n(x))$ 和已知函数向量 $\xi(x)=(\xi_1(x),\cdots,\xi_n(x))$，而核 $K(x,y)$ 是 $n\times n$ 阶方阵 $(K_{lj}(x,y))_{l,j=1,\cdots,n}$。于是得到关于 $n$ 个未知函数 $\varphi_1(x),\cdots,\varphi_n(x)$ 的 **Fredholm 型积分方程组**

$$\varphi_l(x)+\lambda\int_a^b\sum_{j=1}^n K_{lj}(x,y)\varphi_j(y)\,\mathrm{d}y=\xi_l(x)\qquad (l=1,\cdots,n)$$

和 **Volterra 型积分方程组**

$$\varphi_l(x)+\lambda\int_a^x\sum_{j=1}^n K_{lj}(x,y)\varphi_j(y)\,\mathrm{d}y=\xi_l(x)\qquad (l=1,\cdots,n).$$

也可将它们写成一个向量方程的形式。在一些假设下，关于一个方程的 Fredholm 诸定理对积分方程组也成立。此外，在实际应用中还会遇到在积分号下出现共轭未知函数的积分方程，可以将它化为积分方程组的情形来考虑，从而 Fredholm 理论对这类方程也成立。（详见第三章。）

**注 (第一类积分方程的可解性与化归)** @7

对于 Fredholm 型第一种积分方程 (1.3)，直到现在还未建立起系统的理论：即使积分方程 (1.3) 的核 $K(x,y)$ 是退化核这种最简单的情形，这个积分方程也并不总是有解的。E. Schmidt 得到了由积分方程 (1.3) 的核产生的函数关于特征函数系的展开定理；在核 $K(x,y)$ 的特征函数系是完备的假设下，E. Picard 建立了积分方程 (1.3) 有解的一个充分和必要条件；在积分方程 (1.3) 有解的前提下，还可给出其近似解的一种构造方法。对于 Volterra 型第一种积分方程 (1.6)，在一般情况下，可以通过求微商的方法把它化为与其等价的 Volterra 型第二种积分方程。前面提到的 Abel 方程是 Volterra 型第一种积分方程，但由于其核在积分上限有奇性，所以对它的求解问题要另外进行讨论。（详见第五章。）

**定义 (Hammerstein 型非线性积分方程)** @7

对一般的非线性积分方程还缺乏系统的理论，即使是可解性的讨论也较困难。研究得较多的是以下形式的所谓 **Hammerstein 型非线性积分方程**：

$$\varphi(x)=\lambda\int_a^b K(x,y)F(y,\varphi(y))\,\mathrm{d}y,$$

其中 $K(x,y)$、$F(y,u)$ 都是其变元的已知函数。此外，非线性 Fredholm 型积分方程和 Volterra 型积分方程可化为等价的非线性微分积分方程组的初值问题，后者便于用数值方法求解。（详见第六章。）

### 1.3 应用举例（p8–11）

**定义 (地球的引力势)** @8

所谓引力势方法，是把地球 $(E)$ 视为一个固体，它的质量密度函数 $\rho(x,y,z)$ 可设为有界的和分块连续的。于是这个固体 $(E)$ 在点 $P(x,y,z)$ 的引力势是

$$V_E(P)=\iiint_E \frac{\rho(Q)}{r_{PQ}}\,\mathrm{d}_3\Omega_Q,$$

其中 $\mathrm{d}_3\Omega_Q$ 表示三维空间的体积元素，$r_{PQ}$ 是点 $P$ 与 $Q$ 间的距离。

**命题 (由引力势求密度)** @9

若能知道地球的每个内点处的 $\left(\dfrac{\partial^2}{\partial x^2}+\dfrac{\partial^2}{\partial y^2}+\dfrac{\partial^2}{\partial z^2}\right)V_E(P)$，则立即给出所要找的密度函数

$$\rho(P)=-\frac{1}{4\pi}\left(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\right)V_E(P).$$

**例 (由外部引力势反演地球内部密度)** @9

在整个地球体 $(E)$ 的内部无法测出 $\left(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\right)V_E(P)$；但运用现代尖端仪器和人造卫星，可以精确地得到地球外部点 $P'(x',y',z')$ 处的 $V_E(P')$，于是得到积分方程

$$V_E(P')=\iiint_E \frac{\rho(Q)}{r_{P'Q}}\,\mathrm{d}_3\Omega_Q,$$

它以地球体内部的密度 $\rho(Q)$ 为未知函数，是 Fredholm 型第一种积分方程。

**注 (位势边值问题化为 Fredholm 积分方程)** @9

对于数学物理中不少重要问题所提出的关于 Laplace 方程的内、外 Dirichlet 问题和内、外 Neumann 问题，可以分别利用所谓双层位势和单层位势化为待定密度函数的 Fredholm 型第二种积分方程。Green 本人在 1828 年实际上已经对 Dirichlet 问题这样做了，但按他的方法所引出的是 Fredholm 型第一种积分方程；后经物理学家和数学家的努力，才得到把问题化为 Fredholm 结果能适用的第二种积分方程的论述方式。

**定义 (波动方程与 Laplace 算子)** @10

在弹性薄膜振动（线性）模型和气体振荡（线性）模型等物理问题中出现了**波动方程**

$$a^2\Delta u(P,t)=u_{tt}(P,t), \tag{1.8}$$

并伴有边界条件和初始条件的定解问题的求解。这里的

$$\Delta\equiv\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}$$

是 **Laplace 算子**。

**定义 (特征值问题)** @10

对方程 (1.8) 使用分离变量法，就得出空间变量 $P$ 的因子 $v(P)$ 必须满足如下的特征值问题：求方程

$$\Delta v(P)=\lambda v(P) \tag{1.9}$$

在所考虑的区域 $R$ 的边界 $\partial R$ 上满足“齐次”边界条件的非零解 $v(P)$。

**命题 (特征值问题化为积分方程)** @10

如果齐次边界条件是 $v(P)\big|_{\partial R}=0$，则方程 (1.9) 可转换成积分方程

$$v(P)=-\lambda\iiint_R G(P,Q)v(Q)\,\mathrm{d}_3\Omega_Q,$$

其中 $G(P,Q)$ 就是前面提到的 Green 函数。

**注 (分离变量法与特征函数展开)** @10

D. Bernoulli 利用形如 $u(x,t)=v(x)Q(t)$ 的“驻波”解的叠加解决了弦振动方程的混合问题，这就是通常所说的**分离变量法**。对波动方程 (1.8) 取遍所有特征值，得出 $v_\lambda(P)$ 和 $Q_\lambda(t)$，以此形成

$$u(P,t)=\sum_{(\lambda)}v_\lambda(P)Q_\lambda(t),$$

然后决定每个 $Q_\lambda(t)$ 中的系数，使初始条件得以满足。这时遇到一系列问题，诸如：特征值是否存在，特征函数系 $\{v_\lambda(P)\}$ 具有哪些性质，一个任意函数表示为特征函数系 $\{v_\lambda(P)\}$ 的线性组合的可能性等。这些问题是分离变量法的基础，可利用积分方程理论展开讨论。

**命题 (微分方程定解问题化为积分方程)** @10

微分方程的初值问题可以化为与其等价的 Volterra 型第二种积分方程；而微分方程的边值问题，一般可以化为 Fredholm 型第二种积分方程来进行研究。

## 第2章 第二种 Fredholm 型积分方程

### 2.1 应用逐次迫近法解第二种 Fredholm 积分方程（p12–21）

**定义 (第二种 Fredholm 积分方程)** @12

考察如下形式的第二种 Fredholm 积分方程

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x), \tag{2.1}$$

其中 $\varphi(x)$ 是未知函数，$\lambda$ 是参数，自由项 $f(x)$ 是 $[a,b]$ 上的平方绝对可积函数，即存在正常数 $D$，使

$$\int_a^b |f(x)|^2\,\mathrm{d}x=D^2. \tag{2.2}$$

同时假设核 $K(x,s)$ 不仅关于两个变量 $x,s$ 平方绝对可积，而且核的绝对值平方对于单变量的积分是一个有界函数，即存在正常数 $C_1$，使下列积分有界：

$$\int_a^b |K(x,s)|^2\,\mathrm{d}s<C_1^2. \tag{2.3}$$

**构造 (逐次迫近法与近似解序列)** @12

将方程 (2.1) 写成

$$\varphi(x)=f(x)+\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s, \tag{2.4}$$

取零次近似解 $\varphi_0(x)=f(x)$，并按下式逐次定义近似解：

$$\varphi_{n+1}(x)=f(x)+\lambda\int_a^b K(x,s)\varphi_n(s)\,\mathrm{d}s. \tag{2.5}$$

若所得近似解序列一致收敛于某极限，则这个极限函数就是方程 (2.1) 的解；若极限不存在，则应用逐次迫近法无意义。

**构造 (近似解的迭核展开)** @13

记

$$K_2(x,s)=\int_a^b K(x,t)K(t,s)\,\mathrm{d}t,$$

则近似解可写成

$$\varphi_n(x)=f(x)+\sum_{m=1}^n\lambda^m\int_a^b K_m(x,s)f(s)\,\mathrm{d}s, \tag{2.6}$$

其中 $K_m(x,s)$ 由递推关系 (2.7) 确定。

**定义 (m 次迭核)** @14

函数 $K_m(x,s)$ 称为核 $K(x,s)$ 的 **$m$ 次迭核**，其递推定义为

$$K_1(x,s)=K(x,s),\qquad K_m(x,s)=\int_a^b K(x,t)K_{m-1}(t,s)\,\mathrm{d}t. \tag{2.7}$$

**命题 (迭核的分解公式)** @14

对任意小于 $m$ 的自然数 $r$，迭核满足

$$K_m(x,s)=\int_a^b K_r(x,t)K_{m-r}(t,s)\,\mathrm{d}t, \tag{2.8}$$

并且

$$K_m(x,s)=\int_a^b\cdots\int_a^b K(x,t_1)K(t_1,t_2)\cdots K(t_{m-1},s)\,\mathrm{d}t_1\mathrm{d}t_2\cdots\mathrm{d}t_{m-1}. \tag{2.9}$$

**命题 (解的形式级数)** @15

若近似解序列 (2.6) 收敛，则其极限给出的方程 (2.1) 的解可表示为如下无穷级数：

$$\varphi(x)=f(x)+\sum_{m=1}^{\infty}\lambda^m\int_a^b K_m(x,s)f(s)\,\mathrm{d}s, \tag{2.10}$$

其中前 $n$ 项的和就是 $\varphi_n(x)$。

**命题 (级数解的一致收敛性)** @15

记

$$B^2=\int_a^b\int_a^b |K(x,s)|^2\,\mathrm{d}x\,\mathrm{d}s,\qquad C_m^2=\sup_{x\in[a,b]}\int_a^b |K_m(x,s)|^2\,\mathrm{d}s.$$

则

$$C_m\leqslant BC_{m-1}\leqslant B^2C_{m-2}\leqslant\cdots\leqslant B^{m-1}C_1,$$

且对无穷级数 (2.10) 的一般项有

$$\left|\int_a^b K_m(x,s)f(s)\,\mathrm{d}s\right|^2\leqslant C_m^2D^2\leqslant B^{2(m-1)}C_1^2D^2.$$

因此级数 (2.10) 的一般项的绝对值不超过 $|\lambda|^mB^{m-1}C_1D$，当 $|\lambda|<B^{-1}$ 时级数 (2.10) 一致收敛，其极限函数给出方程 (2.1) 的解。

**定理 2.1** @16

若

$$\int_a^b |K(x,s)|^2\,\mathrm{d}s\leqslant C_1^2,\qquad C_1\text{ 是正常数},$$

则对于圆 $|\lambda|<\dfrac{1}{B}$，$B^2=\displaystyle\int_a^b\int_a^b |K(x,s)|^2\,\mathrm{d}x\,\mathrm{d}s$ 内的一切 $\lambda$ 值，近似解序列 (2.6) 是一致收敛的，这序列的极限给出积分方程 (2.1) 的解，且解是唯一的。

**命题 (级数截断的余项估计)** @16

若在级数 (2.10) 中取有限项，至 $\lambda$ 的 $n$ 次乘幂为止，则其余项的绝对值不超过

$$C_1D\frac{|\lambda|^{n+1}B^n}{1-|\lambda|B}.$$

**定义 (解核)** @16

记

$$\Gamma(x,s;\lambda)=\sum_{m=1}^{\infty}\lambda^{m-1}K_m(x,s). \tag{2.11}$$

函数 $\Gamma(x,s;\lambda)$ 称为方程 (2.1) 的**解核**；它只与核 $K(x,s)$ 有关，所以也称为对应于核 $K(x,s)$ 的解核。

**命题 (解核级数的收敛性)** @17

若另有正常数 $E$ 使

$$\int_a^b |K(x,s)|^2\,\mathrm{d}x\leqslant E^2,$$

则

$$|K_m(x,s)|\leqslant B^{m-2}C_1E\qquad (m\geqslant2),$$

因此级数 (2.11) 的一般项的绝对值不超过 $|\lambda|^{m-1}B^{m-2}C_1E$。在圆 $|\lambda|<B^{-1}$ 内，级数 (2.11) 对一切变量 $x$ 和 $s$ 绝对收敛且一致收敛。

**命题 (解通过解核表示)** @17

在级数 (2.10) 中交换和的记号与积分号的次序，方程 (2.1) 的解可表示为

$$\varphi(x)=f(x)+\lambda\int_a^b\Gamma(x,s;\lambda)f(s)\,\mathrm{d}s. \tag{2.12}$$

**例 (逐次迫近法解退化核方程)** @17

考虑方程

$$\varphi(x)=\mathrm{e}^x+\lambda\int_0^1 s\varphi(s)\,\mathrm{d}s, \tag{2.13}$$

试用逐次迫近法求它的解。

**命题 (解核满足的积分方程)** @18

解核 $\Gamma(x,s;\lambda)$ 作为第一个变量 $x$ 或第二个变量 $s$ 的函数，分别满足下列积分方程：

$$\begin{cases}\Gamma(x,s;\lambda)=K(x,s)+\lambda\displaystyle\int_a^b K(x,t)\Gamma(t,s;\lambda)\,\mathrm{d}t,\\[2mm]\Gamma(x,s;\lambda)=K(x,s)+\lambda\displaystyle\int_a^b \Gamma(x,t;\lambda)K(t,s)\,\mathrm{d}t.\end{cases} \tag{2.16}$$

**命题 (解核的参数关系)** @18

解核 $\Gamma(x,s;\lambda)$ 对参数还满足

$$\Gamma(x,s;\lambda)-\Gamma(x,s;\mu)=(\lambda-\mu)\int_a^b\Gamma(x,t;\mu)\Gamma(t,s;\lambda)\,\mathrm{d}t, \tag{2.17}$$

并且

$$\frac{\partial\Gamma(x,s;\lambda)}{\partial\lambda}=\int_a^b\Gamma(x,t;\lambda)\Gamma(t,s;\lambda)\,\mathrm{d}t. \tag{2.18}$$

**定义 (解核的一般定义)** @20

若对一个值 $\lambda$ 和任意自由项 $f(x)$，方程 (2.1) 有唯一解，且解可用 (2.12) 式表示，则称对于这已知值 $\lambda$，方程 (2.1) 有**解核** $\Gamma(x,s;\lambda)$。

**命题 (解核的唯一性)** @20

若方程 (2.1) 的解核存在，则这解核必是唯一的。

**定理 2.2** @20

若对于某值 $\lambda$ 存在着关于两个变量 $x$ 和 $s$ 平方绝对可积的函数 $\Gamma(x,s;\lambda)$：

$$\int_a^b\int_a^b |\Gamma(x,s;\lambda)|^2\,\mathrm{d}x\,\mathrm{d}s<\infty,$$

它满足积分方程 (2.16)，则对于这个值 $\lambda$，方程 (2.1) 有唯一解，且这个解由公式 (2.12) 所确定。

### 2.2 第二种 Volterra 型积分方程（p22–27）

**定义 (第二种 Volterra 型积分方程)** @22

Fredholm 型方程的一种特别形式，即方程的核 $K(x,s)$ 当 $s>x$ 时恒等于零，这时称它为 **Volterra 型方程**。因此 Volterra 型第二种方程有以下形式：

$$\varphi(x)-\lambda\int_a^x K(x,s)\varphi(s)\,\mathrm{d}s=f(x). \tag{2.20'}$$

原书下文有时将 (2.20′) 略写为 (2.20)。

**构造 (二阶微分方程初值问题化为 Volterra 方程)** @22

考虑二阶微分方程

$$y''(x)+a_1(x)y'(x)+a_2(x)y(x)=f(x) \tag{2.21'}$$

满足初始条件

$$y(0)=y_0,\qquad y'(0)=y_1 \tag{2.22}$$

的求解问题。记 $\psi(x)=y''(x)$，于是有

$$y'(x)=\int_0^x\psi(s)\,\mathrm{d}s+y_1,$$

$$y(x)=\int_0^x(x-s)\psi(s)\,\mathrm{d}s+y_1x+y_0. \tag{2.23}$$

将以上三式代入 (2.21′)，即得关于函数 $\psi(x)$ 的积分方程

$$\psi(x)+\int_0^x[a_1(x)+a_2(x)(x-s)]\psi(s)\,\mathrm{d}s=f(x)-y_1a_1(x)-y_1xa_2(x)-y_0a_2(x), \tag{2.24}$$

或简记为

$$\psi(x)+\int_0^x K(x,s)\psi(s)\,\mathrm{d}s=g(x), \tag{2.25}$$

其中 $K(x,s)=a_1(x)+a_2(x)(x-s)$，$g(x)=f(x)-y_1a_1(x)-y_1xa_2(x)-y_0a_2(x)$。求方程 (2.21′) 适合初始条件 (2.22) 的解，可归结为解 Volterra 型方程 (2.25)；解得 $\psi(x)$ 后，再由 (2.23) 即可确定 $y(x)$。

**定理 2.3** @23

若第二种 Volterra 型方程 (2.20′) 的自由项 $f(x)$ 是绝对可积的，则对于一切值 $\lambda$，这个方程的形如 (2.10) 的近似解序列是一致收敛的，它的极限函数就是方程 (2.20′) 的解，并且解是唯一的。

**命题 (有界核的 Volterra 迭核估计)** @23

设 $|K(x,s)|<M$，$M$ 是正常数，则 Volterra 方程的一切迭核当 $x<s$ 时恒等于零，而当 $x>s$ 时可写成

$$K_m(x,s)=\int_s^x K(x,t)K_{m-1}(t,s)\,\mathrm{d}t, \tag{2.26}$$

并且对任意 $m$ 有估计式

$$|K_m(x,s)|<\frac{M^m(x-s)^{m-1}}{(m-1)!}. \tag{2.27}$$

**命题 (有界核 Volterra 方程的级数解)** @24

在有界核情形，用较大值 $b-a$ 代替 $x-s$，得

$$|K_m(x,s)|<\frac{M^m(b-a)^{m-1}}{(m-1)!}.$$

于是级数 (2.10) 的一般项的绝对值不超过

$$\frac{|\lambda|^mM^m(b-a)^{m-1}}{(m-1)!}\int_a^b|f(s)|\,\mathrm{d}s,$$

所以该级数对于任意值 $\lambda$ 绝对收敛且一致收敛；其和给出方程 (2.20′) 的解，并可通过解核写成

$$\varphi(x)=f(x)+\lambda\int_a^x\Gamma(x,s;\lambda)f(s)\,\mathrm{d}s. \tag{2.28}$$

**定义 (弱奇性核的第二种 Volterra 方程)** @24

再考虑核是弱奇性的情况，这时方程具有形式

$$\varphi(x)-\lambda\int_a^x\frac{H(x,s)}{(x-s)^\alpha}\varphi(s)\,\mathrm{d}s=f(x),\qquad 0<\alpha<1, \tag{2.29}$$

其中 $H(x,s)$ 是有界函数。

**命题 (弱奇性核方程的收敛性)** @24

对于任意值 $\lambda$，弱奇性核方程 (2.29) 的近似解序列也是一致收敛的，不过收敛速度比较慢。

**命题 (Beta 函数积分公式)** @25

有积分公式

$$\int_a^b\frac{\mathrm{d}t}{(b-t)^\alpha(t-a)^\beta}=(b-a)^{1-\alpha-\beta}B(1-\alpha,1-\beta),$$

其中 $B(p,q)$ 是 Beta 函数，它可通过 Gamma 函数表示成

$$B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}\qquad (p>0,\ q>0).$$

于是有

$$\int_a^b\frac{\mathrm{d}t}{(b-t)^\alpha(t-a)^\beta}=(b-a)^{1-\alpha-\beta}\frac{\Gamma(1-\alpha)\Gamma(1-\beta)}{\Gamma(2-\alpha-\beta)}. \tag{2.30}$$

**命题 (弱奇性核的迭核估计)** @25

设 $|H(x,s)|<M$，$M$ 是正常数，则当 $x>s$ 时，弱奇性核的 $m$ 次迭核满足

$$|K_m(x,s)|<\frac{M^m(x-s)^{m-1-m\alpha}\Gamma^m(1-\alpha)}{\Gamma(m-m\alpha)}. \tag{2.31}$$

**命题 (弱奇性核级数的通项估计与收敛性)** @26

取 $m$ 足够大时，可使 (2.31) 式中 $(x-s)$ 的幂次是正的，因此可用较大的值 $b-a$ 代替 $x-s$。于是级数 (2.10) 的一般项的绝对值小于

$$\frac{|\lambda|^mM^m(b-a)^{m-1-m\alpha}\Gamma^m(1-\alpha)}{\Gamma(m-m\alpha)}\int_a^b|f(s)|\,\mathrm{d}s. \tag{2.32}$$

由 Cauchy 判别法，对任意值 $\lambda$，级数 (2.10) 是绝对收敛且一致收敛的。

**命题 (交换积分次序的 Dirichlet 公式)** @27

交换积分次序的 Dirichlet 公式为

$$\int_a^b\mathrm{d}y\int_a^y f(x,y)\,\mathrm{d}x=\int_a^b\mathrm{d}x\int_x^b f(x,y)\,\mathrm{d}y.$$

**例 (指数核的迭核与解核)** @27

考察方程

$$\varphi(x)-\lambda\int_0^x\mathrm{e}^{x-s}\varphi(s)\,\mathrm{d}s=f(x). \tag{2.33}$$

试求它的迭核和解核。

### 2.3 退化核积分方程（p28–30）

**定义 (退化核)** @28

若积分方程的核可表为有限项的和，和式中的每一项都是两个因子的乘积，其中一个因子仅依赖于 $x$，而另一个仅依赖于 $s$，这样的核称为**退化核**。也就是说，退化核具有以下形式：

$$K(x,s)=\sum_{i=1}^n a_i(x)b_i(s).$$

**定义 (退化核积分方程)** @28

退化核的积分方程可表示为

$$\varphi(x)-\lambda\sum_{i=1}^n a_i(x)\int_a^b b_i(s)\varphi(s)\,\mathrm{d}s=f(x), \tag{2.35}$$

这里 $n$ 个 $a_i(x)$ 和 $b_i(s)$ 都可认为是线性无关的。若不然，则可将和式的项适当减少，使余下的有限个函数是线性无关的。

**构造 (化退化核方程为线性代数方程组)** @28

记

$$c_i=\int_a^b b_i(s)\varphi(s)\,\mathrm{d}s,$$

$c_i$ 是常数；因 $\varphi(x)$ 是未知的，从而 $c_i$ 也是未知的。这时 (2.35) 式可写成

$$\varphi(x)=f(x)+\lambda\sum_{i=1}^n c_i a_i(x). \tag{2.36}$$

再将它代入积分方程 (2.35)，可得

$$\sum_{i=1}^n a_i(x)\left\{c_i-\int_a^b b_i(s)\left[f(s)+\lambda\sum_{k=1}^n c_k a_k(s)\right]\mathrm{d}s\right\}=0.$$

因为函数 $a_i(x)$ 是线性无关的，故

$$c_i-\int_a^b b_i(s)\left[f(s)+\lambda\sum_{k=1}^n c_k a_k(s)\right]\mathrm{d}s=0\qquad(i=1,2,\cdots,n).$$

引进记号

$$\int_a^b b_i(s)f(s)\,\mathrm{d}s=f_i,\qquad \int_a^b b_i(s)a_k(s)\,\mathrm{d}s=a_{ik},$$

则有

$$c_i-\lambda\sum_{k=1}^n a_{ik}c_k=f_i\qquad(i=1,2,\cdots,n). \tag{2.37}$$

这就是决定常数 $c_i$ 的线性代数方程组；解出这个方程组，再利用 (2.36)，也就解出了积分方程 (2.35)。

**命题 (退化核方程的可解性)** @29

代数方程组 (2.37) 的系数行列式为

$$D(\lambda)=\begin{vmatrix} 1-\lambda a_{11} & -\lambda a_{12} & \cdots & -\lambda a_{1n}\\ -\lambda a_{21} & 1-\lambda a_{22} & \cdots & -\lambda a_{2n}\\ \cdots & \cdots & \cdots & \cdots\\ -\lambda a_{n1} & -\lambda a_{n2} & \cdots & 1-\lambda a_{nn} \end{vmatrix}.$$

这是一个 $\lambda$ 的多项式，它的次数不大于 $n$，且不恒为零（当 $\lambda=0$ 时它等于 $1$），因此有不多于 $n$ 个不同的 $\lambda$ 存在，使得 $D(\lambda)=0$。当 $\lambda$ 取这些值时，代数方程组 (2.37) 和积分方程 (2.35) 或者没有解，或者有无穷多个解；对于其余的一切值 $\lambda$，积分方程有唯一解。

**例 1 (退化核方程的求解)** @29

设所给的方程是

$$\varphi(x)-\lambda\int_0^1(x+s)\varphi(s)\,\mathrm{d}s=f(x). \tag{2.38}$$

它的核 $K(x,s)=x+s$ 是退化核。试求解该方程，并讨论参数 $\lambda$ 对解的影响。

**例 2 (退化核方程的可解性)** @30

讨论方程

$$\varphi(x)-\lambda\int_0^{2\pi}\sin x\cos s\,\varphi(s)\,\mathrm{d}s=f(x). \tag{2.40}$$

### 2.4 Fredholm 方程的一般情况（p30–32）

**构造 (核的 Fourier 重级数展开与截断)** @30

一般情况的 Fredholm 方程可化为退化核的积分方程来求解。设核 $K(x,s)$ 的绝对值平方关于 $x,s\in[a,b]$ 的重积分存在，则它可展开成为 Fourier 重级数

$$K(x,s)\sim\sum_{i,k=0}^{\infty}A_{ik}\cos\frac{i\pi(x-a)}{b-a}\cos\frac{k\pi(s-a)}{b-a}. \tag{2.41}$$

这里可不考虑这个级数的收敛性。引入记号

$$P(x,s)=\sum_{i,k=0}^n A_{ik}\cos\frac{i\pi(x-a)}{b-a}\cos\frac{k\pi(s-a)}{b-a}. \tag{2.42}$$

**构造 (Fredholm 方程的扰动形式)** @31

令

$$K(x,s)-P(x,s)=K'(x,s), \tag{2.43}$$

则 Fredholm 积分方程 (2.1)

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x)$$

可以写成以下形式：

$$\varphi(x)-\lambda\int_a^b K'(x,s)\varphi(s)\,\mathrm{d}s=f(x)+\lambda\int_a^b P(x,s)\varphi(s)\,\mathrm{d}s. \tag{2.44}$$

(2.44) 式的右端暂时认为是已知函数，于是方程 (2.44) 可以看作是以 $K'(x,s)$ 为核的积分方程，它的参数是 $\lambda$，且以

$$f(x)+\lambda\int_a^b P(x,s)f(s)\,\mathrm{d}s \tag{2.45}$$

作为自由项。

**命题 (余核的 Parseval 估计)** @31

核 $K'(x,s)$ 是和下面的 Fourier 级数相对应的：

$$K'(x,s)\sim\sum_{i=0}^n\sum_{k=n+1}^{\infty}A_{ik}\cos\frac{i\pi(x-a)}{b-a}\cos\frac{k\pi(s-a)}{b-a}+\sum_{i=n+1}^{\infty}\sum_{k=0}^{\infty}A_{ik}\cos\frac{i\pi(x-a)}{b-a}\cos\frac{k\pi(s-a)}{b-a}. \tag{2.46}$$

引进记号

$$\int_a^b\int_a^b|K'(x,s)|^2\,\mathrm{d}x\,\mathrm{d}s=B'^2.$$

由 Parseval 等式可计算得到

$$B'^2=\frac{(b-a)^2}{2}\left\{\sum_{i=0}^n\sum_{k=n+1}^{\infty}|A_{ik}|^2+\sum_{i=n+1}^{\infty}\sum_{k=0}^{\infty}|A_{ik}|^2\right\},$$

而它又是收敛级数

$$\frac{(b-a)^2}{2}\sum_{i,k=0}^{\infty}|A_{ik}|^2$$

的余项。于是可取 $n$ 足够大，使 $B'^2$ 为任意小的正数，即选取这样的 $n$，使得以下不等式成立：

$$B'<\frac{1}{|\lambda|}. \tag{2.47}$$

**定义 (余核 $K'$ 的解核)** @32

存在 $K'^2(x,s)$ 的解核

$$\Gamma'(x,s;\lambda)=\sum_{m=1}^{\infty}\lambda^{m-1}K'_m(x,s),$$

其中 $K'_m(x,s)$ 是由 $K'(x,s)$ 得到的迭核。

**构造 (一般 Fredholm 方程的退化核化简)** @32

使方程 (2.44) 的解可写为

$$\varphi(x)=f(x)+\lambda\int_a^b P(x,s)\varphi(s)\,\mathrm{d}s+\lambda\int_a^b\Gamma'(x,t;\lambda)\left[f(t)+\lambda\int_a^b P(t,s)\varphi(s)\,\mathrm{d}s\right]\mathrm{d}t. \tag{2.48}$$

再引进记号

$$f(x)+\lambda\int_a^b\Gamma'(x,t;\lambda)f(t)\,\mathrm{d}t=F(x),$$

$$P(x,s)+\lambda\int_a^b\Gamma'(x,t;\lambda)P(t,s)\,\mathrm{d}t=K''(x,s),$$

最后就得到与 (2.44) 等价的积分方程

$$\varphi(x)-\lambda\int_a^b K''(x,s)\varphi(s)\,\mathrm{d}s=F(x). \tag{2.49}$$

注意到

$$P(x,s)=\sum_{i=1}^n\cos\frac{i\pi(x-a)}{b-a}\,b_i(s),$$

其中

$$b_i(s)=\sum_{k=1}^n A_{ik}\cos\frac{k\pi(s-a)}{b-a},$$

则有

$$\int_a^b\Gamma'(x,t;\lambda)P(t,s)\,\mathrm{d}t=\sum_{i=1}^n b_i(s)\int_a^b\Gamma'(x,t;\lambda)\cos\frac{i\pi(t-a)}{b-a}\,\mathrm{d}t,$$

从而 $K''(x,s)$ 又可写成

$$K''(x,s)=\sum_{i=1}^n a_i(x)b_i(s), \tag{2.50}$$

其中

$$a_i(x)=\cos\frac{i\pi(x-a)}{b-a}+\lambda\int_a^b\Gamma'(x,t;\lambda)\cos\frac{i\pi(t-a)}{b-a}\,\mathrm{d}t.$$

显然，$K''(x,s)$ 是一个退化核，所以方程 (2.49) 可化为线性代数方程组以求解。

> 本书尚未录入习题。
