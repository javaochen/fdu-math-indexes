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

## 第2章 测度与可测性

### 2.1 环与测度（p36–40）

**定义 (基本空间)** @36

设集类 $\mathcal A$ 的成员都是集合，且 $X=\bigcup_{A\in\mathcal A}A$。称 $X$ 为 $\mathcal A$ 的基本空间。

**定义 (环与代数)** @36

对于集合差运算与有限无交并运算封闭的集类 $\mathcal R$ 称为环。以基本空间 $X$ 为成员的环也称为代数。包含集类 $\mathcal A$ 的最小环记为 $\mathcal R(\mathcal A)$，称为 $\mathcal A$ 生成的环。幂集 $2^X$ 是 $X$ 上最大的代数。

**命题 (环的基本性质)** @36

若 $\mathcal R$ 是环，则 $\varnothing\in\mathcal R$，且 $\mathcal R$ 对有限并、交、差封闭。任意一族环的交仍是环。若 $\mathcal A\subseteq\mathcal F$，则 $\mathcal R(\mathcal A)\subseteq\mathcal R(\mathcal F)$。

**例 (开集全体不是环)** @36

实直线上开集全体为什么不是环？

**例 (有限子集生成的环)** @37

有限集全体组成的环 $\mathcal F(X)$ 由 $X$ 的单点集全体生成：$\mathcal R(\{\{x\}:x\in X\})=\mathcal F(X)$。

**定义 (半环与初等分解)** @37

集类 $\mathcal A$ 中有限个相互不交的成员 $E_1,\ldots,E_n$ 之并为 $E$ 时，称 $\{E_i:i\leq n\}$ 是 $E$ 相对于 $\mathcal A$ 的初等分解。若 $\mathcal A$ 对有限交封闭，且两个成员之差可表示为 $\mathcal A$ 中有限个相互不交成员之并，则称 $\mathcal A$ 为半环。

(1) 若 $\mathcal A$ 是半环，则 $\mathcal R(\mathcal A)$ 中每个成员都可由 $\mathcal A$ 作初等分解。

(2) 若 $\mathcal E$ 和 $\mathcal F$ 是半环，则 $\mathcal E*\mathcal F:=\{E\times F:E\in\mathcal E,\ F\in\mathcal F\}$ 是半环。

**例 1 (由单点集生成有限子集环)** @37

两个有限集的并与差仍是有限集，因此 $X$ 的有限子集全体构成由单点集生成的环。

**例 2 (半开区间构成的半环)** @37

以 $\mathbb R$ 为基本空间的集类$$\mathcal P_1=\{(a,b]:-\infty<a\leq b<+\infty\}$$是半环，其中$$ (a,b]\setminus(c,d]=(a,b\wedge c]\sqcup(a\vee d,b],\qquad (a,b]\cap(c,d]=(a\vee c,b\wedge d]. $$左端点大于右端点的区间理解为空集。环 $\mathcal R_1=\mathcal R(\mathcal P_1)$ 中成员可由 $\mathcal P_1$ 作初等分解；按区间数最少的约定，初等分解唯一。

**例 3 (半环生成的环)** @37

实直线上紧集全体 $\mathcal K$ 对并与交封闭，但不是半环。令 $\mathcal K_1=\{E\setminus F:E,F\in\mathcal K\}$，则 $\mathcal K_1$ 是半环且 $\mathcal R(\mathcal K)=\mathcal R(\mathcal K_1)$。因此 $\mathcal R(\mathcal K)$ 中每个成员都可表示为有限个紧集差的无交并。

**定义 (测度)** @38

设 $\mathcal R$ 是环。集函数 $\mu:\mathcal R\to[0,+\infty]$ 满足 $\mu(\varnothing)=0$，且对任意两两不交序列 $(E_n)\subseteq\mathcal R$，只要 $E=\bigcup_{n=1}^\infty E_n\in\mathcal R$，就有$$\mu(E)=\sum_{n=1}^\infty\mu(E_n),$$则称 $\mu$ 为 $\mathcal R$ 上的测度。

**命题 (测度的基本性质)** @38

以下集合均取自环 $\mathcal R$。测度有限可加，且满足分割测量性 $\mu(F)=\mu(F\cap E)+\mu(F\setminus E)$、单调性 $E\subseteq F\Rightarrow\mu(E)\leq\mu(F)$。

**命题 (测度的可减性与次可加性)** @38

若 $E\subseteq F$ 且 $\mu(E)<+\infty$，则 $\mu(F\setminus E)=\mu(F)-\mu(E)$。若 $(E_n)$ 覆盖 $E$，则 $\mu(E)\leq\sum_{n=1}^\infty\mu(E_n)$。

**命题 (测度的连续性)** @38

若 $(E_n)$ 递增至 $E$，则 $\mu(E_n)\to\mu(E)$。若 $(E_n)$ 递减至 $E$ 且某项测度有限，则也有 $\mu(E_n)\to\mu(E)$。

**命题 (测度与序列极限)** @38

若 $(E_n)$ 的下限集为 $E$，则 $\mu(E)\leq\liminf_{n\to\infty}\mu(E_n)$。若 $E$ 是 $(E_n)$ 的上限集，且某个尾部并集测度有限，则 $\limsup_{n\to\infty}\mu(E_n)\leq\mu(E)$。

**引理 1 (Borel–Cantelli 引理)** @38

设 $\mu$ 是环 $\mathcal R$ 上的测度，$(E_n)$ 是 $\mathcal R$ 中的序列且其上限集 $E=\limsup_{n\to\infty}E_n$ 属于 $\mathcal R$。若某个 $k$ 使 $\sum_{n\geq k}\mu(E_n)<+\infty$，则 $\mu(E)=0$。

**定理 2 (测度的可列可加性判别)** @38

若环上的非负集函数 $\mu:\mathcal R\to\overline{\mathbb R}$ 具有分割测量性与可列次可加性，则它具有可列可加性。

**定义 (有限测度与 $\sigma$-有限测度)** @38

取值恒为有限数的测度称为有限测度。环 $2^{\mathbb N}$ 上的计数测度不是有限测度，但它是 $\sigma$-有限测度；环 $2^{\mathbb R}$ 上的计数测度不是 $\sigma$-有限测度。代数上的 $\sigma$-有限测度也称为全 $\sigma$-有限测度。

**定义 ($\sigma$-环与单调类)** @39

对可列无交并与差运算封闭的集类 $\mathcal S$ 称为 $\sigma$-环。以基本空间 $X$ 为成员的 $\sigma$-环也称为 $\sigma$-代数。$X$ 上最大的 $\sigma$-代数为 $2^X$。包含 $\mathcal A$ 的最小 $\sigma$-环记为 $\mathcal S(\mathcal A)$。

对集合列的极限运算封闭的集类称为单调类。包含 $\mathcal A$ 的最小单调类记为 $\mathcal M(\mathcal A)$。

**定理 3 (单调类定理)** @39

包含环 $\mathcal R$ 的单调类 $\mathcal M$ 必包含 $\mathcal R$ 生成的 $\sigma$-环 $\mathcal S(\mathcal R)$。特别地，环 $\mathcal R$ 生成的单调类 $\mathcal M(\mathcal R)$ 与 $\sigma$-环 $\mathcal S(\mathcal R)$ 相等。

**定义 (外测度)** @39

设 $\mu$ 是环 $\mathcal R$ 上的测度。对任意 $E\subseteq X$，定义外测度$$ \mu^*(E)=\inf\left\{\sum_{i=1}^\infty\mu(E_i): E_i\in\mathcal R,\ E\subseteq\bigcup_{i=1}^\infty E_i\right\}. $$外测度具有空集取零、非负、单调及可列次可加等性质；且对 $E\in\mathcal R$，$\mu^*(E)=\mu(E)$。

**定义 (Carathéodory 可测集)** @40

若 $E\subseteq X$ 满足对任意 $F\subseteq X$，$$\mu^*(F)=\mu^*(F\cap E)+\mu^*(F\setminus E),$$则称 $E$ 为 $\mu^*$-可测集，也称满足 Carathéodory 条件。

**定理 4 (Carathéodory 判别)** @40

设 $\mu$ 是环 $\mathcal R$ 上的测度，且 $E\in\mathcal H(\mathcal R)$。如果 $E$ 能分割测量 $\mathcal R$ 中所有成员，则 $E$ 满足 Carathéodory 条件：对任意 $F\in\mathcal H(\mathcal R)$，$$\mu^*(F)=\mu^*(F\cap E)+\mu^*(F\setminus E).$$

**定理 5 (Carathéodory 测度延拓)** @40

设 $\mu$ 是环 $\mathcal R$ 上的测度。全体 $\mu^*$-可测集组成一个包含 $\mathcal R$ 与一切 $\mu^*$-零集的 $\sigma$-环 $\mathcal R^*$；$\mu^*$ 限制在 $\mathcal R^*$ 上是 $\mu$ 的完全测度延拓。

**定理 6 (可测集的逼近)** @40

设 $\mu$ 是环 $\mathcal R$ 上的 $\sigma$-有限测度，且 $E$ 是 $\mu^*$-可测集，则 $\mathcal R$ 中有测度有限的递增序列覆盖 $E$。进而：

(1) 有 $D,F\in\mathcal S(\mathcal R)$ 使 $D\subseteq E\subseteq F$ 且 $\mu^*(F\setminus D)=0$。

(2) 若 $\mu^*(E)<+\infty$ 且 $\varepsilon>0$，则有 $F\in\mathcal R$ 使 $\mu^*(E\mathbin{\triangle}F)<\varepsilon$。

**定理 7 (测度延拓唯一性)** @40

环 $\mathcal R$ 上的 $\sigma$-有限测度在 $\mathcal S(\mathcal R)$ 上有唯一的测度延拓。

#### 习题（p41–44）

**习题 1** @41

证明环 $\mathcal R$ 中有限个非空成员 $E_1,\ldots,E_n$ 可被 $\mathcal R$ 中至多 $2^n-1$ 个相互不交的成员初等分解。

**习题 2** @41

以下区间中哪些是开闭集——一个开集与一个闭集的交集？

(1) $(-\infty,0),\ (0,1)$。

(2) $(-\infty,0],\ (0,1]$。

(3) $(1,+\infty),\ [0,1]$。

(4) $[1,+\infty),\ [0,1)$。

**习题 3** @41

证明 $\mathbb R^n$ 的开闭集（一个开集与一个闭集之交）全体 $\mathcal A$ 是半环。它生成的环与开集全体 $\mathcal O_n$ 和闭集全体 $\mathcal F_n$ 生成的环都相等。

**习题 4** @41

集类 $\mathcal E$ 在集合 $A$ 上的迹 $\mathcal E\cap A=\{E\cap A\mid E\in\mathcal E\}$。证明：

(1) $\mathcal E$ 是 ($\sigma$-)环时，$\mathcal E\cap A$ 也是 ($\sigma$-)环。

(2) $\mathcal R(\mathcal E\cap A)=\mathcal R(\mathcal E)\cap A$。

(3) $\mathcal S(\mathcal E\cap A)=\mathcal S(\mathcal E)\cap A$。

**习题 5** @41

(1) 设 $X$ 是无限集，证明 $\mathcal A$ 是 $X$ 上的代数但非 $\sigma$-代数，其中$$\mathcal A=\{E\subseteq X\mid E\text{ 或 }E^c\text{ 是有限集}\}.$$

(2) 设 $X$ 不可数，证明 $\mathcal B$ 是 $\sigma$-代数（称为可数-余可数代数），其中$$\mathcal B=\{E\subseteq X\mid E\text{ 或 }E^c\text{ 是可数集}\}.$$

**习题 6** @41

设 $a$ 和 $b$ 是集合 $X$ 的一对元素。证明：同时包含 $a$ 和 $b$ 或同时不包含它们的 $X$ 中子集 $E$ 全体 $\mathcal A$ 是 $\sigma$-代数。

**习题 7** @41

设 $\mu$ 是环 $\mathcal R$ 上测度使 $\mu(E)<+\infty$，则 $F$ 是可数集，其中$$F=\{x\in E\mid\{x\}\in\mathcal R,\ \mu\{x\}>0\}.$$

**习题 8** @41

设 $(a_n)$ 是正数列使每个 $a_n=\sum_{i>n}a_i$。作 $2^{\mathbb Z_+}$ 上测度$$\mu(E)=\sum_{i\in E}a_i.$$证明 $\mu$ 的值域 $\{\mu(E)\mid E\subseteq\mathbb Z_+\}$ 是个区间。

**习题 9** @41

设 $(\mu_i)_{i\in J}$ 是环 $\mathcal R$ 上一簇测度，证明 $\sigma$ 是测度，其中$$\sigma(E)=\sum_{i\in J}\mu_i(E).$$当 $J$ 是定向集使 $i\le j$ 蕴含 $\mu_i\le\mu_j$ 时，证明如下的 $\mu$ 也是测度：$$\mu(E)=\sup_{i\in J}\mu_i(E).$$

**习题 10** @42

环 $\mathcal R$ 上取值恒为 $+\infty$ 的集函数 $\mu:\mathcal R\to\overline{\mathbb R}$ 满足非负性与可列次可加性。它是测度吗？

**习题 11** @42

