---
chapter: 3
chapter_title: 积分方程组
section: "3.2"
section_title: Fredholm 积分方程组
pages: "62–66"
---

## 2 Fredholm 积分方程组 @62

### 定义 (Fredholm 积分方程组) @62

在应用上常会遇到如下形式的 Fredholm 积分方程组：

$$\varphi_j(x)-\lambda\sum_{l=1}^n\int_a^b K_{jl}(x,s)\varphi_l(s)\,\mathrm{d}s=f_j(x)\qquad(j=1,\cdots,n), \tag{3.1}$$

其中 $K_{jl}(x,s)$ 和 $f_j(x)$ ($j,l=1,\cdots,n$) 都是平方绝对可积的已知函数；而 $\varphi_1(x),\cdots,\varphi_n(x)$ 是未知函数。

### 定义 (Fredholm 积分方程组的向量形式与核) @62

引进记号

$$\varphi(x)=(\varphi_1(x),\cdots,\varphi_n(x)),\qquad K(x,s)=\begin{pmatrix}K_{11}(x,s)&K_{12}(x,s)&\cdots&K_{1n}(x,s)\\ K_{21}(x,s)&K_{22}(x,s)&\cdots&K_{2n}(x,s)\\ \cdots\cdots\cdots\cdots\cdots\cdots\cdots\\ K_{n1}(x,s)&K_{n2}(x,s)&\cdots&K_{nn}(x,s)\end{pmatrix},$$

$$f(x)=(f_1(x),\cdots,f_n(x)),$$

则积分方程组 (3.1) 可以写成向量形式的积分方程：

$$N\varphi\equiv\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x). \tag{3.2}$$

矩阵 $K(x,s)$ 称为向量方程 (3.2) 或方程组 (3.1) 的**核**。向量方程 (3.2) 也称为 **Fredholm 积分方程**；方程组 (3.1) 称为 **Fredholm 积分方程组**。前面有关一个 Fredholm 积分方程的已知结果，几乎不需作任何改变，就可移植到向量方程 (3.2) 上。

### 定义 (积分方程组的解) @62

积分方程组 (3.1)（或同样地向量方程 (3.2)）的一个**解**，是指 $n$ 个函数 $\varphi_1(x),\cdots,\varphi_n(x)$（或同样地是指向量 $\varphi(x)=(\varphi_1,\cdots,\varphi_n)$），把它们代入方程组 (3.1)（或同样地代入向量方程 (3.2)），就得到一组恒等式。

### 定义 (共轭向量方程与共轭方程组) @63

方程

$$N^*\psi\equiv\psi(x)-\overline{\lambda}\int_a^b K^*(x,s)\psi(s)\,\mathrm{d}s=g(x) \tag{3.3}$$

称为方程 (3.2) 的**共轭向量方程**，其中 $\psi(x)$ 是未知向量，$g(x)$ 是已知向量，而

$$K^*(x,s)=\overline{K^T(s,x)}.$$

这里 $K^T$ 表示 $K$ 的转置矩阵。与向量方程 (3.3) 相应的数量形式方程组是

$$\psi_j(x)-\overline{\lambda}\sum_{l=1}^n\int_a^b\overline{K_{lj}(s,x)}\,\psi_l(s)\,\mathrm{d}s=g_j(x)\qquad(j=1,\cdots,n),$$

它就是积分方程组 (3.1) 的**共轭方程组**。

### 命题 (共轭算子的数量积恒等式) @63

容易验证，对于任意两个可积向量 $\varphi(x)$ 和 $\psi(x)$，有以下等式成立：

$$(N\varphi,\psi)=(\varphi,N^*\psi).$$

### 命题 (齐次向量方程与共轭齐次方程的线性无关解) @64

对于每个 $\lambda$ 值，齐次向量方程 $N\varphi=0$ 只有有限个线性无关解（向量），与它相共轭的齐次向量方程 $N^*\psi=0$ 也有同样个数的线性无关解（向量）。

### 命题 (向量方程的 Fredholm 择一定理) @64

如果齐次向量方程 $N\varphi=0$ 没有非零解，则向量方程 $N\varphi=f$ 对于任何右端的向量 $f(x)$ 都是唯一可解的；如果齐次向量方程 $N\varphi=0$ 有 $\nu$ 个非零解（向量），则当且仅当向量 $f(x)$ 适合以下条件

$$(f,\psi^{(j)})=0\qquad(j=1,\cdots,\nu) \tag{3.4}$$

时，向量方程 $N\varphi=f(x)$ 才是可解的，这里 $\psi^{(1)}(x),\cdots,\psi^{(\nu)}(x)$ 是共轭齐次向量方程 $N^*\psi=0$ 的所有线性无关解。

