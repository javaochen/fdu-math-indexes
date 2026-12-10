---
chapter: 7
chapter_title: Bayes方法和统计决策理论
section: "7.4"
section_title: Bayes统计决策理论
pages: "305–315"
---

决策实际上是一个过程，可分为两部分：第一部分是把决策问题描述清楚；第二部分是如何作决策使得收益最大（或损失最小）。第二部分是研究的重点，但首先要把第一部分搞清楚，这就需要一些基本概念。

## 7.4.1 统计决策理论的若干基本概念 @305

## 1. 决策问题 @305

### 例 7.4.1 @305

一位投资者有一笔资金要进行投资，有如下几个投资方案可供选择：

$a_1$：购买股票，根据市场情况可净赚 $5000$ 元，但也可能亏损 $10000$ 元；

$a_2$：购买基金，根据市场情况可净赚 $3000$ 元，但也可能亏损 $8000$ 元；

$a_3$：存入银行，不管市场情况如何，总可净赚 $1000$ 元。

他应如何决策？

这位投资者在与金融市场博弈。未来的金融市场也有两种情形：看涨（$\theta_1$）与看跌（$\theta_2$）。根据上述情况，可写出投资者的收益矩阵如表 7.4.1。

表 7.4.1

| 行动 | $a_1$ | $a_2$ | $a_3$ |
| --- | --- | --- | --- |
| $\theta_1$ | 5000 | 3000 | 1000 |
| $\theta_2$ | $-10000$ | $-8000$ | 1000 |

### 注 (决策问题与统计决策问题) @305

投资者将依据收益矩阵决定资金投向何方。这种人与自然（或社会）的博弈问题称为决策问题。在决策问题中，主要寻求人对自然界（或社会）的最优策略。决策问题也不一定要涉及统计方法：如果它满足以下条件，那就必然与统计方法有关，因而就可以称为统计决策问题。这条件是：在作出决策时所依据的事实中，至少有一个部分是受到随机性影响的观察值（或试验数据）。

## 2. 统计决策三要素和贝叶斯统计决策四要素 @306

(1) 样本空间和样本分布族。取值于样本空间 $\mathscr{X}$ 内的随机变量 $X$ 及其分布族是 $\{f(x,\theta),\ \theta\in\Theta\}$，构成统计决策问题的第一个要素，其中 $f(x,\theta)$ 是 $X$ 的概率函数，$\theta$ 是未知参数，$\Theta$ 为参数空间，$\boldsymbol X=(X_1,\cdots,X_n)$ 是总体 $X$ 的简单样本。

(2) 行动空间。决策者或统计工作者对某个统计决策问题可能采取的行动所构成的非空集合，被称为行动空间（action space），记为 $\mathscr{A}$。在估计问题中，$\mathscr{A}$ 由一切估计量 $\delta(x)$ 构成，常取 $\mathscr{A}=\Theta$。在检验问题中 $\mathscr{A}$ 只有两个行动组成，即 $\mathscr{A}=\{a_0,a_1\}$，其中 $a_0$ 表示接受原假设 $H_0$；$a_1$ 表示拒绝 $H_0$，接受 $H_1$。

(3) 损失函数。损失函数（loss function）是定义于 $\Theta\times\mathscr{A}$ 上的非负函数，记为 $L(a,\theta)$。它表示参数为 $\theta\in\Theta$ 时，采取行动 $a\in\mathscr{A}$ 所蒙受的损失。损失函数的类型很多，常用的有“平方损失”、“绝对值损失”和“线性损失”等。

对 Bayes 统计决策问题，除上述三要素外还应增加第四个要素：

(4) 先验分布。定义在参数空间 $\Theta$ 上的先验分布函数 $F^\pi(\theta)$ 或概率函数 $\pi(\theta)$。

统计决策（贝叶斯统计决策）问题就是研究如何根据样本 $x$ 的值，恰当地选取行动 $a$，使得按样本分布（或后验分布）计算的平均损失最小。

