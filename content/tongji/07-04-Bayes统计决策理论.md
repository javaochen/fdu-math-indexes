---
chapter: 7
chapter_title: Bayes方法和统计决策理论
section: "7.4"
section_title: Bayes统计决策理论
pages: "305–315"
---

## 7.4.1 统计决策理论的若干基本概念 @305

统计决策问题描述在不确定参数下如何选择行动。其基本要素包括参数空间 $\Theta$、样本空间 $\mathcal X$、行动空间 $\mathcal A$、样本的分布族 $\{f(x,\theta):\theta\in\Theta\}$ 和损失函数 $L(a,\theta)$。统计决策时先观察样本 $X=x$，再依据决策函数 $\delta(x)$ 选择行动 $a$。

### 定义 7.4.1 (决策函数) @306

从样本空间 $\mathcal X$ 到行动空间 $\mathcal A$ 的函数 $\delta=\delta(x)$ 称为决策函数。

### 定义 7.4.2 (风险函数) @306

决策函数 $\delta$ 的平均损失称为风险函数，记为
$$
R(\delta,\theta)=E_\theta[L(\delta(X),\theta)]
=\int_{\mathcal X}L(\delta(x),\theta)f(x,\theta)\,dx.
$$
风险函数将随机损失对样本分布取平均，是比较决策函数的依据。

### 定义 7.4.3 (一致最优决策函数) @307

若决策函数 $\delta^*$ 满足
$$
R(\delta^*,\theta)\le R(\delta,\theta),\qquad \forall\theta\in\Theta,
$$
对任意决策函数 $\delta$ 均成立，则称 $\delta^*$ 为一致最优决策函数。

一致最优决策函数通常不存在，因此需要采用风险函数的综合指标进行比较。

## 7.4.2 Bayes准则 @307

给定参数 $\theta$ 的先验分布 $H(\theta)$，决策函数 $\delta$ 的 Bayes 风险定义为
$$
R_H(\delta)=E^\theta[R(\delta,\theta)]
=\int_\Theta R(\delta,\theta)\,dH(\theta).
$$
它是风险函数关于先验分布的平均。

### 定义 7.4.4 (Bayes风险下的优劣关系) @307

若决策函数 $\delta_1,\delta_2$ 满足
$$
R_H(\delta_1)\le R_H(\delta_2),
$$
则称 $\delta_1$ 在 Bayes 风险意义下优于或等价于 $\delta_2$。

### 定义 7.4.5 (Bayes解) @307

若决策函数 $\delta^*$ 满足
$$
R_H(\delta^*)=\inf_\delta R_H(\delta),
$$
则称 $\delta^*$ 为先验分布 $H$ 下的 Bayes 解。

## 7.4.3 后验风险最小的原则 @308

设样本 $X=x$ 已观测，参数的后验分布为 $H(\theta\mid x)$。决策函数 $\delta$ 的后验风险定义为
$$
R(\delta\mid x)=E^\theta[L(\delta(x),\theta)\mid x]
=\int_\Theta L(\delta(x),\theta)\,dH(\theta\mid x).
$$
Bayes 风险可表示为后验风险对样本边际分布的平均：
$$
R_H(\delta)=E^X[R(\delta\mid X)].
$$

### 定理 7.4.1 @308

若对每个 $x$，决策函数 $\delta_H(x)$ 都使后验风险 $R(\delta\mid x)$ 最小，则 $\delta_H$ 是 Bayes 解。

也就是说，Bayes 解可以通过逐个样本值最小化后验风险求得。

## 一般损失函数下的Bayes估计 @309

#### 平方损失 @309

损失函数为 $L(a,\theta)=(a-\theta)^2$ 时，后验风险可写为
$$
E[(a-\theta)^2\mid x]
=\operatorname{Var}(\theta\mid x)+[a-E(\theta\mid x)]^2,
$$
故 Bayes 估计为后验均值
$$
\hat\theta_B(x)=E(\theta\mid x).
$$

#### 加权平方损失 @310

### 定理 7.4.3 @310

若损失函数为 $L(a,\theta)=w(\theta)(a-\theta)^2$，其中 $w(\theta)>0$，则 Bayes 估计为
$$
\hat\theta_B(x)=\frac{E[\theta w(\theta)\mid x]}{E[w(\theta)\mid x]}.
$$

当 $w(\theta)=1/\theta^2$ 时，这给出相对平方误差损失下的估计。Bayes 估计通常可理解为样本信息和先验信息的折中；样本量增大时，样本信息的作用增强。

#### 绝对值损失 @311

### 定理 7.4.4 @311

损失函数为 $L(\delta,\theta)=|\delta-\theta|$ 时，Bayes 估计为后验分布的中位数。

## 7.4.4 假设检验和有限行动（分类）问题 @312

检验 $H_0:\theta\in\Theta_0$ 与 $H_1:\theta\in\Theta_1$ 时，若两类错误损失相同，则比较两假设的后验概率，接受后验概率较大的假设。若错误接受 $H_0$ 和错误接受 $H_1$ 的损失分别为 $k_0$、$k_1$，则按后验风险比较；等价地，可比较后验赔率与损失比。

有限行动（分类）问题是多行动决策的情形。样本给出后验分布后，对每个可能行动计算后验风险，选择后验风险最小的行动。假设检验是只有两个行动的特例。

## 7.4.5 统计决策中的区间估计问题 @315

区间估计也可视为统计决策问题。设 $C(x)=[d_1(x),d_2(x)]$ 是参数 $\theta$ 的区间估计，可用区间长度和区间未覆盖参数的损失构造损失函数，例如
$$
L(C(x),\theta)=m_1[d_2(x)-d_1(x)]+m_2\mathbf 1_{\{\theta\notin C(x)\}},
$$
其中 $m_1,m_2>0$。相应风险为
$$
R(C,\theta)=E_\theta[L(C(X),\theta)].
$$
该形式同时惩罚区间过长和未覆盖参数；选择区间时需在二者之间权衡。
