---
chapter: 6
chapter_title: 非线性积分方程
section: "6.3"
section_title: 非线性 Volterra 型积分方程
pages: "163–168"
---

## 3 非线性 Volterra 型积分方程 @163

### 定义 (非线性 Volterra 型第二种积分方程) @163

考虑非线性 Volterra 型第二种积分方程

$$\varphi(x)=f(x)+\lambda\int_a^x F(x,y,\varphi(y))\,\mathrm{d}y, \tag{6.13}$$

其中函数 $f(x)$ 和 $F(x,y,u)$ 的假设条件同 §1 中的一样。

### 构造 (逐次逼近格式) @163

按照下面的迭代公式来构造函数序列 $\{\varphi_n(x)\}$：

$$\varphi_0(x)=f(x),\qquad \varphi_n(x)=f(x)+\lambda\int_a^x F(x,y,\varphi_{n-1}(y))\,\mathrm{d}y. \tag{6.14}$$

### 命题 (迭代序列的区间保持性) @163

当参数 $\lambda$ 适合条件

$$|\lambda|\leqslant\min\left(\frac{m_1-p}{M(b-a)},\ \frac{q-m_2}{M(b-a)}\right) \tag{6.15}$$

时，对一切自然数 $n$，$\varphi_n(x)$ 均满足不等式

$$p\leqslant\varphi_n(x)\leqslant q.$$

因此就保证了，按迭代公式 (6.14) 逐次确定出函数 $\varphi_n(x)$ 是可行的。

### 命题 (迭代增量的阶乘估计) @164

对任意正整数 $j$，有如下估计式：

$$|\varphi_j(x)-\varphi_{j-1}(x)|\leqslant M|\lambda|^jK^{j-1}\frac{(x-a)^j}{j!}.$$

### 命题 (对任意参数 λ 的收敛性) @164

对于任意参数 $\lambda$，级数

$$\varphi_0(x)+\sum_{j=1}^{\infty}[\varphi_j(x)-\varphi_{j-1}(x)]$$

在区间 $[a,b]$ 上绝对收敛和一致收敛，其和 $\varphi(x)$ 就是原先积分方程 (6.13) 的解。

### 命题 (解的唯一性与小参数存在唯一性) @164

积分方程 (6.13) 的解是唯一的。当参数 $\lambda$ 满足条件 (6.15) 时，非线性 Volterra 积分方程 (6.13) 存在着唯一的解，它可利用逐次迭代公式 (6.14) 而得到。

### 命题 (零次近似的推广) @164

零次近似 $\varphi_0(x)$ 可取满足条件 $p\leqslant\varphi_0(x)\leqslant q$ 的任意连续函数，上述结论依然成立。

### 例 2 (Volterra 方程的近似解) @164

求方程

$$\varphi(x)=x+\lambda\int_0^x\{1+x[\varphi(y)]^2\}\,\mathrm{d}y$$

的近似解。取零次近似 $\varphi_0(x)=x$，得

$$\varphi_1(x)=x+\lambda\int_0^x(1+xy^2)\,\mathrm{d}y=(1+\lambda)x+\frac{\lambda}{3}x^4,$$

$$\varphi_2(x)=x+\lambda\int_0^x\{1+x[(1+\lambda)y+\tfrac{\lambda}{3}y^4]^2\}\,\mathrm{d}y=(1+\lambda)x+\frac{\lambda}{3}(1+\lambda)^2x^4+\frac{\lambda^2}{9}(1+\lambda)x^7+\frac{\lambda^3}{81}x^{10},$$

等等。

### 例 3 (积分方程的精确解) @165

求解积分方程

$$\varphi(x)=\lambda\int_0^x\{1+[\varphi(y)]^2\}\,\mathrm{d}y.$$

取零次近似 $\varphi_0(x)=0$，逐次逼近得

$$\varphi_1(x)=\lambda x,\qquad \varphi_2(x)=\lambda x+\frac{\lambda^3}{3}x^3,\qquad \varphi_3(x)=\lambda x+\frac{\lambda^3}{3}x^3+\frac{2}{3\cdot5}(\lambda x)^5+\frac{1}{7\cdot9}(\lambda x)^7,$$

依次类推。该积分方程的解为

$$\varphi(x)=\operatorname{tg}\lambda x.$$

### 定义 (非线性 Volterra 型第一种积分方程) @166

再考虑非线性 Volterra 型第一种积分方程

$$\int_a^x F(x,y,\varphi(y))\,\mathrm{d}y=f(x), \tag{6.16}$$

其中 $\varphi(x)$ 是 $x\in[a,b]$ 的未知函数，而 $f(x)$ 和 $F(x,y,u)$ 是其变元的已知函数。

### 命题 (可解的必要条件与光滑性假设) @166

显然，要使积分方程 (6.16) 有解，必须

$$f(a)=0. \tag{6.17}$$