## 3. 风险函数和一致最优决策函数 @306

### 定义 7.4.1 @306

定义于样本空间 $\mathscr{X}$ 内而取值于行动空间 $\mathscr{A}$ 内的函数 $\delta=\delta(x)$ 称为决策函数或判决函数（decision rules）。

设 $\delta$ 是采取的决策行动，若参数为 $\theta$，则由此造成的损失是 $L(\delta,\theta)$，这个量与样本 $\boldsymbol X$ 有关，因而是随机的。故采取行动 $\delta$ 的效果用平均损失去度量是相对合理的，这就引入如下风险函数的概念。

### 定义 7.4.2 (风险函数) @306

设 $\delta$ 是一个决策函数，称平均损失
$$
R(\delta,\theta)=E[L(\delta(\boldsymbol X),\theta)]
=\int_{\mathscr{X}}L(\delta(x),\theta)f(x,\theta)\,dx
\tag{7.4.1}
$$
为 $\delta$ 的风险函数（risk function）。

按照 Wald 的统计决策理论，评价一个决策函数的唯一依据就是其风险函数，风险函数越小越好。有了风险函数后可比较不同决策函数的优劣。

### 定义 7.4.3 (一致最优决策函数) @307

记 $R(\delta,\theta)$ 为决策函数 $\delta$ 的风险函数。若存在一个决策函数 $\delta^*$，使得对任一决策函数 $\delta$ 有
$$
R(\delta^*,\theta)\le R(\delta,\theta),\quad\text{一切}\ \theta\in\Theta,
\tag{7.4.2}
$$
则称 $\delta^*$ 为一致最优解或一致最优决策函数。

### 注 7.4.1 @307

若一致最优解（或一致最优决策函数）存在，则毫无疑问应当采用它。但是除了某些例外情形，一致最优解通常不存在，因此必须把标准放宽些，引进一些比一致最优准则更弱的优良性准则。大致有两种途径，一是用某种方法制定优良性的综合指标，以之作为比较的标准，例如 Bayes 准则和 Minimax 准则就属于这一类；另一类制定优良性准则的方法是对决策函数提出合理的要求，缩小所考虑的决策函数的范围，从中找一致最优者，例如无偏性准则、UMVUE 以及同变性都属于这一类。

## 4. Bayes 准则 @307

一致最优的决策函数通常不存在，故有必要把标准放宽些，引进一些条件更弱的优良性准则。下列定义的 Bayes 风险，就是制定一种优良性的综合指标，作为比较决策函数的标准。

### 定义 7.4.4 (Bayes 风险) @307

设 $R(\delta,\theta)$ 为 $\delta$ 的风险函数，$H(\theta)$ 为 $\theta$ 的先验分布（若存在密度，用 $\pi(\theta)$ 表示），则称
$$
R_H(\delta)=E^\theta[R(\delta,\theta)]=\int_\Theta R(\delta,\theta)\,dH(\theta)
\tag{7.4.3}
$$
为 $\delta$ 的 Bayes 风险（Bayes risk）。

由定义可见，Bayes 风险是将风险函数以 $\theta$ 的先验分布 $H(\theta)$ 为权的一种加权平均。使 Bayes 风险达到最小的决策函数称为决策问题的 Bayes 解。

### 定义 7.4.5 (Bayes 解) @307

设 $\delta_1$ 和 $\delta_2$ 为 $\theta$ 的两个决策函数，若 $R_H(\delta_1)\le R_H(\delta_2)$，则称 $\delta_1$ 在 Bayes 风险下优于 $\delta_2$。若存在 $\delta^*$，使得对任一决策函数 $\delta$ 有
$$
R_H(\delta^*)\le R_H(\delta),
\tag{7.4.4}
$$
则称 $\delta^*$ 为所考虑的统计决策问题的 Bayes 解。

## 7.4.2 后验风险最小的原则 @307

## 1. 后验风险 @307

