---
chapter: 2
chapter_title: 第二种 Fredholm 型积分方程
section: "2.1"
section_title: 应用逐次迫近法解第二种 Fredholm 积分方程
pages: "12–21"
---

### 定义 (第二种 Fredholm 积分方程) @12

考察如下形式的第二种 Fredholm 积分方程

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x), \tag{2.1}$$

其中 $\varphi(x)$ 是未知函数，$\lambda$ 是参数，自由项 $f(x)$ 是 $[a,b]$ 上的平方绝对可积函数，即存在正常数 $D$，使

$$\int_a^b |f(x)|^2\,\mathrm{d}x=D^2. \tag{2.2}$$

同时假设核 $K(x,s)$ 不仅关于两个变量 $x,s$ 平方绝对可积，而且核的绝对值平方对于单变量的积分是一个有界函数，即存在正常数 $C_1$，使下列积分有界：

$$\int_a^b |K(x,s)|^2\,\mathrm{d}s<C_1^2. \tag{2.3}$$

### 构造 (逐次迫近法与近似解序列) @12

将方程 (2.1) 写成

$$\varphi(x)=f(x)+\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s, \tag{2.4}$$

取零次近似解 $\varphi_0(x)=f(x)$，并按下式逐次定义近似解：

$$\varphi_{n+1}(x)=f(x)+\lambda\int_a^b K(x,s)\varphi_n(s)\,\mathrm{d}s. \tag{2.5}$$

若所得近似解序列一致收敛于某极限，则这个极限函数就是方程 (2.1) 的解；若极限不存在，则应用逐次迫近法无意义。

### 构造 (近似解的迭核展开) @13

记

$$K_2(x,s)=\int_a^b K(x,t)K(t,s)\,\mathrm{d}t,$$

则近似解可写成

$$\varphi_n(x)=f(x)+\sum_{m=1}^n\lambda^m\int_a^b K_m(x,s)f(s)\,\mathrm{d}s, \tag{2.6}$$

其中 $K_m(x,s)$ 由递推关系 (2.7) 确定。

### 定义 (m 次迭核) @14

函数 $K_m(x,s)$ 称为核 $K(x,s)$ 的 **$m$ 次迭核**，其递推定义为

$$K_1(x,s)=K(x,s),\qquad K_m(x,s)=\int_a^b K(x,t)K_{m-1}(t,s)\,\mathrm{d}t. \tag{2.7}$$

### 命题 (迭核的分解公式) @14

对任意小于 $m$ 的自然数 $r$，迭核满足

$$K_m(x,s)=\int_a^b K_r(x,t)K_{m-r}(t,s)\,\mathrm{d}t, \tag{2.8}$$

并且

$$K_m(x,s)=\int_a^b\cdots\int_a^b K(x,t_1)K(t_1,t_2)\cdots K(t_{m-1},s)\,\mathrm{d}t_1\mathrm{d}t_2\cdots\mathrm{d}t_{m-1}. \tag{2.9}$$

### 命题 (解的形式级数) @15

若近似解序列 (2.6) 收敛，则其极限给出的方程 (2.1) 的解可表示为如下无穷级数：

$$\varphi(x)=f(x)+\sum_{m=1}^{\infty}\lambda^m\int_a^b K_m(x,s)f(s)\,\mathrm{d}s, \tag{2.10}$$

其中前 $n$ 项的和就是 $\varphi_n(x)$。

### 命题 (级数解的一致收敛性) @15

记

$$B^2=\int_a^b\int_a^b |K(x,s)|^2\,\mathrm{d}x\,\mathrm{d}s,\qquad C_m^2=\sup_{x\in[a,b]}\int_a^b |K_m(x,s)|^2\,\mathrm{d}s.$$

则

$$C_m\leqslant BC_{m-1}\leqslant B^2C_{m-2}\leqslant\cdots\leqslant B^{m-1}C_1,$$

且对无穷级数 (2.10) 的一般项有

$$\left|\int_a^b K_m(x,s)f(s)\,\mathrm{d}s\right|^2\leqslant C_m^2D^2\leqslant B^{2(m-1)}C_1^2D^2.$$

因此级数 (2.10) 的一般项的绝对值不超过 $|\lambda|^mB^{m-1}C_1D$，当 $|\lambda|<B^{-1}$ 时级数 (2.10) 一致收敛，其极限函数给出方程 (2.1) 的解。

### 定理 2.1 @16

若

$$\int_a^b |K(x,s)|^2\,\mathrm{d}s\leqslant C_1^2,\qquad C_1\text{ 是正常数},$$