设 $\mu$ 是环 $\mathcal R$ 上的测度。证明：$\mu$-零集全体$$\mathcal A=\{E\in\mathcal R\mid\mu(E)=0\}$$和 $\mu$-有限集全体$$\mathcal B=\{E\in\mathcal R\mid\mu(E)<+\infty\}$$都是环。

**习题 12** @42

任何环 $\mathcal R$ 上集函数 $\delta_x:E\mapsto\chi_E(x)$ 是测度——这称为 Dirac 测度。再命$$\delta_A(E)=\sum_{x\in A}\delta_x(E).$$证明 $\delta_A$ 也是测度。

**习题 13** @42

在 $2^{\mathbb N}$ 上定义集函数 $\mu$，它在有限集上取零；在无限集上取无穷大值。说明 $\mu$ 具有有限可加性，但无可列可加性。

**习题 14** @42

设 $\mu_1,\ldots,\mu_k$ 都是环 $\mathcal R$ 上 $\sigma$-有限测度。命 $\mu=\sum_{i=1}^k\mu_i$，得 $\mathcal R$ 上测度 $\mu$。证明 $\mu$ 是 $\sigma$-有限的。

**习题 15** @42

设 $\mu$ 是 $\sigma$-环 $\mathcal S$ 上的测度。证明 $\mu$-零集全体 $\mathcal S_0$ 和测度是 $\sigma$-有限的集全体 $\mathcal S_\sigma$ 都是 $\sigma$-环。

**习题 16** @42

环 $\mathcal R$ 上 $\sigma$-有限测度 $\mu$ 与 $\nu$ 在 $\mathcal S(\mathcal R)$ 上的测度延拓记为 $\widetilde\mu$ 与 $\widetilde\nu$。

(1) 证明 $\mu+\nu$ 在 $\mathcal S(\mathcal R)$ 上有唯一测度延拓 $\widetilde\mu+\widetilde\nu$。

(2) 当 $\mu\le\nu$ 时，证明 $\widetilde\mu\le\widetilde\nu$。

**习题 17** @42

设 $\mu$ 是环 $\mathcal R$ 的上测度。以下点集皆来自 $\mathcal H(\mathcal R)$。证明：

(1) $\mathcal H(\mathcal R)$ 上有个等价关系：$E\sim F$ 表示 $\mu^*(E\triangle F)=0$。

(2) 对于 $\mu^*$-可测集 $E$ 成立$$\mu^*(E\cup F)+\mu^*(E\cap F)=\mu^*(E)+\mu^*(F).$$

(3) 如果 $(E_n)$ 是相互不交的 $\mu^*$-可测集列，其并记为 $E$，则$$\mu^*(F\cap E)=\mu^*(F\cap E_1)+\mu^*(F\cap E_2)+\cdots.$$

(4) 设 $E\subseteq F$ 且 $\mu^*(E)=\mu^*(F)<+\infty$。如果 $E$ 是 $\mu^*$-可测集，则 $F$ 也是 $\mu^*$-可测集。

(5) 设 $E$ 是某个 $\mu^*$-可测集 $F$ 的子集，则 $E$ 是 $\mu^*$-可测集当且仅当 $E$ 能分割测量 $F$ 的所有 $\mu^*$-可测子集。

(6) 设 $E$ 是某个 $\mu^*$-可测集 $F$ 的子集。如果 $\mu^*(F)<+\infty$，则 $E$ 是 $\mu^*$-可测集当且仅当$$\mu^*(F)=\mu^*(E)+\mu^*(F\setminus E).$$

(7) 设 $E\cup F$ 是 $\mu^*$-可测集。如果 $\mu^*(E)+\mu^*(F)=\mu^*(E\cup F)<+\infty$，则 $E$ 和 $F$ 都是 $\mu^*$-可测集。

(8) 设 $\mu^*$-可测集列 $(A_n)$ 与 $\mu^*$-可测集列 $(B_n)$ 使 $A_n\subseteq E\subseteq B_n$ 且 $\lim_{n\to\infty}\mu^*(B_n\setminus A_n)=0$，则 $E$ 是 $\mu^*$-可测集。

(9) 设 $E_1$ 和 $E_2$ 是不交的 $\mu^*$-可测集而 $A_i\subseteq E_i$，则$$\mu^*(A_1\cup A_2)=\mu^*(A_1)+\mu^*(A_2).$$

(10) $\mu^*(E\cup F)+\mu^*(E\cap F)\le\mu^*(E)+\mu^*(F)$。

(11) 如果 $(E_n)$ 递增至 $E$，则 $\lim_{n\to\infty}\mu^*(E_n)=\mu^*(E)$。

(12) 满足以下条件的双射 $T:X\to X$ 将 $\mu^*$-可测集映射为 $\mu^*$-可测集：$$T(E)\in\mathcal H(\mathcal R)\iff E\in\mathcal H(\mathcal R),\qquad \mu^*(T(E))=\mu^*(E).$$

(13) 若 $\delta>0$ 时有 $\mu^*$-可测集 $G$ 使 $\mu^*(E\triangle G)<\delta$，则 $E$ 是 $\mu^*$-可测集。

**习题 18** @43

集合 $X$ 由这样的数列 $x=(x_1,\ldots,x_n,\ldots)$ 组成：每个分量 $x_n$ 形如 $j/n^2$（$j=0,1,\ldots,n^2$）且 $\sum_{n=1}^{\infty}\sqrt{x_n}<+\infty$。在 $X$ 上规定等价关系 $\sim_n$ 使 $y\sim_n x$ 表示 $y_1=x_1,\ldots,y_n=x_n$。对应的等价类 $[x]_n$ 称为 $n$ 级集，由 $\{[x]_n\mid x\in X\}$ 生成的环记为 $\mathcal R_n$，定义其上测度 $\mu_n$ 使$$\mu_n([x]_n)=\prod_{i=1}^n\frac1{1+i^2}.$$证明：

(1) $(\mathcal R_n)_{n\ge1}$ 是递增环列，它们并为一个环 $\mathcal R$。

(2) $\mu_n$（$n\ge1$）可粘成 $\mathcal R$ 上一个具有有限可加性的集函数 $\mu$。

(3) $\mu$ 不具有可列可加性。

**习题 19** @43

设 $\lambda$ 是基本空间 $X$ 上的 $\sigma$-环 $\mathcal S$ 上外测度，命$$\mathcal S^\#=\{E\subseteq X\mid \lambda(F)=\lambda(F\cap E)+\lambda(F\cap E^c):F\in\mathcal S\},$$则 $\mathcal S^\#$ 是 $\sigma$-代数（请注意 $\mathcal S^\#$ 中成员可不在 $\mathcal S$ 中）。

**习题 20** @43

设 $\mathcal R$ 是环，证明 $\widetilde{\mathcal R}$ 是包含 $\mathcal R$ 的一个代数，其中$$\widetilde{\mathcal R}=\{E\subseteq X\mid \forall F\in\mathcal R:\ E\cap F\in\mathcal R\}.$$证明：

(1) 环 $\mathcal R$ 上任何测度 $\mu$ 在代数 $\widetilde{\mathcal R}$ 上有个测度延拓 $\widetilde\mu$ 使$$\widetilde\mu(E)=\sup\{\mu(E\cap F)\mid F\in\mathcal R\}.$$

(2) $E\in\mathcal H(\mathcal R)$ 时，$\widetilde\mu^*(E)=\mu^*(E)$。

(3) $E\in\widetilde{\mathcal R}^{\,*}$ 当且仅当 $F\in\mathcal R$ 时，$$\mu(F)=\mu^*(F\cap E)+\mu^*(F\cap E^c).$$

**习题 21** @43

不用单调类定理证明本节定理 7。

**习题 22** @44

设集类 $\mathcal S$ 的基本空间是 $X$，记 $\mathcal A=\{E,E^c\mid E\in\mathcal S\}$。当 $\mathcal S$ 是环时，证明 $\mathcal A$ 是代数。当 $\mathcal S$ 是 $\sigma$-环时，证明 $\mathcal A$ 是 $\sigma$-代数。

**习题 23 (推广的 Borel-Cantelli 引理)** @44

设 $\mu$ 是环 $\mathcal R$ 上测度而 $(E_n)$ 是 $\mathcal H(\mathcal R)$ 中序列使有 $k$ 满足$$\sum_{n\ge k}\mu^*(E_n)<+\infty,$$则 $\mu^*(\limsup_{n\to\infty}E_n)=0$。

**习题 24** @44

设集类 $\{A_i\mid i\in I\}$ 的基本空间是 $A$，作集类$$\mathcal P=\left\{\bigcap_{i\in I}E_i\mid E_i=A_i\text{ 或 }E_i=A\setminus A_i\right\}.$$说明 $\mathcal P$ 中成员相互不交且恒有$$A_i=\bigcup\{H\in\mathcal P\mid H\subseteq A_i\}.$$

**习题 25** @44

设 $E_1,\ldots,E_n$ 是半环 $\mathcal P$ 中有限个成员，则 $\mathcal P$ 中有相互不交的成员 $F_1,\ldots,F_l$ 使每个 $E_i$ 有初等分解 $\{F_j\mid F_j\subseteq E_i\}$。

**习题 26** @44

设 $\mathcal P$ 是半环而 $\nu:\mathcal P\to\overline{\mathbb R}$ 满足以下条件：

(1) 空集是 $\nu$ 的零集：$\nu(\varnothing)=0$。

(2) 非负性：$0\le\nu(E)\le+\infty$。

(3) 有限可加性：$E$ 有初等分解 $\{E_i\}$ 时，$\nu(E)=\sum_{i=1}^n\nu(E_i)$。

称 $\nu$ 是容度。它在环 $\mathcal R(\mathcal P)$ 上有唯一容度延拓。

**习题 27** @44

设 $\mathcal P$ 是半环。称 $\nu:\mathcal P\to\overline{\mathbb R}$ 为测度是指

(1) 空集是 $\nu$ 的零集：$\nu(\varnothing)=0$。

(2) 非负性：$0\le\nu(E)\le+\infty$。

(3) 可列可加性：$E$ 有可测划分 $\{E_i\}$ 时，$\nu(E)=\sum_i\nu(E_i)$。

此时 $\nu$ 在环 $\mathcal R(\mathcal P)$ 上有唯一测度延拓。

**习题 28** @44

设 $\mu$ 是环 $\mathcal R$ 上 $\sigma$-有限测度。将 $\mathcal R$ 中序列 $(F_n)$ 之并的全体记为 $\mathcal A$。证明：

(1) $\mathcal A$ 对有限交运算和可列并运算封闭。

(2) $\mathcal A$ 中每个成员 $F$ 是 $\mathcal R$ 中某个序列 $(F_n)$ 的无交并。此时记 $\mu(F)=\sum_{n=1}^\infty\mu(F_n)$，它与 $(F_n)$ 的取法无关。

(3) $E\in\mathcal R^*$ 当且仅当对任何 $\delta>0$ 存在 $F\in\mathcal A$ 使 $\mu^*(E\triangle F)<\delta$。

**习题 29** @44

设集类 $\mathcal E$ 的基本空间为 $X$。将 $X$ 上包含集类 $\mathcal E$ 的所有代数之交 $\alpha(\mathcal E)$ 称为 $\mathcal E$ 生成的代数，它是包含 $\mathcal E$ 的最小代数。将 $X$ 上包含集类 $\mathcal E$ 的所有 $\sigma$-代数之交 $\sigma(\mathcal E)$ 称为 $\mathcal E$ 生成的 $\sigma$-代数，它是包含 $\mathcal E$ 的最小 $\sigma$-代数。

证明$$\alpha(\mathcal E)=\{E,X\setminus E\mid E\in\mathcal R(\mathcal E)\},\qquad \sigma(\mathcal E)=\{E,X\setminus E\mid E\in\mathcal S(\mathcal E)\}.$$

**习题 30** @44

设 $\mu$ 是环 $\mathcal R$ 上 $\sigma$-有限测度。使 $\mathcal R\subseteq\mathcal M\subseteq\mathcal S(\mathcal R)$ 的集类 $\mathcal M$ 对递增序列和首项测度有限的递减序列的极限都封闭时，证明 $\mathcal M=\mathcal S(\mathcal R)$。

**习题 31** @44

说明习题 30 与单调类定理互为推论。

## 第6章 赋范空间上的算子与几何

### 6.1 有界线性算子（p174–178）

#### §6.1 有界线性算子

**定义 (线性算子)** @174

设 $X,Y$ 是线性空间。映射 $T:X\to Y$ 称为线性算子，如果对任意 $x_1,x_2\in X$ 及标量 $a_1,a_2$，有$$T(a_1x_1+a_2x_2)=a_1Tx_1+a_2Tx_2.$$

**例 (微分算子)** @174

微分算子 $D:C^1(\mathbb R)\to C(\mathbb R)$，定义为 $Df=f'$，是线性算子。

**定义 (算子范数)** @174

设 $X,Y$ 是赋范空间，$T:X\to Y$ 是线性算子。其算子范数定义为$$\|T\|=\sup\{\|Tx\|:x\in X,\ \|x\|<1\},$$允许取值 $+\infty$。

**命题 (算子范数的性质)** @174

