---
chapter: 11
chapter_title: 曲线积分与曲面积分
section: "11.5"
section_title: "Green 公式, Gauss 公式, Stokes 公式"
pages: "313–325"
---

### 定义 (向量场) @313

对于区域 $\Omega\subseteq\mathbb{R}^n$，称 $\boldsymbol{F}:\Omega\to\mathbb{R}^n$ 为向量场。通常要求 $\boldsymbol{F}$ 具有一定的连续性乃至可微性。

## Ostrogradsky–Gauss 公式，Green 公式 @313

### 注 (Gauss 公式的通量解释) @313

设闭区域 $\overline{\Omega}\subset\mathbb{R}^3$ 有 $C^1$ 边界 $\Sigma=\partial\Omega$，$\boldsymbol{n}$ 为单位外法向量，流体速度 $(P,Q,R)$ 在 $\overline{\Omega}$ 上连续可微，则流出 $\Omega$ 的通量为

$$
\iint_\Sigma(P,Q,R)\cdot\boldsymbol{n}\,\mathrm{d}S.
$$

作轴平行划分后，小长方体流出的通量约为 $(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z})\Delta x\Delta y\Delta z$，故通量又等于散度在 $\Omega$ 上的三重积分。

### 定义 (单连通区域) @314

设 $\Omega\subseteq\mathbb{R}^n$ 为（闭）区域。若其中任一 $n-1$ 维闭曲面 $\Sigma$ 都可在 $\Omega$ 内连续收缩到一点（等价于 $\Sigma$ 所围区域含于 $\Omega$），称 $\Omega$ 为 $(n-1)$ 维单连通区域；若其中任一简单闭曲线都可在 $\Omega$ 内连续收缩到一点，称 $\Omega$ 为一维单连通。$\mathbb{R}^2$ 中单连通即一维单连通。直观上单连通区域就是没有“洞”的区域，$B_1(\boldsymbol{0})\setminus\{\boldsymbol{0}\}$ 的洞只含一点，称点洞。

### 定理 11.5.1 (Ostrogradskii–Gauss 公式，散度定理) @315

设 $\Omega\subset\mathbb{R}^n$ 是单连通有界区域，其边界 $\Sigma$ 按块 $C^1$ 光滑。若 $\boldsymbol{F}=(F_1,F_2,\cdots,F_n):\overline{\Omega}\to\mathbb{R}^n$ 连续可微，$\boldsymbol{\nu}$ 是 $\Sigma$ 的单位外法向量，则

$$
\int_\Sigma \boldsymbol{F}(\boldsymbol{x})\cdot\boldsymbol{\nu}(\boldsymbol{x})\,\mathrm{d}S=\int_\Omega \operatorname{div}\boldsymbol{F}(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}, \tag{11.5.3}
$$

其中

$$
\operatorname{div}\boldsymbol{F}(\boldsymbol{x})=\sum_{k=1}^{n}\frac{\partial F_k(\boldsymbol{x})}{\partial x_k}. \tag{11.5.5}
$$

当 $\Omega$ 不是单连通时，若 $\overline{\Omega}$ 能分成有限个单连通闭区域之并，(11.5.3) 仍成立。

### 注 (散度与三维形式) @316

$\operatorname{div}\boldsymbol{F}$ 称为 $\boldsymbol{F}$ 的散度，也常记作 $\nabla\cdot\boldsymbol{F}(\boldsymbol{x})$。当 $n=3$ 时 (11.5.3) 即

$$
\iint_\Sigma P\,\mathrm{d}y\mathrm{d}z+Q\,\mathrm{d}z\mathrm{d}x+R\,\mathrm{d}x\mathrm{d}y=\iiint_\Omega\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\right)\mathrm{d}x\mathrm{d}y\mathrm{d}z, \tag{11.5.2}
$$

$\Sigma=\partial\Omega$ 取正向，$\boldsymbol{n}=(\cos\alpha,\cos\beta,\cos\gamma)$。（原书此处将 $\partial R/\partial z$ 误印为 $\partial R/\partial y$）

### 注 11.5.1 (单连通性尚未严格定义) @316

上述描述不是严格定义：它只覆盖区域或闭区域，未回答单位球面这类集合是否单连通；若定义中包含单位球面，就须讨论一般连通集及“其上是否有闭曲面”等问题。严格定义有待拓扑学给出。

### 定理 11.5.2 (Green 公式) @316