设给定 $\theta$ 时，随机变量 $X\sim f(x\mid\theta)$，$\theta$ 的先验分布是 $H(\theta)$（如有密度，用 $\pi(\theta)$ 记之），$\theta$ 的后验分布函数为 $H(\theta\mid x)$（如有后验密度，以 $\pi(\theta\mid x)$ 记之）。令 $L(\theta,\delta)$ 为损失函数，将其按后验分布 $H(\theta\mid x)$ 求平均，得到后验风险。

### 定义 7.4.6 (后验风险) @308

设 $H(\theta\mid x)$ 为 $\theta$ 的后验分布函数，$L(\delta,\theta)$ 为损失函数，则称
$$
R(\delta\mid x)=E^{\theta\mid x}[L(\delta,\theta)]
=\int_\Theta L(\delta,\theta)\,dH(\theta\mid x)
\tag{7.4.5}
$$
为决策函数 $\delta$ 的后验风险（posterior risk）。

### 定义 @308

若存在决策函数 $\delta^*$，使得对任一决策函数 $\delta$ 有
$$
R(\delta^*\mid x)=\min_\delta R(\delta\mid x),
\tag{7.4.6}
$$
则称 $\delta^*$ 为后验风险最小准则下的最优 Bayes 决策函数。

## 2. 后验风险与 Bayes 风险的关系 @308

由 Bayes 风险 $R_H(\delta)$ 的定义可知，它可写成对后验风险关于 $X$ 的绝对（边缘）分布求平均。

### 命题 (Bayes 风险的双重期望表示) @308

$$
\begin{aligned}
R_H(\delta)&=E^\theta[R(\delta,\theta)]
=\int_\Theta R(\delta,\theta)\,dH(\theta)
=\int_\Theta\left[\int_{\mathscr{X}}L(\delta,\theta)\,dF(x\mid\theta)\right]dH(\theta)\\
&=\int_{\mathscr{X}}\left[\int_\Theta L(\delta,\theta)\,dH(\theta\mid x)\right]dF_m(x)
=\int_{\mathscr{X}}R(\delta\mid x)\,dF_m(x)\\
&=E^X[R(\delta\mid X)],
\end{aligned}
\tag{7.4.7}
$$
其中 $F_m(x)$ 是 $X$ 的边缘分布（如有密度，以 $f_m(x)$ 记之），$E^\theta$ 表示“关于 $\theta$ 的先验分布”求期望，$E^X$ 表示“关于 $X$ 的绝对（边缘）分布”求期望。即 Bayes 风险既可以看成将风险函数关于 $\theta$ 的先验分布求平均，也可以看成是对后验风险关于 $X$ 的绝对（边缘）分布求平均。

## 3. 后验风险最小的原则 @308

后验风险最小准则下的决策函数就是 Bayes 解，Bayes 解的定义由式 (7.4.4) 给出，它是使 Bayes 风险达到最小的决策函数。

### 定理 7.4.1 @308

对任何样本值 $x$，若存在决策函数 $\delta_H(x)$，满足条件
$$
R(\delta_H\mid x)=\inf_{\delta\in\mathscr{D}}R(\delta\mid x),
$$
则 $\delta_H$ 为先验分布 $H(\theta)$ 之下的 Bayes 解。

### 注 7.4.2 @309

当 $\theta$ 的先验分布为广义先验分布时，定理的结果仍然是对的。此时后验风险最小准则下的决策函数，称为广义 Bayes 解。

## 7.4.3 一般损失函数下的 Bayes 估计 @309

常见损失函数有平方损失、加权平方损失、绝对值损失等。下面分别讨论在这几种损失函数下的 Bayes 估计。

## 1. 平方损失下的 Bayes 估计 @309

### 定理 7.4.2 @309

设 $a=a(x)$ 为一决策函数，则在平方损失 $L(a,\theta)=(a-\theta)^2$ 下，$\theta$ 的 Bayes 估计为其后验期望，即
$$
\hat\theta_B(x)=E(\theta\mid x).
\tag{7.4.8}
$$

### 例 7.4.2 @309

