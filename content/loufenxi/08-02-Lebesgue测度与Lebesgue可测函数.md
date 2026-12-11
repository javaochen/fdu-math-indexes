---
chapter: 8
chapter_title: 积分
section: "8.2"
section_title: Lebesgue 测度与 Lebesgue 可测函数
pages: "16–32"
---

## Lebesgue 测度 @16

### 定义 (Lebesgue 外测度) @16

设 $E\subseteq\mathbb{R}^n$，称

$$
m^*E=\inf\left\{\sum_{k\in J}|R_k|\;\middle|\;\{R_k\mid k\in J\}\ \text{为至多可列的轴平行矩形集，且覆盖}\ E\right\} \tag{8.2.1}
$$

为 $E$ 的（$n$ 维）Lebesgue 外测度。定义中“至多可列”可换为“可列”，“轴平行（闭）矩形”可换为“轴平行开矩形”，值不变；直观上 $E$ 的体积不应大于 $m^*E$。

### 命题 (外测度的单调性与 $\sigma$ 次可加性) @17

(i) 单调性：若 $E\subseteq F$，则 $m^*E\leqslant m^*F$。

(ii) $\sigma$ 次可加性：若集族 $\{E_k\mid k\in J\}$ 至多可列，则

$$
m^*\left(\bigcup_{k\in J}E_k\right)\leqslant\sum_{k\in J}m^*(E_k). \tag{8.2.4}
$$

### 注 (内测度与体积的合理性) @17

若把 $m^*E$ 当作体积，则当轴平行矩形 $R$ 包含有界集 $E$ 时应有

$$
m^*E+m^*(R\setminus E)=|R|. \tag{8.2.5}
$$

由此定义 $E$ 的内测度

$$
m_*E=|R|-m^*(R\setminus E), \tag{8.2.6}
$$

体积不应小于 $m_*E$；当 (8.2.5) 成立，即 $m^*E=m_*E$ 时，便说 $E$ 的体积是这个公共值。

### 定义 8.2.1 (有界集的 Lebesgue 可测与测度) @17

设 $E\subseteq\mathbb{R}^n$ 有界。若有 $\mathbb{R}^n$ 中的轴平行矩形 $R$ 包含 $E$，使 (8.2.5) 成立，则称 $E$ 为 Lebesgue 可测集；此时 $m^*E$ 称为 $E$ 的 Lebesgue 测度或体积，记作 $mE$。

### 注 (轴平行矩形的测度) @17

对任何轴平行矩形 $R$ 及 $r$，成立

$$
m^*R=|R|,\qquad m^*(R\setminus r)=|R\setminus r|,\qquad |R|=|R\cap r|+|R\setminus r|, \tag{8.2.7}
$$

故轴平行矩形可测。下面证明 $E$ 的可测性与包含 $E$ 的矩形 $R$ 的选取无关。

### 定理 8.2.1 (Carathéodory 定理) @18

设有界集 $E\subseteq\mathbb{R}^n$，则 $E$ 为 Lebesgue 可测集的充要条件是 $E$ 满足 Carathéodory 条件：对任何 $F\subseteq\mathbb{R}^n$，

$$
m^*F=m^*(F\cap E)+m^*(F\setminus E). \tag{8.2.8}
$$

### 注 (内测度与包围矩形的选取无关) @18

设 $E$ 有界，$R,r$ 均为包含 $E$ 的轴平行矩形，则

$$
|R|-m^*(R\setminus E)=|r|-m^*(r\setminus E), \tag{8.2.10}
$$

即内测度 $m_*E$ 与 $R$ 的选取无关。

## 一般集合的 Lebesgue 测度 @19

### 定义 8.2.2 (一般集合的 Lebesgue 可测与测度) @19

设 $E\subseteq\mathbb{R}^n$。若对任何轴平行矩形 $R$，$E\cap R$ 可测，或等价地 $E$ 满足 Carathéodory 条件，则称 $E$ 为 Lebesgue 可测集（Lebesgue 可测）。此时称

$$
m^*E=\lim_{s\to+\infty}m^*\left(E\cap Q_s(0)\right)
$$

