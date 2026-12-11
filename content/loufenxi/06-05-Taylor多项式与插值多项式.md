---
chapter: 6
chapter_title: 微分中值定理和Taylor展开式
section: "6.5"
section_title: Taylor多项式与插值多项式
pages: "283–302"
---

## Taylor 多项式 @283

### 定义 6.5.1 (Taylor 多项式) @283

设一元实函数 $f$ 在点 $x_0$ 有 $n$ 阶导数，则称

$$
P_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^{k} \tag{6.5.1}
$$

为 $f$ 在点 $x_0$ 的 $n$ 阶 Taylor 多项式，$f-P_n$ 称为 Taylor 展开式的余项。

### 定义 6.5.2 (多元 Taylor 多项式) @283

设 $n$ 元实函数 $f$ 在点 $\boldsymbol{x}_0$ 有直到 $m$ 阶的各阶偏导数，则称

$$
T_m(\boldsymbol{x})\equiv T_m(\boldsymbol{x};f)=\sum_{k=0}^{m}\sum_{|\alpha|=k}\frac{1}{\alpha!}\frac{\partial^{k}f}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0)(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha} \tag{6.5.2}
$$

为 $f$ 在点 $\boldsymbol{x}_0$ 的 $m$ 阶 Taylor 多项式。

### 定理 6.5.1 (带 Peano 型余项的 Taylor 公式) @283

设 $n\geqslant 1$，实函数 $f$ 在点 $x_0$ 有 $n$ 阶导数，则

$$
f(x)=f(x_0)+f'(x_0)(x-x_0)+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^{n}+o\big((x-x_0)^{n}\big),\quad x\to x_0. \tag{6.5.3}
$$

### 注 (Maclaurin 展开式) @283

对应于 $x_0=0$ 的 $n$ 阶 Taylor 展式称为函数 $f$ 的 $n$ 阶 Maclaurin（麦克劳林）展开式。

### 引理 6.5.2 (Taylor 系数的唯一性) @284

设常数 $a_k,b_k\ (0\leqslant k\leqslant n)$ 在点 $x_0$ 附近满足

$$
\sum_{k=0}^{n}a_k(x-x_0)^{k}=\sum_{k=0}^{n}b_k(x-x_0)^{k}+o\big((x-x_0)^{n}\big),\quad x\to x_0, \tag{6.5.4}
$$

则 $a_k=b_k\ (0\leqslant k\leqslant n)$。由此可用间接方法获取 Taylor 多项式。

### 定理 6.5.3 (带 Lagrange 型余项的 Taylor 公式) @284

设 $n\geqslant 0$，$f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内有 $n+1$ 阶导数，$x_0\in(a,b)$，则对任何 $x\in[a,b]\ (x\neq x_0)$，存在介于 $x$ 与 $x_0$ 之间的 $\xi$，使

$$
f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^{k}+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}. \tag{6.5.6}
$$

### 引理 6.5.4 (Young 定理) @285

设二元实函数 $f$ 在点 $(x_0,y_0)$ 的一个邻域内有偏导数，且 $f_x,f_y$ 均在 $(x_0,y_0)$ 可微，则

$$
f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0).
$$

### 引理 6.5.5 (方向导数与偏导数的关系) @286

设 $k\geqslant 1$，$n$ 元函数 $f$ 在点 $\boldsymbol{x}_0$ 的一个邻域内 $k-1$ 阶可微，且 $f$ 的 $k-1$ 阶偏导函数均在 $\boldsymbol{x}_0$ 可微，则对任何 $\boldsymbol{\mu}\in S^{n-1}$ 有

$$
\frac{\partial^{k}f}{\partial\boldsymbol{\mu}^{k}}(\boldsymbol{x}_0)=\sum_{|\alpha|=k}\frac{k!}{\alpha!}\frac{\partial^{k}f}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0)\boldsymbol{\mu}^{\alpha}. \tag{6.5.9}
$$

### 定理 6.5.6 (多元 Taylor 公式，Lagrange 型余项) @287

