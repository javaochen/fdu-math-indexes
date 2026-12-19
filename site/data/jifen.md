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

> 本书尚未录入习题。
