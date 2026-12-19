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

### 2.5 Fredholm 定理（p33–40）

**构造 (退化核方程的近似替代)** @33

设方程 (2.42) 的核可用任何一种方法分解成两个核之和

$$K(x,s)=P(x,s)+K'(x,s),$$

其中 $P(x,s)$ 是退化核；$K'(x,s)$ 适合

$$\int_a^b|K'(x,s)|^2\,\mathrm{d}s\leqslant c',$$

其中 $c'$ 是充分小的正数。又设所给的方程有解 $\varphi(x)$，则

$$\left|\int_a^b K'(x,s)\varphi(s)\,\mathrm{d}s\right|^2\leqslant\int_a^b|K'(x,s)|^2\,\mathrm{d}s\int_a^b|\varphi(s)|^2\,\mathrm{d}s\leqslant c'\int_a^b|\varphi(s)|^2\,\mathrm{d}s,$$

即 $\int_a^b K'(x,s)\varphi(s)\,\mathrm{d}s$ 是一个很小的量，因此可用退化核方程

$$\varphi(x)-\lambda\int_a^b P(x,s)\varphi(s)\,\mathrm{d}s=f(x)$$

近似地代替方程 (2.43) 以求解。

#### 5 Fredholm 定理 @33

**定义 (正则值)** @33

对于某个值 $\lambda$，若 Fredholm 方程的解核存在，这样的 $\lambda$ 称为**正则值**。

**定义 (特征值)** @33

对于解核不存在的值 $\lambda$，称为**特征值**或**本征值**。

**命题 (正则值对应的齐次方程仅有零解)** @33

若 $\lambda$ 是一个正则值，则齐次方程

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=0 \tag{2.51}$$

仅有零解。这是因为对于这个值 $\lambda$，方程 (2.1) 的解核存在，于是 (2.1) 的任意右端存在唯一解，故它的齐次方程 (2.51) 只有零解。

**命题 (特征值的齐次方程刻画)** @34

齐次方程 (2.51) 有不恒等于零的解，当且仅当 $\lambda$ 是特征值时才可能。

**命题 (齐次方程解的线性组合)** @34

若 $\varphi_1(x)$ 是齐次方程 (2.51) 的解，则 $c\varphi_1(x)$ 也是它的解，这里 $c$ 是任意常数；若 $\varphi_1(x)$ 和 $\varphi_2(x)$ 是方程 (2.51) 的两个解，则其和 $\varphi_1(x)+\varphi_2(x)$ 也是它的解。因此，若 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_k(x)$ 满足齐次方程 (2.51)，则它们的线性组合 $c_1\varphi_1(x)+c_2\varphi_2(x)+\cdots+c_k\varphi_k(x)$ 也满足方程 (2.51)。于是，若齐次积分方程有一个不为零（即不恒为零）的解，则它就有无穷多个这样的解。

**定义 (特征函数或本征函数)** @34

齐次积分方程的非零解称为核 $K(x,s)$ 的**特征函数**或**本征函数**，且它们是同已知的特征值相对应的。

**定理 2.4** @34

在 $\lambda$ 平面的任意有限区域内，Fredholm 积分方程

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x) \tag{2.52}$$

只存在有限个特征值。

**注 1 (特征值的个数)** @34

从 Fredholm 第一定理，显示出下面的等价结果：Fredholm 方程的特征值的个数或为有限，或为可列；在后一情形，特征值随同它的个数增至无穷大。

**注 2 (退化核的特征值个数)** @35

若核是退化核，则特征值的个数一定是有限的。

**定理 2.5** @35

每一个特征值至少与一个特征函数对应。与一个已知特征值相对应的且是线性无关的特征函数的个数是有限的。

**定义 (特征值的秩)** @35

与特征值 $\lambda_0$ 对应的线性无关特征函数的个数 $r$ 称为特征值 $\lambda_0$ 的**秩**。

**定义 (Fredholm 算子与共轭算子)** @35

积分算子

$$K\varphi=\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s$$

称为 Fredholm 算子；

$$K^*\psi=\int_a^b\overline{K(s,x)}\psi(s)\,\mathrm{d}s$$

称为关于 $K\varphi$ 的共轭算子。显然 $K\varphi$ 也是关于 $K^*\psi$ 的共轭算子。称 $K^*(x,s)=\overline{K(s,x)}$ 为核 $K(x,s)$ 的**共轭核**。

**定义 (数量积)** @35

以积分

$$(\varphi,\psi)=\int_a^b\varphi(x)\overline{\psi(x)}\,\mathrm{d}x$$

表示两个函数 $\varphi(x)$ 与 $\psi(x)$ 的**数量积**。

**命题 (共轭算子的定义性质)** @36

$$(K\varphi,\psi)=(\varphi,K^*\psi).$$

**命题 (积分算子的复合)** @36

若 $K\varphi$ 和 $L\varphi$ 为两个积分算子：

$$K\varphi=\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s,\qquad L\varphi=\int_a^b L(x,s)\varphi(s)\,\mathrm{d}s,$$

则 $K(L\varphi)$ 也是积分算子，且有

$$K(L\varphi)=\int_a^b M(x,s)\varphi(s)\,\mathrm{d}s,\qquad M(x,s)=\int_a^b K(x,t)L(t,s)\,\mathrm{d}t.$$

有时也把 $K(L\varphi)$ 记为 $KL\varphi$。应注意，在一般情况下，$KL\varphi\neq LK\varphi$。

**命题 (积分算子的幂与迭核)** @36

若记 $K^2\varphi=KK\varphi$，$K^3\varphi=KK^2\varphi$，$\cdots$，$K^n\varphi=KK^{n-1}\varphi$，则有

$$K^n\varphi=\int_a^b K_n(x,s)\varphi(s)\,\mathrm{d}s,$$

其中 $K_n(x,s)$ 是核 $K(x,s)$ 的 $n$ 次迭核。

**命题 (乘积算子的共轭)** @36

$$(KL)^*\varphi=L^*K^*\varphi.$$

**命题 (共轭算子的幂)** @37

$$(K^n)^*=(K^*)^n.$$

也就是说：$n$ 次迭核的共轭核是共轭核的 $n$ 次迭核。

**定理 2.6** @37

若 $\lambda_0$ 是核 $K(x,s)$ 的特征值，则 $\bar{\lambda}_0$ 是它的共轭核 $\overline{K(s,x)}$ 的特征值，且方程

$$\varphi(x)-\lambda_0\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=0 \tag{2.53}$$

的线性无关的特征函数的个数，与它的共轭方程

$$\psi(x)-\bar{\lambda}_0\int_a^b\overline{K(s,x)}\psi(s)\,\mathrm{d}s=0 \tag{2.54}$$

的特征函数的个数是相同的。

**定理 2.7** @38

设 $\lambda_0$ 是核 $K(x,s)$ 的一个特征值，则非齐次方程

$$\varphi(x)-\lambda_0\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x) \tag{2.60}$$

有解的充分必要条件为：这方程的自由项 $f(x)$ 与共轭齐次方程

$$\psi(x)-\bar{\lambda}_0\int_a^b\overline{K(s,x)}\psi(s)\,\mathrm{d}s=0$$

的一切特征函数成正交。

**定义 (正交标准化)** @39

所谓线性无关函数 $\varphi_1(x),\cdots,\varphi_m(x)$ 为正交标准的，是指：如果

$$(\varphi_j,\varphi_k)=\begin{cases}0, & \text{当 }j\neq k,\\ 1, & \text{当 }j=k.\end{cases}$$

任意的线性无关函数列 $\varphi_1(x),\cdots,\varphi_m(x)$ 都可以正交标准化，其方法可参见第四章 §2。

**命题 (非齐次方程解的通解结构)** @40

值得指出，若 $\lambda_0$ 是一个特征值，且方程 (2.60) 有解，则它有无穷多个解，它的通解可以写成

$$\Phi(x)=\varphi_0(x)+c_1\varphi_1(x)+c_2\varphi_2(x)+\cdots+c_m\varphi_m(x), \tag{2.62}$$

其中 $\varphi_0(x)$ 是非齐次方程 (2.60) 的一个特解；$\varphi_1(x),\varphi_2(x),\cdots,\varphi_m(x)$ 是对应于齐次方程的所有线性无关的特征函数系。

**定理 (Fredholm 交错定理)** @40

或者有任意自由项的非齐次积分方程有解，或者和它对应的齐次方程有不恒等于零的解。

### 2.6 Fredholm 公式（p41–48）

#### 6 Fredholm 公式 @41

**命题 (解核级数的有效范围)** @41

在 §1 中建立的解核的表示式

$$\Gamma(x,s;\lambda)=\sum_{m=1}^{\infty}\lambda^{m-1}K_m(x,s), \tag{2.63}$$

它对较小的 $\lambda$ 值是有效的，即当 $|\lambda|<B^{-1}$ 时，级数 (2.63) 对于一切变量 $x$ 和 $s$ 是绝对收敛且一致收敛的。本节还要寻求解核的另一个解析式，这个解析式对于参数 $\lambda$ 的一切正则值是有效的。

**定义 (Fredholm 行列式)** @41

假设核 $K(x,s)$ 是有界的，即存在正常数 $M$，使得对一切变量 $x,s$ 有

$$|K(x,s)|<M.$$

下列 $D(\lambda)$ 称为 **Fredholm 行列式**：

$$D(\lambda)=1+\sum_{n=1}^{\infty}(-1)^n\frac{\lambda^n}{n!}d_n, \tag{2.64}$$

其中

$$d_n=\int_a^b\cdots\int_a^b K\begin{pmatrix}t_1,t_2,\cdots,t_n\\ t_1,t_2,\cdots,t_n\end{pmatrix}\mathrm{d}t_1\mathrm{d}t_2\cdots\mathrm{d}t_n, \tag{2.65}$$

而

$$K\begin{pmatrix}t_1,t_2,\cdots,t_n\\ t_1,t_2,\cdots,t_n\end{pmatrix}=\begin{vmatrix}K(t_1,t_1)&K(t_1,t_2)&\cdots&K(t_1,t_n)\\ K(t_2,t_1)&K(t_2,t_2)&\cdots&K(t_2,t_n)\\ \cdots\cdots&\cdots\cdots&\cdots&\cdots\cdots\\ K(t_n,t_1)&K(t_n,t_2)&\cdots&K(t_n,t_n)\end{vmatrix}. \tag{2.66}$$

**命题 (Fredholm 行列式是整函数)** @41

级数 (2.64) 对一切复数 $\lambda$ 都是收敛的，即 $D(\lambda)$ 是 $\lambda$ 的整函数。

**引理 (Hadamard 引理)** @41

设行列式 $\Delta=\det|a_{jk}|$（$j,k=1,2,\cdots,n$），则

$$|\Delta|^2\leqslant\sum_{k=1}^n|a_{1k}|^2\cdot\sum_{k=1}^n|a_{2k}|^2\cdots\sum_{k=1}^n|a_{nk}|^2.$$

特别地，若所有 $|a_{jk}|\leqslant M$，就有 $|\Delta|^2\leqslant n^nM^{2n}$，即 $|\Delta|\leqslant M^nn^{n/2}$。

**命题 (Fredholm 行列式系数的估计)** @42

当 $|K(x,s)|<M$ 时，由 Hadamard 引理知

$$\left|K\begin{pmatrix}t_1,t_2,\cdots,t_n\\ t_1,t_2,\cdots,t_n\end{pmatrix}\right|\leqslant M^nn^{n/2},$$

从而

$$|d_n|\leqslant n^{n/2}[M(b-a)]^n.$$

**定义 (Fredholm 一阶子式级数)** @42

将 $D(\lambda)$ 乘以级数 (2.63) 又得到一个级数，记为 $D(x,s;\lambda)$。在 $|\lambda|<\dfrac{1}{M(b-a)}$ 内，$D(\lambda)$ 和 $\Gamma(x,s;\lambda)$ 都是绝对收敛和一致收敛的幂级数，可用两个级数的简单相乘得到

$$D(x,s;\lambda)=K(x,s)D(\lambda)+\lambda\int_a^b K(x,t)D(t,s;\lambda)\,\mathrm{d}t, \tag{2.67}$$

并且

$$D(x,s;\lambda)=K(x,s)+\sum_{n=1}^{\infty}(-1)^n\frac{\lambda^n}{n!}d_n(x,s), \tag{2.68}$$

其中系数 $d_n(x,s)$ 可由比较等式 (2.67) 中 $\lambda$ 的同次幂系数得到，它们是

$$d_n(x,s)=K(x,s)d_n-n\int_a^b K(x,t)d_{n-1}(t,s)\,\mathrm{d}t,\qquad d_0(x,s)=K(x,s). \tag{2.69}$$

(2.69) 式给出了逐次计算系数 $d_n(x,s)$ 的递推公式。

**命题 (一阶子式系数的积分表示)** @44

对任意正整数 $n$，有

$$d_n(x,s)=\int_a^b\int_a^b\cdots\int_a^b K\begin{pmatrix}x,t_1,t_2,\cdots,t_n\\ s,t_1,t_2,\cdots,t_n\end{pmatrix}\mathrm{d}t_1\mathrm{d}t_2\cdots\mathrm{d}t_n. \tag{2.71}$$

应用 Hadamard 引理于 (2.71) 式，可得估计式

$$|d_n(x,s)|\leqslant(n+1)^{\frac{n+1}{2}}M^{n+1}(b-a)^n.$$

从而级数 (2.68) 关于一切复数 $\lambda$ 是绝对收敛且一致收敛的。

**定理 (Fredholm 公式)** @44

解核函数可以表示为

$$\Gamma(x,s;\lambda)=\frac{D(x,s;\lambda)}{D(\lambda)}. \tag{2.72}$$

这公式给出了解核函数 $\Gamma(x,s;\lambda)$ 在复数 $\lambda$ 的全平面上的解析延拓，且显示解核是 $\lambda$ 的半纯函数。

**定义 (一阶子式与 Fredholm 分母)** @44

(2.72) 中的 $D(x,s;\lambda)$ 称为 **Fredholm 的一阶子式**；$D(\lambda)$ 称为 **Fredholm 分母**。这两者又都称为 **Fredholm 级数**。

**注 3 (平方可积核的 Fredholm 公式)** @44

如果核 $K(x,s)$ 关于变量 $x,s$ 是平方绝对可积的函数，上面的结论可以证明仍然有效。请参阅下列论文：T. Carleman, Math. Zeits, Vol. 9, H. 3/4, 1921；C. Г. Михлин, ДАН СССР, том 62, № 9, 1944。

**定理 2.8** @45

解核 $\Gamma(x,s;\lambda)$ 可以用在 $\lambda$ 全平面上为绝对收敛且一致收敛的 Fredholm 级数 $D(x,s;\lambda)$ 和 $D(\lambda)$ 的商表示之。这两个级数的系数 $d_n(x,s)$ 和 $d_n$ 之间有如下关系式：

$$d_{n+1}=\int_a^b d_n(s,s)\,\mathrm{d}s. \tag{2.73}$$

**定理 2.9** @45

解核 $\Gamma(x,s;\lambda)$ 在 $\lambda$ 全平面上是半纯函数，解核的极点都是 $D(\lambda)$ 的零点；反之，函数 $D(\lambda)$ 的所有零点都是解核的极点。

**命题 (Fredholm 行列式的导数)** @45

由 (2.73) 式，可得一般公式

$$D'(\lambda)=-\int_a^b D(s,s;\lambda)\,\mathrm{d}s. \tag{2.74}$$

**定理 2.10** @46

解核 $\Gamma(x,s;\lambda)$ 的极点都是齐次方程 (2.51) 的特征值；反之，齐次方程 (2.51) 的每一个特征值都是解核的极点。

**定理 2.11** @47

函数 $D(\lambda)$ 的一切零点都是齐次积分方程 (2.51) 的特征值；反之，齐次方程 (2.51) 的特征值也都是 $D(\lambda)$ 的零点。

**例 3 (求核 $K(x,s)=x+s$ 的解核)** @47

求核

$$K(x,s)=x+s \tag{2.77}$$

的解核 $\Gamma(x,s;\lambda)$。求得

$$\Gamma(x,s;\lambda)=\frac{x+s-\left[\frac{1}{2}(x+s)-xs-\frac{1}{3}\right]\lambda}{1-\lambda-\frac{\lambda^2}{12}}. \tag{2.78}$$

**例 4 (指数核方程的解核)** @48

求方程

$$\varphi(x)+\lambda\int_0^1\mathrm{e}^{x+s}\varphi(s)\,\mathrm{d}s=f(x) \tag{2.79}$$

的解核。求得解核与方程的解分别为

$$\Gamma(x,s;\lambda)=\frac{D(x,s;\lambda)}{D(\lambda)}=-\frac{2\mathrm{e}^{x+s}}{2+\lambda(\mathrm{e}^2-1)},$$

$$\varphi(x)=f(x)-\lambda\int_0^1\frac{2\mathrm{e}^{x+s}}{2+\lambda(\mathrm{e}^2-1)}f(s)\,\mathrm{d}s. \tag{2.80}$$

### 2.7 所得结果的推广（p48–49）

#### 7 所得结果的推广 @48

**构造 (高维区域与曲面上的积分方程)** @48

在前面的积分方程理论的叙述中，假设未知函数 $\varphi(x)$ 和自由项 $f(x)$ 都是单变量 $x$ 的函数，这个变量在区间 $[a,b]$ 内变化，此区间也是核 $K(x,s)$ 的两个变量 $x,s$ 的变化区间。若设函数 $\varphi(M)$ 和 $f(M)$ 都是任意维有限区域内或某个光滑曲面上或某条光滑曲线上的点的函数，而核 $K(M,N)$ 是一对点 $M$ 及 $N$ 的函数，这对点在上面所提到的区域内或曲面上或曲线上变动，且在积分方程中的积分为展布在所提到的区域内或曲面上或曲线上的积分，因而积分方程可以写为如下形式：

$$\varphi(M)=f(M)+\lambda\int K(M,N)\varphi(N)\,\mathrm{d}\omega_N,$$

这里只写出一个积分符号，但要理解为这个积分是对于所提到的区域或曲面或曲线上的积分，而 $\mathrm{d}\omega_N$ 是相应的体积元素或面积元素或曲线上的弧素。

**命题 (推广形式下 Fredholm 理论仍成立)** @49

在上述区域、曲面或曲线上的积分方程情形，前面几节所叙述的理论仍保持成立。如设变点经过的不是一个线段或一个区域，而是几个分离的线段或区域，前面所述理论也是依然成立的。

### 2.8 弱奇性积分方程（p49–56）

#### 8 弱奇性积分方程 @49

**定义 (弱奇性核)** @49

所谓弱奇性积分方程就是它的核有以下形式：

$$K(x,s)=\frac{H(x,s)}{|x-s|^{\alpha}},$$

其中 $0<\alpha<1$，且 $H(x,s)$ 是一个有界函数。

若在 $n$ 维空间中的有限区域 $\Omega$ 内考虑积分方程，则弱奇性核为

$$K(M,M_1)=\frac{H(M,M_1)}{r^{\alpha}}\quad(0<\alpha<n), \tag{2.81}$$

其中 $M$ 及 $M_1$ 为 $\Omega$ 内的任意两点，$r$ 为这两点间的距离。

**定理 (弱奇性方程的 Fredholm 定理)** @49

关于弱奇性积分方程的理论和 Fredholm 的理论是几乎完全相同的。Fredholm 诸定理以及 Fredholm 交错定理对于弱奇性积分方程皆保持有效。

**定理 2.12** @49

设

$$|P(M,M_1)|<\frac{A_1}{r^{\alpha}},\qquad |Q(M,M_1)|<\frac{A_2}{r^{\beta}},$$

其中 $A_1$ 及 $A_2$ 是正常数，且 $0\leqslant\alpha<n$，$0\leqslant\beta<n$。则对于核

$$K(M,M_1)=\int_{\Omega}P(M,M_2)Q(M_2,M_1)\,\mathrm{d}M_2$$

有下面估计：

$$|K(M,M_1)|<\begin{cases}C, & \text{当 }\alpha+\beta<n;\\ C|\ln r|+C_1, & \text{当 }\alpha+\beta=n;\\ \dfrac{C}{r^{\alpha+\beta-n}}, & \text{当 }\alpha+\beta>n,\end{cases} \tag{2.82}$$

其中 $C$ 与 $C_1$ 是正常数。

**定理 2.13** @51

如果核是弱奇性的，则从某一个迭核以后的一切迭核是有界的。

**命题 (弱奇性核迭核的估计)** @51

若核 $K(M,M_1)$ 具有 (2.81) 的形式，则由定理 2.12，它的 $m$ 次迭核有以下估计：

$$|K_m(M,M_1)|<\begin{cases}\dfrac{C_m}{r^{m\alpha-(m-1)n}}, & \text{当 }m\alpha-(m-1)n>0\text{ 时},\\ C_m, & \text{当 }m\alpha-(m-1)n<0\text{ 时},\end{cases}$$

其中 $C_m$ 是一个正常数。于是，若取 $m$ 为适合不等式

$$m>\frac{n}{n-\alpha} \tag{2.86}$$

的任一整数，则 $K_m(M,M_1)$ 就是有界函数了。

**定义 (算子记号 E)** @51

用 $E\varphi$ 表示任一函数 $\varphi(M)$，即

$$E\varphi=\varphi(M).$$

这样，积分方程可写为

$$\varphi(M)-\lambda\int_{\Omega}K(M,M_1)\varphi(M_1)\,\mathrm{d}M_1=(E-\lambda K)\varphi.$$

**命题 (算子多项式的乘法)** @52

若将记号 $E$ 看作 $1$，则含有算子 $K$ 的乘幂的几个多项式相乘即可看作是寻常多项式相乘。例如

$$(E-\lambda K)(E+\lambda K)\varphi=(E-\lambda^2K^2)\varphi=\varphi(M)-\lambda^2\int_{\Omega}K_2(M,M_1)\varphi(M_1)\,\mathrm{d}M_1.$$

**构造 (弱奇性方程化为有界核 Fredholm 方程)** @52

讨论方程

$$\varphi(M)-\lambda\int_{\Omega}K(M,M_1)\varphi(M_1)\,\mathrm{d}M_1=f(M), \tag{2.87}$$

其中核 $K(M,M_1)$ 具有 (2.81) 的形式。设 $m$ 是适合不等式 (2.86) 的任一整数，则方程 (2.87) 可写成

$$(E-\lambda K)\varphi=f(M).$$

两边乘以算子

$$(E-\varepsilon\lambda K)(E-\varepsilon^2\lambda K)\cdots(E-\varepsilon^{m-1}\lambda K)=E+\lambda K+\lambda^2K^2+\cdots+\lambda^{m-1}K^{m-1},$$

其中 $\varepsilon=\mathrm{e}^{\frac{2\pi i}{m}}$，于是得到核为有界的 Fredholm 方程

$$(E-\lambda^mK^m)\varphi=(E+\lambda K+\lambda^2K^2+\cdots+\lambda^{m-1}K^{m-1})f(M),$$

或更详细地写出为

$$\begin{aligned}\varphi(M)-\lambda^m\int_{\Omega}K_m(M,M_1)\varphi(M_1)\,\mathrm{d}M_1={}&f(M)+\lambda\int_{\Omega}K(M,M_1)f(M_1)\,\mathrm{d}M_1\\ &+\lambda^2\int_{\Omega}K_2(M,M_1)f(M_1)\,\mathrm{d}M_1+\cdots\\ &+\lambda^{m-1}\int_{\Omega}K_{m-1}(M,M_1)f(M_1)\,\mathrm{d}M_1.\end{aligned} \tag{2.88}$$

显然方程 (2.87) 的一切解都满足方程 (2.88)。反之，却不一定。也就是说方程 (2.88) 可能有解不满足方程 (2.87)。

**定义 (弱奇性方程的特征值)** @52

若有一值 $\lambda_0$ 使得积分方程

$$(E-\lambda_0K)\varphi=0$$

有不恒等于零的解，则 $\lambda_0$ 称为核 $K(M,M_1)$ 的一个**特征值**。

**定义 (正则值)** @55

若 $\lambda$ 不是方程 (2.87) 的特征值，则称这样的 $\lambda$ 是**正则值**。

**命题 (正则值对应唯一解)** @55

若 $\lambda$ 是一个正则值，则方程 (2.87) 有唯一解。

### 2.9 奇异情况（p56–58）

#### 9 奇异情况 @56

**定义 (奇异情形)** @56

对于某些积分方程，Fredholm 定理可能不成立。例如当积分方程的积分区域为无限时，或者积分方程的核不是弱奇性时，就会出现这种情形。这样的积分方程称为属于**奇异情形**。奇异情形的积分方程不属于本书讨论的范围。

**例 5 (积分区域为无限的奇异积分方程)** @56

形如

$$\varphi(x)=\lambda\int_{-\infty}^{+\infty}\mathrm{e}^{-|x-s|}\varphi(s)\,\mathrm{d}s \tag{2.94}$$

的积分方程，当 $\lambda=\dfrac{1+a^2}{2}$ 时，恒有解 $\varphi(x)=\mathrm{e}^{iax}$，其中 $a$ 是实数。换言之，一切实数 $\lambda\geqslant\dfrac{1}{2}$ 都是方程 (2.94) 的特征值。这表明在 $\lambda$ 的有限区域内，方程 (2.94) 有无穷多个特征值。

**例 6 (正弦核奇异积分方程)** @56

形如

$$\varphi(x)=\lambda\int_0^{\infty}\sin(xs)\varphi(s)\,\mathrm{d}s \tag{2.95}$$

的积分方程，当取 $\lambda=\pm\sqrt{\dfrac{2}{\pi}}$ 时，方程 (2.95) 便有无穷多个线性无关解

$$\varphi(x)=\mathrm{e}^{-ax}\pm\sqrt{\frac{2}{\pi}}\frac{x}{a^2+x^2}, \tag{2.96}$$

式中 $a$ 是任意正数。

### 第2章 习题（p248–250）

**习题 1 (逐次逼近法解积分方程)** @248

用逐次逼近法解下列各积分方程：

1)

$$\varphi(x)-\frac{1}{2}\int_0^1 \varphi(s)\,\mathrm{d}s=e^x;$$

2)

$$\varphi(x)+\lambda\int_0^1 e^{x+s}\varphi(s)\,\mathrm{d}s=x.$$

**习题 2 (逐次逼近与解核)** @248

用逐次逼近法解以下各积分方程，并写出相应的解核：

1)

$$\varphi(x)-\lambda\int_0^1 (x+s)\varphi(s)\,\mathrm{d}s=18x^2-9x-4;$$

2)

$$\varphi(x)-\lambda\int_0^1 x e^s\varphi(s)\,\mathrm{d}s=f(x).$$

**习题 3 (解第二类Volterra方程)** @248

解 Volterra 型第二种积分方程

$$\varphi(x)-\lambda\int_0^x e^{k(x-s)}\varphi(s)\,\mathrm{d}s=f(x),$$

并写出它的解核，其中 $k$ 是实常数.

**习题 4 (解Volterra型积分方程)** @248

解下列各个 Volterra 型第二种积分方程：

1)

$$\varphi(x)-3\int_0^x \cos(x-s)\varphi(s)\,\mathrm{d}s=e^x;$$

2)

$$\varphi(x)-\int_0^x [1+2(x-s)]\varphi(s)\,\mathrm{d}s=x+1.$$

**习题 5 (解退化核积分方程)** @248

解下列各退化核积分方程（假设 $\lambda$ 不是特征值）：

1)

$$\varphi(x)-\lambda\int_0^1 xs\,\varphi(s)\,\mathrm{d}s=e^x;$$

2)

$$\varphi(x)-\lambda\int_0^1 (x-s)\varphi(s)\,\mathrm{d}s=x;$$

3)

$$\varphi(x)-\lambda\int_0^1 e^{x+s}\varphi(s)\,\mathrm{d}s=x^2;$$

4)

$$\varphi(x)-\lambda\int_0^1 x e^s\varphi(s)\,\mathrm{d}s=f(x);$$

5)

$$\varphi(x)-\lambda\int_0^{2\pi} (\sin x\cdot\sin s)\varphi(s)\,\mathrm{d}s=f(x);$$

6)

$$\varphi(x)-\lambda\int_0^\pi (1+\sin x\cdot\sin s)\varphi(s)\,\mathrm{d}s=x.$$

**习题 6 (证明解核满足的方程)** @248

试证明：解核满足以下方程

$$\Gamma(x,s;\lambda)=K(x,s)+\lambda\int_a^b \Gamma(x,t;\lambda)K(t,s)\,\mathrm{d}t.$$

**习题 7 (退化核方程与特征值)** @249

解下列各退化核积分方程，并问当 $\lambda$ 是特征值时，积分方程是否可解？

1)

$$\varphi(x)-\lambda\int_0^{10} xs\,\varphi(s)\,\mathrm{d}s=e^x;$$

2)

$$\varphi(x)-\lambda\int_0^1 (1+xs)\varphi(s)\,\mathrm{d}s=x^2;$$

3)

$$\varphi(x)-\lambda\int_0^1 (x^2s+xs^2)\varphi(s)\,\mathrm{d}s=x;$$

4)

$$\varphi(x)-\int_{-\pi}^{\pi}\cos(x+2s)\varphi(s)\,\mathrm{d}s=\cos x;$$

5)

$$\varphi(x)-\int_0^1 (1+s)\varphi(s)\,\mathrm{d}s=x;$$

6)

$$\varphi(x)-\lambda\int_0^\pi \cos x\cdot\varphi(s)\,\mathrm{d}s=0.$$

**习题 8 (证明齐次方程只有零解)** @249

试证明：齐次积分方程

$$\varphi(x)=\lambda\int_0^\pi (\sin x\cdot\sin 2s+\sin 3x\cdot\sin 4s)\varphi(s)\,\mathrm{d}s$$

只有零解.

**习题 9 (质量分布引力的规律)** @249

设在 $OY$ 轴上有一个纯质量分布，它关于 $OX$ 轴是对称的；在 $OX$ 轴上有一点 $A(x,0)$，它以某种规律吸引 $OY$ 轴. 现在已知点 $A$ 对整个 $OY$ 轴的引力是 $\psi(x)$，求此规律.

**习题 10 (用Fredholm方法解方程)** @249

用 Fredholm 方法解下列各积分方程：

1)

$$\varphi(x)-\int_0^1 xs\,\varphi(s)\,\mathrm{d}s=x;$$

2)

$$\varphi(x)-\int_a^b x\varphi(s)\,\mathrm{d}s=\cos x;$$

3)

$$\varphi(x)-\lambda\int_0^1 e^{x+s}\varphi(s)\,\mathrm{d}s=x.$$

**习题 11 (证明叠核特征值关系)** @249

设 $\lambda$ 是核 $K(x,s)$ 的任一特征值，$\varphi(x)$ 是与 $\lambda$ 相对应的特征函数. 试证明：$\lambda^n$ 是核 $K_n(x,s)$ 的特征值，且 $\varphi(x)$ 是 $K_n(x,s)$ 对应于 $\lambda^n$ 的特征函数.

**习题 12 (列积分方程的一般解)** @249

假设积分方程（$K(x,s)$ 和 $f(x)$ 都是已知实函数）

$$\varphi(x)+\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x)$$

的齐次方程有非零解 $\varphi_1(x),\cdots,\varphi_n(x)$，且右端函数 $f(x)$ 适合可解性条件. 试证明：存在广义解核 $\Gamma(x,s)$，上列积分方程的一般解可以表成形式

$$\varphi(x)=f(x)+\int_a^b \Gamma(x,s)f(s)\,\mathrm{d}s+c_1\varphi_1(x)+\cdots+c_n\varphi_n(x),$$

其中 $c_1,\cdots,c_n$ 都是任意常数.

## 第3章 积分方程组

### 3.1 术语和记号（p59–62）

#### 1 术语和记号 @59

**定义 (向量函数与数量函数)** @59

考虑某个变量 $x$ 的 $n$ 个有确定次序的函数 $\varphi_1(x),\cdots,\varphi_n(x)$，它们都定义在同一个区间 $[a,b]$ 上，一般来说都是复函数。把这 $n$ 个函数称为以 $\varphi_1(x),\cdots,\varphi_n(x)$ 为分量的**向量**，记为 $\varphi(x)$，即

$$\varphi(x)=(\varphi_1,\cdots,\varphi_n).$$

向量 $\varphi(x)$ 是变量 $x$ 的函数。为了与向量函数区别起见，有时把普通函数（例如 $\varphi_1(x),\varphi_2(x)$ 等等）称为**数量函数**。

**定义 (向量的相等与乘积)** @59

两个向量相等，是指这两个向量的对应分量都分别相等。两个向量 $\varphi(x)=(\varphi_1,\cdots,\varphi_n)$ 同 $\psi(x)=(\psi_1,\cdots,\psi_n)$ 的乘积 $\varphi\psi$ 是指以下式确定的数量函数：

$$\varphi\psi=\sum_{j=1}^n\varphi_j\psi_j.$$

显然 $\varphi\psi=\psi\varphi$。

**定义 (元素为函数的 n 阶矩阵)** @59

设

$$K=(K_{jk})=\begin{pmatrix}K_{11}&K_{12}&\cdots&K_{1n}\\ K_{21}&K_{22}&\cdots&K_{2n}\\ \cdots\cdots\cdots\cdots\cdots\cdots\\ K_{n1}&K_{n2}&\cdots&K_{nn}\end{pmatrix}$$

是以 $K_{jk}$ ($j,k=1,\cdots,n$) 为元素的矩阵，其阶为 $n$。假设元素 $K_{jk}$ 皆为两个变量 $x,s$ 的数量函数，即 $K_{jk}=K_{jk}(x,s)$，一般来说它们也都是复值函数。与此相应，有时也可以写为 $K=K(x,s)$。

**定义 (矩阵的乘积)** @60

两个 $n$ 阶矩阵 $A=(A_{jk})$ ($j,k=1,\cdots,n$) 与 $B=(B_{lm})$ ($l,m=1,\cdots,n$) 的乘积是指以 $C_{jk}=\sum_{l=1}^n A_{jl}B_{lk}$ 为元素的 $n$ 阶矩阵 $C=(C_{jk})$ ($j,k=1,\cdots,n$)，即 $C_{jk}$ 是矩阵 $A$ 的第 $j$ 行与矩阵 $B$ 的第 $k$ 列的对应元素的乘积的和。记为 $C=AB$。

**定义 (共轭向量与共轭矩阵)** @60

复值向量与矩阵的共轭，是指分别由原向量的所有分量与原矩阵的所有元素的复共轭值所组成的向量与矩阵。即若设原向量与原矩阵为

$$\varphi=(\varphi_1,\cdots,\varphi_n),\qquad K=\begin{pmatrix}K_{11}&K_{12}&\cdots&K_{1n}\\ \cdots\cdots\cdots\cdots\cdots\cdots\\ K_{n1}&K_{n2}&\cdots&K_{nn}\end{pmatrix},$$

则与之共轭的向量与矩阵即为

$$\overline{\varphi}=(\overline{\varphi_1},\cdots,\overline{\varphi_n}),\qquad\overline{K}=\begin{pmatrix}\overline{K_{11}}&\overline{K_{12}}&\cdots&\overline{K_{1n}}\\ \cdots\cdots\cdots\cdots\cdots\cdots\\ \overline{K_{n1}}&\overline{K_{n2}}&\cdots&\overline{K_{nn}}\end{pmatrix}.$$

**定义 (转置矩阵)** @60

把矩阵 $K$ 的转置矩阵记为 $K^T$，则

$$K^T=(K_{jk}^T),\qquad K_{jk}^T=K_{kj},$$

即

$$K=\begin{pmatrix}K_{11}&K_{12}&\cdots&K_{1n}\\ K_{21}&K_{22}&\cdots&K_{2n}\\ \cdots\cdots\cdots\cdots\cdots\cdots\\ K_{n1}&K_{n2}&\cdots&K_{nn}\end{pmatrix},\qquad K^T=\begin{pmatrix}K_{11}&K_{21}&\cdots&K_{n1}\\ K_{12}&K_{22}&\cdots&K_{n2}\\ \cdots\cdots\cdots\cdots\cdots\cdots\\ K_{1n}&K_{2n}&\cdots&K_{nn}\end{pmatrix}.$$

**定义 (线性变换)** @60

具有系数矩阵 $A$ 的线性变换

$$\psi_j=\sum_{k=1}^n A_{jk}\varphi_k\qquad(j=1,\cdots,n)$$

把向量 $\varphi=(\varphi_1,\cdots,\varphi_n)$ 变成向量 $\psi=(\psi_1,\cdots,\psi_n)$，这个变换可简单地记为

$$\psi=A\varphi.$$

**命题 (线性变换的复合对应矩阵乘积)** @61

如果同时又有 $\varphi=B\omega$，这里 $B$ 是某个矩阵，$\omega$ 是一个向量，将此式代入 $\psi=A\varphi$，得

$$\psi=AB\omega=C\omega.$$

**命题 (矩阵乘积的向量数量积恒等式)** @61

设 $\varphi$ 和 $\psi$ 是两个向量，$A$ 是某个矩阵，用 $\psi A\varphi$ 表示向量 $\psi$ 与向量 $A\varphi$ 的乘积。经直接验证，可知

$$\psi A\varphi=\varphi A^T\psi, \tag{*}$$

其中 $A^T$ 是 $A$ 的转置矩阵。

**定义 (向量的线性组合)** @61

$\nu$ 个向量

$$\varphi^{(1)}=(\varphi_1^{(1)},\cdots,\varphi_n^{(1)}),\quad\varphi^{(2)}=(\varphi_1^{(2)},\cdots,\varphi_n^{(2)}),\quad\cdots,\quad\varphi^{(\nu)}=(\varphi_1^{(\nu)},\cdots,\varphi_n^{(\nu)})$$

的线性组合是指向量

$$\psi=\sum_{k=1}^\nu C_k\varphi^{(k)},$$

其中 $C_k$ ($k=1,\cdots,\nu$) 皆为常数，一般来说它们都是复数。这个向量是以

$$\psi_j=\sum_{k=1}^\nu C_k\varphi_j^{(k)}\qquad(j=1,\cdots,n)$$

作为分量的向量。

**定义 (向量的线性相关与线性无关)** @61

如果存在不全为零的常数 $C_k$ ($k=1,\cdots,\nu$)，使对于所考虑的向量的定义区间内的所有值恒有

$$\sum_{k=1}^\nu C_k\varphi^{(k)}=0,$$

或同样地有

$$\sum_{k=1}^\nu C_k\varphi_j^{(k)}=0\qquad(j=1,\cdots,n),$$

就称所考虑的向量 $\varphi^{(1)},\cdots,\varphi^{(\nu)}$ 在其定义区间内是**线性相关的**。对相反的情形，就称为向量 $\varphi^{(1)},\cdots,\varphi^{(\nu)}$ 在其定义区间内是**线性无关的**。

**定义 (向量与矩阵的有界性、连续性、可积性)** @61

称向量或矩阵是有界的、连续的、可积的，是指它们的所有分量或元素都分别是有界的、连续的、可积的。

**定义 (向量函数的数量积)** @61

设向量 $\varphi(x)=(\varphi_1,\cdots,\varphi_n)$ 和 $\psi(x)=(\psi_1,\cdots,\psi_n)$ 都是在区间 $[a,b]$ 上可积的，定义

$$(\varphi,\psi)=\int_a^b\varphi(x)\overline{\psi(x)}\,\mathrm{d}x.$$

**命题 (数量积的共轭对称性)** @62

对于任意两个可积向量 $\varphi(x)$ 和 $\psi(x)$，下式显然成立：

$$(\varphi,\psi)=\overline{(\psi,\varphi)}.$$

### 3.2 Fredholm 积分方程组（p62–66）

#### 2 Fredholm 积分方程组 @62

**定义 (Fredholm 积分方程组)** @62

在应用上常会遇到如下形式的 Fredholm 积分方程组：

$$\varphi_j(x)-\lambda\sum_{l=1}^n\int_a^b K_{jl}(x,s)\varphi_l(s)\,\mathrm{d}s=f_j(x)\qquad(j=1,\cdots,n), \tag{3.1}$$

其中 $K_{jl}(x,s)$ 和 $f_j(x)$ ($j,l=1,\cdots,n$) 都是平方绝对可积的已知函数；而 $\varphi_1(x),\cdots,\varphi_n(x)$ 是未知函数。

**定义 (Fredholm 积分方程组的向量形式与核)** @62

引进记号

$$\varphi(x)=(\varphi_1(x),\cdots,\varphi_n(x)),\qquad K(x,s)=\begin{pmatrix}K_{11}(x,s)&K_{12}(x,s)&\cdots&K_{1n}(x,s)\\ K_{21}(x,s)&K_{22}(x,s)&\cdots&K_{2n}(x,s)\\ \cdots\cdots\cdots\cdots\cdots\cdots\cdots\\ K_{n1}(x,s)&K_{n2}(x,s)&\cdots&K_{nn}(x,s)\end{pmatrix},$$

$$f(x)=(f_1(x),\cdots,f_n(x)),$$

则积分方程组 (3.1) 可以写成向量形式的积分方程：

$$N\varphi\equiv\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x). \tag{3.2}$$

矩阵 $K(x,s)$ 称为向量方程 (3.2) 或方程组 (3.1) 的**核**。向量方程 (3.2) 也称为 **Fredholm 积分方程**；方程组 (3.1) 称为 **Fredholm 积分方程组**。前面有关一个 Fredholm 积分方程的已知结果，几乎不需作任何改变，就可移植到向量方程 (3.2) 上。

**定义 (积分方程组的解)** @62

积分方程组 (3.1)（或同样地向量方程 (3.2)）的一个**解**，是指 $n$ 个函数 $\varphi_1(x),\cdots,\varphi_n(x)$（或同样地是指向量 $\varphi(x)=(\varphi_1,\cdots,\varphi_n)$），把它们代入方程组 (3.1)（或同样地代入向量方程 (3.2)），就得到一组恒等式。

**定义 (共轭向量方程与共轭方程组)** @63

方程

$$N^*\psi\equiv\psi(x)-\overline{\lambda}\int_a^b K^*(x,s)\psi(s)\,\mathrm{d}s=g(x) \tag{3.3}$$

称为方程 (3.2) 的**共轭向量方程**，其中 $\psi(x)$ 是未知向量，$g(x)$ 是已知向量，而

$$K^*(x,s)=\overline{K^T(s,x)}.$$

这里 $K^T$ 表示 $K$ 的转置矩阵。与向量方程 (3.3) 相应的数量形式方程组是

$$\psi_j(x)-\overline{\lambda}\sum_{l=1}^n\int_a^b\overline{K_{lj}(s,x)}\,\psi_l(s)\,\mathrm{d}s=g_j(x)\qquad(j=1,\cdots,n),$$

它就是积分方程组 (3.1) 的**共轭方程组**。

**命题 (共轭算子的数量积恒等式)** @63

容易验证，对于任意两个可积向量 $\varphi(x)$ 和 $\psi(x)$，有以下等式成立：

$$(N\varphi,\psi)=(\varphi,N^*\psi).$$

**命题 (齐次向量方程与共轭齐次方程的线性无关解)** @64

对于每个 $\lambda$ 值，齐次向量方程 $N\varphi=0$ 只有有限个线性无关解（向量），与它相共轭的齐次向量方程 $N^*\psi=0$ 也有同样个数的线性无关解（向量）。

**命题 (向量方程的 Fredholm 择一定理)** @64

如果齐次向量方程 $N\varphi=0$ 没有非零解，则向量方程 $N\varphi=f$ 对于任何右端的向量 $f(x)$ 都是唯一可解的；如果齐次向量方程 $N\varphi=0$ 有 $\nu$ 个非零解（向量），则当且仅当向量 $f(x)$ 适合以下条件

$$(f,\psi^{(j)})=0\qquad(j=1,\cdots,\nu) \tag{3.4}$$

时，向量方程 $N\varphi=f(x)$ 才是可解的，这里 $\psi^{(1)}(x),\cdots,\psi^{(\nu)}(x)$ 是共轭齐次向量方程 $N^*\psi=0$ 的所有线性无关解。

**定义 (解核矩阵)** @64

当 $\nu=0$ 时，即齐次向量方程 $N\varphi=0$ 没有非零解，则存在着向量方程 (3.2) 或核矩阵 $K(x,s)$ 的**解核矩阵** $\Gamma(x,s;\lambda)$，非齐次向量方程 $N\varphi=f(x)$ 的唯一解（向量）可以用它表为

$$\varphi(x)=f(x)+\lambda\int_a^b\Gamma(x,s;\lambda)f(s)\,\mathrm{d}s. \tag{3.5}$$

**命题 (解核矩阵的逐次逼近)** @64

当 $|\lambda|$ 充分小时，解核矩阵 $\Gamma(x,s;\lambda)$ 总可用逐次逼近法作出。

**命题 (共轭方程的解核矩阵与解)** @64

把矩阵 $\Gamma(x,s;\lambda)$ 转置，交换变量 $x,s$ 的位置，并且加共轭符号而得到的矩阵

$$\Gamma^*(x,s;\lambda)=\overline{\Gamma^T(s,x;\lambda)}$$

就是共轭向量方程 (3.3) 或核矩阵 $K^*(x,s)$ 的解核矩阵；因而，向量方程 $N^*\psi=g(x)$ 的解（向量）可由下面的公式

$$\psi(x)=g(x)+\overline{\lambda}\int_a^b\Gamma^*(x,s;\lambda)g(s)\,\mathrm{d}s$$

表示之。

**定义 (广义解核矩阵)** @64

在 $\nu>0$ 的情形，即齐次向量方程 $N\varphi=0$ 和 $N^*\psi=0$ 都有非零解（向量）的情形，存在着**广义解核矩阵**，我们仍然用 $\Gamma(x,s;\lambda)$ 表示之。这时，仅当条件 (3.4) 满足时，由式 (3.5) 所确定的向量 $\varphi(x)$ 才是向量方程 $N\varphi=f(x)$ 的一个解。

**注 (积分区域推广)** @64

正如我们在上一章 §7 中所指出的，这一节的结果可以推广到积分是展布在区域或曲面或曲线上的情形。

**构造 (把 Fredholm 积分方程组归结为单个积分方程)** @65

用 Fredholm 本人所提出的下述简单方法，可把积分方程组 (3.1) 归结为一个普通的数量积分方程，其积分路径由 $n$ 个同样的区间所构成。为叙述简单起见，以 $n=2$ 的情形说明之。考虑积分方程组

$$\begin{aligned}\varphi_1(x)&=f_1(x)+\lambda\int_a^b[K_{11}(x,s)\varphi_1(x)+K_{12}(x,s)\varphi_2(s)]\,\mathrm{d}s,\\ \varphi_2(x)&=f_2(x)+\lambda\int_a^b[K_{21}(x,s)\varphi_1(s)+K_{22}(x,s)\varphi_2(s)]\,\mathrm{d}s.\end{aligned} \tag{3.6}$$

为了把它们归结为一个方程，取两份区间 $[a,b]$ 作为积分方程的基本区间，这两份区间相互间无联系。若点 $M$ 在第一份区间上，则 $f(M)=f_1(M)$；若点 $M$ 在第二份区间上，则 $f(M)=f_2(M)$。类似地定义 $\varphi(M)=\varphi_1(M)$（当点 $M$ 在第一份区间上），$\varphi(M)=\varphi_2(M)$（当点 $M$ 在第二份区间上）。对核 $K(M,M_1)$ 按点 $M$、$M_1$ 所在的区间分段确定：当点 $M,M_1$ 都在第一份区间上时，$K(M,M_1)=K_{11}(M,M_1)$；当点 $M$ 在第一份区间上、点 $M_1$ 在第二份区间上时，$K(M,M_1)=K_{12}(M,M_1)$；当点 $M$ 在第二份区间上、点 $M_1$ 在第一份区间上时，$K(M,M_1)=K_{21}(M,M_1)$；当点 $M,M_1$ 都在第二份区间上时，$K(M,M_1)=K_{22}(M,M_1)$。

这时，方程组 (3.6) 就归结为如下一个积分方程，其积分基本区间 $J$ 是由两份线段 $[a,b]$ 组成的：

$$\varphi(M)=f(M)+\lambda\int_J K(M,M_1)\varphi(M_1)\,\mathrm{d}\omega_{M_1},$$

积分是对两份区间 $[a,b]$ 都取的，这里 $\mathrm{d}\omega_{M_1}=\mathrm{d}s$。

**注 (积分路径为 n 个分离线段)** @66

在上一章已说过，若变点经过的不是一个区间，而是 $n$ 个分离的线段，Fredholm 的诸结果是完全不变的。

### 3.3 Volterra 积分方程组（p66–66）

#### 3 Volterra 积分方程组 @66

**定义 (Volterra 型积分方程组)** @66

如果 Fredholm 积分方程组 (3.1) 中的 $K_{jl}$ ($j,l=1,\cdots,n$) 满足下面的条件：当 $a\leqslant x\leqslant s\leqslant b$ 时，

$$K_{jl}(x,s)=0\qquad(j,l=1,\cdots,n),$$

就有如下形式的 Volterra 型积分方程组：

$$\varphi_j(x)-\lambda\sum_{l=1}^n\int_a^x K_{jl}(x,s)\varphi_l(s)\,\mathrm{d}s=f_j(x)\qquad(j=1,\cdots,n),$$

或写成向量形式的方程：

$$\varphi(x)-\lambda\int_a^x K(x,s)\varphi(s)\,\mathrm{d}s=f(x),$$

其中向量 $\varphi(x)$ 与 $f(x)$ 及矩阵 $K(x,s)$ 的定义同上节一样。

**命题 (Volterra 积分方程组解的存在唯一性)** @66

如同一个方程的情形一样，对上述形式的 Volterra 积分方程组，可以证明：它对于任何 $\lambda$ 恒存在唯一的解。

### 3.4 一类 Fredholm 型积分方程（p66–74）

#### 4 一类 Fredholm 型积分方程 @66

**定义 (一类 Fredholm 型积分方程)** @66

设 $\Gamma$ 是平面上的一条逐段光滑曲线，$K_1(t,\tau)$、$K_2(t,\tau)$ 和 $f(t)$ 都是 $\Gamma$ 上点 $t$ 与 $\tau$ 的已知函数，认为它们是有界的和可积的。考虑积分方程

$$L\varphi=\varphi(t)+\int_\Gamma K_1(t,\tau)\varphi(\tau)\,\mathrm{d}\tau+\int_\Gamma K_2(t,\tau)\overline{\varphi(\tau)}\,\mathrm{d}\overline{\tau}=f(t), \tag{3.7}$$

其中 $\varphi(t)$ 是未知函数。这类积分方程的特点是在积分号下出现共轭未知函数。

**命题 (弧坐标下方程 (3.7) 的等价形式)** @67

以 $s$ 表示曲线 $\Gamma$ 的弧坐标，于是有（右上角的撇号表示微商）

$$\mathrm{d}\overline{\tau}=\overline{\tau}^{\,\prime 2}\,\mathrm{d}\tau,\qquad \frac{\mathrm{d}\tau}{\mathrm{d}s}=\tau^{\,\prime},\qquad |\tau^{\,\prime}|=1.$$

因此，积分方程 (3.7) 可以写成

$$L\varphi=\varphi(t)+\int_\Gamma K_1(t,\tau)\varphi(\tau)\,\mathrm{d}\tau+\int_\Gamma K_2(t,\tau)\overline{\varphi(\tau)}\,\overline{\tau}^{\,\prime 2}\,\mathrm{d}\tau=f(t).$$（原书此处重印式 (3.7)）

**定义 (共轭方程)** @67

称积分方程

$$L^*\psi\equiv\psi(t)+\int_\Gamma\overline{K_1(\tau,t)}\,\psi(\tau)\,\mathrm{d}\overline{\tau}+\int_\Gamma K_2(\tau,t)\,\overline{\psi(\tau)}\,\mathrm{d}\tau=g(t) \tag{3.8}$$

为积分方程 (3.7) 的**共轭方程**，其中 $\psi(t)$ 是未知函数，$g(t)$ 是已知函数。

**定义 (可积函数的数量积)** @67

对于任意两个可积函数 $\varphi(t)$ 和 $\psi(t)$，记

$$(\varphi,\psi)=\int_\Gamma\varphi(t)\overline{\psi(t)}\,\mathrm{d}t.$$

**命题 (共轭算子的实部恒等式)** @67

对于两个可积的任意函数 $\varphi(t)$ 与 $\psi(t)$，有以下等式成立：

$$\operatorname{Re}(L\varphi,\psi)=\operatorname{Re}(\varphi,L^*\psi). \tag{3.9}$$

**定义 (共轭算子)** @68

基于等式 (3.9)，我们把算子 $L$ 和 $L^*$ 称为**共轭的算子**。

**命题 (Fredholm 方程情形的共轭恒等式)** @68

在 $K_2(t,\tau)\equiv0$ 的情形，也就是在 Fredholm 方程的情形，公式 (3.9) 等价于已知公式

$$(L\varphi,\psi)=(\varphi,L^*\psi). \tag{3.10}$$

**构造 (复共轭化成的积分方程组)** @68

在方程 (3.7) 两端取复共轭值，并记 $\varphi^*(t)=\overline{\varphi(t)}$，连同方程 (3.7)，则得到积分方程组

$$\begin{cases}\varphi(t)+\int_\Gamma K_1(t,\tau)\varphi(\tau)\,\mathrm{d}\tau+\int_\Gamma K_2(t,\tau)\overline{\tau}^{\,\prime 2}\varphi^*(\tau)\,\mathrm{d}\tau=f(t),\\[2pt] \varphi^*(t)+\int_\Gamma\overline{K_2(t,\tau)}\,\varphi(\tau)\,\mathrm{d}\tau+\int_\Gamma\overline{K_1(t,\tau)}\,\overline{\tau}^{\,\prime 2}\varphi^*(\tau)\,\mathrm{d}\tau=\overline{f(t)}.\end{cases} \tag{3.11}$$

**命题 (共轭对称条件与方程 (3.7) 的等价性)** @68

如果方程组 (3.11) 的解 $\varphi(t),\varphi^*(t)$ 互为复共轭值，即

$$\varphi^*(t)=\overline{\varphi(t)}, \tag{3.12}$$

则就等价于一个方程 (3.7)。

**构造 (化为 Fredholm 向量积分方程)** @68

暂时不管条件 (3.12)，而把 (3.11) 作为具有两个未知函数 $\varphi(t)$ 与 $\varphi^*(t)$ 的积分方程组来考虑，它就是第 2 节所考虑过的 Fredholm 积分方程组。把它写成向量积分方程的形式：

$$N\Phi\equiv\Phi(t)+\int_\Gamma K(t,\tau)\Phi(\tau)\,\mathrm{d}\tau=F(t), \tag{3.13}$$

其中 $\Phi(t)=(\varphi(t),\varphi^*(t))$ 是未知向量，而

$$K(t,\tau)=\begin{pmatrix}K_1(t,\tau)&K_2(t,\tau)\overline{\tau}^{\,\prime 2}\\ \overline{K_2(t,\tau)}&\overline{K_1(t,\tau)}\overline{\tau}^{\,\prime 2}\end{pmatrix},\qquad F(t)=(f(t),\overline{f(t)})$$

是给定的矩阵和向量，$K(t,\tau)$ 是向量方程 (3.13) 的核。

**命题 (共轭齐次向量方程)** @69

方程 (3.13) 的共轭齐次向量方程是

$$N^*X\equiv X(t)+\int_\Gamma\overline{K^T(\tau,t)}\,X(\tau)\,\overline{\tau}^{\,\prime 2}\,\mathrm{d}\tau=0, \tag{3.14}$$

其中 $X(t)$ 是未知向量，而

$$\overline{K^T(\tau,t)}=\begin{pmatrix}\overline{K_1(\tau,t)}&K_2(\tau,t)\\ \overline{K_2(\tau,t)}t^{\prime 2}&K_1(\tau,t)t^{\prime 2}\end{pmatrix}.$$

**定义 (向量值函数的数量积)** @69

对于任意两个可积向量 $\Phi(t)$ 和 $X(t)$，定义

$$(\Phi,X)=\int_\Gamma\Phi(t)\overline{X(t)}\,\mathrm{d}t.$$

**命题 (向量形式的共轭恒等式)** @69

如同在 §2 中所述的，易于直接验证，对于任意两个可积向量 $\Phi(t)$ 和 $X(t)$，有以下等式成立：

$$(N\Phi,X)=(\Phi,N^*X).$$

**构造 (共轭齐次方程的改写)** @69

记

$$X(t)=(\psi(t),t^{\prime 2}\psi^*(t)),\qquad \Psi(t)=(\psi(t),\psi^*(t)).$$

于是向量方程 (3.14) 可以改写为

$$\Psi(t)+\int_\Gamma K_0^T(\tau,t)\Psi(\tau)\,\mathrm{d}\tau=0, \tag{3.15}$$

其中

$$K_0^T(\tau,t)=\begin{pmatrix}\overline{K_1(\tau,t)}\overline{\tau}^{\,\prime 2}&K_2(\tau,t)\\ \overline{K_2(\tau,t)}\overline{\tau}^{\,\prime 2}&K_1(\tau,t)\end{pmatrix}.$$

**命题 (向量方程 (3.15) 是齐次共轭方程的相应方程组)** @69

如同向量方程 (3.13) 是积分方程 (3.7) 的相应方程组一样，向量方程 (3.15) 恰好是齐次积分方程 $L^*\psi=0$ 的相应方程组。

**命题 (方程 (3.7) 与向量方程 (3.13) 的解的对应)** @69

由积分方程 (3.7) 的解，就可得到积分方程组 (3.11) 或向量积分方程 (3.13) 的解，反之也然。具体地，若 $\varphi(t)$ 是方程 (3.7) 的解，则向量 $\Phi(t)=(\varphi(t),\overline{\varphi(t)})$ 就是向量方程 (3.13) 的解。反之，如果向量 $\Phi(t)=(\varphi(t),\varphi^*(t))$ 是方程 (3.13) 的解，则对方程 (3.13) 取复共轭，可以直接看出向量

$$\widetilde{\Phi}(t)=(\overline{\varphi^*(t)},\overline{\varphi(t)})$$

也是方程 (3.13) 的解，因而向量

$$\Omega(t)=\frac{1}{2}\big[\Phi(t)+\widetilde{\Phi}(t)\big]=(\omega(t),\overline{\omega(t)}),\qquad \omega(t)=\frac{1}{2}\big[\varphi(t)+\overline{\varphi^*(t)}\big]$$

也满足方程 (3.13)。但向量 $\Omega(t)$ 的两个分量互为复共轭值，所以由 (3.12) 知道，函数 $\omega(t)$ 就是方程 (3.7) 的解。

**定义 (齐次方程与相应的齐次向量方程)** @70

现在考察方程 (3.7) 的齐次方程

$$L\varphi=0 \tag{3.16}$$

和相应的齐次向量方程

$$\Phi(t)+\int_\Gamma K(t,\tau)\Phi(\tau)\,\mathrm{d}\tau=0. \tag{3.17}$$

**定义 (狭义与通常意义下的线性无关)** @70

由于方程 (3.16) 是线性的，因而若函数 $\varphi(t)$ 是这一方程的解，则 $C\varphi(t)$（$C$ 是任意实常数）也是它的解；当 $C$ 为复数时，一般来讲，这并不正确。因而在这里以及下面，我们对方程 (3.16) 的所谓解的线性组合及解的线性无关性等总是指在实数域上的组合意义下考虑的，也就是说，是**狭义的**。对于向量方程 (3.17) 的解的线性组合及解的线性无关性等仍按通常意义，即在复数域上考虑。

**命题 (齐次方程与齐次向量方程的线性无关解个数)** @70

方程 (3.16)（在狭义下）的线性无关解的个数 $\nu$ 等于向量方程 (3.17)（在通常意义下）的线性无关解的个数 $\mu$，即 $\nu=\mu$。

**命题 (由齐次方程的解构造向量方程的线性无关解)** @70

设方程 (3.16) 的 $\nu$ 个（在狭义下）线性无关解为 $\varphi^{(j)}(t)$ ($j=1,\cdots,\nu$)，则方程 (3.17) 有解

$$\Phi^{(j)}(t)=(\varphi^{(j)}(t),\overline{\varphi^{(j)}(t)})\qquad(j=1,\cdots,\nu),$$

且这些解必是（在通常意义下）线性无关的，从而 $\nu\leqslant\mu$。

**命题 (由向量方程的解构造齐次方程的解)** @71

设

$$\Phi^{(j)}(t)=(\varphi^{(j)}(t),\varphi^{*(j)}(t))\qquad(j=1,\cdots,\mu)$$

是方程 (3.17)（在通常意义下）的线性无关解。由前所述，向量

$$\widetilde{\Phi}^{(j)}(t)=(\overline{\varphi^{*(j)}(t)},\overline{\varphi^{(j)}(t)})\qquad(j=1,\cdots,\mu)$$

也是方程 (3.17) 的解，因而它们必是 $\Phi^{(1)}(t),\cdots,\Phi^{(\mu)}(t)$ 的线性组合，即

$$\widetilde{\Phi}^{(j)}(t)=\sum_{l=1}^\mu C_{jl}\Phi^{(l)}(t)\qquad(j=1,\cdots,\mu), \tag{3.18}$$

其中 $C_{jl}$ ($j,l=1,\cdots,\mu$) 都是常数。对于任意常数 $\alpha\ne0$，向量

$$\Omega^{(j)}(t)=\alpha\widetilde{\Phi}^{(j)}(t)+\overline{\alpha}\Phi^{(j)}(t)\qquad(j=1,\cdots,\mu) \tag{3.19}$$

也都是方程 (3.17) 的解。其第一个分量是

$$\omega^{(j)}(t)=\alpha\overline{\varphi^{*(j)}(t)}+\overline{\alpha}\varphi^{(j)}(t),$$

而第二个分量 $\alpha\overline{\varphi^{(j)}(t)}+\overline{\alpha}\varphi^{*(j)}(t)$ 正好是第一个分量 $\omega^{(j)}(t)$ 的复共轭值 $\overline{\omega^{(j)}(t)}$。因此函数 $\omega^{(j)}(t)$ ($j=1,\cdots,\mu$) 就都是方程 (3.16) 的解；并且总能选取常数 $\alpha$，使 $\omega^{(1)}(t),\cdots,\omega^{(\mu)}(t)$ 在狭义下线性无关，从而 $\mu\leqslant\nu$。

**注 (由 (3.17) 的解求 (3.16) 的全部解)** @72

在求得 Fredholm 积分方程 (3.17)（在通常意义下）的线性无关的全部解 $(\varphi^{(j)}(t),\varphi^{*(j)}(t))$ ($j=1,\cdots,\nu$) 以后，立即可作出同一个向量方程的所有形如 $(\varphi^{(j)}(t),\overline{\varphi^{(j)}(t)})$ ($j=1,\cdots,\nu$) 的线性无关解，因而也就求得了齐次积分方程 (3.16)（在狭义下）的全部线性无关解 $\varphi^{(j)}(t)$ ($j=1,\cdots,\nu$)。同样，只要解出了 Fredholm 积分方程 (3.13) 或同样的方程组 (3.11)，就可解出积分方程 (3.7)；反之也然。

**命题 (I. 齐次方程与共轭齐次方程的线性无关解个数)** @72

齐次积分方程 $L\varphi=0$（在狭义下）的线性无关解的个数是有限的，而且这个数等于其共轭齐次方程 $L^*\psi=0$（在同样意义下）的线性无关解的个数。在此用 $\nu$ 表示这个数。

**命题 (II. 无零解时非齐次方程的唯一可解性)** @72

如果齐次积分方程 $L\varphi=0$ 没有异于零的解，因而其共轭齐次方程 $L^*\psi=0$ 只有零解，则非齐次积分方程 $L\varphi=f(x)$ 对于任意的右端函数 $f(x)$ 总是唯一可解的。

**命题 (III. 有零解时的可解条件)** @72

如果齐次积分方程 $L\varphi=0$ 有异于零的解，因而其共轭齐次方程 $L^*\psi=0$ 也有非零解，则非齐次积分方程 $L\varphi=f(x)$ 当且仅当右端函数 $f(t)$ 满足条件

$$\operatorname{Re}(f,\psi^{(j)})=0\qquad(j=1,\cdots,\nu)$$

时才可解，这里 $\psi^{(1)}(t),\cdots,\psi^{(\nu)}(t)$ 是共轭齐次方程 $L^*\psi=0$ 的所有（在狭义下）线性无关解。

**注 (Fredholm 型积分方程的名称)** @72

正因为形如 (3.7) 的积分方程有上面三个命题成立，所以 (3.7) 也往往被称为 **Fredholm 型积分方程**。

**命题 (共轭齐次方程与向量方程 (3.15)、(3.14) 的解的对应)** @73

以 $\psi^{(1)}(t),\cdots,\psi^{(\nu)}(t)$ 表示方程 $L^*\psi=0$（在狭义下）的线性无关的所有解，则向量

$$(\psi^{(j)}(t),\overline{\psi^{(j)}(t)})\qquad(j=1,\cdots,\nu)$$

就是向量方程 (3.15) 的所有（在通常意义下的）线性无关解，而向量

$$(\psi^{(j)}(t),t^{\prime 2}\overline{\psi^{(j)}(t)})\qquad(j=1,\cdots,\nu)$$

是向量方程 (3.17) 的共轭齐次方程 (3.14) 的所有（在通常意义下）线性无关解。

**命题 (方程 (3.7) 与向量方程 (3.13) 可解性的等价)** @73

为使积分方程 $L\varphi=f$ 可解，必须而且只须积分方程组 (3.11) 或者同样地向量方程 (3.13) 是可解的。

**命题 (可解性的向量形式条件)** @73

积分方程组 (3.11)（或者同样地向量方程 (3.13)）为可解的充分必要条件是满足等式

$$(F(t),X^{(j)}(t))=0\qquad(j=1,\cdots,\nu), \tag{3.20}$$

其中向量 $X^{(j)}(t)$ ($j=1,\cdots,\nu$) 是向量方程 (3.13) 的共轭齐次方程 (3.14) 的所有（在通常意义下的）线性无关解，而向量 $F(t)=(f(t),\overline{f(t)})$。

**命题 (条件 (3.20) 化为实部正交条件)** @74

可取向量

$$X^{(j)}(t)=(\psi^{(j)}(t),t^{\prime 2}\overline{\psi^{(j)}(t)})\qquad(j=1,\cdots,\nu),$$

其中 $\psi^{(j)}(t)$ ($j=1,\cdots,\nu$) 是齐次积分方程 $L^*\psi=0$ 的所有（在狭义下）线性无关解。因为

$$F(t)\overline{X^{(j)}(t)}=f(t)\overline{\psi^{(j)}(t)}+\overline{f(t)}\,\overline{t}^{\,\prime 2}\psi^{(j)}(t),$$

所以式 (3.20) 可以写成

$$0=(F(t),X^{(j)}(t))=\int_\Gamma F(t)\overline{X^{(j)}(t)}\,\mathrm{d}t=\int_\Gamma f(t)\overline{\psi^{(j)}(t)}\,\mathrm{d}t+\int_\Gamma\overline{f(t)}\psi^{(j)}(t)\,\overline{t}^{\,\prime 2}\,\mathrm{d}t=\int_\Gamma f(t)\overline{\psi^{(j)}(t)}\,\mathrm{d}t+\int_\Gamma\overline{f(t)}\psi^{(j)}(t)\,\mathrm{d}\overline{t}=2\operatorname{Re}\int_\Gamma f(t)\overline{\psi^{(j)}(t)}\,\mathrm{d}t=2\operatorname{Re}(f(t),\psi^{(j)}(t))\qquad(j=1,\cdots,\nu),$$

即得

$$\operatorname{Re}(f,\psi^{(j)})=0\qquad(j=1,\cdots,\nu).$$

**注 (利用解核表达 (3.7) 的解)** @74

如同通常的 Fredholm 积分方程那样，对于在积分号下出现共轭未知函数的 Fredholm 型积分方程 (3.7)，也可以利用解核把这个方程的解表达出来。

**注 (Fredholm 型方程与方程组 (3.11) 的等价性)** @74

从上面的证明中可看到，研究 Fredholm 型积分方程 (3.7) 的基础是建立方程 (3.7) 的求解问题和 Fredholm 积分方程组 (3.11)（或者同样地 Fredholm 向量积分方程 (3.13)）的求解问题之间的完全等价性；但是在叙述标志 Fredholm 型积分方程 (3.7) 的基本性质的三个命题时，并不出现相应的 Fredholm 积分方程组 (3.11)。

### 第3章 习题（p250）

**习题 1 (证明积分方程组解的形式)** @250

对于 Fredholm 积分方程组（矩阵 $K(x,y)$ 和向量 $f(x)$ 都是连续的）

$$\varphi(x)+\lambda\int_a^b K(x,y)\varphi(y)\,\mathrm{d}y=f(x).$$

试证明：

1) 当参数 $|\lambda|$ 适当小时，上列方程组的解（向量）$\varphi(x)$ 可表为

$$\varphi(x)=f(x)+\lambda\int_a^b \Gamma(x,y;\lambda)f(y)\,\mathrm{d}y,$$

其中矩阵 $\Gamma(x,y;\lambda)$ 是对应于核矩阵 $K(x,y)$ 的解核矩阵；

2) 解核矩阵 $\Gamma(x,y;\lambda)$ 满足下列一组积分关系式

$$\Gamma(x,y;\lambda)=K(x,y)+\lambda\int_a^b K(x,t)\Gamma(t,y;\lambda)\,\mathrm{d}t.$$

**习题 2 (证明广义解核矩阵存在)** @250

假设 Fredholm 积分方程组（核矩阵 $K(x,y)$ 和右端向量 $f(x)$ 都是实的）

$$\varphi(x)+\int_a^b K(x,y)\varphi(y)\,\mathrm{d}y=f(x)$$

的齐次方程组有非零解（向量），且上列方程组是可解的. 试证明：存在广义解核矩阵 $\Gamma(x,y)$，向量

$$\varphi(x)=f(x)+\int_a^b \Gamma(x,y)f(y)\,\mathrm{d}y$$

是上列积分方程组的一个解.

## 第4章 对称方程

### 4.1 对称核（p75–77）

#### 1 对称核 @75

**定义 (对称核)** @75

如果一个核与它的共轭核相同，则称这样的核为**对称核**。对称核的特征就是下面的恒等式成立：

$$K(x,s)=\overline{K(s,x)}. \tag{4.1}$$

若对称核是实的，则有

$$K(x,s)=K(s,x).$$

**定义 (对称方程)** @75

具有对称核的积分方程，称为**对称方程**。

**命题 (对称核的迭核)** @75

若 $K(x,s)$ 为对称核，则它的一切迭核 $K_m(x,s)$ 也是对称核。换言之，有

$$(K^m)^*=(K^*)^m=K^m. \tag{4.2}$$

**命题 (对称核的数量积对称性)** @76

若 $K(x,s)$ 为对称核，则对一切 $\varphi$ 与 $\psi$ 恒有

$$(K\varphi,\psi)=(\varphi,K\psi) \tag{4.3}$$

成立。反之，也然。

**命题 (对称核的二次型为实数)** @76

若 $K(x,s)$ 为对称核，则对任意的函数 $\varphi(x)$，有

$$(K\varphi,\varphi)=\overline{(K\varphi,\varphi)}. \tag{4.4}$$

即 $(K\varphi,\varphi)$ 是实的。

**例 (对称核与非对称核)** @77

核 $x+s$、$\ln|x-s|$、$\mathrm{i}(x-s)$、$\cos(x-s)$ 都是对称核；而核 $\mathrm{i}(x+s)$、$\mathrm{i}\cos(x-s)$ 都是非对称核，这是因为在这些情况有

$$\overline{K(s,x)}=-K(x,s).$$

### 4.2 正交标准系（p77–83）

#### 2 正交标准系 @77

**定义 (正交函数列与正交标准系)** @77

对平方绝对可积的函数列

$$\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\cdots, \tag{4.5}$$

如果任意两个函数是正交的，则称它们为**正交函数列**。如果在正交函数列中，任一函数的模都等于 $1$，则称这函数列为**正交标准系**。换言之，若函数列 (4.5) 是一正交标准系，则有

$$(\varphi_j,\varphi_k)=\begin{cases}0, & \text{当 }j\neq k;\\ 1, & \text{当 }j=k.\end{cases} \tag{4.6}$$

**构造 (正交标准化)** @77

任给一组线性无关的函数

$$\psi_1(x),\psi_2(x),\cdots,\psi_m(x), \tag{4.7}$$

都可以构造同样个数的正交标准的新函数

$$\varphi_1(x),\varphi_2(x),\cdots,\varphi_m(x), \tag{4.8}$$

且一切 $\varphi_k(x)$ 可由 $\psi_1(x),\psi_2(x),\cdots,\psi_k(x)$ 线性表示；反之，一切 $\psi_k(x)$ 也可由 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_k(x)$ 线性表示。显然，函数列 (4.8) 也是线性无关的。

这个构造方法也称为函数列 $\{\psi_k(x)\}$ 的正交标准化的方法，实现步骤如下：

$$\begin{aligned} \varphi_1(x)&=\frac{\psi_1(x)}{\sqrt{(\psi_1,\psi_1)}},\\ \varphi_2(x)&=\frac{\psi_2^*(x)}{\sqrt{(\psi_2^*,\psi_2^*)}},\qquad \psi_2^*(x)=\psi_2(x)-(\psi_2,\varphi_1)\varphi_1(x),\\ \varphi_3(x)&=\frac{\psi_3^*(x)}{\sqrt{(\psi_3^*,\psi_3^*)}},\qquad \psi_3^*(x)=\psi_3(x)-(\psi_3,\varphi_2)\varphi_2(x)-(\psi_3,\varphi_1)\varphi_1(x),\\ &\cdots\cdots\\ \varphi_m(x)&=\frac{\psi_m^*(x)}{\sqrt{(\psi_m^*,\psi_m^*)}},\qquad \psi_m^*(x)=\psi_m(x)-\sum_{k=1}^{m-1}(\psi_m,\varphi_k)\varphi_k(x). \end{aligned}$$

**定义 (Fourier 系数)** @79

设给定一正交标准系 (4.5)。对函数 $f(x)$，引进记号

$$a_k=(f,\varphi_k)=\int_a^b f(x)\overline{\varphi_k(x)}\,\mathrm{d}x,$$

式中常数 $a_k$ 称为函数 $f(x)$ 关于正交标准系 (4.5) 的 **Fourier 系数**。

**命题 (最佳平方逼近)** @79

对函数 $f(x)$，考虑近似式

$$f(x)\approx\sum_{k=1}^n\alpha_k\varphi_k(x) \tag{4.9}$$

及其平方均值误差

$$\delta_n=\int_a^b\left|f(x)-\sum_{k=1}^n\alpha_k\varphi_k(x)\right|^2\,\mathrm{d}x.$$

经过计算可得

$$\delta_n=\int_a^b|f(x)|^2\,\mathrm{d}x+\sum_{k=1}^n|\alpha_k-a_k|^2-\sum_{k=1}^n|a_k|^2,$$

其中 $a_k$ 为 $f(x)$ 的 Fourier 系数。故当选择 $\alpha_k=a_k$ 时 $\delta_n$ 最小，其最小值等于

$$\delta_n=\int_a^b|f(x)|^2\,\mathrm{d}x-\sum_{k=1}^n|a_k|^2=\|f\|^2-\sum_{k=1}^n|a_k|^2. \tag{4.10}$$

**命题 (Bessel 不等式)** @79

设 $a_k$ 为 $f(x)$ 关于正交标准系 (4.5) 的 Fourier 系数，则级数 $\sum_{k=1}^\infty|a_k|^2$ 收敛，且有

$$\sum_{k=1}^\infty|a_k|^2\leqslant\|f\|^2. \tag{4.11}$$

(4.11) 称为 **Bessel 不等式**。

**定义 (Fourier 级数)** @80

称

$$\sum_{k=1}^\infty a_k\varphi_k(x) \tag{4.12}$$

为函数 $f(x)$ 的 **Fourier 级数**。如果级数 (4.12) 是收敛的，且其和等于 $f(x)$，则称 $f(x)$ 可展成为关于 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\cdots$ 的 Fourier 级数。

**命题 (Parseval 等式)** @80

如果 $f(x)$ 可展成为一致收敛的 Fourier 级数 (4.12)，则有下列关系式

$$\sum_{k=1}^\infty|a_k|^2=\|f\|^2. \tag{4.13}$$

(4.13) 称为 **Parseval 等式**。

**定理 (Riesz–Fischer 定理)** @80

设 $\{\varphi_k(x)\}$ 是正交标准系，$\varphi_k(x)\in L_2[a,b]$，又设 $\{h_k\}$ 是任意给定的数列，且级数 $\sum_{k=1}^\infty|h_k|^2$ 收敛，则存在唯一的 $f(x)\in L_2[a,b]$，它关于 $\varphi_k(x)$ 的 Fourier 系数为 $h_k$，且它的 Fourier 级数 $\sum_{k=1}^\infty h_k\varphi_k(x)$ 均值收敛于 $f(x)$。

**定义 (完备正交系)** @81

设给定一个正交系，若存在一个函数，它不恒等于零，且与正交系中的一切函数成正交，则称这个正交系是**不完备的**，反之，则称为**完备的**。

**例 (三角正交系的完备性)** @81

在区间 $(-\pi,\pi)$ 内的正交系

$$\cos x,\ \sin x,\ \cos 2x,\ \sin 2x,\ \cdots$$

是不完备的，因为 $\varphi(x)\equiv1$ 与这系中的一切函数成正交；而由三角级数的理论可知，正交系

$$1,\ \cos x,\ \sin x,\ \cos 2x,\ \sin 2x,\ \cdots$$

是完备的。

**命题 (完备正交标准系的 Fourier 展开)** @81

若正交标准系 (4.5) 是完备的，且 Fourier 级数 (4.12) 是一致收敛的，则它必收敛于 $f(x)$。

**例 (常见的正交系)** @82

有关正交系的几个例子：

(1) 函数系 $\varphi_k(x)=e^{ikx}$，其中 $k$ 取 $0$ 及一切整数，在 $(-\pi,\pi)$ 内是正交系，但不是标准系，因为

$$\int_{-\pi}^\pi|\varphi_k(x)|^2\,\mathrm{d}x=\int_{-\pi}^\pi\mathrm{d}x=2\pi.$$

而函数列

$$\frac{1}{\sqrt{2\pi}}e^{ikx}\quad(k=\cdots,-2,-1,0,1,2,\cdots)$$

在 $(-\pi,\pi)$ 内是正交标准系。

(2) 函数系 $\cos kx$（$k=0,1,\cdots$）和 $\sin kx$（$k=1,2,\cdots$）在区间 $(0,\pi)$ 内构成一个正交系。而函数序列

$$\sqrt{\frac{2}{\pi}}\cos kx\quad(k=0,1,2,\cdots)$$

和

$$\sqrt{\frac{2}{\pi}}\sin kx\quad(k=1,2,\cdots)$$

在 $(0,\pi)$ 内是正交标准系。

(3) Legendre 多项式

$$P_0(x)=1,\qquad P_n(x)=\frac{1}{2^n n!}\frac{\mathrm{d}^n}{\mathrm{d}x^n}(x^2-1)^n\quad(n=1,2,3,\cdots)$$

在区间 $(-1,1)$ 内构成正交系，它们满足下列关系：

$$\int_{-1}^1P_i(x)P_k(x)\,\mathrm{d}x=\begin{cases}0, & \text{当 }i\neq k;\\ \dfrac{2}{2k+1}, & \text{当 }i=k.\end{cases}$$

以上正交系都是完备的。

**命题 (正交标准系完备的充要条件)** @82

正交标准系是完备的充分必要条件是：对任何平方绝对可积的函数 $f(x)$，它的 Bessel 不等式成为 Parseval 等式。

### 4.3 关于对称方程的基本定理（p84–94）

#### 3 关于对称方程的基本定理 @84

**定理 4.1 (特征值存在定理)** @84

如果积分方程的核是对称的，且不恒等于零，则至少有一个特征值。

**例 1 (非对称核没有特征值)** @86

取核 $K(x,s)=(4x-3)s^2$，考虑方程

$$\varphi(x)=\lambda\int_0^1(4x-3)s^2\varphi(s)\,\mathrm{d}s\quad(0\leqslant x\leqslant1).$$

对一切 $\lambda\neq0$，该方程仅有零解；换言之，它没有特征值。

**例 2 (非对称核没有特征值)** @86

取核 $K(x,s)=\sin\pi x\cos\pi s$，$x,s\in[0,1]$，它也不是对称核。方程

$$\varphi(x)=\lambda\int_0^1\sin\pi x\cos\pi s\,\varphi(s)\,\mathrm{d}s$$

对任意参数 $\lambda$ 只有零解，即它没有特征值。

**注 (Volterra 积分方程的特征值)** @87

Volterra 积分方程均没有特征值，它们的核是非对称的。

**定理 4.2** @87

对称核的一切特征值都是实数。

**定理 4.3** @87

与对称核的不同特征值对应的特征函数成正交。

**定理 4.4** @88

对称核的一切特征函数组成的序列恒可以变为一个正交标准系。

**定义 (特征函数系)** @88

为了研究问题方便起见，今后认定每一个特征值仅有一个特征函数与它对应；若某一个特征值对应于 $n$ 个线性无关的特征函数，则可将这些特征值重写 $n$ 次，这样可按特征值的绝对值的大小依次排列：

$$|\lambda_1|\leqslant|\lambda_2|\leqslant\cdots\leqslant|\lambda_n|\leqslant\cdots, \tag{4.29}$$

相应的，与其对应的正交标准特征函数序列为

$$\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\cdots. \tag{4.30}$$

序列 (4.30) 称为核 $K(x,s)$ 或与它对应的积分方程的**特征函数系**。

**定理 4.5** @88

对称核的最小特征值（按绝对值意义）的绝对值的倒数等于 $|(K\varphi,\varphi)|$ 在条件 $(\varphi,\varphi)=1$ 下的极大值。且当 $\varphi_1(x)$ 是与核的最小特征值 $\lambda_1$ 对应的特征函数时，则有

$$\frac{1}{|\lambda_1|}=|(K\varphi_1,\varphi_1)|=\max_{\|\varphi\|=1}|(K\varphi,\varphi)|.$$

**定义 (均值收敛)** @88

设 $\varphi_n(x)$ 和 $\varphi(x)$ 都是平方绝对可积的函数，若

$$\|\varphi_n-\varphi\|=\left[\int_a^b|\varphi_n(x)-\varphi(x)|^2\,\mathrm{d}x\right]^{\frac12}\to0\quad(n\to\infty),$$

则称 $\varphi_n(x)$ 在闭区间 $[a,b]$ 上**均值收敛**于 $\varphi(x)$。

**命题 (均值收敛的充要条件)** @89

一个平方绝对可积的函数列 $\varphi_n(x)$ 均值收敛于一个平方绝对可积函数 $\varphi(x)$ 的充分必要条件是

$$\lim_{m,n\to\infty}\|\varphi_n-\varphi_m\|=0.$$

**定义 (均值收敛的级数)** @89

设级数

$$u_1(x)+u_2(x)+\cdots+u_n(x)+\cdots \tag{4.31}$$

的部分和组成的函数列在闭区间 $[a,b]$ 内均值收敛于一个函数 $v(x)$，则称这个级数在同一个区间 $[a,b]$ 内是**均值收敛的**，且其和等于 $v(x)$。

**定理 4.6** @89

设级数 (4.31) 是均值收敛的，且设 $f(x)$ 是任意一个平方绝对可积的函数，则将级数 (4.31) 的诸项乘以 $f(x)$ 之后，可逐项求积分。即以下等式成立：

$$\int_a^b v(x)f(x)\,\mathrm{d}x=\sum_{k=1}^\infty\int_a^b u_k(x)f(x)\,\mathrm{d}x. \tag{4.32}$$

**定理 4.7** @89

设核 $K(x,s)$ 满足以下条件：

$$\int_a^b\int_a^b|K(x,s)|^2\,\mathrm{d}x\,\mathrm{d}s=B^2<\infty,$$

则 Fredholm 积分算子

$$K\varphi=\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s$$

可将任一有界函数集变为致密集。

换言之，设 $\Phi$ 是任意有界函数集（若 $\varphi\in\Phi$，则 $\|\varphi\|<M$，$M$ 为正常数），则从 $\Phi$ 中可取出这样的一个函数列 $\{\varphi_n(x)\}$，使当 $n,m\to\infty$ 时，有

$$\|K\varphi_n-K\varphi_m\|=\|K(\varphi_n-\varphi_m)\|\to0.$$

### 4.4 Hilbert-Schmidt 定理（p95–107）

#### 4 Hilbert-Schmidt 定理 @95

**引理 4.1** @95

二次迭核的一切特征值的集合与所设核的一切特征值的平方的集合是相同的。

**命题 (n 次迭核的特征值)** @96

$n$ 次迭核 $K_n(x,s)$ 的一切特征值集合与核 $K(x,s)$ 的一切特征值的 $n$ 次乘幂组成的集合是相同的。

**注 (引理 4.1 对一般核成立)** @96

引理 4.1 的证明不要求核是对称的，因此这个引理对一般的核也是成立的。

**引理 4.2** @96

设核 $K(x,s)$ 是对称核，且适合条件

$$\int_a^b|K(x,s)|^2\,\mathrm{d}s<C_1,$$

$C_1$ 是正常数。又设 $\varphi_n(x)$ $(n=1,2,\cdots)$ 是 $K(x,s)$ 的一切特征函数所成的序列，且 $\lambda_n$ 是与 $\varphi_n(x)$ 对应的特征值。则级数

$$\sum_{n=1}^{\infty}\frac{|\varphi_n^2(x)|}{\lambda_n^2}$$

收敛，且它的和不大于常数 $C_1$。

**引理 4.3** @96

设 $\lambda_1,\lambda_2,\cdots,\lambda_n,\lambda_{n+1},\cdots$ 是对称核 $K(x,s)$ 的一切特征值集合，而 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\varphi_{n+1}(x),\cdots$ 是对应的特征函数。则对称核

$$K^{(n)}(x,s)=K(x,s)-\sum_{k=1}^n\frac{\varphi_k(x)\overline{\varphi_k(s)}}{\lambda_k}$$

有特征值 $\lambda_{n+1},\lambda_{n+2},\cdots$，它们与特征函数 $\varphi_{n+1}(x),\varphi_{n+2}(x),\cdots$ 相对应，而 $K(x,s)$ 的其它特征值和特征函数均不是 $K^{(n)}(x,s)$ 的特征值和特征函数。

**推论 1** @98

对称核是退化核的充分必要条件是：它仅有有限个特征值。

**定理 4.8 (Hilbert-Schmidt 定理)** @98

设 $\lambda_1,\lambda_2,\cdots,\lambda_n,\cdots$ 是对称核 $K(x,s)$ 的一切特征值，且 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\cdots$ 是与这些特征值对应的特征函数。其次，设 $h(x)$ 是在区间 $[a,b]$ 内的平方绝对可积函数。如果积分

$$\int_a^b|K(x,s)|^2\,\mathrm{d}s<C_1\quad(C_1\text{ 为正常数}),$$

则函数

$$f(x)=Kh=\int_a^b K(x,s)h(s)\,\mathrm{d}s$$

可展为正交标准系 $\{\varphi_n(x)\}$ 的绝对收敛且一致收敛的 Fourier 级数

$$f(x)=\sum_{k=1}^{\infty}f_k\varphi_k(x),\qquad f_k=(f,\varphi_k), \tag{4.51}$$

或

$$f(x)=\sum_{k=1}^{\infty}\frac{h_k}{\lambda_k}\varphi_k(x),\qquad f_k=\frac{h_k}{\lambda_k},\qquad h_k=(h,\varphi_k).$$

**定理 4.9** @100

设 $\{\lambda_k\}$ 和 $\{\varphi_k(x)\}$ 是对称核 $K(x,s)$ 的一切特征值和对应的正交标准特征函数系，且

$$\int_a^b|K(x,s)|^2\,\mathrm{d}s<C_1\quad(C_1\text{ 为正常数}).$$

则 $K(x,s)$ 可以展为核的特征函数系的 Fourier 级数

$$K(x,s)=\sum_{k=1}^{\infty}\frac{\varphi_k(x)\overline{\varphi_k(s)}}{\lambda_k}, \tag{4.53}$$

且这级数同时关于两个变量 $x$ 和 $s$ 是收敛和均值收敛的。

**推论 2** @103

级数

$$\sum_{k=1}^{\infty}\frac{1}{\lambda_k^m} \tag{4.60}$$

不仅当 $m=2$ 时是收敛的，且对一切正整数 $m\geqslant2$ 都是收敛的。

**定理 4.10 (Mercer 定理)** @103

设连续对称核 $K(x,s)$ 的一切特征值从某一个起保持定号，即除有限个特征值外，其余的所有特征值均保持正号或负号，则展开式 (4.53) 成立，且级数同时关于两个变量 $x$、$s$ 绝对收敛和一致收敛。

**命题 (Dini 定理)** @105

若级数 $\sum_{k=1}^{\infty}f_k(x)$ 的一切项 $f_k(x)$ 都是区间 $[a,b]$ 内的非负连续函数，级数在 $[a,b]$ 内任何点收敛，且其和是该区间内的连续函数，则级数 $\sum_{k=1}^{\infty}f_k(x)$ 在区间 $[a,b]$ 内一致收敛。

**定理 4.11** @105

对称核 $K(x,s)$ 的一切迭核 $K_m(x,s)$ $(m\geqslant2)$ 都可以展成核的特征函数系的 Fourier 级数：

$$K_m(x,t)=\sum_{k=1}^{\infty}\frac{\varphi_k(x)\overline{\varphi_k(t)}}{\lambda_k^m}, \tag{4.65}$$

且当 $m\geqslant3$ 时，这级数关于两个变量 $x$、$t$ 是绝对收敛且一致收敛的；而当 $m=2$ 时，任意固定一个变量时，级数关于另一个变量是绝对收敛且一致收敛的。

**例 3 (对称核的 Fourier 展开)** @106

求方程

$$\varphi(x)=\lambda\int_0^\pi K(x,s)\varphi(s)\,\mathrm{d}s,\qquad K(x,s)=\begin{cases}\sin x\cos s, & x\leqslant s,\\ \sin s\cos x, & s\leqslant x\end{cases} \tag{4.66}$$

的一切特征值和特征函数，并展开核 $K(x,s)$ 为 Fourier 级数。

### 4.5 求第一特征值的方法（p107–117）

#### 5 求第一特征值的方法 @107

#### 1 . Ritz 方法 @108

**命题 (Ritz 变分原理)** @108

由 §3 定理 4.5，求对称核的（按绝对值意义）最小特征值的问题，归之为在 $(\varphi,\varphi)=1$ 的条件下求

$$|(K\varphi,\varphi)|=\left|\int_a^b\int_a^b K(x,s)\varphi(s)\overline{\varphi(x)}\,\mathrm{d}s\,\mathrm{d}x\right| \tag{4.71}$$

的极大值问题。

**构造 (Ritz 有限维近似)** @108

任取完备的正交标准系 $\{\psi_k(x)\}$。在 (4.71) 中取

$$\varphi(x)=a_1\psi_1(x)+a_2\psi_2(x)+\cdots+a_n\psi_n(x),$$

其中系数 $a_1,a_2,\cdots,a_n$ 是满足条件 $(\varphi,\varphi)=1$ 的任意常数，这个条件又可写成

$$\sum_{j,k=1}^n a_j\bar a_k(\psi_j,\psi_k)=\sum_{j=1}^n|a_j|^2=1. \tag{4.72}$$

于是 (4.71) 可以写为

$$|(K\varphi,\varphi)|=\left|\sum_{j,k=1}^n A_{jk}a_j\bar a_k\right|, \tag{4.73}$$

其中

$$A_{jk}=\int_a^b\int_a^b K(x,s)\psi_j(x)\overline{\psi_k(s)}\,\mathrm{d}x\,\mathrm{d}s.$$

注意到由于核 $K(x,s)$ 是对称的，故有 $A_{jk}=\bar A_{kj}$。以 $|\lambda_1^{(n)}|$ 表示 (4.73) 式的极大值的倒数，且用 $\varphi^{(n)}(x)$ 表示使这个极大值达到的函数。

**命题 (Ritz 近似特征值的下界与收敛性)** @108

记 $|\lambda_1^{(n)}|$ 为 (4.73) 式极大值的倒数，$\varphi^{(n)}(x)$ 为使该极大值达到的函数，$\lambda_1$ 为所设核的按绝对值意义的最小特征值。则这个近似值不小于真值：

$$|\lambda_1^{(n)}|\geqslant|\lambda_1|,$$

且当 $n\to\infty$ 时，$|\lambda_1^{(n)}|\to|\lambda_1|$。

**命题 (实对称核的 Ritz 条件)** @111

特别是，若 $K(x,s)$ 是实对称核，这时条件 (4.72) 取为实的等式

$$\sum_{j=1}^n a_j^2=1. \tag{4.74}$$

**定义 (正定核)** @111

又设 $(K\varphi,\varphi)$ 仅取正值——这样的核称为**正定核**，这时等式 (4.73) 成为下面的二次式

$$(K\varphi,\varphi)=\sum_{j,k=1}^n A_{jk}a_ja_k. \tag{4.75}$$

**算法 (Lagrange 乘子法求 Ritz 极大值)** @111

在条件 (4.74) 下求 (4.75) 式的极大值。记

$$F=\sum_{j,k=1}^n A_{jk}a_ja_k,\qquad \Phi=F-\sigma\sum_{j=1}^n a_j^2,$$

其中 $\sigma$ 是待定乘数。使 (4.75) 达到极值的变量 $a_j$ 由下面的方程决定：

$$\frac{\partial\Phi}{\partial a_j}=\frac{\partial F}{\partial a_j}-2\sigma a_j=0\quad(j=1,\cdots,n),$$

或写为

$$\sum_{k=1}^n A_{jk}a_k-\sigma a_j=0\quad(j=1,\cdots,n). \tag{4.76}$$

代数方程组 (4.76) 是线性齐次式，因为 $\sum_{j=1}^n a_j^2=1$，所以系数 $a_j$ 不全为零，因而方程组 (4.76) 的系数行列式必须等于零，于是得到关于待定数 $\sigma$ 的方程

$$\begin{vmatrix} A_{11}-\sigma & A_{12} & \cdots & A_{1n}\\ A_{21} & A_{22}-\sigma & \cdots & A_{2n}\\ \cdots & \cdots & \cdots & \cdots\\ A_{n1} & A_{n2} & \cdots & A_{nn}-\sigma \end{vmatrix}=0. \tag{4.77}$$

以 $a_j$ 乘 (4.76) 式，且对于 $j$ 从 $1$ 至 $n$ 求和，注意到 $\sum_{j=1}^n a_j^2=1$，就得到 $\sigma=F$。这时 $F$ 显然是极大值，且极大值也显然等于方程 (4.77) 的最大根。

**构造 (特征函数的近似式)** @112

如果同已求出的特征值相对应的特征函数是唯一的，则从方程组 (4.76) 求得 $a_j$ $(j=1,\cdots,n)$，于是

$$\sum_{k=1}^n a_k\psi_k(x)$$

就是所要求的特征函数的近似式。

**例 4 (用 Ritz 方法求最小特征值的近似值)** @112

考虑方程

$$\varphi(x)=\lambda\int_0^1 K(x,s)\varphi(s)\,\mathrm{d}s, \tag{4.78}$$

其中

$$K(x,s)=\begin{cases}x, & x\leqslant s,\\ s, & s\leqslant x\end{cases} \tag{4.79}$$

是对称核。取确定在 $[0,1]$ 内的如下的正交标准系

$$\psi_k(x)=\begin{cases}\sqrt{2}\cos k\pi x, & (k=1,2,\cdots),\\ 1, & (k=0)\end{cases}$$

为函数序列。求 $n=2$ 时对称核 (4.79) 的最小特征值的近似值。

#### 2 . 用核的迹决定第一特征值 @113

**定义 (核的 $m$ 次迹)** @113

由 §4 定理 4.11 知道，对称核 $K(x,s)$ 的 $m$ 次迭核 $K_m(x,s)$ 可展成级数

$$K_m(x,s)=\sum_{k=1}^{\infty}\frac{\varphi_k(x)\overline{\varphi_k(s)}}{\lambda_k^m}. \tag{4.81}$$

称积分

$$A_m=\int_a^b K_m(x,x)\,\mathrm{d}x$$

为核 $K(x,s)$ 的 **$m$ 次迹**。

**命题 (迹与特征值的关系)** @114

对称核 $K(x,s)$ 的 $m$ 次迹和它的特征值之间有如下关系式：

$$A_m=\sum_{k=1}^{\infty}\frac{1}{\lambda_k^m}\quad(m\geqslant2). \tag{4.82}$$

**命题 (偶次迭核的迹)** @114

对于一般的偶次迭核 $K_{2m}(x,s)$ 的迹，有

$$A_{2m}=\int_a^b K_{2m}(x,x)\,\mathrm{d}x=\int_a^b\int_a^b|K_m(x,t)|^2\,\mathrm{d}t\,\mathrm{d}x,$$

它是正值 $\sum_{k=1}^{\infty}\dfrac{1}{\lambda_k^{2m}}$。

**构造 (由偶次迹分离最小特征值)** @114

假设对称核 $K(x,s)$ 的迹已知，求该核的按绝对值意义的最小特征值。设最小特征值 $\lambda_1$ 对应有 $p$ 个线性无关的特征函数，且设 $-\lambda_1$ 也是特征值，它对应有 $q$ 个线性无关的特征函数。于是，在形如 (4.82) 的级数中，$K(x,s)$ 的 $2m$ 次迹 $A_{2m}$ 含有 $\lambda_1^{2m}$ 的项有 $r=p+q$ 个。这时，将 (4.82) 式写成

$$A_{2m}=\frac{r}{\lambda_1^{2m}}(1+\varepsilon_m), \tag{4.83}$$

其中 $\varepsilon_m$ 表示值

$$\varepsilon_m=\frac{1}{r}\sum_{k=r+1}^{\infty}\left(\frac{\lambda_1}{\lambda_k}\right)^{2m}.$$

**命题 (由迹确定第一特征值的公式与估计)** @115

在 (4.83) 的记号下，有

$$|\lambda_1|=\lim_{m\to\infty}\sqrt{\frac{A_{2m}}{A_{2m+2}}},\qquad |\lambda_1|=\lim_{m\to\infty}\sqrt[2m]{\frac{1}{A_{2m}}}, \tag{4.84}$$

以及近似式

$$|\lambda_1|\simeq\sqrt{\frac{A_{2m}}{A_{2m+2}}},\qquad |\lambda_1|\simeq\frac{\sqrt[2m]{r}}{\sqrt[2m]{A_{2m}}}, \tag{4.85}$$

并有不等式

$$\sqrt[2m]{\frac{r}{A_{2m}}}<|\lambda_1|<\sqrt{\frac{A_{2m}}{A_{2m+2}}}. \tag{4.86}$$

若 $q=0$，则有给出 $\lambda_1$ 及其符号的公式

$$\lambda_1=\lim_{m\to\infty}\frac{1}{\sqrt[2m+1]{A_{2m+1}}}$$

和对应的近似公式

$$\lambda_1\approx\frac{\sqrt[2m+1]{p}}{\sqrt[2m+1]{A_{2m+1}}}.$$

**例 5 (用迹求最小特征值的近似值)** @115

设核

$$K(x,s)=\begin{cases}\dfrac{1}{2}x(2-s), & (0\leqslant x\leqslant s\leqslant1),\\[4pt] \dfrac{1}{2}s(2-x), & (1\geqslant x\geqslant s\geqslant0).\end{cases} \tag{4.87}$$

求该核的最小特征值。

### 4.6 次一特征值的确定（p117–119）

#### 6 次一特征值的确定 @117

**定理 4.12** @117

设 $\lambda_1,\lambda_2,\cdots,\lambda_n,\cdots$ 是核 $K(x,s)$ 的一切特征值组成的序列，而 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\cdots$ 是与它们对应的特征函数所成的正交标准系。则 $\lambda_{n+1}$ 是核

$$K^{(n)}(x,s)=K(x,s)-\sum_{k=1}^n\frac{\varphi_k(x)\overline{\varphi_k(s)}}{\lambda_k}$$

的按绝对值意义下的最小特征值，而 $\varphi_{n+1}(x)$ 是核 $K^{(n)}(x,s)$ 的与 $\lambda_{n+1}$ 对应的特征函数。

**注 (次一特征值的求法)** @118

这个定理可从 §4 引理 4.3 得出。据此，求核 $K(x,s)$ 的特征值 $\lambda_{n+1}$ 相当于对 $K^{(n)}(x,s)$ 求其第一个特征值，于是，就可按 §5 中所述的 Ritz 方法求出来。

**定理 4.13** @118

核 $K(x,s)$ 的特征值 $\lambda_{n+1}$ 的绝对值的倒数等于积分

$$|(K\varphi,\varphi)|=\left|\int_a^b\int_a^b K(x,s)\varphi(x)\overline{\varphi(s)}\,\mathrm{d}x\,\mathrm{d}s\right|$$

的极大值，其中 $\varphi(x)$ 必须满足下列条件：

$$(\varphi,\varphi)=1,\quad(\varphi,\varphi_1)=0,\quad(\varphi,\varphi_2)=0,\quad\cdots,\quad(\varphi,\varphi_n)=0.$$

**构造 (由迹差求第二个特征值的近似公式)** @119

设核 $K(x,s)$ 的第一个特征值 $\lambda_1$ 已知，求第二个特征值 $\lambda_2$；为讨论简便起见，不妨设 $\lambda_1$ 与 $\lambda_2$ 都是单特征值，且 $-\lambda_1$ 和 $-\lambda_2$ 都不是特征值。写出差

$$B_{2m}=A_{2m}^2-A_{4m}=\left[\sum_{k=1}^{\infty}\frac{1}{\lambda_k^{2m}}\right]^2-\sum_{k=1}^{\infty}\frac{1}{\lambda_k^{4m}}=2\sum_{n=2}^{\infty}\sum_{k=1}^{n-1}\frac{1}{\lambda_k^{2m}\lambda_n^{2m}}. \tag{4.88}$$

取 $m$ 充分大，可使和式 (4.88) 中的第一项 $\dfrac{1}{\lambda_1^{2m}\lambda_2^{2m}}$ 大于其它的项，而且其余的项与这项比较皆小到可以略去，从而得到

$$\frac{1}{\lambda_1^{2m}\lambda_2^{2m}}\approx\frac{B_{2m}}{2}. \tag{4.89}$$

由此推出下列两个近似公式

$$|\lambda_2|\approx\frac{1}{|\lambda_1|}\sqrt[2m]{\frac{2}{B_{2m}}},\qquad |\lambda_2|\approx\frac{1}{|\lambda_1|}\sqrt{\frac{B_{2m}}{B_{2m+2}}}. \tag{4.90}$$

**例 6 (由迹差求前两个特征值的近似值)** @119

设核为

$$K(x,s)=\begin{cases}-\sqrt{xs}\ln s, & (0\leqslant x\leqslant s\leqslant1),\\[4pt] -\sqrt{xs}\ln x, & (1\geqslant x\geqslant s\geqslant0),\end{cases} \tag{4.91}$$

求其前两个特征值的近似值。

### 4.7 可对称化的核·对称积分方程的解（p120–122）

#### 7 可对称化的核·对称积分方程的解 @120

**定义 (可对称化的核)** @120

设核 $K(x,s)$ 有如下形式：

$$K(x,s)=r(s)L(x,s), \tag{4.93}$$

其中 $r(s)\geqslant0$，且 $L(x,s)$ 是对称的，也即 $L(x,s)=\overline{L(s,x)}$。这时可以把积分方程

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x) \tag{4.94}$$

化为具有对称核的方程。

**构造 (将可对称化核化为对称核)** @120

将方程 (4.94) 的两边乘以 $\sqrt{r(x)}$，且记 $\psi(x)=\sqrt{r(x)}\varphi(x)$，并把它看作新的未知函数，于是得到积分方程

$$\psi(x)-\lambda\int_a^b\sqrt{r(x)r(s)}\,L(x,s)\psi(s)\,\mathrm{d}s=\sqrt{r(x)}f(x), \tag{4.95}$$

其核 $\sqrt{r(x)r(s)}\,L(x,s)$ 是对称的。

**命题 (Hilbert-Schmidt 公式：非特征值情形)** @121

设核 $K(x,s)$ 是对称的，其特征值 $\lambda_1,\lambda_2,\cdots,\lambda_n,\cdots$ 及对应的正交标准特征函数系 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\cdots$ 皆为已知，$f_j=(f,\varphi_j)$。若 $\lambda$ 不是积分方程

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x) \tag{4.96}$$

的特征值，即 $\lambda\neq\lambda_j$，则它的解为

$$\varphi(x)=f(x)+\lambda\sum_{n=1}^{\infty}\frac{f_n}{\lambda_n-\lambda}\varphi_n(x), \tag{4.99}$$

这个级数是绝对收敛和一致收敛的。

**命题 (Hilbert-Schmidt 公式：特征值情形)** @121

若 $\lambda$ 是积分方程 (4.96) 的特征值，且设 $\lambda=\lambda_r=\lambda_{r+1}=\cdots=\lambda_{r'}$，则积分方程 (4.96) 有解当且仅当自由项 $f(x)$ 与这特征值所对应的所有特征函数正交；这时解表示为

$$\varphi(x)=f(x)+\lambda\sum_{n=1}^{r-1}\frac{f_n}{\lambda_n-\lambda}\varphi_n(x)+\lambda\sum_{n=r'+1}^{\infty}\frac{f_n}{\lambda_n-\lambda}\varphi_n(x)+C_r\varphi_r(x)+C_{r+1}\varphi_{r+1}(x)+\cdots+C_{r'}\varphi_{r'}(x), \tag{4.100}$$

其中 $C_r,C_{r+1},\cdots,C_{r'}$ 为任意常数。

**注 (Hilbert-Schmidt 公式)** @121

公式 (4.99) 和 (4.100) 称为 Hilbert-Schmidt 公式。

**例 7 (用 Hilbert-Schmidt 公式解非齐次积分方程)** @121

解非齐次积分方程

$$\varphi(x)-\lambda\int_0^\pi K(x,s)\varphi(s)\,\mathrm{d}s=\sin x,$$

其中

$$K(x,s)=\begin{cases}\sin x\cos s, & x\leqslant s,\\ \sin s\cos x, & s\leqslant x.\end{cases}$$

由 §4 中的例 3 已求出核 $K(x,s)$ 的一切特征值和对应的正交标准特征函数系为

$$\lambda_k=\left(k-\frac{1}{2}\right)^2-1,\qquad \varphi_k(x)=\sqrt{\frac{2}{\pi}}\sin\left(k-\frac{1}{2}\right)x\quad(k=1,2,\cdots).$$

当 $\lambda\neq\lambda_k$ 时，原积分方程的解为

$$\varphi(x)=\sin x+\frac{2\lambda}{\pi}\left[\sum_{n=1}^{\infty}\frac{1}{\left(2n-\frac{1}{2}\right)^2-1-\lambda}\cdot\frac{1}{\left(2n-\frac{3}{2}\right)\left(2n+\frac{1}{2}\right)}\sin\left(2n-\frac{1}{2}\right)x+\sum_{n=1}^{\infty}\frac{1}{\left(2n+\frac{1}{2}\right)^2-1-\lambda}\cdot\frac{1}{\left(2n-\frac{1}{2}\right)\left(2n+\frac{3}{2}\right)}\sin\left(2n+\frac{1}{2}\right)x\right].$$

当 $\lambda=\lambda_k$ 时，由于 $f_k\neq0$，故这时原积分方程无解。

### 第4章 习题（p250–252）

**习题 1 (问积分方程是否有特征值)** @250

问：积分方程

$$\varphi(x)=\lambda\int_0^\pi (\sin x\cdot\sin 2s)\varphi(s)\,\mathrm{d}s$$

是否有特征值？

**习题 2 (求各积分方程的特征值)** @250

求下列各积分方程的特征值和特征函数：

1)

$$\varphi(x)=\lambda\int_0^{10} xs\,\varphi(s)\,\mathrm{d}s;$$

2)

$$\varphi(x)=\lambda\int_0^\pi \sin x\sin s\,\varphi(s)\,\mathrm{d}s;$$

3)

$$\varphi(x)=\lambda\int_0^1 2e^{x+s}\varphi(s)\,\mathrm{d}s;$$

4)

$$\varphi(x)=\lambda\int_0^\pi \sin x\,\varphi(s)\,\mathrm{d}s.$$

**习题 3 (证明积分方程没有特征值)** @251

试证明：积分方程

$$\varphi(x)=\lambda\int_{-1}^1 (x^4-x^2)(4s^3+3s)\varphi(s)\,\mathrm{d}s$$

没有特征值.

**习题 4 (解两个退化核积分方程)** @251

解以下各积分方程

1)

$$\varphi(x)=\lambda\int_0^1 (xy+x^2y^2)\varphi(y)\,\mathrm{d}y;$$

2)

$$\varphi(x)=\lambda\int_{-\pi}^\pi (\cos x\cos 5y+\cos 5x\cos y)\varphi(y)\,\mathrm{d}y.$$

**习题 5 (证明对称核的叠核性质)** @251

设 $K(x,s)$ 是对称核，试证明：

1) 若 $K(x,s)\neq 0$，则它的一切 $n$ 次迭核 $K_n(x,s)\neq 0$；

2) 若 $K(x,s)$ 不是退化核，则其 $n$ 次迭核 $K_n(x,s)$ 也不是退化核.

**习题 6 (证明平方根值是特征值)** @251

设 $\lambda$ 是核 $K_n(x,s)$ 的一个特征值，那末 $\sqrt[n]{\lambda}$ 的 $n$ 个不同值中至少有一个是核 $K(x,s)$ 的特征值.

**习题 7 (证明叠核特征值为正实数)** @251

对称核 $K(x,s)$ 的 $2n$ 次迭核 $K_{2n}(x,s)$ 的所有特征值皆为正实数.

**习题 8 (对称核叠核特征函数性质)** @251

设 $K(x,s)$ 是对称核. 试证明：如果 $\varphi(x)$ 是 $K_n(x,s)$ 的任一特征函数，那末 $\varphi(x)$ 也是 $K(x,s)$ 的特征函数，或可表为 $K(x,s)$ 的两个特征函数的线性组合.

**习题 9 (反对称核的特征值性质)** @251

设实的连续核 $K(x,s)$ 满足条件：$K(x,s)=-K(s,x)$.

1) 证明：它的所有特征值都是虚数，而特征函数不能是实值函数；

2) 讨论它的特征函数系的正交性质.

**习题 10 (直接证明希尔伯特-施密特定理)** @251

对于实退化核 $K(x,s)$ 利用公式

$$K(x,s)=\sum_{n=1}^{m}\frac{\varphi_n(x)\varphi_n(s)}{\lambda_n}$$

直接证明 Hilbert-Schmidt 定理.

**习题 11 (求分段核的特征值与特征函数)** @251

求方程

$$\varphi(x)=\lambda\int_0^l K(x,s)\varphi(s)\,\mathrm{d}s$$

的一切特征值和特征函数，其中

$$K(x,s)=\begin{cases}\dfrac{x}{l}(l-s), & x\leqslant s;\\[4pt] \dfrac{s}{l}(l-x), & x\geqslant s.\end{cases}$$

**习题 12 (用希尔伯特-施密特公式解方程)** @251

试用 Hilbert-Schmidt 公式解下列各积分方程：

1)

$$\varphi(x)-\lambda\int_0^\pi K(x,s)\varphi(s)\,\mathrm{d}s=3,$$

其中

$$K(x,s)=\begin{cases}\sin x\cos s, & x\leqslant s;\\ \sin s\cos x, & x\geqslant s.\end{cases}$$

2)

$$\varphi(x)-\lambda\int_0^l K(x,s)\varphi(s)\,\mathrm{d}s=\cos\frac{\pi}{l}x,$$

其中

$$K(x,s)=\begin{cases}\dfrac{x}{l}(l-s), & x\leqslant s;\\[4pt] \dfrac{s}{l}(l-x), & x\geqslant s.\end{cases}$$

**习题 13 (求特征值并解非齐次方程)** @252

求积分方程

$$\varphi(x)=\lambda\int_0^1 K(x,s)\varphi(s)\,\mathrm{d}s,\quad K(x,s)=\begin{cases}x, & x\leqslant s;\\ s, & s\leqslant x\end{cases}$$

的所有特征值和特征函数，并解非齐次积分方程

$$\varphi(x)-\lambda\int_0^1 K(x,s)\varphi(s)\,\mathrm{d}s=\cos\frac{\pi}{2}x.$$

**习题 14 (证明核的级数展开与求和)** @252

设对称核

$$K(x,s)=\begin{cases}(1-x)s, & 0\leqslant s\leqslant x\leqslant 1;\\ (1-s)x, & 0\leqslant x\leqslant s\leqslant 1.\end{cases}$$

求证

$$K(x,s)=2\sum_{k=1}^{\infty}\frac{\sin k\pi x\cdot\sin k\pi s}{k^2\pi^2},$$

并由此推得

$$\sum_{k=1}^{\infty}\frac{1}{k^2}=\frac{\pi^2}{6}.$$

**习题 15 (用拉格朗日方法求近似特征值)** @252

设对称核

$$K(x,y)=\begin{cases}\dfrac{x}{2}(2-y), & 0\leqslant x\leqslant y\leqslant 1;\\[4pt] \dfrac{y}{2}(2-x), & 0\leqslant y\leqslant x\leqslant 1.\end{cases}$$

试用 Lagrange 方法求它的最小特征值的近似值（$n=2$ 或 $3$）. 这里，可取正交标准系为

$$\varphi_0(x)=1,\quad \varphi_k(x)=\sqrt{2}\sin k\pi x\quad (k=1,2,\cdots).$$

**习题 16 (求对称核的迹与最小特征值)** @252

设对称核

$$K(x,s)=\begin{cases}-\sqrt{xs}\ln s, & 0\leqslant x\leqslant s\leqslant 1;\\ -\sqrt{sx}\ln x, & 0\leqslant s\leqslant x\leqslant 1.\end{cases}$$

试求其迹 $A_2$，$A_4$，并由此决定核的最小特征值的近似值.

## 第5章 第一种 Fredholm 型积分方程

### 5.1 第一种 Fredholm 型积分方程的特征值和特征函数（p123–129）

#### 1 第一种 Fredholm 型积分方程的特征值和特征函数 @123

**定义 (第一种 Fredholm 型积分方程)** @123

设 $k(x,y)$ 是实变量 $x,y\in[a,b]$ 的分段连续函数，或至少使

$$\int_a^b\int_a^b|k(x,y)|^2\,\mathrm{d}x\,\mathrm{d}y=B$$

取有限值的函数，并进一步假设

$$\int_a^b|k(x,y)|^2\,\mathrm{d}x<M,\qquad \int_a^b|k(x,y)|^2\,\mathrm{d}y<M,$$

其中 $M$ 是正常数。称

$$f(x)=\int_a^b k(x,y)g(y)\,\mathrm{d}y \tag{5.1}$$

为第一种 Fredholm 型积分方程，其中 $f(x)$ 是给定的平方绝对可积函数，$g(x)$ 是未知函数；一般设 $k(x,y)$ 不是对称核。

**命题 (第一种 Fredholm 型方程的对称化)** @123

令

$$F(x)=\int_a^b\overline{k(y,x)}f(y)\,\mathrm{d}y,\qquad K_*(x,t)=\int_a^b\overline{k(y,x)}k(y,t)\,\mathrm{d}y,$$

则方程 (5.1) 化为

$$F(x)=\int_a^b K_*(x,t)g(t)\,\mathrm{d}t \tag{5.2}$$

其中 $K_*(x,t)$ 是对称核。

**定义 (特征值与相伴特征函数对)** @124

设对某个实数 $\lambda\neq0$，存在不恒为零的函数 $\varphi(x)$ 和 $\psi(x)$ 满足

$$\begin{cases}\varphi(x)=\lambda\int_a^b k(x,y)\psi(y)\,\mathrm{d}y,\\ \psi(x)=\lambda\int_a^b\overline{k(y,x)}\varphi(y)\,\mathrm{d}y,\end{cases} \tag{5.3}$$

则称 $\lambda$ 是方程 (5.1) 或核 $k(x,y)$ 的特征值，$\{\varphi(x),\psi(x)\}$ 为与特征值 $\lambda$ 对应的相伴特征函数对。不妨认为特征值都是正的：若 $\lambda$ 是负的，可取 $-\lambda$ 为特征值，并把相伴特征函数对改为 $\{\varphi(x),-\psi(x)\}$。特别地，若 $k(x,y)$ 是对称核，则 (5.3) 等价于

$$\varphi(x)=\lambda\int_a^b k(x,y)\varphi(y)\,\mathrm{d}y.$$

**例 1** @124

方程

$$e^{2x}=\int_{-\pi}^{\pi}\sin(x+y)\varphi(y)\,\mathrm{d}y$$

是不可解的。

**例 2** @125

解方程

$$3\sin x+2\cos x=\int_{-\pi}^{\pi}\sin(x+y)\varphi(y)\,\mathrm{d}y.$$

方程有特解

$$\varphi_0(x)=\frac{1}{\pi}(2\sin x+3\cos x),$$

一般解为 $\varphi(x)=\varphi_0(x)+\psi(x)$，其中

$$\psi(x)=C_0+\sum_{n=2}^\infty(a_n\cos nx+b_n\sin nx),$$

$C_0,a_n,b_n$ 为任意实常数，且 $\psi$ 满足 $\int_{-\pi}^{\pi}\sin(x+y)\psi(y)\,\mathrm{d}y=0$。

**命题 (解的非唯一性)** @125

对于一般的方程 (5.1)，若 $g(x)$ 是它的解，并且存在不恒为零的函数 $\psi(x)$ 使

$$\int_a^b k(x,y)\psi(y)\,\mathrm{d}y=0,$$

则 $g(x)+\psi(x)$ 也是方程 (5.1) 的解；此时解不唯一。

**命题 (Schmidt 特征值与相伴特征函数对的存在性)** @126

对于方程 (5.1)，存在一组正特征值 $\{\lambda_i\}$，

$$0<\lambda_1\leqslant\lambda_2\leqslant\lambda_3\leqslant\cdots,$$

以及与它们对应的正交标准的相伴特征函数对 $\{\varphi_i(x),\psi_i(x)\}$。

**命题 (Schmidt 特征值与对称核的特征值的关系)** @126

定义对称核

$$K_*(x,y)=\int_a^b\overline{k(t,x)}k(t,y)\,\mathrm{d}t \tag{5.4}$$

和

$$K^*(x,y)=\int_a^b k(x,t)\overline{k(y,t)}\,\mathrm{d}t. \tag{5.5}$$

若 $\lambda_i$ 及 $\{\varphi_i,\psi_i\}$ 满足 (5.3)，则 $\lambda_i^2$ 与 $\psi_i(x)$ 是 $K_*$ 的特征值和特征函数，$\lambda_i^2$ 与 $\varphi_i(x)$ 是 $K^*$ 的特征值和特征函数：

$$\psi_i(x)=\lambda_i^2\int_a^b K_*(x,t)\psi_i(t)\,\mathrm{d}t,\qquad \varphi_i(x)=\lambda_i^2\int_a^b K^*(x,t)\varphi_i(t)\,\mathrm{d}t.$$

此外，对任意平方绝对可积函数 $p(x)$，有

$$(K_*p,p)=\int_a^b\left|\int_a^b\overline{k(t,x)}p(x)\,\mathrm{d}x\right|^2\mathrm{d}t\geqslant0,\qquad (K^*p,p)\geqslant0.$$

这时称对称核 $K_*(x,y)$（同样，$K^*(x,y)$）为正核；正对称核的一切特征值都是正的。

**命题 (相伴特征函数对的完全性)** @127

由

$$\varphi_i(x)=\lambda_i\int_a^b k(x,y)\psi_i(y)\,\mathrm{d}y \tag{5.6}$$

得到的 $\{\lambda_i^2\}$ 与 $\{\varphi_i(x)\}$ 构成正对称核 $K^*(x,y)$ 的特征值和特征函数的完全组；从而 $\{\lambda_i\}$ 与 $\{\varphi_i(x),\psi_i(x)\}$ 构成方程 (5.1) 的特征值和相伴特征函数对的完全组，且 $\{\varphi_i(x)\}$ 与 $\{\psi_i(x)\}$ 均可看作正交标准系。此外，若 $\lambda_0^2$ 与 $\varphi_0(x)$ 是 $K^*$ 的任一特征值和特征函数，令

$$\psi_0(x)=\lambda_0\int_a^b\overline{k(y,x)}\varphi_0(y)\,\mathrm{d}y,$$

则 $\lambda_0^2$ 与 $\psi_0(x)$ 是 $K_*$ 的特征值和特征函数，且 $\varphi_0(x)=\lambda_0\int_a^b k(x,y)\psi_0(y)\,\mathrm{d}y$。

**命题 (退化核的特征值个数)** @127

若核 $k(x,y)$ 是退化核，则它的特征值和相伴特征函数对的个数是有限的。

**算法 (退化核方程的求解)** @128

设方程 (5.1) 的核为退化核

$$k(x,y)=\sum_{\nu=1}^n a_\nu(x)b_\nu(y),$$

且 $\{a_\nu(x)\}$ 与 $\{b_\nu(y)\}$ 都线性无关。此时方程 (5.1) 可写成

$$f(x)=\sum_{\nu=1}^n f_\nu a_\nu(x),$$

其中 $f_\nu$ 是常数，因此自由项 $f(x)$ 仅当取这种形式时才可解。令

$$g(x)=\sum_{k=1}^n g_k b_k(x),$$

其中 $g_k$ 是待定常数，并记

$$\beta_{\nu k}=\int_a^b b_\nu(y)b_k(y)\,\mathrm{d}y.$$

则 $g_k$ 由线性代数方程组

$$f_p=\sum_{k=1}^n\beta_{pk}g_k\qquad(p=1,2,\cdots,n)$$

决定；因 $\{b_k(y)\}$ 线性无关，$\det(\beta_{pk})\neq0$，解出 $g_k$ 后即得方程的解 $g(x)=\sum_{k=1}^n g_k b_k(x)$。

**例 3** @128

解退化核方程

$$3x^2+4x=\int_{-1}^1(6x^2y+4xy^2)g(y)\,\mathrm{d}y.$$

方程的解为

$$g(x)=\frac{3}{4}x+\frac{5}{2}x^2.$$

### 5.2 展开定理·Schmidt-Picard 定理（p129–135）

#### 2 展开定理·Schmidt-Picard 定理 @129

**定理 5.1** @129

设 $\{\lambda_i\}$ 是方程 (5.1) 或核 $k(x,y)$ 的一切特征值，$\{\varphi_i(x),\psi_i(x)\}$ 是与 $\{\lambda_i\}$ 对应的正交标准的相伴特征函数对系；又设 $g(x)$ 是区间 $[a,b]$ 上给定的平方绝对可积函数，且

$$\int_a^b|k(x,y)|^2\,\mathrm{d}y<M\qquad(M\text{ 是正常数}). \tag{5.7}$$

则函数

$$f(x)=\int_a^b k(x,y)g(y)\,\mathrm{d}y$$

可展成绝对收敛且一致收敛的级数：

$$f(x)=\sum_{i=1}^\infty f_i\varphi_i(x),\qquad f_i=\int_a^b f(x)\overline{\varphi_i(x)}\,\mathrm{d}x. \tag{5.8}$$

**命题 (展开系数的表示)** @130

在定理 5.1 的条件下，对 $f=kg$ 的展开系数有

$$f_j=\int_a^b f(x)\overline{\varphi_j(x)}\,\mathrm{d}x=\int_a^b\int_a^b k(x,y)\overline{\varphi_j(x)}g(y)\,\mathrm{d}x\,\mathrm{d}y=\frac{1}{\lambda_j}\int_a^b\overline{\psi_j(y)}g(y)\,\mathrm{d}y, \tag{5.9}$$

并且

$$\sum_{j=1}^\infty\lambda_j^2|f_j|^2\leqslant\int_a^b|g(x)|^2\,\mathrm{d}x<\infty.$$

**定理 5.2** @131

设 $\{\lambda_i\}$ 是方程 (5.1) 的一切特征值，$\{\varphi_i(x),\psi_i(x)\}$ 是与 $\{\lambda_i\}$ 对应的正交标准的相伴特征函数对系；又设 $f(x)$ 是给定在区间 $[a,b]$ 上的平方绝对可积函数，且

$$\int_a^b|k(x,y)|^2\,\mathrm{d}x<M\qquad(M\text{ 是正常数}). \tag{5.11}$$

则函数

$$F(x)=\int_a^b\overline{k(y,x)}f(y)\,\mathrm{d}y$$

可展成绝对收敛且一致收敛的级数：

$$F(x)=\sum_{i=1}^\infty F_i\psi_i(x),\qquad F_i=\int_a^b F(x)\overline{\psi_i(x)}\,\mathrm{d}x. \tag{5.12}$$

**定理 5.3 (Schmidt-Picard 定理)** @132

设 $\{\lambda_i\}$ 和 $\{\varphi_i(x),\psi_i(x)\}$ 是方程 (5.1) 的所有特征值和相应的正交标准相伴特征函数对系，又设正交标准系 $\{\varphi_i(x)\}$ 是完备的，则方程 (5.1) 有解的充分必要条件是级数

$$\sum_{i=1}^\infty\lambda_i^2|f_i|^2,\qquad f_i=(f,\varphi_i) \tag{5.13}$$

收敛。

**定义 (正交标准系对函数的完备性)** @133

设给定函数 $f(x)\in L_2[a,b]$。若正交标准函数系 $\{\varphi_i(x)\}$ 使 $f(x)$ 的 Parseval 等式

$$\int_a^b|f(x)|^2\,\mathrm{d}x=\sum_{i=1}^\infty|(f,\varphi_i)|^2$$

成立，则称 $\{\varphi_i(x)\}$ 对 $f(x)$ 是完备的。

**构造 (Schmidt-Picard 近似序列)** @133

对任意 $f(x)\in L_2[a,b]$，考虑函数序列

$$g_n(x)=\sum_{i=1}^n\lambda_i f_i\psi_i(x),\qquad f_i=(f,\varphi_i). \tag{5.14}$$

**定理 5.4** @133

记 $kg_n=\int_a^b k(x,y)g_n(y)\,\mathrm{d}y$。当且仅当正交标准系 $\{\varphi_i(x)\}$ 对于 $f(x)$ 是完备的时，序列 $kg_n$ 均值收敛于 $f(x)$。特别是，若方程 (5.1) 的解存在，则 $kg_n$ 一致收敛于 $f(x)$。

**定理 5.5** @134

若方程 (5.1) 的解 $g(x)$ 存在，则当且仅当 $\{\psi_i(x)\}$ 对于 $g(x)$ 是完备的时，$g_n(x)$ 均值收敛于 $g(x)$。特别是，若

$$g(x)=\int_a^b\overline{k(y,x)}h(y)\,\mathrm{d}y,$$

其中 $h(y)$ 是某个在 $[a,b]$ 上平方绝对可积的函数，则 $g_n(x)$ 一致收敛于 $g(x)$。

### 5.3 迭核公式·收敛性定理（p135–148）

#### 3 迭核公式·收敛性定理 @135

**构造 (算子幂与迭核)** @135

记

$$K_*g=\int_a^b K_*(x,y)g(y)\,\mathrm{d}y,$$

则方程 (5.2) 可写为 $F(x)=K_*g$。再引进算子记号

$$K^r g=\int_a^b\cdots\int_a^b K(x,y_r)K(y_r,y_{r-1})\cdots K(y_2,y_1)g(y_1)\,\mathrm{d}y_r\cdots\mathrm{d}y_1, \tag{5.15}$$

便有叠核公式

$$K^r(K^s g)=K^{r+s}g. \tag{5.16}$$

**算法 (逐次迫近法)** @135

取 $[a,b]$ 上的平方绝对可积任意函数 $g_0(x)$ 为方程 (5.2) 的零次近似，并按

$$g_n(x)=g_{n-1}(x)+F(x)-K_*g_{n-1}(x) \tag{5.17}$$

依次求出 $g_1(x),g_2(x),\cdots,g_n(x),\cdots$。记 $r_n=g_n-g_{n-1}$，则 $g_n=g_0+\sum_{i=1}^n r_i$，$r_1=F-K_*g_0$，$r_n=(1-K_*)^{n-1}r_1$，从而

$$g_n=g_0+\left\{\frac{1-(1-K_*)^n}{K_*}\right\}(F-K_*g_0). \tag{5.18}$$

**命题 (核的归一化)** @137

不妨假设

$$\int_a^b\int_a^b|k(x,y)|^2\,\mathrm{d}x\,\mathrm{d}y\leqslant2.$$

这对 方程 (5.1) 不是实质性的限制：若 $\int_a^b\int_a^b|k(x,y)|^2\,\mathrm{d}x\,\mathrm{d}y=B>2$，则在方程 (5.1) 两边乘以 $\sqrt{2/B}$，得到等价方程

$$\sqrt{\frac{2}{B}}f(x)=\int_a^b\sqrt{\frac{2}{B}}k(x,y)g(y)\,\mathrm{d}y,$$

对新核 $k'(x,y)=\sqrt{2/B}\,k(x,y)$，显然有

$$\int_a^b\int_a^b|k'(x,y)|^2\,\mathrm{d}x\,\mathrm{d}y\leqslant\frac{2}{B}\times B=2.$$

**构造 (近似解的像与 Fourier 系数)** @137

对 (5.18) 中的近似解 $g_n(x)$，记

$$F_n(x)=K_*g_n,\qquad f_n(x)=kg_n \tag{5.19}$$

则其 Fourier 系数满足

$$F_{ni}=(F_n,\psi_i)=\frac{1}{\lambda_i}(f_n,\varphi_i)=\frac{1}{\lambda_i^2}(g_n,\psi_i). \tag{5.20}$$

**引理 5.1** @137

$F_n(x)$ 和 $f_n(x)$ 分别能展开成绝对收敛且一致收敛的 Fourier 级数：

$$F_n(x)=\sum_{i=1}^\infty F_{ni}\psi_i(x),\qquad f_n(x)=\sum_{i=1}^\infty\lambda_i F_{ni}\varphi_i(x). \tag{5.21}$$

特别地，若选取

$$g_0(x)=\int_a^b\overline{k(y,x)}h(y)\,\mathrm{d}y,$$

其中 $h(y)$ 是任一平方绝对可积函数，则 $g_n(x)$ 也能展开成绝对收敛且一致收敛的 Fourier 级数：

$$g_n(x)=\sum_{i=1}^\infty\lambda_i^2F_{ni}\psi_i(x). \tag{5.22}$$

**引理 5.2** @139

系数 $F_{ni}$ 和 $F_i$ 之间有关系

$$F_{ni}-F_i=\mu_i^n(F_{0i}-F_i),\qquad F_i=(F,\psi_i),$$

其中

$$\mu_i=1-\frac{1}{\lambda_i^2},$$

它适合

$$|\mu_i|<1,\qquad \mu_{i+1}\geqslant\mu_i,\qquad \lim_{i\to\infty}\mu_i=1.$$

**引理 5.3** @140

等式

$$\lim_{n\to\infty}\sum_{i=1}^\infty|F_{ni}-F_i|^2=\lim_{n\to\infty}\sum_{i=1}^\infty\lambda_i^2|F_{ni}-F_i|^2=0$$

成立。若方程 (5.1) 的解存在，则又有

$$\lim_{n\to\infty}\sum_{i=1}^\infty\lambda_i^4|F_{ni}-F_i|^2=0.$$

**定理 5.6** @141

序列 $K_*g_n$ 一致收敛于 $F(x)$。

**定理 5.7** @142

当且仅当正交标准系 $\{\varphi_i(x)\}$ 对于 $f(x)$ 是完备的时，$kg_n$ 均值收敛于 $f(x)$。特别是，若方程 (5.1) 可解，则 $kg_n$ 一致收敛于 $f(x)$。

**定理 5.8** @143

若方程 (5.1) 的解 $g(x)$ 存在，则当且仅当 $\{\psi_i(x)\}$ 对于 $g(x)$ 是完备的时，$g_n(x)$ 均值收敛于 $g(x)$。特别是，若 $g(x)$ 还可表示成

$$g(x)=\int_a^b\overline{k(y,x)}h(y)\,\mathrm{d}y,$$

其中 $h(y)$ 是任一在区间 $[a,b]$ 上平方绝对可积的函数，则 $g_n(x)$ 一致收敛于 $g(x)$。这里要求零次近似取为

$$g_0(x)=\int_a^b\overline{k(y,x)}h_0(y)\,\mathrm{d}y,$$

其中 $h_0(y)$ 也是任一平方绝对可积的函数。

**定义 (正核、负核、正定核与负定核)** @145

设 $K(x,s)$ 是对称核，$p(x)\in L_2[a,b]$，记 $p_k$ 为 $p(x)$ 关于正交标准特征函数系 $\{\varphi_k(x)\}$ 的 Fourier 系数。令

$$J=\int_a^b\int_a^b K(x,s)\overline{p(x)}p(s)\,\mathrm{d}x\,\mathrm{d}s=\sum_{k=1}^\infty\frac{|p_k|^2}{\lambda_k}. \tag{5.28}$$

当 $J\geqslant0$ 时，称对应的核 $K(x,s)$ 是**正核**；反之称为**负核**。若对任何不恒等于零的函数 $p(x)\in L_2[a,b]$ 均有 $J>0$，则称核 $K(x,s)$ 为**正定核**；若 $J<0$，则称为**负定核**。

**命题 (正核与正定核的判据)** @145

对称核 $K(x,s)$ 为正核（负核）的充要条件是：它的一切特征值是正（负）的。对称正核 $K(x,s)$ 是正定核的充要条件是：它的特征函数系是完备的。

**定理 5.9** @145

设核 $k(x,s)$ 是实对称的正定核，$f(x)\in L_2[a,b]$，且方程

$$\int_a^b k(x,s)g(s)\,\mathrm{d}s=f(x) \tag{5.29}$$

的解存在，则由

$$g_n(x)=g_{n-1}(x)+\lambda[f(x)-f_{n-1}(x)] \tag{5.30}$$

确定的序列均值收敛于方程 (5.29) 的解。其中

$$f_{n-1}(x)=\int_a^b k(x,s)g_{n-1}(s)\,\mathrm{d}s,$$

$g_0(x)$ 是任一在 $[a,b]$ 上平方绝对可积的函数，而

$$0<\lambda<\frac{2}{\lambda_1},$$

这里 $\lambda_1$ 是核 $k(x,s)$ 的最小特征值。

**例 4** @147

解第一种 Fredholm 积分方程

$$\int_0^\pi k(x,y)\varphi(y)\,\mathrm{d}y=x-\frac{x^2}{2\pi},$$

其中

$$k(x,y)=\begin{cases}\sin x\cos y,&0\leqslant x\leqslant y\leqslant\pi,\\ \cos x\sin y,&0\leqslant y\leqslant x\leqslant\pi.\end{cases}$$

方程的解为

$$\varphi(x)=\frac{1}{\pi}-x+\frac{x^2}{2\pi},$$

且解是唯一的。

### 5.4 第一种 Volterra 型积分方程（p148–150）

#### 4 第一种 Volterra 型积分方程 @148

**命题 (第一种 Volterra 方程化为第二种方程)** @148

考察第一种 Volterra 型积分方程

$$\int_a^x K(x,s)\varphi(s)\,\mathrm{d}s=f(x). \tag{5.39}$$

预先给定的 $f(x)$ 必须满足 $f(a)=0$。假设 $f'(x)$ 与 $K'_x(x,s)$ 均存在，且 $K(x,x)\neq0$，对方程 (5.39) 关于 $x$ 求微商并除以 $K(x,x)$，得到

$$\varphi(x)+\int_a^x\frac{K'_x(x,s)}{K(x,x)}\varphi(s)\,\mathrm{d}s=\frac{f'(x)}{K(x,x)}. \tag{5.40}$$

在条件 $f(a)=0$ 下，方程 (5.39) 与 (5.40) 是等价的。

**例 5** @149

解积分方程

$$\int_0^x\cos a(x-y)\varphi(y)\,\mathrm{d}y=\sin ax.$$

解为 $\varphi(x)\equiv a$。

**例 6** @149

试证积分方程

$$\int_0^x(x-y)^{\alpha-1}\varphi(y)\,\mathrm{d}y=x^\beta\qquad(\alpha>1,\ \beta\geqslant0)$$

恒有形如 $\varphi(x)=Cx^{\beta-\alpha}$ 的解，并确定常数因子 $C$。结论为

$$C=\left[\int_0^1(1-\tau)^{\alpha-1}\tau^{\beta-\alpha}\,\mathrm{d}\tau\right]^{-1}=\frac{1}{B(\beta-\alpha+1,\alpha)},$$

其中 $B(p,q)$ 是 Beta 函数；由这样的常数因子 $C$ 作出的函数 $\varphi(x)=Cx^{\beta-\alpha}$ 必是原方程的解。

### 5.5 Abel 方程（p150–155）

#### 5 Abel 方程 @150

**命题 (Abel 问题的积分方程)** @150

确定一条位于垂直平面上的曲线 $L$，使当有重量的质点 $A$（质量为 $m$）从曲线上高度为 $h$ 的点沿曲线 $L$ 往下滑（初速为零）到最低点时，所用时间 $T$ 是高度 $h$ 的已知函数 $T=f_0(h)$。取最低点为坐标原点，竖直向上为 $y$ 轴、水平方向为 $x$ 轴，设曲线 $L$ 的方程为 $x=\xi(y)$，从初始状态 $t=0$（此时 $y=h$）起算弧长 $l$，并令

$$\varphi(y)=\sqrt{1+[\xi'(y)]^2}.$$

由能量守恒定律得

$$\frac{1}{2}m\left(\frac{\mathrm{d}l}{\mathrm{d}t}\right)^2=mg(h-y),$$

从而

$$f_0(h)=T=\frac{1}{\sqrt{2g}}\int_0^h\frac{\varphi(y)}{\sqrt{h-y}}\,\mathrm{d}y. \tag{5.41}$$

于是问题归结为由 (5.41) 确定未知函数 $\varphi(y)$。

**定义 (Abel 积分方程)** @151

方程 (5.41) 是方程

$$\int_0^x(x-y)^{-\alpha}\varphi(y)\,\mathrm{d}y=f(x)\qquad(0<\alpha<1) \tag{5.42}$$

在 $\alpha=\frac{1}{2}$ 时的特殊情形。称方程 (5.42) 为 **Abel 积分方程**，其中 $f(x)$ 是已知函数。

**定义 (Abel 积分方程的一般形式)** @151

Abel 积分方程的一般形式为

$$\int_0^x\frac{G(x,y)\varphi(y)}{(x-y)^\alpha}\,\mathrm{d}y=f(x)\qquad(0<\alpha<1), \tag{5.43}$$

其中 $G(x,y)$ 和 $f(x)$ 都是已知函数。假设 $G(x,y)$、$G'_x(x,y)$ 和 $f'(x)$ 都是连续函数，且 $G(x,x)\neq0$。

**命题 (Abel 方程的核变换)** @151

在上述假设下，将方程 (5.43) 两端乘以 $(u-x)^{\alpha-1}$ 后再对 $x$ 从 $0$ 到 $u$ 积分，交换积分次序，得

$$\int_0^u H(u,y)\varphi(y)\,\mathrm{d}y=f_1(u), \tag{5.44}$$

其中

$$f_1(u)=\int_0^u(u-x)^{\alpha-1}f(x)\,\mathrm{d}x,\qquad H(u,y)=\int_y^u\frac{G(x,y)}{(u-x)^{1-\alpha}(x-y)^\alpha}\,\mathrm{d}x. \tag{5.45}$$

核 $H(u,y)$ 连续，存在连续偏导数 $H'_u(u,y)$，且

$$H(u,u)=G(u,u)\frac{\pi}{\sin\alpha\pi}\neq0. \tag{5.48}$$

（原书此处分母印作 $\sin 2\pi$，按 Beta 函数公式应为 $\sin\alpha\pi$。）

**命题 (Abel 方程化为第二种 Volterra 方程)** @152

在上述条件下，$f_1(u)$ 连续，$f_1(0)=0$，且存在连续导数 $f'_1(u)$。令

$$g(u)=\frac{1}{H(u,u)}f_1(u)=\frac{1}{H(u,u)}\left[f(0)u^{\alpha-1}+\int_0^u(u-x)^{\alpha-1}f'(x)\,\mathrm{d}x\right], \tag{5.51}$$

则方程 (5.44)（从而 (5.43)）可化为等价的第二种 Volterra 方程

$$\varphi(u)+\int_0^u\frac{H'_u(u,y)}{H(u,u)}\varphi(y)\,\mathrm{d}y=g(u). \tag{5.50}$$

设 (5.50) 的解为 $\varphi(u)$，则它也是方程 (5.43) 的解。

**推论 (G≡1 时 Abel 方程的解)** @153

当 $G(x,y)\equiv1$ 时，$H'_u(u,y)=0$，于是方程 (5.43) 的解为

$$\varphi(u)=\frac{\sin\alpha\pi}{\pi}\left[\int_0^u(u-x)^{\alpha-1}f'(x)\,\mathrm{d}x+f(0)u^{\alpha-1}\right]. \tag{5.52}$$

**命题 (Abel 力学方程的解与轨道)** @153

应用 (5.52) 于方程 (5.41)，可得

$$\varphi(u)=\frac{f_0(0)}{\pi}\sqrt{\frac{2g}{u}}+\frac{\sqrt{2g}}{\pi}\int_0^u\frac{f_0'(x)}{\sqrt{u-x}}\,\mathrm{d}x. \tag{5.53}$$

（原书被积函数印作 $f_0(x)$，按 (5.52) 应为 $f_0'(x)$。）求得 $\varphi(u)$ 后，由

$$\xi'(y)=\sqrt{[\varphi(y)]^2-1}$$

可得曲线 $L$ 的方程

$$x=\int_0^y\sqrt{[\varphi(y)]^2-1}\,\mathrm{d}y. \tag{5.54}$$

特别地，在弹道运动的情形，$T=f_0(h)\equiv T_0$（$T_0$ 是常数），此时

$$\varphi(y)=\frac{T_0}{\pi}\sqrt{\frac{2g}{y}},\qquad x=\int_0^y\sqrt{\frac{2gT_0^2}{\pi^2u}-1}\,\mathrm{d}u. \tag{5.55}$$

这是等时降落轨道，几何上表示为旋轮线。

**命题 (推广的 Abel 方程与解)** @154

考虑推广的 Abel 积分方程

$$\int_c^x\frac{\varphi(y)}{[p(x)-p(y)]^\alpha}\,\mathrm{d}y=f(x)\qquad(0<\alpha<1;\ a\leqslant c<x<b), \tag{5.56}$$

其中 $p(x)$ 是给定的函数，具有连续导数 $p'(x)$。则其解由推广的 Abel 公式

$$\varphi(u)=\frac{\sin\alpha\pi}{\pi}\frac{\mathrm{d}}{\mathrm{d}u}\int_c^u\frac{p'(x)f(x)}{[p(u)-p(x)]^{1-\alpha}}\,\mathrm{d}x \tag{5.58}$$

给出。

**例 7** @154

解积分方程

$$\int_0^x\frac{\varphi(y)}{(x^2-y^2)^{1/2}}\,\mathrm{d}y=x\qquad(x>0). \tag{5.59}$$

方程的解为 $\varphi(x)=x$。

**例 8** @154

求积分方程

$$g(x)=x\int_0^x\frac{\varphi(y)}{(x^2-y^2)^{1/2}}\,\mathrm{d}y$$

的一般解式；特别地，当 $g(x)=x^n$ 时，求 $\varphi(x)$。结论为

$$\varphi(u)=\frac{2}{\pi}\int_0^{\pi/2}g'(u\sin\theta)\sin\theta\,\mathrm{d}\theta,$$

且当 $g(x)=x^n$ 时，

$$\varphi(u)=\begin{cases}\dfrac{2}{\pi}u^{n-1}\dfrac{(n-1)!!}{(n-2)!!},&\text{当 }n\text{ 为奇正整数时},\\[6pt] u^{n-1}\dfrac{(n-1)!!}{(n-2)!!},&\text{当 }n\text{ 为偶正整数时}.\end{cases}$$

### 第5章 习题（p252–253）

**习题 1 (解第一类Fredholm方程)** @252

解 Fredholm 型第一种积分方程

$$\int_0^a k(x,y)\varphi(y)\,\mathrm{d}y=x(a-x),$$

其中

$$k(x,y)=\begin{cases}\operatorname{sh}(x-a)\operatorname{sh} y, & y\leqslant x;\\ \operatorname{sh} x\operatorname{sh}(y-a), & x\leqslant y.\end{cases}$$

**习题 2 (讨论积分方程的可解性)** @253

讨论积分方程

$$\int_0^\pi \sin(x+y)\varphi(y)\,\mathrm{d}y=e^{2x}$$

的可解性.

**习题 3 (解退化核第一种积分方程)** @253

求解退化核积分方程

$$\int_0^1 (x-y)e^{x+y}\varphi(y)\,\mathrm{d}y=(x+2)e^x.$$

**习题 4 (解第一类Volterra方程)** @253

解下列各 Volterra 型第一种积分方程：

1)

$$\int_0^x \sin\alpha(x-y)\varphi(y)\,\mathrm{d}y=1-\cos\beta x\quad (\alpha,\beta\neq 0\ \text{都是常数});$$

2)

$$\int_0^x \sin\alpha(x-y)\varphi(y)\,\mathrm{d}y=x^2\quad (\alpha\ \text{是常数});$$

3)

$$\int_0^x e^{-\beta(x-y)}\varphi(y)\,\mathrm{d}y=e^{\alpha x}-1\quad (\alpha>0,\ \beta>0\ \text{都是常数});$$

4)

$$\int_0^x e^{x-y}\varphi(y)\,\mathrm{d}y=f(x),\quad f(x)\ \text{适合条件}\ f(0)=0.$$

**习题 5 (证明对称核正负定性)** @253

试证：

1) 对称正（负）核为正（负）定核的充分和必要条件是：它的特征函数系是完备的；

2) 若对称核 $K(x,y)$ 不是正定（或负定）的，则必存在函数 $\varphi(x)$，使得 $(K\varphi,\varphi)=0$.

**习题 6 (求解卷积型积分方程)** @253

求解积分方程

$$\int_0^x \varphi(y)K(x-y)\,\mathrm{d}y=h(x),$$

其中 $K(x)$ 是 $x$ 的已知幂级数，$h(x)$ 是已知函数.

**习题 7 (解含二次多项式的方程)** @253

求解积分方程

$$\int_0^x \left[a_0t^2+a_1t(t-x)+\frac{a_2}{2}(t-x)^2\right]\varphi(t)\,\mathrm{d}t=x^3,$$

其中 $a_0$，$a_1$，$a_2$ 都是常数.

**习题 8 (解含导数项的积分方程)** @253

求积分方程

$$\int_0^x \left[f_1(x,s)\frac{\mathrm{d}\varphi}{\mathrm{d}s}+f_0(x,s)\varphi(s)\right]\mathrm{d}s=xF(x)$$

的解，其中 $f_1(x,s)$，$f_0(x,s)$ 都是已知函数，$F(x)$ 也是已知的.

## 第6章 非线性积分方程

### 6.1 非线性第二种 Fredholm 型积分方程（p156–161）

#### 1 非线性第二种 Fredholm 型积分方程 @156

**定义 (非线性第二种 Fredholm 型积分方程)** @156

考虑以下非线性 Fredholm 型第二种积分方程

$$\varphi(x)=f(x)+\lambda\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y, \tag{6.1}$$

其中 $\lambda$ 是参数，$\varphi(x)$ 是变量 $x\in[a,b]$ 的未知函数。假设：

1) $f(x)$ 是定义在区间 $[a,b]$ 上的已知连续实函数；

2) $F(x,y,u)$ 是实变量 $x,y\in[a,b]$ 和实变量 $u\in[p,q]$ 的已知连续实函数，它关于变量 $u$ 还满足 Lipschitz 条件

$$|F(x,y,u_1)-F(x,y,u_2)|\leqslant K|u_1-u_2|, \tag{6.2}$$

这里 $K>0$ 是常数，$p$ 和 $q$ 皆是给定的实数。

**命题 (数据界与区间条件)** @156

存在常数 $m_1,m_2$ 和正常数 $M$，使

$$m_1\leqslant f(x)\leqslant m_2,\qquad |F(x,y,u)|\leqslant M.$$

在此还假设

$$p<m_1\leqslant m_2<q. \tag{6.3}$$

**构造 (逐次逼近序列)** @157

按下列迭代公式作出函数序列 $\{\varphi_n(x)\}$：

$$\varphi_0(x)=f(x),\qquad \varphi_n(x)=f(x)+\lambda\int_a^b F(x,y,\varphi_{n-1}(y))\,\mathrm{d}y\quad(n\geqslant1). \tag{6.4}$$

显然有 $p\leqslant\varphi_0(x)\leqslant q$。

**命题 (迭代序列的区间保持性)** @157

若 $\varphi_{n-1}(x)$ 满足 $p\leqslant\varphi_{n-1}(x)\leqslant q$，则

$$|\varphi_n(x)-f(x)|\leqslant|\lambda|\int_a^b|F(x,y,\varphi_{n-1}(y))|\,\mathrm{d}y\leqslant|\lambda|M(b-a).$$

如果选取参数 $\lambda$ 适合条件

$$|\lambda|\leqslant\min\left(\frac{m_1-p}{M(b-a)},\ \frac{q-m_2}{M(b-a)}\right),$$

则对任何正整数 $n$，由关系式 (6.4) 逐次作出的 $\varphi_n(x)$ 均满足不等式

$$p\leqslant\varphi_n(x)\leqslant q. \tag{6.5}$$

这样就保证了由迭代关系式 (6.4) 确实可以从 $\varphi_0(x)=f(x)$ 出发依次作出函数序列 $\{\varphi_n(x)\}$ 来。

**命题 (迭代增量的估计)** @157

利用假设条件 (6.2)，有

$$|\varphi_j(x)-\varphi_{j-1}(x)|\leqslant K|\lambda|\int_a^b|\varphi_{j-1}(y)-\varphi_{j-2}(y)|\,\mathrm{d}y. \tag{6.6}$$

由 $|\varphi_1(x)-\varphi_0(x)|\leqslant|\lambda|M(b-a)$ 递推可知，对一切正整数 $j$，

$$|\varphi_j(x)-\varphi_{j-1}(x)|\leqslant MK^{j-1}|\lambda|^j(b-a)^j.$$

**命题 (小参数下迭代序列的收敛性)** @158

当

$$K|\lambda|(b-a)<1 \tag{6.7}$$

时，级数 $\sum_{j=1}^{\infty}K^{j-1}|\lambda|^j(b-a)^j$ 收敛，所以级数 $\sum_{j=1}^{\infty}[\varphi_j(x)-\varphi_{j-1}(x)]$ 绝对收敛和一致收敛。于是函数序列 $\{\varphi_n(x)\}$ 一致收敛，设极限函数为 $\varphi(x)$。函数 $\varphi(x)$ 连续，且由 (6.5) 仍有 $p\leqslant\varphi(x)\leqslant q$；在关系式 (6.4) 两端取 $n\to\infty$ 的极限，可知 $\varphi(x)$ 就是非线性积分方程 (6.1) 的解。

**命题 (条件 (6.7) 下解的唯一性)** @158

在满足条件 (6.7) 的情况下，积分方程 (6.1) 的解必定是唯一的。也就是说，若 $\varphi(x)$ 和 $\psi(x)$ 都是方程 (6.1) 的解，则

$$\varphi(x)=\psi(x),\qquad x\in[a,b].$$

**命题 (小参数存在唯一性)** @159

当

$$|\lambda|<\min\left(\frac{m_1-p}{M(b-a)},\ \frac{q-m_2}{M(b-a)},\ \frac{1}{K(b-a)}\right)$$

时，非线性积分方程 (6.1) 存在着唯一的解，这个解可由逐次逼近法按迭代公式 (6.4) 而得到。

**命题 (零次近似的推广)** @159

在应用逐次逼近法时，如果解的零次近似 $\varphi_0(x)$ 不取为 $f(x)$，而取为满足条件

$$p\leqslant\varphi_0(x)\leqslant q$$

的任意连续函数，上述结论也成立。

**定义 (特征函数)** @159

考虑非线性积分方程 (6.1) 的如下情形：

$$\varphi(x)=\lambda\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y. \tag{6.8}$$

这个方程可能有依赖于参数 $\lambda$ 的非零解。我们在第二章中曾指出，在具有非奇异核的线性方程情形，仅当 $\lambda$ 是特征值时，方程才可能存在非零解。方程 (6.8) 所对应于值 $\lambda$ 的非零解也称为**特征函数**。

**命题 (零特征值对应的特征函数与零解)** @159

把方程 (6.8) 写成

$$\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y=\mu\varphi(x),$$

于是使得

$$\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y=0$$

的函数 $\varphi(x)$ 就是对应于 $\mu=0$ 的特征函数。如果

$$\int_a^b F(x,y,0)\,\mathrm{d}y=0,$$

则 $\varphi(x)=0$ 是一个与 $\lambda$ 值无关的特征函数。

**例 1 (求积分方程的近似解与解的界)** @159

求积分方程

$$\int_0^1(x+y)^{\frac12}\sqrt{\varphi(y)}\,\mathrm{d}y=\varphi(x)$$

的近似解，并求出 $\varphi(x)$ 的界。

由迭代 $\varphi_n(x)=\int_0^1(x+y)^{\frac12}[\varphi_{n-1}(y)]^{\frac12}\,\mathrm{d}y$（取正常数零次近似 $\varphi_0(x)=C>0$，其中 $C=\left[\frac{4}{15}(2^{\frac52}-2)\right]^2$）得到的近似解序列 $\{\varphi_n(x)\}$ 都是正函数，一次近似为

$$\varphi_1(x)=\frac{2}{3}C^{\frac12}\left[(1+x)^{\frac32}-x^{\frac32}\right].$$

原方程的解 $\varphi(x)$ 满足上下界估计

$$\frac{4}{9}\left[(1+x)^{\frac32}-x^{\frac32}\right]\leqslant\varphi(x)\leqslant\frac{4}{9}\left(2^{\frac32}-1\right)\left[(1+x)^{\frac32}-x^{\frac32}\right]\qquad(0\leqslant x\leqslant1).$$

又 $\varphi(x)=0$ 也是这方程的解；由于现在不涉及 $\lambda$ 值的取值问题，所以一般来说，解的唯一性不成立。

**注 (非线性 Fredholm 型第一种积分方程)** @161

对于非线性 Fredholm 型第一种积分方程

$$\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y=f(x) \tag{6.9}$$

的求解问题要复杂得多，可以说，这是一个还有待于继续深入研究的问题，在这里不予讨论。在此只指出如下一点：如果用关系式

$$\varphi_n(x)=\varphi_{n-1}(x)+\mu\left[\int_a^b F(x,y,\varphi_{n-1}(y))\,\mathrm{d}y-f(x)\right]$$

定出函数序列 $\{\varphi_n(x)\}$，其中 $\mu$ 是引进的任意参数，则即使这个序列一致收敛，从而极限函数满足方程 (6.9)，但这个解不是唯一的，它依赖于所采用的 $\mu$ 值。

### 6.2 非线性 Fredholm 型积分方程组（p161–163）

#### 2 非线性 Fredholm 型积分方程组 @161

**定义 (非线性 Fredholm 型积分方程组)** @161

上节关于非线性积分方程 (6.1) 的论述可以推广到非线性积分方程组

$$\varphi_\alpha(x)=f_\alpha(x)+\lambda\int_a^b F_\alpha(x,y,\varphi_1(y),\cdots,\varphi_l(y))\,\mathrm{d}y\quad(\alpha=1,\cdots,l) \tag{6.10}$$

的情形，其中 $\varphi_1(x),\cdots,\varphi_l(x)$ 是未知函数，$x\in[a,b]$。假设：

1) $f_\alpha(x)$（$\alpha=1,\cdots,l$）都是已知实函数，它们定义在区间 $[a,b]$ 上，而且是连续的；

2) $F_\alpha(x,y,u_1,\cdots,u_l)$（$\alpha=1,\cdots,l$）都是 $x,y\in[a,b]$ 和实变量 $u_\alpha:p_\alpha\leqslant u_\alpha\leqslant q_\alpha$（$\alpha=1,\cdots,l$）的已知实函数，它们是有界且连续的，并且关于变量 $u_1,u_2,\cdots,u_l$ 满足 Lipschitz 条件：

$$|F_\alpha(x,y,u_1^{(1)},\cdots,u_l^{(1)})-F_\alpha(x,y,u_1^{(2)},\cdots,u_l^{(2)})|\leqslant K\sum_{j=1}^l|u_j^{(1)}-u_j^{(2)}|\quad(\alpha=1,\cdots,l),$$

其中 $K$ 是正常数，$p_\alpha$ 和 $q_\alpha$（$\alpha=1,\cdots,l$）都是实数，它们都是给定的。

**命题 (方程组的数据界与区间条件)** @162

存在常数 $m_1^{(\alpha)},m_2^{(\alpha)}$ 和正常数 $M_\alpha$（$\alpha=1,\cdots,l$），使

$$m_1^{(\alpha)}\leqslant f_\alpha(x)\leqslant m_2^{(\alpha)},\qquad |F_\alpha(x,y,u_1,\cdots,u_l)|\leqslant M_\alpha\quad(\alpha=1,\cdots,l).$$

我们还假设

$$p_\alpha<m_1^{(\alpha)}\leqslant m_2^{(\alpha)}<q_\alpha\quad(\alpha=1,\cdots,l).$$

**构造 (方程组的逐次逼近格式)** @162

为了用逐次逼近法解积分方程组 (6.10)，按下列迭代公式

$$\varphi_\alpha^{(n)}(x)=f_\alpha(x)+\lambda\int_a^b F_\alpha(x,y,\varphi_1^{(n-1)}(y),\cdots,\varphi_l^{(n-1)}(y))\,\mathrm{d}y\quad(\alpha=1,\cdots,l) \tag{6.11}$$

来依次构造 $l$ 个函数序列 $\{\varphi_\alpha^{(n)}(x)\}$（$\alpha=1,\cdots,l$）。作为零次近似，$\varphi_\alpha^{(0)}(x)$（$\alpha=1,\cdots,l$）可以取满足条件

$$p_\alpha\leqslant\varphi_\alpha^{(0)}(x)\leqslant q_\alpha\quad(\alpha=1,\cdots,l)$$

的任意连续函数；一般就取 $\varphi_\alpha^{(0)}(x)=f_\alpha(x)$（$\alpha=1,\cdots,l$）。

**命题 (迭代序列的区间保持性)** @162

只要参数 $\lambda$ 的绝对值适当小，即满足不等式

$$|\lambda|\leqslant\min\left(\frac{m_1^{(\alpha)}-p_\alpha}{M_\alpha(b-a)},\ \frac{q_\alpha-m_2^{(\alpha)}}{M_\alpha(b-a)}\right),$$

则对所有的正整数 $n$，恒有

$$p_\alpha\leqslant\varphi_\alpha^{(n)}(x)\leqslant q_\alpha\quad(\alpha=1,\cdots,l).$$

这样就保证了由迭代公式 (6.11) 逐次构造函数 $\varphi_\alpha^{(n)}(x)$（$\alpha=1,\cdots,l$）是可行的。

**命题 (方程组迭代增量的估计)** @162

利用 $F_\alpha$ 满足 Lipschitz 条件的假设，有不等式

$$|\varphi_\alpha^{(n)}(x)-\varphi_\alpha^{(n-1)}(x)|\leqslant K|\lambda|\int_a^b\sum_{j=1}^l|\varphi_j^{(n-1)}(y)-\varphi_j^{(n-2)}(y)|\,\mathrm{d}y.$$

**命题 (条件 (6.12) 下的收敛性)** @163

当

$$|\lambda|<\frac{1}{Kl(b-a)} \tag{6.12}$$

时，函数序列 $\{\varphi_\alpha^{(n)}(x)\}$（$\alpha=1,\cdots,l$）都是绝对收敛和一致收敛的，极限函数 $\varphi_\alpha(x)$（$\alpha=1,\cdots,l$）就是原先方程组 (6.10) 的解。

**命题 (条件 (6.12) 下解的唯一性)** @163

在条件 (6.12) 下，积分方程组 (6.10) 的解是唯一的。

**命题 (方程组的小参数存在唯一性)** @163

对非线性积分方程组 (6.10)，在上面所述的假设下，如果 $\lambda$ 的绝对值适当小，满足

$$|\lambda|<\min\left(\frac{m_1^{(\alpha)}-p_\alpha}{M_\alpha(b-a)},\ \frac{q_\alpha-m_2^{(\alpha)}}{M_\alpha(b-a)},\ \frac{1}{Kl(b-a)}\right),$$

则 (6.10) 就有唯一的解，它可按迭代公式 (6.11) 得出。

### 6.3 非线性 Volterra 型积分方程（p163–168）

#### 3 非线性 Volterra 型积分方程 @163

**定义 (非线性 Volterra 型第二种积分方程)** @163

考虑非线性 Volterra 型第二种积分方程

$$\varphi(x)=f(x)+\lambda\int_a^x F(x,y,\varphi(y))\,\mathrm{d}y, \tag{6.13}$$

其中函数 $f(x)$ 和 $F(x,y,u)$ 的假设条件同 §1 中的一样。

**构造 (逐次逼近格式)** @163

按照下面的迭代公式来构造函数序列 $\{\varphi_n(x)\}$：

$$\varphi_0(x)=f(x),\qquad \varphi_n(x)=f(x)+\lambda\int_a^x F(x,y,\varphi_{n-1}(y))\,\mathrm{d}y. \tag{6.14}$$

**命题 (迭代序列的区间保持性)** @163

当参数 $\lambda$ 适合条件

$$|\lambda|\leqslant\min\left(\frac{m_1-p}{M(b-a)},\ \frac{q-m_2}{M(b-a)}\right) \tag{6.15}$$

时，对一切自然数 $n$，$\varphi_n(x)$ 均满足不等式

$$p\leqslant\varphi_n(x)\leqslant q.$$

因此就保证了，按迭代公式 (6.14) 逐次确定出函数 $\varphi_n(x)$ 是可行的。

**命题 (迭代增量的阶乘估计)** @164

对任意正整数 $j$，有如下估计式：

$$|\varphi_j(x)-\varphi_{j-1}(x)|\leqslant M|\lambda|^jK^{j-1}\frac{(x-a)^j}{j!}.$$

**命题 (对任意参数 λ 的收敛性)** @164

对于任意参数 $\lambda$，级数

$$\varphi_0(x)+\sum_{j=1}^{\infty}[\varphi_j(x)-\varphi_{j-1}(x)]$$

在区间 $[a,b]$ 上绝对收敛和一致收敛，其和 $\varphi(x)$ 就是原先积分方程 (6.13) 的解。

**命题 (解的唯一性与小参数存在唯一性)** @164

积分方程 (6.13) 的解是唯一的。当参数 $\lambda$ 满足条件 (6.15) 时，非线性 Volterra 积分方程 (6.13) 存在着唯一的解，它可利用逐次迭代公式 (6.14) 而得到。

**命题 (零次近似的推广)** @164

零次近似 $\varphi_0(x)$ 可取满足条件 $p\leqslant\varphi_0(x)\leqslant q$ 的任意连续函数，上述结论依然成立。

**例 2 (Volterra 方程的近似解)** @164

求方程

$$\varphi(x)=x+\lambda\int_0^x\{1+x[\varphi(y)]^2\}\,\mathrm{d}y$$

的近似解。取零次近似 $\varphi_0(x)=x$，得

$$\varphi_1(x)=x+\lambda\int_0^x(1+xy^2)\,\mathrm{d}y=(1+\lambda)x+\frac{\lambda}{3}x^4,$$

$$\varphi_2(x)=x+\lambda\int_0^x\{1+x[(1+\lambda)y+\tfrac{\lambda}{3}y^4]^2\}\,\mathrm{d}y=(1+\lambda)x+\frac{\lambda}{3}(1+\lambda)^2x^4+\frac{\lambda^2}{9}(1+\lambda)x^7+\frac{\lambda^3}{81}x^{10},$$

等等。

**例 3 (积分方程的精确解)** @165

求解积分方程

$$\varphi(x)=\lambda\int_0^x\{1+[\varphi(y)]^2\}\,\mathrm{d}y.$$

取零次近似 $\varphi_0(x)=0$，逐次逼近得

$$\varphi_1(x)=\lambda x,\qquad \varphi_2(x)=\lambda x+\frac{\lambda^3}{3}x^3,\qquad \varphi_3(x)=\lambda x+\frac{\lambda^3}{3}x^3+\frac{2}{3\cdot5}(\lambda x)^5+\frac{1}{7\cdot9}(\lambda x)^7,$$

依次类推。该积分方程的解为

$$\varphi(x)=\operatorname{tg}\lambda x.$$

**定义 (非线性 Volterra 型第一种积分方程)** @166

再考虑非线性 Volterra 型第一种积分方程

$$\int_a^x F(x,y,\varphi(y))\,\mathrm{d}y=f(x), \tag{6.16}$$

其中 $\varphi(x)$ 是 $x\in[a,b]$ 的未知函数，而 $f(x)$ 和 $F(x,y,u)$ 是其变元的已知函数。

**命题 (可解的必要条件与光滑性假设)** @166

显然，要使积分方程 (6.16) 有解，必须

$$f(a)=0. \tag{6.17}$$

下面恒假定这条件满足。假设 $f(x)$ 和 $F(x,y,u)$ 是变量 $a\leqslant x,y\leqslant b$、$p\leqslant u\leqslant q$ 的已知连续函数，它们分别具有连续的一阶导数和一阶偏导数，这里 $p$ 和 $q$ 是给定的常数。为使 (6.16) 确实是关于 $\varphi(x)$ 的积分方程，假设

$$F'_u(x,y,u)\neq0.$$

**命题 (等价方程 (6.18))** @166

对积分方程 (6.16) 两边关于 $x$ 求导，就得出满足方程 (6.16) 的函数 $\varphi(x)$ 也满足

$$F(x,x,\varphi(x))+\int_a^x F'_x(x,y,\varphi(y))\,\mathrm{d}y=f'(x). \tag{6.18}$$

反之，由条件 (6.17)，也容易知道满足方程 (6.18) 的函数 $\varphi(x)$ 也必满足原先的积分方程 (6.16)。这样，在条件 (6.17) 下，积分方程 (6.16) 和方程 (6.18) 两者是等价的。

**命题 (二阶微分积分方程 (6.19))** @166

再进一步假设函数 $f(x)$ 和 $F(x,y,u)$ 关于变量 $x$ 有二阶连续导数和偏导数，则满足方程 (6.18) 的函数 $\varphi(x)$ 和它的导数 $\varphi'(x)$ 也满足下面的非线性微分积分方程

$$2F'_x(x,x,\varphi(x))+F'_y(x,x,\varphi(x))+F'_u(x,x,\varphi(x))\varphi'(x)+\int_a^x F''_{xx}(x,y,\varphi(y))\,\mathrm{d}y=f''(x). \tag{6.19}$$

**命题 (根条件与一阶方程 (6.21))** @166

由于假设 $F'_u(x,y,u)\neq0$（$a\leqslant x,y\leqslant b$，$p\leqslant u\leqslant q$），而且方程

$$F(a,a,u_0)=f'(a) \tag{6.20}$$

至少有一个根 $u_0$，$p\leqslant u_0\leqslant q$，于是非线性微分积分方程 (6.19) 可写为

$$\varphi'(x)=\frac{f''(x)-2F'_x(x,x,\varphi(x))-F'_y(x,x,\varphi(x))}{F'_u(x,x,\varphi(x))}-\int_a^x\frac{F''_{xx}(x,y,\varphi(y))}{F'_u(x,x,\varphi(x))}\,\mathrm{d}y. \tag{6.21}$$

**命题 (等价的第二种 Volterra 方程 (6.22))** @167

对 (6.21) 的两端积分，并记 $\varphi(a)=u_0$，就得出满足积分方程 (6.18) 的函数 $\varphi(x)$ 也满足积分方程

$$\varphi(x)=u_0+\int_a^x\frac{f''(t)-2F'_x(t,t,\varphi(t))-F'_y(t,t,\varphi(t))}{F'_u(t,t,\varphi(t))}\,\mathrm{d}t-\int_a^x\int_a^t\frac{F''_{xx}(t,y,\varphi(y))}{F'_u(t,t,\varphi(t))}\,\mathrm{d}y\,\mathrm{d}t. \tag{6.22}$$

反之，若有函数 $\varphi(x)$ 满足方程 (6.22)，则显然 $\varphi(a)=u_0$，再对它两端关于 $x$ 求导，即得 (6.21)；方程 (6.21) 也即方程 (6.19)，而由 (6.19) 利用条件 (6.20) 和 (6.17)（原书此处误印作 (6.7)）可推得 (6.16)。这样一来，满足非线性积分方程 (6.22) 的函数 $\varphi(x)$ 最后终于满足原先的积分方程 (6.16)。

**命题 (第一种方程化为第二种方程的总结与唯一性)** @167

在一定的假设条件下，关于非线性 Volterra 型第一种积分方程 (6.16) 的求解可化为与其等价的非线性 Volterra 型第二种积分方程 (6.22) 的求解。如果再假设函数 $F(x,y,u)$ 的一阶偏导数和关于 $x$ 的二阶偏导数对变量 $u$ 满足 Lipschitz 条件，则对积分方程 (6.22) 就可应用逐次逼近法求解。当然，由于积分方程 (6.22) 中既有单积分，又有重积分，用逐次逼近法求解的论述过程同本节开头所讲的稍有些不同，但没有实质性的差异。此外，对应于根 $u_0$，如果量 $x-a$ 适当小，积分方程 (6.22) 的解是唯一的；按上所述，这个唯一的解当然也是原先积分方程 (6.16) 的唯一解。

**注 (非线性积分微分方程)** @167

利用上面关于方程 (6.16) 的求解方法，也可以仿此讨论形如

$$\int_a^x F(x,y,\varphi(y),\varphi'(y))\,\mathrm{d}y=f(x)$$

的非线性积分微分方程的求解。

**注 (推广到 Volterra 积分方程组)** @168

前面的一系列结果可以不难推广到非线性 Volterra 积分方程组的情形。

### 6.4 Hammerstein 型非线性积分方程（p168–168）

#### 4 Hammerstein 型非线性积分方程 @168

**定义 (Hammerstein 型积分方程)** @168

在不少重要的数学物理问题中所遇到的非线性 Fredholm 积分方程是如下特殊形式的方程：

$$\varphi(x)=f(x)+\lambda\int_a^b K(x,y)F(y,\varphi(y))\,\mathrm{d}y,$$

其中 $\varphi(x)$ 是未知函数，$f(x)$、$K(x,y)$、$F(y,u)$ 都是其变元的已知函数。这种类型的方程称为 **Hammerstein 型积分方程**。

### 6.5 解非线性积分方程的参数嵌入方法（p168–176）

#### 5 解非线性积分方程的参数嵌入方法 @168

**构造 (解对参数的依赖与方程 (6.23))** @169

考虑非线性 Fredholm 型第二种积分方程 (6.1)，其中参数 $\lambda$ 适当小，$\varphi(x)$ 是 $x\in[a,b]$ 的未知函数，$f(x)$ 是定义在 $[a,b]$ 上的已知函数，而 $F(x,y,u)$ 是其所有变元的适当光滑的已知函数。按 §1 中所述，积分方程 (6.1) 的解是唯一存在的，它可由逐次逼近法构作出来；以下总认为函数 $F(x,y,u)$ 满足论证过程中所需要的光滑性条件，使积分号下求微商、求积、交换积分次序等一系列运算能够顺利进行。

为明确积分方程 (6.1) 的解对参数 $\lambda$ 的依赖性，我们把解记为 $\varphi(x;\lambda)$，于是积分方程 (6.1) 可以写为

$$\varphi(x;\lambda)=f(x)+\lambda\int_a^b F(x,y,\varphi(y;\lambda))\,\mathrm{d}y. \tag{6.23}$$

**命题 (线性 Fredholm 方程 (6.24))** @169

设方程 (6.23) 有解 $\varphi(x;\lambda)$，对上式两端关于参数 $\lambda$ 求导（右上角的撇号表示求导），得到等式

$$\varphi'_\lambda(x;\lambda)=\int_a^b F(x,y,\varphi(y;\lambda))\,\mathrm{d}y+\lambda\int_a^b F'_u(x,y,\varphi(y;\lambda))\varphi'_\lambda(y;\lambda)\,\mathrm{d}y.$$

记

$$M(x;\lambda)=\int_a^b F(x,y,\varphi(y;\lambda))\,\mathrm{d}y,$$

于是上面的等式可写为

$$\varphi'_\lambda(x;\lambda)=M(x;\lambda)+\lambda\int_a^b F'_u(x,y,\varphi(y;\lambda))\varphi'_\lambda(y;\lambda)\,\mathrm{d}y. \tag{6.24}$$

**构造 (用解核表示导数 φ′_λ 的公式)** @170

把等式 (6.24) 看作是关于函数 $\varphi'_\lambda(x;\lambda)$ 的线性 Fredholm 积分方程，它的核是 $F'_u(x,y,\varphi(y;\lambda))$。以 $\Gamma(x,y;\lambda)$ 表示对应于核 $F'_u(x,y,\varphi(y;\lambda))$ 的解核，于是线性积分方程 (6.24) 的解可表为

$$\varphi'_\lambda(x;\lambda)=M(x;\lambda)+\lambda\int_a^b\Gamma(x,t;\lambda)M(t;\lambda)\,\mathrm{d}t. \tag{6.25}$$

**命题 (初始条件 (6.26))** @170

当 $\lambda=0$ 时，有

$$\varphi(x;0)=f(x). \tag{6.26}$$

**命题 (解核的积分关系 (6.27))** @170

由第二章的论述可知，线性 Fredholm 积分方程 (6.24) 的核 $F'_u(x,y,\varphi(y;\lambda))$ 和解核 $\Gamma(x,y;\lambda)$ 之间满足如下积分关系式：

$$\Gamma(x,y;\lambda)=F'_u(x,y,\varphi(y;\lambda))+\lambda\int_a^b F'_u(x,t,\varphi(t;\lambda))\Gamma(t,y;\lambda)\,\mathrm{d}t. \tag{6.27}$$

**命题 (解核导数的积分方程 (6.28))** @170

对 (6.27) 两端关于 $\lambda$ 求导，得到

$$\Gamma'_\lambda(x,y;\lambda)=\frac{\partial}{\partial\lambda}\big[F'_u(x,y,\varphi(y;\lambda))\big]+\int_a^b F'_u(x,t,\varphi(t;\lambda))\Gamma(t,y;\lambda)\,\mathrm{d}t+\lambda\int_a^b\frac{\partial}{\partial\lambda}\big[F'_u(x,t,\varphi(t;\lambda))\big]\Gamma(t,y;\lambda)\,\mathrm{d}t+\lambda\int_a^b F'_u(x,t,\varphi(t;\lambda))\Gamma'_\lambda(t,y;\lambda)\,\mathrm{d}t. \tag{6.28}$$

记

$$N(x,y;\lambda)=\frac{\partial}{\partial\lambda}\big[F'_u(x,y,\varphi(y;\lambda))\big]+\int_a^b F'_u(x,t,\varphi(t;\lambda))\Gamma(t,y;\lambda)\,\mathrm{d}t+\lambda\int_a^b\frac{\partial}{\partial\lambda}\big[F'_u(x,t,\varphi(t;\lambda))\big]\Gamma(t,y;\lambda)\,\mathrm{d}t.$$

**命题 (解核导数方程 (6.29))** @171

于是，上面的关系式 (6.28) 可写为

$$\Gamma'_\lambda(x,y;\lambda)=N(x,y;\lambda)+\lambda\int_a^b F'_u(x,t,\varphi(t;\lambda))\Gamma'_\lambda(t,y;\lambda)\,\mathrm{d}t. \tag{6.29}$$

**构造 (解核导数的解核表示 (6.30))** @171

把 (6.29) 也看成是关于 $\Gamma'_\lambda(x,y;\lambda)$ 的线性 Fredholm 积分方程，它的核也是 $F'_u(x,y,\varphi(y;\lambda))$，于是方程 (6.29) 的解可写为

$$\Gamma'_\lambda(x,y;\lambda)=N(x,y;\lambda)+\lambda\int_a^b\Gamma(x,t;\lambda)N(t,y;\lambda)\,\mathrm{d}t, \tag{6.30}$$

其中 $\Gamma(x,t;\lambda)$ 就是对应于核 $F'_u(x,t,\varphi(t;\lambda))$ 的解核。

**命题 (解核的初始条件 (6.31))** @171

此外，由关系式 (6.27)，显然有 $\Gamma(x,y;0)=F'_u(x,y,\varphi(y;0))$；注意到 (6.26)，就有

$$\Gamma(x,y;0)=F'_u(x,y,f(y)). \tag{6.31}$$

**命题 (参数嵌入：Cauchy 问题的等价性)** @171

从非线性积分方程 (6.23) 出发，通过求导与线性积分方程的求解公式，就导致关于函数 $\varphi(x;\lambda)$ 和 $\Gamma(x,y;\lambda)$ 的微分积分方程组 (6.25) 与 (6.30) 满足初始条件 (6.26) 与 (6.31) 的 Cauchy 问题。由于方程组 (6.25) 与 (6.30) 的右端都包含有 $\varphi(x;\lambda)$ 和 $\Gamma(x,y;\lambda)$，所以它们是非线性耦合微分积分方程组。

反之，如果上述非线性耦合微分积分方程组 (6.25) 与 (6.30) 带有初始条件 (6.26) 与 (6.31) 的 Cauchy 问题有唯一的解 $\varphi(x;\lambda)$、$\Gamma(x,y;\lambda)$，则函数 $\varphi(x;\lambda)$ 就是原先非线性 Fredholm 积分方程 (6.23)（原书此处误印作 (6.25)）的解。

综上所述，为解非线性 Fredholm 积分方程 (6.23)，可以化为解非线性耦合微分积分方程组 (6.25) 与 (6.30) 带有初始条件 (6.26) 与 (6.31) 的 Cauchy 问题；只要后者有唯一解，两者是等价的。

**构造 (等价的非线性 Volterra 积分方程组 (6.37)–(6.38))** @174

非线性耦合微分积分方程组 (6.25) 与 (6.30) 在初始条件 (6.26) 与 (6.31) 下的 Cauchy 问题的求解又等价于非线性 Volterra 型积分方程组

$$\varphi(x;\lambda)=f(x)+\int_0^\lambda M(x;\mu)\,\mathrm{d}\mu+\int_0^\lambda\left[\int_a^b\mu\Gamma(x,t;\mu)M(t,\mu)\,\mathrm{d}t\right]\mathrm{d}\mu, \tag{6.37}$$

$$\Gamma(x,y;\lambda)=F'_u(x,y,f(y))+\int_0^\lambda N(x,y;\mu)\,\mathrm{d}\mu+\int_0^\lambda\left[\int_a^b\mu\Gamma(x,t;\mu)N(t,y;\mu)\,\mathrm{d}t\right]\mathrm{d}\mu \tag{6.38}$$

的求解。

**构造 (代入 M,N 后的 Volterra 方程组 (6.39)–(6.40))** @175

若把 $M(x,\mu)$ 和 $N(t,y;\mu)$ 的具体表达式代入，整理一下，方程组 (6.37)、(6.38) 就可写为

$$\varphi(x;\lambda)=f(x)+\int_0^\lambda\int_a^b F(x,y,\varphi(y;\mu))\,\mathrm{d}y\,\mathrm{d}\mu+\int_0^\lambda\int_a^b\int_a^b\mu\Gamma(x,t;\mu)F(t,y,\varphi(y;\mu))\,\mathrm{d}y\,\mathrm{d}t\,\mathrm{d}\mu, \tag{6.39}$$

$$\Gamma(x,y;\lambda)=F'_u(x,y,\varphi(y;\lambda))+\int_0^\lambda\int_a^b F'_u(x,t,\varphi(t;\mu))\Gamma(t,y;\mu)\,\mathrm{d}t\,\mathrm{d}\mu+\int_0^\lambda\int_a^b\mu\frac{\partial}{\partial\mu}\big[F'_u(x,t,\varphi(t;\mu))\big]\Gamma(t,y;\mu)\,\mathrm{d}t\,\mathrm{d}\mu+\int_0^\lambda\int_a^b\mu\Gamma(x,t;\mu)\frac{\partial}{\partial\mu}\big[F'_u(t,y,\varphi(y;\mu))\big]\,\mathrm{d}t\,\mathrm{d}\mu+\int_0^\lambda\int_a^b\int_a^b\mu\Gamma(x,t;\mu)F'_u(t,\xi,\varphi(\xi;\mu))\Gamma(\xi,y;\mu)\,\mathrm{d}\xi\,\mathrm{d}t\,\mathrm{d}\mu+\int_0^\lambda\int_a^b\int_a^b\mu^2\Gamma(x,t;\mu)\frac{\partial}{\partial\mu}\big[F'_u(t,\xi,\varphi(\xi;\mu))\big]\Gamma(\xi,y;\mu)\,\mathrm{d}\xi\,\mathrm{d}t\,\mathrm{d}\mu. \tag{6.40}$$

（原书 (6.40) 中含 $\mu\Gamma(x,t;\mu)F''_u(t,\xi,\varphi(\xi;\mu))$ 的一项把 $F'_u$ 印作 $F''_u$，这里按 (6.38) 中的 $N$ 订正。）

**命题 (光滑性条件与 Volterra 方程组的唯一可解性)** @175

由上述 (6.39) 与 (6.40) 式，就可建立为使非线性耦合微分积分方程组 (6.25) 与 (6.30) 在初始条件 (6.26) 与 (6.31) 下的 Cauchy 问题存在着唯一解的某些充分条件，这些条件实际上就是对非线性 Fredholm 积分方程 (6.23) 中的函数 $F(x,y,u)$ 加上若干光滑性条件。在这些条件下，就可证明非线性 Volterra 型积分方程组 (6.39)、(6.40) 当 $\lambda$ 适当小时，存在着唯一的解。至于 $F(x,y,u)$ 的光滑性条件的具体形式，这里就不讨论了。

**注 (参数嵌入方法的优点)** @175

乍看起来，研究非线性耦合微分积分方程组 (6.25)、(6.30) 在初始条件 (6.26)、(6.31) 下的求解似乎比非线性 Fredholm 积分方程 (6.23) 的求解复杂得多，但是，前者在求数值解时比后者方便，这正是本节所述的参数嵌入方法的优点。

**例 4 (参数嵌入方法求非线性积分方程的解)** @175

求非线性积分方程

$$\varphi(x;\lambda)=1+\lambda\int_0^1\left\{xy[\varphi(y;\lambda)]^2-\frac{x}{2}\right\}\mathrm{d}y$$

的解。容易验证，这方程的真正解是 $\varphi=1$。对于 $\lambda=0.1$，用 Euler 方法解相应的非线性初值问题，计算得到的解其精确性在 $1\%$ 之内。

### 第6章 习题（p253–255）

**习题 1 (解非线性积分方程)** @253

解非线性积分方程

$$\varphi(x)=\int_0^x \frac{1+y^2}{1+[\varphi(y)]^2}\,\mathrm{d}y.$$

**习题 2 (说明方程只有零解)** @254

应用逐次逼近法说明积分方程

$$\varphi(x)=\int_0^x \frac{y\varphi(y)}{[\varphi(y)]^2+1}\,\mathrm{d}y$$

只有零解.

**习题 3 (求二次近似解)** @254

求下列各积分方程的二次近似解：

1)

$$\varphi(x)=\int_0^1 (x+y)^2[\varphi(y)]^2\,\mathrm{d}y;$$

2)

$$\varphi(x)=x+\lambda\int_0^x [1+x\varphi(y)]^2\,\mathrm{d}y.$$

**习题 4 (求形如给定多项式的解)** @254

求积分方程

$$\varphi(x)=\cos\pi x\int_0^1 [\varphi(y)]^2\,\mathrm{d}y\quad (0\leqslant x\leqslant 1)$$

的形如 $a+bx^2$ 的近似解.

**习题 5 (求另一形如多项式的解)** @254

求积分方程

$$\varphi(x)=\sin\pi x\int_0^1 [\varphi(y)]^2\,\mathrm{d}y\quad (0\leqslant x\leqslant 1)$$

的形如 $ax+bx^2$ 的近似解.

**习题 6 (讨论可解性并求近似解)** @254

讨论非线性积分方程

$$\varphi(x)=1+\lambda\int_0^x \left\{[\varphi(y)]^{\frac{1}{3}}+y\right\}\mathrm{d}y\quad (0\leqslant x,\ y\leqslant 1)$$

的可解性，并求其三次近似解.

**习题 7 (讨论非线性方程组求解)** @254

利用把非线性 Fredholm 积分方程化为等价的非线性微分积分方程组的初值问题的方法，讨论非线性 Fredholm 积分方程组

$$\varphi(x)=\lambda\int_a^b \Phi(x,y,\varphi(y))\,\mathrm{d}y$$

的求解，这里 $\varphi(x)$ 是确定在区间 $a\leqslant x\leqslant b$ 上的 $l$ 维未知向量，参数 $|\lambda|$ 适当小，$\Phi=(\Phi_1,\cdots,\Phi_l)$，其每个分量 $\Phi_i(x,y,\varphi_1(y),\cdots,\varphi_l(y))$ 是其所有变元的已知函数.

**习题 8 (推广非线性初值问题方法)** @254

把化非线性 Fredholm 积分方程 $\varphi(x)=\lambda\int_a^b \Phi(x,y,\varphi(y))\,\mathrm{d}y$ 为等价的非线性微分积分方程组的初值问题的方法，推广到下列更一般形式的积分方程

$$F(\varphi(x),x,\lambda)=\lambda\int_a^b k(x,y,\varphi(y))\,\mathrm{d}y,$$

其中 $F(u,x,\lambda)$ 和 $k(x,y,u)$ 都是其变元的已知函数，且假设 $F'_u\neq 0$.

**习题 9 (研究非线性方程组求解)** @254

利用上两题所述方法，研究非线性 Fredholm 积分方程组

$$\Psi(x,\varphi(x),\lambda)=\lambda\int_a^b \Phi(x,y,\varphi(y))\,\mathrm{d}y$$

的求解，其中参数 $\lambda$，向量 $\varphi(x)$ 和向量 $\Phi(x,y,\varphi(y))$ 如第 7 题所述，而 $\Psi=(\Psi_1,\cdots,\Psi_l)$ 中的每个分量 $\Psi_i(x,\varphi_1(x),\cdots,\varphi_l(x),\lambda)$ 都是其所有变元的已知函数，且假设矩阵

$$\left(\frac{\partial\Psi_i}{\partial\varphi_n}\right)_{l\times l}$$

满秩.

## 第7章 应用

### 7.1 位势（p177–195）

#### 1 位势 @177

**定义 (点电荷的电位)** @178

在空间点 $M_0(\xi,\eta,\zeta)$ 放置电荷 $q_0$，则在点 $M(x,y,z)$ 产生的静电场强度为

$$\boldsymbol E(M)=q_0\frac{\boldsymbol r}{r^3},\qquad \boldsymbol r=\overrightarrow{M_0M},\quad r=r_{MM_0}=\sqrt{(\xi-x)^2+(\eta-y)^2+(\zeta-z)^2},$$

其中已选取单位制使比例常数 $K=1$。它的分量是

$$E_x=E\cos\alpha=\frac{q_0}{r^3}(x-\xi),\qquad E_y=E\cos\beta=\frac{q_0}{r^3}(y-\eta),\qquad E_z=E\cos\gamma=\frac{q_0}{r^3}(z-\zeta), \tag{7.1}$$

其中 $\cos\alpha,\cos\beta,\cos\gamma$ 是向量 $\boldsymbol E$ 的方向余弦，$E$ 是 $\boldsymbol E$ 的模。函数

$$u(M)=\frac{q_0}{r_{MM_0}}$$

分别关于 $x,y,z$ 的偏导数的反号给出 $E_x,E_y,E_z$，即 $E_x=-\partial u/\partial x$、$E_y=-\partial u/\partial y$、$E_z=-\partial u/\partial z$；$u(M)$ 称为该静电场的**电位**。

**定义 (体位移势)** @178

若电荷以体密度 $\rho(P)$ 分布在某个体 $\Omega$ 内，则在 $\Omega$ 外一点 $M$ 的电位是

$$u(M)=\iiint_\Omega \frac{\rho(P)}{r_{MP}}\,\mathrm{d}\Omega_P, \tag{7.2}$$

其中 $r_{MP}$ 是点 $M$ 和点 $P$ 之间的距离，$\mathrm{d}\Omega_P$ 是体积元素。积分 (7.2) 称为**体位移势**。

**定义 (单层位势)** @179

若电荷以面密度 $\omega(P)$ 分布在某个曲面 $S$ 上，则在曲面外一点 $M$ 的电位为

$$u(M)=\iint_S \frac{\omega(P)}{r_{MP}}\,\mathrm{d}S_P, \tag{7.3}$$

其中 $\mathrm{d}S_P$ 表示面积元素。积分 (7.3) 称为**单层位势**。

**定义 (偶极势)** @179

设两个电荷 $-q$ 和 $+q$ 分别放置在点 $P_1$ 和点 $P_2$ 处，构成一偶极子。从 $-q$ 到 $+q$ 的向量记为 $\boldsymbol l$，$\boldsymbol l$ 轴叫做偶极子轴。设 $P_1$ 与 $P_2$ 间的距离为 $\Delta l$，记 $N=q\Delta l$，称为偶极矩。若 $r_1,r_2$ 分别是 $P_1,P_2$ 到任一点 $M$ 的距离，则偶极子在 $M$ 点的电位为

$$u(M)=\frac{q}{r_2}-\frac{q}{r_1}=\frac{N}{\Delta l}\left(\frac{1}{r_2}-\frac{1}{r_1}\right).$$

当 $\Delta l$ 很小时，用微商代替差商，得到

$$u(M)=N\frac{\partial}{\partial l}\left(\frac{1}{r}\right), \qquad \frac{\partial}{\partial l}\left(\frac{1}{r}\right)=\frac{1}{r^2}\cos(\boldsymbol r_{PM},\boldsymbol l),$$

其中 $r$ 是点 $P_1$ 与 $P_2$ 间某点 $P$ 到 $M$ 的距离，微商沿 $\boldsymbol l$ 轴方向进行。因此偶极势可写成

$$u(M)=N\frac{\cos(\boldsymbol r_{PM},\boldsymbol l)}{r^2}.$$

**定义 (双层位势)** @179

设两个十分邻近的曲面 $S$ 和 $S'$ 沿公共法线方向的距离为 $\delta$（$\delta>0$）且很小。假定在 $S'$ 上各点分布着与 $S$ 上对应点电量相等、符号相反的电荷，用 $\boldsymbol n$ 表示两曲面的公共法线，其方向由负电荷指向正电荷。由于 $\delta$ 很小，把 $S$ 与 $S'$ 视为相重合，得到一个两侧分布着符号相反电荷的双层曲面。设 $\nu(P)$ 是此双层曲面上偶极矩的面密度，则它所产生的电位是

$$u(M)=\iint_S \nu(P)\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2}\,\mathrm{d}S_P. \tag{7.4}$$

积分 (7.4) 称为**双层位势**。单层位势和双层位势统称面位势，连同体位移势又统称 **Newton 位势**，或简称位势。

**定理 7.1** @180

若密度函数 $\omega(P)$ 和 $\nu(P)$ 都是曲面 $S$ 上的点的连续函数，则单层位势 (7.3) 和双层位势 (7.4) 当点 $M$ 不在曲面 $S$ 上时处处是调和函数。

**命题 (Green 积分表示)** @180

设 $S$ 是分块光滑闭曲面，它所围的内部有界区域记为 $D^+$，外部无界区域记为 $D^-$。对于每个在 $D^+\cup S$ 上连续可微、在 $D^+$ 内有二阶连续偏导数的函数 $u$，在 $D^+$ 内成立

$$\begin{aligned} u(M)={}&-\frac{1}{4\pi}\iiint_{D^+}\frac{\Delta u}{r_{PM}}\,\mathrm{d}\Omega_P +\frac{1}{4\pi}\iint_S \frac{1}{r_{PM}}\frac{\partial u}{\partial n}\,\mathrm{d}S_P\\ &-\frac{1}{4\pi}\iint_S u\frac{\partial}{\partial n}\left(\frac{1}{r_{PM}}\right)\mathrm{d}S_P, \end{aligned}\tag{7.5}$$

其中 $\boldsymbol n$ 是曲面 $S$ 的外法线，$r_{PM}$ 为点 $P$ 与点 $M$ 间的距离，$\Delta$ 是 Laplace 算子。因此 $u$ 可看作三个位势之和：密度为 $-\Delta u/(4\pi)$ 的体位移势，密度为 $\frac{1}{4\pi}\frac{\partial u}{\partial n}$ 的单层位势，以及密度为 $-\frac{1}{4\pi}u$ 的双层位势。

**命题 (调和函数的位势表示)** @181

在命题 (Green 积分表示) 的条件下，若 $u$ 是调和函数，即 $\Delta u=0$，则有

$$u(M)=\frac{1}{4\pi}\iint_S \frac{1}{r_{PM}}\frac{\partial u}{\partial n}\,\mathrm{d}S_P-\frac{1}{4\pi}\iint_S u\frac{\partial}{\partial n}\left(\frac{1}{r_{PM}}\right)\mathrm{d}S_P.$$

也就是说，区域 $D^+$ 内任何一个在 $D^+\cup S$ 上连续可微的调和函数，总可表示为单层位势和双层位势之和。

**定义 7.1 (广义曲面积分的一致收敛)** @182

设函数 $F(M,P)$ 当点 $P$ 在某个有界曲面 $\Sigma$ 上变动、而 $M\neq P$ 时是其所有变元的连续函数，记积分

$$\iint_\Sigma F(M,P)\,\mathrm{d}S_P. \tag{7.6}$$

当点 $M\notin\Sigma$ 时它是点 $M$ 的连续函数；若当 $M$ 重合于 $P$ 时 $F(M,P)$ 成为无穷大，则当 $M\in\Sigma$ 时积分 (7.6) 是一个广义曲面积分。设 $M_0$ 是曲面 $\Sigma$ 上的一点，若对于任意给定的 $\varepsilon>0$，可找到点 $M_0$ 的一个邻域 $V$ 和 $\Sigma$ 上含有点 $M_0$ 的一小块曲面 $\Sigma_\delta$，使得对于 $V$ 内的任一点 $M$，积分 $\iint_{\Sigma_\delta} F(M,P)\,\mathrm{d}S_P$ 存在，且

$$\left|\iint_{\Sigma_\delta}F(M,P)\,\mathrm{d}S_P\right|<\varepsilon, \tag{7.7}$$

则称积分 (7.6) 在曲面 $\Sigma$ 上的点 $M_0$ 处是**一致收敛的**。

**引理 7.1 (一致收敛蕴含局部连续)** @182

设积分 (7.6) 在曲面 $\Sigma$ 上某点 $M_0$ 处一致收敛，则对于位于 $\Sigma$ 上而与 $M_0$ 点充分接近的一切点 $M$，积分 (7.6) 收敛；因此，这个积分在 $M_0$ 点的某个充分小的邻域内所确定的函数

$$\mu(M)=\iint_\Sigma F(M,P)\,\mathrm{d}S_P$$

在 $M_0$ 点是连续的。

**引理 7.2 (幂次型奇性的一致收敛判据)** @183

设 $\Sigma$ 是有界的光滑曲面，函数 $F(M,P)$ 当点 $M$ 不重合于点 $P$ 时是其所有变元的连续函数。若对于 $\Sigma$ 上的一点 $M_0$，在 $\Sigma$ 上存在着含有点 $M_0$ 在内的一小块曲面 $\Sigma_\delta$，使得对这块小曲面上的任一点 $P$，有

$$|F(M_0,P)|\leqslant \frac{C}{r_{M_0P}^{2-\delta}}\qquad (0<\delta\leqslant 1),$$

其中 $C$ 是正常数，则积分 (7.6) 在 $M_0$ 点收敛。又若对于点 $M_0$，可找到 $M_0$ 点的一个邻域 $V$ 以及 $\Sigma$ 上含有点 $M_0$ 在内的一小块曲面 $\Sigma_\delta$，使得对于任何点 $M\in V$ 和 $P\in\Sigma_\delta$，有

$$|F(M,P)|\leqslant \frac{C}{r_{MP}^{2-\delta}}, \tag{7.8}$$

其中 $C$ 是正常数，则积分 (7.6) 在点 $M_0$ 处一致收敛，因而由它确定的函数 $\mu(M)$ 在点 $M_0$ 是连续的。

**定理 7.2** @185

设曲面 $S$ 是光滑的有界曲面，若单层位势 (7.3) 中的密度函数 $\omega(P)$ 是 $S$ 上的连续函数，则当点 $M$ 位于曲面 $S$ 上时，积分 (7.3) 仍收敛，并且在 $S$ 上是连续的。因此单层位势对空间任意点 $M$ 都存在且连续，而在 $S$ 以外处处调和。

**定义 7.2 (立体角)** @185

设 $O$ 是空间某一点，$\Sigma$ 为一个有向曲面。按从 $O$ 点发出的向径方向将 $\Sigma$ 投影到以 $O$ 点为中心的单位球面 $K$ 上。以 $\mathrm{d}S_P$ 表示曲面 $\Sigma$ 在点 $P$ 处的面积元素，$\boldsymbol n_P$ 为曲面 $\Sigma$ 在 $P$ 点的正法向单位向量。如果 $\cos(\boldsymbol r_{OP},\boldsymbol n_P)$ 为正，规定 $\mathrm{d}S_P$ 在 $K$ 上的投影面积 $\mathrm{d}\sigma_P$ 取正值，否则为负，于是

$$\mathrm{d}\sigma_P=\frac{\cos(\boldsymbol r_{OP},\boldsymbol n_P)}{r_{OP}^2}\,\mathrm{d}S_P.$$

$\mathrm{d}\sigma_P$ 称为从点 $O$ 看曲面元素 $\mathrm{d}S_P$ 的**立体角**；$\mathrm{d}\sigma_P$ 的代数和称为从点 $O$ 看曲面 $\Sigma$ 的立体角，它可表为积分

$$\iint_\Sigma \frac{\cos(\boldsymbol r_{OP},\boldsymbol n_P)}{r_{OP}^2}\,\mathrm{d}S_P.$$

积分

$$\iint_\Sigma \left|\frac{\cos(\boldsymbol r_{OP},\boldsymbol n_P)}{r_{OP}^2}\right|\,\mathrm{d}S_P$$

称为从点 $O$ 看曲面 $\Sigma$ 的**绝对立体角**。

**命题 (闭曲面的立体角)** @186

对于闭曲面，从曲面内任一点看它的立体角为 $4\pi$，从曲面外任一点看它的立体角为 $0$，从曲面上任一点看它的立体角为 $2\pi$。对于任意曲面，从空间任一点看它的绝对立体角不一定有界。

**定义 7.3 (Ляпунов 曲面)** @186

满足下述三个条件的有界曲面 $\Sigma$ 称为 **Ляпунов 曲面**：

1) $\Sigma$ 是在每点有切平面的有向曲面，取定单位法向量 $\boldsymbol n$。设 $P_1,P_2$ 是曲面 $\Sigma$ 上任意两点，$\boldsymbol n_1$ 与 $\boldsymbol n_2$ 是这两点的单位法向量，以 $\gamma(P_1,P_2)=(\boldsymbol n_1,\boldsymbol n_2)$ 表示这两个向量所夹的锐角，则存在与点 $P_1,P_2$ 无关的两个正常数 $A$ 和 $\delta$（$\delta\leqslant 1$），使不等式

$$\gamma(P_1,P_2)\leqslant A r_{P_1P_2}^{\delta} \tag{7.9}$$

对于 $P_1,P_2$ 在曲面 $\Sigma$ 上的任意位置都成立，其中 $r_{P_1P_2}$ 表示点 $P_1,P_2$ 间的距离。

2) 对于曲面 $\Sigma$ 上每一点 $P_0$，都可作一个以 $P_0$ 点为中心、$d$ 为半径的球 $K_{P_0}$，$d$ 的大小与 $P_0$ 点的位置无关，使曲面 $\Sigma$ 在此球内的部分 $\Sigma_{P_0}$ 与任一同 $P_0$ 点法线平行的直线相交不多于一点。

3) 从空间任意点 $P_0$ 看曲面 $\Sigma$ 任一部分的绝对立体角 $B_{P_0}$ 都是有界的，即

$$B_{P_0}\leqslant k_0.$$

其中 $k_0$ 是正常数。

上述条件 2) 意味着：若取点 $P_0$ 为坐标原点、曲面 $\Sigma$ 在 $P_0$ 点的法线为 $z$ 轴，则 $\Sigma$ 在球内部分 $\Sigma_{P_0}$ 的曲面方程可用显式 $z=\varphi(x,y)$ 表示，其中 $\varphi(0,0)=0$，$\varphi'_x(0,0)=\varphi'_y(0,0)=0$；又由条件 1) 知法线方向沿曲面连续变化，因而 $\varphi(x,y)$ 具有连续的一阶偏导数。以后讨论面位势时均假设曲面 $S$ 是 Ляпунов 曲面。

**引理 7.3 (Ляпунов 曲面上的核估计)** @186

设 $S$ 是 Ляпунов 曲面，则对于它上面的任何两点 $P$ 和 $M$，有以下估计式：

$$\left|\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2}\right|\leqslant \frac{C}{r_{PM}^{2-\delta}}, \tag{7.10}$$

其中 $C$ 是一个与点无关的正常数，$\delta$ 是出现在 Ляпунов 曲面条件 1) 中的常数（$0<\delta\leqslant 1$）。

**定理 7.3** @189

若曲面 $S$ 为 Ляпунов 曲面，密度函数 $\nu(P)$ 在曲面 $S$ 上是连续的，则积分 (7.4) 当点 $M\in S$ 时仍是收敛的，即双层位势在曲面 $S$ 上仍然是有意义的。

**定理 7.4** @189

设 $S$ 为 Ляпунов 闭曲面，$D^+$ 表示 $S$ 内部所围的有界区域，$D^-$ 表示 $S$ 外部的无界区域。若双层位势 (7.4) 的密度函数 $\nu(P)$ 在曲面 $S$ 上是连续的，则积分 (7.4) 当点 $M$ 通过曲面 $S$ 时有第一类间断性。更确切地说，由式 (7.4) 所确定的函数 $u(M)$ 在曲面 $S$ 上是连续的，对于曲面 $S$ 上的任意点 $P_0$，有

$$\begin{aligned} u_I(P_0)&=\lim_{\substack{M\in D^+\\ M\to P_0\in S}}u(M)=u(P_0)-2\pi\nu(P_0),\\ u_E(P_0)&=\lim_{\substack{M\in D^-\\ M\to P_0\in S}}u(M)=u(P_0)+2\pi\nu(P_0), \end{aligned}\tag{7.12}$$

其中

$$u(P_0)=\iint_S \nu(P)\frac{\cos(\boldsymbol r_{PP_0},\boldsymbol n_P)}{r_{PP_0}^2}\,\mathrm{d}S_P.$$

**命题 (单位密度双层位势的取值)** @190

设 $S$ 为闭曲面，以 $u_1(M)$ 表示具有单位密度的双层位势

$$u_1(M)=\iint_S \frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2}\,\mathrm{d}S_P.$$

它等于从点 $M$ 看闭曲面 $S$ 的立体角的负值，并且

$$u_1(M)=\begin{cases} -4\pi, & M\in D^+,\\ -2\pi, & M\in S,\\ 0, & M\in D^-. \end{cases}\tag{7.13}$$

**命题 (双层位势的连续延拓)** @192

由定理 7.4，由式 (7.4) 确定的函数 $u(M)$ 在区域 $D^+$ 内连续，并能连续地延拓到边界曲面 $S$ 上；同样，这个函数 $u(M)$ 在区域 $D^-$ 中连续，也能连续地延拓到曲面 $S$ 上。

**命题 (双层位势在无穷远处的衰减)** @192

设闭曲面 $S$ 上的连续密度满足 $|\nu(P)|\leqslant A_0$，$A_0$ 是正常数。当点 $M$ 趋于无穷远时，双层位势 $u(M)$ 一致趋于零。更确切地说，取半径适当大的球 $K$，使其内部包含整个闭曲面 $S$，以 $R_0$ 表示球 $K$ 的球面与 $S$ 之间的最短距离，记 $S$ 的面积为 $|S|$，则对球 $K$ 外的任一点 $M$ 有

$$|u(M)|=\left|\iint_S \nu(P)\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2}\,\mathrm{d}S_P\right| <\frac{A_0}{R_0^2}|S|.$$

若 $O$ 是任意定点，则 $u(M)$ 当 $M$ 趋于无穷远时以与 $1/r_{OM}^2$ 同阶的速度趋于零。

**定义 (外法向导数与内法向导数)** @193

设点 $P_0\in S$，曲面 $S$ 在 $P_0$ 点的法线为 $n_{P_0}$，取正向 $\boldsymbol n_{P_0}$ 为指向 $D^+$ 外部的方向（即 $D^-$ 中的部分，记为 $n_{P_0}^+$）；以 $n_{P_0}^-$ 表示法线在区域 $D^+$ 中的部分。对于确定在 $P_0$ 点某个邻域内的函数 $F(M)$，定义

$$\frac{\partial F(P_0)}{\partial n_{P_0}^+} =\lim_{\substack{M'\in n_{P_0}^+\\ M'\to P_0\in S}}\frac{F(M')-F(P_0)}{r_{M'P_0}}, \qquad \frac{\partial F(P_0)}{\partial n_{P_0}^-} =\lim_{\substack{M''\in n_{P_0}^-\\ M''\to P_0\in S}}\frac{F(P_0)-F(M'')}{r_{P_0M''}},$$

（假设右端极限存在），分别称这两式为函数 $F(M)$ 在 $P_0$ 点的**外法向导数**和**内法向导数**。若对于点 $M\in n_{P_0}^+$，法向导数

$$\frac{\partial F(M)}{\partial n_{P_0}} =\lim_{\substack{M'\to M\\ M'\in n_{P_0}^+}}\frac{F(M')-F(M)}{r_{M'M}}$$

存在，且当点 $M$ 沿着 $n_{P_0}^+$ 趋向于点 $P_0\in S$ 时有极限，则 $\partial F(P_0)/\partial n_{P_0}^+$ 一定存在，且

$$\frac{\partial F(P_0)}{\partial n_{P_0}^+} =\lim_{\substack{M\in n_{P_0}^+\\ M\to P_0\in S}}\frac{\partial F(M)}{\partial n_{P_0}}.$$

类似地，

$$\frac{\partial F(P_0)}{\partial n_{P_0}^-} =\lim_{\substack{M\in n_{P_0}^-\\ M\to P_0\in S}}\frac{\partial F(M)}{\partial n_{P_0}}.$$

**定理 7.5** @193

若积分 (7.3) 中的密度函数 $\omega(P)$ 是曲面 $S$ 上的连续函数，则由 (7.3) 所确定的单层位势 $u(M)$ 在任一点 $P_0\in S$ 有法向导数 $\partial u(P_0)/\partial n_{P_0}^+$ 与 $\partial u(P_0)/\partial n_{P_0}^-$，并且

$$\begin{aligned} \frac{\partial u(P_0)}{\partial n_{P_0}^+} &=-\iint_S \omega(P)\frac{\cos(\boldsymbol r_{PP_0},\boldsymbol n_{P_0})}{r_{PP_0}^2}\,\mathrm{d}S_P-2\pi\omega(P_0),\\ \frac{\partial u(P_0)}{\partial n_{P_0}^-} &=-\iint_S \omega(P)\frac{\cos(\boldsymbol r_{PP_0},\boldsymbol n_{P_0})}{r_{PP_0}^2}\,\mathrm{d}S_P+2\pi\omega(P_0). \end{aligned}\tag{7.16}$$

(7.16) 右端的积分都是收敛的。

### 7.2 应用位势解边值问题（p196–204）

#### 2 应用位势解边值问题 @196

**定义 (Dirichlet 内问题)** @196

设 $S$ 是 Ляпунов 闭曲面，把它所围的内部有界区域记为 $D^+$，外部无界区域记为 $D^-$。Laplace 方程的 Dirichlet 内问题是：求一个在区域 $D^+$ 内调和、在 $D^+\cup S$ 上连续的函数 $u$，满足边界条件

$$u|_S=f_I(M_S), \tag{7.19}$$

这里 $M_S$ 表示曲面 $S$ 上的点，$f_I(M_S)$ 是给定在 $S$ 上的连续函数。

**定义 (Dirichlet 外问题)** @196

Dirichlet 外问题是：求一个在区域 $D^-$ 内调和、在 $D^-\cup S$ 上连续、在无穷远点为零的函数 $u$，满足边界条件

$$u|_S=f_E(M_S), \tag{7.20}$$

这里 $M_S$ 表示曲面 $S$ 上的点，$f_E(M_S)$ 是给定在 $S$ 上的连续函数。

**定义 (Neumann 内问题)** @197

Neumann 内问题是：求一个在区域 $D^+$ 内调和、在 $D^+\cup S$ 上连续的函数 $u$，它在曲面 $S$ 的任一点具有法向导数 $\dfrac{\partial u}{\partial n}$，且满足边界条件

$$\frac{\partial u}{\partial n}\Big|_S=g_I(M_S), \tag{7.21}$$

这里 $M_S$ 表示曲面 $S$ 上的点，$g_I(M_S)$ 是给定在 $S$ 上的连续函数，而 $n$ 表示 $S$ 的（对区域 $D^+$ 而言的）外法线。

**定义 (Neumann 外问题)** @197

Neumann 外问题是：求一个在区域 $D^-$ 内调和、在 $D^-\cup S$ 上连续、在无穷远点为零的函数 $u$，它在曲面 $S$ 的每一点具有法向导数 $\dfrac{\partial u}{\partial n'}$，且满足边界条件

$$\frac{\partial u}{\partial n'}\Big|_S=g_E(M_S), \tag{7.22}$$

这里 $M_S$ 表示曲面 $S$ 上的点，$g_E(M_S)$ 是给定在 $S$ 上的连续函数，而 $n'$ 表示曲面 $S$ 的对区域 $D^-$ 而言的外法线，也即对区域 $D^+$ 而言的内法线。

**构造 (用双层位势解 Dirichlet 问题)** @197

为了解 Dirichlet 内问题，先作出含有任意函数的调和函数 $u$，把它表示成具有密度 $\nu(P)$ 的双层位势

$$u(M)=\iint_S \nu(P)\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2}\,\mathrm{d}S_P,$$

其中 $\nu(P)$ 是待定的连续函数。由公式 (7.13) 的第一式，有

$$u_I(M_S)=\iint_S \nu(P)\frac{\cos(\boldsymbol r_{PM_S},\boldsymbol n_P)}{r_{PM_S}^2}\,\mathrm{d}S_P-2\pi\nu(M_S),$$

因此，要使 $u$ 满足边界条件 (7.19)，必须而且只须函数 $\nu(P)$ 满足方程

$$f_I(M_S)=\iint_S \nu(P)\frac{\cos(\boldsymbol r_{PM_S},\boldsymbol n_P)}{r_{PM_S}^2}\,\mathrm{d}S_P-2\pi\nu(M_S),$$

或写为

$$\nu(M_S)=\frac{1}{2\pi}\iint_S \nu(P)\frac{\cos(\boldsymbol r_{PM_S},\boldsymbol n_P)}{r_{PM_S}^2}\,\mathrm{d}S_P-\frac{1}{2\pi}f_I(M_S). \tag{7.23}$$

这是关于未知函数 $\nu(P)$ 的积分方程。同样地，对于 Dirichlet 外问题，可以得到一个关于待定函数 $\nu(P)$ 所应满足的类似的积分方程

$$\nu(M_S)=-\frac{1}{2\pi}\iint_S \nu(P)\frac{\cos(\boldsymbol r_{PM_S},\boldsymbol n_P)}{r_{PM_S}^2}\,\mathrm{d}S_P+\frac{1}{2\pi}f_E(M_S). \tag{7.24}$$

在方程 (7.23) 和 (7.24) 中的 $\boldsymbol n_P$ 是曲面 $S$ 上的点 $P$ 处的外法向。

**构造 (用单层位势解 Neumann 问题)** @198

为了解 Neumann 内问题，取具有待定连续密度函数 $\omega(P)$ 的单层位势

$$u(M)=\iint_S \frac{\omega(P)}{r_{PM}}\,\mathrm{d}S_P$$

作为所要求的解。为使它满足边界条件 (7.21)，必须

$$\lim_{\substack{M''\in n_{M_S}^-\\ M''\to M_S}}\frac{\partial u(M'')}{\partial n_{M_S}}-\frac{\partial u(M_S)}{\partial n_{M_S}^-}=g_I(M_S),$$

于是根据公式 (7.16) 的第二式，就得到待定连续函数 $\omega(P)$ 所应满足的积分方程

$$\omega(M_S)=\frac{1}{2\pi}\iint_S \omega(P)\frac{\cos(\boldsymbol r_{PM_S},\boldsymbol n_{M_S})}{r_{PM_S}^2}\,\mathrm{d}S_P+\frac{1}{2\pi}g_I(M_S), \tag{7.25}$$

其中 $\boldsymbol n_{M_S}$ 是曲面 $S$ 在点 $M_S$ 处的外法向。同样地，对于 Neumann 外问题，可得到未知函数 $\omega(P)$ 所应满足的类似的积分方程

$$\omega(M_S)=-\frac{1}{2\pi}\iint_S \omega(P)\frac{\cos(\boldsymbol r_{PM_S},\boldsymbol n_{M_S})}{r_{PM_S}^2}\,\mathrm{d}S_P+\frac{1}{2\pi}g_E(M_S), \tag{7.26}$$

其中 $\boldsymbol n_{M_S}$ 是曲面 $S$ 上的点 $M_S$ 处的外法向。这里要指出的是，对 Neumann 外问题来讲，区域 $D^-$ 的外法线是区域 $D^+$ 的内法线，所以上式中 $g_E(M_S)$ 前仍为正号。

**命题 (核与四个积分方程的共轭关系)** @199

记核

$$k(M,P)=\frac{1}{2\pi}\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2},$$

其共轭核是

$$k(P,M)=\frac{1}{2\pi}\frac{\cos(\boldsymbol r_{MP},\boldsymbol n_M)}{r_{PM}^2}=-\frac{1}{2\pi}\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_M)}{r_{PM}^2}.$$

于是积分方程 (7.23)、(7.24)、(7.25)、(7.26) 可以分别写为（为书写简便，已将 $M_S$ 改写为 $M$）

$$\nu(M)=\iint_S k(M,P)\nu(P)\,\mathrm{d}S_P-\frac{1}{2\pi}f_I(M); \tag{7.27}$$

$$\nu(M)=-\iint_S k(M,P)\nu(P)\,\mathrm{d}S_P+\frac{1}{2\pi}f_E(M); \tag{7.28}$$

$$\omega(M)=-\iint_S k(P,M)\omega(P)\,\mathrm{d}S_P+\frac{1}{2\pi}g_I(M); \tag{7.29}$$

$$\omega(M)=\iint_S k(P,M)\omega(P)\,\mathrm{d}S_P+\frac{1}{2\pi}g_E(M). \tag{7.30}$$

积分方程 (7.27) 和 (7.30) 互为共轭；积分方程 (7.28) 和 (7.29) 互为共轭。

**命题 (核的弱奇性估计)** @199

根据上节引理 7.3 中的不等式 (7.10)，有

$$|k(M,P)|=\left|\frac{1}{2\pi}\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2}\right|\leqslant \frac{C_1}{r_{PM}^{2-\delta}},$$

其中 $C_1$ 是正常数，$0<\delta\leqslant 1$。因之，这些积分方程的核都是弱奇性的，它们是第二章里所讨论过的 Fredholm 型积分方程，对于这样的积分方程，Fredholm 诸定理都成立。

**引理 7.4** @199

若单层位势

$$u(M)=\iint_S \frac{\omega(P)}{r_{PM}}\,\mathrm{d}S_P$$

的密度函数 $\omega(P)$ 在曲面 $S$ 上连续，函数 $u(M)$ 在 $S$ 上的各点 $P$ 的外法向导数 $\dfrac{\partial u}{\partial n_P^+}$ 都等于零，则密度函数 $\omega(P)$ 在 $S$ 上也恒等于零。

**定理 7.6** @200

积分方程 (7.27) 和 (7.30) 对于任意右端 $-\dfrac{1}{2\pi}f_I(M)$ 和 $\dfrac{1}{2\pi}g_E(M)$ 存在着唯一的解。因此，Dirichlet 内问题和 Neumann 外问题都存在着解。

**定理 7.7** @201

若不计常数因子，积分方程 (7.28) 和 (7.29) 所对应的互为共轭的齐次积分方程

$$\nu(M)=-\frac{1}{2\pi}\iint_S \frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2}\nu(P)\,\mathrm{d}S_P \tag{7.32}$$

和

$$\omega(M)=\frac{1}{2\pi}\iint_S \frac{\cos(\boldsymbol r_{PM},\boldsymbol n_M)}{r_{PM}^2}\omega(P)\,\mathrm{d}S_P \tag{7.33}$$

各只有一个非零解。

**定理 7.8** @202

Neumann 内问题存在着解的充分和必要条件是：边界条件 (7.21) 中的函数 $g_I(M)$ 满足

$$\iint_S g_I(M)\,\mathrm{d}S_M=0.$$

**命题 (积分方程 (7.28) 有解的充要条件)** @203

利用 Fredholm 理论，积分方程 (7.28) 有解的充分和必要条件是：其右端函数 $\dfrac{1}{2\pi}f_E(M)$ 满足

$$\iint_S f_E(M)\tilde\omega(M)\,\mathrm{d}S_M=0, \tag{7.34}$$

其中 $\tilde\omega(M)$ 是其共轭齐次方程 (7.33) 的非零解。

**注 (Dirichlet 外问题与积分方程 (7.28) 的可解性不等价)** @203

Dirichlet 外问题的解的存在性和积分方程 (7.28) 的解的存在性这两者并不是等价的。在得出积分方程 (7.28) 时，假定了 Dirichlet 外问题的解用双层位势来表示；而双层位势当点 $M$ 趋于无穷远时，是以与 $1/r_{OM}^2$ 同阶的速度趋于零的（这里 $O$ 是任意一个固定的点），一般的在无穷远点一致趋于零的调和函数不一定具有这个性质。这样，实际上对求 Dirichlet 外问题的解提出了过苛的要求，从而使求解发生了困难；这是采用位势求解所产生的方法性困难。

**构造 (Dirichlet 外问题的修正位势表示)** @203

为了解 Dirichlet 外问题，不妨假设坐标原点 $O$ 位在区域 $D^+$ 内，而把这个定解问题的解表为形式

$$u(M)=\frac{\alpha}{r_{OM}}+u_1(M), \tag{7.35}$$

这里 $\alpha$ 是待定常数，而 $u_1(M)$ 是具有待定连续密度函数 $\nu_1(P)$ 的双层位势

$$u_1(M)=\iint_S \nu_1(P)\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}^2}\,\mathrm{d}S_P.$$

显然，函数 $u(M)$ 在区域 $D^-$ 内调和，当点 $M$ 趋于无穷远时，它一致趋于零。当点 $M$ 从区域 $D^-$ 内趋于曲面 $S$ 上点 $M_S$ 时，由 (7.20)，应有

$$u_1|_S=f_E(M_S)-\frac{\alpha}{r_{OM_S}},$$

所以代替积分方程 (7.24)，应有

$$\begin{aligned} \nu_1(M)={}&-\frac{1}{2\pi}\iint_S \nu_1(P)\frac{\cos(\boldsymbol r_{PM},\boldsymbol n_P)}{r_{PM}}\,\mathrm{d}S_P\\ &+\frac{1}{2\pi}\left[f_E(M)-\frac{\alpha}{r_{OM}}\right], \end{aligned}\tag{7.36}$$

在上式中已将 $M_S$ 简记为 $M$。根据 Fredholm 理论，上列积分方程 (7.36) 有解的充分和必要条件是

$$\frac{1}{2\pi}\iint_S \left[f_E(M)-\frac{\alpha}{r_{OM}}\right]\tilde\omega(M)\,\mathrm{d}S_M=0, \tag{7.37}$$

其中 $\tilde\omega(M)$ 是齐次积分方程 (7.33) 的非零解。

**命题 (Dirichlet 外问题的可解性)** @204

可选取适当的常数 $\alpha$，使上面的条件 (7.37) 得以满足。将这样选得的常数 $\alpha$ 代入积分方程 (7.36)，可解出函数 $\nu_1(P)$，从而可定出函数 $u_1(M)$，然后按照公式 (7.35) 就得出了 Dirichlet 外问题的解。这就证明了 Dirichlet 外问题对于任意的连续边值函数 $f_E(M)$ 都有解。

### 7.3 实体杆的扭转（p204–206）

#### 3 实体杆的扭转 @204

**命题 (扭转应力分量满足的方程)** @204

在杆的扭转理论中，取 $z$ 轴的方向与杆的母线相平行。已知：应力分量 $\tau_{xz}$ 和 $\tau_{yz}$ 满足方程

$$\frac{\partial \tau_{xz}}{\partial x}+\frac{\partial \tau_{yz}}{\partial y}=0. \tag{7.38}$$

**构造 (杆扭转的位移与应力关系)** @205

以 $u_x,u_y$ 和 $u_z$ 分别表示杆关于 $x$ 轴、$y$ 轴和 $z$ 轴的弹性位移分量，就有

$$u_x=-\theta yz+\alpha,\qquad u_y=\theta xz+\beta,\qquad \frac{\partial u_z}{\partial z}=0,$$

其中 $\theta,\alpha,\beta$ 皆为常数，且 $\theta$ 的值与杆的扭转成正比。又

$$\tau_{xz}=\mu\left(\frac{\partial u_x}{\partial z}+\frac{\partial u_z}{\partial x}\right)=\mu\left(\frac{\partial u_z}{\partial x}-\theta y\right),$$

$$\tau_{yz}=\mu\left(\frac{\partial u_y}{\partial z}+\frac{\partial u_z}{\partial y}\right)=\mu\left(\frac{\partial u_z}{\partial y}+\theta x\right),$$

于是得到关系式

$$\frac{\partial \tau_{xz}}{\partial y}-\frac{\partial \tau_{yz}}{\partial x}=-2\mu\theta. \tag{7.39}$$

这里的 $\mu$ 是常数。

**构造 (用待定函数表示应力并化为调和函数)** @205

设

$$\tau_{xz}=-\mu\left(\frac{\partial \varphi}{\partial y}+\theta y\right),\qquad \tau_{yz}=\mu\left(\frac{\partial \varphi}{\partial x}+\theta x\right), \tag{7.40}$$

其中 $\varphi(x,y)$ 是新的（待定）函数。这样的 $\tau_{xz}$ 和 $\tau_{yz}$ 对任意的函数 $\varphi$ 可满足方程 (7.38)；将它们代入关系式 (7.39) 中，就可得出函数 $\varphi$ 应满足

$$\Delta\varphi\equiv\frac{\partial^2\varphi}{\partial x^2}+\frac{\partial^2\varphi}{\partial y^2}=0,$$

即函数 $\varphi(x,y)$ 是在区域 $D$——杆与 $xy$ 平面的相交部分——内的调和函数。

**命题 (杆侧面不受外力时的边界条件)** @205

如果杆的侧面不受外力影响，则在杆的侧面上，也就是在区域 $D$ 的边界上，应有

$$\tau_{xz}\cos(n,x)+\tau_{yz}\cos(n,y)=0,$$

其中 $n$ 是杆的侧面的外法线。把 (7.40) 式代入上式，得出

$$\frac{\partial\varphi}{\partial x}\cos(n,y)-\frac{\partial\varphi}{\partial y}\cos(n,x)=-\theta\,[x\cos(n,y)-y\cos(n,x)].$$

但是

$$\cos(n,x)=-\cos(s,y)=-\frac{\mathrm{d}y}{\mathrm{d}s};\qquad \cos(n,y)=\cos(s,x)=\frac{\mathrm{d}x}{\mathrm{d}s},$$

其中 $s$ 是区域 $D$ 的边界曲线的弧坐标。因此，有

$$\frac{\partial\varphi}{\partial s}=-\frac{1}{2}\theta\,\frac{\partial(x^2+y^2)}{\partial s}.$$

**命题 (扭转问题归结为 Dirichlet 内问题)** @206

对 $s$ 积分，即得到在区域 $D$ 的边界上有

$$\varphi=-\frac{1}{2}\theta(x^2+y^2)+O \tag{7.41}$$

其中 $O$ 为常数。因杆为实体，所以 $D$ 是单连通区域，(7.41) 中的常数 $O$ 可以任意取定。这样一来，调和函数 $\varphi$ 是具有边界条件 (7.41) 的 Dirichlet 内问题的解。

### 7.4 平面情形·例（p206–211）

#### 4 平面情形·例 @206

**定义 (平面单层位势与双层位势)** @206

对于平面上的 Laplace 方程，以 $D^+$ 表示平面上的一个有界区域，其境界 $L$ 是有向光滑闭曲线，它的正向是使区域 $D^+$ 位于其左边的方向。称曲线积分

$$\begin{aligned} \tilde u(M)&=\int_L \omega(A)\ln\frac{1}{r_{AM}}\,\mathrm{d}l_A,\\ u(M)&=\int_L \tau(A)\frac{\partial}{\partial n}\left(\ln\frac{1}{r_{AM}}\right)\mathrm{d}l_A\\ &=\int_L \tau(A)\frac{\cos(\boldsymbol r_{AM},\boldsymbol n_A)}{r_{AM}}\,\mathrm{d}l_A \end{aligned}\tag{7.42}$$

分别为平面单层位势和双层位势，这里 $n$ 是曲线 $L$ 的外法线，$\boldsymbol n_A$ 是 $L$ 上的点 $A$ 处的外法线向量。当点 $M$ 不位于曲线 $L$ 上时，函数 $\tilde u(M)$ 与 $u(M)$ 都是调和的。

**命题 (平面双层位势的第一类间断)** @206

平面双层位势 $u(M)$ 在曲线 $L$ 上有第一类间断：

$$u_I(P)=u(P)-\pi\tau(P);\qquad u_E(P)=u(P)+\pi\tau(P),$$

其中 $u_I(P)$ 和 $u_E(P)$ 分别表示积分 (7.42) 当点 $M$ 从 $L$ 内部和外部趋于 $L$ 上的点 $P$ 时的极限，而 $u(P)$ 是积分 (7.42) 当点 $M$ 在点 $P\in L$ 时的值。

**命题 (平面单层位势法向导数的第一类间断)** @207

平面单层位势 $\tilde u(M)$ 的法向导数 $\dfrac{\partial\tilde u}{\partial n_P}$ 在曲线 $L$ 上具第一类间断：

$$\frac{\partial\tilde u(P)}{\partial n_P^+}=\int_L \omega(A)\frac{\cos(\boldsymbol r_{PA},\boldsymbol n_P)}{r_{AP}}\,\mathrm{d}l_A-\pi\omega(P);$$

$$\frac{\partial\tilde u(P)}{\partial n_P^-}=\int_L \omega(A)\frac{\cos(\boldsymbol r_{PA},\boldsymbol n_P)}{r_{AP}}\,\mathrm{d}l_A+\pi\omega(P),$$

其中点 $P\in L$。

**构造 (平面 Dirichlet 问题化为双层位势积分方程)** @207

考虑在以光滑闭曲线 $L$ 为境界的平面有界单连通区域 $D$ 内确定 Laplace 方程

$$\Delta u\equiv\frac{\partial^2 u}{\partial x^2}+\frac{\partial^2 u}{\partial y^2}=0$$

适合边界条件

$$u|_L=f(P)\qquad (P\in L)$$

的 Dirichlet 问题的求解，这里的 $f(P)$ 是给定在曲线 $L$ 上的已知连续函数。把所求的 Dirichlet 问题的解用双层位势

$$u(M)=\int_L \tau(A)\frac{\cos(\boldsymbol r_{AM},\boldsymbol n_A)}{r_{AM}}\,\mathrm{d}l_A$$

表示，其中点 $M$ 和点 $A$ 分别位于区域 $D$ 内和境界 $L$ 上，$\boldsymbol n_A$ 是 $L$ 上的点 $A$ 处的外法线方向。于是得出关于待定密度函数 $\tau(A)$ 的积分方程

$$\tau(P)-\frac{1}{\pi}\int_L \tau(A)\frac{\cos(\boldsymbol r_{AP},\boldsymbol n_A)}{r_{AP}}\,\mathrm{d}l_A=-\frac{1}{\pi}f(P), \tag{7.43}$$

这里 $P$ 是曲线 $L$ 上的点。

**例 (圆域上 Dirichlet 问题的解)** @207

设区域 $D$ 是圆域 $x^2+y^2<R^2$。这时积分方程 (7.43) 可以写为退化核积分方程

$$\tau(P)+\frac{1}{2\pi R}\int_L \tau(A)\,\mathrm{d}l_A=-\frac{1}{\pi}f(P),$$

其解为

$$\tau(P)=-\frac{1}{\pi}f(P)+\frac{1}{4\pi^2R}\int_L f(A)\,\mathrm{d}l_A.$$

这样，在圆域的情形，就得出所求 Dirichlet 问题的解为

$$u(M)=-\frac{1}{2\pi R}\int_L f(A)\left[1+\frac{2R\cos(\boldsymbol r_{AM},\boldsymbol n_A)}{r_{AM}}\right]\mathrm{d}l_A,$$

即 Poisson 公式

$$u(M)=\frac{1}{2\pi R}\int_L f(A)\frac{(R^2-\rho^2)\,\mathrm{d}l_A}{R^2+\rho^2-2R\rho\cos(\theta-\theta_0)}=\frac{1}{2\pi}\int_0^{2\pi}f(\theta)\frac{(R^2-\rho^2)\,\mathrm{d}\theta}{R^2+\rho^2-2R\rho\cos(\theta-\theta_0)},$$

其中 $\rho$ 是原点 $O$ 到点 $M$ 的距离，$\theta$ 和 $\theta_0$ 分别是 $\overline{OA}$ 和 $\overline{OM}$ 同 $x$ 轴的夹角。

**例 (椭圆域上 Dirichlet 问题的近似解)** @209

设区域 $D$ 是椭圆域，其境界 $L$ 的参数方程是

$$x=a\cos\theta,\qquad y=b\sin\theta\qquad (0\leqslant\theta\leqslant 2\pi).$$

为简便起见，将曲线 $L$ 上对应于参数 $\theta$ 和 $t$ 的点 $A$ 和点 $P$ 记为 $\theta$ 和 $t$；将 $\boldsymbol r_{AP}$ 和 $\boldsymbol n_A$ 简记为 $\boldsymbol r$ 和 $\boldsymbol n$。先计算积分方程 (7.43) 的核，有

$$r^2=a^2(\cos t-\cos\theta)^2+b^2(\sin t-\sin\theta)^2=4a^2\sin^2\left(\frac{t-\theta}{2}\right)\left[1-\varepsilon^2\cos^2\left(\frac{t+\theta}{2}\right)\right],$$

其中 $\varepsilon^2=\dfrac{\sqrt{a^2-b^2}}{a}$ 是椭圆的离心率。又

$$\frac{\cos(\boldsymbol r,\boldsymbol n)}{r}\,\mathrm{d}l=-\frac{2ab}{r^2}\sin^2\left(\frac{t-\theta}{2}\right)\mathrm{d}\theta=-\frac{b}{2a}\frac{\mathrm{d}\theta}{1-\varepsilon^2\cos^2\left(\dfrac{t+\theta}{2}\right)}=-\frac{b}{2a}\left[1+\varepsilon^2\cos^2\left(\frac{t+\theta}{2}\right)+\varepsilon^4\cos^4\left(\frac{t+\theta}{2}\right)+\cdots\right]\mathrm{d}\theta.$$

现在假设椭圆的离心率 $\varepsilon$ 很小，在上式右端方括号内仅取含有 $\varepsilon^2$ 的项，就得到近似于积分方程 (7.43) 的具有退化核的积分方程

$$\tau(t)+\frac{b}{2a\pi}\int_0^{2\pi}\left[1+\varepsilon^2\cos^2\left(\frac{t+\theta}{2}\right)\right]\tau(\theta)\,\mathrm{d}\theta=-\frac{1}{\pi}f(t).$$

用 $\dfrac{1}{2}[1+\cos(t+\theta)]$ 来代替 $\cos^2\left(\dfrac{t+\theta}{2}\right)$，上列退化核积分方程可写为

$$\tau(t)+\int_0^{2\pi}[\alpha+\beta\cos t\cos\theta-\beta\sin t\sin\theta]\tau(\theta)\,\mathrm{d}\theta=f_0(t),$$

其中 $\alpha=\dfrac{b}{2\pi a}\left(1+\dfrac{\varepsilon^2}{2}\right)$，$\beta=\dfrac{b\varepsilon^2}{2\pi a}$，$f_0(t)=-\dfrac{1}{\pi}f(t)$。解此退化核积分方程，得

$$\tau(t)=f_0(t)-C_1-C_2\cos t-C_3\sin t,$$

其中

$$C_1=\alpha\int_0^{2\pi}\tau(\theta)\,\mathrm{d}\theta,\qquad C_2=\beta\int_0^{2\pi}\cos\theta\,\tau(\theta)\,\mathrm{d}\theta,\qquad C_3=-\beta\int_0^{2\pi}\sin\theta\,\tau(\theta)\,\mathrm{d}\theta.$$

从而所求积分方程 (7.43) 的近似解为$$\tau(t)=f_0(t)-C_1-C_2\cos t-C_3\sin t,$$其中$$C_1=\frac{f_1}{1+2\pi\alpha},\qquad C_2=\frac{f_2}{1+\pi\beta},\qquad C_3=\frac{f_3}{1-\pi\beta},$$这里的$$f_1=\alpha\int_0^{2\pi}f_0(t)\,\mathrm{d}t,\qquad f_2=\beta\int_0^{2\pi}f_0(t)\cos t\,\mathrm{d}t,\qquad f_3=-\beta\int_0^{2\pi}f_0(t)\sin t\,\mathrm{d}t.$$

如果在积分方程 (7.43) 的核的表达式中保留 $\varepsilon^2$ 的更高次幂的项，就可以求得这个积分方程的更精确的解；也可以得出其真解，但它是用无穷级数形式表达的。

### 7.5 Poisson 方程（p211–212）

**命题 (Poisson 方程的体位势特解)** @211

根据第 1 节的公式 (7.5) 式

$$u(M)=-\frac{1}{4\pi}\iiint_{D^+}\frac{\Delta u}{r_{PM}}\,\mathrm{d}\Omega_P+\frac{1}{4\pi}\iint_S\frac{1}{r_{PM}}\frac{\partial u}{\partial n}\,\mathrm{d}S_P-\frac{1}{4\pi}\iint_S u\frac{\partial}{\partial n}\left(\frac{1}{r_{PM}}\right)\mathrm{d}S_P,$$

可以猜想在体 $D^+$ 上的空间质量分布的体位势

$$U(M)=-\frac{1}{4\pi}\iiint_{D^+}\frac{F(D)}{r_{PM}}\,\mathrm{d}\Omega_P$$

应是 Poisson 方程

$$\Delta u=F(x,y,z) \tag{7.44}$$

的一个特解。事实确是如此，例如当函数 $F(x,y,z)$ 在区域 $D^+$ 内具有一阶连续偏导数时，就可以直接验证上述结论。要知其详细情况，可参阅专著[25]。

**命题 (Poisson 方程边值问题化为 Laplace 方程边值问题)** @211

这样，对于 Poisson 方程 (7.44) 的各种边值问题的求解，总可以利用上述它的特解 $U(M)$ 化为 Laplace 方程的相应边值问题求解。例如，若要在区域 $D^+$ 内求方程 (7.44) 的解 $u(M)$ 使在边界曲面 $S$ 上满足定解条件

$$u|_S=f,$$

可作代换

$$w=u-U,$$

以引进新的未知函数 $w$，则函数 $w$ 就满足 Laplace 方程，在曲面 $S$ 上所应满足的边界条件就是

$$w|_S=f-U|_S.$$

对后者，可利用第二节所述方法求出 $w$，从而也就可以得到原先 Poisson 方程的 Dirichlet 问题的解：

$$u=w+U.$$

**命题 (Poisson 方程齐次 Dirichlet 问题的 Green 函数解)** @212

特别是，考虑 Poisson 方程 (7.44) 的齐次 Dirichlet 问题

$$\begin{cases}\Delta u=F(x,y,z), & \text{点 } M(x,y,z)\in D^+,\\ u|_S=0.\end{cases} \tag{7.45}$$

假设已经知道方程 $\Delta u=0$ 关于区域 $D^+$ 的 Green 函数 $Z(M;M_1)$，它是空间内两点 $M$ 与 $M_1$ 的对称函数，具有形式

$$Z(M;M_1)=-\frac{1}{4\pi}\cdot\frac{1}{r_{MM_1}}+g(M;M_1),$$

其中 $g(M;M_1)$ 作为点 $M$ 的函数，在区域 $D^+$ 内调和，在曲面 $S$ 上满足条件

$$g\big|_S=\frac{1}{4\pi}\cdot\frac{1}{r_{MM_1}}\bigg|_S.$$

则可证明边值问题 (7.45) 的解可以表为

$$u(M)=\iiint_{D^+}Z(M;M_1)F(M_1)\,\mathrm{d}\Omega_{M_1}. \tag{7.46}$$

这个结论的证明过程，可参阅[25]。

### 7.6 用位势方法解非线性边值问题（p212–224）

**构造 (二阶拟线性边值问题及其基本假设)** @213

设区域 $D^+$ 是由光滑闭曲面 $S$ 所围成的有界区域。

考察下述边值问题：在区域 $D^+$ 内求二阶拟线性方程

$$\Delta u=F(x,y,z,u) \tag{7.47}$$

的正规解 $u(x,y,z)$，使之在边界曲面 $S$ 上满足边界条件

$$u|_S=h. \tag{7.48}$$

这里 $F(x,y,z,u)$ 是 4 个变量的已知函数；$h$ 是给定在曲面 $S$ 上的已知连续函数。

对方程 (7.47) 中右端的函数 $F(x,y,z,u)$ 作如下假设：

1）函数 $F(x,y,z,u)$ 在 4 维区域 $\mathbb{R}_4=\{(x,y,z)\in D^++S,\ -\infty<u<+\infty\}$ 内关于 4 个变量 $x,y,z,u$ 是连续的、有界的，并具有有界的一阶连续偏导数；

2）在区域 $\mathbb{R}_4$ 内 $F'_u(x,y,z,u)\geqslant0$；

3）在区域 $\mathbb{R}_4$ 内，偏导数 $F''_{uu}(x,y,z,u)$ 存在、有界，且关于变量 $u$ 满足 Lipschitz 条件：

$$|F''_{uu}(x,y,z,u_1)-F''_{uu}(x,y,z,u_2)|\leqslant L|u_1-u_2|,$$

其中 $L$ 是正常数。

**定理 7.9** @213

在关于 $F(x,y,z,u)$ 的上述假设条件 1)、2)、3) 下，边值问题 (7.47) 与 (7.48) 的解必是唯一的。

**命题 (边界条件的齐次化)** @215

不失一般性，不妨假设边界条件 (7.48) 中的函数 $h\equiv0$。这是因为，可以先用前面 §2 中的方法作出边值问题

$$\begin{cases}\Delta v=0 & (\text{在 } D^+ \text{ 内}),\\ v|_S=h\end{cases}$$

的解 $v$，然后记 $w=u-v$，则函数 $w$ 应满足方程

$$\Delta w=F(x,y,z,w+v)\quad (\text{在 } D^+ \text{ 内})$$

及齐次边界条件

$$w|_S=0.$$

而这里的 $F(x,y,z,w+v)$ 当然仍满足对 $F(x,y,z,u)$ 的诸假设条件。

**命题 (参数化边值问题与 Hammerstein 型积分方程)** @215

下面在有界函数类内讨论边值问题

$$\begin{cases}\Delta u=F(x,y,z,u)=F(M;u) & (\text{在 } D^+ \text{ 内}),\\ u|_S=0,\end{cases} \tag{7.51}$$

这里已用 $M$ 表示点 $(x,y,z)$。以 $Z(M;M_1)$ 表示方程 $\Delta u=0$ 关于区域 $D^+$ 的 Green 函数；只要边界曲面 $S$ 适当光滑，Green 函数总是存在的。

考虑具有参数 $\lambda$ 的方程

$$\Delta u=\lambda F(M;u)\quad (0\leqslant\lambda\leqslant1;\ \text{在 } D^+ \text{ 内}) \tag{7.52}$$

在边界条件 (7.51) 下的求解问题。若能证明边值问题 (7.52) 与 (7.51) 在有界函数类内当 $\lambda=1$ 时有解，结论就得证了。

由上节所述，注意到公式 (7.46)，不难验证，边值问题 (7.52) 与 (7.51) 对于任意参数值 $\lambda$ 的求解等价于非线性积分方程

$$u(M)=\lambda\iiint_{D^+}Z(M;M_1)F(M;u(M_1))\,\mathrm{d}\Omega_{M_1} \tag{7.53}$$

的求解。这个非线性积分方程 (7.53) 属于 Hammerstein 型积分方程。

**命题 (参数边值问题解的有界性)** @215

在此应指出，边值问题 (7.52) 与 (7.51) 的解 $u_\lambda(M)$ 若存在（$0\leqslant\lambda\leqslant1$），它必是有界的。按对函数 $F(M;u)$ 的假设条件 1)，有 $|F(M;u)|<A$，其中 $A$ 是正常数；于是由 (7.53) 式得

$$|u_\lambda(M)|\leqslant\lambda\left|\iiint_{D^+}Z(M;M_1)F(M_1;u_\lambda(M_1))\,\mathrm{d}\Omega_{M_1}\right|\leqslant A\iiint_{D^+}|Z(M;M_1)|\,\mathrm{d}\Omega_{M_1}\leqslant\tilde A,$$

这里 $\tilde A$ 是正常数。因而确实可以在有界函数类内求解边值问题 (7.52) 与 (7.51)。

**算法 (连续性方法)** @216

边值问题 (7.52) 与 (7.51) 当 $\lambda=0$ 时有明显的唯一解 $u_0\equiv0$。如果它对于某个值 $\lambda=\lambda_1$（$0<\lambda_1<1$）有解 $u_{\lambda_1}(M)$：

$$\begin{cases}\Delta u_{\lambda_1}=\lambda_1 F(M;u_{\lambda_1}) & (\text{在 } D^+ \text{ 内}),\\ u_{\lambda_1}|_S=0,\end{cases} \tag{7.54}$$

并且存在某个常数 $\nu$（$0<\nu<1$，与 $\lambda_1$ 无关），使边值问题 (7.52) 与 (7.51) 当 $\lambda=\lambda_1+\nu$ 时也有解 $u_{\lambda_1+\nu}(M)$：

$$\begin{cases}\Delta u_{\lambda_1+\nu}=(\lambda_1+\nu)F(M;u_{\lambda_1+\nu}) & (\text{在 } D^+ \text{ 内}),\\ u_{\lambda_1+\nu}|_S=0,\end{cases} \tag{7.55}$$

则从 $\lambda=0$ 时的有解 $u_0(M)$ 出发，经过有限步后就可以得到当 $\lambda=1$ 时边值问题 (7.52) 与 (7.51) 有解，即原先的边值问题 (7.47) 与 (7.51) 有解。这种论证方法就是所谓**连续性方法**。

为此，若能证明边值问题

$$\begin{cases}\Delta w=(\lambda_1+\nu)F(M;w+u_{\lambda_1})-\lambda_1 F(M;u_{\lambda_1}) & (\text{在 } D^+ \text{ 内}),\\ w|_S=0\end{cases} \tag{7.56}$$

对于某个值 $\nu$（$0<\nu<1$）有解 $w(M)$，则边值问题 (7.55) 的解 $u_{\lambda_1+\nu}(M)$ 也存在，且有

$$u_{\lambda_1+\nu}(M)=w(M)+u_{\lambda_1}(M).$$

**命题 (边值问题 (7.56) 的积分方程形式)** @217

若 $u_{\lambda_1}$ 是 (7.54) 的解，则边值问题 (7.56) 的方程可写为

$$\Delta w=\nu F(M;u_{\lambda_1})+(\lambda_1+\nu)\left[F'_u(M;u_{\lambda_1})w+\frac{1}{2}F''_{uu}(M;u_{\lambda_1}+\theta w)w^2\right],$$

式中 $0<\theta<1$。由公式 (7.53) 得知，边值问题 (7.56) 的求解等价于非线性积分方程

$$\begin{aligned}w(M)=&\iiint_{D^+}Z(M;M_1)\Big[\nu F(M_1;u_{\lambda_1}(M_1))+(\lambda_1+\nu)F'_u(M_1;u_{\lambda_1}(M_1))w(M_1)\\ &+\frac{\lambda_1+\nu}{2}F''_{uu}(M_1;u_{\lambda_1}(M_1)+\theta w(M_1))w^2(M_1)\Big]\mathrm{d}\Omega_{M_1}\end{aligned}$$

的求解，后者又可写成

$$\begin{aligned}w(M)&-(\lambda_1+\nu)\iiint_{D^+}Z(M;M_1)F'_u(M_1;u_{\lambda_1}(M_1))w(M_1)\,\mathrm{d}\Omega_{M_1}\\ &=\nu\iiint_{D^+}Z(M;M_1)F(M_1;u_{\lambda_1}(M_1))\,\mathrm{d}\Omega_{M_1}\\ &\quad+\frac{\lambda_1+\nu}{2}\iiint_{D^+}Z(M;M_1)F''_{uu}(M_1;u_{\lambda_1}(M_1)+\theta w(M_1))w^2(M_1)\,\mathrm{d}\Omega_{M_1}.\end{aligned} \tag{7.57}$$

因此，只要证明非线性积分方程 (7.57) 对某个确定值 $\nu$（$0<\nu<1$）有解 $w(M)$，那末也就证明了边值问题 (7.56) 有解，从而就能得出边值问题 (7.55) 的解 $u_{\lambda_1+\nu}(M)$ 了。

**命题 (解核的存在性)** @218

考察齐次积分方程

$$w(M)=(\lambda_1+\nu)\iiint_{D^+}Z(M;M_1)F'_u(M_1;u_{\lambda_1}(M_1))w(M_1)\,\mathrm{d}\Omega_{M_1}. \tag{7.58}$$

它等价于边值问题

$$\begin{cases}\Delta w=(\lambda_1+\nu)F'_u(M;u_{\lambda_1}(M))w, & \text{在 } D^+ \text{ 内},\\ w|_S=0.\end{cases}$$

由于假设 $F'_u\geqslant0$，而 $\lambda_1+\nu>0$，由前面定理 7.9 所述，这个边值问题只有零解。因之，积分方程 (7.58) 只有唯一的解 $w=0$；或者说，值 $\lambda_1+\nu$ 对于任意的 $\nu$（$0<\nu<1$）都不能是核 $Z(M;M_1)F'_u(M_1;u_{\lambda_1}(M_1))$ 的特征值，从而解核 $\Gamma(M;M_1;\lambda_1+\nu)$ 存在。

**命题 (解核对参数的连续性)** @219

对任意值 $\lambda$（$0\leqslant\lambda\leqslant1$），$\lambda$ 都不是核 $Z(M;M_1)F'_u(M_1;u_{\lambda_1}(M_1))$ 的特征值，所以解核 $\Gamma(M;M_1;\lambda)$ 对于参数 $\lambda$ 是 $0\leqslant\lambda\leqslant1$ 上的连续函数。事实上，解核 $\Gamma(M;M_1;\lambda)$ 可表为

$$\Gamma(M;M_1;\lambda)=\frac{D(M;M_1;\lambda)}{D(\lambda)}, \tag{7.61}$$

其中 $D(\lambda)$ 和 $D(M;M_1;\lambda)$ 分别是核 $Z(M;M_1)F'_u(M_1;u_{\lambda_1}(M_1))$ 的 Fredholm 分母和 Fredholm 一阶子式，它们皆为 $\lambda$ 的整函数；解核 $\Gamma(M;M_1;\lambda)$ 对于参数 $\lambda$ 可能出现的不连续点只能是使 $D(\lambda)=0$ 的那些 $\lambda$ 值，而使 $D(\lambda)=0$ 的 $\lambda$ 值就是核 $Z(M;M_1)F'_u(M_1;u_{\lambda_1}(M_1))$ 的特征值。因对任意的值 $\lambda$（$0\leqslant\lambda\leqslant1$）都应有 $D(\lambda)\neq0$，故由式 (7.61) 知解核 $\Gamma(M;M_1;\lambda)$ 是区间 $0\leqslant\lambda\leqslant1$ 上的连续函数。

**命题 (积分方程 (7.60) 的可解性)** @219

记

$$X(M;M_1;\lambda_1+\nu)=Z(M;M_1)+(\lambda_1+\nu)\iiint_{D^+}\Gamma(M;M_2;\lambda_1+\nu)Z(M_2;M_1)\,\mathrm{d}\Omega_{M_2},$$

则非线性积分方程 (7.57) 的求解可化为与其等价的积分方程

$$\begin{aligned}w(M)=&\ \nu\iiint_{D^+}F(M_1;u_{\lambda_1}(M_1))X(M;M_1;\lambda_1+\nu)\,\mathrm{d}\Omega_{M_1}\\ &+\frac{\lambda_1+\nu}{2}\iiint_{D^+}F''_{uu}(M_1;u_{\lambda_1}(M_1)+\theta w(M_1))X(M;M_1;\lambda_1+\nu)w^2(M_1)\,\mathrm{d}\Omega_{M_1}\end{aligned} \tag{7.60}$$

的求解。若边值问题 (7.54) 有解，则对满足

$$0<\nu<\min\left(\frac{1}{4BAB_1},\frac{B_2-B_1}{BAB_2^2},1\right)=\nu^* \tag{7.63}$$

的任意 $\nu$，积分方程 (7.60) 存在解 $w(M)$，且 $|w(M)|\leqslant\tau$。这里 $\nu^*$ 是与 $\lambda_1$ 无关的正常数；$A$ 是 $|F(M;u)|$ 的界，$B$ 是与 $\lambda_1,\nu$ 无关的正常数，使 $\iiint_{D^+}|X(M;M_1;\lambda_1+\nu)|\,\mathrm{d}\Omega_{M_1}\leqslant B$，$A_1$ 是 $|F''_{uu}(M;u)|$ 在 $\mathbb{R}_4$ 内的界，$B_1=A_1L$，$B_2=2A_1B+\dfrac{LB}{2B_1}$，$\tau=\dfrac{1}{2B_1}\left(1-\sqrt{1-4\nu BAB_1}\right)$。于是边值问题 (7.55) 对于满足不等式 (7.63) 的任意 $\nu$ 值也存在着解。

**定理 7.10** @223

在关于函数 $F(x,y,z,u)$ 的前述假设条件 1)、2)、3) 下，边值问题 (7.47) 与 (7.51) 在有界函数类内的正规解是存在的，它可利用连续性方法和逐次逼近法得到。

**注 (唯一性假设的充分条件)** @224

在此还需指出，对方程 (7.47) 右端的函数 $F(M;u)$ 所作的假设 2) 只是为保证边值问题 (7.47) 与 (7.48) 的解是唯一的一个充分条件，它可以代以其它条件，只须能保证边值问题 (7.47) 与 (7.48) 的解的唯一性就可以了。

### 7.7 分离变量法的理论基础（p224–244）

#### 7 分离变量法的理论基础 @224

**定义 (Sturm–Liouville 问题)** @224

在解数学物理的某些问题时，分离变量法（也称为 Fourier 方法）的应用导致如下含参数 $\lambda$ 的常微分方程边值问题：求参数 $\lambda$ 的值，使得齐次方程

$$O(x)X''+E(x)X'+F_2(x)X-\lambda X=0 \tag{7.64}$$

在有限区间 $[a,b]$ 上存在不恒等于零的解，且这个解在区间的端点满足齐次边值条件

$$\begin{cases}A_0X(a)+B_0X'(a)=0,\\ A_1X(b)+B_1X'(b)=0,\end{cases}\tag{7.65}$$

其中 $O(x),E(x)$ 和 $F_2(x)$ 都是区间 $[a,b]$ 上的已知连续函数，且 $O(x)\leqslant O_0<0$，$O_0$ 是常数；$A_0,B_0,A_1,B_1$ 都是给定的常数，且 $A_0^2+B_0^2\neq0$，$A_1^2+B_1^2\neq0$。

使边值问题 (7.64) 与 (7.65) 有非零解的 $\lambda$ 值，称为这个问题的**特征值**；相应于这个特征值的非零解称为**特征函数**。这个边值问题通常称为 Sturm–Liouville 问题，简记为 S–L 问题。

**构造 (S–L 方程的自伴形式)** @225

以函数 $\rho(x)$ 乘方程 (7.64)，并取 $\rho$ 满足 $(\rho O)'=\rho E$，即

$$\rho(x)=\exp\int_{x_0}^{x}\frac{E(t)-O'(t)}{O(t)}\,\mathrm{d}t>0.$$

记 $\rho O=-p(x)$，$\rho F_2=q(x)$，则方程 (7.64) 可写成

$$\frac{\mathrm{d}}{\mathrm{d}x}\left[p(x)\frac{\mathrm{d}X}{\mathrm{d}x}\right]-q(x)X(x)+\lambda\rho(x)X(x)=0. \tag{7.66}$$

在区间 $[a,b]$ 上，$p(x)$ 与 $q(x)$ 都是连续函数，且 $p(x)\geqslant p_0>0$，$\rho(x)\geqslant\rho_0>0$，这里 $p_0$ 与 $\rho_0$ 都是常数。S–L 问题也可表述为：求方程 (7.66) 的非零解 $X(x)$，使之满足边值条件 (7.65)。

**命题 (同特征值特征函数的唯一性)** @225

对应同一特征值 $\lambda$ 的特征函数 $X(x)$ 除常数因子外是唯一确定的。

**构造 (特征函数的带权标准化)** @226

对任意的特征函数 $\widetilde X(x)$，函数

$$X(x)=\frac{\widetilde X(x)}{\sqrt{\displaystyle\int_a^b\rho(x)\widetilde X^2(x)\,\mathrm{d}x}}$$

也是特征函数，但它已是带权函数 $\rho(x)$ 标准化了的，即

$$\int_a^b\rho(x)X^2(x)\,\mathrm{d}x=1.$$

以后总认为特征函数是这样带权标准化了的。

**命题 (不同特征值的特征函数带权正交)** @226

对应于不同特征值 $\lambda_1,\lambda_2$ 的特征函数 $X_1(x),X_2(x)$ 带权函数 $\rho(x)$ 互相正交，即满足

$$\int_a^b\rho(x)X_1(x)X_2(x)\,\mathrm{d}x=0.$$

**定义 (S–L 微分算子)** @227

将方程 (7.66) 中不含参数 $\lambda$ 的项的和记为

$$L(X)=\frac{\mathrm{d}}{\mathrm{d}x}\left[p(x)\frac{\mathrm{d}X}{\mathrm{d}x}\right]-q(x)X.$$

**定义 7.4 (Green 函数)** @228

二阶微分算子 $L$ 在边值条件 (7.65) 下的 Green 函数是指满足下列 4 个条件的函数 $G(x,\xi)$：

1° 它在正方形 $R:\ a\leqslant x\leqslant b,\ a\leqslant\xi\leqslant b$ 上有定义且连续；

2° 把它作为变量 $x$ 的函数，在区间 $[a,\xi)$ 与 $(\xi,b]$ 内有到二阶的连续导数，且满足方程

$$L(G)=0;$$

3° 它作为变量 $x$ 的函数，在区间 $[a,b]$ 的端点满足边值条件 (7.65)；

4° 在正方形 $R$ 的对角线 $x=\xi$ 上，它关于变量 $x$ 的导数 $G'_x(x,\xi)$ 有第一类间断，且适合条件

$$\begin{aligned}G'_x(\xi+0,\xi)-G'_x(\xi-0,\xi)&=-\frac{1}{p(\xi)},\\ G'_x(\xi,\xi+0)-G'_x(\xi,\xi-0)&=\frac{1}{p(\xi)}.\end{aligned}\tag{7.69}$$

**定理 7.11** @229

若 $\lambda=0$ 不是特征值，则 Green 函数存在，且是唯一的。

**构造 (λ=0 非特征值时的 Green 函数)** @230

设 $y_1(x),y_2(x)$ 是方程 $L(X)=0$ 的两个线性无关解，其中 $y_1$ 满足边值条件 (7.65) 的第一式，$y_2$ 满足第二式。适当乘以常数后可使

$$p(x)\left[y_1(x)y_2'(x)-y_2(x)y_1'(x)\right]=1.$$

则相应的 Green 函数为

$$G(x,\xi)=\begin{cases} y_1(x)y_2(\xi), & x\leqslant\xi,\\ y_2(x)y_1(\xi), & x\geqslant\xi.\end{cases}\tag{7.71}$$

**命题 (Green 函数的对称性)** @230

在正方形 $R$ 内，Green 函数具有对称性：

$$G(x,\xi)=G(\xi,x). \tag{7.72}$$

**定理 7.12** @230

设 $\lambda=0$ 不是特征值，$f(x)$ 是给定在区间 $[a,b]$ 上的连续函数。则方程

$$L(X)=-f(x),\qquad x\in[a,b] \tag{7.73}$$

的满足边值条件 (7.65) 的唯一解 $X(x)$ 由公式

$$X(x)=\int_a^bG(x,\xi)f(\xi)\,\mathrm{d}\xi \tag{7.74}$$

给出。

**命题 (Green 公式给出的函数对应)** @232

在 $[a,b]$ 上有二阶连续导数且满足边值条件 (7.65) 的函数 $X(x)$，与在 $[a,b]$ 上连续的函数 $f(x)$ 之间，由 $f(x)=-L(X)$ 和公式 (7.74) 建立一一对应。此时 $X(x)$ 在整个区间 $(a,b)$ 内有到二阶的连续导数。

**命题 (S–L 问题化为积分方程)** @232

当 $\lambda=0$ 不是 S–L 问题的特征值时，边值问题 (7.66) 与 (7.65) 等价于求积分方程

$$X(x)=\lambda\int_a^bG(x,\xi)\rho(\xi)X(\xi)\,\mathrm{d}\xi \tag{7.76}$$

的连续解的问题，其中 $G(x,\xi)$ 是 Green 函数。

**构造 (S–L 积分方程的对称化)** @233

在积分方程 (7.76) 中记

$$K(x,\xi)=G(x,\xi)\sqrt{\rho(x)\rho(\xi)}$$

并作未知函数代换

$$\varphi(x)=\sqrt{\rho(x)}X(x),$$

则 (7.76) 化为具有对称核 $K(x,\xi)$ 的积分方程

$$\varphi(x)=\lambda\int_a^bK(x,\xi)\varphi(\xi)\,\mathrm{d}\xi. \tag{7.79}$$

**命题 (特征值的存在性与带权正交标准系)** @233

当 $\lambda=0$ 不是 S–L 问题的特征值时，S–L 问题有无穷多个实特征值

$$\lambda_1<\lambda_2<\cdots<\lambda_n<\cdots,$$

对应于这些特征值的特征函数可取为 $X_n(x)=\varphi_n(x)/\sqrt{\rho(x)}$（$n=1,2,\cdots$），其中 $\{\varphi_n(x)\}$ 是积分方程 (7.79) 的正交标准特征函数系。函数系 $\{X_n(x)\}$ 是带权函数 $\rho(x)$ 的正交标准系，即

$$\int_a^b\rho(x)X_j(x)X_m(x)\,\mathrm{d}x=\delta_{jm}.$$

**命题 (特征函数系的完备性)** @234

上述特征函数系 $\{X_n(x)\}$（$n=1,2,\cdots$）的全体在带权平方可积函数空间 $L_\rho^2[a,b]$ 内构成完备系。

**命题 (S–L 展开定理)** @234

如果在区间 $[a,b]$ 上的二阶连续可微函数 $g(x)$ 满足边值条件 (7.65)，则它可以按 S–L 问题的特征函数系 $\{X_n(x)\}$ 展开成绝对且一致收敛的级数

$$\begin{aligned} g(x)&=\sum_{k=1}^{\infty}g_kX_k(x),\\ g_k&=\int_a^bg(x)\rho(x)X_k(x)\,\mathrm{d}x. \end{aligned}$$

**命题 (特征值的积分表示)** @235

在边值条件 (7.65) 中，当常数满足

$$A_0\geqslant0,\quad B_0\leqslant0,\quad A_0^2+B_0^2\neq0,\qquad A_1\geqslant0,\quad B_1\geqslant0,\quad A_1^2+B_1^2\neq0$$

时，S–L 问题的特征值 $\lambda_n$ 有积分表示

$$\lambda_n=-\int_a^bX_n(x)L(X_n)\,\mathrm{d}x=\int_a^b\left\{p(x)\left[\frac{\mathrm{d}X_n(x)}{\mathrm{d}x}\right]^2+q(x)X_n^2(x)\right\}\mathrm{d}x-\left[p(x)X_n(x)X_n'(x)\right]_a^b.$$

当边值条件为固定端点或自由端点时，上式右端的边界项为零，从而

$$\lambda_n=\int_a^b\left\{p(x)\left[\frac{\mathrm{d}X_n(x)}{\mathrm{d}x}\right]^2+q(x)X_n^2(x)\right\}\mathrm{d}x;$$

当边值条件为弹性支承时，

$$\lambda_n=\int_a^b\left\{p(x)\left[\frac{\mathrm{d}X_n(x)}{\mathrm{d}x}\right]^2+q(x)X_n^2(x)\right\}\mathrm{d}x+p(b)A_1X_n^2(b)+p(a)A_0X_n^2(a).$$

**命题 (特征值的非负性与 Green 函数的存在)** @235

设方程 (7.66) 中 $q(x)\geqslant0$，并且边值条件 (7.65) 中的常数满足 $A_0\geqslant0$、$B_0\leqslant0$、$A_0^2+B_0^2\neq0$、$A_1\geqslant0$、$B_1\geqslant0$、$A_1^2+B_1^2\neq0$，则 S–L 问题的特征值 $\lambda_n$（$n=1,2,\cdots$）皆为非负。

特别地，在固定端点的情形（$A_0=1,B_0=0,A_1=1,B_1=0$）和弹性支承的情形（$A_0>0,B_0=-1,A_1>0,B_1=1$），必有 $\lambda_n>0$。因此，在这些边值条件下，算子 $L$ 的 Green 函数 $G(x,\xi)$ 一定存在。

**例 1 (带弹性端点条件的 S–L 问题)** @235

考察方程

$$y''+\lambda y=0,\qquad x\in(0,1)$$

和边值条件

$$y(0)=0,\qquad y(1)+hy'(1)=0,$$

其中 $h>0$ 是常数，并作出相应的 Green 函数。相应的 Green 函数为

$$G(x,\xi)=\begin{cases} \dfrac{1+h-\xi}{1+h}x, & x\leqslant\xi,\\ \dfrac{1+h-x}{1+h}\xi, & \xi\leqslant x. \end{cases}$$

本例中所有特征值 $\lambda_n$ 都是正的。若令 $\lambda_n=\mu_n^2$，则 $\mu_n$ 由方程 $\operatorname{tg}\mu+h\mu=0$ 确定，相应的特征函数为 $c_n\sin\mu_nx$，其中常数 $c_n$ 由标准化条件决定。

**定义 (λ=0 为特征值时的推广 Green 函数)** @237

设 $\lambda=0$ 是 S–L 问题的特征值，$\varphi_0(x)$ 为已标准化的相应特征函数。推广的 Green 函数 $G(x,\xi)$ 在保持定义 7.4 中关于连续性、导数 $G'_x(x,\xi)$ 在 $x=\xi$ 处的第一类间断性以及端点边值条件 (7.65) 等要求的同时，还要求在区间 $[a,\xi]$ 与 $[\xi,b]$ 内满足带有右端的方程

$$L[G(x,\xi)]=\varphi_0(x)\varphi_0(\xi) \tag{7.82}$$

并满足补充条件

$$\int_a^bG(x,\xi)\varphi_0(x)\,\mathrm{d}x=0. \tag{7.83}$$

**命题 (推广 Green 函数的对称性)** @240

在区间 $[a,b]$ 内任取两点 $\xi_1<\xi_2$，推广的 Green 函数满足

$$G(\xi_1,\xi_2)=G(\xi_2,\xi_1).$$

**命题 (λ=0 为特征值时非齐次方程的正交可解性)** @240

设 $\lambda=0$ 是 S–L 问题的特征值，$\varphi_0$ 为相应的标准化特征函数，$G$ 为推广的 Green 函数。若 $f(x)$ 是 $[a,b]$ 上与 $\varphi_0$ 相正交的已知连续函数，即 $\int_a^bf(x)\varphi_0(x)\,\mathrm{d}x=0$，则方程

$$L(X)=-f(x) \tag{7.93}$$

的满足边值条件 (7.65) 且与 $\varphi_0(x)$ 相正交的解是唯一的，并可由公式

$$X(x)=\int_a^bG(x,\xi)f(\xi)\,\mathrm{d}\xi \tag{7.94}$$

确定。对任意给定的连续函数 $f(x)$，由 (7.94) 确定的 $X(x)$ 必与 $\varphi_0(x)$ 正交。

**命题 (λ=0 为特征值时的展开与不完全性)** @241

当 $\lambda=0$ 是 S–L 问题的特征值时，对应于非零特征值的每个特征函数都与 $\varphi_0(x)$ 正交；并且这个边值问题除函数 $\varphi_0(x)$ 外，与积分方程

$$X(x)=\lambda\int_a^bG(x,\xi)X(\xi)\,\mathrm{d}\xi \tag{7.95}$$

等价。凡在 $[a,b]$ 上有二阶连续导数、满足边值条件 (7.65) 且与 $\varphi_0(x)$ 正交的任意函数，都能按积分方程 (7.95) 的特征函数系展开成绝对收敛和一致收敛的 Fourier 级数。由于积分方程 (7.95) 的所有特征函数都与 $\varphi_0(x)$ 正交，被展开函数与 $\varphi_0(x)$ 相正交的补充条件是必要的；由此也可推知，积分方程 (7.95) 的特征函数系不是完备的。

**例 2 (Legendre 方程的特征值与展开)** @241

求参数 $\lambda$ 的值，使 Legendre 方程

$$\frac{\mathrm{d}}{\mathrm{d}x}\left[(1-x^2)\frac{\mathrm{d}y}{\mathrm{d}x}\right]+\lambda y=0$$

具有在区间 $[-1,1]$ 两端都有界的解。结论为：特征值是

$$\lambda_n=n(n+1),$$

而正交标准化的特征函数是

$$\varphi_n(x)=\sqrt{\frac{2n+1}{2}}P_n(x)\qquad(n=0,1,2,\cdots),$$

其中 $P_n(x)$ 是 Legendre 多项式，且函数系 $\{\varphi_n(x)\}$ 是完备的。特别地，$\lambda=0$ 是特征值，相应的特征函数是常数 $\varphi_0(x)=\frac{1}{\sqrt2}$。在 $[-1,1]$ 上有二阶连续导数且满足 $\int_{-1}^1f(x)\,\mathrm{d}x=0$ 的函数 $f(x)$，可展开为函数系 $\varphi_n(x)$（$n=1,2,\cdots$）的绝对且一致收敛的 Fourier 级数；一般函数 $f(x)$ 经

$$f_1(x)=f(x)-\frac12\int_{-1}^1f(x)\,\mathrm{d}x$$

处理后可得到按全部 Legendre 多项式（包括 $P_0(x)=$ 常数）的展开式。

**注 (端点奇异与无穷区间情形)** @243

在不少 S–L 问题中，方程 (7.66) 的函数 $p(x)$ 在区间 $[a,b]$ 的端点处可能为零（例 2 即是这种情形），甚至函数 $q(x)$ 在端点处可能有奇性。这时，在这些端点处的边值条件应代之以未知函数在这些点为有界的条件，前面所述结论基本上依然成立；此外还会碰到在无穷区间情形的边值问题。

**例 3 (圆形膜振动的 Bessel 特征值问题)** @243

研究边缘固定的圆形膜振动时，导致如下 S–L 问题：求参数 $\lambda$ 的值，使方程

$$X''+\frac{1}{x}X'+\left(\lambda-\frac{n^2}{x^2}\right)X=0$$

有非零解，此解在 $x=0$ 处为有限，而在 $x=l$ 处等于零，其中 $n$ 为非负整数。相应的 Green 函数为：当 $n>0$ 时，

$$G(x,\xi)=\begin{cases} \dfrac{1}{2n}\left[\left(\dfrac{x}{\xi}\right)^n-(x\xi)^n\right], & x\leqslant\xi,\\ \dfrac{1}{2n}\left[\left(\dfrac{\xi}{x}\right)^n-(x\xi)^n\right], & \xi\leqslant x; \end{cases}$$

当 $n=0$ 时，

$$G(x,\xi)=\begin{cases} -\lg\xi, & x\leqslant\xi,\\ -\lg x, & \xi\leqslant x. \end{cases}$$

把边值问题化为积分方程时，所得方程的核是 $G(x,\xi)\sqrt{x\xi}$；这个积分方程的特征函数是

$$\varphi_n^{(m)}(x)=c_n\sqrt{x}J_n(\mu_m^{(n)}x),$$

其中 $J_n(x)$ 是第一类的 $n$ 阶 Bessel 函数，而 $\mu_m^{(n)}$ 是超越方程 $J_n(\mu)=0$ 的正根（$m=1,2,\cdots$）。

### 7.8 棒的横向弯曲问题中临界力的计算（p244–247）

#### 8 棒的横向弯曲问题中临界力的计算 @244

**构造 (两端受压杆的横向弯曲边值问题)** @244

在考察棒的横向弯曲问题时，棒的挠度曲线 $y=y(x)$ 满足微分方程

$$\frac{\mathrm{d}}{\mathrm{d}x}\left(EI\frac{\mathrm{d}y}{\mathrm{d}x}\right)=M,$$

其中 $E$ 是棒的弹性模量，$I$ 是棒于横坐标 $x$ 处的截面惯性矩，$M$ 是作用在相应横截面上的挠矩。研究棒的两端受压的情形，以 $P$ 表示压力，则 $M=-Py$，挠度曲线的方程是

$$\frac{\mathrm{d}}{\mathrm{d}x}\left(EI\frac{\mathrm{d}y}{\mathrm{d}x}\right)+Py=0. \tag{7.96}$$

以 $l$ 表示棒的长度。由于棒的两端在与棒垂直的方向上不移动，边值条件为

$$y(0)=y(l)=0. \tag{7.97}$$

**命题 (受压杆的积分方程与临界力)** @245

记 $\lambda=\dfrac{P}{E}$，方程 (7.96) 化为

$$\frac{\mathrm{d}}{\mathrm{d}x}\left(I\frac{\mathrm{d}y}{\mathrm{d}x}\right)+\lambda y=0.$$

以 $G(x,\xi)$ 表示算子 $L(y)=\dfrac{\mathrm{d}}{\mathrm{d}x}\left(I\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)$ 在边值条件 (7.97) 下的 Green 函数，则边值问题 (7.96) 与 (7.97) 等价于积分方程

$$y(x)-\lambda\int_0^lG(x,\xi)y(\xi)\,\mathrm{d}\xi=0. \tag{7.98}$$

任意取定压力 $P$ 时，$\lambda=\dfrac{P}{E}$ 不一定是特征值，此时相应的 $y(x)\equiv0$；只有当 $P=\lambda_nE$ 时，$y(x)$ 才能不恒等于零，这里 $\lambda_n$ 是积分方程 (7.98) 的特征值。

使棒失去稳定刚性的最小的力 $P$ 称为**临界力**，它等于棒的弹性模量 $E$ 与积分方程 (7.98) 的最小特征值 $\lambda_1$ 的乘积，即 $P=E\lambda_1$。

**命题 (最小特征值的近似公式)** @245

积分方程 (7.98) 的最小特征值 $\lambda_1$ 可按近似公式

$$\lambda_1\approx\frac{1}{\sqrt{A_2}},\qquad A_2=\int_0^l\int_0^lG^2(x,\xi)\,\mathrm{d}x\,\mathrm{d}\xi$$

确定。

**例 (锥形杆的临界力近似值)** @245

考虑棒为锥体形的情形。以 $r_0$ 和 $r_0(1+q)$（$q>0$ 是常数）表示棒两端的截面半径。在横坐标 $x$ 处的截面半径是 $r_0\left(1+\dfrac{qx}{l}\right)$，该截面的惯性矩为

$$I=\frac{\pi\gamma r_0^4}{2}(1+\alpha x)^4,$$

其中 $\gamma$ 为棒的密度，$\alpha=\dfrac{q}{l}$。相应方程化为

$$\frac{\mathrm{d}}{\mathrm{d}x}\left[(1+\alpha x)^4\frac{\mathrm{d}y}{\mathrm{d}x}\right]+\mu y=0,\qquad \mu=\frac{2\lambda}{\pi\gamma r_0^4}. \tag{7.99}$$

临界力问题等价于相应积分方程的最小特征值问题。当 $q$ 的数值较小时，略去 $q$ 的次数高于 1 的各项，得到

$$\frac{1}{\mu_1^2}\approx l^4\left(\frac{1}{90}-\frac{2q}{45}\right).$$

记

$$I_0=\frac{\pi\gamma r_0^4}{2}$$

为 $x=0$ 处棒的截面的惯性矩，则由 $\lambda=I_0\mu$ 得所求临界力的近似值为

$$\begin{aligned} P&=E\lambda_1=EI_0\mu_1=\frac{\sqrt{90}\,EI_0}{l^2}(1+2q)\\ &=\frac{9.487\,EI_0}{l^2}(1+2q). \end{aligned}$$

当 $q=0$ 时棒粗细一样、截面不变，所求临界力的近似值为

$$P=\frac{9.487\,EI_0}{l^2},$$

它比临界力的真值

$$\frac{\pi^2EI_0}{l^2}=\frac{9.897\,EI_0}{l^2}$$

要小百分之五。上面的方法也可用于求较复杂情形下的临界力。

**构造 (锥形杆边值问题的 Green 函数)** @246

对方程

$$\frac{\mathrm{d}}{\mathrm{d}x}\left[(1+\alpha x)^4\frac{\mathrm{d}y}{\mathrm{d}x}\right]=0,$$

其通积分为

$$y=c_1+\frac{c_2}{(1+\alpha x)^3}.$$

函数

$$y_1(x)=1-\frac{1}{(1+\alpha x)^3},\qquad y_2(x)=\frac{1}{(1+\alpha x)^3}-\frac{1}{(1+\alpha l)^3}$$

分别满足边值条件 $y_1(0)=0$ 与 $y_2(l)=0$。取

$$c=3\alpha\left(1-\frac{1}{(1+\alpha l)^3}\right),$$

则所求 Green 函数为

$$G(x,\xi)=\begin{cases} \dfrac{1}{c}\left[1-\dfrac{1}{(1+\alpha x)^3}\right]\left[\dfrac{1}{(1+\alpha\xi)^3}-\dfrac{1}{(1+\alpha l)^3}\right], & 0\leqslant x\leqslant\xi,\\ \dfrac{1}{c}\left[1-\dfrac{1}{(1+\alpha\xi)^3}\right]\left[\dfrac{1}{(1+\alpha x)^3}-\dfrac{1}{(1+\alpha l)^3}\right], & \xi\leqslant x\leqslant l. \end{cases}$$

于是，方程 (7.99) 在边值条件 (7.97) 下的临界力问题等价于求积分方程

$$y(x)-\mu\int_0^lG(x,s)y(s)\,\mathrm{d}s=0 \tag{7.100}$$

的最小特征值问题，并可近似取

$$\frac{1}{\mu_1^2}\approx\int_0^l\int_0^lG^2(x,\xi)\,\mathrm{d}x\,\mathrm{d}\xi.$$

### 第7章 习题（p255–256）

**习题 1 (求球壳电场与单层位势)** @255

求以常数密度 $\rho_0$ 均匀分布在半径为 $R$ 的球壳上的电荷所产生的电场强度及单层位势.

**习题 2 (求圆盘偶极子的双层位势)** @255

求以常数极化密度 $\omega_0$ 分布在圆盘 $z=0$，$x^2+y^2\leqslant R^2$ 上的偶极子所产生的双层位势.

**习题 3 (求单位球的体位势)** @255

求具有常数电荷密度 $\rho_0$ 的单位球所产生的体位势.

**习题 4 (证明球面是李雅普诺夫闭曲面)** @255

试证明：球面是一个 Ляпунов 闭曲面.

**习题 5 (证明双层位势的间断性)** @255

设 $L$ 是一条足够光滑的平面闭曲线. 试证明：平面双层位势

$$u(M)=\int_L \tau(A)\frac{\cos(r_{AM},n_A)}{r_{AM}}\,\mathrm{d}l_A$$

在 $L$ 上有第一类间断点. 如以 $u_I(P)$ 和 $u_E(P)$ 分别表示当点 $M$ 从 $L$ 的内部和外部趋于点 $P\in L$ 时上述积分的极限，以 $u(P)$ 表示上述积分当点 $M=P\in L$ 时的值，则下式成立：

$$\begin{aligned}u_I(P)&=u(P)-\pi\tau(P);\\ u_E(P)&=u(P)+\pi\tau(P).\end{aligned}$$

**习题 6 (将狄利克雷问题化为积分方程)** @255

利用平面双层位势的间断性，将求解平面 Laplace 方程的 Dirichlet 问题化为相应的积分方程.

**习题 7 (求上半空间的狄利克雷问题)** @255

利用位势理论，将上半空间区域的 Laplace 方程的 Dirichlet 问题化为积分方程，并求出此问题的解. 已知在平面 $z=0$ 上的边界条件是

$$u\big|_{z=0}=f(x,y),\quad \lim_{r\to\infty}f(x,y)=0\quad (r^2=x^2+y^2).$$

**习题 8 (证明体位势满足泊松方程)** @255

假设函数 $F(x,y,z)$ 在区域 $D$ 内具有一阶连续偏导数，试证明：积分

$$u(M)=\iiint_D \frac{F(P)}{r_{MP}}\,\mathrm{d}\Omega_P$$

在区域 $D$ 内满足方程

$$\left(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\right)u(M)=-4\pi F(M),$$

其中点 $M$ 的坐标为 $(x,y,z)$，$r_{MP}$ 表示点 $M$ 和点 $P$ 间的距离.

**习题 9 (求边值问题的格林函数)** @255

求微分方程边值问题

$$\begin{cases}\dfrac{\mathrm{d}^4y}{\mathrm{d}x^4}=f(x), & -\dfrac{1}{2}<x<\dfrac{1}{2};\\[4pt] y\left(-\dfrac{1}{2}\right)=y'\left(-\dfrac{1}{2}\right)=y\left(\dfrac{1}{2}\right)=y'\left(\dfrac{1}{2}\right)=0.\end{cases}$$

的 Green 函数，并将此边值问题化为积分方程.

**习题 10 (求四阶边值问题的特征值)** @256

求特征值问题

$$\begin{cases}\dfrac{\mathrm{d}^4y}{\mathrm{d}x^4}=Ay & (A\ \text{为参数});\\[4pt] y\left(-\dfrac{1}{2}\right)=y'\left(-\dfrac{1}{2}\right)=y\left(\dfrac{1}{2}\right)=y'\left(\dfrac{1}{2}\right)=0.\end{cases}$$

的所有特征值和特征函数，并证明特征函数全体构成完备系.

**习题 11 (将史特姆-刘维尔问题化为积分方程)** @256

将 Sturm-Liouville 问题

$$\begin{cases}\dfrac{\mathrm{d}}{\mathrm{d}x}\left(x\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)+\left(\lambda x-\dfrac{n^2}{x}\right)y=0;\\[4pt] y(0)\ \text{有界},\quad y(1)=0.\end{cases}$$

化为积分方程，并由此推出 $n$ 阶 Bessel 函数 $J_n(\mu_m^{(n)}x)$（$m=1,2,\cdots$）全体构成带权 $x$ 的正交系，这里 $\mu_m^{(n)}$ 是 $n$ 阶 Bessel 函数 $J_n$ 的第 $m$ 个零点.

**习题 12 (证明边值问题特征函数完备)** @256

设区域 $\Omega$ 是由 Ляпунов 闭曲面 $\partial\Omega$ 所围成的.

1) 试证明：边值问题

$$\begin{cases}\dfrac{\partial^2 u}{\partial x^2}+\dfrac{\partial^2 u}{\partial y^2}+\dfrac{\partial^2 u}{\partial z^2}+\lambda u=0,\\[4pt] u\big|_{\partial\Omega}=0.\end{cases}$$

的所有特征函数构成正交完备系；

2) 当区域 $\Omega$ 的界面 $\partial\Omega$ 是单位球面时，推出上列边值问题的特征函数所满足的积分方程.

## 第8章 附录A 线性积分方程的数值解法

### 8.1 线性积分方程的数值解法（p257–269）

**注 (两种 Fredholm 方程的数值求解)** @257

考察形如

$$y(t)=f(t)+\int_a^b K(t,s)y(s)\,\mathrm{d}s\qquad (a\leqslant t\leqslant b) \tag{A.1}$$

的第二种 Fredholm 积分方程，其中 $f(t)$ 是非齐次项，$K(t,s)$ 是方程 (A.1) 的核，区间 $[a,b]$ 有限。函数空间一般取为连续函数空间 $C[a,b]$，或平方绝对可积空间 $L_2[a,b]$；其选取取决于特定的积分方程和特定的数值解法，最常用的是 Lagrange 多项式内插法。类似的方法也可用于讨论第一种 Fredholm 积分方程

$$\int_a^b K(t,s)y(s)\,\mathrm{d}s=f(t)\qquad (a\leqslant t\leqslant b) \tag{A.2}$$

的数值求解。上述讨论均在假设方程存在唯一解、$f(t)$ 与 $y(t)$ 属于所考虑的函数空间、积分

$$Ky=\int_a^b K(t,s)y(s)\,\mathrm{d}s\qquad (a\leqslant t\leqslant b)$$

也属于同一空间且为该空间的线性紧算子这一条件下进行。特别对于第一种方程 (A.2)，若算子 $Ky$ 不是紧的，则方程 (A.2) 的解可能是不稳定的，因此讨论它的数值解，一般都假设在紧集上考虑才有实际意义（参见本书附录 B）。

**构造 (区间化为 $[-1,1]$)** @258

为构造近似解的迫近格式简便起见，一般取有限数 $a$ 与 $b$ 为 $a=-1$，$b=1$；不然的话，只要作代换

$$s=\frac{a+b+\sigma(b-a)}{2},\qquad t=\frac{a+b+\tau(b-a)}{2}$$

即可达到要求。

#### 1 应用多项式内插法解第二种 Fredholm 积分方程 @258

**注 (第二种 Fredholm 方程的标准形式)** @258

设有第二种 Fredholm 积分方程

$$y(t)=f(t)+\int_{-1}^{1}K(t,s)y(s)\,\mathrm{d}s\qquad (t\in[-1,1]), \tag{A.3}$$

其中非齐次项 $f(t)$ 是定义在 $[-1,1]$ 上的连续函数，核 $K(t,s)$ 是连续的，也可为弱奇性的。

**构造 (弱奇性核的分解)** @258

对于弱奇性核 $K(t,s)$，通常又可以表示成

$$K(t,s)=h(t,s)m(t,s), \tag{A.4}$$

这里 $m(t,s)$ 是变量 $t,s\in[-1,1]$ 的连续函数，$h(t,s)$ 是弱奇性的，如可取为

$$\log|t-s|,\quad |t-s|^\alpha\ (\alpha>-1),\quad \theta(t-s)\quad(\theta(t-s)\text{ 为阶梯函数}), \tag{A.5}$$

更一般地，有

$$K(t,s)=\sum_{r=1}^{N}h_r(t,s)m_r(t,s), \tag{A.6}$$

其中 $m_r(t,s)$ 是连续函数，$h_r(t,s)$ 是弱奇性的。

**命题 (核函数条件与积分算子的全连续性)** @259

假设函数 $h(t,s)$（或更一般情形的每个函数 $h_r(t,s)$）满足下面的两个条件：

$$\text{(i)}\quad \sup_{t\in[-1,1]}\int_{-1}^{1}|h(t,s)|^p\,\mathrm{d}s<\infty,\quad p>1, \tag{A.7}$$

$$\text{(ii)}\quad \lim_{t\to a}\int_{-1}^{1}|h(t,s)-h(a,s)|^p\,\mathrm{d}s=0,\quad a\in[-1,1]. \tag{A.8}$$

在条件 (i)、(ii) 下，积分算子

$$Ky(t)=\int_{-1}^{1}K(t,s)y(s)\,\mathrm{d}s=\int_{-1}^{1}h(t,s)m(t,s)y(s)\,\mathrm{d}s$$

在连续函数空间 $C[-1,1]$ 中是列紧的，即它是关于 $y\in C[-1,1]$ 的全连续算子。

**命题 (齐次方程仅有零解时的可解性)** @259

又设方程 (A.3) 的齐次方程只有零解，这时对任意的自由端 $f(t)$，非齐次方程 (A.3) 都有唯一解，于是由 (A.3) 可得

$$y=(I-K)^{-1}f,$$

其中 $I$ 是恒等算子，$(I-K)^{-1}$ 是空间 $C[-1,1]$ 中的线性有界算子。

**构造 (Чебышев 插值节点)** @259

固定 $t$，引进内插多项式逼近 $m(t,s)y(s)$，内插点取 Чебышев（Chebyshev）点

$$s_{ni}=\cos\frac{2i-1}{2n}\pi\qquad (1\leqslant i\leqslant n) \tag{A.9}$$

或

$$s_{ni}=\cos\frac{i-1}{n-1}\pi\qquad (1\leqslant i\leqslant n). \tag{A.10}$$

**构造 (Lagrange 内插多项式)** @259

对给定的 $y\in C[-1,1]$，置 $P_n y$ 表示次数小于 $n$ 的唯一多项式，它满足

$$P_n y(s_{ni})=y(s_{ni})\qquad (1\leqslant i\leqslant n),$$

这里 $P_n y$ 是 Lagrange 多项式

$$P_n y(s)=\sum_{i=1}^{n}l_{ni}(s)y(s_{ni}), \tag{A.11}$$

其中

$$l_{ni}(s)=\frac{(s-s_{n1})(s-s_{n2})\cdots(s-s_{n(i-1)})(s-s_{n(i+1)})\cdots(s-s_{nn})}{(s_{ni}-s_{n1})(s_{ni}-s_{n2})\cdots(s_{ni}-s_{n(i-1)})(s_{ni}-s_{n(i+1)})\cdots(s_{ni}-s_{nn})}.$$

显然，$l_{ni}(s)$ 是次数小于 $n$ 的唯一多项式，而且

$$l_{ni}(s_{nj})=\delta_{ij}=\begin{cases}1,& i=j,\\ 0,& i\neq j.\end{cases}$$

**构造 (近似积分方程)** @260

将以上表达式应用于方程 (A.3)，把变量 $t$ 作为参数，并记

$$b_t(s)=b(t,s)=m(t,s)y(s),$$

于是有

$$P_n b_t(s)=\sum_{i=1}^{n}l_{ni}(s)b_t(s_{ni})=\sum_{i=1}^{n}l_{ni}(s)b(t,s_{ni}) \tag{A.12}$$

且当 $s=s_{ni}$ 时，有

$$P_n b_t(s_{ni})=b(t,s_{ni})=m(t,s_{ni})y(s_{ni}).$$

带有核 (A.4) 的积分方程 (A.3) 可用下面的近似方程来逼近：

$$y_n(t)=f(t)+\int_{-1}^{1}h(t,s)P_n(my_n)(s)\,\mathrm{d}s,\quad t\in[-1,1] \tag{A.13}$$

且关于 $t$ 一致地成立

$$\lim_{n\to\infty}y_n(t)=y(t),$$

这里 $y(t)$ 和 $y_n(t)$ 分别表示方程 (A.3) 和它的近似方程 (A.13) 的解。

**构造 (近似方程的求积形式与权)** @260

在实际应用中，近似方程 (A.13) 由于 (A.12) 又可写成

$$y_n(t)=f(t)+\sum_{i=1}^{n}w_{ni}(t)m(t,s_{ni})y_n(s_{ni})\qquad (1\leqslant i\leqslant n), \tag{A.14}$$

其中权

$$w_{ni}(t)=\int_{-1}^{1}h(t,s)l_{ni}(s)\,\mathrm{d}s\qquad (1\leqslant i\leqslant n). \tag{A.15}$$

由此可见，原方程中的被积函数 $h(t,s)$ 被适当地处理后，权可以用适当方法求得；近似方程 (A.14) 归结为一个代数方程组，从而方程 (A.3) 可用数值方法求得近似解。

**定理 1** @260

若 $f(t)$ 和 $m(t,s)$ 是连续函数，且对某个 $p>1$，$h(t,s)$ 同时满足条件 (A.7) 和 (A.8)，则对足够大的 $n$，近似方程 (A.13) 存在唯一的连续解 $y_n(t)$，且当 $n\to\infty$ 时，$y_n(t)$ 一致收敛于 $y(t)$。

**构造 (近似方程的算子形式)** @261

将近似方程 (A.13) 简写成

$$y_n=f+K_n y_n,\qquad K_n g=\int_{-1}^{1}h(t,s)P_n(m_t g)(s)\,\mathrm{d}s, \tag{A.16}$$

可以证明 $K_n g$ 是把空间 $C[-1,1]$ 映照到自身的线性有界算子，而且是关于 $n$ 的整体紧算子。

**命题 (Chebyshev 插值多项式的平均收敛)** @261

对于以 Чебышев 点 (A.9) 或 (A.10) 为插值点的 Lagrange 多项式，当 $g(t)\in C[-1,1]$ 时，恒有

$$\lim_{n\to\infty}\|P_n g-g\|_q=\lim_{n\to\infty}\left[\int_{-1}^{1}|P_n g(s)-g(s)|^q(1-s^2)^{-\frac12}\,\mathrm{d}s\right]^{\frac1q}=0, \tag{A.17}$$

它对任意正数 $q$ 均成立。以 $\|\cdot\|_q$ 表示带权 $L_q$ 的模

$$\|g\|_q=\left[\int_{-1}^{1}|g(s)|^q(1-s^2)^{-\frac12}\,\mathrm{d}s\right]^{\frac1q},$$

相应的空间记为 $C_q[-1,1]$。

**命题 (插值算子的范数估计)** @261

由此不难推出，$P_n g$ 是一个映射 Banach 空间 $C[-1,1]$ 到 $C_q[-1,1]$ 的线性有界算子，故存在正常数 $M$，使得

$$\|P_n g\|_q\leqslant M\|g\|,\quad g\in C[-1,1]. \tag{A.18}$$

特别当 $g(s)=b_t(s)=b(t,s)$，$t$ 为第二个变量，但设 $b(t,s)$ 是同时关于 $t$、$s$ 的连续函数，则由 (A.18) 得

$$\|P_n b_t\|_q\leqslant M\|b_t\|,\qquad \sup_{t\in[-1,1]}\|P_n b_t\|_q\leqslant M\|b\|, \tag{A.19}$$

其中

$$\|b\|=\sup_{t\in[-1,1]}\|b_t\|=\sup_{t,s\in[-1,1]}|b(t,s)|.$$

**命题 (插值多项式关于参数 $t$ 的一致收敛)** @261

另外，由 (A.17) 得知，对于固定的 $t$，有

$$\lim_{n\to\infty}\|P_n b_t-b_t\|_q=0,\quad t\in[-1,1]. \tag{A.20}$$

进一步，(A.20) 关于 $t$ 是一致收敛的，即有

$$\lim_{n\to\infty}\sup_{t\in[-1,1]}\|P_n b_t-b_t\|_q=0. \tag{A.21}$$

这是因为

$$\|P_n(b_t-b_{t'})\|_q\leqslant M\|b_t-b_{t'}\|\leqslant M\sup_{s\in[-1,1]}|b(t,s)-b(t',s)|,$$

注意到 $b(t,s)$ 是同时关于变量 $t$、$s$ 的连续函数，故对任意的 $\varepsilon>0$，存在 $\delta>0$，$\delta$ 不依赖于 $n$，使得对一切 $t,t'$，当 $|t'-t|\leqslant\delta$ 时，有

$$\|P_n b_t-P_n b_{t'}\|_q<\varepsilon.$$

换言之，序列 $P_n b_t$ 是一个等度连续序列，它映照空间 $C[-1,1]$ 到 $C_q[-1,1]$；由列紧度量空间到另一度量空间的等度连续序列概收敛必一致收敛，即 (A.21) 关于 $t$ 一致地成立。

**命题 (核函数 $h$ 的 $L_p$ 连续模估计)** @262

关于 $h(t,s)$ 还有这样的性质：

$$\lim_{\delta\to0}\sup_{|t-t'|<\delta}\int_{-1}^{1}|h(t,s)-h(t',s)|^p\,\mathrm{d}s=0. \tag{A.22}$$

这是因为条件 (A.7) 保证了 $h_t(s)=h(t,s)\in L_p[-1,1]$ 对一切参数 $t$ 均成立，$h_t$ 表示一个空间 $[-1,1]$ 到 $L_p[-1,1]$ 的连续映射；从一个紧的度量空间到另一个度量空间的连续映射必是一致连续的，因此 (A.22) 成立。

**命题 (算子 $K_n$ 的范数估计与收敛)** @262

记 $A=\sup\limits_{t\in[-1,1]}\left[\int_{-1}^{1}|h(t,s)|^p\,\mathrm{d}s\right]^{\frac1p}<\infty$，$d\mu=(1-s^2)^{-\frac12}\,\mathrm{d}s$。应用 Hölder 不等式可得

$$\|K_n g\|\leqslant A\sup_{t\in[-1,1]}\|P_n(m_t g)\|_q, \tag{A.23}$$

联系 (A.18) 式，又得

$$\|K_n g\|\leqslant AM\|m\|\cdot\|g\|. \tag{A.24}$$

同样又有

$$\|K_n g-Kg\|\leqslant A\sup_{t\in[-1,1]}\|P_n(m_t g)-m_t g\|_q.$$

于是由 (A.21) 可知，当 $n\to\infty$ 时，上式右端收敛于零，即 $K_n g$ 一致收敛于 $Kg$。

**命题 (算子族 $\{K_n\}$ 的整体紧性)** @263

算子集合 $\{K_n\}$ 是整体紧的，即集合

$$S=\{K_n g,\ n\geqslant1,\ g\in B\}$$

在 $C[-1,1]$ 中有紧闭包，其中 $B$ 是 $C[-1,1]$ 中的闭单位球。由 (A.24) 知 $S$ 是整体有界的；此外对任意的 $t,t'\in[-1,1]$ 和 $g\in B$，有

$$|K_n g(t)-K_n g(t')|\leqslant AM\|m_t-m_{t'}\|+M\|m\|\left[\int_{-1}^{1}|h(t,s)-h(t',s)|^p\,\mathrm{d}s\right]^{\frac1p},$$

上式右端是 $t$ 的连续函数且在 $[-1,1]$ 上一致连续，故对任意的 $\varepsilon>0$，存在与 $n$ 无关的 $\delta>0$，使当 $|t-t'|<\delta$ 时 $|K_n g(t)-K_n g(t')|<\varepsilon$，即 $K_n g$ 是整体等度连续的。因此根据 Arzelà–Ascoli 定理，$S$ 是紧的，即 $K_n g$ 是整体紧算子。

**命题 (逆算子的一致有界性)** @263

基于上述结果，必存在正整数 $n_0$ 和正数 $c$，使得对任意的 $n>n_0$，近似方程 (A.13) 有唯一解 $y_n$，并且

$$\|(I-K_n)^{-1}\|\leqslant c$$

成立。

**命题 (近似解的误差估计)** @264

由

$$y_n=f+K_n y_n,\qquad y=f+Ky \tag{A.25}$$

得到

$$y_n-K_n y_n=y-Ky,\qquad y_n=(I-K_n)^{-1}[(K_n-K)y+y-K_n y],\qquad y_n-y=(I-K_n)^{-1}(K_n-K)y.$$

由此有

$$\|y_n-y\|\leqslant\|(I-K_n)^{-1}\|\cdot\|K_n y-Ky\|\leqslant C\|K_n y-Ky\|. \tag{A.26}$$

因此，当 $n\to\infty$ 时，上式右端收敛于零。

**算法 (求近似解的线性代数方程组)** @264

基于上述定理，可以用近似方程 (A.13) 或 (A.14) 来求方程 (A.3) 的近似解。在 (A.14) 右端出现的 $y_n(s_{ni})$ 预先不知道，但在置 $t=s_{nj}$（$1\leqslant j\leqslant n$）以后，可得关于这些数量的一组 $n$ 个线性代数方程

$$\sum_{i=1}^{n}[\delta_{ij}-w_{ni}(s_{nj})m(s_{nj},s_{ni})]y_n(s_{ni})=f(s_{nj})\qquad (1\leqslant j\leqslant n). \tag{A.27}$$

上式给出了一个较方便的方法，以求近似解 $y_n(t)$ 在 $[-1,1]$ 内的任意点的值的内插公式。

**构造 (权的 Чебышев 多项式表示)** @264

权的决定还可通过引进 Чебышев 多项式 $T_j(t)$，$T_j(\cos\theta)=\cos j\theta$，使得对于取内插点 (A.9)，有

$$l_{ni}(s)=\frac{2}{\pi}\sum_{j=0}^{n-1}T_j(s)T_j(s_{ni}),$$

相应的权 $w_{ni}(t)$ 为

$$w_{ni}(t)=\frac{2}{\pi}\sum'_{j=0}^{n-1}a_j(t)T_j(s_{ni}), \tag{A.28}$$

这里和号 $\sum'$ 表示在和式的第一项只取它的 $\frac12$。对于取内插点 (A.10)，有

$$w_{ni}(t)=\frac{2\beta_{ni}}{n-1}\sum''_{j=0}^{n-1}a_j(t)T_j(s_{ni}), \tag{A.29}$$

其中和号 $\sum''$ 表示第一项和最后一项都只取它的 $\frac12$，且

$$\beta_{n1}=\beta_{nn}=\frac12,\qquad \beta_{ni}=1\quad(2\leqslant i\leqslant n-1).$$

又，在这两种情形下，均有

$$a_j(t)=\int_{-1}^{1}h(t,s)T_j(s)\,\mathrm{d}s\qquad (j\geqslant0). \tag{A.30}$$

#### 2 应用多项式内插法解第一种 Fredholm 积分方程 @265

**构造 (第一种 Fredholm 方程与近似解序列)** @265

考察第一种 Fredholm 积分方程

$$\int_{-1}^{1}K(t,s)y(s)\,\mathrm{d}s=f(t),\quad t\in[-1,1], \tag{A.31}$$

这里对核 $K(t,s)$ 及自由端 $f(t)$ 的假设和第 1 节中的假设一样。也可同样取内插点为 Чебышев 点 (A.9) 和 (A.10)，并引进 Lagrange 内插多项式 (A.11)，于是对积分方程 (A.31) 可以构造如下的近似解序列：

$$y_{n+1}(t)=y_n(t)+\lambda\left[f(t)-\int_{-1}^{1}K(t,s)y_n(s)\,\mathrm{d}s\right],\quad \text{实数 }\lambda\neq0. \tag{A.32}$$

显然，若 $y_n(t)$ 一致收敛于 $y(t)$，则 $y(t)$ 便是方程 (A.31) 的解。因此，同样可以考虑用以下的近似方程

$$y_{n+1}(t)=y_n(t)+\lambda\left[f(t)-\int_{-1}^{1}h(t,s)P_n(my_n)(s)\,\mathrm{d}s\right], \tag{A.33}$$

或

$$y_{n+1}(t)=y_n(t)+\lambda\left[f(t)-\int_{-1}^{1}h(t,s)\sum_{i=1}^{n}l_{ni}(s)m(t,s_{ni})y_n(s_{ni})\,\mathrm{d}s\right] \tag{A.34}$$

来逼近积分方程 (A.31)。

**定理 2** @266

若 $f(t)$ 和 $m(t,s)$ 是连续函数，$h(t,s)$ 满足条件 (A.7) 与 (A.8)，且方程 (A.31) 存在唯一的连续解 $y(t)$，则由 (A.33) 或 (A.34) 决定的近似解序列 $y_n(t)$ 按 $L_p[-1,1]$（$p>1$）的范数强收敛于 $y(t)$；特别是，若适当地选取参数 $\lambda$，则可使得 $y_n(t)$ 一致收敛于 $y(t)$。

**命题 (迭代误差的递推估计)** @266

对一切 $g(t)\in C[-1,1]$，有

$$\lim_{n\to\infty}\|K_n g-Kg\|_C=0. \tag{A.35}$$

将近似方程 (A.33) 简记为

$$y_{n+1}=y_n+\lambda(f-K_n y_n),\qquad f=Ky, \tag{A.36}$$

于是有

$$(I-\lambda K_n)y_n=y_{n+1}-y+(I-\lambda K)y. \tag{A.37}$$

当 $n$ 取得足够大时，有 $\|(I-K_n)^{-1}\|_C\leqslant M$。于是由 (A.37) 得

$$y_n-y=(I-\lambda K_n)^{-1}(y_{n+1}-y)+(I-\lambda K_n)^{-1}\lambda(K_n-K)y, \tag{A.38}$$

进而有估计式

$$\|(y_n-y)-(I-\lambda K_n)^{-1}(y_{n+1}-y)\|_C\leqslant\|(I-\lambda K_n)^{-1}\|_C|\lambda|\cdot\|(K_n-K)y\|_C\leqslant|\lambda|M\|(K_n-K)y\|_C\to0\quad(n\to\infty),$$

或写成

$$\|y_{n+1}-y-(I-\lambda K_n)(y_n-y)\|_C\to0\quad(n\to\infty). \tag{A.39}$$

换言之，函数序列 $y_{n+1}(t)-y(t)-(I-\lambda K_n)(y_n(t)-y(t))$ 在 $[-1,1]$ 上一致收敛于零。

**命题 (近似解序列的 $L_p$ 强收敛性)** @268

在定理 2 的条件下，近似解序列 $\{y_n(t)\}$ 按 $C[-1,1]$ 的范数关于 $n$ 一致有界，且近似方程 (A.33) 或 (A.34) 的解 $y_n(t)$ 按 $L_p[-1,1]$ 的范数强收敛于原方程 (A.31) 的解 $y(t)$。

**命题 (参数 $\lambda$ 足够小时的一致收敛估计)** @268

逆算子 $(I-\lambda K_n)^{-1}$ 的模的上界 $M$ 一般又是依赖于参数 $\lambda$ 的，不妨记为 $M_\lambda$。这时若适当选择足够小的 $\lambda$，使得

$$\|(I-\lambda K_n)^{-1}\|_C\leqslant M_\lambda,\qquad 0<M_\lambda<1, \tag{A.45}$$

则由 (A.38) 可得估计式

$$(1-M_\lambda)\|y_n-y\|_C\leqslant M_\lambda\|y_{n+1}-y_n\|_C+|\lambda|M_\lambda\|(K_n-K)y\|_C. \tag{A.46}$$

而

$$y_{n+1}-y_n=\lambda(Ky-K_n y_n)=\lambda(f-K_n y_n),$$

且 $K_n y_n$ 是紧的，故存在子序列 $y_{n_\nu+1}-y_{n_\nu}$ 按 $C[-1,1]$ 的范数一致收敛。根据前已证得的 $y_n$ 按 $L_p$ 的范数收敛，可知 $y_{n_\nu+1}-y_{n_\nu}$ 一致收敛于零，于是由 (A.46) 推得 $(1-M_\lambda)\|y_{n_\nu}-y\|_C\to0$，即

$$\|y_{n_\nu}-y\|_C\to0\quad(n_\nu\to\infty). \tag{A.47}$$

这说明从 $\{y_n\}$ 中任取一子序列 $\{y_m\}$，必有新的子序列 $\{y_{n_\nu}\}\subset\{y_m\}$，使得 $y_{n_\nu}(t)$ 一致收敛于 $y(t)$；换言之，连续函数序列 $\{y_n\}$ 的任意子序列都一致收敛于连续函数 $y(t)$，则 $y_n(t)$ 必一致收敛于 $y(t)$。

**算法 (第一种 Fredholm 方程的迭代求积公式)** @269

基于这一定理，可用逼近公式

$$y_{n+1}(t)=y_n(t)+\lambda\left[f(t)-\int_{-1}^{1}h(t,s)\sum_{i=1}^{n}l_{ni}(s)m(t,s_{ni})y_n(s_{ni})\,\mathrm{d}s\right] \tag{A.48}$$

求第一种 Fredholm 方程 (A.31) 的近似解。若将 (A.48) 写成

$$y_{n+1}(t)=y_n(t)+\lambda\left[f(t)-\sum_{i=1}^{n}w_{ni}(t)m(t,s_{ni})y_n(s_{ni})\right]\qquad (1\leqslant i\leqslant n), \tag{A.49}$$

其中权

$$w_{ni}(t)=\int_{-1}^{1}h(t,s)l_{ni}(s)\,\mathrm{d}s,$$

并令 $t=s_{nj}$，则有

$$y_{n+1}(s_{nj})=y_n(s_{nj})+\lambda\left[f(s_{nj})-\sum_{i=1}^{n}w_{ni}(s_{nj})m(s_{nj},s_{ni})y_n(s_{ni})\right]. \tag{A.50}$$

这里权的决定仍按 §1 节的做法，通过 Чебышев 多项式 $T_j(t)$ 给出。应用 (A.49) 或 (A.50)，可以求方程 (A.31) 的数值解，且随着分点 $s_{ni}$ 的增多，近似解也愈来愈接近于真解。

## 第9章 附录B 第一种 Fredholm 积分方程的不适定性

### 9.1 第一种 Fredholm 积分方程的不适定性（p270–279）

#### 1 引言 @270

**例 (第一种 Fredholm 方程解的不稳定性)** @270

在不少实际问题中出现的第一种 Fredholm 积分方程

$$kg\equiv\int_a^b k(x,y)g(y)\,\mathrm{d}y=f(x)\qquad (c\leqslant x\leqslant d) \tag{B.1}$$

是典型的不适定的一个例子。方程 (B.1) 中的 $k(x,y)$ 是变量 $x$（$c\leqslant x\leqslant d$）和 $y$（$a\leqslant y\leqslant b$）的已知函数，右端 $f(x)$ 是给定在空间 $F$ 中的函数，而 $g(y)$ 是空间 $G$ 中的未知函数。积分方程 (B.1) 的解一般是不存在的；即使存在，也不一定唯一；现在还要指出，解即使存在且唯一，一般也不具有稳定性，即当右端函数 $f(x)$ 有微小的变化时，相应的解不一定也是微小变化的。

假设在连续函数空间 $C[a,b]$ 中求方程 (B.1) 的解 $g(y)$，方程右端的偏差以空间 $L_2[c,d]$ 的模度量

$$\rho_F(f_1,f_2)=\left[\int_c^d|f_1(x)-f_2(x)|^2\,\mathrm{d}x\right]^{\frac12},$$

而对相应解的偏差按空间 $C[a,b]$ 的模度量

$$\rho_G(g_1,g_2)=\max_{y\in[a,b]}|g_1(y)-g_2(y)|, \tag{B.2}$$

这里 $g_1(y)$ 和 $g_2(y)$ 分别是方程 (B.1) 对应于右端 $f_1(x)$ 和 $f_2(x)$ 的解。于是，函数

$$g_2(y)=g_1(y)+N\sin\omega y$$

是积分方程

$$\int_a^b k(x,y)g_2(y)\,\mathrm{d}y=f_2(x)$$

的解，这里

$$f_2(x)=f_1(x)+N\int_a^b k(x,y)\sin\omega y\,\mathrm{d}y,$$

而 $N$、$\omega$ 都是常数。对于任意 $N$，当 $\omega$ 足够大时，量

$$\rho_F(f_1,f_2)=|N|\left\{\int_c^d\left[\int_a^b k(x,y)\sin\omega y\,\mathrm{d}y\right]^2\mathrm{d}x\right\}^{\frac12} \tag{B.3}$$

可任意小，但是 $g_1(y)$ 和 $g_2(y)$ 按度量 (B.2) 的偏差

$$\rho_G(g_1,g_2)=\max_{y\in[a,b]}|g_1(y)-g_2(y)|=\max_{y\in[a,b]}|N\sin\omega y|=|N|$$

却可以任意大。若按空间 $L_2[a,b]$ 度量

$$\rho_G(g_1,g_2)=\left\{\int_a^b|g_1(y)-g_2(y)|^2\,\mathrm{d}y\right\}^{\frac12}$$

来计算 $g_2(y)$ 和 $g_1(y)$ 的偏差，则

$$\rho_G(g_1,g_2)=|N|\left\{\int_a^b\sin^2\omega y\,\mathrm{d}y\right\}^{\frac12}=|N|\left\{\frac{b-a}{2}-\frac{1}{2\omega}\sin\omega(b-a)\cos\omega(b+a)\right\}^{\frac12}. \tag{B.4}$$

因此，常数 $N$ 和 $\omega$ 可如此选取，使 $f_1(x)$ 和 $f_2(x)$ 的偏差 (B.3) 不管如何小，按 (B.4) 计算得到的相应解 $g_1(y)$ 和 $g_2(y)$ 的偏差可以任意大。

**注 (由近似右端求近似解的两个问题)** @271

方程 (B.1) 中，右端函数 $f(x)$ 由所描述的物理现象的原始资料所决定，一般由实验测定到，记为 $f_1(x)$；$f_1(x)$ 同精确值 $f_T(x)$ 可以相当（在某种度量意义下）接近。因此产生了两个问题：其一，能否以方程

$$kg=f_1(x) \tag{B.5}$$

的解 $g_1(y)$ 作为方程 $kg_T=f_T(x)$ 的（精确）解 $g_T(y)$ 的近似值？要方程 (B.5) 有解，只有在 $f_1(x)\in kG$ 时才有可能；如果 (B.5) 中的 $k(x,y)$ 关于 $x$ 连续且有连续导数 $\frac{\partial k}{\partial x}$，而测量到的 $f_1(x)$ 仅是连续函数、在某些点无导数，则方程 (B.5) 在经典意义下就不可解，必须把解的概念进行扩充，引进某种适宜的广义解。其二，在引进广义解时，必须考虑到解的算法应保证在原始资料 $f(x)$ 变化不大的情况下，相应的解能具有稳定的特性；这就要另外寻找求得稳定解的方法。

**定义 1 (广义解)** @272

考虑算子方程

$$kg=f, \tag{B.6}$$

其中元素 $f$ 在空间 $F$ 内，是已知的，待定的元素 $g$ 在空间 $G$ 内，$k$ 是一个算子；积分方程 (B.1) 是线性积分算子的情形。设 $F$ 和 $G$ 都是度量空间。方程 (B.6) 在空间 $G$ 内的广义解是指 $G$ 中的这样的元素 $\tilde g$，它使泛函 $\rho_F(kg,f)$ 达到下确界：

$$\rho_F(k\tilde g,f)=\inf_{g\in G}\rho_F(kg,f),$$

这里 $\rho_F$ 表示空间 $F$ 的度量。如果当 $f=f_1$ 时方程 (B.6) 有通常意义下的（经典）解 $g_1\in G$，则它与方程 $kg=f_1$ 的广义解是一致的，且有

$$\rho_F(kg_1,f_1)=0.$$

**定义 2 (解在空间对上的稳定性)** @272

设对每个元素 $f\in F$，方程 (B.6) 在空间 $G$ 中存在唯一的解 $g=S(f)$ 与之对应。如果对于任意 $\varepsilon>0$，皆存在 $\delta(\varepsilon)>0$，只要 $\rho_F(f_1,f_2)<\delta(\varepsilon)$，就有

$$\rho_G(g_1,g_2)<\varepsilon,$$

这里 $g_1=S(f_1)$，$g_2=S(f_2)$，$f_1,f_2\in F$，$g_1,g_2\in G$，而 $\rho_G$ 表示空间 $G$ 的度量，我们就说，方程 (B.6) 在空间 $G$ 内按原始资料 $f\in F$ 确定的解 $g=S(f)$ 在空间对 $(G,F)$ 上稳定。

**注 (稳定性对度量的依赖)** @273

空间 $F$ 和 $G$ 的度量在这里是作为描述空间 $F$ 和 $G$ 的邻域的一种表达方式，用来反映元素的邻近程度。按定义 2，稳定性的要求是同空间的“度量”有关的：同一个问题在一种“度量”中是稳定的，在另一种“度量”中可能不稳定。例如，设 $f(x)$ 为近似已知，记为 $f_1(x)$，$x\in[a,b]$，求其导数。设 $g_1(x)$ 是 $f_1(x)$ 的导函数。对任意常数 $\omega$，函数 $f_2(x)=f_1(x)+N\sin\omega x$ 按 $C$ 度量 (B.2) 与 $f_1(x)$ 相差 $|N|$，但导函数 $g_2(x)=f'_2(x)$ 和 $g_1(x)$ 在 $C$ 度量下相差 $|N\omega|$，它当 $\omega$ 充分大时可以任意大。因此，这个问题在 $C$ 度量下是不稳定的。如果 $F$ 是区间 $[a,b]$ 上连续可微函数的集合，其度量取为

$$\rho_F(f_1,f_2)=\sup_{x\in[a,b]}\{|f_1(x)-f_2(x)|+|f'_1(x)-f'_2(x)|\},$$

而 $G$ 中元素 $g_1(x)$ 和 $g_2(x)$ 仍采用 $C$ 度量，则这个问题就是稳定的了。

**注 (近似解集合与补充信息)** @273

假设已知方程 (B.6) 的精确右端 $f$ 的近似元素 $\tilde f$，$\rho_F(f,\tilde f)\leqslant\delta$，自然在满足条件 $\rho_F(kg,\tilde f)\leqslant\delta$ 的元素 $g$ 的集合 $G_\delta\subseteq G$ 中求方程 (B.6) 的近似解。但在许多情况下，这个元素集合 $G_\delta$ 太大，以至于其中有些元素彼此之间（在空间 $G$ 的度量下）可以相差很大，因此不是集合 $G_\delta$ 的所有元素都可取为方程 (B.6) 的近似解。通常利用关于解的已有补充信息来选择可能解，这种信息具有定量的或定性的性质：定量性质的补充信息使人们得以缩小可能解类，例如缩小到致密集，使问题的解在原始资料改变不大的情况下成为稳定的；定性性质（例如关于解的光滑性）的信息则用来寻求对原始资料改变不大时稳定的近似解。

#### 2 选择法 @274

**构造 (选择法)** @274

假设 $F$ 和 $G$ 都是度量空间。讨论算子方程

$$kg=f \tag{B.7}$$

的求解，式中 $f\in F$，$g\in G$，算子 $k$ 把 $G$ 映射到 $F$ 上。又假设存在逆算子 $k^{-1}$，一般来说，它不是连续的。选择法是近似求解方程 (B.7) 的一种广泛采用的方法，其法是：对于某个预先可给定的可能解的子类 $M$（$M\subset G$）中的元素 $g$，计算出 $kg$，在集 $M$ 内取这样一个元素 $g_0$ 作为近似解，使在集 $M$ 上偏差 $\rho_F(kg,f)$ 达最小值，也就是

$$\rho_F(kg_0,f)=\inf_{g\in M}\rho_F(kg,f).$$

显然，如果方程 (B.7) 的未知精确解 $g_T\in M$，则就有 $\inf\limits_{g\in M}\rho_F(kg,f)=0$，且在精确解 $g_T$ 上达到此下限。如果方程 (B.7) 有唯一解，则使 $\rho_F(kg,f)$ 极小化的元素 $g_0$ 就能唯一确定出来。但在实际上，偏差 $\rho_F(kg,f)$ 的极小值是近似求的，因此选择法的一个重要问题是：设 $\{g_n\}$ 为元素序列，当 $n\to\infty$ 时 $\rho_F(kg_n,f)\to0$，问 $\rho_G(g_n,g_T)\to0$ 是否成立？也就是说，希望选择法是稳定的。

**引理** @274

设度量空间 $G_0$ 的紧集 $G$ 映射在度量空间 $F_0$ 的集 $F$ 上，若此映射 $G\to F$ 是连续的，且相互均为单值，则逆映射 $F\to G$ 也是连续的。

**命题 (极小化序列的收敛性)** @275

选择法中的极小化序列 $\{g_n\}$ 当 $n\to\infty$ 时的极限与 $g_T$ 相重合，只要 1）$g_T$ 属于可能解类 $M$；2）集合 $M$ 是紧的。

**定义 (在 $M$ 上的广义解)** @275

设 $k$ 是全连续算子。对于给定的元素 $f\in F$，在集合 $M$ 上使泛函 $\rho_F(kg,f)$ 取极小的元素 $\tilde g\in M$，称为方程 (B.7) 在 $M$ 上的广义解：

$$\rho_F(k\tilde g,f)=\inf_{g\in M}\rho_F(kg,f).$$

如果 $M$ 是紧集，则对任意的 $f\in F$，方程 (B.7) 都有广义解。如果 $f\in kM$，则广义解 $\tilde g$ 与方程 (B.7) 的普通解是一致的。如果广义解不只是一个，就把广义解集 $D$ 中的任一元素都视为是广义解。

**定义 3 (投影)** @276

设元素 $z$ 和集 $Q$ 属于空间 $F$。元素 $q\in Q$ 称为元素 $z$ 在集 $Q$ 上的投影，记为 $q=Pz$，如果满足等式

$$\rho_F(z,q)=\rho_F(z,Q),$$

这里

$$\rho_F(z,Q)=\inf_{h\in Q}\rho_F(z,h).$$

**定理 1** @276

如果方程 (B.7) 在紧集 $M$ 上只有一个解，并且每个元素 $f\in F$ 在集 $kM$ 上的投影是唯一的，则方程 (B.7) 的广义解就是唯一的，而且它连续依赖于右端 $f$。

**定理 2** @276

设方程 (B.7) 是线性的。假设齐次方程 $kg=0$ 只有零解，集 $M$ 是凸的，又空间 $F$ 内的所有球面都是严格凸的。则方程 (B.7) 在紧集 $M$ 上的广义解是唯一的，而且它连续依赖于右端 $f$。

**构造 (有限维逼近)** @276

仍假设 $k$ 是全连续算子，并认为上面定理中所指出的在给定集 $M$ 上存在唯一广义解的充分条件满足。设 $M_1\subset M_2\subset\cdots\subset M_n\subset\cdots$ 是紧集 $M_n$ 的增长链，它们的联合 $\bigcup_{n=1}^{\infty}M_n$ 的闭包与紧集 $M$ 一致。在每个集 $M_n$ 上都有方程 (B.7) 的广义解，但它可能不是唯一的，以 $T_n$ 表示集 $M_n$ 上所有广义解的集合。

**命题 (有限维近似广义解的收敛性)** @277

可以在 $T_n$ 中任取一个元素 $\tilde g_n$ 作为集 $M$ 上广义解 $\tilde g$ 的近似值，即有

$$\lim_{n\to\infty}\rho_G(\tilde g_n,\tilde g)=0. \tag{B.8}$$

**注 (有限维化)** @278

如果取 $M_n$ 为（有限）$n$ 维集，则在紧集 $M$ 上近似求广义解的问题就归结为求集 $M_n$ 上的泛函 $\rho_F(kg,f)$ 的极小值，即求 $n$ 个变量的函数的极小值。

#### 3 正则法 @278

**定义 4 (正则算子)** @278

如果依赖于参数 $\alpha$ 的算子 $R(f,\alpha)$ 具有下列特性，就称它是在 $f=f_T$ 邻域内对于方程

$$kg=f \tag{B.12}$$

的正则算子：

1）存在这样的数 $\delta_1>0$，使算子 $R(f,\alpha)$ 对所有的 $\alpha>0$ 和满足 $\rho_F(f,f_T)\leqslant\delta\leqslant\delta_1$ 的任一 $f\in F$ 有定义；

2）存在这样的函数 $\alpha=\alpha(\delta)$，对任一 $\varepsilon>0$，存在正数 $\delta(\varepsilon)\leqslant\delta_1$，使得只要 $\rho_F(f_T,f_\delta)<\delta(\varepsilon)$，$f_\delta\in F$，就有 $\rho_G(g_T,g_\alpha)<\varepsilon$，这里

$$g_\alpha=R(f_\delta,\alpha(\delta)).$$

**注 (正则算子定义的说明)** @279

在这个定义中，未假定算子 $R(f,\alpha)$ 的单值性，而且函数 $\alpha=\alpha(\delta)$ 也应与 $f_\delta$ 有关。

**定义 (正则解与正则参数)** @279

如果 $\rho_F(f_T,f_\delta)\leqslant\delta$，则可取元素 $g_\alpha=R(f_\delta,\alpha)$ 作为方程 $kg=f_T$ 的近似解，这个解称为方程 (B.12) 的正则解，数 $\alpha=\alpha(\delta,f_\delta)$ 称为正则参数。正则算子和符合于原始资料精度 $\delta$ 的正则参数 $\alpha(\delta)$ 的选择，这两者一起决定着近似构造方程 (B.12) 的稳定解。如果已知 $\rho_F(f_T,f_\delta)\leqslant\delta$，则由正则算子的定义，可以如此选择正则参数 $\alpha(\delta)$，使得当 $\delta\to0$ 时，正则解 $g_\alpha=R(f_\delta,\alpha(\delta))$ 趋近于（在度量空间 $G$ 内）所要求的精确解 $g_T$，即 $\rho_G(g_T,g_\alpha)\to0$。

**构造 (正则法)** @279

求方程 (B.12) 关于右端改变不大时是稳定的近似解，归结为：1）求正则算子；2）根据某些补充信息（例如根据和右端 $f_\delta$ 一起给定的误差值 $\delta$）来确定正则参数 $\alpha$。这种构造近似解的方法就称为正则法。
