---
chapter: 3
chapter_title: 点估计
section: "3.5"
section_title: Cramer-Rao不等式
pages: "108–116"
---

## 3.5.1 引言 @108

Cramer-Rao 不等式（简称 C-R 不等式）是判别一个无偏估计量是否为 UMVUE 的方法之一。设 $\mathscr U_g$ 是 $g(\theta)$ 的一切无偏估计构成的类，$\mathscr U_g$ 中估计量的方差有一个下界，这个下界称为 C-R 下界。因此，如果 $g(\theta)$ 的一个无偏估计 $\hat g$ 的方差达到这个下界，则 $\hat g$ 就是 $g(\theta)$ 的一个 UMVUE，当然样本分布族和 $\hat g$ 要满足一定的正则条件。

这一方法的缺陷是：C-R 不等式确定的下界常比真下界为小。在一些场合，虽然 $g(\theta)$ 的 UMVUE $\hat g$ 存在，但其方差大于 C-R 下界。在这一情况下，用 C-R 不等式就无法判定 $g(\theta)$ 的 UMVUE 存在，因此这一方法的适用范围不广。C-R 不等式在数理统计理论上还有其他的用处，如估计的效率和有效估计的概念以及 Fisher 信息量都与之有关。

### 定义 3.5.1 (C-R正则分布族) @108

若单参数概率函数族 $\mathscr F=\{f(x,\theta),\theta\in\Theta\}$ 满足下列条件：

(1) 参数空间 $\Theta$ 是直线上的某个开区间；

(2) 对任何 $x\in\mathscr X$ 及 $\theta\in\Theta$，$f(x,\theta)>0$，即分布族具有共同支撑；

(3) 对任何 $x\in\mathscr X$ 及 $\theta\in\Theta$，$\dfrac{\partial f(x,\theta)}{\partial\theta}$ 存在；

(4) 概率函数 $f(x,\theta)$ 的积分与微分运算可交换，即
$$
\frac{\partial}{\partial\theta}\int f(x,\theta)dx=\int\frac{\partial}{\partial\theta}f(x,\theta)dx,
$$
若 $f(x,\theta)$ 为离散随机变量的概率分布，上述条件改为无穷级数和微分运算可交换；

(5) 下列数学期望存在，且
$$
0<I(\theta)=E_\theta\left[\frac{\partial\log f(X,\theta)}{\partial\theta}\right]^2<\infty,
$$

则称该分布族为 C-R 正则分布族，其中 (1)-(5) 称为 C-R 正则条件。$I(\theta)$ 称为该分布的 Fisher 信息量（或称为 Fisher 信息函数）。

## 3.5.2 单参数 C-R 不等式 @109

## 1. C-R 不等式及例 @109

### 定理 3.5.1 (C-R不等式) @109

设 $\mathscr F=\{f(x,\theta),\theta\in\Theta\}$ 是 C-R 正则分布族，$g(\theta)$ 是定义于参数空间 $\Theta$ 上的可微函数。设 $\boldsymbol X=(X_1,\cdots,X_n)$ 是由总体 $f(x,\theta)\in\mathscr F$ 中抽取的简单随机样本，$\hat g(\boldsymbol X)$ 是 $g(\theta)$ 的任一无偏估计，且满足下列条件：

