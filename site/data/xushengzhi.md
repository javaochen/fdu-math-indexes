# 实分析与泛函

作者：徐胜芝

源文件：实分析与泛函-徐胜芝.pdf

> 本文件由数学命题索引自动生成，包含正文陈述与已录入习题；习题可能尚未完全录入。

## 第1章 集合与关系

### 1.1 集合及其运算（p1–10）

#### §1.1 集合及其运算

**定义 (常用数集与广义实数区间)** @1

本节约定 $\mathbb N$ 从 $0$ 开始，$\mathbb Z,\mathbb Q,\mathbb R,\mathbb C$ 分别表示整数、有理数、实数和复数集。$\mathbb Z_+$ 与 $\mathbb N_+$ 都表示正整数集；$\mathbb C$ 是复平面，且 $|z|=\sqrt{x^2+y^2}$（$z=x+iy$）为非负实数。实数与 $\pm\infty$ 构成广义实数集 $\overline{\mathbb R}$。

对 $-\infty\le a\le b\le +\infty$，四类区间分别为 $(a,b)=\{x:a<x<b\}$、$[a,b]=\{x:a\le x\le b\}$、$(a,b]=\{x:a<x\le b\}$、$[a,b)=\{x:a\le x<b\}$；当 $a=b$ 时，只有闭区间为单点，其余三类为空集。

**定义 (集合的列举与描述)** @1

有限集合可用列举法写出，元素的次序和重复列出的次数不影响集合，例如 $\{2,1,2,1\}=\{1,2\}$。集合也可用描述法 $\{x:P(x)\}$ 表示。空集记为 $\varnothing$；复平面的单位圆周记为 $\mathbb T=\{z\in\mathbb C:|z|=1\}$。

**定义 (有限集合运算)** @2

并、交、差、对称差分别由属于至少一个、同时属于两者、只属于 $A$、恰属于两者之一的元素组成。

相对于全集 $X$，补集记为 $A^c=X\setminus A$。

**定义 (四元数)** @2

四元数体可写为 $\mathbb H=\{a+bi+cj+dk:a,b,c,d\in\mathbb R\}$，其作为实线性空间的一组基为 $\{1,i,j,k\}$。本书使用的数系有包含关系 $\mathbb N\subset\mathbb Z\subset\mathbb Q\subset\mathbb R\subset\mathbb C\subset\mathbb H$。

**定义 (集合包含与偏序符号)** @2

$A\subset B$ 表示 $A$ 是 $B$ 的真子集；$A\subseteq B$ 表示 $A$ 是 $B$ 的子集，允许 $A=B$。包含关系满足自反性、反对称性和传递性；任意两个集合都有共同上界（其并）和共同下界（其交）。证明包含关系可逐元素验证：$x\in A\Rightarrow x\in B$；证明相等可证明两个方向的包含。

**命题 (命题逻辑与量词)** @2

命题 $P\Rightarrow Q$ 表示 $P$ 成立时 $Q$ 成立；$P\Leftrightarrow Q$ 表示二者同真同假。“当且仅当”意为“充分且必要”，其中“当”表示充分性，“仅当”表示必要性。证明集合相等常写成 $x\in A\Leftrightarrow x\in B$；否定命题时将全称量词 $\forall$ 与存在量词 $\exists$ 互换，例如 $A\not\subseteq B\iff\exists x\in A:x\notin B$。

**定义 (集合族)** @3

以集合为元素的集合称为集类；集类的成员本身是集合，避免与成员内部的元素混淆。集合族 $(A_i)_{i\in I}$ 的并、交分别为$$\bigcup_{i\in I}A_i=\{x:\exists i\in I,\ x\in A_i\},\qquad \bigcap_{i\in I}A_i=\{x:\forall i\in I,\ x\in A_i\}.$$若 $i\ne j$ 时 $A_i\cap A_j=\varnothing$，称集合族两两不交，其并记为 $\bigsqcup_{i\in I}A_i$，以强调无交并。

**例 (多项式环)** @3

整系数、有理系数、实系数和复系数多项式环分别记为 $\mathbb Z[x],\mathbb Q[x],\mathbb R[x],\mathbb C[x]$，且$$\mathbb Z[x]\subset\mathbb Q[x]\subset\mathbb R[x]\subset\mathbb C[x].$$

**命题 (有限集合运算律)** @3

有限集合运算满足零元与交换律：$$A\cup\varnothing=A\setminus\varnothing=A,\quad A\cap\varnothing=\varnothing,$$$$A\cup B=B\cup A,\quad A\cap B=B\cap A,\quad A\triangle B=B\triangle A.$$

**命题 (有限集合运算的结合、分配律)** @3

并与交分别满足结合律，并对彼此满足分配律：$$ (A\cup B)\cup C=A\cup(B\cup C),\qquad (A\cap B)\cap C=A\cap(B\cap C),$$$$A\cap(B\cup C)=(A\cap B)\cup(A\cap C),\quad A\cup(B\cap C)=(A\cup B)\cap(A\cup C).$$

**命题 (差集的单调性)** @3

若 $A_1\subseteq A_2$ 且 $B_2\subseteq B_1$，则 $A_1\setminus B_1\subseteq A_2\setminus B_2$。

**命题 (集合族运算律)** @4

对集合族 $(A_i)_{i\in I}$，若 $I\ne\varnothing$ 且每个 $A_i=A$，则 $\bigcup_{i\in I}A_i=\bigcap_{i\in I}A_i=A$。补集与并、交满足 De Morgan 律；若 $I=\bigcup_{j\in J}I_j$，则并、交可按指标集分组计算。固定集合 $B$ 与并、交满足分配律，差集也满足$$B\setminus\bigcup_{i\in I}A_i=\bigcap_{i\in I}(B\setminus A_i),\qquad B\setminus\bigcap_{i\in I}A_i=\bigcup_{i\in I}(B\setminus A_i).$$若 $A_i\subseteq B_i$，则 $\bigcup_iA_i\subseteq\bigcup_iB_i$ 且 $\bigcap_iA_i\subseteq\bigcap_iB_i$。在逐元素证明并、交的包含关系时，全称量词对应交，存在量词对应并。

**例 1 (递增区间列的并)** @4

每个 $x\ge0$ 都唯一落在某个 $[n,n+1)$（$n\in\mathbb N$）中，因此$$[0,+\infty)=\bigcup_{n\in\mathbb N}[n,n+1).$$

**例 2 (整数端点单位区间)** @4

集合类 $\{(n-1,n]:n\in\mathbb Z\}$ 的成员是端点为整数、长度为 $1$ 的左开右闭区间，且两两不交，并且$$\bigsqcup_{n\in\mathbb Z}(n-1,n]=\mathbb R.$$

**命题 (素数端点开区间覆盖实线)** @4

素数无界，故以素数 $p$ 为指标的区间族满足$$\bigcup_{p\text{ 为素数}}(-p,p)=\mathbb R.$$

**定义 (集合列及其极限集)** @5

集合列 $(A_n)$ 的上极限集与下极限集分别为$$\overline{\lim}_{n\to\infty}A_n=\bigcap_{n\ge1}\bigcup_{m\ge n}A_m,\qquad \underline{\lim}_{n\to\infty}A_n=\bigcup_{n\ge1}\bigcap_{m\ge n}A_m.$$

上极限由属于无穷多个 $A_n$ 的点组成，下极限由从某项起始终属于 $A_n$ 的点组成。若 $A_1\subseteq A_2\subseteq\cdots$，称为递增集合列；若 $A_1\supseteq A_2\supseteq\cdots$，称为递减集合列。

**命题 (集合列极限性质)** @5

两者相等时称集合列有极限。总有$$\bigcap_{n\ge1}A_n\subseteq\underline{\lim}A_n\subseteq\overline{\lim}A_n\subseteq\bigcup_{n\ge1}A_n.$$相对于全集 $S$ 取补集时，上、下极限互换：$\limsup(S\setminus A_n)=S\setminus\liminf A_n$，$\liminf(S\setminus A_n)=S\setminus\limsup A_n$。若 $(A_{k_n})$ 是子列，则$$\liminf A_n\subseteq\liminf A_{k_n},\qquad \limsup A_{k_n}\subseteq\limsup A_n.$$递增集合列的极限为其并，递减集合列的极限为其交；反过来，尾部并列 $\bigcup_{m\ge n}E_m$ 递减至 $\limsup E_n$，尾部交列 $\bigcap_{m\ge n}E_m$ 递增至 $\liminf E_n$。

**命题 (集合列极限的构造性质)** @5

若 $(A_n)$ 是集合列，定义 $B_1=A_1$，$B_n=A_n\setminus(A_1\cup\cdots\cup A_{n-1})$（$n\ge2$），则 $(B_n)$ 两两不交，且对每个 $l\ge1$，$\bigcup_{i<l}A_i=\bigsqcup_{i<l}B_i$。这是满足该有限并关系的唯一两两不交集合列；因而可将集合列的并改写为互不相交的并而保持并集不变。

**例 3 (集合列的上、下极限)** @5

令 $A_{2n-1}=[0,2]$、$A_{2n}=[1,3]$。每个 $[0,3]$ 中的点属于无穷多个 $A_n$，而从某项起始终属于 $A_n$ 的点恰为 $[1,2]$，故$$\overline{\lim}A_n=[0,3],\qquad \underline{\lim}A_n=[1,2].$$

**例 4 (区间列的极限)** @6

区间 $(1,2]$ 是递增区间列 $[1+1/n,2]$ 的极限；区间 $[1,2]$ 是递减区间列 $[1,2+1/n)$ 的极限。

**命题 (笛卡尔积运算律)** @6

笛卡尔积一般不满足交换律，例如 $\{2\}\times\{3,4\}=\{(2,3),(2,4)\}$，而 $\{3,4\}\times\{2\}=\{(3,2),(4,2)\}$。它满足$$ (A\setminus B)\times C=(A\times C)\setminus(B\times C),\qquad A\times(B\setminus C)=(A\times B)\setminus(A\times C).$$

**命题 (笛卡尔积与族并、族交)** @6