设有界区域 $D\subset\mathbb{R}^2$ 的边界按段 $C^1$，$\overline{D}$ 可分割为有限个按段 $C^1$ 的单连通闭区域。若 $P,Q$ 为 $\overline{D}$ 上连续可微的实函数，则

$$
\int_L(P\cos\alpha+Q\cos\beta)\,\mathrm{d}s=\iint_D\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}\right)\mathrm{d}x\mathrm{d}y, \tag{11.5.8}
$$

$$
\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y, \tag{11.5.9}
$$

其中 $L$ 为 $D$ 的边界且取正向，$(\cos\alpha,\cos\beta)$ 为单位外法向量。

### 注 (Green 公式与 Gauss 公式形式的异同) @317

(11.5.8) 与三维 Gauss 公式的向量形式在形式上一致，而 (11.5.9) 与其坐标形式不一致，原因在于第二型曲线积分中曲线的方向由切向定义，而第二型曲面积分中曲面的方向由法向量定义。

### 推论 (平面区域面积的曲线积分公式) @317

设 $D$ 为边界分段光滑的平面有界区域，$\partial D$ 取正向，则

$$
|D|=\int_{\partial D}x\,\mathrm{d}y=-\int_{\partial D}y\,\mathrm{d}x=\frac{1}{2}\int_{\partial D}x\,\mathrm{d}y-y\,\mathrm{d}x. \tag{11.5.10}
$$

具体计算中最后一个表达式常比前两个更简单。

## Stokes 公式 @317

### 定理 11.5.3 (Stokes 公式) @317

设 $\Sigma$ 是 $\mathbb{R}^3$ 中分片 $C^1$ 的有界曲面，其边界 $L=\partial\Sigma$ 按段 $C^1$。若 $\boldsymbol{F}=(P,Q,R):\overline{\Sigma}\to\mathbb{R}^3$ 连续可微，$L$ 的方向与 $\Sigma$ 的方向满足右手法则，则

$$
\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z=\iint_\Sigma\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)\mathrm{d}y\mathrm{d}z+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)\mathrm{d}z\mathrm{d}x+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y. \tag{11.5.11}
$$

## 更一般的 Stokes 公式 @318

### 注 (微分形式与外微分) @318

$\Omega\subset\mathbb{R}^n$ 上足够光滑的函数 $f$ 称零阶微分形式；$f_1\mathrm{d}x_1+\cdots+f_n\mathrm{d}x_n$ 称一阶微分形式；$\sum_{1\leqslant i<j\leqslant n}f_{i,j}\mathrm{d}x_i\wedge\mathrm{d}x_j$ 称二阶微分形式，其中 $\mathrm{d}x_i\wedge\mathrm{d}x_j$ 是 $x_ix_j$ 平面上的有向面积微元。一般可引入 $k$ 阶微分形式 $(1\leqslant k\leqslant n)$，其性质与外积类似：具有多重线性与反交换律，故 $n+1$ 阶微分形式是平凡的。外微分依次定义为

$$
\mathrm{d}f=\sum_{k=1}^{n}\frac{\partial f}{\partial x_k}\mathrm{d}x_k,\qquad \mathrm{d}\omega_1=\sum_{k=1}^{n}\mathrm{d}f_k\wedge\mathrm{d}x_k,\qquad \mathrm{d}\omega_2=\sum_{1\leqslant i<j\leqslant n}\mathrm{d}f_{i,j}\wedge\mathrm{d}x_i\wedge\mathrm{d}x_j.
$$

### 注 (一般 Stokes 公式) @318

利用外微分，Green 公式、Ostrogradskii–Gauss 公式、Stokes 公式及 Newton–Leibniz 公式可统一为区域上的积分与边界上积分的关系

$$
\int_{\partial\Omega}\omega=\int_\Omega \mathrm{d}\omega, \tag{11.5.13}
$$

此类结果统称为 Stokes 公式；更一般的情形见流形上的微积分。

## 例题 @319

### 例 11.5.1 (三叶玫瑰线所围面积) @319

三叶玫瑰线在极坐标下为 $r=a\sin3\theta$ $(a>0)$，$\theta\in[0,\frac{\pi}{3}]\cup[\frac{2\pi}{3},\pi]\cup[\frac{4\pi}{3},\frac{5\pi}{3}]$，求其所围区域面积。解：一叶 $C_1$ 取逆时针方向，由 (11.5.10)

$$
S_1=\frac{1}{2}\int_{C_1}x\,\mathrm{d}y-y\,\mathrm{d}x=\frac{1}{2}\int_0^{\frac{\pi}{3}}a^2\sin^2 3\theta\,\mathrm{d}\theta=\frac{\pi a^2}{12},
$$

