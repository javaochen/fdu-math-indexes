---
chapter: 4
chapter_title: 微分与不定积分
section: "4.4"
section_title: Lebesgue-Stieltjes 积分
pages: "118–123"
---

## §4.4 Lebesgue-Stieltjes 积分

### 定理 1 @118

设 $X$ 是端点为 $a,b$ 的实区间，半环 $\mathcal P=\{X\cap\{a\},(u,v]:[u,v]\subseteq X\}$ 生成环 $\mathcal R$，其生成的 $\sigma$-环为 $\mathcal B(X)$。

1. 若 $g$ 递增且在 $(a,b)$ 内右连续，则 $m_g(u,v]=g(v)-g(u)$；$a\in X$ 时 $m_g\{a\}=g(a+)-g(a)$。
2. 每个紧集上有限的 Borel 测度 $\mu$ 都唯一延拓某个 $m_g$；若也延拓 $m_h$，则 $g,h$ 相差常数。

Carathéodory 延拓 $m_g^*$ 定义于 $\mathcal B(X)$，相应可测集类记为 $\mathcal C_g(X)$；关于 $m_g^*$ 的积分称 Lebesgue-Stieltjes 积分，记为 $\int_X f\,dg$。$X=\mathbb R,g(x)=x$ 时即 Lebesgue 测度。

### 例 1 @119

对 $x>a$，单点的 Lebesgue-Stieltjes 测度为
$$m_g\{x\}=g(x)-g(x-).$$
若 $[u,v]\subseteq X$ 且 $u>a$，则
$$\begin{aligned}
m_g(u,v)&=g(v-)-g(u),\\
m_g[u,v)&=g(v-)-g(u-),\\
m_g[u,v]&=g(v)-g(u-).
\end{aligned}$$

### 例 2 @119

取 $g(x)=[x]$，则 $m_g$ 是 $\mathbb Z$ 上的计数测度，所有 $\mathbb R$ 的子集均为 Lebesgue-Stieltjes 可测集。函数 $f:\mathbb R\to\mathbb C$ 关于 $d[x]$ 可积当且仅当 $\sum_{n\in\mathbb Z}|f(n)|<\infty$，且
$$\int_{\mathbb R}f(x)\,d[x]=\sum_{n\in\mathbb Z}f(n).$$

### 定理 2 @119

对 $E\subseteq X$，外测度为
$$m_g^*(E)=\inf\{m_g(U\cap X):E\subseteq U,\ U\text{ 为开集}\}.$$
以下条件等价：

1. $E$ 是 Lebesgue-Stieltjes 可测集，且
   $$m_g(E)=\sup\{m_g(K):K\subseteq E,\ K\text{ 紧}\};$$
2. 对每个 $\varepsilon>0$，存在包含 $E$ 的开集 $U$，使 $m_g^*((U\cap X)\setminus E)<\varepsilon$；
3. 对每个 $\varepsilon>0$，存在包含于 $E$ 的闭集 $F$，使 $m_g^*(E\setminus F)<\varepsilon$；
4. 存在包含 $E$ 的 $G_\delta$ 集 $U$，使 $m_g^*(U\setminus E)=0$；
5. 存在包含于 $E$ 的 $F_\sigma$ 集 $H$，使 $m_g^*(E\setminus H)=0$。

### 定理 3 @120

设 $g$ 的全变差函数为 $h$，则 $m_g$ 的全变差测度为 $m_h$，记作 $|dg|$；当 $g$ 为实函数且 $g_\pm$ 为其正负变差函数时，
$$dg=dg_+-dg_-,\qquad |dg|=dg_++dg_-.$$
若 $g$ 在区间 $X$ 上递增或有界变差，且在 $X$ 内部右连续，则对存在 Lebesgue-Stieltjes 积分 $\int_X f\,dg$ 的函数 $f$，有
$$\left|\int_X f\,dg\right|\leq \int_X|f|\,|dg|\leq \sup_{x\in X}|f(x)|\,V_Xg.$$

### 例 3 @120

若 $g$ 是 $\mathbb R$ 上右连续的跳跃函数，令 $D$ 为其不连续点集，则 $|\mu_g|(\mathbb R\setminus D)=0$ 且 $|D|_1=0$，所以 $\mu_g$ 与 Lebesgue 测度互相奇异。

当 $X$ 分别为 $[a,b]$、$(a,b]$、$[a,b)$、$(a,b)$ 时，积分分别记为
$$\int_a^b f\,dg,\quad \int_{a+}^b f\,dg,\quad \int_a^{b-}f\,dg,\quad \int_{a+}^{b-}f\,dg.$$

### 例 4 @120

设 $\varphi$ 是 $[0,1]$ 上的 Cantor 函数，$K$ 是 Cantor 集。由于 $\varphi$ 在 $[0,1]\setminus K$ 的每个构成区间上为常数，且 $\varphi(0)=0,\ \varphi[0,1]=1$，有 $\varphi(K)=1$，从而
$$\int_0^1 f\,d\varphi=\int_K f\,d\varphi.$$

### 例 5 @120

设 $(\Omega,\mathcal F,P)$ 是概率空间，随机变量 $\xi$ 诱导概率测度 $\mu(B)=P\xi^{-1}(B)$。分布函数 $F(t)=P(\xi\leq t)$ 右连续递增，$F(-\infty)=0,F(+\infty)=1$，且 $dF(t)=\mu(dt)$、$P(a<\xi\leq b)=F(b)-F(a)$。此外，$\int_{\mathbb R}g(t)\,dF(t)=\int_\Omega g(\xi(\omega))P(d\omega)$。

令 $F_1(t)=P(\xi<t)$，则 $F_1$ 左连续递增，$P(a\leq\xi<b)=F_1(b)-F_1(a)$，且 $\int_{\mathbb R}g\,dF_1=\int_\Omega g(\xi(\omega))P(d\omega)$。特征函数为 $f(t)=\int_\Omega e^{\sqrt{-1}t\xi(\omega)}P(d\omega)=\int_{\mathbb R}e^{\sqrt{-1}tx}\,dF(x)$。

### 定理 4（分部积分）@121

设区间 $X$ 上无公共不连续点的有界变差函数 $g,h$ 在 $X$ 内部右连续，则
$$g\,dh+h\,dg=d(gh).$$
当 $f$ 是 $X$ 上有界 Borel 函数时，
$$\int_X fg\,dh+\int_X fh\,dg=\int_X f\,d(gh).$$

### 定理 5 @121

当 $g$ 是区间 $X$ 上绝对连续函数时，
$$\int_X f(x)\,dg(x)=\int_X f(x)g'(x)\,dx.$$

### 定理 6 @122

设有界变差函数列 $(g_n)_{n\geq0}$ 在区间 $X$ 内部都右连续，并在 $X$ 的端点或 $g_0$ 的连续点逐点收敛于 $g_0$。则对 $X$ 上有界连续函数 $f$，
$$\lim_{n\to\infty}\int_X f\,dg_n=\int_X f\,dg_0.$$
