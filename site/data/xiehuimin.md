# 数学分析习题课讲义

作者：谢惠民、恽自求、易法槐、钱定边

源文件：谢惠民.pdf

> 第 2 版，上册第 1–12 章，下册第 13–26 章。习题按原书节号和各册印刷页码录入。PDF 页码分别为上册印刷页加 17、下册印刷页加 454。

> 本文件由数学命题索引自动生成，包含正文陈述与已录入习题；习题可能尚未完全录入。

## 第1章 引论

### 1.3 几个常用的初等不等式（p3–9）

**命题 1.3.6 (三角不等式)** @7

若 $0<x<\pi/2$，则 $\sin x<x<\tan x$（角度以弧度计）。

#### 习题（p7–9）

**习题 1** @7

关于 Bernoulli 不等式的推广：

(1) 证明当 $-2\le h\le-1$ 时，$(1+h)^n\ge1+nh$ 仍成立。

(2) 证明当 $h\ge0$ 时，$(1+h)^n\ge n(n-1)h^2/2$，并推广之。

(3) 证明若 $a_i>-1$（$i=1,\ldots,n$）且同号，则$$\prod_{i=1}^n(1+a_i)\ge1+\sum_{i=1}^n a_i.$$

**习题 2** @7

以下关于阶乘的不等式均可由平均值不等式得到。

(1) 证明当 $n>1$ 时，$n!<[(n+1)/2]^n$。

(2) 利用 $(n!)^2=(n\cdot1)[(n-1)\cdot2]\cdots(1\cdot n)$，证明当 $n>1$ 时，$n!<[(n+2)/\sqrt6]^n$。

(3) 比较 (1) 和 (2) 中两个不等式的优劣，并说明原因。

(4) 证明对任意实数 $r$，有 $(n!)^r\le n^{-n}(\sum_{k=1}^n k^r)^n$。

原书另参见第二章参考题及 11.4.2 小节的 Wallis 公式和 Stirling 公式。

**习题 3** @8

证明几何平均值与调和平均值的不等式：若 $a_k>0$（$k=1,\ldots,n$），则$$\left(\prod_{k=1}^n a_k\right)^{1/n}\ge\frac{n}{\sum_{k=1}^n 1/a_k}.$$

**习题 4** @8

证明当 $a,b,c$ 为非负数时，$$\sqrt[3]{abc}\le\sqrt{\frac{ab+bc+ca}{3}}\le\frac{a+b+c}{3}.$$

这个结果还可以推广到 $n$ 个非负数的情况。

**习题 5** @8

证明下列不等式：

(1) $|a-b|\ge |a|-|b|$ 和 $|a-b|\ge\big||a|-|b|\big|$。

(2) $|a_1|-\sum_{k=2}^n|a_k|\le|\sum_{k=1}^n a_k|\le\sum_{k=1}^n|a_k|$。又问左边可否为 $\big||a_1|-\sum_{k=2}^n|a_k|\big|$？

(3) $\dfrac{|a+b|}{1+|a+b|}\le\dfrac{|a|}{1+|a|}+\dfrac{|b|}{1+|b|}$。

(4) $|(a+b)^n-a^n|\le(|a|+|b|)^n-|a|^n$。

**习题 6** @8

按下列提示给出 Cauchy 不等式的不同证明：

(1) 用数学归纳法。

(2) 用 Lagrange 恒等式$$ \sum_{k=1}^n a_k^2\sum_{k=1}^n b_k^2-\left(\sum_{k=1}^n|a_kb_k|\right)^2 =\frac12\sum_{k=1}^n\sum_{i=1}^n(|a_k||b_i|-|a_i||b_k|)^2. $$

(3) 用不等式 $|AB|\le(A^2+B^2)/2$。

(4) 构造复数列 $c_k=a_k^2-b_k^2+2\mathrm i|a_kb_k|$（$k=1,\ldots,n$），再利用 $|\sum_{k=1}^n c_k|\le\sum_{k=1}^n|c_k|$。

**习题 7** @9

用向前–向后数学归纳法证明，若 $0<x_i\le1/2$（$i=1,\ldots,n$），则$$ \frac{\prod_{i=1}^n x_i}{(\sum_{i=1}^n x_i)^n} \le\frac{\prod_{i=1}^n(1-x_i)}{[\sum_{i=1}^n(1-x_i)]^n}. $$

此不等式由樊畿（Fan Ky）得到，相关研究和推广见原书参考文献 [30]。

**习题 8** @9

设 $a,c,g,t$ 均为非负数，且 $a+c+g+t=1$。证明 $a^2+c^2+g^2+t^2\ge1/4$，并证明等号成立的充要条件是 $a=c=g=t=1/4$。本题来自 DNA 序列分析。

### 1.4 逻辑符号与对偶法则（p9–11）

**注 (对偶法则)** @10

写出带量词的命题的否定时，保持量词的次序，把每个 $\forall$ 换成 $\exists$，把每个 $\exists$ 换成 $\forall$，最后否定量词所约束的命题。

#### 习题（p11）

**习题 1** @11

以正面方式写出下列命题或叙述的否定（有几题可在以后再做）。

(1) 数集 $A$ 有上界。

(2) 数集 $A$ 的最小值是 $b$。

(3) $f$ 是区间 $(a,b)$ 上的单调增加函数。

(4) $f$ 是区间 $(a,b)$ 上的单调函数。

(5) $A\subset B$。

(6) $A-B\ne\varnothing$。

(7) 数列 $\{x_n\}$ 是无穷小量。

(8) 数列 $\{x_n\}$ 是正无穷大量。

## 第11章 积分学的应用

### 11.1 积分学在几何计算中的应用（p336–344）

**注 (习题入口)** @343

本节练习题见原书 11.1.4。

#### 习题（p343–344）

**习题 1** @343

设椭圆方程为 $Ax^2+2Bxy+Cy^2=1$，其中 $A>0$，$\Delta=AC-B^2>0$。试用例题 11.1.1 中的第三种方法（即公式 (11.1)）证明椭圆所围面积为 $\pi/\sqrt\Delta$。

**习题 2** @343

试以公式 (11.1) 为出发点，推导极坐标下的扇形面积计算公式 (11.2)。

**习题 3** @343

已知三个半径为 $r$ 的圆，每个圆的圆周都通过另外两个圆的圆心。求三个圆公共部分的面积。（本题有不用微积分的初等解法。）

**习题 4** @343

周长一定的等腰三角形，腰与底的比例为多少时，绕底边旋转所得的旋转体体积最大？

**习题 5** @344

半轴长为 $a,b$ 的椭圆在曲线 $y=c\sin(x/a)$ 上无滑动滚动。问 $a,b,c$ 满足什么关系时，椭圆沿曲线滚过一个周期恰好转一周？

**习题 6** @344

在单位圆周上任取一段位于第一象限、长度为 $s$ 的弧。设位于该弧下方、$x$ 轴上方的曲边梯形面积为 $A$，位于该弧左侧、$y$ 轴右侧的曲边梯形面积为 $B$。证明 $A+B$ 只依赖于 $s$。

**习题 7** @344

求由抛物线 $y^2=2x$ 与过其焦点的弦所围图形面积的最小值。

**习题 8** @344

至少用两种方法计算下列三个圆的公共部分的面积：$x^2+y^2\le4$，$(x-2)^2+y^2\le4$，$x^2+(y-2)^2\le4$。

**习题 9** @344

求椭圆柱 $\frac{x^2}{16}+\frac{y^2}{100}\le1$ 夹在平面 $z=0$、$y=2z$ 之间部分的体积。

**习题 10** @344

求圆柱面 $x^2+y^2=a^2$ 与 $x^2+z^2=a^2$ 所围立体区域的体积。这个区域在中国古代数学中称为牟合方盖。

### 11.2 不等式（p344–354）

**注 (习题入口)** @353

本节练习题见原书 11.2.5。

#### 习题（p353–354）

**习题 1** @353

设 $f$ 在 $[a,b]$ 上单调增加。证明对每个 $c\in(a,b)$，$F(x)=\int_c^x f(t)\,dt$ 为 $[a,b]$ 上的下凸函数。

**习题 2** @353

设 $f$ 在 $[0,+\infty)$ 上下凸。证明 $F(x)=\frac1x\int_0^x f(t)\,dt$ 在 $(0,+\infty)$ 上下凸。

**习题 3** @353

设 $f$ 是 $[0,1]$ 上非负的上凸函数。证明 $\int_0^1 2f(x)\,dx\ge\max_{x\in[0,1]} f(x)$。

**习题 4** @353

设 $f$ 在 $[a,b]$ 上上凸且可微，$f(a)=f(b)=0$，$f'(a)=\alpha>0$，$f'(b)=\beta<0$。证明 $0\le\int_a^b f(x)\,dx\le\frac12\alpha\beta\frac{(b-a)^2}{\beta-\alpha}$。

**习题 5** @353

设 $f\in C^1[0,2]$，$f(0)=f(2)=1$，$|f'(x)|\le1$。证明 $\left|\int_0^2 f(x)\,dx\right|\ge1$。

**习题 6** @353

设 $f\in C[a,b]$ 且处处大于 $0$。证明 $\int_a^b f(x)\,dx\int_a^b\frac{dx}{f(x)}\ge(b-a)^2$。

**习题 7** @353

设 $f\in R[a,b]$ 非负，$\int_a^b f(x)\,dx=1$，$k$ 为实数。证明 $(\int_a^b f(x)\cos kx\,dx)^2+(\int_a^b f(x)\sin kx\,dx)^2\le1$。

**习题 8** @353

设 $f\in C^1[a,b]$ 且 $f(a)=0$，证明比例题 11.2.3 更强的不等式 $\int_a^b f^2(x)\,dx\le\frac{(b-a)^2}{2}\int_a^b(f'(x))^2\,dx-\frac12\int_a^b(f'(x))^2(x-a)^2\,dx$。

**习题 9** @353

设 $f$ 在 $[0,1]$ 上可微，$f(0)=0$，且 $0\le f'(x)\le1$（$0<x<1$）。证明 $(\int_0^1 f(x)\,dx)^2\ge\int_0^1 f^3(x)\,dx$，且等号当且仅当 $f(x)\equiv0$ 或 $f(x)=x$ 时成立。

**习题 10** @354

(1) 用 Young 不等式证明 $ab\le e^{a-1}+b\ln b$（$a,b\ge1$）；(2) 设 $f\in R[a,b]$，用 Minkowski 不等式证明 $\int_0^\pi |f(x)-\sin x|^2\,dx\le3/4$ 和 $\int_0^\pi |f(x)-\cos x|^2\,dx\le3/4$ 不能同时成立。

### 11.3 积分估计与近似计算（p354–360）

**注 (习题入口)** @359

本节练习题见原书 11.3.3。

#### 习题（p359–360）

**习题 1** @359

证明下列不等式：

(1) $\int_0^{\sqrt{2\pi}}\sin x^2\,dx>0$；(2) $\frac1{20\sqrt[3]2}<\int_0^1\frac{x^{19}}{\sqrt[3]{1+x^6}}\,dx<\frac1{20}$；(3) $\int_0^{\pi/2}x(\frac{\sin nx}{\sin x})^4\,dx<\frac{n^2\pi^2}{4}$；(4) $0<\frac\pi2-\int_0^{\pi/2}\frac{\sin x}{x}\,dx<\frac{\pi^3}{144}$；(5) $0.005<\int_0^{100}\frac{e^{-x}}{x+100}\,dx<0.01$；(6) $\frac29\pi^2<\int_{\pi/6}^{\pi/2}\frac{2x}{\sin x}\,dx<\frac13\pi^2$。

**习题 2** @359

设 $f$ 在 $[0,a]$（$a>0$）上有可积导函数。证明 $|f(0)|\le\frac1a\int_0^a|f(x)|\,dx+\int_0^a|f'(x)|\,dx$。

**习题 3** @359

