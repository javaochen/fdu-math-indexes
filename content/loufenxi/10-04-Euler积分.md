---
chapter: 10
chapter_title: 反常积分与含参变量积分
section: "10.4"
section_title: Euler 积分
pages: "236–249"
---

### 注 (本节内容) @236

本节介绍 $\Gamma$（伽马）函数、$\mathrm{B}$（贝塔）函数及双 $\Gamma$ 函数。

## $\Gamma$ 函数 @236

### 定义 ($\Gamma$ 函数) @236

函数

$$
\Gamma(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\,\mathrm{d}x,\quad s>0 \tag{10.4.1}
$$

称为 $\Gamma$ 函数，又称为第二类 Euler 积分。

### 注 ($\Gamma$ 函数的可微性) @236

对任何 $k\geqslant 0$，积分 $\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\ln^k x\,\mathrm{d}x$ 关于 $s\in(0,+\infty)$ 内闭一致收敛，故 $\Gamma$ 在 $(0,+\infty)$ 中有定义，且有任意阶导数。

### 命题 ($\Gamma$ 函数的递推公式) @236

由分部积分得

$$
\Gamma(s+1)=s\Gamma(s),\quad \forall s>0, \tag{10.4.2}
$$

特别地

$$
\Gamma(n+1)=n!,\quad \forall n=0,1,\cdots. \tag{10.4.3}
$$

利用 (10.4.2) 可把 $\Gamma$ 函数的定义域扩大到除 $0$ 和负整数以外的所有实数。

### 命题 ($\Gamma$ 函数的 log 凸性) @236

由 Hölder 不等式可得 $\Gamma$ 是严格 log 凸的，即 $\ln\Gamma$ 是严格凸函数：

$$
\begin{aligned}
\Gamma(\alpha x+(1-\alpha)y)&=\int_0^{+\infty}t^{\alpha x+(1-\alpha)y-1}\mathrm{e}^{-t}\,\mathrm{d}t\\
&<\left(\int_0^{+\infty}t^{x-1}\mathrm{e}^{-t}\,\mathrm{d}t\right)^{\alpha}\left(\int_0^{+\infty}t^{y-1}\mathrm{e}^{-t}\,\mathrm{d}t\right)^{1-\alpha}\\
&=\Gamma(x)^{\alpha}\Gamma(y)^{1-\alpha},\quad \forall\alpha\in(0,1),\ x>y>0.
\end{aligned} \tag{10.4.4}
$$

### 命题 ($\Gamma$ 函数的比值估计) @236

利用 log 凸性有

$$
\begin{cases}
\Gamma(x+s)\leqslant\Gamma(x)^{1-s}\Gamma(x+1)^{s},\\
\Gamma(x+1)\leqslant\Gamma(x+s)^{s}\Gamma(x+s+1)^{1-s},
\end{cases}
\qquad \forall x>0,\ s\in[0,1]. \tag{10.4.5}
$$

结合递推公式得到

$$
\left(\frac{x}{x+s}\right)^{1-s}\leqslant\frac{\Gamma(x+s)}{\Gamma(x)x^{s}}\leqslant 1,\quad \forall x>0,\ s\in[0,1], \tag{10.4.6}
$$

### 推论 ($\Gamma$ 函数的比值极限) @237

$$
\lim_{x\to+\infty}\frac{\Gamma(x+s)}{\Gamma(x)x^{s}}=1 \tag{10.4.7}
$$

对 $s\in[0,1]$ 成立，进而对任何 $s\in\mathbb{R}$ 成立。对 (10.4.7) 式的另一证明参见命题 11.6.15。

### 命题 ($\Gamma$ 函数在点 $0$ 附近的阶) @237

利用递推公式和连续性可得

$$
\Gamma(s)\sim\frac{1}{s},\quad s\to 0^{+}. \tag{10.4.8}
$$

### 定理 (Stirling 公式) @237

连续情形的 Stirling 公式（离散情形参见 (8.4.16) 式）为

$$
\Gamma(s+1)\sim\left(\frac{s}{\mathrm{e}}\right)^{s}\sqrt{2\pi s},\quad s\to+\infty. \tag{10.4.9}
$$

### 注 (Stirling 公式的改进，选讲) @238

沿 Stirling 公式证明中的辅助函数 $y$ 的 Maclaurin 展开，可得更精细的结果。令 $\displaystyle\sum_{k=0}^{\infty}a_kv^{k}$ 为 $y$ 的 Maclaurin 级数，则

$$
\Gamma(s+1)=\left(\frac{s}{\mathrm{e}}\right)^{s}\sqrt{s}\left[\sum_{k=0}^{n}2a_{2k}\Gamma\left(k+\frac{1}{2}\right)\frac{1}{s^{k}}+o\left(\frac{1}{s^{n}}\right)\right],\quad s\to+\infty. \tag{10.4.12}
$$

例如

$$
\Gamma(s+1)=\left(\frac{s}{\mathrm{e}}\right)^{s}\sqrt{2\pi s}\left(1+\frac{1}{12s}+\frac{1}{288s^{2}}-\frac{139}{51840s^{3}}+o\left(\frac{1}{s^{3}}\right)\right),\quad s\to+\infty. \tag{10.4.13}
$$

### 命题 (Euler 公式) @239

由递推公式得到

$$
\Gamma(s)=\frac{(n-1)!}{s(s+1)\cdots(s+n-1)}\frac{\Gamma(s+n)}{\Gamma(n)},\quad s>0.
$$

结合 (10.4.7) 式，有 Euler 公式

$$
\Gamma(s)=\lim_{n\to+\infty}n^{s}\cdot\frac{(n-1)!}{s(s+1)\cdots(s+n-1)}. \tag{10.4.14}
$$

时常也用上式来定义 $\Gamma(s)$。

### 定理 (Gauss 叠乘定理、倍元公式) @239

设 $k\geqslant 2$，则 $\forall s>0$ 成立

$$
\Gamma(s)\Gamma\left(s+\frac{1}{k}\right)\cdots\Gamma\left(s+\frac{k-1}{k}\right)=(2\pi)^{\frac{k-1}{2}}k^{\frac{1}{2}-ks}\Gamma(ks). \tag{10.4.15}
$$

当 $k=2$ 时，又称为 Legendre（勒让德）公式、倍元公式。

### 定理 10.4.1 (Bohr–Mollerup 定理) @240

满足下述三个条件的函数唯一：

(i) $\psi(x+1)=x\psi(x)$；

(ii) $\ln\psi$ 在 $(0,+\infty)$ 上为凸函数；

(iii) $\psi(1)=1$。

即 $\Gamma$ 函数是满足这三个条件的唯一解。

### 定理 (Euler 余元公式) @240

$$
\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin s\pi},\quad \forall s\in(0,1). \tag{10.4.16}
$$