对任意 $x\in X$，有 $\|Tx\|\leq \|T\|\|x\|$；$\|T\|$ 是满足这一不等式的最小常数。若 $X\ne\{0\}$，则$$\|T\|=\sup_{\|x\|=1}\|Tx\|=\sup_{x\ne0}\frac{\|Tx\|}{\|x\|}.$$此外，$\|T\|=0$ 当且仅当 $T=0$；对标量 $a$ 及可复合的线性算子 $S,T$，有$$\|aT\|=|a|\|T\|,\qquad \|T_1+T_2\|\leq\|T_1\|+\|T_2\|,\qquad \|ST\|\leq\|S\|\|T\|.$$当 $X\ne\{0\}$ 时，恒等算子 $I:X\to X$ 满足 $\|I\|=1$。

**定理 1 (F. Riesz)** @175

设 $T:X\to Y$ 是赋范空间之间的线性算子。以下条件等价：

1. $T$ 在某个 $x_0\in X$ 处连续；2. $T$ 一致连续；3. $T$ 将 $X$ 的有界子集映为 $Y$ 的有界子集；4. $T$ 的算子范数有限。

满足这些条件的线性算子称为有界线性算子，也称连续线性算子。

**例 1 (Fourier 变换)** @175

令 $C_0(\mathbb R^n)$ 为在无穷远处趋于零的连续函数空间，赋予上确界范数。它是 Banach 空间。对 $f\in L^1(\mathbb R^n)$，定义$$F_{\pm}f(x)=\int_{\mathbb R^n}e^{\pm 2\pi i x\cdot y}f(y)\,dy.$$Riemann–Lebesgue 引理给出 $F_{\pm}f\in C_0(\mathbb R^n)$，且 $F_{\pm}:L^1(\mathbb R^n)\to C_0(\mathbb R^n)$ 的算子范数均为 $1$。其中 $F_-$ 为 Fourier 变换，$F_+$ 为其逆变换。

**定理 2** @175

设 $X$ 是赋范空间，$Y$ 是赋范空间（若 $Y$ 完备），则从 $X$ 到 $Y$ 的有界线性算子全体 $B(X,Y)$ 在算子范数下构成赋范空间（若 $Y$ 完备，则 $B(X,Y)$ 完备）。

**定理 3** @176

有限维赋范空间之间的每个线性算子都是有界的。对 $\mathbb K^n\to\mathbb K^m$ 的线性算子，取标准基后可用矩阵表示；算子复合对应矩阵乘法，恒等算子对应单位矩阵，可逆算子的逆对应逆矩阵。

**例 2 (微分算子无界)** @176

微分算子 $D:C^1[0,1]\to C[0,1]$ 无界。例如令 $f_t(x)=e^{-tx}$，则 $\|f_t\|=1$ 而 $\|f'_t\|=t$，故其像不有界。

**构造 (商空间与自然投影)** @176

设 $L$ 是线性空间 $X$ 的线性子空间。定义 $x\sim y$ 当且仅当 $x-y\in L$，记等价类为 $[x]=x+L$，并令 $X/L=\{[x]:x\in X\}$。商空间运算为 $[x]+[y]=[x+y]$、$a[x]=[ax]$。自然投影 $\pi:X\to X/L$，$\pi(x)=[x]$，是线性算子；$[x]=0$ 当且仅当 $x\in L$。特别地，$X/\{0\}$ 自然同构于 $X$，而 $X/X$ 是零空间。

**定理 4 (商空间范数)** @176

设 $L$ 是赋范空间 $X$ 的闭线性子空间。在 $X/L$ 上定义$$\|[x]\|=d(x,L)=\inf_{z\in L}\|x-z\|.$$则 $X/L$ 是赋范空间，自然投影 $\pi:X\to X/L$ 是有界线性算子，且将 $X$ 中以 $x$ 为中心、半径 $r$ 的开球映为 $X/L$ 中以 $[x]$ 为中心、半径 $r$ 的开球。若 $X$ 是 Banach 空间，则 $X/L$ 也是 Banach 空间。

**定义 (核、值域与余核)** @176

对线性算子 $A:X\to Y$，定义$$\ker A=A^{-1}(\{0\})=\{x\in X:Ax=0\},\quad \operatorname{ran}A=\{Ax:x\in X\},\quad \operatorname{cok}A=Y/\operatorname{ran}A.$$算子 $A$ 单射当且仅当 $\ker A=\{0\}$；$A$ 满射当且仅当 $\operatorname{ran}A=Y$，亦即 $\operatorname{cok}A$ 是零空间。

**命题 (诱导算子)** @176

设 $X_0,Y_0$ 分别是赋范空间 $X,Y$ 的闭线性子空间，且线性算子 $A:X\to Y$ 满足 $A(X_0)\subseteq Y_0$。则存在唯一线性算子 $A_0:X/X_0\to Y/Y_0$ 使得 $A_0\pi=\tau A$，其中 $\pi,\tau$ 是相应的自然投影。若 $A$ 有界，则 $A_0$ 有界。特别地，取 $X_0=\ker A$、$Y_0=\{0\}$ 时，诱导算子 $A_0:X/\ker A\to Y$ 是单射，且 $\|A\|=\|A_0\|$；此时 $A$ 有界当且仅当 $A_0$ 有界。

**定义 (有下界算子)** @177

线性算子 $T:X\to Y$ 称为有下界的，如果存在常数 $c>0$ 使得对一切 $x\in X$，有 $\|Tx\|\geq c\|x\|$。这样的 $T$ 是单射，且逆算子 $T^{-1}:T(X)\to X$ 有界。

**命题 (拓扑同构与等距同构)** @177

有界且有下界的线性算子把 $X$ 中的完备子集映为 $Y$ 中的完备子集，因而映为闭集；限制映射 $T:X\to T(X)$ 是拓扑同构。可逆线性算子 $T:X\to Y$ 是拓扑同构，当且仅当 $T$ 与 $T^{-1}$ 连续（等价地，$T$ 是有界的可逆线性满射）。若进一步 $\|Tx\|=\|x\|$ 对所有 $x\in X$ 成立，则 $T$ 是等距同构，且 $\|T\|=\|T^{-1}\|=1$。

**例 3 (有下界但无界的算子)** @177

将 $\ell_0$ 视为 $\ell_2$ 的子空间，定义 $T:\ell_0\to\ell_0$ 为 $(Tx)_n=nx_n$。该算子有下界，但不是有界算子。

**例 4 (幂等算子)** @177

若算子 $P:X\to X$ 满足 $P^2=P$，则$$\operatorname{ran}P=\ker(I-P),\qquad I-P\text{ 也是幂等算子},\qquad \ker P=\operatorname{ran}(I-P).$$并且 $\|P\|=0$ 或 $\|P\|\geq1$。若算子 $A:X\to Y$、$B:Y\to X$ 满足 $ABA=A$、$BAB=B$，则 $AB$ 与 $BA$ 都是幂等算子；若 $B=A^{-1}$，则 $B$ 是 $A$ 的广义逆。若幂等算子 $P_1,P_2$ 满足 $P_1P_2=P_2P_1=0$，则称它们正交。

#### 习题（p177–178）

**习题 1** @177

在 $\mathbb C^n$ 上定义范数 $\|z\|=\max_{1\leq i\leq n}|z_i|$。求由矩阵 $[a_{ij}]_{n\times n}$ 定义的线性算子 $A:\mathbb C^n\to\mathbb C^n$，$z\mapsto[a_{ij}]_{n\times n}z$ 的范数。

**习题 2** @177

设 $1<p<+\infty$ 而 $x_0=0$。求线性算子 $S_\pm:\ell^p\to\ell^p$ 的范数，其中$$S_\pm(x_1,x_2,\ldots)=(x_{1\pm1},x_{2\pm1},\ldots).$$

**习题 3** @178

求线性算子 $T:L^1[0,1]\to C[0,1]$ 的范数，其中$$ (Tf)(x)=\int_0^x f(t)\,dt,\qquad f\in L^1[0,1].$$

**习题 4** @178

将习题 3 中的 $T$ 视为 $L^1[0,1]$ 到 $L^1[0,1]$ 的线性算子，求其范数。

**习题 5** @178

证明：赋范线性空间 $X$ 的非空子集 $L$ 是（闭）线性子空间当且仅当它是某个（有界）线性算子 $T:X\to Y$ 的核空间。

**习题 6** @178

设 $1<p<+\infty$。求线性算子 $T_p:\ell^p\to\ell^p$ 的范数，其中$$T_p(x_1,x_2,\ldots,x_n,\ldots)=(x_1,x_2/2,\ldots,x_n/n,\ldots).$$

**习题 7** @178

求线性算子 $M:A^2(\mathbb D)\to A^2(\mathbb D)$（使 $(Mf)(z)=z^nf(z)$）的范数。

**习题 8** @178

求线性算子 $B:C[0,1]\to C[0,1]$ 的范数，其中$$ (Bf)(x)=\frac1x\int_0^xf(s)\,ds.$$

**习题 9** @178

将多项式环 $\mathbb C[z]$ 视为 Bergman 空间 $A^2(\mathbb D)$ 的子空间。命 $Af=f'$，证明微分算子 $A:\mathbb C[z]\to\mathbb C[z]$ 既非有界也非下有界。

**习题 10 (Banach–Mazur，1933)** @178

设 $X$ 是可分 Banach 空间，则有满的有界线性算子 $T:\ell^1\to X$。

**习题 11** @178

证明：

(1) $A:X\to Y$ 是拓扑同构时，$A^{-1}:Y\to X$ 是拓扑同构。

(2) $A:X\to Y$ 和 $B:Y\to Z$ 是拓扑同构时，$BA$ 是拓扑同构。

(3) $A_i:X_i\to Y_i$ 是拓扑同构时，$\prod_{i=1}^nA_i:\prod_{i=1}^nX_i\to\prod_{i=1}^nY_i$ 是拓扑同构。

**习题 12** @178

设 $X$ 和 $Y$ 是赋范空间使 $Y\times Y$ 与 $Y$ 拓扑同构，证明 $X\times Y^n$ 与 $X\times Y$ 拓扑同构。

**习题 13** @178

当 $n$ 是正整数时，命 $L_n=\{x\in c_0\mid x_i=0,\ i\leq n\}$。证明：

(1) $c_0$ 的闭线性子空间 $L_1,L_2,\ldots$ 相互等距同构。

(2) $c_0$ 的商空间 $c_0/L_1,c_0/L_2,\ldots$ 相互不拓扑同构。

**习题 14** @178

设 $(M,\mu)$ 是全有限测度空间。如果 $1\leq p<p'\leq+\infty$，命 $\eta(f)=f$，证明包含映射 $\eta:L^{p'}(M,\mu)\to L^p(M,\mu)$ 是有界线性算子。

## 第7章 Hilbert 空间上的几何与算子

### 7.4 投影算子（p229–233）

#### §7.4 投影算子

若 $\varphi$ 是可测集 $E$ 的特征函数，则乘法算子 $m_\varphi:L^2(M,\mu)\to L^2(M,\mu)$ 是投影算子，即自伴且幂等的算子；其值域为 $L^2(E,\mu)$。

**定理 1** @229

Hilbert 空间 $X$ 上的映射 $P:X\to X$ 是投影算子，当且仅当 $X$ 有唯一闭线性子空间 $L$，使任意 $x\in X$ 在 $L$ 上的直交投影是 $Px$。此时：

(1) $P$ 的算子范数非零即为 $1$，因为 $\|P\|^2=\|P^*P\|=\|P\|$。

(2) $P$ 的值域是 $L$（称为 $P$ 的投影子空间），也是 $I-P$ 的核空间。

(3) $P$ 是正算子且 $0\leq P\leq I$。

(4) $I-P$ 是 $L^\perp$ 对应的投影算子。

Hilbert 空间的闭线性子空间与投影算子相互对应，可将闭线性子空间与其对应的投影算子视为同一对象。

**例 1 (Bergman 投影)** @230

Bergman 空间 $A^2(\mathbb D)$ 是 $L^2(\mathbb D)$ 的闭子空间，其对应的投影算子 $P:L^2(M)\to L^2(M)$ 也称为 Bergman 投影。当 $f\in L^2(M)$ 时，$$ (Pf)(z)=\langle Pf,K_z\rangle=\langle f,PK_z\rangle=\langle f,K_z\rangle =\int_M K(z,w)f(w)\,\mathfrak m(dw), $$其中 $\mathfrak m(dw)$ 是二维 Lebesgue 测度，$K$ 是 Bergman 核。

#### 不变子空间 [@230]

设 $A:X\to X$ 是线性算子，$L$ 是 $X$ 的线性子空间。若 $A(L)\subseteq L$，称 $L$ 是 $A$ 的不变子空间。以下结论成立：

(1) $\{0\}$ 与 $X$ 是平凡不变子空间。

(2) $\operatorname{ran}A$ 与 $\ker A$ 是 $A$ 的不变子空间。

(4) 若 $A$ 有界，则不变子空间 $L$ 的闭包也是 $A$ 的不变子空间。

(5) 一族不变子空间 $L_i$ 张成的线性子空间 $\operatorname{span}\{L_i:i\in J\}$ 与交集 $\bigcap_{i\in J}L_i$ 也是 $A$ 的不变子空间。

(6) 设 $X$ 是 Hilbert 空间，$L$ 是其闭线性子空间，$P$ 是 $L$ 对应的投影算子而 $A$ 是有界线性算子，则 $L$ 是 $A$ 的不变子空间，当且仅当 $AP=PAP$。