设 $f$ 在 $[0,1]$ 上有可积导函数。证明 $\int_0^1 |f(x)|\,dx\le\max\{\int_0^1|f'(x)|\,dx,|\int_0^1 f(x)\,dx|\}$。

**习题 4** @359

设 $f$ 在 $[a,b]$ 上可微，$|f'(x)|\le M$，且 $\int_a^b f(x)\,dx=0$。令 $F(x)=\int_a^x f(t)\,dt$。证明：(1) $|F(x)|\le M(b-a)^2/8$；(2) 若另有 $f(a)=f(b)=0$，则 $|F(x)|\le M(b-a)^2/16$。

**习题 5** @359

证明对每个正整数 $n$，$\frac23 n\sqrt n<1+\sqrt2+\cdots+\sqrt n<\frac{4n+3}{6}\sqrt n$。

**习题 6** @359

设 $f$ 在 $[a,b]$ 上可微，$f(a)=f(b)=0$，$|f'(x)|\le M$。证明 $|\int_a^b f(x)\,dx|\le\frac M4(b-a)^2$。

**习题 7** @359

设 $f$ 在 $[a,b]$ 上二阶可微，$f(a)=f(b)=0$，$|f''(x)|\le M$。证明 $|\int_a^b f(x)\,dx|\le\frac M{12}(b-a)^3$。

**习题 8** @360

（矩形公式）设 $f\in C^2[a,b]$。证明存在 $\xi\in(a,b)$，使得 $\int_a^b f(x)\,dx-(b-a)f(\frac{a+b}{2})=\frac{f''(\xi)(b-a)^3}{24}$。

**习题 9** @360

设 $f$ 在 $[-1,1]$ 上可微，存在 $a\in(0,1)$ 使 $\int_{-a}^a f(x)\,dx=0$。证明 $|\int_{-1}^1 f(x)\,dx|\le M(1-a^2)$。校注：原书未定义 $M$，这里取 $|f'|$ 在 $[-1,1]$ 上的上界。

**习题 10** @360

设 $f$ 在 $[0,1]$ 上可微，$|f'(x)|\le M$。证明 $|\int_0^1 f(x)\,dx-\frac1n\sum_{k=1}^n f(k/n)|\le M/(2n)$。

**习题 11** @360

设 $f$ 在 $[0,1]$ 上可微，且 $f'\in R[0,1]$。定义 $A_n=\int_0^1 f(x)\,dx-\frac1n\sum_{k=1}^n f(k/n)$。证明 $\lim_{n\to\infty}nA_n=\frac12(f(0)-f(1))$。

**习题 12** @360

设 $f$ 在 $[0,1]$ 上二阶可微，且 $f''\in R[0,1]$。定义 $B_n=\int_0^1 f(x)\,dx-\frac1n\sum_{k=1}^n f(\frac{2k-1}{2n})$。证明 $\lim_{n\to\infty}n^2B_n=\frac1{24}(f'(1)-f'(0))$。

### 11.4 积分学在分析中的其他应用（p360–369）

**注 (习题入口)** @368

本节练习题见原书 11.4.5。

#### 习题（p368–369）

**习题 1** @368

求下列极限，均令 $n\to\infty$：

(1) $\displaystyle n\sum_{k=1}^n\frac1{n^2+k^2}$；(2) $\displaystyle\sum_{k=0}^{n-1}\frac1{\sqrt{n(n+k)}}$；(3) $\displaystyle\frac{[1^a+3^a+\cdots+(2n-1)^a]^{b+1}}{[2^b+4^b+\cdots+(2n)^b]^{a+1}}$，其中 $a,b\ne-1$；(4) $\displaystyle\prod_{k=0}^{n-1}(2+\cos(k\pi/n))^{\pi/n}$；(5) $\displaystyle\frac1n\sqrt[n]{n(n+1)\cdots(2n-1)}$；(6) $\displaystyle\frac1{n^2}\sum_{k=1}^n\sqrt{(nx+k)(nx+k-1)}$，其中 $x>0$。

第 (4) 小题可利用本章第二组参考题第 2 题中的 Poisson 积分，第 (6) 小题可利用第十章第一组参考题第 3 题。

**习题 2** @368

证明对每个 $A\in(2/3,1)$，存在 $N$，使 $n>N$ 时 $\sqrt1+\sqrt2+\cdots+\sqrt n<An^{3/2}$。与 11.3.3 的第 5 题比较方法和结果。

**习题 3** @368

设 $f\in C[0,1]$，且处处大于 $0$。求 $\lim_{n\to\infty}\sqrt[n]{f(1/n)f(2/n)\cdots f((n-1)/n)f(1)}$，由此导出算术平均值与几何平均值不等式的积分形式，并与 11.2.1 的不等式 (11.10) 比较。

**习题 4** @369

设 $A_n=\frac1{n+1}+\frac1{n+2}+\cdots+\frac1{2n}$。求 $\lim_{n\to\infty}n(\ln2-A_n)$。

**习题 5** @369

设 $B_n=\frac2{2n+1}+\frac2{2n+3}+\cdots+\frac2{4n-1}$。求 $\lim_{n\to\infty}n^2(\ln2-B_n)$。

**习题 6** @369

求 $\lim_{n\to\infty}\sqrt n\int_{-1}^1(1-x^2)^n\,dx$。

**习题 7** @369

试从 Stirling 公式（命题 11.4.2）的证明中推出 $n!=\sqrt{2\pi n}(n/e)^n e^{\theta_n/(4n)}$，其中 $0<\theta_n<1$。（第二组参考题第 15 题有更精细的结果。）

**习题 8** @369

试写出 $(2n)!!$、$(2n-1)!!$ 和 $C_{2n}^n$ 的渐近公式。

**习题 9** @369

利用 Stirling 公式计算：(1) $\lim_{n\to\infty}(1+1/n)^{n^2}\frac{n!}{n^n\sqrt n}$；(2) $\lim_{n\to\infty}(-1)^n\binom{-1/2}{n}\sqrt n$。

**习题 10** @369

证明 $\lim_{n\to\infty}\sqrt n\prod_{k=1}^n\frac{e^{1-1/k}}{(1+1/k)^k}=\frac{\sqrt{2\pi}}{e^{1+\gamma}}$，其中 $\gamma$ 是 Euler 常数。

### 11.5 对于教学的建议（p369–374）

**注 (参考题入口)** @370

原书 11.5.2 的两组参考题见本章习题入口。

### 第11章 习题（p370–374）

#### 第一组参考题

**习题 1** @370

设 $f\in C^1[0,1]$，$f(0)=0$，$f(1)=1$。证明 $\int_0^1 |f(x)-f'(x)|\,dx\ge1/e$。

**习题 2** @370

设 $a>0$。证明 $\int_0^\pi xa^{\sin x}\,dx\int_0^{\pi/2}a^{-\cos x}\,dx\ge\pi^3/4$。

**习题 3** @370

（Tchebycheff 不等式）(1) 设 $F\in C[a,b]$，处处大于 $0$ 且单调减少。证明 $\int_a^b F(x)\,dx\int_a^b xF^2(x)\,dx\le\int_a^b F^2(x)\,dx\int_a^b xF(x)\,dx$。

(2) 设 $f,g$ 在 $[a,b]$ 上可积，对 $x<y$ 有 $(f(x)-f(y))(g(x)-g(y))\ge0$，另设 $p\in R[a,b]$ 且处处大于 $0$。证明 $\int_a^b p(x)f(x)\,dx\int_a^b p(x)g(x)\,dx\le\int_a^b p(x)\,dx\int_a^b p(x)f(x)g(x)\,dx$。

**习题 4** @370

设 $f$ 在 $[0,1]$ 上连续，且 $0\le f(x)<1$。证明 $\int_0^1\frac{f(x)}{1-f(x)}\,dx\ge\frac{\int_0^1 f(x)\,dx}{1-\int_0^1 f(x)\,dx}$。

**习题 5** @370

证明 $\int_0^1\frac{\cos x}{\sqrt{1-x^2}}\,dx\ge\int_0^1\frac{\sin x}{\sqrt{1-x^2}}\,dx$。

**习题 6** @371

设 $f^{(2n)}\in C[a,b]$，且 $f^{(k)}(a)=f^{(k)}(b)=0$（$k=0,1,\ldots,n-1$）。证明 $\left|\int_a^b f(x)\,dx\right|\le\frac{(n!)^2(b-a)^{2n+1}}{(2n)!(2n+1)!}\max_{a\le x\le b}|f^{(2n)}(x)|$。

**习题 7** @371

设 $f,g\in C[a,b]$，$f$ 不恒为零，$g$ 处处大于 $0$。记 $d_n=\int_a^b|f(x)|^ng(x)\,dx$（$n=1,2,\ldots$）。证明 $\{d_{n+1}/d_n\}$ 收敛，并求其极限。

**习题 8** @371

计算 $\lim_{n\to\infty}[\frac{\sin(\pi/n)}{n+1}+\frac{\sin(2\pi/n)}{n+1/2}+\cdots+\frac{\sin\pi}{n+1/n}]$。

**习题 9** @371

对任意实数 $a$，证明 $\lim_{n\to\infty}\prod_{k=1}^{n+1}\cos(\frac{\sqrt{2k-1}}{n}a^2)=e^{-a^4/2}$。

**习题 10** @371

设 $f$ 是 $[1,+\infty)$ 上的非负单调减少函数。令 $a_n=\sum_{k=1}^n f(k)-\int_1^n f(x)\,dx$（$n\in\mathbb N_+$）。证明 $\{a_n\}$ 收敛。

取 $f(x)=1/x$，即得关于 Euler 常数的命题 2.5.6；取 $f(x)=1/\sqrt x$，即得第二章第一组参考题第 14 题。

**习题 11** @371

计算 $\int_0^1\sin x^2\,dx$，使误差不超过 $0.001$。

**习题 12** @371

证明 $F(x)=\int_0^x\sin(1/t)\,dt$ 在 $(0,1]$ 上有无穷多个零点。

**习题 13** @371

设 $f$ 在 $[a,b]$ 上可导，$f'$ 单调增加，且 $f'(x)\ge m>0$。证明 $|\int_a^b\cos f(x)\,dx|\le2/m$。

**习题 14** @371

设 $f$ 在 $[a,b]$ 上连续可微，且 $f'(x)\ge m>0$、$|f(x)|\le\pi$。证明 $|\int_a^b\sin f(x)\,dx|\le2/m$。

**习题 15** @371

对 $n\in\mathbb N_+$，定义 $S_n=1+\frac{n-1}{n+2}+\frac{n-1}{n+2}\frac{n-2}{n+3}+\cdots+\frac{n-1}{n+2}\frac{n-2}{n+3}\cdots\frac1{2n}$。证明 $\lim_{n\to\infty}S_n/\sqrt n=\sqrt\pi/2$。

#### 第二组参考题

**习题 1** @372

曲线 $K$ 的极坐标方程为 $\rho=\rho(\theta)$，$0\le\theta\le\pi$，$\rho\in C[0,\pi]$。已知 $K$ 上任意两点间的距离不超过 $1$，证明由 $K$ 与射线 $\theta=0$、$\theta=\pi$ 围成的扇形面积 $S=\frac12\int_0^\pi\rho^2(\theta)\,d\theta\le\pi/4$。

**习题 2** @372

设 $f\in C[a,b]$ 且处处大于 $0$。记 $f_{kn}=f(a+kh_n)$，$h_n=(b-a)/n$，$k=1,\ldots,n$。证明 $\lim_{n\to\infty}\sqrt[n]{f_{1n}f_{2n}\cdots f_{nn}}=\exp[\frac1{b-a}\int_a^b\ln f(x)\,dx]$，并用它证明 Poisson 积分 $\frac1{2\pi}\int_0^{2\pi}\ln(1-2r\cos x+r^2)\,dx=2\ln r$（$r>1$）。

**习题 3** @372

设 $f\in C[0,1]$，$\int_0^1x^2f(x)\,dx=1$。证明：(1) $\max_{x\in[0,1]}|f(x)|\ge3$；(2) 若另有 $\int_0^1xf(x)\,dx=0$，则 $\max_{x\in[0,1]}|f(x)|>10.2$。

**习题 4** @372

设 $f\in C[0,1]$，且对某个正整数 $n>1$ 有 $\int_0^1 f(x)\,dx=\int_0^1xf(x)\,dx=\cdots=\int_0^1x^{n-1}f(x)\,dx=0$，$\int_0^1x^nf(x)\,dx=1$。证明 $\max_{x\in[0,1]}|f(x)|\ge2^n(n+1)$。

**习题 5** @372

求使 $c_1\le\int_a^b\frac{\sin x}{x}\,dx\le c_2$ 成立的最佳常数 $c_1,c_2$，分别讨论：(1) $0\le a<b$；(2) $a<b$。

**习题 6** @372

Young 不等式（命题 11.2.3）中的可微条件可去掉，还能得到另一方向的不等式。设 $f\in C[0,+\infty)$ 严格单调增加，$f(0)=0$，反函数为 $g$。对 $a,b>0$，证明 $ab\le\int_0^a f(x)\,dx+\int_0^b g(y)\,dy\le bg(b)+af(a)-f(a)g(b)$，解释其几何意义，并证明等号成立的充要条件为 $b=f(a)$（即 $a=g(b)$）。

**习题 7** @373

设 $f\in C(a,b)$。证明：(1) 若对一切 $a<x_1<x_2<b$，$f(\frac{x_1+x_2}{2})\le\frac1{x_2-x_1}\int_{x_1}^{x_2}f(x)\,dx$，则 $f$ 下凸；(2) 若对一切这样的 $x_1,x_2$，$\frac1{x_2-x_1}\int_{x_1}^{x_2}f(x)\,dx\le\frac{f(x_1)+f(x_2)}2$，则 $f$ 下凸；(3) 若上述任一不等式始终取等号，则 $f$ 只能是线性函数。

**习题 8** @373

设 $f\in C^1[0,a]$，$f(0)=0$。(1) 证明 $\int_0^a|f(x)f'(x)|\,dx\le\frac a2\int_0^a|f'(x)|^2\,dx$，等号当且仅当 $f(x)=cx$ 时成立；(2) （Opial 不等式）增设 $f(a)=0$ 且 $f$ 在 $(0,a)$ 上大于 $0$，证明 $\int_0^a|f(x)f'(x)|\,dx\le\frac a4\int_0^a|f'(x)|^2\,dx$。

**习题 9** @373

（Bellman–Gronwall 不等式）设 $f,g$ 为 $x\ge0$ 上的非负连续函数，且 $f(x)\le A+\int_0^x f(t)g(t)\,dt$，其中 $A>0$。证明 $f(x)\le A\exp(\int_0^x g(t)\,dt)$（$x\ge0$）。

**习题 10** @373

设 $f\in C^2[0,1]$，$f(0)=f(1)=0$，且 $f$ 在 $(0,1)$ 中无零点。证明 $\int_0^1|\frac{f''(x)}{f(x)}|\,dx>4$，且 $4$ 为最佳下界。

**习题 11** @374

设 $f$ 在 $[0,1]$ 上可积，且 $0<m\le f(x)\le M$。证明 $\int_0^1 f(x)\,dx\int_0^1\frac1{f(x)}\,dx\le\frac{(m+M)^2}{4mM}$。（Kantorovich 不等式。）

**习题 12** @374

设非常值函数 $f$ 在 $[a,b]$ 上可微，且 $f(a)=f(b)=0$。证明在 $[a,b]$ 内至少存在一点 $\xi$，使 $|f'(\xi)|>\frac4{(b-a)^2}\int_a^b|f(x)|\,dx$。

**习题 13** @374

设 $f\in C^2[0,1]$，$f(0)=f(1)=f'(0)=0$，$f'(1)=1$。证明 $\int_0^1(f''(x))^2\,dx\ge4$，等号当且仅当 $f(x)=x^3-x^2$ 时成立。

**习题 14** @374

设 $f$ 在 $[a,b]$ 上处处大于 $0$，且对 $L>0$ 满足 Lipschitz 条件 $|f(x_1)-f(x_2)|\le L|x_1-x_2|$。若 $a\le c\le d\le b$，$\int_c^d\frac{dx}{f(x)}=\alpha$，$\int_a^b\frac{dx}{f(x)}=\beta$，证明 $\int_a^b f(x)\,dx\le\frac{e^{2L\beta}-1}{2L\alpha}\int_c^d f(x)\,dx$。

**习题 15** @374

用微分学或其他方法证明 $0<\frac12\ln\frac{1+x}{1-x}-x<\frac{x^3}{3(1-x^2)}$（$0<x<1$），并代入 $x=1/(2n+1)$ 得到比 (11.34) 更强的不等式。再证明比 (11.32) 更精细的 Stirling 公式 $\ln n!=\ln\sqrt{2\pi}+(n+\frac12)\ln n-n+\frac{\theta_n}{12n}$，亦即 $n!=\sqrt{2\pi n}(n/e)^n e^{\theta_n/(12n)}$，其中 $0<\theta_n<1$。

## 第12章 广义积分

### 12.1 广义积分的定义（p375–378）

**注 (习题入口)** @378

本组题见原书 12.1.3。

#### 习题（p378）

**习题 1** @378

设 $f$ 在 $[0,+\infty)$ 上非负连续，且 $\int_0^{+\infty}f=0$。证明 $f\equiv0$。

**习题 2** @378

若广义积分 $\int_a^b f^2$ 收敛，称 $f$ 在 $[a,b]$ 上平方可积。分别就无穷限积分和无界积分讨论平方可积性与绝对可积性的关系。

**习题 3** @378

设 $f\in C(0,1]$，$f(0^+)=+\infty$，定义 $f_n(x)=\min\{f(x),n\}$（$0<x\le1$，$n\in\mathbb N_+$）。证明 $\int_0^1 f$ 收敛当且仅当 $\lim_{n\to\infty}\int_0^1 f_n(x)\,dx$ 存在且有限。

**习题 4** @378

设 $f$ 在 $\mathbb R$ 上内闭可积，$\int_{-\infty}^{+\infty}f^2$ 收敛。证明对任意实数 $a$，$\int_{-\infty}^{+\infty}|f(x)f(x+a)|\,dx$ 收敛。

**习题 5** @378

设 $f$ 在 $\mathbb R$ 上内闭可积，且 $\lim_{x\to+\infty}f(x)=A$、$\lim_{x\to-\infty}f(x)=B$ 都有限。证明对任意 $a>0$，$\int_{-\infty}^{+\infty}[f(x+a)-f(x)]\,dx$ 收敛，并求其值。

**习题 6** @378

指出以下计算的错误，说明理由，并计算积分的主值：对 $\int_{-1/2}^{1/2}\frac{dx}{x\sqrt{1-x^2}}$，因被积函数是奇函数，积分区间关于原点对称，所以积分为零。

### 12.2 广义积分的敛散性判别法（p379–388）

**注 (习题入口)** @387

本组题见原书 12.2.3。

#### 习题（p387–388）

**习题 1** @387

判断下列积分的敛散性，若收敛，区分条件收敛与绝对收敛：

(1) $\int_0^\infty x\sin^4x\,dx$；

(2) $\int_3^\infty\frac{\ln\ln x}{\ln x}\sin x\,dx$；

(3) $\int_0^\infty\frac{e^{\cos x}\sin(\sin x)}{x}\,dx$；

(4) $\int_1^\infty\ln\frac{x^2}{x^2-1}\,dx$；

(5) $\int_1^\infty\ln(\cos(1/x)+\sin(1/x))\,dx$；

(6) $\int_0^1\frac1x\ln\frac{1+x}{1-x}\,dx$；

(7) $\int_0^\infty[1/\sqrt{x}-\sqrt{\ln(1+1/x)}]\,dx$；

(8) $\int_0^\infty\frac{\sin x}{\sqrt{x+\cos x}}\,dx$。

**习题 2** @387

对下列积分，确定绝对收敛、条件收敛与发散的参数范围：

(1) $\int_0^{\pi/2}\frac{dx}{\sin^p x\cos^q x}$；

(2) $\int_0^\infty\frac{\cos x}{1+x^p}\,dx$（$p>0$）；

(3) $\int_0^\infty\frac{\sin x}{x}|\ln x|^p\,dx$；

(4) $\int_0^\infty\frac{\ln(1+x)}{x^p}\,dx$；

(5) $\int_0^\infty\frac{\sin x^2}{1+x^p}\,dx$（$p\ge0$）；

(6) $\int_0^\infty\frac{x^p\sin x}{1+x^q}\,dx$；

(7) $\int_0^\infty\frac{e^{\sin x}\sin2x}{x^p}\,dx$；

(8) $\int_e^\infty\frac{dx}{(x-e)^p(\ln\ln x)^q}$。

**习题 3** @387

设 $a_1,\ldots,a_n$ 为互不相同的实数，$p_1,\ldots,p_n>0$，讨论 $\int_{-\infty}^\infty\frac{dx}{|x-a_1|^{p_1}\cdots|x-a_n|^{p_n}}$ 的敛散性。

**习题 4** @388

讨论 $\int_0^\infty[\ln(1+1/x)-1/(1+x)]\,dx$ 的敛散性。

**习题 5** @388

判断 $\int_0^\infty\frac{x\,dx}{1+x^4\sin^2x}$ 的敛散性。

**习题 6** @388

求 $F(x)=\int_0^\infty |t^2-1/t^2|^x\,dt$ 的定义域。

**习题 7** @388

设 $f'\in C[0,1]$ 且处处大于零。证明 $\int_0^1[f(x)-f(0)]x^{-p}\,dx$ 在 $p<2$ 时收敛，在 $p\ge2$ 时发散。

**习题 8** @388

设 $\int_a^\infty f$ 条件收敛。证明：(1) $\int_a^\infty(|f|\pm f)$ 发散；(2) $\displaystyle\lim_{x\to\infty}\frac{\int_a^x(|f|+f)}{\int_a^x(|f|-f)}=1$。

**习题 9** @388

设 $f\in C^1[a,+\infty)$ 单调，且 $f(+\infty)=0$。证明 $\int_a^\infty f'(x)\sin^2x\,dx$ 收敛。

**习题 10** @388

设 $f,g\in C^1[a,+\infty)$，$f'\ge0$，$f(+\infty)=0$，且 $g$ 在 $[a,+\infty)$ 上有界。证明 $\int_a^\infty f(x)g'(x)\,dx$ 收敛。

### 12.3 广义积分的计算（p388–395）

**注 (习题入口)** @393

本组题见原书 12.3.3。

#### 习题（p393–395）

**习题 1** @393

根据例题 12.3.1 的注：(1) 写出命题 10.4.5 在广义积分情形的推广并证明；(2) 推广该例题，说明 $f$ 在 $[0,+\infty)$ 上满足什么条件时，可用类似方法或命题 10.4.5 的推广形式证明其广义积分为零。

**习题 2** @394

计算下列广义积分：

(1) $\int_0^\infty e^{-x}|\sin x|\,dx$；

(2) $\int_1^\infty\frac{dx}{e^{x+1}+e^{3-x}}$；

(3) $\int_a^b\frac{dx}{\sqrt{(x-a)(b-x)}}$；

(4) $\int_0^\infty\frac{dx}{(1+x^2)^n}$（$n\in\mathbb N_+$）；

(5) $\int_0^1x^n(\ln(1/x))^m\,dx$（$n,m\in\mathbb N_+$）；

(6) $\int_0^\infty\frac{\sin(x-1/x)}{x}\,dx$；

(7) $\int_0^\infty\frac{\ln x}{(x^2+1)(x^2+4)}\,dx$；

(8) $\int_{-1}^1\frac d{dx}\left(\frac1{1+2^{1/x}}\right)\,dx$。

**习题 3** @394

用 Euler 积分（例题 12.3.4）计算：

(1) $\int_0^{\pi/2}\ln\tan x\,dx$；

(2) $\int_0^1\frac{\ln x}{\sqrt{1-x^2}}\,dx$；

(3) $\int_0^1\frac{\arcsin x}{x}\,dx$；

(4) $\int_0^{\pi/2}x\cot x\,dx$；

(5) $\int_0^\pi x\ln\sin x\,dx$；

(6) $\int_0^\pi\frac{x\sin x}{1-\cos x}\,dx$；

(7) $\int_0^\infty\frac{x}{\sqrt{e^{2x}-1}}\,dx$；

(8) $\int_0^{\pi/2}\ln|\sin^2x-a^2|\,dx$（$a^2\le1$）。

**习题 4** @394

用 Froullani 积分（例题 12.3.5 及其注）计算下列积分，$a,b>0$：

(1) $\int_0^\infty\frac{\arctan ax-\arctan bx}{x}\,dx$；

(2) $\int_0^\infty\frac{e^{-ax}-e^{-bx}}{x}\,dx$；

(3) $\int_0^\infty\frac{\cos ax-\cos bx}{x}\,dx$；

(4) $\int_0^\infty\frac{\sin ax\sin bx}{x}\,dx$；

(5) $\int_0^1\frac{x^{a-1}-x^{b-1}}{\ln x}\,dx$；

(6) $\int_0^\infty\frac{b\sin ax-a\sin bx}{x^2}\,dx$。

**习题 5** @394

用 Dirichlet 积分（例题 12.3.6）计算：

(1) $\int_0^\infty\frac{\sin^2x}{x^2}\,dx$；

(2) $\int_0^\infty\frac{\sin^4x}{x^2}\,dx$；

(3) $\int_0^\infty\frac{\sin^4x}{x^4}\,dx$；

(4) $\int_0^\infty\frac{x-\sin x}{x^3}\,dx$；

(5) $\int_{-\infty}^\infty\frac{\sin x}{x(x-\pi)}\,dx$；

(6) $\int_0^\infty\frac{\sin x^2}{x}\,dx$。

**习题 6** @395

用概率积分（例题 12.3.7）计算：(1) $\int_0^\infty\frac{e^{-x^2}}{(x^2+1/2)^2}\,dx$；(2) $\int_0^\infty e^{-a^2x^2-b^2/x^2}\,dx$。

**习题 7** @395

若 $a,b>0$ 且 $\int_0^\infty f(ax+b/x)\,dx$ 收敛，证明$$ \int_0^\infty f(ax+b/x)\,dx=\frac1a\int_0^\infty f(\sqrt{t^2+4ab})\,dt. $$

### 12.4 广义积分的特殊性质（p395–398）

**注 (习题入口)** @397

本组题见原书 12.4.2。

#### 习题（p397–398）

**习题 1** @397

设 $f$ 在 $[a,+\infty)$ 上可导，$f'$ 内闭可积，且 $\int_a^\infty f(x)\,dx$、$\int_a^\infty f'(x)\,dx$ 都收敛。证明 $\lim_{x\to\infty}f(x)=0$。

**习题 2** @397

设 $f$ 在 $[a,+\infty)$ 上有有界的导函数且 $\int_a^\infty f(x)\,dx$ 收敛。证明 $\lim_{x\to\infty}f(x)=0$。

**习题 3** @397

举例说明例题 12.4.2 的逆不成立：即使 $f$ 在 $[a,+\infty)$ 上单调且 $\lim_{x\to\infty}xf(x)=0$，$\int_a^\infty f(x)\,dx$ 仍可能发散。

**习题 4** @397

若 $\int_a^\infty f(x)\,dx$ 收敛且 $f(x)$ 单调，证明 $\lim_{x\to\infty}xf(x)\ln x=0$。

**习题 5** @397

设 $f$ 在 $[a,+\infty)$ 上可微且 $\int_a^\infty f(x)\,dx$ 收敛。证明存在数列 $\{x_n\}$，使 $x_n\to+\infty$ 且 $f'(x_n)\to0$。

**习题 6** @398

(1) 设 $f\in C[a,+\infty)$ 且 $\int_a^\infty |f(x)|\,dx$ 收敛。证明存在 $\{x_n\}\subset[a,+\infty)$，使 $x_n\to+\infty$ 且 $x_nf(x_n)\to0$。

(2) 证明当 $f\in C[a,+\infty)$ 且其广义积分条件收敛时，(1) 的结论仍成立。

(3) 若去掉连续性，结论是否成立？分别讨论绝对收敛和条件收敛。

### 第12章 习题（p398–402）

#### 第一组参考题

**习题 1** @398

证明对任意实数 $\alpha$，$$ \int_0^\infty\frac{dx}{(1+x^2)(1+x^\alpha)}=\int_1^\infty\frac{dx}{1+x^2}=\frac{\pi}{4}, $$并计算：(1) $\int_0^\infty\frac{dx}{(1+x^2)(1+x^6)}$；(2) $\int_0^{\pi/2}\frac{dx}{1+\tan^{100}x}$。

**习题 2** @399

证明或改进以下估计：

(1) $\frac1{29}<\int_1^\infty\frac{x^{30}+1}{x^{60}+1}\,dx<\frac1{29}+\frac1{59}$；

(2) $\frac{\pi}{10}<\int_0^2\frac{dx}{(4+\sqrt{\sin x})\sqrt{4-x^2}}<\frac{\pi}{8}$；

(3) $\frac1{30}<\int_2^\infty\frac{\sqrt{x^3-x^2+3}}{x^5+x^2+1}\,dx<\frac{\sqrt2}{20}$；

(4) $0.0099<\int_0^\infty\frac{e^{-x}}{x+100}\,dx<0.01$。

**习题 3** @399

设 $f$ 在 $\mathbb R$ 上内闭可积，$p\ge1$，且 $|f|^p$ 在 $\mathbb R$ 上可积。证明 $\lim_{h\to0}\int_{-\infty}^\infty |f(x+h)-f(x)|^p\,dx=0$。

**习题 4** @399

设 $f,g$ 在 $\mathbb R$ 上内闭可积，$p>1$，且 $|f|^p$、$|g|^{p/(p-1)}$ 在 $\mathbb R$ 上可积。证明 $I(t)=\int_{-\infty}^\infty f(x+t)g(x)\,dx$ 在 $\mathbb R$ 上连续。

**习题 5** @399

设 $f\in C^1[a,+\infty)$ 单调减少，且 $f(+\infty)=0$。证明 $\int_a^\infty f(x)\,dx$ 收敛当且仅当 $\int_a^\infty xf'(x)\,dx$ 收敛。

**习题 6** @399

设 $f$ 在 $[a,+\infty)$ 上内闭可积且为正，$\lim_{x\to+\infty}\ln f(x)/\ln x=p$。证明当 $-\infty\le p<-1$ 时 $\int_a^\infty f(x)\,dx$ 收敛，当 $-1<p\le+\infty$ 时该积分发散。

**习题 7** @399

证明 $\int_1^\infty(1/[x]-1/x)\,dx=\gamma$，其中 $\gamma$ 为 Euler 常数（见 2.5.3 小节）。

**习题 8** @399

判断 $\int_0^\infty[(1-\sin x/x)^{-1/3}-1]\,dx$ 的收敛性与绝对收敛性。

**习题 9** @400

求以下广义积分绝对收敛、条件收敛及发散的参数范围：

(1) $\int_0^\infty\frac{x^p}{1+x^q|\sin x|^r}\,dx$（$p,q,r>0$）；

(2) $\int_1^\infty\frac{\sin x\cos(1/x)}{x^p}\,dx$。

**习题 10** @400

设 $f$ 在 $[a,+\infty)$ 上单调有界，且 $\int_a^\infty f(x)\sin px\,dx$ 在 $p>0$ 时收敛。证明 $\lim_{p\to+\infty}\int_a^\infty f(x)\sin px\,dx=0$。

**习题 11** @400

设 $f\in C[0,+\infty)$，$\int_0^\infty\varphi(x)\,dx$ 绝对收敛。证明$$ \lim_{n\to\infty}\int_0^{\sqrt n} f(x/n)\varphi(x)\,dx=f(0)\int_0^\infty\varphi(x)\,dx. $$

**习题 12** @400

设 $f$ 在 $\mathbb R$ 上绝对可积。证明：(1) $\lim_{n\to\infty}\int_{-\infty}^\infty f(x)\sin nx\,dx=0$；(2) $\lim_{n\to\infty}\int_{-\infty}^\infty f(x)|\sin nx|\,dx=(2/\pi)\int_{-\infty}^\infty f(x)\,dx$。

**习题 13** @400

在常义积分的第二中值定理基础上证明广义积分的第二中值定理。设 $\int_a^b g(x)\,dx$ 收敛，奇点为 $a$ 或 $b$ 或两者，$f$ 在 $(a,b)$ 上单调有界，则存在 $\xi\in[a,b]$，使$$ \int_a^b f(x)g(x)\,dx=f(a^+)\int_a^\xi g(x)\,dx+f(b^-)\int_\xi^b g(x)\,dx. $$

**习题 14** @400

设 $\int_1^\infty f(x)\,dx$ 收敛。证明存在 $\xi\in(1,+\infty)$，使 $\int_1^\infty x^{-1}f(x)\,dx=\int_1^\xi f(x)\,dx$。

**习题 15** @400

设 $a>0$，$f$ 在 $[a,+\infty)$ 上平方可积。证明 $\int_a^\infty f(x)/x\,dx$ 收敛。

**习题 16** @400

对 $x>0$ 定义 $\Gamma(x)=\int_0^\infty t^{x-1}e^{-t}\,dt$。证明：

(1) $\Gamma(x)<+\infty$（$x>0$）；

(2) $\Gamma(x+1)=x\Gamma(x)$；

(3) $\Gamma(1)=1$，$\Gamma(n+1)=n!$（$n\in\mathbb N_+$）；

(4) $\Gamma(1/2)=\sqrt\pi$。

原书指出，(3) 表明 $\Gamma(x)$ 是阶乘的连续化，在一定条件下唯一，见下册 §23.3、命题 23.3.1 或文献 [14,55]。

#### 第二组参考题

**习题 1** @401

先证明不等式 (12.8) $1-x^2\le e^{-x^2}\le(1+x^2)^{-1}$（$x\ge0$），再由$$ \int_0^1(1-x^2)^n\,dx\le\int_0^\infty e^{-nx^2}\,dx\le\int_0^\infty\frac{dx}{(1+x^2)^n} $$出发，用夹逼方法计算概率积分。

**习题 2** @401

（Gordon 不等式）证明 $f(x)=e^{x^2/2}\int_x^\infty e^{-t^2/2}\,dt$ 在 $x>0$ 时严格单调递减，且 $x/(x^2+1)<f(x)<1/x$。

**习题 3** @401

设 $f\in C[0,+\infty)$ 且平方可积，令 $g(x)=\int_0^x f(t)\,dt$。证明 $g(x)/x$ 在 $[0,+\infty)$ 上平方可积，且 $\int_0^\infty g^2(x)/x^2\,dx\le4\int_0^\infty f^2(x)\,dx$。

**习题 4** @401

设 $f$ 在 $[0,+\infty)$ 上二阶可微，$f$ 与 $f''$ 在该区间都平方可积。证明 $f'$ 也在该区间平方可积。

**习题 5** @401

设 $f\in C^1[0,+\infty)$，$xf(x)$ 与 $f'(x)$ 都在该区间平方可积。证明：

(1) $f$ 在该区间也平方可积；

(2) $\int_0^\infty f^2(x)\,dx\le2\big(\int_0^\infty x^2f^2(x)\,dx\int_0^\infty(f'(x))^2\,dx\big)^{1/2}$；

(3) 上述不等式取等号当且仅当 $f(x)=ae^{-bx^2}$，其中 $b>0$。

**习题 6** @401

当 $a,b$ 为怎样的正实数时，下列广义积分收敛？$$ \int_0^\infty\left(\sqrt{\sqrt{x+a}-\sqrt x}-\sqrt{\sqrt x-\sqrt{x-b}}\right)\,dx. $$

**习题 7** @402

设有理函数 $f(x)=P(x)/Q(x)$ 在 $\mathbb R$ 上可积。证明$$ \int_{-\infty}^\infty\frac{P(x)}{Q(x)}\,dx=2\pi i\sum_k A_k. $$这里 $x_k$ 是 $Q(x)$ 的零点，$A_k$ 是部分分式分解中 $1/(x-x_k)$ 项的系数，和式只对虚部为正的 $x_k$ 求和。若 $x_k$ 是单根，则 $A_k=P(x_k)/Q'(x_k)$。

**校注**（第 402 页）：部分分式的这一项按分母零点写作 $1/(x-x_k)$。

**习题 8** @402

应用上题结果：

(1) 证明对 $n\in\mathbb N_+$，$\int_{-\infty}^\infty\frac{dx}{1+x^{2n}}=\frac{\pi}{n}\csc\frac{\pi}{2n}$；

(2) 证明若 $n,m\in\mathbb N_+$，$2m+1<2n$，则 $\int_{-\infty}^\infty\frac{x^{2m}}{1+x^{2n}}\,dx=\frac{\pi}{n}\csc\frac{(2m+1)\pi}{2n}$；

(3) 计算：(a) $\int_0^\infty\frac{x^{50}}{x^{100}+1}\,dx$；(b) $\int_0^\infty\frac{x^{30}+1}{x^{60}+1}\,dx$。

**习题 9** @402

设 $f$ 是 $\mathbb R$ 上的非负函数，$\int_{-\infty}^\infty f(x)\,dx=1$、$\int_{-\infty}^\infty xf(x)\,dx=0$、$\int_{-\infty}^\infty x^2f(x)\,dx=1$。证明：

(1) $x>0$ 时，$\int_{-\infty}^x f(t)\,dt\ge x^2/(1+x^2)$；

(2) $x<0$ 时，$\int_{-\infty}^x f(t)\,dt\le 1/(1+x^2)$。

原书指出，该界不能再改进（见文献 [30]），它限制了期望与方差有限的连续随机变量标准化后的分布函数。

**习题 10** @402

设 $p>0$，当 $x\ge0$ 时定义 $g(x)=p[x/p]+p/2$，当 $x<0$ 时定义 $g(x)=-g(-x)$。证明对任意 $x$，$$ \frac p{2\pi}\int_{-\infty}^\infty\sum_{n=-[x/p]}^{[x/p]} \frac{\sin((n+\tfrac12)pt)}{\sin(\tfrac12pt)}\frac{\sin xt}{t}\,dt =\frac12[g(x^+)+g(x^-)]. $$

## 第13章 数项级数

### 13.1 无穷级数的基本概念（p1–6）

**思考题 1** @5

承例题 13.1.2。比赛开始时乌龟领先 Achilles 1000 m，Achilles 的速度为 10 m/s，乌龟的爬行速度为 0.1 m/s。将 Zeno 悖论化为无穷级数求和问题，并计算 Achilles 追上乌龟所需的时间。

**思考题 2** @5

设 $\sum a_n$ 与 $\sum b_n$ 均收敛（或发散），讨论 $\sum(a_n\pm b_n)$、$\sum a_nb_n$、$\sum a_n/b_n$（$b_n\ne0$）的敛散性。再讨论两者均为正项级数的情形。

**思考题 3** @5

对 $\sum\max\{a_n,b_n\}$、$\sum\min\{a_n,b_n\}$ 继续上题的讨论。

**思考题 4** @5

若 $\sum(a_n+a_{n+1})$ 收敛，是否必能推出 $\sum a_n$ 收敛？若 $\sum a_n$ 是正项级数，答案又是什么？

**思考题 5** @5

记 $S=1-1+1-1+\cdots$。计算 $S=1-(1-1+1-1+\cdots)=1-S\Rightarrow S=1/2$ 有何错误？可在阅读第二组参考题第 18 题后再做此题。

**思考题 6** @5

讨论 $a_1-a_1+a_2-a_2+\cdots+a_n-a_n+\cdots$ 的敛散性。

**思考题 7** @6

若对每个正整数 $p$ 均有 $\lim_{n\to\infty}(a_{n+1}+\cdots+a_{n+p})=0$，是否一定有 $\sum a_n$ 收敛？

**思考题 8** @6

设 $a_n\le c_n\le b_n$。若 $\sum a_n$ 与 $\sum b_n$ 同时收敛（或发散），能否推出 $\sum c_n$ 收敛（或发散）？与数列的夹逼定理比较。

**思考题 9** @6

设 $\sum a_n=S$。对每个 $n$ 交换 $a_{2n-1}$ 与 $a_{2n}$，证明所得新级数收敛并求和。

**思考题 10** @6

设 $\sum a_n$ 为收敛正项级数，且对每个正整数 $n$ 均有 $a_n\le a_nR_n$，其中 $R_n$ 为第 $n$ 个余项。证明实际上仅有有限个非零项。

### 13.2 正项级数（p6–19）

**注 (习题入口)** @17

本节练习题见原书 13.2.5。

#### 习题（p17–19）

**习题 1** @17

设正项级数 $\sum a_n,\sum b_n$ 的通项满足 $a_n\sim b_n$，部分和分别为 $S_n,S'_n$，余项为 $R_n,R'_n$。证明两级数均收敛时 $R_n\sim R'_n$，两级数均发散时 $S_n\sim S'_n$。

**习题 2** @18

证明正项级数 $\sum a_n$ 任意重排、加括号所得级数与原级数同敛散，且收敛时和不变。

**习题 3** @18

讨论下列级数的敛散性：

(1) $\sum_{n=1}^\infty 3^{-\sqrt n}$； (2) $\sum_{n=1}^\infty n^{-(1+1/n)}$； (3) $\sum_{n=1}^\infty[1/n-\ln(1+1/n)]$； (4) $\sum_{n=1}^\infty n^{n-1}/(2n^2+n+1)^{(n-1)/2}$； (5) $\sum_{n=2}^\infty n^{\ln n}/(\ln n)^n$； (6) $\sum_{n=1}^\infty e^{-(1+1/2+\cdots+1/n)}/n^p$； (7) $\sum_{n=1}^\infty(a^{1/n}-(b^{1/n}+c^{1/n})/2)$，$a,b,c>0$； (8) $\sum_{n=1}^\infty(1-\ln n/n)^n$。

**习题 4** @18

承例题 13.2.6、13.2.7：若收敛正项级数 $\sum a_n$ 的前 $n$ 项调和平均或几何平均为 $u_n$，则 $\sum u_n$ 收敛。证明：若改取算术平均，除一种特殊情况外，$\sum_{n=1}^\infty(a_1+\cdots+a_n)/n$ 必发散。

**习题 5** @18

用 Sapagof 判别法（命题 13.2.3）或其他方法证明下列数列趋于零：(1) $\{(2n)!/[4^n(n!)^2]\}$；(2) $\{n^n/(e^n n!)\}$；(3) $\{n!/[(x+1)\cdots(x+n)]\}$（$x>0$）。

**习题 6** @18

举一收敛正项级数 $\sum a_n$，使 $\lim_{n\to\infty}na_n=1$。

**习题 7** @18

设正项级数 $\sum a_n$ 收敛，$p>1$。证明 $\sum a_n^p$ 收敛。去掉正项条件后，结论是否仍成立？

**习题 8** @18

设 $a_n$ 单调减少至零，且 $b_n=a_n-2a_{n+1}+a_{n+2}\ge0$。证明 $\sum_{n=1}^\infty nb_n$ 收敛且和为 $a_1$。

**习题 9** @18

若对每个 $n\ge1$ 有 $0<a_n<a_{2n}+a_{2n+1}$，证明 $\sum a_n$ 发散。

**习题 10** @19

设 $x>0$，证明 $\sum_{n=1}^\infty x^n/[(1+x)(1+x^2)\cdots(1+x^n)]$ 收敛。

**习题 11** @19

设 $x>0$，讨论 $\sum_{n=1}^\infty (2-x)(2-x^{1/2})\cdots(2-x^{1/n})$ 的敛散性。

**习题 12** @19

设 $\sum a_n$ 为正项级数。证明：(1) 若 Raabe 极限 $\lim n(a_n/a_{n+1}-1)$ 存在，则 $\lim\ln(1/a_n)/\ln n$ 存在且两者相等；(2) 若 Bertrand 极限 $\lim\ln n[n(a_n/a_{n+1}-1)-1]$ 存在，则 $\lim\ln[1/(na_n)]/\ln\ln n$ 存在且两者相等。

**习题 13** @19

设 $\sum a_n$ 为正项级数，$k$ 为正整数，$\lim_{n\to\infty}a_{n+k}/a_n=l$。证明 $l<1$ 时收敛，$l>1$ 时发散。$k=1$ 时为 d'Alembert 判别法。

**习题 14** @19

（Dini）设正项级数 $\sum a_n$ 收敛，余项 $R_n=\sum_{k=n+1}^\infty a_k$。证明 $\sum a_n/R_{n-1}$ 发散，而对任意 $p>0$，$\sum a_n/R_{n-1}^{1-p}$ 收敛。

**习题 15** @19

设 $0<a_1<\pi/2$，由 $a_n=\sin a_{n-1}$ 生成数列。讨论 $\sum a_n^p$ 的敛散性（参见上册第 233 页例题 8.1.10）。

### 13.3 一般项级数（p19–28）

**注 (习题入口)** @26

本节练习题见原书 13.3.4。

#### 习题（p26–28）

**习题 1** @26

讨论各级数的绝对收敛性与条件收敛性：

(1) $\sum_{n=2}^\infty \sin(n\pi/12)/\ln n$； (2) $\sum_{n=1}^\infty(-1)^n2^{1/n}/\sqrt n$； (3) $\sum_{n=1}^\infty(-1)^n\cos^2n/n$； (4) $\sum_{n=1}^\infty(\sin nx)(1+1/n)^n/n$； (5) $\sum_{n=1}^\infty(1+1/2+\cdots+1/n)\sin(nx)/n$； (6) $\sum_{n=1}^\infty\sin(\pi\sqrt{n^2+a^2})$； (7) $\sum_{n=1}^\infty(-1)^{n-1}[(2n-1)!!/(2n)!!]^p$； (8) $\sum_{n=1}^\infty(-1)^n\sin n/n$； (9) $\sum_{n=1}^\infty(-1)^{n-1}/[n+(-1)^{n-1}]^p$； (10) $\sum_{n=2}^\infty\ln[1+(-1)^n/n^p]$； (11) $\sum_{n=2}^\infty\sin(n\pi+1/\ln n)$； (12) $\sum_{n=1}^\infty(-1)^n(n^{1/n}-1)$。

**习题 2** @26

给调和级数依次按 $p$ 个正项、$q$ 个负项的规则赋予符号，保持顺序。证明所得级数当且仅当 $p=q$ 时收敛。

**习题 3** @27

设 $0<\alpha<1$，按每 $p$ 个正项后有 $q$ 个负项重排 $\sum_{n=1}^\infty(-1)^{n-1}/n^\alpha$，保持正项之间及负项之间的原有次序。证明重排后当且仅当 $p=q$ 时收敛。

**习题 4** @27

设 $p,q>0$。讨论下列级数的绝对与条件收敛性：(1) $1-1/2^q+1/3^p-1/4^q+\cdots+1/(2n-1)^p-1/(2n)^q+\cdots$；(2) $\sum_{n=1}^\infty(-1)^n(1+p)(2+p)\cdots(n+p)/(n!\,n^q)$。

**习题 5** @27

讨论 $\sum_{n=1}^\infty1/(1+nx^n)$（分母为零时去掉该项）的条件收敛性与绝对收敛性。

**习题 6** @27

设 $a_n$ 严格单调下降至零。证明 $\sum_{n=1}^\infty(-1)^n(a_1+\cdots+a_n)/n$ 收敛。

**习题 7** @27

证明 $1-\frac13(1+\frac12)+\frac15(1+\frac12+\frac13)-\frac17(1+\frac12+\frac13+\frac14)+\cdots$ 收敛。

**习题 8** @27

（Du Bois-Reymond 判别法）设 $\sum_{n=2}^\infty(a_n-a_{n-1})$ 绝对收敛，$\sum_{n=1}^\infty b_n$ 收敛。证明 $\sum a_nb_n$ 收敛。

**习题 9** @27

（Dedekind 判别法）设 $\sum_{n=2}^\infty(a_n-a_{n-1})$ 绝对收敛，$a_n\to0$，且 $\sum_{n=1}^\infty b_n$ 的部分和有界。证明 $\sum a_nb_n$ 收敛。

**习题 10** @27

若 $\sum a_n$ 发散，证明 $\sum_{n=1}^\infty(1+1/n)a_n$ 也发散。

**习题 11** @27

证明 $|q|<1$ 时 $(\sum_{n=0}^\infty q^n)^2=\sum_{n=0}^\infty(n+1)q^n$。

**习题 12** @27

证明 $\sum_{n=0}^\infty(-1)^n/(n+1)$ 与自身的 Cauchy 乘积是收敛级数。

**习题 13** @27

设 $S(x)=\sum_{n=0}^\infty(-1)^nx^{2n+1}/(2n+1)!$，$C(x)=\sum_{n=0}^\infty(-1)^nx^{2n}/(2n)!$。证明 $2S(x)C(x)=S(2x)$。

**习题 14** @27

设 $\sum a_n/b_n$ 与 $\sum(a_n/b_n)^2$ 均收敛，且 $b_n(a_n+b_n)\ne0$。证明 $\sum a_n/(a_n+b_n)$ 收敛。

**习题 15** @27

验证两个发散级数 $1-\sum_{n=1}^\infty(3/2)^n$ 与 $1+\sum_{n=1}^\infty(3/2)^{n-1}(2^n+1/2^{n+1})$ 的 Cauchy 乘积绝对收敛。

**习题 16** @28

(1) 举例说明收敛级数与发散级数的乘积可以收敛，也可以发散。(2) 证明和大于零的正项收敛级数与正项发散级数的乘积一定发散。

### 13.4 无穷乘积（p28–34）

**注 (习题入口)** @34

本节练习题见原书 13.4.3。

#### 习题（p34）

**习题 1** @34

讨论下列无穷乘积的敛散性：

(1) $\prod_{n=1}^\infty\sqrt{(n+1)/(n+2)}$； (2) $\prod_{n=1}^\infty(1+x^{2n+1})$； (3) $\prod_{n=1}^\infty\sqrt[n]{1+1/n}$； (4) $\prod_{n=2}^\infty[(n^2-1)/(n^2+1)]^p$； (5) $\prod_{n=2}^\infty[1+(-1)^n/n]$； (6) $\prod_{n=1}^\infty[e^{-1}(1+1/n)^n]$。

**习题 2** @34

设 $a,b>0$，求 $\lim_{n\to\infty}(a+1)(a+2)\cdots(a+n)/[(b+1)(b+2)\cdots(b+n)]$。

**习题 3** @34

设 $0<a_n<\pi/2$。证明 $\sum_{n=1}^\infty a_n^2$ 收敛当且仅当 $\prod_{n=1}^\infty\cos a_n$ 收敛。

**习题 4** @34

设 $a_n>0$ 且 $\lim_{n\to\infty}n(a_n/a_{n+1}-1)=r>0$。证明 $\sum_{n=1}^\infty(-1)^{n-1}a_n$ 收敛（可利用例题 13.4.2）。

**习题 5** @34

讨论 $\prod_{n=n_0}^\infty(\alpha+n)(\beta+n)/[(1+n)(\gamma+n)]$ 的敛散性，$n_0$ 足够大以使所有因子均为正。

**习题 6** @34

（Euler）设 $0<x<1$。证明 $(1+x)(1+x^2)(1+x^3)\cdots=1/[(1-x)(1-x^3)(1-x^5)\cdots]$。

**习题 7** @34

（Stirling）证明：若 $\sum_{n=1}^\infty a_n(x^2-1)(x^2-2^2)\cdots(x^2-n^2)$ 对某个 $x$ 收敛，则对任意 $x$ 收敛。

**习题 8** @34

（Landau）证明 $\sum_{n=1}^\infty n!a_n/[x(x+1)\cdots(x+n)]$（$x\ne0,-1,-2,\ldots$）与 Dirichlet 级数 $\sum_{n=1}^\infty a_n/n^x$ 对同样的 $x$ 收敛。

**习题 9** @34

设正数列满足 $a_n/a_{n+1}=1+1/n+O(b_n)$，且 $\sum b_n$ 绝对收敛。证明 $\sum a_n$ 发散（可参看第 8 页的 Gauss 判别法）。

**习题 10** @34

（Stirling 公式的又一证明）用无穷乘积证明 $\{n!e^n/n^{n+1/2}\}$ 有非零极限并求此极限。

### 第13章 习题（p36–39）

#### 第一组参考题

**习题 1** @36

用两种方法证明，对正数列 $a_n$，$\lim_{n\to\infty}a_n/[(1+a_1)\cdots(1+a_n)]=0$。

**习题 2** @36

（Abel-Pringsheim 定理）设收敛正项级数 $\sum a_n$ 的通项单调减少。证明 $na_n\to0$，并举例说明通项不单调时结论可不成立。

**习题 3** @36

设正项级数 $\sum a_n$ 的通项单调减少，且 $\sum_{n=1}^\infty a_n/\sqrt n$ 收敛。证明 $\sum a_n^2$ 收敛。

**习题 4** @36

设正项级数 $\sum a_n$ 的通项单调减少至零。(1) 证明 $\sum a_n$ 与 $\sum_{n=1}^\infty n(a_n-a_{n+1})$ 同敛散，且收敛时和相同。(2) 举例说明通项不单调时这个结论可不成立。

**习题 5** @36

数列 $\{a_n\}$ 与 $\sum(a_{n+1}-a_n)$ 同敛散。用级数理论讨论下列数列的敛散性：(1) $a_n=1+1/2+\cdots+1/n-\ln n$；(2) $a_n=1+1/\sqrt2+\cdots+1/\sqrt n-2\sqrt n$；(3) $a_n=1/(2\ln 2)+1/(3\ln 3)+\cdots+1/(n\ln n)-\ln\ln n$，$n\ge2$。

**习题 6** @36

证明：(1) 若 $f$ 是 $[1,\infty)$ 上非负单调减少函数，则 $\lim_{n\to\infty}(\sum_{k=1}^n f(k)-\int_1^n f(x)\,dx)=A$ 存在，且 $0\le A\le f(1)$；(2) $\lim_{x\to\infty}\sum_{n=1}^\infty x/(x^2+n^2)=\pi/2$。

**习题 7** @36

若 $f$ 在 $[-1,1]$ 上定义，且 $f''(0)$ 存在，证明 $\sum_{n=1}^\infty f(1/n)$ 绝对收敛当且仅当 $f(0)=f'(0)=0$。

**习题 8** @36

设 $f$ 在 $[1,\infty)$ 上单调增加且 $f(+\infty)=A$。证明：(1) $\sum_{n=1}^\infty[f(n+1)-f(n)]$ 收敛，并求其和；(2) 若另有 $f$ 二次可微且 $f''(x)<0$，则 $\sum f'(n)$ 也收敛。

**习题 9** @37

（二重正项级数的求和顺序交换定理）设每个 $n\ge1$ 对应一个正项收敛级数 $\sum_{k=1}^\infty a_{n,k}=a_n$。若 $\sum_{n=1}^\infty a_n$ 收敛，证明 $\sum_n a_n=\sum_n\sum_k a_{n,k}=\sum_k\sum_n a_{n,k}$。

**习题 10** @37

对整数 $m\ge2$，设 $s_m=\sum_{n=2}^\infty1/n^m$。证明 $\sum_{m=2}^\infty s_m=1$。

**习题 11** @37

设正项级数 $\sum a_n$ 的通项单调减少至零，数列 $\{\sum_{k=1}^n(a_k-a_n)\}$ 有界。证明 $\sum a_n$ 收敛。

**习题 12** @37

设正项级数 $\sum a_n$ 收敛，$\{a_n-a_{n+1}\}$ 严格单调减少。证明 $\lim_{n\to\infty}(1/a_{n+1}-1/a_n)=+\infty$。

**习题 13** @37

设正项级数 $\sum a_n$ 收敛，$\{na_n\}$ 单调。证明 $na_n\ln n\to0$。

**习题 14** @37

设 $a_1=1,a_2=2$，且 $a_n=a_{n-1}+a_{n-2}$（$n\ge3$）。证明 $\sum_{n=1}^\infty1/a_n$ 收敛。

**习题 15** @37

设 $0<p<1$、$a_1>0$，$a_{n+1}=a_n/(1+a_n^p)$。证明 $\sum a_n$ 收敛。

**习题 16** @37

设正项级数 $\sum a_n$ 收敛。证明 $p>1/2$ 时 $\sum\sqrt{a_n}/n^p$ 收敛，并举例说明 $p=1/2$ 时可以发散。

**习题 17** @37

证明下列两个级数发散：(1) $\sum_{n=1}^\infty\sin n$；(2) $\sum_{n=1}^\infty\sin(n^2)$。

**习题 18** @37

设正项级数 $\sum a_n$ 发散，讨论以下级数的敛散性：(1) $\sum a_n/(1+n^2a_n)$；(2) $\sum a_n/(1+na_n)$；(3) $\sum a_n/(1+a_n)$；(4) $\sum a_n/(1+a_n^2)$。

**习题 19** @37

设收敛级数 $\sum a_n=S$。证明：(1) $\lim_{n\to\infty}(a_1+2a_2+\cdots+na_n)/n=0$；(2) $\sum_{n=1}^\infty(a_1+2a_2+\cdots+na_n)/[n(n+1)]$ 收敛且和也为 $S$。

**习题 20** @37

设 $\sum a_n=s$ 条件收敛，重排 $\sum a_{f(n)}=t$。若 $t\ne s$，证明对任意 $N$，存在 $n$ 使 $|n-f(n)|>N$。

#### 第二组参考题

**习题 1** @38

设正项级数 $\sum_{n=1}^\infty1/a_n$ 收敛。证明 $\sum_{n=1}^\infty n^2a_n/(a_1+\cdots+a_n)^2$ 收敛。

**习题 2** @38

设 $a>0$，$a_n\ge0$。证明 $\sum_{n=1}^\infty a_n/(a+a_1+\cdots+a_n)^{3/2}$ 收敛，且其和 $S\le2/\sqrt a$。

**习题 3** @38

设正项级数 $\sum a_n$ 收敛，存在 $M>0$ 使每个 $n\ge1$ 有 $a_k\le Ma_n$（$n\le k\le2n$）。证明 $na_n\to0$。

**习题 4** @38

构造两个发散正项级数 $\sum a_n,\sum b_n$，其通项均单调减少，但 $\sum\min\{a_n,b_n\}$ 收敛。

**习题 5** @38

（Frink 判别法）设正项级数 $\sum a_n$ 有极限 $\lim_{n\to\infty}(a_{n+1}/a_n)^n=\lambda$。证明 $\lambda<e^{-1}$ 时收敛，$\lambda>e^{-1}$ 时发散。

**习题 6** @38

（Ermakov 判别法）设 $f$ 在 $[a,\infty)$ 上单调减少且大于零，$\lim_{x\to\infty}e^xf(e^x)/f(x)=p$。证明 $\sum_{n=1}^\infty f(n)$ 在 $p<1$ 时收敛，在 $p>1$ 时发散。

**习题 7** @38

（Lobatchevski 判别法）设正项级数 $\sum a_n$ 的通项单调趋零。证明它与 $\sum_{n=1}^\infty b_n2^{-n}$ 同敛散，其中 $b_n=\max\{k:a_k\ge2^{-n}\}$。

**习题 8** @38

证明两个无穷乘积均收敛到 $e$：(1) $\prod_{n=1}^\infty(1+1/a_n)$，其中 $a_1=1,a_n=n(a_{n-1}+1)$（$n\ge2$）；(2) $2(2/1)^{1/2}(2/3\cdot4/3)^{1/4}(4/5\cdot6/5\cdot6/7\cdot8/7)^{1/8}\cdots$。

**习题 9** @38

证明若 $p\le1$，则 $\sum_{n=1}^\infty\cos(\ln n)/n^p$ 发散。

**习题 10** @38

设 $\sum na_n$ 收敛。证明：(1) 对任意正整数 $k$，$\sum_{n=1}^\infty na_{n+k}$ 收敛；(2) $\lim_{k\to\infty}\sum_{n=1}^\infty na_{n+k}=0$。

**习题 11** @38

若对每个满足 $b_n\to0$ 的数列 $\{b_n\}$，$\sum a_nb_n$ 均收敛，证明 $\sum a_n$ 绝对收敛。

**习题 12** @39

若对每个收敛级数 $\sum b_n$，$\sum a_nb_n$ 都收敛，证明 $\sum |a_n-a_{n+1}|$ 收敛。

**习题 13** @39

举出一个收敛级数 $\sum a_n$，使得 $\sum a_n^3$ 发散。

**习题 14** @39

设 $f$ 在 $[1,\infty)$ 上连续可微且 $\int_1^\infty|f'(x)|\,dx$ 收敛。证明 $\int_1^\infty f(x)\,dx$ 与 $\sum_{n=1}^\infty f(n)$ 同敛散。

**习题 15** @39

设 $p>0$，证明交错级数 $\sum_{n=1}^\infty(-1)^{n-1}/n^p$ 的和 $S$ 满足 $1/2<S<1$。

**习题 16** @39

设 $\sum a_nb_n$ 收敛，且 $b_n$ 单调减少至零。证明 $\lim_{n\to\infty}(a_1+\cdots+a_n)b_n=0$。第一组参考题第 19 题 (1) 是特例。

**习题 17** @39

设 $p>0$，且 $\sum a_n/n^p$ 收敛。证明 $\lim_{n\to\infty}(a_1+\cdots+a_n)/n^p=0$。

**习题 18** @39

设 $\{S_n\}$ 是 $\sum a_n$ 的部分和，令 $\sigma_n=(S_1+\cdots+S_n)/n$。若 $\lim_{n\to\infty}\sigma_n=\sigma$，则称级数可以 Cesàro 求和，极限 $\sigma$ 为 Cesàro 和。证明收敛级数一定可作 Cesàro 求和，且两种和相等，但逆命题不成立。

**习题 19** @39

证明 $\sum a_n$ 可作 Cesàro 求和的必要条件是 $a_n/n\to0$。

**习题 20** @39

判断下列级数能否作 Cesàro 求和，若能则求其和：(1) $1-1+1-1+\cdots$；(2) $1-2^2+3^2-4^2+\cdots$；(3) $1+0-1+1+0-1+\cdots$；(4) $\sin x+\sin 2x+\sin 3x+\cdots$。

**习题 21** @39

若 $\sum a_n$ 满足 $na_n\to0$，证明它在通常意义下收敛当且仅当可作 Cesàro 求和。

**习题 22** @39

设 $\sum a_n$ 可作 Cesàro 求和。证明它在通常意义下收敛当且仅当 $\lim_{n\to\infty}(a_1+2a_2+\cdots+na_n)/n=0$。

## 第14章 函数项级数与幂级数

### 14.1 一致收敛性及其判别法（p40–49）

**注 (习题入口)** @48

本节练习题见原书 14.1.3。

#### 习题（p48–49）

**习题 1** @48

讨论函数列或函数项级数在给定区间上的一致收敛性：(1) $S_n(x)=\frac{x}{1+n^2x^2}$，$x\in\mathbb R$；(2) $S_n(x)=\frac{nx}{1+n^2x^2}$，$x\in\mathbb R$；(3) $S_n(x)=\frac{n+x^2}{nx}$，$x>0$；(4) $S_n(x)=\frac{x}{n}\ln\frac{x}{n}$，(i) $x\in(0,1)$，(ii) $x>0$；(5) $S_n(x)=n\sin\frac{x}{n}$，(i) $x\in[0,a]$，(ii) $x>0$；(6) $S_n(x)=\frac1n\ln(1+e^{-nx})$，(i) $x\ge0$，(ii) $x<0$；(7) $\sum_{n=1}^\infty\frac{n^8}{\sqrt{n!}}(x^n+x^{-n})$，$1/t\le |x|\le t$，$t>1$；(8) $\sum_{n=1}^\infty\frac{\sin x\sin nx}{\sqrt{n+x}}$，$x>0$；(9) $\sum_{n=1}^\infty\frac1n[e^x-(1+x/n)^n]$，(i) 有限闭区间 $[0,b]$，(ii) $[0,+\infty)$。

**习题 2** @48

确定 $\sum_{n=1}^\infty\frac{x^n}{1+x^{2n}}$ 的收敛域与一致收敛域。

**习题 3** @48

证明 $\sum_{n=1}^\infty\frac{(-1)^{n-1}x^2}{(1+x^2)^n}$ 在 $\mathbb R$ 上绝对收敛且一致收敛，但不绝对一致收敛。

**习题 4** @48

证明 $\sum_{n=2}^\infty\ln(1+\frac{x}{n\ln^2 n})$ 在 $(-a,a)$ 上一致收敛，其中 $0<a<2\ln^2 2$。

**习题 5** @48

证明 $\sum_{n=1}^\infty 2^n\sin\frac1{3^n x}$ 在 $(0,+\infty)$ 上处处收敛，但不一致收敛。

**习题 6** @48

证明 $\sum_{n=0}^\infty\int_0^x t^n\sin\pi t\,dt$ 在 $[0,1]$ 上一致收敛。

**习题 7** @49

设 $\{f_n\}$ 是有界闭区间 $[a,b]$ 上的连续函数列，且在 $(a,b)$ 上一致收敛。证明它在 $a,b$ 两点都收敛，且在 $[a,b]$ 上一致收敛。

**习题 8** @49

设 $f$ 在 $(a,b)$ 上有连续导函数，定义 $F_n(x)=\frac n2[f(x+1/n)-f(x-1/n)]$，$x\in(a,b)$，$n=1,2,\ldots$。证明 $\{F_n\}$ 在 $(a,b)$ 上处处收敛且内闭一致收敛。

**习题 9** @49

设 $\{u_n(x)\}$ 中的函数在 $[a,b]$ 上同为单调增加函数或同为单调减少函数。若 $\sum_{n=1}^\infty u_n(a)$ 与 $\sum_{n=1}^\infty u_n(b)$ 都绝对收敛，证明 $\sum_{n=1}^\infty u_n(x)$ 在 $[a,b]$ 上一致收敛。

**习题 10** @49

设 $[a,b]$ 上的连续函数列 $\{f_n\}$ 一致收敛于 $f$，且 $f$ 在 $[a,b]$ 上无零点。证明 $\{1/f_n\}$ 在 $[a,b]$ 上一致收敛。

**习题 11** @49

设 $\{f_n\}$ 在区间 $I$ 上一致收敛，且每个 $f_n$ 在 $I$ 上有界。证明 $\{f_n\}$ 在 $I$ 上一致有界。

**习题 12** @49

设 $\{f_n\}$ 和 $\{g_n\}$ 分别在区间 $I$ 上一致收敛。若每个 $f_n$ 和 $g_n$ 在 $I$ 上有界，证明 $\{f_ng_n\}$ 在 $I$ 上一致收敛。

**习题 13** @49

设 $f\in C(-\infty,+\infty)$，定义 $S_n(x)=\sum_{k=1}^n\frac1n f(x+k/n)$，$n=1,2,\ldots$。证明 $\{S_n(x)\}$ 在 $(-\infty,+\infty)$ 上内闭一致收敛。

**习题 14** @49

设 $S_1(x)\in R[a,b]$，定义 $S_{n+1}(x)=\int_a^x S_n(t)\,dt$，$n=1,2,\ldots$。证明 $\{S_n(x)\}$ 在 $[a,b]$ 上一致收敛。

### 14.2 和函数与极限函数的性质（p49–58）

**注 (习题入口)** @58

本节练习题见原书 14.2.4。

#### 习题（p58）

**习题 1** @58

计算 $\lim_{x\to0^+}\sum_{n=1}^\infty\frac1{2^n n^x}$。

**习题 2** @58

确定 $S(x)=\sum_{n=1}^\infty(x+\frac1n)^n$ 的定义域，并讨论其连续性与可微性。

**习题 3** @58

证明 $\sum_{n=1}^\infty\frac{x+n(-1)^n}{x^2+n^2}$ 在任意有界闭区间上一致收敛，且其和函数在 $\mathbb R$ 上可导。

**习题 4** @58

设 $\{S_n(x)\}$ 是 $\mathbb R$ 上一致连续的函数列，且在 $\mathbb R$ 上一致收敛于 $S(x)$。证明 $S$ 在 $\mathbb R$ 上一致连续。

**习题 5** @58

设连续函数列 $\{f_n\}$ 在 $[a,b]$ 上收敛，且对每个 $\varepsilon\in(0,b-a)$，在 $[a,b-\varepsilon]$ 上一致收敛。若存在 $g\in R[a,b]$ 使 $|f_n(x)|\le g(x)$ 对所有 $x\in[a,b]$ 和 $n\ge1$ 成立，证明 $\lim_{n\to\infty}\int_a^b f_n(x)\,dx=\int_a^b\lim_{n\to\infty}f_n(x)\,dx$。

**习题 6** @58

设 $\{f_n\}$ 在 $x_0$ 的某邻域 $O(x_0)$ 中收敛于 $f$，且每个 $f_n$ 在 $x_0$ 连续。证明 $f$ 在 $x_0$ 连续的充要条件是：对每个 $\varepsilon>0$，存在 $\delta>0$ 和 $N$，使每个 $x\in O_\delta(x_0)$ 都有 $|f_N(x)-f(x)|<\varepsilon$。

**习题 7** @58

设 $\{f_n\}$ 在 $[a,b]$ 上收敛于 $f\in C[a,b]$。证明一致收敛的充要条件是：对 $[a,b]$ 中每个收敛数列 $x_n\to x_0$，有 $f_n(x_n)\to f(x_0)$。

**习题 8** @58

设可积函数列 $\{f_n\}$ 在 $[a,b]$ 上一致收敛于 $f$，且每个 $f_n$ 在 $[a,b]$ 上有原函数。证明 $f$ 在 $[a,b]$ 上也有原函数。

### 14.3 幂级数的收敛域与和函数（p58–65）

**注 (习题入口)** @63

本节练习题见原书 14.3.4。

#### 习题（p63–65）

**习题 1** @63

求 $\sum_{n=1}^\infty\frac{1^n+2^n+\cdots+k^n}{n^2}(\frac{1-x}{1+x})^n$ 的收敛域，其中 $k>1$ 为整数。

校注：原书求和下标从 $0$ 起，因分母为 $n^2$，此处从 $1$ 起。

**习题 2** @63

设 $\{a_n\}$ 为等差数列，$a_0\ne0$，试求 $\sum_{n=0}^\infty a_n x^n$ 的收敛半径。

**习题 3** @63

求 $\sum_{n=0}^\infty\frac{a^n}{1+a^{2n}}x^n$（$a>0$）的收敛半径。

**习题 4** @64

对任意正整数 $k$，证明 $\sum_{n=0}^\infty\frac{(n!)^k}{(kn)!}x^n$ 的收敛半径为 $k^k$，收敛域为 $(-k^k,k^k)$。

**习题 5** @64

求下列级数的收敛域：(1) $\sum_{n=1}^\infty(1+1/n)^{n^2}x^n$；(2) $\sum_{n=1}^\infty\frac{(-1)^n}{n!}(\frac ne)^n x^n$；(3) $\sum_{n=1}^\infty\frac{a^n+(-b)^n}{n}x^n$，$a,b>0$；(4) $\sum_{n=0}^\infty\frac{3^{-\sqrt n}}{\sqrt{1+n^2}}x^n$；(5) $\sum_{n=1}^\infty(1+\frac12+\cdots+\frac1n)x^n$；(6) $\sum_{n=1}^\infty n^{n^2}x^{n^3}$；(7) $\sum_{n=1}^\infty\sin\frac1{3n}(x^2+x+1)^n$；(8) $\sum_{n=0}^\infty\frac{n-1}{n^2+1}(\frac x{3x+1})^n$。

**习题 6** @64

求下列幂级数的收敛域与和函数：(1) $\sum_{n=2}^\infty(-1)^n\frac{x^{n+1}}{n^2-1}$；(2) $\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n(2n-1)}x^{2n}$；(3) $\sum_{n=1}^\infty(-1)^{n-1}\frac{2n+1}{n}x^{2n}$；(4) $\sum_{n=1}^\infty(-1)^nn^2 x^n$；(5) $\sum_{n=0}^\infty(2^{n+2}-1)x^{2n}$；(6) $\sum_{n=1}^\infty n(x-1)^n$。

**习题 7** @64

证明 $u(x)=\sum_{n=0}^\infty\frac{x^{4n}}{(4n)!}$ 在 $\mathbb R$ 上满足 $u^{(4)}=u$。

**习题 8** @64

证明 Bessel 函数 $J_0(x)=\sum_{n=0}^\infty\frac{(-1)^n}{(n!)^2 2^{2n}}x^{2n}$ 满足 $xu''+u'+xu=0$。

**习题 9** @64

设 $S(x)=\sum_{n=1}^\infty\frac{x^n}{n^2\ln(1+n)}$。证明：(1) $S\in C[-1,1]$；(2) $S'_+(-1)$ 有限，$S'_-(1)=+\infty$。（可参考上册第 194 页命题 7.1.7 及本章 14.3.2 的第 7 题。）

**习题 10** @64

设 $f(x)=\sum_{n=1}^\infty\frac{2^n}{n^2}x^n$。证明 $f$ 在 $[-1/2,1/2]$ 上连续，在 $[-1/2,1/2)$ 上可导，并讨论其在 $1/2$ 处的可导性。

**习题 11** @64

设 $f(x)=\sum_{n=1}^\infty x^n/n^2$，$-1\le x\le1$。证明 $f(x)+f(1-x)+\ln x\ln(1-x)=\pi^2/6$ 对 $0<x<1$ 成立。

**习题 12** @65

设 $\sum_{n=0}^\infty a_nx^n$ 的收敛半径 $R=+\infty$，部分和函数列为 $\{S_n\}$，和函数为 $S$。证明 $\{S\circ S_n\}$ 在 $\mathbb R$ 上内闭一致收敛于 $S\circ S$。

**习题 13** @65

设 $\sum_{n=0}^\infty a_n$ 发散，记 $S_n=a_0+\cdots+a_n$。证明：(1) $\sum_{n=0}^\infty a_nx^n$ 与 $\sum_{n=0}^\infty S_nx^n$ 有相同的收敛半径；(2) 若 $a_n\ge0$ 且 $a_n/S_n\to0$，则 $\sum_{n=0}^\infty a_nx^n$ 的收敛半径为 $1$。

### 14.3.2 思考题（p59–60）

**思考题 1** @59

若幂级数 $\sum_{n=0}^\infty a_n(x-x_0)^n$ 在 $a,b$ 两点收敛（$a<b$），问该级数在 $[a,b]$ 上的收敛、绝对收敛和一致收敛情况如何？

**思考题 2** @59

设 $\sum_{n=0}^\infty a_nx^n$ 与 $\sum_{n=0}^\infty b_nx^n$ 的收敛半径分别为 $R_1$ 与 $R_2$。讨论 $\sum_{n=0}^\infty(a_n+b_n)x^n$ 与 $\sum_{n=0}^\infty(a_nb_n)x^n$ 的收敛半径。

**思考题 3** @59

设 $\sum_{n=0}^\infty a_n(x-x_0)^n$ 的收敛半径为 $R$，且在 $(x_0-R,x_0+R)$ 上一致收敛。问该级数在 $x=x_0\pm R$ 处的敛散性怎样？

**思考题 4** @59

是否可以用 Weierstrass 判别法（即优级数判别法）证明 Abel 第二定理（命题 14.3.2）？

**思考题 5** @60

设幂级数 $\sum_{n=0}^\infty a_nx^n$ 的收敛半径 $R>0$。试问：(1) 是否成立 $\int_0^R(\sum_{n=0}^\infty a_nx^n)\,dx=\sum_{n=0}^\infty\frac{a_n}{n+1}R^{n+1}$？(2) 如果上式右边的级数收敛，上式是否成立？

**思考题 6** @60

已知 $\sum_{n=0}^\infty a_nx^n$ 的收敛半径为 $R$，问 $\sum_{n=0}^\infty a_nx^{2n}$ 的收敛半径是多少？

**思考题 7** @60

已知 $\sum_{n=0}^\infty a_nx^n$ 的收敛半径 $R=1$，和函数为 $S(x)$。若 $\sum_{n=0}^\infty a_n$ 发散，能否推出 $\lim_{x\to1^-}S(x)$ 不存在？（试考虑 $\sum_{n=0}^\infty(-1)^nx^n$。）若 $\sum_{n=0}^\infty a_n$ 为正项级数，答案如何？

### 14.4 函数的幂级数展开（p65–74）

**注 (习题入口)** @73

本节练习题见原书 14.4.4。

#### 习题（p73–74）

**习题 1** @73

将 $f(x)=1/(a-x)$（$a\ne0$）分别按 $x$、$x-b$、$1/x$ 的乘幂展开。

**习题 2** @73

将 $\ln x$ 展开为 $(x-1)/(x+1)$ 的幂级数。

**习题 3** @73

设 $f$ 在 $(-a,a)$（$a>0$）上无限次可微，且导函数列 $\{f^{(n)}\}$ 在 $(-a,a)$ 上一致有界。证明 $f$ 在 $(-a,a)$ 上可以展开为 Maclaurin 级数。

**习题 4** @74

设 $f$ 在 $\mathbb R$ 上无穷次可导，且导函数列在 $\mathbb R$ 上一致有界。若存在正数数列 $\{x_n\}$，满足 $x_n\to0$ 且 $f(x_n)=0$（$n=1,2,\ldots$），证明 $f(x)\equiv0$。

**习题 5** @74

求下列函数的 Maclaurin 展开式，并确定其成立范围：(1) $\sqrt{4-x}$；(2) $a^x$，$a>0$；(3) $\ln(1+3x+2x^2)$；(4) $\arctan\frac{2x}{1-x^2}$；(5) $\frac1{1+x+x^2+x^3+x^4}$；(6) $\frac{e^{x^2}}{1-x^2}$；(7) $\frac{d}{dx}(\frac{e^x-1}{x})$；(8) $\int_0^x\frac{1-\cos t}{t^2}\,dt$。

**习题 6** @74

将下列函数在指定点展开为幂级数：(1) $1/(3+x)$，$x=2$；(2) $\ln\frac1{3+2x+x^2}$，$x=-1$；(3) $\ln x$，$x=3$；(4) $(x-1)/(x+1)$，$x=1$；(5) $\sin x$，$x=\pi/6$。

### 第14章 习题（p75–78）

#### 第一组参考题

**习题 1** @75

举例说明函数列 $\{S_n(x)\}$ 可在 $[0,1]$ 上一致收敛于连续函数，而每个 $S_n$ 在 $[0,1]$ 上处处不连续。

**习题 2** @75

用逐项求导法写出 $\zeta(x)=\sum_{n=1}^\infty 1/n^x$ 在 $(1,+\infty)$ 上的任意阶导数，并证明运算的合理性。

**习题 3** @75

证明 Dirichlet 级数 $\sum_{n=1}^\infty a_n/n^x$ 的收敛域具有以下特性：若级数在 $x=x_1$ 时发散且在 $x=x_2$ 时收敛，则存在 $r\in\mathbb R$，使级数在 $x<r$ 时发散，在 $x>r$ 时收敛。

**习题 4** @75

设 $f\in C[0,1]$，定义 $S_n(x)=x^nf(x)$，$x\in[0,1]$，$n=1,2,\ldots$。证明 $\{S_n\}$ 在 $[0,1]$ 上一致收敛的充要条件是 $f(1)=0$。

**习题 5** @75

设 $\{r_n\}$ 是 $[0,1]$ 内所有有理点的一个排列，证明 $f(x)=\sum_{n=1}^\infty |x-r_n|/3^n$（$x\in[0,1]$）(1) 处处连续；(2) 在 $[0,1]$ 的每个无理点处可微，在每个有理点处不可微。

**习题 6** @76

设 $f$ 在 $[0,1]$ 上无穷次可微且不恒等于 $0$，$f^{(n)}(0)=0$（$n=0,1,\ldots$）。若 $\{a_n f^{(n)}\}$ 在 $[0,1]$ 上一致收敛于 $0$，其中 $\{a_n\}$ 是给定数列，证明 $n!a_n\to0$。

**习题 7** @76

用幂级数方法证明级数乘积的结论（命题 13.3.7）：设 $\sum_{n=1}^\infty a_n$、$\sum_{n=1}^\infty b_n$ 及其 Cauchy 乘积 $\sum_{n=1}^\infty c_n$ 均收敛，分别以 $A,B,C$ 为和，则 $C=AB$。

**习题 8** @76

求下列函数的 Maclaurin 展开式：(1) $\frac{\arcsin x}{\sqrt{1-x^2}}$；(2) $\frac{\ln(x+\sqrt{1+x^2})}{\sqrt{1+x^2}}$；(3) $(\frac{\arcsin x}{x})^2$，在 $x=0$ 处取极限值。

**习题 9** @76

设 $a_n\to L$。证明 $f(x)=\sum_{n=0}^\infty a_nx^n$ 在 $(-1,1)$ 上有定义，且 $\lim_{x\to1^-}(1-x)f(x)=L$。

**习题 10** @76

设多项式序列 $\{P_n\}$ 在 $\mathbb R$ 上一致收敛于 $P$。证明 $P$ 也是多项式。

**习题 11** @76

设 $\{P_n\}$ 是次数不超过 $D$ 的多项式序列。证明：若它在 $[0,1]$ 上收敛，则一定一致收敛。

**习题 12** @76

设 $\sum_{n=0}^\infty a_nx^n$ 为 $f$ 在 $\mathbb R$ 上的 Maclaurin 级数展开式。证明该级数在 $\mathbb R$ 上一致收敛的充要条件是 $f$ 为多项式。

**习题 13** @76

设 $C(a)$ 为 $(1+x)^a$ 的 Maclaurin 级数中 $x^{2003}$ 项的系数。计算 $\int_0^1 C(-y-1)(\frac1{y+1}+\frac1{y+2}+\cdots+\frac1{y+2003})\,dy$。

**习题 14** @76

求级数和 $\sum_{m=1}^\infty\sum_{n=1}^\infty\frac{m^2n}{3^m(n3^m+m3^n)}$。

**习题 15** @76

甲乙两人掷骰子，依次轮流掷，甲先掷。问第一个六点由甲掷出的概率是多少？

**习题 16** @76

某侨商捐资设立奖学基金，基金存入银行，每年利息为 $a\%$。存入当天发放一万元，第二年同一天发放二万元，以后每年同一日发放，金额比前一年多一万元。要使奖学金能永远按此规律发放，该侨商至少应捐资多少元？

#### 第二组参考题

**习题 1** @76

设 $\{f_n\}$ 是 $[a,b]$ 上的可积函数列，在 $[a,b]$ 上一致有界且处处收敛。证明积分值数列有极限 $\lim_{n\to\infty}\int_a^b f_n$。

**习题 2** @77

若 $[a,b]$ 上的可积函数列 $\{f_n\}$ 一致收敛于 $f$，证明 $f\in R[a,b]$，且 $\lim_{n\to\infty}\int_a^b f_n(x)\,dx=\int_a^b f(x)\,dx$。

**习题 3** @77

设具有相同单调性的单调函数列 $\{f_n\}$ 在 $[a,b]$ 上收敛于 $f\in C[a,b]$。证明 $\{f_n\}$ 在 $[a,b]$ 上一致收敛。

**习题 4** @77

设 $\{f_n\}$ 是 $[a,b]$ 上的连续函数列，且对每个 $x\in[a,b]$，$\{f_n(x)\}$ 单调增加收敛于 $f(x)$。证明 $f$ 在 $[a,b]$ 上有最小值。若把最小值换为最大值，或将 $[a,b]$ 换为 $(a,b)$，结论如何？

**习题 5** @77

设 $\{f_n\}$ 是 $[a,b]$ 上的连续可微函数列，存在 $\{x_n\}\subset[a,b]$，使 $f_n(x_n)=x_n$。如果导函数列 $\{f'_n\}$ 在 $[a,b]$ 上一致收敛，证明：(1) $\{f_n\}$ 有子列 $\{f_{n_k}\}$ 在 $[a,b]$ 上一致收敛；(2) 设 $f$ 为该子列的极限函数，则存在 $x_0\in[a,b]$ 使 $f(x_0)=x_0$；(3) $f$ 在 $[a,b]$ 上连续可微，且 $f'(x)=\lim_{n\to\infty}f'_n(x)$。

**习题 6** @77

设 $[a,b]$ 上的连续函数项级数 $\sum_{n=1}^\infty u_n(x)$、$\sum_{n=1}^\infty v_n(x)$ 满足 $|u_n(x)|\le v_n(x)$（$n=1,2,\ldots$），且后一个级数的和函数在 $[a,b]$ 上连续。证明前一个级数的和函数也在 $[a,b]$ 上连续。

**习题 7** @77

证明对任意 $n$ 和 $x$，$\left|\sum_{k=1}^n\frac{\sin kx}{k}\right|\le2\sqrt\pi$。

**习题 8** @77

利用级数展开证明 $0<\frac12\ln\frac{1+x}{1-x}-x<\frac{x^3}{3(1-x^2)}$（$0<x<1$）。

**习题 9** @77

利用幂级数展开证明，对一切 $n\in\mathbb N_+$ 和实数 $x$，$\left|e^x-(1+x/n)^n\right|\le e^{|x|}-(1+|x|/n)^n<\frac{x^2e^{|x|}}{2n}$。

校注：$x=0$ 时三个量均为 $0$，右侧严格不等式应取等号。

**习题 10** @77

设 $\sum_{n=0}^\infty a_n$ 的部分和为 $S_n=a_0+\cdots+a_n$，$\sigma_n=(S_0+\cdots+S_{n-1})/n\ (n\ge1)$，且 $\sigma_n\to S$，即级数的 Cesàro 和为 $S$。证明：(1) $\sum_{n=0}^\infty a_nx^n$ 在 $(-1,1)$ 上收敛；(2) 在 $(-1,1)$ 上，$\sum_{n=0}^\infty a_nx^n=(1-x)^2\sum_{n=0}^\infty(n+1)\sigma_{n+1}x^n$；(3) 若 $S(x)=\sum_{n=0}^\infty a_nx^n$，则 $\lim_{x\to1^-}S(x)=S$。

**习题 11** @78

设 $\{a_n\}$、$\{b_n\}$ 为正数数列，$\sum_{n=0}^\infty a_nx^n$ 的收敛半径为 $1$，且在 $x=1$ 处发散。若 $b_n/a_n\to A$，证明 $\lim_{x\to1^-}\frac{\sum_{n=0}^\infty b_nx^n}{\sum_{n=0}^\infty a_nx^n}=A$。

**习题 12** @78

证明：若正项级数 $\sum_{n=0}^\infty c_n=A$，则 $\lim_{x\to1^-}\sum_{n=0}^\infty c_nx^n=A$。

**习题 13** @78

设 $f$ 在 $[0,r]$ 上无限次可微，且 $f$ 及其所有导函数均非负。证明 $f(x)=\sum_{n=0}^\infty\frac{f^{(n)}(0)}{n!}x^n$ 在 $[0,r]$ 上成立。

**习题 14** @78

设 $\{a_n\}$ 为 Fibonacci 数列，$a_0=a_1=1$，$a_n=a_{n-1}+a_{n-2}$（$n\ge2$）。定义生成函数 $f(x)=a_0+a_1x+a_2x^2+\cdots+a_nx^n+\cdots$。求 $f$，由此求 $\{a_n\}$ 的解析表达式，并求 $\lim_{n\to\infty} a_{n+1}/a_n$。

**习题 15** @78

用上题的生成函数法证明 Vandermonde 恒等式 $\sum_{k=0}^n\binom{\alpha}{k}\binom{\beta}{n-k}=\binom{\alpha+\beta}{n}$，并推出 $\sum_{k=0}^n\binom nk^2=\binom{2n}{n}$。

## 第15章 Fourier 级数

### 15.1 Fourier 系数（p79–86）

**注 (习题入口)** @85

本节练习题见原书 15.1.5。

#### 习题（p85–86）

**习题 1** @85

求下列函数的 Fourier 级数：(1) $\sin^3x+\cos^4x$；(2) $ax^3+bx^2+cx+d$，$x\in(-\pi,\pi)$。

**习题 2** @86

将定义在 $(0,\pi/2)$ 上可积且绝对可积的函数 $f$ 延拓到 $(-\pi,\pi)$，使其 Fourier 级数形如 $\sum_{n=1}^\infty b_{2n-1}\sin((2n-1)x)$。

**习题 3** @86

设 $f(x)=c$（$0<x\le\pi$）、$f(0)=0$、$f(x)=-c$（$-\pi<x<0$）。证明其 Fourier 级数前 $2n+1$ 项的和 $S_n(x)=a_0/2+\sum_{k=1}^n(a_k\cos kx+b_k\sin kx)$ 满足 $S_n(x)=\frac{2c}{\pi}\int_0^x\frac{\sin(2nt)}{\sin t}\,dt$。

**习题 4** @86

设 $f\in C^1[-\pi,\pi]$。证明其 Fourier 系数满足 $a_n=o(1/n)$、$b_n=O(1/n)$。若另有 $f(\pi)=f(-\pi)$，证明 $b_n=o(1/n)$。

**习题 5** @86

设 $f$ 是以 $2\pi$ 为周期的有界函数，在 $(-\pi,\pi)$ 上逐段单调。证明 $a_n=O(1/n)$、$b_n=O(1/n)$。提示：可在每个单调区间上用积分第二中值定理（上册命题 10.2.2）。

**习题 6** @86

设 $f$ 以 $2\pi$ 为周期，在 $[-\pi,\pi]$ 上可积且绝对可积。证明用 $\sin x$ 乘 $f$ 的 Fourier 级数的每一项所得的三角级数是 $f(x)\sin x$ 的 Fourier 级数。

**习题 7** @86

设 $[a,b]$ 上的连续函数系 $\{e_n\}$ 满足 $\int_a^b e_i(x)e_j(x)\,dx=\delta_{ij}$，其中 $i\ne j$ 时 $\delta_{ij}=0$、$\delta_{ii}=1$，称之为规范正交系。若 $f$ 在 $[a,b]$ 上可积且平方可积，令 $c_n=\int_a^b f(x)e_n(x)\,dx$，$n\ge1$。证明 $\sum_{n=1}^\infty c_n^2$ 收敛。固定 $n$ 时，$a_1,\ldots,a_n$ 取何值使 $\int_a^b[f(x)-\sum_{k=1}^n a_ke_k(x)]^2\,dx$ 最小？

**习题 8** @86

设 $g$ 是周期为 $1$ 的连续函数且 $\int_0^1g(x)\,dx=0$，$f\in C^1[0,1]$，令 $a_n=\int_0^1 f(x)g(nx)\,dx$（$n\ge1$）。证明 $\sum_{n=1}^\infty a_n^2$ 收敛。

### 15.2 Fourier 级数的收敛性（p86–102）

**注 (习题入口)** @101

本节练习题见原书 15.2.7。

#### 习题（p101–102）

**习题 1** @101

设 $f(x)=x$（$0<x<\pi/2$）、$f(\pi/2)=\pi/4$、$f(x)=x-\pi/2$（$\pi/2<x<\pi$）。将 $f$ 展开为余弦级数，并求 $\sum_{n=1}^\infty(-1)^{n-1}/(2n-1)$ 的值。

**习题 2** @101

设 $a>0$，$f(x)=x$（$0\le x\le a/2$）、$f(x)=a-x$（$a/2<x\le a$）。将 $f$ 分别展开为 (1) 余弦级数、(2) 正弦级数。

**习题 3** @101

设 $\alpha$ 非整数，利用 $f(x)=\cos(\alpha x)$ 在 $[-\pi,\pi]$ 上的 Fourier 展开，证明$$\cot x=\frac1x+\sum_{n=1}^\infty\left(\frac1{x-n\pi}+\frac1{x+n\pi}\right)=\frac1x+\sum_{n=1}^\infty\frac{2x}{x^2-n^2\pi^2},$$ $$\csc x=\frac1x+\sum_{n=1}^\infty(-1)^n\left(\frac1{x-n\pi}+\frac1{x+n\pi}\right)=\frac1x+\sum_{n=1}^\infty(-1)^n\frac{2x}{x^2-n^2\pi^2},$$并求 $\sum_{n=1}^\infty 1/(n^2-\alpha^2)$ 的和。

**习题 4** @101

将下列函数在 $[-\pi,\pi]$ 上展开为 Fourier 级数：(1) $f(x)=|\sin x|$；(2) $f(x)=ax$（$-\pi\le x<0$）、$f(x)=bx$（$0\le x\le\pi$）。

**习题 5** @102

将下列函数展开为正弦级数：(1) $f(x)=e^{-2x}$，$x\in[0,\pi]$；(2) $f(x)=\cos(\pi x/2)$（$0\le x<1$）、$f(x)=0$（$1\le x\le2$）。

**习题 6** @102

将下列函数展开为余弦级数：(1) $f(x)=x(\pi-x)$，$x\in[0,\pi]$；(2) $f(x)=\sin 2x$（$0\le x<\pi/4$）、$f(x)=1$（$\pi/4\le x\le\pi/2$）。

**习题 7** @102

设 $f(x)=\pi-x$（$0<x\le\pi$）、$f(0)=0$、$f(x)=-\pi-x$（$-\pi<x<0$）。(1) 求 Fourier 展开式；(2) 讨论 Fourier 级数在 $(-\pi,\pi]$ 上是否收敛于 $f$，是否一致收敛。

**习题 8** @102

设 $f$ 在 $[-\pi,\pi]$ 上可积且绝对可积。证明每个 $\varepsilon>0$ 都有三角多项式 $P_n(x)=\sum_{k=0}^n(A_k\cos kx+B_k\sin kx)$ 使 $\int_{-\pi}^{\pi}|f(x)-P_n(x)|\,dx<\varepsilon$。

**习题 9** @102

设 $f$ 为周期 $2\pi$ 的连续函数，其 Fourier 级数为 $a_0/2+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx)$。证明若该级数一致收敛，其和函数就是 $f$。

**习题 10** @102

设 $0<a<\pi$，定义 $f(x)=1$（$|x|<a$）、$f(x)=0$（$a\le|x|<\pi$）。用 Parseval 等式求 $\sum_{n=1}^\infty\sin^2(na)/n^2$、$\sum_{n=1}^\infty\cos^2(na)/n^2$ 的和。

### 第15章 习题（p103–105）

**习题 1** @103

设 $f$ 以 $2\pi$ 为周期且在 $(0,2\pi)$ 上可积并绝对可积。证明：(1) 若 $f$ 单调减少，则 $\int_0^{2\pi} f(x)\sin nx\,dx\ge0$；(2) 若 $f$ 可导、$f'$ 可积并绝对可积且单调增加，则 $\int_0^{2\pi} f(x)\cos nx\,dx\ge0$。两式均取 $n=1,2,\ldots$。

**习题 2** @103

设 $f$ 在 $[0,2\pi]$ 上下凸，证明 $\int_0^{2\pi} f(x)\cos nx\,dx\ge0$（$n\ge1$）。

**习题 3** @103

设 $f$ 是周期 $2\pi$ 的连续函数，$F_h(x)=\frac1{2h}\int_{x-h}^{x+h}f(t)\,dt$（$h>0$）。

(1) 证明 $F_h$ 是周期 $2\pi$ 的连续可微函数。

(2) 证明对每个 $\varepsilon>0$，有 $h>0$ 使 $[-\pi,\pi]$ 上处处 $|f(x)-F_h(x)|<\varepsilon$。

(3) 利用命题 15.2.8 重新证明 Weierstrass 第二逼近定理。

(4) 已知 $f$ 的 Fourier 级数，计算 $F_h$ 的 Fourier 级数。

**习题 4** @103

设 $f$ 是周期 $2\pi$ 的连续函数，Fourier 级数为 $a_0/2+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx)$。令 $F(x)=\pi^{-1}\int_{-\pi}^{\pi}f(t)f(x+t)\,dt$。

(1) 计算 $F$ 的 Fourier 系数。

(2) 证明 $F$ 的 Fourier 级数一致收敛。

(3) 推出 $f$ 的 Parseval 等式。

**习题 5** @104

(1) 利用 $\sum_{k=1}^n\frac{\sin kx}{k}=\sum_{k=1}^n\int_0^x\cos kt\,dt$ 求 $\sum_{n=1}^\infty\frac{\sin nx}{n}$ 的和。

(2) 类似地求 $\sum_{n=1}^\infty\frac{\sin((2n-1)x)}{2n-1}$ 的和。

**习题 6** @104

从上题 (1) 的结果直接证明下列展开式。

(1) $\sum_{k=1}^\infty\frac{\sin 2kx}{2k}=\frac\pi4-\frac x2$，$0<x<\pi$。

(2) $\sum_{k=1}^\infty\frac{\sin((2k-1)x)}{2k-1}=\frac\pi4$，$0<x<\pi$。

(3) $\sum_{n=1}^\infty\frac{(-1)^{n-1}}n\sin nx=\frac x2$，$|x|<\pi$。

(4) $x^2=\frac{\pi^2}3+4\sum_{n=1}^\infty\frac{(-1)^n}{n^2}\cos nx$，$|x|<\pi$。

(5) $x=\frac\pi2-\frac4\pi\sum_{k=1}^\infty\frac{\cos((2k-1)x)}{(2k-1)^2}$，$0\le x\le\pi$。

(6) $\frac{3x^2-6\pi x+2\pi^2}{12}=\sum_{n=1}^\infty\frac{\cos nx}{n^2}$，$0\le x\le\pi$。

**习题 7** @104

（Steklov 不等式）设 $f$ 在 $[0,\pi]$ 上连续、分段可导，$f'$ 在该区间可积且平方可积。证明只要 (1) $\int_0^\pi f=0$ 或 (2) $f(0)=f(\pi)=0$ 成立，就有 $\int_0^\pi (f')^2\,dx\ge\int_0^\pi f^2\,dx$。两种情形的等号条件分别为 $f(x)=A\cos x$ 和 $f(x)=B\sin x$。