故总面积为 $\frac{\pi a^2}{4}$。

### 例 11.5.2 (补直线段用 Stokes 公式) @319

设 $C$：$x=t\cos(2\pi t)+t^3-2t$，$y=t\sin(4\pi t)$，$z=t^2$，$t$ 从 $0$ 到 $1$，计算 $\int_C P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$，其中 $P=(x\sin y+z^2+\sin y)\mathrm{e}^{x+y}$，$Q=(x\sin y+z^2+x\cos y)\mathrm{e}^{x+y}$，$R=2z\mathrm{e}^{x+y}$。解：补线段 $L$：$x=y=0$，$z=t$，$t$ 从 $1$ 到 $0$，则 $C\cup L$ 为闭曲线；以 $C\cup L$ 为边界的曲面上旋度积分为零，故原积分 $=-\int_L=\int_0^1 2z\,\mathrm{d}z=1$。

### 例 11.5.3 (补圆盘用 Gauss 公式) @320

设 $\Sigma$ 为半球面 $x^2+y^2+z^2=1$ $(z\geqslant0)$ 的上侧，计算 $\iint_\Sigma x^3\,\mathrm{d}y\mathrm{d}z+(\sin x+\cos y)\,\mathrm{d}z\mathrm{d}x+z\mathrm{e}^x\,\mathrm{d}x\mathrm{d}y$。解：补圆盘 $\Sigma_0$：$x^2+y^2\leqslant1$，$z=0$，取下侧，对 $\Sigma\cup\Sigma_0$ 用 Gauss 公式得 $\iiint(3x^2-\sin y+\mathrm{e}^x)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，由对称性化为 $\iiint(x^2+y^2+z^2+\mathrm{e}^z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，结果为 $\frac{2\pi}{5}+\frac{2\pi}{\mathrm{e}}$。

## 曲线积分和路径无关性，原函数的存在性 @321

### 定义 (曲线积分与路径无关) @321

设 $\Omega\subseteq\mathbb{R}^3$ 为区域。若 $\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$ 仅依赖于 $L$ 的起点与终点而不依赖于路径，则称该曲线积分与路径无关，起点 $A$、终点 $B$ 时记作 $\int_A^B P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$。所论曲线均按段 $C^1$。平面与高维情形类似；与路径无关等价于沿任何闭曲线的积分为零。

### 定理 11.5.4 (平面情形原函数存在的充要条件) @321

设 $D\subseteq\mathbb{R}^2$ 为单连通区域，$P,Q$ 为 $D$ 内的连续可微函数，则一阶微分形式 $P\,\mathrm{d}x+Q\,\mathrm{d}y$ 在 $D$ 中有原函数的充要条件是 $D$ 内成立

$$
\frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}.
$$

### 注 (循环常数) @322

当 $D$ 不是单连通区域时，若 $P,Q$ 连续可微且仍满足 $\frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}$，则 $D$ 内是否有整体原函数取决于绕各个洞的循环常数是否为零。绕某个洞的循环常数指 $\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y$，其中 $L$ 为 $D$ 中按逆时针方向行进的逐段光滑简单闭曲线，$L$ 所围区域含这个洞但不含其他洞。

### 定理 11.5.5 (空间情形原函数存在的充要条件) @322

设 $\Omega\subseteq\mathbb{R}^3$ 为一维单连通区域，$P,Q,R$ 为 $\Omega$ 内的连续可微函数，则一阶微分形式 $P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$ 在 $\Omega$ 中有原函数的充要条件是 $\Omega$ 中成立

$$
\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}=\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}=\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=0.
$$

## 场论初步 @322

### 定义 (梯度场、散度场、向量线) @322

由函数 $g$ 产生的向量场 $\nabla g$ 称为梯度场，又称保守场；由向量场 $\boldsymbol{F}$ 产生的数量场 $\operatorname{div}\boldsymbol{F}$ 称为散度场。若区域 $\Omega$ 中的曲线 $C$ 在每一点的切向量均与 $\Omega$ 中向量场 $\boldsymbol{F}$ 在该点的方向一致，则称 $C$ 为向量线。$\mathbb{R}^3$ 中常用 $\boldsymbol{i},\boldsymbol{j},\boldsymbol{k}$ 表示坐标轴正向单位向量 $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3$。

### 定义 (环量与旋度) @322

对连续可微的向量场 $\boldsymbol{F}=(P,Q,R)$ 及有向闭曲线 $C$，称 $\int_C \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{s}$ 为 $\boldsymbol{F}$ 沿 $C$ 的环量，称

