---
chapter: 7
chapter_title: Bayes方法和统计决策理论
section: "7.3"
section_title: Bayes统计推断
pages: "296–304"
---

## 7.3.1 点估计 @296

得到参数的后验分布后，可由后验分布构造点估计。常用方法包括：取后验密度最大的点（后验众数，亦称广义极大似然估计）、取后验分布的中位数，以及取后验分布的均值（后验均值）。三者统称 Bayes 估计。

### 定义 7.3.1 @296

若后验密度在 $\theta$ 处达到最大，则称 $\theta$ 为后验众数；后验分布的中位数称为后验中位数；后验分布的期望称为后验均值。相应地得到后验众数估计、后验中位数估计和后验均值估计。

当后验分布关于某点对称时，后验众数、后验中位数与后验均值一致；否则应根据问题与损失函数选择适当的 Bayes 估计。

### 例 7.3.1 (正态均值) @296

设 $X_1,\ldots,X_n$ 来自 $N(\theta,\sigma^2)$，$\sigma^2$ 已知，且先验为 $\theta\sim N(\mu,\tau^2)$。后验分布仍为正态，其均值与方差为
$$
\mu_n(x)=\frac{\sigma^2/n}{\sigma^2/n+\tau^2}\mu+
\frac{\tau^2}{\sigma^2/n+\tau^2}\bar x,
\qquad
\eta_n^2=\frac{(\sigma^2/n)\tau^2}{\sigma^2/n+\tau^2}.
$$
后验分布对称，因此三种 Bayes 点估计相同，等于 $\mu_n(x)$。它是先验均值与样本均值的加权平均。

对于二项分布 $X\sim b(n,\theta)$ 与 Beta 先验 $\theta\sim\mathrm{Be}(a,b)$，后验为 $\mathrm{Be}(x+a,n-x+b)$。由此可直接计算后验众数、中位数或均值；在参数边界处，后验众数需按密度的实际最大值确定。

### 注 (Bayes估计的精度：估计误差) @298

Bayes 点估计的精度可用后验均方误差（PMSE）衡量。对估计量 $\delta(x)$，定义
$$
\operatorname{PMSE}(\delta(x))=E^\theta[(\theta-\delta(x))^2\mid x].
$$
记后验均值为 $\mu(x)=E(\theta\mid x)$、后验方差为 $V(x)=\operatorname{Var}(\theta\mid x)$，则
$$
\operatorname{PMSE}(\delta(x))=V(x)+[\mu(x)-\delta(x)]^2.
$$
因此后验均值使 PMSE 最小，最小值为后验方差。

## 7.3.2 区间估计 @298

后验分布可用于构造参数的可信区间。区间 $[a,b]$ 的后验概率为
$$
P(a\le\theta\le b\mid x)=\int_a^b\pi(\theta\mid x)\,d\theta.
$$
给定可信水平 $1-\alpha$，选择区间使其后验概率为 $1-\alpha$。常用选择包括等尾区间，以及使区间长度较短的高后验密度区域。连续分布下，等尾区间端点由后验分布的 $\alpha/2$ 与 $1-\alpha/2$ 分位数给出。

更一般地，若统计量 $\theta_L(x)$、$\theta_U(x)$ 满足
$$
P(\theta_L(x)\le\theta\le\theta_U(x)\mid x)\ge 1-\alpha,
$$
则 $[\theta_L(x),\theta_U(x)]$ 称为后验可信区间；单侧形式分别给出可信下限和可信上限。可信区间的概率陈述针对给定样本后的参数后验分布。

## 7.3.3 假设检验 @300

设检验问题为 $H_0:\theta\in\Theta_0$ 对 $H_1:\theta\in\Theta_1$。可由后验分布计算
$$
P(\theta\in\Theta_i\mid x)=\int_{\Theta_i}\pi(\theta\mid x)\,d\theta,
\qquad i=0,1.
$$
记 $\alpha_i=P(\theta\in\Theta_i\mid x)$。Bayes 检验规则比较后验赔率 $\alpha_0/\alpha_1$ 与 1：当 $\alpha_0/\alpha_1>1$ 时接受 $H_0$，否则拒绝 $H_0$。它直接比较两个假设的后验概率，不需要选择检验统计量或显著性水平。

## 7.3.4 预测推断 @304

设 $X$ 为已有样本，$Z$ 为未来观测。在给定参数 $\theta$ 时，未来变量的条件密度为 $g(z\mid\theta)$。对参数后验分布作平均，可得 $Z$ 的后验预测密度
$$
p(z\mid x)=\int_\Theta g(z\mid\theta)\pi(\theta\mid x)\,d\theta.
$$
预测推断的目标是预测未来观测，而非直接估计参数。对于二项试验，若 $X=x$ 且先验为 $\mathrm{Be}(a,b)$，未来 $k$ 次试验的成功次数 $Z$ 的预测概率为
$$
P(Z=z\mid X=x)=\int_0^1 {k\choose z}\theta^z(1-\theta)^{k-z}
\,\pi(\theta\mid x)\,d\theta,
\qquad z=0,1,\ldots,k.
$$