下面恒假定这条件满足。假设 $f(x)$ 和 $F(x,y,u)$ 是变量 $a\leqslant x,y\leqslant b$、$p\leqslant u\leqslant q$ 的已知连续函数，它们分别具有连续的一阶导数和一阶偏导数，这里 $p$ 和 $q$ 是给定的常数。为使 (6.16) 确实是关于 $\varphi(x)$ 的积分方程，假设

$$F'_u(x,y,u)\neq0.$$

### 命题 (等价方程 (6.18)) @166

对积分方程 (6.16) 两边关于 $x$ 求导，就得出满足方程 (6.16) 的函数 $\varphi(x)$ 也满足

$$F(x,x,\varphi(x))+\int_a^x F'_x(x,y,\varphi(y))\,\mathrm{d}y=f'(x). \tag{6.18}$$

反之，由条件 (6.17)，也容易知道满足方程 (6.18) 的函数 $\varphi(x)$ 也必满足原先的积分方程 (6.16)。这样，在条件 (6.17) 下，积分方程 (6.16) 和方程 (6.18) 两者是等价的。

### 命题 (二阶微分积分方程 (6.19)) @166

再进一步假设函数 $f(x)$ 和 $F(x,y,u)$ 关于变量 $x$ 有二阶连续导数和偏导数，则满足方程 (6.18) 的函数 $\varphi(x)$ 和它的导数 $\varphi'(x)$ 也满足下面的非线性微分积分方程

$$2F'_x(x,x,\varphi(x))+F'_y(x,x,\varphi(x))+F'_u(x,x,\varphi(x))\varphi'(x)+\int_a^x F''_{xx}(x,y,\varphi(y))\,\mathrm{d}y=f''(x). \tag{6.19}$$

### 命题 (根条件与一阶方程 (6.21)) @166

由于假设 $F'_u(x,y,u)\neq0$（$a\leqslant x,y\leqslant b$，$p\leqslant u\leqslant q$），而且方程

$$F(a,a,u_0)=f'(a) \tag{6.20}$$

至少有一个根 $u_0$，$p\leqslant u_0\leqslant q$，于是非线性微分积分方程 (6.19) 可写为

$$\varphi'(x)=\frac{f''(x)-2F'_x(x,x,\varphi(x))-F'_y(x,x,\varphi(x))}{F'_u(x,x,\varphi(x))}-\int_a^x\frac{F''_{xx}(x,y,\varphi(y))}{F'_u(x,x,\varphi(x))}\,\mathrm{d}y. \tag{6.21}$$

### 命题 (等价的第二种 Volterra 方程 (6.22)) @167

对 (6.21) 的两端积分，并记 $\varphi(a)=u_0$，就得出满足积分方程 (6.18) 的函数 $\varphi(x)$ 也满足积分方程

$$\varphi(x)=u_0+\int_a^x\frac{f''(t)-2F'_x(t,t,\varphi(t))-F'_y(t,t,\varphi(t))}{F'_u(t,t,\varphi(t))}\,\mathrm{d}t-\int_a^x\int_a^t\frac{F''_{xx}(t,y,\varphi(y))}{F'_u(t,t,\varphi(t))}\,\mathrm{d}y\,\mathrm{d}t. \tag{6.22}$$

反之，若有函数 $\varphi(x)$ 满足方程 (6.22)，则显然 $\varphi(a)=u_0$，再对它两端关于 $x$ 求导，即得 (6.21)；方程 (6.21) 也即方程 (6.19)，而由 (6.19) 利用条件 (6.20) 和 (6.17)（原书此处误印作 (6.7)）可推得 (6.16)。这样一来，满足非线性积分方程 (6.22) 的函数 $\varphi(x)$ 最后终于满足原先的积分方程 (6.16)。

### 命题 (第一种方程化为第二种方程的总结与唯一性) @167

在一定的假设条件下，关于非线性 Volterra 型第一种积分方程 (6.16) 的求解可化为与其等价的非线性 Volterra 型第二种积分方程 (6.22) 的求解。如果再假设函数 $F(x,y,u)$ 的一阶偏导数和关于 $x$ 的二阶偏导数对变量 $u$ 满足 Lipschitz 条件，则对积分方程 (6.22) 就可应用逐次逼近法求解。当然，由于积分方程 (6.22) 中既有单积分，又有重积分，用逐次逼近法求解的论述过程同本节开头所讲的稍有些不同，但没有实质性的差异。此外，对应于根 $u_0$，如果量 $x-a$ 适当小，积分方程 (6.22) 的解是唯一的；按上所述，这个唯一的解当然也是原先积分方程 (6.16) 的唯一解。

### 注 (非线性积分微分方程) @167

利用上面关于方程 (6.16) 的求解方法，也可以仿此讨论形如

$$\int_a^x F(x,y,\varphi(y),\varphi'(y))\,\mathrm{d}y=f(x)$$

的非线性积分微分方程的求解。

### 注 (推广到 Volterra 积分方程组) @168

前面的一系列结果可以不难推广到非线性 Volterra 积分方程组的情形。
