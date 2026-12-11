---
chapter: 6
chapter_title: 微分中值定理和Taylor展开式
section: "6.4"
section_title: 微分Darboux定理与比较定理
pages: "276–282"
---

### 例 6.4.1 (可导但导数不连续的函数) @276

设

$$f(x)=\begin{cases}x^{2}\sin\dfrac{1}{x}, & x\neq0,\\[1mm] 0, & x=0,\end{cases}\qquad\text{则}\qquad f'(x)=\begin{cases}2x\sin\dfrac{1}{x}-\cos\dfrac{1}{x}, & x\neq0,\\[1mm] 0, & x=0.\end{cases}$$

$f$ 处处可导，但 $f'$ 在点 $0$ 不连续。这说明导函数具有介值性（微分 Darboux 定理）却不必然连续。

### 注 6.4.1 (Darboux 定理的推论) @276

微分 Darboux 定理的直接推论是：若 $f$ 在某区间上处处可导且导数不为零，则 $f'$ 在该区间恒正或恒负。进一步，若 $f$ 在 $[a,b]$ 可导，则

$$\varliminf_{x\to a^+}f'(x)\leqslant f'(a)\leqslant\varlimsup_{x\to a^+}f'(x).$$

特别地，若 $f'$ 在 $(a,b)$ 内单调，则 $\lim\limits_{x\to a^+}f'(x)=f'(a)$。

### 定理 6.4.1 (比较定理) @276

设 $y,z\in C^{1}[a,b]$，$y(a)<z(a)$，且

$$y'(x)=F(x,y(x)),\qquad z'(x)=G(x,z(x)),\qquad x\in[a,b]. \tag{6.4.1}$$

进一步设

$$F(x,u)<G(x,u),\qquad \forall\,x\in[a,b],\ u\in\mathbb{R}, \tag{6.4.2}$$

则

$$y(x)<z(x),\qquad \forall\,x\in[a,b]. \tag{6.4.3}$$

证明用反证：取 $c=\min\{x\in[a,b]\mid y(x)\geqslant z(x)\}$，则 $y<z$ 在 $[a,c)$ 上成立；由 $y'(c)-z'(c)=F(c,y(c))-G(c,y(c))<0$ 知 $c$ 左侧有 $y-z>0$，矛盾。

### 注 6.4.2 (比较定理中等号的情形) @277

若把定理 6.4.1 的条件改为 $y(a)\leqslant z(a)$ 以及

$$F(x,u)\leqslant G(x,u),\qquad \forall\,x\in[a,b],\ u\in\mathbb{R}, \tag{6.4.5}$$

则不一定得到

$$y(x)\leqslant z(x),\qquad \forall\,x\in[a,b], \tag{6.4.6}$$

反例可由解不唯一的初值问题提供（见例 5.5.3）。但当 $F$ 连续且关于 $u$ 满足局部 Lipschitz 条件时，初值问题的解局部存在唯一且连续依赖初值与参数，此时由 $y(a)\leqslant z(a)$ 与 (6.4.5) 可得 (6.4.6)。

### 定理 6.4.2 (二阶微分不等式的比较) @277

设 $y$ 在 $[a,b]$ 上两阶可导，$g$ 为 $[a,b]$ 上的非负函数，$f$ 为 $\mathbb{R}$ 上的连续函数，满足 $y(a)\leqslant0$、$y(b)\leqslant0$，

$$y''(x)=f(y(x))+g(x),\qquad \forall\,x\in[a,b], \tag{6.4.7}$$

$$yf(y)\geqslant0,\qquad \forall\,y\in\mathbb{R}, \tag{6.4.8}$$

则

$$y(x)\leqslant0,\qquad \forall\,x\in[a,b]. \tag{6.4.9}$$

证明取 $y>0$ 的极大正区间 $(\alpha,\beta)$，其上 $y''\geqslant0$，故 $y$ 凸且端点值为 $0$，得 $y\leqslant0$，矛盾。

### 定义 6.4.1 ($C^{k}$ 边界与光滑边界) @278

设 $k\geqslant1$，称区域 $\Omega\subseteq\mathbb{R}^{n}$ 的边界 $\partial\Omega$ 是 $C^{k}$（光滑）边界，如果对任意 $x_0\in\partial\Omega$，存在 $\delta>0$ 及 $1\leqslant j\leqslant n$，使得 $\partial\Omega\cap B_\delta(x_0)$ 内的部分由 $C^{k}$ 函数 $x_j=\varphi(x'_j)\ (x'_j\in D)$ 确定，其中 $x'_j$ 表示 $(x_1,\cdots,x_{j-1},x_{j+1},\cdots,x_n)$，$D$ 为 $n-1$ 维的一个区域，即