**习题 8** @104

（Wirtinger 不等式）设 $f$ 在 $[-\pi,\pi]$ 上连续、分段可导，$f(-\pi)=f(\pi)$，$f'$ 可积且平方可积，并有 $\int_{-\pi}^{\pi}f(x)\,dx=0$。证明 $\int_{-\pi}^{\pi}(f')^2\,dx\ge\int_{-\pi}^{\pi} f^2\,dx$，等号当且仅当 $f(x)=A\cos x+B\sin x$。

**习题 9** @104

设周期 $2\pi$ 的函数 $f$ 及其导函数 $f'$ 均分段连续。证明 $f$ 的 Fourier 级数在不含 $f$ 的间断点的任意闭区间上一致收敛。

**习题 10** @104

证明：(1) $\sum_{n=1}^\infty\frac{\sin n}{n}=\sum_{n=1}^\infty\frac{\sin^2n}{n^2}=(\pi-1)/2$；(2) $\sum_{n=1}^\infty\frac{\sin^2n}{n^4}=(\pi-1)^2/6$。

**习题 11** @104

设 $f$ 为周期 $2\pi$ 的连续函数，$f\not\equiv0$，且 $\int_{-\pi}^{\pi} f(x)\sin kx\,dx=\int_{-\pi}^{\pi} f(x)\cos kx\,dx=0$（$k=0,\ldots,n$）。证明 $f$ 在任一长度大于 $2\pi$ 的区间上至少改变符号 $2n+2$ 次。