为 $E$ 的 Lebesgue 测度或体积，记作 $mE$；$\mathbb{R}^n$ 中可测集全体记为 $\mathscr{L}\equiv\mathscr{L}(\mathbb{R}^n)$。今后测度、可测均指 Lebesgue 测度与 Lebesgue 可测。

### 注 (无界集的内测度与内外测度刻画) @19

当 $E$ 无界时可定义

$$
m_*E=\lim_{s\to+\infty}m_*\left(E\cap Q_s(0)\right), \tag{8.2.11}
$$

并对内、外测度成立

$$
m^*E=\lim_{Q_s(0)\subseteq R}m^*(E\cap R),\qquad m_*E=\lim_{Q_s(0)\subseteq R}m_*(E\cap R). \tag{8.2.12}
$$

当 $m^*E$ 有限时，$E$ 可测当且仅当 $m^*E=m_*E$。

### 定义 (零测度集) @19

测度为 $0$ 的集合称为零测度集。$E$ 为零测度集当且仅当 $m^*E=0$。

### 定义 (几乎处处成立) @19

若集合 $E$ 中使某命题 $P$ 不成立的点全体是零测度集，则称 $P$ 在 $E$ 上几乎处处成立，记作 $P$ a.e. $E$。如 $\{x\in E\mid f(x)\neq g(x)\}$ 为零测度集时，称 $f$ 与 $g$ 在 $E$ 上几乎处处相等。

## Lebesgue 测度的基本性质 @19

### 注 (平移不变性) @19

对 $x_0\in\mathbb{R}^n$ 及 $E\subseteq\mathbb{R}^n$，$E$ 可测当且仅当 $E+x_0$ 可测，此时 $|E|=|E+x_0|$；一般地 $m^*E=m^*(E+x_0)$，$m_*E=m_*(E+x_0)$。

### 定义 8.2.3 ($\sigma$ 代数) @20

设 $\mathscr{M}$ 为非空集 $X$ 的子集族，若 (i) $\varnothing,X\in\mathscr{M}$；(ii) $E\in\mathscr{M}\Rightarrow X\setminus E\in\mathscr{M}$；(iii) $E_k\in\mathscr{M}\ (k\geqslant1)\Rightarrow\bigcup_{k=1}^{\infty}E_k\in\mathscr{M}$，则称 $\mathscr{M}$ 为 $X$ 上的 $\sigma$ 代数。此时 $E_k\in\mathscr{M}$ 还蕴涵 $E_1\setminus E_2$、$E_1\cup E_2$、$E_1\cap E_2$ 及 $\bigcap_{k=1}^{\infty}E_k$ 均属于 $\mathscr{M}$。

### 定理 8.2.2 (可测集构成 $\sigma$ 代数与测度的 $\sigma$ 可加性) @20

$\mathbb{R}^n$ 中 Lebesgue 可测集全体 $\mathscr{L}$ 构成 $\mathbb{R}^n$ 上的 $\sigma$ 代数，且 Lebesgue 测度具有 $\sigma$ 可加性（可列可加性）：若 $\{E_k\}$ 是一列两两不交的可测集，则

$$
m\left(\bigcup_{k=1}^{\infty}E_k\right)=\sum_{k=1}^{\infty}m(E_k). \tag{8.2.13}
$$

### 定义 (上限集、下限集与极限集) @21

称

$$
\varlimsup_{k\to+\infty}E_k=\bigcap_{k=1}^{\infty}\bigcup_{j=k}^{\infty}E_j,\qquad \varliminf_{k\to+\infty}E_k=\bigcup_{k=1}^{\infty}\bigcap_{j=k}^{\infty}E_j
$$

为集合列 $\{E_k\}$ 的上限集与下限集；二者相等时称之为极限集，记 $\lim\limits_{k\to+\infty}E_k$。$\{E_k\}$ 单调增加时 $\lim E_k=\bigcup_{k=1}^{\infty}E_k$，单调下降时 $\lim E_k=\bigcap_{k=1}^{\infty}E_k$。

### 推论 8.2.3 (可测集列的极限) @21

(i) 至多可列个可测集之交可测。(ii) 可测集列的上限集与下限集可测。(iii) 若 $\{E_k\}$ 单调增加，则 $E=\bigcup_{k=1}^{\infty}E_k$ 可测且 $mE=\lim\limits_{k\to+\infty}m(E_k)$。(iv) 若 $\{E_k\}$ 单调下降，则 $E=\bigcap_{k=1}^{\infty}E_k$ 可测；进一步，若 $m(E_k)$ 不恒为 $+\infty$，则 $mE=\lim\limits_{k\to+\infty}m(E_k)$。