$$\partial\Omega\cap B_\delta(x_0)=\{x\mid x_j=\varphi(x'_j),\ x'_j\in D\}. \tag{6.4.12}$$

若对任何 $k\geqslant1$，$\partial\Omega$ 都是 $C^{k}$ 的，则称 $\partial\Omega$ 为光滑的。

### 注 (法向量、切平面与切向量) @278

当 $\partial\Omega$ 是 $C^{1}$ 边界时，$\partial\Omega$ 上过点 $x_0$ 的所有曲线在 $x_0$ 处的切线均垂直于同一个非零向量（记为 $\nu_0$），这些切线所在的超平面称为 $\partial\Omega$ 在 $x_0$ 的切平面，$\nu_0$ 称为法向量；$\nu_0$ 指向 $\Omega$ 内部时称内法向量，指向外部时称外法向量。与法向量垂直的非零向量均为 $\partial\Omega$ 在 $x_0$ 的切向量。

### 定理 6.4.3 (最大值原理) @278

设有界区域 $\Omega\subseteq\mathbb{R}^{n}$ 具有 $C^{2}$ 边界 $\partial\Omega$。又设 $f$ 在 $\overline{\Omega}$ 上二阶连续可微，$\boldsymbol{A}:\overline{\Omega}\to S^{n}$ 为 $n$ 阶正定矩阵值函数，$\boldsymbol{A}(x)$ 的各分量均二阶连续可微，且

$$\operatorname{div}\bigl(\boldsymbol{A}(x)\nabla f(x)\bigr)>0,\qquad \forall\,x\in\overline{\Omega}, \tag{6.4.13}$$

则 $f$ 不在 $\Omega$ 内取到最大值。进一步，若 $f$ 在 $\partial\Omega$ 上的点 $x_0$ 取到最大值，则 $\dfrac{\partial f}{\partial\nu}(x_0)>0$，这里 $\nu$ 是 $\Omega$ 在点 $x_0$ 处的外法向量。

证明：内点最大值处 $-f_{xx}(y_0)$ 半正定且 $\nabla f(y_0)=0$，故

$$\operatorname{div}\bigl(\boldsymbol{A}\nabla f\bigr)(y_0)=\operatorname{tr}\bigl(\boldsymbol{A}(y_0)f_{xx}(y_0)\bigr)=\operatorname{tr}\Bigl(\boldsymbol{A}^{\frac{1}{2}}(y_0)f_{xx}(y_0)\boldsymbol{A}^{\frac{1}{2}}(y_0)\Bigr)\leqslant0,$$

与 (6.4.13) 矛盾。

### 注 6.4.3 (严格不等式可减弱) @279

今后可以证明存在 $y\in C^{2}(\overline{\Omega})$ 满足

$$\begin{cases}\operatorname{div}\bigl(\boldsymbol{A}(x)\nabla y(x)\bigr)=1, & x\in\overline{\Omega},\\[1mm] y|_{\partial\Omega}=0.\end{cases} \tag{6.4.14}$$

由此，定理 6.4.3 的条件 (6.4.13) 中的严格不等号可以减弱为不等号，即 $\operatorname{div}(\boldsymbol{A}\nabla f)\geqslant0$ 时结论仍成立。

### 例 6.4.2 (两端极限相等的函数的导数零点) @279

设 $f$ 是 $(a,+\infty)$ 中的实函数，$f(a^+)$ 与 $f(+\infty)$ 存在且相等。证明：(1) 若 $f$ 可导，则存在 $\xi\in(a,+\infty)$ 使 $f'(\xi)=0$；(2) 若 $f$ 有两阶导数，则存在 $\eta\in(a,+\infty)$ 使 $f''(\eta)=0$。

方法：(1) 若 $f'$ 恒不为零，由 Darboux 定理 $f'$ 恒正或恒负，$f$ 严格单调，与 $f(a^+)=f(+\infty)$ 矛盾。(2) 若 $f''$ 恒不为零，不妨设 $f''>0$；由 (1) 取 $\xi$ 使 $f'(\xi)=0$，则 $x>A>\xi$ 时 $f'(x)>k=f'(A)>0$，故 $f(x)\geqslant f(A)+k(x-A)$，得 $f(+\infty)=+\infty$，矛盾。

### 例 6.4.3 (二阶导数的介值型等式) @280

设实函数 $f$ 在 $\left[0,\dfrac{\pi}{4}\right]$ 上两阶可导，$f(0)=0$，$f'(0)=1$，$f\left(\dfrac{\pi}{4}\right)=1$。证明：存在 $\xi\in\left(0,\dfrac{\pi}{4}\right)$ 使得

$$f''(\xi)=2f(\xi)f'(\xi).$$

方法：记 $F=f'-f^{2}$，结论即 $F'(\xi)=0$。反设 $F'$ 在 $\left(0,\dfrac{\pi}{4}\right)$ 内不为零，由 Darboux 定理 $F'$ 恒正或恒负；若 $F'>0$，则 $F(x)>F(0)=1$，即 $(\arctan f(x)-x)'>0$，得 $\arctan f(x)-x>0$，特别 $f\left(\dfrac{\pi}{4}\right)>1$，矛盾。

### 命题 6.4.4 (二阶导数的 Lagrange 型公式) @280

设实函数 $f$ 在 $[a,b]$ 上可微，在 $(a,b)$ 内两阶可导，则存在 $\xi\in(a,b)$ 使得

$$f'(b)-f'(a)=f''(\xi)(b-a).$$

由于 $f'$ 在 $a,b$ 两点不一定连续，不能直接套用 Lagrange 中值定理。证明反设 $f''-k$（$k=\dfrac{f'(b)-f'(a)}{b-a}$）在 $(a,b)$ 内恒不为零，由 Darboux 定理它恒正或恒负，不妨设恒正；此时 $f'(x)-kx$ 在 $(a,b)$ 内严格单调增，由注 6.4.1 它在 $[a,b]$ 上连续，故 $f'(b)-kb>f'(a)-ka$，矛盾。