**习题 12** @105

设 $f$ 在 $[0,+\infty)$ 上单调且 $f(+\infty)=0$。证明 $\lim_{n\to\infty}\int_0^\infty f(x)\sin nx\,dx=0$。

**习题 13** @105

设 $f(x)=\sum_{n=1}^\infty n^2e^{-n}\sin nx$。证明 $\max_{0\le x\le2\pi}|f(x)|\ge 2/(\pi e)$。

**习题 14** @105

给定趋于 $0$ 的正数列 $\varepsilon_n$，证明存在连续函数 $f$，其 Fourier 系数满足 $|a_n|+|b_n|>\varepsilon_n$ 对无穷多个 $n$ 成立。

**习题 15** @105

设 $f\in C[-\pi,\pi]$，$f'$ 可积且绝对可积，且 $f(x)\sim a_0/2+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx)$。证明 $f'(x)\sim c/2+\sum_{n=1}^\infty[(nb_n+(-1)^nc)\cos nx-na_n\sin nx]$，其中 $c=[f(\pi)-f(-\pi)]/\pi$，且 $c=\lim_{n\to\infty}(-1)^{n-1}nb_n$。

**习题 16** @105

设三角级数 $a_0/2+\sum_{n=1}^\infty(a_n\cos nx+b_n\sin nx)$ 的系数满足 $c=\lim_{n\to\infty}(-1)^{n-1}nb_n$，且存在可积并绝对可积的函数 $\varphi$，其 Fourier 级数为 $c/2+\sum_{n=1}^\infty[(nb_n+(-1)^nc)\cos nx-na_n\sin nx]$。证明原三角级数处处收敛，并且是其和函数 $f$ 的 Fourier 级数，且在 $\varphi$ 的连续点有 $f'=\varphi$。

**习题 17** @105

利用上题证明 $\sum_{n=2}^\infty\frac{(-1)^n n\sin nx}{n^2-1}$ 是某个连续可微函数 $f$ 的 Fourier 级数，且 $f''+f=-\sin x$，并求出 $f$。

**习题 18** @105

证明在 $[a,b]$ 上可积且平方可积的函数空间中，由有限个函数组成的正交系不可能完备。

**习题 19** @105

（de la Vallée Poussin 核）设 $f$ 为周期 $2\pi$ 的连续函数，记 $V_n(x)=\frac{(2n)!!}{2\pi(2n-1)!!}\int_{-\pi}^{\pi}f(t)(\cos((t-x)/2))^{2n}\,dt$。证明：(1) $V_n$ 是 $n$ 次三角多项式；(2) $V_n$ 在 $\mathbb R$ 上一致收敛于 $f$。

**习题 20** @105

证明三角级数 $\sum_{n=1}^\infty \cos(nx)/n$ 的部分和 $S_n(x)\ge-1$，且 $\lim_{n\to\infty}\min_{0\le x\le\pi} S_n(x)=-\ln2$。

## 第16章 无穷级数的应用

### 16.1 逐项积分（p111）

**注 (习题入口)** @111

本节练习题见原书 16.1.3。

#### 习题（p111）

**习题 1** @111

（广义积分的控制收敛定理）设 $S_n$ 在 $(-\infty,+\infty)$ 上内闭可积，并内闭一致收敛于 $S$。若存在 $F$ 使 $|S_n(x)|\le F(x)$ 对每个 $n$ 和每个 $x$ 成立，且 $\int_{-\infty}^{+\infty}F(x)\,dx$ 收敛，证明 $\lim_{n\to\infty}\int_{-\infty}^{+\infty}S_n(x)\,dx=\int_{-\infty}^{+\infty}S(x)\,dx$。

**习题 2** @111

设 $\sum_{n=0}^\infty a_nx^n$ 的系数均非负，收敛半径为 $+\infty$，和为 $S(x)$。证明若 $\sum_{n=0}^\infty a_nn!$ 收敛，则 $\int_0^\infty e^{-x}S(x)\,dx$ 收敛且等于该级数的和。去掉系数非负的条件，结论仍成立，此时可利用命题 16.1.2 后的注。

**习题 3** @111

证明下列结果。

(1) $\int_0^1\frac{\ln(1-x)}x\,dx=-\sum_{n=1}^\infty n^{-2}$。

(2) $\int_0^1\frac{\ln x}{1-x^2}\,dx=-\pi^2/8$。

(3) $\int_0^1\ln x\ln(1-x)\,dx=2-\pi^2/6$。

(4) $\int_0^\infty\frac{x}{e^x-e^{-x}}\,dx=\pi^2/8$。

**习题 4** @111

证明 $\int_0^1 x^{-x}\,dx=\sum_{n=1}^\infty n^{-n}$。

**习题 5** @111

证明 $\int_0^\infty xe^{-x^2/2}\left(1+\frac{x^2}{2^2}+\frac{x^4}{2^2 4^2}+\cdots+\frac{x^{2n}}{[(2n)!!]^2}+\cdots\right)dx=e^{1/2}$。

### 16.2 级数求和计算（p111–119）

**注 (习题入口)** @118

本节练习题见原书 16.2.3。

#### 习题（p118–119）

**习题 1** @118

设 $\sum_{n=1}^\infty(-1)^{n-1}a_n=A$、$\sum_{n=1}^\infty a_{2n-1}=B$。证明 $\sum_{n=1}^\infty a_n$ 收敛并求其和。

**习题 2** @118

设 $P(x)=a_0+a_1x+\cdots+a_mx^m$ 为 $m$ 次多项式，求 $\sum_{n=0}^\infty P(n)/n!$ 的和。

**习题 3** @118

求 $1-2^3/1!+3^3/2!-4^3/3!+\cdots$ 的和。

**习题 4** @118

求下列级数的和：(1) $\sum_{n=1}^\infty\arctan(1/(2n^2))$；(2) $\sum_{n=1}^\infty\arctan(2/n^2)$。

**习题 5** @119

设 $a>1$，求 $\sum_{n=0}^\infty 2^n/(a^{2^n}+1)$ 的和。

**习题 6** @119

求 $1+1/3-1/5-1/7+1/9+1/11-\cdots$ 的和。

**习题 7** @119

求 $1-1/7+1/9-1/15+1/17-1/23+\cdots$ 的和。

**习题 8** @119

求 $1-1/4+1/7-1/10+\cdots$ 的和。

**习题 9** @119

设 $a_n=\sum_{k=1}^n 1/k$，求 $\sum_{n=1}^\infty a_n/[n(n+1)]$ 的和。

**习题 10** @119

求 $\sum_{n=0}^\infty(1/(4n+1)+1/(4n+3)-1/(2n+2))$ 的和。

**习题 11** @119

求 $1-1/4+1/6-1/9+1/11-1/14+\cdots$ 的和。

**习题 12** @119

求 $x^3/3!+x^9/9!+x^{15}/15!+\cdots$ 的和函数。

**习题 13** @119

求 $\sum_{n=1}^\infty [(n-1)!]^2(2x)^{2n}/(2n)!$ 的和函数。

**习题 14** @119

求 $\sum_{n=1}^\infty x^{n+1}/[(1-x^n)(1-x^{n+1})]$ 的和函数。

**习题 15** @119

设 $\sum_{n=1}^\infty 1/a_n$ 为发散正项级数，$x>0$，求 $\sum_{n=1}^\infty a_1a_2\cdots a_n/[(a_2+x)(a_3+x)\cdots(a_{n+1}+x)]$ 的和函数。

**习题 16** @119

设 $x>1$，求 $\frac{x}{x+1}+\frac{x^2}{(x+1)(x^2+1)}+\frac{x^4}{(x+1)(x^2+1)(x^4+1)}+\cdots$ 的和函数。

### 16.3 连续函数的逼近定理（p119–131）

**注 (习题入口)** @130

本节练习题见原书 16.3.6。

#### 习题（p130–131）

**习题 1** @130

设 $f$ 在 $[a,b]$ 上有定义，且每个 $\varepsilon>0$ 都有多项式 $P$ 使所有 $x\in[a,b]$ 满足 $|f(x)-P(x)|<\varepsilon$。证明 $f\in C[a,b]$。

**习题 2** @130

设 $f\in C[a,b]$。证明：(1) $f$ 可在 $[a,b]$ 上展开为一致收敛的多项式级数，且除第一项外各项在 $[a,b]$ 上非负；(2) $f$ 可展开为绝对一致收敛的多项式级数；(3) 对任意给定的收敛正项级数 $\sum_{n=1}^\infty a_n$，其中有无穷多项大于 $0$，存在在 $[a,b]$ 上一致收敛到 $f$ 的多项式级数 $\sum_{n=1}^\infty P_n(x)$，使 $\sup_{x\in[a,b]}|P_n(x)|\le a_n$ 对所有 $n$ 成立。

**习题 3** @130

设 $f\in R[a,b]$。证明对每个 $\varepsilon>0$，存在多项式 $p,P$，使 (1) $p(x)\le f(x)\le P(x)$（$x\in[a,b]$）；(2) $\int_a^b[P(x)-p(x)]\,dx<\varepsilon$。

**习题 4** @130

设 $f\in C[a,b]$，且对每个非负整数 $n$ 有 $\int_a^b x^nf(x)\,dx=0$。证明 $f\equiv0$。若只假设等式对所有大于某个正整数 $n_0$ 的 $n$ 成立，证明仍有相同结论。

**习题 5** @130

(1) 设 $f\in C[-1,1]$，且对每个非负整数 $n$ 有 $\int_{-1}^1 x^{2n}f(x)\,dx=0$。证明 $f$ 为奇函数。

(2) 设 $f\in C[-1,1]$，且对每个非负整数 $n$ 有 $\int_{-1}^1 x^{2n+1}f(x)\,dx=0$。证明 $f$ 为偶函数。

**习题 6** @130

设 $f\in C[0,1]$。证明存在仅含奇次项的多项式序列在 $[0,1]$ 上一致收敛于 $f$ 的充要条件是 $f(0)=0$。

**习题 7** @131

设 $f\in R[a,b]$，且对每个非负整数 $n$ 有 $\int_a^b x^nf(x)\,dx=0$。证明 $f$ 在每个连续点上等于 $0$。

**习题 8** @131

设 $f$ 可在 $(-\infty,+\infty)$ 上展开为一致收敛的多项式级数。证明 $f$ 本身必是多项式。这说明 Weierstrass 定理不能直接推广到无限区间。

### 第16章 习题（p134–136）

**习题 1** @134

求下列级数之和：

(1) $\frac1{1\cdot2\cdot3}+\frac1{3\cdot4\cdot5}+\frac1{5\cdot6\cdot7}+\cdots$；

(2) $\frac1{2\cdot3\cdot4}+\frac1{4\cdot5\cdot6}+\frac1{6\cdot7\cdot8}+\cdots$；

(3) $\frac1{1\cdot2\cdot3\cdot4}+\frac1{4\cdot5\cdot6\cdot7}+\frac1{7\cdot8\cdot9\cdot10}+\cdots$。

**习题 2** @135

求 Leibniz 型级数 $\sum_{n=1}^\infty(-1)^{n-1}\ln(n)/n$ 的和。

**习题 3** @135

证明 $\sum_{m=1}^\infty\sum_{n\ge1,\ n\ne m}\frac1{m^2-n^2}=-\frac{\pi^2}{8}$。

**习题 4** @135

（Goldbach）设 $q$ 取遍所有底数及指数均为大于 $1$ 的整数的幂所形成的数，证明 $\sum_q 1/(q-1)=1$。

**习题 5** @135

设 $a_1=2,\ a_2=8,\ a_n=4a_{n-1}-a_{n-2}$（$n\ge3$），证明 $\sum_{n=1}^\infty\operatorname{arccot}(a_n^2)=\pi/12$。

**习题 6** @135

证明 $\pi=\sum_{n=0}^\infty (n!)^2 2^{n+1}/(2n+1)!$。

**习题 7** @135

设 $g_n$ 为 $[0,1]$ 上非负连续函数，且对每个非负整数 $k$，$\lim_{n\to\infty}\int_0^1 x^k g_n(x)\,dx$ 存在。证明对任意 $f\in C[0,1]$，$\lim_{n\to\infty}\int_0^1 f(x)g_n(x)\,dx$ 存在。

**习题 8** @135

设 $f$ 在 $[a,b]$ 上有界且有原函数，$g\in C[a,b]$。证明 $f\cdot g$ 在 $[a,b]$ 上有原函数。

**习题 9** @135

设 $f$ 在 $[a,b]$ 上有界且有原函数，$g\in C^1[0,1]$ 且 $g'(x)>0$。证明复合函数 $f\circ g$ 在 $[0,1]$ 上有原函数。

**习题 10** @135

第 8 题中 $f$ 有界的条件不可去掉。对 $0<x\le1$ 定义 $f(x)=x^{-1/2}\sin(1/x)$、$g(x)=x^{1/2}\sin(1/x)$，并令 $f(0)=g(0)=0$。验证它们满足第 8 题除 $f$ 有界外的所有条件，但 $f\cdot g$ 在 $[0,1]$ 上无原函数。

**习题 11** @135

设 $f$ 在有界开区间 $(a,b)$ 上可展开为一致收敛的多项式级数。证明 $f$ 在 $(a,b)$ 上一致连续。

**习题 12** @135

设 $f\in C[1,+\infty)$，$f(+\infty)=A$。证明每个 $\varepsilon>0$ 都有多项式 $P$ 使得对 $x\in[1,+\infty)$，$|f(x)-P(1/x)|<\varepsilon$。

**习题 13** @135

设 $f\in C[0,+\infty)$，$f(+\infty)=A$。证明每个 $\varepsilon>0$ 都有多项式 $P$ 使得对 $x\in[0,+\infty)$，$|f(x)-P(e^{-x})|<\varepsilon$。

**习题 14** @136

（处处连续处处不可导的函数）将 $x\in(0,1)$ 作十进制展开 $x=\sum_{k=1}^\infty x_k/10^k$。若有两种表示，取末位以后全为 $0$ 的一种。令 $u_1=1$，$u_{k+1}=u_k$ 当 $x_{k+1}=x_k$，否则 $u_{k+1}=1-u_k$。证明 $f(x)=\sum_{k=1}^\infty u_k/2^k$ 在 $(0,1)$ 内处处连续、处处不可导。

**习题 15** @136

对每个正整数 $n$，设 $u_n$ 为 $[0,1]$ 上的非负单调增加函数，且 $\sum_{n=1}^\infty u_n(1)$ 收敛。令 $S(x)=\sum_{n=1}^\infty u_n(x)$。证明 $S$ 的不连续点集等于所有 $u_n$ 的不连续点集之并。

**习题 16** @136

（有稠密间断点的单调函数）设 $\{x_n\}$ 枚举 $(0,1)$ 的有理数，$\sum_n a_n$ 收敛且每个 $a_n>0$。令 $u_n(x)=0$（$0\le x\le x_n$）、$u_n(x)=a_n$（$x_n<x\le1$）。对 $0<x<1$ 定义 $f(x)=\sum_n u_n(x)$，另令 $f(0)=-1$、$f(1)=1+\sum_n a_n$。证明 $f$ 是 $[0,1]$ 上以所有有理点为间断点的单调函数。

**习题 17** @136

（有稠密间断点的导函数）令 $f(x)=x^2\sin(1/x)$（$x\ne0$）、$f(0)=0$。已知 $f'$ 在 $x=0$ 处有第二类间断。设 $\{r_n\}$ 为 $(0,1)$ 内的全部有理点，令 $F(x)=\sum_{n=1}^\infty f(x-r_n)/2^n$。利用逐项微分求 $F'$，并证明 $F'$ 在各 $r_n$ 处有第二类间断，在其余点连续。

## 第17章 高维空间中的点集与基本定理

### 17.1 点与点集的定义及其基本性质（p141）

**注 (习题入口)** @141

本页关联印刷第 141 页的原书习题。

#### 习题（p141）

**习题 1** @141

证明 $\overline S=S\cup\partial S$。

**习题 2** @141

证明 $\partial S=\overline S\setminus\operatorname{int}S$。

**习题 3** @141

若 $A\cap B=\varnothing$，证明 $\overline A\cap\operatorname{int}B=\varnothing$。

**习题 4** @141

证明 $S=S^d$ 当且仅当 $S$ 是无孤立点的闭集，其中 $S^d$ 为 $S$ 的聚点集。

**习题 5** @141

设 $S\subset\mathbb R^n$，证明 $\overline S=\{x\in\mathbb R^n:d(x,S)=0\}$。

**习题 6** @141

证明凸集 $S$ 的闭包仍是凸集。

**习题 7** @141

证明对任意集合 $S$ 和集合族 $\{A_\alpha:\alpha\in I\}$，有 $S\cap(\bigcup_{\alpha\in I}A_\alpha)=\bigcup_{\alpha\in I}(S\cap A_\alpha)$。

### 17.2 高维空间中的几个基本定理（p144–145）

**注 (习题入口)** @144

本页关联印刷第 144–145 页的原书习题。

#### 习题（p144–145）

**习题 1** @144

设 $A,B$ 是 $\mathbb R^n$ 中不相交的两个闭集，其中一个有界。证明 $d(A,B)>0$。如果两者都是无界闭集，是否仍有 $d(A,B)>0$？

**习题 2** @144

设 $S_1,S_2$ 是 $\mathbb R^n$ 中的两个不相交闭集，其中一个有界。证明存在开集 $O_1,O_2$，满足 $S_i\subset O_i$（$i=1,2$）且 $O_1\cap O_2=\varnothing$。

**习题 3** @145

由闭矩形套定理证明凝聚定理。

**习题 4** @145

由凝聚定理证明 Cauchy 收敛定理。

**习题 5** @145

由紧性定理证明聚点定理。

### 第17章 习题（p146）

#### 第一组参考题

**习题 1** @146

证明 $\mathbb R^n$ 中每个闭集可表示为可列个开集的交，每个开集可表示为可列个闭集的并。

**习题 2** @146

用闭集套定理证明三角形三边上的中线交于一点。

**习题 3** @146

设 $f$ 在 $\mathbb R$ 上连续。证明其图像 $\{(x,f(x)):x\in\mathbb R\}$ 是平面上的闭集。

**习题 4** @146

证明 $\operatorname{int}S$ 是开集，并且是含在 $S$ 内的最大开集。

**习题 5** @146

（$\mathbb R^n$ 的正规性）设 $S_1,S_2$ 为 $\mathbb R^n$ 中不相交的闭集，不一定有界。证明存在不相交的开集 $O_1,O_2$，使 $S_i\subset O_i$（$i=1,2$）。

**习题 6** @146

(1) 设 $S$ 是 $\mathbb R^n$ 中的有界集合。证明对每个 $\delta>0$，存在有限个 $p_1,\ldots,p_k\in S$，使 $\bigcup_{i=1}^k O_\delta(p_i)\supset S$。

(2) 证明覆盖定理的 Lebesgue 形式：若 $\{G_\alpha\}$ 是有界闭集 $F$ 的开覆盖，则存在 $\delta>0$，使每个 $p\in F$ 都有某个 $G$ 满足 $O_\delta(p)\subset G$。

(3) 证明该形式与覆盖定理的通常表述等价，即有界闭集的任一开覆盖有有限子覆盖。

#### 第二组参考题

**习题 1** @146

证明 $\mathbb R^n$ 中开集 $D$ 连通的充要条件是 $D$ 不能分解为两个不相交的非空开集之并。

**习题 2** @146

证明 $\mathbb R$ 中的集合 $D$ 连通的充要条件是 $D$ 为区间。

**习题 3** @146

证明有公共点的连通集的并集是连通集。

**习题 4** @146

证明 $A=\{(x,y):x,y\text{ 至少有一个是有理数}\}$ 是 $\mathbb R^2$ 中的道路连通集。