(6) 积分
$$
\int\cdots\int\hat g(\boldsymbol x)f(\boldsymbol x,\theta)d\boldsymbol x
$$
可在积分号下对 $\theta$ 求导数，此处 $d\boldsymbol x=dx_1\cdots dx_n$，则有
$$
D_\theta[\hat g(\boldsymbol X)]\geqslant\frac{(g'(\theta))^2}{nI(\theta)},\qquad \text{一切}\ \theta\in\Theta. \tag{3.5.1}
$$

特别当 $g(\theta)=\theta$ 时，式 (3.5.1) 变为
$$
D_\theta[\hat g(\boldsymbol X)]\geqslant\frac{1}{nI(\theta)},\qquad \text{一切}\ \theta\in\Theta. \tag{3.5.2}
$$

当 $f(x,\theta)$ 为离散 r.v. $X$ 的概率分布时，式 (3.5.1) 变为
$$
D_\theta[\hat g(\boldsymbol X)]\geqslant\frac{(g'(\theta))^2}{n\sum\limits_i\left\{\left[\dfrac{\partial\log f(x_i,\theta)}{\partial\theta}\right]^2f(x_i,\theta)\right\}},\qquad \text{一切}\ \theta\in\Theta. \tag{3.5.3}
$$

下列命题由证明中的中间断言整理，原书未编号。

### 命题 (得分函数的期望为零) @110

设 $X_1,\cdots,X_n$ 为 i.i.d. 样本，$f(\boldsymbol x,\theta)=\prod\limits_{i=1}^nf(x_i,\theta)$，记
$$
S(\boldsymbol x,\theta)=\frac{\partial\log f(\boldsymbol x,\theta)}{\partial\theta}=\sum_{i=1}^n\frac{\partial\log f(x_i,\theta)}{\partial\theta},
$$
则在 C-R 正则条件 (3)、(4) 下，有 $E_\theta\{S(\boldsymbol X,\theta)\}=0$。

### 命题 (无偏估计与得分函数的协方差) @110

在同一记号下，若 $\hat g(\boldsymbol X)$ 是 $g(\theta)$ 的无偏估计并满足 C-R 正则条件 (5) 及定理 3.5.1 的条件 (6)，则
$$
\operatorname{Cov}_\theta(\hat g(\boldsymbol X),S(\boldsymbol X,\theta))=g'(\theta),
$$
且
$$
D_\theta(S(\boldsymbol X,\theta))=\sum_{i=1}^nE_\theta\left\{\frac{\partial\log f(X_i,\theta)}{\partial\theta}\right\}^2=nI(\theta). \tag{3.5.4}
$$

### 注 (C-R 正则条件与下界的说明) @111

(1) 验证 C-R 正则条件 (1)-(5) 和条件 (6) 十分麻烦，但对指数族，上述条件 (1)-(5) 皆成立，而条件 (6) 正是由定理 2.6.2 给出的指数族的一条重要性质，因此对于指数族，定理 3.5.1 的条件皆成立。

(2) 若 $D_\theta(\hat g(\boldsymbol X))$ 达不到 C-R 下界，并不能得出结论说 $g(\theta)$ 的 UMVUE 就不存在，而只能说用此法无法判别。

### 例 3.5.1 @111

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 为从两点分布 $b(1,p)$ 中抽取的简单随机样本，试利用 C-R 不等式证明样本均值 $\bar X=\sum\limits_{i=1}^nX_i/n$ 为 $p$ 的 UMVUE。

两点分布族是指数族，C-R 正则条件成立，Fisher 信息量为
$$
I(p)=E_p\left[\frac{\partial\log f(X,p)}{\partial p}\right]^2=\frac{1}{p(1-p)},
$$
故 C-R 下界为 $1/[nI(p)]=p(1-p)/n$；而 $\bar X$ 为 $p$ 的无偏估计，其方差 $D_p(\bar X)=p(1-p)/n$ 达到该下界，故 $\bar X$ 为 $p$ 的 UMVUE。

### 例 3.5.2 @111

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 为从 Poisson 分布 $P(\lambda)$ 中抽取的简单随机样本，试利用 C-R 不等式验证样本均值 $\bar X=\sum\limits_{i=1}^nX_i/n$ 为 $\lambda$ 的 UMVUE。

Poisson 分布族为指数族，C-R 正则条件成立，
$$
I(\lambda)=E_\lambda\left[\frac{\partial\log f(X,\lambda)}{\partial\lambda}\right]^2=\frac{1}{\lambda^2}D_\lambda(X)=\frac{1}{\lambda},
$$
C-R 下界为 $1/[nI(\lambda)]=\lambda/n$；$\hat g(\boldsymbol X)=\bar X$ 为 $g(\lambda)=\lambda$ 的无偏估计，其方差 $D_\lambda(\bar X)=\lambda/n$ 达到下界，故 $\bar X$ 为 $\lambda$ 的 UMVUE。

### 例 3.5.3 @111

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 为从指数分布 $\operatorname{Exp}(\lambda)$ 中抽取的简单随机样本，试用 C-R 不等式验证 $\hat g(\boldsymbol X)=\bar X$ 为 $g(\lambda)=1/\lambda$ 的 UMVUE。

指数分布族为指数族，C-R 正则条件成立，其 Fisher 信息量为
$$
I(\lambda)=E_\lambda\left[\frac{\partial\log f(X,\lambda)}{\partial\lambda}\right]^2=E_\lambda\left(\frac{1}{\lambda}-X\right)^2=D_\lambda(X)=\frac{1}{\lambda^2},
$$
故 C-R 下界为 $(g'(\lambda))^2/[nI(\lambda)]=1/(n\lambda^2)$；而 $\hat g(\boldsymbol X)=\bar X$ 的方差 $D_\lambda(\bar X)=1/(n\lambda^2)$ 达到该下界，故 $\bar X$ 为 $g(\lambda)=1/\lambda$ 的 UMVUE。

### 例 3.5.4 @112

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 为从 $N(a,\sigma^2)$ 中抽取的简单随机样本，其中 $\sigma^2$ 已知，试用 C-R 不等式验证 $\bar X$ 为 $a$ 的 UMVUE。

正态分布族是指数族，C-R 正则条件皆成立；对密度 $f(x,a)=\dfrac{1}{\sqrt{2\pi}\sigma}\exp\left\{-\dfrac{1}{2\sigma^2}(x-a)^2\right\}$，Fisher 信息量为
$$
I(a)=E_a\left[\frac{\partial\log f(X,a)}{\partial a}\right]^2=\frac{1}{\sigma^4}D_a(X)=\frac{1}{\sigma^2},
$$
故 C-R 下界为 $1/[nI(a)]=\sigma^2/n$，而 $D_a(\bar X)=\sigma^2/n$ 达到该下界，故 $\bar X$ 为 $a$ 的 UMVUE。若本题中改 $a$ 为已知、$\sigma^2$ 未知，则容易验证 $S_a^2=\dfrac{1}{n}\sum\limits_{i=1}^n(X_i-a)^2$ 为 $\sigma^2$ 的 UMVUE（原书留作练习）。

## *2. C-R 不等式等号成立的条件 @112

本节原书标星号，属选读内容。关于“C-R 不等式等号成立的条件”的主要结论概括如下。

### 命题 (C-R不等式等号成立的条件) @112

(1) 若样本分布族非指数族，任何 $g(\theta)$ 的任何无偏估计，其方差不能处处（即对每一个 $\theta\in\Theta$）达到 C-R 不等式中的下界。

(2) 即使样本分布族为指数族 $f(x,\theta)=C(\theta)\exp\{Q(\theta)T(x)\}h(x)$，也不是对任何 $g(\theta)$ 都能找到无偏估计 $\hat g(\boldsymbol X)$，使其方差处处达到 C-R 下界。唯有在 $g(\theta)=E_\theta(aT(\boldsymbol X)+b)$ 时才有，即 $\hat g(\boldsymbol X)=aT(\boldsymbol X)+b$ 的情形才可，此处 $a\neq0$ 和 $b$ 与 $\boldsymbol X$ 无关，但可以是 $\theta$ 的函数。

### 例 3.5.5 @112

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 为自 Poisson 分布 $P(\lambda)$ 中抽取的简单随机样本，试证：只有 $g(\lambda)$ 是 $\lambda$ 的线性函数时，才存在 $g(\lambda)$ 的无偏估计，其方差能处处达到 C-R 下界。

将样本的概率分布表成指数族的形式
$$
f(\boldsymbol x,\lambda)=\frac{e^{-n\lambda}\exp\{n\bar x\log\lambda\}}{x_1!\cdots x_n!}=C(\lambda)\exp\{Q(\lambda)T(\boldsymbol x)\}h(\boldsymbol x),
$$
其中 $C(\lambda)=e^{-n\lambda}$，$Q(\lambda)=\log\lambda$，$T(\boldsymbol x)=n\bar x=\sum\limits_{i=1}^nx_i$，$h(\boldsymbol x)=1/(x_1!\cdots x_n!)$。由“C-R 不等式等号成立的条件”可知：当
$$
g(\lambda)=E(aT(\boldsymbol X)+b)=a\cdot n\lambda+b=c\lambda+b,\qquad c,\ b\ \text{为常数}
$$
时，无偏估计 $\hat g(\boldsymbol X)=aT(\boldsymbol X)+b$ 的方差处处达到 C-R 下界，且是 $g(\lambda)$ 的 UMVUE；其他形式的参数都不存在达到 C-R 下界的无偏估计。特别取 $g(\lambda)=\lambda$，即 $a=1/n$，$b=0$，则 $\hat g(\boldsymbol X)=T/n=\bar X$ 的方差处处达到 C-R 下界，因此它是 $\lambda$ 的 UMVUE。

## 3. Fisher 信息函数 @113

### 命题 (Fisher 信息函数的解释) @113

将 C-R 不等式 (3.5.1) 中的
$$
I(\theta)=E_\theta\left[\frac{\partial\log f(X,\theta)}{\partial\theta}\right]^2
$$
称为 Fisher 信息函数（或称为 Fisher 信息量）。为解释 $I(\theta)$，不妨令 $g(\theta)=\theta$ 并假定 C-R 不等式下界 $1/[nI(\theta)]$ 可达到：这时 $nI(\theta)$ 越大，$g(\theta)$ 的无偏估计 $\hat g(\boldsymbol X)$ 的方差越小，表明 $g(\theta)=\theta$ 可以估计得越精。$nI(\theta)$ 与 $n$ 和 $I(\theta)$ 成正比，$n$ 是样本容量，这表明若以估计量方差的倒数作为估计量精度的指标，则精度与 $n$ 成正比；比例因子 $I(\theta)$ 反映总体分布的一种性质，$I(\theta)$ 越大，意味着总体模型本身提供的信息量越多。因此 $I(\theta)$ 可解释成单个样品所提供的信息量，即整个样本 $(X_1,\cdots,X_n)$ 所含信息量为 $nI(\theta)$。在定理 3.3.2 的条件下，$\theta$ 的极大似然估计 $\hat\theta^*$ 的渐近正态分布的方差可用 Fisher 信息量表示，即
$$
\left\{nE_\theta\left(\frac{\partial\log f(X,\theta)}{\partial\theta}\right)^2\right\}^{-1}=\frac{1}{nI(\theta)},
$$
故 $\hat\theta^*$ 的渐近分布可表示为 $N(\theta,1/[nI(\theta)])$。

## 3.5.3 多参数 C-R 不等式简介 @114

以上讨论的都是参数 $\theta$ 为一维的情形，对 $\theta$ 为高维的情形也可以建立类似的结果。先引进矩阵半序的记号。

### 定义 (矩阵的半序) @114

设 $A=(a_{ij})$ 和 $B=(b_{ij})$ 是同阶的非负定方阵，若 $A-B$ 是非负定的，则记为 $A\geqslant B$；这时必有 $a_{ii}\geqslant b_{ii}$ 对一切 $i$ 成立。

设 $\boldsymbol\theta=(\theta_1,\cdots,\theta_k)$，总体概率函数记为 $f(x,\boldsymbol\theta)$，$\boldsymbol X=(X_1,\cdots,X_n)$ 为从总体中抽取的简单随机样本，$\hat{\boldsymbol\theta}=\hat{\boldsymbol\theta}(\boldsymbol X)=(\hat\theta_1,\cdots,\hat\theta_k)$ 是 $\boldsymbol\theta$ 的一个无偏估计。以 $\operatorname{Cov}_{\boldsymbol\theta}(\hat{\boldsymbol\theta})$ 记 $\hat{\boldsymbol\theta}$ 的协方差阵，它是一个 $k$ 阶非负定方阵，其 $(i,j)$ 元为 $E_{\boldsymbol\theta}[(\hat\theta_i-\theta_i)(\hat\theta_j-\theta_j)]$。

### 命题 (多维的C-R不等式) @114

在类似于 $\theta$ 为一维的 C-R 正则条件下，
$$
\operatorname{Cov}_{\boldsymbol\theta}(\hat{\boldsymbol\theta})\geqslant(n\boldsymbol I(\boldsymbol\theta))^{-1}, \tag{3.5.5}
$$
其中 $\boldsymbol I(\boldsymbol\theta)=(I_{ij}(\boldsymbol\theta))$ 是一个 $k$ 阶正定方阵，且
$$
I_{ij}(\boldsymbol\theta)=E_{\boldsymbol\theta}\left[\left(\frac{\partial\log f(X,\boldsymbol\theta)}{\partial\theta_i}\right)\left(\frac{\partial\log f(X,\boldsymbol\theta)}{\partial\theta_j}\right)\right],\qquad i,j=1,2,\cdots,k. \tag{3.5.6}
$$
若记 $(\boldsymbol I(\boldsymbol\theta))^{-1}=\boldsymbol I^*(\boldsymbol\theta)=(I_{ij}^*(\boldsymbol\theta))$，则由式 (3.5.5) 可得 $\boldsymbol\theta$ 的每个分量 $\theta_i$ 的无偏估计 $\hat\theta_i$ 的方差的下限
$$
D_{\boldsymbol\theta}(\hat\theta_i)\geqslant\frac{I_{ii}^*(\boldsymbol\theta)}{n},\qquad i=1,2,\cdots,k. \tag{3.5.7}
$$

### 例 3.5.6 @114

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 为从正态总体 $N(a,\sigma^2)$ 中抽取的简单随机样本，记 $\boldsymbol\theta=(a,\sigma^2)$，其中 $\theta_1=a$，$\theta_2=\sigma^2$。试求 $\boldsymbol\theta$ 的 C-R 下界，并将其与 $\theta_1$ 和 $\theta_2$ 的无偏估计 $\bar X$ 和 $S^2$ 的方差进行比较。

由密度 $f(x,\boldsymbol\theta)=(2\pi\theta_2)^{-\frac12}\exp\left\{-\dfrac{1}{2\theta_2}(x-\theta_1)^2\right\}$ 算出
$$
I_{11}(\boldsymbol\theta)=\frac{1}{\sigma^2},\qquad I_{22}(\boldsymbol\theta)=\frac{1}{2\sigma^4},\qquad I_{12}(\boldsymbol\theta)=I_{21}(\boldsymbol\theta)=0,
$$
故
$$
n\boldsymbol I(\boldsymbol\theta)=\begin{pmatrix}\dfrac{n}{\sigma^2}&0\\[6pt]0&\dfrac{n}{2\sigma^4}\end{pmatrix},\qquad (n\boldsymbol I(\boldsymbol\theta))^{-1}=\begin{pmatrix}\dfrac{\sigma^2}{n}&0\\[6pt]0&\dfrac{2\sigma^4}{n}\end{pmatrix}.
$$
取 $\hat\theta_1=\bar X=\dfrac{1}{n}\sum\limits_{i=1}^nX_i$，$\hat\theta_2=S^2=\dfrac{1}{n-1}\sum\limits_{i=1}^n(X_i-\bar X)^2$，则 $D_{\boldsymbol\theta}(\hat\theta_1)=\sigma^2/n$ 达到 C-R 下界，故 $\bar X$ 是 $\theta_1=a$ 的 UMVUE；而利用 $(n-1)S^2/\sigma^2\sim\chi_{n-1}^2$ 及 $D_{\boldsymbol\theta}[(n-1)S^2/\sigma^2]=2(n-1)$ 可得
$$
D_{\boldsymbol\theta}(\hat\theta_2)=\frac{2\sigma^4}{n-1}>\frac{2\sigma^4}{n},
$$
因此 $S^2=\hat\theta_2$ 的方差大于 C-R 下界。在例 3.4.11 中已证明 $\bar X$ 和 $S^2$ 分别是 $a$ 和 $\sigma^2$ 的 UMVUE。

## 3.5.4 有效估计和估计的效率 @115

### 定义 3.5.2 (估计的效率) @115

设 $\hat g(\boldsymbol X)$ 为 $g(\theta)$ 的无偏估计，比值
$$
e_{\hat g}(\theta)=\frac{(g'(\theta))^2/(nI(\theta))}{D_\theta[\hat g(\boldsymbol X)]}
$$
称为无偏估计 $\hat g(\boldsymbol X)$ 的效率（efficiency）。显然 $0<e_{\hat g}(\theta)\leqslant1$，当 $e_{\hat g}(\theta)=1$ 时，称 $\hat g(\boldsymbol X)$ 是 $g(\theta)$ 的有效估计（effective estimation）。若 $\hat g(\boldsymbol X)$ 不是 $g(\theta)$ 的有效估计，但 $\lim\limits_{n\to\infty}e_{\hat g}(\theta)=1$，则称 $\hat g(\boldsymbol X)$ 是 $g(\theta)$ 的渐近有效估计（asymptotically effective estimation）。

### 注 (有效估计的适用范围) @115

有效估计是无偏估计类中最好的估计；可惜有效估计是不多的，但渐近有效估计却不少。从定义看，有效估计一定是 UMVUE，但很多 UMVUE 不是有效估计，这是因为 C-R 下界偏小，在很多场合 UMVUE 的方差达不到 C-R 下界。另外，C-R 不等式成立的前提要求样本分布族满足 C-R 正则条件，当这些条件不成立时，C-R 不等式可以不对，这时依据它所提供的 C-R 下界去定义估计的效率或求有效估计就不合理了。

### 例 3.5.7 @115

由例 3.5.1—例 3.5.4 给出的有关参数的无偏估计，其方差都能达到 C-R 下界，因此它们都是相应参数的有效估计。

### 例 3.5.8 @116

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 为从 $N(a,\sigma^2)$ 中抽取的简单随机样本，(1) 当 $a$ 未知时，证明样本方差 $S^2$ 不是 $\sigma^2$ 的有效估计，但是渐近有效估计；(2) 当 $a$ 已知时，求 $\sigma^2$ 的有效估计。

(1) 当 $a$ 未知时，$S^2=\sum\limits_{i=1}^n(X_i-\bar X)^2/(n-1)$ 的方差为 $2\sigma^4/(n-1)$，达不到 C-R 下界 $2\sigma^4/n$，故它不是 $\sigma^2$ 的有效估计；其效率为
$$
e_{S^2}(\sigma^2)=\frac{n-1}{n}<1,
$$
但 $\lim\limits_{n\to\infty}e_{S^2}(\sigma^2)=1$，因此 $S^2$ 是 $\sigma^2$ 的渐近有效估计。

(2) 当 $a$ 已知时，令 $S_a^2=\sum\limits_{i=1}^n(X_i-a)^2/n$，由 $nS_a^2/\sigma^2\sim\chi_n^2$ 知其方差 $D(S_a^2)=2\sigma^4/n$，达到 C-R 下界，故 $S_a^2$ 为 $\sigma^2$ 的有效估计；此时利用 Lehmann-Scheffé 定理也容易证明 $S_a^2$ 为 $\sigma^2$ 的 UMVUE。

### 例 3.5.9 @116

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 是从下列含有位置参数的指数分布族中抽取的简单随机样本，
$$
f(x,a)=e^{-(x-a)}I_{(a,\infty)}(x),\qquad -\infty<a<+\infty,
$$
试求 $a$ 的 UMVUE。

上述分布族不是 C-R 正则族，即 C-R 正则条件不成立：密度函数的支撑集 $\{x:f(x,a)>0\}=\{x:x>a\}$ 与未知参数 $a$ 有关，因此它至少不满足 C-R 正则条件 (2)，不能用 C-R 不等式来求 $a$ 的 UMVUE。样本的最小次序统计量 $X_{(1)}$ 是 $a$ 的充分完全统计量，其密度为 $f(y,a)=ne^{-n(y-a)}I_{(a,\infty)}(y)$，于是
$$
E(X_{(1)})=n\int_a^\infty ye^{-n(y-a)}dy=a+\frac{1}{n},
$$
故由 Lehmann-Scheffé 定理可知 $\hat a(\boldsymbol X)=X_{(1)}-1/n$ 是 $a$ 的 UMVUE；但不可以讨论 $\hat a(\boldsymbol X)$ 是否为有效估计，因为 C-R 正则条件不成立，去讨论 C-R 下界就失去了意义。
