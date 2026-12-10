---
chapter: 4
chapter_title: 区间估计
section: "4.4"
section_title: Fisher的信仰推断法
pages: "148–154"
---

本节原书标星号，属选读内容。

## 4.4.1 引言 @148

前几节讨论了构造 Neyman 置信区间的方法，其好处在于理论上基于柯尔莫哥洛夫公理体系下的概率论，实用上允许给出频率的解释。差不多在 Neyman 发表其置信区间理论的同时，R. A. Fisher 提出了一种求区间估计的方法，该方法原则上可用于任何统计推断问题，代表了对待统计推断问题的一种根本不同的观点，这就是 Fisher 的信仰推断法。

Fisher 认为，在有了样本 $\boldsymbol x$ 后就有了参数 $\theta$ 的一个分布，这个分布表示由于样本所提供的信息，$\theta$ 落在各个范围内的"可信程度"。设 $X_1,\cdots,X_n$ 为从 $N(\theta,1)$ 中抽取的简单随机样本，要求 $\theta$ 的区间估计；抽样前对 $\theta$ 一无所知，对事件"$-1\leqslant\theta\leqslant1$"和"$150\leqslant\theta\leqslant152$"发生的可能性谁大谁小无法断言；但抽取样本后，由于样本中包含 $\theta$ 的信息，对上述两事件发生的可能性就有了某种估计，即赋予不同的"信任程度"，或称之为"信仰（信任）概率"（fiducial probability）。例如样本算出 $\bar X=0$ 而 $n$ 较大时，会认为"$-1\leqslant\theta\leqslant1$"发生的可能性比"$150\leqslant\theta\leqslant152$"大得多。如能对这种信仰分布（概率）作数量上的刻画，就可利用它作出 $\theta$ 的区间估计，这种区间估计称为信仰区间，信仰区间的可靠程度称为信仰系数。

## 4.4.2 信仰区间的求法 @148

### 例 4.4.1 @148

设样本 $\boldsymbol X=(X_1,\cdots,X_n)$ 为自 $N(\theta,1)$ 中抽取的简单随机样本，其中 $-\infty<\theta<+\infty$，求 $\theta$ 的信仰区间。

由于 $\bar X$ 是 $\theta$ 的充分统计量，可基于 $\bar X$ 考虑该问题。因 $\bar X\sim N(\theta,1/n)$，若记随机误差 $e\sim N(0,1)$，则等价地有
$$
\bar X=\theta+\frac{1}{\sqrt n}e, \tag{4.4.1}
$$
移项得
$$
\theta=\bar X-\frac{1}{\sqrt n}e. \tag{4.4.2}
$$
从通常概率的观点看，(4.4.1) 到 (4.4.2) 只是写法不同，无实质新内容；但 Fisher 赋予 (4.4.2) 全新的解释：有了样本 $\boldsymbol X$ 并算得 $\bar X$（把 $\bar X$ 看成已知数）后，把 $\theta$ 看成随机变量，式 (4.4.2) 给出了 $\theta$ 的分布 $\theta\sim N(\bar X,1/n)$，Fisher 称之为 $\theta$ 的信仰分布。

记 $\tilde P$ 表示信仰概率，$P$ 为通常意义下的概率。利用信仰分布 (4.4.2)，对任意 $a<b$，事件 $\{a\leqslant\theta\leqslant b\}$ 的信仰概率为
$$
\tilde P(a\leqslant\theta\leqslant b)=\int_a^b\frac{\sqrt n}{\sqrt{2\pi}}e^{-\frac{n(y-\bar x)^2}{2}}dy. \tag{4.4.3}
$$
由 (4.4.2) 知 $\sqrt n(\theta-\bar X)=-e\sim N(0,1)$，故令 $\tilde P\left(|\sqrt n(\theta-\bar X)|\leqslant c\right)=P(|e|\leqslant c)=1-\alpha$，得 $c=u_{\alpha/2}$，等价地
$$
\tilde P\left(\bar X-\frac{u_{\alpha/2}}{\sqrt n}\leqslant\theta\leqslant\bar X+\frac{u_{\alpha/2}}{\sqrt n}\right)=1-\alpha.
$$

### 定义 (信仰系数与信仰区间) @149

在信仰分布下，若 $\tilde P(\hat\theta_1\leqslant\theta\leqslant\hat\theta_2)=1-\alpha$，则 $1-\alpha$ 称为信仰系数（fiducial coefficient），$[\hat\theta_1,\hat\theta_2]$ 称为 $\theta$ 的信仰系数为 $1-\alpha$ 的信仰区间（fiducial interval）。