## $\mathrm{B}$ 函数 @242

### 定义 ($\mathrm{B}$ 函数) @242

函数

$$
\mathrm{B}(p,q)=\int_0^{1}x^{p-1}(1-x)^{q-1}\,\mathrm{d}x,\quad \forall p,q>0 \tag{10.4.25}
$$

称为 $\mathrm{B}$ 函数，又称为第一类 Euler 积分。

### 注 ($\mathrm{B}$ 函数的可微性) @242

对任何整数 $k,j\geqslant 0$，积分 $\int_0^{1}x^{p-1}(1-x)^{q-1}\ln^{k}x\ln^{j}(1-x)\,\mathrm{d}x$ 关于 $(p,q)\in(0,+\infty)\times(0,+\infty)$ 内闭一致收敛，故 $\mathrm{B}(p,q)$ 对任何 $p,q>0$ 均有定义，且在定义域内各阶偏导数均连续。

### 定理 ($\mathrm{B}$ 函数与 $\Gamma$ 函数的关系) @242

$$
\mathrm{B}(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)},\quad \forall p,q>0. \tag{10.4.26}
$$

由该关系式，$\mathrm{B}$ 函数的很多性质可通过 $\Gamma$ 函数得到，故不再赘述其其他性质。

### 构造 (多重对数函数，选讲) @242

对 $p>1$，$|x|\leqslant 1$，引入多重对数函数

$$
\mathrm{Li}_p(x)=\sum_{n=1}^{\infty}\frac{x^{n}}{n^{p}}. \tag{10.4.27}
$$

### 命题 (多重对数函数的余元公式) @243

