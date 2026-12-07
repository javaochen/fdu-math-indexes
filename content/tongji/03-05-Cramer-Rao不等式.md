---
chapter: 3
chapter_title: 点估计
section: "3.5"
section_title: Cramer-Rao不等式
pages: "108–115"
---

## 3.5.1 引言 @108

Cramer–Rao 不等式给出无偏估计量方差的下界，可用于评价估计量的精度，并判断某无偏估计量是否达到最小方差。下界称为 Cramer–Rao 下界（C-R 下界）。

## 3.5.2 单参数 C-R 不等式 @109

### 注 (C-R不等式及例子) @109

设 $X$ 的密度为 $f(x,\theta)$，$T(X)$ 是 $g(\theta)$ 的无偏估计量。在交换微分与积分、支持集不依赖参数等正则条件下，得分函数为
$$
U_\theta(X)=\frac{\partial}{\partial\theta}\log f(X,\theta),
$$
且 $E_\theta[U_\theta(X)]=0$。利用
$$
E_\theta[(T-g(\theta))U_\theta(X)]=g'(\theta)
$$
与 Cauchy–Schwarz 不等式，可得
$$
\operatorname{Var}_\theta(T)\ge
\frac{[g'(\theta)]^2}{I(\theta)},
\qquad I(\theta)=E_\theta[U_\theta(X)^2].
$$
若 $X_1,\ldots,X_n$ 为独立同分布样本，则 Fisher 信息为单个观测信息的 $n$ 倍，故
$$
\operatorname{Var}_\theta(T)\ge\frac{[g'(\theta)]^2}{nI_1(\theta)}.
$$
向量参数时，相应下界由 Fisher 信息矩阵的逆矩阵给出。

### 注 (C-R不等式等号成立的条件) @112

达到 Cramer–Rao 下界的无偏估计称为有效估计。等号成立的充要条件是得分函数与估计误差线性相关，即存在仅依赖参数的函数 $a(\theta)$，使
$$
U_\theta(X)=a(\theta)[T(X)-g(\theta)]
$$
几乎处处成立。满足该条件的估计量在无偏估计类中具有最小方差。

若无偏估计量达到下界，则它是 UMVUE；但一般情况下 Cramer–Rao 下界未必可达到。正则条件不满足时，不能直接套用此不等式判断无偏估计的方差下界。对单参数指数族，达到下界的无偏估计通常须为充分统计量的线性函数，这也给出判断下界是否可达的条件。

### 注 (Fisher信息量) @113

Fisher 信息量
$$
I(\theta)=E_\theta\!\left[\left(\frac{\partial}{\partial\theta}\log f(X,\theta)\right)^2\right]
$$
衡量样本关于参数的信息。在独立同分布样本中，总信息为 $nI(\theta)$；在正则条件下，极大似然估计的渐近方差为 $1/[nI(\theta)]$，与 C-R 下界的量级相同。

## 3.5.3 多参数 C-R 不等式简介 @114

设参数向量为 $\theta=(\theta_1,\ldots,\theta_k)'$，估计量 $\hat\theta$ 无偏，Fisher 信息矩阵为
$$
I(\theta)=E_\theta\!\left[\nabla_\theta\log f(X,\theta)\nabla_\theta\log f(X,\theta)'\right].
$$
在正则条件下，协方差矩阵满足
$$
\operatorname{Cov}_\theta(\hat\theta)\succeq [nI(\theta)]^{-1}.
$$
因此各分量方差至少为逆 Fisher 信息矩阵相应的对角元；分量之间也受到协方差约束。

## 3.5.4 有效估计和估计的效率 @115

对 $g(\theta)$ 的无偏估计 $T$，定义其效率为
$$
e_g(\theta)=\frac{[g'(\theta)]^2/[nI(\theta)]}{\operatorname{Var}_\theta(T)}.
$$
由 C-R 不等式 $0\le e_g(\theta)\le1$。若效率为 1，则称估计量为有效估计；若 $e_g(\theta)\to1$，则称其为渐近有效估计。有效估计在无偏估计类中达到方差下界，但 UMVUE 未必总是有效。

### 注 (例子与应用) @115

对 Bernoulli 样本估计成功概率、正态总体均值等问题，可计算 Fisher 信息并将其代入下界，与样本均值、样本比例等估计量的方差比较。若二者相等，估计量有效；若严格大于，则尚存在降低方差的空间，或该下界并非可达。
