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

#### 习题（p20–21）

**习题 A-1** @20

设 $a_0,a_1,\cdots,a_n$ 为复常数，且对任何 $x\in\mathbb{R}$ 成立 $a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0=0$。证明：$a_0=a_1=\cdots=a_n=0$。

**习题 A-2** @20

试构造区间 $(0,1)$ 到 $[0,1]$ 的一个双射。

**习题 A-3** @20

说明以下映射为有理数集到整数集的单射：

$$T(q)=\begin{cases} (m+n)^2+n, & q=\dfrac{n}{m},\ m,n\text{ 为既约正整数},\\[6pt] 0, & q=0,\\[6pt] -(m+n)^2-n, & q=-\dfrac{n}{m},\ m,n\text{ 为既约正整数}. \end{cases}$$

**习题 A-4** @20

证明代数数集是可列集。

**习题 A-5** @20

证明：存在常数 $A>0$ 使得对于任何整数 $q$ 和正整数 $p$，成立

$$\left|\sqrt{3}-\frac{q}{p}\right|>\frac{A}{p^2}.$$

**习题 B-1** @20

设 $P$ 为首项系数不为零的 $n$ 次复系数多项式，$x_1$ 是它的一个零点。则存在首项系数不为零的 $n-1$ 次多项式 $Q$ 使得

$$P(x)=(x-x_1)Q(x).$$

**习题 B-2** @20

设 $a_0,a_1,\cdots,a_n$ 为复常数，$a_n\neq0$。证明：多项式

$$P(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$$

至多有 $n$ 个复零点（含重数）。

**习题 B-3** @21

证明 Viète（韦达）定理：设 $a_n\neq0$，$x_1,x_2,\cdots,x_n$ 为

$$P(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$$

的 $n$ 个复零点（含重根），则对于 $1\leqslant k\leqslant n$，成立

$$\sum_{1\leqslant m_1<m_2<\cdots<m_k\leqslant n}\prod_{j=1}^{k}x_{m_j}=(-1)^k\frac{a_{n-k}}{a_n}.$$

**习题 B-4** @21

称关于 $x_1,x_2,\cdots,x_n$ 的 $m$ 次 $n$ 元多项式 $R(x_1,x_2,\cdots,x_n)$ 是可轮换的，如果对任何 $1\leqslant k<j\leqslant n$，将 $R(x_1,x_2,\cdots,x_n)$ 中的 $x_k,x_j$ 分别替换成 $x_j,x_k$ 后多项式保持不变。证明：

（1）若 $R(x_1,x_2,\cdots,x_n)$ 是可轮换的一次多项式，则它是 $x_1+x_2+\cdots+x_n$ 的常数倍。

（2）若 $R(x_1,x_2,\cdots,x_n)$ 是可轮换的二次多项式，则有常数 $C_1,C_2$，使得

$$R(x_1,x_2,\cdots,x_n)\equiv C_1(x_1^2+x_2^2+\cdots+x_n^2)+C_2\sum_{1\leqslant i<j\leqslant n}x_ix_j.$$

（3）归纳证明，若 $R(x_1,x_2,\cdots,x_n)$ 是可轮换的 $k$ 次多项式，而 $x_1,x_2,\cdots,x_n$ 是某首项系数不为零的 $n$ 次有理系数多项式的零点，则 $R(x_1,x_2,\cdots,x_n)$ 为有理数。

**习题 B-5** @21

设 $P,Q$ 分别是 $m,n$ 阶首项系数为 $1$ 的有理系数多项式：

$$P(x)=\prod_{k=1}^{m}(x-x_k),\qquad Q(x)=\prod_{k=1}^{n}(x-y_k).$$

证明：

（1）多项式 $R(x)=\prod_{k=1}^{m}\prod_{j=1}^{n}(x-x_k-y_j)$ 是有理系数多项式。

（2）多项式 $S(x)=\prod_{k=1}^{m}\prod_{j=1}^{n}(x-x_ky_j)$ 是有理系数多项式。

**习题 B-6** @21

证明 Liouville 定理 1.1.8。

**习题 B-7** @21

证明一个复数是代数数当且仅当它的实部和虚部都是代数数。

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

#### 习题（p24）

**习题 A-1** @24

在有关讲座中，项武义教授给出了图 1.3（图中 $a=AB$，$b=AC$，$a'=DB'=b-a$，$b'=DE=a$）。从中可见，当 $a,b$ 依次是正五边形的边长和对角线长时，$b-a$ 和 $a$ 是一个更小的正五边形的边长和对角线长。试以此说明正五边形的边长和对角线长不可公度。

**习题 A-2** @24

结合图 1.4 说明等腰直角三角形直角边边长和斜边长不可公度（图中注记：若 $c^2=2a^2$，则 $(2a-c)^2=2(c-a)^2$）。

**习题 B-1** @24

对于正整数 $n,m$，考察 $\dfrac{m}{n}$ 的十进制小数表示中循环节的长度有何特点。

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

#### 习题（p32–33）

**习题 A-1** @32

设 $(X,+,\cdot,\leqslant)$ 是有序域，并用 $0^*,1^*$ 表示 $X$ 的零元和单位元。一般地，$n^*=n1^*$。我们可以证明 $X$ 中成立加法消去律：设 $\alpha,\beta,\gamma\in X$，满足条件 P：$\alpha+\gamma=\beta+\gamma$，则

$$\alpha\overset{(A3)}{=}\alpha+0^*\overset{(A4)}{=}\alpha+(\gamma+(-\gamma))\overset{(A1)}{=}(\alpha+\gamma)+(-\gamma)\overset{\text{条件 P}}{=}(\beta+\gamma)+(-\gamma)\overset{(A1)}{=}\beta+(\gamma+(-\gamma))=\beta+0^*=\beta.$$

类似地证明：

（1）若 $\alpha\geqslant\beta$，则 $\alpha+\gamma\geqslant\beta+\gamma$，且等号当且仅当 $\alpha=\beta$ 时取到。

（2）$\alpha>0^*$ 当且仅当 $-\alpha<0^*$。

（3）若 $\alpha\gamma=\beta\gamma$，且 $\gamma\neq0^*$，则 $\alpha=\beta$。

（4）$\alpha^2\geqslant0^*$，且等号当且仅当 $\alpha=0^*$ 时成立。特别地，$1^*>0^*$。

（5）$\alpha>0^*$ 当且仅当 $1/\alpha>0^*$。

（6）设 $\alpha>0^*$，$\beta>\gamma$，则 $\alpha\beta>\alpha\gamma$。

**习题 A-2** @33

设 $(X,+,\cdot,\leqslant)$ 是一个全序域，$\alpha\in X$ 满足 $\alpha\geqslant0$ 以及 $\forall\varepsilon>0$，成立 $\alpha<\varepsilon$。证明 $\alpha=0$。

**习题 B-1** @33

对于有序域 $(X,+,\cdot,\leqslant)$，是否一定有 Archimedes 性？

**习题 B-2** @33

设 $(X,+,\cdot,\leqslant)$ 是一个全序域，$\alpha\in X$ 满足 $\alpha\geqslant0$ 以及对 $X$ 中任何的正有理数 $p$ 成立 $\alpha<p$。问是否一定有 $\alpha=0$？

这里正有理数即形为 $m1^*/(n1^*)$ 的元，其中 $1^*$ 为乘法单位元，$m,n$ 为正整数。

**习题 B-3** @33

证明所有（复）代数数组成的集合是一个域。

**习题 B-4** @33

设 $(X,+,\cdot)$ 是一个以实数域 $\mathbb{R}$ 为子域的域，满足如下条件：

（i）存在元 $A\in X\setminus\mathbb{R}$。

（ii）对于 $X$ 中的任一元素 $V$，都存在 $a,b\in\mathbb{R}$，使得 $V=a+bA$。

证明：存在 $B\in X$ 使得 $B^2=-1$。进一步，对 $X$ 中的任一元素 $V$，都存在 $a,b\in\mathbb{R}$，使得 $V=a+bB$。

本题结论相当于说，以实数域作为子域的“二数”域一定是复数域。

**习题 B-5** @33

证明：不存在以 $\mathbb{R}$ 为子域的“三数”域。即不存在 $\mathbb{R}^3$ 中的满足

$$(x_1,y_1,z_1)+(x_2,y_2,z_2)=(x_1+x_2,y_1+y_2,z_1+z_2) \tag{1.3.5}$$

以及

$$(x_1,0,0)\cdot(x_2,0,0)=(x_1x_2,0,0)$$

的加法 $+$ 和乘法 $\cdot$，使得 $(\mathbb{R}^3,+,\cdot)$ 成为一个域。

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

#### 习题（p44–46）

**习题 A-1** @44

Rudin 在其《数学分析原理》（见 [19]）一书中使用了变换

$$q=p+\frac{2-p^2}{p+2}=\frac{2+2p}{p+2}.$$

验证：

（i）若 $p>0$，且 $p^2<2$，则 $q>p$ 且 $q^2<2$；

（ii）若 $p>0$，且 $p^2>2$，则 $0<q<p$ 且 $q^2>2$。

**习题 A-2** @45

试求使变换

$$q=p+\frac{2-p^2}{ap+b}$$

具有习题 1 中性质（i）—（ii）的所有有理数对 $(a,b)$。

**习题 A-3** @45

证明无理数在实数集中的稠密性：对任何 $x\in\mathbb{R}$，以及 $\varepsilon>0$，存在无理数 $y$ 使得 $|y-x|<\varepsilon$。

**习题 A-4** @45

设 $a>0$，而 $n$ 为正整数。证明：$\min\{a,1\}\leqslant a^{\frac{1}{n}}\leqslant\max\{a,1\}$。

**习题 A-5** @45

设 $p,q>1$ 满足 $\dfrac{1}{p}+\dfrac{1}{q}=1$，$a,b>0$。利用 (1.4.14) 式证明 Young（杨）不等式：

$$ab\leqslant\frac{1}{p}a^p+\frac{1}{q}b^q.$$

**习题 A-6*** @45

设 $I$ 是一个非空指标集，对 $I$ 中每一个元 $\alpha$，都对应两个实数 $x_\alpha$ 以及 $y_\alpha$。我们习惯将 $\sup\{x_\alpha\mid\alpha\in I\}$ 和 $\inf\{x_\alpha\mid\alpha\in I\}$ 写成 $\sup\limits_{\alpha\in I}x_\alpha$ 和 $\inf\limits_{\alpha\in I}x_\alpha$。证明：在广义实数系中，

（1）$\inf\limits_{\alpha\in I}(-x_\alpha)=-\sup\limits_{\alpha\in I}x_\alpha$。

（2）对以下所列的每一个不等式，若其两端在广义实数系中都有意义，则该不等式成立：

$$\inf_{\alpha\in I}x_\alpha+\inf_{\alpha\in I}y_\alpha\leqslant\inf_{\alpha\in I}(x_\alpha+y_\alpha)\leqslant\sup_{\alpha\in I}x_\alpha+\inf_{\alpha\in I}y_\alpha\leqslant\sup_{\alpha\in I}(x_\alpha+y_\alpha)\leqslant\sup_{\alpha\in I}x_\alpha+\sup_{\alpha\in I}y_\alpha.$$

（3）若 $x_\alpha>0$（$\forall\alpha\in I$），并在这种情形规定 $\dfrac{1}{0}=+\infty$，则有

$$\sup_{\alpha\in I}\frac{1}{x_\alpha}=\frac{1}{\inf_{\alpha\in I}x_\alpha}.$$

（4）设 $x_\alpha>0,y_\alpha>0$（$\forall\alpha\in I$）。对以下所列的每一个不等式，若其两端在广义实数系中都有意义，则该不等式成立：

$$\inf_{\alpha\in I}x_\alpha\inf_{\alpha\in I}y_\alpha\leqslant\inf_{\alpha\in I}(x_\alpha y_\alpha)\leqslant\sup_{\alpha\in I}x_\alpha\inf_{\alpha\in I}y_\alpha\leqslant\sup_{\alpha\in I}(x_\alpha y_\alpha)\leqslant\sup_{\alpha\in I}x_\alpha\sup_{\alpha\in I}y_\alpha.$$

**习题 B-1** @45

对于 $a>0$ 以及有理数 $\dfrac{m}{n}$，其中 $m,n$ 为既约整数，$n>0$。当 $m\neq1$ 时，定义

$$a^{\frac{m}{n}}=(a^m)^{\frac{1}{n}}.$$

自然，当 $m=1$ 时，上式也成立。进一步，当 $n=2k+1$ 为奇数时，定义

$$(-a)^{\frac{m}{2k+1}}=(-1)^ma^{\frac{m}{2k+1}}.$$

下设 $a,b>0$，且 $p,q$ 为有理数，证明：

（1）$(a^p)^q=a^{pq}$。

（2）$a^pa^q=a^{p+q}$。

（3）$a^pb^p=(ab)^p$。

（4）若 $a>1$，$p>0$，则 $a^p>1$。

（5）当 $a>1$ 时，$a^p$ 关于 $p\in\mathbb{Q}$ 严格单增。

（6）设 $a>1$，证明：对于任何 $b\in\mathbb{R}$，成立 $\sup\{a^p\mid p<b\}=\inf\{a^p\mid p>b\}$。

**习题 B-2** @46

设 $a\geqslant1$，且 $b$ 为无理数，定义

$$a^b=\sup\{a^p\mid p\leqslant b\ \text{且}\ p\ \text{为有理数}\}.$$

证明：当 $b$ 为有理数时上式也成立。进一步，当 $0<a<1$ 时，定义 $a^b=(a^{-1})^{-b}$。

**习题 B-3** @46

设 $a,b>0$，且 $x,y\in\mathbb{R}$，证明：

（1）$(a^x)^y=a^{xy}$。

（2）$a^xa^y=a^{x+y}$。

（3）$a^xb^x=(ab)^x$。

（4）若 $a>1$，$x>0$，则 $a^x>1$。

（5）若 $a>1$，则 $a^x$ 关于 $x\in\mathbb{R}$ 严格单增。

（6）若 $0<a<1$，则 $a^x$ 关于 $x\in\mathbb{R}$ 严格单减。

**习题 B-4** @46

设 $a>0$，$a\neq1$，$b>0$，证明有唯一的实数 $x$ 满足 $a^x=b$。该实数称为以 $a$ 为底以 $b$ 为真数的对数，记作 $\log_a b$。在底 $a$ 明确的情况下，可以简写为 $\log b$。$\log_{10}b$ 记作 $\lg b$，称为常用对数，$\log_e b$ 记作 $\ln b$，称为自然对数，其中常数 $\mathrm{e}$ 由 (2.4.8) 式定义。

**习题 B-5** @46

设 $a,b,x>0$，$a\neq1$，$b\neq1$。证明：

$$\log_a x=\frac{\log_b x}{\log_b a}.$$

**习题 B-6** @46

证明：当 $a>1$ 时，$\log_a x$ 关于 $x>0$ 严格单增。当 $0<a<1$ 时，$\log_a x$ 关于 $x>0$ 严格单减。

**习题 B-7** @46

设 $a,x,y>0$，$a\neq1$，证明：$\log_a(xy)=\log_a x+\log_a y$。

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

#### 习题（p53）

**习题 A-1** @53

证明：具有最小上界性的有序域一定具有 Archimedes 性。

**习题 B-1** @53

试在 Cantor 用 Cauchy 列构造实数的基础上，建立上确界存在定理、Cauchy 准则（参见定理 2.4.8）等。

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

#### 习题（p67）

**习题 A-1** @67

用定义证明

$$\lim_{n\to+\infty}\frac{3n^3+4n^2-100}{2n^3-9n-11}=\frac32.$$

**习题 A-2*** @67

用定义证明

$$\lim_{n\to+\infty}\lg\left(1+\frac1n\right)=0.$$

**习题 B-1** @67

证明：$\lim\limits_{n\to+\infty}a_n=0$ 的充要条件是存在单调下降且无正下界的正数列 $\{\omega_n\}$，使得 $\forall n\geqslant1$ 成立 $|a_n|\leqslant\omega_n$。

**习题 B-2** @67

设 $0\leqslant p\leqslant k-1$，求

$$\lim_{n\to+\infty}\frac{\mathrm{C}_{kn}^{p}+\mathrm{C}_{kn}^{p+k}+\cdots+\mathrm{C}_{kn}^{p+(n-1)k}}{2^{kn}}.$$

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

#### 习题（p74–75）

**习题 A-1*** @74

证明：$\{a_n\}$ 的极限为 $L$ 当且仅当 $\{a_{2n}\}$ 与 $\{a_{2n+1}\}$ 的极限为 $L$，其中 $L$ 为有限数、$+\infty$、$-\infty$ 或 $\infty$。

**习题 A-2** @74

设 $p$ 为有理数，证明

$$\lim_{n\to+\infty}\frac{(n+1)^p-n^p}{n^{p-1}}=p.$$

**习题 A-3** @74

证明定理 2.2.5。

**习题 A-4** @74

设 $x_1=a$，$x_2=b$，$x_{n+2}=\dfrac12(x_n+x_{n+1})$（$n=1,2,\cdots$）。试证明 $\{x_n\}$ 收敛，并求其极限。

提示：计算数列的通项公式，或利用例题 2.2.3。

**习题 A-5** @74

设 $\{x_n\}$ 满足

$$\lim_{n\to+\infty}x_n\sum_{k=1}^{n}x_k^2=1.$$

证明：

$$\lim_{n\to+\infty}\sqrt[3]{3n}\,x_n=1.$$

**习题 A-6** @74

设 $a$ 和 $d$ 是给定的正数。对于 $n=1,2,3,\cdots$，由等差数列 $a,a+d,\cdots,a+(n-1)d$ 形成算术平均 $A_n$ 和几何平均 $G_n$，试求

$$\lim_{n\to+\infty}\frac{G_n}{A_n}.$$

**习题 A-7** @74

令 $a_{n,k}=\dfrac{k}{n-k+1}$（$n\geqslant k\geqslant1$）。证明：

(1) 对于固定的 $k\geqslant1$，$\{a_{n,k}\}$ 是无穷小。

(2) $A_n=\prod\limits_{k=1}^{n}a_{n,k}$ 不是无穷小。

**习题 A-8*** @74

设 $E\subseteq\mathbb{R}$ 为非空集。证明：存在 $E$ 中点列 $\{x_k\}$ 使得 $\lim\limits_{k\to+\infty}x_k=\sup E$，这里 $\sup E$ 可以是 $+\infty$。

注：对于 $f:D\to\mathbb{R}$，满足 $\lim\limits_{k\to+\infty}f(x_k)=\sup\limits_{x\in D}f(x)$（$\inf\limits_{x\in D}f(x)$）的 $D$ 中的点列 $\{x_k\}$ 称为 $f$ 在 $D$ 上的极大化序列（极小化序列）。

**习题 B-1** @74

（Toeplitz（特普利茨）定理）设有无穷下三角形矩阵 $(t_{nm})_{n\geqslant m}$：

$$\begin{pmatrix} t_{11} & & & \\ t_{21} & t_{22} & & \\ t_{31} & t_{32} & t_{33} & \\ \vdots & \vdots & \vdots & \ddots \end{pmatrix}$$

满足下列条件：

(i) 每一列元素趋于零，即 $\lim\limits_{n\to+\infty}t_{nm}=0$。

(ii) 各行元素的绝对值之和有界，即 $\forall n\in\mathbb{Z}_+$，

$$|t_{n1}|+|t_{n2}|+\cdots+|t_{nn}|\leqslant K<+\infty.$$

记 $y_n=t_{n1}x_1+t_{n2}x_2+\cdots+t_{nn}x_n$。证明：

(i) 若 $\lim\limits_{n\to+\infty}x_n=0$，则 $\lim\limits_{n\to+\infty}y_n=0$。

(ii) 记 $T_n=t_{n1}+t_{n2}+\cdots+t_{nn}$。若 $\lim\limits_{n\to+\infty}T_n=1$，且 $\lim\limits_{n\to+\infty}x_n=a$ 有限，则 $\lim\limits_{n\to+\infty}y_n=a$。

**习题 B-2** @75

试考察 Stolz 定理和 Toeplitz 定理的关系。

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

#### 习题（p84）

**习题 A-1*** @84

设 $E\subset\mathbb{R}$ 为非空的有界闭集。证明 $E$ 有最大最小值，即 $\sup E\in E$，$\inf E\in E$。

**习题 A-2** @84

（距离的等价定义）。在定义 2.3.3 中，由 (ii)—(iii) 可以得到：

(iii′) 对任何 $x,y\in X$，成立 $d(x,z)\leqslant d(y,x)+d(y,z)$。

证明：(i)—(iii) 与 (i)，(iii′) 等价。

**习题 A-3** @84

设 $E$ 为 $\mathbb{R}$ 中的无理点全体。证明 $\overline{E}=\mathbb{R}$。

**习题 A-4** @84

称 $\mathbb{R}^n$ 中各分量均为有理数的点为有理点。证明 $\mathbb{R}^n$ 中有理点全体的闭包为 $\mathbb{R}^n$。

**习题 B-1** @84

设 $E\subseteq\mathbb{R}^n$。证明存在 $E$ 的至多可列的子集 $F$，使得 $\overline{F}\supseteq E$。

**习题 B-2** @84

设 $E$ 为 $\mathbb{R}^n$ 中闭集，证明存在集合 $F$ 使得 $F$ 的导集为 $E$。

**习题 B-3** @84

下表穷举了集合的内部、导集、边界和闭包的内部、导集、边界和闭包。请证明每一格中的结果，对于不等式的情形，举出等式成立以及不成立的例子。进一步，思考能否得出其他的关系式。

| 集合 | 内部 | 导集 | 边界 | 闭包 || --- | --- | --- | --- | --- || $E^\circ$ | $(E^\circ)^\circ=E^\circ$ | $(E^\circ)'=\overline{E^\circ}$ | $\partial(E^\circ)\subseteq\partial E\cap E'$ | $\overline{E^\circ}\subseteq E'$ || $E'$ | $(E')^\circ=\overline{E}^\circ\supseteq E^\circ$ | $(E')'\subseteq E'$ | $\partial(E')\subseteq\partial E\cap E'$ | $\overline{E'}=E'$ || $\partial E$ | $(\partial E)^\circ=(\overline{E}\cap\overline{\complement E})^\circ$ | $(\partial E)'\subseteq\partial E\cap E'$ | $\partial(\partial E)\subseteq\partial E$ | $\overline{\partial E}=\partial E$ || $\overline{E}$ | $(\overline{E})^\circ\supseteq E^\circ$ | $(\overline{E})'=E'$ | $\partial(\overline{E})\subseteq\partial E$ | $\overline{(\overline{E})}=\overline{E}$ |

**习题 B-4** @84

设 $X$ 为线性空间，称映射 $\langle\cdot,\cdot\rangle:X\times X\to\mathbb{R}$ 为 $X$ 上的内积，如果它满足：对任何 $x,y,z\in X$ 以及 $\alpha\in\mathbb{R}$，

(1) 非负性。$\langle x,x\rangle\geqslant0$，且等号当且仅当 $x=0$ 时成立。

(2) 线性性。$\langle x,y+z\rangle=\langle x,y\rangle+\langle x,z\rangle$。

(3) 关于数乘线性。$\langle\alpha x,y\rangle=\alpha\langle x,y\rangle$。

(4) 对称性。$\langle x,y\rangle=\langle y,x\rangle$。

此时称 $X$ 为（实）内积空间。令 $\|x\|=\sqrt{\langle x,x\rangle}$。证明 $\|\cdot\|$ 为 $X$ 上的范数——称为由该内积诱导的范数，且该范数满足平行四边形法则：

$$\|x+y\|^2+\|x-y\|^2=2\|x\|^2+2\|y\|^2.$$

**习题 B-5** @84

设 $(X,\|\cdot\|)$ 为赋范线性空间，若范数 $\|\cdot\|$ 满足平行四边形法则，令

$$\langle x,y\rangle=\frac{\|x+y\|^2-\|x-y\|^2}{4}.$$

验证 $\langle\cdot,\cdot\rangle$ 为 $X$ 上的内积。

**习题 B-6** @84

试构造 $\mathbb{R}$ 中一列非空集 $\{E_k\}$ 使得 $E_{k+1}=E_k'\subset E_k$（$k\geqslant1$）。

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

#### 习题（p99–100）

**习题 A-1** @99

设 $x_0\in(0,2)$，$x_{n+1}=x_n(2-x_n)$（$n\geqslant0$）。证明：$\lim\limits_{n\to+\infty}x_n=1$。

由此，对于 $c>0$，任取 $y_0>0$ 满足 $cy_0<1$。令 $y_{n+1}=y_n(2-cy_n)$（$n\geqslant0$），则 $\lim\limits_{n\to+\infty}y_n=\dfrac1c$。这一事实让我们有可能利用乘法来计算倒数的近似值。

**习题 A-2** @99

设 $x_0\geqslant0$，$x_{n+1}=\sqrt{2+x_n}$（$n\geqslant0$）。试分别用以下方法证明 $\lim\limits_{n\to+\infty}x_n=2$。

(1) 说明 $\{x_n\}$ 单调有界。

(2) 证明存在常数 $C>0$ 使得 $|x_n-2|\leqslant\dfrac{C}{2^n}$（$\forall n\geqslant1$）。

**习题 A-3** @99

设 $a_0,b_0>0$，$a_{n+1}=\dfrac{a_n+b_n}{2}$，$b_{n+1}=\dfrac{2a_nb_n}{a_n+b_n}$。证明：$\{a_n\}$ 和 $\{b_n\}$ 均收敛且极限相同。

**习题 A-4** @100

对于 $n\geqslant1$，考虑

$$a_n=1+\frac12+\cdots+\frac1n-\ln n,\quad b_n=1+\frac12+\cdots+\frac1n-\ln(n+1),$$

证明：$\{a_n\}$ 和 $\{b_n\}$ 均收敛，且收敛到同一极限。该极限称为 Euler（欧拉）常数，记为 $\gamma$。

**习题 A-5** @100

设 $c\geqslant-3$，

$$x_1=\frac c2,\quad x_{n+1}=\frac c2+\frac{x_n^2}{2},\quad n=1,2,3,\cdots.$$

问 $\{x_n\}$ 何时收敛，并求极限。

**习题 A-6** @100

证明：对于任何 $n\geqslant1$，存在 $\theta_n\in(0,1)$ 使得

$$\mathrm{e}=\sum_{k=0}^{n}\frac{1}{k!}+\frac{\theta_n}{n\cdot n!}.$$

由此说明 $\mathrm{e}$ 为无理数。

**习题 A-7** @100

设 $E,F$ 为 $\mathbb{R}^n$ 中的非空集，定义

$$d(E,F)=\inf_{\substack{x\in E\\ y\in F}}|x-y|.$$

(1) 若 $E,F$ 为非空闭集，且 $E$ 有界，证明存在 $x_0\in E$，$y_0\in F$ 使得 $|x_0-y_0|=d(E,F)$。

(2) 举例说明存在不相交的非空闭集 $E,F\subset\mathbb{R}^n$ 使得 $d(E,F)=0$。

**习题 A-8** @100

设 $\mathbb{R}^n$ 中有界非空闭集 $\{E_k\}$ 满足 $E_{k+1}\subseteq E_k$（$k\geqslant1$）。证明：$\bigcap\limits_{n=1}^{\infty}E_n$ 为非空闭集。

**习题 A-9*** @100

梳理/证明以下结果，并尝试对这些结论有一个直观的理解：

(1) 收敛数列的子列收敛到同一极限。

(2) 如果一个数列有两个子列收敛到不同极限，则该数列发散。

(3) 如果有界数列的收敛子列均收敛到同一个极限，则该数列收敛。

(4) 有界数列 $\{a_n\}$ 不收敛到 $A$ 当且仅当存在一个收敛到 $B\neq A$ 的子列。

(5) $\bar x$ 为 $E$ 的聚点当且仅当存在 $E$ 中两两不同的点列 $x_n$ 使得 $x_n\to\bar x$。

(6) $\bar x$ 为 $E$ 的聚点当且仅当存在 $x_n\in E\setminus\{\bar x\}$ 使得 $x_n\to\bar x$。

**习题 A-10** @100

设 $E\subseteq\mathbb{R}^n$。证明存在至多可列集 $F\subseteq E$ 使得 $F$ 在 $E$ 中稠密。

**习题 A-11** @100

证明：闭区间 $[a,b]$ 不能表示为两个不相交的非空闭集的并。

**习题 A-12** @100

证明：$\mathbb{R}$ 中既开又闭的集只有空集和 $\mathbb{R}$。

**习题 A-13** @100

证明：$\mathbb{R}^n$ 中既开又闭的集只有空集和 $\mathbb{R}^n$。

**习题 B-1** @100

设 $x_0\in(0,1)$，$x_{n+1}=x_n(1-x_n)$（$n\geqslant0$）。不使用 Stolz 公式，按以下过程证明：

(1) $\lim\limits_{n\to+\infty}x_n=0$。

(2) 对任何 $n\geqslant1$，成立 $(n+1)x_n<1$。

(3) 从某一项开始，$\{nx_n\}$ 单调有界。

(4) $\lim\limits_{n\to+\infty}nx_n=1$。

**习题 B-2** @100

在习题 2.4.A 的第 5 题中，若 $c<-3$ 会如何？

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

#### 习题（p108–109）

**习题 A-1** @108

若 $x_n>0$（$n=1,2,\cdots$），且

$$\varlimsup_{n\to+\infty}x_n\cdot\varlimsup_{n\to+\infty}\frac{1}{x_n}=1.$$

证明序列 $\{x_n\}$ 收敛。

**习题 A-2** @108

设 $\{x_n\}$ 满足 $0\leqslant x_{m+n}\leqslant x_m\cdot x_n$（$\forall m,n\geqslant1$）。证明：$\{\sqrt[n]{x_n}\}$ 收敛。

**习题 A-3** @108

举例说明，在第 2 题中，$\{\sqrt[n]{x_n}\}$ 可以没有单调性。

**习题 A-4** @108

设 $\{a_n\}$ 满足 $a_m+a_n-1\leqslant a_{m+n}\leqslant a_m+a_n+1$（$\forall m,n\geqslant1$）。求证：

(1) $\lim\limits_{n\to+\infty}\dfrac{a_n}{n}$ 存在。

(2) 设 $\lim\limits_{n\to+\infty}\dfrac{a_n}{n}=q$，则 $nq-1\leqslant a_n\leqslant nq+1$（$n\geqslant1$）。

**习题 A-5** @108

设 $r\in(0,1)$，$x_0=0$，$x_{n+1}=r(1-x_n^2)$（$n=0,1,2,\cdots$）。试研究 $\{x_n\}$ 的敛散性。

**习题 A-6** @108

设 $0<q<1$，$a_n,b_n$ 满足：$a_n=b_n-qa_{n+1}$（$n=1,2,\cdots$），且 $a_n,b_n$ 有界。求证：$\lim\limits_{n\to+\infty}b_n$ 存在的充要条件是 $\lim\limits_{n\to+\infty}a_n$ 存在。

**习题 A-7** @108

在第 6 题中当 $q\notin(0,1)$ 时，结论会怎样？

**习题 A-8** @108

设 $a_n\geqslant0$ 满足 $a_{n+1}\leqslant a_n+\dfrac{1}{n^2}$。证明：$\{a_n\}$ 收敛。

**习题 A-9** @108

利用上下极限证明 $\mathbb{R}$ 中的 Cauchy 准则。

**习题 B-1** @109

推广习题 2.5.A 中的第 2 题和第 4 题。

**习题 B-2** @109

设 $x\in\mathbb{R}$，证明：$\lim\limits_{n\to+\infty}\left(1+\dfrac{x}{n}\right)^n=\mathrm{e}^x$。

**习题 B-3** @109

证明：对任何 $x\in\mathbb{R}$ 成立 $\mathrm{e}^x=\sum\limits_{n=0}^{\infty}\dfrac{x^n}{n!}$。

**习题 B-4** @109

设 $\{x_n\}$ 是正数列，证明

$$\varlimsup_{n\to\infty}n\left(\frac{1+x_{n+1}}{x_n}-1\right)\geqslant1.$$

**习题 B-5** @109

设 $f$ 是 $\mathbb{R}$ 上周期为 1 的实函数，满足：$\forall x,y\in\mathbb{R}$，$x\neq y$，成立 $|f(x)-f(y)|<|x-y|$。任取 $x_0\in\mathbb{R}$，定义 $x_{n+1}=f(x_n)$（$n\geqslant0$）。证明：$\{x_n\}$ 收敛，且极限不依赖于 $x_0$ 的选择。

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

#### 习题（p118）

**习题 A-1*** @118

设 $\{a_n\}$ 为一正数列。证明：

$$\varliminf_{n\to\infty}\frac{a_{n+1}}{a_n}\leqslant\varliminf_{n\to\infty}\sqrt[n]{a_n}\leqslant\varlimsup_{n\to\infty}\sqrt[n]{a_n}\leqslant\varlimsup_{n\to\infty}\frac{a_{n+1}}{a_n}.$$

**习题 A-2** @118

讨论以下级数的收敛性：

(1) $\sum\limits_{n=1}^{\infty}\dfrac{n^3+2n+5}{n^4+4n+7}$；

(2) $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^2-100n+1}\cos\dfrac1n$；

(3) $\sum\limits_{n=1}^{\infty}\ln\left(1+\dfrac{1}{n^2}\right)$；

(4) $\sum\limits_{n=1}^{\infty}\left(\dfrac{(2n-1)!!}{(2n)!!}\right)^{\alpha}$。

**习题 A-3** @118

举例说明，当 $\varlimsup\limits_{n\to+\infty}\sqrt[n]{a_n}=1$ 时，正项级数 $\sum\limits_{n=0}^{\infty}a_n$ 既可能收敛也可能发散。

**习题 A-4** @118

设 $a_1\geqslant a_2\geqslant a_3\geqslant\cdots\geqslant0$。证明：若 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，则 $\lim\limits_{n\to\infty}na_n=0$。

**习题 A-5** @118

设正项级数 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，$\lim\limits_{n\to\infty}na_n=a$。证明：$a=0$。

**习题 A-6** @118

讨论级数

$$\left(\frac12\right)^p+\left(\frac{1\cdot3}{2\cdot4}\right)^p+\left(\frac{1\cdot3\cdot5}{2\cdot4\cdot6}\right)^p+\cdots$$

的收敛性。

**习题 A-7** @118

研究数列

$$\left\{\frac{1}{1+\alpha}\cdot\frac{2}{2+\alpha}\cdots\frac{n}{n+\alpha}\right\}$$

当 $n$ 趋于无穷时候的阶，其中 $\alpha$ 是一个非负常数。

**习题 A-8** @118

研究级数

$$\sum_{n=10}^{\infty}\frac{1}{n^p(\ln n)^q(\ln\ln n)^r}$$

的敛散性，其中 $p,q,r$ 为实数。

**习题 B-1** @118

给定 $0\leqslant\ell\leqslant1\leqslant L\leqslant+\infty$，是否存在收敛或发散的正项级数 $\sum\limits_{n=0}^{\infty}a_n$ 使得 $\varlimsup\limits_{n\to+\infty}\dfrac{a_{n+1}}{a_n}=L$，且 $\varliminf\limits_{n\to+\infty}\dfrac{a_{n+1}}{a_n}=\ell$？

**习题 B-2** @118

利用与级数 $\sum\limits_{n=3}^{\infty}\dfrac{1}{n\ln^p n}$ 比较，仿 Raabe 判别法给出一个判别定理。

**习题 B-3** @118

试考察不可列个正数的和。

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

#### 习题（p128–130）

**习题 A-1** @128

讨论以下级数的收敛性（包括绝对收敛性）：

(1) $\sum\limits_{n=1}^{\infty}\dfrac1n\ln\left(1+\dfrac{(-1)^{n-1}}{n}\right)$；

(2) $\sum\limits_{n=1}^{\infty}\dfrac{n^n x^n}{n!}$；

(3) $\sum\limits_{n=1}^{\infty}\dfrac{1}{\sqrt n}\sin\left(n+\dfrac1n\right)$；

(4) $\sum\limits_{n=1}^{\infty}\dfrac{\cos(n+(-1)^n)}{n}$。

**习题 A-2** @128

证明对任何 $x$，级数 $\sin x-\sin\sin x+\sin\sin\sin x-\sin\sin\sin\sin x+\cdots$ 收敛。

**习题 A-3** @128

设有级数 $\sum\limits_{n=1}^{\infty}a_n$。级数 $\sum\limits_{n=1}^{\infty}A_n$ 由级数 $\sum\limits_{n=1}^{\infty}a_n$ 加括号得到，即 $A_n=\sum\limits_{k=p_n}^{p_{n+1}-1}a_k$，其中 $\{p_n\}$ 是严格单增的正整数列，$p_1=1$。证明：

(1) 若 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，则 $\sum\limits_{n=1}^{\infty}A_n$ 收敛。

(2) 若 $\lim\limits_{n\to\infty}a_n=0$，$\{p_{n+1}-p_n\}$ 有界，$\sum\limits_{n=1}^{\infty}A_n$ 收敛，则 $\sum\limits_{n=1}^{\infty}a_n$ 收敛。

**习题 A-4** @128

级数 $1+\dfrac12+\dfrac13-\dfrac14-\dfrac15-\dfrac16+\dfrac17+\dfrac18+\dfrac19-\cdots$ 是否收敛？

**习题 A-5** @128

设 $\sum\limits_{n=1}^{\infty}a_n$ 条件收敛，证明：$\sum\limits_{n=1}^{\infty}a_n$ 经过重排可以发散到 $+\infty$ 以及 $-\infty$。

**习题 A-6** @128

试利用 Dirichlet 判别法证明 Abel 判别法。

**习题 A-7** @128

证明 Mertens 定理。

**习题 A-8** @128

设 $\sum\limits_{k=0}^{\infty}\sum\limits_{j=0}^{\infty}a_{kj}$ 绝对收敛，证明：$\sum\limits_{j=0}^{\infty}\sum\limits_{i=0}^{\infty}a_{ij}$ 绝对收敛，且

$$\sum_{j=0}^{\infty}\sum_{i=0}^{\infty}a_{kj}=\sum_{k=0}^{\infty}\sum_{j=0}^{\infty}a_{kj}.$$

**习题 A-9** @129

举例说明两个条件收敛的级数的 Cauchy 乘积有可能收敛，也有可能发散。

**习题 A-10** @129

按绝对收敛、条件收敛、发散分类，穷举两个级数的 Cauchy 乘积收敛性的各种可能性。并给出必要的证明与反例。

**习题 A-11** @129

确定实数 $p$ 的取值区间，使在该区间内的二重级数 $\sum\limits_{n=1}^{\infty}\sum\limits_{m=1}^{\infty}\dfrac{1}{(m+n)^p}$ 收敛。

**习题 A-12** @129

考察 $\sum\limits_{n=1}^{\infty}\dfrac{\sin n\sin n^2}{n}$ 的敛散性。

**习题 B-1** @129

利用 Abel 变换证明钟开莱不等式：设 $a_1\geqslant a_2\geqslant\cdots\geqslant a_n>0$，

$$\sum_{k=1}^{m}b_k\geqslant\sum_{k=1}^{m}a_k,\quad\forall m=1,2,\cdots,n.$$

则

$$\sum_{k=1}^{n}a_k^2\leqslant\sum_{k=1}^{n}b_k^2.$$

**习题 B-2** @129

设 $\sum\limits_{n=1}^{\infty}A_n$ 收敛。试证明存在 $\{a_n\},\{b_n\}$ 使得 $A_n=a_nb_n$（$n\geqslant1$），$\sum\limits_{n=1}^{\infty}a_n$ 的部分和有界，而 $\{b_n\}$ 单调下降趋于零。

**习题 B-3** @129

证明：

$$\lim_{\alpha\to0+}\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n^\alpha}=\frac12.$$

**习题 B-4** @129

对于 $s>1$，Riemann（黎曼）$\zeta$ 函数定义为 $\zeta(s)=\sum\limits_{n=1}^{\infty}\dfrac{1}{n^s}$。设 $\{p_n\}_{n=1}^{\infty}$ 为所有素数，证明 Euler 乘积公式：

$$\zeta(s)=\prod_{n=1}^{\infty}\frac{1}{1-\dfrac{1}{p_n^s}}.$$

**习题 B-5** @129

Euler 最早依据 $\sin\pi x$ 的零点为 $0,\pm1,\pm2,\cdots$ 而猜测如下的 Euler 公式：

$$\sin\pi x=\pi x\prod_{n=1}^{\infty}\left(1-\frac{x^2}{n^2}\right).$$

试按以下步骤证明 Euler 公式：

(1) 对于 $n\geqslant0$ 以及 $t\in(-1,1)$，证明：

$$\sin\left((2n+1)\arcsin t\right)=(2n+1)t\prod_{k=1}^{n}\left(1-\frac{t^2}{\sin^2\dfrac{k\pi}{2n+1}}\right).$$

(2) 证明：当 $|x|\leqslant n+\dfrac12$ 时，

$$\sin\pi x=(2n+1)\sin\frac{\pi x}{2n+1}\prod_{k=1}^{n}\left(1-\frac{\sin^2\dfrac{\pi x}{2n+1}}{\sin^2\dfrac{k\pi}{2n+1}}\right).$$

(3) 固定 $x\in\mathbb{R}$，对于 $m>K>|\pi x|$，成立

$$\prod_{k=K}^{m}\left(1-\frac{x^2}{k^2}\right)\cdot\prod_{k=m+1}^{\infty}\left(1-\frac{\pi^2x^2}{4k^2}\right)\leqslant\varliminf_{n\to+\infty}\prod_{k=K}^{n}\left(1-\frac{\sin^2\dfrac{\pi x}{2n+1}}{\sin^2\dfrac{k\pi}{2n+1}}\right)$$

$$\leqslant\varlimsup_{n\to+\infty}\prod_{k=K}^{n}\left(1-\frac{\sin^2\dfrac{\pi x}{2n+1}}{\sin^2\dfrac{k\pi}{2n+1}}\right)\leqslant\prod_{k=K}^{m}\left(1-\frac{x^2}{k^2}\right).$$

(4) 证明对任何 $x\in\mathbb{R}$，成立

$$\lim_{n\to+\infty}\prod_{k=1}^{n}\left(1-\frac{\sin^2\dfrac{\pi x}{2n+1}}{\sin^2\dfrac{k\pi}{2n+1}}\right)=\prod_{k=1}^{\infty}\left(1-\frac{x^2}{k^2}\right).$$

**习题 B-6** @130

证明：

$$\cos\pi x=\prod_{n=0}^{\infty}\left(1-\frac{x^2}{\left(n+\dfrac12\right)^2}\right).$$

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

#### 习题（p141）

**习题 A-1*** @141

设 $E\subseteq \mathbb{R}^n$，$f\colon E\to \mathbb{R}^m$，$x_0\in E'$。证明：$\lim\limits_{\substack{x\to x_0\\ x\in E}} f(x)$ 存在当且仅当对 $E\setminus\{x_0\}$ 中任何趋于 $x_0$ 的点列 $\{x_k\}$，极限 $\lim\limits_{k\to+\infty} f(x_k)$ 存在。

**习题 A-2** @141

证明

$$\lim_{n\to\infty} n\sum_{k=1}^{n}\left|\sin\frac{k}{n^3}-\frac{k}{n^3}\right|=0,$$

并由此计算 $\lim\limits_{n\to\infty} n\sum\limits_{k=1}^{n}\sin\dfrac{k}{n^3}$。

**习题 A-3** @141

证明命题 3.1.9。

**习题 A-4** @141

设数列 $\{x_n\},\{y_n\}$ 满足

$$\begin{cases} x_n^2+y_n^2+2y_n=1+\sin\dfrac{1}{n},\\[6pt] x_n+\left(1+\dfrac{1}{3n}\right)y_n=\dfrac{1}{\sqrt[3]{n}}. \end{cases}$$

证明 $\{x_n\},\{y_n\}$ 收敛并求其极限。

**习题 A-5** @141

设 $\psi,\varphi$ 为定义在 $(0,+\infty)$ 上的周期函数，满足 $\lim\limits_{x\to+\infty}(\psi(x)-\varphi(x))=0$。证明 $\psi(x)\equiv\varphi(x)$。

**习题 B-1** @141

证明对于 $x\neq 0$，成立

$$\prod_{n=1}^{\infty}\cos\frac{x}{2^n}=\frac{\sin x}{x}.$$

特别地，有 Viète 公式：

$$\prod_{n=2}^{\infty}\cos\frac{\pi}{2^n}=\frac{2}{\pi}.$$

**习题 B-2** @141

仿照习题 3.1.A 第 2 题编写一个习题。

**习题 B-3** @141

抽取下表中的几个极限类型，写出相关的定义（其中 $a,A$ 为实数）、Cauchy 准则和 Heine 定理。

| 自变量变化 | 极限值 | 自变量变化 | 极限值 || --- | --- | --- | --- || $x\to a$ | $A$ | $x\to a^+$ | $A$ || $x\to a^-$ | $A$ | $x\to a$ | $+\infty$ || $x\to a^+$ | $+\infty$ | $x\to a^-$ | $+\infty$ || $x\to a$ | $-\infty$ | $x\to a^+$ | $-\infty$ || $x\to a^-$ | $-\infty$ | $x\to a$ | $\infty$ || $x\to a^+$ | $\infty$ | $x\to a^-$ | $\infty$ || $x\to\infty$ | $A$ | $x\to+\infty$ | $A$ || $x\to-\infty$ | $A$ | $x\to\infty$ | $+\infty$ || $x\to+\infty$ | $+\infty$ | $x\to-\infty$ | $+\infty$ || $x\to\infty$ | $-\infty$ | $x\to+\infty$ | $-\infty$ || $x\to-\infty$ | $-\infty$ | $x\to\infty$ | $\infty$ || $x\to+\infty$ | $\infty$ | $x\to-\infty$ | $\infty$ |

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

#### 习题（p150–151）

**习题 A-1*** @150

证明 Dirichlet 函数

$$D(x)=\begin{cases} 1, & x\ \text{为有理数},\\ 0, & x\ \text{为无理数} \end{cases}$$

在 $\mathbb{R}$ 上处处不连续。

**习题 A-2*** @150

考虑 $[0,1]$ 上的 Riemann 函数

$$R(x)=\begin{cases} 1, & x=0,\\[4pt] \dfrac{1}{q}, & x=\dfrac{p}{q}\ \text{（其中}\ p,q\ \text{为既约整数）},\\[8pt] 0, & x\ \text{为无理数}. \end{cases}$$

证明 $R$ 在有理点不连续，在无理点连续。

**习题 A-3** @151

求 $\lim\limits_{n\to+\infty}\left(\dfrac{n!}{n^n}\right)^{\frac1n}$。

**习题 A-4** @151

设 $S_n=\dfrac{1}{n^2}\sum\limits_{k=0}^{n}\ln \mathrm{C}_n^k$，求 $\lim\limits_{n\to+\infty} S_n$。

**习题 A-5** @151

当 $\alpha\in\mathbb{R}$ 为何值时，极限

$$\lim_{n\to+\infty}\frac{1^{\alpha}+2^{\alpha}+\cdots+n^{\alpha}}{n^{\alpha+1}}$$

存在？

**习题 A-6** @151

设 $a>0$，$b>0$，求证：

$$\lim_{n\to+\infty}\left(\frac{\sqrt[n]{a}+\sqrt[n]{b}}{2}\right)^{n}=\sqrt{ab}.$$

**习题 A-7** @151

设 $\lim\limits_{x\to 0} f(x)=0$，$\lim\limits_{x\to 0}\dfrac{f(2x)-f(x)}{x}=0$。证明 $\lim\limits_{x\to 0}\dfrac{f(x)}{x}=0$。

**习题 A-8** @151

设实数列 $\{x_n\}$ 满足

$$x_n^3+\left(n^{\frac1n}+2+\frac1n\right)x_n^2+\left(\frac1n+2n^{\frac1n}+n^{\frac{1-n}{n}}+1\right)x_n+n^{\frac1n}+n^{\frac{1-n}{n}}+\frac{1}{n^2}=0.$$

证明：$\{x_n\}$ 收敛，并求其极限。

**习题 A-9** @151

称 $\mathbb{R}$ 上函数 $f$ 满足局部 Lipschitz 条件，如果对任何 $x\in\mathbb{R}$，存在 $\delta>0$ 以及 $M>0$ 使得

$$|f(y)-f(z)|\leqslant M|y-z|,\quad \forall\, y,z\in(x-\delta,x+\delta).$$

证明：$f$ 在 $\mathbb{R}$ 上满足局部 Lipschitz 条件等价于对任何 $A>0$，存在 $M_A>0$ 使得

$$|f(x)-f(y)|\leqslant M_A|x-y|,\quad \forall\, x,y\in[-A,A].$$

**习题 A-10** @151

设 $f$ 为 $\mathbb{R}$ 上函数。对任何 $x\in\mathbb{R}$，存在 $\delta>0$ 以及 $M>0$ 使得

$$|f(y)-f(x)|\leqslant M|y-x|,\quad \forall\, y\in(x-\delta,x+\delta).$$

问：$f$ 是否一定满足局部 Lipschitz 条件？

**习题 A-11** @151

设 $f$ 是 $[a,b]$ 上的单调连续函数，$\{a_n\}$ 是 $[a,b]$ 中的点列。

(i) 若 $f$ 单增，则

$$\varliminf_{n\to\infty} f(a_n)=f\left(\varliminf_{n\to\infty} a_n\right),\quad \varlimsup_{n\to\infty} f(a_n)=f\left(\varlimsup_{n\to\infty} a_n\right).$$

(ii) 若 $f$ 单减，则

$$\varliminf_{n\to\infty} f(a_n)=f\left(\varlimsup_{n\to\infty} a_n\right),\quad \varlimsup_{n\to\infty} f(a_n)=f\left(\varliminf_{n\to\infty} a_n\right).$$

**习题 B-1** @151

将习题 3.2.A 第 11 题推广到广义实数系情形。

**习题 B-2** @151

证明：区间 $I$ 上的单调函数的间断点均为跳跃间断点，且间断点全体至多可列。

**习题 B-3*** @151

设 $\{x_k\}_{k=1}^{\infty}$ 为 $\mathbb{R}$ 中点列，定义 $f(x)=\sum\limits_{x_k<x}\dfrac{1}{2^k}$。证明：$f$ 的间断点全体为 $\{x_k\mid k\geqslant 1\}$。进一步，若 $\{x_k\}$ 在 $\mathbb{R}$ 中稠密，则 $f$ 在 $\mathbb{R}$ 上严格单增。

**习题 B-4** @151

将区间 $(0,1)$ 内的实数用十进制小数 $0.a_1a_2a_3\cdots a_n\cdots$ 表示，约定不将 $9$ 作为循环节。定义

$$f(0.a_1a_2a_3\cdots a_n\cdots)=0.a_10a_20a_30\cdots a_n0\cdots,$$

试问 $f$ 在 $(0,1)$ 内的哪些点连续，哪些点不连续？

**习题 B-5** @151

设正数列 $\{a_n\}$ 满足 $\varliminf\limits_{n\to+\infty} a_n=1$，$\varlimsup\limits_{n\to+\infty} a_n=2$ 及 $\lim\limits_{n\to+\infty}\sqrt[n]{\prod\limits_{k=1}^{n} a_k}=1$。证明：$\lim\limits_{n\to+\infty}\dfrac1n\sum\limits_{k=1}^{n} a_k=1$。

**习题 B-6** @151

证明：$\mathbb{R}$ 上实连续函数全体的势为 $\aleph$。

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

#### 习题（p162–163）

**习题 A-1** @162

设 $f$ 为有界区间 $(a,b)$ 上的连续函数，$f(a^+)$，$f(b^-)$ 都存在且 $f(a^+)<0$，$f(b^-)>0$。证明：存在 $\xi\in(a,b)$ 使得 $f(\xi)=0$。

**习题 A-2** @162

设 $f$ 在 $(0,+\infty)$ 内连续，且满足 $f(x^2)=f(x)\ (\forall\, x>0)$。证明：$f$ 在 $(0,+\infty)$ 内为常数。

**习题 A-3** @162

设 $f$ 为区间 $(a,+\infty)$ 上的连续函数，$f(a^+)$ 存在且为负数，$f(+\infty)=+\infty$。证明：存在 $\xi\in(a,+\infty)$ 使得 $f(\xi)=0$。

**习题 A-4** @162

设 $f$ 是 $\mathbb{R}$ 上的连续周期函数。若 $f$ 不为常数，证明它一定有最小正周期。

**习题 A-5*** @162

设 $E\subset \mathbb{R}^n$ 为非空有界集。证明：连续函数 $f\colon E\to \mathbb{R}^m$ 一致连续的充要条件是对任何 $x_0\in E'$，$\lim\limits_{\substack{x\to x_0\\ x\in E}} f(x)$ 存在。这等价于 $f$ 是 $\overline{E}$ 上的一个连续函数在 $E$ 上的限制。

**习题 A-6** @162

证明命题 3.3.5。

**习题 A-7** @162

试用闭区间套定理证明介值定理。

**习题 A-8** @162

证明道路连通集一定是连通集。

**习题 A-9** @162

证明在 $\mathbb{R}$ 中的连通集必为空集、单点集或区间，即必为道路连通集。

**习题 A-10** @162

参考开集和闭集的性质，建立相对开集和相对闭集的性质。

**习题 A-11** @162

设 $E\subset \mathbb{R}^n$ 为连通集，$f\colon E\to \mathbb{R}$ 连续。若 $x_1,x_2\in E$，$f(x_1)<\eta<f(x_2)$。证明：存在 $\xi\in E$ 使得 $f(\xi)=\eta$。

**习题 A-12** @162

设 $a_n>-1\ (n\geqslant 1)$。下表罗列了级数 $\sum\limits_{n=1}^{\infty} a_n$ 与 $\sum\limits_{n=1}^{\infty} a_n^2$ 收敛性的各种情形。试确定这些情形是否可能发生，在可能发生的情况下，讨论此时无穷乘积 $\prod\limits_{n=1}^{\infty}(1+a_n)$ 的收敛性。若无穷乘积在绝对收敛、条件收敛和发散三种情形中，有两种以上的情形可能发生，请举出相应的例子；同时，若至少有一种情形不会发生，请给出证明。

| 情形 | $\sum\limits_{n=1}^{\infty} a_n$ 的收敛性 | $\sum\limits_{n=1}^{\infty} a_n^2$ 的收敛性 | $\prod\limits_{n=1}^{\infty}(1+a_n)$ 的收敛性 || --- | --- | --- | --- || 1 | 绝对收敛 | 绝对收敛 | || 2 | 绝对收敛 | 条件收敛 | || 3 | 绝对收敛 | 发散 | || 4 | 条件收敛 | 绝对收敛 | || 5 | 条件收敛 | 条件收敛 | || 6 | 条件收敛 | 发散 | || 7 | 发散 | 绝对收敛 | || 8 | 发散 | 条件收敛 | || 9 | 发散 | 发散 | |

**习题 A-13** @162

设 $f$ 在 $[0,+\infty)$ 上连续，$\lim\limits_{n\to\infty} f(\sqrt{n})=0$。证明：$\lim\limits_{x\to+\infty} f(x)$ 存在的充要条件是 $f$ 在 $[0,+\infty)$ 上一致连续。

**习题 B-1** @163

证明区域是道路连通集。

**习题 B-2*** @163

设 $V\subset \mathbb{R}^n$ 为开集。证明它可以表示为至多可列个两两不交的区域的并。在一维情形，这些两两不交的区域为两两不交的开区间，即为 $V$ 的构成区间。

**习题 B-3** @163

设 $f$ 在 $(0,+\infty)$ 上连续，且对于任何 $a\in(0,+\infty)$，$\lim\limits_{n\to+\infty} f(na)=0$。证明：

$$\lim_{x\to+\infty} f(x)=0.$$

**习题 B-4** @163

设 $a>0$，$a^2+4b<0$，求证：不存在 $\mathbb{R}$ 上具有介值性的函数 $f$ 满足 $f(f(x))=af(x)+bx$。

**习题 B-5** @163

设 $\mathbb{R}$ 上连续函数列 $\{f_n(x)\}$ 对于每一个 $x\in\mathbb{R}$ 都是有界的（称为"逐点有界"），证明：存在区间 $(a,b)$ 使得 $\{f_n(x)\}$ 在 $(a,b)$ 上一致有界，即存在与 $n$ 无关的常数 $M>0$ 使得

$$|f_n(x)|\leqslant M,\quad \forall\, n\geqslant 1,\ x\in(a,b).$$

**习题 B-6** @163

设 $A,B$ 均为 $n$ 阶方阵，且 $A+B$ 非奇异，证明：$A(A+B)^{-1}B=B(A+B)^{-1}A$。

**习题 B-7** @163

设 $A,B$ 为半正定矩阵，证明：存在正定矩阵 $S$ 使得 $ASB=BSA$。

提示：存在正交矩阵 $\boldsymbol{P}$ 和 $0\leqslant m\leqslant n$ 使得

$$\boldsymbol{P}(A+B)\boldsymbol{P}^{\mathrm{T}}=\begin{pmatrix} O & O\\ O & \boldsymbol{\Lambda}\end{pmatrix},$$

其中 $\boldsymbol{\Lambda}$ 是 $m$ 阶正定矩阵。此时必有

$$\boldsymbol{P}A\boldsymbol{P}^{\mathrm{T}}=\begin{pmatrix} O & O\\ O & \tilde{\boldsymbol{A}}\end{pmatrix},\quad \boldsymbol{P}B\boldsymbol{P}^{\mathrm{T}}=\begin{pmatrix} O & O\\ O & \tilde{\boldsymbol{B}}\end{pmatrix},$$

其中 $\tilde{\boldsymbol{A}},\tilde{\boldsymbol{B}}$ 都是 $m$ 阶半正定矩阵。

**习题 B-8** @163

设 $A,B$ 是两个 $n$ 阶方阵，满足 $AB=BA$，证明

$$\det\begin{pmatrix} A & -B\\ B & A\end{pmatrix}=\det(A^2+B^2).$$

**习题 B-9** @163

设 $A,B$ 均为 $n$ 阶方阵，证明

$$\det\begin{pmatrix} A & B\\ B & A\end{pmatrix}=\det(A+B)\det(A-B).$$

**习题 B-10** @163

设 $A,B$ 均为 $n$ 阶方阵，$AB=BA$。证明：

(1) 若 $A,B$ 是正定矩阵，则 $AB$ 是正定矩阵。

(2) 若 $A,B$ 是半正定矩阵，则 $AB$ 是半正定矩阵。

**习题 B-11** @163

设 $A,B,C$ 均为 $n$ 阶方阵，$ABC=CBA$。证明：

(1) 若 $A,B,C$ 是正定矩阵，则 $ABC$ 是正定矩阵。

(2) 若 $A,C$ 是半正定矩阵，$B$ 是正定矩阵，则 $ABC$ 是半正定矩阵。

(3) 若 $A,B,C$ 是半正定矩阵，则 $ABC$ 是半正定矩阵。

**习题 B-12** @163

编写若干与本节内容相关的习题。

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

#### 习题（p167–168）

**习题 A-1** @167

考虑函数在一点的二重极限和二次极限。分别以二重极限存在和不存在为前提，讨论以下各条。对必然成立或必然不成立的，给出证明。对于有时候成立，有时候不成立的，给出例子。

(1) 两个二次极限都存在且相等；

(2) 两个二次极限都存在但不相等；

(3) 一个二次极限存在，另一个不存在；

(4) 两个二次极限都不存在。

**习题 A-2** @167

试就函数在一点的二重极限和方向极限，仿第 1 题讨论相关问题。

**习题 A-3** @167

试就函数在一点的二次极限和方向极限，仿第 1 题讨论相关问题。

**习题 A-4** @167

设 $E\subset \mathbb{R}^n$，$f\colon E\to \mathbb{R}^m$，且 $E$ 包含 $x_0$ 的一个去心邻域。证明：$\lim\limits_{x\to x_0} f(x)=A$ 当且仅当

$$\lim_{t\to 0^+}\sup_{\tau\in S^{n-1}}|f(x_0+t\tau)-A|=0.$$

**习题 B-1** @168

设有 $[a,b]\times[c,d]$ 上的函数 $f$，对固定的 $y\in[c,d]$，$f(x,y)$ 作为 $x$ 的函数在 $[a,b]$ 上连续，而 $f(x,y)$ 对 $y$ 的连续性关于 $x\in[a,b]$ 是一致的，即 $\forall\, y_0\in[c,d]$，

$$\lim_{y\to y_0}\sup_{x\in[a,b]}|f(x,y)-f(x,y_0)|=0.$$

证明：$f$ 是 $D=[a,b]\times[c,d]$ 上的二元连续函数。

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

#### 习题（p180–181）

**习题 A-1** @180

设 $x_0\in(a,b)$，$f\colon(a,b)\to \mathbb{R}$ 在点 $x_0$ 连续。

(1) 证明：$f$ 在点 $x_0$ 可导当且仅当 $\lim\limits_{\substack{t,s\to 0\\ ts<0}}\dfrac{f(x_0+t)-f(x_0+s)}{t-s}$ 存在。

(2) 试讨论 $f$ 在点 $x_0$ 的可导性与极限 $\lim\limits_{\substack{t,s\to 0\\ ts>0,\ t\neq s}}\dfrac{f(x_0+t)-f(x_0+s)}{t-s}$ 的存在性之间的关系。

**习题 A-2** @180

设 $x_0\in(a,b)$，$f\colon(a,b)\to \mathbb{R}$。试讨论 $f'_+(x_0)$ 与 $f'(x_0^+)$ 之间的关系（包括它们的存在性）。

**习题 A-3** @180

设 $\lambda\in \mathbb{R}^n$ 为常向量，$f(x)=x\cdot\lambda\ (x\in \mathbb{R}^n)$。试计算 $f_x$，$\nabla f$。

**习题 A-4** @180

设 $A$ 为 $m\times n$ 常数矩阵，$f(x)=Ax\ (x\in \mathbb{R}^n)$。试计算 $f_x$。

**习题 A-5** @180

设 $A$ 为 $n$ 阶常数方阵，$f(x)=x^{\mathrm{T}}Ax\ (x\in \mathbb{R}^n)$。试计算 $f_x$，$\nabla f$。

**习题 A-6** @180

设 $A$ 为 $m\times k$ 常数矩阵，$n=k+m$，

$$f(x)=(x_1,x_2,\cdots,x_m)A(x_{m+1},x_{m+2},\cdots,x_n)^{\mathrm{T}}\quad (x\in \mathbb{R}^n).$$

试计算 $f_x$，$\nabla f$。

**习题 A-7** @180

利用 $\lim\limits_{x\to 0}\dfrac{\sin x}{x}=1$ 求

$$\lim_{n\to+\infty}\left(\sin\frac{1}{n^2}+\sin\frac{3}{n^2}+\cdots+\sin\frac{2n-1}{n^2}\right).$$

**习题 A-8** @180

设 $f(x)=a_1\sin x+a_2\sin 2x+\cdots+a_n\sin nx$，且 $|f(x)|\leqslant|\sin x|$，其中 $a_1,a_2,\cdots,a_n$ 为常数。求证：

$$|a_1+2a_2+\cdots+na_n|\leqslant 1.$$

**习题 B-1** @180

试构造 $\mathbb{R}$ 上的实函数 $f$ 使得它仅在点 $0$ 连续，且在点 $0$ 的导数为 $1$。

**习题 B-2** @180

设 $f$ 在区间 $(a,b)$ 处处可导，证明：存在区间 $[\alpha,\beta]\subset(a,b)$ 使得 $f'$ 在 $[\alpha,\beta]$ 上有界。

**习题 B-3** @181

设 $n$ 元实函数 $f$ 在点 $\mathbf{0}$ 的一个邻域内有定义，满足 $f(\mathbf{0})=0$。进一步，对任何 $e\in S^{n-1}$，成立 $\lim\limits_{r\to 0^+}\dfrac{f(re)}{r}=0$ 以及

$$\lim_{\substack{(r,\sigma)\to(0,e)\\ r>0,\ \sigma\in S^{n-1}}}\frac{f(r\sigma)-f(re)}{r}=0.$$

证明：$f$ 在点 $\mathbf{0}$ 可微。

**习题 B-4** @181

设 $A$ 为 $n$ 阶实方阵，则存在 $\delta>0$，使得当 $0<|s|<\delta$ 时，矩阵

$$A(s)=A+\begin{pmatrix} s & 0 & \cdots & 0\\ 0 & s^2 & \cdots & 0\\ \vdots & \vdots & & \vdots\\ 0 & 0 & \cdots & s^n \end{pmatrix}$$

的特征值互不相同。

提示：先证明对充分大的 $s$，$A(s)$ 的特征值互不相同。

**习题 B-5** @181

设 $D\subset \mathbb{C}$ 为开集，$f\colon D\to \mathbb{C}$ 可表示为 $f(x+\mathrm{i}y)=P(x,y)+\mathrm{i}Q(x,y)$，其中 $P,Q$ 均为实值函数。设 $x_0+\mathrm{i}y_0\in D$，试讨论 $P,Q$ 满足什么充要条件时，极限

$$\lim_{(x,y)\to(x_0,y_0)}\frac{f(x+\mathrm{i}y)-f(x_0+\mathrm{i}y_0)}{(x+\mathrm{i}y)-(x_0+\mathrm{i}y_0)}$$

存在。

**习题 B-6** @181

设 $f$ 为 $[0,1]$ 上处处可导的实函数，$0$ 和 $1$ 均为 $f$ 的不动点，且 $f'(0)>1$，$f'(1)>1$。证明：

(1) $f$ 在 $(0,1)$ 中也有不动点。

(2) 存在 $f$ 的不动点 $\xi\in(0,1)$ 使得 $f'(\xi)\leqslant 1$。

**习题 B-7** @181

试仿照习题 A 第 7 题和第 8 题编写一些习题。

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

#### 习题（p189–190）

**习题 A-1** @189

证明对任何实数 $x$ 成立 $\mathrm{e}^x\geqslant 1+x$ 以及 $\mathrm{e}^x\geqslant \mathrm{e}x$。

**习题 A-2** @189

试改进不等式

$$\frac{x}{1+x}<\ln(1+x)<x\quad (x>0).$$

(1) 证明对于 $x>0$，成立 $\ln(1+x)>\dfrac{x}{1+\dfrac{x}{2}}$。进一步，试求最小的 $\alpha$，使得对于任何 $x>0$，成立 $\ln(1+x)>\dfrac{x}{1+\alpha x}$。

(2) 证明对于 $x>0$，成立 $\ln(1+x)<\dfrac{x}{2}+\dfrac{x}{2(1+x)}$。进一步，试求最小的 $a$，使得对于任何 $x>0$，成立 $\ln(1+x)<ax+(1-a)\dfrac{x}{1+x}$。

**习题 A-3** @189

试证明对于 $x\in\left(0,\dfrac{\pi}{2}\right)$，成立

$$x<\frac{\sin x}{\sqrt{\cos x}}.$$

进一步，试求最小的 $\alpha$，使得对于任何 $x\in\left(0,\dfrac{\pi}{2}\right)$，成立 $x<\dfrac{\sin x}{\cos^{\alpha}x}$。

**习题 A-4** @189

试求以下双曲函数的导数与反函数，并以此求得这些反函数的导数。将结果与相应的三角函数比较：

$$\operatorname{sh}x=\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2},\quad \operatorname{ch}x=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2},\quad \operatorname{th}x=\frac{\operatorname{sh}x}{\operatorname{ch}x},$$

其中 $\operatorname{ch}x$ 的反函数在 $x>0$ 的范围内考虑。

**习题 A-5** @189

设某区间上的连续可微函数 $y=y(x)$，$z=z(x)$ 由方程组

$$\begin{cases} x^2+2y^2+3z^2=1,\\ x^3+3y^3+9z^3=0 \end{cases}$$

确定。试求 $y'(x)$，$z'(x)$。

**习题 A-6** @189

设某区域内的连续可微函数 $u=u(x,w)$，$v=v(x,w)$ 由方程组

$$\begin{cases} x^2+2u^2+3v^2+w^4=1,\\ x+u+v+w=0 \end{cases}$$

确定。试求 $\dfrac{\partial u}{\partial x}$，$\dfrac{\partial u}{\partial w}$，$\dfrac{\partial v}{\partial x}$，$\dfrac{\partial w}{\partial x}$。

**习题 A-7** @189

设某区域内的连续可微函数 $v=v(x,u)$，$w=w(x,u)$ 由方程组

$$\begin{cases} x^2+2u^2+3v^2+w^4=1,\\ x+u+v+w=0 \end{cases}$$

确定。试求 $\dfrac{\partial u}{\partial x}$，$\dfrac{\partial w}{\partial u}$，$\dfrac{\partial v}{\partial x}$，$\dfrac{\partial w}{\partial x}$。

**习题 A-8** @189

设某区间上的连续可微函数 $y=y(x)$ 由参数方程组

$$\begin{cases} x=2\mathrm{e}^t-\cos t,\\ y=t-\sin t, \end{cases}\quad t\in[0,2\pi]$$

确定。试求 $y'(x)$。

**习题 B-1** @190

若 $\Omega$ 是 $\mathbb{R}^n$ 中的区域，$A\colon \Omega\to \mathbb{R}^{n\times n}$ 以及 $g\colon \Omega\to \mathbb{R}^n$ 可微，$f(x)=A(x)g(x)$。试计算 $f_x$。

**习题 B-2** @190

试构造一个在 $[0,1]$ 上处处可导的函数，使得其导函数在 $[0,1]$ 上无界。

**习题 B-3** @190

试仿照习题 A 第 2 题编写一些习题。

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

#### 习题（p196–198）

**习题 A-1** @196

计算以下函数在 $x=0$ 处的各阶导数，或给出递推公式：

(1) $y=\tan^2 x$；

(2) $y=\arctan x$；

(3) $y=\arcsin x$；

(4) $y=\dfrac{x^2+3x+3}{x^2-3x+2}$；

(5) $y=\cos^3 x$；

(6) $y=\dfrac{x}{x^2+x+1}$；

(7) $y=(1+x)^{2+x}$；

(8) $y=\begin{cases}\mathrm{e}^{-x^{-2}}, & x\neq 0,\\ 0, & x=0.\end{cases}$

**习题 A-2** @197

设

$$f(x)=\begin{cases} ax^2+b\cos x, & x<0,\\ \mathrm{e}^x+\ln(1+x)+cx, & x\geqslant 0. \end{cases}$$

问当 $a,b,c$ 取何值时，$f$ 是 $\mathbb{R}$ 上的二阶连续可导函数。

**习题 A-3** @197

设某区域内的连续可微函数 $u=u(x,w)$，$v=v(x,w)$ 由方程组

$$\begin{cases} x^2+2u^2+3v^2+w^4=1,\\ x+u+v+w=0 \end{cases}$$

确定。试求 $\dfrac{\partial^2 u}{\partial x^2}$，$\dfrac{\partial^2 u}{\partial x\partial w}$。

**习题 A-4** @197

设某区域 $\Omega\subset \mathbb{R}^n$ 内，$n$ 阶方阵值函数 $A(\cdot)=(a_{ij}(\cdot))$ 连续可微，实函数 $f$ 连续，实函数 $u$ 在 $\Omega$ 内二阶连续可微且满足方程

$$\sum_{i,j=1}^{n}\frac{\partial}{\partial x_i}\left(a_{ij}(x)\frac{\partial u(x)}{\partial x_j}\right)=f(x).$$

作变量代换 $x=Ps$，其中 $P$ 为可逆常数矩阵，试将上述方程化为关于 $v(s)=u(Ps)$ 的方程。

**习题 A-5** @197

设 $f(x,y)=\ln\sqrt{x^2+y^2+z^2}\ ((x,y)\neq(0,0))$。试计算 $f_{xx}(x,y)+f_{yy}(x,y)$。

**习题 A-6** @197

设 $f(x,y,z)=\dfrac{1}{\sqrt{x^2+y^2+z^2}}\ ((x,y,z)\neq(0,0,0))$。试计算 $f_{xx}(x,y,z)+f_{yy}(x,y,z)+f_{zz}(x,y,z)$。

**习题 A-7** @197

设二元实函数 $f$ 在不包含原点的一个区域内有二阶的连续偏导数。作变量代换

$$\begin{cases} x=r\cos\theta,\\ y=r\sin\theta, \end{cases}$$

其中 $r>0$，$\theta\in[0,2\pi)$。试用 $f$ 关于 $r,\theta$ 的二阶偏导数表示 $f_{xx}+f_{yy}$。

**习题 A-8** @197

设三元实函数 $f$ 在不包含原点的一个区域内有二阶的连续偏导数。作变量代换

$$\begin{cases} x=r\cos\theta\sin\varphi,\\ y=r\sin\theta\sin\varphi,\\ z=r\cos\varphi, \end{cases}$$

其中 $r>0$，$\theta\in[0,2\pi)$，$\varphi\in[0,\pi]$。试用 $f$ 关于 $r,\theta,\varphi$ 的二阶偏导数表示 $f_{xx}+f_{yy}+f_{zz}$。

**习题 A-9** @197

设 $m\geqslant 1$，证明：复数 $z_0$ 为非零多项式 $P$ 的 $m$ 重根当且仅当

$$P(z_0)=P'(z_0)=\cdots=P^{(m-1)}(z_0)=0,$$

但 $P^{(m)}(z_0)\neq 0$。

**习题 A-10** @197

当 $a$ 为何值时，$x^4-9x^2+ax+12=0$ 有重根？

**习题 A-11** @197

设 $\alpha>1$，$M>0$，$[a,b]$ 上的实函数 $f$ 满足

$$|f(x)-f(y)|\leqslant M|x-y|^{\alpha},\quad \forall\, x,y\in[a,b].$$

证明：$f$ 在 $[a,b]$ 上恒为常数。

**习题 A-12** @197

设 $\alpha\in\mathbb{C}$，$n\in\mathbb{Z}$，证明：

$$\frac{\mathrm{d}}{\mathrm{d}x}(x+\alpha)^{n}=n(x+\alpha)^{n-1},\quad x\neq-\alpha.$$

**习题 B-1** @198

设 $P_1,P_2,Q_1,Q_2$ 均为非零多项式，满足

$$\frac{1}{P(t)}=\frac{Q_1(t)}{P_1(t)}+\frac{Q_2(t)}{P_2(t)},$$

其中 $P(t)=P_1(t)P_2(t)$。若 $f,f_1,f_2$ 为 $I$ 上的光滑函数，满足 $P_1(D)f_1(x)=P_2(D)f_2(x)=f(x)$，证明：$F(x)=Q_1(D)f_1(x)+Q_2(D)f_2(x)$ 满足 $P(D)F(x)=f(x)$。

**习题 B-2** @198

设实函数 $y$ 在 $(0,+\infty)$ 上两阶可导，满足

$$(1+x^2)y''(x)+4xy'(x)+2y(x)=0.$$

令 $z(x)=\dfrac{1+x^2}{1+x}y(x)$。试导出 $z$ 的微分方程（比较两种方法：对等式 $y(x)=\dfrac{1+x}{1+x^2}z(x)$ 求导和对等式 $(1+x)z(x)=(1+x^2)y(x)$ 求导）。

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

#### 习题（p204–205）

**习题 A-1** @204

计算 $\sin x$，$\cos x$ 在 $x=\dfrac{\pi}{2},\dfrac{\pi}{3},\dfrac{\pi}{4}$ 等点的值。

**习题 A-2** @204

证明 $\pi>2\sqrt{2}$。

**习题 A-3** @204

证明：$\forall\, x\in\left(0,\dfrac{\pi}{2}\right)$，成立

$$\sin x<x<4\sin\frac{x}{2}-\sin x.$$

**习题 A-4** @204

计算 $(x^3\mathrm{e}^x\sin x)^{(100)}$。

**习题 A-5** @204

证明：不恒为零的 $n$ 阶三角多项式

$$a_0+\sum_{k=1}^{n}(a_k\cos kx+b_k\sin kx)$$

在 $[0,2\pi)$ 内至多只有 $2n$ 个零点（含重数）。

**习题 A-6** @204

利用上一题的结论证明习题 2.7.B 第 5 题中的等式：

$$\sin\pi x=(2n+1)\sin\frac{\pi x}{2n+1}\prod_{k=1}^{n}\left(1-\frac{\sin^2\dfrac{\pi x}{2n+1}}{\sin^2\dfrac{k\pi}{2n+1}}\right),\quad \forall\, x\in\mathbb{R}.$$

**习题 B-1** @205

求 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n!}$ 的和。

**习题 B-2** @205

设 $z\in\mathbb{C}$，证明：$\lim\limits_{n\to+\infty}\left(1+\dfrac{z}{n}\right)^{n}=\mathrm{e}^z$。

**习题 B-3** @205

不借助于复指数函数证明 (4.4.12)，(4.4.13)，(4.4.16) 和 (4.4.17) 式。

**习题 B-4** @205

考虑 Euler 公式

$$\sin x=x\prod_{n=1}^{\infty}\left(1-\frac{x^2}{n^2\pi^2}\right).$$

两端展开后，形式上我们有

$$\begin{aligned} \sum_{n=0}^{\infty}\frac{(-1)^n}{(2n+1)!}x^{2n+1} ={}&x-\sum_{k=1}^{\infty}\frac{1}{k^2}\frac{x^3}{\pi^2}+\cdots+\sum_{k_1=1}^{\infty}\sum_{k_2=k_1+1}^{\infty}\frac{1}{k_1^2k_2^2}\frac{x^5}{\pi^4}+\cdots\\ &+(-1)^n\sum_{1\leqslant k_1<k_2<\cdots<k_n}\frac{1}{k_1^2k_2^2\cdots k_n^2}\frac{x^{2n+1}}{\pi^{2n}}+\cdots. \end{aligned}$$

比较系数得到

$$\sum_{1\leqslant k_1<k_2<\cdots<k_n}\frac{1}{k_1^2k_2^2\cdots k_n^2}=\frac{\pi^{2n}}{(2n+1)!},\quad n\geqslant 1.$$

特别地，

$$\sum_{k=1}^{\infty}\frac{1}{k^2}=\frac{\pi^2}{6},\quad \sum_{1\leqslant k_1<k_2}\frac{1}{k_1^2k_2^2}=\frac{\pi^4}{120}.$$

试严格证明上述关系式。

**习题 B-5** @205

利用前述 Euler 公式，形式上我们有

$$x\prod_{n=1}^{\infty}\left(1+\frac{x^2}{n^2\pi^2}\right)=\frac{\sin \mathrm{i}x}{\mathrm{i}}=\frac{\mathrm{e}^{\mathrm{i}\cdot \mathrm{i}x}-\mathrm{e}^{-\mathrm{i}\cdot \mathrm{i}x}}{\mathrm{i}\cdot 2\mathrm{i}}=\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2},\quad \forall\, x\in\mathbb{R}.$$

试严格证明

$$\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}=x\prod_{n=1}^{\infty}\left(1+\frac{x^2}{n^2\pi^2}\right),\quad \forall\, x\in\mathbb{R}.$$

**习题 B-6** @205

证明

$$\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}=\prod_{n=0}^{\infty}\left(1+\frac{x^2}{\pi^2\left(n+\dfrac12\right)^2}\right),\quad \forall\, x\in\mathbb{R}.$$

**习题 B-7** @205

仿习题 A 第 6 题给出一些新的等式。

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

#### 习题（p213）

**习题 A-1** @213

计算

$$\int\frac{\sin^2x}{\cos2x+1}\,\mathrm{d}x.$$

**习题 A-2** @213

对于复数 $\lambda$ 以及实数 $x>0$，定义 $x^{\lambda}=\mathrm{e}^{\lambda\ln x}$。验证：

$$\frac{\mathrm{d}}{\mathrm{d}x}x^{\lambda}=\lambda x^{\lambda-1}.$$

**习题 A-3** @213

设 $a<c<b$，$f$ 在 $(a,b)$ 内连续，$F$ 在 $(a,c)$ 与 $(c,b)$ 内均为 $f$ 的原函数，且 $F$ 在 $(a,b)$ 内连续。证明：$F$ 是 $f$ 在 $(a,b)$ 内的原函数。

**习题 A-4** @213

试用有限覆盖定理证明引理 5.1.1。

**习题 B-1** @213

考虑去心圆盘 $D=\{(x,y)\mid 0<x^2+y^2<1\}$ 以及函数

$$P(x,y)=\frac{y}{x^2+y^2},\qquad Q(x,y)=-\frac{x}{x^2+y^2}.$$

证明在 $D$ 内成立

$$\frac{\partial P(x,y)}{\partial y}=\frac{\partial Q(x,y)}{\partial x},$$

但不存在在 $D$ 内可微的二元函数 $f(x,y)$ 使得

$$\mathrm{d}f(x,y)=P(x,y)\mathrm{d}x+Q(x,y)\mathrm{d}y,\qquad (x,y)\in D.$$

（原书作“不存在在 $D$ 内可微”，衍一“在”，按原样录）

**习题 B-2** @213

在例 5.1.1 中，在确定原函数 $F$ 在 $\pm1$ 处的相关常数时，我们只考虑了 $F$ 的连续性，而没有去考虑 $F$ 在 $\pm1$ 的可微性。试说明这样做是合理的，并把这种合理性抽象成一个习题。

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

#### 习题（p219）

**习题 A-1** @219

分别用以下变量代换计算 $\displaystyle\int\sqrt{4-x^2}\,\mathrm{d}x$：

(1) $x=2\sin t\left(t\in\left[\dfrac{\pi}{2},\dfrac{3\pi}{2}\right]\right)$；

(2) $x=2\cos t\ (t\in[0,\pi])$。

**习题 A-2** @219

计算

$$\int\frac{1-2\ln x}{x^3-x\ln x}\,\mathrm{d}x.$$

**习题 A-3** @219

计算

$$\int\frac{\mathrm{d}x}{x(x^2+4)^{\frac{3}{2}}}.$$

**习题 A-4** @219

计算

$$\int\frac{\mathrm{e}^x-1}{x\mathrm{e}^x+1}\,\mathrm{d}x.$$

**习题 A-5** @219

设 $f$ 是区间 $[a,b]$ 上的实连续函数，$\varphi$ 在区间 $[\alpha,\beta]$ 上连续，在 $(\alpha,\beta)$ 内可导且导数恒正，$\varphi(\alpha)=a$，$\varphi(\beta)=b$。记 $\psi$ 为 $\varphi$ 的反函数。证明：若在 $(\alpha,\beta)$ 上成立

$$\int f(\varphi(t))\varphi'(t)\,\mathrm{d}t=G(t)+C,$$

则 $G(\alpha^+)$ 与 $G(\beta^-)$ 存在。进一步，令 $G(\alpha)=G(\alpha^+)$，$G(\beta)=G(\beta^-)$，则在 $[a,b]$ 上有

$$\int f(x)\,\mathrm{d}x=G(\psi(x))+C.$$

**习题 B-1** @219

试给出 $\dfrac{1}{2+\cos x+\sin x}$ 在 $[-2\pi,2\pi]$ 上的一个原函数。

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

#### 习题（p222–223）

**习题 A-1** @222

计算以下不定积分：

(1) $\displaystyle\int x^3\ln^2x\,\mathrm{d}x$；

(2) $\displaystyle\int x^4\mathrm{e}^x\,\mathrm{d}x$；

(3) $\displaystyle\int x\arctan x\,\mathrm{d}x$；

(4) $\displaystyle\int x^2\arcsin x\,\mathrm{d}x$；

(5) $\displaystyle\int x^2\arcsin^2x\,\mathrm{d}x$；

(6) $\displaystyle\int x^3\arcsin^2x\,\mathrm{d}x$；

(7) $\displaystyle\int x^2(2\sec^2x-3\sec^4x)\,\mathrm{d}x$；

(8) $\displaystyle\int x^2\mathrm{e}^{3x}\cos4x\,\mathrm{d}x$。

**习题 A-2** @222

试用不同的方法推导 (5.3.3)—(5.3.6) 式。

**习题 A-3** @223

给出积分 $\displaystyle\int(1+x^2)^{\frac{3}{2}}\mathrm{d}x$，$\displaystyle\int(1+x^2)^{-\frac{3}{2}}\mathrm{d}x$ 与积分 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{1+x^2}}$ 的联系。

**习题 A-4** @223

给出积分 $\displaystyle\int(x^2-1)^{\frac{3}{2}}\mathrm{d}x$，$\displaystyle\int(x^2-1)^{-\frac{3}{2}}\mathrm{d}x$ 与积分 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x^2-1}}$ 的联系。

**习题 A-5** @223

计算

$$\int\left(\mathrm{e}^x\left(\ln x+\frac{1}{x}\right)+\ln x+1\right)\mathrm{d}x.$$

**习题 A-6** @223

设连续可微函数 $y=y(x)$ 由方程 $\mathrm{e}^y+y+x=1$ 确定。

(1) 计算 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$。

(2) 计算 $\displaystyle\int y(x)\,\mathrm{d}x$。

(3) 任取 $x_0\in\mathbb{R}$，定义 $x_{n+1}=y(x_n)\ (n\geqslant0)$。证明：$\{x_n\}$ 收敛并求其极限。

**习题 B-1** @223

考虑熟知的那些函数的两两组合，试计算其乘积的不定积分。

**习题 B-2** @223

设 $m,n$ 为整数，讨论不同情形下，什么方法是计算不定积分 $\displaystyle\int\sin^mx\cos^nx\,\mathrm{d}x$ 最简单的方法。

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

#### 习题（p228–229）

**习题 A-1** @228

计算

$$\int\frac{\mathrm{d}x}{3+\cos x}.$$

**习题 A-2** @229

设 $Q(x,y)$ 为 $x,y$ 的有理函数，$ac-bd\neq0$，$m\geqslant2$，验证变量代换 $t=\sqrt[m]{\dfrac{ax+b}{cx+d}}$ 将积分

$$\int Q\left(x,\sqrt[m]{\frac{ax+b}{cx+d}}\right)\mathrm{d}x$$

转化为有理函数的积分。试利用这一变换计算以下积分：

(1) $\displaystyle\int\frac{1}{x}\sqrt{\frac{x+2}{x-1}}\,\mathrm{d}x$；

(2) $\displaystyle\int\frac{1}{x+1}\sqrt[3]{\frac{x-2}{x+2}}\,\mathrm{d}x$；

(3) $\displaystyle\int\sqrt{x^2-3x+2}\,\mathrm{d}x$；

(4) $\displaystyle\int\sqrt{4-3x-x^2}\,\mathrm{d}x$。

**习题 A-3** @229

设 $Q(x,y)$ 为 $x,y$ 的有理函数，$a>0$，试讨论变量代换 $t=\sqrt{ax^2+bx+c}+\sqrt{a}x$ 与 $t=\sqrt{ax^2+bx+c}-\sqrt{a}x$ 在将积分 $\displaystyle\int Q(x,\sqrt{ax^2+bx+c})\mathrm{d}x$ 转化为有理函数积分时的适用性。进一步，试利用上述变换计算第 2 题的 (1)，(3)。

**习题 A-4** @229

设 $Q(x,y)$ 为 $x,y$ 的有理函数，$c>0$，$b^2-4ac\neq0$，试讨论变量代换

$$t=\frac{\sqrt{ax^2+bx+c}+\sqrt{c}}{x},\qquad t=\frac{\sqrt{ax^2+bx+c}-\sqrt{c}}{x}$$

在将积分 $\displaystyle\int Q(x,\sqrt{ax^2+bx+c})\mathrm{d}x$ 转化为有理函数积分时的适用性。进一步，试利用上述变换计算第 2 题的 (3)，(4)。

**习题 A-5** @229

求 $A,B$ 使得

$$3\cos x+4\sin x=A(2\cos x+\sin x)+B(2\cos x+\sin x)'.$$

由此计算积分

$$\int\frac{3\cos x+4\sin x}{2\cos x+\sin x}\,\mathrm{d}x.$$

**习题 B-1** @229

设 $Q,Q_1,Q_2$ 为有理函数，对于使得 $Q(x),Q_1(x),Q_2(x)$ 都有意义的实数 $x$，成立 $Q_1(x)+Q_2(x)=Q(x)$。证明：对于使得 $Q(z),Q_1(z),Q_2(z)$ 都有意义的复数 $z$，成立 $Q_1(z)+Q_2(z)=Q(z)$。

**习题 B-2** @229

设 $Q,Q_1,Q_2$ 为有理函数，对于使得 $Q(x),Q_1(x),Q_2(x)$ 都有意义的实数 $x$，成立 $Q_1(x)Q_2(x)=Q(x)$。证明：对于使得 $Q(z),Q_1(z),Q_2(z)$ 都有意义的复数 $z$，成立 $Q_1(z)Q_2(z)=Q(z)$。

**习题 B-3** @229

讨论在复平面 $\mathbb{C}$ 的什么子区域内，可以连续地定义 $w=\ln z$ 使得 $\mathrm{e}^w=z$。进一步，

(1) 考察对于复数 $z_0$，等式

$$\int\frac{\mathrm{d}x}{x+z_0}=\ln(x+z_0)+C$$

的合理性。

(2) 考察在不同区域内，一阶微分形式 $\dfrac{\mathrm{d}x+\mathrm{i}\,\mathrm{d}y}{x+\mathrm{i}y}$ 的原函数的存在性。

(3) 设 $n\geqslant2$，考察在不同区域内，一阶微分形式 $\dfrac{\mathrm{d}x+\mathrm{i}\,\mathrm{d}y}{(x+\mathrm{i}y)^n}$ 的原函数的存在性。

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

#### 习题（p235–236）

**习题 A-1** @235

求解下列方程：

(1) $x(1+x^2)y'=(1-x^2)y$；

(2) $y(x^2-1)y'=x(1-y^2)$；

(3) $y'-\dfrac{y}{x+2}=\dfrac{1}{(x+2)^2}$；

(4) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y}{x+y^3}$；

(5) $\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{y}{x}-y^2\ln x=0$。

**习题 A-2** @235

试给出方程 $y'=y^{\frac{2}{3}}$ 在 $\mathbb{R}$ 上的所有解。

**习题 B-1** @236

若 $P,Q$ 是满足 (5.5.11) 式的可微函数，证明 $\dfrac{1}{xP(x,y)+yQ(x,y)}$ 是方程 $P(x,y)\mathrm{d}x+Q(x,y)\mathrm{d}y=0$ 的一个积分因子。

**习题 B-2** @236

求解方程

$$(x^3y-y^5)\mathrm{d}x+(-x^4+x^2y^3)\mathrm{d}y=0.$$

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

#### 习题（p247–248）

**习题 A-1** @247

设一元实函数 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，$f(a)=f(b)=0$。证明：

(1) 存在 $\xi\in(a,b)$ 使得 $\xi^2f(\xi)+f'(\xi)=0$。

(2) 存在 $\xi\in(a,b)$ 使得 $f^2(\xi)\sin\xi+f'(\xi)=0$。

**习题 A-2** @247

设实函数 $f$ 在 $[a,b]$ 上可导，$f(a)=f(b)=0$。证明：存在 $\xi\in(a,b)$ 使得

$$f^3(\xi)+f'(\xi)=0.$$

**习题 A-3** @247

设实函数 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内两阶可导。已知 $f(0)=f(1)=0$，$f\left(\frac{1}{2}\right)=\frac{1}{4}$。证明：存在 $\xi\in(0,1)$，使得 $f''(\xi)=-2$。

**习题 A-4** @247

设实函数 $f$ 在 $[0,1]$ 上有二阶导数，且

$$f(0)=1,\qquad f(1)=3\mathrm{e},\qquad f'(1)=5\mathrm{e}.$$

证明或证伪：存在 $\xi\in(0,1)$ 使得

$$f''(\xi)-2f'(\xi)+f(\xi)=0.$$

**习题 A-5** @247

设一元实函数 $f$ 在 $[1,2]$ 上有二阶导数，且 $f(2)=0$。令 $F(x)=(x-1)^2f(x)$，证明：存在 $\xi\in(1,2)$ 使得 $F''(\xi)=0$。

**习题 A-6** @247

设 $\delta>0$，在 $(-\delta,\delta)$ 内，一元实函数 $f$ 可微，且满足

$$f(x+y)=\frac{f(x)+f(y)}{1-f(x)f(y)},\qquad \forall x,y,x+y\in(-\delta,\delta).$$

试求 $f$。

**习题 A-7** @247

设 $a_1=2$，$a_2=3$，$a_{n+2}=a_{n+1}+\dfrac{1}{\ln a_n}$（$n\geqslant1$）。证明：$\lim\limits_{n\to+\infty}\dfrac{a_n\ln a_n}{n}$ 存在并求其值。

**习题 A-8** @247

设 $\psi$ 是 $(0,+\infty)$ 上局部有界的实值函数，满足

$$\psi(xy)=\psi(x)+\psi(y),\qquad \forall x,y\in(0,+\infty).$$

试证明：

(1) $\psi$ 在 $(0,+\infty)$ 上某一点连续，进而在 $(0,+\infty)$ 上每一点连续。

(2) 对任何 $x>0$ 以及有理数 $q$，$\psi(x^q)=q\psi(x)$。

(3) 对任何 $x>0$ 以及实数 $y$，$\psi(x^y)=y\psi(x)$。特别地，对任何 $x>0$ 成立 $\psi(x)=\psi(\mathrm{e})\ln x$。

**习题 A-9** @248

若对任何 $x,y\in\mathbb{R}$，$\mathbb{R}$ 上不恒为零的一元实函数 $f$ 满足 $f(x+y)=f(x)f(y)$。进一步，$f$ 在 $\mathbb{R}$ 上局部有界，证明：存在常数 $a$ 使得 $f(x)=a^x$，$\forall x\in\mathbb{R}$。

**习题 A-10** @248

举例说明中值定理对于复值函数不成立。

**习题 A-11** @248

设 $f,g\in C[a,b]$，$g$ 严格单调。证明：存在 $[a_1,b_1]\subset[a,b]$ 使得 $b_1-a_1=\dfrac{b-a}{2}$，且

$$\frac{f(b_1)-f(a_1)}{g(b_1)-g(a_1)}=\frac{f(b)-f(a)}{g(b)-g(a)}.$$

**习题 B-1** @248

若对任何 $x,y\in\mathbb{R}$，$\mathbb{R}$ 上的一元复值函数 $f$ 满足 $f(x+y)=f(x)f(y)$。进一步，$f$ 在 $\mathbb{R}$ 上局部有界。试问，$f$ 的解具有什么形式？

**习题 B-2** @248

在上一题中，假设 $f$ 的取值为 $n$ 阶方阵，结论又如何？

**习题 B-3** @248

设 $f$ 在 $(a,b)$ 内连续且有右导数 $f'_+(x)=x\arctan x$。证明：$f$ 在 $(a,b)$ 内连续可导。

**习题 B-4** @248

设实函数 $f$ 在 $[0,+\infty)$ 上有两阶的连续导数，满足 $f(0)=f'(0)=0$ 以及

$$f''(x)+3f'(x)+2f(x)\geqslant0.$$

证明：$f(x)\geqslant0$（$\forall x\in[0,+\infty)$）。

**习题 B-5** @248

设实函数 $f$ 在区间 $[-1,1]$ 上连续，在 $(-1,1)$ 内三阶可导。证明：存在 $\xi\in(-1,1)$ 使得

$$f'''(\xi)=3\left(f(1)-f(-1)-2f'(0)\right).$$

**习题 B-6** @248

设实函数 $f$ 为 $\mathbb{R}$ 上的有界可微函数，且对任何 $x$ 均有 $|f'(x)|<1$。证明：存在 $M<1$ 使得对任何 $x\in\mathbb{R}$ 成立 $|f(x)-f(0)|\leqslant M|x|$。

进一步，是否有常数 $K<1$，使得对任何 $x,y\in\mathbb{R}$，均有 $|f(x)-f(y)|\leqslant K|x-y|$？

**习题 B-7** @248

设实函数 $f$ 是 $\mathbb{R}$ 上的连续可导函数，且 $\forall x\in\mathbb{R}$，$f'(x)>f(f(x))$。证明：$\forall x\geqslant0$，$f(f(f(x)))\leqslant0$。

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

#### 习题（p256–257）

**习题 A-1** @256

设 $x_0\in(0,\pi)$，$x_{n+1}=\sin x_n$（$n\geqslant0$）。计算 $\lim\limits_{n\to+\infty}\sqrt{n}\,x_n$。

**习题 A-2** @256

计算 $\lim\limits_{x\to0}\left(\dfrac{\arcsin x}{x}\right)^{\frac{1}{x^2}}$。

**习题 A-3** @256

计算 $\lim\limits_{x\to+\infty}\left(\left(x^3-x^2+\dfrac{x}{2}\right)\mathrm{e}^{\frac{1}{x}}-\sqrt{x^6+x}\right)$。

**习题 A-4** @256

计算：

(1)

$$\lim_{x\to0}\frac{\arctan(\sin x)-\arctan(\ln(1+x))}{x^2}.$$

(2)

$$\lim_{x\to0}\frac{(1+\tan x)^{\frac{3}{2}}-(1+x)^{\frac{3}{2}}}{x^3}.$$

(3)

$$\lim_{x\to0}\left(\frac{1}{\ln\left(x+\sqrt{1+x^2}\right)}-\frac{1}{\ln(1+x)}\right).$$

(4)

$$\lim_{x\to0}\frac{\left(1+\dfrac{x}{1+x}\right)^{\frac{1+x}{x}}-(1+\tan x)^{\frac{1}{\tan x}}}{x^2}.$$

**习题 A-5** @257

设 $f$ 在 $[a,b]$ 上两阶可导，且满足 $|f''(x)|\leqslant M|f(x)|$，$f(a)=f'(a)=0$，其中 $M$ 为一常数。证明 $f(x)\equiv0$。

**习题 A-6** @257

设 $f$ 在 $[0,+\infty)$ 上可导，且 $f'(x)$ 在 $[0,+\infty)$ 上一致连续，$\lim\limits_{x\to+\infty}f(x)$ 存在。证明 $\lim\limits_{x\to+\infty}f'(x)=0$。

**习题 A-7** @257

设 $f$ 在 $\mathbb{R}$ 上连续可微，且 $f(x+1)-f(x)=f'(x)$（$\forall x\in\mathbb{R}$），$\lim\limits_{x\to+\infty}f'(x)=c$。证明 $f'(x)\equiv c$。

**习题 B-1** @257

设 $x\in(0,1)$，$p>0$，试考察级数

$$(\sin x)^p-(\sin(\sin x))^p+(\sin(\sin(\sin x)))^p-(\sin(\sin(\sin(\sin x))))^p+\cdots$$

的收敛性（含绝对收敛性）。

**习题 B-2** @257

设 $n\geqslant1$，$P$ 为 $n$ 阶实系数多项式，则对于 $\mathbb{R}$ 上任何 $n$ 次可导的实函数 $f$，$\lim\limits_{x\to+\infty}P(D)f(x)=0$ 均蕴涵 $\lim\limits_{x\to+\infty}f(x)=0$ 的充要条件是 $P$ 的所有零点都有负实部。

**习题 B-3** @257

设 $f$ 在 $[1,+\infty)$ 上连续，在 $(1,+\infty)$ 上可导，且 $\mathrm{e}^{x^2}f'(x)$ 在 $(1,+\infty)$ 上有界，则在什么条件下可得 $x\mathrm{e}^{x^2}f(x)$ 在 $[1,+\infty)$ 上有界？

**习题 B-4** @257

设实函数 $f$ 在 $\mathbb{R}$ 上有界、可导且 $|f'(x)|<1$（$\forall x\in\mathbb{R}$），又设 $x_0\in\mathbb{R}$，$x_{n+1}=f(x_n)$（$n\geqslant0$），证明 $\{x_n\}$ 收敛。

**习题 B-5** @257

设实函数 $f$ 在 $\mathbb{R}$ 上可导且 $|f'(x)|<1$（$\forall x\in\mathbb{R}$），又设 $x_0\in\mathbb{R}$，$x_{n+1}=f(x_n)$（$n\geqslant0$），证明 $\{x_n\}$ 收敛或举例说明 $\{x_n\}$ 可能发散。

**习题 B-6** @257

设 $\boldsymbol{F}:\mathbb{R}^n\to\mathbb{R}^n$ 是可微的有界函数，$\|\boldsymbol{F}_{\boldsymbol{x}}(\boldsymbol{x})\|<1$（$\forall\boldsymbol{x}\in\mathbb{R}^n$）。任取 $\boldsymbol{x}_0\in\mathbb{R}^n$，令 $\boldsymbol{x}_{k+1}=\boldsymbol{F}(\boldsymbol{x}_k)$（$k\geqslant0$），证明 $\{\boldsymbol{x}_k\}$ 收敛。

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

#### 习题（p272–274）

**习题 A-1** @272

设 $E\subset\mathbb{R}^n$ 为凸集。证明 $f:E\to\mathbb{R}$ 为凸函数当且仅当集合 $\{(x,y)\mid y\geqslant f(x),x\in E\}$ 为凸集。

**习题 A-2** @272

证明：凸函数的定义 6.3.1 与定义 6.3.1′ 是等价的。

**习题 A-3** @273

设区间 $I$ 上的实函数 $f$ 在某一点 $x_0\in I$ 的附近有界，且 $f$ 为 $I$ 上的中点凸函数。尝试按以下步骤证明 $f$ 为 $I$ 上的凸函数：

(1) 证明 $f$ 在 $I$ 的任何有界闭子区间上有界。

(2) 证明 $f$ 在 $I$ 的内点连续。

(3) 证明 $f$ 为 $I$ 上的凸函数。

**习题 A-4** @273

直接利用中值定理，证明定理 6.3.10 的 (v)—(vi) 以及定理 6.3.11。

**习题 A-5** @273

设 $0<a<b$，$f$ 在 $[0,b]$ 上连续可导，在 $[0,a]$ 上为凹函数，在 $[a,b]$ 上为凸函数，$f'(0)>f'(b)$。证明：存在正整数 $n_0$，使得对任何 $n\geqslant n_0$，以及满足 $a_1+a_2+\cdots+a_n=b$ 的非负数列 $a_1,a_2,\cdots,a_n$，成立

$$f(a_1)+f(a_2)+\cdots+f(a_n)\leqslant nf\left(\frac{b}{n}\right).$$

**习题 A-6** @273

设 $a,b,c$ 为满足 $a+b+c=1$ 的非负实数，求证：

(1)

$$\frac{a}{1+a^3}+\frac{b}{1+b^3}+\frac{c}{1+c^3}\leqslant\frac{27}{28}.$$

(2)

$$\frac{a}{1+a^2}+\frac{b}{1+b^2}+\frac{c}{1+c^2}\leqslant\frac{9}{10}.$$

(3)

$$\frac{1}{1+a^2}+\frac{1}{1+b^2}+\frac{1}{1+c^2}\leqslant\frac{27}{10}.$$

(4)

$$\frac{1}{\sqrt{1+a^2}}+\frac{1}{\sqrt{1+b^2}}+\frac{1}{\sqrt{1+c^2}}\leqslant\frac{9}{\sqrt{10}}.$$

**习题 A-7** @273

设 $a<b<c<d$，$f$ 在 $[a,c]$ 和 $[b,d]$ 上为凸函数，证明 $f$ 在 $[a,d]$ 上为凸函数。

**习题 A-8** @273

设 $f$ 为区间 $I$ 上的凸函数。若 $x,y,s,t\in I$ 满足 $x<s$ 且 $y<t$，进一步，$x\leqslant y$ 且 $s\leqslant t$，证明：

$$\frac{f(s)-f(x)}{s-x}\leqslant\frac{f(t)-f(y)}{t-y}$$

（如题图 6.1 所示）。

**习题 B-1** @273

设 $\alpha<1$，且正项级数 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，证明 $\sum\limits_{n=1}^{\infty}M_\alpha(a_1,a_2,\cdots,a_n)$ 收敛。

**习题 B-2** @273

设凸区域 $\Omega$ 内的凸函数 $f$ 在点 $\boldsymbol{x}_0$ 的偏导数都存在，证明 $f$ 在点 $\boldsymbol{x}_0$ 可微。

**习题 B-3** @273

设 $E\subset\mathbb{R}^n$ 为非空凸闭集，$\boldsymbol{x}_0\notin E$。证明存在唯一的 $\boldsymbol{x}\in E$ 使得 $|\boldsymbol{x}-\boldsymbol{x}_0|=\inf\limits_{\boldsymbol{y}\in E}|\boldsymbol{y}-\boldsymbol{x}_0|$（如题图 6.2 所示）。进一步，对任何 $\boldsymbol{y}\in E$，$[0,1]$ 上的函数 $F(\alpha)=|\boldsymbol{x}+\alpha(\boldsymbol{y}-\boldsymbol{x})-\boldsymbol{x}_0|^2$ 在点 $0$ 取到最小值，以此证明 $\boldsymbol{x}$ 是如下不等式的唯一解：

$$\langle\boldsymbol{x}_0-\boldsymbol{x},\boldsymbol{y}-\boldsymbol{x}\rangle\leqslant0,\qquad \forall\boldsymbol{y}\in E.$$

**习题 B-4** @274

设 $E\subset\mathbb{R}^n$ 为非空凸闭集，$\boldsymbol{x}_0\in\partial E$。证明存在一列 $E$ 外的点列 $\{\boldsymbol{x}_k\}$ 收敛于 $\boldsymbol{x}_0$。

**习题 B-5** @274

设 $E\subset\mathbb{R}^n$ 为非空凸闭集，$\boldsymbol{x}_0\in\partial E$。证明存在非零向量 $\boldsymbol{\mu}$ 使得

$$\langle\boldsymbol{\mu},\boldsymbol{x}-\boldsymbol{x}_0\rangle\leqslant0,\qquad \forall\boldsymbol{x}\in E.$$

平面 $\langle\boldsymbol{\mu},\boldsymbol{x}-\boldsymbol{x}_0\rangle=0$ 称为 $E$ 在点 $\boldsymbol{x}_0$ 的支撑面。

**习题 B-6** @274

设 $f$ 是区域 $\Omega\subset\mathbb{R}^n$ 中的凸函数。证明 $f$ 的上境集 $E=\{(x,y)\mid y\geqslant f(x),x\in\Omega\}$ 为凸集。进一步，证明 $\overline{E}$ 也是凸集。

任取 $\boldsymbol{x}_0\in\Omega$，设 $\langle\boldsymbol{\mu},\boldsymbol{x}-\boldsymbol{x}_0\rangle+\langle\gamma,y-f(\boldsymbol{x}_0)\rangle=0$ 为 $\overline{E}$ 在点 $(\boldsymbol{x}_0,f(\boldsymbol{x}_0))$ 处的支撑面。证明 $\gamma<0$，且

$$f(\boldsymbol{x})\geqslant f(\boldsymbol{x}_0)-\frac{1}{\gamma}\boldsymbol{\mu}\cdot(\boldsymbol{x}-\boldsymbol{x}_0),\qquad \forall\boldsymbol{x}\in\Omega.$$

**习题 B-7** @274

试构造严格凸函数 $f\in C^2(\mathbb{R})$ 使得 $|f(x)|\leqslant|x|+1$（$\forall x\in\mathbb{R}$）。

**习题 B-8** @274

设 $\varphi$ 为区间 $I$ 上值域为 $I$ 的严格单调函数，$n\geqslant2$。对于 $a_1,a_2,\cdots,a_n$，定义

$$F(a_1,a_2,\cdots,a_n)=\varphi^{-1}\left(\frac{1}{n}\sum_{k=1}^{n}\varphi(a_k)\right).$$

试对一些具体的 $\varphi$ 考察 $F$ 的性质。

**习题 B-9** @274

设 $f_n(x)=1+\dfrac{x}{1!}+\dfrac{x^2}{2!}+\cdots+\dfrac{x^n}{n!}$，证明：

(1) 当 $n$ 为偶数时，$f_n(x)$ 在实轴上有正的最小值。

(2) 当 $n$ 为奇数时，$f_n(x)$ 有且仅有一个实根。

**习题 B-10** @274

设 $f$ 为 $\mathbb{R}$ 上实函数，$E$ 为 $f$ 的左连续但不连续点的全体。证明 $E$ 至多可列。

**习题 B-11** @274

设 $f$ 为区间 $(a,b)$ 上的实函数，满足 $\forall x\in(a,b)$，$\lim\limits_{y\to x}f(y)$ 存在。设 $E$ 为 $f$ 的不连续点全体。证明 $E$ 至多可列。

**习题 B-12** @274

设 $a_m>0$，$a_0,a_1,\cdots,a_{m-1}\in\mathbb{R}$，

$$g(x)=a_mx^m+a_{m-1}x^{m-1}+\cdots+a_1x+a_0.$$

定义 $G(x)=(g(x))^2-g'(x)$。证明：若 $g$ 有 $m$ 个不相同的实零点，则

(1) 当 $m$ 为正奇数时，$G$ 有且仅有 $m+1$ 个实零点。

(2) 当 $m$ 为正偶数时，$G$ 有且仅有 $m$ 个实零点。

**习题 B-13** @274

对于区间 $(a,b)$ 内的实函数 $f$，定义

$$F(x)=\lim_{y\to x}\frac{f(y)-f(x)}{y-x},$$

这里 $F(x)$ 的取值可以是 $\pm\infty$。依次证明：

(1) 若 $F(x)>0$（$\forall x\in(a,b)$），则 $f$ 在 $(a,b)$ 内严格单调增加。

(2) 若 $F(x)\geqslant0$（$\forall x\in(a,b)$），则 $f$ 在 $(a,b)$ 内单调增加。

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

#### 习题（p281–282）

**习题 A-1** @281

设 $f$ 是 $(a,+\infty)$ 中的实函数，$f(a^+)$ 与 $f(+\infty)$ 存在且相等。证明：若 $f$ 有三阶导数，则存在 $\xi\in(a,+\infty)$ 使得 $f'''(\xi)=0$。

**习题 A-2** @281

设实函数 $f$ 是 $[a,+\infty)$ 上有界的可微函数，$|f'|$ 单调。证明：$\lim\limits_{x\to+\infty}xf'(x)=0$。

**习题 A-3** @281

设一元实函数 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，$ab>0$。证明：存在 $\xi\in(a,b)$ 使得

$$\frac{af(b)-bf(a)}{a-b}=f(\xi)-\xi f'(\xi).$$

**习题 A-4** @281

设一元实函数 $f$ 在 $[a,b]$ 上可微，$f'(a)=f'(b)$。证明：存在 $\xi\in(a,b)$ 使得

$$f'(\xi)=\frac{f(\xi)-f(a)}{\xi-a}.$$

**习题 A-5** @281

设一元实函数 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，$f(0)=0$，$f(1)=1$。证明存在两两不同的 $\alpha,\beta,\gamma\in(0,1)$ 使得

$$\frac{1}{f'(\alpha)}+\frac{1}{f'(\beta)}+\frac{1}{f'(\gamma)}=3.$$

**习题 A-6** @281

设 $\mu>0$，一元实函数 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，$c\in(a,b)$ 且 $f'(c)=0$。求证：存在 $\xi\in(a,b)$ 使得

$$f'(\xi)=\mu\left(f(\xi)-f(a)\right).$$

**习题 A-7** @281

设实函数 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内两阶可导，$f(0)=0$，$f\left(\dfrac{1}{2}\right)=\dfrac{\pi}{6}$，$f(1)=\dfrac{\pi}{2}$。证明：存在 $\xi\in(0,1)$ 使得

$$f''(\xi)=\frac{\xi}{1-\xi^2}f'(\xi).$$

**习题 A-8** @281

设 $f,g$ 均为有界闭区间 $[a,b]$ 上的单调增加函数，$F=f-g$ 在 $[a,b]$ 上有介值性。证明：$F\in C[a,b]$。

**习题 A-9** @281

设 $f$ 在 $\mathbb{R}^n$ 的单位球 $B_1(\boldsymbol{0})$ 内二阶连续可微，在 $\overline{B_1(\boldsymbol{0})}$ 上连续，满足

$$\sum_{k=1}^{n}\frac{\partial^2f(\boldsymbol{x})}{\partial x_k^2}=1-2|\boldsymbol{x}|^2,$$

且对任何 $\boldsymbol{x}\in\partial B_1(\boldsymbol{0})$，$f(\boldsymbol{x})=0$。试求 $f$ 并说明理由。

**习题 B-1** @281

试根据定理 6.4.2 的证明写出比定理 6.4.2 更一般的结果。

**习题 B-2** @281

给定区间 $I$，试选取其上的一元实函数（记为 $g$），求其一阶、二阶导数，找出其满足的某个二阶微分方程（记为 (E)），选取该函数或导函数在某三点的值，构成三组数据。考察一个二阶可导的函数 $f$，若 $f$ 对应的三组数据与 $g$ 对应的一样，是否存在某个 $\xi\in I$ 使得 $f$ 在 $\xi$ 满足方程 (E)？

例如，选取 $I=[0,1]$，$g(x)=x^3$，则 $g'(x)=3x^2$，$g''(x)=6x$。我们有 $3g(x)g''(x)=2(g'(x))^2$，$g''(x)g'(x)=18g(x)$，$g(0)=0$，$g(1)=1$，$g'(1)=3$。我们可以提出以下问题：

设 $f$ 在 $[0,1]$ 上可导，在 $(0,1)$ 内两阶可导，$f(0)=0$，$f(1)=1$，$f'(1)=3$。问是否一定存在 $\xi,\eta\in(0,1)$ 使得

$$2f(\xi)f''(\xi)=2(f'(\xi))^2,\qquad g''(\eta)g'(\eta)=18g(\eta)?$$

（原书此处作 $2f(\xi)f''(\xi)$，与上文 $3g(x)g''(x)=2(g'(x))^2$ 的系数不符，疑为 $3f(\xi)f''(\xi)$）

**习题 B-3** @282

设实函数 $f$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内有两阶导数，满足 $f(a)=f(b)=0$。证明：若在 $(a,b)$ 内成立以下条件之一，则在 $[a,b]$ 上恒有 $f(x)\leqslant0$：

(1) $f''(x)-f(x)\geqslant0$；

(2) $f''(x)-4f'(x)+4f(x)\geqslant0$；

(3) $f''(x)+4f'(x)+f(x)\geqslant0$。

**习题 B-4** @282

设 $f$ 为 $\mathbb{R}$ 上的非负连续可微函数，满足：$\forall x\in\mathbb{R}$，成立 $f'(x)\geqslant6+f(x)-f^2(x)$。证明：$\forall x\in\mathbb{R}$，成立 $f(x)\geqslant3$。

**习题 B-5** @282

设 $f$ 为 $\mathbb{R}$ 上的非负连续可微函数，满足：$\forall x\in\mathbb{R}$，成立 $f'(x)\leqslant6+f(x)-f^2(x)$。证明：$\forall x\in\mathbb{R}$，成立 $f(x)\leqslant3$。

**习题 B-6** @282

设 $f$ 在 $[a,b]$ 上可导，$g$ 在 $[a,b]$ 上连续。证明 $F=f'g$ 在 $[a,b]$ 上有介值性质。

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

#### 习题（p301–302）

**习题 A-1** @301

设 $n\geqslant2$，$\delta>0$，实函数 $f$ 在 $(x_0-\delta,x_0+\delta)$ 内有定义，且满足

$$f(x)=\sum_{k=0}^{n}a_k(x-x_0)^k+o\left((x-x_0)^n\right),\qquad x\to x_0.$$

试回答以下问题并给出证明或举出反例：

(1) 函数 $f$ 在点 $x_0$ 是否连续？

(2) 若 $f$ 在点 $x_0$ 连续，$f$ 在点 $x_0$ 是否可导？

(3) 若 $f$ 在点 $x_0$ 可导，$f$ 在点 $x_0$ 是否两阶可导？

**习题 A-2** @301

对于例 6.5.4，记

$$k=\frac{6\left(f'(a)+f'(b)\right)}{(b-a)^2}-\frac{12\left(f(b)-f(a)\right)}{(b-a)^3}.$$

尝试通过微分不等式 $f'''>k$ 推出矛盾。

**习题 A-3** @301

对于例 6.5.6，记

$$k=\frac{480\left(f'(a)+4f'\left(\dfrac{a+b}{2}\right)+f'(b)\right)}{(b-a)^4}-\frac{2880\left(f(b)-f(a)\right)}{(b-a)^5}.$$

尝试通过微分不等式 $f^{(5)}>k$ 推出矛盾。

**习题 A-4** @302

设 $f$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导。证明存在 $\xi\in(0,1)$ 使得

$$f'(\xi)=\frac{f(1)+2f\left(\dfrac{1}{2}\right)-3f(0)}{2}.$$

**习题 A-5** @302

设 $f$ 在 $[-\sqrt{3},\sqrt{3}]$ 上连续，在 $(-\sqrt{3},\sqrt{3})$ 上五阶可导。证明存在 $\xi\in(-\sqrt{3},\sqrt{3})$ 使得

$$f^{(5)}(\xi)=5\sqrt{3}\left(f(\sqrt{3})-f(-\sqrt{3})\right)-15\left(f'(-1)+f'(1)\right).$$

**习题 A-6** @302

设实函数 $f$ 在点 $x_0$ 有直到 $n+1$ 阶的导数，

$$f(x_0+h)=f(x_0)+f'(x_0)h+\frac{h^2}{2!}f''(x_0)+\cdots+\frac{h^n}{n!}f^{(n)}(x_0+\theta_hh),$$

其中 $\theta_h\in(0,1)$ 与 $h$ 的选取有关。$f^{(n+1)}(x_0)\neq0$。证明：

$$\lim_{h\to0}\theta_h=\frac{1}{n+1}.$$

进一步，若 $f^{(n+2)}(x_0)$ 存在，试计算

$$\lim_{h\to0}\frac{\theta_h-\dfrac{1}{n+1}}{h}.$$

**习题 A-7** @302

设 $a<c<b$。试确定常数 $\alpha,\beta,\gamma$，使得对任何在 $[a,b]$ 内连续，在 $(a,b)$ 内两阶可导的实函数 $f$，总有 $\xi\in(a,b)$ 使得

$$f''(\xi)=\alpha f(a)+\beta f(c)+\gamma f(b).$$

**习题 A-8** @302

设 $a<c<b$。试确定常数 $\alpha,\beta,\gamma,\delta$，使得对任何在 $[a,b]$ 内连续，在点 $a$ 两阶可导，在 $(a,b)$ 内三阶可导的实函数 $f$，总有 $\xi\in(a,b)$ 使得

$$f'''(\xi)=\alpha f(a)+\beta f(c)+\gamma f(b)+\delta f''(a).$$

**习题 B-1** @302

对于 $\alpha\in(1,2)$，尝试构造在 $[-\alpha,\alpha]$ 上三阶连续可微的函数 $F$ 使得 $F(-\alpha)=F(\alpha)=F'(-1)=F'(1)=0$，且在 $[-\alpha,\alpha]$ 上成立 $F'''>0$。

**习题 B-2** @302

设 $a_n\neq-1$（$n\geqslant1$），$\lim\limits_{n\to+\infty}a_n=0$，试在级数 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}a_n^2$（绝对）收敛与发散的各种情形下，讨论无穷乘积 $\prod\limits_{n=1}^{\infty}(1+a_n)$ 的收敛性（含绝对收敛性）。

**习题 B-3** @302

证明：方程

$$x^{2n}-2x^{2n-1}+3x^{2n-2}-\cdots-2nx+(2n+1)=0$$

无实根。

**习题 B-4** @302

设 $f(x)$ 在 $\mathbb{R}$ 上无限次可微，$f\left(\dfrac{1}{n}\right)=\dfrac{n^2}{n^2+1}$（$\forall n\geqslant1$），问以上条件可否确定 $f^{(k)}(0)$（$\forall k\geqslant0$）？

**习题 B-5** @302

设 $-\infty<x_1<x_2<\cdots<x_n<+\infty$（$n\geqslant2$），$P_k$（$k=1,2,\cdots,n$）为满足

$$P_k(x_j)=\begin{cases}1,& j=k,\\ 0,& j\neq k\end{cases}$$

的 $n-1$ 次插值多项式。证明：$\forall x\in[x_k,x_{k+1}]$，成立

$$P_k(x)+P_{k+1}(x)\geqslant1\qquad(1\leqslant k\leqslant n-1).$$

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

#### 习题（p314–315）

**习题 A-1** @314

计算函数 $f(x)=\left(\dfrac{1}{7+\cos x}\right)^{\frac{1}{3}}$ 的带 Peano 型余项的三阶 Maclaurin 展开式。

**习题 A-2** @314

将 $\sqrt[3]{1+\sin^3x}$ 在点 $0$ 附近展开到 $x^9$。

**习题 A-3** @314

设函数 $f$ 在 $x=1$ 处有三阶导数，并满足 $f'(x)=f(f(x))$ 以及 $f(1)=1$。试求 $f$ 在 $x=1$ 处的带 Peano 型余项的三阶 Taylor 展开式。

**习题 A-4** @314

设定义在点 $0$ 附近的光滑函数 $y=y(x)$ 满足 $y(0)=0$ 以及 $x=\tan y-2y$。计算 $y(x)$ 在 $x=0$ 处的带 Peano 型余项的五阶 Taylor 展开式。

**习题 A-5** @314

设光滑函数 $y=y(x)$ 满足 $x=\sqrt{y}-\ln(1+y)\operatorname{sgn}(y)$。试求 $y(x)$ 的带 Peano 型余项的二阶 Maclaurin 展开式。

**习题 A-6** @314

设函数 $y=y(x)$ 在 $x=1$ 处有五阶导数，$y(0)=0$，其反函数 $x=x(y)$ 满足：$x=y-3y^3+5y^5+o(y^5)$（$y\to0$）。试求 $y(x)$ 的带 Peano 型余项的五阶 Maclaurin 展开式。

（原书此处作「在 $x=1$ 处」，同时又设 $y(0)=0$ 并求 Maclaurin 展开，疑应为 $x=0$）

**习题 A-7** @314

设函数 $y=y(x)$ 在 $x=1$ 处有三阶导数，$y(1)=0$，其反函数 $x=x(y)$ 满足：$x=1+y+3y^2-4y^3+o(y^3)$（$y\to0$）。试求 $y(x)$ 在 $x=1$ 处的带 Peano 型余项的三阶 Taylor 展开式。

**习题 A-8** @314

设实数 $a,A,B$ 满足

$$\lim_{x\to\infty}\left[A\left(\cos\frac{1}{x}+a\sin\frac{1}{x^2}+2\cos\frac{1}{x^3}+\sin\frac{1}{x^4}\right)\right]^{x^4}=B.$$

试求 $a,A,B$。

**习题 A-9** @314

设 $f$ 在原点有两阶导数，且 $\lim\limits_{x\to0}\left(\dfrac{\sin3x}{x^3}+\dfrac{f(x)}{x^2}\right)=0$。试求：

(1) $f(0)$，$f'(0)$，$f''(0)$；

(2) $\lim\limits_{x\to0}\dfrac{f(x)+3}{x^2}$。

**习题 A-10** @314

设 $n\geqslant1$，一元实函数 $f$ 在 $\mathbb{R}$ 上有 $n+1$ 阶导数，且 $M_0,M_{n+1}<+\infty$，其中

$$M_m=\sup_{x\in\mathbb{R}}\left|f^{(m)}(x)\right|\qquad(m=0,1,\cdots,n+1).$$

证明：对于 $1\leqslant m\leqslant n$，存在与 $f$ 无关的常数 $C_m>0$ 使得

$$M_m\leqslant C_mM_0^{1-\frac{m}{n+1}}M_{n+1}^{\frac{m}{n+1}}.$$

**习题 A-11** @314

设 $f$ 是 $[0,+\infty)$ 上的有界函数，有三阶导数，且 $\lim\limits_{x\to+\infty}f'''(x)=\alpha$，其中 $\alpha\in\mathbb{R}$。证明：$\lim\limits_{x\to+\infty}f''(x)=0$。

**习题 A-12** @314

设有界数列 $\{a_n\}$ 满足 $\lim\limits_{n\to+\infty}(a_{n+2}-2a_{n+1}+a_n)=0$，问是否有 $\lim\limits_{n\to+\infty}(a_{n+1}-a_n)=0$？

**习题 B-1** @315

考察如何求 $\sec x$ 的 Maclaurin 展开式。

**习题 B-2** @315

考察含参变量的 Taylor 展开式。具体地，设 $m\geqslant1$，在区域 $\Omega\times D\subset\mathbb{R}^n\times\mathbb{R}^m$ 内，$n+m$ 元实函数 $f(\boldsymbol{x},\boldsymbol{y})$ 作为 $\boldsymbol{x}$ 的函数，所有不高于 $m$ 阶的偏导均存在。记

$$r(\boldsymbol{x},\boldsymbol{y})=f(\boldsymbol{x},\boldsymbol{y})-\sum_{k=0}^{m}\sum_{|\alpha|=k}\frac{1}{\alpha!}\frac{\partial^kf}{\partial\boldsymbol{x}^{\alpha}}(\boldsymbol{x}_0,\boldsymbol{y})(\boldsymbol{x}-\boldsymbol{x}_0)^{\alpha}.$$

问在什么条件下成立

$$\lim_{\boldsymbol{x}\to\boldsymbol{x}_0}\sup_{\boldsymbol{y}\in D}\frac{r(\boldsymbol{x},\boldsymbol{y})}{|\boldsymbol{x}-\boldsymbol{x}_0|^m}=0?$$

**习题 B-3** @315

对于数列 $\{a_n\}$，定义该数列的各阶差分如下：

$$\Delta a_n=a_{n+1}-a_n,\qquad n\geqslant1,$$

$$\Delta^{j+1}a_n=\Delta^ja_{n+1}-\Delta^ja_n,\qquad n\geqslant1,\ j\geqslant1.$$

(1) 证明：存在常数 $C$ 使得对任何数列 $\{a_n\}$，整数 $k\geqslant2$，成立

$$k\sup_{n\geqslant1}|\Delta a_n|\leqslant C\left(\sup_{n\geqslant1}|a_n|+k^2\sup_{n\geqslant1}|\Delta^2a_n|\right).$$

(2) 证明：存在常数 $C_1,C_2$ 使得对任何数列 $\{a_n\}$，整数 $k\geqslant3$，成立

$$k\sup_{n\geqslant1}|\Delta a_n|\leqslant C_1\left(\sup_{n\geqslant1}|a_n|+k^3\sup_{n\geqslant1}|\Delta^3a_n|\right)$$

以及

$$k^2\sup_{n\geqslant1}|\Delta^2a_n|\leqslant C_2\left(\sup_{n\geqslant1}|a_n|+k^3\sup_{n\geqslant1}|\Delta^3a_n|\right).$$

(3) 试考察更高阶差分的结果。

**习题 B-4** @315

在习题 A 第 10 题中，若函数的定义域是有界区间，是否有类似的结果？

**习题 B-5** @315

试构造实数列 $\{a_n\}$ 使得 $\sum\limits_{n=1}^{\infty}a_n$ 收敛而 $\sum\limits_{n=1}^{\infty}\arctan a_n$ 发散。

**习题 B-6** @315

设实函数 $f$ 在点 $0$ 附近有定义，$f(0)=0$，$\lim\limits_{x\to0}\dfrac{f(x)}{x}=1$。若级数 $\sum\limits_{n=1}^{\infty}a_n$ 收敛蕴涵 $\sum\limits_{n=1}^{\infty}f(a_n)$ 收敛，证明或证伪：存在 $\delta>0$ 使得对任何 $x\in(-\delta,\delta)$，有 $f(x)=x$。

**习题 B-7** @315

设 $x_0>1$，$x_1>0$，$x_{n+2}=x_{n+1}+\dfrac{x_n}{\ln x_n}$（$n\geqslant0$）。

(1) 计算 $c\equiv\lim\limits_{n\to+\infty}\dfrac{\ln^2a_n}{n}$ 以及 $\lim\limits_{n\to+\infty}\dfrac{\ln^2a_n-cn}{\sqrt{n}}$。

(2) 尝试给出比上述结果更精细的结果。

（原书此处用 $a_n$，与题设数列 $x_n$ 不一致，疑应为 $x_n$）

**习题 B-8** @315

仿第 7 题编写一些习题。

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

#### 习题（p325）

**习题 A-1** @325

证明方程 $\mathrm{e}^{z}+\sin z+\mathrm{e}^{y}+y-\sin x+x=2$ 在点 $(0,0,0)$ 附近确定一个隐函数 $z=z(x,y)$，并计算 $\dfrac{\partial z}{\partial x}$，$\dfrac{\partial^{2}z}{\partial x\partial y}$。

**习题 A-2** @325

证明方程组

$$ \begin{cases} x+y+u+v=0,\\ x^{2}+y^{2}+u^{4}+v^{4}=2 \end{cases} $$

在 $(x,y,u,v)=(-1,0,1,0)$ 附近确定一个隐函数 $\begin{pmatrix}u\\v\end{pmatrix}=\begin{pmatrix}u(x,y)\\v(x,y)\end{pmatrix}$。进一步，计算 $\dfrac{\partial u}{\partial x}$，$\dfrac{\partial^{2}u}{\partial x^{2}}$。

**习题 A-3** @325

证明方程组

$$ \begin{cases} x+y+u+v=0,\\ x^{2}+y^{2}+u^{4}+v^{4}=2 \end{cases} $$

在 $(x,y,u,v)=(-1,0,1,0)$ 附近确定一个隐函数 $\begin{pmatrix}y\\u\end{pmatrix}=\begin{pmatrix}y(x,v)\\u(x,v)\end{pmatrix}$。进一步，计算 $\dfrac{\partial u}{\partial x}$，$\dfrac{\partial^{2}u}{\partial x^{2}}$。

**习题 B-1** @325

设 $n\geqslant 2$，$\Omega$ 是 $\mathbb{R}^{n}$ 中的区域，$F:\Omega\to\mathbb{R}$ 连续可微，且 $F_{\boldsymbol{x}}(\boldsymbol{x})\neq\boldsymbol{0}$（$\forall\boldsymbol{x}\in\Omega$）。又设 $\boldsymbol{x}_0\in\Omega$ 使得 $F(\boldsymbol{x}_0)=0$。证明存在 $\delta>0$，使得对于任何满足 $F(\boldsymbol{x}_1)=0$ 的 $\boldsymbol{x}_1\in B_\delta(\boldsymbol{x}_0)$，均存在曲面 $F(\boldsymbol{x})=0$ 上连接 $\boldsymbol{x}_0,\boldsymbol{x}_1$ 的 $C^1$ 曲线 $\boldsymbol{\tau}$。即存在 $\boldsymbol{\tau}\in C^1([0,1];\mathbb{R}^{n})$ 满足 $F(\boldsymbol{\tau}(t))=0$（$\forall t\in[0,1]$）以及 $\boldsymbol{\tau}(0)=\boldsymbol{x}_0$，$\boldsymbol{\tau}(1)=\boldsymbol{x}_1$。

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

#### 习题（p334–335）

**习题 A-1** @334

设 $n\geqslant 2$，$\boldsymbol{\xi},\boldsymbol{\eta}\in\mathbb{R}^{n}$。试计算 $\max\limits_{\boldsymbol{x}\in S^{n-1}}\{\langle\boldsymbol{\xi},\boldsymbol{x}\rangle\cdot\langle\boldsymbol{\eta},\boldsymbol{x}\rangle\}$。

**习题 A-2** @334

设 $1\leqslant p,q\leqslant+\infty$，对 $\boldsymbol{A}\in\mathbb{R}^{m\times n}$，定义 $\|\boldsymbol{A}\|_{p,q}=\max\limits_{\|\boldsymbol{x}\|_q=1}\|\boldsymbol{A}\boldsymbol{x}\|_p$。证明：$\|\cdot\|_{p,q}$ 定义了一个范数。

**习题 A-3** @334

设 $\boldsymbol{A}$ 为 $n$ 阶正定矩阵，证明 $\langle\boldsymbol{x},\boldsymbol{y}\rangle_{\boldsymbol{A}}=\boldsymbol{y}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}$ 定义了 $\mathbb{R}^{n}$ 中的一个内积。

**习题 A-4** @334

设 $n\geqslant 2$，$\boldsymbol{A}$ 为 $n$ 阶实对称矩阵，$\boldsymbol{\xi}_1\in S^{n-1}$ 满足

$$ \lambda_1\equiv\boldsymbol{\xi}_1^{\mathrm{T}}\boldsymbol{A}\boldsymbol{\xi}_1=\max_{\boldsymbol{x}\in S^{n-1}}\boldsymbol{x}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}. $$

考虑在 $\boldsymbol{x}\in S^{n-1}$ 以及 $\boldsymbol{x}\cdot\boldsymbol{\xi}_1=0$ 的约束条件下最大化 $\boldsymbol{x}^{\mathrm{T}}\boldsymbol{A}\boldsymbol{x}$ 的最大值问题，证明存在 $\lambda_2\leqslant\lambda_1$ 以及 $\boldsymbol{\xi}_2\in S^{n-1}$，使得 $\boldsymbol{A}\boldsymbol{\xi}_2=\lambda_2\boldsymbol{\xi}_2$，$\boldsymbol{\xi}_2\cdot\boldsymbol{\xi}_1=0$。一般地，证明存在 $\lambda_1\geqslant\lambda_2\geqslant\cdots\geqslant\lambda_n$ 以及两两正交的 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_n\in S^{n-1}$ 使得 $\boldsymbol{A}\boldsymbol{\xi}_k=\lambda_k\boldsymbol{\xi}_k$（$1\leqslant k\leqslant n$）。

**习题 A-5** @334

设 $\boldsymbol{A}$ 为 $m\times n$ 实矩阵，证明 $\|\boldsymbol{A}\|=\max\limits_{|z|=1,\,z\in\mathbb{C}^{n}}|\boldsymbol{A}z|$。

**习题 A-6** @334

设 $\boldsymbol{A}$ 为 $n$ 阶实方阵，$\lambda$ 为它的（复）特征值。证明：$|\lambda|\leqslant\|\boldsymbol{A}\|$。

**习题 A-7** @334

设 $\boldsymbol{x}\in\mathbb{R}^{n}$，证明 $|\boldsymbol{x}|=\max\limits_{\boldsymbol{A}\in\mathbb{R}^{n\times n},\,\|\boldsymbol{A}\|=1}|\boldsymbol{A}\boldsymbol{x}|$。

**习题 A-8** @334

试推导两空间直线

$$ \frac{x-x_i}{l_i}=\frac{y-y_i}{m_i}=\frac{z-z_i}{n_i},\qquad i=1,2 $$

间的距离公式，其中

$$ (l_1m_2-l_2m_1)^2+(m_1n_2-m_2n_1)^2+(n_1l_2-l_1n_2)^2>0. $$

**习题 A-9** @335

计算两空间直线 $\dfrac{x-1}{1}=\dfrac{y-3}{2}=\dfrac{z-5}{3}$，$\dfrac{x-7}{4}=\dfrac{y-9}{5}=\dfrac{z-11}{6}$ 的公垂线。

**习题 A-10** @335

试推导点 $(x_0,y_0,z_0)$ 与平面 $Ax+By+Cz+D=0$（$A^2+B^2+C^2\neq 0$）的距离公式。

**习题 A-11** @335

设 $f(x,y)=xy-x\ln x+x-\mathrm{e}^{y}$（$x>0$，$y\in\mathbb{R}$）。证明：$f(x,y)\leqslant 0$（$\forall x>0$，$y\in\mathbb{R}$）。

**习题 B-1** @335

试构造 $\mathbb{R}^{2}$ 上的二元实函数 $f$ 使得点 $\boldsymbol{0}$ 不是它的极小值点，但对任何 $\alpha\in[0,2\pi]$，$g(t)=f(t\cos\alpha,t\sin\alpha)$ 在 $t=0$ 取到严格极小值。进一步，能否取到这样的一个 $f$ 使得它在 $\mathbb{R}^{2}$ 上连续？请证明你的结论。

**习题 B-2** @335

举例说明存在 $n$ 阶方阵，使得其所有特征值的绝对值都严格小于 $\|\boldsymbol{A}\|$。

**习题 B-3** @335

若 $\boldsymbol{A}$ 是 $n$ 阶方阵，$\|\boldsymbol{A}\|<1$，证明：$(\boldsymbol{I}-\boldsymbol{A})^{-1}=\sum\limits_{k=0}^{\infty}\boldsymbol{A}^{k}$。

**习题 B-4** @335

若 $\boldsymbol{A}$ 是 $n$ 阶可逆矩阵，取 $\alpha>0$ 足够小使得 $\boldsymbol{I}-\alpha\boldsymbol{A}\boldsymbol{A}^{\mathrm{T}}$ 正定。令 $\boldsymbol{B}_0=\alpha\boldsymbol{A}^{\mathrm{T}}$，$\boldsymbol{B}_{k+1}=\boldsymbol{B}_k(2\boldsymbol{I}-\boldsymbol{A}\boldsymbol{B}_k)$（$k\geqslant 0$）。证明：$\{\boldsymbol{A}\boldsymbol{B}_k\}$ 是单调增加的正定矩阵列，其极限为 $\boldsymbol{I}$。特别地，

$$ \lim_{k\to+\infty}\boldsymbol{B}_k=\boldsymbol{A}^{-1}. $$

**习题 B-5** @335

试对于 $\boldsymbol{A}$ 为复矩阵的情形，定义诱导范数并建立相关性质。

**习题 B-6** @335

试改编以往遇到过的一个习题，将一维情形的结果推广到矩阵情形。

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

其中 $\lambda_1,\cdots,\lambda_m$ 为 $P$ 的两两不同零点，$n_1+\cdots+n_m=n$，则求解 (7.3.8) 可转化为解 $n$ 个一阶线性方程。（原书此处作 $n_1+\cdots+n_k=n$，按 $m$ 个互异根应为 $n_m$）

**定理 7.3.2 (初值问题的存在唯一性)** @337

设 $f:I\to\mathbb{C}$ 连续，$x_0\in I$，则方程 (7.3.8) 满足初值条件

$$y^{(k)}(x_0)=y_k,\quad k=0,1,\cdots,n-1 \tag{7.3.11}$$

的解存在唯一。（原书结论处写 $J$，此处统一为 $I$）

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

#### 习题（p345–346）

**习题 A-1** @345

求以下方程的通解：

(1) $y''(x)-3y'(x)+2y(x)=0$；

(2) $y''(x)-3y'(x)+2y(x)=x$；

(3) $y''(x)-3y'(x)+2y(x)=x\mathrm{e}^{3x}$；

(4) $y''(x)-3y'(x)+2y(x)=x\mathrm{e}^{2x}$；

(5) $y''(x)-3y'(x)+2y(x)=x^{2}\mathrm{e}^{x}\cos x$；

(6) $y''(x)-3y'(x)+2y(x)=x^{2}\mathrm{e}^{x}\sin 2x$。

（原书 (5) 作 $x^{2}\mathrm{e}^{x}\cos x$，第 2、3 题同类小题作 $x^{2}\mathrm{e}^{2x}\cos x$）

**习题 A-2** @345

求以下方程的通解：

(1) $y''(x)-4y'(x)+4y(x)=0$；

(2) $y''(x)-4y'(x)+4y(x)=x$；

(3) $y''(x)-4y'(x)+4y(x)=x\mathrm{e}^{3x}$；

(4) $y''(x)-4y'(x)+4y(x)=x\mathrm{e}^{2x}$；

(5) $y''(x)-4y'(x)+4y(x)=x^{2}\mathrm{e}^{2x}\cos x$；

(6) $y''(x)-4y'(x)+4y(x)=x^{2}\mathrm{e}^{x}\sin 2x$。

**习题 A-3** @345

求以下方程的通解：

(1) $y''(x)+y'(x)+2y(x)=0$；

(2) $y''(x)+y'(x)+2y(x)=x^{3}+1$；

(3) $y''(x)+y'(x)+2y(x)=x\mathrm{e}^{3x}$；

(4) $y''(x)+y'(x)+2y(x)=x\sin 2x$；

(5) $y''(x)+y'(x)+2y(x)=x^{2}\mathrm{e}^{2x}\cos x$；

(6) $y''(x)+y'(x)+2y(x)=x^{2}\mathrm{e}^{x}\sin 2x$。

**习题 A-4** @345

求以下方程的通解：

(1) $y^{(5)}(x)+2y'''(x)+y'(x)=0$；

(2) $y^{(5)}(x)+2y'''(x)+y'(x)=(x+1)^{2}$；

(3) $y^{(5)}(x)+2y'''(x)+y'(x)=x\sin 2x$；

(4) $y^{(5)}(x)+2y'''(x)+y'(x)=x\sin x$；

(5) $y^{(5)}(x)+2y'''(x)+y'(x)=x^{2}\mathrm{e}^{2x}\cos x$；

(6) $y^{(5)}(x)+2y'''(x)+y'(x)=x^{2}\mathrm{e}^{x}\sin x$。

**习题 A-5** @345

求方程 $y''(x)-y(x)=1$ 满足 $y(0)=1$，$y'(0)=2$ 的特解。

**习题 A-6** @345

试研究当 $b$ 为何值时，对所有 $y_0,y_1\in\mathbb{R}$，方程 $y''(x)+y(x)=0$ 满足 $y(0)=y_0$，$y(b)=y_1$ 的特解总是存在。

**习题 A-7** @345

若 $n$ 阶方阵 $\boldsymbol{A},\boldsymbol{B}$ 可交换，证明：$\mathrm{e}^{\boldsymbol{A}+\boldsymbol{B}}=\mathrm{e}^{\boldsymbol{A}}\mathrm{e}^{\boldsymbol{B}}$。

**习题 A-8** @345

设 $n\geqslant 2$，$\lambda\in\mathbb{C}$，$n$ 阶方阵 $\boldsymbol{A}$ 为

$$ \begin{pmatrix} \lambda & 1 & 0 & \cdots & 0 & 0\\ 0 & \lambda & 1 & \cdots & 0 & 0\\ \vdots & \vdots & \vdots & & \vdots & \vdots\\ 0 & 0 & 0 & \cdots & \lambda & 1\\ 0 & 0 & 0 & \cdots & 0 & \lambda \end{pmatrix}. $$

试计算 $\mathrm{e}^{x\boldsymbol{A}}$。

**习题 B-1** @346

设 $P_1,P_2$ 是次数依次为 $m,n\geqslant 1$ 的多项式，$Q_1,Q_2$ 是次数小于 $m,n$ 的非零多项式，满足

$$ \frac{1}{P(t)}=\frac{Q_1(t)}{P_1(t)}+\frac{Q_2(t)}{P_2(t)}, $$

其中 $P(t)=P_1(t)P_2(t)$。若 $f$ 为 $I$ 上的连续函数，$f_1,f_2$ 依次为区间 $I$ 上的 $m,n$ 次连续可微函数，满足 $P_1(\mathrm{D})f_1(x)=P_2(\mathrm{D})f_2(x)=f(x)$。令 $F(x)=Q_1(\mathrm{D})f_1(x)+Q_2(\mathrm{D})f_2(x)$。证明：$F$ 是 $m+n$ 阶连续可导函数，进而 $P(\mathrm{D})F(x)=f(x)$。

**习题 B-2** @346

举例说明上题中，$Q_1(\mathrm{D})f_1$ 可以不是 $m+n$ 阶连续可导的。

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

#### 习题（p352）

**习题 A-1** @352

设 $a>0$，用 Newton 法通过求解 $f(x)=\mathrm{e}^{x}-a$ 的零点计算 $\ln a$。若取初值为 $1$，试讨论 Newton 迭代法的收敛性，并讨论误差估计。

**习题 A-2** @352

对于 $n\geqslant 2$ 以及 $a>0$，讨论通过 Newton 法计算 $f(x)=x^{10}-a$ 的零点的可行性与误差估计。

（原书题设给出 $n\geqslant 2$，而方程写作 $x^{10}-a$，$n$ 未出现，疑为 $x^{n}-a$）

**习题 A-3** @352

计算椭圆 $\dfrac{x^{2}}{4}+\dfrac{y^{2}}{9}=1$ 上各点的曲率。

**习题 A-4** @352

设 $y=\sqrt[3]{\dfrac{x^{4}}{x+1}}$，试讨论函数的单调性、极值、凸性、拐点，求出它的渐近线，并作出它的简图。

**习题 A-5** @352

设 $y=\ln\dfrac{x^{2}+x+1}{x^{2}-x+1}$，试讨论该函数的单调性、极值、凸性、拐点，求出它的渐近线，并作出它的简图。

**习题 B-1** @352

试给出由参数方程确定的平面曲线曲率的计算公式。

**习题 B-2** @352

设 $\varphi$ 为 $(0,+\infty)$ 内的凹函数，证明：

$$ \lim_{x\to+\infty}(\varphi(2x)-2\varphi(x))=-\infty $$

当且仅当 $y=\varphi(x)$ 当 $x\to+\infty$ 时没有渐近线。

## 第8章 积分

### 8.1 Riemann 积分（p4–15）

#### “轴平行矩形”的体积 @4

**定义 (轴平行矩形及其体积)** @4

设 $a_k<b_k\ (1\leqslant k\leqslant n)$ 均为实数，称 $\mathbb{R}^n$ 中各面与坐标面平行的矩形

$$R=[a_1,b_1]\times[a_2,b_2]\times\cdots\times[a_n,b_n]$$

为轴平行矩形，定义其 $n$ 维体积为

$$|R|=\prod_{k=1}^{n}(b_k-a_k).$$

**定义 (划分、轴平行划分与范数)** @4

称 $P_k: a_k=a_{k,0}<a_{k,1}<\cdots<a_{k,m_k}=b_k$ 为 $[a_k,b_k]$ 的划分，$a_{k,j}$ 称为分点，并把 $P_k$ 等同于分点组成的集合。$P=P_1\times\cdots\times P_n$ 称为 $R$ 的轴平行划分，它把 $R$ 分成 $m_1m_2\cdots m_n$ 个内部两两不交的分矩形；分矩形直径的最大值称为 $P$ 的范数，记作 $\|P\|$。

**命题 8.1.1 (体积的有限可加性)** @4

设 $R_0,R_1,\cdots,R_m$ 为 $\mathbb{R}^n$ 中的轴平行矩形，$R_1,\cdots,R_m$ 的内部两两不交，且 $R_0=\bigcup_{j=1}^{m}R_j$，则 $R_1,\cdots,R_m$ 的体积之和等于 $R_0$ 的体积：

$$\sum_{j=1}^{m}|R_j|=|R_0|.$$

#### 轴平行矩形上的 Riemann 积分 @5

**定义 8.1.1 (Riemann 积分与 Riemann 和)** @5

设 $R$ 为 $\mathbb{R}^n$ 中的轴平行矩形，$f:R\to\mathbb{R}$ 有界。若存在 $A\in\mathbb{R}$，使对任何 $\varepsilon>0$ 有 $\delta>0$，当轴平行划分 $P$ 满足 $\|P\|<\delta$ 时，对 $P$ 的任一分矩形 $R_j$ 及任取的 $\xi_j\in R_j$ 均成立

$$\left|\sum_{j=1}^{K}f(\xi_j)|R_j|-A\right|<\varepsilon, \tag{8.1.1}$$

则称 $f$ 在 $R$ 上 Riemann 可积，$A$ 称为 $f$ 在 $R$ 上的 $n$ 重 Riemann 积分，记 $A=\int_R f(x)\,\mathrm{d}x$；左端和式称为 $f$ 对应于 $P$ 的 Riemann 和，$\xi_j$ 称为代表元。

**注 (积分记号与“可积”一词的用法)** @5

$n=1$ 时 $\int_{[a,b]}f(x)\,\mathrm{d}x$ 通常记为 $\int_a^b f(x)\,\mathrm{d}x$；$R$ 称积分区域，$f$ 称被积函数，$\mathrm{d}x$ 称体积微元。本教材以 Lebesgue 积分为主，故涉及可积性时“可积”一般指 Lebesgue 可积，Riemann 可积不用简称。

**注 (积分的几何与物理意义)** @5

$f$ 非负时，$n=1$ 的积分是曲边梯形的面积，$n=2$ 时是曲顶柱体的体积；物理上 $n=1,2,3$ 时积分表示密度为 $f$ 的细线段、薄板、物体的质量，相应的 Riemann 和是这些量的近似值。

**定义 8.1.2 (Darboux 和与 Darboux 积分)** @6

设 $R$ 为轴平行矩形，$f:R\to\mathbb{R}$ 有界。若有 $A\in\mathbb{R}$，使对任何 $\varepsilon>0$ 存在 $\delta>0$，当 $\|P\|<\delta$ 时

$$A-\varepsilon<L(f;P)\leqslant U(f;P)<A+\varepsilon, \tag{8.1.2}$$

则称 $f$ 在 $R$ 上 Riemann 可积，$A$ 为其积分，其中

$$U(f;P)\equiv U_R(f;P)=\sum_{r\in P}\sup_{x\in r}f(x)|r| \tag{8.1.3}$$

$$L(f;P)\equiv L_R(f;P)=\sum_{r\in P}\inf_{x\in r}f(x)|r| \tag{8.1.4}$$

为 $f$ 对应于 $P$ 的 Darboux 上和与 Darboux 下和，统称 Darboux 和；此处 $P$ 看作它划出的全体分矩形组成的集合。

**注 (定义 8.1.2 与定义 8.1.1 等价)** @6

对给定的划分 $P$，Darboux 上和 $U(f;P)$ 是 $P$ 的所有 Riemann 和的上确界，下和 $L(f;P)$ 是所有这些和的下确界，故两个定义等价。Darboux 和之长在于只依赖划分 $P$，且范数趋于零时其极限总存在。

**定义 (加细)** @7

设 $P=P_1\times\cdots\times P_n$、$Q=Q_1\times\cdots\times Q_n$ 为 $R$ 的轴平行划分，记 $P\uplus Q=(P_1\cup Q_1)\times\cdots\times(P_n\cup Q_n)$。若 $P\uplus Q=Q$，即 $P_k\subseteq Q_k\ (1\leqslant k\leqslant n)$，则称 $Q$ 为 $P$ 的加细，即 $Q$ 的分矩形都是 $P$ 的某个分矩形的子集。

**命题 8.1.2 (加细的单调性与上下和的比较)** @7

设 $f$ 为轴平行矩形 $R$ 上的有界实函数，$P,Q$ 为 $R$ 的轴平行划分。(i) 若 $Q$ 是 $P$ 的加细，则

$$L(f;P)\leqslant L(f;Q),\qquad U(f;P)\geqslant U(f;Q); \tag{8.1.5}$$

(ii) 总成立

$$\inf_{x\in R}f(x)|R|\leqslant L(f;P)\leqslant U(f;Q)\leqslant\sup_{x\in R}f(x)|R|. \tag{8.1.6}$$

**定理 8.1.3 (积分 Darboux 定理)** @7

设 $f$ 为轴平行矩形 $R\subset\mathbb{R}^n$ 上的有界实函数，则

$$\lim_{\|P\|\to0+}L(f;P)=\sup_{P}L(f;P), \tag{8.1.7}$$

$$\lim_{\|P\|\to0+}U(f;P)=\inf_{P}U(f;P). \tag{8.1.8}$$

**定义 (下积分与上积分)** @8

$$\underline{\int_{R}}f(x)\,\mathrm{d}x\equiv\sup_{P}L(f;P) \tag{8.1.9}$$

称为 $f$ 在 $R$ 上的下积分，

$$\overline{\int_{R}}f(x)\,\mathrm{d}x\equiv\inf_{P}U(f;P) \tag{8.1.10}$$

称为 $f$ 在 $R$ 上的上积分；上积分必然不小于下积分。

**命题 8.1.4 (可积的上下积分判据)** @8

设 $R$ 为 $\mathbb{R}^n$ 中的轴平行矩形，$f$ 为 $R$ 上的有界实函数，则 $f$ 在 $R$ 上 Riemann 可积当且仅当

$$\underline{\int_{R}}f(x)\,\mathrm{d}x=\overline{\int_{R}}f(x)\,\mathrm{d}x. \tag{8.1.11}$$

**命题 8.1.5 (Riemann 可积函数的运算)** @8

设 $R$ 为轴平行矩形，$f,g$ 为 $R$ 上的 Riemann 可积函数，则 (1) 对任何 $\alpha\in\mathbb{R}$，$\alpha f$ Riemann 可积，且

$$\int_{R}\alpha f(x)\,\mathrm{d}x=\alpha\int_{R}f(x)\,\mathrm{d}x; \tag{8.1.12}$$

(2) $f+g$ Riemann 可积，且

$$\int_{R}\left(f(x)+g(x)\right)\mathrm{d}x=\int_{R}f(x)\,\mathrm{d}x+\int_{R}g(x)\,\mathrm{d}x; \tag{8.1.13}$$

(3) $fg$ Riemann 可积。

#### 一般有界集上的 Riemann 积分 @9

**引理 8.1.6 (积分对矩形分块的可加性)** @9

设 $R_0,R_1,\cdots,R_m$ 为 $\mathbb{R}^n$ 中的轴平行矩形，$R_1,\cdots,R_m$ 的内部两两不交，$R_0=\bigcup_{j=1}^{m}R_j$，又设 $f$ 为 $R_0$ 上的有界函数，则

$$\underline{\int_{R_0}}f(x)\,\mathrm{d}x=\sum_{k=1}^{m}\underline{\int_{R_k}}f(x)\,\mathrm{d}x, \tag{8.1.14}$$

$$\overline{\int_{R_0}}f(x)\,\mathrm{d}x=\sum_{k=1}^{m}\overline{\int_{R_k}}f(x)\,\mathrm{d}x. \tag{8.1.15}$$

**定义 8.1.3 (一般有界集上的 Riemann 积分)** @10

设 $E\subset\mathbb{R}^n$ 有界，$f:E\to\mathbb{R}$ 有界。取轴平行矩形 $R$ 使 $E\subseteq R$，在 $R\setminus E$ 中补充定义 $f$ 的值为 $0$，记

$$\underline{\int_{E}}f(x)\,\mathrm{d}x=\underline{\int_{R}}f(x)\,\mathrm{d}x,\qquad \overline{\int_{E}}f(x)\,\mathrm{d}x=\overline{\int_{R}}f(x)\,\mathrm{d}x. \tag{8.1.17}$$

若 $f$ 在 $R$ 上 Riemann 可积，即 $\underline{\int_E}f=\overline{\int_E}f$，则称 $f$ 在 $E$ 上 Riemann 可积，其积分记为 $\int_E f(x)\,\mathrm{d}x$；习惯上仍称 $E$ 为积分区域，并不要求 $E$ 是区域或闭区域，$E$ 上 Riemann 可积函数全体记为 $\mathcal{R}(E)$。

**注 (与包围矩形选取无关)** @10

设 $R_1,R_2$ 均包含 $E$，则 $R=R_1\cap R_2$ 仍为轴平行矩形，且 $R_1,R_2$ 均可表示为 $R$ 中有限个内部两两不交的轴平行矩形之并，由引理 8.1.6 即知 $f$ 在 $E$ 上的 Riemann 可积性与积分值都不依赖 $R$ 的选取。

#### Jordan 测度，有界集的体积 @10

**定义 8.1.4 (Jordan 可测与 Jordan 测度)** @10

设 $E\subset\mathbb{R}^n$ 有界。若其特征函数 $\chi_E$ 在 $E$ 上 Riemann 可积，则称 $E$ 为 Jordan（若尔当）可测，称

$$|E|=\int_{E}\chi_E(x)\,\mathrm{d}x$$

为 $E$ 的 Jordan 测度（Peano–Jordan 测度）。数学分析中称 Jordan 可测集为可求体积的集合，$|E|$ 称为 $E$ 的体积；$n=1,2$ 时分别称长度、面积。$E$ 无界时，若 $E$ 与任一轴平行矩形的交为 Jordan 可测集，也称 $E$ 为 Jordan 可测集。

**定义 (Jordan 内测度与外测度)** @11

$$|E|_*=\underline{\int_{E}}\chi_E(x)\,\mathrm{d}x,\qquad |E|^*=\overline{\int_{E}}\chi_E(x)\,\mathrm{d}x$$

分别称为有界集 $E$ 的 Jordan 内测度与 Jordan 外测度；有界集 $E$ Jordan 可测当且仅当 $|E|^*=|E|_*$。

**命题 8.1.7 (内、外测度的基本性质)** @11

设 $E,F\subset\mathbb{R}^n$ 为有界集，则 (i) 若 $E\subseteq F$，则 $|E|^*\leqslant|F|^*$，$|E|_*\leqslant|F|_*$；(ii) 对任意 $\varepsilon>0$，存在有限个两两内点不交的轴平行矩形 $R_1,\cdots,R_m$，使 $\bigcup_{k=1}^{m}R_k\subseteq E$ 且 $|E|_*\leqslant\sum_{k=1}^{m}|R_k|+\varepsilon$；(iii) 同样存在 $R_1,\cdots,R_m$ 使 $\bigcup_{k=1}^{m}R_k\supseteq E$ 且 $\sum_{k=1}^{m}|R_k|\leqslant|E|^*+\varepsilon$；(iv) $|E\cup F|^*\leqslant|E|^*+|F|^*$，$|E\cup F|_*\leqslant|E|_*+|F|_*$。

**命题 8.1.8 (Jordan 可测集的运算)** @11

设有界集 $E,F$ 均 Jordan 可测，则 (i) 对任意 $\varepsilon>0$ 存在有限个两两内点不交的轴平行矩形 $R_1,\cdots,R_m$，使 $\bigcup_{k=1}^{m}R_k\subseteq E$ 且 $|E|\leqslant\sum_{k=1}^{m}|R_k|+\varepsilon$；(ii) 同样存在 $R_1,\cdots,R_m$ 使 $\bigcup_{k=1}^{m}R_k\supseteq E$ 且 $\sum_{k=1}^{m}|R_k|\leqslant|E|+\varepsilon$；(iii) $E\cap F$ Jordan 可测；(iv) $E\cup F$ Jordan 可测，且

$$|E\cup F|=|E|+|F|-|E\cap F|; \tag{8.1.18}$$

(v) $E\setminus F$ Jordan 可测。

**例 8.1.1 (可积函数列的极限不必可积)** @12

取 $[0,1]$ 中有理点集 $E=\{q_k\mid k\geqslant1\}$，$E_n=\{q_k\mid1\leqslant k\leqslant n\}$。则 $\chi_{E_n}$ 可积且积分为 $0$，而

$$\underline{\int_{0}^{1}}\chi_E(x)\,\mathrm{d}x=0<\overline{\int_{0}^{1}}\chi_E(x)\,\mathrm{d}x=1.$$

故有界函数 $\chi_E$ 是 Riemann 可积函数列 $\{\chi_{E_n}\}$ 的极限却不可积；等价地，可列个 Jordan 可测集之并 $E$ 与之交 $[0,1]\setminus E$ 都不是 Jordan 可测集。

**定义 (Jordan 可测集上的划分与上下和)** @12

设 $E_1,\cdots,E_m$ 均 Jordan 可测，$\bigcup_{k=1}^{m}E_k=E$，且 $1\leqslant k<j\leqslant m$ 时 $|E_k\cap E_j|=0$，称 $P=\{E_k\mid1\leqslant k\leqslant m\}$ 为 $E$ 的一个划分，记 $\|P\|=\max\limits_{1\leqslant k\leqslant m}\operatorname{diam}(E_k)$。进而

$$U(f;P)\equiv U_E(f;P)=\sum_{j=1}^{m}\sup_{x\in E_j}f(x)|E_j|, \tag{8.1.19}$$

$$L(f;P)\equiv L_E(f;P)=\sum_{j=1}^{m}\inf_{x\in E_j}f(x)|E_j|. \tag{8.1.20}$$

**定理 8.1.9 (Jordan 可测集上的 Darboux 定理)** @13

设 $f$ 为有界 Jordan 可测集 $E\subset\mathbb{R}^n$ 上的有界实函数，$P$ 表示 $E$ 的划分，则

$$\lim_{\|P\|\to0+}L(f;P)=\sup_{P}L(f;P)=\underline{\int_{E}}f(x)\,\mathrm{d}x, \tag{8.1.21}$$

$$\lim_{\|P\|\to0+}U(f;P)=\inf_{P}U(f;P)=\overline{\int_{E}}f(x)\,\mathrm{d}x. \tag{8.1.22}$$

**定理 8.1.10 (Riemann 可积的充要条件)** @14

设 $f$ 为 Jordan 可测的有界集 $E$ 上的有界函数，则 $f$ 在 $E$ 上 Riemann 可积当且仅当对任何 $\varepsilon>0$，存在 $E$ 的划分 $P$，使得

$$U(f;P)-L(f;P)<\varepsilon. \tag{8.1.25}$$

**定义 (振幅)** @14

对 $F\subseteq E$，称

$$\omega_F=\sup_{x\in F}f(x)-\inf_{x\in F}f(x)$$

为 $f$ 在集 $F$ 上的振幅；于是条件 (8.1.25) 可写成 $\sum_{F\in P}\omega_F|F|<\varepsilon$。

**例 8.1.2 (零测集上的符号条件)** @15

设 $f$ 在 Jordan 可测的有界集 $E$ 上 Riemann 可积，$F$ 的 Jordan 测度为 $0$，且

$$f(x)\leqslant0,\qquad \forall x\in E\setminus F, \tag{8.1.27}$$

则 $\int_E f(x)\,\mathrm{d}x\leqslant0$。方法：对 $E$ 的任一划分，每个 $E_k$ 或 $|E_k|=0$，或 $E_k\setminus F\neq\varnothing$ 从而 $\inf_{x\in E_k}f(x)\leqslant0$，故 $L(f;P)\leqslant0$。

#### 习题（p15）

**习题 A-1** @15

说明 Dirichlet 函数 $D(\cdot)=\chi_{\mathbb Q}(\cdot)$ 在 $[0,1]$ 上不 Riemann 可积。

**习题 A-2** @15

在 $\mathbb R$ 上定义 Riemann 函数：

$$ R(x)=\begin{cases} \dfrac1p, & x=\dfrac qp,\ p\in\mathbb Z_+,\ q\in\mathbb Z,\ p,q\text{ 既约},\\[4pt] 1, & x=0,\\ 0, & x\notin\mathbb Q. \end{cases} $$

证明 Riemann 函数在 $[0,1]$ 上 Riemann 可积。

**习题 A-3** @15

设 $E\subset\mathbb R^n$ 为 Jordan 可测的有界闭集，$f$ 为 $E$ 上的有界函数，则 $f$ 在 $E$ 上 Riemann 可积当且仅当 $f$ 在 $E^\circ$ 上 Riemann 可积。进一步，当 $f$ 在 $E$ 上 Riemann 可积时，

$$ \int_E f(\boldsymbol x)\,\mathrm d\boldsymbol x=\int_{E^\circ}f(\boldsymbol x)\,\mathrm d\boldsymbol x. $$

**习题 A-4** @15

设 $E\subset\mathbb R^n$ 为 Jordan 可测的有界闭集，$f$ 为 $E$ 上的连续函数。试用定理 8.1.10 证明 $f$ 在 $E$ 上 Riemann 可积。

**习题 A-5** @15

设 $E\subset\mathbb R^n$ 为 Jordan 可测的有界集，$f,g$ 在 $E$ 上 Riemann 可积，且

$$ \int_E f(\boldsymbol x)g(\boldsymbol x)\,\mathrm d\boldsymbol x\ne0. $$

证明：存在矩形 $R_0\subset E$ 使得 $|f|$ 在 $R_0$ 上有正下界。

**习题 A-6** @15

设 $E$ 是 $\mathbb R^n$ 中的一个轴平行矩形，试构造 $E$ 上的一个有界恒正函数 $f$，使得

$$ \underline{\int}_E f(\boldsymbol x)\,\mathrm d\boldsymbol x=0. $$

**习题 B-1** @15

设 $f$ 是 $[a,b]$ 上的实有界函数。对于 $[a,b]$ 的划分 $P:a=x_0<x_1<x_2<\cdots<x_m=b$，定义

$$ W(f;P)=\sum_{k=1}^{m}f(x_k)(x_k-x_{k-1}). $$

证明：$f$ 在 $[a,b]$ 上 Riemann 可积当且仅当 $\lim_{\|P\|\to0}W(f;P)$ 存在。

### 8.2 Lebesgue 测度与 Lebesgue 可测函数（p16–32）

#### Lebesgue 测度 @16

**定义 (Lebesgue 外测度)** @16

设 $E\subseteq\mathbb{R}^n$，称

$$ m^*E=\inf\left\{\sum_{k\in J}|R_k|\;\middle|\;\{R_k\mid k\in J\}\ \text{为至多可列的轴平行矩形集，且覆盖}\ E\right\} \tag{8.2.1} $$

为 $E$ 的（$n$ 维）Lebesgue 外测度。定义中“至多可列”可换为“可列”，“轴平行（闭）矩形”可换为“轴平行开矩形”，值不变；直观上 $E$ 的体积不应大于 $m^*E$。

**命题 (外测度的单调性与 $\sigma$ 次可加性)** @17

(i) 单调性：若 $E\subseteq F$，则 $m^*E\leqslant m^*F$。

(ii) $\sigma$ 次可加性：若集族 $\{E_k\mid k\in J\}$ 至多可列，则

$$ m^*\left(\bigcup_{k\in J}E_k\right)\leqslant\sum_{k\in J}m^*(E_k). \tag{8.2.4} $$

**注 (内测度与体积的合理性)** @17

若把 $m^*E$ 当作体积，则当轴平行矩形 $R$ 包含有界集 $E$ 时应有

$$ m^*E+m^*(R\setminus E)=|R|. \tag{8.2.5} $$

由此定义 $E$ 的内测度

$$ m_*E=|R|-m^*(R\setminus E), \tag{8.2.6} $$

体积不应小于 $m_*E$；当 (8.2.5) 成立，即 $m^*E=m_*E$ 时，便说 $E$ 的体积是这个公共值。

**定义 8.2.1 (有界集的 Lebesgue 可测与测度)** @17

设 $E\subseteq\mathbb{R}^n$ 有界。若有 $\mathbb{R}^n$ 中的轴平行矩形 $R$ 包含 $E$，使 (8.2.5) 成立，则称 $E$ 为 Lebesgue 可测集；此时 $m^*E$ 称为 $E$ 的 Lebesgue 测度或体积，记作 $mE$。

**注 (轴平行矩形的测度)** @17

对任何轴平行矩形 $R$ 及 $r$，成立

$$ m^*R=|R|,\qquad m^*(R\setminus r)=|R\setminus r|,\qquad |R|=|R\cap r|+|R\setminus r|, \tag{8.2.7} $$

故轴平行矩形可测。下面证明 $E$ 的可测性与包含 $E$ 的矩形 $R$ 的选取无关。

**定理 8.2.1 (Carathéodory 定理)** @18

设有界集 $E\subseteq\mathbb{R}^n$，则 $E$ 为 Lebesgue 可测集的充要条件是 $E$ 满足 Carathéodory 条件：对任何 $F\subseteq\mathbb{R}^n$，

$$ m^*F=m^*(F\cap E)+m^*(F\setminus E). \tag{8.2.8} $$

**注 (内测度与包围矩形的选取无关)** @18

设 $E$ 有界，$R,r$ 均为包含 $E$ 的轴平行矩形，则

$$ |R|-m^*(R\setminus E)=|r|-m^*(r\setminus E), \tag{8.2.10} $$

即内测度 $m_*E$ 与 $R$ 的选取无关。

#### 一般集合的 Lebesgue 测度 @19

**定义 8.2.2 (一般集合的 Lebesgue 可测与测度)** @19

设 $E\subseteq\mathbb{R}^n$。若对任何轴平行矩形 $R$，$E\cap R$ 可测，或等价地 $E$ 满足 Carathéodory 条件，则称 $E$ 为 Lebesgue 可测集（Lebesgue 可测）。此时称

$$ m^*E=\lim_{s\to+\infty}m^*\left(E\cap Q_s(0)\right) $$

为 $E$ 的 Lebesgue 测度或体积，记作 $mE$；$\mathbb{R}^n$ 中可测集全体记为 $\mathscr{L}\equiv\mathscr{L}(\mathbb{R}^n)$。今后测度、可测均指 Lebesgue 测度与 Lebesgue 可测。

**注 (无界集的内测度与内外测度刻画)** @19

当 $E$ 无界时可定义

$$ m_*E=\lim_{s\to+\infty}m_*\left(E\cap Q_s(0)\right), \tag{8.2.11} $$

并对内、外测度成立

$$ m^*E=\lim_{Q_s(0)\subseteq R}m^*(E\cap R),\qquad m_*E=\lim_{Q_s(0)\subseteq R}m_*(E\cap R). \tag{8.2.12} $$

当 $m^*E$ 有限时，$E$ 可测当且仅当 $m^*E=m_*E$。

**定义 (零测度集)** @19

测度为 $0$ 的集合称为零测度集。$E$ 为零测度集当且仅当 $m^*E=0$。

**定义 (几乎处处成立)** @19

若集合 $E$ 中使某命题 $P$ 不成立的点全体是零测度集，则称 $P$ 在 $E$ 上几乎处处成立，记作 $P$ a.e. $E$。如 $\{x\in E\mid f(x)\neq g(x)\}$ 为零测度集时，称 $f$ 与 $g$ 在 $E$ 上几乎处处相等。

#### Lebesgue 测度的基本性质 @19

**注 (平移不变性)** @19

对 $x_0\in\mathbb{R}^n$ 及 $E\subseteq\mathbb{R}^n$，$E$ 可测当且仅当 $E+x_0$ 可测，此时 $|E|=|E+x_0|$；一般地 $m^*E=m^*(E+x_0)$，$m_*E=m_*(E+x_0)$。

**定义 8.2.3 ($\sigma$ 代数)** @20

设 $\mathscr{M}$ 为非空集 $X$ 的子集族，若 (i) $\varnothing,X\in\mathscr{M}$；(ii) $E\in\mathscr{M}\Rightarrow X\setminus E\in\mathscr{M}$；(iii) $E_k\in\mathscr{M}\ (k\geqslant1)\Rightarrow\bigcup_{k=1}^{\infty}E_k\in\mathscr{M}$，则称 $\mathscr{M}$ 为 $X$ 上的 $\sigma$ 代数。此时 $E_k\in\mathscr{M}$ 还蕴涵 $E_1\setminus E_2$、$E_1\cup E_2$、$E_1\cap E_2$ 及 $\bigcap_{k=1}^{\infty}E_k$ 均属于 $\mathscr{M}$。

**定理 8.2.2 (可测集构成 $\sigma$ 代数与测度的 $\sigma$ 可加性)** @20

$\mathbb{R}^n$ 中 Lebesgue 可测集全体 $\mathscr{L}$ 构成 $\mathbb{R}^n$ 上的 $\sigma$ 代数，且 Lebesgue 测度具有 $\sigma$ 可加性（可列可加性）：若 $\{E_k\}$ 是一列两两不交的可测集，则

$$ m\left(\bigcup_{k=1}^{\infty}E_k\right)=\sum_{k=1}^{\infty}m(E_k). \tag{8.2.13} $$

**定义 (上限集、下限集与极限集)** @21

称

$$ \varlimsup_{k\to+\infty}E_k=\bigcap_{k=1}^{\infty}\bigcup_{j=k}^{\infty}E_j,\qquad \varliminf_{k\to+\infty}E_k=\bigcup_{k=1}^{\infty}\bigcap_{j=k}^{\infty}E_j $$

为集合列 $\{E_k\}$ 的上限集与下限集；二者相等时称之为极限集，记 $\lim\limits_{k\to+\infty}E_k$。$\{E_k\}$ 单调增加时 $\lim E_k=\bigcup_{k=1}^{\infty}E_k$，单调下降时 $\lim E_k=\bigcap_{k=1}^{\infty}E_k$。

**推论 8.2.3 (可测集列的极限)** @21

(i) 至多可列个可测集之交可测。(ii) 可测集列的上限集与下限集可测。(iii) 若 $\{E_k\}$ 单调增加，则 $E=\bigcup_{k=1}^{\infty}E_k$ 可测且 $mE=\lim\limits_{k\to+\infty}m(E_k)$。(iv) 若 $\{E_k\}$ 单调下降，则 $E=\bigcap_{k=1}^{\infty}E_k$ 可测；进一步，若 $m(E_k)$ 不恒为 $+\infty$，则 $mE=\lim\limits_{k\to+\infty}m(E_k)$。

**定义 (Borel 集)** @21

任意多个 $\sigma$ 代数之交仍是 $\sigma$ 代数，$2^{\mathbb{R}^n}$ 本身是 $\sigma$ 代数，故对 $2^{\mathbb{R}^n}$ 的任一子集 $\mathscr{F}$，存在 $\mathbb{R}^n$ 上包含 $\mathscr{F}$ 的最小 $\sigma$ 代数，称由 $\mathscr{F}$ 生成的 $\sigma$ 代数，记 $\sigma(\mathscr{F})$。用 $\mathscr{B}\equiv\mathscr{B}(\mathbb{R}^n)$ 表示 $\mathbb{R}^n$ 中全体开集生成的 $\sigma$ 代数（它也由全体闭集生成），称 $\mathscr{B}$ 中的元为 Borel 集或 Borel 可测集。

**定义 (二进方体)** @22

称集合

$$ 2^k\left((j_1,j_2,\cdots,j_n)^{\mathrm{T}}+[0,1)^n\right),\qquad j_1,j_2,\cdots,j_n,k\in\mathbb{Z} \tag{8.2.16} $$

为“半开半闭”的二进方体，其全体记为 $\mathscr{G}_{DQ}$。

**引理 8.2.4 (开集分解定理)** @22

$\mathbb{R}^n$ 中非空开集可以表示为可列个两两不交的半开半闭的二进方体之并。

**定理 8.2.5 (Borel 集可测)** @22

$\mathbb{R}^n$ 中的 Borel 集可测。

**定理 8.2.6 (外测度的刻画)** @22

集合 $E\subseteq\mathbb{R}^n$ 的外测度是所有包含 $E$ 的开集（可测集）的测度的下确界，即

$$ m^*E=\inf_{\substack{A\supseteq E\\ A\ \text{可测}}}mA=\inf_{\substack{V\supseteq E\\ V\ \text{开}}}mV. \tag{8.2.17} $$

**注 (内测度的刻画)** @23

由定理 8.2.6 立即得到：$E\subseteq\mathbb{R}^n$ 的内测度是所有包含于 $E$ 的闭集（可测集）的测度的上确界，

$$ m_*E=\sup_{\substack{A\subseteq E\\ A\ \text{可测}}}mA=\sup_{\substack{F\subseteq E\\ F\ \text{闭}}}mF. \tag{8.2.18} $$

**定理 8.2.7 (可测集的开集与闭集逼近)** @23

设 $E\subseteq\mathbb{R}^n$ 可测，则 (i) 对任何 $\varepsilon>0$ 存在开集 $G\supseteq E$，使 $m(G\setminus E)<\varepsilon$；(ii) 对任何 $\varepsilon>0$ 存在闭集 $F\subseteq E$，使 $m(E\setminus F)<\varepsilon$；(iii) 存在一列开集 $G_k$，使 $G=\bigcap_{k=1}^{\infty}G_k\supseteq E$ 且 $G\setminus E$ 为零测度集；(iv) 存在一列闭集 $\{F_k\}$，使 $F=\bigcup_{k=1}^{\infty}F_k\subseteq E$ 且 $E\setminus F$ 为零测度集。

**注 ($G_\delta$ 集与 $F_\sigma$ 集)** @23

一列开集之交称为 $G_\delta$ 集，一列闭集之并称为 $F_\sigma$ 集，它们都是 Borel 集。定理 8.2.7 表明可测集包含一个 $F_\sigma$ 集、包含于一个 $G_\delta$ 集，且二者之间只差一个零测度集。

**注 (Jordan 测度与 Lebesgue 测度的比较)** @23

对有界集 $E$，把 Jordan 外（内）测度中的有限覆盖（有限个内点不交矩形）改为可列覆盖（可列个），便得到 Lebesgue 外（内）测度，且有

$$ m^*E\leqslant|E|^*,\qquad m_*E\geqslant|E|_*. \tag{8.2.19} $$

因此 $E$ Jordan 可测时 $m_*E=m^*E=|E|$，从而 $E$ Lebesgue 可测且 $mE=|E|$；Jordan 可测的无界集亦然。差别可以很大：$\mathbb{Q}\cap[0,1]$ 的 Jordan 外测度为 $1$，而 Lebesgue 外测度为 $0$。

#### 几个集合的测度 @24

**例 (可列集的测度为零)** @24

单点集为零测度集，由可列可加性，可列个零测度集之并仍为零测度集。特别地，有理数集、代数数集都是零测度集；于是 $[0,1]$ 上全体无理数所成集合与全体超越数所成集合的测度均为 $1$。

**例 (Liouville 数集是零测度集)** @24

无理测度大于 $2$ 的实数全体测度为零。对 $\alpha>2$，令 $E_\alpha$ 为 $(0,1)$ 上无理测度大于 $\alpha$ 的数全体，则对 $k\geqslant1$，

$$ E_\alpha\subseteq E_{\alpha,k}=\bigcup_{n=k}^{\infty}\bigcup_{j=0}^{n}\left(\frac{j}{n}-\frac{1}{n^{\alpha}},\frac{j}{n}+\frac{1}{n^{\alpha}}\right), $$

$$ m^*(E_\alpha)\leqslant m(E_{\alpha,k})\leqslant\sum_{n=k}^{\infty}\frac{2(n+1)}{n^{\alpha}}, $$

令 $k\to+\infty$ 得 $m^*E_\alpha\leqslant0$。故 Liouville 数全体是零测度集，但其势为 $\aleph$（连续势）。

**注 (零测度集与 Borel 集的势)** @25

由上述结果，所有零测度集（进而所有 Lebesgue 可测集）的势为 $2^{\aleph}$；而 Borel 集全体的势为 $\aleph$。因此存在不是 Borel 集的 Lebesgue 可测集。

**构造 (Lebesgue 不可测集)** @25

不可测集的存在性依赖选择公理。考虑 $\mathbb{R}$ 的非空子集族 $\mathscr{F}=\{(x+\mathbb{Q})\cap[0,1]\mid x\in\mathbb{R}\}$，取选择函数 $\varphi$ 使 $\varphi(A)\in A$，令 $E=\{\varphi(A)\mid A\in\mathscr{F}\}\subseteq[0,1]$，则 $p\neq q$ 时 $(p+E)\cap(q+E)=\varnothing$，且

$$ \bigcup_{p\in[0,1]\cap\mathbb{Q}}(p+E)\subseteq[0,2],\qquad \bigcup_{p\in\mathbb{Q}}(p+E)=\mathbb{R}. $$

若 $E$ 可测，由可列可加性得 $+\infty=\sum_{p\in\mathbb{Q}}m(p+E)=\sum_{k=1}^{\infty}mE\leqslant2$，矛盾。故 $E$ 不可测（Vitali 构造）。

#### Lebesgue 可测函数 @25

**定义 8.2.4 (Lebesgue 可测函数与 Borel 可测函数)** @25

设 $E\subseteq\mathbb{R}^n$ 为可测集，$f:E\to\mathbb{R}^k$。若对 $\mathbb{R}^k$ 中任何开集 $V$，$f^{-1}(V)$ 可测，则称 $f$ 为 $E$ 上的（Lebesgue）可测函数。若对 $\mathbb{R}^k$ 中任何开集 $V$，$f^{-1}(V)$ 均 Borel 可测，则称 $f$ 为 $E$ 上的 Borel 可测函数；此时 $E$ 本身必为 Borel 可测集。

**注 (记号 $E\{\varphi\in F\}$)** @25

$E\{\varphi\in F\}$ 表示集合 $\{x\in E\mid\varphi(x)\in F\}$；当 $E$ 为 $\varphi$ 的定义域时它即 $\varphi^{-1}(F)$。$E$ 明确时 $E\{\varphi\in F\}$ 简记为 $\{\varphi\in F\}$。

**命题 8.2.8 (用闭集刻画可测性)** @26

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}^k$，则 $f$ 可测当且仅当对 $\mathbb{R}^k$ 中任何闭集 $F$，$f^{-1}(F)$ 可测。

**定理 8.2.9 (用 Borel 集刻画可测性)** @26

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}^k$，则 $f$ 可测当且仅当对 $\mathbb{R}^k$ 中任何 Borel 集 $B$，$f^{-1}(B)$ 可测。

**定义 (简单函数)** @26

若 $E$ 是两两不交的可测集 $E_1,E_2,\cdots,E_j$ 的并，$f$ 在每一个 $E_i\ (1\leqslant i\leqslant j)$ 上取常值，则称 $f$ 为 $E$ 上的简单函数。简单函数必可测。

**例 (不可测函数)** @26

取 $W$ 为不可测集，则其特征函数 $\chi_W$ 为不可测函数。

#### 可测函数的基本性质 @26

**命题 8.2.10 (向量值函数可测的充要条件)** @26

设 $E\subseteq\mathbb{R}^n$ 可测，$f=(f_1,f_2,\cdots,f_k):E\to\mathbb{R}^k$，则 $f$ 可测当且仅当 $f_1,f_2,\cdots,f_k$ 可测。

**命题 8.2.11 (实函数可测的等价条件)** @27

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}$，则以下条件均等价于 $f$ 可测：(i) 对任何 $\alpha\in\mathbb{R}$，$\{f>\alpha\}$ 可测；(ii) 对任何 $\alpha\in\mathbb{R}$，$\{f\geqslant\alpha\}$ 可测；(iii) 对任何 $\alpha\in\mathbb{R}$，$\{f<\alpha\}$ 可测；(iv) 对任何 $\alpha\in\mathbb{R}$，$\{f\leqslant\alpha\}$ 可测。

**注 (取值于广义实数系的可测函数)** @27

对 $g:E\to[-\infty,+\infty]$，若 $\{g>\alpha\}$ 对任何 $\alpha\in\mathbb{R}$ 可测，则称 $g$ 可测。有了命题 8.2.10，讨论函数的可测性时一般只需考虑实函数情形。

**命题 8.2.12 (可测函数的线性组合)** @27

设 $E\subseteq\mathbb{R}^n$ 可测，$f_1,f_2:E\to\mathbb{R}$ 可测，则对任何 $\alpha,\beta\in\mathbb{R}$，$\alpha f_1+\beta f_2$ 可测。

**命题 8.2.13 (上确界、下确界与上下极限)** @27

设 $E\subseteq\mathbb{R}^n$ 可测，$f_j:E\to[-\infty,+\infty]$ 可测 $(j\geqslant1)$，则 $g=\sup\limits_{j\geqslant1}f_j$ 与 $h=\inf\limits_{j\geqslant1}f_j$ 均可测；进而 $\varlimsup\limits_{j\to+\infty}f_j$ 与 $\varliminf\limits_{j\to+\infty}f_j$ 均可测。

**推论 8.2.14 (绝对值与正负部)** @27

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}$ 可测，则 $|f|$、$f^+$、$f^-$ 可测。

**定理 8.2.15 (简单函数逼近)** @27

设 $E\subseteq\mathbb{R}^n$ 可测。(i) 非负函数 $f:E\to[0,+\infty]$ 可测的充要条件是存在单调增加的非负简单函数列 $\{f_j\}$（几乎处处）收敛于 $f$。(ii) $f:E\to\mathbb{R}^k$ 可测的充要条件是存在简单函数列 $\{f_j\}$（几乎处处）收敛于 $f$。

**定理 8.2.16 (Carathéodory 复合定理)** @28

设 $E_1\subseteq\mathbb{R}^{n_1}$、$E_2\subseteq\mathbb{R}^{n_2}$ 可测，$f:E_1\times E_2\to\mathbb{R}^k$ 为 Carathéodory 函数，即对固定 $y\in E_2$，$f(\cdot,y)$ 可测，对固定 $x\in E_1$，$f(x,\cdot)$ 连续。若 $\varphi:E_1\to E_2$ 可测，则 $x\mapsto f(x,\varphi(x))$ 是 $E_1$ 上的可测函数。

**定理 8.2.17 (Borel 可测函数的复合)** @28

设 $f:\mathbb{R}^{n_1}\times\mathbb{R}^{n_2}\to\mathbb{R}^k$ Borel 可测。若 $\varphi:\mathbb{R}^{n_1}\to\mathbb{R}^{n_2}$ 可测，则 $x\mapsto f(x,\varphi(x))$ 是 $\mathbb{R}^{n_1}$ 上的可测函数。

**例 8.2.1 (逐点可测而复合不可测)** @28

取 $E\subset\mathbb{R}$ 不可测，$F=\{(x,x)\mid x\in E\}$，$f(x,y)=\chi_F(x,y)$。则对任何 $x\in\mathbb{R}$，$f(x,\cdot)$ 与 $f(\cdot,x)$ 在 $\mathbb{R}$ 上可测但不连续；又 $F$ 是 $\mathbb{R}^2$ 中的零测度集，故 $f$ 是 $\mathbb{R}^2$ 上的可测函数，而 $x\mapsto f(x,x)=\chi_E(x)$ 不可测。由此可见 $F$ 不是 Borel 集。

**命题 8.2.18 (连续函数可测)** @28

设 $E\subseteq\mathbb{R}^n$ 可测，$g:E\to\mathbb{R}^k$ 连续，则 $g$ 可测。

**命题 8.2.19 (可测函数的乘积与商)** @28

设 $E\subseteq\mathbb{R}^n$ 可测，$f_1,f_2$ 为 $E$ 上的实可测函数，则 $f_1f_2$ 可测；进一步，若 $f_2\neq0$，则 $\dfrac{f_1}{f_2}$ 可测。

#### Egorov 定理, Riesz 定理, Luzin 定理 @29

**定义 8.2.5 (依测度收敛)** @29

设 $E\subseteq\mathbb{R}^n$ 可测，$f,f_k:E\to\mathbb{R}\ (k\geqslant1)$ 可测。若对任何 $\varepsilon>0$，

$$ \lim_{k\to+\infty}mE\{|f_k-f|>\varepsilon\}=0, $$

则称 $\{f_k\}$ 在 $E$ 上依测度收敛于 $f$。

**定理 8.2.20 (Egorov 定理)** @29

设 $E\subset\mathbb{R}^n$ 为测度有限的可测集，$E$ 上的可测函数列 $\{f_k\}$ 在 $E$ 上几乎处处收敛于实函数 $f$，则 (i) $\{f_k\}$ 一定依测度收敛于 $f$；(ii) 对任何 $\varepsilon>0$，存在 $E_\varepsilon\subseteq E$，使 $m(E\setminus E_\varepsilon)<\varepsilon$，而 $\{f_k\}$ 在 $E_\varepsilon$ 上一致收敛于 $f$，即

$$ \lim_{k\to+\infty}\sup_{x\in E_\varepsilon}|f_k(x)-f(x)|=0. \tag{8.2.21} $$

**定理 8.2.21 (Riesz 定理)** @30

设 $E\subseteq\mathbb{R}^n$ 可测，$E$ 上的可测函数列 $\{f_k\}$ 依测度收敛于 $f$，则存在 $\{f_k\}$ 的子列在 $E$ 上几乎处处收敛于 $f:E\to\mathbb{R}$。

**例 8.2.2 (依测度收敛而不几乎处处收敛)** @30

令 $\{f_n\}$ 是函数集 $\left\{\chi_{\left[\frac{j}{k},\frac{j+1}{k}\right]}\mid k\geqslant j\geqslant0\right\}$ 的一个排列，则 $\{f_n\}$ 在 $\mathbb{R}$ 上依测度收敛于零，但在 $[0,1]$ 上处处不收敛。此例中 $\{f_n\}$ 的任何子列都有几乎处处收敛的子列，且这样的子列必几乎处处收敛到零，而 $\{f_n\}$ 本身并不几乎处处收敛。

**定理 8.2.22 (Luzin 定理)** @30

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to\mathbb{R}$ 可测，则对任意 $\varepsilon>0$，存在闭集 $E_\varepsilon\subseteq E$，使 $m(E\setminus E_\varepsilon)<\varepsilon$，而 $f$ 限制在 $E_\varepsilon$ 上是连续的。

**注 8.2.1 (Luzin 定理的等价表述)** @31

结合定理 8.7.13，Luzin 定理的结果可表述为：对于可测函数 $f:E\to\mathbb{R}$，存在 $E$ 上的连续函数 $g$，使得 $\{f\neq g\}$ 的测度小于 $\varepsilon$。

#### 习题（p31–32）

**习题 A-1** @31

设 $\mathcal M$ 为非空集 $X$ 上的代数，即 $\mathcal M$ 满足以下条件：

(i) $\varnothing,X\in\mathcal M$；

(ii) 若 $E\in\mathcal M$，则 $X\setminus E\in\mathcal M$；

(iii) 对任何 $K\ge1$，若 $E_k\in\mathcal M\ (1\le k\le K)$，则 $\bigcup_{k=1}^{K}E_k\in\mathcal M$。

证明：$E_k\in\mathcal M\ (1\le k\le K)$ 蕴涵 $E_1\setminus E_2,\ \bigcap_{k=1}^{K}E_k\in\mathcal M$。

**习题 A-2** @31

设 $\mathcal M$ 为非空集 $X$ 上的 $\sigma$ 代数。证明：$E_k\in\mathcal M\ (k\ge1)$ 蕴涵 $\bigcap_{k=1}^{\infty}E_k\in\mathcal M$。

**习题 A-3** @31

设 $E\subset\mathbb R^n$。把定理 8.2.7 的结果一般化为如下结果：

(i) 对于任何 $\varepsilon>0$，存在开集 $G\supset E$，使得 $mG\le m^*E+\varepsilon$。

(ii) 对于任何 $\varepsilon>0$，存在闭集 $F\subset E$，使得 $mF\ge m_*E-\varepsilon$。

(iii) 存在一列开集 $\{G_k\}$ 使得 $G=\bigcup_{k=1}^{\infty}G_k\supset E$ 且 $mG=m^*E$。

(iv) 存在一列闭集 $\{F_k\}$ 使得 $F=\bigcup_{k=1}^{\infty}F_k\subset E$ 且 $mF=m_*E$。

**习题 A-4** @31

设 $E\subset\mathbb R^n$ 为 Lebesgue 可测集，$f:E\to[-\infty,+\infty]$ Lebesgue 可测。证明：$\{f=+\infty\}$ 可测。

**习题 A-5** @31

设 $E\subset\mathbb R^n$ 有界，则对于任何开集 $G\supset E$，有 $m_*E=mG-m^*(G\setminus E)$。

**习题 A-6** @31

设 $E\subset\mathbb R^n$，则 $E$ 可测等价于以下任一条件。

(1) 对于任何 $\varepsilon>0$，存在开集 $G\supset E$，使得 $m^*(G\setminus E)<\varepsilon$。

(2) 对于任何 $\varepsilon>0$，存在可测集 $G\supset E$，使得 $m^*(G\setminus E)<\varepsilon$。

(3) 对于任何 $\varepsilon>0$，存在闭集 $F\subset E$，使得 $m^*(E\setminus F)<\varepsilon$。

(4) 对于任何 $\varepsilon>0$，存在可测集 $F\subset E$，使得 $m^*(E\setminus F)<\varepsilon$。

**习题 A-7** @32

证明：对于任意 $\varepsilon\in(0,1)$，存在 $[0,1]$ 的测度不小于 $1-\varepsilon$ 的子集为疏朗集。

**习题 A-8** @32

证明：存在 $f\in C[0,1]$，使得 $\{f=0\}$ 为正测度的疏朗集。

**习题 A-9** @32

设 $E\subset\mathbb R^n$ 可测，$|E|=+\infty$。举例说明，有 $E$ 上的可测函数列 $\{f_k\}$ 在 $E$ 上几乎处处收敛于 $f$，但 $\{f_k\}$ 并非依测度收敛于 $f$。

**习题 A-10** @32

设 $E\subset\mathbb R^n$ 和 $F\subset\mathbb R^m$ 可测，证明：$E\times F\in\mathbb R^{n+m}$ 可测。（原书此处作 $\in$，当为 $\subset$）

**习题 A-11** @32

设 $E\subset\mathbb R^n$ 和 $F\subset\mathbb R^m$ Borel 可测，证明：$E\times F\in\mathbb R^{n+m}$ Borel 可测。（原书此处作 $\in$，当为 $\subset$）

**习题 A-12** @32

证明：

(i) $\mathscr B(\mathbb R^n)$ 是由全体以有理点为心、正有理数为半径的开球生成的 $\sigma$ 代数。

(ii) $\mathscr B(\mathbb R^n)$ 是由 (8.2.16) 式定义的全体半开半闭的二进方体 $\mathscr G_{DQ}$ 生成的 $\sigma$ 代数。

**习题 A-13** @32

证明：$\mathbb R^n$ 中所有开集组成的集族的势为 $\aleph$。

**习题 B-1** @32

设 $B$ 为 $\mathbb R^{n+m}$ 中的 Borel 集。证明对任何 $\boldsymbol y\in\mathbb R^m$，截集 $E_{\boldsymbol y}=\{\boldsymbol x\mid(\boldsymbol x,\boldsymbol y)\in B\}$ 为 $\mathbb R^n$ 中的 Borel 集。

**习题 B-2** @32

阅读文献 [20]，并按该文献提供的方法证明 $\mathscr B(\mathbb R^n)$ 的势为 $\aleph$。

**习题 B-3** @32

考察已经得到的结果中，相关集合的测度由有限改为无限，以及函数的取值由实数变为广义实数时，相应的结果是否仍然成立。

### 8.3 Lebesgue 积分及其性质（p33–50）

#### Lebesgue 积分 @33

**定义 8.3.1 (Lebesgue 积分)** @33

设 $E\subseteq\mathbb{R}^n$ 可测。若 $f:E\to[0,+\infty]$ 可测，定义

$$\int_E f(x)\,\mathrm{d}x=\sup\left\{\sum_{j=1}^{N}\alpha_j|E_j|\;\middle|\;0\leqslant\sum_{j=1}^{N}\alpha_j\chi_{E_j}\leqslant f\right\}. \tag{8.3.1}$$

一般地对可测 $f:E\to[-\infty,+\infty]$，若 $\int_E f^+(x)\,\mathrm{d}x$ 与 $\int_E f^-(x)\,\mathrm{d}x$ 至少一个有限，定义

$$\int_E f(x)\,\mathrm{d}x=\int_E f^+(x)\,\mathrm{d}x-\int_E f^-(x)\,\mathrm{d}x; \tag{8.3.2}$$

两者均有限时称 $f$ 在 $E$ 上 Lebesgue 可积。$\int_E f\,\mathrm{d}m$ 也用来区别于 Riemann 积分。

**注 (非负可积函数的积分表示)** @33

对非负可积函数 $f$，简单函数的并集可限于有限测度者：

$$\int_E f(x)\,\mathrm{d}x=\sup\left\{\sum_{j=1}^{N}\alpha_j|E_j|\;\middle|\;0\leqslant\sum_{j=1}^{N}\alpha_j\chi_{E_j}\leqslant f,\ \bigcup_{j=1}^{N}E_j\ \text{有有限测度}\right\}. \tag{8.3.3}$$

**注 (有界可测函数必可积与按值划分)** @33

若 $E$ 有有限测度、$f$ 是 $E$ 上的有界可测函数，则 $f$ 一定可积，且

$$\int_E f(x)\,\mathrm{d}x=\lim_{\substack{\|P\|\to0+\\ P:\,a=a_0<a_1<\cdots<a_j=b}}\sum_{i=1}^{j}\alpha_i\left|\{a_{i-1}\leqslant f<a_i\}\right|, \tag{8.3.4}$$

其中 $f(E)\subset[a,b]$，$\alpha_i\in[a_{i-1},a_i]$。可见 Lebesgue 积分的存在性条件比 Riemann 积分弱得多，且它是对函数值而非对积分区域作划分。

**注 (向量值与复值函数的积分)** @34

$f=(f_1,f_2,\cdots,f_k)^{\mathrm{T}}$ 在 $E$ 上 Lebesgue 可积指每个分量 $f_j$ 在 $E$ 上可积，并记

$$\int_E f(x)\,\mathrm{d}x=\left(\int_E f_1(x)\,\mathrm{d}x,\int_E f_2(x)\,\mathrm{d}x,\cdots,\int_E f_k(x)\,\mathrm{d}x\right)^{\mathrm{T}};$$

复值函数的积分按实部、虚部分别定义。

#### 可积函数空间 @34

**定义 ($p$ 次可积函数与 $L^p$ 空间)** @34

设 $1\leqslant p<+\infty$，$E\subseteq\mathbb{R}^n$ 可测且测度非零。若 $f:E\to\mathbb{R}^k$ 可测且 $|f|^p$ 在 $E$ 上可积，称 $f$ 为 $E$ 上的 $p$ 次可积函数，其全体记作 $L^p(E;\mathbb{R}^k)$，并定义

$$\|f\|_{L^p(E;\mathbb{R}^k)}=\left(\int_E|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}. \tag{8.3.5}$$

$L^p(E;\mathbb{C}^k)$ 类似定义；$L^p(E;\mathbb{R})$ 简记 $L^p(E)$，$\|f\|_{L^p(E;\mathbb{R}^k)}$ 简记 $\|f\|_p$。

**定义 (局部 $p$ 次可积)** @34

若对任何紧包含于 $E$ 的正测度集 $D$，均有 $f|_{D}\in L^p(D;\mathbb{R}^k)$，则称 $f\in L^p_{loc}(E;\mathbb{R}^k)$。

**定义 (本性上界、本性下界与本性质有界)** @34

对 $E$ 上实函数 $f$，称

$$\operatorname{esssup}_{x\in E}f(x)=\inf_{\omega\ \text{零测集}}\ \sup_{x\in E\setminus\omega}f(x),\qquad \operatorname{essinf}_{x\in E}f(x)=\sup_{\omega\ \text{零测集}}\ \inf_{x\in E\setminus\omega}f(x)$$

为 $f$ 在 $E$ 上的本性上界与本性下界；记 $\|f\|_\infty\equiv\|f\|_{L^\infty(E)}=\operatorname{esssup}|f|$，$\|f\|_\infty$ 有限时称 $f$ 本性质有界，$E$ 上本性质有界的函数全体记作 $L^\infty(E;\mathbb{R}^k)$。当 $E$ 为有界闭区域、$f\in C(E)$ 时 $\|f\|_{L^\infty(E)}=\|f\|_{C(E)}$。

**注 (几乎处处相等的函数视为同一函数)** @35

两个几乎处处相等的函数在积分中表现一样，故约定视它们为同一个函数。于是 $L^p(E;\mathbb{R}^k)$ 的元素实质上是几乎处处等于某个 $p$ 次可积函数 $f$ 的函数组成的等价类，这与用基本列构造实数类似。

#### Lebesgue 积分的基本性质 @35

**命题 (性质 1：绝对可积性)** @35

$f$ 在 $E$ 上可积当且仅当 $|f|$ 在 $E$ 上可积。进一步，$f$ 可积时成立三角不等式

$$\left|\int_E f(x)\,\mathrm{d}x\right|\leqslant\int_E|f(x)|\,\mathrm{d}x. \tag{8.3.6}$$

**命题 (性质 2：简单函数的积分)** @35

若 $f=\sum_{j=1}^{N}\alpha_j\chi_{E_j}$ 为 $E$ 上的简单函数且各 $|E_j|$ 有限，则 $f$ 可积，且

$$\int_E f(x)\,\mathrm{d}x=\sum_{j=1}^{N}\alpha_j|E_j|. \tag{8.3.7}$$

若 $\{E_j\}$ 是 $E$ 中一列两两不交的可测子集，则 $\sum_{j=1}^{\infty}\alpha_j\chi_{E_j}$ 可积当且仅当 $\sum_{j=1}^{\infty}\alpha_j|E_j|$ 绝对收敛（规定 $0\cdot\infty=0$），此时

$$\int_E\sum_{j=1}^{\infty}\alpha_j\chi_{E_j}(x)\,\mathrm{d}x=\sum_{j=1}^{\infty}\alpha_j|E_j|. \tag{8.3.8}$$

**命题 (性质 3：保序性)** @35

若 $f,h$ 在 $E$ 上可积且 $f\leqslant g\leqslant h$，则 $g$ 可积，且

$$\int_E f(x)\,\mathrm{d}x\leqslant\int_E g(x)\,\mathrm{d}x\leqslant\int_E h(x)\,\mathrm{d}x.$$

此时 $\int_E f<\int_E g$ 当且仅当 $\{f<g\}$ 是正测度集。

**命题 (性质 4：非负可测函数列的单调收敛)** @35

设 $E$ 上非负可测函数列 $\{f_k\}$ 单调增加且几乎处处收敛于 $f:E\to[0,+\infty]$，则

$$\lim_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x=\int_E f(x)\,\mathrm{d}x. \tag{8.3.9}$$

**命题 (性质 5：区域可加性)** @36

若 $f$ 在 $E$ 上可积，且 $E$ 是至多可列的可测集族 $\{E_j\mid j\in J\}$ 的不交并，则 $f$ 在每个 $E_j$ 上可积，且

$$\int_E f(x)\,\mathrm{d}x=\sum_{j\in J}\int_{E_j}f(x)\,\mathrm{d}x. \tag{8.3.11}$$

条件减弱为 $f^+$ 或 $f^-$ 可积时，上式也成立。

**注 8.3.1 (不交性可减弱为零测交)** @37

可把 $\{E_j\mid j\in J\}$ 两两不交改为：对不同 $i,j\in J$，$E_i\cap E_j$ 是零测度集。具体应用中将用到可测函数的像集是零测度集这一性质（习题 8.3.A 第 8 题）。

**注 8.3.2 (一元积分的定向约定)** @37

对一元函数的积分令 $\int_b^a f(x)\,\mathrm{d}x=-\int_a^b f(x)\,\mathrm{d}x$。这样，若 $f$ 在 $[A,B]$ 上可积，则对任何 $a,b,c\in[A,B]$ 总有

$$\int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x. \tag{8.3.12}$$

**命题 (性质 6：线性可加性)** @37

若 $f,g$ 在 $E$ 上可积，则对任何 $\alpha,\beta\in\mathbb{R}$，$\alpha f+\beta g$ 可积，且

$$\int_E(\alpha f(x)+\beta g(x))\,\mathrm{d}x=\alpha\int_E f(x)\,\mathrm{d}x+\beta\int_E g(x)\,\mathrm{d}x. \tag{8.3.13}$$

**命题 (性质 7：绝对连续性)** @38

若 $f$ 可积，则对任何 $\varepsilon>0$ 存在 $\delta>0$，使当可测集 $\omega\subseteq E$ 的测度小于 $\delta$ 时 $\int_\omega|f(x)|\,\mathrm{d}x<\varepsilon$，即

$$\lim_{\substack{|\omega|\to0+\\ \omega\subseteq E\ \text{可测}}}\int_\omega|f(x)|\,\mathrm{d}x=0. \tag{8.3.15}$$

特别地

$$\lim_{M\to+\infty}\int_{\{|f|\geqslant M\}}|f(x)|\,\mathrm{d}x=0. \tag{8.3.16}$$

**命题 (性质 8：三角不等式)** @39

设 $f:E\to\mathbb{R}^m$ 可积，则

$$\left|\int_E f(x)\,\mathrm{d}x\right|\leqslant\int_E|f(x)|\,\mathrm{d}x. \tag{8.3.17}$$

**命题 (性质 9：积分第一中值定理)** @39

若 $f$ 有界，$g$ 非负可积，则存在 $\eta$ 满足 $\inf\limits_{x\in E}f(x)\leqslant\eta\leqslant\sup\limits_{x\in E}f(x)$，使得

$$\int_E f(x)g(x)\,\mathrm{d}x=\eta\int_E g(x)\,\mathrm{d}x. \tag{8.3.18}$$

特别地，若 $E$ 连通且 $f$ 连续，则存在 $\xi\in E$ 使

$$\int_E f(x)g(x)\,\mathrm{d}x=f(\xi)\int_E g(x)\,\mathrm{d}x; \tag{8.3.19}$$

进一步，若 $E^\circ$ 是区域且 $\partial E$ 是零测度集，则可取 $\xi\in E^\circ$。

**命题 (性质 10：平移变换公式)** @40

若 $f:E\to\mathbb{R}^n$ 可积，则对任何 $x_0\in\mathbb{R}^n$，

$$\int_{E+x_0}f(x-x_0)\,\mathrm{d}x=\int_E f(x)\,\mathrm{d}x. \tag{8.3.20}$$

**命题 (性质 11：平行多面体的体积公式)** @40

设 $\xi_1,\xi_2,\cdots,\xi_n$ 是 $\mathbb{R}^n$ 中的 $n$ 个向量，则由它们张成的平行多面体

$$\mathcal{P}(\xi_1,\xi_2,\cdots,\xi_n)=\left\{\sum_{k=1}^{n}\alpha_k\xi_k\;\middle|\;\alpha_k\in[0,1],\ 1\leqslant k\leqslant n\right\}$$

的体积（测度）为 $|\det(\xi_1,\xi_2,\cdots,\xi_n)|$。

**命题 (性质 12：连续型 Hölder 不等式)** @41

设 $p,q\in(1,+\infty)$ 为对偶数，$f\in L^p(E)$，$g\in L^q(E)$，则 $fg$ 可积，且

$$\left|\int_E f(x)g(x)\,\mathrm{d}x\right|\leqslant\left(\int_E|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}\left(\int_E|g(x)|^q\,\mathrm{d}x\right)^{\frac{1}{q}}. \tag{8.3.22}$$

当 $p=q=2$ 时该不等式称为 Cauchy–Schwarz 不等式。对 $f\in L^p(E)$、$g\in L^q(E)$ 记 $\langle f,g\rangle=\int_E f(x)g(x)\,\mathrm{d}x$，称为对偶积。

**注 8.3.3 (Hölder 不等式的范数形式与加权形式)** @41

(8.3.22) 式可写为

$$\|fg\|_1\leqslant\|f\|_p\|g\|_q, \tag{8.3.23}$$

上式对 $p=1,q=+\infty$ 也成立。若 $\mu$ 为非负可积函数，且 $|f|^p\mu$ 以及 $|g|^q\mu$ 可积，则

$$\left|\int_E f(x)g(x)\mu(x)\,\mathrm{d}x\right|\leqslant\left(\int_E|f(x)|^p\mu(x)\,\mathrm{d}x\right)^{\frac{1}{p}}\left(\int_E|g(x)|^q\mu(x)\,\mathrm{d}x\right)^{\frac{1}{q}}, \tag{8.3.24}$$

其中非负函数 $\mu$ 称为权函数，此式称为加权的 Hölder 不等式。

**注 8.3.4 (范数的对偶表示)** @42

由 Hölder 不等式，对 $1\leqslant p\leqslant+\infty$ 及 $\mathbb{R}^n$ 上的可测函数 $f$ 均成立

$$\|f\|_p=\sup_{\substack{g\in L^q(\mathbb{R}^n)\\ \|g\|_q\neq0}}\frac{\int_{\mathbb{R}^n}f(x)g(x)\,\mathrm{d}x}{\|g\|_q}=\sup_{\substack{g\in L^q(\mathbb{R}^n)\\ \|g\|_q=1}}\int_{\mathbb{R}^n}f(x)g(x)\,\mathrm{d}x. \tag{8.3.25}$$

更一般地，对可测函数 $f:\mathbb{R}^n\to\mathbb{R}^m$ 成立

$$\|f\|_p=\sup_{\substack{g\in L^q(\mathbb{R}^n;\mathbb{R}^m)\\ \|g\|_q=1}}\int_{\mathbb{R}^n}f(x)\cdot g(x)\,\mathrm{d}x. \tag{8.3.26}$$

本质上，离散型与连续型 Hölder 不等式等价。

**命题 (性质 13：Minkowski 不等式)** @42

设 $E\subseteq\mathbb{R}^n$ 可测，$1\leqslant p<+\infty$，$f_k\in L^p(E)\ (1\leqslant k\leqslant m)$，则

$$\left(\int_E\left|\sum_{k=1}^{m}f_k(x)\right|^p\mathrm{d}x\right)^{\frac{1}{p}}\leqslant\sum_{k=1}^{m}\left(\int_E|f_k(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}. \tag{8.3.27}$$

**注 8.3.5 (Minkowski 不等式的范数形式)** @43

(8.3.27) 式可写为

$$\left\|\sum_{k=1}^{m}f_k\right\|_p\leqslant\sum_{k=1}^{m}\|f_k\|_p, \tag{8.3.28}$$

$p=+\infty$ 时同样成立。故对 $1\leqslant p\leqslant+\infty$，$\|\cdot\|_p$ 是 $L^p(E)$ 中的范数，$(L^p(E),\|\cdot\|_p)$ 构成赋范线性空间。

#### 收敛定理 @43

**定理 8.3.1 (Lévy 单调收敛定理)** @43

设 $E\subseteq\mathbb{R}^n$ 可测，$f_k:E\to\mathbb{R}$ 可积，且几乎处处单调增加：

$$f_k(x)\leqslant f_{k+1}(x),\qquad \forall k\geqslant1,\ \text{a.e. } x\in E,$$

则

$$\lim_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x=\int_E\lim_{k\to+\infty}f_k(x)\,\mathrm{d}x, \tag{8.3.29}$$

其中上式两边都允许取 $+\infty$。

**定理 8.3.2 (Fatou 引理)** @43

设 $E\subseteq\mathbb{R}^n$ 可测，$f_k,g:E\to\mathbb{R}$ 可积，且

$$f_k(x)\geqslant g(x),\qquad \forall k\geqslant1,\ \text{a.e. } x\in E,$$

则

$$\int_E\varliminf_{k\to+\infty}f_k(x)\,\mathrm{d}x\leqslant\varliminf_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x. \tag{8.3.30}$$

**定理 8.3.3 (Lebesgue 控制收敛定理)** @44

设 $E\subseteq\mathbb{R}^n$ 可测，$f_k,g:E\to\mathbb{R}$ 可积 $(k\geqslant1)$，满足

$$|f_k(x)|\leqslant g(x),\qquad \forall k\geqslant1,\ \text{a.e. } x\in E, \tag{8.3.31}$$

$$\lim_{k\to+\infty}f_k(x)=f(x),\qquad \text{a.e. } x\in E, \tag{8.3.32}$$

则 $f$ 可积，且

$$\int_E f(x)\,\mathrm{d}x=\lim_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x. \tag{8.3.33}$$

**定理 8.3.4 (依测度收敛的控制收敛定理)** @44

设 $E\subseteq\mathbb{R}^n$ 可测，$f_k,g:E\to\mathbb{R}$ 可积 $(k\geqslant1)$，$\{f_k\}$ 依测度收敛于 $f$，且满足 (8.3.31) 式，则 (8.3.33) 式成立。

**例 8.3.1 (Jensen 不等式)** @45

设可测集 $E\subseteq\mathbb{R}^n$ 具有有限正测度，$\Omega$ 是 $\mathbb{R}^m$ 中的凸区域，$\varphi:\Omega\to\mathbb{R}$ 是凸函数，$f:E\to\Omega$ 可积，则

$$\varphi\left(\frac{1}{|E|}\int_E f(x)\,\mathrm{d}x\right)\leqslant\frac{1}{|E|}\int_E\varphi(f(x))\,\mathrm{d}x. \tag{8.3.36}$$

方法：先证积分均值 $y_0\in\Omega$，再用凸函数在 $y_0$ 处的支撑超平面估计 $\varphi(y)\geqslant\varphi(y_0)+\langle\nu,y-y_0\rangle$。

**例 8.3.2 ($L^p$ 范数当 $p\to+\infty$ 的极限)** @45

设 $E\subseteq\mathbb{R}^n$ 可测且有有限正测度，$f$ 为 $E$ 上本性质有界的可测函数，则

$$\lim_{p\to+\infty}\|f\|_p=M\equiv\|f\|_\infty. \tag{8.3.37}$$

进一步，若 $M>0$，则

$$\lim_{p\to+\infty}\frac{\int_E|f(x)|^{p+1}\,\mathrm{d}x}{\int_E|f(x)|^p\,\mathrm{d}x}=M. \tag{8.3.38}$$

方法：法 I 用 $\|f\|_p\leqslant M|E|^{\frac{1}{p}}$ 与 $\{|f|>M-\varepsilon\}$ 上的下界估计夹逼；法 II 用 Hölder 不等式证 $p\mapsto\int|f|^{p+1}/\int|f|^p$ 单调增且有上界，再由 Stolz 公式取极限。

**注 8.3.6 (Riemann 可积性对函数值截断不封闭)** @47

处理 Riemann 积分时须特别注意函数的可积性。例如 $f$ 在 Jordan 可测集 $E$ 上 Riemann 可积甚至连续，令

$$h(x)=\begin{cases}f(x),&f(x)\geqslant1,\\ 0,&f(x)<1,\end{cases}$$

则 $h$ 不一定 Riemann 可积；但作为 Lebesgue 积分，$h$ 的可积性没有问题。

#### 曲顶柱体的体积 @47

**命题 8.3.5 (曲顶柱体的体积)** @48

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to[0,+\infty)$ 可测，则 $W=\{(x,y)\mid 0\leqslant y\leqslant f(x),\ x\in E\}$ 可测，且

$$mW=\int_E f(x)\,\mathrm{d}x. \tag{8.3.43}$$

**注 (命题 8.3.5 条件的必要性)** @48

另一方面可证：当 $E$ 可测时，$f:E\to[0,+\infty)$ 可测也是 $W$ 可测的必要条件，详见注 8.5.2。

#### Lebesgue 判据 @48

**定理 8.3.6 (Lebesgue 判据)** @48

设 $f$ 是 Jordan 可测的有界集 $E$ 上的有界实函数，则 $f$ 在 $E$ 上 Riemann 可积当且仅当 $f$ 的不连续点全体是 Lebesgue 零测度集。进一步，$E$ 必定 Lebesgue 可测；当 $f$ 在 $E$ 上 Riemann 可积时，其 Riemann 积分等于 Lebesgue 积分

$$\int_E f(x)\,\mathrm{d}m.$$

#### $L^p$ 空间的完备性 @49

**定理 8.3.7 ($L^p$ 空间的完备性)** @49

设 $E\subseteq\mathbb{R}^n$ 可测且测度非零，$1\leqslant p\leqslant+\infty$，则 $(L^p(E;\mathbb{R}^m),\|\cdot\|_p)$ 完备，即其中的 Cauchy 列一定有极限。

#### 习题（p49–50）

**习题 A-1** @49

对于可测集 $E$ 上的函数列 $\{f_k\}$，说明以下两者等价：

(i) $f_k(\boldsymbol x)\ge0$，a.e. $\boldsymbol x\in E$，$\forall k\ge1$。

(ii) $f_k(\boldsymbol x)\ge0$，$\forall k\ge1$，a.e. $\boldsymbol x\in E$。

**习题 A-2** @49

设 $f:\mathbb R^{n+k}\to\mathbb R$，说明以下两者不等价：

(i) $f(\boldsymbol x,\boldsymbol y)\ge0$，a.e. $\boldsymbol x\in\mathbb R^n$，$\forall\boldsymbol y\in\mathbb R^k$。

(ii) $f(\boldsymbol x,\boldsymbol y)\ge0$，$\forall\boldsymbol y\in\mathbb R^k$，a.e. $\boldsymbol x\in\mathbb R^n$。

**习题 A-3** @49

设 $f:\mathbb R^n\times\mathbb R^m\to\mathbb R^k$ 可积。证明：存在可积的简单函数列 $\{f_j\}$ 使得 $\{f_j\}$ 逐点收敛于 $f$，且 $|f_j|\le|f|$。

**习题 A-4** @49

设 $f:\mathbb R^n\times\mathbb R^m\to[0,+\infty]$ 可测。证明：存在可积的简单函数列 $\{f_j\}$ 使得 $\{f_j\}$ 单调增加，且逐点收敛于 $f$。

**习题 A-5** @49

试用离散型 Hölder 不等式证明连续型 Hölder 不等式。

**习题 A-6** @49

试用连续型 Hölder 不等式证明离散型 Hölder 不等式。

**习题 A-7** @49

证明：$\lim_{n\to+\infty}\int_0^{\pi}\sin^n x\,\mathrm dx=0$。

**习题 A-8** @49

设 $E$ 为 $\mathbb R^n$ 的可测子集，$\varphi:E\to\mathbb R^k$ 可测。证明：$\{(\boldsymbol x,\varphi(\boldsymbol x))\mid\boldsymbol x\in E\}$ 是 $\mathbb R^{n+k}$ 中的零测度集。

**习题 A-9** @49

试构造非 Jordan 可测的有界区域。

**习题 B-1** @49

在例 8.3.2 中，当 $|E|=+\infty$ 或（及）$\|f\|_\infty=+\infty$ 时，结论会如何？

**习题 B-2** @49

设 $1\le p<+\infty$，$E\subset\mathbb R^n$ 为测度非零的可测集。举例说明在 $L^p(E)$ 中

(1) 致密性定理不成立。

(2) 聚点原则不成立。

(3) 有限覆盖定理不成立。

**习题 B-3** @49

试构造区间 $[0,1]$ 上的连续实函数 $f$，使得 $\{f>0\}$ 为可列个两两不交的开区间 $\{(\alpha_k,\beta_k)\}$ 的并，且若 $f$ 在两个不同区间 $(\alpha_k,\beta_k)$ 和 $(\alpha_j,\beta_j)$ 上为正，$\beta_k<\alpha_j$，总存在 $\xi\in(\beta_k,\alpha_j)$ 满足 $f(\xi)<0$。

**习题 B-4** @50

试构造 $[a,b]$ 上的连续实函数 $f$，以及 $[c,d]$ 上的 Riemann 可积函数 $g$，使得 $g\circ f$ 在 $[a,b]$ 上不 Riemann 可积，其中 $f$ 的值域包含于 $[c,d]$。

**习题 B-5** @50

试构造区间 $[a,b]$ 上的连续实函数 $f$，使得 $g$ 在 $[a,b]$ 上不 Riemann 可积，其中

$$ g(x)=\begin{cases} f(x), & f(x)\ge1,\\ 0, & f(x)<1. \end{cases} $$

**习题 B-6** @50

试构造非 Jordan 可测的有界闭区域。

**习题 B-7** @50

设 $E\subset\mathbb R^n$ 为 Jordan 可测的有界集，非负函数 $f$ 在 $E$ 上 Riemann 可积，且 $\int_E f(\boldsymbol x)\,\mathrm d\boldsymbol x=0$。证明：$\{f\ne0\}$ 是零测度集。举例说明 $\{f\ne0\}$ 可以不是 Jordan 可测集。

### 8.4 Newton–Leibniz 公式（p51–63）

**定理 8.4.1 (Newton–Leibniz 公式)** @51

设实值函数 $F$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导且导函数 $f$ 有界，则

$$\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)\equiv F(x)\Big|_a^b. \tag{8.4.1}$$

这是微分与积分之间的桥梁，即微积分基本定理。

**注 8.4.1 (Riemann 可积情形的证明)** @51

若 $f$ 在 $[a,b]$ 上 Riemann 可积，则取 $n$ 等分，由微分中值定理有 $\xi_{n,k}\in\left(a+\frac{(k-1)(b-a)}{n},\,a+\frac{k(b-a)}{n}\right)$ 使

$$F(b)-F(a)=\sum_{k=1}^{n}f(\xi_{n,k})\frac{b-a}{n},$$

令 $n\to+\infty$ 即得 (8.4.1)。但定理 8.4.1 的条件不能保证 $f$ 在 $[a,b]$ 上 Riemann 可积。

**注 (公式的直观：速度与面积)** @52

设 $s(t)$ 为质点在时刻 $t$ 的位移，$v=s'$，则 $t_0$ 到 $T>t_0$ 的位移为

$$\int_{t_0}^{T}v(t)\,\mathrm{d}t=s(T)-s(t_0). \tag{8.4.2}$$

几何上，对非负连续 $f$，$S(x)=\int_a^x f(t)\,\mathrm{d}t$ 是 $[a,x]$ 上曲边梯形的面积，$\Delta S\approx f(x)\Delta x$，故 $S'=f$。

**定理 8.4.2 (连续函数的变上限积分)** @52

设实值函数 $f$ 在 $[a,b]$ 上连续，则

$$\frac{\mathrm{d}}{\mathrm{d}x}\int_a^x f(t)\,\mathrm{d}t=f(x),\qquad \forall x\in[a,b]. \tag{8.4.3}$$

端点处按单侧导数理解。因此区间上的连续函数一定有原函数。

**命题 8.4.3 (变上限积分在连续点处可导)** @53

设实值函数 $f$ 在 $[a,b]$ 上可积，在点 $x_0\in[a,b]$ 处连续，则 $F(x)=\int_a^x f(t)\,\mathrm{d}t$ 在 $x_0$ 处可导，且 $F'(x_0)=f(x_0)$。

**定理 8.4.4 (变限积分求导)** @53

设 $f$ 在 $[a,b]$ 上连续，$p,q$ 为 $[\alpha,\beta]$ 上取值于 $[a,b]$ 的可导函数，则在 $[\alpha,\beta]$ 上

$$\frac{\mathrm{d}}{\mathrm{d}x}\int_{q(x)}^{p(x)}f(t)\,\mathrm{d}t=f(p(x))p'(x)-f(q(x))q'(x). \tag{8.4.4}$$

**注 (含参积分求导公式的特例)** @53

在定理 8.4.4 的条件下，若 $f(x,t)=\sum\limits_{k=1}^{m}f_k(t)P_k(x)$，其中 $f_k$ 连续、$P_k$ 为多项式，则

$$\frac{\mathrm{d}}{\mathrm{d}x}\int_{q(x)}^{p(x)}f(x,t)\,\mathrm{d}t=f(p(x))p'(x)-f(q(x))q'(x)+\int_{q(x)}^{p(x)}f_x(x,t)\,\mathrm{d}t. \tag{8.4.5}$$

它是今后含参变量积分求导公式 (10.3.13) 的特例。

**例 8.4.1 (原函数须在整个区间上有效)** @53

计算 $\int_{-1}^{1}\frac{1}{1+x^2}\,\mathrm{d}x$。由 $(\arctan x)'=\frac{1}{1+x^2}$ 得

$$\int_{-1}^{1}\frac{\mathrm{d}x}{1+x^2}=\arctan x\Big|_{-1}^{1}=\frac{\pi}{2}. \tag{8.4.6}$$

而 $-\arctan\frac{1}{x}$ 在 $x=0$ 处间断，不是 $[-1,1]$ 上的原函数，用它算得 $-\frac{\pi}{2}$ 是错的；分 $[-1,0]$ 与 $[0,1]$、以单侧极限作端点函数值虽可算对，但不值得推荐。

#### 定积分的分部积分 @54

**定理 8.4.5 (定积分的分部积分)** @54

设实值函数 $F,G$ 在 $[a,b]$ 上可导，且 $F',G'\in L^1[a,b]$，则

$$\int_a^b F(x)G'(x)\,\mathrm{d}x=F(x)G(x)\Big|_a^b-\int_a^b F'(x)G(x)\,\mathrm{d}x. \tag{8.4.9}$$

**例 8.4.2 (Wallis 型积分)** @55

设 $n\geqslant 0$，则

$$\int_0^{\frac{\pi}{2}}\sin^{2n}x\,\mathrm{d}x=\frac{(2n-1)!!}{(2n)!!}\cdot\frac{\pi}{2},\qquad n\geqslant 1, \tag{8.4.10}$$

$$\int_0^{\frac{\pi}{2}}\sin^{2n+1}x\,\mathrm{d}x=\frac{(2n)!!}{(2n+1)!!},\qquad n\geqslant 0. \tag{8.4.11}$$

记 $I_n=\int_0^{\frac{\pi}{2}}\sin^n x\,\mathrm{d}x$，分部积分得 $I_n=\frac{n-1}{n}I_{n-2}\ (n\geqslant 2)$，迭代即得。

#### 定积分的变量代换 @55

**定理 8.4.6 (定积分的变量代换)** @55

设 $[a,b]\subseteq[c,d]$，实函数 $f\in C[c,d]$。若 $\varphi\in C^1[\alpha,\beta]$ 满足 $\varphi([\alpha,\beta])\subseteq[c,d]$、$\varphi(\alpha)=a$、$\varphi(\beta)=b$，则

$$\int_a^b f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t. \tag{8.4.12}$$

此处对 $f,\varphi$ 的假设较强，更一般的结果见定理 8.6.1 与 8.6.2。

**例 8.4.3 (用对称性计算定积分)** @55

计算 $\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x$ 与 $\int_0^{\pi}\sin^2x\,\mathrm{d}x$。令 $x=\pi-t$ 得 $I=\pi\int_0^{\pi}\frac{\sin t}{1+\cos^2t}\,\mathrm{d}t-I$，故

$$\int_0^{\pi}\frac{x\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac{\pi}{2}\int_0^{\pi}\frac{\sin x}{1+\cos^2x}\,\mathrm{d}x=\frac{\pi^2}{4};$$

又 $\sin^2x=\frac{1}{2}(\sin^2x+\cos^2x)$ 在 $[0,\pi]$ 上积分给出 $\int_0^{\pi}\sin^2x\,\mathrm{d}x=\frac{\pi}{2}$。要点是借助对称性，定积分可以算出原函数非初等的结果。

#### 带积分型余项的 Taylor 公式 @56

**定理 8.4.7 (带积分型余项的 Taylor 公式)** @56

设函数 $f$ 在区间 $(a,b)$ 内有 $n+1$ 阶连续导数，$x_0\in(a,b)$，则对 $x\in(a,b)$ 成立

$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+\int_{x_0}^{x}\frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t. \tag{8.4.13}$$

#### Wallis 公式与 Stirling 公式 @57

**定理 (Wallis 公式)** @57

由 (8.4.10)—(8.4.11) 及 (8.3.38) 得

$$\frac{\pi}{2}=\prod_{k=1}^{\infty}\frac{(2k)^2}{(2k-1)(2k+1)}=\frac{2}{1}\cdot\frac{2}{3}\cdot\frac{4}{3}\cdot\frac{4}{5}\cdots\frac{2n}{2n-1}\cdot\frac{2n}{2n+1}\cdots \tag{8.4.14}$$

**注 (Euler 公式)** @57

Wallis 公式是下列 Euler 公式在 $x=\frac{1}{2}$ 时的特例（参见习题 2.7.B 第 5 题）：

$$\sin\pi x=\pi x\prod_{n=1}^{\infty}\left(1-\frac{x^2}{n^2}\right),\qquad \forall x\in\mathbb{R}. \tag{8.4.15}$$

**定理 (Stirling 公式)** @57

$$n!=\left(\frac{n}{\mathrm{e}}\right)^n\sqrt{2\pi n}\,(1+o(1)),\qquad n\to+\infty. \tag{8.4.16}$$

证明思路：令 $b_n=\frac{n!\,\mathrm{e}^n}{n^n\sqrt{n}}$，由 $\ln\frac{b_{n+1}}{b_n}=-\frac{1}{12n^2}+o\left(\frac{1}{n^2}\right)$ 及比较判别法知 $\{b_n\}$ 收敛于正数，再用 Wallis 公式定出极限 $\sqrt{2\pi}$。

#### 可积的导函数的 Newton–Leibniz 公式 @58

**定义 (上、下半连续函数)** @58

设 $E\subseteq\mathbb{R}^n$。称 $g:E\to[-\infty,+\infty]$ 为上（下）半连续函数，若对任何 $x\in E'$ 成立

$$g(x)\geqslant\varlimsup_{y\to x}g(y)\qquad \left(g(x)\leqslant\varliminf_{y\to x}g(y)\right).$$

**例 (半连续函数的典型例子)** @58

$g(x)=\begin{cases}0,&x\neq 0,\\ -1,&x=0\end{cases}$ 是 $\mathbb{R}$ 上的下半连续函数；$h(x)=\begin{cases}0,&x\neq 0,\\ 1,&x=0\end{cases}$ 是 $\mathbb{R}$ 上的上半连续函数（图 8.8）。

**注 (上、下半连续函数的基本性质)** @59

性质 1：$-f$ 上半连续当且仅当 $f$ 下半连续。性质 2：$f$ 连续当且仅当它既上又下半连续。性质 3：上（下）半连续当且仅当各 $\{g<\alpha\}$（$\{g>\alpha\}$）为 $E$ 中相对开集。性质 4：开集的特征函数下半连续，闭集的特征函数上半连续。性质 5：上（下）半连续函数之和仍上（下）半连续。性质 6：一列上半连续函数的下确界仍上半连续，一列下半连续函数的上确界仍下半连续，故连续函数列的下确界上半连续、上确界下半连续。性质 7：紧集上有下界的下半连续函数取到最小值。

**定理 8.4.8 (Vitali–Carathéodory 定理)** @59

设 $E\subseteq\mathbb{R}^n$ 可测，$f\in L^1(E)$ 且 $f$ 处处有限，则对任何 $\varepsilon>0$，存在 $E$ 上的上半连续函数 $\psi$ 与下半连续函数 $\varphi$，使 $\psi\leqslant f\leqslant\varphi$ 且

$$\int_E(\varphi(x)-\psi(x))\,\mathrm{d}x<\varepsilon.$$

**定理 8.4.9 (可积导函数的 Newton–Leibniz 公式)** @60

设实值函数 $f\in L^1[a,b]$，且有原函数 $F$，则 (8.4.1) 式成立，即

$$\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a).$$

#### 混合偏导与求导次序无关的一个条件 @61

**定理 8.4.10 (混合偏导相等的一个充分条件)** @61

设二元实函数 $f$ 在点 $(x_0,y_0)$ 的一个邻域内有定义，$f_y(\cdot,y_0)$ 存在，$f_{xy}$ 有界，且 $f_{xy}(\cdot,y_0)$ 在点 $x_0$ 处连续，则 $f_{yx}(x_0,y_0)$ 存在，且

$$f_{yx}(x_0,y_0)=f_{xy}(x_0,y_0).$$

#### 习题（p62–63）

**习题 A-1** @62

计算下列积分：

(1) $\int_0^1x\mathrm e^x\,\mathrm dx$；

(2) $\int_0^{2\pi}\mathrm e^x\sin x\,\mathrm dx$；

(3) $\int_0^1\dfrac{\sqrt x+1}{1+x^2}\,\mathrm dx$；

(4) $\int_0^1\dfrac{1}{1+x^3}\,\mathrm dx$；

(5) $\int_0^{\pi}\dfrac{x}{1+\sin^2x}\,\mathrm dx$。

**习题 A-2** @62

采用恰当的方法计算下列积分：

(1) $\int_0^1(1-x)^6x^2\,\mathrm dx$；

(2) $\int_0^{\pi}\sin^4x\cos^2x\,\mathrm dx$；

(3) $\int_{-1}^{1}x\mathrm e^{x^4}\,\mathrm dx$；

(4) $\int_0^{\pi/2}\dfrac{\sin x}{\sin x+\cos x}\,\mathrm dx$；

(5) $\int_0^{\pi/2}\dfrac{\sin x\cos x}{\sin x+\cos x}\,\mathrm dx$。

**习题 A-3** @62

对于 $[a,b]$ 上的连续可微函数 $f$，若 $f(a)=f(b)=0$，证明：

$$ \max_{a\le x\le b}|f'(x)|\ge\frac{4}{(b-a)^2}\left|\int_a^b f(x)\,\mathrm dx\right|. $$

**习题 A-4** @62

证明对任何 $x>0$ 成立 $\int_0^x\mathrm e^{-x^2}\sin x\,\mathrm dx>0$。

**习题 A-5** @62

设 $f$ 在 $[a,b]$ 上存在二阶导数，$f(a)=f(b)=0$。证明：存在 $\xi\in(a,b)$ 使得

$$ \int_a^b f(x)\,\mathrm dx=\frac{f''(\xi)}{12}(a-b)^3. $$

**习题 A-6** @62

设 $f$ 是 $[0,1]$ 上的连续函数。证明：当且仅当 $f(0)=0$ 时，$F(y)=\int_0^1\dfrac{y^3f(x)}{x^4+y^4}\,\mathrm dx$ 在 $y=0$ 处连续。

**习题 A-7** @62

已知 $f\in C^1[0,+\infty)$，且存在 $c>0$ 使得 $|f'(x)|\le\dfrac cx\ (\forall x>0)$，$\lim_{R\to+\infty}\dfrac1R\int_0^R|f(x)|\,\mathrm dx=0$。证明：$\lim_{x\to+\infty}f(x)=0$。

**习题 A-8** @62

设 $E\subset\mathbb R^n$。证明：$f:E\to[-\infty,+\infty]$ 为下半连续函数当且仅当对任何 $\alpha\in\mathbb R$，$\{f>\alpha\}$ 是 $E$ 中相对开集。

**习题 A-9** @62

设 $E\subset\mathbb R^n$。

(1) 若 $\varphi,\psi:E\to(-\infty,+\infty]$ 均为下半连续函数，证明：$\varphi+\psi$ 也是下半连续函数。

(2) 若 $\varphi,\psi:E\to[-\infty,+\infty)$ 均为上半连续函数，证明：$\varphi+\psi$ 也是上半连续函数。

**习题 A-10** @62

设 $E\subset\mathbb R^n$。

(1) 若 $\varphi_k:E\to[-\infty,+\infty]\ (k\ge1)$ 为一列下半连续函数，证明 $\varphi=\sup_{k\ge1}\varphi_k$ 也是下半连续函数。

(2) 若 $\varphi_k:E\to[-\infty,+\infty]\ (k\ge1)$ 为一列上半连续函数，证明 $\varphi=\inf_{k\ge1}\varphi_k$ 也是上半连续函数。（原书 (2) 取值域亦作 $[-\infty,+\infty]$，与上半连续不符，疑为 $[-\infty,+\infty)$）

**习题 A-11** @63

设 $E\subset\mathbb R^n$。证明：$f:E\to\mathbb R$ 连续当且仅当它既是下半连续的，又是上半连续的。

**习题 A-12** @63

证明：紧集上有下界的下半连续函数有最小值。

**习题 B-1** @63

试构造区间 $[a,b]$ 上处处可导且导函数有界的实函数 $f$，使得 $f'$ 在 $[a,b]$ 上不是 Riemann 可积的。

**习题 B-2** @63

试构造 $[0,1]$ 上的可积函数 $f$，使得对任何有理数 $q\in[0,1]$，都有 $\lim_{x\to q}f(x)=+\infty$。

**习题 B-3** @63

试构造 $\mathbb R$ 上严格单增的连续可微函数 $f$，使得 $\{f'=0\}$ 具有正测度。

**习题 B-4** @63

设 $n\ge1$，$f\in C[0,1]$，且满足 $\int_0^1x^kf(x)\,\mathrm dx=0\ (k=0,1,\cdots,n-1)$，$\int_0^1f(x)x^n\,\mathrm dx=1$。证明：$\max_{x\in[0,1]}|f(x)|>2^n(n+1)$。

**习题 B-5** @63

设 $f\in C[0,\pi]$，且对 $1\le k\le n$ 成立 $\int_0^{\pi}f(x)\cos kx\,\mathrm dx=\int_0^{\pi}f(x)\sin kx\,\mathrm dx=0$。证明：$f$ 在 $(0,\pi)$ 内至少有 $2n$ 个零点。

**习题 B-6** @63

设 $f\in C[a,b]$ 非负，且在 $c\in[a,b]$ 处取得唯一的最大值 $f(c)>0$，$\varphi$ 在 $[a,b]$ 上可积，且在点 $c$ 处连续，证明：

$$ \lim_{n\to+\infty}\frac{\int_a^b f^n(x)\varphi(x)\,\mathrm dx}{\int_a^b f^n(x)\,\mathrm dx}=\varphi(c). $$

**习题 B-7** @63

计算

$$ \lim_{n\to+\infty}\frac{n\int_0^{\pi/2}x^n\cos x\,\mathrm dx}{\int_0^{\pi/2}x^n\sin x\,\mathrm dx}. $$

**习题 B-8** @63

求极限：

$$ \lim_{n\to+\infty}\frac{\int_0^1\left(1-\dfrac x2\right)^n\left(1-\dfrac x4\right)^n\,\mathrm dx}{\int_0^1\left(1-\dfrac x2\right)^n\,\mathrm dx}. $$

**习题 B-9** @63

试将一些微分中值定理型的问题转化成积分中值定理型的结果，并考察其异同。

### 8.5 累次积分（p64–76）

**定义 (x 截口与 y 截口)** @64

设 $W\subseteq\mathbb{R}^{n+m}=\mathbb{R}^n\times\mathbb{R}^m$。对 $x\in\mathbb{R}^n$，称

$$W_x=\{y \mid (x,y)\in W\}=W\cap(\{x\}\times\mathbb{R}^m)$$

为 $W$ 的 $x$ 截口；对 $y\in\mathbb{R}^m$，称

$$W^y=\{x \mid (x,y)\in W\}=W\cap(\mathbb{R}^n\times\{y\})$$

为 $W$ 的 $y$ 截口。

**注 (化重积分为累次积分的动机与困难)** @64

为借 Newton–Leibniz 公式计算重积分，须把重积分化为累次积分：

$$\iint_W f(x,y)\,\mathrm{d}x\mathrm{d}y\ \longrightarrow\ \int_D\left(\int_{W_x}f(x,y)\,\mathrm{d}y\right)\mathrm{d}x,$$

其中 $D=\{x \mid \exists y,\ \text{s.t.}\ (x,y)\in W\}$。可测集的截口不一定可测，但开集、闭集的截口可测，Borel 集的截口仍是 Borel 集；化重积分为累次积分本质上是利用这类集合的良好性质。

**定理 8.5.1 (Fubini 定理)** @64

设 $f\in L^1(\mathbb{R}^n\times\mathbb{R}^m)$，记

$$\varphi(x)=\int_{\mathbb{R}^m}f(x,y)\,\mathrm{d}y,\qquad \forall x\in\mathbb{R}^n, \tag{8.5.1}$$

$$\psi(y)=\int_{\mathbb{R}^n}f(x,y)\,\mathrm{d}x,\qquad \forall y\in\mathbb{R}^m, \tag{8.5.2}$$

则 $\varphi,\psi$ 分别在 $\mathbb{R}^n,\mathbb{R}^m$ 中几乎处处有定义且可积，且

$$\int_{\mathbb{R}^n}\varphi(x)\,\mathrm{d}x=\int_{\mathbb{R}^m}\psi(y)\,\mathrm{d}y=\iint_{\mathbb{R}^n\times\mathbb{R}^m}f(x,y)\,\mathrm{d}x\mathrm{d}y, \tag{8.5.3}$$

即

$$\int_{\mathbb{R}^n}\mathrm{d}x\int_{\mathbb{R}^m}f(x,y)\,\mathrm{d}y=\int_{\mathbb{R}^m}\mathrm{d}y\int_{\mathbb{R}^n}f(x,y)\,\mathrm{d}x=\iint_{\mathbb{R}^n\times\mathbb{R}^m}f(x,y)\,\mathrm{d}x\mathrm{d}y. \tag{8.5.4}$$

**注 8.5.1 (非负可测函数的累次积分)** @67

设 $f:\mathbb{R}^n\times\mathbb{R}^m\to[0,+\infty]$ 可测，取非负可积简单函数列 $\{f_j\}$ 在 $\mathbb{R}^n\times\mathbb{R}^m$ 上单调增加、逐点收敛于 $f$，令

$$\varphi_j(x)=\int_{\mathbb{R}^m}f_j(x,y)\,\mathrm{d}y,\qquad \varphi(x)=\int_{\mathbb{R}^m}f(x,y)\,\mathrm{d}y,\qquad x\in\mathbb{R}^n. \tag{8.5.5}$$

则 $\varphi_j$ 可积且

$$\int_{\mathbb{R}^n}\varphi_j(x)\,\mathrm{d}x=\iint_{\mathbb{R}^n\times\mathbb{R}^m}f_j(x,y)\,\mathrm{d}x\mathrm{d}y, \tag{8.5.6}$$

$\varphi$ 在 $\mathbb{R}^n$ 上可测，且（$f$ 不必可积）

$$\int_{\mathbb{R}^n}\mathrm{d}x\int_{\mathbb{R}^m}f(x,y)\,\mathrm{d}y=\iint_{\mathbb{R}^n\times\mathbb{R}^m}f(x,y)\,\mathrm{d}x\mathrm{d}y.$$

**注 8.5.2 (截口与投影的可测性)** @67

对 $\mathbb{R}^n\times\mathbb{R}^m$ 中的可测集 $W$，$\chi_W$ 可测，故对几乎所有 $x\in\mathbb{R}^n$，截口 $W_x$ 是 $\mathbb{R}^m$ 中的可测集。投影

$$D=\{x \mid \exists y\ \text{s.t.}\ (x,y)\in W\}$$

不一定是 $\mathbb{R}^n$ 中的可测集，故不能断言“对几乎所有 $x\in D$，$W_x$ 可测”；但 $D_+=\{x \mid |W_x|_{\mathbb{R}^m}>0\}$ 与闭包 $\overline{D}$ 都是 $\mathbb{R}^n$ 中的可测集。

**注 (投影可测时的累次积分)** @68

当 $W$ 的投影 $D$ 是 $\mathbb{R}^n$ 中可测集时，对几乎所有 $x\in D$，$W_x$ 是 $\mathbb{R}^m$ 中的可测集；此时对 $W$ 上的可积函数 $f$ 有

$$\int_D\mathrm{d}x\int_{W_x}f(x,y)\,\mathrm{d}y=\iint_W f(x,y)\,\mathrm{d}x\mathrm{d}y. \tag{8.5.7}$$

**注 (曲顶柱体体积两种定义的一致性)** @68

设 $D$ 可测，$\varphi:D\to\mathbb{R}$ 非负，$W=\{(x,y) \mid 0\leqslant y\leqslant\varphi(x),\ x\in D\}$，则 $W$ 可测当且仅当 $\varphi$ 可测，此时

$$\iint_W\mathrm{d}x\mathrm{d}y=\int_D\varphi(x)\,\mathrm{d}x, \tag{8.5.8}$$

即 $n+1$ 维空间中曲顶柱体体积的两种定义方式一致。

#### 计算实例 @68

**定义 (X 型区域与 Y 型区域)** @68

$\mathbb{R}^2$ 中形如 $\{(x,y) \mid \psi(x)\leqslant y\leqslant\varphi(x),\ x\in I\}$ 的集合称为 X 型区域，形如 $\{(x,y) \mid \psi(y)\leqslant x\leqslant\varphi(y),\ y\in I\}$ 的集合称为 Y 型区域；通常 $I$ 为有界闭区间，$\psi,\varphi$ 为连续函数（图 8.9）。

**定义 (XY 型区域)** @68

$\mathbb{R}^3$ 中形如

$$\{(x,y,z) \mid \psi(x,y)\leqslant z\leqslant\varphi(x,y),\ (x,y)\in D\}$$

的集合称为 XY 型区域，其中 $D$ 通常是 $\mathbb{R}^2$ 中的有界闭区域（图 8.10）。

**注 (型区域上的累次积分及其推广)** @69

设 $D$ 可测，$\psi\leqslant\varphi$，$W=\{(x,y) \mid \psi(x)\leqslant y\leqslant\varphi(x),\ x\in D\}$。当 $f$ 在 $W$ 上可积时

$$\iint_W f(x,y)\,\mathrm{d}x\mathrm{d}y=\int_D\mathrm{d}x\int_{\psi(x)}^{\varphi(x)}f(x,y)\,\mathrm{d}y. \tag{8.5.9}$$

X 型、Y 型区域不是严格概念：Lebesgue 积分不要求区域有界，$I,D$ 可换为一般可测集，$\psi,\varphi$ 可换为一般可测函数。

**例 8.5.1** @69

设 $a>0$，计算 $\iint_D(x^2+y^2)\,\mathrm{d}x\mathrm{d}y$，$D$ 为直线 $y=x$、$y=x+a$、$y=a$、$y=3a$ 所围的有界区域。方法：取 $D=\{(x,y) \mid y-a\leqslant x\leqslant y,\ a\leqslant y\leqslant 3a\}$ 视为 Y 型区域，先对 $x$ 积分，得

$$\iint_D(x^2+y^2)\,\mathrm{d}x\mathrm{d}y=14a^4.$$

**例 8.5.2** @70

计算 $\iint_D y\,\mathrm{d}x\mathrm{d}y$，$D$ 为摆线的一拱 $x=a(t-\sin t)$、$y=a(1-\cos t)\ (0\leqslant t\leqslant 2\pi)$ 与 $x$ 轴所围的有界区域。方法：视 $D$ 为 X 型区域，先对 $y$ 积分，再以 $t$ 为参数作变量代换（$x(\cdot)$ 单调增、$y(\cdot)$ 非负），得

$$\iint_D y\,\mathrm{d}x\mathrm{d}y=\int_0^{2\pi}\frac{1}{2}y^2(t)x'(t)\,\mathrm{d}t=\frac{5\pi}{2}a^3.$$

**例 8.5.3** @70

计算 $\iiint_\Omega x\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，$\Omega$ 由坐标面与平面 $x+2y+z=1$ 围成。方法：写成 $\Omega=\{(x,y,z) \mid 0\leqslant x\leqslant 1-2y-z,\ (y,z)\in D\}$，其中 $D=\{(y,z) \mid 0\leqslant y\leqslant\frac{1-z}{2},\ 0\leqslant z\leqslant 1\}$，先对 $x$ 积分，再依次对 $y,z$ 积分，得 $1/48$；过程中不展开被积项。

**注 (积分次序的选择)** @71

积分次序选择不当会使积分不易计算：如 $\iint_D\mathrm{e}^{x^2}\,\mathrm{d}x\mathrm{d}y$ 先对 $x$ 积分无初等原函数，改视 $D$ 为 X 型、先对 $y$ 积分，即化为 $\int_0^1x\mathrm{e}^{x^2}\,\mathrm{d}x$。

**例 8.5.4** @71

计算 $\iint_D\mathrm{e}^{x^2}\,\mathrm{d}x\mathrm{d}y$，$D$ 由 $x$ 轴、$x=1$ 与 $y=x$ 围成。方法：区域既是 X 型又是 Y 型，而被积函数先对 $x$ 积分不好积，故先对 $y$ 积分：

$$\iint_D\mathrm{e}^{x^2}\,\mathrm{d}x\mathrm{d}y=\int_0^1\mathrm{d}x\int_0^x\mathrm{e}^{x^2}\,\mathrm{d}y=\int_0^1x\mathrm{e}^{x^2}\,\mathrm{d}x=\frac{\mathrm{e}-1}{2}.$$

**例 8.5.5** @72

设 $b,a>0$，$\alpha\in\mathbb{R}$，计算 $\int_0^1\frac{x^b-x^a}{\ln x}\cos(\alpha\ln x)\,\mathrm{d}x$。方法：用 $\frac{x^b-x^a}{\ln x}=\int_a^bx^y\,\mathrm{d}y$ 把一维积分化为累次积分，交换次序并以 $\operatorname{Re}\int_0^1x^{y+\alpha\mathrm{i}}\,\mathrm{d}x$ 求和，得

$$\int_0^1\frac{x^b-x^a}{\ln x}\cos(\alpha\ln x)\,\mathrm{d}x=\frac{1}{2}\ln\frac{(b+1)^2+\alpha^2}{(a+1)^2+\alpha^2}.$$

**例 8.5.6** @72

计算 $\int_0^1\frac{\ln(1+x)}{1+x^2}\,\mathrm{d}x$。方法：用 $\ln(1+x)=\int_0^1\frac{x}{1+xy}\,\mathrm{d}y$（而非 $\int_0^x\frac{\mathrm{d}y}{1+y}$）化为累次积分，交换次序并作部分分式分解，得

$$\int_0^1\frac{\ln(1+x)}{1+x^2}\,\mathrm{d}x=\frac{\pi\ln2}{8}.$$

**注 (Young 不等式的面积解释)** @72

对偶数 $p,q$ 及正数 $a,b$，$\frac{1}{p}a^p=\int_0^ax^{p-1}\,\mathrm{d}x$ 是 $y=\varphi(x)=x^{p-1}$ 与 $y=0$、$x=a$ 所围面积，$\frac{1}{q}b^q=\int_0^by^{q-1}\,\mathrm{d}y$ 是 $x=\psi(y)=y^{q-1}$ 与 $x=0$、$y=b$ 所围面积，且 $\psi=\varphi^{-1}$，故几何上 $ab\leqslant\frac{1}{p}a^p+\frac{1}{q}b^q$，等号当且仅当 $b=a^{p-1}$，即 $a=b^{q-1}$。

#### 推广的 Young 不等式 @72

**定理 8.5.2 (Young 不等式)** @73

设 $\varphi$ 是 $[0,+\infty)$ 上严格单增的连续函数，$\varphi(0)=0$，$\varphi(+\infty)=+\infty$，$\psi$ 是 $\varphi$ 的反函数。令

$$\Phi(x)=\int_0^x\varphi(t)\,\mathrm{d}t,\qquad \Psi(y)=\int_0^y\psi(t)\,\mathrm{d}t,\qquad x,y\geqslant0, \tag{8.5.10}$$

则对任何 $a,b\geqslant0$ 成立

$$ab\leqslant\Phi(a)+\Psi(b), \tag{8.5.11}$$

且等号当且仅当 $b=\varphi(a)$，即 $a=\psi(b)$ 时取到。

#### 双积分型的 Minkowski 不等式 @73

**定理 8.5.3 (双积分型 Minkowski 不等式)** @74

设 $f:\mathbb{R}^n\times\mathbb{R}^m\to\mathbb{R}^k$ 可测。若 $p\geqslant1$ 且

$$\int_{\mathbb{R}^m}\left(\int_{\mathbb{R}^n}|f(x,y)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}\mathrm{d}y<+\infty,$$

则

$$\left(\int_{\mathbb{R}^n}\left|\int_{\mathbb{R}^m}f(x,y)\,\mathrm{d}y\right|^p\mathrm{d}x\right)^{\frac{1}{p}}\leqslant\int_{\mathbb{R}^m}\left(\int_{\mathbb{R}^n}|f(x,y)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}\mathrm{d}y. \tag{8.5.13}$$

#### 习题（p75–76）

**习题 A-1** @75

计算重积分 $\iiint_\Omega\dfrac{\mathrm dx\,\mathrm dy\,\mathrm dz}{(1+x+y+z)^3}$，其中 $\Omega$ 为由平面 $x=0$，$y=0$，$z=0$ 和 $x+y+z=1$ 所围成的有界区域。

**习题 A-2** @75

计算重积分 $\iiint_\Omega z^2\,\mathrm dx\,\mathrm dy\,\mathrm dz$，其中 $\Omega$ 为 $x^2+y^2+z^2\le1$ 与 $x^2+y^2+z^2\le2z$ 相交部分。

**习题 A-3** @75

设 $R>0$，计算牟合方盖 $\{(x,y,z)\mid x^2+y^2\le R^2,\ y^2+z^2\le R^2\}$ 的体积。

**习题 A-4** @75

当 $\varphi$ 连续可导时，利用求导得到单调性来证明定理 8.5.2。

**习题 A-5** @75

设 $f,g$ 在 $[0,1]$ 上单调。若 $f,g$ 均单增或均单减，证明：

$$ \int_0^1f(x)g(x)\,\mathrm dx\ge\int_0^1f(x)\,\mathrm dx\int_0^1g(x)\,\mathrm dx. $$

若 $f,g$ 之一单增，另一个单减，则上述不等式的不等号反向。

**习题 A-6** @75

求证：

$$ \int_0^1\sqrt[3]{\frac{\ln(1+x)}{x}}\,\mathrm dx\int_0^1\sqrt[3]{\frac{\ln^2(1+x)}{x^2}}\,\mathrm dx<\frac{\pi^2}{12}. $$

**习题 A-7** @75

令 $\Sigma$ 为平面直角坐标系中以点 $A(1,0)$，$B(0,1)$，$C(-1,0)$，$D(0,-1)$ 为顶点的正方形区域。证明：

$$ \left(\iint_\Sigma\mathrm e^{|x|+|y|}\,\mathrm dx\,\mathrm dy\right)^{1/2}<2\int_0^{\sqrt2/2}\mathrm e^x\,\mathrm dx. $$

**习题 A-8** @75

设函数 $f\in C[a,b]$，且 $0<m\le f(x)\le M\ (\forall x\in[a,b])$。证明：

$$ (b-a)^2\le\int_a^bf(x)\,\mathrm dx\cdot\int_a^b\frac{1}{f(x)}\,\mathrm dx\le\frac{(m+M)^2}{4mM}(b-a)^2. $$

**习题 A-9** @76

对以下的闭区域 $W$，计算 $E=\{(y,z)\mid\exists x\in\mathbb R,\ \text{s.t. }(x,y,z)\in W\}$，以及 $F_{y,z}=\{x\mid(x,y,z)\in W\}\ (\forall(y,z)\in E)$，进而化 $\iiint_Wf(x,y,z)\,\mathrm dx\,\mathrm dy\,\mathrm dz$ 为先对 $x$ 积分再对 $(y,z)$ 积分的累次积分：

(1) $W=\{(x,y,z)\mid x,y\ge0,\ x+y\le1,\ 0\le z\le xy\}$；

(2) $W=\{(x,y,z)\mid x,y\ge0,\ 0\le z\le x+y\le1\}$。

**习题 B-1** @76

设 $f\in C(\mathbb R)$ 是双射，有不动点，又满足 $f(2x-f(x))=x\ (\forall x\in\mathbb R)$。证明：$f(x)\equiv x$。

**习题 B-2** @76

如果 $\varphi$ 是 $[0,+\infty)$ 上单调增加的非负函数，特别地，$\varphi(0)$ 不一定为零，$\varphi$ 不一定严格单调，且 $\varphi(+\infty)$ 不一定为 $+\infty$。尝试建立相应的 Young 不等式。

**习题 B-3** @76

设 $f\in C^1[0,h]$，$f(0)=f(h)=0$，证明：$\int_0^h|f(x)f'(x)|\,\mathrm dx\le\dfrac h4\int_0^h|f'(x)|^2\,\mathrm dx$，且系数 $\dfrac h4$ 不可改进。

**习题 B-4** @76

设 $F$ 在 $[0,1]\times[0,1]$ 上有连续的四阶偏导数，满足 $\left|\dfrac{\partial^4F(x,y)}{\partial x^2\partial y^2}\right|\le M$，$F(x,0)=F(x,1)=0=F(0,y)=F(1,y)=0\ (\forall x,y\in[0,1])$。证明：

$$ \left|\iint_{[0,1]\times[0,1]}F(x,y)\,\mathrm dx\,\mathrm dy\right|\le\frac{M}{144}. $$

### 8.6 重积分变量代换（p77–89）

**定理 8.6.1 (重积分的变量代换)** @77

设可逆映射 $\boldsymbol{u}\mapsto\boldsymbol{\varphi}(\boldsymbol{u})$ 把 $\mathbb{R}^n$ 中的区域 $\Omega_0$ 映成 $\mathbb{R}^n$ 中的区域 $D_0$，$\boldsymbol{\varphi}$ 及其逆映射 $\boldsymbol{x}\mapsto\boldsymbol{\psi}(\boldsymbol{x})$ 均连续可微。若 $f$ 在 $D_0$ 上可积，则 $(f\circ\boldsymbol{\varphi})|\det(\boldsymbol{\varphi}_{\boldsymbol{u}})|$ 在 $\Omega_0$ 上可积，且对任何可测集 $D\subseteq D_0$ 及相应的 $\Omega=\boldsymbol{\varphi}^{-1}(D)$ 有

$$ \int_D f(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}=\int_\Omega f(\boldsymbol{\varphi}(\boldsymbol{u}))\left|\det(\boldsymbol{\varphi}_{\boldsymbol{u}}(\boldsymbol{u}))\right|\mathrm{d}\boldsymbol{u}. \tag{8.6.1} $$

证明思路是局部线性化：先对线性变换建立结论，再推广到非线性变换。

**注 (Jacobi 矩阵与 Jacobi 行列式)** @79

定理中的 $\boldsymbol{\varphi}_{\boldsymbol{u}}$ 与 $\boldsymbol{\psi}_{\boldsymbol{x}}$ 称为 Jacobi（雅可比）矩阵，$\det(\boldsymbol{\varphi}_{\boldsymbol{u}})$ 与 $\det(\boldsymbol{\psi}_{\boldsymbol{x}})$ 称为 Jacobi 行列式。

**定理 8.6.2 ($\boldsymbol{\varphi}_{\boldsymbol{u}}$ 退化时的变量代换)** @79

设 $\Omega_0\subseteq\mathbb{R}^n$ 为区域，单射 $\boldsymbol{\varphi}:\Omega_0\to\mathbb{R}^n$ 连续可微；$\Omega$ 为 $\Omega_0$ 的可测子集，$D=\boldsymbol{\varphi}(\Omega)$，$f\in L^1(D)$。则 $(f\circ\boldsymbol{\varphi})|\det(\boldsymbol{\varphi}_{\boldsymbol{u}})|$ 在 $\Omega$ 上可积，且

$$ \int_D f(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}=\int_\Omega f(\boldsymbol{\varphi}(\boldsymbol{u}))\left|\det(\boldsymbol{\varphi}_{\boldsymbol{u}}(\boldsymbol{u}))\right|\mathrm{d}\boldsymbol{u}. $$

即 (8.6.1) 在 Jacobi 行列式出现退化时仍然成立，只要求 $\boldsymbol{\varphi}$ 单射。

**注 8.6.1 (允许例外集上非双射)** @79

实际计算中常见 $\boldsymbol{\varphi}|_S$ 不是双射，但 $\boldsymbol{\varphi}_{\boldsymbol{u}}$ 在 $\Omega\setminus S$ 上非奇异，且 $S$ 与 $\boldsymbol{\varphi}(S)$ 分别是 $\Omega$ 与 $D$ 中的闭零测度集。此时在其余条件不变的情况下

$$ \int_{D\setminus\boldsymbol{\varphi}(S)}f(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}=\int_{\Omega\setminus S}f(\boldsymbol{\varphi}(\boldsymbol{u}))\left|\det(\boldsymbol{\varphi}_{\boldsymbol{u}}(\boldsymbol{u}))\right|\mathrm{d}\boldsymbol{u}, $$

进而 (8.6.1) 依然成立。

#### 常用的变量代换 @80

**定义 (极坐标变换)** @80

$\mathbb{R}^2$ 中的变换

$$ \begin{cases} x=r\cos\theta,\\ y=r\sin\theta, \end{cases}\qquad r\geqslant 0,\ \theta\in[0,2\pi) \tag{8.6.7} $$

称为极坐标变换（图 8.15）。其 Jacobi 行列式为

$$ \left|\det\frac{\partial(x,y)}{\partial(r,\theta)}\right|=\left|\det\begin{pmatrix}\cos\theta & -r\sin\theta\\ \sin\theta & r\cos\theta\end{pmatrix}\right|=r, $$

仅在 $r=0$ 处为零。设 $G$ 为 $D$ 在 (8.6.7) 下的原像，则

$$ \iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\iint_G f(r\cos\theta,r\sin\theta)\,r\,\mathrm{d}r\mathrm{d}\theta. \tag{8.6.8} $$

$r$ 是 $(x,y)$ 到原点的距离，$\theta$ 是 $x$ 轴正向逆时针转到向量 $(x,y)$ 的转角；$\theta$ 的范围可换成任一长为 $2\pi$ 的区间。

**注 (圆面积与球体积的推导)** @81

圆面积与球体积可基于两条事实"推导"：边长为 $a$ 的正方形面积为 $a^2$（正方体体积为 $a^3$）；面积、体积具有平移不变性、可加性与单调性。据此可把圆面积、球体积化为本节定义的积分，而圆周长、球面积做不到这种推导。

**例 8.6.1 (扇形面积)** @81

计算单位圆中扇形 $D=\{(r\cos\theta,r\sin\theta)\mid 0\leqslant r\leqslant 1,\ 0\leqslant\theta\leqslant\alpha\}$ 的面积，其中 $\alpha\in(0,2\pi)$。作极坐标变换，$G$ 由 $0\leqslant r\leqslant 1$、$0\leqslant\theta\leqslant\alpha$ 确定，故

$$ |D|=\iint_D\mathrm{d}x\mathrm{d}y=\iint_G r\,\mathrm{d}r\mathrm{d}\theta=\int_0^\alpha\mathrm{d}\theta\int_0^1 r\,\mathrm{d}r=\frac{\alpha}{2}; $$

特别地 $\alpha=2\pi$ 时得单位圆面积 $\pi$。

**例 8.6.2 (圆域上的积分)** @81

计算 $\displaystyle\iint_D\sqrt{x^2+y^2}\,\mathrm{d}x\mathrm{d}y$，其中 $D=\{(x,y)\in\mathbb{R}^2\mid x^2+y^2\leqslant 2x\}$。作极坐标变换

$$ \begin{cases} x=r\cos\theta,\\ y=r\sin\theta, \end{cases}\qquad r\geqslant 0,\ \theta\in[-\pi,\pi], \tag{8.6.9} $$

由 $r^2\leqslant 2r\cos\theta$ 及 $r\geqslant 0$ 定出 $G$：$-\frac{\pi}{2}\leqslant\theta\leqslant\frac{\pi}{2}$，$0\leqslant r\leqslant 2\cos\theta$，得

$$ \iint_D\sqrt{x^2+y^2}\,\mathrm{d}x\mathrm{d}y=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\mathrm{d}\theta\int_0^{2\cos\theta}r^2\,\mathrm{d}r=\frac{32}{9}. $$

先对 $\theta$ 积分同样得 $\frac{32}{9}$。确定 $G$ 时须注意原区域不等式并非对全部 $\theta$ 有意义。

**定义 (广义极坐标变换)** @82

给定 $a,b>0$，变换

$$ \begin{cases} x=ar\cos\theta,\\ y=br\sin\theta, \end{cases}\qquad r\geqslant 0,\ \theta\in[0,2\pi) \tag{8.6.10} $$

称为广义极坐标变换，其 Jacobi 行列式为 $abr$。当积分区域的不等式或被积函数含 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}$ 时可考虑使用。

**定义 (柱面坐标与广义柱面坐标变换)** @82

给定 $a,b>0$，$\mathbb{R}^3$ 中的变换

$$ \begin{cases} x=ar\cos\theta,\\ y=br\sin\theta,\\ z=z, \end{cases}\qquad r\geqslant 0,\ \theta\in[0,2\pi] \tag{8.6.11} $$

称为广义柱面坐标变换，Jacobi 行列式为 $abr$；$a=b=1$ 时称为柱面坐标变换。

**注 (旋转体的体积)** @83

设实函数 $f$ 在 $[a,b]$ 上连续，曲线 $y=f(x)$ 绕 $x$ 轴旋转所得旋转体为

$$ \Omega=\{(x,y,z)\mid y^2+z^2\leqslant f^2(x),\ a\leqslant x\leqslant b\}. \tag{8.6.12} $$

用累次积分直接得

$$ |\Omega|=\int_a^b\mathrm{d}x\iint_{y^2+z^2\leqslant f^2(x)}\mathrm{d}y\mathrm{d}z=\pi\int_a^b f^2(x)\,\mathrm{d}x. \tag{8.6.13} $$

作以 $x$ 轴为轴的柱面坐标变换

$$ \begin{cases} x=x,\\ y=r\cos\theta,\\ z=r\sin\theta, \end{cases}\qquad r\geqslant 0,\ \theta\in[0,2\pi] \tag{8.6.14} $$

时，新区域为 $0\leqslant r\leqslant|f(x)|$、$0\leqslant\theta\leqslant 2\pi$、$a\leqslant x\leqslant b$，同样得

$$ |\Omega|=\int_0^{2\pi}\mathrm{d}\theta\int_a^b\mathrm{d}x\int_0^{|f(x)|}r\,\mathrm{d}r=\pi\int_a^b f^2(x)\,\mathrm{d}x. \tag{8.6.15} $$

**定义 (球面坐标与广义球面坐标变换)** @83

给定 $a,b,c>0$，$\mathbb{R}^3$ 中的变换

$$ \begin{cases} x=ar\cos\theta\sin\varphi,\\ y=br\sin\theta\sin\varphi,\\ z=cr\cos\varphi, \end{cases}\qquad r\geqslant 0,\ \theta\in[0,2\pi],\ 0\leqslant\varphi\leqslant\pi \tag{8.6.16} $$

称为广义球面坐标变换，Jacobi 行列式为 $abcr^2\sin\varphi$；$a=b=c=1$ 时称为球面坐标变换（图 8.18），此时 $r$ 为向量的长度，$\varphi$ 为它与 $z$ 轴的夹角。

**例 8.6.3 (单位球的体积)** @83

计算单位球的体积。法 I：球面坐标，

$$ \int_0^{2\pi}\mathrm{d}\theta\int_0^\pi\mathrm{d}\varphi\int_0^1 r^2\sin\varphi\,\mathrm{d}r=\frac{4\pi}{3}. \tag{8.6.17} $$

法 II：视为 $y=\sqrt{1-x^2}$（$-1\leqslant x\leqslant 1$）绕 $x$ 轴旋转的旋转体，用 (8.6.15) 得

$$ \pi\int_{-1}^1(1-x^2)\,\mathrm{d}x=\frac{4\pi}{3}. \tag{8.6.18} $$

法 III：把闭球写成 $\{(x,y,z)\mid -\sqrt{1-x^2-y^2}\leqslant z\leqslant\sqrt{1-x^2-y^2},\ x^2+y^2\leqslant 1\}$，用累次积分与极坐标得 $\frac{4\pi}{3}$。三法难度相近，但繁简仍有明显区别。

**定义 (高维球面坐标与广义高维球面坐标变换)** @84

设 $a_k>0\ (1\leqslant k\leqslant n)$，$n\geqslant 4$ 时的广义球面坐标变换为

$$ \begin{cases} x_1=a_1r\sin\varphi_1\cdots\sin\varphi_{n-2}\sin\varphi_{n-1},\\ x_2=a_2r\sin\varphi_1\cdots\sin\varphi_{n-2}\cos\varphi_{n-1},\\ \cdots\cdots\cdots\cdots\\ x_{n-2}=a_{n-2}r\sin\varphi_1\sin\varphi_2\cos\varphi_3,\\ x_{n-1}=a_{n-1}r\sin\varphi_1\cos\varphi_2,\\ x_n=a_nr\cos\varphi_1, \end{cases}\quad r\geqslant 0,\ \varphi_1,\cdots,\varphi_{n-2}\in[0,\pi],\ \varphi_{n-1}\in[0,2\pi]. \tag{8.6.19} $$

当 $a_1=\cdots=a_n=1$ 时，$r$ 为 $\boldsymbol{x}$ 的长度，$\varphi_1$ 为 $\boldsymbol{x}$ 与 $x_n$ 轴的夹角，$\varphi_k$ 为 $\boldsymbol{x}$ 在相应低维超平面上的投影与坐标轴的夹角。

**命题 (高维球面坐标的 Jacobi 行列式)** @86

球面坐标变换的 Jacobi 行列式为

$$ r^{n-1}\sin^{n-2}\varphi_1\sin^{n-3}\varphi_2\cdots\sin\varphi_{n-2}. $$

广义变换 (8.6.19) 是它与伸缩变换

$$ \begin{cases} x_1=a_1y_1,\\ x_2=a_2y_2,\\ \cdots\cdots\cdots\cdots\\ x_n=a_ny_n \end{cases} \tag{8.6.20} $$

的复合，而伸缩变换的 Jacobi 矩阵为 $\operatorname{diag}\{a_1,a_2,\cdots,a_n\}$，故广义变换的 Jacobi 行列式为

$$ a_1a_2\cdots a_nr^{n-1}\sin^{n-2}\varphi_1\sin^{n-3}\varphi_2\cdots\sin\varphi_{n-2}. $$

**推论 ($n$ 维单位球的体积)** @86

$$ V_n=\begin{cases} \dfrac{(2\pi)^{n/2}}{n!!}, & n=2k,\ k\geqslant 0,\\[2mm] \dfrac{2(2\pi)^{(n-1)/2}}{n!!}, & n=2k+1,\ k\geqslant 0. \end{cases} \tag{8.6.21} $$

也可由累次积分得递推公式

$$ V_{n+1}=2V_n\int_0^1(1-x^2)^{\frac{n}{2}}\,\mathrm{d}x=2V_n\int_0^{\frac{\pi}{2}}\sin^{n+1}t\,\mathrm{d}t,\qquad n\geqslant 1, \tag{8.6.22} $$

从而得到 (8.6.21)；而利用 Euler 积分，(8.6.21) 可写为

$$ V_n=\frac{\pi^{\frac{n}{2}}}{\Gamma\left(\frac{n}{2}+1\right)},\qquad n\geqslant 1. \tag{8.6.23} $$

**注 (一元情形回顾)** @86

对 $[a,b]$ 上的可积函数 $f$，若作单调下降的代换 $x=-t$，则

$$ \int_a^b f(x)\,\mathrm{d}x=\int_{-a}^{-b}f(-t)\cdot(-1)\,\mathrm{d}t=\int_{-b}^{-a}f(-t)\,\mathrm{d}t. \tag{8.6.24} $$

按定理 8.6.1 的观点，该变换把 $[a,b]$ 变为 $[-b,-a]$，Jacobi 行列式为 $|-1|=1$，故

$$ \int_a^b f(x)\,\mathrm{d}x=\int_{-b}^{-a}f(-t)\,|-1|\,\mathrm{d}t=\int_{-b}^{-a}f(-t)\,\mathrm{d}t. \tag{8.6.25} $$

结果相同，但建议按 (8.6.25) 思考：代换同时改变积分区域与 Jacobi 因子。

#### 其他变量代换 @87

**例 8.6.4 (四条曲线围成区域的面积)** @87

设 $0<a<b$，$0<\alpha<\beta$，计算由 $y=ax^2$、$y=bx^2$、$xy=\alpha$、$xy=\beta$ 围成的有界区域 $D$ 的面积。$D$ 由 $ax^2<y<bx^2$、$\alpha<xy<\beta$ 确定，作变换 $u=\dfrac{y}{x^2}$，$v=xy$，则 $G$ 为 $a<u<b$、$\alpha<v<\beta$，且

$$ \det\frac{\partial(u,v)}{\partial(x,y)}=\det\begin{pmatrix}-\dfrac{2y}{x^3} & \dfrac{1}{x^2}\\[2mm] y & x\end{pmatrix}=-\frac{3y}{x^2}=-3u, $$

故

$$ |D|=\iint_G\frac{1}{3u}\,\mathrm{d}u\mathrm{d}v=\int_\alpha^\beta\mathrm{d}v\int_a^b\frac{1}{3u}\,\mathrm{d}u=\frac{1}{3}(\beta-\alpha)\ln\frac{b}{a}. $$

**例 8.6.5 (椭球上的积分)** @88

计算

$$ \iiint_{x^2+4y^2+9z^2\leqslant 4x+4y-12z}(x^2+y^2+z^2)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z. $$

配方后依次用平移变换、伸缩变换、对称性，最后用球面坐标，把区域化为 $x^2+y^2+z^2\leqslant 1$，得积分值为 $\dfrac{643\pi}{15}$。

**例 8.6.6 (沿方向的积分)** @88

设 $a,b,c\in\mathbb{R}$，$A=\sqrt{a^2+b^2+c^2}$，$f$ 在 $[-A,A]$ 上可积，则

$$ \iiint_{x^2+y^2+z^2\leqslant 1}f(ax+by+cz)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\pi\int_{-1}^1(1-w^2)f(Aw)\,\mathrm{d}w. \tag{8.6.26} $$

取 $\boldsymbol{\xi}_3=\dfrac{(a,b,c)^{\mathrm{T}}}{A}$ 并补足两两正交的单位向量 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2$，令 $P=(\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3)$ 作正交变换，则 $P^{-1}=P^{\mathrm{T}}$、$ax+by+cz=Aw$，单位球不变；再对 $w$ 用截面面积 $\pi(1-w^2)$ 积分即得 (8.6.26)。

#### 习题（p77–89）

**习题 A-1** @89

计算

$$\iiint_{4x^2+4y^2+z^2\leqslant4x+4y+z}(4x^2+4y^2+z^2)\,dx\,dy\,dz.$$

**习题 A-2** @89

计算由 $(a_1x+b_1y+c_1)^2+(a_2x+b_2y+c_2)^2=1$ 所围成的有界区域 $D$ 的面积（其中 $a_1b_2-a_2b_1\neq0$）。

**习题 A-3** @89

计算积分

$$\int_0^1 dx\int_0^{1-x}e^{\frac{y}{x+y}}\,dy.$$

**习题 A-4** @89

设 $f$ 在点 $0$ 处可导，$f(0)=0$，$\Omega_t=\{(x,y,z)|x^2+y^2+z^2\leqslant2tz\}$。求

$$\lim_{t\to0^+}\frac{1}{t^5}\iiint_{\Omega_t}f(x^2+y^2+z^2)\,dx\,dy\,dz.$$

（原书此处作 $t^5$；$\Omega_t$ 的半径为 $\sqrt{2tz}$，被积函数为 $r^2$ 量级，疑应为 $t^{5/2}$）

**习题 A-5** @89

设 $R>0$，证明：

$$\sqrt{\frac{\pi}{4}}\left(1-e^{-R^2}\right)\leqslant\int_0^R e^{-x^2}\,dx\leqslant\sqrt{\frac{\pi}{4}}\left(1-e^{-\frac{4R^2}{\pi}}\right).$$

**习题 B-1** @89

试求半径为 $R$、密度为常值 $\rho$ 的球体对于质量为 $m$ 的质点 $P$ 的万有引力。

**习题 B-2** @89

设 $\Omega\subseteq\mathbb{R}^n$ 为区域，$\psi:\Omega\to\mathbb{R}^m$ 连续可微。若 $E$ 为 $\Omega$ 的紧子集，证明：存在连续模 $\omega$ 使得

$$\|\psi(y)-\psi(x)-\psi_x(x)(y-x)\|\leqslant\|y-x\|\omega(\|y-x\|),\qquad\forall x,y\in E.$$

### 8.7 函数的光滑逼近（p90–104）

#### 简单函数、连续函数逼近可积函数 @90

**注 (光滑逼近的基本思想)** @90

先对性质较好的 $A$ 类函数证明结论，再转移到 $B$ 类函数，前提是 $B$ 类函数可在特定意义下被 $A$ 类函数逼近。常用两步：可积函数用连续函数逼近，连续函数用光滑函数逼近；两者都提高光滑性，故称光滑逼近。

**定义 (支集与紧支集)** @90

对 $f:\mathbb{R}^n\to\mathbb{C}^m$，称

$$ \operatorname{supp}f=\overline{\{x\in\mathbb{R}^n\mid f(x)\neq0\}} $$

为 $f$ 的支集。若 $\operatorname{supp}f$ 是紧集，则称 $f$ 具有紧支集。下标 $c$ 表示支集紧包含于定义域，如 $C_c^k(\Omega)$ 是 $\Omega$ 中支集紧包含于 $\Omega$ 且直到 $k$ 阶偏导数都连续的实函数全体。

**定理 8.7.1 (简单函数逼近)** @90

设 $1\leqslant p<+\infty$，$f\in L^p(\mathbb{R}^n)$，则对任何 $\varepsilon>0$，存在简单函数

$$ g\equiv\sum_{k=1}^{N}c_k\chi_{E_k}\in L^p(\mathbb{R}^n) $$

使得

$$ \|g-f\|_p\leqslant\varepsilon. \tag{8.7.1} $$

进一步可要求 $E_k\ (1\leqslant k\leqslant N)$ 是紧集。

**定理 8.7.2 ($C_c$ 函数逼近)** @91

设 $1\leqslant p<+\infty$，$f\in L^p(\mathbb{R}^n)$，则对任何 $\varepsilon>0$，存在 $g\in C_c(\mathbb{R}^n)$ 使得

$$ \|g-f\|_p\leqslant\varepsilon. $$

**推论 8.7.3 ($L^p$ 平移的连续性)** @91

设 $1\leqslant p<+\infty$，$f\in L^p(\mathbb{R}^n)$，则

$$ \lim_{u\to0}\int_{\mathbb{R}^n}|f(x+u)-f(x)|^p\,\mathrm{d}x=0. $$

**推论 8.7.4 (球平均在 $L^1$ 中收敛)** @92

设 $f\in L^1(\mathbb{R}^n)$，则

$$ \lim_{\delta\to0^+}\int_{\mathbb{R}^n}\left(\frac{1}{|B_\delta(x)|}\int_{B_\delta(x)}|f(y)-f(x)|\,\mathrm{d}y\right)\mathrm{d}x=0, \tag{8.7.2} $$

特别地，

$$ \lim_{\delta\to0^+}\int_{\mathbb{R}^n}\left|\frac{1}{|B_\delta(x)|}\int_{B_\delta(x)}f(y)\,\mathrm{d}y-f(x)\right|\mathrm{d}x=0. \tag{8.7.3} $$

#### $C^k$ 函数一致逼近连续函数 @92

**定义 8.7.1 (一致收敛、内闭一致收敛)** @92

设 $E\subseteq\mathbb{R}^n$，$f$ 是 $E$ 上的函数。若对任何 $\varepsilon>0$ 存在 $N\geqslant1$，当 $j\geqslant N$ 时对任何 $x\in E$ 成立 $|f_j(x)-f(x)|<\varepsilon$，则称 $\{f_j\}$ 在 $E$ 上一致收敛（一致逼近）于 $f$。若 $\{f_j\}$ 在 $E$ 的任何紧子集上一致收敛于 $f$，则称其在 $E$ 上内闭一致收敛于 $f$（又称局部一致收敛）。

**注 8.7.1 (逐点收敛)** @92

若对每一点 $x\in E$，数列 $\{f_j(x)\}$ 收敛，则称 $\{f_j\}$ 在 $E$ 上逐点收敛。一致收敛强于逐点收敛，一致性体现在定义中的 $N$ 可取到与 $x\in E$ 无关。若 $E$ 是有限集，逐点收敛与一致收敛等价，故一致性只对无限集有实质意义。

**注 8.7.2 (一致收敛的 $\sup$ 刻画)** @93

$\{f_j\}$ 在 $E$ 上一致收敛到 $f$ 当且仅当

$$ \lim_{j\to+\infty}\sup_{x\in E}|f_j(x)-f(x)|=0, \tag{8.7.4} $$

这又等价于 $\varlimsup_{j\to+\infty}\sup_{x\in E}|f_j(x)-f(x)|=0$。

**定理 8.7.5 ($C^k$ 函数一致逼近连续函数)** @93

设 $\Omega,D$ 均为 $\mathbb{R}^n$ 中的区域，$\Omega\subset\subset D$。若实函数 $f$ 在 $D$ 上一致连续，则对任何 $k\geqslant1$，存在 $\Omega$ 上的 $C^k$ 函数列 $\{f_j\}$，在 $\Omega$ 上一致收敛到 $f$。就结论而言它是 Weierstrass 逼近定理的推论。

**构造 (积分平均磨光)** @93

设 $\delta_0>0$ 使 $\Omega+B_{\delta_0}(0)\subseteq D$，$Q_\delta(x)$ 为以 $x$ 为中心、边长 $2\delta$ 的方体。（原书未定义此记号，此处按体积 $(2\delta)^n$ 补出）令

$$ f_\delta(x)=\frac{1}{(2\delta)^n}\int_{Q_\delta(x)}f(y)\,\mathrm{d}y,\qquad \forall x\in\Omega, $$

则 $f_\delta\in C^1(\Omega)$。对 $f_\delta$ 再作边长为 $\delta/2$ 的同样平均得 $f_{\delta,1}$，如此归纳 $k$ 次得 $f_{\delta,k}\in C^k(\Omega)$，且 $\delta\to0^+$ 时 $f_{\delta,k}$ 在 $\Omega$ 上一致收敛到 $f$。

#### 卷积 @94

**定义 (卷积)** @94

对 $\mathbb{R}^n$ 上的（复值）函数 $f,g$，形式地定义其卷积

$$ f*g(x)=\int_{\mathbb{R}^n}f(x-y)g(y)\,\mathrm{d}y. \tag{8.7.5} $$

当 $p,q$ 为对偶数，$f\in L^p(\mathbb{R}^n)$，$g\in L^q(\mathbb{R}^n)$ 时，由 Hölder 不等式 $f*g(x)$ 对任何 $x$ 有定义；若 $f\in C_c^\infty(\mathbb{R}^n)$，$g\in L^1_{\mathrm{loc}}(\mathbb{R}^n)$，则 $f*g$ 也处处有定义。

**定理 8.7.6 (卷积的基本性质)** @94

设 $p,q$ 为对偶数，$f\in L^p(\mathbb{R}^n)$，$g\in L^q(\mathbb{R}^n)$，则

(i)（可交换性）$f*g=g*f$；

(ii)（连续性）$f*g$ 在 $\mathbb{R}^n$ 中一致连续；

(iii)（导数）若 $g\in C^1(\mathbb{R}^n)$ 且 $\nabla g\in L^q(\mathbb{R}^n;\mathbb{C}^n)$，则 $f*g\in C^1(\mathbb{R}^n)$，且

$$ \frac{\partial}{\partial x_k}(f*g)(x)=\left(f*\frac{\partial g}{\partial x_k}\right)(x),\qquad x\in\mathbb{R}^n. \tag{8.7.6} $$

**定理 8.7.7 (Young 不等式)** @96

设 $q,p,r\in[1,+\infty]$ 满足

$$ \frac{1}{q}=\frac{1}{p}+\frac{1}{r}-1, \tag{8.7.7} $$

$f\in L^p(\mathbb{R}^n)$，$g\in L^r(\mathbb{R}^n)$，则 $f*g$ 几乎处处有定义，且

$$ \|f*g\|_q\leqslant\|f\|_p\|g\|_r. \tag{8.7.8} $$

**定理 8.7.8 (卷积的结合律)** @97

设 $p,q,r\geqslant1$ 满足 $\frac{1}{p}+\frac{1}{q}+\frac{1}{r}\geqslant2$，$f\in L^p(\mathbb{R}^n)$，$g\in L^q(\mathbb{R}^n)$，$h\in L^r(\mathbb{R}^n)$，则

$$ (f*g)*h=f*(g*h) $$

几乎处处成立。

#### 磨光算子 @97

**构造 (标准磨光核)** @97

令

$$ h(t)=\begin{cases}\mathrm{e}^{-\frac{1}{t}}, & t>0,\\ 0, & t\leqslant0,\end{cases} $$

则 $h\in C^\infty(\mathbb{R})$。再令

$$ \psi(x)=h(|x|^2)h(1-|x|^2),\qquad x\in\mathbb{R}^n, \tag{8.7.14} $$

则 $\psi\in C_c^\infty(\mathbb{R}^n)$，非负且不恒为零，$\operatorname{supp}\psi=\overline{B_1(0)}$。（原书未写支集，此处按定义取闭包）

**例 8.7.1 (截断函数)** @98

任取 $\delta>0$，存在 $\eta\in C_c^\infty(\mathbb{R}^n)$，使 $|x|\leqslant1$ 时 $\eta(x)=1$，$1<|x|<1+2\delta$ 时 $\eta(x)\in(0,1)$，$|x|\geqslant1+2\delta$ 时 $\eta(x)=0$。取 $\psi$ 如 (8.7.14)，$c=\int_{\mathbb{R}^n}\psi(x)\,\mathrm{d}x$，令

$$ \eta(x)=(\chi_{B_{1+\delta}(0)}*\psi_\delta)(x)=\frac{1}{c\delta^n}\int_{B_{1+\delta}(0)}\psi\left(\frac{x-u}{\delta}\right)\mathrm{d}u,\qquad \forall x\in\mathbb{R}^n, $$

其中 $\psi_\delta(x)=\frac{1}{c\delta^n}\psi\left(\frac{x}{\delta}\right)$。

**构造 (磨光算子)** @98

取 $\varphi\in C_c^\infty(\mathbb{R}^n)$ 满足

$$ \int_{\mathbb{R}^n}\varphi(x)\,\mathrm{d}x=1, \tag{8.7.15} $$

对 $\varepsilon>0$ 令

$$ \varphi_\varepsilon(x)=\frac{1}{\varepsilon^n}\varphi\left(\frac{x}{\varepsilon}\right),\qquad \forall x\in\mathbb{R}^n, \tag{8.7.16} $$

则 $\int_{\mathbb{R}^n}\varphi_\varepsilon(x)\,\mathrm{d}x=1$，$f_\varepsilon=f*\varphi_\varepsilon\in C^\infty(\mathbb{R}^n)$。称由

$$ T_\varepsilon f(x)=\int_{\mathbb{R}^n}f(x-y)\varphi_\varepsilon(y)\,\mathrm{d}y,\qquad \forall x\in\mathbb{R}^n \tag{8.7.17} $$

定义的算子 $T_\varepsilon$ 为磨光算子。

**定理 8.7.9 (磨光的收敛性)** @98

设 $f$ 为 $\mathbb{R}^n$ 上的函数，$\varphi\in C_c^\infty(\mathbb{R}^n)$ 满足 (8.7.15)，记 $f_\varepsilon=f*\varphi_\varepsilon$。

(i) 若 $f\in C(\mathbb{R}^n)$，则 $f_\varepsilon\in C^\infty(\mathbb{R}^n)$，且 $\varepsilon\to0^+$ 时 $f_\varepsilon$ 在 $\mathbb{R}^n$ 上内闭一致收敛于 $f$；若 $f$ 还在 $\mathbb{R}^n$ 上一致连续，则一致收敛。

(ii) 若 $1\leqslant p<+\infty$，$f\in L^p(\mathbb{R}^n)$，则 $f_\varepsilon\in L^p(\mathbb{R}^n)$ 且

$$ \lim_{\varepsilon\to0^+}\|f_\varepsilon-f\|_p=0, \tag{8.7.18} $$

特别地，对 $p$ 的对偶数 $q$ 及任何 $g\in L^q(\mathbb{R}^n)$，

$$ \lim_{\varepsilon\to0^+}\int_{\mathbb{R}^n}(f_\varepsilon(x)-f(x))g(x)\,\mathrm{d}x=0. \tag{8.7.19} $$

(iii) 若 $f\in L^\infty(\mathbb{R}^n)$，则 $f_\varepsilon\in L^\infty(\mathbb{R}^n)$，且对任何 $R>0$ 及 $1\leqslant q<+\infty$，

$$ \lim_{\varepsilon\to0^+}\|f_\varepsilon-f\|_{L^q(B_R(0))}=0. \tag{8.7.20} $$

进一步，对任何 $g\in L^1(\mathbb{R}^n)$，(8.7.19) 成立。

#### Weierstrass 逼近定理 @100

**注 (周期卷积)** @100

若 $T>0$，$f,g$ 是 $\mathbb{R}$ 上以 $T$ 为周期的函数，则可类似定义周期函数的卷积

$$ (f*g)(x)=\int_0^T f(x-t)g(t)\,\mathrm{d}t,\qquad \forall x\in\mathbb{R}, \tag{8.7.24} $$

并建立与 (8.7.5) 类似的性质。

**定理 8.7.10 (Weierstrass 第二逼近定理)** @100

$\mathbb{R}$ 上周期为 $2\pi$ 的连续函数可以用周期为 $2\pi$ 的三角多项式一致逼近。

**定理 8.7.11 (Weierstrass 第一逼近定理)** @101

有界闭区间上的连续函数可用多项式一致逼近。它与定理 8.7.10 等价。

**定理 8.7.12 (多元 Weierstrass 逼近)** @101

$\mathbb{R}^n$ 中有界凸闭集上的连续函数可用多项式一致逼近。

#### 闭集上连续函数的延拓 @102

**定理 8.7.13 (闭集上连续函数的延拓)** @102

设 $E\subseteq\mathbb{R}^n$ 为闭集，$f\in C(E)$，则存在 $\mathbb{R}^n$ 上的连续函数 $g$，使得 $g|_E=f$。当 $E$ 为紧集时，证明中的显式延拓为

$$ g(x)=\sup_{y\in E}\left(f(y)-\omega(|y-x|)\right),\qquad \forall x\in\mathbb{R}^n, \tag{8.7.29} $$

其中 $\omega$ 在 $[0,+\infty)$ 上非负连续单增，$\omega(0)=0$，$\omega(s+r)\leqslant\omega(s)+\omega(r)$，且 $|f(x)-f(y)|\leqslant\omega(|x-y|)$（$\forall x,y\in E$）。

**定理 8.7.14 (紧集上多项式逼近)** @103

$\mathbb{R}^n$ 中紧集上的连续函数可用多项式一致逼近。这是定理 8.7.12 与定理 8.7.13 结合的结果。

#### 习题（p90–104）

**习题 A-1** @103

证明函数

$$\varphi(x)=\begin{cases}e^{-\frac{1}{x}},&x>0,\\0,&x\leqslant0\end{cases}$$

任意次可导。

**习题 A-2** @103

设 $b>a$，$n>\dfrac{4}{b-a}$。证明：存在 $g_n\in C_c^\infty((a,b);[0,1])$ 满足

$$\operatorname{supp}g_n=\left[a+\frac{1}{n},b-\frac{1}{n}\right],\qquad g_n\big|_{\left[a+\frac{2}{n},b-\frac{2}{n}\right]}\equiv1,$$

以及 $|g'|\leqslant nM$，其中 $M$ 是与 $n$ 无关的一个常数。

（原书作 $|g'|$，指 $g_n'$）

**习题 A-3** @103

设 $\alpha>0$，$f\in L_{loc}^1(\mathbb{R})$。定义

$$F(x)=\frac{1}{\alpha}\int_x^{x+\alpha}f(t)\,dt\qquad(\forall x\in\mathbb{R}).$$

证明：

(i) 若 $f$ 是单调函数，则 $F$ 也是单调函数。

(ii) 若 $f$ 是凸函数，则 $F$ 也是凸函数。

(iii) 若 $f$ 有连续的 $n$ 阶导数，且 $f^{(n)}\geqslant0$，则 $F^{(n)}\geqslant0$。

**习题 A-4** @103

设 $f\in L_{loc}^1(\mathbb{R})$，$\varphi\in C_c^\infty(\mathbb{R})$ 非负且不恒为零。定义 $F=f*\varphi$。证明对于这样定义的函数 $F$，也具有第 3 题中所列的性质。

**习题 A-5** @103

若对任何 $x,y\in\mathbb{R}$，$\mathbb{R}$ 上的一元实函数 $f$ 满足 $f(x+y)=f(x)+f(y)$。进一步，$f$ 在一个区间内有界。证明：存在常数 $c$ 使得 $f(x)=cx$（$\forall x\in\mathbb{R}$）。

**习题 B-1** @103

试利用 Weierstrass 第一逼近定理证明 Weierstrass 第二逼近定理。

**习题 B-2** @103

试利用 Weierstrass 第二逼近定理证明 Weierstrass 第一逼近定理。

**习题 B-3** @104

将习题 8.7.A 中第 2 题推广到高维情形：设 $D\subset\mathbb{R}^n$ 为有界区域。对于 $\delta>0$，取区域 $\Omega$ 使得 $D\subset\subset\Omega$，

$$\inf_{x\in D,\,y\in\partial\Omega}|x-y|\geqslant\delta.$$

证明：存在 $\varphi\in C_c^\infty(\Omega)$，满足 $0\leqslant\varphi\leqslant1$，$\varphi|_D\equiv1$ 以及 $|\nabla\varphi|\leqslant\dfrac{M}{\delta}$，其中 $M$ 是与 $\delta$ 无关的一个常数。

**习题 B-4** @104

设 $\mathbb{R}$ 上可测实函数 $f$ 满足 $f(x+y)=f(x)+f(y)$。证明：存在常数 $c$ 使得 $f(x)=cx$（$\forall x\in\mathbb{R}$）。

提示：存在闭集 $E\subset[0,1]$，使得 $|E|>\dfrac{3}{4}$ 且 $f$ 限制在 $E$ 上连续。证明：$\left(-\dfrac{1}{2},\dfrac{1}{2}\right)\subset E-E$。

**习题 B-5** @104

设 $\mathbb{R}$ 上可测实函数 $f$ 中点凸。证明：$f$ 是凸函数。

**习题 B-6** @104

在 Weierstrass 逼近定理的证明中，一个重要思想是利用 Bernstein（伯恩斯坦）多项式。设 $f$ 是 $[0,1]$ 上的函数，其 Bernstein 多项式定义为

$$B_n(f;x)=\sum_{k=0}^{n}C_n^kf\left(\frac{k}{n}\right)x^k(1-x)^{n-k},\qquad x\in[0,1].$$

试证明：

(i) 对任何 $x\in[0,1]$，有

$$\sum_{k=0}^{n}C_n^k(k-nx)^2x^k(1-x)^{n-k}=nx(1-x).$$

(ii) 设 $f\in C[0,1]$，证明：$\{B_n(f;x)\}$ 在 $[0,1]$ 上一致收敛到 $f(x)$。

**习题 B-7** @104

设 $T:C[a,b]\to C[a,b]$ 是线性算子，若对任何非负的 $f\in C[a,b]$，都有 $Tf$ 非负，则称 $T$ 是正线性算子。试证明如下的 Korovkin（科罗夫金）定理：设 $\{T_n\}$ 是 $C[a,b]\to C[a,b]$ 的一列正线性算子，若对于 $f(x)=1,x,x^2$，$\{T_nf\}$ 均在 $[a,b]$ 上一致收敛于 $f$，则对任何 $f\in C[a,b]$，$\{T_nf\}$ 在 $[a,b]$ 上一致收敛于 $f$。

**习题 B-8** @104

验证第 5 题给出的 $B_n$ 是 $C[0,1]$ 到 $C[0,1]$ 的正线性算子，且对于 $f(x)=1,x,x^2$，$\{T_nf\}$ 均在 $[0,1]$ 上一致收敛于 $f$。

（原书作「第 5 题」「$\{T_nf\}$」，$B_n$ 实见于第 6 题，疑为笔误）

### 8.8 光滑逼近的应用（p105–117）

#### 分部积分公式的推广 @105

**命题 8.8.1 (分部积分公式的推广)** @105

设实函数 $f,g\in L^1[a,b]$，$F,G$ 满足

$$F(x)=F(a)+\int_a^x f(t)\,\mathrm{d}t,\qquad G(x)=G(a)+\int_a^x g(t)\,\mathrm{d}t,$$

则成立分部积分公式

$$\int_a^b F(x)g(x)\,\mathrm{d}x=F(x)G(x)\Big|_a^b-\int_a^b f(x)G(x)\,\mathrm{d}x. \tag{8.8.1}$$

与经典情形相比，只要求 $f,g$ 可积，不要求 $F,G$ 的可微性。

#### 带积分型余项 Taylor 公式的推广 @106

**命题 8.8.2 (带积分型余项 Taylor 公式的推广)** @106

设 $n\geqslant0$，若存在 $u\in L^1[a,b]$ 使 $f$ 在 $[a,b]$ 上的 $n$ 阶导数满足

$$f^{(n)}(x)=f^{(n)}(a)+\int_a^x u(t)\,\mathrm{d}t,\qquad x\in[a,b],$$

则对任何 $x_0,x\in[a,b]$ 成立

$$f(x)=\sum_{j=0}^{n}\frac{f^{(j)}(x_0)}{j!}(x-x_0)^j+\int_{x_0}^{x}\frac{(x-t)^n}{n!}u(t)\,\mathrm{d}t. \tag{8.8.3}$$

特别地，当 $f$ 在 $[a,b]$ 上有 $n+1$ 阶导数且 $f^{(n+1)}$ 可积时，

$$f(x)=\sum_{j=0}^{n}\frac{f^{(j)}(x_0)}{j!}(x-x_0)^j+\int_{x_0}^{x}\frac{(x-t)^n}{n!}f^{(n+1)}(t)\,\mathrm{d}t. \tag{8.8.4}$$

**注 8.8.1 (用累次积分证明)** @107

命题 8.8.2 可由 Fubini 定理证明：把余项写成累次积分并交换次序即得，可见累次积分换序与分部积分常收异曲同工之效。对命题 8.8.1 同理，不妨设 $F(a)=G(a)=0$，则

$$\int_a^b F(x)g(x)\,\mathrm{d}x+\int_a^b f(x)G(x)\,\mathrm{d}x=\int_a^b\mathrm{d}x\int_a^b f(x)g(t)\,\mathrm{d}t=F(b)G(b).$$

#### 积分第二中值定理 @108

**定理 8.8.3 (积分第二中值定理)** @108

设 $f\in L^1[a,b]$，$g$ 在 $[a,b]$ 上单调，则存在 $\xi\in[a,b]$ 使

$$\int_a^b f(x)g(x)\,\mathrm{d}x=g(a)\int_a^\xi f(x)\,\mathrm{d}x+g(b)\int_\xi^b f(x)\,\mathrm{d}x. \tag{8.8.6}$$

特别地，若 $g$ 非负且单调减少，则存在 $\xi\in[a,b]$ 使

$$\int_a^b f(x)g(x)\,\mathrm{d}x=g(a)\int_a^\xi f(x)\,\mathrm{d}x; \tag{8.8.7}$$

若 $g$ 非负且单调增加，则存在 $\xi\in[a,b]$ 使

$$\int_a^b f(x)g(x)\,\mathrm{d}x=g(b)\int_\xi^b f(x)\,\mathrm{d}x. \tag{8.8.8}$$

该定理在反常积分收敛性的判别中起重要作用。

#### 推广的 Riemann–Lebesgue 引理 @109

**定理 8.8.4 (推广的 Riemann–Lebesgue 引理)** @110

设 $q,r$ 为对偶数（即 $\frac{1}{q}+\frac{1}{r}=1$），函数 $g$ 以 $T>0$ 为周期，$g|_{[0,T]}\in L^r[0,T]$，$f\in L^q[a,b]$，则

$$\lim_{p\to\infty}\int_a^b f(x)g(px)\,\mathrm{d}x=\frac{1}{T}\int_0^T g(x)\,\mathrm{d}x\int_a^b f(x)\,\mathrm{d}x. \tag{8.8.9}$$

**注 (Riemann–Lebesgue 引理与 Riemann 引理)** @111

(8.8.9) 中 $g$ 取正弦或余弦函数时的结果称为 Riemann–Lebesgue 引理；进一步，当 $f$ Riemann 可积或在基于 Riemann 积分的广义积分意义下绝对可积时，称为 Riemann 引理。几何意义：$p\to\infty$ 时 $g(p\,\cdot)$ 在微小区间 $[x,x+\Delta x]$ 上跑过 $|p\Delta x|/T$ 个周期，其作用相当于 $g$ 在一个周期上的平均值。

#### 无理数之均匀分布 @111

**定理 8.8.5 (无理数的均匀分布)** @112

设 $s$ 是无理数，则 $\{ks\}$ 在 $[0,1]$ 上是均匀分布的，即对任何 $0\leqslant a\leqslant b\leqslant1$ 成立

$$\lim_{n\to+\infty}\frac{\#\{k \mid a\leqslant\{ks\}\leqslant b,\ 1\leqslant k\leqslant n\}}{n}=b-a, \tag{8.8.11}$$

其中 $\#E$ 表示集合 $E$ 中元素的个数。

**定理 8.8.6 (Riemann 可积函数的均匀分布)** @112

设 $f$ 在 $[0,1]$ 上 Riemann 可积，$s$ 是无理数，则

$$\lim_{n\to+\infty}\frac{1}{n}\sum_{k=1}^{n}f(\{ks\})=\int_0^1 f(x)\,\mathrm{d}x. \tag{8.8.12}$$

定理 8.8.5 是其特例（取 $f=\chi_{[a,b]}$）。

**注 (Riemann 可积不能换为 Lebesgue 可积)** @113

定理 8.8.6 中 $f$ 的 Riemann 可积性不能替换成 Lebesgue 可积。

#### 其他例题 @113

**例 8.8.1** @113

设 $f\in C[a,b]$，$N\geqslant0$，且对任何 $n\geqslant N$ 成立 $\int_a^b f(x)x^n\,\mathrm{d}x=0$，则 $f\equiv0$。方法：令 $F(x)=x^Nf(x)$，则 $\int_a^b F(x)x^n\,\mathrm{d}x=0\ (\forall n\geqslant0)$；用 Weierstrass 第一逼近定理以多项式逼近 $F$，得 $\int_a^bF^2(x)\,\mathrm{d}x=0$，再由 $F$ 的连续性得 $F\equiv0$。

**例 8.8.2** @113

设 $f\in C[0,\pi]$，且对 $n=1,2,\cdots$ 成立 $\int_0^\pi f(x)\cos nx\,\mathrm{d}x=0$，则 $f$ 在 $[0,\pi]$ 上恒等于常数。方法：在 $[-\pi,0]$ 上偶延拓，减去平均值 $F(x)=f(x)-\frac{1}{2\pi}\int_{-\pi}^{\pi}f(t)\,\mathrm{d}t$，用 Weierstrass 第二逼近定理以三角多项式一致逼近 $F$，得 $\int_{-\pi}^{\pi}F^2(x)\,\mathrm{d}x=0$。

**例 8.8.3** @114

设 $f\in L^1[a,b]$，$\int_a^b f(t)\,\mathrm{d}t=0$，且 $\int_a^x f(t)\,\mathrm{d}t\geqslant0\ (\forall x\in[a,b])$，又设 $g$ 在 $[a,b]$ 上单调增加，则 $\int_a^b f(x)g(x)\,\mathrm{d}x\leqslant0$。方法一：对连续可导的 $g$ 用分部积分；方法二：直接用积分第二中值定理，得

$$\int_a^b f(x)g(x)\,\mathrm{d}x=(g(a)-g(b))\int_a^\xi f(x)\,\mathrm{d}x\leqslant0.$$

**例 8.8.4** @115

设 $f$ 是 $[0,1]$ 上的非负凹函数，则

$$\int_0^1 f^2(x)\,\mathrm{d}x\leqslant\frac{4}{3}\left(\int_0^1 f(x)\,\mathrm{d}x\right)^2.$$

方法：先设 $f\in C^2[0,1]$、$f(0)=f(1)=0$，借 Taylor 公式把 $f$ 表为 Green 函数 $G(x,t)$ 与 $f''$ 的积分，用 Minkowski 不等式；一般情形用光滑凹函数逼近。

#### 习题（p105–117）

**习题 A-1** @116

计算极限

$$\lim_{n\to+\infty}\int_0^1\frac{x^2|\sin nx|}{1+x^2}\,dx.$$

**习题 A-2** @116

设 $[0,+\infty)$ 上的非负连续函数 $f$ 单调递减，

$$F(x)=\int_0^x(x-2t)f(t)\,dt\qquad(\forall x\geqslant0).$$

证明 $F$ 是 $[0,+\infty)$ 上的凸函数。

**习题 A-3** @116

设 $g$ 为 $[a,b]$ 上的单调函数，证明存在 $[a,b]$ 上连续可导的单调函数列 $\{g_n\}$ 使得

$$g_n(a)=g(a),\quad g_n(b)=g(b),\quad\max_{x\in[a,b]}|g_n(x)|\leqslant M_g=\sup_{x\in[a,b]}|g(x)|$$

以及

$$\lim_{n\to+\infty}\int_a^b|g_n(x)-g(x)|\,dx=0.$$

**习题 A-4** @116

将定理 8.8.4 推广到高维情形。设 $p,q$ 为对偶数，$E\subset\mathbb{R}^n$ 为有界可测集，$f\in L^p(E)$。$Q$ 为矩形 $[0,a_1]\times[0,a_2]\times\cdots\times[0,a_n]$，函数 $g$ 以 $Q$ 为周期，即对任何 $x\in\mathbb{R}^n$ 以及 $1\leqslant k\leqslant n$ 成立 $g(x+a_ke_k)=g(x)$。证明：若 $g|_Q\in L^q(Q)$，则

$$\lim_{p\to\infty}\int_E f(x)g(px)\,dx=\frac{1}{|Q|}\int_Q g(x)\,dx\int_E f(x)\,dx.$$

（原书此处极限变量与指数同记作 $p$）

**习题 A-5** @116

设 $f\in C(a,b)$，证明：

(i) 若对任何 $a<x_1<x_2<b$，成立

$$f\left(\frac{x_1+x_2}{2}\right)\leqslant\frac{1}{x_2-x_1}\int_{x_1}^{x_2}f(x)\,dx,$$

则 $f$ 为凸函数；

(ii) 若对任何 $a<x_1<x_2<b$，成立

$$\frac{1}{x_2-x_1}\int_{x_1}^{x_2}f(x)\,dx\leqslant\frac{f(x_1)+f(x_2)}{2},$$

则 $f$ 为凸函数。

**习题 A-6** @116

设 $f\in C[0,1]$，且对任何 $n\geqslant0$，成立

$$\int_0^1 f(x)x^{2n}\,dx=0.$$

证明 $f\equiv0$。

**习题 A-7** @116

设 $f\in L^1[a,b]$，$N\geqslant0$，且对任何 $n\geqslant N$，成立

$$\int_a^b f(x)x^n\,dx=0.$$

证明：$f$ 在 $[a,b]$ 上几乎处处等于 $0$。

**习题 A-8** @116

设 $f\in L^1[0,\pi]$，且对 $n=1,2,\cdots$ 成立

$$\int_0^\pi f(x)\cos nx\,dx=0.$$

证明：$f$ 在 $[0,\pi]$ 上几乎处处恒等于某个常数。

**习题 A-9** @116

对于 $\varphi\in C_c^\infty(\mathbb{R})$ 及 $k\in\mathbb{N}$，记

$$M_k(\varphi)=\int_{\mathbb{R}}t^k\varphi(t)\,dt.$$

设 $\eta\in C_c^\infty(\mathbb{R})$ 满足 $M_0(\eta)=1$。证明：

(i) $\varphi\in C_c^\infty(\mathbb{R})$ 是某个 $\psi\in C_c^\infty(\mathbb{R})$ 的导函数的充要条件是 $M_0(\varphi)=0$。

(ii) 对任何 $\varphi\in C_c^\infty(\mathbb{R})$，$\varphi-M_0(\varphi)\eta$ 是某个 $\psi\in C_c^\infty(\mathbb{R})$ 的导函数。

(iii) $\varphi\in C_c^\infty(\mathbb{R})$ 是某个 $\psi\in C_c^\infty(\mathbb{R})$ 的二阶导数的充要条件是 $M_0(\varphi)=M_1(\varphi)=0$。

(iv) 对任何 $\varphi\in C_c^\infty(\mathbb{R})$，$\varphi-M_0(\varphi)\eta+(M_1(\varphi)-M_0(\varphi)M_1(\eta))\eta'$ 是某个 $\psi\in C_c^\infty(\mathbb{R})$ 的二阶导数。

**习题 A-10** @117

设 $f\in L_{loc}^1(\mathbb{R})$，$g\in C(\mathbb{R})$，且对任何 $\varphi\in C_c^\infty(\mathbb{R})$，成立

$$\int_{\mathbb{R}}f(x)\varphi''(x)\,dx=\int_{\mathbb{R}}g(x)\varphi(x)\,dx.$$

证明：$f$ 几乎处处等于某个二阶连续可微的函数 $G$，其中 $G''=g$。

**习题 B-1** @117

设 $\lambda_1,\lambda_2,\cdots,\lambda_m\in\mathbb{R}$ 两两不同，$\alpha_1,\alpha_2,\cdots,\alpha_m\in\mathbb{C}$，且

$$\lim_{x\to+\infty}\sum_{k=1}^{m}\alpha_ke^{ix\lambda_k}=0,$$

试用多种方法证明：$\alpha_1=\alpha_2=\cdots=\alpha_m=0$。

**习题 B-2** @117

设 $A\in\mathbb{R}^{n\times n}$，证明：对任何 $x_0\in\mathbb{R}^n$，方程 $x'(t)=Ax(t)$ 满足初值 $x(0)=x_0$ 的解 $x(\cdot;x_0)$ 均满足 $\lim\limits_{t\to+\infty}x(t;x_0)=0$ 的充要条件是 $A$ 的所有特征值具有负实部。

**习题 B-3** @117

对于 $k\geqslant2$，仿习题 8.8.A 第 9 题给出 $\varphi\in C_c^\infty(\mathbb{R})$ 是某个 $\psi\in C_c^\infty(\mathbb{R})$ 的 $k$ 阶导数的充要条件，并计算 $c_0,c_1,\cdots,c_k$ 使得

$$\varphi-\sum_{j=0}^{k}\frac{(-1)^j}{j!}c_j\eta^{(j)}$$

是某个 $\psi\in C_c^\infty(\mathbb{R})$ 的 $k$ 阶导数，其中 $\eta\in C_c^\infty(\mathbb{R})$ 满足 $\int_{\mathbb{R}}\eta(t)\,dt=1$。

**习题 B-4** @117

设 $f,g\in L_{loc}^1(\mathbb{R})$，$k\geqslant1$，且对任何 $\varphi\in C_c^\infty(\mathbb{R})$，成立

$$\int_{\mathbb{R}}f(x)\varphi^{(k)}(x)\,dx=(-1)^k\int_{\mathbb{R}}g(x)\varphi(x)\,dx.$$

试仿习题 8.8.A 第 4 题和第 10 题给出 $f$ 与 $g$ 的关系并给出证明。

（原书作「第 4 题」，疑为「第 9 题」）

**习题 B-5** @117

推广定理 8.8.6：设 $f$ 在 $[0,1]^m$ 上 Riemann 可积，又对任何不全为零的整数 $n_1,n_2,\cdots,n_m$，$\sum\limits_{k=1}^{m}n_ks_k$ 均为无理数，则

$$\lim_{n\to+\infty}\frac{1}{n}\sum_{k=1}^{n}f(\{ks_1\},\{ks_2\},\cdots,\{ks_m\})=\int_{[0,1]^m}f(x)\,dx.$$

**习题 B-6** @117

证明：在第 1 题中，将条件 $\lim\limits_{x\to+\infty}\sum\limits_{k=1}^{m}\alpha_ke^{ix\lambda_k}=0$ 减弱为 $\lim\limits_{\substack{x\to+\infty\\ x\in\mathbb{Q}}}\sum\limits_{k=1}^{m}\alpha_ke^{ix\lambda_k}=0$，结论仍然成立。

**习题 B-7** @117

试进一步减弱第 1 题或它的一些特例的条件。

### 8.9 附录（p118–135）

**注 (本节的性质)** @118

本节给出的是可供教师选讲和读者进一步阅读的内容，包括一些定理的证明。

#### Lebesgue 判据 @118

**注 (记号约定)** @118

本节的讨论中，用积分元 $\mathrm{d}x$ 表示 Riemann 积分，用 $\mathrm{d}m$ 表示 Lebesgue 积分；集合 $F$ 的 Jordan 测度记作 $|F|$，Lebesgue 测度记作 $mF$。

**定理 8.9.1 (Lebesgue 判据)** @118

设 $f$ 是 Jordan 可测的有界集 $E$ 上的有界实函数，则 $f$ 在 $E$ 上 Riemann 可积当且仅当 $f$ 的不连续点全体是 Lebesgue 零测度集。进一步，$E$ 必定 Lebesgue 可测。当 $f$ 在 $E$ 上 Riemann 可积时，其 Riemann 积分等于 Lebesgue 积分：

$$ \int_E f(x)\,\mathrm{d}x=\int_E f(x)\,\mathrm{d}m. \tag{8.9.1} $$

**注 (Jordan 可测的边界刻画)** @120

由定理 8.9.1 立即可得：$E\subset\mathbb{R}^n$ Jordan 可测当且仅当 $\partial E$ 为零测度集；而当 $E$ Jordan 可测时，$E$ 的 Jordan 测度等于其 Lebesgue 测度。

#### 非 Jordan 可测的有界区域 @120

**例 (二维的非 Jordan 可测区域)** @120

一维情形区域即开区间、闭区域即闭区间，均 Jordan 可测；$n\geqslant2$ 时则不然。取 $[0,1]$ 中全体有理数排成 $\{q_k\}$，令

$$ D=\big((0,1)\times(1,3)\big)\cup\bigcup_{k=1}^{\infty}\big(V_k\times(0,2)\big),\qquad V_k=\Big(q_k-\frac{1}{2^{k+3}},q_k+\frac{1}{2^{k+3}}\Big)\cap(0,1), \tag{8.9.4} $$

则 $D$ 是区域，但其边界不是零测度集，故 $D$ 非 Jordan 可测。构造非 Jordan 可测的有界闭区域要困难得多：如上的 $D$ 其闭包 $\overline{D}=[0,1]\times[0,3]$ 却是 Jordan 可测的。

#### $L^p$ 空间的完备性 @120

**例 8.9.1** @121

存在 $[0,1]$ 上一致有界且 Riemann 可积的函数列 $\{f_n\}$，它在 $2$ 范数下为 Cauchy 列，即

$$ \lim_{n\to+\infty}\sup_{k,j\geqslant n}\int_0^1|f_k(x)-f_j(x)|^2\,\mathrm{d}x=0, \tag{8.9.5} $$

但不存在 $[0,1]$ 上 Riemann 可积的 $f$ 使 $\lim\limits_{n\to+\infty}\int_0^1|f_n(x)-f(x)|^2\,\mathrm{d}x=0$（(8.9.6)）。方法：取覆盖 $[0,1]$ 中全体有理数的可列个开区间之并 $V$，则 $V$ 非 Jordan 可测且 $|\partial V|\geqslant\frac12$；令 $f_n=\chi_{E_n}$（$E_n$ 为前 $n$ 个构成区间之并）得 Cauchy 列，而任何 Riemann 可积的极限必 a.e. 等于 $1$ 于 $V$，导出 $\|f_n-f\|_2\geqslant\frac12$。

**定理 8.9.2 ($L^p$ 空间的完备性)** @122

设 $E\subset\mathbb{R}^n$ 可测且测度非零，$1\leqslant p\leqslant+\infty$，则 $\big(L^p(E;\mathbb{R}^m),\|\cdot\|_p\big)$ 完备。

#### Lebesgue 基本定理 @122

**定理 8.9.3 (Lebesgue 基本定理)** @122

设 $f\in L^1_{\mathrm{loc}}(\mathbb{R}^n)$，则

$$ \lim_{\delta\to0+}\frac{1}{|B_\delta(x)|}\int_{B_\delta(x)}f(y)\,\mathrm{d}y=f(x),\qquad \text{a.e. } x\in\mathbb{R}^n. \tag{8.9.8} $$

**注 (Lebesgue 点)** @123

满足 (8.9.8) 式的点称为 $f$ 的 Lebesgue 点。利用该定理还可进一步证明

$$ \lim_{\delta\to0+}\frac{1}{|B_\delta(x)|}\int_{B_\delta(x)}|f(y)-f(x)|\,\mathrm{d}y=0,\qquad \text{a.e. } x\in\mathbb{R}^n. \tag{8.9.9} $$

**引理 8.9.4 (Vitali 型覆盖引理)** @123

设 $E\subset\mathbb{R}^n$ 可测，$\mathscr{F}$ 是以半径不大于 $d$ 的一些球体为元素的集族，$\mathscr{F}$ 覆盖 $E$，则存在 $\mathscr{F}$ 的至多可列且两两不交的子集族 $\{B_k\mid k\in J\}$，使得

$$ \sum_{k\in J}|B_k|\geqslant5^{-n}|E|. $$

**推论 8.9.5 (密点)** @125

设 $E\subset\mathbb{R}^n$ 为可测集，则对几乎所有的 $x\in E$ 成立

$$ \lim_{\delta\to0+}\frac{|\{B_\delta(x)\cap E\}|}{|B_\delta(x)|}=1. \tag{8.9.15} $$

满足 (8.9.15) 式的点 $x\in E$ 称为 $E$ 的密点。

**定理 8.9.6 (变上限积分的导数)** @125

设 $f\in L^1[a,b]$，$F(x)=\int_a^x f(t)\,\mathrm{d}t\ (x\in[a,b])$，则 $F$ 在 $[a,b]$ 上几乎处处可导，且

$$ F'(x)=f(x),\qquad \text{a.e. } x\in[a,b]. \tag{8.9.16} $$

#### Newton–Leibniz 公式成立的充要条件 @125

**注 (几乎处处可导不足以保证公式成立)** @125

定理 8.4.9 表明当 $F$ 的导函数 $f$ 可积时 Newton–Leibniz 公式 (8.4.1) 成立。但 $F$ 仅几乎处处可导时结论不真：存在被称为奇异函数的连续函数，它几乎处处可导且导数为零，本身却不恒为常数。

**定义 8.9.1 (绝对连续函数)** @125

称区间 $I=[a,b]$ 上的函数 $f:I\to\mathbb{R}^m$ 为绝对连续函数，如果存在 $\varphi\in L^1([a,b];\mathbb{R}^m)$ 使得

$$ f(x)=f(a)+\int_a^x\varphi(t)\,\mathrm{d}t,\qquad \forall x\in[a,b]. \tag{8.9.18} $$

此时 $f$ 几乎处处可导且 $f'=\varphi$ a.e.，故仍把 $\varphi$ 记作 $f'$。$[a,b]$ 上取值于 $\mathbb{R}^m$ 的绝对连续函数全体记为 $AC([a,b];\mathbb{R}^m)$。

**注 (绝对连续的 $\varepsilon$–$\delta$ 刻画)** @126

由积分的绝对连续性，$f$ 绝对连续则对任何 $\varepsilon>0$ 存在 $\delta>0$，使 $I$ 中任意两两不交的子区间 $(\alpha_k,\beta_k)$ 当 $\sum_k(\beta_k-\alpha_k)<\delta$ 时满足 $\sum_k|f(\beta_k)-f(\alpha_k)|<\varepsilon$。书中指出其逆也是充分条件（留待今后证明），多数实变函数教材即以此作为绝对连续的定义。

**定理 8.9.7 (Newton–Leibniz 公式成立的充要条件)** @126

区间 $[a,b]$ 上连续函数 $F$ 几乎处处可导并成立 Newton–Leibniz 公式

$$ F(x)-F(a)=\int_a^x F'(t)\,\mathrm{d}t,\qquad \forall x\in[a,b] $$

的充要条件是 $F$ 在 $[a,b]$ 上绝对连续。

#### 对偶问题 @126

**注 ($L^p$ 范数的对偶表示)** @126

设 $1<p<+\infty$，$q$ 为 $p$ 的对偶数，$E\subset\mathbb{R}^n$ 为测度非零的可测集，则

$$ \|f\|_{L^p(E)}=\sup_{\substack{g\in L^q(E)\\ \|g\|_{L^q(E)}\neq0}}\frac{\int_E f(x)g(x)\,\mathrm{d}x}{\|g\|_{L^q(E)}}=\sup_{\|g\|_{L^q(E)}=1}\int_E f(x)g(x)\,\mathrm{d}x, \tag{8.9.19} $$

事实上上式对 $p=1,+\infty$ 的情形也成立。

**注 (对偶算子与等价的不等式)** @127

设 $p,q>1$，$E\subset\mathbb{R}^n$、$F\subset\mathbb{R}^m$ 均测度非零，$T$ 把 $L^p(E)$ 中的函数映为 $F$ 上的局部可积函数，其对偶算子 $S$ 把 $L^{q'}(F)$ 中的函数映为 $E$ 上的局部可积函数，且

$$ \int_F Tf(x)g(x)\,\mathrm{d}x=\int_E f(x)Sg(x)\,\mathrm{d}x, \tag{8.9.20} $$

则 $\|Tf\|_{L^q(F)}\leqslant C\|f\|_{L^p(E)}\ (\forall f\in L^p(E))$ 成立当且仅当 $\|Sg\|_{L^{p'}(E)}\leqslant C\|g\|_{L^{q'}(F)}\ (\forall g\in L^{q'}(F))$，其中 $p',q'$ 依次为 $p,q$ 的对偶数。

**注 (用光滑函数类回避可积性)** @127

(8.9.20) 是否对所有 $f\in L^p(E)$、$g\in L^{q'}(F)$ 有意义本身是个问题；可先用光滑逼近把讨论限制在较好的函数类中，例如在 $\mathbb{R}^n$ 中有

$$ \|f\|_{L^p(\mathbb{R}^n)}=\sup_{\substack{g\in C_c^{\infty}(\mathbb{R}^n)\\ \|g\|=1}}\int_{\mathbb{R}^n} f(x)g(x)\,\mathrm{d}x. \tag{8.9.24} $$

（原书此式的下标与积分域混用 $E$ 与 $\mathbb{R}^n$，此处统一为 $\mathbb{R}^n$）

这样引入 $S$ 时只要求 (8.9.20) 对光滑性和可积性较好的 $f,g$ 成立即可。

#### 线性算子定义域的延拓 @127

**注 (有界线性算子经完备性延拓)** @128

设 $p,q\in[1,+\infty]$，$T:X\to L^q(\mathbb{R}^m)$ 线性，$X$ 在 $L^p(\mathbb{R}^n)$ 中稠密，且 $\|Tf\|_q\leqslant M\|f\|_p\ (\forall f\in X)$（有界等价于连续）。则对 $f\in L^p(\mathbb{R}^n)$ 取 $X$ 中 $f_k\to f$，由 $L^q$ 的完备性 $\{Tf_k\}$ 收敛且极限与 $\{f_k\}$ 的选取无关，令 $Tf=\lim Tf_k$ 即得延拓，且 $\|Tf\|_q\leqslant M\|f\|_p$ 在 $L^p(\mathbb{R}^n)$ 上仍成立。

#### 插值定理 @128

**注 (Young 不等式的插值证明)** @128

定理 8.7.7（即 (8.7.7)–(8.7.8)）的常用证法是插值：固定 $r$，$q=+\infty,p=r'$ 时用 Hölder 不等式，$q=r,p=1$ 时用 Minkowski 不等式；一般情形由 Marcinkiewicz 插值定理得到——当 $(1/p,1/q)$ 是 $(1,1/r)$ 与 $(1/r',0)$ 的凸组合（图 8.24）时 (8.7.8) 成立。

**定义 (分布函数)** @129

对 $\mathbb{R}^n$ 上的可测函数 $f$，称

$$ \lambda(\alpha)\equiv\lambda_f(\alpha)=|\{|f|>\alpha\}|,\qquad \forall\alpha>0 \tag{8.9.29} $$

为 $f$ 的分布函数。当 $1\leqslant p<+\infty$、$f\in L^p(\mathbb{R}^n)$ 时，对任何 $\alpha>0$ 有 $\lambda(\alpha)$ 有限，且 $\lim\limits_{\alpha\to+\infty}\alpha^p\lambda(\alpha)=0$。

**注 (用分布函数表示 $L^p$ 范数)** @129

对 $f\in L^p(\mathbb{R}^n)$（$1\leqslant p<+\infty$）有

$$ \int_{\mathbb{R}^n}|f(x)|^p\,\mathrm{d}x=\int_0^{+\infty}p\alpha^{p-1}\lambda(\alpha)\,\mathrm{d}\alpha; \tag{8.9.30} $$

而当 $f\in L^{\infty}(\mathbb{R}^n)$ 时

$$ \|f\|_{\infty}=\inf\{\alpha\mid\lambda(\alpha)=0\}. \tag{8.9.31} $$

**定义 ($(p,q)$ 型与弱 $(p,q)$ 型算子)** @129

若存在常数 $M>0$ 使 $\|Tf\|_q\leqslant M\|f\|_p\ (\forall f\in L^p(\mathbb{R}^n))$，称算子 $T$ 是 $(p,q)$ 型的；若

$$ |\{|Tf|>\alpha\}|\leqslant\Big(\frac{M\|f\|_p}{\alpha}\Big)^{q},\qquad \forall f\in L^p(\mathbb{R}^n), \tag{8.9.32} $$

则称 $T$ 是弱 $(p,q)$ 型的（$q=+\infty$ 时上式理解为 $\|Tf\|_{q}\leqslant M\|f\|_{p}$）。弱 $(p,+\infty)$ 型即为 $(p,+\infty)$ 型。

**定理 8.9.8 (Marcinkiewicz 插值定理)** @130

设 $p_1,p_2,q_1,q_2\in[1,+\infty]$，满足 $p_j\leqslant q_j$、$p_1<p_2$ 以及 $q_1\neq q_2$；又设 $T$ 是 $L^{p_1}(\mathbb{R}^n)+L^{p_2}(\mathbb{R}^n)$ 上的次可加算子，且同为弱 $(p_j,q_j)$ 型：

$$ |\{|Tf|>\alpha\}|\leqslant\Big(\frac{A_j\|f\|_{p_j}}{\alpha}\Big)^{q_j},\qquad \forall f\in L^{p_j}(\mathbb{R}^n),\ j=1,2. \tag{8.9.33} $$

若 $s\in(0,1)$ 且

$$ \frac{1}{p}=\frac{1-s}{p_1}+\frac{s}{p_2},\qquad \frac{1}{q}=\frac{1-s}{q_1}+\frac{s}{q_2}, $$

则 $T$ 是 $(p,q)$ 型的，且存在仅与 $A_j,s,p_j,q_j\ (j=1,2)$ 有关的常数 $A$ 使

$$ \|Tf\|_q\leqslant A\|f\|_p,\qquad \forall f\in L^p(\mathbb{R}^n). \tag{8.9.34} $$

#### 对数函数的积分定义 @130

**构造 (用积分定义 $\ln$)** @130

对 $x>0$ 定义

$$ \varphi(x)=\int_1^x\frac{1}{t}\,\mathrm{d}t. \tag{8.9.35} $$

由变量代换得 $\int_x^{xy}\frac{1}{t}\,\mathrm{d}t=\varphi(y)$，从而 $\varphi(xy)=\varphi(x)+\varphi(y)\ (\forall x,y>0)$，即 $\varphi$ 化积为和，这正是对数函数的特点，故记之为 $\ln$。对 $a>0,a\neq1$ 及 $x>0$ 定义 $\log_a x=\dfrac{\ln x}{\ln a}$。

**命题 ($\ln$ 的基本性质)** @131

(1) $\ln(xy)=\ln x+\ln y$，特别地 $\ln1=0$；(2) $\ln$ 在 $(0,+\infty)$ 内连续可导，$(\ln x)'=\dfrac{1}{x}$，进而无限次可导；(3) $\ln$ 在 $(0,+\infty)$ 上严格单增；(4) $\lim\limits_{x\to+\infty}\ln x=+\infty$，$\lim\limits_{x\to0+}\ln x=-\infty$（两式由 (1) 等价，后者由 $x>2^m$ 时 $\ln x\geqslant m\ln2$ 得出）。

**构造 (指数函数)** @131

把指数函数 $\exp$ 定义为对数函数 $\ln$ 的反函数，则 $\operatorname{dom}\exp=\mathbb{R}$，值域为 $(0,+\infty)$，且 $\exp$ 化和为积；记 $\mathrm{e}=\exp(1)$。

**命题 ($\exp$ 的基本性质)** @131

(5) $\ln\exp x=x\ (\forall x\in\mathbb{R})$，$\exp(\ln y)=y\ (\forall y>0)$，特别地 $\exp0=1$；(6) $\exp(x+y)=\exp x\,\exp y$；(7) $\exp$ 在 $\mathbb{R}$ 上无限次可导，$(\exp x)'=\exp x$，结合 Taylor 展开得 $\exp x=\sum\limits_{n=0}^{\infty}\frac{x^n}{n!}$；(8) $\exp$ 在 $\mathbb{R}$ 上严格单增；(9) $\lim\limits_{x\to+\infty}\exp x=+\infty$，$\lim\limits_{x\to-\infty}\exp x=0$。

**构造 (实指数幂 $a^b$)** @132

对 $a>0$、$b\in\mathbb{R}$ 定义 $\Phi(a,b)=\exp(b\ln a)$。当 $b=\frac{m}{n}$（$m,n$ 为整数）时 $\big(\Phi(a,\frac{m}{n})\big)^n=a^m$，即 $\Phi(a,\frac mn)$ 是 $x^n=a^m$ 的正解，故把 $\Phi(a,b)$ 记为 $a^b$。由 $\mathrm{e}=\exp(1)$ 立得 $\exp(x)=\mathrm{e}^{x}$ 与 $a^{x}=\mathrm{e}^{x\ln a}$，从而

$$ (x^{\alpha})'=(\mathrm{e}^{\alpha\ln x})'=\mathrm{e}^{\alpha\ln x}\cdot\frac{\alpha}{x}=\alpha x^{\alpha-1},\qquad \forall x>0. \tag{8.9.47} $$

**命题 (对数与幂的恒等式)** @132

(10) $\ln x^{\alpha}=\alpha\ln x\ (x>0,\ \alpha\in\mathbb{R})$（作代换 $t=s^{\alpha}$ 即得）；(11) $\mathrm{e}^{\alpha x}=(\mathrm{e}^{x})^{\alpha}\ (x,\alpha\in\mathbb{R})$（由 $\ln\big((\mathrm{e}^{x})^{\alpha}\big)=\alpha x=\ln\mathrm{e}^{\alpha x}$ 得）。

#### 曲线的弧长与三角函数的积分定义 @133

**定义 8.9.2 (弧长与可求长)** @133

设 $n\geqslant2$，$\mathbb{R}^n$ 中曲线 $\tau:[a,b]\to\mathbb{R}^n$ 的弧长 $L$ 定义为折线长度的极限：

$$ L=\lim_{\|P\|\to0+}\sum_{k=1}^{m}|\tau(t_k)-\tau(t_{k-1})|, \tag{8.9.50} $$

其中 $P:a=t_0<t_1<\cdots<t_m=b$ 为 $[a,b]$ 的划分。若该极限存在，称曲线 $\tau$ 可求长，否则称不可求长。

**定理 8.9.9 (连续可导曲线的弧长)** @133

若 $n\geqslant2$，$\mathbb{R}^n$ 中曲线 $\tau:[a,b]\to\mathbb{R}^n$ 连续可导，则 $\tau$ 可求长，且

$$ L=\int_a^b|\tau'(t)|\,\mathrm{d}t. \tag{8.9.51} $$

由此不难看出平面上的单位圆周 $x^2+y^2=1$ 是可求长的。

**构造 (反余弦函数)** @134

对 $x\in[-1,1]$ 定义

$$ \arccos x=\int_x^{1}\frac{1}{\sqrt{1-t^2}}\,\mathrm{d}t. \tag{8.9.52} $$

它在 $[-1,1]$ 上连续、严格单减，$\arccos1=0$、$\arccos(-1)=\pi$，在 $(-1,1)$ 内连续可导且

$$ (\arccos x)'=-\frac{1}{\sqrt{1-x^2}},\qquad x\in(-1,1). \tag{8.9.53} $$

**构造 (余弦函数)** @134

取 $\arccos$ 在 $[0,\pi]$ 上的反函数记为 $\cos$，称为余弦函数，则 $\cos0=1$、$\cos\pi=-1$，且

$$ \frac{\mathrm{d}\cos t}{\mathrm{d}t}=-\sqrt{1-\cos^2t},\qquad t\in[0,\pi], \tag{8.9.54} $$

进而 $\dfrac{\mathrm{d}^2\cos t}{\mathrm{d}t^2}=-\cos t$（(8.9.55)），即它是方程 (4.4.7) 的解，与第三章 §4 由微分方程给出的定义一致。（原书此处还写出中间一步 $\frac{\cos t}{\sqrt{1-\cos^2 t}}(\cos t)'$，此处从简）再按单位圆上走过的弧长把 $\cos$ 延拓到 $\mathbb{R}$，得周期 $2\pi$ 的偶函数 $\cos(-\theta)=\cos\theta$。

**构造 (反正弦与正弦函数)** @134

对单位圆右半圆周上的点 $(\sqrt{1-y^2},y)$，定义 $\arcsin y$ 为点 $(1,0)$ 逆时针转到该点的圆弧的有向长度（逆时针为正）：

$$ \arcsin y=\int_0^{y}\frac{1}{\sqrt{1-t^2}}\,\mathrm{d}t,\qquad y\in[-1,1]. \tag{8.9.56} $$

在其值域 $\big[-\frac{\pi}{2},\frac{\pi}{2}\big]$ 上定义反函数 $\sin$，称为正弦函数；同样可证它与第三章 §4 的定义一致。按单位圆上走过的弧长把 $\sin$ 延拓到 $\mathbb{R}$，得周期 $2\pi$ 的奇函数 $\sin(-\theta)=-\sin\theta$（图 8.25）。

#### 习题（p118–135）

**习题 A-1** @135

(1) 试构造 $\mathbb{R}$ 上严格单增的 $C^\infty$ 函数 $f$，使得 $E=\{f'=0\}$ 具有正测度。

(2) 证明：$f(E)$ 是闭零测度集。

(3) 令 $F=\mathbb{R}\setminus f(E)$，$g=\chi_F$。证明：$g$ 在 $\mathbb{R}$ 上局部 Riemann 可积，当有界闭区间 $[a,b]$ 与 $E$ 的交集测度非零时，$g\circ f$ 在 $[a,b]$ 上不是 Riemann 可积的。

**习题 B-1** @135

设 $f$ 是有界闭区间 $[a,b]$ 上的连续可微函数，$\{f'=0\}$ 是零测度集，$f([a,b])=[c,d]$。证明：对于 $[c,d]$ 上的 Riemann 可积函数 $g$，复合函数 $g\circ f$ 在 $[a,b]$ 上 Riemann 可积。

## 第9章 函数列与函数项级数

### 9.1 函数列与函数项级数的一致收敛及其性质（p139–148）

**注 (三个待交换次序的极限问题)** @139

本章考察函数列（函数项级数）的极限是否保持连续性、可微性与可积性，即是否有 $\lim\limits_{x\to x_0}\lim\limits_{n\to+\infty}f_n(x)=\lim\limits_{n\to+\infty}\lim\limits_{x\to x_0}f_n(x)$、$\dfrac{\mathrm{d}}{\mathrm{d}x}\lim f_n=\lim f_n'$、$\int_a^b\lim f_n=\lim\int_a^b f_n$。一致收敛（定义 8.7.1）是前两式成立的充分条件；第三式在 Lebesgue 积分下可由较弱条件保证。以下只讨论实函数。

**定理 9.1.1 (一致收敛的 Cauchy 准则)** @139

设 $E\subseteq\mathbb{R}^n$，函数列 $\{f_k\}$ 在 $E$ 上一致收敛当且仅当：对任何 $\varepsilon>0$，存在 $N\geqslant1$，使 $k,j\geqslant N$ 时对任何 $x\in E$ 成立 $|f_k(x)-f_j(x)|<\varepsilon$。按上确界写法即

$$ \lim_{\substack{k\to+\infty\\ j\to+\infty}}\sup_{x\in E}|f_k(x)-f_j(x)|=0. \tag{9.1.1} $$

**例 9.1.1 ($\{x^n\}$ 在 $[0,1]$ 上)** @139

函数列的极限函数为

$$ f(x)=\begin{cases}0, & x\in[0,1),\\ 1, & x=1,\end{cases} $$

而 $\sup\limits_{x\in[0,1]}|x^n-f(x)|=\sup\limits_{x\in[0,1)}|x^n|=1\not\to0$，故非一致收敛；症结是极限函数不连续。

**例 9.1.2 ($\{\frac{1}{nx}\}$ 在 $(0,+\infty)$ 内)** @140

极限函数为零函数，而 $\sup\limits_{x\in(0,+\infty)}\left|\frac{1}{nx}\right|=+\infty\not\to0$，故在 $(0,+\infty)$ 内非一致收敛。但对任何 $E\Subset(0,+\infty)$，有 $0<a<b$ 使 $E\subseteq[a,b]$，此时上确界不超过 $\frac{1}{na}\to0$，故在 $E$ 上一致收敛，即在 $(0,+\infty)$ 内闭一致收敛。

**例 9.1.3 (三个含 $(1-x)^n$ 的函数列)** @140

$\{x(1-x)^n\}$、$\{nx(1-x)^n\}$、$\{nx(1-x)^{n^2}\}$ 在 $[0,1]$ 上的极限函数均为零函数，而上确界依次趋于 $0$、$\mathrm{e}^{-1}\neq0$、$0$。故第一、三个一致收敛，第二个非一致收敛。也可用不等式 $\sup|x(1-x)^n|\leqslant\frac{1}{\sqrt{n}}+\left(1-\frac{1}{\sqrt{n}}\right)^n\to0$ 代替精确计算。

**例 9.1.4 (三个函数项级数)** @141

$\sum\limits_{n=0}^{\infty}x^n$、$\sum\limits_{n=0}^{\infty}(1-x)x^n$、$\sum\limits_{n=0}^{\infty}(1-x)^2x^n$ 在 $[0,1]$ 上的余项上确界依次为 $+\infty$、$1$、$\frac{1}{n+1}\left(1-\frac{1}{n+1}\right)^n\to0$。故第三个一致收敛，前两个非一致收敛。

**例 9.1.5 (两个幂次不同的级数)** @141

对 $\sum\limits_{n=0}^{\infty}n(1-x)x^{n^2}$，用积分与求和比较得余项上确界 $\geqslant\frac{1}{4}\neq0$，非一致收敛；对 $\sum\limits_{n=0}^{\infty}n(1-x)x^{n^3}$，同法估计得余项上确界 $\leqslant\frac{C}{n}\to0$，一致收敛。

**例 9.1.6 (导数一致有界则一致收敛)** @142

设 $\{f_n\}$ 在 $[a,b]$ 上收敛，$f_n$ 可微且 $|f_n'|\leqslant M<+\infty$，则 $\{f_n\}$ 在 $[a,b]$ 上一致收敛。证法：将 $[a,b]$ 作 $k$ 等分，用中值定理把 $|f_m-f_n|$ 控制为分点处之值与 $2M|x-x_j|$ 之和，得 $\varlimsup\sup\limits_{x\in[a,b]}|f_m-f_n|\leqslant\frac{2M(b-a)}{k}$，令 $k\to+\infty$。

**定理 9.1.2 (极限函数连续)** @142

设 $E\subseteq\mathbb{R}^n$，函数列 $\{f_k\}$ 在 $E$ 上一致收敛到 $f$。若 $f_k$ 在点 $x_0\in E$ 连续，则 $f$ 在 $x_0$ 连续；特别地，$\{f_k\}$ 在 $E$ 上连续则 $f$ 在 $E$ 上连续。这可写成极限次序可交换：

$$ \lim_{\substack{x\to x_0\\ x\in E}}\lim_{k\to+\infty}f_k(x)=\lim_{k\to+\infty}\lim_{\substack{x\to x_0\\ x\in E}}f_k(x). \tag{9.1.5} $$

**注 (证明中先取哪个极限)** @143

自 (9.1.4) 出发须先令 $x\to x_0$、再令 $k\to+\infty$：前者保留了一致收敛提供的上确界估计，后者只能得到正确但无用的结论。上极限的写法使这一选择一目了然。

**定理 9.1.3 (极限次序可交换)** @143

设 $E\subseteq\mathbb{R}^n$，$x_0\in E'$，$\{f_k\}$ 在 $E\setminus\{x_0\}$ 上一致收敛到 $f$，且对每个 $k\geqslant1$，$\lim\limits_{\substack{x\to x_0\\ x\in E}}f_k(x)$ 存在，则 $\lim\limits_{\substack{x\to x_0\\ x\in E}}f(x)$ 与 $\lim\limits_{k\to+\infty}\lim\limits_{\substack{x\to x_0\\ x\in E}}f_k(x)$ 均存在且相等。

**定理 9.1.4 (Dini 定理)** @143

设 $E\subseteq\mathbb{R}^n$ 是有界闭集，$\{f_k\}$ 是 $E$ 上的连续函数列，且对每一个 $x\in E$，数列 $\{f_k(x)\}$ 单调收敛到 $f(x)$。若 $f$ 在 $E$ 上连续，则 $\{f_k\}$ 在 $E$ 上一致收敛到 $f$。即单调性下极限函数的连续性也是一致收敛的必要条件。

**定理 9.1.5 (可积性)** @144

设 $E\subset\mathbb{R}^n$ 是有界可测集，可积函数列 $\{f_k\}$ 在 $E$ 上一致收敛到 $f$，则 $f$ 在 $E$ 上可积，且

$$ \int_E f(x)\,\mathrm{d}x=\int_E\lim_{k\to+\infty}f_k(x)\,\mathrm{d}x=\lim_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x. \tag{9.1.6} $$

证明由一致收敛得 $|f_k(x)|\leqslant|f_N(x)|+1$，再用 Lebesgue 控制收敛定理。

**定理 9.1.6 (可微性)** @144

设 $[a,b]$ 上的可微函数列 $\{f_n\}$ 在 $x=a$ 收敛，且 $\{f_n'\}$ 在 $[a,b]$ 上一致收敛，则 $\{f_n\}$ 在 $[a,b]$ 上一致收敛，其极限 $f$ 处处可微，且

$$ f'(x)=\lim_{n\to+\infty}f_n'(x),\qquad \forall x\in[a,b]. \tag{9.1.7} $$

证明先用中值定理得一致收敛，再对差商 $F_n(h)$ 用定理 9.1.3。

**定理 9.1.7 (连续可微时的特例)** @145

若 $[a,b]$ 上连续可微的函数列 $\{f_n\}$ 逐点收敛到 $f$，且 $\{f_n'\}$ 一致收敛，则 $f$ 可导且 (9.1.7) 成立。证明更简：$\{f_n'\}$ 的极限 $g$ 连续，由逐项积分得 $f(x)=f(a)+\int_a^x g(t)\,\mathrm{d}t$。

**定理 9.1.8 (函数项级数的极限交换)** @146

设 $E\subseteq\mathbb{R}^n$，$x_0\in E'$，函数项级数 $\sum\limits_{k=1}^{\infty}u_k$ 在 $E\setminus\{x_0\}$ 上一致收敛，且对每个 $k\geqslant1$，$\lim\limits_{\substack{x\to x_0\\ x\in E}}u_k(x)$ 存在，则 $\lim\limits_{\substack{x\to x_0\\ x\in E}}\sum\limits_{k=1}^{\infty}u_k(x)$ 与 $\sum\limits_{k=1}^{\infty}\lim\limits_{\substack{x\to x_0\\ x\in E}}u_k(x)$ 均存在且相等。

**定理 9.1.9 (函数项级数的 Dini 定理)** @146

设 $E\subseteq\mathbb{R}^n$ 是有界闭集，$\{u_k\}$ 是 $E$ 上的连续函数列，且对每个 $x\in E$，级数 $\sum\limits_{k=1}^{\infty}u_k(x)$ 收敛、其一般项恒非负或恒非正。若和函数 $\sum\limits_{k=1}^{\infty}u_k$ 在 $E$ 上连续，则该级数在 $E$ 上一致收敛。

**定理 9.1.10 (逐项积分)** @146

设 $E\subset\mathbb{R}^n$ 是有界可测集，函数项级数 $\sum\limits_{k=1}^{\infty}u_k$ 在 $E$ 上一致收敛，且其一般项均在 $E$ 上可积，则和函数在 $E$ 上可积，且

$$ \sum_{k=1}^{\infty}\int_E u_k(x)\,\mathrm{d}x=\int_E\sum_{k=1}^{\infty}u_k(x)\,\mathrm{d}x. \tag{9.1.8} $$

**定理 9.1.11 (逐项求导)** @146

设 $\{u_n\}$ 是 $[a,b]$ 上的可微函数列，$\sum\limits_{k=1}^{\infty}u_k(a)$ 收敛，$\sum\limits_{k=1}^{\infty}u_k'$ 在 $[a,b]$ 上一致收敛，则 $\sum\limits_{k=1}^{\infty}u_k$ 在 $[a,b]$ 上一致收敛、处处可微，且

$$ \left(\sum_{k=1}^{\infty}u_k(x)\right)'=\sum_{k=1}^{\infty}u_k'(x),\qquad \forall x\in[a,b]. \tag{9.1.9} $$

#### 习题（p139–148）

**习题 A-1** @146

利用有限覆盖定理证明 Dini 定理。

**习题 A-2** @146

试考察本节例题中哪些函数列（函数项级数）的一致收敛性可用 Dini 定理解决。

**习题 A-3** @146

设函数 $f\in C^\infty(\mathbb{R})$，而且 $\forall x\in\mathbb{R}$，$n\geqslant1$，有 $|f^{(n)}(x)-f^{(n-1)}(x)|<\frac{1}{n^2}$。证明：$\lim\limits_{n\to\infty}f^{(n)}(x)=Ce^x$，其中 $C$ 为一常数。

**习题 A-4** @146

计算

$$\lim_{n\to\infty}\left(1+\frac{1^2}{n^3}\right)\left(1+\frac{2^2}{n^3}\right)\cdots\left(1+\frac{n^2}{n^3}\right).$$

**习题 A-5** @147

设 $\{g_n\}$ 是 $[a,b]$ 上一致有界的可测函数列，$f_n(x)=\alpha_n+\int_a^x g_n(t)\,\mathrm{d}t$（$x\in[a,b];n\geqslant1$），$\{\alpha_n\}$ 收敛。进一步，以下条件之一成立：

(i) $\{g_n\}$ 在 $[a,b]$ 上一致收敛到 $g$，且对每个 $n\geqslant1$，$\lim\limits_{x\to a^+}\frac{1}{x-a}\int_a^x g_n(t)\,\mathrm{d}t=g_n(a)$。

(ii) $\{g_n\}$ 在 $[a,b]$ 上几乎处处收敛到 $g$，且 $\lim\limits_{x\to a^+}\frac{1}{x-a}\int_a^x g(t)\,\mathrm{d}t=g(a)$。

证明：$\{f_n\}$ 在 $[a,b]$ 上一致收敛到某个函数 $f$，且 $f$ 在点 $a$ 的右导数等于 $g(a)$。

**习题 B-1** @147

设 $\sum\limits_{n=1}^{\infty}u_n(\cdot)$ 在 $[a,b]$ 上收敛。若对任何 $\varepsilon>0$ 及 $N\geqslant1$，存在区间 $(a_1,b_1),(a_2,b_2),\cdots,(a_k,b_k)$ 以及 $n_1,n_2,\cdots,n_k\geqslant N$ 使得 $\bigcup\limits_{j=1}^k(a_j,b_j)\supset[a,b]$，且

$$\left|\sum_{l=n_j}^{\infty}u_l(x)\right|\leqslant\varepsilon,\quad \forall x\in(a_j,b_j)\cap[a,b];\ j=1,2,\cdots,k,$$

则称 $\sum\limits_{n=1}^{\infty}u_n(\cdot)$ 在 $[a,b]$ 上拟一致收敛。

证明：若 $u_n$ 都在 $[a,b]$ 上连续（$n\geqslant0$），则 $\sum\limits_{n=0}^{\infty}u_n$ 在 $[a,b]$ 上连续当且仅当它在 $[a,b]$ 上拟一致收敛。

（原书首句级数自 $n=1$ 起，证明中自 $n=0$ 起）

**习题 B-2** @147

试将上一题的结果推广到 $\mathbb{R}^n$ 中。

**习题 B-3** @147

设 $\{f_k\}$ 是 $\mathbb{R}^n$ 中的实连续函数列，它在 $\mathbb{R}^n$ 上逐点收敛于 $f$。试证明以下结论：

(i) $F=\bigcup\limits_{\substack{p<q\\ p,q\in\mathbb{Q}}}\left[f^{-1}(p,q)\setminus(f^{-1}(p,q))^\circ\right]$ 是 $f$ 的不连续点全体。

(ii) 对于 $p<q$，

$$\begin{aligned} f^{-1}((p,q))&=\left\{x\in\mathbb{R}^n\ \middle|\ \exists m,k\geqslant1,\ \text{s.t.}\ p+\frac{1}{m}\leqslant f_j(x)\leqslant q-\frac{1}{m},\ \forall j\geqslant k\right\}\\ &=\bigcup_{m=1}^{\infty}\bigcup_{k=1}^{\infty}\bigcap_{j=k}^{\infty}\left\{x\in\mathbb{R}^n\ \middle|\ p+\frac{1}{m}\leqslant f_j(x)\leqslant q-\frac{1}{m}\right\}. \end{aligned}$$

(iii) 集合 $F$ 是一列无处稠密集的并。

(iv) 函数 $f$ 一定有连续点。

**习题 B-4** @147

设 $f$ 在区间 $(a,b)$ 内处处可导，证明：$f'$ 必有连续点。

**习题 B-5** @147

设 $\{a_n\}$ 是递增数列，$a_1>1$。求证：级数 $\sum\limits_{n=1}^{\infty}\frac{a_{n+1}-a_n}{a_n\ln a_{n+1}}$ 收敛的充要条件是 $\{a_n\}$ 有界。又问级数通项分母中的 $a_n$ 能不能换成 $a_{n+1}$？

**习题 B-6** @147

对于二元函数 $f$，考虑以下各种情形中两种运算的次序交换问题。利用已学的结果，你可以给出哪些情形的结果：

| | 关于 $y$ 的极限 | 关于 $y$ 的积分 | 关于 $y$ 的导数 || --- | --- | --- | --- || 关于 $x$ 的极限 | $\lim\limits_{x\to x_0}\lim\limits_{y\to y_0}f(x,y)=\lim\limits_{y\to y_0}\lim\limits_{x\to x_0}f(x,y)$ | $\lim\limits_{x\to x_0}\int_c^d f(x,y)\,\mathrm{d}y=\int_c^d\lim\limits_{x\to x_0}f(x,y)\,\mathrm{d}y$ | $\lim\limits_{x\to x_0}\frac{\partial}{\partial y}f(x,y)=\frac{\partial}{\partial y}\lim\limits_{x\to x_0}f(x,y)$ || 关于 $x$ 的积分 | | $\int_a^b\left(\int_c^d f(x,y)\,\mathrm{d}y\right)\mathrm{d}x=\int_c^d\left(\int_a^b f(x,y)\,\mathrm{d}x\right)\mathrm{d}y$ | $\int_a^b\frac{\partial}{\partial y}f(x,y)\,\mathrm{d}x=\frac{\partial}{\partial y}\int_a^b f(x,y)\,\mathrm{d}x$ || 关于 $x$ 的导数 | | | $\frac{\partial}{\partial x}\left(\frac{\partial}{\partial y}f(x,y)\right)=\frac{\partial}{\partial y}\left(\frac{\partial}{\partial x}f(x,y)\right)$ |

**习题 B-7** @148

设 $a_n>0$。$\sum\limits_{n=1}^{\infty}\frac{1}{a_n}$ 收敛。证明：$\sum\limits_{n=1}^{\infty}\frac{n}{a_1+a_2+\cdots+a_n}$ 收敛。

**习题 B-8** @148

推广第 5 题。比如考察单调增加趋于无穷的函数 $f$ 以及 $\sum\limits_{n=1}^{\infty}(f(S_n)-f(S_{n-1}))$；又或者考察在 $(0,M)$ 内单调下降且 $F(0^+)=+\infty$ 的函数 $F$ 以及 $\sum\limits_{n=1}^{\infty}\left(F(S_n^{-1})-F(S_{n-1}^{-1})\right)$。

（原书未说明 $S_n$ 所指）

### 9.2 函数项级数一致收敛性的判别法（p149–153）

**注 (与数项级数判别法的对应)** @149

除定义、Cauchy 准则与 Dini 定理外，常用判别法有三：Weierstrass 判别法可与正项级数的比较定理类比，Abel 判别法与 Dirichlet 判别法则与数项级数的相应判别法完全类似。

**定理 9.2.1 (Weierstrass 判别法)** @149

设 $E\subseteq\mathbb{R}^n$，对任何 $x\in E$ 有 $|u_k(x)|\leqslant M_k$，而数项级数 $\sum\limits_{k=1}^{\infty}M_k$ 收敛，则 $\sum\limits_{k=1}^{\infty}u_k(x)$ 关于 $x\in E$ 一致收敛。也称大 $M$ 判别法，由 Cauchy 准则即得。

**定理 9.2.2 (Weierstrass 判别法的推广)** @149

设 $E\subseteq\mathbb{R}^n$，对任何 $x\in E$ 有 $|u_k(x)|\leqslant M_k(x)$，而函数项级数 $\sum\limits_{k=1}^{\infty}M_k(x)$ 关于 $x\in E$ 一致收敛，则 $\sum\limits_{k=1}^{\infty}u_k(x)$ 关于 $x\in E$ 一致收敛。即控制级数本身可依赖 $x$。

**例 9.2.1 ($\sum\frac{\sin 2^n x}{2^n}$ 的连续性)** @149

由 Weierstrass 判别法，$\sum\limits_{n=1}^{\infty}\frac{\sin 2^n x}{2^n}$ 关于 $x\in\mathbb{R}$ 一致收敛，故和函数 $S$ 在 $\mathbb{R}$ 上连续。但逐项求导后 $\sum\limits_{n=1}^{\infty}\cos 2^n x$ 的一般项处处不趋于零，级数处处发散，故 $S$ 可能处处不可导；书中指出其证明在 Fourier 变换一节给出。类似地 $W(x)=\sum\limits_{n=1}^{\infty}\frac{\sin n^2x}{n^2}$ 并非处处不可导，它在某些特殊点可导。

**定理 9.2.3 (Abel 判别法与 Dirichlet 判别法)** @150

考虑 $E\subseteq\mathbb{R}^n$ 上的 $\sum\limits_{k=1}^{\infty}u_k(\cdot)v_k(\cdot)$，设 $\{v_k(\cdot)\}$ 在 $E$ 上一致有界，且对每个 $x\in E$，数列 $\{v_k(x)\}$ 单调。(i) 若 $\sum\limits_{k=1}^{\infty}u_k(\cdot)$ 在 $E$ 上一致收敛，则 $\sum\limits_{k=1}^{\infty}u_kv_k$ 在 $E$ 上一致收敛（Abel）。(ii) 若 $\sum\limits_{k=1}^{\infty}u_k(\cdot)$ 的部分和函数列在 $E$ 上一致有界，且 $\{v_k(\cdot)\}$ 在 $E$ 上一致收敛到零，则 $\sum\limits_{k=1}^{\infty}u_kv_k$ 在 $E$ 上一致收敛（Dirichlet）。

**定理 9.2.4 (两种判别法的推广)** @150

设 $\{v_k(\cdot)\}$ 在 $E$ 上一致有界。(i) 若 $\sum\limits_{k=1}^{\infty}u_k$ 在 $E$ 上一致收敛，且 $\sum\limits_{k=1}^{\infty}|v_{k+1}(\cdot)-v_k(\cdot)|$ 的和函数在 $E$ 上有界，则 $\sum\limits_{k=1}^{\infty}u_kv_k$ 在 $E$ 上一致收敛。(ii) 若 $\sum\limits_{k=1}^{\infty}u_k$ 的部分和函数在 $E$ 上一致有界，$\sum\limits_{k=1}^{\infty}|v_{k+1}(\cdot)-v_k(\cdot)|$ 在 $E$ 上一致收敛，且 $\{v_k(\cdot)\}$ 在 $E$ 上一致收敛于零，则 $\sum\limits_{k=1}^{\infty}u_kv_k$ 在 $E$ 上一致收敛。证明由 Abel 变换化为 $\sum(S_i-S_j)(v_i-v_{i+1})$，再用 Cauchy 准则。

**例 9.2.2 ($\sum\frac{\sin nx}{n^2}$ 的连续性与可微性)** @151

$S(x)=\sum\limits_{n=1}^{\infty}\frac{\sin nx}{n^2}$ 由 Weierstrass 判别法在 $\mathbb{R}$ 上一致收敛，故连续。求导得 $\sum\limits_{n=1}^{\infty}\frac{\cos nx}{n}$，由 $\sum\limits_{k=1}^{n}\cos kx=\frac{\sin\frac{(2n+1)x}{2}-\sin\frac{x}{2}}{2\sin\frac{x}{2}}$ 及 Dirichlet 判别法在 $(0,2\pi)$ 内闭一致收敛，故 $S$ 在 $(0,2\pi)$ 内连续可导。$x=0$ 处不可导：由部分和估计得 $\lim\limits_{m\to+\infty}m\left(S\left(\frac{1}{m}\right)-S(0)\right)=+\infty$；亦可反设可导，由 $\lim\limits_{x\to0^+}\frac{1}{x^2}\int_0^x S(t)\,\mathrm{d}t=\frac{1}{2}S'(0)$ 与逐项积分得矛盾。故 $S$ 只在 $x=2k\pi$ 不可导，高阶导数需用显式表达。

#### 习题（p149–153）

**习题 A-1** @152

考察 $\sum\limits_{n=1}^{\infty}\frac{\cos nx}{n^2}$ 的连续性，可微性。

**习题 A-2** @152

求实数 $a$ 的取值范围，使得 $\sum\limits_{n=20}^{+\infty}\frac{(-1)^n x}{n^{ax}+(-1)^n x}$ 关于 $x\in[1,+\infty)$ 一致收敛。

**习题 A-3** @152

求实数 $a$ 的取值范围，使得函数项级数 $\sum\limits_{n=2}^{+\infty}\frac{\sin nx}{n^{ax}+\sin nx}$ 关于 $x\in[\pi,+\infty)$ 一致收敛。

**习题 A-4** @152

证明定理 9.2.3，即 Abel 判别法和 Dirichlet 判别法。

**习题 A-5** @152

设 $S(x)=\sum\limits_{n=1}^{\infty}\frac{\sin 2^n x}{2^n}$。证明：对于任意 $j,k\in\mathbb{Z}$，$S$ 在点 $\frac{j}{2^k}$ 不可导。

**习题 B-1** @153

设 $S(x)=\sum\limits_{n=1}^{\infty}\frac{\sqrt{x}}{\sqrt{n}}e^{-nx}$，求 $S$ 的定义域并讨论其连续性，可微性。

**习题 B-2** @153

设 $x=-a_n$ 是方程

$$1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots+\frac{x^{2n-1}}{(2n-1)!}=0$$

的解，$f(x)=\sum\limits_{n=1}^{\infty}a_n x^p e^{-a_n x}$，其中 $p\in\mathbb{R}$ 为常数。证明：

(1) 存在正常数 $C_1,C_2$ 使得 $C_1n\leqslant a_n\leqslant C_2n$（$n=1,2,\cdots$）；

(2) $f$ 在 $(0,+\infty)$ 内连续。

### 9.3 幂级数与函数的幂级数展开（p154–171）

**定义 (幂级数)** @154

形如

$$ \sum_{n=0}^{\infty}a_n(x-x_0)^n $$

的函数项级数称为幂级数，其中 $x_0\in\mathbb{R}$ 给定，$\{a_n\}$ 为给定实数列，并规定 $x=0$ 时 $x^0=1$。若 $x_0,x\in\mathbb{C}$、$\{a_n\}$ 为复数列，则称为复幂级数；因 $x_0\neq0$ 的情形可由平移化为 $x_0=0$，主要叙述 $x_0=0$ 的结果。

#### 幂级数的收敛半径 @154

**定理 9.3.1 (Abel 第一定理)** @154

设 $\sum\limits_{n=0}^{\infty}a_nx^n$ 是实系数幂级数，$x_0\in\mathbb{R}$。(i) 若它在点 $x_0\neq0$ 收敛，则当 $|x|<|x_0|$ 时收敛；(ii) 若它在点 $x_0\neq0$ 发散，则当 $|x|>|x_0|$ 时发散。证明 (i) 由 $\{a_nx_0^n\}$ 有界得 $|a_nx^n|\leqslant M\left(\frac{|x|}{|x_0|}\right)^n$，即绝对收敛。

**定义 (收敛半径)** @154

$$ R=\sup\left\{|x|\ \middle|\ \sum_{n=0}^{\infty}a_nx^n\ \text{收敛}\right\} $$

称为该幂级数的收敛半径。$R=0$ 当且仅当级数仅在 $x=0$ 收敛；$R=+\infty$ 时级数在 $\mathbb{R}$ 上处处收敛；$0<R<+\infty$ 时 $|x|<R$ 绝对收敛、$|x|>R$ 发散。

**注 (Cauchy–Hadamard 公式)** @154

记 $L=\varlimsup\limits_{n\to+\infty}\sqrt[n]{|a_n|}$，由 Cauchy 判别法，$L|x|<1$ 时绝对收敛、$L|x|>1$ 时发散，故

$$ R=\frac{1}{L} $$

即为收敛半径（$L=0$ 与 $L=+\infty$ 时按 $R=+\infty$、$R=0$ 理解）。这是求收敛半径的第二个视角。

**注 (收敛域的六种形态)** @155

幂级数的收敛域只能是 $\{0\}$、$(-r,r)$、$[-r,r)$、$(-r,r]$、$[-r,r]$、$(-\infty,+\infty)$，其中 $r\in(0,+\infty)$。原书正文称“五种情形”，而列举的集合为上述六种。

#### 幂级数在收敛域内的性质 @155

**定理 9.3.2 (Abel 第二定理)** @155

若 $\sum\limits_{n=0}^{\infty}a_nx^n$ 在点 $x=A\in(0,+\infty)$ 收敛，则它在 $[0,A]$ 上一致收敛，从而

$$ \sum_{n=0}^{\infty}a_nA^n=\lim_{x\to A^-}\sum_{n=0}^{\infty}a_nx^n . $$

证明用 $a_nx^n=a_nA^n\left(\frac{x}{A}\right)^n$ 与 Abel 判别法。

**定理 9.3.3 (逐项求导与逐项积分)** @155

称 $\sum\limits_{n=1}^{\infty}na_nx^{n-1}$ 与 $\sum\limits_{n=0}^{\infty}\frac{a_n}{n+1}x^{n+1}$ 分别为原级数逐项求导、逐项积分后的级数。则原级数 (i) 在收敛域上内闭一致收敛；(ii) 在收敛域上连续；(iii) 在收敛域的有界闭子区间上可逐项积分，且积分后收敛半径不变；(iv) 在收敛域内部连续可导、可逐项求导，且求导后收敛半径不变。

**注 (边界点上收敛性的变化)** @155

逐项积分后收敛域不会减小，逐项求导后不会增大。考察 $\sum\limits_{n=1}^{\infty}\frac{x^n}{n}$ 与 $\sum\limits_{n=1}^{\infty}\frac{x^{n+1}}{n(n+1)}$ 在 $x=1$ 的收敛性可见：原级数在某边界点发散时，逐项积分后的级数在该点可能收敛；等价地，原级数在某边界点收敛时，逐项求导后的级数在该点可能发散。

#### 函数的幂级数展开 @156

**定义 9.3.1 (可展开成幂级数)** @156

设 $f$ 是区间 $I$ 上的实函数，$x_0\in I$。若存在 $\delta>0$，使得在 $(x_0-\delta,x_0+\delta)$ 内 $f$ 等于一个幂级数：

$$ f(x)=\sum_{n=0}^{\infty}a_n(x-x_0)^n,\qquad \forall x\in(x_0-\delta,x_0+\delta), \tag{9.3.2} $$

则称 $f$ 在点 $x_0$ 可以展开成幂级数。

**注 (展开式的唯一性与 Taylor 级数)** @156

由幂级数在收敛域内的性质，$f$ 在收敛域内部任意次可导，且 (9.3.2) 的系数必满足

$$ a_n=\frac{f^{(n)}(x_0)}{n!},\qquad \forall n\geqslant0, \tag{9.3.3} $$

故展开式唯一。它是相应 Taylor 多项式的极限，称为 $f$ 的 Taylor 级数；$x_0=0$ 时称为 Maclaurin（麦克劳林）级数。

**注 (直接法与间接法)** @156

逐阶求导并用 (9.3.3) 定出系数，称为直接法；由展开式唯一性，用已知展开式经代换、四则运算、求导、积分得出 (9.3.2)，称为间接法。直接法常不可行或过繁。

**例 (在 $0$ 点不能展开的函数)** @156

$$ f(x)=\begin{cases}\mathrm{e}^{-\frac{1}{x^2}}, & x>0,\\ 0, & x\leqslant0,\end{cases} $$

有 $f^{(n)}(0)=0\ (n\geqslant0)$，故其 Taylor 级数恒为零，而 $f$ 在 $0$ 附近不恒为零，因此 $f$ 在 $0$ 点不能展开成幂级数。

**定理 9.3.4 (可展开成幂级数的判别法)** @156

设区间 $I$ 上的函数 $f$ 在点 $x_0\in I$ 有任意阶导数，记

$$ r_n(x)=f(x)-\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k,\qquad \forall x\in I, \tag{9.3.4} $$

则

$$ f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n,\qquad \forall x\in I \tag{9.3.5} $$

当且仅当

$$ \lim_{n\to+\infty}r_n(x)=0,\qquad \forall x\in I. \tag{9.3.6} $$

#### 幂函数的幂级数展开 @157

**命题 (二项式级数)** @157

$$ (1+x)^{\alpha}=\sum_{n=0}^{\infty}\binom{\alpha}{n}x^{n},\qquad \forall x\in(-1,1), \tag{9.3.7} $$

其中 $\binom{\alpha}{n}=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}$。$\alpha$ 为非负整数时即 Newton 二项展开；否则右端收敛半径为 $1$，在 $[-1,1]$ 之外不能与 $(1+x)^\alpha$ 相等。

**注 (余项估计的困难与微分方程证法)** @157

$\alpha=-1$ 时 $r_n(x)=\frac{(-x)^{n+1}}{1+x}$（$x>-1$），但改用 Lagrange 型余项 $r_n(x)=\frac{(-1)^{n+1}x^{n+1}}{(1+\theta x)^{n+2}}$ 时，$x\in(-1,0)$ 看不出 $\lim\limits_{n\to+\infty}r_n(x)=0$，积分型余项也不易直接判定，故书中改证 $f=(1+x)^\alpha$ 与和函数 $g$ 满足同一初值问题 $(1+x)g'=\alpha g$、$g(0)=1$。

**注 (二项式级数的特例与端点)** @158

$\alpha=-1$ 时

$$ \frac{1}{1+x}=\sum_{n=0}^{\infty}(-1)^{n}x^{n},\qquad x\in(-1,1); \tag{9.3.9} $$

$\alpha=-\frac{1}{2}$ 时

$$ \frac{1}{\sqrt{1+x}}=\sum_{n=0}^{\infty}(-1)^{n}\frac{\mathrm{C}_{2n}^{n}}{4^{n}}x^{n},\qquad x\in(-1,1]. \tag{9.3.10} $$

左端在 $x=-1$ 的右极限不存在，故 $x=-1$ 处发散；$x=1$ 处系数 $\frac{\mathrm{C}_{2n}^{n}}{4^n}\leqslant\frac{1}{\sqrt{2(n+1)}}$，由 Dirichlet 判别法收敛。

#### 指数函数的幂级数展开 @158

**命题 (指数函数的展开)** @159

$$ \mathrm{e}^{x}=\sum_{n=0}^{\infty}\frac{x^{n}}{n!},\qquad \forall x\in\mathbb{R}. \tag{9.3.11} $$

即第三章的 (3.2.14) 式；$a>0$ 时 $a^x$ 在点 $x_0$ 的幂级数展开可由上式轻易得到。

#### 三角函数的幂级数展开 @159

**命题 (正弦与余弦的展开)** @159

$$ \sin x=\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n+1)!}x^{2n+1},\qquad \cos x=\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n)!}x^{2n},\qquad \forall x\in\mathbb{R}, \tag{9.3.12} $$

即第四章 §4 给出的 (4.4.14) 式。

**定义 (复三角函数与 Euler 公式)** @159

$$ \sin z=\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n+1)!}z^{2n+1},\qquad \cos z=\sum_{n=0}^{\infty}\frac{(-1)^{n}}{(2n)!}z^{2n},\qquad \forall z\in\mathbb{C}, \tag{9.3.13} $$

由此 Euler 公式对复数成立：

$$ \mathrm{e}^{\mathrm{i}z}=\cos z+\mathrm{i}\sin z,\qquad \forall z\in\mathbb{C}. \tag{9.3.14} $$

**注 (其他三角函数的展开)** @159

正切、余切、正割、余割的展开式及其收敛域都不易确定；系数可用递推公式（参见例 6.6.1），也可用 Bernoulli（伯努利）多项式求得。

#### 对数函数的幂级数展开 @159

**命题 (对数函数的展开)** @160

对 $\frac{1}{1+t}$ 的展开逐项积分得

$$ \ln(1+x)=\sum_{n=0}^{\infty}\frac{(-1)^{n}}{n+1}x^{n+1},\qquad \forall x\in(-1,1]. \tag{9.3.15} $$

因 $\sum\limits_{n=0}^{\infty}\frac{(-1)^{n}}{n+1}$ 收敛，由 Abel 第二定理可把等式延拓到 $x=1$。

#### 反三角函数的幂级数展开 @160

**命题 (反正切与反正弦的展开)** @160

对 $x\in(-1,1)$，把 $\frac{1}{1+t^2}$、$\frac{1}{\sqrt{1-t^2}}$ 的展开逐项积分，再由右端在端点收敛，得

$$ \arctan x=\sum_{n=0}^{\infty}\frac{(-1)^{n}x^{2n+1}}{2n+1},\qquad \forall x\in[-1,1]; \tag{9.3.16} $$

$$ \arcsin x=\sum_{n=0}^{\infty}\frac{\mathrm{C}_{2n}^{n}}{4^{n}(2n+1)}x^{2n+1},\qquad \forall x\in[-1,1]. \tag{9.3.17} $$

后者的收敛性可由 Stirling 公式 $\lim\limits_{n\to+\infty}n^{\frac32}\frac{\mathrm{C}_{2n}^{n}}{4^{n}(2n+1)}=\frac{1}{2\sqrt{\pi}}$ 或 Raabe 判别法得到。

**例 9.3.1 ($\mathrm{e}^{2x}\sin x$ 的 Maclaurin 级数)** @160

题面为将 $\mathrm{e}^{2x}\sin x$ 展开，解答却按 $\mathrm{e}^{x}\sin 2x=\operatorname{Im}\mathrm{e}^{(1+2\mathrm{i})x}$ 计算：由 $\mathrm{e}^{(1+2\mathrm{i})x}$ 的展开取虚部得

$$ \mathrm{e}^{x}\sin 2x=\sum_{n=0}^{\infty}\frac{5^{\frac{n}{2}}\sin\left(n\arctan 2\right)}{n!}x^{n},\qquad \forall x\in\mathbb{R}, $$

书中写作 $\sin\left(n\arcsin\frac{2\sqrt5}{5}\right)$（因 $\arctan2=\arcsin\frac{2}{\sqrt5}$）。方法：把 $\mathrm{e}^{ax}\sin bx$ 视为复指数展开的虚部。

**例 9.3.2 ($\frac{x}{(1-2x)^2}$ 的 Maclaurin 级数)** @160

以 $t=2x$ 代换，用 $\left(\sum\limits_{n=0}^{\infty}t^{n}\right)'=\sum\limits_{n=0}^{\infty}(n+1)t^{n}$ 得

$$ \frac{x}{(1-2x)^{2}}=\sum_{n=0}^{\infty}2^{n}(n+1)x^{n+1},\qquad \forall x\in\left(-\frac12,\frac12\right). $$

方法：先求导后乘以 $x$，再用幂级数在收敛域内可逐项求导。

**例 9.3.3 ($\frac{x^2+3}{x^2-3x-4}$ 的 Maclaurin 级数)** @161

先化最简分式 $\frac{x^2+3}{(x-4)(x+1)}=1+\frac{19}{5(x-4)}-\frac{4}{5(x+1)}$，再分别用 $\frac{1}{1-x/4}$、$\frac{1}{1+x}$ 的展开，得

$$ \frac{x^{2}+3}{x^{2}-3x-4}=-\frac34-\sum_{n=1}^{\infty}\left(\frac{19}{20\cdot4^{n}}+\frac{4\cdot(-1)^{n}}{5}\right)x^{n},\qquad |x|<1. $$

方法：有理函数先分解为部分分式，收敛域取两展开式收敛域之交。

**例 9.3.4 ($\frac{1}{1+x+x^2}$ 的 Maclaurin 级数)** @161

法 I 在复数域上分解 $\frac{1}{1+x+x^2}=\frac{1}{(x+\frac{1+\mathrm{i}\sqrt3}{2})(x+\frac{1-\mathrm{i}\sqrt3}{2})}$ 后展开；法 II 用待定系数法，由 $1=(1+x+x^2)\sum a_nx^n$ 得 $a_0=1,a_1=-1,a_{n+2}=-a_n-a_{n+1}$；法 III 直接用 $\frac{1-x}{1-x^3}$。三者给出

$$ \frac{1}{1+x+x^{2}}=\sum_{n=0}^{\infty}x^{3n}-\sum_{n=0}^{\infty}x^{3n+1},\qquad \forall x\in(-1,1). $$

#### 复数域内幂级数的非切向极限 @162

**定理 9.3.5 (非切向极限)** @162

设 $\sum\limits_{n=0}^{\infty}c_nz^{n}$ 在点 $z_0\neq0$ 收敛，则对任何 $\beta\in(0,1)$，非切向极限

$$ \lim_{\substack{z\to z_0\\ z\in D_\beta(z_0)}}\sum_{n=0}^{\infty}c_nz^{n}=\sum_{n=0}^{\infty}c_nz_0^{n}, $$

其中 $D_\beta(z_0)=\left\{z\in\mathbb{C}\ \middle|\ 2\beta|z_0||z-z_0|\leqslant|z_0|^2+|z-z_0|^2-|z|^2,\ |z|<|z_0|\right\}$ 是以 $z_0$ 为顶点、半顶角 $\arccos\beta$ 的圆内锥形区域（图 9.1）。

**注 (系数的积分表示)** @163

设 $\sum\limits_{n=0}^{\infty}c_nz^{n}$ 的收敛半径为 $R>0$，和函数为 $S(z)$。固定 $r\in(0,R)$，$\sum\limits_{n=0}^{\infty}c_nr^{n}\mathrm{e}^{\mathrm{i}n\theta}$ 关于 $\theta\in[0,2\pi]$ 一致收敛，逐项积分得

$$ c_n=\frac{1}{2\pi r^{n}}\int_0^{2\pi}\mathrm{e}^{-\mathrm{i}n\theta}S(r\mathrm{e}^{\mathrm{i}\theta})\,\mathrm{d}\theta,\qquad \forall n\geqslant0. \tag{9.3.18} $$

#### 解析函数 @163

**定义 9.3.2 (复解析函数)** @163

设 $D$ 是复平面 $\mathbb{C}$ 中的区域，$f:D\to\mathbb{C}$。若在点 $z_0\in D$ 存在 $\delta>0$，使 $f$ 在 $B_\delta(z_0)=\{z\in\mathbb{C}\mid|z-z_0|<\delta\}$ 内等于某个幂级数 $\sum\limits_{n=0}^{\infty}c_n(z-z_0)^{n}$，则称 $f$ 在点 $z_0$ 复解析；若 $f$ 在 $D$ 中每点复解析，则称 $f$ 为 $D$ 内的复解析函数。

**注 (实解析函数与高维情形)** @164

开区间 $I$ 内的实函数若在 $I$ 内每点可展开成幂级数，称为 $I$ 内的实解析函数；高维情形要求对每个 $x_0\in\Omega$ 存在 $\delta>0$ 使

$$ f(x)=\sum_{k=0}^{\infty}\sum_{|\alpha|=k}a_\alpha(x-x_0)^{\alpha},\qquad \forall |x-x_0|<\delta, \tag{9.3.19} $$

则称 $f$ 为区域 $\Omega\subseteq\mathbb{R}^n$ 内的实解析函数。解析函数必为 $C^\infty$ 函数，反之不然（例如 $C_c^\infty$ 函数）。

**定理 9.3.6 (幂级数在收敛域内解析)** @164

设 $R>0$，

$$ f(z)=\sum_{n=0}^{\infty}c_nz^{n},\qquad \forall |z|<R, \tag{9.3.20} $$

则对任何 $|z_0|<R$，

$$ f(z)=\sum_{n=0}^{\infty}b_n(z-z_0)^{n},\qquad \forall |z-z_0|<R-|z_0|, \tag{9.3.21} $$

其中

$$ b_n=\frac{f^{(n)}(z_0)}{n!}=\sum_{k=n}^{\infty}\mathrm{C}_{k}^{n}c_kz_0^{k-n},\qquad n\geqslant0. \tag{9.3.22} $$

即幂级数在收敛域内每点可重新展开，故在收敛域内解析。

**定理 9.3.7 (解析函数的唯一性)** @165

设 $f$ 在复区域 $D$ 内解析，且 $f$ 的零点有聚点 $z_0\in D$，则 $f$ 在 $D$ 内恒为零。证明由 $c_0=c_1=\cdots=0$ 得 $f$ 在 $z_0$ 某邻域为零，再取 $E=(f^{-1}(0))^\circ$ 用连通性。

**例 9.3.5 ($\sin\frac{1}{1-x}$ 的零点聚点)** @165

$f(x)=\sin\frac{1}{1-x}$ 在 $(-1,1)$ 内解析（可展开成幂级数），其零点 $1-\frac{1}{k\pi}$ 以 $1$ 为聚点，而 $f$ 不恒为零。这说明定理 9.3.7 中“聚点在区域内”不能减弱为“聚点在收敛域边界”。

**定义 (解析延拓)** @166

设 $f,g$ 分别是复区域 $D,D_0$ 内的解析函数，$D\subset D_0$，且 $g|_{D}=f$，则称 $g$ 为 $f$ 的解析延拓。类似地可定义实解析函数沿区间或复区域的解析延拓。一个区域内解析函数的解析延拓的最大复区域及相应函数存在且唯一。

**注 (Riemann $\zeta$ 函数的解析延拓)** @166

对 $\operatorname{Re}z>1$ 定义 $\zeta(z)=\sum\limits_{n=1}^{\infty}\frac{1}{n^{z}}$，该级数在 $\operatorname{Re}z\leqslant1$ 时发散，但 $\zeta$ 可解析延拓到 $\mathbb{C}\setminus\{1\}$ 上。

#### 复导数 @166

**定义 (复导数与复可导)** @166

对复区域 $D$ 上的复函数 $f:D\to\mathbb{C}$，定义其复导数为

$$ f'(z)=\lim_{\substack{w\to z\\ w\in D}}\frac{f(w)-f(z)}{w-z}, $$

若该极限存在，则称 $f$ 在点 $z$ 复可导。复导数满足与实导数形式相同的和、差、积、商公式与链式法则。

**注 (Cauchy–Riemann 条件)** @167

把 $f$ 看作 $(x,y)$ 的二元函数，$f$ 在 $z_0=x_0+y_0\mathrm{i}$ 复可导等价于 $f$ 在 $(x_0,y_0)$ 可微且

$$ \frac{\partial f}{\partial y}(z_0)=\mathrm{i}\frac{\partial f}{\partial x}(z_0). \tag{9.3.23} $$

记 $f=u+\mathrm{i}v$，则 (9.3.23) 即

$$ u_x(x_0,y_0)=v_y(x_0,y_0),\qquad u_y(x_0,y_0)=-v_x(x_0,y_0), \tag{9.3.24} $$

称为 Cauchy–Riemann 条件，此时 $f'(z_0)=\frac{\partial f}{\partial x}(z_0)=u_x+\mathrm{i}v_x$。

**定理 9.3.8 (复解析函数的复可导性)** @167

设 $\delta>0$，

$$ f(z)=\sum_{n=0}^{\infty}c_n(z-z_0)^{n},\qquad \forall |z-z_0|<\delta, \tag{9.3.25} $$

则

$$ f'(z)=\sum_{n=1}^{\infty}nc_n(z-z_0)^{n-1},\qquad \forall |z-z_0|<\delta. \tag{9.3.26} $$

特别地，复解析函数在收敛域内有任意阶复导数。

#### 函数幂级数展开的收敛半径 @167

**定理 9.3.9 (收敛半径不小于解析圆盘半径)** @167

设 $\delta>0$，$f$ 在复圆盘 $B_\delta(z_0)=\{z\in\mathbb{C}\mid|z-z_0|<\delta\}$ 内解析，则 $f$ 在点 $z_0$ 的幂级数展开式的收敛半径不小于 $\delta$，且在 $B_\delta(z_0)$ 内等于 $f$。

**注 (收敛半径的几何意义)** @168

设 $f$ 在 $z_0$ 解析、Taylor 展开半径为 $R\in(0,+\infty]$。一方面 $f$ 可解析延拓到 $\{|z-z_0|<R\}$；另一方面若 $f$ 能解析延拓到 $\{|z-z_0|<r\}$，则 $R\geqslant r$。故 $R$ 是 $f$ 的最大解析延拓区域 $D$ 所含以 $z_0$ 为心的开圆盘的最大半径。

**例 9.3.6 ($\frac{1}{1+x^2}$ 的收敛半径)** @168

$f(x)=\frac{1}{1+x^2}$ 在整个 $\mathbb{R}$ 上实解析，但 Maclaurin 级数收敛半径为 $1$：其最大解析延拓区域为 $\mathbb{C}\setminus\{\mathrm{i},-\mathrm{i}\}$，含 $0$ 的最大圆盘是 $\{|z|<1\}$。在 $x=\frac12$ 处的 Taylor 级数收敛半径为

$$ \min\left\{\left|\mathrm{i}-\frac12\right|,\left|-\mathrm{i}-\frac12\right|\right\}=\frac{\sqrt5}{2}. $$

**例 9.3.7 ($\tan x$ 的收敛半径)** @169

由 $\tan x=\frac{\mathrm{e}^{\mathrm{i}x}-\mathrm{e}^{-\mathrm{i}x}}{\mathrm{i}(\mathrm{e}^{\mathrm{i}x}+\mathrm{e}^{-\mathrm{i}x})}=\frac{\mathrm{e}^{2\mathrm{i}x}-1}{\mathrm{i}(\mathrm{e}^{2\mathrm{i}x}+1)}\ \left(|x|<\frac{\pi}{2}\right)$ 可见其最大解析延拓区域为 $\mathbb{C}\setminus\left\{k\pi+\frac{\pi}{2}\ \middle|\ k\in\mathbb{Z}\right\}$，故 $\tan x$ 的 Maclaurin 级数收敛半径为 $\frac{\pi}{2}$。

#### 习题（p154–171）

**习题 A-1** @169

举例说明存在幂级数使得其收敛域分别为 $\{0\}$，$(-1,1)$，$[-1,1)$，$(-1,1]$，$[-1,1]$，$(-\infty,+\infty)$。

**习题 A-2** @169

考虑收敛半径为 1 的幂级数 $\sum\limits_{n=0}^{\infty}a_n x^n$。举例或证明：

(1) 是否存在例子使得 $\sum\limits_{n=0}^{\infty}a_n x^n$ 及其形式求导后的级数均在 $[-1,1]$ 上收敛？

(2) 是否存在例子使得 $\sum\limits_{n=0}^{\infty}a_n x^n$ 在 $[-1,1]$ 上收敛，而其形式求导后的级数的收敛域是 $(-1,1]$？

(3) 当 $\sum\limits_{n=0}^{\infty}a_n x^n$ 的收敛域是 $(-1,1]$ 时，使得级数形式求导 $k$ 次后的级数的收敛域依然为 $(-1,1]$，这样的 $k$ 可以有多大？

**习题 A-3** @169

试将以下函数展开成 Maclaurin 级数，并求其收敛域：

(1) $\frac{x^2+x+4}{x^2+3x+2}$；

(2) $\frac{x}{x^2+2x+2}$；

(3) $\frac{1}{x^4+4x^2+4}$；

(4) $e^x\cos x$；

(5) $\int_0^x\frac{e^t-1}{t}\,\mathrm{d}t$；

(6) $\ln\left(x+\sqrt{1+x^2}\right)$。

**习题 A-4** @170

试给出 $\arctan x$ 在点 1 处的 Taylor 展开式及其收敛域。

**习题 A-5** @170

设 $f$ 的 Maclaurin 展开式在点 $x=1$ 处绝对收敛，证明 $f^2$ 的 Maclaurin 展开式在点 $x=-1$ 处绝对收敛。

**习题 A-6** @170

证明：对任何 $n\geqslant1$，$(1-x)^n e^{\frac{1}{1-x}}$ 的 Maclaurin 展开式的收敛半径为 1，但在点 $x=1$ 处发散。

**习题 A-7** @170

考虑 $\frac{1}{1-x}$ 的 Maclaurin 展开式的余项，可得

$$\int_0^x\frac{(n+1)(x-t)^n}{(1-t)^{n+2}}\,\mathrm{d}t=\frac{x^{n+1}}{1-x},\quad x\in[0,1).$$

试利用上式估计 $(1+x)^\alpha$ 的 $n$ 阶 Maclaurin 展开式的余项

$$r_n(x)=\int_0^x(n+1)(x-t)^n\binom{\alpha}{n+1}(1+t)^{\alpha-n-1}\,\mathrm{d}t,\quad x\in(-1,1).$$

进而，证明 $(1+x)^\alpha$ 在 $(-1,1)$ 内可展开成 Maclaurin 级数。

**习题 A-8** @170

设 $\sum\limits_{n=0}^{\infty}a_n x^n$ 的收敛半径大于 1，其和函数为 $f$，满足 $\min\limits_{x\in[-1,1]}|f(x)|\geqslant1$。设 $g=\frac{1}{f}$。依次证明：

(1) 存在常数 $C>0$ 使得

$$\left|\frac{f^{(n)}(x)}{n!}\right|\leqslant\frac{C^n}{(1-|x|)^n},\quad n\geqslant0,\ |x|\leqslant1.$$

(2) 记 $A=C+1$，则

$$\left|\frac{g^{(n)}(x)}{n!}\right|\leqslant\frac{A^{n+1}}{(1-|x|)^n},\quad n\geqslant0,\ |x|\leqslant1.$$

(3) $g$ 在点 0 可以展开成幂级数。

**习题 A-9** @170

设 $R$ 为正实数，若 $f$ 在 $(-R,R)$ 内实解析，其 Maclaurin 展开式的收敛半径是 $r\in(0,R]$。问：在收敛域内，$f$ 的 Maclaurin 展开式是否等于 $f$。

**习题 B-1** @170

举例说明存在收敛半径为 1 的幂级数 $\sum\limits_{n=0}^{\infty}a_n x^n$，它任意次逐项求导后的级数均在点 $x=1$ 处收敛。进一步，证明：此类级数也一定在点 $-1$ 处收敛。

**习题 B-2** @170

举例说明存在收敛半径为 1 的幂级数 $\sum\limits_{n=0}^{\infty}a_n x^n$，它任意次逐项积分后得到的级数均在点 $x=1$ 处发散。进一步，证明：此类级数也一定在点 $-1$ 处发散。

**习题 B-3** @170

设 $x_0\in\left(0,\frac{\pi}{2}\right)$，试考察 $\tan x$ 在点 $x_0$ 处的 Taylor 展开式的收敛半径。

**习题 B-4** @170

对于 Riemann $\zeta$ 函数 $\zeta(x)=\sum\limits_{n=1}^{\infty}\frac{1}{n^x}$。证明：$\zeta$ 在 $(1,+\infty)$ 上实解析。

**习题 B-5** @171

考察是否存在 $n\geqslant1$，使得 $(1-x)^n\sin\frac{1}{1-x}$ 的 Maclaurin 展开式在点 $x=1$ 处收敛。

**习题 B-6** @171

证明：$(a,b)$ 上的实解析函数是一个复区域 $D$ 上的复解析函数在 $(a,b)$ 上的限制。

**习题 B-7** @171

设 $\varphi\in C_c^\infty(\mathbb{R})$ 满足 $\operatorname{supp}\varphi\subseteq[-2,2]$ 以及 $\varphi|_{[-1,1]}=1$。对于实数列 $\{a_k\}_{k=0}^{\infty}$，定义

$$f(x)=\sum_{n=0}^{\infty}\frac{a_n}{n!}\varphi(a_n x)x^n,\quad \forall x\in\mathbb{R}.$$

证明：$f\in C^\infty(\mathbb{R})$，且 $f^{(n)}(0)=a_n$（$\forall n\geqslant0$）。此结果表明任何幂级数都是某个函数的 Taylor 展开式。

### 9.4 幂级数的应用（p172–186）

#### 利用幂级数计算数项级数 @172

**注 (三条常用途径)** @172

把数项级数看作幂级数在一点的特例，常用三条途径：先求导后积分、先积分后求导、求导后得微分方程并求解；第一条可视为第三条的特例。须注意 $x$ 取值范围的变化以及各步成立的理由。

**例 9.4.1 ($\sum(-1)^n/(3n+1)$)** @172

计算 $\sum\limits_{n=0}^{\infty}\frac{(-1)^n}{3n+1}$。取 $f(x)=\sum\limits_{n=0}^{\infty}\frac{(-1)^n}{3n+1}x^{3n+1}$，则 $f'(x)=\frac{1}{1+x^3}$，先求导后积分：

$$ \sum_{n=0}^{\infty}\frac{(-1)^n}{3n+1}=\int_0^1\frac{\mathrm{d}x}{1+x^3}=\frac{\ln 2}{3}+\frac{\pi\sqrt{3}}{9}. $$

**例 9.4.2 ($\sum(2n+1)/2^n$)** @172

计算 $\sum\limits_{n=0}^{\infty}\frac{2n+1}{2^n}$。令 $f(x)=\sum\limits_{n=0}^{\infty}(2n+1)x^{2n}$，先积分得 $\int_0^x f(t)\,\mathrm{d}t=\frac{x}{1-x^2}$，故 $f(x)=\frac{1+x^2}{(1-x^2)^2}$；取 $x=\frac{1}{\sqrt2}$ 知和为 $6$。

**例 9.4.3 ($\sum 1/(2n)!$)** @173

计算 $\sum\limits_{n=0}^{\infty}\frac{1}{(2n)!}$。令 $f(x)=\sum\limits_{n=0}^{\infty}\frac{x^{2n}}{(2n)!}$，则 $f''=f$，结合 $f(0)=1$、$f'(0)=0$ 得 $f(x)=\operatorname{ch}x$，故和为 $\operatorname{ch}1$。

#### 利用幂级数计算近似值 @173

**注 ($\ln 2$ 级数的加速)** @173

由 $\ln(1+x)=\sum\limits_{n=0}^{\infty}\frac{(-1)^n}{n+1}x^{n+1}$ 得 $\ln2=\sum\limits_{n=0}^{\infty}\frac{(-1)^n}{n+1}$，但收敛速度太慢，不宜直接用于计算。改用

$$ \ln\frac{1+x}{1-x}=\sum_{n=0}^{\infty}\frac{2}{2n+1}x^{2n+1},\qquad x\in(-1,1), $$

取 $x=\frac13$ 得 $\ln 2=\sum\limits_{n=0}^{\infty}\frac{2}{(2n+1)3^{2n+1}}$，收敛性大为提高。

**注 (Machin 公式)** @174

利用

$$ \arctan x=\sum_{n=0}^{\infty}\frac{(-1)^n}{2n+1}x^{2n+1},\qquad x\in[-1,1] \tag{9.4.1} $$

得 $\frac{\pi}{4}=\sum\limits_{n=0}^{\infty}\frac{(-1)^n}{2n+1}$，收敛仍太慢。比较 $4\arctan\frac15$、$5\arctan\frac15$、$6\arctan\frac15$ 与 $\arctan1$ 的接近程度，由倍角公式 $\tan\left(2\arctan\frac15\right)=\frac{5}{12}$、$\tan\left(4\arctan\frac15\right)=\frac{120}{119}$，进而 $\tan\left(4\arctan\frac15-\arctan1\right)=\frac{1}{239}$，定出

$$ \frac{\pi}{4}=4\arctan\frac15-\arctan\frac{1}{239}, \tag{9.4.2} $$

即 Machin（梅钦）公式，结合 (9.4.1) 计算 $\pi$ 收敛快得多。迭代此过程又得

$$ \frac{\pi}{4}=8\arctan\frac{1}{10}-\arctan\frac{1}{239}-4\arctan\frac{1}{515}. \tag{9.4.3} $$

**注 (Ramanujan、Chudnovsky 与 BBP 公式)** @175

Ramanujan 于 1914 年给出

$$ \frac{1}{\pi}=\frac{2\sqrt2}{99^2}\sum_{n=0}^{\infty}\frac{(4n)!}{(n!)^4}\frac{26390n+1103}{396^{4n}}, \tag{9.4.4} $$

首项即给出 $\pi\approx3.1415927$，其后每项约增加 $8$ 位有效数字。Chudnovsky 兄弟改进为

$$ \frac{1}{\pi}=\frac{1}{426880\sqrt{10005}}\sum_{n=0}^{\infty}\frac{(6n)!}{(3n)!(n!)^3}\frac{545140134n+13591409}{(-640320)^{3n}}, \tag{9.4.5} $$

每项约增加 $14$ 位有效数字。Bailey、Borwein、Plouffe（1995）的 BBP 公式为

$$ \pi=\sum_{n=0}^{\infty}\frac{1}{16^n}\left(\frac{4}{8n+1}-\frac{2}{8n+4}-\frac{1}{8n+5}-\frac{1}{8n+6}\right), \tag{9.4.6} $$

可在 $16$ 进制下直接算出 $\pi$ 某一定位上的数字；Bellard（1997）又给出比 BBP 快 $40\%$ 的公式。这些公式可由广义超几何函数得到。

#### 幂级数与三角级数 @175

**注 (三角级数的复形式)** @176

由 Euler 公式，三角级数 $\frac{a_0}{2}+\sum\limits_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)$ 可化为复形式的幂级数

$$ \frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\frac{\mathrm{e}^{\mathrm{i}nx}+\mathrm{e}^{-\mathrm{i}nx}}{2}+b_n\frac{\mathrm{e}^{\mathrm{i}nx}-\mathrm{e}^{-\mathrm{i}nx}}{2\mathrm{i}}\right), $$

故可用幂级数研究三角级数。但所关心的常是相应幂级数收敛域的边界点，此时 Fourier 分析更有效。

**例 9.4.4 ($\sum\sin nx/n$ 等)** @176

计算 $\sum\limits_{n=1}^{\infty}\frac{\sin nx}{n}$、$\sum\limits_{n=1}^{\infty}\frac{\cos nx}{n}$ 与 $\sum\limits_{n=1}^{\infty}\frac{\cos nx}{n^2}$。固定 $x\in(0,2\pi)$，由 Dirichlet 判别法 $\sum\limits_{n=1}^{\infty}\frac{\mathrm{e}^{\mathrm{i}nx}}{n}$ 收敛，再用 Abel 定理化为积分 $\int_0^1\frac{\mathrm{e}^{\mathrm{i}x}}{1-t\mathrm{e}^{\mathrm{i}x}}\,\mathrm{d}t=-\ln\left(2\sin\frac{x}{2}\right)+\frac{\mathrm{i}(\pi-x)}{2}$，得

$$ \sum_{n=1}^{\infty}\frac{\sin nx}{n}=\frac{\pi-x}{2},\qquad \sum_{n=1}^{\infty}\frac{\cos nx}{n}=-\ln\left(2\sin\frac{x}{2}\right),\qquad x\in(0,2\pi). $$

对前式积分并利用端点处的连续性，得 $\sum\limits_{n=1}^{\infty}\frac{\cos nx+(-1)^{n-1}}{n^2}=\frac{(x-\pi)^2}{4}$（$x\in[0,2\pi]$），再积分得 $\sum\limits_{n=1}^{\infty}\frac{(-1)^{n-1}}{n^2}=\frac{\pi^2}{12}$，从而

$$ \sum_{n=1}^{\infty}\frac{\cos nx}{n^2}=\frac{\pi^2}{6}-\frac{x(2\pi-x)}{4},\qquad x\in[0,2\pi]. \tag{9.4.13} $$

**例 9.4.5 ($\sum\sin nx/n!$)** @177

计算 $\sum\limits_{n=1}^{\infty}\frac{\sin nx}{n!}$ 与 $\sum\limits_{n=0}^{\infty}\frac{\cos nx}{n!}$。取虚部、实部即得 $\sum\limits_{n=1}^{\infty}\frac{\sin nx}{n!}=\operatorname{Im}\mathrm{e}^{\mathrm{e}^{\mathrm{i}x}}=\mathrm{e}^{\cos x}\sin(\sin x)$，$\sum\limits_{n=0}^{\infty}\frac{\cos nx}{n!}=\operatorname{Re}\mathrm{e}^{\mathrm{e}^{\mathrm{i}x}}=\mathrm{e}^{\cos x}\cos(\sin x)$，$x\in\mathbb{R}$。若限于实范围，则归结为求解 $f'=g\cos x-f\sin x$、$g'=-f\cos x-g\sin x$，较为复杂。

#### Abel 和, Cesàro 和 @177

**定义 (Cesàro 可和与 Cesàro 和)** @178

对级数 $\sum\limits_{n=0}^{\infty}a_n$，记 $S_n=\sum\limits_{k=0}^{n}a_k$，$\sigma_n=\frac{1}{n+1}\sum\limits_{j=0}^{n}S_j$（$n\geqslant0$）。若

$$ \lim_{n\to+\infty}\frac{1}{n+1}\sum_{k=0}^{n}S_k=S \tag{9.4.14} $$

成立，则称 $\sum\limits_{n=0}^{\infty}a_n$ Cesàro 可和，$S$ 称为它的 Cesàro 和。$\sum\limits_{n=0}^{\infty}(-1)^n$ Cesàro 可和却不收敛，故级数收敛严格强于 Cesàro 可和。

**定义 ((C,k) 可和)** @178

由 Cesàro 可和可得 $\lim\limits_{n\to+\infty}\frac{\sum_{j=0}^{n}(j+1)\sigma_j}{\sum_{j=0}^{n}(j+1)}$ 存在，即 $\lim\limits_{n\to+\infty}\frac{\sum_{j=0}^{n}(n+1-j)S_j}{\mathrm{C}_{n+2}^{2}}$ 存在，此时称级数 (C,2) 可和。一般地，若

$$ \lim_{n\to+\infty}\frac{\sum_{j=0}^{n}\mathrm{C}_{n+k-1-j}^{k-1}S_j}{\mathrm{C}_{n+k}^{k}} $$

存在，则称级数 (C,$k$) 可和；Cesàro 可和即 (C,1) 可和。以上求和方法统称 Cesàro 求和法。

**定义 (Abel 可和与 Abel 和)** @178

若 $\sum\limits_{n=0}^{\infty}a_n$ 收敛到 $S$，由 Abel 定理 $\lim\limits_{x\to1^-}\sum\limits_{n=0}^{\infty}a_nx^n=S$。一般地，若

$$ \lim_{x\to1^-}\sum_{n=0}^{\infty}a_nx^n=S \tag{9.4.15} $$

成立，则称 $\sum\limits_{n=0}^{\infty}a_n$ 是 Abel 可和的，$S$ 称为它的 Abel 和。$\sum\limits_{n=0}^{\infty}(-1)^n$ Abel 可和，故级数收敛也严格强于 Abel 可和。

**定理 9.4.1 (Cesàro 可和蕴含 Abel 可和)** @178

设 $\sum\limits_{n=0}^{\infty}a_n$ Cesàro 可和，则它必 Abel 可和，且其 Abel 和等于 Cesàro 和。

**注 (两种可和的强弱与 Tauber 型定理)** @179

$\sum\limits_{n=0}^{\infty}a_n$ Cesàro 可和时 $\left\{\frac{a_n}{n+1}\right\}$ 必有界；而对 $\frac{1}{1+x}=\sum\limits_{n=0}^{\infty}(-1)^nx^n$ 多次求导，可得 $\left\{\frac{a_n}{n+1}\right\}$ 无界却 Abel 可和的级数。因此 Cesàro 可和严格强于 Abel 可和。在一定条件下由 Abel 可和推出 Cesàro 可和（或收敛）的结果，称为 Tauber（陶伯）型定理。

**注 (Cauchy 乘积的经典结果)** @179

$\sum\limits_{n=0}^{\infty}a_n$ 与 $\sum\limits_{n=0}^{\infty}b_n$ 均绝对收敛时，其 Cauchy 乘积 $\sum\limits_{n=0}^{\infty}c_n$ 也绝对收敛且 $\sum a_n\sum b_n=\sum c_n$；由 Mertens（梅尔滕斯）定理，两者均收敛且其一绝对收敛时亦然。但 $\frac{1}{\sqrt{1+x}}$ 的 Maclaurin 级数在 $x=1$ 收敛，而 $\frac{1}{1+x}$ 的在 $x=1$ 发散，可见两个条件收敛级数的 Cauchy 乘积不一定收敛。

**定理 9.4.2 (Cesàro 定理)** @179

设 $\sum\limits_{n=0}^{\infty}a_n$、$\sum\limits_{n=0}^{\infty}b_n$ 分别收敛到 $A$ 与 $B$，$c_n=\sum\limits_{k=0}^{n}a_kb_{n-k}$，则其 Cauchy 乘积 $\sum\limits_{n=0}^{\infty}c_n$ Cesàro 可和，且和为 $AB$。

**定理 9.4.3 (Cauchy 乘积的收敛性)** @180

设 $\sum\limits_{n=0}^{\infty}a_n$、$\sum\limits_{n=0}^{\infty}b_n$ 以及它们的 Cauchy 乘积 $\sum\limits_{n=0}^{\infty}c_n$ 均收敛，则

$$ \sum_{n=0}^{\infty}a_n\sum_{n=0}^{\infty}b_n=\sum_{n=0}^{\infty}c_n. \tag{9.4.16} $$

**定理 9.4.4 (Abel 可和级数的 Cauchy 乘积)** @180

设 $\sum\limits_{n=0}^{\infty}a_n$ 与 $\sum\limits_{n=0}^{\infty}b_n$ 均 Abel 可和，Abel 和分别为 $A$ 与 $B$，则它们的 Cauchy 乘积也 Abel 可和，且 Abel 和为 $AB$。

#### 母函数 @180

**定义 (母函数)** @180

对数列 $\{a_n\}_{n=0}^{\infty}$，称幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 为该数列的母函数，又称生成函数。利用母函数研究数列是很有用的方法。

**例 9.4.6 (线性递推的通项)** @180

设 $a_0=1$，$a_1=2$，$a_{n+2}=3a_{n+1}+4a_n$（$n\geqslant0$），求 $\{a_n\}$ 的通项。令 $S(x)=\sum\limits_{n=0}^{\infty}a_nx^n$，由 $\sum\limits_{n=0}^{\infty}(a_{n+2}-3a_{n+1}-4a_n)x^{n+2}=0$ 得 $(1-3x-4x^2)S(x)=1-x$，故

$$ S(x)=\frac{1-x}{(1+x)(1-4x)}=\frac{2}{5(1+x)}+\frac{3}{5(1-4x)},\qquad a_n=\frac{3\cdot4^n+2\cdot(-1)^n}{5}. $$

**例 9.4.7 (变系数递推与阶的估计)** @181

设 $a_0=0$，$a_1=\frac23$，$a_{n+1}=\frac{2}{3n}a_n+a_{n-1}$（$n\geqslant1$），考察 $a_n$ 的阶。归纳可得 $\frac49\leqslant a_n\leqslant n$，故 $S(x)=\sum\limits_{n=1}^{\infty}a_nx^{n-1}$ 在 $(-1,1)$ 内有定义，且 $\left((1-x^2)S(x)\right)'=\frac23S(x)$，结合 $S(0)=\frac23$ 解得

$$ S(x)=\frac{2}{3}(1+x)^{-\frac23}(1-x)^{-\frac43}. \tag{9.4.17} $$

进一步用 Euler 积分得 $a_n=\frac{n}{\Gamma\left(\frac23\right)\Gamma\left(\frac13\right)}\int_{-1}^{1}\sqrt[3]{\frac{1+s}{1-s}}\,s^{n-1}\,\mathrm{d}s$，从而 $a_n\sim\frac{\sqrt[3]{2}\,n^{\frac13}}{\Gamma\left(\frac13\right)}$（$n\to+\infty$）；这两步的证明留作习题。

#### Bernoulli 多项式 @182

**定义 (Bernoulli 多项式与 Bernoulli 数)** @183

由

$$ \frac{t\mathrm{e}^{xt}}{\mathrm{e}^t-1}=\sum_{k=0}^{\infty}B_k(x)\frac{t^k}{k!},\qquad |t|<2\pi \tag{9.4.20} $$

确定的 $B_k$ 是多项式，称为 Bernoulli 多项式；$b_k\equiv B_k(0)$ 称为 Bernoulli 数（第一 Bernoulli 数），其中 $b_1=-\frac12$。

**命题 (幂和公式)** @183

记 $S_k(n)=\sum\limits_{j=1}^{n-1}j^k$（$n\geqslant2$，$k\geqslant0$），则 $S_k(n)=\frac{B_{k+1}(n)-B_{k+1}(1)}{k+1}$；又 $k\neq1$ 时 $B_k(1)=b_k$，故

$$ 1^k+2^k+\cdots+(n-1)^k=\frac{1}{k+1}\sum_{j=0}^{k}\mathrm{C}_{k+1}^{j}b_jn^{k+1-j},\qquad \forall k\geqslant1. \tag{9.4.24} $$

**命题 (Bernoulli 多项式的显式形式)** @183

将 $\frac{t}{\mathrm{e}^t-1}$ 与 $\mathrm{e}^{xt}$ 的展开式作 Cauchy 乘积，得

$$ B_k(x)=\sum_{j=0}^{k}\mathrm{C}_{k}^{j}b_jx^{k-j}. \tag{9.4.23} $$

**注 9.4.1 (第二 Bernoulli 数)** @183

若改用第二 Bernoulli 数，即取 $b_1=\frac12$ 而其余 $b_k$ 不变，则幂和公式成为

$$ 1+2^k+\cdots+n^k=\frac{1}{k+1}\sum_{j=0}^{k}\mathrm{C}_{k+1}^{j}b_jn^{k+1-j}. \tag{9.4.25} $$

#### 幂级数的抽象应用 @183

**注 (矩阵指数与抽象算子)** @183

利用 $\mathrm{e}^x=\sum\limits_{k=0}^{\infty}\frac{x^k}{k!}$，对 $n$ 阶方阵 $A$ 以 $\sum\limits_{k=0}^{\infty}\frac{A^k}{k!}$ 定义 $\mathrm{e}^A$，得 $n$ 阶齐次线性方程组 $\boldsymbol{x}'(t)=A\boldsymbol{x}(t)$ 的通解 $\boldsymbol{x}(t)=\mathrm{e}^{tA}\boldsymbol{\xi}$。类似地，函数的幂级数展开式可用于抽象算子，矩阵是其中的典型例子。

**命题 (矩阵的逆与分数幂)** @184

设 $A$ 为 $n$ 阶方阵且 $\|A\|<1$，则 $(I-A)^{-1}=\sum\limits_{k=0}^{\infty}A^k$；对 $\alpha\in\mathbb{R}$ 可定义

$$ (I-A)^{\alpha}=\sum_{k=0}^{\infty}(-1)^k\binom{\alpha}{k}A^k, \tag{9.4.27} $$

并由绝对收敛级数的 Cauchy 乘积性质得 $\left((I-A)^{\alpha}\right)^{k}=(I-A)^{k\alpha}$。若 $A(\cdot)\in C^k([a,b];\mathbb{R}^{n\times n})$ 且 $\|A(x)\|<1$，则 $(I-A(\cdot))^{\alpha}\in C^k$。

**命题 (正定矩阵的分数幂)** @184

设 $A$ 正定对称，最大、最小特征值为 $\Lambda$ 与 $\lambda>0$，则 $\left\|I-\frac{A}{\Lambda}\right\|=1-\frac{\lambda}{\Lambda}<1$，从而

$$ A^{\alpha}=\Lambda^{\alpha}\sum_{k=0}^{\infty}(-1)^k\binom{\alpha}{k}\left(I-\frac{A}{\Lambda}\right)^{k}. \tag{9.4.28} $$

故当 $A(\cdot)$ 是 $[a,b]$ 上取正定矩阵值的 $C^k$ 函数时，$A^{\alpha}(\cdot)$ 也是取正定矩阵值的 $C^k$ 函数。

#### 习题（p172–186）

**习题 A-1** @184

利用幂级数计算级数 $\sum\limits_{n=1}^{\infty}\frac{1}{(2n-1)(2n+1)(2n+3)}$ 的和。

**习题 A-2** @184

计算 $\sum\limits_{n=0}^{\infty}\frac{(-1)^n}{4n+1}$。

**习题 A-3** @184

计算 $\sum\limits_{n=1}^{\infty}\frac{1}{n^4}$。

**习题 A-4** @184

计算 $\sum\limits_{n=1}^{\infty}\frac{(n+1)H_n}{2^n}$，$\sum\limits_{n=1}^{\infty}\frac{H_n}{2^n}$，$\sum\limits_{n=1}^{\infty}\frac{H_n}{2^n(n+1)}$，其中 $H_n=\sum\limits_{k=1}^{n}\frac{1}{k}$。

**习题 A-5** @184

证明：若级数 $\sum\limits_{n=0}^{\infty}a_n$ Cesàro 可和，则 $\left\{\frac{a_n}{n+1}\right\}$ 有界。

**习题 A-6** @184

举例说明存在 Abel 可和但不 Cesàro 可和的级数。

**习题 A-7** @184

证明 (9.4.7) 式。

**习题 B-1** @185

计算积分

$$\int_0^1\frac{\ln(1+x)}{x}\,\mathrm{d}x.$$

**习题 B-2** @185

试讨论级数 $\sum\limits_{n=0}^{\infty}a_n$ 和 $\sum\limits_{n=0}^{\infty}b_n$ 在各种收敛情形下（绝对收敛，条件收敛，发散），它们的 Cauchy 乘积的收敛情况。并给出证明或反例。

**习题 B-3** @185

（小 $o$ Tauber 定理）设 $\sum\limits_{n=0}^{\infty}a_n$ 的 Abel 和为 $A$。证明：

(1) 若 $\lim\limits_{n\to+\infty}na_n=0$，则 $\sum\limits_{n=0}^{\infty}a_n=A$。

(2) $\sum\limits_{n=0}^{\infty}a_n$ 收敛当且仅当

$$\lim_{n\to+\infty}\frac{a_1+2a_2+\cdots+na_n}{n}=0.$$

**习题 B-4** @185

**Hardy–Littlewood**（哈代-利特尔伍德）定理：设 $S_n\geqslant0$，$\lim\limits_{x\to1^-}(1-x)\sum\limits_{n=0}^{\infty}S_n x^n=A$，则 $\lim\limits_{n\to+\infty}\frac{1}{n}\sum\limits_{k=0}^{n}S_k=A$。请按以下步骤证明该定理。

(1) 当 $f$ 为多项式时，成立

$$\lim_{x\to1^-}(1-x)\sum_{n=0}^{\infty}S_n x^n f(x^n)=A\int_0^1 f(x)\,\mathrm{d}x.\tag{9.4.29}$$

(2) 对任何 $f\in C[0,1]$，(9.4.29) 式成立。

(3) 对任何分段常值函数 $f$，(9.4.29) 式成立。

(4) 取 $f(x)=\frac{1}{x}\chi_{[\frac{1}{e},1]}(x)$，$x_n=1-\frac{1}{n}$，证明

$$\frac{1}{n}\sum_{k=0}^{n}S_k=(1-x_n)\sum_{k=0}^{\infty}S_k x_n^k f(x_n^k)$$

并结束定理的证明。

**习题 B-5** @185

利用 $\sum\limits_{k=0}^{n}C_{2k}^k C_{2(n-k)}^{n-k}=4^n$ 证明：

$$\sum_{k=0}^{n}\frac{C_{2k}^k C_{2n-2k}^{n-k}}{(2k+1)(2n-2k+1)}=\frac{4^{2(n+1)}}{8(n+1)^2C_{2n+2}^{n+1}}.$$

进一步，计算 $\arcsin^2 x$ 和 $\ln^2\left(x+\sqrt{1+x^2}\right)$ 的 Maclaurin 级数。

**习题 B-6** @185

试计算级数

$$\sum_{n=0}^{\infty}\frac{(2n)!}{2^{2n}(2n+1)(n!)^2}.$$

**习题 B-7** @185

设 $|x|<1$，考虑第一类完全椭圆积分

$$K(x)=\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}\theta}{\sqrt{1-x^2\cos^2\theta}}.$$

依次证明：

(1) 对任何 $x\in(-1,1)$，成立

$$K(x)=\frac{\pi}{2}\sum_{n=0}^{\infty}\frac{(C_{2n}^n)^2x^{2n}}{4^{2n}}.$$

(2) 对任何 $x\in(-1,1)$，$\theta\in[0,2\pi)$，有

$$\frac{1}{|1-xe^{\mathrm{i}\theta}|}=\sum_{k=0}^{\infty}\frac{C_{2k}^k x^k}{4^k}e^{\mathrm{i}k\theta}\sum_{j=0}^{\infty}\frac{C_{2j}^j x^j}{4^j}e^{-\mathrm{i}j\theta}.$$

提示：可先证明两边平方后的等式相等。

(3) 对任何 $x\in[0,1)$，有

$$\frac{1}{1+x}K\left(\frac{2\sqrt{x}}{1+x}\right)=\frac{\pi}{2}\sum_{n=0}^{\infty}\frac{(C_{2n}^n)^2x^{2n}}{4^{2n}}=K(x).$$

**习题 B-8** @186

对于 $a,b>0$，令

$$M(a,b)=\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}\theta}{\sqrt{a^2\cos^2\theta+b^2\sin^2\theta}}.$$

另一方面，令 $a_0=a$，$b_0=b$，并归纳定义 $a_{n+1}=\sqrt{a_nb_n}$，$b_{n+1}=\frac{a_n+b_n}{2}$（$n\geqslant0$）。依次证明：

(1) $\{a_n\}$，$\{b_n\}$ 收敛到同一值，记为 $AGM(a,b)$，我们称之为 $a,b$ 的算术几何平均。

(2) $AGM\left(\sqrt{ab},\frac{a+b}{2}\right)=AGM(a,b)$，$M\left(\sqrt{ab},\frac{a+b}{2}\right)=M(a,b)$。

(3) 成立如下的 **Gauss**（高斯）公式：$AGM(a,b)=\frac{\pi}{2M(a,b)}$。

**习题 B-9** @186

设 $b_k$ 和 $B_k$（$k\geqslant0$）为 Bernoulli 数与 Bernoulli 多项式，$\zeta$ 为 Riemann $\zeta$ 函数。

(1) 利用 $\frac{te^t}{e^t-1}=t+\frac{t}{e^t-1}$，证明：当 $k\neq1$ 时，$B_k(1)=b_k$。另一方面，有 $b_0=1$，$b_1=-\frac{1}{2}$，$B_1(1)=\frac{1}{2}$。

(2) 利用 $\frac{te^{(1-x)t}}{e^t-1}=\frac{-te^{-xt}}{e^{-t}-1}$ 证明对任何 $k\geqslant0$，成立 $B_k(1-x)=(-1)^kB_k(x)$。

(3) 利用 $\frac{-te^{xt}}{e^{-t}-1}=te^{xt}+\frac{te^{xt}}{e^t-1}$ 证明对任何 $k\geqslant1$，成立 $B_k(-x)=(-1)^kB_k(x)+(-1)^kkx^{k-1}$。

(4) 证明对任何 $k\geqslant1$，成立 $b_{2k+1}=0$。

(5) 证明对任何 $k\geqslant0$，

$$B_k\left(\frac{1}{2}-x\right)=(-1)^k\left(\frac{1}{2^{k-1}}B_k(2x)-B_k(x)\right).$$

(6) 证明对任何 $k\geqslant0$，$B_{k+1}'(x)=(k+1)B_k(x)$，进而

$$\int_0^x B_k(s)\,\mathrm{d}s=\frac{B_{k+1}(x)-B_{k+1}}{k+1}.$$

（原书右端第二项作 $B_{k+1}$，未标自变量，疑应为 $B_{k+1}(0)$）

(7) 设 $n\geqslant1$，证明 Euler 公式：

$$\zeta(2n)=(-1)^{n-1}\frac{2^{2n-1}b_{2n}}{(2n)!}\pi^{2n}.$$

提示：对于 $x\in[0,1]$，令 $T_0(x)=0$，

$$T_n(x)=\frac{(-1)^{n-1}}{2(2n)!}B_{2n}(x)-\frac{1}{(2\pi)^{2n}}H_n(2\pi x),\quad \forall n\geqslant1,$$

其中

$$H_n(x)=\sum_{k=1}^{\infty}\frac{\cos kx}{k^{2n}},\quad x\in[0,2\pi],$$

特别地，

$$H_1(x)=\zeta(2)-\frac{\pi x}{2}+\frac{x^2}{4},\quad x\in[0,2\pi].$$

验证 $T_n''(x)=-T_{n-1}(x)$。

**习题 B-10** @186

利用 Bernoulli 数与 Bernoulli 多项式求以下函数的 Maclaurin 级数：

(1) $\tan x$。 (2) $\sec x$。 (3) $\tanh x$。 (4) $x\cot x$（在 $x=0$ 处定义为 1）。

**习题 B-11** @186

对于 $n$ 阶正定矩阵 $A$，证明存在唯一的正定矩阵 $B$，使得 $e^B=A$。

**习题 B-12** @186

是否有 $\delta>0$ 以及 $(0,\delta)$ 上的 $n$ 阶正定矩阵值函数 $Y(\cdot)$，在 $(0,\delta)$ 上满足 $Y(t)<I$，$Y'(t)=(I-Y^2(t))^{\frac{1}{2}}$ 以及 $\lim\limits_{t\to0^+}Y(t)=0$？

**习题 B-13** @186

考察各基本初等函数，思考可以把它们的定义推广到什么样的 $n$ 阶方阵？

### 9.5 常微分方程初值问题解的存在性（p187–196）

#### Picard 迭代 @187

**定理 9.5.1 (一致 Lipschitz 条件下的存在唯一性)** @187

设 $x_0\in\mathbb{R}^n$，$D=[t_0-\eta,t_0+\eta]\times\overline{B_h(x_0)}$，$f:D\to\mathbb{R}^n$ 连续，且 $f(t,x)$ 在 $D$ 上关于 $x$ 满足一致 Lipschitz 条件：

$$|f(t,x)-f(t,y)|\leqslant K|x-y|,\qquad \forall (t,x),(t,y)\in D. \tag{9.5.1}$$

记 $M=\max\limits_{(t,x)\in D}|f(t,x)|$，$\delta=\min\left\{\dfrac{h}{M},\eta\right\}$，则初值问题

$$\begin{cases} x'(t)=f(t,x(t)),\\ x(t_0)=x_0 \end{cases} \tag{9.5.2}$$

在 $[t_0-\delta,t_0+\delta]$ 上存在唯一解。

**构造 (Picard 迭代)** @187

初值问题 (9.5.2) 的解等价于满足积分方程

$$x(t)=x_0+\int_{t_0}^{t}f(s,x(s))\,\mathrm{d}s,\qquad \forall t\in[t_0-\delta,t_0+\delta] \tag{9.5.3}$$

的连续可导函数。对此作 Picard 迭代：

$$\begin{cases} \varphi_0(t)=x_0,\\[2pt] \varphi_{k+1}(t)=x_0+\displaystyle\int_{t_0}^{t}f(s,\varphi_k(s))\,\mathrm{d}s,\quad \forall k\geqslant 0, \end{cases} \tag{9.5.4}$$

则 $\varphi_k\in C^1([t_0-\delta,t_0+\delta];\overline{B_h(x_0)})$，$\{\varphi_k\}$ 一致收敛，其极限即为 (9.5.3) 的解。

**注 9.5.1 (积分方程适用性更广)** @188

积分方程 (9.5.3) 比微分方程 (9.5.2) 有更广的适用性：当 $f$ 关于 $t$ 缺乏连续性时，积分方程仍可能适定，而微分方程在“解处处可导”意义下可能不适定。

**注 9.5.2 (高阶方程化为一阶方程组)** @188

高阶常微分方程（组）可化为等价的一阶常微分方程组。例如 $x'''(t)=f(t,x(t),x'(t),x''(t))$，令 $y_1=x$、$y_2=x'$、$y_3=x''$，即等价地化为

$$\frac{\mathrm{d}}{\mathrm{d}t}\begin{pmatrix} y_1(t)\\ y_2(t)\\ y_3(t)\end{pmatrix}=\begin{pmatrix} y_2(t)\\ y_3(t)\\ f(t,y_1(t),y_2(t),y_3(t))\end{pmatrix}. \tag{9.5.6}$$

#### Arzelà–Ascoli 定理 @188

**定理 9.5.2 (Arzelà–Ascoli 定理)** @189

设 $E\subset\mathbb{R}^n$ 为紧集，函数列 $\{f_k\}$ 在 $E$ 上一致有界，即存在 $M>0$ 使

$$|f_k(x)|\leqslant M,\qquad \forall x\in E,\ k\geqslant 1; \tag{9.5.7}$$

又设 $\{f_k\}$ 在 $E$ 上等度连续，即存在连续模 $\omega$ 使

$$|f_k(x)-f_k(y)|\leqslant\omega(|x-y|),\qquad \forall x,y\in E,\ k\geqslant 1, \tag{9.5.8}$$

则 $\{f_k\}$ 在 $E$ 上有一致收敛的子列。

**引理 9.5.3 (紧集含至多可列稠密子集)** @189

设 $E\subset\mathbb{R}^n$，则存在 $E$ 的至多可列子集 $F$，使得 $E\subset\overline{F}$。

**注 (Arzelà–Ascoli 定理的补充说明)** @190

$\{f_k\}$ 满足一致 Lipschitz 条件时必等度连续；特别当 $E$ 为凸（闭）区域且 $\{\nabla f_k\}$ 一致有界时，$\{f_k\}$ 等度连续。当 $E$ 有界时，定理中 $E$ 为紧集的条件可减弱为 $E$ 有界；定理对向量值函数列亦成立。

#### 非 Lipschitz 条件下初值问题解的存在性 @190

**定理 9.5.4 (非 Lipschitz 条件下的存在性)** @190

设 $x_0\in\mathbb{R}^n$，$D=[t_0-\eta,t_0+\eta]\times\overline{B_h(x_0)}$，$f:D\to\mathbb{R}^n$ 连续（不要求 Lipschitz 条件）。仍记 $M=\max\limits_{(t,x)\in D}|f(t,x)|$，$\delta=\min\left\{\dfrac{h}{M},\eta\right\}$，则方程 (9.5.2) 的解在 $[t_0-\delta,t_0+\delta]$ 上存在。

**注 (解的唯一性可能失效)** @191

当方程右端不满足 Lipschitz 条件时，(9.5.2) 的解可能不唯一：例如方程 $x'=x^{\frac{2}{3}}$ 在初值条件 $x(0)=0$ 下，零点附近的解不唯一。

#### 积分方程的解 @191

**定理 9.5.5 (积分方程解的存在唯一性)** @191

设 $x_0\in\mathbb{R}^n$，$D=[t_0-\eta,t_0+\eta]\times\overline{B_h(x_0)}$，$f:D\to\mathbb{R}^n$，且对任何 $x\in\overline{B_h(x_0)}$，$f(\cdot,x)$ 可测。又设存在 $\psi,\gamma\in L^1[t_0-\eta,t_0+\eta]$ 使

$$|f(t,x)-f(t,y)|\leqslant\psi(t)|x-y|,\qquad \forall x,y\in B_h(x_0),\ t\in[t_0-\eta,t_0+\eta], \tag{9.5.13}$$

$$\sup_{x\in B_h(x_0)}|f(t,x)|\leqslant\gamma(t),\qquad \text{a.e. } t\in[t_0-\eta,t_0+\eta]. \tag{9.5.14}$$

再设 $\delta\in(0,\eta]$ 满足

$$\int_{t_0}^{t_0+\delta}\gamma(t)\,\mathrm{d}t\leqslant h,\qquad \int_{t_0-\delta}^{t_0}\gamma(t)\,\mathrm{d}t\leqslant h, \tag{9.5.15}$$

则积分方程 (9.5.3) 在 $[t_0-\delta,t_0+\delta]$ 上存在唯一解。

**定理 9.5.6 (积分方程解的存在性)** @192

设 $f:D\to\mathbb{R}^n$，对任何 $x$，$f(\cdot,x)$ 可测；对任何 $t$，$f(t,\cdot)$ 连续。若存在 $\gamma\in L^1[t_0-\eta,t_0+\eta]$ 及 $\delta\in(0,\eta]$ 使 (9.5.14) 与 (9.5.15) 成立，则积分方程 (9.5.3) 在 $[t_0-\delta,t_0+\delta]$ 上存在解。

#### 解的延伸 @192

**定义 (解的最大存在区间)** @193

设 $D\subset\mathbb{R}\times\mathbb{R}^n$ 为区域，连续函数 $f:D\to\mathbb{R}^n$ 关于 $x$ 满足局部 Lipschitz 条件，则 (9.5.2) 的解可由此逐步延拓。称使

$$\begin{cases} (t,x(t))\in D,\quad \forall t\in I,\\ \varphi'(t)=f(t,\varphi(t)),\quad \forall t\in I,\\ \varphi(t_0)=x_0 \end{cases}$$

（即 (9.5.20)–(9.5.22)）成立的最大区间 $I$ 为方程 (9.5.2) 解的最大存在区间。由于 $D$ 是开集，它必为开区间 $(\alpha,\beta)$，其中 $\alpha$ 可为 $-\infty$，$\beta$ 可为 $+\infty$。

**定理 9.5.7 (最大存在区间端点的性质)** @193

设 $f$ 为区域 $D\subset\mathbb{R}\times\mathbb{R}^n$ 上的连续函数，且在 $D$ 中关于 $x$ 满足局部 Lipschitz 条件，$(\alpha,\beta)$ 为方程 (9.5.2) 解的最大存在区间。若 $\beta<+\infty$，则

$$\lim_{t\to\beta^-}\min\left\{d_{\partial D}(t,x(t)),\ \frac{1}{|x(t)|}\right\}=0, \tag{9.5.23}$$

其中当 $\partial D=\varnothing$ 时 $d_{\partial D}$ 与 $\dfrac{1}{0}$ 均理解为 $+\infty$。

**注 (最大存在区间为全直线的判别)** @194

若 $\partial D=\varnothing$，即 $D=\mathbb{R}\times\mathbb{R}^n$，则 $\beta=+\infty$，或 $\lim\limits_{t\to\beta^-}|x(t)|=+\infty$。特别地，$\beta=+\infty$ 当且仅当对任何 $T\in[t_0,\beta)$，$x$ 在 $[t_0,T]$ 上有界。因此解的局部有界性是重要课题，Gronwall 不等式在此起关键作用。

**例 9.5.1 (超线性增长导致解在有限时间爆破)** @194

设 $\alpha>1$，求证不存在 $[0,+\infty)$ 上正的、可导的函数 $f$ 满足 $f'(x)\geqslant f^{\alpha}(x)$，$\forall x\in[0,+\infty)$。

方法：注意

$$\left(x+\frac{1}{\alpha-1}f^{1-\alpha}(x)\right)'=1-\frac{f'(x)}{f^{\alpha}(x)}\leqslant 0,$$

故该函数单调不增，于是对一切 $x\geqslant 0$ 有 $x\leqslant\dfrac{1}{\alpha-1}f^{1-\alpha}(0)$，矛盾。

**例 9.5.2 (解的最大存在区间为全直线)** @194

证明初值问题

$$\begin{cases} y'=xy(1-\sin^2 y),\\ y(0)=\dfrac{1}{2} \end{cases} \tag{9.5.24}$$

的解在 $(-\infty,+\infty)$ 上存在唯一。

方法：$f(x,y)=xy(1-\sin^2 y)$ 在 $\mathbb{R}^2$ 上连续且关于 $y$ 满足局部 Lipschitz 条件，故有唯一解，设最大存在区间为 $(\alpha,\beta)$。若某 $x_0$ 处 $y(x_0)>\frac{\pi}{2}$，由介值定理与唯一性得 $y\equiv\frac{\pi}{2}$，与 $y(0)=\frac{1}{2}$ 矛盾，故 $|y|<\frac{\pi}{2}$；若 $\beta<+\infty$，由 (9.5.23) 得 $\lim\limits_{x\to\beta^-}|y(x)|=+\infty$，矛盾。故 $\beta=+\infty$，同理 $\alpha=-\infty$。

#### 习题（p187–196）

**习题 A-1** @195

设 $f\colon\mathbb{R}\times\mathbb{R}^n\to\mathbb{R}^n$ 连续可微。证明：

(1) 设 $a<b<c$。若在 $[a,b]$ 上，$\varphi'(t)=f(t,\varphi(t))$ 且 $\varphi(a)=x_0$，而在 $[b,c]$ 上，$\psi'(t)=f(t,\psi(t))$ 且 $\psi(b)=\varphi(b)$，则

$$x(t)=\begin{cases}\varphi(t), & t\in[a,b],\\ \psi(t), & t\in(b,c]\end{cases}$$

是方程组

$$\begin{cases}x'(t)=f(t,x(t)), & t\in[a,c],\\ x(a)=x_0\end{cases}$$

的解。

(2) 方程组 (9.5.2) 的解的最大存在区间存在，且为开区间。

**习题 A-2** @195

证明方程 $x'(t)=(1-x^2(t))(\cos t^2+\sin x(t))$ 的满足初值条件 $x(0)=0$ 的解的最大存在区间是 $(-\infty,+\infty)$。

**习题 A-3** @195

证明 **Gronwall–Bellman**（格朗沃尔-贝尔曼）不等式：

设 $\alpha\in\mathbb{R}$，而 $\varphi\in C[t_0,T]$，$\psi,\beta\in L^1[t_0,T]$，$\psi$ 非负，满足

$$\varphi(t)\leqslant\alpha+\int_{t_0}^{t}\bigl(\psi(s)\varphi(s)+\beta(s)\bigr)\,\mathrm{d}s,\quad \forall t\in[t_0,T].$$

证明：

$$\varphi(t)\leqslant\alpha e^{\int_{t_0}^{t}\psi(s)\,\mathrm{d}s}+\int_{t_0}^{t}e^{\int_s^t\psi(r)\,\mathrm{d}r}\beta(s)\,\mathrm{d}s,\quad \forall t\in[t_0,T].$$

提示：考虑满足以下等式的函数 $\Phi$：

$$\Phi(t)=\alpha+\int_{t_0}^{t}\bigl(\psi(s)\Phi(s)+\beta(s)\bigr)\,\mathrm{d}s,\quad \forall t\in[t_0,T].$$

**习题 A-4** @195

设 $f\colon\mathbb{R}\times\mathbb{R}^n\to\mathbb{R}^n$ 连续可微，且 $f(t,x)$ 关于 $x$ 满足线性增长条件，即存在常数 $K>0$ 使得

$$|f(t,x)|\leqslant K(|x|+1),\quad \forall(t,x)\in\mathbb{R}\times\mathbb{R}^n.$$

证明：对于任何初值条件，方程 $x'(t)=f(t,x(t))$ 的解的最大存在区间是 $(-\infty,+\infty)$。

**习题 A-5** @195

设 $\delta>0$，$f$ 是 $(-\delta,\delta)$ 内的连续可微函数，满足 $f'(x)=f^4(x)-x^8$ 以及 $f(0)=0$。试证明 $f\in C^\infty(-\delta,\delta)$，并讨论 $f$ 取正负值的情况。进一步，讨论 $f$ 的解析性。

**习题 B-1** @195

构造函数 $f$ 使得方程

$$\begin{cases}x'(t)=f(t,x(t)),\\ x(0)=0\end{cases}$$

的解的最大存在区间为 $(-\infty,1)$，且其解 $x$ 满足

$$\varliminf_{x\to1^-}x(t)=-\infty,\quad \varlimsup_{x\to1^-}x(t)=+\infty.$$

（原书两处极限号下作 $x\to1^-$，函数变量为 $t$）

**习题 B-2** @195

设 $\{f_k\}$ 是 $\mathbb{R}^n$ 的紧子集 $E$ 上的一列一致有界且等度连续的函数列，$f\in C(E)$。证明：若以下条件之一成立，则 $\{f_k\}$ 本身在 $E$ 上一致收敛到 $f$。

(i) $\{f_k\}$ 的任何在 $E$ 上逐点收敛的子列均收敛到 $f$。

(ii) 对于 $\{f_k\}$ 的满足

$$\lim_{j\to+\infty}\int_E f_{k_j}(x)h(x)\,\mathrm{d}x=\int_E g(x)h(x)\,\mathrm{d}x,\quad \forall h\in C(E)$$

的子列 $\{f_{k_j}\}$ 和相应的 $g\in C(E)$，均成立 $g=f$。

**习题 B-3** @196

设 $T>0$，$f\colon[0,T]\times\mathbb{R}^n\to\mathbb{R}^n$ 连续，且 $f_x(t,x)$ 也在 $[0,T]\times\mathbb{R}^n$ 上连续且一致有界。设 $x_0\in\mathbb{R}^n$，记 $x(\cdot;x_0)$ 为方程

$$\begin{cases}x'(t)=f(t,x(t)), & t\in[0,T],\\ x(0)=x_0\end{cases}$$

的解。任取 $e\in S^{n-1}$，证明：当 $\varepsilon\to0^+$ 时，$X_\varepsilon(\cdot;e)=\frac{x(\cdot;x_0+\varepsilon e)-x(\cdot;x_0)}{\varepsilon}$ 在 $[0,T]$ 上一致收敛到方程

$$\begin{cases}X'(t)=f_x(t,x(t;x_0))X(t), & t\in[0,T],\\ X(0)=e\end{cases}$$

的解 $X(\cdot)$。

**习题 B-4** @196

设 $T>0$，$x_0\in\mathbb{R}^n$，$f\colon[0,T]\times\mathbb{R}^n\times\mathbb{R}^m\to\mathbb{R}^n$ 连续，且 $f_x(t,x,u)$，$f_u(t,x,u)$ 也在 $[0,T]\times\mathbb{R}^n\times\mathbb{R}^m$ 上连续且一致有界。设 $\varphi\in C([0,T];\mathbb{R}^m)$，记 $x(\cdot;\varphi)$ 为方程

$$\begin{cases}x'(t)=f(t,x(t),\varphi(t)), & t\in[0,T],\\ x(0)=x_0\end{cases}$$

的解。任取 $\psi\in C([0,T];\mathbb{R}^m)$，证明：当 $\varepsilon\to0^+$ 时，$Y_\varepsilon(\cdot)=\frac{x(\cdot;\varphi+\varepsilon\psi)-x(\cdot;\varphi)}{\varepsilon}$ 在 $[0,T]$ 上一致收敛到方程

$$\begin{cases}Y'(t)=f_x(t,x(t;\varphi),\varphi(t))Y(t)+f_u(t,x(t;\varphi),\varphi(t))\psi(t), & t\in[0,T],\\ Y(0)=0\end{cases}$$

的解 $Y(\cdot)$。

**习题 B-5** @196

试讨论方程 $f'(x)=f^4(x)-x^8$ 在何种初值条件下解的最大存在区间为整个 $\mathbb{R}$。

## 第10章 反常积分与含参变量积分

### 10.1 基于 Riemann 积分的反常积分（p199–215）

**注 (Riemann 积分的两个限制)** @199

定义 Riemann 积分时有两个限制：积分区域有界、被积函数有界。通过极限过程可把积分概念推广到积分区域无界或函数无界的情形，所得积分称反常积分或广义积分；为避免混淆，必要时把 Riemann 积分称常义积分。

**注 (与 Lebesgue 积分的关系)** @199

Lebesgue 积分对区域与被积函数均无有界性限制，故很多基于 Riemann 积分的反常积分在 Lebesgue 意义下不必看作反常积分；但确有反常积分不是 Lebesgue 可积的，仍需作为反常积分对待。本教材前两节基于 Riemann 积分讨论，之后转向 Lebesgue 积分。

**注 (无穷积分与瑕积分)** @199

积分区域无界的反常积分称无穷积分，被积函数无界的反常积分称瑕积分。两类积分（及混合型）性质类似，且可通过简单的变量代换互相转换。

**定义 (瑕点)** @200

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}$，$x_0\in E'$。若 $f$ 在 $x_0$ 的任何一个邻域内无界，即

$$ \lim_{\substack{x\to x_0\\ x\in E}}|f(x)|=+\infty, $$

则称 $x_0$ 为 $f$ 的瑕点。

#### 一元函数的反常积分 @200

**定义 10.1.1 (单一瑕积分)** @200

设 $a$ 是有界区间 $(a,b]$ 上实函数 $f$ 的唯一瑕点，$f\in\mathcal{R}_{loc}(a,b)$。若

$$ L=\lim_{\delta\to0^+}\int_{a+\delta}^{b}f(x)\,\mathrm{d}x $$

存在，则称瑕积分 $\int_a^b f(x)\,\mathrm{d}x$ 收敛（到 $L$），并记

$$ \int_a^b f(x)\,\mathrm{d}x=L; $$

否则称瑕积分 $\int_a^b f(x)\,\mathrm{d}x$ 发散。若上述极限为 $\pm\infty$，则称它发散到 $\pm\infty$。$b$ 为唯一瑕点的情形类似定义。

#### 单一的无穷积分 @200

**定义 10.1.2 (单一无穷积分)** @200

设 $f\in\mathcal{R}_{loc}[a,+\infty)$。若

$$ L=\lim_{A\to+\infty}\int_a^A f(x)\,\mathrm{d}x $$

存在，则称无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛（到 $L$），并记 $\int_a^{+\infty}f=L$；否则称发散；若极限为 $\pm\infty$，则称发散到 $\pm\infty$。类似地可定义 $\int_{-\infty}^{a}f(x)\,\mathrm{d}x$ 的敛散性。讨论无穷积分时不要求 $f$ 在 $[a,+\infty)$ 上有界。

#### 简单的混合型反常积分 @200

**构造 (两端点为瑕点的瑕积分)** @201

设 $f\in\mathcal{R}_{loc}(a,b)$，区间端点 $a,b$ 均为 $f$ 的瑕点。任取 $c\in(a,b)$，定义

$$ \int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x, \tag{10.1.1} $$

其含义是：左端收敛当且仅当右端两个瑕积分都收敛，此时其值为两者之和；该定义与 $c\in(a,b)$ 的选取无关。

**构造 (含一个瑕点的无穷积分)** @201

设 $f\in\mathcal{R}_{loc}(a,+\infty)$，端点 $a$ 为 $f$ 的瑕点。任取 $c\in(a,+\infty)$，定义

$$ \int_a^{+\infty}f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^{+\infty}f(x)\,\mathrm{d}x, \tag{10.1.2} $$

即左端收敛当且仅当瑕积分 $\int_a^c f$ 与无穷积分 $\int_c^{+\infty}f$ 都收敛，其值为两者之和；该定义与 $c$ 的选取无关。

**构造 (瑕点为内点的瑕积分)** @201

设 $f\in\mathcal{R}_{loc}\bigl([a,c)\cup(c,b]\bigr)$，其中 $c\in(a,b)$ 是 $f$ 的瑕点（允许 $f$ 在 $c$ 处无定义），则定义

$$ \int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x. \tag{10.1.3} $$

**构造 (整个实轴上的无穷积分)** @201

设 $f\in\mathcal{R}_{loc}(-\infty,+\infty)$，则定义

$$ \int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=\int_{-\infty}^{0}f(x)\,\mathrm{d}x+\int_0^{+\infty}f(x)\,\mathrm{d}x. \tag{10.1.4} $$

右端积分限中的 $0$ 可换成任何其他实数。

**注 (更一般的反常积分)** @201

容易定义具有有限个瑕点的反常积分；进一步，容易对在任何有界区间中瑕点的聚点个数为有限的情形定义反常积分。本教材不讨论究竟能对多复杂的情形（利用类似方式）定义反常积分。

**注 (“收敛”一词的用法)** @202

反常积分收敛也称该反常积分存在，或称相应的被积函数广义可积。当难以确定有没有瑕点时，为方便起见也约定用收敛表示积分存在：若 $a$ 是 $f$ 在 $[a,b]$ 上唯一可能的瑕点，则无论 $\int_a^b f$ 作为瑕积分收敛还是作为常义积分存在，都说它收敛。这样把常义积分当作反常积分的特例（但并非学界一致的约定）。

#### 反常重积分 @202

**注 (定义反常重积分的困难)** @202

习惯上先按区域上 Riemann 积分的极限定义反常重积分，但这会遇到困难：$n\geqslant2$ 时存在 $\mathbb{R}^n$ 中 Jordan 可测的无界区域 $\Omega$，使对 $\Omega$ 的任何有界子区域 $D$，$\Omega\cap B_1(\mathbf{0})\subseteq D$ 均不成立（图 10.1）；故须对区域加限制 (PB 1)、(PI 1)。又因反常重积分收敛即绝对收敛（定理 10.1.7），它只是 Lebesgue 积分的特例，已无单独研究的必要。

#### 单一的瑕积分 @203

**定义 10.1.3 (多重瑕积分)** @203

设 $n\geqslant2$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的有界区域，$x_0\in\Omega'$，$f:\Omega\to\mathbb{R}$，$x_0$ 为 $f$ 的瑕点，且成立：(PB 1) 对任何 $\delta>0$，存在 Jordan 可测的区域 $D\subset\Omega$，使 $\Omega\setminus B_\delta(x_0)\subseteq D$ 且 $x_0\notin D'$；(PB 2) 对任何 $\delta>0$，$f$ 在 $\Omega\setminus B_\delta(x_0)$ 上 Riemann 可积。记

$$ \rho_D=\inf_{\Omega\setminus B_\delta(x_0)\subseteq D}\delta. $$

若 $L=\lim_{\rho_D\to0^+}\int_D f(x)\,\mathrm{d}x$ 存在，则称瑕积分 $\int_\Omega f(x)\,\mathrm{d}x$ 收敛（到 $L$），并记 $\int_\Omega f(x)\,\mathrm{d}x=L$；否则称发散。

#### 单一的无穷积分 @203

**定义 10.1.4 (多重无穷积分)** @203

设 $n\geqslant2$，$x_0\in\mathbb{R}^n$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的无界区域，$f:\Omega\to\mathbb{R}$，且成立：(PI 1) 对任何 $R>0$，存在 Jordan 可测的有界区域 $D\subset\Omega$，使 $\Omega\cap B_R(x_0)\subseteq D$；(PI 2) 对任何 $R>0$，$f$ 在 $B_R(x_0)\cap\Omega$ 上 Riemann 可积。记

$$ r_D=\sup_{B_R(x_0)\cap\Omega\subseteq D}R. $$

若 $L=\lim_{r_D\to+\infty}\int_D f(x)\,\mathrm{d}x$ 存在，则称无穷积分 $\int_\Omega f(x)\,\mathrm{d}x$ 收敛（到 $L$）；否则称发散。

**注 (与一元定义的一致性)** @204

定义 10.1.3 允许 $n=1$ 时，若瑕点是区间端点则与定义 10.1.1 一致；若瑕点是内点，则不存在区域 $D$ 使 $\rho_D$ 足够小，故此时定义 10.1.3 不是合理的定义。定义 10.1.4 允许 $n=1$ 时与定义 10.1.2 一致。定义 10.1.4 中无穷重积分的收敛性与 $x_0$ 的选取无关。

#### 非负函数反常积分的收敛性 @204

**定理 10.1.1 (非负函数瑕积分收敛的判据)** @204

设 $n\geqslant1$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的有界区域且满足 (PB 1)，$f:\Omega\to\mathbb{R}$ 非负且满足 (PB 2)，$x_0$ 为 $f$ 唯一的瑕点，则瑕积分 $\int_\Omega f(x)\,\mathrm{d}x$ 收敛当且仅当

$$ \left\{\int_{\Omega\setminus B_\delta(x_0)}f(x)\,\mathrm{d}x\ \middle|\ \delta>0\right\} $$

有界。

**定理 10.1.2 (非负函数无穷积分收敛的判据)** @204

设 $n\geqslant1$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的无界区域且满足 (PI 1)，$f:\Omega\to\mathbb{R}$ 非负且满足 (PI 2)，$x_0\in\mathbb{R}^n$，则无穷积分 $\int_\Omega f(x)\,\mathrm{d}x$ 收敛当且仅当

$$ \left\{\int_{\Omega\cap B_R(x_0)}f(x)\,\mathrm{d}x\ \middle|\ R>0\right\} $$

有界。

**注 (非负情形的记号)** @204

类似于级数情形，对非负函数的反常积分，$\int_\Omega f\,\mathrm{d}x$ 收敛可记作 $\int_\Omega f\,\mathrm{d}x<+\infty$，发散可记作 $\int_\Omega f\,\mathrm{d}x=+\infty$。

**推论 10.1.3 (比较判别法：瑕积分)** @204

设 $n\geqslant1$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的有界区域且满足 (PB 1)，$f,g:\Omega\to\mathbb{R}$ 非负且均满足 (PB 2)，$f\leqslant g$，则当 $\int_\Omega g(x)\,\mathrm{d}x$ 收敛时，$\int_\Omega f(x)\,\mathrm{d}x$ 收敛。

**推论 10.1.4 (比较判别法：无穷积分)** @204

设 $n\geqslant1$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的无界区域且满足 (PI 1)，$f,g:\Omega\to\mathbb{R}$ 非负且均满足 (PI 2)，$f\leqslant g$，则当 $\int_\Omega g(x)\,\mathrm{d}x$ 收敛时，$\int_\Omega f(x)\,\mathrm{d}x$ 收敛。

**注 ($|x|^\alpha$ 的敛散性)** @204

考虑 $\mathbb{R}^n$ 中的单位球 $B_1(\mathbf{0})$ 与锥 $V_\beta=\{x\in\mathbb{R}^n\mid\langle x,e\rangle\geqslant\beta|x|\}$，$e\in S^{n-1}$，$\beta\in[0,1)$。当 $\alpha>-n$ 时 $\int_{B_1(\mathbf{0})}|x|^\alpha\,\mathrm{d}x<+\infty$，而 $\alpha\leqslant-n$ 时 $\int_{V_\beta\cap B_1(\mathbf{0})}|x|^\alpha\,\mathrm{d}x=+\infty$；当 $\alpha<-n$ 时 $\int_{\mathbb{R}^n\setminus B_1(\mathbf{0})}|x|^\alpha\,\mathrm{d}x<+\infty$，而 $\alpha\geqslant-n$ 时 $\int_{V_\beta\setminus B_1(\mathbf{0})}|x|^\alpha\,\mathrm{d}x=+\infty$。

#### Cauchy 准则，绝对收敛与条件收敛 @205

**定理 10.1.5 (Cauchy 准则)** @205

设 $f\in\mathcal{R}_{loc}[a,+\infty)$，则无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛当且仅当对任何 $\varepsilon>0$，存在 $X>a$，使得当 $X''\geqslant X'\geqslant X$ 时

$$ \left|\int_{X'}^{X''}f(x)\,\mathrm{d}x\right|<\varepsilon. $$

这等价于

$$ \lim_{A\to+\infty}\sup_{t,s\geqslant A}\left|\int_s^t f(x)\,\mathrm{d}x\right|=0. \tag{10.1.5} $$

**推论 10.1.6 (绝对收敛蕴涵收敛)** @205

设 $f\in\mathcal{R}_{loc}[a,+\infty)$，若无穷积分 $\int_a^{+\infty}|f(x)|\,\mathrm{d}x$ 收敛，则无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛。（原书后文此处称"命题 10.1.6"，书中编号为推论）

**定义 10.1.5 (绝对收敛与条件收敛)** @205

设 $f\in\mathcal{R}_{loc}[a,+\infty)$。若 $\int_a^{+\infty}|f(x)|\,\mathrm{d}x$ 收敛，则称无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 绝对收敛（又称 $f$ 在 $[a,+\infty)$ 上绝对可积）；若 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛而 $\int_a^{+\infty}|f(x)|\,\mathrm{d}x$ 发散，则称它条件收敛（又称 $f$ 在 $[a,+\infty)$ 上条件可积）。其他类型的反常积分类似定义。

**例 10.1.1** @205

证明 $\int_1^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 条件收敛。分部积分得

$$ \int_1^A\frac{\sin x}{x}\,\mathrm{d}x=\cos1-\frac{\cos A}{A}-\int_1^A\frac{\cos x}{x^2}\,\mathrm{d}x, $$

末项由 $|\cos x/x^2|\leqslant1/x^2$ 绝对收敛，故原积分收敛；而 $k\geqslant2$ 时 $\int_1^{k\pi}\left|\frac{\sin x}{x}\right|\mathrm{d}x\geqslant\frac{\sqrt2}{4}\sum_{j=1}^{k-1}\frac{1}{j+1}\to+\infty$，故 $\int_1^{+\infty}\left|\frac{\sin x}{x}\right|\mathrm{d}x$ 发散。

**注 10.1.1 (关于绝对可积的用词)** @206

推论 10.1.6 容易被误读为 $|f|$ 广义可积蕴涵 $f$ 广义可积，其前提是 $f\in\mathcal{R}_{loc}[a,+\infty)$。有些教材直接把 $\int_a^{+\infty}f\,\mathrm{d}x$ 绝对收敛定义为 $\int_a^{+\infty}|f|\,\mathrm{d}x$ 收敛，此时绝对可积不蕴涵可积。本教材不把“绝对可积”用于 $|f|$ 可积而 $f$ 不可积的情形；梅加强《数学分析》以 $f^+,f^-$ 均可积定义绝对可积。

**定理 10.1.7 (可积等价于绝对可积)** @206

设 $n\geqslant2$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的无界区域且满足 (PI 1)，$f:\Omega\to\mathbb{R}$ 满足 (PI 2)，则 $f$（广义）可积当且仅当 $f$ 绝对可积，即 $f^+$ 与 $f^-$ 均（广义）可积。对有瑕点的反常重积分，在 (PB 1)、(PB 2) 下同理成立。

#### Abel 判别法和 Dirichlet 判别法 @208

**定理 10.1.8 (Abel 判别法与 Dirichlet 判别法)** @208

设 $f,g\in\mathcal{R}_{loc}[a,+\infty)$，$g$ 在 $[a,+\infty)$ 上单调。(i)（Abel 判别法）若 $g$ 有界且 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛，则 $\int_a^{+\infty}f(x)g(x)\,\mathrm{d}x$ 收敛。(ii)（Dirichlet 判别法）若 $\lim_{x\to+\infty}g(x)=0$，又 $\int_a^A f(x)\,\mathrm{d}x$ 关于 $A$ 有界，则 $\int_a^{+\infty}f(x)g(x)\,\mathrm{d}x$ 收敛。

**注 (判别法的适用范围)** @208

反常重积分收敛等价于绝对收敛，故 Abel 判别法与 Dirichlet 判别法仅适用于一元函数的反常积分（自然可类似地用于主值积分）。

**例 10.1.2** @208

考察 $\int_0^{+\infty}\frac{\sin x}{x}\mathrm{e}^{\alpha x}\,\mathrm{d}x$（$\alpha$ 为实常数）。被积函数在 $x=0$ 附近有界，故只需考察 $[1,+\infty)$ 上的无穷积分。结论：$\alpha=0$ 时条件收敛；$\alpha>0$ 时发散，因 $\left|\int_{k\pi}^{(k+1)\pi}\frac{\sin x}{x}\mathrm{e}^{\alpha x}\mathrm{d}x\right|\geqslant\frac{2\mathrm{e}^{k\pi}}{(k+1)\pi}\to+\infty$；$\alpha<0$ 时绝对收敛，因 $\lim_{x\to+\infty}x^2\left|\frac{\sin x}{x}\mathrm{e}^{\alpha x}\right|=0$。

**例 10.1.3** @209

说明 $\int_0^{\pi}\ln\sin x\,\mathrm{d}x$ 收敛并求值。$0$ 与 $\pi$ 是两个瑕点，被积函数非正；由 $\lim_{x\to0^+}\sqrt{x}\ln\sin x=\lim_{x\to\pi^-}\sqrt{\pi-x}\ln\sin x=0$ 得积分收敛。令 $I$ 为该积分，经恒等变形得 $I=\pi\ln2+2I$，故 $I=-\pi\ln2$。

**例 10.1.4** @209

设 $\int_0^{+\infty}f(x^2)\,\mathrm{d}x$ 收敛，$A,B>0$，证明

$$ \int_0^{+\infty}f\left[\left(Ax-\frac{B}{x}\right)^2\right]\mathrm{d}x=\frac{1}{A}\int_0^{+\infty}f(x^2)\,\mathrm{d}x. \tag{10.1.10} $$

方法：作代换 $t=Ax-\frac{B}{x}$，化为 $\frac{1}{2A}\int_{-\infty}^{+\infty}f(t^2)\left(1+\frac{t}{\sqrt{t^2+4AB}}\right)\mathrm{d}t$，由 Abel 判别法知收敛，再由对称性（含 $t/\sqrt{t^2+4AB}$ 的项积分为 $0$）得 (10.1.10)。

**例 10.1.5** @210

设 $f$ 在 $[a,+\infty)$ 上非负且单调减少，则 $\int_a^{+\infty}f(x)\sin^2x\,\mathrm{d}x$ 收敛当且仅当 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛。法 I：利用 $\sin^2x$ 在每个周期上的正下界作分段估计；法 II：用 $f(x)\sin^2x=\frac{f(x)}{2}-\frac{f(x)\cos2x}{2}$ 与 Dirichlet 判别法。

**例 10.1.6** @211

求 $\lim_{n\to+\infty}\frac{1}{\sqrt n}\left(\frac{1}{\sqrt1}+\frac{1}{\sqrt2}+\cdots+\frac{1}{\sqrt n}\right)$。方法：由

$$ \int_{k/n}^{(k+1)/n}\frac{\mathrm{d}x}{\sqrt x}\leqslant\frac{1}{\sqrt n}\cdot\frac{1}{\sqrt k}\leqslant\int_{(k-1)/n}^{k/n}\frac{\mathrm{d}x}{\sqrt x},\quad k=1,2,\cdots,n $$

求和夹逼，极限为 $\int_0^1\frac{\mathrm{d}x}{\sqrt x}=2$。

**例 10.1.7 (Frullani 积分)** @212

设 $f(0^+)$ 及 $f(+\infty)$ 存在，且对任何 $0<\varepsilon<A<+\infty$，$\int_\varepsilon^A\frac{f(x)}{x}\,\mathrm{d}x$ 存在，求 Frullani 积分：对 $a,b>0$，

$$ \int_0^{+\infty}\frac{f(ax)-f(bx)}{x}\,\mathrm{d}x=\bigl(f(+\infty)-f(0^+)\bigr)\ln\frac{a}{b}. $$

方法：不妨设 $a>b$，换元后由 $\inf_{[bB,aB]}f\cdot\ln\frac{a}{b}\leqslant\int_{bB}^{aB}\frac{f(x)}{x}\mathrm{d}x\leqslant\sup_{[bB,aB]}f\cdot\ln\frac{a}{b}$ 分别令 $A\to+\infty$、$\varepsilon\to0^+$。

**例 10.1.8 (概率积分)** @212

计算 $\int_0^{+\infty}\mathrm{e}^{-x^2}\,\mathrm{d}x$。方法：用圆域 $x^2+y^2\leqslant R^2$ 与方形区域 $|x|,|y|\leqslant R$ 夹逼二重积分 $\iint\mathrm{e}^{-x^2-y^2}\mathrm{d}x\mathrm{d}y$，得

$$ 4\left(\int_0^{+\infty}\mathrm{e}^{-x^2}\mathrm{d}x\right)^2=\lim_{R\to+\infty}\iint_{x^2+y^2\leqslant R^2}\mathrm{e}^{-x^2-y^2}\mathrm{d}x\mathrm{d}y=\pi, $$

故积分为 $\frac{\sqrt\pi}{2}$。

#### Cauchy 主值积分 @213

**注 (引入主值的动机)** @213

一些物理问题中，量的值表现为对称形式的积分极限，而相应的反常积分并不收敛；数学理论中也有类似需要，为此引入 Cauchy 主值积分。

**定义 10.1.6 (Cauchy 主值)** @213

设 $f:\mathbb{R}^n\to\mathbb{R}$ 局部可积。若

$$ A=\lim_{R\to+\infty}\int_{B_R(\mathbf{0})}f(x)\,\mathrm{d}x $$

存在，则称 $A$ 为 $\int_{\mathbb{R}^n}f(x)\,\mathrm{d}x$ 的 Cauchy 主值（积分），记作 $\mathrm{V.P.}\int_{\mathbb{R}^n}f(x)\,\mathrm{d}x$。

**定义 10.1.7 (瑕积分的 Cauchy 主值)** @213

设 $E\subseteq\mathbb{R}^n$ 为有界的 Jordan 可测集，$x_0\in E^\circ$ 为 $f:E\to\mathbb{R}$ 的唯一瑕点，且对任何 $\delta>0$，$f$ 在 $E\setminus B_\delta(x_0)$ 上 Riemann 可积。若

$$ A=\lim_{\delta\to0^+}\int_{E\setminus B_\delta(x_0)}f(x)\,\mathrm{d}x $$

存在，则称 $A$ 为 $\int_E f(x)\,\mathrm{d}x$ 的 Cauchy 主值（积分），记作 $\mathrm{V.P.}\int_E f(x)\,\mathrm{d}x$。

#### 数项级数收敛的 Cauchy 积分判别法 @213

**定理 10.1.9 (Cauchy 积分判别法)** @213

设 $f$ 在 $[1,+\infty)$ 上单调，则数项级数 $\sum_{n=1}^{\infty}f(n)$ 收敛当且仅当反常积分 $\int_1^{+\infty}f(x)\,\mathrm{d}x$ 收敛。

#### 习题（p214–215）

**习题 A-1** @214

设 $f$ 在 $(0,1]$ 上非负单调，证明：

$$\lim_{n\to+\infty}\frac{1}{n}\sum_{k=1}^{n}f\left(\frac{k}{n}\right)=\int_{0}^{1}f(x)\,\mathrm{d}x,$$

这里右端积分可能是 $+\infty$。

**习题 A-2** @214

讨论以下积分的敛散性：

(1) $\displaystyle\int_{0}^{+\infty}\frac{\ln x}{x^{a}(x-1)^{2b}}\,\mathrm{d}x$；

(2) $\displaystyle\int_{0}^{+\infty}\sin\left(x^{p}+\frac{1}{x^{q}}\right)\mathrm{d}x$，$p,q>0$；

(3) $\displaystyle\int_{0}^{+\infty}\frac{\sin \pi x}{x^{\alpha}|x-1|^{\beta}}\,\mathrm{d}x$；

(4) $\displaystyle\int_{0}^{+\infty}\frac{\mathrm{d}x}{x^{p}\sqrt[3]{\sin^{2}x}}$；

(5) $\displaystyle\int_{0}^{+\infty}(\ln x)\sin(x^{p})\,\mathrm{d}x$。

**习题 A-3** @214

说明以下积分收敛并求其值：

(1) $\displaystyle\int_{0}^{+\infty}\frac{\mathrm{d}x}{(1+x^{2})(1+x^{\alpha})}$；

(2) $\displaystyle\int_{0}^{\pi}x\ln\sin x\,\mathrm{d}x$；

(3) $\displaystyle\int_{0}^{\pi}\ln(1-2r\cos x+r^{2})\,\mathrm{d}x$；

(4) $\displaystyle\int_{0}^{+\infty}\mathrm{e}^{-\left(x^{2}+\frac{1}{x^{2}}\right)}\,\mathrm{d}x$。

**习题 A-4** @214

利用 (9.4.10) 式说明

$$\int_{0}^{\pi}\ln\sin x\,\mathrm{d}x=-\pi\ln 2.$$

**习题 A-5** @214

设 $f$ 在 $[0,+\infty)$ 上非负，严格单调下降，证明：

$$\int_{0}^{x}f(t)\sin t\,\mathrm{d}t>0.$$

特别地，对于任何 $x>0$ 成立

$$\int_{0}^{x}\mathrm{e}^{-t}\sin t\,\mathrm{d}t>0.$$

**习题 A-6** @214

若 $f(0^{+})$ 存在，$\forall A>0$，$\displaystyle\int_{A}^{+\infty}\frac{f(x)}{x}\,\mathrm{d}x$ 收敛，试计算 Frullani 积分

$$\int_{0}^{+\infty}\frac{f(ax)-f(bx)}{x}\,\mathrm{d}x,$$

其中 $a,b>0$。

**习题 A-7** @214

若 $f(+\infty)$ 存在，$\forall \varepsilon>0$，$\displaystyle\int_{0}^{\varepsilon}\frac{f(x)}{x}\,\mathrm{d}x$ 收敛，试计算 Frullani 积分

$$\int_{0}^{+\infty}\frac{f(ax)-f(bx)}{x}\,\mathrm{d}x,$$

其中 $a,b>0$。

**习题 A-8** @214

设 $f\in C[0,+\infty)$，$f>0$。若 $\displaystyle\int_{0}^{+\infty}\frac{1}{f(x)}\,\mathrm{d}x$ 收敛。证明：

$$\lim_{A\to+\infty}\frac{1}{A^{2}}\int_{0}^{A}f(x)\,\mathrm{d}x=+\infty.$$

**习题 A-9** @214

证明：

$$\lim_{n\to+\infty}\int_{0}^{+\infty}\frac{\cos\left(nx+\frac{1}{x}\right)}{1+x^{2}}\,\mathrm{d}x=0.$$

**习题 A-10** @214

推广习题 8.3.A 第 6 题如下：设 $f\in C[a,b]$ 非负，且在 $c\in[a,b]$ 取得唯一的最大值 $f(c)>0$，$\varphi$ 在 $[a,b]$ 上绝对可积，并在点 $c$ 连续。证明：

$$\lim_{n\to+\infty}\frac{\displaystyle\int_{a}^{b}f^{n}(x)\varphi(x)\,\mathrm{d}x}{\displaystyle\int_{a}^{b}f^{n}(x)\,\mathrm{d}x}=\varphi(c).$$

**习题 B-1** @215

尝试给出比习题 A 第 1 题的题设更弱的条件，使得结论仍然成立。

**习题 B-2** @215

试讨论更一般的反常重积分的定义。特别地，考虑在定义反常重积分时，瑕点集可以一般到什么程度。

**习题 B-3** @215

求 $\displaystyle\sum_{n=1}^{\infty}x^{n^{2}}$ 当 $x\to 1^{-}$ 时的阶。

**习题 B-4** @215

(1) 举例说明，存在恒正的 $f$ 使得 $\displaystyle\int_{0}^{+\infty}f(x)\,\mathrm{d}x$ 收敛，但 $\displaystyle\lim_{x\to+\infty}f(x)=0$ 不存在。

(2) 举例说明存在恒正的无穷次可导函数 $f$ 使得 $\displaystyle\int_{0}^{+\infty}f(x)\,\mathrm{d}x$ 收敛，但 $\displaystyle\varlimsup_{x\to+\infty}f(x)=+\infty$。

(3) 若 $f$ 一致连续，且 $\displaystyle\int_{0}^{+\infty}f(x)\,\mathrm{d}x$ 收敛，证明：$\displaystyle\lim_{x\to+\infty}f(x)=0$。

**习题 B-5** @215

证明：

$$\lim_{n\to+\infty}\int_{0}^{\frac{\pi}{2}}\sin x^{n}\,\mathrm{d}x=0.$$

**习题 B-6** @215

证明：

$$\lim_{n\to+\infty}\int_{0}^{\frac{\pi}{2}}\cos x^{n}\,\mathrm{d}x=1.$$

**习题 B-7** @215

设函数 $f\colon(0,+\infty)\to(0,+\infty)$ 连续且严格单调，证明：“$g$ 在 $[0,1]$ 上非负可积蕴涵 $f\circ g$ 在 $[0,1]$ 上非负可积”等价于

$$\varlimsup_{x\to+\infty}\frac{f(x)}{x}<+\infty.$$

**习题 B-8** @215

证明：$\displaystyle f(x)=\int_{0}^{+\infty}\mathrm{e}^{-xt^{2}}\sin t\,\mathrm{d}t$ 在 $(0,+\infty)$ 上有界。

**习题 B-9** @215

设 $\displaystyle\int_{0}^{+\infty}f(x)\,\mathrm{d}x$ 收敛。求

$$\lim_{x\to+\infty}\frac{\displaystyle\int_{0}^{x}tf(t)\,\mathrm{d}t}{x}.$$

**习题 B-10** @215

设 $f$ 是 $[0,+\infty)$ 上非负可导函数，$f(0)=0$，$f'(x)\leqslant\dfrac{1}{2}$，$\displaystyle\int_{0}^{+\infty}f(x)\,\mathrm{d}x$ 收敛。求证：对任何 $p>1$，$\displaystyle\int_{0}^{+\infty}f^{p}(x)\,\mathrm{d}x$ 也收敛，且

$$\int_{0}^{+\infty}f^{p}(x)\,\mathrm{d}x\leqslant\left(\int_{0}^{+\infty}f(x)\,\mathrm{d}x\right)^{\frac{p+1}{2}}.$$

**习题 B-11** @215

设 $\alpha\in(0,1)$，$\beta\in(0,1]$，$\displaystyle\sum_{n=1}^{\infty}\frac{\sin n^{\alpha}}{n^{\beta}}$ 的收敛性如何？

**习题 B-12** @215

设 $\alpha>1$，$\beta\in(0,1)$，对于 $\displaystyle\sum_{n=1}^{\infty}\frac{\sin n^{\alpha}}{n^{\beta}}$ 的收敛性，你能够说些什么？

**习题 B-13** @215

设 $\alpha>0$，$\beta>0$，对于 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^{\beta}\sin n^{\alpha}}$ 的收敛性，你能够说些什么？

**习题 B-14** @215

设 $f\in C^{1}[0,1]$，$f(0)=f(1)=0$。证明：

$$\left(\int_{0}^{1}f(x)\,\mathrm{d}x\right)^{2}\leqslant\frac{1}{12}\int_{0}^{1}|f'(x)|^{2}\,\mathrm{d}x.$$

进一步，如何把条件放宽到 $f\in C_{0}^{1}(0,1)$？其中

$$C_{0}^{1}(0,1)=\left\{f\in C[0,1]\cap C^{1}(0,1)\mid f(0)=f(1)=0\right\}.$$

### 10.2 含参变量反常积分的一致收敛性及判别法（p216–220）

**注 (引入一致收敛性的动机)** @216

为使 $F(\boldsymbol{y})=\int_a^{+\infty}f(x,\boldsymbol{y})\,\mathrm{d}x$ 连续，除 $f(x,\cdot)$ 连续、每个 $\boldsymbol{y}$ 的积分收敛外，还须尾部积分关于 $\boldsymbol{y}$ 一致趋于零。设 $f$ 在 $[a,A]\times E$ 上有界，由 Lebesgue 控制收敛定理知 $\int_a^Af(x,\boldsymbol{y})\,\mathrm{d}x$ 连续，于是对 $\boldsymbol{y}_0\in E'$，

$$ \overline{\lim_{\substack{\boldsymbol{y}\to\boldsymbol{y}_0\\ \boldsymbol{y}\in E}}}\left|\int_a^{+\infty}f(x,\boldsymbol{y})\,\mathrm{d}x-\int_a^{+\infty}f(x,\boldsymbol{y}_0)\,\mathrm{d}x\right|\leqslant 2\sup_{\boldsymbol{y}\in E}\left|\int_A^{+\infty}f(x,\boldsymbol{y})\,\mathrm{d}x\right|,\quad\forall A>a, $$

故只要 $\lim\limits_{A\to+\infty}\sup\limits_{\boldsymbol{y}\in E}\left|\int_A^{+\infty}f\,\mathrm{d}x\right|=0$，即得 $F$ 的连续性。

**定义 (含参变量无穷积分的一致收敛性)** @216

设 $E\subseteq\mathbb{R}^n$，$f$ 在 $[a,+\infty)\times E$ 上有定义，且对每个 $\boldsymbol{y}\in E$，$\int_a^{+\infty}f(x,\boldsymbol{y})\,\mathrm{d}x$ 收敛。若

$$ \lim_{A\to+\infty}\sup_{\boldsymbol{y}\in E}\left|\int_A^{+\infty}f(x,\boldsymbol{y})\,\mathrm{d}x\right|=0, \tag{10.2.1} $$

则称该无穷积分关于 $\boldsymbol{y}\in E$ 一致收敛。这等价于：对任何 $\varepsilon>0$，存在 $X>a$，使当 $A\geqslant X$ 时，对任何 $\boldsymbol{y}\in E$ 成立

$$ \left|\int_A^{+\infty}f(x,\boldsymbol{y})\,\mathrm{d}x\right|\leqslant\varepsilon. $$

**注 (含参变量瑕积分的一致收敛性)** @216

含参变量瑕积分的一致收敛性可类似定义，只需对瑕点处作相应的一致尾部估计；本节以含参变量无穷积分为例叙述结果。

**定义 (含参变量反常重积分的一致收敛性)** @216

设 $n\geqslant2$，$\Omega\subseteq\mathbb{R}^n$ 是 Jordan 可测的无界集，$E\subseteq\mathbb{R}^m$，$f:\Omega\times E\to\mathbb{R}$。若对任何 $\boldsymbol{y}\in E$，$\int_\Omega f(x,\boldsymbol{y})\,\mathrm{d}x$ 收敛，且对任何 $\varepsilon>0$，存在 $R>0$，使对任何包含 $B_R(\mathbf{0})$ 的 Jordan 可测有界集 $D$ 及任何 $\boldsymbol{y}\in E$ 成立

$$ \left|\int_{\Omega\setminus D}f(x,\boldsymbol{y})\,\mathrm{d}x\right|\leqslant\varepsilon, $$

则称含参变量无穷重积分 $\int_\Omega f(x,\boldsymbol{y})\,\mathrm{d}x$ 关于 $\boldsymbol{y}\in E$ 一致收敛。这等价于

$$ \lim_{R\to+\infty}\sup_{\substack{B_R(\mathbf{0})\subseteq D\\ D\ \text{有界可测}}}\sup_{\boldsymbol{y}\in E}\int_{\Omega\setminus D}|f(x,\boldsymbol{y})|\,\mathrm{d}x=0. \tag{10.2.2} $$

**注 (反常重积分一致收敛性的弱化条件)** @217

反常重积分的一致收敛性很少用到：讨论 $\int_\Omega f(x,\boldsymbol{y})\,\mathrm{d}x$ 的连续性时，(10.2.2) 可用较弱的条件代替：

$$ \lim_{R\to+\infty}\sup_{\boldsymbol{y}\in E}\left|\int_{\Omega\setminus B_R(\mathbf{0})}f(x,\boldsymbol{y})\,\mathrm{d}x\right|=0. \tag{10.2.3} $$

除 Weierstrass 判别法（定理 10.2.2）外，没有好的判别法判定 (10.2.2)；而其条件满足时，可直接运用 Lebesgue 控制收敛定理。故本节只讨论一元情形。

**注 (含参变量积分的瑕点)** @217

考虑含参变量瑕积分时，须把 $\sup\limits_{\boldsymbol{y}\in E}|f(\cdot,\boldsymbol{y})|$ 的瑕点看作 $\int_a^bf(x,\boldsymbol{y})\,\mathrm{d}x$ 的瑕点。例如对每个 $\alpha>0$，$\int_0^1\frac{\alpha}{x^2+\alpha^2}\,\mathrm{d}x$ 无瑕点；但

$$ \sup_{\alpha>0}\frac{\alpha}{x^2+\alpha^2}=\frac{1}{2x}\quad(x>0), $$

故应将 $0$ 看作该含参变量积分的瑕点。

#### Cauchy 准则，Weierstrass 判别法 @217

**定理 10.2.1 (一致收敛的 Cauchy 准则)** @217

设 $E\subseteq\mathbb{R}^n$，$f:[a,+\infty)\times E\to\mathbb{R}$，且对任何 $\alpha\in E$，$f(\cdot,\alpha)\in\mathcal{R}_{loc}[a,+\infty)$（默认无瑕点），则 $\int_a^{+\infty}f(x,\alpha)\,\mathrm{d}x$ 关于 $\alpha\in E$ 一致收敛，当且仅当对任何 $\varepsilon>0$，存在 $X>a$，使当 $X''\geqslant X'\geqslant X$ 时，对任何 $\alpha\in E$ 成立

$$ \left|\int_{X'}^{X''}f(x,\alpha)\,\mathrm{d}x\right|<\varepsilon. $$

这等价于

$$ \lim_{A\to+\infty}\sup_{\substack{t,s\geqslant A\\ \alpha\in E}}\left|\int_s^tf(x,\alpha)\,\mathrm{d}x\right|=0. \tag{10.2.4} $$

**定理 10.2.2 (Weierstrass 判别法)** @218

设 $E\subseteq\mathbb{R}^n$，$f:[a,+\infty)\times E\to\mathbb{R}$，且对任何 $\alpha\in E$，$f(\cdot,\alpha)\in\mathcal{R}_{loc}[a,+\infty)$。若存在绝对可积函数 $M:[a,+\infty)\to\mathbb{R}$，使

$$ |f(x,\alpha)|\leqslant M(x),\quad\forall(x,\alpha)\in[a,+\infty)\times E, \tag{10.2.5} $$

则含参变量无穷积分 $\int_a^{+\infty}f(x,\alpha)\,\mathrm{d}x$ 关于 $\alpha\in E$ 一致收敛。也称大 $M$ 判别法，由 Cauchy 准则即得。

**注 10.2.1 (Weierstrass 判别法的用法与推广)** @218

用 Weierstrass 判别法处理含参变量瑕积分（或兼为无穷积分与瑕积分者）时，不必刻意关注哪些点是瑕点。同样，若把 (10.2.5) 换成

$$ |f(x,\alpha)|\leqslant M(x,\alpha),\quad\forall(x,\alpha)\in[a,+\infty)\times E, \tag{10.2.6} $$

而 $\int_a^{+\infty}M(x,\alpha)\,\mathrm{d}x$ 关于 $\alpha\in E$ 一致收敛，则 $\int_a^{+\infty}f(x,\alpha)\,\mathrm{d}x$ 关于 $\alpha\in E$ 也一致收敛。

#### Abel 判别法，Dirichlet 判别法 @218

**定理 10.2.3 (Abel 判别法与 Dirichlet 判别法)** @218

设 $E\subseteq\mathbb{R}^n$，$f,g:[a,+\infty)\times E\to\mathbb{R}$，$\int_a^{+\infty}f(x,\alpha)\,\mathrm{d}x$ 没有瑕点，且对任何 $\alpha\in E$，$f(\cdot,\alpha),g(\cdot,\alpha)\in\mathcal{R}_{loc}[a,+\infty)$。(i)（Abel）若对每个 $\alpha\in E$，$g(\cdot,\alpha)$ 在 $[a,+\infty)$ 上单调且关于 $\alpha\in E$ 一致有界（即 $g$ 在 $[a,+\infty)\times E$ 上有界），而 $\int_a^{+\infty}f$ 关于 $\alpha$ 一致收敛，则 $\int_a^{+\infty}fg$ 关于 $\alpha\in E$ 一致收敛。(ii)（Dirichlet）若对每个 $\alpha\in E$，$g(\cdot,\alpha)$ 在 $[a,+\infty)$ 上单调，$x\to+\infty$ 时 $g(x,\alpha)$ 关于 $\alpha\in E$ 一致趋于零，即 $\lim\limits_{x\to+\infty}\sup\limits_{\alpha\in E}|g(x,\alpha)|=0$；又对 $A\in[a,+\infty)$，$\int_a^Af(x,\alpha)\,\mathrm{d}x$ 关于 $\alpha\in E$ 一致有界，即 $\int_a^Af$ 关于 $(A,\alpha)\in[a,+\infty)\times E$ 有界，则 $\int_a^{+\infty}fg$ 关于 $\alpha\in E$ 一致收敛。

**例 10.2.1 (Abel 判别法的应用)** @219

考察 $\int_0^{+\infty}\frac{\sin x}{x}\mathrm{e}^{-\alpha x}\,\mathrm{d}x$ 关于 $\alpha\geqslant0$ 的一致收敛性。因 $\int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 收敛且不含 $\alpha$，它关于 $\alpha\geqslant0$ 一致收敛；又 $\mathrm{e}^{-\alpha x}$ 关于 $x$ 单调，$0\leqslant\mathrm{e}^{-\alpha x}\leqslant1$，在 $[0,+\infty)$ 上关于 $\alpha\geqslant0$ 一致有界。故由 Abel 判别法，原积分关于 $\alpha\geqslant0$ 一致收敛。

**例 10.2.2 (并非一致收敛而内闭一致收敛)** @219

考察 $\int_0^{+\infty}\frac{\alpha}{x^2+\alpha^2}\,\mathrm{d}x$ 关于 $\alpha>0$ 的一致收敛性。$0$ 是唯一瑕点，积分对每个 $\alpha>0$ 收敛。对 $A>1$，

$$ \sup_{\alpha>0}\int_A^{+\infty}\frac{\alpha}{x^2+\alpha^2}\,\mathrm{d}x=\sup_{\alpha>0}\int_{\frac{A}{\alpha}}^{+\infty}\frac{1}{x^2+1}\,\mathrm{d}x=\int_0^{+\infty}\frac{1}{x^2+1}\,\mathrm{d}x=\frac{\pi}{2}, $$

故 $\int_1^{+\infty}$ 关于 $\alpha>0$ 非一致收敛。另一方面，对任何 $X>0$，

$$ \lim_{A\to+\infty}\sup_{0<\alpha\leqslant X}\int_A^{+\infty}\frac{\alpha}{x^2+\alpha^2}\,\mathrm{d}x=\lim_{A\to+\infty}\int_{\frac{A}{X}}^{+\infty}\frac{1}{x^2+1}\,\mathrm{d}x=0, $$

故关于 $\alpha\in(0,X]$ 一致收敛。同理 $\int_0^1\frac{\alpha}{x^2+\alpha^2}\,\mathrm{d}x$ 关于 $\alpha\geqslant\alpha_0>0$ 一致收敛，关于 $\alpha>0$ 非一致收敛。总之，原积分关于 $\alpha\in(0,+\infty)$ 内闭一致收敛，但非一致收敛。

#### 习题（p220）

**习题 A-1** @220

证明以下含参变量积分关于所考虑的参量内闭一致收敛，但非一致收敛：

(1) $\displaystyle\int_{0}^{+\infty}x^{\alpha-1}\mathrm{e}^{-x}\,\mathrm{d}x$，$\alpha>0$；

(2) $\displaystyle\int_{0}^{+\infty}x^{\alpha-1}\mathrm{e}^{-x}\ln^{3}x\,\mathrm{d}x$，$\alpha>0$；

(3) $\displaystyle\int_{0}^{1}x^{p-1}(1-x)^{q-1}\,\mathrm{d}x$，$p,q>0$；

(4) $\displaystyle\int_{0}^{1}x^{p-1}(1-x)^{q-1}(\ln x)\ln^{2}(1-x)\,\mathrm{d}x$，$p,q>0$；

(5) $\displaystyle\int_{0}^{+\infty}\alpha\mathrm{e}^{-\alpha x}\,\mathrm{d}x$，$\alpha>0$；

(6) $\displaystyle\int_{0}^{+\infty}\alpha\mathrm{e}^{-\alpha^{2}x^{2}}\,\mathrm{d}x$，$\alpha>0$。

**习题 A-2** @220

考察以下含参变量积分关于所考虑的参量的一致收敛性：

(1) $\displaystyle\int_{0}^{\pi}\ln(1-2\alpha\cos x+\alpha^{2})\,\mathrm{d}x$，$\alpha\in\mathbb{R}$；

(2) $\displaystyle\int_{0}^{1}x^{\alpha}\sin\frac{1}{x^{\beta}}\,\mathrm{d}x$，$\alpha>-2$，$\beta>0$；

(3) $\displaystyle\int_{1}^{+\infty}\frac{y^{2}-x^{2}}{(x^{2}+y^{2})^{2}}\,\mathrm{d}x$，$y\in\mathbb{R}$；

(4) $\displaystyle\int_{0}^{1}\frac{y^{2}-x^{2}}{(x^{2}+y^{2})^{2}}\,\mathrm{d}x$，$y>0$。

**习题 A-3** @220

设 $f\in C(0,+\infty)$，$\displaystyle\int_{0}^{+\infty}t^{\lambda}f(t)\,\mathrm{d}t$ 当 $\lambda=a$，$\lambda=b$ 时都收敛。证明：$\displaystyle\int_{0}^{+\infty}t^{\lambda}f(t)\,\mathrm{d}t$ 关于 $\lambda\in[a,b]$ 一致收敛。

**习题 B-1** @220

考察使得以下积分收敛的参数 $\alpha,p,q$ 以及积分一致收敛的范围：

(1) $\displaystyle\int_{0}^{1}x^{\alpha}\sin\left(x^{p}+\frac{1}{x^{q}}\right)\mathrm{d}x$；

(2) $\displaystyle\int_{1}^{+\infty}x^{\alpha}\sin\left(x^{p}+\frac{1}{x^{q}}\right)\mathrm{d}x$。

**习题 B-2** @220

试讨论变量代换对于反常积分收敛性与一致收敛性的影响。

### 10.3 含参变量积分的性质（p221–235）

**注 (转向基于 Lebesgue 积分讨论)** @221

Riemann 积分有两个常被提及的缺陷：一列一致有界的可积函数列的极限函数不一定 Riemann 可积；讨论含参变量积分时常需一致收敛性条件。引入 Lebesgue 积分后，极限函数的可积性与三种运算次序的交换都变得容易，故本节起转向基于 Lebesgue 积分讨论含参变量积分及其反常积分。

#### 基于 Riemann 积分的反常积分概念回顾 @221

**注 (反常重积分可抛弃)** @221

反常重积分完全是 Lebesgue 积分的特例。与把积分视为 Lebesgue 积分相比，把它视为反常重积分并未带来便利，故第一节提及的反常重积分概念可以抛弃。

**注 (高维 Cauchy 主值积分本质上是一维的)** @221

主值积分的“广义”部分本质上是一维的。对

$$ \mathrm{V. P.}\int_{\mathbb{R}^n}f(x)\,\mathrm{d}x $$

可视为 $F(r)=\int_{|s|=r}f(s)\,\mathrm{d}s$ 的无穷积分 $\int_0^{+\infty}F(r)\,\mathrm{d}r$（参见高维球面坐标变换公式 (8.6.19) 或余面积公式 (11.2.24)）。

**注 (只有条件收敛才是真正“广义”的)** @221

绝对收敛的反常积分是 Lebesgue 积分的特例，不必看作反常积分；只有条件收敛的积分才是真正“广义”的。对 Riemann 积分而言，任何小邻域内都无界的点就是瑕点；但若某邻域上 Lebesgue 可积，则不必再视为瑕点。

#### 基于 Lebesgue 积分的反常积分与含参变量反常积分 @221

**注 (减弱可积性条件)** @221

把反常积分定义中“在不含瑕点的有界闭区间上 Riemann 可积”减弱为“Lebesgue 可积”。若 $f$ 在 $x_0$ 附近无界，但存在 $\delta>0$ 使 $f$ 在 $[x_0-\delta,x_0+\delta]$ 上 Lebesgue 可积，则不必把 $x_0$ 视为瑕点。

**定义 (瑕点)** @222

设 $f$ 在区间 $I$ 上（几乎处处有定义且）可测。若 $x_0\in I$ 使得对任何 $\delta>0$，$f$ 在 $[x_0-\delta,x_0+\delta]\cap I$ 上都不是 Lebesgue 可积的，则称 $x_0$ 为积分 $\int_I f(x)\,\mathrm{d}x$ 的瑕点。

**定义 (单一的瑕积分)** @222

设 $f$ 在区间 $I$ 上可测，$a$ 是 $f$ 唯一的瑕点。若

$$ L=\lim_{\delta\to0^+}\int_{a+\delta}^{b}f(x)\,\mathrm{d}x $$

收敛到 $L\in\mathbb{R}$，则称瑕积分 $\int_a^b f(x)\,\mathrm{d}x$ 收敛到 $L$，也称该积分存在，或 $f$ 在 $[a,b]$ 上广义可积；否则称发散。若 $L=\pm\infty$，称发散到 $\pm\infty$。

**定义 (单一的无穷积分)** @222

设 $f$ 在 $[a,+\infty)$ 上可测，在任何有界子区间上 Lebesgue 可积，而在 $[a,+\infty)$ 上不 Lebesgue 可积。若

$$ L=\lim_{A\to+\infty}\int_a^A f(x)\,\mathrm{d}x $$

收敛到 $L\in\mathbb{R}$，则称无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛到 $L$，也称积分存在，或 $f$ 在 $[a,+\infty)$ 上广义可积；否则称发散。若 $L=\pm\infty$，称发散到 $\pm\infty$。

**定义 (含参变量积分的瑕点)** @222

设 $E\subseteq\mathbb{R}^n$，$I$ 为 $\mathbb{R}$ 中的区间，$x_0\in\overline{I}$，$f:I\times E\to\mathbb{R}$。若对任何 $\delta>0$，均不存在 $g\in L^1([x_0-\delta,x_0+\delta]\cap I)$ 使得

$$ |f(x,y)|\leqslant g(x),\quad \forall y\in E,\ \text{a.e. } x\in[x_0-\delta,x_0+\delta]\cap I, $$

则称 $x_0$ 为含参变量积分 $\int_I f(x,y)\,\mathrm{d}x$ 的瑕点。

#### 关于积分收敛性的约定 @222

**注 (约定)** @222

一个含参变量积分可能对某些参数是反常积分、对另一些参数是常义积分。把常义积分看作反常积分的特例，并相应使用“收敛”“一致收敛”等词，可带来叙述上的方便。以下叙述中相应积分未必一定是反常积分。

**定义 (单一瑕点积分的收敛性)** @223

设 $f:[a,b]\to\mathbb{R}$，对任何 $\delta>0$ 有 $f\in L^1[a+\delta,b]$，且

$$ \lim_{\delta\to0^+}\int_{a+\delta}^{b}f(x)\,\mathrm{d}x \tag{10.3.1} $$

存在，则称积分 $\int_a^b f(x)\,\mathrm{d}x$ 收敛（又称积分存在）。此处默认 $a$ 是唯一可能的瑕点，但未必一定是瑕点。

**定义 (单一无穷积分的收敛性)** @223

设 $f:[a,+\infty)\to\mathbb{R}$，对任何 $A>a$ 有 $f\in L^1[a,A]$。若

$$ \lim_{A\to+\infty}\int_a^A f(x)\,\mathrm{d}x \tag{10.3.2} $$

存在，则称无穷积分（未必一定是反常积分）$\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛（又称积分存在）。

#### 含参变量积分一致收敛性的重新定义 @223

**注 (把常义积分纳入一致收敛的讨论)** @223

把含参变量常义积分看成含参变量反常积分的特例，并在此基础上谈论其一致收敛性。

**定义 (单一瑕点含参变量积分的一致收敛性)** @223

设 $E\subseteq\mathbb{R}^n$，$f:[a,b]\times E\to\mathbb{R}$，对任何 $\delta>0$ 必有 $g\in L^1[a+\delta,b]$ 使

$$ |f(x,y)|\leqslant g(x),\quad \forall y\in E,\ \text{a.e. } x\in[a+\delta,b]. \tag{10.3.3} $$

若对每个 $y\in E$，$\int_a^b f(x,y)\,\mathrm{d}x$ 存在，且

$$ \lim_{\delta\to0^+}\sup_{y\in E}\left|\int_a^{a+\delta}f(x,y)\,\mathrm{d}x\right|=0, \tag{10.3.4} $$

则称 $\int_a^b f(x,y)\,\mathrm{d}x$ 关于 $y\in E$ 一致收敛。此处默认 $a$ 是唯一可能的瑕点，但未必一定是瑕点。

**定义 (单一含参变量无穷积分的一致收敛性)** @223

设 $E\subseteq\mathbb{R}^n$，$f:[a,+\infty)\times E\to\mathbb{R}$，对任何 $A>a$ 有 $g\in L^1[a,A]$ 使

$$ |f(x,y)|\leqslant g(x),\quad \forall y\in E,\ \text{a.e. } x\in[a,A], \tag{10.3.5} $$

对每个 $y\in E$，$\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 存在，且

$$ \lim_{A\to+\infty}\sup_{y\in E}\left|\int_A^{+\infty}f(x,y)\,\mathrm{d}x\right|=0, \tag{10.3.6} $$

则称 $\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y\in E$ 一致收敛。

**注 (控制函数强于一致收敛)** @224

若存在 $\varphi\in L^1[a,+\infty)$ 使

$$ |f(x,y)|\leqslant\varphi(x),\quad \forall y\in E,\ \text{a.e. } x\in[a,+\infty), \tag{10.3.7} $$

则 $\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y\in E$ 一致收敛。故存在控制函数强于反常积分的一致收敛性；这正是虽有 Lebesgue 控制收敛定理、一致收敛性仍是重要工具的原因。

**注 10.3.1 (控制函数与“是否算反常积分”)** @224

存在控制函数正是把相应含参变量积分不看做反常积分的条件：当 (10.3.7) 成立时，不必视 $\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 为反常积分。故 Lebesgue 意义下不必把某些 Riemann 意义下的反常积分视为反常积分；另一方面，为叙述方便又允许把常义积分纳入其中。此重新定义只涉及名称，未给积分性质的研究带来实质不同。

#### 基于 Lebesgue 控制收敛定理的性质 @224

**注 (含参变量积分的连续性)** @224

结合 Heine（海涅）定理，由控制收敛定理立即可得连续性定理。

**定理 10.3.1 (含参变量积分的连续性)** @224

设 $E\subseteq\mathbb{R}^n$ 可测，$F\subseteq\mathbb{R}^m$，$f:E\times F\to\mathbb{R}$。设 $y_0\in F$，对固定的 $y\in F$，$f(\cdot,y)$ 可测；对几乎所有的 $x\in E$，$f(x,\cdot)$ 在 $y_0$ 连续。若存在 $g\in L^1(E)$ 使

$$ |f(x,y)|\leqslant g(x),\quad \forall y\in F,\ \text{a.e. } x\in E, \tag{10.3.8} $$

则 $\varphi(y)=\int_E f(x,y)\,\mathrm{d}x$ 在 $y_0$ 连续。进一步，若对几乎所有的 $x\in E$，$f(x,\cdot)$ 在 $F$ 上连续，则 $\varphi$ 在 $F$ 上连续。

**定理 10.3.2 (含参变量积分的可微性)** @225

设 $f:E\times\Omega\to\mathbb{R}$，$E\subseteq\mathbb{R}^n$ 可测，$\Omega\subseteq\mathbb{R}^m$ 为区域，且存在 $y_0\in\Omega$ 使 $f(\cdot,y_0)\in L^1(E)$。对几乎所有的 $x\in E$，$f(x,\cdot)$ 在 $\Omega$ 内（连续）可微，且存在 $g\in L^1(E)$ 使

$$ |f_y(x,y)|\leqslant g(x),\quad \forall y\in\Omega,\ \text{a.e. } x\in E, \tag{10.3.9} $$

则 $\varphi(y)=\int_E f(x,y)\,\mathrm{d}x$ 在 $\Omega$ 上（连续）可微，且

$$ \varphi_y(y)=\int_E f_y(x,y)\,\mathrm{d}x,\quad y\in\Omega. \tag{10.3.10} $$

**定理 10.3.3 (单点可微性)** @226

设 $f:E\times B_\delta(y_0)\to\mathbb{R}$，$E\subseteq\mathbb{R}^n$ 可测，$y_0\in\mathbb{R}^m$，$\delta>0$。若对每个 $y\in B_\delta(y_0)$，$f(\cdot,y)$ 可测；对几乎所有的 $x\in E$，$f(x,\cdot)$ 在 $y_0$ 可微；又 $f(\cdot,y_0)\in L^1(E)$，且存在 $g\in L^1(E)$ 使

$$ |f(x,y)-f(x,y_0)|\leqslant g(x)|y-y_0|,\quad \forall y\in B_\delta(y_0),\ \text{a.e. } x\in E, \tag{10.3.12} $$

则 $\varphi(y)=\int_E f(x,y)\,\mathrm{d}x$ 在 $y_0$ 可微，且

$$ \varphi_y(y_0)=\int_E f_y(x,y_0)\,\mathrm{d}x. \tag{10.3.13} $$

**定理 10.3.4 (含参变量积分的积分)** @226

设 $E\subseteq\mathbb{R}^n$、$F\subseteq\mathbb{R}^m$ 可测，$f:E\times F\to\mathbb{R}$ 可测。若

$$ \int_E\mathrm{d}x\int_F|f(x,y)|\,\mathrm{d}y<+\infty, $$

则 $\varphi(\cdot)=\int_F f(\cdot,y)\,\mathrm{d}y$ 在 $E$ 上可积，$\psi(\cdot)=\int_E f(x,\cdot)\,\mathrm{d}x$ 在 $F$ 上可积，且

$$ \int_E\mathrm{d}x\int_F f(x,y)\,\mathrm{d}y=\int_F\mathrm{d}y\int_E f(x,y)\,\mathrm{d}x. \tag{10.3.14} $$

#### 基于一致收敛性的性质 @226

**注 (讨论范围)** @226

仅用 Lebesgue 控制收敛定理难以解决的问题，可考虑积分的一致收敛性。以下主要考虑积分变量为一元的情形。

**定理 10.3.5 (函数列积分极限)** @226

设 $\{f_k\}$ 为 $[a,+\infty)$ 上可测函数列，$\lim_{k\to+\infty}f_k=f$ 在 $[a,+\infty)$ 上几乎处处成立。对任何 $A>a$，存在 $g_A\in L^1[a,A]$ 使

$$ |f_k(x)|\leqslant g_A(x),\quad \text{a.e. } x\in[a,A],\ \forall k\geqslant1. \tag{10.3.15} $$

进一步，若积分 $\int_a^{+\infty}f_k(x)\,\mathrm{d}x$ 关于 $k\geqslant1$ 一致收敛，则 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛，且

$$ \lim_{k\to+\infty}\int_a^{+\infty}f_k(x)\,\mathrm{d}x=\int_a^{+\infty}f(x)\,\mathrm{d}x. \tag{10.3.16} $$

**定理 10.3.6 (无穷积分含参连续性)** @227

设 $E\subseteq\mathbb{R}^n$ 可测，$f:[a,+\infty)\times E\to\mathbb{R}$，$y_0\in E$。对固定的 $y\in E$，$f(\cdot,y)$ 可测；对几乎所有的 $x\in[a,+\infty)$，$f(x,\cdot)$ 在 $y_0$ 连续。若对任意 $A>a$ 存在 $g_A\in L^1[a,A]$ 使

$$ |f(x,y)|\leqslant g_A(x),\quad \forall y\in E,\ \text{a.e. } x\in[a,A], \tag{10.3.19} $$

且 $\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y\in E$ 一致收敛，则 $\varphi(y)=\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 在 $y_0$ 连续。进一步，若对几乎所有的 $x$，$f(x,\cdot)$ 在 $E$ 上连续，则 $\varphi$ 在 $E$ 上连续。

**定理 10.3.7 (瑕积分的函数列积分极限)** @227

设 $\{f_k\}$ 为 $(a,b]$ 上可测函数列，$\lim_{k\to+\infty}f_k=f$ 在 $(a,b]$ 上几乎处处成立。对 $\forall\delta\in(0,b-a)$，存在 $g_\delta\in L^1[a+\delta,b]$ 使

$$ |f_k(x)|\leqslant g_\delta(x),\quad \text{a.e. } x\in[a+\delta,b],\ \forall k\geqslant1. \tag{10.3.20} $$

进一步，若 $\int_a^b f_k(x)\,\mathrm{d}x$ 关于 $k\geqslant1$ 一致收敛，则 $\int_a^b f(x)\,\mathrm{d}x$ 收敛，且

$$ \lim_{k\to+\infty}\int_a^b f_k(x)\,\mathrm{d}x=\int_a^b f(x)\,\mathrm{d}x. \tag{10.3.21} $$

**定理 10.3.8 (瑕积分含参连续性)** @228

设 $E\subseteq\mathbb{R}^n$ 可测，$f:(a,b]\times E\to\mathbb{R}$，$y_0\in E$。对固定的 $y\in E$，$f(\cdot,y)$ 可测；对几乎所有的 $x\in(a,b]$，$f(x,\cdot)$ 在 $y_0$ 连续。若对任意 $\delta\in(0,b-a)$ 存在 $g_\delta\in L^1[a+\delta,b]$ 使

$$ |f(x,y)|\leqslant g_\delta(x),\quad \forall y\in E,\ \text{a.e. } x\in[a+\delta,b], \tag{10.3.22} $$

且 $\int_a^b f(x,y)\,\mathrm{d}x$ 关于 $y\in E$ 一致收敛，则 $\varphi(y)=\int_a^b f(x,y)\,\mathrm{d}x$ 在 $y_0$ 连续。进一步，若对几乎所有的 $x$，$f(x,\cdot)$ 在 $E$ 上连续，则 $\varphi$ 在 $E$ 上连续。

**注 10.3.2 (两类一致收敛条件的分工)** @228

以 $\lim_{n\to+\infty}\int_a^{+\infty}f_n(x)\,\mathrm{d}x$ 为例，数学分析中通常要求：(1) 对任何 $A>a$，$\{f_n\}$ 在 $[a,A]$ 上一致收敛到 $f$；(2) $\int_a^{+\infty}f_n(x)\,\mathrm{d}x$ 一致收敛。前者是函数列的一致收敛，后者是反常积分的一致收敛。与控制函数的存在性相比，(1) 强于在 $[a,A]$ 上存在控制函数，而 (2) 弱于在 $[a,+\infty)$ 上存在控制函数。

**定理 10.3.9 (无穷积分含参可微性)** @228

设 $f:[a,+\infty)\times\Omega\to\mathbb{R}$，$\Omega\subseteq\mathbb{R}^n$ 为区域，存在 $y_0\in\Omega$ 使 $\int_a^{+\infty}f(x,y_0)\,\mathrm{d}x$ 收敛。对几乎所有的 $x\in[a,+\infty)$，$f(x,\cdot)$ 在 $\Omega$ 内（连续）可微。对任何 $A>a$ 存在 $g_A\in L^1[a,A]$ 使

$$ |f_y(x,y)|\leqslant g_A(x),\quad \forall y\in\Omega,\ \text{a.e. } x\in[a,A]. \tag{10.3.23} $$

进一步，若 $\int_a^{+\infty}f_y(x,y)\,\mathrm{d}x$ 关于 $y\in\Omega$ 一致收敛，则对任何 $y\in\Omega$，$\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 收敛，$\varphi(y)=\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 在 $\Omega$ 内（连续）可微，且

$$ \varphi_y(y)=\int_a^{+\infty}f_y(x,y)\,\mathrm{d}x,\quad \forall y\in\Omega. \tag{10.3.24} $$

**注 (反常积分交换次序的困难)** @229

Riemann 积分框架下，即使 $\int_c^{+\infty}\mathrm{d}y\int_a^{+\infty}|f(x,y)|\,\mathrm{d}x$ 与 $\int_a^{+\infty}\mathrm{d}x\int_c^{+\infty}|f(x,y)|\,\mathrm{d}y$ 均有限，要说明两个累次积分相等也非常困难。Lebesgue 框架下由定理 10.3.4，只要 $\int_c^{+\infty}\mathrm{d}y\int_a^{+\infty}|f(x,y)|\,\mathrm{d}x$ 有限，结论即成立；但交换次序仍复杂，例如可由条件收敛级数构造反例。

**例 10.3.1 (累次积分交换次序的反例)** @229

设 $\sum_{n=1}^{\infty}a_n$ 条件收敛到 $L$，其重排 $\sum_{n=1}^{\infty}a_{k_n}$ 收敛到 $\ell\neq L$。令

$$ f(x,y)=\sum_{n=1}^{\infty}a_{k_n}\chi_{[n-1,n)}(x)\chi_{[k_{n-1},k_n)}(y),\quad (x,y)\in[0,+\infty)\times[0,+\infty), \tag{10.3.25} $$

则

$$ \int_0^{+\infty}\mathrm{d}y\int_0^{+\infty}f(x,y)\,\mathrm{d}x=L,\qquad \int_0^{+\infty}\mathrm{d}x\int_0^{+\infty}f(x,y)\,\mathrm{d}y=\ell . $$

**定理 10.3.10 (含参变量无穷积分的交换次序)** @230

设 $E\subseteq\mathbb{R}^n$ 可测且测度有限，$f:[a,+\infty)\times E\to\mathbb{R}$ 可测。对任何 $A>a$，$f$ 在 $[a,A]\times E$ 上 Lebesgue 可积，且 $\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y\in E$ 一致收敛。令 $\varphi(y)=\int_a^{+\infty}f(x,y)\,\mathrm{d}x$，$\psi(x)=\int_E f(x,y)\,\mathrm{d}y$，则 $\int_a^{+\infty}\psi(x)\,\mathrm{d}x$ 收敛，$\int_E\varphi(y)\,\mathrm{d}y$ 存在，且

$$ \int_a^{+\infty}\mathrm{d}x\int_E f(x,y)\,\mathrm{d}y=\int_E\mathrm{d}y\int_a^{+\infty}f(x,y)\,\mathrm{d}x. \tag{10.3.26} $$

#### 积分的计算 @230

**例 10.3.2 (用控制收敛定理求极限)** @230

计算

$$ \lim_{n\to+\infty}n\sqrt{n}\int_0^{+\infty}\frac{\sin x^2}{(1+x^2)^n}\,\mathrm{d}x . $$

方法：作代换 $x=t/\sqrt{n}$，被积函数化为 $\dfrac{n\sin(t^2/n)}{(1+t^2/n)^n}$，当 $n\geqslant2$ 时其绝对值不超过 $4t^2/(4+t^4)$，由控制收敛定理得极限为

$$ \int_0^{+\infty}t^2\mathrm{e}^{-t^2}\,\mathrm{d}t=\frac{\sqrt{\pi}}{4}. $$

**注 (用含参变量积分计算积分的三类方法)** @231

常规做法是先引入恰当参数，再择一：利用积分交换次序；先积分后求导；先求导再积分（含求导后得微分方程）。先积分后求导的不平凡例子常需特殊知识，如 Euler 积分（参见例 10.4.7）。

**例 10.3.3 (引入参数并求导)** @231

设 $a,b>0$，计算

$$ \int_0^1\frac{x^b-x^a}{\ln x}\,\mathrm{d}x . $$

（实为常义积分。）法 I：$\dfrac{x^b-x^a}{\ln x}=\int_a^b x^y\,\mathrm{d}y$，在 $[0,1]\times[a,b]$ 上连续，交换次序得 $\int_a^b\dfrac{\mathrm{d}y}{y+1}$。法 II：记 $F(b)=\int_0^1\dfrac{x^b-x^a}{\ln x}\,\mathrm{d}x$，则 $F'(b)=\int_0^1x^b\,\mathrm{d}x=\dfrac{1}{b+1}$，由 $F(a)=0$ 定常数。两法结果均为

$$ \ln\frac{b+1}{a+1}. $$

**例 10.3.4 (Dirichlet 积分)** @232

计算

$$ \int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x . $$

方法：令 $f(\alpha)=\int_0^{+\infty}\mathrm{e}^{-\alpha x}\dfrac{\sin x}{x}\,\mathrm{d}x\ (\alpha\geqslant0)$，其对 $\alpha\in[0,+\infty)$ 一致收敛故 $f$ 连续；求导后 $\int_0^{+\infty}\mathrm{e}^{-\alpha x}\sin x\,\mathrm{d}x$ 关于 $\alpha\in(0,+\infty)$ 内闭一致收敛，得 $f'(\alpha)=-\dfrac{1}{1+\alpha^2}$，故 $f(\alpha)=\dfrac{\pi}{2}-\arctan\alpha$，结果

$$ \int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x=f(0)=\frac{\pi}{2}. $$

**例 10.3.5 (利用对称性的积分)** @233

设 $\alpha\in(-\infty,+\infty)$，计算

$$ F(\alpha)=\int_0^{\pi}\ln(1-2\alpha\cos x+\alpha^2)\,\mathrm{d}x . $$

方法：由 $\sin^2x\leqslant1-2\alpha\cos x+\alpha^2\leqslant2+2\alpha^2$ 及 Weierstrass 判别法得关于 $\alpha$ 内闭一致收敛，故 $F$ 连续；由 $F(\alpha)=F(-\alpha)=\frac12(F(\alpha)+F(-\alpha))$ 化得 $F(\alpha)=\frac12F(\alpha^2)$，迭代并令 $n\to+\infty$ 得 $|\alpha|<1$ 时 $F\equiv0$，再由 $F(1/\alpha)=-2\pi\ln|\alpha|+F(\alpha)$ 得

$$ F(\alpha)=\begin{cases}2\pi\ln|\alpha|, & |\alpha|>1,\\ 0, & |\alpha|\leqslant1.\end{cases} $$

#### 习题（p234–235）

**习题 A-1** @234

求极限：

$$\lim_{n\to+\infty}\int_{0}^{\frac{\pi}{2}}\frac{\sin^{n}x+\cos^{n}x}{\sin^{n+1}x+\cos^{n+1}x}\,\mathrm{d}x.$$

**习题 A-2** @234

通过引入参数并利用积分号下求导计算

$$\int_{0}^{1}\frac{\ln(1+x)}{1+x^{2}}\,\mathrm{d}x.$$

**习题 A-3** @234

对应于定理 10.3.9，给出并证明含参变量无穷积分被积函数关于参数仅在单点可微时的结果。

**习题 A-4** @234

对应于定理 10.3.9，给出可能含有瑕点的含参变量积分可微性的结果并证明。

**习题 A-5** @234

证明

$$\int_{0}^{\pi}\frac{\sin x}{x^{\alpha}(\pi-x)^{2-\alpha}}\,\mathrm{d}x$$

是区间 $(0,2)$ 内关于 $\alpha$ 的无界、连续函数。

**习题 A-6** @234

计算

$$\lim_{n\to+\infty}\int_{0}^{2}\frac{x^{n}\ln x}{1+x^{n}}\,\mathrm{d}x$$

并说明计算过程合理。

**习题 A-7** @234

设 $a,b>0$，利用 Frullani 积分计算

$$\int_{0}^{1}\frac{x^{b}-x^{a}}{\ln x}\,\mathrm{d}x.$$

**习题 A-8** @234

考察以下积分与例 10.3.5 的联系，并尝试以各种方法计算这些积分：

(1) $\displaystyle\int_{0}^{\frac{\pi}{2}}\ln(a^{2}-\sin^{2}x)\,\mathrm{d}x$，$a\geqslant 1$。

(2) $\displaystyle\int_{0}^{\pi}\ln(1+a\cos x)\,\mathrm{d}x$，$|a|\leqslant 1$。

(3) $\displaystyle\int_{0}^{\pi}\ln(a^{2}\cos^{2}x+b^{2}\sin^{2}x)\,\mathrm{d}x$，$a^{2}+b^{2}>0$。

**习题 A-9** @234

证明：

$$\lim_{\alpha\to+\infty}\int_{0}^{+\infty}\frac{\sin x}{x\sqrt{x}}\mathrm{e}^{-\alpha x}\,\mathrm{d}x=0.$$

**习题 A-10** @234

计算

$$\lim_{n\to+\infty}\int_{0}^{1}\frac{\cos(\pi x)-\mathrm{e}^{-n^{2}x^{2}}}{n\arcsin x}\cdot\frac{\mathrm{d}x}{\ln(1+x)}$$

并说明计算过程成立的理由。

**习题 A-11** @234

计算

$$\lim_{n\to+\infty}\sqrt{n}\int_{0}^{+\infty}\frac{\cos x}{(1+x^{2})^{n}}\,\mathrm{d}x$$

并说明计算过程的正确性。

**习题 A-12** @234

证明或证伪：当 $n\to+\infty$ 时，

$$\int_{0}^{\pi}\mathrm{e}^{xt}\left(\frac{\cos\left(n+\frac{1}{2}\right)t}{\ln(1+t)}-\frac{\cos nt}{t}\right)\mathrm{d}t$$

关于 $x\in[0,1]$ 一致收敛于零。

**习题 A-13** @234

设 $f$ 是 $[0,1]$ 上的连续可微函数，$f(0)=0$，$f'\in L^{2}(0,1)$。证明：

$$\int_{0}^{1}\frac{|f(x)|^{2}}{x^{2}}\,\mathrm{d}x\leqslant 4\int_{0}^{1}|f'(x)|^{2}\,\mathrm{d}x.$$

**习题 A-14** @234

设 $f$ 为以 $\pi$ 为周期且在 $[0,\pi]$ 上可积的偶函数。证明：

(1) $\displaystyle\int_{0}^{+\infty}f(x)\frac{\sin x}{x}\,\mathrm{d}x=\int_{0}^{\frac{\pi}{2}}f(x)\,\mathrm{d}x$。

(2) $\displaystyle\int_{0}^{+\infty}f(x)\left(\frac{\sin x}{x}\right)^{2}\mathrm{d}x=\int_{0}^{\frac{\pi}{2}}f(x)\,\mathrm{d}x$。

**习题 A-15** @234

设 $f$ 为以 $2\pi$ 为周期在 $[0,2\pi]$ 上可积的偶函数。证明：

$$\int_{0}^{+\infty}f(x)\frac{\sin x}{x}\,\mathrm{d}x=\frac{1}{2}\int_{0}^{\pi}f(x)(1+\cos x)\,\mathrm{d}x.$$

**习题 A-16** @235

证明：

$$\int_{0}^{1}\frac{1}{x^{x}}\,\mathrm{d}x=\sum_{n=1}^{\infty}\frac{1}{n^{n}}.$$

**习题 A-17** @235

对于 $E\subseteq\mathbb{R}^{n}$，用 $L\ln L(E)$ 表示满足

$$\int_{E}|f(x)|\ln(1+|f(x)|)\,\mathrm{d}x<+\infty$$

的函数 $f$ 的全体。现设 $a>0$，$f\colon[0,1]\to[a,+\infty)$，$f\in L\ln L[0,1]$。证明：

$$\int_{0}^{1}f(x)\ln f(x)\,\mathrm{d}x\geqslant\int_{0}^{1}f(x)\,\mathrm{d}x\int_{0}^{1}\ln f(x)\,\mathrm{d}x.$$

**习题 A-18** @235

试利用

$$\frac{1}{2}+\sum_{k=1}^{n}\cos kx=\frac{\sin\left(n+\frac{1}{2}\right)x}{2\sin\frac{x}{2}}$$

证明：

$$\frac{\pi}{2}=\lim_{n\to+\infty}\int_{0}^{\pi}\frac{\sin\left(n+\frac{1}{2}\right)x}{2\sin\frac{x}{2}}\,\mathrm{d}x=\lim_{n\to+\infty}\int_{0}^{\pi}\frac{\sin\left(n+\frac{1}{2}\right)x}{x}\,\mathrm{d}x=\int_{0}^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x.$$

**习题 B-1** @235

设 $\alpha>0$，求 $n\to+\infty$ 时

$$\int_{n\pi}^{(n+1)\pi}\frac{x}{1+x^{a}\sin^{2}x}\,\mathrm{d}x$$

的阶。（原书题设作 $\alpha>0$，积分中作 $x^{a}$，疑为 $x^{\alpha}$）

**习题 B-2** @235

计算

$$\int_{0}^{+\infty}\frac{(1-x^{2})\arctan x^{2}}{x^{4}+4x^{2}+1}\,\mathrm{d}x.$$

**习题 B-3** @235

设 $a\in[0,1]$，计算

$$\int_{0}^{\frac{\pi}{2}}\ln|a^{2}-\sin^{2}x|\,\mathrm{d}x.$$

**习题 B-4** @235

试寻找一些线性算子的积分不等式，给出与之对偶的不等式。

**习题 B-5** @235

构造 $[0,1]$ 上的函数 $f$，使得

$$\{(x,f(x))\mid x\in[0,1]\}=[0,1]\times[0,1].$$

**习题 B-6** @235

设 $p>1$，$f\in L^{p}(0,+\infty)$ 且 $f$ 非负。证明 Hardy 不等式：

$$\int_{0}^{+\infty}\left(\frac{1}{x}\int_{0}^{x}f(t)\,\mathrm{d}t\right)^{p}\mathrm{d}x\leqslant\left(\frac{p}{p-1}\right)^{p}\int_{0}^{+\infty}f^{p}(x)\,\mathrm{d}x,$$

其中 $\left(\dfrac{p}{p-1}\right)^{p}$ 为最佳常数，等号成立当且仅当 $\displaystyle\int_{0}^{+\infty}f(x)\,\mathrm{d}x=0$。

**习题 B-7** @235

设 $p>1$，$f\in L^{p}(0,+\infty)$ 且 $f$ 非负。又设 $r>0$，$r\neq 1$。证明 Hardy 不等式的推广：若 $r>1$，则

$$\int_{0}^{+\infty}x^{-r}\left(\int_{0}^{x}f(t)\,\mathrm{d}t\right)^{p}\mathrm{d}x\leqslant\left(\frac{p}{r-1}\right)^{p}\int_{0}^{+\infty}x^{p-r}f^{p}(x)\,\mathrm{d}x;$$

若 $0<r<1$，则

$$\int_{0}^{+\infty}x^{-r}\left(\int_{x}^{+\infty}f(t)\,\mathrm{d}t\right)^{p}\mathrm{d}x\leqslant\left(\frac{p}{1-r}\right)^{p}\int_{0}^{+\infty}x^{p-r}f^{p}(x)\,\mathrm{d}x.$$

**习题 B-8** @235

设 $p,q>1$ 为对偶数，$f\in L^{q}(0,+\infty)$ 且 $f$ 非负。令

$$F(f)(x)=\int_{x}^{+\infty}\frac{f(t)}{t}\,\mathrm{d}t.$$

利用 Hardy 不等式以及对偶关系证明：

$$\|F(f)\|_{L^{q}(0,+\infty)}\leqslant\frac{p}{p-1}\|f\|_{L^{q}(0,+\infty)}.$$

### 10.4 Euler 积分（p236–249）

**注 (本节内容)** @236

本节介绍 $\Gamma$（伽马）函数、$\mathrm{B}$（贝塔）函数及双 $\Gamma$ 函数。

#### $\Gamma$ 函数 @236

**定义 ($\Gamma$ 函数)** @236

函数

$$ \Gamma(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\,\mathrm{d}x,\quad s>0 \tag{10.4.1} $$

称为 $\Gamma$ 函数，又称为第二类 Euler 积分。

**注 ($\Gamma$ 函数的可微性)** @236

对任何 $k\geqslant 0$，积分 $\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\ln^k x\,\mathrm{d}x$ 关于 $s\in(0,+\infty)$ 内闭一致收敛，故 $\Gamma$ 在 $(0,+\infty)$ 中有定义，且有任意阶导数。

**命题 ($\Gamma$ 函数的递推公式)** @236

由分部积分得

$$ \Gamma(s+1)=s\Gamma(s),\quad \forall s>0, \tag{10.4.2} $$

特别地

$$ \Gamma(n+1)=n!,\quad \forall n=0,1,\cdots. \tag{10.4.3} $$

利用 (10.4.2) 可把 $\Gamma$ 函数的定义域扩大到除 $0$ 和负整数以外的所有实数。

**命题 ($\Gamma$ 函数的 log 凸性)** @236

由 Hölder 不等式可得 $\Gamma$ 是严格 log 凸的，即 $\ln\Gamma$ 是严格凸函数：

$$ \begin{aligned} \Gamma(\alpha x+(1-\alpha)y)&=\int_0^{+\infty}t^{\alpha x+(1-\alpha)y-1}\mathrm{e}^{-t}\,\mathrm{d}t\\ &<\left(\int_0^{+\infty}t^{x-1}\mathrm{e}^{-t}\,\mathrm{d}t\right)^{\alpha}\left(\int_0^{+\infty}t^{y-1}\mathrm{e}^{-t}\,\mathrm{d}t\right)^{1-\alpha}\\ &=\Gamma(x)^{\alpha}\Gamma(y)^{1-\alpha},\quad \forall\alpha\in(0,1),\ x>y>0. \end{aligned} \tag{10.4.4} $$

**命题 ($\Gamma$ 函数的比值估计)** @236

利用 log 凸性有

$$ \begin{cases} \Gamma(x+s)\leqslant\Gamma(x)^{1-s}\Gamma(x+1)^{s},\\ \Gamma(x+1)\leqslant\Gamma(x+s)^{s}\Gamma(x+s+1)^{1-s}, \end{cases} \qquad \forall x>0,\ s\in[0,1]. \tag{10.4.5} $$

结合递推公式得到

$$ \left(\frac{x}{x+s}\right)^{1-s}\leqslant\frac{\Gamma(x+s)}{\Gamma(x)x^{s}}\leqslant 1,\quad \forall x>0,\ s\in[0,1], \tag{10.4.6} $$

**推论 ($\Gamma$ 函数的比值极限)** @237

$$ \lim_{x\to+\infty}\frac{\Gamma(x+s)}{\Gamma(x)x^{s}}=1 \tag{10.4.7} $$

对 $s\in[0,1]$ 成立，进而对任何 $s\in\mathbb{R}$ 成立。对 (10.4.7) 式的另一证明参见命题 11.6.15。

**命题 ($\Gamma$ 函数在点 $0$ 附近的阶)** @237

利用递推公式和连续性可得

$$ \Gamma(s)\sim\frac{1}{s},\quad s\to 0^{+}. \tag{10.4.8} $$

**定理 (Stirling 公式)** @237

连续情形的 Stirling 公式（离散情形参见 (8.4.16) 式）为

$$ \Gamma(s+1)\sim\left(\frac{s}{\mathrm{e}}\right)^{s}\sqrt{2\pi s},\quad s\to+\infty. \tag{10.4.9} $$

**注 (Stirling 公式的改进，选讲)** @238

沿 Stirling 公式证明中的辅助函数 $y$ 的 Maclaurin 展开，可得更精细的结果。令 $\displaystyle\sum_{k=0}^{\infty}a_kv^{k}$ 为 $y$ 的 Maclaurin 级数，则

$$ \Gamma(s+1)=\left(\frac{s}{\mathrm{e}}\right)^{s}\sqrt{s}\left[\sum_{k=0}^{n}2a_{2k}\Gamma\left(k+\frac{1}{2}\right)\frac{1}{s^{k}}+o\left(\frac{1}{s^{n}}\right)\right],\quad s\to+\infty. \tag{10.4.12} $$

例如

$$ \Gamma(s+1)=\left(\frac{s}{\mathrm{e}}\right)^{s}\sqrt{2\pi s}\left(1+\frac{1}{12s}+\frac{1}{288s^{2}}-\frac{139}{51840s^{3}}+o\left(\frac{1}{s^{3}}\right)\right),\quad s\to+\infty. \tag{10.4.13} $$

**命题 (Euler 公式)** @239

由递推公式得到

$$ \Gamma(s)=\frac{(n-1)!}{s(s+1)\cdots(s+n-1)}\frac{\Gamma(s+n)}{\Gamma(n)},\quad s>0. $$

结合 (10.4.7) 式，有 Euler 公式

$$ \Gamma(s)=\lim_{n\to+\infty}n^{s}\cdot\frac{(n-1)!}{s(s+1)\cdots(s+n-1)}. \tag{10.4.14} $$

时常也用上式来定义 $\Gamma(s)$。

**定理 (Gauss 叠乘定理、倍元公式)** @239

设 $k\geqslant 2$，则 $\forall s>0$ 成立

$$ \Gamma(s)\Gamma\left(s+\frac{1}{k}\right)\cdots\Gamma\left(s+\frac{k-1}{k}\right)=(2\pi)^{\frac{k-1}{2}}k^{\frac{1}{2}-ks}\Gamma(ks). \tag{10.4.15} $$

当 $k=2$ 时，又称为 Legendre（勒让德）公式、倍元公式。

**定理 10.4.1 (Bohr–Mollerup 定理)** @240

满足下述三个条件的函数唯一：

(i) $\psi(x+1)=x\psi(x)$；

(ii) $\ln\psi$ 在 $(0,+\infty)$ 上为凸函数；

(iii) $\psi(1)=1$。

即 $\Gamma$ 函数是满足这三个条件的唯一解。

**定理 (Euler 余元公式)** @240

$$ \Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin s\pi},\quad \forall s\in(0,1). \tag{10.4.16} $$

#### $\mathrm{B}$ 函数 @242

**定义 ($\mathrm{B}$ 函数)** @242

函数

$$ \mathrm{B}(p,q)=\int_0^{1}x^{p-1}(1-x)^{q-1}\,\mathrm{d}x,\quad \forall p,q>0 \tag{10.4.25} $$

称为 $\mathrm{B}$ 函数，又称为第一类 Euler 积分。

**注 ($\mathrm{B}$ 函数的可微性)** @242

对任何整数 $k,j\geqslant 0$，积分 $\int_0^{1}x^{p-1}(1-x)^{q-1}\ln^{k}x\ln^{j}(1-x)\,\mathrm{d}x$ 关于 $(p,q)\in(0,+\infty)\times(0,+\infty)$ 内闭一致收敛，故 $\mathrm{B}(p,q)$ 对任何 $p,q>0$ 均有定义，且在定义域内各阶偏导数均连续。

**定理 ($\mathrm{B}$ 函数与 $\Gamma$ 函数的关系)** @242

$$ \mathrm{B}(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)},\quad \forall p,q>0. \tag{10.4.26} $$

由该关系式，$\mathrm{B}$ 函数的很多性质可通过 $\Gamma$ 函数得到，故不再赘述其其他性质。

**构造 (多重对数函数，选讲)** @242

对 $p>1$，$|x|\leqslant 1$，引入多重对数函数

$$ \mathrm{Li}_p(x)=\sum_{n=1}^{\infty}\frac{x^{n}}{n^{p}}. \tag{10.4.27} $$

**命题 (多重对数函数的余元公式)** @243

当 $p=2$ 时，成立 Euler 公式，这是多重对数函数的余元公式：

$$ \mathrm{Li}_2(x)+\mathrm{Li}_2(1-x)=\frac{\pi^{2}}{6}-\ln x\ln(1-x),\quad x\in(0,1). \tag{10.4.28} $$

#### 双 $\Gamma$ 函数（选讲） @243

**定义 (双 $\Gamma$ 函数)** @243

$$ \psi(x)=(\ln\Gamma(x))',\quad \forall x>0. \tag{10.4.29} $$

该函数也称为 $\psi$ 函数。（原书脚注：另有多个函数也被称为 $\psi$ 函数）

**命题 ($\psi$ 的函数方程与差分表示)** @243

(i) 利用 $\Gamma(x+1)=x\Gamma(x)$ 立即得到

$$ \psi(x+1)=\psi(x)+\frac{1}{x},\quad x>0; \tag{10.4.30} $$

(ii) 设 $x,y>0$，则

$$ \psi(x)-\psi(y)=\sum_{k=0}^{\infty}\left(\frac{1}{y+k}-\frac{1}{x+k}\right). \tag{10.4.31} $$

**命题 ($\psi$ 的导数)** @244

对 (10.4.31) 式关于 $x$ 求导得

$$ \psi'(x)=\sum_{n=0}^{\infty}\frac{1}{(n+x)^{2}},\quad x>0, \tag{10.4.35} $$

再求导得

$$ \psi''(x)=-\sum_{n=0}^{\infty}\frac{2}{(n+x)^{3}},\quad x>0. \tag{10.4.36} $$

**命题 ($\psi$ 的反射公式与乘法定理)** @244

对余元公式 (10.4.16) 两边取对数后求导得

$$ \psi(x)-\psi(1-x)=-\pi\cot\pi x,\quad \forall x\in(0,1); \tag{10.4.37} $$

对 (10.4.15) 式两边取对数后求导得：对 $k\geqslant 2$，

$$ \sum_{j=0}^{k-1}\psi\left(x+\frac{j}{k}\right)=k(\psi(kx)-\ln k),\quad \forall x>0. \tag{10.4.38} $$

**命题 (Euler 常数)** @244

$$ \Gamma'(1)=\psi(1)=-\gamma, $$

其中 $\displaystyle\gamma=\lim_{n\to+\infty}\left(\sum_{k=1}^{n}\frac{1}{k}-\ln n\right)$ 为 Euler 常数。证明用 $\ln\Gamma$ 的凸性得 $\ln n\leqslant\psi(n+1)\leqslant\ln(n+1)$。

**注 ($\psi$ 在有理点的值)** @245

由上述性质可得 $\psi$ 在 $\frac{1}{2},\frac{1}{3},\frac{2}{3},\frac{1}{4},\frac{3}{4},\frac{1}{6},\frac{5}{6}$ 等点的值。例如

$$ \psi\left(\frac{1}{2}\right)=-2\ln 2-\gamma. $$

#### 利用 Euler 积分计算 @245

**例 10.4.1** @245

设 $p>-1,\ q>-1$，则

$$ \int_0^{\frac{\pi}{2}}\sin^{p}x\cos^{q}x\,\mathrm{d}x=\frac{1}{2}\mathrm{B}\left(\frac{p+1}{2},\frac{q+1}{2}\right) =\frac{1}{2}\frac{\Gamma\left(\frac{p+1}{2}\right)\Gamma\left(\frac{q+1}{2}\right)}{\Gamma\left(\frac{p+q}{2}+1\right)}. $$

方法：先令 $t=\sin x$，再令 $s=t^{2}$，化归 $\mathrm{B}$ 函数。作为特例，对 $\alpha\in(0,1)$ 有

$$ \int_0^{\frac{\pi}{2}}\tan^{\alpha}x\,\mathrm{d}x=\frac{1}{2}\Gamma\left(\frac{1+\alpha}{2}\right)\Gamma\left(\frac{1-\alpha}{2}\right)=\frac{\pi}{2\cos\frac{\alpha\pi}{2}}. $$

**例 10.4.2** @245

设 $p>-1$；$q,r>0$；$qr>p+1$，则作变量代换 $t=\dfrac{1}{1+x^{q}}$ 得

$$ \int_0^{+\infty}\frac{x^{p}}{(1+x^{q})^{r}}\,\mathrm{d}x=\frac{1}{q}\mathrm{B}\left(\frac{p+1}{q},r-\frac{p+1}{q}\right) =\frac{1}{q}\frac{\Gamma\left(\frac{p+1}{q}\right)\Gamma\left(r-\frac{p+1}{q}\right)}{\Gamma(r)}. $$

作为特例，对 $a\in(0,1)$ 有

$$ \int_0^{+\infty}\frac{1}{(1+x)x^{a}}\,\mathrm{d}x=\int_0^{+\infty}\frac{1}{(1+x)x^{1-a}}\,\mathrm{d}x=\frac{\pi}{\sin a\pi}. \tag{10.4.39} $$

**例 10.4.3 (Hardy–Hilbert 不等式)** @246

设 $p,q>1$ 互为对偶数，$f\in L^{p}(0,+\infty)$，$g\in L^{q}(0,+\infty)$，则

$$ \iint_{\mathbb{R}_{+}\times\mathbb{R}_{+}}\frac{f(x)g(y)}{x+y}\,\mathrm{d}x\mathrm{d}y\leqslant\frac{\pi}{\sin\frac{\pi}{p}}\|f\|_{p}\|g\|_{q}. \tag{10.4.40} $$

进一步，右端系数是最佳的。方法：用 Hölder 不等式估计；再取 $f_A(x)=x^{-\frac{1}{p}}\chi_{[A^{-\alpha},A^{\alpha}]}(x)$、$g_A(x)=x^{-\frac{1}{q}}\chi_{[1/A,A]}(x)$，令 $A\to+\infty,\ \alpha\to1^{-}$ 说明系数不能减小。

**例 10.4.4** @247

设 $a,b\in\mathbb{R}$，$p>0,\ q>0$，则作变量代换 $x=a+t(b-a)$ 得

$$ \int_a^{b}(b-x)^{p-1}(x-a)^{q-1}\,\mathrm{d}x=(b-a)^{p+q-1}\mathrm{B}(p,q). $$

特别地，

$$ \int_{-1}^{1}(1-x)^{p-1}(1+x)^{q-1}\,\mathrm{d}x=2^{p+q-1}\mathrm{B}(p,q). $$

**例 10.4.5** @247

设 $0<\alpha<1$，则

$$ \sum_{n=1}^{\infty}\frac{1}{n^{2}-\alpha^{2}}=\frac{1}{2\alpha^{2}}-\frac{\pi\cot(\alpha\pi)}{2\alpha}. \tag{10.4.41} $$

方法：裂项为 $\dfrac{1}{2\alpha}\left(\dfrac{1}{n-\alpha}-\dfrac{1}{n+\alpha}\right)$，化为 $\psi$ 的差，再用反射公式。

**例 10.4.6** @247

设 $0<\alpha\leqslant 1$，则

$$ \sum_{n=1}^{\infty}\frac{1}{n^{2}+\alpha^{2}}=-\frac{1}{2\alpha^{2}}+\frac{\pi}{2\alpha\tanh(\alpha\pi)}. $$

方法：由上一题结果以 $\mathrm{i}\alpha$ 替换 $\alpha$ 猜想，再用解析函数的唯一性确认（参见习题 11.6.B 第 2 题）；实范围内的解答参见文献 [25] 及例 12.2.3。

**例 10.4.7** @248

对 $\alpha>0$，

$$ \int_0^{1}\frac{x^{\alpha-1}\ln x}{1-x}\,\mathrm{d}x=-\psi'(\alpha); $$

特别地，

$$ \int_0^{1}\frac{\ln x}{1-x}\,\mathrm{d}x=-\psi'(1)=-\frac{\pi^{2}}{6}. $$

方法：对 $\displaystyle\int_0^{1}\frac{x^{\alpha-1}-1}{1-x}\,\mathrm{d}x=\psi(1)-\psi(\alpha)$ 关于 $\alpha$ 求导，或对 $\mathrm{B}(\alpha,1-\beta)$ 求导后令 $\beta\to1^{-}$。

#### 习题（p248–249）

**习题 A-1** @248

求实数 $a$ 的取值范围，使得积分

$$\int_{0}^{+\infty}\frac{\mathrm{d}x}{x^{a}(x+1)(x+2)(x+3)}$$

收敛，并计算该积分。

**习题 A-2** @248

试计算如下积分：

(1) $\displaystyle\int_{0}^{1}\frac{\ln(1+x)}{x}\,\mathrm{d}x$；

(2) $\displaystyle\int_{0}^{1}\frac{\ln(1+x^{2})}{x}\,\mathrm{d}x$，$p,q>0$（原书此处附 $p,q>0$，与积分式不符，疑为衍文）；

(3) $\displaystyle\int_{0}^{1}\frac{\ln(1+x+x^{2})}{x}\,\mathrm{d}x$；

(4) $\displaystyle\int_{0}^{1}\frac{\ln(1-x+x^{2})}{x}\,\mathrm{d}x$。

**习题 A-3** @248

设 $n\geqslant 2$，试用多种方法证明

$$\prod_{k=0}^{n-1}\sin\left(x+\frac{k\pi}{n}\right)=\frac{\sin nx}{2^{n-1}}.$$

**习题 A-4** @248

设 $n\geqslant 2$，证明：

$$\prod_{k=1}^{n-1}\sin\frac{k\pi}{n}=\frac{n}{2^{n-1}}.$$

**习题 A-5** @248

设 $n\geqslant 2$，证明：

$$\prod_{k=1}^{n-1}\Gamma\left(\frac{k}{n}\right)=\frac{1}{\sqrt{n}}(2\pi)^{\frac{n-1}{2}}.$$

**习题 A-6** @248

计算

$$\int_{0}^{1}\ln\Gamma(x)\,\mathrm{d}x.$$

**习题 A-7** @248

设 $f\in C^{1}(\mathbb{R})$ 以 $1$ 为周期，$\displaystyle f(x)+f\left(x+\frac{1}{2}\right)=f(2x)$。证明：$f\equiv 0$。

**习题 B-1** @249

证明：

$$\int_{0}^{+\infty}\frac{\mathrm{e}^{-x}-\cos x}{x}\,\mathrm{d}x=0.$$

**习题 B-2** @249

计算

$$\int_{0}^{+\infty}\frac{\cos x-\cos x^{2}}{x}\,\mathrm{d}x.$$

**习题 B-3** @249

计算

$$\int_{-\infty}^{+\infty}\sin t^{2}\,\mathrm{d}t.$$

**习题 B-4** @249

计算

$$\lim_{x\to 0^{+}}\sum_{n=1}^{\infty}\frac{nx^{2}}{1+n^{3}x^{3}}.$$

**习题 B-5** @249

计算

$$\int_{0}^{+\infty}\frac{\ln x}{x^{2}-1}\,\mathrm{d}x.$$

**习题 B-6** @249

设 $p,q>1$ 为对偶数，$\displaystyle\sum_{n=1}^{\infty}|a_{n}|^{p}$ 和 $\displaystyle\sum_{n=1}^{\infty}|b_{n}|^{q}$ 收敛。证明如下离散型的 Hardy–Hilbert 不等式：

$$\sum_{m=1}^{\infty}\sum_{n=1}^{\infty}\frac{a_{m}b_{n}}{m+n}\leqslant\frac{\pi}{\sin\frac{\pi}{p}}\left(\sum_{n=1}^{\infty}|a_{n}|^{p}\right)^{\frac{1}{p}}\left(\sum_{n=1}^{\infty}|b_{n}|^{q}\right)^{\frac{1}{q}}.$$

**习题 B-7** @249

计算 $\psi$ 在

$$\frac{1}{2},\ \frac{1}{3},\ \frac{2}{3},\ \frac{1}{4},\ \frac{3}{4},\ \frac{1}{5},\ \frac{1}{6},\ \frac{5}{6}$$

等点的值。

**习题 B-8** @249

证明 $\Gamma$ 函数在定义域内解析。

**习题 B-9** @249

证明例 9.4.7 中的结论。

### 10.5 变分法初步（p250–274）

**注 (变分学与问题 (P))** @250

变分学研究泛函极值问题，其定义域通常是函数空间，自变量是函数。考虑

$$ J(\boldsymbol y)=\int_a^b F(x,\boldsymbol y(x),\boldsymbol y'(x),\cdots,\boldsymbol y^{(n)}(x))\,\mathrm{d}x, \tag{10.5.1} $$

其中 $\boldsymbol y$ 满足约束 $\boldsymbol y\in Y\subseteq C^n([a,b];\mathbb{R}^m)$ (10.5.2)。问题 (P)：寻找 $\bar{\boldsymbol y}\in Y$ 使

$$ J(\bar{\boldsymbol y})=\inf_{\boldsymbol y\in Y}J(\boldsymbol y). \tag{10.5.3} $$

（原书脚注 1：本节为选讲内容）

#### 必要条件, Euler–Lagrange 方程 @250

**定理 10.5.1 (Euler–Lagrange 方程)** @250

设 $F\in C^1([a,b]\times\mathbb{R}^m\times\mathbb{R}^m)$，给定 $\boldsymbol y_1,\boldsymbol y_2\in\mathbb{R}^m$，取 $n=1$ 及

$$ Y=\{\boldsymbol y\in C^1([a,b];\mathbb{R}^m)\mid \boldsymbol y(a)=\boldsymbol y_1,\ \boldsymbol y(b)=\boldsymbol y_2\}, \tag{10.5.4} $$

$$ J(\boldsymbol y)=\int_a^b F(x,\boldsymbol y(x),\boldsymbol y'(x))\,\mathrm{d}x. \tag{10.5.5} $$

若 $\bar{\boldsymbol y}\in Y$ 是问题 (P) 的解，则 $x\mapsto\nabla_{\boldsymbol z}F(x,\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x))$ 连续可微，且

$$ \nabla_{\boldsymbol y}F(x,\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x))-\frac{\mathrm{d}}{\mathrm{d}x}\left(\nabla_{\boldsymbol z}F(x,\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x))\right)=\boldsymbol 0. \tag{10.5.6} $$

**注 (方程名称与解的光滑性)** @251

(10.5.6) 称为 Euler–Lagrange 方程。定理中 $x\mapsto\nabla_{\boldsymbol z}F(x,\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x))$ 连续可微的结论表明，变分问题的最优解通常具有较好的光滑性。证明中取试验函数空间

$$ C_0^1([a,b];\mathbb{R}^m)=\{\boldsymbol\varphi\in C^1([a,b];\mathbb{R}^m)\mid \boldsymbol\varphi(a)=\boldsymbol\varphi(b)=\boldsymbol 0\}, \tag{10.5.7} $$

$m=1$ 时简记为 $C_0^1[a,b]$；并令 $G(\alpha)=J(\bar{\boldsymbol y}+\alpha\boldsymbol\varphi)$，用 $G'(0)=0$ 与引理 10.5.2 导出结论。

**引理 10.5.2 (变分法基本引理)** @251

设 $\boldsymbol f\in L^1([a,b];\mathbb{R}^m)$ 满足

$$ \int_a^b \boldsymbol f(x)\cdot\boldsymbol\varphi'(x)\,\mathrm{d}x=0,\qquad \forall \boldsymbol\varphi\in C_0^1([a,b];\mathbb{R}^m), \tag{10.5.8} $$

则 $\boldsymbol f$ 在 $[a,b]$ 上几乎处处等于常量。

**定理 10.5.3 (二阶必要条件)** @252

设 $F\in C^2([a,b]\times\mathbb{R}^m\times\mathbb{R}^m)$，$Y$、$J$ 由 (10.5.4)、(10.5.5) 定义。若 $\bar{\boldsymbol y}\in Y$ 是问题 (P) 的解，则对任何 $\boldsymbol\varphi\in C_0^1([a,b];\mathbb{R}^m)$，

$$ \int_a^b\begin{pmatrix}\boldsymbol\varphi(x)\\[2pt]\boldsymbol\varphi'(x)\end{pmatrix}^{\!T} \begin{pmatrix}F_{\boldsymbol y\boldsymbol y}&F_{\boldsymbol y\boldsymbol z}\\F_{\boldsymbol z\boldsymbol y}&F_{\boldsymbol z\boldsymbol z}\end{pmatrix} \begin{pmatrix}\boldsymbol\varphi(x)\\[2pt]\boldsymbol\varphi'(x)\end{pmatrix}\mathrm{d}x\geqslant 0, \tag{10.5.11} $$

其中矩阵在 $(x,\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x))$ 处取值。特别地，

$$ F_{\boldsymbol z\boldsymbol z}(x,\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x))\geqslant 0,\qquad \forall x\in[a,b]. \tag{10.5.12} $$

#### 特殊情形的 Euler–Lagrange 方程 @253

**注 (Euler–Lagrange 方程的展开式)** @253

将 (10.5.6) 展开得

$$ \nabla_{\boldsymbol y}F=F_{\boldsymbol z x}+F_{\boldsymbol z\boldsymbol y}\bar{\boldsymbol y}'(x)+F_{\boldsymbol z\boldsymbol z}\bar{\boldsymbol y}''(x), \tag{10.5.13} $$

其中右端均在 $(x,\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x))$ 处取值。这是关于 $\bar{\boldsymbol y}$ 的二阶（拟线性）微分方程组。

**构造 (情形 I：$F$ 不依赖于 $\boldsymbol y$)** @254

设 $F(x,\boldsymbol y,\boldsymbol z)=G(x,\boldsymbol z)$，则 (10.5.6) 化为 $\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\nabla_{\boldsymbol z}G(x,\bar{\boldsymbol y}'(x))\right)=\boldsymbol 0$，即

$$ \nabla_{\boldsymbol z}G(x,\bar{\boldsymbol y}'(x))=\boldsymbol C, \tag{10.5.14} $$

其中 $\boldsymbol C$ 是常向量。（原书此处作 $\boldsymbol C\in\mathbb{R}^n$，按上下文应为 $\mathbb{R}^m$）

**构造 (情形 II：$F$ 不依赖于 $x$，Beltrami 恒等式)** @254

设 $F(x,\boldsymbol y,\boldsymbol z)=G(\boldsymbol y,\boldsymbol z)$，则由 (10.5.13) 可得

$$ G(\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x))-\langle\nabla_{\boldsymbol z}G(\bar{\boldsymbol y}(x),\bar{\boldsymbol y}'(x)),\bar{\boldsymbol y}'(x)\rangle=C, \tag{10.5.15} $$

其中 $C$ 为常数；即 $\dfrac{\mathrm{d}}{\mathrm{d}x}\left(G(\bar{\boldsymbol y},\bar{\boldsymbol y}')-\langle\nabla_{\boldsymbol z}G(\bar{\boldsymbol y},\bar{\boldsymbol y}'),\bar{\boldsymbol y}'\rangle\right)=0$。

**构造 (情形 III：$F$ 只依赖于 $\boldsymbol z$)** @254

设 $F(x,\boldsymbol y,\boldsymbol z)=G(\boldsymbol z)$ 且 $G_{\boldsymbol z\boldsymbol z}$ 非奇异，则 (10.5.13) 给出 $G_{\boldsymbol z\boldsymbol z}\bar{\boldsymbol y}''(x)=\boldsymbol 0$，故 $\bar{\boldsymbol y}''(x)=\boldsymbol 0$，即

$$ \bar{\boldsymbol y}(x)=\boldsymbol\xi+x\boldsymbol\eta, \tag{10.5.16} $$

其中 $\boldsymbol\xi,\boldsymbol\eta$ 为常向量。（原书作 $\boldsymbol\xi,\boldsymbol\eta\in\mathbb{R}^n$，按上下文应为 $\mathbb{R}^m$）

**构造 (情形 IV：$F$ 不依赖于 $\boldsymbol z$)** @254

设 $F(x,\boldsymbol y,\boldsymbol z)=G(x,\boldsymbol y)$。在 $Y$ 取 (10.5.4) 的情况下，问题 (P) 本质上退化为函数极值问题，变分解 $\bar{\boldsymbol y}$ 满足逐点极小条件

$$ G(x,\bar{\boldsymbol y}(x))=\min_{\boldsymbol y\in\mathbb{R}^m}G(x,\boldsymbol y),\qquad \forall x\in[a,b]. $$

这样的问题通常没有多大意义；但若另有积分约束等约束，则即使 $F$ 不含 $\boldsymbol z$，变分问题仍有意义。

#### 捷线问题 @255

**注 (捷线问题的历史)** @255

捷线问题（最速降线问题）的提出与解决是变分学发展的重要标志：1662 年 Fermat 由最短时间原理得到光线折射结果；1685 年 Newton 研究了刻画最小阻尼的旋转刚体问题。1696 年 6 月 Johann Bernoulli 以此问题挑战数学界；问题最早由 Galileo 提出但解答错误；1697 年由 Johann Bernoulli、Jacob Bernoulli、Leibniz、Newton、L'Hôpital 与 Tschirnhaus 各自独立解决。1744 年 Euler 得到一阶必要条件（Euler 方程），1755 年 Lagrange 引入 $\delta$ 变分，1756 年 Euler 将该学科称为变分学。

**构造 (捷线问题的数学表述)** @256

在铅直平面内取直角坐标系，纵轴 $y$ 向下，给定 $(0,0)$ 与 $(a,b)$，$a>0,b>0$。质点质量 $m$，受重力从静止沿曲线 $y(\cdot)$ 下滑。由能量守恒 $\frac12 mv^2(t)=mg\psi(t)$ 与弧长微元得所需时间

$$ T=J(y(\cdot))=\int_0^a\frac{\sqrt{1+(y'(x))^2}}{\sqrt{2gy(x)}}\,\mathrm{d}x, $$

于是问题化为在 $Y=\{y\in C^1[0,a]\mid y(0)=0,\ y(a)=b\}$ 中极小化 $J$。

**例 (捷线问题的最优解为摆线)** @256

$J$ 的被积函数不含 $x$，由 (10.5.15) 得常数 $C$ 使

$$ \sqrt{\bar y(x)}\sqrt{1+(\bar y'(x))^2}=\frac1C. \tag{10.5.17} $$

令 $r=\dfrac{1}{2C^2}$，作变换 $\bar y=2r\sin^2\dfrac\theta2$，结合 $\bar y(0)=0$ 得

$$ x=r(\theta-\sin\theta),\qquad \bar y=r(1-\cos\theta),\qquad \theta\in[0,\Theta], \tag{10.5.18} $$

其中 $r,\Theta$ 由 $a=r(\Theta-\sin\Theta)$、$b=r(1-\cos\Theta)$ 确定 (10.5.19)，即最优解为过两点的摆线。

**注 (解不属于 $C^1$：逐段光滑函数类)** @257

上述解满足 $\bar y'_+(0)=\lim_{\theta\to0^+}\dfrac{r(1-\cos\theta)}{r(\theta-\sin\theta)}=+\infty$，在 $[0,a]$ 上不连续可导，不满足 $\bar y\in Y$。可说明原问题在严格意义上没有最优解，故须把 $y(\cdot)$ 的选取范围至少扩大到“闭区间上连续、内部连续可导”的函数类，通常在逐段光滑函数类中考虑变分问题。（原书脚注 5：函数在整区间上连续，且存在区间的一个划分，使其在每个小区间上 $k$ 次连续可导）

#### 最优解的充要条件 @257

**注 (存在性曾被忽视：Gauss 与 Weierstrass)** @257

Gauss 曾说：若积分泛函总是非负，则一定有函数使积分达到最小值。19 世纪末 Weierstrass 给出反例，说明事实并非如此。

**例 (Weierstrass 反例：下确界取不到)** @257

在 $[-1,1]$ 上的 $C^1$ 函数类中，满足 $y(1)=1,\ y(-1)=-1$，极小化

$$ I(y(\cdot))=\int_{-1}^1\left|x\frac{\mathrm{d}y(x)}{\mathrm{d}x}\right|^2\mathrm{d}x . $$

取 $y_\varepsilon(x)=\dfrac{\arctan(x/\varepsilon)}{\arctan(1/\varepsilon)}$，由控制收敛定理 $\lim_{\varepsilon\to0^+}I(y_\varepsilon)=0$，故下确界为 $0$，但不存在满足条件的 $y$ 使 $I(y)=0$，即无最优解。

**定理 10.5.4 (凸泛函的充要条件)** @258

设 $F\in C^1([a,b]\times\mathbb{R}^m\times\mathbb{R}^m)$，$Y$、$J$ 由 (10.5.4)、(10.5.5) 定义。若 $F(x,\boldsymbol y,\boldsymbol z)$ 关于 $(\boldsymbol y,\boldsymbol z)$ 是凸函数，则 (10.5.6) 是 $\bar{\boldsymbol y}\in Y$ 为问题 (P) 的解的充要条件。

**例 10.5.1 (二次泛函的极小)** @258

在 $Y=\{f\in C^1[0,1]\mid f(0)=0,\ f(1)=1\}$ 中求 $\displaystyle\int_0^1\left(|f'(x)|^2+|f(x)-1|^2\right)\mathrm{d}x$ 的最小值。Euler–Lagrange 方程为 $\bar f-1-\bar f''=0$，结合边界条件得

$$ \bar f(x)=1-\frac{\mathrm{e}^{1-x}-\mathrm{e}^{x-1}}{\mathrm{e}-\mathrm{e}^{-1}},\qquad x\in[0,1], $$

最小值由定理 10.5.4 保证，为 $\dfrac{\mathrm{e}^2+1}{\mathrm{e}^2-1}$。

**例 10.5.2 (不等式的最佳常数)** @259

求使下式成立的最佳常数 $B$：

$$ \int_0^1 f(x)\,\mathrm{d}x\leqslant B\left(\int_0^1|f'(x)|^2\,\mathrm{d}x\right)^{\frac12},\qquad \forall f\in C_0^1[0,1]. \tag{10.5.20} $$

先设最佳常数可达到，对 $F(\alpha;f)$ 在 $\alpha=0$ 取最大值求导，得 $\bar f''+\lambda=0$，结合 $\bar f(0)=\bar f(1)=0$ 得 $\bar f(x)=\dfrac{\lambda}{2}x(1-x)$。再取 $g=\dfrac{x(1-x)}{2}$，由 $\int_0^1 f\,\mathrm{d}x=-\int_0^1 f g''\,\mathrm{d}x=\int_0^1 f'g'\,\mathrm{d}x$ 及 Cauchy–Schwarz 不等式得 $B=\dfrac{1}{\sqrt{12}}$，等号当且仅当 $f(x)=Cx(1-x)$（$C\geqslant0$ 为常数）。

**注 (例 10.5.2 的方法论)** @260

就解题而言，上例中前面大半部分讨论可以去除；但从思想上看，由必要条件猜出候选解、再借助不等式验证其最优性，对求解类似问题有启发作用。

#### 存在问题简介 @260

**注 (Hilbert 23 问题与变分学)** @260

研究变分问题最优解的存在性十分必要。Hilbert 在 1900 年国际数学家大会上提出的 23 个问题中，第 23 个涉及变分学的进一步发展，第 19、20 个也与变分学紧密相关；其中关于变分学发展的重要部分是变分问题最优解的存在性。

**构造 (研究存在性的一般思路)** @260

基本路线为：泛函有下界 $\Rightarrow$ 极小化序列存在 $\Rightarrow$ 极小化序列有界 $\Rightarrow$ 极小化序列有收敛子列 $\Rightarrow$ 泛函下半连续 $\Rightarrow$ 最优解存在（图 10.4）。关键困难在于第三步、第四步中 $X_p$ 采用什么范数与收敛性。

**注 (Poincaré 不等式的最佳常数)** @261

考虑

$$ \int_a^b|f(x)|^p\,\mathrm{d}x\leqslant C_p\int_a^b|f'(x)|^p\,\mathrm{d}x,\qquad \forall f\in C_0^1[a,b], \tag{10.5.21} $$

其中 $1<p<+\infty$；寻求使 (10.5.21) 成立的最佳常数 $C_p$，可转化为变分问题 $(\mathcal V_p)$。

**构造 (变分问题 $(\mathcal V_p)$)** @261

令 $X_p=\{f\in C_0^1[a,b]\mid \|f\|_{L^p[a,b]}=1\}$，寻找 $\bar f\in X_p$ 使

$$ \int_a^b|\bar f'(x)|^p\,\mathrm{d}x=\inf_{f\in X_p}\int_a^b|f'(x)|^p\,\mathrm{d}x. \tag{10.5.22} $$

**注 (存在性研究的困难：范数与下半连续性)** @261

$J_p(f)=\int_a^b|f'(x)|^p\,\mathrm{d}x$ 有下界，故有极小化序列 $\{f_k\}$ 满足 $\lim_{k\to\infty}J_p(f_k)=\inf_{f\in X_p}J_p(f)$ (10.5.23)。泛函下半连续性指 $g_k\to g$ 时

$$ J_p(g)\leqslant\varliminf_{k\to+\infty}J_p(g_k). \tag{10.5.24} $$

若用 $C_0^1[a,b]$ 的通常范数 $\|f\|=\max_{x\in[a,b]}\sqrt{|f'(x)|^2+|f(x)|^2}$（或等价的 $\||f|\|=\max|f'(x)|$），得不到极小化序列的有界性；用通常收敛性时虽有下半连续性，但 $\{f_k\}$ 有界也得不到收敛子列，下半连续性用不上。

**注 (弱解与 Lebesgue 积分)** @261

Lebesgue 积分比 Riemann 积分更适合研究变分解的存在性。若 (10.5.21) 成立，则对任何满足 $\int_a^b h(x)\,\mathrm{d}x=0$ 的 $h\in L^p[a,b]$，记

$$ f(x)=f(a)+\int_a^x h(t)\,\mathrm{d}t,\qquad \forall x\in[a,b], \tag{10.5.25} $$

则

$$ \int_a^b|f(x)|^p\,\mathrm{d}x\leqslant C_p\int_a^b|h(x)|^p\,\mathrm{d}x. \tag{10.5.26} $$

（原书 (10.5.26) 右端积分限作 $\int_0^1$，按上下文应为 $\int_a^b$，此处按 $\int_a^b$ 录）

**定义 (空间 $W_0^{1,p}(a,b)$)** @262

此时在几乎处处意义下 $f'=h$，而 $h\in L^1[a,b]$，故 $f\in AC[a,b]$。记

$$ W_0^{1,p}(a,b)=\{f\in AC[a,b]\mid f(a)=f(b)=0,\ f'\in L^p[a,b]\}. $$

（原书条件写作 $f'\in L^p[0,1]$，与区间 $[a,b]$ 不合；原书脚注 7：习惯上不写成 $W_0^{1,p}[a,b]$）

**构造 (变分问题 $(\mathcal L_p)$ 与弱解)** @262

把 $(\mathcal V_p)$ 中泛函的定义域扩充为 $Y_p=\{f\in W_0^{1,p}(a,b)\mid \|f\|_{L^p[a,b]}=1\}$，引入变分问题 $(\mathcal L_p)$：寻找 $\bar f\in Y_p$ 使

$$ \int_a^b|\bar f'(x)|^p\,\mathrm{d}x=\inf_{f\in Y_p}\int_a^b|f'(x)|^p\,\mathrm{d}x. \tag{10.5.27} $$

$X_p\subset Y_p$ 且两者的下确界相等 (10.5.28)。若 $(\mathcal V_p)$ 有最优解 $\bar f$，它也是 $(\mathcal L_p)$ 的最优解；反之若 $(\mathcal L_p)$ 的最优解 $\bar f\in C_0^1[a,b]$，它也是 $(\mathcal V_p)$ 的最优解。若 $(\mathcal L_p)$ 的最优解均不属于 $C_0^1[a,b]$，则 $(\mathcal V_p)$ 无最优解；通常称 $(\mathcal L_p)$ 的最优解为 $(\mathcal V_p)$ 的弱解。

**注 (讨论 $(\mathcal L_p)$ 的困难：需要有界性与弱收敛)** @262

在 $Y_p$ 中引入范数 $\|f\|_{Y_p}=\|f'\|_p$，可使极小化序列按此范数有界；但若仍以 $\|g_k-g\|_p\to0$ 定义收敛，极小化序列不一定有收敛子列，故须引入更弱的收敛性——弱收敛。完整理论涉及赋范线性空间的对偶空间理论，本教材不展开。（原书脚注 8）

**定义 (弱收敛与强收敛)** @262

设 $p\in(1,+\infty)$，$E\subseteq\mathbb{R}^n$ 为测度非零的可测集，$q$ 为 $p$ 的对偶数。称 $\{g_k\}$ 在 $L^p(E)$ 中弱收敛于 $g$，若

$$ \lim_{k\to+\infty}\int_{\mathbb{R}^n}g_k(x)\varphi(x)\,\mathrm{d}x=\int_{\mathbb{R}^n}g(x)\varphi(x)\,\mathrm{d}x,\qquad \forall\varphi\in L^q(E), \tag{10.5.29} $$

此时 $g$ 称 $\{g_k\}$ 的弱极限；若

$$ \lim_{k\to+\infty}\|g_k-g\|_{L^p(E)}=0, \tag{10.5.30} $$

则称 $\{g_k\}$ 强收敛于 $g$，$g$ 称（强）极限。由 Hölder 不等式，强收敛蕴涵弱收敛。（原书 (10.5.29) 积分写在 $\mathbb{R}^n$ 上；脚注 9：不考虑 $p=1$ 与 $p=+\infty$）

**定义 (弱闭集与强闭集)** @263

称 $L^p(E)$ 中集合 $A$ 是弱闭的，若 $A$ 中弱收敛点列的弱极限均属于 $A$。称 $A$ 是闭的，若 $A$ 中 Cauchy 列的（强）极限均属于 $A$；为区别于弱闭，$L^p(E)$ 中的闭集又称为强闭集。

**引理 10.5.5 (Clarkson 不等式的初等形式)** @263

设 $q\in[2,+\infty)$，$p=\dfrac{q}{q-1}$，则对任何 $\boldsymbol\xi,\boldsymbol\eta\in\mathbb{R}^n$，

$$ \left(\frac{|\boldsymbol\xi+\boldsymbol\eta|}{2}\right)^q+\left(\frac{|\boldsymbol\xi-\boldsymbol\eta|}{2}\right)^q\leqslant\left(\frac{|\boldsymbol\xi|^p+|\boldsymbol\eta|^p}{2}\right)^{\frac qp}, \tag{10.5.31} $$

$$ \left(\frac{|\boldsymbol\xi+\boldsymbol\eta|}{2}\right)^q+\left(\frac{|\boldsymbol\xi-\boldsymbol\eta|}{2}\right)^q\leqslant\frac{|\boldsymbol\xi|^q+|\boldsymbol\eta|^q}{2}. \tag{10.5.32} $$

(10.5.32) 易证，且是 (10.5.31) 与幂平均不等式的直接推论。

**定理 10.5.6 (Clarkson 不等式)** @264

设 $p\in(1,+\infty)$，$E\subseteq\mathbb{R}^n$ 测度非零，则对任何 $\boldsymbol\varphi,\boldsymbol\psi\in L^p(E;\mathbb{R}^m)$，

$$ \int_E\left|\frac{\boldsymbol\varphi+\boldsymbol\psi}{2}\right|^p\mathrm{d}x+\int_E\left|\frac{\boldsymbol\varphi-\boldsymbol\psi}{2}\right|^p\mathrm{d}x\leqslant\frac12\int_E|\boldsymbol\varphi|^p\mathrm{d}x+\frac12\int_E|\boldsymbol\psi|^p\mathrm{d}x,\quad 2\leqslant p<+\infty, \tag{10.5.36} $$

$$ \left(\int_E\left|\frac{\boldsymbol\varphi+\boldsymbol\psi}{2}\right|^p\mathrm{d}x\right)^{\frac{1}{p-1}}+\left(\int_E\left|\frac{\boldsymbol\varphi-\boldsymbol\psi}{2}\right|^p\mathrm{d}x\right)^{\frac{1}{p-1}}\leqslant\left(\frac12\int_E|\boldsymbol\varphi|^p\mathrm{d}x+\frac12\int_E|\boldsymbol\psi|^p\mathrm{d}x\right)^{\frac{1}{p-1}},\quad 1<p\leqslant2. \tag{10.5.37} $$

**定理 10.5.7 (凸闭集的最佳逼近)** @265

设 $p\in(1,+\infty)$，$q$ 为 $p$ 的对偶数，$E\subseteq\mathbb{R}^n$ 可测且测度非零，$X$ 为 $L^q(E)$ 中的非空凸闭集，$g_0\in L^q(E)\setminus X$，则存在唯一的 $g^*\in X$ 使

$$ \int_E|g^*(x)-g_0(x)|^q\,\mathrm{d}x=L\equiv\inf_{g\in X}\int_E|g(x)-g_0(x)|^q\,\mathrm{d}x, \tag{10.5.40} $$

且 $g^*$ 由变分不等式刻画：

$$ \int_E|g_0-g^*|^{q-2}(g_0-g^*)(g-g^*)\,\mathrm{d}x\leqslant0,\qquad \forall g\in X. \tag{10.5.41} $$

当 $X$ 是闭线性子空间时，$f=|g_0-g^*|^{q-2}(g_0-g^*)\in L^p(E)$ 满足 $\int_E f g\,\mathrm{d}x=0\ (\forall g\in X)$ (10.5.42)，且 $\int_E f g_0\,\mathrm{d}x=L$。

**定理 10.5.8 (弱下半连续性与 Mazur 定理)** @267

设 $1<p<+\infty$，$E\subseteq\mathbb{R}^n$ 为测度非零的可测集，$\{f_k\}$ 在 $L^p(E)$ 中弱收敛于 $f$，则 (i)

$$ \|f\|_{L^p(E)}\leqslant\varliminf_{k\to+\infty}\|f_k\|_{L^p(E)}; \tag{10.5.43} $$

(ii) 设 $X=\overline{\mathrm{co}}\,F$ 为 $F=\{f_k\mid k\geqslant1\}$ 在 $L^p(E)$ 中的凸闭包，则 $f\in X$；(iii) 存在 $\{f_k\}$ 的凸组合序列在 $L^p(E)$ 中强收敛于 $f$。（(iii) 即 Mazur 定理的特例）

**注 (凸集的强闭与弱闭等价)** @268

由定理 10.5.8 可得：在 $L^p(E)$ 中，对凸集而言强闭等价于弱闭。

**定义 (线性泛函与有界线性泛函)** @268

称 $T$ 是 $L^p(E)$ 上的线性泛函，若 $T:L^p(E)\to\mathbb{R}$ 线性：

$$ T(\alpha g+\beta h)=\alpha T(g)+\beta T(h),\qquad \forall g,h\in L^p(E);\ \alpha,\beta\in\mathbb{R}. \tag{10.5.45} $$

若存在常数 $M>0$ 使

$$ |T(g)|\leqslant M\|g\|_{L^q(E)},\qquad \forall g\in L^p(E), \tag{10.5.46} $$

则称 $T$ 为 $L^p(E)$ 上的有界线性泛函。（原书此处泛函定义在 $L^p$ 而范数取 $L^q$，与定理 10.5.9 中 $T$ 定义在 $L^q(E)$ 不合，疑误）

**定理 10.5.9 (Riesz 表示定理)** @268

设 $1<p<+\infty$，$q$ 为 $p$ 的对偶数，$E\subseteq\mathbb{R}^n$ 为测度非零的可测集，$T$ 是 $L^q(E)$ 上的有界线性泛函，则存在 $f\in L^p(E)$ 使

$$ T(g)=\int_E f(x)g(x)\,\mathrm{d}x,\qquad \forall g\in L^q(E). \tag{10.5.47} $$

**定理 10.5.10 (有界列存在弱收敛子列)** @269

设 $1<p<+\infty$，$E\subseteq\mathbb{R}^n$ 为测度非零的可测集，则 $L^p(E)$ 中的有界列有弱收敛子列。证明用 $L^q(E)$ 的可分性与对角线法，取可数稠密集 $G$ 如 (10.5.50)。（原书脚注 13：在 Riemann 积分框架下不成立这样的结果，这是讨论变分问题存在性时通常使用 Lebesgue 积分的主要原因）

**注 (证明的副产品：弱列紧与弱$^*$ 收敛)** @270

上述证明实际上（结合 Mazur 定理）证明了 $L^q(E)$ 的单位闭球是弱列紧的；本质上是如下结果：设 $X$ 为可分赋范线性空间，则其对偶空间中的有界列有弱$^*$ 收敛的子列。

**注 (问题 $(\mathcal L_p)$ 必有最优解)** @270

取极小化序列 $\{f_k\}$，则 $\{f_k'\}$ 在 $L^p[a,b]$ 中有界；由定理 10.5.10 取其弱收敛子列，设 $f_k'\rightharpoonup\bar h$，令 $\bar f(x)=\int_a^x\bar h(t)\,\mathrm{d}t$，则 $\bar f\in W_0^{1,p}(a,b)$ 且 $\|\bar f\|_{L^p}=1$（后一等式用控制收敛定理）；再由定理 10.5.8 得 $\int_a^b|\bar f'|^p\leqslant L$，故 $\bar f$ 是 $(\mathcal L_p)$ 的最优解。

**注 (最优解满足的 Euler 方程)** @271

对 $\bar f$ 作变分 $\bar f+\alpha f$ 得 $F'(0)=0$，直接计算并分部积分，由引理 10.5.2 及 $H(x)=\int_a^x|\bar f'|^{p-2}\bar f'$ 的连续可微性，可得 $\bar f$ 连续可微且

$$ \left(|\bar f'(x)|^{p-2}\bar f'(x)\right)'+L|\bar f(x)|^{p-2}\bar f(x)=0,\qquad x\in[a,b]. \tag{10.5.54} $$

这再次表明变分解有较好的光滑性，也说明原变分问题 $(\mathcal V_p)$ 有解。

**构造 (问题 $(\mathcal V_p)$ 的进一步求解)** @271

不妨设 $[a,b]=[0,1]$。$p\geqslant2$ 时由 (10.5.54) 得

$$ (p-1)|\bar f'(x)|^{p-2}\bar f''(x)+L|\bar f(x)|^{p-2}\bar f(x)=0,\qquad x\in[0,1], \tag{10.5.55} $$

两边乘 $p\bar f'(x)$ 并积分，得存在常数 $M$ 使

$$ (p-1)|\bar f'(x)|^p+L|\bar f(x)|^p=M,\qquad x\in[0,1]. \tag{10.5.56} $$

$p\in(1,2)$ 时 (10.5.55) 有问题，但利用 $\bar\psi=|\bar f'|^{p-2}\bar f'$ 的连续可微性可直接得到同一结论；故无论 $p\geqslant2$ 还是 $p<2$，(10.5.56) 都成立。

**注 (最优解的不变号性、单峰性与对称性)** @272

由 (10.5.56) 得 $L|\bar f|^p\leqslant M$ 且 $M>0$。若存在 $c\in(a,b)$ 使 $\bar f(c)=0$，则对 $\tilde f(x)=\bar f(cx)$ 有 $\tilde L=c^pL<L$，与 $\bar f$ 为 $(\mathcal V_p)$ 的解矛盾，故 $\bar f$ 在 $(0,1)$ 上恒正或恒负，不妨设恒正。由 (10.5.54) 知 $|\bar f'|^{p-2}\bar f'$ 严格单减，故 $\bar f$ 有唯一最大值点 $\alpha\in(0,1)$，且 $\bar f$ 关于 $x=\frac12$ 对称，从而 $\alpha=\frac12$。（原书脚注 14：对称性亦可类似证明）

**构造 (问题 $(\mathcal V_p)$ 的解与 $L$ 的值)** @272

记 $A=\bar f(\alpha)$，则 $M=LA$，(10.5.57) 即 $\bar f'(x)=\left(\dfrac{L}{p-1}\right)^{1/p}\left(A^p-\bar f^p(x)\right)^{1/p}$。令 $F(s)=\int_0^s(1-t^p)^{-1/p}\,\mathrm{d}t$，积分得

$$ \left(\frac{L}{p-1}\right)^{\frac1p}x=F\left(\frac{\bar f(x)}{A}\right),\qquad \left(\frac{L}{p-1}\right)^{\frac1p}\alpha=F(1)=\frac1p\int_0^1(1-s)^{-\frac1p}s^{\frac1p-1}\,\mathrm{d}s=\frac{\pi}{p\sin\frac{\pi}{p}}, $$

由 $\alpha=\frac12$ 得 $L=\dfrac{(p-1)(2\pi)^p}{\left(p\sin\frac{\pi}{p}\right)^p}$。

**构造 (最佳常数的 Poincaré 不等式)** @273

将 $L$ 代回即得

$$ \int_0^1|f(x)|^p\,\mathrm{d}x\leqslant\frac{\left(p\sin\frac{\pi}{p}\right)^p}{(p-1)(2\pi)^p}\int_0^1|f'(x)|^p\,\mathrm{d}x,\qquad \forall f\in C_0^1[0,1], \tag{10.5.58} $$

且等号成立当且仅当存在常数 $C$ 使

$$ f(x)=CF^{-1}\left(\frac{\pi}{p\sin\frac{\pi}{p}}(1-|1-2x|)\right),\qquad x\in[0,1]. $$

**注 ($p=2$ 与对偶方法)** @273

$p=2$ 时上述结果可简单地通过解方程 (10.5.54) 得到，今后也可由 Fourier 级数理论得到。另外，通过对偶方法，$p<2$ 时的最佳常数可由 $p>2$ 时的最佳常数求得，反之亦然。

#### 一般变分问题解的存在性的研究思路 @273

**注 (一般变分问题的下半连续性与凸性)** @273

对 $J(f)=\int_a^b F(x,f,f')\,\mathrm{d}x$，若 $F(x,y,z)$ 关于 $(y,z)$ 连续、关于 $z$ 凸，并满足一些常规条件，则 $J(f)$ 在 $f'$ 弱收敛的意义下下半连续，相应的（对应于问题 $(\mathcal L_p)$ 的）变分问题有最优解。当 $F$ 关于 $z$ 缺乏凸性时，最优解的存在性困难更大，需进一步恰当地拓展泛函的定义域，在更大范围内寻找一种弱最优解。

**构造 (研究存在性的三步法)** @273

第一步：在集合 $X$ 上最小化 $J$，先看直接研究是否方便，有困难则转下一步。第二步：引入新问题使最优解存在，通常需 (1) 扩大定义域为 $Y$ 并定义新收敛性；(2) 使极小化序列有收敛子列；(3) 使 $J$ 在新收敛性下下半连续；多数情况下 $\inf_{Y}J=\inf_{X}J$，但非必须。第三步：研究新解 $\bar y$：若 $\bar y\in X$，或可改造出 $\bar x\in X$ 使 $J(\bar x)=J(\bar y)$，则原问题有最优解；若 $\inf_{Y}J=\inf_{X}J$ 且新解均不属于 $X$，则原问题无最优解。

#### 习题（p274）

**习题 A-1** @274

证明：对于任何 $a,b>0$，存在唯一的 $r>0$ 以及 $\theta\in(0,2\pi]$ 使得

$$a=r(\theta-\sin\theta),\qquad b=r(1-\cos\theta).$$

**习题 A-2** @274

证明 (10.5.28) 式。

**习题 A-3** @274

设 $f\in C[a,b]$。若存在 $h_{1},h_{2}\in L^{1}[a,b]$ 使得

$$f(x)=f(a)+\int_{a}^{x}h_{j}(t)\,\mathrm{d}t,\qquad \forall x\in[a,b],\ j=1,2.$$

证明：

$$\int_{a}^{b}|h_{1}(x)-h_{2}(x)|\,\mathrm{d}x=0.$$

**习题 A-4** @274

设 $1<q<+\infty$，$E\subseteq\mathbb{R}^{n}$ 为测度非零的可测集，$G$ 由 (10.5.50) 式给出。证明：$\forall g\in L^{q}(E)$，存在 $g_{\varepsilon}\in G$ 使得

$$\|g_{\varepsilon}-g\|_{L^{q}(E)}<\varepsilon.$$

**习题 B-1** @274

举例说明，对于 $A\in C([a,b];\mathbb{R}^{(2m)\times(2m)})$，$A^{\mathrm{T}}(x)=A(x)\ (\forall x\in[a,b])$，条件

$$\int_{a}^{b}\begin{pmatrix}\varphi(x)\\ \varphi'(x)\end{pmatrix}^{\mathrm{T}}A(x)\begin{pmatrix}\varphi(x)\\ \varphi'(x)\end{pmatrix}\mathrm{d}x\geqslant 0,\qquad \forall\varphi\in C_{0}^{1}([a,b];\mathbb{R}^{m})$$

并不蕴涵

$$A(x)\geqslant 0,\qquad \forall x\in[a,b].$$

## 第11章 曲线积分与曲面积分

### 11.1 第一型曲线积分（p277–288）

#### Peano 曲线，充满正方形的曲线 @278

**构造 (Peano 曲线)** @278

Peano（1890）给出连续满射 $\boldsymbol{f}:[0,1]\to[0,1]^2$，说明"曲线即连续映射"的刻画有缺陷。取

$$ W=\left\{\sum_{k=1}^{\infty}\frac{a_k}{3^k}\ \Bigm|\ a_k\in\{0,1\}\right\}, $$

在 $W$ 上令 $f\left(\sum a_k/3^k\right)=\sum a_{2k-1}/2^k$、$g\left(\sum a_k/3^k\right)=\sum a_{2k}/2^k$（(11.1.1) 式），再用连续函数的延拓定理延到 $[0,1]$；或用一致收敛级数显式构造：

$$ f(x)=\sum_{k=0}^{\infty}\frac{\varphi(9^kx)}{2^{k+1}},\qquad g(x)=f(3x), \tag{11.1.2} $$

其中 $\varphi$ 以 $1$ 为周期、取值于 $[0,1]$，在 $[0,1/6]$ 上为 $0$、$[1/3,1/2]$ 上为 $1$，其余段线性过渡。

#### 曲线 @279

**定义 (简单曲线与简单闭曲线)** @280

设 $\boldsymbol{x}:[a,b]\to\mathbb{R}^n$ 连续，且当 $a\leqslant t_1<t_2\leqslant b$、$t_1,t_2$ 不同时为 $a,b$ 时成立 $\boldsymbol{x}(t_1)\neq\boldsymbol{x}(t_2)$，则称 $\boldsymbol{x}$ 为 $\mathbb{R}^n$ 中的简单曲线，又称 Jordan 曲线；若又有 $\boldsymbol{x}(a)=\boldsymbol{x}(b)$，称为简单闭曲线（Jordan 闭曲线）。像集 $C=\boldsymbol{x}([a,b])$ 与参数方程 $\boldsymbol{x}=\boldsymbol{x}(t)$ 也沿用此名。

#### 曲线的弧长 @280

**定义 11.1.1 (曲线的弧长)** @280

对 $[a,b]$ 的划分 $P:a=t_0<t_1<\cdots<t_m=b$，定义折线长度

$$ s(\boldsymbol{x};P)=\sum_{k=1}^{m}|\boldsymbol{x}(t_k)-\boldsymbol{x}(t_{k-1})|. \tag{11.1.6} $$

若 $L=\lim\limits_{\|P\|\to0^+}s(\boldsymbol{x};P)$ 存在，则称曲线 $\boldsymbol{x}$ 可求长，$L$ 称为弧长。弧长与参数方程的选取无关。

**命题 11.1.1 (弧长极限的存在性)** @280

对简单曲线 $\boldsymbol{x}:[a,b]\to\mathbb{R}^n$，$\lim\limits_{\|P\|\to0^+}s(\boldsymbol{x};P)$ 在广义实数系中存在。因此曲线可否求长只看 $s(\boldsymbol{x};P)$ 是否有界，且只需沿任一列满足 $\|P_k\|\to0^+$ 的划分考察。

**例 11.1.1 (不可求长的曲线)** @281

设 $f(x)=\sum\limits_{n=1}^{\infty}\dfrac{\sin 4^n\pi x}{2^n}$，则 $y=f(x)\ (x\in[0,1])$ 确定的曲线不可求长：由 $f(x/4)=(f(x)+\sin\pi x)/2$ 推出 $L\geqslant2L$ 且 $L>0$，故 $L=+\infty$。其 Hausdorff 维数为 $3/2$。

**定理 11.1.2 (弧长公式)** @282

设 $\boldsymbol{x}\in C([a,b];\mathbb{R}^n)$ 是简单曲线，$\boldsymbol{x}$ 处处可导且 $\boldsymbol{x}'\in L^1[a,b]$，则 $\boldsymbol{x}$ 可求长，且

$$ s=\int_a^b|\boldsymbol{x}'(t)|\,\mathrm{d}t. \tag{11.1.9} $$

特别地，空间曲线 $y=y(x),z=z(x)$ 在 $y',z'\in L^1[a,b]$ 时 $s=\int_a^b\sqrt{1+|y'(x)|^2+|z'(x)|^2}\,\mathrm{d}x$。

**注 (弧长元与弧长参数)** @283

对 $C^1$ 简单曲线，$s(t)=\int_a^t|\boldsymbol{x}'(u)|\,\mathrm{d}u$，由此得弧长元

$$ \mathrm{d}s=|\boldsymbol{x}'(t)|\,\mathrm{d}t. \tag{11.1.14} $$

弧长 $s=s(t)$ 严格单增，其反函数 $t=t(s)$ 称为弧长参数；以 $s$ 为参数时 $\left|\dfrac{\mathrm{d}\boldsymbol{x}}{\mathrm{d}s}\right|=1$，曲线上的函数可与 $t=t(s)$ 复合而以 $s$ 为自变量。

**注 11.1.1 (弧长参数存在的条件)** @283

当 $\boldsymbol{x}\in C^1$ 时，$s$ 严格单增的充要条件是 $\{\boldsymbol{x}'=\boldsymbol{0}\}$ 为疏朗集，即它不包含任何区间。$C^1$ 简单曲线必满足此条件；反之，对 $[a,b]$ 中任一闭疏朗集 $S$，可构造 $\boldsymbol{x}\in C^1([a,b];\mathbb{R}^n)$ 使 $\{\boldsymbol{x}'=\boldsymbol{0}\}=S$。

**定理 11.1.3 (Lipschitz 曲线可求长)** @283

设 $\boldsymbol{x}:[a,b]\to\mathbb{R}^n$ 满足 Lipschitz 条件，即存在 $M>0$ 使 $|\boldsymbol{x}(t)-\boldsymbol{x}(s)|\leqslant M|t-s|$，则 $\boldsymbol{x}$ 可求长；事实上对任何划分 $P$ 有 $s(\boldsymbol{x};P)\leqslant M(b-a)$。

**注 11.1.2 (Lipschitz 条件下的进一步性质)** @283

Lipschitz 曲线绝对连续，从而几乎处处可导，且 Newton–Leibniz 公式 $\boldsymbol{x}(t)-\boldsymbol{x}(a)=\int_a^t\boldsymbol{x}'(\tau)\,\mathrm{d}\tau$ 成立。又对 $\beta>\alpha>1$，$\sum\limits_{n}\dfrac{\sin\beta^n\pi x}{\alpha^n}$ 处处不可导，故其图像在任何 $[a,b]$ 上不可求长。

**注 11.1.3 (有界变差函数)** @284

命题 11.1.1 表明 $\boldsymbol{x}$ 可求长当且仅当

$$ V_a^b(\boldsymbol{x})=\sup_{P}s(\boldsymbol{x};P)<+\infty. \tag{11.1.15} $$

满足此式的 $\boldsymbol{x}$ 称为有界变差函数（不要求连续）；它有界、几乎处处可导，导数 Lebesgue 可积。但存在严格单增而导数几乎处处为零的连续函数，对之 (11.1.9) 不成立。

**定理 11.1.4 (由积分给出的曲线)** @284

设 $\boldsymbol{\psi}\in L^1([a,b];\mathbb{R}^n)$，$\boldsymbol{x}(t)=\int_a^t\boldsymbol{\psi}(u)\,\mathrm{d}u\ (t\in[a,b])$，则曲线 $\boldsymbol{x}$ 可求长，且

$$ s=\int_a^b|\boldsymbol{\psi}(t)|\,\mathrm{d}t. \tag{11.1.16} $$

**例 11.1.2 (单位圆周的长度)** @284

$x^2+y^2=1$ 取参数 $(\cos t,\sin t)\ (t\in[0,2\pi])$，长度为 $\int_0^{2\pi}\mathrm{d}t=2\pi$，与 $\sin$ 的周期一致。改用 $y=\pm\sqrt{1-x^2}$ 得 $2\pi=4\int_0^1\dfrac{\mathrm{d}x}{\sqrt{1-x^2}}$，此式应理解为截去 $(\pm1,0)$ 附近弧段后弧长的极限，而非直接套用 (11.1.10)。

#### 第一型曲线积分 @285

**定义 11.1.2 (Riemann 框架下的第一型曲线积分)** @285

设 $\boldsymbol{x}:[a,b]\to\mathbb{R}^n$ 为可求长简单曲线，$C=\boldsymbol{x}([a,b])$，$s(t)$ 为对应于 $[a,t]$ 的弧长，$f$ 为 $C$ 上有界函数。对划分 $P$ 令

$$ L(f;P)=\sum_{k=1}^{m}\inf_{t_{k-1}\leqslant t\leqslant t_k}f(\boldsymbol{x}(t))\bigl(s(t_k)-s(t_{k-1})\bigr), \tag{11.1.18} $$

$$ U(f;P)=\sum_{k=1}^{m}\sup_{t_{k-1}\leqslant t\leqslant t_k}f(\boldsymbol{x}(t))\bigl(s(t_k)-s(t_{k-1})\bigr). \tag{11.1.19} $$

若 $\lim\limits_{\|P\|\to0^+}L(f;P)=\lim\limits_{\|P\|\to0^+}U(f;P)$，称此极限为 $f$ 沿 $C$ 的第一型曲线积分，记 $\int_C f\,\mathrm{d}s$，并称 $f$ 在 $C$ 上可积。

**定义 11.1.3 (Lebesgue 框架下的第一型曲线积分)** @286

设简单曲线 $\boldsymbol{x}$ 的弧长为 $L$。对 $E\subseteq\boldsymbol{x}(a,b)$，称 $E$ 可测是指 $s^{-1}(E)\subseteq[0,L]$ 可测，并定义 $|E|=|s^{-1}(E)|$；$f$ 可测指任何开集的原像可测。$f\geqslant0$ 时

$$ \int_C f\,\mathrm{d}s=\sup\left\{\sum_{j=1}^{N}\alpha_j|E_j|\ \Bigm|\ 0\leqslant\sum_{j=1}^{N}\alpha_j\chi_{E_j}\leqslant f\right\}, $$

一般情形定义 $\int_C f\,\mathrm{d}s=\int_C f^+\,\mathrm{d}s-\int_C f^-\,\mathrm{d}s$（两者不全为 $+\infty$），有限时称 $f$ 在 $C$ 上可积。

**命题 11.1.5 (可测性与积分化为定积分)** @286

设 $\boldsymbol{x}\in C^1([0,L];\mathbb{R}^n)$ 以弧长为参数，$C$ 为其像集，$f$ 为 $C$ 上函数，则 $f$ 在 $C$ 上可测（可积）当且仅当 $f(\boldsymbol{x}(\cdot))$ 在 $[0,L]$ 上可测（可积）；若 $f$ 在 $C$ 上可积，则

$$ \int_C f\,\mathrm{d}s=\int_0^L f(\boldsymbol{x}(s))\,\mathrm{d}s. \tag{11.1.20} $$

**定理 11.1.6 (第一型曲线积分的计算公式)** @286

设 $\boldsymbol{x}\in C^1([a,b];\mathbb{R}^n)$ 为简单曲线，$C$ 为其像集，$f$ 为 $C$ 上可测函数，则 $f$ 在 $C$ 上可积当且仅当 $f(\boldsymbol{x}(\cdot))|\boldsymbol{x}'(\cdot)|\in L^1[a,b]$，此时

$$ \int_C f\,\mathrm{d}s=\int_a^b f(\boldsymbol{x}(t))|\boldsymbol{x}'(t)|\,\mathrm{d}t. \tag{11.1.21} $$

**注 (极坐标下的计算公式)** @286

平面曲线 $C$ 以 $r=r(\theta)\ (\alpha\leqslant\theta\leqslant\beta)$ 给出时，$\mathrm{d}s=\sqrt{|r'(\theta)|^2+|r(\theta)|^2}\,\mathrm{d}\theta$，故

$$ \int_C f\,\mathrm{d}s=\int_\alpha^\beta f(r(\theta)\cos\theta,r(\theta)\sin\theta)\sqrt{|r'(\theta)|^2+|r(\theta)|^2}\,\mathrm{d}\theta. \tag{11.1.23} $$

**例 11.1.3 (三角形边界上的曲线积分)** @287

$C$ 为 $\mathbb{R}^3$ 中以 $(1,0,0),(0,1,0),(0,0,1)$ 为顶点的三角形的边界，求 $\int_C x\,\mathrm{d}s$。把它拆成三条边分别参数化，两段各贡献 $\int_0^1\sqrt{2}\,x\,\mathrm{d}x$，第三段上 $x=0$，故积分值为 $\sqrt{2}$。

**例 11.1.4 (球面与平面的交圆)** @287

$C$ 为球面 $x^2+y^2+z^2=R^2$ 与平面 $x+y+z=0$ 的交圆，求 $\int_C(x^2+y)\,\mathrm{d}s$。用轮换对称性 $\int_C x^2=\frac{1}{3}\int_C(x^2+y^2+z^2)$，得 $\frac{1}{3}\int_C R^2\,\mathrm{d}s=\frac{2\pi R^3}{3}$。

**例 11.1.5 (椭圆的周长)** @287

设 $b>a>0$，椭圆 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ 的周长为

$$ s=\int_0^{2\pi}\sqrt{a^2\sin^2\theta+b^2\cos^2\theta}\,\mathrm{d}\theta. \tag{11.1.24} $$

右端属椭圆积分，不能用基本初等函数表示为有限形式。

#### 习题（p277–289）

**习题 A-1** @288

计算以下第一型曲线积分：

(1) $\int_C xyz\,\mathrm ds$，其中 $C$ 为空间曲线

$$ \begin{cases} x(t)=\cos t,\\ y(t)=\sin t,\\ z(t)=t \end{cases}\quad (t\in[0,2\pi]). $$

(2) $\int_C x^2\,\mathrm ds$，其中 $C$ 为平面曲线 $x^{\frac23}+y^{\frac23}=1$。

(3) $\int_C |xy|\,\mathrm ds$，其中 $C$ 为平面曲线 $(x^2+y^2)^2=x^2-y^2$。

**习题 B-1** @288

试将定积分的一些性质移植到第一型曲线积分。

### 11.2 第一型曲面积分（p289–301）

#### 曲面 @289

**注 (同胚与开球记号)** @289

$E\subseteq\mathbb{R}^n$ 与 $F\subseteq\mathbb{R}^m$ 同胚，指存在双射 $\varphi:E\to F$ 使 $\varphi$ 及其逆映射均连续。$B_{n,r}(\boldsymbol{x}_0)$ 表示 $\mathbb{R}^n$ 中以 $\boldsymbol{x}_0$ 为心、$r$ 为半径的开球。

**定义 11.2.1 (曲面)** @289

设 $1\leqslant k<n$。若对 $\Sigma\subseteq\mathbb{R}^n$ 上每一点 $\boldsymbol{x}_0$，存在 $\delta>0$ 使 $\Sigma\cap B_{n,\delta}(\boldsymbol{x}_0)$ 同胚于球 $B_{k,1}(\boldsymbol{0})$ 或半球

$$ B_{k,1}^+(\boldsymbol{0})=\{\boldsymbol{x}\in\mathbb{R}^k \mid |\boldsymbol{x}|<1,\ \boldsymbol{x}\cdot\boldsymbol{e}_1\geqslant0\}, $$

则称 $\Sigma$ 为一个曲面。按此定义，曲面的 Hausdorff 维数未必等于 $k$。

**定义 11.2.2 (k 维 C^m 曲面)** @289

设 $1\leqslant k<n$，$m\geqslant1$。若对任何 $\boldsymbol{x}_0\in\Sigma$，存在 $\delta>0$ 及双射 $\varphi:X\to\Sigma\cap B_\delta(\boldsymbol{x}_0)$，$\varphi$ 与其逆均 $m$ 阶连续可导，其中 $X=B_{k,1}(\boldsymbol{0})$ 或 $B_{k,1}^+(\boldsymbol{0})$，则称 $\Sigma$ 为 $k$ 维 $C^m$ 曲面；对一切 $m$ 成立时称 $C^\infty$ 曲面或光滑曲面。区域 $D$ 到 $\Sigma$ 的某子集的同胚 $\boldsymbol{x}=\boldsymbol{\psi}(\boldsymbol{u})$ 称为 $\Sigma$ 的（局部）参数表示。

#### 曲面面积 @289

**例 11.2.1 (Schwarz 的圆柱面例)** @290

底面半径 $R$、高 $H$ 的圆柱体，用与底面距离 $kH/(2m)$ 的平面分成 $2m$ 层、每层圆周 $n$ 等分，作内接等腰三角形多面体，其总面积为

$$ S_{m,n}=2nR\sin\frac{\pi}{n}\sqrt{16m^2R^2\sin^4\frac{\pi}{2n}+H^2}. \tag{11.2.1} $$

当且仅当 $\lim\limits_{n\to\infty}\dfrac{m_n}{n^2}=0$（即内接面趋于与侧面相切）时 $S_{m_n,n}\to2\pi RH$；否则可任意增大。故曲面面积不能简单地用内接多面体面积逼近。

#### Hausdorff 测度 @290

**定义 11.2.3 (Hausdorff 测度与维数)** @291

对非空 $E\subseteq\mathbb{R}^n$ 及 $d\geqslant0$，定义

$$ H_d(E)=\sup_{\delta>0}H_{d,\delta}(E)=\lim_{\delta\to0^+}H_{d,\delta}(E), \tag{11.2.2} $$

$$ H_{d,\delta}(E)=\inf\left\{\sum_{k=1}^{\infty}(\operatorname{diam}E_k)^d\ \Bigm|\ \bigcup_{k=1}^{\infty}E_k\supseteq E,\ \operatorname{diam}E_k<\delta\right\}. \tag{11.2.3} $$

$\dim_H(E)=\inf\{d\geqslant0\mid H_d(E)=0\}=\sup\bigl(\{d\geqslant0\mid H_d(E)=+\infty\}\cup\{0\}\bigr)$。

**注 (球覆盖与 Hausdorff 测度)** @291

若限定只用球体覆盖，所得测度记为 $W_d$，则存在仅与 $n,d$ 有关的常数 $C$ 使 $H_d(E)\leqslant W_d(E)\leqslant CH_d(E)$，故维数的定义不变；但在测度的具体数值上，有反例表明 $H_d(E)$ 可严格小于 $W_d(E)$。

**定义 11.2.4 (k 维球覆盖 Hausdorff 测度)** @291

称球列 $\{B_j\}$ 为 $E$ 的 $\delta$ 球覆盖，若 $\bigcup_jB_j\supseteq E$ 且 $\operatorname{diam}B_j<\delta$。定义

$$ V_k(E)=\lim_{\delta\to0^+}V_{k,\delta}(E), \tag{11.2.5} $$

$$ V_{k,\delta}(E)=\frac{\omega_k}{2^k}\inf\left\{\sum_{j=1}^{\infty}(\operatorname{diam}B_j)^k\ \Bigm|\ \{B_j\}\ \text{为}\ E\ \text{的}\ \delta\ \text{球覆盖}\right\}, \tag{11.2.6} $$

其中 $\omega_k$ 为 $\mathbb{R}^k$ 中单位球的体积（如 $\omega_2=\pi$）。书中简称其为 $k$ 维测度；$k=n$ 时它就是 $\mathbb{R}^n$ 中的 Lebesgue 外测度。

**定理 11.2.1 (参数曲面的 k 维测度)** @292

设 $1\leqslant k\leqslant n$，$D_0$ 为 $\mathbb{R}^k$ 中区域，单射 $\boldsymbol{\varphi}:D_0\to\mathbb{R}^n$ 连续可微，$D$ 为紧包含于 $D_0$ 的可测集，$\Sigma=\boldsymbol{\varphi}(D)$，则 $\Sigma$ 的 $k$ 维测度为

$$ V_k(\Sigma)=\int_D\sqrt{\det(\boldsymbol{\varphi}_{\boldsymbol{u}}^{\mathrm{T}}\boldsymbol{\varphi}_{\boldsymbol{u}})}\,\mathrm{d}\boldsymbol{u}, \tag{11.2.7} $$

（原书此处左端作 $V_m(\Sigma)$，文中未定义 $m$，按 $k$ 维测度应为 $V_k$）

等价地

$$ V_k(\Sigma)=\int_D\sqrt{\boldsymbol{\varphi}_{\boldsymbol{u}}\ \text{的所有}\ k\ \text{阶子式的平方和}}\,\mathrm{d}\boldsymbol{u}. \tag{11.2.8} $$

**定理 11.2.2 (曲面面积)** @293

设 $D_0\subseteq\mathbb{R}^2$ 为区域，$\boldsymbol{r}:D_0\to\mathbb{R}^3$ 连续可微且为单射，$D$ 紧包含于 $D_0$ 且可测，则 $\Sigma=\boldsymbol{r}(D)$ 可求面积，且

$$ S=\iint_D|\boldsymbol{r}_u\times\boldsymbol{r}_v|\,\mathrm{d}u\mathrm{d}v=\iint_D\sqrt{EG-F^2}\,\mathrm{d}u\mathrm{d}v, \tag{11.2.9} $$

其中 $E=\boldsymbol{r}_u\cdot\boldsymbol{r}_u$，$F=\boldsymbol{r}_u\cdot\boldsymbol{r}_v$，$G=\boldsymbol{r}_v\cdot\boldsymbol{r}_v$。若曲面由 $z=z(x,y)$ 给出，则

$$ S=\iint_D\sqrt{1+z_x^2+z_y^2}\,\mathrm{d}x\mathrm{d}y, \tag{11.2.11} $$

$$ S=\iint_D\frac{\mathrm{d}x\mathrm{d}y}{|\cos\gamma|}, \tag{11.2.12} $$

$\gamma$ 为法向与 $z$ 轴的夹角。

#### 第一型曲面积分的定义 @293

**注 (分片 C^1 曲面)** @293

粗略地说，若存在有限个 $C^m$ 曲面 $\Sigma_1,\cdots,\Sigma_j$ 使 $\Sigma\subseteq\bigcup_{p=1}^{j}\Sigma_p$，则称 $\Sigma$ 为 $k$ 维分片 $C^m$ 曲面，$\Sigma_i\cap\Sigma$ 称为一个分片；无界集若与任何球的交都是 $k$ 维分片 $C^m$ 曲面，也如此称呼。本书要求 $k$ 维分片 $C^1$ 曲面不同分片的交具有 $k$ 维零面积。

**注 (曲面上的可测集与可测函数)** @294

称 $E\subseteq\Sigma$ 为（$k$ 维）可测集，若 $V_k(E)+V_k(\Sigma\setminus E)=V_k(\Sigma)$。$\Sigma$ 的子集 $F$ 可测当且仅当 $\boldsymbol{\varphi}^{-1}(F)\cup\{\boldsymbol{\varphi}_{\boldsymbol{u}}=\boldsymbol{0}\}$ 为 $D$ 中可测集。$f$ 可测指任何开集 $U\subseteq\mathbb{R}$ 的原像 $f^{-1}(U)$ 是 $\Sigma$ 中可测集。

**定义 11.2.5 (第一型曲面积分)** @294

设 $1\leqslant k<n$，$D_0\subseteq\mathbb{R}^k$ 为区域，单射 $\boldsymbol{\varphi}:D_0\to\mathbb{R}^n$ 连续可微，$D$ 紧包含于 $D_0$ 且可测，$\Sigma=\boldsymbol{\varphi}(D)$，$f$ 为 $\Sigma$ 上可测函数。$f$ 非负时定义

$$ \int_\Sigma f\,\mathrm{d}S=\sup\left\{\sum_{j=1}^{N}\alpha_jV_k(E_j)\ \Bigm|\ 0\leqslant\sum_{j=1}^{N}\alpha_j\chi_{E_j}\leqslant f\right\}, $$

一般情形令 $\int_\Sigma f\,\mathrm{d}S=\int_\Sigma f^+\,\mathrm{d}S-\int_\Sigma f^-\,\mathrm{d}S$（两者不全为 $+\infty$）；积分有限时称 $f$ 在 $\Sigma$ 上可积。

**定理 11.2.3 (曲面积分的计算公式)** @294

在定义 11.2.5 的条件下，$f$ 在 $\Sigma$ 上可积当且仅当 $\boldsymbol{u}\mapsto f(\boldsymbol{\varphi}(\boldsymbol{u}))\sqrt{\det(\boldsymbol{\varphi}_{\boldsymbol{u}}^{\mathrm{T}}\boldsymbol{\varphi}_{\boldsymbol{u}})}$ 在 $D$ 上可积，此时

$$ \int_\Sigma f\,\mathrm{d}S=\int_D f(\boldsymbol{\varphi}(\boldsymbol{u}))\sqrt{\det(\boldsymbol{\varphi}_{\boldsymbol{u}}^{\mathrm{T}}\boldsymbol{\varphi}_{\boldsymbol{u}})}\,\mathrm{d}\boldsymbol{u}. \tag{11.2.13} $$

$k=n$ 时即重积分的变量代换公式；结果可推广到 $\Sigma,D$ 有无限测度的情形。

**例 11.2.2 (球面上的 x^2 积分)** @295

设 $\Sigma$ 为球面 $x^2+y^2+z^2=1$，求 $\iint_\Sigma x^2\,\mathrm{d}S$。法 I：以 $x,y$ 为参数分上下两片，$\sqrt{1+z_x^2+z_y^2}=1/|z|$；法 II：以 $y,z$ 为参数；法 III：球坐标，$\mathrm{d}S=\sin\varphi\,\mathrm{d}\theta\mathrm{d}\varphi$；法 IV：由对称性 $\iint x^2=\frac{1}{3}\iint(x^2+y^2+z^2)=\frac{1}{3}\iint\mathrm{d}S$。各法均得 $\dfrac{4\pi}{3}$。

**注 (球面坐标与对称性)** @296

球面坐标 $x=\cos\theta\sin\varphi$、$y=\sin\theta\sin\varphi$、$z=\cos\varphi$（$\theta\in[0,2\pi]$，$\varphi\in[0,\pi]$，见 (11.2.14)）下 $\mathrm{d}S=\sin\varphi\,\mathrm{d}\theta\mathrm{d}\varphi$。于是

$$ \iint_\Sigma x^2\,\mathrm{d}S=\iint_\Sigma z^2\,\mathrm{d}S=\int_0^{2\pi}\!\!\mathrm{d}\theta\int_0^{\pi}\cos^2\varphi\sin\varphi\,\mathrm{d}\varphi=\frac{4\pi}{3}. \tag{11.2.16} $$

#### 余面积公式 @296

**定理 11.2.4 (余面积公式)** @296

设 $1\leqslant m<n$，$\boldsymbol{g}:\mathbb{R}^n\to\mathbb{R}^m$ 连续可微，且对任何 $\boldsymbol{x}$，$\boldsymbol{g}_{\boldsymbol{x}}(\boldsymbol{x})$ 的秩为 $m$；又设 $\Omega\subseteq\mathbb{R}^n$、$D\subseteq\mathbb{R}^m$ 可测，$f$ 为 $\Omega$ 上可积函数，则

$$ \int_{\{\boldsymbol{g}\in D\}\cap\Omega}f\,\mathrm{d}\boldsymbol{x}=\int_D\mathrm{d}\boldsymbol{u}\int_{\{\boldsymbol{g}=\boldsymbol{u}\}\cap\Omega}\frac{f}{\sqrt{\det(\boldsymbol{g}_{\boldsymbol{x}}\boldsymbol{g}_{\boldsymbol{x}}^{\mathrm{T}})}}\,\mathrm{d}S. \tag{11.2.18} $$

**注 (m=1 的余面积公式)** @298

取 $m=1$，$\boldsymbol{g}=g:\mathbb{R}^n\to\mathbb{R}$ 连续可微且 $\nabla g(\boldsymbol{x})\neq\boldsymbol{0}$，则

$$ \int_{\{g\in D\}\cap\Omega}f\,\mathrm{d}\boldsymbol{x}=\int_D\mathrm{d}u\int_{\{g=u\}\cap\Omega}\frac{f}{|\nabla g|}\,\mathrm{d}S, \tag{11.2.25} $$

特别取 $D=g(\Omega)$ 得

$$ \int_\Omega f(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}=\int_{g(\Omega)}\mathrm{d}u\int_{g(\boldsymbol{x})=u}\frac{f(\boldsymbol{x})}{|\nabla g(\boldsymbol{x})|}\,\mathrm{d}S. \tag{11.2.26} $$

**例 11.2.3 (单位球的体积与表面积)** @298

取 $g(\boldsymbol{x})=|\boldsymbol{x}|$，由余面积公式得 $\int_{|\boldsymbol{x}|\leqslant1}f\,\mathrm{d}\boldsymbol{x}=\int_0^1\mathrm{d}r\int_{|\boldsymbol{x}|=r}f\,\mathrm{d}S$，故 $V_n=S_{n-1}/n$；再由 $\pi^{n/2}=\int_{\mathbb{R}^n}\mathrm{e}^{-|\boldsymbol{x}|^2}\mathrm{d}\boldsymbol{x}=\frac{1}{2}\Gamma\!\left(\frac{n}{2}\right)S_{n-1}$ 得

$$ S_{n-1}=\frac{2\pi^{n/2}}{\Gamma\!\left(\frac{n}{2}\right)},\qquad V_n=\frac{\pi^{n/2}}{\Gamma\!\left(\frac{n}{2}+1\right)}. \tag{11.2.28} $$

**例 11.2.4 (椭球面上的两个积分)** @299

设 $a,b,c>0$，$\Sigma$ 为椭球面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$，则

$$ \iint_\Sigma\frac{\mathrm{d}S}{\sqrt{\frac{x^2}{a^4}+\frac{y^2}{b^4}+\frac{z^2}{c^4}}}=4\pi abc, $$

$$ \iint_\Sigma\frac{\mathrm{d}S}{(x^2+y^2+z^2)^{3/2}\sqrt{\frac{x^2}{a^4}+\frac{y^2}{b^4}+\frac{z^2}{c^4}}}=4\pi. $$

方法是取 $g=\sqrt{x^2/a^2+y^2/b^2+z^2/c^2}$，用 $F(r)=rF(1)$、$G(r)=G(1)/r^2$ 把所求化为 $\iiint_{\Omega_1}3\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=4\pi abc$，第二个积分用 $\Omega_1\setminus\Omega_t$ 上的夹逼再令 $t\to0^+$。

#### 楔积 @300

**构造 (外积空间与楔积)** @300

以 $B_m=\{\boldsymbol{e}_{i_1}\wedge\cdots\wedge\boldsymbol{e}_{i_m}\mid 1\leqslant i_1<\cdots<i_m\leqslant n\}$ 为基的线性空间 $A_m$ 称为 $m$ 次外积空间。对 $\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_m\in\mathbb{R}^n$ 定义

$$ \boldsymbol{\xi}_1\wedge\cdots\wedge\boldsymbol{\xi}_m=\sum_{1\leqslant i_1<\cdots<i_m\leqslant n}\det\bigl((\boldsymbol{e}_{i_1},\cdots,\boldsymbol{e}_{i_m})^{\mathrm{T}}(\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_m)\bigr)\,\boldsymbol{e}_{i_1}\wedge\cdots\wedge\boldsymbol{e}_{i_m}. \tag{11.2.29} $$

它可看作这 $m$ 个向量张成的平行多面体的 $m$ 维有向面积，分量即其在各 $m$ 维坐标子空间上的有向投影。楔积满足多重线性、反交换律与结合律。

#### 习题（p290–301）

**习题 A-1** @301

设 $a,b>0$，计算椭圆柱面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ 在 $z\geqslant0$，$y\geqslant0$ 中夹在平面 $y=z$ 和平面 $z=0$ 之间部分的侧面积。

**习题 A-2** @301

计算螺旋面

$$ \begin{cases} x=r\cos\theta,\\ y=r\sin\theta,\\ z=at \end{cases}\quad (r\in[0,R],\ \theta\in[0,2\pi]) $$

的面积。（原书作 $z=at$，与参数 $r,\theta$ 不符，疑为 $z=a\theta$）

**习题 A-3** @301

设 $\Sigma$ 为三角形 $x+y+z=1$（$x,y,z\geqslant0$），计算第一型曲面积分 $\displaystyle\iint_\Sigma\dfrac{1}{x+2y+3z}\,\mathrm dS$。计算曲面积分 $\displaystyle\iint_\Sigma x^2\,\mathrm dS$。

**习题 A-4** @301

设球面 $x^2+y^2+z^2=R^2$ 上均匀分布着单位面积质量为 $\rho$ 的物质。某质点质量为 $m$，位于点 $(0,0,r)$，$r\neq R$。试求球面上的物质的质量以及球面对于该质点的引力。

**习题 A-5** @301

设 $\ell$ 是长为 $L$ 且足够光滑的平面闭曲线。对于 $\delta>0$，设 $W_\delta$ 为所有以 $\ell$ 上的点为球心、$\delta$ 为半径的球的并。证明：当 $\delta$ 足够小时，$W_\delta$ 的表面积为 $2\pi\delta L$。

**习题 A-6** @301

设 $\varphi,\psi$ 在 $[a,b]$ 上连续可导。证明：曲线

$$ \begin{cases} x=\varphi(t),\\ y=\psi(t) \end{cases}\quad (t\in[a,b]) $$

绕 $x$ 轴旋转一周所得的旋转面的面积为

$$ 2\pi\int_a^b|\psi(t)|\sqrt{|\varphi'(t)|^2+|\psi'(t)|^2}\,\mathrm dt. $$

**习题 B-1** @301

设 $a,b,c$ 为实数，$A=\sqrt{a^2+b^2+c^2}$，$f\in L^1[-A,A]$，证明 Poisson（泊松）公式

$$ \iint_{x^2+y^2+z^2=1}f(ax+by+cz)\,\mathrm dS=2\pi\int_{-1}^1 f(Au)\,\mathrm du. $$

### 11.3 第二型曲线积分（p302–306）

**定义 11.3.1 (第二型曲线积分)** @302

设 $C$ 是 $\mathbb{R}^n$ 中起点 $A$、终点 $B$ 的曲线，$P_k:C\to\mathbb{R}$ $(1\leqslant k\leqslant n)$。在 $C$ 上依次插入分点 $A=A_0,A_1,\cdots,A_m=B$，在每一段弧 $\overset{\frown}{A_kA_{k+1}}$ 上任取一点 $\xi_k$，考虑

$$ \sum_{k=0}^{m-1}\left(P_1(\xi_k)\Delta x_{1,k}+P_2(\xi_k)\Delta x_{2,k}+\cdots+P_n(\xi_k)\Delta x_{n,k}\right), $$

其中 $A_{k+1}-A_k=(\Delta x_{1,k},\Delta x_{2,k},\cdots,\Delta x_{n,k})$。若上述和式当 $\max\limits_{0\leqslant k\leqslant m-1}|A_{k+1}-A_k|$ 趋于零时的极限存在，且与划分方式及 $\xi_k$ 的选取无关，则称该极限为向量场 $(P_1,P_2,\cdots,P_n)$ 沿（有向）曲线 $C$ 的第二型曲线积分，记为

$$ \int_C P_1(\boldsymbol{x})\,\mathrm{d}x_1+P_2(\boldsymbol{x})\,\mathrm{d}x_2+\cdots+P_n(\boldsymbol{x})\,\mathrm{d}x_n. $$

**定理 11.3.1 (化为定积分)** @302

设 $t_0,t_1\in[a,b]$，有向曲线 $C$ 是参数方程为 $\boldsymbol{x}(t)=(x_1(t),x_2(t),\cdots,x_n(t))\in C^1([a,b];\mathbb{R}^n)$ 的曲线中从 $t_0$ 到 $t_1$ 的那一段。若对每个 $1\leqslant k\leqslant n$，$P_k(\boldsymbol{x}(t))x_k'(t)$ 在 $[a,b]$ 上 Riemann 可积，则第二型曲线积分存在，且

$$ \int_C P_1(\boldsymbol{x})\,\mathrm{d}x_1+\cdots+P_n(\boldsymbol{x})\,\mathrm{d}x_n=\int_{t_0}^{t_1}\sum_{k=1}^{n}P_k(\boldsymbol{x}(t))x_k'(t)\,\mathrm{d}t. \tag{11.3.1} $$

**注 11.3.1 (整体存在而分量不存在)** @303

按定义 11.3.1，$\int_C P_1\,\mathrm{d}x_1+\cdots+P_n\,\mathrm{d}x_n$ 存在而某个 $\int_C P_k\,\mathrm{d}x_k$ 不存在是可能的。作者不关心这类问题，故定理 11.3.1 给出的是每一个 $\int_C P_k\,\mathrm{d}x_k$ 存在的条件。

**注 11.3.2 (以 $x_1$ 为参数)** @303

若只考虑 $\int_C P_1\,\mathrm{d}x_1$，曲线以 $x_1$ 为参数表示为 $x_k=\varphi_k(x_1)$ $(2\leqslant k\leqslant n)$，$x_1$ 从 $a$ 到 $b$（$a$ 不一定小于 $b$），则其存在性和值都等同于 $P_1(x_1,\varphi_2(x_1),\cdots,\varphi_n(x_1))$ 从 $a$ 到 $b$ 的积分，

$$ \int_C P_1(\boldsymbol{x})\,\mathrm{d}x_1=\int_a^b P_1(x_1,\varphi_2(x_1),\cdots,\varphi_n(x_1))\,\mathrm{d}x_1. $$

此时曲线 $C$ 甚至可以不是可求长曲线。

#### 第一、第二型曲线积分的关系 @303

**注 (用单位切向表示)** @303

若 $C$ 是 $C^1$ 曲线，在曲线上的点 $\boldsymbol{x}$ 处，$\boldsymbol{\tau}(\boldsymbol{x})$ 为与曲线行进方向一致的单位切向，则

$$ \int_C P_1(\boldsymbol{x})\,\mathrm{d}x_1+\cdots+P_n(\boldsymbol{x})\,\mathrm{d}x_n=\int_C (P_1(\boldsymbol{x}),P_2(\boldsymbol{x}),\cdots,P_n(\boldsymbol{x}))\cdot\mathrm{d}\boldsymbol{s}, \tag{11.3.2} $$

其中

$$ \mathrm{d}\boldsymbol{s}=\boldsymbol{\tau}(\boldsymbol{x})\,\mathrm{d}s. \tag{11.3.3} $$

形式上可用 (11.3.2) 按 Lebesgue 积分来定义有向分段 $C^1$ 曲线上的第二型曲线积分。

**注 (平面闭曲线的正向)** @303

通常将平面上简单闭曲线的正向定义为“逆时针”方向，这只是大体的说法，在局部未必总与感觉一致（图 11.2）。更一般地，对平面上有可求长边界的有界区域，其边界正向定义为沿区域右侧前进的方向（图 11.3）。

**定理 11.3.2 (Jordan 闭曲线定理)** @304

设 $\Gamma$ 是 $\mathbb{R}^2$ 中的简单闭曲线，则 $\mathbb{R}^2\setminus\Gamma$ 不连通，并且由两个连通分支组成。

（简单闭曲线把平面分成有界与无界两部分，看似显然而证明相当困难，故直接承认。）

**注 (边界正向时切向与外法向的关系)** @304

当平面区域的边界取正向时，$x$ 轴正向到其切向 $\boldsymbol{\tau}=(\cos\tau,\sin\tau)$ 的转角 $\tau$ 与到其外法向量 $\boldsymbol{n}=(\cos\alpha,\cos\beta)$ 的转角 $\theta$ 之间存在 $\tau=\theta+\frac{\pi}{2}$ 的关系，故 $\cos\alpha=\sin\tau$，$\cos\beta=-\cos\tau$。特别地，当 $C$ 为平面区域边界的正向时，

$$ \int_C P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y=\int_C (P(x,y)\cos\tau+Q(x,y)\sin\tau)\,\mathrm{d}s \tag{11.3.4} $$

$$ =\int_C (Q(x,y)\cos\alpha-P(x,y)\cos\beta)\,\mathrm{d}s. \tag{11.3.5} $$

**例 11.3.1 (三角形边界上的积分)** @304

设 $L$ 为 $\mathbb{R}^3$ 中以 $A(1,0,0)$、$B(0,1,0)$、$C(0,0,1)$ 为顶点的三角形的边界，往 $x$ 轴正向看去曲线是逆时针方向的，计算 $\int_L y\,\mathrm{d}x+z^2\,\mathrm{d}y+x^3\,\mathrm{d}z$。方法：按 $AC$、$CB$、$BA$ 三段把 $L$ 分为 $L_1,L_2,L_3$，逐段化为定积分。结果为 $\frac{13}{12}$。

**例 11.3.2 (圆上的积分，用单位切向)** @305

设 $C$ 为圆周 $x^2+y^2+z^2=1$、$x+y+z=0$，从 $z$ 轴正向看去曲线是逆时针方向的，计算 $\int_C y\,\mathrm{d}x+2z\,\mathrm{d}y+3x\,\mathrm{d}z$。方法：平面上向上的单位法向量 $\frac{1}{\sqrt3}(1,1,1)$ 与球面外法向量 $(x_0,y_0,z_0)$ 叉乘得单位切向，用 (11.3.2) 化为第一型积分，再结合对称性与 $2(yz+zx+xy)=(x+y+z)^2-(x^2+y^2+z^2)=-1$。结果为 $-2\sqrt3\pi$。

#### 习题（p302–306）

**习题 A-1** @306

计算以下第二型曲线积分：

(1) $\int_C y\mathrm e^{xy}\cos z\,\mathrm dx+x\mathrm e^{xy}\cos z\,\mathrm dy-\mathrm e^{xy}\sin z\,\mathrm dz$，其中 $C$ 为曲线

$$ \begin{cases} x(t)=\cos t,\\ y(t)=\sin t,\\ z(t)=t \end{cases} $$

对应于 $t$ 从 $0$ 到 $2\pi$ 那一段。

(2) $\int_C(3x+2y)\,\mathrm dx+(x^2-y^2)\,\mathrm dy$，其中 $C$ 为平面闭曲线 $x^{\frac23}+y^{\frac23}=1$ 的逆时针方向。

**习题 A-2** @306

设 $C$ 为 $\mathbb R^2$ 中 $C^1$ 简单曲线，$P,Q$ 为 $C$ 上的连续函数。证明

$$ \left|\int_C P\,\mathrm dx+Q\,\mathrm dy\right|\leqslant\int_C\sqrt{P^2+Q^2}\,\mathrm ds. $$

**习题 B-1** @306

对于 $\mathbb C$ 中的 $C^1$ 曲线 $C$ 及其上的复值连续函数 $f$，记 $f(z)\,\mathrm dz=f(x+\mathrm iy)(\mathrm dx+\mathrm i\,\mathrm dy)=f(x+\mathrm iy)\,\mathrm dx+\mathrm if(x+\mathrm iy)\,\mathrm dy$。若令 $s$ 为 $C$ 的弧长参数，$C_{s,\Delta s}$ 为 $C$ 上对应于弧长从 $s$ 到 $s+\Delta s$ 的那一段，则

$$ \lim_{\Delta s\to0}\frac{\left|\int_{C_{s,\Delta s}}\mathrm dz\right|}{|\Delta s|}=1. $$

这相当于 $|\mathrm dz|=\mathrm ds$。证明

$$ \left|\int_C f(z)\,\mathrm dz\right|\leqslant\int_C|f(z)|\,\mathrm ds. $$

### 11.4 第二型曲面积分（p307–312）

**注 (通量与曲面的侧)** @307

考虑区域 $\Omega\subseteq\mathbb{R}^3$ 以及落在 $\Omega$ 中的曲面 $\Sigma$，要考察流速为 $(P(\boldsymbol{x}),Q(\boldsymbol{x}),R(\boldsymbol{x}))$ 的流体在单位时间内从 $\Sigma$ 的一侧流到另一侧的流量，即通量。对 $C^1$ 曲面，通过选取单位法向量来定义方向，并要求法向量在曲面上移动时具有连续性；若沿曲面上一条闭曲线移动一周，单位法向量连续地变为它的负向量，则称该曲面为单侧曲面。非单侧者称为双侧曲面，计算通量时只考虑双侧曲面。

**构造 (Möbius 带)** @307

将矩形的一对边扭转一次后粘贴（边 $ABC$ 与边 $A'B'C'$ 粘合，$A$ 与 $A'$、$B$ 与 $B'$、$C$ 与 $C'$ 分别粘贴），所得曲面即 Möbius（默比乌斯）带，是单侧曲面的典型例子（图 11.5）。为避免交集处出现图 11.6 的情形，考虑分片曲面时要求 $\Sigma$ 满足定义 11.2.1。

**注 (前、后、左、右、上、下侧与内、外侧)** @308

若有向曲面的单位法向量与 $x$ 轴正向的夹角小于（大于）$\frac{\pi}{2}$，称该有向曲面取前侧（后侧）；与 $y$ 轴正向的夹角小于（大于）$\frac{\pi}{2}$ 称取右侧（左侧）；与 $z$ 轴正向的夹角小于（大于）$\frac{\pi}{2}$ 称取上侧（下侧）。有界闭曲面：单位法向指向曲面所围有界区域内部称内侧，否则称外侧。有界区域的边界曲面：法向量指向区域之外的称外侧，指向区域内部的称内侧，通常把外侧定义为边界曲面的正侧。

**注 11.4.1 (曲面侧的定义的适用范围)** @308

曲面不够光滑时，严格地定义曲面的侧会有麻烦，此处不打算严格地就一般情形定义侧；讨论的主要是分片 $C^1$ 曲面，只需在各分片上描述清楚侧即可。当 $1<m\leqslant n-2$ 时，$m$ 维 $C^1$ 曲面不能简单地用做法向量描述，此时可借助曲面上的局部坐标架，详见微分几何文献。

**注 (通量的微元)** @308

有向面积元 $\mathrm{d}S$ 可看成大小为 $\mathrm{d}S$、方向为 $\boldsymbol{n}$ 的向量 $\boldsymbol{n}\,\mathrm{d}S$；流体流向法向所指方向的通量，是以 $\mathrm{d}S$ 为底、以 $(P,Q,R)$ 为棱的斜柱体的有向体积，方向与 $\boldsymbol{n}$ 一致则为正：

$$ \mathrm{d}W=(P,Q,R)\cdot\boldsymbol{n}\,\mathrm{d}S=(P\cos\alpha+Q\cos\beta+R\cos\gamma)\,\mathrm{d}S, \tag{11.4.1} $$

其中 $\boldsymbol{n}=(\cos\alpha,\cos\beta,\cos\gamma)$ 是曲面的单位法向量，$\mathrm{d}S$ 为面积微元，并记 $\mathrm{d}\boldsymbol{S}=\boldsymbol{n}\,\mathrm{d}S$。(11.4.1) 表明 $(P,Q,R)$ 的三个分量对通量的贡献是独立的。

**注 (有向面积微元的投影)** @309

$\cos\alpha\,\mathrm{d}S$、$\cos\beta\,\mathrm{d}S$、$\cos\gamma\,\mathrm{d}S$ 分别是曲面面积微元在 $yz$ 平面、$zx$ 平面、$xy$ 平面上的有向投影，依次记为

$$ \mathrm{d}y\mathrm{d}z=\cos\alpha\,\mathrm{d}S,\quad \mathrm{d}z\mathrm{d}x=\cos\beta\,\mathrm{d}S,\quad \mathrm{d}x\mathrm{d}y=\cos\gamma\,\mathrm{d}S, \tag{11.4.2} $$

则 $\mathrm{d}W$ 也可写为

$$ \mathrm{d}W=P\,\mathrm{d}y\mathrm{d}z+Q\,\mathrm{d}z\mathrm{d}x+R\,\mathrm{d}x\mathrm{d}y. \tag{11.4.3} $$

**定义 11.4.1 (第二型曲面积分)** @309

设 $\Sigma$ 为 $\mathbb{R}^n$ 中的 $n-1$ 维有向曲面，其对应的单位法向量为 $\boldsymbol{n}:\Sigma\to S^{n-1}$。对于 $\Sigma$ 上的有界函数 $\boldsymbol{P}=(P_1,P_2,\cdots,P_n)$，若

$$ \int_\Sigma \boldsymbol{P}(\boldsymbol{x})\cdot\boldsymbol{n}(\boldsymbol{x})\,\mathrm{d}S \tag{11.4.4} $$

存在，则称之为 $\boldsymbol{P}$ 在有向曲面 $\Sigma$ 上的第二型曲面积分，也记作

$$ \int_\Sigma P_1(\boldsymbol{x})\,\mathrm{d}x_2\mathrm{d}x_3\cdots\mathrm{d}x_n+P_2(\boldsymbol{x})\,\mathrm{d}x_3\mathrm{d}x_4\cdots\mathrm{d}x_n\mathrm{d}x_1+\cdots+P_n(\boldsymbol{x})\,\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_{n-1}. \tag{11.4.5} $$

**注 (两种定义方式与适用情形)** @309

也可从 Riemann 和或 Darboux 和的角度按有向投影定义，此时需在划分曲面时保证各小曲面块保持侧的一致（如三维中 $\iint_\Sigma P\,\mathrm{d}y\mathrm{d}z$ 的每一块须为前侧或后侧）。一般曲面上细节有困难，故以下只讨论侧可分片定义的情形。两种表达式中，(11.4.4) 给出把第二型曲面积分化为第一型的算法，(11.4.5) 便于以坐标变量为参数时计算。

**定理 11.4.1 (化为二重积分)** @310

(i) 若 $\Sigma$ 可表示为 $x=x(y,z)$ $((y,z)\in D)$，取前侧或后侧，且 $P(x(y,z),y,z)$ 在 $D$ 上可积，则

$$ \iint_\Sigma P(x,y,z)\,\mathrm{d}y\mathrm{d}z=\varepsilon\iint_D P(x(y,z),y,z)\,\mathrm{d}y\mathrm{d}z, \tag{11.4.6} $$

其中取前侧时 $\varepsilon=1$，取后侧时 $\varepsilon=-1$。

(ii) 若 $\Sigma$ 可表示为 $y=y(z,x)$ $((z,x)\in D)$，取右侧或左侧，且 $Q(x,y(z,x),z)$ 在 $D$ 上可积，则

$$ \iint_\Sigma Q(x,y,z)\,\mathrm{d}z\mathrm{d}x=\varepsilon\iint_D Q(x,y(z,x),z)\,\mathrm{d}z\mathrm{d}x, \tag{11.4.7} $$

其中取右侧时 $\varepsilon=1$，取左侧时 $\varepsilon=-1$。

(iii) 若 $\Sigma$ 可表示为 $z=z(x,y)$ $((x,y)\in D)$，取上侧或下侧，且 $R(x,y,z(x,y))$ 在 $D$ 上可积，则

$$ \iint_\Sigma R(x,y,z)\,\mathrm{d}x\mathrm{d}y=\varepsilon\iint_D R(x,y,z(x,y))\,\mathrm{d}x\mathrm{d}y, \tag{11.4.8} $$

其中取上侧时 $\varepsilon=1$，取下侧时 $\varepsilon=-1$。

**例 11.4.1 (旋转抛物面上的积分)** @310

设 $\Sigma$ 为旋转抛物面 $z=x^2+y^2$ 对应于 $0\leqslant z\leqslant1$ 的那一块，取上侧，计算 $\iint_\Sigma (x-y)\,\mathrm{d}y\mathrm{d}z+2(y^2-z^2)\,\mathrm{d}z\mathrm{d}x+3(z^3-x^3)\,\mathrm{d}x\mathrm{d}y$。法 I：分别投影到 $yz$、$zx$、$xy$ 平面，用定理 11.4.1 按前/后、左/右、上/下侧定号，前两项各分两片。法 II：用单位法向量 $\frac{(-2x,-2y,1)}{\sqrt{4x^2+4y^2+1}}$ 化为第一型曲面积分。结果为 $\frac{\pi}{4}$。

#### 习题（p307–312）

**习题 A-1** @312

计算以下第二型曲面积分：

(1) $\displaystyle\iint_\Sigma(x+y)\,\mathrm dy\mathrm dz+(y+z)\,\mathrm dz\mathrm dx+(z+x)\,\mathrm dx\mathrm dy$，其中 $\Sigma$ 为曲面 $x^2+\dfrac{y^2}{4}+\dfrac{z^2}{9}=1$ 的上半部分，方向取上侧。

(2) $\displaystyle\iint_\Sigma x^2\,\mathrm dy\mathrm dz+y^2\,\mathrm dz\mathrm dx+(z+2)^2\,\mathrm dx\mathrm dy$，其中 $\Sigma$ 为锥面 $z=\sqrt{x^2+y^2}$ 对应于 $0\leqslant z\leqslant1$ 的那部分，方向取上侧。

**习题 A-2** @312

设 $\Sigma$ 为 $\mathbb R^3$ 中的有向 $C^1$ 曲面，$P,Q,R$ 为 $\Sigma$ 上的连续函数。证明

$$ \left|\iint_\Sigma P\,\mathrm dy\mathrm dz+Q\,\mathrm dz\mathrm dx+R\,\mathrm dx\mathrm dy\right|\leqslant\iint_\Sigma\sqrt{P^2+Q^2+R^2}\,\mathrm dS. $$

**习题 B-1** @312

若请你对 $\mathbb R^3$ 中的曲面 $\Sigma$ 及函数 $P$ 定义 $\displaystyle\iint_\Sigma P(x,y,z)\,\mathrm dy\mathrm dz$，则对于 $\Sigma$ 和 $P$ 的要求可以怎么提？

### 11.5 Green 公式, Gauss 公式, Stokes 公式（p313–325）

**定义 (向量场)** @313

对于区域 $\Omega\subseteq\mathbb{R}^n$，称 $\boldsymbol{F}:\Omega\to\mathbb{R}^n$ 为向量场。通常要求 $\boldsymbol{F}$ 具有一定的连续性乃至可微性。

#### Ostrogradsky–Gauss 公式，Green 公式 @313

**注 (Gauss 公式的通量解释)** @313

设闭区域 $\overline{\Omega}\subset\mathbb{R}^3$ 有 $C^1$ 边界 $\Sigma=\partial\Omega$，$\boldsymbol{n}$ 为单位外法向量，流体速度 $(P,Q,R)$ 在 $\overline{\Omega}$ 上连续可微，则流出 $\Omega$ 的通量为

$$ \iint_\Sigma(P,Q,R)\cdot\boldsymbol{n}\,\mathrm{d}S. $$

作轴平行划分后，小长方体流出的通量约为 $(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z})\Delta x\Delta y\Delta z$，故通量又等于散度在 $\Omega$ 上的三重积分。

**定义 (单连通区域)** @314

设 $\Omega\subseteq\mathbb{R}^n$ 为（闭）区域。若其中任一 $n-1$ 维闭曲面 $\Sigma$ 都可在 $\Omega$ 内连续收缩到一点（等价于 $\Sigma$ 所围区域含于 $\Omega$），称 $\Omega$ 为 $(n-1)$ 维单连通区域；若其中任一简单闭曲线都可在 $\Omega$ 内连续收缩到一点，称 $\Omega$ 为一维单连通。$\mathbb{R}^2$ 中单连通即一维单连通。直观上单连通区域就是没有“洞”的区域，$B_1(\boldsymbol{0})\setminus\{\boldsymbol{0}\}$ 的洞只含一点，称点洞。

**定理 11.5.1 (Ostrogradskii–Gauss 公式，散度定理)** @315

设 $\Omega\subset\mathbb{R}^n$ 是单连通有界区域，其边界 $\Sigma$ 按块 $C^1$ 光滑。若 $\boldsymbol{F}=(F_1,F_2,\cdots,F_n):\overline{\Omega}\to\mathbb{R}^n$ 连续可微，$\boldsymbol{\nu}$ 是 $\Sigma$ 的单位外法向量，则

$$ \int_\Sigma \boldsymbol{F}(\boldsymbol{x})\cdot\boldsymbol{\nu}(\boldsymbol{x})\,\mathrm{d}S=\int_\Omega \operatorname{div}\boldsymbol{F}(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}, \tag{11.5.3} $$

其中

$$ \operatorname{div}\boldsymbol{F}(\boldsymbol{x})=\sum_{k=1}^{n}\frac{\partial F_k(\boldsymbol{x})}{\partial x_k}. \tag{11.5.5} $$

当 $\Omega$ 不是单连通时，若 $\overline{\Omega}$ 能分成有限个单连通闭区域之并，(11.5.3) 仍成立。

**注 (散度与三维形式)** @316

$\operatorname{div}\boldsymbol{F}$ 称为 $\boldsymbol{F}$ 的散度，也常记作 $\nabla\cdot\boldsymbol{F}(\boldsymbol{x})$。当 $n=3$ 时 (11.5.3) 即

$$ \iint_\Sigma P\,\mathrm{d}y\mathrm{d}z+Q\,\mathrm{d}z\mathrm{d}x+R\,\mathrm{d}x\mathrm{d}y=\iiint_\Omega\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\right)\mathrm{d}x\mathrm{d}y\mathrm{d}z, \tag{11.5.2} $$

$\Sigma=\partial\Omega$ 取正向，$\boldsymbol{n}=(\cos\alpha,\cos\beta,\cos\gamma)$。（原书此处将 $\partial R/\partial z$ 误印为 $\partial R/\partial y$）

**注 11.5.1 (单连通性尚未严格定义)** @316

上述描述不是严格定义：它只覆盖区域或闭区域，未回答单位球面这类集合是否单连通；若定义中包含单位球面，就须讨论一般连通集及“其上是否有闭曲面”等问题。严格定义有待拓扑学给出。

**定理 11.5.2 (Green 公式)** @316

设有界区域 $D\subset\mathbb{R}^2$ 的边界按段 $C^1$，$\overline{D}$ 可分割为有限个按段 $C^1$ 的单连通闭区域。若 $P,Q$ 为 $\overline{D}$ 上连续可微的实函数，则

$$ \int_L(P\cos\alpha+Q\cos\beta)\,\mathrm{d}s=\iint_D\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}\right)\mathrm{d}x\mathrm{d}y, \tag{11.5.8} $$

$$ \int_L P\,\mathrm{d}x+Q\,\mathrm{d}y=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y, \tag{11.5.9} $$

其中 $L$ 为 $D$ 的边界且取正向，$(\cos\alpha,\cos\beta)$ 为单位外法向量。

**注 (Green 公式与 Gauss 公式形式的异同)** @317

(11.5.8) 与三维 Gauss 公式的向量形式在形式上一致，而 (11.5.9) 与其坐标形式不一致，原因在于第二型曲线积分中曲线的方向由切向定义，而第二型曲面积分中曲面的方向由法向量定义。

**推论 (平面区域面积的曲线积分公式)** @317

设 $D$ 为边界分段光滑的平面有界区域，$\partial D$ 取正向，则

$$ |D|=\int_{\partial D}x\,\mathrm{d}y=-\int_{\partial D}y\,\mathrm{d}x=\frac{1}{2}\int_{\partial D}x\,\mathrm{d}y-y\,\mathrm{d}x. \tag{11.5.10} $$

具体计算中最后一个表达式常比前两个更简单。

#### Stokes 公式 @317

**定理 11.5.3 (Stokes 公式)** @317

设 $\Sigma$ 是 $\mathbb{R}^3$ 中分片 $C^1$ 的有界曲面，其边界 $L=\partial\Sigma$ 按段 $C^1$。若 $\boldsymbol{F}=(P,Q,R):\overline{\Sigma}\to\mathbb{R}^3$ 连续可微，$L$ 的方向与 $\Sigma$ 的方向满足右手法则，则

$$ \int_L P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z=\iint_\Sigma\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)\mathrm{d}y\mathrm{d}z+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)\mathrm{d}z\mathrm{d}x+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y. \tag{11.5.11} $$

#### 更一般的 Stokes 公式 @318

**注 (微分形式与外微分)** @318

$\Omega\subset\mathbb{R}^n$ 上足够光滑的函数 $f$ 称零阶微分形式；$f_1\mathrm{d}x_1+\cdots+f_n\mathrm{d}x_n$ 称一阶微分形式；$\sum_{1\leqslant i<j\leqslant n}f_{i,j}\mathrm{d}x_i\wedge\mathrm{d}x_j$ 称二阶微分形式，其中 $\mathrm{d}x_i\wedge\mathrm{d}x_j$ 是 $x_ix_j$ 平面上的有向面积微元。一般可引入 $k$ 阶微分形式 $(1\leqslant k\leqslant n)$，其性质与外积类似：具有多重线性与反交换律，故 $n+1$ 阶微分形式是平凡的。外微分依次定义为

$$ \mathrm{d}f=\sum_{k=1}^{n}\frac{\partial f}{\partial x_k}\mathrm{d}x_k,\qquad \mathrm{d}\omega_1=\sum_{k=1}^{n}\mathrm{d}f_k\wedge\mathrm{d}x_k,\qquad \mathrm{d}\omega_2=\sum_{1\leqslant i<j\leqslant n}\mathrm{d}f_{i,j}\wedge\mathrm{d}x_i\wedge\mathrm{d}x_j. $$

**注 (一般 Stokes 公式)** @318

利用外微分，Green 公式、Ostrogradskii–Gauss 公式、Stokes 公式及 Newton–Leibniz 公式可统一为区域上的积分与边界上积分的关系

$$ \int_{\partial\Omega}\omega=\int_\Omega \mathrm{d}\omega, \tag{11.5.13} $$

此类结果统称为 Stokes 公式；更一般的情形见流形上的微积分。

#### 例题 @319

**例 11.5.1 (三叶玫瑰线所围面积)** @319

三叶玫瑰线在极坐标下为 $r=a\sin3\theta$ $(a>0)$，$\theta\in[0,\frac{\pi}{3}]\cup[\frac{2\pi}{3},\pi]\cup[\frac{4\pi}{3},\frac{5\pi}{3}]$，求其所围区域面积。解：一叶 $C_1$ 取逆时针方向，由 (11.5.10)

$$ S_1=\frac{1}{2}\int_{C_1}x\,\mathrm{d}y-y\,\mathrm{d}x=\frac{1}{2}\int_0^{\frac{\pi}{3}}a^2\sin^2 3\theta\,\mathrm{d}\theta=\frac{\pi a^2}{12}, $$

故总面积为 $\frac{\pi a^2}{4}$。

**例 11.5.2 (补直线段用 Stokes 公式)** @319

设 $C$：$x=t\cos(2\pi t)+t^3-2t$，$y=t\sin(4\pi t)$，$z=t^2$，$t$ 从 $0$ 到 $1$，计算 $\int_C P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$，其中 $P=(x\sin y+z^2+\sin y)\mathrm{e}^{x+y}$，$Q=(x\sin y+z^2+x\cos y)\mathrm{e}^{x+y}$，$R=2z\mathrm{e}^{x+y}$。解：补线段 $L$：$x=y=0$，$z=t$，$t$ 从 $1$ 到 $0$，则 $C\cup L$ 为闭曲线；以 $C\cup L$ 为边界的曲面上旋度积分为零，故原积分 $=-\int_L=\int_0^1 2z\,\mathrm{d}z=1$。

**例 11.5.3 (补圆盘用 Gauss 公式)** @320

设 $\Sigma$ 为半球面 $x^2+y^2+z^2=1$ $(z\geqslant0)$ 的上侧，计算 $\iint_\Sigma x^3\,\mathrm{d}y\mathrm{d}z+(\sin x+\cos y)\,\mathrm{d}z\mathrm{d}x+z\mathrm{e}^x\,\mathrm{d}x\mathrm{d}y$。解：补圆盘 $\Sigma_0$：$x^2+y^2\leqslant1$，$z=0$，取下侧，对 $\Sigma\cup\Sigma_0$ 用 Gauss 公式得 $\iiint(3x^2-\sin y+\mathrm{e}^x)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，由对称性化为 $\iiint(x^2+y^2+z^2+\mathrm{e}^z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，结果为 $\frac{2\pi}{5}+\frac{2\pi}{\mathrm{e}}$。

#### 曲线积分和路径无关性，原函数的存在性 @321

**定义 (曲线积分与路径无关)** @321

设 $\Omega\subseteq\mathbb{R}^3$ 为区域。若 $\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$ 仅依赖于 $L$ 的起点与终点而不依赖于路径，则称该曲线积分与路径无关，起点 $A$、终点 $B$ 时记作 $\int_A^B P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$。所论曲线均按段 $C^1$。平面与高维情形类似；与路径无关等价于沿任何闭曲线的积分为零。

**定理 11.5.4 (平面情形原函数存在的充要条件)** @321

设 $D\subseteq\mathbb{R}^2$ 为单连通区域，$P,Q$ 为 $D$ 内的连续可微函数，则一阶微分形式 $P\,\mathrm{d}x+Q\,\mathrm{d}y$ 在 $D$ 中有原函数的充要条件是 $D$ 内成立

$$ \frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}. $$

**注 (循环常数)** @322

当 $D$ 不是单连通区域时，若 $P,Q$ 连续可微且仍满足 $\frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}$，则 $D$ 内是否有整体原函数取决于绕各个洞的循环常数是否为零。绕某个洞的循环常数指 $\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y$，其中 $L$ 为 $D$ 中按逆时针方向行进的逐段光滑简单闭曲线，$L$ 所围区域含这个洞但不含其他洞。

**定理 11.5.5 (空间情形原函数存在的充要条件)** @322

设 $\Omega\subseteq\mathbb{R}^3$ 为一维单连通区域，$P,Q,R$ 为 $\Omega$ 内的连续可微函数，则一阶微分形式 $P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$ 在 $\Omega$ 中有原函数的充要条件是 $\Omega$ 中成立

$$ \frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}=\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}=\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=0. $$

#### 场论初步 @322

**定义 (梯度场、散度场、向量线)** @322

由函数 $g$ 产生的向量场 $\nabla g$ 称为梯度场，又称保守场；由向量场 $\boldsymbol{F}$ 产生的数量场 $\operatorname{div}\boldsymbol{F}$ 称为散度场。若区域 $\Omega$ 中的曲线 $C$ 在每一点的切向量均与 $\Omega$ 中向量场 $\boldsymbol{F}$ 在该点的方向一致，则称 $C$ 为向量线。$\mathbb{R}^3$ 中常用 $\boldsymbol{i},\boldsymbol{j},\boldsymbol{k}$ 表示坐标轴正向单位向量 $\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3$。

**定义 (环量与旋度)** @322

对连续可微的向量场 $\boldsymbol{F}=(P,Q,R)$ 及有向闭曲线 $C$，称 $\int_C \boldsymbol{F}\cdot\mathrm{d}\boldsymbol{s}$ 为 $\boldsymbol{F}$ 沿 $C$ 的环量，称

$$ \left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)\boldsymbol{i}+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)\boldsymbol{j}+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\boldsymbol{k} $$

为 $\boldsymbol{F}$ 的旋度，记作 $\operatorname{curl}\boldsymbol{F}$ 或 $\operatorname{rot}\boldsymbol{F}$。

**注 (无源场与无旋场)** @322

散度处处为零的向量场称为无源场，旋度处处为零的向量场称为无旋场。

**定义 (Hamilton 算子)** @322

把 $\nabla$ 看作算子向量，称为 Hamilton（哈密顿）算子或 Nabla 算子：

$$ \nabla=\begin{pmatrix}\dfrac{\partial}{\partial x}\\[2pt]\dfrac{\partial}{\partial y}\\[2pt]\dfrac{\partial}{\partial z}\end{pmatrix}=\boldsymbol{i}\frac{\partial}{\partial x}+\boldsymbol{j}\frac{\partial}{\partial y}+\boldsymbol{k}\frac{\partial}{\partial z}. $$

对足够光滑的 $f$ 与 $\boldsymbol{F}$ 有 $\operatorname{div}\boldsymbol{F}=\nabla\cdot\boldsymbol{F}$，$\operatorname{curl}\boldsymbol{F}=\nabla\times\boldsymbol{F}$。

**注 (Laplace 算子与两个恒等式)** @323

Laplace 算子 $\Delta$ 可表示为

$$ \Delta f=\frac{\partial^2 f}{\partial x^2}+\frac{\partial^2 f}{\partial y^2}+\frac{\partial^2 f}{\partial z^2}=\nabla\cdot\nabla f. $$

另一方面

$$ \nabla\times\nabla f=\boldsymbol{0}, \tag{11.5.14} $$

$$ \nabla\cdot(\nabla\times\boldsymbol{F})=0. \tag{11.5.15} $$

#### 分部积分公式，Green 第一、第二公式 @323

**推论 (重积分的分部积分公式)** @323

设 $\Omega\subset\mathbb{R}^n$ 是有 $C^1$ 边界的有界区域，$f\in C^1(\overline{\Omega})$，$\boldsymbol{F}\in C^1(\overline{\Omega};\mathbb{R}^n)$，$\boldsymbol{n}$ 为 $\partial\Omega$ 的单位外法向量，则由 Gauss 公式得

$$ \int_\Omega \nabla f\cdot\boldsymbol{F}\,\mathrm{d}\boldsymbol{x}=\int_{\partial\Omega}f\boldsymbol{F}\cdot\boldsymbol{n}\,\mathrm{d}S-\int_\Omega f\operatorname{div}\boldsymbol{F}\,\mathrm{d}\boldsymbol{x}. \tag{11.5.16} $$

这可视作重积分的分部积分公式。

**定理 (Green 第一公式)** @323

设 $f\in C^1(\overline{\Omega})$，$g\in C^2(\overline{\Omega})$，在 (11.5.16) 中取 $\boldsymbol{F}=\nabla g$，得

$$ \int_\Omega(\nabla f\cdot\nabla g+f\Delta g)\,\mathrm{d}\boldsymbol{x}=\int_{\partial\Omega}f\frac{\partial g}{\partial\boldsymbol{n}}\,\mathrm{d}S. \tag{11.5.17} $$

**定理 (Green 第二公式)** @323

若进一步 $f,g\in C^2(\overline{\Omega})$，在 (11.5.17) 中轮换 $f$ 与 $g$ 再与 (11.5.17) 相减，得

$$ \int_\Omega(f\Delta g-g\Delta f)\,\mathrm{d}\boldsymbol{x}=\int_{\partial\Omega}\left(f\frac{\partial g}{\partial\boldsymbol{n}}-g\frac{\partial f}{\partial\boldsymbol{n}}\right)\mathrm{d}S. \tag{11.5.18} $$

**注 (Green 第一公式的边界退化情形)** @323

设 $f\in C^1(\overline{\Omega})$，$g\in C^2(\overline{\Omega})$，且 (i) $f|_{\partial\Omega}=0$ 或 (ii) $\frac{\partial g}{\partial\boldsymbol{n}}=0$，则由 (11.5.17)

$$ \int_\Omega f\Delta g\,\mathrm{d}\boldsymbol{x}=-\int_\Omega \nabla f\cdot\nabla g\,\mathrm{d}\boldsymbol{x}. \tag{11.5.19} $$

#### 习题（p313–325）

**习题 A-1** @323

计算以下曲线积分绕原点的循环常数：

(1) $\displaystyle\int_C\frac{-y\,\mathrm dx+x\,\mathrm dy}{x^2+y^2}$；

(2) $\displaystyle\int_C\frac{x\,\mathrm dx+y\,\mathrm dy}{x^2+y^2}$。

**习题 A-2** @324

设曲线 $C$ 为

$$ \begin{cases} x=\cos t,\\ y=2t\sin t,\\ z=t \end{cases} $$

对应于 $t$ 从 $0$ 到 $2\pi$ 的那一段。试计算曲线积分

$$ \int_C\mathrm e^{xy}\left[(y\cos(x+y)+yz^2-\sin(x+y))\,\mathrm dx+(x\cos(x+y)+xz^2-\sin(x+y))\,\mathrm dy+2z\,\mathrm dz\right]. $$

**习题 A-3** @324

设 $R>0$，计算积分

$$ \iint_\Sigma\frac{Rx\,\mathrm dy\mathrm dz+(z+R)^2\,\mathrm dx\mathrm dy}{\sqrt{x^2+y^2+z^2}}, $$

其中 $\Sigma$ 为下半球面 $z=-\sqrt{R^2-x^2-y^2}$ 的上侧。

**习题 A-4** @324

设 $S$ 为椭球面 $\dfrac{x^2}{2}+\dfrac{y^2}{2}+z^2=1$ 的上半部分（$z>0$），对于 $P=(x,y,z)\in S$，$\Sigma$ 为 $S$ 在点 $P$ 处的切平面，$\rho(x,y,z)$ 为原点到平面 $\Sigma$ 的距离，求积分

$$ \iint_S\frac{z}{\rho(x,y,z)}\,\mathrm dS. $$

**习题 A-5** @324

设 $\theta_1<\theta_2\leqslant\theta_1+2\pi$。证明：在极坐标下由射线 $\theta=\theta_1$，$\theta=\theta_2$ 和曲线 $C:\rho=\rho(\theta)$（$\theta_1\leqslant\theta\leqslant\theta_2$）所围成的曲边扇形（如题图 11.1 所示）的面积为

$$ \frac12\int_{\theta_1}^{\theta_2}\rho^2(\theta)\,\mathrm d\theta. $$

当 $\rho$ 连续可导时，验证这一结果与公式 (11.5.9) 给出的结果一致。思考这一面积为什么不是 $\dfrac12\displaystyle\int_C\rho^2\,\mathrm d\sigma$。

**习题 A-6** @324

试对于足够光滑的 $f$ 和 $\boldsymbol F$，化简以下表达式：

(1) $\nabla\cdot\nabla f$；(2) $\nabla\times\nabla f$；(3) $\nabla(\nabla\cdot\boldsymbol F)$；

(4) $\nabla\cdot(\nabla\times\boldsymbol F)$；(5) $\nabla\times(\nabla\times\boldsymbol F)$。

**习题 A-7** @324

保守场、无源场和无旋场之间有没有什么关系？

**习题 A-8** @324

用记号 $\nabla$ 重写 Gauss 公式和 Stokes 公式。

**习题 A-9** @324

验证 (11.5.13) 式适用于 Green 公式、Ostrogradskii–Gauss 公式、Stokes 公式以及 Newton–Leibniz 公式。

**习题 A-10** @324

试利用 Stokes 公式计算例 11.3.2 中的积分。

**习题 B-1** @325

设 $a,b,c>0$，$\Sigma$ 为曲面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$。利用 Gauss 公式计算曲面积分

$$ \iint_\Sigma\frac{\mathrm dS}{(x^2+y^2+z^2)^{\frac32}\sqrt{\dfrac{x^2}{a^4}+\dfrac{y^2}{b^4}+\dfrac{z^2}{c^4}}}. $$

**习题 B-2** @325

设 $\boldsymbol A$ 是 $n$ 阶方阵，$\Omega$ 为 $\mathbb R^n$ 中具有 $C^1$ 边界的有界区域，$\boldsymbol\varphi\in C_0^2(\Omega;\mathbb R^n)$。证明：

$$ \int_\Omega\det(\boldsymbol A+\boldsymbol\varphi_{\boldsymbol x})\,\mathrm d\boldsymbol x=\det(\boldsymbol A)|\Omega|. $$

**习题 B-3** @325

设 $n\geqslant1$，$R$ 是仅在点 $(0,0)$ 为零的 $2n$ 次二元多项式，$P,Q$ 是不超过 $2n-2$ 次的二元多项式。若

$$ \lim_{(x,y)\to\infty}\frac{R(x,y)}{(x^2+y^2)^n}>0, $$

且在点 $(0,0)$ 之外成立

$$ \frac{\partial}{\partial x}\frac{Q(x,y)}{R(x,y)}=\frac{\partial}{\partial y}\frac{P(x,y)}{R(x,y)}, $$

证明：曲线积分 $\displaystyle\int_C\frac{P\,\mathrm dx+Q\,\mathrm dy}{R}$ 绕点 $(0,0)$ 的循环常数为零。

**习题 B-4** @325

在上一题中，去掉条件 $\displaystyle\lim_{(x,y)\to\infty}\frac{R(x,y)}{(x^2+y^2)^n}>0$ 后结论是否仍然成立？

### 11.6 调和函数与复解析函数（p326–341）

#### 调和函数 @326

**定义 (调和函数)** @326

设 $\Omega\subseteq\mathbb{R}^n$ 为一区域。若 $f\in C^2(\Omega)$ 在 $\Omega$ 内满足 $\Delta f=0$，则称 $f$ 为 $\Omega$ 内的调和函数。易见当调和函数 $f\in C^3(\Omega)$ 时，$f$ 的偏导数也是调和函数。

#### 平均值公式 @326

**定理 11.6.1 (平均值公式)** @326

设 $\Omega\subseteq\mathbb{R}^n$ 为一区域，$f$ 为 $\Omega$ 内的调和函数，$B_R(\boldsymbol{x}_0)\subseteq\Omega$，则

$$ \frac{1}{n\omega_n r^{n-1}}\int_{\partial B_r(\boldsymbol{x}_0)}f(\boldsymbol{\sigma})\,\mathrm{d}\sigma=f(\boldsymbol{x}_0),\qquad 0<r<R, \tag{11.6.1} $$

进而，等价地有

$$ \frac{1}{r^n\omega_n}\int_{B_r(\boldsymbol{x}_0)}f(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}=f(\boldsymbol{x}_0),\qquad 0<r<R, \tag{11.6.2} $$

其中 $\omega_n$ 是 $n$ 维单位球的体积。

#### 最值原理 @327

**定理 11.6.2 (最值原理)** @327

设 $\Omega\subseteq\mathbb{R}^n$ 为一有界区域，$f\in C(\overline{\Omega})$ 且 $f$ 在 $\Omega$ 内满足平均值公式，则 $f$ 在 $\overline{\Omega}$ 上的最大值和最小值一定在边界取到。进一步，若 $f$ 在 $\Omega$ 的内部取到最大值或最小值，则 $f$ 在 $\overline{\Omega}$ 上恒为常数。

**定理 11.6.3 (有界且满足平均值公式的函数)** @327

$\mathbb{R}^n$ 中满足平均值公式的有界函数一定是常值函数。由于调和函数满足平均值公式，定理 11.6.2 与上述常值性结论对调和函数均成立。

#### Poisson 公式 @328

**定理 11.6.4 (减弱光滑性要求的最值原理)** @328

设 $\Omega\subseteq\mathbb{R}^n$ 为一有界区域，$f\in C(\overline{\Omega})$，$f$ 在 $\Omega$ 内关于各变量的两阶偏导数均存在，且在 $\Omega$ 内成立 $\Delta f=0$，则 $f$ 在 $\overline{\Omega}$ 上的最大值和最小值一定在边界取到。

**推论 (有界区域内解由边界值确定)** @328

设 $f,g$ 在 $\overline{\Omega}$ 上连续，在 $\Omega$ 内满足 $\Delta f=\Delta g$，且 $f|_{\partial\Omega}=g|_{\partial\Omega}$，则在 $\overline{\Omega}$ 上 $f\equiv g$。即：有界区域内满足 $\Delta f=0$ 且在 $\overline{\Omega}$ 上连续的函数由其边界值确定。

**构造 (基本解 $\psi$)** @328

$$ \psi(\boldsymbol{x})= \begin{cases} \ln|\boldsymbol{x}|, & n=2,\\[2pt] \dfrac{1}{2-n}|\boldsymbol{x}|^{2-n}, & n\geqslant3, \end{cases} \qquad \boldsymbol{x}\neq\boldsymbol{0}, \tag{11.6.3} $$

则 $\psi$ 是 $\mathbb{R}^n\setminus\{\boldsymbol{0}\}$ 内的调和函数，且 $\nabla\psi(\boldsymbol{x})=\dfrac{\boldsymbol{x}}{|\boldsymbol{x}|^n}\ (\boldsymbol{x}\neq\boldsymbol{0})$；从而 $\varphi_k(\boldsymbol{x})=\dfrac{x_k}{|\boldsymbol{x}|^n}$ 也是 $\mathbb{R}^n\setminus\{\boldsymbol{0}\}$ 内的调和函数。

**注 (核函数在球面上的积分)** @329

对以 $\boldsymbol{x}_0$ 为内点、边界足够光滑的有界区域 $\Omega$，由 Gauss 公式并用三角形相似关系可导出

$$ \frac{1}{n\omega_n}\int_{\partial\Omega}\frac{\boldsymbol{\sigma}-\boldsymbol{x}_0}{|\boldsymbol{\sigma}-\boldsymbol{x}_0|^n}\cdot\boldsymbol{n}\,\mathrm{d}\sigma= \begin{cases} 1, & \boldsymbol{x}_0\in\Omega,\\ 0, & \boldsymbol{x}_0\notin\overline{\Omega}, \end{cases} \tag{11.6.4} $$

以及 Poisson 核的归一化式

$$ \frac{1}{n\omega_n\delta}\int_{\partial B_\delta(\boldsymbol{0})}\frac{\delta^2-|\boldsymbol{x}_0|^2}{|\boldsymbol{\sigma}-\boldsymbol{x}_0|^n}\,\mathrm{d}\sigma=1,\qquad \boldsymbol{x}_0\in B_\delta(\boldsymbol{0}). \tag{11.6.7} $$

**定理 11.6.5 (Poisson 公式与调和函数的解析性)** @330

设 $\delta>0$。(i) 若 $g$ 是 $\partial B_\delta(\boldsymbol{x}_0)$ 上的可积函数，在 $B_\delta(\boldsymbol{x}_0)$ 内定义

$$ G(\boldsymbol{x})=\frac{1}{n\omega_n\delta}\int_{|\boldsymbol{\sigma}-\boldsymbol{x}_0|=\delta}g(\boldsymbol{\sigma})\frac{\delta^2-|\boldsymbol{x}-\boldsymbol{x}_0|^2}{|\boldsymbol{\sigma}-\boldsymbol{x}|^n}\,\mathrm{d}\sigma,\quad \forall\boldsymbol{x}\in B_\delta(\boldsymbol{x}_0), \tag{11.6.8} $$

则 $G$ 为 $B_\delta(\boldsymbol{x}_0)$ 内的调和函数；进一步，若 $g$ 在 $\boldsymbol{\sigma}_0\in\partial B_\delta(\boldsymbol{x}_0)$ 连续，则 $\lim\limits_{\substack{\boldsymbol{x}\to\boldsymbol{\sigma}_0\\ \boldsymbol{x}\in B_\delta(\boldsymbol{x}_0)}}G(\boldsymbol{x})=g(\boldsymbol{\sigma}_0)$。

(ii) 若 $f$ 在 $\overline{B_\delta(\boldsymbol{x}_0)}$ 上连续，且在 $B_\delta(\boldsymbol{x}_0)$ 内有两阶偏导数并满足 $\Delta f=0$，则成立 Poisson 公式

$$ f(\boldsymbol{x})=\frac{1}{n\omega_n\delta}\int_{|\boldsymbol{\sigma}-\boldsymbol{x}_0|=\delta}f(\boldsymbol{\sigma})\frac{\delta^2-|\boldsymbol{x}-\boldsymbol{x}_0|^2}{|\boldsymbol{\sigma}-\boldsymbol{x}|^n}\,\mathrm{d}\sigma,\quad \forall\boldsymbol{x}\in B_\delta(\boldsymbol{x}_0). \tag{11.6.9} $$

(iii) 若 $f$ 是区域 $\Omega$ 内的调和函数，$B_\delta(\boldsymbol{x}_0)\subseteq\Omega$，则在 $B_\delta(\boldsymbol{x}_0)$ 内 $f$ 可以展开成 $\boldsymbol{x}-\boldsymbol{x}_0$ 的幂级数。特别地，$f$ 是 $\Omega$ 内的实解析函数。

**注 11.6.1 (核不保号时边界值未必恢复)** @331

对 $\partial B_\delta(\boldsymbol{x}_0)$ 上的可积函数 $g$，以 $\dfrac{\delta^2-(\boldsymbol{x}-\boldsymbol{x}_0)\cdot(\boldsymbol{\sigma}-\boldsymbol{x}_0)}{|\boldsymbol{\sigma}-\boldsymbol{x}|^n}$ 为核定义

$$ H(\boldsymbol{x})=\frac{1}{n\omega_n\delta}\int_{|\boldsymbol{\sigma}-\boldsymbol{x}_0|=\delta}g(\boldsymbol{\sigma})\frac{\delta^2-(\boldsymbol{x}-\boldsymbol{x}_0)\cdot(\boldsymbol{\sigma}-\boldsymbol{x}_0)}{|\boldsymbol{\sigma}-\boldsymbol{x}|^n}\,\mathrm{d}\sigma, \tag{11.6.10} $$

则 $H$ 同样是 $B_\delta(\boldsymbol{x}_0)$ 内的调和函数，但即使 $g$ 在整个 $\partial B_\delta(\boldsymbol{x}_0)$ 上连续，也不能得出 $\lim\limits_{\substack{\boldsymbol{x}\to\boldsymbol{\sigma}_0\\ \boldsymbol{x}\in B_\delta(\boldsymbol{x}_0)}}H(\boldsymbol{x})=g(\boldsymbol{\sigma}_0)$；一个重要原因是不同于 (11.6.7) 式，此核不保号。

**定理 11.6.6 (平均值公式蕴涵调和)** @332

设 $f$ 在区域 $\Omega\subseteq\mathbb{R}^n$ 内满足平均值公式，即对每个 $\boldsymbol{y}\in\Omega$，当 $B_\delta(\boldsymbol{y})\subseteq\Omega$ 时成立

$$ f(\boldsymbol{y})=\frac{1}{\omega_n\delta^n}\int_{B_\delta(\boldsymbol{y})}f(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}, $$

则 $f$ 为 $\Omega$ 内的调和函数。

**注 (本节证明思路)** @332

$$ \begin{aligned} \Delta f=0,\ f\in C^2 &\Longrightarrow \text{平均值公式}\Longrightarrow\text{最值原理}\Longrightarrow\text{由边界值确定},\\ \Delta f=0,\ f\in C &\Longrightarrow \text{最值原理},\\ \Delta f=0,\ f\in C\ \text{且}\ \frac{\boldsymbol{x}}{|\boldsymbol{x}|^n}\ \text{调和} &\Longrightarrow \text{Poisson 公式}\Longrightarrow f\ \text{实解析},\\ \text{平均值公式}+\text{最值原理} &\Longrightarrow \text{Poisson 公式}\Longrightarrow \Delta f=0,\ f\ \text{实解析}. \end{aligned} $$

#### 复解析函数 @332

**定义 (复可导)** @332

考虑复区域 $D$ 内的复值函数 $f$，依次记 $f(x+\mathrm{i}y)$ 的实部与虚部为 $u(x,y)$ 与 $v(x,y)$。若极限

$$ \lim_{z\to z_0}\frac{f(z)-f(z_0)}{z-z_0} $$

存在，则称 $f$ 在 $z_0=x_0+\mathrm{i}y_0\in D$ 处复可导。

**注 (复可导的等价刻画与 Cauchy–Riemann 条件)** @333

设上述极限为 $A$，则以下等价：$f(z)=f(z_0)+A(z-z_0)+o(z-z_0)$；$f$ 在 $(x_0,y_0)$ 处可微且 $\mathrm{i}\dfrac{\partial f}{\partial x}=\dfrac{\partial f}{\partial y}$；$u,v$ 在 $(x_0,y_0)$ 处可微且满足 Cauchy–Riemann 条件

$$ \frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\qquad \frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}. \tag{11.6.11} $$

此时

$$ f'(x+\mathrm{i}y)=\frac{\partial u(x,y)}{\partial x}+\mathrm{i}\frac{\partial v(x,y)}{\partial x}=\frac{\partial v(x,y)}{\partial y}-\mathrm{i}\frac{\partial u(x,y)}{\partial y}. \tag{11.6.12} $$

**注 (复导数连续时的两条途径)** @333

若 $f$ 在 $D$ 内复可导且 $u,v$ 有二阶连续偏导数，则由 (11.6.11) 知 $u,v$ 均调和，从而是实解析函数；进一步 $f'$ 满足 Cauchy–Riemann 条件，归纳得 $f$ 有任意阶复导数，故 $f$ 复解析。若 $D$ 单连通且 $f$ 的复导数连续，则由 Green 公式与 (11.6.11) 得 $\int_C f(z)\,\mathrm{d}z=\int_C f\,\mathrm{d}x+\mathrm{i}f\,\mathrm{d}y$ 与路径无关。

**定理 11.6.7 (Cauchy 公式)** @333

设 $f$ 在单连通复区域 $D$ 内复连续可导，$z_0\in D$，$L$ 为 $D$ 内沿逆时针方向行进、不经过 $z_0$ 且按段 $C^1$ 的简单闭曲线。若 $z_0$ 在 $L$ 所围区域内，则

$$ \frac{1}{2\pi\mathrm{i}}\int_L\frac{f(z)}{z-z_0}\,\mathrm{d}z=f(z_0); \tag{11.6.13} $$

若 $z_0$ 在 $L$ 所围区域外，则该积分为 $0$。

**定理 11.6.8 (Cauchy 积分定理与原函数的存在性)** @334

设 $f$ 在单连通复区域 $D$ 内复可导，则 (i) 对 $D$ 内的闭三角形 $T$ 成立

$$ \int_{\partial T}f(z)\,\mathrm{d}z=0; \tag{11.6.14} $$

(ii) $f$ 在 $D$ 内有原函数 $F$，即 $F$ 在 $D$ 内复可导且 $F'(z)=f(z)$，进而 $f$ 在 $D$ 内有任意阶的复导数。

**定理 11.6.9 (复可导等价于复解析)** @335

设 $f$ 在复区域 $D$ 内复可导，则 (i) 若 $z_0\in D$，$B_\delta(z_0)\subseteq D$，则 $f$ 可在 $z_0$ 处展开成幂级数，且收敛半径不小于 $\delta$；(ii) $f$ 在 $D$ 内复解析。因此复区域内复可导等价于复解析，一些教材直接把复解析定义为复可导。

**定理 11.6.10 (Cauchy 定理)** @336

设 $f$ 在单连通复区域 $D\subseteq\mathbb{C}$ 内连续，则 $f$ 在 $D$ 内解析当且仅当 $f$ 沿 $D$ 内任何可求长的闭曲线的复积分为零。等价地：$f$ 复解析当且仅当它沿区域内任何闭折线的复积分为零。

#### 最大模原理、Liouville 定理 @336

**定理 11.6.11 (最大模原理)** @336

设 $f$ 在有界复区域 $D$ 内复解析，在 $\overline{D}$ 上连续，则 $f$ 在 $\overline{D}$ 上的最大模即 $|f|$ 的最大值在边界取到。当 $f$ 的最大模在内点取到时，$f$ 为常值函数。

**定理 11.6.12 (Liouville 定理)** @336

复数域上复解析的有界函数必为常值函数。由此易得代数基本定理。

#### 共轭函数 @336

**定义 (共轭函数)** @337

设 $u$ 是单连通区域 $D\subseteq\mathbb{R}^2$ 内的调和函数。寻找 $v$ 使 $f(x+y\mathrm{i})=u(x,y)+\mathrm{i}v(x,y)$ 复解析，等价于求 $v$ 满足 (11.6.11)，即 $v$ 为 $-\dfrac{\partial u}{\partial y}\,\mathrm{d}x+\dfrac{\partial u}{\partial x}\,\mathrm{d}y$ 的原函数；这样的原函数存在，称之为 $u$ 的共轭函数。

#### 利用解析函数计算 @337

**定理 11.6.13 (Cauchy 高阶导数公式)** @337

设 $D_0$ 为复区域，$z_0\in D_0$，$f$ 在 $D_0$ 内解析，$f$ 在 $z_0$ 处的幂级数展开式为 $f(z)=\sum\limits_{n=0}^{\infty}a_n(z-z_0)^n\ (|z-z_0|<\delta)$。若 $D\subset D_0$ 为包含 $z_0$ 的区域，$\partial D$ 按段 $C^1$，则

$$ \frac{1}{2\pi\mathrm{i}}\int_{\partial D}\frac{f(z)}{(z-z_0)^{n+1}}\,\mathrm{d}z=a_n=\frac{1}{n!}f^{(n)}(z_0),\qquad \forall n\geqslant0. \tag{11.6.16} $$

它是 Cauchy 公式的推广，也是留数定理的基础。

**例 11.6.1 (Fresnel 积分)** @337

计算 $\int_0^{+\infty}\sin x^2\,\mathrm{d}x$ 与 $\int_0^{+\infty}\cos x^2\,\mathrm{d}x$。取 $f(z)=\mathrm{e}^{\mathrm{i}z^2}$，在扇形 $D_{\beta,R}=\{r\mathrm{e}^{\mathrm{i}\theta}\mid 0\leqslant r\leqslant R,\ \theta\in(0,\beta)\}$ 上用 Cauchy 定理，由 $\sin2\theta\geqslant C_\beta\theta$ 控制大弧上的积分；令 $R\to+\infty$ 得

$$ \int_0^{+\infty}\mathrm{e}^{\mathrm{i}x^2}\,\mathrm{d}x=\mathrm{e}^{\mathrm{i}\beta}\int_0^{+\infty}\mathrm{e}^{-r^2\sin(2\beta)}\mathrm{e}^{\mathrm{i}r^2\cos(2\beta)}\,\mathrm{d}r,\qquad \forall\beta\in\left(0,\frac{\pi}{2}\right). \tag{11.6.17} $$

再取 $\beta=\frac{\pi}{4}$ 并用 $\int_0^{+\infty}\mathrm{e}^{-r^2}\mathrm{d}r=\frac{\sqrt{\pi}}{2}$，得

$$ \int_0^{+\infty}\sin x^2\,\mathrm{d}x=\int_0^{+\infty}\cos x^2\,\mathrm{d}x=\frac{\sqrt{2\pi}}{4}. $$

**例 11.6.2 ($\int_0^{+\infty}\mathrm{e}^{\mathrm{i}x^\alpha}\mathrm{d}x$)** @338

设 $\alpha>1$，则

$$ \int_0^{+\infty}\mathrm{e}^{\mathrm{i}x^\alpha}\,\mathrm{d}x=\frac{1}{\alpha}\Gamma\left(\frac{1}{\alpha}\right)\mathrm{e}^{\frac{\mathrm{i}\pi}{2\alpha}}. \tag{11.6.18} $$

在锥形区域 $D=\{r\mathrm{e}^{\mathrm{i}\theta}\mid r>0,\ \theta\in(0,\beta_0)\}$ 内取满足 $\mathrm{Ln}\,x=\ln x\ (x>0)$ 的连续分支 $\mathrm{Ln}\,z$，则 $z^\alpha=\mathrm{e}^{\alpha\mathrm{Ln}\,z}$ 在 $D$ 内解析、在 $\overline{D}$ 上连续；对 $\partial D_R$ 用 Cauchy 定理，取 $\beta=\frac{\pi}{2\alpha}$ 后令 $R\to+\infty$。

**注 ($\Gamma$ 函数的复定义)** @339

由递推公式 $\Gamma(s+1)=s\Gamma(s)$ 可延拓 $\Gamma$ 的定义域。定义

$$ \Gamma(z)=\int_0^{+\infty}x^{z-1}\mathrm{e}^{-x}\,\mathrm{d}x,\qquad \forall z\in\mathbb{C},\ \operatorname{Re}z>0, \tag{11.6.19} $$

则 $\Gamma$ 是 $\{z\in\mathbb{C}\mid\operatorname{Re}z>0\}$ 内的解析函数；再由 $\Gamma(z+1)=z\Gamma(z)$ 延拓到 $D_\Gamma=\{z\in\mathbb{C}\mid z\neq0,-1,-2,\cdots\}$，$\Gamma$ 在 $D_\Gamma$ 内解析。

**命题 11.6.14 ($\Gamma$ 函数的反射公式)** @339

设 $z\notin\mathbb{Z}$，则

$$ \Gamma(z)\Gamma(1-z)=\frac{\pi}{\sin(z\pi)}. \tag{11.6.20} $$

证明要点：两端均为 $\mathbb{C}\setminus\mathbb{Z}$ 上的解析函数，且在 $z\in(0,1)$ 时相等，由解析函数的唯一性即得。

**命题 11.6.15 ($\Gamma$ 函数的渐近性质)** @339

对于 $z\in\mathbb{C}$，成立

$$ \lim_{s\to+\infty}\frac{\Gamma(s+z)}{\Gamma(s)s^z}=1. \tag{11.6.21} $$

**例 11.6.3 (一类无穷乘积)** @340

设 $m\geqslant2$，$n\geqslant1$，$z\in\mathbb{C}$，则

$$ \prod_{k=n}^{\infty}\left(1-\frac{z^m}{k^m}\right)=\prod_{\ell=0}^{m-1}\frac{\Gamma(n)}{\Gamma(n-z\omega^\ell)},\qquad \omega=\mathrm{e}^{\frac{2\pi\mathrm{i}}{m}}. $$

方法：$\sum\limits_{j=0}^{m-1}\omega^j=0$ 给出 $1-\dfrac{z^m}{k^m}=\prod\limits_{\ell=0}^{m-1}\dfrac{k-z\omega^\ell}{k}$，累乘后用 (11.6.21)。特别地

$$ \begin{aligned} \prod_{k=2}^{\infty}\left(1-\frac{1}{k^3}\right)&=\frac{\mathrm{e}^{\frac{\sqrt{3}\pi}{2}}+\mathrm{e}^{-\frac{\sqrt{3}\pi}{2}}}{6\pi},& \prod_{k=1}^{\infty}\left(1+\frac{1}{k^3}\right)&=\frac{\mathrm{e}^{\frac{\sqrt{3}\pi}{2}}+\mathrm{e}^{-\frac{\sqrt{3}\pi}{2}}}{2\pi},\\ \prod_{k=2}^{\infty}\left(1-\frac{1}{k^4}\right)&=\frac{\sinh\pi}{4\pi},& \prod_{k=1}^{\infty}\left(1+\frac{1}{k^4}\right)&=\frac{\cosh(\sqrt{2}\pi)-\cos(\sqrt{2}\pi)}{2\pi^2}. \end{aligned} $$

#### 习题（p326–341）

**习题 A-1** @341

利用解析函数的性质证明：

$$ \int_0^{+\infty}\frac{\mathrm e^{-x}-\cos x}{x}\,\mathrm dx=0. $$

**习题 A-2** @341

设 $1\leqslant p<+\infty$，$\varphi$ 为 $\mathbb R^n$ 上的调和函数，$\varphi\in L^p(\mathbb R^n)$。证明 $\varphi\equiv0$。

**习题 A-3** @341

设 $\varphi\in C^2(\mathbb R^n)$ 为上调函数，即满足 $-\Delta\varphi\geqslant0$。任取 $\boldsymbol x_0\in\mathbb R^n$，证明

$$ F(r)=\frac{1}{|B_r(\boldsymbol x_0)|}\int_{B_r(\boldsymbol x_0)}\varphi(\boldsymbol x)\,\mathrm d\boldsymbol x $$

关于 $r>0$ 单减。

**习题 A-4** @341

设 $f$ 在有界复区域 $D$ 上复解析，在 $\overline D$ 上连续。若存在 $z_0\in D$ 满足 $|f(z_0)|\leqslant\min\limits_{z\in\partial D}|f(z)|$。证明：$f$ 在 $D$ 内为常数或有零点。

**习题 A-5** @341

设 $f$ 在 $\mathbb C$ 上复解析，$\lim\limits_{z\to\infty}|f(z)|=+\infty$。证明：$f$ 有零点。进一步，若存在 $n\geqslant1$ 使得

$$ \lim_{z\to\infty}\frac{|f(z)|}{|z|^n}=a\in(0,+\infty], $$

则 $f$ 至少有 $n$ 个零点（含重数）。

**习题 A-6** @341

证明：对任何 $z\in\mathbb C$ 以及 $\delta\in(0,1)$，有

$$ \lim_{s\to+\infty}\frac{\displaystyle\int_{(0,1-\delta)\cup(1+\delta,+\infty)}x^z(x\mathrm e^{-x})^s\,\mathrm dx}{\displaystyle\int_0^{+\infty}(x\mathrm e^{-x})^s\,\mathrm dx}=0. $$

**习题 B-1** @341

设 $\alpha\in\mathbb R$，$\boldsymbol\sigma\in S^{n-1}$。证明：在 $\mathbb R^n$ 的单位球 $B_1(\boldsymbol 0)$ 内，$f(\boldsymbol x)=|\boldsymbol\sigma-\boldsymbol x|^\alpha$ 可以展开成 $\boldsymbol x$ 的幂级数，且对于任何 $\delta\in(0,1)$，该幂级数关于 $(\boldsymbol\sigma,\boldsymbol x)\in S^{n-1}\times B_\delta(\boldsymbol 0)$ 一致收敛。

**习题 B-2** @341

已知当 $0<\alpha<1$ 时，成立

$$ \sum_{n=1}^{\infty}\frac{1}{n^2-\alpha^2}=\frac{1}{2\alpha^2}-\frac{\pi\cot(\alpha\pi)}{2\alpha}. $$

试利用复解析函数的性质证明：当 $\alpha>0$ 时，成立

$$ \sum_{n=1}^{\infty}\frac{1}{n^2+\alpha^2}=-\frac{1}{2\alpha^2}+\frac{\pi}{2\alpha\tanh(\alpha\pi)}. $$

**习题 B-3** @341

试用不同的方法证明

$$ \mathrm{sh}\,x=x\prod_{n=1}^{\infty}\left(1+\frac{x^2}{n^2\pi^2}\right). $$

### 11.7 附录: $C^1$ 曲面的 Hausdorff 测度（p342–348）

**注 (本附录的任务)** @342

$k$ 维面积的严格定义（定义 11.2.4）在此重述为定义 11.7.1，本节据以证明正文所引的定理 11.2.1，即下面的定理 11.7.3；书中说明当 $k=n$ 时 $\frac{\omega_n}{2^n}(\operatorname{diam}B_j)^n$ 就是球 $B_j$ 的体积。

**定义 11.7.1 (k 维 Hausdorff 球覆盖测度)** @342

设 $E\subseteq\mathbb{R}^n$，$1\leqslant k\leqslant n$。满足 $\bigcup_{j=1}^{\infty}B_j\supseteq E$、$\operatorname{diam}(B_j)<\delta$ 的球列 $\{B_j\}_{j=1}^{\infty}$ 称为 $E$ 的 $\delta$ 球覆盖。定义 $E$ 的 $k$ 维（Hausdorff 球覆盖）测度为

$$ V_k(E)=\lim_{\delta\to0^+}V_{k,\delta}(E), \tag{11.7.1} $$

其中

$$ V_{k,\delta}(E)=\frac{\omega_k}{2^k}\inf\left\{\sum_{j=1}^{\infty}(\operatorname{diam}(B_j))^k\ \Bigm|\ \{B_j\}_{j=1}^{\infty}\ \text{为}\ E\ \text{的}\ \delta\ \text{球覆盖}\right\}, \tag{11.7.2} $$

$\omega_k$ 为 $\mathbb{R}^k$ 中单位球的体积，例如 $k=2$ 时 $\omega_2=\pi$。

**注 (k=n 时的退化情形)** @342

当 $k=n$ 时 $\frac{\omega_n}{2^n}(\operatorname{diam}B_j)^n$ 恰是球 $B_j$ 的体积，故 $V_n(E)$ 应为 $E$ 的外测度；书中指出这一点并不显而易见，须单独证明（命题 11.7.1）。

**命题 11.7.1 (n 维测度即外测度)** @342

对于 $E\subseteq\mathbb{R}^n$，$V_n(E)$ 即为 $E$ 的外测度 $m^*E$。

**引理 11.7.2 (Gram 行列式与 k 阶子式)** @343

设 $n\geqslant k\geqslant1$，$A$ 为 $n\times k$ 矩阵，则

$$ \det(A^{\mathrm{T}}A)=A\ \text{的所有}\ k\ \text{阶子式的平方和}. \tag{11.7.4} $$

本引理等价于 Binet–Cauchy（比内–柯西）公式。

**定理 11.7.3 ($C^1$ 曲面的 $k$ 维测度)** @343

设 $1\leqslant k\leqslant n$，$D_0$ 为 $\mathbb{R}^k$ 中区域，单射 $\boldsymbol{\varphi}:D_0\to\mathbb{R}^n$ 连续可微，$D$ 为紧包含于 $D_0$ 的可测集，$\Sigma=\boldsymbol{\varphi}(D)$，则 $\Sigma$ 的 $k$ 维测度为

$$ V_k(\Sigma)=\int_D\sqrt{\det(\boldsymbol{\varphi}_{\boldsymbol{u}}^{\mathrm{T}}\boldsymbol{\varphi}_{\boldsymbol{u}})}\,\mathrm{d}\boldsymbol{u}, \tag{11.7.5} $$

等价地

$$ V_k(\Sigma)=\int_D\sqrt{\boldsymbol{\varphi}_{\boldsymbol{u}}\ \text{的所有}\ k\ \text{阶子式的平方和}}\,\mathrm{d}\boldsymbol{u}. \tag{11.7.6} $$

#### 习题（p342–347）

**习题 A-1** @346

设 $\Omega\subset\mathbb R^n$ 为区域，$\varphi\in C^1(\Omega;\mathbb R^m)$。设 $F\subset\Omega$ 为紧集，

$$ \omega(r)=\sup_{\substack{0<|\boldsymbol u-\boldsymbol v|\leqslant r\\ \boldsymbol u\in F,\ \boldsymbol v\in\overline\Omega}}\frac{|\varphi(\boldsymbol u)-\varphi(\boldsymbol v)|}{|\boldsymbol u-\boldsymbol v|},\quad r>0. $$

证明

$$ \lim_{r\to0^+}\omega(r)=0. $$

**习题 B-1** @347

试减弱定理 11.7.3 的条件使得结论仍然成立。（原书 347 页扫描残缺，本题之后是否另有题目不可知）

## 第12章 Fourier 级数

### 12.1 三角级数, Fourier 级数（p350–355）

**定义 (三角级数)** @350

设 $\ell>0$，形如

$$ \frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{\ell}+b_n\sin\frac{n\pi x}{\ell}\right) \tag{12.1.1} $$

的函数项级数称为（周期为 $2\ell$ 的）三角级数。

**定义 (Fourier 级数、Fourier 系数)** @350

将三角级数形式逐项积分，得

$$ a_n=\frac{1}{\ell}\int_0^{2\ell}f(x)\cos\frac{n\pi x}{\ell}\,\mathrm{d}x,\qquad b_n=\frac{1}{\ell}\int_0^{2\ell}f(x)\sin\frac{n\pi x}{\ell}\,\mathrm{d}x,\quad n\geqslant 0. \tag{12.1.2} $$

一般地，若存在以 $2\ell$ 为周期且在 $[0,2\ell]$ 上 Lebesgue 可积的 $f$ 使 (12.1.2) 成立，则称 (12.1.1) 式中的三角级数为 $f$ 的 Fourier 级数，记为

$$ f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{\ell}+b_n\sin\frac{n\pi x}{\ell}\right), \tag{12.1.3} $$

$\{a_n\},\{b_n\}$ 称为 $f$ 的 Fourier 系数。

**注 (周期化与端点取值)** @350

伸缩变换可把 $2\ell$ 为周期的函数化为 $2\pi$ 为周期的函数，故以下主要考虑 $\ell=\pi$ 的情形。给出一个周期上的值即确定整个周期函数；零测集上的值不影响积分，故所给函数可在零测集上无定义，$[0,2\pi]$（或 $[-\pi,\pi]$）端点的值可能不相等。

**注 (函数类记号与可积约定)** @350

$L^p_\#(\mathbb{R})$ 表示 $\mathbb{R}$ 上以 $2\pi$ 为周期且在一个周期上 $p$ 次可积的实函数全体；$C^k_\#(\mathbb{R})$ 表示以 $2\pi$ 为周期且 $k$ 阶连续可导的实函数全体，$C^0_\#(\mathbb{R})$ 简记为 $C_\#(\mathbb{R})$，类似地可引入 $C^{\alpha}_\#(\mathbb{R})$ 等记号。不引起混淆时把 $L^p[0,2\pi]$、$C^k_\#[0,2\pi]$ 视为 $L^p_\#(\mathbb{R})$、$C^k_\#(\mathbb{R})$。脚注：本章"可积"无特别声明均指 Lebesgue 可积，故可积即绝对可积。

#### 三角级数的复形式 @352

**定义 (三角级数的复形式)** @352

由 $\cos x=\dfrac{\mathrm{e}^{\mathrm{i}x}+\mathrm{e}^{-\mathrm{i}x}}{2}$、$\sin x=\dfrac{\mathrm{e}^{\mathrm{i}x}-\mathrm{e}^{-\mathrm{i}x}}{2\mathrm{i}}$，三角级数

$$ \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx) \tag{12.1.4} $$

至少在形式上可化为级数

$$ \sum_{n=-\infty}^{\infty}c_n\mathrm{e}^{\mathrm{i}nx}, \tag{12.1.5} $$

其中

$$ c_0=\frac{a_0}{2},\qquad c_n=\frac{a_n-b_n\mathrm{i}}{2},\qquad c_{-n}=\frac{a_n+b_n\mathrm{i}}{2},\quad n\geqslant 1. \tag{12.1.6} $$

(12.1.5) 称为 (12.1.4) 的复形式。

**注 (复形式与幂级数)** @352

复形式具有幂级数形式，故可能利用幂级数的性质研究三角级数；但所讨论的三角级数对应的复级数时常位于幂级数收敛域的边界上，因此直接利用幂级数来研究三角级数通常不很方便。

#### 偶延拓、奇延拓 @352

**命题 (偶函数与奇函数的 Fourier 系数)** @352

若 $f\in L^1_\#(\mathbb{R})$ 是偶函数，则

$$ a_n=\frac{2}{\pi}\int_0^{\pi}f(x)\cos nx\,\mathrm{d}x,\qquad b_n=0,\qquad \forall n\geqslant 0; \tag{12.1.7} $$

若 $f\in L^1_\#(\mathbb{R})$ 是奇函数，则

$$ a_n=0,\qquad b_n=\frac{2}{\pi}\int_0^{\pi}f(x)\sin nx\,\mathrm{d}x,\qquad \forall n\geqslant 0. \tag{12.1.8} $$

**定义 (偶延拓、奇延拓；余弦级数、正弦级数)** @352

设 $f\in L^1[0,\pi]$，可延拓成以 $2\pi$ 为周期的偶函数

$$ f_e(x)=f(|x|),\qquad \forall x\in[-\pi,\pi], \tag{12.1.9} $$

称为 $f$ 的偶延拓，其 Fourier 级数只含余弦项；据此把 $[0,\pi]$ 上的函数展开，简称展开成余弦级数。又可延拓成奇函数

$$ f_o(x)=\operatorname{sgn}(x)f(|x|),\qquad \forall x\in[-\pi,\pi], \tag{12.1.10} $$

称为奇延拓，相应展开简称展开成正弦级数。

**例 12.1.1** @353

将 $f(x)=x\ (x\in[0,2\pi])$ 展开成 Fourier 级数。算得 $a_0=2\pi$，$a_n=0\ (n\geqslant1)$，$b_n=-\dfrac{2}{n}$，故

$$ f(x)\sim\pi-\sum_{n=1}^{\infty}\frac{2}{n}\sin nx. \tag{12.1.11} $$

式中 $f$ 默认为以 $2\pi$ 为周期的函数，"$\sim$"不能随意换成"="；若用表达式 $x$ 代替 $f(x)$，宜写成

$$ x\sim\pi-\sum_{n=1}^{\infty}\frac{2}{n}\sin nx,\qquad x\in[0,2\pi]. \tag{12.1.12} $$

**例 12.1.2** @353

将 $f(x)=x^2\ (x\in[0,2\pi])$ 展开成 Fourier 级数。算得 $a_0=\dfrac{8\pi^2}{3}$，$a_n=\dfrac{4}{n^2}$，$b_n=-\dfrac{4\pi}{n}\ (n\geqslant1)$，故

$$ f(x)\sim\frac{4\pi^2}{3}+\sum_{n=1}^{\infty}\left(\frac{4}{n^2}\cos nx-\frac{4\pi}{n}\sin nx\right). \tag{12.1.13} $$

**例 12.1.3** @353

设 $\alpha\neq0$，将 $f(x)=\mathrm{e}^{\alpha x}\ (x\in[0,2\pi])$ 展开成 Fourier 级数。算得

$$ a_n=\frac{\alpha(\mathrm{e}^{2\pi\alpha}-1)}{\pi(n^2+\alpha^2)},\qquad b_n=-\frac{n(\mathrm{e}^{2\pi\alpha}-1)}{\pi(n^2+\alpha^2)},\qquad n\geqslant 0, $$

故

$$ f(x)\sim\frac{\mathrm{e}^{2\pi\alpha}-1}{2\pi\alpha}+\sum_{n=1}^{\infty}\frac{\mathrm{e}^{2\pi\alpha}-1}{\pi(n^2+\alpha^2)}(\alpha\cos nx-n\sin nx). \tag{12.1.14} $$

**例 12.1.4** @354

设 $\alpha$ 非整，将 $f(x)=\cos(\alpha x)\ (x\in[0,2\pi])$ 展开成 Fourier 级数。本例可看作例 12.1.3 的特例：

$$ f(x)\sim\frac{\sin(2\pi\alpha)}{2\pi\alpha}+\sum_{n=1}^{\infty}\frac{2\sin(\pi\alpha)}{\pi(n^2-\alpha^2)}\bigl(-\alpha\cos(\pi\alpha)\cos nx+n\sin(\pi\alpha)\sin nx\bigr). \tag{12.1.15} $$

**例 12.1.5** @354

将 $f(x)=1\ (x\in[0,\pi])$ 展开成正弦级数。$b_n=\dfrac{2}{\pi}\int_0^{\pi}\sin nx\,\mathrm{d}x=\dfrac{2(1-(-1)^n)}{n\pi}$ 只在 $n$ 为奇数时非零，故原书 (12.1.16) 写作

$$ f(x)\sim\sum_{n=0}^{\infty}\frac{4}{n\pi}\sin(2n+1)x. \tag{12.1.16} $$

按 $b_n$ 的取值，右端应理解为 $\sum_{k=0}^{\infty}\dfrac{4}{(2k+1)\pi}\sin(2k+1)x$。

**例 12.1.6** @354

在 (9.4.10) 式中已建立 $\sum_{n=1}^{\infty}\dfrac{\cos nx}{n}=-\ln\left(2\sin\dfrac{x}{2}\right)$，$\forall x\in(0,2\pi)$。故令 $f(x)=-\ln\left(2\sin\dfrac{x}{2}\right)\ (x\in(0,2\pi))$，可期望 $f$ 的 Fourier 级数为 $\sum_{n=1}^{\infty}\dfrac{\cos nx}{n}$，系数计算留作习题。

#### 习题（p350–355）

**习题 A-1** @354

设 $f$ 以 $2\pi$ 为周期，对于 $x\in[0,2\pi)$，$f(x)=\chi_{[a,b]}(x)$，其中 $0\leqslant a<b<2\pi$。试将 $f$ 展开成 Fourier 级数。

**习题 A-2** @354

试将 $|\cos x|$ 和 $|\sin x|$ 展开成 Fourier 级数。

**习题 A-3** @354

设 $p,q$ 为对偶数，$f\in L^p_\#(\mathbb{R})$，$g\in L^q_\#(\mathbb{R})$。令

$$ h(x)=\int_0^{2\pi}f(y)g(x-y)\,\mathrm dy,\quad x\in\mathbb{R}. $$

证明：$h$ 以 $2\pi$ 为周期。进一步，试用 $f,g$ 的 Fourier 系数表示 $h$ 的 Fourier 系数。

**习题 A-4** @354

设 $f\in L^1_\#(\mathbb{R})$，$h_1(x)=f(-x)$，$h_2(x)=f(x+x_0)$（$x\in\mathbb{R}$），其中 $x_0\in\mathbb{R}$。试用 $f$ 的 Fourier 系数表示 $h_1$ 和 $h_2$ 的 Fourier 系数。

**习题 A-5** @354

设 $f(x)=x^2-x$（$x\in[0,\pi]$）。试将 $f$ 分别展开成以 $2\pi$ 为周期的余弦级数和正弦级数。

**习题 A-6** @354

设 $f$ 以 $2\pi$ 为周期，

$$ f(x)=-\ln\left(2\sin\frac{x}{2}\right),\quad \forall x\in(0,2\pi). $$

试计算 $f$ 的 Fourier 系数。

**习题 A-7** @355

设 $k\geqslant1$，$a_n,b_n$ 为 $f\in C^k_\#(\mathbb{R})$ 的 Fourier 系数。证明：

$$ \lim_{n\to+\infty}n^k a_n=\lim_{n\to+\infty}n^k b_n=0. $$

**习题 B-1** @355

给定 $m\geqslant1$。

(1) 证明：当 $n\to+\infty$ 时，$m$ 阶三角多项式列

$$ T_n(x)=a_{n0}+\sum_{k=1}^{m}\left(a_{nk}\cos kx+b_{nk}\sin kx\right) $$

关于 $x\in[0,2\pi]$ 一致收敛当且仅当对每个 $k$（$0\leqslant k\leqslant m$），$\{a_{nk}\}$ 和 $\{b_{nk}\}$ 均收敛。

(2) 设 $\mathcal{T}_m$ 表示以 $2\pi$ 为周期的 $m$ 阶三角多项式全体。证明：$\forall f\in C_\#(\mathbb{R})$，存在 $S\in\mathcal{T}_m$，使得

$$ \max_{x\in[0,2\pi]}|f(x)-S(x)|=\inf_{T(x)\in\mathcal{T}_m}\max_{x\in[0,2\pi]}|f(x)-T(x)|. $$

**习题 B-2** @355

试寻找比习题 A 第 7 题更一般的条件，使得 $f$ 的 Fourier 系数 $a_n,b_n$ 满足

$$ \lim_{n\to+\infty}n^k a_n=\lim_{n\to+\infty}n^k b_n=0. $$

### 12.2 Fourier 级数的收敛性（p356–373）

**定义 (Fourier 级数的部分和)** @356

对 $f\in L^1_\#(\mathbb{R})$，设其 Fourier 级数为

$$ f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx), \tag{12.2.1} $$

其部分和记为

$$ S_n(f;x)=a_0+\sum_{k=1}^{n}(a_k\cos kx+b_k\sin kx). \tag{12.2.2} $$

原书此式常数项印作 $a_0$，按 (12.2.1) 及积分表示的首项应为 $a_0/2$。

**定义 (Dirichlet 积分与 Dirichlet 核)** @356

利用 $\dfrac{1}{2}+\sum_{k=1}^{n}\cos kx=\dfrac{\sin\left(n+\frac{1}{2}\right)x}{2\sin\frac{x}{2}}\ (x\neq2k\pi)$，部分和化为

$$ S_n(f;x)=\frac{1}{\pi}\int_{-\pi}^{\pi}f(\theta+x)\frac{\sin\left(n+\frac{1}{2}\right)\theta}{2\sin\frac{\theta}{2}}\,\mathrm{d}\theta. \tag{12.2.3} $$

利用被积函数的周期性与对称性，又可写成

$$ S_n(f;x)=\frac{1}{\pi}\int_0^{\pi}\bigl(f(x+\theta)+f(x-\theta)\bigr)\frac{\sin\left(n+\frac{1}{2}\right)\theta}{2\sin\frac{\theta}{2}}\,\mathrm{d}\theta,\qquad \forall n\geqslant0,\ x\in\mathbb{R}. \tag{12.2.4} $$

(12.2.3) 式中的积分称为 Dirichlet 积分，函数 $\dfrac{\sin\left(n+\frac{1}{2}\right)\theta}{2\pi\sin\frac{\theta}{2}}$ 称为 Dirichlet 核；由 (12.2.2) 积分或 (12.2.4) 中令 $f=1$ 得

$$ \frac{1}{\pi}\int_0^{\pi}\frac{\sin\left(n+\frac{1}{2}\right)\theta}{\sin\frac{\theta}{2}}\,\mathrm{d}\theta=1,\qquad \forall n\geqslant0. \tag{12.2.5} $$

**注 (部分和与常数之差)** @357

对 $A\in\mathbb{R}$，有

$$ S_n(f;x)-A=\frac{1}{\pi}\int_0^{\pi}\bigl(f(x+\theta)+f(x-\theta)-2A\bigr)\frac{\sin\left(n+\frac{1}{2}\right)\theta}{2\sin\frac{\theta}{2}}\,\mathrm{d}\theta. \tag{12.2.6} $$

#### 局部性原理 @357

**定理 12.2.1 (局部性原理)** @357

设 $f\in L^1_\#(\mathbb{R})$，则任取 $\delta\in(0,\pi)$，$f$ 的 Fourier 级数在点 $x$ 处是否收敛及级数的和均只与 $f$ 在 $(x-\delta,x+\delta)$ 内的值有关。

#### 收敛性定理 @357

**定理 12.2.2 (Dini–Lipchitz 判别法)** @357

设 $f\in L^1_\#(\mathbb{R})$，$x_0\in\mathbb{R}$。若 $f(x_0^+)$ 与 $f(x_0^-)$ 均存在，且存在 $\alpha\in(0,1)$、$M>0$、$\delta\in(0,\pi)$ 使 $f$ 在 $x_0$ 附近满足 Hölder 条件

$$ \begin{cases}\left|f(x)-f(x_0^+)\right|\leqslant M|x-x_0|^{\alpha}, & \forall x\in(x_0,x_0+\delta),\\[2pt] \left|f(y)-f(x_0^-)\right|\leqslant M|y-x_0|^{\alpha}, & \forall y\in(x_0-\delta,x_0),\end{cases} \tag{12.2.8} $$

则

$$ \lim_{n\to+\infty}S_n(f;x_0)=\frac{f(x_0^+)+f(x_0^-)}{2}. \tag{12.2.9} $$

**引理 12.2.3 (Dirichlet 引理)** @358

设 $\delta>0$，$f$ 在 $[0,\delta]$ 上单调，则

$$ \lim_{p\to\infty}\int_0^{\delta}\frac{f(x)-f(0^+)}{x}\sin px\,\mathrm{d}x=0. \tag{12.2.10} $$

**定理 12.2.4 (Dirichlet–Jordan 判别法)** @358

设 $f\in L^1_\#(\mathbb{R})$，$x_0\in\mathbb{R}$，且存在 $\delta\in(0,\pi)$ 使 $f$ 在 $[x_0-\delta,x_0+\delta]$ 上是两个单调函数之和，则 (12.2.9) 式成立。

#### Fourier 级数的逐项可积性 @359

**定理 12.2.5 (Fourier 级数的逐项可积性)** @359

设 $f\in L^1_\#(\mathbb{R})$，其 Fourier 级数为 (12.2.1) 式，则 $\sum_{n=1}^{\infty}\dfrac{b_n}{n}$ 收敛，且对任何 $x\in\mathbb{R}$ 有

$$ \int_0^{x}f(t)\,\mathrm{d}t=\frac{a_0x}{2}+\sum_{n=1}^{\infty}\int_0^{x}(a_n\cos nt+b_n\sin nt)\,\mathrm{d}t, \tag{12.2.13} $$

即

$$ \int_0^{x}f(t)\,\mathrm{d}t=\frac{a_0x}{2}+\sum_{n=1}^{\infty}\frac{b_n}{n}+\sum_{n=1}^{\infty}\left(-\frac{b_n\cos nx}{n}+\frac{a_n\sin nx}{n}\right). \tag{12.2.14} $$

#### 非 Fourier 级数而逐点收敛的三角级数 @360

**例 (处处收敛但非 Fourier 级数的三角级数)** @360

定理 12.2.5 表明存在处处收敛但不是 Fourier 级数的三角级数：$\sum_{n=2}^{\infty}\dfrac{\sin nx}{\ln n}$ 在 $\mathbb{R}$ 上处处收敛，而 $\sum_{n=2}^{\infty}\dfrac{1}{n\ln n}$ 发散，故它不是 Fourier 级数；也可直接证明其和 $S$ 在 $[0,2\pi]$ 上不是 Lebesgue 可积的。

#### Fourier 级数的一致收敛性 @361

**引理 12.2.6** @361

设 $g$ 是 $[a,b]\times[c,d]$ 上的连续函数，则

$$ \lim_{p\to\infty}\sup_{x\in[a,b]}\left|\int_c^{d}g(x,t)\sin pt\,\mathrm{d}t\right|=0. \tag{12.2.17} $$

**定理 12.2.7 (Hölder 连续函数的一致收敛性)** @361

设 $f$ 以 $2\pi$ 为周期且 Hölder 连续，则 $f$ 的 Fourier 级数一致收敛到 $f$。

**定理 12.2.8 (两个单调函数之和的一致收敛性)** @362

设 $f\in C_\#(\mathbb{R})$，且 $f$ 为两个单调函数之和，则 $f$ 的 Fourier 级数一致收敛到 $f$。

**注 (Weierstrass 第二逼近定理)** @363

利用定理 12.2.7 和定理 12.2.8 都可以证明 Weierstrass 第二逼近定理。

#### Fourier 级数的奇异性 @363

**注 (连续不足以保证收敛)** @363

$f$ 的连续性不足以保证其 Fourier 级数收敛。据 Fikhtengol'tz《微积分学教程》，关于 Fourier 级数奇异性的例子最早由 Du Bois-Reymond（1876）给出；Lebesgue（1906）给出了一个连续函数的例子，其 Fourier 级数处处收敛但不一致收敛。

#### Fejér 积分 @363

**定义 (Cesàro 平均、Fejér 积分与 Fejér 核)** @363

对 Fourier 级数的部分和作平均，得

$$ \sigma_n(f;x)=\frac{1}{n}\sum_{k=0}^{n-1}S_k(f;x)=\frac{1}{2n\pi}\int_{-\pi}^{\pi}f(x+t)\left(\frac{\sin\frac{nt}{2}}{\sin\frac{t}{2}}\right)^2\mathrm{d}t,\qquad n\geqslant1. \tag{12.2.18} $$

其中的积分称为 Fejér 积分，函数 $\dfrac{1}{2n\pi}\left(\dfrac{\sin\frac{nt}{2}}{\sin\frac{t}{2}}\right)^2$ 称为 Fejér 核；令 $f\equiv1$ 得

$$ \frac{1}{n\pi}\int_0^{\pi}\left(\frac{\sin\frac{nt}{2}}{\sin\frac{t}{2}}\right)^2\mathrm{d}t=1,\qquad \forall n\geqslant1. \tag{12.2.19} $$

**定理 12.2.9 (Fejér 定理)** @363

设 $f\in L^1_\#(\mathbb{R})$，$x_0\in\mathbb{R}$。若 $f(x_0^+)$ 与 $f(x_0^-)$ 存在，则

$$ \lim_{n\to+\infty}\sigma_n(f;x_0)=\frac{f(x_0^+)+f(x_0^-)}{2}. \tag{12.2.20} $$

**定理 12.2.10 (Fejér 积分的一致收敛性)** @364

设 $f\in C_\#(\mathbb{R})$，则 $\sigma_n(f;\cdot)$ 一致收敛到 $f(\cdot)$。

**注 (Fejér 积分优于 Dirichlet 积分之处)** @364

定理 12.2.10 蕴含 Weierstrass 第二逼近定理。由 Stolz 定理，若 $S_n(f;x)$ 收敛到 $A$，则 $\sigma_n(f;x)$ 也收敛到 $A$，故若 $f$ 的 Fourier 级数在某连续点 $x_0$ 收敛，则必收敛到 $f(x_0)$。两种积分均为 $1$ 且都具有局部性，但 Dirichlet 核的绝对值在 $[-\pi,\pi]$ 上的积分无界，Fejér 核非负，其绝对值积分即有界。

#### 平方可积函数 Fourier 级数的性质 @365

**定义 (标准正交系及其 Fourier 系数)** @365

称 $[0,2\pi]$ 上平方可积的函数列 $\{\psi_n\}_{n=0}^{\infty}$ 为标准正交（函数）系，如果

$$ \int_0^{2\pi}\psi_k(x)\psi_j(x)\,\mathrm{d}x=\begin{cases}1, & k=j,\\ 0, & k\neq j,\end{cases}\qquad k,j\geqslant0. \tag{12.2.23} $$

对 $f\in L^2[0,2\pi]$，令 $c_n=\int_0^{2\pi}f(x)\psi_n(x)\,\mathrm{d}x\ (n=0,1,2,\cdots)$，则称 $\sum_{n=0}^{\infty}c_n\psi_n$ 为 $f$ 对应于 $\{\psi_n\}_{n=0}^{\infty}$ 的 Fourier 级数，$\{c_n\}$ 为 $f$ 的 Fourier 系数。

**定理 (最佳均方逼近)** @365

对任何数列 $\{\beta_n\}_{n=0}^{\infty}$ 有

$$ \int_0^{2\pi}\left|f(x)-\sum_{k=0}^{n}\beta_k\psi_k(x)\right|^2\mathrm{d}x=\int_0^{2\pi}\left|f(x)-\sum_{k=0}^{n}c_k\psi_k(x)\right|^2\mathrm{d}x+\sum_{k=0}^{n}\left|c_k-\beta_k\right|^2. \tag{12.2.25} $$

故用 $\psi_0,\psi_1,\cdots,\psi_n$ 的线性组合最小化 $\left\|f-\sum\beta_k\psi_k\right\|_{L^2[0,2\pi]}$ 时，最佳当且仅当 $\beta_k=c_k\ (k=0,1,\cdots,n)$，即 Fourier 级数具有最佳均方逼近性质。

**定理 (Bessel 不等式)** @366

由正交性展开平方得

$$ \int_0^{2\pi}\left|f(x)-\sum_{k=0}^{n}c_k\psi_k(x)\right|^2\mathrm{d}x=\int_0^{2\pi}|f(x)|^2\,\mathrm{d}x-\sum_{k=0}^{n}|c_k|^2, \tag{12.2.26} $$

从而 $\sum_{k=0}^{n}|c_k|^2\leqslant\int_0^{2\pi}|f(x)|^2\mathrm{d}x$，令 $n\to\infty$ 得 Bessel 不等式

$$ \sum_{n=0}^{\infty}|c_n|^2\leqslant\int_0^{2\pi}|f(x)|^2\,\mathrm{d}x. \tag{12.2.29} $$

对三角函数系 $\dfrac{1}{\sqrt{2\pi}},\dfrac{\sin x}{\sqrt{\pi}},\dfrac{\cos x}{\sqrt{\pi}},\dfrac{\sin2x}{\sqrt{\pi}},\dfrac{\cos2x}{\sqrt{\pi}},\cdots$，即

$$ \frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)\leqslant\frac{1}{\pi}\int_0^{2\pi}|f(x)|^2\,\mathrm{d}x. \tag{12.2.31} $$

**定理 12.2.11 (平方可积函数的 Fourier 级数)** @366

设 $f,g\in L^2[0,2\pi]$，其 Fourier 级数依次为

$$ f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx), \tag{12.2.32} $$

$$ g(x)\sim\frac{\alpha_0}{2}+\sum_{n=1}^{\infty}(\alpha_n\cos nx+\beta_n\sin nx), \tag{12.2.33} $$

则

$$ \lim_{n\to+\infty}\int_0^{2\pi}\left|S_n(f;x)-f(x)\right|^2\mathrm{d}x=0, \tag{12.2.34} $$

$$ \frac{1}{\pi}\int_0^{2\pi}f(x)g(x)\,\mathrm{d}x=\frac{a_0\alpha_0}{2}+\sum_{n=1}^{\infty}(a_n\alpha_n+b_n\beta_n); \tag{12.2.35} $$

特别地成立 Parseval 等式

$$ \frac{a_0^2}{2}+\sum_{n=1}^{\infty}(a_n^2+b_n^2)=\frac{1}{\pi}\int_0^{2\pi}|f(x)|^2\,\mathrm{d}x. \tag{12.2.36} $$

#### $p$ 次可积函数 Fourier 级数的性质 @367

**注 ($L^p$ 中 Fejér 平均与部分和的收敛性)** @367

对任何 $p\in[1,+\infty)$，若 $f\in L^p[0,2\pi]$，则 $\sigma_n(f;\cdot)$ 在 $L^p[0,2\pi]$ 意义下收敛到 $f(\cdot)$，即 $\lim\limits_{n\to+\infty}\|\sigma_n(f;\cdot)-f(\cdot)\|_{L^p[0,2\pi]}=0$。但 $p\neq2$ 时 $\lim\limits_{n\to+\infty}\|S_n(f;\cdot)-f(\cdot)\|_{L^p[0,2\pi]}=0$ 是否对一切 $f\in L^p[0,2\pi]$ 成立是相当困难的问题：$p=1$ 时不成立，$p=+\infty$ 时也不成立（否则蕴含一致收敛），而 $p\in(1,+\infty)$ 时成立。

**定理 12.2.12 (推广的逐项积分定理)** @368

设 $p,q>1$ 为对偶数，$f\in L^p_\#(\mathbb{R})$ 的 Fourier 级数为 (12.2.32)，又设 $g\in L^q_{\mathrm{loc}}(\mathbb{R})$，则对任何 $x\in\mathbb{R}$ 成立

$$ \int_0^{x}f(t)g(t)\,\mathrm{d}t=\frac{a_0}{2}\int_0^{x}g(t)\,\mathrm{d}t+\sum_{n=1}^{\infty}\int_0^{x}(a_n\cos nt+b_n\sin nt)g(t)\,\mathrm{d}t. \tag{12.2.42} $$

特别地，若 $g\in L^q_\#(\mathbb{R})$ 且其 Fourier 级数为 (12.2.33)，则 (12.2.35) 式成立。

**定理 12.2.13** @369

设 $f\in L^1_\#(\mathbb{R})$ 的 Fourier 级数为 (12.2.32)，又设 $g$ 在 $[a,b]$ 上单调，或存在 $\alpha\in(0,1)$ 使 $g\in C^{\alpha}[a,b]$，则

$$ \int_a^{b}f(x)g(x)\,\mathrm{d}x=\frac{a_0}{2}\int_a^{b}g(x)\,\mathrm{d}x+\sum_{n=1}^{\infty}\int_a^{b}(a_n\cos nx+b_n\sin nx)g(x)\,\mathrm{d}x. \tag{12.2.43} $$

**例 12.2.1** @370

利用例 12.1.1 及定理 12.2.4 或定理 12.2.2，得

$$ \sum_{n=1}^{\infty}\frac{\sin nx}{n}=\frac{\pi-x}{2},\qquad x\in(0,2\pi). \tag{12.2.44} $$

**例 12.2.2** @370

利用 Fourier 级数计算 $\sum_{n=1}^{\infty}\dfrac{1}{n^2}$、$\sum_{n=1}^{\infty}\dfrac{1}{n^4}$。对 (12.2.44) 在 $[0,x]$ 上逐项积分得 $\dfrac{2\pi x-x^2}{4}=\sum_{n=1}^{\infty}\dfrac{1-\cos nx}{n^2}$；再积分或对 (12.2.44) 用 Parseval 等式得 $\sum\dfrac{1}{n^2}=\dfrac{\pi^2}{6}$，并有

$$ \sum_{n=1}^{\infty}\frac{\cos nx}{n^2}=\frac{\pi^2}{6}-\frac{x(2\pi-x)}{4},\qquad x\in[0,2\pi]. \tag{12.2.45} $$

将其积分两次得 $\sum_{n=1}^{\infty}\dfrac{1-\cos nx}{n^4}=\dfrac{x^2(2\pi-x)^2}{48}$，再积分或用 Parseval 等式得 $\sum_{n=1}^{\infty}\dfrac{1}{n^4}=\dfrac{\pi^4}{90}$。

**例 12.2.3** @371

设 $\alpha\neq0$，由例 12.1.3 及 Fourier 级数的收敛性，

$$ \sum_{n=1}^{\infty}\frac{1}{n^2+\alpha^2}=-\frac{1}{2\alpha^2}+\frac{\pi}{2\alpha}\tanh(\alpha\pi). $$

**例 12.2.4** @371

设 $\alpha$ 非整，由例 12.1.4 及 Fourier 级数的收敛性，

$$ \sum_{n=1}^{\infty}\frac{1}{n^2-\alpha^2}=\frac{1}{2\alpha^2}-\frac{\pi\cot(\alpha\pi)}{2\alpha}. $$

例 10.4.5 中曾得到上式对 $\alpha\in(0,1)$ 成立。

**例 12.2.5 (热传导方程)** @371

设 $f\in C(\mathbb{R})$ 以 $1$ 为周期，求解关于 $x$ 的周期解：

$$ \begin{cases}u_t(t,x)=u_{xx}(t,x), & t\geqslant0,\ x\in\mathbb{R},\\ u(0,x)=f(x), & x\in\mathbb{R}.\end{cases} \tag{12.2.47} $$

用分离变量法，$\varphi''=C\varphi$ 有周期为 $1$ 的非平凡解的充要条件是 $C=-4n^2\pi^2$，得形式解

$$ u(t,x)=a_0+\sum_{n=1}^{\infty}\mathrm{e}^{-4n^2\pi^2t}(a_n\cos2n\pi x+b_n\sin2n\pi x), \tag{12.2.48} $$

其中系数由初值条件

$$ f(x)=u(0,x)=a_0+\sum_{n=1}^{\infty}(a_n\cos2n\pi x+b_n\sin2n\pi x) \tag{12.2.49} $$

确定；在何种条件下 (12.2.48)—(12.2.49) 给出唯一解，本书不展开讨论。

#### 习题（p356–373）

**习题 A-1** @372

设 $f\in C^1_\#[0,2\pi]$，证明：

$$ \int_0^{2\pi}\left|f(x)-\frac{1}{2\pi}\int_0^{2\pi}f(t)\,\mathrm dt\right|^2\mathrm dx\leqslant C\int_0^{2\pi}|f'(x)|^2\,\mathrm dx, $$

且其最佳常数为 $C=1$。（原书左端积分未印 $\mathrm dx$，疑脱漏）

**习题 A-2** @372

按以下步骤对 $C^1$ 平面上的简单闭曲线 $C$，证明等周不等式 $4\pi S\leqslant L^2$，其中 $L,S$ 分别为 $C$ 的周长与所围区域的面积。依次证明：

(1) 设 $s$ 为弧长参数，令 $t=\dfrac{2\pi s}{L}$，$C$ 的参数方程为

$$ \begin{cases} x=x(t),\\ y=y(t) \end{cases}\quad (t\in[0,2\pi]), $$

则

$$ L^2=2\pi\int_0^{2\pi}\left(|x'(t)|^2+|y'(t)|^2\right)\mathrm dt. $$

(2)

$$ S=\frac{1}{2}\int_0^{2\pi}\left(x(t)y'(t)-x'(t)y(t)\right)\mathrm dt. $$

(3) $4\pi S\leqslant L^2$。

**习题 A-3** @372

设 $f$ 在 $[0,+\infty)$ 上单调且 $\lim\limits_{x\to+\infty}f(x)=0$。证明：

$$ \lim_{n\to+\infty}\int_0^{+\infty}f(x)\sin nx\,\mathrm dx=0. $$

**习题 A-4** @372

设 $n\geqslant1$，证明：

$$ \int_0^{\frac{\pi}{2}}x\left(\frac{\sin nx}{\sin x}\right)^4\mathrm dx<\frac{n^2\pi^2}{4}. $$

**习题 A-5** @372

设 $f\in C(\mathbb{R})$ 以 $1$ 为周期，$f(x)+f\left(x+\dfrac{1}{2}\right)=f(2x)$。若存在 $g\in L^1[0,1]$ 使得

$$ f(x)=f(0)+\int_0^x g(t)\,\mathrm dt, $$

证明：$f\equiv0$。

**习题 A-6** @372

设 $1\leqslant p<+\infty$，$f\in L^p[0,2\pi]$，证明：

$$ \lim_{n\to+\infty}\|\sigma_n(f;\cdot)-f(\cdot)\|_{L^p[0,2\pi]}=0. $$

**习题 B-1** @372

设 $f\in L^1_\#(\mathbb{R})$，$g_n\in L^\infty_\#(\mathbb{R})$（$n\geqslant1$），满足

$$ \int_{-\pi}^{\pi}g_n(x)\,\mathrm dx=1,\quad \int_{-\pi}^{\pi}|g_n(x)|\,\mathrm dx\leqslant M,\quad \forall n\geqslant1, $$

其中 $M$ 为常数。又对任何 $\delta>0$，成立

$$ \lim_{n\to+\infty}\int_\delta^{\pi}\left(|g_n(x)|+|g_n(-x)|\right)\mathrm dx=0,\quad \sup_{\delta\leqslant|x|\leqslant\pi,\ n\geqslant1}|g_n(x)|<+\infty. $$

证明：

(1) 若 $f$ 在点 $x_0$ 连续，则

$$ \lim_{n\to+\infty}\int_{-\pi}^{\pi}f(y)g_n(x_0-y)\,\mathrm dy=f(x_0). $$

(2) 若 $f$ 在 $\mathbb{R}$ 上连续，则

$$ \lim_{n\to+\infty}\sup_{x\in\mathbb{R}}\left|\int_{-\pi}^{\pi}f(y)g_n(x-y)\,\mathrm dy-f(x)\right|=0. $$

**习题 B-2** @373

推广上一题的结果。

**习题 B-3** @373

计算

$$ \int_0^{\frac{\pi}{2}}x\ln(\sin x)\ln(\cos x)\,\mathrm dx. $$

**习题 B-4** @373

试考察函数 $f(x)=\sum\limits_{n=2}^{\infty}\dfrac{\cos nx}{\ln n}$ 在 $[-\pi,\pi]$ 上的可积性。

**习题 B-5** @373

设 $\alpha\in(0,1)$，考察函数 $f(x)=\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^\alpha}$ 和 $g(x)=\sum\limits_{n=1}^{\infty}\dfrac{\cos nx}{n^\alpha}$ 当 $x\to0^+$ 时的阶。

**习题 B-6** @373

设 $f\in C_\#[0,2\pi]$ 的 Fourier 级数为 $\sum\limits_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)$。问：$\sum\limits_{n=1}^{\infty}(b_n\cos nx-a_n\sin nx)$ 是不是某个 $g\in C_\#[0,2\pi]$ 的 Fourier 级数？

**习题 B-7** @373

设 $\{b_n\}$ 为单调下降的正数列，证明：$\sum\limits_{n=1}^{\infty}b_n\sin nx$ 在 $[-\pi,\pi]$ 上一致收敛的充要条件是 $nb_n\to0$。

**习题 B-8** @373

试讨论如何定义方程 (12.2.47) 的解，以及在何种条件下，方程 (12.2.47) 有唯一解，而 (12.2.48)—(12.2.49) 式给出了方程的解。

**习题 B-9** @373

对于 $p\in[1,+\infty)$，证明 (12.2.38) 式与 (12.2.40) 式的等价性。

**习题 B-10** @373

证明 (12.2.39) 式与 (12.2.41) 式等价。

### 12.3 Fourier 变换（p374–386）

**注 (从 Fourier 级数到 Fourier 变换)** @374

取 $T>0$，把 $f|_{[-T,T]}$ 以 $2T$ 为周期延拓，其 Fourier 级数的复形式为

$$ \sum_{n=-\infty}^{+\infty}\left(\frac{1}{2T}\int_{-T}^{T}f(y)\mathrm{e}^{-\frac{\mathrm{i}n\pi y}{T}}\,\mathrm{d}y\right)\mathrm{e}^{\frac{\mathrm{i}n\pi x}{T}}, \tag{12.3.1} $$

它在 $(-T,T)$ 上收敛到 $f(x)$。当 $f\in C_c^2(\mathbb{R})$ 时 $x\mapsto(1+x^2)\widehat f(x)$ 有界，令 $T\to+\infty$，由控制收敛定理得

$$ f(x)=\int_{\mathbb{R}}\widehat f(y)\mathrm{e}^{2\pi\mathrm{i}xy}\,\mathrm{d}y,\qquad \forall\,x\in\mathbb{R}. \tag{12.3.4} $$

**定义 (Fourier 变换)** @374

对 $f\in L^1(\mathbb{R})=L^1(\mathbb{R};\mathbb{C})$，称

$$ \widehat f(x)=\mathscr{F}(f)(x)=\int_{\mathbb{R}}f(y)\mathrm{e}^{-2\pi\mathrm{i}xy}\,\mathrm{d}y,\qquad x\in\mathbb{R} \tag{12.3.3} $$

为 $f$ 的 Fourier 变换。高维时对 $f\in L^1(\mathbb{R}^n)=L^1(\mathbb{R}^n;\mathbb{C})$ 定义为

$$ \widehat f(x)=\mathscr{F}(f)(x)=\int_{\mathbb{R}^n}f(y)\mathrm{e}^{-2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y,\qquad x\in\mathbb{R}^n. \tag{12.3.5} $$

不同文献的定义形式略有不同，但都是 $\int_{\mathbb{R}^n}\alpha f(y)\mathrm{e}^{-\beta\mathrm{i}x\cdot y}\,\mathrm{d}y$ 的形状，本质相同；(12.3.5) 的形式使变换与逆变换最具对称性。

**定义 (速降函数)** @375

称 $\mathbb{R}^n$ 上无穷次可导的复值函数 $\varphi$ 为速降函数，又称 Schwarz 函数，如果

$$ \sup_{x\in\mathbb{R}}\left|x^{\alpha}\frac{\partial^{|\beta|}\varphi}{\partial x^{\beta}}(x)\right|<+\infty,\qquad \forall\,\alpha,\beta\in\mathbb{N}^n, \tag{12.3.6} $$

这等价于

$$ \lim_{x\to\infty}x^{\alpha}\frac{\partial^{|\beta|}\varphi}{\partial x^{\beta}}(x)=0,\qquad \forall\,\alpha,\beta\in\mathbb{N}^n. \tag{12.3.7} $$

速降函数全体记为 $\mathscr{S}=\mathscr{S}(\mathbb{R}^n)$。原书 (12.3.6) 的 $\sup$ 下标印作 $x\in\mathbb{R}$，与 $\varphi$ 定义在 $\mathbb{R}^n$ 上不一致。

**注 (速降函数的刻画与封闭性)** @375

速降函数即各阶偏导数乘任何多项式后在无穷远处仍趋于零的光滑函数。易见 $C_c^{\infty}(\mathbb{R}^n;\mathbb{C})\subset\mathscr{S}$，$x\mapsto\mathrm{e}^{-|x|^2}$ 是速降函数；速降函数的各阶偏导函数仍为速降函数，速降函数乘多项式仍为速降函数。

**定理 12.3.1 (导数与 Fourier 变换)** @375

设 $f\in\mathscr{S}$（记 $f^{(\alpha)}=\dfrac{\partial^{|\alpha|}f}{\partial x^{\alpha}}$），则 $\widehat f\in\mathscr{S}$，且对任何多重指标 $\alpha$ 成立

$$ \frac{\partial^{|\alpha|}}{\partial x^{\alpha}}\widehat f(x)=(-2\pi\mathrm{i})^{|\alpha|}\int_{\mathbb{R}^n}y^{\alpha}f(y)\mathrm{e}^{-2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y, \tag{12.3.8} $$

$$ \mathscr{F}\left(f^{(\alpha)}\right)(x)=(2\pi\mathrm{i})^{|\alpha|}x^{\alpha}\widehat f(x). \tag{12.3.9} $$

一般地，对多重指标 $\alpha,\beta\in\mathbb{N}^n$ 有

$$ x^{\beta}\frac{\partial^{|\alpha|}}{\partial x^{\alpha}}\widehat f(x)=\frac{(-2\pi\mathrm{i})^{|\alpha|}}{(2\pi\mathrm{i})^{|\beta|}}\int_{\mathbb{R}^n}\frac{\partial^{|\beta|}}{\partial y^{\beta}}\left(y^{\alpha}f(y)\right)\mathrm{e}^{-2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y. \tag{12.3.10} $$

**定理 12.3.2 (平移变换与 Fourier 变换)** @376

设 $f\in\mathscr{S}$，$x_0\in\mathbb{R}^n$，则

$$ \left(f(x_0+\cdot)\right)^{\wedge}(x)=\mathrm{e}^{2\pi\mathrm{i}\langle x_0,x\rangle}\widehat f(x),\qquad \left(\mathrm{e}^{-2\pi\mathrm{i}\langle x_0,\cdot\rangle}f(\cdot)\right)^{\wedge}(x)=\widehat f(x+x_0). $$

原书两式指数中印作 $\langle x_0,\cdot\rangle$，按 $\langle x_0,x\rangle$ 记。

**定义 (Fourier 逆变换)** @376

$$ \check f(x)=\mathscr{F}^{-1}(f)(x)=\int_{\mathbb{R}^n}f(y)\mathrm{e}^{2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y,\qquad x\in\mathbb{R}^n, \tag{12.3.14} $$

称为 $f$ 的 Fourier 逆变换。

**定理 12.3.3 (Fourier 反演)** @376

设 $f\in\mathscr{S}$，则

$$ f(x)=\int_{\mathbb{R}^n}\widehat f(y)\mathrm{e}^{2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y,\qquad \forall\,x\in\mathbb{R}^n. \tag{12.3.15} $$

即速降函数上 $\mathscr{F}^{-1}\mathscr{F}f=f$。

**定理 12.3.4 (卷积与乘积的 Fourier 变换)** @377

设 $f,g\in\mathscr{S}$，则

$$ (f*g)^{\wedge}(x)=\widehat f(x)\widehat g(x),\qquad \forall\,x\in\mathbb{R}^n, \tag{12.3.17} $$

$$ (fg)^{\wedge}(x)=\left(\widehat f*\widehat g\right)(x),\qquad \forall\,x\in\mathbb{R}^n. \tag{12.3.18} $$

证明中用到 $\check f(x)=\widehat f(-x)$ 及 $(f*g)^{\vee}(x)=\check f(x)\check g(x)$。

**定理 12.3.5 (内积形式的 Parseval 等式)** @377

设 $f,g\in\mathscr{S}$，则

$$ \int_{\mathbb{R}^n}f(x)\overline{g(x)}\,\mathrm{d}x=\int_{\mathbb{R}^n}\widehat f(x)\overline{\widehat g(x)}\,\mathrm{d}x. \tag{12.3.20} $$

**定理 12.3.6 (Plancherel 定理)** @378

设 $f\in\mathscr{S}$，则

$$ \int_{\mathbb{R}^n}|f(x)|^2\,\mathrm{d}x=\int_{\mathbb{R}^n}|\widehat f(x)|^2\,\mathrm{d}x. \tag{12.3.21} $$

它是定理 12.3.5 中取 $g=f$ 的特例。

**推论 12.3.7 (Fourier 变换的 $L^{2m}$ 估计)** @378

设整数 $m\geqslant1$，$f\in\mathscr{S}$，则

$$ \|\widehat f\|_{2m}\leqslant\|f\|_{\frac{2m}{2m-1}}. \tag{12.3.22} $$

证明由卷积的 Young 不等式（定理 8.7.7）作用于 $f$ 的 $m$ 次卷积得到。

**定理 12.3.8 (Hausdorff–Young 不等式)** @378

设 $p\in[1,2]$，$q$ 为其对偶数，则对任何 $f\in\mathscr{S}$ 成立

$$ \|\widehat f\|_q\leqslant\|f\|_p. \tag{12.3.23} $$

它由 Marcinkiewicz 插值定理 8.9.8、$\|\widehat f\|_{\infty}\leqslant\|f\|_1$ 与 Plancherel 定理得到。

**例 12.3.1** @378

计算 $\left(\chi_{[-\frac12,\frac12]}\right)^{\wedge}$。解：直接积分得

$$ \left(\chi_{[-\frac12,\frac12]}\right)^{\wedge}(x)=\int_{-\frac12}^{\frac12}\mathrm{e}^{-2\pi\mathrm{i}xy}\,\mathrm{d}y=\frac{\sin\pi x}{\pi x}. $$

**例 12.3.2 (Gauss 函数的 Fourier 变换)** @379

设 $f(x)=\mathrm{e}^{-\pi|x|^2}$（$x\in\mathbb{R}^n$），计算 $\widehat f$。方法：令 $g(z)=\int_{-\infty}^{+\infty}\mathrm{e}^{-\pi y^2}\mathrm{e}^{-2\pi yz}\,\mathrm{d}y$，由 $g$ 在 $\mathbb{C}$ 内解析及解析函数唯一性得 $g(\mathrm{i}x)=\mathrm{e}^{-\pi x^2}$。结论：$\widehat f(x)=\mathrm{e}^{-\pi|x|^2}$，即 $\widehat f=f$。

**例 12.3.3 (Weierstrass 函数)** @379

设 $0<a<1$，$ba\geqslant1$，则

$$ W(x)=\sum_{n=1}^{\infty}a^n\cos b^nx,\qquad S(x)=\sum_{n=1}^{\infty}a^n\sin b^nx $$

在 $\mathbb{R}$ 上处处连续但无处可微。特别地，$\displaystyle\sum_{n=1}^{\infty}\frac{\cos2^nx}{2^n}$ 与 $\displaystyle\sum_{n=1}^{\infty}\frac{\sin2^nx}{2^n}$ 处处连续但无处可微。方法：取 $\varphi=\check\psi$，其中 $\psi\in C_c^{\infty}$，$\psi(1)=1$，$\operatorname{supp}\psi\subseteq\left[\frac1b,b\right]$；由可导性导出 $\frac{b^k}{4\pi}a^k\mathrm{e}^{-\mathrm{i}b^kx_0}\to0$，与 $ab\geqslant1$ 矛盾。

**注 (速降函数的各阶矩可全为零)** @380

例 12.3.3 中的函数 $\varphi\in\mathscr{S}$ 不恒为零，但满足

$$ \int_{\mathbb{R}}x^n\varphi(x)\,\mathrm{d}x=0,\qquad \forall\,n\geqslant0, $$

这与有界区间上的情形不同。

**例 12.3.4 (处处连续但处处不 Hölder 连续)** @380

$$ g(x)=\sum_{n=1}^{\infty}\frac{\cos2^nx}{n^2} $$

在 $\mathbb{R}$ 上处处连续，但处处不满足任何 $\alpha\in(0,1)$ 阶 Hölder 条件。

**例 12.3.5 (热传导方程的求解)** @380

设 $f\in\mathscr{S}$，求解

$$ \begin{cases}u_t(t,x)=\Delta_xu(t,x), & t\geqslant0,\ x\in\mathbb{R}^n,\\ u(0,x)=f(x), & x\in\mathbb{R}^n.\end{cases} \tag{12.3.26} $$

方法：对空间变量作 Fourier 变换得常微分方程 $\widehat u_t=-4\pi^2|x|^2\widehat u$，解得 $\widehat u(t,x)=\widehat f(x)\mathrm{e}^{-4\pi^2t|x|^2}$，再作逆变换并用例 12.3.2。结论：

$$ u(t,x)=\int_{\mathbb{R}^n}f(x-2\sqrt{\pi t}\,y)\mathrm{e}^{-\pi|y|^2}\,\mathrm{d}y,\qquad t\geqslant0,\ x\in\mathbb{R}^n, \tag{12.3.27} $$

它确实是 (12.3.26) 的唯一解。

**例 12.3.6 (Heisenberg 不确定性原理)** @381

设 $\psi\in\mathscr{S}$ 满足 $\displaystyle\int_{\mathbb{R}^n}|\psi(x)|^2\,\mathrm{d}x=1$，则

$$ \left(\int_{\mathbb{R}^n}|x|^2|\psi(x)|^2\,\mathrm{d}x\right)\left(\int_{\mathbb{R}^n}|\xi|^2|\widehat\psi(\xi)|^2\,\mathrm{d}\xi\right)\geqslant\frac{n^2}{16\pi^2}, \tag{12.3.28} $$

等号成立当且仅当 $\psi(x)=A\mathrm{e}^{-B|x|^2}$，其中 $B>0$，$|A|=\left(\frac{2B}{\pi}\right)^{\frac{n}{4}}$。一般地，对 $x_0,\xi_0\in\mathbb{R}^n$ 有

$$ \left(\int_{\mathbb{R}^n}|x-x_0|^2|\psi(x)|^2\,\mathrm{d}x\right)\left(\int_{\mathbb{R}^n}|\xi-\xi_0|^2|\widehat\psi(\xi)|^2\,\mathrm{d}\xi\right)\geqslant\frac{n^2}{16\pi^2}. \tag{12.3.29} $$

**注 (不确定性原理的概率解释)** @382

量子力学中 $|\psi|^2$ 是粒子位置的概率分布，$|\widehat\psi|^2$ 是其频率（对应动量）的概率分布。$\displaystyle\int_{\mathbb{R}^3}|x-x_0|^2|\psi|^2\,\mathrm{d}x$ 越小表示位置越集中在 $x_0$ 附近；(12.3.29) 表明此时 $\displaystyle\int_{\mathbb{R}^n}|\xi-\xi_0|^2|\widehat\psi|^2\,\mathrm{d}\xi$ 越大，无论 $\xi_0$ 取何值。即位置越确定，动量越不确定，反之亦然。

#### $L^1(\mathbb{R}^n)+L^2(\mathbb{R}^n)$ 上的 Fourier 变换 @382

（以下两个小标题下的内容为原书选讲内容。）

**定义 ($L^2$ 上的 Fourier 变换)** @382

设 $f\in L^2(\mathbb{R}^n)$，取 $\{f_k\}\subset\mathscr{S}$ 使 $\|f_k-f\|_{L^2(\mathbb{R}^n)}\to0$。由 Plancherel 定理，$\{\widehat f_k\}$ 是 $L^2(\mathbb{R}^n)$ 中的 Cauchy 列，从而强收敛于某 $g\in L^2$，把 $g$ 定义为 $f$ 的 Fourier 变换。$g$ 与 $\{f_k\}$ 的选取无关；若 $f\in L^1\cap L^2$，则 $g$ 几乎处处等于 $\widehat f$。

**定义 ($L^1+L^2$ 上的 Fourier 变换)** @382

若 $f\in L^1(\mathbb{R}^n)+L^2(\mathbb{R}^n)$，即存在 $f_1\in L^1$、$f_2\in L^2$ 使 $f=f_1+f_2$，定义 $\widehat f=\widehat f_1+\widehat f_2$；此定义与 $f_1,f_2$ 的选取无关。当 $p\in(1,2)$ 时 $L^p\subset L^1+L^2$，由 Hausdorff–Young 不等式，若 $\{\varphi_k\}\subset\mathscr{S}$ 在 $L^p$ 中强收敛于 $f$，则 $\{\widehat\varphi_k\}$ 在 $L^{p'}$ 中强收敛于某 $g$，且 $g$ 几乎处处等于 $\widehat f$。

**注 (推广后仍无条件成立的性质)** @383

(1) 对 $f\in L^1+L^2$ 与 $x_0\in\mathbb{R}^n$，平移公式与定理 12.3.2 相同；(2) 对 $f\in L^2(\mathbb{R}^n)$，Plancherel 等式成立；(3) 对 $p\in[1,2]$ 与 $f\in L^p(\mathbb{R}^n)$，$\|\widehat f\|_{p'}\leqslant\|f\|_p$；(4) 当 $\|\psi\|_{L^2(\mathbb{R}^n)}=1$ 时，(12.3.28) 成立。原书 (1) 的条件印作 $f\in L^1(\mathbb{R})+L^2(\mathbb{R}^2)$。

**注 (需附加条件的运算性质)** @383

在一定条件下可建立：(5) 记 $g(x)=x^{\alpha}f(x)$，则 $\dfrac{\partial^{|\alpha|}\widehat f}{\partial x^{\alpha}}=(-2\pi\mathrm{i})^{|\alpha|}\widehat g$；(6) 对任何 $\alpha\in\mathbb{N}^n$，$(f^{(\alpha)})^{\wedge}(x)=(2\pi\mathrm{i})^{|\alpha|}x^{\alpha}\widehat f(x)$（a.e. $x\in\mathbb{R}^n$）；(7) $(f*g)^{\wedge}=\widehat f\widehat g$，$(fg)^{\wedge}=\widehat f*\widehat g$，这时同时涉及变换与卷积的推广。

**注 (反演推广的困难)** @383

反演式 $f(x)=\displaystyle\int_{\mathbb{R}^n}\widehat f(y)\mathrm{e}^{2\pi\mathrm{i}x\cdot y}\,\mathrm{d}y$（a.e.）的推广有相当大困难：除要求 $f\in L^1+L^2$ 且 $\widehat f\in L^1$ 外，还需更强的条件。对 $f\in L^2(\mathbb{R}^n)$，若 $\{g_k\}\subset\mathscr{S}$ 在 $L^2$ 中强收敛于 $\widehat f$，则 $\{\check g_k\}$ 在 $L^2$ 中强收敛于 $f$；但对 $p\in[1,2]$，$f\in L^p$ 只保证 $\widehat f\in L^{p'}$，不能保证相应的 $\{\check g_k\}$ 在 $L^p$ 中强收敛于 $f$。

#### Borwein 积分 @383

**定义 (函数集 $X_a$)** @384

对 $a>0$，定义 $\mathbb{R}$ 上的函数集

$$ X_a=\left\{f\ \middle|\ f\ \text{非负，偶},\ \operatorname{supp}f=\left[-\frac{a}{2},\frac{a}{2}\right],\ f\ \text{在}\ \left(-\frac{a}{2},\frac{a}{2}\right)\ \text{内 Lipschitz 连续}\right\}. $$

**注 ($X_a$ 的基本性质)** @384

(1) 若 $a,b>0$，$f\in X_a$，$g\in X_b$，则 $f*g\in X_{a+b}$，且

$$ \int_{\mathbb{R}}(f*g)(x)\,\mathrm{d}x=\int_{\mathbb{R}}f(x)\,\mathrm{d}x\int_{\mathbb{R}}g(x)\,\mathrm{d}x, $$

即 $(f*g)^{\wedge}(0)=\widehat f(0)\widehat g(0)$。

(2) 若 $f\in X_a$，则 $\widehat f$ 是实函数，且 $\displaystyle\int_{\mathbb{R}}\widehat f(x)\,\mathrm{d}x=f(0)$。

**定理 (Borwein 积分恒等式)** @384

设 $a_k>0\ (1\leqslant k\leqslant n)$，$a_0=1$，$h_a=\dfrac{1}{a}\chi_{(-\frac{a}{2},\frac{a}{2})}$，$f_k=h_{a_k}$，$A=\sum_{k=1}^{n}a_k$。则 $f_k\in X_{a_k}$，$\displaystyle\int_{\mathbb{R}}h_a=1$，$\widehat h_a(x)=\dfrac{\sin a\pi x}{a\pi x}$，且 $F=f_1*\cdots*f_n\in X_A$，$\displaystyle\int_{-A/2}^{A/2}F=1$。于是

$$ \frac{2}{\pi}\int_0^{+\infty}\frac{\sin x}{x}\cdot\frac{\sin a_1x}{a_1x}\cdots\frac{\sin a_nx}{a_nx}\,\mathrm{d}x=\int_{-\frac12}^{\frac12}F(t)\,\mathrm{d}t, $$

右端当且仅当 $A\leqslant1$ 时为 $1$；当 $A>1$ 时小于 $1$。

**推论 (Borwein 积分的整数特例)** @384

取 $a_j=\dfrac{1}{100j+1}$，令

$$ n=\max\left\{k\ \middle|\ \sum_{j=1}^{k}\frac{1}{100j+1}\leqslant1\right\}\approx1.53411787\times10^{43}, $$

则对非负整数 $k$，当且仅当 $k\leqslant n$ 时

$$ \int_0^{+\infty}\frac{\sin x}{x}\cdot\frac{\sin\frac{x}{101}}{\frac{x}{101}}\cdots\frac{\sin\frac{x}{100k+1}}{\frac{x}{100k+1}}\,\mathrm{d}x=\frac{\pi}{2}. \tag{12.3.31} $$

**定理 (Borwein 积分的一般形式)** @385

任取 $g_1,\cdots,g_n\in X_1$ 满足 $\displaystyle\int_{-\frac12}^{\frac12}g_k(x)\,\mathrm{d}x=1$，$a_1,\cdots,a_n>0$，则当且仅当 $a_1+\cdots+a_n\leqslant1$ 时成立

$$ \int_0^{\infty}\frac{\sin x}{x}\,\widehat g_1\left(\frac{a_1x}{\pi}\right)\widehat g_2\left(\frac{a_2x}{\pi}\right)\cdots\widehat g_n\left(\frac{a_nx}{\pi}\right)\mathrm{d}x=\frac{\pi}{2}. \tag{12.3.32} $$

**注 (由 $g$ 计算 $\widehat g$ 的对照表)** @385

取上式中 $X_1$ 内的四个 $g$，对应的 $\widehat g$ 如下：

| $g(x)$ | $\widehat g(x)$ || --- | --- || $\frac{\pi\cos\pi x}{2}\chi_{(-\frac12,\frac12)}(x)$ | $\frac{\cos\pi x}{1-4x^2}$ || $\frac{\cos x}{2\sin\frac12}\chi_{(-\frac12,\frac12)}(x)$ | $\frac{1}{2\sin\frac12}\left(\frac{\sin\frac{2\pi x+1}{2}}{2\pi x+1}+\frac{\sin\frac{2\pi x-1}{2}}{2\pi x-1}\right)$ || $\frac{\pi}{2}|\sin\pi x|\chi_{(-\frac12,\frac12)}(x)$ | $\frac{1-2x\sin\pi x}{1-4x^2}$ || $\frac{3(1-4x^2)}{2}\chi_{(-\frac12,\frac12)}(x)$ | $\frac{3\sin\pi x-3\pi x\cos\pi x}{\pi^3x^3}$ |

**定理 (由对照表导出的四个 Borwein 积分)** @385

对正数 $a_1,\cdots,a_n$，当且仅当 $a_1+\cdots+a_n\leqslant1$ 时成立

$$ \int_0^{\infty}\frac{\sin x}{x}\cdot\frac{\pi^2\cos a_1x}{\pi^2-4a_1^2x^2}\cdots\frac{\pi^2\cos a_nx}{\pi^2-4a_n^2x^2}\,\mathrm{d}x=\frac{\pi}{2}, \tag{12.3.33} $$

$$ \frac{1}{2^n\sin^n\frac12}\int_0^{\infty}\frac{\sin x}{x}\prod_{k=1}^{n}\left(\frac{\sin\frac{2a_kx+1}{2}}{2a_kx+1}+\frac{\sin\frac{2a_kx-1}{2}}{2a_kx-1}\right)\mathrm{d}x=\frac{\pi}{2}, \tag{12.3.34} $$

$$ \int_0^{\infty}\frac{\sin x}{x}\cdot\frac{\pi^2-2a_1\pi x\sin a_1x}{\pi^2-4a_1^2x^2}\cdots\frac{\pi^2-2a_n\pi x\sin a_nx}{\pi^2-4a_n^2x^2}\,\mathrm{d}x=\frac{\pi}{2}, \tag{12.3.35} $$

$$ 3^n\int_0^{\infty}\frac{\sin x}{x}\cdot\frac{\sin a_1x-a_1x\cos a_1x}{a_1^3x^3}\cdots\frac{\sin a_nx-a_nx\cos a_nx}{a_n^3x^3}\,\mathrm{d}x=\frac{\pi}{2}. \tag{12.3.36} $$

#### 习题（p374–386）

**习题 A-1** @385

设 $f\in L^1(\mathbb{R}^n)$，$g(x)=f(rx)$，其中 $r>0$ 为给定实数。试用 $f$ 的 Fourier 变换表示 $g$ 的 Fourier 变换。

**习题 A-2** @385

设 $f\in C_c^2(\mathbb{R})$，证明 $\lim\limits_{x\to\infty}|x^2\widehat{f}(x)|=0$。进而对于任何 $g\in L^\infty(\mathbb{R})$，有

$$ \lim_{T\to+\infty}\sum_{n=-\infty}^{\infty}\frac{1}{T}\widehat{f}\left(\frac{n}{T}\right)g\left(\frac{n}{T}\right)=\int_{\mathbb{R}}\widehat{f}(x)g(x)\,\mathrm dx. $$

**习题 A-3** @385

对于

$$ f\in X_a=\left\{f\mid f\ \text{非负，偶，}\operatorname{supp}f=\left[-\frac{a}{2},\frac{a}{2}\right]\text{，}f\ \text{在}\ \left(-\frac{a}{2},\frac{a}{2}\right)\ \text{内 Lipschitz 连续}\right\}, $$

证明：

$$ \int_{\mathbb{R}}\widehat{f}(x)\,\mathrm dx=f(0). $$

**习题 A-4** @385

设 $f(x)=\pi\mathrm{e}^{-2\pi|x|}$（$x\in\mathbb{R}$）。试求 $f$ 的 Fourier 变换。

**习题 A-5** @386

证明：$g(z)=\displaystyle\int_{-\infty}^{+\infty}\mathrm{e}^{-\pi y^2}\mathrm{e}^{-2\pi yz}\,\mathrm dy$ 复可导。

**习题 A-6** @386

试用积分号下求导的方法计算

$$ F(x)=\int_{\mathbb{R}}\mathrm{e}^{-\pi y^2}\mathrm{e}^{-2\pi\mathrm{i}xy}\,\mathrm dy,\quad x\in\mathbb{R}. $$

**习题 B-1** @386

试仿 (12.3.33)—(12.3.36) 式给出一些类似的等式。

**习题 B-2** @386

设 $f\in C^1(\mathbb{R})$，且

$$ \int_{\mathbb{R}}\left(f^2(x)+(f'(x))^2\right)\mathrm dx=1. $$

证明：$\lim\limits_{x\to\infty}f(x)=0$，且 $\|f\|_\infty<\dfrac{\sqrt{2}}{2}$。

**习题 B-3** @386

设 $\alpha\in\mathbb{R}$，计算含参变量积分

$$ \int_0^{+\infty}\frac{\cos(\alpha\pi x)}{1+x^2}\,\mathrm dx,\quad \int_0^{+\infty}\frac{x\sin(\alpha\pi x)}{1+x^2}\,\mathrm dx. $$

**习题 B-4** @386

证明：(12.3.27) 式给出了方程 (12.3.26) 的唯一解。

**习题 B-5** @386

设 $p\in(1,2)$，速降函数列 $\{\varphi_k\}$ 在 $L^p(\mathbb{R}^n)$ 中强收敛于 $f$。证明：$\{\widehat{\varphi}_k\}$ 在 $L^{p'}(\mathbb{R}^n)$ 中强收敛于 $\widehat{f}$，其中 $p'$ 是 $p$ 的对偶数。

**习题 B-6** @386

设 $f\in L^1(\mathbb{R}^n)\cap L^2(\mathbb{R}^n)$。证明：可取到速降函数列 $\{f_k\}$ 同时在 $L^1(\mathbb{R}^n)$ 和 $L^2(\mathbb{R}^n)$ 中强收敛于 $f$。

**习题 B-7** @386

证明 Plancherel 定理在 $L^2(\mathbb{R}^n)$ 中成立。

**习题 B-8** @386

设 $p\in[1,2]$，证明 Hausdorff–Young 不等式对于 $f\in L^p(\mathbb{R}^n)$ 成立。

**习题 B-9** @386

试推广定理 12.3.4 和定理 12.3.5。

### 12.4 Fourier 级数的唯一性（p387–393）

**注 (唯一性问题)** @387

设 $f\in L^1[0,2\pi]$ 等于一个三角级数

$$ f(x)=\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx),\qquad x\in[0,2\pi], \tag{12.4.1} $$

问其系数是否必为 $f$ 的 Fourier 系数

$$ a_n=\frac{1}{\pi}\int_0^{2\pi}f(x)\cos nx\,\mathrm{d}x,\quad n=0,1,2,\cdots, \tag{12.4.2} $$

$$ b_n=\frac{1}{\pi}\int_0^{2\pi}f(x)\sin nx\,\mathrm{d}x,\quad n=1,2,\cdots. \tag{12.4.3} $$

即三角级数展开是否唯一；若级数乘 $\sin nx$、$\cos nx$ 后可逐项积分则显然，但逐项可积性并不平凡，故远比幂级数展开的唯一性复杂（本节为选讲内容）。

**注 (化为零级数的系数问题)** @387

唯一性问题可归结为：若

$$ \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)=0,\qquad \forall\,x\in[0,2\pi], \tag{12.4.4} $$

是否成立

$$ a_n=b_n=0,\qquad \forall\,n=1,2,\cdots? \tag{12.4.5} $$

**定理 12.4.1 (Cantor–Lebesgue 定理)** @387

设 $E\subset[0,2\pi]$ 是闭的可列集。若

$$ \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)=0,\qquad \forall\,x\in[0,2\pi]\setminus E, \tag{12.4.6} $$

则 (12.4.5) 式成立。

**注 (Cantor 与集合论)** @387

Cantor 正是在研究三角级数表示的唯一性（即上述问题）时，发现处理无穷集的重要性，进而建立了集合论。

**注 (与 Du Bois-Reymond 结果的关系)** @388

在 $[0,2\pi]\setminus E$ 上为零的函数是 $[0,2\pi]$ 上的 Riemann 可积函数，故定理 12.4.1 是下述定理 12.4.2 的特例；Du Bois-Reymond 的原始结果只要求 $f$ Riemann 可积。

**定理 12.4.2 (Du Bois-Reymond–de la Vallée-Poussin 定理)** @388

设 $f\in L^1_\#(\mathbb{R})$，$E$ 为可列闭集，$f$ 在 $\mathbb{R}\setminus E$ 中局部有界。若 (12.4.1) 对任何 $x\notin E$ 成立，则 (12.4.1) 右端必为 $f$ 的 Fourier 级数，即 (12.4.2)、(12.4.3) 成立。

**引理 12.4.3 (Cantor 引理)** @388

设 $\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)$ 在区间 $[a,b]$ 上收敛，则

$$ \lim_{n\to+\infty}a_n=\lim_{n\to+\infty}b_n=0. $$

**注 (Cantor 引理的推广)** @388

由 Cantor 引理的证明可见，其中的区间 $[a,b]$ 可以换成正测度集。

**引理 12.4.4 (Riemann 第二定理)** @388

设 $\lim_{n\to+\infty}c_n=0$，则

$$ \lim_{h\to0}\sum_{n=1}^{\infty}\frac{c_n\sin^2 nh}{n^2h}=0. \tag{12.4.10} $$

**引理 12.4.5** @389

设 $\sum_{n=1}^{\infty}c_n=A$，则

$$ \lim_{h\to0}\sum_{n=1}^{\infty}c_n\left(\frac{\sin nh}{nh}\right)^2=A. \tag{12.4.11} $$

**引理 12.4.6 (可列闭集必有孤立点)** @389

$\mathbb{R}^n$ 中的可列闭集必有孤立点。

**定义 (二阶广义导数)** @390

对函数 $g$，若极限 $\lim_{h\to0}\dfrac{\Delta_h^2g(x)}{h^2}$ 存在，则称之为 $g$ 在点 $x$ 的二阶广义导数，记作 $g^{[2]}(x)$，其中当 $h\neq0$ 时

$$ \Delta_h^2g(x)=g(x+h)+g(x-h)-2g(x). $$

（原书该符号扫描不清，按其“二阶”之称记作 $g^{[2]}$）

**引理 12.4.7** @390

设函数 $g\in C[a,b]$，在区间 $[a,b]$ 内的二阶广义导数 $g^{[2]}$ 存在，且 $m\leqslant g^{[2]}\leqslant M$。则对任何 $h\in\left(0,\dfrac{b-a}{2}\right)$，当 $a+h\leqslant x\leqslant b-h$ 时，

$$ m\leqslant\frac{\Delta_h^2g(x)}{h^2}\leqslant M. \tag{12.4.12} $$

**注 (凸函数看法)** @390

引理 12.4.7 亦可由习题 6.3.B 第 15 题得到：$\dfrac{Mx^2}{2}-g(x)$ 与 $g(x)-\dfrac{mx^2}{2}$ 均为凸函数，由此推出 (12.4.12) 式。

**注 (Riemann 第一定理)** @391

定理 12.4.2 的证明中不妨设 $a_0=0$，对 (12.4.1) 形式逐项积分两次得

$$ F(x)=-\sum_{n=1}^{\infty}\frac{a_n\cos nx+b_n\sin nx}{n^2},\qquad x\in\mathbb{R}, \tag{12.4.13} $$

由引理 12.4.3 知 $F\in C(\mathbb{R})$，且

$$ F^{[2]}(x)=f(x),\qquad \forall\,x\in\mathbb{R}\setminus E. \tag{12.4.15} $$

(12.4.15) 式称为 Riemann 第一定理。

#### 习题（p387–393）

**习题 A-1** @393

试利用闭区间套定理证明引理 12.4.3。

**习题 A-2** @393

利用例 12.1.1（参见 (9.4.9) 式）证明引理 12.4.4。

**习题 B-1** @393

推广引理 12.4.5。
