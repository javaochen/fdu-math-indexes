---
chapter: 2
chapter_title: 测度与可测性
section: "2.2"
section_title: Lebesgue 测度
pages: "45–49"
---

## §2.2 Lebesgue 测度

### 定义（$n$ 维区间）@45

设 $a,b\in\mathbb R^n$ 且 $a_i\le b_i$。定义
$$
\begin{aligned}
(a,b]&=(a_1,b_1]\times\cdots\times(a_n,b_n],\\
(a,b)&=(a_1,b_1)\times\cdots\times(a_n,b_n),\\
[a,b)&=[a_1,b_1)\times\cdots\times[a_n,b_n),\\
[a,b]&=[a_1,b_1]\times\cdots\times[a_n,b_n].
\end{aligned}
$$
这些区间构成半环 $\mathcal P_n=\mathcal P_1*\cdots*\mathcal P_1$，其生成环记为 $\mathcal R_n$，其中每个成员都可作初等分解。

### 定理 1（$n$ 维 Lebesgue 测度）@45

环 $\mathcal R_n$ 上有唯一的有限测度 $m$，使每个 $n$ 维区间 $(a,b]$ 的测度为
$$m(a,b]=(b_1-a_1)\cdots(b_n-a_n).$$
由 $m$ 诱导的外测度为
$$m^*(E)=\inf\left\{\sum_{i=1}^\infty m(E_i):E_i\in\mathcal P_n,\ E\subseteq\bigcup_{i=1}^\infty E_i\right\}.$$
按 Carathéodory 条件延拓得到全体 $n$ 维 Lebesgue 可测集 $\mathcal L_n$ 及完全测度 $m$；它是全 $\sigma$-有限测度，$n=1,2,3$ 时分别推广长度、面积、体积。

### 命题（Borel 集与区间测度）@45

多维区间与实直线上所有区间都是 Borel 集，Lebesgue 测度等于各边长之积或区间长度；半直线的测度为无穷。

### 命题（Borel 集的零测与无穷测）@45

$\mathbb R^n$ 的 Borel 集都是 Lebesgue 可测集。Euclid 空间是 Borel 集且测度为 $+\infty$；闭集、紧集也都是 Borel 集。无理数集是 Borel 集且 Lebesgue 测度为 $+\infty$。单点集是 Borel 零集，至多可列集（如 $\mathbb N,\mathbb Z,\mathbb Q$）也是 Borel 零集。

### 命题（开集的 Lebesgue 测度）@46

实直线上开集的 Lebesgue 测度等于其构成区间长度之和；$\mathbb R^n$ 的非空开集测度为正。

### 例 1（Cantor 集的测度）@46

构造 Cantor 集 $K$ 时，第 $n$ 步移去 $2^{n-1}$ 个长度为 $3^{-n}$ 的开区间，总移去长度为 $\sum_{n=1}^\infty2^{n-1}/3^n=1$，故
$$m(K)=m([0,1])-m(O)=0.$$

### 定理 2（Lebesgue 可测集的外正则性）@46

对 $E\subseteq\mathbb R^n$，外正则性给出
$$m^*(E)=\inf\{m(U):U\supseteq E,\ U\text{ 开}\}.$$
以下条件等价于 $E$ Lebesgue 可测：

1. 内正则性：$m(E)=\sup\{m(K):K\subseteq E,\ K\text{ 紧}\}$。
2. 对任意 $\varepsilon>0$，存在开集 $U\supseteq E$ 使 $m^*(U\setminus E)<\varepsilon$。
3. 存在包含 $E$ 的 $G_\delta$ 集 $U_0$ 使 $m^*(U_0\setminus E)=0$。
4. 对任意 $\varepsilon>0$，存在闭集 $F\subseteq E$ 使 $m^*(E\setminus F)<\varepsilon$。
5. 存在包含于 $E$ 的 $F_\sigma$ 集 $F_0$ 使 $m^*(E\setminus F_0)=0$。
6. 存在 Borel 集 $D,F$ 使 $D\subseteq E\subseteq F$ 且 $m(F\setminus D)=0$。

若 $m(E)<+\infty$，则对任意 $\varepsilon>0$，存在 $F\in\mathcal R_n$ 使 $m(E\mathbin\triangle F)<\varepsilon$。

### 定义（Borel 函数）@46

设 $X,Y$ 分别是 $\mathbb R^n,\mathbb R^m$ 的 Borel 集。映射 $f:X\to Y$ 称为 Borel 函数，是指 $Y$ 中 Borel 集 $F$ 的原像 $f^{-1}(F)$ 总是 Borel 集。

### 命题（Borel 同构与连续映射）@46

可逆映射 $f$ 是 Borel 同构，当且仅当 $f$ 与 $f^{-1}$ 都是 Borel 函数；等价地，$E$ 为 Borel 集当且仅当 $f(E)$ 为 Borel 集。连续映射是 Borel 函数；若其逆映射也连续，则它是 Borel 同构。

### 命题（单调函数与可数定义域）@47

实直线上的单调函数是 Borel 函数，且 Borel 集的像仍是 Borel 集。若 $X$ 是 $\mathbb R^n$ 的可数集，则任意映射 $f:X\to Y$ 都是 Borel 函数。

### 命题 3（平移不变性与乘积测度）@47

平移不变性为 $m^*(x+E)=m^*(E)$；若 $E$ 是 Lebesgue 可测集或 Borel 集，则 $x+E$ 也如此。Lebesgue 测度非零的集合必包含一个非 Lebesgue 可测子集。若 $E,F$ 分别是 $k$ 维与 $l$ 维 Lebesgue 可测集（或 Borel 集），且 $n=k+l$，则 $E\times F$ 也属于相应的 $n$ 维集类，且
$$m_n(E\times F)=m_k(E)m_l(F).$$

### 命题（实线性变换下的测度）@47

若 $\tau$ 是 $\mathbb R^n$ 上的可逆实线性变换，则
$$m^*(\tau E)=|\det\tau|m^*(E).$$
Borel 集或 Lebesgue 可测集的像仍为同类集合。

### 命题（复线性变换下的测度）@47

若 $\tau$ 是 $\mathbb C^n$ 上的可逆复线性变换，则
$$m^*(\tau E)=|\det\tau|^2m^*(E).$$
Borel 集或 Lebesgue 可测集的像仍为同类集合。

### 例 2（平面上可数条直线的并）@47

令 $E=\{(x,y)\in\mathbb R^2:x-y\in\mathbb Q\}$。可逆线性变换 $\tau(x,y)=(x-y,x+y)$ 将 $E$ 映为 $\mathbb Q\times\mathbb R$，故 $m(E)=0$。

### 例 3（低维线性流形的测度）@47

当 $k<n$ 时，$\mathbb R^n$ 中的 $k$ 维线性流形是 Borel 集且 $n$ 维 Lebesgue 测度为零。

### 例 4（平行多面体的体积）@47

由 $\mathbb R^n$ 中 $n$ 个线性无关向量 $b_1,\ldots,b_n$ 张成的平行多面体
$$E=\{t_1b_1+\cdots+t_nb_n:0\le t_1,\ldots,t_n\le1\}$$
是紧集，且其 Lebesgue 测度为 $|\det[b_1,\ldots,b_n]|$。
