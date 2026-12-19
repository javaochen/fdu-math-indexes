---
chapter: 6
chapter_title: 非线性积分方程
section: "6.1"
section_title: 非线性第二种 Fredholm 型积分方程
pages: "156–161"
---

## 1 非线性第二种 Fredholm 型积分方程 @156

### 定义 (非线性第二种 Fredholm 型积分方程) @156

考虑以下非线性 Fredholm 型第二种积分方程

$$\varphi(x)=f(x)+\lambda\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y, \tag{6.1}$$

其中 $\lambda$ 是参数，$\varphi(x)$ 是变量 $x\in[a,b]$ 的未知函数。假设：

1) $f(x)$ 是定义在区间 $[a,b]$ 上的已知连续实函数；

2) $F(x,y,u)$ 是实变量 $x,y\in[a,b]$ 和实变量 $u\in[p,q]$ 的已知连续实函数，它关于变量 $u$ 还满足 Lipschitz 条件

$$|F(x,y,u_1)-F(x,y,u_2)|\leqslant K|u_1-u_2|, \tag{6.2}$$

这里 $K>0$ 是常数，$p$ 和 $q$ 皆是给定的实数。

### 命题 (数据界与区间条件) @156

存在常数 $m_1,m_2$ 和正常数 $M$，使

$$m_1\leqslant f(x)\leqslant m_2,\qquad |F(x,y,u)|\leqslant M.$$

在此还假设

$$p<m_1\leqslant m_2<q. \tag{6.3}$$

### 构造 (逐次逼近序列) @157

按下列迭代公式作出函数序列 $\{\varphi_n(x)\}$：

$$\varphi_0(x)=f(x),\qquad \varphi_n(x)=f(x)+\lambda\int_a^b F(x,y,\varphi_{n-1}(y))\,\mathrm{d}y\quad(n\geqslant1). \tag{6.4}$$

显然有 $p\leqslant\varphi_0(x)\leqslant q$。

### 命题 (迭代序列的区间保持性) @157

若 $\varphi_{n-1}(x)$ 满足 $p\leqslant\varphi_{n-1}(x)\leqslant q$，则

$$|\varphi_n(x)-f(x)|\leqslant|\lambda|\int_a^b|F(x,y,\varphi_{n-1}(y))|\,\mathrm{d}y\leqslant|\lambda|M(b-a).$$

如果选取参数 $\lambda$ 适合条件

$$|\lambda|\leqslant\min\left(\frac{m_1-p}{M(b-a)},\ \frac{q-m_2}{M(b-a)}\right),$$

则对任何正整数 $n$，由关系式 (6.4) 逐次作出的 $\varphi_n(x)$ 均满足不等式

$$p\leqslant\varphi_n(x)\leqslant q. \tag{6.5}$$

这样就保证了由迭代关系式 (6.4) 确实可以从 $\varphi_0(x)=f(x)$ 出发依次作出函数序列 $\{\varphi_n(x)\}$ 来。

### 命题 (迭代增量的估计) @157

利用假设条件 (6.2)，有

$$|\varphi_j(x)-\varphi_{j-1}(x)|\leqslant K|\lambda|\int_a^b|\varphi_{j-1}(y)-\varphi_{j-2}(y)|\,\mathrm{d}y. \tag{6.6}$$

由 $|\varphi_1(x)-\varphi_0(x)|\leqslant|\lambda|M(b-a)$ 递推可知，对一切正整数 $j$，

$$|\varphi_j(x)-\varphi_{j-1}(x)|\leqslant MK^{j-1}|\lambda|^j(b-a)^j.$$

### 命题 (小参数下迭代序列的收敛性) @158

当

$$K|\lambda|(b-a)<1 \tag{6.7}$$

时，级数 $\sum_{j=1}^{\infty}K^{j-1}|\lambda|^j(b-a)^j$ 收敛，所以级数 $\sum_{j=1}^{\infty}[\varphi_j(x)-\varphi_{j-1}(x)]$ 绝对收敛和一致收敛。于是函数序列 $\{\varphi_n(x)\}$ 一致收敛，设极限函数为 $\varphi(x)$。函数 $\varphi(x)$ 连续，且由 (6.5) 仍有 $p\leqslant\varphi(x)\leqslant q$；在关系式 (6.4) 两端取 $n\to\infty$ 的极限，可知 $\varphi(x)$ 就是非线性积分方程 (6.1) 的解。