笛卡尔积满足$$\left(\bigcup_iA_i\right)\times B=\bigcup_i(A_i\times B),\quad \left(\bigcap_iA_i\right)\times B=\bigcap_i(A_i\times B),$$$$A\times\left(\bigcup_iB_i\right)=\bigcup_i(A\times B_i),\quad A\times\left(\bigcap_iB_i\right)=\bigcap_i(A\times B_i).$$若 $A_1\subseteq A_2$ 且 $B_1\subseteq B_2$，则 $A_1\times B_1\subseteq A_2\times B_2$。当 $k,l$ 为正整数时，$X^k\times X^l=X^{k+l}$ 且 $(X^k)^l=X^{kl}$；$X^n$ 的对角线为 $\operatorname{diag}X^n=\{(x,\ldots,x):x\in X\}$。$\mathbb Z^n$ 中的点称格点，$\mathbb Q^n$ 中的点称有理点。

**定义 (有序组与笛卡儿积)** @6

有序对 $(a,b)$ 的分量有次序，通常 $(a,b)\ne(b,a)$。笛卡儿积$$\prod_{i=1}^nX_i=X_1\times\cdots\times X_n =\{(x_1,\ldots,x_n):x_i\in X_i\ (1\le i\le n)\}.$$无限指标集 $I$ 上的乘积由坐标族 $(x_i)_{i\in I}$ 组成，其中 $x_i\in X_i$。当所有因子均为 $X$ 时记作 $X^I$；$X^n$ 的对角线为 $\operatorname{diag}X^n=\{(x,\ldots,x):x\in X\}$。

**定义 (映射)** @7

映射 $f:X\to Y$ 将每个 $x\in X$ 唯一对应到 $f(x)\in Y$。

**定义 (像与原像)** @7

对 $A\subset X$，像为 $f(A)=\{f(x):x\in A\}$；对 $B\subset Y$，原像为 $f^{-1}(B)=\{x\in X:f(x)\in B\}$。

**定义 (单射、满射与双射)** @7

单射将不同自变量映为不同值；满射的像等于陪域；双射兼为单射和满射，因而有逆映射。

**定义 (关系的截口与映射的图像)** @7

若 $G\subseteq X\times Y$，其在 $a\in X$ 处的截口和在 $b\in Y$ 处的截口分别为$$G_a=\{y\in Y:(a,y)\in G\},\qquad G^b=\{x\in X:(x,b)\in G\}.$$若每个 $x\in X$ 的截口恰有一个元素 $f(x)$，则 $G$ 是映射 $f:X\to Y$ 的图像，记为 $\operatorname{gr}f=\{(x,f(x)):x\in X\}$。映射由定义域、陪域和图像唯一确定。

**命题 (像与原像的运算)** @7

映射 $f:X\to Y$ 对任意指标集 $I$ 及相应集合满足$$f\!\left(\bigcup_{i\in I}A_i\right)=\bigcup_{i\in I}f(A_i),\qquad f^{-1}\!\left(\bigcup_{i\in I}B_i\right)=\bigcup_{i\in I}f^{-1}(B_i),$$$$f^{-1}\!\left(\bigcap_{i\in I}B_i\right)=\bigcap_{i\in I}f^{-1}(B_i),\qquad f^{-1}(B_1\setminus B_2)=f^{-1}(B_1)\setminus f^{-1}(B_2).$$

**命题 (原像的补集与差)** @7

原像保持补集、差集和任意交。

**命题 (像集的交与差)** @7

一般像不保持交集；$f(\bigcap_iA_i)\subseteq\bigcap_i f(A_i)$，等号对所有集合成立当且仅当 $f$ 单射。还有 $f(A_1)\setminus f(A_2)\subseteq f(A_1\setminus A_2)$，等号对所有集合成立当且仅当 $f$ 单射。

**命题 (像与原像的包含关系)** @7

像保持包含关系与任意并，原像保持包含关系、任意并、任意交、差集和补集。对任意 $A\subseteq X$、$B\subseteq Y$，有 $f(A)\subseteq B\iff A\subseteq f^{-1}(B)$，且 $A\subseteq f^{-1}(f(A))$、$f(f^{-1}(B))\subseteq B$；后两式分别在 $f$ 单射、满射时取等号。

**命题 (关系截口的运算)** @7

若 $G,H\subseteq X\times Y$，则截口保持包含关系与并、交、差运算，例如$$\left(\bigcup_iG_i\right)_a=\bigcup_i(G_i)_a,\qquad (G\setminus H)^b=G^b\setminus H^b.$$若 $G\cap H=\varnothing$，则各对应截口也不交。若 $G=E\times F$，则 $G_a=F$（$a\in E$）而 $G_a=\varnothing$（$a\notin E$）；另一类截口相应成立。

**定义 (函数值比较集)** @8

对实值函数 $g,h:X\to\mathbb R$，记 $(g<h)=\{x\in X:g(x)<h(x)\}$、$(g\le h)=\{x\in X:g(x)\le h(x)\}$。若 $E\subseteq X$，则 $E(g<h)=E\cap(g<h)$，$E(g\le h)=E\cap(g\le h)$。

**定理 1** @8

设有非空集合 $X$ 和函数列 $f,f_1,f_2,\ldots:X\to\mathbb C$，以及 $X$ 的子集 $Y$。

1. $(f_n)$ 的收敛域为$$\bigcap_{k\ge1}\bigcup_{m\ge1}\bigcap_{i,j\ge m}\left(|f_i-f_j|<\frac1k\right).$$2. $(f_n)$ 收敛于 $f$ 的点全体为$$\bigcap_{k\ge1}\bigcup_{m\ge1}\bigcap_{n\ge m}\left(|f_n-f|<\frac1k\right).$$3. 在 $Y$ 上，$(f_n)$ 一致收敛当且仅当有递增正整数列 $(m_k)$ 使$Y=\bigcap_{k\ge1}\bigcap_{p,q\ge m_k}Y(|f_p-f_q|<1/k)$。4. 在 $Y$ 上，$(f_n)$ 一致收敛于 $f$ 当且仅当有递增正整数列 $(m_k)$ 使$Y=\bigcap_{k\ge1}\bigcap_{n\ge m_k}Y(|f_n-f|<1/k)$。

**例 5 (映射截口)** @8

固定 $a\in X$，映射 $\eta_a:Y\to X\times Y$ 定义为 $\eta_a(y)=(a,y)$，则 $G_a=\eta_a^{-1}(G)$；固定 $b\in Y$，映射 $\eta^b:X\to X\times Y$ 定义为 $\eta^b(x)=(x,b)$，则 $G^b=(\eta^b)^{-1}(G)$。因此截口的并、交、差运算性质可由原像的相应性质得到。

#### 习题（p9–10）

**习题 1** @9

证明：$A\subseteq B$ 当且仅当 $A\setminus B=\varnothing$，当且仅当 $A\cap B=A$，当且仅当 $A\cup B=B$。

**习题 2** @9

证明：有 $n$ 个元素的集合有 $2^n$ 个子集。

**习题 3** @9

用符号 $\forall$ 与 $\exists$ 表示 $A\subset B$ 和 $C\not\subseteq D$。

**习题 4** @9

试用集合的差运算表示两个集合的交运算。

**习题 5** @9

证明：

(1) $A\cup B=(A\cap B)\sqcup(A\triangle B)$。

(2) $A\triangle B=(A\cup B)\setminus(A\cap B)$。

**习题 6** @9

证明：

(1) $(A\setminus B)\setminus C=A\setminus(B\cup C)$。

(2) $A\setminus B=A\setminus(A\cap B)=A\cap B^c$，其中 $A$ 与 $B$ 是 $X$ 的子集。

**习题 7** @9

证明：

(1) $\left(\bigcup_{i\in I}E_i\right)\triangle\left(\bigcup_{i\in I}F_i\right)\subseteq\bigcup_{i\in I}(E_i\triangle F_i)$。

(2) $\left(\bigcap_{i\in I}E_i\right)\triangle\left(\bigcap_{i\in I}F_i\right)\subseteq\bigcup_{i\in I}(E_i\triangle F_i)$。

(3) $E^c\triangle F^c=E\triangle F$，此处将 $E$ 和 $F$ 视为 $X$ 的子集。

(4) $(E_1\setminus E_2)\triangle(F_1\setminus F_2)\subseteq(E_1\triangle F_1)\cup(E_2\triangle F_2)$。

**习题 8** @9

证明本节中集合运算的对偶律（即 De Morgan 律）。

**习题 9** @9

求开区间列 $A_n=(0,n^{(-1)^n})$（$n=1,2,\ldots$）的下限集与上限集。

**习题 10** @9

求区间列 $\left(A_n=[0,1+(-1)^n\frac1n]\right)_{n=1}^{\infty}$ 的上限集与下限集。

**习题 11** @9

设集合列 $(E_n)$ 递增至 $E$ 而集合列 $(F_n)$ 递增至 $F$，证明集合列 $(E_n\cap F_n)$ 递增至 $E\cap F$。

**习题 12** @9

设递增集合列 $(A_n)_{n=0}^{\infty}$ 的极限为 $A$ 且 $A_0=\varnothing$，递减集合列 $(B_n)$ 的极限是 $B$。求$$\bigcup_{n\ge1}(A_n\setminus A_{n-1})\quad\text{和}\quad\bigcup_{n\ge1}(B_n\setminus B_{n+1})\cup B.$$

**习题 13** @9

设 $A,B,C$ 是三个集合。证明：

(1) $A=(A\cap C)\sqcup(A\setminus C)$。

(2) $A\cup C=B\cup C$ 当且仅当 $A\setminus C=B\setminus C$。

(3) $A\cap C=B\cap C$ 当且仅当 $C\setminus A=C\setminus B$。

(4) $A\triangle C=B\triangle C$ 当且仅当 $A=B$。

(5) $A=B$ 当且仅当 (2) 和 (3) 的条件都成立。

**习题 14** @10

证明：$$\bigcap_{i\in I}(A_i\times B_i)=\left(\bigcap_{i\in I}A_i\right)\times\left(\bigcap_{i\in I}B_i\right).$$

**习题 15** @10

证明：$$A\times B=\bigsqcup_{a\in A}(\{a\}\times B)=\bigsqcup_{b\in B}(A\times\{b\}).$$

**习题 16** @10

请用枚举法表示小写英文字母所成的集合。

**习题 17** @10

