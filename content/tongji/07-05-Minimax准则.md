---
chapter: 7
chapter_title: Bayes方法和统计决策理论
section: "7.5"
section_title: Minimax准则
pages: "316–318"
---

## 7.5.1 引言及定义 @316

一致最优的决策函数通常不存在，因此需要引入比一致最优要求更弱的优良性准则。Bayes 准则以 Bayes 风险作为综合指标；本节以最大风险作为比较决策函数的标准，称为 **Minimax 准则**（极小极大准则）。

设 $\delta$ 为一个决策函数，$R(\delta,\theta)$ 为其风险函数，定义最大风险
$$
M(\delta)=\sup_{\theta\in\Theta}R(\delta,\theta).
$$
最大风险表示采用决策函数 $\delta$ 时可能遭受的最大风险。

### 定义 7.5.1 @316

设 $\delta_1$ 和 $\delta_2$ 是同一统计决策问题的两个决策函数。若 $M(\delta_1)<M(\delta_2)$，称 $\delta_1$ 优于 $\delta_2$。若存在 $\delta^*$，使对任一决策函数 $\delta$ 都有
$$
M(\delta^*)\le M(\delta),
$$
则称 $\delta^*$ 为该决策问题的 **Minimax 解**，也称 Minimax 决策函数。估计问题和检验问题中也分别称 Minimax 估计和 Minimax 检验。

以最大风险为比较标准体现了对最不利情形的考虑。它是一种较保守的准则：即使一个决策函数的最大风险较小，也不表示它对大多数参数值都更好。

## 7.5.2 Minimax 解的求法 @317

直接求 Minimax 解往往困难。下面两个定理给出验证一个候选决策函数为 Minimax 解的办法。

### 定理 7.5.1 @317

设 $\delta^*$ 是某先验分布 $H(\theta)$ 下的 Bayes 解，且其风险函数为常数 $c$，即对任一 $\theta\in\Theta$，
$$
R(\delta^*,\theta)=c,
$$
则 $\delta^*$ 是 Minimax 解。

**证明.** 若存在决策函数 $\delta$ 使 $\sup_{\theta\in\Theta}R(\delta,\theta)<c$，则对所有 $\theta$ 都有 $R(\delta,\theta)<c$。对先验分布 $H$ 积分，得到
$$
R_H(\delta)=\int_\Theta R(\delta,\theta)\,dH(\theta)
<c=\int_\Theta R(\delta^*,\theta)\,dH(\theta)=R_H(\delta^*),
$$
这与 $\delta^*$ 是 $H$ 下的 Bayes 解矛盾。故不存在最大风险小于 $c$ 的决策函数，$\delta^*$ 为 Minimax 解。$\square$

### 例 7.5.1 (二项分布参数的 Minimax 估计) @317

设 $X\sim b(n,\theta)$，先验分布为 $\mathrm{Be}(a,b)$，损失函数为平方损失 $L(d,\theta)=(d-\theta)^2$。后验分布为 $\mathrm{Be}(x+a,n-x+b)$，Bayes 估计为
$$
\delta_{a,b}(x)=\frac{x+a}{n+a+b}.
$$
其风险函数可以写成
$$
R(\delta_{a,b},\theta)
=\frac{n\theta(1-\theta)}{(n+a+b)^2}
+\left(\frac{a-(a+b)\theta}{n+a+b}\right)^2.
$$
取 $a=b=\sqrt n/2$，可得风险不依赖于 $\theta$，且
$$
R\!\left(\delta_{\sqrt n/2,\sqrt n/2},\theta\right)
=\frac{n}{4(n+\sqrt n)^2}.
$$
由定理 7.5.1，Minimax 估计为
$$
\delta_{\sqrt n/2,\sqrt n/2}(x)
=\frac{x+\sqrt n/2}{n+\sqrt n}.
$$
传统估计 $\bar X=X/n$ 的风险为 $\theta(1-\theta)/n$。Minimax 估计控制最大风险，但除非有关于 $\theta$ 的先验信息，否则不能据此认为它对大多数 $\theta$ 都优于 $\bar X$。

### 定理 7.5.2 @318

设 $\delta_k$ 是同一统计决策问题在先验分布 $H_k$ 下的 Bayes 解，其 Bayes 风险为 $r_k$，且
$$
\lim_{k\to\infty}r_k=r<\infty.
$$
若另有决策函数 $\delta^*$ 满足
$$
M(\delta^*)\le r,
$$
则 $\delta^*$ 是 Minimax 解。

**证明.** 若存在 $\delta$ 使 $M(\delta)<M(\delta^*)\le r$，则当 $k$ 充分大时 $M(\delta)<r_k$。因此
$$
R_{H_k}(\delta)
=\int_\Theta R(\delta,\theta)\,dH_k(\theta)
\le M(\delta)
<r_k
=R_{H_k}(\delta_k),
$$
与 $\delta_k$ 是 $H_k$ 下的 Bayes 解矛盾。因此 $\delta^*$ 为 Minimax 解。$\square$

### 例 7.5.2 @318

设 $X_1,\ldots,X_n$ 是来自正态总体 $N(\theta,1)$ 的简单样本，损失函数为平方损失。考虑先验分布 $\theta\sim N(0,\tau^2)$。相应的 Bayes 估计为
$$
\delta_\tau(X)=\frac{n\tau^2}{1+n\tau^2}\bar X,
$$
其风险为
$$
R(\delta_\tau,\theta)
=\frac{1}{n}\left(\frac{n\tau^2}{1+n\tau^2}\right)^2
+\left(\frac{1}{1+n\tau^2}\right)^2\theta^2.
$$
令 $\tau\to\infty$，Bayes 估计趋于 $\bar X$，其最大风险为 $1/n$；相应的 Bayes 风险趋于 $1/n$。由定理 7.5.2，$\bar X$ 是 Minimax 估计。
