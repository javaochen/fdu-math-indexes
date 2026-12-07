---
chapter: 4
chapter_title: 区间估计
section: "4.4"
section_title: Fisher的信仰推断法
pages: "148–153"
---

## 4.4.1 引言 @148

Fisher 的信仰推断法（fiducial inference）从样本分布出发，在观测样本后构造参数的信仰分布，并据此给出参数区间。其出发点是样本对参数提供的信息，以及样本统计量在参数下的分布关系。

设样本可表示为 $X=g(\theta,U)$，其中 $U$ 的分布已知且不依赖未知参数。观察到 $X=x$ 后，可将该关系反解为关于 $\theta$ 的随机量，从而构造信仰分布。由信仰分布的分位数可形成区间估计。

## 4.4.2 信仰区间的求法 @148

### 例 (正态均值的信仰区间) @148

以 $X_1,\ldots,X_n$ 来自 $N(\theta,1)$ 为例，样本均值满足
$$
\bar X\sim N\!\left(\theta,\frac1n\right).
$$
由枢轴关系 $\sqrt n(\bar X-\theta)\sim N(0,1)$，观测 $\bar X=\bar x$ 后，按信仰推断解释得到 $\theta$ 的信仰分布 $N(\bar x,1/n)$。因此信仰系数为 $1-\alpha$ 的区间为
$$
\left[\bar x-\frac{u_{\alpha/2}}{\sqrt n},\;\bar x+\frac{u_{\alpha/2}}{\sqrt n}\right],
$$
与正态均值的经典双侧置信区间形式相同。

一般地，先构造分布不含未知参数的枢轴量，再在观测样本后反解出参数的信仰分布，最后取其相应分位数作为区间端点。信仰推断的概率解释与经典频率学派置信区间不同，不能将两者的概率陈述混为一谈。

## 4.4.3 用 Fisher 方法解 Behrens–Fisher 问题 @152

设两组独立样本分别来自 $N(\mu_1,\sigma_1^2)$ 和 $N(\mu_2,\sigma_2^2)$，目标是估计 $\theta=\mu_2-\mu_1$；$S_1,S_2$ 为两组样本标准差。以样本均值和样本方差构造枢轴表示：
$$
\bar X=\mu_1+\frac{S_1}{\sqrt m}t_1,\qquad
\bar Y=\mu_2+\frac{S_2}{\sqrt n}t_2,
$$
其中 $t_1,t_2$ 分别服从自由度 $m-1,n-1$ 的 $t$ 分布且相互独立。令 $Z=\bar Y-\bar X$，则观测样本给出 $\theta$ 的信仰分布关系
$$
Z-\theta=\frac{S_2}{\sqrt n}t_2-\frac{S_1}{\sqrt m}t_1.
$$
右侧为两个独立 $t$ 变量的线性组合，其分布一般不属于常见的简单分布，可据其分位数求 $\theta$ 的信仰区间。该方法给出了 Behrens–Fisher 问题的一种推断方案，也展示了信仰分布在未知方差比情形下的构造方式。