设 $X\sim N(\theta,\sigma^2)$，其中 $\sigma^2$ 已知，$\theta$ 的先验分布是 $N(\mu,\tau^2)$，求平方损失下 $\theta$ 的 Bayes 估计。

$\theta$ 的后验分布是 $N(\mu(x),\eta^2)$，其中
$$
\mu(x)=\frac{\sigma^2}{\sigma^2+\tau^2}\mu+\frac{\tau^2}{\sigma^2+\tau^2}x,
\qquad
\eta^2=\frac{\sigma^2\tau^2}{\sigma^2+\tau^2},
$$
由定理 7.4.2 可知，平方损失下 $\theta$ 的 Bayes 估计是
$$
\hat\theta_B(x)=E(\theta\mid x)=\mu(x)
=\frac{\sigma^2}{\sigma^2+\tau^2}\mu+\frac{\tau^2}{\sigma^2+\tau^2}x.
$$

### 例 7.4.3 @309

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 是从 Poisson 分布 $P(\theta)$ 中抽取的简单样本。取 $\theta$ 的先验分布为 $\Gamma(\alpha,\lambda)$，即 $\pi(\theta)=(\lambda^\alpha/\Gamma(\alpha))\theta^{\alpha-1}e^{-\lambda\theta}I_{[\theta>0]}$，其中 $\lambda>0,\ \alpha>0$ 已知，求平方损失下 $\theta$ 的 Bayes 估计。

$\theta$ 的后验分布为 $\Gamma(n\bar x+\alpha,\ n+\lambda)$，故 Bayes 估计
$$
\hat\theta_B(x)=\frac{n\bar x+\alpha}{n+\lambda}
=\frac{n}{n+\lambda}\bar x+\frac{\lambda}{n+\lambda}\cdot\left(\frac{\alpha}{\lambda}\right),
$$
其中 $\bar x$ 为样本均值，$\alpha/\lambda$ 为先验分布的均值。可见 $\theta$ 的 Bayes 估计为样本均值和先验均值的加权平均：当 $n\gg\lambda$ 时，样本均值 $\bar x$ 起主导作用；当 $\lambda\gg n$ 时，先验均值 $\alpha/\lambda$ 起主导作用。

## 2. 加权平方损失下的 Bayes 估计 @310

### 定理 7.4.3 @310

设 $a=a(x)$ 为一决策函数，则在加权平方损失 $L(a,\theta)=w(\theta)(a-\theta)^2$ 下，$\theta$ 的 Bayes 估计为
$$
\hat\theta_B=\frac{E(\theta w(\theta)\mid x)}{E(w(\theta)\mid x)},
\tag{7.4.9}
$$
其中 $w(\theta)$ 为参数空间上的正值实函数。

### 例 7.4.4 @310

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 是从下列指数分布中抽取的简单样本：
$$
f(x\mid\theta)=
\begin{cases}
\theta^{-1}e^{-x/\theta}, & x>0,\\
0, & \text{其他},
\end{cases}
$$
其中 $\theta>0$。设 $\theta$ 的先验分布服从逆 Gamma 分布 $\Gamma^{-1}(\alpha,\lambda)$，即先验密度是
$$
\pi(\theta)=
\begin{cases}
\dfrac{\lambda^\alpha}{\Gamma(\alpha)}\theta^{-(\alpha+1)}e^{-\lambda/\theta}, & \theta>0,\\
0, & \text{其他}.
\end{cases}
$$
求 $\theta$ 在加权平方损失 $L(\delta,\theta)=(\theta-\delta)^2/\theta^2$ 下的 Bayes 估计。