本例中 $\theta$ 的信仰系数为 $1-\alpha$ 的信仰区间为
$$
\left[\bar X-\frac{u_{\alpha/2}}{\sqrt n},\ \bar X+\frac{u_{\alpha/2}}{\sqrt n}\right],
$$
这与 4.2 节中求得的 $\theta$ 的置信系数为 $1-\alpha$ 的置信区间相同，因此两种方法在本例得到同一种结果，但解释根本不同。有时信仰系数为 $1-\alpha$ 的区间估计并不是置信系数为 $1-\alpha$ 的区间估计，如本节最后介绍的 Behrens-Fisher 问题所示。

### 例 4.4.2 @150

设样本 $\boldsymbol X=(X_1,\cdots,X_n)$ 为自正态分布总体 $N(\theta,\sigma^2)$ 中抽取的简单随机样本，其中 $-\infty<\theta<+\infty$，$\sigma^2>0$，求 $\theta$ 和 $\sigma^2$ 的信仰区间。

记 $Q^2=(n-1)S^2=\sum\limits_{i=1}^n(X_i-\bar X)^2$ 为样本离差平方和：
$$
Q^2=(n-1)S^2=\sum_{i=1}^n(X_i-\bar X)^2. \tag{4.4.4}
$$
由于 $(\bar X,Q^2)$ 是 $(\theta,\sigma^2)$ 的充分统计量，可基于 $(\bar X,Q^2)$ 考虑该问题。等价地有
$$
\begin{cases}
\bar X=\theta+\dfrac{\sigma}{\sqrt n}\cdot e_1,\\[2mm]
Q^2=\sigma^2\cdot e_2,
\end{cases} \tag{4.4.5}
$$
其中 $e_1\sim N(0,1)$，$e_2\sim\chi_{n-1}^2$ 且相互独立。将第二式中 $\sigma=\sqrt{Q^2/e_2}$ 代入第一式并移项，得 $(\theta,\sigma^2)$ 的信仰分布
$$
\begin{cases}
\theta=\bar X-\dfrac{1}{\sqrt n}\dfrac{Q}{\sqrt{e_2}}\cdot e_1,\\[2mm]
\sigma^2=\dfrac{Q^2}{e_2}.
\end{cases} \tag{4.4.6}
$$
由 (4.4.6) 知 $(\theta,\sigma^2)$ 的联合信仰密度为
$$
p(\theta,\tau)=c\cdot\exp\left\{-\frac{n(\theta-\bar X)^2+Q^2}{2\tau}\right\}\cdot(\tau)^{-\frac{n+2}{2}},\qquad -\infty<\theta<+\infty,\ \tau>0, \tag{4.4.7}
$$
其中 $\tau=\sigma^2$。将 $Q=\sqrt{n-1}S$ 代入 (4.4.6) 第一式得
$$
\frac{\sqrt n(\theta-\bar X)}{S}=-\frac{e_1}{\sqrt{e_2/(n-1)}}\sim t_{n-1},
$$
即 $\theta$ 的边缘信仰分布为自由度 $n-1$ 的 $t$ 分布。由此得 $\theta$ 的信仰系数为 $1-\alpha$ 的信仰区间
$$
\left[\bar X-\frac{S}{\sqrt n}t_{n-1}(\alpha/2),\ \bar X+\frac{S}{\sqrt n}t_{n-1}(\alpha/2)\right].
$$
由 (4.4.6) 第二式得 $\sigma^2/Q^2=1/e_2$，$e_2\sim\chi_{n-1}^2$，即 $\sigma^2$ 的边缘信仰分布是一个逆 $\chi^2$ 分布，由此得 $\sigma^2$ 的信仰系数为 $1-\alpha$ 的信仰区间
$$
\left[\frac{Q^2}{\chi_{n-1}^2(\alpha/2)},\ \frac{Q^2}{\chi_{n-1}^2(1-\alpha/2)}\right].
$$
这两个信仰区间与 4.2 节中求得的 $\theta$、$\sigma^2$ 的置信系数为 $1-\alpha$ 的置信区间完全相同的。

在以上例子中，信仰分布的求得基本上是形式上的转换，由其确定的信仰区间与 Neyman 理论所确定的置信区间完全一样，因此在 Fisher 方法发表的初期，人们认为它与 Neyman 方法是同一件事的两种不同说法。然而往后的发展使人们看清二者是不同的，具体结果也不同，这一点可从 Behrens-Fisher 问题中看出来。

在 Neyman 的理论中，$\theta$ 是未知但非随机的常数，说不上有什么分布，该理论不需要在传统概率论之外引进新概念；而 Fisher 的信仰推断理论虽然也要借用传统概率的结果，但有两个根本问题要解决：

(1) 信仰分布究竟是什么。基于频率解释的概率论中，概率有可诉诸实验进行验证的频率解释；在 Fisher 的理论中，信仰分布为人们对 $\theta$ 取各种值的信任程度的刻画，但这种信任程度因人而异，且无法诉诸实验去验证。