设 $m\geqslant 0$，$f$ 在区域 $\Omega$ 内 $m+1$ 阶可微，$\boldsymbol{x}_0,\boldsymbol{x}$ 及连接两点的线段均在 $\Omega$ 内，则存在 $\theta\in(0,1)$ 使

$$
f(\boldsymbol{x})=\sum_{k=0}^{m}\sum_{|\alpha|=k}\frac{1}{\alpha!}\frac{\partial^{k}f}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0)(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha}+\sum_{|\alpha|=m+1}\frac{1}{\alpha!}\frac{\partial^{m+1}f}{\partial\boldsymbol{x}^{\alpha}}\big(\boldsymbol{x}_0+\theta(\boldsymbol{x}-\boldsymbol{x}_0)\big)(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha}. \tag{6.5.11}
$$

### 定理 6.5.7 (多元 Taylor 公式，Peano 型余项) @287

设 $m\geqslant 1$，$f$ 在区域 $\Omega$ 内 $m-1$ 阶可微，且所有 $m-1$ 阶偏导函数均在点 $\boldsymbol{x}_0$ 可微，则

$$
f(\boldsymbol{x})=\sum_{k=0}^{m}\sum_{|\alpha|=k}\frac{1}{\alpha!}\frac{\partial^{k}f}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0)(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha}+o\big(|\boldsymbol{x}-\boldsymbol{x}_0|^{m}\big),\quad \boldsymbol{x}\to\boldsymbol{x}_0. \tag{6.5.12}
$$

### 注 (多元展开的几点补充) @288

当 $m=2$ 时 (6.5.12) 可写为 $f(\boldsymbol{x}_0+\boldsymbol{x})=f(\boldsymbol{x}_0)+f_{\boldsymbol{x}}(\boldsymbol{x}_0)\boldsymbol{x}+\frac{1}{2}\boldsymbol{x}^{\mathrm{T}}f_{\boldsymbol{x}\boldsymbol{x}}(\boldsymbol{x}_0)\boldsymbol{x}+o(|\boldsymbol{x}|^{2})$，由此可讨论极值点处的微分性质。唯一性（引理 6.5.2）可推广到多元；向量值函数不成立 Lagrange 型公式，但 Peano 型结果仍成立。

## Lagrange 型插值多项式 @288

### 例 6.5.1 (带导数条件的插值) @288

设 $f$ 为 $[0,3]$ 上的实函数，在点 $1,2$ 处分别有两阶、一阶导数。证明满足

$$
P(0)=f(0);\quad P(1)=f(1),\ P'(1)=f'(1),\ P''(1)=f''(1);\quad P(2)=f(2),\ P'(2)=f'(2) \tag{6.5.18}
$$

的不高于 $5$ 次的多项式 $P$ 存在唯一。方法：唯一性由 $P_1-P_2$ 被 $x(x-1)^{3}(x-2)^{2}$ 整除得出；存在性按重数逐次降低阶数、每次加修正项 $cQ_k(x)$ 归纳构造。

### 定义 (Lagrange 型插值问题) @289

寻找不高于 $n$ 次的多项式 $P$ 使

$$
P^{(j)}(x_k)=f^{(j)}(x_k),\quad 0\leqslant j\leqslant n_k,\quad k=0,1,\cdots,m, \tag{6.5.19}
$$

其中 $m\geqslant 0$，$n_k\geqslant 0$，$n=\sum_{k=0}^{m}n_k-1\geqslant 1$。相应的 $P$ 称为 Lagrange 型插值多项式；用例 6.5.1 的思路可证其存在且唯一。

## Runge 现象 @289

### 注 (Runge 现象) @290

即使 $f$ 非常光滑，节点数（即 $n+1$）增多也不一定能改善插值多项式逼近的精度。以 $f(x)=\dfrac{1}{1+5x^{2}},\ x\in[-1,1]$ 作 $n$ 等分插值，$n=4,6,8,10$ 时（图 6.7）端点附近振荡随 $n$ 增大而加剧。

## 误差估计 @290

### 引理 6.5.8 (带重数零点的 Rolle 定理) @290