### 定义 (Borel 集) @21

任意多个 $\sigma$ 代数之交仍是 $\sigma$ 代数，$2^{\mathbb{R}^n}$ 本身是 $\sigma$ 代数，故对 $2^{\mathbb{R}^n}$ 的任一子集 $\mathscr{F}$，存在 $\mathbb{R}^n$ 上包含 $\mathscr{F}$ 的最小 $\sigma$ 代数，称由 $\mathscr{F}$ 生成的 $\sigma$ 代数，记 $\sigma(\mathscr{F})$。用 $\mathscr{B}\equiv\mathscr{B}(\mathbb{R}^n)$ 表示 $\mathbb{R}^n$ 中全体开集生成的 $\sigma$ 代数（它也由全体闭集生成），称 $\mathscr{B}$ 中的元为 Borel 集或 Borel 可测集。

### 定义 (二进方体) @22

称集合

$$
2^k\left((j_1,j_2,\cdots,j_n)^{\mathrm{T}}+[0,1)^n\right),\qquad j_1,j_2,\cdots,j_n,k\in\mathbb{Z} \tag{8.2.16}
$$

为“半开半闭”的二进方体，其全体记为 $\mathscr{G}_{DQ}$。

### 引理 8.2.4 (开集分解定理) @22

$\mathbb{R}^n$ 中非空开集可以表示为可列个两两不交的半开半闭的二进方体之并。

### 定理 8.2.5 (Borel 集可测) @22

$\mathbb{R}^n$ 中的 Borel 集可测。

### 定理 8.2.6 (外测度的刻画) @22

集合 $E\subseteq\mathbb{R}^n$ 的外测度是所有包含 $E$ 的开集（可测集）的测度的下确界，即

$$
m^*E=\inf_{\substack{A\supseteq E\\ A\ \text{可测}}}mA=\inf_{\substack{V\supseteq E\\ V\ \text{开}}}mV. \tag{8.2.17}
$$

### 注 (内测度的刻画) @23

由定理 8.2.6 立即得到：$E\subseteq\mathbb{R}^n$ 的内测度是所有包含于 $E$ 的闭集（可测集）的测度的上确界，

$$
m_*E=\sup_{\substack{A\subseteq E\\ A\ \text{可测}}}mA=\sup_{\substack{F\subseteq E\\ F\ \text{闭}}}mF. \tag{8.2.18}
$$

### 定理 8.2.7 (可测集的开集与闭集逼近) @23

设 $E\subseteq\mathbb{R}^n$ 可测，则 (i) 对任何 $\varepsilon>0$ 存在开集 $G\supseteq E$，使 $m(G\setminus E)<\varepsilon$；(ii) 对任何 $\varepsilon>0$ 存在闭集 $F\subseteq E$，使 $m(E\setminus F)<\varepsilon$；(iii) 存在一列开集 $G_k$，使 $G=\bigcap_{k=1}^{\infty}G_k\supseteq E$ 且 $G\setminus E$ 为零测度集；(iv) 存在一列闭集 $\{F_k\}$，使 $F=\bigcup_{k=1}^{\infty}F_k\subseteq E$ 且 $E\setminus F$ 为零测度集。

### 注 ($G_\delta$ 集与 $F_\sigma$ 集) @23

一列开集之交称为 $G_\delta$ 集，一列闭集之并称为 $F_\sigma$ 集，它们都是 Borel 集。定理 8.2.7 表明可测集包含一个 $F_\sigma$ 集、包含于一个 $G_\delta$ 集，且二者之间只差一个零测度集。

### 注 (Jordan 测度与 Lebesgue 测度的比较) @23

对有界集 $E$，把 Jordan 外（内）测度中的有限覆盖（有限个内点不交矩形）改为可列覆盖（可列个），便得到 Lebesgue 外（内）测度，且有

$$
m^*E\leqslant|E|^*,\qquad m_*E\geqslant|E|_*. \tag{8.2.19}
$$

