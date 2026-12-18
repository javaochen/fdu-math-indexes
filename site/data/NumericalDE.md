# 微分方程数值解

作者：陈文斌

源文件：微分方程数值解 (陈文斌).pdf

> 扫描版，无文本层。书中大量 MATLAB 代码、数值实验与图示，只录命题性内容（格式、稳定性、收敛性、误差估计）。

> 本文件由数学命题索引自动生成，包含正文陈述与已录入习题；习题可能尚未完全录入。

## 第1章 数值分析基础

### 1.1 一个简单的递推格式（p1–13）

**例 1.1.1 (常数序列)** @1

设序列 $u(n)$ 满足

$$u(n+2)-2u(n+1)+u(n)=0,\tag{1.1.1}$$

当 $u(1)=u(2)=0.1$ 时，求 $u(n)$。

**构造 (三项递推公式)** @2

利用上面的程序可以计算如下三项递推公式：

$$u(n+2)=au(n+1)+bu(n).\tag{1.1.2}$$

**例 1.1.2 (误差指数增长)** @2

用程序计算 $u(n)$，其中 $u(n)$ 满足

$$u(n+2)-3u(n+1)+2u(n)=0,\tag{1.1.3}$$

$$u(1)=0.1,\quad u(2)=0.1.\tag{1.1.4}$$

#### 1.1.1 0.1不能被双精度精确表示 @3

**例 1.1.3 (舍入误差的显现)** @3

在 MATLAB 中检查 $0.3-0.2$ 和 $0.3-0.2-0.1$。计算表明 $0.3-0.2-0.1\neq0$（MATLAB）。

**定义 (舍入误差)** @4

由于数在计算机中的二进制存储形式引起的误差称为舍入误差（rounding error，或 round-off error）。

**命题 (0.1的二进制级数)** @4

以 2 为底（或以 16 为底），可把 $0.1$ 写成级数

$$0.1=\frac{1}{2^{4}}+\frac{1}{2^{5}}+\frac{0}{2^{6}}+\frac{0}{2^{7}}+\frac{1}{2^{8}}+\frac{1}{2^{9}}+\frac{0}{2^{10}}+\frac{0}{2^{11}}+\frac{1}{2^{12}}+\cdots=2^{-4}\left(1+\frac{9}{16}+\frac{9}{16^{2}}+\cdots\right).$$

该级数不能展开成有限项，因此 $0.1$ 不能用有限位的寄存器精确存储。

**定义 (浮点数的存储)** @4

按 IEEE754-1985 标准（新标准为 IEEE754-2008，等价国际标准为 ISO/IEC/IEEE 60559:2011）规范化后，浮点数写作

$$0.1=+2^{e}\cdot(1+f)_{2},\qquad e=-4,\quad f=10011001\cdots,$$

存储时需保存符号位 $s$、指数部分 $e$、尾数部分 $f$。$s=0$ 表示正数、$s=1$ 表示负数；单精度指数用 8 位存 $e+127$，双精度用 11 位存 $e+1023$；单精度尾数存 23 位，双精度存 52 位。规范化后 $1.f$ 中的首 $1$ 不存储。

**命题 (0.1的单精度表示)** @5

单精度存储（single precision）为

$$(0\ 01111011\ 10011001100110011001101)_{2}=(3dcccccd)_{16}.\tag{1.1.5}$$

其中 $s=0$，$e=-4+127=123=(01111011)_{2}$，$1.f=1.10011001100110011001101$。

**命题 (0.1的双精度表示)** @5

双精度存储（double precision）为

$$(0\ 01111111011\ 10011001100110011001100110011001100110011001100110011010)_{2}=(3fb999999999999a)_{16}.\tag{1.1.6}$$

其中 $s=0$，$e=-4+1023=1019=(01111111011)_{2}$，$1.f=1.100110011001100110011001100110011001100110011001100110011010$。两种精度的尾数从第 23 位起不同，且

$$\mathrm{double}(0.1)-\mathrm{single}(0.1)\approx-1.4901161\times10^{-9}.$$

**命题 (0.1的表示范围与eps)** @5

由此可知

$$0.1<\mathrm{double}(0.1)<0.1+2^{-4}\cdot\frac{\mathrm{eps}}{2},\qquad\mathrm{eps}=2^{-52},\tag{1.1.7}$$

其中 $\mathrm{eps}$ 是浮点表示相对精度（floating-point relative accuracy），即计算机中下一个比 $1.0$ 大的浮点数与 $1.0$ 的距离。单精度 $\mathrm{eps}=2^{-23}\approx1.1921\times10^{-7}$，双精度 $\mathrm{eps}=2^{-52}\approx2.2204\times10^{-16}$。

**注 1.1.4 (末位舍入)** @6

严格来讲，IEEE754 标准中没有硬性规定最后一位如何舍入，而是建议了五种舍入方式。

**例 1.1.5 (十六进制表示)** @6

查看 $0.1$ 在 MATLAB 中的十六进制表示。

**例 1.1.6 (运算次序的影响)** @6

检查 $0.3-0.2-0.1$ 和 $0.3-(0.2+0.1)$ 分别等于多少。由此得到两个现象：

$$0.3-0.2-0.1\neq0.3-(0.2+0.1);\tag{1.1.8}$$

$$0.3-0.2-0.1\neq0,\qquad0.3-(0.2+0.1)\neq0.\tag{1.1.9}$$

**命题 (浮点运算模型)** @7

对最基本的算术运算，假设有模型

$$fl(x\ \mathrm{op}\ y)=(x\ \mathrm{op}\ y)(1+\delta),\qquad|\delta|\leqslant\frac{1}{2}\mathrm{eps},\quad\mathrm{op}=+,-,\times,/.\tag{1.1.10}$$

其中 $fl(x)$ 表示 $x$ 的浮点数表示。最基本四则运算的相对误差为

$$\mathrm{relerror}=\frac{|fl(x\ \mathrm{op}\ y)-x\ \mathrm{op}\ y|}{|x\ \mathrm{op}\ y|}=|\delta|\leqslant\frac{\mathrm{eps}}{2}.\tag{1.1.11}$$

对更复杂的常用基本函数，其相对误差可认为由某个常数 $C$ 乘以 $\mathrm{eps}$ 控制。

**注 (大数吃小数与抵消)** @7

在 MATLAB 中 $1+\mathrm{eps}>1$ 而 $1+\mathrm{eps}/2=1$，即“大数吃小数”现象。另一值得注意的现象是抵消（cancellation）：相近两数相减，所得数只有很少的有效位数。例如

$$f(x)=\frac{1-\cos(x)}{x^{2}},$$

当 $x\to0$ 时 $f(x)$ 接近 $0.5$，但直接计算会因抵消严重失真。

**注 1.1.7 (0.1引起的灾难)** @7

海湾战争中爱国者导弹时钟系统寄存器间隔为 $0.1$，设计中 $0.1$ 被存储为

$$(0.00011001100110011001100)_{2}=\frac{209715}{2097152}.$$

经过 100 小时后，累积误差为

$$\left(\frac{1}{10}-\frac{209715}{2097152}\right)\times3600\times100\times10=\frac{5625}{16384}\approx0.3433\ (\text{秒}).$$

#### 1.1.2 函数求值 @8

**定义 (函数求值误差)** @8

简单函数求值

$$y=f(x)\tag{1.1.12}$$

也会因数的表示误差而有误差。用 $x$ 的近似 $\tilde{x}$ 取代 $x$，得 $\tilde{y}=f(\tilde{x})$，设计算过程无误差，则由 $x$ 不精确引起的误差为

$$y-\tilde{y}=f(x)-f(\tilde{x}).\tag{1.1.13}$$

**命题 (函数求值误差的Taylor估计)** @8

由 Taylor 公式

$$f(x)-f(\tilde{x})=f'(\xi)(x-\tilde{x}),\qquad\xi\ \text{在}\ x\ \text{和}\ \tilde{x}\ \text{之间}.\tag{1.1.14}$$

当 $x$ 与 $\tilde{x}$ 比较接近时，可用 $f'(\tilde{x})$（或 $f'(x)$）估计 $f'(\xi)$，故绝对误差可用

$$|f(x)-f(\tilde{x})|\approx|f'(x)||x-\tilde{x}|\tag{1.1.15}$$

估计。

**命题 (函数求值误差的相对估计)** @8

相对误差可用

$$\frac{|f(x)-f(\tilde{x})|}{|f(x)|}\approx\frac{|f'(x)||x-\tilde{x}|}{|f(x)|}=\frac{|f'(x)||x|}{|f(x)|}\cdot\frac{|x-\tilde{x}|}{|x|}\tag{1.1.16}$$

估计。

**定义 (条件数)** @8

(1.1.16) 中最后一个等式表明，$x$ 的相对误差引起 $f(x)$ 的相对误差，其系数

$$C_{f}=\frac{|f'(x)||x|}{|f(x)|}\tag{1.1.17}$$

称为条件数。条件数越大，问题越病态。

**命题 (线性方程组的条件数)** @8

求解线性方程组

$$\boldsymbol{A}\boldsymbol{y}=\boldsymbol{x}.\tag{1.1.18}$$

看成 $\boldsymbol{y}=f(\boldsymbol{x})\equiv\boldsymbol{A}^{-1}\boldsymbol{x}$ 的求值问题，则

$$C_{f}=\frac{\|\boldsymbol{A}^{-1}\|\|\boldsymbol{x}\|}{\|\boldsymbol{A}^{-1}\boldsymbol{x}\|}=\frac{\|\boldsymbol{A}^{-1}\|\|\boldsymbol{A}\boldsymbol{y}\|}{\|\boldsymbol{y}\|}\leqslant\|\boldsymbol{A}^{-1}\|\|\boldsymbol{A}\|\equiv C_{A},\tag{1.1.19}$$

其中 $\|\cdot\|$ 是向量范数或相应矩阵范数，$C_{A}=\|\boldsymbol{A}^{-1}\|\|\boldsymbol{A}\|$ 是常用的矩阵条件数，反映矩阵的病态程度。

**例 (矩阵条件数的增长)** @9

考虑只差右上角元素 $-1$ 的两个矩阵：

$$\boldsymbol{A}_{1}=\begin{pmatrix}1&&&\\&1&&\\2&-3&1&\\&\ddots&\ddots&\ddots\\&&2&-3&1\end{pmatrix}_{N\times N},\qquad\boldsymbol{A}_{2}=\begin{pmatrix}1&&&&-1\\&1&&&\\2&-3&1&&\\&\ddots&\ddots&\ddots&\\&&2&-3&1\end{pmatrix}_{N\times N}.\tag{1.1.20}$$

数值实验表明：$\boldsymbol{A}_{1}$ 的条件数随维数 $N$ 指数增长（$N>60$ 时已不能被很好估计），$\boldsymbol{A}_{2}$ 的条件数随 $N$ 线性增长。

#### 1.1.3 对于初始扰动的分析 @10

**命题 (二阶递推的特征方程)** @10

回到递推过程

$$u_{n+2}=3u_{n+1}-2u_{n}.\tag{1.1.21}$$

令 $u_{n}=\lambda^{n}$，则 $\lambda$ 满足特征方程

$$\lambda^{2}-3\lambda+2=0,\tag{1.1.22}$$

其两根为 $\lambda_{1}=1$，$\lambda_{2}=2$。

**命题 (二阶递推的通解)** @10

由特征根，$u_{n}$ 可表示为

$$u_{n}=c_{1}2^{n}+c_{2}1^{n},$$

系数 $c_{1},c_{2}$ 由初始值 $u_{1},u_{2}$ 给定：若 $u_{1}=u_{2}$，则 $u_{n}=u_{1}$；若 $u_{1}\neq u_{2}$，则

$$u_{n}=(u_{2}-u_{1})2^{n-1}+(2u_{1}-u_{2}).$$

**命题 (初始扰动的传播)** @11

在上节实验中

$$a_{0}\triangleq3\times\mathrm{double}(0.1)-2\times\mathrm{double}(0.1)-\mathrm{double}(0.1)=2.775557561562891\times10^{-17}(=2^{-55}).$$

从 $n=2$ 开始以 $u_{2},u_{3}$ 为初值，并假设后续计算无舍入误差，则 $n$ 步（$n\geqslant2$）的值为

$$\tilde{u}_{n}=\mathrm{double}(0.1)+a_{0}\times2^{n-2}-a_{0}.$$

**命题 (扰动估计的验证)** @11

把上述估计 $\tilde{u}_{n}$ 与实际计算得到的 $u_{n}$ 比较，相对误差为

$$\max_{n=3,\cdots,100}\frac{|\tilde{u}_{n}-u_{n}|}{u_{n}}\approx8.8818\times10^{-16}.$$

**注 1.1.8 (误差倍增)** @11

对大的 $n$，误差以 $2$ 的倍数增长：

$$\frac{|u_{n+1}-0.1|}{|u_{n}-0.1|}\approx2.$$

**构造 (带舍入扰动的递推格式)** @11

每一步计算时递推公式都会有舍入误差，设实际计算格式为

$$\tilde{u}_{n+2}=3\tilde{u}_{n+1}-2\tilde{u}_{n}+\varepsilon_{n+2},\tag{1.1.23}$$

且初始值为 $\tilde{u}_{1}=u_{1}+\varepsilon_{1}$，$\tilde{u}_{2}=u_{2}+\varepsilon_{2}$。

**定义 (状态向量与误差向量)** @12

定义向量

$$\boldsymbol{w}_{n}=\begin{pmatrix}u_{n+1}\\u_{n}\end{pmatrix},\qquad\tilde{\boldsymbol{w}}_{n}=\begin{pmatrix}\tilde{u}_{n+1}\\\tilde{u}_{n}\end{pmatrix},\qquad\boldsymbol{\varepsilon}_{n}=\begin{pmatrix}\varepsilon_{n+1}\\0\end{pmatrix}.$$

**命题 (单步递推公式)** @12

递推公式 (1.1.21) 和 (1.1.23) 可分别写成单步递推公式

$$\boldsymbol{w}_{n+1}=\boldsymbol{A}\boldsymbol{w}_{n},\tag{1.1.24}$$

$$\tilde{\boldsymbol{w}}_{n+1}=\boldsymbol{A}\tilde{\boldsymbol{w}}_{n}+\boldsymbol{\varepsilon}_{n+1},\tag{1.1.25}$$

其中 $\boldsymbol{A}=\begin{pmatrix}3&-2\\1&0\end{pmatrix}$。

**命题 (误差的单步递推)** @12

定义误差 $\boldsymbol{e}_{n}=\tilde{\boldsymbol{w}}_{n}-\boldsymbol{w}_{n}$，则对 $n\geqslant1$ 有

$$\boldsymbol{e}_{n+1}=\boldsymbol{A}\boldsymbol{e}_{n}+\boldsymbol{\varepsilon}_{n+1},\tag{1.1.26}$$

其中 $\boldsymbol{e}_{1}=(\varepsilon_{2},\varepsilon_{1})^{\mathrm{T}}$。

**命题 (矩阵的特征值分解)** @13

矩阵 $\boldsymbol{A}$ 有如下特征值分解：

$$\boldsymbol{P}^{-1}\boldsymbol{A}\boldsymbol{P}=\boldsymbol{\Lambda},\qquad\boldsymbol{P}=\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad\boldsymbol{\Lambda}=\begin{pmatrix}2&\\&1\end{pmatrix}.\tag{1.1.27}$$

**命题 (相似变换后的误差递推)** @13

递推公式 (1.1.26) 可以写成

$$\boldsymbol{P}^{-1}\boldsymbol{e}_{n+1}=\boldsymbol{\Lambda}\boldsymbol{P}^{-1}\boldsymbol{e}_{n}+\boldsymbol{P}^{-1}\boldsymbol{\varepsilon}_{n+1}.\tag{1.1.28}$$

由此得到

$$\boldsymbol{P}^{-1}\boldsymbol{e}_{n+1}=\boldsymbol{P}^{-1}\boldsymbol{\varepsilon}_{n+1}+\boldsymbol{\Lambda}\boldsymbol{P}^{-1}\boldsymbol{\varepsilon}_{n}+\cdots+\boldsymbol{\Lambda}^{n-1}\boldsymbol{P}^{-1}\boldsymbol{\varepsilon}_{2}+\boldsymbol{\Lambda}^{n}\boldsymbol{P}^{-1}\boldsymbol{e}_{1}.\tag{1.1.29}$$

**命题 (误差递推界)** @13

假设每步递推中 $\varepsilon_{i}$ 足够小，即

$$\|\boldsymbol{P}^{-1}\boldsymbol{\varepsilon}_{i}\|\leqslant\delta,\qquad\|\boldsymbol{P}^{-1}\boldsymbol{e}_{1}\|\leqslant\delta,\tag{1.1.30}$$

则由 (1.1.29) 容易得到

$$\|\boldsymbol{P}^{-1}\boldsymbol{e}_{n+1}\|\leqslant(1+2+\cdots+2^{n})\delta<2^{n+1}\delta.\tag{1.1.31}$$

**定理 (误差增长估计)** @13

注意到对任一向量 $\boldsymbol{v}=(v_{1},\cdots,v_{d})^{\mathrm{T}}$ 有 $|v_{i}|\leqslant\|\boldsymbol{v}\|$，于是

$$|u_{n}-\tilde{u}_{n}|\leqslant\|\boldsymbol{P}\|\|\boldsymbol{P}^{-1}\boldsymbol{e}_{n}\|<3\times2^{n}\delta.\tag{1.1.32}$$

因此在最坏的情况下，每迭代一次，误差会增加一倍。

**注 1.1.9 (病态与倒向迭代)** @13

利用矩阵记号 (1.1.20)，若迭代在 $N$ 步终止，则整个计算过程可表示为

$$\boldsymbol{A}_{1}\boldsymbol{u}=\boldsymbol{b},\qquad\text{这里}\ \boldsymbol{u}=(u_{1},u_{2},\cdots,u_{N})^{\mathrm{T}},\quad\boldsymbol{b}=(0.1,0.1,0,\cdots,0)^{\mathrm{T}}.$$

由于 $0.1$ 不能被精确表示且 $\boldsymbol{A}_{1}^{-1}\boldsymbol{b}$ 的计算也产生舍入误差，加之 $\boldsymbol{A}_{1}$ 极其病态，对大的 $N$，$\boldsymbol{u}$ 不可能算得精确。若改用倒向迭代（已知 $u_{N}$ 和 $u_{N-1}$ 计算 $u_{1}$），舍入误差可被很好控制。

#### 习题（p9–14）

**习题 1.1.2-1 (八个小数的MATLAB表示)** @9

参考 $0.1$ 的表示形式，写出 $0.2$ 到 $0.9$ 等 $8$ 个小数在 MATLAB 的表示。

**习题 1.1.2-2 (舍入误差对计算的影响)** @10

仔细分析舍入误差对 $3\times0.1-2\times0.1-0.1$ 计算结果的影响，并分析其计算结果是否符合上面的四则运算计算模型。

**习题 1.1.2-3 (单精度表示的差值)** @10

计算下面的求和（用 MATLAB）得到的 $x$ 与 $\mathrm{single}(0.1)$ 的差：

$$ x=\begin{aligned} &1\times2^{-4}+1\times2^{-5}+0\times2^{-6}+0\times2^{-7}+1\times2^{-8}+1\times2^{-9}\\ &+0\times2^{-10}+0\times2^{-11}+1\times2^{-12}+1\times2^{-13}+0\times2^{-14}+0\times2^{-15}\\ &+1\times2^{-16}+1\times2^{-17}+0\times2^{-18}+0\times2^{-19}+1\times2^{-20}+1\times2^{-21}\\ &+0\times2^{-22}+0\times2^{-23}+1\times2^{-24}+1\times2^{-25}+0\times2^{-26}+1\times2^{-27}. \end{aligned} $$

**习题 1.1.2-4 (大数吃小数现象)** @10

想一下，为什么在 MATLAB 中 $1+\mathrm{eps}>1$，$1+\mathrm{eps}/2=1$。你能否找出一个大数吃小数的例子，并用程序试验一下。

**习题 1.1.2-5 (观察浮点加法结果)** @10

用程序观察 $1+1.12\times10^{-16}-1$ 和 $1+1.11\times10^{-16}-1$，并分析结果。

**习题 1.1.2-6 (抵消现象与三角恒等式)** @10

（Cancellation）设 $f(x)=\dfrac{1-\cos x}{x^2}$，对 $x=(-4:0.1:4)\times10^{-8}$，画出 $f(x)$ 的图像，并解释你看到的现象。如果利用 $1-\cos x=2\sin^2(x/2)$，重新计算一下 $f(x)$，分析计算的结果。

**习题 1.1.2-7 (Taylor级数计算指数)** @10

用 Taylor 级数展开计算 $\mathrm{e}^x$：

$$\mathrm{e}^x=1+\frac{x}{2!}+\frac{x^3}{3!}+\cdots.$$

对 $x=-25$，画出 $1$ 项展开一直到 $25$ 项展开的值，试分析你得到的结果。

**习题 1.1.2-8 (指数正负值的计算)** @10

同样用 Taylor 级数方法计算 $\mathrm{e}^{25}$，并用 $\mathrm{e}^{-25}=1/\mathrm{e}^{25}$ 计算得到 $\mathrm{e}^{-25}$。

**习题 1.1.2-9 (等分区间三种方式比较)** @10

考虑把区间 $[0,1]$ 按照 $0.1$ 为步长等分，可以有如下几种方式：

(1) $x=0:0.1:1$；

(2) $y=(0:10)\times0.1$；

(3) $z=\mathrm{linspace}(0,1,11)$。

在 MATLAB 中比较这 $3$ 种做法，请问得到的序列相等吗？

**习题 1.1.3-1 (递推公式的系数扰动)** @14

假设在递推公式中，系数有扰动：

$$u_{n+2}=3\left(1+\varepsilon_{n+2}^{(1)}\right)u_{n+1}-2\left(1+\varepsilon_{n+2}^{(2)}\right)u_n+\varepsilon_{n+2}^{(3)},\tag{1.1.33}$$

并假设 $\left|\varepsilon_{n+2}^{(i)}\right|<\delta$，分析迭代可能产生的最坏的结果。

**习题 1.1.3-2 (分析迭代格式的初始扰动)** @14

分析一下迭代格式

$$u_{n+2}=2u_{n+1}-u_n$$

初始扰动对计算的影响。

**习题 1.1.3-3 (倒向计算与初始扰动)** @14

假设 $u_n$ 满足 $u_{n+2}-3u_{n+1}+2u_n=0$，已知 $u_{100}=u_{99}=0.1$，写程序计算 $u_1$。并假设 $u_{100}=u_{99}$ 有 $10^{-5}$ 的扰动，观察 $u_1$ 计算得到的扰动大小。

**习题 1.1.3-4 (单步迭代与条件数)** @14

单步迭代格式

$$y_{n+1}=ay_n\tag{1.1.34}$$

可以写成线性代数方程 $\boldsymbol{A}\boldsymbol{u}=\boldsymbol{b}$，这里

$$\boldsymbol{A}=\begin{pmatrix}1&&&\\-a&1&&\\&\ddots&\ddots&\\&&-a&1\end{pmatrix}_{n\times n},\quad\boldsymbol{u}=\begin{pmatrix}u_1\\u_2\\\vdots\\u_n\end{pmatrix},\quad\boldsymbol{b}=\begin{pmatrix}b_1\\b_2\\\vdots\\b_n\end{pmatrix}.$$

对不同的 $a$（$a>1$，$a=1$ 和 $a<1$），计算演示矩阵 $\boldsymbol{A}$ 的条件数随 $n$ 变化的情况（在 MATLAB 中，矩阵 $\boldsymbol{A}$ 的条件数可以用 `cond(A)` 命令来得到）。

**习题 1.1.3-5 (非线性迭代的混沌现象)** @14

对于非线性问题的处理，扰动的分析就不是那么简单。一个有趣的例子是

$$x_n=(a+1)x_{n-1}-ax_{n-1}^2,$$

当 $a>2.57$ 时，迭代系统有混沌现象，计算结果对初始值极度敏感，尝试用初始值加不同的扰动来说明这种现象。

### 1.2 基本迭代格式（p14–26）

**构造 (k步定常迭代)** @14

前面简单的递推公式可以看成一般 $k$ 步定常迭代的特殊形式：

$$u_{n+1}=G(u_n,u_{n-1},\cdots,u_{n-k+1}).\tag{1.2.1}$$

当 $k$ 取 $1$ 时，迭代格式 $u_{n+1}=G(u_n)$ 称为单步迭代；通过引入恒等方程 $u_i=u_i$，可把多步迭代变成向量型的单步迭代格式。

#### 1.2.1 不动点迭代 @15

**定义 (不动点与不动点迭代)** @15

考虑用单步迭代求解方程（$x$ 也称为 $G$ 的不动点）：

$$x=G(x).\tag{1.2.2}$$

最简单的单步格式为

$$x_{n+1}=G(x_n).\tag{1.2.3}$$

当序列 $x_n$ 收敛时，它收敛到映射 $x\mapsto G(x)$ 的不动点，因此该格式也称为不动点迭代。

**例 1.2.1 (不动点迭代求根)** @15

用不动点迭代求下面方程的根（取 $G(x)=\mathrm{e}^{-x}$，从初始猜想 $x_0=1$ 开始迭代）：

$$x=\mathrm{e}^{-x}.\tag{1.2.4}$$

**命题 (不动点迭代的误差传播)** @16

记误差 $\varepsilon_n=x^*-x_n$。由 Taylor 公式，存在 $\xi_n$ 在 $x_{n-1}$ 和 $x^*$ 之间，使

$$\varepsilon_n=x^*-x_n=\mathrm{e}^{-x^*}-\mathrm{e}^{-x_{n-1}}=-\mathrm{e}^{-\xi_n}\varepsilon_{n-1}.$$

由于 $\mathrm{e}^{-\xi_n}<1$，每次误差的绝对值都以某个倍数减少；$n$ 足够大时该倍数接近 $-\mathrm{e}^{-x^*}=-x^*\approx-0.567$。

**算法 (停机准则)** @16

实际计算中不知道 $x^*$ 的精确值，常用相邻两次迭代的差判别是否收敛：

$$\frac{\|x_{i+1}-x_i\|}{\|x_{i+1}\|}<Tol.\tag{1.2.5}$$

其中 $Tol$ 为预先设定的阈值（例如 $10^{-6}$ 或 $10^{-9}$），$\|\cdot\|$ 表示一种度量或范数：标量时取绝对值，向量时取向量范数。

**定义 (压缩映射)** @17

如果映射 $G(x)$ 是一个压缩映射，则存在常数 $\alpha\in[0,1)$，有

$$\|G(x)-G(y)\|\leqslant\alpha\|x-y\|.\tag{1.2.6}$$

**命题 (压缩映射的收敛估计)** @17

由单步迭代，压缩条件等价于

$$\|x_{n+2}-x_{n+1}\|\leqslant\alpha\|x_{n+1}-x_n\|,\tag{1.2.7}$$

则

$$\|x^*-x_n\|\leqslant\frac{\alpha^n}{1-\alpha}\|x_1-x_0\|.\tag{1.2.8}$$

**推论 (标量不动点迭代的局部收敛性)** @17

在标量情形，若 $G(x)$ 在不动点 $x^*$ 附近导数存在，初始值 $x_0$ 选在 $x^*$ 附近，则 $|G'(x^*)|<1$ 时迭代收敛，$|G'(x^*)|>1$ 时迭代不收敛。收敛时：

- $0\leqslant G'(x^*)<1$，误差单调下降；- $-1<G'(x^*)<0$，误差振荡着减小。

**例 1.2.2 (阻尼因子的引入)** @17

用不动点迭代求下面方程的根：

$$x=-\ln(x).\tag{1.2.9}$$

相应的不动点迭代格式为

$$x_{n+1}=-\ln(x_n),\tag{1.2.10}$$

该格式不收敛，因为 $G'(x^*)=-1/x^*\approx-1/0.567$ 绝对值大于 $1$。

**构造 (阻尼因子迭代格式)** @17

设 $F(x)=x+\ln(x)$，求方程 (1.2.9) 的根可变成求

$$F(x)=0.\tag{1.2.11}$$

的根。在根 $x^*\approx0.567$ 处 $F'(x^*)=1+\frac{1}{x^*}>1$。任给常数 $\gamma\neq0$，方程

$$x=x-\gamma F(x)\equiv\tilde{G}(x)\tag{1.2.12}$$

与方程 (1.2.9) 有同样的根，且可选择 $\gamma$ 使 $|\tilde{G}'(x^*)|<1$。

**命题 (阻尼因子的收敛条件)** @17

选择 $\gamma$ 使

$$|\tilde{G}'(x^*)|<1\iff-1<1-\gamma F'(x^*)<1.\tag{1.2.13}$$

当 $F'(x^*)>0$ 时，对 $\gamma\in\left(0,\frac{2}{F'(x^*)}\right)$ 迭代收敛。

**注 (阻尼因子的数值效果)** @18

取 $\gamma=\frac{\gamma_1}{1+1/0.567}$（如 $\gamma_1=0.5,1,1.5,2$）时，$\gamma_1=1$ 即 $\gamma=\frac{1}{1+1/0.567}\approx\frac{1}{F'(x^*)}$ 收敛最快，$\gamma_1=2$ 收敛非常慢；$\gamma_1=1.5$ 和 $0.5$ 的收敛速度相当。

**构造 (求解线性方程组的不动点迭代)** @18

用不动点迭代求解线性方程组

$$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b},\tag{1.2.14}$$

有迭代格式

$$\boldsymbol{x}_{n+1}=\boldsymbol{x}_n+(\boldsymbol{b}-\boldsymbol{A}\boldsymbol{x}_n).\tag{1.2.15}$$

**构造 (Richardson松弛)** @18

格式 (1.2.15) 常常不收敛。引入参数得到 Richardson 松弛：

$$\boldsymbol{x}_{n+1}=\boldsymbol{x}_n+\omega(\boldsymbol{b}-\boldsymbol{A}\boldsymbol{x}_n).\tag{1.2.16}$$

通过适当选取参数 $\omega$，对某类矩阵 $\boldsymbol{A}$（例如对称正定矩阵）可得到收敛的迭代格式。

**注 (舍入误差与不动点迭代分析)** @18

每步计算都有可能引入舍入误差，而不动点迭代的收敛分析没有考虑舍入误差的影响。

#### 1.2.2 Newton-Raphson方法 @20

**构造 (Newton-Raphson格式)** @20

收敛的精确解 $x^*$ 一般不知道，用已经计算得到的 $x_n$ 代替 $x^*$，得到 Newton-Raphson 格式（简称 Newton 迭代方法或 Newton 格式）：

$$x_{n+1}=x_n-(F'(x_n))^{-1}F(x_n).\tag{1.2.20}$$

**注 1.2.3 (Newton格式的Taylor导出)** @21

若已知 $x_n$，希望调整 $x_n$ 为 $x_{n+1}$ 使 $F(x_{n+1})=0$，将 $F(x_{n+1})$ 在 $x_n$ 处作 Taylor 展开：

$$0=F(x_{n+1})=F(x_n)+F'(x_n)(x_{n+1}-x_n)+O\left((x_{n+1}-x_n)^2\right).$$

舍去高阶小量即得 Newton-Raphson 格式 (1.2.20)。

**命题 (Newton方法的误差方程)** @21

假设 $F(x)$ 直到二阶导数光滑且有界，记 $\varepsilon_n=x^*-x_n$，由 $F(x^*)=0$ 得误差方程

$$\varepsilon_{n+1}=\varepsilon_n+(F'(x_n))^{-1}\bigl(F(x_n)-F(x^*)\bigr).\tag{1.2.21}$$

将 $F(x^*)$ 在 $x_n$ 处 Taylor 展开并代入，可得

$$\varepsilon_{n+1}=-\frac{1}{2}(F'(x_n))^{-1}F''(\xi)\varepsilon_n^2,$$

其中 $\xi$ 在 $x_n$ 和 $x^*$ 之间。

**命题 (Newton方法的平方收敛)** @21

若 $x_n$ 收敛到 $x^*$，则 $x^*$ 附近的误差近似满足

$$|\varepsilon_{n+1}|\approx\rho|\varepsilon_n|^2,\qquad\rho=\frac{1}{2}\left|(F'(x^*))^{-1}\right|\left|F''(x^*)\right|.\tag{1.2.22}$$

**命题 (不动点迭代的线性收敛)** @21

不动点迭代的误差满足

$$|\varepsilon_{n+1}|\leqslant\alpha|\varepsilon_n|.\tag{1.2.23}$$

与不动点迭代比较，Newton-Raphson 格式收敛更快。

**定义 (迭代的收敛阶)** @21

若迭代序列 $\{x_n\}$ 收敛于 $x^*$，且存在 $p\geqslant1$ 及常数 $\alpha>0$，当 $n\geqslant n_0$ 时

$$\|x_{n+1}-x^*\|\leqslant\alpha\|x_n-x^*\|^p,\tag{1.2.24}$$

则称序列 $\{x_n\}$ 至少 $p$ 次收敛。$p=1$、$0<\alpha<1$ 时称线性收敛；$p=2$、$\alpha>0$ 时称二次收敛或平方收敛。不动点迭代是线性收敛，Newton-Raphson 格式是平方收敛。

**注 (Newton迭代的几何意义与割线法)** @22

Newton-Raphson 格式的几何意义：过 $x_n$ 作斜率为 $F'(x_n)$ 的切线，其与 $x$ 轴交点为新的 $x_{n+1}$。当 $F$ 的导数不易求时，可用相邻两点的差商近似导数，即割线法（弦截法）。

**例 1.2.4 (重根情形的收敛性)** @22

考虑用 Newton 法求方程 $x^s=0$ 的根（$s>0$），讨论其收敛性。

**命题 (重根时Newton法的线性收敛)** @22

对 $F(x)=x^s$，Newton 迭代格式为

$$x_{n+1}=x_n-(F'(x_n))^{-1}F(x_n)=(1-s^{-1})x_n.\tag{1.2.25}$$

真解 $x^*=0$，误差满足

$$|\varepsilon_{n+1}|=|1-s^{-1}||\varepsilon_n|.\tag{1.2.26}$$

因此只在 $s>\frac{1}{2}$ 时收敛，且为线性收敛。

**构造 (重根情形的修正Newton格式)** @22

对 $F(x)=x^s f(x)$（$f(0)\neq0$），Newton 迭代退化为线性收敛，可用修正格式

$$x_{n+1}=x_n-s(F'(x_n))^{-1}F(x_n).\tag{1.2.27}$$

该格式平方收敛；对 $F(x)=x^s$ 一步得到精确解。即使不知道 $s$，$x=0$ 是 $g(x)\equiv F(x)/F'(x)$ 的单根，对 $g(x)$ 用 Newton 方法也能得到平方收敛格式。

**注 (Newton方法的局部收敛性)** @23

只有初始猜想 $x_0$ 与精确值 $x^*$ 足够接近时才有二次收敛，其收敛一般是局部的；在优化问题中一般收敛到初值附近的局部极值点。

**注 (Newton方法的计算量与改进)** @23

每次迭代需计算 $(F'(x))^{-1}$。高维问题中 $F'(x_n)$ 表达麻烦且常接近奇异，求逆计算量大、收敛慢。改进：冻结 $F'(x_n)$ 中的 $x_n$、每隔 $m$ 步求一次逆（修正 Newton 方法）；用对角矩阵、易求逆近似或低秩更新代替 $F'(x_n)$。

**算法 (Newton方法的停机准则)** @23

满足下面某条件时停止迭代：

1. $|x_{n+1}-x_n|$ 足够小：$\frac{|x_{n+1}-x_n|}{|x_n|}\leqslant RelTol$ 或 $|x_{n+1}-x_n|\leqslant AbsTol$，精度要求如 $10^{-6}$；2. $|F(x_n)|$ 足够小，此时解不能太大改善，但 $x_n$ 是否足够精确还依赖 $F$ 的性态或条件数；3. 迭代次数足够多，太多步数常暗示不收敛或达不到精度要求。

**注 (导数奇异时的阻尼Newton法)** @23

当 $F'(x_n)=0$（一维导数为 0 或高维奇异）时求逆不能进行，程序可终止，或用阻尼 Newton 方法，即选适当参数 $\alpha_n$，用 $F'(x_n)+\alpha_n I$ 代替 $F'(x_n)$。

#### 1.2.3 Logistic方程 @24

**构造 (离散Logistic方程)** @24

离散的 Logistic 方程为

$$x_{n+1}=x_n+\alpha x_n(1-x_n).\tag{1.2.29}$$

其中选取初始值 $x_0\in(0,1)$，参数 $\alpha>0$。

**注 1.2.5 (Logistic映射)** @24

通常的 Logistic 映射指

$$u_{n+1}=\beta u_n(1-u_n).\tag{1.2.30}$$

对方程 (1.2.29) 作变换 $u_n=\frac{\alpha}{1+\alpha}x_n$ 并令 $\beta=1+\alpha$，即可得到 (1.2.30)。

**命题 (Logistic方程的不动点)** @24

将 (1.2.29) 视为 $x=x+\alpha x(1-x)$ 的不动点迭代，不动点为 $x=0$ 和 $x=1$。由 $G(x)=x+\alpha x(1-x)$ 得

$$G'(x)=1+\alpha-2\alpha x.\tag{1.2.31}$$

$G'(0)=1+\alpha$，因 $\alpha>0$，不动点 $x=0$ 不稳定。对 $x=1$，

$$G'(1)=1-\alpha.\tag{1.2.32}$$

故当 $|G'(1)|<1$ 即 $0<\alpha<2$ 时，迭代序列收敛到 $x=1$。

**命题 (Logistic方程的分叉)** @25

当 $\alpha$ 略大于 $2$（例如 $\alpha=2.1$）时，$x_n$ 趋向于两个值：

$$x_{n+2}\approx x_n,\qquad x_{n+3}\approx x_{n+1}.\tag{1.2.33}$$

当 $\alpha=2.1$ 时存在两个周期解 $x^*\approx1.1286$ 和 $x^*\approx0.82374$。参数 $\alpha$ 从 $\alpha<2$ 的一个解变为 $\alpha>2$ 的两个解，这种现象称为分叉现象（bifurcation）。

**命题 (两步迭代的合成)** @26

合并两步迭代过程，有

$$x_{n+2}=x_n+\alpha x_n(1-x_n)\left(2+\alpha-(2\alpha+\alpha^2)x_n+\alpha^2x_n^2\right).\tag{1.2.34}$$

这可看成如下问题的单步不动点迭代：

$$x=x+\alpha x(1-x)\left(2+\alpha-(2\alpha+\alpha^2)x+\alpha^2x^2\right).\tag{1.2.35}$$

**命题 (倍周期分叉的新不动点)** @26

除不动点 $x=0$ 和 $x=1$ 外，还可能有两个满足

$$\alpha^2x^2-(2+\alpha)\alpha x+2+\alpha=0\tag{1.2.36}$$

的不动点，其根为

$$x=\frac{1}{\alpha}\left(1+\frac{\alpha}{2}\pm\frac{1}{2}\sqrt{\alpha^2-4}\right).\tag{1.2.37}$$

因此当 $\alpha>2$ 时得到两个实根，即从不动点 $x=1$ 分叉得到两个新的不动点。

**命题 (分叉的临界条件)** @26

当 $\alpha$ 继续增加时，这两个不动点又会不稳定，进一步分叉得到 $4$ 个不动点。分叉发生在临界稳定点

$$G'(x)=-1,\tag{1.2.38}$$

其中 $G(x)=x+\alpha x(1-x)\left(2+\alpha-(2\alpha+\alpha^2)x+\alpha^2x^2\right)$。注意到 $x$ 满足 (1.2.37)，则有

$$2=\alpha x(1-x)\left((2+\alpha)\alpha-2\alpha^2x\right).\tag{1.2.39}$$

利用 (1.2.36) 可得 $\alpha=\sqrt{6}$（$\alpha=-\sqrt{6}$ 舍去）。

**命题 (稳定解范围与混沌)** @26

当

$$2<\alpha<\sqrt{6}\tag{1.2.40}$$

时有两个稳定的解。当 $\alpha>\sqrt{6}$ 时，$2$-分叉进一步变成 $4$-分叉，这个过程一直进行下去，最终进入混沌（chaotic）状态。

**命题 (Feigenbaum常数)** @26

Feigenbaum 发现分叉发生时 $\alpha$ 满足

$$\frac{\alpha_{n+1}-\alpha_n}{\alpha_n-\alpha_{n-1}}=\frac{1}{\delta}=0.214169\cdots,\tag{1.2.41}$$

其中 $\delta\approx4.6692$ 为 Feigenbaum 常数。

#### 习题（p18–27）

**习题 1.2.1-1 (有效数字与迭代次数)** @18

在实际中，常用有效数字来表示精度，如果计算值 $x^*$ 和精确值 $x$ 的相对误差满足

$$\frac{|x-x^*|}{|x|}\leqslant\frac{10^{-n}}{2},\tag{1.2.17}$$

则称计算值至少有 $n$ 位有效数字。假设初始误差为 $\epsilon_0=1$，误差满足方程：

$$\epsilon_{n+1}=\alpha\epsilon_n,\tag{1.2.18}$$

这里系数 $0<\alpha<1$ 为一常数，问迭代多少次可以得到 $4$ 位有效数字？

**习题 1.2.1-2 (阻尼因子的收敛性观察)** @19

观察一下，在例 1.2.2 中取 $\gamma=\dfrac{2}{F'(x^*)}$ 和 $\dfrac{2.5}{F'(x^*)}$ 时，迭代方法是否收敛。

**习题 1.2.1-3 (Richardson迭代的收敛)** @19

如何选取恰当的 $\omega$，使得 Richardson 迭代格式收敛？

**习题 1.2.1-4 (对角阵与随机矩阵情形)** @20

考虑用 Richardson 迭代求解下面的方程：

$$\boldsymbol{D}\boldsymbol{x}=\boldsymbol{b},$$

这里 $\boldsymbol{D}$ 为对角阵，$\boldsymbol{D}=\mathrm{diag}(10^{-1},1,10^1,\cdots,10^5)$。并考虑如果 $\omega$ 也取一个对角阵，能否使得迭代加快。把这个想法用到下面的矩阵

$$\boldsymbol{A}=\boldsymbol{P}^{-1}\boldsymbol{D}\boldsymbol{P},$$

这里 $\boldsymbol{P}$ 是一个随机矩阵：$\boldsymbol{P}=\mathrm{rand}(\mathrm{size}(\boldsymbol{A}))$。

**习题 1.2.1-5 (相似对角矩阵的迭代)** @20

若矩阵 $\boldsymbol{A}$ 相似于对角矩阵，$\boldsymbol{A}$ 的特征值都是实数，且最大特征值小于 $1$，那么可以用

$$\boldsymbol{x}_{n+1}=\omega(\boldsymbol{A}\boldsymbol{x}_n+\boldsymbol{b})+(1-\omega)\boldsymbol{x}_n\tag{1.2.19}$$

来迭代求解 $\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}$。

**习题 1.2.2-1 (由迭代序列判断收敛阶)** @23

想一下，如果只有计算的序列 $x_n$，如何说明迭代是 $p$ 次收敛的？

**习题 1.2.2-2 (不动点与Newton迭代比较)** @24

取 $G(x)=\mathrm{e}^{-x}$ 和 $F(x)=x-\mathrm{e}^{-x}$，比较不动点迭代和 Newton-Raphson 迭代，观察：不动点迭代要迭代 $24$ 次才达到 Newton-Raphson 迭代 $4$ 次迭代的精度。实现数值例子，并定性说明理由。

**习题 1.2.2-3 (重根问题的迭代格式)** @24

对于 $F(x)=(x-2)^2\mathrm{e}^x$，构造两次收敛的迭代格式，并用数值例子说明。

**习题 1.2.2-4 (Aitken加速的收敛速度)** @24

（Aitken 加速）对于 $p$ 次收敛的迭代序列，证明：

$$\tilde{x}_{n+1}=x_n-\frac{(x_{n+1}-x_n)^2}{x_{n+2}-2x_{n+1}+x_n}\tag{1.2.28}$$

有更快的收敛速度。

**习题 1.2.2-5 (Steffensen迭代的收敛条件)** @24

（Steffensen 迭代）考虑 Aitken 加速技术和不动点迭代的结合：对于不动点问题 $x=G(x)$，构造序列

$$x_{n+1}=x_n-\frac{(G(x_n)-x_n)^2}{G(G(x_n))-2G(x_n)+x_n},$$

产生的序列是二次收敛的，试着给出二次收敛的条件。

**习题 1.2.3-1 (不同初始值的收敛行为)** @27

对离散 Logistic 方程的不动点迭代，取 $\alpha=1$，观察取不同初始值（$x_0<0$，$0<x_0<1$ 和 $x_0>1$），迭代格式的收敛行为。

**习题 1.2.3-2 (Logistic迭代收敛范围)** @27

对上题所述的收敛行为进行理论分析，证明：当 $x_0<0$ 或 $x_0>\dfrac{1+\alpha}{\alpha}$ 时，$x_n\to-\infty$；当 $0<x_0<\dfrac{1+\alpha}{\alpha}$ 时，$x_n\to1$。

**习题 1.2.3-3 (临界参数的证明)** @27

证明当 $x$ 满足 (1.2.37) 时，方程 (1.2.39) 的根为 $\alpha=\pm\sqrt{6}$。

**习题 1.2.3-4 (解释迭代的振荡行为)** @27

前文中的分析说明了当 $\alpha=2.1$ 时，可能会出现两个新的不动点：$\alpha_3\approx1.1286$ 和 $\alpha\approx0.8237$，但不能解释迭代的振荡行为，请解释图 1.9 中图(b)。

**习题 1.2.3-5 (二四八分叉的参数值)** @27

分别计算 Logistic 方程不动点迭代出现 $2$，$4$，$8$ 分叉时 $\alpha$ 的取值。

### 1.3 离散范数和连续范数（p27–29）

**定义 (向量范数)** @27

当考虑多维函数的迭代或函数的逼近时，为度量向量和函数的大小需要用到范数。一个 $n$ 维复向量 $\boldsymbol{x}=(x_1,x_2,\cdots,x_n)$ 的 $\ell_p$-范数定义为

$$\|\boldsymbol{x}\|_{\ell_p}=\left(\sum_{i=1}^{n}|x_i|^p\right)^{\frac{1}{p}},\quad p\geqslant1.$$

**注 (常用向量范数)** @28

比较常用的有 1-范数、2-范数和 $\infty$-范数：

$$\|\boldsymbol{x}\|_{\ell_1}=\sum_{i=1}^{n}|x_i|,\qquad\|\boldsymbol{x}\|_{\ell_2}=\sqrt{\boldsymbol{x}^{\mathrm{H}}\boldsymbol{x}},\qquad\|\boldsymbol{x}\|_{\ell_\infty}=\max_{1\leqslant i\leqslant n}|x_i|.$$

这里 $\boldsymbol{x}^{\mathrm{H}}$ 是向量 $\boldsymbol{x}$ 的共轭转置：$\boldsymbol{x}^{\mathrm{H}}=\bar{\boldsymbol{x}}^{\mathrm{T}}$。

**注 (范数等价性)** @28

有限维空间的范数是等价的，但等价关系中的常数与维数有关，例如：

$$\|\boldsymbol{x}\|_{\ell_\infty}\leqslant\|\boldsymbol{x}\|_{\ell_2},\qquad\|\boldsymbol{x}\|_{\ell_2}\leqslant n\|\boldsymbol{x}\|_{\ell_\infty}.$$

**定义 (诱导矩阵范数)** @28

利用向量的 $p$-范数定义，可定义由向量诱导的矩阵 $\boldsymbol{A}=(a_{ij})_{m\times n}$ 的 $p$-范数：

$$\|\boldsymbol{A}\|_p=\max_{\boldsymbol{x}\neq0}\frac{\|\boldsymbol{A}\boldsymbol{x}\|_{\ell_p}}{\|\boldsymbol{x}\|_{\ell_p}},\quad p\geqslant1.\tag{1.3.1}$$

**命题 (矩阵的1-范数与无穷范数)** @28

矩阵 $\boldsymbol{A}$ 的 1-范数和 $\infty$-范数为

$$\|\boldsymbol{A}\|_1=\max_{1\leqslant j\leqslant n}\sum_{i=1}^{m}|a_{ij}|,\qquad\|\boldsymbol{A}\|_\infty=\max_{1\leqslant i\leqslant m}\sum_{j=1}^{n}|a_{ij}|.\tag{1.3.2}$$

**命题 (矩阵的2-范数)** @28

矩阵 $\boldsymbol{A}$ 的 2-范数为

$$\|\boldsymbol{A}\|_2=\left(\rho(\boldsymbol{A}^{\mathrm{H}}\boldsymbol{A})\right)^{\frac{1}{2}}=\sigma_{\max}(\boldsymbol{A}),\tag{1.3.3}$$

其中 $\rho(\boldsymbol{B})$ 指矩阵 $\boldsymbol{B}$ 的谱半径：

$$\rho(\boldsymbol{B})=\max\{|\lambda|:\det(\boldsymbol{B}-\lambda\boldsymbol{I})=0\},$$

而 $\sigma_{\max}(\boldsymbol{A})$ 是矩阵 $\boldsymbol{A}$ 的最大奇异值。

**定义 (函数范数)** @28

定义在区域 $\Omega$ 上的函数，其 $L^p(\Omega)$-范数为

$$\|u(\boldsymbol{x})\|_{L^p(\Omega)}=\left(\int_{\Omega}|u(\boldsymbol{x})|^p\,\mathrm{d}\boldsymbol{x}\right)^{\frac{1}{p}},\quad p\geqslant1.$$

如果一个可测函数 $L^p(\Omega)$-范数有界，就说 $u(\boldsymbol{x})\in L^p(\Omega)$。特别地，若 $u\in L^2(\Omega)$，就说函数平方可积。

**注 (本质上界)** @28

当 $p=+\infty$ 时，函数的 $L^\infty(\Omega)$-范数为函数本质上界，即除去一个零测度集外的上确界值：

$$\|u(\boldsymbol{x})\|_{L^\infty(\Omega)}=\operatorname*{ess\,sup}_{\boldsymbol{x}\in\Omega}|u(\boldsymbol{x})|.$$

**定义 (连续函数空间范数)** @29

当函数在 $\Omega$ 上一致连续，$L^\infty(\Omega)$ 就是函数绝对值的最大值，即 $C(\bar{\Omega})$-范数：

$$\|u(\boldsymbol{x})\|_{C(\bar{\Omega})}=\sup_{\boldsymbol{x}\in\Omega}|u(\boldsymbol{x})|.$$

**定义 (C^m空间范数)** @29

如果函数直到 $m$ 阶导数也一致连续，则定义 $C^m(\bar{\Omega})$ 空间，其范数为

$$\|u(\boldsymbol{x})\|_{C^m(\bar{\Omega})}=\max_{0\leqslant|\alpha|\leqslant m}\sup_{\boldsymbol{x}\in\Omega}|D^\alpha u|,$$

这里 $\alpha=(\alpha_1,\cdots,\alpha_d)$，$|\alpha|=\sum_{i=1}^d\alpha_i$，$D^\alpha u=\frac{\partial^{|\alpha|}u}{\partial x_1^{\alpha_1}\cdots\partial x_d^{\alpha_d}}$ 为 $|\alpha|$ 阶偏导数。

**注 (连续可微性的例子)** @29

绝对值函数 $u(x)=|x|$ 在 $[-1,1]$ 上连续，属于 $C([-1,1])$；但它在 $0$ 点不可微，所以不属于 $C^1([-1,1])$。

**定义 (Sobolev空间范数)** @29

如果一个函数本身并直到 $m$ 阶导数平方可积，则称 $u(\boldsymbol{x})\in H^m(\Omega)$，其范数定义为

$$\|u(\boldsymbol{x})\|_{H^m(\Omega)}=\left(\sum_{|\alpha|\leqslant m}\|D^\alpha u\|_{L^2(\Omega)}^2\right)^{\frac12}.\tag{1.3.4}$$

例如对于一维区域 $\Omega=[a,b]$，$u\in H^1(\Omega)$ 意味着

$$\|u\|_{H^1(\Omega)}=\left(\int_a^b\left(|u|^2+\left|\frac{\mathrm{d}u}{\mathrm{d}x}\right|^2\right)\mathrm{d}x\right)^{\frac12}\tag{1.3.5}$$

有界。$u(x)=|x|$ 虽不属于 $C^1([-1,1])$，但可以证明它属于 $H^1([-1,1])$。

### 1.4 函数的逼近（p29–41）

**构造 (Taylor多项式逼近)** @29

对于一般函数 $f(x)$，常用多项式、指数函数、对数函数、三角函数和有理多项式等来近似。Taylor 展开是一种多项式近似：

$$f(x)=p_n(x)+r_n(x),$$

$$p_n(x)=f(x_0)+f'(x_0)(x-x_0)+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n,$$

其中 $n$ 次多项式 $p_n(x)$ 由 $f(x)$ 在 $x_0$ 的函数值和各阶导数值构造。

**命题 (Taylor余项的积分与Lagrange形式)** @30

利用分部积分，余项 $r_n(x)=f(x)-p_n(x)$ 可表示为

$$r_n(x)=\int_{x_0}^{x}f^{(n+1)}(s)\frac{(x-s)^n}{n!}\,\mathrm{d}s.$$

也可写成 Lagrange 形式：存在 $x$ 和 $x_0$ 之间的值 $\xi$，使

$$r_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}.$$

**注 1.4.1 (Taylor级数反例)** @30

考虑函数

$$f(x)=\begin{cases}\mathrm{e}^{-\frac{1}{x^2}},&x\neq0,\\ 0,&x=0.\end{cases}$$

这个函数的 Taylor 级数收敛，但是不收敛到 $f(x)$。

**定理 1.4.2 (Weierstrass逼近定理)** @30

假设 $f(x)\in C[-1,1]$，即 $f$ 是 $[-1,1]$ 上的连续函数，那么任给 $\epsilon>0$，存在一个多项式 $p(x)$，使得

$$\|f(x)-p(x)\|_{C[-1,1]}<\epsilon.\tag{1.4.1}$$

Bernstein 给出了著名的 Bernstein 多项式，说明上述 $p(x)$ 可以显式构造。

**例 1.4.3 (Lagrange插值多项式)** @30

已知函数在 $n+1$ 个点 $x_0<x_1<\cdots<x_n$ 上的函数值 $f(x_i)$，问能否找到一个 $n$ 次多项式 $p_n(x)$，使得在这些离散点 $x_i$ 上函数值相等：

$$p_n(x_i)=f(x_i),\quad i=0,1,\cdots,n.\tag{1.4.2}$$

设 $p_n(x)=a_0+a_1x+\cdots+a_nx^n$（称为 Lagrange 插值多项式），按要求在插值点 $x_i$ 上有

$$a_0+a_1x_i+\cdots+a_nx_i^n=f(x_i),\quad i=0,1,\cdots,n.\tag{1.4.3}$$

**命题 (插值线性方程组)** @31

将 (1.4.3) 写成线性方程组

$$\boldsymbol{A}\boldsymbol{a}=\boldsymbol{f},\tag{1.4.4}$$

其中

$$\boldsymbol{A}=\begin{pmatrix}1&x_0&\cdots&x_0^n\\ 1&x_1&\cdots&x_1^n\\ \vdots&\vdots&&\vdots\\ 1&x_n&\cdots&x_n^n\end{pmatrix},\quad\boldsymbol{a}=\begin{pmatrix}a_0\\ a_1\\ \vdots\\ a_n\end{pmatrix},\quad\boldsymbol{f}=\begin{pmatrix}f(x_0)\\ f(x_1)\\ \vdots\\ f(x_n)\end{pmatrix}.$$

**命题 (Vandermonde矩阵的行列式)** @31

上述矩阵 $\boldsymbol{A}$ 是 Vandermonde 矩阵，其行列式为

$$\det(\boldsymbol{A})=\prod_{0\leqslant i<j\leqslant n}(x_j-x_i).$$

因此节点两两互异时 $\boldsymbol{A}$ 非奇异，系数 $\boldsymbol{a}=\boldsymbol{A}^{-1}\boldsymbol{f}$。

**命题 (数据拟合的最小二乘解)** @31

若数据点个数不等于 $n+1$，得到的不是插值多项式而是数据拟合，此时系数

$$\boldsymbol{a}=(\boldsymbol{A}^{*}\boldsymbol{A})^{-1}\boldsymbol{A}^{*}\boldsymbol{f},\tag{1.4.5}$$

即线性方程 (1.4.4) 的最小二乘解；这样得到的 $p_n(x)$ 与 $f(x)$ 在离散 $\ell_2$-范数意义下误差最小。

**例 1.4.4 (等距节点插值误差)** @31

在区间 $[-1,1]$ 中用 $n$ 次多项式逼近函数

$$f(x)=\mathrm{e}^{\sin kx},\tag{1.4.6}$$

实验取等分节点 $x_i=-1+\frac{2i}{N}$，用这些点上的值构造插值函数 $p_N(x)$，考察逼近误差随 $N$ 的变化。

**例 1.4.5 (最小二乘数据拟合)** @32

假设实验数据满足

$$f(x)=a_0x^3+a_1x^2+a_2x+a_3,\tag{1.4.7}$$

有大量实验数据 $(x_i,y_i)$（$i=1,\cdots,100$），实验数据与真实数据有一定差异且差异满足均匀分布，要求从实验数据中估计出系数 $a_i$。

#### 1.4.1 函数的插值 @34

**构造 (线性插值)** @34

在区间 $[a,b]$ 上，如果知道函数在两端点的值 $f(a)$ 和 $f(b)$，可用线性函数逼近：

$$p_1(x)=f(a)\frac{b-x}{b-a}+f(b)\frac{x-a}{b-a}.\tag{1.4.9}$$

其中 $\phi_a(x)=\frac{b-x}{b-a}$ 可视为一个基函数：

$$\phi_a(a)=1,\quad\phi_a(b)=0.\tag{1.4.10}$$

类似地 $\phi_b(x)=\frac{x-a}{b-a}$ 是在点 $b$ 的基函数。

**构造 (二次Lagrange插值)** @34

若知道 $f(x)$ 在 3 个点 $x_0,x_1,x_2$ 上的值 $f_0,f_1,f_2$，可有二次函数逼近

$$p_2(x)=f_0\phi_0(x)+f_1\phi_1(x)+f_2\phi_2(x),\tag{1.4.11}$$

其中基函数 $\phi_i(x)$（$i=0,1,2$）是二次多项式，且

$$\phi_i(x_j)=\delta_{ij},\quad j=0,1,2.\tag{1.4.12}$$

**注 (二次插值基函数)** @35

在点 $x_0$ 上的基函数为

$$\phi_0(x)=\frac{(x-x_1)(x-x_2)}{(x_0-x_1)(x_0-x_2)},$$

在点 $x_1$ 和 $x_2$ 上的基函数分别为

$$\phi_1(x)=\frac{(x-x_0)(x-x_2)}{(x_1-x_0)(x_1-x_2)},\qquad\phi_2(x)=\frac{(x-x_0)(x-x_1)}{(x_2-x_0)(x_2-x_1)}.$$

**构造 (Lagrange插值多项式)** @35

一般地，给定 $n+1$ 个点 $x_0<x_1<\cdots<x_n$，得到函数 $f(x)$ 的 Lagrange 插值多项式

$$p_n(x)=\sum_{k=0}^{n}f(x_k)\phi_k(x),\tag{1.4.13}$$

其中基函数 $\phi_k(x)$ 是满足 $\phi_k(x_i)=\delta_{ki}$ 的 $n$ 次多项式：

$$\phi_k(x)=\prod_{\substack{i=0\\ i\neq k}}^{n}\frac{x-x_i}{x_k-x_i}.\tag{1.4.14}$$

**命题 (Lagrange基函数的另一种表示)** @35

记 $\omega_n(x)=\prod_{i=0}^{n}(x-x_i)$，则

$$\phi_k(x)=\frac{\omega_n(x)}{\omega_n'(x_k)(x-x_k)}.\tag{1.4.15}$$

**引理 1.4.6 (Lagrange插值余项)** @35

如果 $f(x)$ 在区间 $I$ 上直到 $n+1$ 次导数都连续，$x_i$（$i=0,1,\cdots,n$）是 $I$ 上的 $n+1$ 个互异插值点，$p_n(x)$ 是相应的 Lagrange 插值多项式，那么有

$$r_n(x)=f(x)-p_n(x)=\frac{f^{(n+1)}(\xi_x)}{(n+1)!}\omega_n(x),\tag{1.4.16}$$

这里 $\xi_x$ 为区间 $(x_0,x_n)$ 上的某一点。

**注 1.4.7 (余项导数的连续性)** @36

在引理 1.4.6 的条件下，可以证明 $f^{(n+1)}(\xi_x)$ 是关于 $x$ 的连续函数。

**定义 (Hermite插值多项式)** @36

如果插值多项式在节点与被插值函数 $f(x)$ 的函数值及导数值都相同，称其为 Hermite 插值多项式。给定 $f\in C^{N+1}[a,b]$ 和节点 $a\leqslant x_1<\cdots<x_n\leqslant b$，构造 $N$ 阶多项式 $H_N(x)$ 使

$$H_N^{(j)}(x_i)=f^{(j)}(x_i),\quad0\leqslant j\leqslant m_i,\ 1\leqslant i\leqslant n,$$

其中 $N=\sum_{i=1}^{n}(m_i+1)-1$（$n$ 个节点且仅要求一阶导数时 $N=2n-1$）。

**命题 (Hermite插值的误差估计)** @36

对上述 Hermite 插值多项式，存在 $\xi\in[a,b]$，使

$$f(x)-H_N(x)=\frac{f^{(N+1)}(\xi)}{(N+1)!}\prod_{i=1}^{n}(x-x_i)^{m_i+1}.\tag{1.4.17}$$

**注 (插值节点的选取)** @36

假设区间为 $[-1,1]$，常见的 3 种取点方式是：

- 等距节点：$x_j=-1+\frac{2j}{N}$（$0\leqslant j\leqslant N$）；- Chebyshev 多项式极值点：$x_j=-\cos\frac{j\pi}{N}$（$0\leqslant j\leqslant N$），或 Chebyshev 多项式零点：$x_j=-\cos\frac{2j-1}{2N}\pi$（$j=1,\cdots,N$）；- Legendre 多项式极值点或零点。

等距节点最常见方便；用 Chebyshev 极值点作为插值节点可以得到更好的逼近性。

**定义 (Lebesgue函数与Lebesgue常数)** @37

取不同的插值节点会得到不同的 Lebesgue 常数 $\Lambda_N$。Lebesgue 函数 $\lambda_N(x)$ 和 Lebesgue 常数 $\Lambda_N$ 定义为

$$\lambda_N(x)=\sum_{i=0}^{N}|\phi_i(x)|,\qquad\Lambda_N=\max_{-1\leqslant x\leqslant1}\lambda_N(x).\tag{1.4.18}$$

**定理 1.4.8 (Lebesgue不等式)** @37

对于 $f(x)\in C[-1,1]$ 的 $N+1$ 点 Lagrange 插值 $L_N(f)$，有

$$\|f(x)-L_N(f)\|_{C[-1,1]}\leqslant(1+\Lambda_N)\min_{p_N(x)\in P_N}\|f(x)-p_N(x)\|_{C[-1,1]}.\tag{1.4.19}$$

**命题 (插值对多项式的精确性)** @37

对任意 $N$ 阶多项式 $p_N(x)\in P_N$，有

$$L_N(p_N(x))=p_N(x),\tag{1.4.20}$$

即 $N$ 阶多项式 $p_N(x)$ 的 $N+1$ 点 Lagrange 插值就是它本身。

**命题 (Faber估计)** @38

对任意一组插值点 $\{x_i\}_{i=0}^{N}$，有

$$\Lambda_N>\frac{4}{\pi^2}\ln N-1.\tag{1.4.23}$$

当 $N$ 趋于无穷时 $\Lambda_N$ 趋于无穷。基于此，对于任意给定的一组插值点，总存在一个连续函数 $f$，使得在这组插值点上构造的 Lagrange 多项式 $L_N(f)$ 的最大值趋于无穷。

**命题 (Erdős估计)** @38

存在常数 $c$，使得当 $N$ 足够大时

$$\left|\Lambda_N-\frac{2}{\pi}\ln N\right|>-c.\tag{1.4.24}$$

**命题 (最优Lebesgue常数的渐近式)** @38

使 Lebesgue 常数最小的最优插值点没有显式表达式，但可以证明

$$\Lambda_N=\frac{2}{\pi}\ln N+\frac{2}{\pi}\left(\gamma+\ln\frac{4}{\pi}\right)+O\left(\left(\frac{\ln\ln N}{\ln N}\right)^2\right),\tag{1.4.25}$$

这里 $\gamma$ 是 Euler 常数，约为 $0.577$。

**命题 (三类节点的Lebesgue常数)** @38

对于 3 种不同的节点选取，其 Lebesgue 常数分别为

$$\Lambda_N^{\mathrm{Ch}}=O(\ln N),\qquad\Lambda_N^{\mathrm{Leg}}=O(\sqrt{N}),\qquad\Lambda_N^{\mathrm{eq}}=O\left(\frac{2^N}{N\ln N}\right).\tag{1.4.26}$$

**注 (Runge现象)** @38

对等距节点的 Lagrange 插值，其 Lebesgue 常数 $\Lambda_N^{\mathrm{eq}}$ 可能指数增长（含 $2^N$ 因子），这从某一方面解释了 Runge 现象的原因：Runge（1901）发现对于函数

$$f(x)=\frac{1}{1+25x^2},\tag{1.4.27}$$

其等距 Lagrange 插值多项式只在 $x=0$ 附近逼近得比较好，在两端点 $x=\pm1$ 附近发散，而且随着多项式次数的增加而变坏。

**注 (避免Runge现象的方法)** @39

通常为避免 Runge 现象可用两种方法：

- 用不等距插值节点，例如 Chebyshev 多项式零点。此时端点 $x=\pm1$ 附近两节点距离是 $O\left(\frac{1}{N^2}\right)$，而等距节点是 $O\left(\frac{1}{N}\right)$。- 用分片多项式（或样条函数）逼近：把区间分成许多小段，每段上用低次多项式（$N<8$），通过缩小区间长度提高近似程度。

**命题 (Chebyshev零点插值的逼近估计)** @39

Chebyshev 多项式插值近似一致最优逼近。若插值节点为 Chebyshev 多项式的 $N+1$ 个零点，得到的 $N$ 次插值多项式 $L_N$ 对 $f\in C^{N+1}[-1,1]$ 有逼近估计

$$\|f(x)-L_N(f)\|_{C[-1,1]}\leqslant\frac{1}{2^N(N+1)!}\|f^{(N+1)}\|_{C[-1,1]}.\tag{1.4.28}$$

#### 1.4.2 插值多项式的Newton表示 @39

**定义 (一阶差商)** @39

如果知道函数在两点 $x_0$ 和 $x_1$ 上的函数值，可定义一阶差商

$$f[x_0,x_1]=\frac{f(x_1)-f(x_0)}{x_1-x_0}.$$

显然一阶差商就是直线的斜率。

**构造 (线性插值的Newton形式)** @40

过 $x_0$ 和 $x_1$ 的线性多项式为

$$p_1(x)=f(x_0)+(x-x_0)f[x_0,x_1].$$

利用一阶差商 $f[x_0,x]$，$f(x)$ 本身也可表示成

$$f(x)=f(x_0)+(x-x_0)f[x_0,x].$$

**定义 (二阶差商)** @40

给定 3 点 $x_0,x_1,x_2$，定义二阶差商

$$f[x_0,x_1,x_2]=\frac{f[x_1,x_2]-f[x_0,x_1]}{x_2-x_0}.$$

如果 $f(x)$ 是二次多项式 $f(x)=a+bx+cx^2$，那么 $f[x_0,x_1,x_2]=c$，或 $f[x_0,x_1,x]=c$。

**构造 (二次插值的Newton形式)** @40

过 3 点的二次多项式为

$$p_2(x)=f(x_0)+(x-x_0)f[x_0,x_1]+(x-x_0)(x-x_1)f[x_0,x_1,x_2],$$

而 $f(x)$ 也可表示成

$$f(x)=f(x_0)+(x-x_0)f[x_0,x_1]+(x-x_0)(x-x_1)f[x_0,x_1,x].$$

**命题 (线性插值误差的差商表示)** @40

利用上述关系式，线性插值误差可表示为

$$r_1(x)=f(x)-p_1(x)=(x-x_0)(x-x_1)f[x_0,x_1,x].$$

**定义 (k阶差商)** @40

一般地，可以定义 $k$ 阶差商

$$f[x_0,x_1,\cdots,x_k]=\frac{f[x_1,\cdots,x_k]-f[x_0,\cdots,x_{k-1}]}{x_k-x_0}.$$

**构造 (Newton插值多项式)** @40

用差商表示插值多项式：

$$p_n(x)=f(x_0)+f[x_0,x_1](x-x_0)+\cdots+f[x_0,x_1,\cdots,x_{n-1},x_n]\prod_{i=0}^{n-1}(x-x_i).$$

其插值误差可以表示成

$$r_n(x)=f(x)-p_n(x)=f[x_0,x_1,\cdots,x_n,x]\prod_{i=0}^{n}(x-x_i).\tag{1.4.29}$$

**命题 (差商与导数的关系)** @41

假设 $x_0<x_1<\cdots<x_n$，如果 $f(x)$ 的 $n+1$ 阶导数 $f^{(n+1)}$ 在 $(x_0,x_n)$ 上连续，则存在点 $\xi\in(x_0,x_n)$，有

$$f[x_0,x_1,\cdots,x_n,x]=\frac{f^{(n+1)}(\xi)}{(n+1)!}.\tag{1.4.30}$$

这也就得到了原来余项的估计 (1.4.16)。对于 Hermite 多项式，差商中出现重节点时 (1.4.30) 仍然成立。

**命题 (重节点差商)** @41

特别地，

$$f[x_0,x_1,\cdots,x_n,x,x]=\frac{\mathrm{d}f[x_0,x_1,\cdots,x_n,x,x]}{\mathrm{d}x}=\lim_{\tilde{x}\to x}f[x_0,x_1,\cdots,x_n,x,\tilde{x}],$$

因此当 $f$ 的 $n+2$ 阶导数连续时，存在点 $\zeta\in(x_0,x_n)$，使得

$$f[x_0,x_1,\cdots,x_n,x,x]=\frac{f^{(n+2)}(\zeta)}{(n+2)!},\tag{1.4.31}$$

这里 $x_i$ 可以是重的。

#### 习题（p34–41）

**习题 1.4-1 (范数等价关系的证明)** @34

有限维空间的范数都等价的，但是等价系数与空间的维数有关，证明如下范数等价关系：对于 $n$ 维向量 $\boldsymbol{x}$，当 $1\leqslant p\leqslant q$ 时有

$$\|\boldsymbol{x}\|_{\ell_q}\leqslant\|\boldsymbol{x}\|_{\ell_p}\leqslant n^{\frac{1}{p}-\frac{1}{q}}\|\boldsymbol{x}\|_{\ell_q}.\tag{1.4.8}$$

**习题 1.4-2 (Vandermonde矩阵可逆性)** @34

当 $x_0<x_1<\cdots<x_n$ 时候，证明 (1.4.4) 中的矩阵 $\boldsymbol{A}$ 可逆。

**习题 1.4-3 (Taylor展开逼近程度演示)** @34

写一段程序，演示 Taylor 展开对注 1.4.1 中函数的逼近程度。

**习题 1.4-4 (插值与拟合程序比较)** @34

写一个求 Lagrange 插值和拟合的程序，比较你的结果和用 MATLAB 命令 polyfit 与 polyval 得到的结果是否相同，并查看 polyfit 和 polyval 的源代码，想一下数学上有什么差别。

**习题 1.4-5 (多项式次数较大的警告)** @34

在上题所述的代码中，当多项式次数比较大的时候，MATLAB 会发出一些警告信息，请分析一下原因。

**习题 1.4-6 (实验误差分布的影响)** @34

重复上述第二个例子，用数值试验查看不同实验误差水平和误差分布（例如正态分布）对拟合曲线的影响。

**习题 1.4-7 (实验误差对系数的影响)** @34

分析实验误差水平对 (1.4.7) 式中系数 $a_i$ 的影响。

**习题 1.4.2-1 (Hermite插值误差证明)** @41

对于 Hermite 插值多项式，要求节点函数值和一阶导数值，则有 $N=2n-1$，证明其插值误差满足：

$$f(x)-H_N(x)=\frac{f^{(N+1)}(\xi)}{(N+1)!}\prod_{i=1}^{n}(x-x_i)^2.$$

**习题 1.4.2-2 (阅读Runge例子文章)** @41

阅读 Epperson 的文章：“On the Runge Example”，Amer. Math. Monthly，94 (1987)，329–341。

**习题 1.4.2-3 (阅读重心Lagrange插值文章)** @41

阅读 Berrut 和 Trefethen 的文章，“Barycentric Lagrange Interpolation”，SIAM Review，46(3)(2004)，501–517。

**习题 1.4.2-4 (有限维子空间最佳逼近)** @41

证明：如果 $V$ 是一个赋范线性空间，$W$ 是 $V$ 中的一个有限维子空间，那么给定 $v\in V$，存在 $w^*\in W$，使得

$$\|v-w^*\|\leqslant\|v-w\|,\qquad\forall w\in W.\tag{1.4.32}$$

**习题 1.4.2-5 (Chebyshev节点估计)** @41

对于给定 $n$，定义插值点为 $x_i=-\cos\dfrac{(2i-1)\pi}{2n}$（$1\leqslant i\leqslant n$），那么

$$\Lambda_n<\frac{2}{\pi}\ln n+4.\tag{1.4.33}$$

**习题 1.4.2-6 (演示Runge现象)** @41

请写一段代码演示一下 Runge 现象，并说明一下等距节点插值和 Chebyshev 多项式插值逼近的差异。

**习题 1.4.2-7 (归纳法证明误差公式)** @41

用归纳法证明误差公式 (1.4.16)。

### 1.5 数值积分（p42–54）

**构造 (插值型求积公式)** @42

需要计算 $f(x)$ 在区间 $[a,b]$ 上的积分

$$I(f)=\int_a^b f(x)\,\mathrm{d}x,\tag{1.5.1}$$

可用 $f(x)$ 的 Lagrange 插值多项式 $p_n(x)$ 的积分来近似，$I(p_n(x))$ 可以精确计算：

$$I_n(f)=I(p_n)=\int_a^b p_n(x)\,\mathrm{d}x=\sum_{k=0}^{n}w_k f(x_k).\tag{1.5.2}$$

**定义 (求积系数)** @42

公式 (1.5.2) 中的系数为

$$w_k=\int_a^b \phi_k(x)\,\mathrm{d}x,\quad k=0,1,\cdots,n.\tag{1.5.3}$$

**构造 (梯形公式)** @42

选择线性多项式 $p_1(x)=f(a)+(x-a)\bigl(f(b)-f(a)\bigr)/(b-a)$ 逼近 $f(x)$，得到梯形公式（trapezoidal rule）：

$$I_1(f)=\frac{b-a}{2}\bigl[f(a)+f(b)\bigr].\tag{1.5.4}$$

**构造 (Simpson公式)** @42

取 3 点 $a$、$(a+b)/2$ 和 $b$ 上的二次多项式 $p_2(x)$ 逼近 $f(x)$，得到 Simpson 公式：

$$I_2(f)=\frac{b-a}{6}\left[f(a)+4f\left(\frac{a+b}{2}\right)+f(b)\right].\tag{1.5.5}$$

**构造 (3/8规则Simpson公式)** @42

设 $x_i=a+i(b-a)/3$，得到 $\frac{3}{8}$ 规则的 Simpson 公式：

$$I_3(f)=\frac{b-a}{8}\bigl[f(x_0)+3f(x_1)+3f(x_2)+f(x_3)\bigr].\tag{1.5.6}$$

**构造 (Cotes公式)** @42

设 $x_i=a+i(b-a)/4$，得到 Cotes 公式：

$$I_4(f)=\frac{b-a}{90}\bigl[7f(x_0)+32f(x_1)+12f(x_2)+32f(x_3)+7f(x_4)\bigr].\tag{1.5.7}$$

**构造 (Newton-Cotes积分公式)** @42

取区间 $[a,b]$ 上的等距节点 $x_i=a+i(b-a)/n$（$i=0,1,\cdots,n$），得到的积分公式称为 Newton-Cotes 积分公式，其系数为

$$w_k=\int_a^b\prod_{\substack{i=0\\ i\neq k}}^{n}\frac{x-x_i}{x_k-x_i}\,\mathrm{d}x=\frac{b-a}{n}\int_0^n\prod_{\substack{i=0\\ i\neq k}}^{n}\frac{s-i}{k-i}\,\mathrm{d}s.$$

**例 1.5.1 (Newton-Cotes求积)** @43

用 Newton-Cotes 求积公式计算 $x^n$（$n=1,\cdots,7$）在 $[0,1]$ 上的积分。计算表明 Newton-Cotes 公式对低阶多项式的积分可以精确逼近，但对高阶多项式的积分精度不高。

**定义 (代数精度)** @43

如果一个积分公式对 $n$ 次多项式精确成立，则称该求积公式有 $n$ 阶代数精度。

**命题 (Newton-Cotes公式的代数精度)** @43

Newton-Cotes 求积公式至少具有 $n$ 阶代数精度；如果 $n$ 为偶数，则具有 $n+1$ 阶代数精度。

**命题 (求积误差的差商表示)** @43

利用 Newton 插值多项式的表达式，数值积分的误差为

$$E_n(f)=\int_a^b f(x)\,\mathrm{d}x-I_n(f)=\int_a^b r_n(x)\,\mathrm{d}x=\int_a^b f[x_0,x_1,\cdots,x_n,x]\omega_n(x)\,\mathrm{d}x,$$

其中 $f[x_0,x_1,\cdots,x_n,x]$ 是 $x_0,x_1,\cdots,x_n,x$ 上的 $n+1$ 阶差商，$\omega_n(x)=\prod_{i=0}^{n}(x-x_i)$。

**命题 (梯形公式误差的差商形式)** @43

对梯形公式（$n=1$），$\omega_1(x)=(x-a)(x-b)$ 在 $(a,b)$ 保持同一符号，由积分中值定理，存在 $\eta\in(a,b)$，使

$$E_1(f)=f[a,b,\eta]\int_a^b\omega_1(x)\,\mathrm{d}x=f[a,b,\eta]\left(-\frac{(b-a)^3}{6}\right).$$

**命题 (梯形公式的误差)** @44

进一步由差商估计可得，存在 $\xi\in(a,b)$，使

$$E_1(f)=-\frac{f''(\xi)}{12}(b-a)^3.$$

**命题 (Simpson公式误差的差商表示)** @44

当 $n=2$ 时求积公式为 Simpson 公式，误差为

$$E_2(f)=\int_a^b f\left[a,\frac{a+b}{2},b,x\right]\omega_2(x)\,\mathrm{d}x,$$

其中 $\omega_2(x)=(x-a)(x-b)\left(x-\frac{a+b}{2}\right)$ 在 $(a,b)$ 不保持同一符号，但关于中点 $\frac{a+b}{2}$ 反对称，故 $\int_a^b\omega_2(x)\,\mathrm{d}x=0$。

**命题 (Simpson公式的误差)** @44

利用差商恒等式，注意到 $\left(x-\frac{a+b}{2}\right)\omega_2(x)=\left(x-\frac{a+b}{2}\right)^2\omega_1(x)$ 在 $(a,b)$ 不变号，存在 $\xi\in(a,b)$，使

$$E_2(f)=\frac{f^{(4)}(\xi)}{4!}\int_a^b\left(x-\frac{a+b}{2}\right)\omega_2(x)\,\mathrm{d}x=-\frac{f^{(4)}(\xi)}{2880}(b-a)^5.$$

**命题 (Newton-Cotes公式的一般误差)** @44

对一般的 $n$，数值积分误差估计为

$$E_n(f)=\begin{cases}\dfrac{f^{(n+1)}(\xi)}{(n+1)!}\left(\dfrac{b-a}{n}\right)^{n+2}\displaystyle\int_0^n\prod_{i=0}^{n}(s-i)\,\mathrm{d}s, & n\text{ 为奇数},\\[8pt]\dfrac{f^{(n+2)}(\xi)}{(n+2)!}\left(\dfrac{b-a}{n}\right)^{n+3}\displaystyle\int_0^n\left(s-\frac{n}{2}\right)\prod_{i=0}^{n}(s-i)\,\mathrm{d}s, & n\text{ 为偶数}.\end{cases}$$

**命题 (3/8规则与Cotes公式的误差)** @45

特别地，对于 $\frac{3}{8}$ 规则 Simpson 公式和 Cotes 公式有

$$E_n(f)=\begin{cases}-\dfrac{f^{(4)}(\xi)}{6480}(b-a)^5, & \frac{3}{8}\text{ 规则 Simpson 公式},\\[8pt]-\dfrac{f^{(6)}(\xi)}{1935360}(b-a)^7, & \text{Cotes 公式}.\end{cases}$$

**注 (精确成立的多项式次数)** @45

当 $n$ 为偶数时，求积公式为 $n+1$ 阶代数精度：梯形公式对一次多项式精确成立；Simpson 公式和 $\frac{3}{8}$ 规则 Simpson 公式对三次多项式精确成立；Cotes 公式对五次多项式精确成立。

**构造 (中点公式)** @45

矩形公式（或中点公式）为

$$I_0(f)=(b-a)f\left(\frac{a+b}{2}\right).\tag{1.5.8}$$

**命题 (中点公式的误差)** @45

中点公式的误差是 $\frac{f''(\xi)}{24}(b-a)^3$，该数值积分公式对一次多项式也是精确成立的。

**注 (Runge现象与改进途径)** @45

在固定区间中用 $n$ 次多项式逼近函数，误差有 $O(2^n)$ 增长的 Runge 现象，因此积分公式不会随 $n$ 的增长而变得准确。解决方法有两种：把区间分成许多小区间后在小区间上用 Newton-Cotes 公式，即复化求积公式（composite integration formulas）；或用高精度的 Gauss 求积公式（也可用在小区间上）。

#### 1.5.1 复化求积公式 @45

**定义 (复化求积公式)** @45

先把区间 $[a,b]$ 进行 $N$ 等分，步长 $h=(b-a)/N$，节点 $x_i=a+i\times h$（$i=0,\cdots,N$），然后在每个小区间 $[x_i,x_{i+1}]$ 上应用 Newton-Cotes 求积公式，得到的求积公式称为复化求积公式。

**构造 (复化梯形公式)** @45

$$M_N(f)=\frac{h}{2}\sum_{i=0}^{N-1}\bigl(f(x_i)+f(x_{i+1})\bigr).\tag{1.5.9}$$

**构造 (复化Simpson公式)** @45

$$S_N(f)=\frac{h}{6}\sum_{i=0}^{N-1}\left(f(x_i)+4f\left(x_{i+\frac{1}{2}}\right)+f(x_{i+1})\right),\tag{1.5.10}$$

其中 $x_{i+\frac{1}{2}}$ 为区间 $[x_i,x_{i+1}]$ 的中点。

**命题 (复化梯形公式的局部误差)** @46

在每个小区间上用梯形公式，有估计

$$\int_{x_i}^{x_{i+1}}f(x)\,\mathrm{d}x-\frac{h}{2}\bigl(f(x_i)+f(x_{i+1})\bigr)=-\frac{f''(\xi)}{12}(x_{i+1}-x_i)^3.\tag{1.5.11}$$

若 $f$ 的二阶导数连续有界，即 $\|f''(x)\|_{C(a,b)}\leqslant M_2$，则

$$\left|\int_{x_i}^{x_{i+1}}f(x)\,\mathrm{d}x-\frac{h}{2}\bigl(f(x_i)+f(x_{i+1})\bigr)\right|\leqslant\frac{h^3}{12}M_2.\tag{1.5.12}$$

**命题 (复化梯形公式的整体误差)** @46

由 $h=(b-a)/N$ 求和，整体积分有估计

$$\left|\int_a^b f(x)\,\mathrm{d}x-M_N(f)\right|\leqslant\frac{h^2}{12}M_2(b-a).\tag{1.5.13}$$

**命题 (复化Simpson公式的误差)** @46

复化 Simpson 公式的误差是

$$\frac{(b-a)h^4}{2880}\|f^{(4)}(x)\|_{C(a,b)}.$$

复化积分公式实质是用分片多项式来逼近被积函数。

**例 1.5.2 (复化公式的收敛阶)** @46

用复化求积公式计算 $x^7$ 在 $[0,1]$ 上的积分，考察误差随区间长度 $h=1/N$ 缩小的下降行为。

**命题 (复化公式的收敛阶)** @47

在误差对数图中，积分误差 $|e_h|$ 和 $h$ 有近似关系

$$\ln|e_h|\approx\ln C-p\ln N,\quad\text{或}\quad\ln|e_h|\approx\ln C+p\ln h.\tag{1.5.14}$$

即 $|e_h|\approx Ch^p$。中点公式和梯形公式 $p=2$；Simpson 公式和 $\frac{3}{8}$ 规则 Simpson 公式 $p=4$；Cotes 公式 $p=6$。

**注 1.5.3 (收敛阶的数值估计)** @47

收敛阶 $p$ 可以渐近地用下式计算：

$$p\approx\frac{\ln e_{2h}-\ln e_h}{\ln 2}.$$

#### 1.5.2 Gauss求积公式 @47

**构造 (Gauss求积公式)** @47

对 $2n-1$ 次多项式 $f(x)$，$n$ 点 Gauss 求积公式精确成立：

$$\int_{-1}^1 f(x)\,\mathrm{d}x=\sum_{k=1}^{n}w_k f(x_k).\tag{1.5.15}$$

公式可取不等距节点，共有 $2n$ 个参数（$n$ 个点 $x_i$ 和 $n$ 个权 $w_i$），使积分公式对最多 $2n-1$ 次多项式精确成立。

**定义 (Gauss积分点)** @47

使上述 $n$ 点 Gauss 求积公式精确成立的节点 $x_1<x_2<\cdots<x_n$ 称为 Gauss 积分点。$n$ 点 Gauss 求积公式有 $2n-1$ 次代数精度。

**命题 (Gauss求积公式的权重性质)** @47

在给定的 $n$ 个 Gauss 积分点上定义基函数 $\phi_k(x)$，由 $\phi_i(x_k)=\delta_{ki}$ 且 $\phi_i(x)^2$ 是 $2n-2$ 次多项式，得

$$w_i=\sum_{k=1}^{n}w_k\phi_i(x_k)^2=\int_{-1}^1\phi_i(x)^2\,\mathrm{d}x>0.$$

**注 (权重和与舍入误差)** @47

Gauss 求积公式的系数一定大于 $0$。原书称 $\sum_{i=1}^{N}w_i=1$，从而公式 (1.5.15) 右端求和过程中舍入误差不会被放大；但按 (1.5.15) 取 $f\equiv1$ 应有 $\sum_{i=1}^{n}w_i=2$（区间 $[-1,1]$ 长度为 $2$），此处原书疑将权重和印作 $1$。

**注 (Gauss节点与Legendre多项式)** @47

直接按定义把 $f(x)$ 取 $1,x,\cdots,x^{2n-1}$ 代入 (1.5.15)，会面临非线性方程求根问题。实际上 Gauss 求积公式的节点是 Legendre 正交多项式的零点，权重由相应基函数的积分得到，可预先计算。

**构造 (任意区间上的Gauss求积公式)** @48

对区间 $[a,b]$ 做线性变换：

$$G_n(f)=\frac{b-a}{2}\sum_{i=1}^{n}w_i f\left(\frac{b-a}{2}x_i+\frac{b+a}{2}\right).\tag{1.5.16}$$

特别地，当 $n=1$ 时，Gauss 求积公式就是中点公式。

**构造 (Gauss求积公式的坐标变换)** @48

当 $[a,b]=[0,1]$ 时，作坐标变换

$$\int_a^b f(x)\,\mathrm{d}x=\frac{b-a}{2}\int_{-1}^1 f\left(\frac{x}{2}+\frac{1}{2}\right)\mathrm{d}x.\tag{1.5.17}$$

已知 $n$ 个 Gauss 点 $x_i$ 和相应权重 $w_i$，则区间 $[a,b]$ 上的 Gauss 求积公式为

$$G_n(f)=\frac{1}{2}\sum_{i=1}^{n}w_i f\left(\frac{1}{2}x_i+\frac{1}{2}\right).\tag{1.5.18}$$

**例 1.5.4 (Gauss公式计算幂函数)** @48

用 Gauss 求积公式计算 $x^n$（$n=1,\cdots,7$）在 $[0,1]$ 的积分。该求积公式对 $2n-1$ 次多项式精确成立，比 Newton-Cotes 公式更精确。

**命题 (Gauss求积公式的误差)** @48

实际中也常把 Gauss 求积公式复化，即在小区间上用 Gauss 求积公式。当 $f\in C^{2n}([-h,h])$ 时，$[-h,h]$ 上 $n$ 点 Gauss 求积的误差为

$$|r_h(f)|\leqslant C_n h^{2n+1}\|f\|_{C^{2n}([-h,h])},\quad C_n\leqslant\frac{2^{2n+1}(n!)^4}{[(2n)!]^3(2n+1)}.$$

**命题 (复化Gauss求积公式的误差阶)** @49

若函数 $f\in C^{2n}([a,b])$，在区间 $[a,b]$ 用复化的 Gauss 求积公式、每段区间用 $n$ 点 Gauss 求积公式，则整体上数值积分误差为 $O(h^{2n})$。

#### 1.5.3 自适应Simpson求积公式 @49

**注 (自适应积分的基本思想)** @49

复化积分法需要等距节点，遇到性态不好的被积函数时积分效率不高。自适应方法在被积函数性态差（如函数值变化巨大）的子区间插入较多节点，在性态好的子区间使用较少节点，即通过数值方法辨识被积函数的性态并进行合理剖分。

**定义 (自适应求积的精度要求)** @49

考虑函数 $f(x)$ 在区间 $[a,b]$ 上的积分

$$I(f)=\int_a^b f(x)\,\mathrm{d}x,\tag{1.5.19}$$

要求自适应方法求得的积分 $R_{AS}(f)$ 和 $I(f)$ 满足

$$|R_{AS}(f)-I(f)|\leqslant\epsilon.$$

**构造 (三点Simpson求积公式)** @49

Mckeeman 的格式基于三点 Simpson 求积公式：

$$R[a,a+h]f(x)=\frac{h}{6}\bigl(f(a)+4f(a+h/2)+f(a+h)\bigr).\tag{1.5.20}$$

**构造 (七点求积公式)** @50

$$R^{(3)}[a,a+h]f(x)=R[a,a+h/3]f(x)+R[a+h/3,a+2h/3]f(x)+R[a+2h/3,a+h]f(x),\tag{1.5.21}$$

即将区间 $[a,a+h]$ 分成 3 段，在每一段分别利用 Simpson 公式。

**定义 (自适应剖分的层次结构)** @50

自适应过程最后得到区间 $[a,b]$ 上的一组不等距点 $a=a_0<a_1<\cdots<a_n=b$。称 $[a,b]$ 为水平为 $0$ 的区间；水平为 $\ell-1$ 的区间等分得到 3 个水平为 $\ell$ 的区间，水平为 $\ell$ 的区间 $[a_{i-1},a_i]$ 的长度为

$$h_i=a_i-a_{i-1}=3^{-\ell}(b-a).$$

**命题 (自适应积分的分段表示与求值次数)** @50

最后的积分可以表示为

$$R[a,b]f(x)=\sum_{i=1}^{n}R^{(3)}[a_{i-1},a_i]f(x).\tag{1.5.22}$$

该过程需要用到 $6n+1$ 次函数求值。

**构造 (自适应Simpson的停机准则)** @50

设希望最后的积分误差小于 $\epsilon$，记 $\epsilon(\ell)=\epsilon/3^{\ell}$，则水平为 $\ell$ 的区间 $[a_i,a_{i+1}]$ 上的停机准则是

$$R[a_i,a_{i+1}]f(x)-R^{(3)}[a_i,a_{i+1}]f(x)=\theta_{i+1}\epsilon(\ell),\quad|\theta_{i+1}|\leqslant1.\tag{1.5.23}$$

**命题 (停机准则的整体误差保证)** @50

由 $\epsilon(\ell)=\epsilon(a_{i+1}-a_i)/(b-a)$，有

$$\left|\sum_{i=0}^{n-1}\left(R[a_i,a_{i+1}]f(x)-R^{(3)}[a_i,a_{i+1}]f(x)\right)\right|\leqslant\sum_{i=0}^{n-1}\frac{\epsilon}{b-a}(a_{i+1}-a_i)|\theta_{i+1}|\leqslant\epsilon.\tag{1.5.24}$$

条件 (1.5.23) 满足时说明该区间积分已足够精确，不需再细分；若 $|\theta_{i+1}|>1$，则把区间 $[a_i,a_{i+1}]$ 再分成 3 段继续，直到满足精度要求。

**注 (Mckeeman的改进准则)** @50

实际使用中发现 $\epsilon(\ell)=\epsilon/3^{\ell}$ 的选取可能太过于小心；1963 年 Mckeeman 提出

$$\epsilon(\ell)=\epsilon/(\sqrt{3})^{\ell},\tag{1.5.25}$$

这样选取可以得到更好的结果。

**构造 (Lynness三分修改策略)** @51

设 $m=3$ 对应于 $R^{(3)}$，将 $\epsilon(\ell)$ 修改为

$$\epsilon(\ell)=(m^4-1)\epsilon/m^{\ell}=80\epsilon/3^{\ell}.$$

**构造 (Lynness二分修改策略)** @51

设 $m=2$ 对应于 $R^{(2)}$，即将需要细分的区间分成两段，然后在每个区间使用 Simpson 求积公式：

$$R^{(2)}[a,a+h]f(x)=R^{(2)}[a,a+h/2]f(x)+R^{(2)}[a+h/2,a+h]f(x).$$

此时将 $\epsilon(\ell)$ 修改为

$$\epsilon(\ell)=(m^4-1)\epsilon/m^{\ell}=15\epsilon/2^{\ell}.$$

**命题 (Lynness修改的误差分析)** @51

这两个修改基于误差分析

$$R[a,a+h]f(x)-R^{(m)}[a,a+h]f(x)=\frac{ch^4(m^4-1)}{m^4}\int_a^{a+h}f^{(4)}(x)\,\mathrm{d}x+O(h^5).$$

**注 (MATLAB中的自适应积分程序)** @51

MATLAB 的 quad 是自适应 Simpson 求积公式的基本积分程序（在 Gander 的 adaptsim 代码上修改得到），quadv 是其向量化版本。

**例 1.5.5 (自适应Simpson计算奇异积分)** @51

用复化求积公式和自适应 Simpson 积分计算 $x^{\frac{1}{2}}$ 在 $[0,1]$ 的积分。由于 $x^{\frac{1}{2}}$ 在零点导数无穷大，原有分析不起作用，各复化方法的渐近收敛阶基本相同，为 $O(h^{\frac{3}{2}})$。

**命题 (误差与节点个数的关系)** @51

复化 Simpson 公式中步长从 $h$ 变到 $h/2$ 时，节点数几乎增加 2 倍，故可将相对误差和步长的关系改写为相对误差和节点个数的关系：

$$\text{Relerror}\propto h^4\ \Longrightarrow\ \text{Relerror}\propto N^{-4}.\tag{1.5.26}$$

即对光滑函数，相对误差与函数求值次数（同义于节点个数）的四次方成反比。

**注 (自适应方法的加细方式)** @52

自适应 Simpson 方法中，$\mathrm{ASQ}_1,\mathrm{ASQ}_2$ 为二分法加细，$\mathrm{ASQ}_3$ 为三分法加细（Mckeeman 最早的格式）；各种方法的相对误差与函数求值次数的关系仍近似保持上述 $N^{-4}$ 关系。

**注 1.5.6 (误差与求值次数的关系)** @52

假设误差与求值次数满足

$$e_N\approx CN^{-p},\qquad \ln e_N\approx\ln C-p\ln N.$$

设初始误差停机准则为 $e_0$ 时求值次数为 $N_0$，新停机准则为 $te_0$ 时求值次数为 $N_t$，则

$$p\approx\frac{-\ln t}{\ln N_t-\ln N_0}.$$

#### 习题（p53）

**习题 1.5-1 (各种求积公式的精度)** @53

分别用各种求积公式计算 $x^n$ 的积分，看看可以精确计算几次多项式。

**习题 1.5-2 (权重系数与舍入误差)** @53

证明在求积分公式中，权重系数满足 $\sum_{i=1}^{N}w_i=1$，并据此分析舍入误差对积分的影响。

**习题 1.5-3 (复化矩形公式计算积分)** @53

在区间 $[-\pi,\pi]$ 用复化矩形公式计算 $\sin x+1$ 的积分，分析误差与等分个数 $n$ 的关系。

**习题 1.5-4 (复化公式的误差行为比较)** @53

比较不同复化公式的误差行为，并考虑当 $f(x)=\left|x-\dfrac{1}{3}\right|$ 时，在积分区间 $[0,1]$ 用各种复化公式求积的精度。

**习题 1.5-5 (自适应Simpson代码比较)** @53

写一个自适应 Simpson 求积方法的代码，与 MATLAB 的 quad 代码比较。可以参考 Wiki 中的 C 语言代码：http://en.wikipedia.org/wiki/Adaptive_Simpson。

## 第2章 常微分方程数值方法

### 2.1 常微分方程（p55–62）

**注 (常微分方程初值问题)** @55

已知物理量 $u(t)$ 在 $t_0$ 时刻的值 $u(t_0)$，求它在 $t_0$ 以后的发展演化，其中 $u(t)$ 满足

$$\frac{\mathrm{d}u(t)}{\mathrm{d}t}=f(t,u(t)).\tag{2.1.1}$$

**例 (Newton第二定律)** @55

设质量为 $m=1$，合外力为 $f$，位移为 $x(t)$，速度为 $v(t)$。由 $f=ma$、$a=\mathrm{d}v/\mathrm{d}t$ 得

$$\frac{\mathrm{d}v}{\mathrm{d}t}=f,\qquad \frac{\mathrm{d}x}{\mathrm{d}t}=v,$$

消去 $v$ 即得二阶方程

$$\frac{\mathrm{d}^2x}{\mathrm{d}t^2}=f.\tag{2.1.6}$$

**例 (鸟类聚集模型)** @56

设共有 $N$ 只鸟，第 $i$ 只鸟的位移和速度分别为 $\boldsymbol{x}_i,\boldsymbol{v}_i$，Cucker-Smale 模型为

$$\frac{\mathrm{d}\boldsymbol{x}_i}{\mathrm{d}t}=\boldsymbol{v}_i,\qquad \frac{\mathrm{d}\boldsymbol{v}_i}{\mathrm{d}t}=\sum_{j=1}^{N}\psi(\|\boldsymbol{x}_j-\boldsymbol{x}_i\|)(\boldsymbol{v}_j-\boldsymbol{v}_i),\tag{2.1.7}$$其中相互作用函数可取 $\psi_1(s)=\alpha s^{-\beta}$ 或 $\psi(s)=\alpha(1+s^2)^{-\beta/2}$，$\alpha,\beta>0$。

**例 (常系数线性方程)** @56

考虑一阶线性方程$$u'(t)=au.\tag{2.1.10}$$

其解为 $u(t)=u(t_0)\mathrm{e}^{a(t-t_0)}$。若 $u(t_0)=1$，则 $a>0$ 时解指数增长，$a<0$ 时指数衰减到 $0$，$a=0$ 时解为常数；即使初值和系数均为实数，也需考虑复数 $a$。

#### 2.1.1 线性系统 @56

**例 2.1.1** @56

设 $\boldsymbol{u}=(u_1,u_2)^{\mathrm{T}}$ 满足

$$\boldsymbol{u}'(t)=\boldsymbol{A}\boldsymbol{u},\qquad \boldsymbol{u}(0)=(1,1)^{\mathrm{T}},\qquad \boldsymbol{A}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}.\tag{2.1.11}$$化为二阶方程 $u_1''+u_1=0$，得解$$u_1(t)=\sin t+\cos t,\qquad u_2(t)=-\sin t+\cos t.$$

矩阵 $\boldsymbol{A}$ 的特征值为 $\pm\mathrm{i}$，故解呈振荡而非指数变化。

**命题 (矩阵指数解)** @57

设 $\boldsymbol{u},\boldsymbol{f}$ 为 $n$ 维向量，$\boldsymbol{A}$ 为 $n\times n$ 矩阵，则

$$\frac{\mathrm{d}\boldsymbol{u}}{\mathrm{d}t}=\boldsymbol{A}\boldsymbol{u}+\boldsymbol{f}(t),\qquad \boldsymbol{u}(t_0)=\boldsymbol{u}_0$$

的解为

$$\boldsymbol{u}(t)=\mathrm{e}^{\boldsymbol{A}(t-t_0)}\boldsymbol{u}_0+\int_{t_0}^{t}\mathrm{e}^{\boldsymbol{A}(t-s)}\boldsymbol{f}(s)\,\mathrm{d}s.$$

矩阵指数由级数 $\mathrm{e}^{\boldsymbol{A}}=\boldsymbol{I}+\boldsymbol{A}+\frac{\boldsymbol{A}^2}{2!}+\cdots+\frac{\boldsymbol{A}^n}{n!}+\cdots$ 定义，记为 (2.1.17)。

**命题 (矩阵指数的对角化)** @57

若 $\boldsymbol{A}$ 可对角化，即 $\boldsymbol{A}=\boldsymbol{P}\boldsymbol{D}\boldsymbol{P}^{-1}$，其中 $\boldsymbol{D}=\operatorname{diag}(\lambda_1,\cdots,\lambda_n)$，则

$$\mathrm{e}^{\boldsymbol{A}}=\boldsymbol{P}\mathrm{e}^{\boldsymbol{D}}\boldsymbol{P}^{-1}.\tag{2.1.18}$$

因此齐次方程的解可写成不同 $\mathrm{e}^{\lambda_i t}$ 的线性组合。

**命题 (Jordan标准形与矩阵指数)** @58

若 $\boldsymbol{A}$ 不可对角化，则存在 Jordan 分解 $\boldsymbol{A}=\boldsymbol{P}\boldsymbol{B}\boldsymbol{P}^{-1}$，其中 $\boldsymbol{B}=\operatorname{diag}(\boldsymbol{B}_1,\cdots,\boldsymbol{B}_r)$，$\boldsymbol{B}_j=\lambda_j\boldsymbol{I}+\boldsymbol{J}_j$，$\boldsymbol{J}_j$ 为严格上三角的 $n_j$ 阶 Jordan 块且 $\boldsymbol{J}_j^{n_j}=\boldsymbol{0}$。此时

$$\mathrm{e}^{\boldsymbol{J}_j t}=\sum_{k=0}^{n_j-1}\frac{t^k\boldsymbol{J}_j^k}{k!},$$

相应的解由 $\{t^k\mathrm{e}^{\lambda_j t}:0\le k<n_j,\ 1\le j\le r\}$ 线性组合而成。

**命题 (一维齐次变系数方程)** @58

齐次方程

$$u'(t)=a(t)u,\qquad u(t_0)=u_0\tag{2.1.19}$$

的解为

$$u(t)=u_0\mathrm{e}^{\int_{t_0}^{t}a(s)\,\mathrm{d}s}.\tag{2.1.20}$$

**命题 (一维非齐次变系数方程)** @58

非齐次方程

$$u'=a(t)u+b(t),\qquad u(t_0)=u_0\tag{2.1.21}$$

的解为

$$u(t)=\mathrm{e}^{\int_{t_0}^{t}a(s)\,\mathrm{d}s} \left[u_0+\int_{t_0}^{t}b(s)\mathrm{e}^{-\int_{t_0}^{s}a(\xi)\,\mathrm{d}\xi}\,\mathrm{d}s\right].\tag{2.1.22}$$

**命题 (线性时变系统的基本解矩阵)** @59

设 $\boldsymbol{X}(t)$ 满足齐次矩阵方程 $\boldsymbol{X}'=\boldsymbol{A}(t)\boldsymbol{X}$，$\boldsymbol{X}(t_0)=\boldsymbol{I}$，则线性时变系统$$\boldsymbol{u}'=\boldsymbol{A}(t)\boldsymbol{u}+\boldsymbol{f}(t),\qquad \boldsymbol{u}(t_0)=\boldsymbol{u}_0$$

的解为 $\boldsymbol{u}(t)=\boldsymbol{X}(t)\boldsymbol{u}_0+\int_{t_0}^{t}\boldsymbol{X}(t)\boldsymbol{X}^{-1}(s)\boldsymbol{f}(s)\,\mathrm{d}s$。对一般齐次解 $\boldsymbol{X}$，将 $\boldsymbol{u}_0$ 换为 $\boldsymbol{X}^{-1}(t_0)\boldsymbol{u}_0$ 即可；一般 $\boldsymbol{X}(t)\ne\mathrm{e}^{\int_{t_0}^{t}\boldsymbol{A}(s)\,\mathrm{d}s}$，仅当该指数与 $\boldsymbol{A}(t)$ 可交换时才成立。

#### 2.1.2 适定性 @59

**例 2.1.2** @59

试证：当 $p\ge1$ 时，初值问题

$$\frac{\mathrm{d}u}{\mathrm{d}t}=t^{-p},\qquad u(0)=1$$

不存在绝对连续的解。

**例 2.1.3** @60

考虑

$$\frac{\mathrm{d}u(t)}{\mathrm{d}t}=u^2,\qquad u(0)=a>0.\tag{2.1.23}$$

其解为 $u(t)=a/(1-at)$，$0\le t<1/a$；当 $t\to(1/a)^-$ 时 $u(t)\to+\infty$，故不存在全局解。

**例 2.1.4** @60

对 $0<\alpha<1$，考虑

$$\frac{\mathrm{d}u(t)}{\mathrm{d}t}=|u|^{\alpha},\qquad u(0)=0.\tag{2.1.24}$$

除 $u\equiv0$ 外，任取 $t_0>0$，令 $u(t)=0$（$0\le t\le t_0$）、$u(t)=[(1-\alpha)(t-t_0)]^{1/(1-\alpha)}$（$t\ge t_0$），仍是解，故解不唯一。

**注 (适定性)** @60

有的问题解不存在、解不唯一，或解在有限点爆破。本章主要讨论连续解适定（well-posedness）的情形，即解存在唯一，且连续依赖于初始值和右端。

**定理 2.1.5 (解的存在唯一性)** @60

设 $f(t,x)$ 在区域 $G=\{(t,x):|t-t_0|\le a,\ \|x-x_0\|\le b\}$ 上连续，且关于 $x$ 满足 Lipschitz 条件，则 Cauchy 问题 (2.1.1) 至少在 $|t-t_0|\le h$ 上有唯一解，其中 $h=\min\{a,b/M\}$，$M=\max_G|f(t,x)|$。

**注 2.1.6** @60

若加强 $f$ 的条件（例如 $f$ 在 $G$ 上关于 $x$ 的导数一致有界），则存在区间可延拓到给定区间。若去掉关于 $x$ 的 Lipschitz 条件而只保留连续性，解的存在性仍成立，但唯一性不能保证。

**定理 2.1.7 (Gronwall-Bellman不等式)** @61

设 $u(t),\alpha(t)\in C[a,b]$，非负函数 $\beta(t)\in L^1[a,b]$。若

$$u(t)\le\alpha(t)+\int_a^t\beta(s)u(s)\,\mathrm{d}s,\qquad t\in[a,b],\tag{2.1.25}$$

则

$$u(t)\le\alpha(t)+\int_a^t\left(\beta(s)\alpha(s)\mathrm{e}^{\int_s^t\beta(z)\,\mathrm{d}z}\right)\mathrm{d}s,\qquad t\in[a,b].\tag{2.1.26}$$

**推论 (Gronwall-Bellman不等式的非减形式)** @61

在定理 2.1.7 的条件下，若进一步设 $\alpha(t)$ 非减，则

$$u(t)\le\alpha(t)\mathrm{e}^{\int_a^t\beta(z)\,\mathrm{d}z},\qquad t\in[a,b].\tag{2.1.27}$$

**定理 2.1.8** @61

设 $f(t,u)$ 关于 $u$ 满足 Lipschitz 条件（常数 $L$），$u$ 为

$$u'(t)=f(t,u)\tag{2.1.28}$$

的解。若 $f$ 扰动为 $\tilde f$（仍满足 Lipschitz 条件）且

$$|f(t,u)-\tilde f(t,u)|\le\delta(t),\tag{2.1.29}$$

初值 $u(t_0)$ 扰动为 $\tilde u(t_0)$，$\tilde u$ 为扰动方程的解，则

$$|u(t)-\tilde u(t)|\le|u(t_0)-\tilde u(t_0)|\mathrm{e}^{L(t-t_0)}+\int_{t_0}^{t}\mathrm{e}^{L(t-s)}\delta(s)\,\mathrm{d}s.\tag{2.1.30}$$

#### 习题（p61–62）

**习题 2.1.2-1 (初值扰动与系数扰动影响)** @61

设 $x(t)$ 满足方程$$x'(t)=Lx,$$这里 $L$ 为常数，分析解对初始扰动的和 $L$ 扰动的影响。

**习题 2.1.2-2 (验证方程存在两个解)** @62

证明 $x\equiv0$ 和 $x=\dfrac{t^2}{4}$ 是下面方程的解$$x'(t)=\sqrt{|x|},\qquad x(0)=0,\qquad t\in\mathbb R^+.$$

**习题 2.1.2-3 (扰动与参数影响分析)** @62

设 $x(t)$ 满足方程 $x'(t)=Lx+C$，这里 $L$ 和 $C$ 为常数。分析初始扰动和系数 $L,C$ 扰动对解的影响。

**习题 2.1.2-4 (求给定方程的解表达式)** @62

求方程$$\frac{\mathrm du(t)}{\mathrm dt}=u(t)+au^3(t)$$解的表达式。

**习题 2.1.2-5 (考虑二维种群系统)** @62

考虑方程$$\begin{cases} \dfrac{\mathrm dx}{\mathrm dt}=ax-bxy, & x(t_0)=x_0,\\[2mm] \dfrac{\mathrm dy}{\mathrm dt}=-cy+dxy, & y(t_0)=y_0. \end{cases}$$

**习题 2.1.2-6 (积分型不等式的证明)** @62

设 $u(t)$ 和 $g(t)$ 是定义在 $\mathbb R^+$ 上的非负连续函数，且成立$$u(t)\le c+\int_a^t g(s)u(s)\,\mathrm ds,$$这里 $c$ 是一个非负常数，那么$$u(t)\le c\exp\left(\int_a^t g(s)\,\mathrm ds\right).$$

**习题 2.1.2-7 (无穷区间积分不等式证明)** @62

设 $f$ 是一个非负连续函数，定义在 $t\in\mathbb R^+=[0,\infty)$，且 $\int_0^\infty f(s)\,\mathrm ds<\infty$。$c(t)>0$ 是一个定义在 $\mathbb R^+$ 上的连续且不增函数。如果 $u(t)\ge0$ 是一个定义在 $\mathbb R^+$ 上的有界连续函数，且满足$$u(t)\le c(t)+\int_t^\infty f(s)u(s)\,\mathrm ds,\qquad t\in\mathbb R^+,$$那么$$u(t)\le c(t)\exp\left(\int_t^\infty f(s)\,\mathrm ds\right),\qquad t\in\mathbb R^+.$$

**习题 2.1.2-8 (单边条件解的单调比较)** @62

设 $f(t,u)$ 满足单边 Lipschitz 条件：若 $x\ge y$，则$$f(t,x)-f(t,y)\le L(x-y).$$设 $u$ 是常微分方程 $u'=f(t,u)$ 的解，而 $w$ 满足 $w'\ge f(t,w(t))$，且初始值 $w(0)\ge u(0)$，证明：$$u(t)\le w(t).$$

### 2.2 计算格式的导出（p63–72）

#### 2.2.1 数值微分—导数的近似 @63

**注 (离散化思路)** @63

常微分方程在 $(0,T]$ 中每一点成立，在离散点 $t_n$ 上也成立：

$$\left.\frac{\mathrm{d}u}{\mathrm{d}t}\right|_{t=t_n}=f(t_n,u(t_n)).\tag{2.2.1}$$

用差商代替导数，即得到计算 $u(t_n)$ 近似值的差分格式。

**命题 2.2.1** @63

设 $u$ 充分光滑、$\Delta t$ 为步长，由 Taylor 展开，导数在 $t_n$ 处可用三种差商逼近：

$$\left.\frac{\mathrm{d}u}{\mathrm{d}t}\right|_{t=t_n}\approx \begin{cases} \dfrac{u(t_{n+1})-u(t_n)}{\Delta t}, & \text{向前差商},\\[2mm] \dfrac{u(t_n)-u(t_{n-1})}{\Delta t}, & \text{向后差商},\\[2mm] \dfrac{u(t_{n+1})-u(t_{n-1})}{2\Delta t}, & \text{中心差商}. \end{cases}\tag{2.2.4}$$向前、向后差商的截断误差为 $O(\Delta t)$，中心差商为 $O(\Delta t^2)$。

**构造 (显式Euler格式)** @63

将向前差商代入 (2.2.1)，记 $f_n=f(t_n,u_n)$，得$$u_{n+1}=u_n+\Delta t f_n.\tag{2.2.5}$$

已知 $u_n$ 即可显式求出 $u_{n+1}$，称为显式 Euler 格式（单步方法）。

**构造 (隐式Euler格式)** @64

将向后差商代入 (2.2.1)，得

$$u_n=u_{n-1}+\Delta t f_n,\tag{2.2.6}$$

等价地写成

$$u_{n+1}=u_n+\Delta t f_{n+1}.\tag{2.2.8}$$

当 $f$ 关于 $u$ 非线性时，由已知 $u_{n-1}$ 求 $u_n$ 需解非线性方程，故称隐式 Euler 格式（单步方法）。

**构造 (两步中心格式)** @64

将中心差商代入 (2.2.1)，得

$$u_{n+1}=u_{n-1}+2\Delta t f_n.\tag{2.2.7}$$

求 $u_{n+1}$ 需已知 $u_n$ 与 $u_{n-1}$，故称为两步方法；初值 $u_0$ 由初始条件给出，还需另法计算 $u_1$。

**注 (离散解与精确解)** @64

$u(t_n)$ 是微分方程精确解在 $t_n$ 的值，$u(t)$ 连续变化；$u_n$ 由递推公式得到，只在网点 $t_n=t_0+n\Delta t$ 上有定义，是离散近似。$f_n$ 表示 $f(t_n,u_n)$。

**例 2.2.1** @64

试对隐式 Euler 格式作局部误差分析：设前一步无误差，即 $e_{n-1}=0$，求 $e_n=u(t_n)-u_n$ 的主项。当 $f$ 的导数有界且 $\Delta t$ 充分小时，$e_n=-\frac{\Delta t^2}{2}u''(t_n)+O(\Delta t^3)$。

**定义 (局部截断误差)** @65

把微分方程的精确解 $u(t)$ 代入离散格式，所得之差称为局部截断误差。三种 Euler 型格式的局部截断误差分别为

$$R_{n+1}= \begin{cases} u(t_{n+1})-u(t_n)-\Delta t f(t_n,u(t_n)),\\ u(t_{n+1})-u(t_n)-\Delta t f(t_{n+1},u(t_{n+1})),\\ u(t_{n+1})-u(t_{n-1})-2\Delta t f(t_n,u(t_n)). \end{cases}$$其主项依次为 $\frac{\Delta t^2}{2}u''(t_n)$、$-\frac{\Delta t^2}{2}u''(t_{n+1})$ 与 $\frac{\Delta t^3}{3}u^{(3)}(t_n)$；比较主项即得局部精度高低。

**构造 (两步格式的中心形式)** @65

记 $t_{n+\frac12}=t_n+\frac12\Delta t$，在 $t_{n+\frac12}$ 使用中心差商，可将 (2.2.7) 写成$$u_{n+1}-u_n=\Delta t f_{n+\frac12}.\tag{2.2.9}$$

其中 $f_{n+\frac12}=f(t_{n+\frac12},u_{n+\frac12})$，$u_{n+\frac12}$ 未知，需要再作处理。

**构造 (改进的Euler格式)** @66

用 $f_n$ 与 $f_{n+1}$ 的平均值逼近 $f_{n+\frac12}$，得改进的 Euler 格式

$$u_{n+1}=u_n+\frac{\Delta t}{2}(f_n+f_{n+1}).\tag{2.2.10}$$

它由 $u_n$ 出发隐式求 $u_{n+1}$，是单步二阶格式。

**构造 (修正的Euler格式)** @66

先用显式 Euler 格式取半步长估计 $u_{n+\frac12}$，再代入 (2.2.9)，得修正的 Euler 格式

$$u_{n+1}=u_n+\Delta t f\left(t_{n+\frac12},u_n+\frac{\Delta t}{2}f_n\right).\tag{2.2.11}$$

**注 (改进Euler格式的其他导出)** @66

显式与隐式 Euler 格式的平均即得 (2.2.10)。此外，对

$$u(t_{n+1})-u(t_n)=\int_{t_n}^{t_{n+1}}f(t,u(t))\,\mathrm{d}t\tag{2.2.12}$$

右端用梯形求积公式，也得到改进的 Euler 格式。

**例 2.2.2 (Logistic方程)** @66

试用 Euler 格式求解 Logistic 方程

$$\frac{\mathrm{d}u}{\mathrm{d}t}=u-u^2.\tag{2.2.13}$$

方程的稳态解为 $u=0$ 与 $u=1$；对 $u_0\notin\{0,1\}$，精确解可写成 $u(t)=[(\frac1{u_0}-1)\mathrm{e}^{-t}+1]^{-1}$，当 $u_0<0$ 时解在有限时刻爆破。

#### 2.2.2 Euler格式的收敛性 @67

**注 (收敛性问题)** @67

对初值问题

$$\frac{\mathrm{d}u}{\mathrm{d}t}=f(t,u),\qquad u(0)=u_0,\tag{2.2.16}$$

显式 Euler 格式为 (2.2.17)，隐式 Euler 格式为 (2.2.18)。本节讨论当 $\Delta t\to0$ 时，数值解 $u_n$ 是否收敛到精确解 $u(t)$，以及整体误差的阶。

**命题 (线性测试方程的显式解)** @68

若 $f(t,u)=au$，$a$ 为常数，则显式与隐式 Euler 格式分别给出

$$u_n=(1+a\Delta t)^n u_0,\tag{2.2.19}$$

$$u_n=\frac{1}{(1-a\Delta t)^n}u_0.\tag{2.2.20}$$

**例 2.2.3** @68

对测试方程 $\mathrm{d}u/\mathrm{d}t=au$，试证显式 Euler 格式收敛，并说明其收敛阶。固定 $T=N\Delta t$ 时，整体误差 $|u(T)-u_N|=O(\Delta t)$。

**注 2.2.4** @68

显式 Euler 格式对 $\mathrm{d}u/\mathrm{d}t=au$ 是一阶收敛的：步长减半，固定时刻的误差也约减半；相对误差的主项为 $\frac{t_n}{2}a^2\Delta t$。

**定义 (p阶收敛)** @69

对一般的 $f(t,u)$，显式 Euler 格式为

$$u_{n+1}=u_n+\Delta t f_n,\qquad u_0\ \text{给定}.\tag{2.2.23}$$

若当 $n\Delta t\to t$ 时整体误差满足

$$|u(t)-u_n|\le C\Delta t^p,\tag{2.2.24}$$

则称该方法为 $p$ 阶收敛，相应格式称为 $p$ 阶格式。

**定理 2.2.5** @69

设 $f(t,u)$ 关于 $u$ 满足 Lipschitz 条件（常数为 $L$），精确解满足 $\|u''\|_{C[0,T]}\le M$，则显式 Euler 格式一阶收敛，且整体误差满足

$$|e_{n+1}|\le\mathrm{e}^{LT}\left(\frac{M}{2L}\Delta t+|e_0|\right).$$

#### 2.2.3 稳定和绝对稳定区域 @70

**注 (初始扰动的稳定性)** @70

对递推格式 $u_{n+1}=G(u_n)$，若 $|G'(u)|>1$，误差在下一步被放大。对显式 Euler 格式，设 $u_0^\varepsilon=u_0+\varepsilon$，在无其他误差时，若 $f$ 关于 $u$ 满足 Lipschitz 条件，则

$$|u_n^\varepsilon-u_n|\le(1+\Delta tL)^n|u_0^\varepsilon-u_0|\le\mathrm{e}^{LT}\varepsilon.\tag{2.2.28}$$

$T$ 固定时右端常数有限，故有限步计算关于初值扰动稳定；但当 $T$ 很大时该估计不再有效。

**例 2.2.6 (Dahlquist测试问题)** @70

对标准测试问题（Dahlquist 测试问题）

$$\frac{\mathrm{d}u}{\mathrm{d}t}=au,\tag{2.2.29}$$

取 $\Delta t$ 固定、$n\to\infty$，讨论初始舍入误差对显式 Euler 格式的影响。误差可控要求 $|1+a\Delta t|\le1$。

**命题 (显式Euler的步长限制)** @71

由 $|1+a\Delta t|\le1$ 且 $\Delta t>0$，必须有 $a\le0$ 且

$$0<\Delta t\le\frac{2}{|a|}.\tag{2.2.32}$$

若 $a=-500$，则 $\Delta t=0.0041$ 时误差振荡放大，$\Delta t=0.0039$ 时虽衰减但仍出现真解所没有的变号；只有 $\Delta t<0.002$ 才能保证迭代解为正。

**定义 (绝对稳定区域)** @72

记 $z=a\Delta t$。显式 Euler 格式的稳定条件可写为

$$|1+z|\le1.\tag{2.2.33}$$

$z$ 可取复数，故 (2.2.33) 在复平面上定义圆形区域，称为绝对稳定区域；对隐式 Euler 格式，相应区域为

$$|1-z|\ge1.\tag{2.2.34}$$

**命题 (隐式Euler的无条件稳定性)** @72

隐式 Euler 格式的绝对稳定区域包含复左半平面，因此对测试问题只要 $a<0$，任意 $\Delta t>0$ 下舍入误差影响均可控制；显式 Euler 格式只在上述有限圆内稳定。

**注 2.2.7** @72

本章一般设 $\Delta t>0$；考虑 $\Delta t<0$ 的倒向问题（已知终值求初值）时，作变换 $t\to-t$ 可化为初值问题，显式 Euler 格式等价于正向问题的隐式 Euler 格式。对一般非线性系统，显式 Euler 格式的步长限制需由 Jacobi 矩阵的特征值估计。

#### 习题（p73）

**习题 2.2.3-1 (Euler格式稳定性分析)** @73

给出修正和改进 Euler 格式的稳定性分析和绝对稳定区间。

**习题 2.2.3-2 (舍入误差下的收敛性分析)** @73

考虑在有舍入误差情况下，应该如何修改显式和隐式 Euler 格式的收敛性结果。

**习题 2.2.3-3 (随机初值下的长时间模拟)** @73

考虑求解如下系统：$$\frac{\mathrm du}{\mathrm dt}=-4u(u^2-1),$$对于 $1000$ 个不同的初始值 $u(0)$（假设为 $-10$ 到 $10$ 中的随机数），模拟当 $T=10$ 时解的情况。

### 2.3 高阶单步方法（p73–84）

#### 2.3.1 Taylor级数法 @73

**注 (单步格式)** @73

只由 $u_n$ 即可计算 $u_{n+1}$ 的格式称为单步格式，一般写成

$$u_{n+1}=u_n+\Delta t\,\phi(t_n,u_n;\Delta t),\tag{2.3.1}$$

$\phi$ 称为增量函数，是 $f$ 的某种逼近。这里给出的是显式格式；增量函数常用 Taylor 级数法或 Runge-Kutta 方法构造。

**构造 (Taylor级数法)** @73

将精确解在 $t_n$ 展开：

$$u(t_{n+1})=u(t_n)+\Delta t\,u'(t_n)+\frac{\Delta t^2}{2!}u''(t_n)+\cdots+\frac{\Delta t^k}{k!}u^{(k)}(t_n)+O(\Delta t^{k+1}).\tag{2.3.2}$$

利用 $u'=f$ 及 $u''=f_t+f_uf\equiv F$、$u'''=f_{tt}+2ff_{tu}+f^2f_{uu}+f_uF$ 等高阶导数表达式，得到增量函数

$$\phi(t,u(t);\Delta t)=\sum_{j=1}^{q}\frac{\Delta t^{j-1}}{j!}\frac{\mathrm{d}^{j-1}f(t,u(t))}{\mathrm{d}t^{j-1}}.\tag{2.3.5}$$

例如 $q=2$ 时 $\phi=f+\frac{\Delta t}{2}F$，$q=3$ 时再加 $\frac{\Delta t^2}{6}(f_{tt}+2ff_{tu}+f^2f_{uu}+f_uF)$。

**注 (Taylor级数法的特点)** @73

Taylor 级数法需要计算 $f$ 的多种偏导数，使用不很方便；但在偏微分方程数值格式构造中，或 $f$ 为 $u$ 的多项式时，仍常用 Taylor 级数法。

#### 2.3.2 Runge-Kutta方法 @74

**构造 (显式Runge-Kutta方法)** @74

Runge-Kutta 方法用邻近点的函数值逼近各阶导数，取增量函数

$$\phi(t,u;\Delta t)=\sum_{i=1}^{s}c_ik_i,\qquad k_1=f(t,u),$$

并令

$$k_i=f\left(t+a_i\Delta t,\ u+\Delta t\sum_{j=1}^{i-1}b_{ij}k_j\right),\quad i=2,\cdots,s,\tag{2.3.10}$$

其中 $a_i=\sum_{j=1}^{i-1}b_{ij}$，$a_1=0$。这称为 $s$ 级显式 Runge-Kutta 方法；$s=1$ 就是显式 Euler 格式。还要求 $\sum_{i=1}^{s}c_i=1$，且使 $\int_{t_n}^{t_{n+1}}f(s,u(s))\mathrm{d}s\approx\Delta t\,\phi(t_n,u_n;\Delta t)$ 尽量精确。

**构造 (二级Runge-Kutta格式的系数条件)** @75

令 $s=2$，将 $k_2=f(t+a_2\Delta t,u+\Delta tb_{21}k_1)$ 在 $(t,u)$ 处展开并用 $b_{21}=a_2$，得

$$\phi=(c_1+c_2)f+c_2a_2\Delta tF+\frac{c_2a_2^2}{2}\Delta t^2G+O(\Delta t^3).\tag{2.3.12}$$

与 Taylor 展开比较，要求 $c_1+c_2=1$ 且

$$c_2a_2=\frac12.\tag{2.3.14}$$

尚有一个参数待定，因此二级 RK 方法有无穷多个。

**构造 (中点法)** @75

在二级 RK 系数中取 $c_1=0$，$c_2=1$，$a_2=\frac12$，得到中点法（即修正的 Euler 方法）：

$$u_{n+1}=u_n+\Delta tf\left(t_n+\frac{\Delta t}{2},\ u_n+\frac{\Delta t}{2}f(t_n,u_n)\right).\tag{2.3.15}$$

**构造 (Runge-Kutta二阶方法)** @75

取 $c_1=c_2=\frac12$，$a_2=1$，得到二级二阶 RK 格式

$$u_{n+1}=u_n+\frac{\Delta t}{2}\Bigl[f(t_n,u_n)+f(t_n+\Delta t,\ u_n+\Delta tf(t_n,u_n))\Bigr].\tag{2.3.16}$$

**构造 (Heun二阶方法)** @76

取 $c_1=\frac14$，$c_2=\frac34$，$a_2=\frac23$，得 Heun 二阶方法

$$u_{n+1}=u_n+\frac{\Delta t}{4}\left[f(t_n,u_n)+3f\left(t_n+\frac{2}{3}\Delta t,\ u_n+\frac{2\Delta t}{3}f(t_n,u_n)\right)\right].\tag{2.3.17}$$

二级格式可理解为先用显式 Euler 预估 $\tilde t=t_n+a_2\Delta t$ 处的值，再估计该点的 $f$。

**构造 (Kutta三阶方法)** @76

取

$$u_{n+1}=u_n+\frac{\Delta t}{6}(k_1+4k_2+k_3),\tag{2.3.18}$$

其中 $k_1=f(t_n,u_n)$，$k_2=f(t_n+\frac{\Delta t}{2},u_n+\frac{\Delta t}{2}k_1)$，$k_3=f(t_n+\Delta t,u_n-\Delta tk_1+2\Delta tk_2)$。

**构造 (Heun三阶方法)** @76

取

$$u_{n+1}=u_n+\frac{\Delta t}{4}(k_1+3k_3),\tag{2.3.19}$$

其中 $k_1=f(t_n,u_n)$，$k_2=f(t_n+\frac{\Delta t}{3},u_n+\frac{\Delta t}{3}k_1)$，$k_3=f(t_n+\frac{2\Delta t}{3},u_n+\frac{2\Delta t}{3}k_2)$。

**构造 (古典四阶Runge-Kutta方法)** @76

取

$$u_{n+1}=u_n+\frac{\Delta t}{6}(k_1+2k_2+2k_3+k_4),\tag{2.3.20}$$

其中 $k_1=f(t_n,u_n)$，$k_2=f(t_n+\frac{\Delta t}{2},u_n+\frac{\Delta t}{2}k_1)$，$k_3=f(t_n+\frac{\Delta t}{2},u_n+\frac{\Delta t}{2}k_2)$，$k_4=f(t_n+\Delta t,u_n+\Delta tk_3)$。当 $f$ 与 $u$ 无关时，Kutta 三阶与四阶 RK 格式分别化为 Simpson 求积的相应形式。

**例 2.3.1** @76

试用测试问题 $\mathrm{d}u/\mathrm{d}t=-2u$ 说明 Runge-Kutta 方法的收敛速度：取 $\Delta t=2^{-i}$，比较不同格式在 $T=1$ 时的相对误差。若格式为 $p$ 阶，则 $\ln|e_N|=\ln C+p\ln\Delta t$，故双对数图上曲线斜率的绝对值反映收敛阶；四阶格式在 $\Delta t<2^{-13}$ 后误差已接近机器精度。

**注 (Butcher阵列)** @77

$s$ 级显式 Runge-Kutta 方法的系数排成 Butcher 阵列：第一列为节点 $0,a_2,\cdots,a_s$，左下三角为 $b_{ij}$，底行为 $c_1,\cdots,c_s$；一般（含隐式）格式紧凑记为

$$\frac{\boldsymbol a\ \big|\ \boldsymbol B}{{\vphantom{\big|}}\ \ \boldsymbol c^{\mathrm T}},$$

其中 $\boldsymbol a=(a_1,\cdots,a_s)^{\mathrm T}$，$\boldsymbol B=(b_{ij})$，$\boldsymbol c=(c_1,\cdots,c_s)^{\mathrm T}$。表 2.2 用该阵列给出古典 RK4 与 Kutta 四阶方法。

**注 (级数与阶的关系)** @78

一般 Runge-Kutta 方法中

$$k_i=f\left(t_n+a_i\Delta t,\ u_n+\Delta t\sum_{j=1}^{q}b_{ij}k_j\right),\quad 1\le i\le q.\tag{2.3.24}$$

$j\ge i$ 时 $b_{ij}=0$ 为显式方法，否则为隐式方法。Butcher 证明五阶以上不存在 $q=p$ 级显式 RK 格式；达到 $p$ 阶所需的最小级数 $q(p)$ 多数仍未定：

| $p$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 ||---|---|---|---|---|---|---|---|---|---|| $q(p)$ | 1 | 2 | 3 | 4 | 6 | 7 | 9 | 11 | 12–17 | 13–17 |

隐式 $q$ 级方法的最大阶为 $p(q)=2q$。四阶格式只需 4 级，而五阶需至少 6 级，这是四阶 RK 流行的一个原因。

#### 2.3.3 Runge-Kutta-Fehlberg格式和自适应步长调整 @79

**构造 (Fehlberg四阶公式)** @79

Fehlberg 4(5) 格式用 5 个级（或 6 个级）构造四阶公式：

$$\begin{aligned} k_1&=f(t_n,u_n),\\ k_2&=f\left(t_n+\frac{\Delta t}{4},\ u_n+\frac{\Delta t}{4}k_1\right),\\ k_3&=f\left(t_n+\frac{3\Delta t}{8},\ u_n+\frac{3\Delta t}{32}k_1+\frac{9\Delta t}{32}k_2\right),\\ k_4&=f\left(t_n+\frac{12\Delta t}{13},\ u_n+\frac{1932\Delta t}{2197}k_1-\frac{7200\Delta t}{2197}k_2+\frac{7296\Delta t}{2197}k_3\right),\\ k_5&=f\left(t_n+\Delta t,\ u_n+\frac{439\Delta t}{216}k_1-8\Delta tk_2+\frac{3680\Delta t}{513}k_3-\frac{845\Delta t}{4104}k_4\right). \end{aligned}$$四阶公式为$$u_{n+1}=u_n+\Delta t\left(\frac{25}{216}k_1+\frac{1408}{2565}k_3+\frac{2197}{4104}k_4-\frac15 k_5\right).\tag{2.3.25}$$

**构造 (Fehlberg五阶公式)** @80

再增加一个函数值

$$k_6=f\left(t_n+\frac{\Delta t}{2},\ u_n-\frac{8\Delta t}{27}k_1+2\Delta tk_2-\frac{3544\Delta t}{2565}k_3+\frac{1859\Delta t}{4104}k_4-\frac{11\Delta t}{40}k_5\right),$$

得到五阶格式

$$\hat u_{n+1}=u_n+\Delta t\left(\frac{16}{135}k_1+\frac{6656}{12825}k_3+\frac{28561}{56430}k_4-\frac{9}{50}k_5+\frac{2}{55}k_6\right).\tag{2.3.26}$$

**构造 (自适应步长调整)** @80

四阶公式 $u_{n+1}$ 的局部截断误差为 $O(\Delta t^{p+1})$（$p=4$），可用五阶值 $\hat u_{n+1}$ 估计：$|u_{n+1}-\hat u_{n+1}|=O(\Delta t^{p+1})$。给定容许误差 $Tol$，希望每步满足 $|u_{n+1}-\hat u_{n+1}|\le Tol$；当步长乘 $\alpha$ 时局部误差约乘 $\alpha^{p+1}$，故取

$$\alpha=\left(\frac{Tol}{|u_{n+1}-\hat u_{n+1}|}\right)^{1/(p+1)},\tag{2.3.29}$$

实际计算常乘安全因子 0.8，令新步长为

$$\Delta t_{\mathrm{new}}=0.8\,\Delta t\left(\frac{Tol}{|u_{n+1}-\hat u_{n+1}|}\right)^{1/(p+1)}.\tag{2.3.30}$$

**注 (自适应步长示例)** @81

在 Fehlberg 格式中 $p=4$。若 $|u_{n+1}-\hat u_{n+1}|=32\,Tol$，应把步长减为 $0.4\Delta t$；若误差为 $Tol/32$，可用 $1.6\Delta t$。这使格式能根据解的局部性态动态改变步长。

**构造 (Dormand-Prince 5(4)格式)** @81

ode45 采用 Dormand-Prince 5(4) 格式（RK5(4)7M），用五阶公式计算

$$u_{n+1}=u_n+\Delta t\left(\frac{35}{384}k_1+\frac{500}{1113}k_3+\frac{125}{192}k_4-\frac{2187}{6784}k_5+\frac{11}{84}k_6\right),$$

并用四阶公式

$$\tilde u_{n+1}=u_n+\Delta t\left(\frac{5179}{57600}k_1+\frac{7571}{16695}k_3+\frac{393}{640}k_4-\frac{92097}{339200}k_5+\frac{187}{2100}k_6+\frac{1}{40}k_7\right)$$

调整步长。这里 $k_7=f(t_{n+1},u_{n+1})$，它同时可作为下一步的 $f_n$，从而节省一次函数求值；这种技巧称为 FSAL（first same as last）。步长调整仍可用 (2.3.30)。

**注 (Bogacki-Shampine 3(2)格式)** @81

ode23 采用 Bogacki-Shampine 3(2) 格式，其 Butcher 阵列见表 2.6。该格式同样利用 FSAL 思想，节省一次函数 $f(t,u)$ 的求值。

#### 2.3.4 高阶单步方法中的基本概念 @82

**定义 (局部截断误差与p阶方法)** @82

单步方法写成 $u_{n+1}=u_n+\Delta t\,\phi(t_n,u_n;\Delta t)$。把精确解代入左边得到的误差称为局部截断误差：

$$R_{n+1}=u(t_{n+1})-u(t_n)-\Delta t\,\phi(t_n,u(t_n);\Delta t).\tag{2.3.33}$$

若 $R_{n+1}=O(\Delta t^{p+1})$，则称方法为 $p$ 阶；若 $u_n=u(t_n)$，对显式格式恰好有 $R_{n+1}=u(t_{n+1})-u_{n+1}$。

**定义 2.3.2 (相容性)** @82

若单步方法的局部截断误差对任意 $n$ 满足

$$R_n=O(\Delta t^{p+1}),\quad p\ge1,\tag{2.3.35}$$

则称该方法为 $p$ 阶相容（consistent of order $p$）。因此 $p$ 阶相容即局部截断误差至少为 $p+1$ 阶，最低要求是局部截断误差至少为 $O(\Delta t^2)$。

**注 2.3.3** @83

相容性要求局部截断误差至少为二阶而非一阶，原因之一是误差会累积：若局部截断误差为 $O(\Delta t^2)$，到固定时刻 $T$ 的 $n\approx T/\Delta t$ 步全局误差约为 $\frac{T}{\Delta t}\cdot O(\Delta t^2)=O(T\Delta t)$，即全局误差比局部误差低一阶。其二，显式 Euler 的差商 $\frac{u_{n+1}-u_n}{\Delta t}=f_n$ 对导数的逼近首误差项为 $-\frac{\Delta t}{2}u''$，也只精确到一阶。

**引理 2.3.4 (相容的充要条件)** @83

设增量函数 $\phi(t,u;\Delta t)$ 适当光滑，则单步方法相容的充要条件是

$$\phi(t,u;0)=f(t,u).\tag{2.3.36}$$

对 $N$ 级 Runge-Kutta 方法，相容的充要条件为

$$\sum_{i=1}^{N}c_i=1.\tag{2.3.37}$$

**引理 2.3.5 (稳定性)** @83

若增量函数 $\phi(t,u;\Delta t)$ 在定义域上连续且关于 $u$ 满足 Lipschitz 条件，则单步方法稳定。

**定理 2.3.6 (收敛性)** @84

若 $\phi(t,u;\Delta t)$ 在定义域上连续且关于 $u$ 满足 Lipschitz 条件，则相容的单步方法收敛。若还有局部截断误差估计

$$|R_n|\le C_R\Delta t^{p+1},\tag{2.3.38}$$

则整体误差满足

$$|\epsilon_n|\le\mathrm{e}^{L(T-t_0)}|\epsilon_0|+\Delta t^p\frac{C_R}{L}\mathrm{e}^{L(T-t_0)}.\tag{2.3.39}$$

**命题 (高阶单步方法的绝对稳定区域)** @84

$p$ 阶 Taylor 方法和 $p$ 阶 Runge-Kutta 方法的绝对稳定区域为

$$\left\{z\in\mathbb{C}\ \middle|\ \left|1+z+\frac{z^2}{2!}+\cdots+\frac{z^p}{p!}\right|\le1\right\}.\tag{2.3.40}$$

一至四阶 RK 方法的绝对稳定区域边界见图 2.5，稳定区域为相应边界内部。

#### 习题（p84–85）

**习题 2.3.4-1 (证明单步方法稳定性引理)** @84

证明引理 2.3.5。

**习题 2.3.4-2 (证明单步方法收敛性定理)** @85

证明定理 2.3.6。

**习题 2.3.4-3 (绘制RK绝对稳定区域)** @85

画出 Runge-Kutta 方法的绝对稳定区域。

### 2.4 线性多步方法（p85–93）

#### 2.4.1 Adams格式 @85

**构造 (由积分导出数值格式)** @85

在 $[t_n,t_{n+1}]$ 上积分 $\mathrm{d}u/\mathrm{d}t=f(t,u)$，得

$$\int_{t_n}^{t_{n+1}}\frac{\mathrm{d}u}{\mathrm{d}t}\,\mathrm{d}t=\int_{t_n}^{t_{n+1}}f(t,u)\,\mathrm{d}t,\qquad u(t_{n+1})-u(t_n)=\int_{t_n}^{t_{n+1}}f(t,u)\,\mathrm{d}t.\tag{2.4.1}$$对右端积分用基本 Newton-Cotes 公式，得到$$u(t_{n+1})-u(t_n)= \begin{cases} \Delta t\,f_n, & \text{左矩形},\\ \Delta t\,f_{n+1}, & \text{右矩形},\\ \Delta t\,f_{n+\frac12}, & \text{中点公式},\\ \dfrac{\Delta t}{2}(f_n+f_{n+1}), & \text{梯形公式},\\ \dfrac{\Delta t}{6}(f_{n+1}+4f_{n+\frac12}+f_n), & \text{Simpson公式}. \end{cases}\tag{2.4.3}$$前四种即 Euler 方法及其变形。把插值点改取为 $t_{n-1},t_n,t_{n+1}$，可避免未知的 $f_{n+\frac12}$，由此构造 Adams 格式。

**构造 (二次Lagrange插值)** @85

以 $t_{n-1},t_n,t_{n+1}$ 为节点作二次插值多项式 $I_2(f)$：$$I_2(f)=\frac{(t-t_n)(t-t_{n+1})}{2\Delta t^2}f_{n-1} -\frac{(t-t_{n-1})(t-t_{n+1})}{\Delta t^2}f_n +\frac{(t-t_{n-1})(t-t_n)}{2\Delta t^2}f_{n+1}.\tag{2.4.4}$$

**构造 (两步三阶Adams-Moulton格式)** @86

将 $I_2(f)$ 在 $[t_n,t_{n+1}]$ 上积分：$$\int_{t_n}^{t_{n+1}}I_2(f)\,\mathrm{d}t=\Delta t\left(-\frac{1}{12}f_{n-1}+\frac{2}{3}f_n+\frac{5}{12}f_{n+1}\right).\tag{2.4.5}$$

于是得到隐式两步三阶 Adams-Moulton 格式

$$u_{n+1}-u_n=\frac{\Delta t}{12}\left(5f_{n+1}+8f_n-f_{n-1}\right).$$

**注 2.4.1 (Milne格式)** @86

将积分区间放大到 $[t_n,t_{n+2}]$，可得隐式两步格式

$$u_{n+2}-u_n=\frac{\Delta t}{3}\left(f_{n+2}+4f_{n+1}+f_n\right),\tag{2.4.6}$$

称为 Milne 格式，它是两步四阶格式。

**构造 (三步三阶Adams-Bashforth格式)** @86

以 $t_{n-2},t_{n-1},t_n$ 为节点作二次插值 $\hat I_2(f)$，在 $[t_n,t_{n+1}]$ 上积分得

$$\int_{t_n}^{t_{n+1}}\hat I_2(f)\,\mathrm{d}t =\Delta t\left(\frac{23}{12}f_n-\frac{4}{3}f_{n-1}+\frac{5}{12}f_{n-2}\right).\tag{2.4.7}$$由此得到显式三步三阶 Adams-Bashforth 格式$$u_{n+1}-u_n=\frac{\Delta t}{12}\left(23f_n-16f_{n-1}+5f_{n-2}\right),$$

它需要 $t_{n-2},t_{n-1},t_n$ 三处的函数值。

**注 (Adams内插与外插)** @86

Adams-Moulton 方法中计算点 $t_{n+1}$ 落在积分区间 $[t_n,t_{n+1}]$ 所依赖的节点范围内，故称 Adams 内插方法；Adams-Bashforth 方法中 $t_{n+1}$ 落在节点范围 $[t_{n-2},t_n]$ 之外，故称 Adams 外插方法。

**命题 (三阶Adams格式的截断误差)** @87

两格式均以二次多项式逼近 $f$，插值误差为 $O(\Delta t^3)$，积分误差为 $O(\Delta t^4)$。由插值余项积分可得

$$R_n=\int_{t_n}^{t_{n+1}}r_n(t)\,\mathrm{d}t=-\frac{1}{24}f^{(3)}(\eta)\Delta t^4,$$

$$\hat R_n=\int_{t_n}^{t_{n+1}}\hat r_n(t)\,\mathrm{d}t=\frac{3}{8}f^{(3)}(\hat\eta)\Delta t^4.$$

因此两者都是三阶格式；同为三阶时，隐式内插比显式外插少用一个节点，但每步需解非线性方程。

**构造 (一般Adams-Moulton格式)** @87

以 $t_{n+1},t_n,\cdots,t_{n+1-k}$ 为节点作 $k$ 次 Lagrange 插值 $p_{n,k}(t)$ 逼近 $f$，在 $[t_n,t_{n+1}]$ 积分得 $k$ 步 Adams-Moulton 格式

$$u_{n+1}-u_n=\Delta t\sum_{i=0}^{k}b_{k,i}f_{n+1-i},\tag{2.4.8}$$

其中

$$b_{k,i}=\frac{1}{\Delta t}\int_{t_n}^{t_{n+1}}\phi_{n+1-i}(t)\,\mathrm{d}t =\int_0^1\prod_{\substack{j=0\\ j\ne i}}^{k}\frac{\tau-(1-j)}{j-i}\,\mathrm{d}\tau.\tag{2.4.9}$$

**构造 (一般Adams-Bashforth格式)** @88

以 $t_n,t_{n-1},\cdots,t_{n-k}$ 为节点作 $k$ 次 Lagrange 插值 $p_{n,k}^*$ 逼近 $f$，积分得 $k+1$ 步 Adams-Bashforth 格式$$u_{n+1}-u_n=\Delta t\sum_{i=0}^{k}b_{k,i}^*f_{n-i},\tag{2.4.10}$$

其中

$$b_{k,i}^*=\frac{1}{\Delta t}\int_{t_n}^{t_{n+1}}\phi_{n-i}^*(t)\,\mathrm{d}t =\int_0^1\prod_{\substack{j=0\\ j\ne i}}^{k}\frac{\tau+j}{j-i}\,\mathrm{d}\tau.\tag{2.4.11}$$

**命题 (Adams格式的阶)** @88

$f$ 的插值误差为 $O(\Delta t^{k+1})$，在 $[t_n,t_{n+1}]$ 上积分后误差为 $O(\Delta t^{k+2})$。Adams 格式仅含积分误差，故 $k$ 步 Adams-Moulton 格式与 $k+1$ 步 Adams-Bashforth 格式均为 $k+1$ 阶格式。

**构造 (隐式Adams-Moulton低阶格式)** @88

$k=0$ 即隐式 Euler 格式；$k=1$ 为单步二阶的梯形公式$$u_{n+1}=u_n+\frac{\Delta t}{2}(f_{n+1}+f_n);\tag{2.4.12}$$

$k=3$ 为三步四阶格式

$$u_{n+1}=u_n+\frac{\Delta t}{24}\left(9f_{n+1}+19f_n-5f_{n-1}+f_{n-2}\right).\tag{2.4.13}$$

**构造 (显式Adams-Bashforth低阶格式)** @88

$k=0$ 即显式 Euler 格式；$k=1$ 为两步二阶格式

$$u_{n+1}=u_n+\frac{\Delta t}{2}\left(3f_n-f_{n-1}\right);\tag{2.4.14}$$

$k=3$ 为四步四阶格式

$$u_{n+1}=u_n+\frac{\Delta t}{24}\left(55f_n-59f_{n-1}+37f_{n-2}-9f_{n-3}\right).\tag{2.4.15}$$

**注 (Adams格式的误差比较)** @89

图 2.6 在半对数坐标下给出相对误差随步长 $2^{-i}$ 的变化，曲线斜率反映阶数；同阶时隐式 Adams 格式的误差比显式格式略小。

**算法 (PECE预估-校正)** @89

用显式 Adams 格式预估、隐式 Adams 格式校正，可避免解非线性方程，步骤为：

1. P（预估）：用 Adams-Bashforth 算 $\hat u_{n+1}$；2. E（求值）：算 $\hat f_{n+1}=f(t_{n+1},\hat u_{n+1})$；3. C（校正）：用 $\hat f_{n+1}$ 代入 Adams-Moulton 格式算 $u_{n+1}$；4. E（求值）：算 $f_{n+1}=f(t_{n+1},u_{n+1})$。

例如用两步二阶 AB 与单步二阶 AM 组成

$$\begin{aligned} \text{(P)}\quad &\hat u_{n+1}=u_n+\frac{\Delta t}{2}(3f_n-f_{n-1}),\\ \text{(E)}\quad &\hat f_{n+1}=f(t_{n+1},\hat u_{n+1}),\\ \text{(C)}\quad &u_{n+1}=u_n+\frac{\Delta t}{2}(\hat f_{n+1}+f_n),\\ \text{(E)}\quad &f_{n+1}=f(t_{n+1},u_{n+1}). \end{aligned}$$

**注 (PECECE与不动点迭代)** @90

把求值和校正步重复两遍，得到 PECECE（或 P(EC)$^2$E）格式。它实质上是解非线性校正方程的不动点迭代，只是用预估步提供了一个好的初值。

**命题 (Richardson外推的误差估计)** @90

设 $u_{n+1}^M$ 与 $u_{n+1}^B$ 分别为两步三阶 Adams-Moulton 与三步三阶 Adams-Bashforth 的解，其局部截断误差满足$$u(t_{n+1})-u_{n+1}^B=C_Bf^{(3)}(t_n)\Delta t^4+O(\Delta t^5),\qquad C_B=\frac38,\tag{2.4.16}$$

$$u(t_{n+1})-u_{n+1}^M=C_Mf^{(3)}(t_n)\Delta t^4+O(\Delta t^5),\qquad C_M=-\frac{1}{24}.\tag{2.4.17}$$

两式相减可估计 $\Delta t^4f^{(3)}(t_n)\approx\frac{12}{5}(u_{n+1}^{(M)}-u_{n+1}^{(B)})$，代回即可提高精度一阶。

**算法 (带修改步的PECE格式)** @90

以 AB3 为预估、AM3 为校正，并加入 Richardson 修改步：

$$\begin{aligned} \text{(P)}\quad &u_{n+1}^{(p)}=u_n+\frac{\Delta t}{12}(5f_{n-2}-16f_{n-1}+23f_n),\\ \text{(M)}\quad &\hat u_{n+1}=u_{n+1}^{(p)}+\frac{9}{10}(u_n^{(c)}-u_n^{(p)}),\\ \text{(E)}\quad &\hat f_{n+1}=f(t_{n+1},\hat u_{n+1}),\\ \text{(C)}\quad &u_{n+1}^{(c)}=u_n+\frac{\Delta t}{12}(5\hat f_{n+1}+8f_n-f_{n-1}),\\ \text{(M)}\quad &u_{n+1}=u_{n+1}^{(c)}-\frac{1}{10}(u_{n+1}^{(c)}-u_{n+1}^{(p)}),\\ \text{(E)}\quad &f_{n+1}=f(t_{n+1},u_{n+1}). \end{aligned}$$

**算法 (Hamming预估校正格式)** @91

Hamming 格式以 Milne 型四阶显式公式为预估、四阶隐式公式为校正：$$\begin{aligned} \text{(P)}\quad &u_{n+1}^{(p)}=u_{n-3}+\frac{4\Delta t}{3}(2f_n-f_{n-1}+2f_{n-2}),\\ \text{(M)}\quad &\hat u_{n+1}=u_{n+1}^{(p)}-\frac{112}{121}(u_n^{(p)}-u_n^{(c)}),\\ \text{(E)}\quad &\hat f_{n+1}=f(t_{n+1},\hat u_{n+1}),\\ \text{(C)}\quad &u_{n+1}^{(c)}=\frac18\left[9u_n-u_{n-2}+3\Delta t(\hat f_{n+1}+2f_n-f_{n-1})\right],\\ \text{(M)}\quad &u_{n+1}=u_{n+1}^{(c)}+\frac{9}{121}(u_{n+1}^{(p)}-u_{n+1}^{(c)}),\\ \text{(E)}\quad &f_{n+1}=f(t_{n+1},u_{n+1}). \end{aligned}$$

**注 2.4.2 (ode113的实现)** @91

MATLAB 中的 ode113 采用 Adams-Bashforth-Moulton 的 PECE 格式。

#### 2.4.2 Gear格式(BDF格式) @91

**构造 (Gear格式的导出)** @91

用 $u(t_{n-1}),u(t_n),u(t_{n+1})$ 作二次插值 $I_2u$，在 $t_{n+1}$ 求导得$$\left.\frac{\mathrm{d}I_2u}{\mathrm{d}t}\right|_{t=t_{n+1}} =\frac{1}{2\Delta t}u_{n-1}-\frac{2}{\Delta t}u_n+\frac{3}{2\Delta t}u_{n+1}.\tag{2.4.19}$$用它近似 $u'(t_{n+1})$，得到两步 Gear 格式$$\frac{3}{2}u_{n+1}-2u_n+\frac{1}{2}u_{n-1}=\Delta tf_{n+1}.\tag{2.4.20}$$

一般 $k$ 步格式为 $\sum_{i=0}^{k}c_{k,i}u_{n+1-i}=\Delta tf_{n+1}$ (2.4.21)。

**构造 (Gear格式的系数)** @92

对 $k$ 次插值多项式在 $t_{n+1}$ 求导，系数为

$$c_{k,i}=\begin{cases} \displaystyle\sum_{j=1}^{k}\frac{1}{j}, & i=0,\\[6pt] \displaystyle(-1)^i\frac{1}{i}\frac{k!}{(k-i)!\,i!}, & i>0. \end{cases}$$

**构造 (Gear格式BDF1–BDF3)** @92

取 $k=1,2,3$，得到$$\begin{aligned} k=1:\quad &u_{n+1}-u_n=\Delta tf_{n+1},\\ k=2:\quad &\frac32u_{n+1}-2u_n+\frac12u_{n-1}=\Delta tf_{n+1},\\ k=3:\quad &\frac{11}{6}u_{n+1}-3u_n+\frac32u_{n-1}-\frac13u_{n-2}=\Delta tf_{n+1}. \end{aligned}$$

**构造 (Gear格式BDF4–BDF6)** @92

取 $k=4,5,6$，得到$$\begin{aligned} k=4:\quad &\frac{25}{12}u_{n+1}-4u_n+3u_{n-1}-\frac43u_{n-2}+\frac14u_{n-3}=\Delta tf_{n+1},\\ k=5:\quad &\frac{137}{60}u_{n+1}-5u_n+5u_{n-1}-\frac{10}{3}u_{n-2}+\frac54u_{n-3}-\frac15u_{n-4}=\Delta tf_{n+1},\\ k=6:\quad &\frac{147}{60}u_{n+1}-6u_n+\frac{15}{2}u_{n-1}-\frac{20}{3}u_{n-2}+\frac{15}{4}u_{n-3}-\frac65u_{n-4}+\frac16u_{n-5}=\Delta tf_{n+1}. \end{aligned}$$

**注 (Gear格式的稳定性与别称)** @92

当 $k\ge7$ 时 Gear 格式不稳定。它在文献中也称向后差商格式（backward differentiation formulas，BDF），由于 Gear 的研究，在刚性（stiff）微分方程中被广泛应用。

**注 (向后差商表示)** @92

定义向后差商 $\nabla^0f_n=f_n$，$\nabla^{j+1}f_n=\nabla^jf_n-\nabla^jf_{n-1}$。按 Newton 写法，Lagrange 插值多项式可表为$$p(t)=p(t_n+s\Delta t)=\sum_{j=0}^{k-1}(-1)^j\binom{-s+1}{j}\nabla^ju_{n+1},$$

由此 Gear 格式亦可写成 $\sum_{j=0}^{k}c_j\nabla^ju_{n+1}=\Delta tf_{n+1}$，其中 $c_j=(-1)^j\frac{\mathrm{d}}{\mathrm{d}s}\binom{-s+1}{j}\big|_{s=1}$。

**构造 (Gear格式的差商形式)** @92

直接计算得 $c_0=0$，$c_j=\frac1j$（$j\ge1$），故

$$\sum_{j=1}^{k}\frac{1}{j}\nabla^ju_{n+1}=\Delta tf_{n+1}.\tag{2.4.22}$$

例如 $k=2$ 时，

$$\sum_{j=1}^{2}\frac{1}{j}\nabla^ju_{n+1}=(u_{n+1}-u_n)+\frac12(u_{n+1}-2u_n+u_{n-1})=\Delta tf_{n+1}.\tag{2.4.23}$$

**算法 (Newton迭代初值)** @93

用 Newton 迭代解 Gear 格式的非线性方程时，可取其初猜为

$$u_{n+1}^0=\sum_{i=0}^{k}\nabla^iu_n.\tag{2.4.24}$$

**注 2.4.3 (NDF格式)** @93

MATLAB 的 ode15s 采用 NDF 格式（numerical differentiation formulas）。$k$ 步 $k$ 阶 NDF 格式为

$$\sum_{j=1}^{k}\frac{1}{j}\nabla^ju_{n+1}=\Delta tf_{n+1}+\kappa\left(\sum_{j=1}^{k}\frac1j\right)(u_{n+1}-u_{n+1}^{(0)}).\tag{2.4.25}$$

参数 $\kappa$ 用来平衡步长选取的效率和稳定性；例如 NDF1 格式为

$$u_{n+1}-u_n-\kappa(u_{n+1}-2u_n+u_{n-1})=\Delta tf_{n+1},\qquad \kappa=-\frac{37}{200}.\tag{2.4.26}$$

ode15s 是变步长变阶方法，会在一到五阶 NDF 中自动选择格式并调整步长。

#### 习题（p93–94）

**习题 2.4.2-1 (用Newton表示改写Adams格式)** @93

用 Newton 表示重新写出 Adams 格式。

**习题 2.4.2-2 (不同初值选取对精度的影响)** @93

在用 Adams 格式和 Gear 格式时，需要给定初始 $k$ 步值，请对标准测试问题，用四阶的 Adams 格式和四阶的 Gear 格式，观察不同的初始选取对精度的影响：

1) 用精确的初始值；

2) 用显式 Euler 格式计算初始的 $k-1$ 个值；

3) 用二至四阶 Runge-Kutta 格式计算初始的 $k-1$ 个值。

**习题 2.4.2-3 (学习ode113代码)** @94

学习 ode113 的代码。

### 2.5 线性多步方法的性态分析（p94–112）

**注 (线性多步方法的一般形式)** @94

$k$ 步线性多步方法写成

$$\sum_{j=0}^{k}\alpha_j u_{n+j}=\Delta t\sum_{j=0}^{k}\beta_j f_{n+j},\tag{2.5.1}$$

其中 $\alpha_k\ne0$，$|\alpha_0|+|\beta_0|\ne0$；$\beta_k\ne0$ 为隐式，$\beta_k=0$ 为显式。直接使用需先给出 $k$ 个初始值 $u_0,\cdots,u_{k-1}$，其余可由 Taylor 级数法或 Runge-Kutta 方法求得。

**注 (线性多步方法的分析框架)** @94

类似单步方法，线性多步方法讨论四件事：相容性（构造高阶局部截断误差，至少二阶）、零稳定性（步长充分小时舍入与截断扰动不放大）、收敛性（相容且稳定时是否收敛）、绝对稳定区域（长时间计算时允许的步长范围）。

**定义 (第一、第二特征多项式)** @94

对线性多步方法 (2.5.1)，定义

$$\rho(\lambda)=\sum_{j=0}^{k}\alpha_j\lambda^j,\qquad \sigma(\lambda)=\sum_{j=0}^{k}\beta_j\lambda^j.\tag{2.5.3}$$$\rho(\lambda)$ 称为第一特征多项式，$\sigma(\lambda)$ 称为第二特征多项式（Dahlquist, 1956）。

#### 2.5.1 局部截断误差估计和相容性 @94

**例 2.5.1** @94

当 $k=1$ 时，单步线性多步方法为$$u_{n+1}+\alpha_0u_n=\Delta t(\beta_1f_{n+1}+\beta_0f_n).\tag{2.5.4}$$

试在 $t=t_n$ 展开，确定 $\alpha_0,\beta_0,\beta_1$ 并讨论相容阶。令 $\beta_1=\theta$，可得 $\theta$ 方法 $u_{n+1}-u_n=\Delta t[\theta f_{n+1}+(1-\theta)f_n]$，$\theta=0,1,\frac12$ 分别为显式、隐式 Euler 格式与改进 Euler 格式。

**定义 2.5.2** @95

线性多步方法称为 $p$ 阶相容，若其截断误差具有形式

$$R_{n+k}=\sum_{j=0}^{k}[\alpha_j u(t+j\Delta t)-\Delta t\beta_j u'(t+j\Delta t)] =C\Delta t^{p+1}+O(\Delta t^{p+2}),\tag{2.5.5}$$其中 $C\ne0$。若截断误差至少为 $O(\Delta t^2)$，则称格式相容。

**命题 (截断误差的Taylor展开系数)** @96

将 $u(t+j\Delta t)$、$u'(t+j\Delta t)$ 在 $t$ 处展开，得$$R_{n+k}=c_0u(t)+c_1\Delta t\,u'(t)+\cdots+c_q\Delta t^q u^{(q)}(t)+\cdots,$$

其中 $c_0=\sum_{j=0}^{k}\alpha_j$，$c_1=\sum_{j=0}^{k}(\alpha_j j-\beta_j)$，且对 $q\ge1$

$$c_q=\frac{1}{q!}\sum_{j=0}^{k}j^q\alpha_j-\frac{1}{(q-1)!}\sum_{j=0}^{k}j^{q-1}\beta_j.$$

相容的最低要求为 $c_0=0$、$c_1=0$。

**引理 2.5.3** @96

线性多步方法相容的充要条件是

$$\rho(1)=0,\qquad \rho'(1)=\sigma(1).\tag{2.5.6}$$

对一般 $k$ 步方法，取 $\alpha_k=1$ 后有 $2k+1$ 个未知系数，可列 $2k+1$ 个方程使 $c_i=0$（$i=0,\cdots,2k$），故最高可达 $2k$ 阶。

**例 2.5.4** @96

考虑两步方法（$k=2$）：

$$u_{n+2}+\alpha_1u_{n+1}+\alpha_0u_n=\Delta t(\beta_2f_{n+2}+\beta_1f_{n+1}+\beta_0f_n).\tag{2.5.7}$$

试取 $c_i=0$（$i=0,1,2,3$）求其系数表示。令 $\alpha_0=\theta$ 为自由参数，可得两步 $\theta$ 方法

$$u_{n+2}-(1+\theta)u_{n+1}+\theta u_n =\frac{\Delta t}{12}\left[(5+\theta)f_{n+2}+8(1-\theta)f_{n+1}-(1+5\theta)f_n\right].\tag{2.5.8}$$

**注 (两步θ方法的特例)** @97

对 (2.5.8)，当 $\theta\ne-1$ 时 $c_4=-\frac{1}{4!}(1+\theta)\ne0$，为两步三阶；当 $\theta=-1$ 时 $c_4=0$，为两步四阶 Milne 格式$$u_{n+2}-u_n=\frac{\Delta t}{3}(f_{n+2}+4f_{n+1}+f_n).\tag{2.5.9}$$

$\theta=-5$ 时 $\beta_2=0$，为显式格式；$\theta=0$ 时为两步 Adams-Moulton 格式。Gear 格式是 $k$ 步 $k$ 阶，不能由 (2.5.8) 选 $\theta$ 得到两阶或三阶 Gear 格式。

**定理 2.5.5 (p阶相容)** @97

设线性多步方法的第一、第二特征多项式为 $\rho,\sigma$，则它为 $p$ 阶相容，当且仅当下列等价条件之一成立：

1. 对 $q=0,\cdots,p$，有 $c_q=0$，即

$$\sum_{j=0}^{k}\alpha_j=0,\qquad \sum_{j=0}^{k}\alpha_jj^q=q\sum_{j=0}^{k}\beta_jj^{q-1}.\tag{2.5.10}$$2. $\rho(\mathrm{e}^{\Delta t})-\Delta t\sigma(\mathrm{e}^{\Delta t})=c_{p+1}\Delta t^{p+1}+O(\Delta t^{p+2})$。

条件 1 来自要求格式对 $u'=0$ 与 $u'=t^k$（即多项式解）精确成立；条件 2 来自测试方程 $u'=u$，$u(0)=1$。

**注 2.5.6** @97

若令 $\mathrm{e}^{\Delta t}=\lambda$，可得等价的充分必要条件：线性多步方法为 $p$ 阶，当且仅当 $\lambda\to1$ 时$$\frac{\rho(\lambda)}{\log\lambda}-\sigma(\lambda)=O((\lambda-1)^p).$$

#### 2.5.2 线性多步方法的零稳定性 @97

**例 2.5.7** @98

在两步 $\theta$ 格式中取 $\theta=2$，得到

$$u_{n+2}-3u_{n+1}+2u_n=\frac{\Delta t}{12}(7f_{n+2}-8f_{n+1}-11f_n).\tag{2.5.13}$$

试说明它是相容的隐式格式，但对 $u'=0$、$u(0)=0.1$ 不稳定（由 $u_{n+2}-3u_{n+1}+2u_n=0$ 可见舍入误差按 $2^n$ 增长）。

**定义 2.5.8 (稳定性)** @98

对线性 $k$ 步方法，若存在常数 $C$ 和 $\Delta t_0>0$，使得对任意 $\Delta t\in(0,\Delta t_0]$ 和任意两组初值 $\{u_n\}_{n=0}^{k-1},\{v_n\}_{n=0}^{k-1}$，相应解满足

$$\max_{k\le n\le N}|u_n-v_n|\le C\max_{0\le n\le k-1}|u_n-v_n|,\tag{2.5.16}$$

其中 $N=[(T-t_0)/\Delta t]$ 且 $C$ 不依赖于 $\Delta t$，则称该方法是稳定的。考虑 $\Delta t\to0$ 时也称零稳定性；分析时可先令 $f=0$，研究齐次方程。

**命题 (零稳定性的根判据)** @99

令 $e_n=u_n-v_n$，则 $e_n$ 满足

$$\sum_{j=0}^{k}\alpha_je_{n+j}=0.\tag{2.5.17}$$

令 $e_n=\lambda^n$ 得特征方程 $\rho(\lambda)=\sum_{j=0}^{k}\alpha_j\lambda^j=0$。若其为 $m_i$ 重根 $\lambda_i$，齐次通解为

$$e_n=\sum_i p_i(n)\lambda_i^n,\qquad \deg p_i=m_i-1,\qquad \sum_i m_i=k.$$

故若有 $|\lambda_i|>1$，或 $|\lambda_i|=1$ 且为重根，则方法不是零稳定的：前者给出指数增长，后者给出多项式增长。

**注 2.5.9** @100

若存在 $|\lambda_j|>1$，即使选取初值使对应的系数为零，实际计算中舍入误差仍会很快激发该模态，导致解不稳定。

**定理 2.5.10 (零稳定性)** @100

对 $f=0$，线性多步方法零稳定的充要条件是第一特征多项式 $\rho(\lambda)$ 满足根条件：$\rho(\lambda)=0$ 的根全满足 $|\lambda|\le1$，且 $|\lambda|=1$ 的根均为单根。

**命题 (零稳定性的矩阵刻画)** @100

将齐次差分方程写成 $\boldsymbol e_{n+k}=\boldsymbol E\boldsymbol e_{n+k-1}$，其中 $\boldsymbol e_{n+k}=(e_{n+k},e_{n+k-1},\cdots,e_{n+1})^{\mathrm T}$，

$$\boldsymbol E=\begin{pmatrix} -\alpha_{k-1}&-\alpha_{k-2}&\cdots&-\alpha_1&-\alpha_0\\ 1&0&\cdots&0&0\\ 0&1&\cdots&0&0\\ \vdots&\vdots&&\vdots&\vdots\\ 0&0&\cdots&1&0 \end{pmatrix}.\tag{2.5.22}$$则 $|\lambda\boldsymbol I-\boldsymbol E|=\rho(\lambda)$，根条件等价于 $\|\boldsymbol E^n\|\le C_1$（$\forall n$），也即 $\rho$ 的根均在单位圆内，或单位圆上仅单根。

**注 2.5.11** @101

上述矩阵证明与从齐次差分方程基本解出发本质相同。$\rho(\lambda)=\det(\lambda\boldsymbol I-\boldsymbol E)$ 是 $\boldsymbol E$ 的特征多项式，根的重数对应 Jordan 块维数；初始误差增长速度由 $\boldsymbol J_i^n$ 的形式决定：模小于 1 时指数衰减，模为 1 的单根对应有界或多项式增长。

#### 2.5.3 非齐次情形 @102

**引理 2.5.12 (离散Gronwall-Bellman不等式)** @102

若 $k$ 为非负整数，$\alpha,\beta\ge0$，序列 $\{\eta_n\}$ 满足$$|\eta_n|\le\alpha+\beta\Delta t\sum_{j=0}^{n-1}|\eta_j|, \qquad n=k,k+1,\cdots,\left[\frac{T}{\Delta t}\right],\tag{2.5.27}$$则$$|\eta_n|\le\mathrm{e}^{\beta T}\left(\alpha+\beta k\Delta t\max_{0\le j\le k-1}|\eta_j|\right), \qquad n=k,k+1,\cdots,\left[\frac{T}{\Delta t}\right].\tag{2.5.28}$$

**注 2.5.13** @102

(1) 若 $i=0,\cdots,k-1$ 时 $\eta_i=0$，则 $|\eta_n|\le\mathrm{e}^{\beta T}\alpha$。

(2) 对隐格式，求和上限变为 $n$：$$|\eta_n|\le\alpha+\beta\Delta t\sum_{j=0}^{n}|\eta_j|,\qquad n=k,k+1,\cdots,\left[\frac{T}{\Delta t}\right].\tag{2.5.30}$$当 $\Delta t$ 充分小使 $\frac{1}{1-\beta\Delta t}\le C$ 时，$$|\eta_n|\le C\mathrm{e}^{C\beta T}\left(\alpha+\beta k\Delta t\max_{0\le j\le k-1}|\eta_j|\right).\tag{2.5.31}$$

**定理 2.5.14** @103

当第一特征多项式满足根条件时，对非齐次问题（$f\ne0$），线性多步方法也是零稳定的。令 $e_n=u_n-v_n$，则其满足

$$\sum_{j=0}^{k}\alpha_je_{n+j} =\sum_{j=0}^{k}\beta_j\Delta t[f(t_{n+j},u_{n+j})-f(t_{n+j},v_{n+j})],\tag{2.5.32}$$结合 $\boldsymbol E^n$ 的一致有界性与 $f$ 的 Lipschitz 条件，由离散 Gronwall 不等式即得稳定性估计；故只需对齐次方程验证根条件。

#### 2.5.4 收敛=稳定+相容 @104

**定义 2.5.15 (收敛性)** @104

若线性 $k$ 步方法的初值满足$$\lim_{\Delta t\to0}u_j=u(t_0),\qquad j=0,1,\cdots,k-1,\tag{2.5.40}$$

则对任意 $t\in(t_0,T]$ 成立

$$\lim_{\substack{\Delta t\to0\\ t_0+n\Delta t\to t}}u_n=u(t),\tag{2.5.41}$$

称该方法收敛。若全局误差 $e_n=u(t_n)-u_n$ 满足 $e_n=O(\Delta t^p)$，则称其收敛阶为 $p$，简称 $p$ 阶收敛。

**定理 2.5.16** @104

线性多步方法收敛的充要条件是：它既是相容的，又是零稳定的。即

$$\text{收敛}=\text{相容}+\text{零稳定}.$$

这里相容性保证局部截断误差足够小，零稳定性保证初始扰动与累积误差不被放大；两者通过离散 Gronwall 估计结合。

**注 2.5.17** @107

上述等价关系有一个重要前提：

$$\text{在原来问题适定的情况下：}\quad\text{收敛}=\text{相容}+\text{稳定}.$$

对初值问题 $u'=f(t,u)$、$u(t_0)=u_0$，若 $f$ 连续且关于 $u$ 满足 Lipschitz 条件 $|f(t,u)-f(t,v)|\le L|u-v|$，则连续问题适定，解连续依赖初值与右端扰动。

#### 2.5.5 绝对稳定性和绝对稳定区域 @108

**注 (绝对稳定性分析的对象)** @108

考虑测试问题 $\mathrm{d}u/\mathrm{d}t=au$，线性多步方法化为

$$\sum_{j=0}^{k}\alpha_ju_{n+j}=a\Delta t\sum_{j=0}^{k}\beta_ju_{n+j}.\tag{2.5.63}$$

不限制 $n\le[T/\Delta t]$，要求对固定 $z=a\Delta t$ 格式关于初值稳定；这等价于要求

$$\rho(\lambda)-z\sigma(\lambda)=0\tag{2.5.64}$$

的根全部满足根条件。$z$ 所能取的范围即绝对稳定区域；由相容性 $\lambda=1$ 必为 $\rho(\lambda)=0$ 的根。

**定义 (强根条件)** @108

若 $\rho(\lambda)=0$ 在单位圆周上只有唯一的根 $\lambda=1$，其余根均在单位圆内，则称满足强根条件。强根条件成立时，存在 $z$ 使 (2.5.64) 的根满足根条件，故绝对稳定区域非空。

**定义 2.5.18** @109

区域

$$S=\left\{z\in\mathbb{C}\ \middle|\ \rho(\lambda)-z\sigma(\lambda)=0\text{ 的根满足根条件}\right\}$$

称为线性多步方法的绝对稳定区域。若 $S$ 包含复左半平面，则称该方法 $A$-稳定（A-stability，Dahlquist 1963）。对 Adams 方法，$\rho(\lambda)=\lambda^{k-1}(\lambda-1)$，故存在绝对稳定区域；Milne 格式 $\rho(\lambda)=\lambda^2-1$ 零稳定但绝对稳定区域为空。

**例 2.5.19** @109

考虑 Milne 格式

$$u_{n+2}-u_n=\frac{\Delta t}{3}(f_{n+2}+4f_{n+1}+f_n).$$

试证其绝对稳定区域不包含实轴上的任何区间：对测试方程令 $z=a\Delta t$，特征方程有两个根，且对任意实数 $z\ne0$ 均存在一个根的模大于 1。

**注 2.5.20 (Milne格式稳定区域的退化)** @109

Milne 格式的单位圆周根为 $\lambda_1=1$ 与 $\lambda_2=-1$。在扰动 $\rho(\lambda)-z\sigma(\lambda)$ 下可能一根进入单位圆内、另一根移出，从而绝对稳定区域不存在。对该格式可证明，其绝对稳定区域退化为虚轴上的区间 $[-\sqrt{3}\mathrm i,\sqrt{3}\mathrm i]$。

**注 (边界轨迹法)** @110

绝对稳定区域的边界可通过

$$z=\frac{\rho(\lambda)}{\sigma(\lambda)}\tag{2.5.65}$$

寻找。根在边界上对应 $|\lambda|=1$，即 $\lambda=\exp(\mathrm i\theta)$；令 $\lambda=\exp(\mathrm i\theta)$ 得到的曲线称为根轨迹曲线（root locus curve），它可能是绝对稳定区域的边界。图 2.7 给出 Adams-Moulton 两至五阶和 Adams-Bashforth 一至四阶方法的区域：阶数越高区域越小，同阶隐式格式的区域比显式格式大得多。

**注 (边界轨迹的判定与Gear区域)** @111

边界轨迹法找出的区域不一定全是绝对稳定区域。例如四步 Adams-Bashforth 方法只有部分区域稳定：令 $\lambda=r\exp(\mathrm i\theta)$，$r=1.05$ 时曲线经过的区域不稳定，$r=0.95$ 时曲线经过的区域才可能稳定（图 2.8）。Gear（BDF）格式的稳定区域也可用边界轨迹法得到（图 2.9）；其中图 2.9(a) 的灰色区域是绝对不稳定区域，外部空白处才是绝对稳定区域。当阶数 $k=1,2$ 时其绝对稳定区域包含复左半平面，即 $A$-稳定；$k=3,\cdots,6$ 时则包含以原点为圆心的扇形区域。

**定义 2.5.21 (Widlund(1967))** @112

若线性多步方法的绝对稳定区域包含扇形区域 $S_\alpha=\{z:|\arg(-z)|<\alpha\}$（$0<\alpha<\frac{\pi}{2}$），则称方法 $A(\alpha)$-稳定。特别地，$A(\frac{\pi}{2})$-稳定即 $A$-稳定；若对某个充分小的 $\alpha>0$ 有 $A(\alpha)$-稳定，则称为 $A(0)$-稳定。

**注 (Gear格式的稳定角)** @112

对 $k$ 步 Gear 格式，当 $k<7$ 时均为 $A(\alpha)$-稳定。表 2.7 给出相应角度：$k=1,2$ 为 $90^\circ$；$k=3$ 为 $86.03^\circ$；$k=4$ 为 $73.35^\circ$；$k=5$ 为 $51.84^\circ$；$k=6$ 为 $17.84^\circ$。

**注 (Dahlquist障碍)** @112

Dahlquist（1963）证明：只有 $p\le2$ 阶的线性多步方法才可能是 $A$-稳定的。在 $A$-稳定的二阶线性多步方法中，梯形公式的线性多步方法

$$u_{n+1}=u_n+\frac{\Delta t}{2}(f_{n+1}+f_n)\tag{2.5.66}$$

有最小的截断误差常数。显式线性多步方法（包括显式 Runge-Kutta 方法）不可能是 $A$-稳定的。

**注 (A0稳定)** @112

Widlund（1967）考虑近似 $A$-稳定：任给 $\alpha<\frac{\pi}{2}$，存在 $k$ 步 $k$ 阶的 $A(\alpha)$-稳定线性多步方法。Cryer（1973）提出 $A_0$-稳定性：若绝对稳定区域包含整个负实轴，则称该方法 $A_0$-稳定。

**注 2.5.22** @112

$A(0)$-稳定与 $A_0$-稳定不同。例如两步方法

$$u_{n+2}=u_{n+1}+\frac{\Delta t}{4}(f_{n+2}+2f_{n+1}+f_n)\tag{2.5.67}$$

是 $A_0$-稳定的，但不是 $A(0)$-稳定的。

#### 习题（p101–102）

**习题 2.5.2-1 (构造并分析三步格式)** @101

构造三步格式，进行分析。

**习题 2.5.2-2 (构造误差增长的例子)** @102

构造例子，观察误差指数增长、多项式增长。

**习题 2.5.2-3 (证明重根对应的齐次解)** @102

证明：若 $\lambda_j$ 是特征方程的 $r_j$ 重根，那么$$\lambda_j^n,\quad n\lambda_j^n,\quad \cdots,\quad n^{(r_j-1)}\lambda_j^n$$也是线性多步法齐次方程的解。

### 2.6 刚性问题（p112–117）

**注 (刚性问题的来源)** @112

刚性问题（stiff problems）常见于化学反应、奇异摄动问题、边界层问题和多尺度模拟。其困难不在解本身不光滑，而在解包含变化极快但迅速衰减的成分，这类成分会严重限制显式格式的步长。

**例 2.6.1** @113

设 $\boldsymbol u(t)=(u_1(t),u_2(t))^{\mathrm T}$ 满足

$$\frac{\mathrm d}{\mathrm dt}\boldsymbol u=\boldsymbol A\boldsymbol u,\qquad \boldsymbol A=\begin{pmatrix}-1&0\\0&-\lambda\end{pmatrix},\qquad \boldsymbol u(0)=(1,1)^{\mathrm T},\quad \lambda>0.$$方程分裂为$$\frac{\mathrm du_1}{\mathrm dt}=-u_1,\qquad \frac{\mathrm du_2}{\mathrm dt}=-\lambda u_2.\tag{2.6.1}$$

试讨论 $\lambda$ 很大时解的性态及初值扰动的影响。精确解为 $u_1(t)=\mathrm e^{-t}$、$u_2(t)=\mathrm e^{-\lambda t}$；初值扰动 $\varepsilon$ 使解变为 $(1+\varepsilon)\boldsymbol u(t)$，扰动按 $\varepsilon\boldsymbol u(t)$ 衰减，$\lambda$ 越大 $u_2$ 衰减越快。

**注 (显式格式的步长限制)** @114

ode23 的绝对稳定区域为三级三阶 Runge-Kutta 方法的绝对稳定区域

$$\left\{z\in\mathbb C\ \middle|\ \left|1+z+\frac{z^2}{2}+\frac{z^3}{6}\right|\le1\right\}.\tag{2.6.2}$$

由于 $\lambda$ 为实数，该区域在实轴上的左端点约为 $-2.5127$。取 $\lambda=-10^5$ 时，ode23 稳定要求

$$\Delta t\le2.5127\times10^{-5}.\tag{2.6.3}$$

实际程序虽偶尔超过此步长，但会立即缩小步长以维持稳定。

**构造 (Rosenbrock格式)** @114

ode23s 使用 Rosenbrock 型算法：

$$k_i=\Delta tf\left(\boldsymbol u_n+\sum_{j=1}^{i-1}\alpha_{ij}k_j\right) +\Delta tf'(\boldsymbol u_n)\sum_{j=1}^{i-1}\gamma_{ij}k_j,\tag{2.6.4}$$$$\boldsymbol u_{n+1}=\boldsymbol u_n+\sum_{j=1}^{s}b_jk_j.\tag{2.6.5}$$

这里设 $f$ 只依赖于 $\boldsymbol u$，$f'(\boldsymbol u_n)$ 是 $f$ 关于 $\boldsymbol u$ 的导数在 $\boldsymbol u_n$ 处的值。

**算法 (修改Rosenbrock算法的预估步)** @115

ode23s 具体采用修改的 Rosenbrock 算法：

$$f_0=f(t_n,\boldsymbol u_n),\qquad k_1=\boldsymbol W^{-1}(f_0+\Delta t\,d\boldsymbol J_t),\tag{2.6.6}$$

$$f_1=f\left(t_n+\frac12\Delta t,\boldsymbol u_n+\frac12\Delta tk_1\right),\qquad k_2=\boldsymbol W^{-1}(f_1-k_1)+k_1,\tag{2.6.7}$$其中 $d=\frac{1}{2+\sqrt2}$，$\boldsymbol W=\boldsymbol I-\Delta t\,d\boldsymbol J_u$，$\boldsymbol J_u,\boldsymbol J_t$ 分别为 $\partial f/\partial\boldsymbol u$ 与 $\partial f/\partial t$ 在 $(t_n,\boldsymbol u_n)$ 处的近似。

**算法 (修改Rosenbrock算法的更新与附加级)** @115

一步更新为$$\boldsymbol u_{n+1}=\boldsymbol u_n+\Delta tk_2,\tag{2.6.8}$$

并附加计算

$$f_2=f(t_{n+1},\boldsymbol u_{n+1}),\tag{2.6.9}$$

用于后续误差估计。

**算法 (误差估计与FSAL)** @115

再计算

$$k_3=\boldsymbol W^{-1}\bigl(f_2-e_{32}(k_2-f_1)-2(k_1-f_0)+\Delta t\,d\boldsymbol J_t\bigr),\tag{2.6.10}$$

其中 $e_{32}=6+\sqrt2$，并用

$$\mathrm{error}=\frac{\Delta t}{6}(k_1-2k_2+k_3)\tag{2.6.11}$$

估计局部误差、决定下一步步长。和 ode23 一样，ode23s 也采用 FSAL（first same as last）技术以节省一次函数求值。

**命题 (ode23s的A稳定性)** @116

对测试方程 $f=\lambda u$，令 $z=\lambda\Delta t$，则 $\boldsymbol W=1-dz$，$J_t=0$，$J_u=\lambda$，数值格式化为

$$\boldsymbol u_{n+1}=R(z)\boldsymbol u_n,\tag{2.6.12}$$

其中 $R(z)=1+W^{-1}z\bigl(2+(\frac12z-1)W^{-1}\bigr)$。用边界轨迹法可知该格式 $A$-稳定；故对 $\lambda<0$、任意 $\Delta t>0$ 都有 $|R(z)|\le1$。因此在初始快变段之后可按精度要求取大步长，步长主要受慢变成分 $u_1(t)=\mathrm e^{-t}$ 控制。

**命题 (线性常系数系统的模态分解)** @116

考虑

$$\frac{\mathrm d\boldsymbol u}{\mathrm dt}=\boldsymbol A\boldsymbol u(t)+\boldsymbol\phi(t).\tag{2.6.13}$$

若 $\boldsymbol A$ 可对角化、特征值为 $\lambda_i$，则解的各分量可表为

$$u_k(t)=\sum_iC_{k,i}\mathrm e^{\lambda_i t}\eta_i+\psi_k(t).\tag{2.6.14}$$

若 $\operatorname{Re}\lambda_i<0$，对应成分为衰减模态；$-\operatorname{Re}\lambda_i$ 越大衰减越快。快变成分很快对解贡献很小，却会影响计算稳定性并制约步长，整个系统的步长常由变化最快的成分决定。

**定义 (刚性系统)** @116

考虑一般系统

$$\frac{\mathrm d\boldsymbol u}{\mathrm dt}=f(t,\boldsymbol u),\tag{2.6.15}$$

记 Jacobi 矩阵 $\boldsymbol J=\partial f/\partial\boldsymbol u$ 的特征值为 $\lambda_i$。若

$$\max_{1\le i\le m}T|\operatorname{Re}\lambda_i|\gg1,\tag{2.6.16}$$

其中 $T$ 为时间区间长度，则称系统是刚性的（stiff）。

**定义 (刚性比)** @116

由于 $\operatorname{Re}\lambda_i>0$ 时系统不稳定，常采用另一定义：

$$\operatorname{Re}\lambda_i<0,\qquad \frac{\max_i|\operatorname{Re}\lambda_i|}{\min_i|\operatorname{Re}\lambda_i|}=R\gg1,\tag{2.6.17}$$其中 $R$ 称为刚性比。

**注 (区间长度对刚性的影响)** @116

对自治系统 $\mathrm du/\mathrm dt=f(u)$，作变量替换 $\tau=t/T$，将求解区间从 $[0,T]$ 变为 $[0,1]$，方程化为 $\frac1T\mathrm du(\tau)/\mathrm d\tau=f(u)$。这等价于把 $f$ 的 Jacobi 矩阵的特征值放大 $T$ 倍，说明求解区间长度会直接影响刚性程度。

**定义 2.6.2 (Gear的刚性稳定)** @117

一个数值方法称为刚性稳定的，如果对 $D,\alpha,\theta>0$：

- 在区域 $R_1=\{z:\operatorname{Re}z<-D\}$ 中方法是绝对稳定的；- 同时在 $R_2=\{z:-D<\operatorname{Re}z<\alpha,\ |\operatorname{Im}z|<\theta\}$ 中方法有较高的精度。

**定义 2.6.3 (Jeltsch的刚性稳定)** @117

一个数值方法称为刚性稳定的，如果它是收敛的，且对 $D,\alpha,\theta>0$：

- 在 $R_1=\{z:\operatorname{Re}z<-D\}$ 和 $R_2=\{z:-D<\operatorname{Re}z<-\alpha,\ |\operatorname{Im}z|<\theta\}$ 中方法绝对稳定；- 在 $R_3=\{z:-\alpha<\operatorname{Re}z<\alpha,\ |\operatorname{Im}z|<\theta\}$ 中方法相对稳定。

**构造 (隐式Runge-Kutta方法)** @117

Gear 格式（BDF，$k\le6$）是刚性稳定的。另一类刚性求解方法是隐式 Runge-Kutta 方法，例如一级二阶方法$$u_{n+1}=u_n+\Delta tk,\qquad k=f\left(t_{n+\frac12},u_n+\frac{\Delta t}{2}k\right),$$

以及二级二阶方法

$$u_{n+1}=u_n+\frac{\Delta t}{2}(k_1+k_2),\qquad k_1=f(t_n,u_n),\quad k_2=f\left(t_{n+1},u_n+\frac{\Delta t}{2}(k_1+k_2)\right).$$Rosenbrock 型的 ode23s 是一种修正的半隐式 Runge-Kutta 方法。

**注 (第二类测试问题)** @117

除标准 Dahlquist 测试问题 $\mathrm du/\mathrm dt=\lambda u$ 外，常用第二类测试问题$$\frac{\mathrm du}{\mathrm dt}=\lambda(t)(u-g(t))+g'(t),\qquad u(0)=g(0).\tag{2.6.18}$$

其解为 $u(t)=g(t)$。该问题含快变成分 $\mathrm e^{\lambda t}$ 与慢变成分 $g(t)$，其中 $\operatorname{Re}\lambda\ll0$，$g(t)$ 通常取多项式形式。

#### 习题（p118）

**习题 2.6-1 (刚性测试方程的多方法比较)** @118

考虑如下方程：$$\frac{\mathrm du}{\mathrm dt}=\lambda(-u+\cos(t)),$$取初值为 $u(0)=0$ 或 $1$。

(1) 写出精确的 $u(t)$ 表达式；

(2) 对 $\lambda=1,10,100,1000$，分别用显式 Euler 格式和隐式 Euler 格式求解；

(3) 比较用 Adams 方法和 Gear 方法计算 $\lambda=1000$ 时的数值行为。

**习题 2.6-2 (阅读ODE软件包文档)** @118

阅读关于 MATLAB 中求解常微分方程软件包的文档 [119]。

### 2.7 其他稳定性（p118–120）

**定义 (稳定函数)** @118

在绝对稳定性分析中考虑测试方程 $\mathrm du/\mathrm dt=\lambda u$。单步方法一般可写成

$$u_{n+1}=R(z)u_n,\qquad z=\lambda\Delta t,$$

称 $R(z)$ 为该方法的稳定函数（stability function）。

**定义 2.7.1 (L-稳定)** @118

一个方法称为 $L$-稳定的（L-stable，Ehle 1969），如果它是 $A$-稳定的，且

$$\lim_{z\to\infty}R(z)=0.\tag{2.7.1}$$

提出 $L$-稳定是因为刚性问题中 $|z|=|\lambda\Delta t|$ 较大，即使 $|R(z)|<1$ 也可能衰减很慢。隐式 Euler 格式的稳定函数 $R(z)=\frac{1}{1-z}$ 是 $L$-稳定的；梯形公式的稳定函数 $R(z)=\frac{1+\frac12 z}{1-\frac12 z}$ 不是 $L$-稳定的。

**定义 (AN-稳定)** @119

考虑非自治线性测试方程 $\mathrm du/\mathrm dt=\lambda(t)u(t)$。若对一切满足 $\operatorname{Re}\lambda(t)<0$ 的 $\lambda(t)$ 计算格式都稳定，则称相应的稳定性为 $AN$-稳定性。

**命题 (梯形公式不是AN-稳定的)** @119

对梯形公式

$$u_{n+1}=u_n+\frac{\Delta t}{2}(f_n+f_{n+1}),\tag{2.7.2}$$

记 $z_1=\lambda(t_n)\Delta t$，$z_2=\lambda(t_{n+1})\Delta t$，则其稳定函数为 $R(z)=\frac{1+\frac12 z_1}{1-\frac12 z_2}$。当 $z_2=0$ 且 $z_1\to-\infty$ 时 $|R(z)|>1$，故梯形公式对应的格式不是 $AN$-稳定的。

**命题 (Courley中点格式)** @119

设 $\lambda(t)$ 为负实数且 $\lambda(t_n)<\lambda(t_{n+1})$，Courley 指出梯形公式仅在

$$0<\Delta t\le\frac{4}{\lambda(t_{n+1})-\lambda(t_n)}\tag{2.7.3}$$

时稳定，并建议改用中点公式对应的格式

$$u_{n+1}=u_n+\frac{\Delta t\,\lambda(t_{n+\frac12})}{2}(u_{n+1}+u_n).\tag{2.7.4}$$

该格式对任意 $\Delta t>0$ 都是稳定的。

**定义 (单边Lipschitz条件)** @119

对非线性微分方程

$$\frac{\mathrm du}{\mathrm dt}=f(t,u),\qquad u\in\mathbb R^m,\tag{2.7.5}$$

称 $f(t,u)$ 满足单边 Lipschitz 条件，如果

$$\langle f(t,u)-f(t,v),u-v\rangle\le\nu\|u-v\|^2,\tag{2.7.6}$$

其中 $\nu$ 为 Lipschitz 常数，$\langle\cdot,\cdot\rangle$ 为 $\mathbb R^m$ 上的内积，$\|\cdot\|$ 为相应的 Euclid 范数。

**命题 (单边Lipschitz方程的解估计)** @119

若 $f(t,u)$ 连续且满足单边 Lipschitz 条件，则对应微分方程的解满足

$$\|u(t)-v(t)\|\le\|u(t_0)-v(t_0)\|\mathrm e^{\nu(t-t_0)},\qquad \forall t\ge t_0,$$

其中 $u(t),v(t)$ 分别由初值 $u(t_0),v(t_0)$ 确定。

**定义 2.7.2 (B-稳定)** @119

一个数值方法称为 $B$-稳定的（B-stable，Butcher 1975），如果 $f(u)$ 满足压缩条件：

$$\langle f(u)-f(v),u-v\rangle\le0,$$

则对所有的 $\Delta t>0$ 成立

$$\|u_1-\hat u_1\|\le\|u_0-\hat u_0\|,\tag{2.7.7}$$

这里 $u_1,\hat u_1$ 分别是初始值 $u_0,\hat u_0$ 用该数值方法计算一步得到的值。$B$-稳定表示方程的压缩性质在数值格式中仍保持。

**命题 (B-稳定蕴含A-稳定)** @120

容易看到，一个 $B$-稳定的算法一定是 $A$-稳定的。

**例 2.7.3** @120

试证明隐式 Euler 格式是 $B$-稳定的。

**定义 (BN-稳定)** @120

以上 $B$-稳定针对自治系统 $f=f(u)$。对非自治系统 $f(t,u)$，若压缩条件改为

$$\langle f(t,w)-f(t,v),w-v\rangle\le0,$$

则对应的 $B$-稳定性称为 $BN$-稳定性。

**注 2.7.4 (B-收敛)** @120

Frank 等提出 $B$-收敛概念，强调收敛性估计中的常数不依赖于右端导数上界 $\|\partial f/\partial u\|$，而只与单边 Lipschitz 常数有关；隐式梯形公式不是 $B$-稳定的，但是 $B$-收敛的。

**注 (G-稳定)** @120

若将内积改为依赖对称正定矩阵 $G$ 的内积 $\langle u,v\rangle_G=\langle Gu,v\rangle$，相应范数为 $\|u\|_G^2=\langle u,u\rangle_G$，则对应的 $B$-稳定性称为 $G$-稳定性；$G$ 为单位矩阵时即 $B$-稳定性。

### 2.8 二阶系统的求解（p121–127）

**注 (二阶系统化为一阶系统)** @121

二阶动力系统为

$$\frac{\mathrm d^2x}{\mathrm dt^2}=f\left(t,x,\frac{\mathrm dx}{\mathrm dt}\right),\tag{2.8.1}$$

其中 $x(t)$ 为位置，$\mathrm dx/\mathrm dt$ 为速度，$\mathrm d^2x/\mathrm dt^2$ 为加速度。引入 $v=\mathrm dx/\mathrm dt$，得一阶系统

$$\frac{\mathrm d}{\mathrm dt}\begin{pmatrix}x\\v\end{pmatrix} =\begin{pmatrix}v\\f(t,x,v)\end{pmatrix}.\tag{2.8.2}$$

**注 (向量形式与二阶专门算法)** @121

记 $\boldsymbol u=(x,v)^{\mathrm T}$、$\boldsymbol f(\boldsymbol u)=(v,f(t,x,v))^{\mathrm T}$，则系统写成$$\frac{\mathrm d\boldsymbol u}{\mathrm dt}=\boldsymbol f(\boldsymbol u).\tag{2.8.3}$$

标量格式原则上可推广到向量方程；但分子动力学发展了 Verlet 算法，结构动力学发展了 Newmark 算法。

#### 2.8.1 Newton-Störmer-Verlet-leapfrog方法 @121

**注 (Lennard-Jones势)** @121

Verlet（1967）考虑由 864 个粒子组成、粒子间由 Lennard-Jones 势相互作用的体系：

$$V(\boldsymbol r)=\frac{1}{12}\left(\frac{1}{|\boldsymbol r|^{12}}-\frac{1}{|\boldsymbol r|^{6}}\right).\tag{2.8.4}$$

粒子 $j$ 对粒子 $i$ 的力 $\boldsymbol f=-\nabla V$ 为

$$\boldsymbol f(\boldsymbol r_{ij})=\boldsymbol r_{ij}\left(|\boldsymbol r_{ij}|^{-14}-\frac12|\boldsymbol r_{ij}|^{-8}\right),\qquad \boldsymbol r_{ij}=\boldsymbol r_i-\boldsymbol r_j.\tag{2.8.5}$$

**命题 (多粒子体系化为二阶系统)** @121

设粒子质量为 1，由 Newton 第二定律，粒子 $i$ 的加速度为

$$\boldsymbol a_i=\frac{\mathrm d^2\boldsymbol r_i}{\mathrm dt^2}=\sum_{j\ne i}\boldsymbol f(\boldsymbol r_{ij}),\tag{2.8.6}$$

写成向量形式为

$$\frac{\mathrm d^2\boldsymbol r}{\mathrm dt^2}=\boldsymbol F(\boldsymbol r).\tag{2.8.7}$$

**构造 (原始Verlet格式)** @122

用二阶中心差商代替加速度，得两步格式

$$\boldsymbol r^{n+1}-2\boldsymbol r^n+\boldsymbol r^{n-1}=\Delta t^2\boldsymbol F(\boldsymbol r^n).\tag{2.8.8}$$

其截断误差为 $O(\Delta t^4)$，具有二阶精度。速度可用中心差商近似：

$$\boldsymbol v^n=\frac{\boldsymbol r^{n+1}-\boldsymbol r^{n-1}}{2\Delta t},\tag{2.8.9}$$

截断误差为 $O(\Delta t^3)$。Verlet 格式是显式两步格式。

**注 (原始Verlet的启动)** @122

Verlet 格式需先由 $t=\Delta t$ 时刻的位移 $\boldsymbol r^1$ 启动，可用

$$\boldsymbol r^1=\boldsymbol r^0+\boldsymbol v^0\Delta t+\frac12\boldsymbol a^0\Delta t^2,\tag{2.8.10}$$

其中初始位移 $\boldsymbol r^0$ 和初始速度 $\boldsymbol v^0$ 由初始条件给出，初始加速度 $\boldsymbol a^0=\boldsymbol F^0$。上述格式也称原始或基本 Verlet 格式。

**构造 (速度Verlet格式)** @122

速度 Verlet 格式为

$$\begin{aligned} \boldsymbol r^{n+1}&=\boldsymbol r^n+\boldsymbol v^n\Delta t+\frac12\boldsymbol a^n\Delta t^2,\\ \boldsymbol v^{n+1}&=\boldsymbol v^n+\frac12(\boldsymbol a^n+\boldsymbol a^{n+1})\Delta t. \end{aligned}\tag{2.8.11}$$算出 $\boldsymbol r^{n+1}$ 后要立即更新加速度 $\boldsymbol a^{n+1}=\boldsymbol F(\boldsymbol r^{n+1})$。

**构造 (leapfrog格式)** @122

速度 Verlet 格式可写成数学上等价的 leapfrog（跳蛙）格式：$$\begin{aligned} \boldsymbol v^{n+\frac12}&=\boldsymbol v^n+\frac12\boldsymbol a^n\Delta t,\\ \boldsymbol r^{n+1}&=\boldsymbol r^n+\frac12\boldsymbol v^{n+\frac12}\Delta t,\\ \boldsymbol v^{n+1}&=\boldsymbol v^{n+\frac12}+\frac12\boldsymbol a^{n+1}\Delta t. \end{aligned}\tag{2.8.12}$$其中速度在半个时间步长上计算，这正是“跳蛙”名称的由来。

**注 (Beeman与Störmer)** @122

Störmer 也曾用该格式计算磁场中粒子的轨迹。为改进 Verlet 格式的精度，Beeman 曾提出更高一阶的算法。

#### 2.8.2 Newmark格式 @123

**构造 (结构动力学方程)** @123

结构动力学中常考虑二阶系统$$\boldsymbol M\frac{\mathrm d^2\boldsymbol x}{\mathrm dt^2} +\boldsymbol C\frac{\mathrm d\boldsymbol x}{\mathrm dt} +\boldsymbol K\boldsymbol x=\boldsymbol f.\tag{2.8.13}$$加速度 $\boldsymbol a$ 与位移 $\boldsymbol x$、速度 $\boldsymbol v$ 有关；$\boldsymbol M,\boldsymbol K$ 为对称正定矩阵（有正的最小特征值），$\boldsymbol C$ 为非负矩阵，对应摩擦力（阻尼项），$\boldsymbol f$ 为外力或载荷，方程表示力的平衡。

**构造 (结构动力学的简单差分格式)** @123

类似 Verlet 格式，可构造简单差分格式$$\boldsymbol M(\boldsymbol x_{n+1}-2\boldsymbol x_n+\boldsymbol x_{n-1}) +\frac{\Delta t}{2}\boldsymbol C(\boldsymbol x_{n+1}-\boldsymbol x_{n-1}) +\Delta t^2\boldsymbol K\boldsymbol x_n=\Delta t^2\boldsymbol f_n.\tag{2.8.14}$$

**构造 (Newmark格式)** @123

引入 Newmark 参数 $\beta,\gamma$，位移与速度近似为$$\begin{aligned} \boldsymbol x_{n+1}&=\boldsymbol x_n+\Delta t\boldsymbol v_n +\frac{\Delta t^2}{2}\left((1-2\beta)\boldsymbol a_n+2\beta\boldsymbol a_{n+1}\right),\\ \boldsymbol v_{n+1}&=\boldsymbol v_n+\Delta t\left((1-\gamma)\boldsymbol a_n+\gamma\boldsymbol a_{n+1}\right). \end{aligned}\tag{2.8.15}$$这是以位移、速度、加速度表示的隐式格式。

**构造 (Newmark方程在t_{n+1}时刻的形式)** @123

将 (2.8.13) 写成$$\boldsymbol M\boldsymbol a+\boldsymbol C\boldsymbol v+\boldsymbol K\boldsymbol x=\boldsymbol f.\tag{2.8.16}$$

在 $t_{n+1}$ 时刻有

$$\boldsymbol M\boldsymbol a_{n+1}+\boldsymbol C\boldsymbol v_{n+1}+\boldsymbol K\boldsymbol x_{n+1}=\boldsymbol f_{n+1}.\tag{2.8.17}$$

**构造 (Newmark加速度方程)** @123

把 (2.8.15) 代入 (2.8.17)，得

$$\boldsymbol D\boldsymbol a_{n+1} =\boldsymbol f_{n+1} -\boldsymbol C[\boldsymbol v_n+\Delta t(1-\gamma)\boldsymbol a_n] -\boldsymbol K\left[\boldsymbol x_n+\Delta t\boldsymbol v_n+\frac{\Delta t^2}{2}(1-2\beta)\boldsymbol a_n\right],\tag{2.8.18}$$其中 $\boldsymbol D=\boldsymbol M+\gamma\Delta t\boldsymbol C+\beta\Delta t^2\boldsymbol K$。

**命题 (Newmark的梯形参数)** @123

当 $\gamma=\frac12$、$\beta=\frac14$ 时（原书此处把 $\gamma$ 写作 $\alpha$），Newmark 格式称为常数-平均-加速度方法或梯形方法；此时格式为二阶精度且无条件稳定。

**构造 (Newmark位移形式)** @123

若只需用 $\boldsymbol x_n$ 表示，Newmark 格式可写成$$\begin{aligned} &\left(\boldsymbol M+\beta\Delta t^2\boldsymbol K\right)\delta_{tt}^2\boldsymbol x_n +\gamma\boldsymbol C\delta_t\boldsymbol x_n +\left((1-\gamma)\boldsymbol C+\Delta t\left(\gamma-\frac12\right)\boldsymbol K\right)\delta_{\bar t}\boldsymbol x_n +\boldsymbol K\boldsymbol x_n\\ &\qquad=\left(\boldsymbol I+\Delta t\left(\gamma-\frac12\right)\delta_{\bar t} +\beta\Delta t^2\delta_{tt}^2\right)\boldsymbol f_n. \end{aligned}\tag{2.8.19}$$这里 $\delta_t\boldsymbol u_n=(\boldsymbol u_{n+1}-\boldsymbol u_n)/\Delta t$、$\delta_{\bar t}\boldsymbol u_n=(\boldsymbol u_n-\boldsymbol u_{n-1})/\Delta t$ 分别为向前、向后差商，$\delta_{tt}^2\boldsymbol u_n=(\delta_t\boldsymbol u_n-\delta_{\bar t}\boldsymbol u_n)/\Delta t$ 为二阶差商。

**构造 (HHT-α方法)** @124

在 Newmark 方法基础上引入新参数，可得到 HHT-$\alpha$ 方法或广义 $\alpha$ 方法。HHT-$\alpha$ 方法取 $\alpha\in[-\frac13,0]$，将 (2.8.17) 修改为$$\boldsymbol M\boldsymbol a_{n+1} +(1+\alpha)\boldsymbol C\boldsymbol v_{n+1}-\alpha\boldsymbol C\boldsymbol v_n +(1+\alpha)\boldsymbol K\boldsymbol x_{n+1}-\alpha\boldsymbol K\boldsymbol x_n =\boldsymbol f_{n+1}.\tag{2.8.20}$$

**注 (Wilson-θ方法)** @124

Wilson-$\theta$ 方法假设加速度线性变化。注意：若将二阶系统化为一阶系统再用 $\theta$-方法，也可得到计算格式，但该格式与 Wilson-$\theta$ 方法不同。

#### 2.8.3 Runge-Kutta方法 @124

**构造 (二阶系统的Runge-Kutta格式)** @124

考虑 $f$ 的特殊形式，$s$ 级 Runge-Kutta 方法可写成$$x_{n+1}=x_n+\Delta t\sum_{i=1}^{s}b_ik_i,\qquad v_{n+1}=v_n+\Delta t\sum_{i=1}^{s}b_ik_i',\tag{2.8.21}$$其中$$k_i=v_n+\Delta t\sum_{j=1}^{s}a_{ij}k_j',\qquad k_i'=f\left(t_n+c_i\Delta t,\ x_n+\Delta t\sum_{j=1}^{s}a_{ij}k_j,\ v_n+\Delta t\sum_{j=1}^{s}a_{ij}k_j'\right).$$

**构造 (简化存储的Runge-Kutta公式)** @124

将 $k_i$ 的表达式代入 (2.8.21)，得到另一种计算公式$$x_{n+1}=x_n+\Delta tv_n+\Delta t^2\sum_{i=1}^{s}\bar b_ik_i',\qquad v_{n+1}=v_n+\Delta t\sum_{i=1}^{s}b_ik_i',\tag{2.8.22}$$其中 $k_i'$ 可写为$$k_i'=f\left(t_n+c_i\Delta t,\ x_n+c_i\Delta tv_n+\Delta t^2\sum_{j=1}^{s}\bar a_{ij}k_j',\ v_n+\Delta t\sum_{j=1}^{s}a_{ij}k_j'\right).\tag{2.8.23}$$

**注 (简化RK的系数关系)** @124

上式中系数由

$$\bar a_{ij}=\sum_{k=1}^{s}a_{ik}a_{kj},\qquad \bar b_i=\sum_{j=1}^{s}b_ja_{ji}\tag{2.8.24}$$给出。经过这样的处理可以减少内存的存储要求。

**构造 (Nyström方法)** @125

Nyström 指出系数不必满足 (2.8.24)，可直接要求 $p$ 阶相容性：$$x(t_n)-x_n=O(\Delta t^{p+1}),\qquad x'(t_n)-v_n=O(\Delta t^{p+1})\tag{2.8.25}$$由此构造得到的方法称为 Nyström 方法。

#### 2.8.4 线性多步方法 @125

**构造 (二阶系统的线性多步方法)** @125

同样可构造线性多步方法：$$\sum_{i=0}^{k}\alpha_ix_{n+i}=\Delta t\sum_{i=0}^{k}\beta_iv_{n+i},\tag{2.8.26}$$

$$\sum_{i=0}^{k}\alpha_iv_{n+i}=\Delta t\sum_{i=0}^{k}\beta_if(t_{n+i},x_{n+i},v_{n+i}).\tag{2.8.27}$$

**构造 (消去速度的2k步方法)** @125

若方程不显含速度，例如分子动力学中的

$$\frac{\mathrm d^2x}{\mathrm dt^2}=f(t,x),\tag{2.8.28}$$

则可在数值格式中消去 $v_n$，得到

$$\sum_{i=0}^{2k}\hat\alpha_ix_{n+i} =\Delta t^2\sum_{i=0}^{2k}\hat\beta_if(t_{n+i},x_{n+i}),\tag{2.8.29}$$这是 $2k$ 步格式。

**命题 (2k步方法的系数关系)** @125

系数 $\hat\alpha_i,\hat\beta_i$ 由$$\sum_{i=0}^{2k}\hat\alpha_i\zeta^i=\left(\sum_{i=0}^{k}\alpha_i\zeta^i\right)^2,\qquad \sum_{i=0}^{2k}\hat\beta_i\zeta^i=\left(\sum_{i=0}^{k}\beta_i\zeta^i\right)^2\tag{2.8.30}$$给定，其中 $\alpha_i,\beta_i$ 为原 $k$ 步线性多步方法的系数。

**构造 (Störmer方法的积分导出)** @125

也可用 Störmer 方法得到其他格式，而不要求满足 (2.8.30)。将二阶方程积分两次：$$x(t+\Delta t)=x(t)+\Delta t\frac{\mathrm dx}{\mathrm dt} +\Delta t^2\int_0^1(1-s)f(t+s\Delta t,x(t+s\Delta t))\,\mathrm ds.\tag{2.8.31}$$以 $-\Delta t$ 代替 $\Delta t$ 得$$x(t-\Delta t)=x(t)-\Delta t\frac{\mathrm dx}{\mathrm dt} +\Delta t^2\int_0^1(1-s)f(t-s\Delta t,x(t-s\Delta t))\,\mathrm ds.\tag{2.8.32}$$

**命题 (Störmer积分恒等式)** @126

将 (2.8.31) 与 (2.8.32) 相加，消去 $\mathrm dx/\mathrm dt$，得$$\begin{aligned} x(t+\Delta t)-2x(t)+x(t-\Delta t) =\Delta t^2\int_0^1(1-s)\bigl(&f(t+s\Delta t,x(t+s\Delta t))\\ &+f(t-s\Delta t,x(t-s\Delta t))\bigr)\,\mathrm ds. \end{aligned}$$用多项式逼近 $f(t,x(t))$ 即得到 Störmer 型计算格式。

**构造 (Störmer显式格式族)** @126

由上述积分表达式可得三个显式格式：$$\begin{aligned} x_{n+1}-2x_n+x_{n-1}&=\Delta t^2f_n,\\ x_{n+1}-2x_n+x_{n-1}&=\Delta t^2\left(\frac{13}{12}f_n-\frac16f_{n-1}+\frac1{12}f_{n-2}\right),\\ x_{n+1}-2x_n+x_{n-1}&=\Delta t^2\left(\frac76f_n-\frac5{12}f_{n-1}+\frac13f_{n-2}-\frac1{12}f_{n-3}\right). \end{aligned}$$第一个格式就是 Verlet 格式；更高阶格式可按同样方法构造。

**构造 (Störmer隐式格式)** @126

类似可构造隐式格式，例如$$x_{n+1}-2x_n+x_{n-1}=\frac{\Delta t^2}{12}(f_{n+1}+10f_n+f_{n-1}).\tag{2.8.33}$$

更高阶隐式格式可类似构造。结构动力学中常用的 Houbolt 方法也是一种线性多步方法。

**注 (Hamilton系统与辛算法)** @126

Hamilton 力学体系是二阶系统中的重要特殊问题。冯康先生开创了 Hamilton 力学的辛算法，使长时间计算能够保证 Hamilton 系统的辛结构。

**注 (其他微分方程数值方法)** @126

微分代数方程（DAE）、延迟微分方程、分数阶微分方程和随机微分方程等也有许多专门的数值方法，其中随机微分方程与倒向随机微分方程的数值算法近年进展较多。

## 第3章 椭圆型方程的差分方法

### 3.1 两点边值问题的差分方法（p129–154）

**注 (本章内容)** @129

本章讨论椭圆型方程差分格式的建立、第二类和第三类边界条件的处理、离散矩阵的特征值分析以及求解器的初步介绍。

#### 3.1.1 两点边值问题 @129

**定义 (两点边值问题)** @129

考虑两点边值问题

$$Lu\equiv-\frac{\mathrm{d}^2u}{\mathrm{d}x^2}+c(x)u=f,\quad x\in(0,1),\tag{3.1.1}$$

$$u(0)=u_0,\quad u(1)=u_1.\tag{3.1.2}$$

**例 3.1.1 (常系数方程的精确解)** @129

设 $a,b,c$ 为常数，$a>0$，$c\geqslant0$，$u(x)$ 满足

$$-a\frac{\mathrm{d}^2u}{\mathrm{d}x^2}+b\frac{\mathrm{d}u}{\mathrm{d}x}+cu=1,\tag{3.1.3}$$

且 $u(0)=u(1)=0$，试求 $u(x)$ 的表达式。

**注 (解对系数的依赖)** @130

由例 3.1.1 的精确解可见：$c>1$ 增大时解下降；$b>0$ 时解向右偏，$b<0$ 时解向左偏。

**注 (边界层现象)** @130

当 $|b/a|\gg1$ 时（如 $c=0$、$b=1$、$a\ll1$），解在 $x=1$ 附近很短的区间内从接近 $1$ 急剧降到 $0$，称为边界层现象。

**注 (振荡解)** @130

当 $b^2+4ac<0$，特别 $b=0$、$ac<0$ 时，解振荡；令 $k^2=|c/a|$，则

$$u(x)=\frac{1}{c}\left(\frac{\cos k-1}{\sin k}\sin kx-\cos kx+1\right).$$

**定理 (弱极值原理)** @131

设 $u\in C^2(\Omega)\cap C(\bar\Omega)$ 不为常数，$b,c$ 连续，

$$Lu=-\frac{\mathrm{d}^2u}{\mathrm{d}x^2}+b(x)\frac{\mathrm{d}u}{\mathrm{d}x}+c(x)u.\tag{3.1.6}$$

若 $c=0$：$Lu\leqslant0$ 时最大值只能在 $\partial\Omega$ 达到，$Lu\geqslant0$ 时最小值只能在 $\partial\Omega$ 达到。若 $c\geqslant0$：$Lu\leqslant0$ 时正的最大值、$Lu\geqslant0$ 时负的最小值只能在 $\partial\Omega$ 达到。特别 $Lu=0$ 时 $\max_{\bar\Omega}|u|=\max_{\partial\Omega}|u|$。

**注 (极值原理的用途)** @131

弱极值原理可用于定性判断数值结果、构造特殊解界定解的范围，也用于差分方法的收敛性分析。

**引理 (比较引理)** @131

设 $Lu=-u''+bu'$，$\bar u,u$ 满足 $L\bar u\geqslant f$、$Lu=f$，且 $\bar u(0)\geqslant u(0)$、$\bar u(1)\geqslant u(1)$，则 $\bar u\geqslant u$，称 $\bar u$ 为上解。类似地，满足 $L\underline u\leqslant f$ 且 $\underline u(0)\leqslant u(0)$、$\underline u(1)\leqslant u(1)$ 的 $\underline u$ 称为下解，且 $\underline u\leqslant u$。

**例 3.1.2 (右端扰动估计)** @131

设 $u_\epsilon,u$ 在 $x=0,1$ 上相等，且分别满足 $-u_\epsilon''=f_\epsilon$、$-u''=f$（$x\in(0,1)$），试证

$$\|u-u_\epsilon\|_{C[0,1]}\leqslant\frac18\|f-f_\epsilon\|_{C[0,1]}.$$

#### 3.1.2 能量意义下的稳定性 @132

**定义 ($L^2$ 与 $H^1$ 空间)** @132

取 $\Omega=(0,1)$，定义

$$L^2(\Omega)=\left\{v\ \middle|\ \int_\Omega|v|^2\,\mathrm{d}x<\infty\right\},\quad H^1(\Omega)=\left\{v\ \middle|\ \int_\Omega(|v|^2+|v'|^2)\,\mathrm{d}x<\infty\right\},$$

相应范数为 $\|v\|_{L^2}=(\int_\Omega|v|^2\,\mathrm{d}x)^{1/2}$，$\|v\|_{H^1}=(\int_\Omega(|v|^2+|v'|^2)\,\mathrm{d}x)^{1/2}$。

**定义 ($H_0^1$ 空间)** @133

$$H_0^1(\Omega)=\{v\in H^1(\Omega)\mid v(0)=v(1)=0\}.$$

**注 (内积与 Schwarz 不等式)** @133

$L^2(\Omega)$ 与 $H^1(\Omega)$ 是 Hilbert 空间，$L^2$ 内积为 $(v,w)=\int_\Omega vw\,\mathrm{d}x$，且

$$(v,w)\leqslant\|v\|_{L^2(\Omega)}\|w\|_{L^2(\Omega)}.\tag{3.1.7}$$

**注 3.1.3 (光滑函数稠密)** @133

定义 $C_0^\infty(\Omega)$ 为无穷次可微且紧支在 $\Omega$ 内的函数全体，则 $C_0^\infty(\Omega)$ 在 $L^2(\Omega)$ 和 $H_0^1(\Omega)$ 中稠密。

**引理 3.1.4 (能量估计)** @133

若 $u\in H_0^1(\Omega)\cap C^2(\Omega)$ 满足

$$-\frac{\mathrm{d}}{\mathrm{d}x}\left(a(x)\frac{\mathrm{d}u}{\mathrm{d}x}\right)+b(x)\frac{\mathrm{d}u}{\mathrm{d}x}+c(x)u=f,$$

且 $a\geqslant a_0>0$、$c-\frac12b'\geqslant c_0>0$，则

$$\|u\|_{H^1(\Omega)}\leqslant\frac1\alpha\|f\|_{L^2(\Omega)},\tag{3.1.8}$$

其中 $\alpha=\min\{a_0,c_0\}$。

**命题 (分部积分恒等式)** @133

记 $Lu=-(au')'+bu'+cu$，对 $v\in H_0^1(\Omega)$ 有

$$(-(au')',v)=(au',v').\tag{3.1.10}$$

**命题 (能量恒等式与下界)** @134

对 $u\in H_0^1(\Omega)$，有 $(Lu,u)=(au',u')+((c-\frac12b')u,u)$，从而

$$(Lu,u)\geqslant a_0(u',u')+c_0(u,u)\geqslant\alpha\|u\|_{H^1(\Omega)}^2.\tag{3.1.12}$$

结合 Schwarz 不等式得 $(f,u)\leqslant\|f\|_{L^2}\|u\|_{H^1}$。

**注 3.1.5 (对偶范数)** @134

记 $(H_0^1(\Omega))'$ 为 $H_0^1(\Omega)$ 上线性泛函全体，则

$$(f,u)\leqslant\|f\|_{(H_0^1(\Omega))'}\|u\|_{H^1(\Omega)},\tag{3.1.14}$$

$$\|u\|_{H^1(\Omega)}\leqslant\frac1\alpha\|f\|_{(H_0^1(\Omega))'}.\tag{3.1.15}$$

若 $u_\epsilon$ 对应 $f_\epsilon$，则 $\|u-u_\epsilon\|_{H^1}\leqslant\alpha^{-1}\|f-f_\epsilon\|_{(H_0^1)'}$。

**引理 3.1.6 (庞加莱不等式)** @134

若 $u\in H_0^1(\Omega)$，则

$$\|u\|_{L^2(\Omega)}\leqslant C_P\|u'\|_{L^2(\Omega)},\tag{3.1.16}$$

其中 $C_P>0$，一维情形可取 $C_P=1/\sqrt2$。

**推论 3.1.7 (退化情形的估计)** @135

若引理 3.1.4 中条件改为 $a\geqslant a_0>0$、$c-\frac12b'\geqslant0$，则

$$\|u\|_{H^1(\Omega)}\leqslant\frac1\alpha\|f\|_{(H_0^1(\Omega))'},\tag{3.1.18}$$

其中 $\alpha=a_0/(C_P+1)$。

**命题 (范数等价性)** @135

对 $u\in H_0^1(\Omega)$，有

$$\frac{1}{C_P+1}\|u\|_{H^1(\Omega)}\leqslant\|u'\|_{L^2(\Omega)}\leqslant\|u\|_{H^1(\Omega)}.$$

**注 (能量估计方法)** @135

$H^1$ 范数对应系统的能量（势能），故称能量估计方法；$f$ 用较弱的对偶范数，$u$ 用较强的 $H^1$ 范数。

**定义 (狄拉克 $\delta$ 泛函)** @135

$\delta(x-x_0)$ 不是平方可积函数，而是 $H_0^1(\Omega)$ 上的线性泛函，定义为 $(\delta(x-x_0),v)=v(x_0)$。

**定义 (格林函数)** @136

满足 $-G''=\delta(x-x_0)$、$G(0)=G(1)=0$ 的解为

$$G(x;x_0)=\begin{cases}(1-x_0)x,&0<x<x_0,\\ x_0(1-x),&x_0<x<1.\end{cases}\tag{3.1.19}$$

它连续，$G'_--G'_+=1$，属于 $H_0^1(\Omega)$ 但不属于 $C^1(\Omega)$。

#### 3.1.3 三点差分格式 @136

**构造 (二阶导数的三点差分)** @137

对 $N$ 等分网格 $x_i=ih$、$h=1/N$，有

$$u''(x_i)=\frac{u(x_{i+1})-2u(x_i)+u(x_{i-1})}{h^2}-\frac{h^2}{12}u^{(4)}(\xi_i),$$

其中 $\xi_i\in[x_{i-1},x_{i+1}]$。

**构造 (三点差分格式)** @137

在内部节点 $i=1,\cdots,N-1$ 上建立

$$-\frac{u_{i+1}-2u_i+u_{i-1}}{h^2}+c_iu_i=f_i.\tag{3.1.21}$$

**命题 (系数矩阵与右端向量)** @137

令 $\boldsymbol{u}=(u_1,\cdots,u_{N-1})^{\mathrm{T}}$，$\boldsymbol{C}=\mathrm{diag}(c_1,\cdots,c_{N-1})$，则 (3.1.21) 为 $(\boldsymbol{A}+\boldsymbol{C})\boldsymbol{u}=\boldsymbol{f}$，其中

$$\boldsymbol{A}=\frac1{h^2}\mathrm{tridiag}(-1,2,-1),\quad \boldsymbol{f}=\begin{pmatrix}f_1\\\vdots\\f_{N-1}\end{pmatrix}+\begin{pmatrix}u_0/h^2\\0\\\vdots\\0\\u_N/h^2\end{pmatrix}.\tag{3.1.22}$$

**推论 (离散解表示)** @137

当 $\boldsymbol{A}+\boldsymbol{C}$ 可逆时，

$$\boldsymbol{u}=(\boldsymbol{A}+\boldsymbol{C})^{-1}\boldsymbol{f}.\tag{3.1.23}$$

**构造 (含一阶导数项的格式)** @137

考虑

$$-u''+bu'+u=f.\tag{3.1.24}$$

$b\neq0$ 时一阶导数可用向前、向后或中心差商离散，均导出

$$(\boldsymbol{A}+b\boldsymbol{B}+\boldsymbol{I})\boldsymbol{u}=\boldsymbol{f}.\tag{3.1.25}$$

**命题 (中心差商矩阵与精度)** @138

中心差商对应

$$\boldsymbol{B}=\frac1{2h}\mathrm{tridiag}(-1,0,1).$$

向前、向后差商为一阶逼近，中心差商为二阶逼近。

**注 (差商格式的数值比较)** @138

数值实验表明：中心差商的相对误差按 $O(h^2)$ 下降，向前、向后差商只按 $O(h)$ 下降。

**注 (迎风格式)** @139

对流扩散问题中 $a$ 很小时出现边界层；中心差分可能振荡，单边差分（迎风格式）可能保持解的单调性。取 $a=0.01,b=1,c=0$ 时，向后差分保持解的形状而中心差分振荡。

**例 3.1.8 (第三类边界条件)** @139

考虑 $-u''+u=f$（$x\in(0,1)$），$u(0)=0$，另一端满足 $u'(1)=g$ 或 $u'(1)+\alpha u(1)=g$。试给出处理 $u'(1)$ 的差分格式并比较其精度。

**构造 (向后差商处理)** @139

用 $u'(1)=(u_N-u_{N-1})/h+O(h)$，得

$$\frac1h(u_N-u_{N-1})+\alpha u_N=g.\tag{3.1.29}$$

**构造 (二阶 Gear 公式处理)** @139

由 $u'(x_N)=\frac1{2h}(3u_N-4u_{N-1}+u_{N-2})+O(h^2)$，得

$$\frac1{2h}(3u_N-4u_{N-1}+u_{N-2})+\alpha u_N=g.\tag{3.1.31}$$

**构造 (镜像法/虚拟点法)** @139

在 $x_{N+1}=1+h$ 引入虚拟点，用中心差商逼近端点导数，并结合 $x_N$ 处的方程消去 $u_{N+1}$，得

$$(2+h^2+2\alpha h)u_N-2u_{N-1}=2hg+h^2f_N.\tag{3.1.32}$$

**注 (三种端点处理的收敛阶)** @139

三种方法都只修改矩阵和右端向量的最后一行；Gear 公式与镜像法保持二阶收敛，简单向后差商只有一阶收敛。

**注 3.1.9 (左端边界条件)** @140

若左端条件为 $-u'(0)+\alpha u(0)=g$，则二阶 Gear 格式给出

$$\frac1{2h}(3u_0-4u_1+u_2)+\alpha u_0=g.\tag{3.1.34}$$

**构造 (变系数方程的差分格式)** @141

对

$$-\frac{\mathrm{d}}{\mathrm{d}x}\left(p(x)\frac{\mathrm{d}u}{\mathrm{d}x}\right)+\frac{\mathrm{d}}{\mathrm{d}x}(c(x)u)+r(x)u=f,\tag{3.1.35}$$

用

$$\frac{\mathrm{d}}{\mathrm{d}x}\left(p\frac{\mathrm{d}u}{\mathrm{d}x}\right)\approx\frac1h\left(p_{i+\frac12}\frac{u_{i+1}-u_i}{h}-p_{i-\frac12}\frac{u_i-u_{i-1}}{h}\right)$$

和 $\frac{\mathrm{d}}{\mathrm{d}x}(cu)\approx\frac{c_{i+1}u_{i+1}-c_{i-1}u_{i-1}}{2h}$，得二阶格式。

**构造 (有限体积格式)** @141

在 $[x_{i-\frac12},x_{i+\frac12}]$ 上积分：

$$\left(-p u'+cu\right)\Big|_{x_{i-\frac12}}^{x_{i+\frac12}}+\int_{x_{i-\frac12}}^{x_{i+\frac12}}ru\,\mathrm{d}x=\int_{x_{i-\frac12}}^{x_{i+\frac12}}f\,\mathrm{d}x.\tag{3.1.36}$$

导数用中心差商、半节点取平均、积分用中点公式，得有限体积格式。

**算法 (三对角追赶法)** @142

求解 $a_ix_{i-1}+b_ix_i+c_ix_{i+1}=d_i$（$a_1=c_n=0$），作 LU 分解 $\boldsymbol{A}=\boldsymbol{L}\boldsymbol{U}$，依次解 $\boldsymbol{L}\boldsymbol{y}=\boldsymbol{f}$ 与 $\boldsymbol{U}\boldsymbol{x}=\boldsymbol{y}$，计算量为 $O(n)$。

**注 (追赶法的稳定性与周期边界)** @142

LU 分解未必稳定；但两点边值问题的三点格式矩阵常正定或对角占优，Thomas 算法稳定。周期边界条件可借助 Sherman-Morrison 公式得到快速算法。

**注 3.1.10 (低秩修正求逆)** @142

对秩 1 与秩 $k$ 修正，分别有

$$(\boldsymbol{A}+\boldsymbol{u}\boldsymbol{v}^{\mathrm{T}})^{-1}=\boldsymbol{A}^{-1}-\frac{\boldsymbol{A}^{-1}\boldsymbol{u}\boldsymbol{v}^{\mathrm{T}}\boldsymbol{A}^{-1}}{1+\boldsymbol{v}^{\mathrm{T}}\boldsymbol{A}^{-1}\boldsymbol{u}},$$

$$(\boldsymbol{A}+\boldsymbol{U}\boldsymbol{C}\boldsymbol{V}^{\mathrm{T}})^{-1}=\boldsymbol{A}^{-1}-\boldsymbol{A}^{-1}\boldsymbol{U}(\boldsymbol{C}^{-1}+\boldsymbol{V}^{\mathrm{T}}\boldsymbol{A}^{-1}\boldsymbol{U})^{-1}\boldsymbol{V}^{\mathrm{T}}\boldsymbol{A}^{-1}.$$

**构造 (打靶法)** @143

令 $v=-u'$，将两点边值问题写成一阶系统

$$\begin{cases}\dfrac{\mathrm{d}u}{\mathrm{d}x}+v=0,\\[1mm]\dfrac{\mathrm{d}v}{\mathrm{d}x}+c(x)u=f.\end{cases}\tag{3.1.37}$$

打靶法猜测 $v(0)=-u'(0)$，积分到 $x=1$ 后与 $u(1)$ 比较并调整初值。

#### 3.1.4 紧致差分格式 @144

**构造 (五点四阶差分)** @144

用 $u_{i-2},\cdots,u_{i+2}$ 得

$$\frac{\mathrm{d}^2u(x_i)}{\mathrm{d}x^2}=\frac1{h^2}\left(-\frac1{12}u_{i-2}+\frac43u_{i-1}-\frac52u_i+\frac43u_{i+1}-\frac1{12}u_{i+2}\right)+O(h^4).$$

**构造 (七点六阶差分)** @144

用 $u_{i-3},\cdots,u_{i+3}$ 得

$$\frac{\mathrm{d}^2u(x_i)}{\mathrm{d}x^2}=\frac1{h^2}\left(\frac1{90}u_{i-3}-\frac3{20}u_{i-2}+\frac32u_{i-1}-\frac{49}{18}u_i+\frac32u_{i+1}-\frac3{20}u_{i+2}+\frac1{90}u_{i+3}\right)+O(h^6).$$

**注 (高阶格式的带宽代价)** @144

结合边界条件与边界附近节点的处理可得整体高阶格式，但矩阵带宽随之增加。

**构造 (中心差分与紧致算子)** @144

对

$$-\frac{\mathrm{d}^2u}{\mathrm{d}x^2}+c\frac{\mathrm{d}u}{\mathrm{d}x}+u=f,\tag{3.1.39}$$

建立

$$-\delta_x^2u_i+c\delta_xu_i+u_i=f_i,\tag{3.1.41}$$

其中 $\delta_x$ 为中心差商，$\delta_x^2$ 为三点差分。

**命题 (中心差分截断误差)** @144

上述格式的截断误差为

$$R_i=\frac{h^2}{12}\left(2c\frac{\mathrm{d}^3u}{\mathrm{d}x^3}-\frac{\mathrm{d}^4u}{\mathrm{d}x^4}\right)\Big|_{x_i}+O(h^4),\tag{3.1.42}$$

且原方程可写为

$$\frac{\mathrm{d}^2u}{\mathrm{d}x^2}=c\frac{\mathrm{d}u}{\mathrm{d}x}+u-f.\tag{3.1.43}$$

**构造 (四阶紧致格式)** @145

利用 (3.1.43) 消去高阶导数，得四阶紧致（HOC）格式

$$-\left(1+\frac{(c^2-1)h^2}{12}\right)\delta_x^2u_i+c\left(1-\frac{h^2}{12}\right)\delta_xu_i+u_i=f_i-\frac{h^2c}{12}\delta_xf_i+\frac{h^2}{12}\delta_x^2f_i.$$

**注 (四阶紧致格式的性质)** @145

该格式只涉及相邻三点（$f$ 同），矩阵仍三对角。数值上三点格式为二阶、HOC 为四阶；$h$ 很小时舍入误差会使误差回升，边界附近 $\delta_xf_i$、$\delta_x^2f_i$ 需仔细处理。

#### 3.1.5 收敛性分析 @145

**定义 (模型问题)** @146

考虑

$$-\frac{\mathrm{d}^2u}{\mathrm{d}x^2}+u=f,\quad x\in(0,1),\tag{3.1.44}$$

$$u(0)=u(1)=0.\tag{3.1.45}$$

**构造 (模型问题的三点格式)** @146

在 $x_i=i/N$ 上离散得

$$-\delta_x^2u_i+u_i=f_i,\quad i=1,\cdots,N-1,\tag{3.1.46}$$

即 $(\boldsymbol{A}+\boldsymbol{I})\boldsymbol{u}=\boldsymbol{f}$。

**定义 (截断误差与误差方程)** @146

截断误差为 $R_i=-\frac{h^2}{12}u^{(4)}(x_i)+O(h^4)$。令 $e_i=u(x_i)-u_i$，则

$$-\delta_x^2e_i+e_i=R_i,\quad i=1,\cdots,N-1,\tag{3.1.48}$$

且 $e_0=e_N=0$。

**定义 (离散 $\ell^2$ 与 $\ell^\infty$ 范数)** @146

$$\|\boldsymbol{e}\|_{\ell^2}=\left(\sum_{i=1}^{N-1}e_i^2\right)^{1/2},\qquad \|\boldsymbol{e}\|_{\ell^\infty}=\max_{1\leqslant i\leqslant N-1}|e_i|.$$

**命题 (分部求和恒等式)** @147

记 $\delta_x^+e_i=(e_{i+1}-e_i)/h$，利用 $e_0=e_N=0$ 得

$$-\sum_{i=1}^{N-1}e_i\delta_x^2e_i=\sum_{i=0}^{N-1}(\delta_x^+e_i)^2=\|\delta_x^+\boldsymbol{e}\|_{\ell^2}^2\geqslant0.\tag{3.1.49}$$

**命题 (能量模误差估计)** @147

在误差方程两边乘 $e_i$ 并对 $i$ 求和，得

$$-\sum_{i=1}^{N-1}e_i\delta_x^2e_i+\sum_{i=1}^{N-1}e_i^2=\sum_{i=1}^{N-1}R_ie_i,\tag{3.1.50}$$

从而

$$\|\boldsymbol{e}\|_{\ell^2}\leqslant\|\boldsymbol{R}\|_{\ell^2}.\tag{3.1.52}$$

**注 3.1.11 (无低阶项的估计)** @147

若无低阶项，误差方程满足

$$\|\delta_x^+\boldsymbol{e}\|_{\ell^2}^2\leqslant\|\boldsymbol{R}\|_{\ell^2}\|\boldsymbol{e}\|_{\ell^2}.\tag{3.1.53}$$

结合下面离散庞加莱不等式可得

$$\|\boldsymbol{e}\|_{\ell^2}\leqslant\|\delta_x^+\boldsymbol{e}\|_{\ell^2}\leqslant\|\boldsymbol{R}\|_{\ell^2}.\tag{3.1.55}$$

**命题 (离散庞加莱不等式)** @147

当 $e_0=e_N=0$ 时，

$$\|\boldsymbol{e}\|_{\ell^2}\leqslant\|\delta_x^+\boldsymbol{e}\|_{\ell^2}.\tag{3.1.54}$$

**命题 (特征值的 Rayleigh 商界)** @148

对对称正定矩阵 $\boldsymbol{A}$ 及任意向量 $\boldsymbol{e}$，

$$\lambda_{\min}(\boldsymbol{A})\boldsymbol{e}^{\mathrm{T}}\boldsymbol{e}\leqslant\boldsymbol{e}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{e}\leqslant\lambda_{\max}(\boldsymbol{A})\boldsymbol{e}^{\mathrm{T}}\boldsymbol{e}.\tag{3.1.56}$$

**命题 (特征值法误差估计)** @148

误差方程写成 $\boldsymbol{A}\boldsymbol{e}+\boldsymbol{e}=\boldsymbol{R}$，左乘 $\boldsymbol{e}^{\mathrm{T}}$ 得

$$\|\boldsymbol{e}\|_{\ell^2}\leqslant\frac1{\lambda_{\min}(\boldsymbol{A})+1}\|\boldsymbol{R}\|_{\ell^2}.\tag{3.1.58}$$

**注 (误差度量)** @148

理论上误差与截断误差同阶；数值上应考察 $h^{1/2}\|\boldsymbol{e}\|_{\ell^2}=O(h^2)$ 或相对误差，其中 $h^{1/2}$ 与 $L^2$ 范数同阶。

**引理 3.1.12 (离散极值原理)** @148

若 $f_i\geqslant0$ 且内部至少有一点 $f_i>0$，则

$$-\delta_x^2u_i=f_i,\quad 1\leqslant i\leqslant N-1,\tag{3.1.60}$$

在 $u_0=u_N=0$ 下的解满足 $u_i>0$（$i=1,\cdots,N-1$），最小值只在端点达到。

**注 3.1.13 (带零阶项的情形)** @149

对

$$-\delta_x^2u_i+u_i=f_i,\quad 1\leqslant i\leqslant N-1,\tag{3.1.62}$$

若 $f_i\geqslant0$ 且内部至少一点严格为正，则解不可能在内部达到负的最小值。

**推论 3.1.14 (逆矩阵非负性)** @149

矩阵 $\boldsymbol{A}=h^{-2}\mathrm{tridiag}(-1,2,-1)$ 的逆非负：$(\boldsymbol{A}^{-1})_{ij}\geqslant0$。

**注 3.1.15 (逆矩阵的显式表示)** @149

对 $N\times N$ 三对角矩阵 $\boldsymbol{A}=\mathrm{tridiag}(-1,2,-1)$，

$$A_{i,j}^{-1}=\begin{cases}i\left(1-\dfrac{j}{N+1}\right),&i\leqslant j,\\ j\left(1-\dfrac{i}{N+1}\right),&i>j.\end{cases}$$

**引理 3.1.16 (离散比较原理)** @149

设 $u_i,v_i$ 在内部节点满足

$$|\delta_x^2v_i|\leqslant-\delta_x^2u_i,\tag{3.1.63}$$

且 $|v_0|\leqslant u_0$、$|v_N|\leqslant u_N$，则 $|v_i|\leqslant u_i$（$1\leqslant i\leqslant N-1$）。

**例 3.1.17 (最大模误差估计)** @150

设 $e_0=e_N=0$ 且

$$-\delta_x^2e_i=R_i,\quad 1\leqslant i\leqslant N-1.\tag{3.1.66}$$

若 $|u^{(4)}|\leqslant M_4$，试证

$$\|\boldsymbol{e}\|_{\ell^\infty}\leqslant\frac{\|\boldsymbol{R}\|_{\ell^\infty}}8\leqslant\frac{M_4}{96}h^2.$$

#### 3.1.6 特征值问题 @151

**例 3.1.18 (连续特征值问题)** @151

求 $u\not\equiv0$ 及 $\lambda$ 使 $-u''=\lambda u$（$x\in(0,1)$），$u(0)=u(1)=0$；并讨论 $u'(0)=u'(1)=0$、周期边界条件及无边界约束时的特征值与特征向量。

**注 (特征值问题的基本结论)** @151

对 Dirichlet 边界，$\lambda_k=k^2\pi^2$，$u^{(k)}=\sin k\pi x$；Neumann 时 $u^{(k)}=\cos k\pi x$（含 $\lambda_0=0$）；周期时 $u^{(k)}=\mathrm{e}^{\mathrm{i}k\pi x}$；无边界约束时任意 $\mathrm{e}^{ax}$ 对应 $\lambda=-a^2$。

**注 (特征向量归一化)** @152

按 $L^2$ 范数归一化后 $u^{(k)}=\sqrt2\sin k\pi x$，且

$$(u^{(i)},u^{(j)})=0,\quad i\neq j.\tag{3.1.70}$$

**例 3.1.19 (离散特征值)** @152

以三点格式离散 $-u''=\lambda u$ 得

$$-\frac{u_{i+1}-2u_i+u_{i-1}}{h^2}=\lambda_hu_i,\quad i=1,\cdots,N-1.\tag{3.1.71}$$

试求 $\boldsymbol{L}_h\boldsymbol{u}_h=\lambda_h\boldsymbol{u}_h$ 的特征值与特征向量。

**注 (离散特征值的结果)** @152

特征值为 $\lambda_{h,k}=\frac4{h^2}\sin^2\frac{k\pi h}{2}$，特征向量为 $\boldsymbol{u}_{h,k}=\sqrt{2/N}(\sin k\pi x_1,\cdots,\sin k\pi x_{N-1})^{\mathrm{T}}$（$k=1,\cdots,N-1$）。

**注 (三对角对称矩阵)** @153

称对角元常数、对称三对角的矩阵为 TST 矩阵：

$$\boldsymbol{S}=\begin{pmatrix}\alpha&\beta&&\\\beta&\ddots&\ddots&\\&\ddots&\ddots&\beta\\&&\beta&\alpha\end{pmatrix}_{(N-1)\times(N-1)}.\tag{3.1.76}$$

**引理 3.1.20 (对称三对角矩阵的特征值)** @153

若 $\boldsymbol{S}$ 如 (3.1.76)，则其特征值为

$$\lambda_k=\alpha+2\beta\cos k\pi h,\quad k=1,\cdots,N-1,$$

特征向量为 $\boldsymbol{q}^{(k)}=\sqrt{2/N}(\sin k\pi x_1,\cdots,\sin k\pi x_{N-1})^{\mathrm{T}}$，其中 $h=1/N$、$x_i=i/N$。

**命题 (离散特征值的渐近性质与条件数)** @154

$\lambda_{h,1}=\pi^2-\frac{\pi^4h^2}{12}+O(h^4)$，$\lambda_{h,N-1}=\frac4{h^2}-\pi^2+O(h^2)$，故 $\operatorname{cond}(\boldsymbol{A})=\lambda_{h,N-1}/\lambda_{h,1}\approx4/(\pi^2h^2)$；$h\to0$ 时矩阵趋于病态。

#### 习题（p136–151）

**习题 3.1.2-1 (负系数极值原理反例)** @136

说明极值原理中的 $c(x)$ 为负时，极值原理可能不成立。考虑一维 Helmholtz 方程，找 $u$ 满足

$$\frac{\mathrm{d}^2u}{\mathrm{d}x^2}+k^2u=1,\qquad u(0)=u(1)=0.\tag{3.1.20}$$

**习题 3.1.2-2 (解的比较)** @136

设 $u(x)$ 满足 $-u''=f(x)$，$v(x)$ 满足 $-u''+c(x)u(x)=f(x)$。假设 $u(x)$ 和 $v(x)$ 在端点 $x=0$ 和 $x=1$ 都为 $0$，且 $c(x)$ 和 $f(x)$ 都非负。证明 $u(x)\geqslant v(x)$。

**习题 3.1.2-3 (格林函数积分表示)** @136

设 $u(0)=u(1)=0$ 且满足 $-\frac{\mathrm{d}^2u}{\mathrm{d}x^2}=f(x)$。利用 Green 函数表达式 (3.1.19)，证明

$$u(x)=\int_0^1 G(x;x_0)f(x_0)\,\mathrm{d}x_0.$$

**习题 3.1.3-1 (三点格式误差与网格)** @143

对方程 (3.1.3)，取不同的系数，用三点差分格式来实现图 3.1，并分析误差与网格的关系。

**习题 3.1.3-2 (中心差分与数值行为)** @143

重复计算得到图 3.3，并思考如果导数依然用中心差分格式，其两阶精度是否还存在？并对不同 $a$ 观察数值解的行为。

**习题 3.1.3-3 (混合边界条件精确解)** @143

对方程 (3.1.3)，如果边界条件改为 $u(0)=0$、$\frac{\mathrm{d}u}{\mathrm{d}x}(1)+u(1)=0$，求其精确解；并用三点差分格式离散求解，同时分析差分格式的精度。

**习题 3.1.5-1 (分片常数系数问题)** @150

假设 $u(x)$ 在区间 $x\in(0,1)$ 满足

$$\frac{\mathrm{d}}{\mathrm{d}x}\left(a(x)\frac{\mathrm{d}u}{\mathrm{d}x}\right)=1,$$

且在端点 $u(0)=u(1)=0$，这里 $a(x)$ 为分片常数：

$$a(x)=\begin{cases}1,&x\in(0,\frac12),\\2,&x\in(\frac12,1).\end{cases}$$

如果 $u(x)$ 函数值和 $a(x)\frac{\mathrm{d}u}{\mathrm{d}x}$ 在点 $x=\frac12$ 连续，则证明

$$u(x)=\begin{cases}\frac12x^2-\frac5{12}x,&x\in(0,\frac12),\\\frac14x^2-\frac5{24}x-\frac1{24},&x\in(\frac12,1).\end{cases}$$

并请用三点差分格式求解这个问题：考虑 $h=2^{-n}$ 和 $h=3^{-n}$ 的情况，说明差分格式误差和网格的关系。

**习题 3.1.5-2 (离散不等式与收敛性)** @151

证明不等式 (3.1.54)，并用它来证明当 $c(x)=0$ 时，下述方程三点差分格式的收敛性：

$$-\frac{\mathrm{d}^2u}{\mathrm{d}x^2}=f(x),\qquad u(0)=u(1)=0,\tag{3.1.68}$$

且三点差分格式函数值和导数值都是两阶收敛的。

**习题 3.1.5-3 (变系数极值原理)** @151

证明当 $a(x)\geqslant\alpha>0$ 不是常数时，对应问题

$$-\frac{\mathrm{d}}{\mathrm{d}x}\left(a(x)\frac{\mathrm{d}u}{\mathrm{d}x}\right)=f,\tag{3.1.69}$$

三点差分格式的极值原理仍然成立，并给出三点差分格式的最大模误差估计。

### 3.2 高维情况（p155–164）

**定义 (高维椭圆型方程)** @155

高维椭圆型方程可写为

$$-\nabla\cdot(a(x)\nabla u)+\boldsymbol{b}(x)\cdot\nabla u+cu=f,\quad x\in\Omega,\tag{3.2.1}$$

其中 $a(x)\geqslant a_0>0$，也可为满足一致椭圆条件的矩阵 $\boldsymbol{A}(x)$。

**定义 (Dirichlet 与 Neumann 边界条件)** @156

设 $\boldsymbol{n}$ 为 $\Omega$ 的单位外法向量，$\frac{\partial u}{\partial n}=\nabla u\cdot\boldsymbol{n}$。边界条件可为

$$u(x)=g(x),\quad x\in\Gamma_D,\tag{3.2.2}$$

$$\frac{\partial u}{\partial n}=g(x),\quad x\in\Gamma_N.\tag{3.2.3}$$

**定义 (Robin 边界条件与混合边界)** @156

$$\frac{\partial u}{\partial n}+\alpha u=g(x),\quad x\in\Gamma_R,\quad \alpha>0.\tag{3.2.4}$$

其中 $\partial\Omega=\Gamma_D\cup\Gamma_N\cup\Gamma_R$，各子集可为空；同时有两种边界条件时称混合边界条件。

**注 3.2.1 (Neumann 边界条件)** @156

对 $-\Delta u=f$ 配 Neumann 条件，解不唯一（可加常数），需补充定解条件；解存在还须满足

$$\int_\Omega f(x)\,\mathrm{d}x+\int_{\partial\Omega}g(s)\,\mathrm{d}s=0.$$

**定义 (Poisson 方程与 Laplace 方程)** @156

取 $a=1$、$\boldsymbol{b}=0$、$c=0$ 得

$$-\Delta u=f,\quad x\in\Omega.\tag{3.2.5}$$

此即 Poisson 方程；若 $f=0$ 则称 Laplace 方程，其解为调和函数。

**构造 (五点差分格式)** @156

设 $\Omega=[0,1]^2$，$x,y$ 方向均 $N$ 等分，$h=1/N$，节点 $(x_i,y_j)=(ih,jh)$。分别在两方向用三点差分，得

$$\Delta_hu_{i,j}=\frac1{h^2}(u_{i+1,j}+u_{i-1,j}+u_{i,j+1}+u_{i,j-1}-4u_{i,j}).\tag{3.2.6}$$

**命题 (五点格式截断误差)** @157

$$R_{i,j}=\Delta u(x_i,y_j)-\Delta_hu_{i,j}=-\frac{h^2}{12}\left(\frac{\partial^4u}{\partial x^4}+\frac{\partial^4u}{\partial y^4}\right)_{i,j}+O(h^4).\tag{3.2.7}$$

**构造 (五点差分方程与离散算子)** @157

在内部节点建立

$$-\Delta_hu_{i,j}=f_{i,j},\tag{3.2.8}$$

引入内部值向量 $\boldsymbol{u}_h$ 后写成

$$-\boldsymbol{\Delta}_h\boldsymbol{u}_h=\boldsymbol{f}_h.\tag{3.2.9}$$

**注 (一般椭圆方程的离散表示)** @157

对 $Lu=f$，相应有离散算子方程与矩阵表示

$$L_hu_h=f_h,\tag{3.2.10}$$

$$\boldsymbol{L}_h\boldsymbol{u}_h=\boldsymbol{f}_h,\tag{3.2.11}$$

其中均已包含边界条件。

**构造 (口字差分格式)** @157

$$\Delta_h^{(*)}u=\frac1{2h^2}(u_{i-1,j+1}+u_{i+1,j-1}+u_{i-1,j-1}+u_{i+1,j+1}-4u_{i,j}),\tag{3.2.12}$$

其截断误差为 $-\frac{h^2}{12}(\partial_x^4u+6\partial_x^2\partial_y^2u+\partial_y^4u)_{i,j}+O(h^4)$。

**构造 (九点格式)** @157

田字九点格式为

$$\Delta_h^{(**)}u=\frac1{6h^2}\bigl(u_{i+1,j+1}+u_{i+1,j-1}+u_{i-1,j+1}+u_{i-1,j-1}+4(u_{i+1,j}+u_{i-1,j}+u_{i,j+1}+u_{i,j-1})-20u_{i,j}\bigr).\tag{3.2.13}$$

它可写成 $\Delta_h^{(**)}=\frac23\Delta_h+\frac13\Delta_h^{(*)}$，截断误差为 $O(h^2)$ 主项加 $O(h^6)$ 高阶项。

**构造 (三维七点格式)** @158

$$\Delta_hu=\frac1{h^2}(u_{i+1,j,k}+u_{i-1,j,k}+u_{i,j+1,k}+u_{i,j-1,k}+u_{i,j,k+1}+u_{i,j,k-1}-6u_{i,j,k}).$$

**构造 (四阶九点紧致格式)** @158

对 Poisson 方程，可用九点格式并修改右端构造四阶格式：

$$-\Delta_h^{(**)}u_{i,j}=f_{i,j}+\frac{h^2}{12}(\Delta_hf)_{i,j}.\tag{3.2.14}$$

**构造 (五点格式的矩阵方程)** @158

令 $\boldsymbol{U}=(u_{i,j})$、$\boldsymbol{F}=(f_{i,j})$，则五点格式等价于

$$\boldsymbol{A}_y\boldsymbol{U}+\boldsymbol{U}\boldsymbol{A}_x=\boldsymbol{F},\tag{3.2.15}$$

其中 $\boldsymbol{A}_x,\boldsymbol{A}_y=h^{-2}\mathrm{tridiag}(-1,2,-1)$。

**命题 (Kronecker 和表示)** @158

按 $x$ 方向优先排列 $\boldsymbol{u}=(u_{11},\cdots,u_{n1},u_{12},\cdots,u_{nn})^{\mathrm{T}}$，则

$$-\boldsymbol{\Delta}_h=\boldsymbol{A}_x\otimes\boldsymbol{I}_y+\boldsymbol{I}_x\otimes\boldsymbol{A}_y,\tag{3.2.16}$$

其中 $(\boldsymbol{A}\otimes\boldsymbol{B})=(a_{ij}\boldsymbol{B})$。

**注 (节点编号与矩阵结构)** @159

按先列后行编号或红黑排序会得到不同矩阵形式。五点格式矩阵对称正定、稀疏、块三对角、带宽 $O(n)$ 且不可约。

**命题 (离散矩阵的对角占优性)** @159

五点差分离散矩阵 $\boldsymbol{L}_h$ 对角元为正、非对角元非正，且弱对角占优：

$$a_{ii}-\sum_{j\neq i}|a_{ij}|\geqslant0,\tag{3.2.17}$$

并在某些行严格对角占优。

**定理 3.2.2 (离散极值原理)** @160

若 $L_h$ 的矩阵对角元为正、非对角元非正且对角占优，$u_h$ 不为常数；若内部节点 $L_hu_{h,i}\leqslant0$（或 $\geqslant0$），则 $u_h$ 不可能在内部取到正的最大值（或负的最小值）。

**注 3.2.3 (M-阵)** @160

若实矩阵 $\boldsymbol{A}$ 不可约对角占优，对角元为正、非对角元非正，则 $\boldsymbol{A}^{-1}$ 的元素全为正。非对角元非正且逆非负的非奇异实矩阵称为 M-阵；五点格式矩阵是 M-阵。

**引理 3.2.4 (比较定理)** @160

设 $V_i,v_i$ 为 $\Omega_h$ 上网格函数，$L_h$ 满足极值原理条件，内部节点满足

$$|L_hv_i|\leqslant L_hV_i,\tag{3.2.19}$$

边界节点满足 $|v_i|\leqslant V_i$，则所有节点上

$$|v_i|\leqslant V_i.\tag{3.2.21}$$

特别取 $v_i=0$ 得正解 $V_i\geqslant0$。

**引理 3.2.5 (最大模稳定性估计)** @160

设 $\Omega=[0,1]^2$，$c_h\geqslant0$，$u_h$ 满足

$$-\Delta_hu_h+c_hu_h=f_h,\tag{3.2.22}$$

则

$$|u_h|_{\overline{\Omega}_h}\leqslant|u_h|_{\partial\Omega_h}+C|f|_{\Omega_h}.\tag{3.2.23}$$

**命题 (最大模估计的显式常数)** @161

取 $w=x+y-x^2-y^2$ 及 $w_h$，可证

$$|u_h|_{\overline{\Omega}_h}\leqslant|u_h|_{\partial\Omega_h}+\frac18|f_h|_{\Omega_h}.\tag{3.2.27}$$

**定理 3.2.6 (最大模误差估计)** @161

设 $\Omega=[0,1]^2$，$u\in C^4(\overline\Omega)$ 在边界为零，内部满足

$$-\Delta u+c(x)u=f,\quad c\geqslant0,\tag{3.2.28}$$

$u_h$ 在边界为零且内部满足 $-\Delta_hu_h+c_hu_h=f_h$，则

$$\|u_h-u\|_{\ell^\infty}\leqslant Ch^2.\tag{3.2.30}$$

**注 3.2.7 (不规则边界)** @162

边界不规则时需特殊离散边界，并在误差估计中计入边界离散误差。

**定理 3.2.8 (特征值与特征向量)** @162

对 $\boldsymbol{L}_h=-\boldsymbol{\Delta}_h$，$n$ 等分网格，$h=1/n$，特征值为

$$\lambda_{j,k}=\frac4{h^2}\sin^2\frac{j\pi}{2n}+\frac4{h^2}\sin^2\frac{k\pi}{2n},\quad j,k=1,\cdots,n-1,$$

对应特征向量为 $\boldsymbol{u}^{(j,k)}_{m,\ell}=\frac2n\sin\frac{mj\pi}{n}\sin\frac{\ell k\pi}{n}$（$1\leqslant m,\ell\leqslant n-1$）。

**注 (块 TST 结构)** @162

$\boldsymbol{L}_h$ 可写成块三对角对称 Toeplitz 矩阵

$$\boldsymbol{L}_h=\begin{pmatrix}\boldsymbol{S}&\boldsymbol{T}&&\\\boldsymbol{T}&\ddots&\ddots&\\&\ddots&\ddots&\boldsymbol{T}\\&&\boldsymbol{T}&\boldsymbol{S}\end{pmatrix},\quad \boldsymbol{S}=\mathrm{tridiag}(-h^{-2},4h^{-2},-h^{-2}),\quad \boldsymbol{T}=-h^{-2}\boldsymbol{I}.$$

**命题 (Kronecker 积的特征分解)** @163

若 $\boldsymbol{A},\boldsymbol{B}$ 有特征分解，则

$$\boldsymbol{A}\otimes\boldsymbol{B}=(\boldsymbol{Q}_A\otimes\boldsymbol{Q}_B)(\boldsymbol{\Lambda}_A\otimes\boldsymbol{\Lambda}_B)(\boldsymbol{Q}_A\otimes\boldsymbol{Q}_B)^{\mathrm{T}}.\tag{3.2.34}$$

于是 $\boldsymbol{L}_h$ 的特征向量为 $\boldsymbol{Q}_x\otimes\boldsymbol{Q}_y$，特征值为

$$\boldsymbol{\Lambda}(\boldsymbol{L}_h)=\boldsymbol{\Lambda}(\boldsymbol{A}_x)\otimes\boldsymbol{I}_y+\boldsymbol{I}_x\otimes\boldsymbol{\Lambda}(\boldsymbol{A}_y).\tag{3.2.36}$$

**命题 (矩阵函数的特征值)** @163

设 $\boldsymbol{A}$ 为 $M\times M$ 对称矩阵，$f_{ij}$ 为多项式或有理函数且 $f_{ij}=f_{ji}$，定义

$$\boldsymbol{F}(x)=\begin{pmatrix}f_{11}(x)&\cdots&f_{1N}(x)\\\vdots&&\vdots\\f_{N1}(x)&\cdots&f_{NN}(x)\end{pmatrix},\tag{3.2.37}$$

则 $\boldsymbol{F}(\boldsymbol{A})$ 的特征值为 $\boldsymbol{F}(\boldsymbol{\lambda}(\boldsymbol{A}))$ 的特征值全体。

**注 (最小特征值)** @163

$$\lambda_{\min}(\boldsymbol{L}_h)=\lambda_{1,1}=\frac8{h^2}\sin^2\frac{\pi}{2n},\qquad 2\pi^2\left(1-\frac{\pi^2h^2}{12}\right)\leqslant\lambda_{\min}\leqslant2\pi^2.\tag{3.2.38}$$

故 $\boldsymbol{v}_h^{\mathrm{T}}\boldsymbol{L}_h\boldsymbol{v}_h\geqslant\lambda_{\min}\boldsymbol{v}_h^{\mathrm{T}}\boldsymbol{v}_h$。

**定理 3.2.9 ($\ell^2$ 范数误差估计)** @164

设 $\Omega=[0,1]^2$，$u\in C^4(\overline\Omega)$ 在边界为零，内部满足

$$-\Delta u+c(x)u=f,\quad c\geqslant0,\tag{3.2.40}$$

$u_h$ 为对应五点格式解，则

$$\frac{\|u_h-u\|_{\ell^2}}{\|u\|_{\ell^2}}\leqslant Ch^2.\tag{3.2.42}$$

**注 (一般椭圆方程的 $\ell^2$ 估计)** @164

一般椭圆方程也可在有限元或有限体积框架下得到相应的 $\ell^2$ 或 $L^2$ 误差估计。

#### 习题（p164–165）

**习题 3.2-1 (五点格式矩阵性质)** @164

在区域 $\Omega=[0,1]^2$ 用五点差分格式求解如下问题

$$-\Delta u+u=f,\qquad u|_{\partial\Omega}=1.$$

设 $\boldsymbol{A}$ 为对应 $-\Delta$ 算子的离散矩阵，说明：

（1）观察矩阵 $\boldsymbol{A}+\boldsymbol{I}$ 性质；

（2）格式是否两阶收敛？

（3）求矩阵 $\boldsymbol{A}$ 的特征值、特征向量。

**习题 3.2-2 (二维特征值与特征向量)** @164

在二维问题的特征值分析中，如果 $\boldsymbol{T}=(-h_y^{-2})\boldsymbol{I}$，且 $d=2h_x^{-2}+2h_y^{-2}$，$b=-h_x^{-1}$，那么 $\boldsymbol{A}$ 的特征值 $\lambda_{j,k}$（$j=1,\cdots,n_x-1$，$k=1,\cdots,n_y-1$）是：

$$\lambda_{j,k}=\frac4{h_x^2}\sin^2\left(\frac{j\pi}{2n_x}\right)+\frac4{h_y^2}\sin^2\left(\frac{k\pi}{2n_y}\right),$$

对应的特征向量是

$$u_{m,\ell}^{(j,k)}=\frac2{\sqrt{n_xn_y}}\sin\left(\frac{mj\pi}{n_x}\right)\sin\left(\frac{\ell k\pi}{n_y}\right).$$

**习题 3.2-3 (矩阵函数的特征分解)** @165

设 $\boldsymbol{F}(x)$ 如 (3.2.37) 式定义，对于对称矩阵 $\boldsymbol{A}$，给出 $\boldsymbol{F}(\boldsymbol{A})$ 的特征值和特征向量表示。

### 3.3 求解器（p165–186）

**注 (内存需求)** @165

Poisson 方程离散后归结为

$$\boldsymbol{L}_h\boldsymbol{u}_h=\boldsymbol{f}_h.\tag{3.3.1}$$

三维 $256^3$ 网格有 $N=2^{24}$ 个未知量，双精度存储约 $128$ MB，而矩阵为 $2^{24}\times2^{24}$，存储和求解均困难。

**命题 (求解算法复杂度)** @165

常用算法及其计算量为：直接 Gauss 消去或 Cholesky 分解 $O(N^3)$；Jacobi、Gauss-Seidel 迭代 $O(N^2)$；利用带状或稀疏性 $O(N^{3/2})$；FFT $O(N\log N)$；多重网格 $O(N)$。

**注 (计算量对比)** @165

每秒 $2^{30}$ 次运算时，$O(N^3)$ 算法 1 秒可解 $8^3$ 三维或 $32^2$ 二维问题；$O(N^2)$ 可解 $32^3$ 或 $180^2$；$O(N)$ 可解 $1024^3$ 或 $32768^2$。只有 $O(N)$ 或 $O(N\log N)$ 才真正适合三维问题。

**注 (稀疏求解与多重网格)** @165

MATLAB 中 `sparse` 后求解约 $O(N^{3/2})$；多重网格理论最优，但常数与实现优化影响大，不能断言总快于 FFT。

#### 3.3.1 迭代方法 @166

**构造 (定常迭代格式)** @166

对

$$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}\tag{3.3.2}$$

作分裂 $\boldsymbol{A}=\boldsymbol{P}+\boldsymbol{M}$，$\boldsymbol{P}$ 可逆，令 $\boldsymbol{R}=\boldsymbol{I}-\boldsymbol{P}^{-1}\boldsymbol{A}$，得不动点迭代

$$\boldsymbol{x}_{k+1}=\boldsymbol{x}_k+\boldsymbol{P}^{-1}(\boldsymbol{b}-\boldsymbol{A}\boldsymbol{x}_k).\tag{3.3.6}$$

**命题 (迭代收敛条件)** @166

误差满足 $\boldsymbol{e}_{k+1}=\boldsymbol{R}\boldsymbol{e}_k$，迭代收敛当且仅当

$$\lim_{k\to\infty}\boldsymbol{R}^k=0\iff\rho(\boldsymbol{R})<1\iff\rho(\boldsymbol{P}^{-1}\boldsymbol{A})<2.\tag{3.3.9}$$

**构造 (松弛迭代)** @166

引入松弛参数，取 $0<\omega<2/\rho(\boldsymbol{P}^{-1}\boldsymbol{A})$，则

$$\boldsymbol{x}_{k+1}=\boldsymbol{x}_k+\omega\boldsymbol{P}^{-1}(\boldsymbol{b}-\boldsymbol{A}\boldsymbol{x}_k).\tag{3.3.11}$$

**注 3.3.1 (预条件子)** @167

$\boldsymbol{P}$ 称为预条件子，常用不完全 LU 或 Cholesky 分解构造；多重网格也是一种预处理。选定 $\boldsymbol{P}$ 后常以 CG 等 Krylov 方法作外迭代。

**构造 (Jacobi 迭代)** @167

取 $\boldsymbol{P}=\boldsymbol{D}$（$\boldsymbol{A}$ 的对角阵），得

$$\boldsymbol{x}_{k+1}=\boldsymbol{x}_k+\omega\boldsymbol{D}^{-1}(\boldsymbol{b}-\boldsymbol{A}\boldsymbol{x}_k).\tag{3.3.12}$$

**构造 (五点格式的 Jacobi 迭代)** @167

对

$$-\frac{u_{i+1,j}+u_{i-1,j}+u_{i,j+1}+u_{i,j-1}-4u_{i,j}}{h^2}=f_{i,j},\tag{3.3.13}$$

取 $\omega=1$ 得

$$u_{i,j}^{k+1}=\frac{h^2}{4}f_{i,j}+\frac{u_{i+1,j}^k+u_{i-1,j}^k+u_{i,j+1}^k+u_{i,j-1}^k}{4}.\tag{3.3.14}$$

每步只涉及最近邻，计算量 $O(N)$，易于并行。

**构造 (Gauss-Seidel 与超松弛迭代)** @168

在 $\boldsymbol{P}$ 中加入 $\boldsymbol{A}$ 的下三角部分得 Gauss-Seidel 迭代（$\omega=1$）；取适当 $\omega>1$ 得超松弛（SOR）迭代。对 Poisson 方程 GS 比 Jacobi 快，但并行较难。

**构造 (红黑交替更新)** @168

将节点染成红黑两色，红点由相邻黑点更新，再用更新后的红点更新黑点：

$$u_{i,j,R}^{k+1}=\frac{h^2}{4}f_{i,j,R}+\frac{u_{i+1,j,B}^k+u_{i-1,j,B}^k+u_{i,j+1,B}^k+u_{i,j-1,B}^k}{4},\tag{3.3.15}$$

$$u_{i,j,B}^{k+1}=\frac{h^2}{4}f_{i,j,B}+\frac{u_{i+1,j,R}^{k+1}+u_{i-1,j,R}^{k+1}+u_{i,j+1,R}^{k+1}+u_{i,j-1,R}^{k+1}}{4}.\tag{3.3.16}$$

**构造 (红黑块形式)** @168

按红黑排序后

$$\boldsymbol{A}=\begin{pmatrix}\boldsymbol{A}_{RR}&\boldsymbol{A}_{RB}\\\boldsymbol{A}_{BR}&\boldsymbol{A}_{BB}\end{pmatrix},\tag{3.3.17}$$

其中 $\boldsymbol{A}_{RR},\boldsymbol{A}_{BB}$ 为对角阵，对角元为 $4$，更新即块 Gauss-Seidel：

$$\boldsymbol{u}_R^{k+1}=\boldsymbol{A}_{RR}^{-1}\boldsymbol{f}_R-\boldsymbol{A}_{RR}^{-1}\boldsymbol{A}_{RB}\boldsymbol{u}_B^k,\quad \boldsymbol{u}_B^{k+1}=\boldsymbol{A}_{BB}^{-1}\boldsymbol{f}_B-\boldsymbol{A}_{BB}^{-1}\boldsymbol{A}_{BR}\boldsymbol{u}_R^{k+1}.\tag{3.3.18}$$

**命题 (五点矩阵的特征值)** @168

矩形区域五点格式矩阵可分解为

$$\boldsymbol{A}=\boldsymbol{Q}\boldsymbol{\Lambda}\boldsymbol{Q}^{\mathrm{T}},\tag{3.3.20}$$

其特征值为 $\lambda_{j,\ell}=\frac4{h^2}(\sin^2\frac{j\pi}{2n}+\sin^2\frac{\ell\pi}{2n})$，最大、最小特征值分别为 $\lambda_{\max}=\frac8{h^2}\cos^2\frac{\pi}{2n}$、$\lambda_{\min}=\frac8{h^2}\sin^2\frac{\pi}{2n}\approx2\pi^2$。

**命题 (Jacobi 误差的对角化)** @168

因 $\boldsymbol{D}=4h^{-2}\boldsymbol{I}$，误差方程

$$\boldsymbol{e}_{k+1}=(\boldsymbol{I}-\omega\boldsymbol{D}^{-1}\boldsymbol{A})\boldsymbol{e}_k\tag{3.3.21}$$

可化为

$$\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{e}_{k+1}=\left(\boldsymbol{I}-\omega\frac{h^2}{4}\boldsymbol{\Lambda}\right)\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{e}_k.\tag{3.3.22}$$

**注 (高频与低频分量)** @169

特征向量 $\boldsymbol{q}_{j,\ell}=\frac2n\sin j\pi x\sin\ell\pi y$；$j,\ell$ 小则光滑，称低频分量，大则振荡剧烈，称高频分量。若 $\boldsymbol{e}_0=\boldsymbol{q}_{j,\ell}$，则

$$\boldsymbol{e}_{k+1}=\left(1-\omega\left(\sin^2\frac{j\pi}{2n}+\sin^2\frac{\ell\pi}{2n}\right)\right)^{k+1}\boldsymbol{q}_{j,\ell}.\tag{3.3.23}$$

取 $\omega=2/3$ 时高频分量每步至少衰减到 $1/3$。

**命题 (最低频衰减因子)** @170

对最光滑分量 $j=\ell=1$，

$$1-\omega\frac{h^2}{4}\lambda_{1,1}=1-2\omega\sin^2\frac{\pi}{2n}\approx1-\frac{\omega\pi^2}{2n^2}.\tag{3.3.25}$$

$h\to0$ 时该因子趋于 $1$。

**命题 (误差的谱展开)** @170

任意初始误差可展开为

$$\boldsymbol{e}_0=\sum_{1\leqslant j,\ell\leqslant n-1}c_{j,\ell}\boldsymbol{q}_{j,\ell},\tag{3.3.26}$$

$k$ 步后

$$\boldsymbol{e}_k=\sum_{1\leqslant j,\ell\leqslant n-1}\left(1-\omega\frac{h^2}{4}\lambda_{j,\ell}\right)^kc_{j,\ell}\boldsymbol{q}_{j,\ell}.\tag{3.3.27}$$

**推论 (误差衰减估计)** @170

$$\|\boldsymbol{e}_k\|\leqslant\left(1-\omega\frac{h^2}{4}\lambda_{1,1}\right)^k\|\boldsymbol{e}_0\|.\tag{3.3.28}$$

随 $k$ 增大误差越来越光滑，最终由最光滑分量决定衰减速度。

**注 (细网格上的慢收敛)** @171

$N_x=10,20,40$ 时相邻误差比约为 $0.9671,0.9918,0.9979$；$N_x=80,\omega=2/3$ 迭代 1000 步后解仍很光滑，趋零极慢。细网格上 Jacobi 收敛很慢，预处理十分必要。

#### 3.3.2 多重网格 @171

**注 (两重网格的思想)** @172

细网格上光滑的函数在粗网格上变粗糙。先在细网格迭代几步消去高频，再把残量投影到粗网格解误差方程：

$$\boldsymbol{A}_h\boldsymbol{u}_h=\boldsymbol{f}_h,\qquad \boldsymbol{r}_{2h}=\boldsymbol{I}_h^{2h}(\boldsymbol{b}_h-\boldsymbol{A}\boldsymbol{v}_h),\qquad \boldsymbol{A}_{2h}\boldsymbol{e}_{2h}=\boldsymbol{r}_{2h},\tag{3.3.30}$$

插值修正 $\boldsymbol{v}_h\leftarrow\boldsymbol{v}_h+\boldsymbol{I}_{2h}^h\boldsymbol{e}_{2h}$ 后再迭代几次。

**算法 (两重网格)** @173

给定 $\boldsymbol{v}_h$，计算 $\boldsymbol{v}_h\leftarrow MG_2(\boldsymbol{v}_h,\boldsymbol{f}_h)$：

1. 前光滑：对 $\boldsymbol{A}_h\boldsymbol{u}_h=\boldsymbol{f}_h$ 作 $m$ 次 Jacobi 迭代；2. 投影：$\boldsymbol{r}_h=\boldsymbol{f}_h-\boldsymbol{A}_h\boldsymbol{v}_h$，$\boldsymbol{r}_{2h}=\boldsymbol{I}_h^{2h}\boldsymbol{r}_h$；3. 粗网格求解：解 $\boldsymbol{A}_{2h}\boldsymbol{e}_{2h}=\boldsymbol{r}_{2h}$；4. 插值：$\boldsymbol{e}_h=\boldsymbol{I}_{2h}^h\boldsymbol{e}_{2h}$，$\boldsymbol{v}_h\leftarrow\boldsymbol{v}_h+\boldsymbol{e}_h$；5. 后光滑：再作 $m$ 次 Jacobi 迭代。

**构造 (一维插值算子)** @173

粗细网格共有节点上值不变，新节点取相邻粗网格值的平均：

$$v_{2j}^h=v_j^{2h},\tag{3.3.31}$$

$$v_{2j+1}^h=\frac12(v_j^{2h}+v_{j+1}^{2h}).\tag{3.3.32}$$

**构造 (二维双线性插值)** @174

共有节点上 $v_{2i,2j}^h=v_{ij}^{2h}$；新节点取平均：

$$v_{2i+1,2j}^h=\frac12(v_{ij}^{2h}+v_{i+1,j}^{2h}),\quad v_{2i,2j+1}^h=\frac12(v_{ij}^{2h}+v_{i,j+1}^{2h}),\tag{3.3.34}$$

$$v_{2i+1,2j+1}^h=\frac14(v_{ij}^{2h}+v_{i+1,j}^{2h}+v_{i,j+1}^{2h}+v_{i+1,j+1}^{2h}).\tag{3.3.35}$$

**构造 (限制算子)** @174

一维加权限制为

$$v_j^{2h}=\frac14(v_{2j-1}^h+2v_{2j}^h+v_{2j+1}^h),\tag{3.3.36}$$

二维可取九点加权平均

$$v_{ij}^{2h}=\frac1{16}\sum_{\substack{\varepsilon,\delta=\pm1}}v_{2i+\varepsilon,2j+\delta}^h+\frac18\sum_{\substack{\varepsilon=\pm1\\ \delta=0\text{或}\varepsilon=0,\delta=\pm1}}v_{2i+\varepsilon,2j+\delta}^h+\frac14v_{2i,2j}^h.\tag{3.3.37}$$

**算法 (多重网格 V-cycle)** @174

给定 $\boldsymbol{v}_h$，计算 $\boldsymbol{v}_h\leftarrow MG(\boldsymbol{v}_h,\boldsymbol{f}_h)$：前光滑 $m$ 步；投影残量；若已是最粗网格则直接解 $\boldsymbol{A}_H\boldsymbol{e}_H=\boldsymbol{r}_H$，否则以零初值递归调用多重网格；插值修正；后光滑 $m$ 步。

**注 (V-cycle 的线性复杂度)** @175

最细层 $x,y$ 各 $2^L$ 等分，一步多重网格（$m=3$）耗时随 $L$ 增大，$L\ge8$ 后时间与未知量 $N=4^L$ 同步约 4 倍增长，故渐近复杂度为 $O(N)$。一次迭代相对误差约降 $1/3$，需多次执行。

**命题 (多重网格预条件)** @175

多重网格可看作预处理：

$$\boldsymbol{A}\boldsymbol{x}=\boldsymbol{b}\Longrightarrow\boldsymbol{P}_{\mathrm{MG}}^{-1}\boldsymbol{A}\boldsymbol{x}=\boldsymbol{P}_{\mathrm{MG}}^{-1}\boldsymbol{b}.\tag{3.3.38}$$

对椭圆型方程，$\boldsymbol{P}_{\mathrm{MG}}^{-1}\boldsymbol{A}$ 的条件数在 $h\to0$ 时保持有界，故迭代法或 CG 可在不随 $h$ 增多的步数内达到精度。

#### 3.3.3 FFT算法 @175

**注 (FFT 算法框架)** @175

FFT 本质上是直接方法（也可作预处理），适用于矩形或立方体区域。五点格式系统

$$\boldsymbol{L}_h\boldsymbol{u}_h=\boldsymbol{f}_h\tag{3.3.39}$$

可写成矩阵方程

$$\boldsymbol{A}_y\boldsymbol{U}+\boldsymbol{U}\boldsymbol{A}_x=\boldsymbol{F}.\tag{3.3.40}$$

**命题 (矩阵方程的对角化)** @176

由 $\boldsymbol{A}_x,\boldsymbol{A}_y$ 的特征分解，

$$\boldsymbol{Q}_y\boldsymbol{\Lambda}(\boldsymbol{A}_y)\boldsymbol{Q}_y^{\mathrm{T}}\boldsymbol{U}+\boldsymbol{U}\boldsymbol{Q}_x\boldsymbol{\Lambda}(\boldsymbol{A}_x)\boldsymbol{Q}_x^{\mathrm{T}}=\boldsymbol{F}.\tag{3.3.41}$$

**推论 (对角化后的矩阵方程)** @176

令 $\boldsymbol{X}=\boldsymbol{Q}_y^{\mathrm{T}}\boldsymbol{U}\boldsymbol{Q}_x$、$\boldsymbol{G}=\boldsymbol{Q}_y^{\mathrm{T}}\boldsymbol{F}\boldsymbol{Q}_x$，得

$$\boldsymbol{\Lambda}(\boldsymbol{A}_y)\boldsymbol{X}+\boldsymbol{X}\boldsymbol{\Lambda}(\boldsymbol{A}_x)=\boldsymbol{G}.\tag{3.3.42}$$

**推论 (逐元素求解与计算量)** @176

$$X_{ij}=\frac{G_{ij}}{\lambda_i(\boldsymbol{A}_y)+\lambda_j(\boldsymbol{A}_x)},\tag{3.3.43}$$

再由 $\boldsymbol{U}=\boldsymbol{Q}_y\boldsymbol{X}\boldsymbol{Q}_x^{\mathrm{T}}$ 得解。计算量为 $O(N_x^2N_y+N_y^2N_x)$，当 $N_x=N_y=n$、$N=(n-1)^2$ 时为 $O(N^{3/2})$。

**定义 (离散正弦变换矩阵)** @176

令 $\boldsymbol{Q}=\boldsymbol{Q}_x=\boldsymbol{Q}_y$，

$$\boldsymbol{S}=\frac{\sqrt n}{\sqrt2}\boldsymbol{Q}=\bigl(\sin j\pi x_i\bigr)_{i,j=1}^{n-1}.\tag{3.3.44}$$

$\boldsymbol{S}$ 对称，$S_{ij}=\sin ij\pi h$。

**定义 (离散正弦变换)** @176

对 $\boldsymbol{v}=(v_1,\cdots,v_{n-1})^{\mathrm{T}}$，其离散正弦变换（DST）为

$$w_k=\boldsymbol{v}\cdot\boldsymbol{q}_k=\sum_{j=1}^{n-1}v_j\sin k\pi x_j,\quad k=1,\cdots,n-1,\tag{3.3.45}$$

即 $\boldsymbol{w}=\boldsymbol{S}\boldsymbol{v}$。

**命题 (矩阵方程的四次 DST)** @176

$\boldsymbol{G}=\boldsymbol{S}^{\mathrm{T}}\boldsymbol{F}\boldsymbol{S}=(\boldsymbol{S}\boldsymbol{F})\boldsymbol{S}$：先对 $\boldsymbol{F}$ 各列作 DST，再对各行作 DST，最后计算 $\boldsymbol{S}\boldsymbol{X}\boldsymbol{S}^{\mathrm{T}}$，共需 4 次矩阵 DST。

**算法 (单位区域 Poisson 方程：特征分解)** @176

设 $x,y$ 方向均为 $n$ 等分，$1\leqslant k,j\leqslant n-1$：

1. 计算 $h=1/n$，$F_{k,j}=f(kh,jh)$；2. 计算 $S_{k,j}=\sin(kj\pi h)$ 与 $\lambda=(\sin^2(k\pi h/2))$；3. 计算 DST：$\boldsymbol{G}=\boldsymbol{S}\boldsymbol{F}\boldsymbol{S}$；4. 计算 $X_{k,j}=\dfrac{h^4G_{k,j}}{\lambda_k+\lambda_j}$；5. 计算解 $\boldsymbol{U}=\boldsymbol{S}\boldsymbol{X}\boldsymbol{S}$。

**定义 (离散 Fourier 变换)** @177

设 $\boldsymbol{W}_{2n}=(\omega^{(k-1)(j-1)})_{k,j=1}^{2n}$，$\omega=\mathrm{e}^{-\mathrm{i}\pi h}$，则

$$z_k=\sum_{j=1}^{2n}\omega^{(k-1)(j-1)}y_j,\quad k=1,\cdots,2n.\tag{3.3.46}$$

**命题 (DST 与 DFT 的关系)** @177

由 $\sin k\pi x_j=\frac{\mathrm{i}}2(\omega^{kj}-\omega^{kj'})$（$j'=2n-j$）得

$$w_k=\frac{\mathrm{i}}2\left(\sum_{j=1}^{n-1}\omega^{kj}v_j-\sum_{j=n+1}^{2n-1}\omega^{kj}v_{2n-j}\right).\tag{3.3.48}$$

构造 $\boldsymbol{y}=(0,v_1,\cdots,v_{n-1},0,-v_{n-1},\cdots,-v_1)^{\mathrm{T}}$，则 $w_k=\frac{\mathrm{i}}2(\boldsymbol{W}_{2n}\boldsymbol{y})_{k+1}$，故用 FFT 可以 $O(N\log N)$ 计算 DST。

**注 (三种算法的比较)** @178

FFT 比特征分解快得多；多重网格单步不一定占优但复杂度为 $O(N)$，FFT 为 $O(N\log N)$。$N$ 不大时 $C_{\mathrm{MG}}\gg C_{\mathrm{FFT}}$；一般区域和一般有限元网格上 FFT 难实现，多重网格仍有效。

#### 3.3.4 区域分解 @178

**注 (区域分解的思想)** @178

三维 $1000^3$ 网格有约 $10^9$ 个未知量，双精度存储约 8 GB，迭代法至少需 6 个以上同长向量（约 48 GB）。区域分解把大区域分成子区域，求解子问题后通过耦合得到原问题解。Schwarz 于 1870 年提出交替迭代：在 $\Omega=\Omega_1\cup\Omega_2$ 上解

$$Lu=f\ \text{在 }\Omega\text{ 内},\qquad u=0\ \text{在 }\partial\Omega\text{ 上}.\tag{3.3.50}$$

交界面为 $\Gamma_1=\partial\Omega_1\cap\Omega_2$、$\Gamma_2=\partial\Omega_2\cap\Omega_1$。

**算法 (交替 Schwarz 方法)** @179

在 $\Gamma_1$ 上给初值 $u_2^0$，对 $n=1,2,\cdots$：

1. 在 $\Omega_1$ 解 $L_1u_1^n=f_1$，$u_1^n=0$ 于 $\partial\Omega_1\setminus\Gamma_1$，$u_1^n=u_2^{n-1}|_{\Gamma_1}$ 于 $\Gamma_1$；2. 在 $\Omega_2$ 解 $L_2u_2^n=f_2$，$u_2^n=0$ 于 $\partial\Omega_2\setminus\Gamma_2$，$u_2^n=u_1^n|_{\Gamma_2}$ 于 $\Gamma_2$；3. 若两交界面相邻迭代差之和不超过 $\epsilon$，则停机。

**构造 (离散块形式)** @179

将内部节点与边界节点分别编号为 $\boldsymbol{u}_I,\boldsymbol{u}_B$，则

$$\begin{pmatrix}\boldsymbol{A}_{II}&\boldsymbol{A}_{IB}\\\boldsymbol{A}_{BI}&\boldsymbol{A}_{BB}\end{pmatrix}\begin{pmatrix}\boldsymbol{u}_I\\\boldsymbol{u}_B\end{pmatrix}=\begin{pmatrix}\boldsymbol{f}_I\\\boldsymbol{f}_B\end{pmatrix}.\tag{3.3.57}$$

**命题 (子区域离散方程)** @180

边界已知时 $\boldsymbol{A}_{II}\boldsymbol{u}_I=\boldsymbol{f}_I-\boldsymbol{A}_{IB}\boldsymbol{u}_B$。两个子问题离散为

$$\boldsymbol{A}_{\Omega_1}\boldsymbol{u}_{\Omega_1}^n=\boldsymbol{f}_1-\boldsymbol{A}_{\Gamma_1}\boldsymbol{I}_{\Omega_2\to\Gamma_1}\boldsymbol{u}_{\Omega_2}^{n-1},\tag{3.3.59}$$

$$\boldsymbol{A}_{\Omega_2}\boldsymbol{u}_{\Omega_2}^n=\boldsymbol{f}_2-\boldsymbol{A}_{\Gamma_2}\boldsymbol{I}_{\Omega_1\to\Gamma_2}\boldsymbol{u}_{\Omega_1}^n.\tag{3.3.60}$$

**命题 (乘性 Schwarz 的块形式)** @180

上述格式等价于块 Gauss-Seidel 迭代：

$$\begin{pmatrix}\boldsymbol{A}_{\Omega_1}&\boldsymbol{A}_{\Gamma_1}\boldsymbol{I}_{\Omega_2\to\Gamma_1}\\\boldsymbol{A}_{\Gamma_2}\boldsymbol{I}_{\Omega_1\to\Gamma_2}&\boldsymbol{A}_{\Omega_2}\end{pmatrix}\begin{pmatrix}\boldsymbol{u}_{\Omega_1}\\\boldsymbol{u}_{\Omega_2}\end{pmatrix}=\begin{pmatrix}\boldsymbol{f}_1\\\boldsymbol{f}_2\end{pmatrix}.\tag{3.3.61}$$

**注 (加性 Schwarz 的块 Jacobi 形式)** @180

同时给定 $\Gamma_1,\Gamma_2$ 上的初值，两子问题同时用旧值更新：

$$\boldsymbol{A}_{\Omega_1}\boldsymbol{u}_{\Omega_1}^n=\boldsymbol{f}_1-\boldsymbol{A}_{\Gamma_1}\boldsymbol{I}_{\Omega_2\to\Gamma_1}\boldsymbol{u}_{\Omega_2}^{n-1},\quad \boldsymbol{A}_{\Omega_2}\boldsymbol{u}_{\Omega_2}^n=\boldsymbol{f}_2-\boldsymbol{A}_{\Gamma_2}\boldsymbol{I}_{\Omega_1\to\Gamma_2}\boldsymbol{u}_{\Omega_1}^{n-1}.\tag{3.3.63}$$

此即块 Jacobi 迭代。

**例 3.3.2 (一维 Schwarz 迭代)** @180

设 $\Omega=(0,1)$，$u$ 满足 $-u''=1$（$(0,1)$ 内），$u(0)=u(1)=0$。取 $\Omega_1=(0,2/3)$、$\Omega_2=(1/3,1)$，初值 $u_2^0(2/3)=0$，试分别用乘性与加性 Schwarz 交替法求解并讨论收敛性。

**注 (重叠型 Schwarz 的收敛性)** @182

乘性格式化为 $u_2^n(b)=\beta+\alpha u_2^{n-1}(b)$，其中 $\beta=\frac{(1-b)(b-a)}{2(1-a)}$、$\alpha=\frac{(1-b)a}{b(1-a)}$，不动点为精确值 $b(1-b)/2$。当且仅当 $b-a>0$ 时收敛；误差按 $\alpha^n$ 衰减，重叠固定时收敛速度与 $h$ 无关，$b-a=h$ 时每步最多减少 $1-4h$。

**命题 (加性 Schwarz 的迭代格式)** @182

加性格式为

$$\begin{pmatrix}u_1^n(a)\\u_2^n(b)\end{pmatrix}=\begin{pmatrix}0&\frac ab\\\frac{1-b}{1-a}&0\end{pmatrix}\begin{pmatrix}u_1^{n-1}(a)\\u_2^{n-1}(b)\end{pmatrix}+\begin{pmatrix}\frac{a(b-a)}2\\\frac{(1-b)(b-a)}2\end{pmatrix}.\tag{3.3.76}$$

**命题 (加性 Schwarz 的收敛速度)** @182

迭代矩阵特征方程为 $\lambda^2-\alpha=0$，$\alpha<1$ 时收敛，收敛解为 $(a(1-a)/2,\ b(1-b)/2)^{\mathrm{T}}$；每步误差下降 $\sqrt\alpha$ 倍，比乘性（每步 $\alpha$ 倍）慢。

**注 (重叠型区域分解的特性)** @182

重叠越多收敛越快，代价是计算更多未知量；重叠量与 $h$ 无关时几何收敛且速度与 $h$ 无关；重叠 $O(h)$ 时变慢且与 $h$ 有关。这类方法称重叠型区域分解。

**构造 (D-N 方法的基本思想)** @183

非重叠时取 $a=b$，仅连续不够，还需一阶导数连续。高维椭圆方程在交界面 $\Gamma=\bar\Omega_1\cap\bar\Omega_2$ 上要求

$$u_1=u_2,\qquad \frac{\partial u_1}{\partial n_1}+\frac{\partial u_2}{\partial n_2}=0,\quad x\in\Gamma.\tag{3.3.78}$$

先给 $\Gamma$ 上的 $u_2$ 值，解 $\Omega_1$ 的 Dirichlet 问题，再由法向导数连续性解 $\Omega_2$ 的 Neumann 问题，即 Dirichlet-Neumann（D-N）方法。

**例 3.3.3 (一维 D-N 迭代)** @183

设 $\Omega=(0,1)$，$u(0)=u(1)=0$，$-u''=1$。取 $\Omega_1=(0,a)$、$\Omega_2=(a,1)$，初值 $u_2^0(a)=0$，试用 D-N 方法求解并讨论收敛性。

**命题 (D-N 迭代格式与收敛性)** @184

一维 D-N 交替格式化为

$$u_2^n(a)=\frac{1-a}{2}-\frac{1-a}{a}u_2^{n-1}(a).\tag{3.3.84}$$

若收敛，极限为精确值 $a(1-a)/2$；但 $0<a\leqslant\frac12$ 时 $\frac{1-a}{a}\geqslant1$，格式不收敛。

**构造 (D-N 松弛)** @185

将 (3.3.84) 右端记为预估值 $\tilde u_2^n(a)$，取

$$u_2^n(a)=\omega\tilde u_2^n(a)+(1-\omega)u_2^{n-1}(a),\tag{3.3.85}$$

则

$$u_2^n(a)=\frac{(1-a)\omega}{2}+\left(1-\frac{\omega}{a}\right)u_2^{n-1}(a).\tag{3.3.86}$$

只要 $0<\omega<2a$ 就收敛，$\omega=a$ 时一步收敛；松弛参数是必需的。

**算法 (Dirichlet-Neumann 方法)** @185

给定 $\Gamma$ 上初值 $g^0$，对 $k=1,2,\cdots$：

1. 在 $\Omega_1$ 解 Dirichlet 问题 $-\Delta u_1^k=f$，$u_1^k=0$ 于 $\partial\Omega_1\cap\partial\Omega$，$u_1^k=g^{k-1}$ 于 $\Gamma$；2. 在 $\Omega_2$ 解 Neumann 问题 $-\Delta u_2^k=f$，$u_2^k=0$ 于 $\partial\Omega_2\cap\partial\Omega$，

$$\frac{\partial u_2^k}{\partial n_2}=-\frac{\partial u_1^k}{\partial n_1}\quad\text{于 }\Gamma;\tag{3.3.92}$$

3. 更新

$$g^k=\theta u_2^k|_\Gamma+(1-\theta)g^{k-1}.\tag{3.3.93}$$

**注 (其他非重叠方法)** @185

类似可构造 Neumann-Neumann 方法、Robin-Robin 方法等非重叠区域分解方法。

## 第4章 发展方程的差分方法

### 4.1 抛物型方程（p187–192）

**定义 (热传导方程)** @187

一维抛物型方程的模型为：找 $u(t,x)$ 满足

$$\frac{\partial u}{\partial t}-\frac{\partial^2 u}{\partial x^2}=f(t,x),\qquad t>0,\ 0<x<1,\tag{4.1.1}$$

其中 $f(t,x)$ 称为热源。

**定义 (Dirichlet 边界条件)** @187

第一类边界条件（Dirichlet 边界条件）给定边界上的函数值：

$$u(t,0)=u(t,1)=0,\qquad t>0.\tag{4.1.2}$$

**定义 (初值条件)** @187

初值条件给定初始时刻的值：

$$u(0,x)=u^0(x),\qquad 0\leqslant x\leqslant1.\tag{4.1.3}$$

**定义 (Robin 边界条件)** @188

第二类 Neumann 边界条件给定导数，第三类 Robin 条件给定函数与导数的关系：

$$-\frac{\partial u}{\partial x}+\kappa u=0,\quad x=0,\tag{4.1.4}$$

$$\frac{\partial u}{\partial x}+\kappa u=0,\quad x=1,\tag{4.1.5}$$

其中 $\kappa\geqslant0$；$\kappa=0$ 时为 Neumann 边界条件。

**定义 (混合与周期边界条件)** @188

两端给定不同条件称为混合边界条件；周期边界条件为

$$u(t,0)=u(t,1),\qquad \frac{\partial u(t,0)}{\partial x}=\frac{\partial u(t,1)}{\partial x}.\tag{4.1.6}$$

**构造 (正弦级数展开)** @188

将解展开为

$$u(t,x)=\sum_{k=1}^{\infty}\hat{u}_k(t)\sin k\pi x,\tag{4.1.7}$$

其中 $\sin k\pi x$ 满足边界条件。

**构造 (模态方程)** @188

代入方程得 $\hat{u}_k(t)$ 满足

$$\frac{\mathrm{d}\hat{u}_k(t)}{\mathrm{d}t}=-k^2\pi^2\hat{u}_k(t)+\hat{f}_k(t),\tag{4.1.8}$$

$$\hat{u}_k(0)=\hat{u}_k^0.\tag{4.1.9}$$

**定义 (正弦 Fourier 系数)** @188

$$f(t,x)=\sum_{k=1}^{\infty}\hat{f}_k(t)\sin k\pi x,\qquad u^0(x)=\sum_{k=1}^{\infty}\hat{u}_k^0\sin k\pi x,\tag{4.1.10}$$

$$\hat{f}_k(t)=2\int_0^1 f(t,x)\sin k\pi x\,\mathrm{d}x,\qquad \hat{u}_k^0=2\int_0^1 u^0(x)\sin k\pi x\,\mathrm{d}x.\tag{4.1.11}$$

系数 $2$ 来自 $\int_0^1\sin^2 k\pi x\,\mathrm{d}x=1/2$。

**命题 (模态解)** @188

$$\hat{u}_k(t)=\mathrm{e}^{-k^2\pi^2t}\hat{u}_k^0+\int_0^t\hat{f}_k(s)\mathrm{e}^{k^2\pi^2(s-t)}\,\mathrm{d}s.\tag{4.1.12}$$

代回 (4.1.7) 得级数解；取有限项可得近似数值方法。

**命题 (耗散性质与高频衰减)** @189

当 $f\equiv0$ 时

$$u(t,x)=\sum_{k=1}^{\infty}\mathrm{e}^{-k^2\pi^2t}\hat{u}_k^0\sin k\pi x.\tag{4.1.13}$$

高频（$k$ 大）分量比低频衰减快，初始不光滑的解经很短时间即变光滑。

**命题 (定常右端的模态解)** @189

若 $f(t,x)$ 与时间无关，则

$$\hat{u}_k(t)=\frac{\hat{f}_k}{k^2\pi^2}+\mathrm{e}^{-k^2\pi^2t}\left(\hat{u}_k^0-\frac{\hat{f}_k}{k^2\pi^2}\right).\tag{4.1.14}$$

**命题 (稳态极限)** @189

当 $t\to+\infty$ 时

$$\hat{u}_k(+\infty)=\frac{\hat{f}_k}{k^2\pi^2},\tag{4.1.15}$$

$$u(+\infty,x)=\sum_{k=1}^{\infty}\frac{\hat{f}_k}{k^2\pi^2}\sin k\pi x.\tag{4.1.16}$$

**命题 (稳态极限为两点边值问题的解)** @189

极限 $u(+\infty,x)$ 是

$$-\frac{\mathrm{d}^2u}{\mathrm{d}x^2}=f(x),\qquad x\in(0,1),\tag{4.1.17}$$

$$u(0)=u(1)=0\tag{4.1.18}$$

的解。

**定义 (耗散性质)** @189

初值的影响随时间指数衰减的性质称为耗散性质；由此立即得到连续解关于初值的稳定性。

**构造 (单波分析)** @189

可只考虑单波初值 $u^0=\sin k\pi x$（或 $\mathrm{e}^{\mathrm{i}k\pi x}$）：

$$\frac{\partial u}{\partial t}-\frac{\partial^2 u}{\partial x^2}=f(t,x),\qquad t>0,\ 0<x<1,\tag{4.1.19}$$

$$u(0,x)=\sin k\pi x.\tag{4.1.20}$$

通过单波解可快速给出定性分析。

**构造 (谱方法截断)** @190

取有限项

$$u_N(t,x)=\sum_{k=1}^{N}a_k(t)\sin k\pi x,\tag{4.1.21}$$

可以证明 $a_k(t)=\hat{u}_k(t)$，且

$$u(t,x)-u_N(t,x)=\sum_{k=N+1}^{\infty}\hat{u}_k(t)\sin k\pi x.\tag{4.1.22}$$

**命题 (谱方法误差估计)** @190

设 $f\equiv0$，则

$$\|u(t,x)-u_N(t,x)\|_{L^2(0,1)}\leqslant \mathrm{e}^{-(N+1)^2\pi^2t}\|u^0(x)-u_N(0,x)\|_{L^2(0,1)}.\tag{4.1.23}$$

若 $u^0\in L^2(0,1)$，误差趋于 $0$；若 $u^0\in H_0^m(0,1)$，则以 $O(N^{-m})$ 收敛。

**注 (谱精度与 Gibbs 现象)** @190

解光滑时谱方法误差按 $O(N^{-m})$ 或 $O(c^{-N})$（$0<c<1$）下降，称为谱精度；解不光滑时谱精度丧失，例如阶梯函数的 Fourier 级数出现 Gibbs 现象。

**例 4.1.1 (能量衰减估计)** @191

设 $u(t,x)$ 在端点 $x=0$ 和 $x=1$ 为 $0$，$t=0$ 时 $u(t,x)=u^0(x)$，且满足

$$\frac{\partial u}{\partial t}-\frac{\partial^2 u}{\partial x^2}=0.\tag{4.1.24}$$

证明存在常数 $c>0$，使得

$$\|u(t,\cdot)\|_{L^2(0,1)}\leqslant \mathrm{e}^{-ct}\|u^0\|_{L^2(0,1)}.$$

**注 4.1.2 (最优常数与三种分析方法)** @192

最优的 $\frac{1}{C_P^2}$ 等于 $\pi^2$，即两点边值问题对应的最小特征值。Fourier 级数法和能量方法都说明了解对初始值的连续依赖性。

**命题 (极值原理与最大模连续依赖)** @192

类似于椭圆型方程，抛物型方程也有极值原理：解的最大值和最小值只能在初始时刻或者区域边界达到，由此在最大模意义下得到解对初值的连续依赖性。Fourier 分析、能量分析与极值原理这 3 种分析方法，在后面差分格式的稳定性分析中都有对应的离散版本。

**定义 (Cauchy 问题)** @192

若考虑无界区域（或半无界区域），即 $-\infty<x<\infty$，则称该定解问题为 Cauchy 问题。设 $u(t,x)$ 满足

$$\frac{\partial u}{\partial t}-a\frac{\partial^2u}{\partial x^2}=f(t,x),\qquad x\in(-\infty,+\infty).\tag{4.1.25}$$

**命题 (Cauchy 问题的解)** @192

当右端 $f$ 恒为 $0$ 时，

$$u(t,x)=\frac{1}{\sqrt{4\pi at}}\int_{-\infty}^{\infty}\mathrm{e}^{-\frac{(x-\xi)^2}{4at}}u^0(\xi)\,\mathrm{d}\xi.\tag{4.1.26}$$

当初值条件为 $0$ 时，

$$u(t,x)=\frac{1}{\sqrt{4a\pi}}\int_0^t\int_{-\infty}^{+\infty}\frac{f(\xi,\tau)}{\sqrt{t-\tau}}\mathrm{e}^{-\frac{(x-\xi)^2}{4a(t-\tau)}}\,\mathrm{d}\xi\,\mathrm{d}\tau.\tag{4.1.27}$$

关于解更多的定性分析，可参考教材《数学物理方程》。

### 4.2 抛物型方程的基本差分格式（p192–195）

**定义 (一维抛物型方程)** @192

考虑一维方程

$$\frac{\partial u}{\partial t}-a\frac{\partial^2 u}{\partial x^2}=f(t,x).\tag{4.2.1}$$

**构造 (先空间离散的半离散系统)** @192

用三点差分格式离散空间二阶导数，记 $u_i(t)=u(t,x_i)$、$\boldsymbol{u}=\{u_i(t)\}$、$\boldsymbol{A}=h^{-2}\mathrm{tridiag}(-1,2,-1)$，得常微分方程组

$$\frac{\mathrm{d}\boldsymbol{u}}{\mathrm{d}t}=a\boldsymbol{A}\boldsymbol{u}(t),\tag{4.2.2}$$

再用线性多步方法等求解。

**构造 (先时间离散的半离散问题)** @192

以隐式 Euler 格式离散时间导数，得

$$\frac{u^{n+1}(x)-u^n(x)}{\tau}-a\frac{\partial^2u^{n+1}(x)}{\partial x^2}=0,\tag{4.2.3}$$

等价于每个时间步求解两点边值问题

$$-a\frac{\partial^2u^{n+1}(x)}{\partial x^2}+\frac{u^{n+1}(x)}{\tau}=\frac{u^n(x)}{\tau},\tag{4.2.4}$$

其中 $\tau$ 为时间步长。

**构造 (θ 格式)** @193

空间用三点差分、时间用 θ 格式，得

$$\frac{u_i^{n+1}-u_i^n}{\tau}-a\bigl(\theta\Delta_h u_i^{n+1}+(1-\theta)\Delta_h u_i^n\bigr)=\theta f_i^{n+1}+(1-\theta)f_i^n.\tag{4.2.5}$$

**构造 (显式 Euler 格式)** @193

取 $\theta=0$ 得显式 Euler 格式（古典显格式）：

$$\frac{u_i^{n+1}-u_i^n}{\tau}=a\Delta_h u_i^n+f_i^n,\tag{4.2.6}$$

其显式计算形式为

$$u_i^{n+1}=u_i^n+a\tau\Delta_h u_i^n+\tau f_i^n.\tag{4.2.7}$$

**构造 (隐式 Euler 格式)** @193

取 $\theta=1$ 得隐式 Euler 格式（古典隐格式）：

$$\frac{u_i^{n+1}-u_i^n}{\tau}=a\Delta_h u_i^{n+1}+f_i^{n+1},\tag{4.2.8}$$

对内部节点向量，每步求解

$$(\boldsymbol{I}-a\tau\boldsymbol{\Delta}_h)\boldsymbol{u}^{n+1}=\boldsymbol{u}^n+\tau\boldsymbol{f}^{n+1}.\tag{4.2.9}$$

**构造 (Crank-Nicolson 格式)** @194

取 $\theta=1/2$ 得 Crank-Nicolson 格式：

$$\frac{u_i^{n+1}-u_i^n}{\tau}=\frac{a}{2}\bigl(\Delta_h u_i^{n+1}+\Delta_h u_i^n\bigr)+\frac{1}{2}\bigl(f_i^{n+1}+f_i^n\bigr),\tag{4.2.10}$$

其线性系统为

$$\Bigl(\boldsymbol{I}-\frac{a\tau}{2}\boldsymbol{\Delta}_h\Bigr)\boldsymbol{u}^{n+1}=\Bigl(\boldsymbol{I}+\frac{a\tau}{2}\boldsymbol{\Delta}_h\Bigr)\boldsymbol{u}^n+\frac{\tau}{2}\bigl(\boldsymbol{f}^{n+1}+\boldsymbol{f}^n\bigr).\tag{4.2.11}$$

一维 Crank-Nicolson 格式又称六点对称格式。

**定义 (截断误差)** @194

把方程的解 $u(t,x)$ 代入离散格式，得点 $(t_n,x_i)$ 的截断误差

$$\begin{aligned}R_i^n={}&\frac{u(t_{n+1},x_i)-u(t_n,x_i)}{\tau}-a\bigl(\theta\Delta_h u(t_{n+1},x_i)+(1-\theta)\Delta_h u(t_n,x_i)\bigr)\\&-\theta f(t_{n+1},x_i)-(1-\theta)f(t_n,x_i).\end{aligned}\tag{4.2.12}$$

**命题 (截断误差分解)** @194

$R_i^n$ 分解为时间部分与空间部分：

$$R_i^n=R_t+R_x.\tag{4.2.13}$$

**命题 (时间截断误差)** @194

$$R_t=\frac{u(t_{n+1},x_i)-u(t_n,x_i)}{\tau}-(1-\theta)\frac{\partial u(t_n,x_i)}{\partial t}-\theta\frac{\partial u(t_{n+1},x_i)}{\partial t}=\Bigl(\frac{1}{2}-\theta\Bigr)\tau\frac{\partial^2u(t_n,x_i)}{\partial t^2}+O(\tau^2).$$

**命题 (空间截断误差)** @194

$$R_x=-\frac{ah^2}{12}\frac{\partial^4u(t_n,x_i)}{\partial x^4}+O(h^2\tau).$$

**命题 (θ 格式的截断误差主部)** @194

$$\begin{aligned}R_i^n={}&\Bigl(\frac{1}{2}-\theta\Bigr)\tau\frac{\partial^2u(t_n,x_i)}{\partial t^2}-\frac{ah^2}{12}\frac{\partial^4u(t_n,x_i)}{\partial x^4}\\&+O(\tau^2)+O(h^2\tau).\end{aligned}\tag{4.2.14}$$

**命题 (θ 格式的精度)** @194

由 (4.2.14)，$\theta=1/2$（Crank-Nicolson）格式为时间、空间二阶精度；$\theta\neq1/2$ 时时间一阶、空间二阶。显式 Euler 与隐式 Euler 格式均为时间一阶、空间二阶。

**注 (θ 格式的精度总结与单步方法)** @195

$\theta=1/2$，也就是 Crank-Nicolson 格式，时间和空间都是两阶的；显式 Euler 和隐式 Euler 格式是时间方向一阶、空间方向两阶的。从常微分方程数值方法的观点，θ 格式是单步方法，也可构建各种多步格式。

**构造 (Richardson 格式)** @195

时间方向上的三层格式（两步方法）称为 Richardson 格式：

$$\frac{u_i^{n+1}-u_i^{n-1}}{2\tau}=a\Delta_h u_i^n+f_i^n.\tag{4.2.15}$$

它在点 $(t_n,x_i)$ 处对时间和空间分别用中心差商，故 Richardson 格式也称为 CTCS 格式（central time and central space）；显式 Euler 格式称 FTCS 格式，隐式 Euler 格式称 BTCS 格式。

**命题 (Richardson 格式的截断误差)** @195

Richardson 格式在时间方向和空间方向都用中心差商，其截断误差为 $O(\tau^2+h^2)$：

$$R_i^n=\frac{\tau^2}{6}\frac{\partial^3u}{\partial t^3}(t_n,x_i)-\frac{ah^2}{12}\frac{\partial^4u}{\partial x^4}(t_n,x_i)+O(\tau^4)+O(h^4).\tag{4.2.16}$$

#### 习题（p195）

**习题 4.2-1 (抛物型方程多格式收敛观察)** @195

用 $\theta$ 格式（$\theta=0,1,1/2$）和 Richardson 格式求解如下抛物型方程：

$$ \begin{cases} \dfrac{\partial u}{\partial t}=\dfrac{\partial^2u}{\partial x^2}+f, & x\in(0,1),\\[1mm] u(t,0)=u(t,1)=0,\\ u(0,x)=u_0(x), \end{cases} $$

观察差分格式收敛的情况。特别地，考虑初始情况为

(1) $u_0(x)=\mathrm{rand}(x)$，$f=\sin\pi x\,\mathrm{e}^{-t^2}$；

(2) $u_0(x)=0$，$f=\sin\pi x+\sin2\pi x$。

构造解析解，并问：当 $t\to\infty$ 时，计算得到的解与两点边值问题的解是否一致？

### 4.3 稳定性分析（p195–212）

**构造 (齐次 θ 格式)** @195

对 θ 格式

$$\frac{u_i^{n+1}-u_i^n}{\tau}-a\bigl(\theta\Delta_h u_i^{n+1}+(1-\theta)\Delta_h u_i^n\bigr)=\theta f_i^{n+1}+(1-\theta)f_i^n,\tag{4.3.1}$$

令右端 $f=0$，得

$$(\boldsymbol{I}-a\theta\tau\Delta_h)\boldsymbol{u}^{n+1}=(\boldsymbol{I}+a(1-\theta)\tau\Delta_h)\boldsymbol{u}^n.\tag{4.3.2}$$

**定义 (初值稳定性)** @196

当 $0<t<T$、$t_n=n\tau$ 时，解关于初值连续依赖，即存在与 $\tau,h$ 无关的常数 $C$，使

$$\|\boldsymbol{u}^n\|\leqslant C\|\boldsymbol{u}^0\|.\tag{4.3.3}$$

**定义 (零稳定性、条件稳定与无条件稳定)** @196

若 $\tau,h\to0$ 时 (4.3.3) 成立，称为零稳定性；若只在某个 $\tau>0$、$h>0$ 的区域稳定，该区域称为绝对稳定区域，相应的稳定性称为条件稳定；找不到这样的区域则为绝对不稳定；若对所有 $\tau>0$、$h>0$ 都稳定，称为无条件稳定。

**定义 (数值稳定性)** @196

满足同一格式的两组解 $\boldsymbol{u}^n$（初值 $\boldsymbol{u}^0$）与 $\boldsymbol{v}^n$（初值 $\boldsymbol{v}^0$）满足

$$\|\boldsymbol{u}^n-\boldsymbol{v}^n\|\leqslant C\|\boldsymbol{u}^0-\boldsymbol{v}^0\|.\tag{4.3.4}$$

对线性问题，解的有界性与稳定性等价；对非线性问题，有界性不能立即推出稳定性。

**注 (稳定性分析的四种方法)** @196

抛物型方程常用直接法、分离变量法、传播因子法、最大模估计论证稳定性。

#### 4.3.1 直接法 @196

**构造 (θ 格式的矩阵形式)** @196

把 $\Delta_h$ 理解为 Laplace 算子的离散矩阵，则

$$\boldsymbol{u}^{n+1}=(\boldsymbol{I}-a\theta\tau\Delta_h)^{-1}(\boldsymbol{I}+a(1-\theta)\tau\Delta_h)\boldsymbol{u}^n.\tag{4.3.5}$$

**定义 (增长矩阵)** @196

一般的两层递推格式为

$$\boldsymbol{A}\boldsymbol{u}^{n+1}=\boldsymbol{B}\boldsymbol{u}^n,\qquad \boldsymbol{u}^0\ \text{给定}.\tag{4.3.6}$$

记 $\boldsymbol{H}=\boldsymbol{A}^{-1}\boldsymbol{B}$，则

$$\boldsymbol{u}^n=\boldsymbol{H}^n\boldsymbol{u}^0.\tag{4.3.7}$$

**定理 4.3.1 (增长矩阵一致有界)** @197

对于两层递推格式 (4.3.6)，增长矩阵 $\boldsymbol{H}=\boldsymbol{A}^{-1}\boldsymbol{B}$；计算格式稳定的充分必要条件是 $\boldsymbol{H}^n\ (1\leqslant n\leqslant N)$ 一致有界，即 $\|\boldsymbol{H}^n\|\leqslant C$，$N=\left[T/\tau\right]$。

**注 (谱半径估计)** @197

谱半径不超过任意范数：

$$\rho(\boldsymbol{H})\leqslant\|\boldsymbol{H}\|.\tag{4.3.10}$$

若 $\boldsymbol{H}^n$ 一致有界且 $0<n\leqslant T/\tau$，则

$$\rho(\boldsymbol{H})^n=\rho(\boldsymbol{H}^n)\leqslant\|\boldsymbol{H}^n\|\leqslant C,\tag{4.3.11}$$

由此 $\rho(\boldsymbol{H})\leqslant C^{1/n}$，进而可推出 $\rho(\boldsymbol{H})\leqslant1+c\tau$。

**定理 4.3.2 (谱半径必要条件)** @198

对于两层递推格式 (4.3.6)，其稳定的必要条件是存在与步长无关的常数 $c$，使增长矩阵的谱半径满足

$$\rho(\boldsymbol{H})\leqslant1+c\tau.\tag{4.3.17}$$

**命题 (正规矩阵时谱半径条件充分)** @198

当 $\boldsymbol{H}$ 对称或更一般地为正规矩阵（$\boldsymbol{H}^*\boldsymbol{H}=\boldsymbol{H}\boldsymbol{H}^*$）时，$\rho(\boldsymbol{H})=\|\boldsymbol{H}\|_2$，谱半径条件也成为充分条件，即格式依离散 2-范数稳定。

**命题 (Dirichlet 零边值的 Δ_h 特征值)** @198

一维 Dirichlet 零边值下三点差分算子 $\Delta_h$ 的特征值为

$$\lambda_k(\Delta_h)=-\frac{4}{h^2}\sin^2\frac{k\pi h}{2},\qquad k=1,\cdots,N_x-1,\quad h=\frac{1}{N_x}.\tag{4.3.18}$$

**例 4.3.3 (古典格式的稳定性)** @198

定义网比 $r=\frac{a\tau}{h^2}$。当 $r\leqslant\frac{1}{2}$ 时，古典显格式稳定；古典隐格式与 Crank-Nicolson 格式对一切 $r>0$ 都稳定。

**命题 (古典显格式的谱半径)** @198

古典显格式的增长矩阵与谱半径为

$$\boldsymbol{H}=(\boldsymbol{I}+a\tau\Delta_h),\tag{4.3.19}$$

$$\rho(\boldsymbol{H})=\max_{1\leqslant k\leqslant N_x-1}\left|1-\frac{4a\tau}{h^2}\sin^2\frac{k\pi h}{2}\right|.\tag{4.3.20}$$

$r\leqslant1/2$ 时 $\rho(\boldsymbol{H})\leqslant1$，且 $\boldsymbol{H}$ 对称，格式在离散 2-范数意义下稳定。

**命题 (古典隐格式的增长矩阵)** @198

$$\boldsymbol{H}=(\boldsymbol{I}-a\tau\Delta_h)^{-1}.\tag{4.3.22}$$

$\Delta_h$ 的特征值为负，故 $r>0$ 时格式在离散 2-范数意义下无条件稳定。

**命题 (Crank-Nicolson 格式的增长矩阵)** @199

$$\boldsymbol{H}=\left(\boldsymbol{I}-\frac{a\tau}{2}\Delta_h\right)^{-1}\left(\boldsymbol{I}+\frac{a\tau}{2}\Delta_h\right),\tag{4.3.23}$$

其特征值为

$$\lambda(\boldsymbol{H})=\frac{1+\frac{a\tau}{2}\lambda(\Delta_h)}{1-\frac{a\tau}{2}\lambda(\Delta_h)},\tag{4.3.24}$$

且 $\boldsymbol{H}^{\mathrm{T}}=\boldsymbol{H}$，故依离散 2-范数无条件稳定。

**注 (条件稳定与无条件稳定)** @199

古典显格式是条件稳定的（网比条件 $r\leqslant1/2$），古典隐格式与 Crank-Nicolson 格式绝对稳定。$d=2,3$ 维且 $h_x=h_y=h_z$ 时，显格式稳定条件为

$$r\leqslant\frac{1}{2d};\tag{4.3.26}$$

隐格式与 Crank-Nicolson 格式仍无条件稳定。

**例 4.3.4 (θ 格式的稳定性判据)** @199

对 θ 格式，当 $\theta\geqslant\frac{1}{2}$ 时无条件稳定；当 $0\leqslant\theta<\frac{1}{2}$ 时条件稳定。

**命题 (θ 格式的增长矩阵与特征值)** @199

$$\boldsymbol{H}=(\boldsymbol{I}-a\theta\tau\Delta_h)^{-1}(\boldsymbol{I}+a(1-\theta)\tau\Delta_h),\tag{4.3.27}$$

$$\lambda(\boldsymbol{H})=\frac{1+a(1-\theta)\tau\lambda(\Delta_h)}{1-a\theta\tau\lambda(\Delta_h)}.\tag{4.3.28}$$

**命题 (θ 格式的稳定条件)** @200

当

$$a\tau(2\theta-1)\lambda(\Delta_h)\leqslant2\tag{4.3.29}$$

时 $|\lambda(\boldsymbol{H})|\leqslant1$。$\theta\geqslant1/2$ 时因 $\lambda(\Delta_h)<0$ 恒成立；$0\leqslant\theta<1/2$ 时要求

$$r\leqslant\frac{1}{2(1-2\theta)}.\tag{4.3.30}$$

**构造 (Richardson 格式的两层形式)** @200

令 $\boldsymbol{w}^n=\bigl((\boldsymbol{u}^n)^{\mathrm{T}},(\boldsymbol{u}^{n-1})^{\mathrm{T}}\bigr)^{\mathrm{T}}$，$f=0$ 时

$$\boldsymbol{w}^{n+1}=\boldsymbol{H}\boldsymbol{w}^n=\begin{pmatrix}2a\tau\Delta_h&\boldsymbol{I}\\ \boldsymbol{I}&\boldsymbol{0}\end{pmatrix}\boldsymbol{w}^n.$$

利用 $\Delta_h=\boldsymbol{Q}\boldsymbol{\Lambda}\boldsymbol{Q}^{\mathrm{T}}$，只需考察 $2\times2$ 矩阵。

**命题 (Richardson 格式的特征方程)** @200

对应 $\lambda_k(\Delta_h)$ 的 $2\times2$ 矩阵为

$$\begin{pmatrix}2a\tau\lambda_k(\Delta_h)&1\\ 1&0\end{pmatrix},\tag{4.3.31}$$

其特征方程是

$$\lambda^2-2a\tau\lambda_k(\Delta_h)\lambda-1=0.\tag{4.3.32}$$

**命题 (Richardson 格式的特征值)** @200

$$\lambda_k(\boldsymbol{H})=a\tau\lambda_k(\Delta_h)\pm\sqrt{(a\tau\lambda_k(\Delta_h))^2+1}.\tag{4.3.33}$$

**命题 (Richardson 格式不稳定)** @200

存在 $k$ 使 $\lambda_k(\Delta_h)<-\frac{2}{h^2}$，于是

$$|\lambda_k(\boldsymbol{H})|\geqslant\frac{2a\tau}{h^2}+\sqrt{\frac{4a^2\tau^2}{h^4}+1}=2r+\sqrt{4r^2+1}.\tag{4.3.34}$$

$\tau,h\to0$ 时不存在与步长无关的常数 $c_1$ 使

$$\rho(\boldsymbol{H})\leqslant1+c_1\tau,\tag{4.3.35}$$

故 Richardson 格式不稳定。

#### 4.3.2 分离变量法 @201

**命题 (连续级数解)** @201

零边界、零右端的一维抛物型方程的解为

$$u(t,x)=\sum_{k=1}^{\infty}u_k^0\mathrm{e}^{-ak^2\pi^2t}\sin k\pi x.\tag{4.3.36}$$

**构造 (分离变量)** @201

设 $u(t,x)=T(t)X(x)$ 代入方程，得

$$\frac{\mathrm{d}T(t)}{\mathrm{d}t}X(x)=aT(t)\frac{\mathrm{d}^2X(x)}{\mathrm{d}x^2},\tag{4.3.37}$$

从而存在常数 $\lambda$ 使

$$\frac{\mathrm{d}T(t)/\mathrm{d}t}{T(t)}=a\frac{\mathrm{d}^2X(x)/\mathrm{d}x^2}{X(x)}=\lambda.\tag{4.3.38}$$

**命题 (连续特征值问题)** @201

由 $X(0)=X(1)=0$ 得特征值问题

$$a\frac{\mathrm{d}^2X(x)}{\mathrm{d}x^2}=\lambda X(x),\qquad X(0)=X(1)=0,\tag{4.3.39}$$

其解为 $(\lambda_k,X_k(x))=-ak^2\pi^2,\sin k\pi x$，$k=1,2,\cdots$，且

$$T_k(t)=T_k(0)\mathrm{e}^{\lambda_kt}.\tag{4.3.40}$$

**例 4.3.5 (隐格式的级数解)** @201

用分离变量方法求古典隐格式

$$\frac{u_i^{n+1}-u_i^n}{\tau}=a\frac{u_{i+1}^{n+1}-2u_i^{n+1}+u_{i-1}^{n+1}}{h^2}\tag{4.3.41}$$

的解表达式。

**命题 (隐格式的离散特征值问题)** @202

设 $u_i^n=X(i)T(n)$，得

$$\frac{T(n+1)-T(n)}{\tau T(n+1)}=a\frac{X(i+1)-2X(i)+X(i-1)}{h^2X(i)}=\lambda,\tag{4.3.43}$$

离散特征值问题（$h=1/N_x$）

$$a\bigl(X(i+1)-2X(i)+X(i-1)\bigr)=\lambda h^2X(i),\qquad X(0)=X(N_x)=0\tag{4.3.44}$$

有解 $\lambda_k=-a\frac{4}{h^2}\sin^2\frac{k\pi h}{2}$，$X_k(i)=\sin k\pi x_i$，$x_i=i/N_x$。

**命题 (模态时间递推)** @202

$$T_k(n+1)=\frac{T_k(n)}{1-\tau\lambda_k}=T_k(0)(1-\tau\lambda_k)^{-(n+1)}.\tag{4.3.45}$$

**命题 (离散特征向量的正交性与系数)** @202

$$T_k(0)=\frac{(\boldsymbol{u}^0,\boldsymbol{X}_k)_{\ell^2}}{(\boldsymbol{X}_k,\boldsymbol{X}_k)_{\ell^2}}=\frac{2}{N_x}(\boldsymbol{u}^0)^{\mathrm{T}}\boldsymbol{X}_k,\tag{4.3.47}$$

其中

$$\boldsymbol{X}_{k'}^{\mathrm{T}}\boldsymbol{X}_k=\sum_{i=1}^{N_x-1}\sin k'\pi x_i\sin k\pi x_i=\frac{N_x}{2}\delta_{k',k}.\tag{4.3.48}$$

**命题 (古典隐格式的级数表达式)** @202

$$\boldsymbol{u}^n=\sum_{k=1}^{N_x-1}T_k(0)(1-\tau\lambda_k)^{-n}\boldsymbol{X}_k,\tag{4.3.46}$$

当右端为零时

$$\boldsymbol{u}^n=\sum_{k=1}^{N_x-1}(1-\tau\lambda_k)^{-n}\frac{(\boldsymbol{u}^0,\boldsymbol{X}_k)_{\ell^2}}{(\boldsymbol{X}_k,\boldsymbol{X}_k)_{\ell^2}}\boldsymbol{X}_k.\tag{4.3.49}$$

**命题 (古典隐格式无条件稳定)** @203

由正交性与 $\lambda_k<0$，

$$\|\boldsymbol{u}^n\|_{\ell^2}^2=\sum_{k=1}^{N_x-1}(1-\tau\lambda_k)^{-2n}\frac{(\boldsymbol{u}^0,\boldsymbol{X}_k)_{\ell^2}^2}{(\boldsymbol{X}_k,\boldsymbol{X}_k)_{\ell^2}}\leqslant\sum_{k=1}^{N_x-1}\frac{(\boldsymbol{u}^0,\boldsymbol{X}_k)_{\ell^2}^2}{(\boldsymbol{X}_k,\boldsymbol{X}_k)_{\ell^2}}=\|\boldsymbol{u}^0\|_{\ell^2}^2.\tag{4.3.50}$$

**命题 (不同特征分量的衰减速度)** @203

大 $k$ 分量衰减快（如 $k=N_x-1$ 时 $-\lambda_k\approx4ah^{-2}$），小 $k$ 分量衰减慢（如 $k=1$ 时 $-\lambda_k\approx a\pi^2$），离散解越来越光滑并趋于 $0$：

$$\|\boldsymbol{u}^n\|_{\ell^2}\leqslant\frac{1}{1-\lambda_1\tau}\|\boldsymbol{u}^{n-1}\|_{\ell^2}\leqslant\frac{1}{(1-\lambda_1\tau)^n}\|\boldsymbol{u}^0\|_{\ell^2}\approx\mathrm{e}^{-a\pi^2t}\|\boldsymbol{u}^0\|_{\ell^2}.\tag{4.3.51}$$

**命题 (古典显格式的级数表达式与稳定条件)** @203

$$\boldsymbol{u}^n=\sum_{k=1}^{N_x-1}(1+\tau\lambda_k)^{n}\frac{(\boldsymbol{u}^0,\boldsymbol{X}_k)_{\ell^2}}{(\boldsymbol{X}_k,\boldsymbol{X}_k)_{\ell^2}}\boldsymbol{X}_k,\tag{4.3.52}$$

要稳定需

$$|1+\tau\lambda_k|\leqslant1+O(\tau),\tag{4.3.53}$$

由此得到网比条件 $r\leqslant\frac{1}{2}$。

#### 4.3.3 传播因子法 @203

**定义 (传播因子法)** @203

Von Neumann 方法（传播因子法）也称 Lax-Richtmyer 方法、增长因子法。一维零边界对应 $\sin k\pi x$，零导数边界对应 $\cos k\pi x$，周期边界对应 $\mathrm{e}^{\mathrm{i}k\pi x}$。

**构造 (单波初值与连续解)** @203

忽略边界效应，取单波

$$u^0(x)=\mathrm{e}^{\mathrm{i}\omega x},\tag{4.3.54}$$

对应解为

$$u(t,x)=\mathrm{e}^{-a\omega^2t}\mathrm{e}^{\mathrm{i}\omega x}.\tag{4.3.55}$$

**命题 (单波解满足热方程)** @204

该单波解满足

$$\frac{\partial u}{\partial t}=a\frac{\partial^2u}{\partial x^2}.\tag{4.3.56}$$

**定义 (增长因子)** @204

对离散格式设 $u_i^0=\mathrm{e}^{\mathrm{i}\omega x_i}$，且

$$u_i^n=g(n)u_i^0=g(n)\mathrm{e}^{\mathrm{i}\omega x_i},\tag{4.3.57}$$

若两层间

$$g(n+1)=G(\omega,\tau)g(n),\tag{4.3.58}$$

则 $G(\omega,\tau)$ 称为增长因子。

**定义 (Von Neumann 条件)** @204

存在与 $h,\tau$ 无关的常数 $c$，使

$$|G(\omega,\tau)|\leqslant1+c\tau,\qquad \forall\omega\in\mathbf{R},\tag{4.3.59}$$

则解 $\boldsymbol{u}^n$ 对应的所有单波在有限时间 $T$ 内都可被控制。

**例 4.3.6 (θ 格式的传播因子)** @204

用传播因子法分析 θ 格式

$$\frac{u_i^{n+1}-u_i^n}{\tau}=a\theta\frac{u_{i+1}^{n+1}-2u_i^{n+1}+u_{i-1}^{n+1}}{h^2}+a(1-\theta)\frac{u_{i+1}^n-2u_i^n+u_{i-1}^n}{h^2}\tag{4.3.60}$$

的稳定性。

**命题 (θ 格式的增长因子)** @204

记 $\lambda=\frac{4a}{h^2}\sin^2\frac{\omega h}{2}\geqslant0$，代入单波得

$$g(n+1)=\frac{1-\lambda(1-\theta)\tau}{1+\lambda\theta\tau}g(n).\tag{4.3.63}$$

**命题 (θ 格式的 Von Neumann 判据)** @204

Von Neumann 条件为

$$|G(\omega,\tau)|=\left|\frac{1-\lambda(1-\theta)\tau}{1+\lambda\theta\tau}\right|\leqslant1+O(\tau),\tag{4.3.64}$$

它等价于

$$(1-2\theta)\tau\lambda\leqslant2(1+O(\tau)).\tag{4.3.65}$$

**命题 (θ 格式稳定性的传播因子结论)** @205

$\theta\geqslant1/2$ 时 (4.3.65) 恒成立；$0\leqslant\theta<1/2$ 时只要

$$r=\frac{a\tau}{h^2}\leqslant\frac{1}{2(1-2\theta)},\tag{4.3.66}$$

即 $\theta\geqslant1/2$ 无条件稳定，$0\leqslant\theta<1/2$ 条件稳定。

**例 4.3.7 (Richardson 格式的传播因子)** @205

用传播因子法分析齐次 Richardson 格式

$$\frac{u_i^{n+1}-u_i^{n-1}}{2\tau}=a\frac{u_{i+1}^n-2u_i^n+u_{i-1}^n}{h^2}\tag{4.3.67}$$

的稳定性。

**命题 (Richardson 格式的增长因子方程)** @205

记 $\lambda=\frac{4a}{h^2}\sin^2\frac{\omega h}{2}\geqslant0$，得

$$\frac{g(n+1)-g(n-1)}{2\tau}=-ag(n)\frac{4}{h^2}\sin^2\frac{\omega h}{2},\tag{4.3.68}$$

增长因子满足

$$G^2-1+2\tau\lambda G=0.\tag{4.3.69}$$

**命题 (Richardson 格式不满足 Von Neumann 条件)** @205

$$G_{\pm}=-\tau\lambda\pm\sqrt{\tau^2\lambda^2+1}.\tag{4.3.70}$$

可取 $\omega$ 使某根满足 $|G|\geqslant1+\frac{2a\tau}{h^2}$，故 Von Neumann 条件不满足，格式不稳定。

**注 4.3.8 (传播矩阵)** @205

也可取两层变量 $\boldsymbol{v}=(\boldsymbol{u}^n,\boldsymbol{u}^{n-1})$ 分析，此时传播因子成为传播矩阵，要求其一致有界：$\|\boldsymbol{G}^j\|\leqslant C$。

**命题 (Von Neumann 条件的适用范围)** @205

Von Neumann 分析一般不是充分条件；对两层格式或增长矩阵为正规矩阵等情形是充分条件。实质是把解展成 Fourier 级数，由 Parseval 恒等式把 $L^2$ 范数化为频域离散 $\ell^2$ 范数，故所有频率传播因子一致有界即意味 $L^2$ 稳定性。

**注 (多层格式的充分条件)** @206

对多层格式，只要增长矩阵除一个特征值外其余特征值绝对值一致严格小于 $1$，则 Von Neumann 条件也是充分条件：允许一个特征值为 $1$ 或 $1+O(\tau)$，其余界小于 $1$。

**注 (混叠)** @206

将 $[0,1]$ 作 $N$ 等分，$h=1/N$，节点 $x_m=mh$，则

$$\mathrm{e}^{\mathrm{i}\omega x_m}=\mathrm{e}^{\mathrm{i}\left(\omega+\frac{2\pi}{h}\right)x_m}=\mathrm{e}^{\mathrm{i}\left(\omega+\frac{2k\pi}{h}\right)x_m},\qquad \forall k\in\mathbf{Z}.\tag{4.3.71}$$

$\omega_0=2\pi/h$ 称为采样频率，高频在离散网格上表现为低频，称为混叠（aliasing），故只需 $|\omega|\leqslant\pi/h$。

**注 4.3.9 (离散 Fourier 变换)** @206

对整数节点上的网格函数 $\{u_m\}$，定义

$$\hat{u}(\omega)=h\sum_{m=-\infty}^{\infty}u_m\mathrm{e}^{-\mathrm{i}\omega x_m},\tag{4.3.72}$$

$$u_m=\frac{1}{2\pi}\int_{-\pi/h}^{\pi/h}\hat{u}(\omega)\mathrm{e}^{\mathrm{i}\omega x_m}\,\mathrm{d}\omega.\tag{4.3.73}$$

稳定性分析只需考虑 $\mathrm{e}^{\mathrm{i}\omega x_m}$ 成分的增长。

**构造 (DuFort-Frankel 格式)** @206

用 $u_i^{n+1}$ 与 $u_i^{n-1}$ 的平均代替 $u_i^n$：

$$\frac{u_i^{n+1}-u_i^{n-1}}{2\tau}=a\frac{u_{i+1}^n-\left(u_i^{n+1}+u_i^{n-1}\right)+u_{i-1}^n}{h^2}+f_i^n,\tag{4.3.74}$$

表面隐式，实际可显式计算：

$$(1+2r)u_i^{n+1}=2r\left(u_{i+1}^n+u_{i-1}^n\right)+(1-2r)u_i^{n-1}+2\tau f_i^n.\tag{4.3.75}$$

**命题 (DuFort-Frankel 格式的增长因子方程)** @206

令 $f=0$，$u_i^n=g(n)\mathrm{e}^{\mathrm{i}\omega x_i}$，则

$$(1+2r)G^2-4rG\cos\omega h-(1-2r)=0.\tag{4.3.76}$$

**命题 (DuFort-Frankel 格式的增长因子)** @207

$$G_{\pm}=\frac{2r\cos\omega h\pm\sqrt{1-4r^2\sin^2\omega h}}{1+2r}.\tag{4.3.77}$$

当 $1-4r^2\sin^2\omega h\geqslant0$ 时

$$|G_{\pm}|\leqslant\frac{2r|\cos\omega h|+1}{1+2r}\leqslant1.\tag{4.3.78}$$

**命题 (DuFort-Frankel 格式无条件稳定)** @207

当 $1-4r^2\sin^2\omega h<0$ 时

$$|G_{\pm}|^2=\frac{(2r\cos\omega h)^2+4r^2\sin^2\omega h-1}{(1+2r)^2}=\frac{2r-1}{1+2r}<1,\tag{4.3.79}$$

重根情形也有 $|G_{\pm}|<1$，故格式无条件稳定。

**构造 (DuFort-Frankel 格式的改写)** @207

设 $f\equiv0$，改写为

$$\frac{u_i^{n+1}-u_i^{n-1}}{2\tau}=a\frac{u_{i+1}^n-2u_i^n+u_{i-1}^n}{h^2}-a\frac{u_i^{n+1}+u_i^{n-1}-2u_i^n}{h^2}.\tag{4.3.80}$$

**命题 (DuFort-Frankel 格式的相容性与修正方程)** @207

其截断误差为 $O(\tau^2+h^2)+O(\tau^2h^{-2})$，仅当 $\tau,h\to0$ 且 $\tau/h\to0$ 时相容。Taylor 展开主项为

$$\frac{\partial u}{\partial t}+\frac{\tau^2}{6}\frac{\partial^3u}{\partial t^3}=a\left(\frac{\partial^2u}{\partial x^2}+\frac{h^2}{12}\frac{\partial^4u}{\partial x^4}\right)-a\left(\frac{\tau^2}{h^2}\frac{\partial^2u}{\partial t^2}+\frac{\tau^4}{12h^2}\frac{\partial^4u}{\partial t^4}\right).\tag{4.3.81}$$

$\tau=h$ 时它逼近

$$a\frac{\partial^2u}{\partial t^2}+\frac{\partial u}{\partial t}=a\frac{\partial^2u}{\partial x^2},\tag{4.3.82}$$

这是波动方程而非抛物型方程；modified equation 可用于求误差主项和判断稳定性。

#### 4.3.4 按最大模范数稳定 @207

**定义 (最大模范数稳定性)** @207

初始扰动满足

$$\|\boldsymbol{u}^0-\boldsymbol{v}^0\|_{\ell^\infty}\leqslant\varepsilon,\tag{4.3.83}$$

要求

$$\max_{1\leqslant n\tau\leqslant T}\|\boldsymbol{u}^n-\boldsymbol{v}^n\|_{\ell^\infty}\leqslant C\varepsilon,\tag{4.3.84}$$

其中 $\|\boldsymbol{u}\|_{\ell^\infty}=\max_{1\leqslant i\leqslant n}|u_i|$。

**例 4.3.10 (显格式最大模稳定)** @208

当网比 $r=\frac{a\tau}{h^2}\leqslant\frac{1}{2}$ 时，古典显格式依最大模范数稳定。

**注 (由增长矩阵判最大模稳定)** @208

对 $e^{n+1}=\boldsymbol{H}e^n$，只要 $n\Delta t\leqslant T$ 时 $\|\boldsymbol{H}^n\|_\infty\leqslant C$，就有 $\|e^{n+1}\|_{\ell^\infty}\leqslant C\|e^0\|_{\ell^\infty}$。

**例 4.3.11 (隐格式最大模稳定)** @208

当 $r>0$ 时，古典隐格式依最大模范数稳定。

**命题 (最大模误差方程与截断误差)** @209

设 $\frac{\partial^2u}{\partial t^2}$ 与 $\frac{\partial^4u}{\partial x^4}$ 一致有界，则

$$|R_i^n|\leqslant C(\tau+h^2).\tag{4.3.96}$$

误差 $e_i^n=u(t^n,x_i)-u_i^n$ 满足

$$-re_{i+1}^{n+1}+(1+2r)e_i^{n+1}-re_{i-1}^{n+1}=e_i^n+\tau R_i^n.\tag{4.3.97}$$

**命题 (古典隐格式的最大模收敛性)** @209

$$\|e^{n+1}\|_{\ell^\infty}\leqslant\|e^n\|_{\ell^\infty}+\tau\|\boldsymbol{R}^n\|_{\ell^\infty},\tag{4.3.98}$$

$$\|e^n\|_{\ell^\infty}\leqslant\|e^0\|_{\ell^\infty}+Ct_n(\tau+h^2).\tag{4.3.99}$$

故古典隐格式在最大模范数下时间一阶、空间二阶收敛，与截断误差同阶。

**注 (Lax 等价性定理)** @209

对适定问题，收敛性等价于稳定性加相容性，故分析相容性与稳定性即可得到收敛性。

#### 4.3.5 交替方向方法 @209

**定义 (二维抛物型方程)** @209

$$\frac{\partial u}{\partial t}=\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}.\tag{4.3.100}$$

**构造 (二维 Crank-Nicolson 格式)** @209

$$\frac{u^{n+1}-u^n}{\tau}=\frac{1}{2}\left(\delta_x^2u^{n+1}+\delta_x^2u^n\right)+\frac{1}{2}\left(\delta_y^2u^{n+1}+\delta_y^2u^n\right),\tag{4.3.101}$$

即

$$\left(1-\frac{1}{2}\tau\delta_x^2-\frac{1}{2}\tau\delta_y^2\right)u^{n+1}=\left(1+\frac{1}{2}\tau\delta_x^2+\frac{1}{2}\tau\delta_y^2\right)u^n.\tag{4.3.102}$$

**注 (交替方向方法的背景)** @210

Crank-Nicolson 格式无条件稳定，但每步需求解大型矩阵；一维三对角矩阵可用 Gaussian 消去（LU 或 Cholesky 分解），高维带宽增大使直接消去困难，20 世纪五六十年代石油模拟催生交替方向隐式方法（alternating-direction implicit method）、分裂（splitting）算法与分数步方法（fractional steps）。

**构造 (Peaceman-Rachford 格式)** @210

$$\frac{u^{n+\frac{1}{2}}-u^n}{\tau}=\frac{1}{2}\left(\delta_x^2u^{n+\frac{1}{2}}+\delta_y^2u^n\right),\tag{4.3.103}$$

$$\frac{u^{n+1}-u^{n+\frac{1}{2}}}{\tau}=\frac{1}{2}\left(\delta_y^2u^{n+1}+\delta_x^2u^{n+\frac{1}{2}}\right).\tag{4.3.104}$$

前半步 $x$ 向隐、$y$ 向显，后半步反之，每步只解多个一维三对角系统。

**构造 (Peaceman-Rachford 格式的乘积形式)** @210

$$\left(1-\frac{1}{2}\tau\delta_x^2\right)u^{n+\frac{1}{2}}=\left(1+\frac{1}{2}\tau\delta_y^2\right)u^n,\tag{4.3.105}$$

$$\left(1-\frac{1}{2}\tau\delta_y^2\right)u^{n+1}=\left(1+\frac{1}{2}\tau\delta_x^2\right)u^{n+\frac{1}{2}}.\tag{4.3.106}$$

**命题 (Peaceman-Rachford 格式与 CN 格式的差异)** @210

消去中间变量得

$$\left(1-\frac{1}{2}\tau\delta_x^2\right)\left(1-\frac{1}{2}\tau\delta_y^2\right)u^{n+1}=\left(1+\frac{1}{2}\tau\delta_x^2\right)\left(1+\frac{1}{2}\tau\delta_y^2\right)u^n.\tag{4.3.107}$$

比 Crank-Nicolson 多出 $\frac{\tau^2}{4}\delta_x^2\delta_y^2(u^n-u^{n+1})$ 项：

$$\frac{u^{n+1}-u^n}{\tau}=\frac{1}{2}\left(\Delta_hu^{n+1}+\Delta_hu^n\right)+\frac{\tau^2}{4}\delta_x^2\delta_y^2\left(u^n-u^{n+1}\right).$$

**注 (Peaceman-Rachford 格式的稳定性与维数)** @211

$u$ 足够光滑时多出项与局部截断误差同阶；格式无条件稳定，但不易推广到三维。

**构造 (Douglas-Rachford 格式)** @211

$$\frac{u^{n+\frac{1}{2}}-u^n}{\tau}=\delta_x^2u^{n+\frac{1}{2}}+\delta_y^2u^n,\tag{4.3.108}$$

$$\frac{u^{n+1}-u^{n+\frac{1}{2}}}{\tau}=\delta_y^2\left(u^{n+1}-u^n\right).\tag{4.3.109}$$

**命题 (Douglas-Rachford 格式的修正形式)** @211

消去中间变量得

$$\left(1-\tau\delta_x^2\right)\left(1-\tau\delta_y^2\right)u^{n+1}=\left(1+\tau^2\delta_x^2\delta_y^2\right)u^n,\tag{4.3.110}$$

可看作隐式 Euler 格式的修正：

$$\frac{u^{n+1}-u^n}{\tau}=\Delta_hu^{n+1}+\tau\delta_x^2\delta_y^2\left(u^n-u^{n+1}\right),$$

增加项不影响截断误差的阶。

**构造 (三维 Douglas-Rachford 格式的预估步)** @211

$$\frac{1}{\tau}\left(u^{n+\frac{1}{3}}-u^n\right)=\delta_x^2u^{n+\frac{1}{3}}+\left(\delta_y^2+\delta_z^2\right)u^n.\tag{4.3.111}$$

**构造 (三维 Douglas-Rachford 格式的稳定化步)** @211

$$\frac{1}{\tau}\left(u^{n+\frac{2}{3}}-u^{n+\frac{1}{3}}\right)=\delta_y^2\left(u^{n+\frac{2}{3}}-u^n\right),\tag{4.3.112}$$

$$\frac{1}{\tau}\left(u^{n+1}-u^{n+\frac{2}{3}}\right)=\delta_z^2\left(u^{n+1}-u^n\right).\tag{4.3.113}$$

**命题 (三维 Douglas-Rachford 格式的算子形式)** @211

消去中间变量后它是隐式 Euler 格式的修正：

$$\frac{u^{n+1}-u^n}{\tau}=\Delta_hu^{n+1}+B(u_{n+1}-u_n),$$

其中

$$B=-\tau\left(\delta_x^2\delta_y^2+\delta_y^2\delta_z^2+\delta_z^2\delta_x^2\right)+\tau^2\delta_x^2\delta_y^2\delta_z^2$$

可视为预估-稳定化格式。

**构造 (分裂格式)** @211

$$\left(1-\frac{1}{2}\tau\delta_x^2\right)U^{n+\frac{1}{2}}=\left(1+\frac{1}{2}\tau\delta_x^2\right)U^n,\tag{4.3.114}$$

$$\left(1-\frac{1}{2}\tau\delta_y^2\right)U^{n+1}=\left(1+\frac{1}{2}\tau\delta_y^2\right)U^{n+\frac{1}{2}}.\tag{4.3.115}$$

**构造 (三维分裂格式)** @212

每步只解一维问题，三维推广为

$$\left(1-\frac{1}{2}\tau\delta_x^2\right)U^{n+\frac{1}{3}}=\left(1+\frac{1}{2}\tau\delta_x^2\right)U^n,\tag{4.3.116}$$

$$\left(1-\frac{1}{2}\tau\delta_y^2\right)U^{n+\frac{2}{3}}=\left(1+\frac{1}{2}\tau\delta_y^2\right)U^{n+\frac{1}{3}}.\tag{4.3.117}$$

**构造 (三维分裂格式的最后一步)** @212

$$\left(1-\frac{1}{2}\tau\delta_z^2\right)U^{n+1}=\left(1+\frac{1}{2}\tau\delta_z^2\right)U^{n+\frac{2}{3}}.\tag{4.3.118}$$

这相当于用 Crank-Nicolson 格式求解 3 个一维抛物型方程；$U^{n+1/3}$、$U^{n+2/3}$ 是中间变量，边界条件需特殊处理。

**构造 (Mitchell-Fairweather 格式)** @212

结合紧致（compact）格式与 Peaceman-Rachford 格式：

$$\left(1-\frac{1}{2}\left(\tau-\frac{\Delta x^2}{6}\right)\delta_x^2\right)u^{n+\frac{1}{2}}=\left(1+\frac{1}{2}\left(\tau+\frac{\Delta y^2}{6}\right)\delta_y^2\right)u^n,\tag{4.3.119}$$

$$\left(1-\frac{1}{2}\left(\tau-\frac{\Delta y^2}{6}\right)\delta_y^2\right)u^{n+1}=\left(1+\frac{1}{2}\left(\tau+\frac{\Delta x^2}{6}\right)\delta_x^2\right)u^{n+\frac{1}{2}},\tag{4.3.120}$$

其截断误差为 $O(\tau^2+\Delta x^4+\Delta y^4)$。

#### 习题（p212）

**习题 4.3-1 (二维格式稳定性)** @212

说明二维的 Peaceman-Rachford 格式是稳定的，并用数值例子说明其效果。

**习题 4.3-2 (三维推进格式的非无条件稳定)** @212

考虑简单地把 Peaceman-Rachford 格式推广到三维：

$$ \frac{u^{n+\frac{1}{3}}-u^n}{\tau}=\frac{1}{3}\left(\delta_x^2u^{n+\frac{1}{3}}+\delta_y^2u^n+\delta_z^2u^n\right),\tag{4.3.121} $$

$$ \frac{u^{n+\frac{2}{3}}-u^{n+\frac{1}{3}}}{\tau}=\frac{1}{3}\left(\delta_x^2u^{n+\frac{1}{3}}+\delta_y^2u^{n+\frac{2}{3}}+\delta_z^2u^{n+\frac{1}{3}}\right),\tag{4.3.122} $$

$$ \frac{u^{n+1}-u^{n+\frac{2}{3}}}{\tau}=\frac{1}{3}\left(\delta_x^2u^{n+\frac{2}{3}}+\delta_y^2u^{n+\frac{2}{3}}+\delta_z^2u^{n+1}\right).\tag{4.3.123} $$

证明这个格式不是无条件稳定的。

**习题 4.3-3 (三维 Douglas 方法分析)** @212

考虑如下求解三维抛物型方程的 Douglas 方法：

$$ \frac{u^{n+\frac{1}{3}}-u^n}{\tau}=\frac{1}{2}\delta_x^2\left(u^{n+\frac{1}{3}}+u^n\right)+\left(\delta_y^2+\delta_z^2\right)u^n, $$

$$ \frac{u^{n+\frac{2}{3}}-u^{n+\frac{1}{3}}}{\tau}=\frac{1}{2}\delta_y^2\left(u^{n+\frac{2}{3}}-u^n\right), $$

$$ \frac{u^{n+1}-u^{n+\frac{2}{3}}}{\tau}=\frac{1}{2}\delta_z^2\left(u^{n+1}-u^n\right), $$

分析此格式的稳定性和精度。

### 4.4 对流方程（p213–221）

**定义 (一维对流方程)** @213

对流方程只含一阶导数：

$$\frac{\partial u}{\partial t}+c\frac{\partial u}{\partial x}=f.\tag{4.4.1}$$

**例 4.4.1 (单个波形的平移)** @213

设 $f=0$，初值为

$$u(0,x)=u^0(x)=\begin{cases}1,&x<0,\\1-x,&0<x<1,\\0,&x>1,\end{cases}\tag{4.4.2}$$

给出 $u(t,x)$ 的图像。解为行波 $u(t,x)=\phi(x-ct)$，$c$ 为波速；$c>0$ 时只能提左端点边界条件，$c<0$ 时只能提右端点边界条件。

**例 4.4.2 (边界条件的影响)** @214

设 $c=2$，$f=0$，初值为

$$u(0,x)=u^0(x)=\begin{cases}x,&0<x\leqslant\tfrac12,\\1-x,&\tfrac12<x\leqslant1,\\0,&x>1,\end{cases}\tag{4.4.3}$$

并在 $x=0$ 处给 $u(t,0)=\sin t$，求 $t=1$ 时 $u(t,x)$ 的图像。

**注 4.4.3 (弱解)** @214

两例中初值在古典意义下的导数并非点点存在，需在积分意义下理解对流方程。

**定义 (弱解)** @215

即使初值 $u(0,x)$ 不连续（如阶梯函数），也可在积分意义下定义解，称为弱解。

**构造 (弱解的积分形式)** @215

对 $\frac{\partial u}{\partial t}+\frac{\partial u}{\partial x}=0$，两边乘连续可微的 $\psi(t,x)$ 并在 $\mathbb{R}_+\times\mathbb{R}$ 上积分：

$$\int_0^\infty\int_{-\infty}^{+\infty}\left(\frac{\partial u}{\partial t}+\frac{\partial u}{\partial x}\right)\psi\,\mathrm{d}x\,\mathrm{d}t=0.$$

若 $\psi$ 在 $t$ 或 $x$ 无穷远处为 $0$，分部积分得

$$\int_0^\infty\int_{-\infty}^{+\infty}\left(\frac{\partial\psi}{\partial t}+\frac{\partial\psi}{\partial x}\right)u\,\mathrm{d}x\,\mathrm{d}t=-\int_{-\infty}^{+\infty}\psi(0,x)u(0,x)\,\mathrm{d}x.$$

**定义 (网比)** @215

定义网比 $r=c\frac{\tau}{h}$。

**构造 (显式左偏格式)** @215

时间用显式 Euler、空间用向后差分：

$$\frac{u_i^{n+1}-u_i^n}{\tau}+c\frac{u_i^n-u_{i-1}^n}{h}=f_i^n.\tag{4.4.5}$$

写成网比形式为

$$u_i^{n+1}=(1-r)u_i^n+ru_{i-1}^n+\tau f_i^n,\tag{4.4.8}$$

截断误差为 $O(\tau+h)$。

**构造 (显式右偏格式)** @215

时间用显式 Euler、空间用向前差分：

$$\frac{u_i^{n+1}-u_i^n}{\tau}+c\frac{u_{i+1}^n-u_i^n}{h}=f_i^n.\tag{4.4.6}$$

写成网比形式为

$$u_i^{n+1}=(1+r)u_i^n-ru_{i+1}^n+\tau f_i^n,\tag{4.4.9}$$

截断误差为 $O(\tau+h)$。

**构造 (显式中心差分格式)** @215

时间用显式 Euler、空间用中心差分：

$$\frac{u_i^{n+1}-u_i^n}{\tau}+c\frac{u_{i+1}^n-u_{i-1}^n}{2h}=f_i^n.\tag{4.4.7}$$

写成网比形式为

$$u_i^{n+1}=u_i^n+\frac{r}{2}u_{i-1}^n-\frac{r}{2}u_{i+1}^n+\tau f_i^n,\tag{4.4.10}$$

截断误差为 $O(\tau+h^2)$。

**命题 (左偏与右偏格式的最大模稳定性)** @216

用最大模分析：$c>0$ 时显式左偏格式在 $|r|\leqslant1$ 时稳定；$c<0$ 时显式右偏格式在 $|r|\leqslant1$ 时稳定。

**定义 (依赖区域与迎风格式)** @216

真解满足 $u(t_{n+1},x_i)=u(t_{n+1}-\tau,x_i-c\tau)=u(t_n,x_i-c\tau)$。差分方程的依赖区域应包含微分方程的依赖区域，否则格式不稳定。迎着风来方向取差分的格式称为迎风格式（upwind scheme）。

**命题 (左偏格式在 r=1 时精确)** @216

$c>0$、$f\equiv0$、$r=1$ 时，左偏格式有 $u_i^{n+1}=u_{i-1}^n=u^0(x_i-ct_{n+1})$，计算结果精确。

**注 (中心差分格式的依赖区域)** @216

显式中心差分格式在 $|r|\leqslant1$ 时微分方程的依赖区域虽落在差分方程的依赖区域之内，但格式仍不稳定。

**例 4.4.4 (中心差分的绝对不稳定)** @216

说明显式中心差分格式绝对不稳定。

**命题 (显式中心差分格式的传播因子)** @217

令 $u_i^n=g(n)\mathrm{e}^{\mathrm{i}\omega x_i}$，代入消去公因子得

$$g(n+1)=\left(1-\mathrm{i}r\sin(\omega h)\right)g(n).\tag{4.4.11}$$

$g(n)$ 的模每步增长因子为 $\sqrt{1+r^2\sin^2\omega h}$，只要初值不是常数格式就绝对不稳定，且 $\omega$ 越大增长越快。

**注 (Fourier 分析与数值演示)** @217

取方波初值

$$u^0(x)=\begin{cases}1,&0.2<x<0.4,\\0,&\text{其他情况},\end{cases}\tag{4.4.12}$$

用显式中心差分（ftcs）与 Fourier 变换乘增长因子 $1-\mathrm{i}r\sin(\omega h)$ 再反变换计算，结果一致：初始解不连续处出现振荡并不断加大，说明 von Neumann 分析（Fourier 分析）能刻画解的行为。

**构造 (Lax 格式)** @218

用 $\frac12(u_{i+1}^n+u_{i-1}^n)$ 代替 $u_i^n$：

$$\frac{u_i^{n+1}-\frac12\left(u_{i+1}^n+u_{i-1}^n\right)}{\tau}+c\frac{u_{i+1}^n-u_{i-1}^n}{2h}=f_i^n.\tag{4.4.15}$$

当 $f=0$ 时

$$u_i^{n+1}=\frac12(1-r)u_{i+1}^n+\frac12(1+r)u_{i-1}^n.\tag{4.4.16}$$

**命题 (Lax 格式的最大模稳定性)** @218

$|r|\leqslant1$ 时

$$\|\boldsymbol{u}^{n+1}\|_{\ell^\infty}\leqslant\frac12(1-r)\|\boldsymbol{u}^n\|_{\ell^\infty}+\frac12(1+r)\|\boldsymbol{u}^n\|_{\ell^\infty}=\|\boldsymbol{u}^n\|_{\ell^\infty}.\tag{4.4.17}$$

考虑边界条件时，$\|\boldsymbol{u}^n\|_{\ell^\infty}$ 不超过 $\|\boldsymbol{u}^0\|_{\ell^\infty}$ 与边界值 $|u(t^n,0)|$ 的最大值。

**注 4.4.5 (其他稳定性度量)** @218

除最大模稳定性外，还可讨论 $\ell^1$ 稳定性与总变差。

**命题 (Lax 格式的 ℓ1 稳定性)** @218

$|r|\leqslant1$ 时

$$\|\boldsymbol{u}^n\|_{\ell^1}\leqslant\|\boldsymbol{u}^0\|_{\ell^1},\qquad \|\boldsymbol{u}^n\|_{\ell^1}=\sum_i|u_i^n|.$$

**命题 (Lax 格式的总变差不增)** @219

差分解的总变差定义为

$$TV(\boldsymbol{u}^n)=\sum_i|u_{i+1}^n-u_i^n|,$$

$|r|\leqslant1$ 时它不增：

$$TV(\boldsymbol{u}^{n+1})\leqslant TV(\boldsymbol{u}^n).$$

**定义 (数值粘性与耗散)** @219

将 Lax 格式改写为

$$\frac{u_i^{n+1}-u_i^n}{\tau}+c\frac{u_{i+1}^n-u_{i-1}^n}{2h}-\epsilon\frac{u_{i+1}^n-2u_i^n+u_{i-1}^n}{h^2}=f_i^n,\tag{4.4.18}$$

其中 $\epsilon=\frac{h^2}{2\tau}$。它是

$$\frac{\partial u}{\partial t}+c\frac{\partial u}{\partial x}-\epsilon\frac{\partial^2u}{\partial x^2}=f\tag{4.4.19}$$

的显式中心差分格式；加入的 $\epsilon u_{xx}$ 称为耗散项或粘性项，故 Lax 格式也称耗散中心差分格式。

**注 (格式数值对比)** @219

方波初值下，左偏格式与初始形状类似，Lax 格式具最大模稳定性；Lax-Wendroff 与 Beam-Warming 格式在跳跃处有过冲和明显振荡，振荡模式不同。

**例 4.4.6 (左偏格式的收敛阶)** @219

用左偏格式计算对流方程 $\frac{\partial u}{\partial t}+c\frac{\partial u}{\partial x}=0$，考察收敛阶。

**命题 (左偏格式的收敛阶)** @220

解充分光滑时，左偏格式对 $\ell^1$、$\ell^2$、$\ell^\infty$ 三种离散范数均一阶收敛；解的一阶导数不连续（有角点）时，只有 $\ell^1$ 相对误差一阶收敛，相对均方误差与最大模误差达不到一阶。

#### 习题（p221–222）

**习题 4.4-1 (迎风格式的稳定性条件)** @221

用 von Neumann 分析来得到迎风格式的稳定性条件。

**习题 4.4-2 (跳蛙格式的误差与稳定性)** @222

对流方程的“跳蛙”（Leap-frog）格式为

$$ \frac{u_i^{n+1}-u_i^{n-1}}{2\tau}+c\frac{u_{i+1}^n-u_{i-1}^n}{2h}=f_i^n,\tag{4.4.20} $$

分析“跳蛙”格式的截断误差和数值稳定性。

**习题 4.4-3 (Lax-Wendroff格式分析)** @222

当 $f=0$ 时，为了改进 Lax 格式的精度，可以使用如下 Lax-Wendroff 格式：

$$ \frac{u_i^{n+1}-u_i^n}{\tau}+c\frac{u_{i+1}^n-u_{i-1}^n}{2h}-\frac{c^2\tau}{2}\frac{u_{i+1}^n-2u_i^n+u_{i-1}^n}{h^2}=0.\tag{4.4.21} $$

说明此格式关于时间和空间是两阶精度的，且当 $|r|\leqslant1$ 时数值稳定。

**习题 4.4-4 (Beam-Warming 格式分析)** @222

另一个两阶格式是 Beam-Warming 格式（$c>0$）：

$$ \frac{u_i^{n+1}-u_i^n}{\tau}+\frac{c}{2h}\left(3u_i^n-4u_{i-1}^n+u_{i-2}^n\right)-\frac{c^2\tau}{2h^2}\left(u_i^n-2u_{i-1}^n+u_{i-2}^n\right)=0,\tag{4.4.22} $$

请分析这个格式的精度和稳定性。

**习题 4.4-5 (三种格式的波形比较)** @222

选取 $f=0$，$c=1$，初始波形为三角波或方波：

$$ u^0(x)=\begin{cases}4\left(x-\dfrac{1}{4}\right),&x\in\left(\dfrac{1}{4},\dfrac{1}{2}\right),\\[2mm]4\left(\dfrac{3}{4}-x\right),&x\in\left(\dfrac{1}{2},\dfrac{3}{4}\right),\\[2mm]0,&x\in\mathbf{R}\backslash\left(\dfrac{1}{4},\dfrac{3}{4}\right),\end{cases} \qquad\text{或}\qquad u^0(x)=\begin{cases}1,&x\in\left(\dfrac{1}{4},\dfrac{3}{4}\right),\\0,&x\in\mathbf{R}\backslash\left(\dfrac{1}{4},\dfrac{3}{4}\right),\end{cases} $$

观察当 $|r|=1$ 和 $|r|=\dfrac{1}{2}$ 时，迎风格式、Lax 格式和 Lax-Wendroff 格式的图像，并给予说明。

**习题 4.4-6 (非齐次边界对流方程计算)** @222

假设 $f=0$，$c=1$，并且 $u^0(x)=0$，在端点 $u(t,x=0)=\sin t$，分别用迎风格式、Lax 格式和 Lax-Wendroff 格式计算对流方程。

### 4.5 波动方程（p222–231）

**定义 (一维波动方程)** @222

本节考虑一维标量波动方程的齐次问题：$$\frac{\partial^2u}{\partial t^2}=c^2\frac{\partial^2u}{\partial x^2}.\tag{4.5.1}$$

**构造 (行波解)** @222

对 Cauchy 问题，方程 (4.5.1) 的通解形如$$u(t,x)=F(x-ct)+G(x+ct),\tag{4.5.2}$$其中 $F,G$ 为充分光滑的任意函数。这样的解称为行波解，$F(x-ct)$ 称为右行波解，$G(x+ct)$ 称为左行波解。

**构造 (由初始条件定行波)** @223

若给定初始条件$$u=\phi(x),\qquad \frac{\partial u}{\partial t}=\psi(x),\tag{4.5.3}$$则可定出 $F(x)$ 与 $G(x)$。

**命题 (行波分解系数)** @223

$$F(x)=\frac{1}{2}\phi(x)-\frac{1}{2c}\int_{x_0}^{x}\psi(s)\,\mathrm{d}s+\frac{C}{2c},\tag{4.5.4}$$$$G(x)=\frac{1}{2}\phi(x)+\frac{1}{2c}\int_{x_0}^{x}\psi(s)\,\mathrm{d}s-\frac{C}{2c},\tag{4.5.5}$$其中 $C$ 为常数，$x_0$ 为任意一点。

**命题 (d'Alembert 公式)** @223

齐次 Cauchy 问题的解为$$u(t,x)=\frac{\phi(x-ct)+\phi(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(s)\,\mathrm{d}s.\tag{4.5.6}$$

**注 4.5.1 (解可随时间线性增长)** @223

若初始值 $\phi=0$、$\psi=1$，则 $u(t,x)=t$。一维波动方程的解可能不随时间衰减而呈线性增长；收敛的数值格式得到的解也应是线性增长，故稳定性分析中应允许误差随时间（或迭代步数）线性增长，这与抛物型方程和对流方程不同。

**例 4.5.2 (分片线性初值的级数解)** @223

考虑 $u(t,x)$ 在 $x\in[0,1]$ 上满足方程 (4.5.1) 且 $c=1$。设 $h(x)$ 为分片线性连续函数：

$$h(x)=\begin{cases}1+12\left(x-\dfrac{1}{3}\right),&\dfrac{1}{4}\leqslant x\leqslant\dfrac{1}{3},\\[2mm] 1-6\left(x-\dfrac{1}{3}\right),&\dfrac{1}{3}<x\leqslant\dfrac{1}{2},\\[2mm] 0,&\text{其他}.\end{cases}$$

请给出 $\phi(x)=h(x)$、$\psi(x)=0$ 时 $u(t,x)$ 的级数解，并画出在 $t=0.5,1,1.5$ 和 $2$ 时的图像。

**命题 (Dirichlet 零边界波动方程的级数解)** @223

当 $c=1$ 且具 Dirichlet 零边界条件时，$$u(t,x)=\sum_{k=1}^{\infty}\left(\hat{\phi}_k\cos k\pi t+\frac{\hat{\psi}_k}{k\pi}\sin k\pi t\right)\sin k\pi x,$$其中 $\hat{\phi}_k,\hat{\psi}_k$ 为 $\phi,\psi$ 的正弦 Fourier 系数：$$\hat{\phi}_k=2\int_0^1\phi(x)\sin k\pi x\,\mathrm{d}x,\qquad \hat{\psi}_k=2\int_0^1\psi(x)\sin k\pi x\,\mathrm{d}x.$$

**命题 (初值为 h 时的级数解)** @224

当 $\phi=h$、$\psi=0$ 时，$\hat{\psi}_k=0$，且$$\hat{\phi}_k=\frac{12}{\pi^2k^2}\left(3\sin\frac{k\pi}{3}-\sin\frac{k\pi}{2}-2\sin\frac{k\pi}{4}\right),$$$$u(t,x)=\sum_{k=1}^{+\infty}\hat{\phi}_k\cos k\pi t\sin k\pi x=\sum_{k=1}^{+\infty}\frac{\hat{\phi}_k}{2}\bigl(\sin k\pi(x-t)+\sin k\pi(x+t)\bigr).\tag{4.5.7}$$

**注 (波的反射与演化)** @225

$u(t,x)$ 是 $\frac{h(x-t)}{2}+\frac{h(t+x)}{2}$ 的叠加：半个初始波形分别以速度 $1$ 向两侧运动，到边界 $x=0,1$ 时反射，$t=1$ 时重新重合后再分离，$t=2$ 时恢复为 $h(x)$。若初始位移为 $0$、初始速度为 $h(x)$，则产生非零位移的波，但每个整数时刻（如 $t=1,2$）的位移都为 $0$。

**注 (与抛物型方程的区别)** @225

波动方程初始解的不光滑性不会随演化变光滑；反射等特性可用于反演地下结构；极值原理一般情形下不成立，故不能用离散极值原理说明最大模稳定性；但存在能量守恒关系。

**定义 (连续能量)** @225

当 $u(t,x)$ 满足 Dirichlet 零边界条件时，定义能量$$E(t)=\left\|\frac{\partial u}{\partial t}\right\|_{L^2(0,1)}^2+\left\|\frac{\partial u}{\partial x}\right\|_{L^2(0,1)}^2=\int_0^1\left(\frac{\partial u}{\partial t}\right)^2+\left(\frac{\partial u}{\partial x}\right)^2\,\mathrm{d}x,\tag{4.5.8}$$则问题 (4.5.1) 的解在任意时刻 $t$ 的能量与初始能量相等，即$$E(t)=E(0).\tag{4.5.9}$$这意味着关于初值的连续依赖性。

**构造 (三层 θ 格式)** @225

在时间方向与空间方向分别用三点差分格式逼近两阶导数，得三层格式$$\begin{aligned}\frac{u_i^{n+1}-2u_i^n+u_i^{n-1}}{\tau^2}={}&c^2\Bigl(\theta\frac{u_{i+1}^{n+1}-2u_i^{n+1}+u_{i-1}^{n+1}}{h^2}\\&+(1-2\theta)\frac{u_{i+1}^n-2u_i^n+u_{i-1}^n}{h^2}+\theta\frac{u_{i+1}^{n-1}-2u_i^{n-1}+u_{i-1}^{n-1}}{h^2}\Bigr),\end{aligned}\tag{4.5.10}$$其中要求 $0\leqslant\theta\leqslant\frac{1}{2}$；右端 $f$ 不为零时可类似地作 $\theta$ 的加权组合。

**命题 (θ 格式的截断误差与精度)** @225

通过 Taylor 展开，θ 格式的截断误差为$$R_i^n(\theta)=\left(\frac{\tau^2c^4-c^2h^2}{12}-\theta\tau^2c^4\right)\frac{\partial^4u}{\partial x^4}(t_n,x_i)+O(\tau^4+\tau^2h^2+h^4).\tag{4.5.11}$$因此 θ 格式在时间和空间方向都是二阶精度的。特别地，令 $r=\frac{c\tau}{h}$，当 $\theta=\frac{1}{12}\left(1-\frac{1}{r^2}\right)$ 时为四阶精度（整体是否达到四阶还与边界条件及初始条件的处理有关）。

**构造 (古典显格式)** @226

在 θ 格式中取 $\theta=0$，得古典显格式：$$u_i^{n+1}=r^2u_{i+1}^n+(2-2r^2)u_i^n+r^2u_{i-1}^n-u_i^{n-1}.$$

**构造 (古典隐格式)** @226

取 $\theta=\frac{1}{2}$，得古典隐格式：$$-\frac{r^2}{2}u_{i+1}^{n+1}+(1+r^2)u_i^{n+1}-\frac{r^2}{2}u_{i-1}^{n+1}=2u_i^n+\frac{r^2}{2}u_{i+1}^{n-1}-(1+r^2)u_i^{n-1}+\frac{r^2}{2}u_{i-1}^{n-1}.$$

**构造 (Von Neumann 格式)** @226

取 $\theta=\frac{1}{4}$，对应的格式称为 Von Neumann 格式。

**命题 (古典显格式的增长矩阵与特征值)** @226

古典显格式的增长矩阵为$$\boldsymbol{G}=\begin{pmatrix}2-4r^2\sin^2\dfrac{\omega h}{2}&-1\\[1mm]1&0\end{pmatrix},\tag{4.5.12}$$其特征值为$$\lambda_{\pm}(\boldsymbol{G})=\beta\pm\sqrt{\beta^2-1},\qquad \beta=1-2r^2\sin^2\frac{\omega h}{2}.\tag{4.5.13}$$

**命题 (C.F.L. 条件)** @226

当 $|r|\leqslant1$ 时 $\beta^2\leqslant1$，此时$$|\lambda_{\pm}(\boldsymbol{G})|=1.\tag{4.5.14}$$而当 $|r|>1$ 时存在 $\omega$ 使 $\boldsymbol{G}$ 的一个特征值模长大于 $1$，故古典显格式只有在$$|r|=\left|c\frac{\tau}{h}\right|\leqslant1\tag{4.5.15}$$时才有可能稳定。这一条件即 C.F.L. 条件（Courant–Friedrichs–Lewy，1927）。

**命题 (一般 θ 格式的稳定条件)** @226

对一般的 $0\leqslant\theta\leqslant\frac{1}{2}$，特征方程为 $\lambda^2-\alpha\lambda+1=0$，其中$$\alpha=\frac{2-4(1-2\theta)r^2\sin^2\dfrac{\omega h}{2}}{1+4\theta r^2\sin^2\dfrac{\omega h}{2}}.$$当 $\theta<\frac{1}{4}$ 时需要稳定性条件$$r^2\leqslant\frac{1}{1-4\theta};\tag{4.5.16}$$当 $\frac{1}{4}\leqslant\theta\leqslant\frac{1}{2}$ 时格式无条件稳定。

**定理 4.5.3 (古典显格式的稳定性)** @227

当 C.F.L. 条件 (4.5.15) 满足时，用古典显格式求解齐次初边值波动方程是稳定的。

**定义 (离散量 S1 与 S2)** @227

设对 $[0,1]$ 作 $I$ 等分并取零边界条件，记$$S_1^{n+1}=\sum_{i=1}^{I-1}(u_i^{n+1}-u_i^n)^2,\qquad S_2^{n+1}=\sum_{i=0}^{I-1}(u_{i+1}^{n+1}-u_i^{n+1})^2+\sum_{i=1}^{I}(u_i^{n+1}-u_{i-1}^n)^2.$$

**命题 (古典显格式的离散能量守恒)** @227

$$(1-r^2)S_1^{n+1}+\frac{r^2}{2}S_2^{n+1}\equiv C\tau,\tag{4.5.19}$$常数 $C$ 由 $n=0$ 最初两层的值确定；当 $u(t,x)$ 两阶导数连续可微时，$C$ 可界定为$$C=\frac{r+r^3}{c}\|\psi\|_{C(0,1)}^2+2cr\left\|\frac{\mathrm{d}\phi}{\mathrm{d}x}\right\|_{C(0,1)}^2+O(\tau).\tag{4.5.20}$$

**命题 (古典显格式的稳定性估计)** @228

利用 (4.5.19) 得$$\|\boldsymbol{u}^{n+1}-\boldsymbol{u}^n\|_{\ell^2}=\Bigl(\sum_{i=1}^{I-1}(u_i^{n+1}-u_i^n)^2\Bigr)^{\frac{1}{2}}\leqslant\sqrt{\frac{\tau C}{1-r^2}}\qquad (0<r^2<1),\tag{4.5.21}$$或$$\sqrt{\sum_{i=0}^{I-1}(u_i^{n+1}-u_{i+1}^n)^2}\leqslant\sqrt{\frac{2\tau C}{r^2}}\qquad (0<r^2\leqslant1).\tag{4.5.22}$$

**注 (初值误差的线性增长)** @228

令 $\bar C=\min\left\{\sqrt{\frac{C}{1-r^2}},\sqrt{\frac{2C}{r^2}}\right\}$，则 $\sqrt{h}\|\boldsymbol{u}^{n+1}\|_{\ell^2}\leqslant\bar C\sqrt{h\tau}+\sqrt{h}\|\boldsymbol{u}^n\|_{\ell^2}\leqslant\bar C\sqrt{\frac{|c|}{|r|}}T+\sqrt{h}\|\boldsymbol{u}^0\|_{\ell^2}$；初值误差只随时间 $t$ 线性增长。

**定义 (一般 θ 格式的离散能量)** @228

对一般的 $0\leqslant\theta\leqslant\frac{1}{2}$，定义 $n+1$ 步离散能量$$E^{n+1}\equiv(1-(1-2\theta)r^2)S_1^{n+1}+\frac{(1-2\theta)r^2}{2}S_2^{n+1}+\theta r^2S_3^{n+1},\tag{4.5.23}$$其中$$S_3^{n+1}=\sum_{i=0}^{I-1}\bigl((u_{i+1}^{n+1}-u_i^{n+1})^2+(u_{i+1}^n-u_i^n)^2\bigr).$$

**命题 (一般 θ 格式的稳定性)** @229

离散能量守恒式为 $E^{n+1}=E^1=\tilde C\tau$，其中 $\tilde C$ 连续依赖于初始值 $\boldsymbol{u}^0$ 和 $\boldsymbol{u}^1$。由 $S_1^{n+1}\leqslant S_2^{n+1}+S_3^{n+1}$，当 $\frac{1}{2}\geqslant\theta\geqslant\frac{1}{4}$ 时 $E^{n+1}\geqslant S_1^{n+1}$，于是$$\|\boldsymbol{u}^{n+1}\|_{\ell^2}\leqslant\sqrt{\tilde C\tau}+\|\boldsymbol{u}^n\|_{\ell^2}\leqslant(n+1)\sqrt{\tilde C\tau}+\|\boldsymbol{u}^0\|_{\ell^2},$$从而得到稳定性。

**命题 (依赖区域与 C.F.L. 条件的几何含义)** @229

由 d'Alembert 公式，$u(t,x)$ 依赖初值区间 $[x-ct,x+ct]$ 中 $\phi,\psi$ 的值；古典显格式的 $u_i^{n+1}$ 只依赖相邻的 $u_i^n,u_i^{n-1},u_{i+1}^n,u_{i-1}^n$，其值依赖离散点 $[x_i-(n+1)h,x_i+(n+1)h]$ 上的初始值。若 $|r|\leqslant1$，离散区间包含 $[x_i-ct_{n+1},x_i+ct_{n+1}]$，即差分格式的依赖区域包含微分方程的依赖区域。

**构造 (一阶双曲系统)** @229

通过变量代换$$v=\frac{\partial u}{\partial t},\qquad w=c\frac{\partial u}{\partial x},\tag{4.5.24}$$波动方程转化为一阶系统$$\frac{\partial}{\partial t}\begin{pmatrix}v\\w\end{pmatrix}-\begin{pmatrix}0&c\\c&0\end{pmatrix}\frac{\partial}{\partial x}\begin{pmatrix}v\\w\end{pmatrix}=0.\tag{4.5.25}$$它是一阶线性双曲型方程组的一个特例。

**构造 (一阶系统的显格式)** @229

引入半整数点 $x_{i+\frac{1}{2}}$，取$$\frac{v_i^{n+1}-v_i^n}{\tau}=c\frac{w_{i+\frac{1}{2}}^n-w_{i-\frac{1}{2}}^n}{h},\tag{4.5.26}$$$$\frac{w_{i-\frac{1}{2}}^{n+1}-w_{i-\frac{1}{2}}^n}{\tau}=c\frac{v_i^{n+1}-v_{i-1}^{n+1}}{h},\tag{4.5.27}$$其中 $w_{i+\frac{1}{2}}^n$ 定义在点 $(t_n,x_{i+\frac{1}{2}})$ 上。

**命题 (一阶系统显格式的稳定性)** @230

该格式的稳定条件为 $|r|\leqslant1$，且当 $|r|=1$ 时舍入误差呈线性增长。

**构造 (一阶系统的隐格式)** @230

在显格式中利用 $n$ 与 $n+1$ 两层的平均值，得$$\frac{v_i^{n+1}-v_i^n}{\tau}=c\,\frac{(w_{i+\frac{1}{2}}^{n+1}+w_{i+\frac{1}{2}}^n)-(w_{i-\frac{1}{2}}^{n+1}+w_{i-\frac{1}{2}}^n)}{2h},\tag{4.5.28}$$$$\frac{w_{i-\frac{1}{2}}^{n+1}-w_{i-\frac{1}{2}}^n}{\tau}=c\,\frac{(v_i^{n+1}+v_i^n)-(v_{i-1}^{n+1}+v_{i-1}^n)}{2h}.\tag{4.5.29}$$

**命题 (一阶系统隐格式的性质)** @230

该格式绝对稳定；上述显格式和隐格式可分别转化成波动方程的古典显格式和 Von Neumann 格式。

**构造 (Friedrichs-Lax 格式)** @230

对流方程中的格式可推广到一般双曲系统，例如下述格式在 $|r|\leqslant1$ 时稳定：$$\frac{v_i^{n+1}-\frac{1}{2}(v_{i+1}^n+v_{i-1}^n)}{\tau}=c\,\frac{w_{i+1}^n-w_{i-1}^n}{2h},\tag{4.5.30}$$$$\frac{w_i^{n+1}-\frac{1}{2}(w_{i+1}^n+w_{i-1}^n)}{\tau}=c\,\frac{v_{i+1}^n-v_{i-1}^n}{2h}.\tag{4.5.31}$$

**构造 (Lax-Wendroff 格式)** @230

类似地有$$v_i^{n+1}=v_i^n+\frac{r}{2}(w_{i+1}^n-w_{i-1}^n)+\frac{r^2}{2}(v_{i+1}^n-2v_i^n+v_{i-1}^n),\tag{4.5.32}$$$$w_i^{n+1}=w_i^n+\frac{r}{2}(v_{i+1}^n-v_{i-1}^n)+\frac{r^2}{2}(w_{i+1}^n-2w_i^n+w_{i-1}^n),\tag{4.5.33}$$其稳定性条件与 Friedrichs-Lax 格式相同。

#### 习题（p230）

**习题 4.5-1 (波动方程三种格式比较)** @230

用数值例子比较一维波动方程的显格式、Von Neumann 格式和隐格式。

**习题 4.5-2 (θ格式稳定性分析)** @230

考虑用 $\theta$ 格式求解一维波动方程，对 $0<\theta<1/4$ 给出稳定性分析。

**习题 4.5-3 (θ格式收敛性分析)** @230

对用 $\theta$ 格式求解一维波动方程，给出收敛性分析。

## 第5章 有限元方法简介

### 5.1 有限元方法（p232–237）

**定义 (二阶椭圆型方程边值问题)** @232

以二阶椭圆型方程的计算为例，设

$$-\Delta u+u=f,\quad \text{在 }\Omega\text{ 内},\tag{5.1.1}$$

$$u=0,\quad \text{在 }\partial\Omega\text{ 上}.\tag{5.1.2}$$

**定义 (变分形式)** @232

相应的变分形式为：求解 $u\in H_0^1(\Omega)$，使得

$$a(u,v)=\langle f,v\rangle,\quad \forall v\in H_0^1(\Omega),\tag{5.1.3}$$

**定义 (双线性型与对偶积)** @232

其中双线性型与对偶积分别定义为 $a(u,v)=\int_\Omega(\nabla u\cdot\nabla v+uv)\,\mathrm{d}x\mathrm{d}y$，$\langle f,v\rangle=\int_\Omega fv\,\mathrm{d}x\mathrm{d}y$；这里 $H_0^1(\Omega)$ 是定义在 $\Omega$ 上的 Sobolev 空间。

#### 5.1.1 有限元离散 @232

**注 (区域的多边形近似)** @232

设 $\Omega$ 为二维区域，将其曲边边界用折线逼近，则 $\Omega$ 可由折线围成的多边形区域来近似，仍记为 $\Omega$。

**定义 (三角剖分)** @233

将 $\Omega$ 分割成有限个三角形之和：

$$\bar\Omega=\bigcup_{i=1}^{N}\bar K_i,\tag{5.1.4}$$

其中 $K_i$（$i=1,2,\cdots,N$）均为三角形单元，且满足

$$\bar K_i\cap\bar K_j=\begin{cases}\text{空集},\\ \text{或一个点},\\ \text{或一条边},\end{cases}$$

即不同三角形之间无重叠的内部，且任意三角形的顶点不属于其他三角形边的内部。

**定义 (线性有限元问题)** @233

设 $V_h\subset H_0^1(\Omega)$ 为区域 $\Omega$ 上的线性有限元空间，则有限元问题为：求解 $u_h\in V_h$，使得

$$a(u_h,v_h)=\langle f,v_h\rangle,\quad \forall v_h\in V_h.\tag{5.1.5}$$

**命题 (有限元方程的基函数形式)** @233

设有限元空间 $V_h$ 的基函数全体为 $\varphi_1,\varphi_2,\cdots,\varphi_n$，则 (5.1.5) 等价于 $a(u_h,\varphi_i)=\langle f,\varphi_i\rangle$（$i=1,2,\cdots,n$）。设 $u_h=\sum_{j=1}^n u_j\varphi_j$，则有限元方程为

$$\sum_{j=1}^{n}a(\varphi_j,\varphi_i)u_j=\langle f,\varphi_i\rangle,\quad j=1,2,\cdots,n.\tag{5.1.6}$$

**注 5.1.1 (稀疏性)** @233

由于分片线性基函数仅有很小的局部支集，在方程 (5.1.6) 中，当且仅当 $\varphi_i,\varphi_j$ 对应的节点相邻或重合时左端系数 $a(\varphi_j,\varphi_i)\neq0$。

**定义 (刚度矩阵与质量矩阵)** @234

在方程 (5.1.6) 中，记左端矩阵为 $\boldsymbol{L}=\boldsymbol{K}+\boldsymbol{M}$，其中

$$\boldsymbol{K}=(k_{ij}),\quad k_{ij}=\int_\Omega\nabla\varphi_j\cdot\nabla\varphi_i\,\mathrm{d}x\mathrm{d}y,\tag{5.1.7}$$

$$\boldsymbol{M}=(m_{ij}),\quad m_{ij}=\int_\Omega\varphi_j\varphi_i\,\mathrm{d}x\mathrm{d}y,\tag{5.1.8}$$

分别称为有限元离散的刚度矩阵和质量矩阵。

**定义 (有限元代数方程组)** @234

记 $\boldsymbol{u}=(u_1,\cdots,u_n)^{\mathrm{T}}$，$\boldsymbol{f}=(f_1,\cdots,f_n)^{\mathrm{T}}$，其中 $f_i=\langle f,\varphi_i\rangle$，则有限元方程 (5.1.6) 化为线性代数方程组

$$\boldsymbol{L}\boldsymbol{u}=\boldsymbol{f}.\tag{5.1.9}$$

#### 5.1.2 线性三角形元 @234

**定义 (线性三角形元)** @234

给定三角形 $K$，其 3 个顶点 $A_i=(x_i,y_i)$，$i=1,2,3$ 按逆时针排列。在 $K$ 上构造线性插值函数

$$U(x,y)=ax+by+c,\tag{5.1.10}$$

使得 $U(A_i)=u_i$，$i=1,2,3$，则系数 $a,b,c$ 满足方程

$$\begin{cases}ax_1+by_1+c=u_1,\\ ax_2+by_2+c=u_2,\\ ax_3+by_3+c=u_3.\end{cases}$$

**命题 (线性插值函数的系数与面积)** @235

由此可得

$$a=\frac{1}{2|K|}\begin{vmatrix}u_1&y_1&1\\ u_2&y_2&1\\ u_3&y_3&1\end{vmatrix},\quad b=\frac{1}{2|K|}\begin{vmatrix}x_1&u_1&1\\ x_2&u_2&1\\ x_3&u_3&1\end{vmatrix},\quad c=\frac{1}{2|K|}\begin{vmatrix}x_1&y_1&u_1\\ x_2&y_2&u_2\\ x_3&y_3&u_3\end{vmatrix},$$

其中

$$|K|=\frac{1}{2}\begin{vmatrix}x_1&y_1&1\\ x_2&y_2&1\\ x_3&y_3&1\end{vmatrix}$$

为三角形 $K$ 的面积。由 $|K|\neq0$ 知上述方程唯一可解。

**定义 (面积坐标)** @235

将 $a,b,c$ 的表达式代入 (5.1.10) 式，即得三角形 $K$ 上的线性插值函数

$$U(x,y)=u_1\lambda_1+u_2\lambda_2+u_3\lambda_3,\tag{5.1.11}$$

其中

$$\lambda_1=\frac{1}{2|K|}\begin{vmatrix}1&x&y\\ 1&x_2&y_2\\ 1&x_3&y_3\end{vmatrix},\tag{5.1.12}$$

$\lambda_2$ 和 $\lambda_3$ 的表达式可通过轮换脚标得到。

**注 5.1.2 (线性插值基函数)** @235

在上式中分别取 $U(x,y)=1,x,y$，易见

$$\begin{cases}\lambda_1+\lambda_2+\lambda_3=1,\\ x_1\lambda_1+x_2\lambda_2+x_3\lambda_3=x,\\ y_1\lambda_1+y_2\lambda_2+y_3\lambda_3=y.\end{cases}\tag{5.1.13}$$

因此 $\lambda_i$（$i=1,2,3$）构成三角形 $K$ 上的一组线性插值基函数，满足 $\lambda_i(A_j)=\delta_{ij}$（$i,j=1,2,3$）。

**注 5.1.3 (面积坐标)** @235

设 $P(x,y)$ 为三角形内任意一点，由点 $P$ 向 3 个顶点 $A_1,A_2,A_3$ 分别引直线，将三角形分成三部分 $PA_2A_3$，$PA_3A_1$，$PA_1A_2$，相应的面积分别记为 $|K_1|,|K_2|,|K_3|$，则 $\lambda_1=|K_1|/|K|$，$\lambda_2=|K_2|/|K|$，$\lambda_3=|K_3|/|K|$。因此 $\lambda_i$（$i=1,2,3$）又称为点 $P(x,y)$ 的面积坐标。

**注 5.1.4 (重心坐标)** @236

设在 $K$ 的 3 个顶点 $A_i$ 上，分别放置质量为 $\lambda_i$ 的质点，$\lambda_1+\lambda_2+\lambda_3=1$，则此质点系的重心为 $P(x,y)$。因此 $\lambda_i$（$i=1,2,3$）也称为点 $P(x,y)$ 的重心坐标。

**命题 (面积坐标的积分公式)** @236

在计算有限元刚度矩阵时，通常要用到以下的积分公式：

$$\int_K\lambda_1^{p_1}\lambda_2^{p_2}\lambda_3^{p_3}\,\mathrm{d}x\mathrm{d}y=2|K|\frac{p_1!p_2!p_3!}{(p_1+p_2+p_3+2)!}.\tag{5.1.14}$$

#### 5.1.3 单元刚度矩阵和质量矩阵 @236

**定义 (单元刚度矩阵)** @236

由定义可知 $k_{ij}=\int_\Omega\nabla\varphi_j\cdot\nabla\varphi_i\,\mathrm{d}x\mathrm{d}y=\sum_K\int_K\nabla\varphi_j\cdot\nabla\varphi_i\,\mathrm{d}x\mathrm{d}y$。记单元刚度矩阵为 $\boldsymbol{K}^K=(k_{ij}^K)_{3\times3}$，对线性三角形元有

$$k_{ij}^K=\int_K\nabla\lambda_j\cdot\nabla\lambda_i\,\mathrm{d}x\mathrm{d}y.\tag{5.1.17}$$

**定义 (参考单元)** @237

在参考单元 $\hat K$ 中，$\hat{\boldsymbol{x}}_1=(1,0)^{\mathrm{T}}$，$\hat{\boldsymbol{x}}_2=(0,1)^{\mathrm{T}}$，$\hat{\boldsymbol{x}}_3=(0,0)^{\mathrm{T}}$ 为其顶点。

**构造 (参考单元到单元的仿射变换)** @237

设从参考单元 $\hat K$ 到单元 $K$ 的仿射变换为 $\boldsymbol{x}=\boldsymbol{F}(\hat{\boldsymbol{x}})=\boldsymbol{B}\hat{\boldsymbol{x}}+\boldsymbol{b}$，其中

$$\boldsymbol{B}=\begin{pmatrix}x_1-x_3&x_2-x_3\\ y_1-y_3&y_2-y_3\end{pmatrix},\quad \boldsymbol{b}=(x_3,y_3)^{\mathrm{T}}.$$

定义 $\hat u(\hat{\boldsymbol{x}})=u(\boldsymbol{F}(\hat{\boldsymbol{x}}))$，则 $\hat\nabla\hat u=\boldsymbol{B}^{\mathrm{T}}\nabla u$，$\mathrm{d}x\mathrm{d}y=\det(\boldsymbol{B})\,\mathrm{d}\hat x\mathrm{d}\hat y$。

**命题 (参考单元上的刚度矩阵)** @237

由此可得

$$\begin{aligned}k_{ij}^K&=\int_{\hat K}(\boldsymbol{B}^{-\mathrm{T}}\hat\nabla\hat\lambda_j)\cdot(\boldsymbol{B}^{-\mathrm{T}}\hat\nabla\hat\lambda_i)\det(\boldsymbol{B})\,\mathrm{d}\hat x\mathrm{d}\hat y\\&=\frac{1}{2}\det(\boldsymbol{B})(\boldsymbol{B}^{-\mathrm{T}}\hat\nabla\hat\lambda_j)\cdot(\boldsymbol{B}^{-\mathrm{T}}\hat\nabla\hat\lambda_i).\end{aligned}\tag{5.1.18}$$

**命题 (参考单元上的面积坐标梯度)** @237

在参考单元中 $\hat\lambda_1=\hat x$，$\hat\lambda_2=\hat y$，$\hat\lambda_3=1-\hat x-\hat y$，从而

$$\hat\nabla\hat\lambda_1=\begin{pmatrix}1\\0\end{pmatrix},\quad \hat\nabla\hat\lambda_2=\begin{pmatrix}0\\1\end{pmatrix},\quad \hat\nabla\hat\lambda_3=\begin{pmatrix}-1\\-1\end{pmatrix}.\tag{5.1.19}$$

结合 (5.1.18) 和 (5.1.19) 即可算出单元刚度矩阵 $\boldsymbol{K}^K$。

**定义 (单元质量矩阵)** @237

记 $\boldsymbol{M}^K=(m_{ij}^K)_{3\times3}$ 为单元质量矩阵，其中

$$m_{ij}^K=\int_K\lambda_j\lambda_i\,\mathrm{d}x\mathrm{d}y.\tag{5.1.20}$$

由 (5.1.14) 式即可算出 $\boldsymbol{M}^K$。

#### 5.1.4 边界条件处理 @237

**定义 (第一边值问题)** @237

首先考虑第一边值问题

$$-\Delta u+u=f,\quad \text{在 }\Omega\text{ 内},\tag{5.1.21}$$

$$u=g,\quad \text{在 }\partial\Omega\text{ 上}.\tag{5.1.22}$$

**命题 (第一边值条件的处理)** @237

设内点的编号为 $1,2,\cdots,n_1$，边界点的编号为 $n_1+1,n_1+2,\cdots,n_1+n_2$，则有限元方程为

$$\sum_{j=1}^{n_1}a(\varphi_j,\varphi_i)u_j=\langle f,\varphi_i\rangle-\sum_{j=n_1+1}^{n_1+n_2}a(\varphi_j,\varphi_i)g_j,\quad i=1,2,\cdots,n_1,$$

其中 $g_j=g(x_j,y_j)$，$j=n_1+1,n_1+2,\cdots,n_1+n_2$。

**定义 (第二类与第三类边值条件)** @237

第二类边值条件为

$$\frac{\partial u}{\partial n}=g,\quad \text{在 }\partial\Omega\text{ 上},\tag{5.1.23}$$

第三类边值条件为

$$\frac{\partial u}{\partial n}+\alpha u=g,\quad \text{在 }\partial\Omega\text{ 上}.\tag{5.1.24}$$

**构造 (自然边界条件的处理)** @237

第二、三类边值条件是自然边界条件，只需将双线性型分别修改为

$$\begin{aligned}a(u,v)&=\int_\Omega(\nabla u\cdot\nabla v+uv)\,\mathrm{d}x\mathrm{d}y &&\text{（第二类）},\\ a(u,v)&=\int_\Omega(\nabla u\cdot\nabla v+uv)\,\mathrm{d}x\mathrm{d}y+\int_{\partial\Omega}\alpha uv\,\mathrm{d}s &&\text{（第三类）},\end{aligned}$$

右端相应修改为 $\int_\Omega fv\,\mathrm{d}x\mathrm{d}y+\int_{\partial\Omega}gv\,\mathrm{d}s$。

**注 5.1.5 (混合边值条件)** @237

设边界 $\partial\Omega=\Gamma_D\cup\Gamma_N$，在 $\Gamma_D$ 上给出第一边值条件，在 $\Gamma_N$ 上给出第二或第三边值条件。此时可分别对 $\Gamma_D$ 和 $\Gamma_N$ 采用以上方法处理，并将 $\Gamma_D$ 和 $\Gamma_N$ 的交点取为剖分节点，且作第一边值点处理。

#### 习题（p238）

**习题 5.1.4-1 (三角形单元矩阵计算)** @238

设三角形 $K$ 的 3 个顶点为 $A_i=(x_i,y_i)$，$i=1,2,3$，计算 $K$ 上的单元刚度矩阵 $\boldsymbol{K}^K$ 和单元质量矩阵 $\boldsymbol{M}^K$。

**习题 5.1.4-2 (第二三类边值有限元方程)** @238

对第二类边值条件 (5.1.23) 和第三类边值条件 (5.1.24)，给出相应的有限元方程。

### 5.2 Lagrange 型单元（p238–246）

**定义 (Lagrange型单元)** @238

在构造单元上的插值多项式时，如果只用到单元节点上的函数值而未用到函数的导数值，这样的单元称为 Lagrange 型单元。

#### 5.2.1 Lagrange型三角形元 @239

**定义 (二元 n 次多项式)** @239

二元 $n$ 次多项式

$$P_n(x,y)=\sum_{i+j=0}^{n}a_{ij}x^iy^j$$

在面积坐标下可以表示为以下关于 $\lambda_1,\lambda_2,\lambda_3$ 的齐次多项式：

$$P_n(\lambda_1,\lambda_2,\lambda_3)=\sum_{|\alpha|=n}b_\alpha\lambda_1^{\alpha_1}\lambda_2^{\alpha_2}\lambda_3^{\alpha_3},$$

其中 $\alpha=(\alpha_1,\alpha_2,\alpha_3)\in\mathbf{N}^3$，$|\alpha|=\alpha_1+\alpha_2+\alpha_3$。

**注 5.2.1 (自由度的个数)** @239

记 $\#\{P_n\}$ 为自由度的个数，二元 $n$ 次多项式一共有 $\#\{P_n\}=\frac{1}{2}(n+1)(n+2)$ 个自由度。对于 Lagrange 型三角形元，在每个节点上只有一个自由度，所以 $n$ 次三角形元有 $\#\{P_n\}$ 个节点与之对应。

**命题 (线性三角形元插值多项式)** @239

当 $n=1$ 时，$\#\{P_1\}=3$，只需在 3 个顶点处给定插值条件 $P_1(A_1)=u_1$，$P_1(A_2)=u_2$，$P_1(A_3)=u_3$，即得线性三角形元插值多项式

$$P_1(\lambda_1,\lambda_2,\lambda_3)=u_1\lambda_1+u_2\lambda_2+u_3\lambda_3,\tag{5.2.1}$$

此即 (5.1.11) 式。

**定义 (二次三角形元插值多项式)** @239

当 $n=2$ 时，$\#\{P_2\}=6$。设二次三角形元插值多项式为

$$P_2(\lambda_1,\lambda_2,\lambda_3)=a_1\lambda_1^2+a_2\lambda_2^2+a_3\lambda_3^2+a_4\lambda_2\lambda_3+a_5\lambda_3\lambda_1+a_6\lambda_1\lambda_2,\tag{5.2.2}$$

给定插值条件 $P_2(A_i)=u_i$（$i=1,2,3$），$P_2(A_{ij})=u_{ij}$（$1\leqslant i\neq j\leqslant3$）。

**命题 (二次三角形元插值条件)** @240

将上述插值条件代入 (5.2.2) 式，解得 $a_4=4u_{23}-(u_2+u_3)$，$a_5=4u_{31}-(u_3+u_1)$，$a_6=4u_{12}-(u_1+u_2)$，从而二次三角形元插值多项式为

$$\begin{aligned}P_2(\lambda_1,\lambda_2,\lambda_3)={}&u_1\lambda_1(2\lambda_1-1)+u_2\lambda_2(2\lambda_2-1)+u_3\lambda_3(2\lambda_3-1)\\ &+4u_{23}\lambda_2\lambda_3+4u_{31}\lambda_3\lambda_1+4u_{12}\lambda_1\lambda_2.\end{aligned}\tag{5.2.3}$$

**命题 (二次三角形元基函数)** @240

对应于顶点 $A_i$（$i=1,2,3$）的二次三角形元插值基函数为 $\varphi_i=\lambda_i(2\lambda_i-1)$；对应于边中点 $A_{ij}$（$1\leqslant i\neq j\leqslant3$）的二次三角形元插值基函数为

$$\varphi_{ij}=4\lambda_i\lambda_j,\quad 1\leqslant i\neq j\leqslant3.$$

**注 5.2.2 (高次三角形元的节点与基函数)** @240

为了确定二元 $n$ 次多项式 $P_n$，分别取 $A_\alpha=(\alpha_1/n,\alpha_2/n,\alpha_3/n)$ 作为插值节点，这样的节点刚好是 $\#\{P_n\}$ 个。对应于这些节点的插值基函数为

$$\varphi_\alpha(\lambda_1,\lambda_2,\lambda_3)=\prod_{i=1}^{3}\left(\frac{1}{\alpha_i!}\prod_{k=0}^{\alpha_i-1}(n\lambda_i-k)\right),\tag{5.2.4}$$

其中 $\alpha=(\alpha_1,\alpha_2,\alpha_3)$ 是如前定义的三重指标。

**定义 (三次三角形元的插值条件)** @241

当 $n=3$ 时，$\#\{P_3\}=10$，在三角形顶点 $A_i$（$i=1,2,3$）、三条边的三等分点 $A_{iij}$（$i\neq j$）以及重心 $A_0$ 给定插值条件：$P_3(A_i)=u_i$，$P_3(A_{iij})=u_{iij}$，$P_3(A_0)=u_0$。

**命题 (三次三角形元基函数)** @241

由注 5.2.2 可知，对应于顶点 $A_i$（$i=1,2,3$）的三次三角形元插值基函数为 $\varphi_i=\frac{1}{2}\lambda_i(3\lambda_i-1)(3\lambda_i-2)$；对应于边三等分点 $A_{iij}$（$1\leqslant i\neq j\leqslant3$）的基函数为 $\varphi_{iij}=\frac{9}{2}\lambda_i\lambda_j(3\lambda_i-1)$；对应于重心 $A_0$ 的基函数为 $\varphi_0=27\lambda_1\lambda_2\lambda_3$。

**命题 (三次三角形元插值多项式)** @241

因此三次三角形元插值多项式可以表示为

$$\begin{aligned}P_3(\lambda_1,\lambda_2,\lambda_3)={}&\sum_{i=1}^{3}\frac{1}{2}\lambda_i(3\lambda_i-1)(3\lambda_i-2)u_i\\ &+\sum_{i\neq j}\frac{9}{2}\lambda_i\lambda_j(3\lambda_i-1)u_{iij}+27\lambda_1\lambda_2\lambda_3u_0.\end{aligned}\tag{5.2.5}$$

**注 5.2.3 (内节点与不完全插值)** @242

在 Lagrange 型三角形元中，外节点数为 $3n$，内节点数为 $(n-1)(n-2)/2$。因此当插值多项式次数增加时，内节点数将迅速增加。在不影响插值函数连续性的前提下，可以消去内节点处的自由度，采用不完全的 $n$ 次插值多项式。

**构造 (不完全三次三角形元)** @242

构造不完全三次三角形元时去掉重心 $A_0$ 处的插值条件，并要求插值精确到二次多项式，以唯一确定三次多项式；此时插值误差精度不变，可在减少自由度的同时保持原有误差阶。标准基函数为

$$\tilde\varphi_i=\frac{1}{2}\lambda_i(3\lambda_i-1)(3\lambda_i-2)-\frac{9}{2}\lambda_1\lambda_2\lambda_3,\quad i=1,2,3,$$

$$\tilde\varphi_{iij}=\frac{9}{2}\lambda_i\lambda_j(3\lambda_i-1)+\frac{27}{4}\lambda_1\lambda_2\lambda_3,\quad 1\leqslant i\neq j\leqslant3.$$

#### 5.2.2 Lagrange型矩形元 @242

**定义 (矩形单元的坐标变换)** @242

给定矩形单元 $K=\{(x,y)\mid x_1\leqslant x\leqslant x_2,\ y_1\leqslant y\leqslant y_2\}$，作坐标变换

$$\xi=(x-x_0)/h_x,\quad \eta=(y-y_0)/h_y,\tag{5.2.6}$$

其中 $(x_0,y_0)$ 为矩形 $K$ 的中心坐标，$2h_x$ 和 $2h_y$ 分别为矩形 $K$ 的长和宽，则 $K$ 变换为 $(\xi,\eta)$ 平面上的标准正方形 $[-1,1]\times[-1,1]$。

**定义 (双线性矩形元)** @243

双线性元插值多项式为 $P_{1,1}=a_0+a_1\xi+a_2\eta+a_3\xi\eta$，一共有 4 个自由度，在 $K$ 的 4 个顶点处给定插值条件：

$$P_{1,1}(A_{ij})=u_{ij},\quad i,j=-1,1.$$

**定义 (一维线性元基函数)** @243

一维线性元插值基函数为

$$\lambda_{-1}(\xi)=\frac{1}{2}(1-\xi),\quad \lambda_1(\xi)=\frac{1}{2}(1+\xi),\tag{5.2.7}$$

**命题 (双线性矩形元插值多项式)** @243

可得双线性元插值多项式为

$$P_{1,1}(\xi,\eta)=u_{-1,-1}\varphi_{-1,-1}+u_{1,-1}\varphi_{1,-1}+u_{-1,1}\varphi_{-1,1}+u_{1,1}\varphi_{1,1},\tag{5.2.8}$$

其中 $\varphi_{ij}$ 为如下定义的基函数：

$$\varphi_{ij}(\xi,\eta)=\lambda_i(\xi)\lambda_j(\eta),\quad i,j=-1,1.\tag{5.2.9}$$

**注 5.2.4 (原坐标下的双线性元基函数)** @244

通过坐标变换 (5.2.6)，可得原始坐标系下双线性元插值多项式

$$P_{1,1}(x,y)=u_{-1,-1}\varphi_{-1,-1}+u_{1,-1}\varphi_{1,-1}+u_{-1,1}\varphi_{-1,1}+u_{1,1}\varphi_{1,1},$$

其中

$$\begin{aligned}\varphi_{-1,-1}(x,y)&=\frac{(x-x_2)(y-y_2)}{(x_1-x_2)(y_1-y_2)},&\varphi_{1,-1}(x,y)&=\frac{(x-x_1)(y-y_2)}{(x_2-x_1)(y_1-y_2)},\\ \varphi_{-1,1}(x,y)&=\frac{(x-x_2)(y-y_1)}{(x_1-x_2)(y_2-y_1)},&\varphi_{1,1}(x,y)&=\frac{(x-x_1)(y-y_1)}{(x_2-x_1)(y_2-y_1)}.\end{aligned}$$

**定义 (双二次矩形元)** @244

双二次元插值多项式一共有 9 个自由度，一般取矩形的 4 个顶点、4 个边中点以及矩形中心为插值节点，即 $P_{2,2}(A_{ij})=u_{ij}$（$i,j=-1,0,1$）。由一维二次元插值基函数

$$\lambda_{-1}(\xi)=\frac{1}{2}\xi(\xi-1),\quad \lambda_0(\xi)=1-\xi^2,\quad \lambda_1(\xi)=\frac{1}{2}\xi(\xi+1),\tag{5.2.10}$$

可得双二次元插值多项式为

$$P_{2,2}(\xi,\eta)=\sum_{i,j\in\{-1,0,1\}}u_{ij}\varphi_{ij},\quad \varphi_{ij}(\xi,\eta)=\lambda_i(\xi)\lambda_j(\eta).\tag{5.2.11}$$

**构造 (不完全双二次矩形元)** @245

类似地可构造双三次或更高次矩形单元。为减少求解自由度，可去掉矩形中心处的插值条件，在双二次插值多项式中去掉 $\xi^2\eta^2$ 项，得 8 个节点的不完全双二次元，其基函数为

$$\begin{aligned}\tilde\varphi_{ij}(\xi,\eta)&=\frac{1}{4}(1+i\xi)(1+j\eta)(i\xi+j\eta-1), && i,j=-1,1,\\ \tilde\varphi_{ij}(\xi,\eta)&=\frac{1}{2}(1-\xi^2)(1+j\eta), && i=0,\ j=-1,1,\\ \tilde\varphi_{ij}(\xi,\eta)&=\frac{1}{2}(1+i\xi)(1-\eta^2), && i=-1,1,\ j=0.\end{aligned}$$

#### 5.2.3 有限元定义 @246

**定义 5.2.5 (有限元的三元组)** @246

有限元是满足下列条件的三元组 $(K,\mathcal{P},\mathcal{N})$：

1. $K$ 是 $\mathbf{R}^n$ 中具有 Lipschitz 边界的非空闭子集（单元）；2. $\mathcal{P}$ 是定义在 $K$ 上的有限维实值函数空间（形函数空间）；3. $\mathcal{N}=\{N_1,N_2,\cdots,N_n\}$ 是 $\mathcal{P}'$ 上的一组基（节点变量或自由度）。

**命题 (自由度与基函数)** @246

一般地，存在 $n$ 个函数 $p_i\in\mathcal{P}$（$1\leqslant i\leqslant n$），满足

$$\mathcal{N}_i(p_j)=\delta_{ij},\quad \forall\,1\leqslant i,j\leqslant n,\tag{5.2.12}$$

则

$$p=\sum_{i=1}^{n}\mathcal{N}_i(p)p_i,\quad \forall p\in\mathcal{P}.\tag{5.2.13}$$

此时，$\{\mathcal{N}_i,1\leqslant i\leqslant n\}$ 称为有限元的自由度，$\{p_i,1\leqslant i\leqslant n\}$ 称为有限元的基函数。

**例 (线性三角形元的自由度集)** @246

对于线性三角形元，$K$ 是三角形区域，$\mathcal{P}$ 是线性多项式空间，

$$\mathcal{N}=\{p(A_i),1\leqslant i\leqslant3\},\quad A_i\text{ 是 }K\text{ 的 3 个顶点}.\tag{5.2.14}$$

**例 (二次三角形元的自由度集)** @246

对于二次三角形元，$K$ 是三角形区域，$\mathcal{P}$ 是二次多项式空间，

$$\mathcal{N}=\{p(A_i),1\leqslant i\leqslant3;\ p(A_{ij}),1\leqslant i<j\leqslant3\},\quad A_{ij}\text{ 是边 }A_iA_j\text{ 的中点}.\tag{5.2.15}$$

**例 (双线性矩形元的自由度集)** @246

对于双线性矩形元，$K$ 是矩形区域，$\mathcal{P}$ 是双线性多项式空间，

$$\mathcal{N}=\{p(A_{ij}),i,j=-1,1\},\quad A_{ij}\text{ 是 }K\text{ 的 4 个顶点}.\tag{5.2.16}$$

#### 习题（p242–246）

**习题 5.2.1-1 (自由度个数证明)** @242

证明：$\#\{P_n\}=\frac{1}{2}(n+1)(n+2)$。

**习题 5.2.1-2 (一般插值基函数推导)** @242

推导 $P_n$ 的插值基函数表达式 (5.2.4)。

**习题 5.2.1-3 (不完全三次元基函数验证)** @242

设 $P_3'$ 为不完全三次三角形元插值多项式空间，其定义如下

$$P_3'=\{p\in P_3,\ \phi(p)=0\},$$

其中约束函数

$$\phi(p)=12p(A_0)+2\sum_{i=1}^3 p(A_i)-3\sum_{i\ne j}p(A_{iij}).$$

对 $P_3'$ 验证其插值基函数的表达式。

**习题 5.2.1-4 (二次多项式空间包含关系)** @242

对于 $p\in P_2$，Taylor 展开精确到二阶项，由此证明：$P_2\subset P_3'$。

**习题 5.2.1-5 (不完全三次元连续性)** @242

证明：不完全三次三角形元也是 $C^0$ 元。

**习题 5.2.2-1 (一维线性基函数推导)** @245

对标准区间 $I=[-1,1]$，用待定系数法推导一维线性元基函数表达式为 (5.2.7) 式。

**习题 5.2.2-2 (一维二次基函数推导)** @245

对标准区间 $I=[-1,1]$，用待定系数法推导一维二次元基函数表达式为 (5.2.10) 式。

**习题 5.2.2-3 (不完全双二次元基函数验证)** @245

设 $Q_2'$ 为不完全双二次矩形元插值多项式空间，其定义如下

$$Q_2'=\{p\in Q_2,\ \phi(p)=0\},$$

其中约束函数

$$\phi(p)=4p(A_{00})+\sum_{i,j=-1,1}p(A_{ij})-2\sum_{\substack{i=0,\,j=\pm1\\ i=\pm1,\,j=0}}p(A_{ij}).$$

对 $Q_2'$ 验证其插值基函数的表达式。

**习题 5.2.2-4 (二次多项式空间包含关系)** @246

利用二次函数 Taylor 展开证明：$P_2\subset Q_2'$。

**习题 5.2.2-5 (不完全双二次基函数推导)** @246

在双二次多项式空间 $Q_2$ 中去掉 $\xi^2\eta^2$ 项，用待定系数法给出 $Q_2'$ 的插值基函数。

**习题 5.2.2-6 (不完全双二次元连续性)** @246

证明：不完全双二次矩形元也是 $C^0$ 元。

### 5.3 Hermite 型单元（p247–251）

**定义 (Hermite型单元)** @247

在构造单元上的插值多项式时，除了利用节点处的函数值以外，如果还利用函数的导数值，这样的单元就是 Hermite 型单元。

#### 5.3.1 Hermite型三角形元 @247

**定义 (三次Hermite三角形元的插值条件)** @247

以三次 Hermite 元为例，取三角形 3 个顶点 $A_i$（$i=1,2,3$）的函数值和一阶导数值，以及重心 $A_0$ 处的函数值作为插值条件：

$$P_3(A_i)=u_i,\quad \frac{\partial P_3}{\partial x}(A_i)=u_{x,i},\quad \frac{\partial P_3}{\partial y}(A_i)=u_{y,i},\quad P_3(A_0)=u_0.$$

**定义 (三次Hermite元插值多项式)** @247

设三次 Hermite 元插值多项式为

$$\begin{aligned}P_3(\lambda_1,\lambda_2,\lambda_3)={}&a_1\lambda_1^3+a_2\lambda_2^3+a_3\lambda_3^3+a_4\lambda_1^2\lambda_2+a_5\lambda_1\lambda_2^2+a_6\lambda_2^2\lambda_3\\ &+a_7\lambda_2\lambda_3^2+a_8\lambda_3^2\lambda_1+a_9\lambda_3\lambda_1^2+a_{10}\lambda_1\lambda_2\lambda_3,\end{aligned}\tag{5.3.1}$$

其中 $\lambda_i$ 为面积坐标。

**定义 (坐标记号)** @248

记 $\xi_i=x_j-x_k$，$\eta_i=y_j-y_k$，其中 $(i,j,k)$ 为 $(1,2,3)$ 的逆时针轮换。由 (5.1.13) 式可得 $\frac{\partial x}{\partial\lambda_1}=x_1-x_3=-\xi_2$，$\frac{\partial y}{\partial\lambda_1}=y_1-y_3=-\eta_2$，$\frac{\partial x}{\partial\lambda_2}=x_2-x_3=\xi_1$，$\frac{\partial y}{\partial\lambda_2}=y_2-y_3=\eta_1$。

**命题 (面积坐标下的导数插值条件)** @248

由链式法则，关于导数的插值条件可以改写为

$$\frac{\partial P_3}{\partial\lambda_1}(A_i)=u_{\lambda_1,i}=-\xi_2u_{x,i}-\eta_2u_{y,i},\tag{5.3.2}$$

$$\frac{\partial P_3}{\partial\lambda_2}(A_i)=u_{\lambda_2,i}=\xi_1u_{x,i}+\eta_1u_{y,i}.\tag{5.3.3}$$

**命题 (三次Hermite元插值多项式)** @248

代入 (5.3.1) 式计算可得

$$P_3(\lambda_1,\lambda_2,\lambda_3)=\sum_{i=1}^{3}\bigl(u_i\hat{\mu}_i+u_{\lambda_1,i}\hat{\varphi}_i+u_{\lambda_2,i}\hat{\psi}_i\bigr)+u_0\hat{\mu}_0,\tag{5.3.4}$$

**定义 (面积坐标基函数)** @248

其中 $\hat{\mu}_i=\lambda_i^2(3-2\lambda_i)-7\lambda_1\lambda_2\lambda_3$，$\hat{\mu}_0=27\lambda_1\lambda_2\lambda_3$（$i=1,2,3$），且

$$\hat{\varphi}_1=\lambda_1(2\lambda_2\lambda_3-\lambda_1\lambda_2-\lambda_1\lambda_3),\quad \hat{\varphi}_2=\lambda_1\lambda_2(\lambda_2-\lambda_3),\quad \hat{\varphi}_3=\lambda_1\lambda_3(\lambda_3-\lambda_2),$$

$$\hat{\psi}_1=\lambda_2\lambda_1(\lambda_1-\lambda_3),\quad \hat{\psi}_2=\lambda_2(2\lambda_3\lambda_1-\lambda_2\lambda_1-\lambda_2\lambda_3),\quad \hat{\psi}_3=\lambda_2\lambda_3(\lambda_3-\lambda_1).$$

**命题 (三次Hermite元插值多项式（物理导数形式）)** @248

最后将 (5.3.2) 式和 (5.3.3) 式代入 (5.3.4) 式，得三次 Hermite 元插值多项式为

$$P_3(\lambda_1,\lambda_2,\lambda_3)=\sum_{i=1}^{3}\bigl(u_i\mu_i+u_{x,i}\varphi_i+u_{y,i}\psi_i\bigr)+u_0\mu_0,\tag{5.3.5}$$

其中 $\mu_i=\hat{\mu}_i$，$\mu_0=\hat{\mu}_0$，$\varphi_i=-\xi_2\hat{\varphi}_i+\xi_1\hat{\psi}_i$，$\psi_i=-\eta_2\hat{\varphi}_i+\eta_1\hat{\psi}_i$（$i=1,2,3$）。

**命题 (三次Hermite元的基函数)** @248

对任意 $i=1,2,3$，插值多项式 (5.3.5) 中的基函数为 $\mu_i=\lambda_i^2(3-2\lambda_i)-7\lambda_1\lambda_2\lambda_3$，$\mu_0=27\lambda_1\lambda_2\lambda_3$，以及

$$\begin{aligned}\varphi_i&=\lambda_i\lambda_j(2\lambda_i+\lambda_j-1)(x_j-x_i)+\lambda_i\lambda_k(2\lambda_i+\lambda_k-1)(x_k-x_i),\\ \psi_i&=\lambda_i\lambda_j(2\lambda_i+\lambda_j-1)(y_j-y_i)+\lambda_i\lambda_k(2\lambda_i+\lambda_k-1)(y_k-y_i),\end{aligned}$$

其中 $(i,j,k)$ 为 $(1,2,3)$ 的逆时针轮换。

**注 5.3.1 (有限元方程规模)** @249

给定一个三角剖分，设其顶点数、边数和单元数分别为 $N_0,N_1,N_2$，由 Euler 公式可得

$$N_0:N_1:N_2\approx1:3:2.\tag{5.3.6}$$

对于三次 Lagrange 元，有限元方程规模为 $N_0+2N_1+N_2\approx9N_0$；而对于三次 Hermite 元，有限元方程规模仅有 $3N_0+N_2\approx5N_0$。

**构造 (Zienkiewicz元)** @249

同样可消去内节点处的自由度。去掉重心 $A_0$ 处的插值条件并要求插值精确到二次多项式，所得标准不完全三次 Hermite 元又称为 Zienkiewicz 元，其插值基函数为

$$\begin{aligned}\tilde{\mu}_i&=\lambda_i^2(3-2\lambda_i)+2\lambda_1\lambda_2\lambda_3,\\ \tilde{\varphi}_i&=\frac{1}{2}\lambda_i\lambda_j(1+\lambda_i-\lambda_j)(x_j-x_i)+\frac{1}{2}\lambda_i\lambda_k(1+\lambda_i-\lambda_k)(x_k-x_i),\\ \tilde{\psi}_i&=\frac{1}{2}\lambda_i\lambda_j(1+\lambda_i-\lambda_j)(y_j-y_i)+\frac{1}{2}\lambda_i\lambda_k(1+\lambda_i-\lambda_k)(y_k-y_i),\end{aligned}$$

其中 $i=1,2,3$，$(i,j,k)$ 为 $(1,2,3)$ 的逆时针轮换。

#### 5.3.2 Hermite型矩形元 @250

**定义 (双三次Hermite矩形元)** @250

取矩形的 4 个顶点 $A_{ij}$（$i,j=-1,1$）处的函数值、关于 $x$ 的导数值、关于 $y$ 的导数值以及关于 $x,y$ 的二阶导数值作为插值条件：

$$P_{3,3}(A_{ij})=u_{ij}^{(00)},\quad \frac{\partial P_{3,3}}{\partial x}(A_{ij})=u_{ij}^{(10)},\quad \frac{\partial P_{3,3}}{\partial y}(A_{ij})=u_{ij}^{(01)},\quad \frac{\partial^2 P_{3,3}}{\partial x\partial y}(A_{ij})=u_{ij}^{(11)}.$$

**定义 (一维三次Hermite基函数)** @250

利用一维三次 Hermite 元基函数

$$\lambda_{-1}^{(0)}(\xi)=\frac{1}{4}(1-\xi)^2(2+\xi),\quad \lambda_{1}^{(0)}(\xi)=\frac{1}{4}(1+\xi)^2(2-\xi),$$

$$\lambda_{-1}^{(1)}(\xi)=\frac{1}{4}(1-\xi)^2(1+\xi)h,\quad \lambda_{1}^{(1)}(\xi)=-\frac{1}{4}(1+\xi)^2(1-\xi)h,\tag{5.3.7}$$

这里 $2h$ 为一维有限元区间长度。

**定义 (双三次Hermite元插值多项式)** @250

对 (5.2.6) 式中给定的矩形单元 $K$，可构造二维双三次 Hermite 元插值多项式如下：

$$P_{3,3}(\xi,\eta)=\sum_{i,j=-1,1}\sum_{k,l=0,1}u_{ij}^{(kl)}\varphi_{ij}^{(kl)},\tag{5.3.8}$$

其中插值基函数定义为

$$\varphi_{ij}^{(kl)}(\xi,\eta)=\lambda_i^{(k)}(\xi)\lambda_j^{(l)}(\eta),\quad i,j=-1,1,\quad k,l=0,1.\tag{5.3.9}$$

**注 (Bogner-Fox-Schmit元)** @251

在 $\lambda_i^{(1)}(\xi)$ 和 $\lambda_j^{(1)}(\eta)$ 的定义中 $h$ 分别取为 $h_x$ 和 $h_y$。这种双三次 Hermite 元又称为 Bogner-Fox-Schmit 元。

**构造 (Adini矩形元)** @251

如果已知 4 个顶点处的函数值以及一阶导数值，而二阶导数值未知，在双三次多项式中去掉高次项 $\xi^3\eta^3,\xi^3\eta^2,\xi^2\eta^3,\xi^2\eta^2$，则可构造不完全的双三次 Hermite 元，其插值基函数为

$$\begin{aligned}\tilde{\varphi}_{ij}^{(00)}&=\frac{1}{8}(1+i\xi)(1+j\eta)(2+i\xi+j\eta-\xi^2-\eta^2),\\ \tilde{\varphi}_{ij}^{(10)}&=-\frac{1}{8}i(1+i\xi)(1+j\eta)(1-\xi^2)h_x,\\ \tilde{\varphi}_{ij}^{(01)}&=-\frac{1}{8}j(1+i\xi)(1+j\eta)(1-\eta^2)h_y,\quad i,j=-1,1.\end{aligned}$$

**注 (Adini元的精度)** @251

这种最简形式的矩形 Hermite 元又称为 Adini 元。Adini 元仍保持插值精确到三次多项式，其形函数空间也可看成由三次多项式空间 $P_3(K)$ 和 $\{\xi^3\eta,\xi\eta^3\}$ 张成的。

#### 习题（p249–252）

**习题 5.3.1-1 (三次Hermite插值公式推导)** @249

推导三次 Hermite 元插值公式 (5.3.4)。

**习题 5.3.1-2 (Zienkiewicz元基函数验证)** @249

设 $P_3''$ 为 Zienkiewicz 元插值多项式空间，其定义如下

$$P_3''=\{p\in P_3,\ \phi(p)=0\},$$

其中约束函数

$$\phi(p)=6p(A_0)-2\sum_{i=1}^3 p(A_i)+\sum_{i=1}^3\nabla p(A_i)\cdot(A_i-A_0).$$

对 $P_3''$ 验证其插值基函数的表达式。

**习题 5.3.1-3 (二次空间包含关系证明)** @249

利用二次函数 Taylor 展开证明：$P_2\subset P_3''$。

**习题 5.3.1-4 (Zienkiewicz元连续性)** @249

证明：Zienkiewicz 元是 $C^0$ 元。

**习题 5.3.2-1 (一维三次Hermite基函数推导)** @251

对区间 $I=[-1,1]$，用待定系数法推导一维三次 Hermite 元基函数表达式为 (5.3.7) 式。

**习题 5.3.2-2 (Adini元插值基函数推导)** @252

在 $P_3\oplus\{\xi^3\eta,\xi\eta^3\}$ 中，用待定系数法推导 Adini 元的插值基函数。

**习题 5.3.2-3 (Adini元连续性)** @252

证明：Adini 元是 $C^0$ 元。

### 5.4 数值算例（p252–257）

#### 5.4.1 一维边值问题 @252

**例 (一维两点边值问题)** @252

考虑区间 $I=[0,1]$ 上的两点边值问题

$$-u''-u=x,\quad \text{在}\ [0,1]\ \text{内},\tag{5.4.1}$$

$$u(0)=u(1)=0.\tag{5.4.2}$$

**定义 (变分形式)** @252

定义双线性型 $a(u,v)=\int_0^1(u'v'-uv)\,\mathrm{d}x$ 和线性泛函 $\langle f,v\rangle=\int_0^1 xv\,\mathrm{d}x$，则等价的变分问题为：求解 $u\in H_0^1(I)$，使得

$$a(u,v)=\langle f,v\rangle,\quad \forall v\in H_0^1(I).\tag{5.4.3}$$

**定义 (区间剖分)** @252

对区间 $I=[0,1]$ 作剖分

$$0=x_0<x_1<\cdots<x_{N-1}<x_N=1,\tag{5.4.4}$$

将 $I$ 分成 $N$ 个子区间：

$$I=\bigcup_{i=1}^{N}I_i,\qquad I_i=[x_{i-1},x_i],\tag{5.4.5}$$

并记子区间长度 $h_i=x_i-x_{i-1}$。

**定义 (分片线性有限元离散)** @252

设区间 $I$ 上的分片线性有限元空间为 $V_h\subset H_0^1(I)$，则有限元离散问题为：求解 $u_h\in V_h$，使得

$$a(u_h,v_h)=\langle f,v_h\rangle,\quad \forall v_h\in V_h.\tag{5.4.6}$$

**命题 (一维有限元方程)** @252

令 $\varphi_1,\varphi_2,\cdots,\varphi_{N-1}$ 为 $V_h$ 中的基函数，并设 $u_h=\sum_{j=1}^{N-1}u_j\varphi_j$，则 (5.4.6) 式即为

$$\sum_{j=1}^{N-1}a(\varphi_j,\varphi_i)u_j=\langle f,\varphi_i\rangle,\quad i=1,\cdots,N-1.\tag{5.4.7}$$

写成矩阵形式即 $\boldsymbol{L}\boldsymbol{u}=\boldsymbol{f}$，其中 $\boldsymbol{L}$ 称为刚度矩阵。

**定义 (一维线性有限元基函数)** @253

由基函数 $\varphi_i$ 的定义，当 $i=1,\cdots,N-1$ 时，

$$\varphi_i=\begin{cases}\dfrac{x-x_{i-1}}{h_i}, & \forall x\in I_i,\\[2mm] \dfrac{x_{i+1}-x}{h_{i+1}}, & \forall x\in I_{i+1},\\[2mm] 0, & \text{其他}.\end{cases}\tag{5.4.8}$$

**命题 (三对角刚度矩阵)** @253

在线性系统 (5.4.7) 的左端，当 $|i-j|>1$ 时 $a(\varphi_j,\varphi_i)=0$，即 $L_{ij}=0$。因此 $\boldsymbol{L}$ 是三对角矩阵，其主对角元为

$$\begin{aligned}L_{ii}&=\frac{1}{h_i^2}\int_{I_i}\bigl(1-(x-x_{i-1})^2\bigr)\,\mathrm{d}x+\frac{1}{h_{i+1}^2}\int_{I_{i+1}}\bigl(1-(x_{i+1}-x)^2\bigr)\,\mathrm{d}x\\ &=\frac{1}{h_i}+\frac{1}{h_{i+1}}-\frac{h_i}{3}-\frac{h_{i+1}}{3},\end{aligned}$$

次对角元为

$$L_{i-1,i}=\frac{1}{h_i^2}\int_{I_i}\bigl[-1-(x-x_{i-1})(x_i-x)\bigr]\,\mathrm{d}x=-\frac{1}{h_i}-\frac{h_i}{6}.$$

**命题 (右端项与精确解)** @253

本例的右端项为

$$F_i=\int_{I_i}x\,\frac{x-x_{i-1}}{h_i}\,\mathrm{d}x+\int_{I_{i+1}}x\,\frac{x_{i+1}-x}{h_{i+1}}\,\mathrm{d}x.$$

求解线性系统 (5.4.7) 即得有限元解 $u_h$；该边值问题的精确解为

$$u(x)=\frac{\sin x}{\sin 1}-x.\tag{5.4.9}$$

**注 (一维误差阶)** @253

当区间离散尺寸 $h$ 变化时，计算解的 $H^1$-误差随 $h$ 的变化趋势为 $O(h)$，$L^2$-误差随 $h$ 的变化趋势为 $O(h^2)$。

#### 5.4.2 二维边值问题 @255

**定义 (二维混合边值问题)** @255

在区域 $\Omega=[0,1]\times[0,1]$ 上考虑二阶椭圆方程混合边值问题

$$-\Delta u+u=0,\quad \text{在 }\Omega\text{ 内}.\tag{5.4.10}$$

**定义 (混合边界条件)** @255

边界条件为 Dirichlet 条件与 Neumann 条件：

$$u=g_1,\quad \text{在 }\Gamma_D\text{ 上},\tag{5.4.11}$$

$$\frac{\partial u}{\partial n}=g_2,\quad \text{在 }\Gamma_N\text{ 上},\tag{5.4.12}$$

其中 $\Gamma_D$ 为 Dirichlet 边界，$\Gamma_N$ 为 Neumann 边界。

**定义 (边界条件与精确解)** @255

边界条件 $g_1,g_2$ 由以下精确解给出：

$$u(x,y)=\mathrm{e}^{(x+y)/\sqrt{2}},\qquad (x,y)\in\Omega.\tag{5.4.13}$$

**例 (二维混合边值问题的有限元求解)** @255

在区域 $\Omega=[0,1]\times[0,1]$ 上，用三角剖分上的线性元求解上述混合边值问题，得到有限元解 $u_h$。用有限元方法求解二阶椭圆方程

$$-\nabla\cdot(c\nabla u)+au=f,\quad \text{在 }\Omega\text{ 内}.\tag{5.4.14}$$

本例取 $c=1.0$，$a=1.0$，$f=0.0$。

**注 (一般边界条件形式)** @257

可处理的一般 Dirichlet 边界条件为

$$hu=r,\tag{5.4.15}$$

一般的 Neumann 边界条件为

$$\boldsymbol{n}\cdot(c\nabla u)+qu=g.\tag{5.4.16}$$

**注 (二维误差阶)** @257

对于二维情形，当网格基本均匀时计算自由度 $N\sim O(1/h^2)$。$H^1$-误差随自由度的变化趋势为 $O(N^{-1/2})$，$L^2$-误差随自由度的变化趋势为 $O(N^{-1})$，即 $H^1$-误差为 $O(h)$，$L^2$-误差为 $O(h^2)$。

#### 习题（p253–258）

**习题 5.4.1-1 (一维两点边值问题求解)** @253

在区间 $I=(0,1)$ 上，用线性元求解两点边值问题：

$$-u''=f,\quad \text{在 }I\text{ 内},$$

$$u(0)=u(1)=0.$$

对区间 $I$ 作一致剖分，设单个区间长度为 $h$，计算刚度矩阵 $\boldsymbol{K}$ 的具体表达式，并将其与用三点差分格式所得的矩阵作比较。

**习题 5.4.1-2 (差分格式与修正有限元方程)** @254

对以上两点边值问题，对区间 $I$ 采用剖分 (5.4.4)，并用以下差分格式求解：

$$\frac{-2}{h_i+h_{i+1}}\left(\frac{U_{i+1}-U_i}{h_{i+1}}-\frac{U_i-U_{i-1}}{h_i}\right)=f(x_i).$$

证明：$\tilde{u}_h=\sum_{i=0}^{N}U_i\varphi_i$ 满足修正的线性有限元方程

$$a(\tilde{u}_h,v_h)=Q(fv_h),\quad \forall v_h\in V_h,$$

其中双线性型 $a(\cdot,\cdot)$ 和梯形积分公式 $Q(\cdot)$ 定义如下：

$$a(u,v)=\int_0^1u'v'\,\mathrm{d}x,\qquad Q(v)=\sum_{i=0}^{N}\frac{h_i+h_{i+1}}{2}v(x_i),$$

这里规定 $h_0=h_{N+1}=0$。

**习题 5.4.1-3 (混合边值问题线性元计算)** @254

计算实习：用线性元求解混合边值问题：

$$-u''+u=\left(\frac{\pi^2}{4}+1\right)\cos\frac{\pi x}{2},\quad \text{在 }(0,1)\text{ 内},$$

$$u(0)=1,\quad u'(1)=-\frac{\pi}{2}.$$

(1) 画出计算解 $u_h$ 的图像；

(2) 取剖分尺寸 $h=\frac{1}{2},\frac{1}{2^2},\frac{1}{2^3},\cdots$，将计算解 $u_h$ 与精确解 $u=\cos\frac{\pi x}{2}$ 作比较，画出解的 $H^1$-误差和 $L^2$-误差随 $h$ 的变化趋势。

**习题 5.4.2-1 (二维Poisson问题线性元)** @257

在区域 $\Omega=(0,1)^2$ 上求解 Poisson 方程第一类边值问题：

$$-\Delta u=f,\quad \text{在 }\Omega\text{ 内},$$

$$u=0,\quad \text{在 }\partial\Omega\text{ 上}.$$

对区域 $\Omega$ 作正方形网格一致剖分，设其边长为 $h$，然后将正方形沿 SW-NE 方向对角线划分为两个三角形单元。计算刚度矩阵 $\boldsymbol{K}$ 的具体表达式，并将其与用五点差分格式所得的矩阵作比较。

**习题 5.4.2-2 (双线性元九点格式推导)** @258

对上例中的正方形网格作一致剖分，用双线性矩形元求解，考察内部节点 $A_{ij}$ 与相邻八点的关系，推导离散方程的九点格式。

**习题 5.4.2-3 (Helmholtz方程混合边值计算)** @258

计算实习：在区域 $\Omega=(0,1)^2$ 上，用线性元求解 Helmholtz 方程混合边值问题：

$$\Delta u+k^2u=0,\quad \text{在 }\Omega\text{ 内},$$

$$\begin{aligned}&u(0,y)=1,\qquad \frac{\partial u}{\partial y}(x,\pm1)=0,\\ &\left(\frac{\partial u}{\partial x}-iku\right)(1,y)=0.\end{aligned}$$

(1) 令 $k=\pi$，利用 MATLAB PDE 工具箱求解以上问题，画出计算解 $u_h$ 的实部图像；

(2) 对初始网格一致加密，将计算解 $u_h$ 与精确解 $u=\mathrm{e}^{ikx}$ 作比较，画出解的 $H^1$-误差和 $L^2$-误差随网格自由度 $N$ 的变化趋势。

### 5.5 时间相关问题的计算（p258–265）

#### 5.5.1 抛物型方程 @258

**定义 (热传导方程)** @258

在 $\Omega\times[0,T]$ 内考虑热传导方程

$$\frac{\partial u}{\partial t}-\Delta u=f,\quad \text{在 }\Omega\times[0,T]\text{ 内}.\tag{5.5.1}$$

**定义 (热传导方程的初边值条件)** @258

方程 (5.5.1) 配以初值条件与齐次 Dirichlet 边界条件：

$$u(\cdot,0)=u_0,\quad \text{在 }\Omega\text{ 内},\tag{5.5.2}$$

$$u=0,\quad \text{在 }\partial\Omega\times[0,T]\text{ 上}.\tag{5.5.3}$$

**定义 (热传导方程的变分形式)** @258

在 (5.5.1) 两边同乘 $v\in H_0^1(\Omega)$ 并在 $\Omega$ 上积分，利用 Green 公式与边界条件得

$$\left\langle\frac{\partial u}{\partial t},v\right\rangle+a(u,v)=\langle f,v\rangle,\quad \forall v\in H_0^1(\Omega),\tag{5.5.4}$$

$$u(\cdot,0)=u_0.\tag{5.5.5}$$

**定义 (双线性型与对偶积)** @259

在变分形式 (5.5.4) 中，双线性型与对偶积分别定义为 $a(u,v)=\int_\Omega\nabla u\cdot\nabla v\,\mathrm{d}x\mathrm{d}y$，$\langle f,v\rangle=\int_\Omega fv\,\mathrm{d}x\mathrm{d}y$。

**定义 (热传导方程的半离散化方程)** @259

设 $V_h\subset H_0^1(\Omega)$ 为 $\Omega$ 上的有限元空间。求 $u_h(\cdot,t)\in V_h$，使得

$$\left(\frac{\partial u_h}{\partial t},v_h\right)+a(u_h,v_h)=\langle f,v_h\rangle,\quad \forall v_h\in V_h,\tag{5.5.6}$$

$$(u_h(\cdot,0),v_h)=(u_0,v_h),\quad \forall v_h\in V_h.\tag{5.5.7}$$

常微分方程 (5.5.6) 和 (5.5.7) 称为半离散化方程。

**命题 (半离散化方程的常微分方程组)** @259

设 $V_h$ 的基函数全体为 $\varphi_1,\varphi_2,\cdots,\varphi_n$，令 $u_h(\cdot,t)=\sum_{j=1}^n\mu_j(t)\varphi_j$，代入 (5.5.6) 并取 $v_h=\varphi_i$，得

$$\sum_{j=1}^n(\varphi_j,\varphi_i)\frac{\mathrm{d}\mu_j}{\mathrm{d}t}+\sum_{j=1}^n a(\varphi_j,\varphi_i)\mu_j=\langle f,\varphi_i\rangle,\quad i=1,2,\cdots,n.\tag{5.5.8}$$

初值条件由如下方程组给出：

$$\sum_{j=1}^n(\varphi_j,\varphi_i)\mu_j(0)=(u_0,\varphi_i),\quad i=1,2,\cdots,n.\tag{5.5.9}$$

**定义 (时间网格与记号)** @259

取时间步长 $\tau$，记 $t_n=n\tau$。$u_h^n$ 表示 $u(x,t)$ 在 $t=t_n$ 处的有限元逼近，$f^n$ 表示 $f(x,t)$ 在 $t_n$ 处的取值。

**算法 (向前Euler格式)** @259

对半离散化方程在时间方向作差分离散，得向前 Euler 全离散格式：

$$\frac{1}{\tau}(u_h^{n+1}-u_h^n,v_h)+a(u_h^n,v_h)=\langle f^n,v_h\rangle,\quad n=0,1,\cdots.\tag{5.5.10}$$

**算法 (向后Euler格式)** @259

向后 Euler 全离散格式为

$$\frac{1}{\tau}(u_h^{n+1}-u_h^n,v_h)+a(u_h^{n+1},v_h)=\langle f^{n+1},v_h\rangle,\quad n=0,1,\cdots.\tag{5.5.11}$$

**算法 (Crank-Nicolson格式)** @259

Crank-Nicolson 全离散格式为

$$\frac{1}{\tau}(u_h^{n+1}-u_h^n,v_h)+\frac{1}{2}a(u_h^{n+1}+u_h^n,v_h)=\langle f^{n+1/2},v_h\rangle,\quad n=0,1,\cdots.\tag{5.5.12}$$

**定义 (离散Laplace算子)** @260

定义离散 Laplace 算子 $\Delta_h:V_h\to V_h$ 如下：

$$-(\Delta_h u_h,v_h)=(\nabla u_h,\nabla v_h),\quad \forall v_h\in V_h.\tag{5.5.13}$$

**命题 (半离散方程的离散Laplace算子形式)** @260

由 (5.5.13)，半离散化格式 (5.5.6) 等价于 $\frac{\partial u_h}{\partial t}-\Delta_h u_h=f$，$u_h(0)=u_{0h}$；当 $f=0$ 时，解可形式上表示为 $u_h(t)=\mathrm{e}^{t\Delta_h}u_{0h}$。

**定义 (指数函数的有理函数逼近)** @260

设指数函数 $\mathrm{e}^z$ 有如下有理函数逼近：

$$\mathrm{e}^z=r(z)+O(|z|^{p+1}),\quad |z|\to 0.\tag{5.5.14}$$

**算法 (由有理逼近构造的时间离散格式)** @260

当 $f=0$ 时，利用 (5.5.14) 中的有理函数 $r$，方程的近似解可表示为

$$u_h^{n+1}=r(\tau\Delta_h)u_h^n,\quad n=0,1,\cdots,\tag{5.5.15}$$

$$u_h^0=u_{0h}.\tag{5.5.16}$$

**命题 (向后Euler格式的算子形式)** @260

在 (5.5.15) 中取 $r(z)=(1-z)^{-1}$，即得向后 Euler 格式

$$(I-\tau\Delta_h)u_h^{n+1}=u_h^n.\tag{5.5.17}$$

**命题 (Crank-Nicolson格式的算子形式)** @260

在 (5.5.15) 中取 $r(z)=\left(1+\frac{z}{2}\right)\left(1-\frac{z}{2}\right)^{-1}$，即得 Crank-Nicolson 格式

$$\left(I-\frac{\tau}{2}\Delta_h\right)u_h^{n+1}=\left(I+\frac{\tau}{2}\Delta_h\right)u_h^n.\tag{5.5.18}$$

**注 5.5.1 (格式精度与高阶构造)** @260

上述两种格式分别为一阶和二阶精度。还可借助指数函数 $\mathrm{e}^z$ 的其他有理函数近似（如 Padé 逼近）构造高精度离散格式。

**命题 (Crank-Nicolson格式的能量恒等式)** @260

在 (5.5.12) 中令 $v_h=u_h^{n+1}-u_h^n$，$f=0$，得

$$\frac{1}{\tau}\|u_h^{n+1}-u_h^n\|^2+\frac{1}{2}a(u_h^{n+1}+u_h^n,u_h^{n+1}-u_h^n)=0,\tag{5.5.19}$$

其中 $\|\cdot\|$ 为 $L^2$-范数。再由 $a(\cdot,\cdot)$ 的对称性，

$$a(u_h^{n+1}+u_h^n,u_h^{n+1}-u_h^n)=a(u_h^{n+1},u_h^{n+1})-a(u_h^n,u_h^n)=|u_h^{n+1}|_1^2-|u_h^n|_1^2.\tag{5.5.20}$$

**推论 (Crank-Nicolson格式的无条件稳定性)** @261

其中 $|\cdot|_1$ 为 $H^1$-半范数，$|v|_1=\|\nabla v\|$。将 (5.5.20) 代入 (5.5.19)，得

$$|u_h^{n+1}|_1\le|u_h^n|_1\le\cdots\le|u_h^0|_1.\tag{5.5.21}$$

从而 Crank-Nicolson 格式的稳定性成立。

**命题 (Euler格式的稳定性)** @261

向后 Euler 格式 (5.5.11) 无条件稳定，向前 Euler 格式 (5.5.10) 条件稳定。

**例 (热传导方程数值算例)** @261

在区域 $\Omega=[-5,5]\times[-5,5]$ 中求解热传导方程 (5.5.1) 和 (5.5.3)，初值 $u_0$ 与右端项 $f$ 由如下精确解给出：

$$u(x,t)=\mathrm{e}^{-[(x_1+2-t)^2+x_2^2]}.\tag{5.5.22}$$

用有限元方法求解抛物型方程

$$d\frac{\partial u}{\partial t}-\nabla\cdot(c\nabla u)+au=f,\quad \text{在 }\Omega\text{ 内},\tag{5.5.23}$$

取 $d=1.0$，$c=1.0$，$a=0.0$，试求其数值解。

#### 5.5.2 双曲型方程 @262

**定义 (波动方程)** @262

在 $\Omega\times[0,T]$ 内考虑波动方程

$$\frac{\partial^2 u}{\partial t^2}-\Delta u=f,\quad \text{在 }\Omega\times[0,T]\text{ 内}.\tag{5.5.24}$$

**定义 (波动方程的初值条件与边界条件)** @262

方程 (5.5.24) 的初值条件与齐次 Dirichlet 边界条件为

$$u(\cdot,0)=u_0,\quad u_t(\cdot,0)=u_1,\quad \text{在 }\Omega\text{ 内},\tag{5.5.25}$$

$$u=0,\quad \text{在 }\partial\Omega\times[0,T]\text{ 上}.\tag{5.5.26}$$

**定义 (波动方程的变分问题)** @262

与热传导方程类似，在方程两边同乘 $v(x)\in H_0^1(\Omega)$ 并在 $\Omega$ 上积分，由 Green 公式得

$$\left\langle\frac{\partial^2 u}{\partial t^2},v\right\rangle+a(u,v)=\langle f,v\rangle,\quad \forall v\in H_0^1(\Omega),\tag{5.5.27}$$

$$u(\cdot,0)=u_0,\quad u_t(\cdot,0)=u_1.\tag{5.5.28}$$

**定义 (波动方程的半离散化方程)** @262

设 $V_h\subset H_0^1(\Omega)$ 为有限元空间。求 $u_h(t)\in V_h$，使任给 $v_h\in V_h$ 有

$$\left(\frac{\partial^2 u_h}{\partial t^2},v_h\right)+a(u_h,v_h)=\langle f,v_h\rangle,\tag{5.5.29}$$

$$(u_h(\cdot,0),v_h)=(u_0,v_h),\quad \left(\frac{\partial u_h}{\partial t}(\cdot,0),v_h\right)=(u_1,v_h).\tag{5.5.30}$$

常微分方程 (5.5.29) 和 (5.5.30) 称为半离散化方程。

**命题 (波动方程半离散化的常微分方程组)** @262

取 $V_h$ 的一组基函数 $\varphi_1,\varphi_2,\cdots,\varphi_n$，令 $u_h(\cdot,t)=\sum_{j=1}^n\mu_j(t)\varphi_j$，代入 (5.5.29) 并取 $v_h=\varphi_i$，得

$$\sum_{j=1}^n(\varphi_j,\varphi_i)\frac{\mathrm{d}^2\mu_j}{\mathrm{d}t^2}+\sum_{j=1}^n a(\varphi_j,\varphi_i)\mu_j=\langle f,\varphi_i\rangle,\quad i=1,2,\cdots,n.\tag{5.5.31}$$

初值条件由如下方程组给出：

$$\sum_{j=1}^n(\varphi_j,\varphi_i)\mu_j(0)=(u_0,\varphi_i),\quad \sum_{j=1}^n(\varphi_j,\varphi_i)\frac{\partial\mu_j}{\partial t}(0)=(u_1,\varphi_i),\tag{5.5.32}$$

其中 $i=1,2,\cdots,n$。

**算法 (波动方程的隐式全离散格式)** @263

对半离散化方程在时间方向差分离散，得隐式全离散格式：对任意 $v_h\in V_h$，

$$\left(\frac{u_h^{n+1}-2u_h^n+u_h^{n-1}}{\tau^2},v_h\right)+a\left(\frac{u_h^{n+1}+2u_h^n+u_h^{n-1}}{4},v_h\right)=\left\langle\frac{f^{n+1}+2f^n+f^{n-1}}{4},v_h\right\rangle,\tag{5.5.33}$$

其中 $u_h^n$ 为 $u(x,t)$ 在 $t=t_n=n\tau$ 时的有限元逼近，$f^n$ 为 $f(t)$ 在 $t_n$ 处的取值。该格式无条件稳定，且具有二阶精度。

**命题 (隐式格式的离散能量守恒)** @263

在 (5.5.33) 中令 $v_h=u_h^{n+1}-u_h^{n-1}$，$f=0$，得

$$\left\|\frac{u_h^{n+1}-u_h^n}{\tau}\right\|^2+\left|\frac{u_h^{n+1}+u_h^n}{2}\right|_1^2=\left\|\frac{u_h^n-u_h^{n-1}}{\tau}\right\|^2+\left|\frac{u_h^n+u_h^{n-1}}{2}\right|_1^2.\tag{5.5.34}$$

这表明隐式格式 (5.5.33) 的稳定性成立，且保持离散能量守恒。

**算法 5.5.2 (Newmark格式)** @263

在工程上广泛使用的另一种离散格式称为 Newmark 格式。取 $v_h=\frac{\partial u_h}{\partial t}$、$w_h=\frac{\partial^2 u_h}{\partial t^2}$ 分别表示速度和加速度，有

$$(w_h^{n+1},\psi_h)+a(u_h^{n+1},\psi_h)=\langle f^{n+1},\psi_h\rangle,\quad \forall\psi_h\in V_h,\tag{5.5.35}$$

$$u_h^{n+1}=u_h^n+\tau v_h^n+\frac{\tau^2}{2}\left((1-2\alpha)w_h^n+2\alpha w_h^{n+1}\right),\tag{5.5.36}$$

**算法 (Newmark格式的速度更新)** @263

Newmark 格式中速度按下式更新：

$$v_h^{n+1}=v_h^n+\tau\left((1-\beta)w_h^n+\beta w_h^{n+1}\right).\tag{5.5.37}$$

**注 (Newmark格式的参数)** @263

一般情况下，参数取为 $\alpha=1/4$，$\beta=1/2$。

**命题 (Newmark格式的初值)** @263

初值 $u_h^0$，$v_h^0$ 由初值条件 (5.5.25) 确定，$w_h^0$ 由下式算出：

$$(w_h^0,\psi_h)+a(u_h^0,\psi_h)=\langle f^0,\psi_h\rangle,\quad \forall\psi_h\in V_h.\tag{5.5.38}$$

**例 (波动方程数值算例)** @263

在区域 $\Omega=[-5,5]\times[-5,5]$ 中求解波动方程 (5.5.24) 和 (5.5.26)，初值 $u_0,u_1$ 和右端项 $f$ 由如下精确解给出：

$$u(x,t)=\mathrm{e}^{-(|x|-t)^2}.\tag{5.5.39}$$

用有限元方法求解双曲型方程

$$d\frac{\partial^2 u}{\partial t^2}-\nabla\cdot(c\nabla u)+au=f,\quad \text{在 }\Omega\text{ 内}.\tag{5.5.40}$$

取 $d=1.0$，$c=1.0$，$a=0.0$，$u_0,u_{t0},f$ 由精确解代入，试求其数值解。

#### 习题（p262–264）

**习题 5.5.1-1 (向后Euler格式无条件稳定)** @262

证明向后 Euler 格式 (5.5.11) 关于初值无条件稳定。

**习题 5.5.1-2 (热传导方程初值问题计算)** @262

计算实习：在热传导方程 (5.5.1) 和 (5.5.3) 中，取区域 $\Omega=(0,1)^2$，右端项 $f=0$，初值

$$u_0(x,y)=\begin{cases}1,&(x-0.5)^2+(y-0.5)^2<0.2^2,\\0,&\text{其他}.\end{cases}$$

设 $T=1.0$，利用 MATLAB PDE 工具箱求解以上问题，观察计算解 $u_h$ 随时间的变化情况。

**习题 5.5.2-1 (波动方程初边值问题计算)** @264

计算实习：在波动方程 (5.5.24)–(5.5.26) 中，取区域 $\Omega=(-1,1)^2\setminus\bar{B}$，其中 $B$ 为以原点为圆心、以 $0.25$ 为半径的圆。初值 $u_0=u_1=0$，右端项

$$f(x,y,t)=\delta(x-0.5)\delta(y)\mathrm{e}^{-\pi^2(10t-1)^2}.$$

在 $\Omega$ 外边界上取第一边值条件 $u=0$，在 $\Omega$ 内边界即 $\partial B$ 上取第二边值条件 $\frac{\partial u}{\partial n}=0$。设 $T=2.0$，利用 MATLAB PDE 工具箱求解以上问题，观察计算解 $u_h$ 随时间的变化情况。

## 第6章 有限元方法误差分析

### 6.1 变分问题适定性（p266–273）

#### 6.1.1 Sobolev空间初步 @266

**定义 6.1.1 (广义导数)** @266

称 $u\in L_{\mathrm{loc}}^1(\Omega)$ 具有广义导数 $\mathrm{D}^\alpha u$，如果存在 $v_\alpha\in L_{\mathrm{loc}}^1(\Omega)$，使得

$$\int_\Omega u(x)\mathrm{D}^\alpha\phi(x)\,\mathrm{d}x=(-1)^{|\alpha|}\int_\Omega v_\alpha(x)\phi(x)\,\mathrm{d}x,\quad \forall\phi\in C_0^\infty(\Omega),$$

并记 $\mathrm{D}^\alpha u=v_\alpha$，其中 $L_{\mathrm{loc}}^1(\Omega)=\{u\in L^1(\Omega'),\ \forall\Omega'\subset\subset\Omega\}$。

**定义 6.1.2 (Sobolev空间)** @266

设 $m$ 为非负整数，$1\leqslant p\leqslant\infty$，定义空间

$$W^{m,p}(\Omega)=\{u\in L^p(\Omega),\ \mathrm{D}^\alpha u\in L^p(\Omega),\ |\alpha|\leqslant m\},\tag{6.1.1}$$

这样的空间称为 Sobolev 空间。

**定义 (Sobolev空间的半范数与范数：$1\leqslant p<\infty$)** @266

当 $1\leqslant p<\infty$ 时，在 $W^{m,p}(\Omega)$ 上定义半范数和范数

$$\begin{aligned} |u|_{W^{m,p}(\Omega)}&=|u|_{m,p,\Omega}=\Big(\sum_{|\alpha|=m}\|\mathrm{D}^\alpha u\|_{0,p,\Omega}^p\Big)^{1/p},\\ \|u\|_{W^{m,p}(\Omega)}&=\|u\|_{m,p,\Omega}=\Big(\sum_{|\alpha|\leqslant m}\|\mathrm{D}^\alpha u\|_{0,p,\Omega}^p\Big)^{1/p}. \end{aligned}$$

**定义 (Sobolev空间的半范数与范数：$p=\infty$)** @266

当 $p=\infty$ 时，定义

$$\begin{aligned} |u|_{W^{m,\infty}(\Omega)}&=|u|_{m,\infty,\Omega}=\max_{|\alpha|=m}\|\mathrm{D}^\alpha u\|_{0,\infty,\Omega},\\ \|u\|_{W^{m,\infty}(\Omega)}&=\|u\|_{m,\infty,\Omega}=\max_{|\alpha|\leqslant m}\|\mathrm{D}^\alpha u\|_{0,\infty,\Omega}. \end{aligned}$$

**命题 (Sobolev空间的完备性与 $H^m$ 空间)** @267

$W^{m,p}(\Omega)$ 是 Banach 空间。当 $p=2$ 时记 $H^m(\Omega)=W^{m,2}(\Omega)$，它是 Hilbert 空间，内积为

$$(u,v)_{m,\Omega}=\sum_{|\alpha|\leqslant m}\int_\Omega \mathrm{D}^\alpha u\,\mathrm{D}^\alpha v\,\mathrm{d}x.$$

**定义 ($W_0^{m,p}$ 空间)** @267

对非负整数 $m$ 及 $1\leqslant p<\infty$，定义

$$W_0^{m,p}(\Omega)=\overline{C_0^\infty(\Omega)}^{\,W^{m,p}(\Omega)},\qquad H_0^m(\Omega)=W_0^{m,2}(\Omega),\tag{6.1.2}$$

其中 $C_0^\infty(\Omega)$ 为 $\Omega$ 上无穷次连续可微且具紧支集的函数集合；$W_0^{m,p}(\Omega)$ 是 $C_0^\infty(\Omega)$ 在 $\|\cdot\|_{W^{m,p}(\Omega)}$ 下的完备化，也是 Banach 空间。

**定义 (负阶Sobolev空间)** @267

设 $p'$ 为 $p$ 的共轭指数，即 $1/p+1/p'=1$，定义

$$W^{-m,p'}(\Omega)=(W_0^{m,p}(\Omega))',\qquad H^{-m}(\Omega)=(H_0^m(\Omega))',\tag{6.1.3}$$

其中 $V'$ 表示 $V$ 的对偶空间。

**定理 6.1.3 (Poincaré不等式)** @267

设 $\Omega$ 为有界 Lipschitz 区域，$u\in H_0^1(\Omega)$，则存在依赖于区域的常数 $C_\Omega>0$，使得

$$\|u\|_{1,\Omega}\leqslant C_\Omega|u|_{1,\Omega}.\tag{6.1.4}$$

**命题 ($H_0^1$ 中范数与半范数等价)** @268

对任意 $u\in H_0^1(\Omega)$，由 Poincaré 不等式存在常数 $C_1,C_2$，使得

$$C_1\|u\|_{1,\Omega}\leqslant|u|_{1,\Omega}\leqslant C_2\|u\|_{1,\Omega}.$$

因此在 $H_0^1(\Omega)$ 中范数 $\|\cdot\|_{1,\Omega}$ 与半范数 $|\cdot|_{1,\Omega}$ 等价。

**定理 6.1.4 (等价模定理)** @268

设 $\Omega$ 为有界 Lipschitz 区域，$P_k(\Omega)$ 为 $\Omega$ 上次数 $\leqslant k$ 的多项式全体，$N=\dim P_k(\Omega)$，$f_i\in(W^{k+1,p}(\Omega))'$，$i=1,\cdots,N$，$p\in[1,\infty]$，且

$$f_i(q)=0,\ \forall 1\leqslant i\leqslant N\ \Longrightarrow\ q=0,\quad \forall q\in P_k(\Omega),$$

则存在常数 $C_\Omega>0$，使得

$$\|u\|_{k+1,p,\Omega}\leqslant C_\Omega\Big(|u|_{k+1,p,\Omega}+\sum_{i=1}^N|f_i(u)|\Big),\quad \forall u\in W^{k+1,p}(\Omega).\tag{6.1.8}$$

**注 6.1.5 (Friedrichs不等式)** @268

在定理 6.1.4 中令 $k=0$，$f_1(u)=\int_{\partial\Omega}u\,\mathrm{d}s$，即得 Friedrichs 不等式

$$\|u\|_{1,\Omega}\leqslant C_\Omega\Big(|u|_{1,\Omega}+\Big|\int_{\partial\Omega}u\,\mathrm{d}s\Big|\Big),\quad \forall u\in H^1(\Omega).\tag{6.1.9}$$

特别地，对 $u\in H_0^1(\Omega)$，上式即 Poincaré 不等式 (6.1.4)。

**命题 (Poincaré-Friedrichs不等式)** @269

在定理 6.1.4 中令 $k=0$，$f_1(u)=\int_\Omega u\,\mathrm{d}x$，即得 Poincaré-Friedrichs 不等式

$$\|u\|_{1,\Omega}\leqslant C_\Omega\Big(|u|_{1,\Omega}+\Big|\int_\Omega u\,\mathrm{d}x\Big|\Big),\quad \forall u\in H^1(\Omega).\tag{6.1.10}$$

**定理 6.1.6 (稠密性定理)** @269

设 $\Omega$ 为有界 Lipschitz 区域，$1\leqslant p<\infty$，则 $C^\infty(\bar\Omega)$ 在 $W^{m,p}(\Omega)$ 中稠密，其中 $C^\infty(\bar\Omega)$ 为 $\bar\Omega$ 上无穷次连续可微的函数集合。

**定义 (迹算子与边界范数)** @269

设 $u\in H^m(\Omega)$，$\gamma_0 u$ 表示 $u$ 在 $\partial\Omega$ 上的值，称为 $u$ 在 $\partial\Omega$ 上的迹，$\gamma_0$ 称为迹算子；其值域记为 $H^{m-1/2}(\partial\Omega)$。对 $g\in H^{m-1/2}(\partial\Omega)$，定义

$$\|g\|_{m-1/2,\partial\Omega}=\inf_{\gamma_0u=g}\|u\|_{m,\Omega}.\tag{6.1.11}$$

**定理 6.1.7 (迹定理)** @269

设 $\Omega$ 为有界 Lipschitz 区域，迹算子 $\gamma_0$ 是从 $H^m(\Omega)$ 到 $H^{m-1/2}(\partial\Omega)$ 的有界线性满射，即存在常数 $C>0$，使

$$\|\gamma_0u\|_{m-1/2,\partial\Omega}\leqslant C\|u\|_{m,\Omega},\quad \forall u\in H^m(\Omega),$$

并且对任意 $g\in H^{m-1/2}(\partial\Omega)$ 存在右逆 $\gamma_0^{-1}$，满足

$$\|\gamma_0^{-1}g\|_{m,\Omega}\leqslant C\|g\|_{m-1/2,\partial\Omega}.$$

#### 6.1.2 Lax-Milgram引理 @270

**定义 (广义解与变分问题的适定性)** @270

边值问题的变分形式之解称为其广义解；满足解的存在性、唯一性和稳定性（连续依赖右端项）的变分问题称为适定的。

**定义 (连续性条件与 $V$ 椭圆性条件)** @270

设 $V$ 为 Hilbert 空间，$a(\cdot,\cdot)$ 是 $V$ 上的双线性型泛函。称 $a$ 满足连续性条件，如果

$$a(u,v)\leqslant M\|u\|\|v\|,\quad \forall u,v\in V,\tag{6.1.12}$$

称 $a$ 满足 $V$ 椭圆性条件，如果

$$a(v,v)\geqslant\alpha\|v\|^2,\quad \forall v\in V.\tag{6.1.13}$$

**定理 6.1.8 (Lax-Milgram引理)** @270

设 $V$ 是 Hilbert 空间，$a$ 是 $V$ 上满足连续性条件 (6.1.12) 与 $V$ 椭圆性条件 (6.1.13) 的双线性型，则对任意 $f\in V'$，存在唯一解 $u\in V$，使得

$$a(u,v)=\langle f,v\rangle,\quad \forall v\in V.\tag{6.1.14}$$

**注 6.1.9 (解对右端项的连续依赖)** @271

由证明知 $A:V\to V'$ 是双射，且 $\alpha\|u\|^2\leqslant a(u,u)=f(u)\leqslant\|f\|'\|u\|$，故 $A$ 有有界逆且 $\|A^{-1}\|_{L(V',V)}\leqslant 1/\alpha$。因此变分问题的解连续依赖于右端项 $f$：

$$\|u_1-u_2\|\leqslant\frac{1}{\alpha}\|f_1-f_2\|',\tag{6.1.18}$$

即变分问题是适定的。

#### 6.1.3 Poisson方程边值问题适定性 @271

**例 6.1.10 (Poisson方程的Dirichlet边值问题)** @271

考察 Poisson 方程的 Dirichlet 边值问题

$$\begin{cases} -\Delta u=f, & \text{在 }\Omega\text{ 内},\\ u=g, & \text{在 }\partial\Omega\text{ 上}, \end{cases}\tag{6.1.19}$$

其中 $f\in H^{-1}(\Omega)$，$g\in H^{1/2}(\partial\Omega)$。试证该问题适定。利用迹定理化为齐次问题后，由 Lax-Milgram 定理得变分问题 (6.1.21) 存在唯一解 $u\in H^1(\Omega)$，且

$$\|u\|_{1,\Omega}\leqslant\alpha^{-1}\|f\|_{-1,\Omega}+C_g(1+\alpha^{-1})\|g\|_{1/2,\partial\Omega}.\tag{6.1.23}$$

**例 6.1.11 (Poisson方程的Neumann边值问题)** @273

考察 Poisson 方程的 Neumann 边值问题

$$\begin{cases} -\Delta u=f, & \text{在 }\Omega\text{ 内},\\ \dfrac{\partial u}{\partial\mathbf{n}}=g, & \text{在 }\partial\Omega\text{ 上}, \end{cases}\tag{6.1.24}$$

其中 $f\in H^{-1}(\Omega)$，$g\in H^{-1/2}(\partial\Omega)$，且满足相容性条件

$$\int_\Omega f\,\mathrm{d}x+\int_{\partial\Omega}g\,\mathrm{d}s=0.\tag{6.1.25}$$

试证原问题在相差一个常数的意义下存在唯一解。

**命题 (Neumann问题的弱解与相容性条件)** @273

在 $H^*=\{v\in H^1(\Omega),\int_\Omega v\,\mathrm{d}x=0\}$ 上，由 Friedrichs-Poincaré 不等式与 Lax-Milgram 定理知变分问题 (6.1.26) 存在唯一解；相容性条件 (6.1.25) 是可解的必要条件，原问题的解在相差一个常数的意义下存在且唯一。

#### 习题（p269–274）

**习题 6.1.1-1 (分段函数的广义导数)** @269

设 $\Omega=(-1,1)$，给定函数 $f(x)=1-|x|$，证明 $f(x)$ 在 $\Omega$ 上的广义导数存在且

$$ Df(x)=\begin{cases} 1, & \text{如果 }x\leqslant0,\\ -1, & \text{如果 }x>0. \end{cases} $$

**习题 6.1.1-2 (高阶广义导数不存在)** @269

对上例中的函数 $f(x)$，证明其高阶广义导数 $D^j f(x)$，$j>1$ 不存在。

**习题 6.1.1-3 (等价模定理证明不等式)** @269

设 $\{q_j(x)\}_{j=1}^N$ 是 $P_k(\Omega)$ 中的一组基，又已知 $f_i\in(W^{k+1,p}(\Omega))'$，满足 $f_i(q_j)=\delta_{ij}$。试用等价模定理证明以下不等式：

$$ \inf_{q\in P_k(\Omega)}\|v+q\|_{k+1,p,\Omega}\leqslant C_\Omega|v|_{k+1,p,\Omega}. $$

**习题 6.1.3-1 (Robin边值问题的弱解适定性)** @274

证明以下方程 Robin 边值问题在弱解意义下适定：

$$ \begin{cases} -\Delta u+qu=f, & \text{在 }\Omega\text{ 内},\\ \dfrac{\partial u}{\partial\mathbf n}+\alpha u=g, & \text{在 }\partial\Omega\text{ 上}. \end{cases} $$

这里 $f\in L^2(\Omega)$，$g\in H^{-1/2}(\partial\Omega)$，系数 $q,\alpha$ 为 $\Omega$ 上的有界函数且满足以下条件之一：

(1) $q\geqslant q_0>0$，$\alpha\geqslant0$；

(2) $q\geqslant0$，$\alpha\geqslant\alpha_0>0$。

**习题 6.1.3-2 (混合边值问题的弱解适定性)** @274

证明 Possion 方程混合边值问题在弱解意义下适定：

$$ \begin{cases} -\Delta u=f, & \text{在 }\Omega\text{ 内},\\ u=0, & \text{在 }\Gamma_D\text{ 上},\\ \dfrac{\partial u}{\partial\mathbf n}=g, & \text{在 }\Gamma_N\text{ 上}. \end{cases} $$

这里 $f\in L^2(\Omega)$，$g\in H^{-1/2}(\Gamma_N)$，边界 $\partial\Omega=\Gamma_D\cup\Gamma_N$，且 $\operatorname{meas}(\Gamma_D)>0$。

### 6.2 有限元误差估计（p274–279）

#### 6.2.1 有限元逼近 @274

**定义 (变分问题)** @274

考虑变分问题：求解 $u\in V$，使得

$$a(u,v)=\langle f,v\rangle,\quad \forall v\in V,\tag{6.2.1}$$

其中 $a(\cdot,\cdot)$ 为 $V$ 上的双线性型，满足连续性条件与 $V$ 椭圆性条件

$$\begin{gathered} a(u,v)\leqslant M\|u\|\|v\|,\quad \forall u,v\in V,\\ a(v,v)\geqslant\alpha\|v\|^2,\quad \forall v\in V, \end{gathered}$$

$\langle f,v\rangle$ 为 $f$ 与 $v$ 在 $\Omega$ 上的对偶积。

**定义 (有限元问题)** @275

设 $V_h\subset V$ 是相应的有限元离散空间，有限元问题为：求解 $u_h\in V_h$，使得

$$a(u_h,v_h)=\langle f,v_h\rangle,\quad \forall v_h\in V_h.\tag{6.2.2}$$

由 Lax-Milgram 定理，此问题存在唯一解。

**定理 6.2.1 (Céa引理)** @275

变分问题 (6.2.1) 和有限元问题 (6.2.2) 均存在唯一解，并存在与 $V_h$ 无关的常数 $C=M/\alpha$，使得

$$\|u-u_h\|\leqslant\frac{M}{\alpha}\inf_{v_h\in V_h}\|u-v_h\|.$$

**命题 (Galerkin正交性)** @275

设 $V_h\subset V$ 为协调有限元空间，$u,u_h$ 分别为变分问题 (6.2.1) 和有限元问题 (6.2.2) 的解，则

$$a(u-u_h,v_h)=0,\quad \forall v_h\in V_h.\tag{6.2.3}$$

**注 6.2.2 (对称情形的投影性质)** @275

若进一步假设双线性型 $a(u,v)$ 对称，则可看作 $V$ 中的内积。由 Galerkin 正交性，$u_h$ 是 $u$ 在 $V_h$ 上的正交投影，因此

$$a(u-u_h,u-u_h)\leqslant a(u-v_h,u-v_h),\quad \forall v_h\in V_h.$$

结合 $a$ 的连续性与 $V$ 椭圆性，可得更精细的估计

$$\|u-u_h\|\leqslant\left(\frac{M}{\alpha}\right)^{1/2}\|u-v_h\|,\quad \forall v_h\in V_h.$$

**命题 (插值误差的归约)** @276

由 Céa 引理，为估计有限元离散的误差界，只需估计插值误差

$$\|u-u_h\|\leqslant C\inf_{v_h\in V_h}\|u-v_h\|\leqslant C\|u-\Pi_h u\|,\tag{6.2.4}$$

其中 $\Pi_h$ 是从 $V$ 到 $V_h$ 的分片多项式插值算子。

#### 6.2.2 $H^1$-模估计 @276

**定义 (正则剖分)** @276

设 $\mathcal M_h$ 为区域 $\Omega$ 上的三角剖分。对 $K\in\mathcal M_h$，令 $h_K=\operatorname{diam}(K)$，$\rho_K=\sup\{\operatorname{diam}(S),\,S\text{ 是包含在 }K\text{ 中的球}\}$。若存在常数 $\sigma>0$ 使

$$\frac{h_K}{\rho_K}\leqslant\sigma,\quad \forall K\in\mathcal M_h,\tag{6.2.5}$$

则称剖分 $\mathcal M_h$ 是正则的。

**定义 (分片多项式插值算子)** @276

在参考单元 $\hat K$ 上定义插值算子 $\hat\Pi\in\mathcal L(H^{k+1}(\hat K),H^m(\hat K))$，保持 $k$ 次多项式：

$$\hat\Pi\hat p=\hat p,\quad \forall\hat p\in P_k(\hat K).$$

在单元 $K$ 上定义 $\Pi_K$ 使得 $\widehat{\Pi_Kv}=\hat\Pi\hat v$（其中 $\hat v(\hat x)=v(x)$），$\forall v\in H^{k+1}(K)$。

**命题 (插值误差估计)** @277

对于正则剖分 $\mathcal M_h$，由仿射变换性质可得单元 $K$ 上的插值误差估计

$$\|v-\Pi_Kv\|_{m,K}\leqslant Ch_K^{k+1-m}|v|_{k+1,K},\quad 0\leqslant m\leqslant k+1.\tag{6.2.6}$$

详细证明可参考 Ciarlet [30]。

**定理 6.2.3 (H^1模误差估计)** @277

设 $\mathcal M_h$ 为区域 $\Omega$ 上的正则剖分，$V_h\subset V$ 为定义在网格 $\mathcal M_h$ 上的有限元空间，$u\in H^{k+1}(\Omega)\cap V$ 为变分问题 (6.2.1) 的解，$u_h$ 为有限元问题 (6.2.2) 的解，则

$$\|u-u_h\|_{1,\Omega}\leqslant Ch^k|u|_{k+1,\Omega},\tag{6.2.7}$$

其中 $h=\max_{K\in\mathcal M_h}h_K$。

**定理 6.2.4 (H^1模收敛性)** @277

设 $u$ 和 $u_h$ 分别为变分问题 (6.2.1) 和有限元问题 (6.2.2) 的解，则

$$\lim_{h\to 0}\|u-u_h\|_{1,\Omega}=0.\tag{6.2.8}$$

#### 6.2.3 $L^2$-模估计 @278

**定理 6.2.5 (Aubin-Nitsche引理)** @278

设 $u,u_h$ 分别为变分问题 (6.2.1) 和有限元问题 (6.2.2) 的解，则存在常数 $C>0$，使得

$$\|u-u_h\|_{0,\Omega}\leqslant C\|u-u_h\|_{1,\Omega}\sup_{g\in L^2(\Omega)}\left\{\frac{1}{\|g\|_{0,\Omega}}\inf_{\varphi_h\in V_h}\|\varphi_g-\varphi_h\|_{1,\Omega}\right\},$$

其中 $\varphi_g\in V$ 由下式定义，并以 $g$ 为右端项：

$$a(v,\varphi_g)=(g,v),\quad \forall v\in V.\tag{6.2.9}$$

**命题 (解的正则性估计)** @279

对变分问题 (6.2.1) 及对偶变分问题 (6.2.9)，若 $f\in L^2(\Omega)$，$g\in L^2(\Omega)$，则相应问题的解 $u_f,\varphi_g\in V\cap H^2(\Omega)$，并且

$$\|u_f\|_{2,\Omega}\leqslant C\|f\|_{0,\Omega},\quad \|\varphi_g\|_{2,\Omega}\leqslant C\|g\|_{0,\Omega}.\tag{6.2.14}$$

**定理 6.2.6 ($L^2$模误差估计)** @279

设 $u\in H^{k+1}(\Omega)\cap V$ 为变分问题 (6.2.1) 的解，$u_h$ 为有限元问题 (6.2.2) 的解，则

$$\|u-u_h\|_{0,\Omega}\leqslant Ch^{k+1}|u|_{k+1,\Omega}.\tag{6.2.15}$$

**注 6.2.7 ($L^\infty$模估计)** @279

对 $L^\infty$ 模估计，Ciarlet [30] 给出如下结果：若变分问题 (6.2.1) 的解 $u\in H_0^1(\Omega)\cap W^{2,\infty}(\Omega)$，则存在与 $h$ 无关的常数 $C>0$，使得

$$|u-u_h|_{0,\infty,\Omega}\leqslant Ch^2|\ln h|^{3/2}|u|_{2,\infty,\Omega},\tag{6.2.16}$$

$$|u-u_h|_{1,\infty,\Omega}\leqslant Ch|\ln h||u|_{2,\infty,\Omega}.\tag{6.2.17}$$

#### 习题（p276–278）

**习题 6.2.1-1 (对称双线性型的投影误差)** @276

设双线性型 $a(u,v)$ 是对称的，$u$ 和 $u_h$ 分别为变分问题 (6.2.1) 和有限元问题 (6.2.2) 的解。证明：

$$ \|u-u_h\|_\Omega=\inf_{v_h\in V_h}\|u-v_h\|_\Omega, $$

其中范数 $\|v\|_\Omega=a(v,v)^{1/2}$。

**习题 6.2.1-2 (有限元解的能量极小性)** @276

设双线性型 $a(u,v)$ 是对称的，证明有限元解的能量不大于变分问题解的能量，即

$$ a(u_h,u_h)\leqslant a(u,u). $$

**习题 6.2.2-1 (三次Hermite元的误差阶)** @278

当利用三次 Hermite 三角形元求解变分问题 (6.2.1) 时，说明 $\|u-u_h\|_{1,\Omega}$ 的误差阶，以及解 $u$ 所需满足的正则性。

**习题 6.2.2-2 (Zienkiewicz元的误差阶)** @278

当利用 Zienkiewicz 元求解变分问题 (6.2.1) 时，说明 $\|u-u_h\|_{1,\Omega}$ 的误差阶，以及解 $u$ 所需满足的正则性。

### 6.3 其他类型有限元（p280–289）

#### 6.3.1 数值积分的影响 @280

**定义 (变系数椭圆变分问题)** @280

设变分问题为：求解 $u\in V=H_0^1(\Omega)$，使得

$$a(u,v)=\langle f,v\rangle,\quad \forall v\in V,\tag{6.3.1}$$

其中

$$a(u,v)=\int_\Omega\sum_{i,j}a_{ij}\frac{\partial u}{\partial x_i}\frac{\partial v}{\partial x_j}\,\mathrm{d}x,\qquad \langle f,v\rangle=\int_\Omega fv\,\mathrm{d}x,$$

并满足 Lax-Milgram 定理的条件。

**定义 (精确有限元离散问题)** @280

设 $V_h\subset H_0^1(\Omega)$ 是有限元离散空间，则有限元离散问题为：求解 $u_h\in V_h$，使得

$$a(u_h,v_h)=\langle f,v_h\rangle,\quad \forall v_h\in V_h.\tag{6.3.2}$$

**定义 (数值求积下的双线性型与载荷)** @280

给定数值求积公式

$$a_h(u_h,v_h)=\sum_K\left\{\sum_{l=1}^Lw_{l,K}\left(\sum_{i,j}a_{ij}\frac{\partial u_h}{\partial x_i}\frac{\partial v_h}{\partial x_j}\right)(b_{l,K})\right\},\tag{6.3.3}$$

$$\langle f,v_h\rangle_h=\sum_K\left\{\sum_{l=1}^Lw_{l,K}(fv_h)(b_{l,K})\right\},\tag{6.3.4}$$

其中 $b_{l,K}$ 为求积节点，$w_{l,K}$ 为求积权。

**定义 (数值积分下的有限元离散问题)** @280

在数值积分下的有限元离散问题为：求解 $u_h\in V_h$，使得

$$a_h(u_h,v_h)=\langle f,v_h\rangle_h,\quad \forall v_h\in V_h.\tag{6.3.5}$$

**定义 (求积公式的精度)** @280

在单元 $K$ 上，若求积公式满足

$$E_K(p)=\int_Kp\,\mathrm{d}x-\sum_{l=1}^Lw_{l,K}p(b_{l,K})=0,\quad \forall p\in P_k(K),$$

则称该求积公式具有 $k$ 次精度。

**命题 (三角形单元上的一次精度求积公式)** @280

设 $A_i\ (i=1,2,3)$ 是三角形单元 $K$ 的 3 个顶点，$A_0$ 是 $K$ 的重心，则求积公式

$$\int_K\varphi(x)\,\mathrm{d}x\approx |K|\varphi(A_0)\tag{6.3.6}$$

具有一次精度。

**命题 (三角形单元上的二次精度求积公式)** @281

设 $A_{ij}$ 是单元 $K$ 的边 $A_iA_j$ 的中点，则求积公式

$$\int_K\varphi(x)\,\mathrm{d}x\approx\frac{|K|}{3}\sum_{1\leqslant i<j\leqslant3}\varphi(A_{ij})\tag{6.3.7}$$

具有二次精度。类似可得更高次精度的求积公式。

**定义 (一致 $V_h$ 椭圆性)** @281

设 $a_h(\cdot,\cdot)$ 定义在 $V_h\times V_h$ 上。若存在与 $h$ 无关的常数 $\tilde\alpha>0$，使得

$$a_h(v_h,v_h)\geqslant\tilde\alpha\|v_h\|_V^2,\quad \forall v_h\in V_h,\ h>0,$$

则称 $a_h(\cdot,\cdot)$ 是一致 $V_h$ 椭圆的。

**定理 6.3.1 (Strang引理)** @281

设 $a_h(\cdot,\cdot)$ 是一致 $V_h$ 椭圆的，则存在与 $V_h$ 无关的常数 $C$，使得

$$\|u-u_h\|_V\leqslant C\left\{\inf_{v_h\in V_h}\left(\|u-v_h\|_V+\sup_{w_h\in V_h}\frac{|a(v_h,w_h)-a_h(v_h,w_h)|}{\|w_h\|_V}\right)+\sup_{w_h\in V_h}\frac{|\langle f,w_h\rangle-\langle f,w_h\rangle_h|}{\|w_h\|_V}\right\}.$$

**命题 (插值逼近阶)** @282

在 Strang 引理中，第一项为插值逼近误差，后两项为数值积分引起的相容误差。由插值误差估计，若 $u\in H^{k+1}(\Omega)$，则对 $k$ 次有限元离散有

$$\inf_{v_h\in V_h}\|u-v_h\|_{1,\Omega}\leqslant\|u-\Pi_hu\|_{1,\Omega}\leqslant Ch^k|u|_{k+1,\Omega}.$$

**命题 (相容误差的估计)** @282

设 $u\in H_0^1(\Omega)\cap H^{k+1}(\Omega)$，$a_{ij}\in W^{k,\infty}(\Omega)$，且 $f\in W^{k,q}(\Omega)$，$q\geqslant2$，$k>n/q$。对 $k$ 次有限元离散，若数值求积公式具有 $2k-2$ 次精度，则 $a_h$ 满足 $V_h$ 椭圆性条件，且

$$\|u-u_h\|_{1,\Omega}\leqslant Ch^k\left\{|u|_{k+1,\Omega}+\sum_{i,j}\|a_{ij}\|_{k,\infty}\|u\|_{k+1,\Omega}+\|f\|_{k,q,\Omega}\right\}.\tag{6.3.8}$$

**注 6.3.2 (求积精度的选取)** @282

线性元（$k=1$）保持 $O(h)$ 只需 $2k-2=0$ 次精度，故 1 次精度求积即可；二次元（$k=2$）保持 $O(h^2)$ 需 $2k-2=2$ 次精度；三次元（$k=3$）保持 $O(h^3)$ 需 $2k-2=4$ 次精度。一般地，$k$ 次元保持 $O(h^k)$ 需 $2k-2$ 次精度求积公式。

#### 6.3.2 等参有限元 @283

**定义 (二次Lagrange参考元)** @283

以三角形单元为例，设 $(\hat K,\hat P,\hat N)$ 是二次 Lagrange 型参考元，其中 $\hat K$ 为参考单元，

$$\hat P=P_2(\hat K),\qquad \hat N=\{\hat p(\hat A_i),1\leqslant i\leqslant3;\ \hat p(\hat A_{ij}),1\leqslant i<j\leqslant3\}.\tag{6.3.9}$$

其二次元基函数为 $\hat\mu_i=\hat\lambda_i(2\hat\lambda_i-1)$，$\hat\mu_{ij}=4\hat\lambda_i\hat\lambda_j$。

**定义 (等参变换与等参有限元)** @283

给定平面上 6 个点 $A_i\ (1\leqslant i\leqslant3)$ 及 $A_{ij}\ (1\leqslant i<j\leqslant3)$，存在二次映射 $F:\hat K\to\mathbf R^2$ 满足 $F(\hat A_i)=A_i$、$F(\hat A_{ij})=A_{ij}$，且

$$x=F(\hat x)=\sum_{i=1}^3A_i\hat\mu_i(\hat x)+\sum_{1\leqslant i<j\leqslant3}A_{ij}\hat\mu_{ij}(\hat x).$$

记曲边三角形 $K=F(\hat K)$，定义

$$P=\{p:K\to\mathbf R,\ p=\hat p\circ F^{-1},\ \forall\hat p\in\hat P\},\qquad N=\{p(A_i)\ (1\leqslant i\leqslant3);\ p(A_{ij})\ (1\leqslant i<j\leqslant3)\},\tag{6.3.10}$$

则称 $(K,P,N)$ 为与 $(\hat K,\hat P,\hat N)$ 等参等价的二次等参有限元，映射 $F$ 称为等参变换。

**定义 (正则等参元)** @284

令 $\tilde A_{ij}=\frac{1}{2}(A_i+A_j)$，相应仿射变换将 $\hat K$ 映为直边三角形 $\tilde K$。当 $A_{ij}$ 与 $\tilde A_{ij}$ 偏差不大时可证 $F^{-1}$ 存在。称等参元是正则的，如果

(1) 存在常数 $\sigma>0$，使得

$$\frac{h_K}{\rho_K}\leqslant\sigma,\quad \forall K\in\mathcal M_h;\tag{6.3.11}$$

(2) $\|A_{ij}-\tilde A_{ij}\|=O(h_K^2)$，

其中 $h_K=\operatorname{diam}\tilde K$，$\rho_K$ 为 $\tilde K$ 的内切圆直径。

**定义 (等参有限元逼近问题)** @284

设等参变换后的区域为 $\Omega_h$，采用二次精度的数值积分公式 (6.3.3)、(6.3.4)，求积节点 $b_{l,K}\in\hat K\cap\bar\Omega$，则等参元逼近问题为：求解 $u_h\in V_h$，使得

$$a_h(u_h,v_h)=\langle f,v_h\rangle_h,\quad \forall v_h\in V_h.$$

**定义 (等参区域上的双线性型)** @285

设 $\tilde\Omega\supset\Omega\cup\Omega_h$，$\tilde a_{ij}\in L^\infty(\tilde\Omega)$ 为 $a_{ij}$ 在 $\tilde\Omega$ 上的延拓。对 $u,v\in H^1(\tilde\Omega)$，定义

$$a_{\Omega_h}(u,v)=\int_{\Omega_h}\sum_{i,j}\tilde a_{ij}(x)\frac{\partial u}{\partial x_i}\frac{\partial v}{\partial x_j}\,\mathrm{d}x.\tag{6.3.12}$$

**定理 6.3.3 (等参元误差估计)** @285

设 $a_h$ 一致 $V_h$ 椭圆，$u$ 延拓为 $\tilde u\in H^1(\tilde\Omega)$，数值积分下离散解为 $u_h$，则

$$\|\tilde u-u_h\|_{1,\Omega_h}\leqslant C\left\{\inf_{v_h\in V_h}\left(\|\tilde u-v_h\|_{1,\Omega_h}+\sup_{w_h\in V_h}\frac{|a_{\Omega_h}(v_h,w_h)-a_h(v_h,w_h)|}{\|w_h\|_{1,\Omega_h}}\right)+\sup_{w_h\in V_h}\frac{|a_{\Omega_h}(\tilde u,w_h)-\langle f,w_h\rangle_h|}{\|w_h\|_{1,\Omega_h}}\right\}.$$

**命题 (正则等参二次元的收敛阶)** @285

第一项为插值误差，后两项为等参映射和数值积分引起的相容误差。对正则等参二次有限元，采用二次精度求积公式时，$a_h$ 一致 $V_h$ 椭圆，插值误差与相容误差均为 $O(h^2)$。

#### 6.3.3 非协调有限元 @285

**定义 (非协调有限元)** @285

当有限元离散空间 $V_h$ 不在原变分问题的求解空间 $V$ 内时，称该有限元为非协调有限元。本节主要讨论求解二阶椭圆问题的非协调元。

#### 1 . Crouzeix-Raviart三角形元 @285

**定义 (Crouzeix-Raviart元)** @285

在三角形 $K$ 中，设 $A_i$ 为其 3 个顶点，$A_{ij}$ 为边 $A_iA_j$ 的中点，则 Crouzeix-Raviart 元为

$$K\text{ 为三角形单元},\quad P=P_1(K),\quad N=\{p(A_{ij}),1\leqslant i<j\leqslant3\}.\tag{6.3.13}$$

对应插值算子为

$$\Pi_Kv=\sum_{i=1}^3(1-2\lambda_i)v(A_{jk}),\quad \forall v\in C(K),\tag{6.3.14}$$

其中 $(i,j,k)$ 为轮换。它又称非协调线性元，在边中点连续；节点取零的空间 $V_h\not\subset C^0(\bar\Omega)$。

#### 2 . Wilson矩形元 @286

**定义 (Wilson元)** @286

在矩形 $K$ 中，设 $A_i\ (1\leqslant i\leqslant4)$ 为其 4 个顶点，$2h_1,2h_2$ 分别是矩形两个边长，则 Wilson 元定义为

$$K\text{ 为矩形单元},\quad P=P_2(K),\tag{6.3.15}$$

$$N=\left\{p(A_i),1\leqslant i\leqslant4;\ \frac{h_j^2}{h_1h_2}\int_K\frac{\partial^2p}{\partial x_j^2}\,\mathrm{d}x,\ j=1,2\right\}.\tag{6.3.16}$$

**定义 (Wilson元的插值算子)** @286

设矩形 $K$ 的中心坐标为 $(c_1,c_2)$，令

$$\xi_1=\frac{x_1-c_1}{h_1},\qquad \xi_2=\frac{x_2-c_2}{h_2},\tag{6.3.17}$$

则插值算子可表示为

$$\Pi_Kv=\frac{1}{4}\sum_{i=1}^4(1+\eta_{i1}\xi_1)(1+\eta_{i2}\xi_2)v(A_i)+\frac{1}{8}\sum_{j=1}^2\frac{h_j^2}{h_1h_2}(\xi_j^2-1)\int_K\frac{\partial^2v}{\partial x_j^2}\,\mathrm{d}x,\tag{6.3.18}$$

其中 $\eta_{i1}=(-1,1,1,-1)$，$\eta_{i2}=(-1,-1,1,1)$ 为顶点 $A_i$ 的 $(\xi_1,\xi_2)$ 坐标。前一部分为双线性插值，后一部分为非协调部分；Wilson 元在顶点处连续，节点取零的空间 $V_h\not\subset C^0(\bar\Omega)$。

#### 3 . 非协调元误差估计 @287

**定义 (非协调格式对应的二阶椭圆问题)** @287

考虑二阶椭圆问题：求解 $u\in H_0^1(\Omega)$，使得

$$a(u,v)=\langle f,v\rangle,\quad \forall v\in H_0^1(\Omega),\tag{6.3.19}$$

其中双线性型

$$a(u,v)=\int_\Omega\nabla u\cdot\nabla v\,\mathrm{d}x,\quad \forall u,v\in H_0^1(\Omega).\tag{6.3.20}$$

**定义 (非协调离散问题)** @287

相应的非协调元离散问题为：求解 $u_h\in V_h\not\subset H_0^1(\Omega)$，使得

$$a_h(u_h,v_h)=\langle f,v_h\rangle,\quad \forall v_h\in V_h,\tag{6.3.21}$$

其中

$$a_h(u_h,v_h)=\sum_{K\in\mathcal M_h}a(u_h|_K,v_h|_K),\quad \forall u_h,v_h\in V_h.\tag{6.3.22}$$

**定义 (网格范数与半范数)** @287

引入与网格有关的范数和半范数

$$\|v\|_{m,h}=\left(\sum_{K\in\mathcal M_h}\|v\|_{m,K}^2\right)^{1/2},\qquad |v|_{m,h}=\left(\sum_{K\in\mathcal M_h}|v|_{m,K}^2\right)^{1/2}.\tag{6.3.23}$$

**定理 6.3.4 (Strang第二引理)** @287

设 $a_h$ 在 $V_h$ 中连续且 $V_h$ 椭圆，变分问题与有限元离散问题的解分别为 $u,u_h$，则存在与 $u,h$ 无关的常数 $C_1,C_2>0$，使得

$$\begin{aligned} &C_1\left\{\inf_{v_h\in V_h}\|u-v_h\|_{1,h}+\sup_{w_h\in V_h}\frac{|a_h(u,w_h)-\langle f,w_h\rangle|}{\|w_h\|_{1,h}}\right\}\leqslant\|u-u_h\|_{1,h}\\ &\qquad\leqslant C_2\left\{\inf_{v_h\in V_h}\|u-v_h\|_{1,h}+\sup_{w_h\in V_h}\frac{|a_h(u,w_h)-\langle f,w_h\rangle|}{\|w_h\|_{1,h}}\right\}. \end{aligned}\tag{6.3.24}$$

**命题 (非协调元的误差阶)** @289

在定理 6.3.4 中，第一项为逼近项，第二项为由非协调性质产生的相容项。对 Crouzeix-Raviart 元与 Wilson 元，若 $u\in H^2(\Omega)$，均有

$$\|u-u_h\|_{1,h}\leqslant Ch|u|_{2,\Omega}.\tag{6.3.25}$$

对 Wilson 元，逼近项误差为 $O(h^2)$ 阶，但相容项误差为 $O(h)$ 阶，故总体误差仍为 $O(h)$ 阶。

### 6.4 自适应有限元方法（p289–297）

**算法 (自适应有限元循环)** @289

当解存在局部奇性（如区域几何奇性或方程间断系数）时，一致网格的精度常达不到理想误差阶。自适应方法利用后验误差估计调整网格，采用循环

$$\text{求解}\ \rightarrow\ \text{估计}\ \rightarrow\ \text{加密/放粗}\tag{6.4.1}$$

其思想是使网格上的误差几乎平均分配，以提高计算效率。

**注 (后验误差估计与加密策略)** @289

后验误差估计是该算法的关键，由离散解等已知数据给出，并应反映真实误差；单元加密或放粗策略直接影响算法的收敛性与效率。Verfürth 详细介绍了残差型后验误差估计子及其自适应加密策略。

#### 6.4.1 后验误差分析 @289

**定义 (Poisson方程)** @289

考虑 Poisson 方程

$$-\Delta u=f,\quad \text{在 }\Omega\text{ 内},\tag{6.4.2}$$

其中 $\partial\Omega=\Gamma_D\cup\Gamma_N$。

**定义 (混合边界条件)** @289

在边界上分别给定 Dirichlet 条件与 Neumann 条件

$$u=0,\quad \text{在 }\Gamma_D\text{ 上},\tag{6.4.3}$$

$$\frac{\partial u}{\partial\mathbf n}=g,\quad \text{在 }\Gamma_N\text{ 上}.\tag{6.4.4}$$

**定义 (混合边值问题的变分形式)** @289

相应的变分问题为：求解 $u\in H_{\Gamma_D}^1(\Omega)$，使得

$$a(u,v)=(f,v)+\langle g,v\rangle,\quad \forall v\in H_{\Gamma_D}^1(\Omega),\tag{6.4.5}$$

其中 $H_{\Gamma_D}^1(\Omega)=\{u\in H^1(\Omega),u|_{\Gamma_D}=0\}$。

**定义 (双线性型、内积与对偶积)** @290

其中

$$a(u,v)=\int_\Omega\nabla u\cdot\nabla v\,\mathrm{d}x,\qquad (f,v)=\int_\Omega fv\,\mathrm{d}x,\qquad \langle g,v\rangle=\int_{\Gamma_N}gv\,\mathrm{d}s.$$

**定义 (线性有限元离散)** @290

利用有限元方法离散：求解 $u_h\in V_h$，使得

$$a(u_h,v_h)=(f,v_h)+\langle g,v_h\rangle,\quad \forall v_h\in V_h,\tag{6.4.6}$$

其中 $V_h\subset H_{\Gamma_D}^1(\Omega)$ 为线性有限元空间。

**定义 (后验误差估计子与边跳跃)** @290

对给定网格 $\mathcal M_h$，定义单元后验误差估计子与边跳跃

$$\eta_K^2=\|h_Kf\|_{L^2(K)}^2+\frac{1}{2}\sum_{e\subset\partial K\cap\Omega}\|h_e^{1/2}J_e\|_{L^2(e)}^2+\sum_{e\subset\partial K\cap\Gamma_N}\|h_e^{1/2}J_e\|_{L^2(e)}^2,$$

$$J_e=[\![\nabla u_h\cdot\mathbf n]\!]=\begin{cases}(\nabla u_h|_{K_1}-\nabla u_h|_{K_2})\cdot\mathbf n,&e=K_1\cap K_2,\\[2pt](\nabla u_h|_K\cdot\mathbf n-g),&e=\partial K\cap\Gamma_N.\end{cases}$$

**定理 6.4.1 (上界估计)** @290

给定网格 $\mathcal M_h$，存在仅依赖于网格最小角的常数 $C_1>0$，使得

$$\|u-u_h\|_\Omega^2\leqslant C_1\sum_{K\in\mathcal M_h}\eta_K^2,\tag{6.4.7}$$

其中范数 $\|v\|_\Omega=a(v,v)^{1/2}$，常数 $C_1$ 与网格尺寸无关。

**命题 (Galerkin正交性)** @290

由 (6.4.5) 和 (6.4.6) 可得

$$a(u-u_h,v_h)=0,\quad \forall v_h\in V_h.\tag{6.4.8}$$

**引理 (Clément插值误差估计)** @291

对非光滑函数 $v$，取 $\Pi_h$ 为 Clément 插值，则

$$\|v-\Pi_hv\|_{L^2(K)}\leqslant Ch_K\|\nabla v\|_{L^2(\omega_K)},\tag{6.4.11}$$

$$\|v-\Pi_hv\|_{L^2(e)}\leqslant Ch_e^{1/2}\|\nabla v\|_{L^2(\omega_e)},\tag{6.4.12}$$

其中 $\omega_K$ 是与 $K$ 相交的所有单元的并集，$\omega_e=\omega_{K_1}\cup\omega_{K_2}$，$e=K_1\cap K_2$。

**构造 (单元bubble函数)** @291

在单元 $K$ 上引入 bubble 函数

$$\mathrm b_K=\begin{cases}27\lambda_{K,1}\lambda_{K,2}\lambda_{K,3},&\text{在 }K\text{ 上},\\0,&\text{在 }\Omega\setminus K\text{ 上}.\end{cases}\tag{6.4.15}$$

令 $v_K=f_K\mathrm b_K$，则

$$\int_Kf_Kv_K\,\mathrm{d}x=\frac{9}{20}|K||f_K|^2=\frac{9}{20}\|f_K\|_{L^2(K)}^2.\tag{6.4.16}$$

**定理 6.4.2 (下界估计)** @291

给定网格 $\mathcal M_h$，存在仅依赖于网格最小角的常数 $C_2>0$，使得对任意 $K\in\mathcal M_h$ 有

$$\eta_K^2\leqslant C_2\|u-u_h\|_K^2+C_2\sum_{K\in K^*}\|h_K(f-f_K)\|_{L^2(K)}^2,\tag{6.4.14}$$

其中 $f_K=|K|^{-1}\int_Kf\,\mathrm{d}x$，$K^*$ 是与 $K$ 至少有一条公共边的所有单元的并集。

**构造 (边bubble函数)** @292

对 $e=K_1\cap K_2$ 引入边 bubble 函数

$$\mathrm b_e=\begin{cases}4\lambda_{K_i,1}\lambda_{K_i,2},&\text{在 }K_i\text{ 上},\ i=1,2,\\0,&\text{在 }\Omega\setminus\Omega_e\text{ 上},\end{cases}\tag{6.4.19}$$

其中 $\Omega_e=K_1\cup K_2$。令 $v_e=J_eb_e$，则

$$\int_eJ_ev_e\,\mathrm{d}s=\frac{2}{3}h_e|J_e|^2=\frac{2}{3}\|J_e\|_{L^2(e)}^2.\tag{6.4.20}$$

**注 6.4.3 (自适应方法的类型)** @294

残量型自适应方法基于后验误差估计自动加密网格，又称 $h$-自适应方法。网格不变而调节单元插值多项式次数的方法称 $p$-自适应方法；同时加密网格与增加次数者称 $hp$-自适应方法；不加密网格而移动已有网格者称 $r$-自适应方法。

**注 (其他自适应方法)** @294

此外，自适应有限元方法还包括基于局部解误差估计的方法以及基于梯度重构的方法等，详见 Verfürth [132]。

#### 6.4.2 自适应算法 @294

**算法 6.4.4 (自适应加密算法)** @294

给定 $\mathrm{TOL}>0$，$\theta\in(0,1)$。

- 在 $\Omega$ 内三角剖分生成初始网格 $\mathcal M_h$；- 在 $\mathcal M_h$ 上求解离散问题，计算各单元后验误差估计子 $\eta_K$；- 当 $\eta_{\mathrm{FEM}}=\left(\sum_{K\in\mathcal M_h}\eta_K^2\right)^{1/2}>\mathrm{TOL}$ 时循环执行：- 标记加密单元 $\eta_K>\theta\max_{K\in\mathcal M_h}\eta_K$；- 加密 $\mathcal M_h$ 中被标记的单元得到新网格，仍记为 $\mathcal M_h$；- 在 $\mathcal M_h$ 上求解离散问题，计算各单元后验误差估计子 $\eta_K$。

**例 (L形区域上的Laplace方程)** @295

作为算例，考虑 Laplace 方程在 L 形区域 $\Omega=(-1,1)^2\setminus[0,1]\times[-1,0]$ 上的混合边值问题

$$-\Delta u=0,\quad \text{在 }\Omega\text{ 内},\tag{6.4.28}$$

其中 $u=g_1$ 于 $\Gamma_D$，$\partial u/\partial\mathbf n=g_2$ 于 $\Gamma_N$（原书式 (6.4.29)、(6.4.30)）；精确解在极坐标下为

$$u(r,\theta)=r^{2/3}\sin\left(\frac{2}{3}\theta\right).\tag{6.4.31}$$

试讨论其正则性及一致网格与自适应网格下的收敛阶。

**命题 (L形区域解的正则性与一致网格收敛阶)** @295

容易验证上述解 $u\notin H^2(\Omega)$，因此在一致加密网格下不能达到最优下降阶 $O(h)$，事实上仅能达到 $O(h^{2/3})$，在二维情形下即为 $O(N^{-1/3})$，其中 $N$ 为自由度。

**命题 (自适应网格的局部加密)** @296

采用自适应算法求解时，网格在 L 形区域的凹角处被自动加密，凹角附近单元尺寸明显小于远离凹角处。

**命题 (自适应解的误差下降阶)** @297

计算解的 $H^1$-误差 $\|\nabla u-\nabla u_h\|_{L^2(\Omega)}$ 与后验误差 $\eta_{\mathrm{FEM}}$ 随自由度 $N$ 的下降趋势均为 $O(N^{-1/2})$，即自适应方法在有奇性的情况下仍达到误差的最优下降阶。

#### 习题（p297）

**习题 6.4.2-1 (验证给定函数为方程解)** @297

证明：(6.4.31) 中定义的 $u(r,\theta)$ 是 Laplace 方程的解。

**习题 6.4.2-2 (证明解不属于二阶空间)** @297

设 $\Omega$ 为算例中的 L 形计算区域，对于 (6.4.31) 式中定义的 $u(r,\theta)$，证明：$u\notin H^2(\Omega)$。

**习题 6.4.2-3 (一致网格误差下降阶观察)** @297

用一致加密网格求解本小节算例，画出计算解的 $H^1$-误差曲线，观察 $H^1$-误差随自由度 $N$ 的下降阶。
