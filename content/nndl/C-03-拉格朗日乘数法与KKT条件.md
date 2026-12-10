---
chapter: C
chapter_title: 数学优化
section: "C.3"
section_title: 拉格朗日乘数法与KKT条件
pages: "554–557"
---

拉格朗日乘数法（Lagrange multiplier）通过引入乘数，把约束与目标函数联系起来，用于推导最优性条件和构造对偶问题。

### 定义 (约束优化标准形式) @554

约束优化问题可以表示为

$$\min_{\boldsymbol x}f(\boldsymbol x)\quad\text{s.t.}\quad h_m(\boldsymbol x)=0,\ m=1,\dots,M;\qquad g_n(\boldsymbol x)\le0,\ n=1,\dots,N,\tag{C.9}$$

其中 $h_m$ 为等式约束函数，$g_n$ 为不等式约束函数。

### 定义 (公共定义域) @554

各函数的公共定义域为

$$\mathcal D=\mathrm{dom}(f)\cap\bigcap_{m=1}^{M}\mathrm{dom}(h_m)\cap\bigcap_{n=1}^{N}\mathrm{dom}(g_n)\subseteq\mathbb R^D,\tag{C.10}$$

其中 $\mathrm{dom}(f)$ 是 $f$ 的定义域。

### 定义 (可行域) @554

可行域还须满足全部约束：

$$\mathcal F=\{\boldsymbol x\in\mathcal D\mid h_m(\boldsymbol x)=0,\ g_n(\boldsymbol x)\le0,\ \forall m,n\}.\tag{C.11}$$

## C.3.1 等式约束优化问题 @555

### 定义 (等式约束的拉格朗日函数) @555

若式 (C.9) 只有等式约束，可构造拉格朗日函数 $\Lambda(\boldsymbol x,\boldsymbol\lambda)$：

$$\Lambda(\boldsymbol x,\boldsymbol\lambda)=f(\boldsymbol x)+\sum_{m=1}^{M}\lambda_mh_m(\boldsymbol x),\tag{C.12}$$

其中 $\boldsymbol\lambda\in\mathbb R^M$ 为拉格朗日乘数向量，其元素没有符号限制。

### 命题 (等式约束的拉格朗日条件) @555

设目标与约束函数连续可微，$\boldsymbol x^*$ 为位于公共定义域内部的局部最小解，且约束梯度 $\nabla h_1(\boldsymbol x^*),\cdots,\nabla h_M(\boldsymbol x^*)$ 线性无关，则存在 $\boldsymbol\lambda^*$ 使

$$\nabla f(\boldsymbol x)+\sum_{m=1}^{M}\lambda_m\nabla h_m(\boldsymbol x)=\boldsymbol 0,\tag{C.13}$$

$$h_m(\boldsymbol x)=0,\qquad \forall m=1,\cdots,M.\tag{C.14}$$

### 注 (拉格朗日乘数法的作用) @555

该方法把 $D$ 个变量、$M$ 个等式约束的问题转化为 $D+M$ 个变量的函数求驻点问题。驻点不一定是解，需按具体问题验证最小性。

### 注 (约束资格条件) @555

约束梯度线性无关是一种约束资格条件；缺少此类条件时，局部最小解也可能不对应任何拉格朗日驻点。

## C.3.2 不等式约束优化问题 @555

### 定义 (一般约束的拉格朗日函数) @555

一般约束问题的拉格朗日函数为

$$\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b)=f(\boldsymbol x)+\sum_{m=1}^{M}a_mh_m(\boldsymbol x)+\sum_{n=1}^{N}b_ng_n(\boldsymbol x),\tag{C.15}$$

其中 $\boldsymbol a$ 为等式约束乘数，$\boldsymbol b$ 为不等式约束乘数，也称 KKT 乘数。

### 命题 (拉格朗日函数的上确界) @555

固定 $\boldsymbol x\in\mathcal D$ 时，

$$\sup_{\boldsymbol a\in\mathbb R^M,\ \boldsymbol b\ge0}\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b)=\begin{cases}f(\boldsymbol x),&\boldsymbol x\in\mathcal F,\\ +\infty,&\boldsymbol x\notin\mathcal F.\end{cases}\tag{C.16}$$

### 定义 (主问题) @555

原约束优化问题称为主问题（primal problem），其最优值可写为

