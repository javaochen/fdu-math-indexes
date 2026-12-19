---
chapter: 2
chapter_title: 第二种 Fredholm 型积分方程
section: "2.2"
section_title: 第二种 Volterra 型积分方程
pages: "22–27"
---

### 定义 (第二种 Volterra 型积分方程) @22

Fredholm 型方程的一种特别形式，即方程的核 $K(x,s)$ 当 $s>x$ 时恒等于零，这时称它为 **Volterra 型方程**。因此 Volterra 型第二种方程有以下形式：

$$\varphi(x)-\lambda\int_a^x K(x,s)\varphi(s)\,\mathrm{d}s=f(x). \tag{2.20'}$$

原书下文有时将 (2.20′) 略写为 (2.20)。

### 构造 (二阶微分方程初值问题化为 Volterra 方程) @22

考虑二阶微分方程

$$y''(x)+a_1(x)y'(x)+a_2(x)y(x)=f(x) \tag{2.21'}$$

满足初始条件

$$y(0)=y_0,\qquad y'(0)=y_1 \tag{2.22}$$

的求解问题。记 $\psi(x)=y''(x)$，于是有

$$y'(x)=\int_0^x\psi(s)\,\mathrm{d}s+y_1,$$

$$y(x)=\int_0^x(x-s)\psi(s)\,\mathrm{d}s+y_1x+y_0. \tag{2.23}$$

将以上三式代入 (2.21′)，即得关于函数 $\psi(x)$ 的积分方程

$$\psi(x)+\int_0^x[a_1(x)+a_2(x)(x-s)]\psi(s)\,\mathrm{d}s=f(x)-y_1a_1(x)-y_1xa_2(x)-y_0a_2(x), \tag{2.24}$$

或简记为

$$\psi(x)+\int_0^x K(x,s)\psi(s)\,\mathrm{d}s=g(x), \tag{2.25}$$

其中 $K(x,s)=a_1(x)+a_2(x)(x-s)$，$g(x)=f(x)-y_1a_1(x)-y_1xa_2(x)-y_0a_2(x)$。求方程 (2.21′) 适合初始条件 (2.22) 的解，可归结为解 Volterra 型方程 (2.25)；解得 $\psi(x)$ 后，再由 (2.23) 即可确定 $y(x)$。

### 定理 2.3 @23

若第二种 Volterra 型方程 (2.20′) 的自由项 $f(x)$ 是绝对可积的，则对于一切值 $\lambda$，这个方程的形如 (2.10) 的近似解序列是一致收敛的，它的极限函数就是方程 (2.20′) 的解，并且解是唯一的。

### 命题 (有界核的 Volterra 迭核估计) @23

设 $|K(x,s)|<M$，$M$ 是正常数，则 Volterra 方程的一切迭核当 $x<s$ 时恒等于零，而当 $x>s$ 时可写成

$$K_m(x,s)=\int_s^x K(x,t)K_{m-1}(t,s)\,\mathrm{d}t, \tag{2.26}$$

并且对任意 $m$ 有估计式

$$|K_m(x,s)|<\frac{M^m(x-s)^{m-1}}{(m-1)!}. \tag{2.27}$$

### 命题 (有界核 Volterra 方程的级数解) @24

在有界核情形，用较大值 $b-a$ 代替 $x-s$，得

$$|K_m(x,s)|<\frac{M^m(b-a)^{m-1}}{(m-1)!}.$$

于是级数 (2.10) 的一般项的绝对值不超过

$$\frac{|\lambda|^mM^m(b-a)^{m-1}}{(m-1)!}\int_a^b|f(s)|\,\mathrm{d}s,$$

所以该级数对于任意值 $\lambda$ 绝对收敛且一致收敛；其和给出方程 (2.20′) 的解，并可通过解核写成

$$\varphi(x)=f(x)+\lambda\int_a^x\Gamma(x,s;\lambda)f(s)\,\mathrm{d}s. \tag{2.28}$$

### 定义 (弱奇性核的第二种 Volterra 方程) @24

再考虑核是弱奇性的情况，这时方程具有形式

$$\varphi(x)-\lambda\int_a^x\frac{H(x,s)}{(x-s)^\alpha}\varphi(s)\,\mathrm{d}s=f(x),\qquad 0<\alpha<1, \tag{2.29}$$

其中 $H(x,s)$ 是有界函数。

### 命题 (弱奇性核方程的收敛性) @24

对于任意值 $\lambda$，弱奇性核方程 (2.29) 的近似解序列也是一致收敛的，不过收敛速度比较慢。

### 命题 (Beta 函数积分公式) @25

有积分公式

$$\int_a^b\frac{\mathrm{d}t}{(b-t)^\alpha(t-a)^\beta}=(b-a)^{1-\alpha-\beta}B(1-\alpha,1-\beta),$$

其中 $B(p,q)$ 是 Beta 函数，它可通过 Gamma 函数表示成

$$B(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}\qquad (p>0,\ q>0).$$

于是有

$$\int_a^b\frac{\mathrm{d}t}{(b-t)^\alpha(t-a)^\beta}=(b-a)^{1-\alpha-\beta}\frac{\Gamma(1-\alpha)\Gamma(1-\beta)}{\Gamma(2-\alpha-\beta)}. \tag{2.30}$$

### 命题 (弱奇性核的迭核估计) @25

设 $|H(x,s)|<M$，$M$ 是正常数，则当 $x>s$ 时，弱奇性核的 $m$ 次迭核满足

$$|K_m(x,s)|<\frac{M^m(x-s)^{m-1-m\alpha}\Gamma^m(1-\alpha)}{\Gamma(m-m\alpha)}. \tag{2.31}$$

### 命题 (弱奇性核级数的通项估计与收敛性) @26

取 $m$ 足够大时，可使 (2.31) 式中 $(x-s)$ 的幂次是正的，因此可用较大的值 $b-a$ 代替 $x-s$。于是级数 (2.10) 的一般项的绝对值小于

$$\frac{|\lambda|^mM^m(b-a)^{m-1-m\alpha}\Gamma^m(1-\alpha)}{\Gamma(m-m\alpha)}\int_a^b|f(s)|\,\mathrm{d}s. \tag{2.32}$$

由 Cauchy 判别法，对任意值 $\lambda$，级数 (2.10) 是绝对收敛且一致收敛的。

### 命题 (交换积分次序的 Dirichlet 公式) @27

交换积分次序的 Dirichlet 公式为

$$\int_a^b\mathrm{d}y\int_a^y f(x,y)\,\mathrm{d}x=\int_a^b\mathrm{d}x\int_x^b f(x,y)\,\mathrm{d}y.$$

### 例 (指数核的迭核与解核) @27

考察方程

$$\varphi(x)-\lambda\int_0^x\mathrm{e}^{x-s}\varphi(s)\,\mathrm{d}s=f(x). \tag{2.33}$$

试求它的迭核和解核。