后验分布为
$$
\pi(\theta\mid x)=\frac{(n\bar x+\lambda)^{n+\alpha}}{\Gamma(n+\alpha)}
\theta^{-(n+\alpha+1)}e^{-(n\bar x+\lambda)/\theta}I_{(0,\infty)}(\theta),
$$
由式 (7.4.9) 给出 $\theta$ 的 Bayes 估计
$$
\hat\theta_B=\frac{E(\theta w(\theta)\mid x)}{E(w(\theta)\mid x)}
=\frac{(n+\alpha)/(n\bar x+\lambda)}
{(n+\alpha+1)(n+\alpha)/(n\bar x+\lambda)^2}
=\frac{n\bar x+\lambda}{n+\alpha+1}.
$$

## 3. 绝对值损失下的 Bayes 解 @311

### 定理 7.4.4 @311

设 $\delta=\delta(x)$ 为一决策函数，则在绝对损失 $L(\delta,\theta)=|\delta-\theta|$ 下，$\theta$ 的 Bayes 估计为后验中位数。

### 例 7.4.5 @311

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 是从均匀分布 $U(0,\theta)$ 中抽取的简单样本，$\theta$ 的先验分布是 Pareto 分布，其分布函数和密度函数为
$$
H(\theta)=1-\left(\frac{\theta_0}{\theta}\right)^\alpha,\quad \theta>\theta_0;
\qquad
\pi(\theta)=\frac{\alpha\theta_0^\alpha}{\theta^{\alpha+1}},\quad \theta>\theta_0.
$$
求 $\theta$ 在绝对值损失下的 Bayes 估计。

$X_1,\cdots,X_n$ 的联合密度（即似然函数）为
$$
f(x\mid\theta)=\frac{1}{\theta^n}I_{(0,\theta)}(x_{(n)}),
$$
其中 $x_{(n)}=\max\{x_1,\cdots,x_n\}$，后验密度为
$$
\pi(\theta\mid x)\propto\frac{1}{\theta^{n+\alpha+1}},\quad \theta>\max\{x_{(n)},\theta_0\}.
$$
记 $\theta_1=\max\{x_{(n)},\theta_0\}$，后验分布仍为 Pareto 分布，故上述先验分布是共轭先验分布。在绝对值损失下 Bayes 估计 $\hat\theta_B$ 是后验中位数，由 $1-(\theta_1/\theta)^{\alpha+n}=1/2$ 解得
$$
\hat\theta_B=2^{\frac{1}{\alpha+n}}\cdot\theta_1.
$$
若取平方损失，则 $\theta$ 的 Bayes 估计为后验均值
$$
\hat\theta_{B_1}=\frac{\alpha+n}{\alpha+n-1}\theta_1,
$$
它比经典方法中极大似然估计 $\hat\theta=\max(x_1,\cdots,x_n)$ 大些。

### 注 7.4.3 @312

当后验分布是对称时，后验均值也是后验中位数，二者相同。例如在儿童智商测验的例子中，后验分布仍为正态，后验均值也是后验中位数，故绝对值损失下的 Bayes 解也为 $E(\theta\mid x)=\mu(x)$。

## 7.4.4 假设检验和有限行动（分类）问题 @312

在估计问题中，一般有无穷多个行动可供选择。然而有很多重要的统计问题，只能在有限个行动中选择，最常见的有限行动问题是假设检验问题，这类问题用 Bayes 决策方法是容易解决的。设行动空间有 $r$ 个行动组成，即 $\mathscr{A}=\{a_1,\cdots,a_r\}$，令在参数为 $\theta$、行动为 $a_i$ 下的损失函数是 $L(a_i,\theta),\ i=1,\cdots,r$。按后验风险最小准则，Bayes 决策就是使后验风险 $R(a_i\mid x)=E^{\theta\mid x}[L(a_i,\theta)]$ 达到最小的那个行动。

## 1. 假设检验问题 @312

设有如下的两个假设：
$$
H_0:\theta\in\Theta_0\leftrightarrow H_1:\theta\in\Theta_1,\quad \text{且}\ \Theta_0\cup\Theta_1=\Theta.
$$
决策行动有两个：$a_0$ 和 $a_1$，其中 $a_i$ 表示接受 $H_i$ 的行动，$i=0,1$。决策者要在这两个行动中选择一个。以下就不同的损失函数来考虑。