$$p^*=\inf_{\boldsymbol x\in\mathcal D}\ \sup_{\boldsymbol a\in\mathbb R^M,\ \boldsymbol b\ge0}\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b).\tag{C.17}$$

用上下确界是为了涵盖最优值无法取得的情形。

### 定义 (拉格朗日对偶函数) @556

拉格朗日对偶函数定义为

$$\Gamma(\boldsymbol a,\boldsymbol b)=\inf_{\boldsymbol x\in\mathcal D}\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b).\tag{C.18}$$

它是凹函数，即使 $f(\boldsymbol x)$ 是非凸的。

### 命题 (对偶函数是原问题最优值的下界) @556

当 $\boldsymbol b\ge0$ 时，对任意可行点 $\tilde{\boldsymbol x}\in\mathcal F$ 有

$$\Gamma(\boldsymbol a,\boldsymbol b)=\inf_{\boldsymbol x\in\mathcal D}\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b)\le\Lambda(\tilde{\boldsymbol x},\boldsymbol a,\boldsymbol b)\le f(\tilde{\boldsymbol x}),\tag{C.19}$$

因此

$$\Gamma(\boldsymbol a,\boldsymbol b)\le p^*.\tag{C.20}$$

### 定义 (拉格朗日对偶问题) @556

优化对偶函数以得到原问题的最优下界，称为拉格朗日对偶问题（Lagrange dual problem）：

$$\sup_{\boldsymbol a,\boldsymbol b}\Gamma(\boldsymbol a,\boldsymbol b)\tag{C.21}$$

$$\text{s.t.}\quad\boldsymbol b\ge0.\tag{C.22}$$

对偶函数为凹函数，故对偶问题是凸优化问题。

### 定义 (弱对偶与强对偶) @556

令 $d^*$ 为对偶问题的最优值，则 $d^*\le p^*$ 称为弱对偶性（weak duality）；$d^*=p^*$ 称为强对偶性（strong duality）。

### 定义 (KKT 条件) @556

KKT 条件（Karush–Kuhn–Tucker condition）是驻点条件、等式可行性、不等式可行性、互补松弛和对偶可行性五组条件的合称。

### 命题 (KKT 的驻点条件) @556

强对偶性成立、原问题与对偶问题分别取得最优解 $\boldsymbol x^*$ 和 $(\boldsymbol a^*,\boldsymbol b^*)$ 时，

$$\nabla f(\boldsymbol x^*)+\sum_{m=1}^{M}a_m^*\nabla h_m(\boldsymbol x^*)+\sum_{n=1}^{N}b_n^*\nabla g_n(\boldsymbol x^*)=\boldsymbol 0.\tag{C.23}$$

### 命题 (KKT 的原始可行性) @556

最优解同时满足

$$h_m(\boldsymbol x^*)=0,\qquad m=1,\cdots,M,\tag{C.24}$$

$$g_n(\boldsymbol x^*)\le0,\qquad n=1,\cdots,N.\tag{C.25}$$

### 命题 (KKT 的互补松弛条件) @556

互补松弛条件为

$$b_n^*g_n(\boldsymbol x^*)=0,\qquad n=1,\cdots,N.\tag{C.26}$$

### 命题 (KKT 的对偶可行性) @556

对偶可行性要求

$$b_n^*\ge0,\qquad n=1,\cdots,N.\tag{C.27}$$

### 注 (互补松弛的含义) @557

若 $g_n(\boldsymbol x^*)<0$ 则 $b_n^*=0$；若 $b_n^*>0$ 则必有 $g_n(\boldsymbol x^*)=0$。边界上的约束也可能对应零乘数，故不能仅凭乘数为零断定该约束可以删除。

### 注 (KKT 的必要性) @557

对一般可微约束问题，在约束资格条件成立时，KKT 条件是局部最优的必要条件。

### 注 (凸问题的 KKT 充分性) @557

对可微凸优化问题，只要一组变量与乘数满足 KKT 条件，它们就是原问题和对偶问题的全局最优解。

### 定义 (Slater 条件) @557

Slater 条件要求存在一个位于公共定义域内部的点，满足全部等式约束，并严格满足所有不等式约束。

### 注 (Slater 条件下的充要性) @557

若最优值有限，Slater 条件保证强对偶性且对偶最优值可以取得；因此对满足该条件的可微凸优化问题，KKT 条件是最优性的充要条件。