(7) 在 (6) 的条件下，$L$ 同时是 $A$ 与 $A^*$ 的不变子空间，当且仅当 $AP=PA$，也当且仅当 $L$ 与 $L^\perp$ 都是 $A$ 的不变子空间。此时称 $L$ 是 $A$ 的约化子空间。

若 $L\supseteq M$，$M$ 是子空间，则 $M$ 在 $L$ 中的直交补记为$$L\ominus M=L\cap M^\perp.$$

#### 投影算子的代数运算 [@230]

设 $P,Q$ 是 Hilbert 空间 $H$ 上的两个投影算子，则：

(1) $PQ$ 是投影算子，当且仅当 $PQ=QP$；此时 $\operatorname{ran}(PQ)=\operatorname{ran}P\cap\operatorname{ran}Q$。

(2) $P+Q$ 是投影算子，当且仅当 $PQ=0$，当且仅当 $QP=0$，也当且仅当 $\operatorname{ran}P\perp\operatorname{ran}Q$。此时$$\operatorname{ran}(P+Q)=\operatorname{ran}P\oplus\operatorname{ran}Q,$$并记 $P\perp Q$。

(3) $Q-P$ 是投影算子，当且仅当 $PQ=P$，当且仅当 $QP=P$，也当且仅当 $P\leq Q$，即 $\operatorname{ran}P\subseteq\operatorname{ran}Q$。此时$$\operatorname{ran}(Q-P)=\operatorname{ran}Q\ominus\operatorname{ran}P.$$

#### 上确界与下确界 [@231]

设 $P_i$（$i\in J$）是 Hilbert 空间 $H$ 上一族投影算子，对应的投影子空间为 $L_i$。若 $P_j\leq P$ 对每个 $j\in J$ 成立，则称 $P$ 是该族投影算子的上界；若 $P_j\geq Q$ 对每个 $j\in J$ 成立，则称 $Q$ 是下界。以下结论成立：

(1) 该族有唯一最小上界 $P$，记为 $\sup_{j\in J}P_j$；其投影子空间是$$\overline{\operatorname{span}\bigcup_{i\in J}L_i}.$$

(2) 该族有唯一最大下界 $P$，记为 $\inf_{j\in J}P_j$；其投影子空间是 $\bigcap_{i\in J}L_i$。

(3) 对偶律为$$\sup_i(I-P_i)=I-\inf_iP_i,\qquad \inf_i(I-P_i)=I-\sup_iP_i.$$

(4) 若 $(P_i)$ 递增，则它强算子收敛到投影算子 $\sup_iP_i$。

(5) 若 $(P_i)$ 递减，则它强算子收敛到投影算子 $\inf_iP_i$。

(6) 若 $L_i$ 两两正交，则它们的直交和为$$ \bigoplus_{i\in J}L_i =\left\{\sum_{i\in J}x_i:x_i\in L_i,\ \sum_{i\in J}\|x_i\|^2<+\infty\right\} =\overline{\operatorname{span}\bigcup_{i\in J}L_i}. $$级数 $\sum_{j\in J}P_j$ 强算子收敛到直交和 $\bigoplus_{j\in J}L_j$ 对应的投影算子 $\sup_jP_j$。若 $E_i$ 是 $L_i$ 的规范正交基，则 $\bigcup_{i\in J}E_i$ 是直交和的规范正交基。

#### 张量积 [@231]

设 $X,Y$ 是 Hilbert 空间。它们的代数张量积记为 $\operatorname{alg}(X\otimes Y)$。其上有唯一内积满足$$\langle x_1\otimes y_1,x_2\otimes y_2\rangle=\langle x_1,x_2\rangle\langle y_1,y_2\rangle.$$将 $\operatorname{alg}(X\otimes Y)$ 完备化所得的 Hilbert 空间记为 $X\otimes Y$。此外：

(1) 若 $E,F$ 分别是 $X,Y$ 的直交系（基），则 $\{e\otimes f:e\in E,\ f\in F\}$ 是 $X\otimes Y$ 的直交系（基），且$$\dim(X\otimes Y)=\dim X\,\dim Y.$$

(2) 若 $L,M$ 分别是 $X,Y$ 的闭线性子空间，对应投影算子分别为 $P,Q$，则 $L\otimes M$ 是 $X\otimes Y$ 的闭线性子空间，对应投影算子为 $P\otimes Q$。

(3) 在酉同构意义下，$$L^2(M,\mu)\otimes L^2(N,\nu)=L^2(M\times N,\mu\otimes\nu),$$其中 $f\otimes g$ 对应于 $M\times N$ 上的函数 $(s,t)\mapsto f(s)g(t)$。

(4) $L^2(\mathbb R^n)$ 有直交基 $\{h_\alpha:\alpha\in\mathbb Z_+^n\}$，其中$$h_\alpha(x)=h_{\alpha_1}(x_1)\cdots h_{\alpha_n}(x_n).$$

#### 习题（p232–234）

**习题 1** @232

对于左右平移 $S_\pm:\ell^2\to\ell^2$（参见 §6.2 例 5），试证明 $S_+S_-=I$ 而 $S_-S_+=P$，其中 $P$ 是以 $\{x\in\ell^2\mid x_1=0\}$ 为投影子空间的投影算子。

**习题 2** @232

设 $U:X\to Y$ 是 Hilbert 空间之间有界线性算子，证明以下条件等价：

(1) $U^*U$ 为投影算子（称为 $U$ 的初始投影，其投影子空间记为 $X_0$）。

(2) $UU^*$ 为投影算子（称为 $U$ 的值域投影，其投影子空间记为 $Y_0$）。

(3) $U=UU^*U$。

(4) $U^*=U^*UU^*$。

此时称 $U$ 是部分等距。限制 $U:X_0\to Y_0$ 是酉算子。

**习题 3** @232

设 $U:X\to Y$ 是实 Hilbert 空间之间映射。以下条件等价：

(1) $U0=0$ 且 $U$ 是等距的：$\|Ux_1-Ux_2\|=\|x_1-x_2\|$ 恒成立。

(2) $U$ 保持内积：$\langle Ux_1,Ux_2\rangle=\langle x_1,x_2\rangle$。

(3) $U$ 是有界线性算子且 $U^*U=I$。此时称 $U$ 是等距算子。

**习题 4** @232

将 $\mathbb C$ 视为一维复 Hilbert 空间。令 $Uz=\bar z$，证明映射 $U:\mathbb C\to\mathbb C$ 满足习题 3 中条件 (1)，但 $U$ 不满足条件 (2)。

**习题 5** @232

设 $U:X\to Y$ 是复 Hilbert 空间之间的实线性算子。证明以下条件等价：

(1) $U$ 保持范数（$\|Ux\|=\|x\|$ 恒成立）且 $U\sqrt{-1}x=\sqrt{-1}Ux$ 恒对。

(2) $U$ 保持内积：$\langle Ux_1,Ux_2\rangle=\langle x_1,x_2\rangle$。

(3) $U$ 是有界复线性算子且 $U^*U=I$。此时称 $U$ 是等距算子。

**习题 6 (Wood 分解)** @232

设 $H$ 是 Hilbert 空间，线性算子 $V:H\to H$ 是等距的。记 $L=H\ominus V(H)$ 及 $M=\bigcap\{V^n(H)\mid n\ge1\}$，则 $H$ 有直交分解$$ H=M\oplus L\oplus V(L)\oplus V^2(L)\oplus\cdots. $$进而 $M$ 约化 $V$ 而且限制 $(V:M\to M)$ 是酉算子。

**习题 7** @232

当 $0<s,t\le1$ 且 $f\in L^2(0,1]$ 时，令$$ (V_tf)(s)=\chi_{(0,t)}(s)\frac1{\sqrt t}f\left(\frac{s}{t}\right). $$当 $g\in L^2(0,1]$ 时，令 $(W_tg)(s)=\sqrt t\,g(st)$。证明：

(1) $\|V_tf\|_2=\|f\|_2$ 且 $\|W_tg\|_2\le\|g\|_2$。

(2) $V_t:L^2(0,1]\to L^2(0,1]$ 和 $W_t:L^2(0,1]\to L^2(0,1]$ 互为共轭。

(3) $\lim_{t\to0}\|V_t^*g\|_2=0$。进而当 $0<t_0\le1$ 时，$$ \lim_{t\to t_0}\left(\|V_tf-V_{t_0}f\|_2+\|V_t^*g-V_{t_0}^*g\|_2\right)=0. $$

(4) 如果 $L^2(0,1]$ 中序列 $(f_n)$ 满足 $\sum_{n=1}^{\infty}\|f_n\|_2^2<+\infty$，证明$$ \lim_{t\to t_0}\sum_{n=1}^{\infty}\left(\|V_tf_n-V_{t_0}f_n\|_2^2+\|V_t^*f_n-V_{t_0}^*f_n\|_2^2\right)=0. $$

**习题 8** @233

设 $P_i:X\to X$（$i\in J$）是一组相互直交的非零投影算子。证明：

(1) $(c_i)_{i\in J}$ 是有界数数组时，$A=\sum_{i\in J}c_iP_i$ 是有界线性算子。

(2) $\|A\|=\sup_{i\in J}|c_i|$ 且 $\operatorname{ran}A\subseteq\bigoplus_{i\in J}L_i$，其中 $L_i$ 是 $P_i$ 的投影子空间。

(3) $A$ 可逆当且仅当 $\sum_{i\in J}P_i=I$ 且 $\inf_{i\in J}|c_i|>0$。此时求 $A^{-1}$。

以下习题 9–12 供熟悉多复变的读者参考。

**习题 9*** @233

设 $M$ 是 $\mathbb C^n$ 中有界开集，其上取 Lebesgue 测度 $m(dz)$。将 $\mathbb C^n$ 中单位开球的 Lebesgue 测度记为 $\omega$。

(1) 设 $1\le p\le+\infty$ 而 $f:M\to\mathbb C$ 是全纯函数，则$$ |f(z)|\le\frac{\|f\|_p}{(\omega d(z,\partial M)^{2n})^{1/p}}. $$

(2) 使 $\|f\|_p$ 有限的全纯函数 $f$ 全体记为 $A^p(M)$，是 Banach 空间。当 $z\in M$ 时，赋值泛函 $f\mapsto f(z)$ 是 $A^p(M)$ 上的连续线性泛函。

(3) 当 $z\in M$ 时，有 $K_z\in A^2(M)$ 使 $f\in A^2(M)$ 时 $f(z)=\langle f,K_z\rangle$。以 $A^2(M)$ 为投影子空间的投影算子 $P:L^2(M)\to L^2(M)$ 满足 $(Pg)(z)=\langle g,K_z\rangle$，$g\in L^2(M)$。

**习题 10*** @233

符号同习题 9。设可测函数 $\varphi:M\to\mathbb C$ 满足$$ \{\varphi f\mid f\in A^2(M)\}\subseteq L^2(M). $$令 $Tf=P(\varphi f)$，证明所谓的 Toeplitz 算子 $T:A^2(M)\to A^2(M)$ 是有界线性算子并且 $\|T\|\le\|\varphi\|_\infty$（注意此处 $\varphi$ 可能本性无界）。

**习题 11*** @234

对于非负整数数组 $\beta=(\beta_1,\ldots,\beta_n)$ 和全纯函数 $f:M\to\mathbb C$，记$$ (\partial^\beta f)(z)=\frac{\partial^{\beta_1+\cdots+\beta_n}f}{\partial z_1^{\beta_1}\cdots\partial z_n^{\beta_n}}(z). $$证明 Bergman 空间 $A^2(M)$ 上的线性泛函 $f\mapsto(\partial^\beta f)(a)$ 是连续的。

**习题 12*** @234

在 $\mathbb N^n$ 上取字典顺序：$\alpha<\beta$ 表示存在自然数 $k$ 使 $1\le k\le n$ 且 $i<k$ 时 $\alpha_i=\beta_i$ 而 $\alpha_k<\beta_k$。这使 $\mathbb N^n$ 成为一个良序集。设 $M$ 是 $\mathbb C^n$ 中非空有界开区域。固定点 $a\in M$，证明 Bergman 空间 $A^2(M)$ 有个规范正交基 $\{e_\alpha\mid\alpha\in\mathbb N^n\}$ 使 $\alpha<\beta$ 时，$\partial^\alpha e_\beta(a)=0$ 而 $\partial^\beta e_\beta(a)>0$。

**习题 13** @234

设 $T:H\to H$ 是复 Hilbert 空间上次正规算子——存在包含 $H$ 的 Hilbert 空间 $H'$ 及正规算子 $A:H'\to H'$ 使 $JT=AJ$。证明 $T$ 是亚正规算子：$T^*T\ge TT^*$。

**习题 14** @234

不用 Baire 纲定理证明 Hilbert 空间 $H$ 中弱有界集 $E$ 是有界的。

**习题 15** @234

不用 Baire 纲定理证明 Hilbert 空间情形的一致有界原理。

**习题 16** @234

不用 Baire 纲定理证明 Hilbert 空间情形的逆算子定理。

## 第8章 线性算子谱理论

### 8.1 正则点与谱点（p242–246）

#### §8.1 正则点与谱点

**定义 (正则点与谱点)** @242

设 $A:X\to X$ 是复线性空间 $X$ 上的线性算子。