当 $p=2$ 时，成立 Euler 公式，这是多重对数函数的余元公式：

$$
\mathrm{Li}_2(x)+\mathrm{Li}_2(1-x)=\frac{\pi^{2}}{6}-\ln x\ln(1-x),\quad x\in(0,1). \tag{10.4.28}
$$

## 双 $\Gamma$ 函数（选讲） @243

### 定义 (双 $\Gamma$ 函数) @243

$$
\psi(x)=(\ln\Gamma(x))',\quad \forall x>0. \tag{10.4.29}
$$

该函数也称为 $\psi$ 函数。（原书脚注：另有多个函数也被称为 $\psi$ 函数）

### 命题 ($\psi$ 的函数方程与差分表示) @243

(i) 利用 $\Gamma(x+1)=x\Gamma(x)$ 立即得到

$$
\psi(x+1)=\psi(x)+\frac{1}{x},\quad x>0; \tag{10.4.30}
$$

(ii) 设 $x,y>0$，则

$$
\psi(x)-\psi(y)=\sum_{k=0}^{\infty}\left(\frac{1}{y+k}-\frac{1}{x+k}\right). \tag{10.4.31}
$$

### 命题 ($\psi$ 的导数) @244

对 (10.4.31) 式关于 $x$ 求导得

$$
\psi'(x)=\sum_{n=0}^{\infty}\frac{1}{(n+x)^{2}},\quad x>0, \tag{10.4.35}
$$

再求导得

$$
\psi''(x)=-\sum_{n=0}^{\infty}\frac{2}{(n+x)^{3}},\quad x>0. \tag{10.4.36}
$$

### 命题 ($\psi$ 的反射公式与乘法定理) @244

对余元公式 (10.4.16) 两边取对数后求导得

$$
\psi(x)-\psi(1-x)=-\pi\cot\pi x,\quad \forall x\in(0,1); \tag{10.4.37}
$$

对 (10.4.15) 式两边取对数后求导得：对 $k\geqslant 2$，

$$
\sum_{j=0}^{k-1}\psi\left(x+\frac{j}{k}\right)=k(\psi(kx)-\ln k),\quad \forall x>0. \tag{10.4.38}
$$

### 命题 (Euler 常数) @244

$$
\Gamma'(1)=\psi(1)=-\gamma,
$$

其中 $\displaystyle\gamma=\lim_{n\to+\infty}\left(\sum_{k=1}^{n}\frac{1}{k}-\ln n\right)$ 为 Euler 常数。证明用 $\ln\Gamma$ 的凸性得 $\ln n\leqslant\psi(n+1)\leqslant\ln(n+1)$。

### 注 ($\psi$ 在有理点的值) @245

由上述性质可得 $\psi$ 在 $\frac{1}{2},\frac{1}{3},\frac{2}{3},\frac{1}{4},\frac{3}{4},\frac{1}{6},\frac{5}{6}$ 等点的值。例如

$$
\psi\left(\frac{1}{2}\right)=-2\ln 2-\gamma.
$$

## 利用 Euler 积分计算 @245

### 例 10.4.1 @245

设 $p>-1,\ q>-1$，则

$$
\int_0^{\frac{\pi}{2}}\sin^{p}x\cos^{q}x\,\mathrm{d}x=\frac{1}{2}\mathrm{B}\left(\frac{p+1}{2},\frac{q+1}{2}\right)
=\frac{1}{2}\frac{\Gamma\left(\frac{p+1}{2}\right)\Gamma\left(\frac{q+1}{2}\right)}{\Gamma\left(\frac{p+q}{2}+1\right)}.
$$

方法：先令 $t=\sin x$，再令 $s=t^{2}$，化归 $\mathrm{B}$ 函数。作为特例，对 $\alpha\in(0,1)$ 有

$$
\int_0^{\frac{\pi}{2}}\tan^{\alpha}x\,\mathrm{d}x=\frac{1}{2}\Gamma\left(\frac{1+\alpha}{2}\right)\Gamma\left(\frac{1-\alpha}{2}\right)=\frac{\pi}{2\cos\frac{\alpha\pi}{2}}.
$$

### 例 10.4.2 @245