(2) 怎样确定信仰分布，即要制订一些合理的规则，使用这些规则可以在已知样本具体值及样本分布时唯一地定出参数的信仰分布。

这个问题至今未解决。Fisher 在充分统计量存在时指出了如何确定信仰分布，如前面讨论过的两个例子；但充分统计量不是经常存在的，即使在充分统计量存在的情形下，Fisher 也没有指出一种足以唯一确定信仰分布的普遍方法。因此 Fisher 的思想在统计学界引起相当大的兴趣和争论：Neyman 对此持完全否定的态度；有人承认这理论不完善，但不妨探索这些问题可否解决；另一种持实用观点的人认为，不管其基础如何，Fisher 的方法在某些问题中提供了可用的解法，在这种情况下不必因其基础问题未解决而拒绝使用。还要说明的是，Fisher 在提出信仰分布的概念时就特别将它和 Bayes 统计中的后验分布划清了界限，认为前者不需对参数作任何先验的假定。

## 4.4.3 用 Fisher 方法解 Behrens-Fisher 问题 @152

4.2 节已提到，Behrens-Fisher 问题是这样一个问题：设 $\boldsymbol X=(X_1,\cdots,X_m)$ 是从正态总体 $N(\mu_1,\sigma_1^2)$ 中抽取的简单随机样本，$\boldsymbol Y=(Y_1,\cdots,Y_n)$ 是从正态总体 $N(\mu_2,\sigma_2^2)$ 中抽取的简单随机样本，其中 $\sigma_1^2,\sigma_2^2>0$ 为未知参数，且两样本独立，要求 $\theta=\mu_2-\mu_1$ 的精确区间估计。该问题由 Behrens 于 1929 年提出，Fisher 用他提出的信仰推断法给出了一个解法，故称 Behrens-Fisher 问题。

这个问题有重要的实际意义：当 $\sigma_1^2=\sigma_2^2$ 但未知时，区间估计问题已在 4.2 节解决；许多情况下总体方差相等的假定未必成立。在 Neyman 理论范围内提出的一些解法其置信系数只是近似而非精确地等于指定的 $1-\alpha$。1943 年 Scheffé 提出过一种在上述意义下精确的解法，但其解依赖样本排列的次序，而样本次序应与问题的解无关；Welch 在 1938 年给出的近似解法较简单，且与 Scheffé 的精确解法相差不大，实用中通常使用 Welch 的近似解法（见 4.2 节）。

下面叙述 Fisher 基于信仰分布的解法。令 $\bar X,\bar Y,S_1^2,S_2^2$ 分别为两样本的样本均值和样本方差，记 $Q_1^2=(m-1)S_1^2$，$Q_2^2=(n-1)S_2^2$。由于
$$
\bar X\sim N(\mu_1,\sigma_1^2/m),\quad \bar Y\sim N(\mu_2,\sigma_2^2/n),\quad Q_1^2/\sigma_1^2\sim\chi_{m-1}^2,\quad Q_2^2/\sigma_2^2\sim\chi_{n-1}^2,
$$
若记随机误差 $e_i\sim N(0,1)$，$i=1,2$，$\xi_1\sim\chi_{m-1}^2$，$\xi_2\sim\chi_{n-1}^2$，且 $e_1,e_2,\xi_1,\xi_2$ 相互独立，则等价地有
$$
\begin{cases}
\bar X=\mu_1+\dfrac{\sigma_1}{\sqrt m}\cdot e_1,\\[2mm]
Q_1^2=\sigma_1^2\cdot\xi_1,\\[2mm]
\bar Y=\mu_2+\dfrac{\sigma_2}{\sqrt n}\cdot e_2,\\[2mm]
Q_2^2=\sigma_2^2\cdot\xi_2.
\end{cases} \tag{4.4.8}
$$
由第 2、4 两式解出 $\sigma_1=Q_1/\sqrt{\xi_1}$、$\sigma_2=Q_2/\sqrt{\xi_2}$，代入第 1、3 两式并移项，得 $(\mu_1,\sigma_1^2,\mu_2,\sigma_2^2)$ 的信仰分布
$$
\begin{cases}
\mu_1=\bar X-\dfrac{Q_1}{\sqrt m}\cdot\dfrac{e_1}{\sqrt{\xi_1}},\\[2mm]
\sigma_1^2=Q_1^2/\xi_1,\\[2mm]
\mu_2=\bar Y-\dfrac{Q_2}{\sqrt n}\cdot\dfrac{e_2}{\sqrt{\xi_2}},\\[2mm]
\sigma_2^2=Q_2^2/\xi_2.
\end{cases} \tag{4.4.9}
$$
将 $Q_1=\sqrt{m-1}S_1$、$Q_2=\sqrt{n-1}S_2$ 代入第 1、3 两式，整理得
$$
\begin{cases}
\mu_1=\bar X-\dfrac{S_1}{\sqrt m}t_1=\bar X-S_1^*t_1,\\[2mm]
\mu_2=\bar Y-\dfrac{S_2}{\sqrt n}t_2=\bar Y-S_2^*t_2,
\end{cases} \tag{4.4.10}
$$
其中 $t_1=\dfrac{e_1}{\sqrt{\xi_1/(m-1)}}\sim t_{m-1}$，$t_2=\dfrac{e_2}{\sqrt{\xi_2/(n-1)}}\sim t_{n-1}$，$S_1^*=S_1/\sqrt m$，$S_2^*=S_2/\sqrt n$。记 $Z=\bar Y-\bar X$，$\theta=\mu_2-\mu_1$，将两式相减得
$$
Z-\theta=S_2^*t_2-S_1^*t_1,\qquad \theta=Z-\left(S_2^*t_2-S_1^*t_1\right). \tag{4.4.11}
$$
### 推论 (Behrens-Fisher 问题中 $\theta$ 的信仰分布) @153