### 定义 (解核矩阵) @64

当 $\nu=0$ 时，即齐次向量方程 $N\varphi=0$ 没有非零解，则存在着向量方程 (3.2) 或核矩阵 $K(x,s)$ 的**解核矩阵** $\Gamma(x,s;\lambda)$，非齐次向量方程 $N\varphi=f(x)$ 的唯一解（向量）可以用它表为

$$\varphi(x)=f(x)+\lambda\int_a^b\Gamma(x,s;\lambda)f(s)\,\mathrm{d}s. \tag{3.5}$$

### 命题 (解核矩阵的逐次逼近) @64

当 $|\lambda|$ 充分小时，解核矩阵 $\Gamma(x,s;\lambda)$ 总可用逐次逼近法作出。

### 命题 (共轭方程的解核矩阵与解) @64

把矩阵 $\Gamma(x,s;\lambda)$ 转置，交换变量 $x,s$ 的位置，并且加共轭符号而得到的矩阵

$$\Gamma^*(x,s;\lambda)=\overline{\Gamma^T(s,x;\lambda)}$$

就是共轭向量方程 (3.3) 或核矩阵 $K^*(x,s)$ 的解核矩阵；因而，向量方程 $N^*\psi=g(x)$ 的解（向量）可由下面的公式

$$\psi(x)=g(x)+\overline{\lambda}\int_a^b\Gamma^*(x,s;\lambda)g(s)\,\mathrm{d}s$$

表示之。

### 定义 (广义解核矩阵) @64

在 $\nu>0$ 的情形，即齐次向量方程 $N\varphi=0$ 和 $N^*\psi=0$ 都有非零解（向量）的情形，存在着**广义解核矩阵**，我们仍然用 $\Gamma(x,s;\lambda)$ 表示之。这时，仅当条件 (3.4) 满足时，由式 (3.5) 所确定的向量 $\varphi(x)$ 才是向量方程 $N\varphi=f(x)$ 的一个解。

### 注 (积分区域推广) @64

正如我们在上一章 §7 中所指出的，这一节的结果可以推广到积分是展布在区域或曲面或曲线上的情形。

### 构造 (把 Fredholm 积分方程组归结为单个积分方程) @65

用 Fredholm 本人所提出的下述简单方法，可把积分方程组 (3.1) 归结为一个普通的数量积分方程，其积分路径由 $n$ 个同样的区间所构成。为叙述简单起见，以 $n=2$ 的情形说明之。考虑积分方程组

$$\begin{aligned}\varphi_1(x)&=f_1(x)+\lambda\int_a^b[K_{11}(x,s)\varphi_1(x)+K_{12}(x,s)\varphi_2(s)]\,\mathrm{d}s,\\ \varphi_2(x)&=f_2(x)+\lambda\int_a^b[K_{21}(x,s)\varphi_1(s)+K_{22}(x,s)\varphi_2(s)]\,\mathrm{d}s.\end{aligned} \tag{3.6}$$

为了把它们归结为一个方程，取两份区间 $[a,b]$ 作为积分方程的基本区间，这两份区间相互间无联系。若点 $M$ 在第一份区间上，则 $f(M)=f_1(M)$；若点 $M$ 在第二份区间上，则 $f(M)=f_2(M)$。类似地定义 $\varphi(M)=\varphi_1(M)$（当点 $M$ 在第一份区间上），$\varphi(M)=\varphi_2(M)$（当点 $M$ 在第二份区间上）。对核 $K(M,M_1)$ 按点 $M$、$M_1$ 所在的区间分段确定：当点 $M,M_1$ 都在第一份区间上时，$K(M,M_1)=K_{11}(M,M_1)$；当点 $M$ 在第一份区间上、点 $M_1$ 在第二份区间上时，$K(M,M_1)=K_{12}(M,M_1)$；当点 $M$ 在第二份区间上、点 $M_1$ 在第一份区间上时，$K(M,M_1)=K_{21}(M,M_1)$；当点 $M,M_1$ 都在第二份区间上时，$K(M,M_1)=K_{22}(M,M_1)$。

这时，方程组 (3.6) 就归结为如下一个积分方程，其积分基本区间 $J$ 是由两份线段 $[a,b]$ 组成的：

$$\varphi(M)=f(M)+\lambda\int_J K(M,M_1)\varphi(M_1)\,\mathrm{d}\omega_{M_1},$$

积分是对两份区间 $[a,b]$ 都取的，这里 $\mathrm{d}\omega_{M_1}=\mathrm{d}s$。

### 注 (积分路径为 n 个分离线段) @66

在上一章已说过，若变点经过的不是一个区间，而是 $n$ 个分离的线段，Fredholm 的诸结果是完全不变的。