**习题 5** @146

证明道路连通集一定连通，但连通集未必道路连通。考察 $E=\{(x,y):y=\sin(1/x),\ 0<x\le\pi/2\}$，证明 $\overline E$ 连通但不道路连通。

**习题 6** @146

设 $A,B\subset\mathbb R^n$ 非空，定义 $A+B=\{x+y:x\in A,\ y\in B\}$。

(1) 若 $K$ 为紧集、$C$ 为闭子集，证明 $K+C$ 是闭子集。

(2) 若 $K,C$ 都是闭子集，则 $K+C$ 未必闭。令 $K=\mathbb Z$、$C=\{\alpha m:m\in K\}$，其中 $\alpha$ 是固定无理数。证明 $\overline{K+C}=\mathbb R$，但 $K+C\ne\mathbb R$。

## 第18章 多元函数的极限与连续

### 18.1 多元函数的极限（p152–153）

**注 (习题入口)** @152

本页关联印刷第 152–153 页的练习题。

#### 习题（p152–153）

**习题 1** @152

求下列极限。

(1) $\lim_{(x,y)\to(0,a)}\sin(xy)/x$。

(2) $\lim_{(x,y)\to(0,0)}(x+y)\ln(x^2+y^2)$。

(3) $\lim_{(x,y)\to(0,0)}f(x,y)$，其中 $x\ne0$ 时 $f(x,y)=\ln(1+xy)/x$，$x=0$ 时 $f(x,y)=y$。

(4) $\lim_{(x,y)\to(\infty,0)}(1+1/x)^{x^2/(x+y)}$。

(5) $\lim_{(x,y)\to(\infty,\infty)}(x+y)/(x^2-xy+y^2)$。

**习题 2** @153

证明 $\lim_{(x,y)\to(0,0)}x^2y^2/(x^3+y^3)$ 不存在。

**习题 3** @153

讨论下列函数在原点的重极限和累次极限。

(1) $x^2y^2/[x^2y^2+(x-y)^2]$。

(2) $(x+y)\sin(1/x)\sin(1/y)$。

(3) $x\ne0$ 时 $f(x,y)=xy/(x^2+y^2)+y\sin(1/x)$，$x=0$ 时 $f(x,y)=0$。

**习题 4** @153

设 $f(t)$ 在 $\mathbb R$ 上有连续导数。定义 $g(x,y)=(f(x)-f(y))/(x-y)$（$x\ne y$），求 $\lim_{(x,y)\to(t,t)}g(x,y)$。

**习题 5** @153

叙述并证明二元函数极限存在时的唯一性、局部有界性和局部保号性定理。

**习题 6** @153

设 $\lim_{y\to y_0}\varphi(y)=A$、$\lim_{x\to x_0}\psi(x)=0$，并且在 $(x_0,y_0)$ 附近 $|f(x,y)-\varphi(y)|\le\psi(x)$。证明 $\lim_{(x,y)\to(x_0,y_0)}f(x,y)=A$。

**习题 7** @153

证明命题 18.1.2 中，若 $f(x,y)$ 在直线 $x=x_0$、$y=y_0$ 之外有定义，其余条件不变，则重极限与两个累次极限均存在且相等。

### 18.2 多元函数的连续性（p161）

**注 (习题入口)** @161

本页关联印刷第 161 页的练习题。

#### 习题（p161）

**习题 1** @161

设 $f$ 在 $[a,b]\times[c,d]$ 上连续，函数列 $\varphi_n$ 在 $[a,b]$ 上一致收敛，且 $c\le\varphi_n(x)\le d$。证明 $F_n(x)=f(x,\varphi_n(x))$ 在 $[a,b]$ 上一致收敛。

**习题 2** @161

证明 $f(x,y)=\sqrt{x^2+y^2}$ 在 $\mathbb R^2$ 上一致连续。

**习题 3** @161

在命题 18.2.1 中，由 (1) 直接证明 (4)。

**习题 4** @161

如果 $f$ 把 $\mathbb R$ 中的任意开集映为开集，问 $f$ 是否为 $\mathbb R$ 上的连续函数。

**习题 5** @161

设 $f(x,y)$ 在 $\mathbb R^2$ 上连续，且 $\lim_{|x|+|y|\to\infty}f(x,y)$ 存在。证明 $f$ 在 $\mathbb R^2$ 上有界且一致连续。

**习题 6** @161

设 $D\subset\mathbb R^2$ 是有界闭域，$f$ 在 $D$ 上连续。证明 $f(D)$ 是一个有界闭区间。

**习题 7** @161

利用命题 18.2.1 和例题 18.2.7 重新证明上一章第一组参考题 5。

**习题 8** @161

（14.1.1 小节中 Dini 判别法的推广）设 $D$ 为 $\mathbb R^n$ 中的紧集，$f_k$ 在 $D$ 上连续，且对每点 $x\in D$ 有 $f_1(x)\ge f_2(x)\ge\cdots$ 和 $\lim_{k\to\infty}f_k(x)=0$。证明 $f_k$ 在 $D$ 上一致收敛。

**习题 9** @161

证明例题 18.2.8 中的 $\omega_f(a)$ 可用 $\lim_{\delta\to0^+}\sup_{|a-x|\le\delta}|f(a)-f(x)|$ 表示。

**习题 10** @161

证明连续映射把紧集映为紧集。

### 第18章 习题（p163–166）

#### 第一组参考题

**习题 1** @163

设 $f(x,y)$ 关于 $x$ 在 $[a,b]$ 上连续且关于 $y$ 单调增加。若对每个 $x\in[a,b]$ 有 $\lim_{y\to d^-}f(x,y)=f(x,d)$，证明该收敛关于 $x\in[a,b]$ 一致，即对任意 $\varepsilon>0$ 存在 $\delta>0$，使 $0<d-y<\delta$ 时对所有 $x\in[a,b]$ 都有 $|f(x,y)-f(x,d)|<\varepsilon$。

**习题 2** @163

设 $f$ 在 $[a,b]^2$ 上连续，定义 $\varphi(x)=\max_{a\le\xi\le x}\max_{a\le y\le\xi}f(\xi,y)$。证明 $\varphi$ 在 $[a,b]$ 上连续。

**习题 3** @163

设 $D$ 是 $\mathbb R^n$ 的紧子集，$f$ 定义于 $D$。证明 $f$ 在 $D$ 上连续的充要条件是其图像 $\{(x,y)\in\mathbb R^{n+1}:y=f(x),\ x\in D\}$ 是紧集。

**习题 4** @163

设 $f_1,\ldots,f_n$ 在 $[0,1]$ 上连续。若存在不全为零的常数 $c_j$ 使 $\sum_j c_j f_j(x)\equiv0$，称这些函数在 $[0,1]$ 上线性相关。证明它们线性相关的充要条件是 $\det([\int_0^1 f_i(x)f_j(x)\,dx]_{n\times n})=0$。

**习题 5** @163

设 $p_1,\ldots,p_k$ 是 $\mathbb R^2$ 中互异的点。证明存在覆盖这些点的最小半径圆盘。在 $\mathbb R^n$ 中也有类似命题。

**习题 6** @164

设 $A,B$ 为 $n$ 阶实对称矩阵，$B$ 正定。定义 $G(x)=(x^\mathsf TBx)^{-1}(x^\mathsf TAx)$，$x\in E=\mathbb R^n\setminus\{0\}$。证明：(1) $G$ 在 $E$ 上取得最大值；(2) 最大值点是与 $A,B$ 有关的某个矩阵的特征向量。写出该矩阵。

#### 第二组参考题

**习题 1** @164

设 $T:\mathbb R^n\to\mathbb R^n$，若存在 $0\le\theta<1$ 和正整数 $n_0$ 使 $|T^{n_0}x-T^{n_0}y|\le\theta|x-y|$ 对一切 $x,y$ 成立，证明 $T$ 有唯一不动点。

**习题 2** @164

设 $\Omega\subset\mathbb R^n$ 为有界闭集，$f:\Omega\to\Omega$，且 $|f(x)-f(y)|<|x-y|$ 对一切不同的 $x,y\in\Omega$ 成立。证明 $f$ 有唯一不动点。能否将有界闭集的假设减弱为一般有界集或无界闭集？

**习题 3** @164

证明连续映射将连通集映为连通集。

**习题 4** @164

设 $f$ 定义于区域 $\Omega\subset\mathbb R^n$。对 $x_0\in\Omega$，若每个 $\varepsilon>0$ 都存在 $\delta>0$，使 $x\in\Omega$ 且 $|x-x_0|<\delta$ 时 $f(x)<f(x_0)+\varepsilon$（或 $f(x)>f(x_0)-\varepsilon$），则称 $f$ 在 $x_0$ 上半连续（或下半连续）。证明：

(1) 上半连续当且仅当 $f$ 在 $x_0$ 附近有上界且 $\limsup_{\Omega\ni x\to x_0}f(x)\le f(x_0)$。

(2) 下半连续当且仅当 $f$ 在 $x_0$ 附近有下界且 $\liminf_{\Omega\ni x\to x_0}f(x)\ge f(x_0)$。

**习题 5** @164

设 $\Omega\subset\mathbb R^n$ 为紧集。证明其上的上半连续函数有上界并达到最大值，下半连续函数有下界并达到最小值。

**习题 6** @164

设 $f_k$ 为紧集 $\Omega\subset\mathbb R^n$ 上的连续函数，且对每点 $x\in\Omega$ 都有 $\sup_k f_k(x)<+\infty$。证明 $f(x)=\sup_k f_k(x)$ 在 $\Omega$ 上达到最小值。

**习题 7** @164

（Peano 曲线）设 $\Delta$ 为由 $y=0,\ y=\sqrt3x,\ y=-\sqrt3x+\sqrt3$ 围成的正三角形区域。令 $f_0:[0,1]\to\Delta$ 满足 $f_0(0)=(0,0)$、$f_0(1/2)=(1/2,\sqrt3/6)$、$f_0(1)=(1,0)$，其余线性联结，得到从 $A$ 经重心 $K$ 至 $B$ 的折线 $L$（图 18.1(a)）。将 $\Delta$ 等分为四个边长 $1/2$ 的小正三角形 $\Delta_i$，将 $L$ 等分为四段 $L_i$，每段长 $\sqrt3/6$。仿照 $f_0$ 依次将 $L_i$ 映入 $\Delta_i$ 得到 $g_0:L\to\Delta$，令 $f_1=g_0\circ f_0$，其像为连接 $A,B$ 的 $2\cdot4$ 段折线（图 18.1(b)）。再令 $f_2=g_1\circ f_1$，其中 $g_1$ 对每段作类似变换，得到 $2\cdot4^2$ 段折线（图 18.1(c)）。类似定义 $f_k=g_{k-1}\circ f_{k-1}$（$k\ge3$）。其像由 $2\cdot4^k$ 段组成，各段位于边长 $2^{-k}$ 的小正三角形内，且 $g_{k-1}$ 将原折线各点保持在其所在的小三角形内。

(1) 证明若 $n>m$，则 $|f_n(t)-f_m(t)|\le2^{-m}$，从而 $f_n$ 在 $[0,1]$ 上一致收敛，并证明极限映射 $f:[0,1]\to\Delta$ 连续。

(2) 证明 $f([0,1])=\Delta$，即区间被连续映为面积 $\sqrt3/4$ 的区域。

**习题 8** @165

（Tietze 扩张定理）设 $D\subset\mathbb R^n$ 闭，$f:D\to\mathbb R$ 连续，且 $|f(x)|\le M$。令 $g_0=0$，$\varphi_k=f-\sum_{j=0}^{k-1}g_j$（在 $D$ 上），$c_k=2^{k-1}M/3^k$，$A_k=\{x\in D:\varphi_k(x)\ge c_k\}$，$B_k=\{x\in D:\varphi_k(x)\le-c_k\}$，并按原书的距离公式递归定义 $g_k(x)=c_k[d(x,A_k)-d(x,B_k)]/[d(x,A_k)+d(x,B_k)]$。

(1) 证明 $g_k$ 连续，$\sum_{k=1}^{\infty}g_k$ 在 $\mathbb R^n$ 上一致收敛到连续函数 $g$，且 $g|_D=f$。

(2) 证明 $f$ 无界时连续扩张的结论也成立。

**校注**（第 165 页）：按所列 $A_k,B_k$ 定义，原书距离公式的两项次序与所需逼近方向相反。

**习题 9** @166

能否把开集上的连续函数连续扩张到全空间？一致连续函数呢？考察 $\mathbb R$ 中的例子。

**习题 10** @166

证明定义在 $\mathbb R^n$ 中有理点集上的一致连续函数可唯一扩张到全空间。

## 第19章 偏导数与全微分

### 19.2 全微分（p174–175）

**注 (习题入口)** @174

本页关联印刷第 174–175 页的练习题。

#### 习题（p174–175）

**习题 1** @174

设 $f(x,y)=\frac{\sqrt{|x-y|}}{x^2+y^2}\sin(x^2+y^2)$（$(x,y)\ne(0,0)$），$f(0,0)=0$。讨论它在原点是否 (1) 连续，(2) 可微。

**习题 2** @174

设 $f(x,y)=xy\sin(1/(x^2+y^2))$（$(x,y)\ne(0,0)$），$f(0,0)=0$。证明：(1) $f_x(0,0),f_y(0,0)$ 均存在；(2) $f_x,f_y$ 在原点均不连续；(3) $f$ 在原点可微。

**习题 3** @175

设 $f(x,y,z)$ 定义于开集 $D$，$f_x,f_y$ 在 $D$ 上有界，且对固定的 $(x,y)$，$f(x,y,z)$ 关于 $z$ 连续。证明 $f$ 在 $D$ 上连续。

**习题 4** @175

求 $u=\ln(1+x^2+y^2)$ 在 $(1,2)$ 处的全微分。

**习题 5** @175

测得圆柱体底面直径 $D_0=10.44$、高 $H_0=18.36$，测量误差 $|\Delta D|\le0.02,\ |\Delta H|\le0.01$。用 $V=\pi D^2H/4$ 估计体积计算的绝对误差 $\Delta V$ 和相对误差 $\Delta V/V$。

**习题 6** @175

设 $f$ 定义于矩形 $I=[a,b]\times[c,d]$，$f_y$ 在 $I$ 上连续。证明 $f$ 关于 $y$ 满足一致 Lipschitz 条件，即存在与 $x$ 无关的 $L>0$，使 $|f(x,y_1)-f(x,y_2)|\le L|y_1-y_2|$ 对 $(x,y_1),(x,y_2)\in I$ 成立。

**习题 7** @175

设 $f_x,f_y$ 在区域 $D$ 内存在且处处为零。证明 $f$ 在 $D$ 上为常值函数。

**习题 8** @175

设 $\Omega\subset\mathbb R^2$ 为开区域，$u,v$ 在 $\Omega$ 内满足 $u_x=v_y,\ u_y=-v_x,\ u^2+v^2=C$，其中 $C$ 为常数。证明 $u,v$ 均为常值函数。

**习题 9** @175

设 $f$ 定义在 $G=\{(x,y):x^2+y^2<1\}$ 上，$f(x,0)$ 在 $x=0$ 处连续，而且 $f_y$ 在 $G$ 上有界。证明 $f$ 在原点连续。

### 19.3 复合函数求导（链式法则）（p181–182）

**注 (习题入口)** @181

本页关联印刷第 181–182 页的练习题。

#### 习题（p181–182）

**习题 1** @181

设 $u=e^x+\sin y+t,\ x=st,\ y=s+t$，求 $\partial u/\partial t$。

**习题 2** @181

设 $u=f(s,t),\ s=x/y,\ t=y/z$，求 $u_x,u_y,u_z$。

**习题 3** @181

设 $u=f(s,t,y),\ s=\varphi(x,y),\ t=\psi(x,y)$，求 $u_x,u_y$。

**习题 4** @181

设 $u=e^x\sin y,\ x=2st,\ y=t+s^2$，求 $u_s,u_t$。

**习题 5** @181

设 $u=f(ax^2+by^2+cz^2)$，求 $du$。

**习题 6** @181

设 $f(x,y,z)=(x/y)^{1/z}$，求 $df(1,1,1)$。

**习题 7** @181

设 $w=F(xy,yz)$，$F$ 有连续偏导数。证明 $xw_x+zw_z=yw_y$。

**习题 8** @181

设 $z=f(xy)$，$f$ 可微。证明 $xz_x-yz_y=0$。

**习题 9** @181

设 $u=F(x,y)$ 满足 $xu_x+yu_y=0$。证明在极坐标下 $F$ 只是 $\theta$ 的函数。

**习题 10** @181

设 $F(x,y)=f(x)g(y)$，且 $F(r\cos\theta,r\sin\theta)=h(\theta)$。求 $F(x,y)$。

**习题 11** @181

设 $\varphi,\psi$ 有连续二阶导数，证明 $u=\varphi(x+at)+\psi(x-at)$ 满足 $u_{tt}-a^2u_{xx}=0$。

**习题 12** @181

设 $x=x(u,v),y=y(u,v)$ 满足 $x_u=y_v,\ x_v=-y_u$，且 $w=w(x,y)$ 满足 $w_{xx}+w_{yy}=0$。证明：(1) $w(x(u,v),y(u,v))$ 满足 $w_{uu}+w_{vv}=0$；(2) $\partial^2(xy)/\partial u^2+\partial^2(xy)/\partial v^2=0$。

**习题 13** @182

证明可微函数 $z=f(x,y)$ 仅为 $ax+by$（$ab\ne0$）的函数的充要条件是 $bz_x=az_y$。

**习题 14** @182

设 $u$ 有连续二阶偏导数，$F(s,t)$ 有连续一阶偏导数，且 $F(u_x,u_y)=0,\ F_s^2+F_t^2\ne0$。证明 $u_{xx}u_{yy}-u_{xy}^2=0$。

**习题 15** @182

设 $u=f(\sqrt{x^2+y^2})$ 有连续二阶偏导数且满足 $u_{xx}+u_{yy}=0$。求 $u(x,y)$。

### 19.4 向量值函数的微分学定理（p184）

**注 (习题入口)** @184

本页关联印刷第 184 页的原书习题。

#### 习题（p184）

**习题 1** @184

设 $f:D\subset\mathbb R^n\to\mathbb R^m$，$x_0\in D$，并存在矩阵 $A$，使得在 $x_0$ 的邻域上 $f(x)=f(x_0)+A(x-x_0)+o(x-x_0)$，余项的模是关于 $|x-x_0|$ 的高阶无穷小。证明 $f$ 在 $x_0$ 可微且 $Jf(x_0)=A$。

**习题 2** @184

设 $f:\mathbb R\to\mathbb R^3$ 可微，且对所有 $t$ 有 $|f(t)|=1$。证明 $f'(t)\cdot f(t)=0$，并给出几何解释。

**习题 3** @184

设 $u,v$ 在 $\mathbb R^2$ 上有连续一阶偏导数。若存在 $C>0$，对任意两点 $(x_i,y_i)$（$i=1,2$）都有 $(u_1-u_2)^2+(v_1-v_2)^2\ge C[(x_1-x_2)^2+(y_1-y_2)^2]$，其中 $u_i=u(x_i,y_i),\,v_i=v(x_i,y_i)$，证明 $\partial(u,v)/\partial(x,y)$ 处处非零。

### 第19章 习题（p186–187）

**习题 1** @186

设 $u(x,t)=\frac{1}{2\sqrt{\pi t}}e^{-x^2/(4t)}$。证明当 $t>0$ 时 $|u_{xx}|\le Ct^{-3/2}e^{-\lambda x^2/t}$，其中 $C>0$，$0<\lambda<1/4$。

**习题 2** @186

令 $s=(x-\xi)^2+(y-\eta)^2+(z-\zeta)^2$，$\Gamma(x,y,z;\xi,\eta,\zeta)=-s^{-1/2}/(4\pi)$。证明 $|\Gamma_z|\le s^{-1}/(4\pi)$、$|\Gamma_{yz}|\le 3s^{-3/2}/(4\pi)$、$|\Gamma_{xyz}|\le Cs^{-2}$，其中 $C>0$。

**习题 3** @186

设 $u(x,y)$ 有二阶偏导数且无零点。证明 $uu_{xy}=u_xu_y$ 的充要条件是 $u(x,y)=f(x)g(y)$。

**习题 4** @186

证明关于 $n$ 次齐次函数的命题 19.3.1–19.3.4。

**习题 5** @186

令 $u$ 为矩阵 $(x_j^{i-1})_{1\le i,j\le n}$ 的行列式。证明：(1) $\sum_i \partial u/\partial x_i=0$；(2) $\sum_i x_i\partial u/\partial x_i=n(n-1)u/2$。

**习题 6** @186

设 $A$ 为 $n$ 阶正交矩阵，$f(y)$ 在 $\mathbb R^n$ 上二次可微，$F(x)=f(Ax)$。证明当 $y=Ax$ 时：(1) $\sum_i(f_{y_i})^2=\sum_i(F_{x_i})^2$；(2) $\sum_i f_{y_i y_i}=\sum_i F_{x_i x_i}$。

**习题 7** @186

求下列变换的 Jacobi 行列式。

(1) $(x_1,x_2)=(r\cos\theta,r\sin\theta)$，关于 $(r,\theta)$。

(2) $(x_1,x_2,x_3)=(r\cos\theta_1,r\sin\theta_1\cos\theta_2,r\sin\theta_1\sin\theta_2)$，关于 $(r,\theta_1,\theta_2)$。

(3) 设 $x_j=r(\prod_{k=1}^{j-1}\sin\theta_k)\cos\theta_j$（$1\le j<m$），$x_m=r\prod_{k=1}^{m-1}\sin\theta_k$，$r\ge0$，$\theta_1,\ldots,\theta_{m-2}\in[0,\pi]$，$\theta_{m-1}\in[0,2\pi]$。用数学归纳法求 $\partial(x_1,\ldots,x_m)/\partial(r,\theta_1,\ldots,\theta_{m-1})$。

**习题 8** @187

函数值计算的相对误差估计。

(1) 利用可微定义和 $\Delta f(x;h)\approx df(x;h)$，证明若 $f=f_1\cdots f_n$ 且各因子非零，乘积的相对误差近似为各因子相对误差之和。

(2) 利用 $d\ln f=df/f$ 再次得到该结果，并证明一般分式 $f_1\cdots f_n/(g_1\cdots g_n)$ 的相对误差是分子和分母所含各函数值的相对误差之和。

**习题 9** @187

设 $x_1(t),\ldots,x_n(t)$ 是 $\mathbb R$ 上可微函数，满足 $x_i'(t)=\sum_{j=1}^n a_{ij}x_j(t)$（$i=1,\ldots,n$），其中 $a_{ij}\ge0$。若对每个 $i$ 都有 $\lim_{t\to+\infty}x_i(t)=0$，问这些函数必定线性相关吗？线性相关的定义见上一章第一组参考题 4。

**习题 10** @187

设 $f:\mathbb R^n\to\mathbb R^n$ 是 $C^2$ 映射，Jacobi 矩阵 $Jf$ 的 $(i,j)$ 元为 $\partial f_j/\partial x_i$。记对应的代数余子式为 $A_{ij}(x)$。证明 Hadamard 恒等式 $\sum_{i=1}^n\partial A_{ij}(x)/\partial x_i=0$，$j=1,\ldots,n$。

## 第20章 隐函数存在定理与隐函数求导

### 20.1 一个方程的情况（p191–192）

**注 (习题入口)** @191

本页关联印刷第 191–192 页的练习题。

#### 习题（p191–192）

**习题 1** @191

设 $y=y(x)$ 由下列方程确定，求 $y',y''$。

(1) $\ln(x^2+y^2)=\arctan(y/x)$。

(2) $x^y=y^x$。

(3) $xy-2^x\ln2+2^y=0$。

**习题 2** @191

求指定点的导数。

(1) $y^3+y-x^2=0$，求 $y'(0)$。

(2) $x^{2/3}+y^{2/3}-4=0$，求 $(1,3\sqrt3)$ 处的 $y'$。

(3) $\sin x+2\cos y=1$，求 $(\pi/2,3\pi/2)$ 处的 $y',y''$。

**习题 3** @191

设 $z=z(x,y)$ 由下列方程确定，求指定的导数或微分。

(1) $x+y+z=e^{-(x+y+z)}$，求 $z_x,z_y,z_{yy},z_{xx},z_{xy}$。

(2) $x^3+y^3+z^3-3xyz-4=0$，求 $(1,1,2)$ 处的 $z_x,z_y$。

(3) $z=\sqrt{x^2-y^2}\tan(z/\sqrt{x^2-y^2})$，求 $z_x,z_y$。

(4) $x/z=\ln(z/y)$，求 $dz$。

(5) $xy+yz+zx=1$，求 $z_x,z_y,z_{yy},z_{xx},z_{xy}$。

**习题 4** @191

设 $z=z(x,y)$ 由下列方程确定，求指定的导数或微分。

(1) $f(x+y+z,x^2+y^2+z^2)=0$，求 $dz$。

(2) $f(x,x+y,x+y+z)=0$，求 $z_x,z_y$。

(3) $f(x+y,y+z,z+x)=0$，求 $z_{xx},z_{yy},z_{xy}$。

**习题 5** @192

验证下列隐函数满足指定方程。

(1) $F(xy,z-2x)=0$ 确定的 $z(x,y)$ 满足 $xz_x-yz_y=2x$。

(2) $x^2+y^2+z^2=yf(z/y)$ 确定的 $z(x,y)$ 满足 $(x^2-y^2-z^2)z_x+2xyz_y=2xz$。

(3) $x/z=\varphi(y/z)$ 确定的 $z(x,y)$ 满足 $z_{xx}z_{yy}-z_{xy}^2=0$，其中 $\varphi$ 二次连续可微且 $x-y\varphi'(y/z)\ne0$。

(4) $\frac{x^2}{a^2+u}+\frac{y^2}{b^2+u}+\frac{z^2}{c^2+u}=1$ 确定的 $u(x,y,z)$ 满足 $u_x^2+u_y^2+u_z^2=2(xu_x+yu_y+zu_z)$。

### 20.2 隐函数组（p197–198）

**注 (习题入口)** @197

本页关联印刷第 197–198 页的练习题。

#### 习题（p197–198）

**习题 1** @197

设 $x=e^v+u^3,\ y=e^u-v^3$，求反函数组的一阶偏导数 $u_x,u_y$。

**习题 2** @197

由 $x+y+z=0,\ x^2+y^2+z^2=1$ 确定 $x=x(z),y=y(z)$。求 $(1/\sqrt2,-1/\sqrt2,0)$ 处的 $dx/dz,dy/dz$。

**习题 3** @198

由 $x^3+y^3+z^3=3xyz,\ x+y+z=a$ 确定 $y=y(x),z=z(x)$。求 $dy/dx,dz/dx,d^2y/dx^2,d^2z/dx^2$。

**习题 4** @198

设 $x=u\cos(v/u),\,y=\sin(v/u)$，求反函数组的偏导数 $u_x,u_y,v_x,v_y$。

**习题 5** @198

设 $u=u(x)$ 由 $u=f(x,y,z),\,g(x,y,z)=0,\,h(x,y,z)=0$ 确定。求 $du/dx,d^2u/dx^2$。

**习题 6** @198

求 $x=u\cos v,\ y=u\sin v,\ z=v$ 确定的 $z=z(x,y)$ 的所有二阶偏导数。

**习题 7** @198

设 $z=z(x,y)$ 由 $x=e^{u+v},\ y=e^{u-v},\ z=uv$ 确定，求 $(u,v)=(0,0)$ 时的 $dz,d^2z$。

**习题 8** @198

设 $u=f(x,y,z),\,g(x^2,e^y,z)=0,\,y=\sin x$，$f,g$ 都有连续一阶偏导数，求 $du/dx$。

### 20.3 变量代换问题（p198–201）

**注 (习题入口)** @201

本组题见原书 20.3.3。

#### 习题（p201）

**习题 1** @201

把 $(x-y)z_x+yz_y=0$ 化为 $x$ 作因变量、$y,z$ 作自变量的形式。

**习题 2** @201

引入 $r=\sqrt{x^2+y^2},\ \varphi=\arctan(y/x)$，变换微分式 $w=x\,d^2y/dt^2-y\,d^2x/dt^2$。

**习题 3** @201

以 $\xi=x+y,\ \eta=x-y$ 为新自变量，变换方程 $z_x=z_y$。

**习题 4** @201

取 $u=y+ze^{-x},\ v=x+ze^{-y}$ 为新自变量，变换 $F=(z+e^x)z_x+(z+e^y)z_y-(z^2-e^{x+y})$。

**习题 5** @201

设 $u=xe^z,\ v=ye^z,\ w=ze^z$。以 $w$ 为新因变量，$u,v$ 为新自变量，变换方程 $z_x=z_y$。

**习题 6** @201

以 $w$ 为新因变量，$\xi,\eta,\zeta$ 为新自变量，变换 $xu_x+yu_y+zu_z=u+xy/z$，其中 $\xi=x/z,\ \eta=y/z,\ \zeta=z,\ w=u/z$。

**习题 7** @201

求 $u_{xx}+u_{yy}+u_{zz}=0$ 在球坐标下的形式。

**习题 8** @201

以 $u=x+2y+2,\ v=x-y-1$ 为新自变量，变换 $2z_{xx}+z_{xy}-z_{yy}+z_x+z_y=0$。

**习题 9** @201

以 $w$ 为新因变量，$u,v$ 为新自变量，变换 $z_{xx}-2z_{xy}+(1+y/x)z_{yy}=0$，其中 $u=x,\ v=x+y,\ w=x+y+z$。

**习题 10** @201

设 $xu=x^2+y^2,\ yv=x^2+y^2$。证明 $\frac{\partial(u,v)}{\partial(x,y)}=-\frac{uv}{xy}$。

**习题 11** @201

若 $u(x,y,z),v(x,y,z)$ 可微，证明 $\frac{\partial(u,v)}{\partial(y,z)}u_x+\frac{\partial(u,v)}{\partial(z,x)}u_y+\frac{\partial(u,v)}{\partial(x,y)}u_z=0$。

**习题 12** @201

设 $u=xy,\ v=x/y$，求 $\frac{\partial(u,v)}{\partial(x,y)}$ 和 $\frac{\partial(x,y)}{\partial(u,v)}$。

**习题 13** @201

设 $u=x/r^2,\ v=y/r^2,\ w=z/r^2$，其中 $r^2=x^2+y^2+z^2$。求 $\frac{\partial(u,v,w)}{\partial(x,y,z)}$。

### 第20章 习题（p205–208）

#### 第一组参考题

**习题 1** @205

设 $f(x,y)$ 在 $(0,1)$ 附近连续可微，$f_y(0,1)\ne0$ 且 $f(0,1)=0$。证明 $f(x,\int_0^t\sin x\,dx)=0$ 在 $(0,\pi/2)$ 附近确定隐函数 $t=\varphi(x)$，并求 $\varphi'(0)$。

**习题 2** @205

证明 $y=x+\frac12\sin y$ 在 $\mathbb R$ 上确定隐函数 $y=y(x)$，且 $y\in C^\infty(\mathbb R)$。

**习题 3** @205

设 $x=y+\varphi(y)$，$\varphi(0)=0$，$\varphi'$ 在 $(-a,a)$ 上连续且 $|\varphi'(0)|\le k<1$。证明存在 $\delta>0$，在 $|x|<\delta$ 时有唯一可微函数 $y=y(x)$ 满足此方程及 $y(0)=0$。

**习题 4** @206

证明 $1-e^{-x}+y^3e^{-y}=0$ 在 $\{x>0,y\in\mathbb R\}$ 中有唯一解 $y=y(x)$，且 $y(x)$ 连续可微。

**习题 5** @206

设 $f_x$ 在 $\mathbb R^2$ 上存在，$f_y$ 在其上存在且连续，且 $|f_x|<M|f_y|$、$f(x_0,y_0)=0$，其中 $M>0$。证明 $f(x,y)=0$ 唯一确定定义在 $\mathbb R$ 上的可微解 $y=y(x)$，且 $y(x_0)=y_0$。条件 $|f_x|<M|f_y|$ 是否必要？去掉 $f(x_0,y_0)=0$ 后结论是否仍成立？

**习题 6** @206

设 $u=f(x,y),v=g(x,y)$ 在 $\Omega\subset\mathbb R^2$ 上有连续偏导数。证明：(1) 若 Jacobi 矩阵的秩恒等于 $1$，则对任一点 $(x_0,y_0)\in\Omega$，存在其邻域 $U$ 和连续可微的 $F(u,v)$，满足 $F_u^2+F_v^2\ne0$，使 $F(f(x,y),g(x,y))=0$ 在 $U$ 上恒成立。(2) 若存在这样的 $F$ 使该等式在 $\Omega$ 上成立，则 $\partial(u,v)/\partial(x,y)=0$ 在 $\Omega$ 上成立。