一旦有了样本，算出 $Z=z$ 和 $S_i^*=s_i^*$，$i=1,2$，式 (4.4.11) 就表示了 $\theta$ 的信仰分布。其右端是两个相互独立的 $t$ 变量的线性组合，可改写成
$$
S_2^*t_2-S_1^*t_1=\gamma\left(t_2\cos\varphi-t_1\sin\varphi\right),
$$
其中 $\gamma=\sqrt{S_1^{*2}+S_2^{*2}}$，$\cos\varphi=S_2^*/\gamma$，$0<\varphi<\pi/2$。记 $W=t_2\cos\varphi-t_1\sin\varphi$，则 $W$ 的分布关于原点对称，其分布函数只依赖于 $m,n$ 和 $\varphi$，记为 $F_{m,n,\varphi}$。

### 推论 (Behrens-Fisher 问题的信仰区间) @154

在上述记号下，$\theta=\mu_2-\mu_1$ 的信仰分布由式 (4.4.11) 给出，其信仰系数为 $1-\alpha$ 的信仰区间为
$$
\left[Z-\gamma\,y_{m,n,\varphi,\alpha},\ Z+\gamma\,y_{m,n,\varphi,\alpha}\right], \tag{4.4.12}
$$
其中
$$
\gamma=\sqrt{S_1^{*2}+S_2^{*2}},\qquad
\cos\varphi=\frac{S_2^*}{\gamma},\qquad 0<\varphi<\frac{\pi}{2},\qquad
S_1^*=\frac{S_1}{\sqrt m},\quad S_2^*=\frac{S_2}{\sqrt n},
$$
$Z=\bar Y-\bar X$，$y_{m,n,\varphi,\alpha}$ 由 $F_{m,n,\varphi}(y)-F_{m,n,\varphi}(-y)=1-\alpha$ 确定，$F_{m,n,\varphi}$ 为 $W=t_2\cos\varphi-t_1\sin\varphi$ 的分布函数；即
$$
\tilde P\left(Z-\gamma y_{m,n,\varphi,\alpha}<\theta<Z+\gamma y_{m,n,\varphi,\alpha}\right)=1-\alpha.
$$
有了样本并给定 $\alpha$ 后，$Z,\gamma,y_{m,n,\varphi,\alpha}$ 都可定出，Fisher 和 Yates 曾给出 $y_{m,n,\varphi,\alpha}$ 的表。

### 注 (信仰推断法与 Neyman 方法的差异) @154

Neyman 通过计算证明：若把式 (4.4.12) 视为置信区间，其置信系数（而非信仰系数）并非 $1-\alpha$。区间 (4.4.12) 包含被估计的 $\theta=\mu_2-\mu_1$ 的概率依赖于比值 $\rho=\sigma_1/\sigma_2$：就 $m=12$、$n=6$、$\alpha=0.05$ 的情况，算出 $\rho=0.1,1.0,10$ 时该概率分别为 $0.966,0.960,0.934$，而不是名义上的 $0.95$。这说明本问题中"置信系数"和"信仰系数"不是"形异实同"的东西，Fisher 的方法与 Neyman 的方法不是一回事；但 Neyman 算出的置信系数之值与 Fisher 信仰系数 $0.95$ 相去不远，因此人们觉得 Fisher 提供的解可以放心使用。

Fisher 将信仰推断方法用于解决著名的 Behrens-Fisher 问题之后，信仰推断方法受到很大关注，说明它是解决区间估计问题的一个有效方法；且信仰推断方法直观，容易被实际工作者接受。但随着研究深入，人们发现了信仰推断方法的一些内在问题：信仰推断有两个根本问题未得到解决，还算不上是一个完善的统计推断的理论和方法。
