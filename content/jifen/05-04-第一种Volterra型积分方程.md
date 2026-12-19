---
chapter: 5
chapter_title: 第一种 Fredholm 型积分方程
section: "5.4"
section_title: 第一种 Volterra 型积分方程
pages: "148–150"
---

## 4 第一种 Volterra 型积分方程 @148

### 命题 (第一种 Volterra 方程化为第二种方程) @148

考察第一种 Volterra 型积分方程

$$\int_a^x K(x,s)\varphi(s)\,\mathrm{d}s=f(x). \tag{5.39}$$

预先给定的 $f(x)$ 必须满足 $f(a)=0$。假设 $f'(x)$ 与 $K'_x(x,s)$ 均存在，且 $K(x,x)\neq0$，对方程 (5.39) 关于 $x$ 求微商并除以 $K(x,x)$，得到

$$\varphi(x)+\int_a^x\frac{K'_x(x,s)}{K(x,x)}\varphi(s)\,\mathrm{d}s=\frac{f'(x)}{K(x,x)}. \tag{5.40}$$

在条件 $f(a)=0$ 下，方程 (5.39) 与 (5.40) 是等价的。

### 例 5 @149

解积分方程

$$\int_0^x\cos a(x-y)\varphi(y)\,\mathrm{d}y=\sin ax.$$

解为 $\varphi(x)\equiv a$。

### 例 6 @149

试证积分方程

$$\int_0^x(x-y)^{\alpha-1}\varphi(y)\,\mathrm{d}y=x^\beta\qquad(\alpha>1,\ \beta\geqslant0)$$

恒有形如 $\varphi(x)=Cx^{\beta-\alpha}$ 的解，并确定常数因子 $C$。结论为

$$C=\left[\int_0^1(1-\tau)^{\alpha-1}\tau^{\beta-\alpha}\,\mathrm{d}\tau\right]^{-1}=\frac{1}{B(\beta-\alpha+1,\alpha)},$$

其中 $B(p,q)$ 是 Beta 函数；由这样的常数因子 $C$ 作出的函数 $\varphi(x)=Cx^{\beta-\alpha}$ 必是原方程的解。