### 构造 (0-1 损失下的 Bayes 检验) @312

(1) 若为 $0\text{-}1$ 损失，
$$
L(a_i,\theta)=
\begin{cases}
0, & \theta\in\Theta_i,\\
1, & \theta\notin\Theta_i,
\end{cases}
\qquad i=0,1.
$$
其后验风险为
$$
R(a_0\mid x)=\int_\Theta L(a_0,\theta)\pi(\theta\mid x)\,d\theta
=\int_{\Theta_1}\pi(\theta\mid x)\,d\theta=P(\Theta_1\mid x),
$$
类似可求 $R(a_1\mid x)=E^{\theta\mid x}[L(a_1,\theta)]=P(\Theta_0\mid x)$。按后验风险最小准则，若 $R(a_0\mid x)\ge R(a_1\mid x)$，则否定 $H_0$，即接受 $H_1$。等价地，若
$$
P(\Theta_1\mid x)\ge P(\Theta_0\mid x)\ \text{时否定}\ H_0,\ \text{接受}\ H_1.
\tag{7.4.10}
$$
因此 Bayes 决策就是接受具有较大后验概率的假设，这与 Bayes 统计推断中的结论是一致的。

### 构造 (0-$k_i$ 损失下的 Bayes 检验) @313

(2) 若为 $0\text{-}k_i$ 损失，
$$
L(a_i,\theta)=
\begin{cases}
0, & \theta\in\Theta_i,\\
k_i, & \theta\notin\Theta_i,
\end{cases}
\qquad i=0,1.
$$
此时后验风险分别为
$$
R(a_0\mid x)=E^{\theta\mid x}[L(a_0,\theta)]=k_0P(\Theta_1\mid x),
\qquad
R(a_1\mid x)=E^{\theta\mid x}[L(a_1,\theta)]=k_1P(\Theta_0\mid x).
$$
按后验风险最小准则，若
$$
R(a_0\mid x)>R(a_1\mid x)
\tag{7.4.11}
$$
则否定 $H_0$；若不等式反向，则接受 $H_0$。式 (7.4.11) 的等价形式为 $k_0P(\Theta_1\mid x)>k_1P(\Theta_0\mid x)$，即当
$$
\frac{k_0}{k_1}>\frac{P(\Theta_0\mid x)}{P(\Theta_1\mid x)}
$$
时否定 $H_0$。由于 $\Theta_0\cup\Theta_1=\Theta$，故有 $P(\Theta_0\mid x)=1-P(\Theta_1\mid x)$，所以上式可改写为
$$
P(\Theta_1\mid x)>\frac{k_1}{k_0+k_1}\ \text{时否定}\ H_0,\ \text{否则接受}\ H_0.
\tag{7.4.12}
$$

### 例 7.4.6 (续儿童智力测验问题) @313

考虑对一个儿童作智力测验的情形。设测验结果 $X\sim N(\theta,100)$，其中 $\theta$ 为这个孩子测验中的智商 IQ 真值，$\theta$ 的先验分布为 $N(100,225)$。该儿童测验得分 $x=115$。取损失函数为 $0\text{-}1$ 损失，求下列检验问题：
$$
H_0:\theta\le105\leftrightarrow H_1:\theta>105.
$$

后验分布 $\pi(\theta\mid x=115)$ 是 $N(110.38,8.32^2)$，查标准正态分布表得
$$
P(\Theta_0\mid x=115)=P(\theta\le105\mid x=115)=\Phi(-5.38/8.32)=0.2578,
$$
$$
P(\Theta_1\mid x=115)=1-P(\Theta_0\mid x=115)=0.7422.
$$
由于 $P(\Theta_1\mid x=115)>P(\Theta_0\mid x=115)$，故由检验准则 (7.4.10) 可知，否定 $H_0$。

## 2. 多行动（分类）问题 @314

### 注 (多行动与分类问题) @314