**习题 7** @206

设空间曲线 $C$ 为 $x=f(t),y=\varphi(t),z=f'(t)/\varphi'(t)$（$-1<t<1$）。$f,\varphi$ 在 $(-1,1)$ 上有连续二阶导数，且一阶导数处处非零。设点集 $E$ 由 $x=s^2+s f'(t)/\varphi'(t)+f(t),\ y=2s+\varphi(t),\ z=f'(t)/\varphi'(t)$（$s,t\in(-1,1)$）给出。证明 $E$ 中充分接近 $C$（即 $|s|$ 充分小）的点组成连续曲面 $z=z(x,y)$。

**习题 8** @206

设 $f,g$ 在平面开域 $G$ 上有连续一阶偏导数，且 $f_xg_y-f_yg_x$ 在 $G$ 内处处非零。$D\subset G$ 为有界闭区域。证明 $D$ 内满足 $f(x,y)=g(x,y)=0$ 的点至多有限个。

**习题 9** @206

设 $f$ 为 $\mathbb R^3$ 上的连续可微函数。若 $f(x,y,z)=0$，则 $\frac{\partial z}{\partial y}\frac{\partial y}{\partial x}\frac{\partial x}{\partial z}=-1$。

(1) 解释这个命题的精确含义。

(2) 对 Clapeyron 公式 $PV/T=\text{常数}$ 验证它。

(3) 对 $n$ 元连续可微函数所确定的 $f(x_1,\ldots,x_n)=0$，是否有类似公式？验证判断。

**习题 10** @207

设 $f:\mathbb R^2\to\mathbb R^2$ 为 $C^1$ 映射，$\det Jf$ 只在有限多个点处为零，且对每个 $M>0$，$\{z:|f(z)|\le M\}$ 有界。证明 $f$ 将 $\mathbb R^2$ 映满 $\mathbb R^2$。

**习题 11** @207

设 $f:\mathbb R^n\to\mathbb R^n$ 为 $C^1$ 映射，且 $Jf(x_0)$ 可逆。证明对充分小的 $x$，存在 $z=o(|x|)$ 使 $f(x_0+x+z)-f(x_0)-Jf(x_0)x=0$。

#### 第二组参考题

**习题 1** @207

用压缩映射原理证明局部微分同胚定理：设 $U\subset\mathbb R^n$ 开，$f:U\to\mathbb R^n$ 是 $C^k$ 映射，$x_0\in U$ 且 $\det Jf(x_0)\ne0$。证明存在 $x_0$ 的邻域 $W\subset U$ 和 $f(x_0)$ 的邻域 $V$，使 $f:W\to V$ 为 $C^k$ 微分同胚。

**习题 2** @207

设 $f:\mathbb R^n\to\mathbb R^n$ 为 $C^1$ 映射，且存在 $\alpha>0$ 使任意 $x,u\in\mathbb R^n$ 都满足 $u^{\mathsf T}Jf(x)u\ge\alpha|u|^2$。证明 $|f(x)-f(y)|\ge\alpha|x-y|$ 对一切 $x,y$ 成立，且 $f$ 是 $\mathbb R^n$ 上的微分同胚。

**习题 3** @207

用映射的语言表述隐函数组存在定理，并把它化为逆映射存在定理，或直接用压缩映射原理证明。

**习题 4** @207

