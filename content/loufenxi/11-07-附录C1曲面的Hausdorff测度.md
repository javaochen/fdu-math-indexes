---
chapter: 11
chapter_title: 曲线积分与曲面积分
section: "11.7"
section_title: "附录: $C^1$ 曲面的 Hausdorff 测度"
pages: "342–348"
---

### 注 (本附录的任务) @342

$k$ 维面积的严格定义（定义 11.2.4）在此重述为定义 11.7.1，本节据以证明正文所引的定理 11.2.1，即下面的定理 11.7.3；书中说明当 $k=n$ 时 $\frac{\omega_n}{2^n}(\operatorname{diam}B_j)^n$ 就是球 $B_j$ 的体积。

### 定义 11.7.1 (k 维 Hausdorff 球覆盖测度) @342

设 $E\subseteq\mathbb{R}^n$，$1\leqslant k\leqslant n$。满足 $\bigcup_{j=1}^{\infty}B_j\supseteq E$、$\operatorname{diam}(B_j)<\delta$ 的球列 $\{B_j\}_{j=1}^{\infty}$ 称为 $E$ 的 $\delta$ 球覆盖。定义 $E$ 的 $k$ 维（Hausdorff 球覆盖）测度为

$$
V_k(E)=\lim_{\delta\to0^+}V_{k,\delta}(E), \tag{11.7.1}
$$

其中

$$
V_{k,\delta}(E)=\frac{\omega_k}{2^k}\inf\left\{\sum_{j=1}^{\infty}(\operatorname{diam}(B_j))^k\ \Bigm|\ \{B_j\}_{j=1}^{\infty}\ \text{为}\ E\ \text{的}\ \delta\ \text{球覆盖}\right\}, \tag{11.7.2}
$$

$\omega_k$ 为 $\mathbb{R}^k$ 中单位球的体积，例如 $k=2$ 时 $\omega_2=\pi$。

### 注 (k=n 时的退化情形) @342

当 $k=n$ 时 $\frac{\omega_n}{2^n}(\operatorname{diam}B_j)^n$ 恰是球 $B_j$ 的体积，故 $V_n(E)$ 应为 $E$ 的外测度；书中指出这一点并不显而易见，须单独证明（命题 11.7.1）。

### 命题 11.7.1 (n 维测度即外测度) @342

对于 $E\subseteq\mathbb{R}^n$，$V_n(E)$ 即为 $E$ 的外测度 $m^*E$。

### 引理 11.7.2 (Gram 行列式与 k 阶子式) @343

设 $n\geqslant k\geqslant1$，$A$ 为 $n\times k$ 矩阵，则

$$
\det(A^{\mathrm{T}}A)=A\ \text{的所有}\ k\ \text{阶子式的平方和}. \tag{11.7.4}
$$

本引理等价于 Binet–Cauchy（比内–柯西）公式。

### 定理 11.7.3 ($C^1$ 曲面的 $k$ 维测度) @343

设 $1\leqslant k\leqslant n$，$D_0$ 为 $\mathbb{R}^k$ 中区域，单射 $\boldsymbol{\varphi}:D_0\to\mathbb{R}^n$ 连续可微，$D$ 为紧包含于 $D_0$ 的可测集，$\Sigma=\boldsymbol{\varphi}(D)$，则 $\Sigma$ 的 $k$ 维测度为

$$
V_k(\Sigma)=\int_D\sqrt{\det(\boldsymbol{\varphi}_{\boldsymbol{u}}^{\mathrm{T}}\boldsymbol{\varphi}_{\boldsymbol{u}})}\,\mathrm{d}\boldsymbol{u}, \tag{11.7.5}
$$

等价地

$$
V_k(\Sigma)=\int_D\sqrt{\boldsymbol{\varphi}_{\boldsymbol{u}}\ \text{的所有}\ k\ \text{阶子式的平方和}}\,\mathrm{d}\boldsymbol{u}. \tag{11.7.6}
$$