$$
\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)\boldsymbol{i}+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)\boldsymbol{j}+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\boldsymbol{k}
$$

为 $\boldsymbol{F}$ 的旋度，记作 $\operatorname{curl}\boldsymbol{F}$ 或 $\operatorname{rot}\boldsymbol{F}$。

### 注 (无源场与无旋场) @322

散度处处为零的向量场称为无源场，旋度处处为零的向量场称为无旋场。

### 定义 (Hamilton 算子) @322

把 $\nabla$ 看作算子向量，称为 Hamilton（哈密顿）算子或 Nabla 算子：

$$
\nabla=\begin{pmatrix}\dfrac{\partial}{\partial x}\\[2pt]\dfrac{\partial}{\partial y}\\[2pt]\dfrac{\partial}{\partial z}\end{pmatrix}=\boldsymbol{i}\frac{\partial}{\partial x}+\boldsymbol{j}\frac{\partial}{\partial y}+\boldsymbol{k}\frac{\partial}{\partial z}.
$$

对足够光滑的 $f$ 与 $\boldsymbol{F}$ 有 $\operatorname{div}\boldsymbol{F}=\nabla\cdot\boldsymbol{F}$，$\operatorname{curl}\boldsymbol{F}=\nabla\times\boldsymbol{F}$。

### 注 (Laplace 算子与两个恒等式) @323

Laplace 算子 $\Delta$ 可表示为

$$
\Delta f=\frac{\partial^2 f}{\partial x^2}+\frac{\partial^2 f}{\partial y^2}+\frac{\partial^2 f}{\partial z^2}=\nabla\cdot\nabla f.
$$

另一方面

$$
\nabla\times\nabla f=\boldsymbol{0}, \tag{11.5.14}
$$

$$
\nabla\cdot(\nabla\times\boldsymbol{F})=0. \tag{11.5.15}
$$

## 分部积分公式，Green 第一、第二公式 @323

### 推论 (重积分的分部积分公式) @323

设 $\Omega\subset\mathbb{R}^n$ 是有 $C^1$ 边界的有界区域，$f\in C^1(\overline{\Omega})$，$\boldsymbol{F}\in C^1(\overline{\Omega};\mathbb{R}^n)$，$\boldsymbol{n}$ 为 $\partial\Omega$ 的单位外法向量，则由 Gauss 公式得

$$
\int_\Omega \nabla f\cdot\boldsymbol{F}\,\mathrm{d}\boldsymbol{x}=\int_{\partial\Omega}f\boldsymbol{F}\cdot\boldsymbol{n}\,\mathrm{d}S-\int_\Omega f\operatorname{div}\boldsymbol{F}\,\mathrm{d}\boldsymbol{x}. \tag{11.5.16}
$$

这可视作重积分的分部积分公式。

### 定理 (Green 第一公式) @323

设 $f\in C^1(\overline{\Omega})$，$g\in C^2(\overline{\Omega})$，在 (11.5.16) 中取 $\boldsymbol{F}=\nabla g$，得

$$
\int_\Omega(\nabla f\cdot\nabla g+f\Delta g)\,\mathrm{d}\boldsymbol{x}=\int_{\partial\Omega}f\frac{\partial g}{\partial\boldsymbol{n}}\,\mathrm{d}S. \tag{11.5.17}
$$

### 定理 (Green 第二公式) @323

若进一步 $f,g\in C^2(\overline{\Omega})$，在 (11.5.17) 中轮换 $f$ 与 $g$ 再与 (11.5.17) 相减，得

$$
\int_\Omega(f\Delta g-g\Delta f)\,\mathrm{d}\boldsymbol{x}=\int_{\partial\Omega}\left(f\frac{\partial g}{\partial\boldsymbol{n}}-g\frac{\partial f}{\partial\boldsymbol{n}}\right)\mathrm{d}S. \tag{11.5.18}
$$

### 注 (Green 第一公式的边界退化情形) @323

设 $f\in C^1(\overline{\Omega})$，$g\in C^2(\overline{\Omega})$，且 (i) $f|_{\partial\Omega}=0$ 或 (ii) $\frac{\partial g}{\partial\boldsymbol{n}}=0$，则由 (11.5.17)

$$
\int_\Omega f\Delta g\,\mathrm{d}\boldsymbol{x}=-\int_\Omega \nabla f\cdot\nabla g\,\mathrm{d}\boldsymbol{x}. \tag{11.5.19}
$$