设 $f:\mathbb Z_+\to\mathbb Q$ 是双射，求下限集$$\liminf_{n\to\infty}\bigl(\mathbb R\setminus\{f(n)\}\bigr).$$

**习题 18** @10

映射 $f:\mathbb Z_+\to\mathbb Q$ 使每个有理数有无限个原像，求下限集$$\liminf_{n\to\infty}\bigl(\mathbb R\setminus\{f(n)\}\bigr).$$

**习题 19** @10

试证明定理 1。

### 1.2 三类常用关系（p10–17）

**定义 (等价关系)** @10

关系 $R$ 自反、对称且传递时称为等价关系，记 $x\sim y$ 表示 $xRy$。

**定义 (等价类)** @10

与 $x$ 等价的元素全体称为 $x$ 所在的等价类：$$[x]=\{y\in X:y\sim x\}.$$

**定义 (商集与自然投影)** @10

等价关系 $\sim$ 的商集记为 $X/{\sim}$，自然投影为 $\pi(x)=[x]$。

**命题 (等价关系与划分)** @10

等价元所在的等价类彼此不交。等价关系确定的互异等价类全体构成 $X$ 的一个划分；反过来，$X$ 的一个划分也确定一个等价关系。

**定义 (映射复合)** @11

映射 $f:X\to Y$ 与 $g:Y\to Z$ 的复合 $gf:X\to Z$ 定义为 $gf(x)=g(f(x))$。

**定义 (映射的限制与延拓)** @11

若 $A\subseteq X$、$B\subseteq Y$，且 $g:A\to B$ 满足 $g(x)=f(x)$（$x\in A$），则 $g$ 是 $f$ 的限制、$f$ 是 $g$ 的延拓。$B=Y$ 时将限制记为 $f|_A$。

**命题 (划分的细分与共同细分)** @11

