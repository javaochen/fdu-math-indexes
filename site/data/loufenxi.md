# 数学分析（楼红卫）

作者：楼红卫

源文件：楼分析.pdf

> 含上下两册：第一章至第七章为上册，第八章至第十二章为下册；PDF 共 790 页。

> 本文件由数学命题索引自动生成，包含正文陈述与已录入习题；习题可能尚未完全录入。

## 第1章 实数

### 1.1 集合与映射（p7–21）

#### 集合 @7

**注 (集合与元素)** @7

集合是最基本的概念，只能描述而不能定义。Cantor 的刻画：直观或思维中相异而确定之物，其总括之全体即为集合，组成集合之物称为元素。元素是否属于集合是确定的，集合由全部元素确定。

**注 (外延原则与概括原则)** @8

外延原则：一个集合由它的元素唯一确定。概括原则：对描述对象 $x$ 的任一性质或条件 $P(x)$，存在集合 $S$，其元素恰为具有性质 $P$ 的那些对象。

**注 (集合的表示法与常用数集记号)** @8

枚举法如 $A=\{1,2,3\}$、$\mathbb{N}=\{0,1,2,\cdots,n,\cdots\}$（给出变化规律者亦归入此法）；描述法如 $\{x \mid P(x)\ \text{成立}\}$，例如

$$ \mathbb{Q}=\left\{\frac{q}{p} \;\middle|\; p\ \text{为正整数},\ q\ \text{为整数}\right\}. $$

$\mathbb{Z},\mathbb{Z}_{+},\mathbb{Q},\mathbb{Q}_{+},\mathbb{R},\mathbb{R}_{+},\mathbb{C}$ 依次表示整数、正整数、有理数、正有理数、实数、正实数、复数集。

**注 (Russell 悖论)** @9

令 $A=\{B \mid B\notin B\}$。若 $A\in A$，按定义 $A\notin A$；若 $A\notin A$，又得 $A\in A$，两种情形均矛盾。Russell 于 1901 年发现此悖论，引发第三次数学危机，概括原则须由一组公理替代。

**构造 (替代概括原则的六条原则)** @9

原则 1（空集存在）存在不含任何元素的空集 $\varnothing$；原则 2（对集合存在）对集合 $x,y$ 有 $\{x,y\}$，并定义有序对 $(x,y)=\{\{x\},\{x,y\}\}$；原则 3（幂集存在）$2^E=\{A \mid A\subseteq E\}$；原则 4（并集存在）$\bigcup S$ 由 $S$ 的所有元素的元素组成；原则 5（子集分离）$E=\{x \mid P(x)\ \text{成立},\ x\in S\}$ 是集合；原则 6（替换）类函数 $F$ 在集合 $S$ 上的像 $\{y \mid \exists x\in S,\ y=F(x)\}$ 是集合。

#### 关系与映射 @10

**定义 1.1.1 (Descartes 乘积)** @10

$$E\times F=\{(x,y) \mid x\in E,\ y\in F\}$$

称为 $E$ 和 $F$ 的 Descartes（笛卡儿）乘积。更一般地，$E_1\times E_2\times\cdots\times E_n=\{(x_1,x_2,\cdots,x_n) \mid x_k\in E_k,\ k=1,2,\cdots,n\}$；当 $E_1=\cdots=E_n=E$ 时记作 $E^n$。

**定义 1.1.2 (关系)** @11

$E\times F$ 的子集 $R$ 称为 $E$ 和 $F$ 间的关系，也称对应；$(x,y)\in R$ 记作 $xRy$。称 $\operatorname{dom}R=\{x \mid \exists y\in F,\ \text{s.t.}\ xRy\}$ 为定义域，$\operatorname{ran}R=\{y \mid \exists x\in E,\ \text{s.t.}\ xRy\}$ 为值域。

**定义 1.1.3 (等价关系)** @11

设 $R$ 是 $E$ 与其自身间的关系，若成立 (i) 自反性 $\forall x\in E,\ xRx$；(ii) 对称性 $xRy\Rightarrow yRx$；(iii) 传递性 $xRy,\ yRz\Rightarrow xRz$，则称 $R$ 为 $E$ 上的等价关系，常用 $\sim$ 表示。

**定义 1.1.4 (映射、单射、满射、双射)** @11

若对 $E$ 中任一 $x$，均有 $F$ 中唯一的 $y$ 与之 $R$-相关，则称关系 $R$ 为映射或函数，$y=R(x)$ 称为 $x$ 的像，$x$ 称为 $y$ 的逆像，记 $R:E\to F$。若 $x_1\neq x_2$ 时 $R(x_1)\neq R(x_2)$，称 $R$ 为单射；若 $\operatorname{ran}R=F$，称 $R$ 为满射；既单又满称为双射。

**定义 (限制与延拓)** @12

设 $f$ 定义在 $E$ 上，$W\subseteq E$，在 $W$ 上定义 $g(x)=f(x)\ (\forall x\in W)$，称 $g$ 为 $f$ 在 $W$ 上的限制，记 $f|_{W}$；$f$ 称为 $g$ 在 $E$ 上的延拓。

**定义 1.1.5 (逆映射)** @12

若 $f:E\to F$ 是单射，则对任何 $y\in\operatorname{ran}f$，存在唯一的 $x$ 满足 $y=f(x)$，记 $x=f^{-1}(y)$，得到映射 $f^{-1}:\operatorname{ran}f\to E$，称为 $f$ 的逆映射。

**定义 1.1.6 (复合映射)** @12

对于映射 $f:E\to F$ 及 $g:F\to G$，将 $x\in E$ 映为 $g(f(x))\in G$ 的映射 $x\mapsto g(f(x))$ 称为 $g$ 和 $f$ 的复合映射，记为 $g\circ f$。

**定义 (并、交、差与补集)** @12

$$\bigcup_{\alpha\in I}A_\alpha=\{x \mid \exists\alpha\in I,\ \text{s.t.}\ x\in A_\alpha\},\qquad \bigcap_{\alpha\in I}A_\alpha=\{x \mid \forall\alpha\in I,\ \text{有}\ x\in A_\alpha\}.$$

$$A\setminus B=\{x \mid x\in A,\ \text{且}\ x\notin B\}.$$

当 $A$ 为全集时，$A\setminus B$ 称为 $B$ 的补集，记作 $\complement B$。

**定理 1.1.1 (De Morgan 定律)** @13

设有集合 $X$ 及集族 $\{A_\alpha \mid \alpha\in I\}$，则

$$X\setminus\bigcup_{\alpha\in I}A_\alpha=\bigcap_{\alpha\in I}(X\setminus A_\alpha),\qquad X\setminus\bigcap_{\alpha\in I}A_\alpha=\bigcup_{\alpha\in I}(X\setminus A_\alpha).$$

**注 (含量词命题的否定)** @13

含 $\forall$、$\exists$ 的命题，其否定可如此得到：将 $\forall$ 改为 $\exists$、$\exists$ 改为 $\forall$，结论性陈述加以否定（如 $<$ 改 $\geqslant$、$\in$ 改 $\notin$），而作为条件的陈述不变。

#### 集合的势 @13

**定义 1.1.7 (基数与势)** @13

集合 $A$ 的“元素个数”称为基数或势，记作 $\overline{A}$。(i) 若存在 $E$ 到 $F$ 的双射，称 $E$ 和 $F$ 有相同的基数，记 $\overline{E}=\overline{F}$；(ii) 若 $E=\varnothing$ 或存在 $n\geqslant 1$ 使 $\overline{E}=\overline{\{1,2,\cdots,n\}}$，称 $E$ 为有限集，$\overline{E}$ 依次记为 $0$ 和 $n$；(iii) 若 $\overline{E}=\overline{\mathbb{N}}$，称 $E$ 为可数集或可列集，其基数记为 $\aleph_0$；(iv) 若存在 $E$ 到 $F$ 的单射，称 $\overline{E}\leqslant\overline{F}$（或 $\overline{F}\geqslant\overline{E}$），若又 $\overline{E}\neq\overline{F}$ 则记 $\overline{E}<\overline{F}$；(v) 若 $\overline{E}\leqslant\aleph_0$，称 $E$ 为至多可数集或至多可列集。

**定理 1.1.2 (幂集的势严格更大)** @14

对任何集合 $E$，成立

$$\overline{2^E}>\overline{E}.$$

因此 $2^E$ 的基数记为 $2^{\overline{E}}$；$A\subseteq E$ 的特征函数 $\chi_A$（在 $A$ 上取 $1$、在 $E\setminus A$ 上取 $0$）表明 $2^E$ 与 $\{0,1\}^E$ 等势。

**推论 1.1.3 (幂集的势严格更大)** @14

$$2^{\aleph_0}>\aleph_0.$$

**定理 1.1.4 (可列个可列集之并)** @14

可列个可列集的并是可列集；证明中的对角线枚举同时表明，可列个至多可列集之并仍是至多可列集。该结果可写成

$$\aleph_0^2=\aleph_0\times\aleph_0=\aleph_0, \tag{1.1.1}$$

反复运用得

$$\aleph_0^n=\aleph_0,\quad \forall n\geqslant 1. \tag{1.1.2}$$

**推论 1.1.5 (有理数集可列)** @15

由 $\mathbb{Q}=\bigcup_{n\in\mathbb{N}_{+}}\left\{\frac{m}{n} \mid m\in\mathbb{N}\right\}\cup\bigcup_{n\in\mathbb{N}_{+}}\left\{-\frac{m}{n} \mid m\in\mathbb{N}\right\}$ 知，有理数集是可列集。

**定义 (代数数与超越数)** @15

非零整系数多项式的（复）零点称为代数数，其余的复数称为超越数。

**推论 1.1.6 (代数数集可列)** @15

代数数集是可列集。

**定理 1.1.7 (连续统不可数)** @15

$$\aleph>\aleph_0,$$

其中 $\aleph=\overline{\mathbb{R}}$ 称为连续统或连续势（原书用 $\aleph$ 记连续统，注意与 $\aleph_0$ 区分）。

**定义 (Liouville 数)** @16

若实数 $x$ 满足：对任何 $n\in\mathbb{Z}_{+}$，存在整数 $p>1$ 和整数 $q$ 使得

$$0<\left|x-\frac{q}{p}\right|<\frac{1}{p^n}, \tag{1.1.3}$$

则称 $x$ 为 Liouville 数。此时满足 (1.1.3) 的整数对 $(p,q)$ 必有无限多对。

**定理 1.1.8 (Liouville 定理)** @16

设 $n\geqslant 2$，无理数 $x$ 是某个 $n$ 次整系数多项式的零点，则存在常数 $A>0$，使得对任何整数 $q$ 和正整数 $p$ 成立

$$\left|x-\frac{q}{p}\right|>\frac{A}{p^n}.$$

因此所有代数数都不是 Liouville 数。

**例 (Liouville 常数)** @16

$$\alpha=0.110001000000000000000001000\cdots=\sum_{k=1}^{\infty}10^{-k!}$$

是 Liouville 数，也是历史上第一个具体给出的超越数（Liouville，1844 年）。

**注 (无理测度)** @17

实数 $x$ 的无理测度定义为 $\sup\{\alpha \mid$ 存在无限多对整数 $(p,q)$ 满足 (1.1.4)$\}$，其中

$$0<\left|x-\frac{q}{p}\right|<\frac{1}{p^{\alpha}}. \tag{1.1.4}$$

$\mathrm{e}$ 的无理测度为 $2$，$\pi$ 的无理测度不超过 $7.6063$。

**注 (基数比较的三个问题)** @17

问题 1（反对称性）：$\overline{E}\leqslant\overline{F}$ 与 $\overline{F}\leqslant\overline{E}$ 同时成立时，是否有 $\overline{E}=\overline{F}$？问题 2（三歧性）：$\overline{E}<\overline{F}$、$\overline{E}=\overline{F}$、$\overline{E}>\overline{F}$ 是否必有其一成立？问题 3（连续统问题）：是否存在集合 $E$ 使 $\aleph_0<\overline{E}<\aleph$？

**定理 1.1.9 (Bernstein 定理)** @17

设 $\overline{A}\leqslant\overline{B}$ 且 $\overline{B}\leqslant\overline{A}$，则 $\overline{A}=\overline{B}$。（Cantor–Bernstein–Schröder 定理）

**定理 1.1.10 (连续统的势)** @18

$$\aleph=2^{\aleph_0}.$$

**定理 1.1.11 (连续统的幂)** @18

$$\aleph^{\aleph_0}=\aleph.$$

由此 $\overline{\mathbb{R}^3}=\aleph$、$\aleph_0^{\aleph_0}=\aleph$，而 $\mathbb{R}$ 上实函数全体的势为 $2^{\aleph}>\aleph$。

**注 (连续统假设与 ZFC)** @19

Hartogs（1915）证明基数三歧性与选择公理等价。Cantor 提出连续统假设 $\aleph_1=2^{\aleph_0}$（$\aleph_1$ 为 $\aleph_0$ 的下一个势）；Gödel（1938）证明它与 ZFC 不矛盾，Cohen（1963）证明它对 ZFC 独立，故在 ZFC 中不能判定其真假。广义连续统假设为 $\aleph_{k+1}=2^{\aleph_k}$。

**定义 (选择公理)** @19

设 $\{E_\alpha \mid \alpha\in I\}$ 是一集族，若每个 $E_\alpha$ 非空，则可从每个 $E_\alpha$ 中取出元素 $e_\alpha$ 构成集合 $\{(e_\alpha,E_\alpha) \mid \alpha\in I\}$；换言之，存在选择函数 $f$ 使 $f(E_\alpha)\in E_\alpha$。

**定理 1.1.12 (Banach–Tarski 定理)** @20

若选择公理成立，则可把一个单位球体分成 $A,B,C,D,E$ 五份，其中 $A,B,C$ 经平移和旋转可拼成一个新的单位球体，$D,E$ 经刚体运动也可拼成另一个新的单位球体。

### 1.2 第一次数学危机（p22–24）

**注 (Pythagoras 学派的可公度信念)** @22

Pythagoras 学派信奉任何两个同类型的量都“可公度”：对线段 $\ell$ 与 $L$，存在线段 $s$ 使二者分别是 $s$ 的 $m$ 倍与 $n$ 倍。若把 $\ell$ 的长度定为 $1$，则 $L$ 的长度为 $\frac{n}{m}$，由此可定义所有线段的长。

**例 (等腰直角三角形斜边与直角边不可公度)** @22

由勾股定理，直角边长为 $a$ 的等腰直角三角形，其斜边 $c$ 满足 $c^2=2a^2$；图 1.1 以面积 $4\times\frac{1}{2}a^2=2a^2$ 得同一结论。取 $a=1$ 得 $c^2=2$，这就是 $\sqrt{2}$ 为无理数的发现。但在本章完成实数系构造之前 $\sqrt{2}$ 尚无定义，故当时应表述为“$2$ 不是任何有理数的平方”。

**注 (Hippasus 与危机的记载)** @23

通常认为不可公度数是 Pythagoras 学派的 Hippasus（希帕索斯）发现的。有人主张他是在研究正五边形时发现其边长与对角线长不可公度；也有人认为 Pythagoras 本人早已知晓，因违背其哲学而未公布。为解决不可公度性，Eudoxus（欧多克索斯）建立了比例论。

**命题 (正五边形边长与对角线长不可公度)** @23

设正五边形 $ABCDE$ 的边长为 $a$、对角线长为 $b$，其内接小正五边形 $A'B'C'D'E'$ 的边长与对角线长为

$$a'=2a-b,\qquad b'=b-a,$$

且 $0<a'<a$，$0<b'<b$。若 $a,b$ 可公度，则可同乘一数化为正整数，于是不断得到更小的正整数对；而小于 $a$ 的正整数只有有限个，矛盾。

**定义 (Eudoxus 比例)** @23

对同类量 $a,b$ 与 $A,B$，$\frac{a}{b}=\frac{A}{B}$ 指：对任何正整数 $m,n$，下列三者有且只有一个成立：

$$ma>nb\ \text{且}\ mA>nB;\quad ma<nb\ \text{且}\ mA<nB;\quad ma=nb\ \text{且}\ mA=nB.$$

$\frac{a}{b}>\frac{A}{B}$ 指存在正整数 $m,n$ 使 $ma>nb$ 而 $mA$ 不大于 $nB$。

**注 (Eudoxus 比例论的局限与影响)** @24

在 Eudoxus 的比例论中，比例不是数，故它对第一次数学危机给出的解决方案并不完备。但它把 $\frac{a}{b}$ 刻画为两个有理数集合

$$L=\left\{\frac{m}{n}\ \middle|\ \frac{m}{n}<\frac{a}{b}\right\},\qquad U=\left\{\frac{m}{n}\ \middle|\ \frac{m}{n}>\frac{a}{b}\right\},$$

$L$ 中每个比例都小于 $U$ 中每个比例，这是 Dedekind（戴德金）用分割构造实数的思想源泉。

### 1.3 实数公理系统（p25–33）

#### 自然数公理 @25

**构造 (Peano 自然数公理)** @25

满足以下性质的集合 $\mathbb{N}$ 称为自然数集（Peano，1889）：(a) $0\in\mathbb{N}$；(b) 每个确定的数 $n$ 有唯一后继 $n^+$；(c) $0$ 不是任何数的后继；(d) 不同的数有不同的后继，即 $m\neq n\Rightarrow m^+\neq n^+$；(e) 若 $E\subseteq\mathbb{N}$ 含 $0$ 及其中每个元素的后继，则 $E=\mathbb{N}$。公理只涉及序而不涉及四则运算。

**构造 (Von Neumann 自然数)** @25

$$0\overset{\mathrm{def}}{=}\varnothing,\quad 1\overset{\mathrm{def}}{=}\{0\},\quad 2\overset{\mathrm{def}}{=}\{0,1\},\quad 3\overset{\mathrm{def}}{=}\{0,1,2\},\quad n+1\overset{\mathrm{def}}{=}n\cup\{n\}=\{0,1,\cdots,n\},$$

即每个自然数就是小于它的全体自然数之集。

**定义 (自然数的加法)** @25

对 $m,n\in\mathbb{N}$ 定义 $n+0=n$，$m+n^+=(m+n)^+$。再建立加法的性质，引入乘法，并把自然数集扩充为整数集、有理数集。

**定理 1.3.1 (第一数学归纳法)** @26

设 $P_0,P_1,\cdots,P_n,\cdots$ 是一列命题，满足 (i) $P_0$ 成立；(ii) 若对某个 $n\in\mathbb{N}$，$P_n$ 成立，则 $P_{n+1}$ 成立；则对任何 $n\in\mathbb{N}$，$P_n$ 成立。

**定理 1.3.2 (从 $m$ 起的数学归纳法)** @26

设 $m\in\mathbb{N}$ 给定，$P_m,P_{m+1},\cdots$ 满足 (i) $P_m$ 成立；(ii) 对 $n\geqslant m$，若 $P_n$ 成立则 $P_{n+1}$ 成立；则对任何自然数 $n\geqslant m$，$P_n$ 成立。

**定理 1.3.3 (强数学归纳法)** @26

设 $m\in\mathbb{N}$ 给定，$P_m,P_{m+1},\cdots$ 满足 (i) $P_m$ 成立；(ii) 对 $n\geqslant m$，若 $P_m,P_{m+1},\cdots,P_n$ 都成立，则 $P_{n+1}$ 成立；则对任何自然数 $n\geqslant m$，$P_n$ 成立。

#### 实数公理系统 @26

**注 (实数公理系统的由来)** @26

Cauchy 于 1821 年在《分析教程》中说，无理数应看成有理数序列的极限，但这属于循环定义。Hilbert 于 1899 年首次提出实数公理系统；它出现在实数理论建立之后，但其中的要点是每一种实数理论都必须考虑的。

**构造 (实数系的域公理)** @27

设 $\mathbb{R}$ 是带有加法 $+$、乘法 $\cdot$ 与序关系 $\leqslant$ 的集合，$x<y$ 表示 $x\leqslant y$ 且 $x\neq y$。满足公理 (F)(O)(C) 的系统 $(\mathbb{R},+,\cdot,\leqslant)$ 称为实数系，元素称为实数（原书此处印作 (F)(D)(C)，而正文将序公理标为 (O)，完备公理亦引作 (O)）。域公理 (F)：(A1)–(A4) 加法结合、交换、有零元 $0$ 与负元 $-x$；(M1)–(M4) 乘法结合、交换、有单位元 $1\neq0$、非零元有逆 $1/x$；(AM) 分配律。

**构造 (实数系的序公理)** @27

(O1) 反对称性：$x\leqslant y$ 且 $y\leqslant x$ 蕴涵 $x=y$；(O2) 传递性：$x\leqslant y$ 且 $y\leqslant z$ 蕴涵 $x\leqslant z$；(O3) 全序性：$x\leqslant y$ 与 $y\leqslant x$ 至少一个成立；(AO) 加法保序性：$y\leqslant z\Rightarrow x+y\leqslant x+z$；(MO) 乘法保序性：$x,y\geqslant0\Rightarrow xy\geqslant0$。

**注 1.3.1 (严格不等号与三歧性)** @28

为方便起见，用 $y\geqslant x$ 表示 $x\leqslant y$，而 $x<y$ 表示 $x\leqslant y$ 且 $x\neq y$。这样 $x<y$、$x=y$、$y<x$ 中有且只有一个成立。

**构造 (连续公理)** @28

(C1) Archimedes 公理：给定 $y$ 与 $x>0$，总可把 $x$ 自己相加足够多的次数，使

$$nx=\underbrace{x+x+\cdots+x}_{n\ \text{次}}>y.$$

(C2) 完备公理：若 $\widetilde{\mathbb{R}}\supseteq\mathbb{R}$ 且 $(\widetilde{\mathbb{R}},+,\cdot,\leqslant)$ 满足公理 (F)、(O)、(C1)，则 $\widetilde{\mathbb{R}}=\mathbb{R}$。

#### 有序域的性质 @28

**定义 (有序域)** @28

称满足域公理 (F) 与序公理 (O) 的系统为有序域。实数四则运算与大小关系的许多常用性质都可从 (F)、(O) 推出，书中将其中一部分留作习题。

**定义 (绝对值)** @28

$$|x|=\begin{cases}x, & x\geqslant0,\\ -x, & x<0.\end{cases}$$

对 $x,y\in\mathbb{R}$ 记 $x-y=x+(-y)$；当 $y\neq0$ 时记 $x\cdot(1/y)$ 为 $x/y$ 或 $\frac{x}{y}$。

**定义 (阶乘、双阶乘与组合数)** @28

对正整数 $n$，$n!=n(n-1)\cdots2\cdot1$，$(2n)!!=(2n)(2n-2)\cdots2$，$(2n+1)!!=(2n+1)(2n-1)\cdots3\cdot1$，并规定 $0!=0!!=1$。对 $0\leqslant k\leqslant n$ 记

$$C_n^k=\frac{n!}{k!\,(n-k)!},$$

则对 $k\geqslant0$ 及 $n\geqslant k+1$ 成立

$$C_{n+1}^{k+1}=C_n^k+C_n^{k+1}. \tag{1.3.1}$$

类似地可定义三阶乘。

**定义 (求和、求积与幂)** @28

对整数 $n\geqslant m$ 及 $x_m,x_{m+1},\cdots,x_n\in\mathbb{R}$，引入求和与求积符号

$$\sum_{k=m}^{n}x_k=x_m+x_{m+1}+\cdots+x_n, \tag{1.3.2}$$

$$\prod_{k=m}^{n}x_k=x_mx_{m+1}\cdots x_n. \tag{1.3.3}$$

$n$ 为正整数时，$n$ 个 $x$ 的乘积记为 $x^n$；当 $x\neq0$ 时定义 $x^0=1$，$a^{-n}=(a^{-1})^n$。

**命题 1.3.4 (三角不等式)** @29

$$|x+y|\leqslant|x|+|y|.$$

证明按 $x,y$ 的符号分四种情形；当 $x\geqslant0\geqslant y$ 时用 $|x+y|=\bigl||x|-|y|\bigr|$，再按 $|x|-|y|$ 的符号比较。

**命题 1.3.5 (Newton 二项展开式)** @29

对正整数 $n$ 有

$$(x+y)^n=\sum_{k=0}^{n}C_n^k x^k y^{n-k}. \tag{1.3.4}$$

法 I 对 $n$ 归纳，用组合数递推 (1.3.1)；法 II 指出 $x^k y^{n-k}$ 的系数为从 $n$ 个因子中取 $k$ 个 $x$ 的取法数 $C_n^k$。

**注 (二项式系数与杨辉三角)** @30

(1.3.4) 的系数称为二项式系数，它们排成的三角形称为杨辉三角或贾宪三角，每数等于上一行左右两数之和。杨辉 1261 年《详解九章算法》辑录此表，称“开方作法本源”，并说明引自贾宪《释锁算术》。

#### 广义实数系 @30

**定义 (广义实数系与区间)** @30

在 $\mathbb{R}$ 中加入正无穷大 $+\infty$ 与负无穷大 $-\infty$，规定 $-\infty<x<+\infty\ (\forall x\in\mathbb{R})$，所得系统称为广义实数系。对 $a<b$ 称

$$(a,b)=\{x\mid a<x<b\},\qquad [a,b]=\{x\mid a\leqslant x\leqslant b\},$$

$$[a,b)=\{x\mid a\leqslant x<b\},\qquad (a,b]=\{x\mid a<x\leqslant b\}$$

为区间。$a,b$ 为实数时称有界区间，$a=-\infty$ 或 $b=+\infty$ 时称无界区间；$(-\infty,+\infty)=\mathbb{R}$，$[-\infty,+\infty]$ 即广义实数系。

**构造 (广义实数的运算)** @30

对 $x\in\mathbb{R}$、$y>0$、$z<0$ 规定

$$x+(+\infty)=x-(-\infty)=+\infty,\qquad x-(+\infty)=x+(-\infty)=-\infty,$$

$$y\cdot(+\infty)=z\cdot(-\infty)=+\infty,\qquad y\cdot(-\infty)=z\cdot(+\infty)=-\infty,$$

$$\frac{1}{+\infty}=\frac{1}{-\infty}=0,\qquad (+\infty)+(+\infty)=(+\infty)-(-\infty)=+\infty,$$

$$(-\infty)+(-\infty)=(-\infty)-(+\infty)=-\infty,\qquad (-\infty)\cdot(-\infty)=(+\infty)\cdot(+\infty)=+\infty.$$

而 $(+\infty)+(-\infty)$、$(+\infty)-(+\infty)$、$0\cdot(\pm\infty)$ 无意义；广义实数系不构成域。

#### 单调函数 @31

**定义 1.3.1 (单调函数)** @31

设 $f:E\to\mathbb{R}$，$E$ 是 $\mathbb{R}$ 的非空子集。若 $x<y$ 蕴涵 $f(x)\leqslant f(y)$，称 $f$ 在 $E$ 上单调增加；蕴涵 $f(x)<f(y)$ 称严格单调增加；蕴涵 $f(x)\geqslant f(y)$ 称单调减少；蕴涵 $f(x)>f(y)$ 称严格单调减少。单调增加又称单调上升（单增），单调减少又称单调下降（单减）。

#### 复数域 @31

**构造 (复数域)** @31

在 $\mathbb{R}^2$ 中定义

$$(x_1,y_1)+(x_2,y_2)=(x_1+x_2,\ y_1+y_2),$$

$$(x_1,y_1)\cdot(x_2,y_2)=(x_1x_2-y_1y_2,\ x_1y_2+x_2y_1),$$

则 $(\mathbb{R}^2,+,\cdot)$ 构成一个域，记作 $\mathbb{C}$，称为复数域。其单位元为 $(1,0)$；记 $\mathrm{i}=(0,1)$，则 $\mathrm{i}^2=-1$，$\mathrm{i}$ 称为虚数单位。$(x,y)$ 写作 $x+y\mathrm{i}$，$x,y$ 分别称实部 $\operatorname{Re}$ 与虚部 $\operatorname{Im}$；$y\neq0$ 时称虚数，$y\mathrm{i}$ 称纯虚数。$\mathbb{C}$ 中不能引进序使之成为有序域。

#### 周期函数 @32

**定义 (周期函数)** @32

若 $f:\mathbb{R}\to\mathbb{R}$，$T\neq0$ 使对任何 $x\in\mathbb{R}$ 成立 $f(x+T)=f(x)$，则称 $f$ 为以 $T$ 为周期的周期函数。

**例 (Dirichlet 函数没有最小正周期)** @32

任何非零有理数都是 Dirichlet 函数 $D(\cdot)=\chi_{\mathbb{Q}}(\cdot)$ 的周期，因此 $D$ 没有最小正周期，可见并非所有周期函数都有最小正周期。

**注 (周期函数概念的推广)** @32

设 $E\subseteq\mathbb{R}^n$（或 $\mathbb{C}^n$），$f:E\to\mathbb{R}^m$；若 $T\in\mathbb{R}^n$、$T\neq0$ 使 $E+T=E$ 且对任何 $x\in E$ 成立 $f(x+T)=f(x)$，则称 $f$ 以 $T$ 为周期。此时对任何整数 $k$ 有 $f(x+kT)=f(x)$，故可把定义域放宽为满足 $F+T\subseteq F$ 的 $F$。

### 1.4 实数系的构造（p34–46）

#### 实数系的构造，Dedekind 分割 @34

**引理 1.4.1 (Archimedes 性)** @34

设 $p>0$ 以及 $q$ 为给定的有理数，则存在正整数 $n$ 使得 $np>q$。

**定义 (Dedekind 分割)** @34

满足以下三条的有理数集 $\alpha$ 称为 Dedekind 分割：(D1) $\alpha\neq\varnothing$，$\alpha\neq\mathbb{Q}$；(D2) 对有理数 $p,q$，若 $q\in\alpha$ 且 $p<q$，则 $p\in\alpha$；(D3) $\alpha$ 中没有最大元。因 $U=\mathbb{Q}\setminus\alpha$ 由 $\alpha$ 完全确定，故只需考虑 $\alpha$。

**定义 (实数，有理分割与无理分割)** @35

称 Dedekind 分割为实数，全体实数记为 $\mathbb{R}$。对有理数 $p$ 记 $p^*=\{q \mid q<p\}$。若 $\mathbb{Q}\setminus\alpha$ 中没有最小元，称 $\alpha$ 为无理分割；若其中有最小元 $p$，则 $\alpha=p^*$，称 $\alpha$ 为有理分割，其全体记为 $\mathbb{Q}^*$。

**例 1.4.1 (无理分割的存在性)** @35

取 $\alpha=\{p \mid p\geqslant 0,\ p^2<2\}\cup 0^*$。对 $p>0$、$p^2<2$，令 $r=\dfrac{2-p^2}{2p+2}$ 即得 $(p+r)^2<2$，故 $\alpha$ 无最大元；又 $\mathbb{Q}\setminus\alpha=\{p \mid p>0,\ p^2>2\}$ 无最小元，故 $\alpha$ 为无理分割。

**引理 1.4.2 (有理分割的稠密性)** @35

若 $\alpha<\beta$，则有有理数 $p$ 使得 $\alpha<p^*<\beta$。

**引理 1.4.3** @35

设 $\alpha\in\mathbb{R}$，$r>0$，则存在有理数 $p$ 使得 $p^*<\alpha<(p+r)^*$。进一步，若 $\alpha>q^*$，则可取 $p\geqslant q$ 使上式成立。

**定义 (上界、下界与上确界、下确界)** @36

对 $E\subset\mathbb{R}$，若 $\beta\in\mathbb{R}$ 满足

$$\alpha\leqslant\beta\ (\alpha\geqslant\beta),\quad \forall\alpha\in E, \tag{1.4.2}$$

则称 $\beta$ 为 $E$ 的上界（下界）。若 $\gamma$ 是 $E$ 的上界且小于等于 $E$ 的一切上界，称 $\gamma$ 为 $E$ 的最小上界或上确界，记 $\sup E$（最大下界或下确界记 $\inf E$）；若 $\gamma\in E$ 且为上界，称 $\gamma$ 为最大值 $\max E$（最小值 $\min E$）。记 $\alpha\vee\beta=\max\{\alpha,\beta\}$，$\alpha\wedge\beta=\min\{\alpha,\beta\}$。

**定理 1.4.4 (上确界存在定理)** @36

$\mathbb{R}$ 中任何非空上有界集均有上确界。

**注 (实数是有理分割集的上确界)** @36

由有理分割的稠密性立得

$$\alpha=\sup\{p^* \mid p^*<\alpha\}=\sup\{p^* \mid p^*\leqslant\alpha\}. \tag{1.4.3}$$

**定义 (实数的加法)** @37

$$\alpha+\beta=\sup E_{\alpha,\beta},\qquad E_{\alpha,\beta}=\{(p+q)^* \mid p^*\leqslant\alpha,\ q^*\leqslant\beta\}. \tag{1.4.4}$$

由引理 1.4.2 与定理 1.4.4，$E_{\alpha,\beta}$ 非空且有上界，故 $\alpha+\beta$ 适定；且 $(p+q)^*$ 是 $E_{p^*,q^*}$ 的最大值，即 $p^*+q^*=(p+q)^*$。

**推论 1.4.5** @37

若对任何 $s>0$，成立 $\alpha\leqslant\beta+s^*$，则 $\alpha\leqslant\beta$。

**定义 (实数的乘法)** @38

对 $\alpha,\beta>0^*$，定义

$$\alpha\beta=\sup M_{\alpha,\beta},\qquad M_{\alpha,\beta}=\{(pq)^* \mid 0^*<p^*\leqslant\alpha,\ 0^*<q^*\leqslant\beta\}; \tag{1.4.6}$$

其余情形补充定义

$$\alpha\beta=\begin{cases} 0^*, & \alpha=0^*\ \text{或}\ \beta=0^*, \\ -((-\alpha)\beta), & \alpha<0^*,\ \beta>0^*, \\ -(\alpha(-\beta)), & \alpha>0^*,\ \beta<0^*, \\ (-\alpha)(-\beta), & \alpha<0^*,\ \beta<0^*. \end{cases} \tag{1.4.7}$$

结合 (1.4.7) 知 $(pq)^*=p^*q^*$ 对任何有理数 $p,q$ 成立：

$$(pq)^*=p^*q^*. \tag{1.4.8}$$

**注 1.4.1 (完备性公理的选取)** @40

(C2) 指：若 $\widetilde{\mathbb{R}}\supseteq\mathbb{R}$ 且 $(\widetilde{\mathbb{R}},+,\cdot,\leqslant)$ 满足公理 (F)、(O) 与 (C1)，则 $\widetilde{\mathbb{R}}=\mathbb{R}$。本书取 (C1)（Archimedes 性）与 (C2) 而非最小上界性作完备性公理，理由是二者对初学者更易理解；有序域总含一个“有理数域”，$\mathbb{R}$ 中每元又都是其子集的上确界，故实数系的唯一性本质上已得，详见 §5。

**定理 1.4.6 (下确界存在定理)** @40

$\mathbb{R}$ 中任何非空下有界集均有下确界（与定理 1.4.4 等价）。

**注 ($\sup$、$\inf$ 的扩充与单调性)** @40

若非空集 $E$ 无上界，记 $\sup E=+\infty$；若无下界，记 $\inf E=-\infty$。对非空 $E,F$ 有

$$\inf E\leqslant\sup E, \tag{1.4.10}$$

$$E\subseteq F\ \Longrightarrow\ \inf F\leqslant\inf E,\quad \sup E\leqslant\sup F. \tag{1.4.11}$$

通常规定 $\sup\varnothing=-\infty$，$\inf\varnothing=+\infty$，此时 (1.4.10) 对空集不成立。

#### 有理数的“缝隙” @41

**注 (分割与缝隙)** @41

分割 $\alpha$ 像一把刀把 $\mathbb{Q}$ 分为 $L=\alpha$ 与 $U=\mathbb{Q}\setminus\alpha$。$L$ 无最大元，无理分割时 $U$ 亦无最小元，刀便在未碰到有理数的情形下切在有理数集的“缝隙”上。而 $\mathbb{R}$ 无此缝隙：若 $\mathbb{R}=L^*\cup U^*$，$L^*$ 中每元均小于 $U^*$ 中每元，则 $L^*$ 非空有上界，其上确界 $\beta$ 必属于 $L^*$ 或 $U^*$。

#### 实数的十进制表示 @41

**定义 (整数部分与小数部分)** @41

对实数 $x$，称 $[x]=\max\{n \mid n\in\mathbb{Z},\ n\leqslant x\}$ 为 $x$ 的整数部分，称 $\{x\}=x-[x]$ 为 $x$ 的小数部分。

**定义 (十进制小数与十进制表示)** @41

对 $x\geqslant 0$，令 $m=[x]$，对整数 $k\geqslant 1$ 称

$$a_k=[10^kx]-10\,[10^{k-1}x]$$

为 $x$ 的第 $k$ 位小数，$a_k$ 取值于 $0,1,2,\cdots,9$，且

$$x=\sup_{k\geqslant 1}\left(m+\frac{a_1}{10}+\frac{a_2}{10^2}+\cdots+\frac{a_k}{10^k}\right). \tag{1.4.12}$$

记 $x=m.a_1a_2\cdots a_k\cdots$，称其为 $x$ 的十进制表示；$-m.a_1a_2\cdots a_k\cdots$ 为 $-x$ 的十进制表示。

**注 (有限小数与循环节)** @41

若 $j\geqslant k$ 时恒有 $a_j=0$，则简记 $m.a_1\cdots a_k\cdots$ 为 $m.a_1\cdots a_{k-1}$，相应实数称为有限小数。若存在正整数 $n$ 使 $j\geqslant k$ 时 $a_{j+n}=a_j$，记 $m.a_1\cdots a_{k-1}\dot a_k\dot a_{k+1}\cdots\dot a_{k+n-1}$，称 $a_ka_{k+1}\cdots a_{k+n-1}$ 为长 $n$ 的循环节。

**注 (小数表示的唯一性)** @42

反之，给定非负实数 $m$ 与 $a_k\in\{0,1,2,\cdots,9\}$，由 (1.4.12) 必得一实数，该实数的小数表示恰为 $m.a_1a_2\cdots a_k\cdots$，当且仅当 $9$ 不是它的循环节。

**注 ($0.\dot 9=1$)** @42

按第 1 条定义不会出现以 $9$ 为循环节的小数，故 $0.\dot 9$ 不是合法的实数；按 (1.4.12) 定义则 $0.\dot 9=1$；若接受 $0.\dot 9$ 为实数，任何合理定义（要求 $0.\underbrace{9\cdots 9}_{n}\leqslant 0.\dot 9\leqslant 1$）都导致

$$1=\sup_{n\geqslant 1}0.\underbrace{9\cdots 9}_{n}\leqslant 0.\dot 9\leqslant 1,$$

故 $0.\dot 9=1$。

#### $n$ 次方根 @42

**定理 1.4.7 ($n$ 次方根的存在唯一性)** @42

设 $a>0$，$n$ 为正整数，则方程 $x^n=a$ 有唯一的正解。

**定义 1.4.1 ($n$ 次方根)** @43

设 $a>0$，对正整数 $n\geqslant 2$，称方程 $x^n=a$ 的唯一正根为 $a$ 的 $n$ 次方根，记作 $a^{\frac{1}{n}}$ 或 $\sqrt[n]{a}$；$\sqrt[2]{a}$ 简记为 $\sqrt{a}$。

#### 算术几何平均不等式 @43

**命题 1.4.8 (算术几何平均不等式)** @43

设 $n\geqslant 2$，$a_1,a_2,\cdots,a_n\geqslant 0$，则

$$\sqrt[n]{\prod_{k=1}^{n}a_k}\leqslant\frac{1}{n}\sum_{k=1}^{n}a_k, \tag{1.4.13}$$

等号成立当且仅当 $a_1=a_2=\cdots=a_n$。左端称 $a_1,a_2,\cdots,a_n$ 的几何平均，右端称其算术平均。

**命题 1.4.9** @44

设 $x\geqslant 0$，则

$$(1+x)^\alpha-1\leqslant\alpha x,\quad \forall\alpha\in(0,1], \tag{1.4.14}$$

$$(1+x)^\alpha-1\geqslant\alpha x,\quad \forall\alpha\geqslant 1, \tag{1.4.15}$$

$$(1+x)^\alpha-1\geqslant\frac{\alpha x}{1+x},\quad \forall\alpha\geqslant 0. \tag{1.4.16}$$

### 1.5 附录（p47–54）

#### 构造实数系的其他典型方法 @47

**注 (实数理论建立的历史)** @47

Weierstrass 于 1857 年起讲授解析函数论，总在第一阶段阐明其实数理论；Méray（1869）、Cantor（1871）、Dedekind（1872）、Heine（1872）各自独立给出无理数的定义，建立了严格的实数理论。

**注 (小数构造实数的途径)** @47

Wallis（1696）将有有理数与无限循环小数等同，Stolz（1886）提出以十进制无限非循环小数作为无理数的定义，但未建立满意的实数理论；在小数中先引入序、再建立上确界定理、后定义加法与乘法，同样可用小数构造实数，只是过程并不简洁。

#### 实数系的唯一性 @47

**定义 (序同构)** @47

设 $(\mathbb{R}^*,\oplus,\otimes,\preccurlyeq)$ 亦满足实数系公理 (F)、(O)、(C)。若存在双射 $T:\mathbb{R}\to\mathbb{R}^*$ 使得：$\forall x,y\in\mathbb{R}$，$T(x+y)=T(x)\oplus T(y)$；$T(x\cdot y)=T(x)\otimes T(y)$；若 $x\leqslant 0$ 则 $T(x)\preccurlyeq\theta$（$\theta$ 为 $\mathbb{R}^*$ 的零元），则称 $T$ 为序同构。此时 $\mathbb{R}$ 与 $\mathbb{R}^*$ 的四则运算与序关系完全一样，可看作同一。

**定理 1.5.1 (公理 (F)(O)(C) 蕴涵最小上界性)** @48

设 $(X,+,\cdot,\leqslant)$ 满足公理 (F)、(O) 和 (C)，则 $(X,+,\cdot,\leqslant)$ 有最小上界性。

**定理 1.5.2 (最小上界性决定有序域)** @48

具有最小上界性的有序域均序同构。

#### Cantor 的基本列方法 @49

**构造 (用 Cauchy 列构造实数系)** @49

步骤：Ⅰ 取 $\mathbb{Q}$ 中 Cauchy 列按等价关系分出的等价类为实数；Ⅱ 以 $\{p_k+q_k\}$ 定义加法；Ⅲ 定义序；Ⅳ 以 $\{p_kq_k\}$ 定义乘法；Ⅴ 证完备性 (C2)，即若 $\widetilde{\mathbb{R}}\supseteq\mathbb{R}$ 满足 (F)、(O)、(C1)，则 $\widetilde{\mathbb{R}}=\mathbb{R}$。由此 (A1)—(A4)、(O1)—(O3)、(M1)—(M4)、(AM)、(C1)、(C2) 全部成立。

**定义 (Cauchy 列)** @49

$\mathbb{Q}$ 中的点列 $\alpha\equiv\{p_k\}$ 称为基本列，又称为 Cauchy 列，若 $\forall n\in\mathbb{Z}_+$，存在 $N\geqslant 1$，使得当 $k,j\geqslant N$ 时成立

$$|p_k-p_j|<\frac{1}{n}. \tag{1.5.1}$$

**注 (Cauchy 列的等价刻画)** @50

$\alpha\equiv\{p_k\}$ 为 Cauchy 列当且仅当：$\forall n\in\mathbb{Z}_+$，存在有理数 $q$，使得除去有限个元素外，$\{p_k\}$ 中的元均满足 $|p_k-q|<\dfrac{1}{n}$。

**定义 (等价与等价类)** @50

若 $\alpha\equiv\{p_k\}$、$\beta\equiv\{q_k\}$ 都是 Cauchy 列，且 $p_1,q_1,p_2,q_2,\cdots,p_k,q_k,\cdots$ 仍是 Cauchy 列，则称 $\alpha$ 与 $\beta$ 等价，记作 $\alpha\sim\beta$；$\sim$ 是 Cauchy 列间的等价关系。记 $[\alpha]$ 为与 $\alpha$ 等价的 Cauchy 列全体，称为 $\alpha$ 的等价类，其中任一元称 $[\alpha]$ 的代表元，记

$$\mathbb{R}=\{[\alpha] \mid \alpha\ \text{为 Cauchy 列}\},$$

其元称为实数。

**定义 (实数的加法)** @50

对 Cauchy 列 $\alpha\equiv\{p_k\}$、$\beta\equiv\{q_k\}$，定义

$$\alpha+\beta=\{p_k+q_k\}. \tag{1.5.2}$$

$\{p_k+q_k\}$ 是 Cauchy 列，且等价类的选取不影响结果，故 (1.5.2) 定义了 $\mathbb{R}$ 中的元素。对有理数 $p$，用 $p^*$ 表示各项均为 $p$ 的数列，其全体记为 $\mathbb{Q}^*$，且 $p^*+q^*=(p+q)^*$；$\mathbb{Q}^*$ 中的元称为（新的）有理数，其余实数称无理数。

**定义 (Cauchy 列构造中的序)** @50

对 $\alpha\equiv\{p_k\}$、$\beta\equiv\{q_k\}$，若存在 $m\geqslant 1$ 及 $N\geqslant 1$，使得当 $k\geqslant N$ 时 $p_k\geqslant q_k+\dfrac{1}{m}$，则称 $\beta<\alpha$（或 $\alpha>\beta$）；若 $\beta<\alpha$ 或 $\beta=\alpha$，则称 $\beta\leqslant\alpha$（或 $\alpha\geqslant\beta$）。

**注 (序的相容性与各条公理)** @51

上述序的定义与代表元的选取无关，且 $\alpha\leqslant\beta$ 当且仅当 $\alpha-\beta\leqslant 0^*$；$p^*\leqslant q^*$ 当且仅当 $p\leqslant q$。由此 (O1)—(O3)、(AO) 及 Archimedes 性 (C1) 均成立。

**定义 (实数的乘法)** @51

对 Cauchy 列 $\alpha\equiv\{p_k\}$、$\beta\equiv\{q_k\}$，定义

$$\alpha\beta=\{p_kq_k\}, \tag{1.5.3}$$

$\{p_kq_k\}$ 是 Cauchy 列，且其等价类与代表元的选取无关。由有理数乘法的结合律、交换律、分配律及保序性即得 (M1)—(M4)、(MO)、(AM)，$(pq)^*=p^*q^*$ 亦成立。

## 第2章 序列极限

### 2.1 数列极限（p57–67）

#### 数列极限的定义 @57

**定义 (实数列)** @57

实数列是从正整数集映到实数集的函数，$n$ 的像记作 $a_n$，数列记作 $\{a_n\}$，$a_n$ 称为一般项。也写成

$$a_1,a_2,\cdots,a_n,a_{n+1},\cdots \tag{2.1.1}$$

对整数 $m$，$\{a_n\}_{m}^{\infty}$ 表示数列 $a_m,a_{m+1},\cdots$。

**定义 2.1.1 (数列极限)** @57

设有数列 $\{a_n\}$ 与常数 $A$，若对任意 $\varepsilon>0$，都存在 $N\geqslant 1$，使得当 $n\geqslant N$ 时

$$|a_n-A|<\varepsilon, \tag{2.1.3}$$

则称 $\{a_n\}$ 收敛或极限存在，$A$ 称为 $\{a_n\}$ 的极限，记 $\lim\limits_{n\to+\infty}a_n=A$ 或 $a_n\to A\ (n\to+\infty)$；不收敛时称 $\{a_n\}$ 发散。

**注 (极限的几何刻画)** @58

$n$ 足够大时点 $(n,a_n)$ 全落在带形区域 $(-\infty,+\infty)\times(A-\varepsilon,A+\varepsilon)$ 内；也可说：无论 $\varepsilon>0$ 多么小，$\{a_n\}$ 中只有有限项落在区间 $(A-\varepsilon,A+\varepsilon)$ 之外（图 2.1、2.2）。

**注 (极限定义的等价陈述)** @58

$\lim a_n=A$ 等价于：$\forall\varepsilon\in(0,1)$，$\exists N\geqslant 100$，当 $n\geqslant 2N$ 时 $|a_n-A|\leqslant 1000\varepsilon$。一般地对固定 $\delta>0$、$N_0\geqslant 1$、$M>0$，等价于 $\forall\varepsilon\in(0,\delta)$（或 $(0,\delta]$），$\exists N\geqslant N_0$（或 $N>N_0$），当 $n\geqslant N$（或 $n>N$）时

$$|a_n-A|<M\varepsilon\quad(\text{或}\ |a_n-A|\leqslant M\varepsilon). \tag{2.1.7}$$

#### 无穷级数与无穷乘积 @58

**定义 (无穷级数与部分和)** @58

对数列 $\{a_n\}$，由 $s_n=\sum\limits_{k=1}^{n}a_k$ 形成新数列，用 $\sum\limits_{n=1}^{\infty}a_n$ 表示，称为无穷级数。若 $\{s_n\}$ 收敛到 $A$，则称级数收敛到 $A$，$A$ 又称级数的和，$s_n$ 称为部分和。

**定义 (无穷乘积)** @58

由 $\{a_n\}$ 形成的数列 $\left\{\prod\limits_{k=1}^{n}a_k\right\}$ 称为无穷乘积，记作 $\prod\limits_{n=1}^{\infty}a_n$。若它收敛到实数 $A\neq 0$，则称无穷乘积收敛到 $A$，$\prod\limits_{k=1}^{n}a_k$ 称为部分积。

**注 (级数与无穷乘积收敛的必要条件)** @59

$\lim\limits_{n\to+\infty}a_n=0$ 是级数 $\sum\limits_{n=1}^{\infty}a_n$ 收敛的必要条件；$\lim\limits_{n\to+\infty}a_n=1$ 是无穷乘积 $\prod\limits_{n=1}^{\infty}a_n$ 收敛的必要条件。

**例 2.1.1** @59

证明 $\lim\limits_{n\to+\infty}\dfrac{n}{n+2}=1$。方法：$\left|\dfrac{n}{n+2}-1\right|=\dfrac{2}{n+2}<\varepsilon$，只需 $n\geqslant\left[\dfrac{2}{\varepsilon}\right]$；当 $\varepsilon\geqslant 2$ 时该 $N=0$，改取 $\left[\dfrac{2}{\varepsilon}\right]+1$。

**例 2.1.2** @60

设 $a>1$，证明 $\lim\limits_{n\to+\infty}\sqrt[n]{a}=1$。方法：由二项展开 $(1+\varepsilon)^n=1+n\varepsilon+\cdots$ 放大为 $a<n\varepsilon$，取 $N=\left[\dfrac{a}{\varepsilon}\right]+1$。

**例 2.1.3** @60

证明 $\lim\limits_{n\to+\infty}\sqrt[n]{n}=1$。方法：$(1-\varepsilon)^n<n<(1+\varepsilon)^n$，右端由 $n<\dfrac{n(n-1)}{2}\varepsilon^2$ 保证，取 $N=\left[\dfrac{2}{\varepsilon^2}\right]+2$。

**例 2.1.4** @61

设 $q\in(-1,1)$，证明 $\lim\limits_{n\to+\infty}q^n=0$。方法：$|q|^n<\varepsilon$ 即 $n>\dfrac{\ln\varepsilon}{\ln|q|}$，取 $N=\left[\dfrac{\ln\varepsilon}{\ln|q|}\right]+1$。

**例 2.1.5** @61

证明 $\lim\limits_{n\to+\infty}\dfrac{3n^3-223n^2+27n+12}{n^3-100n^2+4n+6}=3$。方法：取 $\varepsilon\in(0,1)$，$n\geqslant 200$ 时分子余项放大为 $78n^2$、分母放大为 $n^3/2$，取 $N=\left[\dfrac{200}{\varepsilon}\right]$。

#### 数列极限的性质 I @62

**命题 2.1.1 (收敛数列的基本性质)** @62

设 $\{a_n\}$ 收敛到 $A$。(i) 保号性：$A>0$ 则当 $n$ 充分大时 $a_n>\dfrac{A}{2}>0$；一般地 $A>B$ 时当 $n$ 充分大时 $a_n>B$。(ii) 保序性：若 $b_n\to B$ 且从某项起 $a_n\geqslant b_n$，则 $A\geqslant B$。(iii) 唯一性：极限唯一。(iv) 有界性：$\{a_n\}$ 有界。

**注 (有界性依赖于每项都是实数)** @63

$\lim\limits_{n\to+\infty}\dfrac{2n+1}{n-3}=2$，但因 $n=3$ 处无定义，不存在 $M>0$ 使 $\left|\dfrac{2n+1}{n-3}\right|\leqslant M$ 对一切 $n\geqslant 1$ 成立。有界性结论不仅基于极限存在，还基于数列每一项都是实数。

#### 数列极限的性质 II @63

**命题 2.1.2 (夹逼准则)** @63

设对任何 $n\geqslant 1$ 成立 $y_n\leqslant x_n\leqslant z_n$，且 $\lim\limits_{n\to+\infty}y_n=\lim\limits_{n\to+\infty}z_n=A$，则

$$\lim_{n\to+\infty}x_n=A. \tag{2.1.8}$$

**注 2.1.1 ($n\gg 1$ 记号)** @63

极限与数列前有限项无关，只需关心 $n$ 充分大时的项。记 $n\gg 1$，读作“大大大于”，表示 $n$ 充分大：若存在 $N\geqslant 1$，使得当 $n\geqslant N$ 时 $a_n$ 满足性质 $P$，就说当 $n\gg 1$ 时 $a_n$ 满足 $P$。夹逼准则中“对任何 $n\geqslant 1$”可减弱为“$\forall n\gg 1$”而结论不变。类似地 $0<\varepsilon\ll 1$ 读作“大大小于”。

#### 数列极限的性质 III @64

**命题 2.1.3 (四则运算)** @64

设 $\{a_n\}$ 收敛到 $A$，$\{b_n\}$ 收敛到 $B$。(i) 对常数 $\alpha,\beta$，$\{\alpha a_n+\beta b_n\}$ 收敛到 $\alpha A+\beta B$；(ii) $\{a_nb_n\}$ 收敛到 $AB$；(iii) 若 $B\neq 0$，则 $\left\{\dfrac{a_n}{b_n}\right\}$ 收敛到 $\dfrac{A}{B}$。

**例 2.1.6** @65

计算 $\lim\limits_{n\to+\infty}\dfrac{3n^2+2n-15}{2n^2+7n-8}$。方法：分子分母同除以 $n^2$，用四则运算与 $\lim\dfrac{1}{n}=0$，得 $\dfrac{3}{2}$；熟练后可省略中间步骤。

**例 2.1.7** @65

计算 $\lim\limits_{n\to+\infty}\left(\dfrac{1}{n^2}+\dfrac{2}{n^2}+\cdots+\dfrac{n}{n^2}\right)$。错误解法是拆成 $n$ 个极限相加得 $0$。正解：先求和得 $\dfrac{n(n+1)}{2n^2}$，极限为 $\dfrac{1}{2}$——项数随 $n$ 变化，不能用“和的极限等于极限的和”。

**例 2.1.8** @66

求 $\lim\limits_{n\to+\infty}\left(\dfrac{1}{n+1}+\dfrac{1}{n+\sqrt{2}}+\cdots+\dfrac{1}{n+\sqrt{n}}\right)$。方法：夹逼，$\dfrac{n}{n+\sqrt{n}}\leqslant$ 该和 $\leqslant 1$，两端极限均为 $1$。

#### 关于 ε 的任意性 @66

**注 (量词的先后顺序)** @66

(2.1.16) 中 $\forall$ 与 $\exists$ 的位置不可交换：$\varepsilon$ 在“$\forall\varepsilon>0$”之后即固定，$N$ 是在 $\varepsilon$ 已固定的前提下找到的，故 $N$ 依赖于 $\varepsilon$。若写成 $\exists N\geqslant 1,\ \forall\varepsilon>0$，当 $n\geqslant N$ 时 $|a_n-A|<\varepsilon$，则意味着 $\{a_n\}_{n=N}^{\infty}$ 恒为 $A$。所取的 $N$ 不唯一，其选取本身也有任意性，但一经取定便确定，之后新取的变量可依赖于它。

### 2.2 无穷大量, 无穷小量, Stolz公式（p68–75）

#### 无穷大量, 无穷小量 @68

**定义 2.2.1 (无穷小量与无穷大量)** @68

设 $\{a_n\}$ 为实数列。(i) 若 $\lim\limits_{n\to+\infty}a_n=0$，称 $\{a_n\}$ 为无穷小量。(ii) 若对任何 $M>0$，存在 $N\geqslant 1$，当 $n\geqslant N$ 时 $a_n>M$，称 $\{a_n\}$ 为正无穷大量，记 $\lim\limits_{n\to+\infty}a_n=+\infty$。(iii) 若 $\{-a_n\}$ 为正无穷大量，称 $\{a_n\}$ 为负无穷大量，记 $\lim\limits_{n\to+\infty}a_n=-\infty$。(iv) 若 $\{|a_n|\}$ 为正无穷大量，称 $\{a_n\}$ 为无穷大量，记 $\lim\limits_{n\to+\infty}a_n=\infty$。

**注 (广义极限与发散)** @68

$\lim a_n=+\infty$（$-\infty$ 或 $\infty$）时称 $\{a_n\}$ 的极限为 $+\infty$（$-\infty$ 或 $\infty$），但此时 $\{a_n\}$ 是发散的，在实数系中极限不存在；仅当 $\lim a_n=+\infty$ 或 $-\infty$ 时，才称 $\{a_n\}$ 在广义实数系中的极限存在。

#### 小 o, 大 O, 等价, 同阶 @68

**定义 2.2.2 (小 $o$、大 $O$、等价、同阶)** @68

设 $\{a_n\},\{b_n\}$ 为实数列，当 $n$ 充分大时 $b_n\neq 0$。(i) 若 $\lim\limits_{n\to+\infty}\dfrac{a_n}{b_n}=0$，记 $a_n=o(b_n)$；若两者均为无穷小，称 $\{a_n\}$ 是 $\{b_n\}$ 的高阶无穷小，$\{b_n\}$ 是 $\{a_n\}$ 的低阶无穷小；均为无穷大时类似地称高阶、低阶无穷大。(ii) 若 $\left\{\dfrac{a_n}{b_n}\right\}$ 有界，记 $a_n=O(b_n)$。(iii) 若 $\lim\limits_{n\to+\infty}\dfrac{a_n}{b_n}=1$，记 $a_n\sim b_n$，称二者等价；若 $\lim\dfrac{a_n}{b_n}$ 存在且不为零，称二者同阶。

**注 ($o(1)$ 与 $O(1)$)** @69

利用上述记号，无穷小量可记作 $o(1)$，有界量可记作 $O(1)$。通常等价与同阶只用于 $\{a_n\}$ 与 $\{b_n\}$ 均为无穷大或均为无穷小的情形。

**定理 2.2.1 (等价量替换)** @69

设 $\{a_n\},\{b_n\},\{x_n\}$ 为实数列，$\lim\limits_{n\to+\infty}\dfrac{a_n}{b_n}=1$，$\ell$ 为有限数、$+\infty$、$-\infty$ 或 $\infty$。(i) 若 $\lim\limits_{n\to+\infty}a_nx_n=\ell$，则 $\lim\limits_{n\to+\infty}b_nx_n=\ell$。(ii) 若 $\lim\limits_{n\to+\infty}\dfrac{x_n}{a_n}=\ell$，则 $\lim\limits_{n\to+\infty}\dfrac{x_n}{b_n}=\ell$。

**定理 2.2.2 (无穷小量乘有界量)** @69

设实数列 $\{a_n\}$ 为无穷小量，$\{b_n\}$ 为有界量，则 $\{a_nb_n\}$ 为无穷小量。

#### Stolz–Cesáro 定理 @69

**定理 2.2.3 (Stolz–Cesàro 定理)** @69

设 $\{x_n\},\{y_n\}$ 为实数列，若 (i) $\{y_n\}$ 严格单增；(ii) $\lim\limits_{n\to+\infty}y_n=+\infty$；(iii) $\lim\limits_{n\to+\infty}\dfrac{x_{n+1}-x_n}{y_{n+1}-y_n}=\ell$，其中 $\ell$ 可为有限数、$+\infty$ 或 $-\infty$，则

$$\lim_{n\to+\infty}\frac{x_n}{y_n}=\ell. \tag{2.2.1}$$

**注 ($*/\infty$ 型)** @70

定理对分子是否趋于无穷不作要求，故称其中的 $\dfrac{x_n}{y_n}$ 为 $\dfrac{*}{\infty}$ 型。习惯上也称此定理为 Stolz 定理或 Stolz 公式。

**推论 2.2.4** @70

设 $\{x_n\}$ 为实数列。(i) 若 $\lim\limits_{n\to+\infty}(x_{n+1}-x_n)=\ell$，则 $\lim\limits_{n\to+\infty}\dfrac{x_n}{n}=\ell$；(ii) 若 $\lim\limits_{n\to+\infty}x_n=\ell$，则 $\lim\limits_{n\to+\infty}\dfrac{x_1+x_2+\cdots+x_n}{n}=\ell$，其中 $\ell$ 可为有限数、$+\infty$ 或 $-\infty$；(iii) 若 $\{x_n\}$ 为正数列且 $\lim\limits_{n\to+\infty}\dfrac{x_{n+1}}{x_n}=\ell$，则 $\lim\limits_{n\to+\infty}\sqrt[n]{x_n}=\ell$，其中 $\ell$ 可为有限数或 $+\infty$。

**注 (极限的存在性)** @71

计算极限时须说明存在性；若极限只在广义实数系中存在，须留意它与实数的区别：$L=2L$ 在 $L$ 为实数时蕴含 $L=0$，在 $L$ 为广义实数时只能推出 $L=0$ 或 $\pm\infty$。$\{y_n\}$ 严格单增且趋于 $+\infty$ 时，由差分商数列的极限可算 $\left\{\dfrac{x_n}{y_n}\right\}$ 而不必先证后者存在；反之则须先说明差分商的极限存在。

**例 2.2.1** @71

设 $k$ 为自然数，计算 $\lim\limits_{n\to+\infty}\dfrac{1^k+2^k+\cdots+n^k}{n^{k+1}}$。方法：由 Stolz 定理化为 $\lim\limits_{n\to+\infty}\dfrac{n^k}{(n+1)^{k+1}-n^{k+1}}$，展开分母得 $\dfrac{1}{k+1}$。

**例 2.2.2** @71

设 $\lim\limits_{n\to+\infty}a_n=a$，$\lim\limits_{n\to+\infty}b_n=b$，证明 $\lim\limits_{n\to+\infty}\dfrac{a_1b_n+a_2b_{n-1}+\cdots+a_nb_1}{n}=ab$。方法：写 $a_n=\alpha_n+a$、$b_n=\beta_n+b$，化归 $a=0$ 的情形，再用 Stolz 定理与夹逼准则。

**例 2.2.3** @72

设数列 $\{x_n\}$ 使 $\{2x_{n+1}+x_n\}$ 收敛，证明 $\{x_n\}$ 收敛。方法：记 $\ell=\lim(2x_{n+1}+x_n)$，令 $y_n=x_n-\dfrac{\ell}{3}$，对 $\lim(-1)^ny_n$ 用 Stolz 定理得 $0$，故 $x_n\to\dfrac{\ell}{3}$。

**定理 2.2.5 (Stolz 定理, $\dfrac{0}{0}$ 型)** @73

设 $\{x_n\},\{y_n\}$ 为实数列，若 (i) $\{y_n\}$ 严格单调减少；(ii) $\lim\limits_{n\to+\infty}x_n=\lim\limits_{n\to+\infty}y_n=0$；(iii) $\lim\limits_{n\to+\infty}\dfrac{x_n-x_{n+1}}{y_n-y_{n+1}}=\ell$，其中 $\ell$ 可为有限数、$+\infty$ 或 $-\infty$，则

$$\lim_{n\to+\infty}\frac{x_n}{y_n}=\ell. \tag{2.2.8}$$

**例 2.2.4** @73

设 $k$ 为正整数，计算 $\lim\limits_{n\to+\infty}\dfrac{(n+1)^{-k-1}+(n+2)^{-k-1}+\cdots+(2n)^{-k-1}}{n^{-k}}$。方法：先用夹逼准则知分子趋于 $0$，再用定理 2.2.5 取差分商，得 $\dfrac{1-2^{-k}}{k}$。

### 2.3 Euclid空间中的基本概念（p76–84）

#### 线性空间 @76

**定义 2.3.1 (实线性空间)** @76

设 $X$ 为非空集，在 $X$ 上定义加法与数乘两种运算。若对任何 $x,y,z\in X$、$\lambda,\mu\in\mathbb{R}$ 成立：加法结合律、加法交换律、存在零元 $\mathbf{0}$、存在负元 $-x$、$1\cdot x=x$、数乘结合律 $\lambda(\mu x)=(\lambda\mu)x$、分配律 $\lambda(x+y)=\lambda x+\lambda y$ 与 $(\lambda+\mu)x=\lambda x+\mu x$，则称 $X$ 为实线性空间，其元素称向量，故又称向量空间。

**注 (行向量、列向量与集合的代数运算)** @76

$(x_1,x_2,\cdots,x_n)$ 称行向量，其转置称列向量；两者本质上无区别，但顾及矩阵运算应视为不同向量。$\mathbb{R}^n$ 中向量通常视为列向量。对 $A,B\subseteq X$、$\alpha,\beta\in\mathbb{R}$ 定义

$$\alpha A+\beta B=\{\alpha x+\beta y \mid x\in A,\ y\in B\}, \tag{2.3.1}$$

特别地 $A+B$ 称代数和，$A-B$ 称代数差；对 $x_0\in X$ 记 $A\pm x_0=A\pm\{x_0\}$，$A+x_0$ 也写作 $x_0+A$。

#### 赋范线性空间 @77

**定义 2.3.2 (范数、赋范线性空间)** @77

设 $X$ 为实线性空间，映射 $\|\cdot\|:X\to\mathbb{R}$ 若对任何 $x,y\in X$、$\alpha\in\mathbb{R}$ 满足 (i) 非负性：$\|x\|\geqslant 0$，等号当且仅当 $x=\mathbf{0}$；(ii) 齐次性：$\|\alpha x\|=|\alpha|\,\|x\|$；(iii) 三角不等式：$\|x+y\|\leqslant\|x\|+\|y\|$，则称 $\|\cdot\|$ 为 $X$ 上的范数，$(X,\|\cdot\|)$ 为赋范线性空间。

**构造 ($\mathbb{R}^n$ 中通常的范数与内积)** @77

$$\|x\|=\sqrt{x_1^2+x_2^2+\cdots+x_n^2}, \tag{2.3.2}$$

$$x\cdot y\equiv\langle x,y\rangle=\sum_{k=1}^{n}x_ky_k. \tag{2.3.3}$$

前者是 $\mathbb{R}^n$ 中通常的范数，$\|x\|$ 也称 $x$ 的长度，今后简记为 $|x|$。

**定理 2.3.1 (Cauchy–Schwarz 不等式)** @78

设 $x,y\in\mathbb{R}^n$，则

$$|x\cdot y|\leqslant\|x\|\,\|y\|, \tag{2.3.4}$$

且等号成立当且仅当 $x,y$ 中一个是另一个的数乘。由此可证 $\|\cdot\|$ 满足三角不等式，确为范数。

#### 度量空间 @78

**定义 2.3.3 (度量、度量空间)** @78

设 $X$ 为非空集，映射 $d:X\times X\to\mathbb{R}$ 若对任何 $x,y,z\in X$ 满足 (i) 非负性：$d(x,y)\geqslant 0$，等号当且仅当 $x=y$；(ii) 对称性：$d(x,y)=d(y,x)$；(iii) 三角不等式：$d(x,z)\leqslant d(x,y)+d(y,z)$，则称 $d$ 为 $X$ 上的度量或距离，$(X,d)$ 为度量空间或距离空间。在 $\mathbb{R}^n$ 中取 $d(x,y)=|x-y|$ 得 Euclid 距离。

**注 (夹角与平行四边形法则)** @79

非零向量 $x,y$ 的夹角 $\theta$ 的余弦由

$$\cos\theta=\frac{x\cdot y}{|x|\,|y|} \tag{2.3.6}$$

分析地定义（几何背景为余弦定理 $|x-y|^2=|x|^2-2|x|\,|y|\cos\theta+|y|^2$，即 (2.3.5)），故 (2.3.5) 是此定义的推论而非相反。由此还得平行四边形法则

$$|x-y|^2+|x+y|^2=2|x|^2+2|y|^2. \tag{2.3.7}$$

**构造 ($p$-范数与有界集)** @79

对 $p\in[1,+\infty)$ 定义

$$\|x\|_p=\left(\sum_{k=1}^{n}|x_k|^p\right)^{\frac{1}{p}}, \tag{2.3.8}$$

$$\|x\|_\infty=\max_{1\leqslant k\leqslant n}|x_k|. \tag{2.3.9}$$

$\|\cdot\|_p$ 称 $p$-范数，与 $2$-范数等价：存在 $C_{p,2}>C_{p,1}>0$ 使 $C_{p,1}|x|\leqslant\|x\|_p\leqslant C_{p,2}|x|$。$E\subseteq\mathbb{R}^n$ 称有界集，若存在 $M>0$ 使一切 $x\in E$ 满足 $|x|\leqslant M$；这等价于各分量组成的集合都有界。

#### 收敛性 @80

**定义 2.3.4 (点列收敛)** @80

若 $\mathbb{R}^n$ 中点列 $\{x_k\}$ 满足 $\lim\limits_{k\to+\infty}|x_k-x|=0$，则称 $\{x_k\}$ 收敛到 $x$，记 $\lim\limits_{k\to+\infty}x_k=x$。由 $p$-范数与 $2$-范数的等价性，对任何 $p\in[1,+\infty]$，$\lim x_k=x$ 都等价于 $\lim\limits_{k\to+\infty}\|x_k-x\|_p=0$。

**定理 2.3.2 (按分量收敛)** @80

$\mathbb{R}^n$ 中点列 $\{x_k\}$ 收敛到 $x$，当且仅当 $\{x_k\}$ 的各分量收敛到 $x$ 的相应分量。

#### 内点, 外点, 边界点 @80

**构造 (球体与方体记号)** @80

对 $\delta>0$ 与 $x_0\in\mathbb{R}^n$，记

$$B_\delta(x_0)=\{x \mid |x-x_0|<\delta\},\qquad Q_\delta(x_0)=\{x \mid \|x-x_0\|_\infty<\delta\},$$

分别称为以 $x_0$ 为心、$\delta$ 为半径的球体，以及以 $x_0$ 为心、以 $2\delta$ 为边长的（轴平行）方体。对 $E\subseteq\mathbb{R}^n$，$\complement E$ 表示 $\mathbb{R}^n\setminus E$。

**定义 2.3.5 (内点、外点、边界点)** @80

设 $E\subseteq\mathbb{R}^n$。(i) 若存在 $\delta>0$ 使 $B_\delta(x_0)\subseteq E$，称 $x_0$ 为 $E$ 的内点，内点全体称内部 $E^\circ$；若 $x_0$ 是 $V$ 的内点，称 $V$ 为 $x_0$ 的邻域。(ii) 若存在 $\delta>0$ 使 $B_\delta(x_0)\cap E=\varnothing$，称 $x_0$ 为外点，外点全体称外部 $O_E$。(iii) 既非内点又非外点者称边界点，等价于 $\forall\delta>0$，$B_\delta(x_0)$ 中既有 $E$ 中的点又有 $E$ 外的点；边界点全体称边界，记 $\partial E$。

**注 ($\mathbb{R}^n$ 的三部分分解)** @81

$\mathbb{R}^n$ 被分成两两不交的三部分：$E$ 的内部、外部和边界。内部的内部仍是内部，外部是余集的内部：

$$O_E=(\complement E)^\circ. \tag{2.3.13}$$

**定义 2.3.6 (聚点、导集、孤立点)** @81

设 $E\subseteq\mathbb{R}^n$。(i) 若对任何 $\delta>0$，$B_\delta(x_0)$ 含 $E$ 中无限多个点，称 $x_0$ 为 $E$ 的聚点（极限点），聚点全体称导集 $E'$。(ii) 若对任何 $\delta>0$，$B_\delta(x_0)$ 含 $E$ 中异于 $x_0$ 的点，称 $x_0$ 为 $E$ 的聚点。(iii) 若存在 $\delta>0$ 使 $B_\delta(x_0)\cap E=\{x_0\}$，称 $x_0$ 为 $E$ 的孤立点，孤立点全体记 $S_E$。其中 (i) 与 (ii) 等价。

**命题 2.3.3 (各类点之间的关系)** @82

设 $E\subseteq\mathbb{R}^n$，则 (i) 内点即不是边界点的聚点：$E^\circ=E'\setminus\partial E$；(ii) 外点即既非聚点又非孤立点的点：$O_E=\complement(E'\cup S_E)$；(iii) 边界点即孤立点或不是内点的聚点：$\partial E=S_E\cup(E'\setminus E^\circ)$；(iv) 聚点即内点或不是孤立点的边界点：$E'=E^\circ\cup(\partial E\setminus S_E)$；(v) 孤立点即不是聚点的边界点：$S_E=\partial E\setminus E'$。

#### 开集, 闭集 @82

**定义 2.3.7 (开集)** @82

若 $E$ 中的点都是其内点，即 $E=E^\circ$，则称 $E$ 为开集。

**定义 2.3.8 (闭集)** @82

若 $E$ 包含其所有聚点，即 $E'\subseteq E$，则称 $E$ 为闭集。由此 $\varnothing$ 与 $\mathbb{R}^n$ 既是开集又是闭集，书中将证明这是 $\mathbb{R}^n$ 中仅有的两个既开又闭的集合。

**命题 2.3.4 (闭集的等价条件)** @82

设 $E\subseteq\mathbb{R}^n$，则 $E$ 为闭集当且仅当以下任一条成立：(i) $\partial E\subseteq E$；(ii) $\complement E$ 为开集；(iii) $E$ 中收敛点列的极限属于 $E$。

**定理 2.3.5 (开集的并、交)** @83

(i) 任意个开集的并是开集；(ii) 任意有限个开集的交是开集。

**定理 2.3.6 (闭集的交、并)** @83

(i) 任意个闭集的交是闭集；(ii) 任意有限个闭集的并是闭集。由命题 2.3.4 与 De Morgan 定律，可由定理 2.3.5 直接转化得到。

**定义 2.3.9 (闭包)** @83

称包含 $E$ 的最小闭集为 $E$ 的闭包，记作 $\overline{E}$：

$$\overline{E}=\bigcap_{F\in\mathcal{F}}F,\quad \mathcal{F}=\{F \mid E\subseteq F\subseteq\mathbb{R}^n,\ F\ \text{为闭集}\}. \tag{2.3.14}$$

更便于计算的关系式为

$$\overline{E}=E\cup E'=E\cup\partial E=\complement\big((\complement E)^\circ\big). \tag{2.3.15}$$

**定义 2.3.10 (稠密、无处稠密)** @83

若 $E\subseteq F\subseteq\overline{E}$，则称 $E$ 在 $F$ 中稠密。若 $E$ 的闭包没有内点，则称 $E$ 为无处稠密集，又称疏朗集。

### 2.4 Euclid空间中的基本定理（p85–102）

#### 确界存在定理 @85

**定理 2.4.1 (确界存在定理)** @85

(i) $\mathbb{R}$ 中任何非空上有界集有上确界；(ii) $\mathbb{R}$ 中任何非空下有界集有下确界。此为定理 1.4.4 与定理 1.4.6 的重述。

#### 单调收敛定理 @85

**定理 2.4.2 (单调收敛定理)** @85

$\mathbb{R}$ 中单调有界列都有极限。若 $\{a_n\}$ 单调增加，则 $\lim\limits_{n\to+\infty}a_n=\sup\limits_{n\geqslant 1}a_n$：有界时该值为实数，否则为 $+\infty$；若 $\{a_n\}$ 单调减少，则 $\lim\limits_{n\to+\infty}a_n=\inf\limits_{n\geqslant 1}a_n$：有界时该值为实数，否则为 $-\infty$。

**例 2.4.1** @85

设 $x_0>0$，$x_{n+1}=\sqrt{2+x_n}\ (n\geqslant 0)$。证明 $\{x_n\}$ 收敛并求极限。

法一：按 $x_0\geqslant 2$ 与 $0<x_0<2$ 分情形归纳，分别得 $x_n\geqslant 2$ 与 $x_n<2$，再证单调。法二：由

$$ x_{n+1}-x_n=\frac{x_n-x_{n-1}}{\sqrt{2+x_n}+\sqrt{2+x_{n-1}}},\qquad \forall n\geqslant 1, \tag{2.4.2} $$

归纳知 $x_{n+1}-x_n$ 或恒正、或恒为零、或恒负。两种情形均单调有界。设极限为 $L\geqslant 0$，得 $L^2=2+L$，故 $\lim\limits_{n\to+\infty}x_n=2$。

**例 2.4.2** @86

设 $x_0>0$，$x_{n+1}=2+\dfrac{1}{x_n}\ (n\geqslant 0)$。证明 $\{x_n\}$ 收敛并求极限。

先归纳得 $2<x_n<2+\dfrac{1}{2}\ (\forall n\geqslant 2)$。由

$$ x_{n+2}-x_n=\frac{x_n-x_{n-2}}{x_{n-2}x_{n-1}x_n x_{n+1}},\qquad \forall n\geqslant 2, \tag{2.4.4} $$

知 $\{x_{2n}\}$、$\{x_{2n+1}\}$ 都单调有界，设极限为 $L,\ell\in\left[2,\dfrac{5}{2}\right]$，则由递推式 $L=2+\dfrac{1}{\ell}$、$\ell=2+\dfrac{1}{L}$，解得 $L=\ell=1+\sqrt{2}$。故 $\lim\limits_{n\to+\infty}x_n=1+\sqrt{2}$。

**例 2.4.3** @87

设 $x_0\in(0,1)$，$x_{n+1}=x_n(1-x_n)\ (n\geqslant 0)$。证明 $\lim\limits_{n\to+\infty}nx_n=1$。

归纳得 $\{x_n\}$ 为单调下降的正数列，故收敛；极限 $L=L(1-L)$ 给出 $L=0$。再由 Stolz 公式

$$ \lim_{n\to+\infty}\frac{x_n^{-1}}{n}=\lim_{n\to+\infty}\left(x_{n+1}^{-1}-x_n^{-1}\right)=\lim_{n\to+\infty}\frac{1}{1-x_n}=1. $$

#### e 的定义 @87

**注 (对数底数的历史)** @87

Napier（纳皮尔）以 $\left(1-\frac{1}{10^7}\right)^{10^7}$、Bürgi（比尔吉）以 $\left(1+\frac{1}{10^4}\right)^{10^4}$ 为底制作对数表，$n$ 越大精度越高。Napier 起初并无底数概念，Briggs（布里格斯）于 1615 年（一说 1616 年）提出并被接受，他还建议取 $10$ 为底且令 $1$ 的对数为 $0$。

**命题 2.4.3** @88

数列 $\left\{\left(1+\frac{1}{n}\right)^n\right\}$ 严格单增且有界。

证法一用算术几何平均不等式得

$$ \left(1+\frac{1}{n}\right)^n<\left(1+\frac{1}{n+1}\right)^{n+1}, \tag{2.4.5} $$

并得 $\left\{\left(1+\frac{1}{n}\right)^{n+1}\right\}$ 严格单减，从而 $2\leqslant\left(1+\frac{1}{n}\right)^n<\left(1+\frac{1}{n}\right)^{n+1}\leqslant 4$；证法二比较 $\left(1+\frac{1}{n}\right)^n$ 与 $\left(1+\frac{1}{n+1}\right)^{n+1}$ 的二项展开式。

**定义 (e 与自然对数)** @89

记

$$ \mathrm{e}=\lim_{n\to+\infty}\left(1+\frac{1}{n}\right)^n, \tag{2.4.8} $$

称 $\log_{\mathrm{e}}x$ 为自然对数，记为 $\ln x$。由单调性得 $\left(1+\frac{1}{n}\right)^n<\mathrm{e}<\left(1+\frac{1}{n}\right)^{n+1}$，两边取对数得

$$ \frac{1}{n+1}<\ln\left(1+\frac{1}{n}\right)<\frac{1}{n},\qquad \forall n\geqslant 1, \tag{2.4.9} $$

并有 $\lim\limits_{n\to+\infty}n\ln\left(1+\frac{1}{n}\right)=1$，以及

$$ \mathrm{e}=\sum_{k=0}^{\infty}\frac{1}{k!}. \tag{2.4.11} $$

**命题 2.4.4** @89

设 $x>0$，则

$$ \frac{x}{1+x}\leqslant\ln(1+x)\leqslant x. \tag{2.4.12} $$

#### 闭区间套定理 @90

**定理 2.4.5 (Cauchy–Cantor 闭区间套定理)** @90

设 $\{[a_n,b_n]\}$ 是一列闭区间，满足 (i) 对任何 $n\geqslant 1$，$[a_{n+1},b_{n+1}]\subseteq[a_n,b_n]$；(ii) $\lim\limits_{n\to+\infty}(b_n-a_n)=0$。则 $\{[a_n,b_n]\}$ 有唯一的公共点。

#### 聚点原则 @91

**定理 2.4.6 (聚点原则)** @91

$\mathbb{R}$ 中任何有界无限集均有聚点。（证法：反复二分，每步取与 $E$ 之交为无限集的半区间，再用闭区间套定理。）

#### 致密性定理 @91

**定义 (子列)** @91

对点列 $\{a_n\}$ 及严格单增的正整数列 $\{n_k\}$，称 $\{a_{n_k}\}$ 为 $\{a_n\}$ 的子列。若 $\{a_n\}$ 的极限为 $L$，则它的任何子列的极限也为 $L$。$\{(-1)^n\}$ 的子列 $\{(-1)^{2n}\}$ 与 $\{(-1)^{2n+1}\}$ 极限分别为 $1$、$-1$，故 $\{(-1)^n\}$ 发散。

**定理 2.4.7 (Bolzano–Weierstrass 致密性定理)** @91

$\mathbb{R}$ 中任何有界列都有收敛子列。

#### Cauchy 准则 @92

**定义 2.4.1 (基本列)** @92

称 $\mathbb{R}^n$ 中的点列 $\{\boldsymbol{x}_k\}$ 为基本列，又称 Cauchy 列，如果 $\forall\varepsilon>0$，存在 $N\geqslant 1$，使得当 $k,j\geqslant N$ 时

$$ |\boldsymbol{x}_k-\boldsymbol{x}_j|<\varepsilon. \tag{2.4.15} $$

这等价于 $\lim\limits_{N\to+\infty}\sup\limits_{k,j\geqslant N}|\boldsymbol{x}_k-\boldsymbol{x}_j|=0$，又等价于 $\lim\limits_{k\to+\infty}\sup\limits_{j\geqslant k}|\boldsymbol{x}_k-\boldsymbol{x}_j|=0$。

**定理 2.4.8 (Cauchy 准则)** @92

$\mathbb{R}$ 中数列收敛的充要条件为它是基本列。

**例 2.4.4** @93

设 $p>1$。证明：(1) $\sum\limits_{n=1}^{\infty}\frac{1}{n^p}$ 收敛；(2) $\sum\limits_{n=1}^{\infty}\frac{\sin n}{n^p}$ 收敛。

方法：(1) 记 $\alpha=p-1$，由

$$ \frac{1}{n^{\alpha}}-\frac{1}{(n+1)^{\alpha}}>\frac{\alpha}{(n+1)^{p}},\qquad \forall n\geqslant 2, \tag{2.4.18} $$

得部分和单调增加且有上界 $\frac{1}{\alpha}$；(2) 由 (1) 与 Cauchy 准则，以 $\left|\sum\limits_{j=m+1}^{n}\frac{\sin j}{j^p}\right|\leqslant\sum\limits_{j=m+1}^{n}\frac{1}{j^p}<\varepsilon$ 控制。

**例 2.4.5** @93

证明调和级数 $\sum\limits_{n=1}^{\infty}\frac{1}{n}$ 发散。

法一：取 $\varepsilon_0=\frac{1}{2}$、$n=2m$，则 $\left|\sum\limits_{k=1}^{n}\frac{1}{k}-\sum\limits_{k=1}^{m}\frac{1}{k}\right|=\sum\limits_{k=m+1}^{n}\frac{1}{k}\geqslant\frac{n-m}{n}=\frac{1}{2}$，由 Cauchy 准则发散。法二：由 (2.4.9) 式得 $\sum\limits_{k=1}^{n}\frac{1}{k}\geqslant\sum\limits_{k=1}^{n}\ln\left(1+\frac{1}{k}\right)=\ln(n+1)\to+\infty$。

#### 有限覆盖定理 @94

**定理 2.4.9 (Heine–Borel 有限覆盖定理)** @94

$\mathbb{R}$ 中有界闭集的任何开覆盖均有有限子覆盖。具体地，设 $E$ 是 $\mathbb{R}$ 的有界闭子集，集族 $\mathscr{F}$ 中元均为 $\mathbb{R}$ 中的开集且 $E\subseteq\bigcup_{V\in\mathscr{F}}V$，则可从 $\mathscr{F}$ 中取出有限个 $V_1,V_2,\cdots,V_m$ 覆盖 $E$。

#### 高维情形的结果 @95

**定义 (Loewner 偏序)** @95

记 $\mathbb{S}^n$ 为 $n$ 阶实对称矩阵全体。对 $A,B\in\mathbb{S}^n$，定义 $A\leqslant B$ 为 $B-A$ 为半正定矩阵，即对任何 $\boldsymbol{x}\in\mathbb{R}^n$ 成立

$$ \boldsymbol{x}^{\mathrm{T}}A\boldsymbol{x}\leqslant \boldsymbol{x}^{\mathrm{T}}B\boldsymbol{x}, $$

此序称为 Loewner（勒夫纳）偏序。

**命题 2.4.10** @95

设 $\{A_k\}$ 是 $\mathbb{S}^n$ 中的 Loewner 偏序意义下的单调有界列，则 $\{A_k\}$ 收敛。

**定理 2.4.11 ((高维) Bolzano–Weierstrass 定理)** @95

$\mathbb{R}^n$ 中的有界列有收敛子列。

**注 (对角线法)** @96

逐分量取子列结合对角线法，可把致密性定理推广到 $\mathbb{R}^{\infty}=\mathbb{R}\times\mathbb{R}\times\cdots$：若点列 $\{\boldsymbol{x}_k\}$ 的各分量均有界，则可取子列使各分量都收敛。取子列 $\{\boldsymbol{x}_{k,m}\}$ 使其前 $m$ 个分量收敛，则对角线子列 $\{\boldsymbol{x}_{k,k}\}$ 的每个分量都收敛。

**定理 2.4.12 ((高维) 聚点原则)** @96

$\mathbb{R}^n$ 中有界无限集都有聚点。

**定理 2.4.13 ((高维) Cauchy 准则)** @96

$\mathbb{R}^n$ 中点列收敛的充要条件为它是 Cauchy 列。

**定义 (直径)** @96

$\mathbb{R}^n$ 中非空集 $E$ 的直径定义为

$$ \operatorname{diam}(E)=\sup_{\boldsymbol{x},\boldsymbol{y}\in E}|\boldsymbol{x}-\boldsymbol{y}|. $$

**定理 2.4.14 (闭集套定理)** @96

设 $\mathbb{R}^n$ 中的非空闭集列 $\{E_k\}$ 满足 (i) 对任何 $k\geqslant 1$，$E_{k+1}\subseteq E_k$；(ii) $\lim\limits_{k\to+\infty}\operatorname{diam}(E_k)=0$。则 $\{E_k\}$ 有唯一的公共点。

**定理 2.4.15 ((高维) Heine–Borel 有限覆盖定理)** @97

$\mathbb{R}^n$ 中有界闭集的开覆盖均有有限子覆盖。

**注 (Lebesgue 数)** @97

定理 2.4.15 用致密性定理所作的证明，实际上证明了 Lebesgue 数的存在性（参见习题 2.4.B.12）。

#### 局部 @97

**定义 (局部)** @97

设 $E\subseteq\mathbb{R}^n$。称某性质 $P$ 在 $E$ 上局部成立，是指对任何 $\boldsymbol{x}\in E$，存在 $\boldsymbol{x}$ 的一个邻域 $V$，使得 $P$ 在 $E\cap V$ 上成立；换言之，对任何 $\boldsymbol{x}\in E$ 存在 $\delta>0$，使 $P$ 在 $B_\delta(\boldsymbol{x})\cap E$ 上成立。

**例 2.4.6** @97

函数 $f$ 在 $(a,b)$ 内局部有界，当且仅当对任何有界闭集 $E\subseteq(a,b)$，$f$ 在 $E$ 上有界；这等价于对任何有界闭区间 $[\alpha,\beta]\subset(a,b)$，$f$ 在 $[\alpha,\beta]$ 上有界。充分性用有限覆盖定理：各点的有界邻域覆盖 $[\alpha,\beta]$，取有限子覆盖后取最大界。

#### 基本定理的特性与一些相关概念 @98

**注 (基本定理的等价性)** @98

在 $\mathbb{R}$ 中各基本定理等价，证明次序可为：下确界存在定理 $\Longleftrightarrow$ 上确界存在定理 $\Longrightarrow$ 单调收敛定理 $\Longrightarrow$ 闭区间套定理 $\Longrightarrow$ 有限覆盖定理 $\Longrightarrow$ 聚点原则 $\Longrightarrow$ 致密性定理 $\Longrightarrow$ Cauchy 准则 $\Longrightarrow$ 闭区间套定理 $\Longrightarrow$ 上确界存在定理。在 $\mathbb{R}^n$ 中除没有确界存在定理与单调收敛定理外，余下五个定理等价。

**定义 (紧集与紧包含)** @98

如果集合 $E$ 的任何开覆盖均有有限子覆盖，则称 $E$ 为紧集。对于 $D\subseteq E$，称 $D$ 紧包含于 $E$（记作 $D\subset\subset E$），如果 $\overline{D}$ 为紧集且 $\overline{D}\subseteq E$。有限覆盖定理表明 $\mathbb{R}^n$ 中有界闭集是紧集；反之 $\mathbb{R}^n$ 中的紧集必为有界闭集，故紧集与有界闭集一致。

**定义 (完备性)** @99

称度量空间 $(X,d)$ 是完备的，如果它的 Cauchy 列总有极限。$\mathbb{R}^n$ 的闭子集按通常的度量都是完备的。$X=(-1,1)$ 按通常的度量不完备，但

$$ \bar{d}(x,y)=\left|\tan\frac{\pi x}{2}-\tan\frac{\pi y}{2}\right| $$

是一个度量，且 $(X,\bar{d})$ 完备；两种距离下收敛性一致，完备性却不一致。

**定义 (列紧集)** @99

若 $E$ 中的点列都有收敛于 $E$ 中点的子列，则称 $E$ 为列紧集。在 $\mathbb{R}^n$ 中，$E$ 为列紧集当且仅当它为紧集，即为有界闭集。

**定义 (相对紧集)** @99

设 $X$ 为全空间，称 $E\subseteq X$ 是 $X$ 的相对紧集，如果 $\overline{E}$ 是紧集。在 $\mathbb{R}^n$ 中，$E$ 是相对紧集当且仅当它为有界集。

**定义 (准紧集)** @99

设 $X$ 为全空间，称 $E\subseteq X$ 是 $X$ 的准紧集，如果 $\overline{E}$ 是列紧集，即 $E$ 中点列都有子列收敛于 $X$ 中某一点。在 $\mathbb{R}^n$ 中，$E$ 为准紧集当且仅当它为有界集，故相对紧集与准紧集一致。

**命题 2.4.16** @99

设 $\{E_k\}$ 为 $\mathbb{R}^n$ 中一列单调下降的有界非空闭集，则

$$ \bigcap_{k=1}^{\infty}E_k\neq\varnothing. $$

故构造闭集套时可不要求直径趋于零；但无界情形结论不真，如 $[1,+\infty)\supseteq[2,+\infty)\supseteq\cdots$，而 $\bigcap\limits_{k\geqslant 1}[k,+\infty)=\varnothing$。

### 2.5 上、下极限（p103–109）

**注 (引入上、下极限的动机)** @103

极限不存在或不知道是否存在，常给讨论带来很大麻烦。上、下极限是一种弱意义下的极限：它在广义实数系中一定存在，在极限存在时又等于极限，因此可通过它研究极限或替代极限。

**定义 2.5.1 (上极限与下极限)** @103

对广义实数系中的点列 $\{a_n\}$，称

$$ \varlimsup_{n\to+\infty}a_n=\lim_{n\to+\infty}\sup_{k\geqslant n}a_k,\qquad \varliminf_{n\to+\infty}a_n=\lim_{n\to+\infty}\inf_{k\geqslant n}a_k $$

为 $\{a_n\}$ 的上极限和下极限。这里 $\sup_{k\geqslant n}a_k$ 关于 $n$ 单调减少、$\inf_{k\geqslant n}a_k$ 单调增加，故两极限在广义实数系中总存在。

**定理 2.5.1 (极限存在与上、下极限相等)** @103

对广义实数列 $\{a_n\}$，$\lim\limits_{n\to+\infty}a_n=\ell$ 当且仅当

$$ \varlimsup_{n\to+\infty}a_n=\varliminf_{n\to+\infty}a_n=\ell, \tag{2.5.1} $$

其中 $\ell\in[-\infty,+\infty]$。

**定理 2.5.2 (上、下极限的基本性质)** @104

对广义实数列 $\{a_n\}$ 成立：(i) $\varlimsup\limits_{n\to+\infty}a_n\geqslant\varliminf\limits_{n\to+\infty}a_n$；(ii) $\varlimsup\limits_{n\to+\infty}a_n=\inf\limits_{n}\sup\limits_{k\geqslant n}a_k$，$\varliminf\limits_{n\to+\infty}a_n=\sup\limits_{n}\inf\limits_{k\geqslant n}a_k$；(iii) 对任一子列 $\{a_{n_k}\}$，$\varliminf\limits_{k\to+\infty}a_{n_k}\leqslant\varliminf\limits_{n\to+\infty}a_n$，$\varlimsup\limits_{k\to+\infty}a_{n_k}\geqslant\varlimsup\limits_{n\to+\infty}a_n$；(iv) 存在 $\{a_n\}$ 的子列 $\{a_{n_k}\}$ 与子列 $\{a_{m_k}\}$，使

$$ \lim_{k\to+\infty}a_{n_k}=\varlimsup_{n\to+\infty}a_n,\qquad \lim_{k\to+\infty}a_{m_k}=\varliminf_{n\to+\infty}a_n . $$

**定理 2.5.3 (上、下极限的运算性质)** @104

对广义实数列 $\{a_n\},\{b_n\}$ 成立：(i) 若 $a_n\leqslant b_n\ (n=1,2,\cdots)$，则 $\varliminf a_n\leqslant\varliminf b_n$，$\varlimsup a_n\leqslant\varlimsup b_n$；(ii) $\varlimsup(-a_n)=-\varliminf a_n$；(iii) 只要两端在广义实数系中有意义，就有

$$ \varliminf a_n+\varliminf b_n\leqslant\varliminf(a_n+b_n)\leqslant\varliminf a_n+\varlimsup b_n\leqslant\varlimsup(a_n+b_n)\leqslant\varlimsup a_n+\varlimsup b_n; $$

(iv) 若 $\lim\limits_{n\to+\infty}a_n$ 存在，则 $\varlimsup(a_n+b_n)=\lim a_n+\varlimsup b_n$，$\varliminf(a_n+b_n)=\lim a_n+\varliminf b_n$；(v) 若 $a_n>0$ 且规定 $\frac{1}{0}=+\infty$，则 $\varlimsup\limits_{n\to+\infty}\frac{1}{a_n}=\frac{1}{\varliminf\limits_{n\to+\infty}a_n}$；(vi) 若 $a_n>0,\ b_n>0$，则只要两端有意义就有

$$ \varliminf a_n\varliminf b_n\leqslant\varliminf(a_nb_n)\leqslant\varliminf a_n\varlimsup b_n\leqslant\varlimsup(a_nb_n)\leqslant\varlimsup a_n\varlimsup b_n; $$

(vii) 若 $a_n>0$ 且 $\lim a_n=0$，则当 $\varlimsup b_n$ 不为 $\pm\infty$ 时 $\varlimsup(a_nb_n)=0$，当 $\varliminf b_n$ 不为 $\pm\infty$ 时 $\varliminf(a_nb_n)=0$；(viii) 若 $\lim\limits_{n\to+\infty}a_n=A\in(0,+\infty)$，则 $\varlimsup(a_nb_n)=A\varlimsup b_n$，$\varliminf(a_nb_n)=A\varliminf b_n$。

#### Stolz 公式的推广 @105

**定理 2.5.4 (Stolz 公式的推广)** @105

设 $\{x_n\},\{y_n\}$ 是两个实数列，$\{y_n\}$ 严格单增，且 $\lim\limits_{n\to+\infty}y_n=+\infty$，则

$$ \varliminf_{n\to+\infty}\frac{x_{n+1}-x_n}{y_{n+1}-y_n}\leqslant \varliminf_{n\to+\infty}\frac{x_n}{y_n}\leqslant \varlimsup_{n\to+\infty}\frac{x_n}{y_n}\leqslant \varlimsup_{n\to+\infty}\frac{x_{n+1}-x_n}{y_{n+1}-y_n}. \tag{2.5.2} $$

**定理 2.5.5 ($\tfrac{0}{0}$ 型 Stolz 公式的推广)** @106

设 $\lim\limits_{n\to+\infty}x_n=\lim\limits_{n\to+\infty}y_n=0$，$\{y_n\}$ 严格单减，则

$$ \varliminf_{n\to+\infty}\frac{x_{n+1}-x_n}{y_{n+1}-y_n}\leqslant \varliminf_{n\to+\infty}\frac{x_n}{y_n}\leqslant \varlimsup_{n\to+\infty}\frac{x_n}{y_n}\leqslant \varlimsup_{n\to+\infty}\frac{x_{n+1}-x_n}{y_{n+1}-y_n}. \tag{2.5.3} $$

**例 2.5.1 (分式递推数列的极限)** @106

设实数列 $\{a_n\}$ 满足 $a_n\neq-1$ 及 $a_{n+1}=\dfrac{2}{a_n+1}\ (n\geqslant1)$。方法：记 $L=\varlimsup a_n$、$\ell=\varliminf a_n$，对递推式两端取上、下极限得 $L=\dfrac{2}{\ell+1}$、$\ell=\dfrac{2}{L+1}$，解出 $L=\ell=1$ 或 $-2$；再用 $|a_{n+1}+2|=\left|\dfrac{2(a_n+2)}{a_n+1}\right|>|a_n+2|$ 排除虚假情形。结论：当且仅当 $a_1=-2$ 时 $\lim\limits_{n\to+\infty}a_n=-2$，其余情形 $\lim\limits_{n\to+\infty}a_n=1$。

**例 2.5.2 (二阶线性不等式的数列收敛)** @107

设正数序列 $\{x_n\}$ 满足 $x_{n+2}\leqslant\dfrac{x_{n+1}+x_n}{2}\ (\forall n\geqslant1)$，求证 $\lim\limits_{n\to+\infty}x_n$ 存在。方法：先由归纳得 $0<x_n\leqslant\max\{x_1,x_2\}$，取 $L=\varlimsup x_n$；若某项 $x_m<L-3\varepsilon$，则 $x_{m+1}\leqslant L-\varepsilon$，进而其后各项均 $\leqslant L-\varepsilon$，与 $L$ 为上极限矛盾。结论：$\lim x_n=L$。

**例 2.5.3 (倒数和的递推数列)** @107

设 $a_0,a_1>0$，$a_{n+2}=\dfrac{1}{a_n}+\dfrac{1}{a_{n+1}}\ (n\geqslant0)$，证明 $\lim\limits_{n\to+\infty}a_n=\sqrt{2}$。方法：先证 $\frac{2}{M}\leqslant a_n\leqslant M$ 得上下极限 $L,\ell$ 有限且 $L\ell=2$；再取子列使 $a_{m_k+3}\to L$，用致密性定理抽出子列使 $a_{m_k+2},a_{m_k+1},a_{m_k}$ 同时收敛，代入递推式比较得 $L=\ell=\sqrt{2}$。

### 2.6 正项级数（p110–118）

**定理 2.6.1 (正项级数收敛原理)** @110

正项级数收敛当且仅当它的部分和有上界。因此正项级数的和只有有限数与 $+\infty$ 两种情形，收敛也可等价地写成

$$ \sum_{n=0}^{\infty}a_n<+\infty . $$

**定理 2.6.2 (比较判别法)** @110

设有正项级数 $\sum\limits_{n=0}^{\infty}a_n,\ \sum\limits_{n=0}^{\infty}b_n$ 满足

$$ a_n\leqslant b_n,\qquad \forall n\geqslant0, \tag{2.6.1} $$

则 (i) 若 $\sum\limits_{n=0}^{\infty}b_n$ 收敛，则 $\sum\limits_{n=0}^{\infty}a_n$ 收敛；(ii) 若 $\sum\limits_{n=0}^{\infty}a_n$ 发散，则 $\sum\limits_{n=0}^{\infty}b_n$ 发散。条件 (2.6.1) 可用下式代替，其中 $C>0$ 为常数；又因级数的前有限项不影响收敛性，该条件只需对足够大的 $n$ 成立。

$$ a_n\leqslant Cb_n,\qquad \forall n\geqslant0 \tag{2.6.2} $$

**定理 2.6.3 (比较判别法的极限形式)** @110

设有正项级数 $\sum\limits_{n=0}^{\infty}a_n,\ \sum\limits_{n=0}^{\infty}b_n$，满足 $\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}=\ell\in[0,+\infty]$，则 (i) 若 $0<\ell<+\infty$，则两级数有相同的收敛性；(ii) 若 $\ell=0$，则 $\sum b_n$ 收敛蕴涵 $\sum a_n$ 收敛；(iii) 若 $\ell=+\infty$，则 $\sum b_n$ 发散蕴涵 $\sum a_n$ 发散。

**注 (常用作比较的级数)** @111

几何级数 $\sum\limits_{n=1}^{\infty}q^n$ 当且仅当 $|q|<1$ 时收敛，特别当 $q\in[0,1)$ 时收敛、$q\geqslant1$ 时发散；$p$-级数 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^p}$ 当且仅当 $p>1$ 时收敛（$p>1$ 见例 2.4.4，$p\leqslant1$ 由调和级数发散及定理 2.6.2 得出）。

**定理 2.6.4 (Cauchy 判别法)** @111

对于正项级数 $\sum\limits_{n=0}^{\infty}a_n$，记 $L=\varlimsup\limits_{n\to+\infty}\sqrt[n]{a_n}$（$L$ 可为 $+\infty$）。若 $L<1$，则 $\sum\limits_{n=0}^{\infty}a_n$ 收敛；若 $L>1$，则 $\sum\limits_{n=0}^{\infty}a_n$ 发散。

**定理 2.6.5 (D'Alembert 判别法)** @111

设 $a_n>0\ (\forall n\geqslant0)$。(i) 若 $\varlimsup\limits_{n\to+\infty}\dfrac{a_{n+1}}{a_n}<1$，则 $\sum\limits_{n=0}^{\infty}a_n$ 收敛；(ii) 若 $\varliminf\limits_{n\to+\infty}\dfrac{a_{n+1}}{a_n}>1$，则 $\sum\limits_{n=0}^{\infty}a_n$ 发散。证明指出对正数列成立

$$ \varliminf_{n\to+\infty}\frac{a_{n+1}}{a_n}\leqslant \varliminf_{n\to+\infty}\sqrt[n]{a_n}\leqslant \varlimsup_{n\to+\infty}\sqrt[n]{a_n}\leqslant \varlimsup_{n\to+\infty}\frac{a_{n+1}}{a_n}, \tag{2.6.3} $$

故 Cauchy 判别法蕴涵 D'Alembert 判别法。

**定理 2.6.6 (Raabe 判别法)** @113

设对于正项级数 $\sum\limits_{n=0}^{\infty}a_n$，有 $\lim\limits_{n\to\infty}n\left(\dfrac{a_n}{a_{n+1}}-1\right)=\ell\in[-\infty,+\infty]$。(i) 若 $\ell>1$，则 $\sum\limits_{n=0}^{\infty}a_n$ 收敛；(ii) 若 $\ell<1$，则 $\sum\limits_{n=0}^{\infty}a_n$ 发散。该判别法由"能与某个 $p$-级数比较"的等价改写得到，其中约定 $\ln 0=-\infty$。

**例 2.6.1 (比较判别法的直接应用)** @113

讨论 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^2+1}$。由 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^2}$ 收敛及 $\dfrac{1}{n^2+1}\leqslant\dfrac{1}{n^2}\ (\forall n\geqslant1)$，比较判别法给出收敛。

**例 2.6.2 (对数因子的比较)** @113

讨论 $\sum\limits_{n=1}^{\infty}\dfrac{1}{\sqrt{n}}\ln\left(1+\dfrac{1}{n}\right)$。与收敛的 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^{3/2}}$ 相比，$\lim\limits_{n\to+\infty}\dfrac{\frac{1}{\sqrt{n}}\ln(1+\frac{1}{n})}{1/n^{3/2}}=1$，故由比较判别法的极限形式知收敛。

**例 2.6.3 (含阶乘的幂次级数)** @113

设 $\alpha>0$，讨论 $\sum\limits_{n=1}^{\infty}\dfrac{\alpha^nn^n}{n!}$。记 $a_n=\dfrac{\alpha^nn^n}{n!}$，则 $\dfrac{a_{n+1}}{a_n}=\alpha\left(1+\dfrac{1}{n}\right)^n\to\alpha\mathrm{e}$，故 $\alpha<\frac{1}{\mathrm{e}}$ 时收敛、$\alpha>\frac{1}{\mathrm{e}}$ 时发散。$\alpha=\frac{1}{\mathrm{e}}$ 时 Raabe 判别法给出 $\ell=\frac{1}{2}<1$，级数发散；也可由 $\left(1+\frac1n\right)^{n+1}>\mathrm{e}$ 得 $(n+1)a_{n+1}>na_n>\cdots>\frac{1}{\mathrm{e}}$，直接比较 $\sum\frac1n$ 得发散。

**例 2.6.4 (对数因子的 $p$-级数)** @114

讨论 $\sum\limits_{n=2}^{\infty}\dfrac{1}{n\ln^pn}$，结论：当且仅当 $p>1$ 时收敛。$p>1$ 时取正整数 $m$ 使 $p\geqslant1+\frac1m$，用 $\dfrac{1}{\sqrt[m]{\ln n}}-\dfrac{1}{\sqrt[m]{\ln(n+1)}}$ 的裂项下界比较；$p\leqslant1$ 时用 $\ln\ln(n+1)-\ln\ln n\leqslant\dfrac{1}{n\ln n}$ 累加得部分和无界。

**定理 2.6.7 (Cauchy 凝聚判别法)** @115

设非负数列 $\{a_n\}$ 单调下降，则 $\sum\limits_{n=1}^{\infty}a_n$ 收敛当且仅当级数 $\sum\limits_{n=0}^{\infty}2^na_{2^n}$ 收敛。证明按 $2^j$ 分块估计，说明两个正项级数的部分和有相同的有界性。

**注 (Cauchy 积分判别法)** @115

原书指出：今后对单调函数 $f$，通过将级数 $\sum\limits_{n=1}^{\infty}f(n)$ 与积分 $\int_1^{+\infty}f(x)\,\mathrm{d}x$ 比较，可得判定级数收敛的 Cauchy 积分判别法。

#### 收敛得更慢与发散得更慢的级数 @116

**注 (级数收敛速度的比较)** @116

凡能用几何级数比较判定收敛性的级数，也一定能用 $p$-级数比较判定：对 $q\in[0,1)$ 及 $p\in\mathbb{R}$ 有 $\lim\limits_{n\to\infty}\dfrac{q^n}{1/n^p}=0$，而对 $q>1$ 有 $\lim\limits_{n\to\infty}\dfrac{q^n}{1/n^p}=+\infty$。故任一收敛的 $p$-级数比任一收敛的正项几何级数收敛得慢，任一发散的 $p$-级数比任一发散的正项几何级数发散得慢。

**命题 2.6.8 (收敛更慢与发散更慢的级数存在)** @116

设 $\sum\limits_{n=1}^{\infty}a_n$ 为正项级数。(i) 若 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，则存在收敛的正项级数 $\sum\limits_{n=1}^{\infty}b_n$ 满足 $\lim\limits_{n\to\infty}\dfrac{a_n}{b_n}=0$；(ii) 若 $\sum\limits_{n=1}^{\infty}a_n$ 发散，则存在发散的正项级数 $\sum\limits_{n=1}^{\infty}b_n$ 满足 $b_n\leqslant\beta_na_n$ 且 $\lim\limits_{n\to+\infty}\beta_n=0$。构造上取 $b_n=\frac{1}{2^n}+2^ka_n\ (n_k+1\leqslant n\leqslant n_{k+1})$ 等分块放大（或缩小）系数。

### 2.7 任意项级数（p119–130）

**定义 2.7.1 (绝对收敛与条件收敛)** @119

若级数 $\sum\limits_{n=0}^{\infty}|a_n|$ 收敛，则称 $\sum\limits_{n=0}^{\infty}a_n$ 绝对收敛；若级数 $\sum\limits_{n=0}^{\infty}a_n$ 收敛而 $\sum\limits_{n=0}^{\infty}|a_n|$ 发散，则称 $\sum\limits_{n=0}^{\infty}a_n$ 条件收敛。

**定理 2.7.1 (绝对收敛蕴涵收敛)** @119

若级数绝对收敛，则它一定收敛。（用 Cauchy 准则证明。）

**注 (判定任意项级数收敛的步骤)** @119

有了定理 2.7.1，判断任意项级数是否收敛大致分三步：先看一般项是否趋于零；在第一步为肯定的情况下，再看是否绝对收敛；若第二步否定，再考虑用 Abel 判别法、Dirichlet 判别法等其他方法。

#### Abel 变换 @119

**命题 2.7.2 (Abel 变换)** @119

对于数列 $\{a_n\},\{b_n\}$，记 $A_n=\sum\limits_{k=1}^{n}a_k\ (n\geqslant1)$，则对正整数 $m\geqslant2$ 成立

$$ \sum_{n=1}^{m}a_nb_n=A_mb_m-\sum_{n=1}^{m-1}A_n(b_{n+1}-b_n). \tag{2.7.1} $$

几何意义见原书图 2.7（Abel 变换示意图）：$a_nb_n$ 的矩形被重排为若干"带状"矩形之和。

**定理 2.7.3 (Abel 判别法与 Dirichlet 判别法)** @120

考虑级数 $\sum\limits_{n=1}^{\infty}a_nb_n$，设数列 $\{b_n\}$ 单调。(i)（Abel 判别法）若 $\sum\limits_{n=1}^{\infty}a_n$ 收敛且 $\{b_n\}$ 有界，则 $\sum\limits_{n=1}^{\infty}a_nb_n$ 收敛；(ii)（Dirichlet 判别法）若 $\{b_n\}$ 收敛到零且 $\sum\limits_{n=1}^{\infty}a_n$ 的部分和有界，则 $\sum\limits_{n=1}^{\infty}a_nb_n$ 收敛。

**推论 2.7.4 (Leibniz 判别法)** @121

设数列 $\{a_n\}$ 单减且 $\lim\limits_{n\to\infty}a_n=0$，则交错级数 $\sum\limits_{n=0}^{\infty}(-1)^na_n$ 收敛。且此时对任何 $m\geqslant n\geqslant0$ 成立

$$ \left|\sum_{k=n}^{m}(-1)^ka_k\right|\leqslant a_n . $$

**定理 2.7.5 (Abel、Dirichlet 判别法的推广)** @121

考虑级数 $\sum\limits_{n=1}^{\infty}a_nb_n$，设级数 $\sum\limits_{n=1}^{\infty}(b_n-b_{n+1})$ 绝对收敛。(i)（Abel 判别法的推广）若 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，则 $\sum\limits_{n=1}^{\infty}a_nb_n$ 收敛；(ii)（Dirichlet 判别法的推广）若 $\{b_n\}$ 收敛到零且 $\sum\limits_{n=1}^{\infty}a_n$ 的部分和有界，则 $\sum\limits_{n=1}^{\infty}a_nb_n$ 收敛。

**例 2.7.1 (绝对收敛的三角级数)** @121

讨论 $\sum\limits_{n=1}^{\infty}\dfrac{\sin n}{n^2}$。由 $\left|\dfrac{\sin n}{n^2}\right|\leqslant\dfrac{1}{n^2}$ 及 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^2}$ 收敛，比较判别法给出 $\sum\limits_{n=1}^{\infty}\left|\dfrac{\sin n}{n^2}\right|$ 收敛，即原级数绝对收敛。

**例 2.7.2 (幂级数的收敛半径)** @121

讨论 $\sum\limits_{n=0}^{\infty}a_nx^n$ 的敛散性（约定 $x=0$ 时 $x^0=1$）。记 $L=\varlimsup\limits_{n\to+\infty}\sqrt[n]{|a_n|}$ 并令

$$ R=\frac{1}{L}= \begin{cases} +\infty, & L=0,\\[2pt] \dfrac{1}{L}, & L\in(0,+\infty),\\[4pt] 0, & L=+\infty. \end{cases} $$

则 $x=0$ 时绝对收敛；$x\neq0$ 时 $\varlimsup\limits_{n\to+\infty}\sqrt[n]{|a_nx^n|}=L|x|$，故 $|x|<R$ 时级数绝对收敛，$|x|>R$ 时 $\{a_nx^n\}$ 不趋于零、级数发散。

**注 (Cauchy–Hadamard 公式与收敛半径)** @122

级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 称为（关于 $x$ 的）幂级数，上述 $R$ 称为它的收敛半径，计算公式

$$ R=\frac{1}{\varlimsup\limits_{n\to+\infty}\sqrt[n]{|a_n|}} \tag{2.7.2} $$

称为 Cauchy–Hadamard（柯西–阿达马）公式。当 $R\in(0,+\infty)$ 且 $|x|=R$ 时，级数既可能绝对收敛，也可能条件收敛或发散，原书要求读者自造例子。

**例 2.7.3 ($\sin nx/n^\alpha$ 型级数)** @122

讨论 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^\alpha}$ 的敛散性。只需考虑 $x\in[0,2\pi)$，且 $x=0,\pi$ 时绝对收敛，故设 $x\in(0,\pi)\cup(\pi,2\pi)$。(1) $\alpha\leqslant0$ 时一般项不趋于零，发散；(2) $\alpha>1$ 时绝对收敛；(3) $0<\alpha\leqslant1$ 时，由积化和差得

$$ \sum_{k=1}^{n}\sin kx=\frac{\cos\frac{x}{2}-\cos\frac{(2n+1)x}{2}}{2\sin\frac{x}{2}}, $$

部分和有界，据 Dirichlet 判别法收敛；又 $\sum\left|\frac{\sin nx}{n^\alpha}\right|\geqslant\sum\frac{\sin^2nx}{n^\alpha}=\sum\frac{1-\cos2nx}{2n^\alpha}$ 发散，故此时条件收敛。

**例 2.7.4 (乘以单调有界因子)** @123

讨论 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^\alpha}\arctan n$ 的敛散性。因 $\arctan n$ 与 $\dfrac{1}{\arctan n}$ 均单调有界，故该级数与 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^\alpha}$ 有相同的收敛性——包括相同的绝对收敛性。

**例 2.7.5 (条件收敛的交错级数)** @123

讨论 $\sum\limits_{n=1}^{\infty}(-1)^n\dfrac{1}{n}$ 与 $\sum\limits_{n=2}^{\infty}(-1)^n\dfrac{1}{\ln n}$。由 Leibniz 判别法或 Dirichlet 判别法两级数均收敛，又易见它们不是绝对收敛，故均为条件收敛。

**例 2.7.6 (一般项不趋于零的交错级数)** @123

讨论 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^n}{\sqrt[n]{n}}$。注意到 $\dfrac{1}{\sqrt[n]{n}}\to1$，一般项不收敛于零，故级数发散。

#### Cauchy 乘积 @123

**定义 (Cauchy 乘积)** @123

设 $c_n=\sum\limits_{k=0}^{n}a_kb_{n-k}$，则称级数 $\sum\limits_{n=0}^{\infty}c_n$ 为级数 $\sum\limits_{n=0}^{\infty}a_n$ 和 $\sum\limits_{n=0}^{\infty}b_n$ 的 Cauchy 乘积。幂级数相乘使形式上成立

$$ \sum_{n=0}^{\infty}a_nx^n\cdot\sum_{n=0}^{\infty}b_nx^n=\sum_{n=0}^{\infty}c_nx^n,\qquad c_n=\sum_{k=0}^{n}a_kb_{n-k}. $$

定义中的级数可以是复级数，甚至一般项为方阵或算子的情形。

**定理 2.7.6 (绝对收敛级数的 Cauchy 乘积)** @124

设级数 $\sum\limits_{n=0}^{\infty}a_n$ 和 $\sum\limits_{n=0}^{\infty}b_n$ 绝对收敛，则它们的 Cauchy 乘积 $\sum\limits_{n=0}^{\infty}c_n$ 也绝对收敛，且

$$ \sum_{n=0}^{\infty}c_n=\sum_{n=0}^{\infty}a_n\cdot\sum_{n=0}^{\infty}b_n. \tag{2.7.3} $$

**定理 2.7.7 (Mertens 定理)** @124

设级数 $\sum\limits_{n=0}^{\infty}a_n$ 绝对收敛到 $A$，级数 $\sum\limits_{n=0}^{\infty}b_n$ 收敛到 $B$，则它们的 Cauchy 乘积 $\sum\limits_{n=0}^{\infty}c_n$ 收敛到 $AB$。（证明留给读者。）

**注 (两个条件收敛级数的 Cauchy 乘积)** @124

当 $\sum a_n$ 与 $\sum b_n$ 均条件收敛时，其 Cauchy 乘积 $\sum c_n$ 不一定收敛；但当它收敛时，今后利用幂级数的性质可得 (2.7.3) 式仍成立。

#### 级数的重排 @125

**定义 (重排)** @125

称级数 $\sum\limits_{n=1}^{\infty}b_n$ 是级数 $\sum\limits_{n=1}^{\infty}a_n$ 的一个重排，是指存在 $1,2,3,\cdots$ 的一个重排 $n_1,n_2,n_3,\cdots$，即对任何 $k\geqslant1$ 有且只有一个 $j\geqslant1$ 使 $n_j=k$，且 $b_k=a_{n_k}\ (\forall k=1,2,3,\cdots)$。

**定理 2.7.8 (绝对收敛级数的重排)** @125

绝对收敛级数的重排仍绝对收敛，且和不变。

**注 ("重排不变"可作为绝对收敛的刻画)** @125

绝对收敛级数经重排后仍收敛且和不变，这一性质非常重要，以至于有人把"重排后仍收敛且和不变"作为绝对收敛的定义。

**定理 2.7.9 (条件收敛级数的重排)** @126

设 $\sum\limits_{n=1}^{\infty}a_n$ 条件收敛，则该级数经重排后可以 (i) 收敛到任何预先给定的实数；(ii) 发散（可以发散到 $+\infty$、$-\infty$，也可使部分和既无上界又无下界）。证明用到 $a^+=\max\{a,0\}$、$a^-=\max\{-a,0\}$ 及 $\sum a_n^+=\sum a_n^-=+\infty$。

**定义 (累级数及其绝对收敛)** @126

累级数 $\sum\limits_{k=0}^{\infty}\sum\limits_{j=0}^{\infty}a_{kj}$ 收敛，定义为：对每个 $k\geqslant0$，级数 $\sum\limits_{j=0}^{\infty}a_{kj}$ 收敛（设其和为 $A_k$），同时级数 $\sum\limits_{k=0}^{\infty}A_k$ 也收敛。其绝对收敛定义为 $\sum\limits_{k=0}^{\infty}\sum\limits_{j=0}^{\infty}|a_{kj}|$ 收敛。

**定理 2.7.10 (绝对收敛时累级数可交换求和次序)** @127

设 $\sum\limits_{k=0}^{\infty}\sum\limits_{j=0}^{\infty}a_{kj}$ 绝对收敛，则 $\sum\limits_{j=0}^{\infty}\sum\limits_{k=0}^{\infty}a_{kj}$ 也绝对收敛，且

$$ \sum_{j=0}^{\infty}\sum_{k=0}^{\infty}a_{kj}=\sum_{k=0}^{\infty}\sum_{j=0}^{\infty}a_{kj}. \tag{2.7.6} $$

#### 无穷乘积的收敛性 @127

**注 (无穷乘积与无穷级数)** @127

按定义，若无穷乘积 $\prod\limits_{k=1}^{\infty}a_k$ 收敛，则必有 $\lim\limits_{n\to+\infty}a_n=1$，特别当 $n$ 充分大时 $a_n>0$。一般地，若 $a_n\neq0\ (n\geqslant1)$ 且存在 $N\geqslant1$ 使 $n\geqslant N$ 时 $a_n>0$，则 $\prod\limits_{k=1}^{\infty}a_k$ 收敛当且仅当无穷级数 $\sum\limits_{k=N}^{\infty}\ln a_k$ 收敛；于是研究无穷乘积的收敛性通常转化为研究相应无穷级数的收敛性。

**例 2.7.7 (用无穷乘积证明数列有正极限)** @127

设 $a_0,a_1,\alpha,\beta$ 为正数，$a_{n+1}=\dfrac{(\alpha+\beta)a_n^2}{\alpha a_n+\beta a_{n-1}}\ (n\geqslant1)$，证明 $\{a_n\}$ 有正的极限。方法：先证 $\{a_n\}$ 单调，再把"有正下界"等价转化为无穷乘积 $\prod\limits_{n=1}^{\infty}b_n$ 收敛，其中 $b_n=\dfrac{a_n}{a_{n-1}}$；分 $a_1=a_0$、$a_1>a_0$、$a_1<a_0$ 三种情形，用 $0<b_{n+1}-1\leqslant\dfrac{\beta}{\alpha+\beta}(b_n-1)$（或对 $1-b_n$ 的相应估计）及 D'Alembert 判别法证 $\sum(b_n-1)$ 收敛，从而 $\sum\ln b_n$ 收敛。

## 第3章 函数极限与连续

### 3.1 函数极限（p133–142）

#### 函数极限 @133

**定义 3.1.1 (多元向量值函数的极限)** @133

设 $x_0$ 是集合 $E\subseteq\mathbb{R}^n$ 的聚点，$f:E\to\mathbb{R}^m$ 是向量值函数，$A\in\mathbb{R}^m$ 为给定向量。若对任何 $\varepsilon>0$，存在 $\delta>0$，使得当 $0<|x-x_0|<\delta$ 且 $x\in E$ 时成立 $|f(x)-A|<\varepsilon$，则称 $f(x)$ 当 $x$ 趋于 $x_0$ 时的极限为 $A$，记作

$$\lim_{x\to x_0,\,x\in E}f(x)=A. \tag{3.1.1}$$

**注 (省略 $x\in E$ 的风险)** @133

当 $x_0$ 是 $E$ 的内点时，(3.1.1) 可省略 $x\in E$ 而写成 $\lim\limits_{x\to x_0}f(x)=A$，不会带来问题；当 $x_0$ 不是内点时，这种省略可能带来风险。若 $E$ 是 $f$ 定义域的真子集，(3.1.1) 左端可看作 $f$ 限制在 $E$ 上趋于 $x_0$ 的极限。为方便起见，去心邻域 $B_\delta(x)\setminus\{x\}$ 记作 $\mathring{B}_\delta(x)$。

#### 其他形式的极限 @133

**定义 (单侧极限与无穷远处的极限)** @133

右极限 $\lim\limits_{x\to x_0^+}f(x)=A$ 指：$\forall\varepsilon>0$，$\exists\delta>0$，当 $x_0<x<x_0+\delta$ 时 $|f(x)-A|<\varepsilon$；左极限同理。左右极限统称单侧极限，而 $\lim\limits_{x\to x_0}f(x)$ 称双侧极限；极限存在时右、左极限分别记作 $f(x_0^+)$（或 $f(x_0+0)$）、$f(x_0^-)$（或 $f(x_0-0)$）。$\lim\limits_{x\to\pm\infty}f(x)$ 常记作 $f(\pm\infty)$；当极限为 $+\infty,-\infty,\infty$ 时，认为这些极限在 $\mathbb{R}$ 中不存在。

**定义 (函数的上、下极限)** @134

若 $f$ 是 $E\subseteq\mathbb{R}^n$ 上的函数，$x_0\in E'$，定义

$$\varlimsup_{x\to x_0,\,x\in E}f(x)=\lim_{\delta\to0^+}\sup_{0<|x-x_0|<\delta,\,x\in E}f(x),\qquad \varliminf_{x\to x_0,\,x\in E}f(x)=\lim_{\delta\to0^+}\inf_{0<|x-x_0|<\delta,\,x\in E}f(x). \tag{3.1.2}$$

其他形式的上下极限及相关性质可类似定义与建立。

#### 函数极限的基本性质 @134

**命题 3.1.1 (极限的基本性质)** @134

设 $E\subseteq\mathbb{R}^n$，$f$ 为 $E$ 上实函数，$x_0\in E'$，$\lim\limits_{x\to x_0,\,x\in E}f(x)=A$。(i) 保号性：$A>0$ 时存在 $\delta>0$，使 $x\in\mathring{B}_\delta(x_0)\cap E$ 时 $f(x)>0$；一般地 $A>B$ 时 $f(x)>B$，特别 $f(x)>\frac{A}{2}$。(ii) 保序性：若在 $x_0$ 附近 $f\geqslant g$ 且 $\lim g=B$，则 $A\geqslant B$。(iii) 唯一性：极限值唯一。(iv) 局部有界性：存在 $\delta>0$ 使 $f$ 在 $B_\delta(x_0)\cap E$ 上有界。

**命题 3.1.2 (四则运算)** @134

设 $E\subseteq\mathbb{R}^n$，$f,g$ 为 $E$ 上实函数，$x_0\in E'$，$\lim\limits_{x\to x_0,\,x\in E}f(x)=A$，$\lim\limits_{x\to x_0,\,x\in E}g(x)=B$。则 (i) 对常数 $\alpha,\beta$，$\lim(\alpha f+\beta g)=\alpha A+\beta B$；(ii) $\lim(fg)=AB$；(iii) 若 $B\neq0$，则 $\lim\frac{f}{g}=\frac{A}{B}$。

#### Heine 定理 @135

**定理 3.1.3 (Heine 定理)** @135

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，$x_0\in E'$，则 $\lim\limits_{x\to x_0,\,x\in E}f(x)=A$ 当且仅当对 $E\setminus\{x_0\}$ 中任何趋于 $x_0$ 的点列 $\{x_k\}$，成立 $\lim\limits_{k\to+\infty}f(x_k)=A$。该定理体现函数极限与数列极限的紧密联系。

#### 基本定理的对应结果 @135

**定理 3.1.4 (Cauchy 准则)** @135

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，$x_0\in E'$，则 $\lim\limits_{x\to x_0,\,x\in E}f(x)$ 存在当且仅当：$\forall\varepsilon>0$，$\exists\delta>0$，当 $x,y\in\mathring{B}_\delta(x_0)\cap E$ 时 $|f(x)-f(y)|<\varepsilon$。这等价于

$$\lim_{\delta\to0^+}\sup_{x,y\in\mathring{B}_\delta(x_0)\cap E}|f(x)-f(y)|=0. \tag{3.1.3}$$

**定理 3.1.5 (夹逼准则)** @136

设 $E\subseteq\mathbb{R}^n$，$f,\psi,\varphi$ 为 $E$ 上实函数，$x_0\in E'$，且存在 $\delta>0$，使 $x\in\mathring{B}_\delta(x_0)\cap E$ 时 $\psi(x)\leqslant f(x)\leqslant\varphi(x)$。若 $\lim\limits_{x\to x_0,\,x\in E}\psi(x)=\lim\limits_{x\to x_0,\,x\in E}\varphi(x)=A$，则 $\lim\limits_{x\to x_0,\,x\in E}f(x)=A$。

**定理 3.1.6 (单调收敛定理)** @136

设 $f$ 在 $(x_0,x_0+\delta)$ 内单调有界，则 $\lim\limits_{x\to x_0^+}f(x)$ 存在。

**注 (单侧极限与高维情形)** @136

定理 3.1.6 考虑的是定义域与值域均为一维的情形；处理高维乃至更抽象的情形时，有无相应的单调收敛定理始终是有意义的问题。该定理考察单侧极限，结论不能简单改成双侧极限。

**定理 3.1.7 (对应致密性定理)** @136

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，$x_0\in E'$，且存在 $\delta>0$ 使 $f$ 在 $B_\delta(x_0)\cap E$ 上有界，则存在 $E\setminus\{x_0\}$ 中趋于 $x_0$ 的点列 $\{x_k\}$，使 $\{f(x_k)\}$ 收敛。

**定理 3.1.8 (唯一性给出存在性)** @136

设 $A\in\mathbb{R}^m$ 给定，$E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，$x_0\in E'$，$f$ 在 $B_\delta(x_0)\cap E$ 上有界。进一步，若对 $E\setminus\{x_0\}$ 中趋于 $x_0$ 的点列 $\{x_k\}$，只要 $\{f(x_k)\}$ 收敛就有 $\lim\limits_{k\to+\infty}f(x_k)=A$，则 $\lim\limits_{x\to x_0,\,x\in E}f(x)=A$。其思想体现了唯一性对存在性的重要意义。

**例 3.1.1 (正数列方程组的极限)** @136

设正数列 $\{x_n\},\{y_n\}$ 满足

$$\begin{cases}x_n^{\frac{2n+3}{n}}+x_n+6y_n=18+\dfrac{7}{n},\\[4pt] x_n^{\frac{n+4}{n}}+x_n+4y_n=9+\sqrt[n]{n},\end{cases}$$

证明二者收敛并求其极限。方法：令 $z_n=(x_n,y_n)$，由 $|z_n|\leqslant x_n+y_n\leqslant18+\frac{7}{n}\leqslant25$ 知 $\{z_n\}$ 有界；再用定理 3.1.8，任一收敛子列的极限 $(x,y)$ 满足 $x\geqslant0,y\geqslant0$ 及 $x^2+x+6y=18$、$2x+4y=10$，解得 $x=3,y=1$。

**命题 3.1.9 (Stolz 公式的对应结果)** @137

设实函数 $f,g$ 在 $(a,+\infty)$ 内局部有界，且 (i) 对任何 $x>a$ 成立 $g(x+1)>g(x)$；(ii) $\lim\limits_{x\to+\infty}g(x)=+\infty$，则

$$\varliminf_{x\to+\infty}\frac{f(x+1)-f(x)}{g(x+1)-g(x)}\leqslant\varliminf_{x\to+\infty}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to+\infty}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to+\infty}\frac{f(x+1)-f(x)}{g(x+1)-g(x)}. \tag{3.1.4}$$

#### 几个重要的数列极限的对应结果 @137

**例 3.1.2** @137

设 $a>0$，则 $\lim\limits_{x\to0}a^x=1$，$\lim\limits_{x\to\infty}a^{\frac1x}=1$。方法：先设 $a\geqslant1$、$x>1$，由 $1\leqslant a^{\frac1x}\leqslant a^{\frac{1}{[x]}}$ 与夹逼准则得 $\lim\limits_{x\to+\infty}a^{\frac1x}=1$，取倒数得 $x\to-\infty$ 情形，故 $\lim\limits_{x\to\infty}a^{\frac1x}=1$，它与 $\lim\limits_{x\to0}a^x=1$ 等价。

**例 3.1.3** @138

证明 $\lim\limits_{x\to+\infty}x^{\frac1x}=1$，$\lim\limits_{x\to0^+}x^x=1$。方法：对 $x>1$ 有 $1\leqslant x^{\frac1x}\leqslant(2[x])^{\frac{1}{[x]}}$，结合 $\lim\limits_{n\to+\infty}n^{\frac1n}=1$ 得前一式；后一极限与前一式等价。

**例 3.1.4 (两个 $\mathrm{e}$ 的极限)** @138

$$\lim_{x\to\infty}\left(1+\frac1x\right)^x=\mathrm{e}, \tag{3.1.5}$$

$$\lim_{x\to0}(1+x)^{\frac1x}=\mathrm{e}. \tag{3.1.6}$$

方法：先证 $x\to+\infty$ 情形

$$\lim_{x\to+\infty}\left(1+\frac1x\right)^x=\mathrm{e}, \tag{3.1.7}$$

由 $\left(1+\frac{1}{[x]+1}\right)^{[x]}<\left(1+\frac1x\right)^x<\left(1+\frac{1}{[x]}\right)^{[x]+1}$ 及 $\mathrm{e}$ 的数列定义夹逼即得；对 $x\to-\infty$ 作变换 $(1+\frac1x)^x=(1-\frac1x)^{-x}$ 化为 $x\to+\infty$ 的情形，结合 (3.1.7) 得 (3.1.5)；(3.1.6) 与 (3.1.5) 等价。

**例 3.1.5** @138

$$\lim_{x\to0}\frac{\ln(1+x)}{x}=1. \tag{3.1.8}$$

方法：由 $\frac{x}{1+x}\leqslant\ln(1+x)\leqslant x\ (x>0)$（(2.4.12) 式）得右极限为 $1$；对左极限先用 $\ln(1+x)$ 与 $\ln(1-x)$ 的关系化为 $x\to0^+$ 的情形，再用 $\lim\limits_{u\to0}\frac{\ln(1+u)}{u}=1$（取 $u=\frac{x}{1-x}$）得 $1$。

#### 关于极限 $\lim\limits_{x\to0}\frac{\sin x}{x}$ @139

**注 ($\sin x$ 的严格定义留待日后)** @139

$\sin x$ 的自变量单位通常取为弧度，但目前无法从分析上严格定义 $\sin x$；除用微分方程或幂级数定义外，还可基于圆周的可求长性及定积分理论。教材先承认中学已知的三角函数性质，待引入导数后再严格讨论，故相关论证本质上是“曲线的弧长是折线长度的极限”的直接推论。

**例 (重要极限 $\lim\limits_{x\to0}\frac{\sin x}{x}$)** @139

$$\lim_{x\to0}\frac{\sin x}{x}=1. \tag{3.1.9}$$

方法：由 $\frac{\sin(-x)}{-x}=\frac{\sin x}{x}$，只须考虑 $x>0$。取单位圆周上的内接多边形，令 $n=n_x=[\frac{\pi}{x}]$，由 $2n_xx\leqslant2\pi<2(n_x+1)x$ 得

$$\lim_{x\to0^+}\frac{n_xx}{\pi}=1, \tag{3.1.10}$$

再由多边形总长 $L_x$ 满足 $n_x\ell_x\leqslant L_x<n_x\ell_x+\ell_x$ 及 $\lim\limits_{x\to0^+}L_x=2\pi$ 得

$$\lim_{x\to0^+}\frac{\ell_x}{2x}=1, \tag{3.1.11}$$

而 $\ell_x=2\sin x$，代入即得 (3.1.9)。

**注 (重要不等式)** @140

比较三角形 $OAB$、扇形 $OAB$、三角形 $OAP$ 的面积（图 3.2）得

$$\sin x<x<\tan x,\qquad\forall x\in\left(0,\frac{\pi}{2}\right). \tag{3.1.12}$$

### 3.2 连续函数（p143–151）

#### 连续函数的定义 @143

**定义 3.2.1 (连续的极限形式)** @143

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，$x_0\in E\cap E'$。若 $\lim\limits_{x\to x_0,\,x\in E}f(x)=f(x_0)$，则称 $f$ 在点 $x_0$ 连续。

**定义 3.2.2 ($\varepsilon$-$\delta$ 形式)** @143

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，$x_0\in E$。若 $\forall\varepsilon>0$，存在 $\delta>0$，使得当 $|x-x_0|<\delta$ 且 $x\in E$ 时成立 $|f(x)-f(x_0)|<\varepsilon$，则称 $f$ 在点 $x_0$ 连续。

**注 (两种定义的关系)** @143

当 $x_0\in E\cap E'$ 时定义 3.2.1 与定义 3.2.2 等价；3.2.2 允许 $x_0$ 是孤立点，按此定义函数在定义域的孤立点总是连续，这方便今后的讨论。此后在 3.2.2 的意义下理解连续函数。当 $x_0\in E'$ 时，连续性等价于

$$\lim_{x\to x_0,\,x\in E}f(x)=f\left(\lim_{x\to x_0,\,x\in E}x\right), \tag{3.2.1}$$

即求函数值与求极限可以交换次序。

**定理 3.2.1 (连续性的 Heine 定理)** @143

设 $E\subseteq\mathbb{R}^n$，则 $f:E\to\mathbb{R}^m$ 在 $x_0\in E$ 处连续的充要条件是：对 $E$ 中任何收敛于 $x_0$ 的点列 $\{x_k\}$，$\{f(x_k)\}$ 收敛到 $f(x_0)$。

**定义 (左连续、右连续)** @143

设 $f$ 是定义域包含区间 $[x_0,x_1]$ 的向量值函数。若 $f(x_0^+)=f(x_0)$，则称 $f$ 在点 $x_0$ 右连续；若 $f(x_1^-)=f(x_1)$，则称 $f$ 在点 $x_1$ 左连续。若 $f$ 在 $E$ 上每一点连续，称 $f$ 在 $E$ 上连续或为 $E$ 上的连续函数。

#### 连续函数的四则运算 @143

**命题 3.2.2 (四则运算)** @144

设 $E\subseteq\mathbb{R}^n$，$f,g$ 为 $E$ 上的实函数，$x_0\in E$。(i) 对常数 $\alpha,\beta$，$\alpha f+\beta g$ 在点 $x_0$ 连续；(ii) $fg$ 在点 $x_0$ 连续；(iii) 若 $g(x_0)\neq0$，则 $\frac{f}{g}$ 在点 $x_0$ 连续。

#### 复合函数的连续性 @144

**定理 3.2.3 (复合函数的连续性)** @144

设 $E\subseteq\mathbb{R}^n$，$F\subseteq\mathbb{R}^k$，$g:E\to\mathbb{R}^k$ 的值域 $g(E)\subseteq F$，$g$ 在点 $x_0\in E$ 连续，$f:F\to\mathbb{R}^m$ 在点 $g(x_0)$ 连续，则 $f\circ g:E\to\mathbb{R}^m$ 在点 $x_0$ 连续（图 3.3）。

**注 (复合条件的放宽)** @144

严格意义下复合需 $\operatorname{ran}g\subseteq\operatorname{dom}f$。若 $\operatorname{ran}g\not\subseteq\operatorname{dom}f$ 但 $\operatorname{ran}g\cap\operatorname{dom}f\neq\varnothing$，可在 $E_0=E\cap g^{-1}(F)$ 上定义 $f\circ g(x)=f(g(x))$；当 $x_0\in E_0$、$g$ 在 $x_0$ 连续、$f$ 在 $g(x_0)$ 连续时，$f\circ g:E_0\to\mathbb{R}^m$ 在 $x_0$ 连续（图 3.4）。

#### 基本初等函数的连续性 @145

**命题 (基本初等函数的连续性)** @145

(1) 幂函数 $x^a\ (a\neq0)$ 在其定义域内连续：$a\in\mathbb{R}$ 时在 $(0,+\infty)$ 内连续，$a>0$ 时在点 $0$ 右连续；(2) 对 $a>0$，$a^x$ 在 $\mathbb{R}$ 内连续；(3) 对 $a>0,a\neq1$，$\log_a x$ 在 $(0,+\infty)$ 内连续；(4) $\sin x,\cos x$ 在 $\mathbb{R}$ 上连续，$\tan x,\cot x,\sec x,\csc x$ 在各自定义域内连续；(5) $\arcsin x,\arccos x,\arctan x$ 在各自定义域内连续。

**注 (幂函数连续性的化归)** @145

若 $x<0$ 时 $x^a$ 有意义，则

$$x^a=(-1)^a(-x)^a, \tag{3.2.2}$$

故 $x_0<0$ 在定义域内时，$x^a$ 在 $x_0$ 连续等价于在 $-x_0$ 连续；$0$ 为定义域内点时左连续可由右连续得到，所以只须讨论非负点。$x>0$ 时 $x^a=\mathrm{e}^{a\ln x}$，其连续性可由指数、对数函数的连续性得到。

**定理 3.2.4 (反函数的连续性)** @146

设 $f$ 是 $[a,b]$ 上的严格单调函数，则其反函数 $f^{-1}:f[a,b]\to\mathbb{R}$ 连续。

**注 (严格单调与反函数的连续性)** @147

$f^{-1}$ 自然在 $f([a,b])$ 上严格单调。同为严格单调函数，$f$ 的反函数 $f^{-1}$ 连续，原函数 $f$ 却不一定连续，关键在于 $f$ 的定义域是一个区间；对多元情形，情况会比较复杂。

**例 3.2.1 (连续双射的逆可以不连续)** @147

映射 $f:[0,2\pi)\to\mathbb{R}^2$，$f(x)=(\cos x,\sin x)$，它是 $[0,2\pi)$ 到 $\mathbb{R}^2$ 中单位圆周的双射，且 $f$ 连续，但易见其逆映射 $f^{-1}$ 在点 $(1,0)$ 不连续。可见定义域非紧时，连续单射的逆映射未必连续。

**定理 3.2.5 (紧集上逆映射的连续性)** @147

设 $E\subset\mathbb{R}^n$ 是非空紧集，$f:E\to\mathbb{R}^m$ 是连续单射，则 $f$ 的逆映射 $f^{-1}:f(E)\to\mathbb{R}^n$ 连续。

#### 间断点 @147

**定义 (间断点及其分类)** @147

映射的不连续点称为间断点。设 $f:(a,b)\to\mathbb{R}$，$x_0\in(a,b)$，则 $x_0$ 为间断点时必属以下三种情形之一：(1) $\lim\limits_{x\to x_0^+}f(x)$ 与 $\lim\limits_{x\to x_0^-}f(x)$ 存在但不相等，称 $x_0$ 为跳跃间断点，又称第一类间断点；(2) 两个单侧极限中至少一个不存在，称 $x_0$ 为本性间断点，又称第二类间断点；(3) $\lim\limits_{x\to x_0}f(x)$ 存在但不等于 $f(x_0)$，称 $x_0$ 为可去间断点，又称第三类间断点。

**注 (第二类间断点的细称)** @148

$x_0$ 为第二类间断点时：若函数在 $x_0$ 附近有界，称 $x_0$ 为震荡间断点；若 $\lim\limits_{x\to x_0}f(x)=\infty$，称 $x_0$ 为无穷间断点。可去间断点也有人归入第一类。

#### 一些重要的极限 @148

**注 (连续性的作用)** @148

函数连续本质上是求极限和求函数值可交换次序，这使极限计算更为方便：既可直接把极限取到函数里面去（如通过计算 $\lim g\ln f$ 来求 $\lim f^g$），也可通过变量代换，即利用复合函数的连续性计算极限。

**注 (由 $\mathrm{e}$ 与 $\ln$ 导出的极限)** @148

由 $\lim\limits_{x\to0}(1+x)^{\frac1x}=\mathrm{e}$ 两边取对数得

$$\lim_{x\to0}\frac{\ln(1+x)}{x}=1; \tag{3.2.3}$$

在 (3.2.3) 中用 $\mathrm{e}^x-1$ 代替 $x$ 得

$$\lim_{x\to0}\frac{\mathrm{e}^x-1}{x}=1; \tag{3.2.4}$$

对任何 $\alpha\in\mathbb{R}$，由 $\frac{(1+x)^\alpha-1}{x}=\frac{\mathrm{e}^{\alpha\ln(1+x)}-1}{\ln(1+x)}\cdot\frac{\ln(1+x)}{x}$ 得

$$\lim_{x\to0}\frac{(1+x)^\alpha-1}{x}=\alpha. \tag{3.2.5}$$

**注 (由 $\lim\limits_{x\to0}\frac{\sin x}{x}=1$ 导出的极限)** @148

结合 $\cos x$ 在点 $0$ 的连续性得

$$\lim_{x\to0}\frac{\tan x}{x}=1; \tag{3.2.6}$$

在 (3.1.9) 式中以 $\arcsin x$ 代替 $x$ 得

$$\lim_{x\to0}\frac{\arcsin x}{x}=1; \tag{3.2.7}$$

再以 $\arctan x$ 代替 $x$ 得

$$\lim_{x\to0}\frac{\arctan x}{x}=1. \tag{3.2.8}$$

**注 (对数与幂的增长比较)** @149

由 $\lim\limits_{x\to+\infty}x^{\frac1x}=1$ 两边取对数得

$$\lim_{x\to+\infty}\frac{\ln x}{x}=0; \tag{3.2.9}$$

对任何 $\alpha>0$，以 $x^\alpha$ 代替 $x$ 得

$$\lim_{x\to+\infty}\frac{\ln x}{x^\alpha}=0; \tag{3.2.10}$$

由此又得对任何 $\alpha\in\mathbb{R}$ 及 $\beta>0$

$$\lim_{x\to+\infty}\frac{(\ln x)^\alpha}{x^\beta}=0, \tag{3.2.11}$$

在其中用 $\frac1x$ 代替 $x$ 得

$$\lim_{x\to0^+}x^\beta|\ln x|^\alpha=0. \tag{3.2.12}$$

**注 (指数增长占优)** @149

对 $\alpha\in\mathbb{R}$ 及 $\beta>0$，在 (3.2.11) 式中以 $\mathrm{e}^x$ 代替 $x$ 得

$$\lim_{x\to+\infty}\frac{x^\alpha}{\mathrm{e}^{\beta x}}=0. \tag{3.2.13}$$

#### $\mathrm{e}^x$ 的无穷级数表示 @149

**定理 3.2.6 ($\mathrm{e}^x$ 的级数表示)** @149

对任何 $x\in\mathbb{R}$ 成立

$$\mathrm{e}^x=\sum_{n=0}^{\infty}\frac{x^n}{n!}. \tag{3.2.14}$$

**注 (高阶展开对应的极限)** @150

由 (3.2.14) 立即可得对任何 $n\geqslant0$

$$\lim_{x\to0}\frac{\mathrm{e}^x-\sum\limits_{k=0}^{n}\frac{x^k}{k!}}{x^{n+1}}=\frac{1}{(n+1)!}; \tag{3.2.19}$$

由此又可得到

$$\lim_{x\to0}\frac{x-\ln(1+x)}{x^2}=\frac12, \tag{3.2.20}$$

$$\lim_{x\to0}\frac{\ln(1+x)-\left(x-\frac{x^2}{2}+\frac{x^3}{3}\right)}{x^4}=-\frac14. \tag{3.2.21}$$

### 3.3 连续函数的基本性质（p152–163）

#### 道路，连通集，区域 @152

**定义 (道路、道路连通集、连通集)** @152

连续映射 $\tau:[0,1]\to S\subseteq\mathbb{R}^m$ 称为 $S$ 中的道路，$\tau(0),\tau(1)$ 分别称为起点和终点，统称端点。若 $S$ 中任何两点都有一条以它们为端点的道路，称 $S$ 为道路连通集。若不存在不相交的开集 $U,V$ 使 $S\subseteq U\cup V$ 且 $U\cap S$、$V\cap S$ 均非空，称 $S$ 为连通集。

**注 (连通与道路连通)** @152

道路连通集一定是连通集；但高维空间中连通集不必道路连通，例如

$$ \left\{\left(x,\sin\frac{1}{x}\right)\ \middle|\ x>0\right\}\cup\{(0,0)\} $$

连通而非道路连通。当 $S$ 是开集时，$S$ 连通当且仅当它道路连通；由命题 3.3.5、3.3.6，在 $\mathbb{R}$ 中两者一致。

**定义 (连通分支)** @152

若 $E$ 是 $S$ 的连通子集，且任何包含于 $S$ 且真包含 $E$ 的集都不是连通集，则称 $E$ 为 $S$ 的一个连通分支。类似地可定义道路连通分支。

**注 3.3.1 (连通的定义方式)** @152

很多数学分析教材把连通定义为道路连通；本教材采取拓扑学的定义方式。在拓扑学中，连通与道路连通是两个不同的概念。

**定义 (区域、闭区域)** @152

连通的非空开集称为区域，区域的闭包称为闭区域。闭区域一定是连通闭集，反之不然；不同区域的闭包可以得到同一个闭区域。

#### 拓扑学视角下的连续性 @152

**定义 3.3.1 (相对开集、相对闭集)** @153

设 $E\subseteq\mathbb{R}^n$。若存在 $\mathbb{R}^n$ 中的开集 $V$ 使 $A=E\cap V$，称 $A\subseteq E$ 为 $E$ 的相对开集；若存在 $\mathbb{R}^n$ 中的闭集 $F$ 使 $B=E\cap F$，称 $B\subseteq E$ 为 $E$ 的相对闭集。

**命题 3.3.1 (相对开集的等价刻画)** @153

设 $E\subseteq\mathbb{R}^n$，$A\subseteq E$，$B=E\setminus A$，则以下条件等价：(i) $A$ 为 $E$ 的相对开集；(ii) $A=(A\cup\complement E)^\circ\cap E$；(iii) $B=\overline{B}\cap E$；(iv) $B$ 为 $E$ 的相对闭集。

**定理 3.3.2 (连续性的开集、闭集刻画)** @154

设有 $E\subseteq\mathbb{R}^n$ 及映射 $f:E\to\mathbb{R}^m$，则 $f$ 在 $E$ 上连续当且仅当对任何开集 $V\subseteq\mathbb{R}^m$，$f^{-1}(V)$ 是 $E$ 的相对开集；等价地，对任何闭集 $F\subseteq\mathbb{R}^m$，$f^{-1}(F)$ 是 $E$ 的相对闭集。

**定理 3.3.3 (连通集上既开又闭的子集)** @154

设 $E\subseteq\mathbb{R}^n$ 为连通集，$A$ 既是 $E$ 的相对开集又是相对闭集，则 $A$ 为空集或 $E$。（这是 $\mathbb{R}^n$ 中既开又闭的集只有 $\varnothing$ 与 $\mathbb{R}^n$ 的推广。）

#### 介值定理 @154

**定理 3.3.4 (介值定理)** @154

设 $f$ 在 $[a,b]$ 上连续，$f(a)<\eta<f(b)$，则存在 $\xi\in(a,b)$ 使得 $f(\xi)=\eta$。

**定义 (介值性)** @155

对区间 $I$，若对任何 $a,b\in I$，$a<b$，$f$ 在 $[a,b]$ 上（而不仅仅是在 $I$ 上）可取到任何介于 $f(a)$ 与 $f(b)$ 之间的值，称 $f:I\to\mathbb{R}$ 具有介值性。这等价于：对 $I$ 的任何子区间 $J$，其像 $f(J)$ 是区间或单点集。

**命题 3.3.5 ($\mathbb{R}$ 中的道路连通集)** @155

$\mathbb{R}$ 中的道路连通集必是空集、单点集或区间。

**命题 3.3.6 ($\mathbb{R}$ 中的连通集)** @155

$\mathbb{R}$ 中的连通集必是空集、单点集或区间。

**定理 3.3.7 (连续映射保持道路连通)** @155

设 $E\subseteq\mathbb{R}^n$ 为道路连通集，$f:E\to\mathbb{R}^m$ 连续，则 $f(E)$ 是道路连通集。特别地，当 $m=1$ 时，$f$ 可以在 $E$ 上取到任何介于 $f(x_1)$ 与 $f(x_2)$ 之间的值。

**定理 3.3.8 (连续映射保持连通)** @155

设 $E\subseteq\mathbb{R}^n$ 为连通集，$f:E\to\mathbb{R}^m$ 连续，则 $f(E)$ 是连通集。

**例 3.3.1 (三次方程有实根)** @155

设 $a,b,c\in\mathbb{R}$，则 $x^3+ax^2+bx+c=0$ 至少有一个实根。方法：取 $M=|a|+|b|+|c|+1$，验证 $f(M)>0>f(-M)$，再用介值定理得 $\xi\in(-M,M)$ 使 $f(\xi)=0$。

#### 最值定理与有界性 @155

**定义 3.3.2 (最值与极值)** @156

设 $E\subset\mathbb{R}^n$ 非空，$f:E\to\mathbb{R}$，$x_0\in E$。若 $f(x_0)$ 是 $f(E)$ 的最大（小）值，称它为 $f$ 在 $E$ 上的最大（小）值，$x_0$ 为最值点。若存在 $\delta>0$ 使 $B_\delta(x_0)\subseteq E$ 且 $f(x_0)$ 是 $f$ 在 $B_\delta(x_0)$ 上的（唯一）最大（小）值，则称为（严格）极大（小）值，$x_0$ 为极值点。

**定理 3.3.9 (紧集上连续函数取到最值)** @156

设 $E\subset\mathbb{R}^n$ 是非空紧集，$f:E\to\mathbb{R}$ 连续，则 $f$ 有最大值与最小值，从而 $f$ 在 $E$ 上有界。

**定理 3.3.10 (连续映射把紧集映为紧集)** @156

连续映射把紧集映为紧集。

**注 3.3.2 (证明中的选择公理)** @157

定理 3.3.10 的法 II 证明事实上用到了选择公理。若利用命题 3.3.1 写成 $f^{-1}(V)=(f^{-1}(V)\cup\complement E)^\circ\cap E$，则可用确定的方式给出 $U_V$，从而避开选择公理。

#### 一致连续性 @157

**定义 3.3.3 (一致连续)** @157

设有 $E\subset\mathbb{R}^n$，$f:E\to\mathbb{R}^m$。若 $\forall\varepsilon>0$，存在 $\delta>0$，使得对任何满足 $|x-y|<\delta$ 的 $x,y\in E$ 成立 $|f(x)-f(y)|<\varepsilon$，称 $f$ 在 $E$ 上一致连续。

**定义 (连续模)** @157

对 $r\geqslant 0$ 令

$$ \omega(r)\equiv\omega(r;f)=\sup_{\substack{|x-y|\leqslant r\\ x,y\in E}}|f(x)-f(y)|. \tag{3.3.1} $$

则 $f$ 在 $E$ 上一致连续当且仅当 $\omega(r)$ 在 $r=0$ 右连续，即 $\lim\limits_{r\to0^+}\omega(r)=0$；此时称 $\omega$ 为 $f$ 在 $E$ 上的连续模。一般地，满足 $\omega(0^+)=\omega(0)=0$ 的单调增加函数 $\omega:[0,+\infty)\to[0,+\infty]$ 称为一个连续模。

**注 (一致连续强于连续)** @157

一致连续蕴涵连续，反之不然。如 $f(x)=1/x$ 在 $(0,+\infty)$ 上连续但非一致连续：当 $r>0$ 时 $\omega(r)\geqslant\sup_{0<x<r}|f(x)-f(2x)|=\sup_{0<x<r}\frac{1}{2x}=+\infty$。

**定理 3.3.11 (紧集上连续映射必一致连续)** @157

紧集上的连续映射必一致连续。

**例 3.3.2 ($\mathbb{R}^n$ 中范数的等价性)** @158

设 $\|\cdot\|$ 是 $\mathbb{R}^n$ 中的范数，则存在常数 $C_2>C_1>0$ 使得 $\forall x\in\mathbb{R}^n$，

$$ C_1|x|\leqslant\|x\|\leqslant C_2|x|. \tag{3.3.2} $$

方法：$x\mapsto\|x\|$ 连续，在紧集 $S^{n-1}=\partial B_1(0)$ 上取到最小值 $C_1>0$ 与最大值 $C_2$。

**例 3.3.3 (代数基本定理)** @158

设 $n\geqslant 1$，则首项系数不为零的 $n$ 次复系数多项式至少有一个复零点。方法（Fefferman）：由 $|P(z)|\to+\infty\ (z\to\infty)$ 取 $M$，在闭圆盘 $\{|z|\leqslant M\}$ 上取 $|P(z)|$ 的最小值点 $z_0$，再证必有 $P(z_0)=0$。

#### 不动点，压缩映射原理 @159

**定理 3.3.12 (压缩映射原理)** @160

设 $E\subseteq\mathbb{R}^n$ 是非空闭集，$f:E\to E$ 满足

$$ |f(y)-f(x)|\leqslant k|y-x|,\quad \forall x,y\in E, \tag{3.3.3} $$

其中 $k\in(0,1)$ 为常数，则 $f$ 在 $E$ 上有唯一的不动点。

#### 摄动法 @160

**例 3.3.4 (摄动法：行列式的交换性)** @160

设 $A,B$ 均为 $n$ 阶方阵，$\lambda\in\mathbb{C}$，则 $\det(\lambda I-AB)=\det(\lambda I-BA)$。方法：$A$ 可逆时直接计算；一般情形取 $A_s=A-sI$，当 $0<s<\delta$ 时可逆，对 $A_s$ 用已证情形后令 $s\to0^+$。

#### 利用极限定义指数函数，对数函数 @160

**构造 (用极限定义指数函数)** @161

定义

$$ \exp(x)=\lim_{n\to+\infty}\left(1+\frac{x}{n}\right)^n,\quad \forall x\in\mathbb{R}, \tag{3.3.4} $$

并可证

$$ \exp(x)=\sum_{n=0}^{\infty}\frac{x^n}{n!},\quad \forall x\in\mathbb{R}. \tag{3.3.5} $$

本部分为选讲内容，也可直接用 (3.3.5) 式定义 $\exp(x)$。

**命题 ($\exp$ 的基本性质)** @161

由 (3.3.5) 式及 Cauchy 乘积得 $\exp(x)\exp(y)=\exp(x+y)$；记 $\mathrm{e}=\exp(1)$，$\exp(x)$ 记为 $\mathrm{e}^x$，与整数次幂记号不矛盾。$\mathrm{e}^x$ 在 $\mathbb{R}$ 上连续、严格单增，值域为 $(0,+\infty)$，且当 $x>0$ 时 $\mathrm{e}^x>1+x$。

**定义 (对数函数与一般幂)** @161

定义 $\mathrm{e}^x$ 的反函数为 $\ln x$：定义域 $(0,+\infty)$，值域 $\mathbb{R}$，在 $(0,+\infty)$ 上严格单增且连续，满足 $\ln(xy)=\ln x+\ln y$，$\ln1=0$，$\ln\mathrm{e}=1$。对 $a>0$，$a\neq1$ 定义 $\log_a x=\dfrac{\ln x}{\ln a}$。对 $a>0$，$b,c\in\mathbb{R}$ 定义 $a^b=\mathrm{e}^{b\ln a}$，并成立 $(a^b)^c=a^{bc}$，$a^ba^c=a^{b+c}$。

### 3.4 方向极限与累次极限（p164–168）

**定义 (曲线、直线、射线)** @164

若 $I$ 是区间，$C:I\to D\subseteq\mathbb{R}^n$ 连续，称 $C$ 为 $D$ 中的一条曲线，也常指其像 $C(I)$。过 $x_0$ 且以 $\tau\in S^{n-1}$ 为方向的直线指 $L:\mathbb{R}\to\mathbb{R}^n$，$L(t)=x_0+t\tau$ $(t\in\mathbb{R})$；$\ell:[0,+\infty)\to\mathbb{R}^n$，$\ell(t)=x_0+t\tau$ 称为起点为 $x_0$、方向为 $\tau$ 的射线。

**定义 (方向极限、沿曲线极限)** @164

将 $f$ 限制在 $L$ 上得 $g(t)=f(x_0+t\tau)$，$x_0+t\tau\in E$。若存在 $\delta>0$ 使 $g$ 在 $(0,\delta)$ 内有定义，则 $\lim\limits_{t\to0^+}g(t)$，即 $\lim\limits_{x\to x_0,\,x\in\ell}f(x)$，称为 $f$ 在 $x_0$ 沿方向 $\tau$ 的方向极限；若 $g$ 在 $(-\alpha,0)\cup(0,\delta)$ 内有定义，则 $\lim\limits_{t\to0}g(t)$，即 $\lim\limits_{x\to x_0,\,x\in L}f(x)$，称为沿直线 $L$ 的方向极限。若 $x_0$ 在曲线 $C$ 上且 $C$ 在 $x_0$ 附近（不含 $x_0$）的一段在 $E$ 中，可考虑沿曲线 $C$ 的极限 $\lim\limits_{x\to x_0,\,x\in C}f(x)$。

**定义 (累次极限与多重极限)** @164

让 $x$ 的各分量依次趋于 $x_0$ 的对应分量，所得极限称为累次极限。二元情形在 $(x_0,y_0)$ 处有 $\lim\limits_{x\to x_0}\lim\limits_{y\to y_0}f(x,y)$ 与 $\lim\limits_{y\to y_0}\lim\limits_{x\to x_0}f(x,y)$，二者与 $f$ 在直线 $x=x_0$、$y=y_0$ 上的值乃至有无定义无关。通常的极限 $\lim\limits_{x\to x_0}f(x)$ 则称为多重（$n$ 重）极限。

#### 二重极限与方向极限 @164

**定理 3.4.1 (二重极限的曲线刻画)** @165

$\lim\limits_{(x,y)\to(x_0,y_0)}f(x,y)=A$ 的充要条件是：沿任何以 $(x_0,y_0)$ 为端点（但中间不经过该点）的曲线 $C$，沿 $C$ 的极限都等于 $A$。

**例 3.4.1 (方向极限存在而二重极限不存在)** @165

$f(x,y)=\dfrac{xy^2}{x^2+y^4}$。沿 $y=kx$ 极限为 $0$，沿 $x=0$ 亦为 $0$，即所有方向极限均为 $0$；但沿曲线 $y=\sqrt{x}$ 极限为 $1/2$，故二重极限不存在。

**例 3.4.2 (方向极限随方向变化)** @165

$f(x,y)=\dfrac{xy}{x^2+y^2}$。沿 $y=kx$ 极限为 $\dfrac{k}{1+k^2}$，沿 $x=0$ 为 $0$。方向极限都存在但不恒等于同一常数，故二重极限一定不存在。

**注 (曲线上的值影响二重极限)** @165

对二重极限存在的函数，若只改变它在一条不太直又不太绕的曲线 $C$ 上的值（每条直线与 $C$ 只有有限个交点），则各方向极限不变，却足以破坏二重极限的存在性。这说明方向极限收敛的"一致性"被改变了。

**命题 3.4.2 (方向极限的一致收敛刻画)** @166

设取值于 $\mathbb{R}^m$ 的映射 $f$ 在 $x_0$ 的一个去心邻域内有定义，则 $\lim\limits_{x\to x_0}f(x)=A$ 当且仅当

$$ \lim_{t\to0^+}\sup_{\tau\in S^{n-1}}|f(x_0+t\tau)-A|=0. \tag{3.4.1} $$

#### 二重极限与二次极限 @166

**定理 3.4.3 (二重极限蕴涵累次极限)** @166

若 $\lim\limits_{(x,y)\to(x_0,y_0)}f(x,y)=A$，则

$$ \lim_{x\to x_0}\varliminf_{y\to y_0}f(x,y)=\lim_{x\to x_0}\varlimsup_{y\to y_0}f(x,y)=A, \tag{3.4.2} $$

$$ \lim_{y\to y_0}\varliminf_{x\to x_0}f(x,y)=\lim_{y\to y_0}\varlimsup_{x\to x_0}f(x,y)=A. \tag{3.4.3} $$

**推论 3.4.4 (二重极限与累次极限)** @167

若 $\lim\limits_{(x,y)\to(x_0,y_0)}f(x,y)=A$，且对某个 $\delta>0$，当 $0<|x-x_0|<\delta$ 时极限 $\lim\limits_{y\to y_0}f(x,y)$ 存在，则 $\lim\limits_{x\to x_0}\lim\limits_{y\to y_0}f(x,y)=A$。故二重极限存在而两个累次极限都存在时，求极限的次序可以交换；若两个累次极限存在但不相等，则二重极限不存在。

**例 3.4.3 (两累次极限不相等)** @167

$f(x,y)=\dfrac{x^2-y^2}{x^2+y^2}$。则 $\lim\limits_{x\to0}\lim\limits_{y\to0}f(x,y)=1$，而 $\lim\limits_{y\to0}\lim\limits_{x\to0}f(x,y)=-1$，因此二重极限 $\lim\limits_{(x,y)\to(0,0)}f(x,y)$ 不存在。

#### 方向极限与二次极限 @167

**注 (方向极限与累次极限互不蕴涵)** @167

方向极限存在且相等，不能保证二次极限的存在性；同样，二次极限存在且相等，也不能保证方向极限的存在性。

## 第4章 导数与微分

### 4.1 导数与微分（p171–181）

#### 一元向量值函数的导数 @171

**定义 4.1.1 (导数与单侧导数)** @171

设 $E\subseteq\mathbb{R}$，$f:E\to\mathbb{R}^n$ 在点 $x_0$ 附近有定义。若极限

$$A=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$$

存在，则称 $f$ 在点 $x_0$ 可导，$A$ 为 $f$ 在 $x_0$ 的导数，记作 $f'(x_0)$。若 $f$ 在 $E$ 上处处可导，则得到导函数 $f':E\to\mathbb{R}^n$，也记作 $\frac{\mathrm{d}f}{\mathrm{d}x}$。把上述极限换为单侧极限，即得右导数 $f'_+(x_0)$ 与左导数 $f'_-(x_0)$。

**定理 4.1.1 (单调可导函数的导数非负)** @172

设实函数 $f$ 在 $(a,b)$ 内单增且可导，则 $f'(x)\geqslant 0\ (\forall x\in(a,b))$。

**定理 4.1.2 (导数符号与单调性)** @172

设实函数 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导。(i) 若 $f'(x)>0\ (\forall x\in(a,b))$，则 $f$ 在 $[a,b]$ 上严格单增；(ii) 若 $f'(x)\geqslant 0\ (\forall x\in(a,b))$，则 $f$ 在 $[a,b]$ 上单增；(iii) 对 $a\leqslant\alpha<\beta\leqslant b$ 成立

$$\inf_{t\in(a,b)}f'(t)\leqslant\frac{f(\beta)-f(\alpha)}{\beta-\alpha}\leqslant\sup_{t\in(a,b)}f'(t); \tag{4.1.3}$$

(iv) 若 $f'(x)=0\ (\forall x\in(a,b))$，则 $f$ 在 $[a,b]$ 上恒为常数。

**定理 4.1.3 (单侧导数与单调性)** @172

设实函数 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内存在右导数。(i) 若 $f'_+(x)>0\ (\forall x\in(a,b))$，则 $f$ 在 $[a,b]$ 上严格单增；(ii) 若 $f'_+(x)\geqslant 0$，则 $f$ 在 $[a,b]$ 上单增；(iii) 对 $a\leqslant\alpha<\beta\leqslant b$ 成立

$$\inf_{t\in(a,b)}f'_+(t)\leqslant\frac{f(\beta)-f(\alpha)}{\beta-\alpha}\leqslant\sup_{t\in(a,b)}f'_+(t); \tag{4.1.4}$$

(iv) 若 $f'_+(x)=0\ (\forall x\in(a,b))$，则 $f$ 在 $[a,b]$ 上恒为常数。

**注 4.1.1 (单侧导数的替换)** @173

定理 4.1.3 中的右导数可换成左导数而结论不变。另一方面，严格单增的可导函数其导数在某些点可以为零；原书脚注指出，引入 Lebesgue 测度后可构造出在一个正测度集上导数为零的严格单增函数。

#### 方向导数与偏导数 @173

**定义 4.1.2 (方向导数与偏导数)** @173

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，$x_0\in E$，$e\in S^{n-1}$。若

$$\lim_{t\to0^+}\frac{f(x_0+te)-f(x_0)}{t}$$

存在，则称之为 $f$ 在 $x_0$ 沿方向 $e$（或沿射线 $\ell=\{x_0+te\mid t\geqslant0\}$）的方向导数，记作 $\frac{\partial f}{\partial e}(x_0)$ 或 $\frac{\partial f}{\partial\ell}(x_0)$。取 $e=e_k$ 而相应极限为双侧时，称之为 $f$ 在 $x_0$ 关于分量 $x_k$ 的偏导数，记作 $\frac{\partial f}{\partial x_k}(x_0)$、$f'_{x_k}(x_0)$ 或 $f_{x_k}(x_0)$。

**注 (偏导数与方向导数的差别)** @174

偏导数之值与沿对应坐标轴方向的方向导数相同，但偏导数取双侧极限，方向导数一般指单侧的。若 $f=(f^1,\cdots,f^m)^T$，则

$$\frac{\partial f}{\partial e}=\left(\frac{\partial f^1}{\partial e},\cdots,\frac{\partial f^m}{\partial e}\right)^T,$$

故向量值函数的方向导数与偏导数可按分量逐个求。

#### 全导数, 微分 @174

**定义 4.1.3 (线性变换)** @174

称 $T:\mathbb{R}^n\to\mathbb{R}^m$ 为线性变换或线性算子，若对任何 $x,y\in\mathbb{R}^n$ 及 $\alpha\in\mathbb{R}$ 成立 (i)（可加性）$T(x+y)=T(x)+T(y)$；(ii)（齐次性）$T(\alpha x)=\alpha T(x)$。此时 $T(x)$ 常简记为 $Tx$。

**定理 4.1.4 (线性变换的矩阵表示)** @174

映射 $T:\mathbb{R}^n\to\mathbb{R}^m$ 是线性变换当且仅当存在矩阵 $A\in\mathbb{R}^{m\times n}$，使 $Tx=Ax\ (\forall x\in\mathbb{R}^n)$。此 $A$ 称为 $T$（对应于基 $e_1,\cdots,e_n$）的表示矩阵，它由 $Te_k\ (k=1,\cdots,n)$ 这 $n$ 个向量完全确定。

**定义 4.1.4 (可微与全导数)** @175

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，$x_0\in E^\circ$。若存在线性变换 $T$ 使

$$\lim_{x\to x_0}\frac{|f(x)-f(x_0)-T(x-x_0)|}{|x-x_0|}=0, \tag{4.1.7}$$

则称 $f$ 在 $x_0$ 可微或可导，$T$ 称为 $f$ 在 $x_0$ 的微分或全导数，记作 $\mathrm{d}_{x_0}f$，时常写作 $\mathrm{d}f(x)$。按 (4.1.7) 可定义更抽象的映射的导数，称为 Fréchet（弗雷歇）导数。记 $r(x)=f(x)-f(x_0)-T(x-x_0)$，则 (4.1.7) 等价于 $\lim_{x\to x_0}\frac{|r(x)|}{|x-x_0|}=0$。

**注 4.1.2 (非内点的情形)** @175

与连续性类似，对 $x_0$ 为非内点的情形也可定义函数在该点的可微性、偏导数与方向导数。本课程通常只考虑定义域为凸集或边界足够光滑等结构较简单的情形。

**定理 4.1.5 (可微的必要条件)** @175

设 $f$ 在点 $x_0$ 可微，微分为 $T$，$A$ 为 $T$ 的表示矩阵，则 (i) $f$ 在 $x_0$ 连续；(ii) $f$ 在 $x_0$ 的各偏导数存在，且

$$f_{x_k}(x_0)=Te_k=Ae_k,\qquad k=1,2,\cdots,n; \tag{4.1.10}$$

(iii) $f$ 在 $x_0$ 沿各方向的方向导数存在，且

$$\frac{\partial f}{\partial e}(x_0)=Ae; \tag{4.1.11}$$

(iv) 若记 $f=(f^1,\cdots,f^m)^T$，则

$$A=f_x(x_0)\equiv\frac{\partial f}{\partial x}(x_0)=\begin{pmatrix}f^1_{x_1}(x_0)&\cdots&f^1_{x_n}(x_0)\\ \vdots&&\vdots\\ f^m_{x_1}(x_0)&\cdots&f^m_{x_n}(x_0)\end{pmatrix}, \tag{4.1.12}$$

此时 $f(x)=f(x_0)+f_x(x_0)(x-x_0)+r(x)$（式 (4.1.13)）。

**例 4.1.1 (方向导数存在而不连续)** @176

设 $f(x,y)=\dfrac{xy^3}{x^2+y^6}\ ((x,y)\neq(0,0))$，$f(0,0)=0$。则 $f$ 在 $(0,0)$ 处所有方向导数均为零，但 $f$ 在 $(0,0)$ 不连续（仿例 3.4.1 可证）。故方向导数存在既不蕴含连续，也不蕴含可微。

**例 4.1.2 (连续且各方向导数为零但不可微)** @176

取过原点、不太直又不太绕的曲线 $C$（每条直线与 $C$ 只有有限个交点，如 $y=x^2$），令 $f=\max\{|x|,|y|\}$ 于 $C$ 上、$f=0$ 于 $C$ 外。则 $f$ 在 $(0,0)$ 连续，各方向导数均为零，但在 $C$ 上

$$|f(x,y)|\geqslant\sqrt{\frac{x^2+y^2}{2}},$$

故 $f$ 在 $(0,0)$ 不可微。

**定理 4.1.6 (偏导数连续蕴含可微)** @177

设 $E\subseteq\mathbb{R}^n$，$x_0\in E^\circ$，$f:E\to\mathbb{R}^m$ 在 $x_0$ 附近的偏导数都存在，且这些偏导数在 $x_0$ 连续，则 $f$ 在 $x_0$ 可微。原书指出，其证明（$n=2$ 情形）没有用到 $f_x$ 在 $(0,0)$ 的连续性，但用到了 $f_y$ 的连续性。

**定义 (连续可微)** @178

若 $f$ 的偏导数均连续，则称 $f$ 为连续可微的或连续可导的。定理 4.1.6 表明连续可微蕴含可微，从而给出了比定义 4.1.4 更易验证的可微性条件。

**定义 (梯度)** @178

设 $m=1$，$f:E\to\mathbb{R}$ 在 $x_0$ 可微，记

$$\nabla f(x_0)=(f_{x_1}(x_0),\cdots,f_{x_n}(x_0))^T=f_x(x_0)^T, \tag{4.1.14}$$

由 (4.1.11) 得

$$\frac{\partial f}{\partial e}(x_0)=\langle\nabla f(x_0),e\rangle\leqslant|\nabla f(x_0)|, \tag{4.1.15}$$

当 $\nabla f(x_0)\neq0$ 时末一不等号取等号当且仅当 $e=\dfrac{\nabla f(x_0)}{|\nabla f(x_0)|}$。故 $\nabla f(x_0)$（也记 $\operatorname{grad}f(x_0)$）的方向是方向导数最大、函数值增长最快的方向，称之为 $f$ 在 $x_0$ 的梯度。

**注 (微分的坐标表示与微商)** @178

对 $\varphi_k(x)=x_k$ 有 $\mathrm{d}_{x_0}\varphi_k(X)=e_k^TX\ (\forall X\in\mathbb{R}^n)$，与 $x_0$ 无关，简记作 $\mathrm{d}x_k$，并记 $\mathrm{d}x=(\mathrm{d}x_1,\cdots,\mathrm{d}x_n)^T$。于是

$$\mathrm{d}_{x_0}f=\sum_{k=1}^{n}f_{x_k}(x_0)\mathrm{d}x_k=f_x(x_0)\mathrm{d}x. \tag{4.1.17}$$

特别地，一元实函数有 $\mathrm{d}f(x)=f'(x)\mathrm{d}x$，故导数又称微商。

#### 导数的四则运算 @178

**命题 4.1.7 (导数的四则运算)** @178

设一元实函数 $f,g$ 在点 $x_0$ 可导，$\alpha\in\mathbb{R}$，则 (i) $f+g$ 在 $x_0$ 可导，$(f+g)'(x_0)=f'(x_0)+g'(x_0)$；(ii) $\alpha f$ 在 $x_0$ 可导，$(\alpha f)'(x_0)=\alpha f'(x_0)$；(iii) $fg$ 在 $x_0$ 可导，且

$$(fg)'(x_0)=f'(x_0)g(x_0)+f(x_0)g'(x_0); \tag{4.1.18}$$

(iv) 若 $g(x_0)\neq0$，则 $\dfrac{f}{g}$ 在 $x_0$ 可导，且

$$\left(\frac{f}{g}\right)'(x_0)=\frac{f'(x_0)g(x_0)-f(x_0)g'(x_0)}{g^2(x_0)}. \tag{4.1.19}$$

#### 关于记号 @179

**注 (导数与梯度的记号)** @179

有的书用 $f_x(x_0)$ 表示 (4.1.12) 式矩阵的转置

$$\begin{pmatrix}f^1_{x_1}(x_0)&\cdots&f^m_{x_1}(x_0)\\ \vdots&&\vdots\\ f^1_{x_n}(x_0)&\cdots&f^m_{x_n}(x_0)\end{pmatrix}, \tag{4.1.20}$$

本书则始终按 (4.1.12) 式定义 $f_x(x_0)$ 与 $\frac{\partial f}{\partial x}(x_0)$：$m=1$ 时它为行向量，相应的列向量记作 $\nabla f(x_0)=(f_x(x_0))^T$。$\nabla$ 总是作为整体看待，如 $\nabla f(2x)$ 表示 $(f_x(2x))^T$，含参时记 $\nabla_xf(x,y)=(f_x(x,y))^T$。为避免与方向导数记号冲突，方向用 $e,\tau,\ell,\mu,\nu$ 表示，自变量用 $x,y,z,u,v$ 表示。

### 4.2 反函数、复合函数和隐函数的导数（p182–190）

#### 一元实函数反函数的导数 @182

**定理 4.2.1 (反函数的导数)** @182

设 $\delta>0$，$f$ 是 $[x_0-\delta,x_0+\delta]$ 上连续且严格单调的实函数，$f'(x_0)$ 存在且不为零，则 $f$ 的反函数 $\varphi$ 在 $y_0=f(x_0)$ 可导，且

$$\varphi'(y_0)=\frac{1}{f'(x_0)}. \tag{4.2.1}$$

即反函数的导数等于原函数导数的倒数；对可微函数 $y=y(x)$，将其反函数写作 $x=x(y)$ 时，$\dfrac{\mathrm{d}x}{\mathrm{d}y}=1\Big/\dfrac{\mathrm{d}y}{\mathrm{d}x}$。

#### 复合函数的导数 @182

**定理 4.2.2 (复合函数求导的链式法则)** @182

设 $E\subseteq\mathbb{R}^n$，$F\subseteq\mathbb{R}^k$，$x_0\in E^\circ$，$y_0\in F^\circ$，$f:F\to\mathbb{R}^m$ 在 $y_0$ 可微，$g:E\to F$ 在 $x_0$ 可微，$g(x_0)=y_0$。则 $f\circ g:E\to\mathbb{R}^m$ 在 $x_0$ 可微，且

$$(f\circ g)_x(x_0)=f_y(y_0)g_x(x_0). \tag{4.2.2}$$

**注 (链式法则的写法与一阶微分形式的不变性)** @183

把 $y=g(x)$ 记作 $y=y(x)$（$y$ 称为中间变量），则 (4.2.2) 可写为

$$\frac{\partial f(y(x))}{\partial x}=\frac{\partial f}{\partial y}(y(x))\frac{\partial y}{\partial x}(x), \tag{4.2.4}$$

在 $f,y$ 均处处可微时成立，此即复合函数求导的链式法则。结合 (4.1.17) 可见，不论 $y$ 作为中间变量还是自变量，均有

$$\mathrm{d}f(y)=\frac{\partial f(y)}{\partial y}\mathrm{d}y, \tag{4.2.5}$$

这一性质称为一阶微分形式的不变性。

**注 4.2.1 (减弱为偏导数存在)** @183

若把定理 4.2.2 中 $g$ 在 $x_0$ 的可微性减弱为 $g$ 在 $x_0$ 关于 $x_k\ (1\leqslant k\leqslant n)$ 的偏导数 $g_{x_k}(x_0)$ 存在，则 $f\circ g$ 在 $x_0$ 关于 $x_k$ 的偏导数存在，且

$$\frac{\partial f(g(x))}{\partial x_k}(x_0)=\frac{\partial f}{\partial y}(y_0)\frac{\partial g}{\partial x_k}(x_0). \tag{4.2.6}$$

#### 隐函数求导 @184

**定义 (隐函数)** @184

若代数方程 $F(x,y)=0$ 确定一个函数关系 $x\mapsto y=\varphi(x)$，则称 $y=\varphi(x)$ 为由 $F(x,y)=0$ 确定的隐函数。

**命题 4.2.3 (隐函数求导公式)** @184

设 $1\leqslant k\leqslant n$，$E\subseteq\mathbb{R}^n$，$D\subseteq\mathbb{R}^m$，$x_0\in E^\circ$，$y_0\in D^\circ$，$F:E\times D\to\mathbb{R}^m$ 在 $(x_0,y_0)$ 可微，$y:E\to D$ 在 $x_0$ 关于 $x_k$ 的偏导数存在，$y_0=y(x_0)$，且

$$F(x,y(x))=0,\qquad \forall x\in E. \tag{4.2.7}$$

若 $F_y(x_0,y_0)$ 可逆，则

$$y_{x_k}=-(F_y(x_0,y_0))^{-1}F_{x_k}(x_0,y_0). \tag{4.2.8}$$

#### 基本初等函数的导数 @184

**例 (幂函数的导数)** @184

设 $\alpha\in\mathbb{R}$，$f(x)=x^\alpha$。$x_0\neq0$ 且 $f(x_0)$ 有定义时，由定义得

$$(x^\alpha)'=\alpha x^{\alpha-1}. \tag{4.2.9}$$

$x_0=0$ 时需在极限意义下理解：$\alpha=1$ 时 $f'(0)=1$；$\alpha>1$ 时 $f'_+(0)=0$，若 $\alpha$ 还是分母为奇数的有理数（含整数），则 $f'(0)=0$。

**例 (指数函数与对数函数的导数)** @185

$$(\mathrm{e}^x)'=\mathrm{e}^x. \tag{4.2.10}$$

且 $(a^x)'=(\mathrm{e}^{x\ln a})'=a^x\ln a\ (a>0)$。又 $x>0$ 时 $(\ln x)'=\dfrac{1}{x}$，故 $(\log_ax)'=\dfrac{1}{x\ln a}$；对 $x<0$ 用链式法则得

$$(\ln|x|)'=\frac{1}{x},\qquad x\neq0. \tag{4.2.11}$$

也可用反函数公式：$y=\ln x$ 的反函数为 $x=\mathrm{e}^y$，故 $(\ln x)'=1\Big/\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac{1}{\mathrm{e}^y}=\dfrac{1}{x}$。

**例 (三角函数的导数)** @185

$$(\sin x)'=\cos x, \tag{4.2.12}$$

$$(\cos x)'=-\sin x, \tag{4.2.13}$$

$$(\tan x)'=\sec^2x, \tag{4.2.14}$$

$$(\cot x)'=-\csc^2x, \tag{4.2.15}$$

$$(\sec x)'=\sec x\tan x, \tag{4.2.16}$$

$$(\csc x)'=-\csc x\cot x. \tag{4.2.17}$$

后四式由商的求导公式及 $(\sin x)'=\cos x$ 得到。

**例 (反三角函数的导数)** @186

由反函数公式，$y=\arcsin x$ 时 $x=\sin y$，当 $\cos y\neq0$（即 $|x|<1$）有

$$(\arcsin x)'=\frac{1}{\cos y}=\frac{1}{\sqrt{1-x^2}}; \tag{4.2.18}$$

同法得

$$(\arccos x)'=-\frac{1}{\sqrt{1-x^2}}, \tag{4.2.19}$$

$$(\arctan x)'=\frac{1}{\sec^2y}=\frac{1}{1+x^2}, \tag{4.2.20}$$

$$(\operatorname{arccot}x)'=-\frac{1}{1+x^2}. \tag{4.2.21}$$

#### 对数求导法 @186

**例 4.2.1 (幂指函数的导数)** @186

求 $y=(2+\sin x)^{\cos x}$ 的导数。取对数得 $\ln y=\cos x\ln(2+\sin x)$，求导得

$$\frac{y'}{y}=-\sin x\ln(2+\sin x)+\frac{\cos^2x}{2+\sin x},$$

故 $y'=(2+\sin x)^{\cos x}\left(-\sin x\ln(2+\sin x)+\dfrac{\cos^2x}{2+\sin x}\right)$。

**例 4.2.2 (多因子乘积的导数)** @187

求 $y=\dfrac{(1+x)(4-x)}{(2+x)\sqrt[3]{1+x^2}}$ 的导数。因 $y$ 可能取负值，对 $\ln|y|$ 求导，得

$$\frac{y'}{y}=\frac{1}{1+x}+\frac{1}{x-4}-\frac{1}{2+x}-\frac{2x}{3(1+x^2)}, \tag{4.2.22}$$

由此解出 $y'$。$x=-1$ 或 $4$ 处取对数需先排除，结论对该两点仍成立，可用命题 4.2.4 补足。

**命题 4.2.4 (端点处的单侧导数)** @187

设一元实函数 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $L=\lim_{x\to a^+}f'(x)$ 存在，则 $f'_+(a)=L$。

**例 4.2.3 (对数形式的链式求导)** @187

求 $y(x)=\ln(x+\sqrt{1+x^2})$ 的导数。记 $u=x+\sqrt{1+x^2}$，$v=1+x^2$，则

$$y'=\frac{u'}{u}=\frac{1}{x+\sqrt{1+x^2}}\left(1+\frac{x}{\sqrt{1+x^2}}\right)=\frac{1}{\sqrt{1+x^2}}.$$

**例 4.2.4 (化为幂函数求导)** @188

求 $y(x)=\dfrac{x}{\sqrt{1+x^2}}$ 的导数。写成 $x(1+x^2)^{-\frac12}$，由乘积公式得

$$y'=(1+x^2)^{-\frac12}+x\cdot\left(-\frac12\right)(1+x^2)^{-\frac32}\cdot2x=(1+x^2)^{-\frac32}.$$

**例 4.2.5 (参数方程确定的函数的导数)** @188

设可微函数 $y=y(x)$ 由参数方程 $x=\mathrm{e}^t+2t,\ y=\sin t-t$ 确定，则

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\mathrm{d}y/\mathrm{d}t}{\mathrm{d}x/\mathrm{d}t}=\frac{\cos t-1}{\mathrm{e}^t+2}.$$

**例 4.2.6 (隐函数在一点求导)** @188

设 $x=0$ 附近的可微函数 $y=y(x)$ 满足 $\mathrm{e}^y+y-x-\tan x-1=0$，求 $y'(0)$。$x=0$ 时 $\mathrm{e}^y+y-1=0$ 有唯一解 $y=0$，即 $y(0)=0$。两边对 $x$ 求导得 $\mathrm{e}^yy'+y'-1-\sec^2x=0$，故

$$y'(0)=\left.\frac{1+\sec^2x}{\mathrm{e}^y+1}\right|_{x=0}=1.$$

**例 4.2.7 (用导数证明不等式)** @188

证明 $x\in\left(0,\dfrac{\pi}{2}\right)$ 时 $\tan x+\sin x>2x$。令 $f(x)=\tan x+\sin x-2x$，则 $f$ 在 $\left[0,\dfrac{\pi}{2}\right)$ 上连续可导，且

$$f'(x)=\sec^2x+\cos x-2>\frac{1}{\cos x}+\cos x-2>0,\qquad \forall x\in\left(0,\frac{\pi}{2}\right),$$

故 $f$ 严格单增，$f(x)>f(0)=0$。

### 4.3 高阶导数（p191–198）

**注 (不引入高阶微分)** @191

$f$ 处处可微时 $\mathrm{d}f$ 是 $E$ 上取值于 $L(\mathbb{R}^n;\mathbb{R}^m)$ 的函数，本可再求微分而得高阶微分；但直接如此定义不便讨论，也无特别好处，故本书只引入高阶偏导数。

**定义 (高阶偏导数及其记号)** @191

偏导函数 $f_{x_k}$ 关于 $x_k$ 的偏导数记 $\frac{\partial^2 f}{\partial x_k^2}(x_0)$ 或 $f_{x_kx_k}(x_0)$；$j\neq k$ 时记 $\frac{\partial^2 f}{\partial x_k\partial x_j}(x_0)$ 或 $f_{x_kx_j}(x_0)$，称为先对 $x_k$、再对 $x_j$ 求导的二阶混合偏导。更高阶仿此，例如先对 $x_1$ 求一次、$x_2$ 求三次、$x_1$ 再求二次的六阶偏导记作

$$ \frac{\partial^6 f}{\partial x_1\partial x_2^3\partial x_1^2},\qquad f_{x_1x_2x_2x_2x_1x_1}. $$

**注 (一元函数高阶导数的记号)** @191

对 $k\geqslant0$，一元函数 $f$ 的 $k$ 阶导函数记为 $f^{(k)}$，其中 $f^{(0)}$ 即 $f$。$f^{(k)}(x)$ 也写作 $\frac{\mathrm{d}^k f}{\mathrm{d}x^k}(x)$、$\frac{\mathrm{d}^k}{\mathrm{d}x^k}f(x)$ 等；$f^{(k)}(x_0)$ 可写为 $\frac{\mathrm{d}^k f}{\mathrm{d}x^k}(x_0)$，但不宜写成 $\frac{\mathrm{d}^k f(x_0)}{\mathrm{d}x^k}$ 或 $\frac{\mathrm{d}^k}{\mathrm{d}x^k}f(x_0)$。

**例 4.3.1 (混合偏导的二次极限表示)** @191

设二元实函数 $f$ 在 $(0,0)$ 附近有定义。在相关极限存在的前提下，$f_{xy}(0,0)$ 存在当且仅当 $f_x(0,y)$ 对充分小的 $y$ 存在，且二次极限存在并等于

$$ f_{xy}(0,0)=\lim_{y\to0}\lim_{x\to0}\frac{f(x,y)-f(0,y)-f(x,0)+f(0,0)}{xy}; $$

$f_{yx}(0,0)$ 有交换 $x,y$ 的相应结论。利用二次极限不可交换次序的例子（例 3.4.3），取

$$ f(x,y)=\begin{cases}\dfrac{xy\left(x^2-y^2\right)}{x^2+y^2}, & (x,y)\neq(0,0),\\[2mm] 0, & (x,y)=(0,0),\end{cases} \tag{4.3.1} $$

则 $f_{xy}(0,0)=-1$ 而 $f_{yx}(0,0)=1$，故混合偏导一般不能交换求导次序。

**定理 4.3.1 (Peano)** @192

设二元实函数 $f$ 在 $(x_0,y_0)$ 的一个邻域内有一阶偏导数；进一步，$f_{yx}$ 存在且在 $(x_0,y_0)$ 连续，则 $f_{xy}(x_0,y_0)$ 也存在，且

$$ f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0). $$

混合偏导可交换次序的其他结果见引理 6.5.4 与定理 8.4.10。

#### Leibniz 公式 @193

**定理 (Leibniz 公式)** @193

若 $n\geqslant1$，区间 $I$ 上的实函数 $f,g$ 有 $n$ 阶导数，则

$$ (f(x)g(x))^{(n)}=\sum_{k=0}^{n}\mathrm{C}_n^k f^{(k)}(x)g^{(n-k)}(x). \tag{4.3.2} $$

#### 微分算子 D @193

**定义 (微分算子与多项式算子)** @193

对区间上的可微函数定义 $\mathrm{D}f(x)=\frac{\mathrm{d}}{\mathrm{d}x}f(x)$；若 $f$ 有 $n$ 阶导数，定义 $\mathrm{D}^n f(x)=\frac{\mathrm{d}^n}{\mathrm{d}x^n}f(x)$。对 $n$ 次多项式 $P(t)=a_0t^n+a_1t^{n-1}+\cdots+a_{n-1}t+a_n$，定义

$$ P(\mathrm{D})f(x)=a_0\mathrm{D}^n f(x)+a_1\mathrm{D}^{n-1}f(x)+\cdots+a_{n-1}\mathrm{D}f(x)+a_nf(x). \tag{4.3.3} $$

**命题 (算子与多项式乘积)** @193

若 $P_1,P_2$ 分别是 $m,n$ 次多项式，$P(t)=P_1(t)P_2(t)$，则当 $f$ 具有 $m+n$ 阶导数时，

$$ P(\mathrm{D})f(x)=P_1(\mathrm{D})\bigl(P_2(\mathrm{D})f(x)\bigr). \tag{4.3.4} $$

**注 (用算子重证 Leibniz 公式)** @193

以 $\mathrm{D}_x,\mathrm{D}_y$ 分别表示对 $x,y$ 求导，则 $(f(x)g(x))'=\left.(\mathrm{D}_x+\mathrm{D}_y)f(x)g(y)\right|_{y=x}$，从而

$$ (f(x)g(x))^{(n)}=\left.(\mathrm{D}_x+\mathrm{D}_y)^n f(x)g(y)\right|_{y=x}=\sum_{k=0}^{n}\mathrm{C}_n^k f^{(k)}(x)g^{(n-k)}(x). $$

#### $C^k$，$C^{k,\alpha}$ 函数类 @194

**定义 ($C^k$ 类与光滑函数)** @194

设 $k\geqslant0$，$\Omega\subseteq\mathbb{R}^n$ 为区域。若 $f:\Omega\to\mathbb{R}^m$ 有直到 $k$ 阶的连续偏导函数（$0$ 阶即 $f$ 本身），称 $f\in C^k(\Omega;\mathbb{R}^m)$。若 $\Omega\subseteq X\subseteq\overline{\Omega}$，$f|_{\Omega}\in C^k(\Omega;\mathbb{R}^m)$，且当 $x_0\in X\setminus\Omega$ 时 $f$ 的 $k$ 阶及以下各偏导在 $x_0$ 有极限，称 $f\in C^k(X;\mathbb{R}^m)$。若对任何 $k\geqslant1$ 都有 $f\in C^k(X;\mathbb{R}^m)$，称 $f\in C^\infty(X;\mathbb{R}^m)$，即光滑函数。

**注 ($C^k(\overline{\Omega})$ 的延拓定义)** @194

时常把 $C^k(\overline{\Omega};\mathbb{R}^m)$ 定义为：存在区域 $\widetilde{\Omega}\supset\overline{\Omega}$ 及 $\tilde{f}\in C^k(\widetilde{\Omega};\mathbb{R}^m)$，使 $f=\tilde{f}|_{\overline{\Omega}}$；当区域边界足够光滑时这与前述定义等价（参见 Fichtenholz《微积分学教程》第一卷附录）。此外常称 $f$ 光滑是指它“足够光滑”，即存在足够大的 $k$ 使 $f\in C^k$。

**定义 (Hölder 条件与 Lipschitz 条件)** @194

若存在 $\alpha\in(0,1)$ 及常数 $M$，使得

$$ |f(x)-f(y)|\leqslant M|x-y|^{\alpha},\qquad \forall x,y\in X, \tag{4.3.5} $$

则称 $f$ 在 $X$ 上满足 Hölder 条件或 Hölder 连续。当 $\alpha=1$ 时称 $f$ 满足 Lipschitz 条件或 Lipschitz 连续；对 $\alpha\in(0,1]$，(4.3.5) 也常称为 $\mathrm{Lip}$-$\alpha$ 条件。

**定义 ($C^{k,\alpha}$ 类与常用简记)** @194

若对某个 $\alpha\in(0,1)$，$f$ 的不高于 $k$ 阶的偏导数均满足 (4.3.5)，则称 $f\in C^{k,\alpha}(X;\mathbb{R}^m)$。简记 $C(X;\mathbb{R}^m)\equiv C^0(X;\mathbb{R}^m)$、$C^k(X)\equiv C^k(X;\mathbb{R})$、$C^k[a,b]\equiv C^k([a,b])$，并记 $C^{\alpha}(X;\mathbb{R}^m)\equiv C^{0,\alpha}(X;\mathbb{R}^m)$（$\alpha\in(0,1)$）。

**定义 ($C^k$ 范数)** @194

对于有界闭区域 $\overline{\Omega}$ 及 $f\in C^k(\overline{\Omega};\mathbb{R}^m)$，记

$$ \|f\|_{C^k(\overline{\Omega};\mathbb{R}^m)}=\sum_{|\beta|\leqslant k}\max_{x\in\overline{\Omega}}\left|\frac{\partial^{|\beta|}}{\partial x^{\beta}}f(x)\right|, \tag{4.3.6} $$

其中 $\beta=(\beta_1,\beta_2,\cdots,\beta_n)\in\mathbb{N}^n$ 称为多重指标。

**定义 (多重指标记号)** @195

$$ |\beta|=\sum_{k=1}^{n}\beta_k,\qquad \beta!=\prod_{k=1}^{n}\beta_k!,\qquad x^{\beta}=\prod_{k=1}^{n}x_k^{\beta_k}, $$

$$ f^{(\beta)}\equiv\frac{\partial^{|\beta|}f}{\partial x^{\beta}}=\frac{\partial^{|\beta|}f}{\partial x_1^{\beta_1}\partial x_2^{\beta_2}\cdots\partial x_n^{\beta_n}}. $$

#### 多重零点 @195

**定义 ($k$ 重零点)** @195

对 $n$ 阶实系数多项式 $P$ 及 $x_0\in\mathbb{R}$，写

$$ P(x)=a_n(x-x_0)^n+a_{n-1}(x-x_0)^{n-1}+\cdots+a_1(x-x_0)+a_0, $$

则 $x_0$ 是 $P$ 的 $k$ 重零点（$1\leqslant k\leqslant n$）当且仅当 $a_0=a_1=\cdots=a_{k-1}=0$ 且 $a_k\neq0$，等价于 $P(x_0)=P'(x_0)=\cdots=P^{(k-1)}(x_0)=0$ 而 $P^{(k)}(x_0)\neq0$。一般地，若实函数 $f$ 在 $x_0$ 附近有 $k$ 阶连续偏导数（$k\geqslant1$），其从 $0$ 阶到 $k-1$ 阶的偏导数在 $x_0$ 均为零，而 $k$ 阶偏导数在 $x_0$ 不全为零，则称 $x_0$ 为 $f$ 的 $k$ 重零点。

#### 高阶导数的计算 @195

**例 4.3.2 (有理函数的高阶导数)** @195

设 $f(x)=\dfrac{x^3+3}{x^2+x-2}$，求 $f^{(n)}(x)$。方法：先化为最简分式

$$ f(x)=x-1+\frac{4}{3(x-1)}+\frac{5}{3(x+2)}, $$

再逐项求导，得

$$ f^{(n)}(x)=\delta_n+(-1)^{n-1}\frac{4n!}{3(x-1)^{n+1}}+(-1)^{n-1}\frac{5n!}{3(x+2)^{n+1}},\qquad n\geqslant1, $$

其中 $n=1$ 时 $\delta_n=1$，其余情形 $\delta_n=0$。

**例 4.3.3 ($\frac{x}{x^2+1}$ 的高阶导数)** @195

设 $f(x)=\dfrac{x}{x^2+1}$，求 $f^{(n)}(x)$。方法一：由 $(x^2+1)f(x)=x$ 两边求 $n$ 阶导，得递推公式

$$ f^{(n)}(x)=-\frac{2nx}{x^2+1}f^{(n-1)}(x)-\frac{n(n-1)}{x^2+1}f^{(n-2)}(x),\qquad \forall n\geqslant2. $$

方法二：拆成 $\dfrac{1}{2(x-\mathrm{i})}+\dfrac{1}{2(x+\mathrm{i})}$，得

$$ f^{(n)}(x)=\frac{(-1)^{n-1}n!}{(x^2+1)^{n+1}}\sum_{k=0}^{\left[\frac{n+1}{2}\right]}\mathrm{C}_n^{2k}(-1)^k x^{n+1-2k},\qquad \forall n\geqslant1. $$

**例 4.3.4 ($\tan x$ 的高阶导数)** @196

设 $y=\tan x$，给出各阶导数的递推公式。由 $y'=\sec^2x=y^2+1$ 及 Leibniz 公式得

$$ y^{(n+1)}=\sum_{k=0}^{n}\mathrm{C}_n^k y^{(k)}y^{(n-k)},\qquad \forall n\geqslant1, $$

又可写成

$$ \frac{y^{(n+1)}}{(n+1)!}=\frac{1}{n+1}\sum_{k=0}^{n}\frac{y^{(k)}}{k!}\cdot\frac{y^{(n-k)}}{(n-k)!},\qquad \forall n\geqslant1. \tag{4.3.7} $$

### 4.4 复指数函数、正弦函数和余弦函数（p199–206）

#### 复指数函数 @199

**定义 (复指数函数)** @199

基于等式 $\mathrm{e}^x=\sum\limits_{n=0}^{\infty}\dfrac{x^n}{n!}$，对 $z\in\mathbb{C}$ 定义

$$ \mathrm{e}^z=\sum_{n=0}^{\infty}\frac{z^n}{n!}. \tag{4.4.1} $$

级数 $\sum\limits_{n=0}^{\infty}\dfrac{z^n}{n!}$ 绝对收敛，故定义是适定的。

**定义 ($\varphi$ 与 $\psi$)** @199

对 $x\in\mathbb{R}$，记

$$ \varphi(x)=\operatorname{Im}\mathrm{e}^{\mathrm{i}x}=\frac{\mathrm{e}^{\mathrm{i}x}-\mathrm{e}^{-\mathrm{i}x}}{2\mathrm{i}},\qquad \psi(x)=\operatorname{Re}\mathrm{e}^{\mathrm{i}x}=\frac{\mathrm{e}^{\mathrm{i}x}+\mathrm{e}^{-\mathrm{i}x}}{2}. \tag{4.4.2} $$

则 $\varphi$ 为实的奇函数，$\psi$ 为实的偶函数。

**命题 4.4.1 (复指数函数与 $\varphi,\psi$ 的性质)** @199

设 $z_1,z_2,\lambda\in\mathbb{C}$，$x\in\mathbb{R}$，$n\in\mathbb{Z}$，则

(i) $\mathrm{e}^{z_1+z_2}=\mathrm{e}^{z_1}\mathrm{e}^{z_2}$；(ii) $\left(\mathrm{e}^{z}\right)^n=\mathrm{e}^{nz}$；(iii) $\varphi^2(x)+\psi^2(x)=1$，即 $\left|\mathrm{e}^{\mathrm{i}x}\right|=1$；(iv) $\dfrac{\mathrm{d}}{\mathrm{d}x}\mathrm{e}^{\lambda x}=\lambda\mathrm{e}^{\lambda x}$；(v) $\varphi$ 和 $\psi$ 满足

$$ \varphi'(x)=\psi(x),\qquad \varphi(0)=0, \tag{4.4.3} $$

$$ \psi'(x)=-\varphi(x),\qquad \psi(0)=1; \tag{4.4.4} $$

(vi) 若 $P$ 是 $n$ 次多项式，$f$ 是区间 $I$ 上有 $n$ 阶导数的函数，则

$$ P(\mathrm{D})\left(\mathrm{e}^{\lambda x}f(x)\right)=\mathrm{e}^{\lambda x}P(\mathrm{D}+\lambda)f(x). \tag{4.4.5} $$

#### 正弦函数和余弦函数 @200

**注 (正弦、余弦的几种定义途径)** @200

正弦、余弦最初的几何定义难以严格化。分析上的定义有微分方程法、级数法和积分法：级数法直接把 (4.4.2) 中的 $\varphi,\psi$ 定义为 $\sin,\cos$，严格但几何意义或物理意义不明显；本节基于物理意义用微分方程法定义，并借助与级数定义法的一致性建立基本性质。

**定义 (正弦函数与余弦函数)** @201

考察作简谐振动的质点，其位移 $x(t)$ 满足 $mx''(t)=-kx(t)$（$k$ 为正常量）。特别考虑

$$ x''(t)+x(t)=0,\qquad x(0)=0,\quad x'(0)=1, \tag{4.4.6} $$

$$ x''(t)+x(t)=0,\qquad x(0)=1,\quad x'(0)=0. \tag{4.4.7} $$

称方程 (4.4.6) 的解为正弦函数，记作 $\sin$；称方程 (4.4.7) 的解为余弦函数，记作 $\cos$。

**定理 4.4.2 (解的存在唯一性与级数表示)** @201

方程 (4.4.6) 有唯一解 $x=\varphi(t)$，方程 (4.4.7) 有唯一解 $x=\psi(t)$，即

$$ \sin t=\frac{\mathrm{e}^{\mathrm{i}t}-\mathrm{e}^{-\mathrm{i}t}}{2\mathrm{i}},\qquad \forall t\in\mathbb{R}, \tag{4.4.8} $$

$$ \cos t=\frac{\mathrm{e}^{\mathrm{i}t}+\mathrm{e}^{-\mathrm{i}t}}{2},\qquad \forall t\in\mathbb{R}. \tag{4.4.9} $$

**命题 (Euler 公式与基本恒等式)** @201

由定理 4.4.2 立即得到

$$ \mathrm{e}^{\mathrm{i}t}=\cos t+\mathrm{i}\sin t,\qquad \forall t\in\mathbb{R}, \tag{4.4.10} $$

$$ \sin^2t+\cos^2t=1,\qquad \forall t\in\mathbb{R}, \tag{4.4.11} $$

$$ (\sin t)'=\cos t,\qquad (\cos t)'=-\sin t,\qquad \forall t\in\mathbb{R}, \tag{4.4.12} $$

$$ \sin(-t)=-\sin t,\qquad \cos(-t)=\cos t,\qquad \forall t\in\mathbb{R}. \tag{4.4.13} $$

**命题 (幂级数表示与和角公式)** @202

由 (4.4.8)、(4.4.9) 得幂级数表示

$$ \sin t=\sum_{n=0}^{\infty}\frac{(-1)^n}{(2n+1)!}t^{2n+1},\qquad \cos t=\sum_{n=0}^{\infty}\frac{(-1)^n}{(2n)!}t^{2n},\qquad \forall t\in\mathbb{R}; \tag{4.4.14} $$

又由

$$ (\cos\alpha+\mathrm{i}\sin\alpha)(\cos\beta+\mathrm{i}\sin\beta)=\cos(\alpha+\beta)+\mathrm{i}\sin(\alpha+\beta),\qquad \forall\alpha,\beta\in\mathbb{R} \tag{4.4.15} $$

即得和角公式

$$ \sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta,\qquad \forall\alpha,\beta\in\mathbb{R}, \tag{4.4.16} $$

$$ \cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta,\qquad \forall\alpha,\beta\in\mathbb{R}. \tag{4.4.17} $$

由此同样可建立倍角公式、和差化积与积化和差公式。

**命题 ($\pi$ 的定义)** @202

用反证法可证 $\cos$ 在 $(0,2)$ 内有零点。结合 $\cos0=1$ 与 $\cos$ 的连续性，设 $\alpha$ 为 $\cos$ 的最小正零点，则 $\sin$ 在 $[0,\alpha]$ 上严格单增且 $\sin\alpha=1$。于是 $\Psi(t)=\sin(t+\alpha)$ 满足 (4.4.7)，由解的唯一性得 $\Psi\equiv\cos$，即

$$ \sin(\alpha+t)=\cos t=\cos(-t)=\sin(\alpha-t). \tag{4.4.18} $$

由此得 $\sin$ 在 $(0,2\alpha)$ 内恒正、$\sin2\alpha=0$，即 $2\alpha$ 是 $\sin$ 的最小正零点，记之为 $\pi$。于是 $\sin\dfrac{\pi}{2}=1$，$\sin\pi=0$，且

$$ \sin(t+\pi)=-\sin t,\qquad \forall t\in\mathbb{R}. \tag{4.4.19} $$

**命题 (最小正周期)** @203

由 (4.4.19) 得

$$ \sin(t+2\pi)=-\sin(t+\pi)=\sin t,\qquad \forall t\in\mathbb{R}, \tag{4.4.20} $$

故 $\sin$ 以 $2\pi$ 为周期；$(0,2\pi)$ 内使 $\sin T=0$ 的 $T$ 只有 $\pi$，而 $\sin\dfrac{\pi}{2}=1$、$\sin\dfrac{3\pi}{2}=-1$，故 $2\pi$ 是 $\sin$ 的最小正周期。同理 $\cos$ 的最小正周期也是 $2\pi$，且

$$ \cos(\pi\pm t)=-\cos t,\qquad \forall t\in\mathbb{R}, \tag{4.4.21} $$

$$ \cos\left(\frac{\pi}{2}-t\right)=\sin t,\qquad \forall t\in\mathbb{R}. \tag{4.4.22} $$

**命题 (重要极限与割圆不等式)** @203

由 $(\sin t)'=\cos t$ 可得

$$ \lim_{t\to0}\frac{\sin t}{t}=1, $$

进一步可证

$$ \sin t<t<4\sin\frac{t}{2}-\sin t,\qquad \forall t\in\left(0,\frac{\pi}{2}\right). \tag{4.4.23} $$

对正整数 $n\geqslant1$，取 $t=\dfrac{\pi}{3\cdot2^n}$，即得刘徽在割圆术中所用的不等式

$$ 3\cdot2^n\sin\frac{\pi}{3\cdot2^n}<\pi<3\cdot2^{n+2}\sin\frac{\pi}{3\cdot2^{n+1}}-3\cdot2^n\sin\frac{\pi}{3\cdot2^n}. \tag{4.4.24} $$

**注 ($\pi$ 的数值计算)** @203

由 $\sin\dfrac{\pi}{6}=\cos\dfrac{\pi}{3}=1-2\sin^2\dfrac{\pi}{6}$ 得 $\sin\dfrac{\pi}{6}=\dfrac{1}{2}$；反复利用

$$ \sin^2\frac{t}{2}=\frac{1-\sqrt{1-\sin^2t}}{2},\qquad \forall t\in\left(0,\frac{\pi}{2}\right) $$

可算出 $\sin\dfrac{\pi}{3\cdot2^n}$。刘徽取 $n=6$ 得 $\pi\approx192\sin\dfrac{\pi}{192}\approx3.14$，取 $n=10$ 得 $\pi\approx3072\sin\dfrac{\pi}{3072}\approx3.1416$；在 (4.4.24) 中取 $n=12$ 即得祖冲之、祖暅父子的

$$ 3.1415926<\pi<3.1415927. $$

**注 (复指数函数的作用与逻辑次序)** @204

本节用级数定义 $\mathrm{e}^z$，主要作用在于说明方程 (4.4.6) 与 (4.4.7) 解的存在性。令 $y(t)=x'(t)$，两方程化为常系数线性方程组

$$ \frac{\mathrm{d}}{\mathrm{d}t}\begin{pmatrix}x(t)\\ y(t)\end{pmatrix}=\begin{pmatrix}0&1\\-1&0\end{pmatrix}\begin{pmatrix}x(t)\\ y(t)\end{pmatrix},\qquad \begin{pmatrix}x(0)\\ y(0)\end{pmatrix}=\begin{pmatrix}x_0\\ y_0\end{pmatrix}, \tag{4.4.25} $$

其解的存在性可由第 7 章第 3 节、第 9 章第 5 节的结果导出。等式 (4.4.12)、(4.4.13)、(4.4.15)—(4.4.17) 都可由 (4.4.25) 解的唯一性得到，(4.4.14) 可由 Taylor 展开得到；换言之，用微分方程定义 $\sin,\cos$ 时不必预先使用 (4.4.1) 与 (4.4.2)。

**例 4.4.1 (求第 100 阶导数)** @204

求 $\left(x^2\mathrm{e}^x\cos\sqrt{3}x\right)^{(100)}$。方法：写成 $\operatorname{Re}\left(x^2\mathrm{e}^{(1+\mathrm{i}\sqrt{3})x}\right)$，用 (4.4.5) 展开 $\left(\mathrm{D}+1+\mathrm{i}\sqrt{3}\right)^{100}x^2$（仅三项非零），再取实部，得

$$ 2^{100}\mathrm{e}^x\left(-x^2\cos\left(\sqrt{3}x+\frac{\pi}{3}\right)-100x\cos\sqrt{3}x+2475\cos\left(\sqrt{3}x+\frac{2\pi}{3}\right)\right). $$

## 第5章 不定积分

### 5.1 不定积分（p209–213）

**引理 5.1.1 (微分恒为零蕴含常值)** @209

设 $\Omega$ 为 $\mathbb{R}^n$ 中的区域，$f:\Omega\to\mathbb{R}^m$ 在 $\Omega$ 中可微且微分恒为 $0$，则 $f$ 在 $\Omega$ 中恒为常量。这是把原函数的全体写成 $f+C$ 的依据。

**定义 5.1.1 (原函数与不定积分)** @209

设 $\Omega$ 为 $\mathbb{R}^n$ 中的区域，$P\equiv(P_1,P_2,\cdots,P_n):\Omega\to\mathbb{R}^{m\times n}$。若存在 $\Omega$ 上的可微函数 $f:\Omega\to\mathbb{R}^m$ 使

$$\mathrm{d}f(x)=P(x)\mathrm{d}x=\sum_{k=1}^{n}P_k(x)\mathrm{d}x_k, \tag{5.1.1}$$

则称 $f$ 为一阶微分形式 $P(x)\mathrm{d}x$ 的原函数，称 $f+C$ 为它的不定积分（$C\in\mathbb{R}^m$ 为任意常向量），记作

$$\int P(x)\mathrm{d}x=f(x)+C. \tag{5.1.2}$$

$P$ 称为被积函数，$x$ 称为积分变量；通常“不定积分”一词只在一元情形使用。

**注 5.1.1 (区域与定义域)** @209

时常需要考虑定义域比区域更一般的情形，例如在闭区域上考虑不定积分。可微函数必连续，函数在区域边界上的值由其内部的值确定，故不妨只考察区域内的原函数。

**注 (并非都有原函数)** @210

并非所有一阶微分形式都有原函数。一维情形下，$(-1,1)$ 内的微分形式 $\operatorname{sgn}(x)\mathrm{d}x$ 就没有原函数。大学阶段追求概念与方法的普遍性，但不应在普遍性上走过头。

**定理 5.1.2 (原函数存在的必要条件)** @210

设 $\Omega$ 为 $\mathbb{R}^n$ 中的区域，$P_k:\Omega\to\mathbb{R}^m\ (1\leqslant k\leqslant n)$ 连续可微。若 $\sum_{k=1}^{n}P_k(x)\mathrm{d}x_k$ 在 $\Omega$ 中有原函数，则对任何 $k,j\in\{1,2,\cdots,n\}$，

$$\frac{\partial P_k(x)}{\partial x_j}=\frac{\partial P_j(x)}{\partial x_k},\qquad \forall x\in\Omega. \tag{5.1.3}$$

**注 (恰当方程)** @210

通常称 (5.1.3) 式为恰当方程；在局部范围内，它也是原函数存在的充分条件。

**定理 5.1.3 (局部充分条件)** @210

设 $n\geqslant 2$，$\delta>0$，$B_\delta(x_0)$ 为 $\mathbb{R}^n$ 中的球。若 $P_k:B_\delta(x_0)\to\mathbb{R}^m\ (1\leqslant k\leqslant n)$ 连续可微且在 $B_\delta(x_0)$ 中满足 (5.1.3)，则 $\sum_{k=1}^{n}P_k(x)\mathrm{d}x_k$ 在 $B_\delta(x_0)$ 中有原函数。（证明有待引入曲线积分；区域含“洞”时，把相交区域上的原函数拼接起来并不总可行。）

**定理 5.1.4 (连续函数有原函数)** @210

设 $I$ 为 $\mathbb{R}$ 中的区间，$f:I\to\mathbb{R}^m$ 连续，则 $f$ 有原函数。（证明有待引入定积分；在证明之前本书已在一些地方先使用它。$n=1$ 时通常简称 $f(x)\mathrm{d}x$ 有原函数为 $f$ 有原函数。）

**注 (基本积分表)** @210

由求导公式得一元实函数的不定积分公式：

$$\int \mathrm{d}x=x+C,\qquad \int x^{\alpha}\mathrm{d}x=\frac{1}{\alpha+1}x^{\alpha+1}+C\ (\alpha\neq-1),$$

$$\int \mathrm{e}^{\alpha x}\mathrm{d}x=\frac{1}{\alpha}\mathrm{e}^{\alpha x}+C\ (\alpha\neq0),\qquad \int\frac{\mathrm{d}x}{x}=\ln|x|+C,$$

$$\int\sin x\,\mathrm{d}x=-\cos x+C,\qquad \int\cos x\,\mathrm{d}x=\sin x+C.$$

**注 (基本积分表（续）)** @211

$$\int\sec^2x\,\mathrm{d}x=\tan x+C,\qquad \int\csc^2x\,\mathrm{d}x=-\cot x+C,$$

$$\int\frac{\mathrm{d}x}{1+x^2}=\arctan x+C,\qquad \int\frac{\mathrm{d}x}{\sqrt{1-x^2}}=\arcsin x+C,$$

$$\int\frac{\mathrm{d}x}{\sqrt{x^2+1}}=\ln\left(x+\sqrt{x^2+1}\right)+C,\qquad \int\frac{\mathrm{d}x}{\sqrt{x^2-1}}=\ln\left(x+\sqrt{x^2-1}\right)+C.$$

**注 (积分表的适用域)** @211

读者需注意以上公式中函数的定义域：其中一些公式对应不同的区间，实际上意味着不同的公式。有趣的是，第 2、3 个公式中的参数 $\alpha$ 均可取复值。

**注 (不定积分的线性性质)** @211

当 $f,g$ 均有原函数、$\alpha,\beta$ 为常数时，

$$\int(\alpha f(x)+\beta g(x))\mathrm{d}x=\alpha\int f(x)\mathrm{d}x+\beta\int g(x)\mathrm{d}x. \tag{5.1.4}$$

$\alpha,\beta$ 不全为零时不会有理解上的问题；习惯上允许 $C$ 在不同地方表示不同的常数；$\alpha=\beta=0$ 时不把右端视为零，而视其为一个任意常数。

**例 5.1.1 (全微分求原函数)** @211

计算

$$\int\left(3x^2y^2+1-\frac{2x}{x^2+2y^2+1}\right)\mathrm{d}x+\left(2x^3y+y-\frac{4y}{x^2+2y^2+1}\right)\mathrm{d}y.$$

方法：先对 $x$ 积分得 $f=x^3y^2-\ln(x^2+2y^2+1)+x+C(y)$，再由 $\dfrac{\partial f}{\partial y}$ 比较得 $C'(y)=y$。结论：原函数为 $x^3y^2-\ln(x^2+2y^2+1)+x+\dfrac{1}{2}y^2+C$。

**例 5.1.2 (分段函数的原函数)** @212

设

$$f(x)=\begin{cases}x^2, & x\leqslant-1,\\[2pt] x+2, & -1<x<1,\\[2pt] \dfrac{2}{x}+1, & x\geqslant1,\end{cases}$$

求 $\int f(x)\mathrm{d}x$。方法：分段求原函数，再用原函数在 $x=\pm1$ 处的连续性定常数，得 $C_1=-\dfrac{7}{6}+C_2$，$C_3=\dfrac{3}{2}+C_2$。结论：

$$G(x)=\begin{cases}\dfrac{x^3}{3}-\dfrac{7}{6}, & x\leqslant-1,\\[4pt] \dfrac{x^2}{2}+2x, & -1<x<1,\\[4pt] 2\ln x+x+\dfrac{3}{2}, & x\geqslant1,\end{cases}\qquad \int f(x)\mathrm{d}x=G(x)+C.$$

### 5.2 变量代换法（p214–219）

**定理 (第一类变量代换)** @214

若在区间 $I$ 上

$$\int f(u)\mathrm{d}u=F(u)+C, \tag{5.2.1}$$

而 $u=u(x)$ 在 $J$ 上可导且 $u(J)\subseteq I$，则

$$\int f(u(x))u'(x)\mathrm{d}x=F(u(x))+C. \tag{5.2.2}$$

此类代换又称凑微分法，主要用于对已知不定积分公式作简单变形。

**例 5.2.1 (凑微分)** @214

计算 $\int 2x(x^2+1)^2\mathrm{d}x$。方法：记 $u(x)=x^2+1$，化为 $\int u^2\mathrm{d}u$。结论：$\dfrac{1}{3}(x^2+1)^3+C$。

**例 5.2.2 (降幂后凑微分)** @214

计算 $\int\sin^2x\,\mathrm{d}x$。方法：常用 $\sin^2x=\dfrac{1-\cos 2x}{2}$，不引入中间变量而直接写

$$\int\sin^2x\,\mathrm{d}x=\frac{x}{2}-\int\frac{\cos 2x}{4}\mathrm{d}(2x).$$

结论：$\dfrac{x}{2}-\dfrac{\sin 2x}{4}+C$。

**例 5.2.3 (化为余弦的微分)** @214

计算 $\int\sec x\tan x\,\mathrm{d}x$。方法：写成 $\int\dfrac{\sin x}{\cos^2x}\mathrm{d}x=-\int\dfrac{\mathrm{d}\cos x}{\cos^2x}$。结论：$\sec x+C$。

**例 5.2.4 (正割与余割的积分)** @214

计算 $\int\sec x\,\mathrm{d}x$ 及 $\int\csc x\,\mathrm{d}x$。对 $\csc x$ 用半角变形 $\csc x=\dfrac{1}{2\sin\frac{x}{2}\cos\frac{x}{2}}$，把分子写作 $\sin^2\frac{x}{2}+\cos^2\frac{x}{2}$，得

$$\int\csc x\,\mathrm{d}x=\ln\left|\tan\frac{x}{2}\right|+C=\frac{1}{2}\ln\frac{1-\cos x}{1+\cos x}+C;$$

再用 $\sec x=\csc\left(x+\dfrac{\pi}{2}\right)$ 得 $\int\sec x\,\mathrm{d}x=\ln|\sec x+\tan x|+C$。可见不定积分的表达式可以很不一样。

**定理 (第二类变量代换)** @215

设 $f$ 是区间 $I$ 上的实函数，可微函数 $x(t)$ 是区间 $J$ 到 $I$ 的双射且 $x'(t)\neq0$，其反函数为 $t=t(x)$。若在 $J$ 上

$$\int f(x(t))x'(t)\mathrm{d}t=G(t)+C, \tag{5.2.3}$$

则在 $I$ 上

$$\int f(x)\mathrm{d}x=G(t(x))+C. \tag{5.2.4}$$

**注 (两类代换的关系)** @215

上述过程可写成

$$\int f(x)\mathrm{d}x=\int f(x(t))x'(t)\mathrm{d}t=G(t)+C=G(t(x))+C. \tag{5.2.5}$$

把 $t$ 看作 $t(x)$ 时 $x'(t)t'(x)=1$，故也可写成 $\int f(x(t))x'(t)t'(x)\mathrm{d}x=\int f(x(t))x'(t)\mathrm{d}t$；即理论上第二类变量代换是第一类变量代换的特例。

**例 5.2.5 (三角代换)** @216

设 $a>0$，计算 $\int\sqrt{a^2-x^2}\,\mathrm{d}x$。方法：令 $x=a\sin t$，$t\in\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$。结论：

$$\int\sqrt{a^2-x^2}\,\mathrm{d}x=\frac{x\sqrt{a^2-x^2}}{2}+\frac{a^2}{2}\arcsin\frac{x}{a}+C. \tag{5.2.6}$$

**注 5.2.1 (变换在端点处导数零)** @216

$x=a\sin t$ 把 $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ 双射到 $[-a,a]$，连续可微，但在 $t=\pm\frac{\pi}{2}$ 处导数为零，不符合第二类代换的条件。这不影响结果：判据是右端确为 $[-a,a]$ 上可微、微分为 $\sqrt{a^2-x^2}\mathrm{d}x$ 的函数。计算不定积分（及解常微分方程）时，只要最终找到正确的解，可放松过程的严密性而代之以“形式推导”；理论上亦可证明仅个别点导数为零时变换仍有效。

**例 5.2.6 (根号下 x²+a² 的积分)** @216

设 $a>0$，计算 $\int\sqrt{x^2+a^2}\,\mathrm{d}x$。方法一：令 $x=a\tan t$，$|t|<\dfrac{\pi}{2}$，再令 $u=\sin t$ 作部分分式分解；方法二：令 $x=a\operatorname{sh}t$。结论：

$$\int\sqrt{x^2+a^2}\,\mathrm{d}x=\frac{x\sqrt{x^2+a^2}}{2}+\frac{a^2}{2}\ln\left(x+\sqrt{x^2+a^2}\right)+C.$$

**例 5.2.7 (根号下 x²−a² 的积分)** @217

设 $a>0$，计算 $\int\sqrt{x^2-a^2}\,\mathrm{d}x$。方法：令 $x=a\sec t$，$0\leqslant t<\dfrac{\pi}{2}$（或令 $x=a\operatorname{ch}t$，$t\geqslant0$），再令 $u=\sin t$。结论：

$$\int\sqrt{x^2-a^2}\,\mathrm{d}x=\frac{x\sqrt{x^2-a^2}}{2}-\frac{a^2}{2}\ln\left(x+\sqrt{x^2-a^2}\right)+C.$$

推导在 $x\geqslant a$ 上进行，但求导验证表明它在 $x\leqslant-a$ 上同样成立。

**例 5.2.8 (倒代换)** @218

计算 $\int\dfrac{\mathrm{d}x}{(x^2+1)^{\frac{3}{2}}}$。方法：除 $x=\tan t$、$x=\operatorname{sh}t$ 外，可用倒代换 $x=\dfrac{1}{t}\ (t>0)$。结论：

$$\int\frac{\mathrm{d}x}{(x^2+1)^{\frac{3}{2}}}=\frac{x}{\sqrt{x^2+1}}+C.$$

结果虽在 $x>0$ 下推出，事实上在 $\mathbb{R}$ 上整体成立。

**注 (万能代换)** @218

万能代换 $t=\tan\dfrac{x}{2}$ 把三角有理式的不定积分化为有理函数的积分：

$$\cos x=\frac{1-t^2}{1+t^2},\qquad \sin x=\frac{2t}{1+t^2},\qquad \mathrm{d}x=\frac{2\,\mathrm{d}t}{1+t^2}.$$

**例 5.2.9 (用万能代换)** @218

计算 $\int\dfrac{\mathrm{d}x}{2+\cos x+\sin x}$。方法：令 $t=\tan\dfrac{x}{2}$，被积表达式化为 $\dfrac{2\,\mathrm{d}t}{t^2+2t+3}$，配方后积分。结论：

$$\int\frac{\mathrm{d}x}{2+\cos x+\sin x}=\sqrt{2}\arctan\frac{\tan\frac{x}{2}+1}{\sqrt{2}}+C.$$

（原书问：此结果在 $\mathbb{R}$ 上整体成立，还是仅在局部范围内成立？）

### 5.3 分部积分法（p220–223）

**定理 (分部积分公式)** @220

设区间 $I$ 上的实函数 $F,G$ 可导，且 $F(x)G'(x)$ 有原函数，则

$$\int F'(x)G(x)\mathrm{d}x=F(x)G(x)-\int F(x)G'(x)\mathrm{d}x. \tag{5.3.1}$$

也可写成

$$\int f(x)g(x)\mathrm{d}x=f(x)G(x)-\int f'(x)G(x)\mathrm{d}x, \tag{5.3.2}$$

其中 $G$ 是 $g$ 的一个原函数。使用时在乘积的两个因子中选一个求导、另一个求积分；一般说来，哪一个看上去更烦琐，就对它求导。

**例 5.3.1 (对数因子)** @220

计算 $\int x^2\ln x\,\mathrm{d}x$。方法：对 $\ln x$ 求导，$x^2$ 求积分。结论：$\dfrac{1}{3}x^3\ln x-\dfrac{1}{9}x^3+C$。

**例 5.3.2 (多项式乘三角函数)** @220

计算 $\int x\sin x\,\mathrm{d}x$。方法：对 $x$ 求导。结论：$-x\cos x+\sin x+C$。

**例 5.3.3 (两次分部积分)** @220

计算 $\int x^2\mathrm{e}^{2x}\mathrm{d}x$。方法：两次分部积分，依次对 $x^2$、$x$ 求导。结论：$\dfrac{1}{2}x^2\mathrm{e}^{2x}-\dfrac{1}{2}x\mathrm{e}^{2x}+\dfrac{1}{4}\mathrm{e}^{2x}+C$。

**例 5.3.4 (出现正切因子)** @221

计算 $\int\dfrac{x}{\cos^2x}\mathrm{d}x$。方法：对 $x$ 求导，$\sec^2x$ 求积分。结论：$x\tan x+\ln|\cos x|+C$。

**例 5.3.5 (循环分部积分)** @221

计算 $\int\mathrm{e}^{x}\sin 2x\,\mathrm{d}x$。方法：两次分部积分（两次都对指数函数、或两次都对三角函数求导），右端重新出现原积分 $I$，解方程得

$$I=\frac{\mathrm{e}^{x}\sin 2x-2\mathrm{e}^{x}\cos 2x}{5}+C.$$

亦可由 Euler 公式取虚部：$\int\mathrm{e}^{x}\sin 2x\,\mathrm{d}x=\operatorname{Im}\int\mathrm{e}^{(1+2\mathrm{i})x}\mathrm{d}x$，同一方法可算 $\int x^{n}\mathrm{e}^{ax}\sin bx\,\mathrm{d}x$ 与 $\int x^{n}\mathrm{e}^{ax}\cos bx\,\mathrm{d}x$。

**例 5.3.6 (递推公式)** @221

设 $m,n\geqslant0$，对 $I_{m,n}=\int\dfrac{\sin^{n}x}{\cos^{m}x}\mathrm{d}x$ 建立递推公式。方法：分部积分时对 $\dfrac{1}{\cos^{m+1}x}$ 求导，得

$$I_{m+2,n+2}=\frac{1}{m+1}\frac{\sin^{n+1}x}{\cos^{m+1}x}-\frac{n+1}{m+1}I_{m,n}, \tag{5.3.3}$$

$$I_{m+2,n}=I_{m+2,n+2}+I_{m,n}=\frac{1}{m+1}\frac{\sin^{n+1}x}{\cos^{m+1}x}+\frac{m-n}{m+1}I_{m,n}, \tag{5.3.4}$$

（书上此式 $I_{m,n}$ 项印为负号，与 (5.3.3) 及下文 (5.3.5) 的推导不符，应为正号。）而当 $n+2\neq m$ 时

$$I_{m,n+2}=\frac{n+1}{n+2-m}I_{m,n}-\frac{1}{n+2-m}\frac{\sin^{n+1}x}{\cos^{m-1}x}. \tag{5.3.5}$$

**注 (递推公式的用法)** @222

利用 (5.3.3)—(5.3.5) 可把 $I_{m,n}$ 转化为求 $1$、$\sin x$、$\sec x$ 的积分，进而算出 $I_{m,n}$；但对具体的 $m,n$，此法不一定最简便。

**例 5.3.7 (有理式的递推)** @222

设 $a>0$，$n\geqslant1$，对 $I_n=\int\dfrac{\mathrm{d}x}{(a^2+x^2)^{n}}$ 建立递推公式。方法：分部积分时对 $x$ 求导，并拆出 $I_n$。结论：

$$I_{n+1}=\frac{2n-1}{2na^2}I_n+\frac{1}{2na^2}\frac{x}{(a^2+x^2)^{n}}. \tag{5.3.6}$$

### 5.4 有理函数不定积分（p224–229）

**定义 (有理函数)** @224

两个多项式的商称为有理函数。若有理函数是以下三类函数的和（$m,n\geqslant 1$，$b^2-4c<0$）：

$$ax^{k},\qquad \frac{A}{(x-x_1)^{m}},\qquad \frac{Bx+C}{(x^{2}+bx+c)^{n}}, \tag{5.4.1}$$

则它的不定积分就可以计算出来。

**注 (实系数多项式的因式分解)** @224

由代数基本定理，$n$ 次多项式恰有 $n$ 个复零点（含重数）。实系数多项式 $Q$ 若有虚根 $\alpha+\beta\mathrm{i}$（$\beta\neq0$），则 $\alpha-\beta\mathrm{i}$ 亦然，从而含因式 $x^{2}-2\alpha x+\alpha^{2}+\beta^{2}$；故实系数多项式可分解为一些实系数一次与二次多项式之积。

**定义 (最简分式)** @224

若已知 $\dfrac{P(x)}{Q(x)}$ 分母 $Q$ 的全部零点，则可将其化为

$$\frac{P(x)}{Q(x)}=\sum_{k=0}^{n_0}a_kx^{k}+\sum_{j=1}^{n_1}\sum_{k=1}^{m_j}\frac{A_{j,k}}{(x-x_j)^{k}}+\sum_{j=1}^{n_2}\sum_{k=1}^{l_j}\frac{B_{j,k}x+C_{j,k}}{(x^{2}+b_jx+c_j)^{k}},$$

其中 $b_j^{2}-4c_j<0\ (1\leqslant j\leqslant n_2)$，此式称为 $\dfrac{P(x)}{Q(x)}$ 的最简分式。

**定理 5.4.1 (最简分式的存在性)** @224

设 $P$ 为实系数多项式，$Q_1$ 为实系数非零多项式，$m\geqslant1$。

(i) 若 $x_1\in\mathbb{R}$，$Q_1(x_1)\neq0$，则存在实数 $A_1,A_2,\cdots,A_m$ 与实系数多项式 $P_1$，使

$$\frac{P(x)}{(x-x_1)^{m}Q_1(x)}=\sum_{k=1}^{m}\frac{A_k}{(x-x_1)^{k}}+\frac{P_1(x)}{Q_1(x)}. \tag{5.4.2}$$

(ii) 若 $b,c\in\mathbb{R}$ 满足 $b^{2}-4c<0$，且 $(x^{2}+bx+c)\nmid Q_1(x)$，则存在实数 $B_1,\cdots,B_m$、$C_1,\cdots,C_m$ 与实系数多项式 $P_1$，使

$$\frac{P(x)}{(x^{2}+bx+c)^{m}Q_1(x)}=\sum_{k=1}^{m}\frac{B_kx+C_k}{(x^{2}+bx+c)^{k}}+\frac{P_1(x)}{Q_1(x)}. \tag{5.4.3}$$

**注 (计算的关键在于最简分式)** @225

求得分母的根后，计算有理函数不定积分的关键就在于得到最简分式；书中例题只处理较常规的情形，一般情形可参看文献。

**例 5.4.1 (互异线性因子)** @225

计算 $\displaystyle\int\frac{x^{2}+x+2}{(x-1)(x+1)(x+2)}\,\mathrm{d}x$。方法：按 (5.4.2) 拆为三项，系数用 $A=\lim\limits_{x\to x_j}(x-x_j)\dfrac{P(x)}{Q(x)}$ 求得 $A=\dfrac23,\ B=-1,\ C=\dfrac43$。结论：

$$\frac23\ln|x-1|-\ln|x+1|+\frac43\ln|x+2|+C.$$

**例 5.4.2 (分子分母同阶)** @225

计算 $\displaystyle\int\frac{x^{3}+5x}{(x-1)(x^{2}+1)}\,\mathrm{d}x$。方法：先作多项式除法，$D=\lim\limits_{x\to\infty}\dfrac{P(x)}{Q(x)}=1$；再以 $x=1$ 定 $A=3$，以虚根 $x=\mathrm{i}$ 由 $B\mathrm{i}+C=-2\mathrm{i}+2$ 定 $B=-2,\ C=2$。结论：

$$x+3\ln|x-1|-\ln(x^{2}+1)+2\arctan x+C.$$

**例 5.4.3 (不可约二次因子)** @226

计算 $\displaystyle\int\frac{3x+2}{(x+2)(x^{2}+x+4)}\,\mathrm{d}x$。方法：$A=\dfrac{3x+2}{x^{2}+x+4}\Big|_{x=-2}=-\dfrac23$，再作恒等变形凑出分母的导数 $\dfrac{2x+1}{3(x^{2}+x+4)}$。结论：

$$\frac13\ln(x^{2}+x+4)+\frac{4}{\sqrt{15}}\arctan\frac{2x+1}{\sqrt{15}}-\frac23\ln|x+2|+C.$$

**例 5.4.4 (次数较高、需待定多个系数)** @226

计算 $\displaystyle\int\frac{x^{6}+x^{5}+3x+2}{(x+1)(x^{2}+2x+2)(x^{2}-x+1)}\,\mathrm{d}x$。方法：分母 5 次、分子 6 次，设 $Ax+B$ 加三个真分式；$A=\lim\limits_{x\to\infty}\dfrac{xP(x)}{Q(x)}=1$，$B$ 由 $x\to\infty$ 的极限定出，$C$ 代入 $x=-1$，$D,E$ 与 $F,G$ 分别在 $x^{2}+2x+2=0$、$x^{2}-x+1=0$ 时算出（此时 $x$ 为虚数，实部虚部分离）。结论：

$$\frac{x^{2}}{2}-x-\frac13\ln|x+1|+\frac{15}{26}\ln(x^{2}+2x+2)+\frac{23}{13}\arctan(x+1)-\frac{16}{39}\ln(x^{2}-x+1)+\frac{4\sqrt3}{13}\arctan\frac{2x-1}{\sqrt3}+C.$$

**例 5.4.5 (不必用标准方法)** @228

计算 $\displaystyle\int\frac{\mathrm{d}x}{x^{4}+1}$。方法：不拆最简分式，而写 $x^{-2}\Big/\Big(x^{2}+x^{-2}\Big)$，把分子拆成 $(x-x^{-1})'$ 与 $(x+x^{-1})'$ 的组合，化为 $\dfrac{\mathrm{d}u}{u^{2}\pm2}$。结论：

$$\frac{1}{2\sqrt2}\arctan\frac{x-x^{-1}}{\sqrt2}+\frac{1}{4\sqrt2}\ln\frac{x+x^{-1}+\sqrt2}{x+x^{-1}-\sqrt2}+C.$$

**例 5.4.6 (三角有理式宜变通)** @228

计算 $\displaystyle\int\frac{\cos 4x}{\cos 2x+3\sin^{2}x}\,\mathrm{d}x$。方法：万能变换 $t=\tan\dfrac x2$ 可用但繁琐，宜先降幂：$\cos2x+3\sin^{2}x=\dfrac{3-\cos2x}{2}$，拆出 $\cos2x$ 项与 $\dfrac{1}{3-\cos2x}$，后者令 $t=\tan x$。结论：

$$-2\sin 2x-12x+\frac{17}{\sqrt2}\arctan(\sqrt2\tan x)+C.$$

（书上题面分母印为 $\cos 2x+\sin^{2}x$，与解答所用 $\cos 2x+3\sin^{2}x$ 不一致，此处从解答。）

### 5.5 求解简单的常微分方程（p230–236）

**注 (微分方程、偏微分方程与常微分方程)** @230

粗略地说，微分方程是含有未知函数导数或微分的方程。自变量为高维情形、即含偏导数的称为偏微分方程；自变量为一维情形的称为常微分方程。本节只作描述性的讨论，不作严格定义。

**定义 (一阶方程（组）、解、特解与通解)** @230

关于 $\boldsymbol{y}:I\to\mathbb{R}^{n}$ 的一阶方程（组）须能由 $x$ 与 $\boldsymbol{y}(x)$ 确定 $\boldsymbol{y}'(x)$，通常写成

$$\boldsymbol{y}'(x)=\boldsymbol{f}(x,\boldsymbol{y}(x))\quad\text{或}\quad \mathrm{d}\boldsymbol{y}=\boldsymbol{f}(x,\boldsymbol{y}(x))\mathrm{d}x.$$

若 $\boldsymbol{y}=\boldsymbol{\varphi}(x)\ (x\in I)$ 满足 $\boldsymbol{\varphi}'(x)=\boldsymbol{f}(x,\boldsymbol{\varphi}(x))$，称其为（特）解；含独立常量的解称为通解。

**注 ($\boldsymbol{f}$ 与 $\boldsymbol{y}$ 无关时)** @230

此时求解方程（组）就是求不定积分 $\displaystyle\int f(x)\,\mathrm{d}x$。若 $F$ 是 $f$ 的一个原函数，则 $\boldsymbol{y}=F(x)+\boldsymbol{C}$ 就是全部解，其中 $\boldsymbol{C}\in\mathbb{R}^{n}$ 为任意常向量。

#### 分离变量法 @230

**构造 (分离变量法)** @230

对 $y'=f(x)g(y)$，当 $g(y)\neq0$ 时 $\dfrac{1}{g(y)}\mathrm{d}y=f(x)\mathrm{d}x$，两边积分得

$$\int\frac{1}{g(y)}\,\mathrm{d}y=\int f(x)\,\mathrm{d}x, \tag{5.5.1}$$

实际计算时常写成（右端的不定积分只取某一个原函数）

$$\int\frac{1}{g(y)}\,\mathrm{d}y=\int f(x)\,\mathrm{d}x+C. \tag{5.5.2}$$

**例 5.5.1 (分离变量与最大存在区间)** @231

求 $y'=x(1+y^{2})$ 的通解。方法：分离变量后积分得 $\arctan y=\dfrac{x^{2}+C}{2}$。结论：$y=\tan\dfrac{x^{2}+C}{2}$；由 $y(x_0)=y_0$ 定出 $C=2\arctan y_0-x_0^{2}$，得特解 $y=\tan\left(\dfrac{x^{2}-x_0^{2}}{2}+\arctan y_0\right)$。

**定义 (定解条件与初值问题)** @231

用来确定特解的条件称为定解条件；寻找微分方程满足初值条件的解的问题称为初值问题。

**注 (最大存在区间)** @231

记 $\ell=-\pi+x_0^{2}-2\arctan y_0$，$L=\pi+x_0^{2}-2\arctan y_0$，则含 $x_0$ 的区间中使方程处处有解的最大者为 $(\alpha,\beta)$：

$$(\alpha,\beta)=\begin{cases}(-\sqrt{L},\sqrt{L}), & \ell<0,\\ (\sqrt{\ell},\sqrt{L}), & \ell\geqslant0,\ x_0>0,\\ (-\sqrt{L},-\sqrt{\ell}), & \ell\geqslant0,\ x_0<0,\end{cases} \tag{5.5.3}$$

称为解的最大存在区间，它依赖初值 $(x_0,y_0)$，且 $\alpha,\beta$ 关于 $(x_0,y_0)$ 并不连续。

**注 (为何要求自变量取值范围是区间)** @231

在与 $(\alpha,\beta)$ 不相交的区间 $(a,b)$ 内亦可找到解，但就初值问题而言，$(a,b)$ 内未知函数的值与初值 $(x_0,y_0)$ 没有联系；这就是定义方程的解时要求自变量取值于一个区间的原因。

**例 5.5.2 (一阶线性齐次方程)** @231

解 $y'=f(x)y$，$f$ 在所论区间有原函数（“线性齐次”是对未知函数 $y$ 而言）。方法：$y\neq0$ 时分离变量得 $\ln|y|=\int f(x)\mathrm{d}x+C$。结论：通解

$$y=C\mathrm{e}^{\int f(x)\,\mathrm{d}x},$$

其中 $C=0$ 给出特解 $y\equiv0$。若某点 $y_0\neq0$，则由连续性知解在 $x_0$ 的邻域内保号，从而被 $(x_0,y_0)$ 唯一确定；故此式已给出全部解。

**例 5.5.3 (解可以不唯一)** @232

解 $y'=y^{\frac23}$。方法：$y\neq0$ 时分离变量得 $3y^{\frac13}=x+C$。结论：$y=\left(\dfrac{x+C}{3}\right)^{3}$ 是整个 $\mathbb{R}$ 上的通解，而 $y\equiv0$ 是不含于其中的特解；此外 $y(0)=0$ 还有把 $\dfrac{x^{3}}{27}$（$x\geqslant0$）与 $0$（$x<0$）拼接的解，故初值问题未必唯一（图 5.2）。

#### 一阶线性非齐次方程与常数变易法 @233

**例 5.5.4 (常数变易法)** @233

解一阶线性非齐次方程

$$y'(x)=f(x)y(x)+g(x), \tag{5.5.4}$$

其中 $f,g$ 使涉及的不定积分都存在。方法：齐次方程通解为 $y=C\mathrm{e}^{\int f\mathrm{d}x}$，令 $y=C(x)\mathrm{e}^{\int f\mathrm{d}x}$ 代入，得 $C'(x)\mathrm{e}^{\int f\mathrm{d}x}=g(x)$，故通解

$$y=\mathrm{e}^{\int f(x)\mathrm{d}x}\left(\int \mathrm{e}^{-\int f(x)\mathrm{d}x}g(x)\,\mathrm{d}x+C\right), \tag{5.5.5}$$

称为常数变易公式。

**注 (常数变易公式中积分的含义)** @233

(5.5.5) 中两次出现的 $\displaystyle\int f(x)\,\mathrm{d}x$ 都表示 $f(x)$ 的同一个原函数，不能各自任意选取。

#### 积分因子法 @233

**注 (全微分方程与积分因子)** @233

若一阶微分形式 $P(x,y)\mathrm{d}x+Q(x,y)\mathrm{d}y$ 有原函数，则称方程 $P\mathrm{d}x+Q\mathrm{d}y=0$ 为全微分方程；若非零函数 $\nu$ 使 $\nu P\mathrm{d}x+\nu Q\mathrm{d}y=0$ 成为全微分方程，则称 $\nu$ 为该方程的积分因子。

**注 (积分因子法的逻辑)** @233

在 (5.5.5) 中解出 $C$ 并求导消去 $C$，得

$$\mathrm{e}^{-\int f\mathrm{d}x}y'-\mathrm{e}^{-\int f\mathrm{d}x}f(x)y-\mathrm{e}^{-\int f\mathrm{d}x}g(x)=0, \tag{5.5.6}$$

它相当于在原方程两边同乘非零函数 $\mathrm{e}^{-\int f\mathrm{d}x}$，故该函数是一个积分因子。此推导每步严格；分离变量法本身也是一种特殊的积分因子法，只是常难以避免除数为零的情形。

**例 5.5.5 (分组寻找积分因子)** @234

解 $(x^{2}y^{2}+y)\mathrm{d}x+(x^{3}y-x)\mathrm{d}y=0$（只考虑 $x,y>0$）。方法：分组为 $(x^{2}y^{2}\mathrm{d}x+x^{3}y\mathrm{d}y)+(y\mathrm{d}x-x\mathrm{d}y)$，用 $\dfrac{1}{x^{3}y^{2}}$ 与 $\dfrac{1}{xy}$ 分别化为全微分，取 $\Phi(t)=t^{\alpha}$、$\Psi(t)=t^{\beta}$ 使两积分因子相等，得 $\alpha=\dfrac32,\ \beta=-\dfrac12$。结论：$x^{-\frac32}y^{-\frac12}$ 为积分因子，解为

$$\frac23x^{\frac32}y^{\frac32}-2x^{-\frac12}y^{\frac12}=C. \tag{5.5.9}$$

（令 $u=xy,\ v=\dfrac{x}{y}$ 化为 $u^{\frac32}v^{\frac12}\mathrm{d}u+\dfrac{u}{v}\mathrm{d}v=0$，再用分离变量法亦得此解。）

#### 齐次方程 @234

**定义 (齐次方程)** @234

形如 $y'=f\left(\dfrac yx\right)$ 的方程称为齐次方程，这里的齐次是把 $x,y$ 放在一起考虑的。另一种常见形式是 $P(x,y)\mathrm{d}x+Q(x,y)\mathrm{d}y=0$，其中

$$P(tx,ty)=t^{\alpha}P(x,y),\qquad Q(tx,ty)=t^{\alpha}Q(x,y),\qquad \forall t>0, \tag{5.5.11}$$

$\alpha$ 为给定实数。

**注 (两种齐次性定义的差别)** @235

按第一种定义，$y'=\dfrac{|y|}{x}$ 不是齐次方程；按第二种定义，$\mathrm{d}y-\dfrac{|y|}{x}\mathrm{d}x=0$ 是齐次方程。因求解首先是局部的事，解 $y'=\dfrac{|y|}{x}$ 需在 $x>0$ 与 $x<0$ 内分别进行，故两种定义并无本质区别。

**构造 (齐次方程的两种标准解法)** @235

法 I（变量代换）：令 $z=\dfrac yx$，得可分离方程 $xz'+z=f(z)$，即 $\dfrac{\mathrm{d}z}{f(z)-z}=\dfrac{\mathrm{d}x}{x}$。法 II（积分因子）：若 $P,Q$ 满足 (5.5.11) 且可微，则 $\dfrac{1}{xP(x,y)+yQ(x,y)}$ 是方程的积分因子。两法本质相同。

#### Bernoulli 方程 @235

**定义 (Bernoulli 方程)** @235

若 $\beta\neq0,1$，则称 $y'=P(x)y+Q(x)y^{\beta}$ 为 Bernoulli（伯努利）方程。令 $z=y^{1-\beta}$，方程化为关于 $z$ 的一阶线性方程

$$z'=(1-\beta)\big(P(x)z+Q(x)\big).$$

## 第6章 微分中值定理和Taylor展开式

### 6.1 微分中值定理（p239–248）

**引理 6.1.1 (Fermat 引理)** @239

设实函数 $f$ 在点 $x_0$ 取得极值且可导，则 $f'(x_0)=0$。

**定理 6.1.2 (Rolle 中值定理)** @239

设实函数 $f$ 在闭区间 $[a,b]$ 上连续，在开区间 $(a,b)$ 内可微，且 $f(a)=f(b)$，则存在 $\xi\in(a,b)$ 使

$$f'(\xi)=0.$$

几何意义：端点函数值相等时，曲线上必有斜率为零的切线。

**定理 6.1.3 (Lagrange 中值定理)** @240

设实函数 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可微，则存在 $\xi\in(a,b)$ 使

$$f(b)-f(a)=f'(\xi)(b-a). \tag{6.1.1}$$

**注 6.1.1 (辅助函数的另一种取法)** @240

在定理 6.1.3 的证明中改取

$$F(x)=(f(b)-f(a))(x-a)-(f(x)-f(a))(b-a),\qquad \forall x\in[a,b],$$

则 $F(a)=F(b)=0$，条件比原取法 $F(x)=(f(b)-f(a))x-f(x)(b-a)$ 更易验证。

**注 6.1.2 (回到单调性定理)** @241

利用 Lagrange 中值定理，立即可得关于函数单调性的定理 4.1.2，导数与单调性的联系由此更直接。

**注 6.1.3 (有限增量定理与等价表述)** @241

(6.1.1) 可视为对 $f(b)-f(a)$ 的估值公式，故 Lagrange 中值定理又称**有限增量定理**。改写为

$$\frac{f(b)-f(a)}{b-a}=f'(\xi) \tag{6.1.4}$$

即曲线某点的切线斜率等于割线斜率。常用 $\xi=a+\theta(b-a)$ 或 $(1-\theta)a+\theta b$（$\theta\in(0,1)$）表示，在 $a,b$ 大小关系不明时更便利。

**定理 6.1.4 (Cauchy 中值定理)** @241

设实函数 $f,g$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可微，则存在 $\xi\in(a,b)$ 使

$$(f(b)-f(a))g'(\xi)=(g(b)-g(a))f'(\xi). \tag{6.1.5}$$

特别地，若 $g'(x)\neq0\ (\forall x\in(a,b))$，则

$$\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}. \tag{6.1.6}$$

**定理 6.1.5 (微分 Darboux 定理)** @241

设 $f$ 在 $[a,b]$ 上可微，且 $f'(a)<f'(b)$，则对任何 $\lambda\in(f'(a),f'(b))$，存在 $\xi\in(a,b)$ 使 $f'(\xi)=\lambda$。即导函数具有介值性，尽管它未必连续。

**注 6.1.4 (Cauchy 定理的参数方程证明)** @242

当 $g'\neq0$ 时，令 $X=g(x),\ Y=f(x)$。由 Darboux 定理，$g'$ 在 $(a,b)$ 内恒正或恒负，故 $g$ 严格单调；于是 $Y$ 作为 $X$ 的函数在 $[g(a),g(b)]$ 上连续、内可微，对其用 Lagrange 中值定理即得 (6.1.6)。

**定义 6.1.1 (凸集)** @242

设 $E\subseteq\mathbb{R}^n$。若对任何 $x,y\in E$ 及 $\alpha\in(0,1)$ 成立

$$(1-\alpha)x+\alpha y\in E,$$

即连接 $E$ 中任两点的线段均在 $E$ 内，则称 $E$ 为**凸集**。等价地，对 $x_1,\cdots,x_m\in E$ 及非负实数 $\alpha_1,\cdots,\alpha_m$ 满足 $\sum_{k=1}^m\alpha_k=1$，有 $\sum_{k=1}^m\alpha_kx_k\in E$；此式称为 $x_1,\cdots,x_m$ 的一个**凸组合**。

**定理 6.1.6 (多元函数的微分中值不等式)** @243

设 $\Omega\subseteq\mathbb{R}^n$ 为凸区域，$f$ 在 $\overline{\Omega}$ 上连续，在 $\Omega$ 内可微。

(i) 对任何 $x,y\in\overline{\Omega}$，若连接 $x,y$ 的线段与 $\Omega$ 的交非空，则存在 $\xi\in\Omega$ 使

$$f(y)-f(x)=\nabla f(\xi)\cdot(y-x). \tag{6.1.7}$$

(ii) $f$ 在 $\overline{\Omega}$ 上满足 Lipschitz 条件

$$|f(y)-f(x)|\leqslant M|y-x|,\qquad \forall x,y\in\overline{\Omega} \tag{6.1.8}$$

的充要条件是

$$|\nabla f(x)|\leqslant M,\qquad \forall x\in\Omega. \tag{6.1.9}$$

**命题 6.1.7 (向量值函数的 Lipschitz 条件)** @243

设 $\Omega\subseteq\mathbb{R}^n$ 为凸区域，$f:\overline{\Omega}\to\mathbb{R}^m$ 连续且在 $\Omega$ 内可微，则

$$|f(y)-f(x)|\leqslant M|y-x|,\qquad \forall x,y\in\overline{\Omega} \tag{6.1.10}$$

成立的充要条件是

$$\|f_x(x)\|\leqslant M,\qquad \forall x\in\Omega, \tag{6.1.11}$$

其中对 $A\in\mathbb{R}^{m\times n}$，$\|A\|=\max_{e\in S^{n-1}}|Ae|$ 为矩阵范数。

**例 6.1.1 ($f'+\lambda f$ 的零点)** @244

设 $f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可微，$f(a)=f(b)=0$。证明：对任何实数 $\lambda$，存在 $\xi\in(a,b)$ 使 $f'(\xi)+\lambda f(\xi)=0$。

方法：取 $F(x)=\mathrm{e}^{\lambda x}f(x)$，则 $F(a)=F(b)$，用 Rolle 定理；算子写法为 $(D+\lambda)f=\mathrm{e}^{-\lambda x}D(\mathrm{e}^{\lambda x}f)$。

**例 6.1.2 (二阶算子多项式的零点)** @244

设 $f$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内二阶可导。

(1) 若 $f(0)=f(1)=f\left(\frac12\right)=0$，则存在 $\xi\in(0,1)$ 使 $f''(\xi)+3f'(\xi)-4f(\xi)=0$。

(2) 若 $f(0)=2,\ f(1)=\mathrm{e}+1,\ f\left(\frac12\right)=\mathrm{e}^{\frac12}+1$，则存在 $\xi\in(0,1)$ 使 $f''(\xi)+3f'(\xi)-4f(\xi)+4=0$。

方法：算子分解 $D^2+3D-4=(D+4)(D-1)$，逐层用上例；(2) 减去特解 $\varphi(x)=1+\mathrm{e}^x$ 后化为 (1)。

#### 常微分方程初值问题解的唯一性 @245

**定义 (常微分方程的初值问题)** @245

设 $I$ 为区间，$D\subseteq\mathbb{R}^n$ 为区域，$x_0\in I$，$y_0\in D$，$f:I\times D\to\mathbb{R}^n$ 为向量值函数。称求可微向量值函数 $y$ 满足

$$\begin{cases} y'(x)=f(x,y(x)), & x\in I,\\ y(x_0)=y_0 \end{cases} \tag{6.1.16}$$

的问题为常微分方程的**初值问题**。

**引理 6.1.8 (微分不等式推出恒为零)** @245

设 $\varphi:[a,b]\to\mathbb{R}^n$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可微，$\varphi(a)=0$，且存在 $M>0$ 使

$$|\varphi'(x)|\leqslant M|\varphi(x)|,\qquad \forall x\in(a,b),$$

则在 $[a,b]$ 上 $\varphi(x)\equiv0$。证明取 $F(x)=|\varphi(x)|^2$，由 $(\mathrm{e}^{-2Mx}F)'\leqslant0$ 得 $F\equiv0$。

**定理 6.1.9 (初值问题解的唯一性)** @246

设 $I,D,x_0,y_0,f$ 如定义所述，且 $f(x,y)$ 关于 $y$ 满足 Lipschitz 条件

$$|f(x,y_1)-f(x,y_2)|\leqslant M|y_1-y_2|,\qquad \forall y_1,y_2\in D,\ x\in I, \tag{6.1.17}$$

则方程组 (6.1.16) 的解如果存在，必唯一。

**注 6.1.5 (唯一性无需 $f$ 连续)** @246

为使 (6.1.16) 的解有意义，通常假设 $f$ 关于 $(x,y)$ 连续（参见定理 9.5.1、9.5.4），但证明唯一性时并不直接用到这一条件。

#### 不动点的稳定性 @246

**定义 (稳定与不稳定不动点)** @246

设 $E\subseteq\mathbb{R}^n$，$\xi\in E$ 是 $f:E\to E$ 的不动点，记 $f^k$ 为 $f$ 的 $k$ 次复合。若对任何 $\varepsilon>0$，存在 $\delta>0$，使得当 $x\in B_\delta(\xi)\cap E$ 时 $f^k(x)\in B_\varepsilon(\xi)\ (k\geqslant1)$ 且 $\lim_{k\to+\infty}f^k(x)=\xi$，则称 $\xi$ 是 $f$ 的**稳定不动点**，否则称为**不稳定不动点**。

**注 (稳定性的导数判别)** @247

若 $f$ 连续、$\xi$ 为 $E$ 的内点，且存在 $\delta_0>0,\ k\in(0,1)$ 使 $|f(x)-f(\xi)|\leqslant k|x-\xi|\ (\forall x\in B_{\delta_0}(\xi))$，则 $\xi$ 稳定；特别当 $f$ 在 $\xi$ 可微且 $\|f_x(\xi)\|<1$ 时稳定。一维情形 $|f'(\xi)|>1$ 必不稳定；高维情形 $(f_x(\xi))^{\mathrm{T}}f_x(\xi)$ 的特征值均大于 $1$ 时必不稳定。

### 6.2 L'Hôpital法则（p249–257）

**定理 6.2.1 ($\ast/\infty$ 型 L'Hôpital 法则)** @249

设 $f,g$ 在 $(a,b)$ 内可微，满足

(i) $g'(x)\neq0\ (\forall x\in(a,b))$；(ii) $\lim_{x\to a^+}g(x)=\infty$；(iii) $\lim_{x\to a^+}\dfrac{f'(x)}{g'(x)}=\ell$，其中 $\ell$ 为实数、$+\infty$、$-\infty$ 或 $\infty$，则

$$\lim_{x\to a^+}\frac{f(x)}{g(x)}=\lim_{x\to a^+}\frac{f'(x)}{g'(x)}. \tag{6.2.1}$$

条件中不需假设分子趋于无穷，故称 $\dfrac{\ast}{\infty}$ 型。

**定理 6.2.2 ($0/0$ 型 L'Hôpital 法则)** @249

设 $f,g$ 在 $(a,b)$ 内可微，满足 (i) $g'(x)\neq0$；(ii) $\lim_{x\to a^+}f(x)=\lim_{x\to a^+}g(x)=0$；(iii) $\lim_{x\to a^+}\dfrac{f'(x)}{g'(x)}=\ell$（$\ell$ 为实数或 $\pm\infty,\infty$），则

$$\lim_{x\to a^+}\frac{f(x)}{g(x)}=\lim_{x\to a^+}\frac{f'(x)}{g'(x)}. \tag{6.2.2}$$

**注 6.2.1 (形式的推广与条件 (i) 的作用)** @250

两定理对单侧极限成立即对双侧极限成立，也可改述为 $x\to+\infty,-\infty,\infty$ 的情形。由微分 Darboux 定理，条件 (i) 保证 $g$ 严格单调。又 $\ell=\infty$ 时它实为 $+\infty$ 或 $-\infty$；此点对离散的 Stolz 公式不成立，那里条件中的 $\ell$ 只能是 $+\infty$ 或 $-\infty$。

**注 6.2.2 (不定型的界定与常见类型)** @250

若 $x\to a$ 时 $f(x)\to L,\ g(x)\to\ell$，而 $\lim_{x\to a}F(f(x),g(x))$ 的存在性与其值不能由 $a,L,\ell$ 确定，则称 $F(f(x),g(x))$ 为 $x\to a$ 时的**不定型**。典型者为 $f,g$ 同为无穷小或无穷大量的 $\dfrac{f}{g}$，即 $\dfrac00$ 型与 $\dfrac{\infty}{\infty}$ 型；此外常见 $(+\infty)-(+\infty)$、$0\cdot\infty$、$0^0$、$1^\infty$、$\infty^0$。而 $0^\infty,\infty^\infty$ 型的极限无非“不存在”、$0$ 和 $+\infty$，作者不把它们归为不定型。

**定理 6.2.3 ($\infty/\infty$ 型的上下极限形式)** @250

设 $f,g$ 在 $(a,b)$ 内可微，满足 (i) $g'(x)\neq0\ (\forall x\in(a,b))$；(ii) $\lim_{x\to a^+}g(x)=+\infty$，则

$$\varliminf_{x\to a^+}\frac{f'(x)}{g'(x)}\leqslant\varliminf_{x\to a^+}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to a^+}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to a^+}\frac{f'(x)}{g'(x)}. \tag{6.2.3}$$

**定理 6.2.4 ($0/0$ 型的上下极限形式)** @251

设 $f,g$ 在 $(a,b)$ 内可微，满足 (i) $g'(x)\neq0$；(ii) $\lim_{x\to a^+}f(x)=\lim_{x\to a^+}g(x)=0$，则

$$\varliminf_{x\to a^+}\frac{f'(x)}{g'(x)}\leqslant\varliminf_{x\to a^+}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to a^+}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to a^+}\frac{f'(x)}{g'(x)}. \tag{6.2.4}$$

**注 6.2.3 (补充定义后的 Cauchy 形式)** @251

若补充定义 $f(a)=g(a)=0$，则 $f,g$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可微，于是定理 6.2.4 证明中的差商之比可直接写成：存在 $\eta\in(a,x)$ 使

$$\frac{f(x)}{g(x)}=\frac{f'(\eta)}{g'(\eta)}.$$

**注 6.2.4 (绝对值形式)** @251

在定理 6.2.3 或 6.2.4 的条件下，均成立

$$\varliminf_{x\to a^+}\left|\frac{f'(x)}{g'(x)}\right|\leqslant\varliminf_{x\to a^+}\left|\frac{f(x)}{g(x)}\right|\leqslant\varlimsup_{x\to a^+}\left|\frac{f(x)}{g(x)}\right|\leqslant\varlimsup_{x\to a^+}\left|\frac{f'(x)}{g'(x)}\right|, \tag{6.2.6}$$

但类似结果对离散情形不成立。

**例 6.2.1 (由导数有界推出函数有界)** @252

设 $f$ 在 $[1,+\infty)$ 上连续，在 $(1,+\infty)$ 内可导，且 $\mathrm{e}^{-x^2}f'(x)$ 在 $(1,+\infty)$ 内有界，证明 $x\mathrm{e}^{-x^2}f(x)$ 在 $[1,+\infty)$ 上有界。

方法：把 $x\mathrm{e}^{-x^2}f(x)$ 写成 $\dfrac{f(x)}{x^{-1}\mathrm{e}^{x^2}}$，用定理 6.2.3，得上极限不超过 $\dfrac12\varlimsup\left|\mathrm{e}^{-x^2}f'(x)\right|<+\infty$，再结合连续性。

**例 6.2.2 (分母先用等价无穷小替换)** @252

$$\lim_{x\to0}\frac{\tan x-x}{x\sin^2 x}=\lim_{x\to0}\frac{\tan x-x}{x^3}=\frac13.$$

方法：先把分母换为等价无穷小 $x^3$，再逐次用 L'Hôpital 法则（得 $\dfrac{\sec^2x-1}{3x^2}=\dfrac{\tan^2x}{3x^2}$）。

**例 6.2.3 (通分化为商式)** @252

$$\lim_{x\to0}\left(\frac{1}{x^2}-\csc^2x\right)=-\frac13.$$

方法：通分得 $\dfrac{\sin^2x-x^2}{x^2\sin^2x}$，把三角函数都化为正弦、余弦，用 $\sin x-x\sim-\dfrac{x^3}{6}$ 逐次化简。

**例 6.2.4 (指数型先取对数)** @252

$$\lim_{x\to0}\left(\frac{1+\tan x}{1+\sin x}\right)^{\frac{1}{\sin^3x}}=\mathrm{e}^{\frac12}.$$

方法：先求对数的极限，并把 $\ln\dfrac{1+\tan x}{1+\sin x}$ 换为等价无穷小 $\dfrac{\tan x-\sin x}{1+\sin x}$，得对数极限 $\dfrac12$。

**例 6.2.5 (迭代数列的渐近阶)** @253

设 $x_0>0$，$x_{n+1}=\ln(1+x_n)\ (n\geqslant0)$，则

$$\lim_{n\to+\infty}nx_n=2.$$

方法：$\{x_n\}$ 恒正且单调下降，故收敛，极限 $\bar x$ 满足 $\bar x=\ln(1+\bar x)$，得 $\bar x=0$；再用 Stolz 公式把 $\lim\dfrac{x_n^{-1}}{n}$ 化为函数极限，配 L'Hôpital 法则算出 $\dfrac12$。

**例 6.2.6 ($f'+f$ 的极限决定 $f$ 的极限)** @253

设 $f$ 在 $(a,+\infty)$ 上可微，$\lim_{x\to+\infty}(f'(x)+f(x))=\ell$，其中 $\ell$ 为有限数、$+\infty$ 或 $-\infty$，则 $\lim_{x\to+\infty}f(x)=\ell$；特别当 $\ell$ 有限时还有 $\lim_{x\to+\infty}f'(x)=0$。

方法：写 $f=\dfrac{\mathrm{e}^xf}{\mathrm{e}^x}$，对之施用定理 6.2.1；分母趋于 $+\infty$，无需讨论分子是否趋于 $\infty$。

**例 6.2.7 (二阶常系数方程的渐近性质)** @253

设 $f$ 在 $(a,+\infty)$ 上有二阶导数，满足 $f''(x)+2f'(x)+5f(x)=g(x)$，且 $\lim_{x\to+\infty}g(x)=\ell\in\mathbb{R}$，则

$$\lim_{x\to+\infty}f(x)=\frac{\ell}{5},\qquad \lim_{x\to+\infty}f'(x)=0.$$

方法：算子分解 $D^2+2D+5=(D+1+2\mathrm{i})(D+1-2\mathrm{i})$，令 $\varphi=f-\dfrac{\ell}{5}$，逐层用 L'Hôpital 法则；该法则可用于分子复值、分母实值的情形。

#### “去核”与“去皮” @254

**命题 6.2.5 (“去核”)** @254

设实函数 $F,\varphi$ 在点 $0$ 的一个去心邻域内有定义，且存在 $\alpha\in\mathbb{R}$ 及 $c\neq0$ 使

$$\lim_{x\to0}\frac{F(x)}{cx^\alpha}=1,\qquad \lim_{x\to0}\frac{\varphi(x)}{x}=1,$$

则 $\lim_{x\to0}\dfrac{F(\varphi(x))}{F(x)}=1$。即当 $\varphi(x)$ 为 $x$ 的等价无穷小时，可把 $F(\varphi(x))$ 中的“核”$\varphi$ 去掉。

**例 6.2.8 (去核的直接应用)** @255

$$\lim_{x\to0}\frac{\tan(\sin x)-\sin(\sin x)}{\tan x-\sin x}=1.$$

方法：取 $F(x)=\tan x-\sin x$，直接利用命题 6.2.5。

**命题 6.2.6 (“去皮”)** @255

设实函数 $F$ 的导函数在点 $0$ 连续，$F'(0)=A$，又 $\lim_{x\to0}\varphi(x)=\lim_{x\to0}\psi(x)=0$，且存在 $\delta>0$ 使 $0<|x|<\delta$ 时 $\varphi(x)-\psi(x)\neq0$，则

$$\lim_{x\to0}\frac{F(\varphi(x))-F(\psi(x))}{\varphi(x)-\psi(x)}=A.$$

**例 6.2.9 (去皮的直接应用)** @255

$$\lim_{x\to0}\frac{\tan(\tan x)-\tan(\sin x)}{\tan x-\sin x}=1.$$

方法：取 $F(x)=\tan x,\ \varphi(x)=\tan x,\ \psi(x)=\sin x$，利用命题 6.2.6。

**例 6.2.10 (去皮失效时改用中值定理)** @255

$$\lim_{x\to0}\frac{\tan(1+\cos(\tan x))-\tan(1+\cos x)}{x^4}=-\frac{1}{3\cos^22}.$$

取 $F(x)=\tan(1+\cos x)$ 时 $F'(0)=0$，但由命题 6.2.6 写出的 $0\cdot\lim\dfrac{\tan x-x}{x^4}$ 无意义，因该极限不存在。正确做法是对 $F$ 用 Lagrange 中值定理，注意 $\theta_x$ 随 $x$ 变动，再用 $\lim_{x\to0}\dfrac{F'(x)}{x}=-\sec^22$ 与 $\lim_{x\to0}\dfrac{\tan x-x}{x^3}=\dfrac13$。

**命题 6.2.7 (去核与去皮的定量形式)** @256

设 $\alpha,\beta\in\mathbb{R}$，实函数 $F,\varphi,\psi$ 满足

$$\lim_{x\to0}\frac{F'(x)}{x^\alpha}=A,\qquad \lim_{x\to0}\frac{\psi(x)}{x}=\lim_{x\to0}\frac{\varphi(x)}{x}=1,\qquad \lim_{x\to0}\frac{\varphi(x)-\psi(x)}{x^\beta}=B,$$

则

$$\lim_{x\to0}\frac{F(\varphi(x))-F(\psi(x))}{x^{\alpha+\beta}}=AB.$$

**命题 6.2.8 (反函数差的比较)** @256

设 $f,g$ 在点 $0$ 附近连续可导，$\lim_{x\to0}\dfrac{f(x)}{x}=\lim_{x\to0}\dfrac{g(x)}{x}=1$，且存在 $\alpha\in\mathbb{R}$ 及 $c\neq0$ 使 $\lim_{x\to0}\dfrac{f(x)-g(x)}{cx^\alpha}=1$，则

$$\lim_{x\to0}\frac{f(x)-g(x)}{g^{-1}(x)-f^{-1}(x)}=1,$$

其中 $f^{-1},g^{-1}$ 依次为 $f,g$ 的反函数。

**例 6.2.11 (反函数差的比较)** @256

$$\lim_{x\to0}\frac{\sin x-\arctan x}{\tan x-\arcsin x}=1.$$

方法：取 $f(x)=\tan x,\ g(x)=\arcsin x$（则 $f^{-1}=\arctan,\ g^{-1}=\sin$），利用命题 6.2.8。

### 6.3 凸函数（p258–275）

**定义 6.3.1 (凸函数)** @258

设 $E\subseteq\mathbb{R}^{n}$ 为凸集，称 $f:E\to\mathbb{R}$ 为 $E$ 上的凸函数，如果对任何 $\alpha\in(0,1)$ 以及 $x,y\in E$ 成立

$$f(\alpha x+(1-\alpha)y)\leqslant\alpha f(x)+(1-\alpha)f(y). \tag{6.3.1}$$

若当 $x\neq y$ 时 (6.3.1) 中严格不等式成立，则称 $f$ 为严格凸函数；若 $-f$ 是（严格）凸函数，则称 $f$ 为（严格）凹函数。一元情形下，凸函数图像上连接任意两点的割线（除端点外）位于曲线之上。

**定义 6.3.1' (Jensen 不等式的等价定义)** @258

设 $E\subseteq\mathbb{R}^{n}$ 为凸集。与定义 6.3.1 等价的刻画是：对任何 $m\geqslant2$、$x_1,x_2,\cdots,x_m\in E$ 及满足 $\alpha_1+\cdots+\alpha_m=1$ 的 $\alpha_k\geqslant0$，成立

$$f\left(\sum_{k=1}^{m}\alpha_k x_k\right)\leqslant\sum_{k=1}^{m}\alpha_k f(x_k). \tag{6.3.2}$$

(6.3.2) 称为 Jensen 不等式，它表明凸函数是使凸组合的函数值不超过函数值的凸组合的那一类函数。

#### 割线斜率与凸性 @259

**定理 6.3.1 (割线斜率的等价条件)** @259

设 $f$ 为区间 $I$ 上的实函数，则 $f$ 为 $I$ 上的凸函数等价于以下任意一条，其中 $x_1<x_2<x_3$ 为 $I$ 中任意三点：

$$\frac{f(x_2)-f(x_1)}{x_2-x_1}\leqslant\frac{f(x_3)-f(x_2)}{x_3-x_2}, \tag{6.3.3}$$

$$\frac{f(x_2)-f(x_1)}{x_2-x_1}\leqslant\frac{f(x_3)-f(x_1)}{x_3-x_1}, \tag{6.3.4}$$

$$\frac{f(x_3)-f(x_1)}{x_3-x_1}\leqslant\frac{f(x_3)-f(x_2)}{x_3-x_2}. \tag{6.3.5}$$

记 $A,B,C$ 为图像上三点，则三式分别为 $k_{AB}\leqslant k_{BC}$、$k_{AB}\leqslant k_{AC}$、$k_{AC}\leqslant k_{BC}$，即 $B$ 在直线段 $AC$ 下方。

#### 凸性与连续性 @260

**定理 6.3.2 (一元凸函数的局部 Lipschitz 连续性)** @260

设 $f$ 是区间 $(a,b)$ 内的凸函数，则 $f$ 在 $(a,b)$ 内局部 Lipschitz 连续。任取 $\delta\in\left(0,\dfrac{b-a}{4}\right)$，当 $a+2\delta\leqslant x<y\leqslant b-2\delta$ 时有

$$\frac{f(a+2\delta)-f(a+\delta)}{\delta}\leqslant\frac{f(y)-f(x)}{y-x}\leqslant\frac{f(b-\delta)-f(b-2\delta)}{\delta},$$

故 $f$ 在每个 $[a+2\delta,b-2\delta]$ 上 Lipschitz 连续。闭区间上的凸函数在端点可能不连续，在端点改变函数值不改变凸性。

**定理 6.3.3 (多元凸函数的局部 Lipschitz 连续性)** @260

设 $f$ 是区域 $\Omega\subseteq\mathbb{R}^{n}$ 内的凸函数，则 $f$ 在 $\Omega$ 内局部 Lipschitz 连续。证明以 $n=2$ 为代表：取闭方形邻域 $Q_{2\delta}(x_0)\subset\Omega$，沿过 $x,y$ 的直线取 $\partial Q_{2\delta}$ 与 $\partial Q_{\delta}$ 上的四点夹逼，其余 $n$ 用归纳法。

**定义 6.3.2 (中点凸函数)** @261

设 $E\subseteq\mathbb{R}^{n}$ 为凸集。若对任何 $x,y\in E$ 成立

$$f\left(\frac{x+y}{2}\right)\leqslant\frac{1}{2}\bigl(f(x)+f(y)\bigr), \tag{6.3.6}$$

则称 $f:E\to\mathbb{R}$ 为 $E$ 上的中点凸函数；若 $-f$ 为中点凸函数，则称 $f$ 为中点凹函数。

**定理 6.3.4 (连续的中点凸函数是凸函数)** @261

设 $E\subseteq\mathbb{R}^{n}$ 为凸集，$f:E\to\mathbb{R}$ 连续，则 $f$ 为 $E$ 上的凸函数当且仅当它是中点凸的。证明令 $A$ 为使 (6.3.1) 成立的 $\alpha\in[0,1]$ 之集；由连续性 $A$ 为闭集，又 $0,1\in A$ 且 $\alpha,\beta\in A$ 时 $\dfrac{\alpha+\beta}{2}\in A$，故 $A=[0,1]$。

**定理 6.3.5 (局部有界时的改进)** @261

设 $E\subseteq\mathbb{R}^{n}$ 为凸集，$x_0\in E$，$f:E\to\mathbb{R}$ 在 $x_0$ 附近有界，则 $f$ 为 $E$ 上的凸函数当且仅当它在 $E$ 上是中点凸的。存在中点凸而非凸的函数，故连续性或局部有界性不可省。

#### 凸性与一阶导数 @262

**定理 6.3.6 (凸函数的左右导数)** @262

设 $f$ 是区间 $(a,b)$ 内的凸函数，则 $f$ 在 $(a,b)$ 内的左导数 $f'_-(x)$ 与右导数 $f'_+(x)$ 均存在，且

$$\frac{f(x)-f(z)}{x-z}\leqslant f'_-(x)\leqslant f'_+(x)\leqslant\frac{f(y)-f(x)}{y-x},\quad \forall\,a<z<x<y<b, \tag{6.3.7}$$

$$f'_-(x)\leqslant f'_+(x)\leqslant f'_-(y)\leqslant f'_+(y),\quad \forall\,a<x<y<b. \tag{6.3.8}$$

进一步，

$$f'_+(x^+)=f'_-(x^+)=f'_+(x),\qquad \forall\,a<x<b, \tag{6.3.9}$$

$$f'_+(x^-)=f'_-(x^-)=f'_-(x),\qquad \forall\,a<x<b. \tag{6.3.10}$$

特别地，$f$ 的左导数左连续，右导数右连续。

**引理 6.3.7 (单调函数的不连续点至多可列)** @263

设 $f$ 是区间 $(a,b)$ 内的单调函数，则 $f$ 的不连续点至多可列。对每个不连续点 $x$ 取有理数 $q_x\in\bigl(f(x^-),f(x^+)\bigr)$，则 $x\mapsto q_x$ 是到有理数集的单射。

**定理 6.3.8 (凸函数的不可导点至多可列)** @263

设 $f$ 是区间 $(a,b)$ 内的凸函数，则 $f$ 在 $(a,b)$ 内不可导的点至多可列。由 (6.3.8)，$f'_+$ 单调，其不连续点至多可列；在 $f'_+$ 的连续点处由 (6.3.9) 得 $f'_-(x)=f'_+(x)$，即 $f$ 在该点可导。

**定理 6.3.9 (支撑线刻画凸性)** @264

设 $f$ 为区间 $(a,b)$ 内的实函数，则 $f$ 为 $(a,b)$ 内的凸函数当且仅当对任何 $x_0\in(a,b)$，存在 $k\in\mathbb{R}$ 使得

$$f(x)\geqslant f(x_0)+k(x-x_0),\qquad \forall\,x\in(a,b); \tag{6.3.12}$$

而 $f$ 为严格凸当且仅当对 $x\neq x_0$，(6.3.12) 中严格不等式成立。

**定理 6.3.10 (导数与凸性的等价条件)** @264

设 $f$ 为区间 $(a,b)$ 内的实连续函数。

(i) $f$（严格）凸当且仅当 $f'_+$ 在 $(a,b)$ 内存在且（严格）单调增；

(ii) $f$ 凸当且仅当 $f'_+$ 存在，且对任何 $x_0\in(a,b)$，

$$f(x)\geqslant f(x_0)+f'_+(x_0)(x-x_0),\qquad \forall\,x\in(a,b); \tag{6.3.13}$$

严格凸当且仅当上式对 $x\neq x_0$ 严格成立；

(iii) 把 (i) 中的 $f'_+$ 换为 $f'_-$，结论同样成立；

(iv) $f$ 凸当且仅当 $f'_-$ 存在，且对任何 $x_0$，

$$f(x)\geqslant f(x_0)+f'_-(x_0)(x-x_0),\qquad \forall\,x\in(a,b), \tag{6.3.14}$$

严格凸当且仅当上式对 $x\neq x_0$ 严格成立；

(v) 若 $f$ 可导，则 $f$（严格）凸当且仅当 $f'$（严格）单调增；

(vi) 若 $f$ 可导，则 $f$ 凸当且仅当曲线在切线之上，即

$$f(x)\geqslant f(x_0)+f'(x_0)(x-x_0),\qquad \forall\,x\in(a,b), \tag{6.3.15}$$

严格凸当且仅当该式对 $x\neq x_0$ 严格成立。

#### 凸性与二阶导数 @266

**定理 6.3.11 (二阶导数判定)** @266

设 $f$ 为区间 $(a,b)$ 内的二阶可导函数，则 $f$ 为凸函数当且仅当 $f''$ 非负；进一步，若 $f''$ 恒正，则 $f$ 严格凸。反之不然：两阶可导的凸函数不蕴涵 $f''$ 恒正。

**定理 6.3.12 (Hesse 矩阵判定)** @266

设 $f$ 在凸区域 $\Omega\subseteq\mathbb{R}^{n}$ 内二阶连续可导，则 $f$ 为凸函数当且仅当其 Hesse（黑塞）矩阵

$$f_{xx}=\begin{pmatrix} \dfrac{\partial^{2}f}{\partial x_1^{2}} & \dfrac{\partial^{2}f}{\partial x_1\partial x_2} & \cdots & \dfrac{\partial^{2}f}{\partial x_1\partial x_n}\\[2mm] \dfrac{\partial^{2}f}{\partial x_2\partial x_1} & \dfrac{\partial^{2}f}{\partial x_2^{2}} & \cdots & \dfrac{\partial^{2}f}{\partial x_2\partial x_n}\\ \vdots & \vdots & & \vdots\\ \dfrac{\partial^{2}f}{\partial x_n\partial x_1} & \dfrac{\partial^{2}f}{\partial x_n\partial x_2} & \cdots & \dfrac{\partial^{2}f}{\partial x_n^{2}} \end{pmatrix}$$

在 $\Omega$ 中半正定；若 $f_{xx}$ 在 $\Omega$ 中正定，则 $f$ 在 $\Omega$ 中严格凸。证明归结为二阶方向导数

$$\frac{\partial^{2}f(x)}{\partial\mu^{2}}=\mu^{\mathrm{T}}f_{xx}(x)\mu,\qquad \mu\in S^{n-1}. \tag{6.3.17}$$

**注 (分块 Hesse 矩阵)** @267

若 $f$ 是关于 $z=(x,y)$ 的实值函数，其中 $x\in\mathbb{R}^{n}$，$y\in\mathbb{R}^{m}$，记 $f_{xy}=\left(\dfrac{\partial^{2}f}{\partial x_k\partial y_j}\right)_{n\times m}$、$f_{yx}=\left(\dfrac{\partial^{2}f}{\partial y_j\partial x_k}\right)_{m\times n}$，则

$$f_{zz}=\begin{pmatrix}f_{xx} & f_{xy}\\ f_{yx} & f_{yy}\end{pmatrix}.$$

#### Young 不等式, Hölder 不等式, Minkowski 不等式, 幂平均不等式 @267

**定义 (对偶数)** @267

若 $1\leqslant p,q\leqslant+\infty$ 满足 $\dfrac{1}{p}+\dfrac{1}{q}=1$，则称 $p,q$ 为对偶数。

**定理 6.3.13 (Young 不等式)** @267

设 $p,q\in(1,+\infty)$ 为对偶数，则对任何 $a,b>0$ 成立

$$ab\leqslant\frac{1}{p}a^{p}+\frac{1}{q}b^{q}, \tag{6.3.18}$$

且等号当且仅当 $a=b^{q-1}$ 时成立。证明利用 $\ln x$ 严格凹，等价于对 $a^p,b^q$ 用加权平均不等式。

**定义 (平行的数列)** @268

称（复）数列 $\{a_n\}$ 与 $\{b_n\}$ 平行，如果存在（复）常数 $c$ 使得 $a_n=cb_n$ 恒成立，或 $b_n\equiv0$。

**定理 6.3.14 (Hölder 不等式)** @268

设 $p,q\in(1,+\infty)$ 为对偶数，则对任何复数列 $\{a_n\},\{b_n\}$ 成立

$$\left|\sum_{n=1}^{\infty}a_nb_n\right|\leqslant\left(\sum_{n=1}^{\infty}|a_n|^{p}\right)^{\frac{1}{p}}\left(\sum_{n=1}^{\infty}|b_n|^{q}\right)^{\frac{1}{q}}. \tag{6.3.19}$$

当不等式右端为有限值时，(6.3.19) 中等号成立当且仅当 $\{|a_n|^{p}\}$ 与 $\{|b_n|^{q}\}$ 平行，且存在 $\theta\in[0,2\pi)$ 使 $a_nb_n=\mathrm{e}^{\mathrm{i}\theta}|a_nb_n|\ (n\geqslant1)$。

**注 6.3.1 (Hölder 不等式的推论)** @268

不等式 (6.3.19) 表明 $\sum\limits_{n=1}^{\infty}|a_n|^{p}$ 与 $\sum\limits_{n=1}^{\infty}|b_n|^{q}$ 收敛蕴涵 $\sum\limits_{n=1}^{\infty}a_nb_n$ 绝对收敛。

**定理 6.3.15 (Minkowski 不等式)** @269

设 $p\in(1,+\infty)$，则对任何 $\{c_{kj}\}$ 成立

$$\left(\sum_{j=1}^{\infty}\left|\sum_{k=1}^{\infty}c_{kj}\right|^{p}\right)^{\frac{1}{p}}\leqslant\sum_{k=1}^{\infty}\left(\sum_{j=1}^{\infty}|c_{kj}|^{p}\right)^{\frac{1}{p}}, \tag{6.3.22}$$

且当右端有限时，等号成立当且仅当点列 $\{c_{kj}\}_{j=1}^{\infty}$ 两两平行。

**定义 (幂平均)** @269

对实数 $\alpha\neq0$、整数 $n\geqslant2$ 及正数 $a_1,a_2,\cdots,a_n$，定义其幂平均

$$M_\alpha(a_1,a_2,\cdots,a_n)=\left(\frac{1}{n}\sum_{k=1}^{n}a_k^{\alpha}\right)^{\frac{1}{\alpha}}. \tag{6.3.24}$$

$M_1$ 为算术平均，$M_{-1}$ 为调和平均，而

$$M_0(a_1,\cdots,a_n)=\lim_{\alpha\to0}M_\alpha(a_1,\cdots,a_n)=\sqrt[n]{a_1a_2\cdots a_n} \tag{6.3.25}$$

为几何平均；取极限并把定义扩充到非负实数，得

$$M_{-\infty}(a_1,\cdots,a_n)=\lim_{\alpha\to-\infty}M_\alpha=\min_{1\leqslant k\leqslant n}a_k, \tag{6.3.26}$$

$$M_{+\infty}(a_1,\cdots,a_n)=\lim_{\alpha\to+\infty}M_\alpha=\max_{1\leqslant k\leqslant n}a_k. \tag{6.3.27}$$

**定理 6.3.16 (幂平均不等式)** @270

设 $-\infty\leqslant\alpha<\beta\leqslant+\infty$，则对任何正数 $a_1,a_2,\cdots,a_n$ 成立

$$M_\alpha(a_1,a_2,\cdots,a_n)\leqslant M_\beta(a_1,a_2,\cdots,a_n), \tag{6.3.28}$$

且等号当且仅当 $a_1=a_2=\cdots=a_n$ 时成立。证明化归为 $\alpha=1<\beta<+\infty$ 的情形，用 $x^{\beta}$ 在 $(0,+\infty)$ 上的凸性；也可直接用 Hölder 不等式。

**例 6.3.1 (单侧凹、单侧凸函数的极值)** @270

设 $n\geqslant1$，$\mathbb{R}$ 上的连续函数 $f$ 在 $(-\infty,A]$ 上是凹的、在 $[A,+\infty)$ 上是凸的，则

$$\inf\left\{\sum_{k=0}^{n}f(x_k)\ \Big|\ \sum_{k=0}^{n}x_k=0\right\}=\inf_{x\geqslant0}\bigl(f(-nx)+nf(x)\bigr), \tag{6.3.29}$$

$$\sup\left\{\sum_{k=0}^{n}f(x_k)\ \Big|\ \sum_{k=0}^{n}x_k=0\right\}=\sup_{x\geqslant0}\bigl(nf(-x)+f(nx)\bigr). \tag{6.3.30}$$

方法：由 $f$ 的单侧凹凸性得 $f(x)+f(y)\geqslant f(A)+f(x+y-A)\ (x,y\leqslant A)$ 及反向不等式 $(x,y\geqslant A)$，再把 $x_0\leqslant\cdots\leqslant x_n$ 按与 $A$ 的位置分三种情形逐次合并。

**例 6.3.2 (四正数乘积为 $1$ 的不等式)** @271

设 $a_1,a_2,a_3,a_4>0$ 且 $a_1a_2a_3a_4=1$，证明

$$1\leqslant\frac{1}{1+a_1}+\frac{1}{1+a_2}+\frac{1}{1+a_3}+\frac{1}{1+a_4}\leqslant3, \tag{6.3.34}$$

$$1\leqslant\frac{1}{(1+a_1)^{2}}+\frac{1}{(1+a_2)^{2}}+\frac{1}{(1+a_3)^{2}}+\frac{1}{(1+a_4)^{2}}\leqslant3. \tag{6.3.35}$$

方法：令 $x_k=\ln a_k$ 化为 $\sum x_k=0$，取 $f(x)=\dfrac{1}{1+\mathrm{e}^{x}}\leqslant1$，问题化为 $\sum f(x_k)\leqslant3$ 与 $\sum f^{2}(x_k)\geqslant1$：前者用例 6.3.1 归结为 $3f(-x)+f(3x)\leqslant3$；后者若仍用例 6.3.1 得 $F(x)=f^{2}(-3x)+3f^{2}(x)\geqslant1$，但 $F$ 的导数不保号，故改为直接验证 $\dfrac{3}{(1+a)^{2}}+\dfrac{1}{(1+a^{-3})^{2}}\geqslant1\ (a\geqslant1)$。

### 6.4 微分Darboux定理与比较定理（p276–282）

**例 6.4.1 (可导但导数不连续的函数)** @276

设

$$f(x)=\begin{cases}x^{2}\sin\dfrac{1}{x}, & x\neq0,\\[1mm] 0, & x=0,\end{cases}\qquad\text{则}\qquad f'(x)=\begin{cases}2x\sin\dfrac{1}{x}-\cos\dfrac{1}{x}, & x\neq0,\\[1mm] 0, & x=0.\end{cases}$$

$f$ 处处可导，但 $f'$ 在点 $0$ 不连续。这说明导函数具有介值性（微分 Darboux 定理）却不必然连续。

**注 6.4.1 (Darboux 定理的推论)** @276

微分 Darboux 定理的直接推论是：若 $f$ 在某区间上处处可导且导数不为零，则 $f'$ 在该区间恒正或恒负。进一步，若 $f$ 在 $[a,b]$ 可导，则

$$\varliminf_{x\to a^+}f'(x)\leqslant f'(a)\leqslant\varlimsup_{x\to a^+}f'(x).$$

特别地，若 $f'$ 在 $(a,b)$ 内单调，则 $\lim\limits_{x\to a^+}f'(x)=f'(a)$。

**定理 6.4.1 (比较定理)** @276

设 $y,z\in C^{1}[a,b]$，$y(a)<z(a)$，且

$$y'(x)=F(x,y(x)),\qquad z'(x)=G(x,z(x)),\qquad x\in[a,b]. \tag{6.4.1}$$

进一步设

$$F(x,u)<G(x,u),\qquad \forall\,x\in[a,b],\ u\in\mathbb{R}, \tag{6.4.2}$$

则

$$y(x)<z(x),\qquad \forall\,x\in[a,b]. \tag{6.4.3}$$

证明用反证：取 $c=\min\{x\in[a,b]\mid y(x)\geqslant z(x)\}$，则 $y<z$ 在 $[a,c)$ 上成立；由 $y'(c)-z'(c)=F(c,y(c))-G(c,y(c))<0$ 知 $c$ 左侧有 $y-z>0$，矛盾。

**注 6.4.2 (比较定理中等号的情形)** @277

若把定理 6.4.1 的条件改为 $y(a)\leqslant z(a)$ 以及

$$F(x,u)\leqslant G(x,u),\qquad \forall\,x\in[a,b],\ u\in\mathbb{R}, \tag{6.4.5}$$

则不一定得到

$$y(x)\leqslant z(x),\qquad \forall\,x\in[a,b], \tag{6.4.6}$$

反例可由解不唯一的初值问题提供（见例 5.5.3）。但当 $F$ 连续且关于 $u$ 满足局部 Lipschitz 条件时，初值问题的解局部存在唯一且连续依赖初值与参数，此时由 $y(a)\leqslant z(a)$ 与 (6.4.5) 可得 (6.4.6)。

**定理 6.4.2 (二阶微分不等式的比较)** @277

设 $y$ 在 $[a,b]$ 上两阶可导，$g$ 为 $[a,b]$ 上的非负函数，$f$ 为 $\mathbb{R}$ 上的连续函数，满足 $y(a)\leqslant0$、$y(b)\leqslant0$，

$$y''(x)=f(y(x))+g(x),\qquad \forall\,x\in[a,b], \tag{6.4.7}$$

$$yf(y)\geqslant0,\qquad \forall\,y\in\mathbb{R}, \tag{6.4.8}$$

则

$$y(x)\leqslant0,\qquad \forall\,x\in[a,b]. \tag{6.4.9}$$

证明取 $y>0$ 的极大正区间 $(\alpha,\beta)$，其上 $y''\geqslant0$，故 $y$ 凸且端点值为 $0$，得 $y\leqslant0$，矛盾。

**定义 6.4.1 ($C^{k}$ 边界与光滑边界)** @278

设 $k\geqslant1$，称区域 $\Omega\subseteq\mathbb{R}^{n}$ 的边界 $\partial\Omega$ 是 $C^{k}$（光滑）边界，如果对任意 $x_0\in\partial\Omega$，存在 $\delta>0$ 及 $1\leqslant j\leqslant n$，使得 $\partial\Omega\cap B_\delta(x_0)$ 内的部分由 $C^{k}$ 函数 $x_j=\varphi(x'_j)\ (x'_j\in D)$ 确定，其中 $x'_j$ 表示 $(x_1,\cdots,x_{j-1},x_{j+1},\cdots,x_n)$，$D$ 为 $n-1$ 维的一个区域，即

$$\partial\Omega\cap B_\delta(x_0)=\{x\mid x_j=\varphi(x'_j),\ x'_j\in D\}. \tag{6.4.12}$$

若对任何 $k\geqslant1$，$\partial\Omega$ 都是 $C^{k}$ 的，则称 $\partial\Omega$ 为光滑的。

**注 (法向量、切平面与切向量)** @278

当 $\partial\Omega$ 是 $C^{1}$ 边界时，$\partial\Omega$ 上过点 $x_0$ 的所有曲线在 $x_0$ 处的切线均垂直于同一个非零向量（记为 $\nu_0$），这些切线所在的超平面称为 $\partial\Omega$ 在 $x_0$ 的切平面，$\nu_0$ 称为法向量；$\nu_0$ 指向 $\Omega$ 内部时称内法向量，指向外部时称外法向量。与法向量垂直的非零向量均为 $\partial\Omega$ 在 $x_0$ 的切向量。

**定理 6.4.3 (最大值原理)** @278

设有界区域 $\Omega\subseteq\mathbb{R}^{n}$ 具有 $C^{2}$ 边界 $\partial\Omega$。又设 $f$ 在 $\overline{\Omega}$ 上二阶连续可微，$\boldsymbol{A}:\overline{\Omega}\to S^{n}$ 为 $n$ 阶正定矩阵值函数，$\boldsymbol{A}(x)$ 的各分量均二阶连续可微，且

$$\operatorname{div}\bigl(\boldsymbol{A}(x)\nabla f(x)\bigr)>0,\qquad \forall\,x\in\overline{\Omega}, \tag{6.4.13}$$

则 $f$ 不在 $\Omega$ 内取到最大值。进一步，若 $f$ 在 $\partial\Omega$ 上的点 $x_0$ 取到最大值，则 $\dfrac{\partial f}{\partial\nu}(x_0)>0$，这里 $\nu$ 是 $\Omega$ 在点 $x_0$ 处的外法向量。

证明：内点最大值处 $-f_{xx}(y_0)$ 半正定且 $\nabla f(y_0)=0$，故

$$\operatorname{div}\bigl(\boldsymbol{A}\nabla f\bigr)(y_0)=\operatorname{tr}\bigl(\boldsymbol{A}(y_0)f_{xx}(y_0)\bigr)=\operatorname{tr}\Bigl(\boldsymbol{A}^{\frac{1}{2}}(y_0)f_{xx}(y_0)\boldsymbol{A}^{\frac{1}{2}}(y_0)\Bigr)\leqslant0,$$

与 (6.4.13) 矛盾。

**注 6.4.3 (严格不等式可减弱)** @279

今后可以证明存在 $y\in C^{2}(\overline{\Omega})$ 满足

$$\begin{cases}\operatorname{div}\bigl(\boldsymbol{A}(x)\nabla y(x)\bigr)=1, & x\in\overline{\Omega},\\[1mm] y|_{\partial\Omega}=0.\end{cases} \tag{6.4.14}$$

由此，定理 6.4.3 的条件 (6.4.13) 中的严格不等号可以减弱为不等号，即 $\operatorname{div}(\boldsymbol{A}\nabla f)\geqslant0$ 时结论仍成立。

**例 6.4.2 (两端极限相等的函数的导数零点)** @279

设 $f$ 是 $(a,+\infty)$ 中的实函数，$f(a^+)$ 与 $f(+\infty)$ 存在且相等。证明：(1) 若 $f$ 可导，则存在 $\xi\in(a,+\infty)$ 使 $f'(\xi)=0$；(2) 若 $f$ 有两阶导数，则存在 $\eta\in(a,+\infty)$ 使 $f''(\eta)=0$。

方法：(1) 若 $f'$ 恒不为零，由 Darboux 定理 $f'$ 恒正或恒负，$f$ 严格单调，与 $f(a^+)=f(+\infty)$ 矛盾。(2) 若 $f''$ 恒不为零，不妨设 $f''>0$；由 (1) 取 $\xi$ 使 $f'(\xi)=0$，则 $x>A>\xi$ 时 $f'(x)>k=f'(A)>0$，故 $f(x)\geqslant f(A)+k(x-A)$，得 $f(+\infty)=+\infty$，矛盾。

**例 6.4.3 (二阶导数的介值型等式)** @280

设实函数 $f$ 在 $\left[0,\dfrac{\pi}{4}\right]$ 上两阶可导，$f(0)=0$，$f'(0)=1$，$f\left(\dfrac{\pi}{4}\right)=1$。证明：存在 $\xi\in\left(0,\dfrac{\pi}{4}\right)$ 使得

$$f''(\xi)=2f(\xi)f'(\xi).$$

方法：记 $F=f'-f^{2}$，结论即 $F'(\xi)=0$。反设 $F'$ 在 $\left(0,\dfrac{\pi}{4}\right)$ 内不为零，由 Darboux 定理 $F'$ 恒正或恒负；若 $F'>0$，则 $F(x)>F(0)=1$，即 $(\arctan f(x)-x)'>0$，得 $\arctan f(x)-x>0$，特别 $f\left(\dfrac{\pi}{4}\right)>1$，矛盾。

**命题 6.4.4 (二阶导数的 Lagrange 型公式)** @280

设实函数 $f$ 在 $[a,b]$ 上可微，在 $(a,b)$ 内两阶可导，则存在 $\xi\in(a,b)$ 使得

$$f'(b)-f'(a)=f''(\xi)(b-a).$$

由于 $f'$ 在 $a,b$ 两点不一定连续，不能直接套用 Lagrange 中值定理。证明反设 $f''-k$（$k=\dfrac{f'(b)-f'(a)}{b-a}$）在 $(a,b)$ 内恒不为零，由 Darboux 定理它恒正或恒负，不妨设恒正；此时 $f'(x)-kx$ 在 $(a,b)$ 内严格单调增，由注 6.4.1 它在 $[a,b]$ 上连续，故 $f'(b)-kb>f'(a)-ka$，矛盾。

### 6.5 Taylor多项式与插值多项式（p283–302）

#### Taylor 多项式 @283

**定义 6.5.1 (Taylor 多项式)** @283

设一元实函数 $f$ 在点 $x_0$ 有 $n$ 阶导数，则称

$$ P_n(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^{k} \tag{6.5.1} $$

为 $f$ 在点 $x_0$ 的 $n$ 阶 Taylor 多项式，$f-P_n$ 称为 Taylor 展开式的余项。

**定义 6.5.2 (多元 Taylor 多项式)** @283

设 $n$ 元实函数 $f$ 在点 $\boldsymbol{x}_0$ 有直到 $m$ 阶的各阶偏导数，则称

$$ T_m(\boldsymbol{x})\equiv T_m(\boldsymbol{x};f)=\sum_{k=0}^{m}\sum_{|\alpha|=k}\frac{1}{\alpha!}\frac{\partial^{k}f}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0)(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha} \tag{6.5.2} $$

为 $f$ 在点 $\boldsymbol{x}_0$ 的 $m$ 阶 Taylor 多项式。

**定理 6.5.1 (带 Peano 型余项的 Taylor 公式)** @283

设 $n\geqslant 1$，实函数 $f$ 在点 $x_0$ 有 $n$ 阶导数，则

$$ f(x)=f(x_0)+f'(x_0)(x-x_0)+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^{n}+o\big((x-x_0)^{n}\big),\quad x\to x_0. \tag{6.5.3} $$

**注 (Maclaurin 展开式)** @283

对应于 $x_0=0$ 的 $n$ 阶 Taylor 展式称为函数 $f$ 的 $n$ 阶 Maclaurin（麦克劳林）展开式。

**引理 6.5.2 (Taylor 系数的唯一性)** @284

设常数 $a_k,b_k\ (0\leqslant k\leqslant n)$ 在点 $x_0$ 附近满足

$$ \sum_{k=0}^{n}a_k(x-x_0)^{k}=\sum_{k=0}^{n}b_k(x-x_0)^{k}+o\big((x-x_0)^{n}\big),\quad x\to x_0, \tag{6.5.4} $$

则 $a_k=b_k\ (0\leqslant k\leqslant n)$。由此可用间接方法获取 Taylor 多项式。

**定理 6.5.3 (带 Lagrange 型余项的 Taylor 公式)** @284

设 $n\geqslant 0$，$f$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内有 $n+1$ 阶导数，$x_0\in(a,b)$，则对任何 $x\in[a,b]\ (x\neq x_0)$，存在介于 $x$ 与 $x_0$ 之间的 $\xi$，使

$$ f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^{k}+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}. \tag{6.5.6} $$

**引理 6.5.4 (Young 定理)** @285

设二元实函数 $f$ 在点 $(x_0,y_0)$ 的一个邻域内有偏导数，且 $f_x,f_y$ 均在 $(x_0,y_0)$ 可微，则

$$ f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0). $$

**引理 6.5.5 (方向导数与偏导数的关系)** @286

设 $k\geqslant 1$，$n$ 元函数 $f$ 在点 $\boldsymbol{x}_0$ 的一个邻域内 $k-1$ 阶可微，且 $f$ 的 $k-1$ 阶偏导函数均在 $\boldsymbol{x}_0$ 可微，则对任何 $\boldsymbol{\mu}\in S^{n-1}$ 有

$$ \frac{\partial^{k}f}{\partial\boldsymbol{\mu}^{k}}(\boldsymbol{x}_0)=\sum_{|\alpha|=k}\frac{k!}{\alpha!}\frac{\partial^{k}f}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0)\boldsymbol{\mu}^{\alpha}. \tag{6.5.9} $$

**定理 6.5.6 (多元 Taylor 公式，Lagrange 型余项)** @287

设 $m\geqslant 0$，$f$ 在区域 $\Omega$ 内 $m+1$ 阶可微，$\boldsymbol{x}_0,\boldsymbol{x}$ 及连接两点的线段均在 $\Omega$ 内，则存在 $\theta\in(0,1)$ 使

$$ f(\boldsymbol{x})=\sum_{k=0}^{m}\sum_{|\alpha|=k}\frac{1}{\alpha!}\frac{\partial^{k}f}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0)(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha}+\sum_{|\alpha|=m+1}\frac{1}{\alpha!}\frac{\partial^{m+1}f}{\partial\boldsymbol{x}^{\alpha}}\big(\boldsymbol{x}_0+\theta(\boldsymbol{x}-\boldsymbol{x}_0)\big)(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha}. \tag{6.5.11} $$

**定理 6.5.7 (多元 Taylor 公式，Peano 型余项)** @287

设 $m\geqslant 1$，$f$ 在区域 $\Omega$ 内 $m-1$ 阶可微，且所有 $m-1$ 阶偏导函数均在点 $\boldsymbol{x}_0$ 可微，则

$$ f(\boldsymbol{x})=\sum_{k=0}^{m}\sum_{|\alpha|=k}\frac{1}{\alpha!}\frac{\partial^{k}f}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0)(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha}+o\big(|\boldsymbol{x}-\boldsymbol{x}_0|^{m}\big),\quad \boldsymbol{x}\to\boldsymbol{x}_0. \tag{6.5.12} $$

**注 (多元展开的几点补充)** @288

当 $m=2$ 时 (6.5.12) 可写为 $f(\boldsymbol{x}_0+\boldsymbol{x})=f(\boldsymbol{x}_0)+f_{\boldsymbol{x}}(\boldsymbol{x}_0)\boldsymbol{x}+\frac{1}{2}\boldsymbol{x}^{\mathrm{T}}f_{\boldsymbol{x}\boldsymbol{x}}(\boldsymbol{x}_0)\boldsymbol{x}+o(|\boldsymbol{x}|^{2})$，由此可讨论极值点处的微分性质。唯一性（引理 6.5.2）可推广到多元；向量值函数不成立 Lagrange 型公式，但 Peano 型结果仍成立。

#### Lagrange 型插值多项式 @288

**例 6.5.1 (带导数条件的插值)** @288

设 $f$ 为 $[0,3]$ 上的实函数，在点 $1,2$ 处分别有两阶、一阶导数。证明满足

$$ P(0)=f(0);\quad P(1)=f(1),\ P'(1)=f'(1),\ P''(1)=f''(1);\quad P(2)=f(2),\ P'(2)=f'(2) \tag{6.5.18} $$

的不高于 $5$ 次的多项式 $P$ 存在唯一。方法：唯一性由 $P_1-P_2$ 被 $x(x-1)^{3}(x-2)^{2}$ 整除得出；存在性按重数逐次降低阶数、每次加修正项 $cQ_k(x)$ 归纳构造。

**定义 (Lagrange 型插值问题)** @289

寻找不高于 $n$ 次的多项式 $P$ 使

$$ P^{(j)}(x_k)=f^{(j)}(x_k),\quad 0\leqslant j\leqslant n_k,\quad k=0,1,\cdots,m, \tag{6.5.19} $$

其中 $m\geqslant 0$，$n_k\geqslant 0$，$n=\sum_{k=0}^{m}n_k-1\geqslant 1$。相应的 $P$ 称为 Lagrange 型插值多项式；用例 6.5.1 的思路可证其存在且唯一。

#### Runge 现象 @289

**注 (Runge 现象)** @290

即使 $f$ 非常光滑，节点数（即 $n+1$）增多也不一定能改善插值多项式逼近的精度。以 $f(x)=\dfrac{1}{1+5x^{2}},\ x\in[-1,1]$ 作 $n$ 等分插值，$n=4,6,8,10$ 时（图 6.7）端点附近振荡随 $n$ 增大而加剧。

#### 误差估计 @290

**引理 6.5.8 (带重数零点的 Rolle 定理)** @290

设 $m\geqslant 2$，$x_1<x_2<\cdots<x_m$ 是 $f$ 的零点，重数依次为 $n_1,\cdots,n_m$，$\sum_{k=1}^{m}n_k=n+1$。若 $f$ 在 $[x_1,x_m]$ 上连续、在 $(x_1,x_m)$ 内有 $n$ 阶导数，且在端点 $x_1,x_m$ 处分别有 $n_1-1$、$n_m-1$ 阶导数，则存在 $\xi\in(x_1,x_m)$ 使 $f^{(n)}(\xi)=0$。

**定理 6.5.9 (插值多项式的余项)** @291

设 $n\geqslant 1$，$\sum_{k=0}^{m}n_k=n+1$，$f$ 在 $[a,b]$ 上有 $n+1$ 阶导数，$a\leqslant x_0<x_1<\cdots<x_m\leqslant b$，$P$ 为满足 (6.5.19) 的 Lagrange 型插值多项式，则对任何 $x\in[a,b]$ 存在 $\xi\in[a,b]$ 使

$$ f(x)-P(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{k=0}^{m}(x-x_k)^{n_k}. \tag{6.5.22} $$

若 $\alpha=\min\{x,x_0\}<\beta=\max\{x,x_m\}$，则 $\xi$ 可在 $(\alpha,\beta)$ 内取到。

#### 一般插值问题 @291

**定义 (节点组、适应与插值函数)** @291

设 $E\subseteq\mathbb{R}^{n}$，$f$ 定义在 $E$ 上。$E\times\mathbb{N}^{n}$ 的非空有限子集 $J\equiv\{(\boldsymbol{x}_i,\alpha_i)\in E\times\mathbb{N}^{n}\mid 1\leqslant i\leqslant m\}$ 称为 $E$ 上的节点组；若各 $\dfrac{\partial^{|\alpha_i|}f}{\partial\boldsymbol{x}^{\alpha_i}}(\boldsymbol{x}_i)$ 存在，称 $f$ 与 $J$ 适应。若 $g:E\to\mathbb{R}$ 在各节点处满足同样的偏导数等式，称 $g$ 为 $f$ 对应于 $J$ 的插值函数；$g$ 为多项式时称插值多项式。

**构造 (插值问题 $P_{J,\Phi}$)** @292

取与 $J$ 适应且线性无关的有限函数族 $\Phi=\{\varphi_j\mid 1\leqslant j\leqslant k\}$（与 $J$ 适应的插值基）。所谓插值问题 $P_{J,\Phi}$：对与 $J$ 适应的 $f$，寻找 $a_1,\cdots,a_k$ 使 $g=\sum_{j=1}^{k}a_j\varphi_j$ 为 $f$ 对应于 $J$ 的插值函数。

**定理 6.5.10 (插值问题唯一解的充要条件)** @292

$P_{J,\Phi}$ 对任何与 $J$ 适应的 $f$ 都有唯一解的充要条件是 $k=m$ 且矩阵 $\left(\dfrac{\partial^{|\alpha_i|}\varphi_j}{\partial\boldsymbol{x}^{\alpha_i}}(\boldsymbol{x}_i)\right)$ 可逆。此时解 $g$ 由 (6.5.23) 的行列式方程唯一确定：

$$ \begin{vmatrix} f(\boldsymbol{x}) & \varphi_1(\boldsymbol{x}) & \cdots & \varphi_m(\boldsymbol{x})\\[2pt] \dfrac{\partial^{|\alpha_1|}f}{\partial\boldsymbol{x}^{\alpha_1}}(\boldsymbol{x}_1) & \dfrac{\partial^{|\alpha_1|}\varphi_1}{\partial\boldsymbol{x}^{\alpha_1}}(\boldsymbol{x}_1) & \cdots & \dfrac{\partial^{|\alpha_1|}\varphi_m}{\partial\boldsymbol{x}^{\alpha_1}}(\boldsymbol{x}_1)\\[2pt] \vdots & \vdots & & \vdots\\[2pt] \dfrac{\partial^{|\alpha_m|}f}{\partial\boldsymbol{x}^{\alpha_m}}(\boldsymbol{x}_m) & \dfrac{\partial^{|\alpha_m|}\varphi_1}{\partial\boldsymbol{x}^{\alpha_m}}(\boldsymbol{x}_m) & \cdots & \dfrac{\partial^{|\alpha_m|}\varphi_m}{\partial\boldsymbol{x}^{\alpha_m}}(\boldsymbol{x}_m) \end{vmatrix}=0. \tag{6.5.23} $$

**注 (最小二乘拟合)** @292

测量数据常有误差，强行要求插值函数在每个节点与 $f$ 的值相同易造成较大误差。取 $k<m$，使

$$ \sum_{i=1}^{m}\left|\sum_{j=1}^{k}a_j\frac{\partial^{\alpha_i}\varphi_j}{\partial\boldsymbol{x}^{\alpha_i}}(\boldsymbol{x}_i)-\frac{\partial^{\alpha_i}f}{\partial\boldsymbol{x}^{\alpha_i}}(\boldsymbol{x}_i)\right|^{2} $$

最小，是有效的改进方法。

#### 广义中值定理 @292

**注 (广义中值定理的范围)** @293

对由函数及其（高阶）导函数复合而成的表达式，断言存在一点使其为零的结果，统称广义中值定理。带 Lagrange 型余项的 Taylor 公式 (6.5.6)、(6.5.11) 与插值余项估计 (6.5.22) 都属于此列。

**注 (通用方法：微分不等式)** @293

利用介值性：待证等式不成立时会产生严格的微分不等式，若它与假设导出矛盾即证得等式，否则可举反例说明等式不成立。此思想本质是广义比较定理，对函数及其导数为非线性的情形（如例 6.4.3）尤适用。

**注 (线性情形 I)** @293

待证等式中 $\xi$ 出现在 $f$ 及其各阶导数里，关于 $f$ 的部分可写成 $(P(\mathrm{D})f)(\xi)$，$P$ 为多项式。若 $P$ 的零点 $\lambda_1,\cdots,\lambda_n$ 全为实数，可写成 $\big((\mathrm{D}-\lambda_1)\cdots(\mathrm{D}-\lambda_n)f\big)(\xi)$，据此引进辅助函数化为低阶广义中值定理；$P$ 有虚零点时难度较大，结论依赖于数据的特殊性。

**例 6.5.2 ($f''+f$ 的零点)** @293

设 $f$ 在 $\mathbb{R}$ 上两阶可导，$|f(x)|\leqslant 1$，且 $a=f^{2}(0)+[f'(0)]^{2}>1$，证明存在 $\xi\in\mathbb{R}$ 使 $f''(\xi)+f(\xi)=0$。方法：取 $F=f^{2}+|f'|^{2}$，证 $F$ 有大于 $1$ 的极值点；精确结论为 $|\xi|<2\arcsin\dfrac{1}{\sqrt{a}}$，该界随 $a$ 增大而减小且不超过 $\pi$，并是最佳结果。

**例 6.5.3 ($f''+f\geqslant 0$ 时区间长度下界)** @295

设 $f$ 在 $[a,b]$ 上连续可导、在 $(a,b)$ 内两阶可导，$f''+f\geqslant 0$，$f(a)=f(b)=0$。若存在 $x_0\in(a,b)$ 使 $f(x_0)>0$，则 $b-a\geqslant\pi$。方法一取 $g=f'\sin x-f\cos x$ 证其单增；方法二用 $\arcsin f(x)+x$ 的单调性与最值点估计。

**注 (线性情形 II)** @296

另一类线性情形：等式是 $f$ 在某些点的函数值或各阶导数值的线性组合，$\xi$ 只出现在最高阶导数中。它对应某个节点组下的插值多项式，将 $f$ 减去该多项式后用 Rolle 定理或引理 6.5.8 即可。例 6.5.4、6.5.5 是标准情形，例 6.5.6 是其退化形式，例 6.5.7 属其他情形。

**例 6.5.4 (两端点导数与三阶导数的等式)** @296

设 $f$ 在 $[a,b]$ 上可微、在 $(a,b)$ 内有三阶导数，则存在 $\xi\in(a,b)$ 使

$$ f(b)=f(a)+\frac{1}{2}(b-a)\big(f'(a)+f'(b)\big)-\frac{1}{12}(b-a)^{3}f'''(\xi). \tag{6.5.26} $$

方法：取满足 $P(a)=f(a),P(b)=f(b),P'(a)=f'(a),P'(b)=f'(b)$ 的三次插值多项式，对 $F=f-P$ 用引理 6.5.8。

**注 6.5.1 (插值多项式由行列式方程确定)** @297

对例 6.5.4 中由 (6.5.28) 确定的 $P$ 作说明：系数行列式

$$ \begin{vmatrix} 1 & a & a^{2} & a^{3}\\ 1 & b & b^{2} & b^{3}\\ 0 & 1 & 2a & 3a^{2}\\ 0 & 1 & 2b & 3b^{2} \end{vmatrix}=-(b-a)^{4}\neq 0, \tag{6.5.29} $$

故满足 (6.5.27) 的不高于三次的多项式唯一；将 (6.5.28) 左边按第一列展开得 $(P(a)-f(a))\cdot$ 该行列式 $=0$，即 $P(a)=f(a)$，其余条件同理。

**注 6.5.2 (插值多项式的简便算法)** @298

计算 $P$ 时可把 (6.5.28) 中的 $x^{k}$ 换成 $(x-a)^{k}$，或不失一般性地设 $a=0,b=1$；并可由 $f(x)$ 与 $P$ 的同一行列式表示直接写出 $f(x)-P(x)$。

**例 6.5.5 (中点值与端点二阶导数的等式)** @299

设 $f$ 在 $a,b$ 处有两阶导数、在 $(a,b)$ 内有四阶导数，则存在 $\xi\in(a,b)$ 使

$$ f\left(\frac{a+b}{2}\right)=\frac{f(a)+f(b)}{2}-\frac{f''(a)+f''(b)}{16}(b-a)^{2}+\frac{5f^{(4)}(\xi)}{384}(b-a)^{4}. \tag{6.5.30} $$

方法：取满足 $P(a)=f(a),P(b)=f(b),P\left(\frac{a+b}{2}\right)=f\left(\frac{a+b}{2}\right),P''(a)=f''(a),P''(b)=f''(b)$ 的四次多项式，对 $F=f-P$ 两次用 Rolle 定理与命题 6.4.4。

**例 6.5.6 (Simpson 型等式)** @299

设 $f$ 在 $[a,b]$ 上连续可导、在 $(a,b)$ 内有五阶导数，则存在 $\xi\in(a,b)$ 使

$$ f(b)=f(a)+\frac{b-a}{6}\left(f'(a)+f'(b)+4f'\left(\frac{a+b}{2}\right)\right)-\frac{(b-a)^{5}}{2880}f^{(5)}(\xi). \tag{6.5.33} $$

方法：原节点组对应的插值多项式不总唯一，改用含中点函数值与导数的六节点组，取五次插值多项式 $P$，再对 $F=f-P$ 用引理 6.5.8。

**例 6.5.7 ($\xi$ 只出现在三阶导数中的等式)** @300

设 $f$ 在 $[-2,2]$ 上连续、在 $(-2,2)$ 内三阶可导，则存在 $\xi\in(-2,2)$ 使

$$ f'''(\xi)=3\big(f(2)-f(-2)-2f'(-1)-2f'(1)\big). \tag{6.5.34} $$

方法：取满足 $P(-2)=f(-2),P'(-1)=f'(-1),P'(1)=f'(1),P(2)=f(2)$ 的三次多项式，$F=f-P$ 满足 (6.5.36)。此时 $F'$ 只有 $-1,1$ 两个零点，引理 6.5.8 不适用，改由 Darboux 定理反证（图 6.8），并用 $F'$ 的凸性与单调性导出矛盾。

### 6.6 Taylor展开式的计算及应用（p303–316）

**注 (直接法与间接法)** @303

若能方便地得到函数在某点各阶导数的表达式，可直接写出该点的 Taylor 公式，称为直接方法。若只考虑 Peano 型 Taylor 展开式，则由引理 6.5.2（系数唯一性）及其多元版本可用间接方法：代入、求导、求积分、比较系数。

**构造 (基本初等函数的 Maclaurin 展开式)** @303

$$ \mathrm{e}^{x}=\sum_{k=0}^{n}\frac{x^{k}}{k!}+o(x^{n}),\quad x\to 0, \tag{6.6.1} $$

$$ \sin x=\sum_{k=0}^{n}\frac{(-1)^{k}x^{2k+1}}{(2k+1)!}+o(x^{2n+2}),\quad x\to 0, \tag{6.6.2} $$

$$ \cos x=\sum_{k=0}^{n}\frac{(-1)^{k}x^{2k}}{(2k)!}+o(x^{2n+1}),\quad x\to 0, \tag{6.6.3} $$

$$ (1+x)^{\alpha}=\sum_{k=0}^{n}\binom{\alpha}{k}x^{k}+o(x^{n}),\quad x\to 0, \tag{6.6.4} $$

其中

$$ \binom{\alpha}{k}= \begin{cases} 1, & k=0,\\[4pt] \dfrac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!}, & k\geqslant 1. \end{cases} \tag{6.6.5} $$

**构造 ($\alpha=-\frac{1}{2}$ 的系数与 $1/\sqrt{1+x}$)** @303

当 $\alpha=-\frac{1}{2}$ 时 $\binom{-1/2}{k}=\dfrac{-\frac{1}{2}\left(-\frac{1}{2}-1\right)\cdots\left(-\frac{1}{2}-k+1\right)}{k!}=(-1)^{k}\dfrac{(2k-1)!!}{2^{k}k!}=(-1)^{k}\dfrac{(2k-1)!!}{(2k)!!}=(-1)^{k}\dfrac{\mathrm{C}_{2k}^{k}}{4^{k}}$，故

$$ \frac{1}{\sqrt{1+x}}=\sum_{k=0}^{n}(-1)^{k}\frac{\mathrm{C}_{2k}^{k}}{4^{k}}x^{k}+o(x^{n}),\quad x\to 0. \tag{6.6.6} $$

**构造 (由代入得到 $1/\sqrt{1-x^{2}}$ 的展开)** @303

在 (6.6.6) 中以 $-x^{2}$ 代替 $x$：

$$ \frac{1}{\sqrt{1-x^{2}}}=\sum_{k=0}^{n}\frac{\mathrm{C}_{2k}^{k}}{4^{k}}x^{2k}+o(x^{2n}),\quad x\to 0. \tag{6.6.7} $$

进一步算出下一项后可得 $O(x^{2n+2})$ 与更精细的余项形式

$$ \frac{1}{\sqrt{1-x^{2}}}=\sum_{k=0}^{n}\frac{\mathrm{C}_{2k}^{k}}{4^{k}}x^{2k}+o(x^{2n+1}),\quad x\to 0. \tag{6.6.8} $$

**引理 6.6.1 (Taylor 多项式与求导、积分)** @304

设 $f$ 在点 $x_0$ 有 $n+1$ 阶导数，且

$$ f(x)=\sum_{k=0}^{n+1}a_k(x-x_0)^{k}+o\big((x-x_0)^{n+1}\big),\quad x\to x_0, \tag{6.6.9} $$

$$ f'(x)=\sum_{k=0}^{n}b_k(x-x_0)^{k}+o\big((x-x_0)^{n}\big),\quad x\to x_0, \tag{6.6.10} $$

则 $b_k=(k+1)a_{k+1}\ (0\leqslant k\leqslant n)$。即 $f'$ 的 $n$ 阶 Taylor 多项式可由 $f$ 的 $n+1$ 阶 Taylor 多项式求导得到，反之由 $f'$ 的展开求积分得到 $f$ 的展开。

**构造 (由积分得到 $\arcsin x$ 与 $\ln(1+x)$ 的展开)** @304

注意到 $\arcsin x$ 在 $x=0$ 为零，由 (6.6.8) 积分得

$$ \arcsin x=\sum_{k=0}^{n}\frac{\mathrm{C}_{2k}^{k}}{4^{k}(2k+1)}x^{2k+1}+o(x^{2n+2}),\quad x\to 0. \tag{6.6.11} $$

由 $\dfrac{1}{1+x}=\sum\limits_{k=0}^{n}(-1)^{k}x^{k}+o(x^{n})$ 积分得

$$ \ln(1+x)=\sum_{k=0}^{n}\frac{(-1)^{k}}{k+1}x^{k+1}+o(x^{n+1}),\quad x\to 0. \tag{6.6.13} $$

**构造 ($\arctan x$ 的展开)** @305

由

$$ \frac{1}{1+x^{2}}=\sum_{k=0}^{n}(-1)^{k}x^{2k}+o(x^{2n+1}),\quad x\to 0 \tag{6.6.14} $$

积分得

$$ \arctan x=\sum_{k=0}^{n}\frac{(-1)^{k}}{2k+1}x^{2k+1}+o(x^{2n+2}),\quad x\to 0. \tag{6.6.15} $$

**例 6.6.1 ($\tan x$ 的 $n$ 阶 Taylor 展开式)** @305

计算 $\tan x$ 在点 $x_0\in\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$ 的 $n$ 阶 Taylor 展开式。方法：设 $\tan x=\sum_{k=0}^{n+1}a_k(x-x_0)^{k}+o((x-x_0)^{n+1})$，由 $y'=\sec^{2}x=1+y^{2}$ 及 $y^{2}$ 的展开比较系数，得 $a_{k+1}=\dfrac{1}{k+1}\sum\limits_{j=0}^{k}a_ja_{k-j}$。取 $x_0=0$ 时 $a_0=0,a_1=1$，归纳得 $a_{2k}=0$，

$$ a_{2k+1}=\frac{1}{2k+1}\sum_{j=0}^{k-1}a_{2j+1}a_{2k-2j-1},\quad k\geqslant 1, \tag{6.6.20} $$

$$ \tan x=x+\frac{1}{3}x^{3}+\frac{2}{15}x^{5}+\frac{17}{315}x^{7}+\frac{62}{2835}x^{9}+o(x^{10}),\quad x\to 0. \tag{6.6.22} $$

**例 6.6.2 ($\dfrac{\cos x}{(1+\sin x)^{2}}$ 的 $n$ 阶 Maclaurin 展开式)** @306

方法：由 $\left(\dfrac{1}{1+\sin x}\right)'=-\dfrac{\cos x}{(1+\sin x)^{2}}$ 及 $\displaystyle\int\frac{\mathrm{d}x}{1+\sin x}=\tan\left(\frac{x}{2}-\frac{\pi}{4}\right)+C$ 两次积分，借助 $\tan$ 的系数递推得 $c_{k+2}=-\dfrac{1}{2(k+2)}\sum\limits_{j=0}^{k+1}c_jc_{k+1-j}$（$c_0=1,c_1=-1$），原函数展开式的系数为 $(k+1)(k+2)c_{k+2}$。

**例 6.6.3 (由极限条件反求各阶导数)** @306

设 $f$ 在原点有三阶导数，且 $\lim\limits_{x\to 0}\left(\dfrac{\tan 2x}{x^{4}}+\dfrac{f(x)}{x^{3}}\right)=0$。求 $f(0),f'(0),f''(0),f'''(0)$ 及 $\lim\limits_{x\to 0}\dfrac{f(x)+2}{x^{2}}$。方法：把 $f(x)$ 写成 Taylor 展开、$\tan 2x$ 用 (6.6.22) 展开，按唯一性比较系数。结果 $f(0)=-2,\ f'(0)=0,\ f'''(0)=0$，而 $f''(0)$ 原书印作 $-16$，由所得展开 $f(x)=-2-\frac{8}{3}x^{2}+o(x^{3})$ 应为 $-\frac{16}{3}$；极限为 $-\dfrac{8}{3}$。

**例 6.6.4 (Leibniz 公式)** @307

设一元实函数 $f,g$ 在点 $x_0$ 有 $n$ 阶导数，用 Taylor 展开式计算 $(fg)^{(n)}(x_0)$。方法：写出 $f,g$ 的 $n$ 阶展开式相乘，比较 $x-x_0$ 的各次幂系数，得

$$ (fg)^{(n)}(x_0)=\sum_{j=0}^{n}\mathrm{C}_{n}^{j}f^{(j)}(x_0)g^{(n-j)}(x_0). $$

**例 6.6.5 (反函数的高阶导数)** @307

设 $y=y(x)$ 在 $x_0$ 有四阶导数，在 $x_0$ 附近满足 $x=f(y(x))$，$f$ 在 $y_0=y(x_0)$ 有四阶导数且 $f'(y_0)\neq 0$，计算 $y^{(k)}(x_0)\ (1\leqslant k\leqslant 4)$。方法：记 $A_k=\dfrac{y^{(k)}(x_0)}{k!}$，$a_k=\dfrac{f^{(k)}(y_0)}{k!}$，将 $x-x_0=\sum\limits_{k=1}^{4}a_k(y-y_0)^{k}+o((y-y_0)^{4})$ 按 $A_k$ 逐阶展开、比较 $(x-x_0)^{k}$ 的系数。结果

$$ y'(x_0)=\frac{1}{f'(y_0)},\qquad y''(x_0)=-\frac{f''(y_0)}{(f'(y_0))^{3}},\qquad y'''(x_0)=\frac{3(f''(y_0))^{2}-f'(y_0)f'''(y_0)}{(f'(y_0))^{5}}, $$

四阶导数同法可得。

**例 6.6.6 (无高阶导数假设下的反函数多项式逼近)** @308

设 $y=y(x)$ 定义在 $(-\delta,\delta)$ 上有反函数 $x=x(y)$，$y$ 在 $0$ 连续且 $y(0)=0$，又 $x=y+3y^{2}+4y^{3}+y^{4}+o(y^{4})\ (y\to 0)$。证明存在常数 $a_1,\cdots,a_4$ 使 $y=a_1x+a_2x^{2}+a_3x^{3}+a_4x^{4}+o(x^{4})$，并求出它们。方法：把反函数关系写成 $y=\dfrac{x}{1+3y+4y^{2}+y^{3}+o(y^{3})}$，逐次把低精度展开代入右端提升精度。结果 $a_1=1,\ a_2=-3,\ a_3=14,\ a_4=-76$。

**例 6.6.7 (隐函数的高阶导数)** @309

设 $y=y(x)$ 在 $x_0$ 有三阶导数，$y(x_0)=y_0$，$F(x,y(x))=0$，$F$ 在 $(x_0,y_0)$ 附近有三阶连续偏导数，$F_y(x_0,y_0)\neq 0$，计算 $y'(x_0),y''(x_0),y'''(x_0)$。方法：把 $F$ 在 $(x_0,y_0)$ 作二元 Taylor 展开，代入 $y$ 的展开后按 $x-x_0$ 的幂比较系数。结果（各偏导数均在 $(x_0,y_0)$ 取值）

$$ y'(x_0)=-\frac{F_x}{F_y},\qquad y''(x_0)=-\frac{F_{xx}F_y^{2}-2F_{xy}F_xF_y+F_{yy}F_x^{2}}{F_y^{3}}, $$

$y'''$ 由三次项系数同法得出。

**例 6.6.8 (导数的上确界估计)** @310

设 $f$ 为 $\mathbb{R}$ 上二阶可导的实函数，记 $M_0=\sup\limits_{x\in\mathbb{R}}|f(x)|$，$M_1=\sup\limits_{x\in\mathbb{R}}|f'(x)|$，$M_2=\sup\limits_{x\in\mathbb{R}}|f''(x)|$。若 $M_0,M_2<+\infty$，则 $M_1^{2}\leqslant 2M_0M_2$。方法：对 $x\pm y\ (y>0)$ 写带 Lagrange 余项的二阶 Taylor 公式，两式相减得 $|f'(x)|\leqslant\dfrac{M_0}{y}+\dfrac{M_2y}{2}$，再对 $y>0$ 取最小值。

**注 6.6.1 (Landau 不等式)** @311

若只用 (6.6.37) 或 (6.6.38) 之一，得 $|f'(x)|\leqslant\dfrac{2M_0}{y}+\dfrac{M_2y}{2}$，从而只有较弱的 $M_1^{2}\leqslant 4M_0M_2$，此即 Landau（兰道）不等式。一般地，中间阶导数的上确界可被低阶与高阶导数的上确界控制（习题 6.6.A 第 10 题）。

**例 6.6.9 (用 Taylor 展开计算极限)** @311

计算 $\lim\limits_{x\to 0}\dfrac{\sin(\arctan x)-\arctan(\sin x)}{x^{7}}$。方法：先展开内层 $\arctan x$、$\sin x$ 至所需阶，再代入外层 $\sin$、$\arctan$ 的展开式逐层复合，均展到 $x^{7}$：

$$ \sin(\arctan x)=x-\frac{x^{3}}{2}+\frac{3}{8}x^{5}-\frac{5}{16}x^{7}+o(x^{7}),\qquad \arctan(\sin x)=x-\frac{x^{3}}{2}+\frac{3}{8}x^{5}-\frac{83}{240}x^{7}+o(x^{7}), $$

故极限为 $\dfrac{83}{240}-\dfrac{5}{16}=\dfrac{1}{30}$。

**例 6.6.10 (组合恒等式)** @312

设 $n\geqslant 0$，证明

$$ \sum_{k=0}^{n}\mathrm{C}_{2k}^{k}\mathrm{C}_{2n-2k}^{n-k}=4^{n}. \tag{6.6.39} $$

方法：把 $\dfrac{1}{\sqrt{1-x}}=\sum\limits_{k=0}^{n}\dfrac{\mathrm{C}_{2k}^{k}}{4^{k}}x^{k}+o(x^{n})$ 两边平方，与 $\dfrac{1}{1-x}=\sum\limits_{k=0}^{n}x^{k}+o(x^{n})$ 比较 $x^{n}$ 的系数。

**例 6.6.11 (用展开式解组合计数问题)** @312

(1) 从 $1,2,\cdots,10$ 中有重复地取 $4$ 个数、不计顺序，不同取法有几种？(2) 各位数字之和为 $48$ 的十进制八位数有多少个？(3) 满足 $X_1+\cdots+X_9=100$ 且 $X_1,X_2,X_3$ 除以 $3$ 的余数依次为 $0,1,2$ 的非负整数解组有多少个？方法：把每种取法对应为某个多项式展开式中指定次幂的系数，再用 $(1-x)^{-m}$ 的展开与合并同类项计算。结果依次为 $715$、$1657545$、$12971173842$。

## 第7章 微分问题

### 7.1 隐函数存在定理（p319–325）

**定理 7.1.1 (实值隐函数存在定理)** @319

设 $\Omega\subseteq\mathbb{R}^n$ 为区域，$F:\Omega\times(a,b)\to\mathbb{R}$ 连续可微，$F(x_0,y_0)=0$，$F_y(x_0,y_0)\neq 0$。则存在 $\delta>0$、$\eta>0$，使对任何 $x\in B_\delta(x_0)$ 存在唯一的 $y=\varphi(x)\in(y_0-\eta,y_0+\eta)$ 满足 $F(x,\varphi(x))=0$；$\varphi$ 在 $B_\delta(x_0)$ 内连续可微，且

$$ \varphi_x(x)=-\frac{F_x(x,\varphi(x))}{F_y(x,\varphi(x))},\qquad \forall x\in B_\delta(x_0). \tag{7.1.1} $$

**注 7.1.1 (唯一性的范围)** @320

唯一性基于把 $\varphi$ 的取值限制在 $y_0$ 的一个邻域内；范围放大后唯一性可失效，故不能说 $F(x,y)=0$ 在 $x_0$ 附近唯一确定隐函数。例如 $x^2+y^2-4=0$ 在 $(\sqrt{2},\sqrt{2})$ 附近有 $y=\pm\sqrt{4-x^2}$ 两支。又若 $F$ 有更高阶连续偏导数，由 (7.1.1) 与链式法则知 $\varphi$ 也有相应高阶偏导数。

**定理 7.1.2 (向量值隐函数存在定理)** @320

设 $\Omega\subseteq\mathbb{R}^n$、$D\subseteq\mathbb{R}^m$ 为区域，$F:\Omega\times D\to\mathbb{R}^m$ 连续可微，$F(x_0,y_0)=0$，$\det F_y(x_0,y_0)\neq 0$。则存在 $\delta>0$、$\eta>0$，使对任何 $x\in B_\delta(x_0)$ 存在唯一的 $y=\varphi(x)\in B_\eta(y_0)$ 满足 $F(x,\varphi(x))=0$；$\varphi$ 在 $B_\delta(x_0)$ 内连续可微，且

$$ \varphi_x(x)=-\left(F_y(x,\varphi(x))\right)^{-1}F_x(x,\varphi(x)),\qquad \forall x\in B_\delta(x_0). \tag{7.1.8} $$

#### 曲面的切平面 @323

**命题 (n-1 维曲面的切向量)** @323

设 $n\geqslant 2$，$\Omega$ 是 $\mathbb{R}^n$ 中的区域，$F:\Omega\to\mathbb{R}$ 连续可微，$F_x(x)\neq 0\ (\forall x\in\Omega)$，$F(x_0)=0$。曲面 $F=0$ 上过 $x_0$ 的 $C^1$ 曲线 $\tau$ 满足 $F_x(x_0)\tau'(0)=0$，即切向量与 $\nabla F(x_0)$ 垂直；反之，任一与 $\nabla F(x_0)$ 垂直的非零向量 $e$ 都是某条这样的曲线在 $x_0$ 处的切向量。

**定义 (切平面与法向量)** @324

过点 $x_0$ 且与 $\nabla F(x_0)$ 垂直的超平面称为曲面 $F=0$ 在点 $x_0$ 的切平面；$\nabla F(x_0)$ 称为曲面在该点的法向量。

**注 7.1.2 (曲面上点的连通性)** @324

上述讨论还表明：在 $x_0$ 附近，曲面上的任一点 $x_1$ 均可用曲面上的连续可微曲线与 $x_0$ 相连。这一事实对后面讨论有约束情形的极值问题有帮助。

**命题 (低维曲面的切向量)** @324

设 $n>m\geqslant 1$，$\Omega$ 是 $\mathbb{R}^n$ 中的区域，$F=(F_1,F_2,\cdots,F_m):\Omega\to\mathbb{R}^m$ 连续可微且 $F_x$ 满秩，$F(x_0)=0$。则 $n-m$ 维曲面 $F=0$ 上过 $x_0$ 的曲线的切线均与 $m$ 个线性无关的法向量 $\nabla F_j(x_0)\ (j=1,\cdots,m)$ 垂直；反之，与这些法向量垂直的单位向量都是某条曲面曲线的切向量。

#### 压缩映射原理 @324

**定理 7.1.3 (压缩映射原理)** @324

设 $(X,\rho)$ 为完备度量空间，$T:X\to X$ 满足

$$ \rho(T(x),T(y))\leqslant k\rho(x,y),\qquad \forall x,y\in X, \tag{7.1.15} $$

其中 $k\in(0,1)$ 为常数，则 $T$ 有唯一的不动点。

### 7.2 极值问题（p326–335）

**注 (最值存在性与强制条件)** @326

紧集上连续的实函数必有最大值与最小值；最大值问题可化归为最小值问题。非紧集上需补充条件，例如 $f\in C(\mathbb{R}^n)$ 满足强制条件

$$ \lim_{x\to\infty}f(x)=+\infty, \tag{7.2.1} $$

则 $f$ 在 $\mathbb{R}^n$ 上有最小值。

#### 无条件极值 @326

**定理 7.2.1 (一阶必要条件)** @326

设实值函数 $f$ 在点 $x_0$ 取到极值，且 $f$ 在点 $x_0$ 可微，则 $\nabla f(x_0)=0$。满足 $\nabla f(x_0)=0$ 的点称为 $f$ 的驻点。

**定理 7.2.2 (二阶必要条件)** @326

设 $n$ 元实函数 $f$ 在点 $x_0$ 取到极小值，$f$ 在 $x_0$ 的一个邻域内可微，其一阶偏导函数均在点 $x_0$ 可微，则 $f_{xx}(x_0)$ 半正定。

**定理 7.2.3 (严格极小值的充分条件)** @326

设 $n$ 元实函数 $f$ 在点 $x_0$ 的一个邻域内可微，其一阶偏导函数均在点 $x_0$ 可微。若 $f_x(x_0)=0$ 且 $f_{xx}(x_0)$ 正定，则 $f$ 在点 $x_0$ 取得严格极小值。

**定理 7.2.4 (极小值的充分条件)** @327

设 $n$ 元实函数 $f$ 在点 $x_0$ 的一个邻域内二阶可微。若 $f_x(x_0)=0$ 且 $f_{xx}(x)$ 在点 $x_0$ 的一个邻域内半正定，则 $f$ 在点 $x_0$ 取得极小值。

**例 7.2.1 (三角形域上的值域)** @327

讨论 $f(x,y)=4x^3-8x^2y+16xy^2-33x-48y$ 在 $D=\{(x,y)\mid 0\leqslant y\leqslant x\leqslant 3\}$ 上的值域。方法：三条边界上分别化为一元函数，求驻点与端点；内部解 $f_x=f_y=0$ 得驻点 $(2,5/4)$；比较全部候选值。结论：值域为 $[-84,81]$。

**例 7.2.2 (含参一元极值证不等式)** @328

证明 $yx^y(1-x)<\mathrm{e}^{-1}\ (\forall x\in(0,1),\ y>0)$。错误证明把 $y\to+\infty$ 处的“边界值”当作零；实际上应计算 $\limsup_{y\to+\infty}\sup_{0<x<1}f(x,y)=\mathrm{e}^{-1}$，且 $f$ 在 $(0,0)$ 无定义。正确做法：固定 $y>0$，$f$ 作为 $x$ 的函数在 $\bar x=y/(y+1)$ 取最大值

$$ f(\bar x,y)=\left(1-\frac{1}{y+1}\right)^{y+1}<\mathrm{e}^{-1}, $$

再由 $f(0,y)=f(1,y)=0$ 得结论。

#### 最小二乘法与线性拟合 @329

**构造 (线性拟合问题)** @329

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}^m$，已知数据 $\{(x_j,f(x_j))\mid 1\leqslant j\leqslant N\}$ 与函数族 $\{\varphi_j:E\to\mathbb{R}^m\mid 1\leqslant j\leqslant k\}$，希望用其线性组合拟合 $f$，即求 $\alpha=(\alpha_1,\cdots,\alpha_k)$ 使

$$ f(x_j)\approx\sum_{i=1}^{k}\alpha_i\varphi_i(x_j)=\Phi(x_j)\alpha,\qquad j=1,2,\cdots,N, \tag{7.2.7} $$

其中 $\Phi=(\varphi_1,\varphi_2,\cdots,\varphi_k)$。通常 $N\gg k$，逐点严格相等一般做不到，故需刻画两端接近的程度。

**命题 (最小二乘解的惟一性)** @330

取性能指标

$$ F(\alpha)=\sum_{j=1}^{N}\left|f(x_j)-\Phi(x_j)\alpha\right|^2,\qquad \forall\alpha\in\mathbb{R}^k. \tag{7.2.8} $$

若 $\Phi(x_j)\alpha\neq 0\ (\forall\alpha\neq 0,\ 1\leqslant j\leqslant N)$，则 $F$ 具有强制性，$F_{\alpha\alpha}=2\sum_{j=1}^{N}\Phi(x_j)^{\mathrm{T}}\Phi(x_j)$ 正定，故 $F$ 严格凸、最小值点惟一，由正规方程

$$ F_\alpha(\bar\alpha)\equiv 2\sum_{j=1}^{N}\left(\Phi(x_j)\bar\alpha-f(x_j)\right)^{\mathrm{T}}\Phi(x_j)=0 \tag{7.2.11} $$

确定，即

$$ \bar\alpha=\left(\sum_{j=1}^{N}\Phi(x_j)^{\mathrm{T}}\Phi(x_j)\right)^{-1}\sum_{j=1}^{N}\Phi(x_j)^{\mathrm{T}}f(x_j). \tag{7.2.12} $$

**注 (性能指标的选取)** @330

把 $F$ 取为关于 $\alpha$ 的二次函数，是因为它同时保证：可微性（可用导数研究）、强制性（最小值存在）、严格凸性（驻点与最小值点唯一）；且 $F_\alpha(\bar\alpha)=0$ 是线性方程组，$\bar\alpha$ 易于求解。

**注 (最小二乘法的适用范围)** @330

要点是拟合函数关于待定系数线性，而各项 $\varphi_j$ 不必线性，例如可用 $\alpha\mathrm{e}^{x}+\beta x^2+\gamma\sin x$ 拟合 $f(x)$。某些关于系数非线性的情形可经变换化为线性，如用 $\alpha\mathrm{e}^{\beta x}$ 拟合 $f$ 可转化为用 $\ln\alpha+\beta x$ 拟合 $\ln f$。

#### 条件极值，Lagrange 乘子法 @331

**定义 (约束极小值点)** @331

设 $\Omega\subseteq\mathbb{R}^n$ 为区域，$f:\Omega\to\mathbb{R}$，$G:\Omega\to\mathbb{R}^m\ (m<n)$。若 $G(x_0)=0$ 且存在 $\delta>0$ 使

$$ f(x)\geqslant f(x_0),\qquad \forall x\in\{y\in\Omega\mid G(y)=0\}\cap B_\delta(x_0), $$

则称 $x_0$ 为 $f$ 在约束条件 $G=0$ 下的极小值点。

**定理 7.2.5 (Lagrange 乘子，一阶必要条件)** @331

设 $n$ 元实函数 $f$ 在 $B_\delta(x_0)$ 内可微，向量值函数 $G:B_\delta(x_0)\to\mathbb{R}^m$ 连续可微。若 $x_0$ 是 $f$ 在约束 $G=0$ 下的极小值点且 $G_x(x_0)$ 满秩，则存在 $\lambda\in\mathbb{R}^m$ 使

$$ f_x(x_0)+\lambda^{\mathrm{T}}G_x(x_0)=\left.\left(\frac{\partial}{\partial x}\left(f(x)+\lambda^{\mathrm{T}}G(x)\right)\right)\right|_{x=x_0}=0. \tag{7.2.13} $$

**构造 (Lagrange 乘子法)** @331

引入 $F(x)=f(x)+\lambda^{\mathrm{T}}G(x)$，则 $f$ 在约束 $G=0$ 下的极值点满足关于 $x_0$ 与 $\lambda$ 的方程组

$$ \begin{cases} F_x(x_0)=0,\\[2pt] G(x_0)=0. \end{cases} \tag{7.2.14} $$

其中 $\lambda$ 称为乘子，用 (7.2.14) 寻找极值点的方法称为 Lagrange 乘子法。

**定理 7.2.6 (约束极值的二阶必要条件)** @331

设在 $B_\delta(x_0)$ 内 $n$ 元实函数 $f$ 可微且一阶偏导函数均在 $x_0$ 可微，$G=(G_1,\cdots,G_m):B_\delta(x_0)\to\mathbb{R}^m$ 有连续的二阶偏导函数。若 $x_0$ 是 $f$ 在约束 $G=0$ 下的极小值点且 $G_x(x_0)$ 满秩，则存在 $\lambda=(\lambda_1,\cdots,\lambda_m)\in\mathbb{R}^m$ 使 (7.2.13) 成立，且对任何 $e\perp G_x(x_0)$ 有

$$ e^{\mathrm{T}}\left(f_{xx}(x_0)+\sum_{k=1}^{m}\lambda_k\frac{\partial^2G_k}{\partial x^2}(x_0)\right)e\geqslant 0. \tag{7.2.15} $$

**定理 7.2.7 (严格极小值的充分条件)** @332

设在 $B_\delta(x_0)$ 内 $n$ 元实函数 $f$ 与 $G=(G_1,\cdots,G_m):B_\delta(x_0)\to\mathbb{R}^m$ 有连续的二阶偏导函数。若 $G(x_0)=0$，$G_x(x_0)$ 满秩，且存在 $\lambda$ 使 (7.2.13) 成立、对任何 $e\perp G_x(x_0)$ 有

$$ e^{\mathrm{T}}\left(f_{xx}(x_0)+\sum_{k=1}^{m}\lambda_k\frac{\partial^2G_k}{\partial x^2}(x_0)\right)e>0, \tag{7.2.16} $$

则 $x_0$ 是 $f$ 在约束 $G=0$ 下的严格极小值点。

**定理 7.2.8 (极小值的充分条件)** @332

设在 $B_\delta(x_0)$ 内 $f$ 与 $G=(G_1,\cdots,G_m)$ 有连续的二阶偏导函数。若 $G(x_0)=0$，$G_x(x_0)$ 满秩，存在 $\lambda$ 使 (7.2.13) 成立，且在 $B_\delta(x_0)$ 内 $f_{xx}(x)+\sum_{k=1}^{m}\lambda_k\dfrac{\partial^2G_k}{\partial x^2}(x)$ 半正定，则 $x_0$ 是 $f$ 在约束 $G=0$ 下的极小值点。

#### 矩阵的诱导范数 @332

**例 7.2.3 (对称矩阵的 Rayleigh 商)** @333

设 $A$ 为 $n$ 阶实对称矩阵。证明存在常数 $\lambda,\Lambda$ 使

$$ \lambda|x|^2\leqslant x^{\mathrm{T}}Ax\leqslant\Lambda|x|^2,\qquad \forall x\in\mathbb{R}^n, \tag{7.2.17} $$

且存在非零的 $x_1,x_2$ 使

$$ x_1^{\mathrm{T}}Ax_1=\lambda|x_1|^2,\qquad x_2^{\mathrm{T}}Ax_2=\Lambda|x_2|^2, \tag{7.2.18} $$

进一步 $Ax_1=\lambda x_1$，$Ax_2=\Lambda x_2$。方法：$F(x)=x^{\mathrm{T}}Ax$ 在单位球面 $S^{n-1}$ 上取到最大值 $\Lambda$ 与最小值 $\lambda$，再用定理 7.2.5。结论：$\lambda,\Lambda$ 分别是 $A$ 的最小、最大特征值。

**定义 (矩阵的诱导范数)** @333

对 $A\in\mathbb{R}^{m\times n}$，定义

$$ \|A\|=\max_{x\in S^{n-1}}|Ax|, $$

它定义了 $\mathbb{R}^{m\times n}$ 中的一个范数，且

$$ \begin{aligned} |Ax|&\leqslant\|A\|\,|x|,&& \forall x\in\mathbb{R}^n, \tag{7.2.21}\\ \|AB\|&\leqslant\|A\|\cdot\|B\|.&& \tag{7.2.22} \end{aligned} $$

**命题 (诱导范数的性质)** @334

成立

$$ \|A\|=\|A^{\mathrm{T}}\|=\sqrt{\|A^{\mathrm{T}}A\|}=\sqrt{\Lambda_{A^{\mathrm{T}}A}}, \tag{7.2.24} $$

其中 $\Lambda_{A^{\mathrm{T}}A}$ 为半正定阵 $A^{\mathrm{T}}A$ 的最大特征值。对 $n$ 阶半正定对称阵 $C$ 有 $\|C\|=\Lambda_C$。$\|A\|$ 与 $A$ 的分量绝对值最大值可互相控制；它虽与其他范数等价，但满足乘积不等式 (7.2.22)，这是其优点。

### 7.3 常系数线性微分方程（p336–346）

#### 一阶常系数线性微分方程组 @336

**构造 (一阶常系数线性方程组的常数变易公式)** @336

设 $A$ 为 $n$ 阶常系数方阵，$I$ 为 $\mathbb{R}$ 中的区间，$f:I\to\mathbb{R}^n$ 有原函数，考虑一阶常系数线性微分方程组

$$y'(x)=Ay(x)+f(x). \tag{7.3.1}$$

形式上左乘 $\mathrm{e}^{-xA}$ 得 $\left(\mathrm{e}^{-xA}y(x)\right)'=\mathrm{e}^{-xA}f(x)$，积分即得常数变易公式

$$y(x)=\mathrm{e}^{xA}\int \mathrm{e}^{-xA}f(x)\,\mathrm{d}x+\mathrm{e}^{xA}C. \tag{7.3.3}$$

**定义 (矩阵指数函数)** @336

$$\mathrm{e}^{A}=\sum_{k=0}^{\infty}\frac{A^{k}}{k!}. \tag{7.3.4}$$

由 $\|A^{k}\|\leqslant\|A\|^{k}\ (k\geqslant0)$，级数绝对收敛，故 $\mathrm{e}^{A}$ 对任意方阵有定义。

**命题 (矩阵指数的代数性质)** @336

$$A\mathrm{e}^{A}=\mathrm{e}^{A}A, \tag{7.3.5}$$

$$\mathrm{e}^{(s+t)A}=\mathrm{e}^{sA}\mathrm{e}^{tA},\quad s,t\in\mathbb{R}. \tag{7.3.6}$$

（后者由 Cauchy 乘积的性质得到。）

**命题 (矩阵指数函数的导数)** @337

$$(\mathrm{e}^{xA})'=A\mathrm{e}^{xA}. \tag{7.3.7}$$

由此立得 (7.3.2) 与 (7.3.3) 式。

#### 高阶常系数线性微分方程 @337

**定义 (n 阶常系数线性微分方程)** @337

设 $n\geqslant1$，$J$ 为区间，$f:J\to\mathbb{C}$ 连续，$a_0,a_1,\cdots,a_n$ 为复常数且 $a_0\neq0$。方程

$$a_0y^{(n)}(x)+a_1y^{(n-1)}(x)+\cdots+a_ny(x)=f(x),\quad x\in J \tag{7.3.8}$$

称为 $n$ 阶常系数线性微分方程。若 $f\equiv0$，则方程变为

$$a_0y^{(n)}(x)+a_1y^{(n-1)}(x)+\cdots+a_ny(x)=0,\quad x\in J, \tag{7.3.9}$$

称为 $n$ 阶常系数齐次线性微分方程；若 $f\not\equiv0$，则 (7.3.8) 称为 $n$ 阶常系数非齐次线性微分方程。

**引理 7.3.1 (非齐次方程两特解之差)** @337

若 $y_1$ 是方程 (7.3.8) 的一个特解，则 $y_2$ 也是 (7.3.8) 的特解的充要条件是 $y=y_1-y_2$ 是齐次方程 (7.3.9) 的解。

**构造 (特征多项式与算子分解)** @337

记 $P(\lambda)=a_0\lambda^n+a_1\lambda^{n-1}+\cdots+a_n$，则 (7.3.8) 即 $P(\mathrm{D})y=f$。若

$$P(\lambda)=a_0\prod_{k=1}^{m}(\lambda-\lambda_k)^{n_k}\equiv a_0\prod_{k=1}^{n}(\lambda-\mu_k), \tag{7.3.10}$$

其中 $\lambda_1,\cdots,\lambda_m$ 为 $P$ 的两两不同零点，$n_1+\cdots+n_m=n$，则求解 (7.3.8) 可转化为解 $n$ 个一阶线性方程。

**定理 7.3.2 (初值问题的存在唯一性)** @337

设 $f:I\to\mathbb{C}$ 连续，$x_0\in I$，则方程 (7.3.8) 满足初值条件

$$y^{(k)}(x_0)=y_k,\quad k=0,1,\cdots,n-1 \tag{7.3.11}$$

的解存在唯一。

**引理 7.3.3 (一阶方程的特解公式)** @338

设 $k\geqslant0$ 为整数，$\mu_2\neq\mu_1$，则方程

$$y'(x)-\mu_2y(x)=x^{k}\mathrm{e}^{\mu_1x} \tag{7.3.15}$$

的通解为

$$y(x)=C\mathrm{e}^{\mu_2x}-\mathrm{e}^{\mu_1x}\sum_{j=0}^{k}\frac{k!}{(k-j)!(\mu_2-\mu_1)^{j+1}}x^{k-j}. \tag{7.3.16}$$

若 $\mu_1=\mu_2=\mu$，则通解为

$$y(x)=C\mathrm{e}^{\mu x}+\frac{1}{k+1}x^{k+1}\mathrm{e}^{\mu x}. \tag{7.3.17}$$

**定理 7.3.4 (齐次方程的通解)** @339

齐次方程 (7.3.9) 的通解为

$$y(x)=\sum_{k=1}^{m}\left(C_{k,1}+C_{k,2}x+\cdots+C_{k,n_k}x^{n_k-1}\right)\mathrm{e}^{\lambda_kx}, \tag{7.3.18}$$

其中 $C_{k,j}\ (1\leqslant j\leqslant n_k;\ 1\leqslant k\leqslant m)$ 为任意常数。

**注 (算子 $\frac{1}{P(\mathrm{D})}$ 的含义)** @340

对非零多项式 $P$，$\frac{1}{P(\mathrm{D})}f$ 表示 $P(\mathrm{D})y=f$ 的一个特解。不同算法所得之差必是 $P(\mathrm{D})y=0$ 的解，故它本质上表示一个函数集：集合中任两元之差为齐次方程的解。

**定理 7.3.5 (算子法的基本性质)** @340

设所涉复值函数有足够阶导数，$P$ 为非零复系数多项式，则在相差齐次方程 $P(\mathrm{D})y=0$ 一解的意义下：

(i) 对任意常数 $\alpha,\beta$，

$$\frac{1}{P(\mathrm{D})}(\alpha f+\beta g)=\alpha\frac{1}{P(\mathrm{D})}f+\beta\frac{1}{P(\mathrm{D})}g; \tag{7.3.19}$$

(ii) 若 $P_1,P_2$ 为多项式，$P=P_1P_2$，则

$$\frac{1}{P(\mathrm{D})}f=\frac{1}{P_1(\mathrm{D})}\left(\frac{1}{P_2(\mathrm{D})}f\right)=\frac{1}{P_2(\mathrm{D})}\left(\frac{1}{P_1(\mathrm{D})}f\right); \tag{7.3.20}$$

(iii) 若 $Q$ 为多项式，则

$$\frac{1}{P(\mathrm{D})}Q(\mathrm{D})f=Q(\mathrm{D})\frac{1}{P(\mathrm{D})}f; \tag{7.3.21}$$

(iv) 若 $P_1,P_2,P_3,Q_1,Q_2,Q_3$ 为多项式（分式不必既约）

$$\frac{Q_1(\lambda)}{P_1(\lambda)}=\frac{Q_2(\lambda)}{P_2(\lambda)}+\frac{Q_3(\lambda)}{P_3(\lambda)},$$

而 $P$ 是 $P_1,P_2,P_3$ 的公倍式，则

$$\frac{1}{P_1(\mathrm{D})}Q_1(\mathrm{D})f=\frac{1}{P_2(\mathrm{D})}Q_2(\mathrm{D})f+\frac{1}{P_3(\mathrm{D})}Q_3(\mathrm{D})f; \tag{7.3.22}$$

(v) 对任何复常数 $\lambda$，

$$\frac{1}{P(\mathrm{D})}\left(\mathrm{e}^{\lambda x}f(x)\right)=\mathrm{e}^{\lambda x}\frac{1}{P(\mathrm{D}+\lambda)}f(x). \tag{7.3.23}$$

**定理 7.3.5 (vi) (逆运算化为求导运算)** @341

在相差齐次方程 $P(\mathrm{D})y=0$ 的一个解的意义下，设 $R$ 是次数不超过 $m$ 的多项式，$P(0)\neq0$，且 $\frac{1}{P}$ 的 $m$ 阶 Maclaurin 展开式为

$$\frac{1}{P(t)}=\sum_{k=0}^{m}\alpha_kt^{k}+o(t^{m}),\quad t\to0, \tag{7.3.24}$$

则

$$\frac{1}{P(\mathrm{D})}R(x)=\sum_{k=0}^{m}\alpha_k\mathrm{D}^{k}R(x). \tag{7.3.25}$$

这一性质把求导的逆运算化为求导运算。

**定义 (特征方程与特征根)** @341

$P(\lambda)=0$ 称为方程 (7.3.8) 或 (7.3.9) 的特征方程，其解称为特征根。求解齐次方程的关键在于求特征方程的全部根。

**例 7.3.1 (单重实特征根)** @341

求 $y''(x)-2y'(x)-3y(x)=x^{2}\mathrm{e}^{2x}$ 的通解。特征根为 $-1,3$，齐次通解 $C_1\mathrm{e}^{-x}+C_2\mathrm{e}^{3x}$；用 (7.3.23) 与 (7.3.25) 取 $P(\mathrm{D}+2)=(\mathrm{D}-1)(\mathrm{D}+3)$，得特解

$$y^{*}(x)=-\mathrm{e}^{2x}\left(\frac{x^{2}}{3}+\frac{4x}{9}+\frac{14}{27}\right),$$

通解为两者之和。

**例 7.3.2 (重根与复根)** @342

求 $y^{(5)}-y^{(4)}-y'+y=(x^{4}+3x+1)\mathrm{e}^{x}$ 的通解。特征方程 $(\lambda-1)^{2}(\lambda+1)(\lambda^{2}+1)=0$，特征根 $1$（二重）、$-1$、$\pm\mathrm{i}$，齐次通解为

$$y(x)=(C_1x+C_2)\mathrm{e}^{x}+C_3\mathrm{e}^{-x}+C_5\sin x+C_6\cos x.$$

对 $\mathrm{e}^{x}$ 平移算子后用 (7.3.25)，得特解 $\mathrm{e}^{x}\left(\dfrac{x^{6}}{120}-\dfrac{3x^{5}}{40}+\dfrac{5x^{4}}{16}-\dfrac{x^{3}}{2}-\dfrac{x^{2}}{4}\right)$，通解为两者之和。

**例 7.3.3 (指数乘三角函数)** @342

求 $y''(x)-y(x)=x^{2}\mathrm{e}^{2x}\cos3x$ 的通解。特征根 $-1,1$，齐次通解 $C_1\mathrm{e}^{-x}+C_2\mathrm{e}^{x}$。将右端视为 $x^{2}\mathrm{e}^{(2+3\mathrm{i})x}$ 的实部，用 (7.3.23) 平移、再用 (7.3.25) 展开，特解为

$$\mathrm{e}^{2x}\left(-\frac{x^{2}}{30}+\frac{2x}{25}-\frac{113}{6750}\right)\cos3x+\mathrm{e}^{2x}\left(\frac{x^{2}}{15}-\frac{x}{225}-\frac{92}{3375}\right)\sin3x.$$

**构造 (高阶方程化为一阶方程组)** @343

记 $z_k(x)=y^{(k)}(x)\ (k=0,1,\cdots,n-1)$，则 (7.3.8) 化为

$$z'(x)=Az(x)+f(x), \tag{7.3.29}$$

其中 $z=(y,y',\cdots,y^{(n-1)})^{\mathrm{T}}$，$f=(0,\cdots,0,f)^{\mathrm{T}}$，而

$$A=\begin{pmatrix}0&1&0&\cdots&0\\0&0&1&\cdots&0\\\vdots&\vdots&\vdots&&\vdots\\0&0&0&\cdots&1\\-\frac{a_n}{a_0}&-\frac{a_{n-1}}{a_0}&-\frac{a_{n-2}}{a_0}&\cdots&-\frac{a_1}{a_0}\end{pmatrix}. \tag{7.3.31}$$

**命题 (初值问题解的矩阵表示)** @344

设 $y^{*}$ 是 (7.3.8) 的特解，记 $y_k^{*}=(y^{*})^{(k)}(x_0)\ (0\leqslant k\leqslant n-1)$，$z_0=(y_0-y_0^{*},\cdots,y_{n-1}-y_{n-1}^{*})^{\mathrm{T}}$，则 (7.3.8) 满足 (7.3.11) 的解为

$$y(x)=y^{*}(x)+\left\langle \mathrm{e}^{(x-x_0)A}z_0,e_1\right\rangle. \tag{7.3.32}$$

**构造 (方程组化为高阶方程)** @344

对 (7.3.29) 中一般的常系数矩阵 $A$ 及足够光滑的 $f$，设 $P(\lambda)=\det(\lambda I-A)$ 为 $A$ 的特征多项式，由 Cayley–Hamilton 定理 $P(A)=0$，于是

$$P(\mathrm{D})z=P(A)z+g=g, \tag{7.3.33}$$

其中 $g$ 是由 $f$ 的各阶导数与 $A$ 确定的已知函数；$f\equiv0$ 时它成为齐次方程 $P(\mathrm{D})z=0$。关于 $z$ 的每个分量都得到一个 $n$ 阶常系数线性方程。

**注 ($\mathrm{e}^{xA}$ 的分量与特征根)** @344

$\mathrm{e}^{xA}$ 的各分量是形如 $x^{k}\mathrm{e}^{\lambda_jx}$ 的函数的线性组合，其中 $\lambda_j$ 是 $A$ 的 $n_j$ 重特征值，$k$ 取 $0,1,\cdots,n_j-1$。但 $x^{n_j-1}\mathrm{e}^{\lambda_jx}$ 未必出现在 $\mathrm{e}^{xA}$ 的表达式中；求显式解等价于求出特征方程的所有根。

### 7.4 导数的其他应用（p347–352）

#### Newton 切线法 @347

**构造 (二分法)** @347

若实函数 $f$ 在 $[a,b]$ 上连续且 $f(a)f(b)\leqslant0$，则 $f$ 在 $[a,b]$ 内有零点。反复把区间二分并保留使 $f$ 变号的一半，得一列单调下降的区间 $\{[a_n,b_n]\}$，满足 $f(a_n)f(b_n)\leqslant0$ 且

$$b_n-a_n=\frac{b-a}{2^{n}},$$

故零点 $\xi$ 与 $a_n$（或 $b_n$）的误差不超过 $\dfrac{b-a}{2^{n}}$。当 $b-a=1$ 时，要使误差小于 $10^{-7}$ 需 $n>23$，精度较低。

**构造 (Newton 迭代格式)** @347

设 $f$ 在区间 $I$ 内连续可微，$x^{*}$ 是 $f$ 在 $I$ 中的零点。由 $0=f(x^{*})\approx f(x_0)+f'(x_0)(x^{*}-x_0)$ 得 $x^{*}\approx x_0-\dfrac{f(x_0)}{f'(x_0)}$；一般地令

$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)},\quad n=0,1,2,\cdots \tag{7.4.1}$$

（迭代中若能保持 $x_n\in I$）。$x_{n+1}$ 是 $y=f(x)$ 过 $(x_n,f(x_n))$ 的切线与 $x$ 轴的交点，故称切线法或 Newton 迭代法。

**注 (切线法收敛则收敛到零点)** @347

若 $\{x_n\}$ 收敛到 $\xi\in I$，且 $|f'(x)|$ 在 $I$ 上有正下界，则 $f(\xi)=0$。这给出了计算 $f$ 零点近似值的一个方法。

**定理 7.4.1 (Newton 法的收敛性与误差估计)** @348

设实函数 $f$ 在 $[a,b]$ 上有连续的二阶导数，$f(a)<0<f(b)$，$f',f''$ 均在 $[a,b]$ 上恒正。令 $x_0=b$，$x_{n+1}$ 由 (7.4.1) 定义（$n\geqslant0$），则

(i) $\{x_n\}$ 单调下降收敛到 $f$ 在 $(a,b)$ 内唯一的零点 $x^{*}$；

(ii) 记 $m=\min\limits_{x\in[a,b]}f'(x)$，$M=\max\limits_{x\in[a,b]}f''(x)$，则

$$|x_{n+1}-x^{*}|\leqslant\frac{M}{2m}|x_n-x^{*}|^{2},\quad n\geqslant0. \tag{7.4.2}$$

**注 (平方收敛)** @348

满足 (7.4.2) 的收敛数列 $\{x_n\}$ 称为平方收敛的，它趋于极限的速度非常快。对 $f',f''$ 在区间上保持恒正或恒负的其他情形，有完全类似的结果。

**例 7.4.1 (用切线法计算倒数)** @349

设 $c>0$，取 $f(x)=\dfrac{1}{x}-c$。$f'$ 在 $(0,+\infty)$ 上为负、$f''$ 为正，取 $x_0>0$ 使 $cx_0\leqslant1$，则求 $c$ 的倒数的迭代为

$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}=x_n(2-cx_n),\quad n\geqslant0, \tag{7.4.3}$$

其中没有除法。又

$$0\leqslant\frac{1}{c}-x_{n+1}=c\left(\frac{1}{c}-x_n\right)^{2},\quad n\geqslant0. \tag{7.4.4}$$

记 $\delta=\dfrac{1}{c}-x_0$，$\alpha=c\delta\in[0,1)$，则 $\left|x_n-\dfrac{1}{c}\right|=\alpha^{2^{n}-1}\delta$；取 $c\in[1,10]$、$x_0=0.1$ 时 $\left|x_n-\dfrac{1}{c}\right|\leqslant0.9^{2^{n}}$，$n=9$ 时已小于 $3.74\times10^{-24}$。

#### 平面曲线的曲率 @349

**定义 (曲率半径与曲率)** @349

设 $y=f(x)$ 在 $x_0$ 附近有连续的二阶导数。若圆周 $(x-x_c)^{2}+(y-y_c)^{2}=R^{2}$ 过点 $(x_0,f(x_0))$，且 $y=f(x)$ 在 $x_0$ 处的二阶 Taylor 多项式等于该圆周所确定隐函数 $y=g(x)$ 在 $x_0$ 处的二阶 Taylor 多项式，则称曲线在 $(x_0,f(x_0))$ 处的曲率半径为 $R$、曲率为 $\dfrac{1}{R}$。若 $f$ 在 $x_0$ 处的二阶 Taylor 多项式是线性函数，则称该处曲率为 $0$。

**命题 (曲率的计算公式)** @350

记 $y_0=f(x_0)$，则前述曲率半径 $R>0$ 存在当且仅当方程组

$$\begin{cases}(x_0-x_c)^{2}+(y_0-y_c)^{2}=R^{2},\\ f'(x_0)=g'(x_0)\equiv-\dfrac{x_0-x_c}{y_0-y_c},\\ f''(x_0)=g''(x_0)\equiv-\dfrac{R^{2}}{(y_0-y_c)^{3}}\end{cases} \tag{7.4.5}$$

有解。当 $f''(x_0)\neq0$ 时有解，且

$$R=\frac{\left(1+|f'(x_0)|^{2}\right)^{\frac{3}{2}}}{|f''(x_0)|}, \tag{7.4.6}$$

$$K=\frac{|f''(x_0)|}{\left(1+|f'(x_0)|^{2}\right)^{\frac{3}{2}}}. \tag{7.4.7}$$

上式也适用于曲率为零的情形；曲线表为 $x=\varphi(y)$ 或参数形式时可有类似公式。

#### 一元实函数的草图 @350

**定义 (拐点)** @350

设 $f$ 在点 $x_0$ 附近连续。若存在 $\delta_0>0$，使 $f$ 在 $[x_0-\delta_0,x_0]$ 上为凸（凹）函数、在 $[x_0,x_0+\delta_0]$ 上为凹（凸）函数，则称 $(x_0,f(x_0))$ 为 $f$ 的拐点。$f$ 有一阶导数时，$(x_0,f(x_0))$ 为拐点当且仅当 $f'$ 在 $x_0$ 两侧的单调性相反；有两阶导数时当且仅当 $f''$ 在两侧符号相反，特别地 $f''(x_0)=0$。

**注 (拐点的两种说法)** @350

一般教材所指的拐点是函数图像上的点 $(x_0,f(x_0))$，而不是其横坐标 $x_0$；但也有教材所指拐点为横坐标。

**定义 (渐近线)** @350

若存在常数 $a,b$ 使 $\lim\limits_{x\to+\infty}(f(x)-ax-b)=0$（或 $x\to-\infty$），则称 $y=ax+b$ 为 $f$ 当 $x\to+\infty$（或 $x\to-\infty$）时的渐近线。$y=ax+b$ 为渐近线当且仅当

$$a=\lim_{x\to+\infty}\frac{f(x)}{x},\qquad b=\lim_{x\to+\infty}(f(x)-ax). \tag{7.4.8}$$

若 $\lim\limits_{x\to x_0^{+}}f(x)=\infty$（或 $x\to x_0^{-}$），则称 $x=x_0$ 为 $f$ 的铅直渐近线。

**例 7.4.2 (函数作图)** @350

作 $f(x)=\sqrt[3]{\dfrac{x^{5}}{(x-1)(x+2)}}$ 的示意图。$x=-2,1$ 处无定义，二者均为铅直渐近线；由

$$f'(x)=\frac{x^{\frac{2}{3}}\left(3x^{2}+4x-10\right)}{3(x-1)^{\frac{4}{3}}(x+2)^{\frac{4}{3}}},\quad x\neq-2,1, \tag{7.4.9}$$

$$f''(x)=\frac{4\left(4x^{2}-5x+10\right)}{9x^{\frac{1}{3}}(x-1)^{\frac{7}{3}}(x+2)^{\frac{7}{3}}},\quad x\neq-2,0,1 \tag{7.4.10}$$

得驻点 $-\dfrac{2+\sqrt{34}}{3},0,\dfrac{\sqrt{34}-2}{3}$，其中首、末二者分别为极大值点与极小值点；结合 $f''$ 的符号表可知 $(0,0)$ 为拐点；又 $\lim\limits_{x\to\infty}\dfrac{f(x)}{x}=1$，$\lim\limits_{x\to\infty}(f(x)-x)=-\dfrac{1}{3}$，故有斜渐近线 $y=x-\dfrac{1}{3}$。

> 本书尚未录入习题。