### 命题 (条件 (6.7) 下解的唯一性) @158

在满足条件 (6.7) 的情况下，积分方程 (6.1) 的解必定是唯一的。也就是说，若 $\varphi(x)$ 和 $\psi(x)$ 都是方程 (6.1) 的解，则

$$\varphi(x)=\psi(x),\qquad x\in[a,b].$$

### 命题 (小参数存在唯一性) @159

当

$$|\lambda|<\min\left(\frac{m_1-p}{M(b-a)},\ \frac{q-m_2}{M(b-a)},\ \frac{1}{K(b-a)}\right)$$

时，非线性积分方程 (6.1) 存在着唯一的解，这个解可由逐次逼近法按迭代公式 (6.4) 而得到。

### 命题 (零次近似的推广) @159

在应用逐次逼近法时，如果解的零次近似 $\varphi_0(x)$ 不取为 $f(x)$，而取为满足条件

$$p\leqslant\varphi_0(x)\leqslant q$$

的任意连续函数，上述结论也成立。

### 定义 (特征函数) @159

考虑非线性积分方程 (6.1) 的如下情形：

$$\varphi(x)=\lambda\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y. \tag{6.8}$$

这个方程可能有依赖于参数 $\lambda$ 的非零解。我们在第二章中曾指出，在具有非奇异核的线性方程情形，仅当 $\lambda$ 是特征值时，方程才可能存在非零解。方程 (6.8) 所对应于值 $\lambda$ 的非零解也称为**特征函数**。

### 命题 (零特征值对应的特征函数与零解) @159

把方程 (6.8) 写成

$$\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y=\mu\varphi(x),$$

于是使得

$$\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y=0$$

的函数 $\varphi(x)$ 就是对应于 $\mu=0$ 的特征函数。如果

$$\int_a^b F(x,y,0)\,\mathrm{d}y=0,$$

则 $\varphi(x)=0$ 是一个与 $\lambda$ 值无关的特征函数。

### 例 1 (求积分方程的近似解与解的界) @159

求积分方程

$$\int_0^1(x+y)^{\frac12}\sqrt{\varphi(y)}\,\mathrm{d}y=\varphi(x)$$

的近似解，并求出 $\varphi(x)$ 的界。

由迭代 $\varphi_n(x)=\int_0^1(x+y)^{\frac12}[\varphi_{n-1}(y)]^{\frac12}\,\mathrm{d}y$（取正常数零次近似 $\varphi_0(x)=C>0$，其中 $C=\left[\frac{4}{15}(2^{\frac52}-2)\right]^2$）得到的近似解序列 $\{\varphi_n(x)\}$ 都是正函数，一次近似为

$$\varphi_1(x)=\frac{2}{3}C^{\frac12}\left[(1+x)^{\frac32}-x^{\frac32}\right].$$

原方程的解 $\varphi(x)$ 满足上下界估计

$$\frac{4}{9}\left[(1+x)^{\frac32}-x^{\frac32}\right]\leqslant\varphi(x)\leqslant\frac{4}{9}\left(2^{\frac32}-1\right)\left[(1+x)^{\frac32}-x^{\frac32}\right]\qquad(0\leqslant x\leqslant1).$$

又 $\varphi(x)=0$ 也是这方程的解；由于现在不涉及 $\lambda$ 值的取值问题，所以一般来说，解的唯一性不成立。

### 注 (非线性 Fredholm 型第一种积分方程) @161

对于非线性 Fredholm 型第一种积分方程

$$\int_a^b F(x,y,\varphi(y))\,\mathrm{d}y=f(x) \tag{6.9}$$

的求解问题要复杂得多，可以说，这是一个还有待于继续深入研究的问题，在这里不予讨论。在此只指出如下一点：如果用关系式

$$\varphi_n(x)=\varphi_{n-1}(x)+\mu\left[\int_a^b F(x,y,\varphi_{n-1}(y))\,\mathrm{d}y-f(x)\right]$$

定出函数序列 $\{\varphi_n(x)\}$，其中 $\mu$ 是引进的任意参数，则即使这个序列一致收敛，从而极限函数满足方程 (6.9)，但这个解不是唯一的，它依赖于所采用的 $\mu$ 值。