若 $\mathcal D,\mathcal D'$ 是 $X$ 的划分，$\mathcal D'$ 细分 $\mathcal D$ 是指每个 $A\in\mathcal D$ 都是若干个 $\mathcal D'$ 成员之并，记 $\mathcal D\preceq\mathcal D'$。细分关系自反、反对称、传递；两划分的共同细分由非空交集 $\{A\cap B:A\in\mathcal D,\ B\in\mathcal D'\}\setminus\{\varnothing\}$ 构成。

**例 1 (三角形上的等价关系)** @11

在平面三角形全体上，“相似”、“面积相等”、“周长相等”各自给出一个等价关系。等价关系将具有同一性质的元素归为一类。

**命题 (映射复合的性质)** @11

复合通常不满足交换律。复合满足结合律 $(gf)h=g(fh)$，恒等映射满足 $f\operatorname{id}_X=\operatorname{id}_Yf=f$。$f$ 单射当且仅当 $fh_1=fh_2$ 蕴含 $h_1=h_2$；$f$ 满射当且仅当 $g_1f=g_2f$ 蕴含 $g_1=g_2$。单射的复合仍单射，满射的复合仍满射。

**命题 (双射与逆映射)** @12

双射 $f:X\to Y$ 可逆，当且仅当存在 $g,h:Y\to X$ 使 $gf=\operatorname{id}_X$ 且 $fh=\operatorname{id}_Y$；此时 $g=h=f^{-1}$。逆映射满足 $(f^{-1})^{-1}=f$，$(gf)^{-1}=f^{-1}g^{-1}$。

**定义 (映射族的黏接与乘积)** @12

若映射族 $f_i:X_i\to Y_i$ 在共同定义域上的取值相同，可黏接成 $f:\bigcup_iX_i\to\bigcup_iY_i$，且 $\operatorname{gr}f=\bigcup_i\operatorname{gr}f_i$。映射族 $f_i:X_i\to Y_i$ 的笛卡儿积把 $(x_i)_{i\in I}$ 映为 $(f_i(x_i))_{i\in I}$；若 $h_i:X\to Y_i$，则约化积映射把 $x$ 映为 $(h_i(x))_{i\in I}$。

**命题 (映射诱导的等价关系与商映射)** @12

映射 $f:X\to Y$ 按 $x_1\sim x_2\iff f(x_1)=f(x_2)$ 在 $X$ 上诱导等价关系，并诱导单射 $\widetilde f:X/{\sim}\to Y$，$\widetilde f([x])=f(x)$。若 $f$ 满射，则 $\widetilde f$ 是双射。更一般地，若 $f$ 保持等价关系，即 $x_1\sim x_2$ 蕴含 $f(x_1)\sim f(x_2)$，则 $[x]\mapsto[f(x)]$ 唯一诱导满足交换关系的商映射。

**定义 (特征函数)** @13

固定非空集合 $X$。对 $X$ 的子集 $A$，定义特征函数 $\chi_A:X\to\{0,1\}$：$x\in A$ 时 $\chi_A(x)=1$，$x\notin A$ 时 $\chi_A(x)=0$。有$$A\subset B\iff\chi_A\leq\chi_B,\qquad A=B\iff\chi_A=\chi_B,$$$$\chi_{A\cup B}=\chi_A+\chi_B-\chi_A\chi_B,\quad \chi_{A\cap B}=\chi_A\chi_B,\quad \chi_{A\setminus B}=\chi_A(1-\chi_B),\quad \chi_{A\triangle B}=|\chi_A-\chi_B|.$$

**命题 (特征函数与集合运算)** @13

此外，$A=B\iff A\triangle B=\varnothing$；若 $A\subseteq B$，则 $\chi_{B\setminus A}=\chi_B-\chi_A$。对集合族有 $\chi_A\le\sum_{i\in I}\chi_{A_i}$ 当且仅当 $A\subseteq\bigcup_{i\in I}A_i$；若 $A=\bigsqcup_iA_i$，则 $\chi_A=\sum_i\chi_{A_i}$。对乘积集 $A=\prod_{i\in I}A_i$，有 $\chi_A((x_i)_{i\in I})=\prod_{i\in I}\chi_{A_i}(x_i)$。

**命题 (特征函数的集合族运算)** @13

对集合族 $(A_i)_{i\in I}$，并集的特征函数是 $\max_i\chi_{A_i}$，交集的特征函数是 $\min_i\chi_{A_i}=\prod_i\chi_{A_i}$；若并为无交并，则 $\chi_{\bigsqcup_i A_i}=\sum_i\chi_{A_i}$。若 $G\subset X\times Y$，则 $\chi_G(x,y)=\chi_{G_x}(y)=\chi_{G^y}(x)$。

**例 3 (特征函数与对称差)** @13

若 $A,B,C\subset X$，则$$|\chi_A-\chi_C|\le |\chi_A-\chi_B|+|\chi_B-\chi_C|,$$从而 $A\triangle C\subset(A\triangle B)\cup(B\triangle C)$。

**定义 (偏序与全序)** @13

集合 $X$ 上具有自反性、反对称性和传递性的关系称为偏序，记为 $x\preceq y$。

若任意 $x,y\in X$ 可比较，即 $x\preceq y$ 或 $y\preceq x$，称偏序具有三歧性；具有三歧性的偏序称为全序。

**定义 (严格偏序与三歧性)** @13

记 $x\prec y$ 表示 $x\preceq y$ 且 $x\ne y$，并记 $x\succ y$ 表示 $y\prec x$。全序中 $x\prec y$、$x=y$、$x\succ y$ 三者恰有一个成立。

任意全序集是定向集；幂集 $2^X$ 按包含关系构成定向集，而当 $X$ 至少有两个元素时它不是全序集。

**定义 (定向集)** @13

偏序集称为定向集，是指任意 $x,y$ 都有 $z$ 使 $x\preceq z$ 且 $y\preceq z$。

**定义 (界与极值元)** @13

偏序集子集 $A$ 的上界 $b$ 满足对每个 $x\in A$ 都有 $x\preceq b$；若 $b\in A$，则 $b$ 是最大元。极大元是 $c\in A$ 且不存在 $x\in A$ 满足 $c\prec x$。

下界、最小元和极小元相应定义。有限全序集有最大元和最小元。

例如，全序集 $\mathbb R$ 中非负实数是 $(-\infty,0]$ 的上界，且 $0$ 是该集的最大元；整数集 $\mathbb Z$ 没有上界也没有下界。

**定义 (偏序集同构)** @13

若存在映射 $f:A\to B$ 同时为双射并保序，称偏序集 $A,B$ 同构。

全序集中的任意有限非空子集有最大元和最小元；偏序集中的极大元不必唯一，也不必是上界。

**例 2 (实数模整数与单位圆)** @13

令 $f(t)=\exp(2\pi\sqrt{-1}\,t):\mathbb R\to\mathbb T$。其诱导等价关系为 $x\sim y\iff x-y\in\mathbb Z$，并诱导双射 $\mathbb R/\mathbb Z\to\mathbb T$，$[t]\mapsto\exp(2\pi\sqrt{-1}\,t)$。

**例 (Heaviside 函数)** @13

实数集的子集 $(0,+\infty)$ 与 $[0,+\infty)$ 的特征函数分别记为 $\theta_1$ 与 $\theta$。它们递增且只在 $0$ 不连续；$\theta$ 在 $0$ 右连续、左跳跃度为 $1$，$\theta_1$ 在 $0$ 左连续、右跳跃度为 $1$。

**定理 (Zorn 引理)** @14

偏序集的每个全序子集都有上界，则该偏序集有极大元。下界版本相应成立。

**例 4 (字典序)** @14

汉字全体按字典顺序排列时，任意两个字可比较，因此字典顺序给出一个全序。

**例 5 (映射按延拓排序)** @14

从 $X$ 的非空子集到 $Y$ 的映射全体，按延拓关系 $\subseteq$ 排序，构成偏序集。若一个链中的映射在共同定义域上取值相同，它们可黏接为该链的上界；若这些映射均为线性映射，黏接所得映射也线性。

**例 6 (Zorn 引理与单射)** @15

设 $X,Y$ 非空。对 $X$ 的非空子集到 $Y$ 的单射全体按延拓关系排序。任一链可黏接成单射，故由 Zorn 引理存在极大单射 $f:A\to Y$。若 $A\ne X$ 且 $f(A)\ne Y$，取 $a\in X\setminus A$、$b\in Y\setminus f(A)$ 并令 $f(a)=b$，即可严格延拓 $f$，与极大性矛盾。因此 $A=X$ 或 $f(A)=Y$，从而 $X$ 到 $Y$ 或 $Y$ 到 $X$ 至少有一个单射。

#### 习题（p15–17）

**习题 1** @15

设 $S$ 是 $X\times X$ 的非空子集。证明 $X$ 上有一个等价关系 $E_0$ 使 $S\subseteq E_0$，且当 $E$ 也是包含 $S$ 的等价关系时，$E_0\subseteq E$（认为 $E_0$ 是 $S$ 生成的等价关系）。

**习题 2** @15

令 $X^{(2)}=\{(x,x):x\in X\}$，证明 $X^{(2)}$ 既是 $X$ 上的等价关系也是 $X$ 上的顺序关系。如果 $R$ 既是 $X$ 上的等价关系也是 $X$ 上的顺序关系，则 $R=X^{(2)}$。

**习题 3** @15

设 $A$ 和 $B$ 是关系，作逆关系 $A^{-1}=\{(y,x):(x,y)\in A\}$ 和复合关系$$AB=\{(x,z):\exists y\ ((x,y)\in A\text{ 且 }(y,z)\in B)\}.$$令 $\operatorname{dom}A=\{x:\exists y\ (x,y)\in A\}$ 和 $\operatorname{ran}A=\{y:\exists x\ (x,y)\in A\}$，这分别称为 $A$ 的定义域和值域（因此 $A\subseteq\operatorname{dom}A\times\operatorname{ran}A$）。证明：

(1) $(AB)C=A(BC)$ 且 $(AB)^{-1}=B^{-1}A^{-1}$。

(2) $A\subseteq X\times Y$ 时，$X^{(2)}A=AY^{(2)}=A$。

(3) $\operatorname{dom}A^{-1}=\operatorname{ran}A$ 且 $\operatorname{ran}A^{-1}=\operatorname{dom}A$。

(4) $AB$ 和 $BA$ 不必相等。

**习题 4** @15

设 $f:X\to Y$ 是映射。当 $E\subseteq X$ 且 $F\subseteq Y$ 时，令 $f_*(E)=f(E)$ 且 $f^*(F)=f^{-1}(F)$。这得映射 $f_*:2^X\to2^Y$ 及 $f^*:2^Y\to2^X$。证明：

(1) $(\operatorname{id}_X)_*=\operatorname{id}_{2^X}$ 且 $(\operatorname{id}_X)^*=\operatorname{id}_{2^X}$。

(2) $(gf)_*=g_*f_*$ 且 $(gf)^*=f^*g^*$，其中 $g:Y\to Z$。

**习题 5** @16

称 $X$ 的子集 $A$ 为映射 $f:X\to X$ 的不变子集是指 $f(A)\subseteq A$。证明：

(1) 空集 $\varnothing$ 和全集 $X$ 是 $f$ 的不变子集。

(2) 一族不变子集 $A_i\ (i\in I)$ 之并与之交都是不变子集。

(3) 如果 $S$ 是 $X$ 的子集，令 $A=\bigcup_{n=0}^{\infty}f^n(S)$，则 $A$ 是 $f$ 的不变子集。

(4) 令 $S$ 与 $A$ 同 (3)。当 $B$ 是 $f$ 的不变子集使 $B\supseteq S$ 时，$B\supseteq A$。

(5) 包含点 $x_0$ 的最小不变子集是 $\{f^n(x_0):n\ge0\}$。

**习题 6** @16

在复平面的单位开圆盘上，作函数 $g(z)=\sum_{n\ge0}z^n$。试求 $g$ 的一个解析延拓 $f:\mathbb C\setminus\{1\}\to\mathbb C$。

**习题 7** @16

求出复合函数 $gf$ 与 $fg$，其中

(1) $f(x)=x^4$ 而 $g(x)=x^5$。

(2) $f(x)=\sin x$ 而 $g(x)=\cos x$。

(3) $f(x)=\exp x$ 而 $g(y)=\ln y$。

**习题 8** @16

当 $x\le0$ 时，令 $f_1(x)=x$；当 $x\ge0$ 时，令 $f_2(x)=\sin x$。这两个函数可黏接吗？如果可以，它们的黏接是连续函数吗？

**习题 9** @16

举例说明极大元可能不止一个，而极大元也不一定是上界，当然它也不必是最大元。

**习题 10** @16

设 $(X,\leqslant)$ 是个偏序集。对于 $x\in X$，令 $S_x=\{y:y\in X,\ y\leqslant x\}$。证明 $x\leqslant z$ 当且仅当 $S_x\subseteq S_z$。

**习题 11** @16

称两个偏序集 $(A,\leqslant)$ 和 $(B,\leqslant)$ 相似是指存在可逆映射 $f:A\to B$ 使 $x_1<x_2$ 当且仅当 $f(x_1)<f(x_2)$。

(1) 设可列全序集 $(A,\leqslant)$ 有最小元也有最大元。如果 $A$ 中任两个互异元素之间有第三个元素，证明 $A$ 与 $B$ 相似，其中 $B$ 是 $[0,1]$ 中的有理数全体。

(2) 设可列全序集 $(A,\leqslant)$ 有最小元但无最大元。如果 $A$ 中任两个互异元素之间有第三个元素，证明 $A$ 与 $B$ 相似，其中 $B$ 是 $[0,1)$ 中的有理数全体。

(3) 设可列全序集 $(A,\leqslant)$ 无最小元也无最大元。如果 $A$ 中任两个互异元素之间有第三个元素，证明 $A$ 与 $B$ 相似，其中 $B$ 是 $(0,1)$ 之间的有理数全体。

(4) 证明 $(0,1)$ 之间的有理数全体 $B$ 与有理数域 $\mathbb Q$ 相似。

**习题 12** @17

证明偏序集 $(A,\preceq)$ 上的逆序 $\preceq'$ 为偏序：$a\preceq' b$ 表示 $a\succeq b$。

**习题 13** @17

对于映射 $f:X\to Y$ 和 $X$ 的子集 $A$，证明以下条件等价：

(1) 存在 $Y$ 的子集 $B$ 使 $A=f^{-1}(B)$。此时 $A=f^{-1}(f(A))$。

(2) 若 $f(x_1)=f(x_2)$ 且 $x_2\in A$，则 $x_1\in A$。

(3) 若 $f(x_1)=f(x_2)$，则 $\chi_A(x_1)=\chi_A(x_2)$。

此时称 $A$ 是 $f$ 的浸润集或饱和集。

**习题 14** @17

证明相对于映射 $f:X\to Y$ 的饱和集满足以下性质：

(1) 两个饱和集 $A_1$ 和 $A_2$ 之差是饱和集，且 $f(A_1\setminus A_2)=f(A_1)\setminus f(A_2)$。

(2) 一族饱和集 $A_i\ (i\in I)$ 之并和交是饱和集，且 $f(\bigcap_{i\in I}A_i)=\bigcap_{i\in I}f(A_i)$。

**习题 15** @17

对于 $X$ 上的等价关系 $\sim$ 和 $X$ 的子集 $A$，证明以下条件等价：

(1) 若 $x_1\sim x_2$ 且 $x_2\in A$，则 $x_1\in A$。

(2) 若 $x_1\sim x_2$，则 $\chi_A(x_1)=\chi_A(x_2)$。

(3) $A$ 是一些等价类的并。此时称 $A$ 是 $\sim$ 的浸润集或饱和集。

**习题 16** @17

设 $[a,b]$ 是闭区间，称 $n+1$ 元组 $(x_0,x_1,\ldots,x_n)$ 为 $[a,b]$ 的一个分点组是指 $a=x_0<x_1<\cdots<x_n=b$。证明 $[a,b]$ 的分点组全体 $\mathcal D$ 按细分关系成为一个定向集，其中 $Q$ 是 $P$ 的细分是指 $P$ 的分量都是 $Q$ 的分量。

**习题 17** @17

设 $(X,\preceq)$ 和 $(Y,\preceq)$ 都是偏序集。证明 $(X\times Y,\preceq)$ 是偏序集，其中 $(x_1,y_1)\preceq(x_2,y_2)$ 表示 $x_1\preceq x_2$ 且 $y_1\preceq y_2$。

(1) 如果 $X$ 和 $Y$ 是定向集，证明 $X\times Y$ 是定向集。

(2) 举例说明：即使 $X$ 和 $Y$ 都是全序集，$X\times Y$ 也不一定是全序集。

**习题 18** @17

设 $(X,\preceq)$ 和 $(Y,\preceq)$ 都是偏序集。证明 $(X\times Y,\preceq)$ 是偏序集，其中 $(x_1,y_1)\preceq(x_2,y_2)$ 表示 $x_1\prec x_2$ 或 $x_1=x_2$ 且 $y_1\preceq y_2$。证明以下结论：

(1) $X$ 和 $Y$ 是定向集时，$X\times Y$ 是定向集。

(2) $X$ 和 $Y$ 是全序集时，$X\times Y$ 也是全序集。此时 $\preceq$ 称为字典顺序。

### 1.3 对等集合与势（p17–23）

**定义 (对等)** @18

集合 $X,Y$ 为空集或存在双射 $f:X\to Y$ 时称为对等，记 $X\sim Y$；对等集合有相同的势，记为 $|X|=|Y|$。对等关系具有自反性、对称性和传递性。笛卡尔积及无交并保持对等；映射全体也满足相应的势等式。

**定义 (可数集与连续统)** @18

与 $F_n=\{1,\ldots,n\}$ 对等的集合称为有限集，其势为 $n$。与自然数集对等的集合称为可列集，势记为 $\aleph_0$；有限集与可列集统称可数集。与实数集对等的集合称为连续统，势记为 $\mathfrak c$。

**命题 (有限集的基本性质)** @18

有限集的子集有限，且有限集不与自身的真子集对等；势不同的有限集不对等。有限集的像、两个有限集的并与笛卡尔积均有限。

**命题 (可数集的基本性质)** @18

可列集的子集与像可数；有限个可列集的笛卡尔积、有限个或可列个可数集的并可数。整数集、有理数集和素数集均可列。

**例 1 (互不相交区间族可列)** @18

若实直线上一族两两不交、长度非零的区间组成集合类 $\mathcal J$，则 $\mathcal J$ 可数。将有理数列为 $r_0,r_1,\ldots$；对每个 $I\in\mathcal J$，取其中首个有理数的指标 $f(I)=\min\{n:r_n\in I\}$，得到单射 $f:\mathcal J\to\mathbb N$。

**例 2 (整系数多项式环可列)** @18

整系数多项式环 $\mathbb Z[x]$ 可列。若 $p_0,p_1,\ldots$ 是按大小排列的素数，则唯一分解给出双射$$\sum_{i=0}^{n}a_ix^i\longmapsto\prod_{i=0}^{n}p_i^{a_i}$$从 $\mathbb Z[x]$ 到正有理数集 $\mathbb Q_+$。

**命题 (非零区间的势)** @19

每个长度非零的实区间都与 $\mathbb R$ 对等，因而具有连续统势。特别地，开、闭及半开区间彼此对等。

**定理 1 (Cantor–Bernstein)** @19

若集合 $X$ 与集合 $Y$ 的一个子集对等，且 $Y$ 也与 $X$ 的一个子集对等，则 $X$ 与 $Y$ 对等。

**定理 2** @19

集合 $A$ 是无限集，当且仅当 $A$ 包含一个可列子集；当且仅当 $A$ 与任一可数集之并对等；当且仅当 $A$ 与自身的一个真子集对等。

**定理 3 (Cantor)** @19

任意集合 $X$ 的势严格小于其幂集 $2^X$ 的势：$$|X|<2^{|X|}.$$

**命题 (势的比较)** @19

记 $|X|\le|Y|$ 表示 $X$ 与 $Y$ 的某个子集对等；这等价于存在单射 $X\to Y$，也等价于存在满射 $Y\to X$。势比较满足自反性、反对称性和传递性。

**定理 (势的三歧性)** @19

任意两个势 $|X|,|Y|$ 恰有一种关系成立：相等、$|X|<|Y|$ 或 $|X|>|Y|$。此三歧性与 Zorn 引理等价。

**命题 (幂集的势)** @19

计数为 $n$ 的集合有 $2^n$ 个子集；一般集合 $X$ 的幂集 $2^X$ 的势记为 $2^{|X|}$。Cantor 定理给出 $|X|<2^{|X|}$。

**例 (无理数与连续统)** @19

无理数集 $\mathbb R\setminus\mathbb Q$ 包含可列集 $\mathbb Q+\sqrt2$，因而它与 $(\mathbb R\setminus\mathbb Q)\cup\mathbb Q$ 对等；所以无理数集也有连续统势。

**命题 (连续统势)** @19

连续统势记为 $\mathfrak c$，可列集的势记为 $\aleph_0$，并有$$0<1<\cdots<\aleph_0<\mathfrak c=2^{\aleph_0}.$$

**定理 4 (König 不等式)** @20

若对每个 $i\in I$ 都有 $|A_i|<|B_i|$，则$$\left|\bigsqcup_{i\in I}A_i\right|<\left|\prod_{i\in I}B_i\right|.$$

**命题 (势的算术律)** @20

对势 $\alpha,\beta,\gamma$，加法与乘法满足交换律和结合律，乘法对加法满足分配律；幂满足 $(\gamma^\beta)^\alpha=\gamma^{\beta\alpha}$。势的加法、乘法和幂对各自变量单调。

零势和单位势分别是加法、乘法的单位元，且 $\beta^0=1$、$0^\gamma=0$（$\gamma>0$）、$1^\alpha=1$、$\alpha^1=\alpha$。

**命题 (无限势的运算公式)** @20

若 $\beta$ 是无限势且 $1\leq\alpha\leq\beta$，则 $\alpha+\beta=\alpha\beta=\beta$。对正整数 $n$，有 $n+\aleph_0=n\aleph_0=\aleph_0^n=\aleph_0$；若 $n\ge2$，则$$n^{\mathfrak c}=\aleph_0^{\mathfrak c}=\mathfrak c^{\mathfrak c}=2^{\mathfrak c},\qquad n^{\aleph_0}=\aleph_0^{\aleph_0}=\mathfrak c.$$

因此 $\mathbb R^n$、$\mathbb C^n$（视为 $\mathbb R^{2n}$）和实数数列全体均有连续统势。

**定义 (势的算术)** @20

记 $\alpha=|A|,\beta=|B|$。笛卡尔积的势记为 $\alpha\beta$；当 $A,B$ 不交时，$|A\cup B|$ 记为 $\alpha+\beta$；从 $A$ 到 $B$ 的映射全体 $B^A$ 的势记为 $\beta^\alpha$。

**例 3 (实直线到复平面的映射)** @20

从 $\mathbb R$ 到 $\mathbb C$ 的映射全体 $\mathbb C^{\mathbb R}$ 的势为$$|\mathbb C^{\mathbb R}|=\mathfrak c^{\mathfrak c}=2^{\mathfrak c}.$$

**例 4 (连续函数的势)** @20

实直线上连续函数全体 $C(\mathbb R)$ 的势为 $\mathfrak c$。将函数限制在 $\mathbb Q$ 上得到单射 $C(\mathbb R)\to\mathbb C^{\mathbb Q}$，而函数族 $\{c+\sin x:c\in\mathbb C\}$ 给出势至少为 $\mathfrak c$ 的子集。

**例 5 (连续统的可数子集全体)** @20

设 $C(X)$ 表示 $X$ 的可数子集全体。当 $X$ 为连续统时，映射 $f\mapsto\{f(n):n\in\mathbb Z_+\}$ 给出满射 $\mathbb R^{\mathbb Z_+}\to C(\mathbb R)\setminus\{\varnothing\}$，故 $|C(\mathbb R)|\le\mathfrak c$。另一方面，$\{x+\mathbb Z_+:0<x<1\}\subset C(\mathbb R)$，故 $|C(\mathbb R)|=\mathfrak c$。

#### 习题（p21–23）

**习题 1 (Cantor)** @21

代数数——整系数多项式的实根有可列个。

**习题 2 (Cantor)** @21

超越数——非代数数的实数有 $\mathfrak c$ 个。

**习题 3** @21

证明：可列集有可列个有限子集。

**习题 4** @21

证明：可列集有 $\mathfrak c$ 个可列子集。

**习题 5 (Cantor-Bernstein 定理的等价形式)** @21

设 $A\subseteq B\subseteq C$ 且 $A$ 与 $C$ 对等，则 $A$、$B$ 和 $C$ 对等。

**习题 6** @21

已知 $A\cup B$ 的势为 $\mathfrak c$，证明：$A$ 或 $B$ 的势是 $\mathfrak c$。

**习题 7** @21

证明单调函数 $f:(a,b)\to\mathbb R$ 的不连续点都是第一类的且有可数个。

**习题 8** @21

求单调函数 $f:\mathbb R\to\mathbb R$ 的全体 $M$ 的势。

**习题 9** @21

求严格递增的函数 $f:\mathbb R\to\mathbb R$ 全体 $S$ 的势。

**习题 10** @21

求以下集合的势：

(1) 平面上以有理点为中心、以有理数为半径的开圆盘全体 $D$。

(2) 以有理数为端点的闭区间全体 $\mathcal I$。

(3) 三角函数系 $\{1,\cos x,\sin x,\cos 2x,\sin 2x,\ldots\}$。

(4) 十进制有限小数全体 $X$。

(5) 平面上顶点是有理点的三角形全体 $\mathcal T$。

(6) 分子与分母是整系数多项式的有理函数全体 $\mathbb Q(x)$。

(7) 系数为代数数的多项式全体。

**习题 11** @22

求以下集合的势：

(1) 复数列全体 $\mathbb C^{\mathbb Z_+}=\{(z_1,\ldots,z_n,\ldots):\forall n\ge1,\ z_n\in\mathbb C\}$。

(2) 复平面的单位圆周 $\mathbb T$。

(3) 定义在 $\mathbb R$ 上以无理数集为连续点集的函数 $f:\mathbb R\to\mathbb C$ 全体 $U$。

(4) 严格递增的正整数列全体 $S$。

(5) 有理数列全体 $\mathbb Q^{\mathbb Z_+}=\{(r_1,\ldots,r_n,\ldots):\forall n\ge1,\ r_n\in\mathbb Q\}$。

(6) 实数系中闭区间全体 $\mathcal J$。

(7) 连续函数 $f:[0,1]\to\mathbb C$ 全体 $C[0,1]$。

(8) 在 $[0,1]$ 上连续函数列全体。

(9) 在 $[0,1]$ 上一致收敛的连续函数列 $(f_n)$ 全体 $S$。

(10) 十进制无限小数全体 $Y$。

(11) 实系数多项式全体。

(12) $[0,1]$ 中十进制无限小数中有数字 $7$ 的 $x$ 全体 $E$。

(13) $[0,1]$ 中十进制无限小数中没有数字 $7$ 的 $x$ 全体 $F$。

(14) 只有可数个不连续点的函数 $f:\mathbb R\to\mathbb C$ 全体 $A$。

**习题 12** @22

求区间 $[0,1]$ 上实值函数全体的势。

**习题 13 (Cantor-Bernstein 定理)** @22

用 Cantor-Bernstein 定理证明以下结论：

(1) 复平面上半径相同的开圆盘 $O(z,r)$ 与闭圆盘 $B(z,r)$ 对等。

(2) 复平面上边长相等的开正方形与闭正方形对等。

(3) 平面 $\mathbb R^2$ 与平面上正方形 $S=\{(x,y):|x|\le1,\ |y|\le1\}$ 对等。

(4) 正方形 $(0,1]\times(0,1]$ 与区间 $(0,1]$ 对等。

**习题 14** @22

已知 $\bigcup_{n\in\mathbb N}A_n$ 的势为 $\mathfrak c$，证明必有一个 $A_n$ 的势为 $\mathfrak c$。

**习题 15** @22

以下陈述是否正确？

(1) 有限集的幂集是有限集而无限集的幂集是无限集。

(2) 可列集的幂集是可列集而连续统的幂集是连续统。

(3) 任何可列集都有一个顺序使每个非空子集都有最小元。

**习题 16** @22

试建立双射 $f:A\to B$，其中 $A$ 和 $B$ 如下：

(1) $A=[0,1]$，$B=[a,b]$，其中 $-\infty\le a<b\le+\infty$。

(2) $A=(0,1)$，$B=\mathbb R$。

(3) $A=[-1,1]$，$B=\overline{\mathbb R}$。

(4) $A=[0,+\infty)$，$B=\mathbb R$。

(5) $A=[0,1]$，$B$ 是复平面上的单位圆周。

(6) $A$ 是复平面上单位开圆盘，$B$ 是单位闭圆盘。

**习题 17** @23

试作 $\mathbb N$ 中 $\mathfrak c$ 个子集，使每两个都有包含关系。

**习题 18** @23

(1) 证明：对任意实数 $x$，存在一列有理数 $(r_n)$ 使 $\lim_{n\to\infty}(r_n+\sqrt2)=x$。

(2) 求连续函数 $f:\mathbb R\setminus\mathbb Q\to\mathbb C$ 全体 $C(\mathbb R\setminus\mathbb Q)$ 的势。

**习题 19** @23

以下陈述是否正确？从你的判断中可得出什么结论？

(1) 如果 $A\sim B$、$C\sim D$ 且 $A\subseteq C$、$B\subseteq D$，则 $C\setminus A\sim D\setminus B$。

(2) 如果 $A\sim B$ 且 $A\cup B\subseteq C$，则 $C\setminus A\sim C\setminus B$。

(3) 如果 $A\sim B$ 且 $C\subseteq A\cap B$，则 $A\setminus C\sim B\setminus C$。

(4) 如果 $A\times B\sim A\times C$，则 $B\sim C$。

(5) 如果 $B^A\sim C^A$，则 $B\sim C$。

(6) 如果 $B^A\sim B^C$，则 $A\sim C$。

**习题 20* (Liouville 定理)** @23

设整数 $n\ge2$，而 $x$ 是一个 $n$ 次代数数——有理数域上某个既约整系数多项式 $f(z)=\sum_{i=0}^{n}a_i z^i$ 的实根，则有 $r>0$ 使 $p$ 为整数而 $q$ 为正整数时，$$\left|\frac pq-x\right|>\frac{r}{q^n}.$$

**习题 21*** @23

当整数列 $(a_i)$ 各项满足 $0\le a_i\le9$ 时，记 $x=\sum_{i=1}^{\infty}\frac{a_i}{10^{i!}}$。用习题 20 说明 $x$ 是有理数或超越数。这样的超越数有 $\mathfrak c$ 个。

**习题 22*** @23

令 $e=\lim_{n\to\infty}\left(1+\frac1n\right)^n$，证明 $e$ 是超越数。

### 1.4 实数与无穷大（p23–29）

**定义 (广义实数的运算)** @23

在广义实数系中规定无穷大参与的代数运算：有限实数 $\gamma$ 满足 $(+\infty)+\gamma=+\infty$、$(-\infty)+\gamma=-\infty$；非零有限实数 $\gamma$ 满足 $(\pm\infty)\gamma=\pm\infty$（符号按乘法规则确定）；$0(\pm\infty)=0$ 且 $\gamma/(\pm\infty)=0$。表达式 $(\pm\infty)+(\mp\infty)$、$(\pm\infty)-(\pm\infty)$ 及 $(\pm\infty)/(\pm\infty)$ 属不定式。

**定义 (上确界与下确界)** @24

偏序集 $X$ 的非空子集 $S$ 若有最小上界，称该界为上确界，记 $\sup S$；若有最大下界，称该界为下确界，记 $\inf S$。

**定义 (广义实数集的运算)** @24

在广义实数中定义 $-A=\{-x:x\in A\}$、$x+A=\{x+y:y\in A\}$ 和 $A+B=\{x+y:x\in A,y\in B\}$，要求各项运算有定义。

**命题 (上、下确界的对偶与单调性)** @24

有 $\sup(-A)=-\inf A$；若 $A\subseteq B$，则 $\sup A\le\sup B$ 且 $\inf B\le\inf A$。

**命题 (上、下确界对并集的运算)** @24

若相关运算有定义，则$$\inf(-A)=-\sup A,$$$$\sup\left(\bigcup_iA_i\right)=\sup_i\sup A_i,\quad \inf\left(\bigcup_iA_i\right)=\inf_i\inf A_i,$$

**命题 (上、下确界的平移与集合和)** @24

$$\sup(x+A)=x+\sup A,\quad\inf(x+A)=x+\inf A,$$$$\sup(A+B)=\sup A+\sup B,\quad\inf(A+B)=\inf A+\inf B.$$

**定理 1** @24

广义实数集 $A$ 在广义实数系中有上确界 $\sup A$ 和下确界 $\inf A$。

**例 1 (非负实数的 n 次方根)** @24

对任意非负实数 $x$ 和正整数 $n$，存在唯一的非负实数 $y$ 使 $y^n=x$。令 $A=\{z\ge0:z^n\le x\}$，取 $y=\sup A$；由幂函数的连续性可得 $y^n=x$。

**例 2 (广义实数的区间)** @25

若广义实数集 $E$ 满足 $u,v\in E$ 且 $u<v$ 时 $[u,v]\subseteq E$，令 $a=\inf E$、$b=\sup E$，则 $E$ 是以 $a,b$ 为端点的区间，并有 $(a,b)\subseteq E\subseteq[a,b]$。

**命题 (函数的逐点偏序)** @25

在广义实数值函数全体 $\overline{\mathbb R}^{X}$ 上按逐点顺序 $f\le g\iff(\forall x\in X)\ f(x)\le g(x)$ 排序，可得偏序集。它是定向集，但若 $X$ 至少有两个点则不是全序集。非空子族的上确界、下确界逐点给出：$$\left(\sup_{f\in E}f\right)(x)=\sup_{f\in E}f(x),\qquad \left(\inf_{f\in E}f\right)(x)=\inf_{f\in E}f(x).$$

**定义 (数列的上、下极限)** @25

广义实数数列 $(x_n)$ 的上极限与下极限定义为$$\overline{\lim}_{n\to\infty}x_n=\inf_{n\ge1}\sup_{k\ge n}x_k,\qquad \underline{\lim}_{n\to\infty}x_n=\sup_{n\ge1}\inf_{k\ge n}x_k.$$总有 $\underline{\lim}x_n\le\overline{\lim}x_n$；二者相等时称为数列的极限。

**命题 (取负与上下极限)** @25

$$\overline{\lim}(-x_n)=-\underline{\lim}x_n,\qquad \underline{\lim}(-x_n)=-\overline{\lim}x_n.$$

**命题 (子列的上下极限)** @25

对任意子列 $(x_{k_n})$，有$$\underline{\lim}x_n\le\underline{\lim}x_{k_n},\qquad \overline{\lim}x_{k_n}\le\overline{\lim}x_n.$$

**命题 (逐项不等式与上下极限)** @25

若从某项起 $x_n\le y_n$，则$$\underline{\lim}x_n\le\underline{\lim}y_n,\qquad \overline{\lim}x_n\le\overline{\lim}y_n.$$

**命题 (乘积的上下极限)** @25

若 $x_n\to L$ 且 $0<L<+\infty$，则$$\overline{\lim}(x_ny_n)=L\,\overline{\lim}y_n,\qquad \underline{\lim}(x_ny_n)=L\,\underline{\lim}y_n.$$

**命题 (和的上下极限不等式)** @25

在有意义时，$$\overline{\lim}(x_n+y_n)\le\overline{\lim}x_n+\overline{\lim}y_n,$$$$\underline{\lim}(x_n+y_n)\ge\underline{\lim}x_n+\underline{\lim}y_n.$$

**命题 (和的极限夹逼)** @25

在有意义时，$$\underline{\lim}x_n+\underline{\lim}y_n\le\underline{\lim}(x_n+y_n) \le\overline{\lim}(x_n+y_n)\le\overline{\lim}x_n+\overline{\lim}y_n.$$

**定理 2 (Cauchy 收敛原理)** @26

实数列 $(x_n)$ 以下三个条件等价：

1. $(x_n)$ 收敛；2. $(x_n)$ 是基本数列；3. $(x_n)$ 有界且其上、下极限相等。

此时数列极限为共同的上下极限。

**定理 3 (单调完备性)** @26

单调广义实数列有极限。递增时极限等于全体项的上确界；递减时极限等于全体项的下确界。

**定理 4 (子列极限刻画)** @26

广义实数列的上极限是其收敛子列极限中的最大者，下极限是其收敛子列极限中的最小者。

**定理 5 (Bolzano–Weierstrass)** @26

广义实数列都有收敛子列。特别地，有界实数列有收敛子列。

实数 $x$ 的正部、负部分别为 $x^+=x\vee0$ 与 $x^-=(-x)\vee0$，于是 $x=x^+-x^-$、$|x|=x^++x^-$。复数满足 $z=\operatorname{Re}z+i\operatorname{Im}z$。

**例 (指数常数的级数表示)** @26

$$\left(1+\frac1n\right)^n=\sum_{i=0}^{n}\frac1{i!}\frac{n!}{(n-i)!n^i},\qquad \frac{n!}{(n-i)!n^i}=\prod_{j=0}^{i-1}\left(1-\frac jn\right)\le1.$$固定 $i$ 时乘积趋于 $1$。故对任意固定 $m$，取 $n\to\infty$ 得 $\sum_{i=0}^m1/i!\le\liminf_n(1+1/n)^n$；另一方面 $\limsup_n(1+1/n)^n\le\sum_{i=0}^{\infty}1/i!$。令 $m\to\infty$，得$$\lim_{n\to\infty}\left(1+\frac1n\right)^n=\sum_{i=0}^{\infty}\frac1{i!}.$$

**定义 (数值项级数)** @27

非负广义实数族 $(u_i)_{i\in I}$ 的和定义为有限子集和的上确界：$$\sum_{i\in I}u_i=\sup\left\{\sum_{i\in F}u_i:F\subset I,\ F\text{ 有限}\right\}.$$

**定义 (有符号广义实数项级数)** @27

对广义实数族 $(v_i)$，在右端有定义时令 $v_i^+=v_i\vee0$、$v_i^-=(-v_i)\vee0$，并定义 $\sum_i v_i=\sum_i v_i^+-\sum_i v_i^-$；若某项为 $+\infty$ 或 $-\infty$，级数和相应为 $+\infty$ 或 $-\infty$。

**定义 (复数项级数)** @27

复数族 $(w_i)$ 定义为 $\sum_iw_i=\sum_i\operatorname{Re}w_i+i\sum_i\operatorname{Im}w_i$，要求右边两项均有定义。

**命题 (非负项级数的运算)** @27

对非负项族 $(u_i)_{i\in I}$，若 $I$ 是互不相交子集族 $I=\bigsqcup_{\lambda\in\Lambda}I_\lambda$，则$$\sum_{i\in I}u_i=\sum_{\lambda\in\Lambda}\sum_{i\in I_\lambda}u_i.$$若 $0\le u_i\le v_i$，则 $\sum_i u_i\le\sum_i v_i$；对 $\alpha\ge0$，有 $\sum_i\alpha u_i=\alpha\sum_i u_i$。

**命题 (绝对收敛级数)** @27

复数族 $(w_i)_{i\in I}$ 的和在实部、虚部级数都有限时定义。若 $\sum_{i\in I}|w_i|<+\infty$，则 $\sum_{i\in I}w_i$ 与求和次序无关，满足线性、分组和重排性质。

绝对收敛时 $\left|\sum_iw_i\right|\le\sum_i|w_i|$；绝对值级数有限当且仅当非零项至多可数。若 $I=\bigsqcup_{\lambda\in\Lambda}I_\lambda$，则可按组求和；双重求和在有定义时可交换次序。子集求和可写为 $\sum_{i\in J}x_i=\sum_{i\in I}x_i\chi_J(i)$。

**例 5 (正项可和数列)** @27

可列集 $J$ 上存在严格正且和有限的数列。例如取 $J=\mathbb Z_+$、$a_n=2^{-n}$，则 $a_n>0$ 且 $\sum_na_n<+\infty$。

**例 6 (单调函数的不连续点至多可数)** @27

单调函数 $f:[0,1]\to\mathbb R$ 的不连续点至多可数。每个不连续点 $x$ 对应一个正长度的左右极限间开区间；不同不连续点对应的开区间互不相交，故可用其中的有理数分别标记，得到到 $\mathbb Q$ 的单射。

**定理 6 (级数形式的单调收敛定理)** @28

设 $J$ 是定向集，$i\in I$ 时 $u_i:J\to\overline{\mathbb R}_+$ 单调递增，则$$\sup_{j\in J}\sum_{i\in I}u_i(j)=\sum_{i\in I}\sup_{j\in J}u_i(j).$$

**定义 (整数部分与小数部分)** @28

对实数 $x$，令 $[x]=\max\{n\in\mathbb Z:n\le x\}$ 为不超过 $x$ 的最大整数，令 $(x)=x-[x]$ 为小数部分。例如 $[-2.3]=-3$、$[2.3]=2$、$(-2.3)=0.7$。

整数部分函数在每个 $[n,n+1)$ 上恒等于 $n$，在每个 $(n,n+1)$ 上导数为 $0$。

**定义 (p 进制小数表示)** @28

设整数 $p>1$，整数列 $(a_n)_{n\ge1}$ 满足 $0\le a_n<p$。级数 $x=\sum_{n=1}^{\infty}a_n/p^n$ 给出 $x\in[0,1]$ 的 p 进制小数表示，且$$0\le x-\sum_{i=1}^{n}\frac{a_i}{p^i}\le\frac1{p^n}.$$

**命题 (p 进制小数的唯一标准表示)** @28

标准 p 进制小数不允许从某一项起数字恒为 $p-1$。每个 $0\le x<1$ 唯一对应数字列 $(a_n)$，使每个 $n\ge1$ 都有$$\sum_{i=1}^{n}\frac{a_i}{p^i}\le x<\sum_{i=1}^{n}\frac{a_i}{p^i}+\frac1{p^n};$$每个 $0<y\le1$ 也唯一对应数字列 $(b_n)$，使$$\sum_{i=1}^{n}\frac{b_i}{p^i}<y\le\sum_{i=1}^{n}\frac{b_i}{p^i}+\frac1{p^n}.$$有限小数也可写成无限小数；例如 $(0.1)_4=(0.0333\ldots)_4$。任意非负实数都可由整数部分与小数部分写成 p 进制实数。

#### 习题（p29）

**习题 1** @29

证明：两个有交点的同型区间的交集还是同型区间。

**习题 2** @29

证明：有公共交点的开区间族 $\{(a_i,b_i):i\in J\}$ 之并 $E$ 是开区间。

**习题 3 (Darboux)** @29

可导函数 $f:(a,b)\to\mathbb R$ 的导数值组成一个区间。

**习题 4** @29

作一个正项级数 $\sum_{n=1}^{\infty}a_n$，使其所有缺项级数的和构成闭区间 $[0,1]$。

**习题 5** @29

令$$B=\{([x],[x]+1]:x\in\mathbb R\},$$证明 $B$ 是 $\mathbb R$ 的一个划分。

**习题 6** @29

设 $0\le x<1$。若 $x$ 的标准十进制小数表示中含数字 $1$，将此种 $x$ 归为一个集合 $E$。试用区间与并运算表达 $E$。

**习题 7** @29

设 $0<x<1$。若 $x$ 的十进制小数表示中含数字 $1$（认为 $0.1=0.099\ldots$，这不含 $1$），将此种 $x$ 归为一个集合 $E$。试用区间运算表达 $E$。

**习题 8** @29

设 $0\le x<1$，用区间运算表达使 $x$ 的标准三进制小数 $0.a_1a_2\cdots$ 表示中出现数字 $1$ 的 $x$ 全体。

**习题 9** @29

设 $(a_n)$ 是递减数列，使级数 $\sum_{n\ge1}a_n$ 的和 $s$ 有限。证明：这个级数的所有缺项级数的和构成区间 $E$，当且仅当对每个 $n$ 都有$$a_n\le\sum_{i>n}a_i.$$

**习题 10** @29

若正项级数 $\sum_{n\ge1}a_n=+\infty$ 且 $\lim_{n\to\infty}a_n=0$，则这个级数的所有缺项级数的和构成区间 $[0,+\infty]$。

**习题 11** @29

广义实数系的子集 $E$ 是可数个长度非零区间的无交并，当且仅当每个 $x\in E$ 都对应至少一个长度非零的区间 $I$，使 $x\in I\subseteq E$。

**习题 12** @29

证明偏序集 $(2^X,\subseteq)$ 的任意子类 $S$ 都有上确界与下确界。

### 1.5 Euclid 空间（p29–35）

**定义 (Euclid 距离)** @29

在 $\mathbb R^n$ 或 $\mathbb C^n$ 中定义$$|x-y|=\sqrt{|x_1-y_1|^2+\cdots+|x_n-y_n|^2}.$$它满足非负性、对称性、正定性和三角不等式。

**定义 (球与球面)** @29

以 $x$ 为球心、$r>0$ 为半径，开球、闭球和球面分别为$$O(x,r)=\{y:|y-x|<r\},\quad B(x,r)=\{y:|y-x|\le r\},\quad S(x,r)=\{y:|y-x|=r\}.$$

**定义 (Euclid 空间的拓扑)** @30

子集 $U\subset\mathbb R^n$ 为开集，是指每个 $x\in U$ 都有 $r>0$ 使 $O(x,r)\subset U$；补集为开集的集合称闭集。

**定义 ($G_\delta$ 集与 $F_\sigma$ 集)** @30

可列个开集的交称为 $G_\delta$ 集，可列个闭集的并称为 $F_\sigma$ 集。

若集合的任意开覆盖都有有限子覆盖，则称其为紧集。

**命题 (开集与闭集的运算)** @30

开集的任意并与有限交仍为开集；闭集的任意交与有限并仍为闭集。开集减闭集为开集，闭集减开集为闭集。

**命题 (Euclid 空间中的 $F_\sigma$ 与 $G_\delta$)** @30

Euclid 空间的开集为 $F_\sigma$ 集，闭集为 $G_\delta$ 集；有限子集是闭集，开球是开集，闭球与球面是闭集。有界闭集为紧集。

**定理 1 (Heine–Borel)** @30

Euclid 空间的子集紧，当且仅当它是有界闭集。

**定理 2 (Cantor)** @30

实直线上非空开集可唯一表示为至多可列个两两不交开区间的并；这些区间称为该开集的构成区间，端点不属于该开集。

**例 1 (正弦函数的正值集)** @30

开集 $\{x\in\mathbb R:\sin x>0\}$ 的构成区间为$$\bigsqcup_{k\in\mathbb Z}(2k\pi,2k\pi+\pi).$$

**定义 (连续映射)** @30

设 $X\subset\mathbb R^n$、$Y\subset\mathbb R^m$，$f:X\to Y$。称 $f$ 在 $x_0\in X$ 连续，是指对任意 $\varepsilon>0$，存在 $\delta>0$，使 $x\in X$ 且 $|x-x_0|<\delta$ 时有 $|f(x)-f(x_0)|<\varepsilon$。

**定理 3 (连续映射的等价刻画)** @31

映射 $f:X\to Y$ 连续，当且仅当它逐点连续；等价地，对每个开集 $V\subset\mathbb R^m$，存在开集 $U\subset\mathbb R^n$ 使 $f^{-1}(V\cap Y)=U\cap X$。连续映射将紧集映为紧集，并将 $F_\sigma$ 集映为 $F_\sigma$ 集。

**命题 (连续映射的闭集与序列刻画)** @31

连续映射的每个闭集原像都是闭集；对 $X$ 中任意收敛点列 $x_j\to x$，有 $f(x_j)\to f(x)$。

**例 2 (有限闭集分块上的常值函数)** @31

若 $E$ 是有限个互不相交闭集的并，且 $f:E\to\mathbb C$ 在每个分块上为常值，则 $f$ 连续。

**命题 (到集合距离的连续性)** @31

对非空集合 $S\subset\mathbb R^n$，令 $d(x,S)=\inf_{z\in S}|x-z|$，则$$|d(x,S)-d(y,S)|\le |x-y|.$$因此 $x\mapsto d(x,S)$ 一致连续。

**引理 (F. Riesz)** @31

第一类函数在 $[a,b]$ 上的右控点全体构成开集，且其每个构成区间 $(u,v)$ 满足 $g(u+)\le\widehat g(v)$。左控点有对偶结论。

**定义 (Cantor 集)** @31

从 $[0,1]$ 开始，反复三等分并移去每段中间的开区间，所得剩余闭集称为 Cantor 集 $K$。

**命题 (Cantor 集与 Cantor 函数)** @31

Cantor 集 $K$ 紧，且与 $\{0,2\}^{\mathbb Z_+}$ 对等，势为连续统。

Cantor 函数 $\varphi:K\to[0,1]$ 将三进制展开中的数字 $0,2$ 分别映为二进制数字 $0,1$；在移去的构成区间上延拓为常值后，所得函数连续递增。

**命题 (Cantor 集的构成区间)** @31

第 $n$ 次移去的区间共有 $2^{n-1}$ 个，每个长度为 $3^{-n}$。Cantor 集是 $[0,1]$ 中构成区间之并的补集，Cantor 函数在各构成区间上为常值。

**定义 (线性组合与线性无关)** @32

在线性空间 $X$ 上，若 $x=a_1x_1+\cdots+a_nx_n$，称 $x$ 为 $x_1,\ldots,x_n$ 的线性组合。若 $a_1x_1+\cdots+a_nx_n=0$ 只能推出所有系数为零，则称这些向量线性无关。

**定义 (线性包)** @32

集合 $S$ 的线性包是包含 $S$ 的最小线性子空间，记为 $\operatorname{span}S$。

线性包由 $S$ 中有限个向量的线性组合组成，特别地 $\operatorname{span}\{0\}=\{0\}$。若 $S$ 线性无关，线性包中向量的表示唯一。

**定义 (凸组合与凸集)** @32

凸组合是系数非负且和为一的线性组合。非空集合 $E$ 为凸集，当且仅当对任意 $x,y\in E$ 及 $0<t<1$，有 $tx+(1-t)y\in E$；凸包是包含集合的最小凸集。

**命题 (凸包)** @33

包含集合 $S$ 的所有凸集之交是包含 $S$ 的最小凸集，称为 $S$ 的凸包，记为 $\operatorname{cov}S$。它由 $S$ 中有限个点的凸组合组成。

**定理 5 (Hamel 基存在定理)** @33

若 $X$ 是数域 $\mathbb K$ 上的线性空间，$S$ 是线性无关集，则 $X$ 有一个包含 $S$ 的线性基（Hamel 基）$B$，使 $\operatorname{span}B=X$。

实线性空间 $\mathbb R^n$ 与复线性空间 $\mathbb C^n$ 的基各含 $n$ 个向量。

**定义 (平移)** @33

对线性空间 $X$ 的子集 $E$ 与向量 $x$，定义平移 $x+E=\{x+y:y\in E\}$。

**命题 (平移的运算性质)** @33

平移保持包含、并、交和差：若 $E\subseteq F$，则 $x+E\subseteq x+F$；并且$$x+\bigcup_{i\in I}E_i=\bigcup_{i\in I}(x+E_i),\quad x+\bigcap_{i\in I}E_i=\bigcap_{i\in I}(x+E_i),\quad x+(E\setminus F)=(x+E)\setminus(x+F).$$平移满足结合律 $x+(y+E)=(x+y)+E$。凸集的平移仍凸；线性子空间的平移不一定是线性子空间。

#### 习题（p34–35）

**习题 1** @34

证明实直线上所有区间都是可列个紧集的并。

**习题 2** @34

证明：

(1) 有限个 $G_\delta$ 型集的并是 $G_\delta$ 型集。

(2) 有限个 $F_\sigma$ 型集的交是 $F_\sigma$ 型集。

(3) 可列个 $G_\delta$ 型集的交是 $G_\delta$ 型集。

(4) 可列个 $F_\sigma$ 型集的并是 $F_\sigma$ 型集。

**习题 3** @34

证明：实直线上所有区间都是 $G_\delta$ 型集也都是 $F_\sigma$ 型集。

**习题 4** @34

如果 $X_1$ 是线性空间 $X$ 的线性子空间，证明 $X$ 有线性子空间 $X_2$ 使 $X=X_1\oplus X_2$。

**习题 5 (S. Kakutani 定理)** @34

设 $A$ 和 $B$ 是线性空间 $X$ 中不相交的凸集，则有互补的凸集 $C$ 和 $D$ 使 $A\subseteq C$ 且 $B\subseteq D$。

**习题 6 (Euclid 空间的第二可数性)** @34

证明 $\mathbb R^n$ 中有可列个开集 $B_k\ (k\in\mathbb Z_+)$ 使 $\mathbb R^n$ 的每个开集 $U$ 都形如 $\bigcup\{B_k:B_k\subseteq U\}$。

**习题 7 (Lindelöf)** @34

Euclid 空间的任何子集 $A$ 具有 Lindelöf 性质：它的任何开覆盖 $\{U_i:i\in I\}$ 有可数子覆盖。

**习题 8** @34

求 Euclid 空间 $\mathbb R^n$ 中开集全体 $\mathcal O$ 与闭集全体 $\mathcal F$ 的势。

**习题 9** @34

无限集 $X$ 的有限子集全体 $\mathcal F(X)$ 与 $X$ 对等。

**习题 10** @34

设 $X$ 是数域 $\mathbb K$ 上线性空间，则 $X$ 的任何两个 Hamel 基 $E$ 和 $F$ 有相同的势。将 $E$ 的势记为 $\dim_{\mathbb K}X$ 或 $\dim X$，这称为 $X$ 的线性维数。

**习题 11** @34

设 $X$ 是数域 $\mathbb K$ 上线性空间而 $\mathbb F$ 是 $\mathbb K$ 的子域。将 $X$ 与 $\mathbb K$ 视为 $\mathbb F$ 上线性空间后，证明 $\dim_{\mathbb F}X=\dim_{\mathbb F}\mathbb K\,\dim_{\mathbb K}X$。

**习题 12*** @34

对于函数 $g:(a,b)\to\overline{\mathbb R}$，令$$\widehat g(x+)=\limsup_{z\to x+}g(z)\quad(a\le x<b),\qquad \widehat g(x-)=\limsup_{z\to x-}g(z)\quad(a<x\le b),$$$$\widehat g(x)=g(x)\vee\widehat g(x+)\vee\widehat g(x-)\quad(a<x<b),\qquad \widehat g(a)=\widehat g(a+),\quad\widehat g(b)=\widehat g(b-).$$

(1) 设 $a<x<y<b$ 使 $\widehat g(x)<g(y)$，称 $x$ 为 $g$ 的一个右控点，其全体 $U$ 是开集且 $U$ 的构成区间 $(u,v)$ 都满足不等式 $\widehat g(u+)\le\widehat g(v)$。

(2) 设 $a<y<x<b$ 使 $\widehat g(x)<g(y)$，称 $x$ 为 $g$ 的一个左控点，其全体 $V$ 是开集且 $V$ 的构成区间 $(u,v)$ 都满足不等式 $\widehat g(v-)\le\widehat g(u)$。

**习题 13** @35

符号同习题 12。当 $a<x<b$ 时，证明 $\limsup_{z\to x}\widehat g(z)\le\widehat g(x)$。

**习题 14** @35

找一列正数 $(x_n)$ 使集合 $\left\{\sum_{n\in J}x_n:J\subseteq\mathbb Z_+\right\}$ 为 Cantor 集 $K$。

**习题 15** @35

对于 Cantor 集 $K$，证明 $K+K=[0,2]$ 且 $K-K=[-1,1]$。

**习题 16** @35

任取 Cantor 集 $K$ 中的两个点 $x$ 和 $y$，其三进位小数形如 $0.a_1a_2\cdots$ 和 $0.b_1b_2\cdots$，其中 $a_n$ 和 $b_n$ 非 $0$ 即 $2$。

(1) 设 $a_n\ne b_n$ 且 $i<n$ 时 $a_i=b_i$，则 $|y-x|\le3^{1-n}$。

(2) 设 $a_n<b_n$ 且 $i<n$ 时 $a_i=b_i$，则 $y-x\ge3^{-n}$。

(3) 设 $|y-x|<3^{-n}$，则 $i\le n$ 时 $b_i=a_i$。

(4) 令 $f_n(x)=a_n$，则 $f_n:K\to\{0,1\}$ 是连续函数。

**习题 17** @35

证明：可和级数 $\sum_{n=1}^{\infty}u_n$ 的所有缺项级数之和构成的集合 $E$ 是紧集。

**习题 18** @35

如果区间 $X$ 上单射 $f:X\to\mathbb R$ 是连续函数，证明 $f$ 严格单调。

**习题 19** @35

设 $X$ 是实直线上的子集而 $f:X\to\mathbb R$ 是递增函数：当 $x_1<x_2$ 时，$f(x_1)\le f(x_2)$。如果 $f$ 的值域是区间，则 $f$ 是连续的。

**习题 20** @35

能否从区间 $(0,1]$ 与 $[0,1]$ 对等得连续双射 $f:(0,1]\to[0,1]$？

**习题 21** @35

设 $X$ 和 $Y$ 是数域 $\mathbb K$ 上的线性空间，$E$ 和 $F$ 分别是它们的线性基。证明映射 $A:X\to Y$ 是线性的当且仅当 $\mathbb K$ 中有唯一一族数簇 $a_{vu}:u\in E,v\in F$ 满足以下条件：

(1) 任意 $u\in E$ 都使 $\{v:a_{vu}\ne0\}$ 是有限集。

(2) 当 $x=\sum_{u\in E}b_u u$（其中 $b_u$ 是系数且不为零的项数是有限的），$$Ax=\sum_{v\in F}v\sum_{u\in E}a_{vu}b_u.$$

此时可将 $A$ 写成矩阵形式 $[a_{vu}]_{v\in F,u\in E}$，这简记为 $[a_{vu}]_{F\times E}$。

**习题 22** @35

设 $E,F,G$ 分别是线性空间 $X,Y,Z$ 的线性基。设映射 $A:X\to Y$ 和 $B:Y\to Z$ 都是线性的，它们的表示矩阵分别是 $[a_{vu}]_{F\times E}$ 和 $[b_{wv}]_{G\times F}$。证明复合 $BA:X\to Z$ 是线性的且其表示矩阵是 $\left[\sum_{v\in F}b_{wv}a_{vu}\right]_{G\times E}$。