则对于圆 $|\lambda|<\dfrac{1}{B}$，$B^2=\displaystyle\int_a^b\int_a^b |K(x,s)|^2\,\mathrm{d}x\,\mathrm{d}s$ 内的一切 $\lambda$ 值，近似解序列 (2.6) 是一致收敛的，这序列的极限给出积分方程 (2.1) 的解，且解是唯一的。

### 命题 (级数截断的余项估计) @16

若在级数 (2.10) 中取有限项，至 $\lambda$ 的 $n$ 次乘幂为止，则其余项的绝对值不超过

$$C_1D\frac{|\lambda|^{n+1}B^n}{1-|\lambda|B}.$$

### 定义 (解核) @16

记

$$\Gamma(x,s;\lambda)=\sum_{m=1}^{\infty}\lambda^{m-1}K_m(x,s). \tag{2.11}$$

函数 $\Gamma(x,s;\lambda)$ 称为方程 (2.1) 的**解核**；它只与核 $K(x,s)$ 有关，所以也称为对应于核 $K(x,s)$ 的解核。

### 命题 (解核级数的收敛性) @17

若另有正常数 $E$ 使

$$\int_a^b |K(x,s)|^2\,\mathrm{d}x\leqslant E^2,$$

则

$$|K_m(x,s)|\leqslant B^{m-2}C_1E\qquad (m\geqslant2),$$

因此级数 (2.11) 的一般项的绝对值不超过 $|\lambda|^{m-1}B^{m-2}C_1E$。在圆 $|\lambda|<B^{-1}$ 内，级数 (2.11) 对一切变量 $x$ 和 $s$ 绝对收敛且一致收敛。

### 命题 (解通过解核表示) @17

在级数 (2.10) 中交换和的记号与积分号的次序，方程 (2.1) 的解可表示为

$$\varphi(x)=f(x)+\lambda\int_a^b\Gamma(x,s;\lambda)f(s)\,\mathrm{d}s. \tag{2.12}$$

### 例 (逐次迫近法解退化核方程) @17

考虑方程

$$\varphi(x)=\mathrm{e}^x+\lambda\int_0^1 s\varphi(s)\,\mathrm{d}s, \tag{2.13}$$

试用逐次迫近法求它的解。

### 命题 (解核满足的积分方程) @18

解核 $\Gamma(x,s;\lambda)$ 作为第一个变量 $x$ 或第二个变量 $s$ 的函数，分别满足下列积分方程：

$$\begin{cases}\Gamma(x,s;\lambda)=K(x,s)+\lambda\displaystyle\int_a^b K(x,t)\Gamma(t,s;\lambda)\,\mathrm{d}t,\\[2mm]\Gamma(x,s;\lambda)=K(x,s)+\lambda\displaystyle\int_a^b \Gamma(x,t;\lambda)K(t,s)\,\mathrm{d}t.\end{cases} \tag{2.16}$$

### 命题 (解核的参数关系) @18

解核 $\Gamma(x,s;\lambda)$ 对参数还满足

$$\Gamma(x,s;\lambda)-\Gamma(x,s;\mu)=(\lambda-\mu)\int_a^b\Gamma(x,t;\mu)\Gamma(t,s;\lambda)\,\mathrm{d}t, \tag{2.17}$$

并且

$$\frac{\partial\Gamma(x,s;\lambda)}{\partial\lambda}=\int_a^b\Gamma(x,t;\lambda)\Gamma(t,s;\lambda)\,\mathrm{d}t. \tag{2.18}$$

### 定义 (解核的一般定义) @20

若对一个值 $\lambda$ 和任意自由项 $f(x)$，方程 (2.1) 有唯一解，且解可用 (2.12) 式表示，则称对于这已知值 $\lambda$，方程 (2.1) 有**解核** $\Gamma(x,s;\lambda)$。

### 命题 (解核的唯一性) @20

若方程 (2.1) 的解核存在，则这解核必是唯一的。

### 定理 2.2 @20

若对于某值 $\lambda$ 存在着关于两个变量 $x$ 和 $s$ 平方绝对可积的函数 $\Gamma(x,s;\lambda)$：

$$\int_a^b\int_a^b |\Gamma(x,s;\lambda)|^2\,\mathrm{d}x\,\mathrm{d}s<\infty,$$

它满足积分方程 (2.16)，则对于这个值 $\lambda$，方程 (2.1) 有唯一解，且这个解由公式 (2.12) 所确定。
