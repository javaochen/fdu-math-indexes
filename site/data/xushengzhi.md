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

**命题 (集类对集合运算的封闭性)** @36

对集类 $\mathcal A$，有限并、有限无交并、有限交、差、补、可列并、可列无交并封闭，分别指相应运算所得集合仍属于 $\mathcal A$；其中补集相对于其基本空间 $X$ 取。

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

**命题 (单调类与 $\sigma$-环的交)** @39

单调类的任意交仍是单调类；$\mathcal M(\mathcal A)$ 是包含 $\mathcal A$ 的最小单调类。任意族 $\sigma$-环的交仍为 $\sigma$-环，$\mathcal S(\mathcal A)$ 是包含 $\mathcal A$ 的最小 $\sigma$-环。

**命题 (生成的 $\sigma$-环)** @39

$\mathcal S(\mathcal E)\subseteq\mathcal S(\mathcal F)$ 当且仅当 $\mathcal E\subseteq\mathcal S(\mathcal F)$；特别地，$\mathcal S(\mathcal R(\mathcal A))=\mathcal S(\mathcal A)$。

**命题 (单调环与 $\sigma$-环)** @39

集类 $\mathcal S$ 是单调环（既是单调类又是环）当且仅当它是 $\sigma$-环；此时它对集合列的并、交以及上限集、下限集封闭。

**命题 (由覆盖生成的 $\sigma$-环)** @39

令 $\mathcal H(\mathcal A)=\{E:\exists(E_n)\subseteq\mathcal A,\ E\subseteq\bigcup_nE_n\}$，则 $\mathcal H(\mathcal A)$ 是包含 $\mathcal S(\mathcal A)$ 的 $\sigma$-环，并具有遗传性：若 $E\subseteq F\in\mathcal H(\mathcal A)$，则 $E\in\mathcal H(\mathcal A)$。

**定理 3 (单调类定理)** @39

包含环 $\mathcal R$ 的单调类 $\mathcal M$ 必包含 $\mathcal R$ 生成的 $\sigma$-环 $\mathcal S(\mathcal R)$。特别地，环 $\mathcal R$ 生成的单调类 $\mathcal M(\mathcal R)$ 与 $\sigma$-环 $\mathcal S(\mathcal R)$ 相等。

**定义 (外测度)** @39

设 $\mu$ 是环 $\mathcal R$ 上的测度。对任意 $E\subseteq X$，定义外测度$$ \mu^*(E)=\inf\left\{\sum_{i=1}^\infty\mu(E_i): E_i\in\mathcal R,\ E\subseteq\bigcup_{i=1}^\infty E_i\right\}. $$外测度具有空集取零、非负、单调及可列次可加等性质；且对 $E\in\mathcal R$，$\mu^*(E)=\mu(E)$。

**命题 (外测度的生成公式)** @40

对 $E\in\mathcal H(\mathcal R)$，$$\mu^*(E)=\inf\{\mu^*(F):E\subseteq F\in\mathcal S(\mathcal R)\}.$$若环 $\mathcal R$ 由半环 $\mathcal A$ 生成，则$$\mu^*(E)=\inf\left\{\sum_{n=1}^\infty\mu(E_n):E_n\in\mathcal A,\ E\subseteq\bigcup_{n=1}^\infty E_n\right\}.$$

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

### 2.2 Lebesgue 测度（p45–49）

#### §2.2 Lebesgue 测度

**定义 ($n$ 维区间)** @45

设 $a,b\in\mathbb R^n$ 且 $a_i\le b_i$。定义$$ \begin{aligned} (a,b]&=(a_1,b_1]\times\cdots\times(a_n,b_n],\\ (a,b)&=(a_1,b_1)\times\cdots\times(a_n,b_n),\\ [a,b)&=[a_1,b_1)\times\cdots\times[a_n,b_n),\\ [a,b]&=[a_1,b_1]\times\cdots\times[a_n,b_n]. \end{aligned} $$这些区间构成半环 $\mathcal P_n=\mathcal P_1*\cdots*\mathcal P_1$，其生成环记为 $\mathcal R_n$，其中每个成员都可作初等分解。

**定理 1 ($n$ 维 Lebesgue 测度)** @45

环 $\mathcal R_n$ 上有唯一的有限测度 $m$，使每个 $n$ 维区间 $(a,b]$ 的测度为$$m(a,b]=(b_1-a_1)\cdots(b_n-a_n).$$由 $m$ 诱导的外测度为$$m^*(E)=\inf\left\{\sum_{i=1}^\infty m(E_i):E_i\in\mathcal P_n,\ E\subseteq\bigcup_{i=1}^\infty E_i\right\}.$$按 Carathéodory 条件延拓得到全体 $n$ 维 Lebesgue 可测集 $\mathcal L_n$ 及完全测度 $m$；它是全 $\sigma$-有限测度，$n=1,2,3$ 时分别推广长度、面积、体积。

**命题 (Borel 集与区间测度)** @45

多维区间与实直线上所有区间都是 Borel 集，Lebesgue 测度等于各边长之积或区间长度；半直线的测度为无穷。

**命题 (Borel 集的零测与无穷测)** @45

$\mathbb R^n$ 的 Borel 集都是 Lebesgue 可测集。Euclid 空间是 Borel 集且测度为 $+\infty$；闭集、紧集也都是 Borel 集。无理数集是 Borel 集且 Lebesgue 测度为 $+\infty$。单点集是 Borel 零集，至多可列集（如 $\mathbb N,\mathbb Z,\mathbb Q$）也是 Borel 零集。

**命题 (开集的 Lebesgue 测度)** @46

实直线上开集的 Lebesgue 测度等于其构成区间长度之和；$\mathbb R^n$ 的非空开集测度为正。

**例 1 (Cantor 集的测度)** @46

构造 Cantor 集 $K$ 时，第 $n$ 步移去 $2^{n-1}$ 个长度为 $3^{-n}$ 的开区间，总移去长度为 $\sum_{n=1}^\infty2^{n-1}/3^n=1$，故$$m(K)=m([0,1])-m(O)=0.$$

**定理 2 (Lebesgue 可测集的外正则性)** @46

对 $E\subseteq\mathbb R^n$，外正则性给出$$m^*(E)=\inf\{m(U):U\supseteq E,\ U\text{ 开}\}.$$以下条件等价于 $E$ Lebesgue 可测：

1. 内正则性：$m(E)=\sup\{m(K):K\subseteq E,\ K\text{ 紧}\}$。2. 对任意 $\varepsilon>0$，存在开集 $U\supseteq E$ 使 $m^*(U\setminus E)<\varepsilon$。3. 存在包含 $E$ 的 $G_\delta$ 集 $U_0$ 使 $m^*(U_0\setminus E)=0$。4. 对任意 $\varepsilon>0$，存在闭集 $F\subseteq E$ 使 $m^*(E\setminus F)<\varepsilon$。5. 存在包含于 $E$ 的 $F_\sigma$ 集 $F_0$ 使 $m^*(E\setminus F_0)=0$。6. 存在 Borel 集 $D,F$ 使 $D\subseteq E\subseteq F$ 且 $m(F\setminus D)=0$。

若 $m(E)<+\infty$，则对任意 $\varepsilon>0$，存在 $F\in\mathcal R_n$ 使 $m(E\mathbin\triangle F)<\varepsilon$。

**定义 (Borel 函数)** @46

设 $X,Y$ 分别是 $\mathbb R^n,\mathbb R^m$ 的 Borel 集。映射 $f:X\to Y$ 称为 Borel 函数，是指 $Y$ 中 Borel 集 $F$ 的原像 $f^{-1}(F)$ 总是 Borel 集。

**命题 (Borel 同构与连续映射)** @46

可逆映射 $f$ 是 Borel 同构，当且仅当 $f$ 与 $f^{-1}$ 都是 Borel 函数；等价地，$E$ 为 Borel 集当且仅当 $f(E)$ 为 Borel 集。连续映射是 Borel 函数；若其逆映射也连续，则它是 Borel 同构。

**命题 (单调函数与可数定义域)** @47

实直线上的单调函数是 Borel 函数，且 Borel 集的像仍是 Borel 集。若 $X$ 是 $\mathbb R^n$ 的可数集，则任意映射 $f:X\to Y$ 都是 Borel 函数。

**命题 3 (平移不变性与乘积测度)** @47

平移不变性为 $m^*(x+E)=m^*(E)$；若 $E$ 是 Lebesgue 可测集或 Borel 集，则 $x+E$ 也如此。Lebesgue 测度非零的集合必包含一个非 Lebesgue 可测子集。若 $E,F$ 分别是 $k$ 维与 $l$ 维 Lebesgue 可测集（或 Borel 集），且 $n=k+l$，则 $E\times F$ 也属于相应的 $n$ 维集类，且$$m_n(E\times F)=m_k(E)m_l(F).$$

**命题 (实线性变换下的测度)** @47

若 $\tau$ 是 $\mathbb R^n$ 上的可逆实线性变换，则$$m^*(\tau E)=|\det\tau|m^*(E).$$Borel 集或 Lebesgue 可测集的像仍为同类集合。

**命题 (复线性变换下的测度)** @47

若 $\tau$ 是 $\mathbb C^n$ 上的可逆复线性变换，则$$m^*(\tau E)=|\det\tau|^2m^*(E).$$Borel 集或 Lebesgue 可测集的像仍为同类集合。

**例 2 (平面上可数条直线的并)** @47

令 $E=\{(x,y)\in\mathbb R^2:x-y\in\mathbb Q\}$。可逆线性变换 $\tau(x,y)=(x-y,x+y)$ 将 $E$ 映为 $\mathbb Q\times\mathbb R$，故 $m(E)=0$。

**例 3 (低维线性流形的测度)** @47

当 $k<n$ 时，$\mathbb R^n$ 中的 $k$ 维线性流形是 Borel 集且 $n$ 维 Lebesgue 测度为零。

**例 4 (平行多面体的体积)** @47

由 $\mathbb R^n$ 中 $n$ 个线性无关向量 $b_1,\ldots,b_n$ 张成的平行多面体$$E=\{t_1b_1+\cdots+t_nb_n:0\le t_1,\ldots,t_n\le1\}$$是紧集，且其 Lebesgue 测度为 $|\det[b_1,\ldots,b_n]|$。

#### 习题（p48–50）

**习题 1** @48

设 $0<r<1$ 及 $s=r/(1+2r)$。移去位于 $I=[0,1]$ 中间位置的长度是 $sm(I)$ 的开区间，剩下两个闭区间 $I_1$ 和 $I_2$。移去分别位于 $I_1$ 和 $I_2$ 中间位置的两个长度是 $s^2m(I)$ 的开区间，剩下 4 个闭区间。这个过程进行下去，剩下一个 Cantor 型集 $E_r$。试求 $E_r$ 的 Lebesgue 测度并证明 $E_r$ 不包含长度非零的区间。

**习题 2** @48

设集 $S$ 由 $[0,1)$ 中这样的点 $x$ 组成：在 $x$ 的十进位小数 $0.p_1p_2\cdots$ 表示中，数字 2（如果存在）的第一次出现比数字 3（如果存在）的第一次出现早。判断 $S$ 是否是 Borel 集。如果是，求出它的 Lebesgue 测度。

**习题 3** @48

设 $0<c<1$。构造 Cantor 型集 $K_c$ 如下：移去位于 $[0,1]$ 中间位置的长度是 $c$ 的开区间，剩下两个闭区间 $I_1$ 和 $I_2$；移去分别位于 $I_1$ 和 $I_2$ 中间位置的两个长度是 $cm(I_1)$ 的开区间，各剩下两个闭区间。这个过程进行下去，剩下集 $K_c$。试求 $K_c$ 的 Lebesgue 测度。

**习题 4** @48

移去单位正方形中间面积为 $1/9$ 的开正方形，剩下 8 个等大正方形。移去这 8 个正方形中间面积为 $(1/9)^2$ 的开正方形，剩下 64 个等大正方形。如此下去，剩下的集 $E$ 称为 Sierpinski 地毯。求其面积并用三进位小数表示其中点的坐标分量。

**习题 5** @48

设 $E\subseteq\mathbb R$ 使 $m^*(E)<+\infty$。命 $f(x)=m^*(E\cap(-\infty,x])$，函数 $f:\mathbb R\to\mathbb R$ 连续吗？

**习题 6** @48

设 $E$ 是 $\mathbb R$ 的 Lebesgue 可测 [或 Borel] 集。证明 $\{m(F)\mid F\subseteq E\}$ 是一个区间，其中 $F$ 取遍 $E$ 的 Lebesgue 可测 [或 Borel] 子集。

**习题 7** @48

是否有真含于 $[-1,1]$ 的闭集 $F$ 使 $m(F)=2$？

**习题 8** @48

求 $[0,1]$ 中 Lebesgue 测度为 1 的集列 $(E_n)$ 之交的 Lebesgue 测度。

**习题 9** @48

试作直线上一个 $G_\delta$ 型集 $E$ 使当 $a<b$ 时，$(a,b)\cap E$ 与 $(a,b)\setminus E$ 的 Lebesgue 测度都为正。

**习题 10** @48

设 $(r_n)_{n\in\mathbb Z_+}$ 是直线中的有理数全体，作开集$$U=\bigcup_{n\in\mathbb Z_+}\left(r_n-\frac1{n^2},r_n+\frac1{n^2}\right).$$证明对于直线的任何闭集 $F$，对称差 $U\triangle F$ 的 Lebesgue 测度为正。

**习题 11** @49

设 $E$ 是 $\mathbb R^n$ 中 Lebesgue 可测集，证明$$\lim_{c\to0}m(E\cap(c+E))=m(E).$$

**习题 12** @49

设 $m(E)<+\infty$，证明$$\lim_{c\to0}m((E+c)\triangle E)=0.$$

**习题 13** @49

设 $E$ 是 $\mathbb R^n$ 中 Lebesgue 可测集且 $m(E)>0$，证明：

(1) 存在 $c\in E$ 使对任意 $r>0$，$m(E\cap O(c,r))>0$。

(2) 存在 $r>0$ 使 $O(0,r)\subseteq E-E=\{x-y\mid x,y\in E\}$。

(3) 存在 $x,y\in E$ 使 $x-y$ 的各坐标分量都为无理数。

(4) 存在 $x,y\in E$ 使 $x-y$ 的各坐标分量都为有理数。

**习题 14** @49

设 $E$ 是 $\mathbb R^n$ 中 Lebesgue 零集，证明 $\mathbb R^n\setminus E$ 在 $\mathbb R^n$ 中稠密——对任何 $x\in\mathbb R^n$ 和任何 $r>0$，存在 $y\in\mathbb R^n\setminus E$ 使 $|y-x|<r$。

**习题 15** @49

设 $E$ 是 $\mathbb R^n$ 中 Lebesgue 可测集，使对任何区间 $(a,b]$ 成立$$m^*(E\cap(a,b])\le \frac{m((a,b])}{2},$$试求 $E$ 的 Lebesgue 测度。

**习题 16** @49

设 Euclid 空间 $\mathbb R^n$ 的点集 $E$ 和 $F$ 能被两个不交开集 $U$ 与 $V$ 分离：$E\subseteq U$ 而 $F\subseteq V$。证明$$m^*(E\cup F)=m^*(E)+m^*(F).$$

**习题 17** @49

设 $\{E_i:i\le n\}$ 是 $[0,1]$ 中 Lebesgue 可测集使$$\sum_{i=1}^n m(E_i)>n-1,$$证明 $E=\bigcap_{i=1}^n E_i$ 非 Lebesgue 零集。

**习题 18** @49

证明：平面上位于坐标轴上的任何点集 $X$ 的面积为零。

**习题 19** @49

设 $0\le x\le1$，使其十进位小数不含数字 7 的 $x$ 组成一个 Borel 集 $E$ 并求其测度 [将 $0.7$ 这样的小数表示成 $0.6999\cdots$，它不含 7]。

**习题 20** @49

设 $S$ 是 $\mathbb R^n$ 的子集，命$$\overline S^{\,e}=\{x\in\mathbb R^n\mid \forall r>0:\ m^*(O(x,r)\cap S)>0\}.$$证明：$\overline S^{\,e}$ 是闭集且 $m^*(S\setminus\overline S^{\,e})=0$，进而 $\overline{S_1\cup S_2}^{\,e}=\overline{S_1}^{\,e}\cup\overline{S_2}^{\,e}$。

**习题 21** @49

试作 $\mathbb R$ 的一个闭集 $E$ 使 $E$ 中的点都非有理点且 $m(E)>0$。

**习题 22** @49

设 $F$ 是 $[0,1]^n$ 的有限子集，其计数为 $k$。设 $E$ 是 $[0,1]^n$ 的 Lebesgue 可测集使 $k m(E)>2^n$。证明 $E$ 中有两点 $x$ 和 $y$ 且 $F$ 中有两点 $a$ 和 $b$ 使 $x-y=a-b\ne0$。

**习题 23** @50

设 $E$ 是 $\mathbb R$ 中 Lebesgue 可测集。设 $a\in\mathbb R$ 而 $c>0$ 使当 $|x|<c$ 时，$a+x$ 和 $a-x$ 中有一点在 $E$ 中。证明 $m(E)\ge c$。

**习题 24 (Vitali 覆盖定理)** @50

设实直线上某些闭区间簇 $\mathcal J$ 是 Lebesgue 外测度有限集 $E$ 的 Vitali 覆盖——对任何 $\delta>0$，有$$E\subseteq\bigcup\{I\in\mathcal J:|I|<\delta\}.$$则 $\mathcal J$ 中有有限个相互不交的成员 $I_1,\ldots,I_n$ 使$$m^*\left(E\setminus\bigcup_{i=1}^n I_i\right)<\delta.$$

**习题 25 (Sierpinski 覆盖定理)** @50

设集类 $\mathcal J$ 中成员都是实直线上的长度非零的区间，这些区间的左端点集包含有界集 $S$，则对 $\delta>0$，可取 $\mathcal J$ 中有限个相互不交的成员 $E_1,\ldots,E_n$ 使$$m^*\left(S\setminus\bigcup_{i=1}^n E_i\right)<\delta.$$

**习题 26** @50

当 $E$ 是 $\mathbb R$ 的 Borel 集时，命 $\mu(E)$ 为 $E\cap\mathbb Q$ 的计数测度 $|E\cap\mathbb Q|$。

(1) 证明：$\mu:\mathcal B_1\to\overline{\mathbb R}$ 是全 $\sigma$-有限测度。

(2) 找个 Borel 集 $E$ 使当 $V$ 取遍包含 $E$ 的开集时，$\mu(E)<\inf_V\mu(V)$。

**习题 27** @50

设实直线上有界闭区间 $[a,b]$ 有些子区间 $[a_i,b_i]$（$i=1,\ldots,n$）使$$\sum_{i=1}^n(b_i-a_i)=b-a.$$如果 $i\ne j$ 时 $[a_i,b_i]$ 和 $[a_j,b_j]$ 相交至多一点，则$$[a,b]=\bigcup_{i=1}^n[a_i,b_i].$$

**习题 28** @50

设 $a<b$ 且 $c<d$，则 $[a,b]-[c,d]=[a-d,b-c]$。

**习题 29** @50

用习题 27–28 的结论证明第 1.4 节习题 11 中 $K-K=[-1,1]$。

### 2.3 可测映射（p50–58）

#### §2.3 可测映射

**定义 (可测子空间)** @51

若 $Y$ 是可测空间 $(Z,\mathcal S)$ 的非空子集，则 $(Y,\mathcal S\cap Y)$ 也是可测空间，其中 $\mathcal S\cap Y=\{S\cap Y:S\in\mathcal S\}$。称之为 $(Z,\mathcal S)$ 的子空间。若 $X\subseteq Y\subseteq Z$，则 $X$ 作为 $Z$ 或 $Y$ 的子空间具有相同的可测结构。对 $X\subseteq\mathbb R^n$，其 Borel 集类为 $\mathcal B(X)=\mathcal B_n\cap X$。

**定义 (乘积可测空间)** @51

若 $E,F$ 分别是可测空间 $(X,\mathcal R)$、$(Y,\mathcal S)$ 的可测集，则 $E\times F$ 称为 $X\times Y$ 的可测矩形。由可测矩形生成的环和 $\sigma$-环分别记为 $\mathcal R\times\mathcal S$，其成员均可作关于可测矩形的初等分解。有限个 $\sigma$-环的乘积由可测矩体生成，称相应空间为乘积可测空间。乘积可测集 $W$ 的截面 $W_x,W^y$ 分别是可测集；Euclid 空间满足 $\mathcal B(X\times Y)=\mathcal B(X)\times\mathcal B(Y)$。

**定义 (可测划分与细分)** @51

可测空间 $(X,\mathcal S)$ 中至多可列个互不相交可测集 $\{E_n\}$ 的并为可测集 $E$ 时，称 $\{E_n\}$ 是 $E$ 的可测划分。若 $\mathcal D'$ 的每个成员都包含于 $\mathcal D$ 的某个成员，则称 $\mathcal D'$ 是 $\mathcal D$ 的细分，记为 $\mathcal D\preceq\mathcal D'$。细分关系具有自反性、反对称性与传递性；两划分有定向细分 $\mathcal D_1\vee\mathcal D_2$，其成员由两划分中成员的交组成（去掉空集成员）。

**定义 (可测映射)** @52

设 $(X,\mathcal R)$、$(Y,\mathcal S)$ 是带 $\sigma$-代数的可测空间。若映射 $f:X\to Y$ 使每个 $F\in\mathcal S$ 的原像 $f^{-1}(F)$ 属于 $\mathcal R$，则称 $f$ 为可测映射。

判断可测映射的基本性质：

1. 若 $\mathcal G$ 生成 $\mathcal S$，且每个 $G\in\mathcal G$ 的原像可测，则每个 $F\in\mathcal S$ 的原像可测。2. 可测映射的复合仍可测；复合时中间空间使用同一个 $\sigma$-代数。3. 可测映射的限制到可测子空间仍可测。4. 可数个可测子空间上的可测映射粘合成映射时，所得映射可测。5. 分量映射均可测时，映射 $f(x_1,\ldots,x_n)=(f_1(x_1),\ldots,f_n(x_n))$ 到乘积空间可测。6. $f(x)=(f_1(x),\ldots,f_n(x))$ 到乘积空间可测，当且仅当每个分量 $f_i$ 可测。7. 乘积空间可测集上的可测映射取截面仍可测。

若可测映射将可测集映为可测集，称为双可测映射；可逆的双可测映射称可测同构，恒等映射是可测同构。

**例 1** @52

对换映射 $\gamma:X\times Y\to Y\times X$，$\gamma(x,y)=(y,x)$，是可测同构。

**例 2** @52

常值映射 $f:X\to Y$，$f(x)=y_0$，是可测映射。

**例 3** @53

乘积空间上的投影 $\tau_j:Y_1\times\cdots\times Y_n\to Y_j$，$\tau_j((y_i))=y_j$，是可测映射。

**定义 (可测函数与 Borel 函数)** @53

设 $X$ 是带 $\sigma$-代数的可测空间，$Y$ 是 Euclid 空间的 Borel 集。若 $f:X\to Y$ 是可测映射，则称 $f$ 为可测函数。Borel 函数是可测函数，反之可测函数也是可测映射。若 $X$ 为 Borel 集，则子集 $E$ 的特征函数是 Borel（可测）函数，当且仅当 $E$ 是 Borel（可测）集。可测复函数的实部、虚部、符号、模、共轭及线性组合、点积与有意义的商仍可测；Borel 函数不一定连续，例如 $(0,1]$ 的特征函数。

**例 4** @53

可测函数 $f:X\to Y$ 的图像 $\operatorname{gr}f=\{(x,f(x)):x\in X\}$ 是可测集。

**定理 1** @53

对可测空间上的 $f:X\to\overline{\mathbb R}$，以下条件等价：

1. $f$ 可测，即任意 $\overline{\mathbb R}$ 的 Borel 集 $F$ 的原像 $f^{-1}(F)$ 可测；2. 对每个 $b\in\mathbb R$，集合 $\{f\leq b\}$（或 $\{f>b\}$）可测；3. 对每个 $b\in\mathbb R$，集合 $\{f<b\}$（或 $\{f\geq b\}$）可测；4. 集合 $\{(x,y):f(x)<y\leq+\infty\}$ 在 $X\times\overline{\mathbb R}$ 中可测；5. 集合 $\{(x,y):f(x)<y<+\infty\}$ 在 $X\times\overline{\mathbb R}$ 中可测；6–7. 对每个 $b\in\overline{\mathbb R}$，$\{f\leq b\}$（或 $\{f>b\}$）、$\{f<b\}$（或 $\{f\geq b\}$）可测；8–9. 集合 $\{(x,y):-\infty\leq y<f(x)\}$、$\{(x,y):-\infty<y<f(x)\}$ 在 $X\times\overline{\mathbb R}$ 中可测。

**例 5** @54

若 $g,h:X\to\overline{\mathbb R}$ 可测，则曲边梯形 $\{(x,y):g(x)\leq y\leq h(x)\}$ 可测。特别地，$\operatorname{gr}g$ 可测，且 $\{g<h\}$、$\{g\leq h\}$、$\{g=h\}$ 均可测。

**例 6** @54

若 $X$ 是 Euclid 空间中的至多可列集，则 $X$ 上任意函数都是 Borel 函数。

**例 7** @54

Riemann 函数是 Borel 函数；Dirichlet 函数也是 Borel 函数。

**命题 2** @54

对可测函数列 $f,f_1,f_2,\ldots:X\to\overline{\mathbb R}$，上确界、下确界、上极限、下极限、正部 $f^+=(f\vee0)$、负部 $f^-=(-f\vee0)$ 与 $|f|$ 都可测；可测函数的和、积及有意义的商也可测。并且 $f=f^+-f^-$、$|f|=f^++f^-$。

**例 8** @55

将 $[0,1)$ 中 $x$ 的二进位标准小数写成 $0.a_1a_2\cdots$，令 $b_n(x)=a_n$，则 $b_n:[0,1)\to\mathbb R$ 是 Borel 函数。

**定理 3** @55

可测函数列 $(f_n)$ 的点态极限 $f$ 是可测函数。

**定理 4** @55

设 $f:X\to\overline{\mathbb R}$ 可测，则存在离散函数列 $(f_n:X\to\overline{\mathbb R})$，使：当 $0\leq f(x)<+\infty$ 时 $0\leq f_1(x)\leq f_2(x)\leq\cdots\uparrow f(x)$；当 $0\geq f(x)>-\infty$ 时 $0\geq f_1(x)\geq f_2(x)\geq\cdots\downarrow f(x)$；当 $f(x)=\pm\infty$ 时各 $f_n(x)=\pm\infty$；并且在可测集 $\{|f|<+\infty\}$ 上，$(f_n)$ 一致趋近 $f$。若 $f$ 有界或只要求点态收敛，则每个 $f_n$ 可取为简单函数。

**定理 5** @55

设 $f:X\to\mathbb C$ 可测，则存在一致趋近 $f$ 的离散函数列 $(f_n)$，使 $|f_1|\leq|f_2|\leq\cdots\leq|f|$。若 $f$ 有界或只要求点态收敛，则各 $f_n$ 可取为简单函数。

**定理 6** @55

若 $f:X\to\overline{\mathbb R}$ 是可测空间上的非负可测函数，则存在非负实数列 $(c_n)$ 与可测集列 $(E_n)$，使$$f=\sum_n c_n\chi_{E_n}.$$

**命题 7** @55

对集类 $\mathcal E\subseteq2^X$ 及 $A\subseteq X$，有 $\mathcal S(\mathcal E\cap A)=\mathcal S(\mathcal E)\cap A$，且 $\mathcal S(\mathcal A)=\mathcal S(\mathcal R(\mathcal A))=\mathcal S(\mathcal S(\mathcal A))\subseteq\mathcal H(\mathcal A)$。对 $\mathcal E\subseteq2^X$、$\mathcal F\subseteq2^Y$，$\mathcal S(\mathcal E)\times\mathcal S(\mathcal F)=\mathcal S(\mathcal E*\mathcal F)$；若 $A\subseteq X,B\subseteq Y$，则 $(\mathcal R\cap A)\times(\mathcal S\cap B)=(\mathcal R\times\mathcal S)\cap(A\times B)$。

#### 习题（p56–58）

**习题 1** @56

在实直线上，命 $f(x)=1/x$（$x\ne0$），$f(0)=+\infty$，证明 $f$ 是 Borel 函数。

**习题 2** @56

设 $(X,\mathcal R)$ 和 $(Y,\mathcal S)$ 是可测空间，证明乘积 $\sigma$-代数 $\mathcal R\times\mathcal S$ 是使两个投影 $\pi:X\times Y\to X$ 及 $\tau:X\times Y\to Y$ 都可测的最小 $\sigma$-代数。

**习题 3** @56

设有可测空间 $(X_i,\mathcal R_i)$ 与映射簇 $\{f_i:X_i\to Y\mid i\in I\}$。证明在 $Y$ 上有个使每个 $f_i$ 都可测的最大 $\sigma$-代数 $\mathcal S$。

**习题 4** @56

设有可测空间 $(Y_i,\mathcal S_i)$ 与映射簇 $\{f_i:X\to Y_i\mid i\in I\}$，命$$\sigma(f_i\mid i\in I)=\mathcal S\{f_i^{-1}(F_i)\mid i\in I,\ F_i\in\mathcal S_i\},$$证明它是使每个 $f_i$ 都可测的最小 $\sigma$-代数。这称为 $\{f_i\mid i\in I\}$ 生成的 $\sigma$-代数。

**习题 5** @56

证明以下函数将 Borel 集映为 Borel 集，并求它们作为可测函数时各自生成的 $\sigma$-代数 $\mathcal S$。

(1) 符号函数 $\operatorname{sgn}x$（当 $x>0$ 时，$\operatorname{sgn}x=1$；当 $x<0$ 时，$\operatorname{sgn}x=-1$；$\operatorname{sgn}0=0$）。这可统一定义为$$\operatorname{sgn}x=\lim_{\delta\to0+}\frac{x}{|x|+\delta}.$$

(2) 取整函数 $[x]$ 或不超过 $x$ 的最大整数：$[x]=\max\{n\in\mathbb Z\mid n\le x\}$。

(3) 正弦函数 $\sin x$。

(4) 正切函数 $\tan x:X\to\mathbb R$，其中$$X=\bigcup_{n\in\mathbb Z}\left(-\frac\pi2+2n\pi,\frac\pi2+2n\pi\right).$$

(5) 指数函数 $\exp x:\mathbb R\to(0,+\infty)$。

(6) 取小数函数 $(x)$，即实数 $x$ 的小数部分：$(x)=x-[x]$。

**习题 6** @56

证明以下函数是 Borel 函数（其中 $\mathbb K$ 代表 $\mathbb R$ 或 $\mathbb C$）：

(1) 和差：$\mathbb K^n\times\mathbb K^n\to\mathbb K^n$，$(x,y)\mapsto x\pm y$。

(2) 数乘：$\mathbb K\times\mathbb K^n\to\mathbb K^n$，$(a,x)\mapsto ax$。

(3) 平移：$\mathbb K^n\to\mathbb K^n$，$x\mapsto u+x$，其中 $u\in\mathbb K^n$ 是固定的。

(4) 线性映射：$\mathbb K^n\to\mathbb K^m$，$x\mapsto Tx$，其中 $T$ 是一个 $m\times n$ 矩阵。

(5) 取最大值：$\mathbb R\times\mathbb R\to\mathbb R$，$(x,y)\mapsto\max\{x,y\}$。

(6) 取最小值：$\mathbb R\times\mathbb R\to\mathbb R$，$(x,y)\mapsto\min\{x,y\}$。

(7) 模：$\mathbb K^n\to\mathbb R$，$x\mapsto|x|$。

(8) 投影：$\mathbb K^n\to\mathbb K$，$x\mapsto x_i$，其中 $x_i$ 是 $x$ 的第 $i$ 个分量。

**习题 7** @57

证明 $E$ 是 Borel 集，其中

(1) $E=\{(x,y)\in\mathbb R\times\mathbb R\mid 0\le x+y\le2,\ 0\le x-y\le1\}$。

(2) $E=\{(a,x)\in\mathbb R\times\mathbb R^n\mid \forall i:\ (-1)^i ax_i\le1\}$。

(3) $E=\{(x,y)\in\mathbb R\times\mathbb R\mid\max\{x,y\}\le100,\ \min\{x,y\}\ge10\}$。

(4) $E=\{x\in\mathbb R^n:|x|\in\mathbb Q\}$。

**习题 8** @57

如果 $g,f:X\to\mathbb C$ 是可测函数而 $p>0$，证明 $|f|^p$、$\exp\circ f$ 与 $\sqrt{|f|^2+|g|^2}$ 是可测函数。

**习题 9** @57

设 $f:\mathbb C\to\mathbb C$ 是 Borel 函数，证明：

(1) 函数 $(x,y)\mapsto f(x\pm y)$ 是 $\mathbb C^2$ 上的 Borel 函数。

(2) 函数 $(x,y)\mapsto f(xy)$ 是 $\mathbb C^2$ 上的 Borel 函数。

(3) 函数 $(x,y)\mapsto f(x/y)$ 是 $\mathbb C\times\mathbb C^*$ 上的 Borel 函数。

(4) 函数 $(x,y)\mapsto f(|x|^2+|y|^2)$ 是 $\mathbb C\times\mathbb C$ 上的 Borel 函数。

(5) 函数 $(x,y)\mapsto f(\max\{x,y\})$ 是 $\mathbb R\times\mathbb R$ 上的 Borel 函数。

(6) 函数 $(x,y)\mapsto f(\min\{x,y\})$ 是 $\mathbb R\times\mathbb R$ 上的 Borel 函数。

**习题 10** @57

设 $f:X\to\mathbb R$ 的平方 $f^2:X\to\mathbb R$ 是可测函数并且 $(f>0)$ 是可测集。证明 $f$ 是可测函数。

**习题 11** @57

设函数 $f:X\to\overline{\mathbb R}$ 满足：对任何有理数 $b$，点集 $(f<b)$ 是可测集。证明 $f$ 是可测函数。

**习题 12** @57

证明：实直线上以下四个集类生成的 $\sigma$-环都是 $\mathcal B_1$。

(1) $\mathbb R$ 中全体区间 $(a,+\infty)$。

(2) $\mathbb R$ 中全体区间 $[a,+\infty)$。

(3) $\mathbb R$ 中全体区间 $(-\infty,b)$。

(4) $\mathbb R$ 中全体区间 $(-\infty,b]$。

**习题 13** @57

设 $(X,\mathcal S,\mu)$ 是 $\sigma$-有限测度空间，证明任何可测集 $E$ 都有个测度有限可测划分 $\{E_n\}$，也有个以 $E$ 为极限的测度有限递增可测集列 $(F_n)$。

**习题 14*** @57

证明：闭区间 $[0,1]$ 和 Cantor 集 $K$ 是 Borel 同构的。

**习题 15** @57

设 $\{f_i:X\to\mathbb R\mid i\in I\}$ 是 Borel 集 $X$ 上一些连续函数，证明 $\sup_{i\in I}f_i$ 与 $\inf_{i\in I}f_i$ 是 Borel 函数。如果每个 $f_i$ 仅是 Borel 函数，结论又会怎样？

**习题 16** @57

证明：有无限个可测集的可测空间 $(X,\mathcal S)$ 至少有 $\aleph_0$ 个可测集。

**习题 17** @58

可测空间 $(X,\mathcal S)$ 的非空可测集 $E$ 称为原子是指它无非空可测真子集。证明两个有交点的原子 $E_1$ 和 $E_2$ 必相等。

**习题 18*** @58

设可测空间 $(X,\mathcal S)$ 是可数生成的——有集列 $(A_n)$ 使$$\mathcal S=\mathcal S(\{A_n\mid n\ge1\}).$$证明：

(1) $X$ 是原子空间——它为其原子之并。

(2) $X$ 的每个非空可测集 $B$ 是与 $B$ 有交点的原子的无交并。

(3) $X$ 的原子都形如 $\bigcap_{n\ge1}H_n$，其中每个 $H_n$ 是 $A_n$ 或补集 $A_n^c$。

(4) $X$ 至 Cantor 集 $K$ 的某个子集 $Y$ 有一个满的双可测函数 $f:X\to Y$，使 $f(x_1)=f(x_2)$ 当且仅当 $x_1$ 和 $x_2$ 在 $X$ 的同一个原子中。

**习题 19** @58

设 $X$ 是 Euclid 空间 $\mathbb R^n$ 中的非空 Borel 集。证明：

(1) $X$ 的 Borel 集类 $\mathcal B(X)$ 是可数生成的且其原子都是单点集。

(2) $X$ 至 Cantor 集 $K$ 的某个子集 $Y$ 有个 Borel 同构 $f:X\to Y$。

**习题 20 (A-运算)** @58

以 $\mathcal S$ 代表正整数列 $a=(a_1,a_2,\ldots)$ 全体。设 $\mathcal E$ 是一个集类，记 $F(\mathcal E)=\{f:\mathbb Z_+\times\mathcal S\to\mathcal E\}$。对于 $f\in F(\mathcal E)$，记$$M(f)=\bigcup_{a\in\mathcal S}\bigcap_{i\in\mathbb Z_+}f(i,a),\qquad A(\mathcal E)=\{M(f)\mid f\in F(\mathcal E)\}.$$证明：

(1) $A(\mathcal E)$ 对可数并与可数交运算封闭。

(2) $A(A(\mathcal E))=A(\mathcal E)$（即 $A$ 是个幂等运算）。

(3) 设 $g$ 是正则的——恒有 $g(i+1,a)\subseteq g(i,a)$，则$$\bigcup_{l\in\mathbb Z_+}\bigcup_{a\in\mathcal S}\bigcap_{k\in\mathbb Z_+}g(i+k+1,a_1,\ldots,a_i,l,a_{i+1},\ldots)=\bigcup_{b\in\mathcal S}\bigcap_{k\in\mathbb Z_+}g(i+k,b).$$

(4) 设 $\mathcal E$ 对有限交运算封闭，有一个正则 $g\in F(\mathcal E)$ 使 $M(f)=M(g)$。

**习题 21** @58

证明：可导函数 $f:(a,b)\to\mathbb C$ 的导函数 $f'$ 是 Borel 函数。

**习题 22** @58

证明：可测空间 $X$ 上函数 $f$ 是离散的当且仅当它形如 $\sum_k a_k\chi_{E_k}$，其中 $\{E_k\}$ 是至多可列个相互不交的可测集。

**习题 23** @58

设 $f:X\to\mathbb C$ 是可测函数，证明有可测函数 $\theta:X\to\mathbb R$ 使$$f(x)=|f(x)|\exp(\sqrt{-1}\,\theta(x))\quad(x\in X).$$

**习题 24** @58

设 $f:X\to Y$ 是两个可测空间之间的可测映射。如果 $\mu$ 是 $X$ 上测度，证明 $f$ 诱导了 $Y$ 上一个测度 $\nu$ 使 $F$ 为 $Y$ 的可测集时 $\nu(F)=\mu f^{-1}(F)$。

**习题 25** @58

设 $X\subseteq\mathbb R$ 使 $x\in X$ 时有 $y>x$ 满足不等式 $[x,y)\subseteq X$。对于函数 $f:X\to\mathbb R$，命$$f_1(x)=\limsup_{z\to x+}f(z),\qquad f_2(x)=\liminf_{z\to x+}f(z).$$证明 $f_1$ 和 $f_2$ 是 $X$ 上 Borel 函数。

### 2.4 测度空间（p59–64）

#### §2.4 测度空间

**例 1 (概率空间)** @59

满足 $P(\Omega)=1$ 的测度空间 $(\Omega,\mathcal F,P)$ 称为概率空间。例如，连续掷三次骰子的样本空间可取 $\{(i,j,k):i,j,k=1,\ldots,6\}$，每个点的概率为 $1/216$；连续掷三次硬币的样本空间可取 $\{HHH,HHT,HTH,THH,HTT,THT,TTH,TTT\}$，每个点的概率为 $1/8$。

**定义 (几乎处处)** @59

称命题 $P$ 在测度空间 $(X,\mu)$ 上几乎处处成立，是指 $P$ 不成立的点集包含于某个零测集；不要求该点集本身可测。函数几乎处处相等或不等按此定义理解。

**定义 (依测度收敛)** @59

测度空间上的函数列 $(f_n:X\to\mathbb C)$ 依测度收敛于 $f:X\to\mathbb C$，是指对任意 $\varepsilon>0$，$$\lim_{n\to\infty}\mu^*(\{|f_n-f|\geq\varepsilon\})=0.$$等价地，对任意 $\varepsilon,\delta>0$，存在 $l$ 使 $n\geq l$ 时 $\mu^*(\{|f_n-f|\geq\varepsilon\})<\delta$。

函数列依测度收敛当且仅当它是依测度基本序列，即对每个 $\varepsilon>0$，$$\lim_{m,n\to\infty}\mu^*(\{|f_m-f_n|\geq\varepsilon\})=0.$$此时若 $(f_n)$ 是可测函数列，则它依测度趋近一个可测函数。

**例 2** @60

在 $(0,1)$ 上令 $f_n(x)=x^n$。则 $f_n$ 依 Lebesgue 测度趋于 $0$：当 $0<\varepsilon<1$ 时，$\{|f_n|\geq\varepsilon\}=[\varepsilon^{1/n},1)$，其测度趋于 $0$。

**例 3** @60

令 $f_{ni}$ 是区间 $((i-1)/n,i/n]$ 的特征函数，并将这些函数按行排列为序列 $(g_k)$。对 $0<\varepsilon<1$，相应超水平集长度为 $1/n$，故 $g_k$ 依 Lebesgue 测度趋于零；但 $(g_k)$ 点态不收敛。

**定理 1 (Riesz)** @60

若测度空间上的函数列 $(f_n:X\to\mathbb C)$ 依测度收敛于 $f$，则存在子列 $(f_{k_n})$ 几乎处处收敛于 $f$。

**定理 2 (Egorov)** @60

设 $(X,\mu)$ 是全有限测度空间，且可测函数列 $(f_n:X\to\mathbb C)$ 几乎处处收敛于可测函数 $f$。对任意 $\delta>0$，存在可测集 $E$ 使 $\mu(E)<\delta$，且 $(f_n)$ 在 $X\setminus E$ 上一致收敛于 $f$。

**定理 3 (Lebesgue)** @60

在全有限测度空间上，可测函数列几乎处处收敛于可测函数，当且仅当它依测度收敛。

**定理 4** @61

设 $(X,\mathcal R,\mu)$ 是测度空间，$f,f_1,f_2,\ldots:X\to\mathbb C$。以下条件等价：

1. $(f_n)$ 依测度收敛于 $f$；2. $(f_n)$ 的任意子列均有子列，使对任意 $\delta>0$，存在可测集 $E$ 满足 $\mu^*(E^c)<\delta$，且该子列在 $E$ 上一致收敛于 $f$。

若 $\mu(X)<+\infty$ 且 $f,f_n$ 均可测，则以上还等价于：$(f_n)$ 的任意子列都有子列几乎处处收敛于 $f$。

**推论 5** @61

设全有限测度空间上的可测函数列 $f_n,g_n$ 分别依测度收敛于 $f,g$，则 $f_ng_n$ 依测度收敛于 $fg$；对任意 $p>0$，$|f_n|^p$ 依测度收敛于 $|f|^p$；若 $g_n,g$ 几乎处处非零，则 $f_n/g_n$ 依测度收敛于 $f/g$。

**定义 (Lebesgue 可测函数)** @61

设 $X$ 是 Lebesgue 可测集，$Y$ 是 Euclid 空间的 Borel 集。若映射 $f:X\to Y$ 对每个 Borel 集 $F\subseteq Y$ 都满足 $f^{-1}(F)$ 是 $X$ 的 Lebesgue 可测子集，则称 $f$ 为 Lebesgue 可测函数。

**例 4** @61

若 $X$ 是 Lebesgue 零测集，则 $X$ 上任意函数都是 Lebesgue 可测函数。

**定理 6 (Lusin)** @61

设 $f$ 是 $X$ 上的 Lebesgue 可测函数。对任意 $\delta>0$，存在包含于 $X$ 的闭集 $E$，使 $m(X\setminus E)<\delta$，且 $f$ 限制在 $E$ 上连续。

**定理 7 (Lusin)** @61

对 Lebesgue 可测函数 $f:X\to\mathbb R$ 及任意 $\delta>0$，存在连续函数 $g:X\to\mathbb R$，使$$m(\{f\ne g\})<\delta,\qquad \sup|g|(X)\leq\sup|f|(X).$$

**定理 8** @61

Lebesgue 可测函数 $f:X\to\mathbb C$ 在一个零测集外是 Borel 函数。

#### 习题（p62–64）

**习题 1** @62

设 $(X,\mu)$ 是全有限测度空间。可测函数列 $(f_n:X\to\mathbb C)$ 几乎处处逼近可测函数 $f$ 当且仅当对任何 $\varepsilon>0$，$$\lim_{n\to\infty}\mu\left(\bigcup_{m,l\ge n}\{|f_m-f_l|>\varepsilon\}\right)=0.$$

**习题 2** @62

设对任何 $x,y\in\mathbb R^n$ 成立 $f(x+y)=f(x)+f(y)$。试证明 Lebesgue 可测函数 $f:\mathbb R^n\to\mathbb R$ 是连续函数。

**习题 3** @62

将 $\mathbb R^n$ 看成 $\mathbb Q$ 上的向量空间，取其基 $B$。每个 $x\in\mathbb R^n$ 有唯一线性组合$$x=\sum_{e\in B}\alpha_e(x)e$$（系数 $\alpha_e(x)$ 都是有理数且不为零的系数仅有有限项）。

(1) 证明：对任何有理数 $r,s$ 和对任何向量 $x,y$ 成立 $\alpha_e(rx+sy)=r\alpha_e(x)+s\alpha_e(y)$。

(2) 证明：函数 $\alpha_e:\mathbb R^n\to\mathbb R$ 不是 Lebesgue 可测函数。

(3) 当 $b$ 是实数时，证明 $(\alpha_e<b)$ 是非 Lebesgue 可测集。

(4) 当 $b$ 是实数时，证明 $(\alpha_e\le b)$ 是非 Lebesgue 可测集。

(5) 当 $b$ 是有理数时，证明 $(\alpha_e=b)$ 是非 Lebesgue 可测集。

(6) 说明 $B$ 的势为 $\mathfrak c$（这保证了以下结论合理性）。

(7) 对于自然数 $k$，找出 $k+1$ 个有理线性无关的实数。

**习题 4** @62

设函数 $f:(a,b)\to\mathbb R$ 使 $a<x<y<b$ 时$$f\left(\frac{x+y}{2}\right)\le\frac{f(x)+f(y)}2.$$如果 $f$ 在开区间 $(x_0-r,x_0+r)$ 有上界，证明 $f$ 在 $x_0$ 连续。

**习题 5** @62

设 Lebesgue 可测函数 $f:\mathbb R\to\mathbb R$ 对任何实数 $x,y$ 成立$$f\left(\frac{x+y}{2}\right)\le\frac{f(x)+f(y)}2.$$证明 $f$ 是连续的下凸函数。

**习题 6** @62

找个闭集 $F$ 使 $m(\mathbb R\setminus F)<0.1$ 并且函数 $[x]$ 在 $F$ 上连续。

**习题 7** @62

写出并证明 Lusin 定理的逆命题。

**习题 8** @62

构造一个非 Borel 集的 Lebesgue 可测集。

**习题 9** @62

证明两个 Borel 函数 $f:X\to Y$ 和 $h:Y\to Z$ 的复合 $hf$ 是 Borel 函数。将 Borel 函数换成 Lebesgue 可测函数后的结论对吗？

**习题 10** @63

设 $f:X\to\mathbb R$ 是 Lebesgue 测度有限集上的 Lebesgue 简单函数而 $\delta>0$，证明有连续函数 $h:X\to\mathbb R$ 使 $\min f\le h\le\max f$ 且 $m(f\ne h)<\delta$。

**习题 11** @63

设 $f:[0,2\pi]\to\mathbb R$ 是 Lebesgue 可测函数，证明：

(1) 存在一列有理系数多项式 $(f_n)$ 在 $[0,2\pi]$ 上几乎处处逼近 $f$。

(2) 存在一列有理系数三角多项式 $(g_n)$ 在 $[0,2\pi]$ 上几乎处处逼近 $f$。

**习题 12** @63

证明存在 $[0,2\pi]$ 上的连续函数项级数 $h_1+h_2+\cdots$，将其添加括号后可以几乎处处逼近事先指定的任何 Lebesgue 可测函数 $f:[0,2\pi]\to\mathbb C$。

**习题 13** @63

考虑 Lebesgue 可测集 $X$ 上的函数，证明：

(1) 与一个 Lebesgue 可测函数几乎处处相等的函数也 Lebesgue 可测。

(2) Lebesgue 可测函数列的几乎处处收敛的极限是 Lebesgue 可测函数。

(3) Lebesgue 可测函数列依测度收敛的极限是 Lebesgue 可测函数。

(4) Lebesgue 可测集上几乎处处连续的函数是 Lebesgue 可测函数。

(5) 与一个连续函数几乎处处相等的函数是否几乎处处连续？

**习题 14** @63

求 Lebesgue 可测函数 $f:\mathbb R^n\to\mathbb R$ 全体 $\mathcal L$ 的势。

**习题 15** @63

设 $\mu(X)<+\infty$，证明对于可测函数列 $(f_n:X\to\mathbb C)$ 存在正数列 $(c_n)$ 使 $(c_nf_n)$ 几乎处处逼近 0。

**习题 16** @63

证明：对于全有限测度空间 $(X,\mu)$ 上几乎处处逼近 0 的可测函数列 $(f_n)$，存在数列 $(c_n)$ 使$$\sum_{n=1}^\infty|c_n|=+\infty\qquad\text{且}\qquad \sum_{n=1}^\infty|c_nf_n(x)|<+\infty.$$

**习题 17** @63

设 $(X,\mu)$ 是全有限测度空间。设可测函数列 $(f_n:X\to\mathbb K)$ 依测度收敛于可测函数 $f:X\to\mathbb K$。如果 $\varphi:\mathbb K\to\mathbb C$ 是连续函数，证明复合函数列 $(\varphi\circ f_n)$ 依测度逼近 $\varphi\circ f$，其中 $\mathbb K$ 代表 $\mathbb R$ 或 $\mathbb C$。

**习题 18** @63

设测度空间 $(X,\mu)$ 上函数列 $(f_{ij})_{i,j\ge1}$ 依测度逼近函数 $f$，而函数列 $(f_i)_{i\ge1}$ 依测度逼近函数 $f$，证明 $(f_{ij})$ 有子列依测度逼近 $f$。

**习题 19** @63

设测度空间 $(X,\mu)$ 上可测函数列 $(f_n)$ 依测度逼近可测函数 $f$，而且当 $n\ge1$ 时 $f_n\le f_{n+1}$，证明 $(f_n)$ 几乎处处逼近 $f$。

**习题 20** @63

设 $(X,\mathcal S,\mu)$ 是 $\sigma$-有限测度空间。将 $\mathcal S$ 中成员称为可测集，而将 $\mathcal S^*$ 中成员称为 $\mu^*$-可测集。设 $E$ 是 $\mu^*$-可测集而 $f$ 是 $E$ 上 $\mu^*$-可测函数——当 $F$ 是 $\mathbb R$ 中 Borel 集时，$f^{-1}(F)$ 是 $E$ 中 $\mu^*$-可测集。证明 $E$ 有可测集 $G$ 使 $\mu^*(E\setminus G)=0$ 且 $f$ 限制在 $G$ 上是可测函数。

**习题 21** @64

设函数序列 $(f_n:X\to\mathbb R)$ 点态递增至函数 $f:X\to\mathbb R$。当 $c$ 是实数时，证明集列 $((f_n>c))_{n\ge1}$ 递增至 $(f>c)$。

**习题 22** @64

证明：集列 $((f\le1-1/n))_{n\ge1}$ 递增且其极限是 $(f<1)$。

**习题 23** @64

设 $(c_n)$ 是正实数列使 $\lim_{n\to\infty}c_n=0$ 且 $\sum_{n=1}^\infty c_n=+\infty$。设 $f:X\to\overline{\mathbb R}$ 是非负可测函数，证明有可测集列 $(E_n)$ 使$$f=\sum_{n=1}^\infty c_n\chi_{E_n}.$$

**习题 24** @64

设 $\lambda$ 是 $2^X$ 上的外测度。称 $X$ 的子集 $E$ 为 $\lambda$-可测的是指$$\lambda(F)=\lambda(F\cap E)+\lambda(F\setminus E)\quad(F\subseteq X).$$对于函数 $f:X\to\overline{\mathbb R}$，证明以下条件等价：

(1) $f$ 是 $\lambda$-可测函数：当 $b$ 是实数时，$(f\ge b)$ 是 $\lambda$-可测集。

(2) 对于 $X$ 的子集 $F$ 且当 $-\infty<a<b<+\infty$ 时，$$\lambda(F\cap(f\le a))+\lambda(F\cap(f\ge b))\le\lambda(F).$$

**习题 25** @64

设概率空间 $(X,\mu)$ 中可测集列 $(E_n)$ 的并为 $E$ 而交为 $F$。

(1) 当 $0<c<1$ 时总有个 $n$ 满足 $\mu(E_n)>c$，证明 $\mu(E)=1$。

(2) 设恒有 $\mu(E_n)=1$，证明 $\mu(F)=1$。

(3) 设 $\sup_{n\ge1}\mu(E_n)=1$ 而 $0<c<1$，则 $\mathbb Z_+$ 有可数子集 $J$ 使$$\sum_{i\in J}(1-\mu(E_i))<+\infty,\qquad \mu\left(\bigcap_{i\in J}E_i\right)>c.$$

**习题 26** @64

设 $(X,\mu)$ 是完全概率空间。设 $F$ 是 $X$ 中非可测集，证明有常数 $c$ 使 $0<c<1$ 且当 $E$ 是满足 $\mu(E)\ge c$ 的可测集时，$F\cap E$ 非可测。

**习题 27** @64

设 $(f_n:X\to\mathbb R)_{n\ge1}$ 是全有限测度空间 $(X,\mu)$ 上的可测函数列，证明 $(f_n)$ 几乎处处逼近 0 当且仅当 $(g_n)$ 依测度逼近 0，其中 $g_n=\sup_{k\ge n}|f_k|$。

**习题 28** @64

证明：测度空间 $(X,\mu)$ 上函数列 $(f_n)$ 依测度逼近 $f$ 当且仅当对任何 $\varepsilon>0$ 有个 $m$ 使 $n>m$ 时$$\mu^*(|f_n-f|\ge\varepsilon)<\varepsilon.$$

**习题 29** @64

计数测度空间 $(X,2^X,|\cdot|_0)$ 上函数列 $(f_n)$ 依测度逼近 $f$ 当且仅当 $(f_n)$ 一致逼近 $f$。

**习题 30** @64

设 $(X,\mu)$ 是测度空间。证明：

(1) $=$ 具有自反性、对称性与传递性。

(2) $\le$ 具有自反性与传递性，但不一定有反称性。

(3) $f=g$ 当且仅当 $f\le g$ 与 $g\le f$。

## 第3章 积分与可积性

### 3.1 积分及其性质（p65–70）

#### §3.1 积分及其性质

**定义 (非负可测函数的积分)** @65

在测度空间 $(X,\mu)$ 上，非负可测函数 $f:X\to[0,+\infty]$ 对应唯一的非负广义实数 $\int_X f(x)\,\mu(dx)$，使得：

1. 若 $f=\chi_E$，则 $\int_Xf\,d\mu=\mu(E)$；2. 若 $f_n\ge0$ 且 $f=\sum_{n\ge1}f_n$，则 $\int_Xf\,d\mu=\sum_{n\ge1}\int_Xf_n\,d\mu$。

记该积分为 $\int_X f\,d\mu$。它满足：若 $0\le c\le+\infty$，则 $\int_Xcf\,d\mu=c\int_Xf\,d\mu$；若 $f=\sum_nc_n\chi_{E_n}$、$c_n\ge0$ 且 $E_n$ 可测，则$$\int_X f\,d\mu=\sum_nc_n\mu(E_n).$$

**例 1 (Dirichlet 函数的积分)** @66

令 $D=\chi_{\mathbb Q}$，则其关于 Lebesgue 测度的积分为$$\int_{\mathbb R}D(x)\,m(dx)=m(\mathbb Q)=0.$$

**例 2 (计数测度下的积分)** @66

在计数测度空间 $(X,|\cdot|_0)$ 上，非负可测函数满足$$\int_X f(x)\,|dx|_0=\sum_{x\in X}f(x).$$

**例 3 (概率密度的构造)** @66

设 $(M,\mu)$ 是全 $\sigma$-有限测度空间且 $\mu(M)>0$。存在可测函数 $w$ 使 $0<w<+\infty$ 且 $\int_Mw\,d\mu=1$。具体地，取 $M$ 的测度有限可测划分 $\{E_n:n\in J\}$（零测集并入一个非零集），取 $a_n>0$ 且 $\sum_na_n=1$，令$$w=\sum_{n\in J}\frac{a_n\chi_{E_n}}{\mu(E_n)}.$$

**定义 (一般可测函数的积分)** @66

设 $f:X\to\overline{\mathbb R}$ 可测。若 $f^+$ 或 $f^-$ 在 $E$ 上可积，定义$$\int_Ef\,d\mu=\int_Ef^+\,d\mu-\int_Ef^-\,d\mu.$$若 $f:X\to\mathbb C$，且实部、虚部在 $E$ 上可积，则定义$$\int_Ef\,d\mu=\int_E\operatorname{Re}f\,d\mu+i\int_E\operatorname{Im}f\,d\mu.$$积分有限的函数称为可积函数。

**命题 (可列可加性)** @67

若 $f$ 在 $E$ 上可积，则它在每个可测子集上也可积；对可测划分 $E=\bigcup_nE_n$，$$\int_Ef(x)\,\mu(dx)=\sum_n\int_{E_n}f(x)\,\mu(dx).$$

**命题 (单调性)** @67

若可测实函数 $g\le h$，则 $g$ 的负部可积蕴含 $h$ 的负部可积，$h$ 的正部可积蕴含 $g$ 的正部可积。若 $g,h$ 均可积，则 $\int_Xg\,d\mu\le\int_Xh\,d\mu$，且积分相等当且仅当 $g=h$ 几乎处处。

**命题 (可积函数的零集与支集)** @67

若 $f$ 可积，则 $\{|f|>0\}$ 是 $\sigma$-有限集且 $f$ 几乎处处有限；$\int_X|f|\,d\mu=0$ 当且仅当 $f=0$ 几乎处处。

**命题 (线性、共轭与绝对可积性)** @67

积分满足线性、共轭关系，且$$\int_X(af+bg)\,d\mu=a\int_Xf\,d\mu+b\int_Xg\,d\mu,\qquad \overline{\int_Xf\,d\mu}=\int_X\overline f\,d\mu,$$$$\left|\int_Xf(x)\,\mu(dx)\right|\le\int_X|f(x)|\,\mu(dx).$$函数 $f$ 可积当且仅当 $|f|$ 可积。

**命题 (积分的逼近与绝对连续性)** @67

若 $g$ 可积且 $\varepsilon>0$，存在有限测度集 $E$ 使 $g$ 在 $E$ 上有界且 $\int_{X\setminus E}|g|\,d\mu<\varepsilon$。另对任意 $\varepsilon>0$，存在 $\delta>0$ 使 $\mu(F)<\delta$ 时 $\int_F|g|\,d\mu<\varepsilon$。

**例 4 (零测集上的积分)** @67

可测零集 $E$ 上任一可测函数 $f$ 的积分均为 $0$。因此在零测集上改变函数值不影响积分。

**例 5 (Dirac 测度的积分)** @68

在可测空间 $(X,\mathcal S)$ 上取 Dirac 测度 $\delta_a(E)=\chi_E(a)$，则任意可测函数 $f$ 都可积且$$\int_Xf\,d\delta_a=f(a).$$

**定理 1 (Lebesgue 判别准则)** @68

有界函数 $f:[a,b]\to\mathbb R$ Riemann 可积，当且仅当其不连续点全体是 Lebesgue 零集；此时 Lebesgue 积分与 Riemann 积分相等。

**例 6 (高斯积分的矩)** @68

对 $a>0$ 及实数 $b$，$$\int_{-\infty}^{+\infty}e^{-ax^2}\frac{(bx)^{2n}}{(2n)!}\,dx=\sqrt{\frac\pi a}\left(\frac{b^2}{4a}\right)^n\frac1{n!}.$$

**例 7 ($\sin x/x$ 的 Lebesgue 可积性)** @68

令 $f(x)=\sin x/x$ 且 $f(0)=1$。其广义 Riemann 积分为 $\pi$，但 $|f|$ 不是广义 Riemann 可积函数，故 $f$ 不是 Lebesgue 可积函数；$|f|^2$ 是 Lebesgue 可积函数，且$$\int_{-\infty}^{+\infty}\left(\frac{\sin x}{x}\right)^2dx=\pi.$$

#### 习题（p69–71）

**习题 1** @69

设 $f$ 是可测空间 $(X,\mathcal S)$ 上非负可测函数。若 $J$ 是定向集而 $(\mu_i)_{i\in J}$ 是 $\mathcal S$ 上一簇测度使 $i\le j$ 时 $\mu_i\le\mu_j$，命 $\mu(E)=\sup_{i\in J}\mu_i(E)$，证明 $\mu$ 是测度且$$\sup_{i\in J}\int_X f\,d\mu_i=\int_X f\,d\mu.$$

**习题 2** @69

设 $(X,\mu)$ 是全有限测度空间，证明可测函数 $f:X\to\mathbb C$ 可积当且仅当级数$$\sum_{n=1}^{\infty}n\,\mu(n\le|f|<n+1)$$可和，当且仅当级数$$\sum_{n=1}^{\infty}\mu(|f|\ge n)$$可和。

**习题 3** @69

设 $g$ 是测度空间 $(X,\mu)$ 上复值可测函数。

(1) 如果 $E$ 是测度有限集且 $g$ 在 $E$ 上有界，证明 $g$ 在 $E$ 上可积。

(2) 当 $X_0$ 是 $\sigma$-有限集时，证明有递增至 $X_0$ 的测度有限序列 $(E_n)$ 使 $g$ 在每个 $E_n$ 上有界。

**习题 4** @69

设全 $\sigma$-有限测度空间 $(X,\mu)$ 上可测函数 $g,h:X\to\mathbb R$ 满足：当 $E$ 是使 $g(E)\cup h(E)$ 有界的测度有限集时，$\int_Eg\,d\mu\le\int_Eh\,d\mu$。证明 $g\le h$。

**习题 5** @69

设 $K$ 是 Cantor 集而 $O$ 是构造 $K$ 时移去的开集。以下分段定义的函数 $f$ 是否 Riemann 可积或 Lebesgue 可积？在可能情形下求它的积分。

(1) 当 $x\in[0,1]\setminus\mathbb Q$ 时，$f(x)=\sin x$；当 $x\in[0,1]\cap\mathbb Q$ 时，$f(x)=x$。

(2) 当 $x\in K$ 时，$f(x)=x^2$；当 $x$ 在 $O$ 的某个第 $n$ 级构成区间时，$f(x)=2^{-n}$。

(3) 当 $x$ 在 $K\cap E$ 中时，$f(x)=\cos x$（其中 $E$ 是个非 Lebesgue 可测集）；当 $x$ 是 $[0,1]$ 中其它点时，$f(x)=x^4$。

(4) 当 $x$ 在 $K$ 中时，$f(x)=100$；当 $x$ 在 $O$ 的构成区间 $(a,b)$ 中时，$$f(x)=\sqrt{\frac{(b-a)^2}{4}-\left(x-\frac{a+b}{2}\right)^2}.$$

**习题 6** @69

设 $f:[0,1]\to\mathbb R$ 满足：$0<a<b<1$ 时，$f$ 在 $[a,b]$ 上 Riemann 可积。证明 $f$ 在 $[0,1]$ 上几乎处处连续。

**习题 7** @69

设 $[0,1]$ 上 Riemann 可积函数列 $(f_n)$ 一致逼近 $f$，证明 $f$ 也 Riemann 可积且$$\lim_{n\to\infty}\int_0^1f_n(x)\,dx=\int_0^1f(x)\,dx.$$

**习题 8** @70

设 $f$ 是全 $\sigma$-有限测度空间 $(X,\mu)$ 上有界非负可测函数。设常数 $c>0$ 和 $a>-1$ 使 $t>0$ 时，$\mu(f>t)<ct^a$。证明 $f$ 可积。

**习题 9** @70

设 $f:\mathbb R\to\mathbb R$ 是 Lebesgue 可积函数并且在原点可导。如果 $f(0)=0$，证明函数 $g(x)=f(x)/x$ 是 Lebesgue 可积函数。

**习题 10** @70

设 $f$ 是测度空间 $(X,\mu)$ 上只取正值的可测函数而 $0<\delta<1$。证明有常数 $c$ 使 $\mu(E)\ge\delta$ 的可测集 $E$ 满足不等式$$\int_E f\,d\mu\ge c.$$

**习题 11** @70

对于有界函数 $f:[0,1]\to\mathbb R$，以 $a_{ni}$ 和 $b_{ni}$ 分别记 $f$ 在区间 $[(i-1)/n!,i/n!]$ 上的下确界与上确界。定义 $[0,1]$ 上的阶梯函数的递增序列 $(g_n)$ 和递减序列 $(h_n)$ 使 $g_n(0)=h_n(0)=f(0)$ 且$$g_n(x)=a_{ni},\quad h_n(x)=b_{ni}:\quad \frac{i-1}{n!}<x\le\frac i{n!}.$$函数列 $(g_n)$ 和 $(h_n)$ 的极限分别记为 $g$ 和 $h$。证明：(1) 函数 $f$ 是 Riemann 可积的；(2) $g=h$；(3) $f$ 几乎处处连续，三者等价。

**习题 12** @70

设 $f$ 是 $(0,+\infty)$ 上非负 Lebesgue 可积函数，证明 $(0,+\infty)$ 上有非负 Lebesgue 可测函数 $g$ 使 $fg$ 可积且$$\lim_{x\to0+}g(x)=+\infty.$$

**习题 13** @70

设 $(X,\mu)$ 是全有限测度空间而 $f:X\to\overline{\mathbb R}$ 是非负可测函数。如果 $\delta>0$，记 $E_n=(n\delta-\delta\le f<n\delta)$ 和 $E=(f=+\infty)$，证明$$\sum_{n\ge1}n\delta\,\mu(E_n)+(+\infty)\mu(E)-\delta\mu(X)\le\int_Xf\,d\mu\le\sum_{n\ge1}n\delta\,\mu(E_n)+(+\infty)\mu(E).$$

**习题 14** @70

将 $[0,1)$ 中数 $x$ 写成 $p$-进制标准小数 $0.a_1a_2\cdots$ 后，$a_n$ 记成 $b_n(x)$。试证明 $b_n:[0,1)\to\mathbb R$ 是右连续的 Borel 函数并求 $\int_0^1b_n(x)\,dx$。

**习题 15** @70

设全有限测度空间 $(X,\mu)$ 上可积函数列 $(f_n)$ 一致收敛于 $f$，证明 $f$ 可积且$$\lim_{n\to\infty}\int_X|f_n-f|\,d\mu=0.$$

**习题 16** @70

设 $f:X\to\mathbb R$ 是全限测度空间 $(X,\mu)$ 上非负可测函数，证明$$\lim_{n\to\infty}\sum_{i=1}^{\infty}\frac{i-1}{n}\,\mu\left(\frac{i-1}{n}\le f<\frac in\right) =\lim_{n\to\infty}\sum_{i=1}^{\infty}\frac in\,\mu\left(\frac{i-1}{n}\le f<\frac in\right)=\int_Xf\,d\mu.$$

**习题 17** @71

设 $f$ 是有限测度空间 $(X,\mu)$ 上非负可测函数。当 $\mathcal D$ 取遍 $X$ 的由有限个可测集组成的可测划分时，证明$$\sup_{\mathcal D}L(f,\mathcal D)=\int_Xf\,d\mu,$$其中$$L(f,\mathcal D)=\sum_{A\in\mathcal D}\inf f(A)\,\mu(A).$$

**习题 18 (积分第一均值定理)** @71

设测度空间 $(X,\mu)$ 上函数 $f:X\to\overline{\mathbb R}$ 的积分存在。设 $-\infty\le a\le b\le+\infty$ 使 $a\le f\le b$，则$$a\mu(X)\le\int_Xf\,d\mu\le b\mu(X).$$

**习题 19** @71

试证明 $f:X\to\mathbb C$ 是一个子集 $E$ 的特征函数当且仅当 $f^2=f$。

**习题 20** @71

设 $f$ 是全 $\sigma$-有限测度空间 $(X,\mu)$ 上复值可测函数使$$\int_X f^i\overline{f^j}\,d\mu=100\qquad(i,j=1,2,\ldots).$$证明 $f$ 与一个可测集 $E$ 的特征函数几乎处处相等。

### 3.2 积分极限定理（p71–74）

#### §3.2 积分极限定理

称测度空间 $X$ 上函数族 $\{f_i:i\in I\}$ 的控制函数为函数 $g$，若每个 $i\in I$ 都有 $|f_i|\le g$。

**定理 1 (Lebesgue 控制收敛定理)** @71

设 $(X,\mu)$ 为测度空间，可测函数列 $(f_n)$ 依测度收敛或几乎处处收敛于可测函数 $f$。若存在可积控制函数 $g$ 使 $|f_n|\le g$，则 $f_n$ 与 $f$ 都可积，且$$\lim_{n\to\infty}\int_Xf_n(x)\,\mu(dx)=\int_Xf(x)\,\mu(dx).$$

**例 1 (对数积分极限)** @71

由 $n\ln\!\left(1+\frac1{n(1+x^2)}\right)\le\frac1{1+x^2}$，有$$\lim_{n\to\infty}\int_{\mathbb R}n\ln\!\left(1+\frac1{n(1+x^2)}\right)dx=\int_{\mathbb R}\frac{dx}{1+x^2}=\pi.$$

**注 (控制函数不可省略)** @71

函数列 $f_n(x)=n/(n^2+x^2)$ 在 $\mathbb R$ 上逐点收敛于 $0$，但 $\int_{\mathbb R}f_n(x)\,dx=\pi$，故没有可积控制函数时，不能由逐点收敛推出积分收敛。

**例 2 (变换积分区间的极限)** @72

令 $f_n(x)=((1+x/n)^n\sqrt[n]{x})^{-1}$，$x>0,n\ge2$。有 $f_n(x)\le x^{-1/2}$（$0<x\le1$）、$f_n(x)\le4/x^2$（$x\ge1$），且 $f_n(x)\to e^{-x}$。故由控制收敛，$$\lim_{n\to\infty}\int_0^{+\infty}\frac{dx}{(1+x/n)^n\sqrt[n]{x}}=\int_0^{+\infty}e^{-x}\,dx=1.$$

**定理 (有界收敛定理)** @72

在全有限测度空间 $(X,\mu)$ 上，若可测函数列 $f_n$ 依测度或几乎处处收敛于 $f$，且存在有限常数 $c$ 使 $|f_n|\le c$，则$$\lim_{n\to\infty}\int_Xf_n(x)\,\mu(dx)=\int_Xf(x)\,\mu(dx).$$

**例 3 (幂函数列的积分极限)** @72

由有界收敛定理，$$\lim_{n\to\infty}\int_0^\pi(\sin x)^n\,dx=0.$$

**定理 2 (单调收敛定理，Levi 引理)** @72

设 $f_n,f$ 是 $(X,\mu)$ 上的可测函数。若负部可积函数列 $f_n:X\to\overline{\mathbb R}$ 递增收敛于 $f$，则$$\lim_{n\to\infty}\int_Xf_n(x)\,\mu(dx)=\int_Xf(x)\,\mu(dx).$$若正部可积函数列 $(f_n)$ 递减收敛于 $f$，上述等式也成立。

**例 4 (移动区间上的积分极限)** @72

用特征函数把积分区间写成固定的 $[0,+\infty)$ 后，单调收敛定理给出$$\lim_{n\to\infty}\int_0^n\left(1+\frac xn\right)^ne^{-2x}\,dx=\int_0^{+\infty}e^{-x}\,dx=1.$$

**定理 3 (Fatou 引理)** @73

设 $(f_n:X\to\overline{\mathbb R})$ 是测度空间 $(X,\mu)$ 上的可测函数列。

1. 若存在负部可积函数 $g$ 使每个 $f_n\ge g$，则$$\int_X\liminf_{n\to\infty}f_n(x)\,\mu(dx)\le\liminf_{n\to\infty}\int_Xf_n(x)\,\mu(dx).$$2. 若存在正部可积函数 $g$ 使每个 $f_n\le g$，则$$\limsup_{n\to\infty}\int_Xf_n(x)\,\mu(dx)\le\int_X\limsup_{n\to\infty}f_n(x)\,\mu(dx).$$

**定理 4 (级数逐项积分)** @73

若可测函数列 $(f_n)$ 满足 $\sum_{n=1}^\infty\int_X|f_n|\,d\mu<+\infty$，则 $\sum_{n=1}^\infty f_n$ 几乎处处收敛于可积函数 $f$，且$$\int_Xf(x)\,\mu(dx)=\sum_{n=1}^\infty\int_Xf_n(x)\,\mu(dx).$$

**例 5 (Fatou 引理的应用)** @73

若可测函数列 $f_n$ 几乎处处收敛于 $f$，且 $\sup_{n\ge1}\int_X|f_n|\,d\mu<+\infty$，则 $f$ 可积。

**例 6 (高斯余弦积分)** @73

对 $a>0$，$$\int_{\mathbb R}e^{-ax^2}\cos(bx)\,dx=\sqrt{\frac\pi a}\exp\!\left(-\frac{b^2}{4a}\right).$$

#### 习题（p74）

**习题 1** @74

求极限$$\lim_{n\to\infty}\int_1^{+\infty}\frac{n^2xe^{-n^2x^2}}{1+x^2}\,dx.$$

**习题 2** @74

用 Egorov 定理证明有界收敛定理。

**习题 3** @74

用有界收敛定理证明控制收敛定理与单调收敛定理。

**习题 4** @74

设非负可积函数列 $(f_n:X\to\mathbb R)$ 依测度收敛于非负可积函数 $f:X\to\mathbb R$。如果$$\lim_{n\to\infty}\int_Xf_n\,d\mu=\int_Xf\,d\mu,$$求极限 $\lim_{n\to\infty}\int_X|f_n-f|\,d\mu$。

**习题 5** @74

设 $f:\mathbb R\to\mathbb C$ 的 Lebesgue 积分为 10。求证函数项级数$$\sum_{n=1}^{+\infty}f(n^2x)$$几乎处处收敛于一个可积函数 $g(x)$，并求 $g$ 的 Lebesgue 积分。

**习题 6** @74

设 $f:[0,1]\to\mathbb R$ 是 Lebesgue 可测函数，证明$$\lim_{n\to\infty}\int_0^1|\cos(\pi f(x))|^n\,dx=m(f^{-1}(\mathbb Z)).$$

**习题 7** @74

求

(1) $\displaystyle\int_0^1\frac{\ln x}{1-x}\,dx$；

(2) $\displaystyle\lim_{n\to\infty}\int_0^n\left(1-\frac xn\right)^n\exp\frac x2\,dx$。

**习题 8** @74

设测度空间 $(X,\mu)$ 上可测函数列 $(f_n)$ 恒满足$$\int_X|f_n|\,d\mu\le\frac1{n^2},$$证明 $(f_n)$ 几乎处处收敛于 0。

**习题 9** @74

设 $(E_n)$ 是概率空间 $(X,\mu)$ 中可测集列恒使 $\mu(E_n)\ge0.2$。设 $(a_n)$ 是非负数列使级数 $\sum_{n=1}^\infty a_n\chi_{E_n}$ 几乎处处收敛，证明 $\sum_{n=1}^\infty a_n$ 收敛。

**习题 10** @74

设 $l$ 是正整数，求极限$$\lim_{n\to\infty}\int_a^b(\cos nx)^{2l}\,dx.$$

**习题 11** @74

设 $f$ 和 $f_n$ 是全 $\sigma$-有限测度空间 $(X,\mu)$ 上可积函数使对任何可测集 $E$，数列 $\left(\int_Ef_n\,d\mu\right)_{n\ge1}$ 递增至 $\int_Ef\,d\mu$。证明 $(f_n)_{n\ge1}$ 几乎处处递增至 $f$。

**习题 12** @74

设 $f$ 是测度空间 $(X,\mu)$ 上广义实值可测函数。如果有 $X$ 上可积函数 $g$ 和可积函数 $h$ 使 $g\le f\le h$，证明 $f$ 可积。

### 3.3 重积分与累次积分（p75–80）

#### §3.3 重积分与累次积分

**定理 1 (乘积测度与截面)** @75

设 $(X,\mathcal R,\mu)$ 与 $(Y,\mathcal S,\nu)$ 是 $\sigma$ 有限测度空间，$G\in\mathcal R\times\mathcal S$。对截面$$ G_x=\{y\in Y:(x,y)\in G\},\qquad G^y=\{x\in X:(x,y)\in G\}, $$函数 $x\mapsto\nu(G_x)$ 与 $y\mapsto\mu(G^y)$ 分别是 $X,Y$ 上非负可测函数，且$$ \int_X\nu(G_x)\,\mu(dx)=\int_Y\mu(G^y)\,\nu(dy). $$

**定义 (乘积测度)** @75

乘积可测空间上的测度 $\mu\times\nu$ 由矩形测度 $(\mu\times\nu)(E\times F)=\mu(E)\nu(F)$ 唯一确定，称为乘积测度。$\mu\times\nu$ 是 $\sigma$ 有限测度。

**命题 (乘积测度的完备性与截面)** @75

完备测度的乘积测度未必完备。高维 Lebesgue 可测函数的截面未必是 Lebesgue 可测函数；若不考虑完备性，对 Borel 空间，Borel 可测函数的截面仍是 Borel 函数。

**例 1 (非负可测函数积分的几何意义)** @76

设 $f:X\to[0,+\infty]$ 可测，令$$ G=\{(x,y):x\in X,\ 0\le y\le f(x)\}. $$则 $G$ 是乘积可测集，且 $(\mu\times m)(G)=\int_X f\,d\mu$；它可理解为函数图像下方区域的面积。

**定理 2 (Tonelli)** @76

设 $(X,\mu)$、$(Y,\nu)$ 是 $\sigma$ 有限测度空间，$f$ 是乘积测度空间 $(X\times Y,\mu\times\nu)$ 上的非负可测函数，则：

(1) $x\mapsto\int_Y f(x,y)\,\nu(dy)$ 在 $X$ 上非负可测。

(2) $y\mapsto\int_X f(x,y)\,\mu(dx)$ 在 $Y$ 上非负可测。

(3)$$ \int_{X\times Y} f\,d(\mu\times\nu) =\int_X\!\left(\int_Y f\,d\nu\right)d\mu =\int_Y\!\left(\int_X f\,d\mu\right)d\nu. $$

对一般乘积可测函数，若 $g(x)=\int_Y f(x,y)\,\nu(dy)$ 在 $X\setminus X_0$ 上存在且 $X_0$ 是 $\mu$ 零集，则$$ \int_{X\setminus X_0}g(x)\,\mu(dx) =\int_X\!\left(\int_Y f(x,y)\,\nu(dy)\right)\mu(dx), $$只要相应积分存在；反向累次积分同理。

**定理 3 (Fubini)** @76

设 $f$ 在乘积测度空间 $(X\times Y,\mu\times\nu)$ 上可积，则两个累次积分存在且$$ \int_{X\times Y} f\,d(\mu\times\nu) =\int_X\!\left(\int_Y f\,d\nu\right)d\mu =\int_Y\!\left(\int_X f\,d\mu\right)d\nu. $$

**例 2 (累次积分相等但不可积)** @77

在 $X=Y=[-1,1]$ 上取 Lebesgue 测度，令$$ f(x,y)=\begin{cases}\dfrac{xy}{(x^2+y^2)^2},&x^2+y^2\ne0,\\[4pt]0,&x^2+y^2=0.\end{cases} $$则 $f$ 是 Borel 函数，两个累次积分都为 $0$，但 $f$ 在 $[0,1]\times[0,1]$ 上不可积，故 $f$ 在 $X\times Y$ 上不可积。

**定理 4 (可测集上的累次积分)** @77

设 $G$ 是乘积测度空间 $(X\times Y,\mu\times\nu)$ 的可测集。则$$ \{x:\nu(G_x)>0\}\in\mathcal R,\qquad \{y:\mu(G^y)>0\}\in\mathcal S. $$若 $f$ 在 $G$ 上可积，则$$ \int_G f\,d(\mu\times\nu) =\int_{\{x:\nu(G_x)>0\}}\!\mu(dx)\int_{G_x}f(x,y)\,\nu(dy) =\int_{\{y:\mu(G^y)>0\}}\!\nu(dy)\int_{G^y}f(x,y)\,\mu(dx). $$

**例 3 (圆盘上的累次积分)** @77

令 $D=\{(x,y)\in\mathbb R^2:x^2+y^2\le r^2\}$。对可积函数 $f$，$$ \int_D f(x,y)\,dx\,dy =\int_{-r}^{r}\!dx\int_{-\sqrt{r^2-x^2}}^{\sqrt{r^2-x^2}} f(x,y)\,dy. $$

**定理 5 (实变量换元不等式)** @77

设 $X,Y$ 是 $\mathbb R^n$ 中的非空开集，$f:X\to Y$ 连续可微。若 $E$ 是 $X$ 中的 Lebesgue 可测集，则 $f(E)$ 是 $Y$ 中的 Lebesgue 可测集，且$$ m(f(E))\leq\int_E|\det f'(x)|\,m(dx). $$若 $g$ 是 $Y$ 上非负 Borel 函数，则$$ \int_{f(X)}g(y)\,m(dy)\leq\int_X g(f(x))|\det f'(x)|\,m(dx). $$

**定理 6 (实变量换元公式)** @78

设 $f:X\to Y$ 是 $\mathbb R^n$ 中非空开集之间的 $C^1$ 同胚。集合 $E\subseteq X$ 是 Lebesgue 可测集，当且仅当 $f(E)$ 是 Lebesgue 可测集；此时$$ m(f(E))=\int_E|\det f'(x)|\,m(dx). $$对 $Y$ 上 Lebesgue 可测函数 $g$，在一边有意义时，$$ \int_Y g(y)\,m(dy)=\int_Xg(f(x))|\det f'(x)|\,m(dx). $$

**推论 (Lebesgue 积分的平移不变性)** @78

对 $u\in\mathbb R^n$，$$ \int_{\mathbb R^n}f(x+u)\,dx=\int_{\mathbb R^n}f(x)\,dx. $$

**命题 (旋转不变球面测度)** @78

在单位球面 $S^{n-1}$ 的 Borel 集代数上，存在唯一的旋转不变测度 $\sigma_{n-1}$，其总测度为$$ \sigma_{n-1}(S^{n-1})=\frac{2^{\lfloor(n+1)/2\rfloor}\pi^{\lfloor n/2\rfloor}n}{n!!},\qquad n!!=\begin{cases}1\cdot3\cdots n,&n\text{ 为奇数},\\2\cdot4\cdots n,&n\text{ 为偶数}. \end{cases} $$当 $n=2$ 时，$\sigma_1(S^1)=2\pi$；当 $n=3$ 时，$\sigma_2(S^2)=4\pi$。

**命题 ($\mathbb R^n$ 上的极坐标公式)** @78

对可积函数，$$ \int_{\mathbb R^n} f(x)\,m(dx) =\int_{S^{n-1}}\!\sigma_{n-1}(dy)\int_0^{+\infty}f(ry)r^{n-1}\,dr. $$

**例 (平面与空间的极坐标公式)** @78

平面极坐标 $x=r\cos\theta,y=r\sin\theta$ 下，$$ \int_{\mathbb R^2}f(x,y)\,dx\,dy =\int_0^{2\pi}\!d\theta\int_0^{+\infty}f(r\cos\theta,r\sin\theta)r\,dr. $$空间球坐标 $x=r\sin\varphi\cos\theta,y=r\sin\varphi\sin\theta,z=r\cos\varphi$ 下，$$ \int_{\mathbb R^3}f(x,y,z)\,dx\,dy\,dz =\int_0^{2\pi}\!d\theta\int_0^\pi\!d\varphi\int_0^{+\infty}f(r\sin\varphi\cos\theta,r\sin\varphi\sin\theta,r\cos\varphi)r^2\sin\varphi\,dr. $$

**定理 7 (全纯映射的面积不等式)** @79

设 $f:X\to Y$ 是 $\mathbb C^n$ 的开集之间的全纯映射。若 $E$ 是 $X$ 的 Lebesgue 可测集，则 $f(E)$ 是 $Y$ 的 Lebesgue 可测集，且$$ m(f(E))\leq\int_E|\det f'(z)|^2\,m(dz). $$这里 $f'(z)=[\partial f_i(z)/\partial z_j]_{n\times n}$。当 $f$ 是双全纯映射时，$E$ 可测当且仅当 $f(E)$ 可测，且上述测度不等式成为等式；对 $Y$ 上 Lebesgue 可测函数 $g$，$$ \int_Y g(w)\,m(dw)=\int_X g(f(z))|\det f'(z)|^2\,m(dz) $$在一边有意义时成立。

#### 习题（p79–81）

**习题 1** @79

证明平面子集 $E=\{(x,y)\mid xy\in\mathbb Q\}$ 是 Borel 集并求其 Lebesgue 测度。

**习题 2** @79

求平面子集 $E$ 的 Lebesgue 测度，其中$$E=\{(x,y)\mid 0\le x,y\le1:\ \sin x<1/2,\ \cos(x+y)\notin\mathbb Q\}.$$

**习题 3** @79

设 $E$ 与 $F$ 是 $\mathbb R^n$ 中的 Borel 集。证明 $x\mapsto m((E-x)\cap F)$ 是非负 Borel 函数并用 $E$ 和 $F$ 的 Lebesgue 测度表达积分$$\int_{\mathbb R^n}m((E-x)\cap F)\,dx.$$

**习题 4** @79

设 $(X,\mu)$ 是概率空间而函数 $f:X\to[1,+\infty)$ 是可测函数，证明$$\left(\int_Xf\,d\mu\right)\left(\int_X\ln f\,d\mu\right)\le\int_Xf\ln f\,d\mu.$$

**习题 5** @79

计算积分$$\int_{\mathbb Z_+}\mu(di)\int_{\mathbb Z_+}f(i,j)\,\mu(dj)\quad\text{和}\quad\int_{\mathbb Z_+}\mu(dj)\int_{\mathbb Z_+}f(i,j)\,\mu(di).$$其中 $\mu$ 是计数测度，而 $f(i,i)=-2^{-i}$，$f(i,i+1)=2^{-i}$，在其余情形 $f(i,j)=0$。

**习题 6** @80

设 $f(x)=x^3$。试证明 $f$ 将实直线上的 Lebesgue 可测集（或 Lebesgue 零集）映射成为 Lebesgue 可测集（或 Lebesgue 零集）。

**习题 7** @80

求积分$$\int_{\mathbb R^n}\exp(-|x|^2)\,dx,$$其中 $|x|^2=x_1^2+\cdots+x_n^2$。

**习题 8 (Sard)** @80

设 $X$ 和 $Y$ 是 $\mathbb R^n$ 中非空开集而 $\varphi:X\to Y$ 是连续可微，证明 $\varphi$ 将其临界点（使 $\varphi'(x)$ 不可逆的点 $x$）全体 $C$ 映为 Lebesgue 零集。

**习题 9** @80

设 $D$ 为 Dirichlet 函数而 $R$ 为 Riemann 函数，$Z=(0,1]\times(0,1]$，求积分$$\int_Z(R(xy)+D(xy))\,dx\,dy.$$

**习题 10** @80

设 $Y$ 是可测空间，函数 $f:\mathbb R\times Y\to\mathbb C$ 使 $a\in\mathbb R$ 时截口 $f(a,\cdot)$ 是可测函数；$b\in Y$ 时截口 $f(\cdot,b)$ 是连续函数。证明 $f$ 是可测函数。

**习题 11** @80

设 $(X,\mu)$ 和 $(Y,\nu)$ 是全 $\sigma$-有限测度空间而 $f:X\times Y\to\overline{\mathbb R}$ 是可测函数。设关于 $\mu$ 的几乎所有 $x\in X$ 使截口 $f(x,\cdot)$ 关于 $\nu$ 几乎处处有限，试证明关于 $\nu$ 的几乎所有 $y\in Y$ 使截口 $f(\cdot,y)$ 关于 $\mu$ 几乎处处有限。

**习题 12** @80

判断以下函数在正方形 $(0,1]\times(0,1]$ 上是否可积：$$f(x,y)=\frac{x^2-y^2}{(x^2+y^2)^2}.$$

**习题 13** @80

设 $(X,\mu)$ 和 $(Y,\nu)$ 是概率空间而 $E$ 是乘积测度空间 $(X\times Y,\mu\times\nu)$ 的可测集使$$\mu\{x\in X\mid\nu(E_x)\ge0.5\}=1,$$证明$$\nu\{y\in Y\mid\mu(E^y)\ge0.5\}>0.$$

**习题 14** @80

全 $\sigma$-有限测度空间 $(X,\mu)$ 上可测函数 $f$ 的分布函数 $\lambda_f:t\mapsto\mu(|f|>t)$ 是正半轴上右连续的非负递减函数。证明：当 $0<p<+\infty$ 时，$$\int_X|f|^p\,d\mu=\int_0^{+\infty}p\lambda_f(t)t^{p-1}\,dt.$$

**习题 15 (祖庚原理或 Cavalieri 原理)** @80

设 $(X,\mu)$ 和 $(Y,\nu)$ 是 $\sigma$-有限测度空间。如果 $G$ 和 $H$ 是 $(X\times Y,\mu\times\nu)$ 的可测集使 $\nu(G_x)=\nu(H_x)$ 对 [几乎] 所有 $x\in X$ 成立，则 $(\mu\times\nu)(G)=(\mu\times\nu)(H)$。

**习题 16** @80

作计数测度空间 $(\mathbb Z,2^{\mathbb Z},\mu)$ 和概率空间 $([0,1),\mathcal B[0,1),m)$，证明$$ (\mathbb Z,2^{\mathbb Z},\mu)\times([0,1),\mathcal B[0,1),m)\cong(\mathbb R,\mathcal B_1,m).$$

**习题 17** @81

作概率空间 $(X_i,\mathcal S_i,\mu_i)=(\{0,1\},2^{\{0,1\}},\mu_i)$ 使 $\mu_i\{0\}=\mu_i\{1\}=0.5$（$i=1,2,\ldots$）。作乘积空间$$(X,\mathcal S,\mu)=\prod_{n=1}^{\infty}(X_i,\mathcal S_i,\mu_i).$$将 $\mathcal S$ 中成员称为 $X$ 的 Borel 集。

(1) 对于 $x\in X$，证明单点集 $\{x\}$ 是 Borel 集且 $\mu\{x\}=0$。

(2) 设 $\pi_i:X\to X_i$ 是向第 $i$ 个分量的投影，命$$F=\{x\in X\mid\exists n\ \forall i\ge n:\ \pi_i(x)=1\},\qquad Y=X\setminus F,$$证明它们是 $X$ 的 Borel 集且 $\mu(F)=0$。

(3) 对于 $x\in Y$，作二进位标准小数$$f(x)=\sum_{n\ge1}\frac{x_n}{2^n}.$$证明 $f:Y\to[0,1)$ 是 Borel 同构且当 $G$ 为 $[0,1)$ 中 Borel 集时，$\mu f^{-1}(G)=m(G)$。

### 3.4 几个积分不等式（p81–86）

#### §3.4 几个积分不等式

**定义 ($L^p$ 模)** @81

设 $0<p<+\infty$，$f$ 是测度空间 $(X,\mu)$ 上的可测函数，定义$$ \|f\|_p=\left(\int_X|f(x)|^p\,\mu(dx)\right)^{1/p}. $$称其为 $f$ 的 $L^p$ 模；当它有限时，称 $f$ 为 $p$ 方可积。

**定义 (本性最大模)** @81

定义$$ \|f\|_\infty=\min\{a\in[0,+\infty]:\mu(|f|>a)=0\} =\min\{\sup_{x\in X\setminus E}|f(x)|:\mu(E)=0\}. $$称其为 $f$ 的本性最大模；有限时称 $f$ 本性有界。

**例 ($[1,+\infty)$ 上的 $1/x$)** @81

当 $p>1$ 时，$[1,+\infty)$ 上的函数 $g(x)=1/x$ 关于 Lebesgue 测度的 $L^p$ 模为 $\|g\|_p=(p-1)^{-1/p}$。

**例 1 (本性最大模小于上确界)** @81

令 $X=[0,1]\cup\{2\}$，$f(2)=1$，而 $f(x)=0$（$0\leq x\leq1$）。则 $f$ 连续，$\|f\|_\infty=0$，但 $\sup_{x\in X}|f(x)|=1$。

**命题 1 ($L^p$ 模的基本性质)** @81

以下结论对测度空间 $(X,\mu)$ 上的可测函数成立。

(1) 非负性：$0\leq\|f\|_p$，且等号成立当且仅当 $f=0$ 几乎处处。

(2) 齐次性：对复数 $a$，$\|af\|_p=|a|\|f\|_p$。

**命题 1 (Chebyshev 不等式)** @81

对 $0<p<+\infty$，$$ \varepsilon^p\mu(|f|\geq\varepsilon)\leq\|f\|_p^p. $$

**命题 1 (插值不等式)** @81

设 $0<p_1<p<p_2\leq+\infty$，并令$$ \theta=\frac{p_1(p_2-p)}{p(p_2-p_1)}. $$则$$ \|f\|_p\leq\|f\|_{p_1}^{\theta}\|f\|_{p_2}^{1-\theta} \leq\max\{\|f\|_{p_1},\|f\|_{p_2}\}. $$

**命题 1 (Hölder 不等式)** @82

设 $0<p,p_1,\ldots,p_n\leq+\infty$ 且 $1/p=\sum_{i=1}^n1/p_i$，则$$ \|f_1\cdots f_n\|_p\leq\prod_{i=1}^n\|f_i\|_{p_i}. $$若 $p_i$ 与 $\|f_i\|_{p_i}$ 都有限，则等号成立当且仅当$$ \left(\frac{|f_1|}{\|f_1\|_{p_1}}\right)^{p_1} \stackrel{m}{=}\cdots\stackrel{m}{=} \left(\frac{|f_n|}{\|f_n\|_{p_n}}\right)^{p_n}. $$

**命题 1 (Minkowski 不等式)** @82

设 $1\leq p\leq+\infty$，则$$ \|f_1+f_2\|_p\leq\|f_1\|_p+\|f_2\|_p. $$若 $p<+\infty$ 且 $\|f_i\|_p$ 都有限，等号成立当且仅当$$ \frac{f_1}{\|f_1\|_p}\stackrel{m}{=}\frac{f_2}{\|f_2\|_p}. $$

**命题 1 (乘积空间上的 Minkowski 不等式)** @82

设 $f$ 是全 $\sigma$ 有限乘积测度空间 $(X\times Y,\mu\times\nu)$ 上的可测函数，$1\leq p<+\infty$，则$$ \left(\int_X\left(\int_Y|f(x,y)|\,\nu(dy)\right)^p\mu(dx)\right)^{1/p} \leq\int_Y\left(\int_X|f(x,y)|^p\,\mu(dx)\right)^{1/p}\nu(dy). $$

**定义 (共轭指数)** @82

满足 $1/p+1/q=1$（等价于 $pq=p+q$）的广义实数 $p,q$ 称为共轭指数。例如 $(2,2)$、$(3,1.5)$ 以及 $(1,+\infty)$ 都是共轭指数对。

**定理 2 ($L^p$ 模的共轭表示)** @82

设 $f$ 是测度空间 $(X,\mu)$ 上的可测函数，$1<p<+\infty$，$q$ 是 $p$ 的共轭指数。若 $0<\|f\|_p<+\infty$，则存在 $g_0$ 使$$ \|g_0\|_q=1,\qquad \|f\|_p=\int_X f g_0\,d\mu. $$若 $\{|f|>0\}$ 为 $\sigma$ 有限集，则$$ \|f\|_p=\sup\{\|fg\|_1:\|g\|_q\leq1\}. $$

**定义 ($L^p$ 空间与本性有界函数)** @82

对 $1\leq p\leq+\infty$，测度空间 $(X,\mu)$ 上具有有限 $L^p$ 模的可测函数全体记为 $L^p(X,\mu)$，其中几乎处处相等的函数视为同一函数。

**定理 3 ($L^p$ 收敛的等价条件)** @82

设 $1\leq p\leq+\infty$，$(f_n)$ 是 $L^p(X,\mu)$ 中的函数列。以下条件等价：

(1) $(f_n)$ 是基本序列：$\lim_{n,l\to\infty}\|f_n-f_l\|_p=0$。

(2) 存在 $f\in L^p(X,\mu)$ 使 $\lim_{n\to\infty}\|f_n-f\|_p=0$。当 $p<+\infty$ 时称 $f_n$ 依 $p$ 方平均收敛于 $f$；当 $p=+\infty$ 时称 $(f_n)$ 几乎一致收敛于 $f$。

(3) 当 $p=+\infty$ 时，$(f_n)$ 在一个零集外一致收敛于某个可测函数 $f$。

**定义 (环简单函数)** @82

称 $g$ 为 $\mathcal R$-简单函数，是指存在环 $\mathcal R$ 的有限个成员 $E_i$ 使$$ g=\sum_i c_i\chi_{E_i}. $$

**定理 4 ($L^p$ 函数的简单函数逼近)** @83

设 $(X,\mathcal S,\mu)$ 是测度空间，$\mathcal R$ 是由测度有限集组成的环且 $\mathcal S\subseteq\mathcal R^*$。若 $1\leq p_1\leq p_2<+\infty$、$0<\varepsilon<1$，且 $f$ 同时属于 $L^{p_1}$ 与 $L^{p_2}$，则存在 $\mathcal R$-简单函数 $g$ 使$$ \max\{\|f-g\|_p:p_1\leq p\leq p_2\}<\varepsilon. $$当 $X$ 是 Lebesgue 可测集且 $\mu$ 是 Lebesgue 测度时，还存在连续函数 $h$ 使相同估计成立。

**定理 5 (Lebesgue 积分的平移连续性)** @83

设 $1\leq p<+\infty$ 且 $f\in L^p(\mathbb R^n)$。令 $f(u+\cdot)$ 表示 $x\mapsto f(u+x)$，则$$ \lim_{v-u\to0}\|f(u+\cdot)-f(v+\cdot)\|_p=0. $$当 $f$ 是 $X\subseteq\mathbb R^n$ 上 $p$ 方 Lebesgue 可积函数时，将 $f$ 在 $X$ 外补定义为零，即可视作 $\mathbb R^n$ 上的 $L^p$ 函数。

**例 2 (振荡积分的极限)** @83

设 $f$ 是 $\mathbb R$ 上非负可测函数，则$$ \lim_{x\to+\infty}\int_{\mathbb R}|\sin(xy)|f(y)\,dy =\frac2\pi\int_{\mathbb R}f(y)\,dy, $$其中等式允许两边为 $+\infty$。

**定理 6 ($L^p$ 偏导数)** @84

设 $f,g:\mathbb R^n\to\mathbb C$ 是 Borel 函数，且 $g=\partial_i f$。令 $e_i$ 为第 $i$ 位为 $1$、其余分量为 $0$ 的 $n$ 维向量。则：

(1) 若 $1\leq p<+\infty$ 且 $f,g$ 都 $p$ 方可积，则$$ \lim_{t\to0}\left\|\frac{f(\cdot+te_i)-f(\cdot)}{t}-g(\cdot)\right\|_p=0. $$

(2) 若 $g$ 关于第 $i$ 个变量一致连续，则$$ \lim_{t\to0}\left\|\frac{f(\cdot+te_i)-f(\cdot)}{t}-g(\cdot)\right\|_\infty=0. $$若 $f,g$ 都连续且 $g$ 是 $f$ 的 $L^\infty$ 偏导数，则 $g$ 也是 $f$ 的通常偏导数。高阶 $L^p$ 偏导数可按多重指标递归定义。

**定理 7 (Jensen 不等式)** @84

设 $(X,\mu)$ 是概率空间，$Y,Z$ 是 $\mathbb R$ 中的区间。若 $f:X\to Y$ 可测、$\psi:Y\to Z$ 连续凸，且 $f$ 与 $\psi f$ 的积分存在，则$$ \psi\left(\int_X f(x)\,\mu(dx)\right) \leq\int_X\psi(f(x))\,\mu(dx). $$

**定理 8 ($L^p$ 收敛的等度条件)** @84

$p$ 方可积函数列 $(f_n:X\to\mathbb C)$ 依 $p$ 方平均收敛，当且仅当下列条件成立：

(1) 等度正则性：对每个 $\varepsilon>0$，存在有限测度集 $E$，使每个 $n$ 都满足 $\|f_n\chi_{X\setminus E}\|_p<\varepsilon$。

(2) 等度连续性：对每个 $\varepsilon>0$，存在 $\delta>0$，使 $\mu(F)<\delta$ 时恒有 $\|f_n\chi_F\|_p<\varepsilon$。

(3) 依有限测度收敛性：对每个 $\varepsilon>0$ 和有限测度集 $E$，$$ \lim_{n,l\to\infty}\mu\bigl(E\cap\{|f_n-f_l|\geq\varepsilon\}\bigr)=0. $$

#### 习题（p85–86）

**习题 1** @85

在 $\mathbb Z$ 上取一维 Lebesgue 测度，求其上函数 $f$ 的本性上确界。

**习题 2** @85

设 $f$ 是全有限测度空间上可测函数，证明$$\lim_{p\to+\infty}\|f\|_p=\|f\|_\infty.$$

**习题 3** @85

设 $a<b$，证明没有严格递增正整数列 $(k_n)$ 使函数列 $(\cos k_nx)_{n\ge1}$ 在区间 $[a,b]$ 上几乎处处收敛于 0。

**习题 4** @85

设概率空间 $(X,\mu)$ 上可测函数 $f$ 满足 $0.1<|f|<10$，证明$$\lim_{p\to0+}\left(\int_X|f|^p\,d\mu\right)^{1/p}=\exp\left(\int_X\ln|f|\,d\mu\right).$$

**习题 5** @85

设 $f$ 是概率空间上可测函数，证明 $\|f\|_1\le\|f\|_2\le\|f\|_3\le\cdots$。

**习题 6** @85

证明：对于概率空间上可测函数 $f:X\to(0,+\infty)$ 成立$$\left(\int_Xf(x)\,\mu(dx)\right)\left(\int_X\frac{\mu(dx)}{f(x)}\right)\ge1.$$

**习题 7** @85

设 $1\le p<+\infty$ 且 $(f_n:[a,b]\to\mathbb C)$ 是 $p$ 方可积函数列使 $\lim_{n\to\infty}\|f_n-f\|_p=0$，证明 $a\le x\le b$ 时$$\lim_{n\to\infty}\int_a^x f_n(t)\,dt=\int_a^xf(t)\,dt.$$

**习题 8 (Schur)** @85

设 $(X,\mu)$ 与 $(Y,\nu)$ 是全 $\sigma$-有限测度空间而 $1\le p\le+\infty$。设有非负实数 $c$ 使非负可测函数 $K:X\times Y\to\mathbb R$ 满足$$\int_XK(x,y)\,\mu(dx)\le c\quad(y\in Y),\qquad \int_YK(x,y)\,\nu(dy)\le c\quad(x\in X).$$对于 $X$ 上非负可测函数 $f$，如下定义的 $g$ 满足 $\|g\|_p\le c\|f\|_p$：$$g(y)=\int_Xf(x)K(x,y)\,\mu(dx)\quad(y\in Y).$$

**习题 9 (Schur)** @85

设 $(X,\mu)$ 是全 $\sigma$-有限测度空间。设 $1<p,q<+\infty$ 是一对共轭数。设 $A$ 是 $X\times X$ 上非负可测函数而 $h$ 是 $X$ 上可测函数使 $0<h<+\infty$ 且$$\int_XA(x,y)h(y)^q\,\mu(dy)\le\beta^qh(x)^q\quad(x\in X),$$$$\int_Xh(x)^pA(x,y)\,\mu(dx)\le\gamma^ph(y)^p\quad(y\in X).$$设 $f$ 是 $X$ 上非负可测函数，则以下定义的 $g$ 满足 $\|g\|_p\le\beta\gamma\|f\|_p$：$$g(x)=\int_XA(x,y)f(y)\,\mu(dy).$$

**习题 10** @86

设 $(E_n)$ 是全 $\sigma$-有限测度空间 $(X,\mu)$ 中测度有限集列而 $f$ 是 $X$ 上可测函数使$$\lim_{n\to\infty}\int_X|\chi_{E_n}-f|\,d\mu=0,$$证明有个测度有限集 $E$ 使 $f=\chi_E$ 几乎处处。

**习题 11** @86

设全限测度空间 $(X,\mu)$ 上非负可积函数列 $(f_n)$ 依测度逼近非负可积函数 $f$，证明$$\lim_{n\to\infty}\int_Xf_n\,d\mu=\int_Xf\,d\mu$$当且仅当对任何 $\varepsilon>0$，存在 $\delta>0$ 使对正整数 $n$ 和对满足 $\mu(E)<\delta$ 的可测集 $E$，有 $\int_Ef_n\,d\mu<\varepsilon$。

**习题 12** @86

设 $f_n$ 和 $g_n$ 是有限测度空间 $(X,\mu)$ 上可积函数使 $|f_n|\le g_n$。如果 $(f_n)$ 逐点逼近 $f$ 而 $(g_n)$ 逐点逼近可积函数 $g$ 且 $\lim_{n\to\infty}\int_Xg_n\,d\mu=\int_Xg\,d\mu$，证明$$\lim_{n\to\infty}\int_Xf_n\,d\mu=\int_Xf\,d\mu.$$

**习题 13** @86

设 $f$ 是概率空间 $(X,\mu)$ 上可测函数使 $0<\|f\|_\infty<+\infty$，证明$$\lim_{p\to\infty}\frac{\|f\|_{p+1}^{p+1}}{\|f\|_p^p}=\|f\|_\infty.$$

**习题 14 (反向 Hölder 不等式)** @86

设 $0<p<1$ 而 $q$ 是 $p$ 的共轭数。设 $g$ 几乎处处非零且 $0<\|g\|_q<+\infty$，证明 $\|fg\|_1\ge\|f\|_p\|g\|_q$。

**习题 15 (反向 Minkowski 不等式)** @86

设 $0<p<1$ 而 $f_1,f_2$ 非负可测，证明$$\|f_1\|_p+\|f_2\|_p\le\|f_1+f_2\|_p.$$

**习题 16 (推广的 Chebyshev 不等式)** @86

设 $f$ 是测度空间 $(X,\mu)$ 上可测函数，设 $\psi:[0,+\infty]\to[0,+\infty]$ 是递增函数而 $\varepsilon>0$，证明$$\psi(\varepsilon)\mu(|f|\ge\varepsilon)\le\int_X\psi(|f(x)|)\,\mu(dx).$$

**习题 17 (Clarkson 不等式)** @86

设 $1<p\le2$ 而 $q$ 是 $p$ 的共轭数，证明

(1) $g,h\in L^p$ 时，$$\left(\frac{\|g+h\|_p^q+\|g-h\|_p^q}{2}\right)^{1/q}\le 2^{1/q}\left(\frac{\|g\|_p^p+\|h\|_p^p}{2}\right)^{1/p}.$$

(2) $g,h\in L^p$ 时，$$\left(\frac{\|g+h\|_p^p+\|g-h\|_p^p}{2}\right)^{1/p}\ge 2^{1/q}\left(\frac{\|g\|_p^p+\|h\|_p^p}{2}\right)^{1/p}.$$

(3) $g,h\in L^q$ 时，$$\left(\frac{\|g+h\|_q^p+\|g-h\|_q^p}{2}\right)^{1/p}\ge 2^{1/p}\left(\frac{\|g\|_q^q+\|h\|_q^q}{2}\right)^{1/q}.$$

(4) $g,h\in L^q$ 时，$$\left(\frac{\|g+h\|_q^q+\|g-h\|_q^q}{2}\right)^{1/q}\le 2^{1/p}\left(\frac{\|g\|_q^p+\|h\|_q^p}{2}\right)^{1/p}.$$

### 3.5 含参变量的积分（p87–91）

#### §3.5 含参变量的积分

**定理 1 (积分号下求极限)** @87

设 $X$ 是 Euclid 空间中的点集，$(Y,\nu)$ 是完全 $\sigma$-有限测度空间，$h:X\times Y\to\mathbb C$ 满足：对每个 $x\in X$，$h(x,\cdot)$ 可测；函数族 $\{h(x,\cdot):x\in X\}$ 有控制可积函数；对固定 $x_0$，除去一个零测集外，$h(x,y)\to h(x_0,y)$（$x\to x_0$）。则$$f(x)=\int_Yh(x,y)\,\nu(dy)$$在 $x_0$ 连续，且$$\lim_{x\to x_0}\int_Yh(x,y)\,\nu(dy)=\int_Yh(x_0,y)\,\nu(dy).$$

**定理 2 (积分号下求导数)** @88

设 $h:(a,b)\times Y\to\mathbb C$，且对每个 $x$，$h(x,\cdot)$ 在 $Y$ 上可积。若在 $x_0$ 附近差商族$$\left\{\frac{h(x,y)-h(x_0,y)}{x-x_0}:x\ne x_0\right\}$$有控制可积函数，且几乎处处 $y$ 的偏导数 $\partial_xh(x_0,y)$ 存在，则 $f(x)=\int_Yh(x,y)\,\nu(dy)$ 在 $x_0$ 可导，并且$$f'(x_0)=\int_Y\partial_xh(x_0,y)\,\nu(dy).$$

**命题 3 (卷积与 Young 不等式)** @88

对 $g,h:\mathbb R^n\to\mathbb C$，定义卷积$$(g*h)(x)=\int_{\mathbb R^n}g(x-y)h(y)\,dy.$$若 $1\leq p,q,r\leq+\infty$ 且 $1/r=1/p+1/q-1$，$g\in L^p(\mathbb R^n)$、$h\in L^q(\mathbb R^n)$，则 $g*h\in L^r$ 且$$\|g*h\|_r\leq\|g\|_p\|h\|_q.$$

若 $p<\infty$ 且 $q$ 是 $p$ 的共轭指数，则 $g*h$ 有界且一致连续，且$$|(g*h)(x)-(g*h)(y)|\leq\|g(x+\cdot)-g(y+\cdot)\|_p\|h\|_q.$$当 $s$ 是 $r$ 的共轭指数且 $f\in L^s(\mathbb R^n)$ 时，$$\int f(x)(g*h)(x)\,dx=\iint f(x+y)g(x)h(y)\,dx\,dy.$$卷积满足结合律 $(g*f)*h=g*(f*h)$、交换律 $g*h=h*g$ 和分配律 $f*(g+h)=f*g+f*h$。若 $g$ 有 $L^p$ 偏导数 $\partial_i g$，则在 $L^r$ 意义下 $\partial_i(g*h)=(\partial_i g)*h$。

**定理 4 (卷积的近似单位)** @88

设非负 Borel 函数 $\varphi:\mathbb R^n\to\mathbb R$ 的 Lebesgue 积分为 $1$，令 $\varphi_r(x)=r^{-n}\varphi(x/r)$。若 $f$ 有界且一致连续，则 $f*\varphi_r$ 一致趋近于 $f$；若 $1\leq p<+\infty$ 且 $f\in L^p(\mathbb R^n)$，则$$\lim_{r\to0}\|f*\varphi_r-f\|_p=0.$$若 $\varphi$ 支集包含于单位球，则$$f*\varphi_r(x)=\int_{|z|\leq1}f(x-rz)\varphi(z)\,dz.$$

**例 1** @89

令 $\varphi(x)=0$（$|x|\geq1$），而当 $|x|<1$ 时令$$\varphi(x)=c\exp\left(-\frac1{1-|x|^2}\right),\qquad \int\varphi(x)\,dx=1.$$则 $\varphi$ 是光滑函数，$\varphi_r$ 的各阶偏导数都是其 $L^q$ 偏导数（$1\leq q\leq+\infty$）。

**例 2** @89

令 $\varphi_r(x)=r^{-n}\exp(-\pi|x/r|^2)$。其 Fourier 变换为 $\widehat\varphi_r(x)=\exp(-\pi r^2|x|^2)$，且 $(\varphi_r)_{r>0}$ 是卷积的近似单位。

**定义 (Fourier 变换)** @89

对 $x,y\in\mathbb R^n$ 令 $x\cdot y=\sum_{j=1}^nx_jy_j$。若 $f:\mathbb R^n\to\mathbb C$ Lebesgue 可积，定义 Fourier 变换及 Fourier 逆变换为$$\widehat f(x)=\int_{\mathbb R^n}e^{-2\pi\sqrt{-1}x\cdot y}f(y)\,dy,\qquad \widetilde f(x)=\int_{\mathbb R^n}e^{2\pi\sqrt{-1}x\cdot y}f(y)\,dy.$$

**命题 5 (Fourier 变换)** @89

设 $f,g:\mathbb R^n\to\mathbb C$ 均 Lebesgue 可积，则$$\widetilde f(x)=\widehat f(-x),\quad \widetilde{\widetilde f}=\widehat f,\quad \widehat{\widetilde f}=\widetilde f.$$$\widehat f$ 和 $\widetilde f$ 一致连续，且 $|\widehat f|,|\widetilde f|\leq\|f\|_1$；$\widehat{f*g}=\widehat f\,\widehat g$，$\widehat{f*\widetilde g}=\widehat f\,\overline{\widehat g}$。

若 $k$ 是正整数且 $x\mapsto |x|^kf(x)$ 可积，则对 $|\alpha|\leq k$，$\xi^\alpha f$ 可积并有$$\partial^\alpha\widehat f=( -2\pi\sqrt{-1})^{|\alpha|}\widehat{\xi^\alpha f},\qquad (\xi^\alpha f)(x)=x_1^{\alpha_1}\cdots x_n^{\alpha_n}f(x).$$若 $f\in L^1\cap L^2$，则 $\|f\|_2=\|\widehat f\|_2=\|\widetilde f\|_2$；对 $f,g\in L^1\cap L^2$，有 $\langle\widehat f,\widehat g\rangle=\langle\widetilde f,\widetilde g\rangle=\langle f,g\rangle$。

**定理 6 (Fourier 变换的反演)** @90

设 $f:\mathbb R^n\to\mathbb C$ Lebesgue 可积，且 $\widehat f$ 也 Lebesgue 可积，则$$f(x)=\int_{\mathbb R^n}e^{2\pi\sqrt{-1}x\cdot y}\widehat f(y)\,dy,\qquad f(x)=\int_{\mathbb R^n}e^{-2\pi\sqrt{-1}x\cdot y}\widetilde f(y)\,dy.$$因此 $f=\widehat{\widetilde f}=\widetilde{\widehat f}$；当 $f$ 连续时，上式处处成立。

**定理 7 (Riemann-Lebesgue 引理)** @90

若 $f:\mathbb R^n\to\mathbb C$ Lebesgue 可积，则$$\lim_{|x|\to\infty}\widehat f(x)=\lim_{|x|\to\infty}\widetilde f(x)=0.$$

#### 习题（p90–92）

**习题 1** @90

称函数 $g:\Omega\to\mathbb C$ 是紧支撑的是指有紧集 $L$ 使 $(g\ne0)\subseteq L\subseteq\Omega$。设 $\Omega$ 是 $\mathbb R^n$ 的开集而 $1\le p_1\le p\le p_2<+\infty$。

(1) 设 $U$ 是 $\Omega$ 的开集而 $K$ 是非空紧集使 $K\subset U$，则有紧支撑的光滑函数 $g:\Omega\to\mathbb C$ 使 $\chi_K\le g\le\chi_U$。

(2) 若 $f\in L^{p_1}(\Omega)\cap L^{p_2}(\Omega)$，则有紧支撑的光滑函数 $g$ 使$$\|f-g\|_p<\varepsilon\quad(p_1\le p\le p_2).$$

(3) 设 $f:\Omega\to\mathbb C$ 局部 $p$ 方可积：$A$ 取遍 $\Omega$ 中紧集时，$$\|f\|_{p,A}=\left(\int_A|f(x)|^p\,dx\right)^{1/p}<+\infty.$$当 $r$（与 $A$ 有关地）足够小时，$f*\varphi_r$ 有意义且$$\lim_{r\to0}\|f*\varphi_r-f\|_{p,A}=0.$$

**习题 2** @90

命 $g(x)=f(x+u)$，证明$$\widehat g(x)=\exp(2\pi\sqrt{-1}\,u\cdot x)\widehat f(x).$$

**习题 3** @90

设 $\tau:\mathbb R^n\to\mathbb R^n$ 是可逆线性变换，证明$$\widehat{f\circ\tau^{-1}}=|\det\tau|\,\widehat f\circ\tau^T.$$

**习题 4** @90

设 $f:\mathbb R\to\mathbb C$ 是 Lebesgue 可积函数且 $c>0$，证明$$\left(\frac{f(n\cdot)}{n^c}\right)_{n\ge1}$$几乎处处逼近 0。

**习题 5** @91

设 $E$ 和 $F$ 是 $\mathbb R^n$ 中 Lebesgue 可测集使 $E+F\subseteq G$。

(1) 当 $E$ 和 $F$ 都非 Lebesgue 零集时，证明 $G$ 包含一个非空开集 $U$。

(2) 当 $E$ 和 $F$ 都是 Lebesgue 零集时，$G$ 也可能包含一个非空开集。

**习题 6** @91

设 $\psi:\mathbb R\to\mathbb C$ 是周期为 $T$ 的有界可测函数使 $\int_0^T\psi(x)\,dx=I$，证明对任何 Lebesgue 可积函数 $f:\mathbb R\to\mathbb C$ 成立$$\lim_{x\to+\infty}\int_{\mathbb R}\psi(xy)f(y)\,dy=\frac IT\int_{\mathbb R}f(y)\,dy.$$以此结论证明第 3.4 节例 2 和第 3.5 节中一维情形的 Riemann–Lebesgue 引理。

**习题 7** @91

试证明没有 Lebesgue 可积函数 $e:\mathbb R^n\to\mathbb C$ 使对于紧支撑的光滑函数 $f:\mathbb R^n\to\mathbb C$，$e*f=f$。

**习题 8** @91

设 $f$ 与 $g$ 分别是一维区间 $(a,b]$ 与 $(r,s]$ 的特征函数。求它们的 Fourier 变换并直接证明$$\int_{\mathbb R}\widehat f(x)\overline{\widehat g(x)}\,dx=\int_{\mathbb R}f(x)\overline{g(x)}\,dx.$$

**习题 9** @91

当 $X$ 是 $\mathbb R^n$ 的 Lebesgue 可测集且 $f:X\to\mathbb C$ 是 Lebesgue 可积函数时，证明$$\lim_{|x|\to\infty}\int_X \begin{pmatrix} \cos(x\cdot y)f(y)\\ \sin(x\cdot y)f(y) \end{pmatrix}m(dy)=0.$$

**习题 10** @91

设 $(X_i,\mathcal S_i,\mu_i)$（$i=1,\ldots,n$）是全 $\sigma$-有限测度空间，$\mathcal R_i$ 是 $\mathcal S_i$ 的子环使 $\mathcal S_i\subseteq\mathcal R_i^*$。设 $\mathcal R=\mathcal R_1*\cdots*\mathcal R_n$，设 $1\le p_1\le p_2<+\infty$。如果 $f:X_1\times\cdots\times X_n\to\mathbb C$ 既是 $p_1$ 方可积的又是 $p_2$ 方可积的，则有简单函数 $g=\sum_i a_i\chi_{E_i}$ 使 $E_i$ 都是 $\mathcal R$ 的成员且$$\max\{\|f-g\|_p:p_1\le p\le p_2\}<\varepsilon.$$

**习题 11** @92

用一维情形的 Riemann–Lebesgue 引理证明多维情形的 Riemann–Lebesgue 引理。

## 第4章 微分与不定积分

### 4.1 有界变差函数（p92–99）

#### §4.1 有界变差函数

**定义 (分割变差与全变差)** @92

设 $P:a=x_0<\cdots<x_n=b$ 是 $[a,b]$ 的分割，$f:[a,b]\to\mathbb C$。定义$$V(f,P)=\sum_{i=1}^n|f(x_i)-f(x_{i-1})|,\qquad V_a^bf=\sup_PV(f,P)=\lim_{\delta_P\to0}V(f,P).$$对递增函数 $f$，有 $V_a^bf=f(b)-f(a)$。全变差非负且为零当且仅当 $f$ 为常数；满足 $V_a^b(\gamma f)=|\gamma|V_a^bf$ 及 $V_a^b(f+g)\leq V_a^bf+V_a^bg$。若 $f,g$ 全变差有限，则$$|V_a^bf-V_a^bg|\leq V_a^b(f-g),\qquad \max\{V_a^b\Re f,V_a^b\Im f,V_a^b|f|\}\leq V_a^bf=V_a^b\bar f.$$若 $f$ 在 $(a,b)$ 内为常数，则 $V_a^bf=|f(a+)-f(a)|+|f(b)-f(b-)|$。若 $f_i$ 点态趋于 $f$，则 $V_a^bf\leq\liminf_iV_a^bf_i$；若 $a<c<b$，则 $V_a^bf=V_a^cf+V_c^bf$。令 $\|f\|=\sup_{a\leq x\leq b}|f(x)|$，则$$V_a^b(f_1f_2)\leq\|f_1\|V_a^bf_2+\|f_2\|V_a^bf_1.$$若 $|f|\geq c>0$，则 $V_a^b(1/f)\leq V_a^bf/c^2$；实值连续 $f$ 满足 $V_a^bf=V_a^b\exp(\sqrt{-1}f)$。

**例 1** @93

令 $f(t)=\exp(\sqrt{-1}t)$，则 $V_0^{2\pi}f=2\pi$，等于单位圆周长。

**定义 (有界变差函数)** @93

区间 $X$ 上全变差有限的函数 $f:X\to\mathbb C$ 称为有界变差函数。其全变差函数 $Vf$ 是递增函数，规范为在 $a$ 处取值 $0$、在 $b$ 处取值 $V_a^bf$。

有界变差函数是有界 Borel 函数；$f$ 有界变差当且仅当其实部与虚部有界变差。其共轭与模、线性组合与点态乘积也有界变差。不连续点均为第一类且至多可数；$f$ 与 $Vf$ 有相同的左连续点和右连续点。有界变差函数不必连续，连续函数也不必有界变差。

**定理 1 (Jordan 分解)** @93

设 $g:[a,b]\to\mathbb R$ 是有界变差函数，则存在唯一一对递增函数 $v_\pm$ 使$$g=g(a)+v_+-v_-,\qquad Vg=v_++v_-,\qquad v_\pm(x)=\frac{(Vg)(x)\pm(g(x)-g(a))}{2}.$$称 $v_\pm$ 为 $g$ 的正、负变差函数。

**例 2** @93

设 $D\subseteq\mathbb R$ 可数，且 $\sum_{r\in D}(|\alpha_r|+|\beta_r|)<\infty$。令$$f(x)=\sum_{r\in D}\bigl(\alpha_r\theta(x-r)+\beta_r\theta_1(x-r)\bigr),$$其中 $\theta$、$\theta_1$ 分别为左右阶跃函数。则 $f$ 在 $r$ 的左、右跳跃度分别为 $\alpha_r,\beta_r$；若 $f$ 在 $(c,d)$ 连续，则其在 $(c,d)$ 为常数。并且$$V_a^bf=\sum_{r\in D}\bigl(|\beta_r|\mathbf1_{[a,b)}(r)+|\alpha_r|\mathbf1_{(a,b]}(r)\bigr).$$

**定理 2 (Helly 选取原理)** @95

区间 $[a,b]$ 上逐点有界且全变差一致有界的函数列 $(f_n)$ 有子列逐点趋近于一个有界变差函数 $f$。

**定理 3** @95

设 $f:[a,b]\to\mathbb C$ 有界变差。令 $g(a)=f(a),g(b)=f(b)$，并在 $a<x<b$ 时令 $g(x)=f(x+)$。则 $g$ 是 $(a,b)$ 上右连续且在区间端点及 $f$ 的连续点与 $f$ 相等的唯一函数，并且 $Vg\leq Vf$。

**定义 (Banach 指示函数)** @95

对 $f:[a,b]\to\mathbb R$ 和实数 $y$，令 $\gamma(y)$ 为方程 $f(x)=y$ 的实根个数（取值 $0,1,2,\ldots,\infty$），称 $\gamma$ 为 $f$ 的 Banach 指示函数。

**定理 4 (Banach)** @95

连续函数 $f:[a,b]\to\mathbb R$ 的 Banach 指示函数 $\gamma:\mathbb R\to\overline{\mathbb R}$ 是非负 Borel 函数，且$$V_a^bf=\int_{-\infty}^{+\infty}\gamma(y)\,dy.$$

**例 3** @95

函数 $\sin:[0,2\pi]\to\mathbb R$ 的 Banach 指示函数为$$\gamma(y)=\begin{cases}0,&|y|>1,\\1,&|y|=1,\\2,&0<|y|<1,\\3,&y=0.\end{cases}$$因此 $\int\gamma(y)\,dy=4$，即 $\sin$ 在 $[0,2\pi]$ 上的全变差。

**定义 (Dini 导数)** @95

对 $f:[a,b]\to\mathbb R$ 和 $x\ne y$，令 $\Delta_f(x,y)=(f(y)-f(x))/(y-x)$。在 $a\leq x<b$ 定义右上、下 Dini 导数$$D^+f(x)=\limsup_{y\to x+}\Delta_f(x,y),\qquad D_+f(x)=\liminf_{y\to x+}\Delta_f(x,y),$$在 $a<x\leq b$ 定义左上、下 Dini 导数$$D^-f(x)=\limsup_{y\to x-}\Delta_f(x,y),\qquad D_-f(x)=\liminf_{y\to x-}\Delta_f(x,y).$$同侧 Dini 导数相等时分别记作右导数 $f'_+(x)$ 或左导数 $f'_-(x)$；上下 Dini 导数相等时记作 $f'(x)$。导数允许取 $\pm\infty$，而可导指 $f'(x)$ 有限。

若 $A$、$D$ 分别为 $f:(a,b)\to\mathbb R$ 的连续点集与不连续点集，则对实数 $t$，$A(D^+f\geq t)$、$A(D_+f\leq t)$、$A(\overline{D}f\geq t)$、$A(\underline{D}f\leq t)$ 均为 $G_\delta$ 集；不可导连续点集是 $G_{\delta\sigma}$ 集。左右导数都存在但不相等的点至多可数；Dini 导数在连续点集上的限制是 Borel 函数。若 $D$ 可数，则 Dini 导数是 $(a,b)$ 上的 Borel 函数。

**引理 5** @96

设 $f:[a,b]\to\mathbb R$ 递增。若 $0\leq s<+\infty$ 且 $E\subseteq(D_-f\leq s)$，则 $|f(E)|_1^*\leq s|E|_1^*$；若 $0\leq s\leq+\infty$ 且 $E\subseteq(D^+f\geq s)$，则 $s|E|_1^*\leq|f(E)|_1^*$。

**定理 6 (Lebesgue)** @96

有界变差函数关于 Lebesgue 测度几乎处处可导。

**例 4** @96

对任意 $\varepsilon>0$ 及 $[a,b]$ 中 Lebesgue 零测集 $E$，存在连续递增函数 $g_0:[a,b]\to\mathbb R$，满足 $g_0(a)=0$、$g_0(b)<\varepsilon$，且每个 $x\in E$ 都有 $g_0'(x)=+\infty$。

**定理 7 (Fubini)** @97

设 $[a,b]$ 上递增函数列 $(f_n)$ 的点态和 $f=\sum_{n\geq1}f_n$ 收敛，则关于 Lebesgue 测度几乎处处有$$\sum_{n\geq1}f_n'=f'.$$

**定理 8** @97

若 $f:[a,b]\to\mathbb C$ 有界变差，则 $(Vf)'=|f'|$ 几乎处处，且$$\int_a^b|f'(x)|\,dx\leq V_a^bf.$$

**定理 9 (Denjoy-Young-Saks)** @97

函数 $f:(a,b)\to\mathbb R$ 在某个 Lebesgue 零测集 $E$ 外的每一点处，两个同侧 Dini 导数若有限则相等；两个对角 Dini 导数若不为异号无穷大，则有限且相等。

#### 习题（p97–100）

**习题 1** @97

试证明 $V_a^b f=\sup_P\Omega(f,P)$，其中 $P:x_0<\cdots<x_n$ 取遍 $[a,b]$ 的分点组，$\omega_i$ 表示 $f$ 在 $[x_{i-1},x_i]$ 上的振幅，而 $\Omega(f,P)=\sum_{i=1}^n\omega_i$。

**习题 2** @97

证明：在 $(a,b)$ 内导函数有界的连续函数 $f:[a,b]\to\mathbb R$ 有界变差。

**习题 3** @97

设 $f:[0,1]\to\mathbb C$ 是有界变差函数，命 $g(0)=0$ 且$$g(x)=\frac1x\int_0^xf(t)\,dt\quad(0<x\le1).$$试证明 $g:[0,1]\to\mathbb C$ 也是有界变差函数。

**习题 4** @97

设 $f:[a,b]\to\mathbb R$ 是连续函数，命$$\alpha(x)=\min\{f(y)\mid a\le y\le x\},\qquad \beta(x)=\max\{f(y)\mid a\le y\le x\},$$证明 $\alpha$ 与 $\beta$ 是 $[a,b]$ 上连续函数。

**习题 5** @98

设有函数 $f:(a,b)\to\mathbb R$ 和 $a<x_0<b$。

(1) 若 $f$ 在 $x_0$ 取到极小值，证明 $D^-f(x_0)\le0\le D_+f(x_0)$。

(2) 若 $f$ 在 $x_0$ 取到极大值，证明 $D^+f(x_0)\le0\le D_-f(x_0)$。

(3) 若 $D^-f(x_0)<0<D_+f(x_0)$，证明 $x_0$ 是 $f$ 的严格极小值点。

(4) 函数 $f$ 的严格极小值点有可数个。

(5) 使 $D^+f(x)<D_-f(x)$ 或 $D^-f(x)<D_+f(x)$ 的点 $x$ 有可数个。

**习题 6** @98

求函数 $f:[0,2]\to\mathbb R$ 的全变差，其中$$f(x)=\begin{cases}x-1,&x<1,\\10,&x=1,\\x^2,&x>1.\end{cases}$$

**习题 7** @98

设 $f:[a,b]\to[c,d]$ 是严格递增的连续函数使 $f(a)=c$ 而 $f(b)=d$。对于函数 $g:[c,d]\to\mathbb R$，证明$$V_a^b(g\circ f)=V_c^d g.$$

**习题 8** @98

设 $f:[a,b]\to\mathbb R$ 是连续函数使 $g=|g|\exp(\sqrt{-1}f)$。

(1) 当 $|g|$ 与 $f$ 有界变差时，$g$ 亦有界变差。

(2) 当 $g$ 有界变差且下有界时，$f$ 亦有界变差。

**习题 9** @98

求区间 $[0,\pi]$ 上函数 $\sin$ 的正负变差函数。

**习题 10** @98

对于单调函数 $f:\mathbb R\to\mathbb R$，定义 $g(x)=f(x+)$。证明：

(1) $g$ 在任何点 $x_0$ 右连续。

(2) $f$ 在 $x_0$ 连续当且仅当 $g$ 在 $x_0$ 连续。

(3) 在连续点 $x_0$ 处，$f$ 和 $g$ 有相同的 Dini 导数。

**习题 11** @98

求以下函数在指定区间上的全变差：

(1) 正弦函数 $\sin x$ 在区间 $[0,\pi]$ 上。

(2) 指数函数 $\exp(\sqrt{-1}t)$ 在区间 $[0,2\pi]$ 上。

(3) 函数 $\exp(\sqrt{-1}\sin t)$ 在区间 $[0,2\pi]$ 上。

(4) 对数函数 $\ln x$ 在区间 $[1,100]$ 上。

**习题 12** @98

证明：函数 $f:[a,b]\to\mathbb C$ 是有界变差函数当且仅当存在一个递增函数 $g:[a,b]\to\mathbb R$ 使 $a\le x_1<x_2\le b$ 时，$$|f(x_2)-f(x_1)|\le g(x_2)-g(x_1).$$

**习题 13** @99

当连续函数 $f:[a,b]\to\mathbb R$ 存在有界的导函数 $f':(a,b)\to\mathbb R$ 时，用有界收敛定理证明微积分基本定理：$$\int_a^bf'(x)\,dx=f(b)-f(a).$$

**习题 14** @99

设函数 $g:[a,b]\to\mathbb R$ 在 $[a,b]$ 的子集 $E$ 上处处可导。

(1) 若有常数 $c$ 使 $x\in E$ 时 $|g'(x)|\le c$，证明 $|g(E)|_1^*\le c|E|_1^*$。

(2) 若 $g$ 是可测函数而 $E$ 是可测集，证明$$|g(E)|_1^*\le\int_E|g'(t)|\,dt.$$

**习题 15** @99

证明：处处可微函数 $f:(a,b)\to\mathbb C$ 的导函数 $f'$ 无第一类不连续点。

**习题 16** @99

函数 $f:(a,b)\to\mathbb C$ 在 $x$ 可导当且仅当以下极限存在且有限：$$\lim_{v-u\to0+}\frac{f(v)-f(u)}{v-u}\qquad(u\le x\le v).$$

**习题 17** @99

设 $0<a<1$，试证明以下连续函数处处不可微：

(1) $\displaystyle\sum_{n=1}^{\infty}a^n\cos(b^n\pi x)$，其中 $b$ 是奇数使 $2ab>2+3\pi(1-a)$。

(2) $\displaystyle\sum_{n=1}^{\infty}a^n|\sin(b^n\pi x)|$，其中 $b$ 是奇数使 $ab>1+\frac{7\pi}{2}$。

(3) $\displaystyle\sum_{n=1}^{\infty}a^n\sin(b^n\pi x)$，其中 $b=4k+1$，$k=1,2,\ldots$。

**习题 18** @99

设 $I$ 是 $\mathbb R$ 中区间。函数 $f:I\to\mathbb R$ 递增当且仅当 $Df\ge0$。此时，$f$ 不严格递增当且仅当 $\overline{D}f$ 的零点集含长度非零的区间；即 $f$ 严格递增当且仅当 $\overline{D}f$ 的零点集不含长度非零的区间。

**习题 19** @99

设 $f:[a,b]\to\mathbb R$ 是递增函数而 $E$ 是 $[a,b]$ 中 Borel 集，则$$\int_Ef'(t)\,dt\le |f(E)|_1.$$若 $E\subseteq(D_-f<+\infty)$，则上式中等号成立。

**习题 20** @99

证明：使 $(D^+f<0)$ 不具有连续势的连续函数 $f:(a,b)\to\mathbb R$ 递增；使 $(D^-h<0)$ 不具有连续势的连续函数 $h:(a,b)\to\mathbb R$ 也递增。

**习题 21** @99

若连续函数 $f:(a,b)\to\mathbb C$ 的 4 个 Dini 导函数中有一个有界——如设 $p\le D^+f\le q$，证明 $p\le D^\pm f\le q$。进而 $a<x<x'<b$ 时，$$p\le\frac{f(x)-f(x')}{x-x'}\le q.$$

**习题 22** @100

设连续函数 $f:(a,b)\to\mathbb R$ 的 4 个 Dini 导函数中有一个——如设 $D^+f$ 在 $x_0$ 有限且连续，证明 $f$ 在 $x_0$ 可导。

**习题 23** @100

证明：函数 $f:[a,b]\to\mathbb R$ 使 $(D^+f)(x)=+\infty$ 且 $(D_-f)(x)>-\infty$ 的点 $x$ 全体是个零集。

**习题 24** @100

证明：4 个 Dini 导函数中有一个的非零点全体不具有连续势的连续函数 $f:[a,b]\to\mathbb R$ 是常数函数。

**习题 25** @100

证明：Dini 导数都有限的函数 $f:[a,b]\to\mathbb R$ 处处连续。

**习题 26** @100

证明：函数 $f:[a,b]\to\mathbb R$ 满足 Lipschitz 条件——存在 $c\ge0$ 恒使 $|f(y)-f(x)|\le c(y-x)$——当且仅当 $f$ 的所有 Dini 导数组成一个有界数集。

**习题 27** @100

证明：函数 $f:[a,b]\to\mathbb C$ 满足 Lipschitz 条件当且仅当$$\forall\varepsilon>0,\ \exists\delta>0:\quad \sum_{i\le n}(b_i-a_i)<\delta\ \Longrightarrow\ \left|\sum_{i\le n}(f(b_i)-f(a_i))\right|<\varepsilon.$$

### 4.2 绝对连续函数（p100–106）

#### §4.2 绝对连续函数

**定理 1** @100

设 $f:[a,b]\to\mathbb C$。以下条件等价：

1. $f$ 绝对连续：对任意 $\varepsilon>0$，存在 $\delta>0$，使有限个互不相交开区间 $(a_i,b_i)\subseteq[a,b]$ 满足 $\sum_i(b_i-a_i)<\delta$ 时，有 $\sum_i|f(b_i)-f(a_i)|<\varepsilon$。2. 存在 Lebesgue 可积函数 $\varphi$ 使$$f(x)=f(a)+\int_a^x\varphi(t)\,dt,\qquad a\le x\le b;$$此时 $f'=\varphi$ 几乎处处成立。3. $f$ 是连续的有界变差函数，且$$V_a^b f=\int_a^b|f'(x)|\,dx.$$4. $f$ 的全变差函数 $Vf$ 绝对连续。

因此绝对连续函数满足微积分基本定理：$$f(x)=f(a)+\int_a^x f'(t)\,dt,\qquad a\le x\le b.$$

**例 1** @101

构造 $a_r>0$（$r\in\mathbb Q$）使 $\sum_{r\in\mathbb Q}a_r<+\infty$，令$$U=\bigcup_{r\in\mathbb Q}(r-a_r,r+a_r),\qquad E=\mathbb R\setminus U.$$则 $E$ 闭且 $m(E)=+\infty$。在 $U$ 的每个构成区间 $(a,b)$ 上定义$$f(x)=(x-a)^2(x-b)^2\sin\frac{1}{(b-a)(x-a)(x-b)},$$在 $E$ 上令 $f(x)=0$。于是 $f$ 处处可导且 $f'$ 有界，但 $f'$ 在 $E$ 的每一点不连续，因而 $f'$ 不 Riemann 可积。

**定理 2 (Lebesgue 分解)** @101

任意有界变差函数 $g:[a,b]\to\mathbb C$ 都可写成绝对连续函数、跳跃函数和奇异函数三类函数中一个或多个之和；除相差一个常数外，这些函数由 $g$ 唯一确定。若 $\alpha_z,\beta_z$ 分别为 $g$ 在 $z$ 处的左右跳跃度，令$$h(x)=\sum_{a<z\le b}\alpha_z\theta(x-z)+\sum_{a\le z<b}\beta_z\theta_1(x-z),\qquad g_0(x)=\int_a^x g'(t)\,dt,\qquad g_1(x)=g(x)-h(x)-g_0(x),$$则 $g=g_0+h+g_1$，其中 $h$ 为跳跃函数，$g_0$ 绝对连续，$g_1$ 为连续有界变差函数且 $g_1'=0$ 几乎处处。

**定理 3 (Lebesgue 微分定理)** @102

设 $\varphi:[a,b]\to\mathbb C$ Lebesgue 可积，则对几乎所有 $x\in(a,b)$，$$\lim_{r\to0}\frac1r\int_x^{x+r}|\varphi(y)-\varphi(x)|\,dy=0.$$这样的 $x$ 称为 $\varphi$ 的 Lebesgue 点；其不定积分 $f$ 满足 $f'(x)=\varphi(x)$。

**定理 4** @102

逐点可微且导函数 Lebesgue 可积的函数 $f:[a,b]\to\mathbb C$ 绝对连续。

#### 习题（p102–107）

**习题 1** @102

实数 $t$ 满足什么条件时，以下函数有界变差？$$f(0)=0,\qquad f(x)=x^t\sin(1/x)\quad(0<x\le1).$$

**习题 2** @102

由方程 $y=x\sin(1/x)$ 确定的曲线 $L$ 在 $(0,1]$ 上是否可求长？

**习题 3** @102

证明：单调函数 $f:[a,b]\to\mathbb R$ 绝对连续当且仅当$$\int_a^bf'(x)\,dx=f(b)-f(a).$$

**习题 4** @102

由点态收敛级数 $f=\sum_{k\ge1}f_k$ 中的每一项都是 $[a,b]$ 上递增的绝对连续函数，证明 $f$ 是绝对连续函数。

**习题 5** @102

设 $f:[a,b]\to[c,d]$ 是绝对连续函数。如果 $g:[c,d]\to\mathbb C$ 满足 Lipschitz 条件，证明 $g\circ f:[a,b]\to\mathbb C$ 是绝对连续函数。

**习题 6** @102

证明函数 $f:[a,b]\to\mathbb C$ 的绝对连续性与以下诸条件相互等价：

(1) 对任何 $\varepsilon>0$，存在 $\delta>0$；当 $[a,b]$ 中满足 $\sum_{i=1}^n(b_i-a_i)<\delta$ 的有限个开区间 $(a_i,b_i)$ 相互不交时，$$\sum_{i=1}^n|f(b_i)-f(a_i)|<\varepsilon.$$

(2) 对任何 $\varepsilon>0$，存在 $\delta>0$；当 $[a,b]$ 中满足 $\sum_{i\in I}(b_i-a_i)<\delta$ 的可数个区间 $(a_i,b_i)$ 相互不交时，$$\sum_{i\in I}|f(b_i)-f(a_i)|<\varepsilon.$$

(3) 对任何 $\varepsilon>0$，存在 $\delta>0$；当 $[a,b]$ 中满足 $\sum_{i\in I}(b_i-a_i)<\delta$ 的可数个区间 $(a_i,b_i)$ 相互不交时，$\sum_{i\in I}\omega_i<\varepsilon$，其中 $\omega_i$ 是 $f$ 在 $[a_i,b_i]$ 上的振幅。

(4) 对任何 $\varepsilon>0$，存在 $c>0$；当 $[a,b]$ 中有限个区间 $(a_i,b_i)$ 相互不交时，$$\sum_{i=1}^n|f(b_i)-f(a_i)|<c\sum_{i=1}^n(b_i-a_i)+\varepsilon.$$

其中 $n$ 是任意自然数，$I$ 是任意可数集，而 $\omega_i$ 是 $f$ 在 $[a_i,b_i]$ 上的振幅。

**习题 7** @103

设 $X$ 是 $\mathbb R$ 中区间。对于函数 $f:X\to\mathbb R$，证明以下 4 条等价：

(1) $f$ 是下凸函数：当 $0\le s\le1$ 且 $x,y\in X$ 时，$$f(sx+(1-s)y)\le sf(x)+(1-s)f(y).$$

(2) $x_i\in X$ 且 $t_i\ge0$ 使 $\sum_{i=1}^nt_i=1$ 时，$$f(t_1x_1+\cdots+t_nx_n)\le t_1f(x_1)+\cdots+t_nf(x_n).$$

(3) $x_1,x_2,x_3$ 是 $X$ 中依小到大排列的三个数时，$$\frac{f(x_2)-f(x_1)}{x_2-x_1}\le\frac{f(x_3)-f(x_2)}{x_3-x_2}.$$

(4) $x$ 和 $y$ 是 $X$ 中两点且 $x<y$ 时，$(\overline Df)(x)\le(\underline Df)(y)$。

**习题 8** @103

证明下凸函数 $f:(a,b)\to\mathbb R$ 有以下性质：

(1) $f$ 在每点 $x\in(a,b)$ 的左导数 $f'_-(x)$ 和右导数 $f'_+(x)$ 都存在且$$-\infty<f'_-(x)\le f'_+(x)<+\infty.$$

(2) $a<x<y<b$ 时，$$f'_+(x)\le\frac{f(y)-f(x)}{y-x}\le f'_-(y).$$

(3) $f$ 的不可微点至多有可数个。

**习题 9** @103

对于区间上的函数 $f:X\to\mathbb R$，证明以下条件等价：

(1) $f$ 是严格下凸函数：$0<s<1$ 且 $X$ 中 $x,y$ 互异时，$$f(sx+(1-s)y)<sf(x)+(1-s)f(y).$$

(2) $x_i\in X$ 且 $0<t_i<1$ 使 $\sum_{i=1}^nt_i=1$ 时，$$f(t_1x_1+\cdots+t_nx_n)<t_1f(x_1)+\cdots+t_nf(x_n).$$

(3) $X$ 中三点 $x_1,x_2,x_3$ 使 $x_1<x_2<x_3$ 时，$$\frac{f(x_2)-f(x_1)}{x_2-x_1}<\frac{f(x_3)-f(x_2)}{x_3-x_2}.$$

(4) $X$ 中两点 $x$ 和 $y$ 使 $x<y$ 时，$(\overline Df)(x)<(\underline Df)(y)$。

**习题 10** @104

请写出上凸函数的条件和性质及严格上凸函数的条件。

**习题 11** @104

证明：连续下凸函数 $f:[a,b]\to\mathbb R$ 是绝对连续函数。

**习题 12** @104

设 $f$ 是区间 $X$ 上的下凸函数。当 $X$ 是开区间时，$f$ 是否连续？当 $X$ 是闭区间时，$f$ 是否在端点连续？

**习题 13** @104

求下凸函数 $f:\mathbb R\to\mathbb R$ 全体 $\mathcal M$ 的势。

**习题 14** @104

设 $f:[a,b]\to\mathbb C$ 是奇异函数。证明有 $\varepsilon>0$ 使对任何 $\delta>0$，$[a,b]$ 中有相互不交的开区间 $(a_1,b_1),\ldots,(a_n,b_n)$ 使 $\sum_{i=1}^n(b_i-a_i)<\delta$ 且$$\sum_{i=1}^n|f(b_i)-f(a_i)|\ge\varepsilon.$$

**习题 15** @104

证明：Lebesgue 可积函数 $f:(a,b)\to\mathbb C$ 的连续点 $x$ 是其 Lebesgue 点。

**习题 16** @104

试证明处处可导的单调函数 $f:[a,b]\to\mathbb R$ 绝对连续。

**习题 17** @104

设 $X$ 是 $\mathbb R$ 的子集。如果 $E$ 是 $\mathbb R$ 的 $F_\sigma$ 型集且 $E\subseteq X$，证明 $E$ 在连续函数 $f:X\to Y$ 下的像 $f(E)$ 是 $F_\sigma$ 型集。

**习题 18** @104

证明：连续函数 $f:X\to Y$ 将 $X$ 的 Lebesgue 可测集 $E$ 都映成 Lebesgue 可测集当且仅当 $f$ 将 $X$ 的 Lebesgue 零集 $E_0$ 都映成 Lebesgue 零集。

**习题 19** @104

证明：连续的有界变差函数 $f:[a,b]\to\mathbb R$ 绝对连续当且仅当它将 Lebesgue 零集 $E_0$ 映成 Lebesgue 零集 [当且仅当它将 Lebesgue 可测集映为 Lebesgue 可测集]。此时，当 $E$ 是 $[a,b]$ 中 Lebesgue 可测集时，$$|f(E)|_1\le\int_E|f'(x)|\,dx.$$

**习题 20** @104

严格递增的连续函数 $f:[a,b]\to\mathbb R$ 绝对连续当且仅当 $f$ 将 $(\overline Df=+\infty)$ 映为 Lebesgue 零集。此时，若 $E$ 是 $[a,b]$ 中 Lebesgue 可测集，则$$|f(E)|_1=\int_Ef'(t)\,dt.$$

**习题 21** @104

设递增函数 $f:[a,b]\to\mathbb R$ 绝对连续。当 $E$ 是 $[a,b]$ 的 Lebesgue 可测集时，证明$$\int_Ef'(t)\,dt=|f(E)|_1.$$

**习题 22 (T. M. Фихтенгольц)** @105

设 $f:[a,b]\to[c,d]$ 与 $g:[c,d]\to\mathbb C$ 是绝对连续函数，则复合函数 $g\circ f:[a,b]\to\mathbb C$ 绝对连续当且仅当 $g\circ f$ 是有界变差函数。

**习题 23** @105

设 $h:[a,b]\to\mathbb R$ 下半绝对连续——当 $\varepsilon>0$ 时，有 $\delta>0$ 使$$\left|\bigcup_{i=1}^n(a_i,b_i)\right|<\delta\quad\Longrightarrow\quad\sum_{i=1}^n(h(b_i)-h(a_i))\ge-\varepsilon.$$证明 $h$ 几乎处处可导。若 $h'\ge0$，则 $h$ 是递增函数。

**习题 24** @105

设 $g:[a,b]\to\mathbb R$ 上半绝对连续——当 $\varepsilon>0$ 时，有 $\delta>0$ 使$$\left|\bigcup_{i=1}^n(a_i,b_i)\right|<\delta\quad\Longrightarrow\quad\sum_{i=1}^n(g(b_i)-g(a_i))\le\varepsilon.$$证明 $g$ 几乎处处可导。若 $g'\le0$，则 $g$ 是递减函数。

**习题 25** @105

设 $h:[a,b]\to\mathbb R$ 是下半绝对连续函数使 $h(a)=0$ 且 $h'\ge f$，则称 $h$ 是 $f$ 的益积函数。设 $g:[a,b]\to\mathbb R$ 是上半绝对连续函数使 $g(a)=0$ 且 $g'\le f$，则称 $g$ 是 $f$ 的损积函数。

证明：函数 $f:[a,b]\to\mathbb R$ 为 Lebesgue 可积的当且仅当 $g$ 取遍 $f$ 的损积函数而 $h$ 取遍 $f$ 的益积函数时$$-\infty<\sup_g g(b)=\inf_h h(b)<+\infty.$$此时上式即为 $f$ 在 $[a,b]$ 上的 Lebesgue 积分。

**习题 26** @105

设连续函数 $g:[a,b]\to\mathbb R$ 使 $(Dg=+\infty)$ 为可数集。证明：当 $\varepsilon>0$ 时，有个连续函数 $g_1:[a,b]\to\mathbb R$ 使 $a\le x\le b$ 时$$0=g(a)-g_1(a)\le g(x)-g_1(x)<\varepsilon,$$并且 $Dg_1(x)<+\infty$ 及 $Dg_1(x)\le Dg(x)$。

**习题 27** @105

设连续函数 $h:[a,b]\to\mathbb R$ 使 $(Dh=-\infty)$ 为可数集。当 $\varepsilon>0$ 时，有个连续函数 $h_1:[a,b]\to\mathbb R$ 使 $a\le x\le b$ 时$$0=h_1(a)-h(a)\le h_1(x)-h(x)<\varepsilon,$$并且 $Dh_1(x)>-\infty$ 及 $Dh_1\ge Dh$。

**习题 28** @106

称连续函数 $g:[a,b]\to\mathbb R$ 为函数 $f:[a,b]\to\mathbb R$ 的一般下函数是指 $g(a)=0$，$(Dg=+\infty)$ 为可数集且关于 Lebesgue 测度 $Dg\le f$。进而称 $g$ 为 $f$ 的下函数是指 $Dg<+\infty$ 且 $Dg\le f$。

证明：当 $g$ 是 $f$ 的一般下函数且 $\varepsilon>0$ 时，$f$ 有个下函数 $g_1$ 使 $0\le g-g_1<\varepsilon$。

**习题 29** @106

称连续函数 $h:[a,b]\to\mathbb R$ 为函数 $f:[a,b]\to\mathbb R$ 的一般上函数是指 $h(a)=0$，$(Dh=-\infty)$ 为可数集且关于 Lebesgue 测度 $Dh\ge f$。进而称 $h$ 为 $f$ 的上函数是指 $Dh>-\infty$ 且 $Dh\ge f$。

证明：当 $h$ 是 $f$ 的一般上函数且 $\varepsilon>0$ 时，$f$ 有个上函数 $h_1$ 使 $0\le h_1-h<\varepsilon$。

**习题 30** @106

如果 $f:[a,b]\to\mathbb R$ 上有界，证明 $f$ 有上函数。

**习题 31** @106

设 $w:[a,b]\to\mathbb R$ 是连续函数。

(1) 如果 $(Dw\le0)$ 不具连续势，证明 $w$ 递增。

(2) 如果常数 $c$ 使 $(Dw<c)$ 不具连续势，证明恒有 $\Delta w(x_1,x_2)\ge c$。

**习题 32** @106

设函数 $g$ 是函数 $f$ 的一般下函数而函数 $h$ 是 $f$ 的一般上函数，证明 $h-g$ 是递增函数。特别地，$g\le h$。

**习题 33*** @106

设函数 $f:[a,b]\to\mathbb R$ 既有一般上函数也有一般下函数。设 $h$ 取遍 $f$ 的 [一般] 上函数且 $g$ 取遍 $f$ 的 [一般] 下函数时，$\inf_h h(b)=\sup_g g(b)$。证明$$\inf_hh(x)=\sup_gg(x)\quad(a\le x\le b).$$上式记为 $P(x)$，这称为 $f$ 在 $[a,x]$ 的 Perron 定积分，也可记为$$P(x)=\int_a^xf(t)\,dt\quad(a\le x\le b).$$将函数 $P$ 称为 $f$ 的 Perron 不定积分。此时 $f$ 和 $P$ 有以下性质：

(1) $f$ 的 Perron 不定积分 $P$ 连续。进而 $P-g$ 和 $h-P$ 都递增。

(2) $f$ 几乎处处有限且 Lebesgue 可测，并且 $P'=f$。

(3) $f$ 在 $[a,b]$ 的每个子区间 $[u,v]$ 也 Perron 可积且积分对区间可加。

**习题 34*** @107

证明：

(1) 几乎处处相等函数有相同的 Perron 可积性与积分。

(2) Perron 可积函数 $f_1,f_2$ 的实线性组合也 Perron 可积并且$$\int_a^b(c_1f_1+c_2f_2)(x)\,dx=c_1\int_a^bf_1(t)\,dt+c_2\int_a^bf_2(t)\,dt.$$

(3) 在 $[a,b]$ 上 Perron 可积的函数 $f_1,f_2$ 满足 $f_1\le f_2$ 时，$\int_a^bf_1(t)\,dt\le\int_a^bf_2(t)\,dt$，其中等号成立当且仅当 $f_1=f_2$ 几乎处处。

(4) $f$ 在 $[a,b]$ 和 $[b,c]$ 都 Perron 可积时，$f$ 在 $[a,c]$ 也 Perron 可积且积分对区间可加。

(5) Lebesgue 可积函数 $f:[a,b]\to\mathbb R$ 也 Perron 可积，并且 $f$ 的两个积分相等（从而 Perron 积分是 Lebesgue 积分的推广）。

(6) 使 $|f|$ 为 Perron 可积的 Lebesgue 可测函数 $f$ 为 Lebesgue 可积的。

(7) 广义 Riemann 可积函数 $f$ 也 Perron 可积，且 $f$ 的两个积分相等。

(8) 设 $F:[a,b]\to\mathbb R$ 连续且在 $(a,b)$ 可微，证明 $F'$ 为 Perron 可积的且$$F(x)=F(a)+\int_a^xF'(t)\,dt\quad(a\le x\le b).$$

**习题 35*** @107

设 $f:[a,b]\to\mathbb C$ 连续且在一可数集外可微。如果 $f'$ 是 Lebesgue 可积函数，则 $f$ 绝对连续。

### 4.3 带符号的测度（p107–117）

#### §4.3 带符号的测度

**定义 (广义测度)** @107

设 $\mathcal S$ 是 $X$ 上的 $\sigma$-环。满足 $\mu(\varnothing)=0$ 且对两两不交的 $E_n\in\mathcal S$ 有$$\mu\Bigl(\bigcup_nE_n\Bigr)=\sum_n\mu(E_n)$$的集函数 $\mu:\mathcal S\to\overline{\mathbb R}$ 称为广义测度。它不能同时取 $+\infty$ 与 $-\infty$ 两种值。

**注 (广义测度的基本性质)** @107

令 $\mathcal R$ 为 $\mathcal S$ 的环，$\widetilde{\mathcal S}=\{E\subseteq X:E\cap F\in\mathcal S\text{ 对每个 }F\in\mathcal R\}$，则 $\widetilde{\mathcal S}$ 是包含 $\mathcal S$ 的 $\sigma$-代数。称 $\widetilde{\mathcal S}$ 中满足 $\mu(E\cap A)\ge0$（对每个可测集 $E$）的 $A$ 为正集，类似定义负集；空集既是正集也是负集。正集、负集全体分别构成 $\sigma$-环。若 $\mu_1,\mu_2$ 是 $\mathcal S$ 上的测度，则 $\mu_1-\mu_2$ 有意义时是广义测度。

**定理 1 (Hahn 分解)** @108

设 $\mu$ 是可测空间 $(X,\mathcal S)$ 上的广义测度，则存在正集 $X_+$ 和负集 $X_-$，使$$X_+\cap X_-=\varnothing,\qquad X_+\cup X_-=X.$$Hahn 分解不一定唯一。例如在 $[-1,1]$ 的 Borel 集上令 $\mu(E)=\int_E x\,dx$，则 $((0,1],[-1,0))$ 与 $([0,1],(-1,0))$ 都是 Hahn 分解。

**命题 2 (Jordan 分解)** @108

若 $(X_+,X_-)$ 是广义测度 $\mu$ 的 Hahn 分解，令$$\mu^\pm(E)=\pm\mu(E\cap X_\pm),$$则 $\mu^\pm$ 是测度，称为正负变差测度；$|\mu|=\mu^++\mu^-$ 称为全变差测度，与 Hahn 分解无关，且 $\mu=\mu^+-\mu^-$。

**命题 (Jordan 分解的最小性)** @108

若 $\mu=\nu_0-\nu_1$，其中 $\nu_0,\nu_1$ 为测度，则 $\mu^+\le\nu_0$ 且 $\mu^-\le\nu_1$。

**命题 (正负变差测度的有限性)** @108

当 $\mu(E)<+\infty$ 时，$\mu^+(E)<+\infty$ 且每个可测子集 $F\subseteq E$ 满足 $\mu(F)<+\infty$。$\mu^+$ 有限当且仅当 $\mu$ 不取 $+\infty$ 值；$\mu^-$ 有限当且仅当 $\mu$ 不取 $-\infty$ 值。$|\mu|$ 为（$\sigma$）有限当且仅当 $\mu^+,\mu^-$ 均为（$\sigma$）有限，也当且仅当 $\mu$ 为（$\sigma$）有限。

**命题 (全变差测度的划分公式)** @108

对 $E$ 的任意可测划分 $\mathcal D$，$$|\mu|(E)=\sup_{D\in\mathcal D}\sum_{D\in\mathcal D}|\mu(D)|.$$

**命题 (可积密度诱导的 Hahn 分解)** @108

若 $\mu$ 为测度且 $f$ 关于 $\mu$ 可积，则 $\nu(E)=\int_E f\,d\mu$ 有 Hahn 分解，且$$\nu^\pm(E)=\int_E f^\pm\,d\mu,\qquad |\nu|(E)=\int_E|f|\,d\mu.$$

**定义 (复值测度)** @109

在 $\sigma$-环上可列可加的复值集函数 $\mu:\mathcal S\to\mathbb C$ 称为复值测度；这等价于 $\operatorname{Re}\mu$ 和 $\operatorname{Im}\mu$ 都是有限广义测度。对可测集 $E$，$$|\mu|(E)=\sup\left\{\sum_{A\in\mathcal D}|\mu(A)|:\mathcal D\text{ 是 }E\text{ 的可测划分}\right\},\qquad \|\mu\|=\sup_{E\in\mathcal S}|\mu|(E).$$其中 $|\mu|$ 称全变差测度，$\|\mu\|$ 称全变差。它满足 $|\mu|\le|\operatorname{Re}\mu|+|\operatorname{Im}\mu|\le2|\mu|$，且 $|\mu|$ 为测度；还满足非负性、齐次性和次可加性。

**定义 (关于广义测度的积分)** @109

实值可测函数 $f$ 关于广义测度 $\mu$ 的积分由 Hahn 分解 $(X_+,X_-)$ 定义为$$\int_X f\,d\mu=\left(\int_X f^+d\mu^++\int_X f^-d\mu^-\right)-\left(\int_X f^+d\mu^-+\int_X f^-d\mu^+\right),$$要求右端至少一括号有限；积分有限的函数称为可积函数。复值函数按实部、虚部分别积分定义。关于复值测度的复值积分由$$\int_X f\,d\mu=\int_X(\operatorname{Re}f\,d\operatorname{Re}\mu-\operatorname{Im}f\,d\operatorname{Im}\mu)+i\int_X(\operatorname{Re}f\,d\operatorname{Im}\mu+\operatorname{Im}f\,d\operatorname{Re}\mu)$$定义，要求各项有意义。若 $f$ 关于 $\mu$ 可积，则 $|f|$ 关于 $|\mu|$ 几乎处处有限且可积。

**命题 (广义测度积分)** @109

当 $\mu(E)$ 有限时，有界可测函数 $f:E\to\mathbb C$ 总在 $E$ 上可积。积分满足线性、基本不等式$$\left|\int_X f\,d\mu\right|\le\int_X|f|\,d|\mu|,$$可列可加性（对可测划分 $\{X_n\}$，若左端有意义，$\int_Xf(x)\mu(dx)=\sum_n\int_{X_n}f(x)\mu(dx)$）、控制收敛定理、关于测度的线性，以及绝对连续性：对每个 $\varepsilon>0$，存在 $\delta>0$，使 $|\mu|(E)<\delta$ 时 $|\int_Ef\,d\mu|<\varepsilon$。

**定理 3 (诱导测度的积分变换)** @109

设 $(X,\mathcal R,\mu)$、$(Y,\mathcal S,\nu)$ 为广义测度或复值测度空间，$f:X\to Y$ 可测，并令 $\nu(F)=\mu(f^{-1}(F))$。则可测函数 $g$ 关于 $\nu$ 的积分存在，当且仅当复合函数 $g\circ f$ 关于 $\mu$ 的积分存在；此时$$\int_Yg(y)\,\nu(dy)=\int_Xg(f(x))\,\mu(dx).$$

**定理 4 (加权测度的积分)** @111

设 $\nu(E)=\int_Ew\,d\mu$。则可测函数 $f$ 关于 $\nu$ 的积分存在，当且仅当 $fw$ 关于 $\mu$ 的积分存在；此时$$\int_Xf(x)\,\nu(dx)=\int_Xf(x)w(x)\,\mu(dx).$$此外，$\nu$ 为 $\sigma$-有限当且仅当 $w$ 关于 $|\mu|$ 几乎处处有限，且集合 $\{|w|>0\}$ 为 $|\mu|$ 的 $\sigma$-有限集。

**定义 (测度间的连续性)** @111

设 $\nu,\mu$ 是 $(X,\mathcal S)$ 上的广义测度或复值测度。称 $\nu$ 关于 $\mu$ 绝对连续，记 $\nu\ll\mu$，是指 $|\mu|(E)=0$ 蕴含 $\nu(E)=0$；称 $\nu$ 关于 $\mu$ 强绝对连续，是指对任意 $\varepsilon>0$，存在 $\delta>0$，使 $|\mu|(E)<\delta$ 蕴含 $|\nu(E)|<\varepsilon$。

**命题 (测度间连续性的判据)** @111

对上述测度有：$\mu$ 与 $|\mu|$ 等价；强绝对连续蕴含绝对连续，反之不成立；$\nu\ll\mu$ 等价于 $|\nu|\ll\mu$，也等价于 $|\nu|\ll|\mu|$；若 $\nu$ 是广义测度，则 $\nu\ll\mu$ 当且仅当 $\nu^+,\nu^-\ll\mu$；若 $\mu,\nu\ll\rho$，则在 $a\mu+b\nu$ 有意义时 $a\mu+b\nu\ll\rho$；若 $d\rho=w_1d\nu$ 且 $d\nu=w_2d\mu$，则 $d\rho=w_1w_2d\mu$。若 $(X_+,X_-)$ 是 $\mu$ 的 Hahn 分解，则$$d\mu^\pm=\pm\chi_{X_\pm}d\mu=\chi_{X_\pm}d|\mu|,\quad d|\mu|=(\chi_{X_+}-\chi_{X_-})d\mu,\quad d\mu=(\chi_{X_+}-\chi_{X_-})d|\mu|.$$

**定理 5 (Radon–Nikodym)** @112

设 $\mu$ 是可测空间 $X$ 上的复值测度或全 $\sigma$-有限广义测度。若复值测度或广义测度 $\nu$ 关于 $\mu$ 绝对连续，则 $\nu$ 关于 $\mu$ 的 Radon–Nikodym 导数 $f$ 在 $|\mu|$ 几乎处处相等的意义下唯一存在。

**例 1 (条件数学期望)** @112

设 $(X,\mathcal F,\mu)$ 是概率空间，$\mathcal G$ 是 $\mathcal F$ 的 $\sigma$-子代数。若 $f$ 关于 $\mu$ 可积，则 $\nu(B)=\int_Bf\,d\mu$ 是 $\mathcal G$ 上关于 $\mu|_{\mathcal G}$ 绝对连续的有限测度。由 Radon–Nikodym 定理，存在 $g$ 使对每个 $B\in\mathcal G$ 有$$\int_Bf\,d\mu=\int_Bg\,d\mu.$$称 $g$ 为 $f$ 的条件数学期望，记作 $g=\mathbb E(f\mid\mathcal G)$。

**定理 6 (Vitali–Hahn–Saks)** @112

设 $(X,\mathcal S,\mu)$ 是测度空间，$(\nu_n)$ 是关于 $\mu$ 绝对连续的复值测度序列。若对每个可测集 $E$，数列 $(\nu_n(E))$ 收敛，则对任意 $\varepsilon>0$，存在 $\delta>0$，使 $\mu(E)<\delta$ 且 $n\ge1$ 时，$|\nu_n(E)|<\varepsilon$。

**定义 (相互奇异)** @112

称广义测度或复值测度 $\mu$ 集中于 $A$，是指对每个可测集 $E$ 都有 $\mu(E\setminus A)=0$，等价于 $|\mu|(E\setminus A)=0$。若 $\mu$ 集中于 $A$ 而 $\nu$ 集中于 $X\setminus A$，称 $\mu$ 与 $\nu$ 相互奇异，记 $\mu\perp\nu$。

**定理 7 (Lebesgue 分解)** @112

可测空间 $X$ 上两个全 $\sigma$-有限广义测度 $\nu$ 和 $\mu$ 对应唯一的一对全 $\sigma$-有限测度 $(\nu_s,\nu_c)$，使$$\nu=\nu_s+\nu_c,\qquad \nu_s\perp\mu,\qquad \nu_c\ll\mu.$$

#### 习题（p112–118）

**习题 1** @112

设 $(X,\mathcal R,\mu)$ 是广义测度空间而 $E$ 是 $X$ 的可测集。证明：

(1) $F$ 取遍 $E$ 的可测子集时，$$\mu_\pm(E)=\sup\{\pm\mu(F):F\subset E\}.$$

(2) $\mathcal D$ 取遍 $E$ 的可测划分时，$$\mu_\pm(E)=\sup_{\mathcal D}\sum_{D\in\mathcal D}(\pm\mu(D))\vee0.$$

**习题 2** @112

设 $\mu_1\ll\mu_2$ 及 $\mu_2\ll\mu_3$，证明 $\mu_1\ll\mu_3$。

**习题 3** @112

设 $\mu=f\,d\nu$ 且 $\nu=g\,d\mu$。设 $\mu$ 和 $\nu$ 是全 $\sigma$-有限的，证明 $fg=1$，这几乎处处既相对于 $|\mu|$ 也相对于 $|\nu|$。

**习题 4** @113

约定 $1/0=+\infty$，在 $[0,+\infty)$ 的 Borel 集代数上定义测度 $\mu$ 及 $\nu$ 使$$\mu(E)=\int_E x\,dx,\qquad \nu(E)=\int_E\frac{dx}{x}.$$证明它们等价并求它们相互的 Radon–Nikodym 导数。

**习题 5** @113

对于 $\mathbb Z$ 上的子集 $E$，命$$\mu(E)=\sum_{n\in\mathbb Z} n^2\chi_E(n).$$求 $\mu$ 关于 $\mathbb Z$ 上计数测度的 Radon–Nikodym 导数。

**习题 6** @113

设 $(X,\mathcal R,\mu)$ 是全 $\sigma$-有限测度空间，而 $f_i$ 是 $X$ 上非负可测函数。令测度 $d\nu_i=f_i\,d\mu$。证明 $\nu_1\perp\nu_2$ 当且仅当 $f_1f_2$ 关于 $\mu$ 几乎处处为零。

**习题 7** @113

对于 $\mathbb R^n$ 上两个复值 Borel 测度 $\mu$ 和 $\nu$ 与 Borel 集 $E$，命$$ (\mu*\nu)(E)=\int_{\mathbb R^n\times\mathbb R^n}\chi_E(x+y)\,\mu(dx)\nu(dy). $$证明：

(1) 所谓的卷积 $\mu*\nu$ 也是复值 Borel 测度。

(2) 当 $\mathbb R^n$ 上的 Borel 函数 $f$ 关于 $|\mu|*|\nu|$ 的积分存在时，下式有意义：$$ \int_{\mathbb R^n}f(x)(\mu*\nu)(dx)=\int_{\mathbb R^n\times\mathbb R^n}f(x+y)\,\mu(dx)\nu(dy). $$

**习题 8** @113

对于 Borel 集代数 $\mathcal B_n$ 上的复值测度 $\mu$，命$$ (F_\pm\mu)(x)=\int_{\mathbb R^n}\exp(\pm2\pi\sqrt{-1}\,x\cdot y)\,\mu(dy),\qquad x\in\mathbb R^n, $$称 $F_+\mu$ 和 $F_-\mu$ 为 $\mu$ 的 Fourier 逆变换与变换，也记为 $\tilde\mu$ 和 $\hat\mu$。证明 $\mu$ 的 Fourier 变换与逆变换是一致连续函数且 $|\hat\mu|\leq\|\mu\|$。

**习题 9** @113

证明 Fourier 变换与逆变换将复值 Borel 测度的卷积转换为点态乘积：$$F_\pm(\mu*\nu)=F_\pm(\mu)F_\pm(\nu).$$进而证明：

(1) 交换律：$\mu*\nu=\nu*\mu$。

(2) 结合律：$(\mu*\nu)*\lambda=\mu*(\nu*\lambda)$。

(3) Young 不等式：$\|\mu*\nu\|\leq\|\mu\|\,\|\nu\|$，其中 $\|\mu\|$ 为 $\mu$ 的全变差。

(4) $\delta_0*\mu=\mu$，其中 $\delta_0:E\mapsto\chi_E(0)$。

(5) 设 $f$ 可积且 $\nu_f(dx)=f(x)dx$，则 $\widehat{\nu_f}=\hat f$。

(6) $\nu_f*\mu=\nu_g$，其中 $g(x)=\int_{\mathbb R^n}f(x-y)\mu(dy)$。

(7) 若 $f$ 有界且一致连续，则 (6) 中的 $g$ 也有界且一致连续。

(8) 复值 Borel 测度 $\mu$ 的 Fourier 变换 $\hat\mu=0$ 时，$\mu=0$。

**习题 10** @114

设 $(\mu_n)_{n=0}^\infty$ 是可测空间 $(X,\mathcal S)$ 上的测度序列使$$\lim_{n\to\infty}\mu_n(E)=\mu_0(E),\qquad E\in\mathcal S.$$证明：当 $f:X\to\overline{\mathbb R}$ 是非负可测函数时，$$\int_X f(x)\,\mu_0(dx)\leq\liminf_{n\to\infty}\int_X f(x)\,\mu_n(dx).$$

**习题 11** @114

设 $\mu,\nu$ 是可测空间 $(X,\mathcal S)$ 上两个概率测度，证明$$\|\mu-\nu\|=2\max\{|\mu(E)-\nu(E)|:E\in\mathcal S\}.$$

**习题 12** @114

设 $(X,\mathcal S)$ 是可测空间。设 $Q:X\times\mathcal S\to[0,1]$ 为转移函数：$x\in X$ 时 $Q(x,\cdot):\mathcal S\to[0,1]$ 是概率测度；$E\in\mathcal S$ 时 $Q(\cdot,E):X\to[0,1]$ 是可测函数。对于 $(X,\mathcal S)$ 上非负可测函数 $f$ 与测度 $\mu$，命$$ (Tf)(x)=\int_X f(y)Q(x,dy),\qquad (T^*\mu)(E)=\int_X Q(x,E)\mu(dx). $$证明：

(1) $Tf:X\to\overline{\mathbb R}$ 是非负可测函数。当 $f$ 有界时，$Tf$ 也有界。

(2) $T^*\mu:\mathcal S\to\overline{\mathbb R}$ 是测度，且$$\int_X f(y)(T^*\mu)(dy)=\int_X\mu(dx)\int_X f(y)Q(x,dy).$$当 $\mu$ 是概率测度时，$T^*\mu$ 也是。

(3) 记 $\langle f,\mu\rangle=\int_X f\,d\mu$，则 $\langle Tf,\mu\rangle=\langle f,T^*\mu\rangle$。

(4) 设 $\mu$ 是有限测度且 $\langle f,\mu\rangle=\langle g,\mu\rangle$ 对一切有界可测函数 $f,g$ 成立，则 $f=g$（$\mu$-几乎处处）。

(5) 设 $f$ 是有界可测函数且 $\langle f,\mu\rangle=\langle f,\nu\rangle$ 对一切有界可测函数成立，则 $\mu=\nu$。

**习题 13** @114

设 $Q_i$ 都是可测空间 $(X,\mathcal S)$ 上的转移函数。当 $x\in X$ 且 $E\in\mathcal S$ 时，命$$ (Q_1*Q_2)(x,E)=\int_X Q_2(y,E)Q_1(x,dy). $$证明：

(1) $Q_1*Q_2$ 也是转移函数，且当 $f$ 是非负可测函数时，$$\int_X f(z)(Q_1*Q_2)(x,dz)=\int_X\int_X f(z)Q_2(y,dz)Q_1(x,dy).$$

(2) $(Q_1*Q_2)*Q_3=Q_1*(Q_2*Q_3)$，其中 $Q_3$ 也是转移函数。

(3) 如果 $Q_i$ 对应 $T_i$，证明 $Q_1*Q_2$ 对应 $T_1T_2$ 且 $(T_1T_2)^*=T_2^*T_1^*$。

(4) 归纳地命 $Q^1=Q$ 而 $Q^{n+1}=Q^nQ$，证明 $Q^kQ^l=Q^{k+l}$。

**习题 14** @115

设 $K$ 是复平面上非空紧集而 $\mu$ 是 $K$ 上复值 Borel 测度，命$$\tilde\mu(w)=\int_K\frac{|\mu|(dz)}{|z-w|},\qquad w\in\mathbb C.$$试说明可测函数 $\tilde\mu:\mathbb C\to\overline{\mathbb R}_+$ 在有界 Borel 集上按 Lebesgue 测度可积。

**习题 15** @115

设 $(X,\mathcal S,\mu)$ 是广义测度空间。证明：

(1) 有限可加性：$\mu(\bigcup_{i=1}^nE_i)=\sum_{i=1}^n\mu(E_i)$（$E_i$ 两两不交）。

(2) 分割测量性：$\mu(F)=\mu(F\cap E)+\mu(F\setminus E)$。

(3) 可减性：若 $E\subseteq F$ 且 $\mu(E)$ 有限，则 $\mu(F\setminus E)=\mu(F)-\mu(E)$。

(4) 下连续性：$(E_n)$ 递增至 $E$ 时，$\lim_{n\to\infty}\mu(E_n)=\mu(E)$。

(5) 上连续性：$(E_n)$ 递减至 $E$ 且 $\mu(E_1)$ 有限时，上式成立。

(6) 证明 $\mu$ 能取到最大值和最小值，并由此证明 Hahn 分解的存在性。

(7) 当 $E\in\mathcal S$ 且 $\mathcal D$ 取遍 $E$ 的可测划分时，$$|\mu|(E)=\sup_{\mathcal D}\sum_{A\in\mathcal D}|\mu(A)|.$$

(8) 当 $\mathcal D$ 取遍 $E$ 的由有限个可测集组成的可测划分时，上式仍成立。

(9) 当 $\mathcal D$ 取遍 $E$ 的由有限个可测集组成的可测划分时，$$\mu_\pm(E)=\sup_{\mathcal D}\sum_{A\in\mathcal D}(\pm\mu(A))\vee0.$$

(10) 当 $E\in\mathcal S$ 时，$$|\mu|(E)=\sup\{|\mu(E_1)-\mu(E_2)|:E=E_1\mathbin{\dot\cup}E_2\}.$$

**习题 16** @115

设 $\mathcal R$ 是环，使 $\mu(\varnothing)=0$ 的有限可加集函数 $\mu:\mathcal S\to\overline{\mathbb R}$ 称为广义容度，此时 $\mu$ 的值域不同时间含 $+\infty$ 和 $-\infty$。当 $E\in\mathcal R$ 且 $\{A_1,\ldots,A_n\}$ 取遍 $E$ 的初等分解时，命$$|\mu|(E)=\sup\sum_{i=1}^n|\mu(A_i)|,\qquad \mu_\pm(E)=\sup\sum_{i=1}^n(\pm\mu(A_i))\vee0.$$证明：

(1) $|\mu|$ 和 $\mu_\pm$ 也是容度且 $|\mu|(E)\leq2\sup_{F\subset E}|\mu(F)|$。进而$$|\mu|(E)=\sup\{|\mu(E_1)-\mu(E_2)|:E=E_1\mathbin{\dot\cup}E_2\},\qquad \mu_\pm(E)=\sup\{\pm\mu(F):F\subset E\}.$$

(2) 当 $\mu$ 有界时，$\mu^+-\mu^- =\mu$ 且 $\mu^++\mu^-=|\mu|$。

**习题 17** @116

设 $\mathcal R$ 是环，使 $\mu(\varnothing)=0$ 且具有有限可加性的集函数 $\mu:\mathcal S\to\mathbb C$ 称为复值容度。当 $\mathcal D$ 取遍 $E$ 的初等分解时，命$$|\mu|(E)=\sup\left\{\sum_{A\in\mathcal D}|\mu(A)|:\mathcal D\in\mathcal P(E)\right\}.$$试证明 $|\mu|$ 是容度且 $|\mu|(E)\leq4\sup_{F\subset E}|\mu(F)|$。

**习题 18** @116

设 $\mu$ 是可测空间 $(X,\mathcal S)$ 上有界复值容度。

(1) $f$ 是形如 $\sum_{i=1}^n a_i\chi_{E_i}$ 的简单函数时，命$$\int_X f\,d\mu=\sum_i a_i\mu(E_i).$$说明上式右端不依赖于 $f$ 的表示形式。

(2) 当 $f$ 有界可测时，取列简单函数 $(f_n)$ 一致逼近 $f$，说明 $(\int_X f_n\,d\mu)$ 是基本数列，其极限记为 $\int_Xf\,d\mu$，它的定义合理且不依赖于 $(f_n)$ 的取法。

(3) 说明关于有界容度的积分具有线性与有限可加性。

(4) 命 $\|f\|=\sup_{t\in X}|f(t)|$，证明 $|\int_X f\,d\mu|\leq\|f\|\,\|\mu\|$。

(5) 当有界可测函数列 $(f_n)$ 一致逼近 $f$ 时，$\lim_{n\to\infty}\int_X f_n\,d\mu=\int_X f\,d\mu$。

**习题 19** @116

在 Vitali–Hahn–Saks 定理中附设 $\mu$ 有限，命 $\nu(E)=\lim_{n\to\infty}\nu_n(E)$，证明 $\nu$ 是复值测度。

**习题 20** @116

（Nikodym）设 $(\mu_n)$ 是可测空间 $(X,\mathcal S)$ 上一列复值测度，使极限$$\mu(E)=\lim_{n\to\infty}\mu_n(E),\qquad E\in\mathcal S$$总存在，则 $\mu$ 是复值测度且 $(\mu_n)$ 的可列可加性是一致的：若 $(E_k)$ 递减至空集时，$$\lim_{k\to\infty}\sup_{n\geq1}|\mu_n(E_k)|=0.$$

**习题 21** @116

设 $\mu$ 和 $\nu$ 是可测空间 $(X,\mathcal S)$ 上两个测度使 $\mu$ 有限且 $\nu\ll\mu$，证明有 $\nu$ 的 $\sigma$-有限集 $A$ 使 $A^c$ 的可测子集 $E$ 总满足 $\nu(E)=0$ 或 $\nu(E)=+\infty$。

**习题 22** @116

证明任何广义测度关于它的全变差测度是强绝对连续的。反之亦然。

**习题 23** @117

设 $\mu_1,\ldots,\mu_n$ 是可测空间 $(X,\mathcal S)$ 上全 $\sigma$-有限测度。设 $t_1,\ldots,t_n$ 是非负实数使 $t_1+\cdots+t_n=1$。证明：

(1) $t_1\mu_1+\cdots+t_n\mu_n$ 是全 $\sigma$-有限测度。

(2) 有唯一全 $\sigma$-有限测度 $\mu_1^{t_1}\cdots\mu_n^{t_n}$，使对满足 $\mu_1\ll\lambda,\ldots,\mu_n\ll\lambda$ 的全 $\sigma$-有限测度 $\lambda$，$$ (\mu_1^{t_1}\cdots\mu_n^{t_n})(E)=\int_E\left(\frac{d\mu_1}{d\lambda}\right)^{t_1}\cdots\left(\frac{d\mu_n}{d\lambda}\right)^{t_n}d\lambda. $$

(3) 当 $f$ 可测而 $\lambda$ 同时使等式右端有意义时，上式有相应的积分形式$$ \int_X f\,d(\mu_1^{t_1}\cdots\mu_n^{t_n})=\int_X f\left(\frac{d\mu_1}{d\lambda}\right)^{t_1}\cdots\left(\frac{d\mu_n}{d\lambda}\right)^{t_n}d\lambda. $$

(4) 当 $\mathcal D$ 取遍 $E$ 的可测划分时，$$\mu_1^{t_1}\cdots\mu_n^{t_n}(E)=\inf_{\mathcal D}\sum_{A\in\mathcal D}\mu_1(A)^{t_1}\cdots\mu_n(A)^{t_n}.$$

(5) 加权算术–几何平均不等式：$\mu_1^{t_1}\cdots\mu_n^{t_n}\leq t_1\mu_1+\cdots+t_n\mu_n$。

**习题 24** @117

在习题 23 中，$\mu_1$ 和 $\mu_2$ 相互奇异当且仅当 $\sqrt{\mu_1\mu_2}=0$。一般地，称 $\sqrt{\mu_1\mu_2}(X)$ 为 $\mu_1$ 和 $\mu_2$ 的 Kakutani 内积，而 $(\mu_1+\mu_2-2\sqrt{\mu_1\mu_2})(X)$ 为 $\mu_1$ 和 $\mu_2$ 的 Kakutani 距离。

**习题 25** @117

设 $(X,\mu_i)$ 和 $(Y,\nu_i)$ 都是全 $\sigma$-有限测度空间使 $\mu_1\ll\mu_2$ 且 $\nu_1\ll\nu_2$，证明 $\mu_1\times\nu_1\ll\mu_2\times\nu_2$ 且$$\frac{d(\mu_1\times\nu_1)}{d(\mu_2\times\nu_2)}(x,y)=\frac{d\mu_1}{d\mu_2}(x)\frac{d\nu_1}{d\nu_2}(y).$$

**习题 26** @117

设 $(X,\mathcal S,\mu)$ 是测度空间。如果 $E$ 是可测集使 $\mu(E)=+\infty$，证明要么 $E$ 包含测度任意有限大的可测集，要么 $E$ 包含一个可测集 $F$ 使 $F$ 的任何可测子集 $A$ 满足 $\mu(A)=0$ 或 $\mu(A)=+\infty$。

**习题 27** @117

设 $(X,\mathcal S,\mu)$ 是测度空间。如果 $A$ 是测度为正的可测集且 $A$ 的任何可测子集 $B$ 满足 $\mu(B)=0$ 或 $\mu(A\setminus B)=0$，称 $A$ 是原子。证明 Lebesgue 测度空间 $(\mathbb R^n,\mathcal L_n,m)$ 中无原子。

**习题 28** @118

设 $\{X_i\mid i\in J\}$ 是测度空间 $(X,\mathcal S,\mu)$ 中一簇相互不交的测度有限集使可测集 $E$ 为零集当且仅当每个 $E\cap X_i$ 是零集，则称 $\{X_i\}$ 是 $\mu$ 的一个分解而 $\mu$ 是可分解测度。如果进而 $X$ 的子集 $E$ 为可测集当且仅当每个 $E\cap X_i$ 是可测集，则称 $\{X_i\}$ 是 $\mu$ 的一个完全分解而 $\mu$ 为完全可分解测度。证明：

(1) 如果 $\{X_i\mid i\in J\}$ 是 $\mu$ 的一个分解，证明 $\mu(E)=\sum_{i\in J}\mu(E\cap X_i)$。

(2) 每个可分解测度 $\mu$ 都能延拓成一个可完全分解测度 $\hat\mu$。

(3) 如果 $\{X_i\}$ 是 $\mu$ 的一个完全分解，证明 $f$ 是 $X$ 上可测函数当且仅当它在每个 $X_i$ 上的限制是可测函数。此时若 $f$ 非负，证明 $\int_X f\,d\mu=\sum_{i\in J}\int_{X_i}f\,d\mu$。

(4) 设测度 $\nu$ 关于测度 $\mu$ 绝对连续，设 $\{X_i\}$ 是 $\nu$ 的一个分解且是 $\mu$ 的一个完全分解，证明有非负函数 $f$ 使 $d\nu=f\,d\mu$。

### 4.4 Lebesgue-Stieltjes 积分（p118–123）

#### §4.4 Lebesgue-Stieltjes 积分

**定理 1** @118

设 $X$ 是端点为 $a,b$ 的实区间，半环 $\mathcal P=\{X\cap\{a\},(u,v]:[u,v]\subseteq X\}$ 生成环 $\mathcal R$，其生成的 $\sigma$-环为 $\mathcal B(X)$。

1. 若 $g$ 递增且在 $(a,b)$ 内右连续，则 $m_g(u,v]=g(v)-g(u)$；$a\in X$ 时 $m_g\{a\}=g(a+)-g(a)$。2. 每个紧集上有限的 Borel 测度 $\mu$ 都唯一延拓某个 $m_g$；若也延拓 $m_h$，则 $g,h$ 相差常数。

Carathéodory 延拓 $m_g^*$ 定义于 $\mathcal B(X)$，相应可测集类记为 $\mathcal C_g(X)$；关于 $m_g^*$ 的积分称 Lebesgue-Stieltjes 积分，记为 $\int_X f\,dg$。$X=\mathbb R,g(x)=x$ 时即 Lebesgue 测度。

**例 1** @119

对 $x>a$，单点的 Lebesgue-Stieltjes 测度为$$m_g\{x\}=g(x)-g(x-).$$若 $[u,v]\subseteq X$ 且 $u>a$，则$$\begin{aligned} m_g(u,v)&=g(v-)-g(u),\\ m_g[u,v)&=g(v-)-g(u-),\\ m_g[u,v]&=g(v)-g(u-). \end{aligned}$$

**例 2** @119

取 $g(x)=[x]$，则 $m_g$ 是 $\mathbb Z$ 上的计数测度，所有 $\mathbb R$ 的子集均为 Lebesgue-Stieltjes 可测集。函数 $f:\mathbb R\to\mathbb C$ 关于 $d[x]$ 可积当且仅当 $\sum_{n\in\mathbb Z}|f(n)|<\infty$，且$$\int_{\mathbb R}f(x)\,d[x]=\sum_{n\in\mathbb Z}f(n).$$

**定理 2** @119

对 $E\subseteq X$，外测度为$$m_g^*(E)=\inf\{m_g(U\cap X):E\subseteq U,\ U\text{ 为开集}\}.$$以下条件等价：

1. $E$ 是 Lebesgue-Stieltjes 可测集，且$$m_g(E)=\sup\{m_g(K):K\subseteq E,\ K\text{ 紧}\};$$2. 对每个 $\varepsilon>0$，存在包含 $E$ 的开集 $U$，使 $m_g^*((U\cap X)\setminus E)<\varepsilon$；3. 对每个 $\varepsilon>0$，存在包含于 $E$ 的闭集 $F$，使 $m_g^*(E\setminus F)<\varepsilon$；4. 存在包含 $E$ 的 $G_\delta$ 集 $U$，使 $m_g^*(U\setminus E)=0$；5. 存在包含于 $E$ 的 $F_\sigma$ 集 $H$，使 $m_g^*(E\setminus H)=0$。

**定理 3** @120

设 $g$ 的全变差函数为 $h$，则 $m_g$ 的全变差测度为 $m_h$，记作 $|dg|$；当 $g$ 为实函数且 $g_\pm$ 为其正负变差函数时，$$dg=dg_+-dg_-,\qquad |dg|=dg_++dg_-.$$若 $g$ 在区间 $X$ 上递增或有界变差，且在 $X$ 内部右连续，则对存在 Lebesgue-Stieltjes 积分 $\int_X f\,dg$ 的函数 $f$，有$$\left|\int_X f\,dg\right|\leq \int_X|f|\,|dg|\leq \sup_{x\in X}|f(x)|\,V_Xg.$$

**例 3** @120

若 $g$ 是 $\mathbb R$ 上右连续的跳跃函数，令 $D$ 为其不连续点集，则 $|\mu_g|(\mathbb R\setminus D)=0$ 且 $|D|_1=0$，所以 $\mu_g$ 与 Lebesgue 测度互相奇异。

当 $X$ 分别为 $[a,b]$、$(a,b]$、$[a,b)$、$(a,b)$ 时，积分分别记为$$\int_a^b f\,dg,\quad \int_{a+}^b f\,dg,\quad \int_a^{b-}f\,dg,\quad \int_{a+}^{b-}f\,dg.$$

**例 4** @120

设 $\varphi$ 是 $[0,1]$ 上的 Cantor 函数，$K$ 是 Cantor 集。由于 $\varphi$ 在 $[0,1]\setminus K$ 的每个构成区间上为常数，且 $\varphi(0)=0,\ \varphi[0,1]=1$，有 $\varphi(K)=1$，从而$$\int_0^1 f\,d\varphi=\int_K f\,d\varphi.$$

**例 5** @120

设 $(\Omega,\mathcal F,P)$ 是概率空间，随机变量 $\xi$ 诱导概率测度 $\mu(B)=P\xi^{-1}(B)$。分布函数 $F(t)=P(\xi\leq t)$ 右连续递增，$F(-\infty)=0,F(+\infty)=1$，且 $dF(t)=\mu(dt)$、$P(a<\xi\leq b)=F(b)-F(a)$。此外，$\int_{\mathbb R}g(t)\,dF(t)=\int_\Omega g(\xi(\omega))P(d\omega)$。

令 $F_1(t)=P(\xi<t)$，则 $F_1$ 左连续递增，$P(a\leq\xi<b)=F_1(b)-F_1(a)$，且 $\int_{\mathbb R}g\,dF_1=\int_\Omega g(\xi(\omega))P(d\omega)$。特征函数为 $f(t)=\int_\Omega e^{\sqrt{-1}t\xi(\omega)}P(d\omega)=\int_{\mathbb R}e^{\sqrt{-1}tx}\,dF(x)$。

**定理 4 (分部积分)** @121

设区间 $X$ 上无公共不连续点的有界变差函数 $g,h$ 在 $X$ 内部右连续，则$$g\,dh+h\,dg=d(gh).$$当 $f$ 是 $X$ 上有界 Borel 函数时，$$\int_X fg\,dh+\int_X fh\,dg=\int_X f\,d(gh).$$

**定理 5** @121

当 $g$ 是区间 $X$ 上绝对连续函数时，$$\int_X f(x)\,dg(x)=\int_X f(x)g'(x)\,dx.$$

**定理 6** @122

设有界变差函数列 $(g_n)_{n\geq0}$ 在区间 $X$ 内部都右连续，并在 $X$ 的端点或 $g_0$ 的连续点逐点收敛于 $g_0$。则对 $X$ 上有界连续函数 $f$，$$\lim_{n\to\infty}\int_X f\,dg_n=\int_X f\,dg_0.$$

#### 习题（p122–123）

**习题 1** @122

如果右连续函数递增函数 $g:\mathbb R\to\mathbb R$ 诱导的 Lebesgue–Stieltjes 测度是平移不变的：$m_g(x+E)=m_g(E)$ 恒对，证明有常数 $a$ 和 $b$ 使 $g(x)=ax+b$。

**习题 2** @122

集类 $\{[a,b)\mid-\infty<a\leq b<+\infty\}$ 生成的环记为 $\mathcal R$。证明：

(1) 任何左连续的递增函数 $g:\mathbb R\to\mathbb R$ 都诱导了 $\mathcal R$ 上一个测度 $\mu$ 恒使 $\mu[a,b)=g(b)-g(a)$，将 $\mu$ 记为 $m_g$。

(2) $\mathcal B_1$ 上任何 Borel 测度 $\mu$ 都是某个 $m_g$ 的唯一测度延拓。

**习题 3** @122

设 $X$ 是直线上的 Borel 集而 $\mu$ 是 $\mathcal B(X)$ 上 $\sigma$-有限测度，证明存在可列个右连续的递增函数 $g_n:\mathbb R\to\mathbb R$ 恒使$$\mu(E)=\sum_{n=1}^\infty m_{g_n}(E).$$

**习题 4** @122

设有界变差函数 $g:[a,b]\to\mathbb C$ 在 $(a,b)$ 右连续，Borel 函数 $f:[a,b]\to\mathbb C$ 关于 $|dg|$ 可积。试证明 $h:x\mapsto\int_{[a,x]}f(t)\,dg(t)$ 是有界变差函数。

**习题 5** @122

设 $L$ 是复平面上有限条可求长连续曲线之无交并。以 $x$ 表示实部，证明使直线 $x=c$ 与 $L$ 有无限个交点的 $c$ 的全体 $E$ 是实直线上 Lebesgue 零集。

**习题 6** @122

设复平面区域 $M$ 的边界 $L$ 是有限条可求长 Jordan 曲线。证明：对于 $\delta>0$，有间距为 $\delta$ 的两组相互正交的平行线划分 $M$ 为有限个区域 $M_1,\ldots,M_n$。

**习题 7*** @122

设 $M$ 是复平面上有界开区域，其正定向的边界 $L$ 是有限条可求长的 Jordan 曲线。如果连续函数 $f:M\cup L\to\mathbb C$ 在 $M$ 中全纯，证明$$\int_L f(z)\,dz=0.$$

**习题 8** @122

不用分部积分证明本节定理 6。

**习题 9** @123

试写出并证明 Lebesgue–Stieltjes 可测函数对应的 Luzin 定理。

**习题 10 (积分第二中值定理)** @123

设 $f:[a,b]\to\mathbb R$ 是递增函数而 $g:[a,b]\to\mathbb R$ 是连续的有界变差函数，证明有 $x_0$ 使 $a\leq x_0\leq b$ 且$$\int_a^b f\,dg=f(a)(g(x_0)-g(a))+f(b)(g(b)-g(x_0)).$$也有 $x_1$ 使 $a<x_1<b$ 且$$\int_a^b f\,dg=f(a+)(g(x_1)-g(a))+f(b-)(g(b)-g(x_1)).$$

**习题 11** @123

求 Heaviside 函数 $\theta:\mathbb R\to\mathbb R$ 对应的 $\mathcal L_\theta$ 与 $m_\theta$。

**习题 12** @123

设 $f$ 和 $g$ 是区间 $X$ 上有界变差函数，它们在 $X$ 内部右连续。如果 $u<v$ 使 $[u,v]\subset X$，证明$$\int_{(u,v]}h(x)\,dg(x)+\int_{(u,v]}g(y-)\,dh(y)=g(v)h(v)-g(u)h(u).$$

## 第5章 距离与点集分析

### 5.1 度量空间（p124–131）

#### §5.1 度量空间

**定义 (伪度量与度量)** @124

设 $X$ 是非空集合，函数 $d:X\times X\to\mathbb R$ 满足$$d(x,x)=0,\qquad d(x,y)=d(y,x),\qquad d(x,z)\leq d(x,y)+d(y,z).$$则称 $d$ 是 $X$ 上的伪度量。三角不等式也可写为 $|d(x,z)-d(y,z)|\leq d(x,y)$。若还满足 $d(x,y)=0$ 蕴含 $x=y$，则称 $d$ 是度量；$(X,d)$ 称为度量空间。

**例 1** @125

在非空集 $X$ 上，固定 $r>0$，令 $x\ne y$ 时 $d_r(x,y)=r$，而 $d_r(x,x)=0$，则 $d_r$ 是 $X$ 上的度量。

**定义 (收敛)** @125

度量空间 $(X,d)$ 中，$x_n\to x_0$ 是指 $d(x_n,x_0)\to0$，即对每个 $\varepsilon>0$，最终有 $d(x_n,x_0)<\varepsilon$。

**定义 (Cauchy 序列与完备性)** @125

序列 $(x_n)$ 称为基本序列或 Cauchy 序列，是指 $d(x_n,x_l)\to0$（$n,l\to\infty$），即对每个 $\varepsilon>0$，最终有 $d(x_n,x_l)<\varepsilon$。每个基本序列都收敛的度量空间称为完备空间。

度量空间中，收敛序列是基本序列且其极限唯一。若 $(x_n)$ 是基本序列，则对固定 $n$，$(d(x_n,x_k))_k$ 是基本数列；基本序列的收敛子列会使整个序列收敛。将伪度量有界化为 $\widetilde d=d\wedge1$ 不改变收敛性。Euclid 距离下的 Euclid 空间都是完备的。

**例 2** @125

设 $M$ 是非空集，$g:M\to\mathbb C$ 遍历 $\mathbb C^M$。令$$d_t(g,h)=|g(t)-h(t)|,\qquad d'(g,h)=\sup_{t\in M}d_t(g,h)\wedge1.$$则 $d'$ 是 $\mathbb C^M$ 上的度量，一致收敛等价于关于 $d'$ 收敛；$\mathbb C^M$ 关于 $d'$ 完备。逐点收敛也可由度量刻画当且仅当 $M$ 可数：若 $M$ 可数，取 $a_t>0$ 使 $\sum_{t\in M}a_t$ 收敛，并令$$d(f,g)=\sum_{t\in M}d_t(f,g)\wedge a_t,$$则关于 $d$ 收敛等价于逐点收敛。

**定理 1** @126

设 $X$ 上有可数个（伪）度量 $d_i$，$i\in I$，且 $a_i>0$ 并满足 $\sum_{i\in I}a_i<\infty$。定义$$d(x,y)=\sum_{i\in I}d_i(x,y)\wedge a_i.$$则 $d(x_n,x)\to0$ 当且仅当对每个 $i\in I$ 有 $d_i(x_n,x)\to0$；$d(x_n,x_l)\to0$ 当且仅当对每个 $i\in I$ 有 $d_i(x_n,x_l)\to0$。

**例 3** @126

有界函数全体 $l^\infty M$ 上的度量$$d(g,h)=\sup_{t\in M}|g(t)-h(t)|$$刻画一致收敛，且 $l^\infty M$ 是完备的。

**定义 (范数与赋范空间)** @126

设 $X$ 是数域 $\mathbb K$ 上线性空间。若 $\|\cdot\|:X\to\mathbb R$ 满足齐次性、次可加性与分离性，则称其为范数，$(X,\|\cdot\|)$ 称赋范空间；完备赋范空间称 Banach 空间。

范数满足 $\|x\|\geq0$、$|\|x\|-\|y\||\leq\|x-y\|$。范数诱导度量 $d(x,y)=\|x-y\|$；赋范空间中的序列依该度量收敛称为依范数收敛。若 $x_n\to x$，则 $\|x_n\|\to\|x\|$；若 $(x_n)$ 是基本序列，则 $(\|x_n\|)$ 收敛。完备赋范空间即 Banach 空间。

**例 4** @127

对集合 $M$，$l^\infty(M)$ 按上确界范数 $\|f\|_\infty=\sup_{t\in M}|f(t)|$ 成为 Banach 空间，范数诱导的一致收敛度量使其完备。由此，$[a,b]$ 上连续函数全体 $C[a,b]$ 按上确界范数为 Banach 空间。数列空间 $l^\infty$、收敛数列全体 $c$ 与零列全体 $c_0$ 按上确界范数也都是 Banach 空间。

**例 5** @127

在测度空间 $(M,\mu)$ 上，将几乎处处相等的可测函数视为同一函数。全体本性有界函数按本性最大模$$\|f\|_\infty=\min\{c:0\leq c\leq+\infty,\ |f|\leq c\ \text{几乎处处}\}$$成为 Banach 空间，收敛是几乎一致收敛。对 $1\leq p<+\infty$，$p$ 次可积函数全体按范数$$\|f\|_p=\left(\int_M|f(x)|^p\,\mu(dx)\right)^{1/p}$$成为 Banach 空间，收敛是依 $p$ 方平均收敛。$L^\infty(M,\mu)$ 与 $L^p(M,\mu)$ 的元素均为函数的等价类。

**例 6** @128

设 $J$ 是非空集，$1\leq p<+\infty$。令$$l^p(J)=\left\{x:J\to\mathbb C:\|x\|_p=\left(\sum_{i\in J}|x_i|^p\right)^{1/p}<+\infty\right\}.$$这是 Banach 空间。$l^p(\mathbb Z_+)$ 记为 $l^p$；$l^p$ 与 $c_0$ 中的每个元素可分别按其范数展开为坐标单位向量级数。只有有限项非零的数列构成 $l^p,c_0,c$ 的线性子空间。

**定义 (Banach 空间中的级数)** @128

赋范空间 $X$ 中级数 $\sum_{n=1}^\infty x_n$ 的 Cauchy 和为 $x$，是指 $\lim_{n\to\infty}(x_1+\cdots+x_n)=x$。Banach 空间中，级数为 Cauchy 级数当且仅当对每个 $\varepsilon>0$，存在 $m$ 使 $m\leq n\leq l$ 时 $\|\sum_{n<i\leq l}x_i\|<\varepsilon$。可和级数指其有限子集部分和趋于级数和；Banach 空间中 $\sum_{i\in J}\|x_i\|<\infty$ 蕴含 $\sum_{i\in J}x_i$ 可和。

**定理 2** @129

度量空间 $(X,d)$ 完备，当且仅当其中满足 $\sum_{n=1}^\infty d(x_n,x_{n+1})<\infty$ 的序列 $(x_n)$ 收敛。赋范空间 $Y$ 完备，当且仅当其中满足 $\sum_{n=1}^\infty\|y_n\|<\infty$ 的级数 $\sum_n y_n$ 可和。

**定义 (直径、球与有界集)** @129

度量空间 $(X,d)$ 的子集 $S$ 的直径为$$\operatorname{diam}S=\sup\{d(x,y):x,y\in S\},\qquad \operatorname{diam}\varnothing=0.$$对 $x\in X$、$r>0$，开球、闭球和球面分别为$$O(x,r)=\{y\in X:d(y,x)<r\},\quad B(x,r)=\{y\in X:d(y,x)\leq r\},\quad S(x,r)=\{y\in X:d(y,x)=r\}.$$子集 $S$ 有界，当且仅当其直径有限，也当且仅当存在开球包含 $S$。在赋范空间中，这等价于 $\sup\{\|x\|:x\in S\}<+\infty$。

#### 习题（p129–131）

**习题 1** @129

对于度量空间 $X$ 的子集 $A$ 与 $B$，命$$\rho(A,B)=\sup_{x\in A,y\in B}d(x,y),$$约定 $\sup\varnothing=0$。说明 $\rho$ 满足三角不等式。

**习题 2** @129

设 $d_Y$ 是 $Y$ 上的伪度量，任意映射 $A:X\to Y$ 都能诱导 $X$ 上一个伪度量 $d_X$ 使 $d_X(x_1,x_2)=d_Y(Ax_1,Ax_2)$。何时 $d_X$ 是度量？

**习题 3** @129

对于 $X$ 上（伪）度量 $d$，证明 $d/(1+d)$ 是 $X$ 上有界（伪）度量且不改变收敛性（提示：区间 $[0,+\infty)$ 上函数 $t\mapsto t/(1+t)$ 严格递增）。

**习题 4** @130

全有限测度空间 $(M,\mu)$ 上复值可测函数全体记为 $L(M,\mu)$，其中几乎处处相等的函数视为一个函数。在这种同一化后，规定$$d(f,g)=\int_M\frac{|f(t)-g(t)|}{1+|f(t)-g(t)|}\,\mu(dt).$$试证明 $d$ 是 $L(M,\mu)$ 上的度量并且它刻画了依测度收敛。

**习题 5** @130

命 $\mu(E)=\sum_{k=1}^{\infty}2^{-k}\chi_E(k)$，这得全有限测度空间 $(\mathbb Z_+,2^{\mathbb Z_+},\mu)$。

(1) 对于 $\mathbb Z_+$ 上函数 $f$ 和 $g$，按习题 4 定义的距离为$$d(f,g)=\sum_{i=1}^{\infty}\frac{|f(i)-g(i)|}{2^i(1+|f(i)-g(i)|)}.$$

(2) $\mathbb Z_+$ 上函数列 $(f_n)$ 依测度收敛于函数 $f$ 当且仅当 $(f_n)$ 点态收敛于 $f$，当且仅当 $(f_n)$ 依上述距离收敛于 $f$。

**习题 6** @130

定义测度 $\mu$ 使测度空间 $(X,2^X,\mu)$ 上的依测度收敛就是一致收敛。

**习题 7** @130

证明：在范数 $\|f\|=\sum_{i=0}^k\max_{a\leq x\leq b}|f^{(i)}(x)|$ 下，区间 $[a,b]$ 上 $k$ 阶连续可导函数全体 $C^k[a,b]$ 是 Banach 空间（提示：参见例 4）。

**习题 8** @130

使 $\inf\{d(x,y):x,y\in X,\ x\ne y\}>0$ 的度量空间 $X$ 称为一致离散的。证明一致离散度量空间是完备的。

**习题 9** @130

设 $X_i:i\in J$ 是一簇赋范空间而 $1\leq p<+\infty$。对于 $x\in\prod_{i\in J}X_i$，命$$\|x\|_p=\left(\sum_{i\in J}\|P_ix\|^p\right)^{1/p},$$其中 $P_ix$ 表示 $x$ 的第 $i$ 个分量。作 $X_i:i\in J$ 的 $\ell^p$-积$$X=\bigoplus_{i\in J}^pX_i:=\{x\in\prod_{i\in J}X_i:\|x\|_p<+\infty\}.$$证明 $(X,\|\cdot\|_p)$ 是赋范空间且它完备当且仅当每个 $X_i$ 完备。

**习题 10** @130

设 $X_i:i\in J$ 是一簇赋范空间。对于 $x\in\prod_{i\in J}X_i$，命$$\|x\|_\infty=\sup\{\|P_ix\|:i\in J\},$$其中 $P_ix$ 表示 $x$ 的第 $i$ 个分量。作 $X_i:i\in J$ 的 $\ell^\infty$-积$$X=\bigoplus_{i\in J}^\infty X_i:=\{x\in\prod_{i\in J}X_i:\|x\|_\infty<+\infty\}.$$证明赋范空间 $(X,\|\cdot\|_\infty)$ 完备当且仅当每个 $X_i$ 完备。

**习题 11** @131

设 $M$ 是非空集合而 $X$ 是（完备）赋范空间。证明：

(1) 向量值函数 $f:M\to X$ 全体 $X^M$ 按 $d$ 成为（完备）度量空间，其中$$d(g,h)=\sup\{\|f(t)\|\wedge1:t\in M\}.$$而 $X^M$ 中的序列 $(f_n)$ 收敛于 $f$ 当且仅当 $(f_n)$ 一致收敛于 $f$：$$\forall\varepsilon>0,\ \exists m,\ \forall n\geq m,\ \forall t\in M:\ \|f_n(t)-f(t)\|<\varepsilon.$$

(2) 有界函数 $f:M\to X$ 全体 $\ell^\infty(M,X)$ 按范数 $\|f\|_\infty=\sup_{t\in M}\|f(t)\|$ 成为（完备）赋范空间，其中收敛也是一致收敛。

**习题 12** @131

设 $(M,\mathcal S)$ 是可测空间而 $X$ 是 Banach 空间。设集函数 $\mu:\mathcal S\to X$ 为向量值测度，即它满足可列可加性：当 $E$ 有可测划分 $\{E_k\}$ 时，$\mu(E)=\mu(E_1)+\mu(E_2)+\cdots$。证明：

(1) 可测集列 $(E_n)$ 递增或递减至 $E$ 时，$\lim_{n\to\infty}\mu(E_n)=\mu(E)$。

(2) 以 $\mathrm{vc}(M,X)$ 记上述 $\mu$ 的全体，它按 $\|\cdot\|$ 成为赋范空间，其中$$\|\mu\|=\sup\{\|\mu(E)\|:E\in\mathcal S\}.$$

(3) 对于可测集 $E$，当 $\mathcal D$ 取遍 $E$ 的可测划分时，命$$|\mu|(E)=\sup\left\{\sum_{F\in\mathcal D}\|\mu(F)\|:\mathcal D\right\},$$则 $|\mu|$ 是个测度（可能取 $+\infty$ 值），称为 $\mu$ 的全变差测度。

(4) 使 $|\mu|$ 有限的向量值测度 $\mu$ 全体 $\mathrm{ca}(M,X)$ 按全变差 $\|\cdot\|_v$ 是 Banach 空间，其中 $\|\mu\|_v=\sup\{|\mu|(E):E\in\mathcal S\}$。

**习题 13** @131

设 $X$ 是 Banach 空间而 $a,b\in X$。归纳地命 $x_0=a,x_1=b$ 及$$x_{n+1}=\frac{x_{n-1}+x_n}{2},$$求极限 $\lim_{n\to\infty}x_n$。

**习题 14** @131

设 $0<p<1$。测度空间 $(M,\mu)$ 上使 $\|f\|_p$ 有限的可测函数 $f$ 全体记为 $L^p(M,\mu)$，其中几乎处处相等者视为一样的。证明：

(1) $L^p(M,\mu)$ 是线性空间，它按 $d_p$ 成为完备度量空间，其中$$d_p(f,g)=\int_M|f-g|^p\,d\mu.$$

(2) $L^p(M,\mu)$ 的单位球 $B=\{f\in L^p:d_p(f,0)\leq1\}$ 不必是凸集。

### 5.2 度量拓扑（p132–140）

#### §5.2 度量拓扑

本节介绍度量空间中的开集、闭集、内部、闭包、子空间点集、范数拓扑以及稠密集与可分性。

**定义 (开集与闭集)** @132

设 $U$ 是度量空间 $(X,d)$ 的子集。若存在 $r>0$ 使 $O(x,r)\subseteq U$，则称 $x$ 是 $U$ 的内点，$U$ 是 $x$ 的邻域；$U\setminus\{x\}$ 是 $x$ 的去心邻域。若 $U$ 不含非内点，则称 $U$ 为开集。若 $X\setminus E$ 是开集，则称 $E$ 为闭集。度量空间中全体开集称为度量拓扑。

**命题 (开集与闭集的运算)** @132

(1) 空集与全空间既开又闭。

(2) 任意个开集之并是开集；任意个闭集之交是闭集。

(3) 有限个开集之交是开集；有限个闭集之并是闭集。

(4) 开集减闭集是开集；闭集减开集是闭集。

**命题 (开球与闭球)** @132

开球 $O(x,r)$ 是开集，闭球 $B(x,r)$ 是闭集，二者都是 $x$ 的邻域。球面和有限子集是闭集。

**例 1 (整数集上的离散度量)** @132

整数集 $\mathbb Z$ 继承 $\mathbb R$ 的度量后是离散空间：每个子集都是开集（也都是闭集）。

**例 2 (截断度量)** @132

令 $\widetilde d=d\wedge1$。当 $0<r\leq1$ 时，$\widetilde O(x,r)=O(x,r)$，故 $(X,\widetilde d)$ 与 $(X,d)$ 有相同的开集。

**例 (闭球与开球的关系)** @133

度量空间中开球的闭包不一定是相应的闭球，闭球的内部也不一定是相应的开球。例如在整数集的离散度量下，$O(n,1)=\{n\}$，而 $B(n,1)=\{n-1,n,n+1\}$。

**命题 (乘积空间度量的比较)** @133

对度量空间 $(X,d)$ 与 $(Y,d)$，在 $X\times Y$ 上定义度量$$ d(z_1,z_2)=\max\{d(x_1,x_2),d(y_1,y_2)\},\qquad d_p(z_1,z_2)=\bigl(d(x_1,x_2)^p+d(y_1,y_2)^p\bigr)^{1/p}. $$(1) 当 $1\leq p<+\infty$ 时，$O(z,2^{-1/p}r)\subseteq O_p(z,r)\subseteq O(z,r)$。

(2) $(Z,d)$ 与 $(Z,d_p)$ 诱导相同度量拓扑。

**命题 (乘积空间的开集与完备性)** @133

开集均可写成 $\bigcup_{i\in I}(U_i\times V_i)$，其中 $U_i,V_i$ 分别为 $X,Y$ 中的开集；开集在 $Y$、$X$ 中的截口分别是开集。若 $E,F$ 分别是 $X,Y$ 的闭集，则 $E\times F$ 是 $X\times Y$ 的闭集。乘积度量空间 $X\times Y$ 完备，当且仅当 $X,Y$ 都完备。

**定义 (内部与闭包)** @133

设 $S$ 是度量空间 $(X,d)$ 的子集。内部$$ S^\circ=\{x:\exists r>0,\ O(x,r)\subseteq S\} $$是包含于 $S$ 的最大开集。

**定义 (闭包)** @133

闭包$$ \overline S=\{x:\forall r>0,\ O(x,r)\cap S\ne\varnothing\} $$是包含 $S$ 的最小闭集。内部点称为 $S$ 的内点，闭包中的点称为 $S$ 的接触点。

**命题 (内部与闭包的基本性质)** @133

(1) $X^\circ=X$；$S^\circ\subseteq S$；$(S^\circ)^\circ=S^\circ$；$(S_1\cap S_2)^\circ=S_1^\circ\cap S_2^\circ$。

(2) $\overline S$ 是包含 $S$ 的最小闭集。$S$ 闭当且仅当 $S=\overline S$，也当且仅当 $S$ 对极限运算封闭。

(3) $\overline{X\setminus S}=X\setminus S^\circ$，且 $(X\setminus S)^\circ=X\setminus\overline S$。

(4) $S$ 的接触点要么是聚点，要么是孤立点，二者必居其一。

**命题 (聚点与边界)** @133

(1) $x$ 是 $S$ 的聚点，当且仅当 $S$ 中有趋近 $x$ 且各项互异的序列。

(2) 边界 $\partial S=\overline S\cap\overline{X\setminus S}=\overline S\setminus S^\circ$；接触点要么是内点，要么是边界点。

**命题 (Kuratowski 闭包公理)** @133

$$ \overline\varnothing=\varnothing,\qquad S\subseteq\overline S,\qquad \overline{\overline S}=\overline S,\qquad \overline{S_1\cup S_2}=\overline{S_1}\cup\overline{S_2}. $$

**例 3 (Cantor 集的闭包)** @134

Cantor 集 $K$ 是将 $[0,1]$ 移去一个开集 $O$ 得到的。若 $S$ 是 $O$ 的所有构成区间的端点全体，则 $\overline S=K$。

**例 4 (实直线上的边界)** @134

实直线上 $\mathbb R$ 与 $\mathbb Q$ 的边界分别是 $\varnothing$ 与 $\mathbb R$。

**命题 (子空间开集的刻画)** @134

设 $A$ 是度量空间 $X$ 的子空间，$V,F$ 分别为 $A$ 的子集。

(1) $V$ 是子空间 $A$ 的开集，当且仅当存在 $X$ 的开集 $U$ 使 $A\cap U=V$。

(2) $F$ 是子空间 $A$ 的闭集，当且仅当存在 $X$ 的闭集 $E$ 使 $A\cap E=F$。

**命题 (子空间中的闭包)** @134

(1) $F$ 相对于 $A$ 的闭包满足 $\overline F^{\,A}=A\cap\overline F$。

(2) 若 $A$ 是 $X$ 的开集，则 $V$ 是 $A$ 的开集当且仅当 $V$ 是 $X$ 的开集。

**命题 (闭子空间的闭集)** @134

若 $A$ 是 $X$ 的闭集，则 $F$ 是 $A$ 的闭集当且仅当 $F$ 是 $X$ 的闭集。

**定理 1 (Cantor 闭集套定理)** @134

度量空间 $(X,d)$ 完备，当且仅当 $X$ 中非空、递减且直径趋向零的闭集套 $(E_n)$ 有唯一公共点。

**命题 (范数拓扑的性质：球、数乘与平移)** @134

设 $0\leq r\leq+\infty$，令 $[X]_r=\{x:\|x\|\leq r\}$，$(X)_r=\{x:\|x\|<r\}$。范数诱导的度量拓扑具有下列性质：

(1) 当 $0<r<+\infty$ 时，$[X]_r^\circ=(X)_r$ 且 $\overline{(X)_r}=[X]_r$。

(2) 数乘保持闭包：$\overline{aS}=a\overline S$。

(3) 非零数乘保持内部：$(aS)^\circ=aS^\circ$（$a\ne0$）。

(4) 平移保持内部：$(x+S)^\circ=x+S^\circ$。

(5) 平移保持闭包：$\overline{x+S}=x+\overline S$。

**命题 (范数拓扑的性质：子空间与凸集)** @134

(1) 若 $U$ 或 $V$ 是开集，则 $U+V$ 是开集。

(2) 有内点的线性子空间只能为全空间。

(3) 线性子空间 $L$ 的闭包是线性子空间；若 $L$ 还有内点，则 $L=X$。

(4) $\overline{\operatorname{span}S}$ 与 $\overline{\operatorname{cov}S}$ 分别是包含 $S$ 的最小闭线性子空间与最小闭凸集。

(5) 凸集 $E$ 的闭包是凸集；其内部非空时，$E^\circ\subseteq\overline{E^\circ}$。

**命题 (范数拓扑的性质：界与有限维子空间)** @135

(1) 设 $A$ 是 $X$ 的加法子群，则闭包 $\overline A$ 也是加法子群。

(2) 子集 $S$ 有界，当且仅当 $\sup\{\|x\|:x\in S\}<+\infty$。

(3) $\overline{S_1}+\overline{S_2}\subseteq\overline{S_1+S_2}$ 且 $S_1^\circ+S_2^\circ\subseteq(S_1+S_2)^\circ$。

(4) 对称集 $S$ 的闭包与内部也是对称的。

(5) $X$ 的有限维线性子空间是完备集，也是闭集。

**定理 2 (范数拓扑的等价条件)** @135

赋范空间 $(X,\|\cdot\|_1)$ 的任意开集都是赋范空间 $(X,\|\cdot\|_2)$ 的开集，当且仅当 $\|\cdot\|_1$ 弱于 $\|\cdot\|_2$：存在 $c>0$ 使对所有 $x\in X$，$\|x\|_1\leq c\|x\|_2$。两范数诱导相同的范数拓扑，当且仅当它们等价：存在 $c_1,c_2>0$ 使$$ c_1\|x\|_2\leq\|x\|_1\leq c_2\|x\|_2\qquad(x\in X). $$

**例 ($C[0,1]$ 上的 $L^p$ 范数不等价)** @135

当 $1<p<q<+\infty$ 时，$C[0,1]$ 上范数 $\|\cdot\|_p$ 弱于 $\|\cdot\|_q$，但 $\|\cdot\|_q$ 不弱于 $\|\cdot\|_p$，故两范数不等价。

**定理 3 (Minkowski)** @135

有限维线性空间上任意两个范数都等价。

无限维线性空间上至少存在 $\aleph_0$ 个两两不等价的范数。例如在线性基 $\{e_i:i\in J\}$ 上，对有限线性组合 $x=\sum_{i\in J}a_ie_i$ 定义 $\|x\|_p=(\sum_{i\in J}|a_i|^p)^{1/p}$；当 $1\leq p<q<+\infty$ 时，$\|\cdot\|_p$ 与 $\|\cdot\|_q$ 不等价。

**定义 (稠密集与可分集)** @136

设 $A,B$ 是空间 $X$ 的子集。若 $B\subseteq\overline A$，称 $A$ 在 $B$ 中稠密或 $A$ 稠于 $B$。若 $X$ 有可数稠密子集，则称 $X$ 可分。若 $A\subseteq\overline{A'}$，称 $A$ 为疏朗集。

**命题 (稠密集与可分集的性质)** @136

(1) 稠密关系有自反性、弱自反性和传递性。

(2) 可分集的子集与闭包仍可分；可数个可分集的并可分。

(3) 有限个可分集的笛卡儿积可分。

**命题 (可分集生成的子空间)** @136

赋范空间中由可分集生成的线性子空间可分；赋范代数中由可分集生成的子代数可分。

(4) 若 $A$ 的闭包无内点，则称 $A$ 为 $X$ 的疏朗集；疏朗集的子集及其闭包也是疏朗集。

**例 5 (连续函数空间可分)** @136

由 Weierstrass 定理，$C[a,b]$ 中任意函数可由一列多项式一致逼近，故 $C[a,b]$ 可分。

**例 6 (序列空间可分)** @136

当 $1\leq p<+\infty$ 时，$l^p$ 可分；$c_0$ 与 $c$ 也可分。

**例 7 ($l^\infty$ 不可分)** @136

$l^\infty$ 不可分。

**例 8 (有界变差函数空间不可分)** @136

当 $-\infty<a<b<+\infty$ 时，$[a,b]$ 上有界变差函数全体 $V[a,b]$ 按范数 $\|f\|_V=|f(a)|+\overset b{\underset a{\operatorname{V}}{}}f$ 成为不可分 Banach 空间。在 $a$ 取值为 $0$ 且在 $(a,b)$ 右连续的有界变差函数全体 $V_0[a,b]$ 是 $V[a,b]$ 的闭子空间，也是不可分 Banach 空间。

**例 9 (Cantor 集疏朗)** @137

Cantor 集 $K$ 是 $\mathbb R$ 中的疏朗集。

#### 习题（p137–140）

**习题 1** @137

在复平面 $\mathbb C$ 上，求出以下集合的内部与闭包：$$S=\{z\in\mathbb C:|z|<1\}\cup\{z\in\mathbb C:1<|z|<2,\ \arg z\in2\pi\mathbb Q\}.$$

**习题 2** @137

求 Cantor 集 $K$ 分别相对于 $[0,1]$ 与 $K$ 的内部。

**习题 3** @137

证明：空间 $X$ 中开集列 $(U_n)$ 的上限集是 $G_\delta$-型集。

**习题 4** @137

取 $\mathbb R$ 的子空间 $A=[0,1)$。区间 $[0,1/2)$ 是 $A$ 的开集，而区间 $[1/2,1)$ 是 $A$ 的闭集。

**习题 5** @137

设 $\mathbb T$ 是复平面中的单位圆周 $\{z\in\mathbb C:|z|=1\}$。当 $a<b$ 时，作 $\mathbb T$ 中的开弧$$ (a\prec b)=\{\exp(\sqrt{-1}t):a<t<b\}.$$

(1) 将 $\mathbb T$ 视为 $\mathbb C$ 的子空间，证明开弧 $(a\prec b)$ 是空间 $\mathbb T$ 的开集。

(2) 空间 $\mathbb T$ 的开集 $U$ 都是至多可列个开弧的无交并。

(3) 命 $f(t)=\exp(\sqrt{-1}t)$，证明 $f:(0,2\pi]\to\mathbb T$ 是 Borel 同构。

**习题 6** @137

试作实直线上可列个相互不交的稠密子集。

**习题 7** @137

直接证明 $\mathbb Q^n$ 在 $\mathbb R^n$ 中稠密。

**习题 8** @137

为什么 $\ell^0$ 不在 $\ell^\infty$ 中稠密？

**习题 9** @137

设 $f:X\to Y$ 是度量空间之间的等距映射：$$d(f(x_1),f(x_2))=d(x_1,x_2),\qquad x_1,x_2\in X.$$如果 $X$ 不可分，证明 $Y$ 不可分。

**习题 10** @138

证明有界连续函数 $f:\mathbb R\to\mathbb C$ 全体 $C_b(\mathbb R)$ 按范数 $\|f\|=\sup_{x\in\mathbb R}|f(x)|$ 所成的 Banach 空间不可分；有界连续函数 $f:(0,1]\to\mathbb C$ 全体 $C_b(0,1]$ 按范数 $\|f\|=\sup_{0<x\leq1}|f(x)|$ 所成的 Banach 空间也不可分。

**习题 11** @138

试证明以下各小题中集 $A$ 在集 $B$ 中稠密：

(1) $A=\{\ln(1+r^2):r\in\mathbb Q\}$，而 $B=[0,+\infty)$。

(2) $A=\{\sin r:r\in\mathbb Q\}$，而 $B=[-1,1]$。

(3) $A=\{r^{2n-1}:r\in\mathbb Q\}$，而 $B=\mathbb R$，其中 $n$ 是固定的正整数。

(4) $A=\{2^{p/q}:p,q\in\mathbb Z_+\}$，而 $B=[1,+\infty)$。

**习题 12** @138

(1) 试证明 $S$ 的接触点 $x$ 要么是 $S$ 的聚点要么是 $S$ 的孤立点。

(2) 说明在实直线上，$0$ 是区间 $(0,1]$ 的聚点。

**习题 13** @138

设 $S$ 是度量空间 $X$ 的子集，其全体聚点组成 $S$ 的导集 $S'$。证明：

(1) $S\cup S'=\overline S$ 且 $S'$ 是闭集（后者在拓扑空间范围中不真）。

(2) $S$ 是闭集当且仅当 $S'\subseteq S$。

(3) $(S_1\cup S_2)'=S_1'\cup S_2'$。

(4) $(A\cap B)'$ 不必为 $A'\cap B'$，而 $(\bigcup_{n=1}^\infty A_n)'$ 不必是 $\bigcup_{n=1}^\infty A_n'$。

**习题 14** @138

设 $S$ 是度量空间 $X$ 的子集，证明：(1) $S'\cap S=\varnothing$ 当且仅当 (2) $S$ 中的点都是 $S$ 的孤立点，当且仅当 (3) $S$ 作为子空间是离散空间。此时称 $S$ 为孤立点集，它的聚点都在 $S$ 的边界上。

**习题 15** @138

证明：实直线的子集 $E=\{2^{-n}:n\in\mathbb Z_+\}$ 与 $\mathbb Z$ 都是孤立点集。

**习题 16** @138

将 $S$ 的导集 $S'$ 称为第一级导集，$S'$ 的导集称为第二级导集，如此下去。证明 $S$ 的各级导集组成一个递减闭集列 $(S^{(n)})_{n=1}^\infty$。

(1) 作一可列孤立点集 $S$ 使其导集为不可数集。

(2) 作一点集 $S$ 使其各级导集互异且所有导集的交集为空集。

(3) 作一点集 $T$ 使其各级导集互异且所有导集的交集不空。

**习题 17*** @138

对于度量空间 $X$ 的点集 $S$，命 $S^{(0)}=S$。对于任何序数 $\beta$，超限归纳地定义 $S$ 的第 $\beta$ 级 Cantor–Bendixson 导集$$S^{(\beta)}=\bigcap\{(S^{(\alpha)})':\alpha<\beta\}.$$证明有序数 $\gamma$ 使 $\gamma\geq\beta$ 时，$S^{(\gamma)}=S^{(\beta)}$ 且它们无孤立点。

**习题 18** @139

(1) 如果 $S\subseteq S'$，称 $S$ 为自密集。证明开区间 $(1,2)$ 是 $\mathbb R$ 的自密集。

(2) 如果 $S'=S$，称 $S$ 为完全集。说明 Cantor 集 $K$ 是 $\mathbb R$ 的完全集。

**习题 19** @139

求 $A$ 的导集，其中

(1) 在实直线上，$A=\{ma+nb\mid m,n\in\mathbb Z\}$ 而 $a/b$ 是无理数；

(2) 在实直线上，$A=\{\cos n\mid n\in\mathbb N\}$；

(3) 在实直线上，$A=\{\sin n\mid n\in\mathbb N\}$；

(4) 在复平面上，$A=\{\exp(\sqrt{-1}n)\mid n\in\mathbb N\}$。

**习题 20** @139

设 $E$ 是 $\mathbb R$ 的闭集，将开集 $\mathbb R\setminus E$ 的构成区间都称为 $E$ 的邻接区间。那些有界邻接区间的左端点组成一个集合 $S$。证明：

(1) $x$ 是 $E$ 的孤立点当且仅当 $x$ 是 $E$ 的两个邻接区间的公共端点。

(2) $E$ 有孤立点当且仅当 $E$ 的某两个邻接区间有公共端点。

(3) $E$ 是完全集当且仅当 $E$ 的任何两个邻接区间无公共端点。

(4) $E$ 是疏朗集时，$E$ 为完全集当且仅当 $S$ 与有理数集相似。

**习题 21** @139

可分度量空间 $X$ 的势和 $X$ 中开集全体 $\mathcal O$ 的势都不过 $\mathfrak c$。

**习题 22** @139

设有度量空间 $(X,d)$ 和 $(Y,d)$ 及其非空子集 $S$ 和 $T$。证明：

(1) $\overline S\times\overline T=\overline{S\times T}$ 及 $(S\times T)^\circ=S^\circ\times T^\circ$。

(2) $(S\times T)'=(S'\times\overline T)\cup(\overline S\times T')$。

(3) $X^n$ 的对角线 $D=\{(x_i)\in X^n\mid x_1=\cdots=x_n\}$ 是 $X^n$ 的闭集。

(4) $S$ 稠于 $X$ 当且仅当 $S$ 与 $X$ 的任何非空开集相交。

**习题 23** @139

对于度量空间 $X$ 中的点 $x$ 与点集 $S$，有以下几种情形：

(1) $\exists r>0:O(x,r)\cap S=\varnothing\iff O(x,r)\subseteq X\setminus S$。

(2) $\forall r>0:O(x,r)\cap S\ne\varnothing$。

(2.1) $\exists r>0:O(x,r)\setminus S=\varnothing\iff O(x,r)\subseteq S$。

(2.2) $\forall r>0:O(x,r)\setminus S\ne\varnothing\iff O(x,r)\cap(X\setminus S)\ne\varnothing$。

(2.3) $\exists r>0:O^*(x,r)\cap S=\varnothing\iff O(x,r)\cap S=\{x\}$。

(2.4) $\forall r>0:O^*(x,r)\cap S\ne\varnothing\iff O(x,r)\cap S\setminus\{x\}\ne\varnothing$。

此处 $O^*(x,r)=O(x,r)\setminus\{x\}$。在以上诸种情形下，$x$ 是 $S$ 的什么点？

**习题 24 (Lindelöf)** @139

度量空间 $X$ 的子集 $A$ 是可分集当且仅当它具有 Lindelöf 性质——覆盖 $A$ 的开集族存在至多可列子覆盖。

**习题 25** @140

在 $[0,+\infty)$ 上有界连续函数全体 $C_b[0,+\infty)$ 上规定范数$$\|f\|_s=\left(\int_0^\infty\exp(-sx^2)|f(x)|^2dx\right)^{1/2},$$其中 $s>0$。若 $s$ 与 $t$ 是互异正数，证明 $\|\cdot\|_s$ 与 $\|\cdot\|_t$ 不等价。

**习题 26** @140

只取有限个值的有界复数列全体 $Y$ 稠密于 $\ell^\infty$（此题的背景是：可测空间上简单函数能一致逼近有界可测函数）。

**习题 27** @140

Banach 空间 $X$ 中可和级数 $\sum_{n=1}^\infty u_n$ 之和记为 $s$，它的所有缺项级数之和构成的集记为 $E$。证明：

(1) $E$ 是紧集且 $x\in E$ 时，$s-x\in E$。

(2) 有无限项 $u_n$ 非零时，$E$ 是完全集。

(3) 只有有限项 $u_n$ 非零时，$E$ 是孤立点集。

**习题 28** @140

设 $E$ 是度量空间 $X$ 的子集而 $x\in X$。如果任何 $r>0$ 使 $O(x,r)\cap E$ 不可数，称 $x$ 是 $E$ 的凝聚点。证明：

(1) 由 $E$ 的凝聚点组成的集 $E^\#$ 是闭集。

(2) $(E_1\cup E_2)^\#=E_1^\#\cup E_2^\#$。

**习题 29** @140

设 $E$ 是 Euclid 空间的子集。

(1) 设 $E$ 有界，证明 $\overline E$ 有聚点当且仅当 $E$ 是无限集。

(2) 设 $E$ 为孤立点集，证明 $E$ 是可数集。

(3) 设 $E$ 不可数，证明 $E$ 有凝聚点。

(4) 设 $E$ 不可数，证明凝聚点集 $E^\#$ 是完全集。

(5) 设 $E$ 是完全集，证明 $E$ 的点 $x$ 都是 $E$ 的凝聚点。

**习题 30 (Cantor–Bendixson 定理)** @140

Euclid 空间的不可数闭集 $E$ 是一个完全集与一个可数集之并。

**习题 31** @140

可分空间 $X$ 的一些相互不交的非空开集所成的集类 $\mathcal U$ 是可数的。由 $X$ 的一些相互不交的非空闭集所成的集类 $\mathcal E$ 是否可数？

**习题 32** @140

当 $\delta>0$ 时，命 $E_\delta=(-\delta,\delta)$。设不连续函数 $f:\mathbb R\to\mathbb R$ 使$$f(x+y)=f(x)+f(y),\qquad x,y\in\mathbb R.$$证明像集 $f(E_\delta)$ 无界且稠于 $\mathbb R$。证明图像 $\operatorname{gr}f$ 稠于 $\mathbb R^2$。

### 5.3 连续映射（p141–150）

#### §5.3 连续映射

设 $f:X\to Y$ 是度量空间之间的映射。称 $f$ 在 $x_0$ 连续，是指对任意 $\varepsilon>0$，存在 $\delta>0$，使得$$ d(x,x_0)<\delta\quad\Longrightarrow\quad d(f(x),f(x_0))<\varepsilon. $$这等价于：$X$ 中任意收敛于 $x_0$ 的序列 $(x_n)$，其像序列 $(f(x_n))$ 收敛于 $f(x_0)$；也等价于 $f(x_0)$ 的任意邻域 $V$ 的原像 $f^{-1}(V)$ 是 $x_0$ 的邻域。若 $x_0$ 是 $X$ 的孤立点，则 $f$ 在 $x_0$ 连续。

**定理 1 (连续映射的等价条件)** @142

对于映射 $f:X\to Y$，以下五个条件等价：

(1) $f$ 是连续映射，即逐点连续。

(2) 对于 $Y$ 的任何开集 $V$，原像 $f^{-1}(V)$ 是 $X$ 的开集。

(3) 对于 $Y$ 的任何闭集 $F$，原像 $f^{-1}(F)$ 是 $X$ 的闭集。

(4) 对于 $Y$ 的任何子集 $S$，$f^{-1}(S^\circ)\subseteq f^{-1}(S)^\circ$。

(5) 对于 $Y$ 的任何子集 $S$，$f^{-1}(\overline S)\subseteq\overline{f^{-1}(S)}$。

**定义 (一致连续)** @142

映射 $f:X\to Y$ 称为一致连续，是指对任意 $\varepsilon>0$，存在 $\delta>0$，使得对任意 $x_1,x_2\in X$，只要 $d(x_1,x_2)<\delta$，就有 $d(f(x_1),f(x_2))<\varepsilon$。等距映射 $f:X\to Y$ 满足 $d(f(x_1),f(x_2))=d(x_1,x_2)$，也称为等距嵌入；它自然一致连续。

**命题 (开映射)** @142

(1) 将开集映成开集的映射称为开映射。

(2) 当 $f:X\to Y$ 可逆时，$f$ 是开映射当且仅当 $f^{-1}$ 连续。

(3) 可逆映射 $f:X\to Y$ 是同胚，当且仅当 $f$ 与 $f^{-1}$ 都连续。

**命题 (同胚与嵌入)** @142

(1) $U$ 是 $X$ 的开集，当且仅当同胚 $f$ 下 $f(U)$ 是 $Y$ 的开集。

(2) 恒等映射是同胚，同胚的逆也是同胚，同胚的复合也是同胚。

(3) 若限制映射 $f:X\to f(X)$ 是同胚，则称 $f$ 是嵌入；此时 $X$ 在拓扑意义下等同于 $Y$ 的子空间 $f(X)$。

**例 1 (乘积空间的投影)** @142

投影 $\pi:X\times Y\to X$，$\pi(x,y)=x$，是连续的开映射。

**例 2 (赋范空间上的基本运算)** @142

设 $X$ 是数域 $\mathbb K$ 上的赋范空间。

(1) 范数映射 $\|\cdot\|:X\to\mathbb R$ 一致连续，因为 $|\|x_2\|-\|x_1\||\leq\|x_2-x_1\|$。

(2) 加法映射 $X\times X\to X$，$(x,y)\mapsto x+y$，一致连续。

(3) 数乘映射 $\mathbb K\times X\to X$，$(a,x)\mapsto ax$，连续。

(4) 反射 $x\mapsto-x$ 是等距同胚。

(5) 平移 $x\mapsto u+x$ 是等距同胚。

**命题 (一致极限保持连续)** @143

若度量空间间连续映射列 $(f_k:X\to Y)$ 一致收敛于 $f:X\to Y$，则 $f$ 连续。

**命题 (复合与限制保持连续)** @143

连续映射 $f:X\to Y$ 与 $g:Y\to Z$ 的复合 $gf:X\to Z$ 连续；连续映射的限制仍连续。

**命题 (闭集上的粘接保持连续)** @143

若 $X$ 是有限个闭集 $X_i$ 之并，且 $f:X\to Y$ 是连续映射族 $f_i:X_i\to Y_i$（$i\in I$）的粘接，则 $f$ 连续。

**命题 (开集上的粘接保持连续)** @143

若 $X$ 是一簇开集 $X_i$ 之并，且 $f:X\to Y$ 是连续映射族 $f_i:X_i\to Y_i$（$i\in I$）的粘接，则 $f$ 连续。

**命题 (有限乘积映射的连续性)** @143

有限乘积映射 $\prod_{i\leq n}f_i:\prod_{i\leq n}X_i\to\prod_{i\leq n}Y_i$ 连续，当且仅当每个分量映射 $f_i:X_i\to Y_i$ 连续。映射 $g:X\to\prod_{i\leq n}Y_i$ 连续，当且仅当它的每个分量 $g_i:X\to Y_i$ 连续。

**命题 (截口保持连续性)** @143

若 $f:W\to Z$ 连续且 $W\subseteq X\times Y$，其中 $W_a\ne\varnothing$，则 $y\mapsto f(a,y)$ 连续；若 $W^b\ne\varnothing$，则 $x\mapsto f(x,b)$ 连续。

**定义 (广义实数空间与收敛)** @143

约定 $\arctan(\pm\infty)=\pm\pi/2$，并令$$ d(x,y)=|\arctan x-\arctan y|. $$这使广义实数系 $\overline{\mathbb R}$ 成为度量空间。在子空间 $(\mathbb R,d)$ 中，实数序列收敛于实数 $x$ 当且仅当 $|x_n-x|\to0$；序列 $(n^2)$ 收敛于 $+\infty$，但它在实数系中发散。

在 $\overline{\mathbb R}$ 中，$(a,+\infty]$ 与 $[-\infty,b)$ 分别是以 $+\infty$ 与 $-\infty$ 为中心的开球。实数系 $\mathbb R=\overline{\mathbb R}\setminus\{-\infty,+\infty\}$ 是开集；$\mathbb R$ 的子集在 $(\mathbb R,d)$ 中开，当且仅当它在 $\overline{\mathbb R}$ 中开。

**定义 (上、下半连续)** @144

设 $f:X\to\overline{\mathbb R}$。在 $x_0$ 处定义$$ \overline{\lim}_{x\to x_0}f(x)=\inf_{r>0}\sup\{f(x):0<d(x,x_0)<r\}. $$若 $x_0$ 是孤立点，约定该上极限为 $f(x_0)$。定义下极限$$ \underline{\lim}_{x\to x_0}f(x)=\sup_{r>0}\inf\{f(x):0<d(x,x_0)<r\}, $$在孤立点处同样约定为 $f(x_0)$。

**命题 (上半连续函数的局部判别)** @144

对广义实值函数 $f:X\to\overline{\mathbb R}$：

(1) $\overline{\lim}_{x\to x_0}f(x)\leq f(x_0)$，当且仅当对每个 $b>f(x_0)$，集合 $\{f<b\}$ 是 $x_0$ 的邻域；此时称 $f$ 在 $x_0$ 上半连续。

(2) 若 $f_i$ 都在 $x_0$ 上半连续，则 $\inf_i f_i$ 在 $x_0$ 上半连续。

(3) 当指标集有限时，$\sup_i f_i$ 也上半连续。

**命题 (上半连续函数的全局判别)** @144

$f$ 逐点上半连续，等价于以下任一条件：对每个 $b\in\mathbb R$，$\{f<b\}$ 是开集；集合 $\{(x,y):f(x)<y\leq+\infty\}$ 是开集；集合 $\{(x,y):f(x)<y<+\infty\}$ 是开集；对每个 $b\in\overline{\mathbb R}$，$\{f<b\}$ 是开集。

**命题 (下半连续函数的局部判别)** @144

(1) $\underline{\lim}_{x\to x_0}f(x)\geq f(x_0)$，当且仅当对每个 $a<f(x_0)$，集合 $\{f>a\}$ 是 $x_0$ 的邻域；此时称 $f$ 在 $x_0$ 下半连续。

(2) 若 $f_i$ 都在 $x_0$ 下半连续，则 $\sup_i f_i$ 在 $x_0$ 下半连续。

(3) 当指标集有限时，$\inf_i f_i$ 也下半连续。

**命题 (下半连续函数的全局判别)** @144

$f$ 逐点下半连续，等价于以下任一条件：对每个 $a\in\mathbb R$，$\{f>a\}$ 是开集；集合 $\{(x,y):f(x)>y\geq-\infty\}$ 是开集；集合 $\{(x,y):f(x)>y>-\infty\}$ 是开集；对每个 $a\in\overline{\mathbb R}$，$\{f>a\}$ 是开集。

**命题 (连续性的半连续判别)** @144

$f$ 连续，当且仅当它同时上半连续与下半连续。

**例 3 ($L^p$ 范数关于 $p$ 下半连续)** @145

在全 $\sigma$ 有限测度空间 $(M,\mu)$ 上，对可测函数 $f$，映射 $p\mapsto\|f\|_p$ 在 $(0,+\infty)$ 上下半连续，在 $p=+\infty$ 处也下半连续。

**定理 2 (稠密集上的比较与唯一性)** @145

子集 $D$ 在空间 $X$ 中稠密，当且仅当 $D$ 与每个非空开集都有交点。此时：

(1) 连续映射 $f:X\to Y$ 下的像 $f(D)$ 在 $f(X)$ 中稠密。

(2) 若下半连续函数 $g$ 和上半连续函数 $h$ 满足 $g|_D\leq h|_D$，则 $g\leq h$。

(3) 从 $X$ 至度量空间 $Y$ 的连续映射 $g,h$ 若在 $D$ 上相等，则 $g=h$。

**定义 (点到点集的距离)** @145

设 $S$ 是度量空间 $(X,d)$ 的子集。对 $x\in X$，定义$$ d(x,S)=\inf\{d(x,z):z\in S\},\qquad d(x,\varnothing)=+\infty. $$

**命题 (点到点集距离的性质)** @145

(1) $d(x,S)\leq d(x,y)+d(y,S)$。

(2) $d(x,S)=d(x,\overline S)$，且 $x\mapsto d(x,S)$ 是一致连续函数。

(3) $d(x,S)=\max\{r\in\overline{\mathbb R}_+:O(x,r)\cap S=\varnothing\}$，即它是以 $x$ 为中心且与 $S$ 不交的最大开球半径。

(4) $d(x,X\setminus S)=\max\{r\in\overline{\mathbb R}_+:O(x,r)\subseteq S\}$，即它是以 $x$ 为中心且含于 $S$ 的最大开球半径。

(5) $\overline S=\{x\in X:d(x,S)=0\}$，且 $S^\circ=\{x:d(x,X\setminus S)>0\}$。

(6) $x$ 是 $S$ 的聚点，当且仅当 $d(x,S\setminus\{x\})=0$；$x$ 是 $S$ 的孤立点，当且仅当 $x\in S$ 且 $d(x,S\setminus\{x\})>0$。

**例 4 (连续分离互不相交闭集)** @145

对度量空间 $M$ 中互不相交的非空闭集 $E_1,\ldots,E_n$ 及赋范空间 $X$ 中互异向量 $x_1,\ldots,x_n$，定义$$ f(t)=\frac{\displaystyle\sum_{i\leq n}x_i\prod_{j\ne i}d(t,E_j)}{\displaystyle\sum_{i\leq n}\prod_{j\ne i}d(t,E_j)}\qquad(t\in M). $$则 $f:M\to X$ 连续，且 $f(E_i)=\{x_i\}$。取 $2r=\min_{i\ne j}d(x_i,x_j)$，令 $U_i=f^{-1}(O(x_i,r))$，则 $U_i$ 两两不交且 $E_i\subseteq U_i$。

**命题 3 (F. Riesz 引理)** @146

设 $L$ 是赋范空间 $X$ 的闭线性子空间，且 $L\ne X$。若 $0<\varepsilon<1$，则有 $X$ 中单位向量 $x_0$ 使 $d(x_0,L)>\varepsilon$。

**定义 (次线性泛函)** @146

设 $X$ 是数域 $\mathbb K$ 上的线性空间，函数 $p:X\to\mathbb R$ 满足：

(1) 正齐次性：$p(ax)=ap(x)$，其中 $a\geq0$、$x\in X$。

(2) 次可加性：$p(x+y)\leq p(x)+p(y)$，其中 $x,y\in X$。

则称 $p$ 为次线性泛函。它满足：

(3) 对实常数 $c$，集合 $\{x\in X:p(x)\leq c\}$ 是凸集。

若 $p$ 还是半范数，即对 $a\in\mathbb K$ 有 $p(ax)=|a|p(x)$，则 $p\geq0$，且 $\ker p$ 是 $X$ 的线性子空间。

**定理 4 (次线性泛函连续性的等价条件)** @146

对于赋范空间 $X$ 上的次线性泛函 $p$，以下条件等价：

(1) $p$ 在 $X$ 的原点上半连续，即 $\overline{\lim}_{x\to0}p(x)\leq p(0)$。

(2) $p$ 将 $X$ 的有界集映为 $\mathbb R$ 中有界集。

(3) 存在正实数 $r$ 与非负实数 $a$，使 $\|x\|<r$ 时 $p(x)\leq a$。

(4) 存在非负实数 $c$，使 $|p(x)-p(y)|\leq c\|x-y\|$；因而 $p$ 连续。

**例 5 ($c$ 与 $c_0$ 是 $l^\infty$ 的闭子空间)** @146

收敛数列全体 $c$ 与无穷小数列全体 $c_0$ 作为 $l^\infty$ 的线性子空间都是 Banach 空间。令$$ p(x)=\lim_{k,l\to\infty}|x_k-x_l|,\qquad q(x)=\lim_{k\to\infty}|x_k|. $$则 $\ker p=c$、$\ker q=c_0$；$p,q$ 连续，故 $c$ 与 $c_0$ 是 $l^\infty$ 的闭子空间。

#### 习题（p146–150）

**习题 1** @146

证明：连续满射 $f:X\to Y$ 将 $X$ 的稠密集 $A$ 映至 $Y$ 的稠密集。

**习题 2** @146

设度量空间 $(X,d)$ 的两个闭集 $E$ 与 $F$ 不交，试证明存在不相交的开集 $U$ 和 $V$，它们分别包含 $E$ 和 $F$。

**习题 3** @147

求实直线上函数 $f:\mathbb R\to\mathbb R$ 的不连续点，其中$$f(x)=\lim_{t\to+\infty}\frac{(1+\sin x)^t-1}{(1+\sin x)^t+1}.$$

**习题 4** @147

给定可列个度量空间 $(X_i,d_i):i\in J$，命 $X=\prod_{i\in J}X_i$。当 $x\in X$ 时，命 $P_ix\in X_i$ 是 $x$ 的第 $i$ 个分量。试在 $X$ 上规定度量 $d$ 使 $(X,d)$ 中 $x\to x_0$ 当且仅当每个 $X_i$ 中 $P_ix\to P_ix_0$，并证明以下结论：

(1) 每个投影 $P_i:X\to X_i$ 是连续的开映射。

(2) 设 $F_i$ 是 $X_i$ 的闭集，则 $F:=\prod_{i\in J}F_i$ 是 $X$ 的闭集。

(3) 设 $U_i$ 是 $X_i$ 的开集且 $\{i|U_i\ne X_i\}$ 有限，则 $\prod_{i\in J}U_i$ 是 $X$ 的开集。

(4) $X$ 是完备度量空间当且仅当每个 $X_i$ 是完备度量空间。

**习题 5** @147

设 $J$ 是可列集，在 $\overline{\mathbb R}^{J}$ 上规定如习题 4 的度量，说明函数 $\sup:\overline{\mathbb R}^{J}\to\overline{\mathbb R}$ 下半连续，函数 $\inf:\overline{\mathbb R}^{J}\to\overline{\mathbb R}$ 上半连续。熟悉拓扑者可证明 $J$ 是任意非空集合时以上结论也对。

**习题 6** @147

命 $d(x,y)=|\arctan x-\arctan y|$，这得度量空间 $(\overline{\mathbb R},d)$。命 $x=0$，说明闭球 $B(x,2)$ 与开球 $O(x,2)$ 都是 $\overline{\mathbb R}$，而球面 $S(x,2)$ 却是空集。

**习题 7** @147

设 $(X,d)$ 是度量空间，证明 $d:X\times X\to\mathbb R$ 是连续函数。

**习题 8** @147

证明定理 2（熟悉拓扑者可将定理 2(3) 中的 $X$ 设为拓扑空间而 $Y$ 设为 Hausdorff 空间）。

**习题 9 (连续延拓原理)** @147

设 $X_0$ 是度量空间 $X$ 的稠密集而 $Y_0$ 是完备度量空间 $Y$ 的子集，证明一致连续映射 $f_0:X_0\to Y_0$ 有唯一（一致）连续延拓 $f:X\to Y$。

**习题 10** @147

以 $\mathcal O(X)$ 和 $\mathcal E(X)$ 是度量空间 $X$ 中的开集全体和闭集全体。证明：

(1) $\mathcal O(X)$ 和 $\mathcal E(X)$ 生成同一个 $\sigma$-环 $\mathcal B(X)$，其成员称为 Borel 集。

(2) 半连续函数 $f:X\to\overline{\mathbb R}$ 是 Borel 函数——使 Borel 集的原像为 Borel 集。

(3) 设 $\mathcal M$ 是 $X$ 上的单调类，则 $\mathcal O(X)\subset\mathcal M$ 当且仅当 $\mathcal E(X)\subset\mathcal M$。

**习题 11** @147

设 $\lambda$ 是 $2^X$ 上的外测度而 $(Y,d)$ 是度量空间。证明以下条件等价：

(1) 映射 $f:X\to Y$ 是 $\lambda$-可测函数：当 $F$ 是 $Y$ 的 Borel 集时，$f^{-1}(F)$ 是 $X$ 的 $\lambda$-可测集（见 §2.4 习题 24）。

(2) 当 $E\subseteq X$ 而 $A$ 和 $B$ 是 $Y$ 中子集使 $d(A,B)>0$ 时，$$\lambda(E\cap f^{-1}(A))+\lambda(E\cap f^{-1}(B))\leq\lambda(E).$$此处 $d(A,B)=\inf\{d(y_1,y_2):y_1\in A,y_2\in B\}$。

**习题 12** @148

设 $X$ 是度量空间而 $\lambda$ 是 $2^X$ 上的外测度，证明恒等映射 $I:X\to X$ 是 $\lambda$-可测函数当且仅当 $X$ 的开集 $V$ 都是 $\lambda$-可测集。

**习题 13 (Carathéodory 准则)** @148

设 $(X,d)$ 是度量空间而 $\lambda$ 是 $2^X$ 上的外测度，则 $X$ 的开集 $V$ 都 $\lambda$-可测当且仅当 $X$ 的子集 $E_i$ 使 $d(E_1,E_2)>0$ 时，$$\lambda(E_1\cup E_2)=\lambda(E_1)+\lambda(E_2).$$

**习题 14** @148

对于度量空间 $(X,d_1)$ 和 $(X,d_2)$，证明以下条件等价：

(1) 度量空间 $(X,d_2)$ 中开集 $U$ 都是度量空间 $(X,d_1)$ 中开集。

(2) 对任何 $x_0\in X$，若 $d_1(x,x_0)\to0$，证明 $d_2(x,x_0)\to0$。

(3) 恒等映射 $I:(X,d_1)\to(X,d_2)$ 连续。

**习题 15** @148

试证明集合 $X$ 上两个度量 $d_1$ 与 $d_2$ 诱导相同的度量拓扑当且仅当它们诱导相同的序列收敛性：$$\lim_{n\to\infty}d_1(x_n,x)=0\iff\lim_{n\to\infty}d_2(x_n,x)=0.$$

**习题 16** @148

对于度量空间 $(X,d_1)$ 和 $(X,d_2)$，证明以下条件等价：

(1) $d_1$ 和 $d_2$ 等价：$(X,d_1)$ 与 $(X,d_2)$ 中有相同的度量拓扑。

(2) $x_0\in X$ 时，$d_1(x,x_0)\to0$ 当且仅当 $d_2(x,x_0)\to0$。

(3) 恒等映射 $I:(X,d_1)\to(X,d_2)$ 是同胚。

**习题 17** @148

证明：度量 $d$ 与度量 $\tilde d=d/(1+d)$ 诱导了相同的度量拓扑。

**习题 18** @148

设 $(X,d)$ 和 $(Y_n,d_n)$ 都是度量空间而 $f_n:X\to Y_n$ 是连续映射，证明 $\rho$ 和 $d$ 是等价度量，其中$$\rho(x_1,x_2)=d(x_1,x_2)+\sum_{n=1}^\infty d_n(f_n(x_1),f_n(x_2))\wedge2^{-n}.$$

**习题 19 (Alexandrov 定理)** @148

完备度量空间 $(X,d)$ 中非空 $G_\delta$-型集 $V$ 上有等价度量 $\rho$ 使 $(V,\rho)$ 为完备度量空间。

**习题 20 (Baire–Tietze)** @148

设度量空间上的函数 $h:X\to\overline{\mathbb R}$ 下半连续，则有点态递增至 $h$ 的连续函数列 $(h_n:X\to\overline{\mathbb R})$ 使 $\inf h(X)\leq h_1\leq h$ 且当 $h_1(x_0)=\inf h(X)$ 时，$h(x_0)=\inf h(X)$。

**习题 21 (Baire–Tietze)** @148

设度量空间上的函数 $g:X\to\overline{\mathbb R}$ 上半连续，则有点态递减至 $g$ 的连续函数列 $(g_n:X\to\overline{\mathbb R})$ 使 $\sup g(X)\geq g_1\geq g$ 且当 $g_1(x_0)=\sup g(X)$ 时，$g(x_0)=\sup g(X)$。

**习题 22 (Hahn)** @149

设度量空间上的函数 $h:X\to\overline{\mathbb R}$ 下半连续而 $g:X\to\overline{\mathbb R}$ 上半连续。如果 $g\leq h$，则有连续函数 $f:X\to\overline{\mathbb R}$ 使 $g\leq f\leq h$。

**习题 23** @149

用半连续函数的方法证明 Tietze 扩张定理：设 $E$ 是度量空间 $X$ 的闭集。任何连续函数 $f:E\to\mathbb R$ 都有连续延拓 $g:X\to\mathbb R$ 使 $\inf g(X)=\inf f(E)$ 且 $\sup g(X)=\sup f(E)$。

**习题 24** @149

证明：关于双射 $f:X\to Y$ 的以下条件等价：

(1) $f$ 是同胚或拓扑映射。

(2) 子集 $U$ 是 $X$ 的开集当且仅当 $f(U)$ 是 $Y$ 的开集。

(3) 子集 $E$ 是 $X$ 的闭集当且仅当 $f(E)$ 是 $Y$ 的闭集。

(4) 对于 $X$ 的子集 $S$，成立 $f(S^\circ)=f(S)^\circ$。

(5) 对于 $X$ 的子集 $S$，成立 $\overline{f(S)}=f(\overline S)$。

**习题 25** @149

设 $X$ 与 $Y$ 是广义实数系的区间。试证明 $X$ 与 $Y$ 同胚当且仅当以下三种情形之一出现：

(1) $X$ 与 $Y$ 都是开区间。

(2) $X$ 与 $Y$ 都是闭区间。

(3) $X$ 与 $Y$ 都是半开半闭的区间。

**习题 26** @149

关于度量空间 $X$ 的 Borel 集代数 $\mathcal B(X)$，试证以下结论：

(1) $\mathcal B(X)$ 是包含所有开集且对可数并与可数交封闭的最小集类 $\mathcal B$。

(2) $\mathcal B(X)$ 是包含所有闭集且对可数并与可数交封闭的最小集类 $\mathcal B$。

(3) $\mathcal B(X)$ 是包含所有开集且对可数交与可数无交并封闭的最小集类 $\mathcal B$。

(4) $\mathcal B(A)=\mathcal B(X)\cap A$，其中 $A$ 为 $X$ 的子空间。

**习题 27** @149

设 $E$ 是度量空间 $X$ 的非空闭集，证明有连续函数 $f:X\to[0,1]$ 使 $E=f^{-1}\{1\}$。

**习题 28** @149

将 Cantor 集 $K$ 视为完备空间。任取 $x\in K$，证明 $K$ 中有可列个相互不交的既开又闭的集 $V_n:n\geq1$ 使其并为 $K\setminus\{x\}$。

**习题 29 (Sierpiński)** @149

设 $X$ 是度量空间，则 $\mathcal B(X)$ 是包含所有闭集且对可数交与可数无交并封闭的最小集类 $\mathcal B$。

**习题 30** @150

对于 $f:X\to\overline{\mathbb R}$ 及 $x\in X$，命$$h_0(x)=f(x)\vee\overline{\lim_{y\to x}}f(y),\qquad g_0(x)=f(x)\wedge\underline{\lim_{y\to x}}f(y).$$证明：

(1) $h_0=\min\{h\mid h\text{ 上半连续且 }h\geq f\}$。据此称 $h_0$ 是 $f$ 的上半包。

(2) $g_0=\max\{g\mid g\text{ 下半连续且 }g\leq f\}$。据此称 $g_0$ 是 $f$ 的下半包。

(3) $f$ 上半连续当且仅当 $f=h_0$，而 $f$ 下半连续当且仅当 $f=g_0$。

**习题 31** @150

证明：当 $x\in\ell^\infty$ 时，$d(x,c_0)=\overline{\lim}_{n\to\infty}|x_n|$。

**习题 32** @150

命 $L=\{f\in C[0,1]\mid f(0)=0\}$，当 $f\in C[0,1]$ 时求 $d(f,L)$。

**习题 33** @150

对于映射 $f:X\to Y$ 与 $E\subseteq X$，命$$\omega E=\sup_{x,z\in E}d(f(x),f(z)).$$作振幅 $\omega(x)=\inf_{r>0}\omega O(x,r)$，其中 $O(x,r)=\{z\in X\mid d(z,x)<r\}$。证明：

(1) $\limsup_{z\to x}d(f(z),f(x))\leq\omega(x)\leq2\limsup_{z\to x}d(f(z),f(x))$。

(2) $f$ 在 $x$ 连续当且仅当 $\omega(x)=0$。因此 $f$ 的连续点全体是 $\{\omega=0\}$。

(3) $\omega:X\to\overline{\mathbb R}$ 是上半连续函数，因此 $\omega$ 是 Borel 函数。

(4) $f$ 的连续点全体是 $G_\delta$ 型集，不连续点全体是 $F_\sigma$ 型集。

**习题 34** @150

将 Hilbert 方体 $\mathbf H=\prod_{n=1}^\infty[0,1/n]$ 作为 $\ell^2$ 的子空间，它是完备度量空间。以 $P_n:\mathbf H\to[0,1/n]$ 记向第 $n$ 个分量的投影。证明：

(1) $\mathbf H$ 中 $y\to y_0$ 当且仅当 $n$ 是正整数时 $P_ny\to P_ny_0$。

(2) $(X,d)$ 是可分度量空间时，试构造个嵌入 $f:X\to\mathbf H$。

**习题 35 (Sierpiński)** @150

实直线中开区间不能写成可列个闭集的无交并。

**习题 36** @150

设 $f:[a,b]\times[c,d]\to\mathbb R$ 是连续函数。固定 $x\in[a,b]$，函数 $f(x,\cdot):[c,d]\to\mathbb R$ 的全变差记为 $g(x)$。试证明 $g:[a,b]\to\mathbb R$ 是下半连续函数。

**习题 37** @150

条件同习题 23。设 $a$ 和 $b$ 是正实数使 $a\leq f\leq b$。命$$g(x)=\inf\{d(x,z)f(z):z\in E\},\qquad h(x)=g(x)/d(x,E),\quad x\in X\setminus E.$$证明：

(1) $g:X\to\mathbb R$ 是一致连续函数，而 $h:E^c\to\mathbb R$ 是连续函数。

(2) 当 $x_0\in\partial E$ 时，$\lim_{x\to x_0}g(x)=f(x_0)$。

(3) 如下定义的函数 $\tilde f:X\to\mathbb R$ 是 $f$ 的连续延拓：$$\tilde f(x)=\begin{cases}g(x),&x\in E^c,\\ f(x),&x\in E.\end{cases}$$

### 5.4 完备与紧（p151–159）

#### §5.4 完备与紧

**定义 (第一纲集与第二纲集)** @151

度量空间 $X$ 中可数个疏朗集之并称为第一纲集，其余子集称为第二纲集。若 $X$ 中可数个稠密开集的交仍稠密，则称 $X$ 为 Baire 空间；这等价于 $X$ 中可数个 $G_\delta$ 稠密集的交仍稠密。

**命题 (第二纲空间中的范数估计)** @151

设 $X$ 是第二纲赋范空间，$E\subseteq X$ 是对称凸集且 $X=\bigcup_{n\geq1}nE$。则存在 $r>0$ 使开球 $\{x:\|x\|<r\}\subseteq\overline E$。

**定理 1 (Baire 网定理)** @151

完备度量空间是 Baire 空间，因而是第二纲空间。

**例 1 (无理数集是 $G_\delta$ 集)** @151

实直线上的无理数集是 $G_\delta$ 集；有理数集不是 $G_\delta$ 集。

**例 2 (点态收敛不可度量化)** @151

函数族 $A=\{x\mapsto(\cos(n!\pi x))^{2k}:n,k\geq1\}$ 由连续函数组成，其点态闭包含 Dirichlet 函数。因此，实直线上函数列的点态收敛不能由度量刻画。

**定理 2** @152

度量空间 $X$ 的第二纲稠密集 $A$ 是第二纲子空间。

**定义 (列紧集与预紧集)** @152

度量空间 $X$ 的子集 $S$ 称为列紧集，如果 $S$ 中每个序列都有子列在 $X$ 中收敛。若对每个 $\varepsilon>0$，$S$ 都有有限 $\varepsilon$-网，则称 $S$ 完全有界或预紧；这等价于 $S$ 中每个序列都有 Cauchy 子列。

**命题 (预紧集与列紧集的性质)** @152

度量空间的预紧集有界且可分，其子集与闭包仍预紧；列紧集的子集与闭包仍列紧。有限个（预）列紧集的并仍为（预）列紧集，完全有界集在一致连续映射下的像完全有界。

**定理 3 (Hausdorff)** @152

度量空间 $X$ 的子集 $S$ 若列紧，则预紧；若 $X$ 完备，则反命题也成立。

**例 3 (可列积的逐点列紧性)** @152

可列集 $M$ 上扩充实值函数全体 $\overline{\mathbb R}^{\,M}$ 在逐点收敛下是列紧的；即 $M$ 上任意扩充实值函数列都有逐点收敛子列。

**定义 (有限交性质)** @152

集族 $\{F_i:i\in I\}$ 具有有限交性质，是指其中任意有限个成员都有公共点。

**定理 4 (紧性的等价条件)** @152

度量空间 $X$ 的子集 $S$ 以下等价：

(1) $S$ 的任意开覆盖有有限子覆盖。

(2) $S$ 内具有限交性质的闭集族都有公共点。

(3) $S$ 内递减闭集列 $E_1\supseteq E_2\supseteq\cdots$ 有公共点。

(4) $S$ 列紧且闭。

(5) $S$ 完备且预紧。

称满足条件的 $S$ 为紧集。

**定理 5 (极值原理)** @153

紧度量空间 $(X,d)$ 上任意上半连续（下半连续）函数 $f:X\to\mathbb R$ 都能取到最大值（最小值）。

**例 4 (最佳逼近)** @153

度量空间 $X$ 中，非空紧集 $S$ 对任意 $x\in X$ 都有最佳逼近点 $x_0\in S$，即 $d(x,x_0)=d(x,S)$。

**引理 6 (Lebesgue 数引理)** @153

紧度量空间 $(X,d)$ 的任意开覆盖 $\{U_i:i\in I\}$ 都有 Lebesgue 数 $\varepsilon>0$：对每个 $x\in X$，存在 $i\in I$ 使 $O(x,\varepsilon)\subseteq U_i$。

**定理 7 (Dini)** @153

紧空间上连续实函数的单调序列若逐点收敛于连续函数，则一致收敛。

**命题 8 (紧性与预紧性的性质)** @153

(1) 有限并保（预）列紧。

(2) 紧集的连续像紧。

(3) 连续映射在紧集上一致连续。

(4) 紧集的闭子集紧；完备空间的闭子集完备。

(5) 有限积保（预）紧。

(6) 若 $X$ 赋范且 $E,F,S$（预）紧，则 $E\pm F,SE$（预）紧。

(7) 完备空间内预紧集的闭包紧。

**定理 9 (度量空间的完备化)** @153

任意度量空间 $(X,d)$ 都有完备化，即存在以 $X$ 为稠密子集的完备度量空间 $(\widetilde X,\widetilde d)$。完备化在等距同胚意义下唯一，且该同胚在 $X$ 上为恒等映射。

**例 5 ($L^1[a,b]$ 的完备化)** @153

赋范空间 $(C[a,b],\|\cdot\|_1)$ 的完备化是 $L^1[a,b]$。

#### 习题（p154–159）

**习题 1** @154

诱导相同度量拓扑的两个度量不一定诱导相同的基本序列与完备性。

**习题 2** @154

设 $f:X\to Y$ 是度量空间之间的映射。

(1) 如果有非负实数 $c$ 使 $x_1,x_2\in X$ 时 $d(f(x_1),f(x_2))\leq c\,d(x_1,x_2)$，则称 $f$ 是 Lipschitz 映射。试证明这样的映射一致连续。

(2) 如果每点 $x\in X$ 有个邻域 $U$ 使限制 $f:U\to Y$ 是 Lipschitz 映射，则称 $f$ 是局部 Lipschitz 映射。试证明这样的映射连续。

**习题 3** @155

设 $E$ 是赋范空间 $X$ 的凸集而 $Y$ 是度量空间，设 $f:E\to Y$ 是映射。若有非负实数 $c$ 使 $x\in X$ 时$$\limsup_{z\to x}\frac{d(f(z),f(x))}{\|z-x\|}\leq c,$$证明 $x,z\in X$ 时，$d(f(z),f(x))\leq c\|z-x\|$。

**习题 4** @155

在正整数列 $(k_n)_{n=1}^\infty$ 的全体 $\mathbb Z_+^{\mathbb Z_+}$ 上构造度量 $d$ 如下：$$d(k,l)=\sum_{i=1}^\infty |k_i-l_i|\wedge2^{1-i}.$$设度量空间 $X$ 完备且可分，构造个满的局部 Lipschitz 映射 $f:\mathbb Z_+^{\mathbb Z_+}\to X$。

**习题 5** @155

用 Baire 纲定理证明 Cantor 集 $K$ 不是可数集。

**习题 6** @155

完备的度量空间 $\mathbb Z$ 是可列集。这是否与 Baire 纲定理矛盾？

**习题 7** @155

设 $S$ 是完备度量空间 $X$ 的第一纲集，证明 $X\setminus S$ 在 $X$ 中稠密。

**习题 8** @155

证明：预紧集 $A$ 在一致连续映射 $f$ 下的像集 $f(A)$ 是预紧集。

**习题 9*** @155

证明完备度量空间中 $G_\delta$-型集 $V$ 作为子空间是 Baire 空间。

**习题 10** @155

证明：无限维 Banach 空间的 $X$ 可列子集 $E$ 不能成为一个线性基。

**习题 11** @155

证明：度量空间 $(X,d)$ 的紧性与以下 3 个条件相互等价：

(1) $X$ 上逐点递增至一个连续函数的连续函数列 $(f_n)$ 一致收敛。

(2) $X$ 上实值连续函数 $f$ 都有上有界（都有下有界）。

(3) $X$ 上实值连续函数 $f$ 都能取到最大值（最小值）。

需要指出，习题 11 中的等价条件不是一般拓扑空间为紧的等价条件。

**习题 12** @155

设 $X$ 是赋范空间而 $K$ 是其紧子集。证明 $K$ 中有有限个点 $x_1,\ldots,x_n$ 使$$K\subseteq\operatorname{co}\{x_1,\ldots,x_n\}+\{x:\|x\|<\varepsilon\},\qquad\varepsilon>0.$$

**习题 13** @155

证明：度量空间 $(X,d)$ 的子集 $S$ 是列紧集当且仅当它是相对紧集——它是 $X$ 中某个紧集的子集。

**习题 14** @155

设 $1\leq p<+\infty$，试说明 $C[a,b]$ 按 $L^p$ 范数的完备化是 $L^p[a,b]$。

**习题 15** @155

证明：紧度量空间 $Y$ 都是 Cantor 集 $K$ 的连续映像。

**习题 16** @156

设 $S$ 是空间 $X$ 的紧集而 $T$ 是空间 $Y$ 的紧集。

(1) 如果 $W$ 是 $X\times Y$ 的开集，证明 $\forall_S W$ 是 $Y$ 的开集，其中$$\forall_S W=\{y\in Y\mid\forall x\in S:(x,y)\in W\}=\bigcap_{x\in S}W_x.$$

(2) 如果 $E$ 是 $X\times Y$ 的闭集，证明 $\exists_S E$ 是 $Y$ 的闭集，其中$$\exists_S E=\{y\in Y\mid\exists x\in S:(x,y)\in E\}=\bigcup_{x\in S}E_x.$$

(3) 证明向第一个分量的投影 $S\times Y\to Y$ 是闭映射——将闭集映为闭集。

(4) 如果 $W$ 是 $X\times Y$ 的开集，证明 $\forall^T W$ 是 $X$ 的开集，其中$$\forall^T W=\{x\in X\mid\forall y\in T:(x,y)\in W\}=\bigcap_{y\in T}W^y.$$

(5) 如果 $E$ 是 $X\times Y$ 的闭集，证明投影 $\exists^T E$ 是 $Y$ 的闭集，其中$$\exists^T E=\{x\in X\mid\exists y\in T:(x,y)\in E\}=\bigcup_{y\in T}E^y.$$

(6) 证明向第一个分量的投影 $X\times T\to X$ 是闭映射。

**习题 17** @156

说明 $C[-1,1]$ 按 $L^1$ 范数是不完备的赋范空间。

**习题 18** @156

证明 $\ell^\infty[0,1]$ 中 $A=\operatorname{span}\{\chi_{[0,t]}\mid0\leq t\leq1\}$ 在 $C[0,1]$ 中稠密。

**习题 19** @156

设 $S$ 是赋范空间 $X$ 中的预紧集，证明 $X$ 中有无穷小量 $(x_n)$（即 $\lim_{n\to\infty}\|x_n\|=0$）使 $S\subseteq\overline{\operatorname{co}}\{x_n:n\geq1\}$。

**习题 20** @156

设 $p$ 是个素数而 $a$ 是非零整数，使 $p^n$ 整除 $a$ 的最大非负整数 $n$ 记为 $\operatorname{ord}_p a$。如 $\operatorname{ord}_5 35=1$ 且 $\operatorname{ord}_5 250=3$。约定 $\operatorname{ord}_p0=+\infty$。证明：

(1) 当 $a$ 和 $b$ 是整数时，$\operatorname{ord}_p(ab)=\operatorname{ord}_pa+\operatorname{ord}_pb$。

(2) 当 $x$ 是有理数 $b/a$（其中 $b$ 是整数而 $a$ 是非零整数）时，记 $\operatorname{ord}_px=\operatorname{ord}_pb-\operatorname{ord}_pa$。这个数与 $x$ 的表示方式 $b/a$ 无关。记 $|x|_p=p^{-\operatorname{ord}_px}$。

(3a) $\operatorname{ord}_px=+\infty$ 当且仅当 $x=0$。

(3b) $\operatorname{ord}_p(xy)=\operatorname{ord}_px\operatorname{ord}_py$。

(3c) $\operatorname{ord}_p(x+y)\geq\min\{\operatorname{ord}_px,\operatorname{ord}_py\}$。

(4a) $|x|_p=0$ 当且仅当 $x=0$。

(4b) $|xy|_p=|x|_p|y|_p$。

(4c) $|x+y|_p\leq|x|_p+|y|_p$。

(4d) $|x+y|_p\leq\max\{|x|_p,|y|_p\}$。

(5) 任取两个有理数 $x$ 和 $y$，命 $d_p(x,y)=|x-y|_p$，证明 $\mathbb Q$ 按 $d_p$ 成为度量空间且 $d_p(x,z)\leq\max\{d_p(x,y),d_p(y,z)\}$。

(6) 度量空间 $(\mathbb Q,d_p)$ 中的开球记为 $O_p(x,r)$，证明 $|x-y|_p<r$ 当且仅当 $O_p(x,r)=O_p(y,r)$。

(7) 度量空间 $(\mathbb Q,d_p)$ 中的闭球记为 $B_p(x,r)$，证明 $|x-y|_p\leq r$ 当且仅当 $B_p(x,r)=B_p(y,r)$。

**习题 21** @157

符号同习题 20。度量空间 $(\mathbb Q,d_p)$ 的完备化记为 $(\mathbb Q_p,d_p)$。证明：

(1) $(\mathbb Q_p,d_p)$ 中任何 3 点 $x,y,z$ 都满足 $d_p(x,z)\leq\max\{d_p(x,y),d_p(y,z)\}$。

(2) $\mathbb Q_p$ 中序列 $(x_n)$ 收敛当且仅当 $\lim_{n\to\infty}d_p(x_n,x_{n+1})=0$。

(3) $\mathbb Q$ 上的代数运算可唯一延拓成 $\mathbb Q_p$ 上的代数运算使 $\mathbb Q_p$ 成为一个环。

(4) $|\cdot|_p$ 在 $\mathbb Q_p$ 上有唯一连续延拓——仍记为 $|\cdot|_p$，使 $d_p(x,y)=|x-y|_p$ 在 $\mathbb Q_p$ 上仍成立。将 $|\cdot|_p$ 称为 $p$ 进绝对值。

(4a) 齐次性：$|xy|_p=|x|_p|y|_p$。

(4b) 次可加性：$|x+y|_p\leq|x|_p+|y|_p$。

(4c) 非 Archimede 性：$|x+y|_p\leq\max\{|x|_p,|y|_p\}$。

(4d) 次可减性：$\big||x|_p-|y|_p\big|\leq|x-y|_p$。

(4e) 与度量的相容性：$d_p(x,y)=|x-y|_p$。

(4f) 分离性：$|x|_p=0$ 当且仅当 $x=0$。

(5) $\mathbb Q_p$ 中元素 $x$ 称为 $p$ 进数，非零 $p$ 进数都可逆。

(6) $\mathbb Q_p$ 中级数 $\sum_{n=1}^\infty x_n$ 收敛当且仅当 $\lim_{n\to\infty}|x_n|_p=0$。

(7) 设有理数 $x$ 满足 $|x|_p\leq1$，则对非负整数 $i$，有整数 $k$ 使 $0\leq k<p^i$ 且 $|x-k|_p\leq p^{-i}$。

(8) 设 $p$ 进数 $x$ 满足 $|x|_p\leq1$，则有逼近 $x$ 的唯一整数列 $(a_i)_{i=1}^\infty$ 使 $0\leq a_i<p^i$ 及 $a_i\equiv a_{i+1}\pmod{p^i}$ 恒成立。

(9) 每个 $p$ 进数 $x$ 有唯一 $p$ 进展式 $x=\sum_{i=n}^\infty a_ip^i$，即有唯一整数 $n$ 和唯一整数列 $(a_i)_{i=n}^\infty$ 使

(9a) $i\geq n$ 时，$0\leq a_i<p$。

(9b) $i\geq n$ 时，$a_i\equiv a_{i+1}\pmod{p^i}$。

(9c) $\lim_{l\to\infty}|\sum_{i=n}^l a_ip^i-x|_p=0$。

(10) 在 (9) 中，$|x|_p\leq1$ 当且仅当 $x$ 的 $p$ 进展式中没有 $p$ 的负整数幂。此时称 $x$ 为 $p$ 进整数（为示区别，$\mathbb Z$ 中数称为有理整数）。

(11) 将 $p$ 进整数全体记为 $\mathbb Z_p$，它是 $\mathbb Q_p$ 的一个子环。

**习题 22** @158

证明：无孤立点的完备度量空间 $(X,d)$ 的势不小于 $\mathfrak c$。

**习题 23** @158

证明：实直线上非空完全集 $E$ 具有连续势。

**习题 24** @158

证明：实直线上的不可数闭集 $E$ 具有连续势。

**习题 25** @158

设函数 $f:[0,1]\to\mathbb C$ 处处可微。证明：当 $\delta>0$ 时，$[0,1]$ 有个 $G_\delta$-型子集 $E$ 使 $|E^c|_1<\delta$；当 $\varepsilon>0$ 时，存在 $\eta>0$ 使 $x\in E$ 而 $z\in[0,1]$ 满足 $|z-x|<\eta$ 时，$$\left|\frac{f(z)-f(x)}{z-x}-f'(x)\right|<\varepsilon.$$

**习题 26** @158

约定 $1/(+\infty)=0$，作实直线中递增子集列 $(E_n)$ 如下：$$E_n=\left\{\frac1{k_1}+\cdots+\frac1{k_n}\mid k_1,\ldots,k_n=1,2,\ldots,+\infty\right\}.$$试证明 $E_n$ 都是紧集且 $E_n$ 的导集为 $E_{n-1}$，其中约定 $E_0=\{0\}$。

**习题 27** @158

完备度量空间 $X$ 为其闭集列 $(E_n)$ 之并，证明 $\bigcup_n E_n^\circ$ 稠于 $X$。

**习题 28** @158

设 $X$ 是度量空间，证明有 Banach 空间 $Y$ 和等距嵌入 $f:X\to Y$ 使 $\operatorname{span}f(X)$ 稠于 $Y$。

**习题 29 (Banach 网定理)** @158

设空间 $X$ 的子空间 $U$ 为 $U$ 的一些相对开集 $U_i:i\in I$ 之并。

(1) 如果 $U_i$ 都是 $X$ 的疏朗集，则 $U$ 也是 $X$ 的疏朗集。

(2) 如果 $U_i$ 都是 $X$ 的第一纲集，则 $U$ 也是 $X$ 的第一纲集。

**习题 30** @158

设 $X$ 是紧度量空间而 $Y$ 是度量空间。如果 $f:X\to Y$ 是连续双射，证明它是同胚。

**习题 31** @158

无孤立点完备空间 $X$ 的可数稠密集 $D$ 不是 $G_\delta$-型集。

**习题 32** @158

设连续函数列 $(f_n:[0,1]\to\mathbb C)_{n=0}^\infty$ 恒使 $f_n$ 的导函数为 $f_{n-1}$。设对每个 $x\in[0,1]$，总有个 $n$ 使 $f_n(x)=0$。证明 $f_0=0$。

**习题 33** @158

设 $(X,d)$ 是完备度量空间而 $\mathcal G$ 是 $X$ 上某些连续函数组成的逐点有界的函数族，证明 $X$ 有个非空开集 $U$ 使 $\mathcal G$ 在 $U$ 上一致有界。

**习题 34** @158

设 $A$ 和 $B$ 是度量空间 $(X,d)$ 的非空紧集。证明：

(1) 有 $a_1\in A$ 和 $b_1\in B$ 使 $d(a_1,b_1)=\inf\{d(x,y):x\in A,y\in B\}$。

(2) 有 $a_2\in A$ 和 $b_2\in B$ 使 $d(a_2,b_2)=\sup\{d(x,y):x\in A,y\in B\}$。

**习题 35** @159

证明：度量空间 $(X,d)$ 的非空子集 $A$ 是预紧集当且仅当 $A$ 对任何 $\varepsilon>0$ 有个预紧的 $\varepsilon$-网。

**习题 36** @159

证明：度量空间之间的单射 $f:X\to Y$ 连续当且仅当 $f$ 将 $X$ 中的紧集映成 $Y$ 中的紧集。

**习题 37** @159

设 $X$ 为度量空间而 $Y$ 为紧度量空间，使映射 $f:X\to Y$ 的图像 $\operatorname{gr}f$ 是 $X\times Y$ 的闭集。证明 $f$ 连续。

**习题 38** @159

设 $X$ 是无限维赋范空间，证明 $X$ 中有线性无关序列的单位向量 $(x_n)$ 使 $i\ne j$ 时，$\|x_i-x_j\|\geq1$。

**习题 39** @159

设 $X$ 是第一纲空间，证明 $X\times Y$ 也是第一纲空间。

**习题 40** @159

证明：$X$ 的子集 $S$ 是疏朗集当且仅当 $X$ 有闭集 $E$ 使 $S\subseteq\partial E$，当且仅当 $X$ 有开集 $V$ 使 $S\subseteq\partial V$。

**习题 41** @159

对于空间 $X$ 的子集 $E$，证明以下条件等价：

(1) 有两个第一纲集 $A_1$ 和 $B_1$ 使 $(E\setminus A_1)\cup B_1$ 为开集。

(2) 有两个第一纲集 $A_2$ 和 $B_2$ 使 $(E\setminus A_2)\cup B_2$ 为闭集。

(3) 有两个第一纲集 $A_3$ 和 $B_3$ 及开集 $V$ 使 $E=(V\setminus A_3)\cup B_3$。

(4) 有两个第一纲集 $A_4$ 和 $B_4$ 及闭集 $F$ 使 $E=(F\setminus A_4)\cup B_4$。

**习题 42** @159

设习题 41 中条件被满足，证明补集 $E^c$ 也满足这些条件。

**习题 43** @159

证明空间 $X$ 的 Borel 集 $E$ 都满足习题 41 中的等价条件。

**习题 44** @159

在实直线 $\mathbb R$ 上找个 Lebesgue 零集 $E$ 使其补集是第一纲集。

**习题 45** @159

证明可分赋范空间 $X$ 中有序列 $(x_n)$ 使 $\lim_{n\to\infty}x_n=0$ 且 $X=\overline{\operatorname{span}}\{x_n\}$；也有有限维线性子空间序列 $(X_n)$ 使 $\bigcup_{n\geq1}X_n$ 稠于 $X$。

**习题 46** @159

证明函数 $f:\mathbb R\to\mathbb R$ 的连续点全体不会是有理数集。

**习题 47** @159

证明非零 Lebesgue 可测集 $E$ 含 $2^{\aleph_0}$ 个非 Lebesgue 可测集。

**习题 48** @159

试证明 Cantor 集 $K$ 与以下积空间（取积拓扑）同胚：$$\{0,1\}^{\mathbb Z_+},\quad K^2,\quad K^3,\quad K^4,\quad\ldots,\quad K^{\mathbb Z_+}.$$

### 5.5 函数空间（p160–166）

#### §5.5 函数空间

**定义 (连续函数空间)** @160

非空集合 $X$ 上实值函数全体 $\mathbb R^X$ 与复值函数全体 $\mathbb C^X$ 按点态加法、数乘成线性空间；对乘法封闭的线性子空间称为代数。紧空间 $X$ 上连续函数全体 $C(X)$ 按上确界范数 $\|f\|=\max_{x\in X}|f(x)|$ 成为 Banach 空间，实值连续函数子空间记为 $C(X,\mathbb R)$。

**定理 1 (Arzelà–Ascoli)** @160

设 $X$ 是紧度量空间。$C(X)$ 的子集 $E$ 在上确界范数下列紧，当且仅当：

(1) $E$ 等度连续：对每个 $\varepsilon>0$，存在 $\delta>0$，使 $f\in E$ 且 $d(x,z)<\delta$ 时 $|f(x)-f(z)|<\varepsilon$。

(2) $E$ 逐点有界：对每个 $x\in X$，$\{f(x):f\in E\}$ 有界。

**定理 2 (Fréchet，1907)** @160

(1) 设 $1\leq p<+\infty$。$l^p$ 的有界子集 $S$ 列紧，当且仅当对每个 $\varepsilon>0$，存在正整数 $n$，使 $x\in S$ 时 $\sum_{i>n}|x_i|^p<\varepsilon^p$。

(2) $c$（或 $c_0$）的有界子集 $S$ 列紧，当且仅当对每个 $\varepsilon>0$，存在正整数 $n$，使 $x\in S$ 时 $\sup_{i,j>n}|x_i-x_j|<\varepsilon$（或 $\sup_{i>n}|x_i|<\varepsilon$）。

**定理 2′ (Fréchet 判据)** @160

(1) 对 $1\leq p<+\infty$，$l^p$ 的有界子集 $S$ 列紧，当且仅当$$\lim_{n\to\infty}\sup_{x\in S}\sum_{i>n}|x_i|^p=0.$$

(2) $c_0$ 的有界子集 $S$ 列紧，当且仅当 $\lim_{n\to\infty}\sup_{x\in S}\sup_{i>n}|x_i|=0$。

(3) $c$ 的有界子集 $S$ 列紧，当且仅当 $\lim_{n\to\infty}\sup_{x\in S}\sup_{i,j>n}|x_i-x_j|=0$。

**定理 3 (Stone–Weierstrass，实形式)** @160

设 $X$ 是紧空间，$C(X,\mathbb R)$ 的子代数 $A$ 包含常数函数且分离 $X$ 中的点，则 $A$ 在 $C(X,\mathbb R)$ 中稠密。

**定义 (自伴代数)** @160

$C(X)$ 的子代数 $A$ 称为自伴的，如果对每个 $f\in A$，$\overline f\in A$；即 $\{\overline f:f\in A\}=A$。

**定理 4 (Stone–Weierstrass，复形式)** @160

设 $X$ 是紧空间，$C(X)$ 的自伴子代数 $A$ 包含常数函数且分离 $X$ 中的点，则 $A$ 在 $C(X)$ 中稠密。

**例 1 (多项式的稠密性)** @161

设 $X$ 是 $\mathbb R^n$ 中的紧集，则多项式代数 $\mathbb C[x_1,\ldots,x_n]$ 在 $C(X)$ 中稠密；当 $1\leq p<+\infty$ 时，它在 $L^p(X)$ 中也稠密。

**例 2 (三角多项式逼近)** @161

单位圆周 $\mathbb T$ 上任意连续函数都可被三角多项式一致逼近。

**定理 5 (Weierstrass 第二逼近定理)** @161

设 $f:\mathbb R\to\mathbb C$ 是周期 $2\pi$ 的连续函数。对任意 $\varepsilon>0$，存在三角多项式 $g$ 使 $\|f-g\|_\infty<\varepsilon$。

**定义 (局部一致收敛)** @161

设 $M$ 是 Euclid 空间中的开集。$M$ 上函数列在每个紧集上一致收敛称为局部一致收敛；这等价于在每个点的某邻域上一致收敛。取开集列 $U_k$，使其内部覆盖 $M$ 且闭包在 $M$ 中紧，则局部一致收敛也等价于在每个 $U_k$ 上一致收敛。例如可取：$$U_j=\{x:|x|<2^j,\ O(x,2^{-j})\subseteq M\}.$$

**命题 (局部一致收敛的度量刻画)** @162

令$$d(f,g)=\sum_{j=1}^{\infty}d_j(f,g),\qquad d_j(f,g)=\sup_{x\in U_j}\bigl(|f(x)-g(x)|\wedge2^{-j}\bigr).$$则 $M$ 上函数列局部一致收敛当且仅当它按度量 $d$ 收敛；在局部一致收敛下，$C^M$ 完备。光滑函数列及其任意阶偏导数的局部一致收敛可由度量$$d(g,h)=\sum_{\alpha\in\mathbb N^n}\sum_{j\geq1}\sup_{x\in U_j}\bigl(|\partial^\alpha(g-h)(x)|\wedge2^{-|\alpha|-j}\bigr)$$刻画。

**定理 6 (Fréchet–Kolmogorov)** @162

设 $1\leq p<+\infty$。$L^p(\mathbb R^n)$ 的有界子集 $S$ 列紧，当且仅当：

(1) $S$ 等度绝对连续：$\lim_{u\to0}\sup_{f\in S}\|f(\cdot-u)-f\|_p=0$。

(2) $S$ 等度消失于无穷远：$\lim_{r\to+\infty}\sup_{f\in S}\|f\chi_{\{|x|>r\}}\|_p=0$。

**定义 (迅降函数)** @162

称 $f:\mathbb R^n\to\mathbb C$ 为迅降函数，如果对所有多重指标 $\alpha,\beta\in\mathbb N^n$，$$\|f\|_{\alpha,\beta}:=\sup_{x\in\mathbb R^n}|x^\alpha\partial^\beta f(x)|<+\infty.$$

**定义 (Schwartz 空间)** @162

迅降函数全体记为 $S(\mathbb R^n)$，按度量$$d(f,g)=\sum_{\alpha,\beta}\|f-g\|_{\alpha,\beta}\wedge2^{-|\alpha|-|\beta|}$$成为完备度量空间；按此度量收敛等价于所有半范数差趋于零。

**命题 (迅降函数的封闭性)** @162

(1) 若 $f\in S(\mathbb R^n)$，则 $x^\alpha\partial^\beta f$ 仍迅降。

(2) 若 $f,g\in S(\mathbb R^n)$，则 $f*g\in S(\mathbb R^n)$。

**命题 (Schwartz 空间的逼近与 Fourier 变换)** @163

设 $If=f$、$(Rf)(x)=f(-x)$，并以 $F_\pm$ 表示 Fourier 变换及其逆变换。则 $C_c^\infty(\mathbb R^n)$ 在 $S(\mathbb R^n)$ 中稠密，且 $R,F_\pm$ 都将 Schwartz 空间映到自身，并满足$$R^2=I,\qquad F_-F_+=F_+F_-=I,\qquad RF_\pm=F_\pm R=F_\mp,\qquad F_\pm^2=R,\quad F_\pm^4=I.$$

**命题 (迅降函数的 $L^p$ 估计)** @163

对迅降函数 $f$ 及任意 $n,p$，有与 $f$ 无关的常数 $C_{np}$ 使 $\|f\|_p\leq C_{np}\sum_{|\alpha|\leq2n}\|f\|_{\alpha,0}$。

**例 3 (Fourier 变换的特征函数)** @164

若 $P$ 是 $k$ 次齐次调和多项式，令 $f(x)=e^{-\pi|x|^2}P(x)$，则 $f$ 是迅降函数，且 $\widehat f(x)=(-i)^k f(x)$。

#### 习题（p164–166）

**习题 1** @164

证明：紧度量空间 $X$ 上的连续函数列 $(f_n)$ 一致收敛于函数 $f$ 当且仅当 $(f_n)$ 等度连续且逐点收敛于 $f$。

**习题 2** @164

设 $\mathcal F$ 是赋范空间 $X$ 中某些有限维线性子空间按包含关系构成的定向集，使 $\bigcup\mathcal F$ 在 $X$ 中稠密。证明 $X$ 的有界集 $A$ 是完全有界集当且仅当 $\varepsilon>0$ 时，存在 $E\in\mathcal F$ 使任何 $x\in A$ 适合 $d(x,E)<\varepsilon$。

**习题 3** @164

以习题 2 的结论证明 Fréchet 定理。

**习题 4** @164

设 $Y$ 是完备度量空间而 $X$ 是紧度量空间，以 $C(X,Y)$ 表示连续映射 $f:X\to Y$ 全体按度量 $d(f,g)=\max_{x\in X}d(f(x),g(x))$ 所成的完备度量空间。证明 $C(X,Y)$ 的子集 $E$ 是列紧集当且仅当它满足以下条件：

(1) $E$ 逐点列紧：当 $x\in X$ 时，$\{f(x)\mid f\in E\}$ 是 $Y$ 中列紧集。

(2) $E$ 等度连续：对于 $\varepsilon>0$，有 $\delta>0$ 使 $x_1,x_2\in X$ 且 $f\in E$ 时，$$d(x_1,x_2)<\delta\implies d(f(x_1),f(x_2))<\varepsilon.$$

**习题 5** @165

设 $U=\{f\in C[0,1]\mid\operatorname{Re}f<2\}$，证明 $U$ 是 $C[0,1]$ 中开集。

**习题 6** @165

有界连续函数 $f:X\to\mathbb C$ 全体 $C_b(X)$ 按上确界范数是 Banach 空间。当 $X$ 是紧度量空间时，将 $C_b(X)$ 记为 $C(X)$，它是可分的。

**习题 7** @165

使 $\lim_{|x|\to\infty}f(x)=0$ 的连续函数 $f:\mathbb R^n\to\mathbb C$ 全体 $C_0(\mathbb R^n)$ 按上确界范数也成为 Banach 空间。

**习题 8** @165

设 $\Omega$ 是复平面上开集。证明：在闭包 $\overline\Omega$ 上有界且连续、在 $\Omega$ 内全纯的函数全体 $A(\Omega)$ 按上确界范数 $\|f\|=\sup_{z\in\Omega}|f(z)|$ 成为一个 Banach 空间。

**习题 9** @165

设 $X$ 是 Euclid 空间 $\mathbb R^n$ 的 Lebesgue 可测集。如果 $1\leq p<+\infty$，证明 Banach 空间 $L^p(X)$ 可分。

**习题 10** @165

设 $I$ 是长度为 $2\pi$ 的区间而 $1\leq p<+\infty$，证明三角多项式环在 $L^p(I)$ 中稠密。

**习题 11** @165

设 $1\leq p<+\infty$ 且 $\mathbb T$ 上取弧长测度，证明三角多项式环稠于 $L^p(\mathbb T)$。

**习题 12** @165

设 $M$ 是复平面上非空开集。将 $M$ 上全纯函数全体记为 $\mathcal O(M)$ 而调和函数全体记为 $\mathcal H(M)$，它们视为 $\mathbb C^M$ 的子空间。证明：

(1) $\mathcal O(M)$ 与 $\mathcal H(M)$ 在内闭一致收敛下是完备的度量空间。

(2) 设 $f:M\to\mathbb C$ 是调和函数。当 $1\leq p<+\infty$ 时，$$|f(z)|\leq(\pi d(z,\partial M)^2)^{-1/p}\|f\|_p.$$

(3) 设 $f$ 同上，证明 $\|f\|_\infty=\sup\{|f(z)|:z\in M\}$。

**习题 13** @165

设 $M$ 是复平面上有界开集而 $1\leq p\leq+\infty$，使 $\|f\|_p<+\infty$ 的全纯函数 $f:M\to\mathbb C$ 全体 $A^p(M)$ 称为 Bergman 空间，证明它们是完备的。

**习题 14** @165

符号同习题 13，证明 $A^p(M)$ 中有界集 $E$ 是 $A(M)$ 中列紧集。

**习题 15** @166

设 $0<\alpha\leq1$，对于函数 $f:[a,b]\to\mathbb C$，命$$H_\alpha(f)=\sup_{x\ne y}\frac{|f(x)-f(y)|}{|x-y|^\alpha}.$$证明：

(1) 使 $H_\alpha(f)$ 有限的函数 $f$ 一致连续。

(2) 在范数 $\|f\|_{0,\alpha}=\|f\|+H_\alpha(f)$ 下，$$C^{0,\alpha}[a,b]=\{f\in C[a,b]\mid H_\alpha(f)<+\infty\}$$是 Banach 空间而 $H_\alpha$ 是 $C^{0,\alpha}[a,b]$ 上的连续半范数。

(3) $C^{0,\alpha}[a,b]$ 中有界集是 $C[a,b]$ 中列紧集。

(4) 设 $C^k[a,b]$ 是 $k$ 阶连续可微函数 $f:[a,b]\to\mathbb C$ 全体按范数 $\|f\|_k=\sum_{i=0}^k\|f^{(i)}\|$ 所成的赋范空间，则它是 Banach 空间。

(5) 设 $C^{k,\alpha}[a,b]=\{f\in C^k[a,b]\mid f^{(k)}\in C^{0,\alpha}[a,b]\}$ 按 $\|f\|_{k,\alpha}=\|f\|_k+\|f^{(k)}\|_{0,\alpha}$ 所成的赋范空间，则它是 Banach 空间。

**习题 16** @166

设 $1<p<+\infty$，证明 $L^p(M,\mu)$ 的闭凸集 $E$ 对任何 $f\in L^p$ 有唯一最佳逼近 $\psi(f)$。进而 $\psi:L^p(M,\mu)\to E$ 是连续映射。

**习题 17** @166

设 $1<p<+\infty$。如果 $p$ 方可积函数列 $f,f_1,f_2,\ldots:X\to\mathbb C$ 使 $\lim f_n=f$ 且 $\lim\|f_n\|_p=\|f\|_p$，证明 $\lim\|f_n-f\|_p=0$。

**习题 18** @166

设 $f_n:(0,+\infty)\to\mathbb C$ 都是可导函数使 $\sup_{n\geq1}|f_n(x)|\leq1/x$。如果有正实数 $c$ 恒使 $\|f_n'\|_2\leq c$，证明 $(f_n)$ 一致有界且等度连续。

**习题 19** @166

连续函数 $f:\mathbb R\to\mathbb C$ 有个周期当且仅当有正常数 $r$ 使对长度至少为 $r$ 的区间 $I$ 有$$\inf_{t\in I}\sup_{x\in\mathbb R}|f(x)-f(x+t)|=0.$$

**习题 20** @166

将 $\overline{\mathbb N}=\mathbb N\cup\{+\infty\}$ 视为 $\overline{\mathbb R}$ 的子空间，证明它是紧度量空间。数列 $(x_n)_{n=0}^\infty$ 收敛当且仅当有连续函数 $f:\overline{\mathbb N}\to\mathbb C$ 使 $n\geq0$ 时 $f(n)=x_n$。

### 5.6 不动点原理（p167–173）

#### §5.6 不动点原理

对于映射 $A:X\to X$，满足方程 $Ax=x$ 的 $x$ 称为 $A$ 的不动点。本节介绍 Banach 压缩映射原理和 Schauder 不动点定理。

**定义 (压缩映射)** @167

设 $X$ 是度量空间。若存在 $0\le\gamma<1$，使对任意 $x,x'\in X$，$$ d(Ax,Ax')\le\gamma d(x,x'), $$则称 $A:X\to X$ 为压缩映射。对任意正整数 $n$，$$ d(A^n x,A^n x')\le\gamma^n d(x,x'). $$

**定理 1 (Banach 压缩映射原理)** @167

完备度量空间上的压缩映射有唯一不动点。对任意 $x_0\in X$，令 $x_n=Ax_{n-1}$，则迭代序列收敛到唯一不动点 $x^*$，且$$ d(x_n,x^*)\le\frac{\gamma^n}{1-\gamma}d(x_0,x_1). $$

**例 1 (Fredholm 型积分方程)** @167

设 $f$ 是 $[a,b]$ 上的连续函数，$K$ 是 $[a,b]\times[a,b]$ 上的连续函数。将 $\lambda K$ 吸收到核函数中，可设积分方程为$$ g(x)=f(x)+\int_a^b K(x,y)g(y)\,dy. $$若$$ c=\max_{a\le x\le b}\int_a^b|K(x,y)|\,dy<1, $$则该方程有唯一连续解。

**例 2 (常微分方程的局部解)** @167

设 $f$ 在矩形 $D=[x_0-r_1,x_0+r_1]\times[y_0-s,y_0+s]$ 上连续，且关于第二个变量满足 Lipschitz 条件：存在 $c\ge0$，使 $|f(x,y_1)-f(x,y_2)|\le c|y_1-y_2|$。令 $b=\sup_{z\in D}|f(z)|$，并取 $r=\min\{r_1,s/(b+1),1/(c+1)\}$。则初值问题$$ \varphi'(x)=f(x,\varphi(x)),\qquad \varphi(x_0)=y_0 $$在区间 $[x_0-r,x_0+r]$ 上有唯一解，且其值落在 $[y_0-s,y_0+s]$ 中。

**例 3 (Volterra 型积分方程)** @168

设 $f\in C[a,b]$，$K$ 在三角形$$ \Delta=\{(x,y):a\le y\le x\le b\} $$上连续。对任意常数 $\lambda$，Volterra 型积分方程$$ g(x)=f(x)+\lambda\int_a^x K(x,y)g(y)\,dy $$有唯一连续解。

**推论 2** @169

设 $X$ 是完备度量空间。若映射 $A:X\to X$ 的某个正整数次复合 $A^n$ 是压缩映射，则 $A$ 有唯一不动点。

**定理 3 (Schauder 不动点定理)** @169

设 $E$ 是局部凸空间 $X$ 中的完备凸集。若连续映射 $f:E\to E$ 满足 $f(E)$ 相对紧，则 $f$ 有不动点。

**例 4 (Peano 定理)** @169

设 $F$ 是矩形$$ S=[x_0-r,x_0+r]\times[y_0-r,y_0+r] $$上的连续函数。则存在 $s>0$，使初值问题$$ f(x_0)=y_0,\qquad f'(x)=F(x,f(x)) $$有定义在 $[x_0-s,x_0+s]$ 上的解，且 $f$ 的值落在 $[y_0-r,y_0+r]$ 中。

**定义 (多值映射与不动点)** @169

设 $f\subseteq X\times Y$，且对每个 $x\in X$，截口$$ f(x)=\{y\in Y:(x,y)\in f\} $$非空，则称 $f$ 为从 $X$ 到 $Y$ 的多值映射。若 $f$ 是 $X\times Y$ 中的闭集，则称其为闭映射；此时每个 $f(x)$ 都是 $Y$ 中的闭集。当 $Y=X$ 且 $x_0\in f(x_0)$ 时，称 $x_0$ 为 $f$ 的不动点。

**定理 4 (Kakutani 不动点定理)** @169

设 $E$ 是赋范空间中的紧凸集，$f:E\to E$ 是多值闭映射，且对每个 $x\in E$，$f(x)$ 都是凸集。则存在 $x_0\in E$ 使$$ x_0\in f(x_0). $$

#### 习题（p170–173）

**习题 1** @170

设 $X$ 是紧度量空间。如果连续映射 $f:X\to X$ 无不动点，证明存在 $c>0$ 使 $x\in X$ 时，$d(x,f(x))\geq c$。

**习题 2** @170

设函数 $F:[a,b]\times\mathbb R\to\mathbb R$ 与其关于 $y$ 的偏导数 $F_y$ 连续且有正实数 $m,M$ 使 $m\leq F_y\leq M$，证明有连续函数 $f:[a,b]\to\mathbb R$ 满足隐函数方程 $F(x,f(x))=0$。

**习题 3** @170

证明：压缩映射 $A:X\to X$ 是一致连续。

**习题 4** @170

设 $T$ 是由正数组成的 $n$ 阶方阵。证明：存在 $t>0$ 及各分量都非负的非零向量 $x$ 适合方程 $Tx=tx$。

**习题 5** @170

作 $\mathbb R^3$ 中紧集 $\Omega=[a,b]\times[a,b]\times[-r,r]$。设 $F:\Omega\to\mathbb R$ 是连续函数且 $|F|\leq r/(b-a)$，证明有连续函数 $f:[a,b]\to[-r,r]$ 使 $f(x)=\int_a^bF(x,y,f(y))\,dy$，$a\leq x\leq b$。

**习题 6** @170

证明当 $c>\pi$ 而 $b\in\ell^2$ 时，以下无限线性方程组有唯一解 $x\in\ell^2$：$$x_i=\sum_{j=1}^\infty\frac{x_j}{c(i+j)}+b_i,\qquad i=1,2,\ldots.$$

**习题 7** @170

设 $E$ 和 $F$ 是度量空间 $(X,d)$ 的非空子集，命$$d(E,F)=\sup\{d(x,F),d(y,E):x\in E,y\in F\}.$$证明：(1) $0\leq d(E,F)=d(F,E)\leq+\infty$；(2) $d(E,G)\leq d(E,F)+d(F,G)$；(3) $d(E,F)=0$ 当且仅当 $\overline E=\overline F$；(4) $d(\bigcup_{i\in J}E_i,\bigcup_{i\in J}F_i)\leq\sup_{i\in J}d(E_i,F_i)$。

**习题 8** @170

在度量空间 $(X,d)$ 的非空紧集全体 $\mathrm{cpt}X$ 上取度量$$d(E,F)=\max\{d(x,F),d(y,E):x\in E,y\in F\}.$$证明：(1) $x\mapsto\{x\}$ 是 $X$ 至 $\mathrm{cpt}X$ 的等距嵌入；(2) $f:X\to X$ 是压缩映射当且仅当 $f_*:\mathrm{cpt}X\to\mathrm{cpt}X$ 是压缩映射，其中 $f_*(E)=\{f(x):x\in E\}$；(3) $X$ 完备当且仅当 $\mathrm{cpt}X$ 完备，此时若 $f_i:X\to X$ 是压缩映射，则有唯一非空紧集 $A$ 使 $\bigcup_{i=1}^n f_i(A)=A$。

**习题 9** @171

设 $f$ 是空间 $X$ 至紧空间 $Y$ 的多值闭映射，证明 $f$ 上半连续：当 $V$ 是 $Y$ 的开集时，$\{x\in X\mid f(x)\subseteq V\}$ 为 $X$ 的开集。

**习题 10** @171

设 $(X,d)$ 是度量空间而 $f:X\to2^X$ 是上半连续的多值映射，证明 $x\mapsto d(x,f(x))$ 是下半连续函数。

**习题 11** @171

设 $S$ 是度量空间 $(X,d)$ 中子集，作 $S$ 的非紧性测度$$\alpha(S)=\inf\{r\mid S\text{ 可被有限个直径不超过 }r\text{ 的子集覆盖}\}.$$证明：(1) $S$ 完全有界当且仅当 $\alpha(S)=0$；(2) $S\subseteq S_1$ 时，$\alpha(S)\leq\alpha(S_1)$；(3) $\alpha(S_1\cup S_2)=\max\{\alpha(S_1),\alpha(S_2)\}$；(4) $\alpha(\overline S)=\alpha(S)$。

**习题 12** @171

如果 $(S_n)$ 是完备度量空间 $(X,d)$ 中的闭集套使 $\lim_{n\to\infty}\alpha(S_n)=0$，证明 $(S_n)$ 的交集为紧集。

**习题 13** @171

设 $E$ 是 Banach 空间中有界凸闭集而 $f:E\to E$ 是连续映射。设 $0\leq c<1$ 使 $S$ 为 $E$ 的子集时 $\alpha(f(S))\leq c\alpha(S)$，证明 $f$ 有不动点。

**习题 14** @171

证明：

(1) $E=\{f\in C[a,b]\mid\int_a^bf(x)\,dx=0\}$ 不在 $C[a,b]$ 中稠密。

(2) $E=\{f\in C[a,b]\mid f(a)^2=f(b)\}$ 是 $C[a,b]$ 的闭集。

(3) $E=\{f\in C[a,b]\mid\operatorname{Re}f(a)>0\}$ 是 $C[a,b]$ 的凸开集并求其闭包。

(4) $E=\{f\in C[a,b]\mid f(b)=1\}$ 是 $C[a,b]$ 中凸闭集。

(5) $p:f\mapsto|f(a)|$ 是 $C[a,b]$ 上半范数，但不是范数。

(6) 设实数 $c$ 使 $|c|(b-a)<1$。对于 $f_0\in C[a,b]$，归纳定义 $f_n(x)=c\int_a^b\sin f_{n-1}(t)\,dt+1$，$n=1,2,\ldots$。则 $(f_n)$ 一致收敛，其极限是方程 $f(x)=c\int_a^b\sin f(x)\,dx+1$ 的解。

(7) 设实数 $c$ 使 $|c|<1$。对于 $t_0\in\mathbb R$，归纳定义 $t_n=c\sin t_{n-1}+1$，$n=1,2,\ldots$，则 $(t_n)$ 收敛，其极限是方程 $t=c\sin t+1$ 的唯一解。

(8) 设 $K:[a,b]\times[a,b]\to\mathbb R$ 是连续函数，设常数 $c$ 使 $0\leq K\leq c$ 且 $c(b-a)<1$。命 $f_0=0$ 而 $g_0=2$，归纳地命$$f_n(x)=\int_a^bK(x,y)f_{n-1}(y)\,dy+1,\qquad g_n(x)=\int_a^bK(x,y)g_{n-1}(y)\,dy+1.$$则 $(f_n)$ 是连续函数的递增序列而 $(g_n)$ 是连续函数的递减序列，它们一致收敛，其极限是方程 $h(x)=\int_a^bK(x,y)h(y)\,dy+1$ 的唯一解。

(9) 给定实数 $c$ 与 $f\in C[a,b]$ 使 $|c|(b-a)<1$，则有 $g\in C[a,b]$ 使 $g(x)=c\int_a^b\sin g(y)\,dy+f(x)$。

(10) 设 $f:\mathbb R^2\to\mathbb R$ 是连续函数，则方程组 $x=10^{27}+\sin f(x,y),\ y=\cos f(x,y)$ 有解。

**习题 15** @172

设函数 $G:[a,b]\times\mathbb R^n\to\mathbb R$ 使 $G(t,x_1,\ldots,x_n)$ 关于每个分量 $x_i$ 连续且关于分量 $t$ 可测。如果 $f_i:[a,b]\to\mathbb R$ 是可测函数，证明 $g(t)=G(t,f_1(t),\ldots,f_n(t))$ 也是 $t$ 的可测函数。

**习题 16** @172

设 $S$ 是度量空间 $X$ 的紧集。将 $S$ 对任何 $x\in X$ 的最佳逼近全体记为 $f(x)$，证明 $X$ 至 $S$ 的多值映射 $f$ 是上半连续的。

**习题 17** @172

设 $E$ 是凸集而 $f:X\times E\to E$ 是连续映射。对于每个 $x\in X$，映射 $y\mapsto f(x,y)$ 的不动点全体记为 $g(x)$，证明 $g$ 是上半连续的多值映射。

**习题 18 (Kakutani)** @172

设 $E$ 是凸紧集而 $\{f_i:E\to E\mid i\in J\}$ 是一簇相互交换——恒使 $f_if_j=f_jf_i$——的连续仿射变换（保持凸组合的映射），证明 $f_i$（$i\in J$）有公共不动点。

**习题 19** @172

设 $a\leq t_0\leq b$ 而函数 $g:[a,b]\to\mathbb R$ 是 Lebesgue 可积的。设函数 $G:[a,b]\times\mathbb R^n\to\mathbb R^n$ 使 $G(t,\cdot)$ 总连续而 $G(\cdot,x)$ 总可测。如果总有 $|G(t,x)|\leq g(t)$，证明有可测函数 $f:[a,b]\to\mathbb R^n$ 使$$f(t)=x_0+\int_{t_0}^tG(s,f(s))\,ds,\qquad a\leq t\leq b.$$

**习题 20** @173

设度量空间 $X$ 是 $\sigma$-紧的——它有紧集列 $(X_n)$ 使 $\bigcup_nX_n=X$。证明：$r>0$ 时，$X$ 为可数个直径不超过 $r$ 的 $\sigma$-紧集的无交并。

**习题 21** @173

设 $Y$ 是度量空间而 $X$ 是 $\sigma$-紧的度量空间。设 $f:X\to Y$ 是连续映射而 $y\in Y$，以 $\gamma(y)$ 表示方程 $f(x)=y$ 解的个数，它可能的值为 $0,1,2,\ldots,+\infty$。证明 $\gamma:Y\to\overline{\mathbb R}$ 是 Borel 函数。这称为 $f$ 的指标函数。

**习题 22** @173

设 $X$ 和 $Y$ 是 $\mathbb R^n$ 的开集，$f:X\to Y$ 是连续可微映射，$\gamma$ 是其指标函数。对于非负 Borel 函数 $g:Y\to\overline{\mathbb R}$，证明$$\int_Y\gamma(y)g(y)\,dy=\int_Xg(f(x))|\det(Jf)(x)|\,dx.$$

**习题 23** @173

设 $f:[a,b]\to\mathbb R$ 是连续的有界变差函数而 $\gamma:\mathbb R\to\overline{\mathbb R}$ 是其 Banach 指标函数。对于 $\mathbb R$ 上 Borel 函数 $g$，证明当等式有意义时$$\int_{\mathbb R}g(y)\gamma(y)\,dy=\int_a^bg(f(x))|df(x)|.$$

**习题 24** @173

设 $Y$ 是紧空间而 $f:X\times Y\to\mathbb R$ 是连续函数。命$$\varphi(x)=\max_{y\in Y}f(x,y),\qquad\psi(x)=\min_{y\in Y}f(x,y).$$证明 $\varphi$ 和 $\psi$ 是 $X$ 上的连续函数。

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

### 6.2 连续线性泛函（p179–188）

#### §6.2 连续线性泛函

取值于数域的线性算子也称为线性泛函，其连续性由其核空间完全决定。

**定理 1** @179

设 $f$ 是赋范空间 $X$ 上的线性泛函，则：

(1) $f$ 连续当且仅当 $\ker f$ 是闭集；此时对任意 $x\in X$，$\|f\|d(x,\ker f)=|f(x)|$。

(2) $f$ 不连续当且仅当其核空间 $\ker f$ 是异于 $X$ 的稠密集。

将赋范空间 $X$ 上连续线性泛函全体 $B(X,\mathbb K)$ 简记为 $X^*$，称为 $X$ 的共轭空间；按泛函的算子范数，$X^*$ 是 Banach 空间。

**例 1** @180

在 $\mathbb K^n$ 中，每个 $x$ 都能唯一写成 $x=a_1e_1+\cdots+a_ne_n$，其中 $e_i$ 是第 $i$ 项为 $1$、其余项为 $0$ 的向量。对任意线性泛函 $f:\mathbb K^n\to\mathbb K$，有$$f(x)=a_1f(e_1)+\cdots+a_nf(e_n).$$因此映射 $f\mapsto(f(e_1),\ldots,f(e_n))$ 将 $(\mathbb K^n)^*$ 与 $\mathbb K^n$ 对应起来。

#### 线性泛函表示的 Riesz 理论 [@180]

以下结论均为 Riesz 表示定理。

**定理 (Riesz 表示 1)** @180

设 $1\leq p<+\infty$，$q$ 是 $p$ 的共轭指数，则 $L^p(M,\mu)$ 上连续线性泛函 $\varphi$ 当且仅当存在唯一 $g\in L^q(M,\mu)$ 使$$\varphi(f)=\int_M f(t)g(t)\,\mu(dt),\qquad f\in L^p(M,\mu).$$此时 $\|\varphi\|=\|g\|_q$，故 $(L^p(M,\mu))^*$ 与 $L^q(M,\mu)$ 等距同构。

**定理 (Riesz 表示 2)** @180

设 $1\leq p<+\infty$，$q$ 是 $p$ 的共轭指数，则 $\ell^p$ 上连续线性泛函 $f$ 当且仅当存在唯一 $y\in\ell^q$ 使$$f(x)=\sum_{n=1}^{\infty}x_ny_n,\qquad x\in\ell^p.$$此时 $\|f\|=\|y\|_q$，故 $(\ell^p)^*$ 与 $\ell^q$ 等距同构。

**定理 (Riesz 表示 3)** @180

$C[a,b]$ 上连续线性泛函 $\varphi$ 当且仅当存在唯一 $g\in V_0[a,b]$ 使$$\varphi(f)=\int_a^b f(t)\,dg(t),\qquad f\in C[a,b].$$此时 $\|\varphi\|=\bigvee_a^b g$，故 $C[a,b]^*$ 与 $V_0[a,b]$ 等距同构。

**定理 (Riesz 表示 4)** @180

设 $M$ 是紧 Hausdorff 空间，则 $C(M)$ 上连续线性泛函 $\varphi$ 当且仅当存在唯一复值 Baire 测度 $\mu$（定义在由 $G_\delta$ 型紧集生成的 $\sigma$ 环上）使$$\varphi(f)=\int_M f(t)\,\mu(dt),\qquad f\in C(M).$$此时 $\|\varphi\|=\|\mu\|$。

**定理 (Riesz 表示 5)** @180

周期为 $2\pi$ 的连续函数空间 $C_{2\pi}$ 上连续线性泛函 $\varphi$ 当且仅当存在唯一 $g\in V_0(0,2\pi]$ 使$$\varphi(f)=\int_{(0,2\pi]}f(t)\,dg(t),\qquad f\in C_{2\pi}.$$此时 $\|\varphi\|=\bigvee_0^{2\pi}g$，故 $V_0(0,2\pi]$ 与 $C_{2\pi}^*$ 等距同构。

**定理 (Riesz 表示 6)** @181

$c_0$ 上连续线性泛函 $f$ 当且仅当存在唯一 $y\in\ell^1$ 使$$f(x)=\sum_{n=1}^{\infty}x_ny_n,\qquad x\in c_0.$$因此 $(c_0)^*$ 与 $\ell^1$ 等距同构。

**定理 (Riesz 表示 7)** @181

$c$ 上连续线性泛函 $f$ 当且仅当存在唯一 $y=(y_0,y_1,\ldots)\in\ell^1(\mathbb N)$ 使$$f(x)=\left(\lim_{n\to\infty}x_n\right)y_0+\sum_{i=1}^{\infty}x_i y_i,\qquad x\in c.$$因此 $c^*$ 与 $\ell^1(\mathbb N)$ 等距同构。

**定理 (Riesz 表示 8)** @181

Hilbert 空间 $H$ 上连续线性泛函 $f$ 当且仅当存在唯一 $y\in H$ 使 $f(x)=\langle x,y\rangle$ 对所有 $x\in H$ 成立；此时 $\|f\|=\|y\|$。

Hilbert 空间可通过等距同构与其共轭空间对应：$\eta:H\to H^*$，$\eta(y)=f_y$，其中 $f_y(x)=\langle x,y\rangle$。在实空间上 $\eta$ 线性，在复空间上 $\eta$ 共轭线性。

**例 2** @181

设 $x_1,\ldots,x_n$ 是紧度量空间 $M$ 中互异点，$b_1,\ldots,b_n\in\mathbb C$，令$$\varphi(f)=b_1f(x_1)+\cdots+b_nf(x_n),\qquad f\in C(M).$$则 $\varphi:C(M)\to\mathbb C$ 是连续线性泛函，且 $\|\varphi\|=\sum_{i=1}^n|b_i|$。

**例 3** @182

互异点列 $(x_n)\subset M$、$b=(b_n)\in\ell^1$ 给出$$\varphi(f)=\sum_{n=1}^{\infty}b_nf(x_n),\quad f\in C(M),\quad \|\varphi\|=\|b\|_1.$$

**定义 (线性延拓)** @182

设 $X_0$、$Y_0$ 分别是赋范空间 $X$、$Y$ 的线性子空间。若线性算子 $T:X\to Y$ 是 $T_0:X_0\to Y_0$ 的延拓，则：

(1) $\|T_0\|\leq\|T\|$。

(2) 若 $\|T\|=\|T_0\|$，称 $T$ 是 $T_0$ 的保范延拓。

(3) 若 $Y$ 是 Banach 空间且 $X_0$ 在 $X$ 中稠密，则每个有界线性算子 $T_0:X_0\to Y$ 有唯一保范延拓 $T:X\to Y$；限制映射 $T\mapsto T|_{X_0}$ 是 $B(X,Y)$ 到 $B(X_0,Y)$ 的等距同构。

**定理 2 (Hahn–Banach)** @182

设 $Y$ 是数域 $\mathbb K$ 上赋范空间 $X$ 的线性子空间，则 $Y$ 上任意连续线性泛函 $g:Y\to\mathbb K$ 都有保范延拓 $f:X\to\mathbb K$。

**定理 3** @182

设 $L$ 是赋范空间 $X$ 的线性子空间，$x\in X$。

(1) 若 $d(x,L)>0$，则存在 $f\in L^\perp$ 使 $\|f\|=1$ 且 $f(x)=d(x,L)$。

(2) 存在 $f\in X^*$ 使 $\|f\|\leq1$ 且 $\|x\|=f(x)$；因此典则嵌入 $x\mapsto\hat x$ 保范。

(3) ${}^\perp(L^\perp)=\overline L$；$L$ 在 $X$ 中稠密当且仅当 $L^\perp=0$。

**例 4** @183

设 $S=\operatorname{span}\{x^n\exp(-x^2/2):n=0,1,\ldots\}$，则对 $1\leq p<+\infty$，$S$ 在 $L^p(\mathbb R)$ 中稠密；相应的多项式—高斯函数张成空间在 $L^p(\mathbb R^n)$ 与 $C_0(\mathbb R^n)$ 中也稠密。

**定理 4 (Banach)** @183

共轭空间可分的赋范空间是可分的。

**定理 5 (Hahn–Banach)** @183

若 $p:X\to\mathbb R$ 次线性、$g:Y\to\mathbb K$ 线性且 $\operatorname{re}g\leq p$，则 $g$ 可延拓为 $f:X\to\mathbb K$ 使 $\operatorname{re}f\leq p$；若 $p$ 是半范数，则 $|f|\leq p$。

**定义 (共轭算子)** @184

对有界线性算子 $A:X\to Y$ 和连续线性泛函 $g:Y\to\mathbb K$，令 $A^*g=gA$，即 $(A^*g)(x)=g(Ax)$。映射 $A^*:Y^*\to X^*$ 称为 $A$ 的共轭算子，满足：

(1) $A^*$ 是有界线性算子，且 $\|A^*\|=\|A\|$。

(2) $(I:X\to X)^*=(I:X^*\to X^*)$。

(3) $(0:X\to Y)^*=(0:Y^*\to X^*)$。

(4) $(b_1A_1+b_2A_2)^*=b_1A_1^*+b_2A_2^*$，且 $(BA)^*=A^*B^*$。

其二次共轭算子满足 $(BA)^{**}=B^{**}A^{**}$、$(b_1A_1+b_2A_2)^{**}=b_1A_1^{**}+b_2A_2^{**}$；在典则嵌入下，$A^{**}$ 是 $A$ 的保范延拓。

**例 5** @184

令 $S_\pm(x_n)=(x_{n\pm1})$，其中 $x_0=0$。则 $\ell^2$ 上右移算子 $S_+$ 与左移算子 $S_-$ 互为共轭算子，即 $S_+^*=S_-$、$S_-^*=S_+$。

**例 6** @184

设 $\varphi$ 是全 $\sigma$-有限测度空间 $(M,\mu)$ 上本性有界函数，$1\leq p\leq+\infty$。点态乘法算子 $m_\varphi:L^p(M,\mu)\to L^p(M,\mu)$ 满足$$\|m_\varphi\|=\|\varphi\|_\infty.$$且 $m_\varphi m_\psi=m_{\varphi\psi}$、$m_{a\varphi+b\psi}=a m_\varphi+b m_\psi$，取恒等于 $1$ 的函数 $e$ 时 $m_e=I$。

**例 7** @185

设 $T:L^2(X,\mu)\to L^2(Y,\nu)$ 由核 $K:X\times Y\to\mathbb C$ 定义，且 $K$ 关于乘积测度平方可积：$$Tf(y)=\int_Xf(x)K(x,y)\,\mu(dx).$$则 $T$ 有界，且$$T^*g(x)=\int_Y\overline{K(x,y)}g(y)\,\nu(dy).$$

**定理 6** @185

设 $L$ 是赋范空间 $X$ 的线性子空间，$\pi:X\to X/L$ 是自然投影。

(1) 商空间 $X^*/L^\perp$ 与 $L^*$ 等距同构，同构由 $[f]\mapsto f|_L$ 给出。

(2) 若 $L$ 闭，则 $\pi^*:(X/L)^*\to L^\perp$ 是等距同构。

**定理 7** @185

设 $A:X\to Y$ 是赋范空间之间的有界线性算子，则$$(\operatorname{ran}A^*)^\perp=\ker A,\qquad (\operatorname{ran}A)^\perp=\ker A^*.$$若 $A$ 有闭值域，则 $(\operatorname{cok}A)^*$ 与 $\ker A^*$ 等距同构。

#### 习题（p185–188）

**习题 1** @185

命 $e_z(f)=f(z)$，证明赋范泛函 $e_z:A^p(M)\to\mathbb C$ 是连续线性泛函。

**习题 2** @185

设 $X$ 和 $Y$ 是数域 $\mathbb K$ 上线性空间。

(1) 取定 $y\in Y$ 和线性泛函 $f:X\to\mathbb K$，命 $Ax=f(x)y$，这得线性算子 $A:X\to Y$。证明其值域维数至多为 $1$。记 $y\otimes f=A$。

(2) 证明：线性算子 $A:X\to Y$ 是有限秩算子——其值域是有限维的当且仅当 $X$ 上有（线性无关的）线性泛函 $f_1,\ldots,f_n$ 且 $Y$ 中有（线性无关的）向量 $y_1,\ldots,y_n$ 使 $A=\sum_{i=1}^ny_i\otimes f_i$。

(3) 当 $X$ 和 $Y$ 是赋范空间时，求算子范数 $\|y\otimes f\|$。

(4) 设 $A$ 同 (2)。如果 $B:Y\to Z$ 是线性算子，证明 $BA:X\to Z$ 是有限秩算子且 $BA=\sum(By_i)\otimes f_i$。如果 $D:W\to X$ 是线性算子，证明 $AD:W\to Y$ 是有限秩算子且 $AD=\sum y_i\otimes(f_iD)$。

**习题 3** @186

赋范空间之间有限秩算子 $A:X\to Y$ 是连续的当且仅当存在有限个（线性无关的）连续线性泛函 $f_1,\ldots,f_n:X\to\mathbb K$ 和（线性无关的）向量 $y_1,\ldots,y_n\in Y$ 使 $A=\sum y_i\otimes f_i$ 当且仅当 $\ker A$ 是闭集。

**习题 4 (一般矩阵问题)** @186

设 $(x_i)_{i\in J}$ 是赋范空间 $X$ 中向量簇而 $(c_i)_{i\in J}$ 是数簇，证明有 $f\in X^*$ 使 $f(x_i)=c_i$（$i\in J$）当且仅当有非负实数 $c$ 使对只有有限项非零的数列 $(t_i)_{i\in J}$ 恒成立$$\left|\sum_{i\in J}t_ic_i\right|\leq c\left\|\sum_{i\in J}t_ix_i\right\|.$$此时，$\|f\|\leq c$。

**习题 5** @186

线性泛函 $f:X\to\mathbb K$ 的范数可达是指有 $x$ 使 $\|x\|\leq1$ 且 $f(x)=\|f\|$。

(1) 说明 $\ell^1$ 上有范数不可达的线性泛函 $f$。

(2) 说明 $\ell^p$，$1<p<+\infty$ 上连续线性泛函 $f$ 都范数可达。

**习题 6** @186

试证明 $\ell^\infty$ 上有个线性泛函 $f$ 使 $x\in\ell^\infty$ 时$$\liminf_{n\to\infty}\operatorname{Re}x_n\leq\operatorname{Re}f(x)\leq\limsup_{n\to\infty}\operatorname{Re}x_n.$$

**习题 7** @186

证明：线性泛函 $f:X\to\mathbb K$ 是线性泛函组 $f_1,\ldots,f_n:X\to\mathbb K$ 的线性组合当且仅当 $f_1,\ldots,f_n$ 的公共零点是 $f$ 的零点（即 $\bigcap_{i=1}^n\ker f_i\subseteq\ker f$）。

**习题 8** @186

证明：线性泛函 $f_1,\ldots,f_n:X\to\mathbb K$ 线性无关当且仅当 $X$ 中有向量组 $e_1,\ldots,e_n$ 使 $f_i(e_j)=\delta_{ij}$（$i,j=1,2,\ldots,n$），其中 $\delta_{ij}$ 是 Kronecker 符号。

**习题 9** @186

设线性空间 $X$ 上有列线性泛函 $f,f_1,f_2,\ldots$ 使 $x\in X$ 时$$|f(x)|^3\leq|f_1(x)|^3+|f_2(x)|^3+\cdots<+\infty.$$试证明存在一组数 $(b_n)$ 使 $f(x)=b_1f_1(x)+b_2f_2(x)+\cdots$。

**习题 10** @186

证明：存在连续线性泛函 $f:\ell^\infty\to\mathbb C$ 使 $x\in\ell^\infty$ 时$$\liminf_{n\to\infty}\sum_{i=1}^n\frac{\operatorname{Re}x_i}{n}\leq\operatorname{Re}f(x)\leq\limsup_{n\to\infty}\sum_{i=1}^n\frac{\operatorname{Re}x_i}{n}.$$

**习题 11** @186

证明：存在线性泛函 $f:\ell^\infty\to\mathbb C$ 使

(1) $x\in c$ 时，$f(x)=\lim_{n\to\infty}x_n$。

(2) $f\geq0$，这表示：$x$ 的各项非负时，$f(x)\geq0$。

(3) $f$ 是移位不变的：$f(Sx)=f(x)$ 恒成立，其中 $S(x_1,x_2,\ldots)=(x_2,x_3,\ldots)$。

(4) $\|f\|=1$（满足这 4 条的 $f$ 称为一个 Banach 极限）。

**习题 12** @187

设 $X$ 和 $Y$ 是赋范空间，在 $X\times Y$ 上定义范数$$\|(x,y)\|=\max\{\|x\|,\|y\|\}.$$试证明：$F\in(X\times Y)^*$ 当且仅当有唯一 $(f,g)\in X^*\times Y^*$ 恒使 $F(x,y)=f(x)+g(y)$。此时 $\|F\|=\|f\|+\|g\|$。

**习题 13** @187

证明：$[0,1]$ 上绝对连续函数全体所成的线性空间 $A[0,1]$ 作为 $V[0,1]$ 的子空间是可分的完备空间。

**习题 14 (F. Riesz)** @187

设 $1<p<+\infty$ 而 $-\infty<a<b<+\infty$，则函数 $f:[a,b]\to\mathbb C$ 是某个 $p$ 方 Lebesgue 可积函数 $h:[a,b]\to\mathbb C$ 的不定积分，当且仅当有非负实数 $c$ 使 $P:a=x_0<\cdots<x_n=b$ 为 $[a,b]$ 的分点组时，$$\sum_{k=1}^n\frac{|f(x_k)-f(x_{k-1})|^p}{(x_k-x_{k-1})^{p-1}}\leq c.$$

**习题 15** @187

设 $Y$ 是度量空间 $X$ 的可最佳逼近集——它对每个 $x\in X$ 有最佳逼近，证明 $Y$ 是闭集。

**习题 16** @187

设 $X$ 是赋范空间而 $f$ 是 $X$ 上非零连续线性泛函，证明 $\ker f$ 是可最佳逼近集当且仅当 $X$ 中有单位向量 $x_0$ 使 $f(x_0)=\|f\|$。

**习题 17 (Kottman)** @187

无限维赋范空间 $X$ 中有单位向量序列 $(x_n)$ 使 $i\ne j$ 时，$\|x_i-x_j\|>1$。

**习题 18*** @187

设 $G$ 是交换半群（如 $\mathbb N,\mathbb Z,\mathbb R_+,\mathbb R,\mathbb T$），其半群运算记为 $(s,t)\mapsto st$。设 $\ell^\infty G$ 是 $G$ 上有界实函数全体按上确界范数所成的 Banach 空间。对于 $s\in G$ 和 $f\in\ell^\infty G$，命 $\rho_s(f)(t)=f(st)$，证明：

(1) $\rho_s:\ell^\infty G\to\ell^\infty G$ 是线性算子且 $\|\rho_s\|\leq1$。

(2) $\rho_s(f_1f_2)=\rho_s(f_1)\rho_s(f_2)$。

(3) $\rho_{st}(f)=\rho_t\rho_s(f)$。

(4) $\inf_{t\in G}\sum_{i=1}^n(f_i(t)-f_i(ts_i))\leq0$，其中 $f_i\in\ell^\infty G$ 且 $s_i\in G$。

**习题 19*** @187

在习题 18 的条件下，以 $e:G\to\mathbb C$ 代表取值恒为 $1$ 的函数，则存在线性泛函 $\varphi:\ell^\infty G\to\mathbb C$ 使：

(1) $\varphi(e)=1$ 且 $\varphi$ 是平移不变的——当 $s\in G$ 时，$\varphi\rho_s=\varphi$。

(2) $\varphi$ 是正的——当 $f\geq0$ 时，$\varphi(f)\geq0$。

**习题 20*** @188

设 $G$ 是由两个元 $a,b$ 生成的自由群，证明无线性泛函 $\varphi:\ell^\infty G\to\mathbb C$ 满足习题 19 中的条件 (1) 和 (2)。

**习题 21*** @188

证明：存在集函数 $\nu:2^{\mathbb T}\to[0,+\infty)$，它满足以下条件：

（有限可加性）$\nu(E_1\cup E_2)=\nu(E_1)+\nu(E_2)$；（平移不变性）$\nu(zE)=\nu(E)$（$z\in\mathbb T$）；（对称不变性）$\nu(E^{-1})=\nu(E)$，其中 $E^{-1}=\{z^{-1}:z\in E\}$；（相容性）$E$ 是 Borel 集时，$\nu(E)$ 为 $E$ 的弧长测度 $|E|_1$。

**习题 22*** @188

证明：存在集函数 $\mu:2^{\mathbb R}\to[0,+\infty)$，它满足以下条件：

（有限可加性）$\mu(E_1\cup E_2)=\mu(E_1)+\mu(E_2)$；（平移不变性）$\mu(x+E)=\mu(E)$；（反射不变性）$\mu(-E)=\mu(E)$；（相容性）$E$ 是 Lebesgue 可测集时，$\nu(E)$ 为 $E$ 的 Lebesgue 测度 $|E|_1$。

**习题 23** @188

设 $f$ 同习题 11，证明有 $x,y\in\ell^\infty$ 使 $f(xy)\ne f(x)f(y)$，其中 $xy$ 表示数列 $(x_ny_n)_{n=1}^\infty$。

**习题 24 (Phillips)** @188

设 $Y$ 是赋范空间 $X$ 的线性子空间，则任何有界线性算子 $A:Y\to\ell^\infty(J)$ 有保范延拓 $B:X\to\ell^\infty(J)$。

**习题 25** @188

设 $L$ 是赋范空间 $X$ 的稠密线性子空间，证明 $f\mapsto f|_L$ 是 $X^*$ 至 $L^*$ 的等距同构。

**习题 26** @188

证明线性空间 $X$ 上两个非零线性泛函 $f$ 和 $g$ 线性相关当且仅当它们有相同的核空间。

**习题 27** @188

可测空间 $(M,\mathcal S)$ 上有界可测函数 $f:M\to\mathbb C$ 全体 $L_b(M,\mathcal S)$ 按上确界范数成为 Banach 空间。证明有界复值容度 $\mu:\mathcal S\to\mathbb C$ 全体 $ba(M,\mathcal S)$ 按范数$$\|\mu\|=\sup\left\{\sum_{i=1}^n|\mu(E_i)|:E_1,\ldots,E_n\text{ 为 }M\text{ 的可测划分}\right\}$$成为 Banach 空间。线性泛函 $\varphi:L_b(M,\mathcal S)\to\mathbb C$ 连续当且仅当有唯一 $\mu\in ba(M,\mathcal S)$ 使 $f\in L_b(M,\mathcal S)$ 时 $\varphi(f)=\int_Mf\,d\mu$（积分的定义见 §4.3 习题 18）。此时 $\|\varphi\|=\|\mu\|$。

**习题 28** @188

设 $M$ 是赋范空间 $X$ 的非空子集，试证明$$\overline{\operatorname{span}}M=\bigcap\{\ker f:f\in M^\perp\}.$$

### 6.3 收敛与自反性（p189–193）

#### §6.3 收敛与自反性

赋范空间中的依范数收敛也称强收敛。放宽收敛条件得到以下收敛性。

**定义 (弱*收敛与弱收敛)** @189

设 $X$ 是赋范空间，$X^*$ 是其共轭空间。

(1) 称 $X^*$ 中序列 $(f_n)$ 弱*收敛于 $f$，若对任意 $x\in X$，$f_n(x)\to f(x)$；记为 $f_n\overset{w^*}{\longrightarrow}f$。此时$$\|f\|\leq\liminf_{n\to\infty}\|f_n\|.$$

(2) 称 $X$ 中序列 $(x_n)$ 弱收敛于 $x$，若对任意 $f\in X^*$，$f(x_n)\to f(x)$；记为 $x_n\overset{w}{\longrightarrow}x$。等价地，$(\hat x_n)$ 弱*收敛于 $\hat x$；此时 $\|x\|\leq\liminf_n\|x_n\|$。

(3) 若弱极限或弱*极限存在，则各自唯一。

(4) 设 $1\leq p<+\infty$，$q$ 是 $p$ 的共轭指数。$L^p(M,\mu)$ 中 $(f_n)$ 弱收敛于 $f$，当且仅当对任意 $g\in L^q(M,\mu)$，$$\lim_{n\to\infty}\int_M f_ng\,d\mu=\int_Mfg\,d\mu.$$同理，$L^q(M,\mu)$ 中 $(g_n)$ 弱*逼近 $g$，当且仅当对任意 $f\in L^p(M,\mu)$，相应积分收敛到 $\int_Mfg\,d\mu$。

(5) 有限维赋范空间中弱收敛与强收敛一致。

(6) 有限维赋范空间的共轭空间中弱*收敛与强收敛一致。

弱收敛不必强收敛。例如 $\ell^2$ 中标准正交序列 $(e_n)$ 弱收敛于 $0$，但 $\|e_n\|_2=1$。弱*收敛也不必强收敛；$L^\infty(\mathbb R)$ 中 $(\cos(nt))$ 弱*收敛于 $0$，但 $\|\cos(nt)\|_\infty=1$。

**定理 1** @190

若赋范空间 $X$ 可分，则 $X^*$ 中任意一致有界的序列都有弱*收敛子列；等价地，$X^*$ 的有界集是弱*列紧的。

有界线性算子序列 $A_n:X\to Y$ 与 $A:X\to Y$ 有以下三种收敛性：

(1) 一致收敛：$\|A_n-A\|\to0$；此时 $A_n^*$ 一致逼近 $A^*$。

(2) 强算子收敛：对任意 $x\in X$，$\|A_nx-Ax\|\to0$。

(3) 弱算子收敛：对任意 $x\in X$、$g\in Y^*$，$g(A_nx)\to g(Ax)$。

**例 1** @190

$\ell^2$ 上左移算子 $T(x_1,x_2,\ldots)=(x_2,x_3,\ldots)$ 满足 $\|T^n\|=1$，而 $(T^n)$ 强算子收敛于零。

**定理 2** @190

设 $(A_n:X\to Y)$ 是赋范空间之间一致有界的线性算子序列。若 $X$ 中存在集合 $E$ 使 $\operatorname{span}E$ 稠密，且 $(A_n)$ 在 $E$ 上逐点逼近线性算子 $A:X\to Y$，则 $A$ 有界且 $(A_n)$ 强算子收敛于 $A$。

**定义 (自反空间)** @190

若赋范空间 $X$ 的典则嵌入 $X\to X^{**}$ 是满射，则称 $X$ 为自反空间。自反空间具有以下性质：

(1) 自反空间是 Banach 空间。

(2) 自反空间中任意有界序列都有弱收敛子列。

(3) 若 $L$ 是自反空间 $X$ 的自反子空间，则对任意 $x\in X$，$L$ 中存在 $y$ 使 $\|x-y\|=d(x,L)$。

**例 2** @190

取 $\varphi(f)=\int_0^1f(t)\sin t\,dt$，则 $L=\ker\varphi$ 非 proximinal，故 $L^1[0,1]$ 不自反。

**定理 3 (Pettis)** @191

自反空间的闭线性子空间与共轭空间都是自反的。反之，共轭空间自反的 Banach 空间也是自反的。

#### 习题（p191–193）

**习题 1 (Schur)** @191

在 $\ell^1$ 中弱收敛的序列 $(x_n)$ 必强收敛。

**习题 2** @191

有界线性算子 $A$ 是有限秩算子时，证明 $A^*$ 是有限秩算子。

**习题 3** @191

举例说明弱收敛的算子序列不一定强收敛。

**习题 4** @191

证明：

(1) 设 $1<p<+\infty$，则 $L^p(M,\mu)$ 是自反空间。

(2) $\ell^1$ 和 $\ell^\infty$ 都不是自反空间。

(3) $C[0,1]$ 不是自反空间。

**习题 5** @191

证明：赋范空间 $X$ 是有限维的当且仅当 $X^*$ 是有限维的。此时

(1) $X$ 是自反空间且 $\dim X=\dim X^*$。

(2) $X$ 中弱收敛是依范数收敛。

(3) $X^*$ 中弱$^*$收敛是依范数收敛。

**习题 6 (有限矩量问题)** @191

设 $-\infty<a<b<+\infty$。给定实数 $b_0,\ldots,b_n$，证明有个在 $(a,b]$ 右连续的有界变差函数 $g:[a,b]\to\mathbb R$ 使$$\int_{[a,b]}x^k\,dg(x)=b_k,\qquad k=0,1,\ldots,n.$$

**习题 7 (矩量问题)** @191

设 $-\infty<a<b<+\infty$。给定实数列 $(b_n)_{n=0}^\infty$，证明：有个在 $(a,b]$ 右连续的有界变差函数 $g:[a,b]\to\mathbb R$ 使$$\int_a^b x^k\,dg(x)=b_k,\qquad k=0,1,\ldots,$$当且仅当有非负常数 $c$ 使对于实数列 $(a_i)_{i=0}^n$ 和非负整数 $n$ 成立$$\left|\sum_{i=0}^n a_ib_i\right|\leq c\max_{a\leq x\leq b}\left|\sum_{i=0}^na_ix^i\right|.$$

**习题 8** @191

设线性泛函 $\varphi:C[a,b]\to\mathbb C$ 是正泛函——当 $f\geq0$ 时 $\varphi(f)\geq0$，证明 $\varphi$ 连续且 $\|\varphi\|=\varphi(e)$，其中 $e$ 是取值恒为 $1$ 的函数。

**习题 9 (Hausdorff 定理)** @192

对于数列 $(b_n)_{n=0}^\infty$，归纳地命 $\Delta^0b_n=b_n$ 及$$\Delta^kb_n=\Delta^{k-1}b_n-\Delta^{k-1}b_{n+1},\qquad k=1,2,\ldots.$$证明：

(1) 所有 $\Delta^kb_n$（$k,n\geq0$）非负当且仅当有递增 $g\in V_0[0,1]$ 恒使$$\int_0^1x^n\,dg(x)=b_n,\qquad n=0,1,\ldots.$$

(2) 有 $g\in V_0[0,1]$ 使上式恒成立，当且仅当有非负常数 $c$ 使$$\left|\sum_{i=0}^n{n\choose i}\Delta^{n-i}b_i\right|\leq c,\qquad n=0,1,\ldots.$$

**习题 10 (Runge 定理)** @192

设 $K$ 是复平面 $\mathbb C$ 中非空紧集而 $S$ 是与 $K$ 不交但与 $\mathbb C_\infty\setminus K$ 的每个分支相交的子集，则定义域包含 $K$ 的全纯函数 $f$ 可被极点都在 $S$ 中的有理函数列在 $K$ 上一致逼近。

**习题 11** @192

(1) 设 $X$ 是数域 $\mathbb K$ 上赋范空间而 $f:X\to\mathbb K$ 是范数为 $1$ 的线性泛函，证明$$\{f(x):\|x\|<1\}=\{b\in\mathbb K:|b|<1\}.$$

(2) 暂时约定 $C[-1,1]$ 表示区间 $[-1,1]$ 上取值于 $\mathbb K$ 的连续函数全体按最大模范数所成的 Banach 空间，以 $B$ 记其单位闭球。证明有连续线性泛函 $\varphi:C[-1,1]\to\mathbb K$ 使 $\varphi(B)$ 是开集。特别地，$|\varphi|$ 在 $B$ 上不能取最大值。

**习题 12** @192

设 $X$ 是赋范空间而 $E$ 是 $X^*$ 的线性子空间，命$$ (J[x])(f)=f(x),\qquad x\in X,\ f\in E.$$证明：

(1) $J:X/{}^\perp E\to E^*$ 是有界的单线性算子。

(2) 在 $E$ 有限维时，$J$ 是等距同构。对于 $\varphi\in X^{**}$ 及 $\varepsilon>0$，有 $y\in X$ 使 $\|y\|<\|\varphi\|+\varepsilon$ 且 $f\in E$ 时，$\varphi(f)=f(y)$。

**习题 13** @192

设 $X$ 是赋范空间，固定 $\varphi\in X^{**}$ 使 $\|\varphi\|=1$。设 $E$ 是 $X^*$ 的有限维子空间而 $0<\varepsilon<1$，证明有 $z\in X$ 使 $\|z\|<1$ 且 $f\in E$ 时，$$|f(z)-\varphi(f)|\leq\varepsilon\|f\|.$$

**习题 14 (Helly 定理)** @192

设 $c_1,\ldots,c_n$ 是一组数而 $f_1,\ldots,f_n$ 是赋范空间 $X$ 上连续线性泛函，则有 $x_0\in X$ 使 $f_1(x_0)=c_1,\ldots,f_n(x_0)=c_n$ 当且仅当有非负数 $b$ 使 $a_1,\ldots,a_n$ 是任意数组时，$$\left|\sum_{i=1}^na_ic_i\right|\leq b\left\|\sum_{i=1}^na_if_i\right\|.$$此时对任意 $\varepsilon>0$，可选 $x_0$ 使 $\|x_0\|\leq b+\varepsilon$。

**习题 15** @193

找一个 Banach 空间 $X$ 上的连续线性泛函序列 $(f_n)$、一个数列 $(c_n)$ 和一个常数 $b$，使 $(a_n)$ 为只有有限项不为零的数列时，$$\left|\sum_na_nc_n\right|\leq b\left\|\sum_na_nf_n\right\|,$$但无 $x\in X$ 恒使 $f_n(x)=c_n$。

**习题 16** @193

说明 $c_0$ 上范数可达的连续线性泛函全体是 $c_0^*$ 的稠密集。

**习题 17** @193

证明：自反空间 $X$ 上连续线性泛函 $f$ 都是范数可达的。

**习题 18** @193

说明 $c_0$ 不是自反空间。

**习题 19*** @193

设 $X$ 和 $Y$ 是 Banach 空间而 $X$ 自反，证明 $X$ 与 $Y$ 拓扑同构（或等距同构）当且仅当 $Y^*$ 与 $X^*$ 拓扑同构（或等距同构）。此时 $Y$ 也自反。

**习题 20** @193

设 $X$ 是赋范空间，证明 (1)$\Rightarrow$(2)$\Leftrightarrow$(3)$\Leftrightarrow$(4)$\Leftrightarrow$(5)：

(1) $X$ 是一致凸空间：当 $\varepsilon>0$ 时，有 $\delta>0$ 使 $X$ 中单位向量 $x,y$ 适合 $\|x+y\|>2-2\delta$ 时，$\|x-y\|<\varepsilon$。

(2) $X$ 是严格赋范空间：非零向量 $x,y$ 使 $\|x+y\|=\|x\|+\|y\|$ 时，有正实数 $a$ 使 $y=ax$。

(3) $X$ 是严格凸空间：其中使 $\|x+y\|=2$ 的单位向量 $x,y$ 相等。

(4) $X$ 中单位向量 $x,y$ 与 $0<t<1$ 使 $\|tx+(1-t)y\|=1$ 时，$x=y$。

(5) $X$ 中二维的线性子空间都是严格凸的。

**习题 21* (Milman 定理)** @193

一致凸 Banach 空间 $X$ 都是自反的。

**习题 22** @193

说明 $L^p(M,\mu)$（$1<p<+\infty$）是严格凸空间但 $\ell^1$ 不严格凸。

**习题 23** @193

说明 $L^p(M,\mu)$（$1<p<+\infty$）是一致凸空间。

**习题 24 (F. Riesz 定理)** @193

设 $1<p<\infty$ 而 $L^p(M,\mu)$ 中序列 $(f_n)$ 弱收敛于 $f$。如果 $\lim_{n\to\infty}\|f_n\|_p=\|f\|_p$，证明 $\lim_{n\to\infty}\|f_n-f\|_p=0$。

**习题 25** @193

试说明 $(C[0,1],\|\cdot\|')$ 不自反但严格凸，其中$$\|f\|'=\|f\|+\left(\int_0^1|f(t)|^2\,dt\right)^{1/2}.$$

**习题 26** @193

证明：取范数 $\|x\|=|x_1|\vee|x_2|$ 后，$\mathbb R^2$ 不一致凸也不严格赋范。

### 6.4 一致有界原理（p194–196）

#### §6.4 一致有界原理

**定理 1 (一致有界原理或共鸣定理)** @194

设 $X$ 是第二纲赋范空间，$Y$ 是赋范空间，$\{A_i:X\to Y\mid i\in J\}$ 是有界线性算子族。以下条件等价：

(1) 一致有界：$\sup_{i\in J}\|A_i\|<+\infty$。

(2) 强算子有界：对每个 $x\in X$，$\sup_{i\in J}\|A_ix\|<+\infty$。

(3) 弱算子有界：对每个 $x\in X$ 和 $g\in Y^*$，$\sup_{i\in J}|g(A_ix)|<+\infty$。

**引理 (Gelfand 引理)** @194

设 $p:X\to\mathbb R$ 是第二纲赋范空间 $X$ 下半连续的次线性泛函。则存在 $c\geq0$ 使 $p(x)\leq c\|x\|$ 对所有 $x\in X$ 成立，因而 $p$ 连续。

**定理 2 (Banach–Steinhaus)** @194

设 $X$ 是第二纲赋范空间，$Y$ 是赋范空间。有界线性算子列 $(A_n:X\to Y)$ 逐点收敛到映射 $A:X\to Y$，则 $(A_n)$ 一致有界，$A$ 是有界线性算子，且$$\|A\|\leq\lim_{n\to\infty}\|A_n\|.$$

**定理 3 (强有界与弱有界)** @195

设 $X$ 是赋范空间。子集 $S\subseteq X$ 强有界，当且仅当它弱有界，即对每个 $f\in X^*$，$f(S)$ 有界。若 $X$ 是第二纲空间，则 $X^*$ 的子集强有界，当且仅当它弱$^*$有界。

**定理 4 (Steklov–Szegő)** @195

设求积公式列为 $\varphi_n(f)=f(x_{n1})c_{n1}+\cdots+f(x_{nl_n})c_{nl_n}$，其中 $a\leq x_{n1}<\cdots<x_{nl_n}\leq b$ 且 $c_{ni}$ 为常数。对任意连续函数 $f:[a,b]\to\mathbb C$，有$$\lim_{n\to\infty}\varphi_n(f)=\int_a^b f(x)\,dx$$当且仅当 $\sup_{n\geq1}\sum_{i\leq l_n}|c_{ni}|<+\infty$ 且上述收敛公式对所有多项式 $f$ 成立。

#### 习题（p195–197）

**习题 1** @195

设 $X$ 是 Banach 空间。设 $(f_n)$ 是 $X^*$ 中弱$^*$ 基本序列：$x\in X$ 时，$$ \lim_{m,n\to\infty}(f_n(x)-f_m(x))=0. $$证明 $(f_n)$ 弱$^*$ 收敛。

**习题 2** @195

设数列 $(a_n)$ 使 $x\in\ell^1$ 时级数 $\sum_{n=1}^{\infty}a_nx_n$ 的 Cauchy 和存在，证明 $(a_n)$ 是有界的。

**习题 3** @195

设 $1\le p\le +\infty$，而 $(M,\mu)$ 是完备 $\sigma$-有限测度空间。证明可测函数 $h:M\to\mathbb C$ 本性有界当且仅当$$ \{hf:f\in L^p(M,\mu)\}\subseteq L^p(M,\mu). $$

**习题 4** @196

试证明 $C[a,b]$ 中序列 $(f_n)$ 弱收敛于 $f$ 当且仅当 $(f_n)$ 一致有界（即按上确界范数有界）且 $(f_n)$ 点态收敛于 $f$。

**习题 5** @196

设 $Y$ 是 Banach 空间 $X$ 的稠密线性子空间，$\{f_n\mid n\ge1\}$ 是 $X^*$ 中无界序列。如果 $y\in Y$ 时 $\sup_{n\ge1}|f_n(y)|<+\infty$，证明 $Y$ 是 $X$ 的第一纲集。

**习题 6** @196

设 $1\le p<+\infty$，证明 $L^p[a,b]$ 的子集 $C[a,b]$ 是第一纲集。

**习题 7** @196

证明 $L^1(M,\mu)$ 中序列 $(f_n)$ 弱收敛于零当且仅当 $\sup_{n\ge1}\|f_n\|_1<+\infty$ 且当 $E$ 是 $M$ 的可测集时，$$ \lim_{n\to\infty}\int_E f_n\,d\mu=0. $$

**习题 8** @196

设 $X$ 是 Banach 空间，$Y$ 是自反空间。设有界线性算子序列 $(T_n:X\to Y)$ 使 $x\in X$ 及 $g\in Y^*$ 时，数列 $(g(T_nx))_{n=1}^{\infty}$ 收敛。证明 $(T_n)$ 一致有界并且弱算子收敛于一个有界线性算子 $T:X\to Y$。

**习题 9** @196

设 $1\le p\le +\infty$ 而 $q$ 是 $p$ 的共轭数。设 $g:M\to\mathbb C$ 是可测函数，使 $f\in L^p(M,\mu)$ 时 $gf$ 可积，证明 $\|g\|_q<+\infty$。

**习题 10** @196

设 $X_i$ 与 $Y$ 是数域 $\mathbb K$ 上线性空间。称映射 $T:\prod_{i=1}^{n}X_i\to Y$ 是多重线性算子，是指当 $a_1\in X_1,\ldots,a_n\in X_n$ 且 $i=1,\ldots,n$ 时，截口$$ x_i\longmapsto T(a_1,\ldots,a_{i-1},x_i,a_{i+1},\ldots,a_n) $$是 $X_i$ 到 $Y$ 的线性算子。

在诸 $X_i$ 与 $Y$ 是赋范空间时，称 $T$ 是有界的，是指$$ \sup\{\|T(x)\|:\|x_1\|<1,\ldots,\|x_n\|<1\}<+\infty. $$现设 $X$ 是第二纲的，映射 $T:X\times Y\to Z$ 使截口 $T(x,\cdot):x\in X$ 与 $T(\cdot,y):y\in Y$ 都是有界线性算子，证明 $T$ 是有界双重线性算子。

**习题 11** @196

在复系数多项式环 $\mathbb C[x]$ 上定义范数$$ \|f\|=\int_0^1|f(x)|\,dx $$和双线性型$$ \varphi(f,g)=\int_0^1f(x)g(x)\,dx, $$证明 $\varphi$ 是无界双线性型。

**习题 12** @196

设 $(f_n)$ 是 Banach 空间 $X$ 上一列连续线性泛函使 $x\in X$ 时 $\sum_{n\ge1}|f_n(x)|$ 收敛，证明有常数 $c$ 使 $\varphi\in X^{**}$ 时$$ \sum_{n\ge1}|\varphi(f_n)|\le c\|\varphi\|. $$

**习题 13** @196

设赋范空间 $X$ 中序列 $(x_n)$ 使 $f\in X^*$ 时 $\sum_{n\ge1}|f(x_n)|<+\infty$，证明有常数 $c\ge0$ 使$$ \sum_{n\ge1}|f(x_n)|\le c\|f\|. $$

**习题 14 (Gelfand)** @197

可分 Banach 空间 $X$ 的子集 $E$ 是列紧当且仅当 $X$ 上弱$^*$ 收敛的连续线性泛函序列 $(f_n)$ 在 $E$ 上一致收敛。

**习题 15** @197

设 $X$ 是 Banach 空间而 $A:X\to\ell^\infty$ 是线性算子。将 $Ax$ 的第 $i$ 项记为 $f_i(x)$，证明 $A$ 有界当且仅当 $(f_i)$ 是弱$^*$ 有界的连续线性泛函。

**习题 16** @197

用反证法与滑背法（参见 §6.3 习题 1）证明：Banach 空间 $X$ 到赋范空间 $Y$ 的强算子有界的有界线性算子簇 $\mathcal T$ 是一致有界的。

**习题 17** @197

设 $X$ 和 $Y$ 是 $\ell^0$ 并分别赋以 $\ell^1$-范数和 $\ell^\infty$-范数。令 $f_n(x)=nx_n$，得连续线性泛函 $f_n:X\to\mathbb C$。试说明 $\{f_n\mid n\ge1\}$ 是弱$^*$ 有界的但非强有界的。令 $Ax=x$，证明线性算子 $A:X\to Y$ 可逆且有界，但逆 $A^{-1}$ 是无界闭算子。

**习题 18 (奇点凝聚原理)** @197

设 $X$ 与 $Y_n$ 是赋范空间。对于 $\mathcal T_n\subseteq B(X,Y_n)$，令$$ E=\{x\in X\mid \forall n\in\mathbb N:\sup_{A\in\mathcal T_n}\|Ax\|=+\infty\}. $$如果 $X$ 是第二纲的且 $\mathcal T_n$ 都是无界集，则 $E$ 是 $X$ 的第二纲集。

**习题 19** @197

设线性算子 $A:c\to c$ 由一个无限阶复值矩阵 $[a_{ij}]_{i,j\ge1}$ 所诱导：$$ y=Ax\quad\text{当且仅当}\quad y_n=\sum_{j=1}^{\infty}a_{nj}x_j $$（这是 Cauchy 和）。证明 $A$ 是有界线性算子且$$ \|A\|=\sup_{n\ge1}\sum_{j=1}^{\infty}|a_{nj}|. $$

### 6.5 开映射与闭算子（p197–202）

#### §6.5 开映射与闭算子

**定理 1 (开映射定理，Banach)** @197

设 $A:X\to Y$ 是 Banach 空间之间的有界线性算子。若 $A$ 满射，则 $A$ 是开映射。若 $A$ 不满射但值域闭，则限制映射 $A:X\to\operatorname{ran}A$ 是开映射。

**例 1 (加法映射)** @198

赋范空间 $X$ 上的加法映射 $f:X\times X\to X$，$f(x,y)=x+y$，是开映射。

**例 2 (非 Banach 空间上的逆算子)** @198

在 $\ell^0$ 上取 $\ell^2$ 范数。算子 $A:\ell^0\to\ell^0$，$A(x_n)=(x_n/n)$，有界且可逆，但 $A^{-1}(x_n)=(nx_n)$ 无界。

**定理 2 (逆算子定理，Banach)** @198

设 $A:X\to Y$ 是 Banach 空间之间的有界线性算子。若 $A$ 可逆，则 $A^{-1}:Y\to X$ 有界。等价地，Banach 空间之间的可逆有界线性算子是拓扑同构。若 $A$ 不满射而值域闭，则 $A:X\to\operatorname{ran}A$ 是拓扑同构。

**推论 3 (范数等价定理)** @198

设线性空间 $X$ 上的两个范数 $\|\cdot\|$ 与 $\|\cdot\|'$ 都使 $X$ 成为 Banach 空间。若 $\|\cdot\|$ 弱于 $\|\cdot\|'$，则这两个范数等价。

**定义 (闭算子)** @198

设 $A:X\to Y$ 是度量空间之间的映射，其图像为$$\operatorname{gr}A=\{(x,Ax):x\in X\}\subseteq X\times Y.$$若图像是闭集，则称 $A$ 为闭映射。等价地，当 $x_n\to x$ 且 $Ax_n\to y$ 时，必有 $Ax=y$。线性空间之间的线性映射若为闭映射，则称为闭算子。

**例 3 (微分算子是闭算子)** @198

将 $C^1[0,1]$ 视为 $C[0,1]$ 的赋范子空间，则微分算子 $D:C^1[0,1]\to C[0,1]$，$Df=f'$，是闭算子。

**定理 4 (闭图像定理，Banach)** @199

设 $A:X\to Y$ 是 Banach 空间之间的线性算子。若 $A$ 是闭算子，则 $A$ 有界。

**例 4 (全纯乘子有界)** @199

设 $M\subset\mathbb C$ 是有界开集，$1\leq p<+\infty$，且 $\varphi:M\to\mathbb C$ 全纯。若对每个 $f\in A^p(M)$，点乘积 $\varphi f$ 仍属于 $A^p(M)$，则 $\varphi$ 有界。

**定义 (补子空间)** @199

两两交为零的子空间之和记为直和。$L\subseteq X$ 代数可补，当且仅当有幂等算子 $P$ 使 $\operatorname{ran}P=L$。Banach 空间 $X$ 的闭子空间 $L$ 拓扑可补，当且仅当有界投影 $P$ 满足 $\operatorname{ran}P=L$，也当且仅当 $X=L\oplus M$（$M$ 闭）。有限维或有限余维的闭子空间均拓扑可补。

**定理 5** @199

设 $X_1,\ldots,X_n$ 是线性空间 $X$ 的子空间。以下条件等价：

(1) $X$ 是 $X_1,\ldots,X_n$ 的代数直和。

(2) 线性算子 $A:\prod_{i=1}^nX_i\to X$，$A(x_1,\ldots,x_n)=\sum_{i=1}^n x_i$，可逆。

(3) 存在两两正交的幂等算子 $P_1,\ldots,P_n$，使 $P_i(X)=X_i$ 且 $\sum_{i=1}^nP_i=I$。

#### 习题（p200–203）

**习题 1** @200

当 $X$ 是赋范空间时，证明数乘 $\mathbb K^\times\times X\to X$，$(a,x)\mapsto ax$ 是开映射，其中 $\mathbb K^\times$ 是 $\mathbb K$ 中非零数的全体。

**习题 2** @200

令 $X=C[0,1]$ 和它的子空间 $Y=\{f\in C^1[0,1]\mid f(0)=0\}$。令$$ (Af)(t)=\int_0^t f(s)\,ds,\quad f\in X. $$说明线性算子 $A:X\to Y$ 有界且可逆，但 $A^{-1}$ 无界。

**习题 3** @200

设线性空间 $X$ 上有两个完备范数 $\|\cdot\|_1$ 与 $\|\cdot\|_2$。证明以下条件等价：

(1) $\|\cdot\|_1$ 与 $\|\cdot\|_2$ 是等价范数。

(2) $(X,\|\cdot\|_1)$ 与 $(X,\|\cdot\|_2)$ 中共同的基本序列在两个空间中极限一致。

(3) $(X,\|\cdot\|_2)$ 中强收敛的序列在 $(X,\|\cdot\|_1)$ 中弱收敛且两个极限一致。

**习题 4** @200

令 $f(x,y)=(y,x)$，证明 $f:X\times Y\to Y\times X$ 是同胚。在 $X$ 和 $Y$ 是赋范空间时，$f$ 是拓扑同构。

**习题 5** @200

证明：闭图像定理 $\Rightarrow$ 逆算子原理 $\Rightarrow$ 开映射原理。

**习题 6** @200

设 $1\le p\le+\infty$，而线性泛函 $\varphi:L^p(M,\mu)\to\mathbb C$ 是正的——（几乎处处）非负的 $f\in L^p(M,\mu)$ 都使 $\varphi(f)\ge0$。证明 $\varphi$ 是连续的。

**习题 7** @200

设线性算子 $T:L^{p_1}(M,\mu)\to L^{p_2}(M,\mu)$ 满足条件：（几乎处处）非负的 $f\in L^{p_1}(M,\mu)$ 使 $T(f)$ 也（几乎处处）非负。试证明 $T$ 是有界的。

**习题 8** @200

证明：维数相同的有限维赋范空间 $X$ 和 $Y$ 都拓扑同构。

**习题 9** @200

设 $X$ 与 $Y$ 是 $c_0$ 中如下定义的闭线性子空间：$$ X=\{x\in c_0\mid \forall i\ge1:\ x_{2i}=2i\,x_{2i-1}\}, $$$$ Y=\{y\in c_0\mid \forall j\ge1:\ y_{2j-1}=0\}. $$说明 $X+Y$ 是 $c_0$ 中不闭的稠密集。

以上练习说明了两个闭线性子空间之和不必是闭线性子空间。

**习题 10** @200

设 $(e_n)_{n=1}^{\infty}$ 是赋范空间 $X$ 中序列且 $X$ 中每个向量 $x$ 对应唯一数列 $(f_n(x))_{n=1}^{\infty}$，使级数 $\sum_{i=1}^{\infty}f_i(x)e_i$ 的 Cauchy 和为 $x$，证明 $(e_n)$ 是线性无关的而 $(f_n)$ 是线性泛函序列，恒使 $f_i(e_j)=\delta_{ij}$。

**习题 11** @201

设 $(e_n)_{n=1}^{\infty}$ 是 Banach 空间 $X$ 中序列。证明以下条件等价：

(1) $X$ 中每个向量 $x$ 对应唯一一系数列 $(f_n(x))_{n=1}^{\infty}$，使级数 $\sum_{i=1}^{\infty}f_i(x)e_i$ 的 Cauchy 和为 $x$。此时 $f_n$ 都是连续线性泛函，称 $(e_n)$ 是 $X$ 的 Schauder 基。

(2) $X$ 中序列 $(e_n)$ 线性无关且 $X$ 上有强算子逼近恒等算子的有界幂等算子子序列 $(P_n)$ 使 $i\le n$ 时 $P_ne_i=e_i$，而 $i>n$ 时 $P_ne_i=0$。此时 $X$ 上有个等价范数 $\|\cdot\|'$ 使$$ \|x\|'=\sup\{|P_nx|:n\ge1\}. $$

(3) $X$ 为 $\{e_n\mid n\ge1\}$ 的闭线性包（从而 $X$ 可分），进而有常数 $c$ 使 $(a_n)$ 是数列且 $n\le m$ 时，$$ \left\|\sum_{i=1}^n a_ie_i\right\|\le c\left\|\sum_{i=1}^m a_ie_i\right\|. $$

**习题 12** @201

当 $1\le p<+\infty$ 时，$\ell^p$ 具 Schauder 基 $\{e_n\mid n\ge1\}$，其中 $e_n$ 是第 $n$ 项为 1、其他项为 0 的数列。

**习题 13** @201

空间 $C[0,1]$ 是否有个 Schauder 基 $(e_n)_{n=0}^{\infty}$ 使 $e_n(t)=t^n$？

**习题 14 (Mazur 引理)** @201

设 $X$ 是无限维 Banach 空间而 $L$ 是其有限维子空间。设 $0<c<1$，则 $X$ 中有个单位向量 $x$ 使 $y\in L$ 且 $a\in\mathbb K$ 时，$$ \|y\|\le(1+c)\|y+ax\|. $$

**习题 15** @201

证明：无限维 Banach 空间 $X$ 有个具 Schauder 基的闭线性子空间。

**习题 16** @201

证明以下结论：

(1) 对于正整数 $n$，有唯一非负整数对 $(k,i)$ 使 $i<2^k$ 且 $n=2^k+i$。如果 $(l,j)$ 也是非负整数对使 $0\le j<2^l$ 且 $m=2^l+j$，证明 $n<m$ 当且仅当 $k<l$ 或 $k=l$ 但 $i<j$。

(2) 令 $n$ 和 $(k,i)$ 同 (1)，而 $f_n$ 是 $(0,1]$ 的子区间 $\left(\frac{i}{2^k},\frac{i+1}{2^k}\right]$ 的特征函数。设 $E=\operatorname{span}\{f_n\mid n\in\mathbb Z_+\}$ 而 $1\le p<+\infty$，则 $E$ 稠于 $L^p(0,1]$。

(3) 令 $e_1=f_1$ 而 $e_{2^k+i}=f_{2^k+2i-2}-f_{2^k+2i-1}$，其中 $(k,i)$ 是正整数对使 $i\le2^{k-1}$，则所谓的 Haar 系 $(e_n)_{n=1}^{\infty}$ 是 $L^p[0,1]$ 的 Schauder 基。

(4) 当 $0\le t\le1$ 时，令 $g_1(t)=1$ 而 $g_n(t)=\int_0^t e_{n-1}(s)\,ds$，证明所谓的 Schauder 系 $(g_n)_{n=1}^{\infty}$ 是 $C[0,1]$ 的 Schauder 基。

**习题 17** @201

设 $A:X\to Y$ 是赋范空间之间有界的有限秩算子，证明 $X/\ker A$ 与 $\operatorname{ran}A$ 拓扑同构。

**习题 18** @202

设 $\|\cdot\|_1$ 和 $\|\cdot\|_2$ 是线性空间 $X$ 上的范数，证明 $\|\cdot\|_1$ 弱于 $\|\cdot\|_2$ 当且仅当恒等算子$$ I:(X,\|\cdot\|_2)\to(X,\|\cdot\|_1) $$是有界线性算子。

**习题 19** @202

设 $A:X\to Y$ 是赋范空间之间的线性算子使 $g\in Y^*$ 时 $gA$ 是 $X$ 上连续线性泛函，证明 $A$ 有界。

**习题 20** @202

设 $1\le p<+\infty$，证明线性算子 $A:L^p(M,\mu)\to L^p(M,\mu)$ 有界当且仅当 $\lim_{n\to\infty}\|f_n-f\|_p=0$ 时 $(Af_n)$ 依测度收敛于 $Af$。

**习题 21** @202

找个 Banach 空间之间有界线性算子 $A:X\to Y$ 使其值域不闭。

**习题 22 (Banach 空间的第一同构定理)** @202

设 $A:X\to Y$ 是 Banach 空间有闭值域的有界线性算子，则 $X/\ker A$ 与 $\operatorname{ran}A$ 拓扑同构。

**习题 23 (Banach–Mazur，1933)** @202

设 $X$ 是可分 Banach 空间，则 $\ell^1$ 有个闭线性子空间 $M$ 使 $\ell^1/M$ 与 $X$ 拓扑同构。

**习题 24** @202

设 $L$ 是赋范空间 $X$ 的闭线性子空间而 $\pi:X\to X/L$ 是自然投影，证明共轭算子$$ \pi^*:(X/L)^*\to X^* $$是保范算子且 $\operatorname{ran}\pi^*=L^\perp$。进而证明：

(1) 空间 $X$ 完备当且仅当 $L$ 与 $X/L$ 都完备。

(2) 空间 $X$ 可分当且仅当 $L$ 与 $X/L$ 都可分。

(3) 空间 $X$ 自反当且仅当 $L$ 与 $X/L$ 都自反。

(4) 空间 $X$ 有限维当且仅当 $L$ 与 $X/L$ 都有限维。

一般地，与赋范空间 $X$ 有关的性质 $P$ 称为三空间性质是指：若 $L$ 为 $X$ 的闭线性子空间，则 $X$ 有性质 $P$ 当且仅当 $L$ 与 $X/L$ 有性质 $P$。

**习题 25** @202

赋范空间之间有闭核空间的有限秩算子 $A:X\to Y$ 连续且有闭值域，此时 $X$ 完备（可分或自反）当且仅当 $\ker A$ 完备（可分或自反）。

**习题 26** @202

设 $X$ 和 $Y$ 是赋范空间而 $L$ 是 $X$ 的闭线性子空间使 $X/L$ 是有限维的，证明任何有界线性算子 $A:L\to Y$ 有个连续线性延拓 $B:X\to Y$。

**习题 27** @202

设 $X$ 是 Banach 空间，证明以下条件等价：

(1) 当 $Y$ 是 Banach 空间且 $X$ 是其闭线性子空间时，有个有界幂等算子 $P:Y\to Y$ 使 $P(Y)=X$。此时称 $X$ 是内射 Banach 空间。

(2) 当 $Y$ 是 Banach 空间且 $J:X\to Y$ 是下有界的有界线性算子时，有个有界线性算子 $Q:Y\to X$ 使 $QJ$ 为 $X$ 上恒等算子。

(3) 当 $Y$ 和 $Z$ 是 Banach 空间且 $Y$ 以 $X$ 为子空间时，任何有界线性算子 $A:X\to Z$ 都有连续线性延拓 $B:Y\to Z$。

(4) 当 $Y$ 和 $Z$ 是 Banach 空间且 $Y$ 以 $Z$ 为子空间时，任何有界线性算子 $A:Z\to X$ 都有连续线性延拓 $B:Y\to X$。

**习题 28** @203

设 $X$ 是赋范空间，证明以下条件等价：

(1) 当 $Y$ 是赋范空间而 $Z$ 是 $Y$ 的子空间时，任何有界线性算子 $A:Z\to X$ 都有连续线性延拓 $B:Y\to X$。此时 $X$ 是内射 Banach 空间。

(2) 任何赋范空间 $Z$ 中与 $X$ 拓扑同构的子空间在 $Z$ 中都拓扑可补。

(3) 任何 $\ell^\infty(E)$ 中与 $X$ 拓扑同构的子空间在 $\ell^\infty(E)$ 中拓扑可补。

**习题 29** @203

设 $X$ 是 Banach 空间，常数 $c\ge1$。以下条件等价：

(1) 当 $Y$ 是以 $X$ 为闭线性子空间的 Banach 空间时，存在有界幂等算子 $P:Y\to Y$ 使 $P(Y)=X$ 且 $\|P\|\le c$。

(2) 当 $Y$ 是以 $X$ 为闭线性子空间的 Banach 空间时，有界线性算子 $A:X\to Z$ 都有线性延拓 $B:Y\to Z$ 使 $\|B\|\le c\|A\|$。

(3) 当 $Y$ 和 $Z$ 是 Banach 空间且 $Y$ 以 $Z$ 为子空间时，有界线性算子 $A:X\to Z$ 有线性延拓 $B:Y\to Z$ 使 $\|B\|\le c\|A\|$。

**习题 30*** @203

设 $(e_i)_{i\in J}$ 和 $(f_i)_{i\in J}$ 是 Banach 空间 $X$ 的双正交系：$\{e_i\mid i\in J\}\subset X$ 且 $\{f_i\mid i\in J\}\subset X^*$，恒使 $f_i(e_j)=\delta_{ij}$。

(1) 设 $x\in X$ 且 $F$ 取遍 $J$ 的有限子集时 $\sup_F\left\|\sum_{i\in F}f_i(x)e_i\right\|<+\infty$，证明对任何 $x\in\overline{\operatorname{span}}\{e_i\mid i\in J\}$ 成立$$ x=\sum_{i\in J}f_i(x)e_i. $$

(2) 设 $f\in X^*$ 且 $F$ 取遍 $J$ 的有限子集时 $\sup_F\left\|\sum_{i\in F}f(e_i)f_i\right\|<+\infty$，证明对任何 $f\in\overline{\operatorname{span}}\{f_i\mid i\in J\}$ 成立$$ f=\sum_{i\in J}f(e_i)f_i. $$

### 6.6 凸集与超平面（p203–208）

#### §6.6 凸集与超平面

**定义 (超平面)** @203

设 $f$ 是线性空间 $X$ 上的非零实线性泛函。对实数 $b$，水平集 $(f=b)=\{x:f(x)=b\}$ 称为 $X$ 中的超平面。若 $f(x_0)=1$，则$$ (f=b)=b x_0+\ker f, $$即它是 $\ker f$ 的平移。

**定义 (Minkowski 泛函)** @203

设 $E$ 是线性空间 $X$ 中含原点的吸收集。对任意 $x\in X$，令$$ p_E(x)=\inf\{t\ge0:x\in tE\}. $$称 $p_E:X\to\mathbb R$ 为 $E$ 的 Minkowski 泛函，简记为 $p$。它满足：

(1) 非负性：$0\le p_E(x)<+\infty$ 且 $p_E(0)=0$；

(2) 正齐次性：$p_E(tx)=t p_E(x)$，$t>0$；

(3) 次可加性：$p_E(x+y)\le p_E(x)+p_E(y)$；

(4) $r>0$ 时，$\{p_E<r\}\subseteq rE\subseteq\{p_E\le r\}$。

若 $E$ 还是均衡集，即 $|c|\le1$ 蕴含 $cE\subseteq E$，则 $p_E(ax)=|a|p_E(x)$，$a\in\mathbb K$。

**例 1 (范数球的 Minkowski 泛函)** @204

设 $X$ 是赋范空间、$r>0$。开球 $(X)_r$ 与闭球 $[X]_r$ 都是均衡吸收凸集，其 Minkowski 泛函均为$$ p(x)=\frac{\|x\|}{r}. $$

**定理 1 (凸集分离定理)** @204

设 $A,B$ 是赋范空间 $X$ 中不交的凸集。

(1) 若 $A$ 有内点，则存在非零 $f\in X^*$，使$$ \sup\operatorname{Re}f(A)\le\inf\operatorname{Re}f(B). $$

(2) 若 $d(A,B)>0$，则存在 $f\in X^*$，使$$ \sup\operatorname{Re}f(A)<\inf\operatorname{Re}f(B). $$

这里 $\operatorname{Re}f$ 表示 $f$ 的实部；当 $X$ 本身是实空间时，$\operatorname{Re}f=f$。

定理 1(1) 的“$A$ 有内点”条件不能省略：在 $L^2[0,1]$ 中令$$ E_c=\{f\in C[0,1]:f(0)=c\}. $$当 $a\ne b$ 时，$E_a,E_b$ 不交且在 $L^2[0,1]$ 中稠密；任意非零连续线性泛函 $\varphi$ 都有 $\operatorname{Re}\varphi(E_c)=\mathbb R$。

定理 1(2) 的 $d(A,B)>0$ 条件也不能省略。例如在 $\mathbb R^2$ 中取$$ A=\{(x,y):x\ge1,\ xy\ge1\},\qquad B=\{(x,y):y=0\}. $$这两个不交闭凸集的距离为零，且不存在严格分离它们的线性泛函。

**定理 2 (S. Mazur)** @204

设赋范空间 $X$ 中序列 $(x_i)$ 弱收敛于 $x$，则存在强收敛到 $x$ 的序列 $(y_n)$，使每个 $y_n$ 都是 $\{x_i\}$ 的凸组合。

**定义 (端点)** @204

设 $E$ 是凸集。若 $x_0\in E$ 不能表示成 $E$ 中两个不同点的凸组合，则称 $x_0$ 为 $E$ 的端点，全体端点记为 $\operatorname{ext}E$。

**例 2 ($c_0$ 单位球)** @204

$c_0$ 的单位闭球没有端点。对任意 $x\in B$，取 $n$ 使 $|x_n|<1/2$，令$$ y^\pm=(x_1,\ldots,x_{n-1},x_n\pm1/2,x_{n+1},\ldots). $$则 $y^\pm\in B$ 且 $x=(y^++y^-)/2$。

**例 3 ($C_0(\mathbb R^n)$ 单位球)** @204

类似例 3，$C_0(\mathbb R^n)$ 的单位闭球也没有端点。

**例 4 ($L^p$ 单位球)** @204

设 $1\le p<+\infty$。书中给出的结论是：$L^p(M,\mu)$ 中每个单位向量都是单位闭球的端点。

**例 5 ($L^\infty$ 单位球)** @205

设 $B$ 是 $L^\infty(M,\mu)$ 的单位闭球。固定 $f\in B$，则 $f$ 是 $B$ 的端点当且仅当 $|f|=1$ 几乎处处。

**例 6 ($c$ 单位球)** @205

$c$ 中单位闭球的点 $x=(x_i)$ 是端点，当且仅当 $|x_i|=1$ 对每个 $i$ 成立。

**定理 3 (Krein–Milman)** @205

设 $E$ 是局部凸空间（如赋范空间）中的紧凸集，则 $E$ 有端点，且$$ E=\overline{\operatorname{co}}(\operatorname{ext}E). $$

#### 习题（p204–208）

**习题 1** @204

设 $E$ 是 $X$ 中的吸收凸闭集而 $p$ 是其 Minkowski 泛函。证明：

(1) $p:X\to\mathbb R$ 下半连续且 $E=\{p\le1\}$。

(2) $p$ 连续当且仅当 $E$ 是原点的邻域。

(3) $X$ 是第二纲空间时，$p$ 是连续的（从而 $E$ 是原点的一个邻域）。

**习题 2** @204

证明：赋范空间 $X$ 的凸集 $E$ 是闭集当且仅当它对弱极限闭。

**习题 3** @204

设 $f$ 是自反空间 $X$ 上连续线性泛函，试证明 $\operatorname{re}f$ 限制在 $X$ 的任何有界凸闭集 $M$ 上都能达到最大值。

**习题 4** @204

设 $M$ 是自反空间 $X$ 的凸闭集，证明 $M$ 对原点有最佳逼近。

**习题 5** @204

设 $E$ 和 $U$ 分别是赋范空间 $X$ 中有界凸开集和单位开球，证明有同胚 $f:X\to X$ 使 $f(E)=U$。

**习题 6** @205

设 $E$ 是线性空间 $X$ 中凸集。任取函数 $f:E\to\overline{\mathbb R}$。证明：

(1) $f$ 是下凸函数——当 $0\le s\le1$ 且 $x,y\in E$ 时，$$ f(sx+(1-s)y)\le sf(x)+(1-s)f(y). $$当且仅当 $t_i\ge0$ 使 $\sum_{i=1}^n t_i=1$ 且 $x_i\in E$ 时，$$ f(t_1x_1+\cdots+t_nx_n)\le t_1f(x_1)+\cdots+t_nf(x_n). $$此时 $f$ 是拟下凸函数——任何实数 $c$ 使 $\{f\le c\}$ 是凸集。

(2) $f$ 是上凸函数——当 $0\le s\le1$ 且 $x,y\in E$ 时，$$ f(sx+(1-s)y)\ge sf(x)+(1-s)f(y). $$当且仅当 $t_i\ge0$ 使 $\sum_{i=1}^n t_i=1$ 且 $x_i\in E$ 时，$$ f(t_1x_1+\cdots+t_nx_n)\ge t_1f(x_1)+\cdots+t_nf(x_n). $$此时 $f$ 是拟上凸函数——任何实数 $c$ 使 $\{f\ge c\}$ 是凸集。

**习题 7** @205

设 $E$ 是赋范空间 $X$ 中凸开集。设 $f:E\to\mathbb R$ 满足$$ f\left(\frac{x_1+x_2}{2}\right)\le\frac{f(x_1)+f(x_2)}2, $$证明 $f$ 上半连续当且仅当 $f$ 局部有界——对任何 $x_0\in E$ 有个 $r>0$ 使$$ \sup\{f(x):\|x-x_0\|<r\}<+\infty. $$

**习题 8** @205

设 $E$ 是赋范空间 $X$ 的子集。设函数 $f:E\to\overline{\mathbb R}$ 是弱序列上半连续的——在 $E$ 中 $(x_n)$ 弱逼近 $x$ 时，$\limsup_{n\to\infty}f(x_n)\le f(x)$。证明 $f$ 是上半连续函数。

**习题 9** @205

设 $E$ 是赋范空间 $X$ 的子集。设函数 $f:E\to\overline{\mathbb R}$ 是弱序列下半连续的——在 $E$ 中 $(x_n)$ 弱逼近 $x$ 时，$f(x)\le\liminf_{n\to\infty}f(x_n)$。证明 $f$ 是下半连续函数。

**习题 10*** @205

设 $E$ 是赋范空间 $X$ 的凸闭集，$f:E\to\overline{\mathbb R}$ 下半连续且拟下凸，证明 $f$ 弱下半连续：当 $x_0\in E$ 且 $E$ 中 $x$ 弱逼近 $x_0$ 时，$$ f(x_0)\le\liminf_{x\to x_0}f(x). $$

**习题 11*** @205

设 $E$ 是赋范空间 $X$ 的凸闭集。如果 $f:E\to\overline{\mathbb R}$ 是上半连续的拟上凸函数，证明 $f$ 弱上半连续：当 $x_0\in E$ 且 $E$ 中 $x$ 弱逼近 $x_0$ 时，$$ \limsup_{x\to x_0}f(x)\le f(x_0). $$

**习题 12 (Zabreiko 引理)** @206

设 $X$ 是 Banach 空间而半范数 $p:X\to\mathbb R$ 是可列次可加的——当 $X$ 中级数 $\sum_nx_n$ 有 Cauchy 和时，$p(\sum_nx_n)\le\sum_np(x_n)$，则 $p$ 是连续的。

**习题 13** @206

用习题 11 证明开映射定理。

**习题 14** @206

设 $L$ 是赋范空间 $X$ 的自反子空间，证明 $L$ 中有界序列 $(x_n)$ 必有弱收敛的子列，其弱极限在 $L$ 中。进而 $L$ 对任何 $x\in X$ 的最佳逼近存在。

**习题 15** @206

证明：复 Banach 空间 $X$ 自反当且仅当它作为实 Banach 空间时自反。

**习题 16** @206

设 $S$ 是赋范空间 $X$ 的非空子集，证明：

(1) $\operatorname{diam}S=\operatorname{diam}\overline{\operatorname{co}}S$。

(2) $x\in X$ 时，$d(x,S)\le d(x,\overline{\operatorname{co}}S)+\operatorname{diam}S$。

**习题 17** @206

赋范空间 $X$ 是完备的当且仅当 $X$ 中直径趋向零的闭凸集套有公共交点。

**习题 18** @206

度量空间 $(X,d)$ 是完备的当且仅当 $X$ 中直径趋向零的子集套有公共接触点。特别地，赋范空间是完备的当且仅当其中直径趋向零的凸集套有公共接触点。

**习题 19*** @206

设 $X$ 是赋范空间，证明以下条件等价：

(1) $X$ 是自反空间。

(2) $X$ 中可分的闭线性子空间都自反。

(3) $X$ 中每个有界序列 $(x_n)$ 都有弱收敛子列。

(4) $X$ 中每个有界凸闭集套 $(E_n)$ 都有公共交点。

**习题 20* (R. C. James)** @206

设 $X$ 是 Banach 空间。以下条件等价：

(1) 空间 $X$ 不是自反的。

(2) 若 $0<c<1$，则 $X$ 中有单位向量序列 $(x_n)$ 且 $X$ 上有模 1 泛函序列 $(f_n)$ 使 $i\le j$ 时 $\operatorname{re}f_i(x_j)\ge c$，而 $i>j$ 时 $\operatorname{re}f_i(x_j)=0$。

(3) 有个数 $c$ 使 $0<c<1$ 且 (2) 中的结论成立。

(4) 若 $0<c<1$，则 $X$ 中有单位向量序列 $(x_n)$ 使$$ d\left(\operatorname{co}\{x_i:i\le n\},\operatorname{co}\{x_i:i>n\}\right)\ge c,\quad n=1,2,\ldots. $$

(5) 有个数 $c$ 使 $0<c<1$ 且 (4) 中的结论成立。

**习题 21** @208

说明以下空间不自反：$C[0,1]$ 和 $\ell^1$、$\ell^\infty$ 和 $A(\mathbb D)$（见 §5.5 习题 8）。

**习题 22** @208

在 $\ell^1$ 中找个序列使其任何子列都不弱收敛。

**习题 23** @208

设 $X$ 是自反 Banach 空间，证明：

(1) $X$ 中无交的凸闭集 $A$ 和 $B$ 中一个有界时，$$ c:=\inf\{\|x-y\|:x\in A,y\in B\}>0. $$

(2) $X$ 中任何凸闭集 $E$ 对原点有最佳逼近（即 $E$ 有个点与原点最近）。

(3) $X$ 的可分闭线性子空间 $L$ 上的连续线性泛函 $f$ 都使 $\{x\in L\mid f(x)=\|f\|\}$ 有个点与原点最近。

**习题 24** @208

设 $X$ 是可分赋范空间，$M=\{f\in X^*:\|f\|\le1\}$。

(1) 在 $M$ 上定义度量 $d$ 使 $(M,d)$ 中收敛就是弱$^*$ 收敛。

(2) 证明 $(M,d)$ 为紧空间并作等距算子 $A:X\to C(M)$。

(3) 作等距算子 $B:C(M)\to C(K)$ 和 $E:C(K)\to C[0,1]$，其中 $K$ 是 Cantor 集。

(4) 基于 (2) 和 (3)，可得出什么结论？

**习题 25** @208

说明 $\ell^\infty$ 中自反的闭线性子空间 $X$ 都可分。

**习题 26** @208

证明 Banach 空间 $c$ 和 $c_0$ 拓扑同构但不等距同构。

**习题 27** @208

举例说明不等距同构的 Banach 空间可有等距同构的共轭空间。

**习题 28** @208

证明可分度量空间 $X$ 可等距嵌入至 $C[0,1]$ 中。

**习题 29** @208

设赋范空间 $X$ 的凸集 $E$ 有内点。当 $x_0$ 是 $E$ 的边界点时，有 $f\in X^*$ 使超平面 $\{x\mid\operatorname{re}f(x)=\operatorname{re}f(x_0)\}$ 与 $E$ 在 $x_0$ 相切，即$$ \operatorname{re}f(x)\le\operatorname{re}f(x_0),\quad x\in E. $$

**习题 30** @208

设 $E$ 是线性空间 $X$ 的非空子集。称 $x$ 是 $E$ 的代数内点是指对于 $X$ 中任何非零向量 $u$，存在 $r>0$ 使 $\{x+tu\mid 0\le t<r\}\subseteq E$。设 $E$ 是吸收凸集，证明 $p_E(x)<1$ 当且仅当 $x$ 是 $E$ 的代数内点。

## 第7章 Hilbert 空间上的几何与算子

### 7.1 内积空间（p209–213）

#### §7.1 内积空间

**定义 (内积)** @209

设 $X$ 是数域 $\mathbb K$ 上的线性空间。若泛函 $\langle\cdot,\cdot\rangle:X\times X\to\mathbb K$ 满足：

(1) 对第一变元线性：$\langle ax+by,z\rangle=a\langle x,z\rangle+b\langle y,z\rangle$；

(2) 共轭对称：$\overline{\langle x,y\rangle}=\langle y,x\rangle$（若 $\mathbb K=\mathbb R$，则 $\langle x,y\rangle=\langle y,x\rangle$）；

(3) 正定：$\langle x,x\rangle\ge0$，且 $\langle x,x\rangle=0$ 当且仅当 $x=0$，

则称 $\langle x,y\rangle$ 为 $x,y$ 的内积，$X$ 为内积空间。等价地，可将 (1) 换成对第二变元共轭线性 (4)：$$ \langle x,ay+bz\rangle=\overline a\langle x,y\rangle+\overline b\langle x,z\rangle. $$内积还满足：

(5) 对任意 $x_1,\ldots,x_n\in X$ 及 $a_1,\ldots,a_n\in\mathbb K$，$$ \sum_{i,j\le n}\langle x_i,x_j\rangle a_i\overline{a_j} =\left\langle\sum_{i\le n}a_ix_i,\sum_{i\le n}a_ix_i\right\rangle\ge0. $$(6) 向量组 $x_1,\ldots,x_n$ 的 Gram 矩阵 $[\langle x_i,x_j\rangle]_{n\times n}$ 是半正定阵；它正定当且仅当该向量组线性无关。

(7) Schwarz 不等式：$|\langle x,y\rangle|^2\le\langle x,x\rangle\langle y,y\rangle$，等号成立当且仅当 $x,y$ 线性相关。

平方可积函数空间 $L^2(M,\mu)$ 的内积为 $\langle f,g\rangle=\int_M f\overline g\,d\mu$；$\ell^2$ 与 Euclid 空间 $\mathbb K^n$ 也是内积空间，其中 $\langle x,y\rangle=\sum_i x_i\overline{y_i}$。

**例 1 (Gram 矩阵)** @210

令 $f_i(x)=\exp(-ix)$（$x>0$）。把 $f_1,\ldots,f_n$ 看作 $L^2(0,+\infty)$ 中的向量，其 Gram 矩阵为 $[1/(i+j)]_{n\times n}$，是正定的，故这些函数线性无关。

**定义 (内积诱导的范数)** @210

内积空间 $X$ 按范数 $\|x\|=\sqrt{\langle x,x\rangle}$ 成为赋范空间。

**定理 1 (Jordan–von Neumann)** @210

线性空间 $X$ 上的范数 $\|\cdot\|$ 由内积诱导，当且仅当它满足平行四边形公式：$$ \|x+y\|^2+\|x-y\|^2=2(\|x\|^2+\|y\|^2),\qquad x,y\in X. $$此时实内积由极化恒等式确定：$$ \langle x,y\rangle=\frac{\|x+y\|^2-\|x-y\|^2}{4}. $$复内积由$$ \langle x,y\rangle=\frac{\|x+y\|^2-\|x-y\|^2}{4} +\frac{i}{4}\bigl(\|x+iy\|^2-\|x-iy\|^2\bigr) $$确定。

**定义 (夹角与正交)** @210

内积空间中两个非零向量 $x,y$ 的夹角定义为$$ \angle(x,y)=\arccos\frac{\operatorname{Re}\langle x,y\rangle}{\|x\|\,\|y\|} =\arccos\frac{\|x\|^2+\|y\|^2-\|x-y\|^2}{2\|x\|\,\|y\|}. $$若 $\langle x,y\rangle=0$，称 $x,y$ 正交，记作 $x\perp y$。子集 $M,N$ 中任意向量相互正交时，记 $M\perp N$；此时 $M\cap N\subseteq\{0\}$。相互正交的线性子空间 $L_1,\ldots,L_n$ 的代数和称为直交和，记作 $L_1\oplus\cdots\oplus L_n$。

**命题 (夹角与正交)** @210

(1) 余弦定理：$\operatorname{Re}\langle x,y\rangle=\|x\|\,\|y\|\cos\angle(x,y)$。

(2) 勾股定理：$\angle(x,y)=\pi/2$ 当且仅当 $\|x\|^2+\|y\|^2=\|x\pm y\|^2$。

(3) 若 $\langle x,y\rangle=0$，称 $x,y$ 正交，记作 $x\perp y$。非空子集 $M,N$ 中的向量彼此正交时记作 $M\perp N$；此时 $M\cap N\subseteq\{0\}$。

(4) 相互正交的线性子空间 $L_1,\ldots,L_n$ 的代数和称为直交和，记作 $L_1\oplus\cdots\oplus L_n$。

(5) 对 $y\in X$，泛函 $f_y(x)=\langle x,y\rangle$ 连续线性，且 $\|f_y\|=\|y\|$。

(6) 任意子集 $E\subseteq X$ 的正交补$$ E^\perp=\{x\in X:\langle x,y\rangle=0\text{ 对所有 }y\in E\} $$是闭线性子空间。

(7) $0^\perp=X$ 且 $X^\perp=0$。

(8) 若 $E\subseteq F$，则 $F^\perp\subseteq E^\perp$。

(9) $\overline{\operatorname{span}E}\subseteq E^{\perp\perp}$，且 $E^\perp=(\overline{\operatorname{span}E})^\perp$。

(10) $X$ 有正交分解 $X=X_1\oplus X_2$ 当且仅当 $X_1^\perp=X_2$ 且 $X_2^\perp=X_1$。

(11) 若 $X$ 完备，则 $X=\overline{\operatorname{span}E}$ 当且仅当 $E^\perp=0$。

**例 2 (偶函数与奇函数)** @211

令 $L_\pm=\{f\in L^2(\mathbb R):f(-x)=\pm f(x)\}$。偶函数与奇函数正交，且每个 $f\in L^2(\mathbb R)$ 都可唯一写成 $f=f_++f_-$，其中 $f_\pm(x)=(f(x)\pm f(-x))/2$。因此$$ L^2(\mathbb R)=L_+\oplus L_-. $$

**定理 2 (O. Nikodym、F. Riesz)** @211

内积空间 $X$ 中完备凸集 $S$ 对任意 $x\in X$ 有唯一最佳逼近点 $x_0$，且 $S$ 中任一使距离趋于下确界的序列都收敛到 $x_0$。

**引理 3 (最佳逼近的正交条件)** @211

设 $L$ 是内积空间 $X$ 的线性子空间，$x\in X$ 且 $x_0\in L$。则 $x_0$ 是 $L$ 中 $x$ 的最佳逼近，当且仅当 $x-x_0\perp L$；此时称 $x_0$ 是 $x$ 在 $L$ 上的正交投影。

**定理 4 (投影定理)** @211

设 $L$ 是内积空间 $X$ 的完备线性子空间。任意 $x\in X$ 在 $L$ 上有唯一正交投影，因而 $X=L\oplus L^\perp$。

Hilbert 空间中的闭线性子空间都是拓扑可补的；闭线性子空间拓扑可补的 Banach 空间与某个 Hilbert 空间拓扑同构。内积空间上的连续线性泛函可保范延拓到完备化，并由内积表示。

**命题 (有限维子空间上的最小二乘法)** @211

设 $L=\operatorname{span}\{e_1,\ldots,e_n\}$，向量 $x$ 在 $L$ 上的正交投影为 $x_0=\sum_{i=1}^n a_i e_i$。系数满足 Gram 方程$$ \sum_{i=1}^n a_i\langle e_i,e_j\rangle=\langle x,e_j\rangle,\qquad 1\le j\le n. $$若 $e_1,\ldots,e_n$ 线性无关，则 Gram 矩阵可逆，系数由该线性方程组唯一确定。

#### 习题（p212–213）

**习题 1** @212

设 $X$ 是内积空间，证明内积 $(x,y)\mapsto\langle x,y\rangle$ 是 $X\times X$ 上连续函数，其中 $X\times X$ 上取内积$$ \langle(x,y),(x_1,y_1)\rangle=\langle x,x_1\rangle+\langle y,y_1\rangle. $$

**习题 2** @212

设 $X$ 是内积空间而 $D$ 是其子集使 $\overline{\operatorname{span}D}=X$，证明 $X$ 中两个向量 $x$ 与 $x_1$ 相等当且仅当 $z\in D$ 时 $\langle x,z\rangle=\langle x_1,z\rangle$。

**习题 3** @212

对于一列内积空间 $X_n$，作赋范空间$$ X=\left\{x=(x_n)\mid x_n\in X_n:\|x\|^2=\sum_{n=1}^{\infty}100^n\|x_n\|^2<+\infty\right\}. $$试规定 $X$ 上内积使范数由内积诱导。

**习题 4** @212

试证明 $[1/\sqrt{i+j}]_{n\times n}$ 是正定阵。

**习题 5** @212

泛函 $f:\mathbb C^n\times\mathbb C^n\to\mathbb C$ 成为 $\mathbb C^n$ 上内积当且仅当有个 $n$ 阶正定阵 $A$ 恒使$$ f(x,y)=\langle Ax,y\rangle, $$其中后者是 Euclid 内积。

**习题 6** @212

Banach 空间 $C[0,1]$ 与 $\ell^3$ 上范数不能由内积诱导。

**习题 7** @212

设 $S_i$ 是内积空间 $X$ 的非空子集，证明$$ \left(\bigcup_{i\in J}S_i\right)^\perp=\bigcap_{i\in J}S_i^\perp. $$

**习题 8** @212

使 $f(0)=f(1)=0$ 且导函数平方可积的绝对连续函数 $f:[0,1]\to\mathbb C$ 全体记为 $H$。它按函数通常的线性运算和范数 $\|f\|=\|f'\|_2$ 成为赋范空间。试证明 $H$ 完备并且 $\varphi:H\to\mathbb C$ 是连续线性泛函当且仅当存在 $g\in H$ 恒使$$ \varphi(f)=\int_0^1 f'(t)\overline{g'(t)}\,dt. $$此时 $\|\varphi\|=\|g\|$。

**习题 9** @213

在 $L^2[0,1]$ 中，求 $f$ 在 $E_n=\operatorname{span}\{f_1,\ldots,f_n\}$ 上的直交投影，其中 $f(x)=\exp x$ 而 $f_j(x)=\exp(2\pi j\sqrt{-1}x)$。

**习题 10** @213

以 $\operatorname{tr}[a_{ij}]_{n\times n}$ 表示方阵 $[a_{ij}]_{n\times n}$ 的迹——其对角线上诸数之和 $\sum_{i=1}^n a_{ii}$。对于两个 $m\times n$ 阶矩阵 $x$ 与 $y$，令 $\langle x,y\rangle=\operatorname{tr}(y^*x)$，其中 $y^*$ 表示对 $y$ 取复共轭转置。试证明 $m\times n$ 阶复矩阵全体 $M_{m\times n}$ 按 $\langle\cdot,\cdot\rangle$ 成为一个 Hilbert 空间。

**习题 11** @213

设有 $n+1$ 个数量 $x_0,x_1,\ldots,x_n$。在 $m$ 次观察中，它们每次的观察值是 $x_0^{(j)},x_1^{(j)},\ldots,x_n^{(j)}$，$1\le j\le m$。现在要用 $x_1,\ldots,x_n$ 的线性组合来近似表达 $x_0$。如果用这些误差的平方和来作为衡量总误差的标准，那么问题就归结为求系数 $\alpha_1,\ldots,\alpha_n$ 使$$ \sum_{j\le m}\left(x_0^{(j)}-\sum_{i\le n}\alpha_i x_i^{(j)}\right)^2 =\inf_{\beta_1,\ldots,\beta_n}\sum_{j\le m}\left(x_0^{(j)}-\sum_{i\le n}\beta_i x_i^{(j)}\right)^2. $$作 $\mathbb R^m$ 中的向量 $u_i=(x_i^{(1)},\ldots,x_i^{(m)})$，$0\le i\le n$，则上面的问题相当于求 $\alpha_i$ 使 $\sum_{i=1}^n\alpha_i u_i$ 与 $u_0$ 的距离最小。此时可用什么方法求解？

**习题 12** @213

试证明 Hardy 空间 $H^p(\mathbb T)$ 是 Banach 空间，其中$$ H^p(\mathbb T)=\left\{f\in L^p(\mathbb T)\mid \int_{\mathbb T}f(z)z^n\,|dz|_1=0,\ n\in\mathbb Z_+\right\}, $$而 $|dz|_1$ 是 $\mathbb T$ 上弧长测度。特别地，$H^2(\mathbb T)$ 是 Hilbert 空间。

**习题 13** @213

设内积空间 $X$ 中序列 $(x_n)$ 弱收敛于 $x$ 且 $(\|x_n\|)$ 收敛于 $\|x\|$，证明 $(x_n)$ 强收敛于 $x$。

**习题 14** @213

证明：Hilbert 空间 $X$ 中序列 $(x_n)$ 依范数收敛于 $x_0$ 当且仅当 $(\widetilde{x_n})$ 一致收敛于 $\widetilde{x_0}$，其中 $\widetilde{x}$ 是单位球面 $S$ 上的函数 $\widetilde{x}(y)=\langle x,y\rangle$。

**习题 15** @213

用 Hilbert 空间上连续线性泛函的 F. Riesz 表示定理（见 §6.2）证明 Radon–Nikodym 定理（见 §4.3）。

**习题 16** @213

证明：内积空间 $X$ 是一致凸的和严格赋范的。

**习题 17 (Banach–Saks 定理)** @213

设 $1\le p<+\infty$ 且 $L^p(X,\mu)$ 中序列 $(f_n)$ 弱收敛于 $f$，则有子列 $(f_{k_n})$ 使算术平均序列$$ \left(\frac{\sum_{i=1}^n f_{k_i}}{n}\right)_{n=1}^{\infty} $$平均收敛于 $f$。试证明 $p=2$ 时的结论。

**习题 18** @213

（参考习题 17）设内积空间 $X$ 中序列 $(x_n)$ 弱收敛于 $x$，证明有子列 $(x_{k_n})$ 使算术平均序列$$ \left(\frac{\sum_{i=1}^n x_{k_i}}{n}\right)_{n=1}^{\infty} $$依范数收敛于 $x$。

**习题 19** @213

设 $S$ 是 Hilbert 空间 $X$ 的闭凸集。将 $x\in X$ 在 $S$ 上的最佳逼近记为 $f(x)$，证明 $f:X\to S$ 是连续映射。进而 $x\in S$ 时，$f(x)=x$。

### 7.2 共轭算子（p214–220）

#### §7.2 共轭算子

设 $X,Y$ 是 Hilbert 空间，在 $X\times Y$ 与 $Y\times X$ 上分别取内积$$ \langle (x_1,y_1),(x_2,y_2)\rangle =\langle x_1,x_2\rangle+\langle y_1,y_2\rangle, \qquad \langle (y_1,x_1),(y_2,x_2)\rangle =\langle y_1,y_2\rangle+\langle x_1,x_2\rangle. $$

**定理 1** @214

Hilbert 空间之间的映射 $A:X\to Y$ 是有界线性算子，当且仅当存在唯一映射 $A^*:Y\to X$，使任意 $x\in X$、$y\in Y$ 满足$$\langle Ax,y\rangle=\langle x,A^*y\rangle,$$即 $((-Ax,x),(y,A^*y))=0$。此时 $A^*$ 也是有界线性算子，称为 $A$ 的共轭算子。它满足：

(1) $A$ 是 $A^*$ 的共轭算子，即 $A^{**}=A$。

(2) $X=\ker A\oplus\overline{\operatorname{ran}A^*}$ 且 $Y=\ker A^*\oplus\overline{\operatorname{ran}A}$。

(3) $\|A\|=\|A^*\|$ 且 $\|A^*A\|=\|A\|^2$。

(4) $(0:X\to Y)^*=(0:Y\to X)$，等式两边均表示零算子。

(5) $(I:X\to X)^*=(I:X\to X)$。

(6) $(aA+bB)^*=\bar a A^*+\bar b B^*$。

(7) 若 $A:X\to Y$、$C:Y\to Z$，则 $(CA)^*=A^*C^*$。

**例 1** @214

设 $(M,\mu)$ 是全 $\sigma$-有限测度空间，$K\in L^2(M\times M,\mu\times\mu)$，令$$ (Af)(s)=\int_M K(s,t)f(t)\,dt,\qquad f\in L^2(M,\mu). $$则 $A:L^2(M,\mu)\to L^2(M,\mu)$ 有界，且$$ (A^*g)(s)=\int_M g(t)\overline{K(t,s)}\,dt. $$因此 $A,A^*$ 是 Fredholm 型积分算子的例子，其积分核分别为 $K$ 与 $K^*(s,t)=\overline{K(t,s)}$。

**例 2** @214

令 $m_\varphi:L^2(M,\mu)\to L^2(M,\mu)$ 为乘法算子，则 $m_\varphi^*=m_{\bar\varphi}$。

**定义 (酉算子)** @215

Hilbert 空间之间的有界线性算子 $U:X\to Y$ 若满足 $U^*U=I_X$ 且 $UU^*=I_Y$，称为酉算子。此时 $U^{-1}=U^*$，$U$ 是满射且保持内积，因而实现 $X$ 与 $Y$ 的酉同构。酉算子是等距同构；恒等算子及酉算子的逆与复合仍是酉算子。

若 $f\in L^1\cap L^2(\mathbb R^n)$，令$$ (F_\pm f)(x)=\int_{\mathbb R^n}\exp(\pm2\pi\sqrt{-1}\,x\cdot y)f(y)\,dy, $$则 $F_-$ 与 $F_+$ 分别称为 $L^2$-Fourier 变换与逆变换，二者互为共轭算子。对一般平方可积函数，变换由 $L^1\cap L^2$ 中的截断逼近按 $L^2$ 极限定义。

**例 3** @215

对圆周函数 $f:\mathbb T\to\mathbb C$，令 $(Uf)(t)=f(\exp(\sqrt{-1}t))$，将其视为 $[0,2\pi)$ 上的函数。则 $U$ 保持线性、共轭和乘法运算，且 $Ue_n(t)=\exp(n\sqrt{-1}t)$（$e_n(z)=z^n$）。有限 Laurent 多项式在 $U$ 下对应三角多项式；当 $1\leq p<+\infty$ 时，$U:L^p(\mathbb T)\to L^p[0,2\pi)$ 是等距同构，$U:L^2(\mathbb T)\to L^2[0,2\pi)$ 是酉算子；$U:C(\mathbb T)\to C_{2\pi}$ 及 $U:L^\infty(\mathbb T)\to L^\infty[0,2\pi)$ 也是等距同构。Laurent 多项式在 $L^p(\mathbb T)$ 中稠密，三角多项式分别在 $L^p[0,2\pi)$ 与 $C_{2\pi}$ 中稠密（$1\leq p<+\infty$）。

**例 4** @216

设 $1\leq p\leq+\infty$。将 $[0,2\pi]$ 上函数限制在 $[0,2\pi)$、$(0,2\pi]$ 及 $(0,2\pi)$ 上，所得 $L^p$ 空间分别与 $L^p[0,2\pi)$ 等距同构。

若 $A:H\to H$ 是 Hilbert 空间上的有界线性算子，且 $A^*A=AA^*$，称 $A$ 为正规算子；若 $A^*=A$，称 $A$ 为自伴算子。

**命题 2** @216

设 $H$ 是 Hilbert 空间，$A:H\to H$ 是有界线性算子。

(1) 当 $H$ 是实空间且 $A$ 自伴时，$A$ 满足极化恒等式$$ \langle Ax,y\rangle=\sum_{k=0}^1(-1)^k\frac{\langle A(x+(-1)^ky),x+(-1)^ky\rangle}{4}. $$

(2) 当 $H$ 是复空间时，$A$ 满足复极化恒等式$$ \langle Ax,y\rangle=\sum_{k=0}^3\sqrt{-1}^{\,k}\frac{\langle A(x+\sqrt{-1}^{\,k}y),x+\sqrt{-1}^{\,k}y\rangle}{4}. $$因此自伴算子当且仅当 $\langle Ax,x\rangle$ 恒为实数。

(3) $A$ 正规当且仅当 $\|Ax\|=\|A^*x\|$ 对所有 $x\in H$ 成立。此时对任意自然数 $n$，$\|A^n\|=\|A\|^n$，且 $\ker A=\ker A^*$、$\overline{\operatorname{ran}A}=\overline{\operatorname{ran}A^*}$。

(4) 若 $A$ 是下有界的正规算子，则 $A$ 可逆且其逆算子有界。

(5) 在复空间上，$\operatorname{re}A=(A+A^*)/2$ 与 $\operatorname{im}A=(A-A^*)/(2\sqrt{-1})$ 均自伴，且 $A=\operatorname{re}A+\sqrt{-1}\operatorname{im}A$。算子 $A$ 正规当且仅当 $\operatorname{re}A$ 与 $\operatorname{im}A$ 交换。

(6) 自伴算子全体 $B(H)_{sa}$ 按算子范数是实 Banach 空间，并按 $A\leq B\iff\langle Ax,x\rangle\leq\langle Bx,x\rangle$（对所有 $x\in H$）成为偏序集。

(7) 若 $A$ 自伴，则$$\|A\|=\sup_{\|x\|<1}|\langle Ax,x\rangle|,\qquad -\|A\|I\leq A\leq\|A\|I.$$

(8) 若 $A\geq0$，则对 $x,y\in H$ 有 Schwarz 不等式$$|\langle Ax,y\rangle|^2\leq\langle Ax,x\rangle\langle Ay,y\rangle.$$

(9) 若 $A_1,A_2$ 自伴，则 $A_1\leq A_2$ 当且仅当 $A_2-A_1\geq0$；此时对有界线性算子 $B:H\to H_1$，$BA_1B^*\leq BA_2B^*$。

**定义 (半双线性泛函)** @217

设 $X,Y$ 是数域 $\mathbb K$ 上的线性空间。泛函 $f:X\times Y\to\mathbb K$ 若对第一变量线性、对第二变量共轭线性，称为半双线性泛函。若 $\overline{f(x,y)}=f(y,x)$，称 $f:X\times X\to\mathbb K$ 为 Hermite 泛函。

(1) Hermite 泛函满足 $\overline{f(x,y)}=f(y,x)$。

(2) 在复空间中，半双线性泛函满足复极化恒等式，且为 Hermite 泛函当且仅当 $f(x,x)$ 恒为实数。

(3) 在实空间中，半双线性泛函为 Hermite 泛函当且仅当它满足实极化恒等式。

(4) 半双线性泛函 $X\times Y\to\mathbb K$ 全体构成 $\mathbb K$ 上的线性空间。

(5) 若 $X,Y$ 是赋范空间，则下列条件等价：

(a) 半双线性泛函 $f$ 连续；

(b) 存在正实数 $c$ 使 $|f(x,y)|\leq c\|x\|\|y\|$；

(c) 范数$$\|f\|:=\sup\{|f(x,y)|:\|x\|<1,\ \|y\|<1\}<+\infty$$有限。例：$\varphi(f,g)=f(0)g(0)$ 定义 $C[0,1]\times C[0,1]\to\mathbb C$ 上的半双线性泛函，且 $\|\varphi\|=1$。

**定理 3** @218

设 $X,Y$ 是完备内积空间，则有界半双线性泛函 $h:X\times Y\to\mathbb K$ 当且仅当存在唯一有界线性算子 $A:X\to Y$ 使 $h(x,y)=\langle Ax,y\rangle$。此时 $\|h\|=\|A\|$；当 $X=Y$ 时，$h$ 是 Hermite 泛函当且仅当 $A$ 是自伴算子。

**定义 (二次泛函)** @218

称 $g:X\to\mathbb K$ 为二次泛函，若$$g(ax)=|a|^2g(x)\quad(a\in\mathbb K,\ x\in X),$$且满足平行四边形公式$$g(x+y)+g(x-y)=2g(x)+2g(y).$$

(1) 当 $X$ 为复空间时，$g$ 诱导半双线性泛函$$f(x,y)=\sum_{k=0}^3\sqrt{-1}^{\,k}\frac{g(x+\sqrt{-1}^{\,k}y)}{4}.$$

(2) 当 $X$ 为实空间时，$g$ 诱导半双线性泛函$$f(x,y)=\sum_{k=0}^1(-1)^k\frac{g(x+(-1)^ky)}{4}.$$

(3) 当 $X$ 为赋范空间时，$g$ 连续当且仅当上述泛函 $f$ 连续；此时称 $g$ 有界。

**定理 4** @218

设 $X$ 是完备内积空间，则有界二次泛函 $g:X\to\mathbb K$ 当且仅当存在唯一有界线性算子 $A:X\to X$ 使 $g(x)=\langle Ax,x\rangle$；此时 $g$ 为实二次泛函当且仅当 $A$ 自伴。

称半双线性泛函 $f:X\times X\to\mathbb K$ 下有界，若存在实数 $c>0$ 使 $|f(x,x)|\geq c\|x\|^2$ 对所有 $x\in X$ 成立。

**定理 5 (Lax–Milgram)** @218

设 $f$ 是 Hilbert 空间 $H$ 上有界且下有界的半双线性泛函，则存在可逆有界线性算子 $A:H\to H$，使 $\|A^{-1}\|\leq1/c$ 且 $f(x,y)=\langle Ax,y\rangle$。

#### 习题（p219–220）

**习题 1** @219

设线性算子 $A:\ell^2\to\ell^2$ 为无限阶复值矩阵 $[a_{ij}]_{i,j\ge1}$ 所诱导：$y=Ax$ 当且仅当 $y$ 的每个分量$$ y_n=\sum_{j=1}^{\infty}a_{nj}x_j $$（这是 Cauchy 和）。这写成以下形式：证明：

(1) 当 $n=1,2,\ldots$ 时，$|a_{n1}|^2+|a_{n2}|^2+\cdots<\infty$。

(2) $A$ 是有界线性算子当且仅当存在常数 $c\ge0$ 使 $m$ 和 $n$ 是正整数时$$ \sum_{i=1}^m\left|\sum_{j=1}^n a_{ij}x_j\right|^2\le c\sum_{j=1}^n|x_j|^2. $$

(3) 如果 $\sum_{i,j\ge1}|a_{ij}|^2<+\infty$，则$$ \|A\|\le\sqrt{\sum_{i,j\ge1}|a_{ij}|^2}. $$

**习题 2 (Schur 判别法)** @219

设 $[a_{ij}]_{i,j\ge1}$ 是个无限阶非负数值矩阵而 $(p_i)$ 是正数列。设非负实数 $b$ 和 $c$ 使$$ \sum_i a_{ij}p_i\le bp_j\quad\text{且}\quad\sum_j a_{ij}p_j\le cp_i $$恒对，则 $[a_{ij}]$ 诱导一个线性算子 $A:\ell^2\to\ell^2$ 使 $\|A\|^2\le bc$。

**习题 3** @219

设 $A:\ell^2\to\ell^2$ 是由无限阶矩阵 $[1/(i+j)]_{i,j\ge1}$ 所诱导的线性算子，证明 $A$ 是正算子且 $\|A\|\le\pi$。

**习题 4** @219

设 $x_0$ 是内积空间 $X$ 中非零向量。令 $Ux=x_0+x$，说明映射 $U:X\to X$ 是等距同胚但非线性算子。

**习题 5** @219

设 $X$ 是复线性空间（也视为实线性空间），证明泛函 $(\cdot\mid\cdot):X\times X\to\mathbb C$ 是复内积当且仅当有个实内积 $(\cdot,\cdot):X\times X\to\mathbb R$ 使恒成立$$ \langle x\mid y\rangle=(x,y)+\sqrt{-1}(x,\sqrt{-1}y). $$此时复内积与实内积诱导相同的范数和相同的向量夹角。

**习题 6** @219

设 $X$ 和 $Y$ 是实内积空间。设等距映射 $U:X\to Y$ 使 $U0=0$，证明 $U$ 是线性算子。

**习题 7** @220

设 $X$ 和 $Y$ 是复内积空间。使 $U0=0$ 的等距映射 $U:X\to Y$ 是否为线性算子？如果不是，试加一最简条件使它成为线性算子。

**习题 8** @220

设 $X$ 是复 Hilbert 空间，$A:X\to X$ 是有界线性算子。证明：

(1) $A=A^*$ 当且仅当 $x\in X$ 时 $\langle Ax,x\rangle$ 是实数。

(2) $A=-A^*$ 当且仅当 $x\in X$ 时 $\langle Ax,x\rangle$ 是虚数。

**习题 9** @220

作算子 $U_\pm:\ell^2(\mathbb Z)\to\ell^2(\mathbb Z)$ 使 $U_\pm x$ 的第 $n$ 项是 $x_{n\pm1}$。证明 $U_+$ 与 $U_-$ 互为共轭算子且它们都是酉算子。

**习题 10** @220

设 $A:X\to X$ 是正算子，证明$$ \|A\|=\sup\{\langle Ax,x\rangle:x\in(X)_1\}. $$

**习题 11** @220

设 $(M,\mu)$ 是非平凡的全 $\sigma$-有限测度空间，证明 $L^2(M,\mu)$ 上有界线性算子 $A$ 是乘法算子——存在本性有界函数 $\varphi$ 使 $A=m_\varphi$——当且仅当 $L^2(M,\mu)$ 上乘法算子 $B$ 都与 $A$ 交换：$AB=BA$。

**习题 12** @220

试作一个无界线性算子 $A:\ell^2\to\ell^2$ 使 $Ae_n=0$，$n\in\mathbb Z_+$。当 $c>0$ 时，作个有界线性算子 $B:\ell^2\to\ell^2$ 使 $\sup_{n\ge1}\|Be_n\|_2=1$ 且 $\|B\|\ge c$。

**习题 13** @220

设 $A:X\to Y$ 和 $B:Y\to X$ 是内积空间之间的映射使$$ \langle Ax,y\rangle=\langle x,By\rangle,\quad x\in X,\ y\in Y. $$问：$A$ 和 $B$ 是否是线性算子？若是，它们是否有界？

**习题 14** @220

证明：Hilbert 空间之间有界线性算子序列 $(A_n:X\to Y)$ 弱算子收敛当且仅当 $x\in X$ 且 $y\in Y$ 时数列 $(\langle A_nx,y\rangle)$ 收敛。

**习题 15** @220

证明：Hilbert 空间上自伴算子序列 $(A_n:H\to H)$ 弱算子收敛当且仅当 $x\in X$ 时数列 $(\langle A_nx,x\rangle)$ 收敛。此时 $(A_n)$ 的弱算子极限 $A$ 也是自伴算子。在 $A_n$ 都是正算子时，$A$ 也是正算子。

**习题 16** @220

设 $H$ 是非平凡复 Hilbert 空间，规定有界线性算子 $A:H\to H$ 的数值域$$ \operatorname{sr}A=\{\langle Ax,x\rangle\mid x\in H:\|x\|=1\}. $$

(1) 求零算子 $0:H\to H$ 和恒等算子 $I:H\to H$ 的数值域。

(2) 求 $P:\ell^2\to\ell^2$ 的数值域，其中 $(Px)_i=\chi_{2\mathbb Z_+}(i)x_i$。

(3) 设 $b$ 和 $c$ 是复数，证明 $\operatorname{sr}(bA+cI)=b\operatorname{sr}A+c$。

(4) 设 $\operatorname{sr}A$ 中的 $\lambda$ 满足 $|\lambda|=\|A\|$，证明 $\lambda$ 是 $A$ 的特征值。

(5) 举例说明数值域 $\operatorname{sr}A$ 不一定是闭集。

**习题 17 (Toeplitz–Hausdorff 定理)** @220

有界线性算子的数值域都是凸集。

### 7.3 基与维数（p221–228）

#### §7.3 基与维数

直交系是内积空间中独有的现象，它有助于理解内积空间的结构。内积空间中相互正交的（单位）向量组称为（规范）直交系。

(1) 对直交系 $\{x_1,\ldots,x_n\}$，有$$\|x_1+\cdots+x_n\|^2=\|x_1\|^2+\cdots+\|x_n\|^2.$$

(2) 无零向量的直交系是线性无关集。

(3) Gram–Schmidt 直交化：若 $(x_n)_{1\leq n<m}$ 是内积空间中的至多可列线性无关向量组，依次令$$ e_1=\frac{x_1}{\|x_1\|},\qquad e_2=\frac{x_2-\langle x_2,e_1\rangle e_1}{\|x_2-\langle x_2,e_1\rangle e_1\|}, $$并一般地令$$ e_n=\frac{x_n-\sum_{i<n}\langle x_n,e_i\rangle e_i} {\left\|x_n-\sum_{i<n}\langle x_n,e_i\rangle e_i\right\|}, $$则 $(e_n)$ 为规范直交系，且对 $1\leq n<m$，$\operatorname{span}\{x_1,\ldots,x_n\}=\operatorname{span}\{e_1,\ldots,e_n\}$。

(4) 修正的 Gram–Schmidt 直交化：对内积空间中的序列 $(x_n)$，令 $e_1=x_1$，并递归定义$$e_n=x_n-\sum_{i<n}\frac{\langle x_n,e_i\rangle}{\langle e_i,e_i\rangle}e_i.$$则 $(e_n)$ 是直交序列，且对任意正整数 $n$，$\operatorname{span}\{x_1,\ldots,x_n\}=\operatorname{span}\{e_1,\ldots,e_n\}$。

**定理 1 (Riesz–Fischer)** @222

Hilbert 空间 $X$ 中的直交系 $\{x_i:i\in J\}$ 使级数 $\sum_{i\in J}x_i$ 收敛，当且仅当 $\sum_{i\in J}\|x_i\|^2<+\infty$。此时至多可列项 $x_i$ 非零。

**定理 2** @222

设 $E$ 是内积空间 $X$ 的规范直交系，则对任意 $x\in X$，关于 $E$ 的 Fourier 系数 $\langle x,e\rangle$ 非零的项至多可列，且满足 Bessel 不等式$$\sum_{e\in E}|\langle x,e\rangle|^2\leq\|x\|^2.$$

以下条件等价：

(1) $x$ 关于 $E$ 适合 Parseval 等式：$\|x\|^2=\sum_{e\in E}|\langle x,e\rangle|^2$。

(2) $x$ 关于 $E$ 的 Fourier 级数和为 $x$，即 $x=\sum_{e\in E}\langle x,e\rangle e$。

(3) 对 $X$ 中任意向量 $y$，有 $\langle x,y\rangle=\sum_{e\in E}\langle x,e\rangle\langle e,y\rangle$。

(4) $x$ 是线性子空间 $\operatorname{span}E$ 的接触点，即 $x\in\overline{\operatorname{span}E}$。

**定义 (直交基)** @222

设 $E$ 是内积空间 $X$ 中不含零向量的直交系。

(1) 若 $\operatorname{span}E$ 稠于 $X$，称 $E$ 为 $X$ 的直交基。此时其规范化系 $\{e/\|e\|:e\in E\}$ 是规范直交基，并有 Parseval 等式与 Fourier 级数展开$$ \|x\|^2=\sum_{e\in E}\frac{|\langle x,e\rangle|^2}{\langle e,e\rangle}, \qquad x=\sum_{e\in E}\frac{\langle x,e\rangle e}{\langle e,e\rangle}. $$

(2) 若 $E$ 是直交基，则 $E^\perp=\{0\}$；反之当 $X$ 完备时也成立。

(3) 若 $E$ 是闭线性子空间 $L$ 的规范直交基，则 $x$ 在 $L$ 上有直交投影，当且仅当级数 $\sum_{e\in E}\langle x,e\rangle e$ 按范数收敛。

(4) 内积空间可分，当且仅当它有至多可列个向量组成的直交基。

(5) 非平凡 Hilbert 空间总有规范直交基。以 $e_i$ 表示在 $J$ 上仅于 $i$ 取值为 $1$、其余处为 $0$ 的函数，则 $\{e_i:i\in J\}$ 是 $\ell^2(J)$ 的规范直交基。

**定理 3** @223

设 $E$ 是 Hilbert 空间 $H$ 的规范直交基，则 $H$ 与 $\ell^2(E)$ 酉同构。$H$ 的势（称为 $H$ 的直交维数，记为 $\dim H$）与 $E$ 的选取无关；当 $E$ 有限时，$H$ 酉同构于 $\mathbb K^{|E|}$；当 $E$ 可列时，$H$ 酉同构于 $\ell^2$。

**例 1 (Legendre 多项式)** @223

令 $h_k(x)=((x^2-1)^k)^{(k)}$，$k=0,1,2,\ldots$。则 $\{h_n:n\geq0\}$ 是 $L^2[-1,1]$ 的直交基。将其规范化得到 Legendre 多项式$$ L_n(x)=\frac{d^n}{dx^n}\left[\sqrt{\frac{2n+1}{2}}\,\frac{(x^2-1)^n}{2^n n!}\right],\qquad n=0,1,\ldots, $$序列 $\{L_0,L_1,\ldots\}$ 是 $L^2[-1,1]$ 的规范直交基。

**例 2** @223

在单位圆周 $\mathbb T$ 的 Borel 集代数上取弧长测度 $|dz|_1$，令 $e_n(z)=z^n$。则 $E=\{e_n:n\in\mathbb Z\}$ 是 $L^2(\mathbb T)$ 的直交基。

**例 3** @224

复指数系 $\{\exp(\sqrt{-1}nx):n\in\mathbb Z\}$ 与三角函数系 $\{1,\cos nx,\sin nx:n\geq1\}$ 都是 $L^2[0,2\pi)$ 的直交基，并且也是任意长度为 $2\pi$ 的区间上相应 $L^2$ 空间的直交基。平方可积函数 $f:[-\pi,\pi]\to\mathbb C$ 关于三角函数系的 Fourier 级数为$$f(x)=\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx),$$其中$$ a_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\cos nx\,dx\quad(n=0,1,\ldots), \qquad b_n=\frac1\pi\int_{-\pi}^{\pi}f(x)\sin nx\,dx\quad(n=1,2,\ldots). $$该级数按平方平均收敛于 $f$，且 Parseval 等式为$$\int_{-\pi}^{\pi}|f(t)|^2\,dt=\frac{|a_0|^2}{2\pi}+\sum_{n=1}^{\infty}\frac{|a_n|^2+|b_n|^2}{\pi}.$$

**例 4** @224

$\ell^2$ 的直交维数为 $\aleph_0$，但其线性维数为 $\aleph$。例如，取$$E=\{(t,t^2,t^3,\ldots):t\in\mathbb R,\ 0<|t|<1\}\subset\ell^2,$$则 $|E|=\aleph$，且该集线性无关。因此，有限维 Hilbert 空间的直交维数就是其线性维数，而无限维 Hilbert 空间的直交维数小于其线性维数。

#### 习题（p225–229）

**习题 1** @225

证明 Bergman 空间 $A^2(\mathbb D)$ 有个规范正交基 $\{e_n\mid n\ge0\}$，其中$$ e_n(z)=z^n\sqrt{(n+1)/\pi},\quad n=0,1,\ldots. $$

**习题 2** @225

证明 $L^2(\mathbb R)$ 有个规范正交基 $\{h_n\mid n\ge0\}$，其中$$ h_n(x)=\frac{1}{\sqrt{2^n n!\sqrt\pi}}\exp(x^2/2)\frac{d^n(\exp(-x^2))}{dx^n}. $$

**习题 3** @225

证明 $\{H_n\mid n\ge0\}$ 是 $L^2(\mathbb R,\exp(-x^2)dx)$ 的规范正交基，其中$$ H_n(x)=\frac{\exp(x^2)}{\sqrt{2^n n!\sqrt\pi}}\frac{d^n\exp(-x^2)}{dx^n}. $$这称为 Hermite 多项式，而 $L^2(\mathbb R,\exp(-x^2)dx)$ 是满足$$ \|f\|_2^2:=\int_{-\infty}^{+\infty}|f(x)|^2\exp(-x^2)dx<+\infty $$的 Borel 函数 $f:\mathbb R\to\mathbb C$ 全体按内积$$ \langle f,g\rangle:=\int_{-\infty}^{+\infty}f(x)\overline{g(x)}\exp(-x^2)dx $$所成的 Hilbert 空间。

**习题 4** @225

(1) 记 $F=\{\sin nx\mid n=1,2,\ldots\}$，证明它是 $L^2[0,\pi]$ 的直交基。

(2) 记 $E=\{\cos nx\mid n=0,1,\ldots\}$，证明它是 $L^2[0,\pi]$ 的直交基。

**习题 5** @225

证明 $\{T_n\mid n=0,1,\ldots\}$ 构成 $L^2((-1,1);dx/\sqrt{1-x^2})$ 的直交基，其中$$ T_n(x)=\cos(n\arccos x). $$这称为切比雪夫多项式，而该空间是满足$$ \|f\|_2^2=\int_{-1}^1|f(x)|^2\frac{dx}{\sqrt{1-x^2}}<+\infty $$的 Borel 函数全体按内积所成的 Hilbert 空间。

**习题 6** @226

记 $\mathbb D=\{z\in\mathbb C:|z|<1\}$，这是复平面上的单位开圆盘。设 $f:\mathbb D\to\mathbb C$ 是解析函数，$f(z)=\sum_{n\ge0}a_nz^n$。以 $H^2$ 记使 $\sum_{n\ge0}|a_n|^2$ 收敛的解析函数 $f$ 的全体，证明 $H^2$ 按以下内积成为一个 Hilbert 空间：$$ \langle f,g\rangle=\sum_{n\ge0}a_n\overline{b_n}. $$如果 $\{e_0,e_1,\ldots\}$ 是 $H^2$ 的一个规范正交基，证明当 $|z|<1,|w|<1$ 时成立$$ \sum_{n\ge0}e_n(z)\overline{e_n(w)}=\frac1{1-z\overline w}. $$

**习题 7** @226

对于多项式 $f(z)=\sum_{i=0}^n a_i z^i$，在 $L^2(\mathbb D)$ 中计算 $d(f,A^2(\mathbb D))$。

**习题 8** @226

令 $\{f_j\mid j\in\mathbb Z\}$ 同 §7.1 习题 9。对于非零实数 $t$，令 $f(x)=\exp(tx)$。在 $L^2[0,2\pi)$ 中，求 $f$ 关于 $\{f_j\mid j\in\mathbb Z\}$ 的 Fourier 级数。

**习题 9** @226

对于非零实数 $t$，求$$ \sum_{n=1}^{\infty}\frac1{n^2+t^2}. $$以此求 $\sum_{n=1}^{\infty}1/n^2$。

**习题 10** @226

证明两个 Hilbert 空间 $X$ 与 $Y$ 酉同构当且仅当它们的直交维数相同。

**习题 11*** @226

设 $(x_i\mid i\in J)$ 是（完备）内积空间 $X$ 中的直交系，证明级数 $\sum_{i\in J}x_i$ 可和当且仅当 $\sum_{i\in J}x_i$ 弱可和（当且仅当 $\sum_{i\in J}\|x_i\|^2<+\infty$）。此时$$ \left\|\sum_{i\in J}x_i\right\|^2=\sum_{i\in J}\|x_i\|^2. $$

**习题 12** @226

对于实数列 $(s_n)_{n=0}^{\infty}$，作线性泛函 $\varphi:\mathbb R[\lambda]\to\mathbb R$ 使$$ \varphi\left(\sum_{i=0}^{\infty}a_i\lambda^i\right)=\sum_{i=0}^{\infty}a_i s_i. $$请注意，上式中不为零的系数 $a_i$ 只有有限个。证明以下条件等价：

(1) $\varphi$ 是正泛函：$f(x)\ge0$ 蕴含 $\varphi(f(x))\ge0$，且 $f\ne0$ 时 $\varphi(f)>0$。

(2) $(s_n)$ 是正定序列——它使以下方阵都正定：$$ \begin{pmatrix} s_0&s_1&\cdots&s_n\\ s_1&s_2&\cdots&s_{n+1}\\ \vdots&\vdots&\ddots&\vdots\\ s_n&s_{n+1}&\cdots&s_{2n} \end{pmatrix},\quad n=0,1,\ldots. $$

(3) $\mathbb R[\lambda]$ 上有内积 $(f(\lambda),g(\lambda))=\varphi(f(\lambda)g(\lambda))$，即$$ \left\langle\sum_{i=0}^{\infty}a_i\lambda^i,\sum_{j=0}^{\infty}b_j\lambda^j\right\rangle=\sum_{i,j=0}^{\infty}a_i b_j s_{i+j}. $$

**习题 13** @227

(1) 证明 $\ell^2$ 有 $2^{\aleph_0}$ 个线性子空间及 $\aleph_0$ 个闭线性子空间。

(2) 证明 $\ell^2$ 上有 $2^{\aleph_0}$ 个线性算子及 $\aleph_0$ 个有界线性算子。

(3) 说明不是每个线性算子 $A:\ell^2\to\ell^2$ 都呈 §7.2 习题 1 的形式。

**习题 14** @227

证明 Hilbert 空间之间有界线性算子 $U:X\to Y$ 是酉算子当且仅当它将 $X$ 的规范正交基映至 $Y$ 的规范正交基。

**习题 15** @227

记$$ L=\operatorname{span}\{z^k\overline z^{\,l}\exp(-|z|^2/2)\mid k,l=0,1,\ldots\}, $$它在 $L^2(\mathbb C)$ 中稠密，其中复平面 $\mathbb C$ 取 Lebesgue 测度 $m(dz)$。

**习题 16** @227

对于整函数 $f:\mathbb C\to\mathbb C$，令$$ \|f\|^2=\int_{\mathbb C}|f(z)|^2\exp(-|z|^2/2)m(dz). $$

(1) 使 $\|f\|$ 有限的 $f$ 全体 $H$ 称为 Fock 空间，证明它是 Hilbert 空间。

(2) 证明 Fock 空间 $H$ 有个规范正交基 $\{e_k\mid k\in\mathbb Z_+\}$，其中$$ e_k(z)=\frac{z^k}{\sqrt{2^{k+1}\pi k!}}. $$

(3) 证明 Fock 空间 $H$ 上的赋值泛函 $f\mapsto f(z)$ 是连续的，其中 $z\in\mathbb C$。

(4) 证明 Fock 空间有子集 $\{K_z\mid z\in\mathbb C\}$ 使 $f\in H$ 时 $f(z)=\langle f,K_z\rangle$。

(5) 利用 Fock 空间的规范正交基计算 $K_z$。

**习题 17** @227

Bergman 空间 $A^2(M)$ 有个子集 $\{K_z\mid z\in M\}$ 使$$ f(z)=\int_M f(w)\overline{K_z(w)}m(dw),\quad f\in A^2(M). $$令 $K(z,w)=K_w(z)$，称 $K$ 为 $A^2(M)$ 的 Bergman 核或再生核。$M$ 上有界全纯函数 $\varphi$ 定义了一个乘法算子 $m_\varphi:A^2(M)\to A^2(M)$，$f\mapsto\varphi f$。

(1) 证明 $m_\varphi^*K_\lambda=\overline{\varphi(\lambda)}K_\lambda$。

(2) 用 $A^2(M)$ 的规范正交基 $\{e_k\mid k\}$ 计算 $K$。

(3) 求 $A^2(\mathbb D)$ 的再生核。

**习题 18** @227

概率空间 $(M,\mu)$ 上可测函数全体记为 $L(M,\mu)$，其中两个几乎处处相等的函数视为一个函数。这样所有 $L^p(M,\mu)$ 都是 $L(M,\mu)$ 的子空间。如果 $L$ 是 $L^2(M,\mu)$ 的闭线性子空间使 $L\subseteq L^\infty(M,\mu)$，证明 $L$ 是有限维的。

**习题 19** @228

设 $(M,\mu)$ 是概率空间。证明以下条件等价：

(1) $M$ 的每个可测划分中只有有限个成员非零集。

(2) $M$ 上任何可测函数 $f:M\to\mathbb C$ 都是本性有界的。

(3) $M$ 上任何可测函数 $f:M\to\mathbb C$ 都是可积的。

(4) $M$ 上空间 $L^\infty(M,\mu)$ 是有限维的。

(5) $M$ 上空间 $L^\infty(M,\mu)$ 是自反空间。

(6) $M$ 上空间 $L^1(M,\mu)$ 是自反空间。

(7) $M$ 上某个空间 $L^p(M,\mu)$ 是有限维的。

(8) $M$ 上所有空间 $L^p(M,\mu)$ 都是有限维的（$1\le p\le+\infty$）。

**习题 20** @228

设 $(M,\mu)$ 是全 $\sigma$-有限测度空间，证明 $L^1(M,\mu)$ 是自反空间当且仅当 $L^\infty(M,\mu)$ 是自反空间，当且仅当它们中一个是有限维的（从而另一个也是有限维的），当且仅当所有 $L^p(M,\mu)$ 都是有限维的。

**习题 21** @228

设 $(M,\mu)$ 是概率空间使 $L^1(M,\mu)$ 是无限维的，证明 $M$ 有可列个测度非零且相互不交的可测集。进而 $\ell^p$ 可等距嵌入至 $L^p(M,\mu)$ 中。

**习题 22 (Лузин)** @228

设 $(a_n)$ 和 $(b_n)$ 是实数列使三角级数$$ \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx) $$在某个非零 Lebesgue 可测集 $E$ 上绝对收敛，证明级数 $\sum_{n=1}^{\infty}(|a_n|+|b_n|)$ 收敛。

**习题 23** @228

对于以 $2\pi$ 为周期的可测函数 $f:\mathbb R\to\mathbb R$，令$$ \|f\|_2^2=\int_{-\pi}^{\pi}|f(t)|^2dt. $$使 $\|f\|_2$ 有限的 $f$ 全体成为一个 Hilbert 空间 $L^2_{2\pi}(\mathbb R)$。设 $f:\mathbb R\to\mathbb C$ 为 Young 函数——存在 $f_j\in L^2_{2\pi}(\mathbb R)$ 使$$ f(x)=\frac1\pi\int_{-\pi}^{\pi}f_1(t)f_2(t+x)dt, $$证明 $f$ 是以 $2\pi$ 为周期的连续函数。

**习题 24** @228

设 $(a_n)_{n=0}^{\infty}$ 和 $(b_n)_{n=1}^{\infty}$ 是实数列，证明三角级数$$ \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx) $$处处绝对收敛当且仅当它是一个 Young 函数 $f$ 的 Fourier 级数。

**习题 25** @229

证明 Hardy 空间 $H^2$ 中有个直交基 $\{e_n\mid n\ge0\}$，其中 $e_n(z)=z^n$。

**习题 26** @229

证明 Hardy 空间 $H^2$ 中实函数 $f$ 是常数函数。

**习题 27*** @229

Hardy 空间 $H^p$ 中实函数 $f$ 都是常数函数。

**习题 28** @229

设 $H$ 是集合 $M$ 上某些复值函数按通常线性运算所成的线性空间，使 $x\in M$ 时有 $f\in H$ 满足 $f(x)\ne0$。如果 $H$ 还是 Hilbert 空间使每个 $x\in M$ 对应的赋值泛函 $f\mapsto f(x)$ 是 $H$ 上的连续线性泛函（即有 $c_x>0$ 恒使 $|f(x)|\le c_x\|f\|$），则称 $H$ 是 $M$ 上的函数 Hilbert 空间。证明：

(1) 对每个 $y\in M$ 有唯一 $K_y\in H$ 使 $f\in H$ 时 $f(y)=\langle f,K_y\rangle$。作 $M\times M$ 上的函数 $K$ 使 $K(x,y)=K_y(x)$，称 $K$ 为 $H$ 的再生核。

(2) 由 $K_y:y\in M$ 张成的线性子空间稠于 $H$。如果 $\{e_i\mid i\in J\}$ 是 $H$ 的规范正交基，则$$ K(x,y)=\sum_{i\in J}e_i(x)\overline{e_i(y)}. $$

(3) $A^2(\mathbb D)$ 是 $\mathbb D$ 上函数 Hilbert 空间而 $L^2(\mathbb D)$ 则不是。

**习题 29** @229

设 $H$ 是集合 $M$ 上的一个函数 Hilbert 空间且 $M$ 上的函数 $\varphi$ 是 $H$ 的一个乘子——它使 $\varphi H\subseteq H$。将 $H$ 的乘子全体记为 $\Phi$。

(1) 乘子 $\varphi$ 是有界函数且 $A:H\to H$，$f\mapsto\varphi f$ 是有界线性算子。

(2) 构造 3 个函数 Hilbert 空间 $H_1,H_2,H_3$ 使 $\Phi_1\subset H_1$，$\Phi_2=H_2$，$\Phi_3\supset H_2$。

**习题 30** @229

证明所有的 Hilbert 空间 $X$ 都与某个函数 Hilbert 空间 $H$ 酉同构。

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

#### * 张量积 [@231]

设 $X,Y$ 是 Hilbert 空间。它们的代数张量积记为 $\operatorname{alg}(X\otimes Y)$。以下结论成立：

(1) $\operatorname{alg}(X\otimes Y)$ 上有唯一内积满足$$\langle x_1\otimes y_1,x_2\otimes y_2\rangle=\langle x_1,x_2\rangle\langle y_1,y_2\rangle.$$将 $\operatorname{alg}(X\otimes Y)$ 完备化所得的 Hilbert 空间记为 $X\otimes Y$。

(2) 若 $E,F$ 分别是 $X,Y$ 的直交系（基），则 $\{e\otimes f:e\in E,\ f\in F\}$ 是 $X\otimes Y$ 的直交系（基），且$$\dim(X\otimes Y)=\dim X\,\dim Y.$$

(3) 若 $L,M$ 分别是 $X,Y$ 的闭线性子空间，对应投影算子分别为 $P,Q$，则 $L\otimes M$ 是 $X\otimes Y$ 的闭线性子空间，对应投影算子为 $P\otimes Q$。

(4) 在酉同构意义下，$$L^2(M,\mu)\otimes L^2(N,\nu)=L^2(M\times N,\mu\otimes\nu),$$其中 $f\otimes g$ 对应于 $M\times N$ 上的函数 $(s,t)\mapsto f(s)g(t)$。

(5) $L^2(\mathbb R^n)$ 有直交基 $\{h_\alpha:\alpha\in\mathbb Z_+^n\}$，其中$$h_\alpha(x)=h_{\alpha_1}(x_1)\cdots h_{\alpha_n}(x_n).$$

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

### 7.5 赋范代数（p234–241）

#### §7.5 赋范代数

**定义 (代数)** @234

数域 $\mathbb K$ 上的线性空间 $A$ 称为代数，如果有乘法映射$$A\times A\to A:(x,y)\mapsto xy,$$使任意 $x,y,z\in A$ 与 $\lambda\in\mathbb K$ 满足结合律和数乘相容性$$ (xy)z=x(yz),\qquad \lambda(xy)=(\lambda x)y=x(\lambda y), $$以及分配律$$x(y+z)=xy+xz,\qquad (x+y)z=xz+yz.$$

**例 1 (算子代数)** @234

赋范空间 $X$ 上的有界线性算子全体 $B(X)$ 按算子的通常代数运算构成代数。$X$ 上全体线性算子 $L(X)$ 也构成代数，且 $B(X)$ 是它的子代数。实数域 $\mathbb R$ 是实代数，复数域 $\mathbb C$ 是复代数；二者都是交换代数。

#### 可逆元与同态 [@235]

**定义 (单位元与可逆元)** @235

若代数 $A$ 中有非零元 $e$ 使对每个 $x\in A$，$ex=xe=x$，则称 $e$ 为 $A$ 的单位元。单位元若存在则唯一，记为 $1$；其含义由所在代数确定，故 $\lambda1-x$ 也可简记为 $\lambda-x$。

若 $yx=1$，称 $x$ 左可逆、$y$ 为 $x$ 的左逆元；若 $xy=1$，称 $x$ 右可逆、$y$ 为 $x$ 的右逆元。若 $x$ 左右都可逆，则左右逆元相等，称 $x$ 可逆，逆元记为 $x^{-1}$。单位元可逆且 $1^{-1}=1$；可逆元 $x$ 的逆元也可逆，且 $(x^{-1})^{-1}=x$。若 $x,y$ 可逆，则 $xy$ 可逆且$$(xy)^{-1}=y^{-1}x^{-1}.$$

对代数 $A$ 中的 $x$，约定 $x^1=x$、$x^n=x^{n-1}x$；若 $A$ 有单位元，约定 $x^0=1$；若 $x$ 可逆，则对负整数 $n$ 约定 $x^n=(x^{-1})^{-n}$。

**定义 (代数同态、特征与理想)** @235

代数间的线性算子 $\phi:A\to B$ 若满足 $\phi(xy)=\phi(x)\phi(y)$，称为代数同态。非零代数同态 $f:A\to\mathbb K$ 称为特征。若 $A$ 有单位元 $1$，则 $f(1)=1$，因此特征在可逆元上不为零。

对代数 $A$ 的子集 $C,D$，记 $CD=\{xy:x\in C,y\in D\}$。若 $A$ 的线性子空间 $L$ 满足 $AL\cup LA\subseteq L$，称 $L$ 为 $A$ 的理想；理想是某个代数同态的核。若 $L$ 是理想，则商空间 $A/L$ 按 $[x][y]=[xy]$ 成为代数，自然投影 $\pi:A\to A/L$ 是同态；若 $A$ 有单位元，则 $[1]$ 是商代数的单位元。

**例 2 (矩阵代数)** @235

数域 $\mathbb K$ 上 $n$ 阶矩阵全体 $M_n(\mathbb K)$ 按矩阵加法、数乘和乘法构成代数，其单位元是 $n$ 阶单位矩阵 $I_n$，可逆元是可逆矩阵（非奇异矩阵）。

**例 3 (函数代数与求值特征)** @235

设 $X$ 是非空集合，则 $\mathbb C^X$ 按通常的函数运算构成对合代数。对 $x\in X$，求值泛函 $\hat x(f)=f(x)$ 是特征，并满足$$ \widehat{af}=a\hat f,\qquad \widehat{f+g}=\hat f+\hat g,\qquad \widehat{fg}=\hat f\hat g,\qquad \widehat{\overline f}=\overline{\hat f}. $$取恒等于 $1$ 的函数 $e$ 时，$\hat x(e)=1$。

**例 4 (矩阵代数上无特征)** @236

当 $n\geq2$ 时，矩阵代数 $M_n(\mathbb C)$ 上无特征。

#### 代数范数 [@236]

**定义 (赋范代数与 Banach 代数)** @236

代数 $A$ 上满足次可乘性$$\|xy\|\leq\|x\|\,\|y\|$$的范数称为代数范数。此时 $(A,\|\cdot\|)$ 称为赋范代数；完备的赋范代数称为 Banach 代数。以下结论成立：

(1) 赋范代数上的乘法映射 $A\times A\to A:(x,y)\mapsto xy$ 连续。

(2) 对赋范代数 $A$ 中任意 $x$，$$\lim_{n\to\infty}\|x^n\|^{1/n}=\inf_{n\geq1}\|x^n\|^{1/n}.$$

(3) 有单位元 $1$ 的赋范代数 $A$ 可改赋等价代数范数，使 $\|1\|=1$，并且$$\|x\|'=\sup\left\{\frac{\|xy\|}{\|y\|}:y\in A,\ y\ne0\right\}.$$

(4) 赋范代数 $A$ 的子集 $L$ 是闭理想，当且仅当它是某个连续同态 $\phi:A\to B$ 的核；此时商代数 $A/L$ 是赋范代数。

(5) Banach 代数 $A$ 上的代数同态 $f:A\to\mathbb K$ 连续，且 $\|f\|\leq1$。

**例 5 (商代数同构于复数域)** @236

令 $L=\{f\in C[a,b]:f(a)=0\}$，则 $L$ 是 $C[a,b]$ 的闭理想。令 $\phi([f])=f(a)$，则 $\phi:C[a,b]/L\to\mathbb C$ 是代数同构，因而是可逆代数同态。

**例 6 (连续函数的 Banach 代数)** @236

设 $X$ 是紧空间，则 $C(X)$ 按上确界范数是交换 Banach 代数，恒等于 $1$ 的函数 $e$ 是单位元。$f\in C(X)$ 可逆，当且仅当 $f$ 无零点；此时 $1/f$ 是其逆元，且 $f^n(x)=(f(x))^n$。

**例 7 ($\ell^1(\mathbb Z)$ 的卷积代数)** @236

将 $\ell^1(\mathbb Z)$ 的成员写作 $[a_n]_{n\in\mathbb Z}$，则按卷积$$[a_n]_{n\in\mathbb Z}[b_n]_{n\in\mathbb Z}=[c_n]_{n\in\mathbb Z},\qquad c_n=\sum_{i+j=n}a_i b_j$$成为交换 Banach 代数。对整数 $i$，令 $e_i$ 是第 $i$ 项为 $1$、其余项为 $0$ 的双向序列，则 $e_ie_j=e_{i+j}$，$e_0$ 是单位元，$e_n$ 与 $e_{-n}$ 互为逆元，且 $e_n=e_1^n$。

对 $[a_n]\in\ell^1(\mathbb Z)$ 及 $z\in\mathbb T$，令$$F([a_n])(z)=\sum_{n\in\mathbb Z}a_nz^n.$$此级数绝对一致收敛，故 $F([a_n])$ 是 $\mathbb T$ 上的连续函数，且 $F([a_n][b_n])=F([a_n])F([b_n])$。因此 $F:\ell^1(\mathbb Z)\to C(\mathbb T)$ 是连续代数同态，称为 Fourier 变换。

**例 8 (函数与测度的卷积代数)** @237

Lebesgue 可积函数 $f:\mathbb R^n\to\mathbb C$ 全体 $L^1(\mathbb R^n)$ 按卷积成为交换 Banach 代数，其中$$f*g(x)=\int_{\mathbb R^n}f(y)g(y-x)\,dy.$$

以 $\mathcal M(\mathbb R^n)$ 记 $\mathbb R^n$ 上 Borel 复值测度全体，它在通常线性运算与全变差范数下是 Banach 空间；按$$ (\mu*\nu)(E)=\int_{\mathbb R^n\times\mathbb R^n}\chi_E(x+y)\,\mu(dx)\nu(dy) $$作卷积时，它是有单位元的 Banach 代数。将 $f$ 诱导的加权复值测度 $f(x)\,dx$ 记为 $Mf$，则 $M:L^1(\mathbb R^n)\to\mathcal M(\mathbb R^n)$ 是等距代数同态。

#### 对合代数 [@237]

若集合 $A$ 到自身的非恒等映射 $x\mapsto x^*$ 满足 $(x^*)^*=x$，称它为 $A$ 上的对合运算。若代数 $A$ 上的对合满足$$ (xy)^*=y^*x^*,\qquad (ax+by)^*=\overline a\,x^*+\overline b\,y^*, $$则称 $A$ 为对合代数。若 $A$ 还有代数范数并且 $\|x^*\|=\|x\|$，称 $A$ 为对合赋范代数。

若复 Banach 代数 $A$ 还是对合代数且恒有 $\|x^*x\|=\|x\|^2$，称 $A$ 为 $C^*$-代数。此时 $\|x^*\|=\|x\|$，故 $C^*$-代数是对合 Banach 代数。

**例 9 (对合 Banach 代数)** @237

(1) $\ell^1(\mathbb Z)$ 是对合 Banach 代数，对合为 $[a_n]^*=[\overline{a_{-n}}]$。

(2) $L^1(\mathbb R^n)$ 是对合 Banach 代数，对合为 $f^*(x)=\overline{f(-x)}$。

(3) $C_0(\mathbb R^n)$ 是 $C^*$-代数，对合为函数的复共轭。

(4) $B(H)$ 是 $C^*$-代数；它的闭对合子代数也是 $C^*$-代数，称为实在的 $C^*$-代数，因为它具体作用于一个 Hilbert 空间。

**例 10 (Fourier 变换保持对合)** @237

Fourier 变换 $F:L^1(\mathbb R^n)\to C_0(\mathbb R^n)$ 将卷积转换成乘法，并且$$F(f^*)(x)=\overline{F(f)(x)}.$$因此 Fourier 变换是对合代数同态。

**定理 1 (可逆元及逆映射的连续性)** @238

设 Banach 代数 $A$ 有单位元 $1$ 且 $\|1\|=1$。任取 $x\in A$ 与数 $\lambda$，则：

(1) 若$$|\lambda|>\lim_{n\to\infty}\|x^n\|^{1/n},$$则 $\lambda-x$ 可逆，且其逆元有 Laurent 展式$$\frac{1}{\lambda-x}=\sum_{n=0}^\infty\frac{x^n}{\lambda^{n+1}}.$$

(2) 若 $|\lambda|>\|x\|$，则$$\|(\lambda-x)^{-1}\|\leq (|\lambda|-\|x\|)^{-1}.$$

(3) 若 $x$ 可逆且 $\|y-x\|<\|x^{-1}\|^{-1}$，则 $y$ 也可逆。因此 $A^\times$ 是开集。

(4) 若 $x$ 可逆，则$$\lim_{y\to x}\|y^{-1}-x^{-1}\|=0,\qquad \|x^{-1}\|\,d(x,\partial A^\times)\geq1.$$

**例 (Hamilton 四元数体)** @238

Hamilton 四元数体 $\mathbb H$ 是实可除代数。作为四维实线性空间，$\mathbb H$ 的基为 $\{1,i,j,k\}$，乘法满足$$i^2=j^2=k^2=-1,\qquad ij=-ji=k,\quad jk=-kj=i,\quad ki=-ik=j.$$若 $x=a+bi+cj+dk$，令 $x^*=a-bi-cj-dk$，则$$x^*x=xx^*=a^2+b^2+c^2+d^2.$$因此 $\mathbb H$ 按乘法、对合 $x\mapsto x^*$ 及范数 $|x|=\sqrt{x^*x}$ 成为对合 Banach 代数，且 $|xy|=|x||y|$。当 $x\ne0$ 时，$x^{-1}=x^*/|x|^2$；求逆映射在 $\mathbb H^\times$ 上光滑。

**推论 2 (可逆有界算子的开集与逆映射)** @238

设 $X,Y$ 是 Banach 空间。从 $X$ 到 $Y$ 的可逆有界线性算子全体 $B(X,Y)^\times$ 是 $B(X,Y)$ 的开集。若它非空，则 $X$ 与 $Y$ 拓扑同构，且求逆映射$$A\mapsto A^{-1}:B(X,Y)^\times\to B(Y,X)^\times$$连续。若 $1\leq p_1<p_2\leq+\infty$，则 $\ell^{p_1}$ 与 $\ell^{p_2}$ 不拓扑同构，因此 $B^\times(\ell^{p_1},\ell^{p_2})=\varnothing$；即使维数相同，可逆算子集也可能为空。

#### 习题（p238–241）

**习题 1** @238

对于没有单位元的代数 $A$，认为 $A\cap\mathbb K=0$。形式地命 $A^+=A+\mathbb K$。在 $A^+$ 中引入以下运算：$$ (x+a)+(y+b)=x+y+(a+b),\qquad \lambda(x+a)=\lambda x+\lambda a, $$$$ (x+a)(y+b)=(xy+ay+bx)+ab. $$证明 $A^+$ 是有单位元的代数且 $A$ 是 $A^+$ 的一个理想使 $A^+/A\cong\mathbb K$。

**习题 2** @239

证明代数同态 $\phi:A\to B$ 有唯一同态延拓 $\phi^+:A^+\to B^+$ 使 $\phi^+(1)=1$。

**习题 3** @239

(1) 如果代数 $A$ 中某对元素 $x,y$ 交换：$xy=yx$，证明$$ (x+y)^n=\sum_{i=0}^n\frac{n!}{i!(n-i)!}x^iy^{n-i}, $$$$ x^n-y^n=(x-y)\sum_{i=0}^{n-1}x^iy^{n-i-1}. $$

(2) 如果代数 $A$ 中 $y$ 与可逆元 $x$ 交换，证明 $y$ 与 $x^{-1}$ 交换。

**习题 4** @239

设 $M$ 是 $\mathbb R^n$ 的开集而 $f:M\to\mathbb C$ 是 $l$ 阶连续可微函数，令$$ \|f\|=\sum_{|\alpha|\le l}\sup_{x\in M}\frac{|\partial^\alpha f(x)|}{\alpha!}, $$其中 $\alpha$ 是非负整数数组使 $|\alpha|=\alpha_1+\cdots+\alpha_n\le l$。

(1) 使 $\|f\|$ 有限（即 $\partial^\alpha f$ 对 $|\alpha|\le l$ 都有界）的 $f$ 全体 $C_b^l(M)$ 按函数的通常代数运算和范数 $\|\cdot\|$ 成为交换 Banach 代数，其中收敛刻画的是次数不超过 $l$ 的各阶偏导数一致收敛。

(2) 取值恒为 1 的函数 $e$ 是 $C_b^l(M)$ 的单位元。而 $f\in C_b^l(M)$ 可逆当且仅当 $f$ 下有界——有常数 $c>0$ 使 $|f|\ge c$。此时 $f$ 的逆元是 $1/f$。

(3) 使 $\partial^\alpha f$（$|\alpha|\le l$）能（唯一地）连续延拓到 $M$ 的闭包 $\overline M$ 上的函数 $f$ 全体 $C_b^l(\overline M)$ 是 $C_b^l(M)$ 的闭子代数。

(4) 函数 $f\in C_b^l(\overline M)$ 在 $C_b^l(M)$ 中可逆时，其逆元在 $C_b^l(\overline M)$ 中。

**习题 5** @239

设 $A$ 是 Banach 代数 $B$ 的闭子代数并且它们有相同的单位元。证明 $\partial_A A^\times\subseteq\partial_B B^\times$，其中下标表示相应的全空间。

**习题 6** @239

设 $A$ 是有单位的 Banach 代数且 $x$ 是 $A$ 中一个元素使其幂序列 $(x^n)_{n=1}^{\infty}$ 有界。设 $a_{nk}$（$n,k\ge0$）是一些与 $x$ 交换的元素，使每个级数 $\sum_{k=0}^{\infty}a_{nk}$ 绝对可和且$$ \lim_{n\to\infty}\left(\|a_{n0}\|+\sum_{k=1}^{\infty}\|a_{n,k-1}-a_{nk}\|\right)=0. $$证明：

(1) 级数 $\sum_{k=0}^{\infty}a_{nk}x^k$ 绝对可和，其和记为 $y_n$。

(2) 当 $y\in\operatorname{co}\{x^k\mid k\ge0\}$ 时，$\lim_{n\to\infty}(y-1)y_n=0$。

**习题 7** @240

设 $A$ 是有单位的 Banach 代数而 $x\in\partial A^\times$。证明：

(1) $x$ 是左拓扑零因子，即 $\inf\{\|xy\|:\|y\|=1\}=0$。

(2) $x$ 是右拓扑零因子，即 $\inf\{\|yx\|:\|y\|=1\}=0$。

(3) $\overline{A^\times}\,\partial A^\times\cup\partial A^\times\,\overline{A^\times}\subseteq\partial A^\times$。

**习题 8*** @240

设 $1$ 是复代数 $A$ 的单位元，证明使 $f(1)=1$ 的线性泛函 $f:A\to\mathbb C$ 是特征当且仅当核空间 $\ker f$ 是异于 $A$ 的最大理想——如果 $A$ 的理想 $J$ 使 $\ker f\subseteq J\subseteq A$，则 $J=\ker f$ 或 $J=A$。

**习题 9** @240

证明 $\varphi:\ell^1(\mathbb Z)\to\mathbb C$ 是特征当且仅当有唯一 $z\in\mathbb T$ 使$$ \varphi([a_n])=\sum_{n\in\mathbb Z}a_nz^n,\quad [a_n]\in\ell^1(\mathbb Z). $$

**习题 10** @240

证明线性泛函 $\varphi:L^1(\mathbb R^n)\to\mathbb C$ 是特征当且仅当有 $x\in\mathbb R^n$ 恒使$$ \varphi(f)=\int_{\mathbb R^n}f(y)\exp(-2\pi\sqrt{-1}\,x\cdot y)dy. $$

**习题 11** @240

证明 $L^1(\mathbb T)$ 按卷积成为 Banach 代数，卷积定义为$$ (f*g)(z)=\int_{\mathbb T}f(w)g(w^{-1}z)|dw|_1. $$仿习题 10，求 $L^1(\mathbb T)$ 上特征的形式。

**习题 12** @240

记 $z^k=z_1^{k_1}\cdots z_n^{k_n}$。说明 $\varphi$ 是 $\ell^1(\mathbb Z^n)$ 上特征当且仅当有唯一 $z\in\mathbb T^n$ 使对 $\ell^1(\mathbb Z^n)$ 中任何 $f$ 成立$$ \varphi(f)=\sum_{k\in\mathbb Z^n}f(k)z^k. $$

**习题 13** @240

设 $X$ 是紧度量空间，证明 $\varphi:C(X)\to\mathbb C$ 是特征当且仅当有 $x\in X$ 使 $f\in C(X)$ 时 $\varphi(f)=f(x)$（熟悉拓扑者可设 $X$ 为紧 Hausdorff 空间）。

**习题 14** @240

设 $A$ 是有单位元的代数。如果 $x$ 是 $A$ 的零因子——存在非零元 $y\in A$ 使 $xy=0$ 或 $yx=0$，证明 $x$ 不可逆。

**习题 15** @240

设 $\pi:A\to B$ 是代数间满同态使 $\ker\pi=I$。证明以下条件等价：

(1) $I$ 是 $A$ 的极大理想：$A$ 中包含 $I$ 的理想只有 $I$ 和 $A$。

(2) $B$ 是单代数：$B$ 的理想只有 $0$ 和 $B$。

**习题 16** @240

有界连续函数 $f:\mathbb R\to\mathbb C$ 全体 $C_b(\mathbb R)$ 按通常的代数运算和上确界范数成为 $C^*$-代数。

**习题 17** @240

设 $I$ 是有单位的 Banach 代数 $A$ 的极大理想，证明 $I$ 是闭的。

**习题 18** @241

设 $A$ 是 Banach 代数而 $f:A\to M_n(\mathbb C)$ 是满同态，证明 $f$ 连续。

**习题 19** @241

将 $\ell^1(\mathbb N)$ 视为 $\ell^1(\mathbb Z)$ 的闭子空间：对任何 $a\in\ell^1(\mathbb N)$，当 $n$ 是负整数时，认为 $a_n=0$。说明 $\ell^1(\mathbb N)$ 按 $\ell^1(\mathbb Z)$ 的卷积成为有单位元的闭子代数（从而是 Banach 代数）。

**习题 20** @241

说明 $f$ 是 $\ell^1(\mathbb N)$ 的特征当且仅当有唯一复数 $z$ 使 $|z|\le1$ 且$$ f(a)=\sum_{n\ge0}a_nz^n,\quad a\in\ell^1(\mathbb N). $$

**习题 21** @241

证明实代数 $A$ 的复化 $A_{\mathbb C}$ 按以下乘法和数乘是复代数：$$ (x+\sqrt{-1}y)(u+\sqrt{-1}v)=(xu-yv)+\sqrt{-1}(xv+yu), $$$$ (a+\sqrt{-1}b)(x+\sqrt{-1}y)=(ax-by)+\sqrt{-1}(ay+bx). $$

**习题 22** @241

设 $f:\mathbb R\to\mathbb C$ 是连续函数而 $f_s(x)=f(x+s)$，证明以下条件等价：

（Bohr 定义）函数 $f$ 是几乎周期的——对于 $\varepsilon>0$ 有 $r>0$ 使长度为 $r$ 的区间 $I$ 都含有一点 $s$ 使 $\|f-f_s\|<\varepsilon$。此时 $f$ 一致连续。

（Bochner 条件）函数 $f$ 有界且其平移集 $\{f_t\mid t\in\mathbb R\}$ 是 $C_b(\mathbb R)$ 的列紧集。

**习题 23** @241

作为 $C_b(\mathbb R)$ 的子空间，几乎周期函数的全体 $AP$ 是 $C^*$-代数。

**习题 24** @241

复数列 $(a_n)_{n=0}^{\infty}$ 简记为 $(a_n)$，其全体 $\mathbb C^{\mathbb N}$ 上规定以下运算：$$ (a_n)+(b_n)=(a_n+b_n),\quad c(a_n)=(ca_n), $$$$(a_n)(b_n)=(c_n),\quad c_n=\sum_{i=0}^n a_i b_{n-i}.$$特别地 $c_0=a_0b_0$。证明：

(1) $\mathbb C^{\mathbb N}$ 这些运算成为交换的复代数。

(2) 当 $k$ 是非负整数时，令 $e_k=(\delta_{kn})_{n=0}^{\infty}$，则 $e_ke_l=e_{k+l}$。

(3) 复数列 $e_0$ 是 $\mathbb C^{\mathbb N}$ 的单位元。

(4) 复数列 $(a_n)_{n=0}^{\infty}$ 在 $\mathbb C^{\mathbb N}$ 中可逆当且仅当 $a_0\ne0$。

**习题 25** @241

以 $\mathbb C[[z]]$ 表示系数为复数的形式幂级数 $\sum_{n=0}^{\infty}a_nz^n$（形式幂级数没有收敛问题）全体，在这个集合上规定以下运算：$$ \sum_{n=0}^{\infty}a_nz^n+\sum_{n=0}^{\infty}b_nz^n=\sum_{n=0}^{\infty}(a_n+b_n)z^n, $$$$ c\sum_{n=0}^{\infty}a_nz^n=\sum_{n=0}^{\infty}ca_nz^n, $$$$ \left(\sum_{n=0}^{\infty}a_nz^n\right)\left(\sum_{n=0}^{\infty}b_nz^n\right)=\sum_{n=0}^{\infty}c_nz^n,\quad c_n=\sum_{i=0}^n a_i b_{n-i}. $$这使 $\mathbb C[[z]]$ 成为一个有单位的复代数。证明有代数同构 $f:\mathbb C^{\mathbb N}\to\mathbb C[[z]]$ 使 $f(e_1)=z$。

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

### 8.2 紧算子与 Fredholm 算子（p249–255）

#### §8.2 紧算子与 Fredholm 算子

**定义 (紧算子)** @249

若 $A:X\to Y$ 把有界集映为列紧集，则称 $A$ 紧。它有界、值域可分；有限秩算子紧。

**例 (连续核诱导的紧算子)** @249

连续核 $K:[a,b]\times[a,b]\to\mathbb C$ 定义积分算子$$A:C[a,b]\to C[a,b],\qquad (Af)(x)=\int_a^bK(x,y)f(y)\,dy.$$有界集经 $A$ 映为一致有界、等度连续集，故由 Arzelà–Ascoli 定理 $A$ 紧。

紧算子具有以下性质：

(1) 若 $A_1,A_2:X\to Y$ 紧，则其线性组合 $\lambda_1A_1+\lambda_2A_2$ 紧；所以 $X$ 到 $Y$ 的紧算子全体 $K(X,Y)$ 是 $B(X,Y)$ 的线性子空间。

(2) 若 $A:X\to Y$ 与 $B:Y\to Z$ 中一个有界、另一个紧，则复合 $BA$ 紧。因此 $K(X):=K(X,X)$ 是 $B(X)$ 的理想，称为紧算子理想。

(3) 若 $Y$ 完备，则 $K(X,Y)$ 按算子范数完备；特别地，$K(Y)$ 是闭理想。

**定理 1 (Schauder，1930)** @249

设 $A:X\to Y$ 是有界线性算子。如果 $A$ 是紧算子，则共轭算子 $A^*$ 是紧算子；反命题在 $Y$ 完备时成立。

**定义 (紧摄动)** @249

若 Banach 空间之间的两个算子 $A_1,A_2:X\to Y$ 之差是紧算子，则称它们互为紧摄动，记为 $A_1\sim A_2$ 或 $A_1\equiv A_2\pmod K$。紧摄动是 $B(X,Y)$ 上的等价关系，并满足：

(1) 若 $A_1\sim A_2$，则 $A_1^*\sim A_2^*$；反之亦然。

(2) 若 $A_1\sim A_2$ 且 $B_1\sim B_2$，则对标量 $a,b$，有 $aA_1+bB_1\sim aA_2+bB_2$。

(3) 若 $A_1\sim A_2$ 且 $B_1\sim B_2$，则 $B_1A_1\sim B_2A_2$。

**引理 2** @249

设 $B$ 是 Banach 空间 $X$ 上恒等算子 $I$ 的紧摄动，则：

(1) 若 $L$ 是 $X$ 的闭线性子空间，则 $B(L)$ 也是闭线性子空间。

(2) $\dim\operatorname{cok}B=\dim\ker B^*=\dim\ker B<+\infty$。

**定理 3 (Riesz–Schauder)** @250

设 $A$ 是复 Banach 空间 $X$ 上的紧算子，则：

(1) $\dim X=+\infty$ 时，$0\in\sigma(A)$。

(2) $\lambda\in\sigma(A)\setminus\{0\}$ 时，$\lambda$ 是特征值且 $\dim\ker(\lambda I-A)<+\infty$。

(3) $\sigma(A)$ 至多可列，唯一可能的聚点为 $0$。

(4) $\sigma(A)\setminus\{0\}=\sigma(A^*)\setminus\{0\}$，相应特征子空间维数相同。

(5) $0\ne\lambda\in\sigma(A)$ 时，$(\lambda I-A)x=y$ 可解 $\iff f(y)=0$（$\forall f\in\ker(\lambda I-A^*)$）。

(6) $(\lambda I-A^*)f=g$ 可解 $\iff g(x)=0$（$\forall x\in\ker(\lambda I-A)$）。

若 $A$ 有限秩，则 $\sigma(A)$ 有限，且 $|\sigma(A)|\leq\dim\operatorname{ran}A+1$。

**例 2 (Volterra 算子)** @250

设 $K:[a,b]\times[a,b]\to\mathbb C$ 是有界 Borel 函数，且 $x<y$ 时 $K(x,y)=0$。积分算子$$V:L^2[a,b]\to L^2[a,b],\qquad (Vf)(x)=\int_a^bK(x,y)f(y)\,dy$$是紧算子。其谱为 $\sigma(V)=\{0\}$，故 $V$ 没有非零特征值。不同 Volterra 核可以使 $0$ 成为或不成为 $V$ 的特征值。

**定理 4** @251

设 $A$ 是复 Hilbert 空间 $H$ 上的紧算子，则：

(1) $\lambda\in\sigma(A)\iff\bar\lambda\in\sigma(A^*)$。

(2) $\lambda\ne0$ 时，$\dim\ker(\lambda I-A)=\dim\ker(\bar\lambda I-A^*)$。

(3) $\lambda\ne0$ 时，$(\lambda I-A)x=y$ 可解 $\iff\langle y,z\rangle=0$，对所有 $A^*$ 的 $\bar\lambda$ 特征向量 $z$。

(4) $\lambda\ne0$ 时，$(\lambda I-A^*)y=x$ 可解 $\iff\langle x,z\rangle=0$，对所有 $A$ 的 $\lambda$ 特征向量 $z$。

**定理 5** @251

设 $A$ 是复 Hilbert 空间 $H$ 上的正规紧算子，且 $\sigma(A)=\{\lambda_k\}$。令 $E_k=\ker(\lambda_kI-A)$，则：

(1) $H$ 有正交分解 $H=\bigoplus_k E_k$。

(2) 设 $P_k$ 是 $E_k$ 对应的投影算子，则 $\sum_k\lambda_kP_k$ 依算子范数收敛于 $A$。

(3) $H$ 有规范正交基 $\{e_i\}$，由 $A$ 的特征向量构成。

**定理 6 (Fredholm 算子的判别)** @251

设 $A:X\to Y$ 是 Banach 空间之间的算子。以下条件等价：

(1) $\dim\ker A,\dim\operatorname{cok}A<+\infty$；$\operatorname{ind}A=\dim\ker A-\dim\operatorname{cok}A$。

(2) $\operatorname{ran}A$ 闭且 $\dim\ker A,\dim\ker A^*<+\infty$；$\operatorname{ind}A=\dim\ker A-\dim\ker A^*$。

(3) $\exists b>0:\ \|Ax\|\geq b\,d(x,\ker A)\ (x\in X)$。

(4) $\exists B:Y\to X:\ I-BA,I-AB$ 是有限秩等价算子。

(5) $\exists B:Y\to X:\ I-BA,I-AB$ 有限秩；原书指标式 $\operatorname{ind}A=\dim\operatorname{ran}(I-BA)-\dim\operatorname{ran}(I-BA)$。

(6) $\exists B:X\to Y:\ I-BA,I-AB$ 紧；称 $B$ 为 $A$ 的仿逆，且 $B$ Fredholm、$\operatorname{ind}B=-\operatorname{ind}A$。

**命题 (Fredholm 算子的仿逆与指标)** @252

设 $A$ 是 Fredholm 算子而 $B$ 是 $A$ 的仿逆，则：

(1) $B_1$ 是 $A$ 的仿逆，当且仅当 $B_1$ 是 $B$ 的紧摄动。

(2) $\operatorname{ind}A=0$，当且仅当 $A$ 是某个可逆算子 $A_1$ 的紧摄动。

(3) $\operatorname{ind}A=0$，当且仅当 $A$ 与某个可逆算子 $A_1$ 之差是有限秩算子。

**例 3 (左右平移)** @252

左右平移 $S_\pm:\ell^p\to\ell^p$ 是 Fredholm 算子且 $\operatorname{ind}S_\pm=\pm1$。其中 $\ker S_+=\mathbb C e_1$、$\operatorname{cok}S_+=\{0\}$；$\ker S_- =\{0\}$、$\operatorname{cok}S_-\cong\mathbb C e_1$。

**例 4 (互为仿逆的左右平移)** @252

对例 3 中的左右平移，$I-S_-S_+$ 是以 $\mathbb C e_1$ 为投影子空间的投影算子，且 $I=S_+S_-$。因此 $S_+$ 与 $S_-$ 互为仿逆。

**定义 (Fredholm 算子道)** @252

称 $A_t$（$0\leq t\leq1$）是连接 $A_0$ 与 $A_1$ 的 Fredholm 算子道，如果每个 $A_t$ 都是 Fredholm 算子且 $t\mapsto A_t$（依范数）连续。

**命题 (指标的性质)** @252

(1) 可加性（Atkinson）：$A:X\to Y,B:Y\to Z$ Fredholm，则 $BA$ Fredholm，原书记 $\operatorname{ind}(AB)=\operatorname{ind}A+\operatorname{ind}B$。

(2) 紧摄动不变性：$A_1\sim A_0$ 且 $A_0$ Fredholm，则 $A_0+t(A_1-A_0)$（$0\leq t\leq1$）均 Fredholm 且指标相同。

(3) 同伦不变性：Fredholm 道 $A_t$ 连接 $A_0,A_1$ 时，$\operatorname{ind}A_0=\operatorname{ind}A_1$。

**定理 9 (Dieudonné)** @252

Banach 空间 $X$ 到 Banach 空间 $Y$ 的 Fredholm 算子全体 $F(X,Y)$ 是 $B(X,Y)$ 的开集，其连通分支也是开集。并且：

(1) 指标映射 $\operatorname{ind}:F(X,Y)\to\mathbb Z$ 是局部常值函数（因而连续）。

(2) 核维数映射 $\dim\ker:F(X,Y)\to\mathbb Z$ 是上半连续函数。

(3) 余核维数映射 $\dim\operatorname{cok}:F(X,Y)\to\mathbb Z$ 是上半连续函数。

**例 5 (平移算子的本质可逆性)** @252

对平移 $S_\pm:\ell^p\to\ell^p$ 与复数 $\lambda$：

(1) 当 $|\lambda|>1$ 时，$\lambda I-S_\pm$ 可逆，故 $\operatorname{ind}(\lambda I-S_\pm)=0$。

(2) 当 $|\lambda|<1$ 时，利用 $S_+$ 与 $S_-$ 互为仿逆，$\lambda I-S_\pm$ 是 Fredholm 算子且 $\operatorname{ind}(\lambda I-S_\pm)=\pm1$。

(3) 当 $|\lambda|=1$ 时，$\lambda I-S_\pm$ 都不是 Fredholm 算子。

#### 习题（p253–256）

**习题 1** @253

设 $X$ 是自反空间。有界线性算子 $A:X\to Y$ 是紧算子当且仅当 $X$ 中序列 $(x_n)$ 弱收敛于 $0$ 时，$$ \lim_{n\to\infty}\|Ax_n\|=0. $$

**习题 2** @253

证明 §8.1 习题 2 中的对角算子 $A$ 为紧算子当且仅当$$ \lim_{n\to\infty}a_n=0. $$

**习题 3** @253

如果 Banach 空间 $X$ 有个 Schauder 基 $\{e_n\mid n\ge1\}$，证明 $X$ 上每个紧算子 $A$ 可由有限秩算子按范数逼近。

**习题 4** @253

设 $(X,\mu)$ 及 $(Y,\nu)$ 是全 $\sigma$-有限测度空间。设 $K:X\times Y\to\mathbb C$ 是可测函数，$1<p<+\infty$ 且 $q$ 是 $p$ 的共轭数。如果$$ \int_X\left(\int_Y|K(x,y)|^q\,\nu(dy)\right)^{p/q}\,\mu(dx)<+\infty, $$试证明积分算子 $K:L^p(Y)\to L^p(X)$ 是紧算子，其中$$ (Kf)(x)=\int_Y K(x,y)f(y)\,\nu(dy),\qquad f\in L^p(Y). $$

**习题 5** @253

设 $A$ 是复 Banach 空间 $X$ 上紧算子而 $\lambda$ 是非零复数。证明：对任何 $[x]\in X/\ker(\lambda I-A)$，存在 $x'\in[x]$ 使$$ \|x'\|=\|[x]\|. $$

**习题 6** @253

设 $T$ 是复 Banach 空间 $X$ 上紧算子。当 $1$ 不是 $T$ 的特征值时，方程$$ x-Tx=y $$对任何 $y$ 有唯一解。

**习题 7** @253

乘法算子 $m_\varphi:L^2[0,1]\to L^2[0,1]$ 为紧算子时是零算子。

**习题 8** @254

定义函数 $K:[0,1]\times[0,1]\to\mathbb C$ 与线性算子 $A:L^2[0,1]\to L^2[0,1]$ 如下：$$ K(x,y)= \begin{cases} (1-x)y,&y\le x,\\ (1-y)x,&x\le y, \end{cases} $$$$ (Af)(x)=\int_0^1K(x,y)f(y)\,dy,\qquad f\in L^2[0,1]. $$证明：

(1) $\lambda$ 是 $A$ 的特征值当且仅当有正整数 $n$ 使 $\lambda=1/(n\pi)^2$。此时，相应的特征子空间是 $\mathbb C\sin(n\pi\cdot)$。

(2) $A$ 是正的紧算子且其算子范数为 $\pi^{-2}$。

**习题 9** @254

当 $0<\alpha<\beta\le1$ 时，证明包含映射 $A:C^{0,\beta}[a,b]\to C[a,b]$ 和包含映射 $B:C^{0,\beta}[a,b]\to C^{0,\alpha}[a,b]$ 都是紧算子。

**习题 10** @254

设 $X_i$ 和 $Y_i$ 是 Banach 空间，作 $l^1$ 和 $X=X_1\times X_2$ 及 $Y=Y_1\times Y_2$。设 $T_i:X_i\to Y_i$ 是有界线性算子，作有界线性算子 $T:X\to Y$ 使$$ T(x_1,x_2)=(T_1x_1,T_2x_2). $$证明 $\|T\|=\|T_1\|\vee\|T_2\|$。进而证明 $T$ 是紧算子当且仅当每个 $T_i$ 是紧算子。

**习题 11 (Douglas)** @254

设 $A:X\to Y$ 及 $B:W\to Y$ 是 Banach 空间之间的有界线性算子使 $\operatorname{ran}A\subseteq\operatorname{ran}B$ 且 $B$ 是单射，则有有界线性算子 $C:X\to W$ 使 $A=BC$。

**习题 12** @254

设 $A:X\to Y$ 及 $B:W\to Y$ 是 Banach 空间之间的有界线性算子使 $\operatorname{ran}A\subseteq\operatorname{ran}B$。如果 $B$ 是紧算子，证明 $A$ 是紧算子。

**习题 13** @254

设 $X$ 是自反空间，证明有界线性算子 $A:X\to l^1$ 是紧算子。

**习题 14** @254

命 $Af$ 是 $f$ 的导函数，求 $A:C^1[a,b]\to C[0,1]$ 的指标。

**习题 15** @254

设 $X$ 是自反空间而算子 $A:X\to Y$ 的共轭算子 $A^*$ 为 Fredholm 算子，证明 $A$ 也是 Fredholm 算子。

**习题 16** @254

证明在 §7.2 习题 1 的条件 (3) 下，$A$ 是紧算子。

**习题 17*** @254

设 $H$ 是 Hilbert 空间而 $A:H\to H$ 是紧算子。命$$ X=\{x\in H:\|x\|\le1\},\qquad f(x)=\langle Ax,x\rangle, $$证明 $f:X\to\mathbb C$ 是弱连续函数。

**习题 18** @254

设 $A:X\to Y$ 是单的线性算子而 $B:Y\to Z$ 是满的线性算子使 $\operatorname{ran}A=\ker B$，证明线性维数$$ \dim Y=\dim X+\dim Z. $$

**习题 19** @255

设 $A:X\to Y$ 是指标为零的 Fredholm 算子。证明以下条件等价：

(1) $A$ 是单射。

(2) 存在算子 $B:Y\to X$ 使 $BA=I$。

(3) $A$ 是满射。

(4) 存在算子 $B:Y\to X$ 使 $AB=I$。

**习题 20 (Banach 闭值域定理)** @255

设 $A:X\to Y$ 是 Banach 空间之间有界线性算子，则以下条件等价：

(1) $A$ 有闭值域（此时称 $A$ 是正规能解算子）。

(2) $A$ 满足 Fredholm 二择性：$$ (\ker A)^\perp=\operatorname{ran}A^*,\qquad {}^\perp(\ker A^*)=\operatorname{ran}A. $$

(3) $A$ 满足先验估计：存在 $b>0$，对所有 $x\in X$ 有$$ \|Ax\|\ge b\,d(x,\ker A). $$

**习题 21** @255

设 $A_i:X_i\to X_{i+1}$ 是线性空间之间的线性算子恒使 $\operatorname{ran}A_{i-1}=\ker A_i$，则称$$ \cdots X_{i-1}\xrightarrow{A_{i-1}}X_i\xrightarrow{A_i}X_{i+1}\cdots $$为正合序列。试证明任何线性算子 $A:X\to Y$ 都诱导了正合序列$$ 0\xrightarrow{0}\ker A\xrightarrow{\eta}X\xrightarrow{A}Y\xrightarrow{\pi}\operatorname{cok}A\xrightarrow{0}0, $$其中 $\eta$ 是包含映射，$\pi$ 是自然射影。

**习题 22** @255

设 $L,X,Y$ 是 Banach 空间。设 $A:L\to X$ 及 $B:X\to Y$ 是有界线性算子。证明以下条件等价：

(1) 序列$$ 0\xrightarrow{0}L\xrightarrow{A}X\xrightarrow{B}Y\xrightarrow{0}0 $$是正合序列。

(2) 序列$$ 0\to Y^*\xrightarrow{B^*}X^*\xrightarrow{A^*}L^*\xrightarrow{0}0 $$是正合序列。

**习题 23** @255

证明算子 $A:X\to Y$ 使 $\operatorname{cok}A$ 是有限维的当且仅当 $\ker A^*$ 是有限维的且 $A$ 有闭值域。此时 $\ker A^*\cong\operatorname{cok}A$ 且 $\operatorname{ran}A$ 拓扑可补。

**习题 24** @255

设 $L$ 是 Banach 空间 $X$ 的闭线性子空间，证明 $(X/L)^{**}$ 与 $X^{**}/L^{\perp\perp}$ 等距同构。

**习题 25** @255

设 $X$ 是 Banach 空间，证明线性算子 $B:X\to c_0$ 有界当且仅当 $X$ 上有弱*-收敛于 $0$ 的连续线性泛函序列 $(f_n)$ 使$$ Bx=(f_n(x))_{n=1}^{\infty}. $$此时$$ \|B\|=\sup_{n\ge1}\|f_n\|. $$

**习题 26** @255

命 $B$ 与 $(f_n)$ 同练习 25，证明 $B$ 是紧算子当且仅当 $(f_n)$ 强收敛于 $0$。

**习题 27** @255

设 $X$ 和 $Y$ 是 Banach 空间，证明有界线性算子 $A:X\to Y$ 是紧算子当且仅当有紧算子 $B:X\to c_0$ 使 $x\in X$ 时，$$ \|Ax\|\le\|Bx\|. $$

**习题 28* (推广的 Dini 定理)** @256

设 $H$ 是 Hilbert 空间而自伴紧算子 $A_i:H\to H$ 递增至自伴紧算子 $A:H\to H$，证明 $A_i$ 按算子范数逼近 $A$。

**习题 29** @256

设 $A,B:X\to Y$ 是 Banach 空间之间有界线性算子。

(1) 如果 $A$ 有闭值域且是单射，证明有 $r>0$ 使 $\|B-A\|<r$ 时，$B$ 也有闭值域且是单射。举例说明这个结论在 $A$ 无闭值域时不成立。

(2) 如果 $X$ 和 $Y$ 是自反空间且 $A$ 是满射，证明有 $r>0$ 使 $\|B-A\|<r$ 时，$B$ 也是满射。

**习题 30** @256

设 $A:X\to Y$ 是 Banach 空间之间的有界线性算子。如果 $Z$ 是 Banach 空间使有单的紧算子 $B:X\to Z$，证明以下条件等价：

(1) 先验估计：有常数 $c>0$ 使$$ \|Ax\|+\|Bx\|\ge c\|x\|. $$

(2) $A$ 有闭值域且 $\ker A$ 是有限维的。

### 8.3 函数演算与谱（p256–261）

#### §8.3 函数演算与谱

计算谱的一个有效方法是函数演算，包括多项式函数、全纯函数和连续函数的函数演算。

**定义 (多项式函数演算)** @256

设 $A$ 是数域 $\mathbb K$ 上有单位元的代数，而 $f(z)=\sum_{k=0}^n a_kz^k$ 是系数在 $\mathbb K$ 中的多项式。对 $x\in A$，定义$$f(x)=\sum_{k=0}^na_kx^k.$$称为 $x$ 相对于 $f$ 的函数演算。它保持代数运算：若 $a,b\in\mathbb K$ 而 $f,g$ 是多项式，则$$(af+bg+fg)(x)=af(x)+bg(x)+f(x)g(x).$$

**定理 1 (谱映射定理)** @256

设 $f(z)$ 是复系数多项式，$x$ 是有单位元复代数 $A$ 中的元素。若 $\lambda$ 取遍 $x$ 的谱点，则 $f(\lambda)$ 取遍 $f(x)$ 的谱点，即$$\sigma(f(x))=f(\sigma(x)).$$

**例 1 ($L^2$ Fourier 变换的谱与特征值)** @256

设 $F:L^2(\mathbb R^n)\to L^2(\mathbb R^n)$ 是 Fourier 变换。若 $\lambda$ 是 $F$ 的谱点，由 $F^4=I$ 与谱映射定理有 $\lambda^4=1$；§5.5 例 3 给出 $1$ 的四个四次方根都是 $F$ 的特征值。因此 $F$ 的谱点都是特征值，且为 $\pm1$ 与 $\pm\sqrt{-1}$。

**定义 (绕数)** @256

设 $\gamma:[a,b]\to\mathbb C$ 是复平面中可求长闭路，即 $\gamma(a)=\gamma(b)$ 的连续有界变差函数。对 $z\in\mathbb C\setminus\{\gamma\}$，定义绕数$$n(\gamma;z)=\int_\gamma\frac{d\lambda}{2\pi\sqrt{-1}(\lambda-z)}.$$作为 $z$ 的函数，$n(\gamma;z)$ 在 $\mathbb C\setminus\{\gamma\}$ 的每个连通分支上是常数（零或整数）。有限条两两不交的可求长闭路 $\gamma_i$ 与整数 $c_i$ 给出链 $\gamma=\sum_{i=1}^kc_i\gamma_i$，其支持集 $\{\gamma\}=\bigcup_i\{\gamma_i\}$，绕数满足 $n(\gamma;z)=\sum_i c_i n(\gamma_i;z)$。定义内部与外部$$\operatorname{ins}\gamma=\{z:n(\gamma;z)=1\},\qquad \operatorname{out}\gamma=\{z:n(\gamma;z)=0\}.$$若 $n(\gamma;z)$ 只取 $0$ 或 $1$，则称 $\gamma$ 为正定向闭链。

**定义 (Riesz 函数演算)** @256

设 $A$ 是有单位元复 Banach 代数，$x\in A$，$\sigma(x)\subseteq\Omega$ 且 $\Omega$ 开。对全纯 $f:\Omega\to\mathbb C$，取 $\operatorname{dom}f$ 中正定向闭链 $\gamma$ 使 $\sigma(x)\subseteq\operatorname{ins}\gamma$、$\mathbb C\setminus\Omega\subseteq\operatorname{out}\gamma$，令$$f(x)=\frac{1}{2\pi\sqrt{-1}}\int_\gamma f(z)(z-x)^{-1}\,dz.$$该值与 $\gamma$ 无关，称为 Riesz 函数演算。它满足：

(1) $(fg)(x)=f(x)g(x)$。

(2) $(af+bg)(x)=af(x)+bg(x)$（$a,b\in\mathbb C$）。

(3) 若 $f(z)=\sum_{n\geq0}a_nz^n$ 的收敛半径 $r>r(x)$，则 $f(x)=\sum_{n\geq0}a_nx^n$。

(4) $1(x)=1$ 且 $\zeta(x)=x$（$\zeta(z)=z$）。

(5) 若全纯函数列 $f_n$ 紧一致收敛于 $f$，则 $f_n(x)\to f(x)$。

**定理 2 (谱映射定理)** @257

设 $A$ 是有单位元的复 Banach 代数，$x\in A$。若全纯函数 $f$ 定义在谱 $\sigma(x)$ 的一个开邻域内，则$$\sigma(f(x))=f(\sigma(x)).$$也就是说，$\lambda$ 取遍 $x$ 的谱点时，$f(\lambda)$ 取遍 $f(x)$ 的谱点。

**例 2 (交换元素的函数演算)** @257

设 Banach 代数 $A$ 中两个元素 $x,y$ 交换，即 $xy=yx$。则对自然数 $n$：

(1) $(x+y)^n=\displaystyle\sum_{i=0}^n\frac{n!}{i!(n-i)!}x^iy^{n-i}$。

(2) $\exp(x+y)=\exp x\,\exp y$。

(3) $\exp(\sqrt{-1}x)=\cos x+\sqrt{-1}\sin x$（Euler 公式）。

(4) $\sin(x+y)=\sin x\cos y+\cos x\sin y$。

(5) $\cos(x+y)=\cos x\cos y-\sin x\sin y$。

(6) $(\exp x)^{-1}=\exp(-x)$。

**定理 3 ($C^*$ 代数中的谱)** @258

设 $A$ 是有单位元的 $C^*$ 代数，则：

(1) 若 $u\in A$ 是酉元，即 $u^*u=uu^*=1$，则 $\|u\|=1$ 且 $\sigma(u)\subseteq\mathbb T$。

(2) 若 $x\in A$ 是自伴元，即 $x=x^*$，则 $x$ 的谱点都是实数。

(3) 若 $\varphi$ 是 $A$ 上的特征，则 $\varphi(x^*)=\overline{\varphi(x)}$ 恒成立。

**定理 4 ($C^*$ 子代数中的谱不变性)** @258

设 $A$ 是 $C^*$ 代数 $B$ 的 $C^*$ 子代数，且二者有相同的单位元。对任意 $x\in A$，$x$ 相对于 $A$ 与 $B$ 的谱一致：$$\sigma_A(x)=\sigma_B(x).$$

**定义 (正规算子的连续函数演算)** @258

$A:H\to H$ 唯一诱导同态 $\Phi:C(\sigma(A))\to B(H)$，使 $\Phi(\zeta)=A$（$\zeta(z)=z$）；记 $\Phi(f)=f(A)$，则：

(1) 若 $f(z)=\sum a_{ij}z^i\overline z^{\,j}$，则 $f(A)=\sum a_{ij}A^iA^{*j}$。

(2) $f(A)$ 正规且 $\|f(A)\|=\|f\|$。

(3) $f(A)$ 自伴 $\iff f|_{\sigma(A)}$ 实值。

(4) $f(A)$ 正 $\iff f|_{\sigma(A)}\geq0$。

(5) $f(A)$ 酉 $\iff |f|=1$ 于 $\sigma(A)$。

(6) $f(A)$ 是投影 $\iff f=\chi_E$，其中 $E$ 是 $\sigma(A)$ 的既开又闭子集（在 $\mathbb C$ 中闭但非开）。

(7) 若全纯 $f,g:\Omega\to\mathbb C$ 在 $\sigma(A)$ 上相等，则 $f(A)=g(A)$。

(8) 若 $A$ 正规紧，则 $f(A)=\sum_\lambda f(\lambda)P_\lambda$（符号见 §4.2 定理 5）。

(9) 在 (8) 中，$f(0)=0\Rightarrow f(A)$ 紧。

**定理 5 (谱映射定理)** @258

设 $A$ 是正规算子而 $f:\sigma(A)\to\mathbb C$ 是连续函数，则 $\lambda$ 取遍 $A$ 的谱点时，$f(\lambda)$ 取遍 $f(A)$ 的谱点，即$$\sigma(f(A))=f(\sigma(A)).$$

若 $A$ 是正算子，则 $\sigma(A)\subseteq[0,+\infty)$。对 $t\geq0$，将 $A$ 关于非负连续函数 $z\mapsto z^t$ 的函数演算记为 $A^t$，它也是正算子。对自然数 $n$，称 $A^{1/n}$ 为 $A$ 的 $n$ 次方根。它们满足：

(1) 若 $0<t<+\infty$，则 $\ker A=\ker A^t$ 且 $\overline{\operatorname{ran}A}=\overline{\operatorname{ran}A^t}$。

(2) 若 $s,t\geq0$，则 $A^sA^t=A^{s+t}$ 且 $(A^s)^t=A^{st}$。

**定理 6 (极分解)** @259

设 $T:X\to Y$ 是复 Hilbert 空间之间的有界线性算子。令 $|T|=\sqrt{T^*T}$，则存在唯一部分等距算子 $U:X\to Y$，使 $U^*U$ 与 $UU^*$ 分别为 $\overline{\operatorname{ran}T^*}$ 与 $\overline{\operatorname{ran}T}$ 上的投影算子，并且$$T=U|T|,\qquad |T|=U^*T.$$

**定义 (算子的膨胀)** @260

设 $H,X$ 是 Hilbert 空间，$J:H\to X$ 是等距算子。若 $A:H\to H$ 与 $B:X\to X$ 是有界线性算子且 $A=J^*BJ$，称 $B$ 为 $A$ 的一个膨胀。将 $H$ 视为 $X$ 的子空间而 $J$ 视为包含映射时，$B$ 是 $A$ 的膨胀，当且仅当在正交分解 $X=H\oplus H^\perp$ 下，$B$ 的分块矩阵 $[B_{ij}]_{2\times2}$ 满足 $B_{11}=A$。

**例 3 (矩阵膨胀)** @260

矩阵 $\left[\frac1{i+j}\right]_{4\times4}$ 是矩阵 $\left[\frac1{i+j}\right]_{2\times2}$ 的一个膨胀。

有时需要考虑一簇算子 $(A_i:H\to H)_{i\in J}$ 的膨胀 $(B_i:X\to X)_{i\in J}$，通常选取性质较好的膨胀来获得原算子的性质。

#### 习题（p259–261）

**习题 1** @259

(1) 设 $x$ 是代数 $A$ 中幂等元（即 $x^2=x$），证明 $\sigma(x)\subseteq\{0,1\}$。何时 $\sigma(x)=\{0\}$？何时 $\sigma(x)=\{1\}$？何时 $\sigma(x)=\{0,1\}$？

(2) 设 $p$ 和 $q$ 是代数 $A$ 中两个幂等元，证明 $p+q$ 是幂等元当且仅当 $p$ 与 $q$ 直交（即 $pq=qp=0$）。

(3) 设 $p_1,\ldots,p_n$ 是相互直交的非零幂等元。证明数组 $a_1,\ldots,a_n$ 使线性组合 $a_1p_1+\cdots+a_np_n$ 可逆当且仅当 $p_1+\cdots+p_n=1$ 并且 $a_i$ 都非零。

**习题 2** @259

设 $A$ 是有单位的 Banach 代数。如果 $A$ 中有两个元 $x$ 和 $y$ 对任何实数 $t$ 满足$$ \exp(tx)y=y\exp(tx), $$证明 $x$ 和 $y$ 交换：$xy=yx$。

**习题 3** @259

证明有单位的复 Banach 代数 $A$ 在以下条件之一是交换的：

(1) 有正实数 $c$ 使 $\|xy\|\le c\|yx\|$ 恒成立（Le Page，1967）。

(2) 有正实数 $c$ 使 $\|x\|\le cr(x)$ 恒成立（Le Page，1967）。

(3) 有常数 $c$ 使 $\|x\|^2\le c^2\|x^2\|$ 恒成立（Le Page，Hirschfeld-Zelazko）。

(4) $A$ 是有限维的且 $A$ 中只有零元是幂零元。

**习题 4** @259

设 $A:H\to H$ 是正规算子。设 $1<p<+\infty$ 而 $q$ 是 $p$ 的共轭数。设 $f$ 与 $g$ 是 $\sigma(A)$ 上非负连续（可测）函数。对于 $x\in H$，证明

(1)$$ \langle f(A)g(A)x,x\rangle\le\langle f(A)^p x,x\rangle^{1/p}\langle g(A)^q x,x\rangle^{1/q}. $$

(2)$$ \langle(f(A)+g(A))^p x,x\rangle^{1/p}\le\langle f(A)^p x,x\rangle^{1/p}+\langle g(A)^p x,x\rangle^{1/p}. $$

**习题 5** @259

设 $x$ 是复代数 $A$ 中元且 $f$ 是复系数多项式使 $f(x)=0$，试证明 $x$ 的谱点 $\lambda$ 都是 $f$ 的根。

**习题 6** @260

设 $A$ 与 $B$ 是复 Hilbert 空间 $H$ 上正算子，则 $AB$ 是正算子当且仅当 $AB=BA$。

**习题 7 (函数演算的连续性)** @260

设 $M$ 是复平面的紧集而 $f:M\to\mathbb C$ 是连续函数。当复 Hilbert 空间 $H$ 上正规算子 $A$ 和 $A_0$ 的谱都在 $M$ 上时，证明$$ \lim_{A\to A_0}\|f(A)-f(A_0)\|=0. $$

**习题 8** @260

设复 Banach 空间 $X$ 上有界线性算子 $A$ 关于某个全纯函数 $f$ 的函数演算 $f(A)$ 是紧算子。如果 $\sigma(A)$ 是不可数集，证明 $f$ 限制在某点的一个邻域内是常数函数。

**习题 9** @260

设 $H$ 是 Hilbert 空间而 $T:H\to H$ 是压缩算子（即 $\|T\|\le1$，每个向量 $x$ 的像 $Tx$ 长度不增长），证明 $T$ 的不动点也是 $T^*$ 的不动点。

**习题 10** @260

设 $T$ 是 Hilbert 空间 $H$ 上压缩算子，$\ker(I-T)$ 对应投影算子 $P$。设 $a_{nk}:n,k\in\mathbb N$ 是非负实数簇使 $n\ge0$ 时$$ \sum_{k=0}^{\infty}a_{nk}=1, $$且$$ \lim_{n\to\infty}\left(a_{n0}+\sum_{k=1}^{\infty}|a_{nk}-a_{n,k-1}|\right)=0. $$证明：

(1) $k\in\mathbb N$ 时，$T^kP=PT^k=P$。

(2) $x\in H$ 时，$$ \lim_{n\to\infty}\sum_{k=0}^{\infty}a_{nk}T^kx=Px. $$

(3) $x\in H$ 时，$$ \lim_{n\to\infty}\sum_{k=0}^{n-1}\frac{T^kx}{n}=Px $$（平均遍历定理）。

(4) $0<b_n<1$ 且 $\lim_{n\to\infty}nb_n(1-b_n)=0$ 时，$$ \lim_{n\to\infty}(b_nI+(1-b_n)T)^nx=Px. $$

**习题 11** @260

设 $H$ 是 Hilbert 空间而 $T:H\to H$ 是有界线性算子。设数 $\lambda$ 使 $|\lambda|=\|T\|$。如果 $L$ 是 $\ker(\lambda I-T)$ 的闭线性子空间而 $P$ 是 $L$ 对应的投影算子，证明$$ TP=PT=\lambda P. $$特别地，$L$ 约化 $T$。

**习题 12** @260

设线性算子 $T:\mathbb C^2\to\mathbb C^2$ 有矩阵表示$$ T=\begin{pmatrix}1&1\\0&2\end{pmatrix}. $$说明 $\|T\|\ne1$。令 $L=\ker(I-T)$，求 $P$ 对应的矩阵。说明 $PT\ne T$。

**习题 13** @261

Hilbert 空间 $X$ 和 $Y$ 酉同构当且仅当有个具有稠密值域的单的有界线性算子 $A:X\to Y$。

**习题 14** @261

设 $L$ 和 $M$ 是 Hilbert 空间 $H$ 的闭线性子空间使 $L\cap M^\perp=0$，证明$$ \dim L\le\dim M. $$

**习题 15* (Fuglede-Putnam 定理)** @261

设 $M:X\to X$ 和 $N:Y\to Y$ 是 Hilbert 空间上的正规算子而 $B:X\to Y$ 是有界线性算子使 $BM=NB$，则$$ BM^*=N^*B. $$

**习题 16* (Douglas)** @261

条件同习题 15，则 $\ker B$ 和 $\overline{\operatorname{ran}B^*}$ 都约化 $M$ 而 $\ker B^*$ 和 $\overline{\operatorname{ran}B}$ 都约化 $N$。进而限制$$ M_1=(M:\overline{\operatorname{ran}B^*}\to\overline{\operatorname{ran}B^*}) $$和限制$$ N_1=(N:\overline{\operatorname{ran}B}\to\overline{\operatorname{ran}B}) $$酉等价。

**习题 17* (Putnam)** @261

两个相似的正规算子 $M:X\to X$ 和 $N:Y\to Y$ 是酉等价的。

**习题 18* (Halmos)** @261

复 Hilbert 空间上压缩算子 $T:H\to H$ 有个膨胀 $U$ 是酉算子。此时称 $U$ 为 $T$ 的酉膨胀。

**习题 19* (Nagy)** @261

复 Hilbert 空间上压缩算子 $T:H\to H$ 有个酉膨胀 $U$ 使非负整数 $n$ 对应的 $U^n$ 是 $T^n$ 的酉膨胀而 $U^{*n}$ 是 $T^{*n}$ 的酉膨胀。

**习题 20* (von Neumann–Heinz 不等式)** @261

绝对收敛的复值级数 $\sum_{n=0}^{\infty}c_n$ 确定的幂级数 $\sum_{n=0}^{\infty}c_nz^n$ 记为 $f(z)$。设 $|z|\le1$ 时 $|f(z)|\le1$（或 $\operatorname{Re}f(z)\ge0$）。如果 $T$ 是复 Hilbert 空间上压缩算子，则$$ \|f(T)\|\le1\quad（或\quad \operatorname{Re}f(T)\ge0）。 $$

**习题 21** @261

证明复 Hilbert 空间 $H$ 上压缩正算子 $A$ 有个膨胀 $P$ 为投影算子。

**习题 22** @261

设 $A$ 和 $B$ 分别是 Hilbert 空间 $H$ 和 $X$ 上的有界线性算子且 $H\subseteq X$，证明以下条件等价：

(1) $B$ 是 $A$ 的延拓——当 $x\in H$ 时，$Bx=Ax$。

(2) $B$ 是 $A$ 的膨胀且 $B^*B$ 是 $A^*A$ 的膨胀。

(3) $B^{*i}B^j$ 是 $A^{*i}A^j$ 的膨胀，其中 $i,j$ 是非负整数。

**习题 23* (Frobenius)** @261

有限维实可除代数 $A$ 与 $\mathbb R$、$\mathbb C$ 和 $\mathbb H$ 之一同构。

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

令 $D:L^2(\mathbb R^n)\rightharpoonup L^2(\mathbb R^n)$ 在 $C_c^\infty(\mathbb R^n)$ 上由$$ D f=\frac{\partial^\alpha f}{(2\pi i)^{|\alpha|}} $$定义。令 $A$ 为在相应乘积 Hilbert 空间上的乘法算子 $(Af)(x)=x^\alpha f(x)$。则 $D\subseteq D^*$，$D^*$ 是自伴算子，故 $D$ 本质自伴。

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

**定理 1 (谱测度的构造)** @272

设 $(e_t)_{t\in\mathbb R}$ 是 Hilbert 空间 $H$ 上的投影值函数，满足 $e_s\le e_t$（$s<t$）、$e_t\to0$（$t\to-\infty$）、$e_t\to I$（$t\to+\infty$），且右连续。则存在唯一谱测度 $p$ 使$$ p((a,b])=e_b-e_a. $$反之，每个定义在 $\mathbb R$ 的 Borel 集上的谱测度均由这样的投影值函数唯一确定；相应的谱积分是关于该投影值函数的 Stieltjes 积分。

**定理 2 (交换谱测度的乘积)** @272

设 $p,q$ 是定义在 $M$ 上且彼此交换的谱测度，则在 $M\times M$ 上存在唯一谱测度 $p\times q$，满足$$ (p\times q)(E\times F)=p(E)q(F). $$特别地，对有界可测函数 $h$，$$ \int_{M\times M}h(s,t)\,(p\times p)(ds,dt) =\int_M h(t,t)\,p(dt). $$

**定理 3 (谱测度的推前)** @272

设 $\varphi:M\to N$ 可测，$(M,p)$ 是谱测度空间。则$$ q(F)=p(\varphi^{-1}(F)) $$定义 $N$ 上的谱测度，并且对可测函数 $g$，$$ \int_N g(s)\,q(ds)=\int_M g(\varphi(t))\,p(dt). $$

**定义 (可测函数的谱积分)** @272

设 $(M,p)$ 是谱测度空间，$f:M\to\mathbb C$ 是可测函数。存在唯一正规算子 $\int_M f(t)\,p(dt):H\rightharpoonup H$，其定义域为$$ \operatorname{dom}\int_M f(t)\,p(dt) =\left\{x\in H:\int_M|f(t)|^2\,\langle p(dt)x,x\rangle<+\infty\right\}, $$且对 $x,y$ 属于该定义域，$$ \left\langle\left(\int_M f(t)\,p(dt)\right)x,y\right\rangle =\int_M f(t)\,\langle p(dt)x,y\rangle. $$称该算子为 $f$ 的谱积分，记作 $\int_M f\,dp$。当 $g$ 本性有界时，它满足：

(1) $\int_M(af+bg)\,dp=a\int_Mf\,dp+b\int_Mg\,dp$。

(2) $\int_Mgf\,dp=(\int_Mg\,dp)(\int_Mf\,dp)$。

(3) $(\int_Mf\,dp)^*=\int_M\overline f\,dp$。

若 $f$ 是非负实值函数，则 $\int_Mf\,dp$ 是正自伴算子；在例2中，若 $f=\sum_n\lambda_n\chi_{E_n}$，则 $\int_Mf\,dp=\sum_n\lambda_np(E_n)$。

**定理 4 (正规算子的谱分解)** @273

正规算子 $A:H\rightharpoonup H$ 的谱上存在唯一谱测度 $p$ 使$$ A=\int_{\sigma(A)}\lambda\,p(d\lambda). $$此时 $\operatorname{supp}p=\sigma(A)$。酉算子的谱测度支集包含在单位圆周 $\mathbb T$ 上。

**例 4 (Fourier 变换的谱分解)** @273

Fourier 变换 $F:L^2(\mathbb R^n)\to L^2(\mathbb R^n)$ 的谱点只有 $1,-1,i,-i$。令 $P_k$ 为特征值 $i^k$ 对应特征子空间的投影算子，则$$ F=\sum_{k=0}^{3}i^kP_k. $$

**定理 5 (谱映射定理)** @273

设 $A:H\rightharpoonup H$ 是正规算子，$f:\sigma(A)\to\mathbb C$ 是可测函数。则 $f(A)=\int_{\sigma(A)}f(\lambda)\,p(d\lambda)$ 是正规算子，其谱是 $f$ 相对于 $p$ 的本性值域。复数 $\lambda$ 是 $f(A)$ 的特征值，当且仅当 $p(f^{-1}(\lambda))$ 是非零投影；该投影的值域是对应的特征子空间。

**例 5 (乘法算子的谱测度)** @273

在 $L^2(\mathbb T)$ 上令 $(Af)(z)=zf(z)$。每个 $\lambda\in\mathbb T$ 都是 $A$ 的谱点，但不是特征值，其对应投影为零。因此 $A$ 不能写成离散谱分解 $\sum_{\lambda\in\mathbb T}\lambda P_\lambda$。对可测函数 $\varphi$，$\varphi(A)$ 是乘法算子 $f(z)\mapsto\varphi(z)f(z)$；特别地，$p(E)$ 是乘法算子 $f\mapsto\chi_Ef$，且 $p(\lambda E)=p(E)$。

**定理 6 (谱测度的推前)** @274

设$$ A=\int_M f(\lambda)\,p(d\lambda). $$则 $A$ 的谱测度为$$ q(E)=p(f^{-1}(E)). $$

**例 5 (续）（平方算子的谱测度)** @274

若 $A=\int_M\lambda\,p(d\lambda)$，则 $A^2$ 的谱测度满足：对 $[0,+\infty)$ 中的 Borel 集 $E$，$$ q(E)=p(\sqrt E\cup(-\sqrt E)). $$

**例 6 (Fourier 共轭的微分算子)** @274

例2中乘法算子 $A$ 的谱测度为 $p(E)=\chi_E f$，即由 $\chi_E$ 诱导的乘法投影。若 $D=FAF^*$，其中 $F$ 是 Fourier 变换，则 $D$ 的谱测度为$$ q(E)=U_+p(E)U_-, $$其中 $U_+$、$U_-$ 是相应的平移乘法算子。

**例 7 (圆周上的微分算子)** @274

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