设 $p>-1$；$q,r>0$；$qr>p+1$，则作变量代换 $t=\dfrac{1}{1+x^{q}}$ 得

$$
\int_0^{+\infty}\frac{x^{p}}{(1+x^{q})^{r}}\,\mathrm{d}x=\frac{1}{q}\mathrm{B}\left(\frac{p+1}{q},r-\frac{p+1}{q}\right)
=\frac{1}{q}\frac{\Gamma\left(\frac{p+1}{q}\right)\Gamma\left(r-\frac{p+1}{q}\right)}{\Gamma(r)}.
$$

作为特例，对 $a\in(0,1)$ 有

$$
\int_0^{+\infty}\frac{1}{(1+x)x^{a}}\,\mathrm{d}x=\int_0^{+\infty}\frac{1}{(1+x)x^{1-a}}\,\mathrm{d}x=\frac{\pi}{\sin a\pi}. \tag{10.4.39}
$$

### 例 10.4.3 (Hardy–Hilbert 不等式) @246

设 $p,q>1$ 互为对偶数，$f\in L^{p}(0,+\infty)$，$g\in L^{q}(0,+\infty)$，则

$$
\iint_{\mathbb{R}_{+}\times\mathbb{R}_{+}}\frac{f(x)g(y)}{x+y}\,\mathrm{d}x\mathrm{d}y\leqslant\frac{\pi}{\sin\frac{\pi}{p}}\|f\|_{p}\|g\|_{q}. \tag{10.4.40}
$$

进一步，右端系数是最佳的。方法：用 Hölder 不等式估计；再取 $f_A(x)=x^{-\frac{1}{p}}\chi_{[A^{-\alpha},A^{\alpha}]}(x)$、$g_A(x)=x^{-\frac{1}{q}}\chi_{[1/A,A]}(x)$，令 $A\to+\infty,\ \alpha\to1^{-}$ 说明系数不能减小。

### 例 10.4.4 @247

设 $a,b\in\mathbb{R}$，$p>0,\ q>0$，则作变量代换 $x=a+t(b-a)$ 得

$$
\int_a^{b}(b-x)^{p-1}(x-a)^{q-1}\,\mathrm{d}x=(b-a)^{p+q-1}\mathrm{B}(p,q).
$$

特别地，

$$
\int_{-1}^{1}(1-x)^{p-1}(1+x)^{q-1}\,\mathrm{d}x=2^{p+q-1}\mathrm{B}(p,q).
$$

### 例 10.4.5 @247

设 $0<\alpha<1$，则

$$
\sum_{n=1}^{\infty}\frac{1}{n^{2}-\alpha^{2}}=\frac{1}{2\alpha^{2}}-\frac{\pi\cot(\alpha\pi)}{2\alpha}. \tag{10.4.41}
$$

方法：裂项为 $\dfrac{1}{2\alpha}\left(\dfrac{1}{n-\alpha}-\dfrac{1}{n+\alpha}\right)$，化为 $\psi$ 的差，再用反射公式。

### 例 10.4.6 @247

设 $0<\alpha\leqslant 1$，则

$$
\sum_{n=1}^{\infty}\frac{1}{n^{2}+\alpha^{2}}=-\frac{1}{2\alpha^{2}}+\frac{\pi}{2\alpha\tanh(\alpha\pi)}.
$$

方法：由上一题结果以 $\mathrm{i}\alpha$ 替换 $\alpha$ 猜想，再用解析函数的唯一性确认（参见习题 11.6.B 第 2 题）；实范围内的解答参见文献 [25] 及例 12.2.3。

### 例 10.4.7 @248

对 $\alpha>0$，

$$
\int_0^{1}\frac{x^{\alpha-1}\ln x}{1-x}\,\mathrm{d}x=-\psi'(\alpha);
$$

特别地，

$$
\int_0^{1}\frac{\ln x}{1-x}\,\mathrm{d}x=-\psi'(1)=-\frac{\pi^{2}}{6}.
$$

方法：对 $\displaystyle\int_0^{1}\frac{x^{\alpha-1}-1}{1-x}\,\mathrm{d}x=\psi(1)-\psi(\alpha)$ 关于 $\alpha$ 求导，或对 $\mathrm{B}(\alpha,1-\beta)$ 求导后令 $\beta\to1^{-}$。