因此 $E$ Jordan 可测时 $m_*E=m^*E=|E|$，从而 $E$ Lebesgue 可测且 $mE=|E|$；Jordan 可测的无界集亦然。差别可以很大：$\mathbb{Q}\cap[0,1]$ 的 Jordan 外测度为 $1$，而 Lebesgue 外测度为 $0$。

## 几个集合的测度 @24

### 例 (可列集的测度为零) @24

单点集为零测度集，由可列可加性，可列个零测度集之并仍为零测度集。特别地，有理数集、代数数集都是零测度集；于是 $[0,1]$ 上全体无理数所成集合与全体超越数所成集合的测度均为 $1$。

### 例 (Liouville 数集是零测度集) @24

无理测度大于 $2$ 的实数全体测度为零。对 $\alpha>2$，令 $E_\alpha$ 为 $(0,1)$ 上无理测度大于 $\alpha$ 的数全体，则对 $k\geqslant1$，

$$
E_\alpha\subseteq E_{\alpha,k}=\bigcup_{n=k}^{\infty}\bigcup_{j=0}^{n}\left(\frac{j}{n}-\frac{1}{n^{\alpha}},\frac{j}{n}+\frac{1}{n^{\alpha}}\right),
$$

$$
m^*(E_\alpha)\leqslant m(E_{\alpha,k})\leqslant\sum_{n=k}^{\infty}\frac{2(n+1)}{n^{\alpha}},
$$

令 $k\to+\infty$ 得 $m^*E_\alpha\leqslant0$。故 Liouville 数全体是零测度集，但其势为 $\aleph$（连续势）。

### 注 (零测度集与 Borel 集的势) @25

由上述结果，所有零测度集（进而所有 Lebesgue 可测集）的势为 $2^{\aleph}$；而 Borel 集全体的势为 $\aleph$。因此存在不是 Borel 集的 Lebesgue 可测集。

### 构造 (Lebesgue 不可测集) @25

不可测集的存在性依赖选择公理。考虑 $\mathbb{R}$ 的非空子集族 $\mathscr{F}=\{(x+\mathbb{Q})\cap[0,1]\mid x\in\mathbb{R}\}$，取选择函数 $\varphi$ 使 $\varphi(A)\in A$，令 $E=\{\varphi(A)\mid A\in\mathscr{F}\}\subseteq[0,1]$，则 $p\neq q$ 时 $(p+E)\cap(q+E)=\varnothing$，且

$$
\bigcup_{p\in[0,1]\cap\mathbb{Q}}(p+E)\subseteq[0,2],\qquad \bigcup_{p\in\mathbb{Q}}(p+E)=\mathbb{R}.
$$

若 $E$ 可测，由可列可加性得 $+\infty=\sum_{p\in\mathbb{Q}}m(p+E)=\sum_{k=1}^{\infty}mE\leqslant2$，矛盾。故 $E$ 不可测（Vitali 构造）。

## Lebesgue 可测函数 @25

### 定义 8.2.4 (Lebesgue 可测函数与 Borel 可测函数) @25

设 $E\subseteq\mathbb{R}^n$ 为可测集，$f:E\to\mathbb{R}^k$。若对 $\mathbb{R}^k$ 中任何开集 $V$，$f^{-1}(V)$ 可测，则称 $f$ 为 $E$ 上的（Lebesgue）可测函数。若对 $\mathbb{R}^k$ 中任何开集 $V$，$f^{-1}(V)$ 均 Borel 可测，则称 $f$ 为 $E$ 上的 Borel 可测函数；此时 $E$ 本身必为 Borel 可测集。

### 注 (记号 $E\{\varphi\in F\}$) @25

$E\{\varphi\in F\}$ 表示集合 $\{x\in E\mid\varphi(x)\in F\}$；当 $E$ 为 $\varphi$ 的定义域时它即 $\varphi^{-1}(F)$。$E$ 明确时 $E\{\varphi\in F\}$ 简记为 $\{\varphi\in F\}$。

### 命题 8.2.8 (用闭集刻画可测性) @26

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}^k$，则 $f$ 可测当且仅当对 $\mathbb{R}^k$ 中任何闭集 $F$，$f^{-1}(F)$ 可测。