(1) 使 $\lambda I-A$ 可逆的复数 $\lambda$ 称为 $A$ 的正则点，其全体组成 $A$ 的预解集 $\rho(A)$。命$$R(\lambda)=(\lambda I-A)^{-1},$$称为 $A$ 的预解式。

(2) 使 $\lambda I-A$ 不可逆的复数 $\lambda$ 称为 $A$ 的谱点，其全体组成 $A$ 的谱 $\sigma(A)$。命$$r(A)=\sup\{|\lambda|:\lambda\in\sigma(A)\},$$称为 $A$ 的谱半径。

(3) 若线性方程 $Ax=\lambda x$ 有非零解（即 $\lambda I-A$ 非单射），则称 $\lambda$ 为 $A$ 的特征值，非零解 $x$ 称为对应于 $\lambda$ 的特征向量。核空间 $\ker(\lambda I-A)$ 称为 $\lambda$ 对应的特征子空间，记为 $E_\lambda$。

(4) 不同特征值 $\lambda_1,\ldots,\lambda_n$ 对应的特征向量 $x_1,\ldots,x_n$ 线性无关。

复平面 $\mathbb C$ 是预解集 $\rho(A)$ 与谱 $\sigma(A)$ 的无交并。若 $X$ 维数有限，则 $A$ 的谱点只有有限个，且它们都是 $A$ 的特征值。

**例 1 (微分算子的谱)** @242

复平面上整函数全体记为 $\mathcal O(\mathbb C)$。考虑微分算子 $D:f\mapsto f'$。对任意复数 $\lambda$，命 $f_\lambda(z)=\exp(\lambda z)$，则 $Df_\lambda=\lambda f_\lambda$，所以每个复数都是 $D$ 的特征值。

更一般地，任意复平面子集 $M$ 都可作为某个线性算子的谱：令 $X=\operatorname{span}\{f_\lambda:\lambda\in M\}$，将 $D$ 视为 $X$ 上的线性算子，则其特征值全体为 $M$。又如，在复函数全体 $\mathbb C^M$ 上定义 $(Af)(z)=zf(z)$，则 $\lambda$ 是 $A$ 的特征值当且仅当 $\lambda\in M$。

**例 2 (乘法算子的谱与本性值域)** @243

设 $1\leq p\leq+\infty$，$(M,\mu)$ 是全 $\sigma$-有限测度空间，$\varphi$ 是本性有界函数，考虑乘法算子$$m_\varphi:L^p(M,\mu)\to L^p(M,\mu),\qquad m_\varphi f=\varphi f.$$则：

(1) $\lambda$ 是 $m_\varphi$ 的正则点当且仅当有 $r>0$ 使 $\mu(|\varphi-\lambda|<r)=0$。

(2) $\lambda$ 是 $m_\varphi$ 的谱点当且仅当对所有 $r>0$，$\mu(|\varphi-\lambda|<r)>0$。

(3) $\lambda$ 是 $m_\varphi$ 的特征值当且仅当 $\mu(\varphi=\lambda)>0$。

设 $(M,\mu)$ 是测度空间而 $Y$ 是可分度量空间。对于 $f:M\to Y$，定义$$\operatorname{essran} f=\{y\in Y:\forall r>0,\ \mu^*(f^{-1}O(y,r))>0\}.$$称它为 $f$ 的本性值域。它是 $Y$ 的闭集，且 $\operatorname{essran}f\subseteq\overline{\operatorname{ran}f}$。此外：

(1) 本性值域是使 $\mu^*(f^{-1}(Y\setminus E))=0$ 的最小闭集 $E$。

(2) $f$ 与一个常值映射几乎处处相等，当且仅当 $\operatorname{essran}f$ 是单点集。

(3) 当 $Y=\mathbb C$ 且 $f$ 可测时，$\|f\|_\infty=\sup\{|z|:z\in\operatorname{essran}f\}$。

(4) 乘法算子 $m_\varphi:L^p(M,\mu)\to L^p(M,\mu)$ 的谱是 $\operatorname{essran}\varphi$。

连续函数 $f:[a,b]\to\mathbb C$ 关于 Lebesgue 测度的本性值域是其值域；连续函数 $f:\mathbb T\to\mathbb C$ 关于弧长测度的本性值域也是其值域。因此，乘法算子 $U:L^2(\mathbb T)\to L^2(\mathbb T)$，$(Uf)(z)=zf(z)$，的谱为 $\mathbb T$。

**例 3 (酉、自伴、正及投影算子的谱)** @244

设 $A:H\to H$ 是复 Hilbert 空间 $H$ 上的有界线性算子，则：

(1) 若 $A$ 是酉算子，则 $\sigma(A)\subseteq\mathbb T$。

(2) 若 $A$ 是自伴算子，则 $\sigma(A)\subseteq[-\|A\|,\|A\|]$。

(3) 若 $A$ 是正算子，则 $\sigma(A)\subseteq[0,\|A\|]$。

(4) 若 $A$ 是投影算子，则 $\sigma(A)\subseteq\{0,1\}$；且 $\sigma(A)=\{0,1\}$ 当且仅当 $A\ne0$ 且 $A\ne I$。

**定理 1 (相似算子的谱)** @244

设线性算子 $A:X\to X$ 与 $B:Y\to Y$ 相似，即存在线性同构 $U:X\to Y$ 使 $UAU^{-1}=B$，则 $A$ 与 $B$ 有相同的谱点与相同的特征值。

**定义 (代数中元素的谱)** @244

设 $A$ 是有单位元的复代数，任取 $x\in A$。使 $\lambda-x$ 可逆的复数 $\lambda$ 称为 $x$ 的正则点，其全体 $\rho(x)$ 称为 $x$ 的预解集。命 $R(\lambda)=(\lambda-x)^{-1}$，称为 $x$ 的预解式。

使 $\lambda-x$ 不可逆的复数 $\lambda$ 称为 $x$ 的谱点，其全体 $\sigma(x)$ 称为 $x$ 的谱。命 $r(x)=\sup\{|\lambda|:\lambda\in\sigma(x)\}$，称为 $x$ 的谱半径。若 $x$ 与 $y$ 相似，即存在可逆元 $z$ 使 $zxz^{-1}=y$，则 $\sigma(x)=\sigma(y)$。

**定理 1 (Gelfand 谱半径公式)** @245

有单位元的复 Banach 代数 $A$ 中任意元素 $x$ 的谱 $\sigma(x)$ 是复平面上的非空紧集，且$$r(x)=\lim_{n\to\infty}\|x^n\|^{1/n}.$$

**例 4 (乘法算子的谱)** @245

设 $X$ 为紧空间且 $f\in C(X)$。在 $C(X)$ 上定义乘法算子 $m_f:g\mapsto fg$，则$$\sigma(m_f)=f(X).$$

**例 5 (自伴算子的谱半径)** @245

若 $A$ 是自伴算子，则其谱半径 $r(A)=\|A\|$。

**例 6 (Bergman 空间乘法算子的谱与幂零算子)** @245

设 $M$ 是复平面上有界开集，$\varphi$ 是 $M$ 上有界全纯函数。乘法算子 $m_\varphi:A^2(M)\to A^2(M)$ 的谱为$$\sigma(m_\varphi)=\overline{\varphi(M)}.$$

使 $\lim_{n\to\infty}\|x^n\|^{1/n}=0$ 的 $x$ 称为广义幂零元，它只以 $0$ 为谱点。例如积分算子 $V:C[0,1]\to C[0,1]$，$$ (Vf)(x)=\int_0^xf(t)\,dt,\qquad0\leq x\leq1,$$是广义幂零算子；事实上 $\|V^n\|\leq1/n!$。

**定理 2 (Gelfand–Mazur)** @245

可除复 Banach 代数与复数域等距同构。

**定理 3 (交换 Banach 代数中的谱与特征)** @246

设 $A$ 是有单位元的交换复 Banach 代数。任取 $x\in A$ 与 $\lambda\in\mathbb C$，则 $\lambda$ 是 $x$ 的谱点当且仅当有特征 $\varphi:A\to\mathbb C$ 使 $\varphi(x)=\lambda$。

**定理 4 (Šilov)** @246

设 $A$ 是 Banach 代数 $B$ 的闭子代数，并且它们有相同的单位元。当 $x\in A$ 时，$$\partial\sigma_A(x)\subseteq\partial\sigma_B(x).$$

#### 习题（p246–248）

**习题 1** @246

设 $A:l^0\to l^0$ 是对角算子，即存在复数列 $(a_n)$ 使恒有$$ A(x_1,x_2,\ldots)=(a_1x_1,a_2x_2,\ldots). $$称复数列 $(a_n)$ 是 $A$ 的对角线。证明：

(1) 对角算子的线性组合和复合都是对角算子。

(2) 对角算子 $A$ 是恒等算子当且仅当其对角线都是 $1$。

(3) 对角算子 $A$ 可逆当且仅当其对角线无零点，此时 $A^{-1}$ 是对角算子。

(4) 对角算子 $A$ 的谱点与特征值恰是 $A$ 的对角线中的数。

**习题 2** @246

设 $A:l^2\to l^2$ 是对角算子，即存在复数列 $(a_n)$ 使恒有$$ A(x_1,x_2,\ldots)=(a_1x_1,a_2x_2,\ldots), $$则 $(a_n)$ 是有界数列且 $\|A\|=\sup_{n\ge1}|a_n|$。称 $(a_n)$ 是 $A$ 的对角线。证明：

(1) 对角算子的线性组合和复合都是对角算子。

(2) 对角算子 $A$ 是恒等算子当且仅当其对角线都是 $1$。

(3) 对角算子 $A$ 可逆当且仅当其对角线下有界，此时 $A^{-1}$ 是对角算子。

(4) 求对角算子 $A$ 的谱点和特征值。

**习题 3** @246

设 $H$ 是 Hilbert 空间而 $A:H\to H$ 是有界线性算子。如果 $H$ 有个规范正交基 $\{e_i\mid i\in J\}$ 使每个 $e_i$ 都是 $A$ 的特征向量，则称 $A$ 是可对角化的算子。设 $Ae_i=a_i e_i$。证明：

(1) $(a_i)$ 是有界数组且 $\|A\|=\sup_{i\in J}|a_i|$。

(2) $A$ 可逆当且仅当 $\inf_{i\in J}|a_i|>0$。此时 $A^{-1}$ 也是可对角化算子。

(3) $\lambda$ 是 $A$ 的特征值当且仅当有 $i$ 使 $\lambda=a_i$。

(4) $\lambda$ 是 $A$ 的谱点当且仅当 $\lambda$ 是集合 $\{a_i\mid i\in J\}$ 的聚点。

**习题 4** @247

设 $X$ 是 Euclid 空间 $\mathbb R^n$ 的 Lebesgue 可测集并在其上取 Lebesgue 测度 $m$。当 $x\in X$ 时，命$$ O(x,r)=\{y\in X:|y-x|<r\}. $$作 $\mathbb R^n$ 的子集$$ \overline X^e=\{x\in\mathbb R^n\mid \forall r>0:m(O(x,r))>0\}. $$这称为 $X$ 的本性闭包（参见 §2.2 习题 20）。下设 $X\subset\overline X^e$，证明：

(1) 使 $\bar f=0$ 的连续函数 $f:X\to\mathbb C$ 满足 $f\equiv0$。

(2) 使 $\bar g\le\bar h$ 的下半连续函数 $g:X\to\overline{\mathbb R}$ 和上半连续函数 $h:X\to\overline{\mathbb R}$ 满足$$ g(x)\le h(x),\qquad x\in X. $$

(3) 当 $f$ 是 $X$ 上的连续函数时，$\operatorname{essran}f=\overline{\operatorname{ran}f}$。

(4) 当 $f$ 是 $X$ 上的连续函数时，$$ \|f\|_\infty=\sup\{|f(x)|:x\in X\}. $$

**习题 5** @247

设 $\varphi:[0,1]\to\mathbb C$ 是连续函数，求乘法算子 $m_\varphi:C[0,1]\to C[0,1]$ 的谱点与特征值。

**习题 6** @247

求左移算子 $S_+:l^2\to l^2$ 的谱点与特征值。

**习题 7** @247

设 $\lambda_1,\ldots,\lambda_n$ 是线性算子 $A:X\to X$ 的互异特征值，$x_1,\ldots,x_n$ 是它们对应的特征向量。证明 $x_1,\ldots,x_n$ 线性无关。

**习题 8** @247

令$$ S(\ldots,x_{-1},[x_0],x_1,\ldots)=(\ldots,x_{-2},[x_{-1}],x_0,\ldots) $$（方括号所在的项为第零项），证明平移算子 $S:l^2(\mathbb Z)\to l^2(\mathbb Z)$ 是酉算子。求 $S$ 的谱。

**习题 9 (Jacobson)** @247

设 $A$ 是有单位的代数，对于 $x,y\in A$ 及非零数 $\lambda$，则 $\lambda-xy$ 可逆当且仅当 $\lambda-yx$ 可逆。换言之，$$ \rho(xy)\setminus\{0\}=\rho(yx)\setminus\{0\},\qquad \sigma(xy)\setminus\{0\}=\sigma(yx)\setminus\{0\}, $$从而 $r(xy)=r(yx)$。

**习题 10** @247

构造两个有界线性算子 $S$ 与 $T$ 使 $ST$ 与 $TS$ 的谱不同。