设 $m\geqslant 2$，$x_1<x_2<\cdots<x_m$ 是 $f$ 的零点，重数依次为 $n_1,\cdots,n_m$，$\sum_{k=1}^{m}n_k=n+1$。若 $f$ 在 $[x_1,x_m]$ 上连续、在 $(x_1,x_m)$ 内有 $n$ 阶导数，且在端点 $x_1,x_m$ 处分别有 $n_1-1$、$n_m-1$ 阶导数，则存在 $\xi\in(x_1,x_m)$ 使 $f^{(n)}(\xi)=0$。

### 定理 6.5.9 (插值多项式的余项) @291

设 $n\geqslant 1$，$\sum_{k=0}^{m}n_k=n+1$，$f$ 在 $[a,b]$ 上有 $n+1$ 阶导数，$a\leqslant x_0<x_1<\cdots<x_m\leqslant b$，$P$ 为满足 (6.5.19) 的 Lagrange 型插值多项式，则对任何 $x\in[a,b]$ 存在 $\xi\in[a,b]$ 使

$$
f(x)-P(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{k=0}^{m}(x-x_k)^{n_k}. \tag{6.5.22}
$$

若 $\alpha=\min\{x,x_0\}<\beta=\max\{x,x_m\}$，则 $\xi$ 可在 $(\alpha,\beta)$ 内取到。

## 一般插值问题 @291

### 定义 (节点组、适应与插值函数) @291

设 $E\subseteq\mathbb{R}^{n}$，$f$ 定义在 $E$ 上。$E\times\mathbb{N}^{n}$ 的非空有限子集 $J\equiv\{(\boldsymbol{x}_i,\alpha_i)\in E\times\mathbb{N}^{n}\mid 1\leqslant i\leqslant m\}$ 称为 $E$ 上的节点组；若各 $\dfrac{\partial^{|\alpha_i|}f}{\partial\boldsymbol{x}^{\alpha_i}}(\boldsymbol{x}_i)$ 存在，称 $f$ 与 $J$ 适应。若 $g:E\to\mathbb{R}$ 在各节点处满足同样的偏导数等式，称 $g$ 为 $f$ 对应于 $J$ 的插值函数；$g$ 为多项式时称插值多项式。

### 构造 (插值问题 $P_{J,\Phi}$) @292

取与 $J$ 适应且线性无关的有限函数族 $\Phi=\{\varphi_j\mid 1\leqslant j\leqslant k\}$（与 $J$ 适应的插值基）。所谓插值问题 $P_{J,\Phi}$：对与 $J$ 适应的 $f$，寻找 $a_1,\cdots,a_k$ 使 $g=\sum_{j=1}^{k}a_j\varphi_j$ 为 $f$ 对应于 $J$ 的插值函数。

### 定理 6.5.10 (插值问题唯一解的充要条件) @292

$P_{J,\Phi}$ 对任何与 $J$ 适应的 $f$ 都有唯一解的充要条件是 $k=m$ 且矩阵 $\left(\dfrac{\partial^{|\alpha_i|}\varphi_j}{\partial\boldsymbol{x}^{\alpha_i}}(\boldsymbol{x}_i)\right)$ 可逆。此时解 $g$ 由 (6.5.23) 的行列式方程唯一确定：

$$
\begin{vmatrix}
f(\boldsymbol{x}) & \varphi_1(\boldsymbol{x}) & \cdots & \varphi_m(\boldsymbol{x})\\[2pt]
\dfrac{\partial^{|\alpha_1|}f}{\partial\boldsymbol{x}^{\alpha_1}}(\boldsymbol{x}_1) & \dfrac{\partial^{|\alpha_1|}\varphi_1}{\partial\boldsymbol{x}^{\alpha_1}}(\boldsymbol{x}_1) & \cdots & \dfrac{\partial^{|\alpha_1|}\varphi_m}{\partial\boldsymbol{x}^{\alpha_1}}(\boldsymbol{x}_1)\\[2pt]
\vdots & \vdots & & \vdots\\[2pt]
\dfrac{\partial^{|\alpha_m|}f}{\partial\boldsymbol{x}^{\alpha_m}}(\boldsymbol{x}_m) & \dfrac{\partial^{|\alpha_m|}\varphi_1}{\partial\boldsymbol{x}^{\alpha_m}}(\boldsymbol{x}_m) & \cdots & \dfrac{\partial^{|\alpha_m|}\varphi_m}{\partial\boldsymbol{x}^{\alpha_m}}(\boldsymbol{x}_m)
\end{vmatrix}=0. \tag{6.5.23}
$$

### 注 (最小二乘拟合) @292

测量数据常有误差，强行要求插值函数在每个节点与 $f$ 的值相同易造成较大误差。取 $k<m$，使

$$
\sum_{i=1}^{m}\left|\sum_{j=1}^{k}a_j\frac{\partial^{\alpha_i}\varphi_j}{\partial\boldsymbol{x}^{\alpha_i}}(\boldsymbol{x}_i)-\frac{\partial^{\alpha_i}f}{\partial\boldsymbol{x}^{\alpha_i}}(\boldsymbol{x}_i)\right|^{2}
$$

最小，是有效的改进方法。

## 广义中值定理 @292

### 注 (广义中值定理的范围) @293

对由函数及其（高阶）导函数复合而成的表达式，断言存在一点使其为零的结果，统称广义中值定理。带 Lagrange 型余项的 Taylor 公式 (6.5.6)、(6.5.11) 与插值余项估计 (6.5.22) 都属于此列。

### 注 (通用方法：微分不等式) @293

利用介值性：待证等式不成立时会产生严格的微分不等式，若它与假设导出矛盾即证得等式，否则可举反例说明等式不成立。此思想本质是广义比较定理，对函数及其导数为非线性的情形（如例 6.4.3）尤适用。

### 注 (线性情形 I) @293

待证等式中 $\xi$ 出现在 $f$ 及其各阶导数里，关于 $f$ 的部分可写成 $(P(\mathrm{D})f)(\xi)$，$P$ 为多项式。若 $P$ 的零点 $\lambda_1,\cdots,\lambda_n$ 全为实数，可写成 $\big((\mathrm{D}-\lambda_1)\cdots(\mathrm{D}-\lambda_n)f\big)(\xi)$，据此引进辅助函数化为低阶广义中值定理；$P$ 有虚零点时难度较大，结论依赖于数据的特殊性。

### 例 6.5.2 ($f''+f$ 的零点) @293

设 $f$ 在 $\mathbb{R}$ 上两阶可导，$|f(x)|\leqslant 1$，且 $a=f^{2}(0)+[f'(0)]^{2}>1$，证明存在 $\xi\in\mathbb{R}$ 使 $f''(\xi)+f(\xi)=0$。方法：取 $F=f^{2}+|f'|^{2}$，证 $F$ 有大于 $1$ 的极值点；精确结论为 $|\xi|<2\arcsin\dfrac{1}{\sqrt{a}}$，该界随 $a$ 增大而减小且不超过 $\pi$，并是最佳结果。

### 例 6.5.3 ($f''+f\geqslant 0$ 时区间长度下界) @295

设 $f$ 在 $[a,b]$ 上连续可导、在 $(a,b)$ 内两阶可导，$f''+f\geqslant 0$，$f(a)=f(b)=0$。若存在 $x_0\in(a,b)$ 使 $f(x_0)>0$，则 $b-a\geqslant\pi$。方法一取 $g=f'\sin x-f\cos x$ 证其单增；方法二用 $\arcsin f(x)+x$ 的单调性与最值点估计。

### 注 (线性情形 II) @296

另一类线性情形：等式是 $f$ 在某些点的函数值或各阶导数值的线性组合，$\xi$ 只出现在最高阶导数中。它对应某个节点组下的插值多项式，将 $f$ 减去该多项式后用 Rolle 定理或引理 6.5.8 即可。例 6.5.4、6.5.5 是标准情形，例 6.5.6 是其退化形式，例 6.5.7 属其他情形。

### 例 6.5.4 (两端点导数与三阶导数的等式) @296

设 $f$ 在 $[a,b]$ 上可微、在 $(a,b)$ 内有三阶导数，则存在 $\xi\in(a,b)$ 使

$$
f(b)=f(a)+\frac{1}{2}(b-a)\big(f'(a)+f'(b)\big)-\frac{1}{12}(b-a)^{3}f'''(\xi). \tag{6.5.26}
$$

方法：取满足 $P(a)=f(a),P(b)=f(b),P'(a)=f'(a),P'(b)=f'(b)$ 的三次插值多项式，对 $F=f-P$ 用引理 6.5.8。

### 注 6.5.1 (插值多项式由行列式方程确定) @297

对例 6.5.4 中由 (6.5.28) 确定的 $P$ 作说明：系数行列式

$$
\begin{vmatrix}
1 & a & a^{2} & a^{3}\\
1 & b & b^{2} & b^{3}\\
0 & 1 & 2a & 3a^{2}\\
0 & 1 & 2b & 3b^{2}
\end{vmatrix}=-(b-a)^{4}\neq 0, \tag{6.5.29}
$$

故满足 (6.5.27) 的不高于三次的多项式唯一；将 (6.5.28) 左边按第一列展开得 $(P(a)-f(a))\cdot$ 该行列式 $=0$，即 $P(a)=f(a)$，其余条件同理。

### 注 6.5.2 (插值多项式的简便算法) @298

计算 $P$ 时可把 (6.5.28) 中的 $x^{k}$ 换成 $(x-a)^{k}$，或不失一般性地设 $a=0,b=1$；并可由 $f(x)$ 与 $P$ 的同一行列式表示直接写出 $f(x)-P(x)$。

### 例 6.5.5 (中点值与端点二阶导数的等式) @299

设 $f$ 在 $a,b$ 处有两阶导数、在 $(a,b)$ 内有四阶导数，则存在 $\xi\in(a,b)$ 使

$$
f\left(\frac{a+b}{2}\right)=\frac{f(a)+f(b)}{2}-\frac{f''(a)+f''(b)}{16}(b-a)^{2}+\frac{5f^{(4)}(\xi)}{384}(b-a)^{4}. \tag{6.5.30}
$$

方法：取满足 $P(a)=f(a),P(b)=f(b),P\left(\frac{a+b}{2}\right)=f\left(\frac{a+b}{2}\right),P''(a)=f''(a),P''(b)=f''(b)$ 的四次多项式，对 $F=f-P$ 两次用 Rolle 定理与命题 6.4.4。

### 例 6.5.6 (Simpson 型等式) @299

设 $f$ 在 $[a,b]$ 上连续可导、在 $(a,b)$ 内有五阶导数，则存在 $\xi\in(a,b)$ 使

$$
f(b)=f(a)+\frac{b-a}{6}\left(f'(a)+f'(b)+4f'\left(\frac{a+b}{2}\right)\right)-\frac{(b-a)^{5}}{2880}f^{(5)}(\xi). \tag{6.5.33}
$$

方法：原节点组对应的插值多项式不总唯一，改用含中点函数值与导数的六节点组，取五次插值多项式 $P$，再对 $F=f-P$ 用引理 6.5.8。

### 例 6.5.7 ($\xi$ 只出现在三阶导数中的等式) @300

设 $f$ 在 $[-2,2]$ 上连续、在 $(-2,2)$ 内三阶可导，则存在 $\xi\in(-2,2)$ 使

$$
f'''(\xi)=3\big(f(2)-f(-2)-2f'(-1)-2f'(1)\big). \tag{6.5.34}
$$

方法：取满足 $P(-2)=f(-2),P'(-1)=f'(-1),P'(1)=f'(1),P(2)=f(2)$ 的三次多项式，$F=f-P$ 满足 (6.5.36)。此时 $F'$ 只有 $-1,1$ 两个零点，引理 6.5.8 不适用，改由 Darboux 定理反证（图 6.8），并用 $F'$ 的凸性与单调性导出矛盾。
