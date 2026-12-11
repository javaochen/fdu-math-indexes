---
chapter: 2
chapter_title: 序列极限
section: "2.3"
section_title: Euclid空间中的基本概念
pages: "76–84"
---

## 线性空间 @76

### 定义 2.3.1 (实线性空间) @76

设 $X$ 为非空集，在 $X$ 上定义加法与数乘两种运算。若对任何 $x,y,z\in X$、$\lambda,\mu\in\mathbb{R}$ 成立：加法结合律、加法交换律、存在零元 $\mathbf{0}$、存在负元 $-x$、$1\cdot x=x$、数乘结合律 $\lambda(\mu x)=(\lambda\mu)x$、分配律 $\lambda(x+y)=\lambda x+\lambda y$ 与 $(\lambda+\mu)x=\lambda x+\mu x$，则称 $X$ 为实线性空间，其元素称向量，故又称向量空间。

### 注 (行向量、列向量与集合的代数运算) @76

$(x_1,x_2,\cdots,x_n)$ 称行向量，其转置称列向量；两者本质上无区别，但顾及矩阵运算应视为不同向量。$\mathbb{R}^n$ 中向量通常视为列向量。对 $A,B\subseteq X$、$\alpha,\beta\in\mathbb{R}$ 定义

$$\alpha A+\beta B=\{\alpha x+\beta y \mid x\in A,\ y\in B\}, \tag{2.3.1}$$

特别地 $A+B$ 称代数和，$A-B$ 称代数差；对 $x_0\in X$ 记 $A\pm x_0=A\pm\{x_0\}$，$A+x_0$ 也写作 $x_0+A$。

## 赋范线性空间 @77

### 定义 2.3.2 (范数、赋范线性空间) @77

设 $X$ 为实线性空间，映射 $\|\cdot\|:X\to\mathbb{R}$ 若对任何 $x,y\in X$、$\alpha\in\mathbb{R}$ 满足 (i) 非负性：$\|x\|\geqslant 0$，等号当且仅当 $x=\mathbf{0}$；(ii) 齐次性：$\|\alpha x\|=|\alpha|\,\|x\|$；(iii) 三角不等式：$\|x+y\|\leqslant\|x\|+\|y\|$，则称 $\|\cdot\|$ 为 $X$ 上的范数，$(X,\|\cdot\|)$ 为赋范线性空间。

### 构造 ($\mathbb{R}^n$ 中通常的范数与内积) @77

$$\|x\|=\sqrt{x_1^2+x_2^2+\cdots+x_n^2}, \tag{2.3.2}$$

$$x\cdot y\equiv\langle x,y\rangle=\sum_{k=1}^{n}x_ky_k. \tag{2.3.3}$$

前者是 $\mathbb{R}^n$ 中通常的范数，$\|x\|$ 也称 $x$ 的长度，今后简记为 $|x|$。

### 定理 2.3.1 (Cauchy–Schwarz 不等式) @78

设 $x,y\in\mathbb{R}^n$，则

$$|x\cdot y|\leqslant\|x\|\,\|y\|, \tag{2.3.4}$$

且等号成立当且仅当 $x,y$ 中一个是另一个的数乘。由此可证 $\|\cdot\|$ 满足三角不等式，确为范数。

## 度量空间 @78

### 定义 2.3.3 (度量、度量空间) @78

设 $X$ 为非空集，映射 $d:X\times X\to\mathbb{R}$ 若对任何 $x,y,z\in X$ 满足 (i) 非负性：$d(x,y)\geqslant 0$，等号当且仅当 $x=y$；(ii) 对称性：$d(x,y)=d(y,x)$；(iii) 三角不等式：$d(x,z)\leqslant d(x,y)+d(y,z)$，则称 $d$ 为 $X$ 上的度量或距离，$(X,d)$ 为度量空间或距离空间。在 $\mathbb{R}^n$ 中取 $d(x,y)=|x-y|$ 得 Euclid 距离。

### 注 (夹角与平行四边形法则) @79

非零向量 $x,y$ 的夹角 $\theta$ 的余弦由

$$\cos\theta=\frac{x\cdot y}{|x|\,|y|} \tag{2.3.6}$$

分析地定义（几何背景为余弦定理 $|x-y|^2=|x|^2-2|x|\,|y|\cos\theta+|y|^2$，即 (2.3.5)），故 (2.3.5) 是此定义的推论而非相反。由此还得平行四边形法则

$$|x-y|^2+|x+y|^2=2|x|^2+2|y|^2. \tag{2.3.7}$$

### 构造 ($p$-范数与有界集) @79

对 $p\in[1,+\infty)$ 定义

$$\|x\|_p=\left(\sum_{k=1}^{n}|x_k|^p\right)^{\frac{1}{p}}, \tag{2.3.8}$$

$$\|x\|_\infty=\max_{1\leqslant k\leqslant n}|x_k|. \tag{2.3.9}$$

$\|\cdot\|_p$ 称 $p$-范数，与 $2$-范数等价：存在 $C_{p,2}>C_{p,1}>0$ 使 $C_{p,1}|x|\leqslant\|x\|_p\leqslant C_{p,2}|x|$。$E\subseteq\mathbb{R}^n$ 称有界集，若存在 $M>0$ 使一切 $x\in E$ 满足 $|x|\leqslant M$；这等价于各分量组成的集合都有界。

## 收敛性 @80

### 定义 2.3.4 (点列收敛) @80

若 $\mathbb{R}^n$ 中点列 $\{x_k\}$ 满足 $\lim\limits_{k\to+\infty}|x_k-x|=0$，则称 $\{x_k\}$ 收敛到 $x$，记 $\lim\limits_{k\to+\infty}x_k=x$。由 $p$-范数与 $2$-范数的等价性，对任何 $p\in[1,+\infty]$，$\lim x_k=x$ 都等价于 $\lim\limits_{k\to+\infty}\|x_k-x\|_p=0$。

