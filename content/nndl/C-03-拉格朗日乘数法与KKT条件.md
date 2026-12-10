---
chapter: C
chapter_title: 数学优化
section: "C.3"
section_title: 拉格朗日乘数法与KKT条件
pages: "554–557"
---

拉格朗日乘数法（Lagrange multiplier）通过引入乘数，将约束与目标函数联系起来，用于推导最优性条件和构造对偶问题。

### 定义 (约束优化问题的标准形式) @554

约束优化问题可以表示为

$$\min_{\boldsymbol x}f(\boldsymbol x)\quad\text{s.t.}\quad h_m(\boldsymbol x)=0,\ m=1,\dots,M;\qquad g_n(\boldsymbol x)\le0,\ n=1,\dots,N,\tag{C.9}$$

其中 $h_m(\boldsymbol x)$ 为等式约束函数，$g_n(\boldsymbol x)$ 为不等式约束函数。这些函数的公共定义域为

$$\mathcal D=\mathrm{dom}(f)\cap\bigcap_{m=1}^{M}\mathrm{dom}(h_m)\cap\bigcap_{n=1}^{N}\mathrm{dom}(g_n)\subseteq\mathbb R^D,\tag{C.10}$$

其中 $\mathrm{dom}(f)$ 是函数 $f$ 的定义域。可行域还须满足所有约束，即

$$\mathcal F=\{\boldsymbol x\in\mathcal D\mid h_m(\boldsymbol x)=0,\ g_n(\boldsymbol x)\le0,\ \forall m,n\}.\tag{C.11}$$

### 定义 (等式约束的拉格朗日函数) @555

如果式 (C.9) 中只有等式约束，可以构造拉格朗日函数 $\Lambda(\boldsymbol x,\boldsymbol\lambda)$：

$$\Lambda(\boldsymbol x,\boldsymbol\lambda)=f(\boldsymbol x)+\sum_{m=1}^{M}\lambda_mh_m(\boldsymbol x),\tag{C.12}$$

其中 $\boldsymbol\lambda=[\lambda_1,\cdots,\lambda_M]^{\mathsf T}\in\mathbb R^M$ 为拉格朗日乘数向量，其元素没有符号限制。

### 命题 (等式约束的拉格朗日条件) @555

假设目标函数和约束函数连续可微，$\boldsymbol x^*$ 为局部最小解且位于公共定义域的内部，并且约束梯度 $\nabla h_1(\boldsymbol x^*),\dots,\nabla h_M(\boldsymbol x^*)$ 线性无关，则存在 $\boldsymbol\lambda^*$ 使 $(\boldsymbol x^*,\boldsymbol\lambda^*)$ 为拉格朗日函数的驻点。令 $\frac{\partial\Lambda}{\partial\boldsymbol x}=\boldsymbol 0$ 和 $\frac{\partial\Lambda}{\partial\boldsymbol\lambda}=\boldsymbol 0$，得到候选解满足的方程

$$\nabla f(\boldsymbol x)+\sum_{m=1}^{M}\lambda_m\nabla h_m(\boldsymbol x)=\boldsymbol 0,\tag{C.13}$$

$$h_m(\boldsymbol x)=0,\qquad \forall m=1,\cdots,M.\tag{C.14}$$

该方程组的解即为原始问题的可能解；因为驻点不一定是最小解，实际应用中需根据具体问题验证是否为最小解。

拉格朗日乘数法把一个有 $D$ 个变量和 $M$ 个等式约束的问题，转换为有 $D+M$ 个变量的函数求驻点问题。约束梯度线性无关是一种约束资格条件；如果缺少此类条件，局部最小解也可能不对应任何拉格朗日驻点。

### 定义 (一般约束的拉格朗日函数与主问题) @555

对式 (C.9) 定义的一般约束优化问题，其拉格朗日函数为

$$\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b)=f(\boldsymbol x)+\sum_{m=1}^{M}a_mh_m(\boldsymbol x)+\sum_{n=1}^{N}b_ng_n(\boldsymbol x),\tag{C.15}$$

其中 $\boldsymbol a=[a_1,\cdots,a_M]^{\mathsf T}$ 为等式约束的拉格朗日乘数，$\boldsymbol b=[b_1,\cdots,b_N]^{\mathsf T}$ 为不等式约束的拉格朗日乘数（也称 KKT 乘数）。

对固定的 $\boldsymbol x\in\mathcal D$，有

$$\sup_{\boldsymbol a\in\mathbb R^M,\ \boldsymbol b\ge0}\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b)=\begin{cases}f(\boldsymbol x),&\boldsymbol x\in\mathcal F,\\ +\infty,&\boldsymbol x\notin\mathcal F.\end{cases}\tag{C.16}$$