很多决策问题可能采取的行动多于两个。例如在假设检验问题中常常存在两者皆可的区域，即除 $\theta\in\Theta_0$ 及 $\theta\in\Theta_1$ 分别采取行动 $a_0$ 和 $a_1$ 之外，还存在第三个行动 $a_2$，它表示当 $\theta\in\Theta_2$ 时采取两者皆可的行动。例如要求检验两种药物的治愈率，合理的方法是检验下列三个假设：
$$
H_0:\theta_1-\theta_2<-\varepsilon,\quad
H_1:\theta_1-\theta_2>\varepsilon,\quad
H_2:|\theta_1-\theta_2|\le\varepsilon,
$$
其中 $\varepsilon>0$ 的选择使得当 $|\theta_1-\theta_2|\le\varepsilon$ 时两种药物被认为等效。

即使在经典的假设检验中，也有三个行动可供选择：$a_0$ 表示接受 $H_0$，$a_1$ 表示拒绝 $H_0$、接受 $H_1$，而 $a_2$ 表示接受 $H_0$ 或 $H_1$ 都无足够的证据。经典方法是通过犯错误概率来作选择，而 Bayes 统计决策方法采用后验风险最小的原则，即以后验风险达到最小的决策行动作为最优决策行动。

常见的有限行动问题的另一个类型是分类问题：获得观测值后，将未知参数分到几个可能的区域中去。这与前面的多行动检验类似，采用的准则仍是后验风险最小的原则。

### 例 7.4.7 (续例 7.4.6) @314

在例 7.4.6 儿童作智力测验的例子中，对那个孩子的智商作出如下三个假设：
$$
H_1:\theta<90,\qquad H_2:90\le\theta\le110,\qquad H_3:\theta>110.
\tag{7.4.13}
$$
又设有三个行动 $a_1,a_2,a_3$，其中 $a_i$ 表示接受 $H_i,\ i=1,2,3$。选择下列损失函数是合适的：
$$
L(a_1,\theta)=
\begin{cases}
0, & \theta<90,\\
\theta-90, & 90\le\theta\le110,\\
2(\theta-90), & \theta>110,
\end{cases}
$$
$$
L(a_2,\theta)=
\begin{cases}
90-\theta, & \theta<90,\\
0, & 90\le\theta\le110,\\
\theta-110, & \theta>110,
\end{cases}
$$
$$
L(a_3,\theta)=
\begin{cases}
2(110-\theta), & \theta<90,\\
110-\theta, & 90\le\theta\le110,\\
0, & \theta>110.
\end{cases}
$$
已知后验分布 $\pi(\theta\mid x)$ 是 $N(110.38,8.32^2)$，求多重检验问题 (7.4.13)。

计算 $a_i,\ i=1,2,3$ 的后验风险，得 $R(a_1\mid x)=34.23$，$R(a_2\mid x)=3.55$，$R(a_3\mid x)=3.27$。按后验风险最小准则，采取行动 $a_3$，即接受 $H_3$，认为该儿童智商属于 $\theta\ge110$。

## *7.4.5 统计决策中的区间估计问题 @315

本节原书标星号，属选读内容。

区间估计问题也可以用统计决策的方法去考虑。为简单计，设 $C(x)=(d_1(x),d_2(x))$ 为 $\theta$ 的一个区间估计。

### 构造 (区间估计的损失函数) @315

损失函数的一种取法为
$$
L(C(x),\theta)=m_1[d_2(x)-d_1(x)]+m_2[1-I_{C(x)}(\theta)],
$$
其中 $m_1>0,\ m_2>0$ 为给定常数。第一部分表示区间长度引起的损失，第二部分表示当 $\theta$ 不属于 $C(x)$ 引起的损失。按后验风险最小的原则，应使
$$
R(C(x)\mid x)=E^{\theta\mid x}[L(C(x),\theta)]
=m_1[d_2(x)-d_1(x)]+m_2P_{\theta\mid x}(\theta\notin C(x))
$$
越小越好。但要找出最优解并非易事，优化问题能够得以解决的不多。