20.2.4 小节的证明给出逆映射的迭代式 $x_n=x_{n-1}+(f'(a))^{-1}(y-f(x_{n-1}))$，其中 $y\in V$，初始点 $x_0\in U$。讨论 $T:(x,y)\mapsto(u,v)=(\tfrac12(x^2-y^2),xy)$ 的逆映射。设 $a=(1,1)^{\mathsf T}$，先求 $T'(a)$，再用迭代式从 $a$ 出发求 $T^{-1}$ 的二次迭代解 $(x_2,y_2)^{\mathsf T}$，并与一次微分近似 $(1,1)^{\mathsf T}+\begin{pmatrix}1&-1\\1&1\end{pmatrix}^{-1}(u,v-1)^{\mathsf T}$ 比较。

**习题 5** @208

设 $U\subset\mathbb R^m$ 开，$f:U\to\mathbb R^n$ 是 $C^k$ 映射，$f(0)=0$，$Jf(0)$ 的秩为 $m\le n$。证明 $\mathbb R^n$ 中存在含 $0$ 的邻域 $V,W$ 及 $C^k$ 微分同胚 $h:V\to W$，使 $h(0)=0$ 且对一切 $x\in f^{-1}(V)$，$h\circ f(x_1,\ldots,x_m)=(x_1,\ldots,x_m,0,\ldots,0)$。

**习题 6** @208

设 $U\subset\mathbb R^m$ 开，$f:U\to\mathbb R^n$ 是 $C^k$ 映射，$f(0)=0$，$Jf(0)$ 的秩为 $n\le m$。证明 $\mathbb R^m$ 中存在含 $0$ 的邻域 $V,W$ 及 $C^k$ 微分同胚 $\varphi:V\to W$，使 $\varphi(0)=0$ 且对一切 $x\in V$，$f\circ\varphi(x_1,\ldots,x_m)=(x_1,\ldots,x_n)$。给出本题与上一题这两个秩定理的简单几何解释。

## 第21章 偏导数的应用

### 21.1 曲线的切线与曲面的切平面（p209–212）

**注 (习题入口)** @212

本节练习题见原书 21.1.4。

#### 习题（p212）

**习题 1** @212

在曲线 $x=t,\ y=t^2,\ z=t^3$ 上求一点，使该点的切线平行于平面 $x+2y+z=4$。

**习题 2** @212

证明斜驶线 $\tan(\pi/4+\psi/2)=e^{k\varphi}$（$k$ 为常数）与地球上的每条子午线相交成定角，其中 $\varphi$、$\psi$ 分别为经度和纬度。

**习题 3** @212

求曲线 $x^2+y^2+z^2=6,\ x+y+z=0$ 在点 $(1,-2,1)$ 处的切线和法平面方程。

**习题 4** @212

求曲面 $z=\arctan(y/x)$ 在点 $(1,1,\pi/4)$ 处的法线与切平面方程。

**习题 5** @212

证明曲面 $xyz=a^3$（$a>0$）的每一个切平面与坐标面形成体积相同的四面体。

### 21.2 方向导数与梯度（p212–215）

**注 (习题入口)** @214

本节练习题见原书 21.2.3。

#### 习题（p214–215）

**习题 1** @214

求函数 $u=x^2+y^2+z^2$ 在椭球面 $x^2/a^2+y^2/b^2+z^2/c^2=1$ 上的点 $(x,y,z)$ 处沿外法线方向的方向导数。

**习题 2** @214

设 $\partial u/\partial n$ 和 $\partial v/\partial n$ 为函数 $u,v$ 在曲面 $F(x,y,z)=0$ 上的点 $(x,y,z)$ 处沿法线方向 $\mathbf n$ 的方向导数。证明$$\frac{\partial(uv)}{\partial n}=u\frac{\partial v}{\partial n}+v\frac{\partial u}{\partial n}.$$

**习题 3** @214

设 $f(t)$ 与 $u=u(x,y,z)$ 可微，证明 $\nabla f(u)=f'(u)\nabla u$。

**习题 4** @214

设 $f(x,y)$ 在点 $p_0(x_0,y_0)$ 可微，$\mathbf l_1,\ldots,\mathbf l_n$ 为 $n$ 个单位向量，相邻两向量的夹角为 $2\pi/n$。证明$$\sum_{i=1}^n\frac{\partial f}{\partial \mathbf l_i}(x_0,y_0)=0.$$

**习题 5** @214

设 $u=x^2/a^2+y^2/b^2-z^2/c^2$，其中 $a>b>c>0$。求在点 $(0,0,0)$ 处函数 $u$ 增加最快的方向。

**习题 6** @215

设$$f(x,y)=\begin{cases}x-y+\dfrac{xy^2}{x^2+y^2},&(x,y)\ne(0,0),\\0,&(x,y)=(0,0).\end{cases}$$证明 $f$ 在原点处连续，沿任意方向的方向导数存在，但不可微。

### 21.3 Taylor 公式与极值问题（p223–224）

**注 (习题入口)** @223

本节题目见原书印刷第 223–224 页。

#### 习题（p223–224）

**习题 1** @223

设 $u(x,y)$ 在 $(x_0,y_0)$ 的邻域上具有连续二阶偏导数。证明当 $h\to0$ 时，$$ (u_{xx}+u_{yy})(x_0,y_0)=\frac{u(x_0+h,y_0)+u(x_0-h,y_0)+u(x_0,y_0+h)+u(x_0,y_0-h)-4u(x_0,y_0)}{h^2}+o(1). $$

**习题 2** @224

对下列函数，判断 $(0,0)$ 是否为驻点、是否为极值点。

(1) $f(x,y)=x^2-4xy+5y^2-1$。

(2) $f(x,y)=\sqrt{x^2+y^2}$。

(3) $f(x,y)=(x+y)^2-y^2$。

**习题 3** @224

求下列函数的极值点及相应的极值。

(1) $u(x,y)=x^2(y-1)^2$。

(2) $u(x,y)=3x^2y-x^4-2y^2$。

(3) $u(x,y)=(1+e^y)\cos x-ye^y$。

**习题 4** @224

求 $f(x,y)=\sin x\sin y\sin(x+y)$ 在 $D=\{(x,y):x\ge0,\ y\ge0,\ x+y\le\pi\}$ 上的最大值和最小值。

**习题 5** @224

证明 $f(x,y)=x^3-4x^2+2xy-y^2$ 在 $\mathbb R^2$ 上有唯一的极大值点，但该点不是最大值点。

### 21.4 条件极值与条件最值（p224–233）

**注 (习题入口)** @232

本节练习题见原书 21.4.4。

#### 习题（p232–233）

**习题 1** @232

求 $f(x,y,z)=x^4+y^4+z^4$ 在条件 $xyz=1$ 下的极值。

**习题 2** @232

求 $u=x-2y+2z$ 在条件 $x^2+y^2+z^2=1$ 下的极值。

**习题 3** @232

求 $z=\cos^2x+\cos^2y$ 在条件 $x-y=\pi/4$ 下的极值。

**习题 4** @232

求 $f(x,y,z)=x^\ell y^m z^n$ 在条件 $ax+by+cz=k$ 下的极值，常数和变量均正。

**习题 5** @232

求 $u=x^2/a^2+y^2/b^2+z^2/c^2$ 在条件 $x^2+y^2+z^2=1$、$x\cos\alpha+y\cos\beta+z\cos\gamma=0$ 下的极值，其中 $a>b>c>0$，$\cos^2\alpha+\cos^2\beta+\cos^2\gamma=1$。

**习题 6** @232

设 $\sum_{i=1}^n1/x_i=1/a$，$x_i>0$，$a>0$ 为定值。求 $u=x_1\cdots x_n$ 的极值。

**习题 7** @232

在 $x+y+z=\pi/2$、$x,y,z>0$ 下，求 $u=\sin x\sin y\sin z$ 的极值。

**习题 8** @232

若 $\sum_{i=1}^n x_i/a_i=1$，其中 $a_i>0$ 为常数且 $x_i>0$，求 $u=\sum_{i=1}^n x_i^2$ 的极值。

**习题 9** @232

求 $u=x^3+y^3+z^3-2xyz$ 在 $x^2+y^2+z^2\le1$ 中的最大、最小值。

**习题 10** @232

求 $z=x^2-xy+y^2$ 在 $|x|+|y|\le1$ 中的最大、最小值。

**习题 11** @232

在球面 $x^2+y^2+z^2=1$ 上求一点，使其到 $n$ 个已知点 $M_i(x_i,y_i,z_i)$ 的距离平方和最小。

**习题 12** @232

求点 $(-1,0)$ 到半立方抛物线 $y^2=x^3$ 的最短距离。

**习题 13** @232

在周长为定数的三角形中，求面积最大的三角形。

**习题 14** @232

把正数 $a$ 分解为 $n$ 个因子，使其倒数和最小。

**习题 15** @232

长为 $a$ 的铁丝截成两段，一段围成正方形，另一段围成圆。求使两面积之和最大的两段长度。

**习题 16** @233

过椭圆 $3x^2+2xy+3y^2=1$ 上任一点作切线。求切线与两坐标轴围成的三角形面积最小者。

**习题 17** @233

求原点到曲面 $(x-y)^2+z^2=1$ 的最短距离。

**习题 18** @233

求 $x^2-xy+y^2-z^2=1$ 与 $x^2+y^2=1$ 的交线到原点的最近距离。

**习题 19** @233

在圆外切三角形中，求面积最小的三角形。

**习题 20** @233

设四边形各边长为定数，求面积最大的四边形。

**习题 21** @233

在已知凸四边形内求一点 $C$，使其到四个顶点的距离平方和最小。

**习题 22** @233

证明椭圆内接的面积最大三角形的任一顶点处法线与该顶点的对边正交，并求面积最大的内接三角形。

**习题 23** @233

在椭圆 $x^2+4y^2=4$ 上求一点，使其到直线 $3x+4y=12$ 的距离最短。

**习题 24** @233

设椭圆 $x^2/a^2+y^2/b^2=1$ 的任一切线与 $x,y$ 轴分别交于 $A,B$。求线段 $AB$ 长度的最小值。

**习题 25** @233

在抛物线 $y=x^2$ 的所有与法线重合的弦中，求最短的弦。

**习题 26** @233

设椭圆 $x^2/a^2+y^2/b^2=1$ 将圆 $(x-1)^2+y^2=1$ 包围在其内。求使该椭圆面积最小的 $a,b$。

**习题 27** @233

设 $F(x,y)=0$ 满足隐函数定理的条件，确定 $y=f(x)$，且 $F$ 有连续二阶偏导数。

(1) 求 $f''(x)$。

(2) 若 $F(x_0,y_0)=0$，$y_0=f(x_0)$ 为 $f$ 的一个极值，证明 $F_y(x_0,y_0)$ 与 $F_{xx}(x_0,y_0)$ 同号时 $f(x_0)$ 为极大值，异号时为极小值。

(3) 保持 $x^2+xy+y^2=27$ 的隐函数形式，求 $y=f(x)$ 的极值，并用 (2) 判别其类型。

**习题 28** @233

设 $D$ 为抛物线 $y=x^2-1,\ y=-x^2+1$ 所围闭域。在 $D$ 内求面积最大的椭圆 $x^2/a^2+y^2/b^2=1$。

### 第21章 习题（p235–238）

#### 第一组参考题

**习题 1** @235

设曲面 $z=z(x,y)$ 由 $F((x-a)/(z-c),(y-b)/(z-c))=0$ 确定，$a,b,c$ 为常数。证明：(1) 切平面经过定点 $(a,b,c)$；(2) $z_{xx}z_{yy}-z_{xy}^2=0$。

**习题 2** @236

在平面上给定边长为 $a,b,c$ 的三角形。在以它为底、高为 $h$ 的三棱锥中，求侧面积最小者。

**习题 3** @236

设 $u=f(x,y,z)$ 二次可微，$\cos\alpha,\cos\beta,\cos\gamma$ 为方向 $\mathbf l$ 的方向余弦。求 $\partial^2u/\partial l^2=\frac{\partial}{\partial l}(\partial u/\partial l)$。

**习题 4** @236

设 $u=f(x,y,z)$ 二次可微，$\mathbf l_i=(\cos\alpha_i,\cos\beta_i,\cos\gamma_i)$（$i=1,2,3$）为三个互相垂直的单位向量。证明：(1) $\sum_i u_{l_i}^2=u_x^2+u_y^2+u_z^2$；(2) $\sum_i u_{l_il_i}=u_{xx}+u_{yy}+u_{zz}$；(3) 若三个 $u_{l_i}$ 在 $\mathbb R^3$ 上均为零，则 $u$ 为常数。

**习题 5** @236

设 $f$ 在 $O_\delta(x_0)\subset\mathbb R^n$ 上连续，在 $O_\delta(x_0)\setminus\{x_0\}$ 上可微。证明：(1) 若去心邻域内 $(x-x_0)\cdot\nabla f(x)<0$，则 $x_0$ 为极大值点；(2) 若处处 $(x-x_0)\cdot\nabla f(x)>0$，则 $x_0$ 为极小值点。

**习题 6** @236

设 $f$ 在 $O_{\delta_0}(x_0)\subset\mathbb R^n$ 上二次连续可微，在 $x_0$ 的 Hesse 矩阵正定且 $\nabla f(x_0)=0$。证明存在 $\delta\in(0,\delta_0)$，使得去心邻域 $O_\delta(x_0)\setminus\{x_0\}$ 内 $(x-x_0)\cdot\nabla f(x)>0$。

**习题 7** @236

用条件极值方法证明 Hölder 不等式 $\sum_{i=1}^n a_ix_i\le(\sum_i a_i^p)^{1/p}(\sum_i x_i^q)^{1/q}$，其中 $a_i,x_i\ge0$，$p,q>1$，$1/p+1/q=1$。

**习题 8** @236

证明二次型 $Ax^2+By^2+Cz^2+2Dyz+2Ezx+2Fxy$ 在单位球面上的最大值、最小值分别为矩阵 $\begin{pmatrix}A&F&E\\F&B&D\\E&D&C\end{pmatrix}$ 的最大、最小特征值。

**习题 9** @236

设 $A=(a_{ij})$ 为 $n$ 阶方阵，$\sum_{j=1}^n a_{ij}^2=H_i$，各 $H_i$ 为指定的非负实数。

(1) 证明若 $A$ 的行向量两两正交，则 $(\det A)^2$ 取到极值。

(2) 由 $(\det A)^2=\det A\cdot\det A^{\mathsf T}$ 证明 $\max_A(\det A)^2=H_1\cdots H_n$。

(3) 对任意 $B=(b_{ij})$ 证明 Hadamard 不等式 $(\det B)^2\le\prod_{j=1}^n(\sum_{i=1}^n b_{ij}^2)$。

(4) 给出直观的几何解释。

**习题 10** @237

设 $u$ 在闭单位圆盘上连续，在其内部满足 $u_{xx}+u_{yy}=u$。证明：(1) 边界上 $u\ge0$ 则闭圆盘上 $u\ge0$；(2) 边界上 $u>0$ 则闭圆盘上 $u>0$。

**习题 11** @237

对多元函数极值的充分性定理给出详细证明。

**习题 12** @237

仿照 21.4.2 小节，详细讨论有多个约束时如何确定条件最值。

#### 第二组参考题

**习题 1** @237

设二次连续可微函数 $f$ 在 $p_0$ 的梯度为零，但 Hesse 矩阵 $Q$ 非零。证明 $f$ 在 $p_0$ 增长最快的方向位于 $Q$ 的最大特征值对应的特征子空间。若此子空间为一维，则相应的方向就是 $f$ 增长最快的方向。

**习题 2** @237

设 $\mathbb R^3$ 中光滑曲线段 $L$ 的参数式为 $(x(t),y(t),z(t))$，$t\in[a,b]$。设 $P,Q$ 为其起点和终点，$\Pi$ 是通过线段 $PQ$ 的任一平面。证明存在 $\xi\in(a,b)$，使 $(x'(\xi),y'(\xi),z'(\xi))$ 与 $\Pi$ 平行。

**习题 3** @237

（Sanderson 中值定理）设 $\mathbf f:[a,b]\to\mathbb R^n$ 为 $k$ 次可微向量值函数，非零向量 $\mathbf v$ 与 $\mathbf f(a),\mathbf f(b),\mathbf f^{(j)}(a)$（$j=1,\ldots,k-1$）正交。证明存在 $\xi\in(a,b)$ 使 $\mathbf v$ 与 $\mathbf f^{(k)}(\xi)$ 正交。

**习题 4** @237

证明与曲面 $ax^2+by^2+cz^2=1$（$abc\ne0$）相切的三个互相垂直的平面的交点在球面 $x^2+y^2+z^2=1/a+1/b+1/c$ 上。

**习题 5** @237

设曲面 $\Sigma:z=f(x,y)$（$(x,y)\in D$）每一点的法线与 $z$ 轴相交，$D$ 为平面圆环或圆盘，$f$ 为 $C^1$ 函数。证明 $\Sigma$ 为旋转曲面。

**习题 6** @237

证明对所有 $a,b>0$，$2ab\le e^{a-1}+a\ln a+e^{b-1}+b\ln b$，并求取等号的充要条件。

**习题 7** @238

设平面变换 $T$ 为 $u=\varphi(x,y),\,v=\psi(x,y)$。若任意两条相交曲线在该变换下夹角不变，则称它保角。

(1) 若 $\varphi_x=\psi_y,\ \varphi_y=-\psi_x$，则 $T$ 保角。

(2) 证明反演 $\xi=x/(x^2+y^2),\ \eta=y/(x^2+y^2)$ 保角。

(3) 证明任一圆的反演像是圆或直线。

(4) 求反演的 Jacobi 行列式。

(5) 证明连续可微变换保角的充要条件是满足 $\varphi_x=\psi_y,\ \varphi_y=-\psi_x$ 或 $\varphi_x=-\psi_y,\ \varphi_y=\psi_x$，前者保持角度方向，后者反转角度方向。

**习题 8** @238

由 $(\xi,\eta,\zeta)=(x,y,z)/(x^2+y^2+z^2)$ 定义三维反演。

(1) 证明任意两个曲面之间的夹角在反演下保持不变。

(2) 证明球面变换为球面或平面。

(3) 求变换的 Jacobi 行列式。

## 第22章 重积分

### 22.1 重积分的基本概念（p242–243）

**注 (习题入口)** @242

本页关联印刷第 242–243 页的原书习题。

#### 习题（p242–243）

**习题 1** @242

设 $f(x,y),g(x,y)$ 都是 $D$ 上的可积函数。证明 $h(x,y)=\max\{f(x,y),g(x,y)\}$ 也在 $D$ 上可积。

**习题 2** @243

设 $f(x,y)$ 在 $p_0(x_0,y_0)$ 的某邻域内连续，求$$\lim_{\rho\to0}\frac1{\pi\rho^2}\iint_{(x-x_0)^2+(y-y_0)^2\le\rho^2}f(x,y)\,dx\,dy.$$

**习题 3** @243

证明 $\iint_{|x|+|y|\le1}f(x+y)\,dx\,dy=\int_{-1}^1f(u)\,du$。

**习题 4** @243

证明 $\iint_D f(xy)\,dx\,dy=\ln2\int_1^2f(u)\,du$，其中 $D$ 是 $xy=1,\ xy=2,\ y=x,\ y=4x$ 在第一象限围成的区域。

### 22.2 二重积分的计算（p250–251）

**注 (习题入口)** @250

本页关联印刷第 250–251 页的原书习题。

#### 习题（p250–251）

**习题 1** @250

把下列累次积分改写为先对 $x$ 后对 $y$ 的形式：$$I=\int_0^{R/\sqrt{1+R^2}}dx\int_0^{Rx} f(x,y)\,dy+\int_{R/\sqrt{1+R^2}}^R dx\int_0^{\sqrt{R^2-x^2}}f(x,y)\,dy.$$

**习题 2** @250

设 $f$ 在 $[0,1]$ 上连续，证明 $\int_0^1dx\int_x^1 f(t)\,dt=\int_0^1t f(t)\,dt$。

**习题 3** @250

设 $D$ 由 $y=\pi-x,\ x=\pi,\ y=\pi$ 围成，求 $\iint_D(\sin x/x)\,dx\,dy$。

**习题 4** @250

设 $D$ 为 $y=0,\ y=x^2,\ x+y=2$ 围成的第一象限部分，求 $\iint_D(x^2+y^2)\,dx\,dy$。

**习题 5** @250

求 $(x^2+y^2)^2=a^2(x^2-y^2),\ z=x^2-y^2,\ z=0$ 围成的立体的体积。

**习题 6** @250

设 $D$ 为 $x^2=ay,\ x^2=by,\ y^2=px,\ y^2=qx$ 所围区域，其中 $0<a<b,\ 0<p<q$。求 $\iint_D x^2\sin(xy)/y\,dx\,dy$。

**习题 7** @250

证明 $\int_a^bdy\int_a^y(y-x)^nf(x)\,dx=\frac1{n+1}\int_a^b(b-x)^{n+1}f(x)\,dx$。

**习题 8** @250

设 $D$ 为第一象限内由 $y$ 轴及两圆 $x^2+y^2=a^2,\ x^2-2ax+y^2=0$ 围成的区域，求 $\iint_D\sqrt{x^2+y^2}\,dx\,dy$。

**习题 9** @250

求直线 $x+y=p,\ x+y=q,\ y=ax,\ y=bx$（$0<p<q,\ 0<a<b$）围成的图形的面积。

**习题 10** @250

求曲线 $\sqrt[4]{x/a}+\sqrt[4]{y/b}=1$ 与直线 $x=0,\ y=0$ 围成的图形的面积。

**习题 11** @250

求 $\iint_D f(\sqrt{x^2+y^2})\,dx\,dy$，其中 $D=\{(x,y):|y|<|x|\le1\}$。

**习题 12** @250

求 $\iint_D x\,dx\,dy$，其中 $D$ 由 $xy=1,\ x^2+y^2=4$ 围成。

**习题 13** @250

给定 $I=\iint_D[(\partial f/\partial x)^2+(\partial f/\partial y)^2]\,dx\,dy$。作正则变换 $x=x(u,v),\,y=y(u,v)$，区域 $D$ 变为 $\Omega$。若 $x_u=y_v,\ x_v=-y_u$，证明 $I=\iint_\Omega[(\partial f/\partial u)^2+(\partial f/\partial v)^2]\,du\,dv$。

**习题 14** @251

求 $\int_0^{\sqrt2}dy\int_y^{\sqrt{4-y^2}}\frac{dx}{\sqrt{1+x^2+y^2}}$。

**习题 15** @251

证明 $\iint_{|x|+|y|\le1}(\sqrt{|xy|}+|xy|)\,dx\,dy\le3/2$。

**习题 16** @251

计算 $\iint_D|x-y^2|\,dx\,dy$，其中 $D=\{(x,y):0\le x\le1,-1\le y\le1\}$。

**习题 17** @251

求 $\iint_D\ln(x/y^2)\,dx\,dy$，其中 $D$ 为 $y=x,\ y=1,\ x=2$ 围成的三角形。

### 22.3 三重积分与 n 重积分（p256–257）

**注 (习题入口)** @256

本页关联印刷第 256–257 页的原书习题。

#### 习题（p256–257）

**习题 1** @256

计算 $\int_0^1dx\int_0^{1-x}dz\int_0^{1-z-x}(1-y)e^{-(1-y-z)^2}\,dy$。

**习题 2** @257

把 $\int_0^2dx\int_{-\sqrt{2x-x^2}}^0dy\int_0^x f(x,y,z)\,dz$ 改为柱坐标下的累次积分。

**习题 3** @257

求 $\iiint_\Omega(x^2+y^2)\,dx\,dy\,dz$，其中 $\Omega$ 由曲线 $y^2=2z,\ x=0$ 绕 $z$ 轴所得旋转面和两平面 $z=2,\ z=8$ 围成。

**习题 4** @257

求 $\iiint_\Omega xyz\,dx\,dy\,dz$，其中 $\Omega$ 为 $x^2+y^2+z^2\le4,\ x^2+y^2+(z-2)^2\le4$ 的公共部分，且 $x,y\ge0$。

**习题 5** @257

求 $\iiint_\Omega dx\,dy\,dz/r$，其中 $\Omega$ 为半径 $R$ 的球，$r$ 是球外一定点到球域内任一点的距离。

**习题 6** @257

计算 $\iiint_\Omega\frac{xyz}{x^2+y^2}\,dx\,dy\,dz$，其中 $\Omega$ 由曲面 $(x^2+y^2+z^2)^2=a^2xy$ 与平面 $z=0$ 围成，曲面在上，平面在下。

**习题 7** @257

求 $\int\!\!\int\!\!\int\!\!\int_{x,y,z,u\ge0,\ x^2+y^2+z^2+u^2\le1}\sqrt{\frac{1-x^2-y^2-z^2-u^2}{1+x^2+y^2+z^2+u^2}}\,dx\,dy\,dz\,du$。

**习题 8** @257

令 $F(t)=\iiint_{x^2+y^2+z^2\le t^2}f(x^2+y^2+z^2)\,dx\,dy\,dz$，其中 $f$ 连续且 $f(1)=1$。证明 $F'(1)=4\pi$。

**习题 9** @257

设 $f(x,y,z)=\sqrt{x^2+y^2+z^2}$，$\Omega$ 由 $z\ge\sqrt{x^2+y^2}$ 和 $4\le x^2+y^2+z^2\le16$ 确定。计算积分平均值 $|\Omega|^{-1}\iiint_\Omega f\,dx\,dy\,dz$，其中 $|\Omega|$ 为 $\Omega$ 的体积。

**习题 10** @257

设 $\Omega$ 由 $z=x^2+y^2,\ z=0,\ xy=1,\ xy=2,\ y=3x,\ y=4x$ 围成。求 $\iiint_\Omega x^2y^2z\,dx\,dy\,dz$。

**习题 11** @257

用正交变换计算 $\iiint_V\cos(ax+by+cz)\,dx\,dy\,dz$，其中 $V=\{x^2+y^2+z^2\le1\}$，$a,b,c$ 为不全为零的常数。

### 22.4 广义重积分（p261–262）

**注 (习题入口)** @261

本页关联印刷第 261–262 页的原书习题。

#### 习题（p261–262）

**习题 1** @261

讨论下列广义积分的收敛性。

(1) $\iint_{\mathbb R^2}\frac{dx\,dy}{(1+|x|^p)(1+|y|^q)}$。

(2) $\iint_{|x|+|y|\ge1}\frac{dx\,dy}{|x|^p+|y|^q}$。

(3) $\iint_{x+y\ge1}\frac{\sin x\sin y}{(x+y)^p}\,dx\,dy$。

**习题 2** @262

设 $D$ 是 $\mathbb R^2$ 中的无界区域，$\{D_n\}$ 是 $D$ 中递增的闭区域序列，且 $\bigcup_{n=1}^\infty D_n=D$。若 $f$ 在 $D$ 上非负且在每个 $D_n$ 上可积，证明$$\iint_D f(x,y)\,dx\,dy=\lim_{n\to\infty}\iint_{D_n}f(x,y)\,dx\,dy,$$两边同时有意义或同时无意义。提示：$D,D_n$ 都为可求面积的有界闭区域时，结论已经成立。

**习题 3** @262

计算 $\iint_{y\ge x^2+1}\frac{dx\,dy}{x^4+y^2}$。

**习题 4** @262

讨论下列广义二重积分的收敛性。

(1) $\iint_D\frac{dx\,dy}{x^2+y^2}$，$D$ 由 $|y|\le x^2,\ x^2+y^2\le1$ 确定。

(2) $\iint_{x^2+y^2\le1}\frac{dx\,dy}{(x^2+xy+y^2)^p}$。

(3) $\iint_{x^2+y^2\le1}\frac{dx\,dy}{(1-x^2-y^2)^p}$。

**习题 5** @262

设 $f(x)$ 在 $[a,A]$ 上连续。讨论 $\iint_D |y-f(x)|^{-p}\,dx\,dy$ 的收敛性，其中 $D=[a,A]\times[b,B]$。

**习题 6** @262

计算下列积分。

(1) $\iint_{x^2+y^2\le1}\ln\frac1{\sqrt{x^2+y^2}}\,dx\,dy$。

(2) $\iint_D\ln\sin(x-y)\,dx\,dy$，$D$ 由 $y=0,\ y=x,\ x=\pi$ 围成。

### 22.5 重积分的应用举例（p272–273）

**注 (习题入口)** @272

本页关联印刷第 272–273 页的原书习题。

#### 习题（p272–273）

**习题 1** @272

计算下列曲面围成的立体的体积。

(1) $a_ix+b_iy+c_iz=\pm h_i$，$i=1,2,3$，三个平面的法向量线性无关。

(2) $(x^2+y^2+z^2)^2=a^3z$，$a>0$。

(3) $(x^2/a^2+y^2/b^2+z^2/c^2)^2=x^2/a^2+y^2/b^2$。

(4) $(x^2+y^2)^2+z^4=z$。

**习题 2** @272

计算下列曲面的面积。

(1) $(x^2+y^2+z^2)^2=x^2-y^2$。

(2) $(x^2+y^2+z^2)^2=z^3$。

(3) 连续曲线 $y=f(x)\ge0$（$x\in[a,b]$）绕 $x$ 轴旋转所得曲面。

**习题 3** @273

设抛物面壳 $z=(x^2+y^2)/2$（$0\le z\le1$）的面密度为 $\rho=z$，求质量。

**习题 4** @273

半径为 $R$ 的均匀圆盘密度为 $\mu$。过圆心且与圆垂直的直线上有线密度为 $\rho$、长为 $l$ 的均匀细棒，近圆盘的一端与圆心相距 $a$。求圆盘对棒的引力。

**习题 5** @273

半径为 $a$ 的圆盘各点的密度等于该点到圆心的距离。挖去半径为 $a/2$ 且圆心距原圆心为 $a/2$ 的小圆盘，求剩余图形的重心坐标。

**习题 6** @273

假定物体有连续的密度函数，证明凸形物体的重心必在其体内。

**习题 7** @273

设 $u_i\in L^{p_i}(\Omega)$，$p_i>0$，$i=1,\ldots,m$，且 $\sum_i1/p_i=1$。证明 $\iint_\Omega u_1\cdots u_m\,dx\,dy\le\|u_1\|_{p_1}\cdots\|u_m\|_{p_m}$。

**习题 8** @273

设 $f$ 连续，证明$$\left\{\int_a^b dx\left[\int_c^d f(x,y)\,dy\right]^2\right\}^{1/2}\le\int_c^d dy\left[\int_a^b f^2(x,y)\,dx\right]^{1/2}.$$

### 第22章 习题（p275–278）

#### 第一组参考题

**习题 1** @275

在 $D=[0,1]^2$ 上定义 $f$：若 $x=p_x/q_x$ 有理且 $y$ 无理，则 $f=1/q_x$；若 $y=p_y/q_y$ 有理且 $x$ 无理，则 $f=1/q_y$；其余情形 $f=0$。其中分母取既约分数的分母。证明 $f$ 在 $D$ 上可积，但两个二次积分不存在。

**习题 2** @275

在 $D=[0,1]^2$ 上定义 $f$：当 $x=p_x/q_x,\ y=p_y/q_y$ 都是非零有理数且既约分母 $q_x=q_y$ 时，$f=1$；其余情形 $f=0$。证明 $f$ 在 $D$ 上不可积，但两个二次积分存在且相等。

**习题 3** @275

(1) 计算 $A=\int_0^1\int_0^1|xy-1/4|\,dx\,dy$。

(2) 若 $f$ 在 $D=[0,1]^2$ 上连续，且 $\iint_D f\,dx\,dy=0,\ \iint_D xyf\,dx\,dy=1$，证明存在 $(\xi,\eta)\in D$ 使 $|f(\xi,\eta)|\ge1/A$。

**习题 4** @275

证明 $1.96<\iint_{|x|+|y|\le10}\frac{dx\,dy}{100+\cos^2x+\cos^2y}<2$。

**习题 5** @275

设 $f$ 连续。证明$$\iiint_{x^2+y^2+z^2\le1}f(ax+by+cz)\,dx\,dy\,dz =\pi\int_{-1}^1(1-u^2)f(ku)\,du,\quad k=\sqrt{a^2+b^2+c^2}.$$

**习题 6** @275

证明 Poincaré 不等式。设 $f,f_y$ 在 $D=\{(x,y):a\le x\le b,\ \varphi(x)\le y\le\psi(x)\}$ 上连续，$\varphi,\psi$ 在 $[a,b]$ 上连续且 $f(x,\varphi(x))=0$。证明存在 $K>0$ 使 $\iint_Df^2\,dx\,dy\le K\iint_D f_y^2\,dx\,dy$。

**习题 7** @276

设 $u,v\in L^p(\Omega)$，$p\ge1$。利用 Hölder 不等式证明 Minkowski 不等式 $\|u+v\|_p\le\|u\|_p+\|v\|_p$。讨论两个不等式取等号的条件。

**习题 8** @276

设 $f$ 在 $D=[0,1]^2$ 上四次连续可微，边界上为零，且 $|f_{xxyy}|\le B$。证明 $|\iint_D f\,dx\,dy|\le B/144$。

**习题 9** @276

设 $\iint_D f(x,y)\,dx\,dy>0$。证明存在 $D$ 的闭子区域 $U$，使 $f(x,y)>0$ 在 $U$ 上成立。

**习题 10** @276

证明多重积分中值定理：若 $f$ 在 $\mathbb R^n$ 中的有界闭区域 $\Omega$ 上连续，则存在 $\xi\in\Omega$ 使 $\int_\Omega f(x_1,\ldots,x_n)\,dx_1\cdots dx_n=f(\xi)\cdot(\Omega\text{ 的体积})$。

**习题 11** @276

设 $p$ 在 $[a,b]$ 上非负连续，$f,g$ 在该区间上连续单调增加。证明 $(\int_a^b pf)(\int_a^b pg)\le(\int_a^b p)(\int_a^b pfg)$，各积分对 $x$ 积分。

**习题 12** @276

设 $f$ 在 $[0,1]$ 上连续、单调减少且恒正。证明$$\frac{\int_0^1xf^2(x)\,dx}{\int_0^1xf(x)\,dx}\le\frac{\int_0^1f^2(x)\,dx}{\int_0^1f(x)\,dx}.$$

**习题 13** @276

设 $I=\iiint_{x^2+y^2+z^2\le R^2} \frac{dx\,dy\,dz}{\sqrt{(x-a)^2+(y-b)^2+(z-c)^2}}$，$A=\sqrt{a^2+b^2+c^2}>R>0$。证明 $\frac{4\pi R^3}{3(A+R)}\le I\le\frac{4\pi R^3}{3(A-R)}$。

**习题 14** @277

设 $f$ 连续，$F(t)=\iiint_{[0,t]^3}f(xyz)\,dx\,dy\,dz$。证明 $F'(t)=\frac3t\int_0^{t^3}g(u)/u\,du$，其中 $g(u)=\int_0^u f(s)\,ds$。

**习题 15** @277

设平面椭圆 $\Gamma$ 的周长为 $2\pi l$，从选定点起逆时针按弧长参数表示为 $x=f(s),\ y=\varphi(s)$（$0\le s\le2\pi l$）。$x$ 轴正半轴绕原点逆时针转至与该点切线正向首次一致时的倾角记为 $\theta(s)$。令 $D$ 为 $\Gamma$ 外部与 $\Gamma$ 距离小于 $l$ 的所有点。

(1) 用 $s$ 和点到 $\Gamma$ 的距离 $t$ 表示 $D$ 内点 $(x,y)$，其中 $0\le s\le2\pi l,\ 0<t<l$。

(2) 计算验证 $D$ 的面积为 $3\pi l^2$。

#### 第二组参考题

**习题 1** @277

设 $a,b\ge0,\ p,q>0,\ 1/p+1/q=1$。证明对任意 $\varepsilon>0$，$$ab\le\frac{\varepsilon a^p}{p}+\frac{\varepsilon^{-q/p}b^q}{q}\le\varepsilon a^p+\varepsilon^{-q/p}b^q.$$

**习题 2** @277

利用上题及例题 22.5.9 证明内插不等式 $\|u\|_q\le\varepsilon\|u\|_r+\varepsilon^{-\mu}\|u\|_p$，其中 $\mu=(1/p-1/q)/(1/q-1/r)$，$0<p<q<r,\ \varepsilon>0$。

**习题 3** @277

设 $\Omega$ 是 $\mathbb R^2$ 中的有界闭区域，$u$ 在 $\Omega$ 上连续且恒正，$\Phi_p(u)=(|\Omega|^{-1}\iint_\Omega u^p\,dx\,dy)^{1/p}$。证明：

(1) $\lim_{p\to+\infty}\Phi_p(u)=\max_\Omega u$。

(2) $\lim_{p\to-\infty}\Phi_p(u)=\min_\Omega u$。

(3) $\lim_{p\to0}\Phi_p(u)=\exp\{|\Omega|^{-1}\iint_\Omega\ln u\,dx\,dy\}$。

**习题 4** @278

设 $P_0$ 是半径为 $R$ 的球内的定点。从 $P_0$ 向球面任一点 $Q$ 的切平面作垂线，垂足为 $P$。当 $Q$ 在球面上变化时，$P$ 的轨迹形成封闭曲面。

(1) 求该曲面围成的立体的体积。

(2) $P_0$ 沿什么方向变化时，该体积的变化率最大？

**习题 5** @278

证明$$\frac{\sqrt\pi}{2}(1-e^{-a^2})^{1/2}<\int_0^a e^{-x^2}\,dx<\frac{\sqrt\pi}{2}(1-e^{-4a^2/\pi})^{1/2}.$$

**习题 6** @278

设连续函数 $f(x,y)$ 的等位线是简单封闭曲线，$S(v_1,v_2)$ 是 $f(x,y)=v_1$ 与 $f(x,y)=v_2$ 所围区域。令 $F(v)$ 为 $f(x,y)=v_1$ 和 $f(x,y)=v$ 所围区域的面积，设 $F$ 可微且 $F'$ 可积。证明 Catalan 公式$$\iint_{S(v_1,v_2)}f(x,y)\,dx\,dy=\int_{v_1}^{v_2}vF'(v)\,dv.$$

## 第23章 含参变量积分

### 23.1 含参变量常义积分（p285）

**注 (习题入口)** @285

本页关联印刷第 285 页的原书习题。

#### 习题（p285）

**习题 1** @285

求 $F(\theta)=\int_0^\pi\ln(1+\theta\cos x)\,dx$（$|\theta|<1$）。

**习题 2** @285

设 $f(s,t)$ 可微，$F(x)=\int_0^x dt\int_{t^2}^{x^2} f(t,s)\,ds$。求 $F'(x)$。

**习题 3** @285

设 $f$ 在 $(a,b)\times(c,d)$ 上连续有界。证明 $I(x)=\int_c^d f(x,y)\,dy$ 在 $(a,b)$ 上连续。

**习题 4** @285

设 $I(a)=\int_0^{2\pi}\ln(R^2+a^2-2aR\cos\theta)\,d\theta$，$|a|<R$。证明 $I'(a)=0$。

**习题 5** @285

设 $a,b>0$，求 $\int_0^1\frac{x^b-x^a}{\ln x}\sin(\ln(1/x))\,dx$。

**习题 6** @285

设 $F(t)=\int_0^a dx\int_0^a f(x+y+t)\,dy$，其中 $f$ 连续。证明 $F''(t)=f(t+2a)-2f(t+a)+f(t)$。

**习题 7** @285

设 $f(t)=(\int_0^t e^{-x^2}\,dx)^2$，$g(t)=\int_0^1\frac{e^{-t^2(1+x^2)}}{1+x^2}\,dx$。证明 $f(t)+g(t)\equiv\pi/4$，并由此计算 $\int_0^\infty e^{-x^2}\,dx$。

### 23.2.3 广义积分的一致收敛性练习（p289–290）

**注 (习题入口)** @289

本页关联印刷第 289–290 页的原书习题。

#### 习题（p289–290）

**习题 1** @289

讨论下列广义积分的一致收敛性。

(1) $\int_0^\infty e^{-(1+a^2)t}\sin t\,dt$，$a\in\mathbb R$。

(2) $\int_1^\infty\frac{\cos xy}{\sqrt{x+y}}\,dx$，$y\in[y_0,\infty)$，$y_0>0$。

(3) $\int_0^\infty e^{-tx^2}\,dx$，$t>0$。

(4) $\int_0^\infty e^{-\alpha x}\frac{\cos x}{\sqrt x}\,dx$，$\alpha\ge0$。

(5) $\int_0^\infty e^{-(x-y)^2}\,dx$，$y\in\mathbb R$。

(6) $\int_0^\infty x\ln x\,e^{-t\sqrt x}\,dx$，分别讨论 $t\in[t_0,\infty)$（$t_0>0$）和 $t>0$。

(7) $\int_1^\infty\frac{1-e^{-ut}}t\cos t\,dt$，$u\in[0,1]$。

(8) $\int_0^\infty\frac{\alpha t}{1+\alpha^2+t^2}e^{-\alpha^2t^2}\cos(\alpha^2t^2)\,dt$，$\alpha>0$。

(9) $\int_0^\infty e^{-x^2(1+y^2)}\sin y\,dy$，$x>0$。

(10) $\int_0^\infty\frac{\alpha}{1+\alpha^2 x^2}\,dx$，$0<\alpha<1$。

(11) $\int_0^2\frac{x^t}{\sqrt[3]{(x-1)(x-2)}}\,dx$，$|t|<1/2$。

(12) $\int_0^1(1-x)^{u-1}\,dx$，分别讨论 $u\in[a,\infty)$（$a>0$）和 $u>0$。

**习题 2** @290

若 $\int_0^\infty x^\lambda f(x)\,dx$ 在 $\lambda=a,b$ 时收敛（$a<b$），证明该积分关于 $\lambda\in[a,b]$ 一致收敛。

**习题 3** @290

证明 $\int_0^\infty xe^{-xy}\,dy$ 在 $x\in(0,\infty)$ 上不一致收敛。

### 23.2.6 含参变量广义积分的性质练习（p295–296）

**注 (习题入口)** @295

本页关联印刷第 295–296 页的原书习题。

#### 习题（p295–296）

**习题 1** @295

设 $\int_a^\infty f(x,y)\,dy$ 对 $x$ 在 $x_0$ 的邻域 $U(x_0)$ 内收敛，$f_x(x,y)$ 在 $U(x_0)\times[a,\infty)$ 内存在。又设当 $x\to x_0$ 时，$f_x(x,y)$ 关于 $y$ 在任一有限区间上一致收敛至 $f_x(x_0,y)$，且 $\int_a^\infty f_x(x,y)\,dy$ 在 $U(x_0)$ 内一致收敛。证明 $\left.\frac d{dx}\int_a^\infty f(x,y)\,dy\right|_{x=x_0}$ 存在且等于 $\int_a^\infty f_x(x_0,y)\,dy$。

**习题 2** @295

设 $F(\alpha)=\int_0^\infty\frac{\sin((1-\alpha^2)x)}{x}\,dx$。证明 $F$ 在 $(-\infty,-1)\cup(-1,1)\cup(1,\infty)$ 上连续，在 $\alpha=\pm1$ 处间断。

**习题 3** @295

证明 $F(\alpha)=\int_0^\infty\frac{\sin(\alpha x^2)}{x}\,dx$ 在 $\alpha\in(0,\infty)$ 上不一致收敛，但 $F$ 在 $(0,\infty)$ 上连续。

**习题 4** @295

证明 $F(x)=\int_1^\infty xe^{-yx}/y\,dy$ 在 $[0,\infty)$ 上连续，在 $(0,\infty)$ 上 $F'(x)$ 存在且 $F'(x)=\int_1^\infty\frac\partial{\partial x}(xe^{-yx}/y)\,dy$。

**习题 5** @295

设 $F(\alpha)=\int_0^\pi\frac{\sin x}{x^\alpha(\pi-x)^{2-\alpha}}\,dx$。证明 $F$ 在 $(0,2)$ 上连续。

**习题 6** @295

设 $F(y)=\int_0^\infty ye^{-x^2y^2}\cos[x(1-y)]\,dx$，求 $\lim_{y\to1}F(y)$。

**习题 7** @295

用 Dirichlet 积分或 Euler–Poisson 积分求下列积分：

(1) $\int_{-\infty}^\infty(\sin x/x)^2\,dx$。

(2) $\int_0^\infty\sin^3 x/x\,dx$。

(3) $\int_0^\infty x^2e^{-ax^2}\,dx$（$a>0$）。

(4) $\int_{-\infty}^\infty e^{-(ax^2+bx+c)}\,dx$（$a>0$）。

**习题 8** @295

用积分号下求导的方法求下列积分：

(1) $I(a)=\int_0^\infty e^{-ax}\sin x/x\,dx$（$a\ge0$）。

(2) $I(\alpha)=\int_0^\infty\frac{\arctan(\alpha x)}{x(1+x^2)}\,dx$（$\alpha\ge0$）。

(3) $f(x)=\int_1^\infty xe^{-yx}/y\,dy$（$x\ge0$）。

**习题 9** @295

用积分号下求积分的方法求下列积分：

(1) $I(\alpha)=\int_0^\infty\frac{\arctan(\alpha x)}{x(1+x^2)}\,dx$（$\alpha\ge0$）。提示：$\arctan(\alpha x)/x=\int_0^\alpha(1+y^2x^2)^{-1}\,dy$。

(2) $\int_0^\infty\frac{\cos\beta x}{x^2+\alpha^2}\,dx$。提示：$(x^2+\alpha^2)^{-1}=\lim_{\varepsilon\to0^+}\int_\varepsilon^\infty e^{-t(x^2+\alpha^2)}\,dt$。

**习题 10** @296

求含参变量瑕积分 $I(\alpha)=\int_0^1\frac{\ln(1-\alpha^2x^2)}{\sqrt{1-x^2}}\,dx$（$|\alpha|\le1$）。

**习题 11** @296

计算 $I(y)=\int_0^\infty e^{-x^2}\cos(2yx)\,dx$（$y\in\mathbb R$）。

### 23.3 B 函数与 Γ 函数（p304–305）

**注 (习题入口)** @304

本页关联印刷第 304–305 页的原书习题。

#### 习题（p304–305）

**习题 1** @304

计算：(1) $\int_0^1\frac{dx}{\sqrt{x\ln(1/x)}}$；(2) $\int_0^\infty\frac{\sqrt[4]x}{(1+x)^2}\,dx$。

**习题 2** @304

用 $\Gamma$ 函数或 $B$ 函数表示：(1) $\int_0^{\pi/2}\tan^\alpha x\,dx$（$|\alpha|<1$）；(2) $\int_{-1}^1(1+x)^a(1-x)^b\,dx$（$a,b>0$）。

**习题 3** @304

若 $n$ 是正整数、$p>0$，证明 $B(p,n)=\frac{(n-1)!}{p(p+1)\cdots(p+n-1)}$。

**习题 4** @304

证明 $\ln\Gamma(x)$ 是下凸函数。

**习题 5** @304

按下列步骤证明 $B(p,q)=\Gamma(p)\Gamma(q)/\Gamma(p+q)$。

(1) $\Gamma(p)=2\int_0^\infty u^{2p-1}e^{-u^2}\,du$。

(2) $\Gamma(p)\Gamma(q)=\lim_{A\to\infty}4\iint_{G(A)} f(u,v)\,du\,dv$，其中 $f(u,v)=u^{2p-1}v^{2q-1}e^{-(u^2+v^2)}$，$G(A)=[0,A]^2$。

(3) 令 $D(R)=\{(r,\theta):0\le r\le R,\ 0\le\theta\le\pi/2\}$。证明在 $A\to\infty$ 时，$f$ 在 $D(A)$ 和 $D(\sqrt2 A)$ 上的积分都趋于 $\tfrac14 B(p,q)\Gamma(p+q)$。

(4) $B(p,q)=\Gamma(p)\Gamma(q)/\Gamma(p+q)$。

### 第23章 习题（p306–308）

**习题 1** @306

设 $f(x,t),f_x(x,t)$ 连续，$a>0$，令 $u(x,t)=\frac1{2a}\int_0^t d\tau\int_{x-a(t-\tau)}^{x+a(t-\tau)}f(\xi,\tau)\,d\xi$。证明 $u_{tt}=a^2u_{xx}+f(x,t)$。

**习题 2** @306

设 $n$ 是正整数。证明 Bessel 函数 $J_n(x)=\frac1\pi\int_0^\pi\cos(n\varphi-x\sin\varphi)\,d\varphi$ 满足 $x^2J_n''+xJ_n'+(x^2-n^2)J_n=0$。

**习题 3** @306

设 $f$ 在 $[0,1]$ 上连续可微且 $f(0)=0$。令 $\varphi(x)=\int_0^x f(t)/\sqrt{x-t}\,dt$（$0<x\le1$），$\varphi(0)=0$。证明：

(1) $\varphi$ 在 $[0,1]$ 上一阶连续可导，且 $\varphi'(x)=\int_0^x f'(t)/\sqrt{x-t}\,dt$（$0<x\le1$），$\varphi'(0)=0$。

(2) $f(x)=\frac1\pi\int_0^x\varphi'(t)/\sqrt{x-t}\,dt$（$0<x\le1$）。

**习题 4** @306

设 $f$ 在 $[0,A]$ 上单调（$A>0$）。证明 $\lim_{\alpha\to+\infty}\int_0^A f(x)\frac{\sin\alpha x}{x}\,dx=\frac\pi2 f(0^+)$。

**习题 5** @307

设 $F(t)=t\int_0^\infty e^{-tx}f(x)\,dx$，其中 $f$ 在每个 $[0,b]$（$b>0$）上有界可积且 $\lim_{x\to+\infty}f(x)=\alpha$。证明 $\lim_{t\to0^+}F(t)=\alpha$。

**习题 6** @307

设 $f$ 连续且 $\int_{-\infty}^\infty f^2(x)\,dx$ 收敛。证明：

(1) $g(t)=\int_{-\infty}^\infty f(t+u)f(u)\,du$ 在 $\mathbb R$ 上连续有界。

(2) $\lim_{\varepsilon\to0^+}\frac1{2\sqrt{\varepsilon\pi}}\int_{-\infty}^\infty e^{-t^2/(4\varepsilon)}g(t)\,dt=\int_{-\infty}^\infty f^2(x)\,dx$。

**习题 7** @307

讨论下列函数在 $(0,1)$ 上的连续性。

(1) $f(\alpha)=\int_0^\infty e^{-t}/|\sin t|^\alpha\,dt$。

(2) $g(\alpha)=\int_0^1 f(t)/\sqrt{|t-\alpha|}\,dt$，其中 $f$ 在 $[0,1]$ 上有界可积。

**习题 8** @307

求曲面 $(x^2+y^2)^2+z^4=y$ 所围立体的体积。

**习题 9** @307

求立体 $(x/a)^{1/n}+(y/b)^{1/n}+(z/c)^{1/n}\le1$（$x,y,z\ge0$）的质心的 $x$ 坐标。

**习题 10** @307

求星形线 $x^{2/3}+y^{2/3}=R^{2/3}$ 所围区域对 $x$ 轴的惯性矩。

**习题 11** @307

设 $f$ 在 $[0,1]$ 上连续。证明 $\lim_{t\to+\infty}\int_0^1 te^{-t^2x^2}f(x)\,dx=\frac{\sqrt\pi}{2}f(0)$。

**习题 12** @307

设 $\int_0^\infty f(x)\,dx$ 收敛。证明 $\lim_{y\to0^+}\int_0^\infty e^{-xy}f(x)\,dx=\int_0^\infty f(x)\,dx$。

**习题 13** @307

求 $\int_0^\infty\cos(x^p)\,dx$，其中 $p>1$。

**习题 14** @307

求 $\int_0^1\ln\Gamma(x)\,dx$。

**习题 15** @307

求 Laplace 积分$$I_k=\int_0^\infty\frac{\cos bx}{(a^2+x^2)^k}\,dx,\qquad J_k=\int_0^\infty\frac{x\sin bx}{(a^2+x^2)^k}\,dx,$$其中 $a,b>0$，$k\in\mathbb N_+$。

**习题 16** @308

应用 $\Gamma$ 函数的 Gauss 乘积分解公式 (13.38) 证明 Euler 常数 $\gamma=\lim_{n\to\infty}(1+\frac12+\cdots+\frac1n-\ln n)=-\Gamma'(1)$。

**习题 17** @308

(1) 用 $n$ 次单位根分解式证明 $1+x+\cdots+x^{n-1}=\prod_{k=1}^{n-1}(x-e^{2k\pi\mathrm i/n})$。

(2) 利用 (1) 证明 $\prod_{k=1}^{n-1}\sin(k\pi/n)=n/2^{n-1}$。

(3) 证明 Euler 乘积 $\Gamma(1/n)\Gamma(2/n)\cdots\Gamma((n-1)/n)=(2\pi)^{(n-1)/2}/\sqrt n$。

## 第24章 曲线积分

### 24.1 第一型曲线积分（p312–313）

**注 (习题入口)** @312

本页关联印刷第 312–313 页的原书习题。

#### 习题（p312–313）

**习题 1** @312

计算下列第一型曲线积分。

(1) $\int_C(x^{4/3}+y^{4/3})\,ds$，$C$ 为星形线 $x^{2/3}+y^{2/3}=a^{2/3}$。

(2) $\int_C e^{\sqrt{x^2+y^2}}\,ds$，$C$ 为极坐标曲线 $r=a$、$\varphi=0$、$\varphi=\pi/4$ 所围的凸围线。

(3) $\int_C|y|\,ds$，$C$ 为双纽线 $(x^2+y^2)^2=a^2(x^2-y^2)$。

(4) $\int_C ds/y^2$，$C$ 为悬链线 $y=a\cosh(x/a)$。

(5) $\int_C z\,ds$，$C$ 为 $x^2+y^2=z^2,\ y^2=ax$ 从 $(0,0,0)$ 到 $(a,a,\sqrt2 a)$ 的弧。

**习题 2** @312

求下列空间曲线的弧长。

(1) $y=a\arcsin(x/a),\ z=\frac a4\ln\frac{a-x}{a+x}$，从 $(0,0,0)$ 到 $(x_0,y_0,z_0)$。

(2) $x^2+y^2+z^2=a^2,\ \sqrt{x^2+y^2}\cosh(\arctan(y/x))=a$，从 $(a,0,0)$ 到 $(x,y,z)$。

**习题 3** @313

计算均匀曲线 $y=a\cosh(x/a)$ 从 $(0,a)$ 到 $(b,h)$ 的弧的质心坐标。

**习题 4** @313

设 $\Gamma=\widehat{AB}$ 是 $\mathbb R^n$ 中弧长为 $L$ 的简单可求长曲线。令 $x(s)$ 为 $\Gamma$ 上从 $A$ 到该点弧长等于 $s$ 的唯一点（$0\le s\le L$）。设 $f$ 定义在 $\Gamma$ 上。若 $f$ 在 $\Gamma$ 上的第一型曲线积分存在，则$$\int_\Gamma f(x)\,ds=\int_0^L f(x(s))\,ds.$$

### 24.2 第二型曲线积分（p317–318）

**注 (习题入口)** @317

本页关联印刷第 317–318 页的原书习题。

#### 习题（p317–318）

**习题 1** @317

计算 $\int_L xy\,dx+(y-x)\,dy$，其中 $L$ 从 $A=(1,1)$ 到 $B=(2,3)$。

(1) 直线段 $AB$。

(2) 曲线 $y=2(x-1)^2+1$。

(3) 折线 $ADB$，$D=(2,1)$。

**习题 2** @318

求 $\int_C \frac{x}{y}\,dx+\frac1{y-a}\,dy$，其中 $C$ 是旋轮线 $x=a(t-\sin t),\ y=a(1-\cos t)$ 上 $t$ 从 $\pi/6$ 到 $\pi/3$ 的一段。

**习题 3** @318

求 $\int_C(x+y)^2\,dx+(x^2-y^2)\,dy$，其中 $C$ 为以 $A(1,1),B(3,2),D(3,1)$ 为顶点的三角形，取顺时针方向。

**习题 4** @318

求 $\int_C4xy^2\,dx-3x^4\,dy$，其中 $C$ 为抛物线 $y=x^2/2$ 从 $(0,0)$ 到 $(2,2)$ 的一段。

**习题 5** @318

求 $\oint_C(y^2+z^2)\,dx+(z^2+x^2)\,dy+(x^2+y^2)\,dz$，其中 $C$ 为 $x^2+y^2+z^2=2Rx$ 与 $x^2+y^2=2ax$ 的交线（$0<a<R,\ z>0$），从 $z$ 轴正向看为逆时针。

**习题 6** @318

求 $\int_C y\,dx+z\,dy+x\,dz$，其中 $C$ 是球面上由 $x=R\sin\varphi\cos\theta,\ y=R\sin\varphi\sin\theta,\ z=R\cos\varphi$ 给出的曲线，$R>0,\ 0\le\varphi\le\pi,\ 0\le\theta<2\pi$。

(1) $R,\varphi$ 为常数。

(2) $R,\theta$ 为常数。

**习题 7** @318

求 $\int_C(x^2+5y+3yz)\,dx+(5x+3xz-2)\,dy+(3xy-4z)\,dz$，其中 $C$ 为：

(1) $x=a\cos t,\ y=a\sin t,\ z=bt/(2\pi)$，$t$ 从 $0$ 到 $2\pi$。

(2) 从 $A=(a,0,0)$ 到 $B=(a,0,b)$ 的线段。

**习题 8** @318

已知力场 $\mathbf F(x,y,z)=y\mathbf i-x\mathbf j+(x+y+z)\mathbf k$。求质点沿曲线 $x=a\cos t,\ y=a\sin t,\ z=bt/(2\pi)$ 从 $A(a,0,0)$ 运动到 $B(a,0,b)$ 时力场所做的功。

**习题 9** @318

质点在力场 $\mathbf F=\frac{e^x}{1+y^2}\mathbf i+\frac{2y(1-e^x)}{(1+y^2)^2}\mathbf j$ 下沿 $x^2+(y-1)^2=1$ 从 $(0,0)$ 顺时针运动到 $(1,1)$。求力场做的功。

### 24.3 Green 公式（p324–325）

**注 (习题入口)** @324

本页关联印刷第 324–325 页的原书习题。

#### 习题（p324–325）

**习题 1** @324

应用 Green 公式求下列第二型曲线积分。

(1) $\oint_C(x^2+xy)\,dx+(x^2+y^2)\,dy$，$C$ 是由 $x=\pm1,\ y=\pm1$ 围成的正方形，取正向。

(2) $\oint_C\ln\frac{2+y}{1+x^2}\,dx+\frac{x(y+1)}{2+y}\,dy$，$C$ 同 (1)。

(3) $\oint_C(x^2-y^2)\,dx-2xy\,dy$，$C$ 是 $x^2+y^2=1,\ x=y$ 及 $y$ 轴围成的曲边三角形，取正向。

(4) $\int_C\frac{x\,dy-y\,dx}{x^2+y^2}$，其中 $C$ 分别为：(a) 旋轮线 $x=a(t-\sin t)-a\pi,\ y=a(1-\cos t)$ 从 $t=0$ 到 $t=2\pi$ 的一拱；(b) $(x-1)^2+(y-1)^2=1$ 从 $(2,1)$ 经上半圆到 $(0,1)$ 的一段弧。

**习题 2** @324

设 $f$ 连续可微，$L$ 为逐段光滑闭曲线，证明：

(1) $\oint_L f(xy)(y\,dx+x\,dy)=0$。

(2) $\oint_L f(x^2+y^2)(x\,dx+y\,dy)=0$。

**习题 3** @324

求 $\oint_C(\partial u/\partial n)\,ds$，其中 $u=x^2+y^2$，$C$ 为 $x^2+y^2=6x$，$\mathbf n$ 为 $C$ 上的单位外法向量。

**习题 4** @325

设 $C$ 为逐段光滑的简单闭曲线，$\mathbf l$ 为给定方向，$\mathbf n$ 为 $C$ 上的单位外法向量。证明 $\oint_C\cos(\mathbf l,\mathbf n)\,ds=0$。

**习题 5** @325

设 $C$ 为包围原点的逐段光滑简单闭曲线。令 $X=a_{11}x+a_{12}y$、$Y=a_{21}x+a_{22}y$，各 $a_{ij}$ 为常数，且 $a_{11}a_{22}-a_{12}a_{21}\ne0$。证明$$\oint_C\frac{X\,dY-Y\,dX}{X^2+Y^2}=2\pi\operatorname{sgn}(a_{11}a_{22}-a_{12}a_{21}).$$

**习题 6** @325

设 $L$ 为逆时针单位圆周 $x^2+y^2=1$，求 $\oint_L\frac{(x-y)\,dx+(x+4y)\,dy}{x^2+4y^2}$。

**习题 7** @325

利用曲线积分求下列曲线所围区域的面积。

(1) $x=a\cos^3 t,\ y=b\sin^3t,\ 0\le t\le2\pi$。

(2) $x^3+y^3=3axy$。

(3) $(x/a)^{2n+1}+(y/b)^{2n+1}=C(x/a)^n(y/b)^n$，$a,b,C>0$，$n$ 为正整数。

**习题 8** @325

先证明曲线积分与路径无关，然后计算：

(1) $\int_{(1,2)}^{(3,4)}\varphi(x)\,dx+\psi(y)\,dy$，其中 $\varphi,\psi$ 为连续函数。

(2) $\int_{(1,0)}^{(6,8)}\frac{x\,dx+y\,dy}{x^2+y^2}$，沿不通过原点的路径。

**习题 9** @325

对下列一阶微分形式 $w$，求函数 $M(x,y)\ne0$，使 $Mw$ 在适当区域内为全微分，并求其原函数。

(1) $w=[-y\sqrt{x^2+y^2+1}-x(x^2+y^2)]\,dx+[x\sqrt{x^2+y^2+1}-y(x^2+y^2)]\,dy$。

(2) $w=x[(ay+bx)^3+ay^3]\,dx+y[(ay+bx)^3+bx^3]\,dy$。

### 第24章 习题（p333–335）

#### 第一组参考题

**习题 1** @333

设 $L$ 为曲线 $C$ 的弧长，$M=\max_C\sqrt{P^2+Q^2}$。证明 $\left|\int_C P\,dx+Q\,dy\right|\le ML$，并利用此不等式证明 $\lim_{R\to\infty}I_R=0$，其中$$I_R=\oint_{x^2+y^2=R^2}\frac{y\,dx-x\,dy}{(x^2+xy+y^2)^2}.$$

**习题 2** @333

求下列第一型曲线积分。

(1) $\int_{x^2+y^2=R^2}\ln\sqrt{(x-a)^2+y^2}\,ds$，$|a|\ne R$。

(2) $\int_{x^2+y^2=R^2}\ln\sqrt{(x-a)^2+(y-b)^2}\,ds$，$a^2+b^2\ne R^2$。

**习题 3** @333

设 $L$ 为逐段光滑简单闭曲线，$f$ 在 $L$ 上连续。证明$$u(x,y)=\oint_L f(\xi,\eta)\ln\sqrt{(x-\xi)^2+(y-\eta)^2}\,ds$$在 $x^2+y^2\to+\infty$ 时趋于零的充分必要条件是 $\oint_L f(\xi,\eta)\,ds=0$。

**习题 4** @334

设 $u$ 在 $\mathbb R^2$ 上连续。证明对一切 $r>0$ 都有$$u(x,y)=\frac{1}{\pi r^2}\iint_{(x-\xi)^2+(y-\eta)^2\le r^2}u(\xi,\eta)\,d\xi\,d\eta$$的充分必要条件是对一切 $r>0$ 都有$$u(x,y)=\frac{1}{2\pi r}\oint_{(x-\xi)^2+(y-\eta)^2=r^2}u(\xi,\eta)\,ds.$$

**习题 5** @334

设 $f$ 在 $G=\{x^2+y^2\le a^2\}$ 上一阶连续可微，在 $\partial G$ 上为零。证明$$\left|\iint_G f(x,y)\,dx\,dy\right|\le\frac{\pi a^3}{3}\max_G\sqrt{f_x^2+f_y^2}.$$

**习题 6** @334

设 $P,Q$ 在平面上有连续偏导数。若对任意圆心 $(x_0,y_0)$ 和任意半径 $r>0$，沿上半圆 $C:x=x_0+r\cos\theta,\ y=y_0+r\sin\theta$（$0\le\theta\le\pi$）都有 $\int_C P\,dx+Q\,dy=0$，证明平面上处处有 $P(x,y)=Q_x(x,y)=0$。

#### 第二组参考题

**习题 1** @334

给出旋转度性质 2 的一个不用曲线积分的证明。

**习题 2** @334

证明下列形式的高维中值定理。设 $f$ 是定义在半径为 $r$ 的球 $D=\{x\in\mathbb R^n:x_1^2+\cdots+x_n^2\le r^2\}$ 上的连续可微函数，则存在 $p_0\in\operatorname{int}D$，使得$$\max_{x\in D}f(x)-\min_{x\in D}f(x)=|\nabla f(p_0)|\cdot2r.$$

**习题 3** @334

设 $(a_1,b_1),\ldots,(a_n,b_n)$ 是一个 $n$ 边形的顶点，原点在其内部。证明存在正实数 $x,y$ 使$$(a_1,b_1)x^{a_1}y^{b_1}+\cdots+(a_n,b_n)x^{a_n}y^{b_n}=(0,0).$$

**习题 4** @334

设 $D$ 为半径 $r$ 的圆所围成的平面区域。对 $(x,y)\in D$，用 $l(x,y)$ 表示以 $(x,y)$ 为圆心、$\delta$ 为半径的圆在 $D$ 外边的那段弧的长度。求 $\lim_{\delta\to0}\delta^{-2}\iint_D l(x,y)\,dx\,dy$。

**习题 5** @334

设 $B$ 是 $\mathbb R^2$ 中的单位圆盘，$C$ 是单位圆周，$g:B\to\mathbb R^2\setminus\{0\}$ 是二阶连续可微映射。

(1) 用 Green 公式把 $\iint_B\frac{\partial(g_1,g_2)}{\partial(x_1,x_2)}\,dx_1\,dx_2$ 表示为 $C$ 上的第二型曲线积分。

(2) 若 $g$ 在 $C$ 上是恒等映射，证明$$\oint_C x_1\,dx_2=\oint_C g_1\,dg_2=\oint_C g_1\frac{\partial g_2}{\partial x_1}\,dx_1+g_1\frac{\partial g_2}{\partial x_2}\,dx_2.$$

(3) 证明不存在满足 $g(x)=x$（$x\in C$）且 $g(B)\subset C$ 的二阶连续可微映射 $g$。

(4) 对上述命题给出几何解释。

**习题 6** @335

设 $B,C$ 同题 5。

(1) 若 $f:B\to B$ 二阶连续可微且 $f(x)\ne x$ 对所有 $x\in B$ 成立，从 $f(x)$ 指向 $x$ 的有向线段沿该方向延伸，与边界 $C$ 的交点写为 $g(x)=f(x)+t(x)(x-f(x))$。证明$$t^2(x)|x-f(x)|^2+2t(x)f(x)\cdot(x-f(x))+|f(x)|^2-1=0.$$

(2) 证明 $g(x)=x$（$x\in C$）且 $g(B)\subset C$。

(3) 结合上题证明满足 (1) 的 $f$ 不存在，即任一二阶连续可微的 $f:B\to B$ 都有不动点。举几个运用 Brouwer 不动点定理的实际例子。

## 第25章 曲面积分

### 25.1 第一型曲面积分（p336–340）

**注 (习题入口)** @339

本节练习题见原书 25.1.3。

#### 习题（p339–340）

**习题 1** @339

求 $\iint_S z^2\,dS$，其中：

(1) $S$ 是锥面 $z^2=x^2+y^2$ 在球 $x^2+y^2+z^2\le R^2$ 内的上半部分（$z\ge0$）。

(2) $S$ 由 $x=r\sin\alpha\cos\theta$、$y=r\sin\alpha\sin\theta$、$z=r\cos\alpha$ 给出，其中 $0\le r\le a$，$0\le\theta\le2\pi$。

**习题 2** @339

求 $\iint_S(x+y+z)\,dS$，其中 $S$ 为上半单位球面 $x^2+y^2+z^2=1$（$z\ge0$）。

**习题 3** @340

求 $\iint_S(x+y+z)^2\,dS$，其中 $S$ 为单位球面 $x^2+y^2+z^2=1$。

**习题 4** @340

求 $\iint_S(x^4-y^4+y^2z^2-z^2x^2+1)\,dS$，其中 $S$ 是锥面 $z^2=x^2+y^2$ 被柱面 $x^2+y^2=2x$ 割下的部分。

**习题 5** @340

求 $\iint_S|xyz|\,dS$，其中：

(1) $S$ 为 $|x|+|y|+|z|=1$。

(2) $S$ 为抛物面 $z=x^2+y^2$ 被 $z=1$ 割下的部分。

**习题 6** @340

求 $\iint_S(x^2+y^2+z^2)\,dS$，其中 $S$ 为 $|x|+|y|+|z|=a$。

**习题 7** @340

求 $F(t)=\iint_{x^2+y^2+z^2=t^2} f(x,y,z)\,dS$，其中$$f(x,y,z)=\begin{cases}x^2+y^2,&z\ge\sqrt{x^2+y^2},\\0,&z<\sqrt{x^2+y^2}.\end{cases}$$

**习题 8** @340

求 $F(x,y,z,t)=\iint_S f(\xi,\eta,\zeta)\,dS$，其中 $S$ 为 $(x-\xi)^2+(y-\eta)^2+(z-\zeta)^2=t^2$，$t>0$，$(x,y,z)$ 为满足 $\sqrt{x^2+y^2+z^2}>a>0$ 的定点，并且$$f(\xi,\eta,\zeta)=\begin{cases}1,&\xi^2+\eta^2+\zeta^2<a^2,\\0,&\xi^2+\eta^2+\zeta^2\ge a^2.\end{cases}$$

**习题 9** @340

求 $\iint_S\frac{dS}{(1+x+y)^2}$，其中 $S$ 为立体 $x+y+z\le1$、$x\ge0$、$y\ge0$、$z\ge0$ 的表面。

**习题 10** @340

求 $\iint_S\frac{|x|}{z}\,dS$，其中 $S$ 是柱面 $x^2+y^2=2ay$ 被锥面 $z=\sqrt{x^2+y^2}$ 和平面 $z=2a$ 所截下的部分。

**习题 11** @340

求 $\iint_S(x^2+y^2)\,dS$，其中 $S$ 是锥面 $z=\sqrt{x^2+y^2}$ 被 $z=1$ 割下的部分。

### 25.2 第二型曲面积分（p340–347）

**注 (习题入口)** @346

本节练习题见原书 25.2.3。

#### 习题（p346–347）

**习题 1** @346

设曲面 $\Sigma$ 的方程为 $z=z(x,y)$，$(x,y)\in D$，且 $z(x,y)$ 在 $\overline D$ 上连续可微。证明$$ \iint_\Sigma P\,dy\,dz+Q\,dz\,dx+R\,dx\,dy =\pm\iint_D\left.(-Pz_x-Qz_y+R)\right|_{z=z(x,y)}\,dx\,dy. $$当 $\Sigma$ 取上侧时取正号，取下侧时取负号。

**习题 2** @346

若 $\Sigma$ 分块光滑且关于 $xOy$ 平面对称，$f$ 在 $\Sigma$ 上连续且 $f(x,y,z)=-f(x,y,-z)$，问 $\iint_\Sigma f\,dS$ 是 $2\iint_{\Sigma_1}f\,dS$ 还是等于零？其中 $\Sigma_1$ 为 $\Sigma$ 在 $xOy$ 平面以上的部分。

**习题 3** @346

若 $\Sigma$ 分块光滑且关于 $xOy$ 平面对称，$R$ 在 $\Sigma$ 上连续且 $R(x,y,z)=-R(x,y,-z)$，问 $\iint_\Sigma R\,dx\,dy$ 是 $2\iint_{\Sigma_1}R\,dx\,dy$ 还是等于零？其中 $\Sigma_1$ 为 $\Sigma$ 在 $xOy$ 平面以上的部分，取侧与 $\Sigma$ 一致。

**习题 4** @346

设 $\Sigma$ 为平面 $\Pi$ 内的一个有界区域，面积为 $S$，$\Pi$ 取上侧的法向量为 $\mathbf n$，且 $\cos(\mathbf n,z)=\mu$。证明 $\Sigma$ 在 $xOy$ 平面上的投影面积为 $\mu S$，并用此结果重新计算例题 21.4.2。

**习题 5** @346

求 $I_1=\iint_\Sigma z\,dx\,dy$ 和 $I_2=\iint_\Sigma z^2\,dx\,dy$，其中 $\Sigma$ 为球面 $x^2+y^2+z^2=a^2$，取外侧。

**习题 6** @347

计算 $\iint_S xz\,dy\,dz+yx\,dz\,dx+yz\,dx\,dy$，其中 $S$ 是圆柱面 $x^2+y^2=1$ 在 $-1\le z\le1$ 且 $x\ge0$ 的部分，取前侧。

**习题 7** @347

求 $\iint_S x(z^2-y^2)\,dy\,dz+y(x^2-z^2)\,dz\,dx+z(y^2-x^2)\,dx\,dy$，其中 $S$ 为 $y^2+z^2=1$ 被 $x=0$、$x=1$、$z+y=0$、$z-y=0$ 截取的上方部分，取外侧。

### 25.3.2 Gauss 公式练习（p351–352）

**注 (习题入口)** @351

本组题见原书 25.3.2。

#### 习题（p351–352）

**习题 1** @351

用 Gauss 公式计算：

(1) $\oiint_S y(x-z)\,dy\,dz+z^2\,dz\,dx+(y^2+xz)\,dx\,dy$，$S$ 为 $0\le x,y,z\le a$（$a>0$）的立方体表面，取内侧。

(2) $\oiint_\Sigma(x^3+x)\,dy\,dz+(y^2-xz)\,dz\,dx+(z^3+z)\,dx\,dy$，$\Sigma$ 为球面 $x^2+y^2+z^2=2z$，取外侧。

(3) 设 $A_1=x^3-x^2y+z^3$、$A_2=xy^2+y^3$、$A_3=xz+z^2$。$\Sigma$ 为 $yOz$ 平面上由 $z=1-y^2$ 与 $z=0$ 围成的区域绕 $z$ 轴旋转所得旋转体的表面，取外侧。求$$\oiint_\Sigma(A_{3y}-A_{2z})\,dy\,dz+(A_{1z}-A_{3x})\,dz\,dx+(A_{2x}-A_{1y})\,dx\,dy.$$

**习题 2** @351

先添加辅助面，再用 Gauss 公式计算：

(1) $\iint_\Sigma(x^2\cos\alpha+y^2\cos\beta+z^2\cos\gamma)\,dS$，$\Sigma$ 为锥面 $z^2=x^2+y^2$ 在 $0\le z\le h$ 的一段，单位法向量 $(\cos\alpha,\cos\beta,\cos\gamma)$ 向下。

(2) $\iint_\Sigma x^3\,dy\,dz+y^3\,dz\,dx+z^3\,dx\,dy$，$\Sigma$ 为球面 $x^2+y^2+z^2=a^2$ 的上半部分，取上侧。

(3) $\iint_\Sigma(x^3/a^3+y^3z^3)\,dy\,dz+(y^3/b^3+z^3x^3)\,dz\,dx+(z^3/c^3+x^3y^3)\,dx\,dy$，$\Sigma$ 为椭球面 $x^2/a^2+y^2/b^2+z^2/c^2=1$ 在 $x\ge0$ 的部分，取后侧。

**习题 3** @351

设 $F(x,y,z)$ 是定义在 $\mathbb R^3$ 上的光滑函数，$F(x,y,z)=0$ 是以原点为顶点的锥面 $\Sigma$。若 $\Sigma$ 与平面 $\Pi:Ax+By+Cz=D$ 围成一个锥体，证明其体积为 $V=SH/3$，其中 $S$ 是 $\Pi$ 上锥底部分的面积，$H$ 是顶点到锥底的高。

**习题 4** @351

求曲面 $(x^2+y^2+z^2)^2=a^2xy$ 所围成的立体的体积。

**习题 5** @351

求 $\iint_\Sigma(x^3+y^3)\,dy\,dz+(x^3+2x^2y)\,dz\,dx-x^2z\,dx\,dy$，其中 $\Sigma$ 为单叶双曲面 $x^2+y^2-z^2=1$ 在 $0\le z\le\sqrt3$ 的部分，取外侧。

**习题 6** @352

设 $V=\{(x,y,z):x^2+y^2<z<1\}$、$S=\partial V$，沿外法线方向求 $\oiint_S yz\,dz\,dx+(x^2+y^2)z\,dx\,dy$。

**习题 7** @352

求 $\oiint_S z\,dy\,dz+\cos y\,dz\,dx+dx\,dy$，其中 $S$ 为球面 $x^2+y^2+z^2=1$ 的外侧。

### 25.3.4 Stokes 公式练习（p354–355）

**注 (习题入口)** @354

本组题见原书 25.3.4。

#### 习题（p354–355）

**习题 1** @354

设 $C$ 为平面 $x\cos\alpha+y\cos\beta+z\cos\gamma-p=0$ 上逐段光滑的闭曲线，所围面积为 $S$，且其定向与 $(\cos\alpha,\cos\beta,\cos\gamma)$ 成右手系。计算$$\oint_C\begin{vmatrix}dx&dy&dz\\\cos\alpha&\cos\beta&\cos\gamma\\x&y&z\end{vmatrix}.$$

**习题 2** @354

求 $\oint_C(y-z)\,dx+(z-x)\,dy+(x-y)\,dz$，其中 $C$ 为 $x^2+y^2=1$ 与 $x+y+z=1$ 的交线，从 $x$ 轴正向看是逆时针方向。

**习题 3** @354

求 $\int_C(z^3+3x^2y)\,dx+(x^3+3y^2z)\,dy+(y^3+3z^2x)\,dz$。其中 $C$ 为 $z=\sqrt{a^2-x^2-y^2}$ 与 $x=y$ 的交线，自 $A(a/\sqrt2,a/\sqrt2,0)$ 到 $B(-a/\sqrt2,-a/\sqrt2,0)$。

**习题 4** @355

用 Stokes 公式求 $\int_C e^{x+z}\{[(x+1)y^2+1]\,dx+2xy\,dy+xy^2\,dz\}$，其中 $C$ 为右半柱面 $|x|+|y|=a$（$y>0$）与平面 $y=z$ 的交线上从 $(-a,0,0)$ 到 $(a,0,0)$ 的一段（$a>0$）。

**习题 5** @355

设 $C$ 为任一逐段光滑的空间简单闭曲线，$f,g,h$ 为任意连续函数。证明 $\oint_C[f(x)-yz]\,dx+[g(y)-xz]\,dy+[h(z)-xy]\,dz=0$。

**习题 6** @355

求$$\iint_\Sigma\begin{vmatrix}\cos\alpha&\cos\beta&\cos\gamma\\ \partial/\partial x&\partial/\partial y&\partial/\partial z\\ x-z&x^3-yz&-3xy^2\end{vmatrix}\,dS,$$其中 $\Sigma$ 为 $x^2+y^2+z^2=R^2$ 在 $z\ge0$ 的部分，$(\cos\alpha,\cos\beta,\cos\gamma)$ 为 $\Sigma$ 下侧的单位法向量。

**习题 7** @355

求 $\oint_C y\,dx+z\,dy+x\,dz$，其中 $C$ 为 $x^2+y^2+z^2=a^2$ 与 $x+y+z=0$ 的交线，从 $z$ 轴正向看是逆时针方向。

### 25.3.6 积分与路径无关的练习（p357）

**注 (习题入口)** @357

本组题见原书 25.3.6。

#### 习题（p357）

**习题 1** @357

证明下列微分式为全微分，并求其原函数：

(1) $(x^2-2yz)\,dx+(y^2-2xz)\,dy+(z^2-2xy)\,dz$。

(2) $\left[\dfrac{x}{(x^2-y^2)^2}-\dfrac1x+2x^2\right]dx+\left[\dfrac1y-\dfrac{y}{(x^2-y^2)^2}+3y^3\right]dy+5z^3\,dz$。

**习题 2** @357

求 $\int_{(1,2,3)}^{(6,1,1)}yz\,dx+xz\,dy+xy\,dz$。

**习题 3** @357

设分段光滑曲线 $C$ 为从球面 $x^2+y^2+z^2=a^2$ 上任一点到球面 $x^2+y^2+z^2=b^2$（$b>a$）上任一点的轨迹。证明$$\int_C r^3(x\,dx+y\,dy+z\,dz)=\tfrac15(b^5-a^5),\qquad r=\sqrt{x^2+y^2+z^2}.$$

### 第25章 习题（p369–370）

**习题 1** @369

设 $S$ 为平面 $x+y+z=t$ 上被球面 $x^2+y^2+z^2=1$ 割下的部分。令 $\varphi(x,y,z)=1-x^2-y^2-z^2$（$x^2+y^2+z^2\le1$），球外令 $\varphi=0$。证明$$\iint_S\varphi\,dS=\begin{cases}\frac{\pi}{18}(3-t^2)^2,&|t|\le\sqrt3,\\0,&|t|>\sqrt3.\end{cases}$$

**习题 2** @370

证明 $\int_0^{2\pi}dx\int_0^\pi\sin y\,e^{\sin y(\cos x-\sin x)}\,dy=\sqrt2\pi(e^{\sqrt2}-e^{-\sqrt2})$。

**习题 3** @370

设 $\Omega$ 为空间第一卦限中的区域，$f(x,y,z)$ 在 $\Omega$ 上有连续一阶偏导数。设 $S$ 为 $\Omega$ 中任一光滑闭曲面，给出$$\iint_S f(x,y,z)(x\,dy\,dz+y\,dz\,dx+z\,dx\,dy)=0$$的充分必要条件，并证明之。

**习题 4** @370

设 $\Sigma$ 为光滑闭曲面，围成的区域为 $\Omega$，$\mathbf n$ 为 $\Sigma$ 上的单位外法向量。设 $(x_0,y_0,z_0)$ 为 $\Omega$ 内固定一点，$(x,y,z)\in\Sigma$，$\mathbf r=(x-x_0,y-y_0,z-z_0)$。证明 $\oiint_\Sigma\cos(\mathbf n,\mathbf r)\,dS=2\iiint_\Omega dx\,dy\,dz/|\mathbf r|$。

**习题 5** @370

已给平面 $\Pi:Ax+By+Cz=D$。对于 $\Pi$ 的任一定向，求 $w=P(x,y,z)\,dx+Q(x,y,z)\,dy+R(x,y,z)\,dz$，使得 $\Pi$ 上任意逐段光滑简单封闭曲线 $\Gamma$（定向与 $\Pi$ 一致）均有 $\oint_\Gamma w=S(\Gamma)$，其中 $S(\Gamma)$ 是 $\Gamma$ 围成区域的面积。

**习题 6** @370

设 $\Gamma$ 是 $\mathbb R^3$ 中逐段光滑的简单封闭定向曲线。对 $(x,y,z)\notin\Gamma$ 定义$$\begin{gathered} P(x,y,z)=\oint_\Gamma\frac{(\zeta-z)\,d\eta-(\eta-y)\,d\zeta}{r^3},\\ Q(x,y,z)=\oint_\Gamma\frac{(\xi-x)\,d\zeta-(\zeta-z)\,d\xi}{r^3},\\ R(x,y,z)=\oint_\Gamma\frac{(\eta-y)\,d\xi-(\xi-x)\,d\eta}{r^3}, \end{gathered}$$其中 $(\xi,\eta,\zeta)\in\Gamma$ 是积分变元，$r=\sqrt{(\xi-x)^2+(\eta-y)^2+(\zeta-z)^2}$。证明 $Q_x=P_y$、$R_y=Q_z$、$P_z=R_x$。

**习题 7** @370

在上题中求函数 $u(x,y,z)$，使 $du=P\,dx+Q\,dy+R\,dz$。

**习题 8** @370

利用 Gauss 公式证明 Archimedes 的流体静力学定律：物体在液体中所受的浮力等于物体排开液体的重量，方向垂直向上。

## 第26章 场论初步

### 26.1 散度和旋度（p371–377）

**注 (习题入口)** @377

本节练习题见原书 26.1.5。

#### 习题（p377）

**习题 1** @377

证明关系式 (26.7)–(26.14)。

**习题 2** @377

证明命题 26.1.1。

**习题 3** @377

设 $V\subset D\subset\mathbb R^3$，$\mathbf A$ 在 $D$ 上连续可微。证明对任意 $p_0\in V$，成立：

(1) $\displaystyle \operatorname{div}\mathbf A(p_0)=\lim_{\operatorname{dim}V\to0}\frac1{|V|}\iint_\Sigma\mathbf A\cdot\mathbf n\,dS$，其中 $\Sigma=\partial V$ 为 $V$ 的边界，$\operatorname{dim}V$ 为 $V$ 的直径，$|V|$ 为其体积，$\mathbf n$ 为 $\Sigma$ 的单位外法向量。

(2) $\displaystyle \operatorname{curl}\mathbf A(p_0)=\lim_{\operatorname{dim}V\to0}\frac1{|V|}\iint_\Sigma\mathbf n\times\mathbf A\,dS$。

(3) $\displaystyle \operatorname{grad}\varphi(p_0)=\lim_{\operatorname{dim}V\to0}\frac1{|V|}\iint_\Sigma\varphi\mathbf n\,dS$，其中 $\varphi(x,y,z)$ 在 $D$ 上连续可微。

**习题 4** @377

设 $f$ 是 $\mathbb R$ 上的可微函数，$\mathbf r=x\mathbf i+y\mathbf j+z\mathbf k$，$r=|\mathbf r|$。求 $\operatorname{grad}f(r)$、$\operatorname{div}(f(r)\mathbf r)$ 和 $\operatorname{curl}(f(r)\mathbf r)$。

**习题 5** @377

设 $\mathbf r=x\mathbf i+y\mathbf j+z\mathbf k$，$\mathbf c$ 是常向量。证明：

(1) $\operatorname{curl}\mathbf r=\mathbf0$。

(2) $\operatorname{curl}(\mathbf c\times\mathbf r)=2\mathbf c$。

**习题 6** @377

求满足 $\operatorname{div}(f(r)\mathbf r)=0$ 的函数 $f(r)$。

**习题 7** @377

设 $\mathbf A,\mathbf B$ 是无旋场，证明 $\mathbf A\times\mathbf B$ 是无源场。

### 26.2 Laplace 算子与调和函数（p377–383）

**注 (习题入口)** @382

本节练习题见原书 26.2.4。

#### 习题（p382–383）

**习题 1** @382

证明：

(1) $\nabla\times(\nabla f)=\mathbf0$。

(2) $\nabla(\nabla\cdot\mathbf a)-\nabla\times(\nabla\times\mathbf a)=\Delta\mathbf a$，其中 $\Delta\mathbf a=(\Delta a_1,\Delta a_2,\Delta a_3)$。

**习题 2 (第二 Green 恒等式)** @382

设 $\Sigma$ 为分片光滑闭曲面，围成的区域为 $\Omega$，$u,v$ 在 $\overline\Omega$ 上二次连续可微。证明$$ \iiint_\Omega(v\Delta u-u\Delta v)\,dx\,dy\,dz =\iint_\Sigma\left(v\frac{\partial u}{\partial n}-u\frac{\partial v}{\partial n}\right)dS, $$其中 $\mathbf n$ 为 $\Sigma$ 的单位外法向量。

**习题 3** @382

设 $\Sigma$ 为分片光滑闭曲面，围成的区域为 $\Omega$，$u$ 在 $\overline\Omega$ 上二次连续可微，在 $\Omega$ 上调和。证明$$\iiint_\Omega|\nabla u|^2\,dx\,dy\,dz=\iint_\Sigma u\frac{\partial u}{\partial n}\,dS,$$并由此证明调和函数的唯一性，即调和函数在 $\Omega$ 内部的值由它在边界 $\Sigma$ 上的值唯一确定。

**习题 4** @383

在调和函数性质 1 的条件下，证明$$u(M_0)=\frac{1}{\frac43\pi R^3}\iiint_{B_R(M_0)}u(x,y,z)\,dx\,dy\,dz.$$

**习题 5** @383

证明命题 26.2.1 的推论。

**习题 6** @383

证明 Poisson 积分公式 (26.20) 定义的函数是调和函数。

**习题 7** @383

证明调和函数无限次可微。

**习题 8** @383

若 $f$ 和 $g\circ f$ 都是一连通开集上的调和函数，$g$ 二阶连续可微，$f$ 不是常值函数，证明 $g$ 是线性函数。

**习题 9** @383

证明问题$$\Delta u=f(x,y,z),\quad (x,y,z)\in D,\qquad \frac{\partial u}{\partial n}=g(x,y,z),\quad (x,y,z)\in\partial D$$有解 $u$ 的必要条件是$$\iiint_D f\,dx\,dy\,dz=\iint_{\partial D}g\,dS.$$

### 第26章 习题（p384–385）

#### 第一组参考题

**习题 1** @384

设 $\mathbf A,\mathbf B$ 为光滑向量场。证明：

(1) $\nabla(\mathbf A\cdot\mathbf B)=\mathbf A\times(\nabla\times\mathbf B)+\mathbf B\times(\nabla\times\mathbf A)+(\mathbf B\cdot\nabla)\mathbf A+(\mathbf A\cdot\nabla)\mathbf B$。

(2) $\nabla\times(\mathbf A\times\mathbf B)=(\mathbf B\cdot\nabla)\mathbf A-(\mathbf A\cdot\nabla)\mathbf B+(\nabla\cdot\mathbf B)\mathbf A-(\nabla\cdot\mathbf A)\mathbf B$。

**习题 2** @384

设 $G$ 是 $\mathbb R^3$ 中关于原点的星形区域，$\mathbf F$ 是 $G$ 上的光滑无源场。定义 $\mathbf A(x,y,z)=\int_0^1[t\mathbf F(tx,ty,tz)\times\mathbf r]\,dt$。利用上题 (2) 证明 $\nabla\times\mathbf A=\mathbf F$。

**习题 3** @384

设 $\mathbf A$ 是 $\mathbb R^3$ 上的光滑向量场，$\mathbf B$ 是 $\mathbb R^3$ 上二次连续可微的向量场，满足 $\nabla\times\mathbf B=r^{-1}(\nabla r\times\mathbf A)$，其中 $r=\sqrt{x^2+y^2+z^2}$。证明 $\oint_L\mathbf A\cdot\boldsymbol\tau\,ds=0$，其中 $L$ 是以原点为中心的球面上的封闭光滑简单定向曲线，$\boldsymbol\tau$ 是与其方向一致的单位切向量。

**习题 4** @384

设长度为 $l$ 的平面简单闭曲线 $C$ 由 $F(x,y)=0$ 确定，$F$ 二阶连续可微且 $\nabla F\ne0$。设 $D=\{(x,y):F(x,y)>0\}$ 为 $C$ 所围成的区域。计算 $\iint_D\nabla\cdot(\nabla F/|\nabla F|)\,dx\,dy$。

**习题 5** @384

设 $u(x,y,z)$ 连续，在 $M(x_0,y_0,z_0)$ 处有连续二阶偏导数。记$$F(R)=\frac1{4\pi R^2}\iint_{\partial B_R(M)}u(x,y,z)\,dS,$$其中 $\partial B_R(M)$ 是以 $M$ 为心、$R$ 为半径的球面。证明 $\lim_{R\to0}F(R)=u(M)$。若 $\Delta u(M)\ne0$，求无穷小量 $F(R)-u(M)$ 的主要部分。

**习题 6** @385

设 $u,v$ 在 $\overline\Omega$ 上二阶连续可微，在 $\Omega$ 的边界上 $u=v$。如果 $u$ 是调和函数，证明$$\iiint_\Omega|\nabla u|^2\,dx\,dy\,dz\le\iiint_\Omega|\nabla v|^2\,dx\,dy\,dz.$$

**习题 7** @385

设 $u(x,y)$ 在 $x^2+y^2<1$ 二阶连续可微且 $\Delta u=e^{-(x^2+y^2)}$。证明$$\iint_{x^2+y^2<1}(xu_x+yu_y)\,dx\,dy=\frac{\pi}{2e}.$$

#### 第二组参考题

**习题 1** @385

证明处处满足平均值公式的连续函数一定是调和函数。

**习题 2** @385

设 $u_n(x,y)$ 是定义在圆盘 $B_R$ 上的调和函数序列，都在 $\overline B_R$ 上连续。若 $u_n$ 在边界 $\partial B_R$ 上一致收敛，证明 $u_n$ 在 $B_R$ 上也一致收敛，且极限函数也是调和函数。

**习题 3** @385

设 $u(x,y,z)$ 在区域 $D$ 上二阶连续可微。证明 $\Delta u\ge0$ 在 $D$ 上成立的充分必要条件是，对任意 $B_R(M_0)\subset D$，$$u(M_0)\le\frac1{4\pi R^2}\iint_{\partial B_R(M_0)}u(x,y,z)\,dS.$$

**习题 4** @385

设 $u(x,y,z)$ 是由光滑曲面 $S$ 所包围的有界区域 $\Omega$ 上的调和函数，证明$$ u(x,y,z)=\frac1{4\pi}\iint_S\left[u(\xi,\eta,\zeta)\frac{\cos(\mathbf r,\mathbf n)}{r^2} +\frac1r\frac{\partial u(\xi,\eta,\zeta)}{\partial n}\right]dS, $$其中 $\mathbf r=(\xi-x,\eta-y,\zeta-z)$，$r=|\mathbf r|$。

**习题 5** @385

利用 Poisson 积分公式证明$$\frac{R-r}{R+r}u(x_0,y_0)\le u(x,y)\le\frac{R+r}{R-r}u(x_0,y_0),$$其中 $u$ 是以 $(x_0,y_0)$ 为圆心、$R$ 为半径的开圆盘上的非负调和函数，$r<R$ 为 $(x,y)$ 与 $(x_0,y_0)$ 的距离。

**习题 6** @385

证明全平面上有界的调和函数一定是常数。
