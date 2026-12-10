---
chapter: 7
chapter_title: Bayes方法和统计决策理论
section: "7.5"
section_title: Minimax准则
pages: "316–319"
---

## 7.5.1 引言及定义 @316

一致最优的决策函数通常不存在，因此必须把标准放宽些，引进一些比一致最优准则更弱的优良性准则。途径之一是用某种方法制定优良性的综合指标，以之作为比较的标准，Bayes 准则属于这一类。和 Bayes 风险 $R_H(\delta)$ 一样，最大风险 $M(\delta)$ 也是一种优良性的综合指标，用它作为比较决策函数的标准，称为 Minimax 准则。因此 Minimax 准则从综合指标考虑是另一种优良性准则。

设 $\delta$ 为一决策函数，$R(\delta,\theta)$ 为其风险函数，令
$$
M(\delta)=\sup_{\theta\in\Theta}R(\delta,\theta).
$$
$M(\delta)$ 表示采用决策函数 $\delta$ 时所遭受的最大风险。如果在某项应用中，使这个最大风险尽可能小是很重要的，就可以制定如下准则，通常称为 Minimax 准则或极小极大准则。

### 定义 7.5.1 (Minimax 解) @316

设 $\delta_1$ 和 $\delta_2$ 为同一个统计决策问题的两个决策函数，若 $M(\delta_1)<M(\delta_2)$，则称决策函数 $\delta_1$ 优于 $\delta_2$。如果存在某个决策函数 $\delta^*$，对任何决策函数 $\delta$ 都有
$$
M(\delta^*)\le M(\delta),
$$
则称 $\delta^*$ 为该统计决策问题的 Minimax 解，也称 $\delta^*$ 为 Minimax 决策函数。当统计决策问题为估计或检验时，也称 $\delta^*$ 为 Minimax 估计或 Minimax 检验。

### 注 7.5.1 @316

以最大风险的大小作为评判决策函数的标准，是考虑最不利的情形，使最不利情形尽可能地好，因此 Minimax 准则是一种偏保守的准则。常有如图 7.5.1 的情形发生：其中 $M(\delta_1)<M(\delta_2)$，故按 Minimax 准则而言 $\delta_1$ 优于 $\delta_2$；但是仔细观看二者的风险函数，发现对大多数 $\theta$ 而言 $\delta_2$ 优于 $\delta_1$，仅当 $a<\theta<b$ 时 $\delta_1$ 优于 $\delta_2$。如果没有足够的先验信息说明 $\theta$ 处在 $a,b$ 之间，就很难说 $\delta_1$ 优于 $\delta_2$ 了。因此 Bayes 学派认为，只是在人们对 $\theta$ 的先验分布没很好把握的时候，作为一种替代，才使用 Minimax 解；只要对先验分布有一定把握，则宁肯采用 Bayes 准则。

## 7.5.2 Minimax 解的求法 @317

求 Minimax 解通常比较困难。下列两个定理与其说是求 Minimax 解的方法，不如说是验证某一特定的解为 Minimax 解的方法。

### 定理 7.5.1 @317

设 $\delta^*$ 为先验分布 $H(\theta)$ 之下的 Bayes 解，且 $\delta^*$ 的风险函数为常数 $c$，即对任何 $\theta\in\Theta$ 有 $R(\delta^*,\theta)=c$，则 $\delta^*$ 为一个 Minimax 解。

### 例 7.5.1 @317

设 $X\sim b(n,\theta)$，$\theta$ 的先验分布是 $\mathrm{Be}(a,b)$，损失函数为 $L(d,\theta)=(\theta-d)^2$，求 $\theta$ 的 Minimax 估计。当 $a=b=\sqrt n/2$ 时，$\theta$ 的 Minimax 估计为
$$
\delta_{\sqrt n/2,\sqrt n/2}(x)=\frac{x+\sqrt n/2}{n+\sqrt n}.
$$

### 注 (Minimax 估计与传统估计的比较) @318

二项分布 $b(n,\theta)$ 中参数 $\theta$ 的传统估计 $\delta_2=\bar X$ 的风险函数为 $R(\delta_2,\theta)=\theta(1-\theta)/n$。Minimax 估计 $\delta_1=\delta_{\sqrt n/2,\sqrt n/2}(x)$ 与 $\delta_2$ 的风险函数图形与图 7.5.1 类似，所不同的是 $\delta_1$ 的风险函数是一条严格的水平直线。因此，尽管 $M(\delta_1)<M(\delta_2)$，但对大多数 $\theta$ 而言 $\delta_2$ 优于 $\delta_1$，仅当 $a<\theta<b$ 时 $\delta_1$ 优于 $\delta_2$，其中 $a,b$ 为两条风险曲线的交点。因此，除非有某种特殊的原因，人们宁可用 $\delta_2$ 而不用 $\delta_1$。

### 定理 7.5.2 @318

设 $\delta_k$ 为一个统计决策问题在先验分布 $H_k$ 之下的 Bayes 解，假定 $\delta_k$ 的 Bayes 风险为 $r_k$，$k=1,2,\cdots$，且有
$$
\lim_{k\to\infty}r_k=r<\infty. \tag{7.5.2}
$$
又设 $\delta^*$ 为同一问题的一个决策函数，满足条件
$$
M(\delta^*)\le r, \tag{7.5.3}
$$
则 $\delta^*$ 为此统计决策问题的 Minimax 解。

### 例 7.5.2 @318

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 是从正态总体 $N(\theta,1)$ 中抽取的简单样本，取损失函数为 $L(d,\theta)=(d-\theta)^2$，求 $\theta$ 的 Minimax 估计。$\theta$ 的 Minimax 估计为 $\delta^*=\bar X$。