### 定理 8.2.9 (用 Borel 集刻画可测性) @26

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}^k$，则 $f$ 可测当且仅当对 $\mathbb{R}^k$ 中任何 Borel 集 $B$，$f^{-1}(B)$ 可测。

### 定义 (简单函数) @26

若 $E$ 是两两不交的可测集 $E_1,E_2,\cdots,E_j$ 的并，$f$ 在每一个 $E_i\ (1\leqslant i\leqslant j)$ 上取常值，则称 $f$ 为 $E$ 上的简单函数。简单函数必可测。

### 例 (不可测函数) @26

取 $W$ 为不可测集，则其特征函数 $\chi_W$ 为不可测函数。

## 可测函数的基本性质 @26

### 命题 8.2.10 (向量值函数可测的充要条件) @26

设 $E\subseteq\mathbb{R}^n$ 可测，$f=(f_1,f_2,\cdots,f_k):E\to\mathbb{R}^k$，则 $f$ 可测当且仅当 $f_1,f_2,\cdots,f_k$ 可测。

### 命题 8.2.11 (实函数可测的等价条件) @27

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}$，则以下条件均等价于 $f$ 可测：(i) 对任何 $\alpha\in\mathbb{R}$，$\{f>\alpha\}$ 可测；(ii) 对任何 $\alpha\in\mathbb{R}$，$\{f\geqslant\alpha\}$ 可测；(iii) 对任何 $\alpha\in\mathbb{R}$，$\{f<\alpha\}$ 可测；(iv) 对任何 $\alpha\in\mathbb{R}$，$\{f\leqslant\alpha\}$ 可测。

### 注 (取值于广义实数系的可测函数) @27

对 $g:E\to[-\infty,+\infty]$，若 $\{g>\alpha\}$ 对任何 $\alpha\in\mathbb{R}$ 可测，则称 $g$ 可测。有了命题 8.2.10，讨论函数的可测性时一般只需考虑实函数情形。

### 命题 8.2.12 (可测函数的线性组合) @27

设 $E\subseteq\mathbb{R}^n$ 可测，$f_1,f_2:E\to\mathbb{R}$ 可测，则对任何 $\alpha,\beta\in\mathbb{R}$，$\alpha f_1+\beta f_2$ 可测。

### 命题 8.2.13 (上确界、下确界与上下极限) @27

设 $E\subseteq\mathbb{R}^n$ 可测，$f_j:E\to[-\infty,+\infty]$ 可测 $(j\geqslant1)$，则 $g=\sup\limits_{j\geqslant1}f_j$ 与 $h=\inf\limits_{j\geqslant1}f_j$ 均可测；进而 $\varlimsup\limits_{j\to+\infty}f_j$ 与 $\varliminf\limits_{j\to+\infty}f_j$ 均可测。

### 推论 8.2.14 (绝对值与正负部) @27

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}$ 可测，则 $|f|$、$f^+$、$f^-$ 可测。

### 定理 8.2.15 (简单函数逼近) @27

设 $E\subseteq\mathbb{R}^n$ 可测。(i) 非负函数 $f:E\to[0,+\infty]$ 可测的充要条件是存在单调增加的非负简单函数列 $\{f_j\}$（几乎处处）收敛于 $f$。(ii) $f:E\to\mathbb{R}^k$ 可测的充要条件是存在简单函数列 $\{f_j\}$（几乎处处）收敛于 $f$。

### 定理 8.2.16 (Carathéodory 复合定理) @28

设 $E_1\subseteq\mathbb{R}^{n_1}$、$E_2\subseteq\mathbb{R}^{n_2}$ 可测，$f:E_1\times E_2\to\mathbb{R}^k$ 为 Carathéodory 函数，即对固定 $y\in E_2$，$f(\cdot,y)$ 可测，对固定 $x\in E_1$，$f(x,\cdot)$ 连续。若 $\varphi:E_1\to E_2$ 可测，则 $x\mapsto f(x,\varphi(x))$ 是 $E_1$ 上的可测函数。

### 定理 8.2.17 (Borel 可测函数的复合) @28

设 $f:\mathbb{R}^{n_1}\times\mathbb{R}^{n_2}\to\mathbb{R}^k$ Borel 可测。若 $\varphi:\mathbb{R}^{n_1}\to\mathbb{R}^{n_2}$ 可测，则 $x\mapsto f(x,\varphi(x))$ 是 $\mathbb{R}^{n_1}$ 上的可测函数。