因此原约束优化问题（主问题，primal problem）的最优值可写为

$$p^*=\inf_{\boldsymbol x\in\mathcal D}\ \sup_{\boldsymbol a\in\mathbb R^M,\ \boldsymbol b\ge0}\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b).\tag{C.17}$$

这里用上确界和下确界，以涵盖最优值无法取得的情况。

### 命题 (拉格朗日对偶函数给出下界) @556

交换式 (C.17) 中求上下确界的顺序，可以构造原问题的下界，但通常不能保证等价。定义拉格朗日对偶函数为

$$\Gamma(\boldsymbol a,\boldsymbol b)=\inf_{\boldsymbol x\in\mathcal D}\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b).\tag{C.18}$$

$\Gamma(\boldsymbol a,\boldsymbol b)$ 是一个凹函数，即使 $f(\boldsymbol x)$ 是非凸的。

当 $\boldsymbol b\ge0$ 时，对于任意可行点 $\tilde{\boldsymbol x}\in\mathcal F$，有

$$\Gamma(\boldsymbol a,\boldsymbol b)=\inf_{\boldsymbol x\in\mathcal D}\Lambda(\boldsymbol x,\boldsymbol a,\boldsymbol b)\le\Lambda(\tilde{\boldsymbol x},\boldsymbol a,\boldsymbol b)\le f(\tilde{\boldsymbol x}),\tag{C.19}$$

于是

$$\Gamma(\boldsymbol a,\boldsymbol b)\le p^*,\tag{C.20}$$

即对偶函数为原问题最优值的下界。

### 定义 (拉格朗日对偶问题与弱、强对偶性) @556

优化拉格朗日对偶函数并得到原问题的最优下界，称为拉格朗日对偶问题（Lagrange dual problem）：

$$\sup_{\boldsymbol a,\boldsymbol b}\Gamma(\boldsymbol a,\boldsymbol b)\quad\text{s.t.}\quad\boldsymbol b\ge0.\tag{C.21–C.22}$$

由于对偶函数为凹函数，对偶问题为凸优化问题。令 $d^*$ 表示对偶问题的最优值，则有 $d^*\le p^*$，这个性质称为弱对偶性（weak duality）；如果 $d^*=p^*$，则称为强对偶性（strong duality）。

### 定义 (KKT 条件) @556

假设目标函数和约束函数可微、公共定义域为开集，当强对偶性成立且原问题和对偶问题分别取得最优解 $\boldsymbol x^*$ 和 $(\boldsymbol a^*,\boldsymbol b^*)$ 时，它们满足

$$\nabla f(\boldsymbol x^*)+\sum_{m=1}^{M}a_m^*\nabla h_m(\boldsymbol x^*)+\sum_{n=1}^{N}b_n^*\nabla g_n(\boldsymbol x^*)=\boldsymbol 0,\tag{C.23}$$

$$h_m(\boldsymbol x^*)=0,\qquad m=1,\cdots,M\tag{C.24}$$

$$g_n(\boldsymbol x^*)\le0,\qquad n=1,\cdots,N\tag{C.25}$$

$$b_n^*g_n(\boldsymbol x^*)=0,\qquad n=1,\cdots,N\tag{C.26}$$

$$b_n^*\ge0,\qquad n=1,\cdots,N\tag{C.27}$$

这 5 个条件称为 KKT 条件（Karush–Kuhn–Tucker condition），依次为驻点条件、等式可行性、不等式可行性、互补松弛和对偶可行性。

### 注 (KKT 条件的适用范围与 Slater 条件) @557

对于一般可微约束问题，在约束资格条件成立时，KKT 条件是局部最优的必要条件；对于可微凸优化问题，只要一组变量和乘数满足 KKT 条件，它们就是原问题和对偶问题的全局最优解。

凸优化中常用的 Slater 条件要求存在一个位于公共定义域内部的点，满足全部等式约束，并严格满足所有不等式约束。若最优值有限，该条件保证强对偶性以及对偶最优值可以取得。因此，对于满足 Slater 条件的可微凸优化问题，KKT 条件是最优性的充要条件。

### 注 (互补松弛条件的含义) @557

KKT 条件中尤需关注式 (C.26)，称为互补松弛（complementary slackness）条件：若 $g_n(\boldsymbol x^*)<0$，则 $b_n^*=0$；若 $b_n^*>0$，则必有 $g_n(\boldsymbol x^*)=0$。

处于边界上的约束也可能对应零乘数，因此不能仅凭乘数为零就断定该约束可以删除。