**习题 11** @247

设 $A$ 是有单位的复 Banach 代数，证明 $x,y\in A$ 时 $xy-yx\ne1$。

**习题 12** @247

（Reid 不等式）设 $A$ 和 $B$ 是 Hilbert 空间 $H$ 上有界线性算子，设 $A$ 是正算子而 $AB$ 是自伴算子，则 $x\in H$ 时，$$ |\langle ABx,x\rangle|\le r(B)\langle Ax,x\rangle. $$

**习题 13*** @248

设 $A$ 是有单位的复 Banach 代数。证明谱作为 $A$ 上多值函数上半连续：当 $V$ 是复平面上开集时，$$ \sigma^{-1}(V):=\{x\in A\mid\sigma(x)\subset V\} $$是 $A$ 中开集。

**习题 14*** @248

设 $A$ 是有单位的复 Banach 代数，证明谱半径作为函数 $r:A\to\mathbb R$ 上半连续。

**习题 15** @248

设 $A$ 是有单位的复 Banach 代数。如果有正实数 $c$ 使 $x,y\in A$ 时$$ \|x\|\|y\|\le c\|xy\|, $$证明 $A$ 与 $\mathbb C$ 等距同构。

**习题 16** @248

证明 Bergman 空间 $A^2(\mathbb D)$ 上乘法算子 $m_z$ 没有特征值。

**习题 17** @248

证明：对任何有理数 $r$，成立 $f(x)\equiv f(x+r)$ 的 Lebesgue 可测函数 $f:\mathbb R\to\mathbb C$ 与一个常数函数几乎处处相等。

**习题 18 (P. R. Halmos, A. L. Shields)** @248

Hilbert 空间 $X$ 上有界线性算子 $A$ 与一个函数 Hilbert 空间上乘法算子酉等价当且仅当 $A^*$ 的全体特征向量张成的线性子空间稠于 $X$。

**习题 19** @248

求函数 $f:\mathbb N\to\mathbb C$ 关于一维 Lebesgue 测度的本性值域。

**习题 20** @248

设 $x$ 和 $y$ 是有单位元的复 Banach 代数 $A$ 中两个交换元素，证明：$$ r(x+y)\le r(x)+r(y). $$

**习题 21** @248

当 $a\in l^1(\mathbb N)$ 且复数 $z$ 使 $|z|\le1$ 时，命$$ f(z)=\sum_{n\ge0}a_nz^n. $$证明 $a$ 在 $l^1(\mathbb N)$ 中可逆当且仅当 $f$ 无零点。此时有 $b\in l^1(\mathbb N)$ 使$$ 1/f(z)=\sum_n b_nz^n. $$

**习题 22** @248

设 $A$ 是线性空间 $X$ 上线性算子。如果 $\lambda$ 是 $A^n$ 的特征值，证明 $\lambda$ 的 $n$ 次方根中至少有一个是 $A$ 的特征值。

**习题 23** @248

设 $X$ 是复 Banach 空间而 $A:X\to X$ 是有界线性算子。如果 $\lambda\ne\mu$，证明 $A$ 相应于 $\lambda$ 的特征向量 $x$ 与 $A^*$ 相应于 $\mu$ 的特征向量 $f$ 正交：$f(x)=0$。

**习题 24** @248

设 $H$ 是复 Hilbert 空间而 $A:X\to X$ 是有界线性算子。如果 $\lambda\ne\overline\mu$，证明 $A$ 相应于 $\lambda$ 的特征向量 $x$ 与 $A^*$ 相应于 $\mu$ 的特征向量 $y$ 直交：$\langle x,y\rangle=0$。

### 8.4 无界线性算子（p262–269）

#### §8.4 无界线性算子

**定义 (闭算子)** @262

设 $A:X\rightharpoonup Y$ 是从线性空间 $X$ 到 $Y$ 的映射，定义域为 $\operatorname{dom}A\subseteq X$，图像为$$ \operatorname{gr}A=\{(x,Ax):x\in\operatorname{dom}A\}\subseteq X\times Y. $$称 $A$ 为闭算子，如果 $\operatorname{gr}A$ 是 $X\times Y$ 中的闭集。等价地，若 $x_n\in\operatorname{dom}A$、$x_n\to x$ 且 $Ax_n\to y$，则 $x\in\operatorname{dom}A$ 且 $Ax=y$。此定义不要求 $\operatorname{dom}A$ 是全空间。

**例 1 (闭而无界的微分算子)** @262

令 $D:C[0,1]\rightharpoonup C[0,1]$，$\operatorname{dom}D=C^1[0,1]$，且 $Df=f'$。则 $D$ 是闭算子，且其定义域在 $C[0,1]$ 中稠密。

**命题 (算子图像的刻画)** @262

令 $W$ 是 $X\times Y$ 的非空子集。记 $W_x=\{y:(x,y)\in W\}$、$W^y=\{x:(x,y)\in W\}$。则：

(1) 存在映射 $A:X\rightharpoonup Y$ 使 $W=\operatorname{gr}A$，当且仅当每个 $W_x$ 都是单点集或空集。此时 $\operatorname{dom}A=\{x:W_x\ne\varnothing\}$，$\operatorname{ran}A=\{y:W^y\ne\varnothing\}$。

(2) 存在线性算子 $A:X\rightharpoonup Y$ 使 $W=\operatorname{gr}A$，当且仅当 $W$ 是线性子空间且不含形如 $(0,y)$ 的非零向量。此时 $\ker A=W^0$。

(3) 线性算子 $B$ 是 $A$ 的扩张，当且仅当 $\operatorname{gr}A\subseteq\operatorname{gr}B$，记作 $A\subseteq B$。

(4) 若 $B$ 是 $A$ 的闭扩张，则 $\overline{\operatorname{gr}A}\subseteq\operatorname{gr}B$。若 $\overline{\operatorname{gr}A}$ 是某个映射的图像，则该映射是 $A$ 的最小闭扩张，记作 $\overline A$。

(5) 若线性算子 $A$ 有最小闭扩张，则 $\overline A$ 也是线性算子；但 $A$ 的一般闭扩张不一定是线性算子。

**定义 (稠定算子与共轭算子)** @262

若 $\operatorname{dom}A$ 在线性空间 $X$ 中稠密，称 $A:X\rightharpoonup Y$ 为稠定算子。设 $A:X\rightharpoonup Y$ 是 Hilbert 空间之间的稠定算子。令$$ E=\{y\in Y:x\mapsto\langle Ax,y\rangle\text{ 在 }\operatorname{dom}A\text{ 上连续}\}. $$对每个 $y\in E$，存在唯一 $A^*y\in X$ 使 $\langle Ax,y\rangle=\langle x,A^*y\rangle$ 对所有 $x\in\operatorname{dom}A$ 成立。称 $A^*:Y\rightharpoonup X$ 为 $A$ 的共轭算子。它是闭算子，且$$ Y=\ker A^*\oplus\overline{\operatorname{ran}A}. $$

**定理 1 (共轭算子的刻画)** @263

设 $A:X\rightharpoonup Y$ 是 Hilbert 空间之间的线性算子。$A$ 稠定，当且仅当存在唯一线性算子 $A^*:Y\rightharpoonup X$ 满足：

(1) 有正交分解 $Y\times X=\operatorname{gr}A^*\oplus\overline{\operatorname{rg}A}$，等价地，$X\times Y=\operatorname{rg}A^*\oplus\overline{\operatorname{gr}A}$，其中$$ \operatorname{rg}A=\{(-Ax,x):x\in\operatorname{dom}A\}. $$

(2)$$ \operatorname{dom}A^*=\{y\in Y:\exists c\ge0,\ |\langle Ax,y\rangle|\le c\|x\|\text{ 对所有 }x\in\operatorname{dom}A\}, $$且 $\langle Ax,y\rangle=\langle x,A^*y\rangle$ 对 $x\in\operatorname{dom}A$、$y\in\operatorname{dom}A^*$ 成立。

**例 2 (乘法算子的共轭)** @263

在 $L^2(\mathbb R)$ 上令$$ (Af)(t)=tf(t),\qquad \operatorname{dom}A=\{f\in L^2(\mathbb R):tf(t)\in L^2(\mathbb R)\}. $$则 $A$ 是稠定的无界闭算子，且 $A^*=A$。

**定理 2 (共轭算子的性质)** @263

设 $A:X\rightharpoonup Y$ 是复 Hilbert 空间之间的稠定算子。

(1) $A^*$ 稠定，当且仅当 $A$ 有闭扩张；此时 $A^{**}=\overline A$ 且 $A^{***}=A^*$。

(2) $A$ 是闭算子，当且仅当 $A^*$ 稠定且 $A^{**}=A$。

(3) $A$ 是闭算子时，$A$ 有界当且仅当 $\operatorname{dom}A=X$。

若 $A$ 单射，以 $A^{-1}:Y\rightharpoonup X$ 表示定义域为 $\operatorname{ran}A$ 且满足 $A^{-1}(Ax)=x$ 的算子，则 $\operatorname{gr}A^{-1}=\operatorname{rg}A$，并且 $\operatorname{rg}A^{-1}=\operatorname{gr}(-A)$。若 $A$ 是稠定算子，则 $A^{-1}$ 稠定当且仅当 $\operatorname{ran}A$ 稠密。

**定理 3 (闭算子的有界逆)** @263

稠定算子 $A:X\rightharpoonup Y$ 是闭算子且有界可逆，当且仅当存在唯一有界线性算子 $B:Y\to X$ 使 $BA\subseteq I$ 且 $AB=I$。此时 $B=A^{-1}$，称为 $A$ 的有界逆。

**命题 (共轭算子的代数性质)** @263

设 $A:X\rightharpoonup Y$、$B:Y\rightharpoonup Z$ 是稠定算子，且 $BA$ 稠定。复合算子的定义域为 $\operatorname{dom}(BA)=A^{-1}(\operatorname{dom}B)$。若 $BA$ 与 $B$ 都是稠定算子，则 $A$ 稠定且 $A^*B^*\subseteq(BA)^*$。

对标量 $\lambda$，$\lambda A$ 与 $A$ 定义域相同；若 $A$ 稠定，则 $(\lambda A)^*=\overline\lambda A^*$。$A_1\pm A_2$ 定义在共同定义域上；若它们稠定，则 $A_1^*\pm A_2^*\subseteq(A_1\pm A_2)^*$。

**例 3 (微分算子与 Fourier 变换)** @264

在 $L^2(\mathbb R)$ 上定义 $D f=f'/(2\pi i)$，初始定义域为 $C_c^\infty(\mathbb R)$。令 $F:L^2(\mathbb R)\to L^2(\mathbb R)$ 为 Fourier 酉算子，并令 $(Af)(x)=xf(x)$，其中 $A$ 如例2。则 $D\subseteq D^*$，且$$ D^*=F^*AF. $$因此 $D^*$ 是自伴算子。一般地，$A^*$ 自伴当且仅当 $\overline A=A^{**}$；此时称 $A$ 为本质自伴算子。

**定理 4 (稠定闭正规算子)** @264

设 $A:X\rightharpoonup Y$ 是稠定闭正规算子，则：

(1) $A^*A$ 是自伴算子，且 $I+A^*A:X\to X$ 是逆有界正算子。

(2) $AA^*$ 是自伴算子，且 $I+AA^*:Y\to Y$ 是逆有界正算子。

(3) $\operatorname{gr}A$ 有稠密子空间 $L=\{(x,Ax):x\in\operatorname{dom}A^*A\}$。

(4) 若 $A$ 与 $A^*$ 都单射，则 $A^{-1}$ 与 $(A^*)^{-1}$ 都是稠定闭算子，且 $(A^*)^{-1}=(A^{-1})^*$。

闭算子 $A:H\rightharpoonup H$ 正规，当且仅当 $A^*A=AA^*$；此时 $A^*$ 也正规，$\operatorname{dom}A=\operatorname{dom}A^*$ 且 $\|Ax\|=\|A^*x\|$。

**定理 5 (正交正规算子族的和)** @264

设 $(A_i:H\rightharpoonup H)_{i\in J}$ 是一族有界正规算子，且 $i\ne j$ 时 $A_i^*A_j=A_iA_j^*=0$。令$$ L=\left\{x\in H:\sum_{i\in J}\|A_ix\|^2<+\infty\right\},\qquad Ax=\sum_{i\in J}A_ix\quad(x\in L). $$则 $A:H\rightharpoonup H$ 是正规算子，且对 $x\in L$ 有 $A^*x=\sum_{i\in J}A_i^*x$。此外，$$ \operatorname{dom}A^*A=\left\{x:\sum_{i\in J}\|A_i^*A_ix\|^2<+\infty\right\},\qquad A^*Ax=\sum_{i\in J}A_i^*A_ix. $$

**例 4 (乘法算子是正规算子)** @265

设 $(M,\mu)$ 是全 $\sigma$-有限测度空间，$\varphi$ 是可测函数。令$$ L=\{f\in L^2(M,\mu):\varphi f\in L^2(M,\mu)\},\qquad m_\varphi f=\varphi f. $$则 $m_\varphi:L^2(M,\mu)\rightharpoonup L^2(M,\mu)$ 是正规算子，且 $m_\varphi^*=m_{\overline\varphi}$。