### 定理 2.3.2 (按分量收敛) @80

$\mathbb{R}^n$ 中点列 $\{x_k\}$ 收敛到 $x$，当且仅当 $\{x_k\}$ 的各分量收敛到 $x$ 的相应分量。

## 内点, 外点, 边界点 @80

### 构造 (球体与方体记号) @80

对 $\delta>0$ 与 $x_0\in\mathbb{R}^n$，记

$$B_\delta(x_0)=\{x \mid |x-x_0|<\delta\},\qquad Q_\delta(x_0)=\{x \mid \|x-x_0\|_\infty<\delta\},$$

分别称为以 $x_0$ 为心、$\delta$ 为半径的球体，以及以 $x_0$ 为心、以 $2\delta$ 为边长的（轴平行）方体。对 $E\subseteq\mathbb{R}^n$，$\complement E$ 表示 $\mathbb{R}^n\setminus E$。

### 定义 2.3.5 (内点、外点、边界点) @80

设 $E\subseteq\mathbb{R}^n$。(i) 若存在 $\delta>0$ 使 $B_\delta(x_0)\subseteq E$，称 $x_0$ 为 $E$ 的内点，内点全体称内部 $E^\circ$；若 $x_0$ 是 $V$ 的内点，称 $V$ 为 $x_0$ 的邻域。(ii) 若存在 $\delta>0$ 使 $B_\delta(x_0)\cap E=\varnothing$，称 $x_0$ 为外点，外点全体称外部 $O_E$。(iii) 既非内点又非外点者称边界点，等价于 $\forall\delta>0$，$B_\delta(x_0)$ 中既有 $E$ 中的点又有 $E$ 外的点；边界点全体称边界，记 $\partial E$。

### 注 ($\mathbb{R}^n$ 的三部分分解) @81

$\mathbb{R}^n$ 被分成两两不交的三部分：$E$ 的内部、外部和边界。内部的内部仍是内部，外部是余集的内部：

$$O_E=(\complement E)^\circ. \tag{2.3.13}$$

### 定义 2.3.6 (聚点、导集、孤立点) @81

设 $E\subseteq\mathbb{R}^n$。(i) 若对任何 $\delta>0$，$B_\delta(x_0)$ 含 $E$ 中无限多个点，称 $x_0$ 为 $E$ 的聚点（极限点），聚点全体称导集 $E'$。(ii) 若对任何 $\delta>0$，$B_\delta(x_0)$ 含 $E$ 中异于 $x_0$ 的点，称 $x_0$ 为 $E$ 的聚点。(iii) 若存在 $\delta>0$ 使 $B_\delta(x_0)\cap E=\{x_0\}$，称 $x_0$ 为 $E$ 的孤立点，孤立点全体记 $S_E$。其中 (i) 与 (ii) 等价。

### 命题 2.3.3 (各类点之间的关系) @82

设 $E\subseteq\mathbb{R}^n$，则 (i) 内点即不是边界点的聚点：$E^\circ=E'\setminus\partial E$；(ii) 外点即既非聚点又非孤立点的点：$O_E=\complement(E'\cup S_E)$；(iii) 边界点即孤立点或不是内点的聚点：$\partial E=S_E\cup(E'\setminus E^\circ)$；(iv) 聚点即内点或不是孤立点的边界点：$E'=E^\circ\cup(\partial E\setminus S_E)$；(v) 孤立点即不是聚点的边界点：$S_E=\partial E\setminus E'$。

## 开集, 闭集 @82

### 定义 2.3.7 (开集) @82

若 $E$ 中的点都是其内点，即 $E=E^\circ$，则称 $E$ 为开集。

### 定义 2.3.8 (闭集) @82

若 $E$ 包含其所有聚点，即 $E'\subseteq E$，则称 $E$ 为闭集。由此 $\varnothing$ 与 $\mathbb{R}^n$ 既是开集又是闭集，书中将证明这是 $\mathbb{R}^n$ 中仅有的两个既开又闭的集合。

### 命题 2.3.4 (闭集的等价条件) @82

设 $E\subseteq\mathbb{R}^n$，则 $E$ 为闭集当且仅当以下任一条成立：(i) $\partial E\subseteq E$；(ii) $\complement E$ 为开集；(iii) $E$ 中收敛点列的极限属于 $E$。

### 定理 2.3.5 (开集的并、交) @83

(i) 任意个开集的并是开集；(ii) 任意有限个开集的交是开集。

### 定理 2.3.6 (闭集的交、并) @83

(i) 任意个闭集的交是闭集；(ii) 任意有限个闭集的并是闭集。由命题 2.3.4 与 De Morgan 定律，可由定理 2.3.5 直接转化得到。

### 定义 2.3.9 (闭包) @83

称包含 $E$ 的最小闭集为 $E$ 的闭包，记作 $\overline{E}$：

$$\overline{E}=\bigcap_{F\in\mathcal{F}}F,\quad \mathcal{F}=\{F \mid E\subseteq F\subseteq\mathbb{R}^n,\ F\ \text{为闭集}\}. \tag{2.3.14}$$

更便于计算的关系式为

$$\overline{E}=E\cup E'=E\cup\partial E=\complement\big((\complement E)^\circ\big). \tag{2.3.15}$$

### 定义 2.3.10 (稠密、无处稠密) @83

若 $E\subseteq F\subseteq\overline{E}$，则称 $E$ 在 $F$ 中稠密。若 $E$ 的闭包没有内点，则称 $E$ 为无处稠密集，又称疏朗集。