### 例 8.2.1 (逐点可测而复合不可测) @28

取 $E\subset\mathbb{R}$ 不可测，$F=\{(x,x)\mid x\in E\}$，$f(x,y)=\chi_F(x,y)$。则对任何 $x\in\mathbb{R}$，$f(x,\cdot)$ 与 $f(\cdot,x)$ 在 $\mathbb{R}$ 上可测但不连续；又 $F$ 是 $\mathbb{R}^2$ 中的零测度集，故 $f$ 是 $\mathbb{R}^2$ 上的可测函数，而 $x\mapsto f(x,x)=\chi_E(x)$ 不可测。由此可见 $F$ 不是 Borel 集。

### 命题 8.2.18 (连续函数可测) @28

设 $E\subseteq\mathbb{R}^n$ 可测，$g:E\to\mathbb{R}^k$ 连续，则 $g$ 可测。

### 命题 8.2.19 (可测函数的乘积与商) @28

设 $E\subseteq\mathbb{R}^n$ 可测，$f_1,f_2$ 为 $E$ 上的实可测函数，则 $f_1f_2$ 可测；进一步，若 $f_2\neq0$，则 $\dfrac{f_1}{f_2}$ 可测。

## Egorov 定理, Riesz 定理, Luzin 定理 @29

### 定义 8.2.5 (依测度收敛) @29

设 $E\subseteq\mathbb{R}^n$ 可测，$f,f_k:E\to\mathbb{R}\ (k\geqslant1)$ 可测。若对任何 $\varepsilon>0$，

$$
\lim_{k\to+\infty}mE\{|f_k-f|>\varepsilon\}=0,
$$

则称 $\{f_k\}$ 在 $E$ 上依测度收敛于 $f$。

### 定理 8.2.20 (Egorov 定理) @29

设 $E\subset\mathbb{R}^n$ 为测度有限的可测集，$E$ 上的可测函数列 $\{f_k\}$ 在 $E$ 上几乎处处收敛于实函数 $f$，则 (i) $\{f_k\}$ 一定依测度收敛于 $f$；(ii) 对任何 $\varepsilon>0$，存在 $E_\varepsilon\subseteq E$，使 $m(E\setminus E_\varepsilon)<\varepsilon$，而 $\{f_k\}$ 在 $E_\varepsilon$ 上一致收敛于 $f$，即

$$
\lim_{k\to+\infty}\sup_{x\in E_\varepsilon}|f_k(x)-f(x)|=0. \tag{8.2.21}
$$

### 定理 8.2.21 (Riesz 定理) @30

设 $E\subseteq\mathbb{R}^n$ 可测，$E$ 上的可测函数列 $\{f_k\}$ 依测度收敛于 $f$，则存在 $\{f_k\}$ 的子列在 $E$ 上几乎处处收敛于 $f:E\to\mathbb{R}$。

### 例 8.2.2 (依测度收敛而不几乎处处收敛) @30

令 $\{f_n\}$ 是函数集 $\left\{\chi_{\left[\frac{j}{k},\frac{j+1}{k}\right]}\mid k\geqslant j\geqslant0\right\}$ 的一个排列，则 $\{f_n\}$ 在 $\mathbb{R}$ 上依测度收敛于零，但在 $[0,1]$ 上处处不收敛。此例中 $\{f_n\}$ 的任何子列都有几乎处处收敛的子列，且这样的子列必几乎处处收敛到零，而 $\{f_n\}$ 本身并不几乎处处收敛。

### 定理 8.2.22 (Luzin 定理) @30

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}$ 可测，则对任意 $\varepsilon>0$，存在闭集 $E_\varepsilon\subseteq E$，使 $m(E\setminus E_\varepsilon)<\varepsilon$，而 $f$ 限制在 $E_\varepsilon$ 上是连续的。

### 注 8.2.1 (Luzin 定理的等价表述) @31

结合定理 8.7.13，Luzin 定理的结果可表述为：对于可测函数 $f:E\to\mathbb{R}$，存在 $E$ 上的连续函数 $g$，使得 $\{f\neq g\}$ 的测度小于 $\varepsilon$。