**例 5 (Fourier 变换下的微分算子)** @265

令 $D:L^2(\mathbb R^n)\rightharpoonup L^2(\mathbb R^n)$ 在 $C_c^\infty(\mathbb R^n)$ 上由$$ D f=\left(\frac{\partial^\alpha f}{(2\pi i)^{|\alpha|}}\right)_{|\alpha|\le m} $$定义。令 $A$ 为在相应乘积 Hilbert 空间上的乘法算子 $(Af)(x)=x^\alpha f(x)$。则 $D\subseteq D^*$，$D^*$ 是自伴算子，故 $D$ 本质自伴。

**例 6 (非自伴的微分算子)** @265

在 $L^2(0,1)$ 上令 $D f=i f'$，初始定义域为 $C_c^\infty(0,1)$。则 $D\subseteq D^*$，但 $\overline D\ne D^*$，所以 $D$ 不是本质自伴算子。

**定义 (对称与自伴算子)** @265

稠定算子 $A:H\rightharpoonup H$ 称为对称算子，如果 $A\subseteq A^*$，等价地，对任意 $x,y\in\operatorname{dom}A$，有 $\langle Ax,y\rangle=\langle x,Ay\rangle$。若 $A=A^*$，称 $A$ 为自伴算子；若 $\overline A=A^*$，称 $A$ 为本质自伴算子。

**定理 (Cayley 变换)** @266

设 $H$ 是复 Hilbert 空间，$A:H\rightharpoonup H$ 是线性算子，$U:\operatorname{ran}(A+iI)\to\operatorname{ran}(A-iI)$ 是线性算子。以下条件等价：

(1) $A$ 是对称算子且 $U=(A-iI)(A+iI)^{-1}$。

(2) $U$ 是等距映射，$\overline{\operatorname{ran}(I-U)}=H$，且 $A=i(I+U)(I-U)^{-1}$。

此时称 $A$ 与 $U$ 互为 Cayley 变换。令$$ m_+=\dim(\operatorname{ran}(A+iI))^\perp,\qquad m_-=\dim(\operatorname{ran}(A-iI))^\perp, $$称 $(m_+,m_-)$ 为 $A$ 的亏指数。并且：

(3) $A$ 闭，当且仅当 $U$ 的定义域和值域都是闭的。

(4) $A$ 自伴，当且仅当 $U:H\to H$ 是酉算子。

(5) $A$ 有界且自伴，当且仅当 $I-U:H\to H$ 可逆。

(6) $A$ 有自伴扩张，当且仅当 $m_+=m_-$。

(7) $\overline A$ 与 $\overline U$ 互为 Cayley 变换。

**定义 (预解集与谱)** @266

设 $A:H\rightharpoonup H$ 是复 Hilbert 空间上的稠定算子。使 $\lambda I-A$ 有有界逆的复数 $\lambda$ 称为 $A$ 的正则点，其全体 $\rho(A)$ 称为预解集；其补集 $\sigma(A)$ 称为 $A$ 的谱。使 $Ax=\lambda x$ 有非零解的 $\lambda$ 称为特征值，相应的非零解称为特征向量，$\ker(\lambda I-A)$ 称为特征子空间。$\rho(A)$ 是开集，$\sigma(A)$ 是非空闭集。若 $\operatorname{dom}A=H$ 且 $A$ 有界，$\lambda I-A$ 可逆时其逆有界。

**定理 6 (自伴算子的谱与 Cayley 变换)** @266

复数 $\lambda$ 是自伴算子 $A:H\rightharpoonup H$ 的谱点，当且仅当$$ \frac{\lambda-i}{\lambda+i} $$是 $A$ 的 Cayley 变换 $U:H\to H$ 的非 $1$ 谱点。此时 $\lambda$ 是实数。

**例 7 (微分算子的谱)** @266

例2中的乘法算子 $A$ 与例3中的微分算子 $D$ 的谱都是 $\mathbb R$。它们的 Cayley 变换的谱为$$ \overline{\left\{\frac{t-i}{t+i}:t\in\mathbb R\right\}}=\mathbb T. $$

#### 习题（p267–269）

**习题 1** @267

设 $X$ 和 $Y_1,\ldots,Y_n$ 都是度量空间。如果 $A_i:X\rightharpoonup Y_i$ 是闭算子且它们的定义域有公共交点，证明 $A:X\rightharpoonup Y_1\times\cdots\times Y_n$ 是闭算子，其中$$ \forall x\in\bigcap_{i=1}^n\operatorname{dom}A_i:\quad Ax=(A_1x,\ldots,A_nx). $$

**习题 2*** @267

作稠定算子$$ A:L^2(\mathbb R^n)\rightharpoonup\bigoplus_{|\alpha|\le m}L^2(\mathbb R^n) $$使 $\operatorname{dom}A=C_c^\infty(\mathbb R^n)$ 且当 $f\in C_c^\infty(\mathbb R^n)$ 时$$ Af=(\partial^\alpha f/(\sqrt{-1})^{|\alpha|})_{|\alpha|\le m}. $$试证明 $A$ 有闭扩张，其最小闭扩张的定义域记为 $W^m$ 并在 $W^m$ 上规定内积$$ \langle f,g\rangle_m=\langle Af,Ag\rangle. $$这使 $W^m$ 成为 Hilbert 空间，称为 Sobolev 空间。

**习题 3** @267

设 $A$ 是自伴算子而 $B$ 为 $A$ 的对称扩张，证明 $A=B$。

**习题 4** @267

设 $\{e_i\}$ 是 Hilbert 空间 $H$ 的规范直交基。对于复数簇 $(a_i)$，命$$ L=\{x\in H\mid \sum_{i\in J}|a_i\langle x,e_i\rangle|^2<+\infty\}. $$当 $x\in L$ 时，命 $Ax=\sum_i a_i\langle x,e_i\rangle$。证明：

(1) $A$ 是稠定的正规算子，称 $A$ 可对角化。

(2) $0$ 是 $A$ 的正规点当且仅当 $\inf_{i\in J}|a_i|>0$。

(3) $\lambda$ 是 $A$ 的特征值当且仅当有 $i$ 使 $\lambda=a_i$。

(4) 当 $a_i$（$i\in J$）互异时，$a_i$ 的特征子空间是一维的。

**习题 5** @267

设 $A:H\rightharpoonup H$ 是稠定闭算子，证明 $\lambda$ 是 $A$ 的正规点当且仅当 $\lambda I-A:\operatorname{dom}A\to H$ 可逆当且仅当 $\overline\lambda$ 是 $A^*$ 的正规点。

**习题 6** @267

设 $A:H\rightharpoonup H$ 是对称算子，$a$ 和 $b$ 是实数而 $c=a+\sqrt{-1}b$。证明：

(1)$$ \|cx-Ax\|^2=\|ax-Ax\|^2+b^2\|x\|^2. $$

(2) $A$ 是闭算子且 $b\ne0$ 时，$A-cI$ 有闭值域。

(3) 对称算子 $A:H\rightharpoonup H$ 的最小闭扩张是对称算子。

**习题 7** @267

设 $A:H\rightharpoonup H$ 是单的对称闭算子，证明 $A^{-1}$ 是有界自伴算子（从而 $A$ 是自伴算子）。

**习题 8** @268

设 $A:H\rightharpoonup H$ 是复 Hilbert 空间上稠定算子。

(1) $A$ 逆有界时，证明存在 $r>0$ 使 $\|B\|<r$ 时，$A+B$ 逆有界且$$ (A+B)^{-1}=\sum_{n=1}^{\infty}(-A^{-1}B)^nA^{-1}. $$

(2) $\rho(A)$ 是开集，它非空时证明 $A$ 的预解式 $R$ 是 $\rho(A)$ 上的全纯函数。

(3) 构造一个稠定闭算子使其谱为空集。

**习题 9** @268

设 $A:H\rightharpoonup H$ 是对称闭算子，证明 $\dim\ker(A^*-cI)$ 在 $\operatorname{Im}c>0$ 和 $\operatorname{Im}c<0$ 时分别是常值的。

**习题 10** @268

证明对称闭算子 $A:H\rightharpoonup H$ 的谱有且仅有以下 4 种可能：

(1) $\sigma(A)=\mathbb C$。

(2) $\sigma(A)=\{\lambda\in\mathbb C\mid\operatorname{Im}\lambda\ge0\}$。

(3) $\sigma(A)\subseteq\mathbb R$。

(4) $\sigma(A)=\{\lambda\in\mathbb C\mid\operatorname{Im}\lambda\le0\}$。

**习题 11** @268

设 $H$ 是 Hilbert 空间而 $A:H\rightharpoonup H$ 是对称闭算子，证明 (1) $A$ 是自伴算子当且仅当 (2) $\sigma(A)\subseteq\mathbb R$ 当且仅当 (3) $A^*\pm\sqrt{-1}I$ 都是单射。

**习题 12** @268

设对称闭算子 $A:H\rightharpoonup H$ 的谱不包含 $\mathbb R$，证明 $A$ 是自伴算子。

**习题 13** @268

对称算子的特征值都是实数且不同特征值对应的特征向量直交。

**习题 14** @268

陈述稠定闭算子的极分解。

**习题 15** @268

证明正规的对称算子 $A:X\rightharpoonup X$ 是自伴的。

**习题 16 (Lindsay)** @268

找个稠定算子 $A:l^2\rightharpoonup l^2$ 使 $\operatorname{gr}A$ 在 $l^2\times l^2$ 中稠密。此时 $A^*$ 有什么特征？

**习题 17** @268

当 $f\in L^2[0,1]$ 时，命 $(Af)(t)=tf(t)$。使导函数平方可积的绝对连续函数 $f:[0,1]\to\mathbb C$ 全体记为 $L$，对这样的 $f$ 命 $Df=f'$。试说明$$ D:L^2[0,1]\rightharpoonup L^2[0,1] $$是稠定算子且 $DA-AD\subset I$。

**习题 18** @268

证明 $L^2(\mathbb R)$ 有个规范直交基 $\{h_n\mid n=0,1,2,\ldots\}$，其中$$ h_n(x)=\frac{\sqrt[4]{2}\exp(\pi x^2)(\exp(-2\pi x^2))^{(n)}}{\sqrt{(4\pi)^n n!}}. $$

**习题 19** @269

设 $X$ 和 $Y$ 是内积空间而 $A:X\to Y$ 和 $B:Y\to X$ 是映射使$$ \langle Ax,y\rangle=\langle x,By\rangle,\qquad x\in X,\ y\in Y. $$称 $A$ 和 $B$ 互为形式共轭，记 $B=A^\#$. 说明 $A$ 和 $B$ 都是闭线性算子。

**习题 20** @269

以 $S$ 表示 Schwartz 空间 $S(\mathbb R)$，它作为 $L^2(\mathbb R)$ 的子空间而成为内积空间。设 $F:S\to S$ 是 Fourier 变换：$$ (Ff)(x)=\int_{\mathbb R}\exp(-2\pi\sqrt{-1}xy)f(y)\,dy. $$命$$ (Df)(x)=\sqrt{-1}f'(x),\qquad (Mf)(x)=xf(x), $$又命$$ (Af)(x)=-f''(x)+4\pi^2x^2f(x),\qquad (Bf)(x)=2\pi xf(x)+f'(x). $$这得 $S$ 上的微分算子 $D,M,B,A$（将 $M$ 视为零阶微分算子）。

(1) 证明 $DM-MD=\sqrt{-1}I$，$DF=2\pi FM$ 且 $FD=-2\pi MF$。

(2) 求 $D^\#,M^\#,B^\#$ 并证 $A=B^\#B+2\pi I$ 且 $BB^\#-B^\#B=4\pi I$。

(3) 习题 18 中的 $h_n$ 满足 $Ah_n=(4n\pi+2\pi)h_n$。

(4) Fourier 变换 $F$ 与算子 $A$ 可交换：$FA=AF$。

**习题 21** @269

符号同习题 20，但将 $D,M,A,B$ 视为 $L^2(\mathbb R)$ 上的稠定算子。

(1) 说明 $A$ 和 $B$ 有闭延拓，将它们的闭延拓记为 $A_0$ 和 $B_0$。

(2) 说明 $A_0=B_0^*B_0+2\pi I$ 且 $B_0B_0^*=B_0^*B_0+4\pi I$。

(3) 证明 $A_0$ 是可对角化的算子（提示：参考习题 4、习题 18 和习题 20）。

(4) 证明 $A_0$ 是满的正算子且 $A_0^{-1}:L^2(\mathbb R)\to L^2(\mathbb R)$ 是紧算子并求其谱。

(5) 证明 Fourier 变换 $F$ 与算子 $A_0$ 可交换：$FA_0=A_0F$。

(6) 习题 18 中的 $h_n$ 满足 $Fh_n=\sqrt{-1}^{\,n}h_n$。

**习题 22*** @269

设 $X$ 和 $Y_i:i\in J$ 都是拓扑空间。如果闭算子簇 $A_i:X\rightharpoonup Y_i$ 的公共定义域非空，证明 $A:X\rightharpoonup\prod_{i\in J}Y_i$ 是闭算子，其中$$ \forall x\in\bigcap_{i\in J}\operatorname{dom}A_i:\quad Ax=(A_ix)_{i\in J}. $$

### 8.5 谱测度与积分（p270–275）

#### §8.5 谱测度与积分

**定义 (谱测度)** @270

设集类 $\mathcal R$ 是以 $M$ 为基本空间的代数，$H$ 是复 Hilbert 空间。算子值集函数 $p:\mathcal R\to B(H)$ 满足下列条件时称为谱测度：

(1) 对 $E\in\mathcal R$，$p(E)$ 是投影算子，且 $p(M)=I$。

(2) 若 $\{E_n\}$ 是 $E$ 的可测划分，则$$ \sum_{n\ge1}p(E_n)=p(E)\quad\text{（强算子拓扑）}. $$

谱测度还满足：

(3) 对 $E,F\in\mathcal R$，$p(E)$ 与 $p(F)$ 交换，且 $p(E)p(F)=p(E\cap F)$。

(4) 对 $x,y\in H$，$E\mapsto\langle p(E)x,y\rangle$ 是 $\mathcal R$ 上的复值测度。

(5) $p$ 唯一延拓为 $\sigma$-代数 $\mathcal S(\mathcal R)$ 上的谱测度。

若 $\mathcal S$ 是 $M$ 上的 $\sigma$-代数且 $p$ 是 $\mathcal S$ 上的谱测度，则称 $(M,\mathcal S,p)$ 为谱测度空间，简记为 $(M,p)$。

**例 1 (由测度空间诱导的谱测度)** @270

设 $(M,\mathcal S,\mu)$ 是完备 $\sigma$-有限测度空间。对 $E\in\mathcal S$，令 $p(E)$ 为 $L^2(E,\mu)$ 在 $L^2(M,\mu)$ 中的投影算子，则 $(M,\mathcal S,p)$ 是谱测度空间。

**定义 (本性值域与本性上界)** @270

设 $(M,p)$ 是谱测度空间，$f:M\to\mathbb C$ 是可测函数。令$$ \operatorname{essran}_p f=\{z\in\mathbb C:\forall r>0,\ p(f^{-1}O(z,r))\ne0\}, $$称为 $f$ 相对于 $p$ 的本性值域。定义$$ \|f\|_\infty=\sup_{z\in\operatorname{essran}_p f}|z|=\min\{c:p(|f|>c)=0\}, $$称为本性最大模。它是使 $p(f^{-1}(\mathbb C\setminus F))=0$ 成立的最小闭集 $F$。本性有界函数全体 $L^\infty(M,p)$ 按本性最大模构成 $C^*$-代数。

**例 2 (简单函数的本性值域)** @271

设 $\{E_i\}$ 是 $M$ 的可测划分，$f=\sum_i\lambda_i\chi_{E_i}$。则$$ \operatorname{essran}_p f=\overline{\{\lambda_i:p(E_i)\ne0\}},\qquad \|f\|_\infty=\sup\{|\lambda_i|:p(E_i)\ne0\}. $$简单函数全体在 $L^\infty(M,p)$ 中稠密。

**定义 (有界函数的谱积分)** @271

设 $f$ 是谱测度空间 $(M,p)$ 上的本性有界可测函数。存在唯一有界线性算子 $\int_M f(t)\,p(dt):H\to H$，满足$$ \left\langle\left(\int_M f(t)\,p(dt)\right)x,y\right\rangle =\int_M f(t)\,\langle p(dt)x,y\rangle,\qquad x,y\in H. $$该算子称为 $f$ 的谱积分，简记为 $\int_M f\,dp$。它是简单函数谱积分的算子范数极限，并满足：

(1) $\int_M a\overline f\,dp=a\left(\int_M f\,dp\right)^*$。

(2) $\int_M(f+g)\,dp=\int_Mf\,dp+\int_Mg\,dp$。

(3) $\int_Mfg\,dp=(\int_Mf\,dp)(\int_Mg\,dp)$。

(4) $\|\int_Mf\,dp\|=\|f\|_\infty$。

(5) $\int_M\chi_E\,dp=p(E)$。

**例 3 (谱积分与乘法算子)** @271

在例1的谱测度空间中，对可测函数 $f$，谱积分 $\int_Mf\,dp$ 是乘法算子 $m_f:L^2(M,\mu)\rightharpoonup L^2(M,\mu)$，其定义域为$$ \{g\in L^2(M,\mu):gf\in L^2(M,\mu)\}. $$若 $f$ 本性有界，则该积分有界。若 $M$ 是紧集且 $p$ 定义在 $\mathcal B(M)$ 上，使 $p(E)=I$ 的最小闭集称为 $p$ 的支集，记作 $\operatorname{supp}p$。

**定理 4 (正规算子的谱分解)** @273

正规算子 $A:H\rightharpoonup H$ 的谱上存在唯一谱测度 $p$ 使$$ A=\int_{\sigma(A)}\lambda\,p(d\lambda). $$此时 $\operatorname{supp}p=\sigma(A)$。酉算子的谱测度支集包含在单位圆周 $\mathbb T$ 上。

**例 4 (Fourier 变换的谱分解)** @273

Fourier 变换 $F:L^2(\mathbb R^n)\to L^2(\mathbb R^n)$ 的谱点只有 $1,-1,i,-i$。令 $P_k$ 为特征值 $i^k$ 对应特征子空间的投影算子，则$$ F=\sum_{k=0}^{3}i^kP_k. $$

**定义 (可测函数的谱积分)** @272

设 $(M,p)$ 是谱测度空间，$f:M\to\mathbb C$ 是可测函数。存在唯一正规算子 $\int_M f(t)\,p(dt):H\rightharpoonup H$，其定义域为$$ \operatorname{dom}\int_M f(t)\,p(dt) =\left\{x\in H:\int_M|f(t)|^2\,\langle p(dt)x,x\rangle<+\infty\right\}, $$且对 $x,y$ 属于该定义域，$$ \left\langle\left(\int_M f(t)\,p(dt)\right)x,y\right\rangle =\int_M f(t)\,\langle p(dt)x,y\rangle. $$称该算子为 $f$ 的谱积分，记作 $\int_M f\,dp$。当 $g$ 本性有界时，它满足：

(1) $\int_M(af+bg)\,dp=a\int_Mf\,dp+b\int_Mg\,dp$。

(2) $\int_Mgf\,dp=(\int_Mg\,dp)(\int_Mf\,dp)$。

(3) $(\int_Mf\,dp)^*=\int_M\overline f\,dp$。

若 $f$ 是非负实值函数，则 $\int_Mf\,dp$ 是正自伴算子；在例2中，若 $f=\sum_n\lambda_n\chi_{E_n}$，则 $\int_Mf\,dp=\sum_n\lambda_np(E_n)$。

**定理 5 (谱映射定理)** @273

设 $A:H\rightharpoonup H$ 是正规算子，$f:\sigma(A)\to\mathbb C$ 是可测函数。则 $f(A)=\int_{\sigma(A)}f(\lambda)\,p(d\lambda)$ 是正规算子，其谱是 $f$ 相对于 $p$ 的本性值域。复数 $\lambda$ 是 $f(A)$ 的特征值，当且仅当 $p(f^{-1}(\lambda))$ 是非零投影；该投影的值域是对应的特征子空间。

**例 5 (乘法算子的谱测度)** @273

在 $L^2(\mathbb T)$ 上令 $(Af)(z)=zf(z)$。每个 $\lambda\in\mathbb T$ 都是 $A$ 的谱点，但不是特征值，其对应投影为零。因此 $A$ 不能写成离散谱分解 $\sum_{\lambda\in\mathbb T}\lambda P_\lambda$。对可测函数 $\varphi$，$\varphi(A)$ 是乘法算子 $f(z)\mapsto\varphi(z)f(z)$；特别地，$p(E)$ 是乘法算子 $f\mapsto\chi_Ef$，且 $p(\lambda E)=p(E)$。

**定理 6 (谱测度的推前)** @274

设$$ A=\int_M f(\lambda)\,p(d\lambda). $$则 $A$ 的谱测度为$$ q(E)=p(f^{-1}(E)). $$

**例 6 (平方算子的谱测度)** @274

若 $A=\int_M\lambda\,p(d\lambda)$，则 $A^2$ 的谱测度满足：对 $[0,+\infty)$ 中的 Borel 集 $E$，$$ q(E)=p(\sqrt E\cup(-\sqrt E)). $$

**例 7 (Fourier 共轭的微分算子)** @274

例2中乘法算子 $A$ 的谱测度为 $p(E)=\chi_E f$，即由 $\chi_E$ 诱导的乘法投影。若 $D=FAF^*$，其中 $F$ 是 Fourier 变换，则 $D$ 的谱测度为$$ q(E)=U_+p(E)U_-, $$其中 $U_+$、$U_-$ 是相应的平移乘法算子。

**例 8 (圆周上的微分算子)** @274

将 $L^2(\mathbb T)$ 认作 $L^2[0,2\pi)$。闭微分算子 $D$ 在 $C^\infty(\mathbb T)$ 上满足 $(Df)(\theta)=-i f'(\theta)$。每个整数 $n$ 是其特征值，对应特征子空间为 $\mathbb C e_n$，其中 $e_n(\theta)=e^{in\theta}$。于是$$ D=\sum_{n\in\mathbb Z}n\,\frac{|e_n\rangle\langle e_n|}{2\pi}, \qquad f(D)=\sum_{n\in\mathbb Z}f(n)\,\frac{|e_n\rangle\langle e_n|}{2\pi}\quad(f\in C_0(\mathbb R)). $$

#### 习题（p274–275）

**习题 1** @274

如果 $A:H\to H$ 是自伴算子，证明 $\exp(-\sqrt{-1}A)$ 是酉算子。

**习题 2** @274

设 $A$ 是自伴算子，证明有个谱系 $(e_\lambda)_{\lambda\in\mathbb R}$ 使$$ A=\int_{\mathbb R}\lambda\,de_\lambda. $$

**习题 3** @274

设 $A$ 是复 Hilbert 空间 $H$ 上有界线性算子。证明：

(1) 对任何多项式 $f$ 成立$$ Af(A^*A)=f(AA^*)A. $$

(2) 对任何连续函数 $f:\mathbb R\to\mathbb C$ 成立$$ Af(A^*A)=f(AA^*)A. $$

(3) 对任何 Borel 可测函数 $f:\mathbb R\to\mathbb C$ 成立$$ Af(A^*A)=f(AA^*)A. $$

**习题 4** @274

设 $A$ 是复 Hilbert 空间 $H$ 上自伴算子。如果 $B$ 是 $H$ 上与 $A$ 交换的有界线性算子，证明 $B$ 与 $A$ 的谱系 $e_t:t\in\mathbb R$ 可交换。

**习题 5** @274

在 $A:H\to H$ 是自伴算子时，利用酉算子的谱分解与 Cayley 谱变换求 $A$ 的谱分解。

**习题 6** @274

在定理 4 下，设 $A$ 有界。证明 $A$ 是紧算子当且仅当任何 $\varepsilon>0$ 使$$ p\{\lambda\in\sigma(A):|\lambda|\ge\varepsilon\} $$是有限秩算子。

**习题 7** @275

当 $t\in\mathbb R^n$ 时，$D:L^2(\mathbb R^n)\rightharpoonup L^2(\mathbb R^n)$ 是稠定算子 $\sqrt{-1}\sum_{i=1}^n t_i\partial_i$ 的自伴扩张。说明$$ \exp(\sqrt{-1}D)f=\lambda_t f, $$其中 $(\lambda_t f)(x)=f(x-t)$。

**习题 8** @275

正规算子 $A:H\to H$ 有闭值域当且仅当 $0$ 非 $\sigma(A)$ 的聚点。

**习题 9** @275

无限维 Hilbert 空间 $H$ 可分当且仅当 $H$ 上任意一簇相互直交的投影算子 $P_i:i\in J$ 中非零项有可数个。

**习题 10** @275

作凸集$$ E=\{A\in B(H)\mid 0\le A\le I\}, $$证明其端点都是投影算子。

**习题 11** @275

设 $A:X\to Y$ 是 Hilbert 空间之间的算子。证明 (1) $A$ 是 Fredholm 算子当且仅当 (2) $A^*$ 是 Fredholm 算子当且仅当 (3) 存在算子 $B:Y\to X$ 使 $I-BA$ 与 $I-AB$ 是有限秩投影算子。

**习题 12** @275

设 $A_0,A_1:X\to Y$ 都是 Fredholm 算子，证明 $\operatorname{ind}A_0=\operatorname{ind}A_1$ 当且仅当有可逆算子 $B$ 与 $T$ 使 $A_1,A_0B,TA_0$ 互为紧摄动。此时若 $X$ 与 $Y$ 都是复 Hilbert 空间，证明有 Fredholm 算子道路连接 $A_0$ 与 $A_1$。

**习题 13 (Douglas)** @275

设 $A:X\to Y$ 是 Banach 空间之间有界线性算子。如果 $A$ 是紧算子，证明 $\operatorname{ran}A$ 中的闭线性子空间 $L$ 都是有限维的。反命题在 $X$ 和 $Y$ 是 Hilbert 空间时成立。

**习题 14** @275

设 $X_0$ 和 $Y_0$ 分别是赋范空间 $X$ 和 $Y$ 的闭线性子空间，有界线性算子 $A:X\to Y$ 是 $A_0:X_0\to Y_0$ 的延拓。如果 $A_0$ 是紧算子，则 $A$ 也是紧算子。
