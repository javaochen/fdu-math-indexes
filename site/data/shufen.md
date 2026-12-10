# 数学分析

作者：陈纪修

源文件：陈纪修整合版_cropped.pdf

> 原书分上下两册：上册第 1–8 章（印刷 1–314，PDF p20–333）；下册第 9–16 章（下册页码从 1 起，PDF p402–781）。PDF 页 = 上册印刷页 + 19 = 下册印刷页 + 401。

> 本文件由数学命题索引自动生成，包含正文陈述与已录入习题；习题可能尚未完全录入。

## 第1章 集合与映射

### 1.1 集合（p1–8）

**定义 (集合与元素)** @1

集合又称集，是指具有某种特定性质的具体或抽象的对象汇集成总体，这些对象称为该集合的**元素**。通常用大写字母 $A,B,S,T,\cdots$ 表示集合，而用小写字母如 $a,b,x,y,\cdots$ 表示集合的元素。

若 $x$ 是集合 $S$ 的元素，则称 $x$ **属于** $S$，记为 $x\in S$。若 $y$ 不是集合 $S$ 的元素，则称 $y$ **不属于** $S$，记为 $y\notin S$。

全体正整数的集合、全体整数的集合、全体有理数的集合、全体实数的集合是常用的集合，习惯上分别用字母 $\mathbf{N}^{+},\mathbf{Z},\mathbf{Q}$ 和 $\mathbf{R}$ 来表示。

> 在国家标准化中规定，自然数的集合 $\{0,1,2,\cdots\}$ 用 $\mathbf{N}$ 表示，这里 $\mathbf{N}^{+}$ 表示正整数的集合。

**定义 (集合的表示：枚举法与描述法)** @2

表示集合的方式通常有两种。

一种是**枚举法**，就是将集合的元素逐一列举出来的方式。例如，由 $a,b,c,d$ 四个字母组成的集合 $A$ 可用$$A=\{a,b,c,d\}$$表示。枚举法还包括尽管集合的元素无法一一列举，但可以将它们的变化规律表示出来的情况，如$$\mathbf{N}^{+}=\{1,2,3,\cdots,n,\cdots\}$$和$$\mathbf{Z}=\{0,\pm 1,\pm 2,\pm 3,\cdots,\pm n,\cdots\}.$$

另一种表示集合的方式是**描述法**。设集合 $S$ 是由具有某种性质 $P$ 的元素全体所构成的，则可以采用描述集合中元素公共属性的方法来表示集合：$$S=\{x\mid x\ \text{具有性质}\ P\}.$$例如，由 $2$ 的平方根组成的集合 $B$ 可表示为$$B=\{x\mid x^2=2\},$$而有理数集 $\mathbf{Q}$ 和正实数集 $\mathbf{R}^{+}$ 则可以分别表示为$$\mathbf{Q}=\left\{x\ \middle|\ x=\frac{q}{p},\ \text{其中}\ p\in\mathbf{N}^{+}\ \text{并且}\ q\in\mathbf{Z}\right\}$$和$$\mathbf{R}^{+}=\{x\mid x\in\mathbf{R}\ \text{并且}\ x>0\}.$$

要注意的是，集合中的元素之间并没有次序关系，也就是说，在集合的表示中，同一元素的重复出现或在不同位置上出现不具有任何特殊意义。例如，$\{a,b\}$、$\{b,a\}$ 和 $\{a,b,a\}$ 表示的是同一个集合。

**定义 (空集)** @3

有一类特殊的集合，它不包含任何元素，如 $\{x\mid x\in\mathbf{R}\ \text{并且}\ x^2+1=0\}$，我们称之为**空集**，记为 $\varnothing$。空集并不由于其内部空空如也而失去存在价值，如从 $\{$红，绿，蓝$\}$ 中选取某些基色进行配色，三种基色都不选显然也同样是一种重要的配色方案。

**定义 (子集与真子集)** @3

设 $S,T$ 是两个集合，如果 $S$ 的所有元素都属于 $T$，即$$x\in S\ \Rightarrow\ x\in T,$$其中符号 "$\Rightarrow$" 称为"蕴含"，即表示由左边的命题可以推出右边的命题，则称 $S$ 是 $T$ 的**子集**，记为 $S\subset T$。例如，对于正整数集 $\mathbf{N}^{+}$，整数集 $\mathbf{Z}$，有理数集 $\mathbf{Q}$ 与实数集 $\mathbf{R}$，成立$$\mathbf{N}^{+}\subset\mathbf{Z}\subset\mathbf{Q}\subset\mathbf{R}.$$显然，对任何集合 $S$，都有 $S\subset S$ 与 $\varnothing\subset S$。

如果 $S$ 中至少存在一个元素 $x$ 不属于 $T$，即 $x\in S$ 但 $x\notin T$，那么 $S$ 不是 $T$ 的子集，记为 $S\not\subset T$。如$$\{x\mid x^2-1=0\}\not\subset\mathbf{N}^{+}.$$

如果 $S$ 是 $T$ 的一个子集，即 $S\subset T$，但在 $T$ 中存在一个元素 $x$ 不属于 $S$，即 $T\not\subset S$，则称 $S$ 是 $T$ 的一个**真子集**。

**例 1.1.1 (有限集的子集个数)** @3

设 $T=\{a,b,c\}$，则 $T$ 有如下 $2^3$ 个子集：$$\varnothing;\quad \{a\},\ \{b\},\ \{c\};\quad \{a,b\},\ \{b,c\},\ \{c,a\};\quad \{a,b,c\}.$$

容易证明，由 $n$ 个元素组成的集合 $T=\{a_1,a_2,\cdots,a_n\}$ 共有 $2^n$ 个子集；在其 $2^n$ 个子集中，有 $2^n-1$ 个是真子集。

**定义 (集合相等)** @3

如果两个集合 $S$ 与 $T$ 的元素完全相同，则称 $S$ 与 $T$ 两集合**相等**，记为 $S=T$。显然我们有$$S=T\ \Leftrightarrow\ S\subset T\ \text{并且}\ T\subset S,$$其中符号 "$\Leftrightarrow$" 称为"当且仅当"，表示左边的命题与右边的命题相互"蕴含"，即两个命题"等价"。

**定义 (有限区间)** @3

在数学分析课程中，最常遇到的实数集的子集是**区间**：

设 $a,b\ (a<b)$ 是两个实数，则满足不等式 $a<x<b$ 的所有实数 $x$ 的集合称为以 $a,b$ 为端点的**开区间**，记为$$(a,b)=\{x\mid a<x<b\}.$$

满足不等式 $a\leqslant x\leqslant b$ 的所有实数 $x$ 的集合称为以 $a,b$ 为端点的**闭区间**，记为$$[a,b]=\{x\mid a\leqslant x\leqslant b\}.$$

满足不等式 $a<x\leqslant b$ 或 $a\leqslant x<b$ 的所有实数 $x$ 的集合称为以 $a,b$ 为端点的**半开半闭区间**，分别记为$$(a,b]=\{x\mid a<x\leqslant b\}\qquad\text{或}\qquad [a,b)=\{x\mid a\leqslant x<b\}.$$

上述几类区间的长度是有限的，称为**有限区间**。

**定义 (无限区间)** @4

除有限区间以外，还有下列几类**无限区间**：$$(a,+\infty)=\{x\mid x>a\};\qquad [a,+\infty)=\{x\mid x\geqslant a\};$$$$(-\infty,b)=\{x\mid x<b\};\qquad (-\infty,b]=\{x\mid x\leqslant b\};$$和$$(-\infty,+\infty)=\{x\mid x\ \text{为任意实数}\}\quad(\text{即实数集}\ \mathbf{R}).$$

**定义 (并集与交集)** @4

集合的基本运算有并、交、差、补四种（如图 1.1.1）。

两个集合 $S$ 和 $T$ 的**并**是由 $S$ 和 $T$ 的元素汇集成组合的集合，记为 $S\cup T$，即：$$S\cup T=\{x\mid x\in S\ \text{或者}\ x\in T\}.$$

两个集合 $S$ 和 $T$ 的**交**是由 $S$ 和 $T$ 的公共元素组成的集合，记为 $S\cap T$，即：$$S\cap T=\{x\mid x\in S\ \text{并且}\ x\in T\}.$$

例如，设 $S=\{a,b,c\}$，$T=\{b,c,d,e\}$，则$$S\cup T=\{a,b,c,d,e\},\qquad S\cap T=\{b,c\}.$$

**定理 (并与交的运算性质)** @4

集合的并与交运算具有下列一些性质：

1. 交换律　$A\cup B=B\cup A$，$A\cap B=B\cap A$。

2. 结合律　$A\cup(B\cup D)=(A\cup B)\cup D$，$A\cap(B\cap D)=(A\cap B)\cap D$。

3. 分配律　$A\cap(B\cup D)=(A\cap B)\cup(A\cap D)$，$A\cup(B\cap D)=(A\cup B)\cap(A\cup D)$。

**定义 (差集)** @5

两个集合 $S$ 和 $T$ 的**差**是由属于 $S$ 但不属于 $T$ 的元素组成的集合，记为 $S\setminus T$（注意这里并不要求 $T\subset S$），即$$S\setminus T=\{x\mid x\in S\ \text{并且}\ x\notin T\}.$$例如$$\{a,b,c\}\setminus\{b,c,d,e\}=\{a\},\qquad \{x\mid x<1\}\setminus\{x\mid x>0\}=\{x\mid x\leqslant 0\}.$$

**定义 (补集)** @5

假设我们在集合 $X$ 中讨论某一问题，$S$ 是 $X$ 的一个子集，则集合 $S$ 关于 $X$ 的**补集** $S_{X}^{c}$ 定义为$$S_{X}^{c}=X\setminus S.$$例如偶数集 $E$ 关于整数集 $\mathbf{Z}$ 的补集为奇数集 $F$，有理数集 $\mathbf{Q}$ 关于实数集 $\mathbf{R}$ 的补集为无理数集。

关于补集显然成立$$S\cup S_{X}^{c}=X,\qquad S\cap S_{X}^{c}=\varnothing,$$在不会发生混淆的前提下，通常将 $S_{X}^{c}$ 简记为 $S^{c}$。

容易知道，集合补与差运算满足关系$$S\setminus T=S\cap T^{c}.$$

> 补集记号 $S_{X}^{c}$ 在 GB3102.11—93 中为 $\complement_{X}S$。

**定理 (对偶律，De Morgan 公式)** @5

集合补的运算具有如下性质（对偶律，De Morgan 公式）：$$(A\cup B)^{c}=A^{c}\cap B^{c},\qquad (A\cap B)^{c}=A^{c}\cup B^{c}.$$

**定义 (有限集与无限集)** @5

若集合 $S$ 由 $n$ 个元素组成，这里 $n$ 是确定的非负整数，则称集合 $S$ 为**有限集**，如 $\{$红，绿，蓝$\}$、$\{a,b,c,d\}$ 和 $\{x\mid x^2-3x+2=0\}$ 都是有限集。

不是有限集的集合称为**无限集**，前面说的 $\mathbf{N},\mathbf{Z},\mathbf{Q},\mathbf{R}$ 都是无限集。

**定义 (可列集)** @5

如果一个无限集中的元素可以按某种规律排成一个序列，或者说，这个集合可表示为$$\{a_1,a_2,\cdots,a_n,\cdots\},$$则称其为**可列集**。例如，正整数集 $\mathbf{N}^{+}$、$\{x\mid \sin x=0\}$ 都是可列集。

容易证明，每个无限集必包含可列子集。但是，无限集并非就一定是可列集（在 §2.4 我们将证明实数集 $\mathbf{R}$ 不是可列集）。

要证明一个无限集是可列集，关键在于设计出一种排列的规则，使集合中所有元素可以按此规则，既无重复也无遗漏地排成一列。

**例 1.1.2 (整数集是可列集)** @6

**整数集 $\mathbf{Z}$ 是可列集。**

**解**　因为整数全体可以按规则$$0,1,-1,2,-2,\cdots,n,-n,\cdots$$排成一列，由定义，即知整数集是可列集。将整数全体排成一列的方法是多种多样的，这只是其中的一种。

**定理 1.1.1 (可列个可列集之并)** @6

可列个可列集之并也是可列集。

设 $A_n\ (n=1,2,3,\cdots)$ 是无限可列个集合，其中每个集合 $A_n$ 都是可列集，定义它们的并为$$\bigcup_{n=1}^{\infty}A_n=A_1\cup A_2\cup\cdots\cup A_n\cup\cdots=\{x\mid \text{存在}\ n\in\mathbf{N}^{+},\ \text{使}\ x\in A_n\},$$那么 $\bigcup_{n=1}^{\infty}A_n$ 也是可列集。

**定理 1.1.2 (有理数集是可列集)** @6

有理数集 $\mathbf{Q}$ 是可列集。

**定义 (Descartes 乘积集)** @7

设 $A$ 与 $B$ 是两个集合。在集合 $A$ 中任意取一个元素 $x$，在集合 $B$ 中任意取一个元素 $y$，组成一个有序对 $(x,y)$。把这样的有序对作为新的元素，它们全体组成的集合称为集合 $A$ 与集合 $B$ 的 **Descartes 乘积集**，记为 $A\times B$，即$$A\times B=\{(x,y)\mid x\in A\ \text{并且}\ y\in B\}.$$

集合 $A$ 与集合 $B$ 可以相同也可以不相同，甚至其元素可以是完全不同类型的。例如用$$A=\{\text{红},\text{绿},\text{蓝}\}$$表示面料颜色的集合，$$B=\{\text{抽纱},\text{提花},\text{印染},\text{刺绣}\}$$表示加工工艺的集合，那么它们的 Descartes 乘积集$$A\times B=\{(x,y)\mid x\in A\ \text{并且}\ y\in B\}$$表示的是该厂生产的所有窗帘品种，共有 $12$ 个元素，如 $(\text{红},\text{提花})$、$(\text{蓝},\text{印染})$、$(\text{绿},\text{抽纱})$ 等。

特别地，当 $A$ 与 $B$ 都是实数集 $\mathbf{R}$ 时，$\mathbf{R}\times\mathbf{R}$（记作 $\mathbf{R}^{2}$）表示的是平面 Descartes 直角坐标系下用坐标表示的点的集合。平面上任意一点 $P$ 的坐标可以用有序实数对 $(x,y)$ 表示，其中 $x$ 和 $y$ 分别为 $P$ 点在横轴和纵轴上的投影坐标；反过来，任意一个实数对 $(x,y)$ 也都能通过坐标的方式找到平面上唯一的对应点，这正是我们熟知的平面解析几何的理论基础。

类似地，$\mathbf{R}\times\mathbf{R}\times\mathbf{R}$（记作 $\mathbf{R}^{3}$）表示的是空间 Descartes 直角坐标系下用坐标表示的点的集合。

**例 1.1.3 (笛卡儿积的几何意义)** @8

设$$A=\{x\mid x\in\mathbf{R}\ \text{并且}\ a\leqslant x\leqslant b\},$$$$B=\{y\mid y\in\mathbf{R}\ \text{并且}\ c\leqslant y\leqslant d\},$$$$C=\{z\mid z\in\mathbf{R}\ \text{并且}\ e\leqslant z\leqslant f\},$$则 $A\times B$ 就表示 $Oxy$ 平面上一个闭矩形，而 $A\times B\times C$ 表示 $Oxyz$ 空间中的一个闭长方体（如图 1.1.2）。

#### 习题（p8–9）

**习题 1** @8

证明由 $n$ 个元素组成的集合 $T=\{a_1,a_2,\cdots,a_n\}$ 有 $2^n$ 个子集。

**习题 2** @8

证明：

(1) 任意无限集必包含一个可列子集；

(2) 设 $A$ 与 $B$ 都是可列集，证明 $A\cup B$ 也是可列集。

**习题 3** @8

指出下列表述中的错误：

(1) $\{0\}=\varnothing$；

(2) $a\subset\{a,b,c\}$；

(3) $\{a,b\}\in\{a,b,c\}$；

(4) $\{a,b,\{a,b\}\}=\{a,b\}$。

**习题 4** @8

用集合符号表示下列数集：

(1) 满足 $\dfrac{x-3}{x+2}\leqslant 0$ 的实数全体；

(2) 平面上第一象限的点的全体；

(3) 大于 $0$ 并且小于 $1$ 的有理数全体；

(4) 方程 $\sin x\cot x=0$ 的实数解全体。

**习题 5** @8

证明下列集合等式：

(1) $A\cap(B\cup D)=(A\cap B)\cup(A\cap D)$；

(2) $(A\cup B)^{c}=A^{c}\cap B^{c}$。

**习题 6** @8

举例说明集合运算不满足消去律：

(1) $A\cup B=A\cup C\not\Rightarrow B=C$；

(2) $A\cap B=A\cap C\not\Rightarrow B=C$。

其中符号 "$\not\Rightarrow$" 表示左边的命题不能推出右边的命题。

**习题 7** @9

下述命题是否正确？不正确的话，请改正。

(1) $x\notin A\cap B\ \Leftrightarrow\ x\notin A$ 并且 $x\notin B$；

(2) $x\notin A\cup B\ \Leftrightarrow\ x\notin A$ 或者 $x\notin B$。

### 1.2 映射与函数（p9–20）

#### 映射

映射是指两个集合之间的一种对应关系。

**定义 1.2.1 (映射的定义)** @9

设 $X,Y$ 是两个给定的集合，若按照某种规则 $f$，使得对集合 $X$ 中的每一个元素 $x$，都可以找到集合 $Y$ 中惟一确定的元素 $y$ 与之对应，则称这个对应规则 $f$ 是集合 $X$ 到集合 $Y$ 的一个映射，记为

$$ f:X\to Y,\qquad x\mapsto y=f(x). $$

其中 $y$ 称为在映射 $f$ 之下 $x$ 的像，$x$ 称为在映射 $f$ 之下 $y$ 的一个逆像（也称为原像）。集合 $X$ 称为映射 $f$ 的定义域，记为 $D_f$；而在映射 $f$ 之下，$X$ 中元素 $x$ 的像 $y$ 的全体称为映射 $f$ 的值域，记为 $R_f$，即

$$ R_f=\{y\mid y\in Y \text{ 并且 } y=f(x),\ x\in X\}. $$

**例 1.2.1 (三角形映射到外接圆)** @9

设 $X$ 是平面上所有三角形的全体，$Y$ 是平面上所有圆的全体。因每个三角形都有惟一确定的外接圆，若定义对应规则

$$ f:X\to Y,\qquad x\mapsto y\ (y \text{ 是三角形 } x \text{ 的外接圆}), $$

则 $f$ 显然是一个映射，其定义域与值域分别为 $D_f=X$ 和 $R_f=Y$。

**例 1.2.2 (有限集之间的映射)** @9

记 $X=\{\alpha,\beta,\gamma\}$，$Y=\{a,b,c,d\}$，下面所规定的对应关系 $f$ 显然也是一个映射：

$$ f(\alpha)=a,\quad f(\beta)=d,\quad f(\gamma)=b. $$

$f$ 的定义域与值域分别为

$$ D_f=X=\{\alpha,\beta,\gamma\},\qquad R_f=\{a,b,d\}\subset Y. $$

在这个例子中，$R_f$ 是 $Y$ 的真子集。

概括起来，构成一个映射必须具备下列三个基本要素：

1. 集合 $X$，即定义域 $D_f=X$；2. 集合 $Y$，即限制值域的范围：$R_f\subset Y$；3. 对应规则 $f$，使每一个 $x\in X$，有惟一确定的 $y=f(x)$ 与之对应。

需要指出两点：

1. 映射要求元素的像必须是惟一的。

例如，设 $X=\mathbf{R}^+$，$Y=\mathbf{R}$，而对应规则 $f$ 要求对每一个 $x\in\mathbf{R}^+$，它的像 $y\in\mathbf{R}$ 且满足关系 $y^2=x$，这样的 $f$ 是不是映射呢？回答是否定的。因为对每个 $x>0$，都可以有两个实数 $y_1=\sqrt{x}$ 与 $y_2=-\sqrt{x}$ 与之对应，即 $f$ 不满足像的惟一性要求。

对于不满足像的惟一性要求的对应规则，一般只要对值域范围稍加限制，就能使它成为映射。

**例 1.2.3 (开方对应是映射)** @10

设 $X=\mathbf{R}^+$，$Y=\mathbf{R}^-=\{x\mid -x\in\mathbf{R}^+\}$，则对应关系

$$ f:X\to Y,\qquad x\mapsto y\ (y^2=x) $$

是一个映射。

2. 映射并不要求逆像也具有惟一性。

**例 1.2.4 (平方映射)** @10

设 $X=Y=\mathbf{R}$，对应关系

$$ f:X\to Y,\qquad x\mapsto y=x^2. $$

虽然 $Y$ 中与 $x=2$ 和 $x=-2$ 对应的元素都是 $y=4$，但这并不影响 $f$ 成为一个映射。

**定义 1.2.2 (单射满射与双射)** @10

设 $f$ 是集合 $X$ 到集合 $Y$ 的一个映射，若 $f$ 的逆像也具有惟一性，即对 $X$ 中的任意两个不同元素 $x_1\ne x_2$，它们的像 $y_1$ 与 $y_2$ 也满足 $y_1\ne y_2$，则称 $f$ 为**单射**；如果映射 $f$ 满足 $R_f=Y$，则称 $f$ 为**满射**；如果映射 $f$ 既是单射，又是满射，则称 $f$ 是**双射**（又称一一对应）。

上面例 1.2.2 与例 1.2.3 中的映射是单射，例 1.2.1 与例 1.2.3 中的映射是满射，因而例 1.2.3 中的映射是双射。

**注 (逆映射)** @10

设 $f:X\to Y$ 是单射，则由定义 1.2.2，对任一 $y\in R_f\subset Y$，它的逆像 $x\in X$（即满足方程 $f(x)=y$ 的 $x$）是惟一确定的。由定义 1.2.1，对应关系

$$ g:R_f\to X,\qquad y\mapsto x\ (f(x)=y) $$

构成了 $R_f$ 到 $X$ 上的一个映射，我们把它称为 $f$ 的**逆映射**，记为 $f^{-1}$，其定义域为 $D_{f^{-1}}=R_f$，值域为 $R_{f^{-1}}=X$。

显然，只要逆映射 $f^{-1}$ 存在，它就一定是 $R_f$ 到 $X$ 上的双射。

**注 (复合映射)** @10

现设有如下两个映射

$$ g:X\to U_1,\quad x\mapsto u=g(x) \qquad\text{和}\qquad f:U_2\to Y,\quad u\mapsto y=f(u), $$

如果 $R_g\subset U_2=D_f$，那就可以构造出一个新的对应关系

$$ f\circ g:X\to Y,\qquad x\mapsto y=f(g(x)), $$

由定义 1.2.1，这还是一个映射，我们将之称为 $f$ 和 $g$ 的**复合映射**。

可以看出，复合映射 $f\circ g$ 的构成，实质上是引入了中间变量 $u$，因此关键在于 $R_g\subset D_f$ 是否成立。如果这一条件得不到满足，就不能构成复合映射。

**例 1.2.5 (复合映射的例子)** @11

设 $X=Y=U_1=U_2=\mathbf{R}$，映射 $g$ 与 $f$ 为

$$ g:X\to U_1,\quad x\mapsto u=\sin x \qquad\text{和}\qquad f:U_2\to Y,\quad u\mapsto y=\frac{u}{1+u^2}. $$

显然 $R_g=[-1,1]\subset D_f$，因此可以构成复合映射

$$ f\circ g:X\to Y,\qquad x\mapsto y=f(g(x))=\frac{\sin x}{1+\sin^2 x}. $$

**例 1.2.6 (限制定义域后复合)** @11

设映射 $g$ 与 $f$ 为

$$ g:\mathbf{R}\to\mathbf{R},\quad x\mapsto u=1-x^2 \qquad\text{和}\qquad f:\mathbf{R}^+\to\mathbf{R},\quad u\mapsto y=\lg u, $$

其中 $\lg x=\log_{10}x$。则 $R_g=(-\infty,1]\not\subset D_f$，因此不能构成复合映射 $f\circ g$。

但若将映射 $g$ 的定义域作一限制，即换成映射 $g^*$：

$$ g^*:X=(-1,1)\to\mathbf{R},\quad x\mapsto u=1-x^2 \qquad\text{和}\qquad f:\mathbf{R}^+\to\mathbf{R},\quad u\mapsto y=\lg u, $$

则 $R_{g^*}=(0,1]\subset D_f$，于是可以构成复合映射

$$ f\circ g^*:X=(-1,1)\to\mathbf{R},\qquad x\mapsto y=\lg(1-x^2). $$

要注意，映射 $f$ 和 $g$ 的复合是有顺序的。这就是说，$f\circ g$ 有意义并不意味着 $g\circ f$ 也一定有意义，即使都有意义，即 $R_g\subset D_f$ 与 $R_f\subset D_g$ 都满足，复合映射 $f\circ g$ 与 $g\circ f$ 一般来讲也是不同的。

特别地，若将映射 $f$ 与它的逆映射 $f^{-1}$ 进行复合，则得到下述两恒等式：

$$ f\circ f^{-1}(y)=y,\ y\in R_f;\qquad f^{-1}\circ f(x)=x,\ x\in X. $$

**例 1.2.7 (反正弦是逆映射)** @11

$y=\sin x:\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]\to[-1,1]$ 是双射，它的逆映射是

$$ x=\arcsin y:[-1,1]\to\left[-\frac{\pi}{2},\frac{\pi}{2}\right]. $$

通过复合运算，可得到恒等式

$$ \sin(\arcsin y)=y,\ y\in[-1,1];\qquad \arcsin(\sin x)=x,\ x\in\left[-\frac{\pi}{2},\frac{\pi}{2}\right]. $$

#### 一元实函数

若在定义 1.2.1 中特殊地取集合 $X\subset\mathbf{R}$，集合 $Y=\mathbf{R}$，则映射

$$ f:X\to Y,\qquad x\mapsto y=f(x) $$

称为**一元实函数**，简称**函数**。由于函数表示的必是实数集合与实数集合之间的对应关系，所以在映射表示中，第一行是不需要的，只要写成

$$ y=f(x),\ x\in X\ (=D_f) $$

就可以了，读作“函数 $y=f(x)$”或“函数 $f$”。这里 $f$ 表示一种对应规则，对于每一个 $x\in D_f$，它确定了惟一的 $y=f(x)\in\mathbf{R}$ 与 $x$ 相对应。

例如，我们将一块边长为 $a$ 的正方形铁皮，在四个角上各剪去一个边长为 $x$ 的小正方形，做成一个无盖的方盒（如图 1.2.1），显然方盒的容积为 $V=x(a-2x)^2$，其中 $x$ 的变化范围是 $\left(0,\dfrac{a}{2}\right)$。

分析一下对应关系 $V=x(a-2x)^2$，其中变量 $x$ 是主动变化的，我们称它为**自变量**。随着 $x$ 的变化，容积 $V$ 是被动地变化，我们称它为**因变量**。当自变量在定义域 $D_f=\left(0,\dfrac{a}{2}\right)$ 中取任一数值时，因变量 $V$ 相应有惟一确定的数值。因变量对于自变量的这种依赖关系就叫做**函数关系**。

在观察自然现象和分析社会活动时，可以发现存在着许许多多的变量，它们在一 定的约束关系制约下千变万化。前面已经指出，数学分析的根本任务是研究各种变量之间最基本的关系，即函数关系。这里给出的一元实函数是只含有一个自变量与一个因变量的函数关系，以后会进一步讨论多元函数（含有多个自变量的函数关系）与向量值函数（含有多个因变量的函数关系）。

#### 初等函数

我们对下面 6 类函数已经很熟悉了：

- 常数函数：$y=c$；- 幂函数：$y=x^{\alpha}\ (\alpha\in\mathbf{R})$；- 指数函数：$y=a^x\ (a>0 \text{ 且 } a\ne 1)$；- 对数函数：$y=\log_a x\ (a>0 \text{ 且 } a\ne 1)$；- 三角函数：如 $y=\sin x,\ y=\cos x,\ y=\tan x,\ y=\cot x$ 等；- 反三角函数：如 $y=\arcsin x,\ y=\arccos x,\ y=\arctan x$ 等。

这 6 类函数统称为**基本初等函数**。

由基本初等函数经过有限次四则运算与复合运算所产生的函数称为**初等函数**。例如 $y=ax^2+bx+c$，$y=\dfrac{\log_a(1+x)}{\sqrt{x^2+1}}$，$y=\sin\dfrac{1}{x}+\cos^2 x$，$y=\mathrm{e}^{-x^2}+\arctan\dfrac{1}{x}$ 等都是初等函数。

初等函数的**自然定义域**是指它的自变量的最大取值范围。例如 $x^n$（$n$ 是正整数），$\sin x$，$\arctan x$，$a^x\ (a>0,a\ne 1)$ 等函数的自然定义域都是 $\mathbf{R}=(-\infty,+\infty)$；$\log_a x\ (a>0,a\ne 1)$ 的自然定义域是 $\mathbf{R}^+=(0,+\infty)$；$\arcsin x$ 的自然定义域是 $[-1,1]$；$x^{\alpha}$ 的自然定义域则要视 $\alpha$ 而定，例如：$x^{\frac{1}{3}}$ 的自然定义域是 $\mathbf{R}=(-\infty,+\infty)$；$x^{-\frac{1}{3}}$ 的自然定义域是 $\mathbf{R}\setminus\{0\}=(-\infty,0)\cup(0,+\infty)$；$x^{\frac{1}{2}}$ 的自然定义域是 $[0,+\infty)$；$x^{-\frac{1}{2}}$ 的自然定义域是 $\mathbf{R}^+=(0,+\infty)$ 等。

一般说来，给出一个函数 $f(x)$ 的具体表达式的同时应该指出它的定义域，否则即表示默认该函数的自然定义域为其定义域。

**例 1.2.8 (初等函数的定义域与值域)** @13

求下列初等函数的自然定义域与值域。

(1) $y=x+\dfrac{1}{x}$；(2) $y=\arcsin\dfrac{2x-1}{3}$；(3) $y=\sqrt{3+2x-x^2}$；(4) $y=\log_a\dfrac{x-2}{x^2-3x-4}\ (a>0,a\ne 1)$。

解

(1) $D=(-\infty,0)\cup(0,+\infty)$，$R=(-\infty,-2]\cup[2,+\infty)$；

(2) $D=[-1,2]$，$R=\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$；

(3) $D=[-1,3]$，$R=[0,2]$；

(4) $D=(-1,2)\cup(4,+\infty)$，$R=(-\infty,+\infty)$。

需要指出，即使两个函数关系看上去完全相同，也不一定能说这两个函数就是等同的，因为它们的定义域可能不相同。如函数 $f(x)=\sin x$ 与 $g(x)=\dfrac{x\sin x}{x}$，因为 $D_f=(-\infty,+\infty)$ 而 $D_g=(-\infty,0)\cup(0,+\infty)$，所以它们表示的是不同的函数。

当两个函数不仅函数关系相同，而且定义域也相同时（于是它们的值域必然相同），它们表示的是相同的函数，至于此时自变量与因变量采用什么符号倒是无关紧要的。例如 $y=\sin x,\ x\in(-\infty,+\infty)$ 与 $u=\sin v,\ v\in(-\infty,+\infty)$ 表示的是同一个函数。

#### 函数的分段表示、隐式表示与参数表示

设 $A,B$ 是两个互不相交的实数集合，$\varphi(x)$ 和 $\psi(x)$ 是分别定义在集合 $A$ 和集合 $B$ 上的函数，则

$$ f(x)=\begin{cases} \varphi(x), & x\in A,\\ \psi(x), & x\in B \end{cases} $$

是定义在集合 $A\cup B$ 上的函数。这样的表示方法称为函数的**分段表示**。这里函数 $f$ 是分成两段来表示的，事实上，分段表示可以分成任意有限段，甚至无限段。

**例 1.2.9 (汽车行驶的分段函数)** @13

设一辆汽车从甲城驶往乙城。先从出发地驶到高速公路，车速为 $45\ \mathrm{km/h}$，花了 40 分钟。然后在高速公路上以 $100\ \mathrm{km/h}$ 的速度行驶了 1 小时 45 分钟。最后从高速公路出口行驶到乙城的目的地，车速为 $40\ \mathrm{km/h}$，花了 30 分钟。求汽车行驶的路程 $s$（单位：$\mathrm{km}$）与行驶时间 $t$（单位：$\mathrm{h}$）之间的函数关系。

解

$$ s(t)=\begin{cases} 45t, & 0\le t<\dfrac{2}{3},\\[2mm] 30+100\left(t-\dfrac{2}{3}\right), & \dfrac{2}{3}\le t<2\dfrac{5}{12},\\[2mm] 205+40\left(t-2\dfrac{5}{12}\right), & 2\dfrac{5}{12}\le t\le 2\dfrac{11}{12}. \end{cases} $$

下面我们介绍几个常用的分段表示函数。

**例 1.2.10 (符号函数)** @14

符号函数 $\operatorname{sgn} x$（如图 1.2.2）：

$$ \operatorname{sgn} x=\begin{cases} 1, & x>0,\\ 0, & x=0,\\ -1, & x<0. \end{cases} $$

它的定义域是 $D=(-\infty,+\infty)$，值域是 $R=\{-1,0,1\}$。

**例 1.2.11 (整数部分函数)** @14

“整数部分”函数（如图 1.2.3）：$y=[x]=n,\ n\le x<n+1,\ n\in\mathbf{Z}$。

它的定义域是 $D=(-\infty,+\infty)$，值域是 $R=\mathbf{Z}$。

**例 1.2.12 (非负小数部分函数)** @14

“非负小数部分”函数（如图 1.2.4）：$y=(x)=x-[x],\ x\in(-\infty,+\infty)$。

它的定义域是 $D=(-\infty,+\infty)$，值域是 $R=[0,1)$。

根据上面的定义，如对 $x=3.4$，有 $[x]=3$，$(x)=0.4$；对 $x=-2.7$，有 $[x]=-3$，$(x)=0.3$ 等。显然，对于任意实数 $x$，成立等式 $[x]+(x)=x$。

前面所举例子的共同特点是函数形式均为 $y=f(x)$，即因变量 $y$ 单独放在等式的一边，而等式的另一边是只含有自变量 $x$ 的表达式，这称为函数的**显式表示**。而所谓函数的**隐式表示**，是指通过方程 $F(x,y)=0$ 来确定变量 $y$ 与 $x$ 之间函数关系的方式，这也是一种重要的函数表示形式。

**例 1.2.13 (圆的方程确定函数)** @14

圆的标准方程 $x^2+y^2=R^2$ 反映了变量 $x$ 与 $y$ 之间的特定关系。由于当 $x\in(-R,R)$ 时，对应的 $y$ 不是惟一确定的，所以从整体来讲，变量 $y$ 还不能说是变量 $x$ 的函数。

但在一定的条件下，如要求 $y\ge 0$（或 $y\le 0$），即只考虑上半圆周（或下半圆周）时，变量 $y$ 就是变量 $x$ 的函数了，且可显式表示为 $y=\sqrt{R^2-x^2},\ x\in[-R,R]$（或 $y=-\sqrt{R^2-x^2},\ x\in[-R,R]$）。此时 $x^2+y^2=R^2,\ y\ge 0$（或 $y\le 0$）就是它的隐式表示形式。

**例 1.2.14 (开普勒方程)** @15

天体力学中著名的 **Kepler 方程**：

$$ y=x+\varepsilon\sin y, $$

其中 $\varepsilon\in(0,1)$ 是一个常数，也反映了变量 $x$ 与 $y$ 之间的特定关系，以后我们会知道 $y$ 确实是 $x$ 的函数，因此 Kepler 方程就是这一函数关系的隐式表示形式。

在表示变量 $x$ 与 $y$ 的函数关系时，我们常常需要引入第三个变量（例如参数 $t$），通过建立 $t$ 与 $x$、$t$ 与 $y$ 之间的函数关系，间接地确定 $x$ 与 $y$ 之间的函数关系，即

$$ \begin{cases} x=x(t),\\ y=y(t), \end{cases} \qquad t\in[a,b]. $$

这种方法称为函数的**参数表示**。

设 $X=\{x\mid x=x(t),\ t\in[a,b]\}$，$Y=\{y\mid y=y(t),\ t\in[a,b]\}$，上述参数表示所确定的函数关系即为

$$ f:X\to Y,\qquad x=x(t)\mapsto y=y(t). $$

例如，对于例 1.2.13 中的圆方程 $x^2+y^2=R^2$ 所确定的函数关系，可以引入参数 $t$ 表示 $x$ 轴正向按逆时针方向旋转至射线 $OP$ 的角的弧度，其中 $P=P(x,y)$ 表示圆上任意一点（如图 1.2.5）。则对于上半圆周（或下半圆周），$x$ 与 $y$ 的函数关系可表示成

$$ \begin{cases} x=R\cos t,\\ y=R\sin t, \end{cases} \qquad t\in[0,\pi]\ (\text{或 } t\in[\pi,2\pi]). $$

旋轮线又称摆线，顾名思义，它表示一只滚动的轮子的边缘上一点的运动轨迹。下面我们通过引入适当的参数，推导旋轮线所表示的函数关系的参数表示。

**例 1.2.15 (轮子滚动点的轨迹)** @15

半径为 1 的轮子置于平地上，轮子边缘一点 $A$ 与地面相接触。求当轮子滚动时，$A$ 点运动的函数表示。

解

如图 1.2.6 建立坐标系。设轮子滚动时 $A$ 点的坐标为 $A(x,y)$。当轮子滚动到 $P$ 点时，线段 $OP$ 的长度等于圆弧 $\overset{\frown}{A'P}$ 的长度，也等于轮子转过的角度的弧度（见例 2.4.5 的注）。

令参数 $t$ 表示轮子转过的角度的弧度，于是得到

$$ \begin{cases} x=t-\sin t,\\ y=1-\cos t, \end{cases} \qquad t\in[0,\infty). $$

此即为旋轮线的参数表示。

#### 函数的简单特性

**定义 1.2.3 (有界性)** @16

若存在两个常数 $m$ 和 $M$，使函数 $y=f(x),\ x\in D$ 满足

$$ m\le f(x)\le M,\qquad x\in D, $$

则称函数 $f$ 在 $D$ **有界**。其中 $m$ 是它的**下界**，$M$ 是它的**上界**。

注意，当一个函数有界时，它的上界与下界不惟一。由上面定义可知，任意小于 $m$ 的数也是 $f$ 的下界，任意大于 $M$ 的数也是 $f$ 的上界。

有界函数的另一定义是“存在常数 $M>0$，使函数 $y=f(x),\ x\in D$ 满足 $|f(x)|\le M,\ x\in D$”，容易证明这两种定义是等价的。

**定义 1.2.4 (单调性)** @16

对函数 $y=f(x),\ x\in D$，若对任意 $x_1,x_2\in D$，当 $x_1<x_2$ 时成立 $f(x_1)\le f(x_2)$（或 $f(x_1)<f(x_2)$），则称函数 $f$ 在 $D$ **单调增加**（或**严格单调增加**），通常记作 $f\uparrow$（或 $f$ 严格 $\uparrow$）；若对任意 $x_1,x_2\in D$，当 $x_1<x_2$ 时成立 $f(x_1)\ge f(x_2)$（或 $f(x_1)>f(x_2)$），则称函数 $f$ 在 $D$ **单调减少**（或**严格单调减少**），通常记作 $f\downarrow$（或 $f$ 严格 $\downarrow$）。

例如，$y=x^3$，$y=a^x\ (a>1)$，$y=\log_a x\ (a>1)$，$y=\arctan x$ 等函数在它们的定义域中都是严格单调增加的；而 $y=a^x\ (0<a<1)$，$y=\log_a x\ (0<a<1)$，$y=\operatorname{arccot} x$ 等函数在它们的定义域中都是严格单调减少的；$y=[x]$ 是单调增加的，但不是严格单调增加的。

也有许多函数在它的自然定义域中并非单调，但在较小的范围内却具有单调性。例如 $y=x^2$ 在 $(-\infty,+\infty)$ 不具有单调性，但在 $(-\infty,0]$ 是严格单调减少的，在 $[0,+\infty)$ 是严格单调增加的；$y=\sin x$ 在 $\left[2n\pi-\dfrac{\pi}{2},2n\pi+\dfrac{\pi}{2}\right]\ (n\in\mathbf{Z})$ 是严格单调增加的，在 $\left[(2n+1)\pi-\dfrac{\pi}{2},(2n+1)\pi+\dfrac{\pi}{2}\right]\ (n\in\mathbf{Z})$ 是严格单调减少的。

**定义 1.2.5 (奇偶性)** @16

设函数 $f$ 的定义域 $D$ 关于原点对称，即 $x\in D\iff -x\in D$。若对一切 $x\in D$，成立 $f(-x)=f(x)$，则称函数 $f$ 是**偶函数**；若对一切 $x\in D$，成立 $f(-x)=-f(x)$，则称函数 $f$ 是**奇函数**。

显然，奇函数的图像关于原点对称，偶函数的图像关于 $y$ 轴对称。了解了函数的奇偶性，我们只需在 $D\cap[0,+\infty)$ 上讨论函数的性质，再由对称性推出它在 $D\cap(-\infty,0]$ 上的性质。

例如，$y=x^3$，$y=\sin x$，$y=\tan x$ 等函数都是奇函数，而 $y=x^2$，$y=\cos x$，$y=|x|$ 等函数都是偶函数。

**例 1.2.16 (分式函数的奇偶性)** @17

判断函数 $f(x)=\dfrac{1}{1+a^x}-\dfrac{1}{2}\ (a>0,a\ne 1)$ 的奇偶性。

解 因为

$$ f(-x)=\frac{1}{1+a^{-x}}-\frac{1}{2}=\frac{a^x}{1+a^x}-\frac{1}{2} =\left(\frac{a^x}{1+a^x}-1\right)+\frac{1}{2}=\frac{-1}{1+a^x}+\frac{1}{2}=-f(x), $$

所以 $f(x)=\dfrac{1}{1+a^x}-\dfrac{1}{2}$ 是奇函数。

**定义 1.2.6 (周期性)** @17

若存在常数 $T>0$，使得对一切 $x\in D$，成立 $f(x+T)=f(x)$，则称函数 $f$ 是**周期函数**，$T$ 称为它的**周期**。若存在满足上述条件的最小的 $T$，则称它为 $f$ 的**最小周期**。

显然，周期函数 $f$ 的定义域 $D$ 必须满足条件：对一切 $x\in D$，有 $x\pm T\in D$。

例如 $y=\sin x$ 是 $(-\infty,+\infty)$ 上的周期函数，$2n\pi\ (n\in\mathbf{N}^+)$ 都是它的周期，其中 $2\pi$ 是它的最小周期。$y=\tan x$ 也是周期函数，它的定义域是 $(-\infty,+\infty)\setminus\left\{n\pi+\dfrac{\pi}{2},\ n\in\mathbf{Z}\right\}$，$\pi$ 是它的最小周期。

但并非每个周期函数都有最小周期的。

**例 1.2.17 (狄利克雷函数的周期)** @17

**Dirichlet 函数**

$$ D(x)=\begin{cases} 0, & x \text{ 为无理数},\\ 1, & x \text{ 为有理数}. \end{cases} $$

容易判断这是一个周期函数，任何正有理数都是它的周期。因为不存在最小正有理数，所以它不可能有最小周期。

对于周期函数，我们只需要研究它在一个周期上的性质，再根据周期性推出它在其他范围上的性质。

#### 两个常用不等式

下面介绍两个简单但重要的不等式，它们不仅在数学分析的证明中频繁出现，而且在其他数学分支中也都有广泛的用途。

**定理 1.2.1 (三角不等式)** @17

对于任意实数 $a$ 和 $b$，都有

$$ \bigl||a|-|b|\bigr|\le|a+b|\le|a|+|b|. $$

若将 $a$ 和 $b$ 理解为向量，则 $\boldsymbol{a},\boldsymbol{b}$ 和 $\boldsymbol{a}+\boldsymbol{b}$ 正好构成一个三角形，定理 1.2.1 表示的正是三角形任意两边之和大于第三边、任意两边之差小于第三边这一性质，这就是“三角不等式”名称的来源（如图 1.2.7）。

以后我们会看到，对于整个数学领域，三角不等式可以说是无处不在。

**定义 1.2.7 (算术几何调和平均值)** @18

设 $a_1,a_2,\cdots,a_n$ 是 $n$ 个正数，则称 $\dfrac{a_1+a_2+\cdots+a_n}{n}$ 是它们的**算术平均值**；$\sqrt[n]{a_1a_2\cdots a_n}$ 是它们的**几何平均值**；$n\bigg/\left(\dfrac{1}{a_1}+\dfrac{1}{a_2}+\cdots+\dfrac{1}{a_n}\right)$ 是它们的**调和平均值**。

这三个平均值之间成立如下关系：

**定理 1.2.2 (平均值不等式)** @18

对任意 $n$ 个正数 $a_1,a_2,\cdots,a_n$，有

$$ \frac{a_1+a_2+\cdots+a_n}{n}\ge\sqrt[n]{a_1a_2\cdots a_n} \ge n\bigg/\left(\frac{1}{a_1}+\frac{1}{a_2}+\cdots+\frac{1}{a_n}\right), $$

等号当且仅当 $a_1,a_2,\cdots,a_n$ 全部相等时成立。

这就是说，算术平均值不小于几何平均值，几何平均值不小于调和平均值。

#### 习题（p18–20）

**习题 1** @18

设 $S=\{\alpha,\beta,\gamma\}$，$T=\{a,b,c\}$，问有多少种可能的映射 $f:S\to T$，其中哪些是双射？

**习题 2** @19

(1) 建立区间 $[a,b]$ 与 $[0,1]$ 之间的一一对应；

(2) 建立区间 $(0,1)$ 与 $(-\infty,+\infty)$ 之间的一一对应。

**习题 3** @19

将下列函数 $f$ 和 $g$ 构成复合函数，并指出定义域与值域：

(1) $y=f(u)=\log_a u$，$u=g(x)=x^2-3$；

(2) $y=f(u)=\arcsin u$，$u=g(x)=3^x$；

(3) $y=f(u)=\sqrt{u^2-1}$，$u=g(x)=\sec x$；

(4) $y=f(u)=\sqrt{u}$，$u=g(x)=\dfrac{x-1}{x+1}$。

**习题 4** @19

指出下列函数是由哪些基本初等函数复合而成的：

(1) $y=\arcsin\dfrac{1}{\sqrt{x^2+1}}$；

(2) $y=\dfrac{1}{3}\log_a(x^2-1)$。

**习题 5** @19

求下列函数的自然定义域与值域：

(1) $y=\log_a\sin x\ (a>1)$；

(2) $y=\sqrt{\cos x}$；

(3) $y=\sqrt{4-3x-x^2}$；

(4) $y=x^2+\dfrac{1}{x^4}$。

**习题 6** @19

问下列函数 $f$ 和 $g$ 是否等同？

(1) $f(x)=\log_a(x^2)$，$g(x)=2\log_a x$；

(2) $f(x)=\sec^2 x-\tan^2 x$，$g(x)=1$；

(3) $f(x)=\sin^2 x+\cos^2 x$，$g(x)=1$。

**习题 7** @19

(1) 设 $f(x+3)=2x^3-3x^2+5x-1$，求 $f(x)$；

(2) 设 $f\left(\dfrac{x}{x-1}\right)=\dfrac{3x-1}{3x+1}$，求 $f(x)$。

**习题 8** @19

设 $f(x)=\dfrac{1}{1+x}$，求 $f\circ f$，$f\circ f\circ f$，$f\circ f\circ f\circ f$ 的函数表达式。

**习题 9** @19

证明：定义于 $(-\infty,+\infty)$ 上的任何函数都可以表示成一个偶函数与一个奇函数之和。

**习题 10** @19

写出折线 $ABCD$ 所表示的函数关系 $y=f(x)$ 的分段表示，其中 $A=(0,3)$，$B=(1,-1)$，$C=(3,2)$，$D=(4,0)$。

**习题 11** @19

设 $f(x)$ 表示图 1.2.8 中阴影部分面积，写出函数 $y=f(x)$，$x\in[0,2]$ 的表达式。

**习题 12** @19

一玻璃杯装有汞、水、煤油三种液体，密度分别为 $13.6\ \mathrm{g/cm^3}$，$1\ \mathrm{g/cm^3}$，$0.8\ \mathrm{g/cm^3}$，上层煤油液体高度为 $5\ \mathrm{cm}$，中层水液体高度为 $4\ \mathrm{cm}$，下层汞液体高度为 $2\ \mathrm{cm}$（如图 1.2.9），试求压强 $P$ 与液体深度 $x$ 之间的函数关系。

**习题 13** @20

试求定义在 $[0,1]$ 上的函数，它是 $[0,1]$ 与 $[0,1]$ 之间的一一对应，但在 $[0,1]$ 的任一子区间上都不是单调函数。

## 第2章 数列极限

### 2.1 实数系的连续性（p21–27）

**定义 (最大数与最小数)** @22

设 $S$ 是一个数集，如果 $\exists\,\xi\in S$，使得 $\forall x\in S$，有 $x\leqslant \xi$，则称 $\xi$ 是数集 $S$ 的**最大数**，记为 $\xi=\max S$；如果 $\exists\,\eta\in S$，使得 $\forall x\in S$，有 $x\geqslant \eta$，则称 $\eta$ 是数集 $S$ 的**最小数**，记为 $\eta=\min S$。

当数集 $S$ 是非空有限集，即 $S$ 只含有有限个数时，$\max S$ 与 $\min S$ 显然存在，且 $\max S$ 是这有限个数中的最大者，$\min S$ 是这有限个数中的最小者。但是当 $S$ 是无限集时，最大数及最小数就有可能不存在。

**例 2.1.1 (非负实数集的最值)** @23

集合 $A=\{x\mid x\geqslant 0\}$ 没有最大数，但有最小数，$\min A=0$。

**例 2.1.2 (半开区间无最大数)** @23

证明集合 $B=\{x\mid 0\leqslant x<1\}$ 没有最大数。

**证** 用反证法。假设集合 $B$ 有最大数，记为 $\beta$。由 $\beta\in[0,1)$，可知 $\beta'=\dfrac{1+\beta}{2}\in[0,1)$。但是 $\beta'>\beta$，这就与 $\beta$ 是集合 $B$ 的最大数发生矛盾。所以集合 $B$ 没有最大数。

**定义 (上界与下界)** @23

设 $S$ 是一个非空数集，如果 $\exists\,M\in\mathbb{R}$，使得 $\forall x\in S$，有 $x\leqslant M$，则称 $M$ 是 $S$ 的一个**上界**；如果 $\exists\,m\in\mathbb{R}$，使得 $\forall x\in S$，有 $x\geqslant m$，则称 $m$ 是 $S$ 的一个**下界**。当数集 $S$ 既有上界，又有下界时，称 $S$ 为**有界集**。显然

$$S\ \text{为有界集}\iff \exists\,X>0,\ \text{使得}\ \forall x\in S,\ \text{有}\ |x|\leqslant X.$$

**定义 (上确界与下确界)** @23

设数集 $S$ 有上界，记 $U$ 为 $S$ 的上界全体所组成的集合，则显然 $U$ 不可能有最大数，下面将证明：$U$ 一定有最小数。设 $U$ 的最小数是 $\beta$，就称 $\beta$ 为数集 $S$ 的**上确界**，即最小上界，记为

$$\beta=\sup S.$$

由上确界的定义，可知上确界 $\beta$ 满足下述两个性质：

1. $\beta$ 是数集 $S$ 的上界：$\forall x\in S$，有 $x\leqslant\beta$；2. 任何小于 $\beta$ 的数不是数集 $S$ 的上界：$\forall\varepsilon>0$，$\exists\,x\in S$，使得 $x>\beta-\varepsilon$。

又假设数集 $S$ 有下界，记 $L$ 为 $S$ 的下界全体所组成的集合，则显然 $L$ 不可能有最小数，同样可以证明：$L$ 一定有最大数。设 $L$ 的最大数为 $\alpha$，就称 $\alpha$ 为数集 $S$ 的**下确界**，即最大下界，记为

$$\alpha=\inf S.$$

类似地，下确界 $\alpha$ 满足下述两个性质：

1. $\alpha$ 是数集 $S$ 的下界：$\forall x\in S$，有 $x\geqslant\alpha$；2. 任何大于 $\alpha$ 的数不是数集 $S$ 的下界：$\forall\varepsilon>0$，$\exists\,x\in S$，使得 $x<\alpha+\varepsilon$。

**定理 2.1.1 (确界存在定理——实数系连续性定理)** @23

非空有上界的数集必有上确界，非空有下界的数集必有下确界。

**定理 2.1.2 (确界的唯一性)** @24

非空有界数集的上（下）确界是唯一的。

**例 2.1.3 (有理数集内无上确界)** @25

设 $T=\{x\mid x\in\mathbb{Q}\ \text{并且}\ x>0,\ x^2<2\}$，证明 $T$ 在 $\mathbb{Q}$ 内没有上确界。

**证** 用反证法。假设 $T$ 在 $\mathbb{Q}$ 内有上确界，记 $\sup T=\dfrac{n}{m}$（$m,n\in\mathbb{N}^{+}$ 且 $m,n$ 互素），则显然有

$$1<\left(\frac{n}{m}\right)^2<3.$$

由于有理数的平方不可能等于 $2$，于是只有下述两种可能：

（1）$1<\left(\dfrac{n}{m}\right)^2<2$：

记 $2-\dfrac{n^2}{m^2}=t$，则 $0<t<1$。令 $r=\dfrac{n}{6m}t$，显然 $\dfrac{n}{m}+r>0$，$\dfrac{n}{m}+r\in\mathbb{Q}$。由于 $r^2=\dfrac{n^2}{36m^2}t^2<\dfrac{1}{18}t$，及 $\dfrac{2n}{m}r=\dfrac{n^2}{3m^2}t<\dfrac{2}{3}t$，可以得到

$$\left(\frac{n}{m}+r\right)^2-2=r^2+\frac{2n}{m}r-t<0.$$

这说明 $\dfrac{n}{m}+r\in T$，与 $\dfrac{n}{m}$ 是 $T$ 的上确界矛盾。

（2）$2<\left(\dfrac{n}{m}\right)^2<3$：

记 $\dfrac{n^2}{m^2}-2=t$，则 $0<t<1$。令 $r=\dfrac{n}{6m}t$，显然也有 $\dfrac{n}{m}-r>0$，$\dfrac{n}{m}-r\in\mathbb{Q}$。由于 $\dfrac{2n}{m}r=\dfrac{n^2}{3m^2}t<t$，可以得到

$$\left(\frac{n}{m}-r\right)^2-2=r^2-\frac{2n}{m}r+t>0.$$

这说明 $\dfrac{n}{m}-r$ 也是 $T$ 的上界，与 $\dfrac{n}{m}$ 是 $T$ 的上确界矛盾。

由此得到结论：$T$ 在 $\mathbb{Q}$ 内没有上确界。

**附录 (Dedekind 切割定理)** @25

在本节中，我们利用实数的无限小数表示，证明了确界存在定理——实数系连续性定理，但由于实数的无限小数表示的严格阐述需要用到我们尚未学到的级数知识，上述证明有稍欠严格之嫌。

事实上，实数系连续性有多种等价的叙述方式。下面，我们改从有理数集的稠密性出发，介绍关于实数系连续性的另一个定理——Dedekind 定理。

**定义 1 (Dedekind 切割)** @26

设两个非空有理数集合 $A$ 和 $B$ 满足下述条件：$\mathbb{Q}=A\cup B$ 且对任意的 $a\in A$ 与任意的 $b\in B$，成立 $a<b$，则称 $A$ 和 $B$ 构成 $\mathbb{Q}$ 的一个**切割**，记为 $A/B$。

从逻辑上讲，对有理数集合 $\mathbb{Q}$ 的任何切割 $A/B$，下述四种情况有且仅有一种出现：

（1）集合 $A$ 有最大数 $a_0$，集合 $B$ 没有最小数；

（2）集合 $A$ 没有最大数，集合 $B$ 有最小数 $b_0$；

（3）集合 $A$ 没有最大数，集合 $B$ 没有最小数；

（4）集合 $A$ 有最大数 $a_0$，集合 $B$ 有最小数 $b_0$。

但情况（4）是不可能发生的。因为根据切割的定义，可知 $a_0<b_0$，而 $\dfrac{a_0+b_0}{2}$ 显然也是 $\mathbb{Q}$ 中的有理数，由 $a_0<\dfrac{a_0+b_0}{2}<b_0$，即得到 $\dfrac{a_0+b_0}{2}$ 既不属于 $A$，也不属于 $B$，这就与 $\mathbb{Q}=A\cup B$ 产生矛盾。

**定义 2 (无理数)** @26

设 $A/B$ 是有理数集合 $\mathbb{Q}$ 的一个切割，如果 $A$ 中没有最大数，$B$ 中没有最小数，则称切割 $A/B$ 确定了一个**无理数** $c$，$c$ 大于 $A$ 中任何有理数，同时小于 $B$ 中任何有理数。

**例 ($\sqrt{2}$ 的 Dedekind 切割)** @26

设集合 $A$ 由全部负有理数与满足 $x^2<2$ 的非负有理数构成，集合 $B$ 由满足 $x^2>2$ 的正有理数构成，则 $A$ 和 $B$ 构成有理数集合 $\mathbb{Q}$ 的一个切割。集合 $A$ 没有最大数，集合 $B$ 没有最小数，切割 $A/B$ 确定的无理数就是 $\sqrt{2}$。

**定义 3 (实数集)** @26

由有理数全体与定义 2 确定的无理数全体所构成的集合称为**实数集**，记为 $\mathbb{R}$。

**定义 4 (实数集的切割)** @26

设两个非空实数集合 $\tilde{A}$ 和 $\tilde{B}$ 满足下述条件：$\mathbb{R}=\tilde{A}\cup\tilde{B}$，且对任意的 $a\in\tilde{A}$ 与任意的 $b\in\tilde{B}$，成立 $a<b$，则称 $\tilde{A}$ 和 $\tilde{B}$ 构成 $\mathbb{R}$ 的一个**切割**，记为 $\tilde{A}/\tilde{B}$。

**定理 (Dedekind 切割定理)** @26

设 $\tilde{A}/\tilde{B}$ 是实数集 $\mathbb{R}$ 的一个切割，则或者 $\tilde{A}$ 有最大数，或者 $\tilde{B}$ 有最小数。

#### 习题（p27–28）

**习题 1** @27

(1) 证明 $\sqrt{6}$ 不是有理数；

(2) $\sqrt{3}+\sqrt{2}$ 是不是有理数？

**习题 2** @27

求下列数集的最大数、最小数，或证明它们不存在：

(1) $A=\{x\mid x\geqslant 0\}$；

(2) $B=\left\{\sin x\ \middle|\ 0<x<\dfrac{2\pi}{3}\right\}$；

(3) $C=\left\{\dfrac{n}{m}\ \middle|\ m,n\in\mathbf{N}^{+}\ \text{并且}\ n<m\right\}$。

**习题 3** @27

$A,B$ 是两个有界集，证明：

(1) $A\cup B$ 是有界集；

(2) $S=\{x+y\mid x\in A,\ y\in B\}$ 也是有界集。

**习题 4** @27

设数集 $S$ 有上界，则数集 $T=\{x\mid -x\in S\}$ 有下界，且 $\sup S=-\inf T$。

**习题 5** @27

证明有界数集的上、下确界惟一。

**习题 6** @28

对任何非空数集 $S$，必有 $\sup S\geqslant\inf S$。当 $\sup S=\inf S$ 时，数集 $S$ 有什么特点？

**习题 7** @28

证明非空有下界的数集必有下确界。

**习题 8** @28

设 $S=\{x\mid x\in\mathbf{Q}\ \text{并且}\ x^{2}<3\}$，证明：

(1) $S$ 没有最大数与最小数；

(2) $S$ 在 $\mathbf{Q}$ 内没有上确界与下确界。

### 2.2 数列极限（p28–38）

数列是指按正整数编了号的一串数：

$$x_1,x_2,\cdots,x_n,\cdots,$$

通常表示成 $\{x_n\}$，其中 $x_n$ 称为该数列的**通项**。在这个数列中，第一项（即第一个数）是 $x_1$，第二项是 $x_2$，$\cdots$，第 $n$ 项是 $x_n$，等等。

下面是一些简单的数列的例子：

$$\left\{\frac{1}{n}\right\}:\ 1,\ \frac{1}{2},\ \frac{1}{3},\ \cdots,\ \frac{1}{n},\ \cdots;$$$$\left\{\frac{n}{n+3}\right\}:\ \frac{1}{4},\ \frac{2}{5},\ \frac{3}{6},\ \cdots,\ \frac{n}{n+3},\ \cdots;$$$$\left\{n^2\right\}:\ 1,\ 4,\ 9,\ \cdots,\ n^2,\ \cdots;$$$$\left\{(-1)^n\right\}:\ -1,\ 1,\ -1,\ 1,\ \cdots,\ (-1)^n,\ \cdots.$$

注意，尽管数列与数集的记号是类似的，但两者的概念有重大区别。在数集中，元素之间没有次序关系，所以重复出现的数看成是同一个元素；但在数列中，每一个数都有确定的编号，前后次序不能颠倒，重复出现的数不能随便舍去。例如上面例子中的数列 $\{(-1)^n\}$，是由两个数 $1$ 与 $-1$ 无限次重复交替出现而构成的，它反映的是这个变量的一种特殊的变化规律，显然不能把它仅仅看作是由 $1$ 与 $-1$ 所构成的一个数集。又如常数列，它是指数列 $\{x_n\}$ 中的每一项 $x_n$ 都等于常数 $C$，表示出来就是

$$C,C,C,\cdots,C,\cdots.$$

在数学中，要计算一个无法直接求得的数值，经常采用逼近的方法，即计算出一列较容易求得、同时精确程度越来越好的数作为它的近似值。例如，古人为了求圆周率 $\pi$，即圆的周长与直径之比，采用单位圆（半径为 $1$ 的圆）的内接正 $n$ 边形（$n$ 一般取成 $3\cdot 2^m$，$m\in\mathbb{N}^+$）的半周长 $L_n$ 去逼近它。可以想象，随着 $n$ 的增大，正多边形的半周长就越来越接近圆的半周长，与 $\pi$ 的近似程度也越来越好。正如我国古代数学家刘徽所说："割之弥细，所失弥少；割之又割，以至于不可割，则与圆周合体而无所失矣。"这就是说，你想让 $L_n$ 与 $\pi$ 的误差多少都是可以做得到的——只要将 $n$ 取得足够大就行了。

下面我们对这种朴素的极限概念给出严格的定义。

**定义 2.2.1 (数列极限)** @29

设 $\{x_n\}$ 是一给定数列，$a$ 是一个实常数。如果对于任意给定的 $\varepsilon>0$，可以找到正整数 $N$，使得当 $n>N$ 时，成立

$$|x_n-a|<\varepsilon,$$

则称数列 $\{x_n\}$ **收敛**于 $a$（或 $a$ 是数列 $\{x_n\}$ 的**极限**），记为

$$\lim_{n\to\infty}x_n=a,$$

有时也记为 $x_n\to a\ (n\to\infty)$。如果不存在实数 $a$，使 $\{x_n\}$ 收敛于 $a$，则称数列 $\{x_n\}$ **发散**。

我们来看一下这个定义的几何意义（见图 2.2.1）。如前所述，数列可以看成定义在正整数集上的一种特殊函数

$$x=f(t),\quad t\in\mathbb{N}^+.$$

在平面直角坐标系 $Otx$ 的 $x$ 轴上取以 $a$ 为中心、$\varepsilon$ 为半径的一个开区间 $(a-\varepsilon,a+\varepsilon)$，称它为点 $a$ 的 $\varepsilon$ **邻域**，记为 $O(a,\varepsilon)$：

$$O(a,\varepsilon)=\{x\mid a-\varepsilon<x<a+\varepsilon\},$$

"当 $n>N$ 时，成立 $|x_n-a|<\varepsilon$" 表示数列中从 $N+1$ 项起的所有项都落在点 $a$ 的 $\varepsilon$ 邻域中，即

$$x_n\in O(a,\varepsilon),\quad n>N.$$

由于 $\varepsilon$ 具有任意性，也就是说邻域 $O(a,\varepsilon)$ 的长度，即图 2.2.1 中上下两条横线的距离可以任意收缩。但不管收缩得多么小，数列一定会从某一项起全部落在由这两条线界定的范围中，不难理解，$a$ 必为这个数列的极限值。

要注意在上述的收敛定义中，$\varepsilon$ 既是任意的，又是给定的。因为只有当 $\varepsilon$ 确定时，才能找到相应的正整数 $N$。

从极限的定义可知，一个数列 $\{x_n\}$ 收敛与否，收敛于哪个数，与这一数列的前面有限项无关。也就是说，改变数列前面的有限项，不影响数列的收敛性。例如数列

$$10,100,1\,000,10\,000,\frac{1}{5},\frac{1}{6},\cdots,\frac{1}{n},\cdots$$

的极限仍然是 $0$。

**例 2.2.1 (分式数列的极限)** @29

证明数列 $\left\{\dfrac{n}{n+3}\right\}$ 的极限为 $1$。

数列 $\{n^2\}:1,4,9,\cdots,n^2,\cdots$ 与数列 $\{(-1)^n\}:-1,1,-1,1,\cdots$ 是发散数列。事实上，随着 $n$ 的增加，$x_n=n^2$ 无限增大，而 $x_n=(-1)^n$ 不断地在 $1$ 与 $-1$ 两个数值上跳跃，显然不能满足收敛数列的条件。

**注 (无穷小量)** @30

在收敛的数列中，我们称极限为 $0$ 的数列为**无穷小量**，例如数列 $\left\{\dfrac{1}{n}\right\}$，$\left\{\dfrac{(-1)^n}{n^2+1}\right\}$ 都是无穷小量。要注意，无穷小量是一个变量，而不是一个"非常小的量"（如 $10^{-100}$）。常数列

$$0,0,0,\cdots,0,\cdots$$

是一个特殊的无穷小量。

根据数列极限的定义，可直接得到

$$\lim_{n\to\infty}x_n=a\iff\{x_n-a\}\ \text{是无穷小量}.$$

**例 2.2.2 (等比数列是无穷小量)** @30

证明 $\{q^n\}\ (0<|q|<1)$ 是无穷小量。

**例 2.2.3 (根式数列的极限)** @31

设 $a>1$，证明 $\lim\limits_{n\to\infty}\sqrt[n]{a}=1$。

**例 2.2.4 (开方数列的极限)** @31

证明 $\lim\limits_{n\to\infty}\sqrt[n]{n}=1$。类似地可证 $\lim\limits_{n\to\infty}\sqrt[n]{n^k}=1\ (k\in\mathbb{N}^+)$。

**例 2.2.5 (有理分式的极限)** @31

证明 $\lim\limits_{n\to\infty}\dfrac{n^2+1}{2n^2-7n}=\dfrac{1}{2}$。

**例 2.2.6 (算术平均数列的极限)** @32

证明：若 $\lim\limits_{n\to\infty}a_n=a$，则

$$\lim_{n\to\infty}\frac{a_1+a_2+\cdots+a_n}{n}=a.$$

#### 数列极限的性质

回顾关于数列 $\{x_n\}$ 收敛于 $a$ 的定义 2.2.1，为了表达上的方便，通常采用前面已经介绍过的记号"$\forall$"与"$\exists$"，将"对于任意给定的 $\varepsilon>0$"写成"$\forall\varepsilon>0$"，将"可以找到正整数 $N$"（也就是"存在正整数 $N$"）写成"$\exists N$"，将"当 $n>N$ 时"（也就是"对于每一个 $n>N$"）写成"$\forall n>N$"，于是就有下述的符号表述法：

$$\lim_{n\to\infty}x_n=a\iff\forall\varepsilon>0,\ \exists N,\ \forall n>N:\ |x_n-a|<\varepsilon.$$

**定理 2.2.1 (极限的唯一性)** @33

收敛数列的极限必唯一。

本定理证明中用的插项（加一项再减一项）并辅以三角不等式的方法，是一种极为常用而重要的技巧，请读者注意学习和掌握。

**注 (数列的有界性)** @33

对于数列 $\{x_n\}$，如果存在实数 $M$，使数列的所有的项都满足

$$x_n\le M,\quad n=1,2,3,\cdots,$$

则称 $M$ 是数列 $\{x_n\}$ 的**上界**。如果存在实数 $m$，使数列的所有的项都满足

$$m\le x_n,\quad n=1,2,3,\cdots,$$

则称 $m$ 是数列 $\{x_n\}$ 的**下界**。

一个数列 $\{x_n\}$，若既有上界又有下界，则称之为**有界数列**。显然数列 $\{x_n\}$ 有界的一个等价定义是：存在正实数 $X$，使数列的所有项都满足

$$|x_n|\le X,\quad n=1,2,3,\cdots.$$

**定理 2.2.2 (收敛数列的有界性)** @33

收敛数列必有界。

要注意定理 2.2.2 的逆命题并不成立，即有界数列未必收敛，例如 $\{(-1)^n\}$ 是有界数列，但它并不收敛。

**定理 2.2.3 (数列极限的保序性)** @33

设数列 $\{x_n\}$，$\{y_n\}$ 均收敛，若 $\lim\limits_{n\to\infty}x_n=a$，$\lim\limits_{n\to\infty}y_n=b$，且 $a<b$，则存在正整数 $N$，当 $n>N$ 时，成立

$$x_n<y_n.$$

从几何图像看（如图 2.2.2），从某一项开始，$x_n$ 与 $y_n$ 分别落在两个不相交的区间 $\left(\dfrac{3a-b}{2},\dfrac{a+b}{2}\right)$ 与 $\left(\dfrac{a+b}{2},\dfrac{3b-a}{2}\right)$ 中，于是显然成立 $x_n<y_n$。

由定理 2.2.3，可以得到下面的推论：

**推论 (保序性的推论)** @34

（1）若 $\lim\limits_{n\to\infty}y_n=b>0$，则存在正整数 $N$，当 $n>N$ 时，

$$y_n>\frac{b}{2}>0;$$

（2）若 $\lim\limits_{n\to\infty}y_n=b<0$，则存在正整数 $N$，当 $n>N$ 时，

$$y_n<\frac{b}{2}<0.$$

这说明若数列 $\{y_n\}$ 收敛且极限不为 $0$，则当 $n$ 充分大时，$y_n$ 与 $0$ 的距离不能任意小。这一事实在后面讨论极限的四则运算时会用到。

定理 2.2.3 的逆命题同样不成立。如果 $\lim\limits_{n\to\infty}x_n=a$，$\lim\limits_{n\to\infty}y_n=b$，且 $x_n<y_n$ 对 $n>N$ 成立，我们并不能得出 $a<b$ 的结论，这只要看数列 $x_n=\dfrac{1}{n}$ 与 $y_n=\dfrac{2}{n}$ 就可以了。事实上只能有如下结论：

"若 $\lim\limits_{n\to\infty}x_n=a$，$\lim\limits_{n\to\infty}y_n=b$，且 $x_n\le y_n$ 对 $n>N$ 成立，则 $a\le b$。"

**定理 2.2.4 (极限的夹逼性)** @34

若三个数列 $\{x_n\}$，$\{y_n\}$，$\{z_n\}$ 从某项开始成立

$$x_n\le y_n\le z_n,\quad n>N_0,$$

且 $\lim\limits_{n\to\infty}x_n=\lim\limits_{n\to\infty}z_n=a$，则 $\lim\limits_{n\to\infty}y_n=a$。

在应用夹逼性求极限时，$\{y_n\}$ 被看成要求极限的数列，而 $\{x_n\}$，$\{z_n\}$ 往往是通过适当缩小与适当放大而得到的数列。关键在于在适当缩小与适当放大过程中保持 $\{x_n\}$ 与 $\{z_n\}$ 具有相同极限。

**例 2.2.7 (根式差的极限)** @35

求数列 $\{\sqrt{n+1}-\sqrt{n}\}$ 的极限。

解 首先我们有

$$\sqrt{n+1}-\sqrt{n}=\frac{(\sqrt{n+1}-\sqrt{n})(\sqrt{n+1}+\sqrt{n})}{\sqrt{n+1}+\sqrt{n}}=\frac{1}{\sqrt{n+1}+\sqrt{n}}.$$

取 $x_n=0$，$y_n=\sqrt{n+1}-\sqrt{n}$，$z_n=\dfrac{1}{\sqrt{n}}$，则有

$$x_n<y_n<z_n,$$

且 $\lim\limits_{n\to\infty}x_n=\lim\limits_{n\to\infty}z_n=0$。利用极限的夹逼性，得到

$$\lim_{n\to\infty}\left(\sqrt{n+1}-\sqrt{n}\right)=0.$$

**例 2.2.8 (幂和根式的极限)** @35

证明：

$$\lim_{n\to\infty}\left(a_1^n+a_2^n+\cdots+a_p^n\right)^{\frac{1}{n}}=\max_{1\le i\le p}\{a_i\},$$

其中 $a_i\ge 0\ (i=1,2,3,\cdots,p)$。

解 不失一般性，设 $a_1=\max\limits_{1\le i\le p}\{a_i\}$，于是

$$a_1\le\left(a_1^n+a_2^n+\cdots+a_p^n\right)^{\frac{1}{n}}\le a_1\sqrt[n]{p}.$$

因为 $\lim\limits_{n\to\infty}\sqrt[n]{p}=1$，易知 $\lim\limits_{n\to\infty}a_1\sqrt[n]{p}=a_1$（这个结论也可以利用下面定理 2.2.5（1）直接得到），利用极限的夹逼性，得到

$$\lim_{n\to\infty}\left(a_1^n+a_2^n+\cdots+a_p^n\right)^{\frac{1}{n}}=a_1=\max_{1\le i\le p}\{a_i\}.$$

#### 数列极限的四则运算

**定理 2.2.5 (极限的四则运算)** @36

设 $\lim\limits_{n\to\infty}x_n=a$，$\lim\limits_{n\to\infty}y_n=b$，则

（1）$\lim\limits_{n\to\infty}(\alpha x_n+\beta y_n)=\alpha a+\beta b$（$\alpha,\beta$ 是常数）；

（2）$\lim\limits_{n\to\infty}(x_n y_n)=ab$；

（3）$\lim\limits_{n\to\infty}\left(\dfrac{x_n}{y_n}\right)=\dfrac{a}{b}\ (b\ne 0)$。

在上面的证明中，最后所得到的关于 $|(\alpha x_n+\beta y_n)-(\alpha a+\beta b)|$，$|x_n y_n-ab|$ 和 $\left|\dfrac{x_n}{y_n}-\dfrac{a}{b}\right|$ 的不等式都不是小于任意给定的 $\varepsilon>0$，而是小于 $\varepsilon$ 乘上一个常数，如 $(|\alpha|+|\beta|)\varepsilon$，$(X+|b|)\varepsilon$ 和 $\dfrac{2(|a|+|b|)}{b^2}\varepsilon$。请读者思考一下，为什么这样做并不违背数列极限的定义。

**例 2.2.9 (指数分式的极限)** @36

求极限 $\lim\limits_{n\to\infty}\dfrac{5^{n+1}-(-2)^n}{3\cdot 5^n+2\cdot 3^n}$。

解

$$\lim_{n\to\infty}\frac{5^{n+1}-(-2)^n}{3\cdot 5^n+2\cdot 3^n}=\lim_{n\to\infty}\frac{5-\left(\dfrac{-2}{5}\right)^n}{3+2\cdot\left(\dfrac{3}{5}\right)^n}=\frac{5}{3}.$$

**例 2.2.10 (正数开方的极限)** @36

证明：当 $a>0$ 时，$\lim\limits_{n\to\infty}\sqrt[n]{a}=1$。

解 我们已经证明当 $a>1$ 时，$\lim\limits_{n\to\infty}\sqrt[n]{a}=1$。当 $a=1$ 时，结论是平凡的。现考虑 $0<a<1$，这时 $\dfrac{1}{a}>1$，利用极限的四则运算，

$$\lim_{n\to\infty}\sqrt[n]{a}=\lim_{n\to\infty}\frac{1}{\sqrt[n]{\dfrac{1}{a}}}=1.$$

**例 2.2.11 (含根式的乘积极限)** @37

求极限 $\lim\limits_{n\to\infty}n\left(\sqrt{n^2+1}-\sqrt{n^2-1}\right)$。

解

$$\lim_{n\to\infty}n\left(\sqrt{n^2+1}-\sqrt{n^2-1}\right)=\lim_{n\to\infty}\frac{2n}{\sqrt{n^2+1}+\sqrt{n^2-1}}=\lim_{n\to\infty}\frac{2}{\sqrt{1+\dfrac{1}{n^2}}+\sqrt{1-\dfrac{1}{n^2}}}=1.$$

这里用到了本节习题 6 的结论，即若 $x_n\ge 0$，$\lim\limits_{n\to\infty}x_n=a\ge 0$，则 $\lim\limits_{n\to\infty}\sqrt{x_n}=\sqrt{a}$。

值得注意的是数列极限的四则运算只能推广到有限个数列的情况，而不能随意推广到无限个数列或不定个数的数列上去。例如对极限

$$\lim_{n\to\infty}\left(\frac{1}{\sqrt{n^2+1}}+\frac{1}{\sqrt{n^2+2}}+\cdots+\frac{1}{\sqrt{n^2+n}}\right),$$

若将定理 2.2.5 性质（1）随意推广，就会得出极限为 $0$ 的错误结论。事实上，由于

$$\frac{n}{\sqrt{n^2+n}}<\frac{1}{\sqrt{n^2+1}}+\frac{1}{\sqrt{n^2+2}}+\cdots+\frac{1}{\sqrt{n^2+n}}<\frac{n}{\sqrt{n^2+1}},$$

利用极限的夹逼性，就可以得到极限为 $1$。

**例 2.2.12 (几何平均的极限)** @37

设 $a_n>0$，且 $\lim\limits_{n\to\infty}a_n=a$，证明：

$$\lim_{n\to\infty}\sqrt[n]{a_1a_2\cdots a_n}=a.$$

解 当 $a>0$ 时，应用平均值不等式（定理 1.2.2），有

$$\frac{a_1+a_2+\cdots+a_n}{n}\ge\sqrt[n]{a_1a_2\cdots a_n}\ge\frac{n}{\dfrac{1}{a_1}+\dfrac{1}{a_2}+\cdots+\dfrac{1}{a_n}}.$$

将不等式的右端写成 $\dfrac{1}{\dfrac{1}{n}\left(\dfrac{1}{a_1}+\dfrac{1}{a_2}+\cdots+\dfrac{1}{a_n}\right)}$，由 $\lim\limits_{n\to\infty}a_n=a>0$，可知 $\lim\limits_{n\to\infty}\dfrac{1}{a_n}=\dfrac{1}{a}$，由例 2.2.6 和极限的四则运算，即知上面不等式左、右两端的极限都是 $a$。应用极限的夹逼性，便得到

$$\lim_{n\to\infty}\sqrt[n]{a_1a_2\cdots a_n}=a.$$

当 $a=0$ 时，显然有

$$\frac{a_1+a_2+\cdots+a_n}{n}\ge\sqrt[n]{a_1a_2\cdots a_n}>0=a.$$

同样可由极限的夹逼性推出结论成立。

#### 习题（p37–38）

**习题 1** @37

按定义证明下列数列是无穷小量：

(1) $\left\{\dfrac{n+1}{n^{2}+1}\right\}$；

(2) $\left\{(-1)^{n}(0.99)^{n}\right\}$；

(3) $\left\{\dfrac{1}{n}+5^{-n}\right\}$；

(4) $\left\{\dfrac{1+2+3+\cdots+n}{n^{3}}\right\}$；

(5) $\left\{\dfrac{n^{2}}{3^{n}}\right\}$；

(6) $\left\{\dfrac{3^{n}}{n!}\right\}$；

(7) $\left\{\dfrac{n!}{n^{n}}\right\}$；

(8) $\left\{\dfrac{1}{n}-\dfrac{1}{n+1}+\dfrac{1}{n+2}-\cdots+(-1)^{n}\dfrac{1}{2n}\right\}$。

**习题 2** @37

按定义证明下述极限：

(1) $\displaystyle\lim_{n\to\infty}\dfrac{2n^{2}-1}{3n^{2}+2}=\dfrac{2}{3}$；

(2) $\displaystyle\lim_{n\to\infty}\dfrac{\sqrt{n^{2}+n}}{n}=1$；

(3) $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^{2}+n}-n\right)=\dfrac{1}{2}$；

(4) $\displaystyle\lim_{n\to\infty}\sqrt[n]{3n+2}=1$；

(5) $\displaystyle\lim_{n\to\infty}x_{n}=1$，其中$$x_{n}=\begin{cases}\dfrac{n+\sqrt{n}}{n}, & n\ \text{是偶数},\\[2mm] 1-10^{-n}, & n\ \text{是奇数}.\end{cases}$$

**习题 3** @37

举例说明下列关于无穷小量的定义是不正确的：

(1) 对任意给定的 $\varepsilon>0$，存在正整数 $N$，使当 $n>N$ 时成立 $x_{n}<\varepsilon$；

(2) 对任意给定的 $\varepsilon>0$，存在无穷多个 $x_{n}$，使 $|x_{n}|<\varepsilon$。

**习题 4** @37

设 $k$ 是一正整数，证明：$\displaystyle\lim_{n\to\infty}x_{n}=a$ 的充分必要条件是 $\displaystyle\lim_{n\to\infty}x_{n+k}=a$。

**习题 5** @38

设 $\displaystyle\lim_{n\to\infty}x_{2n}=\lim_{n\to\infty}x_{2n+1}=a$，证明：$\displaystyle\lim_{n\to\infty}x_{n}=a$。

**习题 6** @38

设 $x_{n}\geqslant 0$，且 $\displaystyle\lim_{n\to\infty}x_{n}=a\geqslant 0$，证明：$\displaystyle\lim_{n\to\infty}\sqrt{x_{n}}=\sqrt{a}$。

**习题 7** @38

$\{x_{n}\}$ 是无穷小量，$\{y_{n}\}$ 是有界数列，证明 $\{x_{n}y_{n}\}$ 也是无穷小量。

**习题 8** @38

利用夹逼法计算极限：

(1) $\displaystyle\lim_{n\to\infty}\left(1+\dfrac{1}{2}+\dfrac{1}{3}+\cdots+\dfrac{1}{n}\right)^{\frac{1}{n}}$；

(2) $\displaystyle\lim_{n\to\infty}\left(\dfrac{1}{n+\sqrt{1}}+\dfrac{1}{n+\sqrt{2}}+\cdots+\dfrac{1}{n+\sqrt{n}}\right)$；

(3) $\displaystyle\lim_{n\to\infty}\sum_{k=n^{2}}^{(n+1)^{2}}\dfrac{1}{\sqrt{k}}$；

(4) $\displaystyle\lim_{n\to\infty}\dfrac{1\cdot 3\cdot 5\cdots(2n-1)}{2\cdot 4\cdot 6\cdots(2n)}$。

**习题 9** @38

求下列数列的极限：

(1) $\displaystyle\lim_{n\to\infty}\dfrac{3n^{2}+4n-1}{n^{2}+1}$；

(2) $\displaystyle\lim_{n\to\infty}\dfrac{n^{3}+2n^{2}-3n+1}{2n^{3}-n+3}$；

(3) $\displaystyle\lim_{n\to\infty}\dfrac{3^{n}+n^{3}}{3^{n+1}+(n+1)^{3}}$；

(4) $\displaystyle\lim_{n\to\infty}\left(\sqrt[n]{n^{2}+1}-1\right)\sin\dfrac{n\pi}{2}$；

(5) $\displaystyle\lim_{n\to\infty}\sqrt{n}\left(\sqrt{n+1}-\sqrt{n}\right)$；

(6) $\displaystyle\lim_{n\to\infty}\sqrt{n}\left(\sqrt[4]{n^{2}+1}-\sqrt{n+1}\right)$；

(7) $\displaystyle\lim_{n\to\infty}\sqrt[n]{\dfrac{1}{n!}}$；

(8) $\displaystyle\lim_{n\to\infty}\left(1-\dfrac{1}{2^{2}}\right)\left(1-\dfrac{1}{3^{2}}\right)\cdots\left(1-\dfrac{1}{n^{2}}\right)$；

(9) $\displaystyle\lim_{n\to\infty}\sqrt[n]{n\lg n}$；

(10) $\displaystyle\lim_{n\to\infty}\left(\dfrac{1}{2}+\dfrac{3}{2^{2}}+\cdots+\dfrac{2n-1}{2^{n}}\right)$。

### 2.3 无穷大量（p39–43）

**定义 2.3.1 (无穷大量)** @39

按数列收敛定义，$\{n^2\}$、$\{(-2)^n\}$、$\{-10^n\}$ 等数列无疑都是发散的，但它们与 $\{(-1)^n\}$ 之类发散数列有一个根本区别，即当 $n$ 增大时，其各项的绝对值也无限地增大。这样的数列称为**无穷大量**。其严格的分析定义可表述为：

若对于任意给定的 $G>0$，可以找到正整数 $N$，使得当 $n>N$ 时成立$$|x_n|>G,$$则称数列 $\{x_n\}$ 是**无穷大量**，记为$$\lim_{n\to\infty}x_n=\infty.$$

若采用符号表述法，"数列 $\{x_n\}$ 是无穷大量"可表示为：$\forall G>0,\ \exists N,\ \forall n>N:\ |x_n|>G$。与极限定义中 $\varepsilon$ 表示任意给定的很小的正数相类似，这里的 $G$ 表示任意给定的很大的正数。

**定义 (定号无穷大量)** @39

如果无穷大量 $\{x_n\}$ 从某一项开始都是正的（或负的），则称其为**正无穷大量**（或**负无穷大量**），统称为**定号无穷大量**，分别记为$$\lim_{n\to\infty}x_n=+\infty\qquad(\text{或}\ \lim_{n\to\infty}x_n=-\infty).$$

显然，$\{n^2\}$ 是正无穷大量，$\{-10^n\}$ 是负无穷大量，而 $\{(-2)^n\}$ 是（不定号）无穷大量。

**例 2.3.1 ($|q|>1$ 时 $\{q^n\}$ 是无穷大量)** @39

设 $|q|>1$，证明 $\{q^n\}$ 是无穷大量。

**例 2.3.2 (分式数列为正无穷大量)** @40

证明 $\left\{\dfrac{n^2-1}{n+5}\right\}$ 是正无穷大量。

**定理 2.3.1 (无穷大量与无穷小量的关系)** @40

设 $x_n\neq 0$，则 $\{x_n\}$ 是无穷大量的充分必要条件是 $\left\{\dfrac{1}{x_n}\right\}$ 是无穷小量。

**注 (无穷大量的运算)** @40

关于无穷大量的运算，如下的性质是显然的：同号无穷大量之和仍然是该符号的无穷大量，而异号无穷大量之差是无穷大量，其符号与被减无穷大量的符号相同；无穷大量与有界量之和或差仍然是无穷大量；同号无穷大量之积为正无穷大量，而异号无穷大量之积为负无穷大量。

**定理 2.3.2 (无穷大量与有界量之积)** @40

设 $\{x_n\}$ 是无穷大量，若当 $n>N_0$ 时，$|y_n|\geqslant\delta>0$ 成立，则 $\{x_ny_n\}$ 是无穷大量。

**推论 (无穷大量与收敛数列之积、商)** @40

设 $\{x_n\}$ 是无穷大量，$\lim\limits_{n\to\infty}y_n=b\neq 0$，则 $\{x_ny_n\}$ 与 $\left\{\dfrac{x_n}{y_n}\right\}$ 都是无穷大量。

**注 (由上述定理直接得出的极限)** @40

根据上面的讨论与定理，可直接求出下列极限：$$\lim_{n\to\infty}(10^n+\sqrt{n})=+\infty,\qquad \lim_{n\to\infty}\left(n-\lg\frac{1}{n}\right)=+\infty,$$$$\lim_{n\to\infty}\sqrt{n}\arctan n=+\infty,\qquad \lim_{n\to\infty}\frac{n}{\sin n}=\infty.$$

**例 2.3.3 (有理式的极限)** @41

讨论极限$$\lim_{n\to\infty}\frac{a_0n^k+a_1n^{k-1}+\cdots+a_{k-1}n+a_k}{b_0n^l+b_1n^{l-1}+\cdots+b_{l-1}n+b_l},$$其中 $k,l$ 为正整数，$a_0\neq 0$，$b_0\neq 0$。由于$$\lim_{n\to\infty}\frac{a_0+\dfrac{a_1}{n}+\cdots+\dfrac{a_{k-1}}{n^{k-1}}+\dfrac{a_k}{n^k}}{b_0+\dfrac{b_1}{n}+\cdots+\dfrac{b_{l-1}}{n^{l-1}}+\dfrac{b_l}{n^l}}=\frac{a_0}{b_0}\neq 0,$$可以得到$$\lim_{n\to\infty}\frac{a_0n^k+a_1n^{k-1}+\cdots+a_{k-1}n+a_k}{b_0n^l+b_1n^{l-1}+\cdots+b_{l-1}n+b_l}= \begin{cases} 0, & k<l,\\[1mm] \dfrac{a_0}{b_0}, & k=l,\\[2mm] \infty, & k>l. \end{cases}$$

**定义 (待定型)** @41

例 2.3.3 是无穷大量与无穷大量的商的极限问题，对于 $k$ 与 $l$ 的不同情况，得出了截然不同的结果。事实上，若分别以 $+\infty$、$-\infty$、$\infty$、$0$ 表示正无穷大量、负无穷大量、无穷大量与无穷小量，则很容易举出例子说明，如 $\infty\pm\infty$、$(+\infty)-(+\infty)$、$(+\infty)+(-\infty)$、$0\cdot\infty$、$\dfrac{0}{0}$、$\dfrac{\infty}{\infty}$ 等极限，其结果可以是无穷小量，或非零极限，或无穷大量，也可以没有极限。我们称这种类型的极限为**待定型**。

实际上，前面已接触过不少求待定型极限的问题。如 $\lim\limits_{n\to\infty}n\left(\sqrt{n+1}-\sqrt{n}\right)$ 就是 $0\cdot\infty$ 待定型；当 $\lim\limits_{n\to\infty}a_n=a\neq 0$ 时，$\lim\limits_{n\to\infty}\dfrac{a_1+a_2+\cdots+a_n}{n}$ 就是 $\dfrac{\infty}{\infty}$ 待定型。

**定义 2.3.2 (单调数列)** @41

如果数列 $\{x_n\}$ 满足$$x_n\leqslant x_{n+1},\qquad n=1,2,3,\cdots,$$则称 $\{x_n\}$ 为**单调增加数列**；若进一步满足$$x_n<x_{n+1},\qquad n=1,2,3,\cdots,$$则称 $\{x_n\}$ 为**严格单调增加数列**。

可以类似地定义单调减少数列和严格单调减少数列。因为数列前面有限项的变化不会影响它的收敛性，所以下面谈到单调数列的场合，都可以将"从某一项开始为单调的数列"统统包括在内。

**定理 2.3.3 (Stolz 定理)** @42

设 $\{y_n\}$ 是严格单调增加的正无穷大量，且$$\lim_{n\to\infty}\frac{x_n-x_{n-1}}{y_n-y_{n-1}}=a\qquad(a\ \text{可以为有限量},\ +\infty\ \text{与}\ -\infty),$$则$$\lim_{n\to\infty}\frac{x_n}{y_n}=a.$$

**注 (Stolz 定理与例 2.2.6)** @43

在例 2.2.6 中证明过，若 $\lim\limits_{n\to\infty}a_n=a$，则 $\lim\limits_{n\to\infty}\dfrac{a_1+a_2+\cdots+a_n}{n}=a$。这只要在 Stolz 定理中令 $x_n=a_1+a_2+\cdots+a_n$，$y_n=n$ 即可直接得到。

**例 2.3.4 (幂和的极限)** @43

求极限$$\lim_{n\to\infty}\frac{1^k+2^k+\cdots+n^k}{n^{k+1}}\qquad(k\ \text{为正整数}).$$

解 令 $x_n=1^k+2^k+\cdots+n^k$，$y_n=n^{k+1}$，由 Stolz 定理得到$$\lim_{n\to\infty}\frac{1^k+2^k+\cdots+n^k}{n^{k+1}}=\frac{1}{k+1}.$$

**例 2.3.5 (加权平均的极限)** @43

设 $\lim\limits_{n\to\infty}a_n=a$，求极限$$\lim_{n\to\infty}\frac{a_1+2a_2+\cdots+na_n}{n^2}.$$

解 令 $x_n=a_1+2a_2+\cdots+na_n$，$y_n=n^2$，由 Stolz 定理得到$$\lim_{n\to\infty}\frac{a_1+2a_2+\cdots+na_n}{n^2}=\frac{a}{2}.$$

#### 习题（p43–44）

**习题 1** @43

按定义证明下述数列为无穷大量：

(1) $\left\{\dfrac{n^{2}+1}{2n+1}\right\}$；

(2) $\left\{\log_{a}\left(\dfrac{1}{n}\right)\right\}\quad(a>1)$；

(3) $\{n-\arctan n\}$；

(4) $\left\{\dfrac{1}{\sqrt{n+1}}+\dfrac{1}{\sqrt{n+2}}+\cdots+\dfrac{1}{\sqrt{2n}}\right\}$。

**习题 2** @43

(1) 设 $\displaystyle\lim_{n\to\infty}a_{n}=+\infty$（或 $-\infty$），按定义证明：$$\lim_{n\to\infty}\frac{a_{1}+a_{2}+\cdots+a_{n}}{n}=+\infty\quad(\text{或}\ -\infty);$$

(2) 设 $a_{n}>0$，$\displaystyle\lim_{n\to\infty}a_{n}=0$，利用 (1) 证明：$$\lim_{n\to\infty}(a_{1}a_{2}\cdots a_{n})^{\frac{1}{n}}=0.$$

**习题 3** @44

证明：

(1) 设 $\{x_{n}\}$ 是无穷大量，$|y_{n}|\geqslant\delta>0$，则 $\{x_{n}y_{n}\}$ 是无穷大量；

(2) 设 $\{x_{n}\}$ 是无穷大量，$\displaystyle\lim_{n\to\infty}y_{n}=b\neq 0$，则 $\{x_{n}y_{n}\}$ 与 $\left\{\dfrac{x_{n}}{y_{n}}\right\}$ 都是无穷大量。

**习题 4** @44

(1) 利用 Stolz 定理，证明：$$\lim_{n\to\infty}\frac{1^{2}+3^{2}+5^{2}+\cdots+(2n+1)^{2}}{n^{3}}=\frac{4}{3};$$

(2) 求极限$$\lim_{n\to\infty}n\left[\frac{1^{2}+3^{2}+5^{2}+\cdots+(2n+1)^{2}}{n^{3}}-\frac{4}{3}\right].$$

**习题 5** @44

利用 Stolz 定理，证明：

(1) $\displaystyle\lim_{n\to\infty}\frac{\log_{a}n}{n}=0\quad(a>1)$；

(2) $\displaystyle\lim_{n\to\infty}\frac{n^{k}}{a^{n}}=0\quad(a>1,\ k\ \text{是正整数})$。

**习题 6** @44

(1) 在 Stolz 定理中，若 $\displaystyle\lim_{n\to\infty}\frac{x_{n}-x_{n-1}}{y_{n}-y_{n-1}}=\infty$，能否得出 $\displaystyle\lim_{n\to\infty}\frac{x_{n}}{y_{n}}=\infty$ 的结论？

(2) 在 Stolz 定理中，若 $\displaystyle\lim_{n\to\infty}\frac{x_{n}-x_{n-1}}{y_{n}-y_{n-1}}$ 不存在，能否得出 $\displaystyle\lim_{n\to\infty}\frac{x_{n}}{y_{n}}$ 不存在的结论？

**习题 7** @44

设 $0<\lambda<1$，$\displaystyle\lim_{n\to\infty}a_{n}=a$，证明$$\lim_{n\to\infty}\left(a_{n}+\lambda a_{n-1}+\lambda^{2}a_{n-2}+\cdots+\lambda^{n}a_{0}\right)=\frac{a}{1-\lambda}.$$

**习题 8** @44

设 $A_{n}=\sum\limits_{k=1}^{n}a_{k}$，当 $n\to\infty$ 时有极限。$\{p_{n}\}$ 为单调递增的正数数列，且 $p_{n}\to+\infty\ (n\to\infty)$。证明：$$\lim_{n\to\infty}\frac{p_{1}a_{1}+p_{2}a_{2}+\cdots+p_{n}a_{n}}{p_{n}}=0.$$

### 2.4 收敛准则（p44–59）

**定理 2.4.1 (单调有界数列收敛定理)** @45

数列 $\{x_n\}$ 单调增加且有上界（或单调减少且有下界），则 $\{x_n\}$ 必定收敛；且

- 若 $\{x_n\}$ 单调增加，则 $\lim\limits_{n\to\infty}x_n=\sup\{x_n\}$；- 若 $\{x_n\}$ 单调减少，则 $\lim\limits_{n\to\infty}x_n=\inf\{x_n\}$。

**例 2.4.1 (分式递推数列的极限)** @45

设 $x_1>0$，$x_{n+1}=1+\dfrac{x_n}{1+x_n}$，$n=1,2,3,\cdots$。证明数列 $\{x_n\}$ 收敛，并求它的极限。

解：当 $n\geq 2$ 时 $1<x_n<2$，且

$$x_{n+1}-x_n=\frac{x_n-x_{n-1}}{(1+x_n)(1+x_{n-1})},$$

故对一切 $n\geq 2$，$x_{n+1}-x_n$ 与 $x_2-x_1$ 同号，$\{x_n\}$ 单调。设 $\lim\limits_{n\to\infty}x_n=a$，在递推式两边取极限得 $a=1+\dfrac{a}{1+a}$，即 $a^2-a-1=0$。由 $x_n>1$ 舍去负根，得

$$\lim_{n\to\infty}x_n=\frac{1+\sqrt{5}}{2}.$$

**例 2.4.2 (二次递推数列的极限)** @45

设 $0<x_1<1$，$x_{n+1}=x_n(1-x_n)$，$n=1,2,3,\cdots$。证明 $\{x_n\}$ 收敛，并求它的极限。

解：对一切 $n$ 有 $0<x_n<1$，且 $x_{n+1}-x_n=-x_n^2<0$，故 $\{x_n\}$ 单调减少有下界。设极限为 $a$，由 $a=a(1-a)$ 得 $a=0$，即 $\lim\limits_{n\to\infty}x_n=0$。

进一步用 Stolz 定理（定理 2.3.3）可得

$$\lim_{n\to\infty}(nx_n)=\lim_{n\to\infty}\frac{n}{\frac{1}{x_n}}=\lim_{n\to\infty}\frac{1}{\frac{1}{x_{n+1}}-\frac{1}{x_n}}=\lim_{n\to\infty}\frac{x_n x_{n+1}}{x_n-x_{n+1}}=\lim_{n\to\infty}\frac{x_n^2(1-x_n)}{x_n^2}=1,$$

即 $x_n$ 与 $\dfrac{1}{n}$ 是等价无穷小。

**例 2.4.3 (根式递推数列的极限)** @46

设 $x_1=\sqrt{2}$，$x_{n+1}=\sqrt{3+2x_n}$，$n=1,2,3,\cdots$。证明数列 $\{x_n\}$ 收敛，并求它的极限。

解：由归纳法可得对一切 $n$，$0<x_n<3$；又

$$x_{n+1}-x_n=\sqrt{3+2x_n}-x_n=\frac{(3-x_n)(1+x_n)}{\sqrt{3+2x_n}+x_n}>0,$$

故 $\{x_n\}$ 单调增加且有上界 $3$，因而收敛。设极限为 $a$，由 $a=\sqrt{3+2a}$ 解得 $a=3$，即 $\lim\limits_{n\to\infty}x_n=3$。

**例 2.4.4 (Fibonacci 数列与兔群增长率)** @46

设一对刚出生的小兔经过两个季度到达成熟期，此后每对成熟的兔子每季度产一对小兔，不考虑死亡。记 $a_n$ 为第 $n$ 季度兔对总数，则 $a_1=1$，$a_2=1$，$a_3=2$，$a_4=3$，$a_5=5,\cdots$，数列 $\{a_n\}$ 称为 **Fibonacci 数列**，满足

$$a_{n+1}=a_n+a_{n-1},\quad n=2,3,4,\cdots$$

令 $b_n=\dfrac{a_{n+1}}{a_n}$，则 $b_n-1$ 表示第 $n+1$ 季度的增长率，且

$$b_n=1+\frac{1}{b_{n-1}},\quad b_n>0.$$

结论：$\{b_n\}$ 本身不单调，但

$$b_{2k-1}\in\left(0,\frac{\sqrt{5}+1}{2}\right),\qquad b_{2k}\in\left(\frac{\sqrt{5}+1}{2},+\infty\right),\quad k=1,2,3,\cdots$$

且 $\{b_{2k}\}$ 单调减少有下界、$\{b_{2k+1}\}$ 单调增加有上界，故都收敛；两极限 $a,b$ 满足同一方程 $x=\dfrac{1+2x}{1+x}$，从而 $a=b=\dfrac{1+\sqrt{5}}{2}$。即经过较长时间后，兔群逐季增长率趋于

$$\frac{1+\sqrt{5}}{2}-1\approx 0.618.$$

**例 2.4.5 (内接正多边形数列收敛)** @48

证明数列 $\left\{n\sin\dfrac{180^{\circ}}{n}\right\}$ 收敛。

证：令 $t=\dfrac{180^{\circ}}{n(n+1)}$，当 $n\geq 3$ 时 $nt\leq 45^{\circ}$，可证

$$\sin(n+1)t\leq\frac{n+1}{n}\sin nt,$$

于是 $L_n=n\sin\dfrac{180^{\circ}}{n}$ 单调增加；又单位圆内接正 $n$ 边形面积 $S_n=n\sin\dfrac{180^{\circ}}{n}\cos\dfrac{180^{\circ}}{n}<4$，故

$$L_n<\frac{4}{\cos\frac{180^{\circ}}{n}}\leq\frac{4}{\cos 60^{\circ}}=8,$$

即 $\{L_n\}$ 有上界。由定理 2.4.1，$\{L_n\}$ 收敛，其极限记为 $\pi$：

$$\lim_{n\to\infty}n\sin\frac{180^{\circ}}{n}=\pi.$$

**注 (弧度制与圆周率)** @49

有了 $\pi$ 的定义即可定义弧度制：把半个圆周所对的圆心角（即 $180^{\circ}$）的弧度定义为 $\pi$，其余角度按比例得到。对单位圆，一个圆心角的弧度恰好等于它所对圆弧的长度。由

$$\lim_{n\to\infty}S_n=\lim_{n\to\infty}n\sin\frac{180^{\circ}}{n}\cos\frac{180^{\circ}}{n}=\pi$$

可知单位圆一个扇形的面积等于其顶角弧度的一半。在弧度制下例 2.4.5 的极限式可写成

$$\lim_{n\to\infty}\frac{\sin(\pi/n)}{\pi/n}=1.$$

**例 2.4.6 (数 $\mathrm{e}$ 的定义)** @49

证明：数列 $\left\{\left(1+\dfrac{1}{n}\right)^n\right\}$ 单调增加，$\left\{\left(1+\dfrac{1}{n}\right)^{n+1}\right\}$ 单调减少，两者收敛于同一极限。

证：记 $x_n=\left(1+\dfrac{1}{n}\right)^n$，$y_n=\left(1+\dfrac{1}{n}\right)^{n+1}$。利用平均值不等式 $\sqrt[n]{a_1a_2\cdots a_n}\leq\dfrac{a_1+a_2+\cdots+a_n}{n}$ $(a_k>0)$ 可得

$$x_n=\left(1+\frac{1}{n}\right)^n\cdot 1\leq\left[\frac{n\left(1+\frac{1}{n}\right)+1}{n+1}\right]^{n+1}=x_{n+1},$$

$$\frac{1}{y_n}=\left(\frac{n}{n+1}\right)^{n+1}\cdot 1\leq\left[\frac{(n+1)\frac{n}{n+1}+1}{n+2}\right]^{n+2}=\frac{1}{y_{n+1}},$$

故 $\{x_n\}$ 单调增加、$\{y_n\}$ 单调减少，且 $2=x_1\leq x_n<y_n\leq y_1=4$，两者都收敛。又 $y_n=x_n\left(1+\dfrac{1}{n}\right)$，故极限相同，记为 $\mathrm{e}$：

$$\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n=\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^{n+1}=\mathrm{e}=2.718\,281\,828\,459\cdots$$

$\mathrm{e}$ 是无理数；以 $\mathrm{e}$ 为底的对数称为自然对数，记为 $\ln x\ (=\log_{\mathrm{e}}x)$。

**例 2.4.7 ($p$ 级数型数列)** @50

设 $a_n=1+\dfrac{1}{2^p}+\dfrac{1}{3^p}+\cdots+\dfrac{1}{n^p}$ $(p>0)$。则当 $p>1$ 时数列 $\{a_n\}$ 收敛；当 $0<p\leq 1$ 时 $\{a_n\}$ 是正无穷大量。

证：$\{a_n\}$ 单调增加，收敛与否取决于是否有界。当 $p>1$ 时记 $\dfrac{1}{2^{p-1}}=r$，则 $0<r<1$，按 $2^k$ 分段放缩得

$$\frac{1}{2^{kp}}+\frac{1}{(2^k+1)^p}+\cdots+\frac{1}{(2^{k+1}-1)^p}<\frac{2^k}{2^{kp}}=r^k,$$

从而 $a_n\leq a_{2^{m}-1}<1+r+r^2+\cdots+r^{m-1}<\dfrac{1}{1-r}$，故收敛。

当 $p\leq 1$ 时按 $2^k$ 分段有

$$\frac{1}{(2^k+1)^p}+\frac{1}{(2^k+2)^p}+\cdots+\frac{1}{(2^{k+1})^p}>\frac{2^k}{2^{k+1}}=\frac{1}{2},$$

故 $a_{2^n}\geq 1+\dfrac{n}{2}$，$\{a_{2^n}\}$ 是正无穷大量；又 $\{a_n\}$ 单调增加，故 $\{a_n\}$ 是正无穷大量。

特别当 $p=1$ 时，$a_n=1+\dfrac{1}{2}+\dfrac{1}{3}+\cdots+\dfrac{1}{n}$ 是无穷大量。

**例 2.4.8 (Euler 常数)** @50

记 $b_n=1+\dfrac{1}{2}+\dfrac{1}{3}+\cdots+\dfrac{1}{n}-\ln n$，证明数列 $\{b_n\}$ 收敛。

证：由例 2.4.6 得 $\left(1+\dfrac{1}{n}\right)^n<\mathrm{e}<\left(1+\dfrac{1}{n}\right)^{n+1}$，即

$$\frac{1}{n+1}<\ln\frac{n+1}{n}<\frac{1}{n}.$$

于是

$$b_{n+1}-b_n=\frac{1}{n+1}-\ln\frac{n+1}{n}<0,$$

$$b_n=1+\frac{1}{2}+\cdots+\frac{1}{n}-\ln n>\ln\frac{2}{1}+\ln\frac{3}{2}+\cdots+\ln\frac{n+1}{n}-\ln n=\ln(n+1)-\ln n>0,$$

故 $\{b_n\}$ 单调减少有下界，从而收敛。其极限

$$\gamma=\lim_{n\to\infty}b_n=0.577\,215\,664\,90\cdots$$

称为 **Euler 常数**。

**例 2.4.9 (调和级数部分和的极限)** @51

证明 $\lim\limits_{n\to\infty}\left(\dfrac{1}{n+1}+\dfrac{1}{n+2}+\cdots+\dfrac{1}{2n}\right)=\ln 2$。

证：记 $c_n=\dfrac{1}{n+1}+\dfrac{1}{n+2}+\cdots+\dfrac{1}{2n}$，由例 2.4.8 有

$$c_n=b_{2n}-b_n+\ln(2n)-\ln n=b_{2n}-b_n+\ln 2.$$

由 $\lim\limits_{n\to\infty}b_n=\gamma$ 知 $\lim\limits_{n\to\infty}b_{2n}=\gamma$，故 $\lim\limits_{n\to\infty}c_n=\ln 2$。

**例 2.4.10 (交错调和级数的极限)** @51

证明 $\lim\limits_{n\to\infty}\left[1-\dfrac{1}{2}+\dfrac{1}{3}-\cdots+(-1)^{n+1}\dfrac{1}{n}\right]=\ln 2$。

证：记 $d_n=1-\dfrac{1}{2}+\dfrac{1}{3}-\cdots+(-1)^{n+1}\dfrac{1}{n}$。由例 2.4.8 有 $b_n\to\gamma$，$b_{2n}\to\gamma$ $(n\to\infty)$。将 $b_{2n}$ 的第 $2k$ 项与 $b_n$ 的第 $k$ 项对应相减，得

$$b_{2n}-b_n=1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\cdots+\frac{1}{2n-1}-\frac{1}{2n}-\ln 2=d_{2n}-\ln 2\to 0\quad (n\to\infty).$$

又 $d_{2n+1}=d_{2n}+\dfrac{1}{2n+1}$ 且 $\lim\limits_{n\to\infty}\dfrac{1}{2n+1}=0$，故 $\lim\limits_{n\to\infty}d_n=\ln 2$。

**定义 2.4.1 (闭区间套)** @52

如果一列闭区间 $\{[a_n,b_n]\}$ 满足条件

1. $[a_{n+1},b_{n+1}]\subset[a_n,b_n]$，$n=1,2,3,\cdots$；2. $\lim\limits_{n\to\infty}(b_n-a_n)=0$，

则称这列闭区间形成一个 **闭区间套**。

**定理 2.4.2 (闭区间套定理)** @52

如果 $\{[a_n,b_n]\}$ 形成一个闭区间套，则存在**惟一**的实数 $\xi$ 属于所有的闭区间 $[a_n,b_n]$，且

$$\xi=\lim_{n\to\infty}a_n=\lim_{n\to\infty}b_n.$$

注：若把闭区间套改为开区间套，则 $\{a_n\}$、$\{b_n\}$ 仍收敛于同一极限 $\xi$，但 $\xi$ 可能不属于任何一个开区间 $(a_n,b_n)$。

**定理 2.4.3 (实数集是不可列集)** @52

实数集 $\mathbf{R}$ 是不可列集。

**定义 2.4.2 (子列)** @53

设 $\{x_n\}$ 是一个数列，而

$$n_1<n_2<\cdots<n_k<n_{k+1}<\cdots$$

是一列严格单调增加的正整数，则数列 $x_{n_1},x_{n_2},\cdots,x_{n_k},\cdots$ 称为数列 $\{x_n\}$ 的 **子列**，记为 $\{x_{n_k}\}$。子列下标满足

$$n_k\geq k,\quad k\in\mathbf{N}^{+};\qquad n_j\geq n_k,\quad j\geq k,\ j,k\in\mathbf{N}^{+}.$$

**定理 2.4.4 (子列的收敛性)** @53

若数列 $\{x_n\}$ 收敛于 $a$，则它的任何子列 $\{x_{n_k}\}$ 也收敛于 $a$，即

$$\lim_{n\to\infty}x_n=a\ \Longrightarrow\ \lim_{k\to\infty}x_{n_k}=a.$$

**推论 (用子列判定发散)** @53

若存在数列 $\{x_n\}$ 的两个子列 $\left\{x_{n_k}^{(1)}\right\}$ 与 $\left\{x_{n_k}^{(2)}\right\}$ 分别收敛于不同的极限，则数列 $\{x_n\}$ 必定发散。

**例 2.4.11 (正弦数列发散)** @53

数列 $\left\{\sin\dfrac{n\pi}{4}\right\}$ 发散。

证：取 $n_k^{(1)}=4k$，$n_k^{(2)}=8k+2$，则子列 $\left\{x_{n_k}^{(1)}\right\}$ 收敛于 $0$，子列 $\left\{x_{n_k}^{(2)}\right\}$ 收敛于 $1$，由上述推论知 $\{x_n\}$ 发散。

**定理 2.4.5 (Bolzano–Weierstrass 定理)** @53

有界数列必有收敛子列。

**定理 2.4.6 (无界数列的子列)** @54

若 $\{x_n\}$ 是一个无界数列，则存在子列 $\{x_{n_k}\}$，使得

$$\lim_{k\to\infty}x_{n_k}=\infty.$$

**定义 2.4.3 (基本数列)** @55

如果数列 $\{x_n\}$ 具有以下特性：对于任意给定的 $\varepsilon>0$，存在正整数 $N$，使得当 $n,m>N$ 时成立

$$|x_n-x_m|<\varepsilon,$$

则称数列 $\{x_n\}$ 是一个 **基本数列**。

**例 2.4.12 (平方倒数和是基本列)** @55

设 $x_n=1+\dfrac{1}{2^2}+\dfrac{1}{3^2}+\cdots+\dfrac{1}{n^2}$，则 $\{x_n\}$ 是一个基本数列。

证：对任意正整数 $n$ 与 $m$，不妨设 $m>n$，则

$$x_m-x_n=\frac{1}{(n+1)^2}+\frac{1}{(n+2)^2}+\cdots+\frac{1}{m^2}<\frac{1}{n(n+1)}+\frac{1}{(n+1)(n+2)}+\cdots+\frac{1}{(m-1)m}$$

$$=\left(\frac{1}{n}-\frac{1}{n+1}\right)+\left(\frac{1}{n+1}-\frac{1}{n+2}\right)+\cdots+\left(\frac{1}{m-1}-\frac{1}{m}\right)=\frac{1}{n}-\frac{1}{m}<\frac{1}{n}.$$

对任意给定的 $\varepsilon>0$，取 $N=\left[\dfrac{1}{\varepsilon}\right]$，当 $m>n>N$ 时 $|x_m-x_n|<\varepsilon$。

**例 2.4.13 (调和级数不是基本列)** @55

设 $x_n=1+\dfrac{1}{2}+\dfrac{1}{3}+\cdots+\dfrac{1}{n}$，则 $\{x_n\}$ 不是基本数列。

证：对任意正整数 $n$ 有

$$x_{2n}-x_n=\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}>n\cdot\frac{1}{2n}=\frac{1}{2}.$$

取 $\varepsilon_0=\dfrac{1}{2}$，无论 $N$ 多大，总存在 $n>N$、$m=2n>N$ 使 $|x_m-x_n|>\varepsilon_0$，故 $\{x_n\}$ 不是基本数列。

**定理 2.4.7 (Cauchy 收敛原理)** @55

数列 $\{x_n\}$ 收敛的充分必要条件是：$\{x_n\}$ 是基本数列。

**注 (实数系的完备性)** @56

由 Cauchy 收敛原理，由实数构成的基本数列必存在实数极限，这一性质称为 **实数系的完备性**。有理数集不具有完备性：例如 $\left\{\left(1+\dfrac{1}{n}\right)^n\right\}$ 是由有理数构成的基本数列，其极限 $\mathrm{e}$ 不是有理数。

**例 2.4.14 (压缩性条件)** @56

设数列 $\{x_n\}$ 满足

$$|x_{n+1}-x_n|\leq k|x_n-x_{n-1}|,\quad 0<k<1,\ n=2,3,\cdots,$$

则 $\{x_n\}$ 收敛。

证：只需证明 $\{x_n\}$ 是基本数列。对一切 $n$ 有 $|x_{n+1}-x_n|\leq k^{n-1}|x_2-x_1|$。设 $m>n$，则

$$|x_m-x_n|\leq\sum_{j=n}^{m-1}|x_{j+1}-x_j|\leq\frac{k^{n-1}}{1-k}|x_2-x_1|\to 0\quad(n\to\infty),$$

故 $\{x_n\}$ 是基本数列，从而收敛。

**定理 2.4.8 (实数系基本定理的等价性)** @57

实数系的完备性等价于实数系的连续性。

注：本节依次证明的五个定理——确界存在定理、单调有界数列收敛定理、闭区间套定理、Bolzano–Weierstrass 定理、Cauchy 收敛原理——是相互等价的，推理链为

$$\text{确界存在定理}\Rightarrow\text{单调有界数列收敛定理}\Rightarrow\text{闭区间套定理}\Rightarrow\text{Bolzano–Weierstrass 定理}\Rightarrow\text{Cauchy 收敛原理},$$

而完备性又可推出连续性（Cauchy 收敛原理 $\Rightarrow$ 闭区间套定理 $\Rightarrow$ 确界存在定理），故其中任何一个都可称为实数系的基本定理。

#### 习题（p58–59）

**习题 1** @58

利用 $\displaystyle\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^{n}=\mathrm{e}$ 求下列数列的极限：

(1) $\displaystyle\lim_{n\to\infty}\left(1-\dfrac{1}{n}\right)^{n}$；

(2) $\displaystyle\lim_{n\to\infty}\left(1+\dfrac{1}{n+1}\right)^{n}$；

(3) $\displaystyle\lim_{n\to\infty}\left(1+\dfrac{1}{2n}\right)^{n}$；

(4) $\displaystyle\lim_{n\to\infty}\left(1+\dfrac{1}{n^{2}}\right)^{n}$；

(5) $\displaystyle\lim_{n\to\infty}\left(1+\dfrac{1}{n}-\dfrac{1}{n^{2}}\right)^{n}$。

**习题 2** @58

利用单调有界数列必定收敛的性质，证明下述数列收敛，并求出极限：

(1) $x_{1}=\sqrt{2},\ x_{n+1}=\sqrt{2+x_{n}},\ n=1,2,3,\cdots$；

(2) $x_{1}=\sqrt{2},\ x_{n+1}=\sqrt{2x_{n}},\ n=1,2,3,\cdots$；

(3) $x_{1}=\sqrt{2},\ x_{n+1}=\dfrac{-1}{2+x_{n}},\ n=1,2,3,\cdots$；

(4) $x_{1}=1,\ x_{n+1}=\sqrt{4+3x_{n}},\ n=1,2,3,\cdots$；

(5) $0<x_{1}<1,\ x_{n+1}=1-\sqrt{1-x_{n}},\ n=1,2,3,\cdots$；

(6) $0<x_{1}<1,\ x_{n+1}=x_{n}(2-x_{n}),\ n=1,2,3,\cdots$。

**习题 3** @58

利用递推公式与单调有界数列的性质，证明：

(1) $\displaystyle\lim_{n\to\infty}\frac{2}{3}\cdot\frac{3}{5}\cdot\frac{4}{7}\cdot\cdots\cdot\frac{n+1}{2n+1}=0$；

(2) $\displaystyle\lim_{n\to\infty}\frac{a^{n}}{n!}=0\quad(a>1)$；

(3) $\displaystyle\lim_{n\to\infty}\frac{n!}{n^{n}}=0$。

**习题 4** @59

设 $x_{n+1}=\dfrac{1}{2}\left(x_{n}+\dfrac{2}{x_{n}}\right)$，$n=1,2,3,\cdots$，分 $x_{1}=1$ 与 $x_{1}=-2$ 两种情况求 $\displaystyle\lim_{n\to\infty}x_{n}$。

**习题 5** @59

设 $x_{1}=a$，$x_{2}=b$，$x_{n+2}=\dfrac{x_{n+1}+x_{n}}{2}\ (n=1,2,3,\cdots)$，求 $\displaystyle\lim_{n\to\infty}x_{n}$。

**习题 6** @59

给定 $0<a<b$，令 $x_{1}=a$，$y_{1}=b$。

(1) 若 $x_{n+1}=\sqrt{x_{n}y_{n}}$，$y_{n+1}=\dfrac{x_{n}+y_{n}}{2}\ (n=1,2,3,\cdots)$，证明 $\{x_{n}\},\{y_{n}\}$ 收敛，且 $\displaystyle\lim_{n\to\infty}x_{n}=\lim_{n\to\infty}y_{n}$。这个公共极限称为 $a$ 与 $b$ 的算术几何平均；

(2) 若 $x_{n+1}=\dfrac{x_{n}+y_{n}}{2}$，$y_{n+1}=\dfrac{2x_{n}y_{n}}{x_{n}+y_{n}}\ (n=1,2,3,\cdots)$，证明 $\{x_{n}\},\{y_{n}\}$ 收敛，且 $\displaystyle\lim_{n\to\infty}x_{n}=\lim_{n\to\infty}y_{n}$。这个公共极限称为 $a$ 与 $b$ 的算术调和平均。

**习题 7** @59

设 $x_{1}=\sqrt{2}$，$x_{n+1}=\dfrac{1}{2+x_{n}}\ (n=1,2,3,\cdots)$，证明数列 $\{x_{n}\}$ 收敛，并求极限 $\displaystyle\lim_{n\to\infty}x_{n}$。

**习题 8** @59

设 $\{x_{n}\}$ 是一单调数列，证明 $\displaystyle\lim_{n\to\infty}x_{n}=a$ 的充分必要条件是：存在 $\{x_{n}\}$ 的子列 $\{x_{n_{k}}\}$ 满足 $\displaystyle\lim_{k\to\infty}x_{n_{k}}=a$。

**习题 9** @59

证明：若有界数列 $\{x_{n}\}$ 不收敛，则必存在两个子列 $\{x_{n_{k}}^{(1)}\}$ 与 $\{x_{n_{k}}^{(2)}\}$ 收敛于不同的极限，即 $\displaystyle\lim_{k\to\infty}x_{n_{k}}^{(1)}=a$，$\displaystyle\lim_{k\to\infty}x_{n_{k}}^{(2)}=b$，$a\neq b$。

**习题 10** @59

证明：若数列 $\{x_{n}\}$ 无界，但非无穷大量，则必存在两个子列 $\{x_{n_{k}}^{(1)}\}$ 与 $\{x_{n_{k}}^{(2)}\}$，其中 $\{x_{n_{k}}^{(1)}\}$ 是无穷大量，$\{x_{n_{k}}^{(2)}\}$ 是收敛子列。

**习题 11** @59

设 $S$ 是非空有上界的数集，$\sup S=a\notin S$。证明在数集 $S$ 中可取出严格单调增加的数列 $\{x_{n}\}$，使得 $\displaystyle\lim_{n\to\infty}x_{n}=a$。

**习题 12** @59

设 $\{(a_{n},b_{n})\}$ 是一列开区间，满足条件：

(1) $a_{1}<a_{2}<\cdots<a_{n}<\cdots<b_{n}<\cdots<b_{2}<b_{1}$；

(2) $\displaystyle\lim_{n\to\infty}(b_{n}-a_{n})=0$。

证明：存在惟一的实数 $\xi$ 属于所有的开区间 $(a_{n},b_{n})$，且 $\xi=\displaystyle\lim_{n\to\infty}a_{n}=\lim_{n\to\infty}b_{n}$。

**习题 13** @59

利用 Cauchy 收敛原理证明下述数列收敛：

(1) $x_{n}=a_{0}+a_{1}q+a_{2}q^{2}+\cdots+a_{n}q^{n}\quad(|q|<1,\ |a_{k}|\leqslant M)$；

(2) $x_{n}=1-\dfrac{1}{2}+\dfrac{1}{3}-\cdots+(-1)^{n+1}\dfrac{1}{n}$。

**习题 14** @59

(1) 设数列 $\{x_{n}\}$ 满足条件 $\displaystyle\lim_{n\to\infty}|x_{n+1}-x_{n}|=0$，问 $\{x_{n}\}$ 是否一定是基本数列；

(2) 设数列 $\{x_{n}\}$ 满足条件 $|x_{n+1}-x_{n}|<\dfrac{1}{2^{n}}\ (n=1,2,3,\cdots)$，证明 $\{x_{n}\}$ 是基本数列。

**习题 15** @59

对于数列 $\{x_{n}\}$ 构造数集 $A_{k}$：$$A_{k}=\{x_{n}\mid n\geqslant k\}=\{x_{k},x_{k+1},\cdots\}.$$记 $\operatorname{diam}A_{k}=\sup\{|x_{n}-x_{m}|,\ x_{n}\in A_{k},\ x_{m}\in A_{k}\}$，证明数列 $\{x_{n}\}$ 收敛的充分必要条件是 $\displaystyle\lim_{k\to\infty}\operatorname{diam}A_{k}=0$。

**习题 16** @59

利用 Cauchy 收敛原理证明：单调有界数列必定收敛。

## 第3章 函数极限与连续函数

### 3.1 函数极限（p60–73）

**定义 3.1.1 (函数极限)** @60

设函数 $y=f(x)$ 在点 $x_0$ 的某个去心邻域中有定义，即存在 $\rho>0$，使

$$O(x_0,\rho)\setminus\{x_0\}\subset D_f.$$

如果存在实数 $A$，对于任意给定的 $\varepsilon>0$，可以找到 $\delta>0$，使得当 $0<|x-x_0|<\delta$ 时，成立

$$|f(x)-A|<\varepsilon,$$

则称 $A$ 是函数 $f(x)$ 在点 $x_0$ 的极限，记为

$$\lim_{x\to x_0}f(x)=A,\quad\text{或}\quad f(x)\to A\ (x\to x_0).$$

如果不存在具有上述性质的实数 $A$，则称函数 $f(x)$ 在点 $x_0$ 的极限不存在。

**注 (极限定义的符号表述)** @61

上述函数极限的定义可利用符号表述为

$$\lim_{x\to x_0}f(x)=A\iff \forall\,\varepsilon>0,\ \exists\,\delta>0,\ \forall x\,(0<|x-x_0|<\delta):|f(x)-A|<\varepsilon.$$

**例 3.1.1 (指数函数的极限)** @61

证明 $\lim\limits_{x\to0}e^x=1$。

**例 3.1.2 (二次函数的极限)** @61

证明 $\lim\limits_{x\to2}x^2=4$。

**例 3.1.3 (分式函数的极限)** @62

证明 $\lim\limits_{x\to1}\dfrac{x(x-1)}{x^2-1}=\dfrac12$。

**定理 3.1.1 (极限的惟一性)** @62

设 $A$ 与 $B$ 都是函数 $f(x)$ 在点 $x_0$ 的极限，则 $A=B$。

**定理 3.1.2 (局部保序性)** @63

若 $\lim\limits_{x\to x_0}f(x)=A$，$\lim\limits_{x\to x_0}g(x)=B$，且 $A>B$，则存在 $\delta>0$，当 $0<|x-x_0|<\delta$ 时，成立

$$f(x)>g(x).$$

**推论 1 (局部保号性)** @63

若 $\lim\limits_{x\to x_0}f(x)=A\neq0$，则存在 $\delta>0$，当 $0<|x-x_0|<\delta$ 时，成立

$$|f(x)|>\frac{|A|}{2}.$$

**推论 2 (极限保序性的推论)** @63

若 $\lim\limits_{x\to x_0}f(x)=A$，$\lim\limits_{x\to x_0}g(x)=B$，且存在 $r>0$，使得当 $0<|x-x_0|<r$ 时，成立 $g(x)\le f(x)$，则

$$B\le A.$$

即使将推论 2 的条件加强到当 $0<|x-x_0|<r$ 时成立 $g(x)<f(x)$，也只能得到 $B\le A$ 的结论，而不能得到 $B<A$ 的结论。

**推论 3 (局部有界性)** @63

若 $\lim\limits_{x\to x_0}f(x)=A$，则存在 $\delta>0$，使得 $f(x)$ 在 $O(x_0,\delta)\setminus\{x_0\}$ 中有界。

**注 (局部有界的邻域范围)** @64

如果 $f(x)$ 在 $x_0$ 有定义，可以取

$$G=\max\{|m|,|M|,|f(x_0)|\},$$

则当 $|x-x_0|<\delta$ 时，成立 $|f(x)|\le G$。

注意，$\delta$ 不能随意扩大。例如取 $f(x)=\dfrac1x$，$x_0=1$，则 $f(x)$ 在 $\left\{x\mid 0<|x-1|<\dfrac12\right\}$ 有界，但 $f(x)$ 在 $\{x\mid 0<|x-1|<1\}$ 是无界的。

**定理 3.1.3 (夹逼性)** @64

若存在 $r>0$，使得当 $0<|x-x_0|<r$ 时，成立

$$g(x)\le f(x)\le h(x),$$

且 $\lim\limits_{x\to x_0}g(x)=\lim\limits_{x\to x_0}h(x)=A$，则 $\lim\limits_{x\to x_0}f(x)=A$。

**例 3.1.4 (正弦比值的极限)** @64

证明 $\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$。

**注 (由数列导出函数极限)** @65

例 3.1.4 的极限亦可由例 2.4.5 的结果

$$\lim_{n\to\infty}\frac{\sin(\pi/n)}{\pi/n}=1$$

直接导出：对任意 $x\in\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)\setminus\{0\}$，一定存在正整数 $n$，满足

$$\frac{\pi}{n+1}<|x|\le\frac{\pi}{n},$$

由此得到

$$\frac{\sin[\pi/(n+1)]}{\pi/(n+1)}\cdot\frac{n}{n+1}<\frac{\sin x}{x}<\frac{\sin(\pi/n)}{\pi/n}\cdot\frac{n+1}{n},$$

当 $x\to0$ 时有 $n\to\infty$，利用极限的夹逼性，即得 $\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$。

**定理 3.1.4 (函数极限的四则运算)** @65

设 $\lim\limits_{x\to x_0}f(x)=A$，$\lim\limits_{x\to x_0}g(x)=B$，则

(1) $\lim\limits_{x\to x_0}(\alpha f(x)+\beta g(x))=\alpha A+\beta B$（$\alpha,\beta$ 是常数）；

(2) $\lim\limits_{x\to x_0}(f(x)g(x))=AB$；

(3) $\lim\limits_{x\to x_0}\dfrac{f(x)}{g(x)}=\dfrac{A}{B}$（$B\neq0$）。

**例 3.1.5 (正弦函数的极限)** @66

对于任意实数 $\alpha\neq0$，有

$$\lim_{x\to0}\frac{\sin\alpha x}{x}=\lim_{x\to0}\alpha\left(\frac{\sin\alpha x}{\alpha x}\right)=\alpha;$$

对于任意实数 $\alpha,\beta\neq0$，则有

$$\lim_{x\to0}\frac{\sin\alpha x}{\sin\beta x}=\lim_{x\to0}\left(\frac{\sin\alpha x}{x}\Big/\frac{\sin\beta x}{x}\right)=\frac{\alpha}{\beta}.$$

**定理 3.1.5 (Heine 定理)** @66

$\lim\limits_{x\to x_0}f(x)=A$ 的充分必要条件是：对于任意满足条件 $\lim\limits_{n\to\infty}x_n=x_0$，且 $x_n\neq x_0\ (n=1,2,3,\cdots)$ 的数列 $\{x_n\}$，相应的函数值数列 $\{f(x_n)\}$ 成立

$$\lim_{n\to\infty}f(x_n)=A.$$

这一性质被经常用于证明某个函数极限的不存在性。

**例 3.1.6 (振荡函数无极限)** @67

证明 $\sin\dfrac1x$ 在 $x=0$ 没有极限。

**注 (定理的另一种表述)** @67

如果只关心函数 $f(x)$ 在点 $x_0$ 的极限是否存在，而不管极限值是多少，则定理 3.1.5 有下述另一种表述。

**定理 3.1.5′ (极限存在的数列判别)** @67

$\lim\limits_{x\to x_0}f(x)$ 存在的充分必要条件是：对于任意满足条件 $\lim\limits_{n\to\infty}x_n=x_0$，且 $x_n\neq x_0\ (n=1,2,3,\cdots)$ 的数列 $\{x_n\}$，相应的函数值数列 $\{f(x_n)\}$ 收敛。

**定义 3.1.2 (单侧极限)** @68

设 $f(x)$ 在 $(x_0-\rho,x_0)$ 有定义（$\rho>0$）。如果存在实数 $B$，对于任意给定的 $\varepsilon>0$，可以找到 $\delta>0$，使得当 $-\delta<x-x_0<0$ 时，成立

$$|f(x)-B|<\varepsilon,$$

则称 $B$ 是函数 $f(x)$ 在点 $x_0$ 的左极限，记为

$$\lim_{x\to x_0^-}f(x)=f(x_0-)=B.$$

类似地，如果 $f(x)$ 在 $(x_0,x_0+\rho)$ 有定义（$\rho>0$），并且存在实数 $C$，对于任意给定的 $\varepsilon>0$，可以找到 $\delta>0$，使得当 $0<x-x_0<\delta$ 时，成立

$$|f(x)-C|<\varepsilon,$$

则称 $C$ 是函数 $f(x)$ 在点 $x_0$ 的右极限，记为

$$\lim_{x\to x_0^+}f(x)=f(x_0+)=C.$$

**注 (单侧极限与极限的关系)** @68

显然，函数 $f(x)$ 在 $x_0$ 极限存在的充分必要条件是 $f(x)$ 在 $x_0$ 的左极限与右极限存在并且相等：

$$\lim_{x\to x_0}f(x)=A\iff \lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)=A.$$

**例 3.1.7 (符号函数的单侧极限)** @68

符号函数 $\operatorname{sgn}x$（见 §1.2）在原点的单侧极限存在但不相等：

$$\lim_{x\to0^-}\operatorname{sgn}x=-1,\qquad \lim_{x\to0^+}\operatorname{sgn}x=1,$$

因此符号函数在 $x=0$ 处没有极限。

**例 3.1.8 (分段函数的极限)** @68

设

$$f(x)=\begin{cases}\dfrac{\sin 2x}{x},&x<0,\\[6pt] 2\cos x^2,&x\ge0.\end{cases}$$

问当 $x$ 趋于 $0$ 时，$f(x)$ 的极限是否存在？

解：由于

$$\lim_{x\to0^-}f(x)=\lim_{x\to0^-}\frac{\sin 2x}{x}=2,\qquad \lim_{x\to0^+}f(x)=\lim_{x\to0^+}2\cos x^2=2,$$

因此当 $x$ 趋于 $0$ 时 $f(x)$ 的极限存在，且 $\lim\limits_{x\to0}f(x)=2$。

**注 (函数极限定义的扩充)** @68

自变量的极限过程有六种情况：$x\to x_0$、$x\to x_0^+$、$x\to x_0^-$、$x\to\infty$、$x\to+\infty$、$x\to-\infty$；函数值的极限有四种情况：$f(x)\to A$、$f(x)\to\infty$、$f(x)\to+\infty$、$f(x)\to-\infty$。极限定义包含两个方面：一是函数值的极限情况，二是自变量的极限过程。分别有相应的表述方式。

函数值的极限情况：

- $f(x)\to A$（$A$ 有限）：$\forall\,\varepsilon>0,\cdots:|f(x)-A|<\varepsilon$；- $f(x)\to\infty$：$\forall\,G>0,\cdots:|f(x)|>G$；- $f(x)\to+\infty$：$\forall\,G>0,\cdots:f(x)>G$；- $f(x)\to-\infty$：$\forall\,G>0,\cdots:f(x)<-G$。

自变量的极限过程：

- $x\to x_0$：$\cdots,\exists\,\delta>0,\ \forall x\,(0<|x-x_0|<\delta):\cdots$；- $x\to x_0^+$：$\cdots,\exists\,\delta>0,\ \forall x\,(0<x-x_0<\delta):\cdots$；- $x\to x_0^-$：$\cdots,\exists\,\delta>0,\ \forall x\,(-\delta<x-x_0<0):\cdots$；- $x\to\infty$：$\cdots,\exists\,X>0,\ \forall x\,(|x|>X):\cdots$；- $x\to+\infty$：$\cdots,\exists\,X>0,\ \forall x\,(x>X):\cdots$；- $x\to-\infty$：$\cdots,\exists\,X>0,\ \forall x\,(x<-X):\cdots$。

例如：

$\lim\limits_{x\to x_0^+}f(x)=\infty$ 的定义为

$$\forall\,G>0,\ \exists\,\delta>0,\ \forall x\,(0<x-x_0<\delta):|f(x)|>G;$$

$\lim\limits_{x\to+\infty}f(x)=A$ 的定义为

$$\forall\,\varepsilon>0,\ \exists\,X>0,\ \forall x\,(x>X):|f(x)-A|<\varepsilon;$$

$\lim\limits_{x\to-\infty}f(x)=+\infty$ 的定义为

$$\forall\,G>0,\ \exists\,X>0,\ \forall x\,(x<-X):f(x)>G.$$

**例 3.1.9 (指数函数的无穷远极限)** @69

证明 $\lim\limits_{x\to-\infty}e^x=0$。

**例 3.1.10 (分式函数的无穷极限)** @69

证明 $\lim\limits_{x\to1^-}\dfrac{x^2}{x-1}=-\infty$。

**例 3.1.11 (指数函数倒数的单侧极限)** @69

容易证明 $\lim\limits_{y\to-\infty}e^y=0$，$\lim\limits_{y\to+\infty}e^y=+\infty$。令 $y=\dfrac1x$，可知函数 $f(x)=e^{\frac1x}$ 在 $x=0$ 的左极限存在，且 $\lim\limits_{x\to0^-}e^{\frac1x}=0$；而当 $x\to0^+$ 时，函数 $f(x)$ 趋于 $+\infty$，即 $\lim\limits_{x\to0^+}e^{\frac1x}=+\infty$。

**注 (扩充定义下极限性质的适用范围)** @70

(1) 关于函数极限的性质，例如局部保序定理与夹逼性定理，只当函数极限 $A$ 为有限数、$+\infty$ 与 $-\infty$ 时才是成立的。讨论这些定理，须排除 $A$ 是未定号无穷大 $\infty$ 的情况，因为无法将 $\infty$ 与任意有限数作大小的比较；而对于定号无穷大 $+\infty$ 或 $-\infty$，可以认为不等式 $-\infty<A<+\infty$（$A$ 为任意实数）成立。

(2) 关于函数极限的四则运算，只要不是待定型，如 $\infty\pm\infty$、$(+\infty)-(+\infty)$、$(+\infty)+(-\infty)$、$0\cdot\infty$、$\dfrac00$、$\dfrac{\infty}{\infty}$ 等，定理 3.1.4 总是成立的。如果出现待定型，则需要对具体的函数极限作具体的讨论。

(3) 对于这些不同的函数极限，分别有相应的 Heine 定理，它们的叙述、证明方法和作用都是类似的。

**例 3.1.12 (有理函数的两种极限)** @70

讨论极限

$$L=\lim_{x\to\infty}\frac{a_nx^n+a_{n-1}x^{n-1}+\cdots+a_kx^k}{b_mx^m+b_{m-1}x^{m-1}+\cdots+b_jx^j}$$

与

$$l=\lim_{x\to0}\frac{a_nx^n+a_{n-1}x^{n-1}+\cdots+a_kx^k}{b_mx^m+b_{m-1}x^{m-1}+\cdots+b_jx^j},$$

其中 $a_n,a_k,b_m,b_j$ 都是非零实数。

解：(1) $x\to\infty$ 情形：当 $n=m$ 时，$L=\dfrac{a_n}{b_m}$；当 $n<m$ 时，$L=0$；当 $n>m$ 时，$L=\infty$。

(2) $x\to0$ 情形：当 $k=j$ 时，$l=\dfrac{a_k}{b_k}$；当 $k>j$ 时，$l=0$；当 $k<j$ 时，$l=\infty$。

所以

$$L=\lim_{x\to\infty}\frac{a_nx^n+a_{n-1}x^{n-1}+\cdots+a_kx^k}{b_mx^m+b_{m-1}x^{m-1}+\cdots+b_jx^j}=\begin{cases}\dfrac{a_n}{b_m},&n=m,\\[6pt] 0,&n<m,\\[4pt] \infty,&n>m;\end{cases}$$

$$l=\lim_{x\to0}\frac{a_nx^n+a_{n-1}x^{n-1}+\cdots+a_kx^k}{b_mx^m+b_{m-1}x^{m-1}+\cdots+b_jx^j}=\begin{cases}\dfrac{a_k}{b_k},&k=j,\\[6pt] 0,&k>j,\\[4pt] \infty,&k<j.\end{cases}$$

**例 3.1.13 (重要极限的证明)** @71

证明 $\lim\limits_{x\to\infty}\left(1+\dfrac1x\right)^x=e$。

**注 (相关极限的结果)** @72

例 3.1.13 的证明中包含下述结果：

$$\lim_{x\to\infty}\left(1-\frac1x\right)^x=\frac1e.$$

**定理 3.1.6 (Cauchy 收敛原理)** @72

函数极限 $\lim\limits_{x\to+\infty}f(x)$ 存在而且有限的充分必要条件是：对于任意给定的 $\varepsilon>0$，存在 $X>0$，使得对一切 $x',x''>X$，成立

$$|f(x')-f(x'')|<\varepsilon.$$

对于本节中最后所讨论的各类函数极限情况，同样也分别有相应的 Cauchy 收敛原理，而在证明中需要用到相应的 Heine 定理。

#### 习题（p72–74）

**习题 1** @72

按函数极限的定义证明：

(1) $\lim\limits_{x\to2}x^3=8$；

(2) $\lim\limits_{x\to4}\sqrt{x}=2$；

(3) $\lim\limits_{x\to3}\dfrac{x-1}{x+1}=\dfrac12$；

(4) $\lim\limits_{x\to\infty}\dfrac{x+1}{2x-1}=\dfrac12$；

(5) $\lim\limits_{x\to0^+}\ln x=-\infty$；

(6) $\lim\limits_{x\to+\infty}e^{-x}=0$；

(7) $\lim\limits_{x\to2^+}\dfrac{2x}{x^2-4}=+\infty$；

(8) $\lim\limits_{x\to-\infty}\dfrac{x^2}{x+1}=-\infty$。

**习题 2** @73

求下列函数极限：

(1) $\lim\limits_{x\to1}\dfrac{x^2-1}{2x^2-x-1}$；

(2) $\lim\limits_{x\to\infty}\dfrac{x^2-1}{2x^2-x-1}$；

(3) $\lim\limits_{x\to0}\dfrac{3x^5-5x^3+2x}{x^5-x^3+3x}$；

(4) $\lim\limits_{x\to0}\dfrac{(1+2x)(1+3x)-1}{x}$；

(5) $\lim\limits_{x\to0}\dfrac{(1+x)^n-1}{x}$；

(6) $\lim\limits_{x\to0}\dfrac{(1+mx)^n-(1+nx)^m}{x^2}$；

(7) $\lim\limits_{x\to a}\dfrac{\sin x-\sin a}{x-a}$；

(8) $\lim\limits_{x\to0}\dfrac{x^2}{1-\cos x}$；

(9) $\lim\limits_{x\to0}\dfrac{\cos x-\cos 3x}{x^2}$；

(10) $\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}$。

**习题 3** @73

利用夹逼法求极限：

(1) $\lim\limits_{x\to0}x\left[\dfrac1x\right]$；

(2) $\lim\limits_{x\to+\infty}x^{\frac1x}$。

**习题 4** @73

利用夹逼法证明：

(1) $\lim\limits_{x\to+\infty}\dfrac{x^k}{a^x}=0$（$a>1$，$k$ 为任意正整数）；

(2) $\lim\limits_{x\to+\infty}\dfrac{\ln^k x}{x}=0$（$k$ 为任意正整数）。

**习题 5** @73

讨论单侧极限：

(1)

$$f(x)=\begin{cases}\dfrac{1}{2x},&0<x\le1,\\[6pt] x^2,&1<x<2,\\[4pt] 2x,&2<x<3,\end{cases}$$

在 $x=0,1,2$ 三点；

(2) $f(x)=\dfrac{2^{\frac1x}+1}{2^{\frac1x}-1}$，在 $x=0$ 点；

(3) Dirichlet 函数

$$D(x)=\begin{cases}1,&x\text{ 为有理数},\\[4pt] 0,&x\text{ 为无理数},\end{cases}$$

在任意点；

(4) $f(x)=\dfrac1x-\left[\dfrac1x\right]$，在 $x=\dfrac1n$（$n=1,2,3,\cdots$）。

**习题 6** @73

说明下列函数极限的情况：

(1) $\lim\limits_{x\to+\infty}\dfrac{\sin x}{x}$；

(2) $\lim\limits_{x\to+\infty}e^x\sin x$；

(3) $\lim\limits_{x\to+\infty}x^\alpha\sin\dfrac1x$；

(4) $\lim\limits_{x\to\infty}\left(1+\dfrac1x\right)^{x^2}$；

(5) $\lim\limits_{x\to-\infty}\left(1+\dfrac1{x^2}\right)^x$；

(6) $\lim\limits_{x\to0^+}\left(\dfrac1x-\left[\dfrac1x\right]\right)$。

**习题 7** @73

设函数

$$f(x)=\left(\frac{2+e^{\frac1x}}{1+e^{\frac4x}}+\frac{\sin x}{|x|}\right),$$

问当 $x\to0$ 时，$f(x)$ 的极限是否存在？

**习题 8** @74

设 $\lim\limits_{x\to a}f(x)=A$（$a\ge0$），证明：$\lim\limits_{x\to\sqrt a}f(x^2)=A$。

**习题 9** @74

(1) 设 $\lim\limits_{x\to0}f(x^3)=A$，证明：$\lim\limits_{x\to0}f(x)=A$。

(2) 设 $\lim\limits_{x\to0}f(x^2)=A$，问是否成立 $\lim\limits_{x\to0}f(x)=A$？

**习题 10** @74

写出下述命题的“否定命题”的分析表述：

(1) $\{x_n\}$ 是无穷小量；

(2) $\{x_n\}$ 是正无穷大量；

(3) $f(x)$ 在 $x_0$ 的右极限是 $A$；

(4) $f(x)$ 在 $x_0$ 的左极限是正无穷大量；

(5) 当 $x\to-\infty$，$f(x)$ 的极限是 $A$；

(6) 当 $x\to+\infty$，$f(x)$ 是负无穷大量。

**习题 11** @74

证明 $\lim\limits_{x\to x_0^+}f(x)=+\infty$ 的充分必要条件是：对于任意从右方收敛于 $x_0$ 的数列 $\{x_n\}$（$x_n>x_0$），成立

$$\lim_{n\to\infty}f(x_n)=+\infty.$$

**习题 12** @74

证明 $\lim\limits_{x\to-\infty}f(x)=-\infty$ 的充分必要条件是：对于任意正无穷大量 $\{x_n\}$，成立

$$\lim_{n\to\infty}f(x_n)=-\infty.$$

**习题 13** @74

证明 $\lim\limits_{x\to+\infty}f(x)$ 存在而且有限的充分必要条件是：对于任意正无穷大量 $\{x_n\}$，相应的函数值数列 $\{f(x_n)\}$ 收敛。

**习题 14** @74

分别写出下述函数极限存在而且有限的 Cauchy 收敛原理，并加以证明：

(1) $\lim\limits_{x\to x_0}f(x)$；(2) $\lim\limits_{x\to x_0^+}f(x)$；(3) $\lim\limits_{x\to-\infty}f(x)$。

**习题 15** @74

设 $f(x)$ 在 $(0,+\infty)$ 上满足函数方程 $f(2x)=f(x)$，且 $\lim\limits_{x\to0^+}f(x)=A$，证明

$$f(x)\equiv A,\quad x\in(0,+\infty).$$

### 3.2 连续函数（p74–83）

**定义 3.2.1 (函数在一点的连续性)** @74

设函数 $f(x)$ 在点 $x_0$ 的某个邻域中有定义，并且成立$$\lim_{x\to x_0}f(x)=f(x_0),$$则称函数 $f(x)$ 在点 $x_0$ **连续**，而称 $x_0$ 是函数 $f(x)$ 的**连续点**。“函数 $f(x)$ 在点 $x_0$ 连续”可以有以下的符号表述：$$\forall\,\varepsilon>0,\ \exists\,\delta>0,\ \forall\,x\ (\lvert x-x_0\rvert<\delta):\ \lvert f(x)-f(x_0)\rvert<\varepsilon.$$

**定义 3.2.2 (开区间上的连续性)** @75

若函数 $f(x)$ 在区间 $(a,b)$ 的每一点都连续，则称函数 $f(x)$ 在开区间 $(a,b)$ 上连续。

**例 3.2.1 (倒数函数的连续性)** @75

函数 $f(x)=\dfrac{1}{x}$ 在区间 $(0,1)$ 连续。

**定义 3.2.3 (左连续与右连续)** @75

若 $\lim\limits_{x\to x_0^-}f(x)=f(x_0)$，则称函数 $f(x)$ 在 $x_0$ 左连续；若 $\lim\limits_{x\to x_0^+}f(x)=f(x_0)$，则称函数 $f(x)$ 在 $x_0$ 右连续。

$\lim\limits_{x\to x_0^-}f(x)=f(x_0)$ 可表述为：$$\forall\,\varepsilon>0,\ \exists\,\delta>0,\ \forall\,x\ (-\delta<x-x_0\leqslant 0):\ \lvert f(x)-f(x_0)\rvert<\varepsilon;$$$\lim\limits_{x\to x_0^+}f(x)=f(x_0)$ 可表述为：$$\forall\,\varepsilon>0,\ \exists\,\delta>0,\ \forall\,x\ (0\leqslant x-x_0<\delta):\ \lvert f(x)-f(x_0)\rvert<\varepsilon.$$

**定义 3.2.4 (闭区间上的连续性)** @75

若 $f(x)$ 在 $(a,b)$ 连续，且在左端点 $a$ 右连续，在右端点 $b$ 左连续，则称函数 $f(x)$ 在闭区间 $[a,b]$ 上连续。

**例 3.2.2 (根式函数的连续性)** @76

$f(x)=\sqrt{x(1-x)}$ 在闭区间 $[0,1]$ 上连续。

**注 (连续性定义的统一表述)** @76

上述定义 3.2.1 至定义 3.2.4 可统一地表示为如下形式：设函数 $f(x)$ 定义在某区间 $X$ 上（$X$ 可以是开区间，闭区间或半开半闭区间）。如果 $\forall\,x_0\in X$ 与 $\forall\,\varepsilon>0$，$\exists\,\delta>0$，$\forall\,x\in X(\lvert x-x_0\rvert<\delta):\lvert f(x)-f(x_0)\rvert<\varepsilon$，则称函数 $f(x)$ 在区间 $X$ 上连续。

**例 3.2.3 (三角函数的连续性)** @76

$f(x)=\sin x$ 在 $(-\infty,+\infty)$ 上连续。同样可以按定义证明 $f(x)=\cos x$ 在 $(-\infty,+\infty)$ 上连续。

**例 3.2.4 (指数函数的连续性)** @76

指数函数 $f(x)=a^x\ (a>0,a\neq 1)$ 在 $(-\infty,+\infty)$ 上连续。

**注 (连续函数的四则运算)** @77

设 $\lim\limits_{x\to x_0}f(x)=f(x_0)$，$\lim\limits_{x\to x_0}g(x)=g(x_0)$，则

（1）$\lim\limits_{x\to x_0}\bigl(\alpha f(x)+\beta g(x)\bigr)=\alpha f(x_0)+\beta g(x_0)$（$\alpha,\beta$ 是常数）；

（2）$\lim\limits_{x\to x_0}\bigl(f(x)g(x)\bigr)=f(x_0)g(x_0)$；

（3）$\lim\limits_{x\to x_0}\dfrac{f(x)}{g(x)}=\dfrac{f(x_0)}{g(x_0)}$（$g(x_0)\neq 0$）。

由上述运算法则，设有有限个函数在某区间连续，则它们之间进行有限次加、减、乘、除四则运算，所得到的函数在该区间除去使分母为零的点后余下的范围连续。

**例 3.2.5 (多项式与有理函数连续)** @77

对于常数函数 $f(x)=c$ 与恒等函数 $g(x)=x$，容易从定义出发证明它们的连续性，然后由上述连续函数的四则运算规则，可以得到

（1）任意多项式 $p_n(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$ 在 $(-\infty,+\infty)$ 上连续；

（2）任意有理函数 $Q(x)=\dfrac{a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0}{b_mx^m+b_{m-1}x^{m-1}+\cdots+b_1x+b_0}$ 在其定义域上连续，即 $Q(x)$ 在 $(-\infty,+\infty)$ 去掉分母 $b_mx^m+b_{m-1}x^{m-1}+\cdots+b_1x+b_0$ 的零点（至多 $m$ 个点）的范围连续。

**例 3.2.6 (其余三角函数的连续性)** @77

在例 3.2.3，我们证明了三角函数 $\sin x$ 与 $\cos x$ 的连续性，由连续函数的四则运算规则，可知正切函数 $\tan x=\dfrac{\sin x}{\cos x}$、正割函数 $\sec x=\dfrac{1}{\cos x}$ 在其定义域 $\left\{x\mid x\in\mathbf{R},x\neq k\pi+\dfrac{\pi}{2},k\in\mathbf{Z}\right\}$ 上连续；余切函数 $\cot x=\dfrac{\cos x}{\sin x}$、余割函数 $\csc x=\dfrac{1}{\sin x}$ 在其定义域 $\{x\mid x\in\mathbf{R},x\neq k\pi,k\in\mathbf{Z}\}$ 上连续。

**定义 (不连续点的分类)** @78

按照连续性定义，函数 $f(x)$ 在点 $x_0$ 连续必须满足：

（1）函数 $f(x)$ 在点 $x_0$ 有定义，即 $f(x_0)$ 为有限值；

（2）函数 $f(x)$ 在点 $x_0$ 有左极限，且 $f(x_0-)=f(x_0)$；

（3）函数 $f(x)$ 在点 $x_0$ 有右极限，且 $f(x_0+)=f(x_0)$。

三者缺一不可。否则，函数 $f(x)$ 在点 $x_0$ 不连续，亦称 $f(x)$ 在点 $x_0$ **间断**；这时点 $x_0$ 是函数 $f(x)$ 的**不连续点**，亦称**间断点**。通常将不连续点分成三类。

**第一类不连续点**：函数 $f(x)$ 在点 $x_0$ 的左、右极限都存在但不相等，即 $f(x_0+)\neq f(x_0-)$。例如 $f(x)=\operatorname{sgn}x$，$x=0$ 是它的第一类不连续点：$$f(0-)=\lim_{x\to 0^-}\operatorname{sgn}x=-1,\qquad f(0+)=\lim_{x\to 0^+}\operatorname{sgn}x=1.$$在函数的第一类不连续点处，图像会出现一个跳跃，所以第一类不连续点又称为**跳跃点**，而右极限与左极限之差 $f(x_0+)-f(x_0-)$ 称为函数 $f(x)$ 在点 $x_0$ 的**跃度**。例如符号函数 $\operatorname{sgn}x$ 在 $x=0$ 的跃度为 $2$。

**第二类不连续点**：函数 $f(x)$ 在点 $x_0$ 的左、右极限中至少有一个不存在。例如 $f(x)=\mathrm{e}^{\frac{1}{x}}$，$x=0$ 是它的第二类不连续点，因为$$f(0-)=\lim_{x\to 0^-}\mathrm{e}^{\frac{1}{x}}=0,\qquad f(0+)=\lim_{x\to 0^+}\mathrm{e}^{\frac{1}{x}}=+\infty.$$又如 $f(x)=\sin\dfrac{1}{x}$，$x=0$ 也是它的第二类不连续点，因为 $\sin\dfrac{1}{x}$ 在 $x=0$ 的左、右极限都不存在。

**第三类不连续点**：函数 $f(x)$ 在点 $x_0$ 的左、右极限都存在而且相等，但不等于 $f(x_0)$，或者 $f(x)$ 在点 $x_0$ 无定义。例如 $f(x)=x\sin\dfrac{1}{x}$，它在 $x=0$ 没有定义，但在 $x=0$ 的左、右极限都等于 $0$，所以 $x=0$ 是它的第三类不连续点。通过重新定义$$f(x)=\begin{cases}x\sin\dfrac{1}{x}, & x\neq 0,\\[2mm] 0, & x=0,\end{cases}$$则 $f(x)$ 就是 $(-\infty,+\infty)$ 上的连续函数。在函数的第三类不连续点，可以通过重新定义在该点的函数值，使之成为函数的连续点，因此第三类不连续点又称为**可去不连续点**或**可去间断点**。

**例 3.2.7 (Riemann 函数)** @78

设 Riemann 函数 $R(x)$ 定义如下：$$R(x)=\begin{cases}\dfrac{1}{p}, & x=\dfrac{q}{p}\ (p\in\mathbf{N}^+,\ q\in\mathbf{Z}\setminus\{0\},\ p,q\ \text{互素}),\\[3mm] 1, & x=0,\\[2mm] 0, & x\ \text{是无理数},\end{cases}$$其中定义 $R(0)=1$ 是因为 $x=0$ 可写成 $x=\dfrac{0}{1}$，同时也保证了 $R(x)$ 的周期性。

$R(x)$ 在任意点 $x_0$ 的极限存在，且极限值为 $0$。换言之，一切无理点是 $R(x)$ 的连续点，而一切有理点是 $R(x)$ 的第三类不连续点。

**例 3.2.8 (单调函数的不连续点)** @79

区间 $(a,b)$ 上单调函数的不连续点必为第一类不连续点。由此可知，单调函数在任意点的左、右极限都存在。换言之，单调函数的不连续点必定是跳跃点。

**定理 3.2.1 (反函数存在性定理)** @79

若函数 $y=f(x)$，$x\in D_f$ 是严格单调增加（减少）的，则存在它的反函数 $x=f^{-1}(y)$，$y\in R_f$，并且 $f^{-1}(y)$ 也是严格单调增加（减少）的。

**定理 3.2.2 (反函数连续性定理)** @80

设函数 $y=f(x)$ 在闭区间 $[a,b]$ 上连续且严格单调增加，$f(a)=\alpha$，$f(b)=\beta$，则它的反函数 $x=f^{-1}(y)$ 在 $[\alpha,\beta]$ 连续且严格单调增加。

**例 3.2.9 (反三角函数的连续性)** @80

由例 3.2.3，例 3.2.6 与定理 3.2.2，可知下述反三角函数在它们的定义域连续：$$y=\arcsin x,\quad x\in[-1,1],\quad y\in\left[-\frac{\pi}{2},\frac{\pi}{2}\right];$$$$y=\arccos x,\quad x\in[-1,1],\quad y\in[0,\pi];$$$$y=\arctan x,\quad x\in(-\infty,+\infty),\quad y\in\left(-\frac{\pi}{2},\frac{\pi}{2}\right);$$$$y=\operatorname{arccot}x,\quad x\in(-\infty,+\infty),\quad y\in(0,\pi).$$由例 3.2.4 与定理 3.2.2，可知指数函数 $y=a^x$ 的反函数 $y=\log_a x\ (a>0,a\neq 1)$ 在 $(0,+\infty)$ 连续。

**注 (复合运算与极限运算不可交换)** @81

设 $\lim\limits_{x\to x_0}g(x)=u_0$，$\lim\limits_{u\to u_0}f(u)=A$，对于复合函数 $f\circ g(x)$，我们不能得出 $\lim\limits_{x\to x_0}f\circ g(x)=A$ 的结论。容易举出它的反例，如：$$y=f(u)=\begin{cases}0, & u=0,\\ 1, & u\neq 0,\end{cases}\qquad u=g(x)=x\sin\frac{1}{x},$$显然有$$\lim_{x\to 0}g(x)=0,\qquad \lim_{u\to 0}f(u)=1,$$但是复合函数 $f\circ g(x)$ 在 $x=0$ 没有极限。但是当 $f$ 与 $g$ 都是连续函数时，则上述的结论是成立的。

**定理 3.2.3 (复合函数的连续性)** @81

若 $u=g(x)$ 在点 $x_0$ 连续，$g(x_0)=u_0$，又 $y=f(u)$ 在点 $u_0$ 连续，则复合函数 $y=f\circ g(x)$ 在点 $x_0$ 连续。

**例 3.2.10 (双曲函数的连续性)** @81

双曲正弦函数 $\operatorname{sh}x=\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}$ 与双曲余弦函数 $\operatorname{ch}x=\dfrac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}$ 是实际问题中经常遇到的两个初等函数，因为它们可以看成是由连续函数$$y=f(u)=\frac{u\pm u^{-1}}{2},\quad D_f=(-\infty,0)\cup(0,+\infty),$$与$$u=g(x)=\mathrm{e}^x,\quad D_g=(-\infty,+\infty),\quad R_g=(0,+\infty),$$复合而成，所以它们在 $(-\infty,+\infty)$ 连续。

**例 3.2.11 (幂函数的连续性)** @81

对于任意实数 $\alpha$，幂函数 $f(x)=x^{\alpha}$ 在 $(0,+\infty)$ 连续。

事实上，幂函数 $f(x)=x^{\alpha}$ 是由$$f(x)=x^{\alpha}=\mathrm{e}^{\alpha\ln x},\quad x\in(0,+\infty)$$定义的，即它是由 $y=\mathrm{e}^u$，$u\in(-\infty,+\infty)$ 与 $u=\alpha\ln x$，$x\in(0,+\infty)$ 复合而成。根据定理 3.2.3，$f(x)=x^{\alpha}$ 在 $(0,+\infty)$ 连续。

**注 (幂函数定义域的扩充)** @82

对于具体给定的实数 $\alpha$，$f(x)=x^{\alpha}$ 的定义域可以扩大。例如当 $\alpha$ 是正整数 $n$ 时，$f(x)=x^n$ 的定义域是 $(-\infty,+\infty)$；当 $\alpha$ 是负整数 $-n$ 时，$f(x)=x^{-n}$ 的定义域是 $(-\infty,0)\cup(0,+\infty)$；当 $\alpha$ 是正有理数 $\dfrac{q}{p}$（既约分数），若 $p$ 是奇数，则定义域是 $(-\infty,+\infty)$，若 $p$ 是偶数，则定义域是 $[0,+\infty)$……总的来说，幂函数 $f(x)=x^{\alpha}$ 在其定义域连续。

由上面的讨论，我们不仅论证了常数函数、幂函数、指数函数、对数函数、三角函数、反三角函数这 $6$ 类基本初等函数在它们的定义域上的连续性，还进一步得到，从这些基本初等函数出发，经过有限次四则运算及复合运算所产生的函数即初等函数，在它们各自的定义区间上也是连续的。

**定理 3.2.4 (初等函数的连续性)** @82

一切初等函数在其定义区间上连续。

**例 3.2.12 (幂指函数的极限)** @82

计算极限 $\lim\limits_{x\to 0}(\cos x)^{x^{-2}}$。

**解** 利用对数恒等式，有 $(\cos x)^{x^{-2}}=\mathrm{e}^{u}$，其中$$u=g(x)=\frac{1}{x^{2}}\ln(\cos x)=\frac{1}{x^{2}}\ln\left(1-2\sin^{2}\frac{x}{2}\right)=\frac{2\sin^{2}\dfrac{x}{2}}{x^{2}}\ln\left(1-2\sin^{2}\frac{x}{2}\right)^{\frac{1}{2\sin^{2}\frac{x}{2}}},$$由例 3.1.4，例 3.1.12 和对数函数的连续性，$$\lim_{x\to 0}g(x)=\lim_{x\to 0}\frac{2\sin^{2}\dfrac{x}{2}}{x^{2}}\ln\left(1-2\sin^{2}\frac{x}{2}\right)^{\frac{1}{2\sin^{2}\frac{x}{2}}}=\frac{1}{2}\ln\frac{1}{\mathrm{e}}=-\frac{1}{2}.$$再由指数函数 $\mathrm{e}^{u}$ 的连续性，得到$$\lim_{x\to 0}(\cos x)^{x^{-2}}=\lim_{u\to -\frac{1}{2}}\mathrm{e}^{u}=\frac{1}{\sqrt{\mathrm{e}}}.$$

**例 3.2.13 (放射性物质的质量变化规律)** @82

设时刻 $t=0$ 时有质量为 $m$ 的某种放射性物质，它的瞬时放射速率与该时刻放射性物质的质量成正比，比例系数为 $k$。求时刻 $t$ 时该放射性物质的质量 $m(t)$。

**解** 随着时间从 $0$ 变到 $t$，放射性物质的质量在连续不断地减少，而放射速率也随之连续地减小。为了便于进行计算，我们采用下述处理方法：

将时间区间 $(0,t]$ 平均分成 $n$ 个小区间$$(0,t]=\bigcup_{i=1}^{n}\Delta_i,\qquad \Delta_i=\left(\frac{(i-1)t}{n},\frac{it}{n}\right],$$并在每个小区间 $\Delta_i$ 上，将放射速率近似地取为常数 $km\left(\dfrac{(i-1)t}{n}\right)$。

在时间段 $\Delta_1$ 上，因放射速率近似为 $km$，于是$$m\left(\frac{t}{n}\right)\approx m-km\frac{t}{n}=m\left(1-k\frac{t}{n}\right);$$在时间段 $\Delta_2$ 上，因放射速率近似为 $km\left(\dfrac{t}{n}\right)$，于是$$m\left(\frac{2t}{n}\right)\approx m\left(1-k\frac{t}{n}\right)-km\left(1-k\frac{t}{n}\right)\frac{t}{n}=m\left(1-k\frac{t}{n}\right)^{2};$$……继续不断地做下去，可得到 $m(t)$ 的近似值$$m(t)\approx m\left(1-k\frac{t}{n}\right)^{n}.$$很自然可以认为，分割的区间数 $n$ 越大，近似值就越接近 $m(t)$ 的精确值。于是$$m(t)=\lim_{n\to\infty}m\left(1-k\frac{t}{n}\right)^{n}=m\lim_{n\to\infty}\mathrm{e}^{n\ln\left(1-k\frac{t}{n}\right)}=m\mathrm{e}^{-kt}.$$

例 3.2.13 说明放射性物质的质量函数是时间 $t$ 的指数函数。

#### 习题（p83–84）

**习题 1** @83

按定义证明下列函数在其定义域连续：

(1) $y=\sqrt{x}$；

(2) $y=\sin\dfrac1x$；

(3)

$$y=\begin{cases}\dfrac{\sin x}{x},&x\neq0,\\[6pt] 1,&x=0.\end{cases}$$

**习题 2** @83

确定下列函数的连续范围：

(1) $y=\tan x+\csc x$；

(2) $y=\dfrac{1}{\sqrt{\cos x}}$；

(3) $y=\sqrt{\dfrac{(x-1)(x-3)}{x+1}}$；

(4) $y=[x]\ln(1+x)$；

(5) $y=\left[\dfrac1x\right]$；

(6) $y=\operatorname{sgn}(\sin x)$。

**习题 3** @83

若 $f(x)$ 在点 $x_0$ 连续，证明 $f^2(x)$ 与 $|f(x)|$ 在点 $x_0$ 也连续。反之，若 $f^2(x)$ 或 $|f(x)|$ 在点 $x_0$ 连续，能否断言 $f(x)$ 在点 $x_0$ 连续？

**习题 4** @83

若 $f(x)$ 在点 $x_0$ 连续，$g(x)$ 在点 $x_0$ 不连续，能否断言 $f(x)\cdot g(x)$ 在点 $x_0$ 不连续？又若 $f(x)$ 与 $g(x)$ 在点 $x_0$ 都不连续，则上面的断言是否成立？

**习题 5** @83

若 $f,g$ 在 $[a,b]$ 上连续，则 $\max\{f,g\}$ 与 $\min\{f,g\}$ 在 $[a,b]$ 上连续，其中

$$\max\{f,g\}=\max\{f(x),g(x)\},\ x\in[a,b];\qquad \min\{f,g\}=\min\{f(x),g(x)\},\ x\in[a,b].$$

**习题 6** @83

若对任意 $\delta>0$，$f$ 在 $[a+\delta,b-\delta]$ 上连续，能否得出

(1) $f$ 在 $(a,b)$ 上连续？

(2) $f$ 在 $[a,b]$ 上连续？

**习题 7** @83

设 $\lim\limits_{x\to x_0}f(x)=\alpha>0$，$\lim\limits_{x\to x_0}g(x)=\beta$，证明：$\lim\limits_{x\to x_0}f(x)^{g(x)}=\alpha^\beta$；并求下列极限：

(1) $\lim\limits_{x\to1}\left(\dfrac{x+1}{x-1}\right)^{\frac{2x-1}{x+1}}$；

(2) $\lim\limits_{x\to\infty}\left(\dfrac{x+1}{x-1}\right)^x$；

(3) $\lim\limits_{x\to a}\left(\dfrac{\sin x}{\sin a}\right)^{\frac{1}{x-a}}$（$\sin a\neq0$）；

(4) $\lim\limits_{n\to\infty}\left(\dfrac{n+x}{n-1}\right)^n$；

(5) $\lim\limits_{n\to\infty}\tan^n\left(\dfrac{\pi}{4}+\dfrac1n\right)$。

**习题 8** @84

指出下列函数的不连续点，并确定其不连续的类型：

(1) $y=\dfrac{x^2-1}{x^3-3x+2}$；

(2) $y=[x]\sin\dfrac1x$；

(3) $y=\dfrac{x}{\sin x}$；

(4) $y=[2x]-2[x]$；

(5) $y=\dfrac{1}{x^n}e^{-\frac{1}{x^2}}$；

(6) $y=x\ln^n|x|$；

(7) $y=\dfrac{x^2-x}{|x|(x^2-1)}$；

(8) $y=\dfrac{\sqrt{1+3x}-1}{\sqrt{1+2x}-1}$；

(9)

$$y=\begin{cases}\sin\pi x,&x\text{ 为有理数},\\[4pt] 0,&x\text{ 为无理数};\end{cases}$$

(10)

$$y=\begin{cases}\sin\dfrac{\pi}{x},&x=\dfrac{q}{p}\ (p,q\text{ 互素},\ p>0),\\[8pt] 0,&x\text{ 为无理数}.\end{cases}$$

**习题 9** @84

设 $f(x)$ 在 $(0,+\infty)$ 上连续，且满足 $f(x^2)=f(x)$，$x\in(0,+\infty)$，证明 $f(x)$ 在 $(0,+\infty)$ 上为常数函数。

### 3.3 无穷小量与无穷大量的阶（p84–90）

与数列极限类似，在函数极限中同样也有无穷小量与无穷大量的概念，这里先讨论无穷小量。

#### 无穷小量的比较

**定义 3.3.1 (无穷小量的定义)** @84

若 $\lim\limits_{x\to x_0}f(x)=0$，则称当 $x\to x_0$ 时 $f(x)$ 是**无穷小量**。

**注 (无穷小量的极限过程)** @84

无穷小量是以零为极限的变量。这里的极限过程 $x\to x_0$ 可以扩充到 $x\to x_0^+$、$x\to x_0^-$、$\infty$、$+\infty$、$-\infty$ 等情况。

**注 (高阶无穷小量)** @84

设 $u(x)$，$v(x)$ 是两个变量，当 $x\to x_0$ 时，它们都是无穷小量。为了比较两者趋于零的速度快慢，讨论 $\dfrac{u(x)}{v(x)}$ 的极限情况：

（1）若 $\lim\limits_{x\to x_0}\dfrac{u(x)}{v(x)}=0$，则表示当 $x\to x_0$ 时，$u(x)$ 趋于零的速度比 $v(x)$ 快。我们称当 $x\to x_0$ 时，$u(x)$ 关于 $v(x)$ 是**高阶无穷小量**（或 $v(x)$ 关于 $u(x)$ 是**低阶无穷小量**），记为

$$u(x)=o(v(x))\qquad(x\to x_0).$$

例如

$$\lim_{x\to0}\frac{1-\cos x}{x}=\lim_{x\to0}\frac{2\sin^2\dfrac{x}{2}}{x}=0,$$

可表示为

$$1-\cos x=o(x)\qquad(x\to0).$$

又如

$$\lim_{x\to0}\frac{\tan x-\sin x}{x^2}=\lim_{x\to0}\left(\frac{\sin x}{x\cos x}\cdot\frac{1-\cos x}{x}\right)=0,$$

可表示为

$$\tan x-\sin x=o(x^2)\qquad(x\to0).$$

**注 (有界量与同阶无穷小量)** @85

（2）若存在 $A>0$，当 $x$ 在 $x_0$ 的某个去心邻域中，成立

$$\left|\frac{u(x)}{v(x)}\right|\leqslant A,$$

则称当 $x\to x_0$ 时，$\dfrac{u(x)}{v(x)}$ 是**有界量**，记为

$$u(x)=O(v(x))\qquad(x\to x_0).$$

例如当 $x\to0$ 时，$x\sin\dfrac{1}{x}$ 与 $x$ 都是无穷小量，且 $\left|\dfrac{x\sin\frac{1}{x}}{x}\right|\leqslant 1$，从而有表示式

$$x\sin\frac{1}{x}=O(x)\qquad(x\to0).$$

若又存在 $a>0$，当 $x$ 在 $x_0$ 的某个去心邻域中，成立

$$a\leqslant\left|\frac{u(x)}{v(x)}\right|\leqslant A,$$

则称当 $x\to x_0$ 时，$u(x)$ 与 $v(x)$ 是**同阶无穷小量**。

显然，若 $\lim\limits_{x\to x_0}\dfrac{u(x)}{v(x)}=c\neq0$，则 $u(x)$ 与 $v(x)$ 必是同阶无穷小量。

**注 (等价无穷小量)** @85

（3）若 $\lim\limits_{x\to x_0}\dfrac{u(x)}{v(x)}=1$，称当 $x\to x_0$ 时，$u(x)$ 与 $v(x)$ 是**等价无穷小量**，记为

$$u(x)\sim v(x)\qquad(x\to x_0).$$

上式也可写成

$$u(x)=v(x)+o(v(x))\qquad(x\to x_0),$$

它表示当 $x\to x_0$ 时，$u(x)$ 与 $v(x)$ 并不一定相等，两者相差一个关于 $v(x)$ 的高阶无穷小量。

例如 $\lim\limits_{x\to0}\dfrac{\sin x}{x}=1$ 可表示为

$$\sin x\sim x\quad(x\to0)\quad\text{或者}\quad \sin x=x+o(x)\quad(x\to0);$$

$\lim\limits_{x\to0}\dfrac{1-\cos x}{\frac{1}{2}x^2}=\lim\limits_{x\to0}\dfrac{2\sin^2\dfrac{x}{2}}{\dfrac{x^2}{2}}=1$ 可表示为

$$1-\cos x\sim\frac{1}{2}x^2\quad(x\to0)\quad\text{或者}\quad 1-\cos x=\frac{1}{2}x^2+o(x^2)\quad(x\to0);$$

$\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{\frac{1}{2}x^3}=\lim\limits_{x\to0}\left(\dfrac{\sin x}{x\cos x}\cdot\dfrac{1-\cos x}{\dfrac{x^2}{2}}\right)=1$ 可表示为

$$\tan x-\sin x\sim\frac{1}{2}x^3\quad(x\to0)\quad\text{或者}\quad \tan x-\sin x=\frac{1}{2}x^3+o(x^3)\quad(x\to0).$$

**注 (无穷小量的阶与 $o(1)$、$O(1)$)** @86

需要注意的是，记号“$o$”“$O$”和“$\sim$”都是相对于一定的极限过程的，一般来说，在使用时应附上记号“$(x\to x_0)$”，以说明相应的极限过程。只有在意义明确，不会发生误解的前提下才能省略。

从上例子可以看出，我们往往选取 $v(x)=(x-x_0)^k$ 作为与 $u(x)$ 进行比较的无穷小量（如果极限过程是 $x\to\infty$，则选取 $v(x)=\dfrac{1}{x^k}$），这样便于得出 $u(x)$ 作为无穷小量的确切阶数。例如由 $1-\cos x\sim\dfrac{1}{2}x^2\,(x\to0)$ 可知当 $x\to0$ 时，$1-\cos x$ 是二阶无穷小量；由 $\tan x-\sin x\sim\dfrac{1}{2}x^3\,(x\to0)$ 可知当 $x\to0$ 时，$\tan x-\sin x$ 是三阶无穷小量。

我们常用

$$u(x)=o(1)\qquad(x\to x_0)$$

表示当 $x\to x_0$ 时，$u(x)$ 是无穷小量；用

$$u(x)=O(1)\qquad(x\to x_0)$$

表示当 $x\to x_0$ 时，$u(x)$ 是有界量。

例如当 $x\to0+$ 时，$\dfrac{-1}{\ln x}$ 是无穷小量，但它关于无穷小量 $x^\alpha$（$\alpha$ 为任意小的正数）总是低阶无穷小量（见下面的例 3.3.1），所以它只能表示为

$$\frac{-1}{\ln x}=o(1)\qquad(x\to0+).$$

又如当 $x\to0$ 时，$\mathrm{e}^x\sin\dfrac{1}{x}$ 是有界量，所以可表示为

$$\mathrm{e}^x\sin\frac{1}{x}=O(1)\qquad(x\to0).$$

#### 无穷大量的比较

**定义 3.3.2 (无穷大量的定义)** @86

若 $\lim\limits_{x\to x_0}f(x)=\infty$（或 $\pm\infty$），则称当 $x\to x_0$ 时，$f(x)$ 是**无穷大量**（或**正、负无穷大量**）。

定义中的极限过程同样可以扩充到 $x\to x_0^+$、$x\to x_0^-$、$\infty$、$+\infty$、$-\infty$ 等情况。

**注 (高阶无穷大量)** @86

设 $u(x)$，$v(x)$ 是两个变量，当 $x\to x_0$ 时它们都是无穷大量，为了比较两者趋于无穷大的速度，同样我们讨论 $\dfrac{u(x)}{v(x)}$ 的极限情况：

（1）若 $\lim\limits_{x\to x_0}\dfrac{u(x)}{v(x)}=\infty$，则表示当 $x\to x_0$ 时，$u(x)$ 趋于无穷大的速度比 $v(x)$ 快。我们称之为当 $x\to x_0$ 时，$u(x)$ 关于 $v(x)$ 是**高阶无穷大量**（或 $v(x)$ 关于 $u(x)$ 是**低阶无穷大量**）。

由于对任意正整数 $k$，有 $\lim\limits_{x\to+\infty}\dfrac{a^x}{x^k}=\infty\ (a>1)$ 和 $\lim\limits_{x\to+\infty}\dfrac{\ln^k x}{x}=0$（见 §1 习题 4），所以当 $x\to+\infty$ 时，$a^x\ (a>1)$ 关于 $x^k$ 是高阶无穷大量，$\ln^k x$ 关于 $x$ 是低阶无穷大量。

**注 (有界量与同阶无穷大量)** @87

（2）若存在 $A>0$，当 $x$ 在 $x_0$ 的某个去心邻域中，成立

$$\left|\frac{u(x)}{v(x)}\right|\leqslant A,$$

则称当 $x\to x_0$ 时，$\dfrac{u(x)}{v(x)}$ 是**有界量**，记为

$$u(x)=O(v(x))\qquad(x\to x_0).$$

例如当 $x\to+\infty$ 时，$x(\arctan x+\sin x)$ 与 $x$ 都是无穷大量，且 $\left|\dfrac{x(\arctan x+\sin x)}{x}\right|\leqslant 3$，从而有表示式

$$x(\arctan x+\sin x)=O(x)\qquad(x\to+\infty).$$

若又存在 $a>0$，当 $x$ 在 $x_0$ 的某个去心邻域中，成立

$$a\leqslant\left|\frac{u(x)}{v(x)}\right|\leqslant A,$$

则称当 $x\to x_0$ 时，$u(x)$ 与 $v(x)$ 是**同阶无穷大量**。

显然，若 $\lim\limits_{x\to x_0}\dfrac{u(x)}{v(x)}=c\neq0$，则 $u(x)$ 与 $v(x)$ 必是同阶无穷大量。

**注 (等价无穷大量)** @87

（3）若 $\lim\limits_{x\to x_0}\dfrac{u(x)}{v(x)}=1$，称当 $x\to x_0$ 时，$u(x)$ 与 $v(x)$ 是**等价无穷大量**，记为

$$u(x)\sim v(x)\qquad(x\to x_0).$$

例如 $\lim\limits_{x\to\infty}\dfrac{x^3\sin\frac{1}{x}}{x^2}=\lim\limits_{x\to\infty}\dfrac{\sin\frac{1}{x}}{\frac{1}{x}}=1$ 可表示为

$$x^3\sin\frac{1}{x}\sim x^2\qquad(x\to\infty).$$

对于极限 $\lim\limits_{x\to\frac{\pi}{2}^-}\left(\frac{\pi}{2}-x\right)\tan x$，令 $y=\dfrac{\pi}{2}-x$，得到

$$\lim_{x\to\frac{\pi}{2}^-}\left(\frac{\pi}{2}-x\right)\tan x=\lim_{y\to0^+}\frac{y\cos y}{\sin y}=1,$$

此即可表示为

$$\tan x\sim\frac{1}{\dfrac{\pi}{2}-x}\qquad\left(x\to\frac{\pi}{2}^-\right).$$

需要注意的是，在进行无穷大量阶的比较时，习惯上不使用记号“$o$”，但仍使用记号“$O$”和“$\sim$”。

**例 3.3.1 (对数倒数幂的阶)** @87

当 $x\to0+$ 时，对任意的正整数 $k$，$\left(\dfrac{-1}{\ln x}\right)^k$ 关于 $x$ 是低阶无穷小量。

**例 3.3.2 (指数倒数的阶)** @88

当 $x\to0+$ 时，对任意的正整数 $k$，$\mathrm{e}^{-\frac{1}{x}}$ 关于 $x^k$ 是高阶无穷小量。

#### 等价量

所谓**等价量**，就是指等价无穷小量或等价无穷大量。在极限计算中，等价量起着举足轻重的作用。下面我们通过例题，导出一些基本的等价量，并讨论它们在计算极限时的应用。

**例 3.3.3 (对数函数的等价量)** @88

$$\ln(1+x)\sim x\qquad(x\to0).$$

**例 3.3.4 (指数函数的等价量)** @88

$$\mathrm{e}^x-1\sim x\qquad(x\to0).$$

**例 3.3.5 (幂函数的等价量)** @88

$$(1+x)^\alpha-1\sim\alpha x\qquad(x\to0).$$

**注 (常用等价关系)** @88

例 3.3.3–例 3.3.5 这三个等价关系连同已经知道的 $\sin x\sim x\ (x\to0)$，是计算极限时最常用的关系式。

**例 3.3.6 (根式函数的等价量)** @88

设 $u(x)=\sqrt{x+\sqrt{x}}$。当 $x\to+\infty$ 时，

$$\lim_{x\to+\infty}\frac{\sqrt{x+\sqrt{x}}}{\sqrt{x}}=\lim_{x\to+\infty}\sqrt{1+\frac{1}{\sqrt{x}}}=1,$$

所以有 $u(x)\sim x^{\frac{1}{2}}\ (x\to+\infty)$；当 $x\to0+$ 时，

$$\lim_{x\to0+}\frac{\sqrt{x+\sqrt{x}}}{\sqrt[4]{x}}=\lim_{x\to0+}\sqrt{1+\sqrt{x}}=1,$$

所以有 $u(x)\sim x^{\frac{1}{4}}\ (x\to0+)$。

**例 3.3.7 (多项式的等价量)** @89

设 $v(x)=2x^3+3x^5$。当 $x\to\infty$ 时，$\lim\limits_{x\to\infty}\dfrac{2x^3+3x^5}{3x^5}=1$，所以有 $v(x)\sim3x^5\ (x\to\infty)$；当 $x\to0$ 时，$\lim\limits_{x\to0}\dfrac{2x^3+3x^5}{2x^3}=1$，所以有 $v(x)\sim2x^3\ (x\to0)$。

**注 (多项式的等价量)** @89

考察例 3.3.6 中的变量 $u^2(x)$ 和例 3.3.7 中的变量 $v(x)$，可以得出这样一个结论：设一个变量是由几个相互不同阶的成分相加而成的，则当它是无穷大量时，它与阶数最高的那个无穷大量成分等价；当它是无穷小量时，它与阶数最低的那个无穷小量成分等价。

下面的定理告诉我们，在计算具体的函数极限时，可以用等价的无穷小量（或无穷大量）作代换。这往往会给计算带来很大的方便。

**定理 3.3.1 (等价量替换定理)** @89

设 $u(x)$，$v(x)$ 和 $w(x)$ 在 $x_0$ 的某个去心邻域 $U$ 上有定义，且 $\lim\limits_{x\to x_0}\dfrac{v(x)}{w(x)}=1$（即 $v(x)\sim w(x)\ (x\to x_0)$），那么

（1）当 $\lim\limits_{x\to x_0}u(x)w(x)=A$ 时，$\lim\limits_{x\to x_0}u(x)v(x)=A$；

（2）当 $\lim\limits_{x\to x_0}\dfrac{u(x)}{w(x)}=A$ 时，$\lim\limits_{x\to x_0}\dfrac{u(x)}{v(x)}=A$。

定理中的极限过程 $x\to x_0$ 可以相应地改变为 $x\to x_0^+$、$x\to x_0^-$、$\infty$、$+\infty$、$-\infty$ 等情况。

**例 3.3.8 (有理式极限的等价量法)** @89

应用定理 3.3.1 得

$$\lim_{x\to\infty}\frac{a_nx^n+a_{n+1}x^{n+1}+\cdots+a_mx^m}{b_nx^n+b_{n+1}x^{n+1}+\cdots+b_mx^m}=\lim_{x\to\infty}\frac{a_mx^m}{b_mx^m}=\frac{a_m}{b_m}\qquad(a_m,b_m\neq0);$$

及

$$\lim_{x\to0}\frac{a_nx^n+a_{n+1}x^{n+1}+\cdots+a_mx^m}{b_nx^n+b_{n+1}x^{n+1}+\cdots+b_mx^m}=\lim_{x\to0}\frac{a_nx^n}{b_nx^n}=\frac{a_n}{b_n}\qquad(a_n,b_n\neq0).$$

**例 3.3.9 (含对数与正切的极限)** @89

计算 $\lim\limits_{x\to0}\dfrac{\ln(1+x^2)}{(\mathrm{e}^{2x}-1)\tan x}$。

**解** 由于 $\tan x\sim x$，$\mathrm{e}^{2x}-1\sim 2x$，$\ln(1+x^2)\sim x^2\ (x\to0)$，由定理 3.3.1 得

$$\lim_{x\to0}\frac{\ln(1+x^2)}{(\mathrm{e}^{2x}-1)\tan x}=\lim_{x\to0}\frac{x^2}{2x\cdot x}=\frac{1}{2}.$$

**例 3.3.10 (根式与指数的差式极限)** @89

计算 $\lim\limits_{x\to0}\dfrac{\sqrt{1+x}-\mathrm{e}^{\frac{x}{3}}}{\ln(1+2x)}$。

**解**

$$\begin{aligned} \lim_{x\to0}\frac{\sqrt{1+x}-\mathrm{e}^{\frac{x}{3}}}{\ln(1+2x)} &=\lim_{x\to0}\frac{\left(\sqrt{1+x}-1\right)-\left(\mathrm{e}^{\frac{x}{3}}-1\right)}{\ln(1+2x)}\\ &=\lim_{x\to0}\frac{\left[\dfrac{x}{2}+o(x)\right]-\left[\dfrac{x}{3}+o(x)\right]}{2x} =\lim_{x\to0}\frac{\dfrac{x}{6}+o(x)}{2x}=\frac{1}{12}. \end{aligned}$$

**例 3.3.11 (立方根差的极限)** @89

计算 $\lim\limits_{x\to\infty}x\left(\sqrt[3]{x^3+x}-\sqrt[3]{x^3-x}\right)$。

**解**

$$\begin{aligned} \lim_{x\to\infty}x\left(\sqrt[3]{x^3+x}-\sqrt[3]{x^3-x}\right) &=\lim_{x\to\infty}x^2\left[\left(\sqrt[3]{1+\frac{1}{x^2}}-1\right)-\left(\sqrt[3]{1-\frac{1}{x^2}}-1\right)\right]\\ &=\lim_{x\to\infty}x^2\left\{\left[\frac{1}{3x^2}+o\left(\frac{1}{x^2}\right)\right]-\left[-\frac{1}{3x^2}+o\left(\frac{1}{x^2}\right)\right]\right\}\\ &=\lim_{x\to\infty}x^2\left[\frac{2}{3x^2}+o\left(\frac{1}{x^2}\right)\right]=\frac{2}{3}. \end{aligned}$$

**例 3.3.12 (余弦幂的极限)** @90

计算 $\lim\limits_{x\to0}(\cos x)^{\frac{1}{x^2}}$。

**解**

$$\lim_{x\to0}(\cos x)^{\frac{1}{x^2}}=\lim_{x\to0}\left[1-(1-\cos x)\right]^{\frac{1}{x^2}}=\lim_{x\to0}\left(1-\frac{x^2}{2}\right)^{\frac{1}{x^2}}=\lim_{x\to0}\left[\left(1-\frac{x^2}{2}\right)^{\frac{2}{x^2}}\right]^{\frac{1}{2}}=\frac{1}{\sqrt{\mathrm{e}}}.$$

上例即例 3.2.12，读者可以发现，利用等价关系 $1-\cos x\sim\dfrac{x^2}{2}\ (x\to0)$，问题就变得简单多了。

**注 (加减运算中不能随意使用等价代换)** @90

必须注意的是，当计算中出现无穷小量（或无穷大量）相加或相减时（见例 3.3.10 与例 3.3.11），就不能不加考虑使用等价量直接进行代换。例如，在求极限 $\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}$ 时，若贸然用 $\tan x\sim x\ (x\to0)$ 与 $\sin x\sim x\ (x\to0)$ 进行代换，就会得到

$$\lim_{x\to0}\frac{\tan x-\sin x}{x^3}=\lim_{x\to0}\frac{x-x}{x^3}=0$$

的错误结论——我们已经知道 $\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}=\dfrac{1}{2}$。

事实上，虽然当 $x\to0$ 时，$\tan x$ 与 $\sin x$ 分别等价于 $x$，但这是省略了关于 $x$ 的高阶无穷小量部分后得到的等价关系，所以 $\tan x-\sin x$ 并不等于 $0$，而是等价于 $x$ 的高阶无穷小量 $\dfrac{x^3}{2}$。对这一问题，如果我们用 $\tan x=x+o(x)$ 和 $\sin x=x+o(x)$ 进行代换，则得到

$$\lim_{x\to0}\frac{\tan x-\sin x}{x^3}=\lim_{x\to0}\frac{o(x)}{x^3},$$

虽然不能据此判断极限是否存在，但至少可以避免出现上述错误。这也就是我们在例 3.3.10 和例 3.3.11 的计算中保留高阶无穷小量的缘故。

再比如，在求极限 $\lim\limits_{x\to0}\dfrac{\sqrt{1+x}-1-\dfrac{1}{2}x}{x^2}$ 时，也不能直接用 $x\to0$ 时的等价关系 $\sqrt{1+x}-1\sim\dfrac{1}{2}x$ 代入，事实上，

$$\lim_{x\to0}\frac{\sqrt{1+x}-1-\dfrac{1}{2}x}{x^2}=\lim_{x\to0}\frac{(1+x)-\left(1+\dfrac{1}{2}x\right)^2}{x^2\left(\sqrt{1+x}+1+\dfrac{1}{2}x\right)}=\lim_{x\to0}\frac{-\dfrac{1}{4}x^2}{x^2\left(\sqrt{1+x}+1+\dfrac{1}{2}x\right)}=-\frac{1}{8}.$$

（学了微分学后，可知本题要用等价无穷小量 $\sqrt{1+x}-1\sim\dfrac{1}{2}x-\dfrac{1}{8}x^2\ (x\to0)$ 来作代换。）

#### 习题（p91）

**习题 1** @91

确定 $a$ 与 $\alpha$，使下列各无穷小量或无穷大量等价于 $(\sim)\,ax^\alpha$：

(1) $u(x)=x^5-3x^4+2x^3$（$x\to0$，$x\to\infty$）；

(2) $u(x)=\dfrac{x^5+2x^2}{3x^4-x^3}$（$x\to0$，$x\to\infty$）；

(3) $u(x)=\sqrt{x}+\sqrt[3]{x^2}$（$x\to0^+$，$x\to+\infty$）；

(4) $u(x)=\sqrt{x+\sqrt{x+\sqrt{x}}}$（$x\to0^+$，$x\to+\infty$）；

(5) $u(x)=\sqrt{1+3x}-\sqrt[3]{1+2x}$（$x\to0$，$x\to+\infty$）；

(6) $u(x)=\sqrt{x^2+1}-x$（$x\to+\infty$）；

(7) $u(x)=\sqrt{x^3+x}-x^{\frac32}$（$x\to0^+$）；

(8) $u(x)=\sqrt{1+x\sqrt{x}}-e^{2x}$（$x\to0^+$）；

(9) $u(x)=\ln\cos x-\arctan x^2$（$x\to0$）；

(10) $u(x)=\sqrt{1+\tan x}-\sqrt{1-\sin x}$（$x\to0$）。

**习题 2** @91

(1) 当 $x\to+\infty$ 时，下列变量都是无穷大量，将它们从低阶到高阶进行排列，并说明理由。

$$a^x\ (a>1),\quad x^k,\quad x^\alpha\ (\alpha>0),\quad \ln^k x\ (k>0),\quad [x]!\,;$$

(2) 当 $x\to0^+$ 时，下列变量都是无穷小量，将它们从高阶到低阶进行排列，并说明理由。

$$x^\alpha\ (\alpha>0),\quad \frac{1}{\left[\dfrac1x\right]!},\quad a^{-\frac1x}\ (a>1),\quad \left(\frac1x\right)^{-\frac1x},\quad \ln^{-k}\left(\frac1x\right)\ (k>0).$$

**习题 3** @91

计算下列极限：

(1) $\lim\limits_{x\to0}\dfrac{\sqrt{1+x}-\sqrt[3]{1+2x^2}}{\ln(1+3x)}$；

(2) $\lim\limits_{x\to0^+}\dfrac{1-\sqrt{\cos x}}{1-\cos\sqrt{x}}$；

(3) $\lim\limits_{x\to+\infty}\left(\sqrt{x+\sqrt{x+\sqrt{x}}}-\sqrt{x}\right)$；

(4) $\lim\limits_{x\to+\infty}\left(\sqrt{1+x+x^2}-\sqrt{1-x+x^2}\right)$；

(5) $\lim\limits_{x\to\alpha}\dfrac{a^x-a^\alpha}{x-\alpha}$（$a>0$）；

(6) $\lim\limits_{x\to a}\dfrac{x^a-a^a}{x-a}$（$a>0$）；

(7) $\lim\limits_{x\to+\infty}x(\ln(1+x)-\ln x)$；

(8) $\lim\limits_{x\to a}\dfrac{\ln x-\ln a}{x-a}$（$a>0$）；

(9) $\lim\limits_{x\to0}(x+e^x)^{\frac1x}$；

(10) $\lim\limits_{x\to0}\left(\cos x-\dfrac{x^2}{2}\right)^{\frac{1}{x^2}}$；

(11) $\lim\limits_{n\to\infty}n(\sqrt[n]{x}-1)$（$x>0$）；

(12) $\lim\limits_{n\to\infty}n^2\left(\sqrt[n]{x}-\sqrt[n+1]{x}\right)$（$x>0$）。

### 3.4 闭区间上的连续函数（p91–99）

闭区间上的连续函数具有一些重要的性质，这些性质是开区间上的连续函数不一定具有的，它们在今后的学习中有重要的应用。

**定理 3.4.1 (有界性定理)** @92

若函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，则它在 $[a,b]$ 上有界。

**定理 3.4.2 (最值定理)** @92

若函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，则它在 $[a,b]$ 上必能取到最大值与最小值，即存在 $\xi$ 和 $\eta\in[a,b]$，对于一切 $x\in[a,b]$ 成立$$f(\xi)\le f(x)\le f(\eta).$$

**注 (开区间上的反例)** @92

开区间上的连续函数就不一定有界。例如 $f(x)=\dfrac{1}{x}$ 在开区间 $(0,1)$ 上连续，但显然是无界的。

同样，开区间上的连续函数即使有界，也不一定能取到它的最大（小）值。例如 $f(x)=x$ 在 $(0,1)$ 上连续而且有界，因而有上、下确界$$\alpha=\inf\{f(x)\mid x\in(0,1)\}=0,\qquad \beta=\sup\{f(x)\mid x\in(0,1)\}=1,$$但是 $f(x)$ 在区间 $(0,1)$ 上取不到 $\alpha=0$ 与 $\beta=1$。

**定理 3.4.3 (零点存在定理)** @93

若函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，且 $f(a)\cdot f(b)<0$，则一定存在 $\xi\in(a,b)$，使 $f(\xi)=0$。

**例 3.4.1 (多项式零点的位置)** @93

讨论多项式 $p(x)=2x^3-3x^2-3x+2$ 零点（亦称为方程 $f(x)=0$ 的"根"）的位置。

**解** 通过简单的计算，可以得到

| $x$ | $-2$ | $0$ | $1$ | $3$ || --- | --- | --- | --- | --- || $p(x)$ | $-20$ | $2$ | $-2$ | $20$ |

由此得知 $p(x)$ 的三个零点（或根）分别落在区间 $(-2,0)$，$(0,1)$ 与 $(1,3)$ 内。事实上，$$p(x)=2(x+1)\left(x-\frac{1}{2}\right)(x-2),$$它的三个零点为 $x_1=-1$，$x_2=\dfrac{1}{2}$，$x_3=2$。

**例 3.4.2 (不动点的存在性)** @94

设函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，且 $f([a,b])\subset[a,b]$，则存在 $\xi\in[a,b]$，使 $f(\xi)=\xi$。（这样的 $\xi$ 称为 $f(x)$ 的一个**不动点**。）

**注 (不动点结论中区间不能开)** @94

本例中闭区间 $[a,b]$ 不能改为开区间。例如 $f(x)=\dfrac{x}{2}$ 在开区间 $(0,1)$ 上连续，且 $f((0,1))\subset(0,1)$，但 $f(x)$ 在开区间 $(0,1)$ 中没有不动点。

**定理 3.4.4 (中间值定理)** @94

若函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，则它一定能取到最大值 $M=\max\{f(x)\mid x\in[a,b]\}$ 和最小值 $m=\min\{f(x)\mid x\in[a,b]\}$ 之间的任何一个值。

**推论 (连续函数的值域)** @94

若函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，$m$ 是最小值，$M$ 是最大值，则 $f(x)$ 的值域是闭区间$$R_f=[m,M].$$

在定理 3.2.2 中，我们利用确界存在定理证明了在 $[a,b]$ 上严格单调增加的连续函数的值域是闭区间 $[f(a),f(b)]$，显然这一结论包含在上述定理与推论中。

**定义 3.4.1 (一致连续)** @95

设函数 $f(x)$ 在区间 $X$ 上定义，若对于任意给定的 $\varepsilon>0$，存在 $\delta>0$，只要 $x',x''\in X$ 满足 $|x'-x''|<\delta$，就成立 $|f(x')-f(x'')|<\varepsilon$，则称函数 $f(x)$ 在区间 $X$ 上**一致连续**。

在上述定义中，若固定 $x''=x_0\in X$，就得到 $f(x)$ 在点 $x_0$ 的连续性。由于 $x_0$ 可以是 $X$ 中的任意一点，于是得到$$f(x)\ \text{在区间 } X \text{ 上一致连续}\ \Longrightarrow\ f(x)\ \text{在区间 } X \text{ 上连续}.$$至于反向的命题，就不一定成立。

**例 3.4.3 (正弦函数的一致连续性)** @95

$f(x)=\sin x$ 在 $(-\infty,+\infty)$ 上连续，且一致连续。

由不等式$$|\sin x'-\sin x''|=2\left|\cos\frac{x'+x''}{2}\sin\frac{x'-x''}{2}\right|\le|x'-x''|,$$对于任意给定的 $\varepsilon>0$，取 $\delta=\varepsilon$，则对任意两点 $x',x''\in(-\infty,+\infty)$，只要 $|x'-x''|<\delta$，就成立 $|\sin x'-\sin x''|\le|x'-x''|<\delta=\varepsilon$。

**例 3.4.4 (倒数函数非一致连续)** @95

$f(x)=\dfrac{1}{x}$ 在 $(0,1)$ 上连续，但非一致连续。

对任意 $x,x_0\in(0,1)$，由 $\left|\dfrac{1}{x}-\dfrac{1}{x_0}\right|<\varepsilon$ 可解得$$\delta(x_0,\varepsilon)=\min\left\{\frac{x_0^2\varepsilon}{1+x_0\varepsilon},\ \frac{x_0^2\varepsilon}{1-x_0\varepsilon}\right\}=\frac{x_0^2\varepsilon}{1+x_0\varepsilon},$$这就是 $\delta^*(x_0,\varepsilon)$。但当 $x_0\to0$ 时，有 $\delta^*(x_0,\varepsilon)\to0$；换言之，不存在对区间 $(0,1)$ 中一切点都适用的 $\delta(\varepsilon)>0$。因此 $f(x)=\dfrac{1}{x}$ 在 $(0,1)$ 上非一致连续。

需要指出，对于大部分函数，要精确解出 $\delta^*(x_0,\varepsilon)$ 往往非常困难，因而这种方法对于判断某一函数在某一区间上是否一致连续是不实用的。

**定理 3.4.5 (一致连续的数列判别法)** @96

设函数 $f(x)$ 在区间 $X$ 上定义，则 $f(x)$ 在 $X$ 上一致连续的充分必要条件是：对任何点列 $\{x_n'\}$（$x_n'\in X$）和 $\{x_n''\}$（$x_n''\in X$），只要满足 $\lim\limits_{n\to\infty}(x_n'-x_n'')=0$，就成立$$\lim_{n\to\infty}\left(f(x_n')-f(x_n'')\right)=0.$$

对例 3.4.4，只要取 $x_n'=\dfrac{1}{2n}$，$x_n''=\dfrac{1}{n}$，就有 $\lim\limits_{n\to\infty}(x_n'-x_n'')=0$，但$$\lim_{n\to\infty}\left(f(x_n')-f(x_n'')\right)=\lim_{n\to\infty}(2n-n)=\infty,$$由定理 3.4.5，即可知道 $f(x)=\dfrac{1}{x}$ 在 $(0,1)$ 上非一致连续。

**例 3.4.5 (平方函数的一致连续性)** @97

$f(x)=x^2$ 在 $[0,+\infty)$ 上非一致连续，但是在 $[0,A]$ 上一致连续（$A$ 为任意有限正数）。

当区间限制在 $[0,A]$ 时，有$$|x'^2-x''^2|=|(x'+x'')(x'-x'')|\le2A|x'-x''|,$$对于任意给定的 $\varepsilon>0$，可以取 $\delta=\dfrac{\varepsilon}{2A}>0$，对任意 $x',x''\in[0,A]$，只要 $|x'-x''|<\delta$，就成立 $|x'^2-x''^2|<\varepsilon$，即 $f(x)=x^2$ 在 $[0,A]$ 上一致连续。

通过上面几个例子可以知道，长度无限的区间，如 $[a,+\infty)$ 上的连续函数不一定一致连续；长度有限的开区间 $(a,b)$ 上的连续函数也不一定一致连续。但是对于长度有限的闭区间 $[a,b]$ 上的连续函数，有下面的著名定理。

**定理 3.4.6 (Cantor 定理)** @97

若函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，则它在 $[a,b]$ 上一致连续。

**定理 3.4.7 (有限开区间上一致连续的充要条件)** @98

函数 $f(x)$ 在有限开区间 $(a,b)$ 连续，则 $f(x)$ 在 $(a,b)$ 上一致连续的充分必要条件是：$f(a+)$ 与 $f(b-)$ 存在。

**注 (定理 3.4.7 不适用于无限区间)** @98

定理 3.4.7 不适用于无限开区间的情况。例如 $f(x)=\sin x$ 在 $(-\infty,+\infty)$ 上是一致连续的，但 $f(-\infty)$ 与 $f(+\infty)$ 都不存在。

**注 (本节五个基本定理)** @98

本节中给出的 5 个定理：有界性定理、最值定理、零点存在定理、中间值定理、Cantor 定理（即一致连续定理），是闭区间上连续函数最重要的分析性质。在证明这 5 个定理时，分别采用了确界存在定理、闭区间套定理、Bolzano–Weierstrass 定理和 Cauchy 收敛原理。事实上，由于实数系的 5 个基本定理是等价的，所以在理论上，可以采用从实数系的连续性到实数系的完备性中的任何一个定理，来证明上述闭区间上连续函数的任何一个性质，只是证明的难度稍有差别而已。

#### 习题（p99）

**习题 1** @99

证明：设函数 $f(x)$ 在 $[a,+\infty)$ 上连续，且 $\lim\limits_{x\to+\infty}f(x)=A$（有限数），则 $f(x)$ 在 $[a,+\infty)$ 有界。

**习题 2** @99

证明：若函数 $f(x)$ 在开区间 $(a,b)$ 上连续，且 $f(a+)$ 和 $f(b-)$ 存在，则它可取到介于 $f(a+)$ 和 $f(b-)$ 之间的一切中间值。

**习题 3** @99

证明：若闭区间 $[a,b]$ 上的单调有界函数 $f(x)$ 能取到 $f(a)$ 和 $f(b)$ 之间的一切值，则 $f(x)$ 是 $[a,b]$ 上的连续函数。

**习题 4** @99

应用 Bolzano-Weierstrass 定理证明闭区间上连续函数的有界性定理。

**习题 5** @99

应用闭区间套定理证明零点存在定理。

**习题 6** @99

证明方程 $x=a\sin x+b$（$a,b>0$）至少有一个正根。

**习题 7** @99

证明方程 $x^3+px+q=0$（$p>0$）有且仅有一个实根。

**习题 8** @99

证明：

(1) $\sin\dfrac1x$ 在 $(0,1)$ 上不一致连续，但在 $(a,1)$（$a>0$）上一致连续；

(2) $\sin x^2$ 在 $(-\infty,+\infty)$ 上不一致连续，但在 $[0,A]$ 上一致连续；

(3) $\sqrt{x}$ 在 $[0,+\infty)$ 上一致连续；

(4) $\ln x$ 在 $[1,+\infty)$ 上一致连续；

(5) $\cos\sqrt{x}$ 在 $[0,+\infty)$ 上一致连续。

**习题 9** @99

证明：对椭圆内的任意一点 $P$，存在椭圆过 $P$ 的一条弦，使得 $P$ 是该弦的中点。

**习题 10** @99

设函数 $f(x)$ 在 $[0,2]$ 上连续，且 $f(0)=f(2)$，证明：存在 $x,y\in[0,2]$，$y-x=1$，使得 $f(x)=f(y)$。

**习题 11** @99

若函数 $f(x)$ 在有限开区间 $(a,b)$ 上一致连续，则 $f(x)$ 在 $(a,b)$ 上有界。

**习题 12** @99

证明：

(1) 某区间上两个一致连续函数之和必定一致连续；

(2) 某区间上两个一致连续函数之积不一定一致连续。

**习题 13** @99

设函数 $f(x)$ 在 $[a,b]$ 上连续，且 $f(x)\neq0$，$x\in[a,b]$，证明 $f(x)$ 在 $[a,b]$ 上恒正或恒负。

**习题 14** @99

设函数 $f(x)$ 在 $[a,b]$ 上连续，$a\le x_1<x_2<\cdots<x_n\le b$，证明：在 $[a,b]$ 中必有 $\xi$，使得

$$f(\xi)=\frac1n\left[f(x_1)+f(x_2)+\cdots+f(x_n)\right].$$

**习题 15** @99

若函数 $f(x)$ 在 $[a,+\infty)$ 上连续，且 $\lim\limits_{x\to+\infty}f(x)=A$（有限数），则 $f(x)$ 在 $[a,+\infty)$ 上一致连续。

## 第4章 微分

### 4.1 微分和导数（p100–103）

**注 (微分概念的导出背景)** @100

人们通常所说的“微积分”实际上包含了微分和积分两个部分，本章先来讨论微分。

当一个函数的自变量有微小的改变时，它的因变量一般说来也会有一个相应的改变。微分的原始思想在于去寻找一种方法，当因变量的改变也是很微小的时候，能够简便而又比较精确地估计出这个改变量。

维持物体围绕地球作永不着地（理论上）的飞行所需要的最低速度称为**第一宇宙速度**。在中学里利用向心加速度已求出它约为 $7.9\ \mathrm{km/s}$，这里改用另一种思路推导。设卫星当前时刻在地球表面附近的 $A$ 点沿水平方向飞行，假如没有外力影响，那么它在一秒钟后本应到达 $B$ 点；但实际上它要受到地球的引力，因而实际到达的是 $C$ 点，其中 $BC=4.9\ \mathrm{m}$ 是自由落体在重力加速度作用下第一秒内走过的距离。

若卫星沿地球的一个同心圆轨道运行，则 $C$ 点与地心 $O$ 的距离等于 $A$ 点到 $O$ 的距离，于是卫星每秒飞行的距离至少为线段 $AB$ 的长度。由于 $\triangle AOB$ 是直角三角形，$OA$ 和 $OC$ 可近似取为地球的平均半径 $6\,371\ \mathrm{km}$，即 $6\,371\,000\ \mathrm{m}$，由勾股定理得

$$AB^2=(6\,371\,000+4.9)^2-(6\,371\,000)^2.$$

直接计算要作两个 $10^{13}$ 量级的数相减，工作量大且可能产生较大误差。利用平方差公式

$$AB^2=(6\,371\,000+4.9+6\,371\,000)(6\,371\,000+4.9-6\,371\,000),$$

即

$$AB^2=2\times 6\,371\,000\times 4.9+4.9^2.$$

由于 $4.9^2$ 与 $2\times 6\,371\,000\times 4.9$ 相比可以忽略不计，于是

$$AB^2\approx 2\times 6\,371\,000\times 4.9,$$

由此算出 $AB\approx 7.9\ \mathrm{km}$，这就是第一宇宙速度。

上面计算的 $AB^2$ 实际上就是函数 $y=x^2$ 在 $x=6\,371\,000$ 处，自变量出现微小改变量 $4.9$ 之后函数值的相应改变量。计算中并没有完全精确地去算

$$AB^2=2\times 6\,371\,000\times 4.9+4.9^2,$$

而是抛弃了最后一项可以忽略的量，得到了具有足够精度的计算值。这样的思想方法和处理过程恰恰就是微分概念的应用。

**定义 4.1.1 (微分)** @101

设 $y=f(x)$ 是给定的函数，在点 $x$ 附近有定义。若 $f(x)$ 的自变量在 $x$ 处产生了某个增量 $\Delta x$ 而变成 $x+\Delta x$（增量 $\Delta x$ 可正可负，但不为零），则函数值也相应地产生一个增量

$$\Delta y(x)=f(x+\Delta x)-f(x),$$

这里的 $\Delta x$ 和 $\Delta y(x)$ 分别称为自变量和因变量的**差分**（在不致混淆或无需特别指明自变量时，就将 $\Delta y(x)$ 简记为 $\Delta y$）。

对函数 $y=f(x)$ 定义域中的一点 $x_0$，若存在一个只与 $x_0$ 有关、而与 $\Delta x$ 无关的数 $g(x_0)$，使得当 $\Delta x\to 0$ 时恒成立关系式

$$\Delta y=g(x_0)\Delta x+o(\Delta x),$$

则称 $f(x)$ 在 $x_0$ 处的**微分存在**，或称 $f(x)$ 在 $x_0$ 处**可微**。若函数 $y=f(x)$ 在某一区间上的每一点都可微，则称 $f(x)$ 在该区间上**可微**。

由定义可知，若 $f(x)$ 在 $x$ 处可微，则当 $\Delta x\to 0$ 时 $\Delta y$ 也是无穷小量，且当 $g(x)\neq 0$ 时成立等价关系

$$\Delta y\sim g(x)\Delta x.$$

“$g(x)\Delta x$”这一项也称为 $\Delta y$ 的**线性主要部分**。当 $|\Delta x|$ 充分小时，用它来代替因变量的增量 $\Delta y$，所产生的偏差是很微小的。

于是，当 $f(x)$ 在 $x$ 处可微且 $\Delta x\to 0$ 时，将 $\Delta x$ 称为自变量的微分，记作 $\mathrm{d}x$；将 $\Delta y$ 的线性主要部分 $g(x)\,\mathrm{d}x$（即 $g(x)\Delta x$）称为因变量的微分，记作 $\mathrm{d}y$ 或 $\mathrm{d}f(x)$，这样就有微分关系式

$$\mathrm{d}y=g(x)\,\mathrm{d}x.$$

**例 4.1.1 (平方函数的微分)** @102

设 $y=f(x)=x^2$，对于任意一点 $x\in(-\infty,+\infty)$ 处所产生的增量 $\Delta x$，有

$$\Delta y=(x+\Delta x)^2-x^2=2x\Delta x+\Delta x^2.$$

由定义，函数 $y=x^2$ 在 $x$ 处是可微的，它的微分为

$$\mathrm{d}y=\mathrm{d}(x^2)=2x\,\mathrm{d}x,$$

这正是前面用来求出第一宇宙速度所用的近似式。

**例 4.1.2 (立方根的平方不可微)** @102

设 $y=f(x)=\sqrt[3]{x^2}$，在 $x=0$ 处，有

$$\Delta y=f(\Delta x)-f(0)=\sqrt[3]{(\Delta x)^2}.$$

当 $\Delta x\to 0$ 时，$\sqrt[3]{(\Delta x)^2}$ 趋于 $0$ 的阶比 $\Delta x$ 的阶低，因而 $\Delta y$ 绝不可能表示成 $\Delta x$ 的线性项与高阶项的和。由定义，函数 $y=\sqrt[3]{x^2}$ 在 $x=0$ 处是不可微的。

函数 $y=\sqrt[3]{x^2}$ 虽不是 $(-\infty,+\infty)$ 上的可微函数，但它在 $(-\infty,0)$ 和 $(0,+\infty)$ 上却都是可微的（留作习题）。

**注 (可微必连续)** @102

若函数 $f(x)$ 在 $x$ 处可微，则当 $\Delta x\to 0$ 时必有 $\Delta y\to 0$，即 $f(x)$ 在 $x$ 处连续，因此有**可微必定连续**的结论。但该结论的逆命题不成立：函数 $y=\sqrt[3]{x^2}$ 在 $x=0$ 处连续，却在该点不可微。

**定义 4.1.2 (导数)** @102

若函数 $y=f(x)$ 在其定义域中的一点 $x_0$ 处极限

$$\lim_{\Delta x\to 0}\frac{\Delta y}{\Delta x}=\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$$

存在，则称 $f(x)$ 在 $x_0$ 处**可导**，并称这个极限值为 $f(x)$ 在 $x_0$ 处的**导数**，记为 $f'(x_0)$（或 $y'(x_0)$，$\left.\dfrac{\mathrm{d}f}{\mathrm{d}x}\right|_{x=x_0}$，$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=x_0}$）。

若函数 $y=f(x)$ 在某一区间上的每一点都可导，则称 $f(x)$ 在该区间上**可导**。显然 $f(x)$ 在 $x_0$ 处的导数还有如下的等价定义

$$f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}.$$

函数 $f(x)$ 的所有可导点的集合是 $f(x)$ 定义域的子集，定义 4.1.2 中的导数值 $f'(x)$ 可看成定义在这一子集上的一个新的函数，称为函数 $f(x)$ 的**导函数**，记为 $f'(x)$（或 $y'(x)$，$\dfrac{\mathrm{d}f}{\mathrm{d}x}$，$\dfrac{\mathrm{d}y}{\mathrm{d}x}$）。导函数一般就简称为**导数**。

**注 (导数与微分的关系)** @103

若 $f(x)$ 在 $x$ 处可微，则它必在 $x$ 处可导，且定义 4.1.1 中的 $g(x)$ 正是它在这一点处的导数值 $f'(x)$。于是差分的无穷小量关系式和微分关系式分别成为

$$\Delta y=f'(x)\Delta x+o(\Delta x)$$

和

$$\mathrm{d}y=f'(x)\,\mathrm{d}x.$$

因此，导数也可看成函数在可微情况下因变量的微分与自变量的微分之比，所以导数又称为**微商**。这样，$\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 既可以看成一个完整的记号，也可以看成微分之间的一种除法运算。

**定理 4.1.1 (可微与可导等价)** @103

函数 $y=f(x)$ 在 $x$ 处可微的充分必要条件是它在 $x$ 处可导。

定理 4.1.1 告诉我们，对一元函数来说，它在任一点的可微性与可导性是等价的。因此，一元函数的微分与导数总是形影相随，是密切难分的“孪生兄弟”。

#### 习题（p104）

**习题 1** @104

半径为 $1\text{ cm}$ 的铁球表面要镀一层厚度为 $0.01\text{ cm}$ 的铜，试用求微分的方法算出每只球需要用铜多少克？（铜的密度为 $8.9\text{ g/cm}^3$。）

**习题 2** @104

用定义证明：函数 $y=\sqrt[3]{x^2}$ 在它的整个定义域中，除了 $x=0$ 这一点之外都是可微的。

### 4.2 导数的意义和性质（p104–110）

**注 (导数的实际意义)** @104

从微分的观点看，函数在任一点处的微分 $dy=f'(x)\,\mathrm{d}x$ 必须通过函数在该点的导数来表达和计算；而在比较复杂的情况下（如高阶微分、多元函数的微分等），由导数入手比由微分入手更容易、更简洁。

Newton 最早用导数研究力学中运动体的瞬时速度问题。设运动体在时刻 $t$ 的位移为 $s=s(t)$，在时间段 $[t,t+\Delta t]$ 中位移的改变量为 $\Delta s=s(t+\Delta t)-s(t)$，则它在 $[t,t+\Delta t]$ 中的平均速度为$$\bar v(t)=\frac{\Delta s}{\Delta t}=\frac{s(t+\Delta t)-s(t)}{\Delta t},$$而时刻 $t$ 的瞬时速度是 $\Delta t\to 0$ 时平均速度的极限$$v(t)=\lim_{\Delta t\to 0}\frac{\Delta s}{\Delta t}=\lim_{\Delta t\to 0}\frac{s(t+\Delta t)-s(t)}{\Delta t},$$即$$v(t)=s'(t),$$也就是说，运动体的速度是它的位移函数的导数。

凡是牵涉某个量的变化快慢的（如导热系数、化学反应速率、资金流动速率、人口增长率等），都可看成广义的“速度”，用导数来表达。设人口数量为 $p=p(t)$，则 $\Delta p=p(t+\Delta t)-p(t)$，$[t,t+\Delta t]$ 中的平均增长率为 $\dfrac{\Delta p}{\Delta t}$，而时刻 $t$ 的人口增长率为$$p'(t)=\lim_{\Delta t\to 0}\frac{\Delta p}{\Delta t}=\lim_{\Delta t\to 0}\frac{p(t+\Delta t)-p(t)}{\Delta t},$$即人口增长率是人口数量函数的导数。总之，导数实际上是因变量关于自变量的变化率。

**注 (切线的定义与导数的几何意义)** @106

中学解析几何中把“与圆（椭圆）只相交于一点的直线”称为切线，这一说法对一般曲线不成立：对任意常数 $a$，直线 $x=a$ 与抛物线 $y=x^2$ 只有一个交点，但它显然不是切线。

设 $y=f(x)$ 是平面上的一条光滑连续曲线，$(x,f(x))$ 是曲线上一定点，$(x+\Delta x,f(x+\Delta x))$ 是邻近的动点。过这两点的割线斜率是$$\frac{\Delta y}{\Delta x}=\frac{f(x+\Delta x)-f(x)}{\Delta x}.$$如果在点 $(x+\Delta x,f(x+\Delta x))$ 沿曲线无限趋近于点 $(x,f(x))$（即 $\Delta x\to 0$）时，这些变化的割线存在唯一的极限位置，则处于这个极限位置的直线就称为曲线 $y=f(x)$ 在点 $(x,f(x))$ 处的**切线**。

随着 $\Delta x$ 越来越接近于 $0$，$\dfrac{\Delta y}{\Delta x}$ 也越来越接近切线的斜率，因此过点 $(x,f(x))$ 的切线斜率就是极限$$\lim_{\Delta x\to 0}\frac{\Delta y}{\Delta x}=\lim_{\Delta x\to 0}\frac{f(x+\Delta x)-f(x)}{\Delta x}$$的值，即 $f(x)$ 在 $x$ 处的导数值 $f'(x)$——这就是**导数的几何意义**。

由此，曲线 $y=f(x)$ 在点 $P_0(x_0,f(x_0))$ 处的切线方程是$$y-f(x_0)=f'(x_0)(x-x_0);$$过 $P_0$ 点且与切线垂直的直线称为曲线在点 $P_0$ 处的法线，当 $f'(x_0)\neq 0$ 时法线方程是$$y-f(x_0)=-\frac{1}{f'(x_0)}(x-x_0).$$

**例 4.2.1 (抛物线切线的斜率)** @106

求抛物线 $y^2=2px\ (p>0)$ 上任意一点 $(x_0,y_0)$ 处的切线斜率。

解：设 $(x_0,y_0)$ 属于上半平面（属于下半平面时是类似的），将方程改写成$$y=f(x)=\sqrt{2px}\qquad (x\geq 0),$$则它在 $(x_0,y_0)$ 处的切线斜率为$$\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}=\lim_{\Delta x\to 0}\frac{\sqrt{2p(x_0+\Delta x)}-\sqrt{2px_0}}{\Delta x} =\sqrt{2p}\lim_{\Delta x\to 0}\frac{\Delta x}{\left(\sqrt{x_0+\Delta x}+\sqrt{x_0}\right)\Delta x}=\frac{\sqrt{p}}{\sqrt{2x_0}}.$$

由此很容易求得它在任意一点处的切线方程。

**例 4.2.2 (椭圆切线的方程)** @107

求椭圆 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1\ (a,b>0)$ 上任意一点 $(x_0,y_0)$ 处的切线方程。

解：设 $(x_0,y_0)$ 属于上半平面（属于下半平面时是类似的），将此区域中的椭圆方程改写成$$y=f(x)=\frac{b}{a}\sqrt{a^2-x^2}\qquad (-a<x<a),$$则它在 $(x_0,y_0)$ 处的切线斜率应为$$\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}=\frac{b}{a}\lim_{\Delta x\to 0}\frac{\sqrt{a^2-(x_0+\Delta x)^2}-\sqrt{a^2-x_0^2}}{\Delta x} =\frac{b}{a}\cdot\frac{-x_0}{\sqrt{a^2-x_0^2}}.$$于是它在 $(x_0,y_0)$ 处的切线方程为$$y-y_0=\frac{b}{a}\cdot\frac{-x_0}{\sqrt{a^2-x_0^2}}(x-x_0),$$注意到 $(x_0,y_0)$ 位于椭圆上，即满足$$y_0=\frac{b}{a}\sqrt{a^2-x_0^2},$$两边整理后便得到切线方程$$\frac{x_0x}{a^2}+\frac{y_0y}{b^2}=1,$$这正是平面解析几何中已知的结论。

**注 (微分的几何意义)** @108

利用导数的几何意义以及导数与微分的关系，可知微分的几何意义：它是用底边为 $\mathrm{d}x$、底角为 $\arctan f'(x)$ 的直角三角形的高 $\mathrm{d}y=f'(x)\,\mathrm{d}x$ 来近似代替 $\Delta y=f(x+\Delta x)-f(x)$，其误差是 $\mathrm{d}x$ 的高阶无穷小。

**注 (单侧导数)** @108

由于$$f'(x_0)=\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x},$$由极限存在的定义，函数 $f(x)$ 在 $x_0$ 处可导的充分必要条件是相应的左极限$$f'_-(x_0)=\lim_{\Delta x\to 0^-}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$$和右极限$$f'_+(x_0)=\lim_{\Delta x\to 0^+}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$$存在并且相等。它们分别称为 $f(x)$ 在 $x_0$ 处的**左导数**和**右导数**。换句话说，若 $f(x)$ 在 $x_0$ 处的左右导数中至少有一个不存在，或是左右导数都存在但不相等，则 $f(x)$ 在 $x_0$ 处就是不可导的。

**例 4.2.3 (绝对值函数的不可导)** @109

考察函数 $f(x)=|x|$ 在 $x=0$ 处的可导情况。

解：当 $x<0$ 时 $f(x)=|x|=-x$，所以 $f(x)$ 在 $x=0$ 处的左导数为$$f'_-(0)=\lim_{\Delta x\to 0^-}\frac{-\Delta x}{\Delta x}=-1.$$而当 $x>0$ 时 $f(x)=|x|=x$，所以 $f(x)$ 在 $x=0$ 处的右导数为$$f'_+(0)=\lim_{\Delta x\to 0^+}\frac{\Delta x}{\Delta x}=1.$$因此 $f(x)=|x|$ 在 $x=0$ 处的左右导数都存在但不相等，由定义，它在 $x=0$ 处不可导。

**例 4.2.4 (振荡函数的可导性)** @109

考察函数$$f(x)= \begin{cases} x\sin\dfrac{1}{x}, & x>0,\\[2mm] 0, & x\leq 0 \end{cases}$$在 $x=0$ 处的可导情况。

解：当 $\Delta x<0$ 时，$f(\Delta x)=0$，显然有$$f'_-(0)=\lim_{\Delta x\to 0^-}\frac{f(\Delta x)-f(0)}{\Delta x}=0,$$而当 $\Delta x>0$ 时，$$\frac{f(\Delta x)-f(0)}{\Delta x}=\frac{\Delta x\cdot\sin\dfrac{1}{\Delta x}}{\Delta x}=\sin\frac{1}{\Delta x},$$当 $\Delta x\to 0^+$ 时，上式的极限不存在，即函数在 $x=0$ 处的右导数不存在，由定义，它在这一点不可导。

**例 4.2.5 (分段函数的可导条件)** @109

设函数$$f(x)= \begin{cases} x^2+b, & x>2,\\ ax+1, & x\leq 2, \end{cases}$$确定 $a,b$，使得 $f(x)$ 在 $x=2$ 处可导。

解：要使 $f(x)$ 在 $x=2$ 处可导，首先它必须在 $x=2$ 处连续，因此$$\lim_{x\to 2^+}f(x)=\lim_{x\to 2^+}(x^2+b)=f(2),$$即$$4+b=2a+1.$$要使 $f(x)$ 在 $x=2$ 处可导，必须成立 $f'_-(2)=f'_+(2)$，由定义及上式，$$f'_-(2)=\lim_{x\to 2^-}\frac{f(x)-f(2)}{x-2}=\lim_{x\to 2^-}\frac{ax+1-(2a+1)}{x-2}=a;$$$$f'_+(2)=\lim_{x\to 2^+}\frac{f(x)-f(2)}{x-2}=\lim_{x\to 2^+}\frac{x^2+b-(4+b)}{x-2}=\lim_{x\to 2^+}\frac{x^2-4}{x-2}=4.$$因此 $a=4$。将 $a=4$ 代入 $4+b=2a+1$ 即得 $b=5$。这时 $f'(2)=4$。

**注 (闭区间上的可导性)** @110

对在闭区间 $[a,b]$ 上定义的函数 $y=f(x)$，如果 $f(x)$ 在开区间 $(a,b)$ 可导，并且 $f(x)$ 在 $x=a$ 的右导数与在 $x=b$ 的左导数存在，则称 $f(x)$ 在闭区间 $[a,b]$ **可导**。

例如例 4.2.2 中的函数 $f(x)=\dfrac{b}{a}\sqrt{a^2-x^2}$，当 $x=\pm a$ 时相应的左右导数为 $f'_-(a)=-\infty$，$f'_+(-a)=+\infty$，故 $f(x)$ 的可导区间为 $(-a,a)$；但若将函数改为 $g(x)=\sqrt{(a^2-x^2)^3}$，则 $g(x)$ 在闭区间 $[-a,a]$ 上是可导的。

另外，虽然同样都是单侧导数不存在，例 4.2.2 中的函数曲线（上半椭圆）在 $x=\pm a$ 处的切线是存在的，只是切线的倾角是 $\dfrac{\pi}{2}$ 而已；而例 4.2.4 中的函数曲线在 $x=0$ 处的右侧根本就没有切线存在。讨论问题时应注意区分这两种不同的情况。

#### 习题（p110–111）

**习题 1** @110

设 $f'(x_0)$ 存在，求下列各式的值：

（1）$\displaystyle\lim_{\Delta x\to 0}\frac{f(x_0-\Delta x)-f(x_0)}{\Delta x}$；

（2）$\displaystyle\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$；

（3）$\displaystyle\lim_{h\to 0}\frac{f(x_0+h)-f(x_0-h)}{h}$。

**习题 2** @110

（1）用定义求抛物线 $y=2x^2+3x-1$ 的导函数；

（2）求该抛物线上过点 $(-1,-2)$ 处的切线方程；

（3）求该抛物线上过点 $(-2,1)$ 处的法线方程；

（4）问该抛物线上是否有点 $(a,b)$，过该点的切线与抛物线顶点与焦点的连线平行？

**习题 3** @110

设 $f(x)$ 为 $(-\infty,+\infty)$ 上的可导函数，且在 $x=0$ 的某个邻域上成立

$$f(1+\sin x)-3f(1-\sin x)=8x+\alpha(x),$$

其中 $\alpha(x)$ 是当 $x\to 0$ 时比 $x$ 高阶的无穷小量。求曲线 $y=f(x)$ 在 $(1,f(1))$ 处的切线方程。

**习题 4** @110

证明：从椭圆的一个焦点发出的任一束光线，经椭圆反射后，反射光必定经过它的另一个焦点（如图 4.2.5）。

**习题 5** @110

证明：双曲线 $xy=a^2$ 上任一点处的切线与两坐标轴构成的直角三角形的面积恒为 $2a^2$。

**习题 6** @110

求函数在不可导点处的左导数和右导数。

（1）$y=|\sin x|$；

（2）$y=\sqrt{1-\cos x}$；

（3）$y=e^{-|x|}$；

（4）$y=|\ln(x+1)|$。

**习题 7** @110

讨论下列函数在 $x=0$ 处的可导性：

（1）$y=\begin{cases}|x|^{1+a}\sin\dfrac{1}{x}\ (a>0), & x\ne 0,\\[2mm] 0, & x=0;\end{cases}$

（2）$y=\begin{cases}x^2, & x>0,\\ ax+b, & x\le 0;\end{cases}$

（3）$y=\begin{cases}xe^x, & x>0,\\ ax^2, & x\le 0;\end{cases}$

（4）$y=\begin{cases}e^{-\frac{1}{x^2}}, & x\ne 0,\\[1mm] 0, & x=0.\end{cases}$

**习题 8** @111

设 $f(x)$ 在 $x=0$ 处可导，在什么情况下，$|f(x)|$ 在 $x=0$ 处也可导？

**习题 9** @111

设 $f(x)$ 在 $[a,b]$ 上连续，$f(a)=f(b)=0$，且 $f'_+(a)\cdot f'_-(b)>0$，证明 $f(x)$ 在 $(a,b)$ 至少存在一个零点。

**习题 10** @111

设 $f(x)$ 在有限区间 $(a,b)$ 内可导，

（1）若 $\displaystyle\lim_{x\to a^+}f(x)=\infty$，那么能否断定也有 $\displaystyle\lim_{x\to a^+}f'(x)=\infty$？

（2）若 $\displaystyle\lim_{x\to a^+}f'(x)=\infty$，那么能否断定也有 $\displaystyle\lim_{x\to a^+}f(x)=\infty$？

**习题 11** @111

设函数 $f(x)$ 满足 $f(0)=0$。证明 $f(x)$ 在 $x=0$ 处可导的充分必要条件是：存在在 $x=0$ 处连续的函数 $g(x)$，使得 $f(x)=xg(x)$，且此时成立 $f'(0)=g(0)$。

### 4.3 导数四则运算和反函数求导法则（p111–118）

**注 (从定义出发求导函数)** @111

计算一个函数的导函数的运算称为对这个函数**求导**。

一些简单函数可以直接通过导数的定义（即差商的极限形式）来求导，当然也可以直接使用微分的定义（即差分的等价无穷小关系）来求导。显然，常数函数 $y=C$ 的导数恒等于零。

**例 4.3.1 (正弦函数的导数)** @111

求 $y=\sin x$ 的导函数。

解：因为

$$\sin(x+\Delta x)-\sin x=2\cos\left(x+\frac{\Delta x}{2}\right)\sin\frac{\Delta x}{2},$$

由 $\cos x$ 的连续性与 $\sin\dfrac{\Delta x}{2}\sim\dfrac{\Delta x}{2}\ (\Delta x\to 0)$，可知

$$\lim_{\Delta x\to 0}\frac{\sin(x+\Delta x)-\sin x}{\Delta x}=\lim_{\Delta x\to 0}\cos\left(x+\frac{\Delta x}{2}\right)\cdot\lim_{\Delta x\to 0}\frac{\sin\dfrac{\Delta x}{2}}{\dfrac{\Delta x}{2}}=\cos x,$$

根据定义，即得

$$(\sin x)'=\cos x.$$

同理可得

$$(\cos x)'=-\sin x.$$

**例 4.3.2 (对数函数的导数)** @112

求 $y=\ln x$ 的导函数。

解：因为

$$\ln(x+\Delta x)-\ln x=\ln\frac{x+\Delta x}{x}=\ln\left(1+\frac{\Delta x}{x}\right),$$

由 $\ln\left(1+\dfrac{\Delta x}{x}\right)\sim\dfrac{\Delta x}{x}\ (\Delta x\to 0)$，可知

$$\lim_{\Delta x\to 0}\frac{\ln(x+\Delta x)-\ln x}{\Delta x}=\frac{1}{x}\lim_{\Delta x\to 0}\frac{\ln\left(1+\dfrac{\Delta x}{x}\right)}{\dfrac{\Delta x}{x}}=\frac{1}{x}.$$

根据定义，即有

$$(\ln x)'=\frac{1}{x}.$$

**例 4.3.3 (指数函数的导数)** @112

求 $y=\mathrm{e}^x$ 的导函数。

解：利用等价关系式 $\mathrm{e}^{\Delta x}-1\sim\Delta x\ (\Delta x\to 0)$，可得

$$\lim_{\Delta x\to 0}\frac{\mathrm{e}^{x+\Delta x}-\mathrm{e}^x}{\Delta x}=\mathrm{e}^x\cdot\lim_{\Delta x\to 0}\frac{\mathrm{e}^{\Delta x}-1}{\Delta x}=\mathrm{e}^x,$$

即有

$$(\mathrm{e}^x)'=\mathrm{e}^x.$$

进一步，利用等价关系 $a^{\Delta x}-1\sim\Delta x\cdot\ln a\ (a>0,\ a\neq 1)$，可以得到

$$(a^x)'=(\ln a)a^x.$$

由例 4.3.3，$y=\mathrm{e}^x$ 的导函数恰为它的本身，这就是高等数学中讨论指数函数和对数函数时经常将底数取成 $\mathrm{e}$ 的缘故。以后我们会知道，若一个函数的导函数等于它本身，那么这个函数与 $y=\mathrm{e}^x$ 至多相差一个常数因子，即它必为

$$y=C\mathrm{e}^x$$

的形式。

**例 4.3.4 (幂函数的导数)** @112

求幂函数 $y=x^\alpha\ (x>0)$ 的导函数，其中 $\alpha$ 为任意实数。

解：利用等价关系 $\left(1+\dfrac{\Delta x}{x}\right)^\alpha-1\sim\dfrac{\alpha\Delta x}{x}\ (\Delta x\to 0)$，有

$$\lim_{\Delta x\to 0}\frac{(x+\Delta x)^\alpha-x^\alpha}{\Delta x}=\lim_{\Delta x\to 0}\frac{x^\alpha\left[\left(1+\dfrac{\Delta x}{x}\right)^\alpha-1\right]}{x\cdot\dfrac{\Delta x}{x}}=x^{\alpha-1}\lim_{\Delta x\to 0}\frac{\left(1+\dfrac{\Delta x}{x}\right)^\alpha-1}{\dfrac{\Delta x}{x}}=\alpha x^{\alpha-1},$$

于是得到

$$(x^\alpha)'=\alpha x^{\alpha-1}.$$

注意，对于具体给定的实数 $\alpha$，幂函数 $y=x^\alpha$ 的定义域与可导范围可能扩大，例如：

$y=x^n$（$n$ 为自然数）的定义域为 $(-\infty,+\infty)$，它的导函数为

$$y'=nx^{n-1},\qquad x\in(-\infty,+\infty);$$

$y=\dfrac{1}{x^n}$（$n$ 为自然数）的定义域为 $(-\infty,0)\cup(0,+\infty)$，它的导函数为

$$y'=\frac{-n}{x^{n+1}},\qquad x\in(-\infty,0)\cup(0,+\infty);$$

$y=x^{\frac{2}{3}}$ 的定义域为 $(-\infty,+\infty)$，它的导函数为

$$y'=\frac{2}{3\sqrt[3]{x}},\qquad x\in(-\infty,0)\cup(0,+\infty);$$

$y=x^{\frac{1}{2}}$ 的定义域为 $[0,+\infty)$，它的导函数为

$$y'=\frac{1}{2\sqrt{x}},\qquad x\in(0,+\infty).$$

**定理 4.3.1 (导数的线性运算法则)** @113

设 $f(x)$ 和 $g(x)$ 在某一区间上都是可导的，则对任意常数 $c_1$ 和 $c_2$，它们的线性组合 $c_1f(x)+c_2g(x)$ 也在该区间上可导，且满足如下的线性运算关系

$$[c_1f(x)+c_2g(x)]'=c_1f'(x)+c_2g'(x).$$

对于函数 $c_1f(x)+c_2g(x)$ 的微分，也有类似的结果：

$$\mathrm{d}[c_1f(x)+c_2g(x)]=c_1\,\mathrm{d}[f(x)]+c_2\,\mathrm{d}[g(x)].$$

因为 $\log_a x=\dfrac{\ln x}{\ln a}$，由定理 4.3.1 和前面得到的对数函数的导数公式，即有

$$(\log_a x)'=\frac{1}{\ln a}(\ln x)'=\frac{1}{x\ln a}.$$

**例 4.3.5 (线性组合的导数)** @113

求 $y=5\log_a x+3\sqrt{x}$ 的导函数（$a>0,\ a\neq 1$）。

解：由定理 4.3.1 和前面得到的对数函数和幂函数的导数公式，即有

$$y'=(5\log_a x+3\sqrt{x})'=5(\log_a x)'+3(\sqrt{x})'=\frac{5}{x\ln a}+\frac{3}{2\sqrt{x}}.$$

**定理 4.3.2 (乘积的求导法则)** @113

设 $f(x)$ 和 $g(x)$ 在某一区间上都是可导的，则它们的积函数也在该区间上可导，且满足

$$[f(x)\cdot g(x)]'=f'(x)g(x)+f(x)g'(x);$$

相应的微分表达式为

$$\mathrm{d}[f(x)\cdot g(x)]=g(x)\,\mathrm{d}[f(x)]+f(x)\,\mathrm{d}[g(x)].$$

**例 4.3.6 (指数函数与三角函数的乘积)** @114

求 $y=3^x\cos x$ 的导函数。

解：由定理 4.3.2，

$$y'=(3^x\cos x)'=(3^x)'\cos x+3^x(\cos x)'=\ln 3\cdot(3^x)\cdot\cos x-3^x\sin x=3^x(\ln 3\cdot\cos x-\sin x).$$

**例 4.3.7 (正弦函数与幂函数的商)** @114

求 $y=\dfrac{\sin x}{x}$ 的导函数。

解：由定理 4.3.2，

$$y'=\left(\frac{\sin x}{x}\right)'=(\sin x)'\frac{1}{x}+\sin x\left(\frac{1}{x}\right)'=\frac{1}{x}\cos x-\frac{1}{x^2}\sin x=\frac{x\cos x-\sin x}{x^2}.$$

**定理 4.3.3 (倒数的求导法则)** @114

设 $g(x)$ 在某一区间上可导，且 $g(x)\neq 0$，则它的倒数也在该区间上可导，且满足

$$\left[\frac{1}{g(x)}\right]'=-\frac{g'(x)}{[g(x)]^2};$$

相应的微分表达形式为

$$\mathrm{d}\left[\frac{1}{g(x)}\right]=-\frac{1}{[g(x)]^2}\,\mathrm{d}[g(x)].$$

**例 4.3.8 (正割与余割的导数)** @114

求 $y=\sec x$ 的导函数。

解：因为 $\sec x=\dfrac{1}{\cos x}$，于是

$$(\sec x)'=\left(\frac{1}{\cos x}\right)'=\frac{-(\cos x)'}{\cos^2 x}=\frac{\sin x}{\cos^2 x}=\tan x\sec x.$$

同理可得

$$(\csc x)'=-\cot x\csc x.$$

**推论 (商的求导法则)** @115

设 $f(x)$ 和 $g(x)$ 在某一区间上都是可导的，且 $g(x)\neq 0$，则它们的商函数也在该区间上可导，且满足

$$\left[\frac{f(x)}{g(x)}\right]'=\frac{f'(x)g(x)-f(x)g'(x)}{[g(x)]^2};$$

这一结论的微分形式为

$$\mathrm{d}\left[\frac{f(x)}{g(x)}\right]=\frac{g(x)\,\mathrm{d}[f(x)]-f(x)\,\mathrm{d}[g(x)]}{[g(x)]^2}.$$

**例 4.3.9 (正切与余切的导数)** @115

求 $y=\tan x$ 的导函数。

解：因为 $\tan x=\dfrac{\sin x}{\cos x}$，由上述推论，

$$(\tan x)'=\left(\frac{\sin x}{\cos x}\right)'=\frac{(\sin x)'\cos x-\sin x(\cos x)'}{\cos^2 x}=\frac{\cos^2 x+\sin^2 x}{\cos^2 x}=\sec^2 x.$$

同理可得

$$(\cot x)'=-\csc^2 x.$$

**定理 4.3.4 (反函数求导定理)** @115

若函数 $y=f(x)$ 在 $(a,b)$ 上连续、严格单调、可导并且 $f'(x)\neq 0$，记 $\alpha=\min(f(a+),f(b-))$，$\beta=\max(f(a+),f(b-))$，则它的反函数 $x=f^{-1}(y)$ 在 $(\alpha,\beta)$ 上可导，且有

$$[f^{-1}(y)]'=\frac{1}{f'(x)}.$$

**例 4.3.10 (反正切与反正弦的导数)** @115

求 $y=\arctan x$ 和 $y=\arcsin x$ 的导函数。

解：容易验证 $x=\tan y$ 满足定理 4.3.4 的所有条件，将 $y=\arctan x$ 看成它的反函数，于是有

$$(\arctan x)'=\frac{1}{(\tan y)'}=\frac{1}{\sec^2 y}=\frac{1}{1+\tan^2 y}=\frac{1}{1+x^2}.$$

类似地，将 $y=\arcsin x$ 看成 $x=\sin y$ 的反函数，便可得到

$$(\arcsin x)'=\frac{1}{(\sin y)'}=\frac{1}{\cos y}=\frac{1}{\sqrt{1-\sin^2 y}}=\frac{1}{\sqrt{1-x^2}}.$$

读者不难由同样途径得到

$$(\arccos x)'=-\frac{1}{\sqrt{1-x^2}}$$

和

$$(\operatorname{arccot} x)'=-\frac{1}{1+x^2}.$$

**例 4.3.11 (双曲函数及反双曲函数的导数)** @116

求双曲函数及反双曲函数的导函数。

解：由于

$$(\mathrm{e}^{-x})'=\left(\frac{1}{\mathrm{e}^x}\right)'=\frac{-(\mathrm{e}^x)'}{(\mathrm{e}^x)^2}=\frac{-\mathrm{e}^x}{\mathrm{e}^{2x}}=-\mathrm{e}^{-x},$$

于是

$$(\operatorname{sh} x)'=\left(\frac{\mathrm{e}^x-\mathrm{e}^{-x}}{2}\right)'=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{2}=\operatorname{ch} x.$$

同理可得

$$(\operatorname{ch} x)'=\operatorname{sh} x.$$

由于 $\operatorname{th} x=\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{\mathrm{e}^x+\mathrm{e}^{-x}}=\dfrac{\operatorname{sh} x}{\operatorname{ch} x}$ 和 $\operatorname{cth} x=\dfrac{1}{\operatorname{th} x}=\dfrac{\operatorname{ch} x}{\operatorname{sh} x}$，利用定理 4.3.3 的推论，可以求得

$$(\operatorname{th} x)'=\frac{1}{\operatorname{ch}^2 x}=\operatorname{sech}^2 x$$

和

$$(\operatorname{cth} x)'=-\frac{1}{\operatorname{sh}^2 x}=-\operatorname{csch}^2 x.$$

反双曲函数的导函数可按反三角函数类似导出，如

$$(\operatorname{sh}^{-1} x)'=\frac{1}{(\operatorname{sh} y)'}=\frac{1}{\operatorname{ch} y}=\frac{1}{\sqrt{1+\operatorname{sh}^2 y}}=\frac{1}{\sqrt{1+x^2}},$$

这里利用了双曲函数的关系 $\operatorname{ch}^2 x-\operatorname{sh}^2 x=1$。作为习题，请读者自行导出其他反双曲函数的导函数

$$(\operatorname{ch}^{-1} x)'=\frac{1}{\sqrt{x^2-1}}$$

和

$$(\operatorname{th}^{-1} x)'=(\operatorname{cth}^{-1} x)'=\frac{1}{1-x^2}.$$

将双曲函数（及其反函数）的导数与三角函数（及其反函数）的相应结果加以比较的话，就可以发现，不仅双曲函数本身间的函数关系与三角函数有类似之处，而且它们（乃至它们的反函数）的导函数也有颇为相像的相互关系。

**注 (基本初等函数的导数与微分公式表)** @117

下面列出基本初等函数的导数和微分公式：

| 导函数 | 微分 || --- | --- || $(C)'=0$ | $\mathrm{d}(C)=0\cdot\mathrm{d}x=0$ || $(x^\alpha)'=\alpha x^{\alpha-1}$ | $\mathrm{d}(x^\alpha)=\alpha x^{\alpha-1}\,\mathrm{d}x$ || $(\sin x)'=\cos x$ | $\mathrm{d}(\sin x)=\cos x\,\mathrm{d}x$ || $(\cos x)'=-\sin x$ | $\mathrm{d}(\cos x)=-\sin x\,\mathrm{d}x$ || $(\tan x)'=\sec^2 x$ | $\mathrm{d}(\tan x)=\sec^2 x\,\mathrm{d}x$ || $(\cot x)'=-\csc^2 x$ | $\mathrm{d}(\cot x)=-\csc^2 x\,\mathrm{d}x$ || $(\sec x)'=\tan x\sec x$ | $\mathrm{d}(\sec x)=\tan x\sec x\,\mathrm{d}x$ || $(\csc x)'=-\cot x\csc x$ | $\mathrm{d}(\csc x)=-\cot x\csc x\,\mathrm{d}x$ || $(\arcsin x)'=\dfrac{1}{\sqrt{1-x^2}}$ | $\mathrm{d}(\arcsin x)=\dfrac{\mathrm{d}x}{\sqrt{1-x^2}}$ || $(\arccos x)'=-\dfrac{1}{\sqrt{1-x^2}}$ | $\mathrm{d}(\arccos x)=-\dfrac{\mathrm{d}x}{\sqrt{1-x^2}}$ || $(\arctan x)'=\dfrac{1}{1+x^2}$ | $\mathrm{d}(\arctan x)=\dfrac{\mathrm{d}x}{1+x^2}$ || $(\operatorname{arccot} x)'=-\dfrac{1}{1+x^2}$ | $\mathrm{d}(\operatorname{arccot} x)=-\dfrac{\mathrm{d}x}{1+x^2}$ || $(a^x)'=\ln a\cdot a^x$ | $\mathrm{d}(a^x)=\ln a\cdot a^x\,\mathrm{d}x$ || 特别地 $(\mathrm{e}^x)'=\mathrm{e}^x$ | 特别地 $\mathrm{d}(\mathrm{e}^x)=\mathrm{e}^x\,\mathrm{d}x$ || $(\log_a x)'=\dfrac{1}{\ln a}\cdot\dfrac{1}{x}$ | $\mathrm{d}(\log_a x)=\dfrac{1}{\ln a}\cdot\dfrac{\mathrm{d}x}{x}$ || 特别地 $(\ln x)'=\dfrac{1}{x}$ | 特别地 $\mathrm{d}(\ln x)=\dfrac{\mathrm{d}x}{x}$ || $(\operatorname{sh} x)'=\operatorname{ch} x$ | $\mathrm{d}(\operatorname{sh} x)=\operatorname{ch} x\,\mathrm{d}x$ || $(\operatorname{ch} x)'=\operatorname{sh} x$ | $\mathrm{d}(\operatorname{ch} x)=\operatorname{sh} x\,\mathrm{d}x$ || $(\operatorname{th} x)'=\operatorname{sech}^2 x$ | $\mathrm{d}(\operatorname{th} x)=\operatorname{sech}^2 x\,\mathrm{d}x$ || $(\operatorname{cth} x)'=-\operatorname{csch}^2 x$ | $\mathrm{d}(\operatorname{cth} x)=-\operatorname{csch}^2 x\,\mathrm{d}x$ || $(\operatorname{sh}^{-1} x)'=\dfrac{1}{\sqrt{1+x^2}}$ | $\mathrm{d}(\operatorname{sh}^{-1} x)=\dfrac{\mathrm{d}x}{\sqrt{1+x^2}}$ || $(\operatorname{ch}^{-1} x)'=\dfrac{1}{\sqrt{x^2-1}}$ | $\mathrm{d}(\operatorname{ch}^{-1} x)=\dfrac{\mathrm{d}x}{\sqrt{x^2-1}}$ || $(\operatorname{th}^{-1} x)'=(\operatorname{cth}^{-1} x)'=\dfrac{1}{1-x^2}$ | $\mathrm{d}(\operatorname{th}^{-1} x)=\mathrm{d}(\operatorname{cth}^{-1} x)=\dfrac{\mathrm{d}x}{1-x^2}$ |

从表中可以看出，所有基本初等函数的导函数都仍然是基本初等函数的有限次四则运算和复合，所以，在这些函数的定义域内，至多除去有限个点，它们不仅可导而且导函数连续。（这有限个点属于这些函数本身的定义域而不属于它们的导函数的定义域，如 $y=\sqrt[3]{x^2}$ 在整个 $(-\infty,+\infty)$ 上连续，但其导函数

$$y'=\frac{2}{3\sqrt[3]{x}}$$

在 $x=0$ 处无定义，所以它的导数存在并连续的范围仅限于 $(-\infty,0)\cup(0,+\infty)$。）

**注 (线性组合与乘积法则的推广)** @118

定理 4.3.1 和定理 4.3.2 的结论可以推广到多个函数的情况：

（1）多个函数线性组合的导函数

$$\left[\sum_{i=1}^{n}c_if_i(x)\right]'=\sum_{i=1}^{n}c_if_i'(x),$$

其中 $c_i\ (i=1,2,\cdots,n)$ 为常数。

（2）多个函数乘积的导函数

$$\left[\prod_{i=1}^{n}f_i(x)\right]'=\sum_{j=1}^{n}\left\{f_j'(x)\prod_{\substack{i=1\\ i\neq j}}^{n}f_i(x)\right\}.$$

**例 4.3.12 (多项式的导数)** @118

求 $n$ 次多项式 $y=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$ 的导函数。

解：由多个函数线性组合的导数公式

$$y'=(a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0)'=(a_nx^n)'+(a_{n-1}x^{n-1})'+\cdots+(a_1x)'+(a_0)'=na_nx^{n-1}+a_{n-1}(n-1)x^{n-2}+\cdots+a_1,$$

也就是说，$n$ 次多项式的导函数是 $n-1$ 次多项式。

**例 4.3.13 (多因子乘积的导数)** @118

求函数 $y=\mathrm{e}^x(x^2+3x-1)\arcsin x$ 的导函数。

解：由多个函数乘积的导数公式

$$y'=\left[\mathrm{e}^x(x^2+3x-1)\arcsin x\right]'$$

$$=(\mathrm{e}^x)'(x^2+3x-1)\arcsin x+\mathrm{e}^x(x^2+3x-1)'\arcsin x+\mathrm{e}^x(x^2+3x-1)(\arcsin x)'$$

$$=\mathrm{e}^x(x^2+3x-1)\arcsin x+\mathrm{e}^x(2x+3)\arcsin x+\mathrm{e}^x\frac{x^2+3x-1}{\sqrt{1-x^2}}$$

$$=\mathrm{e}^x\left[(x^2+5x+2)\arcsin x+\frac{x^2+3x-1}{\sqrt{1-x^2}}\right].$$

#### 习题（p118–119）

**习题 1** @118

用定义证明 $(\cos x)'=-\sin x$。

**习题 2** @118

证明：

（1）$(\csc x)'=-\cot x\csc x$；

（2）$(\cot x)'=-\csc^2 x$；

（3）$(\arccos x)'=-\dfrac{1}{\sqrt{1-x^2}}$；

（4）$(\operatorname{arccot} x)'=-\dfrac{1}{1+x^2}$；

（5）$(\operatorname{ch}^{-1}x)'=\dfrac{1}{\sqrt{x^2-1}}$；

（6）$(\operatorname{th}^{-1}x)'=(\operatorname{cth}^{-1}x)'=\dfrac{1}{1-x^2}$。

**习题 3** @119

求下列函数的导函数：

（1）$f(x)=3\sin x+\ln x-\sqrt{x}$；

（2）$f(x)=x\cos x+x^2+3$；

（3）$f(x)=(x^2+7x-5)\sin x$；

（4）$f(x)=x^2(3\tan x+2\sec x)$；

（5）$f(x)=e^x\sin x-4\cos x+\dfrac{3}{\sqrt{x}}$；

（6）$f(x)=\dfrac{2\sin x+x-2^x}{\sqrt[3]{x^2}}$；

（7）$f(x)=\dfrac{1}{x+\cos x}$；

（8）$f(x)=\dfrac{x\sin x-2\ln x}{\sqrt{x}+1}$；

（9）$f(x)=\dfrac{x^2+\cot x}{\ln x}$；

（10）$f(x)=\dfrac{x\sin x+\cos x}{x\sin x-\cos x}$；

（11）$f(x)=(e^x+\log_3 x)\arcsin x$；

（12）$f(x)=(\csc x-3\ln x)x^2\operatorname{sh} x$；

（13）$f(x)=\dfrac{x+\sec x}{x-\csc x}$；

（14）$f(x)=\dfrac{x+\sin x}{\arctan x}$。

**习题 4** @119

求曲线 $y=\ln x$ 在 $(e,1)$ 处的切线方程和法线方程。

**习题 5** @119

当 $a$ 取何值时，直线 $y=x$ 能与曲线 $y=\log_a x$ 相切，切点在哪里？

**习题 6** @119

求曲线 $y=x^n\ (n\in\mathbb{N}^*)$ 上过点 $(1,1)$ 的切线与 $x$ 轴的交点的横坐标 $x_n$，并求出极限 $\displaystyle\lim_{n\to\infty}y(x_n)$。

**习题 7** @119

对于抛物线 $y=ax^2+bx+c$，设集合

$$S_1=\{(x,y)\mid \text{过 }(x,y)\text{ 可以作该抛物线的两条切线}\};$$

$$S_2=\{(x,y)\mid \text{过 }(x,y)\text{ 只可以作该抛物线的一条切线}\};$$

$$S_3=\{(x,y)\mid \text{过 }(x,y)\text{ 不能作该抛物线的切线}\},$$

请分别求出这三个集合中的元素所满足的条件。

**习题 8** @119

（1）设 $f(x)$ 在 $x=x_0$ 处可导，$g(x)$ 在 $x=x_0$ 处不可导，证明 $c_1f(x)+c_2g(x)\ (c_2\ne 0)$ 在 $x=x_0$ 处也不可导。

（2）设 $f(x)$ 与 $g(x)$ 在 $x=x_0$ 处都不可导，能否断定 $c_1f(x)+c_2g(x)$ 在 $x=x_0$ 处一定可导或一定不可导？

**习题 9** @119

在上题的条件下，讨论 $f(x)g(x)$ 在 $x=x_0$ 处的可导情况。

**习题 10** @119

设 $f_{ij}(x)\ (i,j=1,2,\cdots,n)$ 为同一区间上的可导函数，证明在该区域上成立

$$\frac{\mathrm{d}}{\mathrm{d}x}\begin{vmatrix} f_{11}(x) & f_{12}(x) & \cdots & f_{1n}(x)\\ f_{21}(x) & f_{22}(x) & \cdots & f_{2n}(x)\\ \vdots & \vdots & & \vdots\\ f_{n1}(x) & f_{n2}(x) & \cdots & f_{nn}(x) \end{vmatrix} =\sum_{k=1}^{n}\begin{vmatrix} f_{11}(x) & f_{12}(x) & \cdots & f_{1n}(x)\\ \vdots & \vdots & & \vdots\\ f'_{k1}(x) & f'_{k2}(x) & \cdots & f'_{kn}(x)\\ \vdots & \vdots & & \vdots\\ f_{n1}(x) & f_{n2}(x) & \cdots & f_{nn}(x) \end{vmatrix}.$$

### 4.4 复合函数求导法则及其应用（p119–128）

**定理 4.4.1 (复合函数求导法则)** @119

设函数 $u=g(x)$ 在 $x=x_0$ 可导，而函数 $y=f(u)$ 在 $u=u_0=g(x_0)$ 处可导，则复合函数 $y=f(g(x))$ 在 $x=x_0$ 可导，且有

$$[f(g(x))]'\Big|_{x=x_0}=f'(u_0)g'(x_0)=f'(g(x_0))g'(x_0).$$

**注 (链式法则与复合函数的微分公式)** @120

复合函数的求导规则可以写成

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\mathrm{d}y}{\mathrm{d}u}\cdot\frac{\mathrm{d}u}{\mathrm{d}x},$$

一般称它为**链式法则**。

由导数与微分的关系，复合函数的微分公式为

$$\mathrm{d}[f(g(x))]=f'(u)g'(x)\,\mathrm{d}x.$$

**例 4.4.1 (幂函数的导数)** @120

求幂函数 $y=x^a\ (x>0)$ 的导函数。

解：利用对数恒等式，把 $y=x^a=\mathrm{e}^{a\ln x}$ 看成是由

$$\begin{cases}y=\mathrm{e}^u,\\ u=a\ln x\end{cases}$$

复合而成的函数，则由链式法则

$$(x^a)'=(\mathrm{e}^u)'\cdot(a\ln x)'=\left.\mathrm{e}^u\right|_{u=a\ln x}\cdot\frac{a}{x}=x^a\cdot\frac{a}{x}=ax^{a-1}.$$

**例 4.4.2 (指数函数的导数)** @120

求 $y=\mathrm{e}^{\cos x}$ 的导函数。

解：把 $y=\mathrm{e}^{\cos x}$ 看成是由

$$\begin{cases}y=\mathrm{e}^u,\\ u=\cos x\end{cases}$$

复合而成的函数，则由链式法则

$$y'=(\mathrm{e}^{\cos x})'=(\mathrm{e}^u)'\cdot(\cos x)'=\left.\mathrm{e}^u\right|_{u=\cos x}\cdot(-\sin x)=-\mathrm{e}^{\cos x}\sin x.$$

对于函数 $y=\mathrm{e}^{-x}$，令 $y=\mathrm{e}^u$，$u=-x$，便可以得到

$$\frac{\mathrm{d}}{\mathrm{d}x}\left(\mathrm{e}^{-x}\right)=\frac{\mathrm{d}}{\mathrm{d}u}\left(\mathrm{e}^u\right)\frac{\mathrm{d}u}{\mathrm{d}x}=\left.\mathrm{e}^u\right|_{u=-x}\cdot\frac{\mathrm{d}(-x)}{\mathrm{d}x}=-\mathrm{e}^{-x}.$$

**注 (复合函数求导的几点说明)** @121

读者在运算熟练之后，就可以默记 $u$ 后直接求导，而不必写出 $u$ 关于 $x$ 的表达式，如

$$\left(\sqrt{1+x^2}\right)'=\frac{1}{2\sqrt{1+x^2}}\cdot(1+x^2)'=\frac{x}{\sqrt{1+x^2}}.$$

关于复合函数的求导，指出以下几点：

（1）无论在理论分析还是解决实际问题中，遇到的函数一般都是复合函数，即便如最简单的正弦波

$$y=A\sin(\omega t+\varphi)$$

也是复合函数。因此，复合函数的链式法则是最常用的求导工具之一。

（2）上述的链式法则可以推广到多重复合函数的情况：

$$\frac{\mathrm{d}}{\mathrm{d}x}\left(f_1(f_2(f_3(\cdots f_n(x)\cdots)))\right)=\frac{\mathrm{d}f_1}{\mathrm{d}f_2}\cdot\frac{\mathrm{d}f_2}{\mathrm{d}f_3}\cdot\cdots\cdot\frac{\mathrm{d}f_{n-1}}{\mathrm{d}f_n}\cdot\frac{\mathrm{d}f_n}{\mathrm{d}x}.$$

（3）形如

$$y=f(x)=u(x)^{v(x)}$$

的函数称为**幂指函数**。对于幂指函数的求导，常采用的方法叫**对数求导法**：计算时，先对两边取对数，令

$$z(x)=\ln y=v(x)\ln u(x),$$

再分别求导。一方面，

$$z'(x)=[v(x)\ln u(x)]'=v'(x)\ln u(x)+v(x)\frac{u'(x)}{u(x)},$$

另一方面，将 $z(x)=\ln y$ 看作复合函数

$$\begin{cases}z=\ln y,\\ y=f(x),\end{cases}$$

则有

$$z'(x)=\frac{y'}{y},$$

综合两式，就得到

$$y'=y\left[v'(x)\ln u(x)+v(x)\frac{u'(x)}{u(x)}\right]=u(x)^{v(x)}\left[v'(x)\ln u(x)+v(x)\frac{u'(x)}{u(x)}\right].$$

读者应掌握这个方法的思想并会实际应用，而不必死记上面的公式。

**例 4.4.3 (三重复合函数的导数)** @121

求函数 $y=\mathrm{e}^{\sqrt{1+\cos x}}$ 的导函数。

解：将 $y=y(x)=\mathrm{e}^{\sqrt{1+\cos x}}$ 看成是由

$$\begin{cases}y=f(u)=\mathrm{e}^u,\\ u=g(v)=\sqrt{v},\\ v=h(x)=1+\cos x\end{cases}$$

复合而成的函数 $y(x)=f(g(h(x)))$，运用上面的公式，

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\mathrm{d}f}{\mathrm{d}u}\cdot\frac{\mathrm{d}g}{\mathrm{d}v}\cdot\frac{\mathrm{d}h}{\mathrm{d}x}=\mathrm{e}^u\cdot\frac{1}{2\sqrt{v}}\cdot(-\sin x)=-\frac{\mathrm{e}^{\sqrt{1+\cos x}}\sin x}{2\sqrt{1+\cos x}}.$$

**例 4.4.4 (幂指函数的导数)** @122

求函数 $y=(\sin x)^{\cos x}$ 的导函数。

解：对等式两边取对数，

$$\ln y=\cos x\ln\sin x,$$

再分别求导

$$(\ln y)'=(\cos x)'\ln\sin x+\cos x\frac{(\sin x)'}{\sin x},$$

也即

$$\frac{y'}{y}=-\sin x\ln\sin x+\cos x\frac{\cos x}{\sin x},$$

于是求得

$$y'=(\sin x)^{\cos x}\left(\frac{\cos^2 x}{\sin x}-\sin x\ln\sin x\right).$$

**注 (求导与求微分的运算规则总表)** @122

到目前为止所得到的全部求导和求微分的运算规则（包括函数的四则运算、反函数、复合函数的求导和求微分公式）可以列表如下：

| 法则 | 导数运算法则 | 微分运算法则 || --- | --- | --- || 线性组合 | $(c_1f+c_2g)'=c_1f'+c_2g'$ | $\mathrm{d}(c_1f+c_2g)=c_1\,\mathrm{d}f+c_2\,\mathrm{d}g$ || 乘法 | $(f\cdot g)'=f'g+fg'$ | $\mathrm{d}(f\cdot g)=g\,\mathrm{d}f+f\,\mathrm{d}g$ || 除法 | $\left(\dfrac{f}{g}\right)'=\dfrac{f'g-fg'}{g^2}$ | $\mathrm{d}\left(\dfrac{f}{g}\right)=\dfrac{g\,\mathrm{d}f-f\,\mathrm{d}g}{g^2}$ || 反函数 | $[f^{-1}(y)]'=\dfrac{1}{f'(x)}$ | $\mathrm{d}x=\dfrac{\mathrm{d}y}{f'(x)}=[f^{-1}(y)]'\,\mathrm{d}y$ || 复合函数 | $[f(g(x))]'=f'(u)g'(x)$ | $\mathrm{d}[f(g(x))]=f'(u)g'(x)\,\mathrm{d}x$ |

由于初等函数是由基本初等函数经过有限次四则运算和复合的产物，有了 §3 中的基本初等函数的导函数表再加上这张表，初等函数的求导和求微分问题已经得到解决。

**注 (一阶微分的形式不变性)** @122

复合函数的微分公式为

$$\mathrm{d}[f(g(x))]=f'(u)g'(x)\,\mathrm{d}x,$$

由于 $\mathrm{d}u=g'(x)\,\mathrm{d}x$，代入上式就得到它的等价表示形式

$$\mathrm{d}[f(u)]=f'(u)\,\mathrm{d}u,$$

这里 $u=g(x)$ 是中间变量，$x$ 才是真正的自变量。但我们发现，它与以 $u$ 为自变量的函数 $y=f(u)$ 的微分式

$$\mathrm{d}[f(u)]=f'(u)\,\mathrm{d}u$$

一模一样。换句话说，不论 $u$ 是自变量还是中间变量，函数 $y=f(u)$ 的微分形式是相同的，这被称为**一阶微分的形式不变性**。

这是一阶微分的一个非常重要的性质。有了这个“形式不变性”作保证，我们拿到一个函数 $y=f(u)$ 之后，就可以按 $u$ 是自变量去求得它的微分 $f'(u)\,\mathrm{d}u$，而无须顾忌此时 $u$ 究竟真的是自变量，还是一个受自变量 $x$ 制约的中间变量。

**注 (隐函数求导与求微分)** @123

从第一章中已经知道，在满足一定的条件下（我们将在学习多元函数的微分学时再来详细探讨这些条件），方程

$$F(x,y)=0$$

决定了一个 $y$ 关于 $x$ 的函数 $y=y(x)$，我们称它为**隐函数**。有些隐函数可以通过某种方法解出 $y$ 关于 $x$ 的一般变化规律，化成显函数 $y=f(x)$ 形式（称为隐函数的**显化**），如椭圆的标准方程

$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$$

确定了上下半平面上的两个显函数

$$y=\pm\frac{b}{a}\sqrt{a^2-x^2}\qquad (-a\leq x\leq a).$$

但是更多的是隐函数不能被显化的情况，如高次的二元代数方程

$$F(x,y)=y^5+ax^2y^4+bxy^2+cxy+d=0,$$

尽管由代数基本定理，对任意实数 $x$，至少存在一个实数 $y$ 使得 $F(x,y)=0$，即 $F(x,y)=0$ 至少决定了一个 $y$ 关于 $x$ 的隐函数，但由 Galois 理论，一般不能找到它的显函数形式。

对于隐函数的求导与求微分问题，可以利用复合函数的求导法则或一阶微分的形式不变性来求得，而无须从隐函数解出显函数。

**例 4.4.5 (隐函数的导数)** @123

求由方程 $\mathrm{e}^{xy}+x^2y-1=0$ 确定的隐函数 $y=y(x)$ 的导函数 $y'(x)$。

解：对方程

$$\mathrm{e}^{xy}+x^2y-1=0$$

的两边关于 $x$ 求导，注意到 $y$ 是 $x$ 的函数，由复合函数的求导法则

$$(\mathrm{e}^{xy}+x^2y-1)'=(\mathrm{e}^{xy})(xy)'+(x^2y)'=(\mathrm{e}^{xy})(y+xy')+(2xy+x^2y')=0,$$

解出

$$y'=-\frac{\mathrm{e}^{xy}y+2xy}{\mathrm{e}^{xy}x+x^2}=-\frac{(\mathrm{e}^{xy}+2x)y}{(\mathrm{e}^{xy}+x)x}.$$

**例 4.4.6 (用微分求隐函数的导数)** @123

求由方程 $\sin y^2=\cos\sqrt{x}$ 确定的隐函数 $y=y(x)$ 的导函数 $y'(x)$。

解：对方程

$$\sin y^2=\cos\sqrt{x}$$

的两边求微分，

$$\mathrm{d}(\sin y^2)=\mathrm{d}(\cos\sqrt{x}).$$

对等式的左边应用一阶微分的形式不变性，得到

$$\mathrm{d}(\sin y^2)=\cos y^2\cdot 2y\,\mathrm{d}y,$$

而等式的右边为

$$\mathrm{d}(\cos\sqrt{x})=-\frac{\sin\sqrt{x}}{2\sqrt{x}}\,\mathrm{d}x,$$

所以

$$2y(\cos y^2)\,\mathrm{d}y=-\frac{\sin\sqrt{x}}{2\sqrt{x}}\,\mathrm{d}x,$$

即得到 $y$ 的导数

$$\frac{\mathrm{d}y}{\mathrm{d}x}=-\frac{\sin\sqrt{x}}{4\sqrt{x}\,y(\cos y^2)}.$$

注意本例也可以通过对方程两边求导，利用复合函数的求导法则来求得。读者也可对本例中的隐函数的显式形式

$$y=\pm\sqrt{\arcsin(\cos\sqrt{x})}$$

直接求导函数 $y'(x)$，并将运算过程加以比较。

对方程两边同时求导或求微分的方法，无论对于显函数、可显化的隐函数抑或不可显化的隐函数都能有效地使用，可以说是最重要的方法之一。要提醒注意的是，在用求导的方法时，要将 $y$ 看作是 $x$ 的函数，从而利用复合函数的求导法则；至于求微分的方法，在目前阶段，只适用于一部分隐函数，而对于一般的隐函数，则要用到多元函数的一阶微分形式不变性，这将在多元函数的微分学部分加以讨论。

这样求出的导函数中大多仍然含有隐函数 $y$，但就具体使用而言，一般来说是无妨于事的，相反有时使用起来更为方便。

**例 4.4.7 (隐函数曲线的切线)** @124

求由方程 $\mathrm{e}^{x+y}-xy-\mathrm{e}=0$ 所确定的隐函数曲线在点 $(0,1)$ 处的切线方程。

解：对方程

$$\mathrm{e}^{x+y}-xy-\mathrm{e}=0$$

的两边关于 $x$ 求导，经与例 4.4.5 同样的过程，得到

$$y'=\frac{y-\mathrm{e}^{x+y}}{\mathrm{e}^{x+y}-x}.$$

因为点 $(0,1)$ 位于隐函数所确定的曲线上，将 $x=0$ 和 $y=1$ 代入 $y'$ 的表达式，即得

$$y'(0)=\frac{1-\mathrm{e}}{\mathrm{e}},$$

于是得到曲线 $y=y(x)$ 在点 $(0,1)$ 处的切线方程为

$$y=\left(\frac{1-\mathrm{e}}{\mathrm{e}}\right)x+1.$$

**注 (复合函数求导法则的其他应用)** @124

复合函数的求导法则给出了一个相当一般的求导方法，许多求导公式都可以看成是它的特例。

例如，可以将 $y=\dfrac{1}{g(x)}$ 看成是由

$$\begin{cases}y=\dfrac{1}{u},\\ u=g(x)\end{cases}$$

复合而成的函数，则由复合函数的求导公式，

$$\left(\frac{1}{g(x)}\right)'=\left(\frac{1}{u}\right)'\cdot g'(x)=-\frac{g'(x)}{u^2}=-\frac{g'(x)}{[g(x)]^2},$$

这就是前面得到的函数的倒数的求导公式。

再比如，假定 $y=f(x)$ 满足反函数求导定理的条件，将它的反函数记为 $x=f^{-1}(y)$，则成立

$$x=f^{-1}(f(x)).$$

对这个式子两边求导，右边利用链式法则，即有

$$1=(x)'=[f^{-1}(f(x))]'=[f^{-1}(y)]'\cdot f'(x),$$

或者写成

$$[f^{-1}(y)]'=\frac{1}{f'(x)},$$

这正是反函数求导定理的结论。因此，反函数求导公式也可以看成是复合函数求导法则的特殊情况。

作为一个实际应用的例子，下面我们用它来导出参数形式的函数的导数公式。设自变量 $x$ 和因变量 $y$ 的函数关系由参数形式

$$\begin{cases}x=\varphi(t),\\ y=\psi(t),\end{cases}\qquad \alpha\leq t\leq\beta$$

确定，其中 $\varphi(t)$ 和 $\psi(t)$ 都是 $t$ 的可微函数，$\varphi(t)$ 严格单调且 $\varphi'(t)\neq 0$。

由反函数求导法则（定理 4.3.4），可知 $x=\varphi(t)$ 的反函数 $t=\varphi^{-1}(x)$ 存在，且成立

$$\left(\varphi^{-1}(x)\right)'=\frac{1}{\varphi'(t)},$$

这样，$y$ 关于 $x$ 的函数关系可以写成

$$y=\psi(t)=\psi\left(\varphi^{-1}(x)\right),$$

由复合函数求导法则，即得到

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\mathrm{d}y}{\mathrm{d}t}\cdot\frac{\mathrm{d}t}{\mathrm{d}x}=\frac{\mathrm{d}(\psi(t))}{\mathrm{d}t}\cdot\frac{\mathrm{d}\left(\varphi^{-1}(x)\right)}{\mathrm{d}x}=\frac{\psi'(t)}{\varphi'(t)},$$

这就是**参数形式的函数的导数公式**，它也可以看成是由微分形式

$$\begin{cases}\mathrm{d}y=\psi'(t)\,\mathrm{d}t,\\ \mathrm{d}x=\varphi'(t)\,\mathrm{d}t\end{cases}$$

两边分别相除的结果。

**例 4.4.8 (摆线的导数)** @125

求由参数方程

$$\begin{cases}x=t-\sin t,\\ y=1-\cos t,\end{cases}\qquad 0\leq t\leq\pi$$

确定的函数 $y=f(x)$ 的导函数 $y'$。

解：这是位于上半平面与 $x$ 轴相切的单位圆沿 $x$ 轴无滑动地滚动一周时，圆周上的一点的运动轨迹，也就是摆线（即旋轮线）的方程（如图 1.2.6 和图 7.4.7）。

由参数形式的函数的求导公式，即得

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{(1-\cos t)'}{(t-\sin t)'}=\frac{\sin t}{1-\cos t}=\cot\frac{t}{2}.$$

**例 4.4.9 (抛射体的飞行倾角)** @126

设抛射体运动在 $t=0$ 时刻的水平速度和垂直速度分别等于 $v_1$ 和 $v_2$，问在什么时刻该物体的飞行倾角恰与地面平行？

解：将抛射体运动视为水平方向和垂直方向上的运动的合成，即得参数方程

$$\begin{cases}x=v_1t,\\ y=v_2t-\dfrac{1}{2}gt^2,\end{cases}\qquad 0\leq t\leq\frac{2v_2}{g}.$$

于是，由导数的几何意义，如图 4.4.1，物体在任一时刻 $t$ 的飞行倾角 $\theta$ 应为

$$\theta=\arctan\left.\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)\right|_{x=v_1t}=\arctan\frac{\left(v_2t-\dfrac{1}{2}gt^2\right)'}{(v_1t)'}=\arctan\frac{v_2-gt}{v_1}.$$

显然，要使飞行倾角与地面平行，即 $\theta=0$，只要 $\dfrac{v_2-gt}{v_1}=0$，即解得

$$t=\frac{v_2}{g},$$

这是我们在中学力学中熟知的结果。

**注 (显式、隐式与参数表示的比较)** @126

最后指出，显式表示、隐式表示和参数表示是表达函数的三种重要形式，各有不同的适用场合，有很多函数只能用其中的某一种来表达。即使有些函数能够用它们中的任何一种来表达，运算的难易和繁简程度也可以大相径庭，因此必须全面地掌握相应的求导公式，根据实际情况选择使用。

举一个简单的例子，如果想求出椭圆上某一点的导数，既可以从它的显函数形式

$$y=\pm\frac{b}{a}\sqrt{a^2-x^2}\qquad (-a\leq x\leq a)$$

入手，得到

$$y'=\pm\frac{b}{a}\cdot\frac{1}{2}\cdot\frac{-2x}{\sqrt{a^2-x^2}}=\mp\frac{b}{a}\cdot\frac{x}{\sqrt{a^2-x^2}}\left(=-\frac{b^2}{a^2}\cdot\frac{x}{\pm\dfrac{b}{a}\sqrt{a^2-x^2}}=-\frac{b^2}{a^2}\cdot\frac{x}{y}\right);$$

也可以通过它的参数方程

$$\begin{cases}x=a\cos t,\\ y=b\sin t,\end{cases}\qquad 0\leq t\leq 2\pi,$$

由参数形式的函数的求导公式，得到

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{(b\sin t)'}{(a\cos t)'}=\frac{b\cos t}{-a\sin t}\left(=-\frac{b^2(a\cos t)}{a^2(b\sin t)}=-\frac{b^2}{a^2}\cdot\frac{x}{y}\right);$$

但最简洁的是从它的标准方程即隐函数

$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$$

入手，利用复合函数的求导法则或一阶微分形式的不变性，由

$$\mathrm{d}\left(\frac{x^2}{a^2}\right)+\mathrm{d}\left(\frac{y^2}{b^2}\right)=\frac{2x}{a^2}\,\mathrm{d}x+\frac{2y}{b^2}\,\mathrm{d}y=0,$$

就直接得出

$$y'=\frac{\mathrm{d}y}{\mathrm{d}x}=-\frac{b^2}{a^2}\cdot\frac{x}{y}.$$

#### 习题（p127–129）

**习题 1** @127

求下列函数的导数：

（1）$y=(2x^2-x+1)^2$；

（2）$y=e^{2x}\sin 3x$；

（3）$y=\dfrac{1}{\sqrt{1+x^3}}$；

（4）$y=\sqrt{\dfrac{\ln x}{x}}$；

（5）$y=\sin x^3$；

（6）$y=\cos\sqrt{x}$；

（7）$y=\sqrt{x+1}-\ln(x+\sqrt{x+1})$；

（8）$y=\arcsin(e^{-x^2})$；

（9）$y=\ln\left(x^2-\dfrac{1}{x^2}\right)$；

（10）$y=\dfrac{1}{(2x^2+\sin x)^2}$；

（11）$y=\dfrac{1+\ln^2 x}{x\sqrt{1-x^2}}$；

（12）$y=\dfrac{x}{\sqrt{1+\csc x^2}}$；

（13）$y=\dfrac{2}{\sqrt[3]{2x^2-1}}+\dfrac{3}{\sqrt[4]{3x^3+1}}$；

（14）$y=e^{-\sin^2 x}$；

（15）$y=x\sqrt{a^2-x^2}+\dfrac{x}{\sqrt{a^2-x^2}}$。

**习题 2** @127

求下列函数的导数：

（1）$y=\ln\sin x$；

（2）$y=\ln(\csc x-\cot x)$；

（3）$y=\dfrac{1}{2}\left(x\sqrt{a^2-x^2}+a^2\arcsin\dfrac{x}{a}\right)$；

（4）$y=\ln(x+\sqrt{x^2+a^2})$；

（5）$y=\dfrac{1}{2}\left(x\sqrt{x^2-a^2}-a^2\ln(x+\sqrt{x^2-a^2})\right)$。

**习题 3** @127

设 $f(x)$ 可导，求下列函数的导数：

（1）$f(\sqrt[3]{x^2})$；

（2）$f\left(\dfrac{1}{\ln x}\right)$；

（3）$\sqrt{f(x)}$；

（4）$\arctan f(x)$；

（5）$f(f(e^{x^2}))$；

（6）$\sin(f(\sin x))$；

（7）$f\left(\dfrac{1}{f(x)}\right)$；

（8）$\dfrac{1}{f(f(x))}$。

**习题 4** @128

用对数求导法求下列函数的导数：

（1）$y=x^x$；

（2）$y=(x^3+\sin x)^{\frac{1}{x}}$；

（3）$y=\cos^x x$；

（4）$y=\ln^x(2x+1)$；

（5）$y=x\dfrac{\sqrt{1-x^2}}{\sqrt{1+x^3}}$；

（6）$y=\displaystyle\prod_{i=1}^{n}(x-x_i)$；

（7）$y=\sin x^{\sqrt{x}}$。

**习题 5** @128

对下列隐函数求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：

（1）$y=x+\arctan y$；

（2）$y+xe^y=1$；

（3）$\sqrt{x-\cos y}=\sin y-x$；

（4）$xy-\ln(y+1)=0$；

（5）$e^{x^2+y}-xy^2=0$；

（6）$\tan(x+y)-xy=0$；

（7）$2y\sin x+x\ln y=0$；

（8）$x^3+y^3-3axy=0$。

**习题 6** @128

设所给的函数可导，证明：

（1）奇函数的导函数是偶函数；偶函数的导函数是奇函数；

（2）周期函数的导函数仍是周期函数。

**习题 7** @128

求曲线 $xy+\ln y=1$ 在 $M(1,1)$ 点的切线和法线方程。

**习题 8** @128

对下列参数形式的函数求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：

（1）$\begin{cases}x=at^2,\\ y=bt^3;\end{cases}$

（2）$\begin{cases}x=1-t^2,\\ y=t-t^3;\end{cases}$

（3）$\begin{cases}x=t^2\sin t,\\ y=t^2\cos t;\end{cases}$

（4）$\begin{cases}x=ae^{-t},\\ y=be^t;\end{cases}$

（5）$\begin{cases}x=a\cos^3 t,\\ y=a\sin^3 t;\end{cases}$

（6）$\begin{cases}x=\operatorname{sh} at,\\ y=\operatorname{ch} bt;\end{cases}$

（7）$\begin{cases}x=\dfrac{t+1}{t},\\[2mm] y=\dfrac{t-1}{t};\end{cases}$

（8）$\begin{cases}x=\sqrt{1+t},\\ y=\sqrt{1-t};\end{cases}$

（9）$\begin{cases}x=e^{-2t}\cos^2 t,\\ y=e^{-2t}\sin^2 t;\end{cases}$

（10）$\begin{cases}x=\ln(1+t^2),\\ y=t-\arctan t.\end{cases}$

**习题 9** @128

求曲线 $x=\dfrac{2t+t^2}{1+t^3},\ y=\dfrac{2t-t^2}{1+t^3}$ 上与 $t=1$ 对应的点处的切线和法线方程。

**习题 10** @128

设方程 $\begin{cases}e^t=3t^2+2t+1,\\ t\sin y-y+\dfrac{\pi}{2}=0\end{cases}$ 确定 $y$ 为 $x$ 的函数，其中 $t$ 为参变量，求 $\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=0}$。

**习题 11** @128

证明曲线

$$\begin{cases}x=a(\cos t+t\sin t),\\ y=a(\sin t-t\cos t)\end{cases}$$

上任一点的法线到原点的距离等于 $|a|$。

**习题 12** @128

设函数 $u=g(x)$ 在 $x=x_0$ 处连续，$y=f(u)$ 在 $u=u_0=g(x_0)$ 处连续。请举例说明，在以下情况中，复合函数 $y=f(g(x))$ 在 $x=x_0$ 处并非一定不可导：

（1）$u=g(x)$ 在 $x_0$ 处可导，而 $y=f(u)$ 在 $u_0$ 处不可导；

（2）$u=g(x)$ 在 $x_0$ 处不可导，而 $y=f(u)$ 在 $u_0$ 处可导；

（3）$u=g(x)$ 在 $x_0$ 处不可导，$y=f(u)$ 在 $u_0$ 处也不可导。

**习题 13** @129

设函数 $f(u),g(u)$ 和 $h(u)$ 可微，且 $h(u)>1$，$u=\varphi(x)$ 也是可微函数，利用一阶微分的形式不变性求下列复合函数的微分：

（1）$f(u)g(u)h(u)$；

（2）$\dfrac{f(u)g(u)}{h(u)}$；

（3）$h(u)^{g(u)}$；

（4）$\log_{h(u)}g(u)$；

（5）$\arctan\left[\dfrac{f(u)}{h(u)}\right]$；

（6）$\dfrac{1}{\sqrt{f^2(u)+h^2(u)}}$。

### 4.5 高阶导数和高阶微分（p129–139）

**注 (高阶导数的实际背景)** @129

一个函数的导数仍然是一个函数，因此若有必要的话，可以对它继续进行求导。

Newton 在研究物体的运动规律时发现，一个受力物体的速度的改变量 $\Delta v=v(t+\Delta t)-v(t)$ 与所受的力 $F$ 及受力的时间 $\Delta t$ 成正比，而与它的质量 $m$ 成反比；在定义了合适的单位之后，其比例系数可以取为 $1$，即$$F\Delta t=m\Delta v,$$这就是熟悉的冲量定律。将上式改写成$$F=m\frac{\Delta v}{\Delta t},$$对于匀变速运动来讲，相同时间中的速度改变量 $\dfrac{\Delta v}{\Delta t}$ 是常数，记这个常数为 $a$，就得到了著名的 Newton 第二运动定律在中学物理中的形式$$F=ma.$$

在一般的变速运动中，加速度 $a$ 并非是常值，而是随时间变化而变化的函数 $a(t)$；物体在时刻 $t$ 的瞬时加速度应为当 $\Delta t\to 0$ 时它的平均加速度 $\dfrac{\Delta v}{\Delta t}$ 的极限值，即$$a(t)=\lim_{\Delta t\to 0}\frac{\Delta v}{\Delta t}=\lim_{\Delta t\to 0}\frac{v(t+\Delta t)-v(t)}{\Delta t}=v'(t),$$也就是说，加速度函数 $a(t)$ 是速度函数 $v(t)$ 的导函数。而 $v(t)$ 是位移函数 $s(t)$ 的导函数，那么 $a(t)$ 就成了 $s(t)$ 的导函数的导函数，我们将它称为 $s(t)$ 的**二阶导数**。（与此同时，Leibniz 也引进并运用二阶导数来研究曲线的曲率问题。）

**定义 4.5.1 (n 阶导数)** @130

设 $y=f(x)$ 可导，若它的导数 $f'(x)$（或 $y'(x)$，$\dfrac{\mathrm{d}f}{\mathrm{d}x}$，$\dfrac{\mathrm{d}y}{\mathrm{d}x}$）仍是个可导函数，则 $f'(x)$ 的导数 $\left[f'(x)\right]'$（或 $\left[y'(x)\right]'$，$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{\mathrm{d}f}{\mathrm{d}x}\right)$，$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)$）被称为 $f(x)$ 的**二阶导数**，记为$$f''(x)\quad\left(\text{或}\ y''(x),\ \frac{\mathrm{d}^2f}{\mathrm{d}x^2},\ \frac{\mathrm{d}^2y}{\mathrm{d}x^2}\right),$$这时我们称 $f(x)$ 是**二阶可导函数**（简称 $f(x)$ 二阶可导）或者 $f(x)$ 的二阶导数存在。

若 $f''(x)$ 仍是个可导函数，则它的导数被称为 $f(x)$ 的**三阶导数**，记为$$f'''(x)\quad\left(\text{或}\ y'''(x),\ \frac{\mathrm{d}^3f}{\mathrm{d}x^3},\ \frac{\mathrm{d}^3y}{\mathrm{d}x^3}\right),$$并称 $f(x)$ 是三阶可导函数（简称 $f(x)$ 三阶可导）或者 $f(x)$ 的三阶导数存在。

以此类推，可以定义一般的 $n$ 阶导数（$n\geq 2$ 时称为**高阶导数**）：

设函数 $y=f(x)$ 的 $n-1$ 阶导数 $f^{(n-1)}(x)$（或 $y^{(n-1)}(x)$，$\dfrac{\mathrm{d}^{n-1}f}{\mathrm{d}x^{n-1}}$，$\dfrac{\mathrm{d}^{n-1}y}{\mathrm{d}x^{n-1}}$）（$n=2,3,\cdots$）仍是个可导函数，则它的导数 $\left[f^{(n-1)}(x)\right]'$（或 $\left[y^{(n-1)}(x)\right]'$，$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{\mathrm{d}^{n-1}f}{\mathrm{d}x^{n-1}}\right)$，$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{\mathrm{d}^{n-1}y}{\mathrm{d}x^{n-1}}\right)$）被称为 $f(x)$ 的 $n$ 阶导数，记为$$f^{(n)}(x)\quad\left(\text{或}\ y^{(n)}(x),\ \frac{\mathrm{d}^nf}{\mathrm{d}x^n},\ \frac{\mathrm{d}^ny}{\mathrm{d}x^n}\right),$$并称 $f(x)$ 是**$n$ 阶可导函数**（简称 $f(x)$ $n$ 阶可导）或者 $f(x)$ 的 $n$ 阶导数存在。

显然，若 $f(x)$ 的 $n$ 阶导数存在，则它的低于 $n$ 阶的导数都存在。

利用上述记号，加速度函数可以写成$$a(t)=s''(t)=\frac{\mathrm{d}^2s}{\mathrm{d}t^2},$$于是 Newton 第二运动定律可以写成$$F=m\frac{\mathrm{d}^2s}{\mathrm{d}t^2}.$$可见，高阶导数与一阶导数一样，也完全来自研究实际问题的需要。由高阶导数的定义，只要按求导法则对 $f(x)$ 逐次求导，就能得到它的任意阶的导函数。

**例 4.5.1 (指数函数的 n 阶导数)** @130

求 $y=\mathrm{e}^x$ 的 $n$ 阶导函数。

解：由$$(\mathrm{e}^x)'=\mathrm{e}^x,$$显然有$$(\mathrm{e}^x)'=(\mathrm{e}^x)''=(\mathrm{e}^x)'''=\cdots=(\mathrm{e}^x)^{(n)}=\mathrm{e}^x.$$类似可以得到$$(a^x)^{(n)}=(\ln a)^n a^x.$$

**例 4.5.2 (正弦、余弦函数的 n 阶导数)** @130

求 $y=\sin x$ 和 $y=\cos x$ 的 $n$ 阶导函数。

解：因为$$(\sin x)'=\cos x=\sin\left(x+\frac{\pi}{2}\right),$$利用复合函数的求导法则$$(\sin x)''=\left(\sin\left(x+\frac{\pi}{2}\right)\right)'=\cos\left(x+\frac{\pi}{2}\right)=\sin\left(x+\frac{2\pi}{2}\right),$$这样以此类推，用数学归纳法容易证明$$(\sin x)^{(n)}=\sin\left(x+\frac{n\pi}{2}\right).$$同理，$y=\cos x$ 的 $n$ 阶导数为$$(\cos x)^{(n)}=\cos\left(x+\frac{n\pi}{2}\right).$$

**例 4.5.3 (幂函数的 n 阶导数)** @131

求幂函数 $y=x^m$（$m$ 是正整数）的 $n$ 阶导函数。

解：由幂函数的导函数形式，有$$(x^m)'=mx^{m-1},$$$$(x^m)''=m(m-1)x^{m-2},$$$$(x^m)'''=m(m-1)(m-2)x^{m-3},$$因此，不难得到它的 $n$ 阶导函数的一般形式为$$(x^m)^{(n)}=\begin{cases}m(m-1)\cdots(m-n+1)x^{m-n}, & n\leq m,\\ 0, & n>m.\end{cases}$$特别地$$(x^m)^{(m)}=m!.$$

**例 4.5.4 (对数函数的 n 阶导数)** @131

求 $y=\ln x$ 的 $n$ 阶导函数。

解：因为$$(\ln x)'=\frac{1}{x}=x^{-1},$$于是$$(\ln x)''=(x^{-1})'=-x^{-2},$$$$(\ln x)'''=(-x^{-2})'=2x^{-3},$$$$(\ln x)^{(4)}=(2x^{-3})'=-3\cdot 2x^{-4},$$以此类推就可以导出它的一般规律$$(\ln x)^{(n)}=(-1)^{n-1}(n-1)\cdot(n-2)\cdot\cdots\cdot 3\cdot 2x^{-n}=(-1)^{n-1}\frac{(n-1)!}{x^n}.$$我们还附带地得到了$$\left(\frac{1}{x}\right)^{(n)}=(\ln x)^{(n+1)}=(-1)^n\frac{n!}{x^{n+1}}.$$

**定理 4.5.1 (线性组合的高阶导数)** @132

设 $f(x)$ 和 $g(x)$ 都是 $n$ 阶可导的，则对任意常数 $c_1$ 和 $c_2$，它们的线性组合 $c_1f(x)+c_2g(x)$ 也是 $n$ 阶可导的，且满足如下的线性运算关系$$\left[c_1f(x)+c_2g(x)\right]^{(n)}=c_1f^{(n)}(x)+c_2g^{(n)}(x).$$这个结论可以推广到多个函数线性组合的情况：$$\left[\sum_{i=1}^{m}c_if_i(x)\right]^{(n)}=\sum_{i=1}^{m}c_if_i^{(n)}(x).$$

**定理 4.5.2 (Leibniz 公式)** @132

设 $f(x)$ 和 $g(x)$ 都是 $n$ 阶可导函数，则它们的积函数也 $n$ 阶可导，且成立公式$$\left[f(x)\cdot g(x)\right]^{(n)}=\sum_{k=0}^{n}\mathrm{C}_n^k f^{(n-k)}(x)g^{(k)}(x),$$这里 $\mathrm{C}_n^k=\dfrac{n!}{k!\,(n-k)!}$ 是组合系数。

请将 Leibniz 公式和二项式展开公式$$(a+b)^n=\sum_{k=0}^{n}\mathrm{C}_n^k a^{n-k}b^k$$的形式加以比较，以便于记忆。

**例 4.5.5 (用 Leibniz 公式求 100 阶导数)** @133

求函数 $y=(3x^2-2)\sin 2x$ 的 $100$ 阶导数。

解：由幂函数的高阶导数的表达式，$$(3x^2-2)'=6x,\quad (3x^2-2)''=6,\quad (3x^2-2)^{(n)}=0\quad (n\geq 3),$$因此 Leibniz 公式中的和式中，只有三项不为零。而由例 4.5.2 容易知道$$(\sin 2x)^{(n)}=2^n\sin\left(2x+\frac{n\pi}{2}\right),$$于是$$y^{(100)}=\sum_{k=0}^{100}\mathrm{C}_{100}^k(\sin 2x)^{(100-k)}(3x^2-2)^{(k)}$$$$=(\sin 2x)^{(100)}(3x^2-2)+\mathrm{C}_{100}^1(\sin 2x)^{(99)}(3x^2-2)'+\mathrm{C}_{100}^2(\sin 2x)^{(98)}(3x^2-2)''$$$$=2^{100}(3x^2-2)\sin 2x-100\cdot 2^{99}\cdot(6x)\cos 2x-4950\cdot 2^{98}\cdot 6\cdot\sin 2x$$$$=2^{98}\left[(12x^2-29\,708)\sin 2x-1\,200x\cos 2x\right].$$

两个函数之商的 $n$ 阶导数 $\left[\dfrac{f(x)}{g(x)}\right]^{(n)}$ 可以化为乘积型 $\left[f(x)\cdot\dfrac{1}{g(x)}\right]^{(n)}$，再用 Leibniz 公式来算。

**例 4.5.6 (复合函数的二阶导数)** @134

求复合函数 $y=\mathrm{e}^{\sin x}$ 的二阶导数。

解：把 $y=\mathrm{e}^{\sin x}$ 看成是由$$\begin{cases}y=\mathrm{e}^u,\\ u=\sin x\end{cases}$$复合而成的函数，代入由链式法则得到的公式$$\frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)=\frac{\mathrm{d}^2y}{\mathrm{d}u^2}\cdot\left(\frac{\mathrm{d}u}{\mathrm{d}x}\right)^2+\frac{\mathrm{d}y}{\mathrm{d}u}\cdot\frac{\mathrm{d}^2u}{\mathrm{d}x^2},$$便有$$(\mathrm{e}^{\sin x})''=(\mathrm{e}^u)''\cdot\cos^2x+(\mathrm{e}^u)'\cdot(-\sin x)=\mathrm{e}^{\sin x}(\cos^2x-\sin x).$$但更直截了当的做法是对$$(\mathrm{e}^{\sin x})'=\mathrm{e}^{\sin x}\cdot\cos x$$再求一次导数，就有$$(\mathrm{e}^{\sin x})''=(\mathrm{e}^{\sin x}\cdot\cos x)'=(\mathrm{e}^{\sin x})'\cos x+\mathrm{e}^{\sin x}(\cos x)'=\mathrm{e}^{\sin x}(\cos^2x-\sin x).$$这样做，不必去记什么公式，也不容易出错。

**例 4.5.7 (隐函数的二阶导数)** @134

求由方程 $\mathrm{e}^{xy}+x^2y-1=0$ 确定的隐函数 $y=y(x)$ 的二阶导数 $y''(x)$。

解：由复合函数的求导法则，通过对方程$$\mathrm{e}^{xy}+x^2y-1=0$$的两边关于 $x$ 求导，已经求得$$(\mathrm{e}^{xy})(y+xy')+(2xy+x^2y')=0,$$对上式的两边再次关于 $x$ 求导，并注意到 $y$ 和 $y'$ 都是 $x$ 的函数，便有$$\left[(\mathrm{e}^{xy})(y+xy')+(2xy+x^2y')\right]'$$$$=(\mathrm{e}^{xy})'(y+xy')+(\mathrm{e}^{xy})(y+xy')'+(2xy+x^2y')'$$$$=(\mathrm{e}^{xy})(y+xy')^2+(\mathrm{e}^{xy})(y'+y'+xy'')+(2y+4xy'+x^2y'')$$$$=0,$$整理后有$$y''=-\frac{(\mathrm{e}^{xy})\left[(y+xy')^2+2y'\right]+(2y+4xy')}{x(\mathrm{e}^{xy}+x)};$$将已经解出的$$y'=-\frac{(\mathrm{e}^{xy}+2x)y}{(\mathrm{e}^{xy}+x)x}$$代入，就得到了隐函数 $y(x)$ 的二阶导数$$y''=\frac{2y\mathrm{e}^{3xy}+8xy\mathrm{e}^{2xy}+(12x^2y-x^3y^2)\mathrm{e}^{xy}+6x^3y}{x^2(\mathrm{e}^{xy}+x)^3}.$$

**例 4.5.8 (摆线的二阶导数)** @135

求摆线$$\begin{cases}x=t-\sin t,\\ y=1-\cos t,\end{cases}\qquad 0\leq t\leq 2\pi$$在 $t=\pi$ 处的二阶导函数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$ 的值。

解：由基本求导公式，$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{(1-\cos t)'}{(t-\sin t)'}=\frac{\sin t}{1-\cos t}=\cot\frac{t}{2}.$$再对函数$$\begin{cases}x=t-\sin t,\\ \dfrac{\mathrm{d}y}{\mathrm{d}x}=\cot\dfrac{t}{2}\end{cases}$$求关于 $x$ 的导数，得到$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\left(\cot\dfrac{t}{2}\right)'}{(t-\sin t)'}=\frac{-\dfrac{1}{2}\csc^2\dfrac{t}{2}}{1-\cos t}=-\frac{1}{4}\csc^4\frac{t}{2},$$所以当 $t=\pi$ 时，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$ 的值为 $-\dfrac{1}{4}$。

（对参数形式的函数 $\begin{cases}x=\varphi(t),\\ y=\psi(t),\end{cases}\ \alpha\leq t\leq \beta$，已知其关于 $x$ 的导函数为 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\psi'(t)}{\varphi'(t)}$，因此 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$ 实际上是另一参数形式的函数$$\begin{cases}x=\varphi(t),\\ \dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\psi'(t)}{\varphi'(t)}=\xi(t)\end{cases}$$关于 $x$ 的导数。对它再使用参数形式的函数的求导公式$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\frac{\xi'(t)}{\varphi'(t)},$$就得到了$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\psi''(t)\varphi'(t)-\psi'(t)\varphi''(t)}{\left[\varphi'(t)\right]^3}.$$在实际计算时，应抓住本质对所给的函数逐次求导，同样不必拘泥于死记公式。要特别注意，$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}\neq\frac{\psi''(t)}{\varphi''(t)},$$这也是初学者易犯的错误的地方。）

**定义 (高阶微分)** @136

与定义高阶导数类似的方法可以定义高阶微分。如 $\mathrm{d}y$ 是函数 $y=f(x)$ 的一阶微分，则称 $\mathrm{d}y$ 的微分$$\mathrm{d}(\mathrm{d}y)=\mathrm{d}^2y$$为 $y$ 的**二阶微分**；$\mathrm{d}^2y$ 的微分$$\mathrm{d}(\mathrm{d}^2y)=\mathrm{d}^3y$$为 $y$ 的**三阶微分**。一般地，若 $y$ 的 $n-1$ 阶微分为 $\mathrm{d}^{n-1}y$，定义 $y$ 的 $n$ 阶微分为$$\mathrm{d}^ny=\mathrm{d}\left(\mathrm{d}^{n-1}y\right),\quad n=2,3,\cdots$$（如果 $\mathrm{d}^{n-1}y$ 的微分存在的话）。

对 $y=f(x)$ 的一阶微分$$\mathrm{d}y=f'(x)\,\mathrm{d}x$$的两边求微分，利用乘积的微分公式，则有$$\mathrm{d}^2y=\mathrm{d}\left[f'(x)\,\mathrm{d}x\right]=\mathrm{d}\left[f'(x)\right]\cdot\mathrm{d}x+f'(x)\cdot\mathrm{d}(\mathrm{d}x).$$在右边的第一项中，显然有$$\mathrm{d}\left[f'(x)\right]=f''(x)\,\mathrm{d}x,$$而在第二项中，由于 $\mathrm{d}x$（即 $\Delta x$）与自变量 $x$ 无关，我们视它为常量，因此有 $\mathrm{d}(\mathrm{d}x)=0$，这样，就得到了 $y$ 的二阶微分为$$\mathrm{d}^2y=f''(x)\,\mathrm{d}x^2,$$其中 $\mathrm{d}x^2$ 表示 $(\mathrm{d}x)^2$。以此类推，可以导出 $y$ 的 $n$ 阶微分的表达式$$\mathrm{d}^ny=f^{(n)}(x)\,\mathrm{d}x^n,\quad n=2,3,\cdots,$$其中 $\mathrm{d}x^n$ 表示 $(\mathrm{d}x)^n$。

这个公式建立了高阶导数与高阶微分之间的关系，即 $y$ 的 $n$ 阶微分等于它的 $n$ 阶导数乘上自变量的微分的 $n$ 次方，这也是我们用 $\dfrac{\mathrm{d}^ny}{\mathrm{d}x^n}$ 来记 $f^{(n)}(x)$ 的原因（请读者区别记号 $\mathrm{d}(x^2)$、$\mathrm{d}x^2$ 和 $\mathrm{d}^2x$：$\mathrm{d}(x^2)$ 表示对函数 $y=x^2$ 的微分，它等于 $2x\,\mathrm{d}x$；$\mathrm{d}x^2$ 表示自变量的微分的平方，即 $(\mathrm{d}x)^2$；而 $\mathrm{d}^2x$ 则表示自变量的两次微分 $\mathrm{d}(\mathrm{d}x)$，它的值为零）。

但要注意的是，上述公式不能推广到中间变量的情况。对于复合函数$$\begin{cases}y=f(u),\\ u=g(x),\end{cases}$$这里只有 $x$ 才是自变量，$u$ 只是中间变量。由一阶微分的形式不变性，$y$ 的一阶微分公式既可以写成自变量的形式$$\mathrm{d}y=\left[f(g(x))\right]'\mathrm{d}x\ \left(=f'(u)g'(x)\,\mathrm{d}x\right),$$也可以写成中间变量的形式$$\mathrm{d}y=f'(u)\,\mathrm{d}u.$$那么，$y$ 的二阶微分公式$$\mathrm{d}^2y=\left[f(g(x))\right]''\mathrm{d}x^2$$是否也可以依样画葫芦地写成中间变量的形式$$\mathrm{d}^2y=f''(u)\,\mathrm{d}u^2$$呢？回答是否定的。

**例 4.5.9 (复合函数的二阶微分)** @137

求函数 $y=\mathrm{e}^{\sin x}$ 的二阶微分。

解：在例 4.5.6 中已经解出$$y''=\mathrm{e}^{\sin x}\left(\cos^2x-\sin x\right),$$所以$$\mathrm{d}^2y=y''\mathrm{d}x^2=\mathrm{e}^{\sin x}\left(\cos^2x-\sin x\right)\mathrm{d}x^2.$$但若把 $y=\mathrm{e}^{\sin x}$ 看成是由$$\begin{cases}y=\mathrm{e}^u,\\ u=\sin x\end{cases}$$复合而成的函数，则$$f''(u)=(\mathrm{e}^u)''=\mathrm{e}^u,\quad \mathrm{d}u^2=\left[\mathrm{d}(\sin x)\right]^2=\cos^2x\,\mathrm{d}x^2,$$因此$$f''(u)\,\mathrm{d}u^2=\mathrm{e}^u\cos^2x\,\mathrm{d}x^2=\mathrm{e}^{\sin x}\cos^2x\,\mathrm{d}x^2\neq\mathrm{e}^{\sin x}\left(\cos^2x-\sin x\right)\mathrm{d}x^2,$$即$$f''(u)\,\mathrm{d}u^2\neq\mathrm{d}^2y.$$事实上，对 $\mathrm{d}y=f'(u)\,\mathrm{d}u$ 两边求微分时，可知 $\mathrm{d}^2y$ 应为$$\mathrm{d}^2y=\mathrm{d}\left[f'(u)\right]\cdot\mathrm{d}u+f'(u)\cdot\mathrm{d}(\mathrm{d}u)=f''(u)\,\mathrm{d}u^2+f'(u)\,\mathrm{d}^2u,$$这时由于 $u$ 是中间变量而非自变量，$\mathrm{d}^2u$ 一般不会等于零，若不小心舍弃了后一项就会造成计算的错误。

在例 4.5.9 的计算中，只要加上一项$$f'(u)\,\mathrm{d}^2u=\mathrm{e}^u\mathrm{d}^2(\sin x)=\mathrm{e}^{\sin x}(\sin x)''\mathrm{d}x^2=-\mathrm{e}^{\sin x}\sin x\,\mathrm{d}x^2,$$答案就正确了。

总而言之，关于自变量和中间变量的微分形式的不变性只是对一阶微分成立，而对于高阶微分来讲，这一性质已经不复存在了。因此在求高阶微分的时候，一定要仔细分清楚自变量和中间变量，区别对待，否则将会导致谬误。

#### 习题（p138–139）

**习题 1** @138

求下列函数的高阶导数：

（1）$y=x^3+2x^2-x+1$，求 $y'''$；

（2）$y=x^4\ln x$，求 $y''$；

（3）$y=\dfrac{x^2}{\sqrt{1+x}}$，求 $y'''$；

（4）$y=\dfrac{\ln x}{x^2}$，求 $y''$；

（5）$y=\sin x^3$，求 $y'',y'''$；

（6）$y=x^3\cos\sqrt{x}$，求 $y'',y'''$；

（7）$y=x^2e^{3x}$，求 $y'''$；

（8）$y=e^{-x^2}\arcsin x$，求 $y''$；

（9）$y=x^3\cos 2x$，求 $y^{(80)}$；

（10）$y=(2x^2+1)\operatorname{sh} x$，求 $y^{(99)}$。

**习题 2** @138

求下列函数的 $n$ 阶导数 $y^{(n)}$：

（1）$y=\sin^2\omega x$；

（2）$y=2^x\ln x$；

（3）$y=\dfrac{e^x}{x}$；

（4）$y=\dfrac{1}{x^2-5x+6}$；

（5）$y=e^{\alpha x}\cos\beta x$；

（6）$y=\sin^4 x+\cos^4 x$。

**习题 3** @138

研究函数

$$f(x)=\begin{cases}x^2, & x\ge 0,\\ -x^2, & x<0\end{cases}$$

的各阶导数。

**习题 4** @138

设 $f(x)$ 任意次可微，求

（1）$[f(x^2)]'''$；

（2）$\left[f\left(\dfrac{1}{x}\right)\right]'''$；

（3）$[f(\ln x)]''$；

（4）$[\ln f(x)]''$；

（5）$[f(e^{-x})]'''$；

（6）$[f(\arctan x)]''$。

**习题 5** @138

利用 Leibniz 公式计算 $y^{(n)}(0)$：

（1）$y=\arctan x$；

（2）$y=\arcsin x$。

**习题 6** @138

对下列隐函数求 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：

（1）$e^{x^2+y}-x^2y=0$；

（2）$\tan(x+y)-xy=0$；

（3）$2y\sin x+x\ln y=0$；

（4）$x^3+y^3-3axy=0$。

**习题 7** @138

对下列参数形式的函数求 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：

（1）$\begin{cases}x=at^2,\\ y=bt^3;\end{cases}$

（2）$\begin{cases}x=at\cos t,\\ y=at\sin t;\end{cases}$

（3）$\begin{cases}x=t(1-\sin t),\\ y=t\cos t;\end{cases}$

（4）$\begin{cases}x=ae^{-t},\\ y=be^t;\end{cases}$

（5）$\begin{cases}x=\sqrt{1+t},\\ y=\sqrt{1-t};\end{cases}$

（6）$\begin{cases}x=\sin at,\\ y=\cos bt.\end{cases}$

**习题 8** @138

利用反函数的求导公式 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac{1}{y'}$，证明：

（1）$\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}=-\dfrac{y''}{(y')^3}$；

（2）$\dfrac{\mathrm{d}^3x}{\mathrm{d}y^3}=\dfrac{3(y'')^2-y'y'''}{(y')^5}$。

**习题 9** @139

求下列函数的高阶微分：

（1）$y=\sqrt[3]{x-\tan x}$，求 $\mathrm{d}^2y$；

（2）$y=x^4e^{-x}$，求 $\mathrm{d}^4y$；

（3）$y=\dfrac{\sqrt{1+x^2}}{x}$，求 $\mathrm{d}^2y$；

（4）$y=\dfrac{\sec x}{\sqrt{x^2-1}}$，求 $\mathrm{d}^2y$；

（5）$y=x\sin 3x$，求 $\mathrm{d}^3y$；

（6）$y=x^x$，求 $\mathrm{d}^2y$；

（7）$y=\dfrac{\ln x}{x}$，求 $\mathrm{d}^ny$；

（8）$y=x^n\cos 2x$，求 $\mathrm{d}^ny$。

**习题 10** @139

求 $\mathrm{d}^2(e^x)$，其中

（1）$x$ 是自变量；

（2）$x=\varphi(t)$ 是中间变量。

**习题 11** @139

设 $f(u),g(u)$ 任意次可微，且 $g(u)>0$。

（1）当 $u=\tan x$ 时，求 $\mathrm{d}^2f$；

（2）当 $u=\sqrt{v},v=\ln x$ 时，求 $\mathrm{d}^2g$；

（3）$\mathrm{d}^2[f(u)g(u)]$；

（4）$\mathrm{d}^2[\ln g(u)]$；

（5）$\mathrm{d}^2\left[\dfrac{f(u)}{g(u)}\right]$。

**习题 12** @139

利用数学归纳法证明：

$$\left(x^{n-1}e^{\frac{1}{x}}\right)^{(n)}=\frac{(-1)^n}{x^{n+1}}e^{\frac{1}{x}}.$$

## 第5章 微分中值定理及其应用

### 5.1 微分中值定理（p140–154）

微分中值定理是研究函数特性的一个有力工具，它不仅是微分学中最重要的结论之一，而且在本课程的积分学、级数理论等其他章节里，以及在以数学分析为基础的许多后续课程中，也是研究问题的重要辅助手段。

**定义 5.1.1 (极值点与极值)** @140

设 $f(x)$ 在 $(a,b)$ 上有定义，$x_0\in(a,b)$。如果存在点 $x_0$ 的某一个邻域 $O(x_0,\delta)\subset(a,b)$，使得$$f(x)\leq f(x_0),\qquad x\in O(x_0,\delta),$$则称 $x_0$ 是 $f(x)$ 的一个**极大值点**，$f(x_0)$ 称为相应的**极大值**。完全类似地可以定义 $f(x)$ 的**极小值点**和**极小值**（在不需要区分极大和极小时，统称为**极值点**和**极值**）。

由以上定义可知：

1. 所谓“极大”和“极小”只是指在 $x_0$ 附近的一个局部范围中的函数值的大小关系，因而是一个局部性质。2. 在一个区间内，$f(x)$ 的一个极小值完全有可能大于 $f(x)$ 的某些极大值（如图 5.1.2 中 $x_1$ 是极小值点，$x_2$ 是极大值点，而 $f(x_1)>f(x_2)$）。3. $f(x)$ 在一个区间中极值点可以有无数个。如在 $(0,1)$ 中考虑函数$$f(x)=\sin\frac{1}{x},$$则 $x=\dfrac{2}{(2n+1)\pi}\ (n=0,1,2,\cdots)$ 都是 $f(x)$ 的极值点，当 $n$ 为偶数时是极大值点，为奇数时是极小值点。4. 对极值点的定义并不牵涉函数的其他性质，如连续、可微等。对于区间 $(0,1)$ 上的 Riemann 函数$$R(x)= \begin{cases} \dfrac{1}{p}, & \text{当 } x=\dfrac{q}{p} \text{ 为 } (0,1) \text{ 上的既约分数},\\[2mm] 0, & \text{当 } x \text{ 为 } (0,1) \text{ 上的无理数}, \end{cases}$$$(0,1)$ 中的每个有理点都是它的极大值点，每个无理点都是它的极小值点，而 Riemann 函数在每个有理点都不连续，在每个无理点都连续。

**定理 5.1.1 (Fermat 引理)** @141

设 $x_0$ 是 $f(x)$ 的一个极值点，且 $f(x)$ 在 $x_0$ 处导数存在，则$$f'(x_0)=0.$$

Fermat 引理的几何意义非常明确：若曲线 $y=f(x)$ 在其极值点处可导，或者说在该点存在切线，那么这条切线必定平行于 $x$ 轴。

容易看出，当 $f(x)$ 可导时，条件“$f'(x_0)=0$”只是 $x_0$ 为 $f(x)$ 的极值点的**必要**条件而并非是充分条件，这只要考虑函数 $f(x)=x^3$ 在 $x_0=0$ 处的情况就可以了。

**定理 5.1.2 (Rolle 定理)** @141

设函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，在开区间 $(a,b)$ 上可导，且 $f(a)=f(b)$，则至少存在一点 $\xi\in(a,b)$，使得$$f'(\xi)=0.$$

Rolle 定理的几何意义也很清楚：满足定理条件的函数一定在某一点存在一条与 $x$ 轴平行，亦即与曲线两个端点的连线平行的切线（如图 5.1.3）。

定理的条件是充分的。但是，三个条件中的任意一个不满足，都可能导致定理结论不成立。如以下三个函数：$$f_1(x)= \begin{cases} x, & x\in[0,1),\\ 0, & x=1, \end{cases} \qquad f_2(x)=|1-2x|,\quad x\in[0,1], \qquad f_3(x)=x,\quad x\in[0,1].$$容易验证，$f_1(x)$ 不满足在闭区间 $[0,1]$ 上连续的条件，$f_2(x)$ 不满足在开区间 $(0,1)$ 上可导的条件，而 $f_3(x)$ 不满足 $f_3(a)=f_3(b)$；尽管它们都分别满足其他两个条件，但它们在 $(0,1)$ 中都不存在水平切线。

实际中，Rolle 定理常被用来讨论一个函数及其导函数在某范围中的零点问题。

**例 5.1.1 (Legendre 多项式的根)** @142

如下定义的函数$$p_n(x)=\frac{1}{2^nn!}\frac{\mathrm{d}^n}{\mathrm{d}x^n}(x^2-1)^n\qquad (n=0,1,2,\cdots)$$被称为 $n$ 次 **Legendre 多项式**。证明 $p_n(x)$ 在 $(-1,1)$ 上恰有 $n$ 个不同的根。

证明的关键是反复使用 Rolle 定理：由 $q_{2n}(x)=(x^2-1)^n$ 只有两个相异实根 $-1$ 和 $1$ 出发，每求导一次，由 Rolle 定理即可在原有根之间的每个区间中再得到一个根，因而 $q_{2n-m}(x)=\dfrac{\mathrm{d}^m}{\mathrm{d}x^m}(x^2-1)^n$ 在 $[-1,1]$ 上至少有 $m+2$ 个相异根；取 $m=n-1$ 即知 $q_n(x)=q'_{n+1}(x)$ 在 $(-1,1)$ 中至少有 $n$ 个相异根，而 $n$ 次多项式在 $(-1,1)$ 中至多只有 $n$ 个根，故恰有 $n$ 个。$p_n(x)$ 与 $q_n(x)$ 只相差一个系数，结论对 $p_n(x)$ 同样成立。

以后会知道，Legendre 多项式是数学物理中一个重要的特殊函数。

**定理 5.1.3 (Lagrange 中值定理)** @143

设函数 $f(x)$ 在闭区间 $[a,b]$ 上连续，在开区间 $(a,b)$ 上可导，则至少存在一点 $\xi\in(a,b)$，使得$$f'(\xi)=\frac{f(b)-f(a)}{b-a}.$$

从几何上看，$f(a)=f(b)$ 只表示曲线 $y=f(x)$ 在 $[a,b]$ 上那一段的两个端点 $(a,f(a))$ 和 $(b,f(b))$ 与 $x$ 轴的距离相等。因此，若 $f(a)\neq f(b)$，保持原点不动，适当旋转坐标轴，建立新的坐标系 $Ox'y'$，使 $x'$ 轴平行于 $(a,f(a))$ 和 $(b,f(b))$ 的连线，则在新坐标系下这段曲线就满足 Rolle 定理的全部条件。于是曲线上存在一点，使曲线在该点处的切线平行于 $x'$ 轴，即与 $(a,f(a))$ 和 $(b,f(b))$ 的连线平行。设该切点在原坐标系中的横坐标为 $x=\xi$，则切线的斜率 $f'(\xi)$ 与连线的斜率$$\tan\theta=\frac{f(b)-f(a)}{b-a}$$相等。

定理的结论$$f'(\xi)=\frac{f(b)-f(a)}{b-a},\qquad \xi\in(a,b)$$一般称为 **Lagrange 公式**。由于 $\xi\in(a,b)$，因而总可以找到某个 $\theta\in(0,1)$，使$$\xi=a+\theta(b-a),$$所以 Lagrange 公式也可以写成$$f(b)-f(a)=f'(a+\theta(b-a))(b-a),\qquad \theta\in(0,1);$$若记 $a$ 为 $x$、$b-a$ 为 $\Delta x$，则上式又可以表示为$$f(x+\Delta x)-f(x)=f'(x+\theta\Delta x)\Delta x,\qquad \theta\in(0,1).$$这是 Lagrange 公式最常用的两种形式。最后一种形式即为 $\Delta y=f'(x+\theta\Delta x)\Delta x$，它给出了自变量、因变量的差分和函数的导数值的精确关系，请读者将它与公式 $\Delta y=f'(x)\Delta x+o(\Delta x)$ 加以比较。

与 Rolle 定理相仿，Lagrange 中值定理的任何一个条件不满足时，定理结论就有可能不成立。

作辅助函数是证明数学命题的重要方法之一。就 Lagrange 中值定理而言，满足 Rolle 定理条件的辅助函数的构造途径有很多，比如设函数 $\psi(x)$ 表示以曲线上的三个点 $(a,f(a))$、$(b,f(b))$ 和 $(x,f(x))$ 为顶点的三角形的面积（$x\in[a,b]$），则显然有$$\psi(a)=\psi(b)=0,$$同时容易证明 $\psi(x)$ 亦是一个在 $[a,b]$ 连续、在 $(a,b)$ 可导的函数，因而满足 Rolle 定理的所有条件，由此同样可导出 Lagrange 中值定理。

**定理 5.1.4 (导数为零则函数为常数)** @144

若 $f(x)$ 在 $(a,b)$ 上可导且有 $f'(x)=0$，则 $f(x)$ 在 $(a,b)$ 上恒为常数。

读者不难将这个结论推广到闭区间的情况。由定理 5.1.4 还可以引申出：若 $f(x)$ 和 $g(x)$ 均在 $(a,b)$ 可导，且 $f'(x)=g'(x)$，则 $f(x)$ 和 $g(x)$ 在 $(a,b)$ 中至多相差一个常数，即$$f(x)=g(x)+C.$$

**定理 5.1.5 (一阶导数与单调性的关系)** @145

设函数 $f(x)$ 在区间 $I$ 上可导，则 $f(x)$ 在 $I$ 上单调增加的充分必要条件是：对于任意 $x\in I$ 有 $f'(x)\geq 0$。

特别地，若对于任意 $x\in I$ 有 $f'(x)>0$，则 $f(x)$ 在 $I$ 上严格单调增加。

为讨论方便，这里用 $I$ 表示某一区间，它可以是闭区间、开区间或半开半闭区间，而区间长度可以是有限的，也可以是无限的。

类似地可以得到在 $I$ 上 $f'(x)\leq 0$（或 $f'(x)<0$）与 $f(x)$ 在 $I$ 上单调减少（或严格单调减少）之间的关系。

需要注意的是，若将定理 5.1.5 后半部分的条件减弱为“在 $I$ 中除了有限个点外，都有 $f'(x)>0$”，则结论“$f(x)$ 在 $I$ 上严格单调增加”依然成立。因此“$f'(x)>0$”只是 $f(x)$ 严格单调增加的充分条件而非必要条件。

**定义 5.1.2 (凸函数)** @146

设函数 $f(x)$ 在区间 $I$ 上定义，若对 $I$ 中的任意两点 $x_1$ 和 $x_2$，和任意 $\lambda\in(0,1)$，都有$$f(\lambda x_1+(1-\lambda)x_2)\leq \lambda f(x_1)+(1-\lambda)f(x_2),$$则称 $f(x)$ 是 $I$ 上的**下凸函数**。若不等号严格成立，则称 $f(x)$ 在 $I$ 上是**严格下凸函数**。类似地可以给出上凸函数和严格上凸函数的定义。

几何上，在曲线上任意取两个不同的点 $(x_1,f(x_1))$ 和 $(x_2,f(x_2))$，以它们为端点的直线段总是位于曲线的上方；区间 $(x_1,x_2)$ 中任意一点可表示成 $\lambda x_1+(1-\lambda)x_2\ (\lambda\in(0,1))$，过该点作垂直于 $x$ 轴的直线，它与直线段交点的纵坐标 $\lambda f(x_1)+(1-\lambda)f(x_2)$ 必定大于它与曲线交点的纵坐标 $f(\lambda x_1+(1-\lambda)x_2)$（如图 5.1.6）。

例如 $y=\mathrm{e}^x$ 与 $y=\ln x$ 在 $(0,+\infty)$ 上都严格单调增加，但 $y=\mathrm{e}^x$ 的图形向下凸出、$y=\ln x$ 的图形向上凸出：$y=\mathrm{e}^x$ 在 $(0,+\infty)$ 上是下凸的，$y=\ln x$ 在 $(0,+\infty)$ 上是上凸的。又如 $y=\sin x$ 在 $[0,\pi]$ 上是上凸的，而在 $[\pi,2\pi]$ 上是下凸的；$y=x^3$ 在 $[0,+\infty)$ 上是下凸的，在 $(-\infty,0]$ 上是上凸的；$y=x^{\frac13}$ 在 $[0,+\infty)$ 上是上凸的，在 $(-\infty,0]$ 上是下凸的。

**定理 5.1.6 (二阶导数与凸性的关系)** @146

设函数 $f(x)$ 在区间 $I$ 上二阶可导，则 $f(x)$ 在区间 $I$ 上是下凸函数的充分必要条件是：对于任意 $x\in I$ 有 $f''(x)\geq 0$。

特别地，若对于任意 $x\in I$ 有 $f''(x)>0$，则 $f(x)$ 在 $I$ 上是严格下凸函数。

类似地可以得到在 $I$ 上 $f''(x)\leq 0$（或 $f''(x)<0$）与 $f(x)$ 在 $I$ 上上凸（或严格上凸）之间的关系。

需要注意的是，若将定理 5.1.6 后半部分的条件减弱为“在 $I$ 中除了有限个点外，都有 $f''(x)>0$”，结论“$f(x)$ 在 $I$ 上是严格下凸函数”依然成立。因此“$f''(x)>0$”只是 $f(x)$ 严格下凸的充分条件而非必要条件。

**定理 5.1.7 (拐点的判定)** @147

设 $f(x)$ 在区间 $I$ 上连续，$(x_0-\delta,x_0+\delta)\subset I$。

（1）设 $f(x)$ 在 $(x_0-\delta,x_0)$ 与 $(x_0,x_0+\delta)$ 上二阶可导。若 $f''(x)$ 在这两个区间上的符号相反，则点 $(x_0,f(x_0))$ 是曲线 $y=f(x)$ 的拐点；若 $f''(x)$ 在这两个区间上的符号相同，则点 $(x_0,f(x_0))$ 不是曲线 $y=f(x)$ 的拐点。

（2）设 $f(x)$ 在 $(x_0-\delta,x_0+\delta)$ 上二阶可导，若点 $(x_0,f(x_0))$ 是曲线 $y=f(x)$ 的拐点，则 $f''(x_0)=0$。

曲线在该点两侧的凸性相反，也就是说，这样的点是曲线上凸与下凸的分界点，称为曲线的**拐点**。例如曲线 $y=\sin x$ 上的点 $(\pi,0)$，曲线 $y=x^3$ 与 $y=x^{\frac13}$ 上的点 $(0,0)$。

需要注意的是，定理 5.1.7（2）给出的是二阶可导函数曲线的拐点所满足的必要条件，而非充分条件，例如曲线 $y=x^4$ 上的 $(0,0)$ 点就满足 $f''(0)=0$，但它不是拐点。另外，由曲线 $y=x^{\frac13}$ 可知，即使 $f''(x)$ 在 $x_0$ 点不存在，点 $(x_0,f(x_0))$ 也可能是曲线 $y=f(x)$ 的拐点。因此，当通过求二阶导数来确定拐点时，既要考虑满足 $f''(x)=0$ 的点，又要考虑 $f''(x)$ 不存在的点。

**例 5.1.2 (求曲线的拐点)** @148

求曲线 $y=\sqrt[3]{x^2}\,(x^2-4x)$ 的拐点。

解：$y=\sqrt[3]{x^2}\,(x^2-4x)$ 的定义域是 $(-\infty,+\infty)$。经计算得到$$y''=\frac{40}{9\sqrt[3]{x}}(x-1).$$由定理 5.1.7，只需考虑满足 $y''=0$ 与使 $y''$ 不存在的点，即 $x=1$ 与 $x=0$。由于在 $x=1$ 的左右邻域与 $x=0$ 的左右邻域，$y''$ 都具有相反的符号，可知 $(1,-3)$ 与 $(0,0)$ 都是曲线的拐点。

现在可以对函数 $y=\mathrm{e}^x$ 和 $y=\ln x$ 当 $x\to+\infty$ 时函数值趋于无穷大的速率大相径庭有一点粗略的领会了：这两个函数当 $x>0$ 时都是严格单调增加，但 $y=\mathrm{e}^x$ 是严格下凸的，由定理 5.1.7，它的一阶导数也是严格单调增加的，因而函数值增加的速度随着 $x$ 的增加而越来越快；而 $y=\ln x$ 却是严格上凸的，因此它的一阶导数是严格单调减少的，所以尽管它的函数值仍保持严格单调增加的趋势，但速度却随着 $x$ 的增加而越来越慢。

**定理 5.1.8 (Jensen 不等式)** @148

若 $f(x)$ 为区间 $I$ 上的下凸（上凸）函数，则对于任意 $x_i\in I$ 和满足 $\sum\limits_{i=1}^n \lambda_i=1$ 的 $\lambda_i>0\ (i=1,2,\cdots,n)$，成立$$f\left(\sum_{i=1}^n \lambda_i x_i\right)\leq \sum_{i=1}^n \lambda_i f(x_i)\qquad \left(f\left(\sum_{i=1}^n \lambda_i x_i\right)\geq \sum_{i=1}^n \lambda_i f(x_i)\right).$$

特别地，取 $\lambda_i=\dfrac1n\ (i=1,2,\cdots,n)$，就有$$f\left(\frac1n\sum_{i=1}^n x_i\right)\leq \frac1n\sum_{i=1}^n f(x_i)\qquad \left(f\left(\frac1n\sum_{i=1}^n x_i\right)\geq \frac1n\sum_{i=1}^n f(x_i)\right).$$

利用数学归纳法从下凸（上凸）函数的定义出发，可以直接证明这一结果。

**例 5.1.3 (arctan 的 Lipschitz 不等式)** @148

证明不等式$$|\arctan a-\arctan b|\leq |a-b|.$$

证明：$f(x)=\arctan x$ 在任意区间 $[a,b]$ 上满足 Lagrange 中值定理条件，所以存在 $\xi\in(a,b)$，使 $|\arctan a-\arctan b|=|f'(\xi)|\cdot|a-b|\leq |a-b|$。

**例 5.1.4 (用导数证明恒等式)** @148

证明恒等式$$\arctan\frac{1+x}{1-x}-\arctan x= \begin{cases} \dfrac{\pi}{4}, & x<1,\\[2mm] -\dfrac{3\pi}{4}, & x>1. \end{cases}$$

证明：令 $f(x)=\arctan\dfrac{1+x}{1-x}-\arctan x$，当 $x\neq1$ 时由求导得 $f'(x)=0$，故在任何不含 $x=1$ 的区间上 $f(x)\equiv C$；再由 $x=0$ 与 $x\to+\infty$ 定出两段上的常数 $C$。

**例 5.1.5 (比较 $\mathrm{e}^\pi$ 与 $\pi^\mathrm{e}$)** @149

判别 $\mathrm{e}^\pi$ 与 $\pi^\mathrm{e}$ 的大小关系。

考虑更一般的情况：设 $a$ 和 $b$ 是两个不同的正实数，在什么条件下成立 $a^b>b^a$？两边取对数后再整理，即知上式等价于$$\frac{\ln a}{a}>\frac{\ln b}{b},$$所以，判别 $a^b$ 与 $b^a$ 的大小关系可以通过确定函数 $\dfrac{\ln x}{x}$ 的单调情况来得到。

解：记 $f(x)=\dfrac{\ln x}{x}$，则$$f'(x)=\frac{1-\ln x}{x^2} \begin{cases} <0, & x>\mathrm{e},\\ >0, & 0<x<\mathrm{e}. \end{cases}$$由定理 5.1.5，$f(x)$ 在 $[\mathrm{e},+\infty)$ 严格单调减少，因此$$\frac{\ln \mathrm{e}}{\mathrm{e}}>\frac{\ln \pi}{\pi},$$即可判别出$$\mathrm{e}^\pi>\pi^\mathrm{e}.$$

**例 5.1.6 (正弦函数的三次下界)** @149

证明不等式$$\sin x>x-\frac{x^3}{6}\qquad (x>0).$$

证明：令 $f(x)=\sin x-x+\dfrac{x^3}{6}$，则 $f(0)=0$。由于 $f''(x)=x-\sin x>0\ (x>0)$，故 $f'(x)$ 在 $x\geq 0$ 严格单调增加，从而 $f'(x)>f'(0)=0$，于是 $f(x)$ 在 $[0,+\infty)$ 严格单调增加，$f(x)>f(0)=0$。

对于比较复杂的问题，有时需要求导多次方能奏效。

**例 5.1.7 (对数型不等式)** @150

证明不等式$$a\ln a+b\ln b\geq (a+b)\left[\ln(a+b)-\ln 2\right]\qquad (a,b>0).$$

证明：令 $f(x)=x\ln x$，则 $f''(x)=\dfrac1x>0\ (x>0)$，故 $f(x)$ 在 $(0,+\infty)$ 上严格下凸，于是对任意 $a,b>0$ 成立$$\frac{f(a)+f(b)}{2}\geq f\left(\frac{a+b}{2}\right),$$即所要证的不等式。

由 Jensen 不等式，上例的结论还可加强为：对于任意的 $x_i>0\ (i=1,2,\cdots,n)$，成立$$x_1\ln x_1+x_2\ln x_2+\cdots+x_n\ln x_n\geq (x_1+x_2+\cdots+x_n)\left[\ln(x_1+x_2+\cdots+x_n)-\ln n\right].$$

**例 5.1.8 (Young 不等式)** @150

设 $a,b\geq 0$，$p,q$ 为满足 $\dfrac1p+\dfrac1q=1$ 的正数。证明$$ab\leq \frac1p a^p+\frac1q b^q.$$

证明：$a,b$ 之一为 $0$ 时显然成立。当 $a,b>0$ 时，考虑 $f(x)=\ln x$ 在 $(0,+\infty)$ 上的严格上凸性（$f''(x)=-\dfrac{1}{x^2}<0$），对 $a^p$、$b^q$ 以权重 $\dfrac1p,\dfrac1q$ 用凸性定义得$$\ln(ab)=\frac1p\ln a^p+\frac1q\ln b^q\leq \ln\left(\frac1p a^p+\frac1q b^q\right),$$再由 $\ln x$ 的单调增加性即得结论。

**注 (由 Jensen 不等式推出平均值不等式)** @151

利用 $\ln x$ 在 $(0,+\infty)$ 上的严格上凸性，由 Jensen 不等式还可得到，对于任意正数 $x_1,x_2,\cdots,x_n$，成立$$\frac{\ln x_1+\ln x_2+\cdots+\ln x_n}{n}\leq \ln\left(\frac{x_1+x_2+\cdots+x_n}{n}\right),$$由此得到$$\sqrt[n]{x_1x_2\cdots x_n}\leq \frac{x_1+x_2+\cdots+x_n}{n}.$$这样便利用微分学又一次证明了这个熟知的不等式。

**定理 5.1.9 (Cauchy 中值定理)** @151

设 $f(x)$ 和 $g(x)$ 都在闭区间 $[a,b]$ 上连续，在开区间 $(a,b)$ 上可导，且对于任意 $x\in(a,b)$，$g'(x)\neq 0$。则至少存在一点 $\xi\in(a,b)$，使得$$\frac{f'(\xi)}{g'(\xi)}=\frac{f(b)-f(a)}{g(b)-g(a)}.$$

显然，当 $g(x)=x$ 时，上式即为 Lagrange 公式，所以 Lagrange 中值定理是 Cauchy 中值定理的特殊情况。

若换一个角度，将 $f(t)$ 和 $g(t)$ 看成 $xy$ 平面上某条曲线 $y=F(x)$ 的参数方程，即 $y=F(x)$ 可以表示为$$\begin{cases} x=g(t),\\ y=f(t), \end{cases}\qquad t\in[a,b],$$如图 5.1.7，易知 $y=F(x)$ 在 $[g(a),g(b)]$（或 $[g(b),g(a)]$）上连续，在 $(g(a),g(b))$（或 $(g(b),g(a))$）上可导。由 Lagrange 中值定理的几何意义，存在曲线上一点 $(\eta,F(\eta))$，过该点的切线斜率 $F'(\eta)$ 等于曲线两端连线的斜率 $\dfrac{f(b)-f(a)}{g(b)-g(a)}$。设 $x=\eta$ 对应于 $t=\xi\in(a,b)$，则由参数形式函数的求导公式有$$F'(\eta)=\frac{f'(\xi)}{g'(\xi)}=\frac{f(b)-f(a)}{g(b)-g(a)}.$$所以，Cauchy 中值定理也可以看成是 Lagrange 中值定理的参数表达形式。

证明既可以采用与证明 Lagrange 中值定理相仿的方法（辅助函数的构造及其几何意义都类似），也可以采用完全不同的思路：由 $g(x)$ 在 $[a,b]$ 上连续、在 $(a,b)$ 上可导且导数恒不为零，可证 $g(x)$ 在 $[a,b]$ 上严格单调，从而存在连续可导的反函数 $g^{-1}(y)$；对 $[\alpha,\beta]=[g(a),g(b)]$ 上的复合函数 $F(y)=f(g^{-1}(y))$ 应用 Lagrange 中值定理，并利用 $[g^{-1}(y)]'=\dfrac{1}{g'(x)}$ 与 $g(\xi)=\eta$，即可得到定理结论。

**例 5.1.9 (用 Cauchy 中值定理证明有界性)** @152

设 $f(x)$ 在 $[1,+\infty)$ 上连续，在 $(1,+\infty)$ 上可导，已知函数 $\mathrm{e}^{-x^2}f'(x)$ 在 $(1,+\infty)$ 上有界，证明函数 $x\mathrm{e}^{-x^2}f(x)$ 在 $(1,+\infty)$ 上也有界。

证明：设 $|\mathrm{e}^{-x^2}f'(x)|\leq M,\ x\in(1,+\infty)$。对 $\mathrm{e}^{-x^2}f(x)$ 在 $[1,x]$ 上用 Cauchy 中值定理可证它有界，估计式为$$\left|\frac{f(x)}{\mathrm{e}^{x^2}}\right|<\left|\frac{f'(\xi)}{2\mathrm{e}^{\xi^2}}\right|+\frac{|f(1)|}{\mathrm{e}}\leq \frac{M}{2}+\frac{|f(1)|}{\mathrm{e}},\qquad \xi\in(1,x).$$进一步，对 $x\mathrm{e}^{-x^2}f(x)$ 同样处理，可得$$\left|\frac{xf(x)}{\mathrm{e}^{x^2}}\right|<\left|\frac{f'(\xi)}{2\mathrm{e}^{\xi^2}}\right|+\left|\frac{f(\xi)}{2\mathrm{e}^{\xi^2}}\right|+\frac{|f(1)|}{\mathrm{e}}<\frac{3M}{4}+\frac{3|f(1)|}{2\mathrm{e}},$$即 $x\mathrm{e}^{-x^2}f(x)$ 在 $(1,+\infty)$ 上有界。

#### 习题（p153–155）

**习题 1** @153

设 $f'_+(x_0)>0$，$f'_-(x_0)<0$，证明 $x_0$ 是 $f(x)$ 的极小值点。

**习题 2** @153

（Darboux 定理）设 $f(x)$ 在 $(a,b)$ 上可导，$x_1,x_2\in(a,b)$。如果 $f'(x_1)\cdot f'(x_2)<0$，证明在 $x_1$ 和 $x_2$ 之间至少存在一点 $\xi$，使得 $f'(\xi)=0$。

**习题 3** @153

举例说明 Lagrange 中值定理的任何一个条件不满足时，定理结论就有可能不成立。

**习题 4** @153

设函数 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 上可微。利用辅助函数

$$\psi(x)=\begin{vmatrix} x & f(x) & 1\\ a & f(a) & 1\\ b & f(b) & 1 \end{vmatrix}$$

证明 Lagrange 中值定理，并说明 $\psi(x)$ 的几何意义。

**习题 5** @153

设函数 $f(x)$ 和 $g(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 上可导，证明在 $(a,b)$ 内存在一点 $\xi$，使得

$$\begin{vmatrix} f(a) & f(b)\\ g(a) & g(b) \end{vmatrix}=(b-a)\begin{vmatrix} f(a) & f'(\xi)\\ g(a) & g'(\xi) \end{vmatrix}.$$

**习题 6** @153

设非线性函数 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 上可导，则在 $(a,b)$ 上至少存在一点 $\eta$，满足

$$|f'(\eta)|>\left|\frac{f(b)-f(a)}{b-a}\right|,$$

并说明它的几何意义。

**习题 7** @153

求极限 $\lim\limits_{n\to\infty}n^2\left(\arctan\dfrac{a}{n}-\arctan\dfrac{a}{n+1}\right)$，其中 $a\ne0$ 为常数。

**习题 8** @153

用 Lagrange 公式证明不等式：

(1) $|\sin x-\sin y|\leqslant|x-y|$；

(2) $ny^{n-1}(x-y)<x^n-y^n<nx^{n-1}(x-y)\quad(n>1,\ x>y>0)$；

(3) $\dfrac{b-a}{b}<\ln\dfrac{b}{a}<\dfrac{b-a}{a}\quad(b>a>0)$；

(4) $e^x>1+x\quad(x>0)$。

**习题 9** @153

设 $f(x)$ 在 $[a,b]$ 上定义，且对任何实数 $x_1$ 和 $x_2$，满足

$$|f(x_1)-f(x_2)|\leqslant(x_1-x_2)^2,$$

证明 $f(x)$ 在 $[a,b]$ 上恒为常数。

**习题 10** @153

证明恒等式：

(1) $\arcsin x+\arccos x=\dfrac{\pi}{2}$，$x\in[0,1]$；

(2) $3\arccos x-\arccos(3x-4x^3)=\pi$，$x\in\left[-\dfrac{1}{2},\dfrac{1}{2}\right]$；

(3) $2\arctan x+\arcsin\dfrac{2x}{1+x^2}=\pi$，$x\in[1,+\infty)$。

**习题 11** @154

设函数 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 上可导。证明：若 $(a,b)$ 中除至多有限个点有 $f'(x)=0$ 之外，都有 $f'(x)>0$，则 $f(x)$ 在 $[a,b]$ 上严格单调增加；同时举例说明，其逆命题不成立。

**习题 12** @154

证明不等式：

(1) $\dfrac{2}{\pi}x<\sin x<x$，$x\in\left(0,\dfrac{\pi}{2}\right)$；

(2) $3-\dfrac{1}{x}<2\sqrt{x}$，$x>1$；

(3) $x-\dfrac{x^2}{2}<\ln(1+x)<x$，$x>0$；

(4) $\tan x+2\sin x>3x$，$x\in\left(0,\dfrac{\pi}{2}\right)$；

(5) $\dfrac{1}{2^{p-1}}\leqslant x^p+(1-x)^p\leqslant1$，$x\in[0,1]$，$p>1$；

(6) $\dfrac{\tan x}{x}>\dfrac{x}{\sin x}$，$x\in\left(0,\dfrac{\pi}{2}\right)$。

**习题 13** @154

证明：在 $(0,1)$ 上成立

(1) $(1+x)\ln^2(1+x)<x^2$；

(2) $\dfrac{1}{\ln2}-1<\dfrac{1}{\ln(1+x)}-\dfrac{1}{x}<\dfrac{1}{2}$。

**习题 14** @154

对于每个正整数 $n$（$n\geqslant2$），证明方程

$$x^n+x^{n-1}+\cdots+x^2+x=1$$

在 $(0,1)$ 内必有惟一的实根 $x_n$，并求极限 $\lim\limits_{n\to\infty}x_n$。

**习题 15** @154

设函数 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 上可导，且 $f(0)=f(1)=0$，$f\left(\dfrac{1}{2}\right)=1$。证明：

(1) 存在 $\xi\in\left(\dfrac{1}{2},1\right)$，使得 $f(\xi)=\xi$；

(2) 对于任意实数 $\lambda$，必存在 $\eta\in(0,\xi)$，使得

$$f'(\eta)-\lambda[f(\eta)-\eta]=1.$$

**习题 16** @154

设函数 $f(x)$ 和 $g(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 上可导，且 $g'(x)\ne0$（$x\in(a,b)$）。分别利用辅助函数

$$\varphi(x)=f(x)-f(a)-\frac{f(b)-f(a)}{g(b)-g(a)}[g(x)-g(a)]$$

和

$$\psi(x)=\begin{vmatrix} g(x) & f(x) & 1\\ g(a) & f(a) & 1\\ g(b) & f(b) & 1 \end{vmatrix},$$

证明 Cauchy 中值定理，并说明 $\varphi(x)$ 和 $\psi(x)$ 的几何意义。

**习题 17** @154

设 $a,b>0$，$f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 上可导，证明存在 $\xi\in(a,b)$，使得

$$2\xi[f(b)-f(a)]=(b^2-a^2)f'(\xi).$$

**习题 18** @154

设 $a,b>0$，证明存在 $\xi\in(a,b)$，使得

$$ae^b-be^a=(1-\xi)e^{\xi}(a-b).$$

**习题 19** @154

设 $f(x)$ 在 $[a,b]$ 上连续（$ab>0$），在 $(a,b)$ 上可导，证明存在 $\xi\in(a,b)$，使得

$$\frac{1}{b-a}\begin{vmatrix} a & b\\ f(a) & f(b) \end{vmatrix}=\xi f'(\xi)-f(\xi).$$

**习题 20** @154

设 $f(x)$ 在 $[1,+\infty)$ 上连续，在 $(1,+\infty)$ 上可导，已知函数 $e^{-x}f'(x)$ 在 $(1,+\infty)$ 上有界，证明函数 $e^{-x}f(x)$ 在 $(1,+\infty)$ 上也有界。

**习题 21** @154

设 $f'(x)$ 在 $(0,a]$ 上连续，且存在有限极限 $\lim\limits_{x\to0^+}\sqrt{x}f'(x)$，证明 $f(x)$ 在 $(0,a]$ 上一致连续。

**习题 22** @154

设 $f(x)$ 在 $x=0$ 的某邻域内有 $n$ 阶导数，且 $f(0)=f'(0)=\cdots=f^{(n-1)}(0)=0$，用 Cauchy 中值定理证明

$$\frac{f(x)}{x^n}=\frac{f^{(n)}(\theta x)}{n!}\quad(0<\theta<1).$$

**习题 23** @155

证明不等式：

(1) $\dfrac{x^n+y^n}{2}\geqslant\left(\dfrac{x+y}{2}\right)^n$，$x,y>0$，$n>1$；

(2) $\dfrac{e^x+e^y}{2}>e^{\frac{x+y}{2}}$，$x\ne y$。

**习题 24** @155

（Jensen 不等式）设 $f(x)$ 为 $[a,b]$ 上的连续下凸函数，证明对于任意 $x_i\in[a,b]$ 和 $\lambda_i>0$（$i=1,2,\cdots,n$），$\sum\limits_{i=1}^n\lambda_i=1$，成立

$$f\left(\sum_{i=1}^n\lambda_i x_i\right)\leqslant\sum_{i=1}^n\lambda_i f(x_i).$$

**习题 25** @155

利用上题结论证明：对于正数 $a,b,c$ 成立

$$(abc)^{\frac{a+b+c}{3}}\leqslant a^a b^b c^c.$$

**习题 26** @155

设 $f(x)$ 在 $(a,+\infty)$ 上可导，并且 $\lim\limits_{x\to+\infty}f'(x)=0$，证明 $\lim\limits_{x\to+\infty}\dfrac{f(x)}{x}=0$。

**习题 27** @155

设 $f(x)$ 在 $[a,b]$ 连续，在 $(a,b)$ 二阶可导，证明存在 $\eta\in(a,b)$，成立

$$f(b)+f(a)-2f\left(\frac{a+b}{2}\right)=\left(\frac{b-a}{2}\right)^2f''(\eta).$$

### 5.2 L'Hospital 法则（p155–161）

**注 (待定型)** @155

在计算一个分式函数的极限时，常常会遇到分子分母都趋于零或都趋于无穷大的情况。由于这时无法使用"商的极限等于极限的商"的法则，运算将遇到很大的困难。事实上，这时极限可能存在，也可能不存在；当极限存在时，极限的值也会有各种各样的可能。比如熟知的$$\lim_{x\to\infty}\frac{a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0}{b_mx^m+b_{m-1}x^{m-1}+\cdots+b_1x+b_0} =\begin{cases} \dfrac{a_n}{b_n}, & n=m,\\[2ex] 0, & n<m,\\[1ex] \infty, & n>m \end{cases}$$就是一个分子分母都趋于无穷大的例子。我们将这种类型的极限称为 $\dfrac{0}{0}$ 待定型或 $\dfrac{\infty}{\infty}$ 待定型，简称 $\dfrac{0}{0}$ 型或 $\dfrac{\infty}{\infty}$ 型。

待定型极限除了以上两种类型以外，还有 $0\cdot\infty$ 型、$\infty\pm\infty$ 型、$\infty^0$ 型、$1^\infty$ 型、$0^0$ 型等几种。但以后将会看到，后面的几种类型都可以化成前面两种类型进行计算，所以这里主要讨论如何求 $\dfrac{0}{0}$ 型和 $\dfrac{\infty}{\infty}$ 型的极限。

**定理 5.2.1 (L'Hospital 法则)** @156

设函数 $f(x)$ 和 $g(x)$ 在 $(a,a+d]$ 上可导（$d$ 是某个正常数），且 $g'(x)\neq 0$。若此时有$$\lim_{x\to a+}f(x)=\lim_{x\to a+}g(x)=0$$或$$\lim_{x\to a+}g(x)=\infty,$$且 $\lim\limits_{x\to a+}\dfrac{f'(x)}{g'(x)}$ 存在（可以是有限数或 $\infty$），则成立$$\lim_{x\to a+}\frac{f(x)}{g(x)}=\lim_{x\to a+}\frac{f'(x)}{g'(x)}.$$

**注 (法则的适用范围可以扩大)** @157

从定理后半部分的证明过程可以知道，若当 $x\to a+$ 时 $g(x)\to\infty$，那么此时对 $f(x)$ 的变化趋势事实上没有任何要求。也就是说，这时无论 $f(x)$ 有无极限、有界无界，只要 $\lim\limits_{x\to a+}\dfrac{f'(x)}{g'(x)}$ 存在，L'Hospital 法则都将是有效的。所以尽管习惯上大家将它称作"$\dfrac{\infty}{\infty}$ 型"，但实际上它的使用范围可以扩展为"$\dfrac{*}{\infty}$ 型"极限，"$*$"代表任意变化类型。

以上结论在 $x\to a\pm$、$x\to a$ 或是 $x\to\infty$（包括 $+\infty$ 和 $-\infty$）时也是成立的。

**例 5.2.1** @157

求 $\lim\limits_{x\to 0}\dfrac{1-\cos 2x}{x^2}$。

**解** 这是 $\dfrac{0}{0}$ 型。因为$$\frac{(1-\cos 2x)'}{(x^2)'}=\frac{2\sin x\cos x}{x}\to 2\quad (x\to 0),$$由 L'Hospital 法则，就可以得到$$\lim_{x\to 0}\frac{1-\cos 2x}{x^2}=2.$$

一般可以写成如下格式：$$\lim_{x\to 0}\frac{1-\cos 2x}{x^2}=\lim_{x\to 0}\frac{(1-\cos 2x)'}{(x^2)'}=\lim_{x\to 0}\frac{2\sin x\cos x}{x}=2\lim_{x\to 0}\frac{\sin x}{x}\cdot\lim_{x\to 0}\cos x=2.$$

**例 5.2.2** @158

求 $\lim\limits_{x\to+\infty}\dfrac{\dfrac{\pi}{2}-\arctan x}{\sin\dfrac{1}{x}}$。

**解** 由 L'Hospital 法则得$$\lim_{x\to+\infty}\frac{\dfrac{\pi}{2}-\arctan x}{\sin\dfrac{1}{x}} =\lim_{x\to+\infty}\frac{-\dfrac{1}{1+x^2}}{\left(\cos\dfrac{1}{x}\right)\left(-\dfrac{1}{x^2}\right)} =\frac{1}{\lim\limits_{x\to+\infty}\left(\cos\dfrac{1}{x}\right)}\cdot\lim_{x\to+\infty}\frac{x^2}{1+x^2}=1.$$

**注 (法则的重复使用)** @158

若使用了 L'Hospital 法则之后，所得到的 $\lim\limits_{x\to a+}\dfrac{f'(x)}{g'(x)}$ 仍是 $\dfrac{0}{0}$ 型或 $\dfrac{\infty}{\infty}$ 型，并且函数 $f'(x)$ 和 $g'(x)$ 依然满足定理 5.2.1 的条件，那么可以再次使用 L'Hospital 法则，讨论 $\lim\limits_{x\to a+}\dfrac{f''(x)}{g''(x)}$ 的极限情况，以此类推，直到求出极限为止。

**例 5.2.3** @158

求 $\lim\limits_{x\to 0}\dfrac{x-\tan x}{x^3}$。

**解** 这是 $\dfrac{0}{0}$ 型，由 L'Hospital 法则得$$\lim_{x\to 0}\frac{x-\tan x}{x^3}=\lim_{x\to 0}\frac{1-\sec^2 x}{3x^2}\qquad\left(\text{仍是}\ \frac{0}{0}\ \text{型，再用 L'Hospital 法则}\right)$$$$=\lim_{x\to 0}\frac{-2\sec^2 x\tan x}{6x}=\lim_{x\to 0}\left(-\frac{1}{3}\cdot\frac{\sin x}{x}\cdot\frac{1}{\cos^3 x}\right)=-\frac{1}{3}.$$

**例 5.2.4** @158

求 $\lim\limits_{x\to+\infty}\dfrac{x^a}{\mathrm{e}^{bx}}\quad (a>0,\ b>0)$。

**解** 这是 $\dfrac{\infty}{\infty}$ 型。设 $[a]^*=n$（记号 $[x]^*$ 表示不小于 $x$ 的最小整数），反复使用 L'Hospital 法则 $n$ 次，即有$$\lim_{x\to+\infty}\frac{x^a}{\mathrm{e}^{bx}}=\lim_{x\to+\infty}\frac{a\cdot x^{a-1}}{b\cdot\mathrm{e}^{bx}}=\lim_{x\to+\infty}\frac{a(a-1)\cdot x^{a-2}}{b^2\cdot\mathrm{e}^{bx}}$$$$=\cdots=\lim_{x\to+\infty}\frac{a(a-1)(a-2)\cdots(a-n+1)}{x^{n-a}\cdot b^n\cdot\mathrm{e}^{bx}}=0.$$

这说明当 $x\to+\infty$ 的时候，指数函数 $a^x\ (a>1)$ 与任何次数的幂函数 $x^n$ 相比，都是更高阶的无穷大量。同样我们可以导出，$\log_a x\ (a>1)$ 与任何次数的幂函数 $x^\alpha\ (\alpha>0)$ 相比，都是更低阶的无穷大量。

**注 (三类待定型的化归方法)** @159

前面已经指出，$0\cdot\infty$ 型、$\infty\pm\infty$ 型、$\infty^0$ 型、$1^\infty$ 型、$0^0$ 型等类型的极限都可以化成 $\dfrac{0}{0}$ 型或 $\dfrac{\infty}{\infty}$ 型，具体做法如下。

（1）$0\cdot\infty$ 型可化成 $\dfrac{1}{\infty}\cdot\infty$ 型或 $0\cdot\dfrac{1}{0}$ 型，即 $\dfrac{\infty}{\infty}$ 型或 $\dfrac{0}{0}$ 型。

（2）$\infty-\infty$ 型可化成 $\dfrac{1}{0}-\dfrac{1}{0}$ 型，再通分变成 $\dfrac{0-0}{0}$ 型，即 $\dfrac{0}{0}$ 型。

（3）$\infty^0$ 型、$1^\infty$ 型、$0^0$ 型极限 $\lim f(x)^{g(x)}$ 可以通过对数恒等式统一化成$$\lim f(x)^{g(x)}=\lim \mathrm{e}^{g(x)\ln f(x)}=\mathrm{e}^{\lim g(x)\ln f(x)}$$这里的 $\lim g(x)\ln f(x)$ 已成为 $0\cdot\infty$ 型，于是便可用下面的例 5.2.5 所示的方法来求出极限。

**例 5.2.5** @159

求 $\lim\limits_{x\to 0+}x\ln x$。

**解** 这是 $0\cdot\infty$ 型，将其转化为 $\dfrac{\infty}{\infty}$ 型：$$\lim_{x\to 0+}x\ln x=\lim_{x\to 0+}\frac{\ln x}{\dfrac{1}{x}}.$$再由 L'Hospital 法则得$$\lim_{x\to 0+}x\ln x=\lim_{x\to 0+}\frac{\dfrac{1}{x}}{-\dfrac{1}{x^2}}=\lim_{x\to 0+}(-x)=0.$$

**例 5.2.6** @159

求 $\lim\limits_{x\to 0+}\left(\cot x-\dfrac{1}{x}\right)$。

**解** 这是 $\infty-\infty$ 型，先对它通分，$$\lim_{x\to 0+}\left(\cot x-\frac{1}{x}\right)=\lim_{x\to 0+}\left(\frac{\cos x}{\sin x}-\frac{1}{x}\right)=\lim_{x\to 0+}\frac{x\cos x-\sin x}{x\sin x},$$现在它已被转换成 $\dfrac{0}{0}$ 型了。由 L'Hospital 法则得$$\lim_{x\to 0+}\left(\cot x-\frac{1}{x}\right)=\lim_{x\to 0+}\frac{(x\cos x-\sin x)'}{(x\sin x)'}=\lim_{x\to 0+}\frac{\cos x-x\sin x-\cos x}{\sin x+x\cos x}=\lim_{x\to 0+}\frac{-x}{1+\dfrac{x}{\sin x}\cos x}=0.$$

**例 5.2.7** @159

求 $\lim\limits_{x\to 0+}x^x$。

**解** 这是 $0^0$ 型，将其改写为$$\lim_{x\to 0+}x^x=\lim_{x\to 0+}\mathrm{e}^{x\ln x}=\mathrm{e}^{\lim\limits_{x\to 0+}x\ln x}.$$由例 5.2.5 知 $\lim\limits_{x\to 0+}x\ln x=0$，于是$$\lim_{x\to 0+}x^x=\mathrm{e}^{\lim\limits_{x\to 0+}x\ln x}=\mathrm{e}^{0}=1.$$

**例 5.2.8** @160

求 $\lim\limits_{x\to 0+}\left(\ln\dfrac{1}{x}\right)^x$。

**解** 这是 $\infty^0$ 型，将其改写为$$\lim_{x\to 0+}\left(\ln\frac{1}{x}\right)^x=\lim_{x\to 0+}\mathrm{e}^{x\ln\ln\frac{1}{x}}=\mathrm{e}^{\lim\limits_{x\to 0+}x\ln\ln\frac{1}{x}}.$$由 L'Hospital 法则得$$\lim_{x\to 0+}x\ln\ln\frac{1}{x}=\lim_{x\to 0+}\frac{\left(\ln\ln\dfrac{1}{x}\right)'}{\left(\dfrac{1}{x}\right)'} =\lim_{x\to 0+}\frac{\dfrac{1}{\ln\dfrac{1}{x}}\cdot\left(-\dfrac{1}{x}\right)}{-\dfrac{1}{x^2}}=\lim_{x\to 0+}\frac{x}{\ln\dfrac{1}{x}}=0,$$于是$$\lim_{x\to 0+}\left(\ln\frac{1}{x}\right)^x=\mathrm{e}^{\lim\limits_{x\to 0+}x\ln\ln\frac{1}{x}}=\mathrm{e}^{0}=1.$$

**例 5.2.9** @160

求 $\lim\limits_{x\to\frac{\pi}{2}+}(\sin x)^{\tan x}$。

**解** 这是 $1^\infty$ 型，将其改写为$$\lim_{x\to\frac{\pi}{2}+}(\sin x)^{\tan x}=\lim_{x\to\frac{\pi}{2}+}\mathrm{e}^{\tan x\ln\sin x}=\mathrm{e}^{\lim\limits_{x\to\frac{\pi}{2}+}\tan x\ln\sin x}.$$由 L'Hospital 法则得$$\lim_{x\to\frac{\pi}{2}+}\tan x\ln\sin x=\lim_{x\to\frac{\pi}{2}+}\frac{(\ln\sin x)'}{(\cot x)'}=\lim_{x\to\frac{\pi}{2}+}\frac{\cos x}{\sin x(-\csc^2 x)}=0.$$于是$$\lim_{x\to\frac{\pi}{2}+}(\sin x)^{\tan x}=\mathrm{e}^{\lim\limits_{x\to\frac{\pi}{2}+}\tan x\ln\sin x}=\mathrm{e}^{0}=1.$$

**注 (注意一：必须先检验极限类型)** @160

当 $\lim\limits_{x\to a+}\dfrac{f(x)}{g(x)}$ 不是 $\dfrac{0}{0}$ 型或 $\dfrac{*}{\infty}$ 型时，不能使用 L'Hospital 法则，否则将会造成错误。

**例 5.2.10** @160

求 $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{1+\sin x}{1-\cos x}$。

**解** 这不是 $\dfrac{0}{0}$ 型，也不是 $\dfrac{\infty}{\infty}$ 型，它的极限为$$\lim_{x\to\frac{\pi}{2}}\frac{1+\sin x}{1-\cos x}=\frac{1+\sin\dfrac{\pi}{2}}{1-\cos\dfrac{\pi}{2}}=2.$$若不问情况地贸然使用 L'Hospital 法则，$$\lim_{x\to\frac{\pi}{2}}\frac{1+\sin x}{1-\cos x}=\lim_{x\to\frac{\pi}{2}}\frac{\cos x}{\sin x}=0,$$就会得出不正确的结果。因此，每次使用 L'Hospital 法则之前都必须对极限的类型加以检验。

**注 (注意二：导数之比的极限不存在时的含义)** @161

L'Hospital 法则只告诉我们，对于 $\dfrac{0}{0}$ 型或 $\dfrac{\infty}{\infty}$ 型，当 $\lim\limits_{x\to a+}\dfrac{f'(x)}{g'(x)}$ 存在时，它的值等于 $\lim\limits_{x\to a+}\dfrac{f(x)}{g(x)}$。那么这是否意味着，当 $\lim\limits_{x\to a+}\dfrac{f'(x)}{g'(x)}$ 不存在时，$\lim\limits_{x\to a+}\dfrac{f(x)}{g(x)}$ 也不存在呢？请看下面的例子。

**例 5.2.11** @161

求 $\lim\limits_{x\to\infty}\dfrac{x+\cos x}{x}$。

**解** 这是 $\dfrac{\infty}{\infty}$ 型，但这时 $(x+\cos x)'/x'=1-\sin x$，当 $x\to\infty$ 时它的极限不存在，所以不能据此得出 $\lim\limits_{x\to\infty}\dfrac{x+\cos x}{x}$ 也不存在的结论——事实上，显然有$$\lim_{x\to\infty}\frac{x+\cos x}{x}=1.$$因此，$\lim\limits_{x\to a+}\dfrac{f'(x)}{g'(x)}$ 不存在并不表示 $\lim\limits_{x\to a+}\dfrac{f(x)}{g(x)}$ 本身存在或是不存在，它仅仅意味着，此时不能使用 L'Hospital 法则，而应改用其他方法来讨论 $\lim\limits_{x\to a+}\dfrac{f(x)}{g(x)}$。

#### 习题（p161–162）

**习题 1** @161

对于

$$\lim_{x\to a^+}\frac{f'(x)}{g'(x)}=+\infty\ \text{或}\ -\infty$$

的情况证明 L'Hospital 法则。

**习题 2** @161

求下列极限：

(1) $\lim\limits_{x\to0}\dfrac{e^x-e^{-x}}{\sin x}$；

(2) $\lim\limits_{x\to\pi}\dfrac{\sin3x}{\tan5x}$；

(3) $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\ln(\sin x)}{(\pi-2x)^2}$；

(4) $\lim\limits_{x\to a}\dfrac{x^m-a^m}{x^n-a^n}$；

(5) $\lim\limits_{x\to0^+}\dfrac{\ln(\tan7x)}{\ln(\tan2x)}$；

(6) $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\tan3x}{\tan x}$；

(7) $\lim\limits_{x\to+\infty}\dfrac{\ln\left(1+\dfrac{1}{x}\right)}{\operatorname{arccot}x}$；

(8) $\lim\limits_{x\to0}\dfrac{\ln(1+x^2)}{\sec x-\cos x}$；

(9) $\lim\limits_{x\to1}\left(\dfrac{1}{\ln x}-\dfrac{1}{x-1}\right)$；

(10) $\lim\limits_{x\to0}\left(\dfrac{1}{\sin x}-\dfrac{1}{x}\right)$；

(11) $\lim\limits_{x\to1}\dfrac{x-1}{\ln x}$；

(12) $\lim\limits_{x\to0}\dfrac{x\tan x-\sin^2x}{x^4}$；

(13) $\lim\limits_{x\to0}x\cot2x$；

(14) $\lim\limits_{x\to0}x^2e^{\frac{1}{x^2}}$；

(15) $\lim\limits_{x\to\pi}(\pi-x)\tan\dfrac{x}{2}$；

(16) $\lim\limits_{x\to+\infty}\left(\dfrac{2}{\pi}\arctan x\right)^x$；

(17) $\lim\limits_{x\to0^+}\left(\dfrac{1}{x}\right)^{\tan x}$；

(18) $\lim\limits_{x\to0}\left(\dfrac{1}{x}-\dfrac{1}{e^x-1}\right)$；

(19) $\lim\limits_{x\to0^+}\left(\ln\dfrac{1}{x}\right)^{\sin x}$；

(20) $\lim\limits_{x\to1}x^{\frac{1}{1-x}}$。

**习题 3** @162

说明不能用 L'Hospital 法则求下列极限：

(1) $\lim\limits_{x\to0}\dfrac{x^2\sin\dfrac{1}{x}}{\sin x}$；

(2) $\lim\limits_{x\to+\infty}\dfrac{x+\sin x}{x-\sin x}$；

(3) $\lim\limits_{x\to\pi}\dfrac{(x^2+1)\sin x}{\ln\left(1+\sin\dfrac{\pi}{2}x\right)}$；

(4) $\lim\limits_{x\to1}\dfrac{\sin\dfrac{\pi}{2}x+e^{2x}}{x}$。

**习题 4** @162

设

$$f(x)=\begin{cases} \dfrac{g(x)}{x}, & x\ne0,\\[6pt] 0, & x=0, \end{cases}$$

其中 $g(0)=0$，$g'(0)=0$，$g''(0)=10$。求 $f'(0)$。

**习题 5** @162

讨论函数

$$f(x)=\begin{cases} \left[\dfrac{(1+x)^{\frac{1}{x}}}{e}\right]^{\frac{1}{x}}, & x>0,\\[10pt] e^{-\frac{1}{2}}, & x\leqslant0 \end{cases}$$

在 $x=0$ 处的连续性。

**习题 6** @162

设函数 $f(x)$ 满足 $f(0)=0$，且 $f'(0)$ 存在，证明 $\lim\limits_{x\to0^+}x^{f(x)}=1$。

**习题 7** @162

设函数 $f(x)$ 在 $(a,+\infty)$ 上可导，且 $\lim\limits_{x\to+\infty}[f(x)+f'(x)]=k$，证明 $\lim\limits_{x\to+\infty}f(x)=k$。

### 5.3 Taylor 公式和插值多项式（p162–170）

**定理 5.3.1 (带 Peano 余项的 Taylor 公式)** @163

设 $f(x)$ 在 $x_0$ 处有 $n$ 阶导数，则存在 $x_0$ 的一个邻域，对于该邻域中的任一点 $x$，成立

$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+r_n(x),$$

其中余项 $r_n(x)$ 满足

$$r_n(x)=o\left((x-x_0)^n\right).$$

上述公式称为 $f(x)$ 在 $x=x_0$ 处的带 Peano 余项的 Taylor 公式，它的前 $n+1$ 项组成的多项式

$$p_n(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$$

称为 $f(x)$ 的 $n$ 次 Taylor 多项式，余项 $r_n(x)=o\left((x-x_0)^n\right)$ 称为 Peano 余项。

**定理 5.3.2 (带 Lagrange 余项的 Taylor 公式)** @163

设 $f(x)$ 在 $[a,b]$ 上具有 $n$ 阶连续导数，且在 $(a,b)$ 上有 $n+1$ 阶导数。设 $x_0\in[a,b]$ 为一定点，则对于任意 $x\in[a,b]$，成立

$$f(x)=f(x_0)+f'(x_0)(x-x_0)+\frac{f''(x_0)}{2!}(x-x_0)^2+\cdots+\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n+r_n(x),$$

其中余项 $r_n(x)$ 满足

$$r_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1},\qquad \xi\ \text{在}\ x\ \text{和}\ x_0\ \text{之间}.$$

上述公式称为 $f(x)$ 在 $x=x_0$ 处的带 Lagrange 余项的 Taylor 公式，余项

$$r_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$$

称为 Lagrange 余项。

**注 (两种余项的比较与常用写法)** @164

特别地，当 $n=0$ 时，定理 5.3.2 成为

$$f(x)=f(x_0)+f'(\xi)(x-x_0),\qquad \xi\ \text{在}\ x\ \text{和}\ x_0\ \text{之间},$$

这恰为 Lagrange 中值定理的结果，所以带 Lagrange 余项的 Taylor 公式可以看成是 Lagrange 中值定理的推广。

当 $x\to x_0$ 时，带 Lagrange 余项的 Taylor 公式蕴涵了带 Peano 余项的 Taylor 公式，即前者的结论强于后者；但采用带 Peano 余项的 Taylor 公式时，对 $f(x)$ 的要求也比采用带 Lagrange 余项的 Taylor 公式时稍弱一些。

实际使用时经常把 Taylor 公式写成（带 Lagrange 余项）

$$f(x+\Delta x)=f(x)+f'(x)\Delta x+\frac{f''(x)}{2!}\Delta x^2+\cdots+\frac{f^{(n)}(x)}{n!}\Delta x^n+\frac{f^{(n+1)}(x+\theta\Delta x)}{(n+1)!}\Delta x^{n+1}\quad (0<\theta<1),$$

或是（带 Peano 余项）

$$f(x+\Delta x)=f(x)+f'(x)\Delta x+\frac{f''(x)}{2!}\Delta x^2+\cdots+\frac{f^{(n)}(x)}{n!}\Delta x^n+o\left(\Delta x^n\right)$$

的形式。

**定义 5.3.1 (插值多项式与插值余项)** @165

设函数 $f(x)$ 在 $[a,b]$ 上的 $m+1$ 个互异点 $x_0,x_1,\cdots,x_m$ 上的函数值和若干阶导数值 $f^{(j)}(x_i)\ (i=0,1,2,\cdots,m,\ j=0,1,\cdots,n_i-1)$ 是已知的，这里

$$\sum_{i=0}^{m}n_i=n+1.$$

若存在一个 $n$ 次多项式 $p_n(x)$，满足如下的插值条件

$$p_n^{(j)}(x_i)=f^{(j)}(x_i)\qquad (i=0,1,2,\cdots,m,\ j=0,1,2,\cdots,n_i-1),$$

则称 $p_n(x)$ 是 $f(x)$ 在 $[a,b]$ 上关于插值节点（一般就简称节点）$x_0,x_1,\cdots,x_m$ 的 $n$ 次插值多项式，而

$$r_n(x)=f(x)-p_n(x)$$

称为插值余项。

例如，若在 $x_0,x_1,x_2,x_3$ 4 个点处（即 $m=3$），已知 $f(x)$ 的函数值和若干阶导数值如下表：

| | $x_0$ | $x_1$ | $x_2$ | $x_3$ | $m_j$ ||---|---|---|---|---|---|| $j=0$ | $f(x_0)$ | $f(x_1)$ | $f(x_2)$ | $f(x_3)$ | 4 || $j=1$ | $f'(x_0)$ | — | $f'(x_2)$ | $f'(x_3)$ | 3 || $j=2$ | $f''(x_0)$ | — | $f''(x_2)$ | $f''(x_3)$ | 3 || $j=3$ | — | — | $f'''(x_2)$ | — | 1 || $n_i$ | 3 | 1 | 4 | 3 | $n+1=11$ |

这里，$n_i$ 表示在点 $x_i$ 处所知道的值的个数，而 $m_j$ 表示已知 $j$ 阶导数值的点的个数（当 $\max\{n_i\}\leqslant j\leqslant n+1$ 时，认为 $m_j=0$）。显然

$$\sum_{j=0}^{n+1}m_j=\sum_{i=0}^{m}n_i=n+1.$$

如果能找到一个 10 次多项式 $p_{10}(x)$，在这 4 个点处相应的 11 个值如上表相同，那么按定义 5.3.1，它就是 $f(x)$ 的 10 次插值多项式。

定义 5.3.1 并没有要求知道 $f(x)$ 的表达式，这在处理实际问题时有特别的意义：实际问题中往往只能通过实验或统计的办法获得被考察的量在某些离散点上的值或变化情况（例如天文观测中只能在若干离散时刻测定日月星辰的位置），即只知道未知函数在某个点集上的函数值或一定阶的导数值，此时用插值多项式近似代替该函数进行分析、研究和计算，便成为解决问题的有力手段之一。

**引理 (Rolle 定理的推广)** @165

设函数 $g(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 上可导，在 $[a,b]$ 上的 $l_0$ 个不同点上有 $g(x)=0$，同时在其中的 $l_1$ 个点上有 $g'(x)=0$，则 $g'(x)$ 在 $[a,b]$ 内至少有 $l_0+l_1-1$ 个不同的零点。

**定理 5.3.3 (插值多项式的余项定理)** @166

设 $f(x)$ 在 $[a,b]$ 上具有 $n$ 阶连续导数，在 $(a,b)$ 上有 $n+1$ 阶导数，且 $f(x)$ 在 $[a,b]$ 上的 $m+1$ 个互异点 $x_0,x_1,\cdots,x_m$ 上的函数值和若干阶导数值 $f^{(j)}(x_i)\ (i=0,1,2,\cdots,m,\ j=0,1,\cdots,n_i-1;\ \sum_{i=0}^{m}n_i=n+1)$ 是已知的，则对于任意 $x\in[a,b]$，上述插值问题有余项估计

$$r_n(x)=f(x)-p_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^{m}(x-x_i)^{n_i},$$

这里 $\xi$ 是介于 $x_{\min}=\min(x_0,x_1,\cdots,x_m,x)$ 和 $x_{\max}=\max(x_0,x_1,\cdots,x_m,x)$ 之间的一个数（一般依赖于 $x$）。

**定理 5.3.4 (插值多项式的唯一性)** @167

满足上述插值条件的插值多项式存在且唯一。

**注 (Lagrange 插值多项式：$n_0=n_1=\cdots=n_m=1$)** @167

常用的插值多项式有多种类型，这里只介绍最重要的两种。

1. $n_0=n_1=\cdots=n_m=1,\ m=n$。

这时，$n+1$ 个插值条件均为函数值而不包括导数值，即 $p_n(x)$ 满足

$$p_n(x_i)=f(x_i),\qquad i=0,1,2,\cdots,n,$$

由定理 5.3.3，它的插值余项为

$$r_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}\prod_{i=0}^{n}(x-x_i),\qquad \xi\in(x_{\min},x_{\max}).$$

用基函数法来具体构造这个多项式：如果能找到一组 $n$ 次多项式 $q_k(x),\ k=0,1,2,\cdots,n$，满足

$$q_k(x_i)=\delta_{ik},$$

这里

$$\delta_{ik}=\begin{cases}0,& i\neq k,\\ 1,& i=k,\end{cases}$$

称为 Kronecker 记号，则容易验证

$$p_n(x)=\sum_{k=0}^{n}f(x_k)q_k(x)$$

就是满足条件的插值多项式（由定理 5.3.4，它也是唯一的），函数 $\{q_k(x)\}_{k=0}^{n}$ 称为基函数。

利用上面已定义过的 $n+1$ 次多项式 $\omega_{n+1}(x)$ 以及插值条件，基函数 $\{q_k(x)\}_{k=0}^{n}$ 可取为

$$q_k(x)=\frac{\omega_{n+1}(x)}{(x-x_k)\omega'_{n+1}(x_k)}=\frac{\prod_{\substack{i=0\\ i\neq k}}^{n}(x-x_i)}{\prod_{\substack{i=0\\ i\neq k}}^{n}(x_k-x_i)},\qquad k=0,1,2,\cdots,n,$$

于是就得到了 $f(x)$ 的 $n$ 次插值多项式

$$p_n(x)=\sum_{k=0}^{n}\left[f(x_k)\prod_{\substack{i=0\\ i\neq k}}^{n}\frac{x-x_i}{x_k-x_i}\right],$$

这称为 Lagrange 插值多项式，它在近似计算中有着重要的作用。

**注 (Taylor 多项式：$n_0=n+1,\ m=0$)** @168

2. $n_0=n+1,\ m=0$。

这时，插值节点只剩下了一个 $x_0$，而 $n+1$ 个插值条件成了这一点上的函数值与各阶导数值，即 $p_n(x)$ 满足

$$p_n^{(j)}(x_0)=f^{(j)}(x_0),\qquad j=0,1,2,\cdots,n.$$

考虑 $k$ 次多项式

$$q_k(x)=\frac{(x-x_0)^k}{k!},\qquad k=0,1,2,\cdots,n,$$

则显然有

$$q_k^{(j)}(x_0)=\delta_{jk},$$

于是它们构成了一组基函数，作

$$p_n(x)=\sum_{k=0}^{n}f^{(k)}(x_0)q_k(x),$$

易知 $p_n(x)$ 就是满足条件的插值多项式。将上述表达式代入 $f(x)=p_n(x)+r_n(x)$，并利用定理 5.3.3 的结果，便得到了定理 5.3.2 的结论，即带 Lagrange 余项的 Taylor 公式。

**例 5.3.1 (用二次 Lagrange 插值计算 $\sqrt{1.15}$)** @168

用 $f(x)=\sqrt{x}$ 的二次 Lagrange 插值多项式计算 $\sqrt{1.15}$ 的近似值。

解：取 $x_0=1,\ x_1=1.21,\ x_2=1.44$ 为插值节点，则函数 $f(x)=\sqrt{x}$ 的相应的函数值为 $f(x_0)=1,\ f(x_1)=1.1,\ f(x_2)=1.2$。由 Lagrange 插值公式，

$$f(x)\approx p_2(x) =1\cdot\frac{(x-1.21)(x-1.44)}{(1-1.21)(1-1.44)}+1.1\cdot\frac{(x-1)(x-1.44)}{(1.21-1)(1.21-1.44)}+1.2\cdot\frac{(x-1)(x-1.21)}{(1.44-1)(1.44-1.21)}$$

$$\approx-0.094\,108\,789\,x^2+0.684\,170\,901\,x+0.409\,937\,888,$$

将 $x=1.15$ 代入，便得到 $\sqrt{1.15}$ 的近似值

$$\sqrt{1.15}\approx p_2(1.15)=1.072\,275\,51,$$

它与准确值 $\sqrt{1.15}=1.072\,380\,53\cdots$ 的差的绝对值（称为绝对误差）约为 $1.0\times10^{-4}$，而由插值余项估计公式，其误差约为

$$\left|r_n(1.15)\right|=\left|\frac{1}{16}\cdot\frac{(x-1)(x-1.21)(x-1.44)}{\xi^2\sqrt{\xi}}\right|\leqslant 2.77\times10^{-4},$$

可见其与理论结果非常吻合。

**例 5.3.2 (用二次 Taylor 多项式计算 $\sqrt{1.15}$)** @169

用 $f(x)=\sqrt{x}$ 在 $x=1$ 处的二次 Taylor 多项式计算 $\sqrt{1.15}$ 的近似值，并将结果与例 5.3.1 相比较。

解：由于

$$f(x)=\sqrt{x},\qquad f'(x)=\frac{1}{2\sqrt{x}},\qquad f''(x)=-\frac{1}{4x\sqrt{x}},$$

所以

$$f(1)=1,\qquad f'(1)=\frac{1}{2},\qquad f''(1)=-\frac{1}{4}.$$

代入 Taylor 公式并取 $n=2$，则得到

$$\sqrt{x}\approx p_2(x)=1+\frac{1}{2}(x-1)-\frac{1}{8}(x-1)^2=-\frac{1}{8}x^2+\frac{3}{4}x+\frac{3}{8},$$

于是可算出

$$\sqrt{1.15}\approx p_2(1.15)=1.072\,187\,5.$$

它与准确值 $\sqrt{1.15}=1.072\,380\,53\cdots$ 相比，绝对误差约为 $1.9\times10^{-4}$，而此时的余项估计为

$$\left|r_n(1.15)\right|=\left|\frac{1}{16}\cdot\frac{0.15^3}{\xi^2\sqrt{\xi}}\right|\leqslant 2.1\times10^{-4},$$

与理论结果也吻合得很好。

**注 (Taylor 多项式与 Lagrange 插值多项式的比较)** @169

对 $n$ 次 Lagrange 插值多项式和 Taylor 多项式的性质做一简单比较。

在对函数的某些形态进行理论分析（尤其是在某个定点的附近）时，Taylor 公式大有用武之地；在数学的各个分支中它得到广泛的使用，其作用和影响是 Lagrange 插值多项式所不可同日而语的。

但从近似计算角度来说，Taylor 多项式的效果往往是局部的，一般仅对 $x_0$ 附近的 $x$ 有较高的精度，计算效果随着 $x$ 远离 $x_0$ 急剧变坏；而用 Lagrange 插值多项式计算时，对 $x$ 的要求一般比 Taylor 多项式要"宽容"些。例如对于 $\sqrt{1.5}$，用例 5.3.1 中的 Lagrange 插值多项式算得的近似值约为 $1.224\,450$，用例 5.3.2 中的 Taylor 多项式算得的近似值约为 $1.242\,187\,5$，而精确值是 $\sqrt{1.5}=1.224\,744\cdots$。

此外，除了一些非常简单的函数之外，求 $f(x)$ 的高阶导数是一件令人望而生畏的工作，要得到 $f(x)$ 的各阶导数的统一表达式大多是可望而不可即的事。尽管现在已有了一些如 TAYLOR、GRADIENT 等符号计算的软件以及 MATHEMATICA 等计算机数学系统，可以自动完成大部分常见函数求任意阶导数的工作，但其计算量极大；而 Lagrange 插值多项式的紧凑形式

$$p_n(x)=\sum_{k=0}^{n}\left[f(x_k)\prod_{\substack{i=0\\ i\neq k}}^{n}\frac{x-x_i}{x_k-x_i}\right]$$

却很容易在计算机上实现，计算效率要好得多。

更重要的是，对于函数值只分布在若干个离散点上的情况（这在实际问题中大量存在），Taylor 公式将是一筹莫展，而这是 Lagrange 插值多项式最能施展身手的地方，第七章中要学习的数值积分公式就是典型的例子。

总而言之，这两种极端情况的插值多项式——一个取尽可能多的点，一个取尽可能高阶的导数——各有特点，在理论和实际中各司其职而又相辅相成，都是我们解决问题的重要工具。

#### 习题（p170–171）

**习题 1** @170

由 Lagrange 中值定理知

$$\ln(1+x)=\frac{x}{1+\theta(x)x},\qquad0<\theta(x)<1,$$

证明：$\lim\limits_{x\to0}\theta(x)=\dfrac{1}{2}$。

**习题 2** @170

设

$$f(x+h)=f(x)+f'(x)h+\frac{1}{2!}f''(x)h^2+\cdots+\frac{1}{n!}f^{(n)}(x+\theta h)h^n\quad(0<\theta<1),$$

且 $f^{(n+1)}(x)\ne0$，证明：

$$\lim_{h\to0}\theta=\frac{1}{n+1}.$$

**习题 3** @170

设 $f(x)=\sqrt[3]{x}$，取节点为 $x=1,1.728,2.744$，求 $f(x)$ 的二次插值多项式 $p_2(x)$ 及其余项的表达式，并计算 $p_2(2)$（$\sqrt[3]{2}=1.259\,921\,0\cdots$）。

**习题 4** @170

设 $f(x)=2^x$，取节点为 $x=-1,0,1$，求 $f(x)$ 的二次插值多项式 $p_2(x)$ 及其余项的表达式，并计算 $p_2\left(\dfrac{1}{3}\right)$。请与上题的计算结果相比较并分析产生差异的原因。

**习题 5** @170

设 $f(x)$ 在若干个测量点处的函数值如下：

| $x$ | 1.4 | 1.7 | 2.3 | 3.1 ||---|---|---|---|---|| $f(x)$ | 65 | 58 | 44 | 36 |

试求 $f(2.8)$ 的近似值。

**习题 6** @170

若 $h$ 是小量，问如何选取常数 $a,b,c$，才能使得 $af(x+h)+bf(x)+cf(x-h)$ 与 $f''(x)h^2$ 近似的阶最高？

**习题 7** @170

将插值条件取为 $n+1$ 个节点上的函数值和一阶导数值，即 $p_n(x)$ 满足

$$\begin{cases} p_n(x_i)=f(x_i),\\ p'_n(x_i)=f'(x_i), \end{cases}\qquad i=0,1,2,\cdots,n$$

的插值多项式称为 Hermite 插值多项式，在微分方程数值求解等研究领域中具有重要作用。它可以取为

$$p_n(x)=\sum_{k=0}^n\left[f(x_k)q_k^{(0)}(x)+f'(x_k)q_k^{(1)}(x)\right],$$

这里 $\left\{q_k^{(0)}(x),q_k^{(1)}(x)\right\}_{k=0}^n$ 是满足条件

$$q_k^{(0)}(x_i)=\delta_{ik},\qquad\left[q_k^{(0)}\right]'(x_i)=0,\qquad i,k=0,1,2,\cdots,n$$

和

$$q_k^{(1)}(x_i)=0,\qquad\left[q_k^{(1)}\right]'(x_i)=\delta_{ik},\qquad i,k=0,1,2,\cdots,n$$

的基函数。试仿照 Lagrange 插值多项式的情况构造 $\left\{q_k^{(0)}(x),q_k^{(1)}(x)\right\}_{k=0}^n$。

### 5.4 函数的 Taylor 公式及其应用（p171–183）

**注 (函数在 $x=0$ 处的 Taylor 公式)** @171

首先考虑函数 $f(x)$ 在 $x=0$ 处的 Taylor 公式，即

$$f(x)=f(0)+f'(0)x+\frac{f''(0)}{2!}x^2+\cdots+\frac{f^{(n)}(0)}{n!}x^n+r_n(x),$$

其中 $r_n(x)$ 有 Peano 余项与 Lagrange 余项两种表示形式，即有 $r_n(x)=o(x^n)$，或

$$r_n(x)=\frac{f^{(n+1)}(\theta x)}{(n+1)!}x^{n+1},\quad \theta\in(0,1).$$

函数 $f(x)$ 在 $x=0$ 处的 Taylor 公式又称为函数 $f(x)$ 的 **Maclaurin 公式**。下面先求几个最基本的初等函数在 $x=0$ 处的 Taylor 公式。

**例 5.4.1 ($e^x$ 在 $x=0$ 处的 Taylor 公式)** @171

求 $f(x)=e^x$ 在 $x=0$ 处的 Taylor 公式。

**解** 对函数 $f(x)=e^x$ 有

$$f(x)=f'(x)=f''(x)=\cdots=f^{(n)}(x)=e^x,$$

于是

$$f(0)=f'(0)=f''(0)=\cdots=f^{(n)}(0)=1,$$

因此得到 $e^x$ 在 $x=0$ 处的 Taylor 公式

$$e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots+\frac{x^n}{n!}+r_n(x),$$

它的余项为

$$r_n(x)=o(x^n),\quad \text{或}\quad r_n(x)=\frac{e^{\theta x}}{(n+1)!}x^{n+1},\quad \theta\in(0,1).$$

**例 5.4.2 ($\sin x$ 与 $\cos x$ 在 $x=0$ 处的 Taylor 公式)** @171

求 $f(x)=\sin x$ 和 $f(x)=\cos x$ 在 $x=0$ 处的 Taylor 公式。

**解** 先考虑 $f(x)=\sin x$。由于对 $k=0,1,2,\cdots$，有

$$f^{(k)}(x)=\sin\left(x+\frac{k}{2}\pi\right),$$

于是

$$f^{(k)}(0)=\begin{cases}0, & k=2n,\\ (-1)^n, & k=2n+1,\end{cases}$$

因此 $\sin x$ 在 $x=0$ 处的 Taylor 公式为

$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^n\frac{x^{2n+1}}{(2n+1)!}+r_{2n+2}(x),$$

相应的余项为

$$r_{2n+2}(x)=o(x^{2n+2}),\quad \text{或}\quad r_{2n+2}(x)=\frac{x^{2n+3}}{(2n+3)!}\sin\left(\theta x+\frac{2n+3}{2}\pi\right),\quad \theta\in(0,1).$$

同理可以求出 $\cos x$ 在 $x=0$ 处的 Taylor 公式为

$$\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+(-1)^n\frac{x^{2n}}{(2n)!}+r_{2n+1}(x),$$

相应的余项为

$$r_{2n+1}(x)=o(x^{2n+1}),\quad \text{或}\quad r_{2n+1}(x)=\frac{x^{2n+2}}{(2n+2)!}\cos\left(\theta x+\frac{2n+2}{2}\pi\right),\quad \theta\in(0,1).$$

**例 5.4.3 ($(1+x)^\alpha$ 在 $x=0$ 处的 Taylor 公式)** @172

求 $f(x)=(1+x)^\alpha$（$\alpha$ 为任意实数）在 $x=0$ 处的 Taylor 公式。

**解** 因为

$$f(0)=\left.(1+x)^\alpha\right|_{x=0}=1,$$

$$f'(0)=\left.\alpha(1+x)^{\alpha-1}\right|_{x=0}=\alpha,$$

$$f''(0)=\left.\alpha(\alpha-1)(1+x)^{\alpha-2}\right|_{x=0}=\alpha(\alpha-1),$$

对任意正整数 $k$，一般地有

$$f^{(k)}(0)=\alpha(\alpha-1)\cdots(\alpha-k+1).$$

记

$$\binom{\alpha}{k}=\frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!},$$

并规定

$$\binom{\alpha}{0}=1.$$

当 $\alpha$ 为正整数 $n$ 时，$\binom{n}{j}=\mathrm{C}_n^j$，$1\leqslant j\leqslant n$，因而它是组合数的推广。由此得到

$$(1+x)^\alpha=\binom{\alpha}{0}+\binom{\alpha}{1}x+\binom{\alpha}{2}x^2+\binom{\alpha}{3}x^3+\cdots+\binom{\alpha}{n}x^n+r_n(x),$$

它的余项为

$$r_n(x)=o(x^n),\quad \text{或}\quad r_n(x)=\binom{\alpha}{n+1}(1+\theta x)^{\alpha-(n+1)}\cdot x^{n+1},\quad \theta\in(0,1).$$

下面是几种最常见的情况。

（a）当 $\alpha$ 为正整数 $n$ 时，上式即成为

$$(1+x)^n=\sum_{k=0}^{n}\binom{n}{k}x^k=\sum_{k=0}^{n}\mathrm{C}_n^k x^k,$$

这是熟知的二项式展开定理，此时的余项为零。

（b）当 $\alpha=-1$ 时，易知 $\binom{-1}{k}=(-1)^k$，因此

$$\frac{1}{1+x}=1-x+x^2-x^3+x^4-\cdots+(-1)^n x^n+r_n(x),$$

余项为

$$r_n(x)=o(x^n),\quad \text{或}\quad r_n(x)=(-1)^{n+1}\frac{x^{n+1}}{(1+\theta x)^{n+2}},\quad \theta\in(0,1).$$

（c）当 $\alpha=\frac{1}{2}$ 时，对 $k\geqslant 1$，有

$$\binom{\frac{1}{2}}{k}=\frac{\frac{1}{2}\left(\frac{1}{2}-1\right)\cdots\left(\frac{1}{2}-k+1\right)}{k!}=\frac{(1-2)(1-4)\cdots(1-2(k-1))}{2^k k!}$$

$$=\begin{cases}\frac{1}{2}, & k=1,\\ (-1)^{k-1}\frac{(2k-3)!!}{(2k)!!}, & k>1,\end{cases}$$

其中记号 $k!!$ 为

$$k!!=\begin{cases}k(k-2)(k-4)\cdots 6\cdot 4\cdot 2, & k=2n,\\ k(k-2)(k-4)\cdots 5\cdot 3\cdot 1, & k=2n+1.\end{cases}$$

因此，

$$\sqrt{1+x}=1+\frac{1}{2}x-\frac{1}{2\cdot 4}x^2+\frac{1\cdot 3}{2\cdot 4\cdot 6}x^3-\cdots+(-1)^{n-1}\frac{(2n-3)!!}{(2n)!!}x^n+r_n(x),$$

余项为

$$r_n(x)=o(x^n),\quad \text{或}\quad r_n(x)=(-1)^n\frac{(2n-1)!!}{(2n+2)!!}\frac{x^{n+1}}{(1+\theta x)^{n+\frac{1}{2}}},\quad \theta\in(0,1).$$

（d）当 $\alpha=-\frac{1}{2}$ 时，对 $k\geqslant 1$，有

$$\binom{-\frac{1}{2}}{k}=\frac{\left(-\frac{1}{2}\right)\left(-\frac{1}{2}-1\right)\cdots\left(-\frac{1}{2}-k+1\right)}{k!}$$

$$=\frac{(-1)(-1-2)(-1-4)\cdots(-1-2(k-1))}{2^k k!}=(-1)^k\frac{(2k-1)!!}{(2k)!!},$$

因此

$$\frac{1}{\sqrt{1+x}}=1-\frac{1}{2}x+\frac{1\cdot 3}{2\cdot 4}x^2-\frac{1\cdot 3\cdot 5}{2\cdot 4\cdot 6}x^3-\cdots+(-1)^n\frac{(2n-1)!!}{(2n)!!}x^n+r_n(x),$$

余项为

$$r_n(x)=o(x^n),\quad \text{或}\quad r_n(x)=(-1)^{n+1}\frac{(2n+1)!!}{(2n+2)!!}\frac{x^{n+1}}{(1+\theta x)^{n+\frac{3}{2}}},\quad \theta\in(0,1).$$

**注 (必须记住的 Taylor 公式与待定系数法)** @174

上面的例 5.4.1、5.4.2 以及 5.4.3 的一般形式是最低限度需要熟记的 Taylor 公式。一方面，固然是由于这几个公式本身都非常重要，另一方面，从这些公式出发，利用换元、四则运算、待定系数、求导数以及以后要学的求积分等方法，可以较方便地得到几乎所有常用的初等函数的 Taylor 公式，而不必很繁琐地从定义出发去求。

**例 5.4.4 ($2^x$ 在 $x=0$ 处的 Taylor 公式)** @174

求 $f(x)=2^x$ 在 $x=0$ 处的 Taylor 公式。

**解** 将 $2^x$ 写成 $e^{(\ln 2)x}$，令 $u=(\ln 2)x$ 并对 $e^u$ 使用例 5.4.1 的 Taylor 公式，代回变量即有

$$2^x=1+(\ln 2)x+\frac{(\ln 2)^2x^2}{2!}+\frac{(\ln 2)^3x^3}{3!}+\cdots+\frac{(\ln 2)^n x^n}{n!}+o(x^n).$$

**例 5.4.5 ($\sqrt[3]{2-\cos x}$ 的 Taylor 公式)** @174

求 $f(x)=\sqrt[3]{2-\cos x}$ 在 $x=0$ 处的 Taylor 公式（展开至 $4$ 次）。

**解** 令 $u=1-\cos x$，则当 $x\to 0$ 时 $u\to 0$，于是

$$\sqrt[3]{2-\cos x}=\sqrt[3]{1+(1-\cos x)}=\sqrt[3]{1+u}=1+\frac{u}{3}-\frac{u^2}{9}+o(u^2)$$

$$=1+\frac{1-\cos x}{3}-\frac{(1-\cos x)^2}{9}+o\left((1-\cos x)^2\right).$$

由于

$$1-\cos x=\frac{x^2}{2}-\frac{x^4}{24}+o(x^4),$$

代入上式，得到展开式

$$\sqrt[3]{2-\cos x}=1+\frac{x^2}{6}-\frac{x^4}{24}+o(x^4).$$

请读者思考一下，为什么不能将 $\sqrt[3]{2-\cos x}$ 化为 $\sqrt[3]{2}\cdot\sqrt[3]{1-\frac{\cos x}{2}}$，再对 $\sqrt[3]{1-\frac{\cos x}{2}}$ 使用例 5.4.3 的结论。

**定理 5.4.1 (Taylor 多项式与导数的关系)** @174

设 $f(x)$ 在 $x_0$ 的某个邻域有 $n+2$ 阶导数存在，则它的 $n+1$ 次 Taylor 多项式的导数恰为 $f'(x)$ 的 $n$ 次 Taylor 多项式。

证明留作习题。这个性质给我们带来很大的方便。

**例 5.4.6 ($\ln(1+x)$ 在 $x=0$ 处的 Taylor 公式)** @174

求 $f(x)=\ln(1+x)$ 在 $x=0$ 处的 Taylor 公式。

**解** 由于 $[\ln(1+x)]'=\dfrac{1}{1+x}$，设 $\ln(1+x)$ 的 Taylor 公式为

$$\ln(1+x)=a_0+a_1x+a_2x^2+\cdots+a_nx^n+o(x^n),$$

则由定理 5.4.1，

$$[\ln(1+x)]'=a_1+2a_2x+3a_3x^2+\cdots+na_nx^{n-1}+o(x^{n-1}).$$

由于 $[\ln(1+x)]'=\dfrac{1}{1+x}$，而由例 5.4.3 的（b），$\dfrac{1}{1+x}$ 的 Taylor 公式为

$$\frac{1}{1+x}=1-x+x^2-x^3+x^4-\cdots+(-1)^{n-1}x^{n-1}+o(x^{n-1}),$$

比较两式，便得到

$$a_j=\frac{(-1)^{j-1}}{j},\quad j=1,2,\cdots,n,$$

同时可以明显看出

$$a_0=\ln 1=0,$$

因此可得

$$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+\cdots+(-1)^{n-1}\frac{x^n}{n}+o(x^n).$$

**例 5.4.7 ($\arctan x$ 在 $x=0$ 处的 Taylor 公式)** @175

求 $f(x)=\arctan x$ 在 $x=0$ 处的 Taylor 公式。

**解** 由例 5.4.3 的（b），函数 $\dfrac{1}{1+x^2}$ 在 $x=0$ 的 Taylor 公式为

$$\frac{1}{1+x^2}=1-x^2+x^4-x^6+x^8-\cdots+(-1)^n x^{2n}+o(x^{2n+1}),$$

因为 $(\arctan x)'=\dfrac{1}{1+x^2}$，按例 5.4.6 同样的方法，易知

$$\arctan x=x-\frac{x^3}{3}+\frac{x^5}{5}-\cdots+(-1)^n\frac{x^{2n+1}}{2n+1}+o(x^{2n+2}).$$

**例 5.4.8 ($\sqrt{x}$ 在 $x=1$ 处的 Taylor 公式)** @175

求 $f(x)=\sqrt{x}$ 在 $x=1$ 处的 Taylor 公式。注意这时并不需要像例 5.3.2 那样去计算 $f^{(j)}(1)$。

**解** 将 $\sqrt{x}$ 改写成 $\sqrt{1+(x-1)}$，用例 5.4.3 的（c）的结论，即有

$$\sqrt{x}=\sqrt{1+(x-1)}=1+\frac{1}{2}(x-1)-\frac{1}{2\cdot 4}(x-1)^2+\frac{1\cdot 3}{2\cdot 4\cdot 6}(x-1)^3-\cdots+$$

$$(-1)^{n-1}\frac{(2n-3)!!}{(2n)!!}(x-1)^n+o\left((x-1)^n\right).$$

函数 $f(x)$ 在 $x=x_0$ 处的 Taylor 公式可以通过对它在 $x=0$ 处的 Taylor 公式作适当的变换后直接得到，而不需要再按定义去计算。

**例 5.4.9 (用 Taylor 多项式近似计算 $e$ 并估计误差)** @175

用 $e^x$ 的 $10$ 次 Taylor 多项式求 $e$ 的近似值，并估计误差。

**解** 在 $e^x$ 的 Taylor 公式（例 5.4.1）中取 $x=1$，$n=10$，则可算得

$$e\approx 1+1+\frac{1}{2!}+\frac{1}{3!}+\cdots+\frac{1}{10!}=2.718\,281\,801\cdots.$$

由于 $e$ 的精确值为 $e=2.718\,281\,828\cdots$，可以看出这么算得的结果是比较准确的。关于计算的误差，则有如下的估计

$$|d|=\left.\left(\frac{e^{\xi}}{11!}x^{11}\right)\right|_{x=1}<\frac{3}{11!}\approx 6.8\times 10^{-8}.$$

必须注意，Taylor 公式只是一种局部性质，因此在用它进行近似计算时，$x$ 不能远离 $x_0$，否则效果会比较差。

如在 $\ln(1+x)$ 的 Taylor 公式中令 $x=1$，取它的前 $10$ 项计算 $\ln 2$ 的近似值，得到

$$\ln 2\approx 1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\frac{1}{5}-\frac{1}{6}+\frac{1}{7}-\frac{1}{8}+\frac{1}{9}-\frac{1}{10}=0.645\,634\,92\cdots,$$

而 $\ln 2=0.693\,147\,18\cdots$，误差相当大。

如果改用其他形式的 Taylor 公式，如

$$\ln\frac{1+x}{1-x}=\ln(1+x)-\ln(1-x)$$

$$=\left[x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots-\frac{x^{2n}}{2n}\right]-\left[-x-\frac{x^2}{2}-\frac{x^3}{3}-\cdots-\frac{x^{2n}}{2n}\right]+o(x^{2n})$$

$$=2\left[x+\frac{x^3}{3}+\frac{x^5}{5}+\cdots+\frac{x^{2n-1}}{2n-1}\right]+o(x^{2n}).$$

令 $x=\dfrac{1}{3}$，只取前两项便有

$$\ln 2\approx 2\left[\frac{1}{3}+\frac{1}{3}\left(\frac{1}{3}\right)^3\right]=0.691\,35\cdots,$$

取前四项则可达到

$$\ln 2\approx 2\left[\frac{1}{3}+\frac{1}{3}\left(\frac{1}{3}\right)^3+\frac{1}{5}\left(\frac{1}{3}\right)^5+\frac{1}{7}\left(\frac{1}{3}\right)^7\right]=0.693\,134\,75\cdots,$$

效果比前面好得多。请读者通过对余项的分析自行考察其原因（留作习题）。

**例 5.4.10 (用 Taylor 公式求极限)** @176

求 $\displaystyle\lim_{x\to 0}\frac{\cos x-e^{-\frac{x^2}{2}}}{x^4}$。

**解** 这是个 $\dfrac{0}{0}$ 待定型的极限问题。如果用 L'Hospital 法则，则分子分母需要求导 $4$ 次，计算过程相当繁琐；若采用 Taylor 公式，则

$$\lim_{x\to 0}\frac{\cos x-e^{-\frac{x^2}{2}}}{x^4}$$

$$=\lim_{x\to 0}\frac{\left[1-\frac{x^2}{2!}+\frac{x^4}{4!}+o(x^4)\right]-\left[1+\left(-\frac{x^2}{2}\right)+\frac{1}{2!}\left(-\frac{x^2}{2}\right)^2+o(x^4)\right]}{x^4}$$

$$=\lim_{x\to 0}\frac{-\frac{1}{12}x^4+o(x^4)}{x^4}=-\frac{1}{12}.$$

计算过程就简洁得多了。

**例 5.4.11 (用 Taylor 公式求极限)** @177

求 $\displaystyle\lim_{x\to 0}\frac{\ln(1+\sin^2 x)-6\left(\sqrt[3]{2-\cos x}-1\right)}{x^4}$。

**解** 这也是个 $\dfrac{0}{0}$ 待定型的极限问题。由例 5.4.5 和例 5.4.6，有

$$\sqrt[3]{2-\cos x}-1=\frac{x^2}{6}-\frac{x^4}{24}+o(x^4),\quad \ln(1+\sin^2 x)=\sin^2 x-\frac{\sin^4 x}{2}+o(\sin^4 x).$$

用 $\sin^2 x=\left[x-\frac{x^3}{6}+o(x^4)\right]^2$ 代入，即有

$$\ln(1+\sin^2 x)=x^2-\frac{5x^4}{6}+o(x^4).$$

于是，

$$\lim_{x\to 0}\frac{\ln(1+\sin^2 x)-6\left(\sqrt[3]{2-\cos x}-1\right)}{x^4}=\lim_{x\to 0}\frac{\left[x^2-\frac{5}{6}x^4+o(x^4)\right]-6\left[\frac{1}{6}x^2-\frac{1}{24}x^4+o(x^4)\right]}{x^4}=-\frac{7}{12}.$$

这道题若用 L'Hospital 法则来做将不胜其烦，请读者自行加以对照。

**例 5.4.12 (用 Taylor 公式证明不等式)** @178

设 $\alpha>1$，证明：当 $x>-1$ 时成立

$$(1+x)^\alpha\geqslant 1+\alpha x,$$

且等号仅当 $x=0$ 时成立。

**证明** 对 $f(x)=(1+x)^\alpha$ 应用在 $x=0$ 处的带 Lagrange 余项的 Taylor 公式，得到

$$(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2}(1+\theta x)^{\alpha-2}x^2,\quad x>-1.$$

注意到上式中最后一项是非负的，且仅当 $x=0$ 时为零，所以

$$(1+x)^\alpha\geqslant 1+\alpha x,\quad x>-1,$$

且等号仅当 $x=0$ 时成立。

**例 5.4.13 (用 Taylor 公式估计导数)** @178

设 $f(x)$ 在 $[0,1]$ 上具有二阶导数，且 $[0,1]$ 上成立 $|f(x)|\leqslant A$，$|f''(x)|\leqslant B$。证明

$$|f'(x)|\leqslant 2A+\frac{1}{2}B,\quad x\in[0,1].$$

**证明** 对于任意 $c\in[0,1]$，$f(x)$ 在 $x=c$ 处的带 Lagrange 余项的 Taylor 公式为

$$f(x)=f(c)+f'(c)(x-c)+\frac{1}{2}f''(\xi)(x-c)^2,\quad x\in[0,1],$$

其中 $\xi$ 在 $c$ 与 $x$ 之间，因此 $\xi\in[0,1]$。分别取 $x=0$ 与 $x=1$ 得

$$f(0)=f(c)+f'(c)(0-c)+\frac{1}{2}f''(\xi_1)(0-c)^2,$$

$$f(1)=f(c)+f'(c)(1-c)+\frac{1}{2}f''(\xi_2)(1-c)^2,$$

两式相减可得

$$f'(c)=f(1)-f(0)-\frac{1}{2}\left[f''(\xi_2)(1-c)^2-f''(\xi_1)c^2\right],$$

于是由已知条件得

$$|f'(c)|\leqslant |f(1)|+|f(0)|+\frac{1}{2}\left[|f''(\xi_2)|(1-c)^2+|f''(\xi_1)|c^2\right]$$

$$\leqslant 2A+\frac{B}{2}\left[(1-c)^2+c^2\right].$$

注意到在 $[0,1]$ 上成立 $(1-x)^2+x^2\leqslant 1$（见本章第 1 节习题 12（5）），因此

$$|f'(c)|\leqslant 2A+\frac{1}{2}B.$$

由 $c$ 在 $[0,1]$ 上的任意性，即得结论。

**注 (曲线的渐近线)** @178

若曲线 $y=f(x)$ 上的点 $(x,f(x))$ 到直线 $y=ax+b$ 的距离在 $x\to+\infty$ 或 $x\to-\infty$ 时趋于零，则称直线 $y=ax+b$ 是曲线 $y=f(x)$ 的一条**渐近线**。当 $a=0$ 时称为**水平渐近线**，否则称为**斜渐近线**。显然，直线 $y=ax+b$ 是曲线 $y=f(x)$ 的渐近线的充分必要条件为

$$\lim_{x\to+\infty}\left[f(x)-(ax+b)\right]=0\quad \text{或}\quad \lim_{x\to-\infty}\left[f(x)-(ax+b)\right]=0.$$

如果 $y=ax+b$ 是曲线 $y=f(x)$ 的渐近线，则

$$\lim_{x\to+\infty}\frac{f(x)-(ax+b)}{x}=0\quad \left(\text{或}\ \lim_{x\to-\infty}\frac{f(x)-(ax+b)}{x}=0\right),$$

因此首先有

$$a=\lim_{x\to+\infty}\frac{f(x)}{x}\quad \left(\text{或}\ a=\lim_{x\to-\infty}\frac{f(x)}{x}\right).$$

其次，再由 $\lim_{x\to+\infty}[f(x)-(ax+b)]=0$（或 $\lim_{x\to-\infty}[f(x)-(ax+b)]=0$）可得

$$b=\lim_{x\to+\infty}\left[f(x)-ax\right]\quad \left(\text{或}\ b=\lim_{x\to-\infty}\left[f(x)-ax\right]\right).$$

反之，如果由以上两式确定了 $a$ 和 $b$，那么 $y=ax+b$ 就是曲线 $y=f(x)$ 的一条渐近线。

注意，如果上面的极限计算对于 $x\to\infty$ 成立，则说明直线 $y=ax+b$ 关于曲线 $y=f(x)$ 在 $x\to+\infty$ 和 $-\infty$ 两个方向上都是渐近线。

除上述情况外，如果当 $x\to a^+$ 或 $a^-$ 时，$f(x)$ 趋于 $+\infty$ 或 $-\infty$，即

$$\lim_{x\to a^+}f(x)=\pm\infty\quad \text{或}\quad \lim_{x\to a^-}f(x)=\pm\infty,$$

则称直线 $x=a$ 是曲线 $y=f(x)$ 的一条**垂直渐近线**。

求曲线的渐近线方程本质上就是求函数的极限，关于求函数的极限，可以有多种方法，但对于一些特殊的情况，则需要应用 Taylor 公式。

**例 5.4.14 (求渐近线)** @179

求曲线 $y=\dfrac{(x-1)^2}{3(x+1)}$ 的渐近线方程。

**解** 由于

$$a=\lim_{x\to\infty}\frac{y}{x}=\lim_{x\to\infty}\frac{(x-1)^2}{3x(x+1)}=\frac{1}{3},$$

$$b=\lim_{x\to\infty}\left[\frac{(x-1)^2}{3(x+1)}-ax\right]=\lim_{x\to\infty}\left[\frac{(x-1)^2}{3(x+1)}-\frac{1}{3}x\right]=\frac{1}{3}\lim_{x\to\infty}\frac{-3x+1}{x+1}=-1,$$

因此 $y=\dfrac{x}{3}-1$ 为曲线 $y=\dfrac{(x-1)^2}{3(x+1)}$ 的斜渐近线。又由于

$$\lim_{x\to -1^+}\frac{(x-1)^2}{3(x+1)}=+\infty,\quad \lim_{x\to -1^-}\frac{(x-1)^2}{3(x+1)}=-\infty,$$

可知 $x=-1$ 是曲线 $y=\dfrac{(x-1)^2}{3(x+1)}$ 的垂直渐近线。

显然，$y=\dfrac{x}{3}-1$ 在 $x\to+\infty$ 和 $-\infty$ 两个方向上都是曲线 $y=\dfrac{(x-1)^2}{3(x+1)}$ 的斜渐近线，而 $x=-1$ 在 $x\to a^+$ 和 $a^-$ 两个方向上都是曲线 $y=\dfrac{(x-1)^2}{3(x+1)}$ 的垂直渐近线。

**例 5.4.15 (用 Taylor 公式求渐近线)** @179

求曲线 $y=\sqrt[3]{x^3-x^2-x+1}$ 的渐近线方程。

**解** 设 $y=\sqrt[3]{x^3-x^2-x+1}$ 的渐近线方程为 $y=ax+b$，则由定义

$$a=\lim_{x\to\infty}\frac{y}{x}=\lim_{x\to\infty}\frac{\sqrt[3]{x^3-x^2-x+1}}{x}=\lim_{x\to\infty}\sqrt[3]{1-\frac{x^2+x-1}{x^3}}=1,$$

$$b=\lim_{x\to\infty}\left(\sqrt[3]{x^3-x^2-x+1}-x\right)=\lim_{x\to\infty}x\left(\sqrt[3]{1-\frac{x^2+x-1}{x^3}}-1\right)$$

$$=\lim_{x\to\infty}x\left[\left(1-\frac{1}{3}\cdot\frac{x^2+x-1}{x^3}+o\left(\frac{1}{x}\right)\right)-1\right]=\lim_{x\to\infty}\left[-\frac{1}{3}+o(1)\right]=-\frac{1}{3},$$

因此 $y=\sqrt[3]{x^3-x^2-x+1}$ 的渐近线方程为

$$y=x-\frac{1}{3}.$$

例 5.4.14 和例 5.4.15 的图形请见下一节的图 5.5.4 和图 5.5.5。

**例 5.4.16 (用 Taylor 公式求渐近线)** @180

求曲线 $y=x^3\left(e^{\frac{1}{x}}+e^{-\frac{1}{x}}-2\right)$ 的渐近线方程。

**解** 设 $y=x^3\left(e^{\frac{1}{x}}+e^{-\frac{1}{x}}-2\right)$ 的渐近线方程为 $y=ax+b$，则由定义

$$a=\lim_{x\to\infty}\frac{y}{x}=\lim_{x\to\infty}x^2\left(e^{\frac{1}{x}}+e^{-\frac{1}{x}}-2\right)$$

$$=\lim_{x\to\infty}x^2\left[\left(1+\frac{1}{x}+\frac{1}{2x^2}+o\left(\frac{1}{x^2}\right)\right)+\left(1-\frac{1}{x}+\frac{1}{2x^2}+o\left(\frac{1}{x^2}\right)\right)-2\right]=1,$$

$$b=\lim_{x\to\infty}\left[x^3\left(e^{\frac{1}{x}}+e^{-\frac{1}{x}}-2\right)-x\right]$$

$$=\lim_{x\to\infty}\left\{x^3\left[\left(1+\frac{1}{x}+\frac{1}{2x^2}+\frac{1}{6x^3}+o\left(\frac{1}{x^3}\right)\right)+\left(1-\frac{1}{x}+\frac{1}{2x^2}-\frac{1}{6x^3}+o\left(\frac{1}{x^3}\right)\right)-2\right]-x\right\}$$

$$=\lim_{x\to\infty}\left[x+o(1)-x\right]=0.$$

因此 $y=x$ 为曲线 $y=x^3\left(e^{\frac{1}{x}}+e^{-\frac{1}{x}}-2\right)$ 的斜渐近线。又由于

$$\lim_{x\to 0^+}x^3\left(e^{\frac{1}{x}}+e^{-\frac{1}{x}}-2\right)=\lim_{x\to 0^+}x^3e^{\frac{1}{x}}=+\infty,\quad \lim_{x\to 0^-}x^3\left(e^{\frac{1}{x}}+e^{-\frac{1}{x}}-2\right)=\lim_{x\to 0^-}x^3e^{-\frac{1}{x}}=-\infty,$$

可知 $x=0$ 是曲线 $y=x^3\left(e^{\frac{1}{x}}+e^{-\frac{1}{x}}-2\right)$ 的垂直渐近线。

**注 (外推方法)** @180

外推是一种通过将精度较低的近似值进行适当组合，产生精度较高的近似值的方法，它的基础是 Taylor 公式，其原理可以简述如下。

若对于某个值 $a$，按参数 $h$ 算出的近似值 $a_1(h)$ 可以展开成

$$a_1(h)=a+c_1h+c_2h^2+c_3h^3+\cdots$$

（这里先不管 $c_i$ 的具体形式），那么按参数 $\dfrac{h}{2}$ 算出的近似值 $a_1\left(\dfrac{h}{2}\right)$ 就是

$$a_1\left(\frac{h}{2}\right)=a+\frac{1}{2}c_1h+\frac{1}{4}c_2h^2+\frac{1}{8}c_3h^3+\cdots,$$

$a_1(h)$ 和 $a_1\left(\dfrac{h}{2}\right)$ 与准确值 $a$ 的误差都是 $O(h)$ 阶的。现在，将后一式乘上 $2$ 减去前一式，便得到

$$a_2(h)=\frac{2a_1\left(\frac{h}{2}\right)-a_1(h)}{2-1}=a+d_2h^2+d_3h^3+\cdots,$$

也就是说，对两个 $O(h)$ 阶的近似值花少量几步四则运算进行组合之后，却得到了具有 $O(h^2)$ 阶的近似值 $a_2(h)$，这样的过程就称为**外推**。

若进行了一次外推之后精度仍未达到要求，则可以从 $a_2(h)$ 出发再次外推，

$$a_3(h)=\frac{4a_2\left(\frac{h}{2}\right)-a_2(h)}{4-1}=a+e_3h^3+e_4h^4+\cdots,$$

得到 $O(h^3)$ 阶的近似值 $a_3(h)$。这样的过程可以进行 $k-1$ 步，直到

$$a_k(h)=\frac{2^{k-1}a_{k-1}\left(\frac{h}{2}\right)-a_{k-1}(h)}{2^{k-1}-1}=a+O(h^k)$$

满足预先给定的精度。

外推方法能以较小的代价获得高精度的结果，因此是一种非常重要的近似计算技术。

**例 5.4.17 (割圆术与外推)** @181

古人很早就知道用“割圆术”，即计算圆的内接或外切正多边形的周长或面积来求圆周率 $\pi$，我国古代科学家曾在这方面作出过巨大的贡献。单位圆的内接正 $n$ 边形的面积可以表示为

$$S(h)=\frac{1}{2h}\sin(2h\pi),$$

这里 $h=\dfrac{1}{n}$，按照 Taylor 公式

$$S(h)=\frac{1}{2h}\left[2h\pi-\frac{(2h\pi)^3}{3!}+\frac{(2h\pi)^5}{5!}-\cdots\right]=\pi+c_1h^2+c_2h^4+c_3h^6+\cdots,$$

因此，其内接正 $2n$ 边形的面积可以表示为

$$S\left(\frac{h}{2}\right)=\frac{1}{h}\left[h\pi-\frac{(h\pi)^3}{3!}+\frac{(h\pi)^5}{5!}-\cdots\right]=\pi+\frac{1}{4}c_1h^2+\tilde{c}_2h^4+\tilde{c}_3h^6+\cdots,$$

用它们作为 $\pi$ 的近似值，误差都是 $O(h^2)$ 量级的。

现在将这两个近似的程度不够理想的值按以下方式组合：

$$\tilde{S}(h)=\frac{4S\left(\frac{h}{2}\right)-S(h)}{4-1}=S\left(\frac{h}{2}\right)+\frac{S\left(\frac{h}{2}\right)-S(h)}{3},$$

那么通过简单的计算就可以知道

$$\tilde{S}(h)=\pi+d_2h^4+d_3h^6+\cdots,$$

$h^2$ 项被消掉了！也就是说，用 $\tilde{S}(h)$ 近似表示 $\pi$，其精度可以大大提高。

我国三国时的著名数学家刘徽曾对半径为 $10$ 的圆算出

$$100\cdot S\left(\frac{1}{96}\right)=313\ \frac{584}{625},\quad 100\cdot S\left(\frac{1}{192}\right)=314\ \frac{64}{625},$$

接着他“以一百九十二觚之幂以率消息”，“当取此分寸之三十六”，用现在的话来说，即以 $\dfrac{36}{625}$ 加到 $100\cdot S\left(\dfrac{1}{192}\right)$ 上去，便得到了当时最精确的圆周率

$$\pi\approx\frac{1}{100}\left(314\ \frac{64}{625}+\frac{36}{625}\right)=3.141\,6.$$

后人发现，他用的增量 $\dfrac{36}{625}$ 与 $\tilde{S}(h)$ 表达式中对 $S\left(\dfrac{h}{2}\right)$ 的修正量

$$\frac{S\left(\frac{h}{2}\right)-S(h)}{3}=\frac{314\ \frac{64}{625}-313\ \frac{584}{625}}{3}=\frac{35}{625}$$

相当接近，因此有理由认为，他在当时已经掌握了某种与外推方法类似的计算技术。如果单纯由圆的内接正多边形的面积来计算，那要算至圆的内接正 $3072$ 边形方能达到这样的精度，计算中包含着许多开方运算，这在用算筹计算的魏晋时代（阿拉伯数字尚未传入），其工作量之大简直无法想象。

**例 5.4.18 ($e$ 是无理数)** @182

证明：$\mathrm{e}$ 是无理数。

**证明** 用反证法。假设 $\mathrm{e}$ 是有理数，那么显而易见，一定存在充分大的自然数 $m$，使得 $(m!)\mathrm{e}$ 是正整数。

在 $\mathrm{e}^x$ 的 Taylor 公式

$$\mathrm{e}^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots+\frac{x^n}{n!}+\frac{\mathrm{e}^{\theta x}}{(n+1)!}x^{n+1},\quad \theta\in(0,1)$$

中，将 $n$ 取为 $m$，并令 $x=1$。由于 $\mathrm{e}^x$ 在整个实数范围都满足定理 5.3.2 的条件，即有

$$\mathrm{e}=1+1+\frac{1}{2!}+\frac{1}{3!}+\cdots+\frac{1}{m!}+\frac{\mathrm{e}^\theta}{(m+1)!},\quad \theta\in(0,1).$$

两边同乘上 $m!$，便得到

$$(m!)\mathrm{e}=(m!)\left[1+1+\frac{1}{2!}+\frac{1}{3!}+\cdots+\frac{1}{m!}\right]+\frac{(m!)\mathrm{e}^\theta}{(m+1)!},$$

即

$$(m!)\left\{\mathrm{e}-\left[1+1+\frac{1}{2!}+\frac{1}{3!}+\cdots+\frac{1}{m!}\right]\right\}=\frac{\mathrm{e}^\theta}{m+1}.$$

按假设，等式的左端是正整数。

但由于 $\mathrm{e}^x$ 是单调增加函数，而 $\theta\in(0,1)$，因此

$$1<\mathrm{e}^\theta<3,$$

代入上式的右端，就得到估计式

$$\frac{1}{m+1}<\frac{\mathrm{e}^\theta}{m+1}<\frac{3}{m+1}.$$

于是，对于任意正整数 $m\geqslant 2$，都有 $\dfrac{\mathrm{e}^\theta}{m+1}\in(0,1)$，也就是说，上述等式的右端绝不可能是正整数，这样就导出了矛盾。

所以假设 $\mathrm{e}$ 是有理数不成立，即 $\mathrm{e}$ 是无理数。

#### 习题（p183–184）

**习题 1** @183

求下列函数在 $x=0$ 处的 Taylor 公式（展开到指定的 $n$ 次）：

(1) $f(x)=\dfrac{1}{\sqrt[3]{1-x}}$，$n=4$；

(2) $f(x)=\cos(x+\alpha)$，$n=4$；

(3) $f(x)=\sqrt{2+\sin x}$，$n=3$；

(4) $f(x)=e^{\sin x}$，$n=4$；

(5) $f(x)=\tan x$，$n=5$；

(6) $f(x)=\ln(\cos x)$，$n=6$；

(7) $f(x)=\begin{cases}\dfrac{x}{e^x-1}, & x\ne0,\\[6pt] 1, & x=0,\end{cases}$ $n=4$；

(8) $f(x)=\begin{cases}\ln\dfrac{\sin x}{x}, & x\ne0,\\[6pt] 0, & x=0,\end{cases}$ $n=4$；

(9) $f(x)=\sqrt{1-2x+x^3}-\sqrt[3]{1-3x+x^2}$，$n=3$。

**习题 2** @183

求下列函数在指定点处的 Taylor 公式：

(1) $f(x)=-2x^3+3x^2-2$，$x_0=1$；

(2) $f(x)=\ln x$，$x_0=e$；

(3) $f(x)=\ln x$，$x_0=1$；

(4) $f(x)=\sin x$，$x_0=\dfrac{\pi}{6}$；

(5) $f(x)=\sqrt{x}$，$x_0=2$。

**习题 3** @183

通过对展开式及其余项的分析，说明用

$$\ln2=\ln\frac{1+x}{1-x}\bigg|_{x=\frac{1}{3}}\approx2\left(x+\frac{x^3}{3}+\frac{x^5}{5}+\cdots+\frac{x^{2n-1}}{2n-1}\right)\bigg|_{x=\frac{1}{3}}$$

比用

$$\ln2=\ln(1+x)\bigg|_{x=1}\approx\left(x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+\cdots+(-1)^{n-1}\frac{x^n}{n}\right)\bigg|_{x=1}$$

效果好得多的两个原因。

**习题 4** @183

利用上题的讨论结果，不加计算，判别用哪个公式计算 $\pi$ 的近似值效果更好，为什么？

(1) $\dfrac{\pi}{4}=\arctan1\approx\left[x-\dfrac{x^3}{3}+\dfrac{x^5}{5}-\cdots+(-1)^n\dfrac{x^{2n+1}}{2n+1}\right]_{x=1}$；

(2) $\dfrac{\pi}{4}=4\arctan\dfrac{1}{5}-\arctan\dfrac{1}{239}$（Machin 公式）

$$\approx4\left[x-\frac{x^3}{3}+\cdots+(-1)^n\frac{x^{2n+1}}{2n+1}\right]_{x=\frac{1}{5}}-\left[x-\frac{x^3}{3}+\cdots+(-1)^n\frac{x^{2n+1}}{2n+1}\right]_{x=\frac{1}{239}}.$$

**习题 5** @183

利用 Taylor 公式求近似值（精确到 $10^{-4}$）：

(1) $\lg11$；

(2) $\sqrt[3]{e}$；

(3) $\sin31^\circ$；

(4) $\cos89^\circ$；

(5) $\sqrt[5]{250}$；

(6) $(1.1)^{1.2}$。

**习题 6** @183

利用函数的 Taylor 公式求极限：

(1) $\lim\limits_{x\to0}\dfrac{e^x\sin x-x(1+x)}{x^3}$；

(2) $\lim\limits_{x\to0^+}\dfrac{a^x+a^{-x}-2}{x^2}\quad(a>0)$；

(3) $\lim\limits_{x\to0}\left(\dfrac{1}{x}-\csc x\right)$；

(4) $\lim\limits_{x\to+\infty}\left(\sqrt[5]{x^5+x^4}-\sqrt[5]{x^5-x^4}\right)$；

(5) $\lim\limits_{x\to+\infty}\left[x-x^2\ln\left(1+\dfrac{1}{x}\right)\right]$；

(6) $\lim\limits_{x\to0}\dfrac{1}{x}\left(\dfrac{1}{x}-\dfrac{1}{\tan x}\right)$；

(7) $\lim\limits_{x\to+\infty}x^{\frac{3}{2}}\left(\sqrt{x+1}+\sqrt{x-1}-2\sqrt{x}\right)$；

(8) $\lim\limits_{x\to+\infty}\left[\left(x^3-x^2+\dfrac{x}{2}\right)e^{\frac{1}{x}}-\sqrt{x^6-1}\right]$。

**习题 7** @184

利用 Taylor 公式证明不等式：

(1) $x-\dfrac{x^2}{2}<\ln(1+x)<x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$，$x>0$；

(2) $(1+x)^\alpha<1+\alpha x+\dfrac{\alpha(\alpha-1)}{2}x^2$，$1<\alpha<2$，$x>0$。

**习题 8** @184

判断下列函数所表示的曲线是否存在渐近线，若存在的话求出渐近线方程：

(1) $y=\dfrac{x^2}{1+x}$；

(2) $y=\dfrac{2x}{1+x^2}$；

(3) $y=\sqrt{6x^2-8x+3}$；

(4) $y=(2+x)e^{\frac{1}{x}}$；

(5) $y=\dfrac{e^x+e^{-x}}{2}$；

(6) $y=\ln\dfrac{1+x}{1-x}$；

(7) $y=x+\operatorname{arccot}x$；

(8) $y=\sqrt[3]{(x-2)(x+1)^2}$；

(9) $y=\arccos\dfrac{1-x^2}{1+x^2}$；

(10) $y=x^5\left(\cos\dfrac{1}{x}-e^{-\frac{1}{2x^2}}\right)$；

(11) $y=x^2\left(xe^{\frac{1}{x}}-\sqrt[3]{x^3+x^2}\right)$；

(12) $y=x^2\left(xe^{\frac{1}{2x}}-\sqrt{x^2+x}\right)$。

**习题 9** @184

(1) 设 $0<x_1<\dfrac{\pi}{2}$，$x_{n+1}=\sin x_n$（$n=1,2,\cdots$），证明：

(i) $\lim\limits_{n\to\infty}x_n=0$；

(ii) $x_n^2\sim\dfrac{3}{n}\quad(n\to\infty)$。

(2) 设 $y_1>0$，$y_{n+1}=\ln(1+y_n)$（$n=1,2,\cdots$），证明：

(i) $\lim\limits_{n\to\infty}y_n=0$；

(ii) $y_n\sim\dfrac{2}{n}\quad(n\to\infty)$。

**习题 10** @184

设函数 $f(x)$ 在 $[0,1]$ 上二阶可导，且满足 $|f''(x)|\leqslant1$，$f(x)$ 在区间 $(0,1)$ 内取到最大值 $\dfrac{1}{4}$。证明：

$$|f(0)|+|f(1)|\leqslant1.$$

**习题 11** @184

设 $f(x)$ 在 $[0,1]$ 上二阶可导，且在 $[0,1]$ 上成立

$$|f(x)|\leqslant1,\qquad|f''(x)|\leqslant2.$$

证明在 $[0,1]$ 上成立 $|f'(x)|\leqslant3$。

**习题 12** @184

设函数 $f(x)$ 在 $[0,1]$ 上二阶可导，且 $f(0)=f(1)=0$，$\min\limits_{0\leqslant x\leqslant1}f(x)=-1$。证明：

$$\max_{0\leqslant x\leqslant1}f''(x)\geqslant8.$$

**习题 13** @184

设 $f(x)$ 在 $[a,b]$ 上二阶可导，$f(a)=f(b)=0$，证明：

$$\max_{a\leqslant x\leqslant b}|f(x)|\leqslant\frac{1}{8}(b-a)^2\max_{a\leqslant x\leqslant b}|f''(x)|.$$

### 5.5 应用举例（p184–196）

**注 (微分学的应用价值)** @184

微分学具有非常重要的实际应用价值。作为入门，我们在本节中先初步看一些例子，使读者获得一定的感性认识，并能够举一反三地解决一些简单的实际问题，为今后进一步深入学习奠定基础。

**注 (极值问题与驻点)** @185

首先我们利用微分学知识来讨论函数的极值问题。

设 $x_0$ 为 $f(x)$ 的一个极值点（即极大值点或极小值点），如果 $f(x)$ 在 $x_0$ 处可导，则由 Fermat 引理，必有 $f'(x_0)=0$。这就是说，$f(x)$ 的全部极值点必定都在使得 $f'(x)=0$ 和使得 $f'(x)$ 不存在的点集之中。使 $f'(x)=0$ 的点称为 $f(x)$ 的**驻点**。所以，我们可以先求出 $f(x)$ 的驻点（即使得 $f'(x)=0$ 的点）与使得 $f'(x)$ 不存在的点，再进行判别。

**定理 5.5.1 (极值点判定定理)** @185

设函数 $f(x)$ 在 $x_0$ 点的某一邻域中有定义，且 $f(x)$ 在 $x_0$ 点连续。

（1）设存在 $\delta>0$，使得 $f(x)$ 在 $(x_0-\delta,x_0)$ 与 $(x_0,x_0+\delta)$ 上可导，

（i）若在 $(x_0-\delta,x_0)$ 上有 $f'(x)\geq 0$，在 $(x_0,x_0+\delta)$ 上有 $f'(x)\leq 0$，则 $x_0$ 是 $f(x)$ 的极大值点；

（ii）若在 $(x_0-\delta,x_0)$ 上有 $f'(x)\leq 0$，在 $(x_0,x_0+\delta)$ 上有 $f'(x)\geq 0$，则 $x_0$ 是 $f(x)$ 的极小值点；

（iii）若 $f'(x)$ 在 $(x_0-\delta,x_0)$ 与 $(x_0,x_0+\delta)$ 上同号，则 $x_0$ 不是 $f(x)$ 的极值点。

（2）设 $f'(x_0)=0$，且 $f(x)$ 在 $x_0$ 点二阶可导，

（i）若 $f''(x_0)<0$，则 $x_0$ 是 $f(x)$ 的极大值点；

（ii）若 $f''(x_0)>0$，则 $x_0$ 是 $f(x)$ 的极小值点；

（iii）若 $f''(x_0)=0$，则 $x_0$ 可能是 $f(x)$ 的极值点，也可能不是 $f(x)$ 的极值点。

**注 (关于二阶导数判定的说明)** @185

关于定理 5.5.1 中 (2)(iii)，可分别考察函数 $y=x^4$，$y=-x^4$ 和 $y=x^3$。$x=0$ 是 $y=x^4$ 的极小值点，是 $y=-x^4$ 的极大值点，而不是 $y=x^3$ 的极值点，但它们都满足 $y'(0)=0$ 和 $y''(0)=0$ 的条件。

**例 5.5.1 (无理函数的极值)** @186

求函数 $f(x)=\sqrt[3]{(2x-x^2)^2}$ 的极值。

解：函数 $f(x)$ 的定义域为 $(-\infty,+\infty)$。由$$f'(x)=\frac{4}{3}(2x-x^2)^{-\frac{1}{3}}(1-x),$$可知 $f(x)$ 的驻点为 $x=1$，使得 $f'(x)$ 不存在的点为 $x=0$ 和 $x=2$。由于

（1）当 $-\infty<x<0$ 时，$f'(x)<0$；

（2）当 $0<x<1$ 时，$f'(x)>0$；

（3）当 $1<x<2$ 时，$f'(x)<0$；

（4）当 $2<x<+\infty$ 时，$f'(x)>0$，

由定理 5.5.1 中 (1) 的结论知 $f(0)=0$ 是极小值，$f(1)=1$ 是极大值，$f(2)=0$ 是极小值。

**例 5.5.2 (多项式函数的极值)** @186

求函数 $f(x)=(x^2-1)^3+1$ 的极值。

解：函数 $f(x)$ 的定义域为 $(-\infty,+\infty)$。计算得$$f'(x)=6x(x^2-1)^2,\qquad f''(x)=6(x^2-1)(5x^2-1).$$显然 $f(x)$ 的驻点为 $x=0$，$x=1$ 和 $x=-1$。由于 $f''(0)=6>0$，所以由定理 5.5.1 中 (2) 的结论知 $f(0)=0$ 是极小值。

由于 $f''(\pm 1)=0$，不能用定理 5.5.1 中 (2) 的结论。但由于 $f'(x)$ 在 $x=1$ 与 $x=-1$ 的左、右侧保持同号，由定理 5.5.1 中 (1) 的结论，知 $f(1)$ 和 $f(-1)$ 都不是函数 $f(x)$ 的极值。

**注 (最值问题)** @186

在自然科学、生产技术、经济管理等领域，经常需要研究如何花费最小代价去获取最大收益的问题，这在许多情况下，可以归结为求一个函数在某一范围内的最大值或最小值问题。

根据连续函数的性质，闭区间上的连续函数必定能取到最大值与最小值。需要注意的是，如果去掉函数的连续性或者将闭区间改为开区间，函数有可能取不到最大值或最小值。

函数的最大值与最小值统称为函数的**最值**，使函数取到最大值（或最小值）的点称为函数的**最大值点**（或最小值点），也称为函数的**最值点**。

函数的极大值与极小值反映的是函数的一种局部性质，而函数的最大值与最小值反映的是函数在某一范围内的一种整体性质。

对于一个定义于闭区间 $[a,b]$ 上的函数 $f(x)$ 来说，区间的两个端点 $a$ 与 $b$ 是有可能成为它的最值点的。同时，若最值点属于开区间 $(a,b)$ 的话，那它一定是函数的极值点。因此，我们只要按照前面在极值问题中所述的方法，找出所有 $f(x)$ 的驻点与使 $f'(x)$ 不存在的点，再加上区间的端点，从中找出使函数取最大值或最小值的点就可以了。

**例 5.5.3 (闭区间上的最值)** @186

求函数 $f(x)=\sqrt[3]{(2x-x^2)^2}$ 在区间 $[-1,4]$ 上的最大值与最小值。

解：由例 5.5.1，已知函数 $f(x)$ 在区间 $[-1,4]$ 上的极大值点为 $x=1$，极大值为 $f(1)=1$，极小值点为 $x=0$ 与 $x=2$，两个极小值都为 $0$。为了求最大值与最小值，还须加上函数在区间端点的值 $f(-1)=\sqrt[3]{9}$ 与 $f(4)=4$。对这些值进行比较，就得到函数 $f(x)$ 在区间 $[-1,4]$ 上的最大值点为 $x=4$，最大值为 $f(4)=4$，最小值点为 $x=0$ 与 $x=2$，最小值为 $0$。

**例 5.5.4 (罐头用料最省)** @187

用铝合金制造容积固定的圆柱形罐头，罐身（侧面和底部）用整块材料拉制而成，顶盖是另装上去的，设顶盖的厚度是罐身厚度的三倍。问如何确定它的底面半径和高才能使得用料最省？

解：设罐身的厚度为 $\delta$，则顶盖的厚度是 $3\delta$。

如图 5.5.1 所示，记罐头的容积为 $V$，底面半径为 $r$，则高为 $h=\dfrac{V}{\pi r^2}$。于是，罐身的用料为$$U_1(r)=\delta\left(\pi r^2+2\pi rh\right)=\delta\left(\pi r^2+2\frac{V}{r}\right),$$顶盖的用料为$$U_2(r)=3\delta\pi r^2,$$因此问题化为求函数$$U(r)=U_1(r)+U_2(r)=\delta\left(4\pi r^2+2\frac{V}{r}\right),\qquad r\in(0,+\infty)$$的最小值。

对 $U(r)$ 求导，$$U'(r)=2\delta\left(4\pi r-\frac{V}{r^2}\right),$$因此 $U'(r)$ 只有惟一的零点 $r_0=\sqrt[3]{\dfrac{V}{4\pi}}$。由于$$U''(r)=4\delta\left(2\pi+\frac{V}{r^3}\right)>0,\qquad r\in(0,+\infty),$$所以 $r_0$ 是 $U(r)$ 的最小值点。

这时，相应的高为$$h_0=\frac{V}{\pi r_0^2}=\frac{4\pi r_0^3}{\pi r_0^2}=4r_0.$$也就是说，当罐头的高为底面直径的 $2$ 倍时用料最省。

用同样的方法可以推出，若圆柱形的有盖容器是用厚薄相同的材料制成的，那么当它的底面直径和高相等的时候用料最省。许多圆柱形的日常用品，如漱口杯、保温桶等，都是采用这样的比例（或近似这样的比例）设计的。

**例 5.5.5 (行进时间最短的路线)** @187

设一辆汽车在平原上的行驶速度为 $v_1$，在草原上的行驶速度为 $v_2$，现要求它以最短的时间从平原上的 $A$ 点到达草原上的 $B$ 点，问应该怎么走？

解：显然，在同一种地形上，汽车应沿直线行进，所以它从 $A$ 到 $B$ 的运动轨迹应是由两条直线段组成的折线。

设汽车的行驶路径如图 5.5.2 所示，那么它的整个行驶时间应为$$T(x)=\frac{\sqrt{h_1^2+x^2}}{v_1}+\frac{\sqrt{h_2^2+(l-x)^2}}{v_2}.$$由$$T'(x)=\frac{x}{v_1\sqrt{h_1^2+x^2}}-\frac{l-x}{v_2\sqrt{h_2^2+(l-x)^2}},$$可知 $T'(0)<0$，$T'(l)>0$。由于$$T''(x)=\frac{h_1^2}{v_1\left(h_1^2+x^2\right)^{3/2}}+\frac{h_2^2}{v_2\left(h_2^2+(l-x)^2\right)^{3/2}}>0,$$可知存在惟一的 $x_0\in(0,l)$，使得 $T'(x_0)=0$。因此 $x_0$ 是 $T(x)$ 的惟一的极小值点，也就是它的最小值点。这时我们得到关系式$$\frac{x_0}{v_1\sqrt{h_1^2+x_0^2}}=\frac{l-x_0}{v_2\sqrt{h_2^2+(l-x_0)^2}}.$$由于光线在传播过程中所花的时间总是最短的，即光线总是走“捷径”的，所以光线的传播问题在本质上与本题是相同的。我们可以将本题中汽车的行驶换成光线的传播，将平原和草原换成光线传播过程中的两种不同的介质，这样就得到了光学中著名的折射定律$$\frac{\sin\theta_1}{v_1}=\frac{\sin\theta_2}{v_2}.$$

**例 5.5.6 (最大利润原理)** @188

对产品从生产到销售的过程进行经济核算时，至少要涉及三个方面的问题：成本、收益和利润。设产量为 $Q$，则总成本 $C(Q)$ 一般可以表示成两部分的和$$C(Q)=f+v(Q)\cdot Q.$$这里，$f>0$ 称为**固定成本**（如厂房和设备的折旧、工作人员的工资、财产保险费等），一般可以认为与产量的大小无关，而 $v(Q)\cdot Q$ 称为**可变成本**（如原材料、能源等），$v(Q)$ 是一个正值函数，表示在总共生产 $Q$ 件产品的情况下，每生产一件的可变成本，最简单的情形是 $v(Q)=v=$ 常数。

$C(Q)$ 的导数 $C'(Q)$ 称为**边际成本**，其经济学意义是在总共生产 $Q$ 件产品的情况下，生产第 $Q$ 件产品的成本。

总收益 $E(Q)=p(Q)\cdot Q$ 是指把 $Q$ 件产品销售出去后得到的收入，这里 $p(Q)$ 称为**价格函数**，表示在总共生产 $Q$ 件产品的情况下，每件产品的销售价格。一般说来，生产量越大，每件产品的价格就越便宜，因此 $p(Q)$ 是 $Q$ 的单调减少函数。

$E(Q)$ 的导数 $E'(Q)$ 相应地称为**边际收益**，其经济学意义是在总共生产销售了 $Q$ 件产品的情况下，销售出第 $Q$ 件产品所得到的收入。

总收益减去总成本便是总利润。将利润函数记为 $P(Q)$，则$$P(Q)=E(Q)-C(Q).$$当 $E(Q)$ 和 $C(Q)$ 二阶可导时，由定理 5.5.1，就可以得到经济学中的“最大利润原理”：

> “当且仅当边际成本与边际收益相等，并且边际成本的变化率大于边际收益的变化率时，可取得最大利润。”

这里的第一个条件即为$$P'(Q)=E'(Q)-C'(Q)=0,$$而第二个条件可表示为$$P''(Q)=E''(Q)-C''(Q)<0.$$

比如，某产品的价格 $p(Q)=a-bQ\left(a,b>0,\ Q<\dfrac{a}{b}\right)$，成本 $C(Q)=f+vQ$，于是利润$$P(Q)=E(Q)-C(Q)=-bQ^2+(a-v)Q-f,$$要使得整个生产经营不亏本，显然在定价时须保证 $a-v>0$。

容易算出，当产量 $Q_0=\dfrac{a-v}{2b}$ 时有 $P'(Q_0)=0$ 和 $P''(Q_0)<0$，这时所获取的利润为最大。

从数学角度讲，经济活动中的最值问题与其他类型最值问题本质上是相同的，因此，读者不难举一反三，用类似的数学原理和数学工具去分析求解这一类问题。

**注 (数学建模)** @189

随着科学技术的发展，越来越多的人认识到了“高技术本质上是一种数学技术”这一精辟的观点。近半个世纪以来，数学与电子计算机技术相结合，在解决自然科学、工程技术乃至社会科学等各个领域的实际问题中大显身手，取得了令人瞩目的成绩。

要用数学技术去解决实际问题，首先必须将所考虑的现实问题通过“去芜存菁，去伪存真”的深入分析和研究，用数学工具将它归结为一个相应的数学问题，这个过程称为**数学建模**，所得到的数学问题称为**数学模型**。

数学建模可以使用多种数学方法，甚至对同一现实问题可以建立不同形式的数学模型，而其中最重要、最常用的数学工具是微分。作为数学建模过程的示例，这里我们利用已学过的微分知识，来导出一些简单的数学模型。

**例 5.5.7 (Malthus 人口模型)** @189

设 $p(t)$ 是某地区的人口数量函数，那么由第四章的 §2，该地区在单位时间中的人口增长数，即人口增长速率应为人口数量函数的导数 $p'(t)$。

显然，某一时刻的人口数量越多，在单位时间中的人口增长数也就越多。通过对当时的资料分析，Malthus 假定这两者成比例关系，设比例系数为 $\lambda$（可以由已有的资料定出），于是他在 1798 年提出了人类历史上的第一个人口模型$$\begin{cases}p'(t)=\lambda p(t),\\ p(t_0)=p_0.\end{cases}$$

**注 (微分方程与初值条件)** @190

这里，像“$p'(t)=\lambda p(t)$”这种含有未知函数的导数（或微分）的方程称为**微分方程**，而“$p(t_0)=p_0$”称为微分方程的**初值条件**，代表在某个给定的 $t_0$ 时刻的实际人口数。

将“$p'(t)=\lambda p(t)$”写成微分形式$$\frac{\mathrm{d}p}{p}=\lambda\,\mathrm{d}t,$$把它看成是由某个隐函数$$f(p)=g(t)$$两边求微分的结果，由一阶微分的形式不变性和基本初等函数的微分表，即得$$f(p)=\ln p+C,\qquad g(t)=\lambda t+C,$$$C$ 是任意给定的常数。于是$$\ln p=\lambda t+C,$$也就是$$p=C_1\mathrm{e}^{\lambda t},$$其中 $C_1=\mathrm{e}^{C}$。令 $t=t_0$ 并利用初值条件 $p(t_0)=p_0$，可以定出$$C_1=p_0\mathrm{e}^{-\lambda t_0},$$最终得到人口数量函数$$p(t)=p_0\mathrm{e}^{\lambda(t-t_0)}.$$以上求未知函数 $p(t)$ 的过程称为**解微分方程**，其结果“$p(t)=p_0\mathrm{e}^{\lambda(t-t_0)}$”称为该微分方程的**满足初值条件的解**。

实际问题所归结的数学模型一般都以各种微分方程的形式出现，以后将会有专门的课程来学习微分方程及其求解的问题。

**例 5.5.8 (过滤模型)** @190

在供水、化工生产等过程中，都有一个对液体进行过滤，除去渣滓的问题。现以过滤式净水器的使用为例，来建立相应的数学模型。

要对液体进行过滤，首先要设置一个由过滤物质组成的过滤层（称为**滤芯**）。在过滤的过程中，水中的杂质沉积在过滤层上，也成为过滤层的一部分。假设杂质在水中的含量和进水的压力都是常数，那么杂质沉积的厚度与累积的总滤出流量 $Q(t)$ 成正比，同时，流速的减少与杂质沉积的厚度也成正比。若设初始时刻的流速为 $q_0$，由导数的意义即知 $t$ 时刻的流速应当是 $Q'(t)$，从而流速的减少量为 $q_0-Q'(t)$，由上所述，它应与总滤出流量 $Q(t)$ 成正比。这样，就得到了它的数学模型$$\begin{cases}Q'(t)=q_0-\lambda Q(t),\\ Q(0)=0.\end{cases}$$作代换 $Q_1(t)=q_0-\lambda Q(t)$，便有$$\begin{cases}Q_1'(t)=-\lambda Q_1(t),\\ Q_1(0)=q_0.\end{cases}$$这是关于 $Q_1(t)$ 的微分方程，它与例 5.5.7 所得到的微分方程的形式完全相同。采用例 5.5.7 类似的方法，可以求出$$Q_1(t)=q_0\mathrm{e}^{-\lambda t},$$即得到累积的总滤出流量为$$Q(t)=\frac{1}{\lambda}\left(q_0-Q_1(t)\right)=\frac{q_0}{\lambda}\left(1-\mathrm{e}^{-\lambda t}\right).$$因为$$\lim_{t\to+\infty}Q(t)=\frac{q_0}{\lambda}\quad\text{及}\quad\lim_{t\to+\infty}Q'(t)=0,$$所以我们可以知道，在定压的过滤过程中，并不是想滤多少就可以不受限制地滤多少，其流出的总量是有上限 $\dfrac{q_0}{\lambda}$ 的。在流量接近这个上限的时候，其流速将趋近于零，也就是说，此时杂质已沉积得过厚，需要清洗或更换滤芯了。

**注 (函数作图的一般步骤)** @191

在指定的坐标系中作出一个函数的图形，从而可以直观地去研究它的某些性态，这是有实际意义的。现在虽说有了电子计算机和许多数学软件，可以（用描点法）画出各种各样的函数图形，但用分析的方法勾勒出函数的大致形状仍然是数学研究中的重要手段之一。

函数作图的过程一般可分为以下几个步骤：

（1）考察函数 $f(x)$ 的定义域及其在定义域内的连续性，找出函数的不连续点，并以这些点作为分点，将定义域分成若干个区间，使函数在每个区间上连续。

（2）计算 $f'(x)$，找出 $f(x)$ 的驻点与导数不存在的点，从而求出 $f(x)$ 的极值点与极值，并以这些点为分点，对区间进行再划分，使函数在每个区间上保持单调。

（3）计算 $f''(x)$，找出所有使 $f''(x)=0$ 的点与使 $f''(x)$ 不存在的点，从而求出 $f(x)$ 的拐点，并以这些点为分点，继续对区间进行再划分，使函数在每个区间上保持固定的凸性。

（4）对上述 (1)，(2)，(3) 三个步骤所得到的结果列出表格，在表格中标出函数在每个分点上的函数值（如果有定义的话），以及函数在每个区间上的单调性与凸性。

（5）求出曲线 $y=f(x)$ 的渐近线，包括水平渐近线、垂直渐近线和斜渐近线。

通过上述步骤，我们就可以在平面坐标系上标出函数曲线的一些特殊点，如极值点与拐点等（如有需要的话，还可补充计算若干个点上 $f(x)$ 的值并定位于坐标系中），再根据曲线的凸性与渐近线的位置，就可作出函数 $y=f(x)$ 的图像。

须注意的是，在作图之前，应该先考察函数的几何性质如奇偶性、周期性等，如 $f(x)$ 是奇函数或偶函数，那么只要画出一半图形，而另一半可通过对称画出；对于周期函数，只要画出一个周期的图形就可以了，而其余部分可通过周期延拓画出。

**例 5.5.9 (钟形曲线的图像)** @191

作出函数 $y=\dfrac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}}$ 的图像。

解：因为 $f(x)=\dfrac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}}$ 是定义于整个实数域上的偶函数，我们只要考察 $x\geq 0$ 就可以了。求 $f(x)=\dfrac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}}$ 的一阶导数和二阶导数，有$$f'(x)=-\frac{1}{\sqrt{2\pi}}x\mathrm{e}^{-\frac{x^2}{2}}\quad\text{和}\quad f''(x)=\frac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}}\left(x^2-1\right).$$$f(x)$ 的可能极值点为 $f'(x)$ 的零点 $x=0$，可能的拐点的横坐标为 $f''(x)$ 的零点 $x=1$。

经检验，$f'(x)$ 在 $x=0$ 的右侧和左侧的符号分别为负和正，所以 $x=0$ 是 $f(x)$ 的极大值点；$f''(x)$ 在 $x=1$ 的右侧和左侧的符号分别为正和负，所以 $(1,f(1))$ 是曲线 $y=f(x)$ 的拐点。

根据上述结果即可列出下面的表格：

| $x$ | $0$ | $(0,1)$ | $1$ | $(1,+\infty)$ || --- | --- | --- | --- | --- || $f'(x)$ | $0$ | $-$ | $-$ | $-$ || $f''(x)$ | $-$ | $-$ | $0$ | $+$ || $f(x)$ | 极大值 $\dfrac{1}{\sqrt{2\pi}}$ | 单调减少且上凸 | 拐点 $\left(1,\dfrac{1}{\sqrt{2\pi\mathrm{e}}}\right)$ | 单调减少且下凸 |

当 $x\to\infty$ 时，$y=\dfrac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}}\to 0$，因此 $y=0$ 即 $x$ 轴是 $y=f(x)$ 的水平渐近线，容易看出，曲线 $y=f(x)$ 不再有其他的渐近线。

根据这些信息，便不难作出函数 $y=f(x)$ 在右半平面的图像，然后利用对称性，就可以作出函数的整个图像了（如图 5.5.3）。

以后学习概率论时会知道，$y=\dfrac{1}{\sqrt{2\pi}}\mathrm{e}^{-\frac{x^2}{2}}$ 是一个非常重要的函数。

**例 5.5.10 (分式函数的图像)** @192

作出函数 $y=\dfrac{(x-1)^2}{3(x+1)}$ 的图像。

解：由于函数 $f(x)=\dfrac{(x-1)^2}{3(x+1)}$ 的定义域为 $(-\infty,-1)\cup(-1,+\infty)$，可知函数的图像包含两条曲线，它们被直线 $x=-1$ 左右分开。

先对 $f(x)$ 求导：$$f'(x)=\frac{(2x-2)(x+1)-(x-1)^2}{3(x+1)^2}=\frac{(x+3)(x-1)}{3(x+1)^2}.$$$f'(x)$ 有零点 $x=1$ 和 $x=-3$。由于 $f'(x)$ 在 $x=-3$ 的右侧和左侧的符号分别为负和正，而在 $x=1$ 的右侧和左侧的符号分别为正和负，所以 $x=-3$ 是 $f(x)$ 的极大值点，$x=1$ 是 $f(x)$ 的极小值点。

再求 $f(x)$ 的二阶导数：$$f''(x)=\frac{8}{3(x+1)^3}.$$因为 $f''(x)$ 在定义域中没有零点，所以曲线上没有拐点。

根据上述结果即可列出下面的表格：

| $x$ | $(-\infty,-3)$ | $-3$ | $(-3,-1)$ | $-1$ | $(-1,1)$ | $1$ | $(1,+\infty)$ || --- | --- | --- | --- | --- | --- | --- | --- || $f'(x)$ | $+$ | $0$ | $-$ | 无定义 | $-$ | $0$ | $+$ || $f''(x)$ | $-$ | $-$ | $-$ | 无定义 | $+$ | $+$ | $+$ || $f(x)$ | 单调增加且上凸 | 极大值 $\dfrac{8}{3}$ | 单调减少且上凸 | 无定义 | 单调减少且下凸 | 极小值 $0$ | 单调增加且下凸 |

由例 5.4.14，$y=\dfrac{(x-1)^2}{3(x+1)}$ 的斜渐近线方程为$$y=\frac{x}{3}-1.$$又因为$$\lim_{x\to-1^-}\frac{(x-1)^2}{3(x+1)}=+\infty,\qquad\lim_{x\to-1^+}\frac{(x-1)^2}{3(x+1)}=-\infty,$$所以 $x=-1$ 是它的垂直渐近线，且根据上面两个极限式，可以知道曲线在 $x=-1$ 的左右两侧以怎样的方式趋近于渐近线的。

根据这些信息，再求出若干个特殊点上 $f(x)$ 的函数值，就不难作出函数 $y=f(x)$ 的图形了（如图 5.5.4）。

**例 5.5.11 (含立方根函数的图像)** @193

作出函数 $y=\sqrt[3]{x^3-x^2-x+1}$ 的图像。

解：函数$$f(x)=\sqrt[3]{x^3-x^2-x+1}=\sqrt[3]{(x-1)^2}\cdot\sqrt[3]{x+1}$$的定义域为 $(-\infty,+\infty)$。

先对 $f(x)$ 求导：$$f'(x)=\left[\sqrt[3]{(x-1)^2}\cdot\sqrt[3]{x+1}\right]'=\frac{1}{3}\left(2\frac{\sqrt[3]{x+1}}{\sqrt[3]{x-1}}+\frac{\sqrt[3]{(x-1)^2}}{\sqrt[3]{(x+1)^2}}\right)$$$$=\frac{1}{3}\cdot\frac{2(x+1)+(x-1)}{\sqrt[3]{x-1}\cdot\sqrt[3]{(x+1)^2}}=\frac{x+\frac{1}{3}}{\sqrt[3]{x-1}\cdot\sqrt[3]{(x+1)^2}},$$$f'(x)$ 有零点 $x=-\dfrac{1}{3}$，并且在 $x=\pm 1$ 处 $f'(x)$ 不存在。经检测 $f'(x)$ 在这些点左右两侧的符号，即可知道 $x=-1$ 不是函数的极值点，$x=-\dfrac{1}{3}$ 是函数的极大值点，$x=1$ 是函数的极小值点。

再对 $f(x)$ 求二阶导数：$$f''(x)=\left[\frac{x+\frac{1}{3}}{\sqrt[3]{x-1}\cdot\sqrt[3]{(x+1)^2}}\right]'$$$$=\frac{\sqrt[3]{x-1}\cdot\sqrt[3]{(x+1)^2}-\left(\frac{x}{3}+\frac{1}{9}\right)\cdot\left[\frac{\sqrt[3]{(x+1)^2}}{\sqrt[3]{(x-1)^2}}+2\frac{\sqrt[3]{x-1}}{\sqrt[3]{x+1}}\right]}{\left[\sqrt[3]{x-1}\cdot\sqrt[3]{(x+1)^2}\right]^2}$$$$=\frac{1-\left(\frac{x}{3}+\frac{1}{9}\right)\cdot\left(\frac{1}{x-1}+\frac{2}{x+1}\right)}{\sqrt[3]{x-1}\cdot\sqrt[3]{(x+1)^2}}=\frac{-8}{9\cdot\sqrt[3]{(x-1)^4}\cdot\sqrt[3]{(x+1)^5}},$$即知 $f(x)$ 的二阶导数没有零点，但在 $x=\pm 1$ 处 $f''(x)$ 不存在。由于 $f''(x)$ 在 $x=-1$ 的两侧符号相反，而在 $x=1$ 的两侧符号相同，所以 $(-1,0)$ 是曲线的拐点，而 $(1,0)$ 不是曲线的拐点。

根据上述结果即可列出下面的表格：

| $x$ | $(-\infty,-1)$ | $-1$ | $\left(-1,-\frac{1}{3}\right)$ | $-\frac{1}{3}$ | $\left(-\frac{1}{3},1\right)$ | $1$ | $(1,\infty)$ || --- | --- | --- | --- | --- | --- | --- | --- || $f'(x)$ | $+$ | 不存在 | $+$ | $0$ | $-$ | 不存在 | $+$ || $f''(x)$ | $+$ | 不存在 | $-$ | $-$ | $-$ | 不存在 | $-$ || $f(x)$ | 单调增加且下凸 | 拐点 $(-1,0)$ | 单调增加且上凸 | 极大值 $\dfrac{2}{3}\sqrt[3]{4}$ | 单调减少且上凸 | 极小值 $0$ | 单调增加且上凸 |

由例 5.4.15，$y=\sqrt[3]{x^3-x^2-x+1}$ 的渐近线方程为$$y=x-\frac{1}{3}.$$根据这些信息，再求出若干个特殊点上 $f(x)$ 的函数值，就不难作出函数 $y=f(x)$ 的图形了（如图 5.5.5）。

#### 习题（p195–196）

**习题 1** @195

求下列函数的极值点，并确定它们的单调区间：

(1) $y=2x^3-3x^2-12x+1$；

(2) $y=x+\sin x$；

(3) $y=\sqrt{x}\ln x$；

(4) $y=x^ne^{-x}\quad(n\in\mathbb{N}^*)$；

(5) $y=\sqrt[3]{\dfrac{(x+1)^2}{x-2}}$；

(6) $y=\dfrac{1-x}{1+x^2}$；

(7) $y=3x+\dfrac{4}{x}$；

(8) $y=x-\ln(1+x)$；

(9) $y=\cos^3x+\sin^3x$；

(10) $y=\arctan x-x$；

(11) $y=2e^x+e^{-x}$；

(12) $y=2-\sqrt[3]{(x-1)^2}$；

(13) $y=\dfrac{1+3x}{\sqrt{4+5x^2}}$；

(14) $y=x^{\frac{1}{x}}$。

**习题 2** @195

求下列曲线的拐点，并确定函数的保凸区间：

(1) $y=-x^3+3x^2$；

(2) $y=x+\sin x$；

(3) $y=\sqrt{1+x^2}$；

(4) $y=xe^{-x}$；

(5) $y=\sqrt[3]{\dfrac{(x+1)^2}{x-2}}$；

(6) $y=\dfrac{1-x}{1+x^2}$；

(7) $y=x-\ln(1+x)$；

(8) $y=\arctan x-x$；

(9) $y=(x+1)^4+e^x$；

(10) $y=\ln(1+x^2)$；

(11) $y=e^{\arctan x}$；

(12) $y=x+\sqrt{x-1}$。

**习题 3** @195

设 $f(x)$ 在 $x_0$ 处二阶可导，证明：$f(x)$ 在 $x_0$ 处取到极大值（极小值）的必要条件是 $f'(x_0)=0$ 且 $f''(x_0)\leqslant0$（$f''(x_0)\geqslant0$）。

**习题 4** @195

设 $f(x)=(x-a)^n\varphi(x)$，$\varphi(x)$ 在 $x=a$ 连续且 $\varphi(a)\ne0$，讨论 $f(x)$ 在 $x=a$ 处的极值情况。

**习题 5** @195

设 $f(x)$ 在 $x=a$ 处有 $n$ 阶连续导数，且 $f'(a)=f''(a)=\cdots=f^{(n-1)}(a)=0$，$f^{(n)}(a)\ne0$，讨论 $f(x)$ 在 $x=a$ 处的极值情况。

**习题 6** @195

如何选择参数 $h>0$，使得

$$y=\frac{h}{\sqrt{\pi}}e^{-h^2x^2}$$

在 $x=\pm\sigma$（$\sigma>0$ 为给定的常数）处有拐点？

**习题 7** @196

求 $y=\dfrac{x^2}{x^2+1}$ 在拐点处的切线方程。

**习题 8** @196

作出下列函数的图像（渐近线方程可利用上一节习题 8 的结果）：

(1) $y=\dfrac{x^2}{1+x}$；

(2) $y=\dfrac{2x}{1+x^2}$；

(3) $y=\sqrt{6x^2-8x+3}$；

(4) $y=(2+x)e^{\frac{1}{x}}$；

(5) $y=\dfrac{e^x+e^{-x}}{2}$；

(6) $y=\ln\dfrac{1+x}{1-x}$；

(7) $y=x+\operatorname{arccot}x$；

(8) $y=\sqrt[3]{(x-2)(x+1)^2}$；

(9) $y=\arccos\dfrac{1-x^2}{1+x^2}$。

**习题 9** @196

求下列数列的最大项：

(1) $\left\{\dfrac{n^{10}}{2^n}\right\}$；

(2) $\left\{\sqrt[n]{n}\right\}$。

**习题 10** @196

设 $a,b$ 为实数，证明：

$$\frac{|a+b|}{1+|a+b|}\leqslant\frac{|a|}{1+|a|}+\frac{|b|}{1+|b|}.$$

**习题 11** @196

设 $a>\ln2-1$ 为常数，证明：当 $x>0$ 时，

$$x^2-2ax+1<e^x.$$

**习题 12** @196

设 $k>0$，试问当 $k$ 为何值时，方程 $\arctan x-kx=0$ 有正实根？

**习题 13** @196

对 $a$ 作了 $n$ 次测量后获得了 $n$ 个近似值 $\{a_k\}_{k=1}^n$，现在要取使得

$$s=\sum_{k=1}^n(a_k-\xi)^2$$

达到最小的 $\xi$ 作为 $a$ 的近似值，$\xi$ 应如何取？

**习题 14** @196

证明：对于给定了体积的圆柱体，当它的高与底面的直径相等的时候表面积最小。

**习题 15** @196

在底为 $a$ 高为 $h$ 的三角形中作内接矩形，矩形的一条边与三角形的底边重合，求此矩形的最大面积？

**习题 16** @196

求内接于椭圆 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$，边与椭圆的轴平行的面积最大的矩形。

**习题 17** @196

将一块半径为 $r$ 的圆铁片剪去一个圆心角为 $\theta$ 的扇形后做成一个漏斗，问 $\theta$ 为何值时漏斗的容积最大？

**习题 18** @196

要做一个容积为 $V$ 的有盖的圆柱形容器，上下两个底面的材料价格为每单位面积 $a$ 元，侧面的材料价格为每单位面积 $b$ 元，问直径与高的比例为多少时造价最省？

**习题 19** @196

要建造一个变电站 $M$ 向 $A$、$B$ 两地送电（如图 5.5.6，$A$、$B$ 到线路的垂距分别为 $1.2$ km、$1.8$ km，两垂足间距离为 $3.2$ km），$M$ 与 $A$ 之间的电缆每千米 $a$ 元，与 $B$ 之间的电缆每千米 $b$ 元，为使总投资最小，问变电站 $M$ 的位置应满足什么性质？

### 5.6 方程的近似求解（p197–204）

**注 (解析方法与数值方法)** @197

求方程$$f(x)=0$$的解（或根），就是要寻找一个数 $x^{*}$，使得满足$$f(x^{*})=0.$$这是实际应用中大量遇到的问题。

求方程的解主要方法有两种：解析方法和数值方法。

解析方法也称为**公式法**，它是将方程的解表达为方程的系数的函数形式，只要把待求解的方程的系数代入表达式，就可以求出方程的解。如果不考虑运算中的四舍五入所产生的误差，那么在理论上，解析方法所得的解是精确的，我们将这个解称为**解析解**或**精确解**，解析方法也因此被称为**精确方法**。（但由于真正运算时不可能不产生误差，因此从求解实际问题来说，不存在真正的精确方法。）

例如，对于一元二次方程$$ax^2+bx+c=0\qquad(a\neq 0),$$可以得到它的两个解为$$x_1,x_2=\frac{-b\pm\sqrt{b^2-4ac}}{2a},$$这就是在用解析方法求解方程。

但十分遗憾的是，除了我们在中学里已学过的简单的三角方程、对数方程和指数方程等情况之外，能精确求解的方程的数量和种类与实际需要求解的问题的数量相比，只能说是九牛之一毛。例如，形如$$y=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$$的多项式，可以算得是最简单的一类函数了，而著名法国数学家 Galois 在一个半世纪之前就证明了，当 $n\geq 5$ 时，对它不存在一般的求根公式。因此，对于更为复杂的超越函数，就更不能指望有什么普遍适用的、可以求得精确解的公式了。

**注 (数值方法与近似解)** @197

数值方法是一种求近似解的方法。粗略地说，它无意去追究方程的解与系数本质上到底存在着什么样的联系，而只是设法去构造一个可实际计算的过程，并通过运行这个过程产生方程的精确解的一系列近似值。在一定的条件下，这些近似值理论上将收敛于方程的精确解，因此可以用精度较高的近似值来代替精确解，我们称其为**数值解**或**近似解**。由于实际问题中提出的许许多多形态迥异的方程绝大多数都无法找到其解析解，因此，数值方法是用数学工具解决实际问题过程中的一个重要方法。

**注 (二分法)** @197

对于一个实的方程$$f(x)=0,$$最简单的数值求解方法无过于**二分法**，它的具体计算过程与用闭区间套定理证明闭区间上连续函数的零点存在定理的过程差不多。

设 $f(x)$ 在 $[a,b]$ 中连续，且成立$$f(a)\cdot f(b)<0,$$那么在 $[a,b]$ 至少存在着 $f(x)$ 的一个解 $x^{*}$。假定 $f(x)$ 在 $[a,b]$ 中只有这个解，我们希望求出它的近似值 $\tilde{x}$，满足$$|\tilde{x}-x^{*}|\leq\varepsilon_0,$$这里 $\varepsilon_0$ 是预先给定的精度要求，如 $10^{-8}$、$10^{-15}$ 等等，那么可以这么进行：

（1）记 $[a_1,b_1]=[a,b]$；取 $x_1$ 为 $[a_1,b_1]$ 的中点，即 $x_1=\dfrac{a_1+b_1}{2}$。

（2）计算 $f(x_1)$：

若 $f(x_1)=0$，则 $x_1$ 即为方程的解 $x^{*}$，取 $\tilde{x}=x_1$，计算结束。

（3）否则，按如下规则得到区间 $[a_2,b_2]$：

（a）若 $f(x_1)\cdot f(b_1)<0$。

此时 $f(x)$ 的解在 $[x_1,b_1]$ 中，取 $a_2=x_1$，$b_2=b_1$。

（b）若 $f(x_1)\cdot f(b_1)>0$。

此时 $f(a_1)\cdot f(x_1)<0$，因此 $f(x)$ 的解在 $[a_1,x_1]$ 中，取 $a_2=a_1$，$b_2=x_1$。

易知 $x^{*}\in[a_2,b_2]$，且 $[a_2,b_2]$ 的长度是 $[a_1,b_1]$ 的一半。

（4）取 $x_2$ 为 $[a_2,b_2]$ 的中点。

（5）类似地，若 $x_2$ 是方程的解 $x^{*}$，计算结束；否则可以得到 $[a_3,b_3]$。

（6）重复上述过程……

**注 (二分法的误差估计)** @198

假设执行过程中没有发生 $x_k$ 恰好等于 $x^{*}$ 的情况，由于对任何 $k$ 都有$$b_k-a_k=\frac{b-a}{2^{k-1}},$$因此 $[a_k,b_k]$ 的中点 $x_k$ 与精确解 $x^{*}$ 的距离不会超过 $[a_k,b_k]$ 长度的一半，即成立$$|x_k-x^{*}|\leq\frac{b_k-a_k}{2}=\frac{b-a}{2^{k}},$$所以，当$$k=\left[\log_2\frac{b-a}{\varepsilon_0}\right]$$时，必有$$|x_k-x^{*}|\leq\frac{b-a}{2^{k}}\leq\varepsilon_0,$$于是，$\tilde{x}=x_k$ 便是符合精度要求的近似解。

**注 (迭代法与迭代函数)** @198

数值计算中常用的求近似值的方法是**迭代法**。先将原来的方程$$f(x)=0$$化为等价的形式$$x=F(x),$$所谓“等价”是指若 $x^{*}$ 是方程 $f(x)=0$ 的解，则成立$$x^{*}=F(x^{*}),$$反之亦然。这里的 $F(x)$ 称为**迭代函数**。

取一个适当的初始值 $x_0$，按$$x_{k+1}=F(x_k),\quad k=0,1,2,\cdots$$产生序列 $\{x_k\}$（设每个 $x_k$ 都属于 $F(x)$ 的定义域），这样的计算过程称为**迭代**。若在理论上成立$$x_k\to x^{*}\qquad(k\to\infty),$$那么显然 $x^{*}$ 就是原方程的解，因此只要在迭代过程中，选取某个合适的 $x_k$ 作为 $\tilde{x}$，就得到原方程的近似解了。（理论上，所选取的 $x_k$ 应满足精度要求$$|x_k-x^{*}|\leq\varepsilon_0,$$但 $x^{*}$ 是不知道的，所以实际计算时往往采用比较相邻两次的迭代值是否满足$$|x_{k+1}-x_k|\leq\varepsilon_0,$$来决定迭代是否进行下去。）

构造迭代函数可以有各种各样的方法，比如，最简单的可以取成$$F(x)=x-f(x).$$

**注 (Newton 迭代法的导出)** @199

下面我们利用 Taylor 公式来举一个例子。

设 $f(x)$ 在含有 $x^{*}$ 的某个区间 $[a,b]$ 中具有二阶连续导数，且对于每个 $x\in[a,b]$，都有 $f'(x)\neq 0$。作出 $f(x)$ 在 $x$ 处的 Taylor 公式，由于 $x^{*}$ 是方程 $f(x)=0$ 的解，则有$$f(x^{*})=f(x)+f'(x)(x^{*}-x)+f''(\xi)\frac{(x^{*}-x)^2}{2}=0,$$也即$$x^{*}=x-\frac{f(x)}{f'(x)}-\frac{f''(\xi)}{f'(x)}\cdot\frac{(x^{*}-x)^2}{2},$$当 $x\to x^{*}$ 时，上式的最后一项是趋向于零的，因此有$$\lim_{x\to x^{*}}\left[x-\frac{f(x)}{f'(x)}\right]=x^{*}-\frac{f(x^{*})}{f'(x^{*})}=x^{*}.$$这样，$$F(x)=x-\frac{f(x)}{f'(x)}$$就是一个满足 $x^{*}=F(x^{*})$ 要求的迭代函数，由此得到迭代公式$$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)},\quad k=0,1,2,\cdots,$$这就是著名的 **Newton 迭代法**（简称 **Newton 法**）。

**注 (Newton 法的几何意义：切线法)** @200

Newton 法具有明显的几何意义。求解 $f(x)=0$ 实际上是求曲线 $y=f(x)$ 与 $x$ 轴的交点的横坐标，曲线在 $x=x_k$ 处的切线方程为$$y=f'(x_k)(x-x_k)+f(x_k),$$它与 $x$ 轴的交点的横坐标恰为$$x=x_k-\frac{f(x_k)}{f'(x_k)}=x_{k+1}.$$也就是说，Newton 法实质上是通过一系列的切线与 $x$ 轴的交点的横坐标，来逼近曲线与 $x$ 轴的交点的横坐标（如图 5.6.1），所以 Newton 迭代法也叫 **Newton 切线法**。

**定理 5.6.1 (Newton 迭代法的收敛性)** @200

设 $f(x)$ 在 $[a,b]$ 中有二阶连续导数，且满足条件

（1）$f(a)\cdot f(b)<0$；

（2）$f'(x)$ 在 $(a,b)$ 保号；

（3）$f''(x)$ 在 $(a,b)$ 保号，

取 $x_0$ 是 $a$ 和 $b$ 中满足$$f(x_0)\cdot f''(x_0)>0$$的那一个点，则以 $x_0$ 为初值的 Newton 迭代过程$$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)},\quad k=0,1,2,\cdots$$产生的序列 $\{x_k\}$ 单调收敛于方程$$f(x)=0$$在 $[a,b]$ 中的惟一解。

**注 (定理 5.6.1 条件的意义)** @200

这里，条件（1）保证了 $f(x)$ 在 $(a,b)$ 有解；条件（2）表明 $f(x)$ 在 $[a,b]$ 严格单调，因此 $f(x)$ 在 $(a,b)$ 中的解是惟一的；而条件（3）表示 $f(x)$ 在 $[a,b]$ 中保持固定的凸性，这保证了每一个 $x_{k+1}$ 都在同一方向上比 $x_k$ 更靠近 $x^{*}$（读者可以用作图的方法验证这一点），因此 $\{x_k\}$ 是一个单调有界数列，它必有极限，这个极限当然就是 $x^{*}$。

**例 5.6.1 (用 Newton 法解超越方程)** @200

解方程$$\ln x=\sin x.$$

解：记 $f(x)=\ln x-\sin x$，考虑区间 $\left[\dfrac{\pi}{2},\mathrm{e}\right]$，则有$$f\left(\frac{\pi}{2}\right)=\ln\frac{\pi}{2}-\sin\frac{\pi}{2}<0,\qquad f(\mathrm{e})=\ln \mathrm{e}-\sin \mathrm{e}>0.$$而$$f'(x)=\frac{1}{x}-\cos x>0,\qquad x\in\left[\frac{\pi}{2},\mathrm{e}\right],$$$$f''(x)=\sin x-\frac{1}{x^2}>\sin \mathrm{e}-\frac{4}{\pi^2}>0,\qquad x\in\left[\frac{\pi}{2},\mathrm{e}\right],$$所以符合定理 5.6.1 的全部条件。

因为$$f(\mathrm{e})f''(\mathrm{e})>0,$$所以初值取为 $x_0=\mathrm{e}$，计算结果如下：

| $k$ | $x_k$ | $\lvert x_k-x^{*}\rvert$ || --- | --- | --- || 1 | $2.257\,815\,620\,636\,622\,89$ | $3.87\times 10^{-2}$ || 2 | $2.219\,512\,490\,173\,004\,78$ | $4.05\times 10^{-4}$ || 3 | $2.219\,107\,195\,173\,873\,23$ | $4.63\times 10^{-8}$ || 4 | $2.219\,107\,148\,913\,746\,83$ | $8.88\times 10^{-16}$ |

最后，取 $\tilde{x}=x_4=2.219\,107\,148\,913\,746\,83$ 作为 $x^{*}$ 的近似值。

**注 (Newton 法的二次收敛)** @201

从计算结果可以发现，每迭代一次，误差中的指数大致增加了一倍，这是当 $x_k$ 与 $x^{*}$ 很接近时，Newton 法的一个重要性质。由 Taylor 公式容易导出$$x^{*}-x_{k+1}=-\frac{f''(\xi)}{f'(x_k)}\cdot\frac{(x^{*}-x_k)^2}{2},$$这里 $\xi$ 在 $x_k$ 与 $x^{*}$ 之间，因此$$\lim_{k\to\infty}\frac{|x^{*}-x_{k+1}|}{|x^{*}-x_k|^2}=\frac{1}{2}\left|\frac{f''(x^{*})}{f'(x^{*})}\right|=C.$$所以，我们称 Newton 法是一个**二次收敛**（也叫**平方收敛**）的迭代方法，或者说，Newton 迭代法的收敛速度是二次的。

当今世界上，可以说电子计算机是人类最重要的工具。但任何一台高性能的计算机，归根结底只能对二进制数码进行加法和移位两种运算，从算术角度来讲，它只能进行加、减、乘三种运算，只不过它的运算速度极其惊人罢了。

那么，计算机是如何计算除法、开方乃至它所提供的其他各种基本初等函数的呢？主要有两种途径，一种是利用某些近似公式，如 Taylor 多项式（只要加、减、乘三种运算就足够了）等，而另一种就是通过用上述的 Newton 法解方程来达到目的的。

**例 5.6.2 (用 Newton 法求平方根)** @201

用 Newton 法求 $\sqrt{A}$，$A>0$ 是一个给定的数。

解：显然，求 $\sqrt{A}$ 等价于求方程$$f(x)=x^2-A=0$$的解 $x^{*}$（$x^{*}\in\mathbf{R}^{+}$）。

计算机首先自动寻找一个正整数 $n$，使得$$(n-1)^2<A<n^2,$$然后取 $x_0=n$，用 Newton 迭代$$x_{k+1}=x_k-\frac{x_k^2-A}{2x_k}=\frac{1}{2}\left(x_k+\frac{A}{x_k}\right)\qquad(k=0,1,2,\cdots)$$得到序列 $\{x_k\}$，可以验证，在区间 $[n-1,n]$ 上定理 5.6.1 的条件全部满足，因此 $x_k\to x^{*}=\sqrt{A}$。

下面是以 $x_0=3$ 为初值求 $\sqrt{7}$ 的计算结果，只要做十余次四则运算——这在计算机上只是一瞬间的事，就得到了精度在 $O(10^{-17})$ 以上的近似值。

| $k$ | $x_k$ | $\lvert x_k-\sqrt{7}\rvert$ || --- | --- | --- || 1 | $2.666\,666\,666\,666\,666\,52$ | $2.09\times 10^{-2}$ || 2 | $2.654\,833\,333\,333\,333\,48$ | $8.20\times 10^{-5}$ || 3 | $2.645\,751\,312\,335\,958\,17$ | $1.27\times 10^{-9}$ || 4 | $2.645\,751\,311\,064\,590\,72$ | $<10^{-17}$ |

**注 (关于 Newton 法的几点说明)** @202

在计算机上做除法和求 $n$ 次方根 $\sqrt[n]{A}$ 的思路是类似的，都是先将其转化为方程求解问题，再用 Newton 法迭代出近似解，具体步骤留给读者思考。

最后再做几点说明：

1. 定理 5.6.1 的条件是充分的而不是必要的，读者可以自行举例来说明这一点。

但是条件不满足时迭代确实有可能不收敛，图 5.6.2 给出了条件（2）和（3）分别不满足时 Newton 法不收敛的情形。在图（a）中 $f'(x)\neq 0$ 被破坏，$f(x)$ 在 $[a,b]$ 中有一个极值点，而在图（b）中，$f''(x)\neq 0$ 被破坏，$[a,b]$ 中有 $y=f(x)$ 的一个拐点。从图中可以看到，这时迭代序列在两个固定点处无休止地来回跳动，迭代过程以失败而告终。

2. Newton 迭代法是求解函数方程最基本和最重要的方法之一，它可以推广到由若干个方程构成的方程组的求解上去，在理论研究上有着重要的意义。同时，在实际求解方程中，它常常又是首选的方法。由于迭代函数比较简单，除了一些导函数特别复杂的情况之外，每做一步迭代所化的运算量是比较小的，当初值选得好时收敛速度相当快，编程也比较容易。

3. 与 Newton 法相比，二分法最突出的优点是对求解函数 $f(x)$ 的要求较低，只要连续就行了，因此有些性质较差的函数只能用二分法而不能用 Newton 法来求解。另外，它每做一步迭代所化的计算量也较小（只需要计算函数值），并且可以根据精度的要求事先确定执行的步数 $n=\left[\log_2\dfrac{b-a}{\varepsilon_0}\right]$，编程和上机实现都比较简单。但它的主要缺点是收敛速度不快。例如，要达到例 5.6.1 中 $x_4$ 的同样精度，用二分法需进行 50 多次对分。

4. 当函数 $f(x)$ 的导函数不太容易计算时，可以用$$\frac{f(x_k)-f(x_{k-1})}{x_k-x_{k-1}}$$近似代替 $f'(x_k)$，这时的迭代公式成为（见下页）。

**注 (弦截法)** @203

取初值 $x_0,x_1$，$$\begin{cases}x_{k+1}=x_k-f(x_k)\dfrac{x_k-x_{k-1}}{f(x_k)-f(x_{k-1})},&k=1,2,\cdots.\end{cases}$$它的几何意义是用过 $(x_{k-1},f(x_{k-1}))$ 和 $(x_k,f(x_k))$ 的割线代替过 $(x_k,f(x_k))$ 的切线，将这条割线与 $x$ 轴的交点的横坐标作为新的近似值 $x_{k+1}$（如图 5.6.3），因此这个方法也叫**割线法**或**弦割法**。

割线法满足$$\lim_{k\to\infty}\frac{|x^{*}-x_{k+1}|}{|x^{*}-x_k|^{p}}=C,$$其中 $p=\dfrac{1+\sqrt{5}}{2}\approx 1.618$，因此收敛速度稍慢于 Newton 法，但由于它每做一步迭代只需要计算一次函数值，运算量小，且又避免了导数运算，因而也是一种很常用的数值求解方法。（在求解由多个方程联立的方程组时更是如此。）

#### 习题（p203–204）

**习题 1** @203

（原书栏目为“计算实习题”，要求在教师指导下编制程序上机计算。）

用两分法求下列方程的一个近似解（精确到小数点后第 6 位）：

(1) $x^3+3x-5=0$，$x^*\in[1,2]$；

(2) $x=e^{-x}$，$x^*\in\left[\dfrac{1}{2},\ln2\right]$；

(3) $x^2=\cos x$，$x^*\in\left[\dfrac{\pi}{4},\dfrac{3\pi}{4}\right]$；

(4) $7x^2-3x+\dfrac{4}{x}-30=0$，$x^*\in[2,2.5]$。

**习题 2** @203

用 Newton 法求下列方程的近似解（精确到小数点后第 10 位）：

(1) $x^3-x+4=0$；

(2) $x^2+\dfrac{1}{x^2}=10x\quad(x>1)$；

(3) $x\lg x=1$；

(4) $x+e^x=0$；

(5) $\dfrac{x}{2}=\sin x\quad(x>0)$。

**习题 3** @203

仿照例 5.6.2，用 Newton 法导出计算机上求 $A^{\frac{1}{n}}$（$A>0$，$n$ 为非零整数）和 $\dfrac{1}{A}$ 的算法（即只用加、减、乘三种运算的算法），并实际计算下列各值：

(1) $\sqrt[3]{2}$；

(2) $\dfrac{1}{\sqrt[3]{9}}$；

(3) $\dfrac{1}{7}$；

(4) $\dfrac{1}{11}$。

**习题 4** @203

当 $\varepsilon=0.2$ 时，计算 Kepler 方程

$$y-x-\varepsilon\sin y=0\quad(0<\varepsilon<1)$$

对应于 $x=\dfrac{k}{8}$（$k=1,2,\cdots,8$）的 $y$ 的近似值。

**习题 5** @204

求方程 $\tan x=x$ 的最小的三个正根，精确到 $10^{-12}$。

**习题 6** @204

求方程 $\cot x=\dfrac{1}{x}-\dfrac{x}{2}$ 的两个正根，精确到 $10^{-12}$。

## 第6章 不定积分

### 6.1 不定积分的概念和运算法则（p205–209）

**注 (微分运算的逆问题)** @205

前两章解决的是：已知函数，求它的导数或微分。本节讨论相反的问题：只知道一个函数的导数或微分，如何把这个函数"复原"出来。例如已知速度函数 $v(t)$ 求位移函数 $s(t)$，已知曲线在各点的切线斜率求曲线本身，都属于同一类问题。以人口模型为例，将 $p'(t)=\lambda p(t)$ 写成微分形式$$\frac{\mathrm{d}p}{p}=\lambda\,\mathrm{d}t,$$就是把它看成对某个隐函数 $f(p)=g(t)$ 两边求微分的结果，即已知$$\mathrm{d}(f(p))=\frac{1}{p}\mathrm{d}p,\qquad \mathrm{d}(g(t))=\lambda\,\mathrm{d}t,$$而要求出未作微分运算之前的 $f(p)$ 与 $g(t)$。

**定义 6.1.1 (原函数)** @205

若在某个区间上，函数 $F(x)$ 和 $f(x)$ 成立关系$$F'(x)=f(x),$$或等价地，$$\mathrm{d}(F(x))=f(x)\,\mathrm{d}x,$$则称 $F(x)$ 是 $f(x)$ 在这个区间上的一个**原函数**。

**注 (原函数族的结构)** @206

原函数不唯一。若 $F(x)$ 是 $f(x)$ 的原函数，即 $F'(x)=f(x)$，则对任何常数 $C$，都有 $[F(x)+C]'=f(x)$，由定义 6.1.1，$F(x)+C$ 也是 $f(x)$ 的原函数，所以 $f(x)$ 的原函数有无穷多个。

反过来，若 $G(x)$ 是 $f(x)$ 的任一原函数，则 $G'(x)=f(x)$，即$$[F(x)-G(x)]'=0,$$由定理 5.1.4，$F(x)-G(x)\equiv C$，即 $G(x)=F(x)+C$。所以只要求出了 $f(x)$ 的任意一个原函数 $F(x)$，就可以用 $F(x)+C$ 代表 $f(x)$ 的全部原函数。

**定义 6.1.2 (不定积分)** @206

一个函数 $f(x)$ 的原函数全体称为这个函数的**不定积分**，记作$$\int f(x)\,\mathrm{d}x.$$

**注 (记号与互逆运算)** @206

这里"$\int$"称为**积分号**，$f(x)$ 称为**被积函数**，$x$ 称为**积分变量**。积分变量采用什么字母是无关紧要的，对于 $\int f(x)\,\mathrm{d}x=F(x)+C$，必要时也可写成 $\int f(u)\,\mathrm{d}u=F(u)+C$、$\int f(t)\,\mathrm{d}t=F(t)+C$ 等形式。

由定义 6.1.1 与定义 6.1.2 可知，求不定积分 $\int f(x)\,\mathrm{d}x$ 就是由一个函数的微分 $f(x)\,\mathrm{d}x$ 求它的原函数。因此微分运算"$\mathrm{d}$"与不定积分运算"$\int$"构成一对逆运算：$$\mathrm{d}\left(\int f(x)\,\mathrm{d}x\right)=f(x)\,\mathrm{d}x\qquad\left(\text{即}\ \frac{\mathrm{d}}{\mathrm{d}x}\left(\int f(x)\,\mathrm{d}x\right)=f(x)\right)$$与$$\int \mathrm{d}F(x)=F(x)+C.$$可以认为微分号和积分号在一起时可以互相抵消（先做微分运算后做不定积分运算时要相差一个常数）。

**例 6.1.1** @206

求 $\displaystyle\int \sin x\,\mathrm{d}x$。

解：这道题实际上是要寻找一族函数，它们的微分都等于 $\sin x\,\mathrm{d}x$。由于 $\mathrm{d}(\cos x)=-\sin x\,\mathrm{d}x$，即 $\mathrm{d}(-\cos x)=\sin x\,\mathrm{d}x$，因此得到$$\int \sin x\,\mathrm{d}x=-\cos x+C.$$

**例 6.1.2 (幂函数)** @207

求 $\displaystyle\int x^{\alpha}\,\mathrm{d}x\ (\alpha\neq -1)$。

解：由于 $\left(\dfrac{1}{\alpha+1}x^{\alpha+1}\right)'=x^{\alpha}$，因此有$$\int x^{\alpha}\,\mathrm{d}x=\frac{1}{\alpha+1}x^{\alpha+1}+C.$$

**例 6.1.3** @207

求 $\displaystyle\int \frac{\mathrm{d}x}{x}$。

解：当 $x>0$ 时，$(\ln x)'=\dfrac{1}{x}$，因此这时有$$\int \frac{\mathrm{d}x}{x}=\ln x+C\quad (x>0).$$当 $x<0$ 时，由复合函数求导法则，有 $[\ln(-x)]'=\dfrac{1}{-x}(-1)=\dfrac{1}{x}$，因此这时有$$\int \frac{\mathrm{d}x}{x}=\ln(-x)+C\quad (x<0).$$把两式结合起来，便得到$$\int \frac{\mathrm{d}x}{x}=\ln|x|+C.$$

**定理 6.1.1 (线性性)** @207

若函数 $f(x)$ 和 $g(x)$ 的原函数都存在，则对任意常数 $k_1$ 和 $k_2$，函数 $k_1f(x)+k_2g(x)$ 的原函数也存在，且有$$\int \left[k_1f(x)+k_2g(x)\right]\mathrm{d}x=k_1\int f(x)\,\mathrm{d}x+k_2\int g(x)\,\mathrm{d}x.$$

此式应理解为等式两端所表示的函数族相同。另外，当 $k_1=k_2=0$ 时，等式右端应理解为常数 $C$。

**注 (基本不定积分表)** @208

根据微分与不定积分的关系以及基本初等函数的微分公式，可以得到一些最基本的不定积分公式：$$ \begin{aligned} &\text{微分} && \text{不定积分}\\ &\mathrm{d}(\mathrm{e}^{x})=\mathrm{e}^{x}\,\mathrm{d}x && \int \mathrm{e}^{x}\,\mathrm{d}x=\mathrm{e}^{x}+C\\ &\mathrm{d}(\ln x)=\frac{\mathrm{d}x}{x} && \int \frac{\mathrm{d}x}{x}=\ln|x|+C\\ &\mathrm{d}(x^{\alpha})=\alpha x^{\alpha-1}\,\mathrm{d}x && \int x^{\alpha}\,\mathrm{d}x=\frac{1}{\alpha+1}x^{\alpha+1}+C\quad(\alpha\neq-1)\\ &\mathrm{d}(\sin x)=\cos x\,\mathrm{d}x && \int \cos x\,\mathrm{d}x=\sin x+C\\ &\mathrm{d}(\cos x)=-\sin x\,\mathrm{d}x && \int \sin x\,\mathrm{d}x=-\cos x+C\\ &\mathrm{d}(\tan x)=\sec^{2}x\,\mathrm{d}x && \int \sec^{2}x\,\mathrm{d}x=\tan x+C\\ &\mathrm{d}(\cot x)=-\csc^{2}x\,\mathrm{d}x && \int \csc^{2}x\,\mathrm{d}x=-\cot x+C\\ &\mathrm{d}(\sec x)=\tan x\sec x\,\mathrm{d}x && \int \tan x\sec x\,\mathrm{d}x=\sec x+C\\ &\mathrm{d}(\csc x)=-\cot x\csc x\,\mathrm{d}x && \int \cot x\csc x\,\mathrm{d}x=-\csc x+C\\ &\mathrm{d}(\arcsin x)=\frac{\mathrm{d}x}{\sqrt{1-x^{2}}} && \int \frac{\mathrm{d}x}{\sqrt{1-x^{2}}}=\arcsin x+C\\ &\mathrm{d}(\arctan x)=\frac{\mathrm{d}x}{1+x^{2}} && \int \frac{\mathrm{d}x}{1+x^{2}}=\arctan x+C \end{aligned} $$不定积分的线性性质和上面的不定积分表可以帮助我们求出一些简单函数的不定积分。

**例 6.1.4** @208

求 $\displaystyle\int \tan^{2}x\,\mathrm{d}x$。

解：利用三角恒等式 $\tan^{2}x=\sec^{2}x-1$，$$\int \tan^{2}x\,\mathrm{d}x=\int (\sec^{2}x-1)\,\mathrm{d}x=\int \sec^{2}x\,\mathrm{d}x-\int 1\cdot \mathrm{d}x=\tan x-x+C.$$

**例 6.1.5** @208

求 $\displaystyle\int \sin^{2}\frac{x}{2}\,\mathrm{d}x$。

解：利用三角函数的半角公式 $\sin^{2}\dfrac{x}{2}=\dfrac{1-\cos x}{2}$，$$\int \sin^{2}\frac{x}{2}\,\mathrm{d}x=\int \frac{1-\cos x}{2}\,\mathrm{d}x=\frac{1}{2}\int (1-\cos x)\,\mathrm{d}x=\frac{1}{2}(x-\sin x)+C.$$

**例 6.1.6** @208

求 $\displaystyle\int \frac{(x+\sqrt{x})(x-2\sqrt{x})^{2}}{\sqrt{x}}\,\mathrm{d}x$。

解：将分子展开后，与分母 $\sqrt{x}$ 相约，被积函数就化成了几个幂函数之和，于是$$\int \frac{(x+\sqrt{x})(x-2\sqrt{x})^{2}}{\sqrt{x}}\,\mathrm{d}x=\int \frac{x^{3}-3x^{2}\sqrt{x}+4x\sqrt{x}}{\sqrt{x}}\,\mathrm{d}x=\int \left(x^{\frac{5}{2}}-3x^{2}+4x\right)\mathrm{d}x=\frac{2}{7}x^{\frac{7}{2}}-x^{3}+2x^{2}+C.$$

**例 6.1.7** @209

求 $\displaystyle\int \frac{x^{4}}{1+x^{2}}\,\mathrm{d}x$。

解：$$ \begin{aligned} \int \frac{x^{4}}{1+x^{2}}\,\mathrm{d}x&=\int \frac{x^{4}+x^{2}-x^{2}}{1+x^{2}}\,\mathrm{d}x=\int x^{2}\,\mathrm{d}x-\int \frac{x^{2}}{1+x^{2}}\,\mathrm{d}x\\ &=\int x^{2}\,\mathrm{d}x-\int \frac{1+x^{2}-1}{1+x^{2}}\,\mathrm{d}x=\frac{1}{3}x^{3}-\int \mathrm{d}x+\int \frac{1}{1+x^{2}}\,\mathrm{d}x\\ &=\frac{1}{3}x^{3}-x+\arctan x+C. \end{aligned} $$

**例 6.1.8 (由切线斜率求曲线)** @209

已知曲线 $y=f(x)$ 在任意一点 $(x,f(x))$ 处的切线斜率都等于 $x^{2}$，并且曲线经过点 $(3,2)$，求该曲线的方程。

解：根据题意，有 $y'=x^{2}$，因此$$y=\int x^{2}\,\mathrm{d}x=\frac{x^{3}}{3}+C,$$这是 $xy$ 平面上的一族曲线（如图 6.1.1），它们在横坐标相同的点上的切线都是互相平行的。为确定常数 $C$，利用曲线经过点 $(3,2)$ 的条件，将 $x=3,\ y=2$ 代入上式，即可解得 $C=-7$，所以所求的曲线为$$y=\frac{x^{3}}{3}-7.$$在第五章 §5 中求解人口模型时，最后定出常数 $C_1=p_0\mathrm{e}^{-\lambda t_0}$，实际上采用的是同一种方法。

#### 习题（p209–210）

**习题 1** @209

求下列不定积分：

(1) $\displaystyle\int (x^3+2x^2-5\sqrt{x})\,\mathrm{d}x$；

(2) $\displaystyle\int (\sin x+3\mathrm{e}^x)\,\mathrm{d}x$；

(3) $\displaystyle\int (x^a+a^x)\,\mathrm{d}x$；

(4) $\displaystyle\int (2+\cot^2 x)\,\mathrm{d}x$；

(5) $\displaystyle\int (2\csc^2 x-\sec x\tan x)\,\mathrm{d}x$；

(6) $\displaystyle\int (x^2-2)^3\,\mathrm{d}x$；

(7) $\displaystyle\int \left(x+\frac{1}{x}\right)^2\,\mathrm{d}x$；

(8) $\displaystyle\int \left(\sqrt{x}+\frac{1}{\sqrt[3]{x^2}}+1\right)\left(\frac{1}{\sqrt{x}}+1\right)\mathrm{d}x$；

(9) $\displaystyle\int \left(2^x+\frac{1}{3^x}\right)^2\mathrm{d}x$；

(10) $\displaystyle\int \frac{2\cdot 3^x-5\cdot 2^x}{3^x}\,\mathrm{d}x$；

(11) $\displaystyle\int \frac{\cos 2x}{\cos x-\sin x}\,\mathrm{d}x$；

(12) $\displaystyle\int \left(\frac{2}{1+x^2}-\frac{3}{\sqrt{1-x^2}}\right)\mathrm{d}x$；

(13) $\displaystyle\int (1-x^2)\sqrt{x\sqrt{x}}\,\mathrm{d}x$；

(14) $\displaystyle\int \frac{\cos 2x}{\cos^2 x\sin^2 x}\,\mathrm{d}x$。

**习题 2** @209

曲线 $y=f(x)$ 经过点 $(\mathrm{e},-1)$，且在任一点处的切线斜率为该点横坐标的倒数，求该曲线的方程。

**习题 3** @209

已知曲线 $y=f(x)$ 在任意一点 $(x,f(x))$ 处的切线斜率都比该点横坐标的立方根少 $1$，

(1) 求出该曲线方程的所有可能形式，并在直角坐标系中画出示意图；

(2) 若已知该曲线经过 $(1,1)$ 点，求该曲线的方程。

### 6.2 换元积分法和分部积分法（p210–222）

能通过查基本积分表再加上线性运算求出不定积分的函数类屈指可数，即使对于如 $y=\tan x$、$y=\ln x$ 这样常用的函数，它也是无能为力的。所以，求一般函数的不定积分必须另寻他途，下面我们介绍两种基本方法。

#### 换元积分法

变量代换是数学研究中最常用的技巧之一，在不定积分运算中尤其有着举足轻重的作用。

由于求不定积分是微分运算 $\mathrm{d}(F(x))=f(x)\,\mathrm{d}x$ 的逆运算，所以在用换元法求不定积分的过程中，前几章中已得到的微分运算的所有法则都可以畅通无阻，这为我们带来了很大的便利。

换元积分法可以分成两种类型：

（1）在不定积分 $\int f(x)\,\mathrm{d}x$ 中，若 $f(x)$ 可以通过等价变形化成 $\tilde f(g(x))g'(x)$，而函数 $\tilde f(u)$ 的原函数 $\tilde F(u)$ 是容易求的。这时用 $u=g(x)$ 作变量代换，相应地有 $\mathrm{d}u=g'(x)\,\mathrm{d}x$，于是

$$\int f(x)\,\mathrm{d}x=\int \tilde f(g(x))g'(x)\,\mathrm{d}x=\int \tilde f(g(x))\,\mathrm{d}g(x)=\int \tilde f(u)\,\mathrm{d}u=\tilde F(u)+C=\tilde F(g(x))+C .$$

这个方法称为**第一类换元积分法**。（由于在将 $f(x)\,\mathrm{d}x$ 化成 $\tilde f(g(x))g'(x)\,\mathrm{d}x=\tilde f(g(x))\,\mathrm{d}g(x)$ 的过程中往往要采取适当地"凑"的办法，它也被俗称为"凑微分法"。）

（2）若不定积分 $\int f(x)\,\mathrm{d}x$ 不能直接求出，但能够找到一个适当的变量代换 $x=\varphi(t)$（要求 $x=\varphi(t)$ 的反函数 $t=\varphi^{-1}(x)$ 存在），将原式化为

$$\int f(x)\,\mathrm{d}x=\int f(\varphi(t))\,\mathrm{d}\varphi(t)=\int f(\varphi(t))\varphi'(t)\,\mathrm{d}t,$$

而 $f(\varphi(t))\varphi'(t)$ 的原函数 $\tilde F(t)$ 是容易求的，则

$$\int f(x)\,\mathrm{d}x=\tilde F(t)+C=\tilde F(\varphi^{-1}(x))+C .$$

这个方法称为**第二类换元积分法**。

**例 6.2.1** @211

求 $\displaystyle\int\frac{\mathrm{d}x}{x-a}$。

**解** 将 $f(x)=\dfrac{1}{x-a}$ 看成是 $\tilde f(u)=\dfrac{1}{u}$ 和 $u=x-a$ 的复合函数，因为 $\mathrm{d}(x-a)=\mathrm{d}x$，所以

$$\int\frac{\mathrm{d}x}{x-a}=\int\frac{\mathrm{d}(x-a)}{x-a}=\int\frac{\mathrm{d}u}{u}=\ln|u|+C=\ln|x-a|+C .$$

同理可以求出

$$\int\frac{\mathrm{d}x}{(x-a)^n}=-\frac{1}{n-1}\cdot\frac{1}{(x-a)^{n-1}}+C\quad(n>1),$$

和

$$\int\frac{\mathrm{d}x}{x^2-a^2}=\frac{1}{2a}\left(\int\frac{\mathrm{d}x}{x-a}-\int\frac{\mathrm{d}x}{x+a}\right)=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C .$$

**例 6.2.2** @211

求 $\displaystyle\int\frac{\mathrm{d}x}{x^2+a^2}$。

**解**

$$\int\frac{\mathrm{d}x}{x^2+a^2}=\frac{1}{a^2}\int\frac{\mathrm{d}x}{1+\left(\dfrac{x}{a}\right)^2}=\frac{1}{a}\int\frac{\mathrm{d}\left(\dfrac{x}{a}\right)}{1+\left(\dfrac{x}{a}\right)^2}=\frac{1}{a}\int\frac{\mathrm{d}u}{1+u^2}=\frac{1}{a}\arctan u+C=\frac{1}{a}\arctan\frac{x}{a}+C .$$

同理可以求出

$$\int\frac{\mathrm{d}x}{\sqrt{a^2-x^2}}=\arcsin\frac{x}{a}+C .$$

**例 6.2.3** @211

求 $\displaystyle\int\tan x\,\mathrm{d}x$。

**解** 因为 $\displaystyle\int\tan x\,\mathrm{d}x=\int\frac{\sin x}{\cos x}\,\mathrm{d}x$，将被积函数看成是由 $y=\dfrac{1}{u}$ 和 $u=\cos x$ 的复合函数，我们发现 $\sin x\,\mathrm{d}x$ 恰为 $-(\cos x)'\,\mathrm{d}x=-\mathrm{d}u$，于是

$$\int\tan x\,\mathrm{d}x=-\int\frac{(\cos x)'\,\mathrm{d}x}{\cos x}=-\int\frac{\mathrm{d}u}{u}=-\ln|u|+C=-\ln|\cos x|+C .$$

熟练之后，只要将代换 $u=g(x)$ 默记在心，就可以直接写出

$$\int\tan x\,\mathrm{d}x=\int\frac{\sin x}{\cos x}\,\mathrm{d}x=-\int\frac{\mathrm{d}(\cos x)}{\cos x}=-\ln|\cos x|+C .$$

**例 6.2.4** @212

求 $\displaystyle\int\sec x\,\mathrm{d}x$。

**解**

$$\int\sec x\,\mathrm{d}x=\int\frac{1}{\cos x}\,\mathrm{d}x=\int\frac{\cos x}{\cos^2 x}\,\mathrm{d}x=\int\frac{\mathrm{d}(\sin x)}{1-\sin^2 x},$$

作变量代换 $u=\sin x$，并利用前面得到的 $\displaystyle\int\frac{\mathrm{d}x}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C$，

$$\int\sec x\,\mathrm{d}x=\frac{1}{2}\ln\frac{1+\sin x}{1-\sin x}+C=\frac{1}{2}\ln\frac{(1+\sin x)^2}{1-\sin^2 x}+C=\ln\left|\frac{1+\sin x}{\cos x}\right|+C=\ln|\sec x+\tan x|+C .$$

类似地可以求出

$$\int\cot x\,\mathrm{d}x=\ln|\sin x|+C$$

和

$$\int\csc x\,\mathrm{d}x=\ln|\csc x-\cot x|+C .$$

这样，所有六个基本三角函数的不定积分公式都已经得到了。

**例 6.2.5** @212

求 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x}\,(1+x)}$。

**解**

$$\int\frac{\mathrm{d}x}{\sqrt{x}\,(1+x)}=2\int\frac{1}{1+(\sqrt{x})^2}\,\mathrm{d}(\sqrt{x})=2\arctan\sqrt{x}+C .$$

**例 6.2.6** @212

求 $\displaystyle\int\sin mx\cos nx\,\mathrm{d}x\ (m\neq n)$。

**解** 利用三角函数的积化和差公式，有

$$\int\sin mx\cos nx\,\mathrm{d}x=\frac{1}{2}\int[\sin(m+n)x+\sin(m-n)x]\,\mathrm{d}x=-\frac{1}{2}\left[\frac{\cos(m+n)x}{m+n}+\frac{\cos(m-n)x}{m-n}\right]+C .$$

可以类似地求出 $\int\sin mx\sin nx\,\mathrm{d}x$ 和 $\int\cos mx\cos nx\,\mathrm{d}x$。

**例 6.2.7** @213

求 $\displaystyle\int\sqrt{a^2-x^2}\,\mathrm{d}x$。

**解** 为了去掉根号，令 $x=\varphi(t)=a\sin t\ \left(-\dfrac{\pi}{2}\leqslant t\leqslant\dfrac{\pi}{2}\right)$，于是 $\sqrt{a^2-x^2}=a\cos t$，$\mathrm{d}x=a\cos t\,\mathrm{d}t$，原式化成了

$$\int\sqrt{a^2-x^2}\,\mathrm{d}x=a^2\int\cos^2 t\,\mathrm{d}t=\frac{a^2}{2}\int(1+\cos 2t)\,\mathrm{d}t=\frac{a^2}{2}\left(t+\frac{\sin 2t}{2}\right)+C,$$

用 $t=\varphi^{-1}(x)=\arcsin\dfrac{x}{a}$ 代回，得

$$\int\sqrt{a^2-x^2}\,\mathrm{d}x=\frac{1}{2}x\sqrt{a^2-x^2}+\frac{a^2}{2}\arcsin\frac{x}{a}+C .$$

**例 6.2.8** @213

求 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x^2-a^2}}$ 和 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x^2+a^2}}$。

**解** 对于 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x^2-a^2}}$，令 $x=\varphi(t)=a\sec t$，其中 $t$ 的变化范围这样确定：当 $x>a$ 时，$t\in\left(0,\dfrac{\pi}{2}\right)$；而当 $x<-a$ 时，$t\in\left(\pi,\dfrac{3}{2}\pi\right)$。于是 $\sqrt{x^2-a^2}=a\tan t$，$\mathrm{d}x=a\tan t\sec t\,\mathrm{d}t$，利用例 6.2.4 的结果，有

$$\int\frac{\mathrm{d}x}{\sqrt{x^2-a^2}}=\int\sec t\,\mathrm{d}t=\ln|\sec t+\tan t|+C .$$

用 $\sec t=\dfrac{x}{a}$ 和 $\tan t=\sqrt{\sec^2 t-1}=\dfrac{\sqrt{x^2-a^2}}{a}$ 代回，由于 $C-\ln a$ 仍然是一个任意常数，因此

$$\int\frac{\mathrm{d}x}{\sqrt{x^2-a^2}}=\ln\left|\frac{x}{a}+\frac{\sqrt{x^2-a^2}}{a}\right|+C=\ln\left|x+\sqrt{x^2-a^2}\right|+C .$$

类似地可求得

$$\int\frac{\mathrm{d}x}{\sqrt{x^2+a^2}}=\ln\left|x+\sqrt{x^2+a^2}\right|+C .$$

若被积函数中含有诸如 $\sqrt{a^2-x^2}$、$\sqrt{x^2-a^2}$、$\sqrt{x^2+a^2}$ 这样形式的根式，可以分别考虑将变换取为 $x=a\sin t$、$x=a\sec t$ 和 $x=a\tan t$ 以化去根号。

**例 6.2.9** @214

求 $\displaystyle\int x(2x-1)^{100}\,\mathrm{d}x$。

**解** 令 $2x-1=t$ 即 $x=\dfrac{t+1}{2}$，则 $\mathrm{d}x=\dfrac{1}{2}\,\mathrm{d}t$，于是

$$\int x(2x-1)^{100}\,\mathrm{d}x=\frac{1}{4}\int(t+1)t^{100}\,\mathrm{d}t=\frac{1}{4}\left(\frac{t^{102}}{102}+\frac{t^{101}}{101}\right)+C=\frac{(2x-1)^{101}}{4}\left(\frac{2x-1}{102}+\frac{1}{101}\right)+C .$$

有许多题目，既可以采用第一类换元积分法，也可以采用第二类换元积分法，代换的函数形式也可以大不相同，要根据具体情况灵活运用。

**例 6.2.10** @214

求 $\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}$。

**解法一**（第一类换元积分法）当 $x>0$ 时，原式可变形为

$$\int\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}=\int\frac{\mathrm{d}x}{x^3\sqrt{1+\frac{1}{x^2}}}=-\int\frac{1}{2\sqrt{1+\frac{1}{x^2}}}\left(-\frac{2}{x^3}\right)\mathrm{d}x,$$

利用 $\mathrm{d}\left(\dfrac{1}{x^2}\right)=-\dfrac{2}{x^3}\,\mathrm{d}x$，于是

$$\int\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}=-\int\frac{1}{2\sqrt{1+\frac{1}{x^2}}}\,\mathrm{d}\left(\frac{1}{x^2}\right)=-\int\frac{1}{2\sqrt{1+\frac{1}{x^2}}}\,\mathrm{d}\left(1+\frac{1}{x^2}\right)=-\sqrt{1+\frac{1}{x^2}}+C=-\frac{\sqrt{1+x^2}}{x}+C .$$

容易验证，它也是被积函数在 $x<0$ 时的原函数。

**解法二**（第二类换元积分法）做代换 $x=\dfrac{1}{t}$，则 $\mathrm{d}x=-\dfrac{1}{t^2}\,\mathrm{d}t$，于是

$$\int\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}=-\int\frac{t\,\mathrm{d}t}{\sqrt{1+t^2}}=-\sqrt{1+t^2}+C=-\sqrt{1+\frac{1}{x^2}}+C=-\frac{\sqrt{1+x^2}}{x}+C .$$

**解法三** 将两种换元法结合起来。先用第二类换元积分法，做代换 $x=\tan t$，则 $\mathrm{d}x=\sec^2 t\,\mathrm{d}t$，于是

$$\int\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}=\int\frac{\sec^2 t\,\mathrm{d}t}{\tan^2 t\sec t}=\int\frac{\cos t\,\mathrm{d}t}{\sin^2 t},$$

再用第一类换元积分法

$$\int\frac{\cos t\,\mathrm{d}t}{\sin^2 t}=\int\frac{\mathrm{d}(\sin t)}{\sin^2 t}=-\frac{1}{\sin t}+C,$$

最后代回变量，即得到

$$\int\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}=-\frac{\sqrt{1+x^2}}{x}+C .$$

#### 分部积分法

分部积分法的理论基础是函数乘积的微分公式。对任意两个可微的函数 $u(x)$、$v(x)$，成立关系式

$$\mathrm{d}[u(x)v(x)]=v(x)\,\mathrm{d}[u(x)]+u(x)\,\mathrm{d}[v(x)],$$

两边同时求不定积分并移项，就有

$$\int u(x)\,\mathrm{d}[v(x)]=u(x)v(x)-\int v(x)\,\mathrm{d}[u(x)],$$

也即

$$\int u(x)v'(x)\,\mathrm{d}x=u(x)v(x)-\int v(x)u'(x)\,\mathrm{d}x .$$

这就是**分部积分公式**。

粗略看来，分部积分公式只是把原来需要求的关于 $u(x)v'(x)$ 的不定积分改为求 $u'(x)v(x)$ 的不定积分而已，两者的形式又差不多，似乎并无多大的意义，其实不然。在许多时候，直接求 $\int u(x)v'(x)\,\mathrm{d}x$ 与求 $\int v(x)u'(x)\,\mathrm{d}x$ 相比，难度是不可同日而语的。

**例 6.2.11** @215

求 $\displaystyle\int x\cos x\,\mathrm{d}x$。

**解** 将 $x$ 看成 $u(x)$，$\cos x$ 看成 $v'(x)$，则 $u'(x)=1$，$v(x)=\sin x$，代入分部积分公式，

$$\int x\cos x\,\mathrm{d}x=\int x\,\mathrm{d}(\sin x)=x\sin x-\int\sin x\,\mathrm{d}x=x\sin x+\cos x+C .$$

对有些函数，需要重复分部积分若干次才能求出它的不定积分。

**例 6.2.12** @215

求 $\displaystyle\int x^2\mathrm{e}^x\,\mathrm{d}x$。

**解** 将 $x^2$ 看成 $u(x)$，$\mathrm{e}^x$ 看成 $v'(x)$，则 $u'(x)=2x$，$v(x)=\mathrm{e}^x$，代入分部积分公式

$$\int x^2\mathrm{e}^x\,\mathrm{d}x=\int x^2\,\mathrm{d}(\mathrm{e}^x)=x^2\mathrm{e}^x-\int\mathrm{e}^x\,\mathrm{d}(x^2)=x^2\mathrm{e}^x-2\int x\mathrm{e}^x\,\mathrm{d}x,$$

对后一项再用一次分部积分，

$$\int x\mathrm{e}^x\,\mathrm{d}x=\int x\,\mathrm{d}(\mathrm{e}^x)=x\mathrm{e}^x-\int\mathrm{e}^x\,\mathrm{d}x=x\mathrm{e}^x-\mathrm{e}^x+C,$$

于是

$$\int x^2\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}^x(x^2-2x+2)+C .$$

应用分部积分公式时，将哪个函数看成 $u(x)$，哪个函数看成 $v'(x)$ 是很重要的，弄错的话就有可能使得我们更加一筹莫展。如在例 6.2.11，若将 $\cos x$ 看成 $u(x)$，$x$ 看成 $v'(x)$，则 $u'(x)=-\sin x$ 而 $v(x)=\dfrac{x^2}{2}$，代入分部积分公式得到

$$\int x\cos x\,\mathrm{d}x=\int\cos x\,\mathrm{d}\left(\frac{x^2}{2}\right)=\frac{x^2}{2}\cos x-\int\frac{x^2}{2}(-\sin x)\,\mathrm{d}x,$$

结果事与愿违，最后一项变得比原来的积分更为复杂！

分部积分公式的正确使用大致有下述几种模式：

（1）通过对 $u(x)$ 求导降低它的复杂程度，而 $v'(x)$ 与 $v(x)$ 的类型相似或复杂程度相当。

记 $p_n(x)$ 为 $n$ 次多项式，则对于形如 $\int p_n(x)\sin\alpha x\,\mathrm{d}x$、$\int p_n(x)\cos\beta x\,\mathrm{d}x$ 以及 $\int p_n(x)\mathrm{e}^{\lambda x}\,\mathrm{d}x$ 之类的不定积分，总是取 $p_n(x)$ 为 $u(x)$，而将另一个函数看成 $v'(x)$，这时 $v(x)$ 是很容易求的。通过分部积分，$p_n(x)$ 的次数随着求导而逐次降低，直到最后成为常数。例 6.2.11 和例 6.2.12 就是这种情况。

（2）通过对 $u(x)$ 求导使得它的类型与 $v(x)$ 的类型相同或相近，然后将它们作为一个统一的形式来处理。

例如，对于形如 $\int p_n(x)\arcsin x\,\mathrm{d}x$、$\int p_n(x)\arctan x\,\mathrm{d}x$ 和 $\int p_n(x)\ln x\,\mathrm{d}x$ 之类的不定积分，总是取 $p_n(x)$ 为 $v'(x)$，而将另一个函数看成 $u(x)$，这时关于 $u'(x)v(x)$ 的不定积分就比较容易求出。

**例 6.2.13** @216

求 $\displaystyle\int\ln x\,\mathrm{d}x$。

**解** 将 $\ln x$ 看成 $u(x)$，而将 $1$ 看成 $v'(x)$，则 $u'(x)=\dfrac{1}{x}$，$v(x)=x$，代入分部积分公式，

$$\int\ln x\,\mathrm{d}x=x\ln x-\int x\cdot\frac{1}{x}\,\mathrm{d}x=x(\ln x-1)+C .$$

**例 6.2.14** @216

求 $\displaystyle\int x\arctan x\,\mathrm{d}x$。

**解** 将 $\arctan x$ 看成 $u(x)$，$x$ 看成 $v'(x)$，则 $u'(x)=\dfrac{1}{1+x^2}$，$v(x)=\dfrac{x^2}{2}$，代入分部积分公式得

$$\int x\arctan x\,\mathrm{d}x=\frac{x^2}{2}\arctan x-\frac{1}{2}\int\frac{x^2}{1+x^2}\,\mathrm{d}x=\frac{x^2}{2}\arctan x-\frac{1}{2}\int\left(1-\frac{1}{1+x^2}\right)\mathrm{d}x=\frac{1+x^2}{2}\arctan x-\frac{x}{2}+C .$$

**例 6.2.15** @216

求 $\displaystyle\int\frac{x}{1+\cos x}\,\mathrm{d}x$。

**解** 利用分部积分法和换元积分法得

$$\int\frac{x}{1+\cos x}\,\mathrm{d}x=\int\frac{x}{2\cos^2\frac{x}{2}}\,\mathrm{d}x=\int x\,\mathrm{d}\tan\frac{x}{2}=x\tan\frac{x}{2}-\int\tan\frac{x}{2}\,\mathrm{d}x=x\tan\frac{x}{2}+2\ln\left|\cos\frac{x}{2}\right|+C .$$

（3）利用有些函数经数次求导后形式会复原的性质，通过若干次分部积分，使等式右边也产生 $\int u(x)v'(x)\,\mathrm{d}x$ 的项，只要它的系数不为 $1$，就可以用解方程的办法求得 $\int u(x)v'(x)\,\mathrm{d}x$。

如对于形如 $\int\mathrm{e}^{\lambda x}\sin\alpha x\,\mathrm{d}x$ 或 $\int\mathrm{e}^{\lambda x}\cos\beta x\,\mathrm{d}x$ 之类的不定积分，可以取 $\mathrm{e}^{\lambda x}$ 与 $\sin\alpha x$（或 $\cos\beta x$）中任一个为 $u(x)$，而另一个为 $v'(x)$；对于 $\int\sqrt{x^2+a^2}\,\mathrm{d}x$ 之类的不定积分，则可将 $u(x)$ 取作 $\sqrt{x^2+a^2}$，而将 $v'(x)$ 视为 $1$。

**例 6.2.16** @217

求 $\displaystyle\int\mathrm{e}^x\sin x\,\mathrm{d}x$。

**解** 将 $\sin x$ 看成 $u(x)$，$\mathrm{e}^x$ 看成 $v'(x)$，应用分部积分公式，

$$\int\mathrm{e}^x\sin x\,\mathrm{d}x=\mathrm{e}^x\sin x-\int\mathrm{e}^x\cos x\,\mathrm{d}x,$$

在等式右端的积分中，将 $\cos x$ 看成 $u(x)$，$\mathrm{e}^x$ 看成 $v'(x)$，再次应用分部积分公式，得到

$$\int\mathrm{e}^x\sin x\,\mathrm{d}x=\mathrm{e}^x\sin x-\int\mathrm{e}^x\cos x\,\mathrm{d}x=\mathrm{e}^x\sin x-\mathrm{e}^x\cos x-\int\mathrm{e}^x\sin x\,\mathrm{d}x .$$

等式的两边都出现了所要求的 $\int\mathrm{e}^x\sin x\,\mathrm{d}x$，把它们都移到等式的左边，解出

$$\int\mathrm{e}^x\sin x\,\mathrm{d}x=\frac{\mathrm{e}^x(\sin x-\cos x)}{2}+C .$$

类似地可以得到

$$\int\mathrm{e}^x\cos x\,\mathrm{d}x=\frac{\mathrm{e}^x(\sin x+\cos x)}{2}+C .$$

**例 6.2.17** @217

求 $\displaystyle\int\sqrt{x^2+a^2}\,\mathrm{d}x$ 和 $\displaystyle\int\sqrt{x^2-a^2}\,\mathrm{d}x$。

**解** 以 $\displaystyle\int\sqrt{x^2+a^2}\,\mathrm{d}x$ 为例，这个不定积分是可以用第二类换元积分法求的，但用分部积分的方法更为简单些。

$$\int\sqrt{x^2+a^2}\,\mathrm{d}x=x\sqrt{x^2+a^2}-\int\frac{x^2}{\sqrt{x^2+a^2}}\,\mathrm{d}x=x\sqrt{x^2+a^2}-\int\frac{x^2+a^2-a^2}{\sqrt{x^2+a^2}}\,\mathrm{d}x=x\sqrt{x^2+a^2}+\int\frac{a^2}{\sqrt{x^2+a^2}}\,\mathrm{d}x-\int\sqrt{x^2+a^2}\,\mathrm{d}x,$$

移项，解得

$$\int\sqrt{x^2+a^2}\,\mathrm{d}x=\frac{1}{2}\left(x\sqrt{x^2+a^2}+\int\frac{a^2}{\sqrt{x^2+a^2}}\,\mathrm{d}x\right)=\frac{1}{2}\left(x\sqrt{x^2+a^2}+a^2\ln\left|x+\sqrt{x^2+a^2}\right|\right)+C,$$

最后一项利用了例 6.2.8 的结果。类似地可以求出

$$\int\sqrt{x^2-a^2}\,\mathrm{d}x=\frac{1}{2}\left(x\sqrt{x^2-a^2}-a^2\ln\left|x+\sqrt{x^2-a^2}\right|\right)+C .$$

（4）对某些形如 $\int f^n(x)\,\mathrm{d}x$ 的不定积分，利用分部积分法降低幂指数，导出递推公式。

**例 6.2.18** @218

求 $I_n=\displaystyle\int\frac{\mathrm{d}x}{(x^2+a^2)^n}$。

**解** 由例 6.2.2，

$$I_1=\int\frac{\mathrm{d}x}{x^2+a^2}=\frac{1}{a}\arctan\frac{x}{a}+C,$$

而对于 $n\geqslant 2$，有

$$I_n=\int\frac{\mathrm{d}x}{(x^2+a^2)^n}=\frac{1}{a^2}\int\frac{x^2+a^2-x^2}{(x^2+a^2)^n}\,\mathrm{d}x=\frac{I_{n-1}}{a^2}+\frac{1}{a^2}\int\frac{-x^2}{(x^2+a^2)^n}\,\mathrm{d}x .$$

对最后一项用分部积分，

$$I_n=\frac{I_{n-1}}{a^2}+\frac{1}{2a^2(n-1)}\int x\,\mathrm{d}\left[\frac{1}{(x^2+a^2)^{n-1}}\right]=\frac{I_{n-1}}{a^2}+\frac{1}{2a^2(n-1)}\cdot\frac{x}{(x^2+a^2)^{n-1}}-\frac{I_{n-1}}{2a^2(n-1)},$$

于是得到递推关系

$$\begin{cases}I_n=\dfrac{2n-3}{2a^2(n-1)}I_{n-1}+\dfrac{1}{2a^2(n-1)}\cdot\dfrac{x}{(x^2+a^2)^{n-1}},&n\geqslant 2,\\[2mm] I_1=\dfrac{1}{a}\arctan\dfrac{x}{a}+C.&\end{cases}$$

上节和本节中所得到的结果绝大部分可以作为基本积分公式，应该熟练掌握，为了便于使用，我们将它们集中在下面的表中。

#### 基本积分表

| 公式 | 公式 || --- | --- || $\displaystyle\int x^\alpha\,\mathrm{d}x=\begin{cases}\dfrac{1}{\alpha+1}x^{\alpha+1}+C,&\alpha\neq -1,\\[2mm]\ln|x|+C,&\alpha=-1;\end{cases}$ | $\displaystyle\int\ln x\,\mathrm{d}x=x(\ln x-1)+C;$ || $\displaystyle\int a^x\,\mathrm{d}x=\frac{a^x}{\ln a}+C,$ 特别地 $\displaystyle\int\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}^x+C;$ | $\displaystyle\int\sin x\,\mathrm{d}x=-\cos x+C;$ || $\displaystyle\int\cos x\,\mathrm{d}x=\sin x+C;$ | $\displaystyle\int\tan x\,\mathrm{d}x=-\ln|\cos x|+C;$ || $\displaystyle\int\cot x\,\mathrm{d}x=\ln|\sin x|+C;$ | $\displaystyle\int\sec x\,\mathrm{d}x=\ln|\sec x+\tan x|+C;$ || $\displaystyle\int\csc x\,\mathrm{d}x=\ln|\csc x-\cot x|+C;$ | $\displaystyle\int\mathrm{sh}\,x\,\mathrm{d}x=\mathrm{ch}\,x+C;$ || $\displaystyle\int\mathrm{ch}\,x\,\mathrm{d}x=\mathrm{sh}\,x+C;$ | $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{a^2-x^2}}=\arcsin\frac{x}{a}+C;$ || $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x^2\pm a^2}}=\ln\left|x+\sqrt{x^2\pm a^2}\right|+C;$ | $\displaystyle\int\frac{\mathrm{d}x}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C;$ || $\displaystyle\int\frac{\mathrm{d}x}{x^2+a^2}=\frac{1}{a}\arctan\frac{x}{a}+C;$ | $\displaystyle\int\sqrt{a^2-x^2}\,\mathrm{d}x=\frac{1}{2}x\sqrt{a^2-x^2}+\frac{a^2}{2}\arcsin\frac{x}{a}+C;$ || $\displaystyle\int\sqrt{x^2\pm a^2}\,\mathrm{d}x=\frac{1}{2}\left(x\sqrt{x^2\pm a^2}\pm a^2\ln\left|x+\sqrt{x^2\pm a^2}\right|\right)+C.$ | |

由于任一个二次多项式 $ax^2+bx+c$ 必能通过配方化成 $a[(x-p)^2\pm q^2]$ 形式，因此最后的六个（实际上是八个）公式对于求某些 $f(ax^2+bx+c)$ 型的不定积分是很有用的。

**例 6.2.19** @219

求 $\displaystyle\int(x+1)\sqrt{x^2-2x+5}\,\mathrm{d}x$。

**解法一**（换元积分法）作变量代换 $x-1=2\tan t$，那么 $\mathrm{d}x=2\sec^2 t\,\mathrm{d}t$，于是

$$\int(x+1)\sqrt{x^2-2x+5}\,\mathrm{d}x=\int(x+1)\sqrt{(x-1)^2+4}\,\mathrm{d}x=\int 8(1+\tan t)\sec^3 t\,\mathrm{d}t=8\int\sec^3 t\,\mathrm{d}t+8\int\tan t\sec^3 t\,\mathrm{d}t=8\int\sec^3 t\,\mathrm{d}t+\frac{8}{3}\sec^3 t .$$

对于计算 $\int\sec^3 t\,\mathrm{d}t$，利用分部积分法与例 6.2.4 的结果，就有

$$\int\sec^3 t\,\mathrm{d}t=\int\sec t\,\mathrm{d}\tan t=\sec t\tan t-\int\tan^2 t\sec t\,\mathrm{d}t=\sec t\tan t-\int(\sec^2 t-1)\sec t\,\mathrm{d}t=\sec t\tan t-\int\sec^3 t\,\mathrm{d}t+\ln|\sec t+\tan t|,$$

移项得到

$$\int\sec^3 t\,\mathrm{d}t=\frac{1}{2}\left[\sec t\tan t+\ln|\sec t+\tan t|\right]+C .$$

注意到 $\tan t=\dfrac{x-1}{2}$ 及 $\sec t=\sqrt{1+\tan^2 t}=\sqrt{1+\left(\dfrac{x-1}{2}\right)^2}=\dfrac{\sqrt{x^2-2x+5}}{2}$，即得

$$\int(x+1)\sqrt{x^2-2x+5}\,\mathrm{d}x=\frac{1}{3}(x^2-2x+5)^{\frac{3}{2}}+(x-1)\sqrt{x^2-2x+5}+4\ln\left|(x-1)+\sqrt{x^2-2x+5}\right|+C .$$

**解法二** 直接利用例 6.2.17 的结果。

$$\int(x+1)\sqrt{x^2-2x+5}\,\mathrm{d}x=\frac{1}{2}\int(2x-2)\sqrt{x^2-2x+5}\,\mathrm{d}x+2\int\sqrt{x^2-2x+5}\,\mathrm{d}x=\frac{1}{2}\int\sqrt{x^2-2x+5}\,\mathrm{d}(x^2-2x+5)+2\int\sqrt{(x-1)^2+4}\,\mathrm{d}x=\frac{1}{3}(x^2-2x+5)^{\frac{3}{2}}+2\int\sqrt{(x-1)^2+4}\,\mathrm{d}x .$$

对于 $\int\sqrt{(x-1)^2+4}\,\mathrm{d}x$，由例 6.2.17 得

$$\int\sqrt{(x-1)^2+4}\,\mathrm{d}x=\int\sqrt{(x-1)^2+4}\,\mathrm{d}(x-1)=\frac{1}{2}(x-1)\sqrt{(x-1)^2+4}+2\ln\left|(x-1)+\sqrt{(x-1)^2+4}\right|+C=\frac{1}{2}(x-1)\sqrt{x^2-2x+5}+2\ln\left|(x-1)+\sqrt{x^2-2x+5}\right|+C,$$

因此

$$\int(x+1)\sqrt{x^2-2x+5}\,\mathrm{d}x=\frac{1}{3}(x^2-2x+5)^{\frac{3}{2}}+(x-1)\sqrt{x^2-2x+5}+4\ln\left|(x-1)+\sqrt{x^2-2x+5}\right|+C .$$

读者可以发现，对于这一问题，用分部积分法比用换元积分法要方便。

**例 6.2.20** @220

求 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x^2+2\xi x+\eta^2}}$。

**解** 将 $x^2+2\xi x+\eta^2$ 配方后化成 $(x+\xi)^2\pm|\eta^2-\xi^2|$，把 $|\eta^2-\xi^2|$ 看作 $a^2$，便有

$$\int\frac{\mathrm{d}x}{\sqrt{x^2+2\xi x+\eta^2}}=\int\frac{\mathrm{d}(x+\xi)}{\sqrt{(x+\xi)^2\pm|\eta^2-\xi^2|}}=\ln\left|(x+\xi)+\sqrt{x^2+2\xi x+\eta^2}\right|+C .$$

这是一个一般的结果，比如当 $\xi=-2$，$\eta^2=5$ 时，得到

$$\int\frac{\mathrm{d}x}{\sqrt{x^2-4x+5}}=\ln\left|(x-2)+\sqrt{x^2-4x+5}\right|+C .$$

对于求诸如 $\displaystyle\int\frac{(ax+b)\,\mathrm{d}x}{x^2+2\xi x+\eta^2}$、$\displaystyle\int\frac{(ax+b)\,\mathrm{d}x}{\sqrt{x^2+2\xi x+\eta^2}}$ 和 $\displaystyle\int(ax+b)\sqrt{x^2+2\xi x+\eta^2}\,\mathrm{d}x$ 型的不定积分，解题思路是类似的（只是先要如例 6.2.19 那样对 $ax+b$ 作一次拆项）。读者应掌握这一方法的本质，而不必去死背公式。

#### 习题（p221–223）

**习题 1** @221

求下列不定积分：

(1) $\displaystyle\int \frac{\mathrm{d}x}{4x-3}$；

(2) $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{1-2x^2}}$；

(3) $\displaystyle\int \frac{\mathrm{d}x}{\mathrm{e}^x-\mathrm{e}^{-x}}$；

(4) $\displaystyle\int \mathrm{e}^{3x+2}\,\mathrm{d}x$；

(5) $\displaystyle\int (2^x+3^x)^2\,\mathrm{d}x$；

(6) $\displaystyle\int \frac{1}{2+5x^2}\,\mathrm{d}x$；

(7) $\displaystyle\int \sin^5 x\,\mathrm{d}x$；

(8) $\displaystyle\int \tan^{10}x\sec^2 x\,\mathrm{d}x$；

(9) $\displaystyle\int \sin 5x\cos 3x\,\mathrm{d}x$；

(10) $\displaystyle\int \cos^2 5x\,\mathrm{d}x$；

(11) $\displaystyle\int \frac{(2x+4)\,\mathrm{d}x}{(x^2+4x+5)^2}$；

(12) $\displaystyle\int \frac{\sin\sqrt{x}}{\sqrt{x}}\,\mathrm{d}x$；

(13) $\displaystyle\int \frac{x^2\,\mathrm{d}x}{\sqrt[4]{1-2x^3}}$；

(14) $\displaystyle\int \frac{\mathrm{d}x}{1-\sin x}$；

(15) $\displaystyle\int \frac{\sin x+\cos x}{\sqrt[3]{\sin x-\cos x}}\,\mathrm{d}x$；

(16) $\displaystyle\int \frac{\mathrm{d}x}{(\arcsin x)^2\sqrt{1-x^2}}$；

(17) $\displaystyle\int \frac{\mathrm{d}x}{x^2-2x+2}$；

(18) $\displaystyle\int \frac{1-x}{\sqrt{9-4x^2}}\,\mathrm{d}x$；

(19) $\displaystyle\int \tan\sqrt{1+x^2}\cdot\frac{x}{\sqrt{1+x^2}}\,\mathrm{d}x$；

(20) $\displaystyle\int \frac{\sin x\cos x}{1+\sin^4 x}\,\mathrm{d}x$。

**习题 2** @221

求下列不定积分：

(1) $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{1+\mathrm{e}^{2x}}}$；

(2) $\displaystyle\int \frac{\mathrm{d}x}{x\sqrt{1+x^2}}$；

(3) $\displaystyle\int \frac{\arctan\sqrt{x}}{\sqrt{x}(1+x)}\,\mathrm{d}x$；

(4) $\displaystyle\int \frac{1+\ln x}{(x\ln x)^2}\,\mathrm{d}x$；

(5) $\displaystyle\int (x-1)(x+2)^{20}\,\mathrm{d}x$；

(6) $\displaystyle\int x^2(x+1)^n\,\mathrm{d}x$；

(7) $\displaystyle\int \frac{\mathrm{d}x}{x^4\sqrt{1+x^2}}$；

(8) $\displaystyle\int \frac{\sqrt{x^2-9}}{x}\,\mathrm{d}x$；

(9) $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{(1-x^2)^3}}$；

(10) $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{(x^2+a^2)^3}}$；

(11) $\displaystyle\int \sqrt{\frac{x-a}{x+a}}\,\mathrm{d}x$；

(12) $\displaystyle\int x\sqrt{\frac{x}{2a-x}}\,\mathrm{d}x$；

(13) $\displaystyle\int \frac{\mathrm{d}x}{1+\sqrt{2x}}$；

(14) $\displaystyle\int x^2\sqrt[3]{1-x}\,\mathrm{d}x$；

(15) $\displaystyle\int \frac{\mathrm{d}x}{x\sqrt{x^2-1}}$；

(16) $\displaystyle\int \frac{x^2}{\sqrt{a^2-x^2}}\,\mathrm{d}x$；

(17) $\displaystyle\int \frac{\sqrt{a^2-x^2}}{x^4}\,\mathrm{d}x$；

(18) $\displaystyle\int \frac{\mathrm{d}x}{1+\sqrt{1-x^2}}$；

(19) $\displaystyle\int \frac{x^{15}}{(x^4-1)^3}\,\mathrm{d}x$；

(20) $\displaystyle\int \frac{1}{x(x^n+1)}\,\mathrm{d}x$。

**习题 3** @221

求下列不定积分：

(1) $\displaystyle\int x\mathrm{e}^{2x}\,\mathrm{d}x$；

(2) $\displaystyle\int x\ln(x-1)\,\mathrm{d}x$；

(3) $\displaystyle\int x^2\sin 3x\,\mathrm{d}x$；

(4) $\displaystyle\int \frac{x}{\sin^2 x}\,\mathrm{d}x$；

(5) $\displaystyle\int x\cos^2 x\,\mathrm{d}x$；

(6) $\displaystyle\int \arcsin x\,\mathrm{d}x$；

(7) $\displaystyle\int \arctan x\,\mathrm{d}x$；

(8) $\displaystyle\int x^2\arctan x\,\mathrm{d}x$；

(9) $\displaystyle\int x\tan^2 x\,\mathrm{d}x$；

(10) $\displaystyle\int \frac{\arcsin x}{\sqrt{1-x}}\,\mathrm{d}x$；

(11) $\displaystyle\int \ln^2 x\,\mathrm{d}x$；

(12) $\displaystyle\int x^2\ln x\,\mathrm{d}x$；

(13) $\displaystyle\int \mathrm{e}^{-x}\sin 5x\,\mathrm{d}x$；

(14) $\displaystyle\int \mathrm{e}^x\sin^2 x\,\mathrm{d}x$；

(15) $\displaystyle\int \frac{\ln^3 x}{x^2}\,\mathrm{d}x$；

(16) $\displaystyle\int \cos(\ln x)\,\mathrm{d}x$；

(17) $\displaystyle\int (\arcsin x)^2\,\mathrm{d}x$；

(18) $\displaystyle\int \sqrt{x}\,\mathrm{e}^{\sqrt{x}}\,\mathrm{d}x$；

(19) $\displaystyle\int \mathrm{e}^{\sqrt{x+1}}\,\mathrm{d}x$；

(20) $\displaystyle\int \ln(x+\sqrt{1+x^2})\,\mathrm{d}x$。

**习题 4** @222

已知 $f(x)$ 的一个原函数为 $\dfrac{\sin x}{1+x\sin x}$，求 $\displaystyle\int f(x)f'(x)\,\mathrm{d}x$。

**习题 5** @222

设 $f'(\sin^2 x)=\cos 2x+\tan^2 x$，求 $f(x)$。

**习题 6** @222

设 $f(\ln x)=\dfrac{\ln(1+x)}{x}$，求 $\displaystyle\int f(x)\,\mathrm{d}x$。

**习题 7** @222

求不定积分 $\displaystyle\int \frac{\cos x}{\sin x+\cos x}\,\mathrm{d}x$ 与 $\displaystyle\int \frac{\sin x}{\sin x+\cos x}\,\mathrm{d}x$。

**习题 8** @222

求下列不定积分的递推表达式（$n$ 为非负整数）：

(1) $\displaystyle I_n=\int \sin^n x\,\mathrm{d}x$；

(2) $\displaystyle I_n=\int \tan^n x\,\mathrm{d}x$；

(3) $\displaystyle I_n=\int \frac{\mathrm{d}x}{\cos^n x}$；

(4) $\displaystyle I_n=\int x^n\sin x\,\mathrm{d}x$；

(5) $\displaystyle I_n=\int \mathrm{e}^x\sin^n x\,\mathrm{d}x$；

(6) $\displaystyle I_n=\int x^\alpha\ln^n x\,\mathrm{d}x\quad(\alpha\neq -1)$；

(7) $\displaystyle I_n=\int \frac{x^n}{\sqrt{1-x^2}}\,\mathrm{d}x$；

(8) $\displaystyle I_n=\int \frac{\mathrm{d}x}{x^n\sqrt{1+x}}$。

**习题 9** @222

导出求 $\displaystyle\int \frac{(ax+b)\,\mathrm{d}x}{x^2+2\xi x+\eta^2}$，$\displaystyle\int \frac{(ax+b)\,\mathrm{d}x}{\sqrt{x^2+2\xi x+\eta^2}}$ 和 $\displaystyle\int (ax+b)\sqrt{x^2+2\xi x+\eta^2}\,\mathrm{d}x$ 型不定积分的公式。

**习题 10** @222

求下列不定积分：

(1) $\displaystyle\int (5x+3)\sqrt{x^2+x+2}\,\mathrm{d}x$；

(2) $\displaystyle\int (x-1)\sqrt{x^2+2x-5}\,\mathrm{d}x$；

(3) $\displaystyle\int \frac{(x-1)\,\mathrm{d}x}{\sqrt{x^2+x+1}}$；

(4) $\displaystyle\int \frac{(x+2)\,\mathrm{d}x}{\sqrt{5+x-x^2}}$。

**习题 11** @223

设 $n$ 次多项式 $p(x)=\sum\limits_{i=0}^{n}a_i x^i$，系数满足关系 $\sum\limits_{i=1}^{n}\dfrac{a_i}{(i-1)!}=0$，证明不定积分 $\displaystyle\int p\left(\frac{1}{x}\right)\mathrm{e}^x\,\mathrm{d}x$ 是初等函数。

### 6.3 有理函数的不定积分及其应用（p223–231）

**注 (有理函数与真分式化)** @223

初等函数的不定积分并非都是初等函数，如 $\int\frac{\sin x}{x}\mathrm{d}x$，$\int \mathrm{e}^{x^2}\mathrm{d}x$，$\int\frac{1}{\ln x}\mathrm{d}x$ 和 $\int\sqrt{1-k^2\sin^2x}\,\mathrm{d}x\ (0<k^2<1)$ 等，就无法用基本初等函数的有限次四则运算和复合来表达，俗称"积不出"（注意，这并不意味着这些被积函数没有原函数，学了定积分以后我们会知道，任何一个连续函数必存在原函数，只是上述不定积分不能用初等函数表示出来）。

形如 $\frac{p_m(x)}{q_n(x)}$ 的函数称为**有理函数**，这里 $p_m(x)$ 和 $q_n(x)$ 分别是 $m$ 次和 $n$ 次多项式。在本节中，我们将通过介绍求一般有理函数的不定积分的方法，证明这样的一个结论：有理函数的原函数一定是初等函数。

求有理函数的不定积分是我们在实际应用中经常遇到的问题。此外，对于求某些其他类型函数的不定积分，如无理函数、三角函数的不定积分问题，也可以通过适当的变换化成求有理函数的不定积分问题而得到解决。

在考虑有理函数的不定积分 $\int\frac{p_m(x)}{q_n(x)}\mathrm{d}x$ 时，我们总假定 $\frac{p_m(x)}{q_n(x)}$ 是真分式，即成立 $m<n$，因为不然的话，可以通过多项式的带余除法，使得

$$\frac{p_m(x)}{q_n(x)}=p_{m-n}(x)+\frac{r(x)}{q_n(x)},$$

其中 $p_{m-n}(x)$ 是 $m-n$ 次多项式，而 $r(x)$ 是次数不超过 $n-1$ 的多项式。这样就得到

$$\int\frac{p_m(x)}{q_n(x)}\mathrm{d}x=\int p_{m-n}(x)\,\mathrm{d}x+\int\frac{r(x)}{q_n(x)}\mathrm{d}x.$$

由于求 $\int p_{m-n}(x)\,\mathrm{d}x$ 非常容易，原问题就变为求一个真分式类型的有理函数的不定积分了。另外，为了讨论的方便，我们假定 $q_n(x)$ 的最高次项系数为 $1$。

由代数基本定理，分母多项式 $q_n(x)$ 在复数域上恰有 $n$ 个根。由于 $q_n(x)$ 是实多项式，因此它的根要么是实根，要么是成对出现的共轭复根。设它的全部实根为 $\alpha_1,\alpha_2,\cdots,\alpha_i$，其重数分别为 $m_1,m_2,\cdots,m_i$；全部复根为 $\beta_1\pm\mathrm{i}\gamma_1,\beta_2\pm\mathrm{i}\gamma_2,\cdots,\beta_j\pm\mathrm{i}\gamma_j$，其重数

**注 (分母在实数域上的因式分解)** @224

分别为 $n_1,n_2,\cdots,n_j$（$\sum\limits_{k=1}^{i}m_k+2\sum\limits_{k=1}^{j}n_k=n$），记 $\xi_k=-\beta_k$，$\eta_k^2=\beta_k^2+\gamma_k^2$（$\xi_k^2<\eta_k^2$），则在实数域上可将 $q_n(x)$ 因式分解为

$$q_n(x)=\prod_{k=1}^{i}(x-\alpha_k)^{m_k}\cdot\prod_{k=1}^{j}(x^2+2\xi_kx+\eta_k^2)^{n_k}.$$

求有理函数的不定积分 $\int\frac{p_m(x)}{q_n(x)}\mathrm{d}x$ 的关键，是将有理函数 $\frac{p_m(x)}{q_n(x)}$ 分解成简单分式之和，再分别求简单分式的不定积分。

**定理 6.3.1 (实根对应的部分分式)** @224

设有理函数 $\frac{p(x)}{q(x)}$ 是真分式，多项式 $q(x)$ 有 $k$ 重实根 $\alpha$，即 $q(x)=(x-\alpha)^kq_1(x)$，$q_1(\alpha)\neq 0$。则存在实数 $\lambda$ 与多项式 $p_1(x)$，$p_1(x)$ 的次数低于 $(x-\alpha)^{k-1}q_1(x)$ 的次数，成立

$$\frac{p(x)}{q(x)}=\frac{\lambda}{(x-\alpha)^k}+\frac{p_1(x)}{(x-\alpha)^{k-1}q_1(x)}.$$

**定理 6.3.2 (共轭复根对应的部分分式)** @224

设有理函数 $\frac{p(x)}{q(x)}$ 是真分式，多项式 $q(x)$ 有 $l$ 重共轭复根 $\beta\pm\mathrm{i}\gamma$，即 $q(x)=(x^2+2\xi x+\eta^2)^lq^*(x)$，$q^*(\beta\pm\mathrm{i}\gamma)\neq 0$，其中 $\xi=-\beta$，$\eta^2=\beta^2+\gamma^2$（$\xi^2<\eta^2$）。则存在实数 $\mu,\nu$ 和多项式 $p^*(x)$，$p^*(x)$ 的次数低于 $(x^2+2\xi x+\eta^2)^{l-1}q^*(x)$ 的次数，成立

$$\frac{p(x)}{q(x)}=\frac{\mu x+\nu}{(x^2+2\xi x+\eta^2)^l}+\frac{p^*(x)}{(x^2+2\xi x+\eta^2)^{l-1}q^*(x)}.$$

**注 (简单分式分解的一般形式)** @225

重复应用定理 6.3.1 与定理 6.3.2，可将有理函数

$$\frac{p_m(x)}{q_n(x)}=\frac{p_m(x)}{\prod\limits_{k=1}^{i}(x-\alpha_k)^{m_k}\cdot\prod\limits_{k=1}^{j}(x^2+2\xi_kx+\eta_k^2)^{n_k}}$$

分解成简单分式之和。分解的规律是，若 $q_n(x)$ 含有因子 $(x-\alpha_k)^{m_k}$，则在和式中就有项

$$\frac{\lambda_{k1}}{x-\alpha_k},\ \frac{\lambda_{k2}}{(x-\alpha_k)^2},\ \cdots,\ \frac{\lambda_{km_k}}{(x-\alpha_k)^{m_k}};$$

若 $q_n(x)$ 含有因子 $(x^2+2\xi_kx+\eta_k^2)^{n_k}$，则在和式中就有项

$$\frac{\mu_{k1}x+\nu_{k1}}{x^2+2\xi_kx+\eta_k^2},\ \frac{\mu_{k2}x+\nu_{k2}}{(x^2+2\xi_kx+\eta_k^2)^2},\ \cdots,\ \frac{\mu_{kn_k}x+\nu_{kn_k}}{(x^2+2\xi_kx+\eta_k^2)^{n_k}},$$

即

$$\frac{p_m(x)}{q_n(x)}=\sum_{k=1}^{i}\sum_{r=1}^{m_k}\frac{\lambda_{kr}}{(x-\alpha_k)^r}+\sum_{k=1}^{j}\sum_{r=1}^{n_k}\frac{\mu_{kr}x+\nu_{kr}}{(x^2+2\xi_kx+\eta_k^2)^r},$$

其中 $\lambda_{kr},\mu_{kr},\nu_{kr}$ 可以用待定系数法具体算出来。

由不定积分的线性性质，即知

$$\int\frac{p_m(x)}{q_n(x)}\mathrm{d}x=\sum_{k=1}^{i}\sum_{r=1}^{m_k}\lambda_{kr}\int\frac{\mathrm{d}x}{(x-\alpha_k)^r}+\sum_{k=1}^{j}\sum_{r=1}^{n_k}\int\frac{\mu_{kr}x+\nu_{kr}}{(x^2+2\xi_kx+\eta_k^2)^r}\mathrm{d}x.$$

它所涉及的不定积分只有两种类型。

**注 (两类基本积分与递推公式)** @225

（1）$\int\frac{\mathrm{d}x}{(x-\alpha)^n}\ (n\geq 1)$。在例 6.2.1，我们已经得到

$$\int\frac{\mathrm{d}x}{(x-\alpha)^n}=\begin{cases}\ln|x-\alpha|+C, & n=1,\\[4pt] -\dfrac{1}{n-1}\cdot\dfrac{1}{(x-\alpha)^{n-1}}+C, & n\geq 2.\end{cases}$$

（2）$\int\frac{\mu x+\nu}{(x^2+2\xi x+\eta^2)^n}\mathrm{d}x\ (n\geq 1,\ \xi^2<\eta^2)$。首先，将原式化成

$$\int\frac{\mu x+\nu}{(x^2+2\xi x+\eta^2)^n}\mathrm{d}x=\frac{\mu}{2}\int\frac{2x+2\xi}{(x^2+2\xi x+\eta^2)^n}\mathrm{d}x+(\nu-\mu\xi)\int\frac{\mathrm{d}x}{(x^2+2\xi x+\eta^2)^n}.$$

等号右端第一项中的积分可利用第一类换元积分法，

$$\int\frac{2x+2\xi}{(x^2+2\xi x+\eta^2)^n}\mathrm{d}x=\int\frac{\mathrm{d}(x^2+2\xi x+\eta^2)}{(x^2+2\xi x+\eta^2)^n}=\begin{cases}\ln|x^2+2\xi x+\eta^2|+C, & n=1,\\[4pt] -\dfrac{1}{n-1}\cdot\dfrac{1}{(x^2+2\xi x+\eta^2)^{n-1}}+C, & n\geq 2.\end{cases}$$

等号右端第二项中的积分可配成

$$\int\frac{\mathrm{d}x}{(x^2+2\xi x+\eta^2)^n}=\int\frac{\mathrm{d}(x+\xi)}{\left[(x+\xi)^2+(\eta^2-\xi^2)\right]^n},$$

再应用例 6.2.18 的结果，即得到 $I_n=\int\frac{\mathrm{d}x}{(x^2+2\xi x+\eta^2)^n}$ 的递推表达式

$$I_n=\frac{1}{2(\eta^2-\xi^2)(n-1)}\left[(2n-3)I_{n-1}+\frac{x+\xi}{(x^2+2\xi x+\eta^2)^{n-1}}\right],\quad n\geq 2,$$

$$I_1=\frac{1}{\sqrt{\eta^2-\xi^2}}\arctan\frac{x+\xi}{\sqrt{\eta^2-\xi^2}}+C.$$

特别地，

$$I_2=\frac{1}{2\left(\sqrt{\eta^2-\xi^2}\right)^3}\arctan\frac{x+\xi}{\sqrt{\eta^2-\xi^2}}+\frac{1}{2(\eta^2-\xi^2)}\cdot\frac{x+\xi}{x^2+2\xi x+\eta^2}.$$

至此，在理论上，求有理函数的不定积分问题已经圆满地得到了解决，并且上面的结果也告诉我们，有理函数的原函数一定是初等函数。

**例 6.3.1 (分解为简单分式)** @226

求 $\displaystyle\int\frac{4x^3-13x^2+3x+8}{(x+1)(x-2)(x-1)^2}\mathrm{d}x$。

解　先将被积函数分解成简单分式之和。设

$$\frac{4x^3-13x^2+3x+8}{(x+1)(x-2)(x-1)^2}=\frac{A}{x+1}+\frac{B}{x-2}+\frac{C}{x-1}+\frac{D}{(x-1)^2},$$

将右边通分后，两边的分子应该相等，所以

$$4x^3-13x^2+3x+8=A(x-2)(x-1)^2+B(x+1)(x-1)^2+C(x+1)(x-2)(x-1)+D(x+1)(x-2).$$

令 $x=-1$，得到 $A=1$；令 $x=2$，得到 $B=-2$；令 $x=1$，得到 $D=-1$；两边求导后再令 $x=1$，得到 $C=5$（或者比较 $x^3$ 的系数，$C=4-A-B=5$），于是

$$\begin{aligned}\int\frac{4x^3-13x^2+3x+8}{(x+1)(x-2)(x-1)^2}\mathrm{d}x&=\int\left[\frac{1}{x+1}-\frac{2}{x-2}+\frac{5}{x-1}-\frac{1}{(x-1)^2}\right]\mathrm{d}x\\&=\ln\left|\frac{(x+1)(x-1)^5}{(x-2)^2}\right|+\frac{1}{x-1}+C.\end{aligned}$$

请注意，除非万不得已，要尽量避免将右式全部展开后与左边比较系数，建立线性方程组再去求解的烦琐方法。

**例 6.3.2 (含共轭复根因子)** @226

求 $\displaystyle\int\frac{x^4+x^3+3x^2-1}{(x^2+1)^2(x-1)}\mathrm{d}x$。

解　设

$$\frac{x^4+x^3+3x^2-1}{(x^2+1)^2(x-1)}=\frac{A}{x-1}+\frac{Bx+C}{x^2+1}+\frac{Dx+E}{(x^2+1)^2},$$

则

$$x^4+x^3+3x^2-1=A(x^2+1)^2+(Bx+C)(x-1)(x^2+1)+(Dx+E)(x-1).$$

令 $x=1$，得到 $A=1$；比较 $x^4$ 的系数，得到 $B=1-A=0$；比较 $x^3$ 的系数，右边只有一项 $Cx^3$，由此得到 $C=1$；令 $x^2=-1$ 即 $x=\mathrm{i}=\sqrt{-1}$（这也是可以的），得到

$$-3-\mathrm{i}=(-D-E)+(E-D)\mathrm{i},$$

再令它们的实部和虚部分别相等，得到 $D=2$ 和 $E=1$。（或令 $x=0$ 得 $E=1$，再令 $x=2$ 即得 $D=2$。）于是

$$\begin{aligned}\int\frac{x^4+x^3+3x^2-1}{(x^2+1)^2(x-1)}\mathrm{d}x&=\int\left[\frac{1}{x-1}+\frac{1}{x^2+1}+\frac{2x+1}{(x^2+1)^2}\right]\mathrm{d}x\\&=\ln|x-1|+\arctan x+\int\frac{\mathrm{d}(x^2+1)}{(x^2+1)^2}+\int\frac{\mathrm{d}x}{(x^2+1)^2}\\&=\ln|x-1|+\frac{3}{2}\arctan x-\frac{1}{x^2+1}+\frac{x}{2(x^2+1)}+C.\end{aligned}$$

**注 (可化为有理函数积分的根式代换)** @227

前面已经说了，有些函数的不定积分可以通过适当的变换化成有理函数的不定积分，我们在此仅举两方面的例子。

1. $R\left(x,\sqrt[n]{\frac{\xi x+\eta}{\mu x+\nu}}\right)$ 类的不定积分。这里 $R(u,v)$ 表示两个变量 $u,v$ 的有理函数（即分子和分母都是关于 $u,v$ 的二元多项式）。

对 $R\left(x,\sqrt[n]{\frac{\xi x+\eta}{\mu x+\nu}}\right)$ 作变量代换 $\sqrt[n]{\frac{\xi x+\eta}{\mu x+\nu}}=t$，则 $x=\varphi(t)=\frac{-\nu t^n+\eta}{\mu t^n-\xi}$。由于有理函数与有理函数的复合仍为有理函数，有理函数的导数也是有理函数，因此

$$\int R\left(x,\sqrt[n]{\frac{\xi x+\eta}{\mu x+\nu}}\right)\mathrm{d}x=\int R\left(\frac{-\nu t^n+\eta}{\mu t^n-\xi},t\right)\varphi'(t)\,\mathrm{d}t,$$

上式右端的被积函数是一个关于变量 $t$ 的有理函数，用前面讲过的方法就可以将它求出来。

$R\left(x,\sqrt[n]{\frac{\xi x+\eta}{\mu x+\nu}}\right)$ 类型不定积分的最常见的简单情况是 $\mu=0$，这时被积函数变成了 $R\left(x,\sqrt[n]{\xi x+\eta}\right)$。

**例 6.3.3 (一次根式代换)** @227

求 $\displaystyle\int\frac{x\,\mathrm{d}x}{\sqrt{4x-3}}$。

解　令 $\sqrt{4x-3}=t$，则 $x=\frac{1}{4}(t^2+3)$，$\mathrm{d}x=\frac{t}{2}\mathrm{d}t$，所以

$$\int\frac{x\,\mathrm{d}x}{\sqrt{4x-3}}=\frac{1}{8}\int(t^2+3)\,\mathrm{d}t=\frac{t^3}{24}+\frac{3t}{8}+C=\frac{\sqrt{4x-3}}{12}(2x+3)+C.$$

**例 6.3.4 (同时消去多个根号)** @227

求 $\displaystyle\int\frac{\mathrm{d}x}{x\left(\sqrt[3]{x}-\sqrt{x}\right)}$。

解　为了同时去掉 $\sqrt[3]{x}$ 和 $\sqrt{x}$ 中的根号，令 $x=t^6$，于是 $\mathrm{d}x=6t^5\mathrm{d}t$，所以

$$\int\frac{\mathrm{d}x}{x\left(\sqrt[3]{x}-\sqrt{x}\right)}=6\int\frac{\mathrm{d}t}{t^3(1-t)}=6\int\left(\frac{1}{t}+\frac{1}{t^2}+\frac{1}{t^3}-\frac{1}{t-1}\right)\mathrm{d}t=6\left(\ln\left|\frac{\sqrt[6]{x}}{\sqrt[6]{x}-1}\right|-\frac{1}{\sqrt[6]{x}}-\frac{1}{2\sqrt[3]{x}}\right)+C.$$

**例 6.3.5 (分式根式代换)** @227

求 $\displaystyle\int\frac{\sqrt{1+x}}{x\sqrt{1-x}}\mathrm{d}x$。

解　令 $\sqrt{\frac{1+x}{1-x}}=t$，则 $x=\frac{t^2-1}{t^2+1}$，$\mathrm{d}x=\frac{4t}{(t^2+1)^2}\mathrm{d}t$，所以

$$\int\frac{\sqrt{1+x}}{x\sqrt{1-x}}\mathrm{d}x=4\int\frac{t^2\,\mathrm{d}t}{(t^2-1)(t^2+1)}$$

$$\begin{aligned}&=\int\left(\frac{1}{t-1}-\frac{1}{t+1}+\frac{2}{t^2+1}\right)\mathrm{d}t=\ln\left|\frac{t-1}{t+1}\right|+2\arctan t+C\\&=\ln\left|\frac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}\right|+2\arctan\sqrt{\frac{1+x}{1-x}}+C.\end{aligned}$$

**例 6.3.6 (两项根式之积的代换)** @228

求 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{(x-1)^2(x+1)^4}}$。

解　将 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{(x-1)^2(x+1)^4}}$ 化为等价形式 $\displaystyle\int\frac{1}{(x+1)^2}\cdot\sqrt[3]{\frac{(x+1)^2}{(x-1)^2}}\mathrm{d}x$，令 $\sqrt[3]{\frac{x+1}{x-1}}=t$，则 $\frac{x+1}{x-1}=t^3$，$x=\frac{t^3+1}{t^3-1}$，$\frac{1}{x+1}=\frac{t^3-1}{2t^3}$，$\mathrm{d}x=\frac{-6t^2}{(t^3-1)^2}\mathrm{d}t$。于是

$$\int\frac{\mathrm{d}x}{\sqrt[3]{(x-1)^2(x+1)^4}}=-\frac{3}{2}\int\frac{1}{t^2}\mathrm{d}t=\frac{3}{2t}+C=\frac{3}{2}\sqrt[3]{\frac{x-1}{x+1}}+C.$$

**注 (三角函数有理式的万能代换)** @228

2. $R(\sin x,\cos x)$ 类的不定积分，这里 $R(u,v)$ 的意义与上面相同。

由于 $\tan x,\cot x,\sec x$ 和 $\csc x$ 都是 $\sin x$ 和 $\cos x$ 的有理函数，所以凡是三角函数的有理函数都可以化成 $\sin x$ 和 $\cos x$ 的有理函数，因此我们只要研究如何去求形如

$$\int R(\sin x,\cos x)\,\mathrm{d}x$$

的不定积分就可以了。

用三角函数的万能公式 $\tan\frac{x}{2}=t$ 作代换，则

$$\sin x=2\sin\frac{x}{2}\cos\frac{x}{2}=\frac{2t}{1+t^2};\quad \cos x=\cos^2\frac{x}{2}-\sin^2\frac{x}{2}=\frac{1-t^2}{1+t^2};\quad \mathrm{d}x=\mathrm{d}(2\arctan t)=\frac{2\,\mathrm{d}t}{1+t^2}.$$

于是，原式化成了求有理函数

$$\int R(\sin x,\cos x)\,\mathrm{d}x=\int R\left(\frac{2t}{1+t^2},\frac{1-t^2}{1+t^2}\right)\frac{2}{1+t^2}\mathrm{d}t$$

的不定积分，同样可以用前面讲过的方法将它求出来。

**例 6.3.7 (万能代换)** @228

求 $\displaystyle\int\frac{\mathrm{d}x}{4+4\sin x+\cos x}$。

解　作代换 $\tan\frac{x}{2}=t$，则

$$\int\frac{\mathrm{d}x}{4+4\sin x+\cos x}=\int\frac{\dfrac{2}{1+t^2}\mathrm{d}t}{4+4\cdot\dfrac{2t}{1+t^2}+\dfrac{1-t^2}{1+t^2}}=2\int\frac{\mathrm{d}t}{3t^2+8t+5}=2\int\frac{\mathrm{d}t}{(3t+5)(t+1)}$$

$$\begin{aligned}&=\int\left[\frac{1}{t+1}-\frac{3}{3t+5}\right]\mathrm{d}t=\ln|t+1|-\ln|3t+5|+C\\&=\ln\left|\tan\frac{x}{2}+1\right|-\ln\left|3\tan\frac{x}{2}+5\right|+C.\end{aligned}$$

**例 6.3.8 (万能公式与其他方法的比较)** @229

求 $\displaystyle\int\frac{\cot x\,\mathrm{d}x}{1+\sin x}$。

解　用万能公式，作代换 $\tan\frac{x}{2}=t$，则 $\cot x=\frac{\cos x}{\sin x}=\frac{1-t^2}{2t}$，

$$\int\frac{\cot x\,\mathrm{d}x}{1+\sin x}=\int\frac{\dfrac{1-t^2}{2t}\cdot\dfrac{2}{1+t^2}\mathrm{d}t}{1+\dfrac{2t}{1+t^2}}=\int\frac{1-t^2}{t^3+2t^2+t}\mathrm{d}t.$$

将右端分解为简单分式的和式，得

$$\int\frac{\cot x\,\mathrm{d}x}{1+\sin x}=\int\left[\frac{1}{t}-\frac{2}{t+1}\right]\mathrm{d}t=\ln\left|\frac{\tan\dfrac{x}{2}}{\left(\tan\dfrac{x}{2}+1\right)^2}\right|+C.$$

事实上，可以利用三角关系式和换元积分法，

$$\int\frac{\cot x\,\mathrm{d}x}{1+\sin x}=\int\frac{\cos x\,\mathrm{d}x}{\sin x(1+\sin x)}=\int\left[\frac{1}{\sin x}-\frac{1}{1+\sin x}\right]\mathrm{d}(\sin x)=\ln\left|\frac{\sin x}{1+\sin x}\right|+C.$$

计算过程简洁，结果更为简明（请读者验证，两种方法算出的解 $\ln\left|\frac{\tan\dfrac{x}{2}}{\left(\tan\dfrac{x}{2}+1\right)^2}\right|$ 与 $\ln\left|\frac{\sin x}{1+\sin x}\right|$ 只相差一个常数）。

因此，在求三角函数有理式的不定积分时，不要滥用万能公式。

#### 习题（p229–231）

**习题 1** @229

求下列不定积分：

(1) $\displaystyle\int \frac{\mathrm{d}x}{(x-1)(x+1)^2}$；

(2) $\displaystyle\int \frac{(2x+3)\,\mathrm{d}x}{(x^2-1)(x^2+1)}$；

(3) $\displaystyle\int \frac{x\,\mathrm{d}x}{(x+1)(x+2)^2(x+3)^3}$；

(4) $\displaystyle\int \frac{\mathrm{d}x}{(x^2+4x+4)(x^2+4x+5)^2}$；

(5) $\displaystyle\int \frac{3}{x^3+1}\,\mathrm{d}x$；

(6) $\displaystyle\int \frac{\mathrm{d}x}{x^4+x^2+1}$；

(7) $\displaystyle\int \frac{x^4+5x+4}{x^2+5x+4}\,\mathrm{d}x$；

(8) $\displaystyle\int \frac{x^3+1}{x^3+5x-6}\,\mathrm{d}x$；

(9) $\displaystyle\int \frac{x^2}{1-x^4}\,\mathrm{d}x$；

(10) $\displaystyle\int \frac{\mathrm{d}x}{x^4+1}$；

(11) $\displaystyle\int \frac{\mathrm{d}x}{(x^2+1)(x^2+x+1)}$；

(12) $\displaystyle\int \frac{x^2+1}{x(x^3-1)}\,\mathrm{d}x$；

(13) $\displaystyle\int \frac{x^2+2}{(x^2+x+1)^2}\,\mathrm{d}x$；

(14) $\displaystyle\int \frac{1-x^7}{x(1+x^7)}\,\mathrm{d}x$；

(15) $\displaystyle\int \frac{x^9}{(x^{10}+2x^5+2)^2}\,\mathrm{d}x$；

(16) $\displaystyle\int \frac{x^{3n-1}}{(x^{2n}+1)^2}\,\mathrm{d}x$。

**习题 2** @230

在什么条件下，$f(x)=\dfrac{ax^2+bx+c}{x(x+1)^2}$ 的原函数仍是有理函数？

**习题 3** @230

设 $p_n(x)$ 是一个 $n$ 次多项式，求$$\int \frac{p_n(x)}{(x-a)^{n+1}}\,\mathrm{d}x.$$

**习题 4** @230

求下列不定积分：

(1) $\displaystyle\int \frac{x}{\sqrt{2+4x}}\,\mathrm{d}x$；

(2) $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{(x-a)(b-x)}}$；

(3) $\displaystyle\int \frac{x^2}{\sqrt{1+x-x^2}}\,\mathrm{d}x$；

(4) $\displaystyle\int \frac{x^2+1}{x\sqrt{x^4+1}}\,\mathrm{d}x$；

(5) $\displaystyle\int \frac{\sqrt{x+1}-\sqrt{x-1}}{\sqrt{x+1}+\sqrt{x-1}}\,\mathrm{d}x$；

(6) $\displaystyle\int \sqrt{\frac{x+1}{x-1}}\,\mathrm{d}x$；

(7) $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{x(1+x)}}$；

(8) $\displaystyle\int \frac{\mathrm{d}x}{x^4\sqrt{1+x^2}}$；

(9) $\displaystyle\int \frac{\mathrm{d}x}{\sqrt{x}+\sqrt[4]{x}}$；

(10) $\displaystyle\int \sqrt[3]{\frac{(x-4)^2}{(x+1)^8}}\,\mathrm{d}x$；

(11) $\displaystyle\int \frac{\mathrm{d}x}{\sqrt[3]{(x-2)(x+1)^2}}$；

(12) $\displaystyle\int \frac{\mathrm{d}x}{x\sqrt[4]{1+x^4}}$。

**习题 5** @230

设 $R(u,v,w)$ 是 $u,v,w$ 的有理函数，给出$$\int R(x,\sqrt{a+x},\sqrt{b+x})\,\mathrm{d}x$$的求法。

**习题 6** @230

求下列不定积分：

(1) $\displaystyle\int \frac{\mathrm{d}x}{4+5\cos x}$；

(2) $\displaystyle\int \frac{\mathrm{d}x}{2+\sin x}$；

(3) $\displaystyle\int \frac{\mathrm{d}x}{3+\sin^2 x}$；

(4) $\displaystyle\int \frac{\mathrm{d}x}{1+\sin x+\cos x}$；

(5) $\displaystyle\int \frac{\mathrm{d}x}{2\sin x-\cos x+5}$；

(6) $\displaystyle\int \frac{\mathrm{d}x}{(2+\cos x)\sin x}$；

(7) $\displaystyle\int \frac{\mathrm{d}x}{\tan x+\sin x}$；

(8) $\displaystyle\int \frac{\mathrm{d}x}{\sin(x+a)\cos(x+b)}$；

(9) $\displaystyle\int \tan x\tan(x+a)\,\mathrm{d}x$；

(10) $\displaystyle\int \frac{\sin x\cos x}{\sin x+\cos x}\,\mathrm{d}x$；

(11) $\displaystyle\int \frac{\mathrm{d}x}{\sin^2 x\cos^2 x}$；

(12) $\displaystyle\int \frac{\sin^2 x}{1+\sin^2 x}\,\mathrm{d}x$。

**习题 7** @231

求下列不定积分：

(1) $\displaystyle\int \frac{x\mathrm{e}^x}{(1+x)^2}\,\mathrm{d}x$；

(2) $\displaystyle\int \frac{\ln x}{(1+x^2)^{3/2}}\,\mathrm{d}x$；

(3) $\displaystyle\int \ln^2(x+\sqrt{1+x^2})\,\mathrm{d}x$；

(4) $\displaystyle\int \sqrt{x}\ln^2 x\,\mathrm{d}x$；

(5) $\displaystyle\int x^2\mathrm{e}^x\sin x\,\mathrm{d}x$；

(6) $\displaystyle\int \ln(1+x^2)\,\mathrm{d}x$；

(7) $\displaystyle\int \frac{x^2\arcsin x}{\sqrt{1-x^2}}\,\mathrm{d}x$；

(8) $\displaystyle\int \frac{1}{x\sqrt{x^2-2x-3}}\,\mathrm{d}x$；

(9) $\displaystyle\int \arctan\sqrt{x}\,\mathrm{d}x$；

(10) $\displaystyle\int \sqrt{x}\sin\sqrt{x}\,\mathrm{d}x$；

(11) $\displaystyle\int \frac{x+\sin x}{1+\cos x}\,\mathrm{d}x$；

(12) $\displaystyle\int \frac{\sqrt{1+\sin x}}{\cos x}\,\mathrm{d}x$；

(13) $\displaystyle\int \frac{\sin^2 x}{\cos^3 x}\,\mathrm{d}x$；

(14) $\displaystyle\int \mathrm{e}^{\sin x}\frac{x\cos^3 x-\sin x}{\cos^2 x}\,\mathrm{d}x$；

(15) $\displaystyle\int \frac{\mathrm{d}x}{\mathrm{e}^x-\mathrm{e}^{-x}}$；

(16) $\displaystyle\int \frac{\mathrm{d}x}{a^2\sin^2 x+b^2\cos^2 x}\quad(ab\neq 0)$；

(17) $\displaystyle\int \frac{\sqrt[3]{x}}{x(\sqrt{x}+\sqrt[3]{x})}\,\mathrm{d}x$；

(18) $\displaystyle\int x\ln\frac{1+x}{1-x}\,\mathrm{d}x$；

(19) $\displaystyle\int \sqrt{1-x^2}\arcsin x\,\mathrm{d}x$；

(20) $\displaystyle\int \frac{\mathrm{d}x}{(1+\mathrm{e}^x)^2}$。

## 第7章 定积分

### 7.1 定积分的概念和可积条件（p232–243）

**注 (定积分概念的导出背景)** @232

1609 年至 1619 年间，德国天文学家 Kepler 提出了著名的"行星运动三大定律"：

（1）行星在椭圆轨道上绕太阳运动，太阳在此椭圆的一个焦点上；

（2）从太阳到行星的向径在相等的时间内扫过相等的面积；

（3）行星绕太阳公转周期的平方与其椭圆轨道的半长轴的立方成正比。

这不仅是天文学上划时代的发现（Newton 正是在努力证明这些定律的过程中发现了万有引力，进而创立了现代天体力学），而且也是数学发展史上的重要里程碑。一方面，在古希腊的数学家们发现了圆锥曲线的性质之后的一千八百多年以来，人们从未想到过，这样的纯数学居然会有如此辉煌的实际应用价值。另一方面，为了论证第二定律，Kepler 将椭圆中被扫过的那部分图形分割成许多小的"扇形"，并近似地将它们看成一个个小的三角形，运用了一些出色的技巧对它们的面积之和求极限，成功地计算出了所扫过的面积（如图 7.1.1）。在其卓有成效的工作中，已包含了现代定积分思想的雏形。

其实，用分割、求和与求极限相结合的方法计算不规则几何图形面积的想法可以追溯到遥远的古希腊阿基米德的"穷竭法"。Kepler 之后的许多数学家在他的思想的启发下，对"穷竭法"作了重大的完善和发展工作，成为了定积分奠基的先驱者。

**注 (曲边三角形面积的计算)** @232

为了求出由两条直角边和一条抛物线 $y=x^2$ 所围成的所谓曲边三角形的面积，可以采用以下的做法（如图 7.1.2）：

用步长 $h=\dfrac{1}{n}$ 将 $[0,1]$ 分成 $n$ 个长度为 $h$ 的小区间，其分割点（称为分点）为$$x_i=ih,\qquad i=0,1,2,\cdots,n-1,n.$$先在每个小区间 $[x_{i-1},x_i]$ 上，构造以 $h$ 为底、以 $f(x_{i-1})=x_{i-1}^2$ 为高的小矩形，则所有这些小矩形的面积之和为$$S'_n=\sum_{i=1}^{n}h\cdot x_{i-1}^2=\frac{1}{n}\sum_{i=1}^{n}\left(\frac{i-1}{n}\right)^2=\frac{1}{n^3}\sum_{i=1}^{n}(i-1)^2;$$再在每个小区间 $[x_{i-1},x_i]$ 上，构造以 $h$ 为底、以 $f(x_i)=x_i^2$ 为高的小矩形，则所有这些小矩形的面积之和为$$S''_n=\sum_{i=1}^{n}h\cdot x_i^2=\frac{1}{n}\sum_{i=1}^{n}\left(\frac{i}{n}\right)^2=\frac{1}{n^3}\sum_{i=1}^{n}i^2.$$设曲边三角形的面积为 $S$，则有$$S'_n<S<S''_n.$$利用数学归纳法，容易证明$$\sum_{i=1}^{n}(i-1)^2=1^2+2^2+3^2+\cdots+(n-1)^2=\frac{n(n-1)(2n-1)}{6}$$与$$\sum_{i=1}^{n}i^2=1^2+2^2+3^2+\cdots+n^2=\frac{n(n+1)(2n+1)}{6},$$令 $n\to\infty$，得到$$\lim_{n\to\infty}S'_n=\lim_{n\to\infty}\frac{n(n-1)(2n-1)}{6n^3}=\frac{1}{3}$$与$$\lim_{n\to\infty}S''_n=\lim_{n\to\infty}\frac{n(n+1)(2n+1)}{6n^3}=\frac{1}{3}.$$由极限的夹逼性，可知曲边三角形的面积为$$S=\frac{1}{3}.$$

由此可以想到，如果在每个小区间 $[x_{i-1},x_i]$ 上任意取点 $\xi_i\in[x_{i-1},x_i]$，并构造以 $h$ 为底、以 $f(\xi_i)=\xi_i^2$ 为高的小矩形，则所有这些小矩形的面积之和为 $\dfrac{1}{n}\sum\limits_{i=1}^{n}\xi_i^2$，显然仍然有$$S'_n\leqslant\frac{1}{n}\sum_{i=1}^{n}\xi_i^2\leqslant S''_n,$$令 $n\to\infty$，由极限的夹逼性，得到 $\lim\limits_{n\to\infty}\dfrac{1}{n}\sum\limits_{i=1}^{n}\xi_i^2=\dfrac{1}{3}$，就是所求的曲边三角形的面积。

**注 (曲边梯形面积与变速直线运动的路程)** @234

利用上述思想，我们来求由连续曲线 $y=f(x)$（假设 $f(x)>0$），直线 $x=a$，$x=b$ 和 $x$ 轴围成的曲边梯形的面积（如图 7.1.3）：

在 $[a,b]$ 中取一系列的分点 $x_i$，作成一种划分$$P: a=x_0<x_1<x_2<\cdots<x_n=b,$$记小区间 $[x_{i-1},x_i]$ 的长度为$$\Delta x_i=x_i-x_{i-1},$$并在每个小区间上任意取一点 $\xi_i$，用底为 $\Delta x_i$、高为 $f(\xi_i)$ 的矩形面积近似代替小的曲边梯形的面积，那么这些小矩形面积之和$$\sum_{i=1}^{n}f(\xi_i)\Delta x_i$$就是整个大的曲边梯形的面积的近似。令 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta x_i)$，当 $\lambda\to 0$ 时，若极限$$\lim_{\lambda\to 0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i$$存在，那么这个极限显然就是所要求的曲边梯形的精确面积。

由于这块曲边梯形的面积是一个客观存在的常量，上述极限理所当然地应该与对 $[a,b]$ 所作的划分 $P$ 和对 $\xi_i$ 的取法无关。

以后人们又发现，在许多其他领域的研究中，也大量地遇到诸如此类的和式的极限问题。比如，求一个以速度 $v(t)$ 做变速运动的物体从时间 $t=T_1$ 到时间 $t=T_2$ 所走过的路程 $S$，可以先在时间段 $[T_1,T_2]$ 中取一系列的分点 $t_i$，作成划分$$P: T_1=t_0<t_1<t_2<\cdots<t_n=T_2,$$并在每个小区间 $[t_{i-1},t_i]$ 上随意取一点 $\xi_i$，只要时间间隔$$\Delta t_i=t_i-t_{i-1}$$充分小，$v(\xi_i)$ 就可以近似地看作是在 $[t_{i-1},t_i]$ 时间段中的平均速度，因此在这段时间中走过的路程近似地等于 $v(\xi_i)\Delta t_i$，于是整个路程就近似等于$$\sum_{i=1}^{n}v(\xi_i)\Delta t_i.$$若当 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta t_i)\to 0$ 时，极限$$\lim_{\lambda\to 0}\sum_{i=1}^{n}v(\xi_i)\Delta t_i$$存在，那么这个极限就是所要求的路程 $S$ 的精确值。

同样，由于路程 $S$ 也是一个客观存在的常量，上述极限显然也应该与对 $[T_1,T_2]$ 所作的划分 $P$ 和对 $\xi_i$ 的取法无关。

上面两个和式的极限的形式是完全相同的，可以从数学上统一地加以解决，这需要做两件事：

（1）对这类问题进行数学抽象，建立严格的理论基础；

（2）找到求这一类极限值的有效方法。

**定义 7.1.1 (Riemann 积分)** @235

设 $f(x)$ 是定义在 $[a,b]$ 上的有界函数。若要求对任意划分 $P$ 和任意 $\xi_i\in[x_{i-1},x_i]$，极限 $\lim\limits_{\lambda\to 0}\sum\limits_{i=1}^{n}f(\xi_i)\Delta x_i$ 都存在，则 $f(x)$ 必须是 $[a,b]$ 上的有界函数（证明留作习题）。为此，在定义函数的定积分时，我们首先要求函数是有界的。

设 $f(x)$ 是定义在 $[a,b]$ 上的有界函数，在 $[a,b]$ 上任意取分点 $\{x_i\}_{i=0}^{n}$，作成一种划分$$P: a=x_0<x_1<x_2<\cdots<x_n=b,$$并任意取点 $\xi_i\in[x_{i-1},x_i]$。记小区间 $[x_{i-1},x_i]$ 的长度为 $\Delta x_i=x_i-x_{i-1}$，并令 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta x_i)$，若当 $\lambda\to 0$ 时，极限$$\lim_{\lambda\to 0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i$$存在，且极限值既与划分 $P$ 无关，又与对 $\xi_i$ 的取法无关，则称 $f(x)$ 在 $[a,b]$ 上 **Riemann 可积**。和式$$S_n=\sum_{i=1}^{n}f(\xi_i)\Delta x_i$$称为 **Riemann 和**，其极限值 $I$ 称为 $f(x)$ 在 $[a,b]$ 上的**定积分**，记为$$I=\int_a^b f(x)\,\mathrm{d}x,$$这里 $a$ 和 $b$ 分别被称为积分的下限和上限。

在上面的定义中，要求 $a<b$。当 $a\geqslant b$ 时，我们规定$$\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x,$$并由此得到$$\int_a^a f(x)\,\mathrm{d}x=0.$$它们的几何意义是很明显的。

**注 (定积分的 $\varepsilon$-$\delta$ 表述)** @236

这一定义也可以用"$\varepsilon$-$\delta$ 语言"表述如下：

设有定数 $I$，对任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得对任意一种划分$$P: a=x_0<x_1<x_2<\cdots<x_n=b,$$和任意点 $\xi_i\in[x_{i-1},x_i]$，只要 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta x_i)<\delta$，便有$$\left|\sum_{i=1}^{n}f(\xi_i)\Delta x_i-I\right|<\varepsilon,$$则称 $f(x)$ 在 $[a,b]$ 上 Riemann 可积，称 $I$ 是 $f(x)$ 在 $[a,b]$ 上的定积分。

在不会发生混淆的情况下，一般就把 Riemann 可积简称为可积（以后我们会知道，还存在其他意义上的积分）。需要特别注意的是，"可积"要求 Riemann 和的极限值与划分 $P$ 以及 $\xi_i$ 的取法无关。

**例 7.1.1 (Dirichlet 函数的不可积性)** @236

讨论 Dirichlet 函数$$D(x)=\begin{cases}1, & x\ \text{为有理数},\\ 0, & x\ \text{为无理数}\end{cases}$$在 $[0,1]$ 上的可积性。

解：由于有理数和无理数在实数域上的稠密性，因此不管用什么样的划分 $P$ 对 $[0,1]$ 作分割，在每个小区间 $[x_{i-1},x_i]$ 中一定是既有有理数又有无理数。

于是，当将 $\xi_i$ 全部取为有理数时，$$\lim_{\lambda\to 0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i=\lim_{\lambda\to 0}\sum_{i=1}^{n}1\cdot\Delta x_i=1,$$当将 $\xi_i$ 全部取为无理数时，则有$$\lim_{\lambda\to 0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i=\lim_{\lambda\to 0}\sum_{i=1}^{n}0\cdot\Delta x_i=0.$$所以尽管两个和式的极限都存在，但极限不相同，所以 Dirichlet 函数在 Riemann 意义下是不可积的。

**注 (Darboux 和)** @236

从上面的例子知道，并不是所有的有界函数都是可积的，下面我们来导出 $f(x)$ 的可积条件。

记 $f(x)$ 在 $[a,b]$ 上的上确界和下确界分别为 $M$ 和 $m$，则有$$m\leqslant f(x)\leqslant M.$$另外，记 $f(x)$ 在 $[x_{i-1},x_i]$ 的上确界和下确界分别为 $M_i$ 和 $m_i$（$i=1,2,\cdots,n$），即$$M_i=\sup\{f(x)\mid x\in[x_{i-1},x_i]\}\ \text{和}\ m_i=\inf\{f(x)\mid x\in[x_{i-1},x_i]\},$$显然，它们与对 $[a,b]$ 所作的划分 $P$ 有关。

取定了划分 $P$ 后，定义和式$$\overline{S}(P)=\sum_{i=1}^{n}M_i\Delta x_i\quad\text{与}\quad\underline{S}(P)=\sum_{i=1}^{n}m_i\Delta x_i,$$它们分别被称为相应于划分 $P$ 的 **Darboux 大和**与 **Darboux 小和**（统称为 **Darboux 和**），那么显然有$$\underline{S}(P)\leqslant\sum_{i=1}^{n}f(\xi_i)\Delta x_i\leqslant\overline{S}(P).$$

从直观上容易看出（如图 7.1.4），如果对任意一种划分 $P$，当 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta x_i)\to 0$ 时，$\overline{S}(P)$（顶边为实线的矩形面积之和）和 $\underline{S}(P)$（顶边为虚线的矩形面积之和）的极限都存在并且相等，那么 $f(x)$ 是可积的，反之亦然。

**引理 7.1.1 (加细分点后大和不增、小和不减)** @237

若在原有划分中加入分点形成新的划分，则大和不增，小和不减。

**注 (Darboux 和集)** @237

以下记 $\overline{\mathbf{S}}$ 是一切可能的划分所得到的 Darboux 大和的集合，而 $\underline{\mathbf{S}}$ 是一切可能的划分所得到的 Darboux 小和的集合。

**引理 7.1.2 (Darboux 和的有界性与大小关系)** @237

对任意 $\overline{S}(P_1)\in\overline{\mathbf{S}}$ 和 $\underline{S}(P_2)\in\underline{\mathbf{S}}$，恒有$$m(b-a)\leqslant\underline{S}(P_2)\leqslant\overline{S}(P_1)\leqslant M(b-a).$$

**注 (Darboux 和集的确界)** @238

由引理 7.1.2，$\overline{\mathbf{S}}$ 和 $\underline{\mathbf{S}}$ 都是有界集合，因此分别有下确界和上确界。记 $\overline{\mathbf{S}}$ 的下确界为$$L=\inf\{\overline{S}(P)\mid \overline{S}(P)\in\overline{\mathbf{S}}\},$$$\underline{\mathbf{S}}$ 的上确界为$$l=\sup\{\underline{S}(P)\mid \underline{S}(P)\in\underline{\mathbf{S}}\},$$则对任意 $\overline{S}(P_1)\in\overline{\mathbf{S}}$ 和 $\underline{S}(P_2)\in\underline{\mathbf{S}}$，有$$\underline{S}(P_2)\leqslant l\leqslant L\leqslant\overline{S}(P_1).$$

下面我们来证明，当 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta x_i)\to 0$ 时，Darboux 大和与 Darboux 小和的极限确实存在，且分别等于它们各自的下确界和上确界。

**引理 7.1.3 (Darboux 定理)** @238

对任意在 $[a,b]$ 上有界的函数 $f(x)$，恒有$$\lim_{\lambda\to 0}\overline{S}(P)=L,\qquad \lim_{\lambda\to 0}\underline{S}(P)=l.$$

**定理 7.1.1 (可积的充要条件：Darboux 和极限相等)** @239

有界函数 $f(x)$ 在 $[a,b]$ 可积的充分必要条件是，对于任意划分 $P$，当 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta x_i)\to 0$ 时，Darboux 大和与 Darboux 小和的极限相等，即成立$$\lim_{\lambda\to 0}\overline{S}(P)=L=l=\lim_{\lambda\to 0}\underline{S}(P).$$

**定理 7.1.2 (可积的充要条件：振幅和趋于零)** @240

若记$$\omega_i=M_i-m_i$$为 $f(x)$ 在 $[x_{i-1},x_i]$ 上的**振幅**，则定理 7.1.1 也可以等价地表述为：

有界函数 $f(x)$ 在 $[a,b]$ 可积的充分必要条件是，对任意划分，当 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta x_i)\to 0$ 时，$$\lim_{\lambda\to 0}\sum_{i=1}^{n}\omega_i\Delta x_i=0.$$

定理 7.1.2 的几何意义是当分割无限细分时（即 $\lambda\to 0$），图 7.1.5 中的阴影部分的面积之和趋于零。

**推论 1 (闭区间上的连续函数必定可积)** @240

闭区间上的连续函数必定可积。

**推论 2 (闭区间上的单调函数必定可积)** @241

闭区间上的单调函数必定可积。

对于实际应用来说，定理 7.1.2 对于判别函数不可积可能更为方便一些。如对例 7.1.1 所述的 $[0,1]$ 上的 Dirichlet 函数，不管如何作分割，它在每个小区间 $[x_{i-1},x_i]$ 上的振幅恒有 $\omega_i=1$，于是，$$\lim_{\lambda\to 0}\sum_{i=1}^{n}\omega_i\Delta x_i=\lim_{\lambda\to 0}\sum_{i=1}^{n}\Delta x_i=1,$$所以 Dirichlet 函数不是 Riemann 可积的。

但是，要通过"对任意划分都有 $\sum\limits_{i=1}^{n}\omega_i\Delta x_i\to 0\ (\lambda\to 0)$"来证明函数可积，一般说来是很困难的，下面我们给出一个更易于判断的条件。

让我们回顾一下 Darboux 定理。仔细分析其证明过程可以知道，它实际上证明了：对任意给定的 $\varepsilon>0$，只要有一个划分 $P'$，使得$$0\leqslant\overline{S}(P')-L<\frac{\varepsilon}{2}\qquad\left(\text{或}\ 0\leqslant l-\underline{S}(P')<\frac{\varepsilon}{2}\right),$$那么就一定存在某个 $\delta>0$，对满足 $\lambda=\max\limits_{1\leqslant i\leqslant n}(\Delta x_i)<\delta$ 的任意一种划分 $P$，必有$$0\leqslant\overline{S}(P)-L<\varepsilon\qquad\left(\text{或}\ 0\leqslant l-\underline{S}(P)<\varepsilon\right).$$利用这一思想，即可推出如下结论。

**定理 7.1.3 (可积的充要条件：存在振幅和任意小的划分)** @241

有界函数 $f(x)$ 在 $[a,b]$ 可积的充分必要条件是，对任意给定的 $\varepsilon>0$，存在着一种划分，使得相应的振幅满足$$\sum_{i=1}^{n}\omega_i\Delta x_i<\varepsilon.$$

（证明留给读者。）

**推论 3 (只有有限个不连续点的有界函数必定可积)** @241

闭区间上只有有限个不连续点的有界函数必定可积。

**注 (振幅最大值不趋于零时仍可积)** @242

显然，若对任意划分，一个函数在小区间上的振幅的最大值 $\max(\omega_i)$ 随着 $\lambda\to 0$ 而趋于零，那它当然就是可积函数。但定理 7.1.2 同时也启发我们，若一个函数虽然它的振幅的最大值 $\max(\omega_i)$ 并不随 $\lambda\to 0$ 而趋于零，但却可以使振幅不趋于零的小区间的长度之和任意的小，这个函数仍然是 Riemann 可积的。

**例 7.1.2 (Riemann 函数的可积性)** @242

证明 Riemann 函数$$R(x)=\begin{cases}\dfrac{1}{p}, & x=\dfrac{q}{p}\ (p\in\mathbf{N}^{+},\ q\in\mathbf{Z}-\{0\},\ p,q\ \text{互质}),\\[2mm] 1, & x=0,\\[1mm] 0, & x\ \text{为无理数}\end{cases}$$在 $[0,1]$ 上可积。

解：由 Riemann 函数的性质，对任意给定的 $0<\varepsilon<2$，在 $[0,1]$ 上使得 $R(x)>\dfrac{\varepsilon}{2}$ 的点至多只有有限个，不妨设是 $k$ 个，记为 $0=p'_1<p'_2<\cdots<p'_k=1$。

作 $[0,1]$ 的划分$$0=x_0<x_1<x_2<\cdots<x_{2k-1}=1,$$使得满足$$p'_1\in[x_0,x_1),\quad x_1-x_0<\frac{\varepsilon}{2k},$$$$p'_2\in(x_2,x_3),\quad x_3-x_2<\frac{\varepsilon}{2k},$$$$\cdots\cdots$$$$p'_{k-1}\in(x_{2k-4},x_{2k-3}),\quad x_{2k-3}-x_{2k-4}<\frac{\varepsilon}{2k},$$$$p'_k\in(x_{2k-2},x_{2k-1}],\quad x_{2k-1}-x_{2k-2}<\frac{\varepsilon}{2k},$$图 7.1.6 表示的是 $k=3$ 的情况。

由于$$\sum_{i=1}^{2k-1}\omega_i\Delta x_i=\sum_{j=0}^{k-1}\omega_{2j+1}\Delta x_{2j+1}+\sum_{j=1}^{k-1}\omega_{2j}\Delta x_{2j},$$而在右边的第一个和式中，有 $\Delta x_{2j+1}<\dfrac{\varepsilon}{2k}$ 且 $\omega_{2j+1}\leqslant 1$；在第二个和式中，有 $\omega_{2j}\leqslant\dfrac{\varepsilon}{2}$ 且 $\sum\limits_{j=1}^{k-1}\Delta x_{2j}<1$，因此得到$$\sum_{i=1}^{n}\omega_i\Delta x_i<k\cdot\frac{\varepsilon}{2k}+\frac{\varepsilon}{2}=\varepsilon.$$由定理 7.1.3，Riemann 函数可积。

#### 习题（p243–244）

**习题 1** @243

用定义计算下列定积分：

（1）$\int_0^1(ax+b)\,\mathrm{d}x$；　（2）$\int_0^1 a^x\,\mathrm{d}x\ (a>0)$。

**习题 2** @243

证明：若对 $[a,b]$ 的任意划分和任意 $\xi_i\in[x_{i-1},x_i]$，极限 $\lim\limits_{\lambda\to 0}\sum\limits_{i=1}^{n}f(\xi_i)\Delta x_i$ 都存在，则 $f(x)$ 必是 $[a,b]$ 上的有界函数。

**习题 3** @243

证明 Darboux 定理的后半部分：对任意有界函数 $f(x)$，恒有$$\lim_{\lambda\to 0}\underline{S}(P)=l.$$

**习题 4** @243

证明定理 7.1.3。

**习题 5** @243

讨论下列函数在 $[0,1]$ 的可积性：

（1）$f(x)=\begin{cases}\dfrac{1}{x}-\left[\dfrac{1}{x}\right],&x\neq 0,\\[10pt]0,&x=0;\end{cases}$

（2）$f(x)=\begin{cases}-1,&x\text{ 为有理数},\\1,&x\text{ 为无理数};\end{cases}$

（3）$f(x)=\begin{cases}0,&x\text{ 为有理数},\\x,&x\text{ 为无理数};\end{cases}$

（4）$f(x)=\begin{cases}\operatorname{sgn}\left(\sin\dfrac{\pi}{x}\right),&x\neq 0,\\[10pt]0,&x=0.\end{cases}$

**习题 6** @243

设 $f(x)$ 在 $[a,b]$ 上可积，且在 $[a,b]$ 上满足 $|f(x)|\geqslant m>0$（$m$ 为常数），证明 $\dfrac{1}{f(x)}$ 在 $[a,b]$ 上也可积。

**习题 7** @243

设有界函数 $f(x)$ 在 $[a,b]$ 上的不连续点为 $\{x_n\}_{n=1}^{\infty}$，且 $\lim\limits_{n\to\infty}x_n$ 存在，证明 $f(x)$ 在 $[a,b]$ 上可积。

**习题 8** @243

设 $f(x)$ 是区间 $[a,b]$ 上的有界函数。证明：$f(x)$ 在 $[a,b]$ 上可积的充分必要条件是对任意给定的 $\varepsilon>0$ 与 $\sigma>0$，存在划分 $P$，使得振幅 $\omega_i\geqslant\varepsilon$ 的那些小区间 $[x_{i-1},x_i]$ 的长度之和 $\sum\limits_{\omega_i\geqslant\varepsilon}\Delta x_i<\sigma$（即振幅不能任意小的那些小区间的长度之和可以任意小）。

**习题 9** @244

设 $f(x)$ 在 $[a,b]$ 上可积，$A\leqslant f(x)\leqslant B$，$g(u)$ 在 $[A,B]$ 上连续，证明复合函数 $g(f(x))$ 在 $[a,b]$ 上可积。

### 7.2 定积分的基本性质（p244–250）

**命题 7.2.1 (线性性质)** @244

设 $f(x)$ 和 $g(x)$ 都在 $[a,b]$ 上可积，$k_1$ 和 $k_2$ 是常数，则函数 $k_1f(x)+k_2g(x)$ 在 $[a,b]$ 上也可积，且成立$$\int_a^b\left[k_1f(x)+k_2g(x)\right]\mathrm{d}x=k_1\int_a^b f(x)\,\mathrm{d}x+k_2\int_a^b g(x)\,\mathrm{d}x.$$

**推论 (有限个点上改变函数值)** @244

若 $f(x)$ 在 $[a,b]$ 上可积，而 $g(x)$ 只在有限个点上与 $f(x)$ 的取值不相同，则 $g(x)$ 在 $[a,b]$ 上也可积，并且有$$\int_a^b f(x)\,\mathrm{d}x=\int_a^b g(x)\,\mathrm{d}x.$$

也就是说，若在有限个点上改变一个可积函数的函数值，并不影响其可积性和积分值。

**命题 7.2.2 (乘积可积性)** @244

设 $f(x)$ 和 $g(x)$ 都在 $[a,b]$ 上可积，则 $f(x)\cdot g(x)$ 在 $[a,b]$ 上也可积。

**注 (乘积的积分不等于积分的乘积)** @245

一般说来，$$\int_a^b f(x)g(x)\,\mathrm{d}x\neq\left(\int_a^b f(x)\,\mathrm{d}x\right)\cdot\left(\int_a^b g(x)\,\mathrm{d}x\right).$$

**命题 7.2.3 (保序性)** @245

设 $f(x)$ 和 $g(x)$ 都在 $[a,b]$ 上可积，且在 $[a,b]$ 上恒有 $f(x)\geqslant g(x)$，则成立$$\int_a^b f(x)\,\mathrm{d}x\geqslant\int_a^b g(x)\,\mathrm{d}x.$$

**命题 7.2.4 (绝对可积性)** @246

设 $f(x)$ 在 $[a,b]$ 上可积，则 $|f(x)|$ 在 $[a,b]$ 上也可积，且成立$$\left|\int_a^b f(x)\,\mathrm{d}x\right|\leqslant\int_a^b|f(x)|\,\mathrm{d}x.$$

**注 (性质 4 的逆命题不成立)** @246

由 $|f(x)|$ 在 $[a,b]$ 上可积并不能得出 $f(x)$ 在 $[a,b]$ 上也可积。例如，函数$$f(x)=\begin{cases} 1, & x\ \text{为有理数},\\ -1, & x\ \text{为无理数}, \end{cases}\quad x\in[0,1]$$在任意一个小区间上的振幅恒为 $2$，所以是不可积的。但是$$|f(x)|=1,\quad x\in[0,1],$$它在 $[0,1]$ 上显然是可积的。

**命题 7.2.5 (区间可加性)** @246

设 $f(x)$ 在 $[a,b]$ 上可积，则对任意点 $c\in[a,b]$，$f(x)$ 在 $[a,c]$ 和 $[c,b]$ 上都可积；反过来，若 $f(x)$ 在 $[a,c]$ 和 $[c,b]$ 上都可积，则 $f(x)$ 在 $[a,b]$ 上可积。此时成立$$\int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x.$$

由于规定了$$\int_a^b f(x)\,\mathrm{d}x=-\int_b^a f(x)\,\mathrm{d}x,$$当 $c$ 是 $[a,b]$ 之外的一点时，只要函数 $f(x)$ 的可积性依然保持，定积分的区间可加性依然成立。

**定理 7.2.6 (积分第一中值定理)** @247

设 $f(x)$ 和 $g(x)$ 都在 $[a,b]$ 上可积，$g(x)$ 在 $[a,b]$ 上不变号，则存在 $\eta\in[m,M]$，使得$$\int_a^b f(x)g(x)\,\mathrm{d}x=\eta\int_a^b g(x)\,\mathrm{d}x,$$这里 $M$ 和 $m$ 分别表示 $f(x)$ 在 $[a,b]$ 上的上确界和下确界。

特别地，若 $f(x)$ 在 $[a,b]$ 上连续，则存在 $\xi\in[a,b]$，使得$$\int_a^b f(x)g(x)\,\mathrm{d}x=f(\xi)\int_a^b g(x)\,\mathrm{d}x.$$

当 $f(x)$ 在 $[a,b]$ 上连续、而 $g(x)\equiv1$ 时，上述结论就成为$$\int_a^b f(x)\,\mathrm{d}x=f(\xi)(b-a).$$

它的几何意义十分明确（如图 7.2.1）：当 $f(x)\geqslant0$ 时，上式左边表示由曲线 $y=f(x)$ 和直线 $x=a$、$x=b$ 以及 $x$ 轴围成的曲边梯形的面积，它一定等于以 $[a,b]$ 为底、某个 $f(\xi)$ 为高的矩形面积。

**例 7.2.1** @248

设 $f(x)$ 在 $[a,b]$ 上连续，且 $f(x)>0$，证明$$\frac{1}{b-a}\int_a^b\ln f(x)\,\mathrm{d}x\leqslant\ln\left(\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x\right).$$

**证** 将区间 $[a,b]$ $n$ 等分，并设 $x_i=a+\dfrac{i}{n}(b-a)\ (i=0,1,2,\cdots,n)$，于是 $\Delta x_i=\dfrac{b-a}{n}\ (i=1,2,\cdots,n)$。利用 $\ln x$ 在 $(0,+\infty)$ 上的上凸性，由 Jensen 不等式得$$\sum_{i=1}^n\frac{1}{n}\ln f(x_i)\leqslant\ln\left(\sum_{i=1}^n\frac{1}{n}f(x_i)\right),$$即$$\frac{1}{b-a}\sum_{i=1}^n\ln f(x_i)\Delta x_i\leqslant\ln\left(\frac{1}{b-a}\sum_{i=1}^n f(x_i)\Delta x_i\right).$$由假设条件知，$f(x)$ 和 $\ln f(x)$ 在 $[a,b]$ 上连续，因此可积。在上式中令 $n\to\infty$，则由定积分的定义及 $\ln x$ 的连续性得$$\frac{1}{b-a}\int_a^b\ln f(x)\,\mathrm{d}x\leqslant\ln\left(\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x\right).$$

**例 7.2.2 (Hölder 不等式)** @248

设 $f(x),g(x)$ 在 $[a,b]$ 上连续，$p,q$ 为满足 $\dfrac{1}{p}+\dfrac{1}{q}=1$ 的正数，证明$$\int_a^b|f(x)g(x)|\,\mathrm{d}x\leqslant\left(\int_a^b|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}\left(\int_a^b|g(x)|^q\,\mathrm{d}x\right)^{\frac{1}{q}}.$$

**证** 当 $f(x)\equiv0$ 或 $g(x)\equiv0$ 时，上式显然成立。否则，令$$\varphi(x)=\frac{|f(x)|}{\left(\int_a^b|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}},\quad \psi(x)=\frac{|g(x)|}{\left(\int_a^b|g(x)|^q\,\mathrm{d}x\right)^{\frac{1}{q}}},\quad x\in[a,b]$$（注意由本节习题 5 可知 $\int_a^b|f(x)|^p\,\mathrm{d}x$ 和 $\int_a^b|g(x)|^q\,\mathrm{d}x$ 均大于零），由例 5.1.8 得到$$\varphi(x)\psi(x)\leqslant\frac{1}{p}\varphi(x)^p+\frac{1}{q}\psi(x)^q,$$即$$\frac{|f(x)g(x)|}{\left(\int_a^b|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}\left(\int_a^b|g(x)|^q\,\mathrm{d}x\right)^{\frac{1}{q}}} \leqslant\frac{|f(x)|^p}{p\int_a^b|f(x)|^p\,\mathrm{d}x}+\frac{|g(x)|^q}{q\int_a^b|g(x)|^q\,\mathrm{d}x},\quad x\in[a,b],$$对上式两边在 $[a,b]$ 上求积分，利用定积分的性质得$$\begin{aligned} &\frac{1}{\left(\int_a^b|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}\left(\int_a^b|g(x)|^q\,\mathrm{d}x\right)^{\frac{1}{q}}}\int_a^b|f(x)g(x)|\,\mathrm{d}x\\ &\qquad\leqslant\frac{\int_a^b|f(x)|^p\,\mathrm{d}x}{p\int_a^b|f(x)|^p\,\mathrm{d}x}+\frac{\int_a^b|g(x)|^q\,\mathrm{d}x}{q\int_a^b|g(x)|^q\,\mathrm{d}x}=\frac{1}{p}+\frac{1}{q}=1. \end{aligned}$$在不等式两边同乘以 $\left(\int_a^b|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}\left(\int_a^b|g(x)|^q\,\mathrm{d}x\right)^{\frac{1}{q}}$，即得所证不等式。

**例 7.2.3** @249

设函数 $f(x)$ 在 $[a,b]$ 上二阶可导，$f\left(\dfrac{a+b}{2}\right)=0$，记 $M=\sup\limits_{a\leqslant x\leqslant b}|f''(x)|$，证明$$\int_a^b f(x)\,\mathrm{d}x\leqslant\frac{M(b-a)^3}{24}.$$

**证** $f(x)$ 在 $x=\dfrac{a+b}{2}$ 处的带 Lagrange 余项的 Taylor 公式为$$f(x)=f\left(\frac{a+b}{2}\right)+f'\left(\frac{a+b}{2}\right)\left(x-\frac{a+b}{2}\right)+\frac{1}{2}f''(\xi)\left(x-\frac{a+b}{2}\right)^2,$$其中 $a\leqslant\xi\leqslant b$。由 $f\left(\dfrac{a+b}{2}\right)=0$，上式简化为$$f(x)=f'\left(\frac{a+b}{2}\right)\left(x-\frac{a+b}{2}\right)+\frac{1}{2}f''(\xi)\left(x-\frac{a+b}{2}\right)^2,\quad x\in[a,b].$$对等式两边求积分，利用 $\int_a^b\left(x-\dfrac{a+b}{2}\right)\mathrm{d}x=0$，得到$$\begin{aligned} \int_a^b f(x)\,\mathrm{d}x&=f'\left(\frac{a+b}{2}\right)\int_a^b\left(x-\frac{a+b}{2}\right)\mathrm{d}x+\frac{1}{2}\int_a^b f''(\xi)\left(x-\frac{a+b}{2}\right)^2\mathrm{d}x\\ &=\frac{1}{2}\int_a^b f''(\xi)\left(x-\frac{a+b}{2}\right)^2\mathrm{d}x, \end{aligned}$$于是$$\left|\int_a^b f(x)\,\mathrm{d}x\right|\leqslant\frac{1}{2}\int_a^b\left|f''(\xi)\left(x-\frac{a+b}{2}\right)^2\right|\mathrm{d}x\leqslant\frac{M}{2}\int_a^b\left(x-\frac{a+b}{2}\right)^2\mathrm{d}x=\frac{M(b-a)^3}{24}.$$

#### 习题（p250–251）

**习题 1** @250

设 $f(x)$ 在 $[a,b]$ 上可积，$g(x)$ 在 $[a,b]$ 上定义，且在 $[a,b]$ 中除了有限个点之外，都有 $f(x)=g(x)$，证明 $g(x)$ 在 $[a,b]$ 上也可积，并且有$$\int_a^b f(x)\,\mathrm{d}x=\int_a^b g(x)\,\mathrm{d}x.$$

**习题 2** @250

设 $f(x)$ 和 $g(x)$ 在 $[a,b]$ 上都可积，请举例说明在一般情况下$$\int_a^b f(x)g(x)\,\mathrm{d}x\neq\left(\int_a^b f(x)\,\mathrm{d}x\right)\cdot\left(\int_a^b g(x)\,\mathrm{d}x\right).$$

**习题 3** @250

证明：对任意实数 $a,b,c$，只要 $\int_a^b f(x)\,\mathrm{d}x$，$\int_a^c f(x)\,\mathrm{d}x$ 和 $\int_c^b f(x)\,\mathrm{d}x$ 都存在，就成立$$\int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x.$$

**习题 4** @250

判断下列积分的大小：

（1）$\int_0^1 x\,\mathrm{d}x$ 和 $\int_0^1 x^2\,\mathrm{d}x$；　（2）$\int_1^2 x\,\mathrm{d}x$ 和 $\int_1^2 x^2\,\mathrm{d}x$；

（3）$\int_{-2}^{-1}\left(\dfrac{1}{2}\right)^x\mathrm{d}x$ 和 $\int_0^1 2^x\,\mathrm{d}x$；　（4）$\int_0^{\frac{\pi}{2}}\sin x\,\mathrm{d}x$ 和 $\int_0^{\frac{\pi}{2}}x\,\mathrm{d}x$。

**习题 5** @250

设 $f(x)$ 在 $[a,b]$ 上连续，$f(x)\geqslant 0$ 但不恒为 $0$，证明$$\int_a^b f(x)\,\mathrm{d}x>0.$$

**习题 6** @250

设 $f(x)$ 在 $[a,b]$ 上连续，且 $\int_a^b f^2(x)\,\mathrm{d}x=0$，证明 $f(x)$ 在 $[a,b]$ 上恒为 $0$。

**习题 7** @250

设函数 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且满足$$\frac{2}{b-a}\int_a^{\frac{a+b}{2}}f(x)\,\mathrm{d}x=f(b).$$证明：存在 $\xi\in(a,b)$，使得 $f'(\xi)=0$。

**习题 8** @250

设 $\varphi(t)$ 在 $[0,a]$ 上连续，$f(x)$ 在 $(-\infty,+\infty)$ 上二阶可导，且 $f''(x)\geqslant 0$。证明：$$f\left(\frac{1}{a}\int_0^a\varphi(t)\,\mathrm{d}t\right)\leqslant\frac{1}{a}\int_0^a f(\varphi(t))\,\mathrm{d}t.$$

**习题 9** @251

设 $f(x)$ 在 $[0,1]$ 上连续，且单调减少，证明对任意 $\alpha\in[0,1]$，成立$$\int_0^\alpha f(x)\,\mathrm{d}x\geqslant\alpha\int_0^1 f(x)\,\mathrm{d}x.$$

**习题 10** @251

（Young 不等式）设 $y=f(x)$ 是 $[0,+\infty)$ 上严格单调增加的连续函数，且 $f(0)=0$，记它的反函数为 $x=f^{-1}(y)$。证明：$$\int_0^a f(x)\,\mathrm{d}x+\int_0^b f^{-1}(y)\,\mathrm{d}y\geqslant ab\qquad(a>0,b>0).$$

**习题 11** @251

证明定积分的连续性：设函数 $f(x)$ 和 $f_h(x)=f(x+h)$ 在 $[a,b]$ 上可积，则有$$\lim_{h\to 0}\int_a^b|f_h(x)-f(x)|\,\mathrm{d}x=0.$$

**习题 12** @251

设 $f(x)$ 和 $g(x)$ 在 $[a,b]$ 上都可积，证明不等式：

（1）（Schwarz 不等式）$\left[\int_a^b f(x)g(x)\,\mathrm{d}x\right]^2\leqslant\int_a^b f^2(x)\,\mathrm{d}x\cdot\int_a^b g^2(x)\,\mathrm{d}x$；

（2）（Minkowski 不等式）$$\left\{\int_a^b[f(x)+g(x)]^2\,\mathrm{d}x\right\}^{\frac{1}{2}}\leqslant\left\{\int_a^b f^2(x)\,\mathrm{d}x\right\}^{\frac{1}{2}}+\left\{\int_a^b g^2(x)\,\mathrm{d}x\right\}^{\frac{1}{2}}.$$

**习题 13** @251

设 $f(x)$ 和 $g(x)$ 在 $[a,b]$ 上连续，且 $f(x)\geqslant 0$，$g(x)>0$，证明$$\lim_{n\to\infty}\left\{\int_a^b[f(x)]^ng(x)\,\mathrm{d}x\right\}^{\frac{1}{n}}=\max_{a\leqslant x\leqslant b}f(x).$$

### 7.3 微积分基本定理（p251–266）

**注 (从实例看微分与积分的联系)** @251

到目前为止，我们已详细介绍了微分与积分（这里专指定积分）的基本概念，但还不曾涉及微分与积分之间的任何联系。事实上，揭示微分与积分之间的内在联系是需要许多预备知识的。眼下已可以说，这些预备知识已经基本有了，可以为这两个重要的概念建立桥梁了。

先来看两个颇具启发性的例子。与我们研究导数时相仿，这两个例子仍然分别来自力学问题和几何学问题。

在引入定积分定义时我们已经知道，以速度 $v(t)$ 作变速运动的物体，在时间段 $[T_1,T_2]$ 中所走过的路程 $S$ 可以表示为定积分$$S=\lim_{\lambda\to 0}\sum_{i=1}^{n}v(\xi_i)\Delta t_i=\int_{T_1}^{T_2}v(t)\,\mathrm{d}t,$$但是这个和式的极限一般来说是很难求的。

让我们换一个角度考虑问题：设物体在时间段 $[0,t]$ 所走过的路程为 $S(t)$，那么它在时间段 $[T_1,T_2]$ 所走过的路程可以表示为$$S=S(T_2)-S(T_1),$$于是就有$$\int_{T_1}^{T_2}v(t)\,\mathrm{d}t=S(T_2)-S(T_1).$$注意到 $v(t)=S'(t)$，或者说 $S(t)$ 是 $v(t)$ 的一个原函数，于是上式说明了，$v(t)$ 在区间 $[T_1,T_2]$ 上的积分值可以用它的一个原函数在区间的两个端点处的函数值之差来表示。

这是不是一个普遍的规律呢？我们再来看一个例子。

显而易见，一个直角三角形，它的两直角边分别平行于两坐标轴（如图 7.3.1），在已知斜边的斜率为 $k$（$k=\tan\theta$）的情况下，它的高为 $h=k(b-a)$。

现将此直角三角形的斜边换成曲线 $y=f(x)$（要求 $f(x)$ 在区间 $[a,b]$ 上可导），得到一个曲边直角三角形（如图 7.3.2(a)），并将平行于 $y$ 轴的那条直角边的长度视为它的“高”。若将这个曲边直角三角形近似地视作直角三角形，并将 $f(x)$ 在 $x=a$ 处的导数值 $f'(a)$ 近似地视作“斜边”的斜率，那么关于这个曲边直角三角形的“高”就近似地有$$h\approx f'(a)\cdot(b-a).$$显然这么得到的结果是很粗糙的。

为了提高精确度，可以对区间 $[a,b]$ 作划分$$a=x_0<x_1<x_2<\cdots<x_n=b,$$并在每个小区间 $[x_{i-1},x_i]$ 上，构作小曲边直角三角形（如图 7.3.2(b)）。再像上面所做的那样，将每个小曲边直角三角形近似地视作直角三角形，并将 $f(x)$ 在 $x=x_{i-1}$ 处的导数值 $f'(x_{i-1})$ 近似地视作“斜边”的斜率，那么每个小曲边直角三角形的“高”就近似地等于$$h_i=f'(x_{i-1})\cdot\Delta x_i,$$再将所有的 $h_i$ 加起来，就得到曲边直角三角形的“高”近似地等于$$\sum_{i=1}^{n}h_i=\sum_{i=1}^{n}f'(x_{i-1})\Delta x_i.$$显然，令小区间的最大长度 $\lambda=\max\limits_{1\le i\le n}(\Delta x_i)\to 0$，就可以得到曲边直角三角形的“高”为$$h=\lim_{\lambda\to 0}\sum_{i=1}^{n}f'(x_{i-1})\Delta x_i,$$由定积分的定义，这个极限值就是 $\displaystyle\int_a^b f'(x)\,\mathrm{d}x$。

由于曲边直角三角形的“高”实际上就是 $f(x)$ 在区间 $[a,b]$ 的两个端点处的函数值之差，即 $f(b)-f(a)$，于是得到$$\int_a^b f'(x)\,\mathrm{d}x=f(b)-f(a).$$我们又一次得到了与前面求路程问题同样的结果：$f'(x)$ 在 $[a,b]$ 上的积分值，可以用它的一个原函数 $f(x)$ 在积分区间的两个端点处的函数值之差来表示。

**定理 7.3.1 (变上限积分的性质)** @253

设 $f(x)$ 在 $[a,b]$ 上可积，作函数$$F(x)=\int_a^x f(t)\,\mathrm{d}t,\qquad x\in[a,b],$$则

（1）$F(x)$ 是 $[a,b]$ 上的连续函数；

（2）若 $f(x)$ 在 $[a,b]$ 上连续，则 $F(x)$ 在 $[a,b]$ 上可微，且有$$F'(x)=f(x).$$

**注 (对积分上限求导)** @254

这个定理具有非常重要的意义。

首先，它扩展了函数的形式。$\displaystyle\int_a^x f(t)\,\mathrm{d}t$ 与我们所熟悉的初等函数形式迥异，但它确实是一种函数的表示形式，它使我们对函数的认识冲出了初等函数的束缚，不再囿于这狭窄的范围。

其次，它说明了当 $f(x)$ 在 $[a,b]$ 上连续时，$\displaystyle\int_a^x f(t)\,\mathrm{d}t$ 正是 $f(x)$ 在 $[a,b]$ 上的一个原函数，这就是我们在第六章 §3 开头所断言的，任何一个连续函数必存在原函数。如 $\displaystyle\int_a^x\frac{\sin t}{t}\,\mathrm{d}t$ 是 $\dfrac{\sin x}{x}$ 的一个原函数，$\displaystyle\int_a^x\mathrm{e}^{-t^2}\,\mathrm{d}t$ 是 $\mathrm{e}^{-x^2}$ 的一个原函数，如此等等。

另外，定理 7.3.1 的结论（2）$$\left(\int_a^x f(t)\,\mathrm{d}t\right)'=f(x)$$还给出了对 $\displaystyle\int_a^x f(t)\,\mathrm{d}t$ 这种形式的函数求导（通常称为“对积分上限求导”）的一个法则。

**例 7.3.1 (对积分上限求导)** @254

计算 $F(x)=\displaystyle\int_0^{x^2}\sin\sqrt{t}\,\mathrm{d}t$ 的导数。

解：记 $u=x^2$，则 $F(x)=G(u)=\displaystyle\int_0^{u}\sin\sqrt{t}\,\mathrm{d}t$，由复合函数求导法则，$$F'(x)=\frac{\mathrm{d}}{\mathrm{d}u}G(u)\cdot u'(x)=\left.\left(\frac{\mathrm{d}}{\mathrm{d}u}\int_0^{u}\sin\sqrt{t}\,\mathrm{d}t\right)\right|_{u=x^2}\cdot 2x=2x\sin x.$$

**例 7.3.2 (变上限积分与 L'Hospital 法则)** @254

求极限 $\displaystyle\lim_{x\to 0^+}\frac{\int_0^{x^2}\sin\sqrt{t}\,\mathrm{d}t}{x^3}$。

解：由于 $\displaystyle\int_a^a f(x)\,\mathrm{d}x=0$，因此这个极限是 $\dfrac{0}{0}$ 待定型。由 L'Hospital 法则和上题结论，$$\lim_{x\to 0^+}\frac{\int_0^{x^2}\sin\sqrt{t}\,\mathrm{d}t}{x^3}=\lim_{x\to 0^+}\frac{\left(\int_0^{x^2}\sin\sqrt{t}\,\mathrm{d}t\right)'}{(x^3)'}=\lim_{x\to 0^+}\frac{2x\sin x}{3x^2}=\frac{2}{3}.$$

**定理 7.3.2 (微积分基本定理)** @254

设 $f(x)$ 在 $[a,b]$ 上连续，$F(x)$ 是 $f(x)$ 在 $[a,b]$ 上的一个原函数，则成立$$\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a).$$

**注 (Newton–Leibniz 公式)** @255

定理的结论被称为“**Newton–Leibniz 公式**”，公式中的 $F(b)-F(a)$ 一般记为 $F(x)\big|_a^b$，也就是$$\int_a^b f(x)\,\mathrm{d}x=F(x)\big|_a^b.$$

Newton–Leibniz 公式将“求曲线的切线斜率”和“求曲线所围面积”这两件看上去风马牛不相及的事和谐地统一起来，是高等数学乃至整个数学领域中最优美的结论之一。它以非常简单的方式，深刻地揭示了微分与积分的联系，同时还“指点迷津”，给出了利用原函数（即不定积分）便捷地计算定积分的途径。

**例 7.3.3 (用 Newton–Leibniz 公式求定积分)** @255

计算 $\displaystyle\int_0^1 x^2\,\mathrm{d}x$。

解：因为 $\displaystyle\int x^2\,\mathrm{d}x=\frac{1}{3}x^3+C$，所以可取 $F(x)$ 为 $\dfrac{1}{3}x^3$，于是由 Newton–Leibniz 公式，$$\int_0^1 x^2\,\mathrm{d}x=\frac{1}{3}x^3\bigg|_0^1=\frac{1}{3}-0=\frac{1}{3}.$$这正是我们在本章 §1 中用无限求和的办法求出的那个曲边三角形的面积。

**例 7.3.4 (正弦一拱的面积)** @255

求 $\displaystyle\int_0^{\pi}\sin x\,\mathrm{d}x$。

解：因为 $-\cos x$ 是 $\sin x$ 的一个原函数，所以$$\int_0^{\pi}\sin x\,\mathrm{d}x=(-\cos x)\big|_0^{\pi}=-\cos\pi+\cos 0=2.$$

**注 (例 7.3.4 的意义)** @255

例 7.3.4 说明 $y=\sin x$ 的一拱的面积恰为整数 $2$，可算是一个出人意料的有趣结果。不仅如此，对于一些比较难处理、往往需要用些特殊技巧的和式的极限计算问题，有了 Newton–Leibniz 公式，使得我们有可能峰回路转，将其转化为一个定积分问题来计算。

**例 7.3.5 (把和式极限化为定积分)** @255

计算 $\displaystyle\lim_{n\to\infty}\left(\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}\right)$。

解：将和式改写成$$\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}=\frac{1}{n}\left(\frac{1}{1+\frac{1}{n}}+\frac{1}{1+\frac{2}{n}}+\cdots+\frac{1}{1+\frac{n}{n}}\right),$$这相当于在 $[0,1]$ 中对函数 $f(x)=\dfrac{1}{1+x}$ 作 $\Delta x_i=\dfrac{1}{n}$ 的等距分割后，在小区间 $[x_{i-1},x_i]$ 上将 $\xi_i$ 取为 $x_i$（$i=1,2,\cdots,n$）的 Riemann 和$$\sum_{i=1}^{n}f(\xi_i)\cdot\Delta x_i.$$于是，$$\lim_{n\to\infty}\left(\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{2n}\right)=\lim_{\lambda\to 0}\sum_{i=1}^{n}\frac{1}{1+\xi_i}\cdot\Delta x_i=\int_0^1\frac{\mathrm{d}x}{1+x}=\ln(1+x)\bigg|_0^1=\ln 2.$$这与我们在极限论中（例 2.4.9）所得到的结果相同。

**定理 7.3.3 (定积分的分部积分公式)** @256

设 $u(x),v(x)$ 在区间 $[a,b]$ 上有连续导数，则$$\int_a^b u(x)v'(x)\,\mathrm{d}x=\big[u(x)v(x)\big]_a^b-\int_a^b v(x)u'(x)\,\mathrm{d}x.$$上式也能写成下列形式$$\int_a^b u(x)\,\mathrm{d}v(x)=\big[u(x)v(x)\big]_a^b-\int_a^b v(x)\,\mathrm{d}u(x).$$

**注 (定积分运算法则的来源)** @256

若将 $\displaystyle\int f(x)\,\mathrm{d}x$ 理解为 $f(x)$ 的任意一个给定的原函数，则 Newton–Leibniz 公式可以从形式上表达为$$\int_a^b f(x)\,\mathrm{d}x=\left(\int f(x)\,\mathrm{d}x\right)\bigg|_a^b,$$因此，由不定积分的运算法则即可直接推出定积分的相应的运算法则。由不定积分的分部积分公式$$\int uv'\,\mathrm{d}x=uv-\int vu'\,\mathrm{d}x$$可立即推出定积分的分部积分公式（定理 7.3.3）。

**例 7.3.6 (曲边图形的面积)** @256

求由曲线 $y=x\sin x$（$0\le x\le\pi$）和 $x$ 轴围成的面积。

解：由定积分的几何意义，应用分部积分公式，$$S=\int_0^{\pi}x\sin x\,\mathrm{d}x=(-x\cos x)\bigg|_0^{\pi}+\int_0^{\pi}\cos x\,\mathrm{d}x=\pi+\sin x\bigg|_0^{\pi}=\pi.$$

**定义 7.3.1 (正交函数列)** @256

设 $g_n(x)$ 是定义在 $[a,b]$ 上的一列函数（$n=0,1,2,\cdots$），若对任意的 $m$ 和 $n$，$g_m(x)g_n(x)$ 在 $[a,b]$ 上可积，且有$$\int_a^b g_m(x)g_n(x)\,\mathrm{d}x=\begin{cases}0, & m\ne n,\\[2pt] \displaystyle\int_a^b g_n^2(x)\,\mathrm{d}x>0, & m=n,\end{cases}$$则称 $\{g_n(x)\}$ 是 $[a,b]$ 上的**正交函数列**。特别地，当 $g_n(x)$ 是 $n$ 次多项式时，称 $\{g_n(x)\}$ 是 $[a,b]$ 上的**正交多项式列**。

**注 (Legendre 多项式)** @256

在第五章的例 5.1.1 中，我们已知 $n$ 次 Legendre 多项式为$$p_n(x)=\frac{1}{2^n n!}\frac{\mathrm{d}^n}{\mathrm{d}x^n}(x^2-1)^n\qquad(n=0,1,2,\cdots),$$它在 $(-1,1)$ 上恰有 $n$ 个不同的根，现在我们来证明 $\{p_n(x)\}$ 是 $[-1,1]$ 上的正交多项式列。

**例 7.3.7 (Legendre 多项式的正交性)** @256

证明：$$\int_{-1}^1 p_m(x)p_n(x)\,\mathrm{d}x=\begin{cases}0, & m\ne n,\\[2pt] \dfrac{2}{2n+1}, & m=n.\end{cases}$$

证：设 $n\ge m$，记$$I_{mn}=m!\,n!\,2^m2^n\int_{-1}^1 p_m(x)p_n(x)\,\mathrm{d}x=\int_{-1}^1\frac{\mathrm{d}^m}{\mathrm{d}x^m}(x^2-1)^m\cdot\frac{\mathrm{d}^n}{\mathrm{d}x^n}(x^2-1)^n\,\mathrm{d}x,$$反复利用分部积分法，并注意 $\dfrac{\mathrm{d}^{n-k}}{\mathrm{d}x^{n-k}}(x^2-1)^n\ (k=1,2,\cdots,n-1)$ 中都含有 $(x^2-1)$ 因子，故在 $x=\pm1$ 处为零，最后得到$$I_{mn}=(-1)^n\int_{-1}^1\left[\frac{\mathrm{d}^{m+n}}{\mathrm{d}x^{m+n}}(x^2-1)^m\right]\cdot(x^2-1)^n\,\mathrm{d}x.$$（1）若 $n>m$，则有 $\dfrac{\mathrm{d}^{m+n}}{\mathrm{d}x^{m+n}}(x^2-1)^m\equiv 0$，因此$$\int_{-1}^1 p_m(x)p_n(x)\,\mathrm{d}x=0.$$（2）若 $n=m$，则有 $\dfrac{\mathrm{d}^{m+n}}{\mathrm{d}x^{m+n}}(x^2-1)^m=(2n)!$，再次利用分部积分法，得$$I_{nn}=(2n)!\int_{-1}^1(1-x)^n(1+x)^n\,\mathrm{d}x=\frac{(n!)^22^{2n+1}}{2n+1},$$于是便有$$\int_{-1}^1 p_n^2(x)\,\mathrm{d}x=\frac{I_{nn}}{(n!)^22^{2n}}=\frac{2}{2n+1}.$$

**例 7.3.8 (Wallis 递推公式)** @257

求 $I_n=\displaystyle\int_0^{\frac{\pi}{2}}\sin^n x\,\mathrm{d}x$。

解：显然$$I_0=\int_0^{\frac{\pi}{2}}\sin^0 x\,\mathrm{d}x=\frac{\pi}{2},\qquad I_1=\int_0^{\frac{\pi}{2}}\sin x\,\mathrm{d}x=1.$$而对于 $n\ge 2$，由分部积分法可得$$I_n=\int_0^{\frac{\pi}{2}}\sin^{n-1}x\cdot\sin x\,\mathrm{d}x=-\sin^{n-1}x\cos x\bigg|_0^{\frac{\pi}{2}}+(n-1)\int_0^{\frac{\pi}{2}}\sin^{n-2}x\cdot\cos^2x\,\mathrm{d}x=(n-1)(I_{n-2}-I_n),$$于是得到递推关系$$I_n=\frac{n-1}{n}I_{n-2}.$$沿用例 5.4.3 中的记号并规定 $0!!=1$，即得到$$\int_0^{\frac{\pi}{2}}\sin^n x\,\mathrm{d}x=\begin{cases}\dfrac{n-1}{n}\cdot\dfrac{n-3}{n-2}\cdot\cdots\cdot\dfrac{1}{2}\cdot\dfrac{\pi}{2}=\dfrac{(n-1)!!}{n!!}\cdot\dfrac{\pi}{2}, & n=\text{偶数},\\[10pt] \dfrac{n-1}{n}\cdot\dfrac{n-3}{n-2}\cdot\cdots\cdot\dfrac{2}{3}=\dfrac{(n-1)!!}{n!!}, & n=\text{奇数}.\end{cases}$$

**定理 7.3.4 (定积分的换元积分公式)** @258

设 $f(x)$ 在区间 $[a,b]$ 上连续，$x=\varphi(t)$ 在区间 $[\alpha,\beta]$（或区间 $[\beta,\alpha]$）上有连续导数，其值域包含于 $[a,b]$，且满足 $\varphi(\alpha)=a$ 和 $\varphi(\beta)=b$，则$$\int_a^b f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t.$$

**注 (换元公式的使用要点)** @258

读者须注意，换元后的定积分 $\displaystyle\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t$ 的上下限 $\alpha$ 和 $\beta$ 必须与原来定积分的上下限 $a$ 和 $b$ 相对应，而不必考虑 $\alpha$ 与 $\beta$ 之间谁大谁小。

另外，对定积分作变量代换 $x=\varphi(t)$ 时，并不要求 $\varphi(t)$ 是一个单调的一一对应的函数，这一点与不定积分的换元积分法有所不同。这是因为在求不定积分时，通过换元，求出关于新变量 $t$ 的不定积分后，还需将变量 $t$ 还原成变量 $x$，所以要求 $x=\varphi(t)$ 有反函数。而在求定积分时，通过换元，写出关于新变量 $t$ 的被积函数与关于新变量 $t$ 的积分上下限后，就可直接求出定积分的值。

需要进一步指出的是，定理 7.3.4 要求 $x=\varphi(t)$ 的值域包含在区间 $[a,b]$ 中。事实上，即使 $\varphi(t)$ 的值域超出了区间 $[a,b]$，定理的结论仍然有可能成立。因为只要 $x=\varphi(t)$ 的值域包含在被积函数 $f(x)$ 的连续范围内，并在区间端点有 $\varphi(\alpha)=a$ 和 $\varphi(\beta)=b$，定理的证明照样能通过。

**例 7.3.9 (换元法：左端推到右端)** @258

求 $\displaystyle\int_1^2\frac{\mathrm{d}x}{x(1+x^4)}$。

解：令 $x=\varphi(t)=t^{\frac{1}{4}}$，于是 $\mathrm{d}x=\dfrac{1}{4}t^{-\frac{3}{4}}\,\mathrm{d}t$（也可以对等式 $x^4=t$ 的两边求对数后微分，得到 $\dfrac{\mathrm{d}x}{x}=\dfrac{\mathrm{d}t}{4t}$）。因为 $\varphi(1)=1$，$\varphi(16)=2$，所以积分区间由 $x\in[1,2]$ 变为 $t\in[1,16]$。应用换元积分公式，将 $x=t^{\frac{1}{4}}$ 与 $\mathrm{d}x=\dfrac{1}{4}t^{-\frac{3}{4}}\,\mathrm{d}t$ 代入积分表达式，改变积分上下限，就得到$$\int_1^2\frac{\mathrm{d}x}{x(1+x^4)}=\int_1^{16}\frac{\mathrm{d}t}{4t(1+t)}=\left(\frac{1}{4}\ln\frac{t}{1+t}\right)\bigg|_1^{16}=\frac{1}{4}\ln\frac{32}{17}.$$本题也可以对积分作如下的变形$$\int_1^2\frac{\mathrm{d}x}{x(1+x^4)}=\int_1^2\frac{\mathrm{d}x^4}{4x^4(1+x^4)},$$然后令 $x^4=t$ 进行换元积分。

**例 7.3.10 (换元法：右端推到左端)** @259

求 $\displaystyle\int_0^{\frac{\pi}{2}}\sin^3x\cos^4x\,\mathrm{d}x$。

解：对积分作如下的变形$$\int_0^{\frac{\pi}{2}}\sin^3x\cos^4x\,\mathrm{d}x=-\int_0^{\frac{\pi}{2}}(1-\cos^2x)\cos^4x\,\mathrm{d}(\cos x),$$令 $\cos x=t$，因为当 $x=0$ 时 $t=1$，当 $x=\dfrac{\pi}{2}$ 时 $t=0$，于是$$\int_0^{\frac{\pi}{2}}\sin^3x\cos^4x\,\mathrm{d}x=-\int_1^0(1-t^2)t^4\,\mathrm{d}t=\int_0^1(t^4-t^6)\,\mathrm{d}t=\frac{2}{35}.$$请读者注意换元后的积分上、下限，注意不能将积分化成$$\int_0^{\frac{\pi}{2}}\sin^3x\cos^4x\,\mathrm{d}x=-\int_0^1(1-t^2)t^4\,\mathrm{d}t.$$本例还可以用例 7.3.8 中得到的递推公式求积分值：$$\int_0^{\frac{\pi}{2}}\sin^3x\cos^4x\,\mathrm{d}x=\int_0^{\frac{\pi}{2}}\sin^3x(1-\sin^2x)^2\,\mathrm{d}x=\int_0^{\frac{\pi}{2}}(\sin^3x-2\sin^5x+\sin^7x)\,\mathrm{d}x=\frac{2}{3}-2\cdot\frac{4\cdot2}{5\cdot3}+\frac{6\cdot4\cdot2}{7\cdot5\cdot3}=\frac{2}{35}.$$

**注 (正弦余弦幂乘积的积分)** @259

由此我们可以归纳如下：对于形如 $\displaystyle\int_\alpha^\beta\sin^mx\cos^nx\,\mathrm{d}x$ 的积分，当 $m$ 与 $n$ 中有一个是奇数时，都可以用本例中的换元积分法求出积分值；当 $m$ 与 $n$ 都是偶数时，一般只能通过三角函数的恒等变形（如半角公式等），将三角函数的幂指数降低到 $1$ 后加以解决。但是当 $\alpha=0,\beta=\dfrac{\pi}{2}$（或积分可化成 $\displaystyle\int_0^{\frac{\pi}{2}}\sin^mx\cos^nx\,\mathrm{d}x$ 的形式）时，只要 $m$ 与 $n$ 中有一个是偶数，就可以用例 7.3.8 中得到的递推公式求出积分值。

从上述两例读者可以发现，应用换元积分公式$$\int_a^b f(x)\,\mathrm{d}x=\int_\alpha^\beta f(\varphi(t))\varphi'(t)\,\mathrm{d}t,$$可以从左端推到右端，也可以从右端推到左端。例 7.3.9 就是采用从左端推到右端的方法，这相当于不定积分的第二类换元积分法；例 7.3.10 则是采用从右端推到左端的方法，这相当于不定积分的第一类换元积分法，即“凑微分法”。读者应该对具体的问题作具体的分析，选择恰当的变量代换，从而简化解题过程。

**例 7.3.11 (圆的面积)** @259

求半径为 $r$ 的圆的面积。

解：设圆的方程为$$x^2+y^2=r^2,$$利用对称性，我们只求它在第一象限部分的面积（如图 7.3.3）。

在第一象限，它的方程是$$y=\sqrt{r^2-x^2},$$因此，相应的面积应为 $\displaystyle\int_0^r\sqrt{r^2-x^2}\,\mathrm{d}x$。

令 $x=r\sin t$，于是 $\mathrm{d}x=r\cos t\,\mathrm{d}t$，积分区间由 $x\in[0,r]$ 变为 $t\in\left[0,\dfrac{\pi}{2}\right]$，于是$$\int_0^r\sqrt{r^2-x^2}\,\mathrm{d}x=r^2\int_0^{\frac{\pi}{2}}\cos^2t\,\mathrm{d}t=\frac{r^2}{2}\left(t+\frac{\sin 2t}{2}\right)\bigg|_0^{\frac{\pi}{2}}=\frac{\pi r^2}{4}.$$由此，整个圆的面积为 $S=\pi r^2$。

注意，若将变换改为 $x=\varphi(t)=r\cos t$，虽然 $x=\varphi(t)$ 把 $t\in\left[0,\dfrac{\pi}{2}\right]$ 变为 $x\in[0,r]$，但由于 $\varphi\left(\dfrac{\pi}{2}\right)=0$，$\varphi(0)=r$，因此要将积分化成$$\int_0^r\sqrt{r^2-x^2}\,\mathrm{d}x=-r^2\int_{\frac{\pi}{2}}^0\sin^2t\,\mathrm{d}t.$$

**例 7.3.12 (指数代换)** @260

计算 $\displaystyle\int_{\ln 2}^1\frac{\mathrm{d}x}{\sqrt{\mathrm{e}^x-1}}$。

解：作变换 $\sqrt{\mathrm{e}^x-1}=u$，则 $x=\ln(1+u^2)$，当 $x$ 从 $\ln 2$ 变到 $1$ 时，$u$ 从 $1$ 变到 $\sqrt{\mathrm{e}-1}$，且 $\mathrm{d}x=\dfrac{2u}{1+u^2}\,\mathrm{d}u$。于是$$\int_{\ln 2}^1\frac{\mathrm{d}x}{\sqrt{\mathrm{e}^x-1}}=\int_1^{\sqrt{\mathrm{e}-1}}\frac{2u\,\mathrm{d}u}{u(1+u^2)}=2\int_1^{\sqrt{\mathrm{e}-1}}\frac{\mathrm{d}u}{1+u^2}=2\arctan u\bigg|_1^{\sqrt{\mathrm{e}-1}}=2\arctan\sqrt{\mathrm{e}-1}-\frac{\pi}{2}.$$

**例 7.3.13 (分段函数的定积分)** @261

设$$f(x)=\begin{cases}\sin\dfrac{x}{2}, & x\ge 0,\\[6pt] x\arctan x, & x<0.\end{cases}$$计算 $I=\displaystyle\int_0^{\pi+1}f(x-1)\,\mathrm{d}x$。

解：作变换 $x-1=u$ 得$$I=\int_0^{\pi+1}f(x-1)\,\mathrm{d}x=\int_{-1}^{\pi}f(u)\,\mathrm{d}u=\int_{-1}^0f(u)\,\mathrm{d}u+\int_0^{\pi}f(u)\,\mathrm{d}u=\int_{-1}^0u\arctan u\,\mathrm{d}u+\int_0^{\pi}\sin\frac{u}{2}\,\mathrm{d}u.$$由$$\int_{-1}^0u\arctan u\,\mathrm{d}u=\frac{1}{2}\int_{-1}^0\arctan u\,\mathrm{d}(u^2)=\frac{\pi}{8}-\frac{1}{2}\int_{-1}^0\left(1-\frac{1}{1+u^2}\right)\mathrm{d}u=\frac{\pi}{8}-\frac{1}{2}(u-\arctan u)\bigg|_{-1}^0=\frac{\pi}{4}-\frac{1}{2}$$与$$\int_0^{\pi}\sin\frac{u}{2}\,\mathrm{d}u=-2\cos\frac{u}{2}\bigg|_0^{\pi}=2,$$得到 $I=\dfrac{\pi}{4}+\dfrac{3}{2}$。

**例 7.3.14 (含对数的定积分)** @261

计算 $I=\displaystyle\int_0^1\frac{\ln(1+x)}{1+x^2}\,\mathrm{d}x$。

解：作变换 $x=\tan t$，则 $\mathrm{d}x=\sec^2t\,\mathrm{d}t$。于是$$I=\int_0^{\frac{\pi}{4}}\ln(1+\tan t)\,\mathrm{d}t=\int_0^{\frac{\pi}{4}}\ln\frac{\sin t+\cos t}{\cos t}\,\mathrm{d}t=\int_0^{\frac{\pi}{4}}\ln\frac{\sqrt{2}\cos\left(\frac{\pi}{4}-t\right)}{\cos t}\,\mathrm{d}t=\int_0^{\frac{\pi}{4}}\ln\sqrt{2}\,\mathrm{d}t+\int_0^{\frac{\pi}{4}}\ln\cos\left(\frac{\pi}{4}-t\right)\mathrm{d}t-\int_0^{\frac{\pi}{4}}\ln\cos t\,\mathrm{d}t.$$对上式第二个积分作变量代换 $u=\dfrac{\pi}{4}-t$ 得$$\int_0^{\frac{\pi}{4}}\ln\cos\left(\frac{\pi}{4}-t\right)\mathrm{d}t=\int_{\frac{\pi}{4}}^0\ln\cos u\,(-\mathrm{d}u)=\int_0^{\frac{\pi}{4}}\ln\cos u\,\mathrm{d}u.$$因此$$I=\int_0^{\frac{\pi}{4}}\ln\sqrt{2}\,\mathrm{d}t=\frac{\pi}{8}\ln 2.$$

**例 7.3.15 (利用对称性配对)** @262

计算 $\displaystyle\int_0^{\frac{\pi}{2}}\frac{\sin^2x}{\sin x+\cos x}\,\mathrm{d}x$。

解：作变量代换 $x=\dfrac{\pi}{2}-t$，得到$$\int_0^{\frac{\pi}{2}}\frac{\sin^2x}{\sin x+\cos x}\,\mathrm{d}x=\int_0^{\frac{\pi}{2}}\frac{\cos^2t}{\sin t+\cos t}\,\mathrm{d}t.$$因此$$\int_0^{\frac{\pi}{2}}\frac{\sin^2x}{\sin x+\cos x}\,\mathrm{d}x=\frac{1}{2}\left(\int_0^{\frac{\pi}{2}}\frac{\sin^2x}{\sin x+\cos x}\,\mathrm{d}x+\int_0^{\frac{\pi}{2}}\frac{\cos^2x}{\sin x+\cos x}\,\mathrm{d}x\right)=\frac{1}{2}\int_0^{\frac{\pi}{2}}\frac{1}{\sin x+\cos x}\,\mathrm{d}x=\frac{1}{2\sqrt{2}}\int_0^{\frac{\pi}{2}}\frac{1}{\sin\left(x+\frac{\pi}{4}\right)}\,\mathrm{d}x=\frac{1}{2\sqrt{2}}\left(\ln\frac{1-\cos x}{\sin x}\right)\bigg|_{\frac{\pi}{4}}^{\frac{3\pi}{4}}=\frac{1}{\sqrt{2}}\ln(1+\sqrt{2}).$$

**例 7.3.16 (Newton–Leibniz 公式“失灵”)** @262

计算 $\displaystyle\int_0^2\frac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2}\,\mathrm{d}x$。

先来看一个不正确的解法：

由于$$\left[\arctan\frac{x(x-2)}{x-1}\right]'=\frac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2},$$于是由 Newton–Leibniz 公式，可以得到$$\int_0^2\frac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2}\,\mathrm{d}x=\arctan\frac{x(x-2)}{x-1}\bigg|_0^2=0.$$但这个结果是不可能的，因为被积函数在 $[0,2]$ 连续且恒大于零，所以必有$$\int_0^2\frac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2}\,\mathrm{d}x>0,$$Newton–Leibniz 公式居然“失灵”了！

问题出在什么地方呢？请注意微积分基本定理的条件是“$F(x)$ 是 $f(x)$ 在 $[a,b]$ 上的一个原函数”，而在这个例子中，由于 $\arctan\dfrac{x(x-2)}{x-1}$ 在 $[0,2]$ 中有不连续点 $x=1$，因此它绝不可能是 $\dfrac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2}$ 在 $[0,2]$ 上的原函数。

为了正确求解这道题，我们先来做一下分析。

首先，在任何一个不含 $x=1$ 的区间上，$\arctan\dfrac{x(x-2)}{x-1}$ 确实是 $f(x)=\dfrac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2}$ 的原函数，而 $x=1$ 是它的第一类不连续点，因此作函数$$F(x)=\begin{cases}\arctan\dfrac{x(x-2)}{x-1}, & x\in[0,1),\\[10pt] \dfrac{\pi}{2}, & x=1,\end{cases}$$那么可以验证 $F(x)$ 是 $f(x)$ 在 $[0,1]$ 上的原函数。同样地，函数$$\bar{F}(x)=\begin{cases}\arctan\dfrac{x(x-2)}{x-1}, & x\in(1,2],\\[10pt] -\dfrac{\pi}{2}, & x=1\end{cases}$$是 $f(x)$ 在 $[1,2]$ 上的原函数。

于是，正确的方法是利用积分的区间可加性，分别在区间 $[0,1]$ 和 $[1,2]$ 上应用 Newton–Leibniz 公式，即$$\int_0^2\frac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2}\,\mathrm{d}x=\int_0^1\frac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2}\,\mathrm{d}x+\int_1^2\frac{(x-1)^2+1}{(x-1)^2+x^2(x-2)^2}\,\mathrm{d}x=F(x)\bigg|_0^1+\bar{F}(x)\bigg|_1^2=\left[\frac{\pi}{2}-0\right]+\left[0-\left(-\frac{\pi}{2}\right)\right]=\pi.$$这个例子告诉我们，用 Newton–Leibniz 公式时必须把条件弄清楚，否则就有可能差之毫厘，失之千里。

**定理 7.3.5 (对称区间上奇偶函数的积分)** @263

设 $f(x)$ 在对称区间 $[-a,a]$ 上可积，

（1）若 $f(x)$ 是偶函数，则成立$$\int_{-a}^a f(x)\,\mathrm{d}x=2\int_0^a f(x)\,\mathrm{d}x;$$

（2）若 $f(x)$ 是奇函数，则成立$$\int_{-a}^a f(x)\,\mathrm{d}x=0.$$

证：由$$\int_{-a}^a f(x)\,\mathrm{d}x=\int_{-a}^0 f(x)\,\mathrm{d}x+\int_0^a f(x)\,\mathrm{d}x,$$对积分 $\displaystyle\int_{-a}^0 f(x)\,\mathrm{d}x$ 作变量代换 $x=-t$，得$$\int_{-a}^0 f(x)\,\mathrm{d}x=-\int_0^a f(-t)\,\mathrm{d}t=\begin{cases}\displaystyle\int_0^a f(x)\,\mathrm{d}x, & f(x)\text{ 为偶函数},\\[10pt] -\displaystyle\int_0^a f(x)\,\mathrm{d}x, & f(x)\text{ 为奇函数},\end{cases}$$从而得到所需结论。

**定理 7.3.6 (周期函数的积分)** @263

设 $f(x)$ 是以 $T$ 为周期的可积函数，则对任意 $a$，$$\int_a^{a+T}f(x)\,\mathrm{d}x=\int_0^T f(x)\,\mathrm{d}x.$$

作为一个练习，请读者用换元积分法自行证明。这些性质对讨论某些问题很有帮助，下面我们来举一个例子。

**例 7.3.17 (三角函数系的正交性)** @263

证明函数 $\{1,\sin x,\cos x,\sin 2x,\cos 2x,\cdots,\sin nx,\cos nx,\cdots\}$ 是任意一个长度为 $2\pi$ 的区间上的正交函数列（见定义 7.3.1）。

证：我们考虑区间 $[-\pi,\pi]$ 上的积分。将 $1$ 记为 $\cos 0x$，则对任何 $m=1,2,\cdots$ 和 $n=0,1,2,\cdots$，由于 $\sin mx\cos nx$ 是奇函数，所以$$\int_{-\pi}^{\pi}\sin mx\cos nx\,\mathrm{d}x=0.$$其次，对任何 $m=1,2,\cdots$ 和 $n=1,2,\cdots$，由于 $\sin mx\sin nx$ 是偶函数，$$\int_{-\pi}^{\pi}\sin mx\sin nx\,\mathrm{d}x=2\int_0^{\pi}\sin mx\sin nx\,\mathrm{d}x=\int_0^{\pi}\big[\cos(m-n)x-\cos(m+n)x\big]\mathrm{d}x=\begin{cases}0, & m\ne n,\\ \pi, & m=n.\end{cases}$$同理可证，对任何 $m=0,1,2,\cdots$ 和 $n=0,1,2,\cdots$，有$$\int_{-\pi}^{\pi}\cos mx\cos nx\,\mathrm{d}x=\begin{cases}0, & m\ne n,\\ \pi, & m=n\ne 0,\\ 2\pi, & m=n=0.\end{cases}$$由定义 7.3.1，这组函数确是 $[-\pi,\pi]$ 上的正交函数列。又由于 $2\pi$ 是这些函数的公共周期，由定理 7.3.6，即知这组函数是任意一个长度为 $2\pi$ 的区间上的正交函数列。

#### 习题（p264–267）

**习题 1** @264

设函数 $f(x)$ 连续，求下列函数 $F(x)$ 的导数：

（1）$F(x)=\int_x^b f(t)\,\mathrm{d}t$；　（2）$F(x)=\int_a^{\ln x}f(t)\,\mathrm{d}t$；

（3）$F(x)=\int_a^{\int_0^x\sin^2t\,\mathrm{d}t}\frac{1}{1+t^2}\,\mathrm{d}t$。

**习题 2** @264

求下列极限：

（1）$\lim\limits_{x\to 0}\dfrac{\int_0^x\cos t^2\,\mathrm{d}t}{x}$；　（2）$\lim\limits_{x\to 0}\dfrac{x^2}{\int_{\cos x}^1 e^{-w^2}\,\mathrm{d}w}$；

（3）$\lim\limits_{x\to+\infty}\dfrac{\int_0^x(\arctan v)^2\,\mathrm{d}v}{\sqrt{1+x^2}}$；　（4）$\lim\limits_{x\to+\infty}\dfrac{\left(\int_0^x e^{u^2}\,\mathrm{d}u\right)^2}{\int_0^x e^{2u^2}\,\mathrm{d}u}$。

**习题 3** @264

设 $f(x)$ 是 $[0,+\infty)$ 上的连续函数且恒有 $f(x)>0$，证明 $g(x)=\dfrac{\int_0^x tf(t)\,\mathrm{d}t}{\int_0^x f(t)\,\mathrm{d}t}$ 是定义在 $[0,+\infty)$ 上的单调增加函数。

**习题 4** @265

求函数 $f(x)=\int_0^x(t-1)(t-2)^2\,\mathrm{d}t$ 的极值。

**习题 5** @265

利用中值定理求下列极限：

（1）$\lim\limits_{n\to\infty}\int_0^1\dfrac{x^n}{1+x}\,\mathrm{d}x$；　（2）$\lim\limits_{n\to\infty}\int_n^{n+p}\dfrac{\sin x}{x}\,\mathrm{d}x\qquad(p\in\mathbf{N}^+)$。

**习题 6** @265

求下列定积分：

（1）$\int_0^1 x^2(2-x^2)^2\,\mathrm{d}x$；　（2）$\int_1^2\dfrac{(x-1)(x^2-x+1)}{2x^2}\,\mathrm{d}x$；

（3）$\int_0^2(2^x+3^x)^2\,\mathrm{d}x$；　（4）$\int_0^{\frac{1}{2}}x(1-4x^2)^{10}\,\mathrm{d}x$；

（5）$\int_{-1}^1\dfrac{(x+1)\,\mathrm{d}x}{(x^2+2x+5)^2}$；　（6）$\int_0^1\arcsin x\,\mathrm{d}x$；

（7）$\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}}\dfrac{x}{\cos^2x}\,\mathrm{d}x$；　（8）$\int_0^{\frac{\pi}{4}}x\tan^2x\,\mathrm{d}x$；

（9）$\int_0^{\frac{\pi}{2}}e^x\sin^2x\,\mathrm{d}x$；　（10）$\int_1^e\sin(\ln x)\,\mathrm{d}x$；

（11）$\int_0^1 x^2\arctan x\,\mathrm{d}x$；　（12）$\int_1^{e+1}x^2\ln(x-1)\,\mathrm{d}x$；

（13）$\int_0^{\sqrt{\ln 2}}x^3e^{-x^2}\,\mathrm{d}x$；　（14）$\int_0^1 e^{2\sqrt{x+1}}\,\mathrm{d}x$；

（15）$\int_0^1\dfrac{\mathrm{d}x}{\sqrt{1+e^{2x}}}$；　（16）$\int_{-\frac{1}{2}}^{\frac{1}{2}}\dfrac{\mathrm{d}x}{\sqrt{(1-x^2)^3}}$；

（17）$\int_0^1\left(\dfrac{x-1}{x+1}\right)^4\,\mathrm{d}x$；　（18）$\int_0^1\dfrac{x^2+1}{x^4+1}\,\mathrm{d}x$；

（19）$\int_1^{\sqrt{2}}\dfrac{\mathrm{d}x}{x\sqrt{1+x^2}}$；　（20）$\int_0^1 x\sqrt{\dfrac{x}{2-x}}\,\mathrm{d}x$。

**习题 7** @265

求下列极限：

（1）$\lim\limits_{n\to\infty}\left(\dfrac{1}{n^2}+\dfrac{2}{n^2}+\dfrac{3}{n^2}+\cdots+\dfrac{n-1}{n^2}\right)$；

（2）$\lim\limits_{n\to\infty}\dfrac{1^p+2^p+3^p+\cdots+n^p}{n^{p+1}}\qquad(p>0)$；

（3）$\lim\limits_{n\to\infty}\dfrac{1}{n}\left(\sin\dfrac{\pi}{n}+\sin\dfrac{2\pi}{n}+\cdots+\sin\dfrac{(n-1)\pi}{n}\right)$。

**习题 8** @265

求下列定积分：

（1）$\int_0^\pi\cos^n x\,\mathrm{d}x$；　（2）$\int_{-\pi}^\pi\sin^n x\,\mathrm{d}x$；

（3）$\int_0^a(a^2-x^2)^n\,\mathrm{d}x$；　（4）$\int_0^{\frac{1}{2}}x^2(1-4x^2)^{10}\,\mathrm{d}x$；

（5）$\int_0^1 x^n\ln^m x\,\mathrm{d}x$；　（6）$\int_1^e x\ln^n x\,\mathrm{d}x$。

**习题 9** @265

设 $f(x)$ 在 $[0,1]$ 上连续，证明：

（1）$\int_0^{\frac{\pi}{2}}f(\cos x)\,\mathrm{d}x=\int_0^{\frac{\pi}{2}}f(\sin x)\,\mathrm{d}x$；

（2）$\int_0^\pi xf(\sin x)\,\mathrm{d}x=\dfrac{\pi}{2}\int_0^\pi f(\sin x)\,\mathrm{d}x$。

**习题 10** @266

利用上题结果计算：

（1）$\int_0^\pi x\sin^4x\,\mathrm{d}x$；　（2）$\int_0^\pi\dfrac{x\sin x}{1+\cos^2x}\,\mathrm{d}x$；

（3）$\int_0^\pi\dfrac{x}{1+\sin^2x}\,\mathrm{d}x$。

**习题 11** @266

求下列定积分：

（1）$\int_0^6 x^2[x]\,\mathrm{d}x$；　（2）$\int_0^2\operatorname{sgn}(x-x^3)\,\mathrm{d}x$；

（3）$\int_0^1 x|x-a|\,\mathrm{d}x$；　（4）$\int_0^2[e^x]\,\mathrm{d}x$。

**习题 12** @266

设 $f(x)$ 在 $[a,b]$ 上可积且关于 $x=T$ 对称，这里 $a<T<b$。则$$\int_a^b f(x)\,\mathrm{d}x=\int_a^{2T-b}f(x)\,\mathrm{d}x+2\int_T^b f(x)\,\mathrm{d}x.$$并给出它的几何解释。

**习题 13** @266

设 $f(x)=\begin{cases}xe^{x^2},&x\geqslant 0,\\[8pt]\dfrac{1}{1+e^x},&x<0.\end{cases}$　计算 $I=\int_1^4 f(x-2)\,\mathrm{d}x$。

**习题 14** @266

设函数 $f(x)=\dfrac{1}{2}\int_0^x(x-t)^2g(t)\,\mathrm{d}t$，其中函数 $g(x)$ 在 $(-\infty,+\infty)$ 上连续，且 $g(1)=5$，$\int_0^1 g(t)\,\mathrm{d}t=2$，证明 $f'(x)=x\int_0^x g(t)\,\mathrm{d}t-\int_0^x tg(t)\,\mathrm{d}t$，并计算 $f''(1)$ 和 $f'''(1)$。

**习题 15** @266

设 $(0,+\infty)$ 上的连续函数 $f(x)$ 满足 $f(x)=\ln x-\int_1^e f(x)\,\mathrm{d}x$，求 $\int_1^e f(x)\,\mathrm{d}x$。

**习题 16** @266

设函数 $f(x)$ 连续，且 $\int_0^1 tf(2x-t)\,\mathrm{d}t=\dfrac{1}{2}\arctan(x^2)$，$f(1)=1$。求 $\int_1^2 f(x)\,\mathrm{d}x$。

**习题 17** @266

求 $\int_0^{n\pi}x|\sin x|\,\mathrm{d}x$，其中 $n$ 为正整数。

**习题 18** @266

设函数 $S(x)=\int_0^x|\cos t|\,\mathrm{d}t$，求 $\lim\limits_{x\to+\infty}\dfrac{S(x)}{x}$。

**习题 19** @266

设 $f(x)$ 在 $(0,+\infty)$ 上连续，且对于任何 $a>0$ 有$$g(x)=\int_x^{ax}f(t)\,\mathrm{d}t=\text{常数},\qquad x\in(0,+\infty).$$证明：$f(x)=\dfrac{c}{x}$，$x\in(0,+\infty)$，其中 $c$ 为常数。

**习题 20** @266

设 $f(x)$ 在 $(0,+\infty)$ 上连续，证明：$$\int_1^4 f\left(\frac{x}{2}+\frac{2}{x}\right)\frac{\ln x}{x}\,\mathrm{d}x=(\ln 2)\int_1^4 f\left(\frac{x}{2}+\frac{2}{x}\right)\frac{1}{x}\,\mathrm{d}x.$$

**习题 21** @266

设 $f'(x)$ 在 $[a,b]$ 上连续，证明：$$\max_{a\leqslant x\leqslant b}|f(x)|\leqslant\left|\frac{1}{b-a}\int_a^b f(x)\,\mathrm{d}x\right|+\int_a^b|f'(x)|\,\mathrm{d}x.$$

**习题 22** @266

设 $f(x)$ 在 $(-\infty,+\infty)$ 上连续，证明：$$\int_0^x f(u)(x-u)\,\mathrm{d}u=\int_0^x\left\{\int_0^u f(x)\,\mathrm{d}x\right\}\mathrm{d}u.$$

**习题 23** @266

设 $f(x)$ 在 $[0,a]$ 上二阶可导（$a>0$），且 $f''(x)\geqslant 0$，证明：$$\int_0^a f(x)\,\mathrm{d}x\geqslant af\left(\frac{a}{2}\right).$$

**习题 24** @266

设函数 $f(x)$ 在 $[0,1]$ 上二阶可导，且 $f''(x)\leqslant 0$，$x\in[0,1]$，证明：$$\int_0^1 f(x^2)\,\mathrm{d}x\leqslant f\left(\frac{1}{3}\right).$$

**习题 25** @267

设 $f(x)$ 为 $[0,2\pi]$ 上的单调减少函数，证明：对任何正整数 $n$ 成立$$\int_0^{2\pi}f(x)\sin nx\,\mathrm{d}x\geqslant 0.$$

**习题 26** @267

设函数 $f(x)$ 在 $[0,\pi]$ 上连续，且 $\int_0^\pi f(x)\,\mathrm{d}x=0$，$\int_0^\pi f(x)\cos x\,\mathrm{d}x=0$，证明：在 $(0,\pi)$ 内至少存在两个不同的点 $\xi_1,\xi_2$，使得 $f(\xi_1)=f(\xi_2)=0$。

### 7.4 定积分在几何计算中的应用（p267–286）

**注 (本节的任务)** @267

应用一元函数的定积分可解决求平面图形的面积、求曲线的弧长、求某些特殊的几何体的体积、求旋转曲面的面积等等类型的问题。至于一般几何体的体积和表面积，则要等学完多元函数的积分学后才能计算。

**注 (平面图形的面积)** @267

考虑由连续曲线 $y=f(x)$，直线 $x=a$，$x=b$ 和 $y=0$（即 $x$ 轴）所围区域的面积。当 $f(x)>0$ 时，面积为 $\int_a^b f(x)\,\mathrm{d}x$；当 $f(x)<0$ 时，面积为 $\int_a^b[-f(x)]\,\mathrm{d}x$。而当 $f(x)$ 在区间 $[a,b]$ 上不保持定号时，所要求的面积（如图 7.4.1 中阴影部分的面积）应为

$$S=\int_a^b |f(x)|\,\mathrm{d}x.$$

进一步，夹在连续曲线 $y=f(x)$ 和 $y=g(x)$ 之间、左右分别由直线 $x=a$，$x=b$ 界定的那部分区域的面积（如图 7.4.2）为

$$S=\int_a^b |f(x)-g(x)|\,\mathrm{d}x.$$

**例 7.4.1 (两抛物线围成的区域面积)** @267

计算由曲线 $y=x^2$ 和 $x=y^2$ 所围区域的面积。

解：求出曲线 $y=x^2$ 和 $x=y^2$ 的交点坐标为 $(0,0)$ 和 $(1,1)$，而在 $x\in[0,1]$ 中，$\sqrt{x}\ge x^2$（如图 7.4.3），因此所求的面积为

$$\int_0^1\left(\sqrt{x}-x^2\right)\mathrm{d}x=\left.\left(\frac{2}{3}x\sqrt{x}-\frac{1}{3}x^3\right)\right|_0^1=\frac{1}{3}.$$

**例 7.4.2 (等轴双曲线下的曲边三角形面积)** @268

设 $(x,y)$ 是等轴双曲线 $x^2-y^2=1$ 上的任意一点，求由双曲线与连接点 $(x,y)$ 和原点的线段、连接点 $(x,-y)$ 和原点的线段所围成的曲边三角形的面积 $t$（如图 7.4.4）。

解：不妨设 $x>0$，利用对称性，可求出位于第一象限的那部分面积再乘以 2。而对那部分面积，可以先求出由双曲线、$x$ 轴及过点 $(x,y)$ 并与 $y$ 轴平行的直线所围区域的面积，再用大三角形的面积 $\dfrac{xy}{2}$ 减去它：

$$ \begin{aligned} t&=2\left(\frac{xy}{2}-\int_1^x\sqrt{u^2-1}\,\mathrm{d}u\right)\\ &=xy-\left(x\sqrt{x^2-1}-\ln\left|x+\sqrt{x^2-1}\right|\right)\\ &=xy-xy+\ln(x+y)=\ln(x+y). \end{aligned} $$

由此得到 $x+y=\mathrm{e}^t$，由于 $x^2-y^2=1$，两式相除便有 $x-y=\mathrm{e}^{-t}$，于是解得

$$ \begin{cases} x=\dfrac{\mathrm{e}^t+\mathrm{e}^{-t}}{2}=\operatorname{ch} t,\\[2mm] y=\dfrac{\mathrm{e}^t-\mathrm{e}^{-t}}{2}=\operatorname{sh} t. \end{cases} $$

**注 (双曲函数名称的由来)** @269

三角函数又统称为圆函数，这是因为，若在单位圆上取点 $(x,y)$ 和 $(x,-y)$，类似地考虑由圆弧与连接点 $(x,y)$ 和原点的线段、连接点 $(x,-y)$ 和原点的线段所围成的扇形（如图 7.4.5），设扇形的面积为 $t$，则有熟知的结论

$$ \begin{cases} x=\cos t,\\ y=\sin t. \end{cases} $$

两相比较，就不难明白，为什么要把 $y=\operatorname{sh} x$、$y=\operatorname{ch} x$ 统称为双曲函数，并分别冠以双曲正弦和双曲余弦的名称。

**注 (参数方程下的面积公式)** @269

若 $y=f(x)$ 是用参数形式

$$ \begin{cases} x=x(t),\\ y=y(t), \end{cases}\qquad t\in[T_1,T_2] $$

表达的，$x(t)$ 在 $[T_1,T_2]$ 上具有连续导数，且 $x'(t)\ne 0$，那么用换元法可证，所求的面积可表示成

$$S=\int_{T_1}^{T_2}|y(t)x'(t)|\,\mathrm{d}t.$$

**例 7.4.3 (椭圆的面积)** @269

求椭圆 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ 的面积。

解：利用对称性，只求第一象限的那一块面积（如图 7.4.6）。将椭圆写成参数方程形式

$$ \begin{cases} x=a\cos t,\\ y=b\sin t, \end{cases} $$

则当 $x$ 从 $0$ 变到 $a$ 时，$t$ 从 $\dfrac{\pi}{2}$ 变到 $0$，所以

$$\frac{S}{4}=ab\int_{\frac{\pi}{2}}^{0}\sin t(\cos t)'\,\mathrm{d}t=ab\int_0^{\frac{\pi}{2}}\sin^2 t\,\mathrm{d}t=\frac{\pi}{4}ab,$$

即

$$S=\pi ab.$$

**例 7.4.4 (旋轮线一拱与 $x$ 轴围成的面积)** @269

求旋轮线（摆线）

$$ \begin{cases} x=a(t-\sin t),\\ y=a(1-\cos t), \end{cases}\qquad t\in[0,2\pi] $$

与 $x$ 轴所围区域的面积（如图 7.4.7）。

解：

$$S=a^2\int_0^{2\pi}(1-\cos t)^2\,\mathrm{d}t=a^2\int_0^{2\pi}\left(1-2\cos t+\frac{1+\cos 2t}{2}\right)\mathrm{d}t=3\pi a^2.$$

**注 (极坐标下的面积公式)** @270

设曲线的极坐标方程 $r=r(\theta)$ 是区间 $[\alpha,\beta]$ 上的连续函数（$\beta-\alpha\le 2\pi$），求由两条极径 $\theta=\alpha$、$\theta=\beta$ 与 $r=r(\theta)$ 围成的图形的面积 $S$。

在 $[\alpha,\beta]$ 中取一系列的分点 $\theta_i$，满足

$$\alpha=\theta_0<\theta_1<\theta_2<\cdots<\theta_n=\beta.$$

记 $\Delta\theta_i=\theta_i-\theta_{i-1}$，在每个 $[\theta_{i-1},\theta_i]$ 上任取一点 $\xi_i$，用半径为 $r(\xi_i)$、圆心角为 $\Delta\theta_i$ 的小扇形的面积 $\dfrac{1}{2}r^2(\xi_i)\Delta\theta_i$ 近似代替相应的小曲边扇形的面积（如图 7.4.8），那么

$$S\approx\frac{1}{2}\sum_{i=1}^n r^2(\xi_i)\Delta\theta_i.$$

因为 $r=r(\theta)$ 在 $[\alpha,\beta]$ 中连续，所以 $\dfrac{1}{2}r^2(\theta)$ 在 $[\alpha,\beta]$ 上可积。令小扇形的圆心角的最大值 $\lambda=\max\limits_{1\le i\le n}(\Delta\theta_i)\to 0$，即得

$$S=\frac{1}{2}\lim_{\lambda\to 0}\sum_{i=1}^n r^2(\xi_i)\Delta\theta_i=\frac{1}{2}\int_\alpha^\beta r^2(\theta)\,\mathrm{d}\theta,$$

这就是极坐标下的求面积公式。

**例 7.4.5 (双曲螺线扫过的面积)** @270

求双曲螺线 $r\theta=a$ 当 $\theta$ 从 $\dfrac{\pi}{4}$ 变到 $2\pi+\dfrac{\pi}{4}$ 时，极径 $r$ 扫过的面积（如图 7.4.9）。

解：直接用极坐标下的求面积公式，

$$S=\frac{a^2}{2}\int_{\frac{\pi}{4}}^{2\pi+\frac{\pi}{4}}\frac{1}{\theta^2}\,\mathrm{d}\theta=\frac{a^2}{2}\left.\left(-\frac{1}{\theta}\right)\right|_{\frac{\pi}{4}}^{2\pi+\frac{\pi}{4}}=\frac{16a^2}{9\pi}.$$

**例 7.4.6 (三叶玫瑰线的面积)** @270

求三叶玫瑰线 $r=a\sin 3\theta$，$\theta\in[0,\pi]$（如图 7.4.10）所围区域的面积。

解：由对称性，我们只求半叶“玫瑰”的面积，这时 $\theta$ 的变化范围是 $\left[0,\dfrac{\pi}{6}\right]$。

$$S=6\cdot\frac{a^2}{2}\int_0^{\frac{\pi}{6}}\sin^2 3\theta\,\mathrm{d}\theta=a^2\int_0^{\frac{\pi}{2}}\sin^2\varphi\,\mathrm{d}\varphi=\frac{\pi a^2}{4}.$$

**注 (弧长的定义)** @271

设平面曲线的参数方程为

$$ \begin{cases} x=x(t),\\ y=y(t), \end{cases}\qquad t\in[T_1,T_2]. $$

对区间 $[T_1,T_2]$ 作划分

$$T_1=t_0<t_1<t_2<\cdots<t_n=T_2,$$

得到这条曲线上（如图 7.4.11）顺次排列的 $n+1$ 个点 $P_0,P_1,\cdots,P_n$，$P_i=(x(t_i),y(t_i))$。用 $\overline{P_{i-1}P_i}$ 表示联结点 $P_{i-1}$ 和 $P_i$ 的直线段的长度，那么相应的折线的长度可以表示为 $\sum\limits_{i=1}^n\overline{P_{i-1}P_i}$。

若当 $\lambda=\max\limits_{1\le i\le n}(\Delta t_i)\to 0$ 时，极限 $\lim\limits_{\lambda\to 0}\sum\limits_{i=1}^n\overline{P_{i-1}P_i}$ 存在，且极限值与区间 $[T_1,T_2]$ 的划分无关，则称这条曲线是**可求长的**，并将此极限值

$$l=\lim_{\lambda\to 0}\sum_{i=1}^n\overline{P_{i-1}P_i}$$

称为该条曲线的**弧长**。

我国古代数学家刘徽、祖冲之等人用“割圆术”求圆周率 $\pi$，用的也正是这样的思想方法。按定义得到的和式 $\sum\limits_{i=1}^n\overline{P_{i-1}P_i}$ 并非是 Riemann 和 $\sum\limits_{i=1}^n f(\xi_i)\Delta t_i$ 的形式，为了能够用定积分来求弧长，首先必须将它化成 Riemann 和的形式。

**定义 7.4.1 (光滑曲线)** @271

若 $x'(t)$ 和 $y'(t)$ 在 $[T_1,T_2]$ 上连续，且 $[x'(t)]^2+[y'(t)]^2\ne 0$，则由参数方程

$$ \begin{cases} x=x(t),\\ y=y(t), \end{cases}\qquad t\in[T_1,T_2] $$

确定的曲线称为**光滑曲线**。

光滑曲线上的切线是连续变动的。

**定理 7.4.1 (弧长公式)** @271

若由参数方程

$$ \begin{cases} x=x(t),\\ y=y(t), \end{cases}\qquad t\in[T_1,T_2] $$

确定的曲线是光滑曲线，则它是可求长的，其弧长为

$$l=\int_{T_1}^{T_2}\sqrt{[x'(t)]^2+[y'(t)]^2}\,\mathrm{d}t.$$

**注 (弧长的微分与各种坐标下的公式)** @272

由弧长公式，将

$$\mathrm{d}l=\sqrt{[x'(t)]^2+[y'(t)]^2}\,\mathrm{d}t$$

称为**弧长的微分**。

当曲线采用直角坐标系下的显式方程 $y=f(x)$，$x\in[a,b]$ 时，容易得到相应的弧长公式

$$l=\int_a^b\sqrt{1+[f'(x)]^2}\,\mathrm{d}x.$$

当曲线采用极坐标方程 $r=r(\theta)$，$\theta\in[\alpha,\beta]$ 时，由于 $x=r(\theta)\cos\theta$，$y=r(\theta)\sin\theta$，因此

$$x'(\theta)=r'(\theta)\cos\theta-r(\theta)\sin\theta,\qquad y'(\theta)=r'(\theta)\sin\theta+r(\theta)\cos\theta,$$

所以 $[x'(\theta)]^2+[y'(\theta)]^2=[r(\theta)]^2+[r'(\theta)]^2$，于是

$$l=\int_\alpha^\beta\sqrt{[r(\theta)]^2+[r'(\theta)]^2}\,\mathrm{d}\theta.$$

**例 7.4.7 (半径为 $a$ 的圆的周长)** @273

解法一：采用直角坐标系下的显式方程 $y=\sqrt{a^2-x^2}$，只求第一象限部分。

$$l=4\int_0^a\sqrt{1+[f'(x)]^2}\,\mathrm{d}x=4a\int_0^a\frac{\mathrm{d}x}{\sqrt{a^2-x^2}}=4a\cdot\left.\arcsin\frac{x}{a}\right|_0^a=2\pi a.$$

解法二：采用直角坐标系下的参数方程

$$ \begin{cases} x=a\cos t,\\ y=a\sin t, \end{cases} $$

同样只求第一象限部分，

$$l=4a\int_0^{\frac{\pi}{2}}\sqrt{\cos^2 t+\sin^2 t}\,\mathrm{d}t=2\pi a.$$

解法三：采用极坐标方程 $r=a$，$\theta\in[0,2\pi]$，这时 $r'=0$，因此

$$l=\int_0^{2\pi}\sqrt{[r(\theta)]^2+[r'(\theta)]^2}\,\mathrm{d}\theta=a\int_0^{2\pi}\mathrm{d}\theta=2\pi a.$$

一般来说，采用不同的方程形式求曲线的弧长，难易程度会有所不同。

**例 7.4.8 (旋轮线一拱的弧长)** @273

求旋轮线一拱的弧长（如图 7.4.7）。

解：

$$l=a\int_0^{2\pi}\sqrt{(1-\cos t)^2+\sin^2 t}\,\mathrm{d}t=\sqrt{2}a\int_0^{2\pi}\sqrt{1-\cos t}\,\mathrm{d}t=2a\int_0^{2\pi}\sin\frac{t}{2}\,\mathrm{d}t=8a.$$

**注 (空间曲线的弧长)** @273

用同样的方法，可将定理 7.4.1 的结论推广到求空间曲线的弧长上去。设 $x'(t)$、$y'(t)$、$z'(t)$ 在 $[T_1,T_2]$ 上连续，且 $[x'(t)]^2+[y'(t)]^2+[z'(t)]^2\ne 0$，则由参数方程

$$ \begin{cases} x=x(t),\\ y=y(t),\\ z=z(t), \end{cases}\qquad t\in[T_1,T_2] $$

确定的曲线的弧长为

$$l=\int_{T_1}^{T_2}\sqrt{[x'(t)]^2+[y'(t)]^2+[z'(t)]^2}\,\mathrm{d}t.$$

**例 7.4.9 (圆锥螺线第一圈的长度)** @273

求圆锥螺线

$$ \begin{cases} x=at\cos t,\\ y=-at\sin t,\\ z=bt \end{cases} $$

（如图 7.4.12）第一圈的长度。

解：

$$ \begin{aligned} l&=\int_0^{2\pi}\sqrt{a^2[\cos t-t\sin t]^2+a^2[-\sin t-t\cos t]^2+b^2}\,\mathrm{d}t\\ &=\int_0^{2\pi}\sqrt{a^2t^2+a^2+b^2}\,\mathrm{d}t\\ &=\frac{a}{2}\left.\left(t\sqrt{t^2+s^2}+s^2\ln\left|t+\sqrt{t^2+s^2}\right|\right)\right|_0^{2\pi}\qquad\left(\text{记}\ \frac{b^2}{a^2}+1=s^2\right)\\ &=a\left(\pi\sqrt{4\pi^2+s^2}+\frac{s^2}{2}\ln\frac{2\pi+\sqrt{4\pi^2+s^2}}{s}\right). \end{aligned} $$

当 $b=0$ 时，圆锥螺线退化为平面上的 Archimedes 螺线（如图 7.4.13），此时 $s^2=1$，因此

$$l=\frac{a}{2}\left[2\pi\sqrt{4\pi^2+1}+\ln\left(2\pi+\sqrt{4\pi^2+1}\right)\right],$$

这正是 Archimedes 螺线 $r=a\theta$ 第一圈的长度。

**注 (截面积已知的几何体的体积)** @274

设三维空间中的一个几何体夹在平面 $x=a$ 和 $x=b$ 之间，若对于任意 $x\in[a,b]$，过 $x$ 点且与 $x$ 轴垂直的平面与该几何体相截，截面的面积 $A(x)$ 是已知的，且 $A(x)$ 又是 $[a,b]$ 上的连续函数，则可以用定积分计算出它的体积（如图 7.4.14）。

对区间 $[a,b]$ 作划分

$$a=x_0<x_1<x_2<\cdots<x_n=b,$$

记小区间 $[x_{i-1},x_i]$ 的长度为 $\Delta x_i=x_i-x_{i-1}$。在每个小区间上取一点 $\xi_i$，用底面积为 $A(\xi_i)$、高为 $\Delta x_i$ 的柱体体积近似代替夹在平面 $x=x_{i-1}$ 和 $x=x_i$ 之间的那块小几何体的体积，那么这些柱体体积之和

$$\sum_{i=1}^n A(\xi_i)\Delta x_i$$

就是整个几何体体积的近似。由于 $A(x)$ 在 $[a,b]$ 上连续，当 $\lambda=\max\limits_{1\le i\le n}(\Delta x_i)\to 0$ 时，即知

$$V=\lim_{\lambda\to 0}\sum_{i=1}^n A(\xi_i)\Delta x_i=\int_a^b A(x)\,\mathrm{d}x$$

就是所要求的几何体的体积。

**注 (祖暅原理与 Cavalieri 原理)** @275

据《九章算术》记载，我国南北朝时的数学家祖暅（祖冲之之子）在求出球的体积的同时，得到了一个重要的结论（后人称之为“祖暅原理”）：“夫叠棊成立积，缘幂势既同，则积不容异。”用现在的话来讲，一个几何体（“立积”）是由一系列很薄的小片（“棊”）叠成的；若两个几何体相应的小片的截面积（“幂势”）都相同，那它们的体积（“积”）必然相等。这一结论与上述求体积公式的推导思想是相同的。

意大利数学家 Cavalieri 在 1635 年得到了同样的结论，但比祖暅迟了一千多年。

**例 7.4.10 (斜截圆柱的体积)** @275

已知一个直圆柱体的底面半径为 $a$，平面 $P_1$ 过其底面圆周上的一点，且与其底面所在的平面 $P_2$ 成夹角 $\theta$，求圆柱体被 $P_1$ 与 $P_2$ 所截得的那部分的体积。

解：先建立坐标系。将平面 $P_2$ 取成 $xy$ 平面，并使得圆柱体底面的圆心与原点重合，同时让 $P_1$ 与圆柱体底面圆周的交点落在 $y$ 轴上（如图 7.4.15）。

对于任意 $y\in[-a,a]$，过 $y$ 点且与 $y$ 轴垂直的平面与该几何体的截面是一个竖立的矩形，它的底为 $2\sqrt{a^2-y^2}$，高为 $(y+a)\tan\theta$，于是

$$A(y)=2\sqrt{a^2-y^2}\,(y+a)\cdot\tan\theta,$$

因此所求的体积为

$$V=2\tan\theta\left(\int_{-a}^a y\sqrt{a^2-y^2}\,\mathrm{d}y+a\int_{-a}^a\sqrt{a^2-y^2}\,\mathrm{d}y\right).$$

容易看出，括号内的第一项是一个奇函数在对称区间上的积分，其值为 $0$，第二项中的积分恰为上半圆的面积，即得到

$$V=\pi a^3\tan\theta.$$

若采用以与 $x$ 轴垂直的平面与几何体相截，截面是一个直角梯形，处理就会麻烦很多。由此可见，对几何体作截面的方式与计算是否简便关系很大，在实际计算时要根据具体情况仔细分析，找到最简便的方案。

**注 (旋转体的体积)** @275

公式

$$V=\int_a^b A(x)\,\mathrm{d}x$$

的一个很重要的用途是计算旋转体的体积。

设函数 $f(x)$ 在 $[a,b]$ 上连续。对于由 $0\le y\le|f(x)|$ 与 $a\le x\le b$ 所界定的那块平面图形绕 $x$ 轴旋转一周得到的旋转体，若用过多 $x$ 点且与 $x$ 轴垂直的平面去截，得到的截面显然是一个半径为 $|f(x)|$ 的圆（如图 7.4.16），因此它的面积为 $A(x)=\pi[f(x)]^2$，所以该旋转体的体积计算公式为

$$V=\pi\int_a^b[f(x)]^2\,\mathrm{d}x.$$

设曲线的参数方程为

$$ \begin{cases} x=x(t),\\ y=y(t), \end{cases}\qquad t\in[T_1,T_2]. $$

假设在 $[T_1,T_2]$ 上，$x'(t)$ 和 $y(t)$ 连续，且 $x'(t)\ne 0$。对上式作变量代换，即得到相应的旋转体的体积公式

$$V=\pi\int_{T_1}^{T_2}y^2(t)|x'(t)|\,\mathrm{d}t.$$

**例 7.4.11 (半径为 $a$ 的球的体积)** @276

解：即求上半圆周 $y=\sqrt{a^2-x^2}$ 与 $x$ 轴围成的那半个圆绕 $x$ 轴旋转一周所得的旋转体的体积，

$$V=\pi\int_{-a}^a(a^2-x^2)\,\mathrm{d}x=\pi\left.\left(a^2x-\frac{x^3}{3}\right)\right|_{-a}^a=\frac{4}{3}\pi a^3.$$

**例 7.4.12 (旋轮线一拱绕 $x$ 轴旋转所得旋转体的体积)** @276

解：将旋轮线的参数方程代入求旋转体体积的公式

$$ \begin{aligned} V&=\pi\int_{T_1}^{T_2}y^2(t)|x'(t)|\,\mathrm{d}t\\ &=\pi a^3\int_0^{2\pi}(1-\cos t)^3\,\mathrm{d}t=5\pi^2a^3. \end{aligned} $$

**注 (极坐标下旋转体的体积)** @276

极坐标下由 $0\le r\le r(\theta)$（$\theta\in[\alpha,\beta]\subset[0,\pi]$）所表示的区域绕极轴旋转一周所得的旋转体的体积为

$$V=\frac{2\pi}{3}\int_\alpha^\beta r^3(\theta)\sin\theta\,\mathrm{d}\theta.$$

**注 (旋转曲面的面积)** @277

设平面上一段光滑曲线

$$ \begin{cases} x=x(t),\\ y=y(t), \end{cases}\qquad t\in[T_1,T_2] $$

在 $[T_1,T_2]$ 上 $y(t)\ge 0$，它绕 $x$ 轴旋转一周得到一个旋转曲面（如图 7.4.17）。

对区间 $[T_1,T_2]$ 作划分 $T_1=t_0<t_1<t_2<\cdots<t_n=T_2$，由此得到曲线上顺次排列的 $n+1$ 个点 $P_0,P_1,\cdots,P_n$，$P_i=(x(t_i),y(t_i))$。记 $\Delta S_i$ 是联结 $P_{i-1}$ 和 $P_i$ 的直线段绕 $x$ 轴旋转一周得到的圆台侧面的面积，则

$$\Delta S_i=\pi[y(t_{i-1})+y(t_i)]\cdot\overline{P_{i-1}P_i}.$$

若当 $\lambda=\max\limits_{1\le i\le n}(\Delta t_i)\to 0$ 时，极限

$$\lim_{\lambda\to 0}\sum_{i=1}^n\Delta S_i=\pi\lim_{\lambda\to 0}\sum_{i=1}^n[y(t_{i-1})+y(t_i)]\cdot\overline{P_{i-1}P_i}$$

存在，且极限值与区间 $[T_1,T_2]$ 的划分无关，则称极限值

$$S=\lim_{\lambda\to 0}\sum_{i=1}^n\Delta S_i=\pi\lim_{\lambda\to 0}\sum_{i=1}^n[y(t_{i-1})+y(t_i)]\cdot\overline{P_{i-1}P_i}$$

为该段曲线绕 $x$ 轴旋转一周所得到的**旋转曲面的面积**。

这也不是 Riemann 和的极限，但和求曲线长度时的讨论一样，可以得到

$$S=2\pi\int_{T_1}^{T_2}y(t)\sqrt{[x'(t)]^2+[y'(t)]^2}\,\mathrm{d}t.$$

利用弧长的微分公式，也可以将上式写成

$$S=2\pi\int_{T_1}^{T_2}y(t)\,\mathrm{d}l.$$

由此入手可导出在直角坐标方程 $y=f(x)$ 和极坐标方程 $r=r(\theta)$ 下旋转曲面面积的相应公式。

**例 7.4.13 (半径为 $a$ 的球的表面积)** @277

解：此即为求半径为 $a$ 的圆的上半部分 $y=\sqrt{a^2-x^2}$ 绕 $x$ 轴旋转一周所得的旋转曲面的面积，因此

$$S=2\pi\int_{-a}^a f(x)\sqrt{1+[f'(x)]^2}\,\mathrm{d}x=2\pi a\int_{-a}^a\frac{\sqrt{a^2-x^2}}{\sqrt{a^2-x^2}}\,\mathrm{d}x=4\pi a^2.$$

**例 7.4.14 (旋轮线一拱绕 $x$ 轴旋转所得曲面的面积)** @277

解：将旋轮线的参数方程代入求旋转曲面面积的公式

$$ \begin{aligned} S&=2\pi a^2\int_0^{2\pi}(1-\cos t)\sqrt{(1-\cos t)^2+\sin^2 t}\,\mathrm{d}t\\ &=2\sqrt{2}\pi a^2\int_0^{2\pi}(1-\cos t)\sqrt{1-\cos t}\,\mathrm{d}t\\ &=16\pi a^2\int_0^{2\pi}\sin^3\frac{t}{2}\,\mathrm{d}\left(\frac{t}{2}\right)=\frac{64}{3}\pi a^2. \end{aligned} $$

**附录 (本节计算公式简表)** @278

将本节得到的计算公式列成简表，使用时务必注意它们的使用范围和条件，尤其是采用参数方程时积分上下限的取法。

**直角坐标显式方程** $y=f(x)$，$x\in[a,b]$：

- 平面图形面积：$\displaystyle\int_a^b f(x)\,\mathrm{d}x$；- 弧长微分：$\mathrm{d}l=\sqrt{1+[f'(x)]^2}\,\mathrm{d}x$；- 曲线弧长：$\displaystyle\int_a^b\sqrt{1+[f'(x)]^2}\,\mathrm{d}x$；- 旋转体体积：$\displaystyle\pi\int_a^b[f(x)]^2\,\mathrm{d}x$；- 旋转曲面面积：$\displaystyle 2\pi\int_a^b|f(x)|\sqrt{1+[f'(x)]^2}\,\mathrm{d}x$。

**直角坐标参数方程** $x=x(t)$，$y=y(t)$，$t\in[T_1,T_2]$：

- 平面图形面积：$\displaystyle\int_{T_1}^{T_2}|y(t)x'(t)|\,\mathrm{d}t$；- 弧长微分：$\mathrm{d}l=\sqrt{[x'(t)]^2+[y'(t)]^2}\,\mathrm{d}t$；- 曲线弧长：$\displaystyle\int_{T_1}^{T_2}\sqrt{[x'(t)]^2+[y'(t)]^2}\,\mathrm{d}t$；- 旋转体体积：$\displaystyle\pi\int_{T_1}^{T_2}y^2(t)|x'(t)|\,\mathrm{d}t$；- 旋转曲面面积：$\displaystyle 2\pi\int_{T_1}^{T_2}|y(t)|\sqrt{x'^2(t)+y'^2(t)}\,\mathrm{d}t$。

**极坐标方程** $r=r(\theta)$，$\theta\in[\alpha,\beta]$：

- 平面图形面积：$\displaystyle\frac{1}{2}\int_\alpha^\beta r^2(\theta)\,\mathrm{d}\theta$；- 弧长微分：$\mathrm{d}l=\sqrt{r^2(\theta)+r'^2(\theta)}\,\mathrm{d}\theta$；- 曲线弧长：$\displaystyle\int_\alpha^\beta\sqrt{r^2(\theta)+r'^2(\theta)}\,\mathrm{d}\theta$；- 旋转体体积：$\displaystyle\frac{2}{3}\pi\int_\alpha^\beta r^3(\theta)\sin\theta\,\mathrm{d}\theta$；- 旋转曲面面积：$\displaystyle 2\pi\int_\alpha^\beta r(\theta)\sin\theta\sqrt{r^2(\theta)+r'^2(\theta)}\,\mathrm{d}\theta$。

**注 (平均曲率与曲率)** @279

在几何学和许多实际问题中，常常需要考虑曲线的弯曲程度。例如在铁路设计时，在拐弯处就不能让其弯曲程度太大，否则火车在运行时就会出现危险。

考察如图 7.4.18 所示的两条光滑曲线 $C$ 和 $C'$ 上的曲线段 $\overset{\frown}{AB}$ 和 $\overset{\frown}{A'B'}$，它们的弧长分别记为 $\Delta s$ 与 $\Delta s'$。当动点从 $A$ 点沿曲线段 $\overset{\frown}{AB}$ 运动到 $B$ 点时，$A$ 点的切线 $\tau_A$ 也随着转动到 $B$ 点的切线 $\tau_B$，记这两条切线之间的夹角为 $\Delta\varphi$（它等于 $\tau_B$ 和 $x$ 轴的交角与 $\tau_A$ 和 $x$ 轴的交角之差），同样地，记曲线段 $\overset{\frown}{A'B'}$ 的两个端点 $A'$、$B'$ 处的切线 $\tau_{A'}$ 和 $\tau_{B'}$ 的夹角为 $\Delta\varphi'$。

显然，当弧的长度相同时，则切线间的夹角愈大，曲线的弯曲程度就愈大；而当切线间的夹角相同时，则弧的长度愈小，同样曲线的弯曲程度就愈大。也就是说，如果 $\Delta s'=\Delta s$，而 $\Delta\varphi'>\Delta\varphi$，那么可以认为 $\overset{\frown}{A'B'}$ 的弯曲程度比 $\overset{\frown}{AB}$ 的弯曲程度大；反之，如果 $\Delta\varphi'=\Delta\varphi$，而 $\Delta s'<\Delta s$，那么同样可以认为 $\overset{\frown}{A'B'}$ 的弯曲程度比 $\overset{\frown}{AB}$ 的弯曲程度大。

因此定义

$$\bar{K}=\left|\frac{\Delta\varphi}{\Delta s}\right|$$

为曲线段 $\overset{\frown}{AB}$ 的**平均曲率**，它刻画了曲线段 $\overset{\frown}{AB}$ 的平均弯曲程度。平均曲率只描写了曲线 $C$ 在这一段的“平均弯曲程度”。$B$ 越接近于 $A$，即 $\Delta s$ 越小，$\overset{\frown}{AB}$ 弧的平均曲率就越能精确刻画曲线 $C$ 在 $A$ 处的弯曲程度，因此定义

$$K=\lim_{\Delta s\to 0}\left|\frac{\Delta\varphi}{\Delta s}\right|=\left|\frac{\mathrm{d}\varphi}{\mathrm{d}s}\right|$$

为曲线 $C$ 在 $A$ 点的**曲率**（如果该式中的极限存在的话）。这里取绝对值是为了使曲率不为负数。

**注 (曲率圆、曲率半径与曲率中心)** @279

设曲线 $C$ 在点 $A$ 处的曲率 $K\ne 0$，若过 $A$ 点作一个半径为 $\dfrac{1}{K}$ 的圆，使它在 $A$ 点处与曲线 $C$ 有相同的切线，并在 $A$ 点附近与该曲线位于切线的同侧（如图 7.4.19）。我们把这个圆称为曲线 $C$ 在点 $A$ 处的**曲率圆**或**密切圆**。

曲率圆的半径 $R=\dfrac{1}{K}$ 和圆心 $A_0$ 分别称为曲线 $C$ 在点 $A$ 处的**曲率半径**和**曲率中心**。由曲率圆的定义可以知道，曲线 $C$ 在点 $A$ 处与曲率圆既有相同的切线，又有相同的曲率和凸性。

**注 (曲率的计算公式)** @280

设光滑曲线由参数方程

$$ \begin{cases} x=x(t),\\ y=y(t), \end{cases}\qquad \alpha\le t\le\beta $$

确定，且 $x(t)$，$y(t)$ 有二阶导数。对于每个 $t\in[\alpha,\beta]$，曲线在对应点的切线斜率为

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{y'(t)}{x'(t)}=\tan\varphi,$$

其中 $\varphi$ 是该切线与 $x$ 轴的夹角，由 $\varphi=\arctan\dfrac{y'(t)}{x'(t)}$，即可得到

$$\frac{\mathrm{d}\varphi}{\mathrm{d}t}=\frac{x'(t)y''(t)-x''(t)y'(t)}{x'^2(t)+y'^2(t)}.$$

另外，由弧长的微分公式知

$$\frac{\mathrm{d}s}{\mathrm{d}t}=\sqrt{x'^2(t)+y'^2(t)},$$

于是

$$K=\left|\frac{\mathrm{d}\varphi}{\mathrm{d}s}\right|=\left|\frac{\dfrac{\mathrm{d}\varphi}{\mathrm{d}t}}{\dfrac{\mathrm{d}s}{\mathrm{d}t}}\right|=\frac{|x'(t)y''(t)-x''(t)y'(t)|}{\left(x'^2(t)+y'^2(t)\right)^{\frac{3}{2}}}.$$

这就是曲率的计算公式。特别地，如果曲线由 $y=y(x)$ 表示，且 $y(x)$ 有二阶导数，那么相应的计算公式为

$$K=\frac{|y''|}{\left(1+y'^2\right)^{\frac{3}{2}}}.$$

容易知道，直线上曲率处处为 $0$。

**例 7.4.15 (椭圆的曲率)** @280

求椭圆 $x=a\cos t$，$y=b\sin t$（$0\le t\le 2\pi$）上曲率最大和最小的点（$0<b\le a$）。

解：由于

$$x'=-a\sin t,\quad x''=-a\cos t,\quad y'=b\cos t,\quad y''=-b\sin t,$$

因此

$$K=\frac{|x'y''-x''y'|}{\left(x'^2+y'^2\right)^{\frac{3}{2}}}=\frac{|ab\sin^2 t+ab\cos^2 t|}{\left(a^2\sin^2 t+b^2\cos^2 t\right)^{\frac{3}{2}}}=\frac{ab}{\left[(a^2-b^2)\sin^2 t+b^2\right]^{\frac{3}{2}}}.$$

因此当 $a>b>0$ 时，椭圆上在 $t=0,\pi$ 对应的点，即长轴的两个端点，曲率最大；在 $t=\dfrac{\pi}{2},\dfrac{3\pi}{2}$ 对应的点，即短轴的两个端点，曲率最小。

当 $a=b=R$ 时（这时椭圆成为半径为 $R$ 的圆），$K=1/R$，即圆上各点处的曲率相同，其值为圆半径的倒数，而曲率半径正好是 $R$。

**例 7.4.16 (悬链线的曲率)** @281

求悬链线

$$y=\frac{a}{2}\left(\mathrm{e}^{\frac{x}{a}}+\mathrm{e}^{-\frac{x}{a}}\right)$$

的曲率（$a>0$）。

解：易知

$$y'=\frac{1}{2}\left(\mathrm{e}^{\frac{x}{a}}-\mathrm{e}^{-\frac{x}{a}}\right),\qquad y''=\frac{1}{2a}\left(\mathrm{e}^{\frac{x}{a}}+\mathrm{e}^{-\frac{x}{a}}\right)=\frac{y}{a^2}.$$

由于 $y>0$ 及

$$\sqrt{1+y'^2}=\sqrt{1+\frac{1}{4}\left(\mathrm{e}^{\frac{x}{a}}-\mathrm{e}^{-\frac{x}{a}}\right)^2}=\frac{y}{a},$$

所以

$$K=\frac{|y''|}{\left(1+y'^2\right)^{\frac{3}{2}}}=\left.\frac{y}{a^2}\right/\left(\frac{y}{a}\right)^3=\frac{a}{y^2}=\frac{4}{a\left(\mathrm{e}^{\frac{x}{a}}+\mathrm{e}^{-\frac{x}{a}}\right)^2}.$$

**附录 (常用几何曲线图示（一）)** @284

（1）Archimedes 螺线 $r=a\theta$（又称等速螺线）；（2）对数螺线 $r=a\mathrm{e}^\theta$（又称等角螺线）；（3）双曲螺线 $r\theta=a$；（4）圆的渐开线

$$ \begin{cases} x=a(\cos t+t\sin t),\\ y=a(\sin t-t\cos t); \end{cases} $$

（5）摆线

$$ \begin{cases} x=a(t-\sin t),\\ y=a(1-\cos t) \end{cases} $$

（又称旋轮线）；（6）星形线

$$ \begin{cases} x=a\cos^3 t,\\ y=a\sin^3 t \end{cases}\qquad\left(\text{或}\ x^{\frac{2}{3}}+y^{\frac{2}{3}}=a^{\frac{2}{3}}\right). $$

**附录 (常用几何曲线图示（二）)** @285

（7）三叶玫瑰线 $r=a\cos 3\theta$；（8）三叶玫瑰线 $r=a\sin 3\theta$；（9）四叶玫瑰线 $r=a\cos 2\theta$；（10）四叶玫瑰线 $r=a\sin 2\theta$；（11）双纽线 $r^2=a^2\cos 2\theta$（或 $(x^2+y^2)^2=a^2(x^2-y^2)$）；（12）心脏线 $r=a(1-\cos\theta)$（或 $x^2+y^2+ax=a\sqrt{x^2+y^2}$）。

**附录 (常用几何曲线图示（三）)** @286

（13）Descartes 叶形线 $x^3+y^3=3axy$，或

$$ \begin{cases} x=\dfrac{3at}{1+t^3},\\[2mm] y=\dfrac{3at^2}{1+t^3}\ (=tx); \end{cases} $$

（14）蔓叶线 $y^2(2a-x)=x^3$；

（15）箕舌线 $y=\dfrac{8a^3}{x^2+4a^2}$（或

$$ \begin{cases} x=2a\tan\theta,\\ y=2a\cos^2\theta \end{cases} $$

）；

（16）斜抛物线 $x^{\frac{1}{2}}+y^{\frac{1}{2}}=a^{\frac{1}{2}}$（或

$$ \begin{cases} x=a\cos^4 t,\\ y=a\sin^4 t \end{cases} $$

）；

（17）悬链线 $y=a\operatorname{ch}\dfrac{x}{a}=\dfrac{a}{2}\left(\mathrm{e}^{\frac{x}{a}}+\mathrm{e}^{-\frac{x}{a}}\right)$；

（18）概率曲线 $y=\mathrm{e}^{-x^2}$。

#### 习题（p281–283）

**习题 1** @281

求下列曲线所围的图形面积：

（1）$y=\dfrac{1}{x}$，$y=x$，$x=2$；　（2）$y^2=4(x+1)$，$y^2=4(1-x)$；

（3）$y=x$，$y=x+\sin^2x$，$x=0$，$x=\pi$；　（4）$y=e^x$，$y=e^{-x}$，$x=1$；

（5）$y=|\ln x|$，$y=0$，$x=0.1$，$x=10$；

（6）叶形线 $\begin{cases}x=2t-t^2,\\y=2t^2-t^3,\end{cases}\quad 0\leqslant t\leqslant 2$；

（7）星形线 $\begin{cases}x=a\cos^3t,\\y=a\sin^3t,\end{cases}\quad 0\leqslant t\leqslant 2\pi$；

（8）Archimedes 螺线 $r=a\theta$，$\theta=0$，$\theta=2\pi$；

（9）对数螺线 $r=ae^\theta$，$\theta=0$，$\theta=2\pi$；

（10）蚌线 $r=a\cos\theta+b\qquad(b\geqslant a>0)$；

（11）$r=3\cos\theta$，$r=1+\cos\theta\qquad\left(-\dfrac{\pi}{3}\leqslant\theta\leqslant\dfrac{\pi}{3}\right)$；

（12）双纽线 $r^2=a^2\cos 2\theta$；

（13）四叶玫瑰线 $r=a\cos 2\theta$；

（14）Descartes 叶形线 $x^3+y^3=3axy$；

（15）$x^4+y^4=a^2(x^2+y^2)$。

**习题 2** @281

求由抛物线 $y^2=4ax$ 与其焦点的弦所围的图形面积的最小值。

**习题 3** @281

求下列曲线的弧长：

（1）$y=x^{3/2}$，$0\leqslant x\leqslant 4$；　（2）$x=\dfrac{y^2}{4}-\dfrac{\ln y}{2}$，$1\leqslant y\leqslant e$；

（3）$y=\ln\cos x$，$0\leqslant x\leqslant a<\dfrac{\pi}{2}$；

（4）星形线 $\begin{cases}x=a\cos^3t,\\y=a\sin^3t,\end{cases}\quad 0\leqslant t\leqslant 2\pi$；

（5）圆的渐开线 $\begin{cases}x=a(\cos t+t\sin t),\\y=a(\sin t-t\cos t),\end{cases}\quad 0\leqslant t\leqslant 2\pi$；

（6）心脏线 $r=a(1-\cos\theta)$，$0\leqslant\theta\leqslant 2\pi$；

（7）Archimedes 螺线 $r=a\theta$，$0\leqslant\theta\leqslant 2\pi$；

（8）$r=a\sin^3\dfrac{\theta}{3}$，$0\leqslant\theta\leqslant 3\pi$。

**习题 4** @281

在旋轮线的第一拱上，求分该拱的长度为 $1:3$ 的点的坐标。

**习题 5** @282

求下列几何体的体积：

（1）正圆台：上底是长半轴为 $a$、短半轴为 $b$ 的椭圆，下底是长半轴为 $A$、短半轴为 $B$ 的椭圆（$A>a$，$B>b$），高为 $h$；

（2）椭球体 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$；

（3）直圆柱面 $x^2+y^2=a^2$ 和 $x^2+z^2=a^2$ 所围的几何体；

（4）球面 $x^2+y^2+z^2=a^2$ 和直圆柱面 $x^2+y^2=ax$ 所围的几何体。

**习题 6** @282

证明以下旋转体的体积公式：

（1）设 $f(x)\geqslant 0$ 是连续函数，由 $0\leqslant a\leqslant x\leqslant b$，$0\leqslant y\leqslant f(x)$ 所表示的区域绕 $y$ 轴旋转一周所成的旋转体的体积为$$V=2\pi\int_a^b xf(x)\,\mathrm{d}x;$$

（2）在极坐标下，由 $0\leqslant\alpha\leqslant\theta\leqslant\beta\leqslant\pi$，$0\leqslant r\leqslant r(\theta)$ 所表示的区域绕极轴旋转一周所成的旋转体的体积为$$V=\frac{2\pi}{3}\int_\alpha^\beta r^3(\theta)\sin\theta\,\mathrm{d}\theta.$$

**习题 7** @282

求下列曲线绕指定轴旋转一周所围成的旋转体的体积：

（1）$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$，绕 $x$ 轴；

（2）$y=\sin x$，$y=0$，$0\leqslant x\leqslant\pi$，（i）绕 $x$ 轴，　（ii）绕 $y$ 轴；

（3）星形线 $\begin{cases}x=a\cos^3t,\\y=a\sin^3t,\end{cases}\quad 0\leqslant t\leqslant\pi$，绕 $x$ 轴；

（4）旋轮线 $\begin{cases}x=a(t-\sin t),\\y=a(1-\cos t),\end{cases}\quad t\in[0,2\pi]$，$y=0$，（i）绕 $y$ 轴，　（ii）绕直线 $y=2a$；

（5）$x^2+(y-b)^2=a^2$，$(0<a\leqslant b)$，绕 $x$ 轴；

（6）心脏线 $r=a(1-\cos\theta)$，绕极轴；

（7）对数螺线 $r=ae^\theta$，$0\leqslant\theta\leqslant\pi$，绕极轴；

（8）$(x^2+y^2)^2=a^2(x^2-y^2)$，绕 $x$ 轴。

**习题 8** @282

将抛物线 $y=x(x-a)$ 与 $y=0$ 所界的区域在 $x\in[0,a]$ 和 $x\in[a,c]$ 的部分分别绕 $x$ 轴旋转一周后，所得到的旋转体的体积相等，求 $c$ 与 $a$ 的关系。

**习题 9** @282

记 $V(\xi)$ 是曲线 $y=\dfrac{\sqrt{x}}{1+x^2}$ 与 $y=0$ 所界的区域在 $x\in[0,\xi]$ 的部分绕 $x$ 轴旋转一周所得到的旋转体的体积，求常数 $a$ 使得满足$$V(a)=\frac{1}{2}\lim_{\xi\to+\infty}V(\xi).$$

**习题 10** @282

将椭圆 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ 绕 $x$ 轴旋转一周围成一个旋转椭球体，再沿 $x$ 轴方向用半径为 $r(r<b)$ 的钻头打一个穿心的圆孔，剩下的体积恰为原来椭球体体积的一半，求 $r$ 的值。

**习题 11** @282

设直线 $y=ax(0<a<1)$ 与抛物线 $y=x^2$ 所围成的图形的面积为 $S_1$，且它们与直线 $x=1$ 所围成图形的面积为 $S_2$。

（1）试确定 $a$ 的值，使得 $S_1+S_2$ 达到最小，并求出最小值；

（2）求该最小值所对应的平面图形绕 $x$ 轴旋转一周所得旋转体的体积。

**习题 12** @283

设函数 $f(x)$ 在闭区间 $[0,1]$ 上连续，在开区间 $(0,1)$ 上大于零，并满足$$xf'(x)=f(x)+\frac{3a}{2}x^2\qquad(a\text{ 为常数}).$$进一步，假设曲线 $y=f(x)$ 与直线 $x=1$ 和 $y=0$ 所围的图形 $S$ 的面积为 $2$。

（1）求函数 $f(x)$；

（2）当 $a$ 为何值时，图形 $S$ 绕 $x$ 轴旋转一周所得旋转体的体积最小？

**习题 13** @283

求下列旋转曲面的面积：

（1）$y^2=2px$，$0\leqslant x\leqslant a$，绕 $x$ 轴；　（2）$y=\sin x$，$0\leqslant x\leqslant\pi$，绕 $x$ 轴；

（3）$\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$，绕 $x$ 轴；　（4）星形线 $\begin{cases}x=a\cos^3t,\\y=a\sin^3t,\end{cases}\quad 0\leqslant t\leqslant\pi$，绕 $x$ 轴；

（5）心脏线 $r=a(1-\cos\theta)$，绕极轴；　（6）双纽线 $r^2=a^2\cos 2\theta$，（i）绕极轴，（ii）绕射线 $\theta=\dfrac{\pi}{2}$。

**习题 14** @283

设曲线 $y=\sqrt{x-1}$，过原点作其切线，求由该曲线、所作切线及 $x$ 轴所围成的平面图形绕 $x$ 轴旋转一周所得旋转体的表面积。

**习题 15** @283

证明：由空间曲线$$\begin{cases}x=x(t),\\y=y(t),\\z=z(t),\end{cases}\quad t\in[T_1,T_2]$$垂直投影到 $Oxy$ 平面所形成的柱面的面积公式为$$S=\int_{T_1}^{T_2}z(t)\sqrt{[x'(t)]^2+[y'(t)]^2}\,\mathrm{d}t,$$这里假设 $x'(t),y'(t),z'(t)$ 在 $[T_1,T_2]$ 上连续，且 $z(t)\geqslant 0$。

**习题 16** @283

求下列曲线在指定点的曲率和曲率半径：

（1）$xy=4$，在点 $(2,2)$；

（2）$x=a(t-\sin t)$，$y=a(1-\cos t)\ (a>0)$，在 $t=\pi/2$ 对应的点。

**习题 17** @283

求下列曲线的曲率和曲率半径：

（1）抛物线 $y^2=2px\ (p>0)$；

（2）双曲线 $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$；

（3）星形线 $x^{\frac{2}{3}}+y^{\frac{2}{3}}=a^{\frac{2}{3}}\ (a>0)$；

（4）圆的渐开线 $x=a(\cos t+t\sin t)$，$y=a(\sin t-t\cos t)\ (a>0)$。

**习题 18** @283

求曲线 $y=\ln x$ 在点 $(1,0)$ 处的曲率圆方程。

**习题 19** @283

设曲线的极坐标方程为 $r=r(\theta)$，$\theta\in[\alpha,\beta]\ (\subset[0,2\pi])$，且 $r(\theta)$ 二阶可导。证明它在点 $(r,\theta)$ 处的曲率为$$K=\frac{|r^2+2r'^2-rr''|}{(r^2+r'^2)^{3/2}}.$$

### 7.5 微积分实际应用举例（p287–294）

**注 (微元法)** @287

求曲边梯形面积 $S$ 的步骤是：对区间 $[a,b]$ 作划分 $a=x_0<x_1<\cdots<x_n=b$，在小区间 $[x_{i-1},x_i]$ 上任取 $\xi_i$，记 $\Delta x_i=x_i-x_{i-1}$，得 $\Delta S_i\approx f(\xi_i)\Delta x_i$，相加后取极限：

$$S=\lim_{\lambda\to 0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i=\int_a^b f(x)\,\mathrm{d}x.$$

换一个角度看：把 $x_{i-1}$、$x_i$ 记为 $x$ 与 $x+\Delta x$，$\Delta S$ 记为 $\mathrm{d}S$，令 $\Delta x\to 0$，近似等式就成为微分形式下的严格等式 $\mathrm{d}S=f(x)\,\mathrm{d}x$，再对它在 $[a,b]$ 上求定积分即得 $S$。于是可按

$$\text{分割}\ \longrightarrow\ \Delta S\approx f(x)\Delta x\ \longrightarrow\ \mathrm{d}S=f(x)\,\mathrm{d}x\ \longrightarrow\ S=\int_a^b f(x)\,\mathrm{d}x$$

直接求解；更简捷地，一开始就把小区间取为 $[x,x+\mathrm{d}x]$（$\mathrm{d}x$ 称为 $x$ 的**微元**），由实际问题得出 $\mathrm{d}S=f(x)\,\mathrm{d}x$（$\mathrm{d}S$ 称为 $S$ 的微元），再积分。

这里 $\mathrm{d}x$ 具有两重性：先把它当作相对静止的有限量，此时 $\mathrm{d}S$ 与 $\mathrm{d}x$ 的关系式是近似成立的；再把 $\mathrm{d}x$ 看成无穷小量，关系式 $\mathrm{d}S=f(x)\,\mathrm{d}x$ 严格成立，便可积分。这种处理问题的方法称为**微元法**，它略去了 $\Delta x\to 0$ 的极限过程以及运算中可能出现的高阶无穷小。

**注 (由静态分布求总量)** @288

设一根长度为 $l$ 的直线段上分布着某种物理量（质量、热量、电荷量等），平放在 $x$ 轴正半轴上，一端与原点重合，$x$ 处的线密度由连续分布函数 $\rho(x)$（$x\in[0,l]$）表示。由微元法，在 $[x,x+\mathrm{d}x]$ 上的物理量为

$$\mathrm{d}Q=\rho(x)\,\mathrm{d}x,$$

在 $[0,l]$ 上积分即得由分布函数求总量的公式

$$Q=\int_0^l \rho(x)\,\mathrm{d}x.$$

若物理量分布在平面区域上，$x$ 的变化范围为 $[a,b]$，过 $x$ 点且垂直于 $x$ 轴的直线与该区域相交部分上的密度可表示为 $f(x)$，即横坐标为 $[x,x+\mathrm{d}x]$ 的那部分上的物理量为 $f(x)\,\mathrm{d}x$，则该区域上的总物理量为

$$Q=\int_a^b f(x)\,\mathrm{d}x.$$

三维情形即夹在平面 $x=a$ 与 $x=b$ 之间的几何体，设截面积 $A(x)$，则体积为 $V=\int_a^b A(x)\,\mathrm{d}x$，可看作本方法的特例。

**例 7.5.1 (金属棒的质量)** @288

如图 7.5.1，一根金属棒的密度分布为 $\rho(x)=2x^2+3x+6\ (\mathrm{kg/m})$，求这根金属棒的质量 $m$。

解：

$$m=\int_0^6\left(2x^2+3x+6\right)\mathrm{d}x=\left.\left(\frac{2}{3}x^3+\frac{3}{2}x^2+6x\right)\right|_0^6=234\ (\mathrm{kg}).$$

**例 7.5.2 (圆形铁片所受的水压力)** @288

求圆心在水下 $10\ \mathrm{m}$、半径为 $1\ \mathrm{m}$ 的竖直放置的圆形铁片（如图 7.5.2）所受到的水压力。

解：由物理定律，浸在液体中深度为 $h$ 处的压强为 $p=h\cdot\rho g$，其中 $\rho$ 是液体密度，$g$ 是重力加速度。以铁片圆心为原点、沿铅垂线方向向下为 $x$ 轴正向建立坐标系，则深度 $10+x$ 处（$-1\le x\le 1$）的压强为 $(10+x)g$。截取与水面平行、宽为 $\mathrm{d}x$ 的一条带域，其面积为

$$\mathrm{d}S=2\sqrt{1-x^2}\,\mathrm{d}x,$$

带域上受到的压力为 $\mathrm{d}F=2g\sqrt{1-x^2}\cdot(10+x)\,\mathrm{d}x$，于是

$$F=2g\int_{-1}^{1}\sqrt{1-x^2}\cdot(10+x)\,\mathrm{d}x=10\pi g\ (\mathrm{N}).$$

**例 7.5.3 (半圆环上的总电量)** @289

如图 7.5.3，若上半金属环 $x^2+y^2=R^2\ (y\ge 0)$ 上任何一点处的电荷线密度等于该点到 $y$ 轴的距离的平方，求环上的总电量。

解：把金属环写成参数形式 $x=R\cos t$，$y=R\sin t$，$t\in[0,\pi]$，则 $\mathrm{d}l=\sqrt{x'^2(t)+y'^2(t)}\,\mathrm{d}t=R\,\mathrm{d}t$。分布函数 $f(t)=[x(t)]^2=R^2\cos^2 t$，故 $\mathrm{d}Q=f(t)\,\mathrm{d}l=R^3\cos^2 t\,\mathrm{d}t$，所以

$$Q=R^3\int_0^{\pi}\cos^2 t\,\mathrm{d}t=\frac{R^3\pi}{2}.$$

**注 (曲线与一般密度的情形)** @289

设物理量分布在平面曲线 $x=x(t)$，$y=y(t)$（$t\in[T_1,T_2]$）上，分布函数为 $f(t)$，在点 $(x(t),y(t))$ 处截取一段长度为 $\mathrm{d}l$ 的弧，则该段弧上的物理量为

$$\mathrm{d}Q=f(t)\,\mathrm{d}l=f(t)\sqrt{x'^2(t)+y'^2(t)}\,\mathrm{d}t,$$

在 $[T_1,T_2]$ 上积分得

$$Q=\int_{T_1}^{T_2}f(t)\,\mathrm{d}l=\int_{T_1}^{T_2}f(t)\sqrt{x'^2(t)+y'^2(t)}\,\mathrm{d}t.$$

此结论可推广到空间曲线；旋转曲面面积也是本方法的特例。这类问题不限于物理学：凡给出某变量的分布「密度」（如人口出生密度、车流密度）而要求总量的，都可用上述思路。

**注 (求动态效应)** @289

除静态物理量外，还有一类物理量是通过运动产生的，或是另一物理量持续作用的效果，如「位移」是速度作用了一段时间的结果，「功」是力作用了一段距离的结果。以速度 $v(t)$ 作变速运动的物体在 $[T_1,T_2]$ 上走过的路程为

$$S=\int_{T_1}^{T_2}v(t)\,\mathrm{d}t,$$

用微元法理解：在小区间 $[t,t+\mathrm{d}t]$ 上速度可近似看作 $v(t)$，故 $\mathrm{d}S=v(t)\,\mathrm{d}t$，两边积分即得。

**例 7.5.4 (汽缸中气体的平均功率)** @290

一个内半径为 $R$ 的圆柱形汽缸，如图 7.5.4，点火后于时刻 $t_0$ 到 $t_1$ 将活塞从 $x=a$ 处推至 $x=b$ 处（$t_0$ 与 $t_1$ 非常接近），求它在这段时间中的平均功率。

解：由于 $t_0$ 与 $t_1$ 非常接近，可认为这段时间内温度不变，由物理学定律，汽缸中气体的压强 $p$ 与体积 $V$ 成反比，即 $p=\dfrac{C}{V}$，其中 $C$ 是点火瞬间压强 $p_0$ 与体积 $aS$ 的乘积（$S=\pi R^2$ 为活塞截面积）。故活塞在 $x$ 处时，作用在活塞上的压力为

$$F=p\cdot S=\frac{C}{V}S=\frac{C}{Sx}S=\frac{C}{x},$$

活塞移动 $\mathrm{d}x$ 所做的功为 $\mathrm{d}W=F\,\mathrm{d}x=\dfrac{C}{x}\,\mathrm{d}x$，于是所求平均功率为

$$N=\frac{W}{T}=\frac{C}{t_1-t_0}\int_a^b\frac{\mathrm{d}x}{x}=\frac{ap_0S}{t_1-t_0}\ln\frac{b}{a}.$$

**注 (简单数学模型和求解)** @290

要用数学技术解决实际问题，首先必须建立数学模型。最重要的建模工具是微分，而微分与积分互为逆运算，所以积分成为求解数学模型的有力手段：将微分与积分结合起来，就可为许多实际问题建立起相应的数学关系（这里只考虑能直接用积分求解的情况）。

例如 Malthus 人口模型

$$\begin{cases}p'(t)=\lambda p(t),\\ p(t_0)=p_0,\end{cases}$$

可直接对 $\dfrac{\mathrm{d}p}{p}=\lambda\,\mathrm{d}t$ 的两边在 $[t_0,t]$ 上求积分，此时 $p$ 的变化范围为 $[p_0,p]$：

$$\int_{p_0}^{p}\frac{\mathrm{d}p}{p}=\lambda\int_{t_0}^{t}\mathrm{d}t,$$

即 $\ln\dfrac{p}{p_0}=\lambda(t-t_0)$，从而

$$p=p_0\mathrm{e}^{\lambda(t-t_0)}.$$

**例 7.5.5 (跟踪问题模型)** @291

设 $A$ 在初始时刻从坐标原点沿 $y$ 轴正向前进，与此同时 $B$ 于 $[a,0]$ 处开始保持距离 $a$ 对 $A$ 进行跟踪（即 $B$ 的前进方向始终对着 $A$ 的位置，并与 $A$ 始终保持距离 $a$），求 $B$ 的运动轨迹（如图 7.5.5）。

解：设 $B$ 的轨迹为 $y=y(x)$。按跟踪要求和导数的几何意义，得数学模型

$$\begin{cases}y'=-\dfrac{\sqrt{a^2-x^2}}{x},\\[2mm] y(a)=0.\end{cases}$$

两边求定积分：

$$\int_0^y\mathrm{d}y=-\int_a^x\frac{\sqrt{a^2-x^2}}{x}\,\mathrm{d}x,$$

即得 $B$ 的轨迹方程

$$y=a\ln\frac{a+\sqrt{a^2-x^2}}{x}-\sqrt{a^2-x^2}.$$

这也可看成一个重物 $B$ 被 $A$ 用一根长度为 $a$ 的绳子拖着走时留下的轨迹，故该曲线又称为**曳线**。

**例 7.5.6 (火箭飞行的运动规律)** @291

火箭是靠将燃料变成气体向后喷射、即甩去一部分质量来得到前进的动力的。如图 7.5.6，设在时刻 $t$ 火箭总质量为 $M(t)$、速度为 $v(t)$，动量为 $M(t)v(t)$。在 $t$ 到 $t+\mathrm{d}t$ 时间段中，部分燃料以相对火箭体的常速度 $u$ 反向喷出（$u$ 由推进器的结构和性能决定，与火箭飞行速度无关）；时刻 $t+\mathrm{d}t$ 火箭质量为 $M(t+\mathrm{d}t)$、速度为 $v(t+\mathrm{d}t)$，喷掉的燃料质量为 $M(t)-M(t+\mathrm{d}t)$、速度为 $v(t+\mathrm{d}t)-u$。

于是在 $[t,t+\mathrm{d}t]$ 中系统动量的改变量为

$$ \begin{aligned} &\left[M(t+\mathrm{d}t)v(t+\mathrm{d}t)+\left[M(t)-M(t+\mathrm{d}t)\right]\left[v(t+\mathrm{d}t)-u\right]\right]-M(t)v(t)\\ ={}&M(t)\left[v(t+\mathrm{d}t)-v(t)\right]+\left[M(t+\mathrm{d}t)-M(t)\right]u\\ ={}&M(t)v'(t)\,\mathrm{d}t+uM'(t)\,\mathrm{d}t. \end{aligned} $$

由冲量定律，动量的改变量等于力与作用时间的乘积 $F\,\mathrm{d}t$，就得到火箭运动的微分方程

$$M\frac{\mathrm{d}v}{\mathrm{d}t}=F-u\frac{\mathrm{d}M}{\mathrm{d}t},$$

这里 $F$ 是作用于火箭系统的外力，$M\dfrac{\mathrm{d}v}{\mathrm{d}t}$ 称为火箭的**反推力**。

特别地，当火箭在地球表面垂直向上发射时，$F=-Mg$，方程成为

$$\begin{cases}\dfrac{\mathrm{d}v}{\mathrm{d}t}=-g-u\dfrac{1}{M}\dfrac{\mathrm{d}M}{\mathrm{d}t},\\[2mm] v(0)=0,\ M(0)=M_0,\end{cases}$$

两边在 $[0,t]$ 上积分：

$$\int_0^t v'(t)\,\mathrm{d}t=-\int_0^t g\,\mathrm{d}t-u\int_0^t\frac{M'(t)}{M(t)}\,\mathrm{d}t,$$

就得到

$$v(t)=u\ln\frac{M_0}{M(t)}-gt.$$

**例 7.5.7 (Logistic 人口模型)** @292

Malthus 人口模型的解 $p=p_0\mathrm{e}^{\lambda(t-t_0)}$ 当 $t\to\infty$ 时有 $p(t)\to\infty$，这显然是荒谬的：人口数量增加到一定程度后，自然资源和环境条件会对继续增长起限制作用，且限制力度随人口增加而越来越强。即在任何给定的环境和资源条件下，人口增长不可能是无限的，必定有一个上界 $p_{\max}$。

因此，荷兰生物数学家 Verhulst 认为人口增长率应随 $p(t)$ 接近 $p_{\max}$ 而越来越小，他提出了修正的人口模型

$$\begin{cases}p'(t)=\lambda\left[1-\dfrac{p(t)}{p_{\max}}\right]p(t),\\[2mm] p(t_0)=p_0.\end{cases}$$

将含 $p$ 的项全部集中到左边，两边在 $[t_0,t]$ 上积分：

$$\int_{p_0}^{p}\frac{\mathrm{d}p}{p_{\max}\cdot p-p^2}=\frac{\lambda}{p_{\max}}\int_{t_0}^{t}\mathrm{d}t,$$

利用有理函数的积分公式即可解出

$$p=\frac{p_{\max}}{1+\left(\dfrac{p_{\max}}{p_0}-1\right)\mathrm{e}^{-\lambda(t-t_0)}},$$

当 $t\to\infty$ 时有 $p(t)\to p_{\max}$。美国和法国都曾用这个模型预测过人口，结果是令人满意的。

**注 (从 Kepler 行星运动定律到万有引力定律)** @293

用 Kepler 行星运动三大定律、Newton 第二运动定律再加上微积分，可导出万有引力定律，作为本节的结束。

对任一确定的行星，由 Kepler 第一定律，以太阳（椭圆的一个焦点）为极点、椭圆的长轴为极轴建立极坐标，则行星的轨道方程为

$$r=\frac{p}{1-e\cos\theta},$$

这里 $p=\dfrac{b^2}{a}$ 是焦参数，$e=\sqrt{1-\dfrac{b^2}{a^2}}$ 是离心率，$a$、$b$ 分别是椭圆的半长轴和半短轴。设在时刻 $t$ 行星与太阳的距离为 $r=r(t)$，连线与极轴夹角为 $\theta=\theta(t)$，则行星坐标可记为 $\boldsymbol{r}=(r\cos\theta,r\sin\theta)$。

记 $\mathrm{d}A$ 是极径转过 $\mathrm{d}\theta$ 所扫过的面积（图 7.5.7 阴影部分），由极坐标面积公式 $\mathrm{d}A=\dfrac{1}{2}r^2\,\mathrm{d}\theta$；由 Kepler 第二定律，单位时间扫过的面积

$$\frac{\mathrm{d}A}{\mathrm{d}t}=\frac{1}{2}r^2\omega=\text{常数},$$

其中 $\omega=\dfrac{\mathrm{d}\theta}{\mathrm{d}t}$ 是角速度。记运行一周的时间为 $T$，则 $T$ 时间内径所扫过的面积恰为整个椭圆面积 $\pi ab$，即

$$\pi ab=\int_0^T\frac{\mathrm{d}A}{\mathrm{d}t}\,\mathrm{d}t=\frac{1}{2}r^2\omega T,$$

因此 $r^2\omega=\dfrac{2\pi ab}{T}$。两边对 $t$ 求导得 $(r^2\omega)'=2r\dot{r}\omega+r^2\dot{\omega}=0$，即 $2\dot{r}\omega+r\dot{\omega}=0$。

记径向速度与径向加速度为 $\dfrac{\mathrm{d}r}{\mathrm{d}t}=\dot{r}$、$\dfrac{\mathrm{d}^2r}{\mathrm{d}t^2}=\ddot{r}$，角加速度为 $\dfrac{\mathrm{d}\omega}{\mathrm{d}t}=\dot{\omega}$，则加速度分量为

$$ \begin{aligned} \frac{\mathrm{d}^2(r\cos\theta)}{\mathrm{d}t^2}&=\ddot{r}\cos\theta-2\dot{r}\omega\sin\theta-r\left[\dot{\omega}\sin\theta+\omega^2\cos\theta\right]\\ &=(\ddot{r}-r\omega^2)\cos\theta-(2\dot{r}\omega+r\dot{\omega})\sin\theta=(\ddot{r}-r\omega^2)\cos\theta,\\ \frac{\mathrm{d}^2(r\sin\theta)}{\mathrm{d}t^2}&=\ddot{r}\sin\theta+2\dot{r}\omega\cos\theta+r\left[\dot{\omega}\cos\theta-\omega^2\sin\theta\right]\\ &=(\ddot{r}-r\omega^2)\sin\theta. \end{aligned} $$

记 $\boldsymbol{r}_0=\dfrac{\boldsymbol{r}}{r}=(\cos\theta,\sin\theta)$ 为 $r$ 方向的单位向量，得加速度向量

$$\boldsymbol{a}=(\ddot{r}-r\omega^2)\boldsymbol{r}_0,$$

即行星在任一点的加速度方向恰与它的极径同向，值为 $\ddot{r}-r\omega^2$。

为求出 $\ddot{r}-r\omega^2$，将椭圆方程 $p=r(1-e\cos\theta)$ 两边求二阶导数（$p$ 为常数），利用 $2\dot{r}\omega+r\dot{\omega}=0$ 化简得

$$0=\ddot{r}-(\ddot{r}-r\omega^2)e\cos\theta=(\ddot{r}-r\omega^2)(1-e\cos\theta)+r\omega^2=\frac{\ddot{r}-r\omega^2}{r}\cdot p+r\omega^2,$$

所以

$$\ddot{r}-r\omega^2=-\frac{(r^2\omega)^2}{r^2}\cdot\frac{1}{p}=-\frac{4\pi^2a^2b^2}{T^2}\cdot\frac{a}{b^2}\cdot\frac{1}{r^2}=-4\pi^2\cdot\frac{a^3}{T^2}\cdot\frac{1}{r^2}.$$

**注 (万有引力定律)** @294

由 Newton 第二运动定律和 Kepler 第三定律即 $\dfrac{a^3}{T^2}=\text{常数}$，便有

$$\boldsymbol{F}=m\boldsymbol{a}=m(\ddot{r}-r\omega^2)\boldsymbol{r}_0=-\left(\frac{4\pi^2}{M}\cdot\frac{a^3}{T^2}\right)\cdot\frac{Mm}{r^2}\boldsymbol{r}_0=-G\frac{Mm}{r^2}\boldsymbol{r}_0,$$

这里 $M$ 是太阳的质量，

$$G=\frac{4\pi^2}{M}\cdot\frac{a^3}{T^2}\approx 6.67\times 10^{-11}\ (\mathrm{N\cdot m^2/kg^2})$$

称为**引力常量**。导出万有引力定律是人类历史上最成功的数学模型之一，其结论为以后一系列的观测和实验数据所证实（其中最引人津津乐道的是发现海王星），适用范围从天体运动一直延展到微观世界。

#### 习题（p294–295）

**习题 1** @294

一根 $10\ \mathrm{m}$ 长的轴，密度分布为 $\rho(x)=(0.3x+6)\ \mathrm{kg/m}\ (0\leqslant x\leqslant 10)$，求轴的质量。

**习题 2** @294

已知抛物线状电缆 $y=x^2\ (-1\leqslant x\leqslant 1)$ 上的任一点处的电荷线密度与该点到 $y$ 轴的距离成正比，在 $(1,1)$ 处的密度为 $q$，求此电缆上的总电量。

**习题 3** @294

水库的闸门是一个等腰梯形，上底 $36\ \mathrm{m}$，下底 $24\ \mathrm{m}$，高 $16\ \mathrm{m}$，水平面距上底 $4\ \mathrm{m}$，求闸门所受到的水压力。（水的密度为 $1\,000\ \mathrm{kg/m^3}$。）

**习题 4** @294

一个弹簧满足圆柱螺线方程$$\begin{cases}x=a\cos t,\\y=a\sin t,\\z=bt,\end{cases}\quad t>0\ (a>0,\ b>0),$$其上任一点处的密度与它到 $Oxy$ 平面的距离成正比，试求其第一圈的质量。

**习题 5** @295

一个圆柱形水池半径 $10\ \mathrm{m}$，高 $30\ \mathrm{m}$，内有一半的水，求将水全部抽干所要做的功。

**习题 6** @295

半径为 $r$ 的球恰好没于水中，球的密度为 $\rho$，现在要将球吊出水面，最少要做多少功？

**习题 7** @295

半径为 $r$ 密度为 $\rho$ 的球壳以角速度 $\omega$ 绕其直径旋转，求它的动能。

**习题 8** @295

使某个自由长度为 $1\ \mathrm{m}$ 的弹簧伸长 $2.5\ \mathrm{cm}$ 需费力 $15\ \mathrm{N}$，现将它从 $1.1\ \mathrm{m}$ 拉至 $1.2\ \mathrm{m}$，问要做多少功？

**习题 9** @295

一物体的运动规律为 $s=3t^3-t$，介质的阻力与速度的平方成正比，求物体从 $t=1$ 运动至 $t=T$ 时阻力所做的功。

**习题 10** @295

半径为 $1\ \mathrm{m}$，高为 $2\ \mathrm{m}$ 的直立的圆柱形容器中充满水，拔去底部的一个半径为 $1\ \mathrm{cm}$ 的塞子后水开始流出，试导出水面高度 $h$ 随时间变化的规律，并求水完全流空所需的时间。（水面比出水口高 $h$ 时，出水速度 $v=0.6\times\sqrt{2gh}$。）

**习题 11** @295

上题中的圆柱形容器改为何种旋转体容器，才能使水流出时水面高度下降是匀速的。

**习题 12** @295

镭的衰变速度与它的现存量成正比，设 $t_0$ 时有镭 $Q_0\ \mathrm{g}$，经 $1\,600$ 年它的量减少了一半，求镭的衰变规律。

**习题 13** @295

将 A 物质转化为 B 物质的化学反应速度与 B 物质的浓度成反比，设反应开始时有 B 物质 $20\%$，半小时后有 B 物质 $25\%$，求 B 物质的浓度的变化规律。

**习题 14** @295

设 $[t,t+\mathrm{d}t]$ 中的人口增长量与 $p_{\max}-p(t)$ 成正比，试导出相应的人口模型，画出人口变化情况的草图并与 Malthus 和 Verhulst 人口模型加以比较。

**习题 15** @295

核反应堆中，$t$ 时刻中子的增加速度与当时的数量 $N(t)$ 成正比。设 $N(0)=N_0$，证明$$\left[\frac{N(t_2)}{N_0}\right]^{t_1}=\left[\frac{N(t_1)}{N_0}\right]^{t_2}.$$

**习题 16** @295

一个 $1\,000\ \mathrm{m^3}$ 的大厅中的空气内含有 $a\%$ 的废气，现以 $1\ \mathrm{m^3/min}$ 注入新鲜空气，混合后的空气又以同样的速率排出，求 $t$ 时刻空气内含有的废气浓度，并求使废气浓度减少一半所需的时间。

### 7.6 定积分的数值计算（p295–304）

**注 (为什么需要数值积分)** @295

尽管 Newton–Leibniz 公式给出了求定积分的一条捷径，但对于解决实际问题来说，光有它是远远不够的。在整个可积函数类中，能够用初等函数表示不定积分的只占很小一部分，也就是说，对绝大部分在理论上可积的函数，并不能用 Newton–Leibniz 公式求得其定积分之值。

进一步，实际问题中许多函数只是通过测量、试验等方法给出了在若干个离散点上的函数值。如果问题的最后解决有赖于求出这个函数在某个区间上的积分值，那么 Newton–Leibniz 公式是难有用武之地的。所以需要寻找求定积分的各种近似方法，数值积分是其中最重要的一种。

**注 (数值积分的基本思想)** @295

从数值计算的观点来看，若能在 $[a,b]$ 上找到一个具有足够精度的替代 $f(x)$ 的可积函数 $p(x)$，而 $p(x)$ 的原函数可以用初等函数 $P(x)$ 表示（比如 $p(x)$ 为 $f(x)$ 的某个插值多项式），那么便可用 $p(x)$ 的积分值近似地代替 $f(x)$ 的积分值，即

$$\int_a^b f(x)\,\mathrm{d}x\approx\int_a^b p(x)\,\mathrm{d}x=\left.P(x)\right|_a^b.$$

此外，从定积分的几何意义知道，将积分区间分得越细，小块近似面积之和与总面积就越是接近。因此，用简单函数替代被积函数，并将积分区间细化是数值积分的主要思想。

**注 (Newton–Cotes 求积公式)** @296

这是一个取等距节点的数值积分公式。将积分区间 $[a,b]$ 以步长 $h=\dfrac{b-a}{n}$ 分成 $n$ 等份，以分点

$$x_i=a+ih\quad(i=0,1,2,\cdots,n-1,n)$$

为节点作 $f(x)$ 的 Lagrange 插值多项式

$$f(x)\approx p_n(x)=\sum_{i=0}^n\left[\prod_{\substack{j=0\\ j\ne i}}^n\frac{x-x_j}{x_i-x_j}\right]f(x_i),$$

对等式两边在 $[a,b]$ 上积分，便有

$$\int_a^b f(x)\,\mathrm{d}x\approx\int_a^b p_n(x)\,\mathrm{d}x=(b-a)\sum_{i=0}^n C_i^{(n)}f(x_i).$$

这里

$$ \begin{aligned} C_i^{(n)}&=\frac{1}{b-a}\int_a^b\prod_{\substack{j=0\\ j\ne i}}^n\frac{x-x_j}{x_i-x_j}\,\mathrm{d}x &&(\text{令 }x=a+th)\\ &=\frac{h}{b-a}\int_0^n\prod_{\substack{j=0\\ j\ne i}}^n\frac{t-j}{i-j}\,\mathrm{d}t\\ &=\frac{1}{n}\frac{(-1)^{n-i}}{i!\,(n-i)!}\int_0^n\prod_{\substack{j=0\\ j\ne i}}^n(t-j)\,\mathrm{d}t. \end{aligned} $$

这就是 $n$ 步 Newton–Cotes 求积公式，计算时需取 $n+1$ 个节点，相应的 $C_i^{(n)}$ 称为 Cotes 系数，它与积分区间和被积函数无关，可通过求多项式的积分事先算好。容易看出，Cotes 系数具有如下性质：

(i) 对称性。可从 $C_i^{(n)}$ 的表达式直接算出

$$C_i^{(n)}=C_{n-i}^{(n)},\qquad i=0,1,2,\cdots,n-1,n.$$

(ii) 规范性。由于 Newton–Cotes 公式对 $f(x)\equiv1$ 是精确成立的，因此

$$\int_a^b 1\cdot\mathrm{d}x=(b-a)\sum_{i=0}^n C_i^{(n)},$$

即

$$\sum_{i=0}^n C_i^{(n)}=1.$$

**注 (梯形公式)** @297

当 $n=1$ 时，由 Cotes 系数的性质，即知

$$C_0^{(1)}=C_1^{(1)}=\frac{1}{2},$$

因此

$$\int_a^b f(x)\,\mathrm{d}x\approx\frac{b-a}{2}\left[f(a)+f(b)\right].$$

它的几何意义是用以 $(a,0)$，$(a,f(a))$，$(b,f(b))$ 和 $(b,0)$ 为顶点的直角梯形的面积近似代替由 $y=f(x)$，$x=a$，$x=b$ 和 $x$ 轴所围成的曲边梯形的面积（如图 7.6.1），所以称为梯形公式。

**注 (Simpson 公式)** @297

当 $n=2$ 时，

$$C_0^{(2)}=\frac{1}{4}\int_0^2(t-1)(t-2)\,\mathrm{d}t=\frac{1}{6}=C_2^{(2)},\qquad C_1^{(2)}=1-C_0^{(2)}-C_2^{(2)}=\frac{4}{6},$$

因此得到 Simpson 公式

$$\int_a^b f(x)\,\mathrm{d}x\approx\frac{b-a}{6}\left[f(a)+4f\left(\frac{a+b}{2}\right)+f(b)\right].$$

它的几何意义是用过点 $(a,f(a))$，$\left(\dfrac{a+b}{2},f\left(\dfrac{a+b}{2}\right)\right)$ 和 $(b,f(b))$ 的抛物线 $y=p_2(x)$ 与 $x=a$，$x=b$ 和 $x$ 轴所围成的曲边梯形的面积，近似代替由 $y=f(x)$，$x=a$，$x=b$ 和 $x$ 轴所围成的曲边梯形的面积（如图 7.6.2），所以 Simpson 公式也称为抛物线公式。

**注 (Cotes 公式)** @298

当 $n=4$ 时，

$$ C_0^{(4)}=\frac{1}{96}\int_0^4(t-1)(t-2)(t-3)(t-4)\,\mathrm{d}t=\frac{7}{90}=C_4^{(4)}, $$

$$ C_1^{(4)}=-\frac{1}{24}\int_0^4 t(t-2)(t-3)(t-4)\,\mathrm{d}t=\frac{32}{90}=C_3^{(4)},\qquad C_2^{(4)}=1-2\left(C_0^{(4)}-C_1^{(4)}\right)=\frac{12}{90}, $$

于是得到 Cotes 公式

$$\int_a^b f(x)\,\mathrm{d}x\approx\frac{b-a}{90}\left\{7\left[f(x_0)+f(x_4)\right]+32\left[f(x_1)+f(x_3)\right]+12f(x_2)\right\},$$

这里

$$x_i=\frac{(4-i)a+ib}{4},\qquad i=0,1,2,3,4.$$

**例 7.6.1** @298

分别用以上三个公式求 $\displaystyle\int_{-1}^1\mathrm{e}^x\,\mathrm{d}x$ 的近似值。

解：梯形公式：

$$I_1=\mathrm{e}^1+\mathrm{e}^{-1}=3.086\,161\,27\cdots;$$

Simpson 公式：

$$I_2=\frac{1}{3}\left(\mathrm{e}^1+4\mathrm{e}^0+\mathrm{e}^{-1}\right)=2.362\,053\,757\cdots;$$

Cotes 公式：

$$I_4=\frac{1}{45}\left[7\left(\mathrm{e}^1+\mathrm{e}^{-1}\right)+32\left(\mathrm{e}^{\frac{1}{2}}+\mathrm{e}^{-\frac{1}{2}}\right)+12\mathrm{e}^0\right]=2.350\,470\,904\cdots,$$

而积分的精确值为

$$I=\int_{-1}^1\mathrm{e}^x\,\mathrm{d}x=\mathrm{e}-\frac{1}{\mathrm{e}}=2.350\,402\,387\cdots.$$

所以，Cotes 公式的精度最高，但它要计算 $5$ 个函数值，而梯形公式只要计算两个就够了。

**定理 7.6.1 (Newton–Cotes 公式误差估计定理)** @298

设 $f^{(n+1)}(x)$ 在 $[a,b]$ 连续，则用 Newton–Cotes 公式计算 $\displaystyle\int_a^b f(x)\,\mathrm{d}x$ 的误差 $R_n(f)$ 满足估计式

$$\left|R_n(f)\right|\le\frac{M_fh^{n+2}}{(n+1)!}\int_0^n\left|\prod_{j=0}^n(t-j)\right|\mathrm{d}t,$$

这里

$$M_f=\max_{x\in[a,b]}\left|f^{(n+1)}(x)\right|.$$

**定义 7.6.1 (代数精度)** @298

若一个数值求积公式在被积函数是任意不高于 $n$ 次的多项式时都精确成立，而存在着一个 $n+1$ 次多项式使公式不能精确成立，则称该求积公式具有 $n$ **次代数精度**。

从某种意义上说，代数精度的次数越高越好。由上述定义和定理 7.6.1 即可得到以下推论：

**推论 1** @298

$n$ 步 Newton–Cotes 求积公式的代数精度至少为 $n$。

但若 $n$ 为偶数时，推论 1 的结果还可以改进。

**推论 2** @299

$n=2k$ 步的 Newton–Cotes 求积公式的代数精度至少为 $2k+1$。

实际上可以验证，当 $n$ 分别为奇数和偶数时，$n$ 步 Newton–Cotes 求积公式的代数精度恰为 $n$ 和 $n+1$。特别地，当 $n=2$ 时，Simpson 公式具有三次代数精度，这就是一般不采用 $3$ 步 Newton–Cotes 公式的缘故。

**注 (复化求积公式)** @299

要提高数值积分的精度，不能采用一味提高 Newton–Cotes 公式的步数的办法。理论上已经证明，$n$ 较大时，Newton–Cotes 公式的计算过程中将产生不稳定，因此实际使用时，几乎不会有人将 $n$ 取得大于 $4$。

既然此路不通，那就得另谋出路。一个顺理成章的思路是，先将积分区间分成若干等份，再在每一个小区间上使用低步数的 Newton–Cotes 公式，最后将各小区间上的积分近似值加起来。

**注 (复化梯形公式)** @299

将 $[a,b]$ 以步长 $h=\dfrac{b-a}{m}$ 作 $m$ 等分 $x_i=a+ih\ (i=0,1,2,\cdots,m-1,m)$，在每一个小区间 $[x_{i-1},x_i]$ 使用梯形公式

$$\int_a^b f(x)\,\mathrm{d}x=\sum_{i=1}^m\int_{x_{i-1}}^{x_i}f(x)\,\mathrm{d}x\approx\frac{h}{2}\sum_{i=1}^m\left[f(x_{i-1})+f(x_i)\right].$$

记

$$T_m^{(1)}=\frac{h}{2}\left[f(a)+f(b)+2\sum_{i=1}^{m-1}f(x_i)\right],$$

则 $T_m^{(1)}$ 称为将区间 $m$ 等分的复化梯形公式。

可以证明，复化梯形公式与 $\displaystyle\int_a^b f(x)\,\mathrm{d}x$ 的误差为 $O\left((b-a)h^2\right)$，与对整个区间直接使用梯形公式时的误差 $O\left((b-a)^3\right)$（定理 7.6.1）相比，精度大大提高了。

**注 (复化 Simpson 公式)** @300

记 $x_{i-\frac{1}{2}}$ 为区间 $[x_{i-1},x_i]$ 的中点，可以完全类似地得到复化 Simpson 公式，

$$ \begin{aligned} T_m^{(2)}\equiv S_m&=\frac{h}{6}\sum_{i=1}^m\left[f(x_{i-1})+4f\left(x_{i-\frac{1}{2}}\right)+f(x_i)\right]\\ &=\frac{h}{6}\left[f(a)+f(b)+2\sum_{i=1}^{m-1}f(x_i)+4\sum_{i=1}^mf\left(x_{i-\frac{1}{2}}\right)\right]. \end{aligned} $$

实际计算时并不是直接按这个公式去求 $T_m^{(2)}$ 的。容易证明，复化 Simpson 公式与复化梯形公式之间存在着如下关系：

$$T_m^{(2)}=\frac{4T_{2m}^{(1)}-T_m^{(1)}}{4-1},$$

将它与第五章 §4 的外推公式相比较，就知道复化 Simpson 公式实质上是对复化梯形公式做了一次外推的结果。但复化 Simpson 公式的误差为 $O\left((b-a)h^5\right)$，远远好于 $T_m^{(1)}$ 和 $T_{2m}^{(1)}$，这一现象符合我们在前面所说的，两个低精度的近似值进行适当外推后，可产生一个精度高得多的近似值。

读者可以仿照以上过程自行导出复化 Cotes 公式 $T_m^{(3)}$，并验证其满足

$$T_m^{(3)}=\frac{4^2T_{2m}^{(2)}-T_m^{(2)}}{4^2-1}.$$

**注 (Romberg 方法)** @300

将上面的外推的思想推广到一般的 $T_m^{(k)}$，记

$$T_m^{(k+1)}=\frac{4^kT_{2m}^{(k)}-T_m^{(k)}}{4^k-1},$$

就成了数值积分的 **Romberg 方法**，它的具体过程如下所示。先取适当的初始值 $m$，再按 ①、②、③……次序逐个计算，向下的箭头表示区间再细化一半，向右的箭头表示外推。

$$ \begin{array}{ccccccc} ①\ T_m^{(1)} & & & & & &\\ \downarrow & & & & & &\\ ②\ T_{2m}^{(1)} & \rightarrow & ③\ T_m^{(2)} & & & &\\ \downarrow & & \downarrow & & & &\\ ④\ T_{4m}^{(1)} & \rightarrow & ⑤\ T_{2m}^{(2)} & \rightarrow & ⑥\ T_m^{(3)} & &\\ \downarrow & & \downarrow & & \downarrow & &\\ ⑦\ T_{8m}^{(1)} & \rightarrow & ⑧\ T_{4m}^{(2)} & \rightarrow & ⑨\ T_{2m}^{(3)} & \rightarrow & ⑩\ T_m^{(4)} \end{array} $$

Romberg 方法是计算机上实际使用的求数值积分的最重要的方法之一。具体执行时一般从 $m=1$，$k=1$ 开始，逐个计算 $T_m^{(k)}$。若对某个 $k$ 有 $\left|T_m^{(k)}-T_m^{(k-1)}\right|$ 小于预先设定的精度要求时，就将 $T_m^{(k)}$ 作为积分的近似值，计算结束；否则将小区间长度缩小二分之一，重新由复化梯形公式开始，一直到算出 $T_m^{(k+1)}$，再作上述的比较。这种根据预置的精度要求，由计算机在计算过程中自动将区间划分到最合适程度的算法称为**自适应算法**。

**例 7.6.2** @300

用 Romberg 方法计算 $\displaystyle\int_{-1}^1\mathrm{e}^x\,\mathrm{d}x$ 的近似值。

解：计算结果见下表：

| $m$ | $T_m^{(1)}$ | $T_m^{(2)}$ | $T_m^{(3)}$ | $T_m^{(4)}$ ||---|---|---|---|---|| 1 | ① 3.086 161 270 | | | || 2 | ② 2.543 080 635 | ③ 2.362 053 757 | | || 4 | ④ 2.399 166 283 | ⑤ 2.351 194 823 | ⑥ 2.350 470 904 | || 8 | ⑦ 2.362 631 334 | ⑧ 2.350 453 017 | ⑨ 2.350 403 568 | ⑩ 2.350 402 494 |

请读者自行与积分的精确值以及例 7.6.1 比较。

**定义 7.6.2 (Gauss 型求积公式)** @301

Newton–Cotes 公式是采用 $f(x)$ 在 $[a,b]$ 中等距的 $n+1$ 个点处的函数值求积分的近似公式。很自然地，我们要问，能否通过适当地选取求积公式中的节点

$$a=x_0<x_1<x_2<\cdots<x_n=b$$

和系数 $a_i^{(n)}$，来达到尽可能高的计算精度呢？回答是肯定的——这就是下面的 Gauss 型求积公式的概念。

设使用 $[a,b]$ 上 $n+1$ 个节点 $\{x_i\}_{i=0}^n$ 的近似求积公式

$$\int_a^b f(x)\,\mathrm{d}x\approx\sum_{i=0}^na_i^{(n)}f(x_i)$$

对于 $2n+1$ 次的任意多项式 $p_{2n+1}(x)$，都有

$$\int_a^b p_{2n+1}(x)\,\mathrm{d}x=\sum_{i=0}^na_i^{(n)}p_{2n+1}(x_i),$$

则称该求和公式为 $[a,b]$ 上的 **Gauss 型求积公式**。

显然，对任意给定的 $n+1$ 个节点 $\{x_i\}_{i=0}^n$，特别地构造 $2n+2$ 次多项式

$$f(x)=\prod_{i=0}^n(x-x_i)^2,$$

代入上式，即有左式恒大于零而右式恒等于零。这个例子告诉我们，不存在使用 $n+1$ 个节点，而对于任意 $2n+2$ 次多项式都精确成立的近似求积分公式。从这个意义上讲，Gauss 型求积公式是精度最高的数值求积公式。

**注 (Gauss–Legendre 求积公式)** @301

Gauss 型求积公式有很多种类型，下面介绍最常用的一类。先设 $[a,b]$ 为 $[-1,1]$ 的情况，考虑第五章和第七章中出现过的 $n$ 次 Legendre 多项式

$$p_n(x)=\frac{1}{2^nn!}\frac{\mathrm{d}^n}{\mathrm{d}x^n}\left(x^2-1\right)^n\quad(n=0,1,2,\cdots),$$

已经知道，它在 $(-1,1)$ 上恰有 $n$ 个不同的根，并且 $\{p_n(x)\}$ 是 $[-1,1]$ 上的正交多项式。利用这两个性质可以证明：

若用 $n+1$ 次 Legendre 多项式 $p_{n+1}(x)$ 的根 $\{x_i^*\}_{i=0}^n$ 作为插值节点，作 $f(x)$ 的 Lagrange 插值多项式并在 $[-1,1]$ 上积分，由此得到的数值积分公式 $\displaystyle\sum_{i=0}^na_i^{(n)}f(x_i^*)$ 是 $[-1,1]$ 上的 Gauss 型求积公式，一般称为 **Gauss–Legendre 求积公式**。

严格证明这个结论已超出了本书的范围，此处从略。具体计算时，可以先对 $p_{n+1}(x)$ 利用函数求根的方法求出 $\{x_i^*\}_{i=0}^n$，再按关系式

$$a_i^{(n)}=\int_{-1}^1\prod_{\substack{j=0\\ j\ne i}}^n\frac{x-x_j^*}{x_i^*-x_j^*}\,\mathrm{d}x=\int_{-1}^1\frac{p_{n+1}(x)}{\left(x-x_i^*\right)\left[p_{n+1}'(x_i^*)\right]}\,\mathrm{d}x\quad(i=0,1,2,\cdots,n-1,n)$$

算出其系数。下表给出了节点个数 $n+1\le5$ 时的 Gauss–Legendre 求积公式的节点 $\{x_i^*\}_{i=0}^n$ 和系数 $a_i^{(n)}$ 的值。

| $n$ | $x_i^*$ | $a_i^{(n)}$ ||---|---|---|| 1 | $\pm\sqrt{\dfrac{1}{3}}\approx\pm0.577\,350\,269\,2$ | $1$ || 2 | $\pm\sqrt{\dfrac{3}{5}}\approx\pm0.774\,596\,669\,2$；$0$ | $\dfrac{5}{9}\approx0.555\,555\,555\,6$；$\dfrac{8}{9}\approx0.888\,888\,888\,9$ || 3 | $\pm\dfrac{\sqrt{3-4\sqrt{0.3}}}{\sqrt{7}}\approx\pm0.339\,981\,043\,6$；$\pm\dfrac{\sqrt{3+4\sqrt{0.3}}}{\sqrt{7}}\approx\pm0.861\,136\,311\,6$ | $\dfrac{1}{2}+\dfrac{1}{12}\sqrt{\dfrac{10}{3}}\approx0.652\,145\,154\,9$；$\dfrac{1}{2}-\dfrac{1}{12}\sqrt{\dfrac{10}{3}}\approx0.347\,854\,845\,1$ || 4 | $\pm\dfrac{1}{3}\sqrt{5-2\sqrt{\dfrac{10}{7}}}\approx\pm0.538\,469\,310\,1$；$\pm\dfrac{1}{3}\sqrt{5+2\sqrt{\dfrac{10}{7}}}\approx\pm0.906\,179\,845\,9$；$0$ | $\dfrac{3\left(-0.7+5\sqrt{0.7}\right)}{10\left(-2+5\sqrt{0.7}\right)}\approx0.478\,628\,670\,5$；$\dfrac{3\left(0.7+5\sqrt{0.7}\right)}{10\left(2+5\sqrt{0.7}\right)}\approx0.236\,926\,885\,1$；$\dfrac{128}{225}\approx0.568\,888\,888\,9$ |

Legendre 多项式的根全部落在 $(-1,1)$ 上（从表中可以看到，点集 $\{x_i^*\}_{i=0}^n$ 中不包含 $x=\pm1$ 两点），也就是说，用 Gauss–Legendre 公式计算积分的近似值时，是用不到 $f(x)$ 在积分区间的端点处的函数值的。事实上，这是所有的 Gauss 型公式的特点，学了反常积分以后会知道，对于实际计算来说，这个特性具有极为重要的意义。

**例 7.6.3** @302

用 Gauss–Legendre 公式计算 $\displaystyle\int_{-1}^1\mathrm{e}^x\,\mathrm{d}x$ 的近似值。

解：

$$n=1:\quad I_1=\mathrm{e}^{0.577\,350\,269\,2}+\mathrm{e}^{-0.577\,350\,269\,2}=2.342\,696\,088\cdots;$$

$$n=2:\quad I_2=\frac{1}{9}\left[5\left(\mathrm{e}^{0.774\,596\,669\,2}+\mathrm{e}^{-0.774\,596\,669\,2}\right)+8\mathrm{e}^0\right]=2.350\,336\,928\cdots;$$

$$ \begin{aligned} n=4:\quad I_4={}&0.236\,926\,885\,1\left(\mathrm{e}^{0.906\,179\,845\,9}+\mathrm{e}^{-0.906\,179\,845\,9}\right)\\ &+0.478\,628\,670\,5\left(\mathrm{e}^{0.538\,469\,310\,1}+\mathrm{e}^{-0.538\,469\,310\,1}\right)+0.568\,888\,889\,\mathrm{e}^0\\ ={}&2.350\,402\,386\,58\cdots \end{aligned} $$

它们所花的代价与例 7.6.1 用的梯形公式、Simpson 公式和 Cotes 公式完全相同，但精度却不可同日而语。如 $n=4$ 时，在同样只计算 $5$ 个函数值情况下，绝对误差由 $O\left(10^{-4}\right)$ 减小到 $O\left(10^{-9}\right)$！

**注 (一般区间上的 Gauss–Legendre 公式)** @303

当积分区间为 $[a,b]$ 时，可以先作一个变换

$$t=\frac{b-a}{2}x+\frac{b+a}{2},$$

于是

$$\int_a^b f(t)\,\mathrm{d}t=\frac{b-a}{2}\int_{-1}^1f\left(\frac{b-a}{2}x+\frac{b+a}{2}\right)\mathrm{d}x,$$

就可以用 Gauss–Legendre 公式求解了。因此在 $[-1,1]$ 上建立的 Gauss–Legendre 公式可以推广到一般的积分区间上去。

除了 Gauss–Legendre 求积公式之外，还可以构造其他类型 Gauss 型求积公式，它们的基础都是定义在某个区间上的某一类特定的正交多项式，这里就不一一介绍了。

#### 习题（p303–304）

**习题 1** @303

（原书栏目为“计算实习题”，要求在教师指导下编制程序上机计算。）

利用 $\pi=4\int_0^1\dfrac{\mathrm{d}x}{1+x^2}$，

（1）用普通的梯形公式、Simpson 公式和 Cotes 公式，计算圆周率 $\pi$ 的近似值并与精确值加以比较；

（2）将区间 $[0,1]$ 分成 $4,8$ 等份，用复化梯形公式和复化 Simpson 公式计算 $\pi$ 的近似值，并与精确值加以比较；

（3）用 Romberg 方法计算 $\pi$ 的近似值，使它的精度达到 $O(10^{-8})$；

（4）分别用 $n=1,2,4$ 的 Gauss-Legendre 公式计算 $\pi$ 的近似值，并与前面的计算结果加以比较。

**习题 2** @303

设河面宽 $20\ \mathrm{m}$，从河的一岸向另一岸每隔 $2\ \mathrm{m}$ 测得的水深（单位：$\mathrm{m}$）如下：

| $x$ | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 | 20 ||---|---|---|---|---|---|---|---|---|---|---|---|| $y$ | 0 | 0.6 | 1.4 | 2.0 | 2.3 | 2.1 | 2.5 | 1.9 | 1.2 | 0.7 | 0 |

求河流的横断面积（如图 7.6.3）。

**习题 3** @303

分别用复化梯形公式和复化 Simpson 公式计算下列积分：

（1）$\int_0^1 e^{x^2}\,\mathrm{d}x$，$m=16$；

（2）$\int_0^\pi\dfrac{1-\cos x}{x}\,\mathrm{d}x$，$m=8$（可看成连续函数 $f(x)=\begin{cases}\dfrac{1-\cos x}{x},&x\neq 0,\\[8pt]0,&x=0\end{cases}$ 的积分）；

（3）$\int_0^1\sqrt{1-x^3}\,\mathrm{d}x$，$m=8$；

（4）$\int_0^2\dfrac{e^{-x}}{1+x^2}\,\mathrm{d}x$，$m=8$。

**习题 4** @304

用 Romberg 方法计算 $\int_1^2\dfrac{\mathrm{d}x}{x}$，精确到小数点后第 8 位。

**习题 5** @304

用一般的积分区间上的 Gauss-Legendre 公式（取 $n=4$）计算积分 $I(N)=\int_0^N e^{-x^2}\,\mathrm{d}x$：

（1）$N=1$；　（2）$N=3$；　（3）$N=10$。

并与$$\lim_{N\to\infty}\int_0^N e^{-x^2}\,\mathrm{d}x=\frac{\sqrt{\pi}}{2}$$的结果相比较。

**习题 6** @304

按第 3 题（2）同样的观点，计算 $f(x)=\int_0^x\dfrac{\sin t}{t}\,\mathrm{d}t\quad\left(x=\dfrac{k\pi}{3},\ k=1,2,\cdots,6\right)$，并作出 $f(x)$ 的大致图形。

## 第8章 反常积分

### 8.1 反常积分的概念和计算（p305–314）

前面讨论 Riemann 积分时，首先假定了积分区间 $[a,b]$ 有限且被积函数 $f(x)$ 在 $[a,b]$ 上有界，但在实际中经常会碰到不满足这两个条件、却确实需要求积分的情况。所以有必要突破 Riemann 积分的限制条件，考虑积分区间无限或被积函数无界的积分问题；这样的积分称为反常积分（或广义积分），而以前学过的 Riemann 积分相应地称为正常积分（或常义积分）。

**定义 (反常积分)** @305

积分区间无限或被积函数无界的积分称为**反常积分**（或**广义积分**），相应的 Riemann 积分称为**正常积分**（或**常义积分**）。

**例 8.1.1 (第二宇宙速度)** @305

由万有引力定律导出物体脱离地球引力范围的最低初速度，即第二宇宙速度。

**解** 设从地面垂直向上发射的质量为 $m$ 的物体飞出地球引力范围所需的最低初速度为 $v_0$。若它从地面飞到无穷远处克服地球引力所做的功为 $W$，则由功能原理，$v_0$ 须满足$$\frac{1}{2}mv_0^2\ge W.$$因此必须先求出物体从地球表面飞到无穷远处克服地球引力所做的功。

以地球质心为原点建立一维坐标，记地球半径为 $R$，设物体在 $r$ 处所受到的地球引力为 $F(r)\ (r\ge R)$，则由功的定义和微元法，有$$\mathrm{d}W=-F(r)\,\mathrm{d}r.$$求 $W$ 就是求函数 $-F(r)$ 在无穷区间 $[R,+\infty)$ 上的积分值，形式地写成$$W=-\int_R^{+\infty}F(r)\,\mathrm{d}r.$$先考虑物体从地面（$r=R$）飞到 $r=x\ (x>R)$ 处克服地球引力所做的功 $W(x)$（如图 8.1.1）：$$W(x)=-\int_R^{x}F(r)\,\mathrm{d}r.$$记 $M$ 为地球的质量，由万有引力定律，有$$F(r)=-G\frac{Mm}{r^2}\qquad (G\ \text{为引力常量}),$$而在地球表面，地球的引力即为重力，记 $g$ 是重力加速度，有$$F(R)=-G\frac{Mm}{R^2}=-mg,$$解得 $G=\dfrac{R^2g}{M}$，从而$$W(x)=R^2mg\int_R^x\frac{1}{r^2}\,\mathrm{d}r=R^2mg\left(-\frac{1}{r}\right)\Big|_R^x=Rmg\left(1-\frac{R}{x}\right).$$显然 $W=\lim\limits_{x\to+\infty}W(x)$，因此$$W=-\int_R^{+\infty}F(r)\,\mathrm{d}r=\lim_{x\to+\infty}\left(-\int_R^xF(r)\,\mathrm{d}r\right)=\lim_{x\to+\infty}Rmg\left(1-\frac{R}{x}\right)=Rmg.$$将 $W=Rmg$ 以及 $g=9.8\ \mathrm{m/s^2}$、地球半径 $R\approx 6371\ \mathrm{km}$ 代入关于 $v_0$ 的不等式，得到$$v_0\ge\sqrt{\frac{2W}{m}}=\sqrt{2Rg}=\sqrt{2\times 6371\times 10^3\times 9.8\times 10^{-3}}\approx 11.2\quad(\mathrm{km/s}).$$这就是第二宇宙速度。

需要求无穷区间上积分的类似例子在实际应用中比比皆是，它有三种形式：$\int_a^{+\infty}f(x)\,\mathrm{d}x$、$\int_{-\infty}^{b}f(x)\,\mathrm{d}x$ 和 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$。由于形式上有$$\int_{-\infty}^{b}f(x)\,\mathrm{d}x\overset{x=-t}{=}-\int_{+\infty}^{-b}f(-t)\,\mathrm{d}t=\int_{-b}^{+\infty}f(-t)\,\mathrm{d}t$$及$$\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=\int_{-\infty}^{a}f(x)\,\mathrm{d}x+\int_a^{+\infty}f(x)\,\mathrm{d}x,$$因此下面的讨论仅就 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 形式来展开。

**定义 8.1.1 (无穷区间上的反常积分)** @306

设函数 $f(x)$ 在 $[a,+\infty)$ 有定义，且在任意有限区间 $[a,A]\subset[a,+\infty)$ 上可积。若极限$$\lim_{A\to+\infty}\int_a^A f(x)\,\mathrm{d}x$$存在，则称反常积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ **收敛**（或称 $f(x)$ 在 $[a,+\infty)$ 上可积），其积分值为$$\int_a^{+\infty}f(x)\,\mathrm{d}x=\lim_{A\to+\infty}\int_a^A f(x)\,\mathrm{d}x;$$否则称反常积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ **发散**。

对反常积分 $\int_{-\infty}^{b}f(x)\,\mathrm{d}x$ 与 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$ 可类似地给出敛散性定义。注意只有当 $\int_{-\infty}^{a}f(x)\,\mathrm{d}x$ 和 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 都收敛时，才认为 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$ 是收敛的。

设 $f(x)$ 在 $[a,+\infty)$ 连续，$F(x)$ 是它在 $[a,+\infty)$ 上的一个原函数，由 Newton–Leibniz 公式，$$\int_a^{+\infty}f(x)\,\mathrm{d}x=\lim_{A\to+\infty}\int_a^A f(x)\,\mathrm{d}x=\lim_{A\to+\infty}F(x)\Big|_a^A=\lim_{A\to+\infty}\left[F(A)-F(a)\right],$$因此反常积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 的敛散性等价于函数极限 $\lim\limits_{A\to+\infty}F(A)$ 的敛散性。当函数 $f(x)\ge 0$ 时，反常积分收敛表示由曲线 $y=f(x)$、直线 $x=a$ 和 $x$ 轴所界定区域的面积（如图 8.1.2）是个有限值。

**例 8.1.2 ($p$-积分)** @307

讨论 $\displaystyle\int_1^{+\infty}\frac{1}{x^p}\,\mathrm{d}x$ 的敛散性（$p\in\mathbf{R}$）。

**解** 当 $p\ne 1$ 时，$$\int_1^{+\infty}\frac{1}{x^p}\,\mathrm{d}x=\lim_{A\to+\infty}\frac{x^{-p+1}}{1-p}\Big|_1^A=\lim_{A\to+\infty}\frac{A^{1-p}-1}{1-p}=\begin{cases}\dfrac{1}{p-1}, & p>1,\\[4pt] +\infty, & p<1.\end{cases}$$当 $p=1$ 时，$$\int_1^{+\infty}\frac{1}{x}\,\mathrm{d}x=\lim_{A\to+\infty}\ln x\Big|_1^A=\lim_{A\to+\infty}\ln A=+\infty.$$因此，当 $p>1$ 时，反常积分收敛于 $\dfrac{1}{p-1}$；当 $p\le 1$ 时，反常积分发散。

为了简便，一般仿照正常积分的 Newton–Leibniz 公式的表达形式，将反常积分形式地写成$$\int_a^{+\infty}f(x)\,\mathrm{d}x=F(x)\Big|_a^{+\infty},$$只要将 $F(+\infty)$ 理解为极限值 $\lim\limits_{x\to+\infty}F(x)$ 就行了。

**例 8.1.3 (指数函数的无穷积分)** @307

讨论 $\displaystyle\int_0^{+\infty}\mathrm{e}^{-ax}\,\mathrm{d}x$ 的敛散性（$a\in\mathbf{R}$）。

**解** 当 $a\ne 0$ 时，$$\int_0^{+\infty}\mathrm{e}^{-ax}\,\mathrm{d}x=-\frac{\mathrm{e}^{-ax}}{a}\Big|_0^{+\infty}=\begin{cases}\dfrac{1}{a}, & a>0,\\[4pt] +\infty, & a<0.\end{cases}$$而当 $a=0$ 时上述积分显然发散至 $+\infty$。因此，当 $a>0$ 时，积分收敛于 $\dfrac{1}{a}$；当 $a\le 0$ 时，积分发散。

**例 8.1.4** @307

计算 $\displaystyle\int_{-\infty}^{+\infty}\frac{1}{1+x^2}\,\mathrm{d}x$。

**解**$$\int_{-\infty}^{+\infty}\frac{1}{1+x^2}\,\mathrm{d}x=\int_{-\infty}^{0}\frac{1}{1+x^2}\,\mathrm{d}x+\int_0^{+\infty}\frac{1}{1+x^2}\,\mathrm{d}x=\arctan x\Big|_{-\infty}^0+\arctan x\Big|_0^{+\infty}=\pi.$$

在例 7.4.7 求半径为 $a$ 的圆的周长 $l$ 的第一种解法中，采用直角坐标系下的显式方程 $y=\sqrt{a^2-x^2}$，求出了$$l=4a\int_0^a\frac{\mathrm{d}x}{\sqrt{a^2-x^2}}=4a\cdot\arcsin\frac{x}{a}\Big|_0^a=2\pi a.$$这里 Riemann 积分要求被积函数在积分区间上有界，但 $\dfrac{1}{\sqrt{a^2-x^2}}$ 在 $[0,a]$ 上却是无界的（当 $x\to a-$ 时函数值趋于 $+\infty$，见图 8.1.3）。这就是下面要讨论的另一类反常积分——无界函数的积分；只是由于其原函数 $\arcsin\dfrac{x}{a}$ 为大家所熟知，且在 $[0,a]$ 连续，按常规将积分上下限代入时没觉察到有什么不妥而已。

如果函数 $f(x)$ 在点 $x_0$ 的任何一个去心邻域上是无界的，则称 $x_0$ 为 $f(x)$ 的**奇点**。由积分的区间可加性，假定 $f(x)$ 在 $[a,b]$ 上只有一个奇点 $x=b$。

**定义 8.1.2 (无界函数的反常积分)** @308

设函数 $f(x)$ 在 $x=b$ 的左邻域无界。若对于任意 $\eta\in(0,b-a)$，$f(x)$ 在区间 $[a,b-\eta]$ 上有界可积，且极限$$\lim_{\eta\to 0+}\int_a^{b-\eta}f(x)\,\mathrm{d}x$$存在，则称反常积分 $\int_a^b f(x)\,\mathrm{d}x$ **收敛**（或称无界函数 $f(x)$ 在 $[a,b]$ 上可积），其积分值为$$\int_a^b f(x)\,\mathrm{d}x=\lim_{\eta\to 0+}\int_a^{b-\eta}f(x)\,\mathrm{d}x;$$否则称反常积分 $\int_a^b f(x)\,\mathrm{d}x$ **发散**。

$x=a$ 为奇点和 $x=c\in(a,b)$ 为奇点的情况可以类似定义。当 $x=c$ 为奇点时，注意只有当 $\int_a^c f(x)\,\mathrm{d}x$ 和 $\int_c^b f(x)\,\mathrm{d}x$ 都收敛时，才认为 $\int_a^b f(x)\,\mathrm{d}x$ 是收敛的，且规定$$\int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x.$$

**例 8.1.5 ($p$-积分)** @308

讨论 $\displaystyle\int_0^1\frac{1}{x^p}\,\mathrm{d}x$ 的敛散性（$p\in\mathbf{R}$）。

**解** 当 $p\ne 1$ 时，$$\int_0^1\frac{1}{x^p}\,\mathrm{d}x=\lim_{\eta\to 0+}\frac{x^{-p+1}}{1-p}\Big|_\eta^1=\lim_{\eta\to 0+}\frac{1-\eta^{1-p}}{1-p}=\begin{cases}+\infty, & p>1,\\[4pt] \dfrac{1}{1-p}, & p<1.\end{cases}$$当 $p=1$ 时，$$\int_0^1\frac{1}{x}\,\mathrm{d}x=\lim_{\eta\to 0+}\ln x\Big|_\eta^1=-\lim_{\eta\to 0+}\ln\eta=+\infty.$$因此，当 $p<1$ 时，积分收敛于 $\dfrac{1}{1-p}$；当 $p\ge 1$ 时，积分发散。

例 8.1.2 和例 8.1.5 中的积分一般称为 **$p$-积分**，对于判别其他反常积分的敛散性具有十分重要的作用。

同样可以将无界函数的反常积分形式地写成$$\int_a^b f(x)\,\mathrm{d}x=F(x)\Big|_a^b,$$这时它与正常积分的 Newton–Leibniz 公式完全相同，但必须把右端理解为极限过程，即$$F(x)\Big|_a^b=\lim_{x\to b-}F(x)-F(a)=F(b-)-F(a).$$

**例 8.1.6 (内部奇点)** @309

讨论反常积分 $\displaystyle\int_{-1}^1\frac{\mathrm{e}^{\frac{1}{x}}}{x^2}\,\mathrm{d}x$ 的敛散性。

**解** $x=0$ 是被积函数的惟一奇点，但这一点在积分区间的内部，因而将积分分解$$\int_{-1}^1\frac{\mathrm{e}^{\frac{1}{x}}}{x^2}\,\mathrm{d}x=\int_{-1}^0\frac{\mathrm{e}^{\frac{1}{x}}}{x^2}\,\mathrm{d}x+\int_0^1\frac{\mathrm{e}^{\frac{1}{x}}}{x^2}\,\mathrm{d}x,$$经计算$$\int_{-1}^0\frac{\mathrm{e}^{\frac{1}{x}}}{x^2}\,\mathrm{d}x=\left(-\mathrm{e}^{\frac{1}{x}}\right)\Big|_{-1}^0=\frac{1}{\mathrm{e}},\qquad \int_0^1\frac{\mathrm{e}^{\frac{1}{x}}}{x^2}\,\mathrm{d}x=\left(-\mathrm{e}^{\frac{1}{x}}\right)\Big|_0^1=+\infty,$$所以 $\displaystyle\int_{-1}^1\frac{\mathrm{e}^{\frac{1}{x}}}{x^2}\,\mathrm{d}x$ 发散。

容易看出，无穷区间上的反常积分与无界函数的反常积分可以互相转换。例如当 $a>0$ 时，$$\int_a^{+\infty}f(x)\,\mathrm{d}x=-\int_{\frac{1}{a}}^0\frac{1}{t^2}f\left(\frac{1}{t}\right)\mathrm{d}t=\int_0^{\frac{1}{a}}g(t)\,\mathrm{d}t\qquad\left(\text{作代换 }x=\frac{1}{t},\ g(t)=\frac{1}{t^2}f\left(\frac{1}{t}\right)\right),$$这就化成了无界函数的反常积分。因此，后面的讨论经常只对一类反常积分进行。

最后以无穷区间的反常积分为例，指出反常积分的一个重要特性。设 $f(x)$ 在 $[a,+\infty)$ 有定义，例 8.1.2 告诉我们，$\lim\limits_{x\to+\infty}f(x)=0$ 并不能保证 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛。

**例 8.1.7 (收敛但被积函数无界)** @310

设 $f(x)$ 在 $[1,+\infty)$ 按如下方式定义：$$f(x)=\begin{cases}n+1, & x\in\left[n,\ n+\dfrac{1}{n(n+1)^2}\right],\\[6pt] 0, & x\in\left(n+\dfrac{1}{n(n+1)^2},\ n+1\right),\end{cases}\qquad n=1,2,\cdots$$则 $\int_1^{+\infty}f(x)\,\mathrm{d}x$ 收敛，但 $f(x)$ 在 $[1,+\infty)$ 上无界。

**解** 对于任意 $A>1$，总可以取自然数 $n$，使得 $A\in[n,n+1)$。由于 $f(x)\ge 0$，因此$$\int_1^A f(x)\,\mathrm{d}x\le\int_1^{n+1}f(x)\,\mathrm{d}x.$$当 $n\to\infty$ 时，$$\lim_{n\to\infty}\int_1^n f(x)\,\mathrm{d}x=\lim_{n\to\infty}\left[\int_1^2f(x)\,\mathrm{d}x+\int_2^3f(x)\,\mathrm{d}x+\cdots+\int_{n-1}^n f(x)\,\mathrm{d}x\right]$$$$=\lim_{n\to\infty}\left[\frac{1}{1\cdot 2}+\frac{1}{2\cdot 3}+\frac{1}{3\cdot 4}+\cdots+\frac{1}{(n-1)\cdot n}\right]$$$$=\lim_{n\to\infty}\left[\left(1-\frac{1}{2}\right)+\left(\frac{1}{2}-\frac{1}{3}\right)+\left(\frac{1}{3}-\frac{1}{4}\right)+\cdots+\left(\frac{1}{n-1}-\frac{1}{n}\right)\right]=\lim_{n\to\infty}\left(1-\frac{1}{n}\right)=1.$$同理也有 $\lim\limits_{n\to\infty}\int_1^{n+1}f(x)\,\mathrm{d}x=1$。由极限的夹逼性，$$\int_1^{+\infty}f(x)\,\mathrm{d}x=\lim_{A\to+\infty}\int_1^A f(x)\,\mathrm{d}x=1,$$但 $f(x)$ 显然是无界的。即使 $f(x)$ 在 $[a,+\infty)$ 连续（甚至 $n$ 次可微），也可仿照上例构造出使积分收敛而 $f(x)$ 无界的例子。

#### 反常积分计算

第七章关于定积分的性质，对于反常积分大多相应成立，如线性性质、保序性、区间可加性等；但也有一些性质，如乘积可积性，却不再成立。定积分的一切计算法则，如线性运算、换元积分法、分部积分法等，也都可以平行地用于反常积分。

**例 8.1.8 ($\Gamma$ 型递推)** @310

计算 $\displaystyle I_n=\int_0^{+\infty}\mathrm{e}^{-x}x^n\,\mathrm{d}x$（$n$ 是非负整数）。

**解** 由例 8.1.3，$I_0=\displaystyle\int_0^{+\infty}\mathrm{e}^{-x}\,\mathrm{d}x=1$。当 $n\ge 1$ 时，利用分部积分$$I_n=\int_0^{+\infty}\mathrm{e}^{-x}x^n\,\mathrm{d}x=\left(-\mathrm{e}^{-x}x^n\right)\Big|_0^{+\infty}+n\int_0^{+\infty}\mathrm{e}^{-x}x^{n-1}\,\mathrm{d}x=n\int_0^{+\infty}\mathrm{e}^{-x}x^{n-1}\,\mathrm{d}x=nI_{n-1},$$因此，当 $n\ge 1$ 时，$$I_n=n!.$$

**例 8.1.9** @311

计算 $\displaystyle\int_0^1\ln x\,\mathrm{d}x$。

**解** 应用分部积分法，注意 $\lim\limits_{x\to 0+}x\ln x=0$，$$\int_0^1\ln x\,\mathrm{d}x=(x\ln x)\Big|_0^1-\int_0^1\mathrm{d}x=-\int_0^1\mathrm{d}x=-1.$$本例也可以用换元积分法：令 $\ln x=-t$，则 $\ln x\,\mathrm{d}x=t\mathrm{e}^{-t}\,\mathrm{d}t$，由例 8.1.8，$$\int_0^1\ln x\,\mathrm{d}x=\int_{+\infty}^0 t\mathrm{e}^{-t}\,\mathrm{d}t=-I_1=-1.$$

**例 8.1.10** @311

计算 $\displaystyle I_n=\int_0^{+\infty}\frac{\mathrm{d}x}{(x^2+a^2)^n}$。

**解** 与例 6.2.18 类似，对于 $n\ge 2$，利用分部积分，就有$$I_n=\int_0^{+\infty}\frac{1}{(x^2+a^2)^n}\,\mathrm{d}x=\frac{1}{a^2}\int_0^{+\infty}\frac{x^2+a^2-x^2}{(x^2+a^2)^n}\,\mathrm{d}x$$$$=\frac{I_{n-1}}{a^2}+\frac{1}{a^2}\int_0^{+\infty}\frac{-x^2}{(x^2+a^2)^n}\,\mathrm{d}x=\frac{I_{n-1}}{a^2}+\frac{1}{2a^2(n-1)}\int_0^{+\infty}x\,\mathrm{d}\left(\frac{1}{(x^2+a^2)^{n-1}}\right)$$$$=\frac{I_{n-1}}{a^2}-\frac{I_{n-1}}{2a^2(n-1)}+\frac{1}{2a^2(n-1)}\cdot\frac{x}{(x^2+a^2)^{n-1}}\Big|_0^{+\infty}=\frac{1}{a^2}\cdot\frac{2n-3}{2n-2}\cdot I_{n-1};$$以此类推，并注意到$$I_1=\int_0^{+\infty}\frac{\mathrm{d}x}{x^2+a^2}=\frac{1}{a}\arctan\frac{x}{a}\Big|_0^{+\infty}=\frac{\pi}{2a},$$即有$$I_n=\left(\frac{1}{a^2}\cdot\frac{2n-3}{2n-2}\right)I_{n-1}=\left(\frac{1}{a^2}\cdot\frac{2n-3}{2n-2}\right)\left(\frac{1}{a^2}\cdot\frac{2n-5}{2n-4}\right)I_{n-2}$$$$=\cdots=\frac{1}{a^{2n-2}}\cdot\frac{(2n-3)!!}{(2n-2)!!}\cdot I_1=\frac{\pi}{2a^{2n-1}}\cdot\frac{(2n-3)!!}{(2n-2)!!}.$$

**例 8.1.11** @311

计算 $\displaystyle I=\int_0^{\frac{\pi}{2}}\ln\sin x\,\mathrm{d}x$。

**解** 作变量代换 $x=2t$，则$$I=\int_0^{\frac{\pi}{2}}\ln\sin x\,\mathrm{d}x=2\int_0^{\frac{\pi}{4}}\ln\sin 2t\,\mathrm{d}t=2\int_0^{\frac{\pi}{4}}\ln(2\sin t\cos t)\,\mathrm{d}t$$$$=\frac{\pi}{2}\ln 2+2\int_0^{\frac{\pi}{4}}\ln\sin t\,\mathrm{d}t+2\int_0^{\frac{\pi}{4}}\ln\cos t\,\mathrm{d}t.$$对后一积分作代换 $t=\dfrac{\pi}{2}-u$，则$$I=\frac{\pi}{2}\ln 2+2\int_0^{\frac{\pi}{4}}\ln\sin t\,\mathrm{d}t-2\int_{\frac{\pi}{4}}^{\frac{\pi}{2}}\ln\sin t\,\mathrm{d}t=\frac{\pi}{2}\ln 2+2I,$$于是求得$$I=-\frac{\pi}{2}\ln 2.$$

**例 8.1.12** @312

求 $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}$（$\alpha\in\mathbf{R}$）。

**解**$$\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}=\int_0^1\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}+\int_1^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})},$$在上式右端的第二个积分中令 $x=\dfrac{1}{t}$，得到$$\int_1^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}=\int_1^0\frac{-t^{\alpha}\,\mathrm{d}t}{(1+t^2)(1+t^{\alpha})}=\int_0^1\frac{x^{\alpha}\,\mathrm{d}x}{(1+x^2)(1+x^{\alpha})},$$于是$$\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}=\int_0^1\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}+\int_1^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}$$$$=\int_0^1\frac{\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}+\int_0^1\frac{x^{\alpha}\,\mathrm{d}x}{(1+x^2)(1+x^{\alpha})}=\int_0^1\frac{\mathrm{d}x}{1+x^2}=\arctan x\Big|_0^1=\frac{\pi}{4}.$$

考察反常积分 $\displaystyle\int_{-\infty}^{+\infty}\sin x\,\mathrm{d}x$。由定义$$\int_{-\infty}^{+\infty}\sin x\,\mathrm{d}x=-\lim_{A\to+\infty}\cos A+\lim_{A'\to-\infty}\cos A',$$由于这里 $A\to+\infty$ 与 $A'\to-\infty$ 是独立的，因此极限不存在，$\int_{-\infty}^{+\infty}\sin x\,\mathrm{d}x$ 发散。如果要求 $A\to+\infty$ 与 $A'\to-\infty$“同步”进行，即 $A'=-A$，则有$$\int_{-\infty}^{+\infty}\sin x\,\mathrm{d}x=-\lim_{A\to+\infty}\left[\cos A-\cos(-A)\right]=0,$$即 $\int_{-\infty}^{+\infty}\sin x\,\mathrm{d}x$ 在这么一种意义下是“收敛”的。

**定义 8.1.3 (Cauchy 主值)** @312

若$$\lim_{A\to+\infty}\int_{-A}^{A}f(x)\,\mathrm{d}x=\lim_{A\to+\infty}\left[F(A)-F(-A)\right]$$收敛，则称该极限值为 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$ 的 **Cauchy 主值**，记为$$(\mathrm{cpv})\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x.$$

当 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$ 收敛时，显然有$$(\mathrm{cpv})\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x;$$而当它发散时，它的 Cauchy 主值也有可能存在，因此 Cauchy 主值推广了反常积分的收敛概念。无界函数的反常积分也有相应的 Cauchy 主值概念。

**例 8.1.13 (无界函数的 Cauchy 主值)** @313

计算 $\displaystyle\int_{-1}^1\frac{1}{x}\,\mathrm{d}x$ 和 $\displaystyle(\mathrm{cpv})\int_{-1}^1\frac{1}{x}\,\mathrm{d}x$。

**解** $x=0$ 是它的惟一奇点，将它分解为两部分，$$\int_{-1}^1\frac{1}{x}\,\mathrm{d}x=\int_{-1}^0\frac{1}{x}\,\mathrm{d}x+\int_0^1\frac{1}{x}\,\mathrm{d}x=\lim_{\eta'\to 0-}\int_{-1}^{\eta'}\frac{1}{x}\,\mathrm{d}x+\lim_{\eta\to 0+}\int_\eta^1\frac{1}{x}\,\mathrm{d}x=\lim_{\eta'\to 0-}\ln(-\eta')-\lim_{\eta\to 0+}\ln\eta,$$由 $\eta\to 0+$ 和 $\eta'\to 0-$ 的独立性，易知 $\int_{-1}^1\frac{1}{x}\,\mathrm{d}x$ 是发散的。但若取 $\eta'=-\eta$，则有$$(\mathrm{cpv})\int_{-1}^1\frac{1}{x}\,\mathrm{d}x=\lim_{\eta\to 0+}\left[\ln\eta-\ln\eta\right]=0.$$以后会学到，Cauchy 主值在某些领域中有独到的作用。

**注 (反常积分的数值计算)** @313

对于已确认收敛的反常积分，如果其原函数不能用初等函数表示，除了极少数可以通过特殊技巧积出之外，只能借助数值方法求积分值。求反常积分值的计算格式首推 **Gauss 型求积公式**：它计算精度高，而且任何形式的 Gauss 型求积公式都只需用到积分区间的内点，这是它最突出的优点（基于 Newton–Cotes 公式的数值方法则毫无例外地需用到端点）。也就是说，对于奇点在端点的无界函数的反常积分，如$$\int_{-1}^1\frac{1}{1+t}\ln\frac{1-t}{2}\,\mathrm{d}t,$$（这是由 $\displaystyle\int_0^1\frac{\ln(1-x)}{x}\,\mathrm{d}x$ 通过变换 $x=\frac{1+t}{2}$ 得到的，其值为 $-\frac{\pi^2}{6}=-1.644\,934\,0\cdots$），可以视其为常义积分而直接套用 Gauss–Legendre 公式，根本无须对 $t=\pm 1$ 加以特殊的“关照”——它们在计算过程中是决不会被用到的。Gauss 型节点 $\{x_i^*\}_{i=0}^n$ 和系数 $a_i^{(n)}$ 可在数学工具书中查到，将它们代入$$\int_{-1}^1 f(x)\,\mathrm{d}x\approx\sum_{i=0}^n a_i^{(n)}f(x_i^*),$$就可以算出积分的近似值。用不同的 $n$ 计算上述积分的近似值如下表；因无界函数在端点附近变化较剧烈，实际计算时 $n$ 应取得大些（如 20 以上，从编程和上机角度讲，$n=5$ 和 $n=50$ 并没有本质差别），方能获得较好效果。

| $n$ | 5 | 8 | 12 | 20 | 48 ||---|---|---|---|---|---|| 计算值 | $-1.6242\cdots$ | $-1.6362\cdots$ | $-1.6408\cdots$ | $-1.6434\cdots$ | $-1.6446\cdots$ || 相对误差 | $1.2\times 10^{-2}$ | $5.2\times 10^{-3}$ | $2.5\times 10^{-3}$ | $9.1\times 10^{-4}$ | $1.6\times 10^{-4}$ |

无穷区间的反常积分的处理方法大致有三种：

1. 取一个足够大的数 $A$，用 $\int_a^A f(x)\,\mathrm{d}x$ 作为 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 的近似值，这时问题已化成了常义积分；2. 将 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 通过变换 $x=\dfrac{1}{t}$ 化成无界函数在有限区间上的反常积分，再用上述针对无界函数的方法；3. 直接使用 $[0,+\infty)$ 或 $(-\infty,+\infty)$ 上的 Gauss 型求积公式（这部分内容已超出本书的范围）。

#### 习题（p314–315）

**习题 1** @314

物理学中称电场力将单位正电荷从电场中某点移至无穷远处所做的功为电场在该点处的电位。一个带电量 $+q$ 的点电荷产生的电场对距离 $r$ 处的单位正电荷的电场力为 $F=k\dfrac{q}{r^2}$（$k$ 为常数），求距电场中心 $x$ 处的电位（如图 8.1.4）。

**习题 2** @314

证明：若 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 和 $\int_a^{+\infty}g(x)\,\mathrm{d}x$ 收敛，$k_1$ 和 $k_2$ 为常数，则 $\int_a^{+\infty}[k_1f(x)+k_2g(x)]\,\mathrm{d}x$ 也收敛，且

$$\int_a^{+\infty}[k_1f(x)+k_2g(x)]\,\mathrm{d}x=k_1\int_a^{+\infty}f(x)\,\mathrm{d}x+k_2\int_a^{+\infty}g(x)\,\mathrm{d}x.$$

**习题 3** @314

计算下列无穷区间上的反常积分（发散也是一种计算结果）：

(1) $\int_0^{+\infty}\mathrm{e}^{-2x}\sin 5x\,\mathrm{d}x$；

(2) $\int_0^{+\infty}\mathrm{e}^{-3x}\cos 2x\,\mathrm{d}x$；

(3) $\int_{-\infty}^{+\infty}\dfrac{1}{x^2+x+1}\,\mathrm{d}x$；

(4) $\int_0^{+\infty}\dfrac{1}{(x^2+a^2)(x^2+b^2)}\,\mathrm{d}x\ (a>0,\ b>0)$；

(5) $\int_0^{+\infty}x\mathrm{e}^{ax^2}\,\mathrm{d}x\ (a\in\mathbf{R})$；

(6) $\int_2^{+\infty}\dfrac{1}{x\ln^p x}\,\mathrm{d}x\ (p\in\mathbf{R})$；

(7) $\int_{-\infty}^{+\infty}\dfrac{1}{(x^2+1)^{3/2}}\,\mathrm{d}x$；

(8) $\int_0^{+\infty}\dfrac{1}{(\mathrm{e}^x+\mathrm{e}^{-x})^2}\,\mathrm{d}x$；

(9) $\int_0^{+\infty}\dfrac{1}{x^4+1}\,\mathrm{d}x$；

(10) $\int_0^{+\infty}\dfrac{\ln x}{1+x^2}\,\mathrm{d}x$。

**习题 4** @314

计算下列无界函数的反常积分（发散也是一种计算结果）：

(1) $\int_0^1\dfrac{x}{\sqrt{1-x^2}}\,\mathrm{d}x$；

(2) $\int_1^{\mathrm{e}}\dfrac{1}{x\sqrt{1-\ln^2 x}}\,\mathrm{d}x$；

(3) $\int_1^2\dfrac{x}{\sqrt{x-1}}\,\mathrm{d}x$；

(4) $\int_0^1\dfrac{1}{(2-x)\sqrt{1-x}}\,\mathrm{d}x$；

(5) $\int_{-1}^1\dfrac{1}{x^3}\sin\dfrac{1}{x^2}\,\mathrm{d}x$；

(6) $\int_0^{\frac{\pi}{2}}\dfrac{1}{\sqrt{\tan x}}\,\mathrm{d}x$。

**习题 5** @314

求极限 $\lim\limits_{n\to\infty}\dfrac{\sqrt[n]{n!}}{n}$。

**习题 6** @314

计算下列反常积分：

(1) $\int_0^{\frac{\pi}{2}}\ln\cos x\,\mathrm{d}x$；

(2) $\int_0^{\pi}x\ln\sin x\,\mathrm{d}x$；

(3) $\int_0^{\frac{\pi}{2}}x\cot x\,\mathrm{d}x$；

(4) $\int_0^1\dfrac{\arcsin x}{x}\,\mathrm{d}x$；

(5) $\int_0^1\dfrac{\ln x}{\sqrt{1-x^2}}\,\mathrm{d}x$。

**习题 7** @315

求下列反常积分的 Cauchy 主值：

(1) $(\mathrm{cpv})\int_{-\infty}^{+\infty}\dfrac{1+x}{1+x^2}\,\mathrm{d}x$；

(2) $(\mathrm{cpv})\int_1^4\dfrac{1}{x-2}\,\mathrm{d}x$；

(3) $(\mathrm{cpv})\int_{1/2}^{2}\dfrac{1}{x\ln x}\,\mathrm{d}x$。

**习题 8** @315

说明一个无界函数的反常积分可以化为无穷区间的反常积分。

**习题 9** @315

(1) 以 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 为例，叙述并证明反常积分的保序性和区间可加性；

(2) 举例说明，对于反常积分不再成立乘积可积性。

**习题 10** @315

证明：当 $a>0$ 时，只要下式两边的反常积分有意义，就有

$$\int_0^{+\infty}f\left(\frac{x}{a}+\frac{a}{x}\right)\frac{\ln x}{x}\,\mathrm{d}x=\ln a\int_0^{+\infty}f\left(\frac{x}{a}+\frac{a}{x}\right)\frac{1}{x}\,\mathrm{d}x.$$

**习题 11** @315

设 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛，且 $\lim\limits_{x\to+\infty}f(x)=A$。证明 $A=0$。

**习题 12** @315

设 $f(x)$ 在 $[a,+\infty)$ 上可导，且 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 与 $\int_a^{+\infty}f'(x)\,\mathrm{d}x$ 都收敛，证明 $\lim\limits_{x\to+\infty}f(x)=0$。

**习题 13 (计算实习题 1)** @315

（原书栏目为“计算实习题”，要求自编通用 Gauss-Legendre 求积公式上机计算，并与精确值比较。）

计算 $\displaystyle\int_0^1\frac{\ln(1-x)}{x}\,\mathrm{d}x$，精确值为 $-\dfrac{\pi^2}{6}$。

**习题 14 (计算实习题 2)** @315

计算 $\displaystyle\int_0^1\ln x\ln(1-x)\,\mathrm{d}x$，精确值为 $2-\dfrac{\pi^2}{6}$。

**习题 15 (计算实习题 3)** @315

计算 $\displaystyle\int_0^{\frac{\pi}{2}}\ln\cos x\,\mathrm{d}x$，精确值为 $-\dfrac{\pi}{2}\ln2$。

**习题 16 (计算实习题 4)** @315

计算 $\displaystyle\int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$，精确值为 $\dfrac{\pi}{2}$。

**习题 17 (计算实习题 5)** @315

计算 $\displaystyle\int_0^{+\infty}\sin(x^2)\,\mathrm{d}x$，精确值为 $\dfrac12\sqrt{\dfrac{\pi}{2}}$。

### 8.2 反常积分的收敛判别法（p315–326）

**定理 8.2.1 (Cauchy 收敛原理)** @316

反常积分 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛的充分必要条件是：对任意给定的 $\varepsilon>0$，存在 $A_0\ge a$，使得对任意 $A,A'\ge A_0$，有

$$\left|\int_A^{A'}f(x)\,\mathrm{d}x\right|<\varepsilon.$$

**定义 8.2.1 (绝对收敛与条件收敛)** @316

设 $f(x)$ 在任意有限区间 $[a,A]\subset[a,+\infty)$ 上可积，且 $\displaystyle\int_a^{+\infty}|f(x)|\,\mathrm{d}x$ 收敛，则称 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ **绝对收敛**（或称 $f(x)$ 在 $[a,+\infty)$ 上**绝对可积**）。

若 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛而非绝对收敛，则称 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ **条件收敛**（或称 $f(x)$ 在 $[a,+\infty)$ 上**条件可积**）。

**推论 (绝对收敛蕴涵收敛)** @316

若反常积分 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 绝对收敛，则它一定收敛。

**定理 8.2.2 (比较判别法)** @316

设在 $[a,+\infty)$ 上恒有

$$0\le f(x)\le K\varphi(x),$$

其中 $K$ 是正常数，则

（1）当 $\displaystyle\int_a^{+\infty}\varphi(x)\,\mathrm{d}x$ 收敛时 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 也收敛；

（2）当 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 发散时 $\displaystyle\int_a^{+\infty}\varphi(x)\,\mathrm{d}x$ 也发散。

**例 8.2.1** @317

讨论 $\displaystyle\int_1^{+\infty}\frac{\cos 2x\sin x}{\sqrt{x^3+a^2}}\,\mathrm{d}x$ 的敛散性（$a$ 是常数）。

解：因为当 $x\ge1$ 时有

$$\left|\frac{\cos 2x\sin x}{\sqrt{x^3+a^2}}\right|\le\frac{1}{x\sqrt{x}},$$

在例 8.1.2 中已知 $\displaystyle\int_1^{+\infty}\frac{1}{x\sqrt{x}}\,\mathrm{d}x$ 收敛，由比较判别法，$\displaystyle\int_1^{+\infty}\frac{\cos 2x\sin x}{\sqrt{x^3+a^2}}\,\mathrm{d}x$ 绝对收敛，所以 $\displaystyle\int_1^{+\infty}\frac{\cos 2x\sin x}{\sqrt{x^3+a^2}}\,\mathrm{d}x$ 收敛。

**注 (比较判别法条件的放宽)** @317

在定理 8.2.2 中，条件"在 $[a,+\infty)$ 上恒有 $0\le f(x)\le K\varphi(x)$"可以放宽为"存在 $A\ge a$，在 $[A,+\infty)$ 上恒有 $0\le f(x)\le K\varphi(x)$"。

**推论 (比较判别法的极限形式)** @317

设在 $[a,+\infty)$ 上恒有 $f(x)\ge0$ 和 $\varphi(x)\ge0$，且

$$\lim_{x\to+\infty}\frac{f(x)}{\varphi(x)}=l,$$

则

（1）若 $0\le l<+\infty$，则当 $\displaystyle\int_a^{+\infty}\varphi(x)\,\mathrm{d}x$ 收敛时 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 也收敛；

（2）若 $0<l\le+\infty$，则当 $\displaystyle\int_a^{+\infty}\varphi(x)\,\mathrm{d}x$ 发散时 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 也发散。

所以，当 $0<l<+\infty$ 时，$\displaystyle\int_a^{+\infty}\varphi(x)\,\mathrm{d}x$ 和 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 同时收敛或同时发散。

**例 8.2.2** @318

讨论 $\displaystyle\int_1^{+\infty}\frac{1}{\sqrt[3]{x^4+3x^3+5x^2+2x-1}}\,\mathrm{d}x$ 的敛散性。

解：因为

$$\lim_{x\to+\infty}\frac{\sqrt[3]{x^4}}{\sqrt[3]{x^4+3x^3+5x^2+2x-1}}=1,$$

而 $\displaystyle\int_1^{+\infty}\frac{1}{x^{4/3}}\,\mathrm{d}x$ 收敛，所以 $\displaystyle\int_1^{+\infty}\frac{1}{\sqrt[3]{x^4+3x^3+5x^2+2x-1}}\,\mathrm{d}x$ 收敛。

**定理 8.2.3 (Cauchy 判别法)** @318

设在 $[a,+\infty)\subset(0,+\infty)$ 上恒有 $f(x)\ge0$，$K$ 是正常数，

（1）若 $f(x)\le\dfrac{K}{x^p}$，且 $p>1$，则 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛；

（2）若 $f(x)\ge\dfrac{K}{x^p}$，且 $p\le1$，则 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 发散。

**推论 (Cauchy 判别法的极限形式)** @318

设在 $[a,+\infty)\subset(0,+\infty)$ 上恒有 $f(x)\ge0$，且

$$\lim_{x\to+\infty}x^pf(x)=l,$$

则

（1）若 $0\le l<+\infty$，且 $p>1$，则 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛；

（2）若 $0<l\le+\infty$，且 $p\le1$，则 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 发散。

**例 8.2.3** @318

讨论 $\displaystyle\int_1^{+\infty}x^a\mathrm{e}^{-x}\,\mathrm{d}x$ 的敛散性（$a\in\mathbf{R}$）。

解：因为对任意常数 $a\in\mathbf{R}$，有

$$\lim_{x\to+\infty}x^2\left(x^a\mathrm{e}^{-x}\right)=0,$$

由 Cauchy 判别法的极限形式（1），可知 $\displaystyle\int_1^{+\infty}x^a\mathrm{e}^{-x}\,\mathrm{d}x$ 收敛。

**定理 8.2.4 (积分第二中值定理)** @318

设 $f(x)$ 在 $[a,b]$ 上可积，$g(x)$ 在 $[a,b]$ 上单调，则存在 $\xi\in[a,b]$，使得

$$\int_a^bf(x)g(x)\,\mathrm{d}x=g(a)\int_a^{\xi}f(x)\,\mathrm{d}x+g(b)\int_{\xi}^bf(x)\,\mathrm{d}x.$$

**注 (积分第二中值定理的常用形式)** @319

在定理 8.2.4 的假设下，还有如下结论：

（1）若 $g(x)$ 在 $[a,b]$ 上单调增加，且 $g(a)\ge0$，则存在 $\xi\in[a,b]$，使得

$$\int_a^bf(x)g(x)\,\mathrm{d}x=g(b)\int_{\xi}^bf(x)\,\mathrm{d}x;$$

（2）若 $g(x)$ 在 $[a,b]$ 上单调减少，且 $g(b)\ge0$，则存在 $\xi\in[a,b]$，使得

$$\int_a^bf(x)g(x)\,\mathrm{d}x=g(a)\int_a^{\xi}f(x)\,\mathrm{d}x.$$

**定理 8.2.5 (Abel 判别法与 Dirichlet 判别法)** @319

若下列两个条件之一满足，则 $\displaystyle\int_a^{+\infty}f(x)g(x)\,\mathrm{d}x$ 收敛：

（1）（**Abel 判别法**）$\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛，$g(x)$ 在 $[a,+\infty)$ 上单调有界；

（2）（**Dirichlet 判别法**）$F(A)=\displaystyle\int_a^Af(x)\,\mathrm{d}x$ 在 $[a,+\infty)$ 上有界，$g(x)$ 在 $[a,+\infty)$ 上单调且 $\lim\limits_{x\to+\infty}g(x)=0$。

这两个判别法有时也统称为 **A-D 判别法**。

**例 8.2.4** @320

讨论 $\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 的敛散性。

解：$\displaystyle\int_1^A\sin x\,\mathrm{d}x$ 显然有界，$\dfrac{1}{x}$ 在 $[1,+\infty)$ 上单调且 $\lim\limits_{x\to+\infty}\dfrac{1}{x}=0$，由 Dirichlet 判别法，$\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 收敛。

但在 $[1,+\infty)$ 上，有

$$\left|\frac{\sin x}{x}\right|\ge\frac{\sin^2x}{x}=\frac{1}{2x}-\frac{\cos 2x}{2x},$$

因 $\displaystyle\int_1^{+\infty}\frac{\cos 2x}{2x}\,\mathrm{d}x$ 收敛（仿照上面对 $\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 的讨论）而 $\displaystyle\int_1^{+\infty}\frac{1}{2x}\,\mathrm{d}x$ 发散，所以 $\displaystyle\int_1^{+\infty}\frac{\sin^2x}{x}\,\mathrm{d}x$ 发散。再由比较判别法，可知 $\displaystyle\int_1^{+\infty}\left|\frac{\sin x}{x}\right|\mathrm{d}x$ 发散。

因此，$\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 条件收敛。

**例 8.2.5** @320

讨论 $\displaystyle\int_1^{+\infty}\frac{\sin x\arctan x}{x}\,\mathrm{d}x$ 的敛散性。

解：由例 8.2.4，$\displaystyle\int_1^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 收敛，而 $\arctan x$ 在 $[1,+\infty)$ 上单调有界，由 Abel 判别法，$\displaystyle\int_1^{+\infty}\frac{\sin x\arctan x}{x}\,\mathrm{d}x$ 收敛。

当 $x\in[\sqrt{3},+\infty)$ 时，有

$$\left|\frac{\sin x\arctan x}{x}\right|\ge\left|\frac{\sin x}{x}\right|,$$

由比较判别法和 $\displaystyle\int_1^{+\infty}\left|\frac{\sin x}{x}\right|\mathrm{d}x$ 发散，可知 $\displaystyle\int_1^{+\infty}\frac{\sin x\arctan x}{x}\,\mathrm{d}x$ 非绝对收敛。

因此，$\displaystyle\int_1^{+\infty}\frac{\sin x\arctan x}{x}\,\mathrm{d}x$ 条件收敛。

**定理 8.2.1′ (Cauchy 收敛原理)** @321

反常积分 $\displaystyle\int_a^bf(x)\,\mathrm{d}x$（$x=b$ 为唯一奇点）收敛的充分必要条件是：对任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得对任意 $\eta,\eta'\in(0,\delta)$，有

$$\left|\int_{b-\eta'}^{b-\eta}f(x)\,\mathrm{d}x\right|<\varepsilon.$$

**定理 8.2.3′ (Cauchy 判别法)** @321

设在 $[a,b)$ 上恒有 $f(x)\ge0$，若当 $x$ 属于 $b$ 的某个左邻域 $[b-\eta_0,b)$ 时，存在正常数 $K$，使得

（1）$f(x)\le\dfrac{K}{(b-x)^p}$，且 $p<1$，则 $\displaystyle\int_a^bf(x)\,\mathrm{d}x$ 收敛；

（2）$f(x)\ge\dfrac{K}{(b-x)^p}$，且 $p\ge1$，则 $\displaystyle\int_a^bf(x)\,\mathrm{d}x$ 发散。

**推论 (Cauchy 判别法的极限形式)** @321

设在 $[a,b)$ 上恒有 $f(x)\ge0$，且

$$\lim_{x\to b^-}(b-x)^pf(x)=l,$$

则

（1）若 $0\le l<+\infty$，且 $p<1$，则 $\displaystyle\int_a^bf(x)\,\mathrm{d}x$ 收敛；

（2）若 $0<l\le+\infty$，且 $p\ge1$，则 $\displaystyle\int_a^bf(x)\,\mathrm{d}x$ 发散。

**定理 8.2.5′ (Abel 判别法与 Dirichlet 判别法)** @321

若下列两个条件之一满足，则 $\displaystyle\int_a^bf(x)g(x)\,\mathrm{d}x$ 收敛：

（1）（**Abel 判别法**）$\displaystyle\int_a^bf(x)\,\mathrm{d}x$ 收敛，$g(x)$ 在 $[a,b)$ 上单调有界；

（2）（**Dirichlet 判别法**）$F(\eta)=\displaystyle\int_a^{b-\eta}f(x)\,\mathrm{d}x$ 在 $(0,b-a)$ 上有界，$g(x)$ 在 $[a,b)$ 上单调且 $\lim\limits_{x\to b^-}g(x)=0$。

**例 8.2.6** @321

讨论 $\displaystyle\int_0^{1/\mathrm{e}}\frac{\mathrm{d}x}{x^p|\ln x|}$ 的敛散性（$p\in\mathbf{R}^+$）。

解：这是个定号的异常积分，$x=0$ 是它的唯一奇点。

当 $0<p<1$ 时，取 $q=\dfrac{1+p}{2}\in(p,1)$，则

$$\lim_{x\to0^+}\frac{x^q}{x^p|\ln x|}=0,$$

由 Cauchy 判别法的极限形式，$\displaystyle\int_0^{1/\mathrm{e}}\frac{\mathrm{d}x}{x^p|\ln x|}$ 收敛。

类似地，当 $p>1$ 时，取 $q=\dfrac{1+p}{2}\in(1,p)$，则

$$\lim_{x\to0^+}\frac{x^q}{x^p|\ln x|}=+\infty,$$

由 Cauchy 判别法的极限形式，$\displaystyle\int_0^{1/\mathrm{e}}\frac{\mathrm{d}x}{x^p|\ln x|}$ 发散。

当 $p=1$ 时，可以直接用 Newton-Leibniz 公式得到

$$\int_0^{1/\mathrm{e}}\frac{\mathrm{d}x}{x\ln x}=\lim_{\eta\to0^+}\left.\ln|\ln x|\right|_\eta^{1/\mathrm{e}}=-\infty.$$

因此，当 $0<p<1$ 时，反常积分 $\displaystyle\int_0^{1/\mathrm{e}}\frac{\mathrm{d}x}{x^p|\ln x|}$ 收敛；当 $p\ge1$ 时，反常积分 $\displaystyle\int_0^{1/\mathrm{e}}\frac{\mathrm{d}x}{x^p|\ln x|}$ 发散。

需要提醒的是，当 $p\le0$ 时，由于 $\lim\limits_{x\to0^+}\dfrac{1}{x^p|\ln x|}=0$，因此 $\displaystyle\int_0^{1/\mathrm{e}}\frac{\mathrm{d}x}{x^p|\ln x|}$ 是正常积分。

**例 8.2.7** @322

讨论 $\displaystyle\int_0^1\frac{1}{x^p}\sin\frac{1}{x}\,\mathrm{d}x$ 的敛散性（$p<2$）。

解：令 $f(x)=\dfrac{1}{x^2}\sin\dfrac{1}{x}$，$g(x)=x^{2-p}$。

对于 $\eta\in(0,1)$，有

$$\int_\eta^1f(x)\,\mathrm{d}x=\int_\eta^1\frac{1}{x^2}\sin\frac{1}{x}\,\mathrm{d}x=-\int_\eta^1\sin\frac{1}{x}\,\mathrm{d}\left(\frac{1}{x}\right)=\left.\cos\frac{1}{x}\right|_\eta^1,$$

所以 $\displaystyle\int_\eta^1f(x)\,\mathrm{d}x$ 有界；而 $g(x)$ 显然在 $(0,1]$ 单调，且当 $p<2$ 时，

$$\lim_{x\to0^+}g(x)=\lim_{x\to0^+}x^{2-p}=0.$$

由无界函数反常积分的 Dirichlet 判别法，$\displaystyle\int_0^1\frac{1}{x^p}\sin\frac{1}{x}\,\mathrm{d}x$ 收敛。

因为当 $p<1$ 时，有

$$\left|\frac{1}{x^p}\sin\frac{1}{x}\right|\le\frac{1}{x^p},$$

由比较判别法，此时 $\displaystyle\int_0^1\frac{1}{x^p}\sin\frac{1}{x}\,\mathrm{d}x$ 绝对收敛。而利用例 8.2.4 类似的方法可以得到，当 $1\le p<2$ 时，$\displaystyle\int_0^1\frac{1}{x^p}\sin\frac{1}{x}\,\mathrm{d}x$ 条件收敛。

事实上，若对 $\displaystyle\int_0^1\frac{1}{x^p}\sin\frac{1}{x}\,\mathrm{d}x$ 作变量代换 $x=\dfrac{1}{t}$，就可将它化为

$$\int_1^{+\infty}\frac{\sin t}{t^{2-p}}\,\mathrm{d}t,$$

利用无穷区间反常积分的 Dirichlet 判别法，可以得到同样的结果。

**例 8.2.8** @322

讨论 $\displaystyle\int_0^{+\infty}\frac{x^{1-p}}{|x-1|^{p+q}}\,\mathrm{d}x$ 的敛散性（$p,q\in\mathbf{R}$）。

解：因为 $x=0$ 和 $x=1$ 可能是被积函数的奇点，积分区间也无界，所以将其拆成

$$\int_0^{+\infty}\frac{x^{1-p}}{|x-1|^{p+q}}\,\mathrm{d}x=\int_0^1\frac{\mathrm{d}x}{x^{p-1}\cdot(1-x)^{p+q}}+\int_1^{+\infty}\frac{\mathrm{d}x}{x^{p-1}\cdot(x-1)^{p+q}};$$

要使积分收敛，考虑奇点 $x=0$，应要求 $p-1<1$；考虑奇点 $x=1$，应要求 $p+q<1$；而当 $x\to+\infty$ 时，由于

$$\frac{1}{x^{p-1}\cdot(x-1)^{p+q}}\sim\frac{1}{x^{2p+q-1}},$$

由 Cauchy 判别法的极限形式知，当 $2p+q-1>1$ 时积分收敛。

所以，只有当 $p,q$ 同时满足

$$\begin{cases}p<2,\\ 2(1-p)<q<1-p,\end{cases}$$

即 $(p,q)$ 属于图 8.2.1 的阴影区域时，积分 $\displaystyle\int_0^{+\infty}\frac{x^{1-p}}{|x-1|^{p+q}}\,\mathrm{d}x$ 才收敛。

**例 8.2.9** @323

设 $\displaystyle\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛，且 $f(x)$ 在 $[a,+\infty)$ 一致连续，则 $\lim\limits_{x\to+\infty}f(x)=0$。

#### 习题（p324–326）

**习题 1** @324

(1) 证明比较判别法（定理 8.2.2）；

(2) 举例说明，当比较判别法的极限形式中 $l=0$ 或 $+\infty$ 时，$\int_a^{+\infty}\varphi(x)\,\mathrm{d}x$ 和 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 的敛散性可以产生各种不同的情况。

**习题 2** @324

证明 Cauchy 判别法及其极限形式（定理 8.2.3 及其推论）。

**习题 3** @324

讨论下列非负函数反常积分的敛散性：

(1) $\int_1^{+\infty}\dfrac{1}{\sqrt{x^3-\mathrm{e}^{-2x}+\ln x+1}}\,\mathrm{d}x$；

(2) $\int_1^{+\infty}\dfrac{\arctan x}{1+x^3}\,\mathrm{d}x$；

(3) $\int_0^{+\infty}\dfrac{1}{1+x|\sin x|}\,\mathrm{d}x$；

(4) $\int_1^{+\infty}\dfrac{x^q}{1+x^p}\,\mathrm{d}x\ (p,q\in\mathbf{R}^+)$。

**习题 4** @324

证明：对非负函数 $f(x)$，$(\mathrm{cpv})\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$ 收敛与 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$ 收敛是等价的。

**习题 5** @324

讨论下列反常积分的敛散性（包括绝对收敛、条件收敛和发散，下同）：

(1) $\int_2^{+\infty}\dfrac{\ln\ln x}{\ln x}\sin x\,\mathrm{d}x$；

(2) $\int_1^{+\infty}\dfrac{\sin x}{x^p}\,\mathrm{d}x\ (p\in\mathbf{R}^+)$；

(3) $\int_1^{+\infty}\dfrac{\sin x\arctan x}{x^p}\,\mathrm{d}x\ (p\in\mathbf{R}^+)$；

(4) $\int_0^{+\infty}\sin(x^2)\,\mathrm{d}x$；

(5) $\int_a^{+\infty}\dfrac{p_m(x)}{q_n(x)}\sin x\,\mathrm{d}x$（$p_m(x)$ 和 $q_n(x)$ 分别是 $m$ 和 $n$ 次多项式，$q_n(x)$ 在 $x\in[a,+\infty)$ 范围无零点）。

**习题 6** @324

设 $f(x)$ 在 $[a,b]$ 只有一个奇点 $x=b$，证明定理 8.2.3′ 和定理 8.2.5′。

**习题 7** @324

讨论下列非负函数反常积分的敛散性：

(1) $\int_0^1\dfrac{1}{\sqrt[3]{x^2(1-x)}}\,\mathrm{d}x$；

(2) $\int_0^1\dfrac{\ln x}{x^2-1}\,\mathrm{d}x$；

(3) $\int_0^{\frac{\pi}{2}}\dfrac{1}{\cos^2 x\sin^2 x}\,\mathrm{d}x$；

(4) $\int_0^{\frac{\pi}{2}}\dfrac{1-\cos x}{x^p}\,\mathrm{d}x$；

(5) $\int_0^1|\ln x|^p\,\mathrm{d}x$；

(6) $\int_0^1x^{p-1}(1-x)^{q-1}\,\mathrm{d}x$；

(7) $\int_0^1x^{p-1}(1-x)^{q-1}|\ln x|\,\mathrm{d}x$。

**习题 8** @325

讨论下列反常积分的敛散性：

(1) $\int_0^1\dfrac{x^{p-1}-x^{q-1}}{\ln x}\,\mathrm{d}x\ (p,q\in\mathbf{R}^+)$；

(2) $\int_0^{+\infty}\dfrac{1}{\sqrt[3]{x(x-1)^2(x-2)}}\,\mathrm{d}x$；

(3) $\int_0^{+\infty}\dfrac{\ln(1+x)}{x^p}\,\mathrm{d}x$；

(4) $\int_0^{+\infty}\dfrac{\arctan x}{x^p}\,\mathrm{d}x$；

(5) $\int_0^{\frac{\pi}{2}}\dfrac{\sqrt{\tan x}}{x^p}\,\mathrm{d}x$；

(6) $\int_0^{+\infty}x^{p-1}\mathrm{e}^{-x}\,\mathrm{d}x$；

(7) $\int_0^{+\infty}\dfrac{1}{x^p+x^q}\,\mathrm{d}x$；

(8) $\int_2^{+\infty}\dfrac{1}{x^p\ln^q x}\,\mathrm{d}x$。

**习题 9** @325

讨论下列反常积分的敛散性：

(1) $\int_0^{+\infty}\dfrac{x^{p-1}}{1+x^2}\,\mathrm{d}x$；

(2) $\int_1^{+\infty}\dfrac{x^q\sin x}{1+x^p}\,\mathrm{d}x\ (p\geqslant 0)$；

(3) $\int_0^{+\infty}\dfrac{\mathrm{e}^{\sin x}\cos x}{x^p}\,\mathrm{d}x$；

(4) $\int_0^{+\infty}\dfrac{\mathrm{e}^{\sin x}\sin 2x}{x^p}\,\mathrm{d}x$；

(5) $\int_0^1\dfrac{1}{x^p}\cos\dfrac{1}{x^2}\,\mathrm{d}x$；

(6) $\int_1^{+\infty}\dfrac{\sin\left(x+\dfrac{1}{x}\right)}{x^p}\,\mathrm{d}x\ (p>0)$。

**习题 10** @325

证明反常积分

$$\int_0^{+\infty}x\sin x^4\sin x\,\mathrm{d}x$$

收敛。

**习题 11** @325

设 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 绝对收敛，且 $\lim\limits_{x\to+\infty}f(x)=0$，证明 $\int_a^{+\infty}f^2(x)\,\mathrm{d}x$ 收敛。

**习题 12** @325

设 $f(x)$ 单调，且当 $x\to0^+$ 时 $f(x)\to+\infty$，证明：$\int_0^1f(x)\,\mathrm{d}x$ 收敛的必要条件是 $\lim\limits_{x\to0^+}xf(x)=0$。

**习题 13** @325

设 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛，且 $xf(x)$ 在 $[a,+\infty)$ 上单调减少，证明：

$$\lim_{x\to+\infty}x(\ln x)f(x)=0.$$

**习题 14** @325

设 $f(x)$ 单调下降，且 $\lim\limits_{x\to+\infty}f(x)=0$，证明：若 $f'(x)$ 在 $[0,+\infty)$ 上连续，则反常积分 $\int_0^{+\infty}f'(x)\sin^2 x\,\mathrm{d}x$ 收敛。

**习题 15** @325

若 $\int_a^{+\infty}f^2(x)\,\mathrm{d}x$ 收敛，则称 $f(x)$ 在 $[a,+\infty)$ 上**平方可积**。（类似可定义无界函数在 $[a,b]$ 上平方可积的概念。）

(1) 对两种反常积分分别探讨 $f(x)$ 平方可积与 $f(x)$ 的反常积分收敛之间的关系；

(2) 对无穷区间的反常积分，举例说明，平方可积与绝对收敛互不包含；

(3) 对无界函数的反常积分，证明：平方可积必定绝对收敛，但逆命题不成立。

**习题 16** @325

证明反常积分

$$\int_1^{+\infty}\frac{\sin x}{x^p+\sin x}\,\mathrm{d}x$$

当 $p\leqslant\dfrac{1}{2}$ 时发散，当 $\dfrac{1}{2}<p\leqslant1$ 时条件收敛，当 $p>1$ 时绝对收敛。

## 第9章 数项级数

### 9.1 数项级数的收敛性（p1–6）

**注 (数项级数与部分和)** @1

设 $x_1,x_2,\cdots,x_n,\cdots$ 是无穷可列个实数，我们称它们的“和”

$$x_1+x_2+\cdots+x_n+\cdots$$

为**无穷数项级数**（简称**级数**），记为 $\sum\limits_{n=1}^{\infty}x_n$，其中 $x_n$ 称为级数的**通项**或**一般项**。

由于无法直接对无穷多个实数逐一地进行加法运算，所以必须对上述的级数求和给出合理的定义。为此作级数 $\sum\limits_{n=1}^{\infty}x_n$ 的“**部分和数列**” $\{S_n\}$：

$$S_1=x_1,\quad S_2=x_1+x_2,\quad S_3=x_1+x_2+x_3,\quad \cdots,\quad S_n=x_1+x_2+\cdots+x_n=\sum_{k=1}^{n}x_k,\quad \cdots$$

**定义 9.1.1 (级数的收敛与发散)** @2

如果部分和数列 $\{S_n\}$ 收敛于有限数 $S$，则称无穷级数 $\sum\limits_{n=1}^{\infty}x_n$ **收敛**，且称它的**和**为 $S$，记为

$$S=\sum_{n=1}^{\infty}x_n;$$

如果部分和数列 $\{S_n\}$ 发散，则称无穷级数 $\sum\limits_{n=1}^{\infty}x_n$ **发散**。

由上述定义可知，只有当无穷级数收敛时，无穷多个实数的加法才是有意义的，并且它们的和就是级数的部分和数列的极限。所以，级数的收敛与数列的收敛本质上是一回事。

**例 9.1.1 (几何级数)** @2

设 $|q|<1$，则几何级数（即等比级数）

$$\sum_{n=1}^{\infty}q^{n-1}=1+q+q^2+\cdots+q^n+\cdots$$

是收敛的。这是因为它的部分和数列的通项为

$$S_n=\sum_{k=1}^{n}q^{k-1}=\frac{1-q^n}{1-q},$$

显然，

$$\lim_{n\to\infty}S_n=\frac{1}{1-q}.$$

**注 (Achilles 追赶乌龟)** @2

设乌龟的速度 $v_1\ (\mathrm{m/s})$ 与 Achilles 的速度 $v_2\ (\mathrm{m/s})$ 之比为 $q=\dfrac{v_1}{v_2}$，$0<q<1$。Achilles 在乌龟后面 $S_1\ (\mathrm{m})$ 处开始追赶乌龟。当 Achilles 跑完 $S_1\ (\mathrm{m})$ 时，乌龟已向前爬了 $S_2=qS_1\ (\mathrm{m})$；当 Achilles 继续跑完 $S_2\ (\mathrm{m})$ 时，乌龟又向前爬了 $S_3=q^2S_1\ (\mathrm{m})\cdots$ 当 Achilles 继续跑完 $S_n\ (\mathrm{m})$ 时，乌龟又向前爬了 $S_{n+1}=q^nS_1\ (\mathrm{m})\cdots$ 显然 Achilles 要追上乌龟，必须跑完上述无限段路程 $S_1,S_2,\cdots,S_n,\cdots$，由于

$$S_1+S_2+\cdots+S_n+\cdots=S_1\left(1+q+q^2+\cdots+q^{n-1}+\cdots\right)=\frac{S_1}{1-q},$$

即这无限段路程的和却是有限的，也就是说，当 Achilles 跑完路程 $S=\dfrac{S_1}{1-q}\ (\mathrm{m})$（即经过了时间 $T=\dfrac{S_1}{(1-q)v_2}\ (\mathrm{s})$）时，他已经追上了乌龟。

**例 9.1.2 (通项不趋于零的级数发散)** @3

级数

$$\sum_{n=1}^{\infty}(-1)^{n-1}=1-1+1-\cdots+(-1)^{n-1}+\cdots$$

是发散的。这是因为它的部分和数列的通项为

$$S_n=\begin{cases}0, & n\ \text{为偶数},\\ 1, & n\ \text{为奇数}.\end{cases}$$

显然 $\{S_n\}$ 是发散的。

**例 9.1.3 ($p$ 级数)** @3

由第二章的例 2.4.7 可以知道，级数

$$\sum_{n=1}^{\infty}\frac{1}{n^p}=1+\frac{1}{2^p}+\frac{1}{3^p}+\cdots+\frac{1}{n^p}+\cdots\qquad(p>0)$$

当 $p>1$ 时收敛；当 $0<p\leqslant 1$ 时发散到正无穷大。

$\sum\limits_{n=1}^{\infty}\dfrac{1}{n^p}$ 称为 **$p$ 级数**（$p=1$ 时又称 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n}$ 为**调和级数**），它在判别其他级数的敛散情况时有重要作用。

**注 (余和数列)** @3

当级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛时，我们还可以构作它的“**余和数列**” $\{r_n\}$，其中

$$r_n=\sum_{k=n+1}^{\infty}x_k=x_{n+1}+x_{n+2}+\cdots,$$

设 $\sum\limits_{n=1}^{\infty}x_n=S$，则 $r_n=S-S_n$，显然，这时 $\{r_n\}$ 收敛于 $0$。

**定理 9.1.1 (级数收敛的必要条件)** @3

设级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛，则其通项所构成的数列 $\{x_n\}$ 是无穷小量，即

$$\lim_{n\to\infty}x_n=0.$$

定理 9.1.1 可以用来判断某些级数发散。例如，当 $|q|\geqslant 1$ 时 $\{q^n\}$ 不是无穷小量，因此级数 $\sum\limits_{n=1}^{\infty}q^n$ 发散。例 9.1.2 中 $\sum\limits_{n=1}^{\infty}(-1)^{n-1}$ 的一般项为 $\pm 1$，所以也发散。

要注意的是，定理 9.1.1 只是级数收敛的必要条件，而非充分条件。换言之，数列 $\{x_n\}$ 为无穷小量并不能保证级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛。例如，虽然数列 $\left\{\dfrac{1}{n}\right\}$ 是无穷小量，但级数 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n}$ 却是发散的。

**定理 9.1.2 (线性性)** @4

设 $\sum\limits_{n=1}^{\infty}a_n=A$，$\sum\limits_{n=1}^{\infty}b_n=B$，$\alpha,\beta$ 是两个常数，则

$$\sum_{n=1}^{\infty}\left(\alpha a_n+\beta b_n\right)=\alpha A+\beta B.$$

定理 9.1.2 说明，对收敛级数可以进行加法和数乘运算。

**例 9.1.4 (利用线性性求和)** @4

求级数 $\sum\limits_{n=1}^{\infty}\dfrac{4^{n+1}-3\cdot 2^n}{5^n}$ 的值。

**解** 因为几何级数 $\sum\limits_{n=0}^{\infty}\left(\dfrac{4}{5}\right)^n$ 与 $\sum\limits_{n=0}^{\infty}\left(\dfrac{2}{5}\right)^n$ 都收敛，所以有

$$\sum_{n=1}^{\infty}\frac{4^{n+1}-3\cdot 2^n}{5^n}=\frac{16}{5}\sum_{n=0}^{\infty}\left(\frac{4}{5}\right)^n-\frac{6}{5}\sum_{n=0}^{\infty}\left(\frac{2}{5}\right)^n=\frac{16}{5}\cdot\frac{1}{1-\dfrac{4}{5}}-\frac{6}{5}\cdot\frac{1}{1-\dfrac{2}{5}}=14.$$

**定理 9.1.3 (加括号)** @4

设级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛，则在它的求和表达式中任意添加括号后所得的级数仍然收敛，且其和不变。

定理 9.1.3 可以理解为，收敛的级数满足加法结合律。

**注 (加括号后收敛不能保证原级数收敛)** @5

在极限论中我们已经知道，一个数列的某个子列收敛并不能保证数列本身收敛。因此，相应地，在一个级数的和式中，添加了括号后所得的级数收敛并不能保证原来的级数收敛，即上面的级数 $\sum\limits_{n=1}^{\infty}y_n$ 收敛并不能保证级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛。

**例 9.1.5 (加括号改变敛散性与和)** @5

我们已知例 9.1.2 中的级数

$$\sum_{n=1}^{\infty}(-1)^{n-1}=1-1+1-\cdots+(-1)^{n-1}+\cdots$$

是发散的。但若在每两项之间加上括号，则有

$$(1-1)+(1-1)+\cdots+(1-1)+\cdots=0+0+\cdots+0+\cdots=0,$$

即添加了括号后所得的级数是收敛的。

更有甚者，对一个发散的级数，若按不同的方式加括号，所得的级数可能收敛于不同的极限。仍以

$$\sum_{n=1}^{\infty}(-1)^{n-1}=1-1+1-\cdots+(-1)^{n-1}+\cdots$$

为例，除了上面的加括号方式外，还可以有

$$1+(-1+1)+(-1+1)+\cdots+(-1+1)+\cdots=1+0+0+\cdots+0+\cdots=1$$

的不同结果。这就是说，发散的级数不满足加法结合律。

**例 9.1.6 (二进制无限循环小数)** @5

计算机进行计算时所处理的数据都是二进制的，求二进制无限循环小数 $(110.110110\cdots)_2$ 的值。

**解**

$$(110.110110\cdots)_2=2^2+2^1+\frac{1}{2}+\frac{1}{2^2}+\frac{1}{2^4}+\frac{1}{2^5}+\frac{1}{2^7}+\frac{1}{2^8}+\cdots$$

设上述无穷级数的部分和数列为 $\{S_n\}$，则

$$S_{2n}=\sum_{k=1}^{n}\left(\frac{1}{2^{3k-5}}+\frac{1}{2^{3k-4}}\right)=\frac{48}{7}\left[1-\left(\frac{1}{8}\right)^n\right],$$

$$S_{2n+1}=S_{2n}+\frac{1}{2^{3n-2}},$$

令 $n\to\infty$，得

$$\lim_{n\to\infty}S_n=\frac{48}{7}=6\frac{6}{7},$$

即二进制无限循环小数 $(110.110110\cdots)_2$ 的值为 $6\dfrac{6}{7}$。

**例 9.1.7 (长期服药的体内药量)** @6

一慢性病患者需每天服用某种药物，按医嘱每天服用 $0.05\ \mathrm{mg}$，设体内的药物每天有 $20\%$ 通过各种渠道排泄掉，问长期服药后患者体内药量维持在怎样的水平？

**解** 服药第一天，患者体内药量为 $0.05\ \mathrm{mg}$；服药第二天，患者体内药量为 $0.05(1-20\%)+0.05=0.05\left(1+\dfrac{4}{5}\right)\ \mathrm{mg}$；服药第三天，患者体内药量为 $\left[0.05(1-20\%)+0.05\right](1-20\%)+0.05=0.05\left[1+\dfrac{4}{5}+\left(\dfrac{4}{5}\right)^2\right]\ \mathrm{mg}\cdots$ 以此类推，长期服药后，患者体内药量为

$$0.05\left[1+\frac{4}{5}+\left(\frac{4}{5}\right)^2+\left(\frac{4}{5}\right)^3+\cdots\right]=0.05\sum_{n=0}^{\infty}\left(\frac{4}{5}\right)^n=0.25\ (\mathrm{mg}).$$

在实际病例中，医生往往根据患者的病情，考虑体内药量水平的需求，确定患者每天的服药量。

**例 9.1.8 (错位相减求和)** @6

计算级数 $\sum\limits_{n=1}^{\infty}\dfrac{2n-1}{2^n}$。

**解** 设级数的部分和数列为 $\{S_n\}$，则

$$S_n=2S_n-S_n=2\sum_{k=1}^{n}\frac{2k-1}{2^k}-\sum_{k=1}^{n}\frac{2k-1}{2^k}=\sum_{k=0}^{n-1}\frac{2k+1}{2^k}-\sum_{k=1}^{n}\frac{2k-1}{2^k}=1+\sum_{k=1}^{n-1}\frac{1}{2^{k-1}}-\frac{2n-1}{2^n},$$

于是

$$\lim_{n\to\infty}S_n=1+\sum_{k=0}^{\infty}\frac{1}{2^k}=3.$$

**例 9.1.9 (裂项求和)** @6

计算级数 $\sum\limits_{n=1}^{\infty}\arctan\dfrac{1}{2n^2}$。

**解** 利用公式

$$\arctan x-\arctan y=\arctan\frac{x-y}{1+xy}$$

可得

$$\arctan\frac{1}{2n^2}=\arctan\frac{1}{2n-1}-\arctan\frac{1}{2n+1},$$

于是关于级数的部分和有

$$S_n=\arctan 1-\arctan\frac{1}{2n+1},$$

令 $n\to\infty$，即得

$$\sum_{n=1}^{\infty}\arctan\frac{1}{2n^2}=\frac{\pi}{4}.$$

#### 习题（p7）

**习题 1** @7

讨论下列级数的敛散性。收敛的话，试求出级数之和。

(1) $\sum\limits_{n=1}^{\infty}\dfrac{1}{n(n+2)}$；

(2) $\sum\limits_{n=1}^{\infty}\dfrac{2n}{3n+1}$；

(3) $\sum\limits_{n=1}^{\infty}\dfrac{1}{n(n+1)(n+2)}$；

(4) $\sum\limits_{n=1}^{\infty}\left(\dfrac{1}{2^n}-\dfrac{1}{3^n}\right)$；

(5) $\sum\limits_{n=1}^{\infty}\dfrac{1}{\sqrt[n]{n}}$；

(6) $\sum\limits_{n=1}^{\infty}\dfrac{5^{n-1}+4^{n+1}}{3^{2n}}$；

(7) $\sum\limits_{n=1}^{\infty}\left(\sqrt{n+2}-2\sqrt{n+1}+\sqrt{n}\right)$；

(8) $\sum\limits_{n=1}^{\infty}\dfrac{2n-1}{3^n}$；

(9) $\sum\limits_{n=0}^{\infty}q^n\cos n\theta\quad(|q|<1)$。

**习题 2** @7

确定 $x$ 的范围，使下列级数收敛：

(1) $\sum\limits_{n=1}^{\infty}\dfrac{1}{(1-x)^n}$；

(2) $\sum\limits_{n=1}^{\infty}e^{nx}$；

(3) $\sum\limits_{n=1}^{\infty}x^n(1-x)$。

**习题 3** @7

求八进制无限循环小数 $(36.0736073607\cdots)_8$ 的值。

**习题 4** @7

设 $x_n=\int_0^1 x^2(1-x)^n\,\mathrm{d}x$，求级数 $\sum\limits_{n=1}^{\infty}x_n$ 的和。

**习题 5** @7

设抛物线 $l_n:y=nx^2+\dfrac{1}{n}$ 和 $l_n':y=(n+1)x^2+\dfrac{1}{n+1}$ 的交点的横坐标的绝对值为 $a_n\ (n=1,2,\cdots)$。

(1) 求抛物线 $l_n$ 与 $l_n'$ 所围成的平面图形的面积 $S_n$；

(2) 求级数 $\sum\limits_{n=1}^{\infty}\dfrac{S_n}{a_n}$ 的和。

### 9.2 上极限与下极限（p7–13）

**定义 9.2.1 (极限点)** @7

在有界数列 $\{x_n\}$ 中，若存在它的一个子列 $\{x_{n_k}\}$ 使得

$$\lim_{k\to\infty}x_{n_k}=\xi,$$

则称 $\xi$ 为数列 $\{x_n\}$ 的一个**极限点**。

显然，"$\xi$ 是数列 $\{x_n\}$ 的极限点"也可以等价地表述为："对于任意给定的 $\varepsilon>0$，在 $\{x_n\}$ 中有无穷多个项属于 $\xi$ 的 $\varepsilon$ 邻域"。

记

$$E=\{\xi\mid \xi\ \text{是}\ \{x_n\}\ \text{的极限点}\},$$

则 $E$ 显然是非空的有界集合，因此 $E$ 的上确界 $H=\sup E$ 和下确界 $h=\inf E$ 存在。

**定理 9.2.1 (极限点集的确界仍为极限点)** @8

$E$ 的上确界 $H$ 和下确界 $h$ 均属于 $E$，即

$$H=\max E,\qquad h=\min E.$$

**定义 9.2.2 (上极限与下极限)** @8

$E$ 的最大值 $H=\max E$ 称为数列 $\{x_n\}$ 的**上极限**，记为

$$H=\varlimsup_{n\to\infty}x_n;$$

$E$ 的最小值 $h=\min E$ 称为数列 $\{x_n\}$ 的**下极限**，记为

$$h=\varliminf_{n\to\infty}x_n.$$

**定理 9.2.2 (收敛的充要条件)** @8

设 $\{x_n\}$ 是有界数列，则 $\{x_n\}$ 收敛的充分必要条件是

$$\varlimsup_{n\to\infty}x_n=\varliminf_{n\to\infty}x_n.$$

**定义 9.2.1′ (无界情形的极限点)** @9

在数列 $\{x_n\}$ 中，若存在它的一个子列 $\{x_{n_k}\}$ 使得

$$\lim_{k\to\infty}x_{n_k}=\xi\qquad(-\infty\leqslant\xi\leqslant+\infty),$$

则称 $\xi$ 为数列 $\{x_n\}$ 的一个**极限点**。

"$\xi=+\infty$（或 $-\infty$）是 $\{x_n\}$ 的极限点"也可以等价地表述为：对于任意给定的 $G>0$，存在 $\{x_n\}$ 中的无穷多项，使得 $x_n>G$（或 $x_n<-G$）。

同样地，仍定义 $E$ 为 $\{x_n\}$ 的极限点全体。当 $\xi=+\infty$（或 $-\infty$）是 $\{x_n\}$ 的极限点时，定义 $\sup E=+\infty$（或 $\inf E=-\infty$）；当 $\xi=+\infty$（或 $-\infty$）是 $\{x_n\}$ 的惟一极限点时，定义 $\sup E=\inf E=+\infty$（或 $\sup E=\inf E=-\infty$）。那么定理 9.2.1 依然成立，而定理 9.2.2 只要改为下面的定理 9.2.2′。

**定理 9.2.2′ (极限存在的充要条件)** @9

$\displaystyle\lim_{n\to\infty}x_n$ 存在（有限数、$+\infty$ 或 $-\infty$）的充分必要条件是

$$\varlimsup_{n\to\infty}x_n=\varliminf_{n\to\infty}x_n.$$

**例 9.2.1 (余弦数列的上极限与下极限)** @9

求数列 $\left\{x_n=\cos\dfrac{2n\pi}{5}\right\}$ 的上极限与下极限。

**解** 因为

$$x_{5n-4}=x_{5n-1}=\cos\frac{2\pi}{5},\quad x_{5n-3}=x_{5n-2}=-\cos\frac{\pi}{5},\quad x_{5n}=1,$$

所以 $\{x_n\}$ 的最大极限点是 $1$，最小极限点是 $-\cos\dfrac{\pi}{5}$，即

$$\varlimsup_{n\to\infty}x_n=1,\qquad \varliminf_{n\to\infty}x_n=-\cos\frac{\pi}{5}.$$

**例 9.2.2 (无上界数列的上极限)** @9

求数列 $\left\{x_n=n^{(-1)^n}\right\}$ 的上极限与下极限。

**解** 此数列为

$$1,\ 2,\ \frac{1}{3},\ 4,\ \frac{1}{5},\ 6,\ \frac{1}{7},\ 8,\ \cdots,$$

它没有上界，因而 $\displaystyle\varlimsup_{n\to\infty}x_n=+\infty$。

又由 $x_n>0$ 且 $\{x_{2n-1}\}$ 的极限为 $0$，即知

$$\varliminf_{n\to\infty}x_n=0.$$

**例 9.2.3 (趋于负无穷的数列)** @9

求数列 $\{x_n=-n\}$ 的上极限与下极限。

**解** 由于 $\displaystyle\lim_{n\to\infty}x_n=-\infty$，因而

$$\varlimsup_{n\to\infty}x_n=\varliminf_{n\to\infty}x_n=\lim_{n\to\infty}x_n=-\infty.$$

**定理 9.2.3 (上极限与下极限的 $\varepsilon$ 刻画)** @10

设 $\{x_n\}$ 是有界数列，则

（1）$\displaystyle\varlimsup_{n\to\infty}x_n=H$ 的充分必要条件是：对任意给定的 $\varepsilon>0$，

（i）存在正整数 $N$，使得

$$x_n<H+\varepsilon$$

对一切 $n>N$ 成立；

（ii）$\{x_n\}$ 中有无穷多项，满足

$$x_n>H-\varepsilon.$$

（2）$\displaystyle\varliminf_{n\to\infty}x_n=h$ 的充分必要条件是：对任意给定的 $\varepsilon>0$，

（i）存在正整数 $N$，使得

$$x_n>h-\varepsilon$$

对一切 $n>N$ 成立；

（ii）$\{x_n\}$ 中有无穷多项，满足

$$x_n<h+\varepsilon.$$

**注 (上极限与下极限的运算不同于极限运算)** @10

数列的上极限和下极限的运算一般不再具有数列极限运算的诸如"和差积商的极限等于极限的和差积商"之类的好性质。例如设 $x_n=(-1)^n$，$y_n=(-1)^{n+1}$，则

$$\varlimsup_{n\to\infty}x_n+\varlimsup_{n\to\infty}y_n=2,$$

而 $\displaystyle\lim_{n\to\infty}(x_n+y_n)=0$，两者并不相等。但仍可得到下述定理 9.2.4、定理 9.2.5 所述的关系。

**定理 9.2.4 (和的上极限与下极限)** @11

设 $\{x_n\}$，$\{y_n\}$ 是两数列，则

（1）

$$\varlimsup_{n\to\infty}(x_n+y_n)\leqslant\varlimsup_{n\to\infty}x_n+\varlimsup_{n\to\infty}y_n,\qquad \varliminf_{n\to\infty}(x_n+y_n)\geqslant\varliminf_{n\to\infty}x_n+\varliminf_{n\to\infty}y_n;$$

（2）若 $\displaystyle\lim_{n\to\infty}x_n$ 存在，则

$$\varlimsup_{n\to\infty}(x_n+y_n)=\lim_{n\to\infty}x_n+\varlimsup_{n\to\infty}y_n,\qquad \varliminf_{n\to\infty}(x_n+y_n)=\lim_{n\to\infty}x_n+\varliminf_{n\to\infty}y_n.$$

要求上述诸式的右端不是待定型，即不为 $(+\infty)+(-\infty)$ 等。

**定理 9.2.5 (积的上极限与下极限)** @11

设 $\{x_n\}$，$\{y_n\}$ 是两数列。

（1）若 $x_n\geqslant0$，$y_n\geqslant0$，则

$$\varlimsup_{n\to\infty}(x_ny_n)\leqslant\varlimsup_{n\to\infty}x_n\cdot\varlimsup_{n\to\infty}y_n,\qquad \varliminf_{n\to\infty}(x_ny_n)\geqslant\varliminf_{n\to\infty}x_n\cdot\varliminf_{n\to\infty}y_n;$$

（2）若 $\displaystyle\lim_{n\to\infty}x_n=x$，$0<x<+\infty$，则

$$\varlimsup_{n\to\infty}(x_ny_n)=\lim_{n\to\infty}x_n\cdot\varlimsup_{n\to\infty}y_n,\qquad \varliminf_{n\to\infty}(x_ny_n)=\lim_{n\to\infty}x_n\cdot\varliminf_{n\to\infty}y_n.$$

要求上述诸式的右端不是待定型，即不为 $0\cdot(+\infty)$ 等。

在定理 9.2.5 中，若条件改变，则给出的关系式也将作相应的改变。例如在（1）中将条件改为 $x_n\leqslant0$，$y_n\geqslant0$，在（2）中将条件改为 $\displaystyle\lim_{n\to\infty}x_n=x$，$-\infty<x<0$，关系式都将改变。因此，在对上极限和下极限进行运算时必须非常小心。

**定义 (用上确界与下确界刻画上极限与下极限)** @12

设 $\{x_n\}$ 是一个有界数列，令

$$b_n=\sup\{x_{n+1},x_{n+2},\cdots\}=\sup_{k>n}\{x_k\},\qquad a_n=\inf\{x_{n+1},x_{n+2},\cdots\}=\inf_{k>n}\{x_k\},$$

则 $\{a_n\}$ 是单调增加有上界的数列，$\{b_n\}$ 是单调减少有下界的数列，因此数列 $\{a_n\}$ 与 $\{b_n\}$ 都收敛。记

$$H^*=\lim_{n\to\infty}b_n,\qquad h^*=\lim_{n\to\infty}a_n.$$

当数列 $\{x_n\}$ 无上界而有下界时，则对一切 $n\in\mathbf{N}^+$，$b_n=+\infty$，定义 $H^*=+\infty$。这时数列 $\{a_n\}$ 单调增加，但也可能没有上界；如果 $h^*=\displaystyle\lim_{n\to\infty}a_n=+\infty$，则由

$$a_{n-1}\leqslant x_n\leqslant b_{n-1}$$

可知 $\displaystyle\varliminf_{n\to\infty}x_n=+\infty$。

当数列 $\{x_n\}$ 无下界而有上界时，则对一切 $n\in\mathbf{N}^+$，$a_n=-\infty$，定义 $h^*=-\infty$。这时数列 $\{b_n\}$ 单调减少，但也可能没有下界；如果 $H^*=\displaystyle\lim_{n\to\infty}b_n=-\infty$，则由上式可知 $\displaystyle\varlimsup_{n\to\infty}x_n=-\infty$。

当数列 $\{x_n\}$ 既无上界又无下界时，则对一切 $n\in\mathbf{N}^+$，$a_n=-\infty$，$b_n=+\infty$，定义

$$H^*=+\infty,\qquad h^*=-\infty.$$

所以，对于任意实数数列，尽管其极限可以不存在，但 $H^*$ 与 $h^*$ 总是存在的（有限数或 $+\infty$ 或 $-\infty$），且成立

$$h^*\leqslant H^*.$$

**定理 9.2.6 (两种定义的一致性)** @13

$H^*$ 是 $\{x_n\}$ 的最大极限点，$h^*$ 是 $\{x_n\}$ 的最小极限点。即

$$\varlimsup_{n\to\infty}x_n=H^*,\qquad \varliminf_{n\to\infty}x_n=h^*,$$

且 $\{x_n\}$ 的任意一个极限点 $\xi$（有限数或 $+\infty$ 或 $-\infty$）都满足 $h^*\leqslant\xi\leqslant H^*$。

#### 习题（p14）

**习题 1** @14

求下列数列的上极限与下极限：

(1) $x_n=\dfrac{n}{2n+1}\cos\dfrac{2n\pi}{5}$；

(2) $x_n=n+(-1)^n\dfrac{n^2+1}{n}$；

(3) $x_n=-n\left[(-1)^n+2\right]$；

(4) $x_n=\sqrt[n]{n+1}+\sin\dfrac{n\pi}{3}$；

(5) $x_n=2(-1)^{n+1}+3(-1)^{\frac{n(n-1)}{2}}$。

**习题 2** @14

证明：

(1) $\varlimsup\limits_{n\to\infty}(-x_n)=-\varliminf\limits_{n\to\infty}x_n$；

(2) $\varlimsup\limits_{n\to\infty}(cx_n)=\begin{cases}c\varlimsup\limits_{n\to\infty}x_n,&c>0,\\[2mm]c\varliminf\limits_{n\to\infty}x_n,&c<0.\end{cases}$

**习题 3** @14

证明：

(1) $\varlimsup\limits_{n\to\infty}(x_n+y_n)\geqslant\varlimsup\limits_{n\to\infty}x_n+\varlimsup\limits_{n\to\infty}y_n$；

(2) 若 $\lim\limits_{n\to\infty}x_n$ 存在，则 $\varlimsup\limits_{n\to\infty}(x_n+y_n)=\lim\limits_{n\to\infty}x_n+\varlimsup\limits_{n\to\infty}y_n$。

**习题 4** @14

证明：若 $\lim\limits_{n\to\infty}x_n=x$，$-\infty<x<0$，则

$$\varlimsup_{n\to\infty}(x_ny_n)=\lim_{n\to\infty}x_n\cdot\varlimsup_{n\to\infty}y_n;$$

$$\varliminf_{n\to\infty}(x_ny_n)=\lim_{n\to\infty}x_n\cdot\varliminf_{n\to\infty}y_n.$$

### 9.3 正项级数（p14–25）

**定义 9.3.1** @14

Achilles 追乌龟的路程所构成的级数 $S_1(1+q+q^2+\cdots+q^{n-1}+q^n+\cdots)$、例 9.1.7 中的级数 $0.05\sum\limits_{n=0}^{\infty}\left(\dfrac{4}{5}\right)^n$ 以及 $p$ 级数 $\sum\limits_{n=0}^{\infty}\dfrac{1}{n^p}$，都有一个明显的特征：它们的各个项都是正数。这是一类很特殊的级数。

如果级数 $\sum\limits_{n=1}^{\infty}x_n$ 的各项都是非负实数，即

$$x_n\geqslant 0,\qquad n=1,2,\cdots,$$

则称此级数为**正项级数**。

**定理 9.3.1 (正项级数的收敛原理)** @14

显然，正项级数 $\sum\limits_{n=1}^{\infty}x_n$ 的部分和数列 $\{S_n\}$ 是单调增加的，即

$$S_n=\sum_{k=1}^{n}x_k\leqslant\sum_{k=1}^{n+1}x_k=S_{n+1},\qquad n=1,2,\cdots.$$

根据单调数列的性质，立刻可以得到：**正项级数收敛的充分必要条件是它的部分和数列有上界。**

若正项级数的部分和数列无上界，则其必发散到 $+\infty$。

**例 9.3.1** @14

级数 $\sum\limits_{n=2}^{\infty}\left[\dfrac{1}{\sqrt{n}}\ln\dfrac{n^2}{(n-1)(n+1)}\right]$ 是正项级数。它的部分和数列的通项

$$S_n=\sum_{k=2}^{n+1}\left[\frac{1}{\sqrt{k}}\ln\frac{k^2}{(k-1)(k+1)}\right]<\sum_{k=2}^{n+1}\left(\ln\frac{k}{k-1}-\ln\frac{k+1}{k}\right)=\ln 2-\ln\frac{n+2}{n+1}<\ln 2,$$

所以正项级数 $\sum\limits_{n=2}^{\infty}\left[\dfrac{1}{\sqrt{n}}\ln\dfrac{n^2}{(n-1)(n+1)}\right]$ 收敛。

**定理 9.3.2 (比较判别法)** @14

设 $\sum\limits_{n=1}^{\infty}x_n$ 与 $\sum\limits_{n=1}^{\infty}y_n$ 是两个正项级数，若存在常数 $A>0$，使得

$$x_n\leqslant Ay_n,\qquad n=1,2,\cdots,$$

则

（1）当 $\sum\limits_{n=1}^{\infty}y_n$ 收敛时，$\sum\limits_{n=1}^{\infty}x_n$ 也收敛；

（2）当 $\sum\limits_{n=1}^{\infty}x_n$ 发散时，$\sum\limits_{n=1}^{\infty}y_n$ 也发散。

**注 (定理条件的放宽)** @14

由于改变级数有限个项的数值，并不会改变它的收敛性或发散性（虽然在收敛的情况下可能改变它的"和"），所以定理 9.3.2 的条件可放宽为："存在正整数 $N$ 与常数 $A>0$，使得 $x_n\leqslant Ay_n$ 对一切 $n>N$ 成立"。

**例 9.3.2** @15

判断正项级数 $\sum\limits_{n=1}^{\infty}\dfrac{n+3}{2n^3-n}$ 的敛散性。

**解** 容易看出当 $n>3$ 时成立

$$\frac{n+3}{2n^3-n}<\frac{1}{n^2},$$

于是由 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^2}$ 的收敛性，可知 $\sum\limits_{n=1}^{\infty}\dfrac{n+3}{2n^3-n}$ 收敛。

**例 9.3.3** @15

判断正项级数 $\sum\limits_{n=1}^{\infty}\sin\dfrac{\pi}{n}$ 的敛散性。

**解** 由于当 $x\in\left[0,\dfrac{\pi}{2}\right]$ 时，成立不等式 $\sin x\geqslant\dfrac{2}{\pi}x$，所以当 $n\geqslant 2$ 时，

$$\sin\frac{\pi}{n}\geqslant\frac{2}{\pi}\cdot\frac{\pi}{n}=\frac{2}{n},$$

由于 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n}$ 是发散的，可知 $\sum\limits_{n=1}^{\infty}\sin\dfrac{\pi}{n}$ 发散。

**定理 9.3.2′ (比较判别法的极限形式)** @15

设 $\sum\limits_{n=1}^{\infty}x_n$ 与 $\sum\limits_{n=1}^{\infty}y_n$ 是两个正项级数，且

$$\lim_{n\to\infty}\frac{x_n}{y_n}=l\qquad(0\leqslant l\leqslant+\infty),$$

则

（1）若 $0\leqslant l<+\infty$，则当 $\sum\limits_{n=1}^{\infty}y_n$ 收敛时，$\sum\limits_{n=1}^{\infty}x_n$ 也收敛；

（2）若 $0<l\leqslant+\infty$，则当 $\sum\limits_{n=1}^{\infty}y_n$ 发散时，$\sum\limits_{n=1}^{\infty}x_n$ 也发散。

所以当 $0<l<+\infty$ 时，$\sum\limits_{n=1}^{\infty}x_n$ 与 $\sum\limits_{n=1}^{\infty}y_n$ 同时收敛或同时发散。

在例 9.3.2 中，$\dfrac{n+3}{2n^3-n}\sim\dfrac{1}{2n^2}\ (n\to\infty)$，在例 9.3.3 中，$\sin\dfrac{\pi}{n}\sim\dfrac{\pi}{n}\ (n\to\infty)$，利用定理 9.3.2′ 立刻就可得出 $\sum\limits_{n=1}^{\infty}\dfrac{n+3}{2n^3-n}$ 收敛与 $\sum\limits_{n=1}^{\infty}\sin\dfrac{\pi}{n}$ 发散的结论。

**例 9.3.4** @16

判断正项级数 $\sum\limits_{n=1}^{\infty}\left(\mathrm{e}^{\frac{1}{n^2}}-\cos\dfrac{\pi}{n}\right)$ 的敛散性。

**解** 因为

$$\mathrm{e}^{\frac{1}{n^2}}-\cos\frac{\pi}{n}=\left[1+\frac{1}{n^2}+o\left(\frac{1}{n^2}\right)\right]-\left[1-\frac{1}{2}\left(\frac{\pi}{n}\right)^2+o\left(\frac{1}{n^2}\right)\right]=\left(1+\frac{\pi^2}{2}\right)\frac{1}{n^2}+o\left(\frac{1}{n^2}\right),$$

所以

$$\lim_{n\to\infty}\frac{\mathrm{e}^{\frac{1}{n^2}}-\cos\dfrac{\pi}{n}}{\dfrac{1}{n^2}}=1+\frac{\pi^2}{2},$$

由 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^2}$ 收敛即知 $\sum\limits_{n=1}^{\infty}\left(\mathrm{e}^{\frac{1}{n^2}}-\cos\dfrac{\pi}{n}\right)$ 收敛。

**定理 9.3.3 (Cauchy 判别法)** @16

设 $\sum\limits_{n=1}^{\infty}x_n$ 是正项级数，$r=\varlimsup\limits_{n\to\infty}\sqrt[n]{x_n}$，则

（1）当 $r<1$ 时，级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛；

（2）当 $r>1$ 时，级数 $\sum\limits_{n=1}^{\infty}x_n$ 发散；

（3）当 $r=1$ 时，判别法失效，即级数可能收敛，也可能发散。

当 $r=1$ 时，可以通过级数 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^2}$ 与 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n}$ 知道判别法失效。

**例 9.3.5** @18

判断正项级数 $\sum\limits_{n=1}^{\infty}\dfrac{n^3\left[\sqrt{2}+(-1)^n\right]^n}{3^n}$ 的敛散性。

**解** 由于

$$\varlimsup_{n\to\infty}\sqrt[n]{\frac{n^3\left[\sqrt{2}+(-1)^n\right]^n}{3^n}}=\frac{\sqrt{2}+1}{3}<1,$$

由定理 9.3.3，级数 $\sum\limits_{n=1}^{\infty}\dfrac{n^3\left[\sqrt{2}+(-1)^n\right]^n}{3^n}$ 收敛。

**定理 9.3.4 (d'Alembert 判别法)** @18

设 $\sum\limits_{n=1}^{\infty}x_n\ (x_n\neq 0)$ 是正项级数，则

（1）当 $\varlimsup\limits_{n\to\infty}\dfrac{x_{n+1}}{x_n}=\bar{r}<1$ 时，级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛；

（2）当 $\varliminf\limits_{n\to\infty}\dfrac{x_{n+1}}{x_n}=\underline{r}>1$ 时，级数 $\sum\limits_{n=1}^{\infty}x_n$ 发散；

（3）当 $\bar{r}\geqslant 1$ 或 $\underline{r}\leqslant 1$ 时，判别法失效，即级数可能收敛，也可能发散。

定理 9.3.4 的证明包含在下述引理中。

**引理 9.3.1** @18

设 $\{x_n\}$ 是正项数列，则

$$\varliminf_{n\to\infty}\frac{x_{n+1}}{x_n}\leqslant\varliminf_{n\to\infty}\sqrt[n]{x_n}\leqslant\varlimsup_{n\to\infty}\sqrt[n]{x_n}\leqslant\varlimsup_{n\to\infty}\frac{x_{n+1}}{x_n}.$$

**例 9.3.6** @19

判断正项级数 $\sum\limits_{n=1}^{\infty}\dfrac{n^n}{3^n\cdot n!}$ 的敛散性。

**解** 令 $x_n=\dfrac{n^n}{3^n\cdot n!}$，则

$$\varlimsup_{n\to\infty}\frac{x_{n+1}}{x_n}=\varlimsup_{n\to\infty}\left[\frac{(n+1)^{n+1}}{3^{n+1}\cdot(n+1)!}\cdot\frac{3^n\cdot n!}{n^n}\right]=\lim_{n\to\infty}\frac{1}{3}\left(1+\frac{1}{n}\right)^n=\frac{\mathrm{e}}{3}<1,$$

由 d'Alembert 判别法可知级数 $\sum\limits_{n=1}^{\infty}\dfrac{n^n}{3^n\cdot n!}$ 收敛。

**例 9.3.7** @19

由引理 9.3.1，若一个正项级数的敛散情况可以由 d'Alembert 判别法判定，则它一定也能用 Cauchy 判别法来判定；但是，能用 Cauchy 判别法判定的，却未必能用 d'Alembert 判别法判定。考虑级数

$$\sum_{n=1}^{\infty}x_n=\frac{1}{2}+\frac{1}{3}+\frac{1}{2^2}+\frac{1}{3^2}+\frac{1}{2^3}+\frac{1}{3^3}+\cdots,$$

则

$$\varlimsup_{n\to\infty}\sqrt[n]{x_n}=\lim_{n\to\infty}\sqrt[2n-1]{\frac{1}{2^n}}=\frac{1}{\sqrt{2}};$$

$$\varlimsup_{n\to\infty}\frac{x_{n+1}}{x_n}=\lim_{n\to\infty}\frac{3^n}{2^{n+1}}=+\infty;\qquad\varliminf_{n\to\infty}\frac{x_{n+1}}{x_n}=\lim_{n\to\infty}\frac{2^n}{3^n}=0.$$

由 Cauchy 判别法可知级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛，但 d'Alembert 判别法却是失效的。这就是说，Cauchy 判别法的适用范围比 d'Alembert 判别法广。但是，对某些具体例子而言，两种判别法都适用，而 d'Alembert 判别法比 Cauchy 判别法更方便一些。

Cauchy 判别法与 d'Alembert 判别法的本质是比较判别法，与之相比较的是几何级数 $\sum\limits_{n=1}^{\infty}q^n$：在判定级数收敛时，要求级数的通项受到 $q^n\ (0<q<1)$ 的控制；而在判定级数发散时，则是根据其一般项不趋于 $0$。由于这两者相去甚远，因此判别法在许多情况下会失效，即便对 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^p}$ 这样简单的级数，它们也都无能为力。

**定理 9.3.5 (Raabe 判别法)** @20

对某些正项级数 $\sum\limits_{n=1}^{\infty}x_n$，成立 $\lim\limits_{n\to\infty}\dfrac{x_{n+1}}{x_n}=1$（或者说 $\lim\limits_{n\to\infty}\dfrac{x_n}{x_{n+1}}=1$），这时 Cauchy 判别法与 d'Alembert 判别法都失效，下面给出一种针对这类情况的判别法。

设 $\sum\limits_{n=1}^{\infty}x_n\ (x_n\neq0)$ 是正项级数，$\lim\limits_{n\to\infty}n\left(\dfrac{x_n}{x_{n+1}}-1\right)=r$，则

（1）当 $r>1$ 时，级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛；

（2）当 $r<1$ 时，级数 $\sum\limits_{n=1}^{\infty}x_n$ 发散。

**例 9.3.8** @21

判断级数 $1+\sum\limits_{n=1}^{\infty}\dfrac{(2n-1)!!}{(2n)!!}\cdot\dfrac{1}{2n+1}$ 的敛散性。

**解** 设 $x_n=\dfrac{(2n-1)!!}{(2n)!!}\cdot\dfrac{1}{2n+1}$，则

$$\lim_{n\to\infty}\frac{x_{n+1}}{x_n}=\lim_{n\to\infty}\frac{(2n+1)^2}{(2n+2)(2n+3)}=1,$$

也就是说，此时 Cauchy 判别法与 d'Alembert 判别法都不适用，但应用 Raabe 判别法，可得

$$\lim_{n\to\infty}n\left(\frac{x_n}{x_{n+1}}-1\right)=\lim_{n\to\infty}\frac{n(6n+5)}{(2n+1)^2}=\frac{3}{2}>1,$$

所以级数 $1+\sum\limits_{n=1}^{\infty}\dfrac{(2n-1)!!}{(2n)!!}\cdot\dfrac{1}{2n+1}$ 收敛。

**注 (Raabe 判别法失效的情形)** @21

虽然 Raabe 判别法有时可以处理 d'Alembert 判别法失效（即出现 $\lim\limits_{n\to\infty}\dfrac{x_{n+1}}{x_n}=1$ 的情况）的级数，但当 $\lim\limits_{n\to\infty}n\left(\dfrac{x_n}{x_{n+1}}-1\right)=1$ 时 Raabe 判别法仍失效，即级数可能收敛，也可能发散。例如对于正项级数 $\sum\limits_{n=2}^{\infty}\dfrac{1}{n\ln^q n}$，成立 $\lim\limits_{n\to\infty}n\left(\dfrac{x_n}{x_{n+1}}-1\right)=1$，但由下面的例 9.3.9 可知该级数当 $q>1$ 时收敛，当 $q\leqslant 1$ 时发散。

事实上，还可以建立比 Raabe 判别法更有效的判别法，例如 **Bertrand 判别法**：设 $\lim\limits_{n\to\infty}(\ln n)\left[n\left(\dfrac{x_n}{x_{n+1}}-1\right)-1\right]=r$，则当 $r>1$ 时级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛；当 $r<1$ 时级数 $\sum\limits_{n=1}^{\infty}x_n$ 发散。但当 $r=1$ 时，判别法又失效了。这个过程（即逐次建立更有效的判别法的过程）是无限的，虽然每次都能得到新的、适用范围更广的判别法，但这些判别法的证明也变得更加复杂。

**定理 9.3.6 (积分判别法)** @21

设 $f(x)$ 定义于 $[a,+\infty)$，并且 $f(x)\geqslant0$，进一步设 $f(x)$ 在任意有限区间 $[a,A]$ 上 Riemann 可积。取一单调增加趋于 $+\infty$ 的数列 $\{a_n\}$：

$$a=a_1<a_2<a_3<\cdots<a_n<\cdots,$$

令

$$u_n=\int_{a_n}^{a_{n+1}}f(x)\,\mathrm{d}x.$$

则反常积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 与正项级数 $\sum\limits_{n=1}^{\infty}u_n$ 同时收敛或同时发散于 $+\infty$，且

$$\int_a^{+\infty}f(x)\,\mathrm{d}x=\sum_{n=1}^{\infty}u_n=\sum_{n=1}^{\infty}\int_{a_n}^{a_{n+1}}f(x)\,\mathrm{d}x.$$

特别地，当 $f(x)$ 单调减少时，取 $a_n=n$，则反常积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 与正项级数 $\sum\limits_{n=N}^{\infty}f(n)\ (N=[a]+1)$ 同时收敛或同时发散。

利用定理 9.3.6 可以很容易验证 $p$ 级数 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^p}$ 的收敛性。取 $f(x)=\dfrac{1}{x^p}$，则 $f(x)$ 在 $[1,+\infty)$ 上单调减少，且 $\sum\limits_{n=1}^{\infty}f(n)=\sum\limits_{n=1}^{\infty}\dfrac{1}{n^p}$。由于反常积分 $\int_1^{+\infty}\dfrac{1}{x^p}\,\mathrm{d}x$ 在 $p>1$ 时收敛，在 $p\leqslant1$ 时发散，由此得到 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^p}$ 在 $p>1$ 时收敛，在 $p\leqslant1$ 时发散。

**例 9.3.9** @22

证明：正项级数 $\sum\limits_{n=2}^{\infty}\dfrac{1}{n\ln^q n}$ 在 $q>1$ 时收敛，在 $q\leqslant1$ 时发散。

**证** 取 $f(x)=\dfrac{1}{x\ln^q x}$，则在 $[2,+\infty)$ 上，$f(x)$ 单调减少，$f(x)>0$，且 $\sum\limits_{n=2}^{\infty}f(n)=\sum\limits_{n=2}^{\infty}\dfrac{1}{n\ln^q n}$，由

$$\int_2^A f(x)\,\mathrm{d}x=\begin{cases}\dfrac{1}{-q+1}\ln^{-q+1}A-\dfrac{1}{-q+1}\ln^{-q+1}2,&\quad q\neq1,\\[3mm] \ln\ln A-\ln\ln 2,&\quad q=1,\end{cases}$$

令 $A\to+\infty$，可知积分 $\int_2^{+\infty}f(x)\,\mathrm{d}x$ 在 $q>1$ 时收敛，在 $q\leqslant1$ 时发散，由此得到 $\sum\limits_{n=2}^{\infty}\dfrac{1}{n\ln^q n}$ 在 $q>1$ 时收敛，在 $q\leqslant1$ 时发散。

**例 9.3.10** @23

在例 9.3.9 中，我们利用积分判别法，由已知收敛性的反常积分出发，来判断级数的收敛性。事实上，我们也可以反其道而行之，由已知敛散性的级数出发，去判断某些反常积分的敛散性。证明：

（1）反常积分 $\displaystyle\int_0^{+\infty}\dfrac{\mathrm{d}x}{1+x^2\sin^2 x}$ 发散；

（2）反常积分 $\displaystyle\int_0^{+\infty}\dfrac{\mathrm{d}x}{1+x^4\sin^2 x}$ 收敛。

**证** （1）取 $a_n=n\pi,\ n=0,1,2,\cdots$，则

$$u_n=\int_{n\pi}^{(n+1)\pi}\frac{\mathrm{d}x}{1+x^2\sin^2 x}=\int_0^{\pi}\frac{\mathrm{d}t}{1+(n\pi+t)^2\sin^2 t}\geqslant\int_0^{\frac{1}{(n+1)\pi}}\frac{\mathrm{d}t}{1+(n\pi+t)^2\sin^2 t},$$

当 $0<t<\dfrac{1}{(n+1)\pi}$ 时，

$$(n\pi+t)^2\sin^2 t<(n+1)^2\pi^2t^2<(n+1)^2\pi^2\cdot\frac{1}{(n+1)^2\pi^2}=1,$$

于是

$$u_n\geqslant\int_0^{\frac{1}{(n+1)\pi}}\frac{\mathrm{d}t}{1+(n\pi+t)^2\sin^2 t}\geqslant\frac{1}{2\pi}\cdot\frac{1}{n+1},$$

因为 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n+1}$ 发散，可知 $\sum\limits_{n=1}^{\infty}u_n$ 发散，根据定理 9.3.6 得到 $\displaystyle\int_0^{+\infty}\dfrac{\mathrm{d}x}{1+x^2\sin^2 x}$ 发散。

（2）取 $a_n=n\pi,\ n=0,1,2,\cdots$，则

$$u_n=\int_{n\pi}^{(n+1)\pi}\frac{\mathrm{d}x}{1+x^4\sin^2 x}=\int_0^{\pi}\frac{\mathrm{d}t}{1+(n\pi+t)^4\sin^2 t}=\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}t}{1+(n\pi+t)^4\sin^2 t}+\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}t}{1+(n\pi+\pi-t)^4\sin^2 t}.$$

令

$$u_n'=\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}t}{1+(n\pi+t)^4\sin^2 t},\qquad u_n''=\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}t}{1+(n\pi+\pi-t)^4\sin^2 t},$$

则 $u_n=u_n'+u_n''$。当 $0<t<\dfrac{\pi}{2}$ 时，

$$(n\pi+t)^4\sin^2 t\geqslant n^4\pi^4\left(\frac{2t}{\pi}\right)^2=4\pi^2n^4t^2,$$

于是

$$u_n'\leqslant\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}t}{1+4\pi^2n^4t^2}=\frac{1}{2\pi n^2}\int_0^{\frac{\pi^2n^2}{2}}\frac{\mathrm{d}t}{1+t^2}<\frac{1}{4n^2},$$

因为 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^2}$ 收敛，可知 $\sum\limits_{n=1}^{\infty}u_n'$ 收敛。同理也可证 $\sum\limits_{n=1}^{\infty}u_n''$ 收敛，从而 $\sum\limits_{n=1}^{\infty}u_n$ 收敛。根据定理 9.3.6 得到 $\displaystyle\int_0^{+\infty}\dfrac{\mathrm{d}x}{1+x^4\sin^2 x}$ 收敛。

**注 (积分判别法的条件)** @24

在应用定理 9.3.6 时，必须注意条件 $f(x)\geqslant0$。若没有这一条件，由反常积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 的收敛性，仍可以得到级数 $\sum\limits_{n=1}^{\infty}u_n$ 的收敛性（请读者思考为什么？），但反过来结论就不一定成立。例如 $f(x)=\sin x$，显然 $\int_0^{+\infty}f(x)\,\mathrm{d}x$ 是发散的，但若取 $a_n=2n\pi$，则

$$u_n=\int_{a_n}^{a_{n+1}}f(x)\,\mathrm{d}x=0,$$

也就是说，$\sum\limits_{n=1}^{\infty}u_n$ 却是收敛的。

#### 习题（p24–25）

**习题 1** @24

讨论下列正项级数的敛散性：

(1) $\sum\limits_{n=1}^{\infty}\dfrac{4n}{n^4+1}$；

(2) $\sum\limits_{n=1}^{\infty}\dfrac{2n^2}{n^3+3n}$；

(3) $\sum\limits_{n=2}^{\infty}\dfrac{1}{\ln^2 n}$；

(4) $\sum\limits_{n=1}^{\infty}\dfrac{1}{n!}$；

(5) $\sum\limits_{n=1}^{\infty}\dfrac{\ln n}{n^2}$；

(6) $\sum\limits_{n=1}^{\infty}\left(1-\cos\dfrac{\pi}{n}\right)$；

(7) $\sum\limits_{n=1}^{\infty}\dfrac{1}{\sqrt[n]{n}}$；

(8) $\sum\limits_{n=1}^{\infty}\left(\sqrt[n]{n}-1\right)$；

(9) $\sum\limits_{n=1}^{\infty}\dfrac{n^2}{2^n}$；

(10) $\sum\limits_{n=1}^{\infty}\dfrac{\left[2+(-1)^n\right]^n}{2^{2n+1}}$；

(11) $\sum\limits_{n=1}^{\infty}n^2e^{-n}$；

(12) $\sum\limits_{n=1}^{\infty}\dfrac{2^n n!}{n^n}$；

(13) $\sum\limits_{n=1}^{\infty}\left(\sqrt{n^2+1}-\sqrt{n^2-1}\right)$；

(14) $\sum\limits_{n=1}^{\infty}\left(2n-\sqrt{n^2+1}-\sqrt{n^2-1}\right)$；

(15) $\sum\limits_{n=2}^{\infty}\ln\dfrac{n^2+1}{n^2-1}$；

(16) $\sum\limits_{n=3}^{\infty}\left(-\ln\cos\dfrac{\pi}{n}\right)$；

(17) $\sum\limits_{n=1}^{\infty}\dfrac{a^n}{(1+a)(1+a^2)\cdots(1+a^n)}\quad(a>0)$。

**习题 2** @24

利用级数收敛的必要条件，证明：

(1) $\lim\limits_{n\to\infty}\dfrac{n^n}{(n!)^2}=0$；

(2) $\lim\limits_{n\to\infty}\dfrac{(2n)!}{2^{n(n+1)}}=0$。

**习题 3** @24

利用 Raabe 判别法判断下列级数的敛散性：

(1) $\sum\limits_{n=1}^{\infty}\dfrac{n!}{(a+1)(a+2)\cdots(a+n)}\quad(a>0)$；

(2) $\sum\limits_{n=1}^{\infty}\dfrac{1}{3^{\ln n}}$；

(3) $\sum\limits_{n=1}^{\infty}\left(\dfrac{1}{2}\right)^{1+\frac{1}{2}+\cdots+\frac{1}{n}}$。

**习题 4** @25

讨论下列级数的敛散性：

(1) $\sum\limits_{n=1}^{\infty}\int_0^{\frac{1}{n}}\sqrt{\dfrac{x}{1-x}}\,\mathrm{d}x$；

(2) $\sum\limits_{n=1}^{\infty}\int_{n\pi}^{2n\pi}\dfrac{\sin^2 x}{x^2}\,\mathrm{d}x$；

(3) $\sum\limits_{n=1}^{\infty}\int_0^{\frac{1}{n}}\ln(1+x)\,\mathrm{d}x$。

**习题 5** @25

利用不等式 $\dfrac{1}{n+1}<\int_n^{n+1}\dfrac{\mathrm{d}x}{x}<\dfrac{1}{n}$，证明：

$$\lim_{n\to\infty}\left(1+\frac{1}{2}+\frac{1}{3}+\cdots+\frac{1}{n}-\ln n\right)$$

存在。（此极限为 Euler 常数 $\gamma$ —— 见例 2.4.8。）

**习题 6** @25

设 $\sum\limits_{n=1}^{\infty}x_n$ 与 $\sum\limits_{n=1}^{\infty}y_n$ 是两个正项级数，若 $\lim\limits_{n\to\infty}\dfrac{x_n}{y_n}=0$ 或 $+\infty$，请问这两个级数的敛散性关系如何？

**习题 7** @25

设正项级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛，则 $\sum\limits_{n=1}^{\infty}x_n^2$ 也收敛；反之如何？

**习题 8** @25

设正项级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛，则当 $p>\dfrac{1}{2}$ 时，级数 $\sum\limits_{n=1}^{\infty}\dfrac{\sqrt{x_n}}{n^p}$ 收敛；又问当 $0<p\leqslant\dfrac{1}{2}$ 时，结论是否仍然成立？

**习题 9** @25

设 $f(x)$ 在 $[1,+\infty)$ 上单调增加，且 $\lim\limits_{x\to+\infty}f(x)=A$，

(1) 证明级数 $\sum\limits_{n=1}^{\infty}\left[f(n+1)-f(n)\right]$ 收敛，并求其和；

(2) 进一步设 $f(x)$ 在 $[1,+\infty)$ 上二阶可导，且 $f''(x)<0$，证明级数 $\sum\limits_{n=1}^{\infty}f'(n)$ 收敛。

**习题 10** @25

设 $a_n=\int_0^{\frac{\pi}{4}}\tan^n x\,\mathrm{d}x$，$n=1,2,\cdots$，

(1) 求级数 $\sum\limits_{n=1}^{\infty}\dfrac{a_n+a_{n+2}}{n}$ 的和；

(2) 设 $\lambda>0$，证明级数 $\sum\limits_{n=1}^{\infty}\dfrac{a_n}{n^\lambda}$ 收敛。

**习题 11** @25

设 $x_n>0$，$\dfrac{x_{n+1}}{x_n}>1-\dfrac{1}{n}\ (n=1,2,\cdots)$，证明 $\sum\limits_{n=1}^{\infty}x_n$ 发散。

**习题 12** @25

设正项级数 $\sum\limits_{n=1}^{\infty}x_n$ 发散（$x_n>0$，$n=1,2,\cdots$），证明：必存在发散的正项级数 $\sum\limits_{n=1}^{\infty}y_n$，使得 $\lim\limits_{n\to\infty}\dfrac{y_n}{x_n}=0$。

**习题 13** @25

设正项级数 $\sum\limits_{n=1}^{\infty}x_n$ 发散，$S_n=\sum\limits_{k=1}^{n}x_k$，证明级数 $\sum\limits_{n=1}^{\infty}\dfrac{x_n}{S_n^2}$ 收敛。

**习题 14** @25

设 $\{a_n\}$ 为 Fibonacci 数列（见例 2.4.4），证明级数 $\sum\limits_{n=1}^{\infty}\dfrac{a_n}{2^n}$ 收敛，并求其和。

### 9.4 任意项级数（p26–39）

一个级数，如果只有有限个负项或有限个正项，都可以用正项级数的各种判别法来判断它的敛散性。如果一个级数既有无限个正项，又有无限个负项，那么正项级数的各种判别法不再适用。为此，我们从正项级数转向讨论任意项级数，也就是通项任意地可正或可负的级数。

由于 Cauchy 收敛原理是对敛散性最本质的刻画，为了判断任意项级数的敛散性，我们将关于数列的 Cauchy 收敛原理应用于级数的情况，即可得到

**定理 9.4.1 (级数的 Cauchy 收敛原理)** @26

级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛的充分必要条件是：对任意给定的 $\varepsilon>0$，存在正整数 $N$，使得

$$\left|x_{n+1}+x_{n+2}+\cdots+x_m\right|=\left|\sum_{k=n+1}^{m}x_k\right|<\varepsilon$$

对一切 $m>n>N$ 成立。

定理结论还可以叙述为：对任意给定的 $\varepsilon>0$，存在正整数 $N$，使得

$$\left|x_{n+1}+x_{n+2}+\cdots+x_{n+p}\right|=\left|\sum_{k=1}^{p}x_{n+k}\right|<\varepsilon$$

对一切 $n>N$ 与一切正整数 $p$ 成立。取 $p=1$，上式即为 $|x_{n+1}|<\varepsilon$，于是就得到级数收敛的必要条件 $\lim\limits_{n\to\infty}x_n=0$。

#### 任意项级数与 Leibniz 级数

**定义 9.4.1 (交错级数与 Leibniz 级数)** @26

如果级数 $\sum\limits_{n=1}^{\infty}x_n=\sum\limits_{n=1}^{\infty}(-1)^{n+1}u_n\ (u_n>0)$，则称此级数为**交错级数**。

进一步，若级数 $\sum\limits_{n=1}^{\infty}(-1)^{n+1}u_n\ (u_n>0)$ 满足 $\{u_n\}$ 单调减少且收敛于 $0$，则称这样的交错级数为 **Leibniz 级数**。

**定理 9.4.2 (Leibniz 判别法)** @26

Leibniz 级数必定收敛。

**注 (Leibniz 级数的和与余项估计)** @27

由定理 9.4.2 的证明，可以进一步得到下述结论：

（1）对于 Leibniz 级数 $\sum\limits_{n=1}^{\infty}(-1)^{n+1}u_n$，成立

$$0\leqslant\sum_{n=1}^{\infty}(-1)^{n+1}u_n\leqslant u_1;$$

（2）对于 Leibniz 级数的余和 $r_n=\sum\limits_{k=n+1}^{\infty}(-1)^{k+1}u_k$，成立

$$|r_n|\leqslant u_{n+1}.$$

由于 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n^p}(p>0)$，$\sum\limits_{n=2}^{\infty}\dfrac{(-1)^n}{\ln^q n}(q>0)$，$\sum\limits_{n=2}^{\infty}(-1)^n\dfrac{\ln n}{n}$，$\sum\limits_{n=1}^{\infty}(-1)^{n+1}\dfrac{n^2}{n^3+1}$ 等级数都是 Leibniz 级数，由定理 9.4.2 可知它们都是收敛的。

**例 9.4.1** @27

证明级数 $\sum\limits_{n=1}^{\infty}\sin\left(\sqrt{n^2+1}\,\pi\right)$ 收敛。

**证** 易知

$$\sin\left(\sqrt{n^2+1}\,\pi\right)=(-1)^n\sin\left(\sqrt{n^2+1}-n\right)\pi=(-1)^n\sin\frac{\pi}{\sqrt{n^2+1}+n},$$

显然 $\left\{\sin\dfrac{\pi}{\sqrt{n^2+1}+n}\right\}$ 是单调减少数列，且

$$\lim_{n\to\infty}\sin\frac{\pi}{\sqrt{n^2+1}+n}=0,$$

所以 $\sum\limits_{n=1}^{\infty}\sin\left(\sqrt{n^2+1}\,\pi\right)$ 是 Leibniz 级数。由定理 9.4.2 可知它是收敛的。

#### Abel 判别法与 Dirichlet 判别法

为了讨论比 Leibniz 级数更广泛的任意项级数，先引进下述引理：

**引理 9.4.1 (Abel 变换)** @27

设 $\{a_n\}$，$\{b_n\}$ 是两数列，记 $B_k=\sum\limits_{i=1}^{k}b_i\ (k=1,2,\cdots)$，则

$$\sum_{k=1}^{p}a_kb_k=a_pB_p-\sum_{k=1}^{p-1}(a_{k+1}-a_k)B_k.$$

上式也称为**分部求和公式**。事实上，Abel 变换就是离散形式的分部积分公式。

利用 Abel 变换即得到如下的 Abel 引理。

**引理 9.4.2 (Abel 引理)** @28

设

（1）$\{a_k\}$ 为单调数列；

（2）$\{B_k\}\ \left(B_k=\sum\limits_{i=1}^{k}b_i,\ k=1,2,\cdots\right)$ 为有界数列，即存在 $M>0$，对一切 $k$，成立 $|B_k|\leqslant M$，

则

$$\left|\sum_{k=1}^{p}a_kb_k\right|\leqslant M\left(|a_1|+2|a_p|\right).$$

**定理 9.4.3 (级数的 A–D 判别法)** @29

若下列两个条件之一满足，则级数 $\sum\limits_{n=1}^{\infty}a_nb_n$ 收敛：

（1）（**Abel 判别法**）$\{a_n\}$ 单调有界，$\sum\limits_{n=1}^{\infty}b_n$ 收敛；

（2）（**Dirichlet 判别法**）$\{a_n\}$ 单调趋于 $0$，$\left\{\sum\limits_{i=1}^{n}b_i\right\}$ 有界。

**注 (两种判别法的关系)** @30

（1）对于 Leibniz 级数 $\sum\limits_{n=1}^{\infty}(-1)^{n+1}u_n$，令 $a_n=u_n$，$b_n=(-1)^{n+1}$，则 $\{a_n\}$ 单调趋于 $0$，$\left\{\sum\limits_{i=1}^{n}b_i\right\}$ 有界，则由 Dirichlet 判别法，可知 $\sum\limits_{n=1}^{\infty}a_nb_n=\sum\limits_{n=1}^{\infty}(-1)^{n+1}u_n$ 收敛。所以交错级数的 Leibniz 判别法可以看成是 Dirichlet 判别法的特例。

（2）若 Abel 判别法条件满足，由于数列 $\{a_n\}$ 单调有界，设 $\lim\limits_{n\to\infty}a_n=a$，则数列 $\{a_n-a\}$ 单调趋于 $0$。又由于级数 $\sum\limits_{n=1}^{\infty}b_n$ 收敛，则其部分和数列 $\left\{\sum\limits_{i=1}^{n}b_i\right\}$ 必定有界，根据 Dirichlet 判别法，$\sum\limits_{n=1}^{\infty}(a_n-a)b_n$ 收敛，从而即知 $\sum\limits_{n=1}^{\infty}a_nb_n$ 收敛。

这就是说，Abel 判别法也可以看成是 Dirichlet 判别法的特例。

**例 9.4.2** @30

设 $\sum\limits_{n=1}^{\infty}b_n$ 收敛，则由 Abel 判别法，级数 $\sum\limits_{n=1}^{\infty}\dfrac{b_n}{\sqrt{n}}$，$\sum\limits_{n=1}^{\infty}\dfrac{n}{n+1}b_n$，$\sum\limits_{n=1}^{\infty}\left(1+\dfrac{1}{n}\right)^nb_n$，$\sum\limits_{n=1}^{\infty}b_n\ln\dfrac{3n+1}{2n}$ 等都收敛。

**例 9.4.3** @30

设数列 $\{a_n\}$ 单调趋于 $0$，则对一切实数 $x$，级数 $\sum\limits_{n=1}^{\infty}a_n\sin nx$ 收敛。

**证** 当 $x\neq 2k\pi$ 时，

$$2\sin\frac{x}{2}\cdot\sum_{k=1}^{n}\sin kx=\cos\frac{x}{2}-\cos\frac{2n+1}{2}x,$$

于是对一切正整数 $n$，

$$\left|\sum_{k=1}^{n}\sin kx\right|\leqslant\frac{1}{\left|\sin\dfrac{x}{2}\right|},$$

由 Dirichlet 判别法，可知当 $x\neq 2k\pi$ 时，$\sum\limits_{n=1}^{\infty}a_n\sin nx$ 收敛。由于当 $x=2k\pi$ 时，$\sum\limits_{n=1}^{\infty}a_n\sin nx=0$，于是得到对一切实数 $x$，$\sum\limits_{n=1}^{\infty}a_n\sin nx$ 收敛。

同样可证，当 $\{a_n\}$ 单调趋于 $0$ 时，则对一切 $x\neq 2k\pi$，$\sum\limits_{n=1}^{\infty}a_n\cos nx$ 收敛。

#### 绝对收敛与条件收敛

由于正项级数的判别法较易使用，很自然要问，能否利用它对任意项级数的敛散性先做一个粗略的判断呢？由 Cauchy 收敛原理和三角不等式

$$\left|x_{n+1}+x_{n+2}+\cdots+x_m\right|\leqslant|x_{n+1}|+|x_{n+2}|+\cdots+|x_m|,$$

很容易知道：若对一个数项级数 $\sum\limits_{n=1}^{\infty}x_n$ 逐项取绝对值得到新的级数 $\sum\limits_{n=1}^{\infty}|x_n|$，则当 $\sum\limits_{n=1}^{\infty}|x_n|$ 收敛时必有 $\sum\limits_{n=1}^{\infty}x_n$ 收敛。显然，这个结论的逆命题是不成立的，即不能由 $\sum\limits_{n=1}^{\infty}x_n$ 收敛断言 $\sum\limits_{n=1}^{\infty}|x_n|$ 也收敛。例如 Leibniz 级数 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n}$ 收敛，但对每项取绝对值后，得到的是调和级数 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n}$，它是发散的。

**定义 9.4.2 (绝对收敛与条件收敛)** @31

如果级数 $\sum\limits_{n=1}^{\infty}|x_n|$ 收敛，则称 $\sum\limits_{n=1}^{\infty}x_n$ 为**绝对收敛级数**。如果级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛而 $\sum\limits_{n=1}^{\infty}|x_n|$ 发散，则称 $\sum\limits_{n=1}^{\infty}x_n$ 为**条件收敛级数**。

由定义，$\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n}$ 即是一个条件收敛级数。

$\sum\limits_{n=1}^{\infty}|x_n|$ 的敛散性可以采用正项级数敛散性的判别法来判定。需要指出，虽然一般说来，由 $\sum\limits_{n=1}^{\infty}|x_n|$ 发散并不能得出 $\sum\limits_{n=1}^{\infty}x_n$ 发散，但若用 Cauchy 判别法或 d'Alembert 判别法判断出 $\sum\limits_{n=1}^{\infty}|x_n|$ 发散，则级数 $\sum\limits_{n=1}^{\infty}x_n$ 本身一定发散，这是因为这两个判别法判定发散的依据是级数的通项不趋于 $0$，即不满足收敛的必要条件。

**例 9.4.4** @31

讨论级数 $\sum\limits_{n=1}^{\infty}\dfrac{x^n}{n^p}$ 的敛散性。

**解** 对 $\sum\limits_{n=1}^{\infty}\left|\dfrac{x^n}{n^p}\right|=\sum\limits_{n=1}^{\infty}\dfrac{|x|^n}{n^p}$ 应用 Cauchy 判别法，

$$\lim_{n\to\infty}\sqrt[n]{\frac{|x|^n}{n^p}}=|x|.$$

由此可知：

$|x|<1$，$p$ 为任意实数：级数收敛（绝对收敛）；

$|x|>1$，$p$ 为任意实数：级数发散；

$x=1$，$\begin{cases}p>1,&\text{级数收敛（绝对收敛）},\\ p\leqslant 1,&\text{级数发散};\end{cases}$

$x=-1$，$\begin{cases}p>1,&\text{级数收敛（绝对收敛）},\\ 0<p\leqslant 1,&\text{级数收敛（条件收敛）},\\ p\leqslant 0,&\text{级数发散}.\end{cases}$

**例 9.4.5** @31

讨论级数 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^p}\ (0<x<\pi)$ 的敛散性。

**解** 当 $p>1$，由 $\left|\dfrac{\sin nx}{n^p}\right|\leqslant\dfrac{1}{n^p}$，可知级数 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^p}$ 绝对收敛。

当 $0<p\leqslant 1$，由例 9.4.3，级数 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^p}$ 收敛；但进一步我们有

$$\frac{|\sin nx|}{n^p}\geqslant\frac{\sin^2 nx}{n^p}=\frac{1}{2n^p}-\frac{\cos 2nx}{2n^p},$$

级数 $\sum\limits_{n=1}^{\infty}\dfrac{\cos 2nx}{2n^p}$ 的收敛性同样可由 Dirichlet 判别法得到，但由于 $\sum\limits_{n=1}^{\infty}\dfrac{1}{2n^p}$ 发散，可知 $\sum\limits_{n=1}^{\infty}\dfrac{|\sin nx|}{n^p}$ 发散，换言之，当 $0<p\leqslant 1$，级数 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^p}\ (0<x<\pi)$ 条件收敛。

当 $p\leqslant 0$，由于级数的一般项不趋于 $0$，级数 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{n^p}$ 发散。

将收敛级数区分为绝对收敛和条件收敛的主要意义不在于讨论其敛散性，实际上，它们之间存在着许多本质差别，下面对此作进一步探讨。

设 $\sum\limits_{n=1}^{\infty}x_n$ 是任意项级数，令

$$x_n^{+}=\frac{|x_n|+x_n}{2}=\begin{cases}x_n,&x_n>0,\\ 0,&x_n\leqslant 0,\end{cases}\qquad n=1,2,\cdots,$$

$$x_n^{-}=\frac{|x_n|-x_n}{2}=\begin{cases}-x_n,&x_n<0,\\ 0,&x_n\geqslant 0,\end{cases}\qquad n=1,2,\cdots,$$

则

$$x_n=x_n^{+}-x_n^{-},\qquad |x_n|=x_n^{+}+x_n^{-},\qquad n=1,2,\cdots.$$

$\sum\limits_{n=1}^{\infty}x_n^{+}$ 是由 $\sum\limits_{n=1}^{\infty}x_n$ 的所有正项构成的级数，$\sum\limits_{n=1}^{\infty}x_n^{-}$ 是由 $\sum\limits_{n=1}^{\infty}x_n$ 的所有负项变号后构成的级数，它们都是正项级数。

**定理 9.4.4** @32

若 $\sum\limits_{n=1}^{\infty}x_n$ 绝对收敛，则 $\sum\limits_{n=1}^{\infty}x_n^{+}$ 与 $\sum\limits_{n=1}^{\infty}x_n^{-}$ 都收敛；若 $\sum\limits_{n=1}^{\infty}x_n$ 条件收敛，则 $\sum\limits_{n=1}^{\infty}x_n^{+}$ 与 $\sum\limits_{n=1}^{\infty}x_n^{-}$ 都发散到 $+\infty$。

#### 加法交换律

本章一开始曾提出无限个实数的求和是否成立加法交换律和加法结合律的问题，在 §1 中已经证明，结合律对收敛的级数是成立的。那么，对收敛的级数是否也成立交换律呢？也就是说，将一个收敛级数 $\sum\limits_{n=1}^{\infty}x_n$ 的项任意重新排列，得到的新级数 $\sum\limits_{n=1}^{\infty}x_n'$（称为 $\sum\limits_{n=1}^{\infty}x_n$ 的**更序级数**）是否仍然收敛？如果收敛的话，其和是否保持不变，即是否有 $\sum\limits_{n=1}^{\infty}x_n'=\sum\limits_{n=1}^{\infty}x_n$？

回答是否定的。

**例 9.4.6** @33

考虑 Leibniz 级数

$$\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n},$$

这是一个条件收敛级数，在例 2.4.10 中，已经证明了它的和为 $\ln 2$。

现按下述规律构造 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n}$ 的更序级数 $\sum\limits_{n=1}^{\infty}x_n'$：顺次地在每一个正项后面接两个负项，即

$$\sum_{n=1}^{\infty}x_n'=1-\frac{1}{2}-\frac{1}{4}+\frac{1}{3}-\frac{1}{6}-\frac{1}{8}+\cdots+\frac{1}{2k-1}-\frac{1}{4k-2}-\frac{1}{4k}+\cdots.$$

设 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n}$ 的部分和数列为 $\{S_n\}$，$\sum\limits_{n=1}^{\infty}x_n'$ 的部分和数列为 $\{S_n'\}$，则

$$S_{3n}'=\sum_{k=1}^{n}\left(\frac{1}{2k-1}-\frac{1}{4k-2}-\frac{1}{4k}\right)=\sum_{k=1}^{n}\left(\frac{1}{4k-2}-\frac{1}{4k}\right)=\frac{1}{2}\sum_{k=1}^{n}\left(\frac{1}{2k-1}-\frac{1}{2k}\right)=\frac{1}{2}S_{2n},$$

于是

$$\lim_{n\to\infty}S_{3n}'=\frac{1}{2}\lim_{n\to\infty}S_{2n}=\frac{1}{2}\ln 2.$$

由于

$$S_{3n-1}'=S_{3n}'+\frac{1}{4n},\qquad S_{3n+1}'=S_{3n}'+\frac{1}{2n+1},$$

最终得到

$$\sum_{n=1}^{\infty}x_n'=\frac{1}{2}\ln 2=\frac{1}{2}\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n},$$

也就是说，尽管 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n}$ 是收敛的，但交换律不成立。

这个例子告诉我们，要使一个数项级数成立加法交换律，仅有收敛性是不够的。事实上，能否满足加法交换律，是绝对收敛级数与条件收敛级数的一个本质区别。

**定理 9.4.5** @33

若级数 $\sum\limits_{n=1}^{\infty}x_n$ 绝对收敛，则它的更序级数 $\sum\limits_{n=1}^{\infty}x_n'$ 也绝对收敛，且和不变，即

$$\sum_{n=1}^{\infty}x_n'=\sum_{n=1}^{\infty}x_n.$$

**定理 9.4.6 (Riemann)** @34

设级数 $\sum\limits_{n=1}^{\infty}x_n$ 条件收敛，则对任意给定的 $a$，$-\infty\leqslant a\leqslant+\infty$，必定存在 $\sum\limits_{n=1}^{\infty}x_n$ 的更序级数 $\sum\limits_{n=1}^{\infty}x_n'$ 满足

$$\sum_{n=1}^{\infty}x_n'=a.$$

#### 级数的乘法

有限和式 $\sum\limits_{k=1}^{n}a_k$ 和 $\sum\limits_{k=1}^{m}b_k$ 的乘积是所有诸如 $a_ib_j\ (i=1,2,\cdots,n;j=1,2,\cdots,m)$ 项的和，显然，其最终结果与它们相加的次序与方式无关。

类似地，对于两个收敛的级数 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$，可以同样写出所有诸如 $a_ib_j\ (i=1,2,\cdots;j=1,2,\cdots)$ 的项，将它们排列成无穷矩阵的形式，然后将所有这些项相加的结果定义为 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$ 的乘积。

由于级数运算一般不满足交换律和结合律，这就有一个排列的次序与方式的问题。尽管排列的次序与方式多种多样，但常用的、也是最具应用价值的方式是下面所示的"对角线"排列与"正方形"排列。

对角线排列：令

$$c_1=a_1b_1,$$$$c_2=a_1b_2+a_2b_1,$$$$c_n=\sum_{i+j=n+1}a_ib_j=a_1b_n+a_2b_{n-1}+\cdots+a_nb_1.$$

**定义 (Cauchy 乘积)** @36

称 $\sum\limits_{n=1}^{\infty}c_n=\sum\limits_{n=1}^{\infty}(a_1b_n+a_2b_{n-1}+\cdots+a_nb_1)$ 为级数 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$ 的 **Cauchy 乘积**。

正方形排列：令

$$d_1=a_1b_1,$$$$d_2=a_1b_2+a_2b_2+a_2b_1,$$$$d_n=a_1b_n+a_2b_n+\cdots+a_nb_n+a_nb_{n-1}+\cdots+a_nb_1,$$

则 $\sum\limits_{n=1}^{\infty}d_n$ 就是级数 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$ 按正方形排列所得的乘积。

**注 (正方形排列的乘积)** @37

对于正方形排列所得的乘积，只要 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$ 收敛，$\sum\limits_{n=1}^{\infty}d_n$ 总是收敛的，并成立

$$\sum_{n=1}^{\infty}d_n=\left(\sum_{n=1}^{\infty}a_n\right)\left(\sum_{n=1}^{\infty}b_n\right).$$

但是，仅有 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$ 的收敛性不足以保证 Cauchy 乘积 $\sum\limits_{n=1}^{\infty}c_n$ 的收敛性，下面就是一个例子。

**例 9.4.7** @37

设 $\sum\limits_{n=1}^{\infty}a_n=\sum\limits_{n=1}^{\infty}b_n=\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{\sqrt{n}}$，这两个级数都是收敛的（显然是条件收敛），它们的 Cauchy 乘积的一般项为

$$c_n=(-1)^{n+1}\sum_{i+j=n+1}\frac{1}{\sqrt{ij}},$$

注意上面 $c_n$ 的表达式中一共有 $n$ 项，在每一项中，$i+j=n+1$，因而

$$\sqrt{ij}\leqslant\frac{i+j}{2}=\frac{n+1}{2},$$

于是得到

$$|c_n|\geqslant n\cdot\frac{2}{n+1},$$

因此 $\{c_n\}$ 不是无穷小量，所以 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$ 的 Cauchy 乘积 $\sum\limits_{n=1}^{\infty}c_n$ 发散。

**定理 9.4.7** @37

如果级数 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$ 绝对收敛，则将 $a_ib_j\ (i=1,2,\cdots;j=1,2,\cdots)$ 按任意方式排列求和而成的级数也绝对收敛，且其和等于 $\left(\sum\limits_{n=1}^{\infty}a_n\right)\left(\sum\limits_{n=1}^{\infty}b_n\right)$。

**例 9.4.8** @38

利用 d'Alembert 判别法，可知对一切 $x\in\mathbf{R}$，级数

$$f(x)=\sum_{n=0}^{\infty}\frac{x^n}{n!}$$

是绝对收敛的。现考虑两个绝对收敛级数 $\sum\limits_{n=0}^{\infty}\dfrac{x^n}{n!}$ 与 $\sum\limits_{n=0}^{\infty}\dfrac{y^n}{n!}$ 的 Cauchy 乘积，由定理 9.4.7，

$$\left(\sum_{n=0}^{\infty}\frac{x^n}{n!}\right)\left(\sum_{n=0}^{\infty}\frac{y^n}{n!}\right)=\sum_{n=0}^{\infty}\left(\sum_{k=0}^{n}\frac{x^ky^{n-k}}{k!\,(n-k)!}\right)=\sum_{n=0}^{\infty}\left(\sum_{k=0}^{n}\frac{\mathrm{C}_n^kx^ky^{n-k}}{n!}\right)=\sum_{n=0}^{\infty}\frac{(x+y)^n}{n!},$$

也就是成立

$$f(x+y)=f(x)\cdot f(y).$$

在第 10 章，我们将知道函数 $f(x)$ 就是指数函数 $\mathrm{e}^x$，因而上式就是熟知的指数函数的加法定理。

#### 习题（p38–39）

**习题 1** @38

讨论下列级数的敛散性（包括条件收敛与绝对收敛）：

(1) $1-\dfrac{1}{2!}+\dfrac{1}{3}-\dfrac{1}{4!}+\dfrac{1}{5}+\cdots$；

(2) $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n+x}\quad(x\neq-n)$；

(3) $\sum\limits_{n=1}^{\infty}(-1)^{n+1}\sin\dfrac{x}{n}$；

(4) $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{\sqrt[n]{n}}$；

(5) $\sum\limits_{n=2}^{\infty}(-1)^n\dfrac{\ln^2 n}{n}$；

(6) $\sum\limits_{n=1}^{\infty}\dfrac{1}{\sqrt{n}}\cos\dfrac{n\pi}{3}$；

(7) $\sum\limits_{n=1}^{\infty}(-1)^{n+1}\dfrac{4^n\sin^{2n}x}{n}$；

(8) $\sum\limits_{n=1}^{\infty}\dfrac{\sin(n+1)x\cos(n-1)x}{n^p}$；

(9) $\sum\limits_{n=1}^{\infty}(-1)^{n+1}\dfrac{n^2}{2^n}x^n$；

(10) $\sum\limits_{n=1}^{\infty}(-1)^{n+1}\dfrac{\ln\left(2+\dfrac{1}{n}\right)}{\sqrt{(3n-2)(3n+2)}}$；

(11) $\sum\limits_{n=2}^{\infty}\dfrac{x^n}{n^p\ln^q n}$；

(12) $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n}\cdot\dfrac{a}{1+a^n}\quad(a>0)$。

**习题 2** @38

利用 Cauchy 收敛原理证明下列级数发散：

(1) $1+\dfrac{1}{2}-\dfrac{1}{3}+\dfrac{1}{4}+\dfrac{1}{5}-\dfrac{1}{6}+\dfrac{1}{7}+\dfrac{1}{8}-\dfrac{1}{9}+\cdots$；

(2) $1-\dfrac{1}{2}+\dfrac{1}{3}+\dfrac{1}{4}-\dfrac{1}{5}+\dfrac{1}{6}+\dfrac{1}{7}-\dfrac{1}{8}+\dfrac{1}{9}+\cdots$。

**习题 3** @39

设正项级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛，$\{|x_n|\}$ 单调减少，利用 Cauchy 收敛原理证明：

$$\lim_{n\to\infty}nx_n=0.$$

**习题 4** @39

若对任意 $\varepsilon>0$ 和任意正整数 $p$，存在 $N(\varepsilon,p)$，使得

$$\left|x_{n+1}+x_{n+2}+\cdots+x_{n+p}\right|<\varepsilon$$

对一切 $n>N$ 成立，问级数 $\sum\limits_{n=1}^{\infty}x_n$ 是否收敛？

**习题 5** @39

若级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛，$\lim\limits_{n\to\infty}\dfrac{x_n}{y_n}=1$，问级数 $\sum\limits_{n=1}^{\infty}y_n$ 是否收敛？

**习题 6** @39

设 $x_n\geqslant 0$，$\lim\limits_{n\to\infty}x_n=0$，问交错级数 $\sum\limits_{n=1}^{\infty}(-1)^{n+1}x_n$ 是否收敛？

**习题 7** @39

设正项数列 $\{x_n\}$ 单调减少，且级数 $\sum\limits_{n=1}^{\infty}(-1)^nx_n$ 发散。问级数 $\sum\limits_{n=1}^{\infty}\left(\dfrac{1}{1+x_n}\right)^n$ 是否收敛？并说明理由。

**习题 8** @39

设级数 $\sum\limits_{n=1}^{\infty}\dfrac{x_n}{n^{\alpha_0}}$ 收敛，则当 $\alpha>\alpha_0$ 时，级数 $\sum\limits_{n=1}^{\infty}\dfrac{x_n}{n^\alpha}$ 也收敛。

**习题 9** @39

若 $\{nx_n\}$ 收敛，$\sum\limits_{n=2}^{\infty}n(x_n-x_{n-1})$ 收敛，则级数 $\sum\limits_{n=1}^{\infty}x_n$ 收敛。

**习题 10** @39

若 $\sum\limits_{n=2}^{\infty}(x_n-x_{n-1})$ 绝对收敛，$\sum\limits_{n=1}^{\infty}y_n$ 收敛，则级数 $\sum\limits_{n=1}^{\infty}x_ny_n$ 收敛。

**习题 11** @39

设 $f(x)$ 在 $[-1,1]$ 上具有二阶连续导数，且 $\lim\limits_{x\to 0}\dfrac{f(x)}{x}=0$。证明级数 $\sum\limits_{n=1}^{\infty}f\left(\dfrac{1}{n}\right)$ 绝对收敛。

**习题 12** @39

已知任意项级数 $\sum\limits_{n=1}^{\infty}x_n$ 发散，证明级数 $\sum\limits_{n=1}^{\infty}\left(1+\dfrac{1}{n}\right)x_n$ 也发散。

**习题 13** @39

设 $x_n>0$，$\lim\limits_{n\to\infty}n\left(\dfrac{x_n}{x_{n+1}}-1\right)>0$，证明：交错级数 $\sum\limits_{n=1}^{\infty}(-1)^{n+1}x_n$ 收敛。

**习题 14** @39

利用

$$1+\frac{1}{2}+\frac{1}{3}+\cdots+\frac{1}{n}-\ln n\to\gamma\quad(n\to\infty),$$

其中 $\gamma$ 是 Euler 常数（见例 2.4.8），求下述 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n}$ 的更序级数的和：

$$1+\frac{1}{3}-\frac{1}{2}+\frac{1}{5}+\frac{1}{7}-\frac{1}{4}+\frac{1}{9}+\frac{1}{11}-\frac{1}{6}+\cdots.$$

**习题 15** @39

利用级数的 Cauchy 乘积证明：

(1) $\left(\sum\limits_{n=0}^{\infty}\dfrac{1}{n!}\right)\cdot\left(\sum\limits_{n=0}^{\infty}\dfrac{(-1)^n}{n!}\right)=1$；

(2) $\left(\sum\limits_{n=0}^{\infty}q^n\right)\left(\sum\limits_{n=0}^{\infty}q^n\right)=\sum\limits_{n=0}^{\infty}(n+1)q^n=\dfrac{1}{(1-q)^2}\quad(|q|<1)$。

### 9.5 无穷乘积（p40–48）

#### 无穷乘积的定义

设 $p_1,p_2,\cdots,p_n,\cdots\ (p_n\neq 0)$ 是无穷可列个实数，我们称它们的“积”

$$p_1\cdot p_2\cdot\cdots\cdot p_n\cdot\cdots$$

为**无穷乘积**，记为 $\prod\limits_{n=1}^{\infty}p_n$，其中 $p_n$ 称为无穷乘积的**通项**或**一般项**。

与级数相类似，需要对上述的无穷乘积给出合理的定义。为此构作无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ 的“部分积数列” $\{P_n\}$：

$$P_1=p_1,\quad P_2=p_1\cdot p_2,\quad P_3=p_1\cdot p_2\cdot p_3,\quad\cdots,\quad P_n=p_1\cdot p_2\cdot\cdots\cdot p_n=\prod_{k=1}^{n}p_k,\quad\cdots$$

**定义 9.5.1** @40

如果部分积数列 $\{P_n\}$ 收敛于一个非零的有限数 $P$，则称无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ **收敛**，且称 $P$ 为它的积，记为

$$\prod_{n=1}^{\infty}p_n=P.$$

如果 $\{P_n\}$ 发散或 $\{P_n\}$ 收敛于 $0$，则称无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ **发散**。

注意，当 $\lim\limits_{n\to\infty}P_n=0$ 时，我们称无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ **发散于 $0$**，而不是收敛于 $0$。在学习了无穷乘积收敛的充分必要条件后将会知道，它使无穷乘积的敛散性与级数的敛散性统一起来。

**定理 9.5.1** @40

如果无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ 收敛，则

(1) $\lim\limits_{n\to\infty}p_n=1$；

(2) $\lim\limits_{m\to\infty}\prod\limits_{n=m+1}^{\infty}p_n=1$。

**注 (通项趋于 1 的必要条件)** @41

为方便起见，我们常把 $p_n$ 记为 $1+a_n$，则定理 9.5.1 的 (1) 又可表述为：如果无穷乘积 $\prod\limits_{n=1}^{\infty}(1+a_n)$ 收敛，则 $\lim\limits_{n\to\infty}a_n=0$。

定理 9.5.1 的 (1) 可类比于级数收敛的必要条件：通项趋于 $0$。作为无穷乘积收敛的必要条件，它可以用于判断某些无穷乘积的发散。例如，设

$$p_n=\frac{n}{2n+1},\quad q_n=\frac{2n}{n+1},\quad r_{2n}=\frac{n}{2n+1},\quad r_{2n-1}=\frac{2n}{n+1},$$

则无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$，$\prod\limits_{n=1}^{\infty}q_n$，$\prod\limits_{n=1}^{\infty}r_n$ 都是发散的。请读者自己判断一下这些无穷乘积的发散规律。

**例 9.5.1** @41

设 $p_n=1-\dfrac{1}{n+1}\ (n=1,2,\cdots)$，则部分积

$$P_n=\prod_{k=1}^{n}\left(1-\frac{1}{k+1}\right)=\prod_{k=1}^{n}\frac{k}{k+1}=\frac{1}{2}\cdot\frac{2}{3}\cdot\frac{3}{4}\cdot\cdots\cdot\frac{n}{n+1}=\frac{1}{n+1},$$

由 $\lim\limits_{n\to\infty}P_n=0$，可知无穷乘积 $\prod\limits_{n=1}^{\infty}\left(1-\dfrac{1}{n+1}\right)$ 发散于 $0$。

**例 9.5.2** @41

设 $p_n=1-\dfrac{1}{(2n)^2}$，$n=1,2,\cdots$，则部分积

$$P_n=\prod_{k=1}^{n}\left(1-\frac{1}{(2k)^2}\right)=\prod_{k=1}^{n}\frac{(2k-1)(2k+1)}{2k\cdot 2k}$$

$$=\frac{1\cdot 3\cdot 3\cdot 5\cdot 5\cdot 7\cdot\cdots\cdot(2n-1)(2n+1)}{2\cdot 2\cdot 4\cdot 4\cdot 6\cdot 6\cdot\cdots\cdot(2n)(2n)}=\frac{\left[(2n-1)!!\right]^2}{\left[(2n)!!\right]^2}\cdot(2n+1).$$

为了判断部分积数列 $\{P_n\}$ 的敛散性，我们考虑积分

$$I_n=\int_0^{\frac{\pi}{2}}\sin^n x\,\mathrm{d}x,$$

由例 7.3.8，我们知道

$$I_{2n}=\frac{(2n-1)!!}{(2n)!!}\cdot\frac{\pi}{2},\quad I_{2n+1}=\frac{(2n)!!}{(2n+1)!!},$$

因此

$$\frac{\pi}{2}P_n=\frac{I_{2n}}{I_{2n+1}}.$$

由于 $I_{2n+1}<I_{2n}<I_{2n-1}$，可得

$$1<\frac{I_{2n}}{I_{2n+1}}<\frac{I_{2n-1}}{I_{2n+1}}.$$

因为 $\lim\limits_{n\to\infty}\dfrac{I_{2n-1}}{I_{2n+1}}=\lim\limits_{n\to\infty}\dfrac{2n+1}{2n}=1$，由数列极限的夹逼性，

$$\lim_{n\to\infty}P_n=\lim_{n\to\infty}\left(\frac{2}{\pi}\cdot\frac{I_{2n}}{I_{2n+1}}\right)=\frac{2}{\pi},$$

于是得到无穷乘积 $\prod\limits_{n=1}^{\infty}\left(1-\dfrac{1}{(2n)^2}\right)$ 收敛，并且

$$\prod_{n=1}^{\infty}\left(1-\frac{1}{(2n)^2}\right)=\frac{2}{\pi}.$$

将上式换一个形式表示，就得到著名的 **Wallis 公式**

$$\frac{\pi}{2}=\frac{2}{1}\cdot\frac{2}{3}\cdot\frac{4}{3}\cdot\frac{4}{5}\cdot\frac{6}{5}\cdot\frac{6}{7}\cdot\cdots\cdot\frac{2n}{2n-1}\cdot\frac{2n}{2n+1}\cdot\cdots.$$

**例 9.5.3** @42

设 $p_n=\cos\dfrac{x}{2^n}$，$n=1,2,\cdots$，应用三角函数的倍角公式，有

$$\sin x=2\cos\frac{x}{2}\cdot\sin\frac{x}{2}=2^2\cos\frac{x}{2}\cdot\cos\frac{x}{2^2}\cdot\sin\frac{x}{2^2}$$

$$=\cdots=2^n\cos\frac{x}{2}\cdot\cos\frac{x}{2^2}\cdot\cdots\cdot\cos\frac{x}{2^n}\cdot\sin\frac{x}{2^n},$$

可知当 $0<x<\pi$ 时，部分积

$$P_n=\prod_{k=1}^{n}\cos\frac{x}{2^k}=\frac{\sin x}{2^n\sin\dfrac{x}{2^n}},$$

所以

$$\lim_{n\to\infty}P_n=\lim_{n\to\infty}\frac{\sin x}{2^n\sin\dfrac{x}{2^n}}=\frac{\sin x}{x},$$

即

$$\prod_{n=1}^{\infty}\cos\frac{x}{2^n}=\frac{\sin x}{x}.$$

令 $x=\dfrac{\pi}{2}$，就得到 **Viète 公式**

$$\frac{2}{\pi}=\cos\frac{\pi}{4}\cdot\cos\frac{\pi}{8}\cdot\cdots\cdot\cos\frac{\pi}{2^n}\cdot\cdots.$$

在历史上 Viète 公式与 Wallis 公式都曾经用来计算 $\pi$ 的近似值。

#### 无穷乘积与无穷级数

定理 9.5.1 告诉我们，无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ 收敛的必要条件是 $\lim\limits_{n\to\infty}p_n=1$，因此必定存在正整数 $N$，当 $n>N$ 时成立 $p_n>0$。由于无穷乘积的敛散性与它的前 $N$ 项非零因子无关，所以在讨论无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ 的敛散性问题时，我们都假定 $p_n>0$。

**定理 9.5.2** @43

无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ 收敛的充分必要条件是级数 $\sum\limits_{n=1}^{\infty}\ln p_n$ 收敛。

**推论 9.5.1** @43

设 $a_n>0$（或 $a_n<0$），则无穷乘积 $\prod\limits_{n=1}^{\infty}(1+a_n)$ 收敛的充分必要条件是级数 $\sum\limits_{n=1}^{\infty}a_n$ 收敛。

由推论 1，立刻可以得到例 9.5.1，例 9.5.2 和例 9.5.3 中关于无穷乘积收敛与发散的结论。

如果 $\{a_n\}$ 不保持定号，则 $\sum\limits_{n=1}^{\infty}a_n$ 的收敛性并不能保证无穷乘积 $\prod\limits_{n=1}^{\infty}(1+a_n)$ 的收敛性。事实上，我们有下述进一步的结果：

**推论 9.5.2** @43

设级数 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，则无穷乘积 $\prod\limits_{n=1}^{\infty}(1+a_n)$ 收敛的充分必要条件是级数 $\sum\limits_{n=1}^{\infty}a_n^2$ 收敛。

**例 9.5.4** @44

讨论 $\prod\limits_{n=1}^{\infty}\left(1+\dfrac{(-1)^{n+1}}{n^x}\right)$ 的敛散性。

**解** 由无穷乘积收敛的必要条件，可知当 $x\leqslant 0$ 时，$\prod\limits_{n=1}^{\infty}\left(1+\dfrac{(-1)^{n+1}}{n^x}\right)$ 是发散的。

当 $x>0$，$\sum\limits_{n=1}^{\infty}a_n=\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n^x}$ 收敛，而 $\sum\limits_{n=1}^{\infty}a_n^2=\sum\limits_{n=1}^{\infty}\dfrac{1}{n^{2x}}$ 在 $0<x\leqslant\dfrac{1}{2}$ 时发散，在 $x>\dfrac{1}{2}$ 时收敛，于是由推论 2，得到：

当 $x>\dfrac{1}{2}$ 时，$\prod\limits_{n=1}^{\infty}\left(1+\dfrac{(-1)^{n+1}}{n^x}\right)$ 收敛；当 $x\leqslant\dfrac{1}{2}$ 时，$\prod\limits_{n=1}^{\infty}\left(1+\dfrac{(-1)^{n+1}}{n^x}\right)$ 发散。

**注 (推论 2 的叙述不能改动)** @44

从定理 9.5.2 推论 2 的证明中可以看出，若 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，而 $\sum\limits_{n=1}^{\infty}a_n^2=+\infty$，则无穷乘积 $\prod\limits_{n=1}^{\infty}(1+a_n)$ 必定发散于 $0$，这一点留给读者证明。

特别需要注意的是，推论 2 的叙述不能改为“$\prod\limits_{n=1}^{\infty}(1+a_n)$ 收敛的充分必要条件是 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}a_n^2$ 收敛”。事实上，我们有这样的例子，$\prod\limits_{n=1}^{\infty}(1+a_n)$ 是收敛的，但 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}a_n^2$ 却都是发散的（见习题 7）。

**定义 9.5.2** @44

当级数 $\sum\limits_{n=1}^{\infty}\ln p_n$ 绝对收敛时，称无穷乘积 $\prod\limits_{n=1}^{\infty}p_n$ **绝对收敛**。

显然，绝对收敛的无穷乘积必定收敛。

由于绝对收敛级数具有可交换性，可知绝对收敛的无穷乘积具有可交换性，而收敛但非绝对收敛的无穷乘积不一定具有可交换性。

**定理 9.5.3** @44

设 $a_n>-1$，$n=1,2,\cdots$，则下述三命题等价：

(1) 无穷乘积 $\prod\limits_{n=1}^{\infty}(1+a_n)$ 绝对收敛；

(2) 无穷乘积 $\prod\limits_{n=1}^{\infty}(1+|a_n|)$ 收敛；

(3) 级数 $\sum\limits_{n=1}^{\infty}|a_n|$ 收敛。

**注 (例 9.5.4 的绝对收敛性)** @45

由定理 9.5.3，例 9.5.4 中的无穷乘积 $\prod\limits_{n=1}^{\infty}\left(1+\dfrac{(-1)^{n+1}}{n^x}\right)$ 在 $x>1$ 时绝对收敛，在 $\dfrac{1}{2}<x\leqslant 1$ 时非绝对收敛。

**例 9.5.5** @45

证明 Stirling 公式：

$$n!\sim\sqrt{2\pi n}\,n^{n+\frac{1}{2}}e^{-n}\quad(n\to\infty).$$

**例 9.5.6** @45

求极限 $\lim\limits_{n\to\infty}\dfrac{n}{\sqrt[n]{n!}}$。

**解** 由

$$\lim_{n\to\infty}\frac{n!}{\sqrt{2\pi n}\,n^{n+\frac{1}{2}}e^{-n}}=1,$$

易知

$$\lim_{n\to\infty}\frac{\sqrt[n]{n!}}{\sqrt[n]{\sqrt{2\pi n}\,n^{n+\frac{1}{2}}e^{-n}}}=\lim_{n\to\infty}\sqrt[n]{\frac{n!}{\sqrt{2\pi n}\,n^{n+\frac{1}{2}}e^{-n}}}=1.$$

于是利用等价无穷大量代换的方法得

$$\lim_{n\to\infty}\frac{n}{\sqrt[n]{n!}}=\lim_{n\to\infty}\frac{n}{\sqrt[n]{\sqrt{2\pi n}\,n^{n+\frac{1}{2}}e^{-n}}}=e.$$

**例 9.5.7** @46

最后，我们应用无穷乘积的性质来推导正弦函数 $\sin x$ 的无穷乘积的展开式。证明：

$$\sin x=x\prod_{n=1}^{\infty}\left(1-\frac{x^2}{n^2\pi^2}\right).$$

#### 习题（p47–48）

**习题 1** @47

讨论下列无穷乘积的敛散性：

(1) $\prod\limits_{n=1}^{\infty}\dfrac{n^2}{n^2+1}$；

(2) $\prod\limits_{n=2}^{\infty}\sqrt{\dfrac{n+1}{n-1}}$；

(3) $\prod\limits_{n=3}^{\infty}\cos\dfrac{\pi}{n}$；

(4) $\prod\limits_{n=1}^{\infty}n\sin\dfrac{1}{n}$；

(5) $\prod\limits_{n=1}^{\infty}e^{\frac{1}{n^2}}$；

(6) $\prod\limits_{n=1}^{\infty}\left(1-\dfrac{x^2}{n^2\pi^2}\right)$；

(7) $\prod\limits_{n=1}^{\infty}\left(1+\dfrac{x^n}{2^n}\right)$；

(8) $\prod\limits_{n=1}^{\infty}\sqrt[n]{1+\dfrac{1}{n}}$；

(9) $\prod\limits_{n=1}^{\infty}\left[\left(1+\dfrac{x}{n}\right)e^{-\frac{x}{n}}\right]$；

(10) $\prod\limits_{n=1}^{\infty}\left[\left(1+\dfrac{1}{n^p}\right)\cos\dfrac{\pi}{n^q}\right]\quad(p,q>0)$。

**习题 2** @47

计算下列无穷乘积的值：

(1) $\prod\limits_{n=2}^{\infty}\left(1-\dfrac{1}{n^2}\right)$；

(2) $\prod\limits_{n=2}^{\infty}\left(1-\dfrac{2}{n(n+1)}\right)$；

(3) $\prod\limits_{n=2}^{\infty}\dfrac{n^3-1}{n^3+1}$。

**习题 3** @47

设 $0<x_n<\dfrac{\pi}{2}$，$\sum\limits_{n=1}^{\infty}x_n^2$ 收敛，则 $\prod\limits_{n=1}^{\infty}\cos x_n$ 收敛。

**习题 4** @47

设 $|a_n|<\dfrac{\pi}{4}$，$\sum\limits_{n=1}^{\infty}|a_n|$ 收敛，则 $\prod\limits_{n=1}^{\infty}\tan\left(\dfrac{\pi}{4}+a_n\right)$ 绝对收敛。

**习题 5** @47

证明：

(1) $\lim\limits_{n\to\infty}\dfrac{1\cdot 3\cdot 5\cdot\cdots\cdot(2n-1)}{2\cdot 4\cdot 6\cdot\cdots\cdot(2n)}=0$；

(2) $\lim\limits_{n\to\infty}\dfrac{\beta(\beta+1)(\beta+2)\cdot\cdots\cdot(\beta+n)}{\alpha(\alpha+1)(\alpha+2)\cdot\cdots\cdot(\alpha+n)}=0\quad(0<\beta<\alpha)$。

**习题 6** @48

设 $|q|<1$，证明：

$$\prod_{n=1}^{\infty}(1+q^n)=1\Big/\prod_{n=1}^{\infty}\left(1-q^{2n-1}\right).$$

**习题 7** @48

设 $a_{2n-1}=-\dfrac{1}{\sqrt{n}}$，$a_{2n}=\dfrac{1}{\sqrt{n}}+\dfrac{1}{n}\left(1+\dfrac{1}{\sqrt{n}}\right)$，证明级数 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}a_n^2$ 都发散，但无穷乘积 $\prod\limits_{n=2}^{\infty}(1+a_n)$ 收敛。

## 第10章 函数项级数

### 10.1 函数项级数的一致收敛性（p49–60）

**注 (函数项级数)** @49

现在我们将级数的概念从数推广到函数上去。

设 $u_n(x)\ (n=1,2,3,\cdots)$ 是具有公共定义域 $E$ 的一列函数，我们将这无穷个函数的“和”

$$u_1(x)+u_2(x)+\cdots+u_n(x)+\cdots$$

称为**函数项级数**，记为 $\sum\limits_{n=1}^{\infty}u_n(x)$。

函数项级数的收敛性可以借助数项级数来得到。

**定义 10.1.1 (点态收敛)** @49

设 $u_n(x)\ (n=1,2,3,\cdots)$ 在 $E$ 上定义。对于任意固定的 $x_0\in E$，若数项级数 $\sum\limits_{n=1}^{\infty}u_n(x_0)$ 收敛，则称函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在点 $x_0$ **收敛**，或称 $x_0$ 是 $\sum\limits_{n=1}^{\infty}u_n(x)$ 的**收敛点**。

函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 的收敛点全体所构成的集合称为 $\sum\limits_{n=1}^{\infty}u_n(x)$ 的**收敛域**。

设 $\sum\limits_{n=1}^{\infty}u_n(x)$ 的收敛域为 $D\subset E$，则 $\sum\limits_{n=1}^{\infty}u_n(x)$ 就定义了集合 $D$ 上的一个函数

$$S(x)=\sum_{n=1}^{\infty}u_n(x),\quad x\in D.$$

$S(x)$ 称为 $\sum\limits_{n=1}^{\infty}u_n(x)$ 的**和函数**。由于这是通过逐点定义的方式得到的，因此称 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $D$ 上**点态收敛**于 $S(x)$。

**例 10.1.1 (收敛域与和函数)** @49

利用我们目前所掌握的知识（如级数收敛的 Cauchy 判别法，d'Alembert 判别法等）和定义 10.1.1，可知下述结论：

$\sum\limits_{n=1}^{\infty}x^n$ 的收敛域为 $(-1,1)$，和函数为 $S(x)=\dfrac{x}{1-x}$；

$\sum\limits_{n=1}^{\infty}\dfrac{x^n}{n}$ 的收敛域为 $[-1,1)$；

$\sum\limits_{n=1}^{\infty}\dfrac{x^n}{n^2}$ 的收敛域为 $[-1,1]$；

$\sum\limits_{n=1}^{\infty}\dfrac{x^n}{n!}$ 的收敛域为 $\mathbf{R}=(-\infty,+\infty)$；

$\sum\limits_{n=1}^{\infty}(n!)x^n$ 的收敛域为单点集 $\{0\}$；

$\sum\limits_{n=1}^{\infty}\mathrm{e}^{-nx}$ 的收敛域为 $(0,+\infty)$，和函数为 $S(x)=\dfrac{1}{\mathrm{e}^x-1}$。

**注 (部分和函数与函数序列)** @50

给定一个函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$，可以作出它的**部分和函数**

$$S_n(x)=\sum_{k=1}^{n}u_k(x),\quad x\in E;$$

显然，使 $\{S_n(x)\}$ 收敛的 $x$ 全体正是集合 $D$。因此在 $D$ 上，$\sum\limits_{n=1}^{\infty}u_n(x)$ 的和函数 $S(x)$ 就是其部分和函数序列 $\{S_n(x)\}$ 的极限，即有

$$S(x)=\lim_{n\to\infty}S_n(x)=\lim_{n\to\infty}\sum_{k=1}^{n}u_k(x),\quad x\in D.$$

反过来，若给定一个函数序列 $\{S_n(x)\}\ (x\in E)$，只要令

$$\begin{cases}u_1(x)=S_1(x),\\ u_{n+1}(x)=S_{n+1}(x)-S_n(x) & (n=1,2,\cdots),\end{cases}$$

也可得到相应的函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$，它的部分和函数序列就是 $\{S_n(x)\}$。

所以，函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 与函数序列 $\{S_n(x)\}$ 的收敛性在本质上完全是一回事。为方便起见，今后我们将经常通过讨论函数序列来研究函数项级数的性质。

**注 (基本问题)** @50

若有限个函数 $u_1(x),u_2(x),\cdots,u_n(x)$ 在 $D$ 上定义且具有某种分析性质，如连续性、可导性和 Riemann 可积性（以下就称可积性）等，则它们的和函数

$$u_1(x)+u_2(x)+\cdots+u_n(x)$$

在 $D$ 上仍保持同样的分析性质，且其和函数的极限（或导数、积分）可以通过对每个函数分别求极限（或导数、积分）后再求和来得到，即成立

$$\lim_{x\to x_0}\left[u_1(x)+u_2(x)+\cdots+u_n(x)\right]=\lim_{x\to x_0}u_1(x)+\lim_{x\to x_0}u_2(x)+\cdots+\lim_{x\to x_0}u_n(x);$$

$$\frac{\mathrm{d}}{\mathrm{d}x}\left[u_1(x)+u_2(x)+\cdots+u_n(x)\right]=\frac{\mathrm{d}}{\mathrm{d}x}u_1(x)+\frac{\mathrm{d}}{\mathrm{d}x}u_2(x)+\cdots+\frac{\mathrm{d}}{\mathrm{d}x}u_n(x);$$

$$\int_a^b\left[u_1(x)+u_2(x)+\cdots+u_n(x)\right]\mathrm{d}x=\int_a^b u_1(x)\,\mathrm{d}x+\int_a^b u_2(x)\,\mathrm{d}x+\cdots+\int_a^b u_n(x)\,\mathrm{d}x.$$

这些性质给我们带来了很大的方便。

在研究函数项级数时，我们面对的是无限个 $u_n(x)\ (n=1,2,3,\cdots)$，它们的和函数 $S(x)$ 大多是不可知的，也就是说，我们只能借助 $u_n(x)$ 的分析性质来间接地获得 $S(x)$ 的分析性质。那么很自然地，我们希望在一定条件下，上述运算法则可以推广到无限个函数求和的情况。

这个问题是函数项级数（或函数序列）研究中的基本问题，其实质是极限（或求导、求积分）运算与无限求和运算在什么条件下可以交换次序（由于求导和可积均可看作特殊的极限运算，因此更一般地，可将其统一视为两种极限运算的交换次序）。下面我们将会看到，仅要求 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $D$ 上点态收敛是不够的。

**注 (逐项求极限)** @51

将性质 (a) 推广到无限个函数的情况，是指当 $u_n(x)$ 在 $D$ 上连续时，和函数 $S(x)=\sum\limits_{n=1}^{\infty}u_n(x)$ 也在 $D$ 上连续，并且成立

$$\lim_{x\to x_0}\sum_{n=1}^{\infty}u_n(x)=\sum_{n=1}^{\infty}\lim_{x\to x_0}u_n(x),$$

即极限运算与无限求和运算可以交换次序（也称函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 可以**逐项求极限**）。

对于函数序列 $\{S_n(x)\}$ 而言，相应的结论是极限函数 $S(x)=\lim\limits_{n\to\infty}S_n(x)$ 也在 $D$ 上连续，并且成立

$$\lim_{x\to x_0}\lim_{n\to\infty}S_n(x)=\lim_{n\to\infty}\lim_{x\to x_0}S_n(x),$$

即两种极限运算可以交换次序。

下面的例子说明，在点态收敛的情况下，上述性质不一定成立。

**例 10.1.2 (连续性的破坏)** @51

设 $S_n(x)=x^n$，则 $\{S_n(x)\}$ 在区间 $(-1,1]$ 上收敛，极限函数为

$$S(x)=\lim_{n\to\infty}S_n(x)=\begin{cases}0, & -1<x<1,\\ 1, & x=1.\end{cases}$$

虽然对一切 $n$，$S_n(x)$ 在 $(-1,1]$ 上连续（也是可导的），但极限函数 $S(x)$ 在 $x=1$ 不连续（当然更谈不上在 $x=1$ 可导）。

**注 (逐项求导)** @51

将性质 (b) 推广到无限个函数的情况，是指当 $u_n(x)$ 在 $D$ 上可导时，和函数 $S(x)=\sum\limits_{n=1}^{\infty}u_n(x)$ 也在 $D$ 上可导，并且成立

$$\frac{\mathrm{d}}{\mathrm{d}x}\sum_{n=1}^{\infty}u_n(x)=\sum_{n=1}^{\infty}\frac{\mathrm{d}}{\mathrm{d}x}u_n(x),$$

即求导运算与无限求和运算可以交换次序（也称函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 可以**逐项求导**）。

对于函数序列 $\{S_n(x)\}$ 而言，相应的结论是极限函数 $S(x)=\lim\limits_{n\to\infty}S_n(x)$ 也在 $D$ 上可导，并且成立

$$\frac{\mathrm{d}}{\mathrm{d}x}\lim_{n\to\infty}S_n(x)=\lim_{n\to\infty}\frac{\mathrm{d}}{\mathrm{d}x}S_n(x),$$

即求导运算与极限运算可以交换次序。

例 10.1.2 已说明在点态收敛情况下，和函数（或极限函数）可能不可导；下面将看到，即使和函数（或极限函数）可导，上述两等式也不一定成立。

**例 10.1.3 (导函数不收敛)** @52

设 $S_n(x)=\dfrac{\sin nx}{\sqrt{n}}$，则 $\{S_n(x)\}$ 在 $(-\infty,+\infty)$ 上收敛，极限函数为 $S(x)=0$，从而导函数 $S'(x)=0$。

由于

$$S_n'(x)=\sqrt{n}\cos nx,$$

因此 $S_n(x)$ 的导函数所构成的序列 $\{S_n'(x)\}$ 并不收敛于 $S'(x)$（例如当 $x=0$，$S_n'(0)=\sqrt{n}\to+\infty$）。

**注 (逐项求积分)** @52

将性质 (c) 推广到无限个函数的情况，是指当 $u_n(x)$ 在闭区间 $[a,b]\subset D$ 上可积时，和函数 $S(x)=\sum\limits_{n=1}^{\infty}u_n(x)$ 也在 $[a,b]$ 上可积，并且成立

$$\int_a^b\sum_{n=1}^{\infty}u_n(x)\,\mathrm{d}x=\sum_{n=1}^{\infty}\int_a^b u_n(x)\,\mathrm{d}x,$$

即求积分运算与无限求和运算可以交换次序（也称函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 可以**逐项求积分**）。

对于函数序列 $\{S_n(x)\}$ 而言，相应的结论是极限函数 $S(x)=\lim\limits_{n\to\infty}S_n(x)$ 也在区间 $[a,b]$ 上可积，并且成立

$$\int_a^b\lim_{n\to\infty}S_n(x)\,\mathrm{d}x=\lim_{n\to\infty}\int_a^b S_n(x)\,\mathrm{d}x,$$

即求积分运算与极限运算可以交换次序。

但例 10.1.4 和例 10.1.5 将说明，在点态收敛情况下，和函数（或极限函数）可能不可积；即使可积，上述两等式也不一定成立。

**例 10.1.4 (Dirichlet 函数)** @52

设

$$S_n(x)=\begin{cases}1, & \text{当 }x\cdot n!\text{ 为整数},\\ 0, & \text{当 }x\text{ 为其他值},\end{cases}\qquad x\in[0,1].$$

显然，对每一个 $n\in\mathbf{N}^+$，$S_n(x)$ 在 $[0,1]$ 上有界，至多只有有限个不连续点，因而是可积的。

但是，当 $x$ 是无理数时，对一切 $n$，$S_n(x)=0$，因此 $S(x)=\lim\limits_{n\to\infty}S_n(x)=0$；当 $x$ 是有理数 $\dfrac{q}{p}\ (p\in\mathbf{N}^+,q\in\mathbf{N},q\leqslant p)$ 时，对于 $n\geqslant p$，$S_n(x)=1$，因此 $S(x)=\lim\limits_{n\to\infty}S_n(x)=1$。所以，$\{S_n(x)\}$ 的极限函数 $S(x)$ 就是熟知的 Dirichlet 函数，它在 $[0,1]$ 上是不可积的。

**例 10.1.5 (积分不能交换)** @53

设 $S_n(x)=nx(1-x^2)^n$，则 $\{S_n(x)\}$ 在区间 $[0,1]$ 上收敛于极限函数 $S(x)=0$。显然对任意 $n$，$S_n(x)$ 与 $S(x)$ 都在 $[0,1]$ 上可积，但是

$$\int_0^1 S_n(x)\,\mathrm{d}x=\int_0^1 nx(1-x^2)^n\,\mathrm{d}x=-\frac{n}{2}\int_0^1(1-x^2)^n\,\mathrm{d}(1-x^2)=\frac{n}{2(n+1)}\to\frac{1}{2}\neq\int_0^1 S(x)\,\mathrm{d}x\quad(n\to\infty).$$

这些例子说明，为了解决这类交换运算次序问题，需要引进比“点态收敛”要求更强的新的收敛概念。

**定义 10.1.2 (一致收敛)** @53

设 $\{S_n(x)\}\ (x\in D)$ 是一函数序列，若对任意给定的 $\varepsilon>0$，存在仅与 $\varepsilon$ 有关的正整数 $N(\varepsilon)$，当 $n>N(\varepsilon)$ 时，

$$\left|S_n(x)-S(x)\right|<\varepsilon$$

对一切 $x\in D$ 成立，则称 $\{S_n(x)\}$ 在 $D$ 上**一致收敛**于 $S(x)$，记为 $S_n(x)\rightrightarrows S(x)$。

若函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)\ (x\in D)$ 的部分和函数序列 $\{S_n(x)\}$，其中 $S_n(x)=\sum\limits_{k=1}^{n}u_k(x)$，在 $D$ 上一致收敛于 $S(x)$，则我们称 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $D$ 上**一致收敛**于 $S(x)$。

采用符号表述的话，就是“$S_n(x)\rightrightarrows S(x)$”$\iff\forall\varepsilon>0,\exists N,\forall n>N,\forall x\in D$：

$$\left|S_n(x)-S(x)\right|<\varepsilon;$$

和“$\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $D$ 上一致收敛于 $S(x)$”$\iff\forall\varepsilon>0,\exists N,\forall n>N,\forall x\in D$：

$$\left|\sum_{k=1}^{n}u_k(x)-S(x)\right|=\left|S_n(x)-S(x)\right|<\varepsilon.$$

一致收敛性的几何描述是：对任意给定的 $\varepsilon>0$，存在 $N=N(\varepsilon)$，当 $n>N(\varepsilon)$ 时，函数 $y=S_n(x)\ (x\in D)$ 的图像都落在带状区域

$$\left\{(x,y)\mid x\in D,\ S(x)-\varepsilon<y<S(x)+\varepsilon\right\}$$

之中。

从定义 10.1.2 立即得到：

**推论 10.1.1 (通项一致趋于零)** @53

若函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $D$ 上一致收敛，则函数序列 $\{u_n(x)\}$ 在 $D$ 上一致收敛于 $u(x)=0$。

**例 10.1.6 (一致收敛的估计)** @54

设 $S_n(x)=\dfrac{x}{1+n^2x^2}$，则 $\{S_n(x)\}$ 在 $(-\infty,+\infty)$ 上收敛于极限函数 $S(x)=0$。

因为

$$\left|S_n(x)-S(x)\right|=\frac{|x|}{1+n^2x^2}\leqslant\frac{1}{2n},$$

所以对任意给定的 $\varepsilon>0$，只要取 $N=\left[\dfrac{1}{2\varepsilon}\right]$，当 $n>N$ 时，

$$\left|S_n(x)-S(x)\right|\leqslant\frac{1}{2n}<\varepsilon$$

对一切 $x\in(-\infty,+\infty)$ 成立，因此 $\{S_n(x)\}$ 在 $(-\infty,+\infty)$ 上一致收敛于 $S(x)=0$。

从几何上看，对任意给定的 $\varepsilon>0$，只要取 $N=\left[\dfrac{1}{2\varepsilon}\right]$，当 $n>N$ 时，函数 $y=S_n(x)\ (x\in(-\infty,+\infty))$ 的图像都落在带状区域 $\{(x,y)\mid |y|<\varepsilon\}$ 中，这正是一致收敛的几何描述。

**例 10.1.7 ($x^n$ 不一致收敛)** @54

设 $S_n(x)=x^n$（见例 10.1.2），我们考察 $\{S_n(x)\}$ 在区间 $[0,1)$ 上的一致收敛性。

对任意给定的 $0<\varepsilon<1$，要使

$$\left|S_n(x)-S(x)\right|=x^n<\varepsilon,$$

必须

$$n>\frac{\ln\varepsilon}{\ln x},$$

因此 $N=N(x,\varepsilon)$ 至少须取 $\left[\dfrac{\ln\varepsilon}{\ln x}\right]$。由于当 $x\to1-$ 时，$\dfrac{\ln\varepsilon}{\ln x}\to+\infty$，因此不可能找到对一切 $x\in[0,1)$ 都适用的 $N=N(\varepsilon)$，换言之，$\{S_n(x)\}$ 在 $[0,1)$ 上不是一致收敛的。

从几何上看，对每个 $n$，函数 $y=x^n$ 的取值范围（即值域）都是 $[0,1]$，因此它们的图像不可能落在带状区域 $\{(x,y)\mid x\in[0,1),\ 0<y<\varepsilon\}$ 中。

**定义 10.1.3 (内闭一致收敛)** @55

若对于任意给定的闭区间 $[a,b]\subset D$，函数序列 $\{S_n(x)\}$ 在 $[a,b]$ 上一致收敛于 $S(x)$，则称 $\{S_n(x)\}$ 在 $D$ 上**内闭一致收敛**于 $S(x)$。

显然，在 $D$ 上一致收敛的函数序列必在 $D$ 上内闭一致收敛，但其逆命题不成立。

例如，将例 10.1.7 中考察的区间 $[0,1)$ 缩小为 $[0,\rho]$，其中 $0<\rho<1$ 是任意的，则由

$$\left|S_n(x)-S(x)\right|=x^n<\rho^n,$$

只要取 $N=N(\varepsilon)=\left[\dfrac{\ln\varepsilon}{\ln\rho}\right]$，当 $n>N$ 时，

$$\left|S_n(x)-S(x)\right|<\rho^n<\varepsilon$$

对一切 $x\in[0,\rho]$ 成立，即 $\{S_n(x)\}$ 在 $[0,\rho]\ (\rho<1)$ 上是一致收敛的。也就是说，尽管 $\{x^n\}$ 在 $[0,1)$ 上不一致收敛，但却是内闭一致收敛的。

随着 $n$ 的增大，函数 $y=x^n$ 在区间 $[0,\rho]$ 上的图像越来越接近 $x$ 轴，从而全部落在带状区域 $\{(x,y)\mid 0\leqslant x\leqslant\rho,0\leqslant y\leqslant\varepsilon\}$ 中。

下面我们建立关于一致收敛的两个充分必要条件，它们将有助于对一致收敛性进行判断。

**定理 10.1.1 (一致收敛的 sup 判别)** @55

设函数序列 $\{S_n(x)\}$ 在集合 $D$ 上点态收敛于 $S(x)$，定义 $S_n(x)$ 与 $S(x)$ 的“距离”为

$$d(S_n,S)=\sup_{x\in D}\left|S_n(x)-S(x)\right|,$$

则 $\{S_n(x)\}$ 在 $D$ 上一致收敛于 $S(x)$ 的充分必要条件是：

$$\lim_{n\to\infty}d(S_n,S)=0.$$

对于例 10.1.6 中的 $S_n(x)=\dfrac{x}{1+n^2x^2}$，$x\in(-\infty,+\infty)$，由于

$$\left|S_n(x)-S(x)\right|=\frac{|x|}{1+n^2x^2}\leqslant\frac{1}{2n},$$

等号成立当且仅当 $x=\pm\dfrac{1}{n}$，可知

$$d(S_n,S)=\frac{1}{2n}\to0\quad(n\to\infty),$$

因此 $\{S_n(x)\}$ 在 $(-\infty,+\infty)$ 上一致收敛于 $S(x)=0$。

对于例 10.1.7 中的 $S_n(x)=x^n$，$x\in[0,1)$，由于

$$d(S_n,S)=\sup_{0\leqslant x<1}x^n=1\not\to0\quad(n\to\infty),$$

所以 $\{S_n(x)\}$ 在 $[0,1)$ 上不是一致收敛的。

**例 10.1.8 (不一致收敛但内闭一致)** @56

设 $S_n(x)=\dfrac{nx}{1+n^2x^2}$，则 $\{S_n(x)\}$ 在 $(0,+\infty)$ 上收敛于 $S(x)=0$，由于

$$\left|S_n(x)-S(x)\right|=\frac{nx}{1+n^2x^2}\leqslant\frac{1}{2},$$

等号成立当且仅当 $x=\dfrac{1}{n}$，可知

$$d(S_n,S)=\frac{1}{2}\not\to0\quad(n\to\infty),$$

因此 $\{S_n(x)\}$ 在 $(0,+\infty)$ 上不是一致收敛的。

从几何上看，对每个 $n$，函数 $y=\dfrac{nx}{1+n^2x^2}$ 在 $x=\dfrac{1}{n}$ 取到最大值 $\dfrac{1}{2}$，因此它们的图像不可能落在带状区域 $\left\{(x,y)\mid 0<x<+\infty,\ |y|<\varepsilon<\dfrac{1}{2}\right\}$ 中。事实上，$\{S_n(x)\}$ 在任意包含 $x=0$ 或以 $x=0$ 为端点的区间上都不是一致收敛的。

若将上例中 $\{S_n(x)\}$ 限制在任意有限区间 $[\rho,A]\ (0<\rho<A<+\infty)$ 上，则由 $\left|S_n(x)-S(x)\right|=\dfrac{nx}{1+n^2x^2}$ 及

$$\left(\frac{nx}{1+n^2x^2}\right)'=\frac{n(1-n^2x^2)}{(1+n^2x^2)^2},$$

可以知道当 $n>\dfrac{1}{\rho}$ 时，$\left|S_n(x)-S(x)\right|$ 在 $[\rho,A]$ 单调减少，从而

$$d(S_n,S)=\frac{n\rho}{1+n^2\rho^2}\to0\quad(n\to\infty),$$

即 $\{S_n(x)\}$ 在 $[\rho,A]$ 上一致收敛于 $S(x)=0$。也就是说，$\{S_n(x)\}$ 在 $(0,+\infty)$ 上内闭一致收敛。

**例 10.1.9 (一致收敛的 sup 计算)** @57

设 $S_n(x)=(1-x)x^n$，则 $\{S_n(x)\}$ 在 $[0,1]$ 上收敛于 $S(x)=0$。由

$$\left|S_n(x)-S(x)\right|=(1-x)x^n,$$

及

$$\left[(1-x)x^n\right]'=x^{n-1}\left[n-(n+1)x\right],$$

容易知道 $\left|S_n(x)-S(x)\right|$ 在 $x=\dfrac{n}{n+1}$ 取到最大值，从而

$$d(S_n,S)=\left(1-\frac{n}{n+1}\right)\left(\frac{n}{n+1}\right)^n=\left(\frac{1}{n+1}\right)\Big/\left(1+\frac{1}{n}\right)^n\to0\quad(n\to\infty),$$

这就说明 $\{S_n(x)\}$ 在 $[0,1]$ 上一致收敛于 $S(x)=0$。

**例 10.1.10 (内闭一致收敛的典型例)** @57

设 $S_n(x)=\left(1+\dfrac{x}{n}\right)^n$，则 $\{S_n(x)\}$ 在 $[0,+\infty)$ 上收敛于 $S(x)=\mathrm{e}^x$。证明 $\{S_n(x)\}$ 在 $[0,a]$ 上一致收敛（$a$ 是任意正数）。

其关键是估计

$$\left|S_n(x)-S(x)\right|=\left|\left(1+\frac{x}{n}\right)^n-\mathrm{e}^x\right|\leqslant\mathrm{e}^a\left(1-\mathrm{e}^{-a}\left(1+\frac{a}{n}\right)^n\right),\quad x\in[0,a],$$

于是

$$0\leqslant d(S_n,S)\leqslant\mathrm{e}^a\left(1-\mathrm{e}^{-a}\left(1+\frac{a}{n}\right)^n\right),$$

由 $\lim\limits_{n\to\infty}\mathrm{e}^a\left(1-\mathrm{e}^{-a}\left(1+\dfrac{a}{n}\right)^n\right)=0$，得 $\lim\limits_{n\to\infty}d(S_n,S)=0$。这就说明 $\{S_n(x)\}$ 在 $[0,a]$ 上一致收敛于 $S(x)=\mathrm{e}^x$。

**定理 10.1.2 (数列判别法)** @58

设函数序列 $\{S_n(x)\}$ 在集合 $D$ 上点态收敛于 $S(x)$，则 $\{S_n(x)\}$ 在 $D$ 上一致收敛于 $S(x)$ 的充分必要条件是：对任意数列 $\{x_n\}$，$x_n\in D$，成立

$$\lim_{n\to\infty}\left(S_n(x_n)-S(x_n)\right)=0.$$

定理 10.1.2 常用于判断函数序列的不一致收敛。

如对例 10.1.7 中的 $S_n(x)=x^n$，$x\in[0,1)$，可以取 $x_n=1-\dfrac{1}{n}\in[0,1)$，则

$$S_n(x_n)-S(x_n)=\left(1-\frac{1}{n}\right)^n\to\frac{1}{\mathrm{e}}\quad(n\to\infty),$$

这说明 $\{S_n(x)\}$ 在 $[0,1)$ 上不一致收敛于 $S(x)=0$；对例 10.1.8 中的 $S_n(x)=\dfrac{nx}{1+n^2x^2}$，$x\in(0,+\infty)$，可以取 $x_n=\dfrac{1}{n}$，则

$$S_n(x_n)-S(x_n)=\frac{1}{2},$$

同样也说明 $\{S_n(x)\}$ 在 $(0,+\infty)$ 上不一致收敛于 $S(x)=0$。

**例 10.1.11 (数列判别法的应用)** @59

设 $S_n(x)=nx(1-x^2)^n$，$x\in[0,1]$（见例 10.1.5），则 $\{S_n(x)\}$ 在 $[0,1]$ 上收敛于 $S(x)=0$。取 $x_n=\dfrac{1}{n}\in[0,1]$，则

$$S_n(x_n)-S(x_n)=\left(1-\frac{1}{n^2}\right)^n\to1\quad(n\to\infty),$$

这说明 $\{S_n(x)\}$ 在 $[0,1]$ 上不一致收敛于 $S(x)=0$。

**例 10.1.12 ($\mathrm{e}^x$ 的不一致收敛)** @59

设 $S_n(x)=\left(1+\dfrac{x}{n}\right)^n$，则 $\{S_n(x)\}$ 在 $[0,+\infty)$ 上收敛于 $S(x)=\mathrm{e}^x$。证明 $\{S_n(x)\}$ 在 $[0,+\infty)$ 上不一致收敛（见例 10.1.10）。

取 $x_n=n$，则

$$S_n(x_n)-S(x_n)=2^n-\mathrm{e}^n\to-\infty\quad(n\to\infty),$$

由定理 10.1.2，$\{S_n(x)\}$ 在 $[0,+\infty)$ 上不一致收敛于 $S(x)=\mathrm{e}^x$。

**例 10.1.13 (级数不一致收敛)** @59

证明函数项级数 $\sum\limits_{n=1}^{\infty}n\left(x+\dfrac{1}{n}\right)^n$ 在 $(-1,1)$ 上不一致收敛（请读者自行证明该函数项级数的收敛域为 $(-1,1)$）。

记

$$u_n(x)=n\left(x+\frac{1}{n}\right)^n,$$

则函数序列 $\{u_n(x)\}$ 在 $(-1,1)$ 上收敛于 $u(x)=0$。由推论 10.1.1 知，要证明 $\sum\limits_{n=1}^{\infty}n\left(x+\dfrac{1}{n}\right)^n$ 在 $(-1,1)$ 上不一致收敛，只要证明函数序列 $\{u_n(x)\}$ 在 $(-1,1)$ 上不一致收敛于 $u(x)=0$ 即可。

取 $x_n=1-\dfrac{1}{2n}\in(-1,1)$，则

$$u_n(x_n)-u(x_n)=n\left(1+\frac{1}{2n}\right)^n\to\infty\quad(n\to\infty),$$

由定理 10.1.2，$\{u_n(x)\}$ 在 $(-1,1)$ 上不一致收敛于 $u(x)=0$。

#### 习题（p60–61）

**习题 1** @60

讨论下列函数序列在指定区间上的一致收敛性：

(1) $S_n(x)=\mathrm{e}^{-nx}$，(i) $x\in(0,1)$，(ii) $x\in(1,+\infty)$；

(2) $S_n(x)=x\mathrm{e}^{-nx}$，$x\in(0,+\infty)$；

(3) $S_n(x)=\sin\dfrac{x}{n}$，(i) $x\in(-\infty,+\infty)$，(ii) $x\in[-A,A]\ (A>0)$；

(4) $S_n(x)=\arctan nx$，(i) $x\in(0,1)$，(ii) $x\in(1,+\infty)$；

(5) $S_n(x)=\sqrt{x^2+\dfrac{1}{n^2}}$，$x\in(-\infty,+\infty)$；

(6) $S_n(x)=nx(1-x)^n$，$x\in[0,1]$；

(7) $S_n(x)=\dfrac{x}{n}\ln\dfrac{x}{n}$，(i) $x\in(0,1)$，(ii) $x\in(1,+\infty)$；

(8) $S_n(x)=\dfrac{x^n}{1+x^n}$，(i) $x\in(0,1)$，(ii) $x\in(1,+\infty)$；

(9) $S_n(x)=(\sin x)^n$，$x\in[0,\pi]$；

(10) $S_n(x)=(\sin x)^{\frac{1}{n}}$，(i) $x\in[0,\pi]$，(ii) $x\in[\delta,\pi-\delta]\ (\delta>0)$；

(11) $S_n(x)=\left(1+\dfrac{x}{n}\right)^n$，(i) $x\in(-\infty,+\infty)$，(ii) $x\in[-A,A]\ (A>0)$；

(12) $S_n(x)=n\left(\sqrt{x+\dfrac{1}{n}}-\sqrt{x}\right)$，(i) $x\in(0,+\infty)$，(ii) $x\in[\delta,+\infty)$，$\delta>0$。

**习题 2** @60

设 $S_n(x)=n(x^n-x^{2n})$，则函数序列 $\{S_n(x)\}$ 在 $[0,1]$ 上收敛但不一致收敛，且极限运算与积分运算不能交换，即

$$\lim_{n\to\infty}\int_0^1 S_n(x)\,\mathrm{d}x\neq\int_0^1\lim_{n\to\infty}S_n(x)\,\mathrm{d}x.$$

**习题 3** @60

设 $S_n(x)=\dfrac{x}{1+n^2x^2}$，则

(1) 函数序列 $\{S_n(x)\}$ 在 $(-\infty,+\infty)$ 上一致收敛；

(2) $\left\{\dfrac{\mathrm{d}}{\mathrm{d}x}S_n(x)\right\}$ 在 $(-\infty,+\infty)$ 上不一致收敛；

(3) 极限运算与求导运算不能交换，即

$$\lim_{n\to\infty}\frac{\mathrm{d}}{\mathrm{d}x}S_n(x)=\frac{\mathrm{d}}{\mathrm{d}x}\lim_{n\to\infty}S_n(x)$$

并不对一切 $x\in(-\infty,+\infty)$ 成立。

**习题 4** @61

设 $S_n(x)=\dfrac{1}{n}\arctan x^n$，则函数序列 $\{S_n(x)\}$ 在 $(0,+\infty)$ 上一致收敛；试问极限运算与求导运算能否交换，即

$$\lim_{n\to\infty}\frac{\mathrm{d}}{\mathrm{d}x}S_n(x)=\frac{\mathrm{d}}{\mathrm{d}x}\lim_{n\to\infty}S_n(x)$$

是否成立？

**习题 5** @61

设 $S_n(x)=n^\alpha x\mathrm{e}^{-nx}$，其中 $\alpha$ 是参数。求 $\alpha$ 的取值范围，使得函数序列 $\{S_n(x)\}$ 在 $[0,1]$ 上：

(1) 一致收敛；

(2) 积分运算与极限运算可以交换，即

$$\lim_{n\to\infty}\int_0^1 S_n(x)\,\mathrm{d}x=\int_0^1\lim_{n\to\infty}S_n(x)\,\mathrm{d}x;$$

(3) 求导运算与极限运算可以交换，即对一切 $x\in[0,1]$ 成立

$$\lim_{n\to\infty}\frac{\mathrm{d}}{\mathrm{d}x}S_n(x)=\frac{\mathrm{d}}{\mathrm{d}x}\lim_{n\to\infty}S_n(x).$$

**习题 6** @61

设 $S'(x)$ 在区间 $(a,b)$ 上连续，

$$S_n(x)=n\left[S\left(x+\frac{1}{n}\right)-S(x)\right],$$

证明：$\{S_n(x)\}$ 在 $(a,b)$ 上内闭一致收敛于 $S'(x)$。

**习题 7** @61

设 $S_0(x)$ 在 $[0,a]$ 上连续，令

$$S_n(x)=\int_0^x S_{n-1}(t)\,\mathrm{d}t,\quad n=1,2,\cdots.$$

证明：$\{S_n(x)\}$ 在 $[0,a]$ 上一致收敛于 $0$。

**习题 8** @61

设 $S(x)$ 在 $[0,1]$ 上连续，且 $S(1)=0$。证明：$\{x^nS(x)\}$ 在 $[0,1]$ 上一致收敛。

### 10.2 一致收敛级数的判别与性质（p61–72）

**定理 10.2.1 (Cauchy 收敛原理)** @61

函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $D$ 上一致收敛的充分必要条件是：对于任意给定的 $\varepsilon>0$，存在正整数 $N=N(\varepsilon)$，使

$$\left|u_{n+1}(x)+u_{n+2}(x)+\cdots+u_m(x)\right|<\varepsilon$$

对一切正整数 $m>n>N$ 与一切 $x\in D$ 成立。

**定理 10.2.2 (Weierstrass 判别法)** @62

设函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)\ (x\in D)$ 的每一项 $u_n(x)$ 满足

$$\left|u_n(x)\right|\leqslant a_n,\quad x\in D,$$

并且数项级数 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，则 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $D$ 上一致收敛。

**注 (函数序列的Cauchy原理)** @62

可以相应写出函数序列一致收敛的 Cauchy 收敛原理：函数序列 $\{S_n(x)\}$ 在 $D$ 上一致收敛

$$\iff\forall\varepsilon>0,\ \exists N,\ \forall m>n>N,\ \forall x\in D:\quad\left|S_m(x)-S_n(x)\right|<\varepsilon.$$

**注 (绝对一致收敛)** @63

从定理 10.2.2 的证明可进一步知道，此时不仅 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $D$ 上一致收敛，并且对级数各项取绝对值所得的函数项级数 $\sum\limits_{n=1}^{\infty}\left|u_n(x)\right|$ 也在 $D$ 上一致收敛。

**例 10.2.1 (三角级数的一致收敛)** @63

若 $\sum\limits_{n=1}^{\infty}a_n$ 绝对收敛，则 $\sum\limits_{n=1}^{\infty}a_n\cos nx$ 与 $\sum\limits_{n=1}^{\infty}a_n\sin nx$ 在 $(-\infty,+\infty)$ 上一致收敛。

比如，$\sum\limits_{n=1}^{\infty}\dfrac{\cos nx}{n^p}\ (p>1)$、$\sum\limits_{n=1}^{\infty}\dfrac{(-1)^n\sin nx}{n^2+1}$ 等函数项级数都在 $(-\infty,+\infty)$ 上一致收敛。

**例 10.2.2 (幂函数乘指数项)** @63

函数项级数 $\sum\limits_{n=1}^{\infty}x^{\alpha}\mathrm{e}^{-nx}\ (\alpha>1)$ 在 $[0,+\infty)$ 上一致收敛。

记 $u_n(x)=x^{\alpha}\mathrm{e}^{-nx}$，则 $u_n'(x)=x^{\alpha-1}\mathrm{e}^{-nx}(\alpha-nx)$。于是 $u_n(x)$ 在 $x=\dfrac{\alpha}{n}$ 处达到最大值 $\left(\dfrac{\alpha}{\mathrm{e}}\right)^{\alpha}\dfrac{1}{n^{\alpha}}$，即

$$0\leqslant u_n(x)\leqslant\left(\frac{\alpha}{\mathrm{e}}\right)^{\alpha}\frac{1}{n^{\alpha}},\quad x\in[0,+\infty).$$

由于 $\alpha>1$，正项级数 $\sum\limits_{n=1}^{\infty}\left(\dfrac{\alpha}{\mathrm{e}}\right)^{\alpha}\dfrac{1}{n^{\alpha}}$ 收敛，由 Weierstrass 判别法即得结论。

**例 10.2.3 (非一致收敛的反例)** @63

函数项级数 $\sum\limits_{n=1}^{\infty}x^{\alpha}\mathrm{e}^{-nx}\ (0<\alpha\leqslant 1)$ 在 $[0,+\infty)$ 上非一致收敛。

记 $u_n(x)=x^{\alpha}\mathrm{e}^{-nx}$。证明它在 $[0,+\infty)$ 上不满足定理 10.2.1 的条件。注意到有不等式

$$\sum_{k=n+1}^{2n}u_k(x)=x^{\alpha}\mathrm{e}^{-(n+1)x}+x^{\alpha}\mathrm{e}^{-(n+2)x}+\cdots+x^{\alpha}\mathrm{e}^{-2nx}\geqslant nx^{\alpha}\mathrm{e}^{-2nx}.$$

取 $0<\varepsilon_0<\mathrm{e}^{-2}$，对任意的自然数 $N$，可取 $m=2n\ (n>N)$ 与 $x_n=\dfrac{1}{n}\in[0,+\infty)$，由于 $\alpha\leqslant 1$，成立

$$\sum_{k=n+1}^{2n}u_k(x_n)\geqslant nx_n^{\alpha}\mathrm{e}^{-2nx_n}\geqslant\mathrm{e}^{-2}>\varepsilon_0.$$

**定理 10.2.3 (Abel与Dirichlet判别法)** @63

设函数项级数 $\sum\limits_{n=1}^{\infty}a_n(x)b_n(x)\ (x\in D)$ 满足如下两个条件之一，则 $\sum\limits_{n=1}^{\infty}a_n(x)b_n(x)$ 在 $D$ 上一致收敛。

（1）（**Abel 判别法**）函数序列 $\{a_n(x)\}$ 对每一固定的 $x\in D$ 关于 $n$ 是单调的，且 $\{a_n(x)\}$ 在 $D$ 上一致有界：

$$\left|a_n(x)\right|\leqslant M,\quad x\in D,\ n\in\mathbf{N}^+;$$

同时，函数项级数 $\sum\limits_{n=1}^{\infty}b_n(x)$ 在 $D$ 上一致收敛。

（2）（**Dirichlet 判别法**）函数序列 $\{a_n(x)\}$ 对每一固定的 $x\in D$ 关于 $n$ 是单调的，且 $\{a_n(x)\}$ 在 $D$ 上一致收敛于 $0$；同时，函数项级数 $\sum\limits_{n=1}^{\infty}b_n(x)$ 的部分和序列在 $D$ 上一致有界：

$$\left|\sum_{k=1}^{n}b_k(x)\right|\leqslant M,\quad x\in D,\ n\in\mathbf{N}^+.$$

**注 (单调性条件)** @64

在定理 10.2.3 的两个判别法的条件中，都要求 $\{a_n(x)\}$ 关于 $n$ 单调，请读者思考是什么原因。

**例 10.2.4 (幂级数的一致收敛)** @64

设 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，则 $\sum\limits_{n=1}^{\infty}a_nx^n$ 在 $[0,1]$ 上一致收敛。

显然 $\{x^n\}$ 关于 $n$ 单调，且

$$\left|x^n\right|\leqslant 1,\quad x\in[0,1]$$

对一切 $n$ 成立；$\sum\limits_{n=1}^{\infty}a_n$ 是数项级数，它的收敛性就意味着关于 $x$ 的一致收敛性。由 Abel 判别法，得到 $\sum\limits_{n=1}^{\infty}a_nx^n$ 在 $[0,1]$ 上的一致收敛性。特别地，如 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^n}{n^p}x^n\ (p>0)$ 在 $[0,1]$ 上一致收敛。

**例 10.2.5 (三角级数内闭一致收敛)** @65

设 $\{a_n\}$ 单调收敛于 $0$，则 $\sum\limits_{n=1}^{\infty}a_n\cos nx$ 与 $\sum\limits_{n=1}^{\infty}a_n\sin nx$ 在 $(0,2\pi)$ 上内闭一致收敛。

数列 $\{a_n\}$ 收敛于 $0$ 意味着关于 $x$ 一致收敛于 $0$。另外，对任意 $0<\delta<\pi$，当 $x\in[\delta,2\pi-\delta]$ 时，

$$\left|\sum_{k=1}^{n}\cos kx\right|=\frac{\left|\sin\left(n+\frac{1}{2}\right)x-\sin\frac{x}{2}\right|}{2\left|\sin\frac{x}{2}\right|}\leqslant\frac{1}{\sin\frac{\delta}{2}};$$

$$\left|\sum_{k=1}^{n}\sin kx\right|=\frac{\left|\cos\left(n+\frac{1}{2}\right)x-\cos\frac{x}{2}\right|}{2\left|\sin\frac{x}{2}\right|}\leqslant\frac{1}{\sin\frac{\delta}{2}}.$$

由 Dirichlet 判别法，得到 $\sum\limits_{n=1}^{\infty}a_n\cos nx$ 与 $\sum\limits_{n=1}^{\infty}a_n\sin nx$ 在 $[\delta,2\pi-\delta]$ 上的一致收敛性。

**定理 10.2.4 (连续性定理)** @65

设函数序列 $\{S_n(x)\}$ 的每一项 $S_n(x)$ 在 $[a,b]$ 上连续，且在 $[a,b]$ 上一致收敛于 $S(x)$，则 $S(x)$ 在 $[a,b]$ 上也连续。

在定理 10.2.4 条件下，成立

$$\lim_{x\to x_0}\lim_{n\to\infty}S_n(x)=\lim_{n\to\infty}\lim_{x\to x_0}S_n(x),$$

即两个极限运算可以交换次序。

**定理 10.2.4′ (级数形式的连续性)** @66

设对每个 $n$，$u_n(x)$ 在 $[a,b]$ 上连续，且 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $[a,b]$ 上一致收敛于 $S(x)$，则 $S(x)$ 在 $[a,b]$ 上连续。这时，对任意 $x_0\in[a,b]$，成立

$$\lim_{x\to x_0}\sum_{n=1}^{\infty}u_n(x)=\sum_{n=1}^{\infty}\lim_{x\to x_0}u_n(x),$$

即极限运算与无限求和运算可以交换次序。

**注 (内闭一致收敛的连续性)** @66

由于连续性是函数的一种局部性质（连续是逐点定义的），因此，在每个 $u_n(x)$（或 $S_n(x)$）在开区间 $(a,b)$ 上连续的前提下，只要 $\sum\limits_{n=1}^{\infty}u_n(x)$（或 $\{S_n(x)\}$）在 $(a,b)$ 上内闭一致收敛于 $S(x)$，就足以保证 $S(x)$ 在开区间 $(a,b)$ 上连续。

**例 10.2.6 (连续的和函数)** @66

由例 10.2.5，当 $\{a_n\}$ 单调收敛于 $0$ 时，函数项级数 $\sum\limits_{n=1}^{\infty}a_n\cos nx$ 与 $\sum\limits_{n=1}^{\infty}a_n\sin nx$ 在 $(0,2\pi)$ 上都是内闭一致收敛的。由于每项 $a_n\sin nx$ 与 $a_n\cos nx$ 关于 $x$ 都是连续的，由定理 10.2.4，$\sum\limits_{n=1}^{\infty}a_n\cos nx$ 与 $\sum\limits_{n=1}^{\infty}a_n\sin nx$ 在 $(0,2\pi)$ 上都是连续的。

比如 $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{\sqrt{n}}$、$\sum\limits_{n=1}^{\infty}\dfrac{n\cos nx}{n^2+1}$ 等，都是 $(0,2\pi)$ 上的连续函数。

**定理 10.2.5 (逐项积分)** @66

设函数序列 $\{S_n(x)\}$ 的每一项 $S_n(x)$ 在 $[a,b]$ 上连续，且在 $[a,b]$ 上一致收敛于 $S(x)$，则 $S(x)$ 在 $[a,b]$ 上可积，且

$$\int_a^b S(x)\,\mathrm{d}x=\lim_{n\to\infty}\int_a^b S_n(x)\,\mathrm{d}x.$$

在定理 10.2.5 条件下，成立

$$\int_a^b\lim_{n\to\infty}S_n(x)\,\mathrm{d}x=\lim_{n\to\infty}\int_a^b S_n(x)\,\mathrm{d}x,$$

即积分运算可以和极限运算交换次序。

**定理 10.2.5′ (逐项积分定理)** @67

设对每个 $n$，$u_n(x)$ 在 $[a,b]$ 上连续，且 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $[a,b]$ 上一致收敛于 $S(x)$，则 $S(x)$ 在 $[a,b]$ 上可积，且

$$\int_a^b S(x)\,\mathrm{d}x=\int_a^b\sum_{n=1}^{\infty}u_n(x)\,\mathrm{d}x=\sum_{n=1}^{\infty}\int_a^b u_n(x)\,\mathrm{d}x,$$

即积分运算可以和无限求和运算交换次序。

**注 (积分上限函数的一致收敛)** @67

在定理 10.2.5（或定理 10.2.5′）的条件下，可以得到“对任意固定的 $x_0\in[a,b]$，函数序列 $\left\{\displaystyle\int_{x_0}^{x}S_n(t)\,\mathrm{d}t\right\}$（或函数项级数 $\sum\limits_{n=1}^{\infty}\displaystyle\int_{x_0}^{x}u_n(t)\,\mathrm{d}t$）在 $[a,b]$ 上一致收敛于 $\displaystyle\int_{x_0}^{x}S(t)\,\mathrm{d}t$”的结论。

**例 10.2.7 (arctan的幂级数展开)** @67

证明：当 $x\in(-1,1)$ 时，成立

$$\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{2n-1}x^{2n-1}=x-\frac{1}{3}x^3+\frac{1}{5}x^5-\cdots=\arctan x.$$

对任意 $x\in(-1,1)$，可以取到 $\delta>0$，使 $x\in[-1+\delta,1-\delta]$。函数项级数 $\sum\limits_{n=1}^{\infty}(-1)^{n-1}x^{2n-2}$ 的部分和序列 $\{S_n(x)\}$ 的通项为

$$S_n(x)=\frac{1}{1+x^2}\left[1-(-x^2)^n\right],$$

由于 $(-x^2)^n$ 在 $[-1+\delta,1-\delta]$ 上一致收敛于 $0$，易知 $\sum\limits_{n=1}^{\infty}(-1)^{n-1}x^{2n-2}$ 在 $[-1+\delta,1-\delta]$ 上一致收敛于 $S(x)=\dfrac{1}{1+x^2}$。应用定理 10.2.5′ 进行逐项求积分

$$\sum_{n=1}^{\infty}\int_0^x(-1)^{n-1}t^{2n-2}\,\mathrm{d}t=\int_0^x\frac{\mathrm{d}t}{1+t^2},$$

即得到所证等式。

**例 10.2.8 (对数函数的幂级数展开)** @68

证明：当 $x\in(-1,1)$ 时，成立

$$\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}x^n=x-\frac{1}{2}x^2+\frac{1}{3}x^3-\cdots=\ln(1+x).$$

对任意 $x\in(-1,1)$，取 $\delta>0$，使 $x\in[-1+\delta,1-\delta]$。类似例 10.2.7，可知函数项级数 $\sum\limits_{n=1}^{\infty}(-1)^{n-1}x^{n-1}$ 在 $[-1+\delta,1-\delta]$ 上一致收敛于 $S(x)=\dfrac{1}{1+x}$。应用定理 10.2.5′ 进行逐项求积分

$$\sum_{n=1}^{\infty}\int_0^x(-1)^{n-1}t^{n-1}\,\mathrm{d}t=\int_0^x\frac{\mathrm{d}t}{1+t},$$

即得到所证等式。

**定理 10.2.6 (逐项求导)** @68

设函数序列 $\{S_n(x)\}$ 满足

（1）$S_n(x)\ (n=1,2,\cdots)$ 在 $[a,b]$ 上有连续的导函数；

（2）$\{S_n(x)\}$ 在 $[a,b]$ 上点态收敛于 $S(x)$；

（3）$\{S_n'(x)\}$ 在 $[a,b]$ 上一致收敛于 $\sigma(x)$，

则 $S(x)$ 在 $[a,b]$ 上可导，且

$$\frac{\mathrm{d}}{\mathrm{d}x}S(x)=\sigma(x).$$

在定理 10.2.6 的条件下，成立

$$\frac{\mathrm{d}}{\mathrm{d}x}\lim_{n\to\infty}S_n(x)=\lim_{n\to\infty}\frac{\mathrm{d}}{\mathrm{d}x}S_n(x),$$

即求导运算可以与极限运算交换次序。

**定理 10.2.6′ (逐项求导定理)** @68

设函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 满足

（1）$u_n(x)\ (n=1,2,\cdots)$ 在 $[a,b]$ 上有连续的导函数；

（2）$\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $[a,b]$ 上点态收敛于 $S(x)$；

（3）$\sum\limits_{n=1}^{\infty}u_n'(x)$ 在 $[a,b]$ 上一致收敛于 $\sigma(x)$，

则 $S(x)=\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $[a,b]$ 上可导，且

$$\frac{\mathrm{d}}{\mathrm{d}x}\sum_{n=1}^{\infty}u_n(x)=\sum_{n=1}^{\infty}\frac{\mathrm{d}}{\mathrm{d}x}u_n(x),$$

即求导运算可以与无限求和运算交换次序。

**注 (逐项求导的条件)** @69

（1）根据定理 10.2.5 和定理 10.2.5′ 的注，由 $\{S_n'(x)\}$（或 $\sum\limits_{n=1}^{\infty}u_n'(x)$）在 $[a,b]$ 上一致收敛于 $\sigma(x)$ 出发，可得到 $\{S_n(x)\}$（或 $\sum\limits_{n=1}^{\infty}u_n(x)$）在 $[a,b]$ 上不仅点态收敛，而且是一致收敛于 $S(x)$ 的结论。

（2）与连续性类似，由于可导性也是函数的一种局部性质（可导也是逐点定义的），因此，$\sum\limits_{n=1}^{\infty}u_n(x)$（或 $\{S_n(x)\}$）在开区间 $(a,b)$ 上收敛于 $S(x)$，并且每个 $u_n(x)$（或 $S_n(x)$）在 $(a,b)$ 上有连续的导函数的前提下，同样只要 $\sum\limits_{n=1}^{\infty}u_n'(x)$（或 $\{S_n'(x)\}$）在 $(a,b)$ 上内闭一致收敛，就足以保证 $S(x)$ 在开区间 $(a,b)$ 上可导。

**例 10.2.9 (幂级数逐项求导)** @69

证明：对一切 $x\in(-1,1)$，成立

$$\sum_{n=1}^{\infty}nx^n=x+2x^2+3x^3+\cdots=\frac{x}{(1-x)^2}.$$

已知函数项级数 $\sum\limits_{n=0}^{\infty}x^n$ 在 $(-1,1)$ 上点态收敛于 $S(x)=\dfrac{1}{1-x}$，而 $\sum\limits_{n=0}^{\infty}x^n$ 经过逐项求导，得到 $\sum\limits_{n=1}^{\infty}nx^{n-1}$。对任意 $0<\rho<1$，当 $x\in[-\rho,\rho]$ 时，

$$\left|nx^{n-1}\right|\leqslant n\rho^{n-1},$$

由 $\sum\limits_{n=1}^{\infty}n\rho^{n-1}$ 的收敛性，应用 Weierstrass 判别法，可知 $\sum\limits_{n=1}^{\infty}nx^{n-1}$ 在 $[-\rho,\rho]$ 上一致收敛；换言之，$\sum\limits_{n=1}^{\infty}nx^{n-1}$ 在 $(-1,1)$ 上内闭一致收敛。

应用定理 10.2.6′，对 $\sum\limits_{n=0}^{\infty}x^n=\dfrac{1}{1-x}$ 进行逐项求导，即得

$$\sum_{n=1}^{\infty}nx^{n-1}=\frac{1}{(1-x)^2},$$

两边同时乘上 $x$，就得到所证等式。

**注 (条件的充分非必要)** @69

定理 10.2.4、定理 10.2.5 与定理 10.2.6 中的条件都是充分而非必要的。

对于定理 10.2.4 与定理 10.2.5，可以考虑例 10.1.8 中的 $S_n(x)=\dfrac{nx}{1+n^2x^2}$：函数序列 $\{S_n(x)\}$ 在 $[0,1]$ 上收敛于 $S(x)=0$，但收敛不是一致的，然而 $S(x)=0$ 在 $[0,1]$ 上连续而且可积，并且

$$\int_0^1 S_n(x)\,\mathrm{d}x=\frac{1}{2n}\int_0^1\frac{\mathrm{d}(1+n^2x^2)}{1+n^2x^2}=\frac{1}{2n}\ln(1+n^2)\to\int_0^1 S(x)\,\mathrm{d}x=0\quad(n\to\infty).$$

对于定理 10.2.6，可以考虑 $f_n(x)=\dfrac{1}{2n}\ln(1+n^2x^2)$，函数序列 $\{f_n(x)\}$ 在 $[0,1]$ 上收敛于 $f(x)=0$。由于 $f_n'(x)=S_n(x)=\dfrac{nx}{1+n^2x^2}$，$\{f_n'(x)\}$ 在 $[0,1]$ 上收敛于 $S(x)=0$，但并非一致收敛。虽然 $\{f_n(x)\}$ 不满足定理 10.2.6 的条件，但仍有 $f'(x)=S(x)$ 的结论。

**定理 10.2.7 (Dini 定理)** @70

设函数序列 $\{S_n(x)\}$ 在闭区间 $[a,b]$ 上点态收敛于 $S(x)$，如果

（1）$S_n(x)\ (n=1,2,\cdots)$ 在 $[a,b]$ 上连续；

（2）$S(x)$ 在 $[a,b]$ 上连续；

（3）$\{S_n(x)\}$ 关于 $n$ 单调，即对任意固定的 $x\in[a,b]$，$\{S_n(x)\}$ 是单调数列，

则 $\{S_n(x)\}$ 在 $[a,b]$ 上一致收敛于 $S(x)$。

**注 (Dini定理的区间要求)** @71

定理 10.2.7 中 $x$ 的取值范围闭区间 $[a,b]$ 不能换成开区间 $(a,b)$，请读者自己分析一下原因。

**定理 10.2.7′ (级数形式的Dini定理)** @71

设函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在闭区间 $[a,b]$ 上点态收敛于 $S(x)$，如果

（1）$u_n(x)\ (n=1,2,\cdots)$ 在 $[a,b]$ 上连续；

（2）$S(x)$ 在 $[a,b]$ 上连续；

（3）对任意固定的 $x\in[a,b]$，$\sum\limits_{n=1}^{\infty}u_n(x)$ 是正项级数或负项级数，

则 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $[a,b]$ 上一致收敛于 $S(x)$。

**例 (处处不可导的连续函数)** @71

设 $\varphi(x)$ 表示 $x$ 与最邻近的整数之间的距离，例如当 $x=1.26$，则 $\varphi(x)=0.26$；当 $x=3.67$，则 $\varphi(x)=0.33$。显然 $\varphi(x)$ 是周期为 $1$ 的连续函数，且 $\left|\varphi(x)\right|\leqslant\dfrac{1}{2}$。

令

$$f(x)=\sum_{n=0}^{\infty}\frac{\varphi(10^nx)}{10^n},$$

由于 $\left|\dfrac{\varphi(10^nx)}{10^n}\right|\leqslant\dfrac{1}{2\cdot 10^n}$，及 $\sum\limits_{n=0}^{\infty}\dfrac{1}{2\cdot 10^n}$ 的收敛性，应用定理 10.2.2（Weierstrass 判别法），可知 $f(x)$ 表达式中的函数项级数关于 $x\in(-\infty,+\infty)$ 一致收敛。再由 $\varphi(x)$ 的连续性，应用定理 10.2.4′，得知 $f(x)$ 在 $(-\infty,+\infty)$ 上连续。

进一步可以证明：$f(x)$ 在任意一点 $x$ 都是不可导的。这样，一个处处连续、但处处不可导的函数反例通过函数项级数这一工具被构造出来了。

#### 习题（p72–73）

**习题 1** @72

讨论下列函数项级数在所指定区间上的一致收敛性：

(1) $\sum\limits_{n=0}^{\infty}(1-x)x^n$，$x\in[0,1]$；

(2) $\sum\limits_{n=0}^{\infty}(1-x)^2x^n$，$x\in[0,1]$；

(3) $\sum\limits_{n=1}^{\infty}x^3\mathrm{e}^{-nx^2}$，$x\in[0,+\infty)$；

(4) $\sum\limits_{n=1}^{\infty}x\mathrm{e}^{-nx^2}$，(i) $x\in[0,+\infty)$，(ii) $x\in[\delta,+\infty)\ (\delta>0)$；

(5) $\sum\limits_{n=0}^{\infty}\dfrac{x}{1+n^3x^2}$，$x\in(-\infty,+\infty)$；

(6) $\sum\limits_{n=1}^{\infty}\dfrac{\sin nx}{\sqrt[3]{n^4+x^4}}$，$x\in(-\infty,+\infty)$；

(7) $\sum\limits_{n=0}^{\infty}(-1)^n(1-x)x^n$，$x\in[0,1]$；

(8) $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^n}{n+x^2}$，$x\in(-\infty,+\infty)$；

(9) $\sum\limits_{n=0}^{\infty}2^n\sin\dfrac{1}{3^nx}$，(i) $x\in(0,+\infty)$，(ii) $x\in[\delta,+\infty)\ (\delta>0)$；

(10) $\sum\limits_{n=1}^{\infty}\dfrac{\sin x\sin nx}{\sqrt{n}}$，$x\in(-\infty,+\infty)$；

(11) $\sum\limits_{n=0}^{\infty}\dfrac{x^2}{(1+x^2)^n}$，$x\in(-\infty,+\infty)$；

(12) $\sum\limits_{n=0}^{\infty}(-1)^n\dfrac{x^2}{(1+x^2)^n}$，$x\in(-\infty,+\infty)$。

**习题 2** @73

证明：函数 $f(x)=\sum\limits_{n=0}^{\infty}\dfrac{\cos nx}{n^2+1}$ 在 $(0,2\pi)$ 上连续，且有连续的导函数。

**习题 3** @73

证明：函数 $f(x)=\sum\limits_{n=1}^{\infty}n\mathrm{e}^{-nx}$ 在 $(0,+\infty)$ 上连续，且有各阶连续导数。

**习题 4** @73

证明：函数 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^x}$ 在 $(1,+\infty)$ 上连续，且有各阶连续导数；函数 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^n}{n^x}$ 在 $(0,+\infty)$ 上连续，且有各阶连续导数。

**习题 5** @73

证明：函数项级数 $f(x)=\sum\limits_{n=1}^{\infty}\arctan\dfrac{x}{n^2}$ 可以逐项求导，即

$$\frac{\mathrm{d}}{\mathrm{d}x}f(x)=\sum_{n=1}^{\infty}\frac{\mathrm{d}}{\mathrm{d}x}\arctan\frac{x}{n^2}.$$

**习题 6** @73

设数项级数 $\sum\limits_{n=1}^{\infty}a_n$ 收敛，证明：

(1) $\lim\limits_{x\to0+}\sum\limits_{n=1}^{\infty}\dfrac{a_n}{n^x}=\sum\limits_{n=1}^{\infty}a_n$；

(2) $\int_0^1\sum\limits_{n=1}^{\infty}a_nx^n\,\mathrm{d}x=\sum\limits_{n=1}^{\infty}\dfrac{a_n}{n+1}$。

**习题 7** @73

设 $u_n(x),v_n(x)$ 在区间 $(a,b)$ 上连续，且 $|u_n(x)|\leqslant v_n(x)$ 对一切 $n\in\mathbf{N}^+$ 成立。证明：若 $\sum\limits_{n=1}^{\infty}v_n(x)$ 在 $(a,b)$ 上点态收敛于一个连续函数，则 $\sum\limits_{n=1}^{\infty}u_n(x)$ 也必然收敛于一个连续函数。

**习题 8** @73

设函数项级数 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $x=a$ 与 $x=b$ 收敛，且对一切 $n\in\mathbf{N}^+$，$u_n(x)$ 在闭区间 $[a,b]$ 上单调增加，证明：$\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $[a,b]$ 上一致收敛。

**习题 9** @73

设对一切 $n\in\mathbf{N}^+$，$u_n(x)$ 在 $x=a$ 右连续，且 $\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $x=a$ 发散，证明：对任意 $\delta>0$，$\sum\limits_{n=1}^{\infty}u_n(x)$ 在 $(a,a+\delta)$ 上必定非一致收敛。

**习题 10** @73

证明：函数项级数 $\sum\limits_{n=2}^{\infty}\ln\left(1+\dfrac{x}{n\ln^2n}\right)$ 在 $[-a,a]$ 上是一致收敛的，其中 $a$ 是小于 $2\ln^22$ 的任意固定正数。

**习题 11** @73

设

$$f(x)=\sum_{n=1}^{\infty}\frac{1}{2^n}\tan\frac{x}{2^n},$$

(1) 证明：$f(x)$ 在 $\left[0,\dfrac{\pi}{2}\right]$ 上连续；

(2) 计算 $\int_{\frac{\pi}{6}}^{\frac{\pi}{2}}f(x)\,\mathrm{d}x$。

**习题 12** @73

设 $f(x)=\sum\limits_{n=1}^{\infty}\dfrac{\cos nx}{\sqrt{n^3+n}}$，

(1) 证明：$f(x)$ 在 $(-\infty,+\infty)$ 上连续；

(2) 记 $F(x)=\int_0^xf(t)\,\mathrm{d}t$，证明：

$$\frac{\sqrt{2}}{2}-\frac{1}{15}<F\left(\frac{\pi}{2}\right)<\frac{\sqrt{2}}{2}.$$

### 10.3 幂级数（p73–81）

**定义 (幂级数的定义)** @74

形如

$$\sum_{n=0}^{\infty}a_n(x-x_0)^n=a_0+a_1(x-x_0)+a_2(x-x_0)^2+\cdots+a_n(x-x_0)^n+\cdots$$

的函数项级数称为**幂级数**。

显然，幂级数可以看成一个“无限次多项式”，而它的部分和函数 $S_n(x)$ 是一个 $n-1$ 次多项式。为了方便，通常取 $x_0=0$，也就是讨论

$$\sum_{n=0}^{\infty}a_nx^n=a_0+a_1x+a_2x^2+\cdots+a_nx^n+\cdots,$$

只要对所得的结果做一个平移 $x=t-x_0$，就可以平行推广到 $x_0\neq 0$ 的情况。

**定义 (收敛半径的定义)** @74

对幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$，有

$$\varlimsup_{n\to\infty}\sqrt[n]{\left|a_nx^n\right|}=\varlimsup_{n\to\infty}\sqrt[n]{\left|a_n\right|}\cdot\left|x\right|.$$

根据数项级数的 Cauchy 判别法，当上面的极限值小于 $1$ 时，$\sum\limits_{n=0}^{\infty}a_nx^n$ 绝对收敛；大于 $1$ 时，$\sum\limits_{n=0}^{\infty}a_nx^n$ 发散。令

$$A=\varlimsup_{n\to\infty}\sqrt[n]{\left|a_n\right|},$$

并定义

$$R=\begin{cases}+\infty, & \text{当}\ A=0,\\[4pt] \dfrac{1}{A}, & \text{当}\ A\in(0,+\infty),\\[4pt] 0, & \text{当}\ A=+\infty,\end{cases}$$

则 $R$ 称为该幂级数的**收敛半径**。

**定理 10.3.1 (Cauchy-Hadamard 定理)** @74

幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 当 $\left|x\right|<R\ (R>0)$ 时绝对收敛；当 $\left|x\right|>R$ 时发散。

注意在区间的端点 $x=\pm R$，幂级数收敛与否必须另行判断。

**注 (收敛半径的几何含义)** @75

对于 $\sum\limits_{n=0}^{\infty}a_n(x-x_0)^n$，有平行的结论：幂级数在以 $x_0$ 为中心、以 $R$ 为半径的对称区间内绝对收敛，而在该区间外发散；在区间的端点 $x_0\pm R$，幂级数的敛散性必须另行判断。

当 $R=+\infty$ 时，幂级数对一切 $x$ 都是绝对收敛的；当 $R=0$ 时，幂级数仅当 $x=x_0$ 时收敛。

**例 10.3.1 (收敛半径与收敛域)** @75

幂级数

$$\sum_{n=1}^{\infty}\frac{x^n}{n},\qquad \sum_{n=1}^{\infty}\frac{(x-1)^n}{n^2},\qquad \sum_{n=1}^{\infty}n(x+1)^n$$

的收敛半径都是 $R=1$。

它们的收敛域分别是 $[-1,1)$、$[0,2]$、$(-2,0)$。

**例 10.3.2 (含振荡系数的幂级数)** @75

考察幂级数

$$\sum_{n=1}^{\infty}\frac{\left[2+(-1)^n\right]^n}{n}\left(x-\frac{1}{2}\right)^n$$

的收敛情况。

因为

$$\varlimsup_{n\to\infty}\sqrt[n]{\frac{\left[2+(-1)^n\right]^n}{n}}=3,$$

所以收敛半径为 $R=\dfrac{1}{3}$。当 $x=\dfrac{1}{2}+R=\dfrac{5}{6}$ 与 $x=\dfrac{1}{2}-R=\dfrac{1}{6}$ 时，幂级数都是发散的。因此它的收敛域是 $\left(\dfrac{1}{6},\dfrac{5}{6}\right)$。

**定理 10.3.2 (d'Alembert 判别法)** @75

如果对幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 成立

$$\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|=A,$$

则此幂级数的收敛半径为 $R=\dfrac{1}{A}$（约定 $A=0$ 时 $R=+\infty$，$A=+\infty$ 时 $R=0$）。

**例 10.3.3 (用比值法求收敛域)** @75

考察幂级数

$$\sum_{n=0}^{\infty}\frac{n^n}{n!}x^n$$

的收敛情况。

因为

$$\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|=\lim_{n\to\infty}\frac{\dfrac{(n+1)^{n+1}}{(n+1)!}}{\dfrac{n^n}{n!}}=\mathrm{e},$$

所以收敛半径为 $R=\dfrac{1}{\mathrm{e}}$。

当 $x=\dfrac{1}{\mathrm{e}}$ 时，$\sum\limits_{n=0}^{\infty}\dfrac{n^n}{n!}x^n$ 是正项级数，由 Stirling 公式，

$$\frac{n^n}{n!}x^n\sim\frac{n^n}{\sqrt{2\pi n}\,n^{n+\frac{1}{2}}\mathrm{e}^{-n}}\cdot\frac{1}{\mathrm{e}^n}=\frac{1}{\sqrt{2\pi n}}\quad(n\to\infty),$$

可知 $\sum\limits_{n=0}^{\infty}\dfrac{n^n}{n!}x^n$ 在 $x=\dfrac{1}{\mathrm{e}}$ 时发散。

当 $x=-\dfrac{1}{\mathrm{e}}$ 时，该级数是交错级数，由于

$$\left|\frac{\dfrac{(n+1)^{n+1}}{(n+1)!}x^{n+1}}{\dfrac{n^n}{n!}x^n}\right|=\frac{1}{\mathrm{e}}\left(1+\frac{1}{n}\right)^n<1,$$

且

$$\left|\frac{n^n}{n!}x^n\right|\sim\frac{1}{\sqrt{2\pi n}}\to 0\quad(n\to\infty),$$

可知它在 $x=-\dfrac{1}{\mathrm{e}}$ 时是 Leibniz 级数，所以收敛。综上所述，$\sum\limits_{n=0}^{\infty}\dfrac{n^n}{n!}x^n$ 的收敛域是 $\left[-\dfrac{1}{\mathrm{e}},\dfrac{1}{\mathrm{e}}\right)$。

**注 (Abel 第一定理)** @76

Abel 曾系统地研究过幂级数，并建立了 Abel 第一定理与第二定理。其中第一定理是这样的：设 $x_0=0$，如果幂级数在点 $\xi$ 收敛，则当 $\left|x\right|<\left|\xi\right|$ 时幂级数绝对收敛；如果幂级数在点 $\eta$ 发散，则当 $\left|x\right|>\left|\eta\right|$ 时幂级数发散。

显然，这一结论已包含在定理 10.3.1 之中。

**定理 10.3.3 (Abel 第二定理)** @76

设幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 的收敛半径为 $R$，则

（i）$\sum\limits_{n=0}^{\infty}a_nx^n$ 在 $(-R,R)$ 上内闭一致收敛，即在任意闭区间 $[a,b]\subset(-R,R)$ 上一致收敛；

（ii）若 $\sum\limits_{n=0}^{\infty}a_nx^n$ 在 $x=R$ 收敛，则它在任意闭区间 $[a,R]\subset(-R,R]$ 上一致收敛。

**注 (端点处的一致收敛)** @77

类似地可进一步得到：若 $\sum\limits_{n=0}^{\infty}a_nx^n$ 在 $x=-R$ 收敛，则它在任意闭区间 $[-R,b]\subset[-R,R)$ 上一致收敛；若 $\sum\limits_{n=0}^{\infty}a_nx^n$ 在 $x=\pm R$ 都收敛，则它在 $[-R,R]$ 上一致收敛。

概括地说：**幂级数在包含于收敛域中的任意闭区间上一致收敛。**

**定理 10.3.4 (和函数的连续性)** @77

设 $\sum\limits_{n=0}^{\infty}a_nx^n$ 的收敛半径为 $R$，则和函数在 $(-R,R)$ 上连续；若 $\sum\limits_{n=0}^{\infty}a_nx^n$ 在 $x=R$（或 $x=-R$）收敛，则和函数在 $x=R$（或 $x=-R$）左（右）连续。

**定理 10.3.5 (逐项可积性)** @77

幂级数在包含于收敛域中的任意闭区间上可以逐项求积分。

设 $a,b$ 是幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 收敛域中任意二点，则

$$\int_a^b\sum_{n=0}^{\infty}a_nx^n\,\mathrm{d}x=\sum_{n=0}^{\infty}\int_a^b a_nx^n\,\mathrm{d}x.$$

特别地，取 $a=0$，$b=x$，则有

$$\int_0^x\sum_{n=0}^{\infty}a_nt^n\,\mathrm{d}t=\sum_{n=0}^{\infty}\frac{a_n}{n+1}x^{n+1},$$

且逐项积分所得幂级数 $\sum\limits_{n=0}^{\infty}\dfrac{a_n}{n+1}x^{n+1}$ 与原幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 具有相同的收敛半径。

**注 (收敛域可能扩大)** @78

虽然逐项积分所得的幂级数 $\sum\limits_{n=0}^{\infty}\dfrac{a_n}{n+1}x^{n+1}$ 与原幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 收敛半径相同，但收敛域有可能扩大。

**例 10.3.4 (arctan 级数的端点)** @78

在例 10.2.7 中，通过对 $\sum\limits_{n=1}^{\infty}(-1)^{n-1}x^{2n-2}$ 的逐项积分，已得到

$$\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{2n-1}x^{2n-1}=x-\frac{1}{3}x^3+\frac{1}{5}x^5-\cdots=\arctan x,\quad x\in(-1,1).$$

显然，$\sum\limits_{n=1}^{\infty}(-1)^{n-1}x^{2n-2}$ 的收敛域是 $(-1,1)$，但 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{2n-1}x^{2n-1}$ 的收敛域是 $[-1,1]$。

由于 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{2n-1}x^{2n-1}$ 在 $x=\pm 1$ 收敛，由幂级数和函数的连续性，即可得到

$$\sum_{n=1}^{\infty}\lim_{x\to 1-}\frac{(-1)^{n-1}}{2n-1}x^{2n-1}=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{2n-1}=\lim_{x\to 1-}\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{2n-1}x^{2n-1}=\lim_{x\to 1-}\arctan x=\frac{\pi}{4},$$

也就是

$$\frac{\pi}{4}=1-\frac{1}{3}+\frac{1}{5}-\cdots+\frac{(-1)^{n-1}}{2n-1}+\cdots.$$

**例 10.3.5 (对数级数的端点)** @78

在例 10.2.8 中，通过对 $\sum\limits_{n=1}^{\infty}(-1)^{n-1}x^{n-1}$ 的逐项积分，已得到

$$\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}x^n=x-\frac{1}{2}x^2+\frac{1}{3}x^3-\cdots=\ln(1+x),\quad x\in(-1,1).$$

显然，$\sum\limits_{n=1}^{\infty}(-1)^{n-1}x^{n-1}$ 的收敛域是 $(-1,1)$，但 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{n}x^n$ 的收敛域是 $(-1,1]$。

由于 $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{n}x^n$ 在 $x=1$ 收敛，由幂级数和函数的连续性，即可得到

$$\sum_{n=1}^{\infty}\lim_{x\to 1-}\frac{(-1)^{n-1}}{n}x^n=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}=\lim_{x\to 1-}\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}x^n=\lim_{x\to 1-}\ln(1+x)=\ln 2,$$

也就是

$$\ln 2=1-\frac{1}{2}+\frac{1}{3}-\cdots+\frac{(-1)^{n-1}}{n}+\cdots,$$

此即为例 2.4.10 的结果。

**定理 10.3.6 (逐项可导性)** @79

幂级数在它的收敛域内部可以逐项求导。

设 $\sum\limits_{n=0}^{\infty}a_nx^n$ 的收敛半径为 $R$，则它在 $(-R,R)$ 上可以逐项求导，即

$$\frac{\mathrm{d}}{\mathrm{d}x}\sum_{n=0}^{\infty}a_nx^n=\sum_{n=0}^{\infty}\frac{\mathrm{d}}{\mathrm{d}x}a_nx^n=\sum_{n=1}^{\infty}na_nx^{n-1},$$

且逐项求导所得的幂级数 $\sum\limits_{n=1}^{\infty}na_nx^{n-1}$ 的收敛半径也是 $R$。

**注 (收敛域可能缩小)** @79

虽然逐项求导所得的幂级数 $\sum\limits_{n=1}^{\infty}na_nx^{n-1}$ 与原幂级数 $\sum\limits_{n=0}^{\infty}a_nx^n$ 收敛半径相同，但收敛域有可能缩小。这只要考察例 10.3.4 中的 $\sum\limits_{n=0}^{\infty}\dfrac{(-1)^{n-1}}{2n-1}x^{2n-1}$ 与例 10.3.5 中的 $\sum\limits_{n=0}^{\infty}\dfrac{(-1)^{n-1}}{n}x^n$：前者的收敛域是 $[-1,1]$，后者的收敛域是 $(-1,1)$，但它们经过逐项求导后，收敛域都缩小为 $(-1,1)$。

**例 10.3.6 (指数函数的和函数)** @79

求 $\sum\limits_{n=0}^{\infty}\dfrac{x^n}{n!}$ 的和函数。

由于

$$\lim_{n\to\infty}\frac{\dfrac{1}{(n+1)!}}{\dfrac{1}{n!}}=0,$$

可知 $\sum\limits_{n=0}^{\infty}\dfrac{x^n}{n!}$ 的收敛半径为 $R=+\infty$，即它的收敛域为 $(-\infty,+\infty)$。令 $S(x)=\sum\limits_{n=0}^{\infty}\dfrac{x^n}{n!}$，$x\in(-\infty,+\infty)$，应用幂级数的逐项可导性，可得

$$S'(x)=\sum_{n=0}^{\infty}\left(\frac{x^n}{n!}\right)'=\sum_{n=1}^{\infty}\frac{x^{n-1}}{(n-1)!}=\sum_{n=0}^{\infty}\frac{x^n}{n!}=S(x).$$

于是有

$$\left(\mathrm{e}^{-x}S(x)\right)'=\mathrm{e}^{-x}\left(S'(x)-S(x)\right)=0,\quad x\in(-\infty,+\infty).$$

这说明 $\mathrm{e}^{-x}S(x)$ 是一个常数，且该常数为 $\left.\left(\mathrm{e}^{-x}S(x)\right)\right|_{x=0}=1$，从而得到

$$S(x)=\sum_{n=0}^{\infty}\frac{x^n}{n!}=\mathrm{e}^x,\quad x\in(-\infty,+\infty).$$

**例 10.3.7 (数项级数求和)** @80

求级数 $\sum\limits_{n=1}^{\infty}\dfrac{2n+1}{3^n}$ 之和。

先考察幂级数

$$\sum_{n=0}^{\infty}x^n=\frac{1}{1-x},\quad x\in(-1,1),$$

逐项求导后，再两边乘以 $x$，得到

$$\sum_{n=1}^{\infty}nx^n=\frac{x}{(1-x)^2},\quad x\in(-1,1).$$

令 $x=\dfrac{1}{3}$，则有

$$\sum_{n=1}^{\infty}\left(\frac{1}{3}\right)^n=\frac{1}{2},\qquad \sum_{n=1}^{\infty}n\left(\frac{1}{3}\right)^n=\frac{3}{4},$$

于是得到

$$\sum_{n=1}^{\infty}\frac{2n+1}{3^n}=2\sum_{n=1}^{\infty}n\left(\frac{1}{3}\right)^n+\sum_{n=1}^{\infty}\left(\frac{1}{3}\right)^n=2.$$

**例 10.3.8 (和函数的分解求法)** @80

求幂级数 $\sum\limits_{n=0}^{\infty}\dfrac{n^2+1}{2^nn!}x^n$ 的和函数。

容易知道这个幂级数的收敛域为 $(-\infty,+\infty)$，并且有

$$\sum_{n=0}^{\infty}\frac{n^2+1}{2^nn!}x^n=\sum_{n=1}^{\infty}\frac{n}{2^n(n-1)!}x^n+\sum_{n=0}^{\infty}\frac{1}{2^nn!}x^n,$$

其中右面两个幂级数的收敛域显然也为 $(-\infty,+\infty)$。

由例 10.3.6 得

$$\sum_{n=0}^{\infty}\frac{1}{2^nn!}x^n=\sum_{n=0}^{\infty}\frac{1}{n!}\left(\frac{x}{2}\right)^n=\mathrm{e}^{x/2},\quad x\in(-\infty,+\infty).$$

再看

$$\sum_{n=1}^{\infty}\frac{n}{2^n(n-1)!}x^n=\sum_{n=1}^{\infty}\frac{n}{(n-1)!}\left(\frac{x}{2}\right)^n.$$

设 $S_1(x)=\sum\limits_{n=1}^{\infty}\dfrac{n}{(n-1)!}x^{n-1}$，由逐项积分与例 10.3.6 的结论得

$$\int_0^x S_1(t)\,\mathrm{d}t=\sum_{n=1}^{\infty}\frac{1}{(n-1)!}x^n=\sum_{n=0}^{\infty}\frac{1}{n!}x^{n+1}=x\sum_{n=0}^{\infty}\frac{1}{n!}x^n=x\mathrm{e}^x,\quad x\in(-\infty,+\infty),$$

对等式两边求导得

$$S_1(x)=\mathrm{e}^x(1+x),\quad x\in(-\infty,+\infty),$$

所以

$$\sum_{n=1}^{\infty}\frac{n}{2^n(n-1)!}x^n=\frac{x}{2}\sum_{n=1}^{\infty}\frac{n}{(n-1)!}\left(\frac{x}{2}\right)^{n-1}=\frac{x}{2}S_1\left(\frac{x}{2}\right)=\frac{x}{2}\left(1+\frac{x}{2}\right)\mathrm{e}^{x/2}.$$

于是

$$\sum_{n=0}^{\infty}\frac{n^2+1}{2^nn!}x^n=\mathrm{e}^{x/2}\left(1+\frac{x}{2}+\frac{x^2}{4}\right),\quad x\in(-\infty,+\infty).$$

**例 10.3.9 (Cauchy 乘积)** @81

设 $\sum\limits_{n=1}^{\infty}a_n$、$\sum\limits_{n=1}^{\infty}b_n$ 及它们的 Cauchy 乘积 $\sum\limits_{n=1}^{\infty}c_n$ 收敛，则

$$\sum_{n=1}^{\infty}c_n=\left(\sum_{n=1}^{\infty}a_n\right)\left(\sum_{n=1}^{\infty}b_n\right),$$

其中 $c_n=a_1b_n+a_2b_{n-1}+\cdots+a_nb_1$。

在 §9.4 中曾证明，若 $\sum\limits_{n=1}^{\infty}a_n$ 与 $\sum\limits_{n=1}^{\infty}b_n$ 绝对收敛，则它们的 Cauchy 乘积等于两个级数之积；但当两个级数不是绝对收敛时，上述结论不一定成立。这里用幂级数的性质证明：即使没有绝对收敛性，只要 Cauchy 乘积收敛，结论仍然成立。

定义三个幂级数及它们的和函数

$$f(x)=\sum_{n=1}^{\infty}a_nx^n,\qquad g(x)=\sum_{n=1}^{\infty}b_nx^n,\qquad h(x)=\sum_{n=1}^{\infty}c_nx^n,$$

则这三个幂级数在 $x=1$ 都收敛。根据幂级数的性质，$f(x),g(x),h(x)$ 三个和函数都在 $[0,1]$ 连续，且当 $0<x<1$ 时，三个幂级数都绝对收敛，于是

$$\left(\sum_{n=1}^{\infty}a_nx^n\right)\left(\sum_{n=1}^{\infty}b_nx^n\right)=x\sum_{n=1}^{\infty}c_nx^n,$$

此即为

$$f(x)g(x)=xh(x),\quad x\in(0,1).$$

令 $x\to 1-$，得到 $f(1)g(1)=h(1)$，也就是

$$\left(\sum_{n=1}^{\infty}a_n\right)\left(\sum_{n=1}^{\infty}b_n\right)=\sum_{n=1}^{\infty}c_n.$$

#### 习题（p81–82）

**习题 1** @81

求下列幂级数的收敛半径与收敛域：

(1) $\sum\limits_{n=1}^{\infty}\dfrac{3^n+(-2)^n}{n}x^n$；

(2) $\sum\limits_{n=1}^{\infty}\left(1+\dfrac{1}{2}+\cdots+\dfrac{1}{n}\right)(x-1)^n$；

(3) $\sum\limits_{n=1}^{\infty}(-1)^n\dfrac{x^{2n}}{n\cdot2^n}$；

(4) $\sum\limits_{n=1}^{\infty}(-1)^n\dfrac{\ln(n+1)}{n+1}(x+1)^n$；

(5) $\sum\limits_{n=1}^{\infty}\dfrac{3^n}{n!}\left(\dfrac{x-1}{2}\right)^n$；

(6) $\sum\limits_{n=2}^{\infty}\dfrac{\ln^2n}{n^2}x^{n^2}$；

(7) $\sum\limits_{n=1}^{\infty}\dfrac{n!}{n^n}x^n$；

(8) $\sum\limits_{n=1}^{\infty}\dfrac{(n!)^2}{(2n)!}x^n$；

(9) $\sum\limits_{n=1}^{\infty}\dfrac{(2n)!!}{(2n+1)!!}x^n$。

**习题 2** @82

设 $a>b>0$，求下列幂级数的收敛域：

(1) $\sum\limits_{n=1}^{\infty}\left(\dfrac{a^n}{n}+\dfrac{b^n}{n^2}\right)x^n$；

(2) $\sum\limits_{n=1}^{\infty}\dfrac{x^n}{a^n+b^n}$；

(3) $ax+bx^2+a^2x^3+b^2x^4+\cdots+a^nx^{2n-1}+b^nx^{2n}+\cdots$。

**习题 3** @82

设 $\sum\limits_{n=0}^{\infty}a_nx^n$ 与 $\sum\limits_{n=0}^{\infty}b_nx^n$ 的收敛半径分别为 $R_1$ 和 $R_2$，讨论下列幂级数的收敛半径：

(1) $\sum\limits_{n=0}^{\infty}a_nx^{2n}$；

(2) $\sum\limits_{n=0}^{\infty}(a_n+b_n)x^n$；

(3) $\sum\limits_{n=0}^{\infty}a_nb_nx^n$。

**习题 4** @82

应用逐项求导或逐项求积分等性质，求下列幂级数的和函数，并指出它们的定义域：

(1) $\sum\limits_{n=1}^{\infty}nx^n$；

(2) $\sum\limits_{n=0}^{\infty}\dfrac{x^{2n}}{2n+1}$；

(3) $\sum\limits_{n=1}^{\infty}(-1)^{n-1}n^2x^n$；

(4) $\sum\limits_{n=1}^{\infty}\dfrac{x^n}{n(n+1)}$；

(5) $\sum\limits_{n=0}^{\infty}n(n+1)x^n$；

(6) $1+\sum\limits_{n=1}^{\infty}\dfrac{x^{2n}}{(2n)!}$；

(7) $\sum\limits_{n=1}^{\infty}\dfrac{n+1}{n!}x^n$。

**习题 5** @82

设 $f(x)=\sum\limits_{n=0}^{\infty}a_nx^n$，则不论 $\sum\limits_{n=0}^{\infty}a_nx^n$ 在 $x=r$ 是否收敛，只要 $\sum\limits_{n=0}^{\infty}\dfrac{a_n}{n+1}x^{n+1}$ 在 $x=r$ 收敛，就成立

$$\int_0^rf(x)\,\mathrm{d}x=\sum_{n=0}^{\infty}\frac{a_n}{n+1}r^{n+1},$$

并由此证明：

$$\int_0^1\ln\frac{1}{1-x}\cdot\frac{\mathrm{d}x}{x}=\sum_{n=1}^{\infty}\frac{1}{n^2}.$$

**习题 6** @82

证明：

(1) $y=\sum\limits_{n=0}^{\infty}\dfrac{x^{4n}}{(4n)!}$ 满足方程 $y^{(4)}=y$；

(2) $y=\sum\limits_{n=0}^{\infty}\dfrac{x^n}{(n!)^2}$ 满足方程 $xy''+y'-y=0$。

**习题 7** @82

应用幂级数性质求下列级数的和：

(1) $\sum\limits_{n=1}^{\infty}(-1)^{n-1}\dfrac{n}{2^n}$；

(2) $\sum\limits_{n=1}^{\infty}\dfrac{1}{n\cdot2^n}$；

(3) $\sum\limits_{n=1}^{\infty}\dfrac{n(n+2)}{4^{n+1}}$；

(4) $\sum\limits_{n=0}^{\infty}\dfrac{(n+1)^2}{2^n}$；

(5) $\sum\limits_{n=0}^{\infty}(-1)^n\dfrac{1}{3^n(2n+1)}$；

(6) $\sum\limits_{n=2}^{\infty}(-1)^n\dfrac{1}{2^n(n^2-1)}$；

(7) $\sum\limits_{n=0}^{\infty}(-1)^n\dfrac{2^{n+1}}{n!}$。

**习题 8** @82

设正项级数 $\sum\limits_{n=1}^{\infty}a_n$ 发散，$A_n=\sum\limits_{k=1}^{n}a_k$，且 $\lim\limits_{n\to\infty}\dfrac{a_n}{A_n}=0$，求幂级数 $\sum\limits_{n=1}^{\infty}a_nx^n$ 的收敛半径。

### 10.4 函数的幂级数展开（p82–93）

**定义 (Taylor 系数与级数)** @83

假设函数 $f(x)$ 在 $x_0$ 的某个邻域 $O(x_0,r)$ 上可表示成幂级数

$$f(x)=\sum_{n=0}^{\infty}a_n(x-x_0)^n,\quad x\in O(x_0,r),$$

也就是说，$\sum\limits_{n=0}^{\infty}a_n(x-x_0)^n$ 在 $O(x_0,r)$ 上的和函数为 $f(x)$。根据幂级数的逐项可导性，$f(x)$ 必定在 $O(x_0,r)$ 上任意阶可导，且对一切 $k\in\mathbf{N}^*$，

$$f^{(k)}(x)=\sum_{n=k}^{\infty}n(n-1)\cdots(n-k+1)a_n(x-x_0)^{n-k}.$$

令 $x=x_0$，得到

$$a_k=\frac{f^{(k)}(x_0)}{k!},\quad k=0,1,2,\cdots,$$

也就是说，系数 $\{a_n\}$ 由和函数 $f(x)$ 惟一确定。我们称它们为 $f(x)$ 在 $x_0$ 的 **Taylor 系数**。

反过来，设函数 $f(x)$ 在 $x_0$ 的某个邻域 $O(x_0,r)$ 上任意阶可导，则能求出它在 $x_0$ 的 Taylor 系数 $a_n=\dfrac{f^{(n)}(x_0)}{n!}\ (n=0,1,2,\cdots)$，并作出幂级数

$$\sum_{n=0}^{\infty}\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n,$$

这一幂级数称为 $f(x)$ 在 $x_0$ 的 **Taylor 级数**。

**例 10.4.1 (Taylor 级数不收敛于函数)** @84

设

$$f(x)=\begin{cases}\mathrm{e}^{-\frac{1}{x^2}}, & x\neq 0,\\[4pt] 0, & x=0.\end{cases}$$

当 $x\neq 0$ 时，

$$f'(x)=\frac{2}{x^3}\mathrm{e}^{-\frac{1}{x^2}},\qquad f''(x)=\left(\frac{4}{x^6}-\frac{6}{x^4}\right)\mathrm{e}^{-\frac{1}{x^2}},\qquad \cdots,\qquad f^{(k)}(x)=P_{3k}\!\left(\frac{1}{x}\right)\mathrm{e}^{-\frac{1}{x^2}},$$

其中 $P_n(u)$ 是关于 $u$ 的 $n$ 次多项式。由此可以依次得到

$$f^{(k)}(0)=\lim_{x\to 0}\frac{f^{(k-1)}(x)-f^{(k-1)}(0)}{x}=\lim_{x\to 0}P_{3k-2}\!\left(\frac{1}{x}\right)\mathrm{e}^{-\frac{1}{x^2}}=0,$$

因此 $f(x)$ 在 $x=0$ 的 Taylor 级数为

$$0+0x+\frac{0}{2!}x^2+\frac{0}{3!}x^3+\cdots+\frac{0}{n!}x^n+\cdots,$$

它在 $(-\infty,+\infty)$ 上收敛于和函数 $S(x)=0$；但当 $x\neq 0$ 时 $S(x)\neq f(x)$。

这说明，一个任意阶可导的函数的 Taylor 级数并非一定能收敛于函数本身。

**注 (展开成幂级数的充要条件)** @84

在 §5.3 中已得到 Taylor 公式：设 $f(x)$ 在 $O(x_0,r)$ 有 $n+1$ 阶导数，则

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+r_n(x),$$

其中 $r_n(x)$ 是 $n$ 阶 Taylor 公式的余项。若 $f(x)$ 在 $O(x_0,r)$ 上任意阶可导，则上式对一切正整数 $n$ 成立，于是

$$f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$$

在 $O(x_0,\rho)\ (0<\rho\leqslant r)$ 成立的充分必要条件是

$$\lim_{n\to\infty}r_n(x)=0$$

对一切 $x\in O(x_0,\rho)$ 成立。这时称 $f(x)$ 在 $O(x_0,\rho)$ 可以**展开成幂级数**（或 Taylor 级数），或称 $\sum\limits_{n=0}^{\infty}\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 是 $f(x)$ 在 $O(x_0,\rho)$ 上的**幂级数展开**（或 Taylor 展开）。

**定理 10.4.1 (余项的积分形式)** @85

设 $f(x)$ 在 $O(x_0,r)$ 上任意阶可导，则

$$f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+r_n(x),\quad x\in O(x_0,r),$$

其中

$$r_n(x)=\frac{1}{n!}\int_{x_0}^{x}f^{(n+1)}(t)(x-t)^n\,\mathrm{d}t.$$

**注 (两种余项形式)** @86

对余项 $r_n(x)$ 的积分形式应用积分第一中值定理，考虑到当 $t\in[x_0,x]$（或 $[x,x_0]$）时 $(x-t)^n$ 保持定号，就有

$$r_n(x)=\frac{f^{(n+1)}(\xi)}{n!}\int_{x_0}^{x}(x-t)^n\,\mathrm{d}t=\frac{f^{(n+1)}(x_0+\theta(x-x_0))}{(n+1)!}(x-x_0)^{n+1},\quad 0\leqslant\theta\leqslant 1,$$

这就是已经知道的 **Lagrange 余项**；如果把 $f^{(n+1)}(t)(x-t)^n$ 看成一个函数，应用积分第一中值定理，则得

$$r_n(x)=\frac{f^{(n+1)}(\xi)(x-\xi)^n}{n!}\int_{x_0}^{x}\mathrm{d}t=\frac{f^{(n+1)}(x_0+\theta(x-x_0))}{n!}(1-\theta)^n(x-x_0)^{n+1},\quad 0\leqslant\theta\leqslant 1,$$

这一形式称为 **Cauchy 余项**。

**定理 (指数函数的展开式)** @86

$$\mathrm{e}^{x}=\sum_{n=0}^{\infty}\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots+\frac{x^n}{n!}+\cdots,\quad x\in(-\infty,+\infty).$$

证明用 Lagrange 余项：$r_n(x)=\dfrac{\mathrm{e}^{\theta x}}{(n+1)!}x^{n+1}$，于是 $\left|r_n(x)\right|\leqslant\dfrac{\mathrm{e}^{|x|}}{(n+1)!}\left|x\right|^{n+1}\to 0\ (n\to\infty)$ 对一切 $x\in(-\infty,+\infty)$ 成立。

**定理 (正弦函数的展开式)** @86

$$\sin x=\sum_{n=0}^{\infty}\frac{(-1)^n}{(2n+1)!}x^{2n+1}=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^n\frac{x^{2n+1}}{(2n+1)!}+\cdots,\quad x\in(-\infty,+\infty).$$

其 $2n+2$ 阶余项为

$$r_{2n+2}(x)=\frac{x^{2n+3}}{(2n+3)!}\sin\!\left(\theta x+\frac{2n+3}{2}\pi\right),\quad 0<\theta<1,$$

故 $\left|r_{2n+2}(x)\right|\leqslant\dfrac{\left|x\right|^{2n+3}}{(2n+3)!}\to 0\ (n\to\infty)$ 对一切 $x\in(-\infty,+\infty)$ 成立。

**定理 (余弦函数的展开式)** @87

$$\cos x=\sum_{n=0}^{\infty}\frac{(-1)^n}{(2n)!}x^{2n}=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+(-1)^n\frac{x^{2n}}{(2n)!}+\cdots,\quad x\in(-\infty,+\infty).$$

**定理 (arctan 与对数展开)** @87

$$\arctan x=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{2n-1}x^{2n-1}=x-\frac{x^3}{3}+\frac{x^5}{5}-\cdots+(-1)^n\frac{x^{2n+1}}{2n+1}+\cdots,\quad x\in[-1,1];$$

$$\ln(1+x)=\sum_{n=1}^{\infty}\frac{(-1)^{n-1}}{n}x^n=x-\frac{x^2}{2}+\frac{x^3}{3}-\frac{x^4}{4}+\cdots+(-1)^{n-1}\frac{x^n}{n}+\cdots,\quad x\in(-1,1].$$

这两式由例 10.3.4 与例 10.3.5 的讨论得到（先逐项积分，再由和函数在端点的连续性把收敛范围扩大）。

**定理 (二项式级数)** @87

设 $\alpha\neq 0$ 是任意实数，则

$$(1+x)^{\alpha}=1+\sum_{n=1}^{\infty}\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n.$$

利用第五章的记号

$$\binom{\alpha}{n}=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}\ (n=1,2,\cdots),\qquad \binom{\alpha}{0}=1,$$

即 $(1+x)^{\alpha}=\sum\limits_{n=0}^{\infty}\dbinom{\alpha}{n}x^n$。由 d'Alembert 判别法，

$$\lim_{n\to\infty}\left|\binom{\alpha}{n+1}\Big/\binom{\alpha}{n}\right|=\lim_{n\to\infty}\left|\frac{\alpha-n}{n+1}\right|=1,$$

故该 Taylor 级数的收敛半径为 $R=1$。

当 $\alpha$ 是正整数 $m$ 时，$f(x)=(1+x)^m=1+mx+\dfrac{m(m-1)}{2}x^2+\cdots+mx^{m-1}+x^m$，其 Taylor 展开就是二项式展开，只有有限个项。

**注 (二项式级数的收敛范围)** @89

把 $x=\pm 1$ 代入，记所得数项级数为 $\sum\limits_{n=0}^{\infty}u_n$：

（i）$\alpha\leqslant -1$。这时 $\left|u_n\right|=\left|\dbinom{\alpha}{n}\right|\geqslant\dfrac{1\cdot 2\cdots n}{n!}=1$，故 $\sum\limits_{n=0}^{\infty}u_n$ 发散，收敛范围是 $(-1,1)$。

（ii）$-1<\alpha<0$。当 $x=1$ 时 $\sum\limits_{n=0}^{\infty}u_n$ 为交错级数，由 $0<\left|\dfrac{\alpha-n}{n+1}\right|<1$ 知 $\left|u_n\right|>\left|u_{n+1}\right|$，且

$$\left|u_n\right|=\left(1-\frac{1+\alpha}{1}\right)\left(1-\frac{1+\alpha}{2}\right)\cdots\left(1-\frac{1+\alpha}{n}\right)=\prod_{k=1}^{n}\left(1-\frac{1+\alpha}{k}\right)\to 0\quad(n\to\infty),$$

故收敛；当 $x=-1$ 时 $\sum\limits_{n=0}^{\infty}u_n$ 为正项级数，且

$$\left|u_n\right|=\left|\binom{\alpha}{n}\right|=\left|\alpha\right|\cdot\frac{1-\alpha}{1}\cdot\frac{2-\alpha}{2}\cdots\frac{n-1-\alpha}{n-1}\cdot\frac{1}{n}>\frac{\left|\alpha\right|}{n},$$

由 $\sum\limits_{n=1}^{\infty}\dfrac{\left|\alpha\right|}{n}$ 发散知 $\sum\limits_{n=0}^{\infty}u_n$ 发散。因此收敛范围是 $(-1,1]$。

（iii）$\alpha>0$。对一般项取绝对值后应用 Raabe 判别法（定理 9.3.5），

$$\lim_{n\to\infty}n\left(\left|\frac{u_n}{u_{n+1}}\right|-1\right)=\lim_{n\to\infty}n\left(\frac{n+1}{n-\alpha}-1\right)=\lim_{n\to\infty}\frac{n(1+\alpha)}{n-\alpha}=1+\alpha>1,$$

故 $\sum\limits_{n=0}^{\infty}u_n$ 绝对收敛，收敛范围是 $[-1,1]$。

归纳起来，当 $\alpha$ 不为 $0$ 和正整数时，

$$(1+x)^{\alpha}=\sum_{n=0}^{\infty}\binom{\alpha}{n}x^n,\qquad\begin{cases}x\in(-1,1), & \text{当}\ \alpha\leqslant -1,\\[4pt] x\in(-1,1], & \text{当}\ -1<\alpha<0,\\[4pt] x\in[-1,1], & \text{当}\ \alpha>0.\end{cases}$$

**定理 (arcsin 的展开式)** @89

$$\arcsin x=x+\sum_{n=1}^{\infty}\frac{(2n-1)!!}{(2n)!!}\cdot\frac{x^{2n+1}}{2n+1},\quad x\in[-1,1].$$

证明由二项式级数出发：当 $x\in(-1,1)$ 时，

$$\frac{1}{\sqrt{1-x^2}}=\left(1-x^2\right)^{-\frac{1}{2}}=\sum_{n=0}^{\infty}\binom{-\frac{1}{2}}{n}\left(-x^2\right)^n=1+\frac{1}{2}x^2+\frac{3}{8}x^4+\cdots+\frac{(2n-1)!!}{(2n)!!}x^{2n}+\cdots,$$

两边从 $0$ 到 $x$ 逐项积分，并注意 $\int_0^x\dfrac{\mathrm{d}t}{\sqrt{1-t^2}}=\arcsin x$，即得。至于幂级数在端点 $x=\pm 1$ 的收敛性，已在例 9.3.8 中用 Raabe 判别法证明。

特别取 $x=1$，得到关于 $\pi$ 的另一个级数表示：

$$\frac{\pi}{2}=1+\sum_{n=1}^{\infty}\frac{(2n-1)!!}{(2n)!!}\cdot\frac{1}{2n+1}.$$

**例 10.4.2 (平方倒数函数的展开)** @90

求 $f(x)=\dfrac{1}{x^2}$ 在 $x=1$ 的幂级数展开。

当 $\left|x-1\right|<1$ 时，

$$\frac{1}{x}=\frac{1}{1+(x-1)}=\sum_{n=0}^{\infty}(-1)^n(x-1)^n,$$

对等式两边求导，应用幂级数的逐项可导性，

$$-\frac{1}{x^2}=\sum_{n=1}^{\infty}(-1)^n n(x-1)^{n-1},$$

于是得到

$$\frac{1}{x^2}=\sum_{n=0}^{\infty}(-1)^n(n+1)(x-1)^n,\quad x\in(0,2).$$

**例 10.4.3 (有理函数的展开)** @90

求 $f(x)=\dfrac{1}{3+5x-2x^2}$ 在 $x=0$ 的幂级数展开。

$f(x)=\dfrac{1}{(3-x)(1+2x)}=\dfrac{1}{7}\left(\dfrac{1}{3-x}+\dfrac{2}{1+2x}\right)$

$$=\frac{1}{7}\left(\frac{1}{3}\sum_{n=0}^{\infty}\left(\frac{x}{3}\right)^n+2\sum_{n=0}^{\infty}(-2x)^n\right)=\frac{1}{7}\sum_{n=0}^{\infty}\left[\frac{1}{3^{n+1}}-(-2)^{n+1}\right]x^n.$$

由于 $\dfrac{1}{3-x}$ 的展开的收敛范围是 $(-3,3)$，$\dfrac{2}{1+2x}$ 的展开的收敛范围是 $\left(-\dfrac{1}{2},\dfrac{1}{2}\right)$，因此 $f(x)$ 的幂级数展开在 $\left(-\dfrac{1}{2},\dfrac{1}{2}\right)$ 成立。

**注 (乘积与待定系数法)** @90

设 $f(x)$ 的幂级数展开为 $\sum\limits_{n=0}^{\infty}a_nx^n$，收敛半径为 $R_1$；$g(x)$ 的展开为 $\sum\limits_{n=0}^{\infty}b_nx^n$，收敛半径为 $R_2$，则 $f(x)g(x)$ 的展开就是它们的 Cauchy 乘积：

$$f(x)g(x)=\left(\sum_{n=0}^{\infty}a_nx^n\right)\left(\sum_{n=0}^{\infty}b_nx^n\right)=\sum_{n=0}^{\infty}c_nx^n,$$

其中 $c_n=\sum\limits_{k=0}^{n}a_kb_{n-k}$，$\left|x\right|<\min\{R_1,R_2\}$。

当 $b_0\neq 0$ 时，可以通过待定系数法求 $\dfrac{f(x)}{g(x)}$ 的展开：设 $\dfrac{f(x)}{g(x)}=\sum\limits_{n=0}^{\infty}c_nx^n$，则

$$\left(\sum_{n=0}^{\infty}b_nx^n\right)\left(\sum_{n=0}^{\infty}c_nx^n\right)=\sum_{n=0}^{\infty}a_nx^n,$$

分离 $x$ 的各次幂的系数，可依次得到

$$b_0c_0=a_0\ \Rightarrow\ c_0=\frac{a_0}{b_0},\qquad b_0c_1+b_1c_0=a_1\ \Rightarrow\ c_1=\frac{a_1-b_1c_0}{b_0},$$

$$b_0c_2+b_1c_1+b_2c_0=a_2\ \Rightarrow\ c_2=\frac{a_2-b_1c_1-b_2c_0}{b_0},\qquad\cdots$$

一直继续下去，可求得所有的 $c_n$。

**例 10.4.4 (指数与正弦之积的展开)** @91

求 $\mathrm{e}^x\sin x$ 在 $x=0$ 的幂级数展开（到 $x^5$）。

$$\mathrm{e}^x\sin x=\left(1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{x^4}{4!}+\cdots\right)\left(x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots\right)=x+x^2+\frac{1}{3}x^3-\frac{1}{30}x^5+\cdots,$$

上述展开对一切 $x\in(-\infty,+\infty)$ 都成立。

**例 10.4.5 (正切函数的展开)** @91

求 $\tan x$ 在 $x=0$ 的幂级数展开（到 $x^5$）。

由于 $\tan x$ 是奇函数，可以令

$$\tan x=\frac{\sin x}{\cos x}=c_1x+c_3x^3+c_5x^5+\cdots.$$

于是

$$\left(c_1x+c_3x^3+c_5x^5+\cdots\right)\left(1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots\right)=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots,$$

比较等式两端 $x$、$x^3$ 与 $x^5$ 的系数，得到 $c_1=1,\ c_3=\dfrac{1}{3},\ c_5=\dfrac{2}{15}$，因此

$$\tan x=x+\frac{1}{3}x^3+\frac{2}{15}x^5+\cdots.$$

**注 (代入法求展开)** @91

对上例还可用“代入法”求解：在

$$\frac{1}{1-u}=\sum_{n=0}^{\infty}u^n=1+u+u^2+\cdots$$

中，以 $u=\dfrac{x^2}{2!}-\dfrac{x^4}{4!}+\cdots$ 代入，可得

$$\frac{1}{\cos x}=1+\left(\frac{x^2}{2!}-\frac{x^4}{4!}+\cdots\right)+\left(\frac{x^2}{2!}-\frac{x^4}{4!}+\cdots\right)^2+\cdots=1+\frac{1}{2}x^2+\frac{5}{24}x^4+\cdots,$$

然后求 $\sin x$ 与 $\dfrac{1}{\cos x}$ 的 Cauchy 乘积，同样得到 $\tan x$ 的展开。

需要指出，用上述方法作 Taylor 展开，无法同时得到其幂级数的收敛范围，只能知道在 $x=0$ 的小邻域中展开是成立的。（事实上，$\tan x$ 的展开的收敛范围是 $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$，其证明需要用到复变函数的知识。）

上面介绍的“代入法”经常用于复合函数，例如 $\mathrm{e}^{f(x)}$、$\ln(1+f(x))$ 等函数的求幂级数展开问题。

**例 10.4.6 (正弦商的对数展开)** @92

求 $\ln\dfrac{\sin x}{x}$ 在 $x=0$ 的幂级数展开（到 $x^4$），其中函数 $\dfrac{\sin x}{x}$ 应理解为

$$f(x)=\begin{cases}\dfrac{\sin x}{x}, & x\neq 0,\\[6pt] 1, & x=0.\end{cases}$$

首先，利用 $\sin x$ 的幂级数展开，可以得到

$$\frac{\sin x}{x}=1-\frac{x^2}{3!}+\frac{x^4}{5!}-\cdots.$$

另外，

$$\ln(1+u)=u-\frac{u^2}{2}+\frac{u^3}{3}-\cdots,$$

将 $u=-\dfrac{x^2}{3!}+\dfrac{x^4}{5!}-\cdots$ 代入上式，即得

$$\ln\frac{\sin x}{x}=\left(-\frac{x^2}{3!}+\frac{x^4}{5!}-\cdots\right)-\frac{1}{2}\left(-\frac{x^2}{3!}+\frac{x^4}{5!}-\cdots\right)^2+\cdots=-\frac{x^2}{6}-\frac{x^4}{180}-\cdots.$$

**注 (利用展开式求级数和)** @92

在例 9.5.7 中已得到等式

$$\frac{\sin x}{x}=\prod_{n=1}^{\infty}\left(1-\frac{x^2}{n^2\pi^2}\right),$$

两边取对数，再将 $\ln\left(1-\dfrac{x^2}{n^2\pi^2}\right)$ 展开成幂级数，

$$\ln\frac{\sin x}{x}=\sum_{n=1}^{\infty}\ln\left(1-\frac{x^2}{n^2\pi^2}\right)=-\sum_{n=1}^{\infty}\left(\frac{x^2}{n^2\pi^2}+\frac{1}{2}\frac{x^4}{n^4\pi^4}+\cdots\right).$$

与例 10.4.6 的结果相比较，它们的 $x^2$ 系数、$x^4$ 系数都对应相等，于是得到

$$\sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{\pi^2}{6},\qquad \sum_{n=1}^{\infty}\frac{1}{n^4}=\frac{\pi^4}{90}.$$

计算时若更精细些，即将 $\ln\dfrac{\sin x}{x}$ 的展开计算到 $x^6,x^8,\cdots$，还可以获得 $\sum\limits_{n=1}^{\infty}\dfrac{1}{n^6},\sum\limits_{n=1}^{\infty}\dfrac{1}{n^8},\cdots$ 的精确值。

**例 10.4.7 (定积分的近似计算)** @92

计算 $I=\displaystyle\int_0^1\mathrm{e}^{-x^2}\,\mathrm{d}x$，要求精确到 $0.0001$。

由于无法将 $\mathrm{e}^{-x^2}$ 的原函数用初等函数表示出来，因而不能用 Newton-Leibniz 公式直接计算，但应用函数的幂级数展开可以算出它的近似值，并精确到任意事先要求的程度。

函数 $\mathrm{e}^{-x^2}$ 的幂级数展开为

$$\mathrm{e}^{-x^2}=1-x^2+\frac{x^4}{2!}-\frac{x^6}{3!}+\frac{x^8}{4!}-\cdots,\quad x\in(-\infty,+\infty).$$

从 $0$ 到 $1$ 逐项积分，得

$$I=\int_0^1\mathrm{e}^{-x^2}\,\mathrm{d}x=1-\frac{1}{3}+\frac{1}{10}-\frac{1}{42}+\frac{1}{216}-\frac{1}{1320}+\frac{1}{9360}-\frac{1}{75600}+\cdots,$$

这是一个 Leibniz 级数，其误差不超过被舍去部分的第一项的绝对值（见定理 9.4.2 的注）。由于

$$\frac{1}{75600}<1.5\times 10^{-5},$$

因此前面 $7$ 项之和具有四位有效数字，所以

$$I=\int_0^1\mathrm{e}^{-x^2}\,\mathrm{d}x\approx 0.7486.$$

**例 10.4.8 (圆周率的级数计算)** @93

在例 10.3.4 中得到

$$\arctan x=x-\frac{x^3}{3}+\frac{x^5}{5}-\frac{x^7}{7}+\cdots,\quad x\in[-1,1],$$

取 $x=1$，则得到

$$\frac{\pi}{4}=1-\frac{1}{3}+\frac{1}{5}-\frac{1}{7}+\cdots.$$

理论上，上式可用来计算 $\pi$ 的近似值，但由于这个级数收敛速度太慢，要达到一定精确度计算量比较大。如果取 $x=\dfrac{1}{\sqrt{3}}$，则可得到

$$\frac{\pi}{6}=\frac{1}{\sqrt{3}}\left(1-\frac{1}{3\cdot 3}+\frac{1}{5\cdot 3^2}-\frac{1}{7\cdot 3^3}+\cdots\right),$$

或

$$\pi=2\sqrt{3}\left(1-\frac{1}{3\cdot 3}+\frac{1}{5\cdot 3^2}-\frac{1}{7\cdot 3^3}+\cdots-\frac{1}{19\cdot 3^9}+\cdots\right).$$

这一级数的收敛速度就快得多了。它也是一个 Leibniz 级数，其误差不超过被舍去部分的第一项的绝对值。由于 $\dfrac{2\sqrt{3}}{19\cdot 3^9}<10^{-5}$，所以前 $9$ 项之和已经精确到小数点后第四位，即

$$\pi\approx 3.1416.$$

#### 习题（p93–94）

**习题 1** @93

求下列函数在指定点的 Taylor 展开，并确定它们的收敛范围：

(1) $1+2x-3x^2+5x^3$，$x_0=1$；

(2) $\dfrac{1}{x^2}$，$x_0=-1$；

(3) $\dfrac{x}{2-x-x^2}$，$x_0=0$；

(4) $\sin x$，$x_0=\dfrac{\pi}{6}$；

(5) $\ln x$，$x_0=2$；

(6) $\sqrt[3]{4-x^2}$，$x_0=0$；

(7) $\dfrac{x-1}{x+1}$，$x_0=1$；

(8) $(1+x)\ln(1-x)$，$x_0=0$；

(9) $\ln\sqrt{\dfrac{1+x}{1-x}}$，$x_0=0$；

(10) $\dfrac{\mathrm{e}^{-x}}{1-x}$，$x_0=0$。

**习题 2** @94

求下列函数在 $x_0=0$ 的 Taylor 展开：

(1) $\dfrac{x}{\sin x}$ 至 $x^4$；

(2) $\mathrm{e}^{\sin x}$ 至 $x^4$；

(3) $\ln\cos x$ 至 $x^6$；

(4) $\sqrt{\dfrac{1+x}{1-x}}$ 至 $x^4$。

**习题 3** @94

利用幂级数展开，计算下列积分，要求精确到 $0.001$：

(1) $\int_0^1\dfrac{\sin x}{x}\,\mathrm{d}x$；

(2) $\int_0^1\cos x^2\,\mathrm{d}x$；

(3) $\int_0^{\frac{1}{2}}\dfrac{\arctan x}{x}\,\mathrm{d}x$；

(4) $\int_2^{+\infty}\dfrac{\mathrm{d}x}{1+x^3}$。

**习题 4** @94

应用 $\dfrac{\mathrm{e}^x-1}{x}$ 在 $x=0$ 的幂级数展开，证明：

$$\sum_{n=1}^{\infty}\frac{n}{(n+1)!}=1.$$

**习题 5** @94

求下列函数项级数的和函数：

(1) $\sum\limits_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{n(n+1)}\left(\dfrac{2+x}{2-x}\right)^{2n}$；

(2) $\sum\limits_{n=1}^{\infty}\left(1+\dfrac{1}{2}+\cdots+\dfrac{1}{n}\right)x^n$。

**习题 6** @94

设 $\{a_n\}$ 是等差数列，$b>1$，求级数 $\sum\limits_{n=1}^{\infty}\dfrac{a_n}{b^n}$ 的和。

**习题 7** @94

利用幂级数展开，计算 $\int_0^1\dfrac{\ln x}{1-x^2}\,\mathrm{d}x$。

**习题 8** @94

(1) 应用 $\dfrac{\pi}{4}=\arctan\dfrac{1}{2}+\arctan\dfrac{1}{3}$，计算 $\pi$ 的值，要求精确到 $10^{-4}$；

(2) 应用 $\dfrac{\pi}{6}=\arcsin\dfrac{1}{2}$，计算 $\pi$ 的值，要求精确到 $10^{-4}$。

**习题 9** @94

利用幂级数展开，计算 $\int_1^3\mathrm{e}^{-\frac{1}{x}}\,\mathrm{d}x$ 的值，要求精确到 $10^{-4}$。

### 10.5 用多项式逼近连续函数（p94–96）

**定义 10.5.1 (多项式一致逼近)** @94

设函数 $f(x)$ 在闭区间 $[a,b]$ 上有定义，如果存在多项式序列 $\{P_n(x)\}$ 在 $[a,b]$ 上一致收敛于 $f(x)$，则称 $f(x)$ 在这闭区间上**可以用多项式一致逼近**。

应用分析语言，“$f(x)$ 在 $[a,b]$ 上可以用多项式一致逼近”可等价表述为：对任意给定的 $\varepsilon>0$，存在多项式 $P(x)$，使得

$$|P(x)-f(x)|<\varepsilon$$

对一切 $x\in[a,b]$ 成立。

**注 (幂级数逼近的局限)** @95

也许读者会认为这个问题很简单：只要将 $f(x)$ 在 $[a,b]$ 上展开成幂级数

$$f(x)=\sum_{n=0}^{\infty}a_n(x-x_0)^n,\quad x\in[a,b],$$

然后令其部分和函数（多项式）

$$S_n(x)=\sum_{k=0}^{n}a_k(x-x_0)^k,$$

$f(x)$ 在 $[a,b]$ 上不就可以由多项式序列 $\{S_n(x)\}$ 一致逼近了吗？

但是这么做需要函数具有很好的分析性质，因为一个函数能展开成幂级数的必要条件之一是它任意次可导，而对仅要求“一个函数可以用多项式一致逼近”来说，这个条件实在是过分强了。究其原因，幂级数的部分和函数序列只是多项式序列的一种特殊情况，即对任意正整数 $n$，$n$ 次多项式 $S_n(x)$ 只能是在 $n-1$ 次多项式 $S_{n-1}(x)$ 的基础上增加一项 $a_n(x-x_0)^n$，而不能更改 $S_{n-1}(x)$ 的任何一项，这样，留下的活动余地就极其有限，因此不得不对函数提出较高的要求。

如果不是用幂级数，而是用一般的多项式序列来逼近，则对函数的要求就可以弱得多。事实上，Weierstrass 首先证明了：闭区间 $[a,b]$ 上任意连续函数 $f(x)$ 都可以用多项式一致逼近。这一定理的证法很多，以下证明是由苏联数学家 Korovkin 在 1953 年给出的。

**定理 10.5.1 (Weierstrass 第一逼近定理)** @95

设 $f(x)$ 是闭区间 $[a,b]$ 上的连续函数，则对任意给定的 $\varepsilon>0$，存在多项式 $P(x)$，使得

$$|P(x)-f(x)|<\varepsilon$$

对一切 $x\in[a,b]$ 成立。

**注 (Bernstein 多项式)** @96

设 $X$ 是 $[0,1]$ 上连续函数全体构成的集合，$Y$ 是多项式全体构成的集合，定义映射 $B_n:X\to Y$：

$$f(t)\mapsto B_n(f,x)=\sum_{k=0}^{n}f\!\left(\frac{k}{n}\right)\mathrm{C}_n^{k}x^{k}(1-x)^{n-k}.$$

这里 $B_n(f,x)$ 表示 $f\in X$ 在映射 $B_n$ 作用下的像，它是以 $x$ 为变量的 $n$ 次多项式，称为 **Bernstein 多项式**。

映射 $B_n$ 具有以下基本性质：

（1）$B_n$ 是线性映射，即对于任意 $f,g\in X$ 及 $\alpha,\beta\in\mathbf{R}$，

$$B_n(\alpha f+\beta g,x)=\alpha B_n(f,x)+\beta B_n(g,x);$$

（2）$B_n$ 具有单调性，即对于任意 $f,g\in X$，若 $f(t)\ge g(t)$ 对一切 $t\in[0,1]$ 成立，则

$$B_n(f,x)\ge B_n(g,x)$$

对一切 $x\in[0,1]$ 成立；

（3）

$$B_n(1,x)=1,\qquad B_n(t,x)=x,\qquad B_n(t^2,x)=x^2+\frac{x-x^2}{n}.$$

**注 (定理的等价表述)** @96

定理 10.5.1 还可以表述为：设 $f$ 在 $[a,b]$ 上连续，则它的 Bernstein 多项式序列 $\{B_n(f,x)\}$ 在 $[a,b]$ 上一致收敛于 $f$。

#### 习题（p96–97）

**习题 1** @96

求 $f(x)=x^3$ 的 Bernstein 多项式 $B_n(f,x)$。

**习题 2** @96

设 $f(x)=\sqrt{x}$，$x\in[0,1]$，求它的四次 Bernstein 多项式 $B_4(f,x)$。

**习题 3** @96

设 $f(x)$ 在 $[a,b]$ 上连续，证明：对任意给定的 $\varepsilon>0$，存在有理系数多项式 $P(x)$，使得

$$|P(x)-f(x)|<\varepsilon$$

对一切 $x\in[a,b]$ 成立。

**习题 4** @96

设 $f(x)$ 在 $[a,b]$ 上连续，且对任一多项式 $g(x)$ 成立

$$\int_a^bf(x)g(x)\,\mathrm{d}x=0,$$

证明：在 $[a,b]$ 上成立 $f(x)=0$。

**习题 5** @97

设 $P_0(x)=0$，$P_{n+1}(x)=P_n(x)+\dfrac{x^2-P_n^2(x)}{2}\ (n=0,1,2,\cdots)$，证明：$\{P_n(x)\}$ 在 $[-1,1]$ 上一致收敛于 $|x|$。

## 第11章 Euclid 空间上的极限和连续

### 11.1 Euclid 空间上的基本定理（p98–106）

**定义 (Euclid 空间)** @99

记 $\mathbb{R}$ 为实数全体，定义 $n$ 个 $\mathbb{R}$ 的 Descartes 乘积集为$$\mathbb{R}^n=\mathbb{R}\times\mathbb{R}\times\cdots\times\mathbb{R}=\{(x_1,x_2,\cdots,x_n)\mid x_i\in\mathbb{R},\ i=1,2,\cdots,n\}.$$

$\mathbb{R}^n$ 中的元素 $x=(x_1,x_2,\cdots,x_n)$ 称为**向量**或**点**，$x_i$ 称为 $x$ 的第 $i$ 个**坐标**。特别地，$\mathbb{R}^n$ 中的零元素记为 $\mathbf{0}=(0,0,\cdots,0)$。

设 $x=(x_1,x_2,\cdots,x_n)$，$y=(y_1,y_2,\cdots,y_n)$ 为 $\mathbb{R}^n$ 中任意两个向量，$\lambda$ 为任意实数，定义 $\mathbb{R}^n$ 中的加法和数乘运算：$$x+y=(x_1+y_1,x_2+y_2,\cdots,x_n+y_n),\qquad \lambda x=(\lambda x_1,\lambda x_2,\cdots,\lambda x_n),$$$\mathbb{R}^n$ 就成为向量空间。

如果再在 $\mathbb{R}^n$ 上引入内积运算$$\langle x,y\rangle=x_1y_1+x_2y_2+\cdots+x_ny_n=\sum_{k=1}^{n}x_ky_k,$$那么它就被称为 **Euclid 空间**。

**命题 (内积的基本性质)** @99

设 $x,y,z\in\mathbb{R}^n$，$\lambda,\mu\in\mathbb{R}$，则内积满足

1°（正定性）$\langle x,x\rangle\geqslant 0$，而 $\langle x,x\rangle=0$ 当且仅当 $x=\mathbf{0}$；

2°（对称性）$\langle x,y\rangle=\langle y,x\rangle$；

3°（线性性）$\langle \lambda x+\mu y,z\rangle=\lambda\langle x,z\rangle+\mu\langle y,z\rangle$；

4°（Schwarz 不等式）$\langle x,y\rangle^2\leqslant\langle x,x\rangle\langle y,y\rangle$。

**定义 11.1.1 (距离与 Euclid 范数)** @99

Euclid 空间 $\mathbb{R}^n$ 中任意两点 $x=(x_1,x_2,\cdots,x_n)$ 和 $y=(y_1,y_2,\cdots,y_n)$ 的距离定义为$$\|x-y\|=\sqrt{(x_1-y_1)^2+(x_2-y_2)^2+\cdots+(x_n-y_n)^2};$$并称$$\|x\|=\sqrt{\langle x,x\rangle}=\sqrt{\sum_{k=1}^{n}x_k^2}$$为 $x$ 的 **Euclid 范数**（简称**范数**）。

显然，$x$ 的范数 $\|x\|$ 就是 $x$ 到 $\mathbf{0}$ 的距离（即 $x$ 的模长）。

**定理 11.1.1 (距离的基本性质)** @99

距离满足以下性质：

（1）（正定性）$\|x-y\|\geqslant 0$，而 $\|x-y\|=0$ 当且仅当 $x=y$；

（2）（对称性）$\|x-y\|=\|y-x\|$；

（3）（三角不等式）$\|x-z\|\leqslant\|x-y\|+\|y-z\|$。

**定义 11.1.2 ($\delta$ 邻域)** @100

设 $a=(a_1,a_2,\cdots,a_n)\in\mathbb{R}^n$，$\delta>0$，则点集$$O(a,\delta)=\{x\in\mathbb{R}^n\mid \|x-a\|<\delta\}=\left\{x\in\mathbb{R}^n\ \middle|\ \sqrt{(x_1-a_1)^2+(x_2-a_2)^2+\cdots+(x_n-a_n)^2}<\delta\right\}$$称为点 $a$ 的 $\delta$ **邻域**，$a$ 称为这个邻域的**中心**，$\delta$ 称为邻域的**半径**。

特别地，$O(a,\delta)$ 在 $\mathbb{R}$ 上就是开区间，在 $\mathbb{R}^2$ 上是开圆盘，在 $\mathbb{R}^3$ 上则是开球。

**定义 11.1.3 (点列的极限)** @100

设 $\{x_k\}$ 是 $\mathbb{R}^n$ 中的一个点列。若存在定点 $a\in\mathbb{R}^n$，对于任意给定的 $\varepsilon>0$，存在正整数 $K$，使得当 $k>K$ 时，$$\|x_k-a\|<\varepsilon\quad(\text{即 }x_k\in O(a,\varepsilon)),$$则称点列 $\{x_k\}$ **收敛于** $a$，记为 $\lim\limits_{k\to\infty}x_k=a$，而称 $a$ 为点列 $\{x_k\}$ 的**极限**。

一个点列不收敛就称其**发散**。

**定理 11.1.2 (点列收敛的分量刻画)** @100

设 $x_k=(x_k^1,x_k^2,\cdots,x_k^n)$，$a=(a_1,a_2,\cdots,a_n)$，则 $\lim\limits_{k\to\infty}x_k=a$ 的充分必要条件是$$\lim_{k\to\infty}x_k^i=a_i\quad(i=1,2,\cdots,n).$$

**定义 11.1.4 (有界集)** @100

设 $S$ 是 $\mathbb{R}^n$ 上的点集。若存在正数 $M$，使得对于任意 $x\in S$，$$\|x\|\leqslant M,$$（或等价地，存在正数 $M'$ 使得 $S\subset O(\mathbf{0},M')$）则称 $S$ 为**有界集**。

**定义 (内点、外点、边界点)** @100

设 $S$ 是 $\mathbb{R}^n$ 上的点集，它在 $\mathbb{R}^n$ 上的补集 $\mathbb{R}^n\setminus S$ 记为 $S^c$。对于任意 $x\in\mathbb{R}^n$，从其邻域与 $S$ 的关系来分，无非是下列三种情况之一：

（1）存在 $x$ 的一个 $\delta$ 邻域 $O(x,\delta)$ 完全落在 $S$ 中（注意：这时 $x$ 必属于 $S$），这时称 $x$ 是 $S$ 的**内点**。$S$ 的内点全体称为 $S$ 的**内部**，记为 $S^\circ$；

（2）存在 $x$ 的一个 $\delta$ 邻域 $O(x,\delta)$ 完全不落在 $S$ 中，这时称 $x$ 是 $S$ 的**外点**；

（3）不存在 $x$ 的具有上述性质的 $\delta$ 邻域，即 $x$ 的任意 $\delta$ 邻域既包含 $S$ 中的点，又包含不属于 $S$ 的点，那么就称 $x$ 是 $S$ 的**边界点**。$S$ 的边界点的全体称为 $S$ 的**边界**，记为 $\partial S$。

要注意的是，内点必属于 $S$，外点必不属于 $S$（或者说必属于 $S^c$），但边界点可能属于 $S$，也可能不属于 $S$。

**定义 (孤立点与聚点)** @101

若存在 $x$ 的一个邻域，其中只有 $x$ 点属于 $S$，则称 $x$ 是 $S$ 的**孤立点**。显然，孤立点必是边界点。

若 $x$ 的任意邻域都含有 $S$ 中的无限个点，则称 $x$ 是 $S$ 的**聚点**。$S$ 的聚点的全体记为 $S'$。显然，$S$ 的内点必是 $S$ 的聚点；$S$ 的边界点，只要不是 $S$ 的孤立点，也必是 $S$ 的聚点。因此 $S$ 的聚点可能属于 $S$，也可能不属于 $S$。例如在 $\mathbb{R}$ 中，$0$ 是点集 $\left\{\dfrac{1}{n}\ \middle|\ n=1,2,\cdots\right\}$ 的聚点，但它不属于这个点集。

**定理 11.1.3 (聚点的点列刻画)** @101

$x$ 是点集 $S\,(\subset\mathbb{R}^n)$ 的聚点的充分必要条件是：存在点列 $\{x_k\}$ 满足 $x_k\in S$，$x_k\neq x\ (k=1,2,\cdots)$，使得 $\lim\limits_{k\to\infty}x_k=x$。

**定义 11.1.5 (开集、闭集与闭包)** @101

设 $S$ 是 $\mathbb{R}^n$ 上的点集。若 $S$ 中的每一个点都是它的内点，则称 $S$ 为**开集**；若 $S$ 中包含了它的所有的聚点，则称 $S$ 为**闭集**。

$S$ 与它的聚点全体 $S'$ 的并集称为 $S$ 的**闭包**，记为 $\overline{S}$。

**例 11.1.1 (圆环的内外与闭包)** @101

在 $\mathbb{R}^2$ 上，设$$S=\{(x,y)\mid 1\leqslant x^2+y^2<4\},$$那么$$S^\circ=\{(x,y)\mid 1<x^2+y^2<4\};$$$$\partial S=\{(x,y)\mid x^2+y^2=1\}\cup\{(x,y)\mid x^2+y^2=4\};$$$$S'=\{(x,y)\mid 1\leqslant x^2+y^2\leqslant 4\}=\overline{S}.$$

**例 11.1.2 (邻域是开集)** @101

证明邻域是开集。即：设邻域为 $O(a,r)$，$q$ 为 $O(a,r)$ 上的任一点，则 $\|q-a\|<r$，因此存在正数 $h$ 使得 $\|q-a\|<r-h$，于是对任意 $x\in O(q,h)$ 成立 $\|x-a\|\leqslant\|x-q\|+\|q-a\|<r$，即 $q$ 是 $O(a,r)$ 的内点，由定义，$O(a,r)$ 是开集。

**例 ($n$ 维矩形与 $n$ 维球)** @102

集合 $\{x\in\mathbb{R}^n\mid a_i<x_i<b_i,\ i=1,2,\cdots,n\}$ 和 $\left\{x\in\mathbb{R}^n\ \middle|\ \sum\limits_{i=1}^{n}(x_i-a_i)^2<r^2\right\}$ 都是开集，它们分别称为 **$n$ 维开矩形**和 **$n$ 维开球**；集合 $\{x\in\mathbb{R}^n\mid a_i\leqslant x_i\leqslant b_i,\ i=1,2,\cdots,n\}$ 和 $\left\{x\in\mathbb{R}^n\ \middle|\ \sum\limits_{i=1}^{n}(x_i-a_i)^2\leqslant r^2\right\}$ 都是闭集，它们分别称为 **$n$ 维闭矩形**和 **$n$ 维闭球**。

**定理 11.1.4 (闭集与开集的对偶)** @102

$\mathbb{R}^n$ 上的点集 $S$ 为闭集的充分必要条件是 $S^c$ 是开集。

**推论 (开集的补集刻画)** @102

$\mathbb{R}^n$ 上的点集 $S$ 为开集的充分必要条件是 $S^c$ 是闭集。

**引理 11.1.1 (De Morgan 公式)** @102

设 $\{S_\alpha\}$ 是 $\mathbb{R}^n$ 中的一组（有限或无限多个）子集，则

（1）$\left(\bigcup_{\alpha}S_\alpha\right)^c=\bigcap_{\alpha}S_\alpha^{\,c}$；

（2）$\left(\bigcap_{\alpha}S_\alpha\right)^c=\bigcup_{\alpha}S_\alpha^{\,c}$。

**定理 11.1.5 (开集与闭集的运算)** @102

（1）任意一组开集 $\{S_\alpha\}$ 的并集 $\bigcup\limits_{\alpha}S_\alpha$ 是开集；

（2）任意一组闭集 $\{T_\alpha\}$ 的交集 $\bigcap\limits_{\alpha}T_\alpha$ 是闭集；

（3）任意有限个开集 $S_1,S_2,\cdots,S_k$ 的交集 $\bigcap\limits_{i=1}^{k}S_i$ 是开集；

（4）任意有限个闭集 $T_1,T_2,\cdots,T_k$ 的并集 $\bigcup\limits_{i=1}^{k}T_i$ 是闭集。

**定理 11.1.6 (闭矩形套定理)** @103

设 $\Delta_k=[a_k,b_k]\times[c_k,d_k]\ (k=1,2,\cdots)$ 是 $\mathbb{R}^2$ 上一列闭矩形，如果

（1）$\Delta_{k+1}\subset\Delta_k$，即 $a_k\leqslant a_{k+1}<b_{k+1}\leqslant b_k$，$c_k\leqslant c_{k+1}<d_{k+1}\leqslant d_k$，$k=1,2,\cdots$；

（2）$\sqrt{(b_k-a_k)^2+(d_k-c_k)^2}\to 0\ (k\to\infty)$，

则存在唯一的点 $a=(\xi,\eta)$ 属于 $\bigcap\limits_{k=1}^{\infty}\Delta_k$，且$$\lim_{k\to\infty}a_k=\lim_{k\to\infty}b_k=\xi,\qquad \lim_{k\to\infty}c_k=\lim_{k\to\infty}d_k=\eta.$$

**定理 11.1.6′ (Cantor 闭区域套定理)** @103

设 $\{S_k\}$ 是 $\mathbb{R}^n$ 上的非空闭集序列，满足$$S_1\supset S_2\supset\cdots\supset S_k\supset S_{k+1}\supset\cdots,$$以及 $\lim\limits_{k\to\infty}\operatorname{diam}S_k=0$，则存在唯一一点属于 $\bigcap\limits_{k=1}^{\infty}S_k$。

**定义 (直径)** @103

$$\operatorname{diam}S=\sup\{\|x-y\|\mid x,y\in S\}$$称为 $S$ 的**直径**。

**例 11.1.3 (三角形的中线交于一点)** @103

证明：三角形的中线交于一点。

以 $A,B,C$ 为顶点、加上边界的三角形记为 $\triangle ABC$，它是闭集。显然 $\triangle ABC$ 的三条中线 $AA_1,BB_1,CC_1$ 包含在 $\triangle ABC$ 中，因此它们的两两交点也包含在 $\triangle ABC$ 中，且 $\triangle A_1B_1C_1\subset\triangle ABC$。注意三条中线 $AA_1,BB_1,CC_1$ 上各有一段 $A_1A_2,B_1B_2,C_1C_2$ 成为 $\triangle A_1B_1C_1$ 的三条中线，所以 $\triangle ABC$ 的三条中线的两两交点也就是 $\triangle A_1B_1C_1$ 的三条中线的两两交点，且交点也包含在 $\triangle A_1B_1C_1$ 中，同时又有 $\triangle A_2B_2C_2\subset\triangle A_1B_1C_1$。

如此做下去，就得到三角形组成的闭集序列$$\triangle ABC\supset\triangle A_1B_1C_1\supset\triangle A_2B_2C_2\supset\cdots,$$显然它们满足 $\lim\limits_{k\to\infty}\operatorname{diam}\triangle A_kB_kC_k=0$，因此存在唯一的公共点 $O$ 属于所有这些三角形。因为 $\triangle ABC$ 的三条中线的两两交点始终包含在每一个三角形内，所以三条中线必定交于一点，而 $O$ 点就是它们的交点。

**注 (高维情形成立的等价定理)** @104

第二章中给出的从实数的连续性到实数的完备性的 $5$ 个等价定理中，除了「确界存在定理」和「单调有界数列收敛定理」由于涉及点之间的大小关系而在高维空间中不再有意义之外，其余的结论在高维空间依然成立。

**定理 11.1.7 (Bolzano–Weierstrass 定理)** @104

$\mathbb{R}^n$ 上的有界点列 $\{x_k\}$ 中必有收敛子列。

**推论 11.1.1 (有界无限点集必有聚点)** @104

$\mathbb{R}^n$ 上的有界无限点集至少有一个聚点。

**定义 11.1.6 (基本点列)** @104

若 $\mathbb{R}^n$ 上的点列 $\{x_k\}$ 满足：对于任意给定的 $\varepsilon>0$，存在正整数 $K$，使得对任意 $k,l>K$，成立$$\|x_l-x_k\|<\varepsilon,$$则称 $\{x_k\}$ 为**基本点列**（或 **Cauchy 点列**）。

**定理 11.1.8 (Cauchy 收敛原理)** @104

$\mathbb{R}^n$ 上的点列 $\{x_k\}$ 收敛的充分必要条件是：$\{x_k\}$ 为基本点列。

**定义 11.1.7 (开覆盖与紧集)** @105

设 $S$ 为 $\mathbb{R}^n$ 上的点集。如果 $\mathbb{R}^n$ 中的一组开集 $\{U_\alpha\}$ 满足 $\bigcup\limits_{\alpha}U_\alpha\supset S$，那么称 $\{U_\alpha\}$ 为 $S$ 的一个**开覆盖**。

如果 $S$ 的任意一个开覆盖 $\{U_\alpha\}$ 中总存在一个有限子覆盖，即存在 $\{U_\alpha\}$ 中的有限个开集 $\{U_{\alpha_i}\}_{i=1}^{p}$，满足 $\bigcup\limits_{i=1}^{p}U_{\alpha_i}\supset S$，则称 $S$ 为**紧集**。

**定理 11.1.9 (Heine–Borel 定理)** @105

$\mathbb{R}^n$ 上的点集 $S$ 是紧集的充分必要条件为：它是有界闭集。

**定理 11.1.10 (紧性的等价刻画)** @106

设 $S$ 是 $\mathbb{R}^n$ 上的点集，那么以下三个命题等价：

（1）$S$ 是有界闭集；

（2）$S$ 是紧集；

（3）$S$ 的任一无限子集在 $S$ 中必有聚点。

**注 (Euclid 空间上的基本定理)** @106

Cantor 闭区域套定理、Bolzano–Weierstrass 定理、Cauchy 收敛原理和 Heine–Borel 定理称为 **Euclid 空间上的基本定理**，它们是相互等价的。

#### 习题（p106–107）

**习题 1** @106

证明定理 11.1.1：距离满足正定性、对称性和三角不等式。

**习题 2** @106

证明：若 $\mathbb{R}^n$ 中的点列 $\{x_k\}$ 收敛，则其极限是惟一的。

**习题 3** @106

设 $\mathbb{R}^n$ 中的点列 $\{x_k\}$ 和 $\{y_k\}$ 收敛，证明：对于任何实数 $\alpha,\beta$，成立等式$$\lim_{k\to\infty}(\alpha x_k+\beta y_k)=\alpha\lim_{k\to\infty}x_k+\beta\lim_{k\to\infty}y_k.$$

**习题 4** @106

求下列 $\mathbb{R}^2$ 中子集的内部、边界与闭包：

（1）$S=\{(x,y)\mid x>0,\ y\neq 0\}$；

（2）$S=\{(x,y)\mid 0<x^2+y^2\leqslant 1\}$；

（3）$S=\{(x,y)\mid 0<x\leqslant 1,\ y=\sin\frac{1}{x}\}$。

**习题 5** @106

求下列点集的全部聚点：

（1）$S=\{(-1)^k\frac{k}{k+1}\mid k=1,2,\cdots\}$；

（2）$S=\{(\cos\frac{2k\pi}{5},\sin\frac{2k\pi}{5})\mid k=1,2,\cdots\}$；

（3）$S=\{(x,y)\mid (x^2+y^2)(y^2-x^2+1)\leqslant 0\}$。

**习题 6** @106

证明定理 11.1.3：$x$ 是点集 $S(\subset\mathbb{R}^n)$ 的聚点的充分必要条件是：存在 $S$ 中的点列 $\{x_k\}$，满足 $x_k\neq x\ (k=1,2,\cdots)$，且 $\lim_{k\to\infty}x_k=x$。

**习题 7** @106

设 $U$ 是 $\mathbb{R}^2$ 上的开集，是否 $U$ 的每个点都是它的聚点？对于 $\mathbb{R}^2$ 中的闭集又如何呢？

**习题 8** @106

证明 $S\subset\mathbb{R}^n$ 的所有内点组成的点集 $S^\circ$ 必是开集。

**习题 9** @106

证明 $S\subset\mathbb{R}^n$ 的闭包 $\overline{S}=S\cup S'$ 必是闭集。

**习题 10** @107

设 $E,F\subset\mathbb{R}^n$。若 $E$ 为开集，$F$ 为闭集，证明：$E\setminus F$ 为开集，$F\setminus E$ 为闭集。

**习题 11** @107

证明 Cantor 闭区域套定理。

**习题 12** @107

举例说明：满足 $\lim_{k\to\infty}|x_{k+1}-x_k|=0$ 的点列 $\{x_k\}$ 不一定收敛。

**习题 13** @107

设 $E,F\subset\mathbb{R}^n$ 为紧集，证明 $E\cap F$ 和 $E\cup F$ 为紧集。

**习题 14** @107

用定义证明点集 $\{0\}\cup\{\frac{1}{k}\mid k=1,2,\cdots\}$ 是 $\mathbb{R}$ 中的紧集。

**习题 15** @107

应用 Heine-Borel 定理直接证明：$\mathbb{R}^n$ 上有界无限点集必有聚点。

### 11.2 多元连续函数（p107–114）

在科学技术及日常生活中，常常遇到的是因变量的变化与几个自变量有关。例如一定量的理想气体的压强 $p$、体积 $V$ 和热力学温度 $T$ 之间具有关系$$p=\frac{RT}{V}\quad (R \text{ 是普适气体常量}),$$即压强 $p$ 的变化同时依赖于 $V$ 和 $T$。再如圆台的体积 $V$ 和它的两个底半径 $R,r$ 及高 $h$ 之间有关系$$V=\frac{\pi h}{3}\left(R^2+Rr+r^2\right),$$即体积 $V$ 的变化同时依赖于 $R,r$ 和高 $h$。这种例子举不胜举。它们表示的是因变量随多个自变量的变化而相应变化的某种规律，这是一元函数推广，即多元函数。

**定义 11.2.1 (n 元函数)** @107

设 $D$ 是 $\mathbb{R}^n$ 上的点集，$D$ 到 $\mathbb{R}$ 的映射$$f: D\to\mathbb{R},\qquad x\mapsto z$$称为 **$n$ 元函数**，记为 $z=f(x)$。这时，$D$ 称为 $f$ 的**定义域**，$f(D)=\{z\in\mathbb{R}\mid z=f(x),\ x\in D\}$ 称为 $f$ 的**值域**，$\Gamma=\{(x,z)\in\mathbb{R}^{n+1}\mid z=f(x),\ x\in D\}$ 称为 $f$ 的**图像**。

**例 11.2.1 (上半椭球面)** @107

$z=\sqrt{1-\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}}$ 是二元函数，其定义域为$$D=\left\{(x,y)\in\mathbb{R}^2\ \middle|\ \frac{x^2}{a^2}+\frac{y^2}{b^2}\le 1\right\},$$函数的图像是一个上半椭球面（见图 11.2.1）。

**定义 11.2.2 (多元函数的极限)** @108

设 $D$ 是 $\mathbb{R}^n$ 上的开集，$x_0=(x_1^0,x_2^0,\cdots,x_n^0)\in D$ 为一定点，$z=f(x)$ 是定义在 $D\setminus\{x_0\}$ 上的 $n$ 元函数，$A$ 是一个实数。如果对于任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得当 $x\in O(x_0,\delta)\setminus\{x_0\}$ 时，成立$$|f(x)-A|<\varepsilon,$$则称当 $x$ 趋于 $x_0$ 时 $f$ **收敛**，并称 $A$ 为 $f$ 当 $x$ 趋于 $x_0$ 时的（$n$ 重）**极限**，记为$$\lim_{x\to x_0}f(x)=A\quad\left(\text{或 } f(x)\to A\ (x\to x_0),\ \text{或 } \lim_{\substack{x_1\to x_1^0\\ \cdots\\ x_n\to x_n^0}}f(x_1,x_2,\cdots,x_n)=A\right).$$

**注 (极限定义中邻域条件的等价形式)** @108

在上面的定义中，"$x\in O(x_0,\delta)\setminus\{x_0\}$" 也可以用下面的条件$$|x_1-x_1^0|<\delta,\ |x_2-x_2^0|<\delta,\ \cdots,\ |x_n-x_n^0|<\delta,\quad x\ne x_0$$替代。请读者想想为什么。

**例 11.2.2 (夹逼法求二重极限)** @108

设 $f(x,y)=(x+y)\sin\dfrac{y}{x^2+y^2}$，证明 $\lim\limits_{(x,y)\to(0,0)}f(x,y)=0$。

**注 (判断极限不存在的常用方法)** @108

对一元函数而言，只要在 $x_0$ 的左、右极限存在且相等，那么函数在 $x_0$ 处的极限就存在。而多元函数就没有这样简单。根据极限存在的定义，要求当 $x$ 以任何方式趋于 $x_0$ 时，函数值都趋于同一个极限。这就为我们判断函数极限的不存在提供了方便，因为若自变量沿不同的两条曲线趋于某一定点时，函数的极限不同或不存在，那么这个函数在该点的极限一定不存在。

**例 11.2.3 (沿不同直线极限不同)** @108

设 $f(x,y)=\dfrac{xy}{x^2+y^2}$，$(x,y)\ne(0,0)$。

显然，当点 $x=(x,y)$ 沿 $x$ 轴和 $y$ 轴趋于 $(0,0)$ 时，$f(x,y)$ 的极限都是 $0$。但它沿直线 $y=mx$ 趋于 $(0,0)$ 时，$$\lim_{\substack{x\to 0\\ y=mx}}f(x,y)=\lim_{x\to 0}\frac{mx^2}{x^2+m^2x^2}=\frac{m}{1+m^2},$$上式对于不同的 $m$ 有不同的极限值。这说明 $f(x,y)$ 在点 $(0,0)$ 的极限不存在。

**例 11.2.4 (沿直线不足以判定极限)** @109

设 $f(x,y)=\dfrac{(y^2-x)^2}{y^4+x^2}$，$(x,y)\ne(0,0)$。

当点 $x=(x,y)$ 沿直线 $y=mx$ 趋于 $(0,0)$ 时，成立$$\lim_{\substack{x\to 0\\ y=mx}}f(x,y)=\lim_{x\to 0}\frac{(m^2x^2-x)^2}{m^4x^4+x^2}=1;$$当点 $x=(x,y)$ 沿 $y$ 轴趋于 $(0,0)$ 时，也成立 $\lim\limits_{\substack{x\to 0\\ y=0}}f(x,y)=1$，因此当点 $x=(x,y)$ 沿任何直线趋于 $(0,0)$ 时，$f(x,y)$ 极限存在且相等。

但 $f(x,y)$ 在点 $(0,0)$ 的极限不存在。事实上，$f$ 在抛物线 $y^2=x$ 上的值为 $0$，因此当点 $x=(x,y)$ 沿这条抛物线趋于 $(0,0)$ 时，它的极限为 $0$。

**注 (多元函数极限的分析性质)** @109

一元函数的极限性质，如惟一性、局部有界性、局部保序性、局部夹逼性及极限的四则运算法则，对二元函数依然成立，这里不再细述，请读者自行加以证明。

**定义 11.2.3 (二次极限)** @109

设 $D$ 是 $\mathbb{R}^2$ 上的开集，$(x_0,y_0)\in D$ 为一定点，$z=f(x,y)$ 为定义在 $D\setminus\{(x_0,y_0)\}$ 上的二元函数。如果对于每个固定的 $y\ne y_0$，极限 $\lim\limits_{x\to x_0}f(x,y)$ 存在，并且极限$$\lim_{y\to y_0}\lim_{x\to x_0}f(x,y)$$存在，那么称此极限值为函数 $f(x,y)$ 在点 $(x_0,y_0)$ 的**先对 $x$ 后对 $y$ 的二次极限**。

同理可定义先对 $y$ 后对 $x$ 的二次极限 $\lim\limits_{x\to x_0}\lim\limits_{y\to y_0}f(x,y)$。

**注 (二次极限与二重极限的关系)** @109

累次极限存在与重极限存在的关系很复杂。例 11.2.3 和例 11.2.4 其实已经告诉我们，二次极限存在不能保证二重极限存在（请读者思考理由）。而从下面的例子可以知道，二重极限存在同样不能保证二次极限存在。

**例 11.2.5 (二重极限存在，但两个二次极限不存在)** @109

设$$f(x,y)=\begin{cases}(x^2+y^2)\sin\dfrac{1}{x}\cos\dfrac{1}{y}, & x\ne 0 \text{ 且 } y\ne 0,\\ 0, & x=0 \text{ 或 } y=0.\end{cases}$$

由于$$|f(x,y)|\le x^2+y^2,$$所以 $\lim\limits_{(x,y)\to(0,0)}f(x,y)=0$。但在 $(0,0)$ 点两个二次极限显然不存在。

**例 11.2.6 (二重极限存在，两个二次极限中有一个不存在)** @109

设$$f(x,y)=\begin{cases}y\sin\dfrac{1}{x}, & x\ne 0 \text{ 且 } y\ne 0,\\ 0, & x=0 \text{ 或 } y=0.\end{cases}$$

在 $(0,0)$ 点显然有 $\lim\limits_{(x,y)\to(0,0)}f(x,y)=0$，即二重极限存在，且$$\lim_{x\to 0}\lim_{y\to 0}f(x,y)=\lim_{x\to 0}\left[\lim_{y\to 0}y\sin\frac{1}{x}\right]=0,$$但先对 $x$ 后对 $y$ 的二次极限不存在。

**注 (两个极限运算不可随意交换次序)** @110

此外一个二次极限存在不能保证另一个二次极限也存在；即使两个二次极限都存在，也不一定相等。也就是说，两个极限运算不一定可以交换次序（参见本节习题 8 (2)）。不过，在二重极限存在时，我们有下面定理 11.2.1 的结果。

**定理 11.2.1 (二重极限与二次极限)** @110

若二元函数 $f(x,y)$ 在 $(x_0,y_0)$ 点存在二重极限$$\lim_{(x,y)\to(x_0,y_0)}f(x,y)=A,$$且当 $x\ne x_0$ 时存在极限$$\lim_{y\to y_0}f(x,y)=\varphi(x),$$那么 $f(x,y)$ 在 $(x_0,y_0)$ 点的先对 $y$ 后对 $x$ 的二次极限存在且与二重极限相等，即$$\lim_{x\to x_0}\lim_{y\to y_0}f(x,y)=\lim_{x\to x_0}\varphi(x)=\lim_{(x,y)\to(x_0,y_0)}f(x,y)=A.$$

**推论 (二重极限与两个二次极限三者相等)** @110

同样可证：在二重极限存在的情况下，如果当 $y\ne y_0$，$x\to x_0$ 时存在极限 $\lim\limits_{x\to x_0}f(x,y)=\psi(y)$，那么$$\lim_{y\to y_0}\lim_{x\to x_0}f(x,y)=\lim_{y\to y_0}\psi(y)=\lim_{(x,y)\to(x_0,y_0)}f(x,y).$$所以，若函数 $f(x,y)$ 的二重极限及两个二次极限都存在，则三者必相等，即$$\lim_{x\to x_0}\lim_{y\to y_0}f(x,y)=\lim_{y\to y_0}\lim_{x\to x_0}f(x,y)=\lim_{(x,y)\to(x_0,y_0)}f(x,y).$$这意味着，此时极限运算可以交换次序。

**定义 11.2.4 (多元函数的连续性)** @110

设 $D$ 是 $\mathbb{R}^n$ 上的开集，$z=f(x)$ 是定义在 $D$ 上的函数，$x_0\in D$ 为一定点。如果$$\lim_{x\to x_0}f(x)=f(x_0),$$则称函数 $f$ 在点 $x_0$ **连续**。用 "$\varepsilon$-$\delta$" 语言来说就是：如果对于任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得当 $x\in O(x_0,\delta)$ 时，成立$$|f(x)-f(x_0)|<\varepsilon,$$则称函数 $f$ 在点 $x_0$ 连续。如果函数 $f$ 在 $D$ 上每一点连续，就称 $f$ 在 $D$ 上连续，或称 $f$ 是 $D$ 上的连续函数。

**例 11.2.7 (正弦型函数在平面上连续)** @111

函数 $f(x,y)=\sin\sqrt{x^2+y^2}$ 在 $\mathbb{R}^2$ 上连续。

**注 (连续函数的四则运算与复合)** @111

一元连续函数和差积商及复合函数性质同样可以平行地推广到多元连续函数。

**例 11.2.8 (连续函数直接求极限)** @111

计算极限$$\lim_{(x,y)\to(1,0)}\frac{\ln(x+\mathrm{e}^y)}{\sqrt{x^2+y^2}}.$$

注意到函数 $\ln(x+\mathrm{e}^y)$ 和 $\sqrt{x^2+y^2}$ 在其自然定义域上的连续性，由极限的运算法则，得到$$\lim_{(x,y)\to(1,0)}\frac{\ln(x+\mathrm{e}^y)}{\sqrt{x^2+y^2}}=\frac{\lim\limits_{(x,y)\to(1,0)}\ln(x+\mathrm{e}^y)}{\lim\limits_{(x,y)\to(1,0)}\sqrt{x^2+y^2}}=\ln 2.$$

**例 11.2.9 (重要极限求二重极限)** @111

计算极限$$\lim_{(x,y)\to(0,0)}\frac{\sin\left[(y+1)\sqrt{x^2+y^2}\right]}{\sqrt{x^2+y^2}}.$$

利用 $\lim\limits_{t\to 0}\dfrac{\sin t}{t}=1$，得到$$\lim_{(x,y)\to(0,0)}\frac{\sin\left[(y+1)\sqrt{x^2+y^2}\right]}{\sqrt{x^2+y^2}}=\lim_{(x,y)\to(0,0)}\frac{\sin\left[(y+1)\sqrt{x^2+y^2}\right]}{(y+1)\sqrt{x^2+y^2}}\cdot\lim_{(x,y)\to(0,0)}(y+1)=1.$$

**定义 11.2.5 (向量值函数)** @112

设 $D$ 是 $\mathbb{R}^n$ 上的点集，$D$ 到 $\mathbb{R}^m$ 的映射$$f: D\to\mathbb{R}^m,\qquad x=(x_1,x_2,\cdots,x_n)\mapsto z=(z_1,z_2,\cdots,z_m)$$称为 **$n$ 元 $m$ 维向量值函数**（或**多元函数组**），记为 $z=f(x)$。$D$ 称为 $f$ 的定义域，$f(D)=\{z\in\mathbb{R}^m\mid z=f(x),\ x\in D\}$ 称为 $f$ 的值域。多元函数是 $m=1$ 的特殊情形。

显然，每个 $z_i$（$i=1,2,\cdots,m$）都是 $x$ 的函数 $z_i=f_i(x)$，它称为 $f$ 的第 $i$ **坐标（或分量）函数**，于是 $f$ 可以表达为分量形式$$\begin{cases}z_1=f_1(x),\\ z_2=f_2(x),\\ \cdots\cdots\cdots\cdots\\ z_m=f_m(x),\end{cases}\qquad x\in D.$$因此 $f$ 又可表示为$$f=(f_1,f_2,\cdots,f_m).$$

**例 11.2.10 (半圆锥面的参数表示)** @112

设映射$$f: [0,+\infty)\times[0,2\pi]\to\mathbb{R}^3,\qquad (r,\theta)\mapsto(x,y,z)$$的具体分量形式是$$\begin{cases}x=x(r,\theta)=r\cos\theta,\\ y=y(r,\theta)=r\sin\theta,\\ z=z(r,\theta)=r,\end{cases}\qquad r\in[0,+\infty),\ \theta\in[0,2\pi],$$这是二元三维向量值函数，在空间解析几何中知道，这是三维空间上的一张半圆锥面。

**定义 11.2.2′ (向量值函数的极限)** @112

原书编号 11.2.2$'$。设 $D$ 是 $\mathbb{R}^n$ 上的开集，$x_0\in D$ 为一定点，$f: D\setminus\{x_0\}\to\mathbb{R}^m$ 是映射（向量值函数），$A$ 是一个 $m$ 维向量。如果对于任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得当 $x\in O(x_0,\delta)\setminus\{x_0\}$ 时，成立$$|f(x)-A|<\varepsilon\quad(\text{即 } f(x)\in O(A,\varepsilon)),$$则称 $A$ 为当 $x$ 趋于 $x_0$ 时 $f$ 的极限，并称当 $x$ 趋于 $x_0$ 时 $f$ 收敛。记为$$\lim_{x\to x_0}f(x)=A\quad\text{或}\quad f(x)\to A\ (x\to x_0).$$

**定义 11.2.4′ (向量值函数的连续性)** @113

原书编号 11.2.4$'$。设 $D$ 是 $\mathbb{R}^n$ 上的开集，$x_0\in D$ 为一定点，$f: D\to\mathbb{R}^m$ 是映射（向量值函数）。如果 $f$ 满足$$\lim_{x\to x_0}f(x)=f(x_0),$$那么称 $f$ 在 $x_0$ 点**连续**。用 "$\varepsilon$-$\delta$" 语言来说就是：如果对于任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得当 $x\in O(x_0,\delta)$ 时，成立$$|f(x)-f(x_0)|<\varepsilon\quad(\text{即 } f(x)\in O(f(x_0),\varepsilon)),$$则称 $f$ 在点 $x_0$ 连续。如果映射 $f$ 在 $D$ 上每一点连续，就称 $f$ 在 $D$ 上连续。这时称映射 $f$ 为 $D$ 上的**连续映射**。

**定理 11.2.2 (向量值函数连续的充要条件)** @113

设 $D$ 是 $\mathbb{R}^n$ 上的开集，$x_0\in D$ 为一定点。那么映射 $f: D\to\mathbb{R}^m$ 在 $x_0$ 点连续的充分必要条件为：函数 $f_1,f_2,\cdots,f_m$ 在 $x_0$ 点连续。

**例 11.2.11 (连续曲面的一般方程)** @113

设 $D=\{(u,v)\in\mathbb{R}^2\mid a<u<b,\ c<v<d\}$。映射$$f: D\to\mathbb{R}^3,\qquad (u,v)\mapsto(x,y,z)$$是二元三维向量值函数，它写成分量形式就是$$\begin{cases}x=x(u,v),\\ y=y(u,v),\\ z=z(u,v),\end{cases}\qquad (u,v)\in D.$$如果 $x(u,v),y(u,v),z(u,v)$ 都是 $D$ 上的连续函数，从几何上看，这就是三维空间上的连续曲面的一般方程。

**定理 11.2.3 (复合映射的连续性)** @113

设 $\Omega$ 是 $\mathbb{R}^k$ 上的开集，$D$ 为 $\mathbb{R}^n$ 上的开集，$g: D\to\mathbb{R}^k$ 与 $f: \Omega\to\mathbb{R}^m$ 为映射，并且 $g$ 的值域 $g(D)$ 满足 $g(D)\subset\Omega$，则可以定义复合映射$$f\circ g: D\to\mathbb{R}^m,\qquad u\mapsto f(g(u)).$$如果 $g$ 在 $D$ 上连续，$f$ 在 $\Omega$ 上连续，那么复合映射 $f\circ g$ 在 $D$ 上连续。

#### 习题（p114–115）

**习题 1** @114

确定下列函数的自然定义域：

（1）$u=\ln(y-x)+\dfrac{x}{\sqrt{1-x^2-y^2}}$；

（2）$u=\dfrac{1}{\sqrt{x}}+\dfrac{1}{\sqrt{y}}+\dfrac{1}{\sqrt{z}}$；

（3）$u=\sqrt{R^2-x^2-y^2-z^2}+\sqrt{x^2+y^2+z^2-r^2}\quad(R>r)$；

（4）$u=\arcsin\dfrac{z}{x^2+y^2}$。

**习题 2** @114

设 $f\left(\dfrac{y}{x}\right)=\dfrac{x^3}{(x^2+y^2)^{3/2}}\ (x>0)$，求 $f(x)$。

**习题 3** @114

若函数$$z(x,y)=\sqrt{y}+f(\sqrt{x}-1),$$且当 $y=4$ 时 $z=x+1$，求 $f(x)$ 和 $z(x,y)$。

**习题 4** @114

讨论下列函数当 $(x,y)$ 趋于 $(0,0)$ 时的极限是否存在：

（1）$f(x,y)=\dfrac{x-y}{x+y}$；

（2）$f(x,y)=\dfrac{xy}{x^2+y^2}$；

（3）$$f(x,y)=\begin{cases}1,&0<y<x^2,\\ 0,&\text{其他点};\end{cases}$$

（4）$f(x,y)=\dfrac{x^3y^3}{x^4+y^8}$。

**习题 5** @114

对多元函数证明极限惟一性、局部有界性、局部保序性和局部夹逼性。

**习题 6** @114

对多元函数证明极限的四则运算法则：假设当 $x$ 趋于 $x_0$ 时函数 $f(x)$ 和 $g(x)$ 的极限存在，则

（1）$\lim\limits_{x\to x_0}(f(x)\pm g(x))=\lim\limits_{x\to x_0}f(x)\pm\lim\limits_{x\to x_0}g(x)$；

（2）$\lim\limits_{x\to x_0}(f(x)\cdot g(x))=\lim\limits_{x\to x_0}f(x)\cdot\lim\limits_{x\to x_0}g(x)$；

（3）$\lim\limits_{x\to x_0}(f(x)/g(x))=\lim\limits_{x\to x_0}f(x)/\lim\limits_{x\to x_0}g(x)\quad\left(\lim\limits_{x\to x_0}g(x)\neq 0\right)$。

**习题 7** @114

求下列各极限：

（1）$\lim\limits_{(x,y)\to(0,1)}\dfrac{1-xy}{x^2+y^2}$；

（2）$\lim\limits_{(x,y)\to(0,0)}\dfrac{1+x^2+y^2}{x^2+y^2}$；

（3）$\lim\limits_{(x,y)\to(0,0)}\dfrac{\sqrt{1+xy}-1}{xy}$；

（4）$\lim\limits_{(x,y)\to(0,0)}\dfrac{x^2+y^2}{\sqrt{1+x^2+y^2}-1}$；

（5）$\lim\limits_{(x,y)\to(0,0)}\dfrac{\ln(x^2+\mathrm{e}^{y^2})}{x^2+y^2}$；

（6）$\lim\limits_{(x,y)\to(0,0)}\dfrac{\sin(x^3+y^3)}{x^2+y^2}$；

（7）$\lim\limits_{(x,y)\to(0,0)}\dfrac{1-\cos(x^2+y^2)}{(x^2+y^2)x^2y^2}$；

（8）$\lim\limits_{\substack{x\to+\infty\\ y\to+\infty}}(x^2+y^2)\mathrm{e}^{-(x+y)}$。

**习题 8** @114

讨论下列函数在原点的二重极限和二次极限：

（1）$f(x,y)=\dfrac{x^2y^2}{x^2y^2+(x-y)^2}$；

（2）$f(x,y)=\dfrac{x^2(1+x^2)-y^2(1+y^2)}{x^2+y^2}$；

（3）$f(x,y)=x\sin\dfrac{1}{y}+y\sin\dfrac{1}{x}$。

**习题 9** @115

验证函数$$f(x,y)=\begin{cases}\dfrac{2}{x^2}\left(y-\dfrac{1}{2}x^2\right),&x>0\ \text{且}\ \dfrac{1}{2}x^2<y\leqslant x^2,\\[8pt] \dfrac{1}{x^2}(2x^2-y),&x>0\ \text{且}\ x^2<y<2x^2,\\[8pt] 0,&\text{其他点}\end{cases}$$在原点不连续，而在其他点连续。

**习题 10** @115

讨论函数$$f(x,y)=\begin{cases}\dfrac{x^2y}{x^2+y^2},&x^2+y^2\neq 0,\\ 0,&x^2+y^2=0\end{cases}$$的连续范围。

**习题 11** @115

设 $f(t)$ 在区间 $(a,b)$ 上具有连续导数，$D=(a,b)\times(a,b)$。定义 $D$ 上的函数$$F(x,y)=\begin{cases}\dfrac{f(x)-f(y)}{x-y},&x\neq y,\\[8pt] f'(x),&x=y.\end{cases}$$证明：对于任何 $c\in(a,b)$ 成立$$\lim_{(x,y)\to(c,c)}F(x,y)=f'(c).$$

**习题 12** @115

设二元函数 $f(x,y)$ 在开集 $D\subset\mathbb{R}^2$ 内对于变量 $x$ 是连续的，对于变量 $y$ 满足 Lipschitz 条件：$$|f(x,y')-f(x,y'')|\leqslant L|y'-y''|,$$其中 $(x,y'),(x,y'')\in D$，$L$ 为常数（通常称为 Lipschitz 常数）。证明 $f(x,y)$ 在 $D$ 上连续。

**习题 13** @115

证明：若 $f$ 和 $g$ 是 $D$ 到 $\mathbb{R}^m$ 上的连续映射，则映射 $f+g$ 与函数 $\langle f,g\rangle$ 在 $D$ 上都是连续的。

**习题 14** @115

证明复合映射的连续性定理（定理 11.2.3）。

### 11.3 连续函数的性质（p115–119）

现在，将一元连续函数在闭区间上的重要性质推广到多元连续函数。回顾对一元函数的处理过程，是通过引入单侧连续的概念，先将“连续”从区间的内点延伸到区间的端点（即区间的边界点），从而将函数在开区间上连续扩展到在闭区间上连续，再对闭区间上连续函数进行讨论的。对高维点集作类似处理，先将连续的概念扩展到点集的边界点。

**定义 11.3.1 (点集上映射的连续性)** @115

设点集 $K\subset\mathbb{R}^n$，$f\colon K\to\mathbb{R}^m$ 为映射（向量值函数），$x_0\in K$。如果对于任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得当 $x\in O(x_0,\delta)\cap K$ 时，成立

$$|f(x)-f(x_0)|<\varepsilon\quad(\text{即 } f(x)\in O(f(x_0),\varepsilon)),$$

则称 $f$ 在点 $x_0$ **连续**。

如果映射 $f$ 在 $K$ 上每一点连续，就称 $f$ 在 $K$ 上**连续**，或称映射 $f$ 为 $K$ 上的**连续映射**。

**注 (点连续与内点、边界点)** @116

当 $x_0$ 是 $K$ 的内点时，上述定义就是原来的定义；当 $x_0$ 是 $K$ 的边界点时，只要求函数在 $x_0$ 的 $\delta$ 邻域中属于 $K$ 的那些点满足不等式

$$|f(x)-f(x_0)|<\varepsilon.$$

请与一元函数的单侧连续定义相比较。闭区间实质上是一维空间中的有界闭集，顺理成章地，在讨论高维空间上连续函数的性质时，应该要求 $f$ 的定义域是高维空间中的有界闭集，即紧集。这样，一元函数在闭区间上的性质就可以拓展至多元函数，这也是引进紧集概念的一个原因。

**定理 11.3.1 (连续映射将紧集映射成紧集)** @116

设 $K$ 是 $\mathbb{R}^n$ 中紧集，$f\colon K\to\mathbb{R}^m$ 为连续映射，则 $K$ 的像集

$$f(K)=\{y\in\mathbb{R}^m\mid y=f(x),\,x\in K\}$$

是紧集。

**定理 11.3.2 (有界性定理)** @116

设 $K$ 是 $\mathbb{R}^n$ 中紧集，$f$ 是 $K$ 上的连续函数，则 $f$ 在 $K$ 上有界。

**定理 11.3.3 (最值定理)** @116

设 $K$ 是 $\mathbb{R}^n$ 中紧集，$f$ 是 $K$ 上的连续函数，则 $f$ 在 $K$ 上必能取到最大值和最小值，即存在 $\xi_1,\xi_2\in K$，使得对于一切 $x\in K$ 成立

$$f(\xi_1)\le f(x)\le f(\xi_2).$$

**定义 11.3.2 (一致连续的定义)** @116

设 $K$ 是 $\mathbb{R}^n$ 中点集，$f\colon K\to\mathbb{R}^m$ 为映射。如果对于任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得

$$|f(x')-f(x'')|<\varepsilon$$

对于 $K$ 中所有满足 $|x'-x''|<\delta$ 的 $x',x''$ 成立，则称 $f$ 在 $K$ 上**一致连续**。

**注 (一致连续与连续)** @116

显然，一致连续的映射一定是连续的，但反之不然（参见本节习题 3）。下面的定理说明了紧集上的连续映射的一致连续性质。

**定理 11.3.4 (一致连续性定理)** @116

设 $K$ 是 $\mathbb{R}^n$ 中紧集，$f\colon K\to\mathbb{R}^m$ 为连续映射，则 $f$ 在 $K$ 上一致连续。

**定义 11.3.3 (道路、连通集)** @117

设 $S$ 是 $\mathbb{R}^n$ 中点集，若连续映射

$$\gamma\colon[0,1]\to\mathbb{R}^n$$

的值域全部落在 $S$ 中，即满足 $\gamma([0,1])\subset S$，则称 $\gamma$ 为 $S$ 中的**道路**，$\gamma(0)$ 与 $\gamma(1)$ 分别称为道路的**起点**与**终点**。

若 $S$ 中的任意两点 $x,y$ 之间，都存在 $S$ 中以 $x$ 为起点、$y$ 为终点的道路，则称 $S$ 为（道路）**连通的**，或称 $S$ 为**连通集**。

直观地说，这意味着 $S$ 中任意两点可以用全部位于 $S$ 中的曲线相联结（见图 11.3.1）。

**注 ($\mathbb{R}$ 上的连通子集)** @117

显然 $\mathbb{R}$ 上的连通子集为区间，而且 $\mathbb{R}$ 上的连通子集为紧集的充要条件为：它是闭区间。

**定义 11.3.4 (区域、闭区域)** @117

连通的开集称为（开）**区域**。（开）区域的闭包称为**闭区域**。

**例 (区域的两个例子)** @117

若 $a\in\mathbb{R}^n$，那么开球

$$S=\{x\in\mathbb{R}^n\mid |x-a|<r\}$$

是区域；集合

$$S=\{x\in\mathbb{R}^n\mid a_i<x_i<b_i,\ i=1,2,\cdots,n\}$$

也是区域。请读者思考如何为上述 $S$ 上任意两点构造相应的道路（连续映射）。

**定理 11.3.5 (连续映射将连通集映射成连通集)** @118

设 $D$ 是 $\mathbb{R}^n$ 中的连通集，$f\colon D\to\mathbb{R}^m$ 为连续映射，则 $f$ 的像集

$$f(D)=\{y\in\mathbb{R}^m\mid y=f(x),\,x\in D\}$$

是连通集。

**推论 11.3.1 (连通紧集映射为闭区间)** @118

连续函数将连通的紧集映射成闭区间。

**定理 11.3.6 (中间值定理)** @118

设 $K$ 为 $\mathbb{R}^n$ 中连通的紧集，$f$ 是 $K$ 上的连续函数，则 $f$ 可取到它在 $K$ 上的最小值 $m$ 与最大值 $M$ 之间的一切值。换言之，$f$ 的值域是闭区间 $[m,M]$。

#### 习题（p118–119）

**习题 1** @118

设 $D\subset\mathbb{R}^n$，$f:D\to\mathbb{R}^m$ 为连续映射。如果 $D$ 中的点列 $\{x_k\}$ 满足 $\lim\limits_{k\to\infty}x_k=a$，且 $a\in D$，证明$$\lim_{k\to\infty}f(x_k)=f(a).$$

**习题 2** @118

设 $f$ 是 $\mathbb{R}^n$ 上的连续函数，$c$ 为实数。设$$A_c=\{x\in\mathbb{R}^n\mid f(x)<c\},\qquad B_c=\{x\in\mathbb{R}^n\mid f(x)\leqslant c\},$$证明：$A_c$ 为 $\mathbb{R}^n$ 上的开集，$B_c$ 为 $\mathbb{R}^n$ 上的闭集。

**习题 3** @118

设二元函数$$f(x,y)=\frac{1}{1-xy},\qquad (x,y)\in D=[0,1)\times[0,1),$$证明：$f$ 在 $D$ 上连续，但不一致连续。

**习题 4** @118

设 $A$ 为 $\mathbb{R}^n$ 上的非空子集，定义 $\mathbb{R}^n$ 上的函数 $f$ 为$$f(x)=\inf\{|x-y|\mid y\in A\},$$它称为 $x$ 到 $A$ 的距离。证明：

（1）当且仅当 $x\in\overline{A}$ 时，$f(x)=0$；

（2）对于任意 $x',x''\in\mathbb{R}^n$，不等式$$|f(x')-f(x'')|\leqslant|x'-x''|$$成立，从而 $f$ 在 $\mathbb{R}^n$ 上一致连续；

（3）若 $A$ 是紧集，则对于任意 $c>0$，点集 $\{x\in\mathbb{R}^n\mid f(x)\leqslant c\}$ 是紧集。

**习题 5** @118

设二元函数 $f$ 在 $\mathbb{R}^2$ 上连续，证明：

（1）若 $\lim\limits_{x^2+y^2\to+\infty}f(x,y)=+\infty$，则 $f$ 在 $\mathbb{R}^2$ 上的最小值必定存在；

（2）若 $\lim\limits_{x^2+y^2\to+\infty}f(x,y)=0$，则 $f$ 在 $\mathbb{R}^2$ 上的最大值与最小值至少存在一个。

**习题 6** @119

设 $f$ 是 $\mathbb{R}^n$ 上的连续函数，满足

（1）当 $x\neq\mathbf{0}$ 时成立 $f(x)>0$；

（2）对于任意 $x$ 与 $c>0$，成立 $f(cx)=cf(x)$。

证明：存在 $a>0,b>0$，使得$$a\|x\|\leqslant f(x)\leqslant b\|x\|.$$

**习题 7** @119

设 $f:\mathbb{R}^n\to\mathbb{R}^m$ 为连续映射，证明：对于 $\mathbb{R}^n$ 中的任意子集 $A$，成立$$f(\overline{A})\subset\overline{f(A)}.$$举例说明 $f(\overline{A})$ 能够是 $\overline{f(A)}$ 的真子集。

**习题 8** @119

设 $f$ 是有界开区域 $D\subset\mathbb{R}^2$ 上的一致连续函数，证明：

（1）可以将 $f$ 连续延拓到 $D$ 的边界上，即存在定义在 $\overline{D}$ 上的连续函数 $\widetilde{f}$，使得 $\widetilde{f}\big|_D=f$；

（2）$f$ 在 $D$ 上有界。

## 第12章 多元函数的微分学

### 12.1 偏导数与全微分（p120–136）

**定义 12.1.1 (偏导数)** @120

设 $D\subset\mathbf{R}^2$ 为开集，$$z=f(x,y),\qquad (x,y)\in D$$是定义在 $D$ 上的二元函数，$(x_0,y_0)\in D$ 为一定点。如果存在极限$$\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x,y_0)-f(x_0,y_0)}{\Delta x},$$那么称函数 $f$ 在点 $(x_0,y_0)$ 关于 $x$ **可偏导**，并称此极限为 $f$ 在点 $(x_0,y_0)$ 关于 $x$ 的**偏导数**，记为$$\frac{\partial z}{\partial x}(x_0,y_0)\quad\left(\text{或}\ f_x(x_0,y_0),\ \frac{\partial f}{\partial x}(x_0,y_0)\right).$$

如果函数 $f$ 在 $D$ 中每一点都关于 $x$ 可偏导，则 $D$ 中每一点 $(x,y)$ 与其相应的 $f$ 关于 $x$ 的偏导数 $f_x(x,y)$ 构成了一种对应关系即二元函数关系，它称为 $f$ 关于 $x$ 的**偏导函数**（也称为**偏导数**），记为$$\frac{\partial z}{\partial x}\quad\left(\text{或}\ f_x(x,y),\ \frac{\partial f}{\partial x}\right).$$

类似地可定义 $f$ 在点 $(x_0,y_0)$ 关于 $y$ 的偏导数 $\dfrac{\partial z}{\partial y}(x_0,y_0)\left(\text{或}\ f_y(x_0,y_0),\ \dfrac{\partial f}{\partial y}(x_0,y_0)\right)$ 及关于 $y$ 的偏导函数 $\dfrac{\partial z}{\partial y}\left(\text{或}\ f_y(x,y),\ \dfrac{\partial f}{\partial y}\right)$。若 $f$ 在点 $(x_0,y_0)$ 关于 $x$ 和 $y$ 均可偏导，就简称 $f$ 在点 $(x_0,y_0)$ **可偏导**。

**注 (偏导数的几何意义)** @121

考虑函数 $z=f(x,y)$，$(x,y)\in D$，它的图像是一张曲面。平面 $y=y_0$ 与这张曲面的交线 $l$（见图 12.1.1）的方程为$$l:\quad \begin{cases} x=x,\\ y=y_0,\\ z=f(x,y_0). \end{cases}$$利用曲线的切向量的方向余弦表示式，该曲线在点 $(x_0,y_0)$ 处的切向量 $\boldsymbol{T}$ 的方向余弦满足$$\cos(\boldsymbol{T},x):\cos(\boldsymbol{T},y):\cos(\boldsymbol{T},z)=1:0:f_x(x_0,y_0),$$也就是说，$f_x(x_0,y_0)$ 是平面 $y=y_0$ 上的曲线 $l$ 在点 $(x_0,y_0)$ 处的切线关于 $x$ 轴的斜率。这是一元情况的直接推广。

**定义 (n 元函数的偏导数)** @121

设 $x^0=(x_1^0,x_2^0,\cdots,x_n^0)$ 为开集 $D\subset\mathbf{R}^n$ 中一定点，定义 $n$ 元函数$$u=f(x_1,x_2,\cdots,x_n),\qquad (x_1,x_2,\cdots,x_n)\in D .$$在 $x^0$ 点关于 $x_i\ (i=1,2,\cdots,n)$ 的偏导数为$$\frac{\partial f}{\partial x_i}(x^0)=\frac{\partial f}{\partial x_i}(x_1^0,x_2^0,\cdots,x_n^0)=\lim_{\Delta x_i\to 0}\frac{f(x_1^0,\cdots,x_{i-1}^0,x_i^0+\Delta x_i,x_{i+1}^0,\cdots,x_n^0)-f(x_1^0,x_2^0,\cdots,x_n^0)}{\Delta x_i}$$（如果等式右面的极限存在的话）。如果函数 $f$ 在开集（或区域）$D$ 上每一点关于每个 $x_i$ 都可偏导（$i=1,2,\cdots,n$），则称 $f$ 在 $D$ 上**可偏导**。

**例 12.1.1 (偏导数的直接计算)** @122

设 $f(x,y)=x^4+2x^2y+y^4$，求 $f_x(x,y)$，$f_y(x,y)$，$f_x(0,1)$ 和 $f_y(0,1)$。

解：把 $y$ 看成常数，对 $x$ 求导便得$$f_x(x,y)=4x^3+4xy,$$于是 $f_x(0,1)=0$。把 $x$ 看成常数，对 $y$ 求导便得$$f_y(x,y)=2x^2+4y^3,$$于是 $f_y(0,1)=4$。

**例 12.1.2 (三元函数的偏导数)** @122

求函数 $u=\ln(x+y^2+z^3)$ 的偏导数。

解：$$\frac{\partial u}{\partial x}=\frac{1}{x+y^2+z^3},\qquad \frac{\partial u}{\partial y}=\frac{2y}{x+y^2+z^3},\qquad \frac{\partial u}{\partial z}=\frac{3z^2}{x+y^2+z^3}.$$

**例 12.1.3 (验证偏导数恒等式)** @122

设 $z=x^y\ (x>0,\ x\neq 1)$，证明它满足方程$$\frac{x}{y}\frac{\partial z}{\partial x}+\frac{1}{\ln x}\frac{\partial z}{\partial y}=2z .$$

证明：由于 $\dfrac{\partial z}{\partial x}=yx^{y-1}$，$\dfrac{\partial z}{\partial y}=x^y\ln x$，因此$$\frac{x}{y}\frac{\partial z}{\partial x}+\frac{1}{\ln x}\frac{\partial z}{\partial y}=\frac{x}{y}\cdot yx^{y-1}+\frac{1}{\ln x}\cdot x^y\ln x=2x^y=2z .$$

**例 12.1.4 (可偏导但不连续)** @122

设$$f(x,y)= \begin{cases} \dfrac{xy}{x^2+y^2}, & (x,y)\neq(0,0),\\[2mm] 0, & (x,y)=(0,0), \end{cases}$$计算 $f_x(0,0)$，$f_y(0,0)$。

解：由定义得到$$f_x(0,0)=\lim_{\Delta x\to 0}\frac{f(0+\Delta x,0)-f(0,0)}{\Delta x}=\lim_{\Delta x\to 0}\frac{\dfrac{\Delta x\cdot 0}{\Delta x^2+0^2}-0}{\Delta x}=\lim_{\Delta x\to 0}\frac{0}{\Delta x}=0 .$$同理 $f_y(0,0)=0$。这说明了 $f(x,y)$ 在 $(0,0)$ 点可偏导，但我们已经知道 $f(x,y)$ 在 $(0,0)$ 点不连续。

**注**　"可导必定连续"是一元函数中的一条熟知的性质，但对多元函数来讲，类似性质并不成立，即可偏导未必连续。

**定义 12.1.2 (方向导数)** @123

设 $D\subset\mathbf{R}^2$ 为开集，$$z=f(x,y),\qquad (x,y)\in D$$是定义在 $D$ 上的二元函数，$(x_0,y_0)\in D$ 为一定点，$\boldsymbol{v}=(\cos\alpha,\sin\alpha)$ 为一个方向。如果极限$$\lim_{t\to 0+}\frac{f(x_0+t\cos\alpha,y_0+t\sin\alpha)-f(x_0,y_0)}{t}$$存在，则称此极限为函数 $f$ 在点 $(x_0,y_0)$ 沿方向 $\boldsymbol{v}$ 的**方向导数**，记为 $\dfrac{\partial f}{\partial\boldsymbol{v}}(x_0,y_0)$。

**命题 (偏导数与方向导数的关系)** @123

由于 $x$ 轴和 $y$ 轴的正向的方向分别为 $\boldsymbol{e}_1=(1,0)$ 和 $\boldsymbol{e}_2=(0,1)$，从定义立即得到：函数 $f(x,y)$ 在点 $(x_0,y_0)$ 处关于 $x$（或 $y$）可偏导的充分必要条件为 $f(x,y)$ 沿方向 $\boldsymbol{e}_1$ 和 $-\boldsymbol{e}_1$（或方向 $\boldsymbol{e}_2$ 和 $-\boldsymbol{e}_2$）的方向导数都存在且互为相反数，且这时成立$$\frac{\partial f}{\partial x}(x_0,y_0)=\frac{\partial f}{\partial\boldsymbol{e}_1}(x_0,y_0)\qquad\left(\text{或}\ \frac{\partial f}{\partial y}(x_0,y_0)=\frac{\partial f}{\partial\boldsymbol{e}_2}(x_0,y_0)\right).$$

**例 12.1.5 (原点处的方向导数)** @123

求二元函数 $f(x,y)=|x^2-y^2|^{\frac12}$ 在原点沿任一方向的方向导数。

解：对于任一方向 $\boldsymbol{v}=(\cos\alpha,\sin\alpha)$，有$$\frac{f(0+t\cos\alpha,0+t\sin\alpha)-f(0,0)}{t}=\frac{|t|}{t}\,|\cos^2\alpha-\sin^2\alpha|^{\frac12}.$$当 $\cos^2\alpha=\sin^2\alpha$ 时，上式为零，因此 $f(x,y)$ 沿这样的方向的方向导数为零。当 $\cos^2\alpha\neq\sin^2\alpha$ 时，当 $t\to 0+$ 时上式的极限为 $|\cos^2\alpha-\sin^2\alpha|^{\frac12}$，它就是 $f(x,y)$ 沿方向 $\boldsymbol{v}$ 的方向导数；同样可计算出 $f(x,y)$ 沿方向 $-\boldsymbol{v}$ 的方向导数仍为 $|\cos^2\alpha-\sin^2\alpha|^{\frac12}$。特别地，$f(x,y)$ 沿方向 $\boldsymbol{e}_i$ 和 $-\boldsymbol{e}_i\ (i=1,2)$ 的方向导数均为 $1$，因此 $f(x,y)$ 在点 $(0,0)$ 的偏导数不存在。

**定义 (n 元函数的方向导数)** @123

设 $D\subset\mathbf{R}^n$ 为开集，$x^0=(x_1^0,x_2^0,\cdots,x_n^0)$ 为 $D$ 中一定点，$\boldsymbol{v}=(v_1,v_2,\cdots,v_n)$ 为一方向。定义 $D$ 上的 $n$ 元函数 $u=f(x_1,x_2,\cdots,x_n)$ 在点 $x^0$ 的沿方向 $\boldsymbol{v}$ 的方向导数为$$\frac{\partial f}{\partial\boldsymbol{v}}(x_1^0,x_2^0,\cdots,x_n^0)=\lim_{t\to 0+}\frac{f(x_1^0+tv_1,x_2^0+tv_2,\cdots,x_n^0+tv_n)-f(x_1^0,x_2^0,\cdots,x_n^0)}{t}$$（如果等式右面的极限存在的话）。

**定义 12.1.3 (全微分)** @124

设 $D\subset\mathbf{R}^2$ 为开集，$$z=f(x,y),\qquad (x,y)\in D$$是定义在 $D$ 上的二元函数，$(x_0,y_0)\in D$ 为一定点。若存在只与点 $(x_0,y_0)$ 有关而与 $\Delta x,\Delta y$ 无关的常数 $A$ 和 $B$，使得$$\Delta z=A\Delta x+B\Delta y+o\left(\sqrt{\Delta x^2+\Delta y^2}\right),$$这里 $o\left(\sqrt{\Delta x^2+\Delta y^2}\right)$ 表示在 $\sqrt{\Delta x^2+\Delta y^2}\to 0$ 时比 $\sqrt{\Delta x^2+\Delta y^2}$ 高阶的无穷小量，则称函数 $f$ 在点 $(x_0,y_0)$ 处是**可微**的，并称其线性主要部分 $A\Delta x+B\Delta y$ 为 $f$ 在点 $(x_0,y_0)$ 处的**全微分**，记为 $\mathrm{d}z(x_0,y_0)$ 或 $\mathrm{d}f(x_0,y_0)$，即$$\mathrm{d}z(x_0,y_0)=A\mathrm{d}x+B\mathrm{d}y .$$其中 $\Delta z=f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0)$ 称为函数的**全增量**。

**命题 (可微必连续、可微必可偏导)** @124

首先，可以明显看出，如果函数 $f$ 在点 $(x_0,y_0)$ 处可微，则 $f$ 在点 $(x_0,y_0)$ 处是连续的，即**可微必连续**。

其次，若 $\Delta y=0$，便得到$$f(x_0+\Delta x,y_0)-f(x_0,y_0)=A\Delta x+o(\Delta x),$$于是$$\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x,y_0)-f(x_0,y_0)}{\Delta x}=A,$$所以 $\dfrac{\partial f}{\partial x}(x_0,y_0)=A$。同理可证 $\dfrac{\partial f}{\partial y}(x_0,y_0)=B$。因此**可微必可偏导**，同时得到**全微分公式**$$\mathrm{d}f(x_0,y_0)=\frac{\partial f}{\partial x}(x_0,y_0)\mathrm{d}x+\frac{\partial f}{\partial y}(x_0,y_0)\mathrm{d}y .$$

**例 12.1.6 (指数函数的全微分)** @124

求函数 $z=\mathrm{e}^{xy}$ 在点 $(2,1)$ 处的全微分。

解：由于$$\frac{\partial z}{\partial x}=y\mathrm{e}^{xy},\qquad \frac{\partial z}{\partial y}=x\mathrm{e}^{xy},$$则 $\dfrac{\partial z}{\partial x}(2,1)=\mathrm{e}^2$，$\dfrac{\partial z}{\partial y}(2,1)=2\mathrm{e}^2$，所以函数在点 $(2,1)$ 处的全微分为$$\mathrm{d}z=\mathrm{e}^2\mathrm{d}x+2\mathrm{e}^2\mathrm{d}y .$$

**定理 12.1.1 (方向导数的计算公式)** @125

设 $D\subset\mathbf{R}^2$ 为开集，$(x_0,y_0)\in D$ 为一定点。如果函数$$z=f(x,y),\qquad (x,y)\in D$$在 $(x_0,y_0)$ 可微，那么对于任一方向 $\boldsymbol{v}=(\cos\alpha,\sin\alpha)$，$f$ 在 $(x_0,y_0)$ 点沿方向 $\boldsymbol{v}$ 的方向导数存在，且$$\frac{\partial f}{\partial\boldsymbol{v}}(x_0,y_0)=\frac{\partial f}{\partial x}(x_0,y_0)\cos\alpha+\frac{\partial f}{\partial y}(x_0,y_0)\sin\alpha .$$

**定义 (n 元函数的全微分)** @125

如果函数 $f$ 在开集（或区域）$D$ 上的每一点都是可微的，则称 $f$ 在 $D$ 上**可微**，此时成立$$\mathrm{d}z=\frac{\partial f}{\partial x}(x,y)\mathrm{d}x+\frac{\partial f}{\partial y}(x,y)\mathrm{d}y .$$用同样的思想可以定义一般 $n$ 元函数 $u=f(x_1,x_2,\cdots,x_n)$ 的全微分，并可得到$$\mathrm{d}u=\frac{\partial f}{\partial x_1}\mathrm{d}x_1+\frac{\partial f}{\partial x_2}\mathrm{d}x_2+\cdots+\frac{\partial f}{\partial x_n}\mathrm{d}x_n .$$如果 $u=f(x_1,x_2,\cdots,x_n)$ 在 $x=(x_1,x_2,\cdots,x_n)$ 点可微，那么$$\frac{\partial f}{\partial\boldsymbol{v}}=\frac{\partial f}{\partial x_1}\cos\theta_1+\frac{\partial f}{\partial x_2}\cos\theta_2+\cdots+\frac{\partial f}{\partial x_n}\cos\theta_n,$$其中 $\boldsymbol{v}=(\cos\theta_1,\cos\theta_2,\cdots,\cos\theta_n)$ 为一方向，而 $\theta_i$ 就是 $\boldsymbol{v}$ 与 $x_i$ 轴正向的夹角。

**例 12.1.7 (三元函数的全微分)** @125

求函数 $u=x-\cos\dfrac{y}{2}+\arctan\dfrac{z}{y}$ 的全微分。

解：由于$$\frac{\partial u}{\partial x}=1,\qquad \frac{\partial u}{\partial y}=\frac{1}{2}\sin\frac{y}{2}-\frac{z}{y^2+z^2},\qquad \frac{\partial u}{\partial z}=\frac{y}{y^2+z^2},$$所以$$\mathrm{d}u=\mathrm{d}x+\left(\frac{1}{2}\sin\frac{y}{2}-\frac{z}{y^2+z^2}\right)\mathrm{d}y+\frac{y}{y^2+z^2}\mathrm{d}z .$$

**例 12.1.8 (连续、方向导数存在但不可微)** @126

设$$f(x,y)= \begin{cases} \dfrac{2xy^3}{x^2+y^4}, & x^2+y^2\neq 0,\\[2mm] 0, & x^2+y^2=0 . \end{cases}$$由于$$|f(x,y)|=\left|\frac{2xy^2}{x^2+y^4}y\right|\leqslant\left|\frac{x^2+y^4}{x^2+y^4}y\right|=|y|,$$所以 $f(x,y)$ 在 $(0,0)$ 点连续；而 $f(x,y)$ 在 $(0,0)$ 点沿方向 $\boldsymbol{v}=(\cos\alpha,\sin\alpha)$ 的方向导数为$$\frac{\partial f}{\partial\boldsymbol{v}}=\lim_{t\to 0+}\frac{f(0+t\cos\alpha,0+t\sin\alpha)-f(0,0)}{t}=\lim_{t\to 0+}\frac{2\cos\alpha\sin^3\alpha}{\cos^2\alpha+t^2\sin^4\alpha}\,t=0 .$$因此 $f_x(0,0)=f_y(0,0)=0$。但因为$$f(0+\Delta x,0+\Delta y)-f(0,0)-[f_x(0,0)\Delta x+f_y(0,0)\Delta y]=f(\Delta x,\Delta y),$$而$$\lim_{\substack{\Delta y\to 0+\\ \Delta x=\Delta y^2}}\frac{f(\Delta x,\Delta y)}{\sqrt{\Delta x^2+\Delta y^2}} =\lim_{\Delta y\to 0+}\frac{\dfrac{2\Delta x\Delta y^3}{\Delta x^2+\Delta y^4}}{\sqrt{\Delta x^2+\Delta y^2}} =\lim_{\Delta y\to 0+}\frac{\dfrac{2\Delta y^5}{\Delta y^4+\Delta y^4}}{\Delta y\sqrt{1+\Delta y^2}} =\lim_{\Delta y\to 0+}\frac{1}{\sqrt{1+\Delta y^2}}=1\neq 0,$$即$$f(0+\Delta x,0+\Delta y)-f(0,0)-[f_x(0,0)\Delta x+f_y(0,0)\Delta y]\neq o\left(\sqrt{\Delta x^2+\Delta y^2}\right),$$所以 $f(x,y)$ 在 $(0,0)$ 点不可微。

**定理 12.1.2 (可微的充分条件)** @126

设函数 $z=f(x,y)$ 在 $(x_0,y_0)$ 点的某个邻域上存在偏导数，并且偏导数在 $(x_0,y_0)$ 点连续，那么 $f$ 在 $(x_0,y_0)$ 点可微。

**定义 12.1.4 (梯度)** @127

设 $D\subset\mathbf{R}^2$ 为开集，$(x_0,y_0)\in D$ 为一定点。如果函数 $z=f(x,y)$ 在 $(x_0,y_0)$ 点可偏导，则称向量 $(f_x(x_0,y_0),f_y(x_0,y_0))$ 为 $f$ 在点 $(x_0,y_0)$ 的**梯度**，记为 $\operatorname{grad}f(x_0,y_0)$，即$$\operatorname{grad}f(x_0,y_0)=f_x(x_0,y_0)\boldsymbol{i}+f_y(x_0,y_0)\boldsymbol{j} .$$如果 $f$ 在 $(x_0,y_0)$ 点可微，注意到方向导数公式中的 $\|\boldsymbol{v}\|=1$，则得到它的另一种表达：$$\frac{\partial f}{\partial\boldsymbol{v}}(x_0,y_0)=\operatorname{grad}f(x_0,y_0)\cdot\boldsymbol{v}=\|\operatorname{grad}f(x_0,y_0)\|\cos(\operatorname{grad}f,\boldsymbol{v}),$$其中 $(\operatorname{grad}f,\boldsymbol{v})$ 表示 $\operatorname{grad}f(x_0,y_0)$ 与 $\boldsymbol{v}$ 的夹角。

由此可见，函数 $f$ 在其任一可微点的方向导数的绝对值不会超过它在该点的梯度的模 $\|\operatorname{grad}f\|$，且最大值 $\|\operatorname{grad}f\|$ 在梯度方向达到，这就是说，沿着梯度方向函数值增加最快；同样，$f$ 的方向导数的最小值 $-\|\operatorname{grad}f\|$ 在梯度的反方向达到，或者说，沿着梯度相反方向函数值减少最快。

**命题 (梯度的基本性质)** @127

（1）若 $f\equiv c$（$c$ 为常数），则 $\operatorname{grad}f=\boldsymbol{0}$；

（2）若 $\alpha,\beta$ 为常数，则 $\operatorname{grad}(\alpha f+\beta g)=\alpha\operatorname{grad}f+\beta\operatorname{grad}g$；

（3）$\operatorname{grad}(f\cdot g)=f\cdot\operatorname{grad}g+g\cdot\operatorname{grad}f$；

（4）$\operatorname{grad}\left(\dfrac{f}{g}\right)=\dfrac{g\cdot\operatorname{grad}f-f\cdot\operatorname{grad}g}{g^2}\quad(g\neq 0)$。

用同样的思想可以定义一般 $n$ 元函数的梯度：设 $D\subset\mathbf{R}^n$ 为开集，$x^0=(x_1^0,x_2^0,\cdots,x_n^0)\in D$ 为一定点。如果函数 $u=f(x_1,x_2,\cdots,x_n)$ 在 $x^0$ 点可偏导，称向量 $\left(f_{x_1}(x_1^0,x_2^0,\cdots,x_n^0),f_{x_2}(x_1^0,x_2^0,\cdots,x_n^0),\cdots,f_{x_n}(x_1^0,x_2^0,\cdots,x_n^0)\right)$ 为 $f$ 在点 $x^0$ 的**梯度**，记为 $\operatorname{grad}f(x_1^0,x_2^0,\cdots,x_n^0)$（或 $\operatorname{grad}f(x^0)$）。上述关于梯度的基本性质与公式对一般 $n$ 元函数也成立。

**例 12.1.9 (函数值增加最快方向)** @127

设 $f(x,y)=\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}$，$a>b>0$。在上半平面 $\{(x,y)\in\mathbf{R}^2\mid y\geqslant 0\}$ 上，指出函数值增加最快的方向。

解：由于在梯度不为零向量处，梯度方向就是函数值增加最快的方向，所以在 $(x,y)\neq(0,0)$ 的点，函数 $f$ 的梯度$$\operatorname{grad}f(x,y)=\frac{2x}{a^2}\boldsymbol{i}+\frac{2y}{b^2}\boldsymbol{j}$$就是函数值增加最快的方向。而在原点 $(0,0)$，函数 $f$ 的梯度为零向量，这就要用其他方法考虑。由于$$f(x,y)-f(0,0)=\frac{x^2}{a^2}+\frac{y^2}{b^2}=\frac{1}{b^2}(x^2+y^2)-\left(\frac{1}{b^2}-\frac{1}{a^2}\right)x^2,$$因此，在以原点为中心的任意小圆周上，当 $x=0$ 时 $f(x,y)-f(0,0)$ 最大，即函数值增加最大。这就是说，在原点处，沿 $y$ 轴方向函数值增加最快（见图 12.1.3）。

**定义 (高阶偏导数)** @128

设 $z=f(x,y)$ 在区域 $D\subset\mathbf{R}^2$ 上具有偏导函数$$\frac{\partial z}{\partial x}=f_x(x,y)\quad\text{和}\quad\frac{\partial z}{\partial y}=f_y(x,y).$$那么在 $D$ 上，$f_x(x,y)$ 和 $f_y(x,y)$ 都是 $x,y$ 的二元函数。如果这两个偏导函数的偏导数也存在，则称它们是 $f(x,y)$ 的**二阶偏导数**。按照对自变量的求导次序的不同，二阶偏导数有下列四种：$$\frac{\partial^2 z}{\partial x^2}=\frac{\partial}{\partial x}\left(\frac{\partial z}{\partial x}\right)=\frac{\partial}{\partial x}(f_x(x,y))=f_{xx}(x,y),$$$$\frac{\partial^2 z}{\partial x\partial y}=\frac{\partial}{\partial x}\left(\frac{\partial z}{\partial y}\right)=\frac{\partial}{\partial x}(f_y(x,y))=f_{yx}(x,y),$$$$\frac{\partial^2 z}{\partial y\partial x}=\frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)=\frac{\partial}{\partial y}(f_x(x,y))=f_{xy}(x,y),$$$$\frac{\partial^2 z}{\partial y^2}=\frac{\partial}{\partial y}\left(\frac{\partial z}{\partial y}\right)=\frac{\partial}{\partial y}(f_y(x,y))=f_{yy}(x,y),$$其中第二、第三两个二阶偏导数称为**混合偏导数**。可类似得到三阶、四阶以至更高阶偏导数，二阶及二阶以上的偏导数统称为**高阶偏导数**。同样可对 $n$ 元函数 $u=f(x_1,x_2,\cdots,x_n)$ 定义高阶偏导数。

**例 12.1.10 (二阶混合偏导数)** @128

设 $z=\arctan\dfrac{x+y}{1-xy}$，求 $\dfrac{\partial^2 z}{\partial x^2}$，$\dfrac{\partial^2 z}{\partial x\partial y}$，$\dfrac{\partial^2 z}{\partial y\partial x}$，$\dfrac{\partial^2 z}{\partial y^2}$。

解：$$\frac{\partial z}{\partial x}=\frac{1}{1+\left(\dfrac{x+y}{1-xy}\right)^2}\cdot\frac{(1-xy)-(x+y)(-y)}{(1-xy)^2}=\frac{1+y^2}{(1-xy)^2+(x+y)^2}=\frac{1+y^2}{(1+x^2)(1+y^2)}=\frac{1}{1+x^2},$$因此$$\frac{\partial^2 z}{\partial x^2}=\frac{-2x}{(1+x^2)^2},\qquad \frac{\partial^2 z}{\partial y\partial x}=\frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)=\frac{\partial}{\partial y}\left(\frac{1}{1+x^2}\right)=0 .$$同理 $\dfrac{\partial z}{\partial y}=\dfrac{1}{1+y^2}$，因此$$\frac{\partial^2 z}{\partial x\partial y}=0,\qquad \frac{\partial^2 z}{\partial y^2}=\frac{-2y}{(1+y^2)^2}.$$注意本例中两个混合偏导数是相等的。

**例 12.1.11 (混合偏导数不相等的函数)** @129

设$$f(x,y)= \begin{cases} xy\dfrac{x^2-y^2}{x^2+y^2}, & x^2+y^2\neq 0,\\[2mm] 0, & x^2+y^2=0, \end{cases}$$那么它的一阶偏导数为$$f_x(x,y)= \begin{cases} y\dfrac{x^4+4x^2y^2-y^4}{(x^2+y^2)^2}, & x^2+y^2\neq 0,\\[2mm] 0, & x^2+y^2=0, \end{cases}$$$$f_y(x,y)= \begin{cases} x\dfrac{x^4-4x^2y^2-y^4}{(x^2+y^2)^2}, & x^2+y^2\neq 0,\\[2mm] 0, & x^2+y^2=0 . \end{cases}$$于是$$\frac{\partial^2 z}{\partial y\partial x}(0,0)=f_{xy}(0,0)=\lim_{\Delta y\to 0}\frac{f_x(0,0+\Delta y)-f_x(0,0)}{\Delta y}=\lim_{\Delta y\to 0}\frac{\dfrac{\Delta y^5}{\Delta y^4}-0}{\Delta y}=-1,$$$$\frac{\partial^2 z}{\partial x\partial y}(0,0)=f_{yx}(0,0)=\lim_{\Delta x\to 0}\frac{f_y(0+\Delta x,0)-f_y(0,0)}{\Delta x}=\lim_{\Delta x\to 0}\frac{\dfrac{\Delta x^5}{\Delta x^4}-0}{\Delta x}=1 .$$注意本例中 $f(x,y)$ 在 $(0,0)$ 点的两个混合偏导数不相等。

**定理 12.1.3 (混合偏导数相等的条件)** @129

如果函数 $z=f(x,y)$ 的两个混合偏导数 $f_{xy}$ 和 $f_{yx}$ 在点 $(x_0,y_0)$ 连续，那么等式$$f_{xy}(x_0,y_0)=f_{yx}(x_0,y_0)$$成立。

**例 12.1.12 (高阶偏导数的计算)** @130

设 $z=(x^2+y^2)\mathrm{e}^{x+y}$，计算 $\dfrac{\partial^{p+q}z}{\partial x^p\partial y^q}$（$p,q$ 为正整数）。

解：由于$$\frac{\partial^k}{\partial x^k}\left(\mathrm{e}^{x+y}\right)=\frac{\partial^k}{\partial y^k}\left(\mathrm{e}^{x+y}\right)=\mathrm{e}^{x+y},\qquad k=1,2,\cdots,$$因此，关于 $y$ 用 Leibniz 公式，得$$\frac{\partial^q z}{\partial y^q}=(x^2+y^2)\mathrm{e}^{x+y}+\mathrm{C}_q^1(2y)\mathrm{e}^{x+y}+\mathrm{C}_q^2\cdot 2\cdot\mathrm{e}^{x+y}=\left[x^2+y^2+2qy+q(q-1)\right]\mathrm{e}^{x+y}.$$关于 $x$ 再用一次 Leibniz 公式，就得到$$\frac{\partial^{p+q}z}{\partial x^p\partial y^q}=\left[x^2+y^2+2(px+qy)+p(p-1)+q(q-1)\right]\mathrm{e}^{x+y}.$$

**定义 (高阶微分)** @131

设 $z=f(x,y)$ 在区域 $D\subset\mathbf{R}^2$ 上具有连续偏导数，那么它是可微的，并且$$\mathrm{d}z=\frac{\partial z}{\partial x}\mathrm{d}x+\frac{\partial z}{\partial y}\mathrm{d}y .$$若 $z$ 还具有二阶连续偏导数，那么 $\dfrac{\partial z}{\partial x}$ 与 $\dfrac{\partial z}{\partial y}$ 也是可微的，从而 $\mathrm{d}z$ 可微。我们称 $\mathrm{d}z$ 的微分为 $z$ 的**二阶微分**，记为$$\mathrm{d}^2z=\mathrm{d}(\mathrm{d}z).$$一般地，可在 $z$ 的 $k$ 阶微分 $\mathrm{d}^kz$ 的基础上定义它的 $k+1$ 阶微分为（如果存在的话）$$\mathrm{d}^{k+1}z=\mathrm{d}\left(\mathrm{d}^kz\right),\qquad k=1,2,\cdots .$$二阶及二阶以上的微分统称为**高阶微分**。由于对自变量 $x,y$ 总有$$\mathrm{d}^2x=\mathrm{d}(\mathrm{d}x)=0,\qquad \mathrm{d}^2y=\mathrm{d}(\mathrm{d}y)=0,$$于是 $z=f(x,y)$ 的二阶微分为$$\mathrm{d}^2z=\mathrm{d}(\mathrm{d}z)=\mathrm{d}\left(\frac{\partial z}{\partial x}\mathrm{d}x+\frac{\partial z}{\partial y}\mathrm{d}y\right) =\frac{\partial^2 z}{\partial x^2}\mathrm{d}x^2+2\frac{\partial^2 z}{\partial x\partial y}\mathrm{d}x\mathrm{d}y+\frac{\partial^2 z}{\partial y^2}\mathrm{d}y^2,$$这里 $\mathrm{d}x^2$ 和 $\mathrm{d}y^2$ 分别表示 $(\mathrm{d}x)^2$ 和 $(\mathrm{d}y)^2$。若将 $\dfrac{\partial}{\partial x}$ 和 $\dfrac{\partial}{\partial y}$ 看作求偏导数的运算符号，并约定$$\left(\frac{\partial}{\partial x}\right)^2=\frac{\partial^2}{\partial x^2},\qquad \left(\frac{\partial}{\partial x}\right)\left(\frac{\partial}{\partial y}\right)=\frac{\partial^2}{\partial x\partial y},\qquad \left(\frac{\partial}{\partial y}\right)^2=\frac{\partial^2}{\partial y^2},$$那么一阶和二阶的微分公式可以分别表示为$$\mathrm{d}z=\left(\mathrm{d}x\frac{\partial}{\partial x}+\mathrm{d}y\frac{\partial}{\partial y}\right)z,$$$$\mathrm{d}^2z=\left(\mathrm{d}x\frac{\partial}{\partial x}+\mathrm{d}y\frac{\partial}{\partial y}\right)^2z .$$同样地约定$$\left(\frac{\partial}{\partial x}\right)^p=\frac{\partial^p}{\partial x^p},\qquad \left(\frac{\partial}{\partial x}\right)^p\left(\frac{\partial}{\partial y}\right)^q=\frac{\partial^{p+q}}{\partial x^p\partial y^q},\qquad \left(\frac{\partial}{\partial y}\right)^q=\frac{\partial^q}{\partial y^q}\qquad(p,q=1,2,\cdots),$$读者不难用数学归纳法证明高阶微分公式$$\mathrm{d}^kz=\left(\mathrm{d}x\frac{\partial}{\partial x}+\mathrm{d}y\frac{\partial}{\partial y}\right)^kz,\qquad k=1,2,\cdots .$$对 $n$ 元函数 $u=f(x_1,x_2,\cdots,x_n)$ 可同样定义各阶微分，并且成立$$\mathrm{d}^ku=\left(\mathrm{d}x_1\frac{\partial}{\partial x_1}+\mathrm{d}x_2\frac{\partial}{\partial x_2}+\cdots+\mathrm{d}x_n\frac{\partial}{\partial x_n}\right)^ku,\qquad k=1,2,\cdots .$$

**例 12.1.13 (三阶全微分)** @132

设 $u=xyz$，计算 $\mathrm{d}^3u$。

解：易算得$$\frac{\partial^3u}{\partial x^3}=\frac{\partial^3u}{\partial y^3}=\frac{\partial^3u}{\partial z^3}=0,$$$$\frac{\partial^3u}{\partial x^2\partial y}=\frac{\partial^3u}{\partial x\partial y^2}=\frac{\partial^3u}{\partial x^2\partial z}=\frac{\partial^3u}{\partial x\partial z^2}=\frac{\partial^3u}{\partial y^2\partial z}=\frac{\partial^3u}{\partial y\partial z^2}=0,$$以及$$\frac{\partial^3u}{\partial x\partial y\partial z}=1 .$$利用上面所述的多元函数的高阶微分公式，可得$$\mathrm{d}^3u=\left(\mathrm{d}x\frac{\partial}{\partial x}+\mathrm{d}y\frac{\partial}{\partial y}+\mathrm{d}z\frac{\partial}{\partial z}\right)^3u=6\mathrm{d}x\mathrm{d}y\mathrm{d}z .$$

**定义 (向量值函数的导数)** @132

为方便，本节中总是将向量记号 $\boldsymbol{x},\boldsymbol{f}$ 和 $\boldsymbol{y}$ 等视为列向量。将 $\mathbf{R}^n$ 上区域 $D$ 上的 $n$ 元 $m$ 值向量值函数$$\boldsymbol{f}:D\to\mathbf{R}^m,\qquad \boldsymbol{x}\mapsto\boldsymbol{y}=\boldsymbol{f}(\boldsymbol{x})$$写成坐标分量形式$$\begin{cases} y_1=f_1(x_1,x_2,\cdots,x_n),\\ y_2=f_2(x_1,x_2,\cdots,x_n),\\ \qquad\cdots\cdots\cdots\cdots\\ y_m=f_m(x_1,x_2,\cdots,x_n), \end{cases}\qquad (x_1,x_2,\cdots,x_n)^{\mathrm{T}}\in D,$$并设点 $x^0=(x_1^0,x_2^0,\cdots,x_n^0)^{\mathrm{T}}\in D$（记号 "$\mathrm{T}$" 表示转置）。

若 $\boldsymbol{f}$ 的每一个分量函数 $f_i(x_1,x_2,\cdots,x_n)\ (i=1,2,\cdots,m)$ 都在 $x^0$ 点可偏导，就称向量值函数 $\boldsymbol{f}$ 在 $x^0$ 点**可导**，并称矩阵$$\left(\frac{\partial f_i}{\partial x_j}(x^0)\right)_{m\times n}= \begin{pmatrix} \dfrac{\partial f_1}{\partial x_1}(x^0) & \dfrac{\partial f_1}{\partial x_2}(x^0) & \cdots & \dfrac{\partial f_1}{\partial x_n}(x^0)\\[2mm] \dfrac{\partial f_2}{\partial x_1}(x^0) & \dfrac{\partial f_2}{\partial x_2}(x^0) & \cdots & \dfrac{\partial f_2}{\partial x_n}(x^0)\\[2mm] \vdots & \vdots & & \vdots\\[2mm] \dfrac{\partial f_m}{\partial x_1}(x^0) & \dfrac{\partial f_m}{\partial x_2}(x^0) & \cdots & \dfrac{\partial f_m}{\partial x_n}(x^0) \end{pmatrix}$$为向量值函数 $\boldsymbol{f}$ 在 $x^0$ 点的**导数**或 **Jacobi 矩阵**，记为 $\boldsymbol{f}'(x^0)$（或 $\mathrm{D}\boldsymbol{f}(x^0)$，$J_{\boldsymbol{f}}(x^0)$）。

如果向量值函数 $\boldsymbol{f}$ 在 $D$ 上每一点可导，就称 $\boldsymbol{f}$ 在 $D$ 上**可导**，这时对应关系$$\boldsymbol{x}\in D\mapsto\boldsymbol{f}'(x)=J_{\boldsymbol{f}}(x)$$称为 $\boldsymbol{f}$ 在 $D$ 上的导数，记为 $\boldsymbol{f}'(x)$（或 $\mathrm{D}\boldsymbol{f}(x)$，$J_{\boldsymbol{f}}(x)$）。

**注**　$n$ 元函数 $z=f(x_1,x_2,\cdots,x_n)$ 是 $m=1$ 时的特殊情形，所以它在 $x^0$ 点的导数就是$$\boldsymbol{f}'(x^0)=\left(\frac{\partial f}{\partial x_1}(x^0),\frac{\partial f}{\partial x_2}(x^0),\cdots,\frac{\partial f}{\partial x_n}(x^0)\right).$$

若 $\boldsymbol{f}$ 的每一个分量函数 $f_i$ 的偏导数都在 $x^0$ 点连续，即 $\boldsymbol{f}$ 的 Jacobi 矩阵的每个元素都在 $x^0$ 点连续，则称向量值函数 $\boldsymbol{f}$ 的导数在 $x^0$ 点连续；如果 $\boldsymbol{f}$ 的导数在 $D$ 上每一点连续，则称 $\boldsymbol{f}$ 的导数在 $D$ 上连续。

**例 12.1.14 (空间曲线的切向量)** @133

向量值函数$$\boldsymbol{f}:[\alpha,\beta]\to\mathbf{R}^3,\qquad t\mapsto \begin{pmatrix} x(t)\\ y(t)\\ z(t) \end{pmatrix}$$用坐标分量表示就是$$\begin{cases} x=x(t),\\ y=y(t),\\ z=z(t), \end{cases}\qquad t\in[\alpha,\beta].$$这是空间曲线的参数方程，$\boldsymbol{f}$ 的导数 $(x'(t),y'(t),z'(t))^{\mathrm{T}}$ 就是该空间曲线在 $(x(t),y(t),z(t))^{\mathrm{T}}$ 点的切向量。如果这条曲线是质点关于时间 $t$ 的运动轨迹，那么 $\boldsymbol{f}$ 的导数 $(x'(t),y'(t),z'(t))^{\mathrm{T}}$ 就是质点运动的速度。

**例 12.1.15 (向量值函数的导数)** @133

求向量值函数$$\boldsymbol{f}(x,y,z)= \begin{pmatrix} x^3+z\mathrm{e}^y\\ y^3+z\ln x \end{pmatrix}$$在 $(1,1,1)$ 点的导数。

解：这时坐标分量函数为$$f_1(x,y,z)=x^3+z\mathrm{e}^y,\qquad f_2(x,y,z)=y^3+z\ln x,$$因此$$\boldsymbol{f}'(1,1,1)= \begin{pmatrix} \dfrac{\partial f_1}{\partial x} & \dfrac{\partial f_1}{\partial y} & \dfrac{\partial f_1}{\partial z}\\[2mm] \dfrac{\partial f_2}{\partial x} & \dfrac{\partial f_2}{\partial y} & \dfrac{\partial f_2}{\partial z} \end{pmatrix}_{(1,1,1)} = \begin{pmatrix} 3x^2 & z\mathrm{e}^y & \mathrm{e}^y\\[2mm] \dfrac{z}{x} & 3y^2 & \ln x \end{pmatrix}_{(1,1,1)} = \begin{pmatrix} 3 & \mathrm{e} & \mathrm{e}\\ 1 & 3 & 0 \end{pmatrix}.$$

**定义 (向量值函数的微分)** @133

若存在只与 $x^0$ 有关、而与 $\Delta\boldsymbol{x}$ 无关的 $m\times n$ 矩阵 $A$，使得在 $x^0$ 点附近成立$$\Delta\boldsymbol{y}=\boldsymbol{f}(x^0+\Delta\boldsymbol{x})-\boldsymbol{f}(x^0)=A\Delta\boldsymbol{x}+o(\Delta\boldsymbol{x})$$（其中 $\Delta\boldsymbol{x}=(\Delta x_1,\Delta x_2,\cdots,\Delta x_n)^{\mathrm{T}}$；$o(\Delta\boldsymbol{x})$ 是列向量，其模是 $\|\Delta\boldsymbol{x}\|$ 的高阶无穷小量），则称向量值函数 $\boldsymbol{f}$ 在 $x^0$ 点**可微**，并称 $A\Delta\boldsymbol{x}$ 为 $\boldsymbol{f}$ 在 $x^0$ 点的**微分**，记为 $\mathrm{d}\boldsymbol{y}$。若将 $\Delta\boldsymbol{x}$ 记为 $\mathrm{d}\boldsymbol{x}=(\mathrm{d}x_1,\mathrm{d}x_2,\cdots,\mathrm{d}x_n)^{\mathrm{T}}$，那么就有 $\mathrm{d}\boldsymbol{y}=A\mathrm{d}\boldsymbol{x}$。如果向量值函数 $\boldsymbol{f}$ 在 $D$ 上每一点可微，则称 $\boldsymbol{f}$ 在 $D$ 上可微。

**定理 12.1.4 (向量值函数可微的充要条件)** @134

向量值函数 $\boldsymbol{f}$ 在 $x^0$ 点可微的充分必要条件是它的坐标分量函数 $f_i(x_1,x_2,\cdots,x_n)\ (i=1,2,\cdots,m)$ 都在 $x^0$ 点可微。此时成立微分公式$$\mathrm{d}\boldsymbol{y}=\boldsymbol{f}'(x^0)\mathrm{d}\boldsymbol{x}.$$

**注 (向量值函数与一元函数微分公式的统一)** @134

综合上述三点，我们可以得到以下的统一表述：向量值函数 $\boldsymbol{f}$ 连续、可导和可微就是它的每一个坐标分量函数 $f_i(x_1,x_2,\cdots,x_n)\ (i=1,2,\cdots,m)$ 连续、可导和可微。

此外，在用 Jacobi 矩阵定义了向量值函数的导数 $\boldsymbol{f}'(x^0)$ 之后，多元函数和向量值函数的微分公式与一元函数的微分公式$$\mathrm{d}y=f'(x)\mathrm{d}x$$在形式上就是完全一致的。也就是说，只要将 $x,y$ 和 $f$ 理解为向量，这就是多元函数和向量值函数的微分公式。

#### 习题（p135–137）

**习题 1** @135

求下列函数的偏导数：

(1) $z=x^{5}-6x^{4}y^{2}+y^{6}$；

(2) $z=x^{2}\ln(x^{2}+y^{2})$；

(3) $z=xy+\dfrac{x}{y}$；

(4) $z=\sin(xy)+\cos^{2}(xy)$；

(5) $z=e^{x}(\cos y+x\sin y)$；

(6) $z=\tan\left(\dfrac{x^{2}}{y}\right)$；

(7) $z=\sin\dfrac{x}{y}\cdot\cos\dfrac{y}{x}$；

(8) $z=(1+xy)^{y}$；

(9) $z=\ln(x+\ln y)$；

(10) $z=\arctan\dfrac{x+y}{1-xy}$；

(11) $u=e^{x(x^{2}+y^{2}+z^{2})}$；

(12) $u=x^{\frac{y}{z}}$；

(13) $u=\dfrac{1}{\sqrt{x^{2}+y^{2}+z^{2}}}$；

(14) $u=x^{y^{z}}$；

(15) $u=\sum\limits_{i=1}^{n}a_{i}x_{i}$（$a_{i}$ 为常数）；

(16) $u=\sum\limits_{i,j=1}^{n}a_{ij}x_{i}x_{j}$（$a_{ij}=a_{ji}$ 且为常数）。

**习题 2** @135

设 $f(x,y)=x+y-\sqrt{x^{2}+y^{2}}$，求 $f_{x}(3,4)$ 及 $f_{y}(3,4)$。

**习题 3** @135

设 $z=e^{\frac{x}{y^{2}}}$，验证$$2x\frac{\partial z}{\partial x}+y\frac{\partial z}{\partial y}=0.$$

**习题 4** @135

曲线$$\begin{cases} z=\dfrac{x^{2}+y^{2}}{4},\\ y=4 \end{cases}$$在点 $(2,4,5)$ 处的切线与 $x$ 轴的正向所夹的角度是多少？

**习题 5** @135

求下列函数在指定点的全微分：

(1) $f(x,y)=3x^{2}y-xy^{2}$，在点 $(1,2)$；

(2) $f(x,y)=\ln(1+x^{2}+y^{2})$，在点 $(2,4)$；

(3) $f(x,y)=\dfrac{\sin x}{y^{2}}$，在点 $(0,1)$ 和 $\left(\dfrac{\pi}{4},2\right)$。

**习题 6** @135

求下列函数的全微分：

(1) $z=y^{x}$；

(2) $z=xye^{xy}$；

(3) $z=\dfrac{x+y}{x-y}$；

(4) $z=\dfrac{y}{\sqrt{x^{2}+y^{2}}}$；

(5) $u=\sqrt{x^{2}+y^{2}+z^{2}}$；

(6) $u=\ln(x^{2}+y^{2}+z^{2})$。

**习题 7** @135

求函数 $z=xe^{2y}$ 在点 $P(1,0)$ 处的沿从点 $P(1,0)$ 到点 $Q(2,-1)$ 方向的方向导数。

**习题 8** @135

设 $z=x^{2}-xy+y^{2}$，求它在点 $(1,1)$ 处的沿方向 $\boldsymbol{v}=(\cos\alpha,\sin\alpha)$ 的方向导数，并指出：

(1) 沿哪个方向的方向导数最大？

(2) 沿哪个方向的方向导数最小？

(3) 沿哪个方向的方向导数为零？

**习题 9** @135

如果可微函数 $f(x,y)$ 在点 $(1,2)$ 处的从点 $(1,2)$ 到点 $(2,2)$ 方向的方向导数为 $2$，从点 $(1,2)$ 到点 $(1,1)$ 方向的方向导数为 $-2$。求

(1) 这个函数在点 $(1,2)$ 处的梯度；

(2) 点 $(1,2)$ 处的从点 $(1,2)$ 到点 $(4,6)$ 方向的方向导数。

**习题 10** @136

求下列函数的梯度：

(1) $z=x^{2}+y^{2}\sin(xy)$；

(2) $z=1-\left(\dfrac{x^{2}}{a^{2}}+\dfrac{y^{2}}{b^{2}}\right)$；

(3) $u=x^{2}+2y^{2}+3z^{2}+3xy+4yz+6x-2y-5z$，在点 $(1,1,1)$。

**习题 11** @136

对于函数 $f(x,y)=xy$，在第 I 象限（包括边界）的每一点，指出函数值增加最快的方向。

**习题 12** @136

验证函数$$f(x,y)=\sqrt[3]{xy}$$在原点 $(0,0)$ 连续且可偏导，但除方向 $\boldsymbol{e}_{i}$ 和 $-\boldsymbol{e}_{i}\ (i=1,2)$ 外，在原点的沿其他方向的方向导数都不存在。

**习题 13** @136

验证函数$$f(x,y)=\begin{cases} \dfrac{xy}{\sqrt{x^{2}+y^{2}}}, & x^{2}+y^{2}\neq 0,\\[6pt] 0, & x^{2}+y^{2}=0 \end{cases}$$在原点 $(0,0)$ 连续且可偏导，但它在原点不可微。

**习题 14** @136

验证函数$$f(x,y)=\begin{cases} (x^{2}+y^{2})\sin\dfrac{1}{x^{2}+y^{2}}, & x^{2}+y^{2}\neq 0,\\[6pt] 0, & x^{2}+y^{2}=0 \end{cases}$$的偏导函数 $f_{x}(x,y),f_{y}(x,y)$ 在原点 $(0,0)$ 不连续，但它在原点可微。

**习题 15** @136

证明函数$$f(x,y)=\begin{cases} \dfrac{2xy^{2}}{x^{2}+y^{4}}, & x^{2}+y^{2}\neq 0,\\[6pt] 0, & x^{2}+y^{2}=0 \end{cases}$$在原点 $(0,0)$ 处沿各个方向的方向导数都存在，但它在原点不连续，因而不可微。

**习题 16** @136

计算下列函数的高阶导数：

(1) $z=\arctan\dfrac{y}{x}$，求 $\dfrac{\partial^{2}z}{\partial x^{2}},\dfrac{\partial^{2}z}{\partial x\partial y},\dfrac{\partial^{2}z}{\partial y^{2}}$；

(2) $z=x\sin(x+y)+y\cos(x+y)$，求 $\dfrac{\partial^{2}z}{\partial x^{2}},\dfrac{\partial^{2}z}{\partial x\partial y},\dfrac{\partial^{2}z}{\partial y^{2}}$；

(3) $z=xe^{xy}$，求 $\dfrac{\partial^{3}z}{\partial x^{2}\partial y},\dfrac{\partial^{3}z}{\partial x\partial y^{2}}$；

(4) $u=\ln(ax+by+cz)$，求 $\dfrac{\partial^{4}u}{\partial x^{4}},\dfrac{\partial^{4}u}{\partial x^{2}\partial y^{2}}$；

(5) $z=(x-a)^{p}(y-b)^{q}$，求 $\dfrac{\partial^{p+q}z}{\partial x^{p}\partial y^{q}}$；

(6) $u=xyze^{x+y+z}$，求 $\dfrac{\partial^{p+q+r}u}{\partial x^{p}\partial y^{q}\partial z^{r}}$。

**习题 17** @136

计算下列函数的高阶微分：

(1) $z=x\ln(xy)$，求 $\mathrm{d}^{2}z$；

(2) $z=\sin^{2}(ax+by)$，求 $\mathrm{d}^{3}z$；

(3) $u=e^{x+y+z}(x^{2}+y^{2}+z^{2})$，求 $\mathrm{d}^{3}u$；

(4) $z=e^{x}\sin y$，求 $\mathrm{d}^{4}z$。

**习题 18** @137

函数 $z=f(x,y)$ 满足$$\frac{\partial z}{\partial x}=-\sin y+\frac{1}{1-xy},\quad\text{及}\quad f(0,y)=2\sin y+y^{3}.$$求 $f(x,y)$ 的表达式。

**习题 19** @137

验证：

(1) $z=e^{-kn^{2}t}\sin(ny)$ 满足热传导方程 $\dfrac{\partial z}{\partial t}=k\dfrac{\partial^{2}z}{\partial y^{2}}$；

(2) $u=z\arctan\dfrac{x}{y}$ 满足 Laplace 方程 $\dfrac{\partial^{2}u}{\partial x^{2}}+\dfrac{\partial^{2}u}{\partial y^{2}}+\dfrac{\partial^{2}u}{\partial z^{2}}=0$。

**习题 20** @137

设 $f(r,t)=t^{\alpha}e^{-\frac{r^{2}}{4t}}$，确定 $\alpha$ 使得 $f$ 满足方程$$\frac{\partial f}{\partial t}=\frac{1}{r^{2}}\frac{\partial}{\partial r}\left(r^{2}\frac{\partial f}{\partial r}\right).$$

**习题 21** @137

求下列向量值函数在指定点的导数：

(1) $f(x)=(a\cos x,b\sin x,cx)^{\mathrm{T}}$，在 $x=\dfrac{\pi}{4}$ 点；

(2) $f(x,y,z)=(3x+e^{y}\cot z,x^{3}+y^{3}\tan z)^{\mathrm{T}}$，在 $\left(1,2,\dfrac{\pi}{4}\right)$ 点；

(3) $g(u,v)=(u\cos v,u\sin v,v)^{\mathrm{T}}$，在 $(1,\pi)$ 点。

**习题 22** @137

设 $f:\mathbf{R}^{3}\to\mathbf{R}^{3}$ 为向量值函数。

(1) 如果坐标分量函数 $f_{1}(x,y,z)=x,f_{2}(x,y,z)=y,f_{3}(x,y,z)=z$，证明 $f$ 的导数是单位阵；

(2) 写出坐标分量函数的一般形式，使 $f$ 的导数是单位阵；

(3) 如果已知 $f$ 的导数是对角阵 $\operatorname{diag}(p(x),q(y),r(z))$，那么坐标分量函数应该具有什么样的形式？

### 12.2 多元复合函数的求导法则（p137–145）

#### 一、 链式法则

**定理 12.2.1 (链式法则)** @137

设 $z=f(x,y)$，$(x,y)\in D_f$ 是区域 $D_f\subset\mathbf{R}^2$ 上的二元函数，而

$$\mathbf{g}:D_g\to\mathbf{R}^2,\qquad (u,v)\mapsto\bigl(x(u,v),y(u,v)\bigr)$$

是区域 $D_g\subset\mathbf{R}^2$ 上的二元二维向量值函数。如果 $\mathbf{g}$ 的值域 $\mathbf{g}(D_g)\subset D_f$，那么可以构造复合函数

$$z=f\circ\mathbf{g}=f\bigl[x(u,v),y(u,v)\bigr],\qquad (u,v)\in D_g .$$

设 $\mathbf{g}$ 在 $(u_0,v_0)\in D_g$ 点可导，即 $x=x(u,v)$，$y=y(u,v)$ 在 $(u_0,v_0)$ 点可偏导，记 $x_0=x(u_0,v_0)$，$y_0=y(u_0,v_0)$。如果 $f$ 在 $(x_0,y_0)$ 点可微，那么

$$\frac{\partial z}{\partial u}(u_0,v_0)=\frac{\partial z}{\partial x}(x_0,y_0)\,\frac{\partial x}{\partial u}(u_0,v_0)+\frac{\partial z}{\partial y}(x_0,y_0)\,\frac{\partial y}{\partial u}(u_0,v_0),$$

$$\frac{\partial z}{\partial v}(u_0,v_0)=\frac{\partial z}{\partial x}(x_0,y_0)\,\frac{\partial x}{\partial v}(u_0,v_0)+\frac{\partial z}{\partial y}(x_0,y_0)\,\frac{\partial y}{\partial v}(u_0,v_0).$$

**注 (定理条件不能减弱)** @138

定理条件「$f$ 可微」不能减弱为「$f$ 可偏导」。

**例 12.2.1 (链式法则失效的例子)** @138

从上节已经知道，

$$z=f(x,y)=\begin{cases}\dfrac{2xy^3}{x^2+y^4}, & x^2+y^2\neq 0,\\[2mm] 0, & x^2+y^2=0\end{cases}$$

在 $(0,0)$ 点可偏导，且 $f_x(0,0)=f_y(0,0)=0$，但它在 $(0,0)$ 点不可微。

现在设 $x,y$ 分别是自变量 $t$ 的函数

$$\begin{cases}x=t^2,\\ y=t,\end{cases}$$

直接代入就知道这个复合函数实质上是 $z=t$，因此它在 $t=0$ 点的导数为

$$\frac{\mathrm{d}z}{\mathrm{d}t}(0)=1 .$$

若贸然套用链式法则，就会导出

$$\frac{\mathrm{d}z}{\mathrm{d}t}(0)=\bigl[f_x(t^2,t)\cdot 2t+f_y(t^2,t)\cdot 1\bigr]\Big|_{t=0}=\bigl[f_x(0,0)\cdot 2\cdot 0+f_y(0,0)\cdot 1\bigr]=0$$

的错误结果。

下面不加证明地把链式法则推至一般情况。设

$$z=f(y_1,y_2,\cdots,y_m),\qquad (y_1,y_2,\cdots,y_m)\in D_f$$

为区域 $D_f\subset\mathbf{R}^m$ 上的 $m$ 元函数，又设

$$\mathbf{g}:D_g\to\mathbf{R}^m,\qquad (x_1,x_2,\cdots,x_n)\mapsto(y_1,y_2,\cdots,y_m)$$

是区域 $D_g\subset\mathbf{R}^n$ 上的 $n$ 元 $m$ 维向量值函数。如果 $\mathbf{g}$ 的值域 $\mathbf{g}(D_g)\subset D_f$，那么可以构造复合函数

$$z=f\circ\mathbf{g}=f\bigl[y_1(x_1,\cdots,x_n),y_2(x_1,\cdots,x_n),\cdots,y_m(x_1,\cdots,x_n)\bigr],\qquad (x_1,x_2,\cdots,x_n)\in D_g .$$

**定理 12.2.2 (链式法则)** @139

设 $\mathbf{g}$ 在 $\boldsymbol{x}^0\in D_g$ 点可导，即 $y_1,y_2,\cdots,y_m$ 在 $\boldsymbol{x}^0$ 点可偏导，且 $f$ 在 $\boldsymbol{y}^0=\mathbf{g}(\boldsymbol{x}^0)$ 点可微，则

$$\frac{\partial z}{\partial x_i}(\boldsymbol{x}^0)=\frac{\partial z}{\partial y_1}(\boldsymbol{y}^0)\frac{\partial y_1}{\partial x_i}(\boldsymbol{x}^0)+\frac{\partial z}{\partial y_2}(\boldsymbol{y}^0)\frac{\partial y_2}{\partial x_i}(\boldsymbol{x}^0)+\cdots+\frac{\partial z}{\partial y_m}(\boldsymbol{y}^0)\frac{\partial y_m}{\partial x_i}(\boldsymbol{x}^0),\quad i=1,2,\cdots,n .$$

上式可以用矩阵表示为

$$\left(\frac{\partial z}{\partial x_1},\frac{\partial z}{\partial x_2},\cdots,\frac{\partial z}{\partial x_n}\right)_{\boldsymbol{x}=\boldsymbol{x}^0} =\left(\frac{\partial z}{\partial y_1},\frac{\partial z}{\partial y_2},\cdots,\frac{\partial z}{\partial y_m}\right)_{\boldsymbol{y}=\boldsymbol{y}^0} \begin{pmatrix} \dfrac{\partial y_1}{\partial x_1} & \dfrac{\partial y_1}{\partial x_2} & \cdots & \dfrac{\partial y_1}{\partial x_n}\\[2mm] \dfrac{\partial y_2}{\partial x_1} & \dfrac{\partial y_2}{\partial x_2} & \cdots & \dfrac{\partial y_2}{\partial x_n}\\[2mm] \vdots & \vdots & & \vdots\\[2mm] \dfrac{\partial y_m}{\partial x_1} & \dfrac{\partial y_m}{\partial x_2} & \cdots & \dfrac{\partial y_m}{\partial x_n} \end{pmatrix}_{\boldsymbol{x}=\boldsymbol{x}^0},$$

或用向量值函数的导数记号表为

$$(f\circ\mathbf{g})'(\boldsymbol{x}_0)=f'(\boldsymbol{y}_0)\,\mathbf{g}'(\boldsymbol{x}_0).$$

**例 12.2.2 (复合函数的链式法则)** @139

设 $z=\arctan(xy)$，$y=\mathrm{e}^{x}$，求 $\left.\dfrac{\mathrm{d}z}{\mathrm{d}x}\right|_{x=0}$。

**解** 由链式法则

$$\frac{\mathrm{d}z}{\mathrm{d}x}=\frac{\partial z}{\partial x}\frac{\mathrm{d}x}{\mathrm{d}x}+\frac{\partial z}{\partial y}\frac{\mathrm{d}y}{\mathrm{d}x} =\frac{y}{1+x^2y^2}\cdot 1+\frac{x}{1+x^2y^2}\cdot \mathrm{e}^{x} =\frac{\mathrm{e}^{x}(1+x)}{1+x^2\mathrm{e}^{2x}} .$$

于是

$$\left.\frac{\mathrm{d}z}{\mathrm{d}x}\right|_{x=0}=1 .$$

**例 12.2.3 (二元复合函数求偏导)** @140

设 $z=\dfrac{x^2}{y}$，而 $x=u-2v$，$y=2u+v$，计算 $\dfrac{\partial z}{\partial u}$，$\dfrac{\partial z}{\partial v}$。

**解** 由链式法则

$$\frac{\partial z}{\partial u}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial u}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial u} =\frac{2x}{y}\cdot 1+\left(-\frac{x^2}{y^2}\right)\cdot 2 =\frac{2(u-2v)}{2u+v}-\frac{2(u-2v)^2}{(2u+v)^2} =\frac{2(u-2v)(u+3v)}{(2u+v)^2};$$

$$\frac{\partial z}{\partial v}=\frac{\partial z}{\partial x}\frac{\partial x}{\partial v}+\frac{\partial z}{\partial y}\frac{\partial y}{\partial v} =\frac{2x}{y}\cdot(-2)+\left(-\frac{x^2}{y^2}\right)\cdot 1 =-\frac{4(u-2v)}{2u+v}-\frac{(u-2v)^2}{(2u+v)^2} =\frac{(2v-u)(9u+2v)}{(2u+v)^2}.$$

**例 12.2.4 (幂指函数的偏导数)** @140

设 $z=(2x+y)^{x+2y}$，计算 $\dfrac{\partial z}{\partial x}$，$\dfrac{\partial z}{\partial y}$。

**解** 设 $u=2x+y$，$v=x+2y$，则 $z=u^{v}$。于是

$$\frac{\partial z}{\partial x}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial x} =vu^{v-1}\cdot 2+u^{v}\ln u\cdot 1 =2(x+2y)(2x+y)^{x+2y-1}+(2x+y)^{x+2y}\ln(2x+y)$$

$$=(2x+y)^{x+2y}\left(\frac{2(x+2y)}{2x+y}+\ln(2x+y)\right);$$

$$\frac{\partial z}{\partial y}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial y}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial y} =vu^{v-1}\cdot 1+u^{v}\ln u\cdot 2 =(x+2y)(2x+y)^{x+2y-1}+2(2x+y)^{x+2y}\ln(2x+y)$$

$$=(2x+y)^{x+2y}\left(\frac{x+2y}{2x+y}+2\ln(2x+y)\right).$$

**例 12.2.5 (抽象复合函数求偏导)** @140

设 $w=f(x^2+y^2+z^2,xyz)$，$f$ 具有二阶连续偏导数，计算 $\dfrac{\partial w}{\partial x}$，$\dfrac{\partial^2 w}{\partial z\partial x}$。

**解** 将 $w=f(x^2+y^2+z^2,xyz)$ 看成复合函数

$$w=f(u,v),\qquad \begin{cases}u=x^2+y^2+z^2,\\ v=xyz.\end{cases}$$

显然

$$\frac{\partial u}{\partial x}=2x,\qquad \frac{\partial v}{\partial x}=yz .$$

因此由链式法则得

$$\frac{\partial w}{\partial x}=\frac{\partial w}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial w}{\partial v}\frac{\partial v}{\partial x}=2x\frac{\partial w}{\partial u}+yz\frac{\partial w}{\partial v}.$$

注意到 $\dfrac{\partial w}{\partial u}$ 和 $\dfrac{\partial w}{\partial v}$ 仍是复合函数，于是由

$$\frac{\partial u}{\partial z}=2z,\qquad \frac{\partial v}{\partial z}=xy$$

再运用链式法则就得到

$$\frac{\partial^2 w}{\partial z\partial x}=\frac{\partial}{\partial z}\left(\frac{\partial w}{\partial x}\right) =\frac{\partial}{\partial z}\left(2x\frac{\partial w}{\partial u}+yz\frac{\partial w}{\partial v}\right)$$

$$=2x\frac{\partial}{\partial z}\left(\frac{\partial w}{\partial u}\right)+y\frac{\partial w}{\partial v}+yz\frac{\partial}{\partial z}\left(\frac{\partial w}{\partial v}\right)$$

$$=2x\left(2z\frac{\partial^2 w}{\partial u^2}+xy\frac{\partial^2 w}{\partial v\partial u}\right)+y\frac{\partial w}{\partial v}+yz\left(2z\frac{\partial^2 w}{\partial u\partial v}+xy\frac{\partial^2 w}{\partial v^2}\right)$$

$$=4xz\frac{\partial^2 w}{\partial u^2}+2y(x^2+z^2)\frac{\partial^2 w}{\partial u\partial v}+xy^2z\frac{\partial^2 w}{\partial v^2}+y\frac{\partial w}{\partial v}.$$

若用函数符号加下标 $i$ 表示对其第 $i$ 个变量的偏导数，即

$$f_1=\frac{\partial f(u,v)}{\partial u},\qquad f_2=\frac{\partial f(u,v)}{\partial v},\qquad f_{12}=\frac{\partial^2 f(u,v)}{\partial v\partial u},\qquad f_{21}=\frac{\partial^2 f(u,v)}{\partial u\partial v},$$

如此等等，则上面的结果可表示为

$$\frac{\partial w}{\partial x}=2xf_1+yzf_2,$$

$$\frac{\partial^2 w}{\partial z\partial x}=4xzf_{11}+2y(x^2+z^2)f_{12}+xy^2zf_{22}+yf_2 .$$

**例 12.2.6 (极坐标下的偏导数)** @141

已知 $u=u(x,y)$ 为可微函数，试求 $\left(\dfrac{\partial u}{\partial x}\right)^2+\left(\dfrac{\partial u}{\partial y}\right)^2$ 在极坐标下的表达式。

**解** 直角坐标与极坐标有如下关系：

$$x=r\cos\theta,\qquad y=r\sin\theta .$$

将 $x,y$ 看成中间变量，就得到

$$\frac{\partial u}{\partial r}=\frac{\partial u}{\partial x}\frac{\partial x}{\partial r}+\frac{\partial u}{\partial y}\frac{\partial y}{\partial r}=\frac{\partial u}{\partial x}\cos\theta+\frac{\partial u}{\partial y}\sin\theta,$$

$$\frac{\partial u}{\partial \theta}=\frac{\partial u}{\partial x}\frac{\partial x}{\partial \theta}+\frac{\partial u}{\partial y}\frac{\partial y}{\partial \theta}=-r\sin\theta\,\frac{\partial u}{\partial x}+r\cos\theta\,\frac{\partial u}{\partial y}.$$

将第一式乘 $r$ 后的平方加上第二式的平方，再乘 $1/r^2$，即得到

$$\left(\frac{\partial u}{\partial x}\right)^2+\left(\frac{\partial u}{\partial y}\right)^2=\left(\frac{\partial u}{\partial r}\right)^2+\frac{1}{r^2}\left(\frac{\partial u}{\partial \theta}\right)^2 .$$

现在设

$$\mathbf{f}:D_f\to\mathbf{R}^2,\qquad (u,v)\mapsto\bigl(x(u,v),y(u,v)\bigr),$$

是区域 $D_f\subset\mathbf{R}^2$ 上的二元二维向量值函数，又设

$$\mathbf{g}:D_g\to\mathbf{R}^2,\qquad (s,t)\mapsto\bigl(u(s,t),v(s,t)\bigr)$$

是区域 $D_g\subset\mathbf{R}^2$ 上的二元二维向量值函数。如果 $\mathbf{g}$ 的值域 $\mathbf{g}(D_g)\subset D_f$，则可以构造复合向量值函数 $\mathbf{f}\circ\mathbf{g}$，具体写出来就是

$$\begin{cases}x=x\bigl[u(s,t),v(s,t)\bigr],\\ y=y\bigl[u(s,t),v(s,t)\bigr],\end{cases}\qquad (s,t)\in D_g .$$

如果 $\mathbf{f}$ 和 $\mathbf{g}$ 分别在 $D_f$ 与 $D_g$ 上具有连续导数，那么由定理 12.2.1 知道

$$\frac{\partial x}{\partial s}(s,t)=\frac{\partial x}{\partial u}(u,v)\frac{\partial u}{\partial s}(s,t)+\frac{\partial x}{\partial v}(u,v)\frac{\partial v}{\partial s}(s,t),$$

$$\frac{\partial x}{\partial t}(s,t)=\frac{\partial x}{\partial u}(u,v)\frac{\partial u}{\partial t}(s,t)+\frac{\partial x}{\partial v}(u,v)\frac{\partial v}{\partial t}(s,t),$$

$$\frac{\partial y}{\partial s}(s,t)=\frac{\partial y}{\partial u}(u,v)\frac{\partial u}{\partial s}(s,t)+\frac{\partial y}{\partial v}(u,v)\frac{\partial v}{\partial s}(s,t),$$

$$\frac{\partial y}{\partial t}(s,t)=\frac{\partial y}{\partial u}(u,v)\frac{\partial u}{\partial t}(s,t)+\frac{\partial y}{\partial v}(u,v)\frac{\partial v}{\partial t}(s,t).$$

写成矩阵形式就是

$$\begin{pmatrix}\dfrac{\partial x}{\partial s}(s,t) & \dfrac{\partial x}{\partial t}(s,t)\\[2mm] \dfrac{\partial y}{\partial s}(s,t) & \dfrac{\partial y}{\partial t}(s,t)\end{pmatrix} =\begin{pmatrix}\dfrac{\partial x}{\partial u}(u,v) & \dfrac{\partial x}{\partial v}(u,v)\\[2mm] \dfrac{\partial y}{\partial u}(u,v) & \dfrac{\partial y}{\partial v}(u,v)\end{pmatrix} \begin{pmatrix}\dfrac{\partial u}{\partial s}(s,t) & \dfrac{\partial u}{\partial t}(s,t)\\[2mm] \dfrac{\partial v}{\partial s}(s,t) & \dfrac{\partial v}{\partial t}(s,t)\end{pmatrix},$$

即

$$(\mathbf{f}\circ\mathbf{g})'(s,t)=\mathbf{f}'(u,v)\,\mathbf{g}'(s,t).$$

事实上，可以有如下的一般结果。

**定理 12.2.3 (向量值函数的链式法则)** @142

设 $\mathbf{f}:D_f\,(\subset\mathbf{R}^k)\to\mathbf{R}^m$ 与 $\mathbf{g}:D_g\,(\subset\mathbf{R}^n)\to\mathbf{R}^k$ 分别是多元向量值函数，且分别在 $D_f$ 与 $D_g$ 上具有连续导数。如果 $\mathbf{g}$ 的值域 $\mathbf{g}(D_g)\subset D_f$，并记 $\boldsymbol{u}=\mathbf{g}(\boldsymbol{x})$，那么复合向量值函数 $\mathbf{f}\circ\mathbf{g}$ 在 $D_g$ 上也具有连续的导数，并且成立等式

$$(\mathbf{f}\circ\mathbf{g})'(\boldsymbol{x})=\mathbf{f}'(\boldsymbol{u})\cdot\mathbf{g}'(\boldsymbol{x})=\mathbf{f}'\bigl[\mathbf{g}(\boldsymbol{x})\bigr]\cdot\mathbf{g}'(\boldsymbol{x}),$$

其中 $\mathbf{f}'(\boldsymbol{u})$，$\mathbf{g}'(\boldsymbol{x})$ 和 $(\mathbf{f}\circ\mathbf{g})'(\boldsymbol{x})$ 是相应的导数，即 Jacobi 矩阵。

**例 12.2.7 (向量值复合函数求导)** @142

设向量值函数

$$\mathbf{f}:\mathbf{R}^2\to\mathbf{R}^2$$

的坐标分量函数为

$$\begin{cases}x=\cos u\sin v,\\ y=\sin u\cos v,\end{cases}$$

向量值函数

$$\mathbf{g}:\mathbf{R}^2\to\mathbf{R}^2$$

的坐标分量函数为

$$\begin{cases}u=s+t,\\ v=s-t.\end{cases}$$

于是，复合函数 $\mathbf{f}\circ\mathbf{g}$ 的坐标分量函数为

$$\begin{cases}x=\cos(s+t)\sin(s-t),\\ y=\sin(s+t)\cos(s-t).\end{cases}$$

它们的偏导数可以用如下方式算出来：

$$\begin{pmatrix}\dfrac{\partial x}{\partial s} & \dfrac{\partial x}{\partial t}\\[2mm] \dfrac{\partial y}{\partial s} & \dfrac{\partial y}{\partial t}\end{pmatrix} =\begin{pmatrix}\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v}\\[2mm] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}\end{pmatrix} \begin{pmatrix}\dfrac{\partial u}{\partial s} & \dfrac{\partial u}{\partial t}\\[2mm] \dfrac{\partial v}{\partial s} & \dfrac{\partial v}{\partial t}\end{pmatrix}$$

$$=\begin{pmatrix}-\sin u\sin v & \cos u\cos v\\ \cos u\cos v & -\sin u\sin v\end{pmatrix} \begin{pmatrix}1 & 1\\ 1 & -1\end{pmatrix}$$

$$=\begin{pmatrix}-\sin u\sin v+\cos u\cos v & -\sin u\sin v-\cos u\cos v\\ \cos u\cos v-\sin u\sin v & \cos u\cos v+\sin u\sin v\end{pmatrix}$$

$$=\begin{pmatrix}\cos(u+v) & -\cos(u-v)\\ \cos(u+v) & \cos(u-v)\end{pmatrix} =\begin{pmatrix}\cos 2s & -\cos 2t\\ \cos 2s & \cos 2t\end{pmatrix}.$$

#### 二、 一阶全微分的形式不变性

**注 (一阶全微分的形式不变性)** @143

本段中总假设讨论的函数满足相应的可微条件。

设 $z=f(x,y)$ 为二元函数，那么当 $x,y$ 为自变量时，

$$\mathrm{d}z=\frac{\partial z}{\partial x}\mathrm{d}x+\frac{\partial z}{\partial y}\mathrm{d}y .$$

而当 $x,y$ 为中间变量时，如

$$x=x(u,v),\qquad y=y(u,v),$$

这时 $\mathrm{d}x=x_u\,\mathrm{d}u+x_v\,\mathrm{d}v$，$\mathrm{d}y=y_u\,\mathrm{d}u+y_v\,\mathrm{d}v$，那么由链式法则得

$$\mathrm{d}z=\frac{\partial z}{\partial u}\mathrm{d}u+\frac{\partial z}{\partial v}\mathrm{d}v=(z_x x_u+z_y y_u)\,\mathrm{d}u+(z_x x_v+z_y y_v)\,\mathrm{d}v$$

$$=z_x(x_u\,\mathrm{d}u+x_v\,\mathrm{d}v)+z_y(y_u\,\mathrm{d}u+y_v\,\mathrm{d}v)=\frac{\partial z}{\partial x}\mathrm{d}x+\frac{\partial z}{\partial y}\mathrm{d}y .$$

这说明了无论 $x,y$ 是自变量，还是中间变量，一阶微分具有相同的形式，这就是**一阶全微分的形式不变性**。

对于多元函数 $z=f(\boldsymbol{y})$，其中 $\boldsymbol{y}=(y_1,y_2,\cdots,y_m)^{\mathrm{T}}$。当 $\boldsymbol{y}$ 为自变量时，一阶全微分形式为

$$\mathrm{d}z=f'(\boldsymbol{y})\,\mathrm{d}\boldsymbol{y} .$$

而当 $\boldsymbol{y}$ 为中间变量 $\boldsymbol{y}=\mathbf{g}(\boldsymbol{x})$（$\boldsymbol{x}=(x_1,x_2,\cdots,x_n)^{\mathrm{T}}$）时，$\mathrm{d}\boldsymbol{y}=\mathbf{g}'(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}$。由定理 12.2.2，得

$$\mathrm{d}z=(f\circ\mathbf{g})'(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}=f'(\boldsymbol{y})\,\mathbf{g}'(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}=f'(\boldsymbol{y})\bigl(\mathbf{g}'(\boldsymbol{x})\,\mathrm{d}\boldsymbol{x}\bigr)=f'(\boldsymbol{y})\,\mathrm{d}\boldsymbol{y} .$$

这说明一阶全微分的形式不变性是普遍成立的。

要注意的是，全微分的形式不变性在高阶微分时是不成立的。例如函数 $z=f(x,y)$，当 $x,y$ 为自变量时，

$$\mathrm{d}^2z=\frac{\partial^2 z}{\partial x^2}\mathrm{d}x^2+2\frac{\partial^2 z}{\partial x\partial y}\mathrm{d}x\mathrm{d}y+\frac{\partial^2 z}{\partial y^2}\mathrm{d}y^2,$$

而当 $x,y$ 为中间变量时，

$$\mathrm{d}^2z=\frac{\partial^2 z}{\partial x^2}\mathrm{d}x^2+2\frac{\partial^2 z}{\partial x\partial y}\mathrm{d}x\mathrm{d}y+\frac{\partial^2 z}{\partial y^2}\mathrm{d}y^2+\frac{\partial z}{\partial x}\mathrm{d}^2x+\frac{\partial z}{\partial y}\mathrm{d}^2y .$$

与一维情况相同，当 $x,y$ 为自变量时，$\mathrm{d}^2x=\mathrm{d}^2y=0$；而当 $x,y$ 为中间变量时，$\mathrm{d}^2x$ 与 $\mathrm{d}^2y$ 一般不为零。

**例 12.2.8 (对数求全微分)** @143

设 $z=\sqrt[4]{\dfrac{x+y}{x-y}}$，求全微分 $\mathrm{d}z$。

**解** 在 $z=\sqrt[4]{\dfrac{x+y}{x-y}}$ 的两边取对数，

$$\ln z=\frac{1}{4}\bigl[\ln(x+y)-\ln(x-y)\bigr].$$

两边求全微分，利用一阶全微分的形式不变性，得到

$$\frac{\mathrm{d}z}{z}=\frac{1}{4}\left[\frac{\mathrm{d}x+\mathrm{d}y}{x+y}-\frac{\mathrm{d}x-\mathrm{d}y}{x-y}\right],$$

即

$$\mathrm{d}z=\frac{1}{2}\sqrt[4]{\frac{x+y}{x-y}}\cdot\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2-y^2}.$$

我们还顺便得到了

$$\frac{\partial z}{\partial x}=-\frac{1}{2}\sqrt[4]{\frac{x+y}{x-y}}\cdot\frac{y}{x^2-y^2},\qquad \frac{\partial z}{\partial y}=\frac{1}{2}\sqrt[4]{\frac{x+y}{x-y}}\cdot\frac{x}{x^2-y^2}.$$

这是求偏导数的方法之一。

**例 12.2.9 (高阶全微分的计算)** @144

设 $z=\ln(x+y)$，求 $\mathrm{d}^k z$。

**解** 设 $u=x+y$，则

$$\mathrm{d}u=\mathrm{d}x+\mathrm{d}y,\qquad \mathrm{d}^2u=0,$$

因此

$$\mathrm{d}^k u=0,\qquad k\geq 2 .$$

于是

$$\mathrm{d}z=\frac{\mathrm{d}u}{u}=\frac{\mathrm{d}x+\mathrm{d}y}{x+y},$$

$$\mathrm{d}^2z=\mathrm{d}\left(\frac{\mathrm{d}u}{u}\right)=\mathrm{d}\left(\frac{1}{u}\right)\mathrm{d}u+\frac{1}{u}\mathrm{d}^2u =-\frac{\mathrm{d}u^2}{u^2}=-\frac{(\mathrm{d}x+\mathrm{d}y)^2}{(x+y)^2},$$

$$\mathrm{d}^3z=\mathrm{d}\left(-\frac{\mathrm{d}u^2}{u^2}\right)=\mathrm{d}\left(-\frac{1}{u^2}\right)\mathrm{d}u^2-\frac{1}{u^2}\mathrm{d}(\mathrm{d}u^2) =\frac{2!\,\mathrm{d}u^3}{u^3}=\frac{2!\,(\mathrm{d}x+\mathrm{d}y)^3}{(x+y)^3}.$$

应用归纳法即可得到

$$\mathrm{d}^k z=(-1)^{k+1}\frac{(k-1)!\,(\mathrm{d}x+\mathrm{d}y)^k}{(x+y)^k},\qquad k=1,2,\cdots.$$

#### 习题（p144–146）

**习题 1** @144

利用链式法则求偏导数：

(1) $z=\tan(3t+2x^{2}-y^{2})$，$x=\dfrac{1}{t}$，$y=\sqrt{t}$，求 $\dfrac{\mathrm{d}z}{\mathrm{d}t}$；

(2) $z=e^{x-2y}$，$x=\sin t$，$y=t^{3}$，求 $\dfrac{\mathrm{d}^{2}z}{\mathrm{d}t^{2}}$；

(3) $w=\dfrac{e^{ux}(y-z)}{a^{2}+1}$，$y=a\sin x$，$z=\cos x$，求 $\dfrac{\mathrm{d}w}{\mathrm{d}x}$；

(4) $z=u^{2}\ln v$，$u=\dfrac{x}{y}$，$v=3x-2y$，求 $\dfrac{\partial z}{\partial x},\dfrac{\partial z}{\partial y}$；

(5) $u=e^{x^{2}+y^{2}+z^{2}}$，$z=y^{2}\sin x$，求 $\dfrac{\partial u}{\partial x},\dfrac{\partial u}{\partial y}$；

(6) $w=(x+y+z)\sin(x^{2}+y^{2}+z^{2})$，$x=te^{s}$，$y=e^{t}$，$z=e^{st}$，求 $\dfrac{\partial w}{\partial s},\dfrac{\partial w}{\partial t}$；

(7) $z=x^{2}+y^{2}+\cos(x+y)$，$x=u+v$，$y=\arcsin v$，求 $\dfrac{\partial z}{\partial u},\dfrac{\partial^{2}z}{\partial v\partial u}$；

（以下假设 $f$ 具有二阶连续偏导数）

(8) $u=f\left(xy,\dfrac{x}{y}\right)$，求 $\dfrac{\partial u}{\partial x},\dfrac{\partial u}{\partial y},\dfrac{\partial^{2}u}{\partial x\partial y},\dfrac{\partial^{2}u}{\partial y^{2}}$；

(9) $u=f(x^{2}+y^{2}+z^{2})$，求 $\dfrac{\partial u}{\partial x},\dfrac{\partial u}{\partial y},\dfrac{\partial u}{\partial z},\dfrac{\partial^{2}u}{\partial x^{2}},\dfrac{\partial^{2}u}{\partial x\partial y}$；

(10) $w=f(x,y,z)$，$x=u+v$，$y=u-v$，$z=uv$，求 $\dfrac{\partial w}{\partial u},\dfrac{\partial w}{\partial v},\dfrac{\partial^{2}w}{\partial u\partial v}$。

**习题 2** @145

设 $f(x,y)$ 具有连续偏导数，且 $f(x,x^{2})=1$，$f_{x}(x,x^{2})=x$，求 $f_{y}(x,x^{2})$。

**习题 3** @145

设 $f(x,y)$ 具有连续偏导数，且 $f(1,1)=1$，$f_{x}(1,1)=2$，$f_{y}(1,1)=3$。如果 $\varphi(x)=f(x,f(x,x))$，求 $\varphi'(1)$。

**习题 4** @145

设 $z=\dfrac{y}{f(x^{2}-y^{2})}$，其中 $f(t)$ 具有连续导数，且 $f(t)\neq 0$，求$$\frac{1}{x}\frac{\partial z}{\partial x}+\frac{1}{y}\frac{\partial z}{\partial y}.$$

**习题 5** @145

设 $z=\arctan\dfrac{x}{y}$，$x=u+v$，$y=u-v$，验证$$\frac{\partial z}{\partial u}+\frac{\partial z}{\partial v}=\frac{u-v}{u^{2}+v^{2}}.$$

**习题 6** @145

设 $\varphi$ 和 $\psi$ 具有二阶连续导数，验证：

(1) $u=y\varphi(x^{2}-y^{2})$ 满足 $y\dfrac{\partial u}{\partial x}+x\dfrac{\partial u}{\partial y}=\dfrac{x}{y}u$；

(2) $u=\varphi(x-at)+\psi(x+at)$ 满足波动方程 $\dfrac{\partial^{2}u}{\partial t^{2}}=a^{2}\dfrac{\partial^{2}u}{\partial x^{2}}$。

**习题 7** @145

设 $z=f(x,y)$ 具有二阶连续偏导数，写出 $\dfrac{\partial^{2}z}{\partial x^{2}}+\dfrac{\partial^{2}z}{\partial y^{2}}$ 在坐标变换$$\begin{cases} u=x^{2}-y^{2},\\ v=2xy \end{cases}$$下的表达式。

**习题 8** @145

设 $f(x,y)=\displaystyle\int_{0}^{xy}e^{-t^{2}}\,\mathrm{d}t$，求$$\frac{x}{y}\frac{\partial^{2}f}{\partial x^{2}}-2\frac{\partial^{2}f}{\partial x\partial y}+\frac{y}{x}\frac{\partial^{2}f}{\partial y^{2}}.$$

**习题 9** @145

如果函数 $f(x,y)$ 满足：对于任意的实数 $t$ 及 $x,y$，成立$$f(tx,ty)=t^{n}f(x,y),$$那么 $f$ 称为 $n$ 次齐次函数。

(1) 证明 $n$ 次齐次函数 $f$ 满足方程$$x\frac{\partial f}{\partial x}+y\frac{\partial f}{\partial y}=nf;$$

(2) 利用上述性质，对于 $z=\sqrt{x^{2}+y^{2}}$ 求出 $x\dfrac{\partial z}{\partial x}+y\dfrac{\partial z}{\partial y}$。

**习题 10** @146

设 $z=f\left(xy,\dfrac{x}{y}\right)+g\left(\dfrac{x}{y}\right)$，其中 $f$ 具有二阶连续偏导数，$g$ 具有二阶连续导数，求 $\dfrac{\partial^{2}z}{\partial x\partial y}$。

**习题 11** @146

设向量值函数 $f:\mathbf{R}^{2}\to\mathbf{R}^{3}$ 的坐标分量函数为$$\begin{cases} x=u^{2}+v^{2},\\ y=u^{2}-v^{2},\\ z=uv. \end{cases}$$向量值函数 $g:\mathbf{R}^{2}\to\mathbf{R}^{2}$ 的坐标分量函数为$$\begin{cases} u=r\cos\theta,\\ v=r\sin\theta. \end{cases}$$求复合函数 $f\circ g$ 的导数。

**习题 12** @146

设 $w=f(x,u,v)$，$u=g(y,z)$，$v=h(x,y)$，求 $\dfrac{\partial w}{\partial x},\dfrac{\partial w}{\partial y},\dfrac{\partial w}{\partial z}$。

**习题 13** @146

设 $z=u^{v}$，$u=\ln\sqrt{x^{2}+y^{2}}$，$v=\arctan\dfrac{y}{x}$，求 $\mathrm{d}z$。

**习题 14** @146

设 $z=(x^{2}+y^{2})e^{-\arctan\frac{y}{x}}$，求 $\mathrm{d}z$ 和 $\dfrac{\partial^{2}z}{\partial x\partial y}$。

**习题 15** @146

求下列函数的全微分：

(1) $u=f(ax^{2}+by^{2}+cz^{2})$；

(2) $u=f(x+y,xy)$；

(3) $u=f\left(\ln(1+x^{2}+y^{2}+z^{2}),e^{x+y+z}\right)$。

**习题 16** @146

设 $f(t)$ 具有任意阶连续导数，而 $u=f(ax+by+cz)$。对任意正整数 $k$，求 $\mathrm{d}^{k}u$。

**习题 17** @146

设函数 $z=f(x,y)$ 在全平面上有定义，具有连续的偏导数，且满足方程$$xf_{x}(x,y)+yf_{y}(x,y)=0,$$证明：$f(x,y)$ 为常数。

**习题 18** @146

设 $n$ 元函数 $f$ 在 $\mathbf{R}^{n}$ 上具有连续偏导数，证明对于任意的 $\boldsymbol{x}=(x_{1},x_{2},\cdots,x_{n}),\boldsymbol{y}=(y_{1},y_{2},\cdots,y_{n})\in\mathbf{R}^{n}$，成立下述 Hadamard 公式：$$f(\boldsymbol{y})-f(\boldsymbol{x})=\sum_{i=1}^{n}\int_{0}^{1}(y_{i}-x_{i})\frac{\partial f}{\partial x_{i}}\left(\boldsymbol{x}+t(\boldsymbol{y}-\boldsymbol{x})\right)\mathrm{d}t.$$

### 12.3 中值定理和 Taylor 公式（p146–150）

**定义 12.3.1 (凸区域)** @146

设 $D\subset\mathbf{R}^n$ 是区域。若联结 $D$ 中任意两点的线段都完全属于 $D$，即对于任意两点 $x_0,x_1\in D$ 和一切 $\lambda\in[0,1]$，恒有

$$x_0+\lambda(x_1-x_0)\in D,$$

则称 $D$ 为凸区域（convex domain）。

例如 $\mathbf{R}^2$ 上的开圆盘

$$D=\{(x,y)\in\mathbf{R}^2\mid (x-a)^2+(y-b)^2<r^2\}$$

就是凸区域。

**定理 12.3.1 (中值定理)** @147

设二元函数 $f(x,y)$ 在凸区域 $D\subset\mathbf{R}^2$ 上可微，则对于 $D$ 内任意两点 $(x_0,y_0)$ 和 $(x_0+\Delta x,y_0+\Delta y)$，至少存在一个 $\theta\ (0<\theta<1)$，使得

$$f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0)=f_x(x_0+\theta\Delta x,y_0+\theta\Delta y)\Delta x+f_y(x_0+\theta\Delta x,y_0+\theta\Delta y)\Delta y.$$

**推论 12.3.1 (偏导为零则为常值)** @147

如果函数 $f(x,y)$ 在区域 $D\subset\mathbf{R}^2$ 上的偏导数恒为零，那么它在 $D$ 上必是常值函数。

**定理 12.3.2 (多元函数的中值定理)** @148

设 $n$ 元函数 $f(x_1,x_2,\cdots,x_n)$ 在凸区域 $D\subset\mathbf{R}^n$ 上可微，则对于 $D$ 内任意两点 $(x_1^0,x_2^0,\cdots,x_n^0)$ 和 $(x_1^0+\Delta x_1,x_2^0+\Delta x_2,\cdots,x_n^0+\Delta x_n)$，至少存在一个 $\theta\ (0<\theta<1)$，使得

$$f(x_1^0+\Delta x_1,x_2^0+\Delta x_2,\cdots,x_n^0+\Delta x_n)-f(x_1^0,x_2^0,\cdots,x_n^0)=\sum_{i=1}^{n}f_{x_i}(x_1^0+\theta\Delta x_1,x_2^0+\theta\Delta x_2,\cdots,x_n^0+\theta\Delta x_n)\Delta x_i.$$

**定理 12.3.3 (Taylor 公式)** @148

设函数 $f(x,y)$ 在点 $(x_0,y_0)$ 的邻域 $U=O((x_0,y_0),r)$ 上具有 $k+1$ 阶连续偏导数，那么对于 $U$ 内每一点 $(x_0+\Delta x,y_0+\Delta y)$ 都成立

$$ \begin{aligned} f(x_0+\Delta x,y_0+\Delta y)={}&f(x_0,y_0)+\left(\Delta x\frac{\partial}{\partial x}+\Delta y\frac{\partial}{\partial y}\right)f(x_0,y_0)\\ &+\frac{1}{2!}\left(\Delta x\frac{\partial}{\partial x}+\Delta y\frac{\partial}{\partial y}\right)^2f(x_0,y_0)+\cdots\\ &+\frac{1}{k!}\left(\Delta x\frac{\partial}{\partial x}+\Delta y\frac{\partial}{\partial y}\right)^kf(x_0,y_0)+R_k, \end{aligned} $$

其中

$$R_k=\frac{1}{(k+1)!}\left(\Delta x\frac{\partial}{\partial x}+\Delta y\frac{\partial}{\partial y}\right)^{k+1}f(x_0+\theta\Delta x,y_0+\theta\Delta y)\quad(0<\theta<1)$$

称为 Lagrange 余项。

**注 (算子记号的含义)** @148

同本章第一节的定义一样，这里

$$\left(\Delta x\frac{\partial}{\partial x}+\Delta y\frac{\partial}{\partial y}\right)^p f(x_0,y_0)=\sum_{i=0}^{p}C_p^i\frac{\partial^pf}{\partial x^{p-i}\partial y^i}(x_0,y_0)(\Delta x)^{p-i}(\Delta y)^i\quad(p\ge 1).$$

**注 (k = 0 时的中值定理)** @149

当 $k=0$ 时，就得到在 $U=O((x_0,y_0),r)$ 上成立的中值定理

$$f(x_0+\Delta x,y_0+\Delta y)-f(x_0,y_0)=f_x(x_0+\theta\Delta x,y_0+\theta\Delta y)\Delta x+f_y(x_0+\theta\Delta x,y_0+\theta\Delta y)\Delta y,\quad 0<\theta<1,$$

这就是定理 12.3.1 在 $U$ 上的形式。

**推论 12.3.2 (Peano 余项)** @149

设 $f(x,y)$ 在点 $(x_0,y_0)$ 的某个邻域上具有 $k+1$ 阶连续偏导数，那么在点 $(x_0,y_0)$ 附近成立

$$ \begin{aligned} f(x_0+\Delta x,y_0+\Delta y)={}&f(x_0,y_0)+\left(\Delta x\frac{\partial}{\partial x}+\Delta y\frac{\partial}{\partial y}\right)f(x_0,y_0)\\ &+\frac{1}{2!}\left(\Delta x\frac{\partial}{\partial x}+\Delta y\frac{\partial}{\partial y}\right)^2f(x_0,y_0)+\cdots\\ &+\frac{1}{k!}\left(\Delta x\frac{\partial}{\partial x}+\Delta y\frac{\partial}{\partial y}\right)^kf(x_0,y_0)+o\left(\left(\sqrt{\Delta x^2+\Delta y^2}\right)^k\right). \end{aligned} $$

**例 12.3.1 (用泰勒公式近似计算)** @149

近似计算 $(1.08)^{3.96}$。

考虑函数 $f(x,y)=x^y$ 在 $(1,4)$ 点的 Taylor 公式。由于

$$f(1,4)=1,$$

$$f_x(x,y)=yx^{y-1},\quad f_x(1,4)=4,$$

$$f_y(x,y)=x^y\ln x,\quad f_y(1,4)=0,$$

$$f_{xx}(x,y)=y(y-1)x^{y-2},\quad f_{xx}(1,4)=12,$$

$$f_{yy}(x,y)=x^y(\ln x)^2,\quad f_{yy}(1,4)=0,$$

$$f_{xy}(x,y)=x^{y-1}+yx^{y-1}\ln x,\quad f_{xy}(1,4)=1.$$

利用推论 12.3.2 得到（展开到二阶为止）

$$f(1+\Delta x,4+\Delta y)=(1+\Delta x)^{4+\Delta y}=1+4\Delta x+6\Delta x^2+\Delta x\Delta y+o(\Delta x^2+\Delta y^2).$$

取 $\Delta x=0.08,\Delta y=-0.04$，略去高阶项就得到

$$(1.08)^{3.96}\approx 1+4\times0.08+6\times0.08^2-0.08\times0.04=1.3552.$$

它与精确值 $1.356\,307\,21\cdots$ 的误差已小于千分之二。

**例 12.3.2 (五点差分格式)** @149

在计算机上求 $\dfrac{\partial f}{\partial x}$ 在点 $(x,y)$ 的值，通常选取一个很小的 $h$，然后用中心差商

$$\frac{f\left(x+\frac{h}{2},y\right)-f\left(x-\frac{h}{2},y\right)}{h}$$

近似代替 $\dfrac{\partial f}{\partial x}(x,y)$。对 $\dfrac{\partial^2f}{\partial x^2}(x,y)$ 作同样处理，即有

$$ \begin{aligned} \frac{\partial^2f}{\partial x^2}(x,y)&\approx\frac{1}{h}\left[\frac{\partial f}{\partial x}\left(x+\frac{h}{2},y\right)-\frac{\partial f}{\partial x}\left(x-\frac{h}{2},y\right)\right]\\ &\approx\frac{\dfrac{f(x+h,y)-f(x,y)}{h}-\dfrac{f(x,y)-f(x-h,y)}{h}}{h}\\ &=\frac{f(x+h,y)-2f(x,y)+f(x-h,y)}{h^2}. \end{aligned} $$

在 $y$ 方向也采用这个方法，并记

$$\Delta_hf(x,y)=\frac{f(x+h,y)+f(x,y+h)+f(x-h,y)+f(x,y-h)-4f(x,y)}{h^2},$$

就可以通过计算 $\Delta_hf(x,y)$ 来求得 $\left(\dfrac{\partial^2}{\partial x^2}+\dfrac{\partial^2}{\partial y^2}\right)f(x,y)$ 的近似值。

这是一个重要的近似计算公式。由于在计算 $(x,y)$ 处的二阶偏导数时用到了 $f(x,y)$ 在它及它的上下左右共五个点的函数值（见图 12.3.1），因此称 $\Delta_hf(x,y)$ 为五点差分格式。

现假设 $f(x,y)$ 具有四阶连续偏导数，则显然有

$$f_{xxxx}(x+\theta h,y)=f_{xxxx}(x,y)+o(1),$$

利用 Taylor 公式，就得到

$$ \begin{aligned} f(x\pm h,y)&=f(x,y)\pm hf_x(x,y)+\frac{h^2}{2}f_{xx}(x,y)\pm\frac{h^3}{6}f_{xxx}(x,y)+\frac{h^4}{24}f_{xxxx}(x+\theta h,y)\\ &=f(x,y)\pm hf_x(x,y)+\frac{h^2}{2}f_{xx}(x,y)\pm\frac{h^3}{6}f_{xxx}(x,y)+\frac{h^4}{24}f_{xxxx}(x,y)+o(h^4). \end{aligned} $$

同理有

$$f(x,y\pm h)=f(x,y)\pm hf_y(x,y)+\frac{h^2}{2}f_{yy}(x,y)\pm\frac{h^3}{6}f_{yyy}(x,y)+\frac{h^4}{24}f_{yyyy}(x,y)+o(h^4).$$

结合这两式，就得到五点差分格式的截断误差（用近似公式代替精确关系所产生的误差）为

$$\Delta_hf(x,y)-\left(\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}\right)f(x,y)=\frac{h^2}{12}\left(\frac{\partial^4}{\partial x^4}+\frac{\partial^4}{\partial y^4}\right)f(x,y)+o(h^2)=O(h^2).$$

**定理 12.3.4 (多元函数的泰勒公式)** @150

设 $n$ 元函数 $f(x_1,x_2,\cdots,x_n)$ 在点 $(x_1^0,x_2^0,\cdots,x_n^0)$ 附近具有 $k+1$ 阶连续偏导数，那么在这点附近成立如下的 Taylor 公式：

$$ \begin{aligned} &f(x_1^0+\Delta x_1,x_2^0+\Delta x_2,\cdots,x_n^0+\Delta x_n)\\ ={}&f(x_1^0,x_2^0,\cdots,x_n^0)+\left(\sum_{i=1}^{n}\Delta x_i\frac{\partial}{\partial x_i}\right)f(x_1^0,x_2^0,\cdots,x_n^0)\\ &+\frac{1}{2!}\left(\sum_{i=1}^{n}\Delta x_i\frac{\partial}{\partial x_i}\right)^2f(x_1^0,x_2^0,\cdots,x_n^0)+\cdots\\ &+\frac{1}{k!}\left(\sum_{i=1}^{n}\Delta x_i\frac{\partial}{\partial x_i}\right)^kf(x_1^0,x_2^0,\cdots,x_n^0)+R_k, \end{aligned} $$

其中

$$R_k=\frac{1}{(k+1)!}\left(\sum_{i=1}^{n}\Delta x_i\frac{\partial}{\partial x_i}\right)^{k+1}f(x_1^0+\theta\Delta x_1,x_2^0+\theta\Delta x_2,\cdots,x_n^0+\theta\Delta x_n),\quad 0<\theta<1$$

为 Lagrange 余项。

#### 习题（p151）

**习题 1** @151

对函数 $f(x,y)=\sin x\cos y$ 应用中值定理证明：存在 $\theta\in(0,1)$，使得$$\frac{3}{4}=\frac{\pi}{3}\cos\frac{\pi\theta}{3}\cos\frac{\pi\theta}{6}-\frac{\pi}{6}\sin\frac{\pi\theta}{3}\sin\frac{\pi\theta}{6}.$$

**习题 2** @151

写出函数 $f(x,y)=3x^{3}+y^{3}-2x^{2}y-2xy^{2}-6x-8y+9$ 在点 $(1,2)$ 的 Taylor 展开式。

**习题 3** @151

求函数 $f(x,y)=\sin x\ln(1+y)$ 在 $(0,0)$ 点的 Taylor 展开式（展开到三阶导数为止）。

**习题 4** @151

求函数 $f(x,y)=e^{x+y}$ 在 $(0,0)$ 点的 $n$ 阶 Taylor 展开式，并写出余项。

**习题 5** @151

设 $f(x,y)=\dfrac{\cos y}{x}$，$x>0$。

(1) 求 $f(x,y)$ 在 $(1,0)$ 点的 Taylor 展开式（展开到二阶导数），并计算余项 $R_{2}$；

(2) 求 $f(x,y)$ 在 $(1,0)$ 点的 $k$ 阶 Taylor 展开式，并证明在 $(1,0)$ 点的某个邻域内，余项 $R_{k}$ 满足当 $k\to\infty$ 时，$R_{k}\to 0$。

**习题 6** @151

利用 Taylor 公式近似计算 $8.96^{2.03}$（展开到二阶导数）。

**习题 7** @151

设 $f(x,y)$ 在 $\mathbf{R}^{2}$ 上可微，$l_{1}$ 与 $l_{2}$ 是 $\mathbf{R}^{2}$ 上两个线性无关的单位向量（方向）。若$$\frac{\partial f}{\partial l_{i}}(x,y)\equiv 0,\quad i=1,2,$$证明：在 $\mathbf{R}^{2}$ 上 $f(x,y)\equiv$ 常数。

**习题 8** @151

设 $f(x,y)=\sin\dfrac{y}{x}\ (x\neq 0)$，证明：$$\left(x\frac{\partial}{\partial x}+y\frac{\partial}{\partial y}\right)^{k}f(x,y)=0,\quad k\geqslant 1.$$

### 12.4 隐函数（p151–166）

**注 (显函数与隐函数)** @151

前面讨论的函数大多是 $z=f(x,y)$ 形式，如 $z=xy$ 和 $z=\sqrt{x^2+y^2}$ 等。这种因变量在等式左边、自变量在等式右边的函数表达形式通常称为**显函数**。

但在理论与实际问题中更多遇到的是函数关系无法用显式来表达的情况。如在一元函数中提到的反映行星运动的 Kepler 方程

$$F(x,y)=y-x-\varepsilon\sin y=0,\qquad 0<\varepsilon<1,$$

这里 $x$ 是时间，$y$ 是行星与太阳的连线扫过的扇形的弧度，$\varepsilon$ 是行星运动的椭圆轨道的离心率。从天体力学上考虑，$y$ 必定是 $x$ 的函数，但要将函数关系用显式表达出来却无能为力。

这种自变量和因变量混合在一起的方程（组）$F(x,y)=0$，在一定条件下也表示 $y$ 与 $x$ 之间的函数关系，通称**隐函数**。那么自然要问，这种函数方程（组）何时确实表示了一个隐函数（向量值隐函数），又如何保证该隐函数具有连续和可微等分析性质？这些正是本节要讨论的问题。

#### 一、 单个方程的情形

**注 (单位圆方程与条件 $F_y\neq0$)** @152

先看一个简单例子。在平面上的单位圆周方程

$$x^2+y^2=1$$

中，变量 $x$ 与 $y$ 的地位是平等的，那么在什么条件下可以将 $x$ 看成自变量，$y$ 看成 $x$ 的函数呢？

读者不假思索就可以写出，在上半平面为 $y=\sqrt{1-x^2}$，而在下半平面为 $y=-\sqrt{1-x^2}$。那么思考得更深入一步，如果考虑的区域既含上半平面的点，又含下半平面的点呢？

显然，对单位圆周上的点 $(\pm1,0)$，无论将 $\delta$ 取得多么小，在它的 $\delta$ 邻域中总会发生同一个 $x$ 值对应两个不同 $y$ 值的现象，按定义，这时 $y$ 不是 $x$ 的函数。而在单位圆周上的其他处，则不会发生这种情况（见图 12.4.1）。

将单位圆周方程写为

$$F(x,y)=x^2+y^2-1=0,$$

易发现 $(\pm1,0)$ 是使得 $F_y(x,y)=0$ 的仅有的两个点，这提示 $F_y(x,y)\neq0$ 对于确定 $y$ 是 $x$ 的隐函数可能有着重要作用。

进一步，若方程 $F(x,y)=0$ 确实决定了 $y$ 是 $x$ 的函数，如果 $y=y(x)$ 可导，$F(x,y)$ 可微，则由 $F(x,y(x))\equiv0$ 及复合函数的链式法则，有

$$\frac{\mathrm{d}F(x,y(x))}{\mathrm{d}x}=\frac{\partial F(x,y)}{\partial x}+\frac{\partial F(x,y)}{\partial y}\frac{\mathrm{d}y}{\mathrm{d}x}=F_x+F_y\frac{\mathrm{d}y}{\mathrm{d}x}=0,$$

因此若 $F_y(x,y)\neq0$，则可得到 $y=y(x)$ 的导数

$$\frac{\mathrm{d}y}{\mathrm{d}x}=-\frac{F_x}{F_y}.$$

这又说明条件「$F_y(x,y)\neq0$」可能具有举足轻重的意义。事实上，我们有下面的定理。

**定理 12.4.1 (一元隐函数存在定理)** @152

若二元函数 $F(x,y)$ 满足条件：

（1）$F(x_0,y_0)=0$；

（2）在闭矩形 $D=\{(x,y)\mid |x-x_0|\leqslant a,\ |y-y_0|\leqslant b\}$ 上，$F(x,y)$ 连续，且具有连续偏导数；

（3）$F_y(x_0,y_0)\neq0$，

那么

（i）在点 $(x_0,y_0)$ 附近可以从函数方程

$$F(x,y)=0$$

唯一确定隐函数

$$y=f(x),\qquad x\in O(x_0,\rho),$$

它满足 $F(x,f(x))\equiv0$，以及 $y_0=f(x_0)$；

（ii）隐函数 $y=f(x)$ 在 $x\in O(x_0,\rho)$ 上连续；

（iii）隐函数 $y=f(x)$ 在 $x\in O(x_0,\rho)$ 上具有连续的导数，且

$$\frac{\mathrm{d}y}{\mathrm{d}x}=-\frac{F_x(x,y)}{F_y(x,y)}.$$

**注 (定理的局部性与显式表示)** @154

定理 12.4.1 只是保证了在一定的条件下，函数方程 $F(x,y)=0$ 在局部（不一定是整体）确定了 $y$ 关于 $x$ 的函数关系 $y=f(x)$，而并不意味着这种关系能用显式具体表示出来。例如，本节开始给出的 Kepler 方程

$$y-x-\varepsilon\sin y=0,\qquad 0<\varepsilon<1.$$

如果取 $F(x,y)=y-x-\varepsilon\sin y$，那么 $F_y(x,y)=1-\varepsilon\cos y>0$，所以 $y$ 对 $x$ 的依赖关系，即隐函数 $y=f(x)$ 是肯定存在的。但遗憾的是，它不能用显式表示。

定理 12.4.1 可以直接推广到多元函数的情形，其证明方法也非常相似，所以我们不加证明地写出这个结果。

**定理 12.4.2 (多元隐函数存在定理)** @154

若 $n+1$ 元函数 $F(x_1,x_2,\cdots,x_n,y)$ 满足条件：

（1）$F(x_1^0,x_2^0,\cdots,x_n^0,y^0)=0$；

（2）在闭长方体

$$D=\bigl\{(x,y)\mid |y-y^0|\leqslant b,\ |x_i-x_i^0|\leqslant a_i,\ i=1,2,\cdots,n\bigr\}$$

上，函数 $F$ 连续，且具有连续偏导数 $F_y$，$F_{x_i}$，$i=1,2,\cdots,n$；

（3）$F_y(x_1^0,x_2^0,\cdots,x_n^0,y^0)\neq0$，

那么

（i）在点 $(x_1^0,x_2^0,\cdots,x_n^0,y^0)$ 附近可以从函数方程

$$F(x_1,x_2,\cdots,x_n,y)=0$$

唯一确定隐函数

$$y=f(x_1,x_2,\cdots,x_n),\qquad (x_1,x_2,\cdots,x_n)\in O\bigl((x_1^0,x_2^0,\cdots,x_n^0),\rho\bigr),$$

它满足

$$F\bigl(x_1,x_2,\cdots,x_n,f(x_1,x_2,\cdots,x_n)\bigr)\equiv0,$$

以及 $y^0=f(x_1^0,x_2^0,\cdots,x_n^0)$；

（ii）隐函数 $y=f(x_1,x_2,\cdots,x_n)$ 在 $O\bigl((x_1^0,x_2^0,\cdots,x_n^0),\rho\bigr)$ 上连续；

（iii）隐函数 $y=f(x_1,x_2,\cdots,x_n)$ 在 $O\bigl((x_1^0,x_2^0,\cdots,x_n^0),\rho\bigr)$ 上具有连续的偏导数，且

$$\frac{\partial y}{\partial x_i}=-\frac{F_{x_i}(x_1,x_2,\cdots,x_n,y)}{F_y(x_1,x_2,\cdots,x_n,y)},\qquad i=1,2,\cdots,n.$$

**注 (隐函数偏导数的直接计算)** @155

在具体计算中（当定理的条件满足时），方程

$$F(x_1,x_2,\cdots,x_n,y)=0$$

所确定的隐函数 $y=f(x_1,x_2,\cdots,x_n)$ 的偏导数通常可如下直接计算：在方程两边对 $x_i$ 求偏导，利用复合函数求导的链式法则即得

$$\frac{\partial F}{\partial x_i}+\frac{\partial F}{\partial y}\frac{\partial y}{\partial x_i}=0,$$

于是

$$\frac{\partial y}{\partial x_i}=-\frac{\dfrac{\partial F}{\partial x_i}}{\dfrac{\partial F}{\partial y}}=-\frac{F_{x_i}}{F_y},\qquad i=1,2,\cdots,n.$$

**例 12.4.1 (椭球面确定的隐函数)** @155

在上半椭球面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1\ (z>0)$ 上，求 $\dfrac{\partial z}{\partial x}$ 和 $\dfrac{\partial z}{\partial y}$。

**解** 记

$$F(x,y,z)=\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}-1=0,$$

则 $F_z=\dfrac{2z}{c^2}>0$ 保证了隐函数 $z=f(x,y)$ 的存在性。

在方程两边分别对 $x$ 和 $y$ 求偏导，得到

$$\frac{2x}{a^2}+\frac{2z}{c^2}\frac{\partial z}{\partial x}=0,\qquad \frac{2y}{b^2}+\frac{2z}{c^2}\frac{\partial z}{\partial y}=0,$$

从而有

$$\frac{\partial z}{\partial x}=-\frac{c^2x}{a^2z},\qquad \frac{\partial z}{\partial y}=-\frac{c^2y}{b^2z}.$$

读者可以用它的显式表达式 $z=c\sqrt{1-\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}}$ 来验证以上结果的正确性。

**例 12.4.2 (隐函数的二阶偏导数)** @156

设方程 $x^2+y^2+z^2=4z$ 确定 $z$ 为 $x,y$ 的函数，求 $\dfrac{\partial^2 z}{\partial x^2}$ 和 $\dfrac{\partial^2 z}{\partial x\partial y}$。

**解** 在方程 $x^2+y^2+z^2=4z$ 两边对 $x$ 求偏导，

$$2x+2z\frac{\partial z}{\partial x}=4\frac{\partial z}{\partial x},$$

于是

$$\frac{\partial z}{\partial x}=\frac{x}{2-z}.$$

再在前一等式两边对 $x$ 求偏导，

$$2+2\left(\frac{\partial z}{\partial x}\right)^2+2z\frac{\partial^2 z}{\partial x^2}=4\frac{\partial^2 z}{\partial x^2},$$

得到

$$\frac{\partial^2 z}{\partial x^2}=\frac{1+\left(\dfrac{\partial z}{\partial x}\right)^2}{2-z}=\frac{(2-z)^2+x^2}{(2-z)^3}.$$

在方程 $x^2+y^2+z^2=4z$ 两边对 $y$ 求偏导，

$$2y+2z\frac{\partial z}{\partial y}=4\frac{\partial z}{\partial y},$$

于是

$$\frac{\partial z}{\partial y}=\frac{y}{2-z}.$$

再在前一等式两边对 $x$ 求偏导，

$$2\frac{\partial z}{\partial x}\frac{\partial z}{\partial y}+2z\frac{\partial^2 z}{\partial x\partial y}=4\frac{\partial^2 z}{\partial x\partial y},$$

得到

$$\frac{\partial^2 z}{\partial x\partial y}=\frac{\dfrac{\partial z}{\partial x}\dfrac{\partial z}{\partial y}}{2-z}=\frac{xy}{(2-z)^3}.$$

**例 12.4.3 (抽象隐函数求二阶偏导)** @156

设方程 $F(xz,yz)=0$ 确定 $z$ 为 $x,y$ 的函数，其中 $F$ 具有二阶连续偏导数，求 $\dfrac{\partial^2 z}{\partial x^2}$。

**解** 当 $\dfrac{\partial F}{\partial z}=xF_1+yF_2\neq0$，可以应用隐函数存在定理。在方程 $F(xz,yz)=0$ 两边对 $x$ 求偏导，得

$$\left(z+x\frac{\partial z}{\partial x}\right)F_1+y\frac{\partial z}{\partial x}F_2=0,$$

于是

$$\frac{\partial z}{\partial x}=-\frac{zF_1}{xF_1+yF_2}.$$

再在前一等式两边对 $x$ 求偏导，得到

$$\left(2\frac{\partial z}{\partial x}+x\frac{\partial^2 z}{\partial x^2}\right)F_1+\left(z+x\frac{\partial z}{\partial x}\right)^2F_{11}+2\left(z+x\frac{\partial z}{\partial x}\right)y\frac{\partial z}{\partial x}F_{12}+y\frac{\partial^2 z}{\partial x^2}F_2+\left(y\frac{\partial z}{\partial x}\right)^2F_{22}=0,$$

于是

$$\frac{\partial^2 z}{\partial x^2}=-\frac{2\dfrac{\partial z}{\partial x}F_1+\left(z+x\dfrac{\partial z}{\partial x}\right)^2F_{11}+2\left(z+x\dfrac{\partial z}{\partial x}\right)y\dfrac{\partial z}{\partial x}F_{12}+\left(y\dfrac{\partial z}{\partial x}\right)^2F_{22}}{xF_1+yF_2}.$$

将 $\dfrac{\partial z}{\partial x}=-\dfrac{zF_1}{xF_1+yF_2}$ 代入上式，就得到

$$\frac{\partial^2 z}{\partial x^2}=\frac{2zF_1^2}{(xF_1+yF_2)^2}-\frac{y^2z^2\left(F_2^2F_{11}-2F_1F_2F_{12}+F_1^2F_{22}\right)}{(xF_1+yF_2)^3}.$$

#### 二、 多个方程的情形

**注 (线性方程组确定的隐函数)** @157

由线性代数的知识知道，在

$$\begin{vmatrix}a_1&b_1\\a_2&b_2\end{vmatrix}\neq0$$

时，从线性方程组

$$\begin{cases}a_1u+b_1v+c_1x+d_1y=0,\\ a_2u+b_2v+c_2x+d_2y=0\end{cases}$$

可以惟一解出

$$u=-\frac{(c_1b_2-b_1c_2)x+(d_1b_2-b_1d_2)y}{a_1b_2-b_1a_2},$$

$$v=-\frac{(a_1c_2-c_1a_2)x+(a_1d_2-d_1a_2)y}{a_1b_2-b_1a_2}.$$

也就是说，这时可以确定 $u,v$ 为 $x,y$ 的函数，或者说 $(u,v)$ 是 $(x,y)$ 的向量值函数。

对于一般的函数方程组

$$\begin{cases}F(x,y,u,v)=0,\\ G(x,y,u,v)=0,\end{cases}$$

在一定的条件下，也可以在某个局部确定 $u,v$ 为 $x,y$ 的函数。

**定理 12.4.3 (多元向量值隐函数存在定理)** @157

设函数 $F(x,y,u,v)$ 和 $G(x,y,u,v)$ 满足条件：

（1）$F(x_0,y_0,u_0,v_0)=0$，$G(x_0,y_0,u_0,v_0)=0$；

（2）在闭长方体

$$D=\bigl\{(x,y,u,v)\mid |x-x_0|\leqslant a,\ |y-y_0|\leqslant b,\ |u-u_0|\leqslant c,\ |v-v_0|\leqslant d\bigr\}$$

上，函数 $F,G$ 连续，且具有连续偏导数；

（3）在 $(x_0,y_0,u_0,v_0)$ 点，行列式

$$\frac{\partial(F,G)}{\partial(u,v)}=\begin{vmatrix}F_u&F_v\\G_u&G_v\end{vmatrix}\neq0,$$

那么

（i）在点 $(x_0,y_0,u_0,v_0)$ 附近可以从函数方程组

$$\begin{cases}F(x,y,u,v)=0,\\ G(x,y,u,v)=0\end{cases}$$

唯一确定向量值隐函数

$$\begin{pmatrix}u\\v\end{pmatrix}=\begin{pmatrix}f(x,y)\\g(x,y)\end{pmatrix},\qquad (x,y)\in O\bigl((x_0,y_0),\rho\bigr),$$

它满足

$$\begin{cases}F(x,y,f(x,y),g(x,y))=0,\\ G(x,y,f(x,y),g(x,y))=0,\end{cases}$$

以及 $u_0=f(x_0,y_0)$，$v_0=g(x_0,y_0)$；

（ii）这个向量值隐函数在 $O\bigl((x_0,y_0),\rho\bigr)$ 上连续；

（iii）这个向量值隐函数在 $O\bigl((x_0,y_0),\rho\bigr)$ 上具有连续的导数，且

$$\begin{pmatrix}\dfrac{\partial u}{\partial x} & \dfrac{\partial u}{\partial y}\\[2mm] \dfrac{\partial v}{\partial x} & \dfrac{\partial v}{\partial y}\end{pmatrix}=-\begin{pmatrix}F_u&F_v\\G_u&G_v\end{pmatrix}^{-1}\begin{pmatrix}F_x&F_y\\G_x&G_y\end{pmatrix}.$$

**注 (向量值隐函数导数的行列式表示)** @159

将（iii）的导数公式分解出来就是

$$\frac{\partial u}{\partial x}=-\frac{\partial(F,G)}{\partial(x,v)}\Bigg/\frac{\partial(F,G)}{\partial(u,v)},\qquad \frac{\partial v}{\partial x}=-\frac{\partial(F,G)}{\partial(u,x)}\Bigg/\frac{\partial(F,G)}{\partial(u,v)},$$

$$\frac{\partial u}{\partial y}=-\frac{\partial(F,G)}{\partial(y,v)}\Bigg/\frac{\partial(F,G)}{\partial(u,v)},\qquad \frac{\partial v}{\partial y}=-\frac{\partial(F,G)}{\partial(u,y)}\Bigg/\frac{\partial(F,G)}{\partial(u,v)}.$$

**定义 (Jacobi 行列式)** @160

进一步，我们考虑一般的 $m$ 个 $n+m$ 元函数组成的方程组

$$\begin{cases}F_1(x_1,x_2,\cdots,x_n,y_1,y_2,\cdots,y_m)=0,\\ F_2(x_1,x_2,\cdots,x_n,y_1,y_2,\cdots,y_m)=0,\\ \cdots\cdots\cdots\cdots\cdots\cdots\\ F_m(x_1,x_2,\cdots,x_n,y_1,y_2,\cdots,y_m)=0,\end{cases}$$

我们称

$$\frac{\partial(F_1,F_2,\cdots,F_m)}{\partial(y_1,y_2,\cdots,y_m)}=\begin{vmatrix}\dfrac{\partial F_1}{\partial y_1} & \dfrac{\partial F_1}{\partial y_2} & \cdots & \dfrac{\partial F_1}{\partial y_m}\\[3mm] \dfrac{\partial F_2}{\partial y_1} & \dfrac{\partial F_2}{\partial y_2} & \cdots & \dfrac{\partial F_2}{\partial y_m}\\[3mm] \vdots & \vdots & & \vdots\\[2mm] \dfrac{\partial F_m}{\partial y_1} & \dfrac{\partial F_m}{\partial y_2} & \cdots & \dfrac{\partial F_m}{\partial y_m}\end{vmatrix}$$

为函数 $F_1,F_2,\cdots,F_m$ 关于变量 $y_1,y_2,\cdots,y_m$ 的 **Jacobi 行列式**。

定理 12.4.3 的结果可以直接推广到多个函数的情形，其证明方法也非常相似，所以我们不加证明地写出结果。

**定理 12.4.4 (隐函数组存在定理)** @160

设 $m$ 个 $n+m$ 元函数 $F_i(x_1,x_2,\cdots,x_n,y_1,y_2,\cdots,y_m)\ (i=1,2,\cdots,m)$ 满足以下条件：

（1）$F_i(x_1^0,x_2^0,\cdots,x_n^0,y_1^0,y_2^0,\cdots,y_m^0)=0$，$i=1,2,\cdots,m$；

（2）在闭长方体

$$D=\bigl\{(x_1,\cdots,x_n,y_1,\cdots,y_m)\mid |x_i-x_i^0|\leqslant a_i,\ |y_j-y_j^0|\leqslant b_j,\ i=1,2,\cdots,n;\ j=1,2,\cdots,m\bigr\}$$

上，函数 $F_i\ (i=1,2,\cdots,m)$ 连续，且具有连续偏导数；

（3）在 $(x_1^0,x_2^0,\cdots,x_n^0,y_1^0,y_2^0,\cdots,y_m^0)$ 点处，Jacobi 行列式

$$\frac{\partial(F_1,F_2,\cdots,F_m)}{\partial(y_1,y_2,\cdots,y_m)}\neq0,$$

那么

（i）在点 $(x_1^0,x_2^0,\cdots,x_n^0,y_1^0,y_2^0,\cdots,y_m^0)$ 的某个邻域上，可以从函数方程组

$$\begin{cases}F_1(x_1,x_2,\cdots,x_n,y_1,y_2,\cdots,y_m)=0,\\ F_2(x_1,x_2,\cdots,x_n,y_1,y_2,\cdots,y_m)=0,\\ \cdots\cdots\cdots\cdots\cdots\cdots\\ F_m(x_1,x_2,\cdots,x_n,y_1,y_2,\cdots,y_m)=0\end{cases}$$

唯一确定向量值隐函数

$$\begin{pmatrix}y_1\\y_2\\\vdots\\y_m\end{pmatrix}=\begin{pmatrix}f_1(x_1,x_2,\cdots,x_n)\\f_2(x_1,x_2,\cdots,x_n)\\\vdots\\f_m(x_1,x_2,\cdots,x_n)\end{pmatrix},\qquad (x_1,x_2,\cdots,x_n)\in O\bigl((x_1^0,x_2^0,\cdots,x_n^0),\rho\bigr),$$

它满足方程

$$F_i\bigl(x_1,\cdots,x_n,f_1(x_1,\cdots,x_n),f_2(x_1,\cdots,x_n),\cdots,f_m(x_1,\cdots,x_n)\bigr)=0,$$

以及 $y_i^0=f_i(x_1^0,x_2^0,\cdots,x_n^0)\ (i=1,2,\cdots,m)$；

（ii）这个向量值隐函数在 $O\bigl((x_1^0,x_2^0,\cdots,x_n^0),\rho\bigr)$ 上连续；

（iii）这个向量值隐函数在 $O\bigl((x_1^0,x_2^0,\cdots,x_n^0),\rho\bigr)$ 上具有连续的导数，且

$$\begin{pmatrix}\dfrac{\partial y_1}{\partial x_1} & \dfrac{\partial y_1}{\partial x_2} & \cdots & \dfrac{\partial y_1}{\partial x_n}\\[3mm] \dfrac{\partial y_2}{\partial x_1} & \dfrac{\partial y_2}{\partial x_2} & \cdots & \dfrac{\partial y_2}{\partial x_n}\\[3mm] \vdots & \vdots & & \vdots\\[2mm] \dfrac{\partial y_m}{\partial x_1} & \dfrac{\partial y_m}{\partial x_2} & \cdots & \dfrac{\partial y_m}{\partial x_n}\end{pmatrix}=-\begin{pmatrix}\dfrac{\partial F_1}{\partial y_1} & \cdots & \dfrac{\partial F_1}{\partial y_m}\\[3mm] \vdots & & \vdots\\[2mm] \dfrac{\partial F_m}{\partial y_1} & \cdots & \dfrac{\partial F_m}{\partial y_m}\end{pmatrix}^{-1}\begin{pmatrix}\dfrac{\partial F_1}{\partial x_1} & \cdots & \dfrac{\partial F_1}{\partial x_n}\\[3mm] \vdots & & \vdots\\[2mm] \dfrac{\partial F_m}{\partial x_1} & \cdots & \dfrac{\partial F_m}{\partial x_n}\end{pmatrix}.$$

**注 (用 Cramer 法则计算向量值隐函数的导数)** @161

在具体计算向量值隐函数的导数时（在定理 12.4.4 的条件满足时），通常用如下方法：分别对

$$F_i(x_1,x_2,\cdots,x_n,y_1,y_2,\cdots,y_m)=0,\qquad i=1,2,\cdots,m$$

关于 $x_j$ 求偏导，得到

$$\frac{\partial F_i}{\partial x_j}+\sum_{k=1}^{m}\frac{\partial F_i}{\partial y_k}\frac{\partial y_k}{\partial x_j}=0,\qquad i=1,2,\cdots,m .$$

解这个联立方程组，应用 Cramer 法则就得到

$$\frac{\partial y_k}{\partial x_j}=-\frac{\dfrac{\partial(F_1,\cdots,F_{k-1},F_k,F_{k+1},\cdots,F_m)}{\partial(y_1,\cdots,y_{k-1},x_j,y_{k+1},\cdots,y_m)}}{\dfrac{\partial(F_1,F_2,\cdots,F_m)}{\partial(y_1,y_2,\cdots,y_m)}},\qquad k=1,2,\cdots,m;\ j=1,2,\cdots,n.$$

**例 12.4.4 (向量值隐函数求导)** @161

设

$$\begin{cases}y=y(x),\\ z=z(x),\end{cases}$$

是由方程组

$$\begin{cases}z=xf(x+y),\\ F(x,y,z)=0\end{cases}$$

所确定的向量值隐函数，其中 $f$ 和 $F$ 分别具有连续的导数和偏导数，求 $\dfrac{\mathrm{d}z}{\mathrm{d}x}$。

**解** 分别对方程 $z=xf(x+y)$ 和 $F(x,y,z)=0$ 的两边关于 $x$ 求偏导数，

$$\begin{cases}\dfrac{\mathrm{d}z}{\mathrm{d}x}=f(x+y)+x\left(1+\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)f'(x+y),\\[3mm] \dfrac{\partial F}{\partial x}+\dfrac{\partial F}{\partial y}\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{\partial F}{\partial z}\dfrac{\mathrm{d}z}{\mathrm{d}x}=0.\end{cases}$$

整理后得到

$$\begin{cases}-xf'(x+y)\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{\mathrm{d}z}{\mathrm{d}x}=f(x+y)+xf'(x+y),\\[3mm] \dfrac{\partial F}{\partial y}\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{\partial F}{\partial z}\dfrac{\mathrm{d}z}{\mathrm{d}x}=-\dfrac{\partial F}{\partial x}.\end{cases}$$

解此方程组即得

$$\frac{\mathrm{d}z}{\mathrm{d}x}=\frac{\bigl[f(x+y)+xf'(x+y)\bigr]\dfrac{\partial F}{\partial y}-xf'(x+y)\dfrac{\partial F}{\partial x}}{xf'(x+y)\dfrac{\partial F}{\partial z}+\dfrac{\partial F}{\partial y}}.$$

**例 12.4.5 (隐函数组的偏导数)** @162

设函数方程组

$$\begin{cases}u+v+w+x+y=a,\\ u^2+v^2+w^2+x^2+y^2=b^2,\\ u^3+v^3+w^3+x^3+y^3=c^3\end{cases}$$

确定 $u,v,w$ 为 $x,y$ 的隐函数，求 $\dfrac{\partial u}{\partial x}$，$\dfrac{\partial v}{\partial x}$，$\dfrac{\partial w}{\partial x}$。

**解** 将方程组化为

$$\begin{cases}F(x,y,u,v,w)=u+v+w+x+y-a=0,\\ G(x,y,u,v,w)=u^2+v^2+w^2+x^2+y^2-b^2=0,\\ H(x,y,u,v,w)=u^3+v^3+w^3+x^3+y^3-c^3=0,\end{cases}$$

那么在

$$\frac{\partial(F,G,H)}{\partial(u,v,w)}=\begin{vmatrix}1&1&1\\2u&2v&2w\\3u^2&3v^2&3w^2\end{vmatrix}=6(v-u)(w-v)(w-u)\neq0$$

的条件下，可以确定 $(u,v,w)$ 为 $(x,y)$ 的向量值函数。此时，对以上三个方程关于 $x$ 求偏导，得到

$$\begin{cases}\dfrac{\partial u}{\partial x}+\dfrac{\partial v}{\partial x}+\dfrac{\partial w}{\partial x}+1=0,\\[3mm] 2u\dfrac{\partial u}{\partial x}+2v\dfrac{\partial v}{\partial x}+2w\dfrac{\partial w}{\partial x}+2x=0,\\[3mm] 3u^2\dfrac{\partial u}{\partial x}+3v^2\dfrac{\partial v}{\partial x}+3w^2\dfrac{\partial w}{\partial x}+3x^2=0.\end{cases}$$

解此方程组就得到

$$\frac{\partial u}{\partial x}=-\frac{(v-x)(w-x)}{(v-u)(w-u)},\qquad \frac{\partial v}{\partial x}=-\frac{(u-x)(w-x)}{(u-v)(w-v)},\qquad \frac{\partial w}{\partial x}=-\frac{(u-x)(v-x)}{(u-w)(v-w)}.$$

**例 12.4.6 (偏微分方程的变量代换)** @162

设函数 $z=z(x,y)$ 具有二阶连续偏导数，并满足方程

$$\frac{\partial^2 z}{\partial x^2}+2\frac{\partial^2 z}{\partial x\partial y}+\frac{\partial^2 z}{\partial y^2}=0.$$

对自变量作变换

$$\begin{cases}u=x+y,\\ v=x-y,\end{cases}$$

对因变量也作变换 $w=xy-z$，导出 $w$ 关于 $u,v$ 的偏导数所满足的方程。

**解** 从自变量的变换中可以解出 $x=\dfrac{u+v}{2}$，$y=\dfrac{u-v}{2}$，因此 $w=xy-z$ 也是 $u,v$ 的函数。由于 $z=xy-w$，利用复合函数求导的链式法则对此等式两边关于 $x$ 和 $y$ 分别求偏导，得到

$$\frac{\partial z}{\partial x}=y-\left(\frac{\partial w}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial w}{\partial v}\frac{\partial v}{\partial x}\right)=y-\frac{\partial w}{\partial u}-\frac{\partial w}{\partial v},$$

$$\frac{\partial z}{\partial y}=x-\left(\frac{\partial w}{\partial u}\frac{\partial u}{\partial y}+\frac{\partial w}{\partial v}\frac{\partial v}{\partial y}\right)=x-\frac{\partial w}{\partial u}+\frac{\partial w}{\partial v}.$$

进一步还可得到

$$\frac{\partial^2 z}{\partial x^2}=-\left(\frac{\partial^2 w}{\partial u^2}+\frac{\partial^2 w}{\partial v\partial u}\right)-\left(\frac{\partial^2 w}{\partial u\partial v}+\frac{\partial^2 w}{\partial v^2}\right)=-\frac{\partial^2 w}{\partial u^2}-2\frac{\partial^2 w}{\partial u\partial v}-\frac{\partial^2 w}{\partial v^2},$$

$$\frac{\partial^2 z}{\partial x\partial y}=1-\left(\frac{\partial^2 w}{\partial u^2}-\frac{\partial^2 w}{\partial v\partial u}\right)+\left(\frac{\partial^2 w}{\partial u\partial v}-\frac{\partial^2 w}{\partial v^2}\right)=1-\frac{\partial^2 w}{\partial u^2}+\frac{\partial^2 w}{\partial v^2},$$

$$\frac{\partial^2 z}{\partial y^2}=-\left(\frac{\partial^2 w}{\partial u^2}-\frac{\partial^2 w}{\partial v\partial u}\right)+\left(\frac{\partial^2 w}{\partial u\partial v}-\frac{\partial^2 w}{\partial v^2}\right)=-\frac{\partial^2 w}{\partial u^2}+2\frac{\partial^2 w}{\partial u\partial v}-\frac{\partial^2 w}{\partial v^2}.$$

将这些表达式代入方程 $\dfrac{\partial^2 z}{\partial x^2}+2\dfrac{\partial^2 z}{\partial x\partial y}+\dfrac{\partial^2 z}{\partial y^2}=0$，就得到

$$\frac{\partial^2 w}{\partial u^2}=\frac{1}{2}.$$

这样一来，方程就被大大地简化了。

实际上，我们还可以将这个方程解出来。对等式 $\dfrac{\partial^2 w}{\partial u^2}=\dfrac{1}{2}$ 两边求积分，得到

$$\frac{\partial w}{\partial u}=\frac{1}{2}u+\varphi(v),$$

再求一次积分，就得到

$$w=\frac{1}{4}u^2+\varphi(v)u+\psi(v),$$

其中 $\varphi$ 与 $\psi$ 是任意的二阶连续可微函数。回忆一下所用的变量代换，就知道方程 $\dfrac{\partial^2 z}{\partial x^2}+2\dfrac{\partial^2 z}{\partial x\partial y}+\dfrac{\partial^2 z}{\partial y^2}=0$ 的解的一般形式为

$$z=xy-\frac{1}{4}(x+y)^2-(x+y)\varphi(x-y)-\psi(x-y).$$

这个例子说明，通过适当的变量代换，常常可以将微分方程化简乃至解出，这是微分方程和数学物理中常用的方法。

#### 三、 逆映射定理

**定义 (映射的 Jacobi 行列式)** @164

一元函数的反函数存在定理在高维是否也有相应的结果呢？我们先来看看二维的情形。

设 $D$ 为 $\mathbf{R}^2$ 中的开集，$f:D\to\mathbf{R}^2$ 为映射，其坐标分量函数表示为

$$\begin{cases}x=x(u,v),\\ y=y(u,v).\end{cases}$$

如果 $f$ 在 $D$ 上可导（即 $x(u,v)$ 和 $y(u,v)$ 在 $D$ 上可偏导），我们称

$$\frac{\partial(x,y)}{\partial(u,v)}$$

为映射 $f$ 的 **Jacobi 行列式**。

**定理 12.4.5 (逆映射定理)** @164

设 $P_0=(u_0,v_0)\in D$，$x_0=x(u_0,v_0)$，$y_0=y(u_0,v_0)$，$P_0'=(x_0,y_0)$，且 $f$ 在 $D$ 上具有连续导数。如果在 $P_0$ 点处 $f$ 的 Jacobi 行列式

$$\frac{\partial(x,y)}{\partial(u,v)}\neq0,$$

那么存在 $P_0'$ 的一个邻域 $O(P_0',\rho)$，在这个邻域上存在 $f$ 的具有连续导数的逆映射 $g$：

$$\begin{cases}u=u(x,y),\\ v=v(x,y),\end{cases}\qquad (x,y)\in O(P_0',\rho),$$

满足

（1）$u_0=u(x_0,y_0)$，$v_0=v(x_0,y_0)$；

（2）

$$\frac{\partial u}{\partial x}=\frac{\partial y}{\partial v}\Bigg/\frac{\partial(x,y)}{\partial(u,v)},\qquad \frac{\partial u}{\partial y}=-\frac{\partial x}{\partial v}\Bigg/\frac{\partial(x,y)}{\partial(u,v)},$$

$$\frac{\partial v}{\partial x}=-\frac{\partial y}{\partial u}\Bigg/\frac{\partial(x,y)}{\partial(u,v)},\qquad \frac{\partial v}{\partial y}=\frac{\partial x}{\partial u}\Bigg/\frac{\partial(x,y)}{\partial(u,v)}.$$

**注 (互逆映射的 Jacobi 行列式互为倒数)** @165

从定理的结论（2）可以立即得到

$$\frac{\partial(x,y)}{\partial(u,v)}\cdot\frac{\partial(u,v)}{\partial(x,y)}=1,$$

即映射 $f$ 与其逆映射 $g$ 的 Jacobi 行列式互为倒数，这是一元函数的反函数求导公式的推广。

**例 (极坐标变换的 Jacobi 行列式)** @165

例如极坐标变换（即映射）

$$\begin{cases}x=r\cos\theta,\\ y=r\sin\theta,\end{cases}$$

的 Jacobi 行列式为

$$\frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\ \sin\theta&r\cos\theta\end{vmatrix}=r.$$

因此在任意点 $(x,y)\ (x^2+y^2\neq0)$ 附近，存在逆变换 $r=r(x,y)$，$\theta=\theta(x,y)$。

**注 (连续映射与开集)** @165

一般来说，连续映射不一定将开集映射为开集。例如，常值映射就不是将开集映射为开集。但若一个连续映射在某个开集上的 Jacobi 行列式恒不等于零，那么它把这个开集映射为开集，这就是下面的定理。

**定理 12.4.6 (局部逆映射定理)** @165

设 $D$ 为 $\mathbf{R}^2$ 中的开集，且映射 $f:D\to\mathbf{R}^2$ 在 $D$ 上具有连续导数。如果 $f$ 的 Jacobi 行列式在 $D$ 上恒不为零，那么 $D$ 的像集 $f(D)$ 是开集。

**注 (逆映射定理在高维也成立)** @165

定理 12.4.5 和定理 12.4.6 在高维也成立。请有兴趣的读者考虑一下。

#### 习题（p165–167）

**习题 1** @165

求下列方程所确定的隐函数的导数或偏导数：

(1) $\sin y+e^{x}-xy^{2}=0$，求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$；

(2) $x^{y}=y^{x}$，求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$；

(3) $\ln\sqrt{x^{2}+y^{2}}=\arctan\dfrac{y}{x}$，求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$；

(4) $\arctan\dfrac{x+y}{a}-\dfrac{y}{a}=0$，求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 和 $\dfrac{\mathrm{d}^{2}y}{\mathrm{d}x^{2}}$；

(5) $\dfrac{x}{z}=\ln\dfrac{x}{y}$，求 $\dfrac{\partial z}{\partial x}$ 和 $\dfrac{\partial z}{\partial y}$；

(6) $e^{z}-xyz=0$，求 $\dfrac{\partial z}{\partial x},\dfrac{\partial z}{\partial y},\dfrac{\partial^{2}z}{\partial x^{2}}$ 和 $\dfrac{\partial^{2}z}{\partial x\partial y}$；

(7) $z^{3}-3xyz=a^{3}$，求 $\dfrac{\partial z}{\partial x},\dfrac{\partial z}{\partial y},\dfrac{\partial^{2}z}{\partial x^{2}}$ 和 $\dfrac{\partial^{2}z}{\partial x\partial y}$；

(8) $f(x+y,y+z,z+x)=0$，求 $\dfrac{\partial z}{\partial x}$ 和 $\dfrac{\partial z}{\partial y}$；

(9) $z=f(xz,z-y)$，求 $\dfrac{\partial z}{\partial x},\dfrac{\partial z}{\partial y}$ 和 $\dfrac{\partial^{2}z}{\partial x^{2}}$；

(10) $f(x,x+y,x+y+z)=0$，求 $\dfrac{\partial z}{\partial x},\dfrac{\partial z}{\partial y},\dfrac{\partial^{2}z}{\partial x^{2}}$ 和 $\dfrac{\partial^{2}z}{\partial x\partial y}$。

**习题 2** @166

设 $y=\tan(x+y)$ 确定 $y$ 为 $x$ 的隐函数，验证$$\frac{\mathrm{d}^{3}y}{\mathrm{d}x^{3}}=-\frac{2(3y^{4}+8y^{2}+5)}{y^{8}}.$$

**习题 3** @166

设 $\varphi$ 是可微函数，证明由 $\varphi(cx-az,cy-bz)=0$ 所确定的隐函数 $z=f(x,y)$ 满足方程$$a\frac{\partial z}{\partial x}+b\frac{\partial z}{\partial y}=c.$$

**习题 4** @166

设方程 $\varphi(x+zy^{-1},y+zx^{-1})=0$ 确定隐函数 $z=f(x,y)$，证明它满足方程$$x\frac{\partial z}{\partial x}+y\frac{\partial z}{\partial y}=z-xy.$$

**习题 5** @166

求下列方程组所确定的隐函数的导数或偏导数：

(1) $\begin{cases}z-x^{2}-y^{2}=0,\\ x^{2}+2y^{2}+3z^{2}=4a^{2},\end{cases}$ 求 $\dfrac{\mathrm{d}y}{\mathrm{d}x},\dfrac{\mathrm{d}z}{\mathrm{d}x},\dfrac{\mathrm{d}^{2}y}{\mathrm{d}x^{2}}$ 和 $\dfrac{\mathrm{d}^{2}z}{\mathrm{d}x^{2}}$；

(2) $\begin{cases}xu+yv=0,\\ yu+xv=1,\end{cases}$ 求 $\dfrac{\partial u}{\partial x},\dfrac{\partial u}{\partial y},\dfrac{\partial^{2}u}{\partial x^{2}}$ 和 $\dfrac{\partial^{2}u}{\partial x\partial y}$；

(3) $\begin{cases}u=f(ux,v+y),\\ v=g(u-x,v^{2}y),\end{cases}$ 求 $\dfrac{\partial u}{\partial x}$ 和 $\dfrac{\partial v}{\partial x}$；

(4) $\begin{cases}x=u+v,\\ y=u-v,\\ z=u^{2}v^{2},\end{cases}$ 求 $\dfrac{\partial z}{\partial x}$ 和 $\dfrac{\partial z}{\partial y}$；

(5) $\begin{cases}x=e^{u}\cos v,\\ y=e^{u}\sin v,\\ z=u^{2}+v^{2},\end{cases}$ 求 $\dfrac{\partial z}{\partial x}$ 和 $\dfrac{\partial z}{\partial y}$。

**习题 6** @166

求微分：

(1) $x+2y+z-2\sqrt{xyz}=0$，求 $\mathrm{d}z$；

(2) $\begin{cases}x+y=u+v,\\[2pt] \dfrac{x}{y}=\dfrac{\sin u}{\sin v},\end{cases}$ 求 $\mathrm{d}u$ 与 $\mathrm{d}v$。

**习题 7** @166

设 $\begin{cases}x=x(y),\\ z=z(y)\end{cases}$ 是由方程组$$\begin{cases} F(y-x,y-z)=0,\\ G\left(xy,\dfrac{z}{y}\right)=0 \end{cases}$$所确定的向量值隐函数，其中二元函数 $F$ 和 $G$ 分别具有连续的偏导数，求 $\dfrac{\mathrm{d}x}{\mathrm{d}y}$ 和 $\dfrac{\mathrm{d}z}{\mathrm{d}y}$。

**习题 8** @166

设 $f(x,y)$ 具有二阶连续偏导数。在极坐标 $\begin{cases}x=r\cos\theta,\\ y=r\sin\theta\end{cases}$ 变换下，求$$\frac{\partial^{2}f}{\partial x^{2}}+\frac{\partial^{2}f}{\partial y^{2}}$$关于极坐标的表达式。

**习题 9** @166

设二元函数 $f$ 具有二阶连续偏导数。证明：通过适当线性变换$$\begin{cases} u=x+\lambda y,\\ v=x+\mu y, \end{cases}$$可以将方程$$A\frac{\partial^{2}f}{\partial x^{2}}+2B\frac{\partial^{2}f}{\partial x\partial y}+C\frac{\partial^{2}f}{\partial y^{2}}=0\qquad (AC-B^{2}<0)$$化简为$$\frac{\partial^{2}f}{\partial u\partial v}=0,$$并说明此时 $\lambda,\mu$ 为一元二次方程 $A+2Bt+Ct^{2}=0$ 的两个相异实根。

**习题 10** @167

通过自变量变换 $\begin{cases}x=e^{t},\\ y=e^{s},\end{cases}$ 变换方程$$ax^{2}\frac{\partial^{2}z}{\partial x^{2}}+2bxy\frac{\partial^{2}z}{\partial x\partial y}+cy^{2}\frac{\partial^{2}z}{\partial y^{2}}=0,\quad a,b,c\ \text{为常数}.$$

**习题 11** @167

通过自变量变换 $\begin{cases}u=x-2\sqrt{y},\\ v=x+2\sqrt{y},\end{cases}$ 变换方程$$\frac{\partial^{2}z}{\partial x^{2}}-y\frac{\partial^{2}z}{\partial y^{2}}=\frac{1}{2}\frac{\partial z}{\partial y},\quad y>0.$$

**习题 12** @167

导出新的因变量关于新的自变量的偏导数所满足的方程：

(1) 用 $\begin{cases}u=x^{2}+y^{2},\\ v=\dfrac{1}{x}+\dfrac{1}{y}\end{cases}$ 及 $w=\ln z-(x+y)$ 变换方程$$y\frac{\partial z}{\partial x}-x\frac{\partial z}{\partial y}=(y-x)z;$$

(2) 用 $\begin{cases}u=x,\\ v=x+y\end{cases}$ 及 $w=x+y+z$ 变换方程$$\frac{\partial^{2}z}{\partial x^{2}}-2\frac{\partial^{2}z}{\partial x\partial y}+\left(1+\frac{y}{x}\right)\frac{\partial^{2}z}{\partial y^{2}}=0;$$

(3) 用 $\begin{cases}u=x+y,\\ v=\dfrac{y}{x}\end{cases}$ 及 $w=\dfrac{z}{x}$ 变换方程$$\frac{\partial^{2}z}{\partial x^{2}}-2\frac{\partial^{2}z}{\partial x\partial y}+\frac{\partial^{2}z}{\partial y^{2}}=0.$$

**习题 13** @167

设 $y=f(x,t)$，而 $t$ 是由方程 $F(x,y,t)=0$ 所确定的 $x,y$ 的隐函数，其中 $f$ 和 $F$ 都具有连续偏导数。证明$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\dfrac{\partial f}{\partial x}\dfrac{\partial F}{\partial t}-\dfrac{\partial f}{\partial t}\dfrac{\partial F}{\partial x}}{\dfrac{\partial f}{\partial t}\dfrac{\partial F}{\partial y}+\dfrac{\partial F}{\partial t}}.$$

**习题 14** @167

设二元函数 $f(x,y):\mathbf{R}^{2}\to\mathbf{R}$ 具有连续偏导数，证明：存在一对一的连续的向量值函数 $G(t):\mathbf{R}\to\mathbf{R}^{2}$，使得$$f\circ G=\text{常数}.$$

### 12.5 偏导数在几何中的应用（p167–177）

#### 空间曲线的切线和法平面

一条空间曲线可以看成一个质点在空间运动的轨迹。取定一个直角坐标系，设质点在时刻 $t$ 位于点 $P(x(t),y(t),z(t))$ 处，也就是它在任一时刻的坐标可用

$$ \begin{cases} x=x(t),\\ y=y(t),\\ z=z(t), \end{cases} \qquad a\le t\le b $$

来表示，随着 $t$ 的连续变动，相应点 $(x,y,z)$ 的轨迹就是空间中的一条曲线。这种表达式称为空间曲线的参数方程，它也可以写成向量的形式

$$\boldsymbol{r}(t)=x(t)\boldsymbol{i}+y(t)\boldsymbol{j}+z(t)\boldsymbol{k},\qquad a\le t\le b.$$

**定义 12.5.1 (光滑曲线)** @168

若 $\boldsymbol{r}'(t)=x'(t)\boldsymbol{i}+y'(t)\boldsymbol{j}+z'(t)\boldsymbol{k}$ 在 $[a,b]$ 上连续，并且 $\boldsymbol{r}'(t)\neq\boldsymbol{0}$，$t\in[a,b]$，则称

$$\boldsymbol{r}(t)=x(t)\boldsymbol{i}+y(t)\boldsymbol{j}+z(t)\boldsymbol{k},\qquad a\le t\le b$$

所确定的空间曲线为光滑曲线（smooth curve）。

光滑曲线的切线位置随切点在曲线上的位置变动而连续变动。

**注 (空间曲线的切线与法平面)** @168

记由上述参数方程所确定的光滑曲线为 $\Gamma$。现在来讨论 $\Gamma$ 上一点 $P_0(x_0,y_0,z_0)$ 处的切线。空间曲线的切线的定义与平面的情况相同，即定义为割线的极限位置。

记 $x_0=x(t_0)$，$y_0=y(t_0)$，$z_0=z(t_0)$。取 $\Gamma$ 上一点 $P_1(x(t),y(t),z(t))$，则过 $P_0$ 和 $P_1$ 的割线方程为

$$\frac{x-x_0}{x(t)-x(t_0)}=\frac{y-y_0}{y(t)-y(t_0)}=\frac{z-z_0}{z(t)-z(t_0)}.$$

将其改写为

$$\frac{x-x_0}{\dfrac{x(t)-x(t_0)}{t-t_0}}=\frac{y-y_0}{\dfrac{y(t)-y(t_0)}{t-t_0}}=\frac{z-z_0}{\dfrac{z(t)-z(t_0)}{t-t_0}},$$

再令 $t\to t_0$，就得到曲线 $\Gamma$ 在 $P_0$ 点的切线方程

$$\frac{x-x_0}{x'(t_0)}=\frac{y-y_0}{y'(t_0)}=\frac{z-z_0}{z'(t_0)}.$$

向量 $\boldsymbol{r}'(t_0)=(x'(t_0),y'(t_0),z'(t_0))$ 就是曲线 $\Gamma$ 在 $P_0$ 点的切线的一个方向向量，它也称为 $\Gamma$ 在 $P_0$ 点的切向量。

过 $P_0$ 点且与切线垂直的平面称为曲线 $\Gamma$ 在 $P_0$ 点的法平面（normal plane）。显然，该法平面的一个法向量就是 $\Gamma$ 在 $P_0$ 点的切向量，因此曲线 $\Gamma$ 在 $P_0$ 点的法平面方程可写成

$$x'(t_0)(x-x_0)+y'(t_0)(y-y_0)+z'(t_0)(z-z_0)=0,$$

或写成等价的向量形式

$$\boldsymbol{r}'(t_0)\cdot(\boldsymbol{x}-\boldsymbol{x}_0)=0.$$

**注 (曲线以 y=f(x)、z=g(x) 给出)** @169

特别地，如果曲线的方程为

$$y=f(x),\quad z=g(x),$$

把它看成以 $x$ 为参数的参数方程

$$ \begin{cases} x=x,\\ y=f(x),\\ z=g(x), \end{cases} $$

即得到它在 $P_0(x_0,f(x_0),g(x_0))$ 点的切线方程为

$$\frac{x-x_0}{1}=\frac{y-f(x_0)}{f'(x_0)}=\frac{z-g(x_0)}{g'(x_0)};$$

法平面方程为

$$(x-x_0)+f'(x_0)(y-f(x_0))+g'(x_0)(z-g(x_0))=0.$$

**注 (曲线为两曲面交线的情形)** @169

空间曲线还可以表示为空间中两张曲面的交。设曲线 $\Gamma$ 的方程为

$$ \begin{cases} F(x,y,z)=0,\\ G(x,y,z)=0. \end{cases} $$

$P_0(x_0,y_0,z_0)$ 为 $\Gamma$ 上一点，且 Jacobi 矩阵

$$\boldsymbol{J}=\begin{pmatrix}F_x & F_y & F_z\\ G_x & G_y & G_z\end{pmatrix}$$

在 $P_0$ 点是满秩的，即 $\operatorname{rank}\boldsymbol{J}=2$。由于矩阵 $\boldsymbol{J}$ 在 $P_0$ 点满秩，不失一般性，假设在 $P_0$ 点成立

$$\frac{\partial(F,G)}{\partial(y,z)}=\begin{vmatrix}F_y & F_z\\ G_y & G_z\end{vmatrix}\neq0.$$

由隐函数存在定理，在 $P_0$ 点附近惟一确定了满足 $y_0=f(x_0)$，$z_0=g(x_0)$ 的隐函数

$$y=f(x),\quad z=g(x),\quad x\in O(x_0,\varepsilon),$$

且有

$$f'(x_0)=\frac{\partial(F,G)}{\partial(z,x)}(P_0)\Big/\frac{\partial(F,G)}{\partial(y,z)}(P_0),\qquad g'(x_0)=\frac{\partial(F,G)}{\partial(x,y)}(P_0)\Big/\frac{\partial(F,G)}{\partial(y,z)}(P_0).$$

于是，曲线 $\Gamma$ 在 $P_0$ 点的切线方程为

$$\frac{x-x_0}{\dfrac{\partial(F,G)}{\partial(y,z)}(P_0)}=\frac{y-y_0}{\dfrac{\partial(F,G)}{\partial(z,x)}(P_0)}=\frac{z-z_0}{\dfrac{\partial(F,G)}{\partial(x,y)}(P_0)};$$

法平面方程为

$$\frac{\partial(F,G)}{\partial(y,z)}(P_0)(x-x_0)+\frac{\partial(F,G)}{\partial(z,x)}(P_0)(y-y_0)+\frac{\partial(F,G)}{\partial(x,y)}(P_0)(z-z_0)=0.$$

由空间解析几何知道，由一点及两个线性无关（即非平行）的向量确定一张过该点的平面（称为这两个向量张成的平面），平面上的任一向量都可以表为这两个向量的线性组合。

**定理 12.5.1 (法平面由梯度张成)** @169

曲线 $\begin{cases}F(x,y,z)=0,\\ G(x,y,z)=0\end{cases}$ 在 $P_0$ 点的法平面就是由梯度向量 $\operatorname{grad}F(P_0)$ 和 $\operatorname{grad}G(P_0)$ 张成的过 $P_0$ 的平面。

这个定理刻画了曲线 $\Gamma$ 在 $P_0$ 点的法平面的几何性质。

**例 12.5.1 (螺旋线的切线与法平面)** @170

一质点一方面按逆时针方向以等角速度 $\omega$ 绕 $z$ 轴旋转，另一方面又沿 $z$ 轴正向以匀速 $c$ 上升，已知时刻 $t=0$ 时质点在点 $P_0(a,0,0)\ (a>0)$ 处，求

(1) 该质点的运动轨迹 $\Gamma$；

(2) 该质点在时刻 $t$ 的速度；

(3) 当 $\omega=1$ 时，曲线 $\Gamma$ 在 $t=\dfrac{\pi}{2}$ 时所对应点处的切线与法平面方程。

**解** (1) 设在时刻 $t$，质点在 $P(x,y,z)$ 处，$\theta$ 为 $OM$ 与 $x$ 轴正向的夹角。因为质点按逆时针方向以等角速度 $\omega$ 绕 $z$ 轴旋转，而且 $t=0$ 时质点在 $P_0(a,0,0)$ 处，所以 $\theta=\omega t$，于是

$$x=a\cos\theta=a\cos\omega t,\qquad y=a\sin\theta=a\sin\omega t.$$

又因为质点以匀速 $c$ 上升，于是 $z=ct$。那么质点运动的轨迹方程为

$$ \begin{cases} x=a\cos\omega t,\\ y=a\sin\omega t,\\ z=ct, \end{cases} \qquad t\ge0, $$

这样的曲线称为螺旋线（helix）。

(2) 将质点的轨迹方程用向量值函数写出来就是

$$\boldsymbol{r}(t)=(a\cos\omega t,a\sin\omega t,ct),$$

那么质点的运动速度就为

$$\boldsymbol{r}'(t)=(-a\omega\sin\omega t,a\omega\cos\omega t,c).$$

(3) 当 $\omega=1$ 时，曲线 $\Gamma$ 的方程即为

$$ \begin{cases} x=a\cos t,\\ y=a\sin t,\\ z=ct, \end{cases} $$

而 $t=\dfrac{\pi}{2}$ 时对应曲线上的点 $M_0\left(0,a,\dfrac{c\pi}{2}\right)$。由于 $\boldsymbol{r}'(t)=(-a\sin t,a\cos t,c)$，从而

$$\boldsymbol{r}'\left(\frac{\pi}{2}\right)=(-a,0,c).$$

因此曲线 $\Gamma$ 在 $M_0$ 点的切线方程为

$$\frac{x-0}{-a}=\frac{y-a}{0}=\frac{z-\dfrac{c\pi}{2}}{c},$$

或

$$ \begin{cases} \dfrac{x}{-a}=\dfrac{z-\dfrac{c\pi}{2}}{c},\\[2mm] y=a. \end{cases} $$

曲线 $\Gamma$ 在 $M_0$ 点的法平面方程为

$$-ax+cz-\frac{c^2\pi}{2}=0.$$

**例 12.5.2 (空间曲线的切线方程)** @171

求曲线 $\Gamma:\begin{cases}x^2+y^2+z^2-2y=4,\\ x+y+z=0\end{cases}$ 在点 $(1,1,-2)$ 处的切线和法平面的方程。

**解法一** 直接利用公式求解。

曲线 $\Gamma$ 的方程为

$$ \begin{cases} F(x,y,z)=x^2+y^2+z^2-2y-4=0,\\ G(x,y,z)=x+y+z=0. \end{cases} $$

所以

$$\frac{\partial(F,G)}{\partial(y,z)}=\begin{vmatrix}2y-2 & 2z\\ 1 & 1\end{vmatrix}=2(y-z-1),\qquad \frac{\partial(F,G)}{\partial(z,x)}=\begin{vmatrix}2z & 2x\\ 1 & 1\end{vmatrix}=2(z-x),$$

$$\frac{\partial(F,G)}{\partial(x,y)}=\begin{vmatrix}2x & 2y-2\\ 1 & 1\end{vmatrix}=2(x-y+1).$$

因此

$$\frac{\partial(F,G)}{\partial(y,z)}\bigg|_{(1,1,-2)}=4,\qquad \frac{\partial(F,G)}{\partial(z,x)}\bigg|_{(1,1,-2)}=-6,\qquad \frac{\partial(F,G)}{\partial(x,y)}\bigg|_{(1,1,-2)}=2.$$

于是所求的切线方程为

$$\frac{x-1}{4}=\frac{y-1}{-6}=\frac{z+2}{2},\quad\text{即}\quad \frac{x-1}{2}=\frac{y-1}{-3}=\frac{z+2}{1};$$

法平面方程为

$$4(x-1)-6(y-1)+2(z+2)=0,\quad\text{即}\quad 2x-3y+z+3=0.$$

**解法二** 依照推导公式的方法来求解。

在所给的两个曲面方程两边对 $x$ 求导，

$$ \begin{cases} 2x+2y\dfrac{\mathrm{d}y}{\mathrm{d}x}+2z\dfrac{\mathrm{d}z}{\mathrm{d}x}-2\dfrac{\mathrm{d}y}{\mathrm{d}x}=0,\\[2mm] 1+\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{\mathrm{d}z}{\mathrm{d}x}=0. \end{cases} $$

解这个方程组，得到

$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{z-x}{y-z-1},\qquad \frac{\mathrm{d}z}{\mathrm{d}x}=\frac{1-y+x}{y-z-1}.$$

于是

$$\frac{\mathrm{d}y}{\mathrm{d}x}\bigg|_{(1,1,-2)}=-\frac{3}{2},\qquad \frac{\mathrm{d}z}{\mathrm{d}x}\bigg|_{(1,1,-2)}=\frac{1}{2}.$$

曲线 $\Gamma$ 在 $(1,1,-2)$ 处的切向量为 $\left(1,-\dfrac{3}{2},\dfrac{1}{2}\right)$。因此所求的切线方程为

$$\frac{x-1}{1}=\frac{y-1}{-\dfrac{3}{2}}=\frac{z+2}{\dfrac{1}{2}},\quad\text{即}\quad \frac{x-1}{2}=\frac{y-1}{-3}=\frac{z+2}{1};$$

法平面方程为

$$(x-1)-\frac{3}{2}(y-1)+\frac{1}{2}(z+2)=0,\quad\text{即}\quad 2x-3y+z+3=0.$$

#### 曲面的切平面与法线

若将曲线视为点的运动轨迹，则曲面就可以看成曲线的运动轨迹。曲面方程一般表示为

$$F(x,y,z)=0,\qquad (x,y,z)\in D,$$

这里只考虑 $F$ 在 $D$ 上具有连续偏导数，且 Jacobi 矩阵 $(F_x,F_y,F_z)$ 在曲面上恒为满秩，即 $F_x^2+F_y^2+F_z^2\neq0$ 的情况。

**注 (曲面的切平面与法线)** @172

记以上方程确定的曲面为 $S$，并设 $P_0(x_0,y_0,z_0)$ 为 $S$ 上一点。考察曲面 $S$ 上过点 $P_0$ 的任意一条光滑曲线 $\Gamma$：

$$ \begin{cases} x=x(t),\\ y=y(t),\\ z=z(t), \end{cases} $$

并设 $x_0=x(t_0)$，$y_0=y(t_0)$，$z_0=z(t_0)$。由于曲线 $\Gamma$ 在 $S$ 上，因此

$$F(x(t),y(t),z(t))\equiv0,$$

对 $t$ 在 $t=t_0$ 求导就得到

$$F_x(P_0)x'(t_0)+F_y(P_0)y'(t_0)+F_z(P_0)z'(t_0)=0.$$

这说明，曲面 $S$ 上过 $P_0$ 的任意一条光滑曲线 $\Gamma$ 在 $P_0$ 点的切线（因为切向量为 $(x'(t_0),y'(t_0),z'(t_0))$）都与向量

$$\boldsymbol{n}=(F_x(P_0),F_y(P_0),F_z(P_0))$$

垂直，因此这些切线都在一张平面 $\pi$ 上。

平面 $\pi$ 称为曲面 $S$ 在点 $P_0$ 的切平面（tangent plane），它的法向量 $\boldsymbol{n}$ 称为 $S$ 在 $P_0$ 点的法向量。这样，$S$ 在点 $P_0$ 的切平面方程可以表示为

$$F_x(P_0)(x-x_0)+F_y(P_0)(y-y_0)+F_z(P_0)(z-z_0)=0.$$

过 $P_0$ 点且与切平面垂直的直线称为曲面 $S$ 在 $P_0$ 点的法线，它的方程显然为

$$\frac{x-x_0}{F_x(P_0)}=\frac{y-y_0}{F_y(P_0)}=\frac{z-z_0}{F_z(P_0)},$$

这是空间中过 $P_0$ 点，并以向量 $\operatorname{grad}F(P_0)$ 为方向的直线（请读者将上述结果与定理 12.5.1 比较一下）。

**注 (光滑曲面)** @173

如果一张曲面具有连续变动的切平面，即切平面位置随切点在曲面上的位置变动而连续变动，那么称该曲面为光滑曲面（smooth surface）。

于是，若曲面 $S$ 由方程

$$F(x,y,z)=0,\qquad (x,y,z)\in D$$

确定，那么当 $F_x,F_y,F_z$ 都在 $D$ 上连续，且在曲面上 $F_x^2+F_y^2+F_z^2\neq0$ 时，$S$ 是光滑曲面。

**注 (显式曲面 z=f(x,y) 的切平面与法线)** @173

若曲面 $S$ 的方程可显式表示为

$$z=f(x,y),$$

也就是

$$F(x,y,z)=f(x,y)-z=0,$$

且 $z=f(x,y)$ 在 $(x_0,y_0)$ 点可微，则曲面 $S$ 在 $P_0(x_0,y_0,z_0)$ 点（其中 $z_0=f(x_0,y_0)$）的切平面方程即为

$$\frac{\partial f}{\partial x}(x_0,y_0)(x-x_0)+\frac{\partial f}{\partial y}(x_0,y_0)(y-y_0)-(z-z_0)=0.$$

相应地，曲面 $S$ 在 $(x_0,y_0,z_0)$ 点的法线方程为

$$\frac{x-x_0}{\dfrac{\partial f}{\partial x}(x_0,y_0)}=\frac{y-y_0}{\dfrac{\partial f}{\partial y}(x_0,y_0)}=\frac{z-z_0}{-1}.$$

将它和

$$f(x,y)-f(x_0,y_0)=f_x(x_0,y_0)(x-x_0)+f_y(x_0,y_0)(y-y_0)+o\left(\sqrt{\Delta x^2+\Delta y^2}\right)$$

比较一下就知道：若 $z=f(x,y)$ 在 $(x_0,y_0)$ 点可微，则在 $(x_0,y_0)$ 点附近可以用曲面 $S$ 在 $(x_0,y_0,z_0)$ 点的切平面近似代替它，其误差是 $\sqrt{(x-x_0)^2+(y-y_0)^2}$ 的高阶无穷小。

**注 (参数形式曲面的切平面与法线)** @174

曲面方程也可以表示成参数形式：

$$ \begin{cases} x=x(u,v),\\ y=y(u,v),\\ z=z(u,v), \end{cases} \qquad (u,v)\in D, $$

其中 $D$ 是 $\mathbf{R}^2$ 中的区域，它称为曲面的参数方程，它也可以表为向量形式

$$\boldsymbol{r}(u,v)=x(u,v)\boldsymbol{i}+y(u,v)\boldsymbol{j}+z(u,v)\boldsymbol{k},\qquad (u,v)\in D.$$

以下假设 Jacobi 矩阵

$$\boldsymbol{J}=\begin{pmatrix}x_u & x_v\\ y_u & y_v\\ z_u & z_v\end{pmatrix}$$

在 $D$ 上恒为满秩。

记由上述参数形式表示的曲面为 $S$，并设 $P_0(x_0,y_0,z_0)$（$x_0=x(u_0,v_0)$，$y_0=y(u_0,v_0)$，$z_0=z(u_0,v_0)$）为 $S$ 上一点。由于矩阵 $\boldsymbol{J}$ 是满秩的，不失一般性，假设 $\dfrac{\partial(x,y)}{\partial(u,v)}\bigg|_{(u_0,v_0)}\neq0$。那么由隐函数定理（或逆映射定理），可以由 $\begin{cases}x=x(u,v),\\ y=y(u,v)\end{cases}$ 在某个邻域 $O((x_0,y_0),\rho)$ 上惟一确定逆映射

$$ \begin{cases} u=u(x,y),\\ v=v(x,y), \end{cases} \qquad (u_0=u(x_0,y_0),\ v_0=v(x_0,y_0)). $$

代入 $z=z(u,v)$，就得到曲面 $S$ 在 $P_0$ 附近的显式表示

$$z=z(u(x,y),v(x,y))=f(x,y),$$

且成立

$$\frac{\partial u}{\partial x}=\frac{\partial y}{\partial v}\Big/\frac{\partial(x,y)}{\partial(u,v)},\qquad \frac{\partial v}{\partial x}=-\frac{\partial y}{\partial u}\Big/\frac{\partial(x,y)}{\partial(u,v)},$$

$$\frac{\partial u}{\partial y}=-\frac{\partial x}{\partial v}\Big/\frac{\partial(x,y)}{\partial(u,v)},\qquad \frac{\partial v}{\partial y}=\frac{\partial x}{\partial u}\Big/\frac{\partial(x,y)}{\partial(u,v)}.$$

由此得到

$$\frac{\partial f}{\partial x}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial x}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial x}=-\frac{\partial(y,z)}{\partial(u,v)}\Big/\frac{\partial(x,y)}{\partial(u,v)},$$

$$\frac{\partial f}{\partial y}=\frac{\partial z}{\partial u}\frac{\partial u}{\partial y}+\frac{\partial z}{\partial v}\frac{\partial v}{\partial y}=-\frac{\partial(z,x)}{\partial(u,v)}\Big/\frac{\partial(x,y)}{\partial(u,v)}.$$

于是 $S$ 在 $P_0$ 点的切平面方程为

$$\frac{\partial(y,z)}{\partial(u,v)}\bigg|_{(u_0,v_0)}(x-x_0)+\frac{\partial(z,x)}{\partial(u,v)}\bigg|_{(u_0,v_0)}(y-y_0)+\frac{\partial(x,y)}{\partial(u,v)}\bigg|_{(u_0,v_0)}(z-z_0)=0;$$

法线方程为

$$\frac{x-x_0}{\dfrac{\partial(y,z)}{\partial(u,v)}\bigg|_{(u_0,v_0)}}=\frac{y-y_0}{\dfrac{\partial(z,x)}{\partial(u,v)}\bigg|_{(u_0,v_0)}}=\frac{z-z_0}{\dfrac{\partial(x,y)}{\partial(u,v)}\bigg|_{(u_0,v_0)}}.$$

**例 12.5.3 (曲面的切平面与法线)** @175

求曲面 $\mathrm{e}^z-z+xy=3$ 在点 $(2,1,0)$ 处的切平面与法线方程。

**解** 曲面方程即为 $F(x,y,z)=\mathrm{e}^z-z+xy-3=0$。由于

$$F_x=y,\qquad F_y=x,\qquad F_z=\mathrm{e}^z-1,$$

因此曲面在点 $(2,1,0)$ 处的法向量为

$$\boldsymbol{n}=(F_x(2,1,0),F_y(2,1,0),F_z(2,1,0))=(1,2,0),$$

于是曲面在点 $(2,1,0)$ 处的切平面方程为

$$1\cdot(x-2)+2\cdot(y-1)+0\cdot(z-0)=0,\quad\text{即}\quad x+2y-4=0;$$

法线方程为

$$ \begin{cases} \dfrac{x-2}{1}=\dfrac{y-1}{2},\\[2mm] z=0. \end{cases} $$

**例 12.5.4 (参数曲面的切平面)** @175

求曲面

$$ \begin{cases} x=a\operatorname{ch}u\cos v,\\ y=b\operatorname{ch}u\sin v,\\ z=\operatorname{sh}u \end{cases} $$

在 $(u,v)=\left(0,\dfrac{\pi}{4}\right)$ 所对应的点处的切平面和法线方程。

**解** 因为

$$\frac{\partial x}{\partial u}=a\operatorname{sh}u\cos v,\qquad \frac{\partial x}{\partial v}=-a\operatorname{ch}u\sin v,$$

$$\frac{\partial y}{\partial u}=b\operatorname{sh}u\sin v,\qquad \frac{\partial y}{\partial v}=b\operatorname{ch}u\cos v,$$

$$\frac{\partial z}{\partial u}=\operatorname{ch}u,\qquad \frac{\partial z}{\partial v}=0,$$

所以在 $(u,v)=\left(0,\dfrac{\pi}{4}\right)$ 处，

$$\frac{\partial x}{\partial u}=0,\qquad \frac{\partial x}{\partial v}=-\frac{a}{\sqrt{2}},$$

$$\frac{\partial y}{\partial u}=0,\qquad \frac{\partial y}{\partial v}=\frac{b}{\sqrt{2}},$$

$$\frac{\partial z}{\partial u}=1,\qquad \frac{\partial z}{\partial v}=0.$$

于是在这点

$$\frac{\partial(y,z)}{\partial(u,v)}=-\frac{b}{\sqrt{2}},\qquad \frac{\partial(z,x)}{\partial(u,v)}=-\frac{a}{\sqrt{2}},\qquad \frac{\partial(x,y)}{\partial(u,v)}=0.$$

由于 $(u,v)=\left(0,\dfrac{\pi}{4}\right)$ 对应于 $(x,y,z)=\left(\dfrac{a}{\sqrt{2}},\dfrac{b}{\sqrt{2}},0\right)$ 点，因此曲面在这点的切平面方程为

$$-\frac{b}{\sqrt{2}}\left(x-\frac{a}{\sqrt{2}}\right)-\frac{a}{\sqrt{2}}\left(y-\frac{b}{\sqrt{2}}\right)+0\cdot(z-0)=0,\quad\text{即}\quad bx+ay-\sqrt{2}ab=0;$$

法线方程为

$$ \begin{cases} \dfrac{x-\dfrac{a}{\sqrt{2}}}{-\dfrac{b}{\sqrt{2}}}=\dfrac{y-\dfrac{b}{\sqrt{2}}}{-\dfrac{a}{\sqrt{2}}},\\[3mm] z=0, \end{cases} \qquad\text{即}\qquad \begin{cases} \dfrac{x-\dfrac{a}{\sqrt{2}}}{b}=\dfrac{y-\dfrac{b}{\sqrt{2}}}{a},\\[3mm] z=0. \end{cases} $$

**注 (曲线、曲面的夹角与正交)** @176

我们现在引入夹角的概念。两条曲线在交点处的夹角，是指这两条曲线在交点处的切向量之间的夹角。两张曲面在交线上一点的夹角，是指这两张曲面在该点的法向量之间的夹角。如果两张曲面在交线上每一点正交，即夹角为直角，就称这两张曲面正交。

**例 12.5.5 (证明曲面为柱面)** @176

已知曲面 $\Sigma:\mathrm{e}^{2x-z}=f(\pi y-\sqrt{2}z)$，其中 $f$ 为具有连续导数的一元函数。证明 $\Sigma$ 为柱面。

**证** 要证明曲面 $\Sigma$ 为柱面，只要证 $\Sigma$ 在任意一点的切平面都平行于一条定直线，即证 $\Sigma$ 在任意一点的法向量垂直于一个定向量。

曲面 $\Sigma$ 的方程为 $F(x,y,z)=\mathrm{e}^{2x-z}-f(\pi y-\sqrt{2}z)=0$，所以 $\Sigma$ 在任意一点 $(x,y,z)$ 处的法向量为

$$\boldsymbol{n}=(F_x,F_y,F_z)=\left(2\mathrm{e}^{2x-z},-\pi f'(\pi y-\sqrt{2}z),-\mathrm{e}^{2x-z}+\sqrt{2}f'(\pi y-\sqrt{2}z)\right).$$

设定向量为 $\boldsymbol{a}=(l,m,n)$，要使 $\boldsymbol{n}$ 与 $\boldsymbol{a}$ 垂直，只要 $\boldsymbol{n}\cdot\boldsymbol{a}=0$。取

$$l=\pi,\qquad m=2\sqrt{2},\qquad n=2\pi,$$

则

$$\boldsymbol{n}\cdot\boldsymbol{a}=2\pi\mathrm{e}^{2x-z}-2\sqrt{2}\pi f'(\pi y-\sqrt{2}z)-2\pi\mathrm{e}^{2x-z}+2\sqrt{2}\pi f'(\pi y-\sqrt{2}z)=0,$$

即曲面 $\Sigma$ 在任意一点的法向量 $\boldsymbol{n}$ 垂直于定向量 $\boldsymbol{a}=(\pi,2\sqrt{2},2\pi)$，因此 $\Sigma$ 为柱面。

**例 12.5.6 (两球面相互正交)** @176

证明两球面 $x^2+y^2+z^2=2ax$ 与 $x^2+y^2+z^2=2by\ (a,b>0)$ 是相互正交的。

**证** 球面 $x^2+y^2+z^2=2ax$ 在两球面的任一交点 $(x,y,z)$ 处的法向量为 $\boldsymbol{n}_1=(x-a,y,z)$；球面 $x^2+y^2+z^2=2by$ 在点 $(x,y,z)$ 处的法向量为 $\boldsymbol{n}_2=(x,y-b,z)$。于是，在两球面的任一交点 $(x,y,z)$ 处，

$$ \begin{aligned} \boldsymbol{n}_1\cdot\boldsymbol{n}_2&=(x-a)\cdot x+y(y-b)+z\cdot z=x^2+y^2+z^2-ax-by\\ &=\frac{1}{2}(x^2+y^2+z^2-2ax)+\frac{1}{2}(x^2+y^2+z^2-2by)=0. \end{aligned} $$

因此两球面是正交的。

#### 习题（p177–178）

**习题 1** @177

求下列曲线在指定点处的切线与法平面方程：

(1) $\begin{cases}y=x^{2},\\[2pt] z=\dfrac{x}{1+x},\end{cases}$ 在 $\left(1,1,\dfrac{1}{2}\right)$ 点；

(2) $\begin{cases}x=t-\sin t,\\ y=1-\cos t,\\ z=4\sin\dfrac{t}{2},\end{cases}$ 在 $t=\dfrac{\pi}{2}$ 对应的点；

(3) $\begin{cases}x+y+z=0,\\ x^{2}+y^{2}+z^{2}=6,\end{cases}$ 在 $(1,-2,1)$ 点；

(4) $\begin{cases}x^{2}+y^{2}=R^{2},\\ x^{2}+z^{2}=R^{2},\end{cases}$ 在 $\left(\dfrac{R}{\sqrt{2}},\dfrac{R}{\sqrt{2}},\dfrac{R}{\sqrt{2}}\right)$ 点。

**习题 2** @177

在曲线 $x=t,y=t^{2},z=t^{3}$ 上求一点，使曲线在这一点的切线与平面 $x+2y+z=10$ 平行。

**习题 3** @177

求曲线 $x=\sin^{2}t,y=\sin t\cos t,z=\cos^{2}t$ 在 $t=\dfrac{\pi}{2}$ 所对应的点处的切线的方向余弦。

**习题 4** @177

求下列曲面在指定点的切平面与法线方程：

(1) $z=2x^{4}+3y^{3}$，在点 $(2,1,35)$；

(2) $e^{\frac{x}{z}}+e^{\frac{y}{z}}=4$，在点 $(\ln 2,\ln 2,1)$；

(3) $x=u+v,y=u^{2}+v^{2},z=u^{3}+v^{3}$，在点 $u=0,v=1$ 所对应的点。

**习题 5** @177

在马鞍面 $z=xy$ 上求一点，使得这一点的法线与平面 $x+3y+z+9=0$ 垂直，并写出此法线方程。

**习题 6** @177

求椭球面 $x^{2}+2y^{2}+3z^{2}=498$ 的平行于平面 $x+3y+5z=7$ 的切平面。

**习题 7** @177

求圆柱面 $x^{2}+y^{2}=a^{2}$ 与马鞍面 $bz=xy$ 的交角。

**习题 8** @177

已知曲面 $x^{2}-y^{2}-3z=0$，求经过点 $A(0,0,-1)$ 且与直线 $\dfrac{x}{2}=\dfrac{y}{1}=\dfrac{z}{2}$ 平行的切平面的方程。

**习题 9** @177

设椭球面 $2x^{2}+3y^{2}+z^{2}=6$ 上点 $P(1,1,1)$ 处指向外侧的法向量为 $\boldsymbol{n}$，求函数 $u=\dfrac{\sqrt{6x^{2}+8y^{2}}}{z}$ 在点 $P$ 处沿方向 $\boldsymbol{n}$ 的方向导数。

**习题 10** @177

证明：曲面 $\sqrt{x}+\sqrt{y}+\sqrt{z}=\sqrt{a}\ (a>0)$ 上任一点的切平面在各坐标轴上的截距之和等于 $a$。

**习题 11** @177

证明：曲线$$\begin{cases} x=ae^{t}\cos t,\\ y=ae^{t}\sin t,\\ z=ae^{t} \end{cases}$$与锥面 $x^{2}+y^{2}=z^{2}$ 的各母线相交的角度相同。

**习题 12** @177

证明：曲面 $f(ax-bz,ay-cz)=0$ 上的切平面都与某一定直线平行，其中函数 $f$ 具有连续偏导数，且常数 $a,b,c$ 不同时为零。

**习题 13** @177

证明：曲面 $z=xf\left(\dfrac{y}{x}\right)\ (x\neq 0)$ 在任一点处的切平面都通过原点，其中函数 $f$ 具有连续偏导数。

**习题 14** @178

证明：曲面 $F\left(\dfrac{z}{y},\dfrac{x}{z},\dfrac{y}{x}\right)=0$ 的所有切平面都过某一定点，其中函数 $F$ 具有连续偏导数。

**习题 15** @178

设 $F(x,y,z)$ 具有连续偏导数，且 $F_{x}^{2}+F_{y}^{2}+F_{z}^{2}\neq 0$。进一步，设 $k$ 为正整数，$F(x,y,z)$ 为 $k$ 次齐次函数，即对于任意的实数 $t$ 和 $(x,y,z)$，成立$$F(tx,ty,tz)=t^{k}F(x,y,z).$$证明：曲面 $F(x,y,z)=0$ 上所有点的切平面相交于一定点。

### 12.6 无条件极值（p178–190）

我们已经讨论了在只有一个自变量的情况下，如何解决诸如用料最省、路程最短、收益最大等最值问题。但实际问题一般总受到多个因素的制约，因此有必要讨论多元函数的最值问题。与一元函数类似，多元函数的最值与极值有着密切联系，下面先引入多元函数的极值概念。

#### 一、 无条件极值

**定义 12.6.1 (极值点与极值)** @178

设 $D\subset\mathbf{R}^n$ 为开区域，$f(\boldsymbol{x})$ 为定义在 $D$ 上的函数，$\boldsymbol{x}_0=(x_1^0,x_2^0,\cdots,x_n^0)\in D$。若存在 $\boldsymbol{x}_0$ 的邻域 $O(\boldsymbol{x}_0,r)$，使得

$$f(\boldsymbol{x}_0)\geqslant f(\boldsymbol{x})\quad(\text{或}\ f(\boldsymbol{x}_0)\leqslant f(\boldsymbol{x})),\qquad \boldsymbol{x}\in O(\boldsymbol{x}_0,r),$$

则称 $\boldsymbol{x}_0$ 为 $f$ 的**极大值点**（或**极小值点**）；相应地，称 $f(\boldsymbol{x}_0)$ 为相应的**极大值**（或**极小值**）；极大值点与极小值点统称为**极值点**，极大值与极小值统称为**极值**。

**定理 12.6.1 (必要条件)** @178

设 $\boldsymbol{x}_0$ 为函数 $f$ 的极值点，且 $f$ 在 $\boldsymbol{x}_0$ 点可导，则 $f$ 在 $\boldsymbol{x}_0$ 点的各个一阶偏导数都为零，即

$$f_{x_1}(\boldsymbol{x}_0)=f_{x_2}(\boldsymbol{x}_0)=\cdots=f_{x_n}(\boldsymbol{x}_0)=0.$$

**注 (驻点与马鞍面)** @178

使函数 $f$ 的各个一阶偏导数同时为零的点称为 $f$ 的**驻点**。定理 12.6.1 的条件不是充分的，即驻点不一定是极值点。如马鞍面方程 $f(x,y)=xy$ 满足

$$f_x(0,0)=f_y(0,0)=0,$$

但在 $(0,0)$ 的任何邻域里，总同时存在使 $f(x,y)$ 为正和为负的点，而 $f(0,0)=0$，因此 $(0,0)$ 不是 $f$ 的极值点（见图 12.6.1）。

**注 (偏导数不存在的极值点)** @179

偏导数不存在的点也可能是极值点。如柱面方程 $f(x,y)=|x|$，整个 $y$ 轴上的每一点 $(0,y)$ 都是 $f$ 的极小值点，但在 $y$ 轴上的任一点 $(0,y)$ 处，$f$ 关于 $x$ 的偏导数都不存在（见图 12.6.2）。

**定理 12.6.2 (二阶充分条件)** @180

设 $(x_0,y_0)$ 为 $f$ 的驻点，$f$ 在 $(x_0,y_0)$ 附近具有二阶连续偏导数。记

$$A=f_{xx}(x_0,y_0),\qquad B=f_{xy}(x_0,y_0),\qquad C=f_{yy}(x_0,y_0),$$

并记

$$H=\begin{vmatrix} A & B\\ B & C\end{vmatrix}=AC-B^2,$$

那么

（1）若 $H>0$：$A>0$ 时 $f(x_0,y_0)$ 为极小值；$A<0$ 时 $f(x_0,y_0)$ 为极大值；

（2）若 $H<0$：$f(x_0,y_0)$ 不是极值。

**注 ($H=0$ 的情形)** @180

当 $H=0$ 时，$f(x_0,y_0)$ 可能是极值，也可能不是极值；此时定理 12.6.2 无法判定（见例 12.6.2）。

**例 12.6.1 (二元三次函数的极值)** @180

求函数 $f(x,y)=xy(a-x-y)$（$a\neq0$）的极值。

**解** 先找驻点，即解方程组

$$\begin{cases}\dfrac{\partial f}{\partial x}=y(a-x-y)-xy=0,\\[6pt] \dfrac{\partial f}{\partial y}=x(a-x-y)-xy=0.\end{cases}$$

易解出驻点为 $(0,0)$，$(a,0)$，$(0,a)$ 和 $\left(\dfrac{a}{3},\dfrac{a}{3}\right)$。

再求二阶偏导数，

$$\frac{\partial^2f}{\partial x^2}=-2y,\qquad \frac{\partial^2f}{\partial x\partial y}=a-2x-2y,\qquad \frac{\partial^2f}{\partial y^2}=-2x,$$

得到计算结果：

在 $(0,0)$ 处，$A=0$，$B=a$，$C=0$，$H=-a^2$；在 $(a,0)$ 处，$A=0$，$B=-a$，$C=-2a$，$H=-a^2$；在 $(0,a)$ 处，$A=-2a$，$B=-a$，$C=0$，$H=-a^2$；在 $\left(\dfrac{a}{3},\dfrac{a}{3}\right)$ 处，$A=-\dfrac{2}{3}a$，$B=-\dfrac{a}{3}$，$C=-\dfrac{2}{3}a$，$H=\dfrac{1}{3}a^2$。

从中可以看出，$(0,0)$、$(a,0)$ 和 $(0,a)$ 都不是 $f$ 的极值点。而在 $\left(\dfrac{a}{3},\dfrac{a}{3}\right)$ 点处，当 $a>0$ 时，$f\left(\dfrac{a}{3},\dfrac{a}{3}\right)=\dfrac{a^3}{27}$ 为极大值；当 $a<0$ 时，$f\left(\dfrac{a}{3},\dfrac{a}{3}\right)=\dfrac{a^3}{27}$ 为极小值。

**例 12.6.2 (二阶判别法失效的情形)** @181

讨论 $f(x,y)=x^2-2xy^2+y^4-y^5$ 的极值。

**解** 解方程组

$$\begin{cases}\dfrac{\partial f}{\partial x}=2x-2y^2=0,\\[6pt] \dfrac{\partial f}{\partial y}=-4xy+4y^3-5y^4=0,\end{cases}$$

求得驻点 $(0,0)$。再计算二阶偏导数，

$$\frac{\partial^2f}{\partial x^2}=2,\qquad \frac{\partial^2f}{\partial x\partial y}=-4y,\qquad \frac{\partial^2f}{\partial y^2}=-4x+12y^2-20y^3,$$

在 $(0,0)$ 处有 $AC-B^2=0$，这时候无法用定理判定。

注意到 $f(0,0)=0$，以及

$$f(x,y)=(x-y^2)^2-y^5,$$

那么，在曲线 $x=y^2$（$y>0$）上 $f(x,y)<0$；在曲线 $x=y^2$（$y<0$）上 $f(x,y)>0$，因此 $f(0,0)=0$ 不是极值（见图 12.6.3）。

对于一般的多元函数，可同样得出下面的定理。

**定理 12.6.3 (用二次型判定极值)** @181

设 $n$ 元函数 $f(\boldsymbol{x})$ 在 $\boldsymbol{x}_0=(x_1^0,x_2^0,\cdots,x_n^0)$ 附近具有二阶连续偏导数，且 $\boldsymbol{x}_0$ 为 $f(\boldsymbol{x})$ 的驻点。那么当二次型

$$g(\boldsymbol{\zeta})=\sum_{i,j=1}^{n}f_{x_ix_j}(\boldsymbol{x}_0)\zeta_i\zeta_j$$

正定时，$f(\boldsymbol{x}_0)$ 为极小值；当 $g(\boldsymbol{\zeta})$ 负定时，$f(\boldsymbol{x}_0)$ 为极大值；当 $g(\boldsymbol{\zeta})$ 不定时，$f(\boldsymbol{x}_0)$ 不是极值。

**推论 12.6.1 (二阶行列式判定极值)** @182

记 $a_{ij}=f_{x_ix_j}(\boldsymbol{x}_0)$，并记

$$A_k=\begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1k}\\ a_{21} & a_{22} & \cdots & a_{2k}\\ \vdots & \vdots & & \vdots\\ a_{k1} & a_{k2} & \cdots & a_{kk}\end{pmatrix},$$

它称为 $f$ 的 $k$ 阶 **Hessian 矩阵**。则由代数知识即可得到：若 $\det A_k>0$（$k=1,2,\cdots,n$），则二次型 $g(\boldsymbol{\zeta})$ 是正定的，此时 $f(\boldsymbol{x}_0)$ 为极小值；若 $(-1)^k\det A_k>0$（$k=1,2,\cdots,n$），则二次型 $g(\boldsymbol{\zeta})$ 是负定的，此时 $f(\boldsymbol{x}_0)$ 为极大值。

**例 12.6.3 (指数函数的极值)** @182

设 $f(x_1,x_2,\cdots,x_n)=\mathrm{e}^{-x_1^2-x_2^2-\cdots-x_n^2}$，讨论它的极值。

**解** 显然

$$f_{x_i}(x_1,x_2,\cdots,x_n)=-2x_i\mathrm{e}^{-x_1^2-x_2^2-\cdots-x_n^2},\qquad i=1,2,\cdots,n.$$

令 $f_{x_1}=f_{x_2}=\cdots=f_{x_n}=0$，解得驻点为 $(0,0,\cdots,0)$。再计算二阶偏导数得到

$$f_{x_ix_i}(x_1,x_2,\cdots,x_n)=-2(1-2x_i^2)\mathrm{e}^{-x_1^2-x_2^2-\cdots-x_n^2},\qquad i=1,2,\cdots,n,$$

及

$$f_{x_ix_j}(x_1,x_2,\cdots,x_n)=4x_ix_j\mathrm{e}^{-x_1^2-x_2^2-\cdots-x_n^2},\qquad i,j=1,2,\cdots,n,\ i\neq j.$$

那么

$$f_{x_ix_i}(0,0,\cdots,0)=-2,\quad i=1,2,\cdots,n;\qquad f_{x_ix_j}(0,0,\cdots,0)=0,\quad i,j=1,2,\cdots,n,\ i\neq j.$$

因此 $f$ 的 Hessian 矩阵为

$$A_k=\begin{pmatrix} -2 & 0 & \cdots & 0\\ 0 & -2 & \cdots & 0\\ \vdots & \vdots & & \vdots\\ 0 & 0 & \cdots & -2\end{pmatrix}=-2I_k,$$

其中 $I_k$ 为 $k$ 阶单位矩阵。于是 $(-1)^k\det A_k=2^k>0$（$k=1,2,\cdots,n$），因此 $A_n$ 是负定的。由推论 12.6.1，$f(0,0,\cdots,0)=1$ 为极大值。

#### 二、 函数的最值

前面已经说过，最值问题是求函数在其定义域内某个区域上的最大值和最小值。最值点可能在区域内部（此时必是极值点），也可能在区域的边界上，因此，求函数的最值时，要求出它在区域内部的所有极值以及在区域边界上的最值，再加以比较，从中找出 $f$ 在整个区域上的最值。

**例 12.6.4 (三角形内距离平方和)** @182

在以 $O(0,0)$，$A(1,0)$ 和 $B(0,1)$ 为顶点的三角形所围成的闭区域（见图 12.6.4）上找点，使它们到三个顶点的距离平方和分别为最大和最小，并求出最大值和最小值。

**解** 设 $\triangle ABC$ 上的一点为 $P(x,y)$，那么它到 $O,A,B$ 三点的距离的平方和为

$$z=x^2+y^2+(x-1)^2+y^2+x^2+(y-1)^2=3x^2+3y^2-2x-2y+2.$$

我们先求函数 $z$ 在 $\triangle ABC$ 内部的驻点，解方程组

$$\begin{cases}\dfrac{\partial z}{\partial x}=6x-2=0,\\[6pt] \dfrac{\partial z}{\partial y}=6y-2=0,\end{cases}$$

得到驻点 $\left(\dfrac{1}{3},\dfrac{1}{3}\right)$。由于 $\dfrac{\partial^2z}{\partial x^2}=6$，$\dfrac{\partial^2z}{\partial x\partial y}=0$，$\dfrac{\partial^2z}{\partial y^2}=6$，因此 $H=AC-B^2=36>0$，$A=6>0$，于是 $z\big|_{\left(\frac{1}{3},\frac{1}{3}\right)}=\dfrac{4}{3}$ 是极小值。

再讨论函数 $z$ 在区域边界上的最大值与最小值。

在 $OA$ 边上，$y=0$，因此 $z=3x^2-2x+2$，$0\leqslant x\leqslant1$。这个函数在区间 $[0,1]$ 的端点 $x=1$ 处（即 $A$ 点）达到最大值 $3$，在 $x=\dfrac{1}{3}$ 处达到最小值 $\dfrac{5}{3}$。

在 $OB$ 边上，$x=0$，因此 $z=3y^2-2y+2$，$0\leqslant y\leqslant1$。这个函数在区间 $[0,1]$ 的端点 $y=1$ 处（即 $B$ 点）达到最大值 $3$，在 $y=\dfrac{1}{3}$ 处达到最小值 $\dfrac{5}{3}$。

在 $AB$ 边上，$x+y=1$，故有 $z=6x^2-6x+3$，$0\leqslant x\leqslant1$。这个函数在区间 $[0,1]$ 的端点 $x=0$ 和 $x=1$ 处（即 $A$ 点和 $B$ 点）达到最大值 $3$，在 $x=\dfrac{1}{2}$ 处达到最小值 $\dfrac{3}{2}$。

综上所述，$A$、$B$ 两点到 $\triangle ABC$ 的三个顶点的距离平方和最大，且最大值为 $3$；而 $\left(\dfrac{1}{3},\dfrac{1}{3}\right)$ 点到三个顶点的距离平方和最小，且最小值为 $\dfrac{4}{3}$。

事实上 $\left(\dfrac{1}{3},\dfrac{1}{3}\right)$ 点就是这个三角形的三条中线的交点，即重心。读者可以证明更一般的结论：三角形的重心到它的三个顶点的距离平方和最小。

计算函数在区域边界上的最值有时较为复杂。在实际问题中，往往可以根据问题的性质，判定函数的最值就在区域内部。此时，若偏导数在区域内处处存在，只要比较函数在驻点的值就能得到最值。特别地，如果函数在区域内只有一个驻点，就可以断定，它就是函数的最值点。

**例 12.6.5 (等腰梯形水槽截面)** @183

有一宽为 $24\ \mathrm{cm}$ 的长方形铁板，把它两边折起来，做成一个横截面为等腰梯形的水槽（见图 12.6.5）。问采用怎样的折法，才能使梯形的截面积最大。

**解** 设折起来的边长为 $x\ \mathrm{cm}$，折角为 $\alpha$（如图 12.6.5），那么水槽的横截面的面积为

$$A(x,\alpha)=\frac{1}{2}\big[(24-2x)+(24-2x)+2x\cos\alpha\big]x\sin\alpha=24x\sin\alpha-2x^2\sin\alpha+x^2\sin\alpha\cos\alpha.$$

依题意，其定义域为 $D=\{(x,\alpha)\mid 0\leqslant x\leqslant12,\ 0\leqslant\alpha\leqslant\pi\}$。由于

$$\frac{\partial A}{\partial x}=24\sin\alpha-4x\sin\alpha+2x\sin\alpha\cos\alpha=2\sin\alpha\,(12-2x+x\cos\alpha),$$

$$\frac{\partial A}{\partial\alpha}=24x\cos\alpha-2x^2\cos\alpha+x^2(\cos^2\alpha-\sin^2\alpha)=24x\cos\alpha-2x^2\cos\alpha+x^2(2\cos^2\alpha-1),$$

令 $\dfrac{\partial A}{\partial x}=0$，$\dfrac{\partial A}{\partial\alpha}=0$，得到方程组

$$\begin{cases}2\sin\alpha\,(12-2x+x\cos\alpha)=0,\\ x\big[24\cos\alpha-2x\cos\alpha+x(2\cos^2\alpha-1)\big]=0.\end{cases}$$

我们求 $A(x,\alpha)$ 在区域 $D$ 内部的驻点。这时 $x\neq0$，$\alpha\neq0,\pi$，上面的方程就化为

$$\begin{cases}12-2x+x\cos\alpha=0,\\ 24\cos\alpha-2x\cos\alpha+x(2\cos^2\alpha-1)=0.\end{cases}$$

解此方程组得 $x=8$，$\alpha=\dfrac{\pi}{3}$，即 $A(x,\alpha)$ 在 $D$ 内的驻点为 $\left(8,\dfrac{\pi}{3}\right)$。

由实际背景，截面面积的最大值一定存在，且不在边界达到。现在面积函数 $A(x,\alpha)$ 在 $D$ 内只有一个驻点 $\left(8,\dfrac{\pi}{3}\right)$，因此它必为最大值点。这样，立即得到截面面积的最大值为

$$A\left(8,\frac{\pi}{3}\right)=48\sqrt{3}\ \mathrm{cm}^2.$$

**例 12.6.6 (用极值证明不等式)** @184

证明：

$$xy\leqslant x\ln x-x+\mathrm{e}^y,\qquad x\geqslant1,\ y\geqslant0.$$

**证** 设 $D=\{(x,y)\mid 1\leqslant x<+\infty,\ 0\leqslant y<+\infty\}$，定义 $f(x,y)=x\ln x-x+\mathrm{e}^y-xy$，$(x,y)\in D$。

对于每个 $x_0\geqslant1$，由于在半直线 $x=x_0$（$y\geqslant0$）上，$f(x,y)$ 满足

$$\frac{\partial f}{\partial y}(x_0,y)=\mathrm{e}^y-x_0<0,\quad 0\leqslant y<\ln x_0;\qquad \frac{\partial f}{\partial y}(x_0,y)=\mathrm{e}^y-x_0>0,\quad \ln x_0<y<+\infty,$$

因此在半直线 $x=x_0$（$y\geqslant0$）上，$f(x_0,y)$ 在 $y_0=\ln x_0$ 达到最小值。由于在曲线 $y=\ln x$（$x\geqslant1$）上 $f(x,y)$ 满足

$$f(x,\ln x)=x\ln x-x+\mathrm{e}^{\ln x}-x\ln x=0,$$

因此在区域 $D$ 上总成立 $f(x,y)\geqslant0$，即

$$xy\leqslant x\ln x-x+\mathrm{e}^y,\qquad x\geqslant1,\ y\geqslant0,$$

且等号仅在曲线 $y=\ln x$（$x\geqslant1$）上成立。

#### 三、 最小二乘法

**注 (最小二乘法与拟合直线)** @185

先看一个实际例子。通过观察知道，红铃虫的产卵数与温度有关，下面是一组实验观察值（表 12.6.1）：温度为 $21,23,25,27,29,32,35$ 时，产卵数依次为 $7,11,21,24,66,105,325$。将这批数据在直角坐标上描成点，就是图 12.6.6，这种图形称为**散点图**。

看起来两者呈指数关系，因此可设产卵数 $z$ 与温度 $x$ 的关系为

$$z=\beta\mathrm{e}^{\alpha x}.$$

我们的目标是具体确定常数 $\alpha,\beta$。对上式两边取对数，令 $y=\ln z$，$a=\alpha$，$b=\ln\beta$，则原式变成了线性关系

$$y=ax+b,$$

而原来的表 12.6.1 变为表 12.6.2，散点图 12.6.6 变为图 12.6.7。表 12.6.2 中的数据为：$x=21,23,25,27,29,32,35$ 时，$y=\ln z$ 依次为 $1.945\,910$，$2.397\,895$，$3.044\,522$，$3.178\,054$，$4.189\,655$，$4.653\,960$，$5.783\,825$。

于是，问题化为找一直线 $y=ax+b$（即找 $a,b$），使得表 12.6.2 中的数据基本满足这个函数关系。这个问题的一般提法是：已知一组大致满足线性关系的实验数据 $(x_i,y_i)$（$i=1,2,\cdots,n$），要确定直线 $y=ax+b$，使得所有观测值 $y_i$ 与函数值 $ax_i+b$ 之差的平方和

$$Q=\sum_{i=1}^{n}(y_i-ax_i-b)^2$$

最小。这种方法叫做**最小二乘法**。将 $y=ax+b$ 视为变量 $y$ 与 $x$ 之间的近似函数关系，称为这组数据在最小二乘意义下的**拟合曲线**（实践中常称为经验公式）。

确定常数 $a,b$ 用的方法就是二元函数求极值的方法。显然 $Q$ 是 $a,b$ 的函数，令

$$\frac{\partial Q}{\partial a}=-2\sum_{i=1}^{n}(y_i-ax_i-b)x_i=2a\sum_{i=1}^{n}x_i^2-2\sum_{i=1}^{n}x_iy_i+2b\sum_{i=1}^{n}x_i=0,$$

$$\frac{\partial Q}{\partial b}=-2\sum_{i=1}^{n}(y_i-ax_i-b)=2a\sum_{i=1}^{n}x_i-2\sum_{i=1}^{n}y_i+2nb=0,$$

就得到线性方程组

$$\begin{pmatrix}\displaystyle\sum_{i=1}^{n}x_i^2 & \displaystyle\sum_{i=1}^{n}x_i\\[10pt] \displaystyle\sum_{i=1}^{n}x_i & n\end{pmatrix}\begin{pmatrix}a\\ b\end{pmatrix}=\begin{pmatrix}\displaystyle\sum_{i=1}^{n}x_iy_i\\[10pt] \displaystyle\sum_{i=1}^{n}y_i\end{pmatrix}.$$

解这个方程组，得到

$$a=\frac{n\displaystyle\sum_{i=1}^{n}x_iy_i-\sum_{i=1}^{n}x_i\sum_{i=1}^{n}y_i}{n\displaystyle\sum_{i=1}^{n}x_i^2-\Big(\sum_{i=1}^{n}x_i\Big)^2},\qquad b=\frac{\displaystyle\sum_{i=1}^{n}x_i^2\sum_{i=1}^{n}y_i-\sum_{i=1}^{n}x_i\sum_{i=1}^{n}x_iy_i}{n\displaystyle\sum_{i=1}^{n}x_i^2-\Big(\sum_{i=1}^{n}x_i\Big)^2}.$$

由问题的实际情况知，$Q$ 在这个 $(a,b)$ 点取最小值。

现在解决本段开始时提出的问题。由表 12.6.2 的数据计算得

$$\sum_{i=1}^{7}x_i=192,\quad \sum_{i=1}^{7}x_i^2=5\,414,\quad \sum_{i=1}^{7}x_iy_i=730.796\,8,\quad \sum_{i=1}^{7}y_i=25.193\,82,$$

从而

$$a=0.269\,211,\qquad b=-3.784\,956,\qquad \mathrm{e}^b=0.022\,710.$$

所以表 12.6.2 的拟合直线方程为

$$y=0.269\,211x-3.784\,956,$$

于是，红铃虫的产卵数与温度的关系为

$$z=0.022\,71\,\mathrm{e}^{0.269\,211x},$$

相应的拟合曲线见图 12.6.8 和图 12.6.9。

最小二乘法广泛用于实际生活中，物理学、化学、生物学、医学、经济学、商业统计等方面都要用到它来确定经验公式。在数学上，数理统计中的回归分析方法就要用到这个工具。

#### 四、 「牧童」经济模型

**注 (公共资源的悲剧)** @187

这个模型是制度经济学家非常熟悉的。它说明了，如果一种资源没有适当的管理，就会导致对这种资源的过度使用。

假设一个牧场有 $n$ 个牧民，他们共同拥有一片草地，并且每个牧民都有在草地上放牧的自由。每年春天，他们都要决定养多少只羊。我们记 $x_i$ 为第 $i$ 个牧民饲养的羊数，那么 $x_i\in[0,+\infty)$（$i=1,2,\cdots,n$）。设 $V$ 表示每只羊的平均价值，显然我们可以将 $V$ 看作总羊数

$$X=\sum_{i=1}^{n}x_i$$

的函数，即 $V=V(X)$。因为一只羊至少需要一定数量的草才不至于饿死，所以这片草地上所能饲养羊的数目是有限的。设 $X_{\max}$ 为这个最大数目，显然，当 $X<X_{\max}$ 时，$V(X)>0$；而当 $X\geqslant X_{\max}$ 时，可以认为 $V(X)=0$。注意到随着羊的总数的不断增加，羊的价值就会不断下降，并且总数增加得越快，价值也下降得越快，因此在这个模型里可以假定

$$\frac{\mathrm{d}V}{\mathrm{d}X}<0,\qquad \frac{\mathrm{d}^2V}{\mathrm{d}X^2}<0,$$

其变化趋势如图 12.6.10 所示。

在这个模型里，我们认为每个牧民都会根据自己的意愿选择饲养的数目以最大化自己的利润。假设购买一只羊羔的价值为 $c$，那么第 $i$ 个牧民将得到的利润为

$$P_i(x_1,x_2,\cdots,x_n)=x_iV(X)-x_ic=x_iV\Big(\sum_{j=1}^{n}x_j\Big)-x_ic,\qquad i=1,2,\cdots,n.$$

于是他要取得最大利润，羊的数目必须满足下面的一阶最优化条件

$$\frac{\partial P_i}{\partial x_i}=V(X)+x_iV'(X)-c=0,\qquad i=1,2,\cdots,n.\qquad(\ast)$$

即每个牧民取得最大利润的羊的数目（最优饲养量）$x_i$（$i=1,2,\cdots,n$）必是这个方程组的解，称之为**最优解**。这个方程说明：最优解满足边际收益等于边际成本。另一方面也说明了，增加一只羊有正负两方面的效应，正的效应是这只羊本身的价值 $V(X)$，负的效应是这只羊的增加使在它之前已有的羊的价值减少（因为 $x_iV'(X)<0$）。

从一阶最优化条件还可以看出，第 $i$ 个牧民饲养的最优饲养量 $x_i$ 是受其他牧民的饲养数目影响的，这也符合实际情况，因此可以认为这样的 $x_i$ 是 $x_j$（$j=1,2,\cdots,n$，$j\neq i$）的函数，即

$$x_i=x_i(x_1,\cdots,x_{i-1},x_{i+1},\cdots,x_n),$$

通常也称它为**反应函数**。那么在一阶最优化条件中对 $x_j$（$j\neq i$）求导得

$$V'(X)\Big(\frac{\partial x_i}{\partial x_j}+1\Big)+V'(X)\frac{\partial x_i}{\partial x_j}+x_iV''(X)\Big(\frac{\partial x_i}{\partial x_j}+1\Big)=0,$$

因此

$$\frac{\partial x_i}{\partial x_j}=-\frac{V'(X)+x_iV''(X)}{2V'(X)+x_iV''(X)}<0.$$

这说明了第 $i$ 个牧民的最优饲养量 $x_i$ 是随其他牧民饲养的数目的增加而减少。

解方程组 $(\ast)$ 就得到每个牧民的最优饲养量 $x_i^*$，$i=1,2,\cdots,n$。以上计算都是关于 $x_i$ 来考虑的，也就是说，这样得到的最优饲养量 $x_i^*$ 是在以下情况下得到的：每个牧民在决定增加饲养量时尽管考虑了对现有羊的价值的负效应，但他考虑的只是对自己的羊的影响，而不是对所有羊的影响。因此这样得到的个人最优饲养量的总和

$$X^*=\sum_{i=1}^{n}x_i^*$$

并不一定是整个牧场的总体最优饲养量。事实上，整个牧场获取的最大利润是以下函数

$$XV(X)-Xc$$

的最大值，它的一阶最优化条件为

$$V(X)+XV'(X)-c=0.$$

设 $X^{**}$ 为使整个牧场获取最大利润所饲养的羊的数目，即整个牧场的最优饲养量，那么

$$V(X^{**})+X^{**}V'(X^{**})-c=0.$$

将 $(\ast)$ 中的 $n$ 个式子相加，得到

$$V(X^*)+\frac{X^*}{n}V'(X^*)-c=0.$$

以上两个式子相比较，利用 $V(X)$ 和 $V'(X)$ 的单调减少性质就得到

$$X^*>X^{**},$$

即个人最优饲养量的总和大于整个牧场的最优饲养量。它说明了在没有管理的情况下公有草地有可能被过度使用。这就是没有管理的公共资源的悲剧（Tragedy of Commons）。

公共资源的过度使用常常会导致严重的后果。「牧童」经济典出于中世纪时英格兰的一段历史：当时是畜牧业鼎盛时期，到处是茂盛的草场和成群的牛羊，这时当局公布了一条法令「公共牧地为一般公众自由使用」。法令公布之后，牧场上的饲养量大增。道理很简单，牧场是公共地，放牧的收益却归牧民所有，于是牧民为了获得更多的收益，无限制地扩大其放牧的牛羊数，结果不仅青草被一扫而光，连草根也被啃得一干二净，这样一来，牧场成了荒漠。

「牧童」经济模型仍有其现实意义。海洋鱼类的过度捕捞，森林的乱砍滥伐，大气污染等问题，都是这个模型的例子。

#### 习题（p189–190）

**习题 1** @189

讨论下列函数的极值：

(1) $f(x,y)=x^{4}+2y^{4}-2x^{2}-12y^{2}+6$；

(2) $f(x,y)=x^{4}+y^{4}-x^{2}-2xy-y^{2}$；

(3) $f(x,y,z)=x^{2}+y^{2}-z^{2}$；

(4) $f(x,y)=(y-x^{2})(y-x^{4})$；

(5) $f(x,y)=xy+\dfrac{a^{3}}{x}+\dfrac{b^{3}}{y}$，其中常数 $a>0,b>0$；

(6) $f(x,y,z)=x+\dfrac{y}{x}+\dfrac{z}{y}+\dfrac{2}{z}\quad (x,y,z>0)$。

**习题 2** @189

设 $f(x,y,z)=x^{2}+3y^{2}+2z^{2}-2xy+2xz$，证明：函数 $f$ 的最小值为 $0$。

**习题 3** @189

证明：函数 $f(x,y)=(1+e^{y})\cos x-ye^{y}$ 有无穷多个极大值点，但无极小值点。

**习题 4** @189

求函数 $f(x,y)=\sin x+\sin y-\sin(x+y)$ 在闭区域$$D=\{(x,y)\mid x\geqslant 0,y\geqslant 0,x+y\leqslant 2\pi\}$$上的最大值与最小值。

**习题 5** @189

在 $[0,1]$ 上用怎样的直线 $\xi=ax+b$ 来代替曲线 $y=x^{2}$，才能使它在平方误差的积分$$J(a,b)=\int_{0}^{1}(y-\xi)^{2}\,\mathrm{d}x$$极小意义下的最佳近似。

**习题 6** @189

在半径为 $R$ 的圆上，求内接三角形的面积最大者。

**习题 7** @190

要做一圆柱形帐篷，并给它加一个圆锥形的顶。问：在体积为定值时，圆柱的半径 $R$、高 $H$ 及圆锥的高 $h$ 满足什么关系时，所用的布料最省？

**习题 8** @190

求由方程 $x^{2}+2xy+2y^{2}=1$ 所确定的隐函数 $y=y(x)$ 的极值。

**习题 9** @190

求由方程 $2x^{2}+2y^{2}+z^{2}+8yz-z+8=0$ 所确定的隐函数 $z=z(x,y)$ 的极值。

**习题 10** @190

在 $Oxy$ 平面上求一点，使它到三直线 $x=0$，$y=0$ 和 $x+2y-16=0$ 的距离的平方和最小。

**习题 11** @190

证明：圆的所有外切三角形中，以正三角形的面积为最小。

**习题 12** @190

证明：圆的所有内接 $n$ 边形中，以正 $n$ 边形的面积为最大。

**习题 13** @190

证明：当 $0<x<1,0<y<+\infty$ 时，成立不等式$$yx^{y}(1-x)<e^{-1}.$$

**习题 14** @190

某养殖场饲养两种鱼，若甲种鱼放养 $x$（万尾），乙种鱼放养 $y$（万尾），收获时两种鱼的收获量分别为$$(3-\alpha x-\beta y)x\quad\text{和}\quad(4-\beta x-2\alpha y)y\quad(\alpha>\beta>0).$$求使产鱼总量最大的放养数。

### 12.7 条件极值问题与 Lagrange 乘数法（p191–202）

**注 (条件极值问题的提法)** @191

在考虑函数的极值或最值问题时，经常需要对函数的自变量附加一定的条件。例如，求原点到直线

$$\begin{cases}x+y+z=1,\\ x+2y+3z=6\end{cases}$$

的距离，就是在限制条件 $x+y+z=1$ 和 $x+2y+3z=6$ 的情况下，计算函数 $f(x,y,z)=\sqrt{x^2+y^2+z^2}$ 的最小值。这就是所谓的**条件极值问题**。

以三元函数为例，条件极值问题的提法是：求目标函数

$$f(x,y,z)$$

在约束条件

$$\begin{cases}G(x,y,z)=0,\\ H(x,y,z)=0\end{cases}$$

下的极值。

在本节中假定 $f,G,H$ 具有连续偏导数，且 Jacobi 矩阵

$$J=\begin{pmatrix}G_x&G_y&G_z\\ H_x&H_y&H_z\end{pmatrix}$$

在满足约束条件的点处是满秩的，即 $\operatorname{rank}J=2$。

**注 (必要条件与 Lagrange 乘数法)** @191

先考虑取到条件极值的必要条件。上述约束条件实际上是空间曲线的方程。设曲线上一点 $(x_0,y_0,z_0)$ 为条件极值点，由于在该点 $\operatorname{rank}J=2$，不妨假设在 $(x_0,y_0,z_0)$ 点 $\dfrac{\partial(G,H)}{\partial(y,z)}\neq0$，则由隐函数存在定理，在 $(x_0,y_0,z_0)$ 附近由该方程可以惟一确定

$$y=y(x),\qquad z=z(x),\qquad x\in O(x_0,\rho)\quad(y_0=y(x_0),\ z_0=z(x_0)),$$

它是这个曲线方程的参数形式。

将它们代入目标函数，原问题就转化为函数

$$\Phi(x)=f(x,y(x),z(x)),\qquad x\in O(x_0,\rho)$$

的无条件极值问题，$x_0$ 是函数 $\Phi(x)$ 的极值点，因此 $\Phi'(x_0)=0$，即

$$f_x(x_0,y_0,z_0)+f_y(x_0,y_0,z_0)\frac{\mathrm{d}y}{\mathrm{d}x}+f_z(x_0,y_0,z_0)\frac{\mathrm{d}z}{\mathrm{d}x}=0.$$

这说明向量

$$\operatorname{grad}f(x_0,y_0,z_0)=f_x(x_0,y_0,z_0)\boldsymbol{i}+f_y(x_0,y_0,z_0)\boldsymbol{j}+f_z(x_0,y_0,z_0)\boldsymbol{k}$$

与向量 $\boldsymbol{\tau}=\left(1,\dfrac{\mathrm{d}y}{\mathrm{d}x},\dfrac{\mathrm{d}z}{\mathrm{d}x}\right)$ 正交，即与曲线在 $(x_0,y_0,z_0)$ 点的切向量正交，因此 $\operatorname{grad}f(x_0,y_0,z_0)$ 可看作是曲线在 $(x_0,y_0,z_0)$ 点处的法平面上的向量。由定理 12.5.1，这个法平面是由 $\operatorname{grad}G(x_0,y_0,z_0)$ 与 $\operatorname{grad}H(x_0,y_0,z_0)$ 张成的，因此 $\operatorname{grad}f(x_0,y_0,z_0)$ 可以由 $\operatorname{grad}G(x_0,y_0,z_0)$ 和 $\operatorname{grad}H(x_0,y_0,z_0)$ 线性表出，或者说，存在常数 $\lambda_0,\mu_0$，使得

$$\operatorname{grad}f(x_0,y_0,z_0)=\lambda_0\operatorname{grad}G(x_0,y_0,z_0)+\mu_0\operatorname{grad}H(x_0,y_0,z_0),$$

这就是点 $(x_0,y_0,z_0)$ 为条件极值点的必要条件。

将这个方程按分量写开就是

$$\begin{cases}f_x(x_0,y_0,z_0)-\lambda_0G_x(x_0,y_0,z_0)-\mu_0H_x(x_0,y_0,z_0)=0,\\ f_y(x_0,y_0,z_0)-\lambda_0G_y(x_0,y_0,z_0)-\mu_0H_y(x_0,y_0,z_0)=0,\\ f_z(x_0,y_0,z_0)-\lambda_0G_z(x_0,y_0,z_0)-\mu_0H_z(x_0,y_0,z_0)=0.\end{cases}$$

于是，如果我们构造 **Lagrange 函数**

$$L(x,y,z,\lambda,\mu)=f(x,y,z)-\lambda G(x,y,z)-\mu H(x,y,z)$$

（$\lambda,\mu$ 称为 **Lagrange 乘数**），则条件极值点就在方程组

$$\begin{cases}L_x=f_x-\lambda G_x-\mu H_x=0,\\ L_y=f_y-\lambda G_y-\mu H_y=0,\\ L_z=f_z-\lambda G_z-\mu H_z=0,\\ G=0,\\ H=0\end{cases}$$

的所有解 $(x_0,y_0,z_0,\lambda_0,\mu_0)$ 所对应的点 $(x_0,y_0,z_0)$ 中。用这种方法来求可能的条件极值点的方法，称为 **Lagrange 乘数法**。

**例 (原点到直线的距离)** @192

用 Lagrange 乘数法解决本节开始提出的问题，即求函数

$$F(x,y,z)=x^2+y^2+z^2$$

在约束条件

$$\begin{cases}x+y+z=1,\\ x+2y+3z=6\end{cases}$$

下的最小值（最小值的平方根就是距离）。为此，作 Lagrange 函数

$$L(x,y,z,\lambda,\mu)=x^2+y^2+z^2-\lambda(x+y+z-1)-\mu(x+2y+3z-6),$$

在方程组

$$\begin{cases}L_x=2x-\lambda-\mu=0,\\ L_y=2y-\lambda-2\mu=0,\\ L_z=2z-\lambda-3\mu=0,\\ x+y+z-1=0,\\ x+2y+3z-6=0\end{cases}$$

中，把方程组中的第一、第二和第三式相加，再利用第四式得

$$3\lambda+6\mu=2.$$

把第一式、第二式的两倍和第三式的三倍相加，再利用第五式得

$$6\lambda+14\mu=12.$$

从以上两个方程解得

$$\lambda=-\frac{22}{3},\qquad \mu=4,$$

由此可得唯一的可能极值点 $x=-\dfrac{5}{3}$，$y=\dfrac{1}{3}$，$z=\dfrac{7}{3}$。

由于点到直线的距离，即这个问题的最小值必定存在，因此这个唯一的可能极值点 $\left(-\dfrac{5}{3},\dfrac{1}{3},\dfrac{7}{3}\right)$ 必是最小值点，也就是说，原点到直线

$$\begin{cases}x+y+z=1,\\ x+2y+3z=6\end{cases}$$

的距离为

$$\sqrt{F\left(-\frac{5}{3},\frac{1}{3},\frac{7}{3}\right)}=\sqrt{\frac{25}{3}}=\frac{5}{\sqrt{3}}.$$

**定理 12.7.1 (条件极值的必要条件)** @193

一般地，考虑目标函数 $f(x_1,x_2,\cdots,x_n)$ 在 $m$ 个约束条件

$$g_i(x_1,x_2,\cdots,x_n)=0\qquad(i=1,2,\cdots,m;\ m<n)$$

下的极值，这里 $f,g_i\ (i=1,2,\cdots,m)$ 具有连续偏导数，且 Jacobi 矩阵

$$J=\begin{pmatrix}\dfrac{\partial g_1}{\partial x_1}&\dfrac{\partial g_1}{\partial x_2}&\cdots&\dfrac{\partial g_1}{\partial x_n}\\[3mm] \dfrac{\partial g_2}{\partial x_1}&\dfrac{\partial g_2}{\partial x_2}&\cdots&\dfrac{\partial g_2}{\partial x_n}\\[3mm] \vdots&\vdots&&\vdots\\[2mm] \dfrac{\partial g_m}{\partial x_1}&\dfrac{\partial g_m}{\partial x_2}&\cdots&\dfrac{\partial g_m}{\partial x_n}\end{pmatrix}$$

在满足约束条件的点处是满秩的，即 $\operatorname{rank}J=m$。

若点 $\boldsymbol{x}_0=(x_1^0,x_2^0,\cdots,x_n^0)$ 为函数 $f(\boldsymbol{x})$ 满足约束条件的条件极值点，则必存在 $m$ 个常数 $\lambda_1,\lambda_2,\cdots,\lambda_m$，使得在 $\boldsymbol{x}_0$ 点成立

$$\operatorname{grad}f=\lambda_1\operatorname{grad}g_1+\lambda_2\operatorname{grad}g_2+\cdots+\lambda_m\operatorname{grad}g_m.$$

**注 (一般情形的 Lagrange 函数与方程组)** @193

于是可以将 Lagrange 乘数法推广到一般情形。同样地构造 Lagrange 函数

$$L(x_1,x_2,\cdots,x_n,\lambda_1,\lambda_2,\cdots,\lambda_m)=f(x_1,x_2,\cdots,x_n)-\sum_{i=1}^{m}\lambda_i g_i(x_1,x_2,\cdots,x_n),$$

那么条件极值点就在方程组

$$\begin{cases}\dfrac{\partial L}{\partial x_k}=\dfrac{\partial f}{\partial x_k}-\sum_{i=1}^{m}\lambda_i\dfrac{\partial g_i}{\partial x_k}=0,&\quad(k=1,2,\cdots,n;\ l=1,2,\cdots,m)\\[3mm] g_l=0&\end{cases}\tag{*}$$

的所有解 $(x_1,x_2,\cdots,x_n,\lambda_1,\lambda_2,\cdots,\lambda_m)$ 所对应的点 $(x_1,x_2,\cdots,x_n)$ 中。

**定理 12.7.2 (条件极值的充分条件)** @194

判断如上所得的点是否为极值点有以下的一个充分条件，我们不加证明地给出。

设点 $\boldsymbol{x}_0=(x_1^0,x_2^0,\cdots,x_n^0)$ 及 $m$ 个常数 $\lambda_1,\lambda_2,\cdots,\lambda_m$ 满足方程组 $(*)$，则当方阵

$$\left(\frac{\partial^2 L}{\partial x_k\partial x_l}(\boldsymbol{x}_0,\lambda_1,\lambda_2,\cdots,\lambda_m)\right)_{n\times n}$$

为正定（负定）矩阵时，$\boldsymbol{x}_0$ 为满足约束条件的条件极小（大）值点，因此 $f(\boldsymbol{x}_0)$ 为满足约束条件的条件极小（大）值。

**反例 (方阵不定不能断定不是极值)** @194

注意，当这个定理中的方阵为不定时，并不能说明 $f(\boldsymbol{x}_0)$ 不是极值。例如，在求函数 $f(x,y,z)=x^2+y^2-z^2$ 在约束条件 $z=0$ 下的极值时，构造 Lagrange 函数 $L(x,y,z)=x^2+y^2-z^2-\lambda z$，并解方程组

$$\begin{cases}L_x=2x=0,\\ L_y=2y=0,\\ L_z=-2z-\lambda=0,\\ z=0\end{cases}$$

得 $x=y=z=\lambda=0$。而在 $(0,0,0)$ 点，方阵

$$\begin{pmatrix}L_{xx}&L_{xy}&L_{xz}\\ L_{yx}&L_{yy}&L_{yz}\\ L_{zx}&L_{zy}&L_{zz}\end{pmatrix}=\begin{pmatrix}2&0&0\\ 0&2&0\\ 0&0&-2\end{pmatrix}$$

是不定的。但在约束条件 $z=0$ 下，$f(x,y,z)=x^2+y^2\geqslant f(0,0,0)=0$，即 $f(0,0,0)$ 是条件极小值。

在实际问题中往往遇到的是求最值问题，这时可以根据问题本身的性质判定最值的存在性（如前面的例子）。这样的话，只要把用 Lagrange 乘数法所解得的点的函数值加以比较，最大的（最小的）就是所考虑问题的最大值（最小值）。

**例 12.7.1 (无盖水箱的最省用料)** @194

要制造一个容积为 $a\ \mathrm{m}^3$ 的无盖长方形水箱，问这个水箱的长、宽、高为多少米时，用料最省？

**解** 设水箱的长为 $x$、宽为 $y$、高为 $z$（单位：$\mathrm{m}$），那么问题就变成在水箱容积

$$xyz=a$$

的约束条件下，求水箱的表面积

$$S(x,y,z)=xy+2xz+2yz$$

的最小值。

作 Lagrange 函数

$$L(x,y,z,\lambda)=xy+2xz+2yz-\lambda(xyz-a),$$

从方程组

$$\begin{cases}L_x=y+2z-\lambda yz=0,\\ L_y=x+2z-\lambda xz=0,\\ L_z=2x+2y-\lambda xy=0,\\ xyz-a=0\end{cases}$$

得到唯一解

$$x=\sqrt[3]{2a},\qquad y=\sqrt[3]{2a},\qquad z=\frac{\sqrt[3]{2a}}{2}.$$

由于问题的最小值必定存在，因此它就是最小值点。也就是说，当水箱的底为边长是 $\sqrt[3]{2a}\ \mathrm{m}$ 的正方形，高为 $\sqrt[3]{2a}/2\ \mathrm{m}$ 时，用料最省。

**例 12.7.2 (截口椭圆的面积)** @195

求平面 $x+y+z=0$ 与椭球面 $x^2+y^2+4z^2=1$ 相交而成的椭圆的面积（见图 12.7.1）。

**解** 椭圆的面积为 $\pi ab$，其中 $a,b$ 分别为椭圆的两个半轴，因为椭圆的中心在原点，所以 $a,b$ 分别是椭圆上的点到原点的最大距离与最小距离。

于是，可以将问题表述为求

$$f(x,y,z)=x^2+y^2+z^2$$

在约束条件

$$\begin{cases}x+y+z=0,\\ x^2+y^2+4z^2=1\end{cases}$$

下的最大值与最小值。

作 Lagrange 函数

$$L(x,y,z,\lambda,\mu)=x^2+y^2+z^2-\lambda(x+y+z)-\mu(x^2+y^2+4z^2-1),$$

得到相应的方程组

$$\begin{cases}L_x=2(1-\mu)x-\lambda=0,\\ L_y=2(1-\mu)y-\lambda=0,\\ L_z=2(1-4\mu)z-\lambda=0,\\ x+y+z=0,\\ x^2+y^2+4z^2-1=0.\end{cases}$$

**解法一** 将以上方程组中的第一式乘以 $1-4\mu$，第二式乘以 $1-4\mu$，第三式乘以 $1-\mu$ 后相加，得到

$$3\lambda(1-3\mu)=0,$$

因此 $\lambda=0$ 或 $1-3\mu=0$。

分两种情况讨论：

（1）当 $\lambda=0$ 时，将以上方程组中的前三个式子相加得

$$6\mu z=0.$$

但此时 $\mu\neq0$（否则从 $\lambda=0,\mu=0$ 得到 $x=y=z=0$，这不是椭圆上的点），因此 $z=0$。代入方程组 $x+y+z=0$，$x^2+y^2+4z^2-1=0$ 就得到 $(x,y,z)$ 的两组解

$$\left(\frac{1}{\sqrt{2}},-\frac{1}{\sqrt{2}},0\right)\quad\text{与}\quad\left(-\frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}},0\right),$$

$f$ 在这两个点的值都是 $1$。

（2）当 $1-3\mu=0$ 时，从方程组中的前三个式子得到

$$x=\frac{3}{4}\lambda,\qquad y=\frac{3}{4}\lambda,\qquad z=-\frac{3}{2}\lambda.$$

代入 $x^2+y^2+4z^2-1=0$ 得到 $\lambda=\pm\dfrac{2\sqrt{2}}{9}$。它对应 $(x,y,z)$ 的两组解为

$$\left(\frac{\sqrt{2}}{6},\frac{\sqrt{2}}{6},-\frac{\sqrt{2}}{3}\right)\quad\text{和}\quad\left(-\frac{\sqrt{2}}{6},-\frac{\sqrt{2}}{6},\frac{\sqrt{2}}{3}\right),$$

$f$ 在这两个点的值都是 $\dfrac{1}{3}$。

由于椭圆的长轴与短轴必存在，因此 $f$ 在椭圆

$$\begin{cases}x+y+z=0,\\ x^2+y^2+4z^2=1\end{cases}$$

上的最大值与最小值必存在，于是立即得到该椭圆的半长轴为 $1$，半短轴为 $\dfrac{1}{\sqrt{3}}$，面积为 $\dfrac{\pi}{\sqrt{3}}$。

**解法二** 将以上方程组中的第一式乘以 $x$，第二式乘以 $y$，第三式乘以 $z$ 后相加，再利用 $x+y+z=0$ 和 $x^2+y^2+4z^2=1$ 得到

$$f(x,y,z)=x^2+y^2+z^2=\mu.$$

这说明椭圆的半长轴与半短轴的平方包含在方程组关于 $\mu$ 的解中，所以问题转化为求 $\mu$ 的值。

如解法一得到 $3\lambda(1-3\mu)=0$，也分两种情况：

（1）当 $1-3\mu=0$ 时，得 $\mu=\dfrac{1}{3}$。

（2）当 $\lambda=0$ 时，原方程组就是

$$\begin{cases}(1-\mu)x=0,\\ (1-\mu)y=0,\\ (1-4\mu)z=0,\\ x+y+z=0,\\ x^2+y^2+4z^2-1=0.\end{cases}$$

此时 $\mu=1$（否则从以上方程组的第一、第二和第四式得到 $x=y=z=0$，这不是椭圆上的点）。

于是同样得到，该椭圆的半长轴为 $1$，半短轴为 $\dfrac{1}{\sqrt{3}}$，面积为 $\dfrac{\pi}{\sqrt{3}}$。

许多实际问题并不需要完全解出方程组来求得最值，解法二是一种常用的方法，可以使解决问题的方法与计算简化。

**例 12.7.3 (二次型在闭圆盘上的最值)** @196

求函数 $f(x,y)=ax^2+2bxy+cy^2\ (b^2-ac<0;\ a,b,c>0)$ 在闭区域 $D=\{(x,y)\mid x^2+y^2\leqslant1\}$ 上的最大值和最小值。

**解** 首先考察函数 $f$ 在 $D$ 的内部 $\{(x,y)\mid x^2+y^2<1\}$ 的极值，这是无条件极值问题。为此解线性方程组

$$\begin{cases}f_x=2ax+2by=0,\\ f_y=2bx+2cy=0.\end{cases}$$

由假设 $b^2-ac<0$ 知道方程组的系数行列式不等于零，因此只有零解 $x=0$，$y=0$，即 $(0,0)$ 点是驻点。易计算在 $(0,0)$ 点

$$f_{xx}(0,0)=2a,\qquad f_{xy}(0,0)=2b,\qquad f_{yy}(0,0)=2c,$$

因此 $f_{xx}(0,0)f_{yy}(0,0)-f_{xy}^2(0,0)=4(ac-b^2)>0$。而 $f_{xx}>0$，所以 $(0,0)$ 点是函数 $f$ 的极小值点，极小值为 $f(0,0)=0$。

再考察函数 $f$ 在 $D$ 的边界 $\{(x,y)\mid x^2+y^2=1\}$ 上的极值，这是条件极值问题。为此作 Lagrange 函数

$$L(x,y,\lambda)=ax^2+2bxy+cy^2-\lambda(x^2+y^2-1),$$

并得方程组

$$\begin{cases}(a-\lambda)x+by=0,\\ bx+(c-\lambda)y=0,\\ x^2+y^2-1=0.\end{cases}$$

将方程组中的第一式乘以 $x$，第二式乘以 $y$ 后相加，再用第三式代入就得到

$$f(x,y)=ax^2+2bxy+cy^2=\lambda(x^2+y^2)=\lambda,$$

这说明 $f(x,y)$ 在 $\{(x,y)\mid x^2+y^2=1\}$ 上的极大值与极小值包含在方程组关于 $\lambda$ 的解中。下面来求 $\lambda$ 的值。

由联立方程组中的 $x^2+y^2-1=0$，可知二元一次方程组

$$\begin{cases}(a-\lambda)x+by=0,\\ bx+(c-\lambda)y=0\end{cases}$$

有非零解，因此系数行列式等于零，即

$$\lambda^2-(a+c)\lambda+ac-b^2=0.$$

解这个关于 $\lambda$ 的方程，得到

$$\lambda=\frac{1}{2}\left[(a+c)\pm\sqrt{(a+c)^2-4(ac-b^2)}\right]$$

（注意根号中 $(a+c)^2-4(ac-b^2)=(a-c)^2+4b^2>0$）。

由于连续函数 $f$ 在紧集 $\{(x,y)\mid x^2+y^2=1\}$ 上必可取到最大值与最小值，因此 $f$ 在 $D$ 的边界上的最大值为

$$\lambda_1=\frac{1}{2}\left[(a+c)+\sqrt{(a+c)^2-4(ac-b^2)}\right];$$

最小值为

$$\lambda_2=\frac{1}{2}\left[(a+c)-\sqrt{(a+c)^2-4(ac-b^2)}\right].$$

再与 $f$ 在 $D$ 内部的极值 $f(0,0)=0$ 比较，就得到 $f$ 在 $D$ 上的最大值为

$$\max\{\lambda_1,0\}=\frac{1}{2}\left[(a+c)+\sqrt{(a+c)^2-4(ac-b^2)}\right];$$

最小值为

$$\min\{\lambda_2,0\}=0.$$

**例 12.7.4 (加权几何平均的最大值)** @198

设 $a>0$，$a_i>0\ (i=1,2,\cdots,n)$。求 $n$ 元函数

$$f(x_1,x_2,\cdots,x_n)=x_1^{a_1}x_2^{a_2}\cdots x_n^{a_n}$$

在约束条件 $x_1+x_2+\cdots+x_n=a\ (x_i>0,\ i=1,2,\cdots,n)$ 下的最大值。

**解** 作辅助函数

$$g(x_1,x_2,\cdots,x_n)=\ln f(x_1,x_2,\cdots,x_n)=a_1\ln x_1+a_2\ln x_2+\cdots+a_n\ln x_n,$$

因为函数 $\ln u$ 严格单调，所以只要考虑函数 $g$ 的极值就可以得到 $f$ 的极值。作 Lagrange 函数

$$L=a_1\ln x_1+a_2\ln x_2+\cdots+a_n\ln x_n-\lambda(x_1+x_2+\cdots+x_n-a).$$

由极值的必要条件得到

$$\begin{cases}\dfrac{\partial L}{\partial x_i}=\dfrac{a_i}{x_i}-\lambda=0,&\quad i=1,2,\cdots,n,\\[3mm] x_1+x_2+\cdots+x_n=a.\end{cases}$$

由前 $n$ 个方程得到 $x_i=\dfrac{a_i}{\lambda}$，$i=1,2,\cdots,n$，再代入最后一个方程得到

$$\lambda=\frac{a_1+a_2+\cdots+a_n}{a},$$

所以

$$x_i=\frac{aa_i}{a_1+a_2+\cdots+a_n},\qquad i=1,2,\cdots,n.$$

于是 $(x_1,x_2,\cdots,x_n)$ 是函数 $g$ 的惟一可能条件极值点。由于

$$\left(\frac{\partial^2 L}{\partial x_k\partial x_l}(x_1,x_2,\cdots,x_n,\lambda)\right)_{n\times n}=\begin{pmatrix}-\dfrac{a_1}{x_1^2}&0&\cdots&0\\[3mm] 0&-\dfrac{a_2}{x_2^2}&\cdots&0\\[3mm] \vdots&\vdots&&\vdots\\[2mm] 0&0&\cdots&-\dfrac{a_n}{x_n^2}\end{pmatrix}$$

为负定矩阵，由定理 12.7.2 可知 $(x_1,x_2,\cdots,x_n)$ 为 $g$ 的条件极大值点。它也是 $f$ 的惟一条件极大值点，显然它就是 $f$ 的条件最大值点。于是 $f$ 在约束条件下的最大值为

$$\prod_{i=1}^{n}\left(\frac{aa_i}{a_1+a_2+\cdots+a_n}\right)^{a_i}=a_1^{a_1}a_2^{a_2}\cdots a_n^{a_n}\left(\frac{a}{a_1+a_2+\cdots+a_n}\right)^{a_1+a_2+\cdots+a_n}.$$

特别地，当 $a_1=a_2=\cdots=a_n=1$ 及 $a=1$ 时，$f$ 的最大值为 $\left(\dfrac{1}{n}\right)^n$，即当 $x_1+x_2+\cdots+x_n=1$ 及 $x_i>0\ (i=1,2,\cdots,n)$ 时成立

$$x_1x_2\cdots x_n\leqslant\left(\frac{1}{n}\right)^n.$$

**推论 (平均值不等式)** @199

对于任意正数 $y_1,y_2,\cdots,y_n$，只要令

$$x_i=\frac{y_i}{y_1+y_2+\cdots+y_n}\qquad(i=1,2,\cdots,n),$$

就得到

$$\prod_{i=1}^{n}\frac{y_i}{y_1+y_2+\cdots+y_n}\leqslant\left(\frac{1}{n}\right)^n,$$

即

$$\sqrt[n]{y_1y_2\cdots y_n}\leqslant\frac{y_1+y_2+\cdots+y_n}{n}.$$

这就是熟知的平均值不等式。

**例 (一个最优价格模型)** @199

在生产和销售商品的过程中，销售价格上涨将使厂家在单位商品上获得的利润增加，但同时也使消费者的购买欲望下降，造成销售量下降，导致厂家削减产量。但在规模生产中，单位商品的生产成本是随着产量的增加而降低的，因此销售量、成本与售价是相互影响的。厂家要选择合理的销售价格才能获得最大利润，这个价格称为**最优价格**。

例如，一家电视机厂在对某种型号电视机的销售价格决策时面对如下数据：

（1）根据市场调查，当地对该种电视机的年需求量为 100 万台；

（2）去年该厂共售出 10 万台，每台售价为 4000 元；

（3）仅生产 1 台电视机的成本为 4000 元；但在批量生产后，生产 1 万台时成本降低为每台 3000 元。

问：在生产方式不变的情况下，今年的最优销售价格是多少？

下面先建立一个一般的数学模型。设这种电视机的总销售量为 $x$，每台生产成本为 $c$，销售价格为 $v$，那么厂家的利润为

$$u(c,v,x)=(v-c)x.$$

根据市场预测，销售量与销售价格之间有下面的关系：

$$x=Me^{-\alpha v},\qquad M>0,\ \alpha>0,$$

这里 $M$ 为市场的最大需求量，$\alpha$ 是价格系数（这个公式也反映出，售价越高，销售量越少）。同时，生产部门对每台电视机的成本有如下测算：

$$c=c_0-k\ln x,\qquad c_0,k,x>0,$$

这里 $c_0$ 是只生产 1 台电视机时的成本，$k$ 是规模系数（这也反映出，产量越大即销售量越大，成本越低）。

于是，问题化为求利润函数

$$u(c,v,x)=(v-c)x$$

在约束条件

$$\begin{cases}x=Me^{-\alpha v},\\ c=c_0-k\ln x\end{cases}$$

下的极值问题。作 Lagrange 函数

$$L(c,v,x,\lambda,\mu)=(v-c)x-\lambda(x-Me^{-\alpha v})-\mu(c-c_0+k\ln x),$$

就得到最优化条件

$$\begin{cases}L_c=-x-\mu=0,\\ L_v=x-\lambda M\alpha e^{-\alpha v}=0,\\ L_x=v-c-\lambda-\mu\dfrac{k}{x}=0,\\ x-Me^{-\alpha v}=0,\\ c-c_0+k\ln x=0.\end{cases}$$

由方程组中第二和第四式得到

$$\lambda\alpha=1,\quad\text{即}\quad\lambda=\frac{1}{\alpha}.$$

将第四式代入第五式得到

$$c=c_0-k(\ln M-\alpha v).$$

再由第一式知

$$\mu=-x.$$

将所得的这三个式子代入方程组中第三式，得到

$$v-\bigl(c_0-k(\ln M-\alpha v)\bigr)-\frac{1}{\alpha}+k=0,$$

由此解得最优价格为

$$v^*=\frac{c_0-k\ln M+\dfrac{1}{\alpha}-k}{1-\alpha k}.$$

只要确定了规模系数 $k$ 与价格系数 $\alpha$，问题就迎刃而解了。

现在利用这个模型解决本段开始提出的问题。此时 $M=1\,000\,000$，$c_0=4000$。由于去年该厂共售出 10 万台，每台售价为 4000 元，因此得到

$$\alpha=\frac{\ln M-\ln x}{v}=\frac{\ln 1\,000\,000-\ln 100\,000}{4000}=0.000\,58;$$

又由于生产 1 万台时成本就降低为每台 3000 元，因此得到

$$k=\frac{c_0-c}{\ln x}=\frac{4000-3000}{\ln 10\,000}=108.57.$$

将这些数据代入 $v^*$ 的表达式，就得到今年的最优价格应为

$$v^*=\frac{4000-108.57\ln 1\,000\,000+\dfrac{1}{0.000\,58}-108.57}{1-0.000\,58\times108.57}\approx4392\ (\text{元/台}).$$

#### 习题（p201–202）

**习题 1** @201

求下列函数的条件极值：

(1) $f(x,y)=xy$，约束条件为 $x+y=1$；

(2) $f(x,y,z)=x-2y+2z$，约束条件为 $x^{2}+y^{2}+z^{2}=1$；

(3) $f(x,y,z)=\dfrac{x^{2}}{a^{2}}+\dfrac{y^{2}}{b^{2}}+\dfrac{z^{2}}{c^{2}}$，约束条件为$$\begin{cases} x^{2}+y^{2}+z^{2}=1,\\ Ax+By+Cz=0, \end{cases}$$其中 $a>b>c>0$，$A^{2}+B^{2}+C^{2}=1$。

**习题 2** @201

在周长为 $2p$ 的一切三角形中，找出面积最大的三角形。

**习题 3** @201

要做一个容积为 $1\ \mathrm{m}^{3}$ 的有盖铝圆桶，什么样的尺寸才能使用料最省？

**习题 4** @201

抛物面 $z=x^{2}+y^{2}$ 被平面 $x+y+z=1$ 截成一椭圆，求原点到这个椭圆的最长距离与最短距离。

**习题 5** @201

求椭圆 $x^{2}+3y^{2}=12$ 的内接等腰三角形，其底边平行于椭圆的长轴，而使面积最大。

**习题 6** @201

求空间一点 $(a,b,c)$ 到平面 $Ax+By+Cz+D=0$ 的距离。

**习题 7** @201

求平面 $Ax+By+Cz=0$ 与柱面 $\dfrac{x^{2}}{a^{2}}+\dfrac{y^{2}}{b^{2}}=1$ 相交所成的椭圆的面积（$A,B,C$ 都不为零；$a,b$ 为正数）。

**习题 8** @201

求 $z=\dfrac{1}{2}(x^{4}+y^{4})$ 在条件 $x+y=a$ 下的最小值，其中 $x\geqslant 0,y\geqslant 0,a$ 为常数，并证明不等式$$\frac{x^{4}+y^{4}}{2}\geqslant\left(\frac{x+y}{2}\right)^{4}.$$

**习题 9** @201

当 $x>0,y>0,z>0$ 时，求函数$$f(x,y,z)=\ln x+2\ln y+3\ln z$$在球面 $x^{2}+y^{2}+z^{2}=6R^{2}$ 上的最大值，并由此证明：当 $a,b,c$ 为正实数时，成立不等式$$ab^{2}c^{3}\leqslant 108\left(\frac{a+b+c}{6}\right)^{6}.$$

**习题 10** @201

(1) 求函数 $f(x,y,z)=x^{a}y^{b}z^{c}\ (x>0,y>0,z>0)$ 在约束条件 $x^{k}+y^{k}+z^{k}=1$ 下的极大值，其中 $k,a,b,c$ 均为正常数；

(2) 利用 (1) 的结果证明：对于任何正数 $u,v,w$，成立不等式$$\left(\frac{u}{a}\right)^{a}\left(\frac{v}{b}\right)^{b}\left(\frac{w}{c}\right)^{c}\leqslant\left(\frac{u+v+w}{a+b+c}\right)^{a+b+c}.$$

**习题 11** @201

求 $a,b$ 之值，使得椭圆 $\dfrac{x^{2}}{a^{2}}+\dfrac{y^{2}}{b^{2}}=1$ 包含圆 $(x-1)^{2}+y^{2}=1$，且面积最小。

**习题 12** @201

设三角形 $ABC$ 的三个顶点分别在三条光滑曲线 $f(x,y)=0,g(x,y)=0$ 及 $h(x,y)=0$ 上。证明：若三角形 $ABC$ 的面积取极大值，则各曲线分别在三个顶点处的法线必通过三角形 $ABC$ 的垂心。

**习题 13** @201

设 $a_{1},a_{2},\cdots,a_{n}$ 为 $n$ 个已知正数。求 $n$ 元函数$$f(x_{1},x_{2},\cdots,x_{n})=\sum_{k=1}^{n}a_{k}x_{k}$$在约束条件$$\sum_{k=1}^{n}x_{k}^{2}\leqslant 1$$下的最大值与最小值。

**习题 14** @202

求二次型 $\sum\limits_{i,j=1}^{n}a_{ij}x_{i}x_{j}\ (a_{ij}=a_{ji})$ 在 $n$ 维单位球面$$\left\{(x_{1},x_{2},\cdots,x_{n})\in\mathbf{R}^{n}\ \middle|\ \sum_{k=1}^{n}x_{k}^{2}=1\right\}$$上的最大值与最小值。

**习题 15** @202

设生产某种产品必须投入两种要素，$x_{1}$ 和 $x_{2}$ 分别为两要素的投入量，$Q$ 为产出量。若生产函数为 $Q=2x_{1}^{\alpha}x_{2}^{\beta}$，其中 $\alpha,\beta$ 为正的常数，且 $\alpha+\beta=1$。假定两种要素的价格分别为 $p_{1}$ 和 $p_{2}$，试问：当产出量为 $12$ 时，两种要素各投入多少可以使得投入总费用最小？

## 第13章 重积分

### 13.1 有界闭区域上的重积分（p203–209）

**注 (面积的定义)** @203

一元定积分中计算曲边梯形面积的方法不能简单照搬到一般平面点集上，因为一般平面点集是否有面积还是一个问题。为此先引入面积的定义。

设 $D$ 为 $\mathbf{R}^2$ 上的有界子集，$U=[a,b]\times[c,d]$ 为包含 $D$ 的一个闭矩形。在 $[a,b]$ 中插入分点

$$a=x_0<x_1<\cdots<x_n=b,$$

在 $[c,d]$ 中插入分点

$$c=y_0<y_1<\cdots<y_m=d.$$

过这些分点作平行于坐标轴的直线，将 $U$ 分成许多小矩形

$$U_{ij}=[x_{i-1},x_i]\times[y_{j-1},y_j],\qquad i=1,2,\cdots,n;\ j=1,2,\cdots,m,$$

这称为 $U$ 的一个**划分**（见图 13.1.1）。

记完全包含于 $D$ 内的那些小矩形的面积之和为 $mA$，与 $\bar D$ 的交集非空的那些小矩形的面积之和为 $mB$，则显然它们与 $U$ 的划分有关，且有 $mA\leqslant mB$。

在原有划分的基础上，在 $[a,b]$ 和 $[c,d]$ 中再增加有限个分点（所得的新划分称为原来划分的**加细**），则 $mB$ 不增，$mA$ 不减；且任意一种划分所得到的 $mA$ 不大于任意一种划分所得到的 $mB$。这样，这些 $mA$ 有一个上确界 $mD_*$，$mB$ 有一个下确界 $mD^*$，并且

$$mD_*\leqslant mD^*.$$

若 $mD_*=mD^*$，则称这个值为 $D$ 的**面积**，记为 $mD$，此时称 $D$ 是**可求面积的**。显然 $D$ 的面积与 $U$ 的选取无关。

同样可以考察 $D$ 的边界 $\partial D$ 的面积。

**注 (零边界区域与可求面积的充要条件)** @204

记与 $\partial D$ 的交集非空的小矩形的面积之和为 $mB_{\partial D}$。若所有 $mB_{\partial D}$ 的下确界 $m\partial D^*=0$（因此 $m\partial D_*=0$），则称 $\partial D$ 的面积为**零**。边界面积为零的有界区域称为**零边界区域**。

利用上确界与下确界的定义，通过取加细的方法可以证明：$D$ 可求面积的充分必要条件是，对于任意给定的 $\varepsilon>0$，存在 $U$ 的一个划分，使得

$$mB-mA\ (=mB_{\partial D})<\varepsilon.$$

因此零边界区域是可求面积的。

**定理 13.1.1 (可求面积的充要条件)** @204

有界点集 $D$ 是可求面积的充分必要条件是它的边界 $\partial D$ 的面积为 $0$。

**注 (面积的可加性)** @204

面积具有可加性：如果有界点集 $D$ 由点集 $D_1$ 和 $D_2$ 组成，$D_1$ 和 $D_2$ 可求面积，且 $D_1^\circ\cap D_2^\circ=\varnothing$，那么 $D$ 可求面积，并满足

$$mD=mD_1+mD_2.$$

**例 13.1.1 (非负连续函数所围区域可求面积)** @204

设 $y=f(x)\ (a\leqslant x\leqslant b)$ 为非负连续函数，则它与直线 $x=a$、$x=b$ 和 $y=0$ 所围成的区域 $D$ 是可求面积的（见图 13.1.2），且面积为

$$mD=\int_a^b f(x)\,\mathrm{d}x.$$

**注 (光滑曲线段面积为零)** @204

在上例中，记曲线 $y=f(x)\ (a\leqslant x\leqslant b)$ 为 $L$，则小矩形

$$[x_{i-1},x_i]\times[m_i,M_i],\qquad i=1,2,\cdots,n$$

的全体包含 $L$，其面积为 $\displaystyle\sum_{i=1}^n (M_i-m_i)(x_i-x_{i-1})$；当 $n\to\infty$ 时它的极限是零，所以 $L$ 的面积为 $0$。

用同样方法可进一步证明：平面上**光滑曲线段**的面积为 $0$。因此，若一个有界区域的边界是**分段光滑曲线**（即由有限条光滑曲线衔接而成的曲线），那么它是可求面积的。

**反例 (Dirichlet 函数给出的不可求面积点集)** @205

并非所有有界平面点集都是可求面积的。例如平面点集

$$S=\{(x,y)\mid 0\leqslant x\leqslant 1,\ 0\leqslant y\leqslant D(x)\},$$

其中

$$D(x)=\begin{cases}1, & x\ \text{为有理数},\\ 0, & x\ \text{为无理数}\end{cases}$$

为 Dirichlet 函数。事实上，$S$ 的边界为 $\partial S=[0,1]\times[0,1]$，它的面积为 $1$。这说明 $S$ 不是可求面积的。

**注 (曲顶柱体的体积)** @205

考察一个**曲顶柱体**：它的底是 $xy$ 平面上具有零边界的有界闭区域 $D$，顶是非负连续函数 $z=f(x,y),\ (x,y)\in D$ 所确定的曲面，侧面是以 $D$ 的边界曲线为准线、母线平行于 $z$ 轴的柱面（见图 13.1.3）。

为求其体积 $V$，先用一个面积为零的曲线段组成的曲线网将区域 $D$ 分成 $n$ 个小区域 $\Delta D_1,\Delta D_2,\cdots,\Delta D_n$，每个 $\Delta D_i$ 都是可求面积的。分别以这些小区域的边界为准线作母线平行于 $z$ 轴的柱面，这些柱面将原曲顶柱体分成 $n$ 个细的小曲顶柱体。在每个 $\Delta D_i$ 上任取一点 $(\xi_i,\eta_i)$，则以 $\Delta D_i$ 为底的小曲顶柱体的体积近似地等于

$$f(\xi_i,\eta_i)\Delta\sigma_i,$$

这里 $\Delta\sigma_i$ 表示 $\Delta D_i$ 的面积。于是原曲顶柱体的体积近似地等于

$$\sum_{i=1}^n f(\xi_i,\eta_i)\Delta\sigma_i.$$

当所有小区域 $\Delta D_i$ 的最大直径（记为 $\lambda$）趋于零时，这个近似值趋于原曲顶柱体的体积，即

$$V=\lim_{\lambda\to 0}\sum_{i=1}^n f(\xi_i,\eta_i)\Delta\sigma_i.$$

这就是二重积分的概念（以下讨论积分存在性时，总假定区域的边界以及用来分割区域的曲线段的面积为 $0$，这就保证所涉及的一切区域的面积都存在）。

**定义 13.1.1 (二重积分)** @205

设 $D$ 为 $\mathbf{R}^2$ 上的零边界闭区域，函数 $z=f(x,y)$ 在 $D$ 上有界。将 $D$ 用曲线网分成 $n$ 个小区域 $\Delta D_1,\Delta D_2,\cdots,\Delta D_n$①（称为 $D$ 的一个**划分**），并记所有小区域 $\Delta D_i$ 的最大直径为 $\lambda$，即

$$\lambda=\max_{1\leqslant i\leqslant n}\{\operatorname{diam}\Delta D_i\}.$$

在每个 $\Delta D_i$ 上任取一点 $(\xi_i,\eta_i)$，记 $\Delta\sigma_i$ 为 $\Delta D_i$ 的面积。若 $\lambda$ 趋于零时，和式

$$\sum_{i=1}^n f(\xi_i,\eta_i)\Delta\sigma_i$$

的极限存在且与区域的分法和点 $(\xi_i,\eta_i)$ 的取法无关，则称 $f(x,y)$ 在 $D$ 上**可积**，并称此极限为 $f(x,y)$ 在 $D$ 上的**二重积分**，记为

$$\iint_D f(x,y)\,\mathrm{d}\sigma\quad\left(=\lim_{\lambda\to 0}\sum_{i=1}^n f(\xi_i,\eta_i)\Delta\sigma_i\right).$$

$f(x,y)$ 称为**被积函数**，$D$ 称为**积分区域**，$x$ 和 $y$ 称为**积分变量**，$\mathrm{d}\sigma$ 称为**面积元素**，$\displaystyle\iint_D f(x,y)\,\mathrm{d}\sigma$ 也称为**积分值**。前面提到的曲顶柱体的体积即为

$$V=\iint_D f(x,y)\,\mathrm{d}\sigma.$$

> ① 用面积为零的曲线网对 $\mathbf{R}^2$ 上的有界闭区域 $D$ 分割时，可能会将它分成无穷块小区域，这时需要将它们归并成有限块。因此这里所说的小区域可能不是连通的，而是一些连通的小区域的并集。

**注 (Darboux 大和与小和及其性质)** @206

与一元的情况类似，设 $M_i$ 和 $m_i$ 分别为 $f(x,y)$ 在 $\Delta D_i$ 上的上确界与下确界，定义 **Darboux 大和**为

$$S=\sum_{i=1}^n M_i\Delta\sigma_i,$$

**Darboux 小和**为

$$s=\sum_{i=1}^n m_i\Delta\sigma_i.$$

则有以下性质：

**性质 1** 若在已有的划分上添加有限条曲线作进一步划分，则 Darboux 大和不增，Darboux 小和不减。

**性质 2** 任何一个 Darboux 小和都不大于任何一个 Darboux 大和。因此，若记 $I^*=\inf\{S\}$，$I_*=\sup\{s\}$（这里上、下确界是对所有划分来取的），则有

$$s\leqslant I_*\leqslant I^*\leqslant S.$$

**命题 (Darboux 和的振幅判别，性质 3)** @206

$f(x,y)$ 在 $D$ 上可积的充分必要条件是

$$\lim_{\lambda\to 0}(S-s)=0,$$

即

$$\lim_{\lambda\to 0}\sum_{i=1}^n \omega_i\Delta\sigma_i=0,$$

这里 $\omega_i=M_i-m_i$ 是 $f(x,y)$ 在 $\Delta D_i$ 上的**振幅**。此时成立

$$\lim_{\lambda\to 0}s=\lim_{\lambda\to 0}S=\iint_D f(x,y)\,\mathrm{d}\sigma.$$

**定理 13.1.2 (连续函数的可积性)** @206

若 $f(x,y)$ 在零边界闭区域 $D$ 上连续，那么它在 $D$ 上可积。

**注 (可积性条件可放宽)** @207

通过稍微复杂一点的证明，还可将定理 13.1.2 中函数的条件放宽到：$f(x,y)$ 有界，但至多在有限条面积为零的曲线上不连续。

**注 (多重积分与可求体积)** @207

同 $\mathbf{R}^2$ 中定义面积一样，可以在 $\mathbf{R}^n\ (n\geqslant 3)$ 中引入体积的概念。若定义 $\mathbf{R}^n$ 中的 $n$ 维闭矩形 $[a_1,b_1]\times[a_2,b_2]\times\cdots\times[a_n,b_n]$ 的体积为 $(b_1-a_1)(b_2-a_2)\cdots(b_n-a_n)$，那么就可以将 $\mathbf{R}^2$ 上定义面积的叙述完全平移到 $\mathbf{R}^n\ (n\geqslant 3)$ 上来定义体积，并同样称边界体积为零的有界区域为**零边界区域**，而且可以证明光滑曲面片的体积为零。

设 $\Omega$ 是 $\mathbf{R}^n\ (n\geqslant 3)$ 上的有界区域，其边界是一张或数张无重点的封闭曲面（本章总是如此假定），那么同样可得：有界点集 $\Omega$ 是可求体积的充分必要条件为其边界的体积为零，即 $\Omega$ 为零边界区域。

**定义 13.1.2 ($n$ 重积分)** @207

设 $\Omega$ 为 $\mathbf{R}^n$ 上的零边界闭区域，函数 $u=f(x)$ 在 $\Omega$ 上有界。将 $\Omega$ 用曲面网分成 $n$ 个小区域 $\Delta\Omega_1,\Delta\Omega_2,\cdots,\Delta\Omega_n$②（称为 $\Omega$ 的一个**划分**），记 $\Delta V_i$ 为 $\Delta\Omega_i$ 的体积，并记所有小区域 $\Delta\Omega_i$ 的最大直径为 $\lambda$。在每个 $\Delta\Omega_i$ 上任取一点 $x_i$，若 $\lambda$ 趋于零时，和式

$$\sum_{i=1}^n f(x_i)\Delta V_i$$

的极限存在且与区域的分法和点 $x_i$ 的取法无关，则称 $f(x)$ 在 $\Omega$ 上**可积**，并称此极限为 $f(x)$ 在有界闭区域 $\Omega$ 上的 **$n$ 重积分**，记为

$$\int_\Omega f\,\mathrm{d}V\quad\left(=\lim_{\lambda\to 0}\sum_{i=1}^n f(x_i)\Delta V_i\right).$$

$f(x)$ 称为**被积函数**，$\Omega$ 称为**积分区域**，$x$ 称为**积分变量**，$\mathrm{d}V$ 称为**体积元素**，$\displaystyle\int_\Omega f\,\mathrm{d}V$ 也称为**积分值**。类似于二维情形可知，若 $f(x)$ 在零边界闭区域 $\Omega$ 上连续，那么它在 $\Omega$ 上可积。

> ② 这里对小区域的理解同在二重积分定义中一样。

**注 ($n$ 重积分的记法)** @208

注意到 $n=2$ 与 $n>2$ 的重积分定义并没有本质的区别，今后经常把它们一起讨论。为明确起见，通常采用如下记法：在 $\mathbf{R}^2$ 中，$f(x,y)$ 在 $D$ 上的二重积分记为

$$\iint_D f(x,y)\,\mathrm{d}x\,\mathrm{d}y;$$

在 $\mathbf{R}^3$ 中，$f(x,y,z)$ 在 $\Omega$ 上的三重积分记为

$$\iiint_\Omega f(x,y,z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z \quad\text{或}\quad \iiint_\Omega f(x,y,z)\,\mathrm{d}V;$$

而在 $\mathbf{R}^n$ 中，$f(x_1,x_2,\cdots,x_n)$ 在 $\Omega$ 上的 $n$ 重积分记为

$$\int_\Omega f(x_1,x_2,\cdots,x_n)\,\mathrm{d}x_1\,\mathrm{d}x_2\cdots\mathrm{d}x_n \quad\text{或}\quad \iint\cdots\int_\Omega f(x_1,x_2,\cdots,x_n)\,\mathrm{d}x_1\,\mathrm{d}x_2\cdots\mathrm{d}x_n.$$

**例 13.1.2 (质量与质心)** @208

设 $\Omega\subset\mathbf{R}^3$ 为具有分片光滑表面的物体，$f(x,y,z)$ 是 $\Omega$ 在 $(x,y,z)$ 处的密度。将 $\Omega$ 用分片光滑曲面分成充分小的块 $\Delta\Omega_1,\Delta\Omega_2,\cdots,\Delta\Omega_n$，那么 $f(\xi_i,\eta_i,\zeta_i)\Delta V_i$ 就近似地为 $\Delta\Omega_i$ 的质量，这里 $\Delta V_i$ 为 $\Delta\Omega_i$ 的体积，$(\xi_i,\eta_i,\zeta_i)$ 为 $\Delta\Omega_i$ 上任一点。以 $\lambda$ 表示所有 $\Delta\Omega_i$ 的最大直径，则

$$\Omega\ \text{的质量}=\lim_{\lambda\to 0}\sum_{i=1}^n f(\xi_i,\eta_i,\zeta_i)\Delta V_i=\iiint_\Omega f(x,y,z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z.$$

若空间上有 $n$ 个质点，它们的质量分别为 $m_1,m_2,\cdots,m_n$，且相应地位于点 $(x_1,y_1,z_1),(x_2,y_2,z_2),\cdots,(x_n,y_n,z_n)$，则这个质点系的质心坐标为

$$\bar x=\frac{\displaystyle\sum_{i=1}^n m_ix_i}{\displaystyle\sum_{i=1}^n m_i},\qquad \bar y=\frac{\displaystyle\sum_{i=1}^n m_iy_i}{\displaystyle\sum_{i=1}^n m_i},\qquad \bar z=\frac{\displaystyle\sum_{i=1}^n m_iz_i}{\displaystyle\sum_{i=1}^n m_i}.$$

当 $\lambda$ 充分小时，将 $\Delta\Omega_i$ 看成质点，$f(\xi_i,\eta_i,\zeta_i)\Delta V_i$ 就近似地为 $\Delta\Omega_i$ 的质量，其质心坐标为

$$\bar x\approx\frac{\displaystyle\sum_{i=1}^n \xi_i f(\xi_i,\eta_i,\zeta_i)\Delta V_i}{\displaystyle\sum_{i=1}^n f(\xi_i,\eta_i,\zeta_i)\Delta V_i},\qquad \bar y\approx\frac{\displaystyle\sum_{i=1}^n \eta_i f(\xi_i,\eta_i,\zeta_i)\Delta V_i}{\displaystyle\sum_{i=1}^n f(\xi_i,\eta_i,\zeta_i)\Delta V_i},\qquad \bar z\approx\frac{\displaystyle\sum_{i=1}^n \zeta_i f(\xi_i,\eta_i,\zeta_i)\Delta V_i}{\displaystyle\sum_{i=1}^n f(\xi_i,\eta_i,\zeta_i)\Delta V_i}.$$

因此当 $\lambda$ 趋于零就得到

$$\bar x=\frac{\displaystyle\iiint_\Omega x f(x,y,z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z}{\displaystyle\iiint_\Omega f(x,y,z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z},\quad \bar y=\frac{\displaystyle\iiint_\Omega y f(x,y,z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z}{\displaystyle\iiint_\Omega f(x,y,z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z},\quad \bar z=\frac{\displaystyle\iiint_\Omega z f(x,y,z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z}{\displaystyle\iiint_\Omega f(x,y,z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z}.$$

注意上式的分母就是 $\Omega$ 的质量。

**注 (Peano 曲线)** @208

值得注意的是，一条平面曲线所绘出的图形的面积并不一定是零。Peano 发现，存在将实轴上的闭区间映满平面上的一个二维区域（如三角形和正方形）的连续映射；也就是说，这条曲线通过该二维区域的每个点，这种曲线被称为 **Peano 曲线**。

**构造 (Peano 曲线的构造)** @209

设 $\Delta$ 为平面上边长为 $1/2$ 的闭正三角形。作连续映射 $f_1:[0,1]\to\Delta$，使它的像是三角形的一个顶点到重心再到另一个顶点的折线（图 13.1.4）。将 $\Delta$ 分为四个全等三角形，再作 $f_2:[0,1]\to\Delta$，使得 $f_2$ 在每个区间 $\left[\dfrac{i}{4},\dfrac{i+1}{4}\right]$ 上的像分别完全落在一个小三角形 $\Delta_i\ (i=0,1,2,3)$ 上，且 $f_2$ 的像在小三角形 $\Delta_i$ 的部分恰如 $f_1$ 的像（图 13.1.5）。

继续将每个小三角形 $\Delta_i$ 分为四个更小的全等三角形，作连续映射 $f_3:[0,1]\to\Delta$，使得在每个区间 $\left[\dfrac{i}{4},\dfrac{i+1}{4}\right]\ (i=0,1,2,3)$ 上的像分别完全落在一个小三角形 $\Delta_i$ 上；$f_3$ 在这个区间上的构造完全类似于 $f_2$ 在 $[0,1]$ 上的构造，而且 $f_3$ 的像在更小的三角形的部分恰如 $f_1$ 的像（图 13.1.6）。

如此继续下去，将正三角形 $\Delta$ 等分为 $4^{n-1}$ 个小全等三角形，用归纳法可作出连续映射 $f_n:[0,1]\to\Delta$，使得从 $f_{n-1}$ 到 $f_n$ 的构造完全类似于从 $f_2$ 到 $f_3$ 的构造，且 $f_n$ 的像在每个小三角形的部分恰如 $f_1$ 的像。这样就构造了一个连续映射序列 $\{f_n\}$。

由 $\{f_n\}$ 的构造可知，若 $m\leqslant n$，则对于每个 $t\in[0,1]$，可以找到边长为 $1/2^m$ 的小三角形同时含有 $f_m(t)$ 和 $f_n(t)$，因此在 $[0,1]$ 上成立

$$|f_m(t)-f_n(t)|\leqslant 1/2^m.$$

于是连续映射序列 $\{f_n\}$ 在 $[0,1]$ 上一致收敛于一个连续映射 $f:[0,1]\to\Delta$，且 $f$ 满足

$$|f_m(t)-f(t)|\leqslant 1/2^m,\qquad t\in[0,1].$$

$f$ 的像为整个 $\Delta$：$\Delta$ 上每一点都是 $f$ 的像集的聚点。事实上，由 $\{f_n\}$ 的构造可知，$f_n$ 的像到 $\Delta$ 上任一点的距离不超过 $1/2^n$（关于点与点集的距离的定义见第十一章第三节习题 4）。对于 $\Delta$ 上任一点 $a$ 及 $a$ 的任一邻域 $U$，取 $N$ 充分大，使得 $O(a,1/2^{N-1})\subset U$，并且取 $t_0\in[0,1]$，使得

$$|a-f_N(t_0)|\leqslant 1/2^N.$$

因此

$$|a-f(t_0)|\leqslant|a-f_N(t_0)|+|f_N(t_0)-f(t_0)|\leqslant 1/2^N+1/2^N=1/2^{N-1},$$

所以 $f(t_0)\in O(a,1/2^{N-1})\subset U$，这说明 $a$ 是 $f$ 的像集的聚点。显然 $f([0,1])\subset\Delta$；而 $f$ 为连续映射，所以 $f([0,1])$ 为紧集，因此是闭集，所以 $f([0,1])$ 包含它的所有聚点，因此 $f([0,1])=\Delta$，即 $f$ 的像为整个 $\Delta$。

#### 习题（p209–210）

**习题 1** @209

设一平面薄板（不计其厚度），它在 $xy$ 平面上的表示是由光滑的简单闭曲线围成的闭区域 $D$。如果该薄板分布有面密度为 $\mu(x,y)$ 的电荷，且 $\mu(x,y)$ 在 $D$ 上连续，试用二重积分表示该薄板上的全部电荷。

**习题 2** @210

设函数 $f(x,y)$ 在矩形 $D=[0,\pi]\times[0,1]$ 上有界，而且除了曲线段 $y=\sin x,\ 0\leqslant x\leqslant\pi$ 外，$f(x,y)$ 在 $D$ 上其他点连续。证明 $f$ 在 $D$ 上可积。

**习题 3** @210

按定义计算二重积分 $\displaystyle\iint_D xy\,\mathrm{d}x\mathrm{d}y$，其中 $D=[0,1]\times[0,1]$。

**习题 4** @210

设一元函数 $f(x)$ 在 $[a,b]$ 上可积，$D=[a,b]\times[c,d]$。定义二元函数

$$F(x,y)=f(x),\qquad (x,y)\in D.$$

证明 $F(x,y)$ 在 $D$ 上可积。

**习题 5** @210

设 $D$ 是 $\mathbb{R}^2$ 上的零边界闭区域，二元函数 $f(x,y)$ 和 $g(x,y)$ 在 $D$ 上可积。证明

$$H(x,y)=\max\{f(x,y),g(x,y)\}$$

和

$$h(x,y)=\min\{f(x,y),g(x,y)\}$$

也在 $D$ 上可积。

### 13.2 积分的性质与计算（p210–218）

#### 一、 重积分的性质

**注 (本节约定)** @210

定义重积分的思想方法与定义定积分是一致的，因此它们的性质也是类似的，以下性质请读者参照一元的情况自行加以证明。

除非特别声明，本节中总假定考虑的区域是 $\mathbf{R}^n\ (n\geqslant 2)$ 中的零边界闭区域。

**命题 (性质 1 线性性)** @210

设 $f$ 和 $g$ 都在区域 $\Omega$ 上可积，$\alpha,\beta$ 为常数，则 $\alpha f+\beta g$ 在 $\Omega$ 上也可积，并且

$$\iint_\Omega(\alpha f+\beta g)\,\mathrm{d}V=\alpha\iint_\Omega f\,\mathrm{d}V+\beta\iint_\Omega g\,\mathrm{d}V.$$

**命题 (性质 2 区域可加性)** @210

设区域 $\Omega$ 被分成两个内点不相交的区域 $\Omega_1$ 和 $\Omega_2$。如果 $f$ 在 $\Omega$ 上可积，则 $f$ 在 $\Omega_1$ 和 $\Omega_2$ 上都可积；反之，如果 $f$ 在 $\Omega_1$ 和 $\Omega_2$ 上都可积，则 $f$ 也在 $\Omega$ 上可积。此时成立

$$\iint_\Omega f\,\mathrm{d}V=\iint_{\Omega_1}f\,\mathrm{d}V+\iint_{\Omega_2}f\,\mathrm{d}V.$$

**命题 (性质 3 单位被积函数的积分)** @210

设被积函数 $f\equiv 1$。当 $n=2$ 时

$$\iint_\Omega\mathrm{d}x\mathrm{d}y=\iint_\Omega 1\,\mathrm{d}x\mathrm{d}y=\Omega\ \text{的面积};$$

当 $n\geqslant 3$ 时

$$\int_\Omega\mathrm{d}V=\int_\Omega 1\,\mathrm{d}V=\Omega\ \text{的体积}.$$

**命题 (性质 4 保序性)** @210

设 $f$ 和 $g$ 都在区域 $\Omega$ 上可积，且满足 $f\leqslant g$，则成立不等式

$$\iint_\Omega f\,\mathrm{d}V\leqslant\iint_\Omega g\,\mathrm{d}V.$$

**命题 (性质 5 估值性质)** @211

设 $f$ 在区域 $\Omega$ 上可积，$M$ 与 $m$ 分别为 $f$ 在 $\Omega$ 上的上确界和下确界，则成立不等式

$$mV\leqslant\iint_\Omega f\,\mathrm{d}V\leqslant MV,$$

其中 $V$ 当 $n=2$ 时为 $\Omega$ 的面积，当 $n>2$ 时为 $\Omega$ 的体积。

性质 5 是性质 4 的直接推论。

**命题 (性质 6 绝对可积性)** @211

设 $f$ 在区域 $\Omega$ 上可积，则 $|f|$ 也在 $\Omega$ 上可积，且成立不等式

$$\left|\iint_\Omega f\,\mathrm{d}V\right|\leqslant\iint_\Omega|f|\,\mathrm{d}V.$$

**命题 (性质 7 乘积可积性)** @211

设 $f$ 和 $g$ 都在区域 $\Omega$ 上可积，则 $f\cdot g$ 也在 $\Omega$ 上可积。

**命题 (性质 8 积分中值定理)** @211

设 $f$ 和 $g$ 都在区域 $\Omega$ 上可积，且 $g$ 在 $\Omega$ 上不变号。设 $M$ 与 $m$ 分别为 $f$ 在 $\Omega$ 上的上确界和下确界，则存在常数 $\mu\in[m,M]$，使得

$$\iint_\Omega f\cdot g\,\mathrm{d}V=\mu\iint_\Omega g\,\mathrm{d}V.$$

特别地，如果 $f$ 在 $\Omega$ 上连续，则存在 $\xi\in\Omega$，使得

$$\iint_\Omega f\cdot g\,\mathrm{d}V=f(\xi)\iint_\Omega g\,\mathrm{d}V.$$

#### 二、 矩形区域上的重积分计算

**注 (截面法：化为累次积分)** @211

设 $D=[a,b]\times[c,d]$ 是 $\mathbf{R}^2$ 上的闭矩形，$z=f(x,y)$ 是 $D$ 上的非负连续函数，则以 $D$ 为底、曲面 $z=f(x,y)$ 为顶的曲顶柱体的体积 $V$ 正是二重积分

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y.$$

但若换一个角度来看，这块柱体被过 $(x,0,0)\ (a\leqslant x\leqslant b)$ 点、且与 $yz$ 平面平行的平面所截的截面是曲边梯形（见图 13.2.1），其面积为

$$A(x)=\int_c^d f(x,y)\,\mathrm{d}y.$$

利用定积分中的结论，即知此曲顶柱体的体积为

$$V=\int_a^b A(x)\,\mathrm{d}x=\int_a^b\left(\int_c^d f(x,y)\,\mathrm{d}y\right)\mathrm{d}x.$$

$\int_a^b\left(\int_c^d f(x,y)\,\mathrm{d}y\right)\mathrm{d}x$ 称为 $f(x,y)$ 先对 $y$、再对 $x$ 的累次积分，习惯上写成 $\int_a^b\mathrm{d}x\int_c^d f(x,y)\,\mathrm{d}y$，因此有等式

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\int_a^b\mathrm{d}x\int_c^d f(x,y)\,\mathrm{d}y.$$

这个几何方法提示我们：重积分可以通过累次积分来计算，这正是求重积分的关键所在，它可以如下严格叙述和证明。

**定理 13.2.1 (二重积分化为累次积分)** @212

设二元函数 $f(x,y)$ 在闭矩形 $D=[a,b]\times[c,d]$ 上可积。若积分

$$h(x)=\int_c^d f(x,y)\,\mathrm{d}y$$

对于每个 $x\in[a,b]$ 存在，则 $h(x)$ 在 $[a,b]$ 上可积，并有等式

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\int_a^b h(x)\,\mathrm{d}x=\int_a^b\left(\int_c^d f(x,y)\,\mathrm{d}y\right)\mathrm{d}x=\int_a^b\mathrm{d}x\int_c^d f(x,y)\,\mathrm{d}y.$$

**注 (另一种次序的累次积分)** @212

可以同样推出，若 $f(x,y)$ 在 $D=[a,b]\times[c,d]$ 上可积，且对所有 $y\in[c,d]$，积分 $\int_a^b f(x,y)\,\mathrm{d}x$ 都存在，则 $f(x,y)$ 先对 $x$、再对 $y$ 的累次积分 $\int_c^d\mathrm{d}y\int_a^b f(x,y)\,\mathrm{d}x$ 也存在，且成立

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\int_c^d\mathrm{d}y\int_a^b f(x,y)\,\mathrm{d}x.$$

**注 (可分离变量的情形)** @212

特别地，从定理 13.2.1 直接得到：设一元函数 $f(x)$ 在闭区间 $[a,b]$ 上可积，$g(y)$ 在闭区间 $[c,d]$ 上可积，则成立

$$\iint_{[a,b]\times[c,d]}f(x)g(y)\,\mathrm{d}x\mathrm{d}y=\int_a^b\left(\int_c^d f(x)g(y)\,\mathrm{d}y\right)\mathrm{d}x$$$$=\int_a^b f(x)\left(\int_c^d g(y)\,\mathrm{d}y\right)\mathrm{d}x=\int_a^b f(x)\,\mathrm{d}x\cdot\int_c^d g(y)\,\mathrm{d}y.$$

**例 13.2.1 (柱面围成立体的体积)** @212

计算柱面 $x^2+z^2=R^2$ 与平面 $y=0$ 和 $y=a\ (a>0)$ 所围立体的体积（见图 13.2.2）。

**解** 由对称性，所求立体的体积 $V$ 是该立体在第一卦限部分的体积的 $4$ 倍。而它在第一卦限的部分是以曲面 $z=\sqrt{R^2-x^2}$ 为顶，以 $xy$ 平面上区域 $D=[0,R]\times[0,a]$ 为底的曲顶柱体。因此

$$V=4\iint_D\sqrt{R^2-x^2}\,\mathrm{d}x\mathrm{d}y=4\int_0^R\mathrm{d}x\int_0^a\sqrt{R^2-x^2}\,\mathrm{d}y$$$$=4a\int_0^R\sqrt{R^2-x^2}\,\mathrm{d}x=a\pi R^2.$$

**反例 (重积分存在但累次积分不存在)** @213

注意并不是所有重积分都能化为累次积分来计算。例如，设 $D=[0,1]\times[0,1]$，

$$f(x,y)=\begin{cases}\dfrac{1}{p_x}+\dfrac{1}{p_y}, & x=\dfrac{q_x}{p_x},\ y=\dfrac{q_y}{p_y}\ \text{均为既约分数},\\[6pt] 0, & \text{其他点}.\end{cases}$$

易证明 $f(x,y)$ 在 $D$ 上可积，且

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=0,$$

但它的两个累次积分都不存在。

**定理 13.2.2 (多重积分化为累次积分)** @213

设 $f(x_1,x_2,\cdots,x_n)$ 在 $n$ 维闭矩形 $\Omega=[a_1,b_1]\times[a_2,b_2]\times\cdots\times[a_n,b_n]$ 上可积。记 $\Omega_{x_1}=[a_2,b_2]\times\cdots\times[a_n,b_n]$。若积分

$$h(x_1)=\int_{\Omega_{x_1}}f(x_1,x_2,\cdots,x_n)\,\mathrm{d}x_2\cdots\mathrm{d}x_n$$

对于每个 $x_1\in[a_1,b_1]$ 存在，则 $h(x_1)$ 在 $[a_1,b_1]$ 上可积，并成立

$$\int_\Omega f(x_1,x_2,\cdots,x_n)\,\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n=\int_{a_1}^{b_1}h(x_1)\,\mathrm{d}x_1=\int_{a_1}^{b_1}\mathrm{d}x_1\int_{\Omega_{x_1}}f(x_1,x_2,\cdots,x_n)\,\mathrm{d}x_2\cdots\mathrm{d}x_n.$$

证明留给读者。特别，当 $n=2$ 时，这就是定理 13.2.1；当 $n=3$ 时，记 $\Omega=[a,b]\times[c,d]\times[e,f]$，$\Omega_x=[c,d]\times[e,f]$，那么上式成为

$$\iiint_\Omega f(x,y,z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\int_a^b\mathrm{d}x\iint_{\Omega_x}f(x,y,z)\,\mathrm{d}y\mathrm{d}z.$$

从定理 13.2.2 直接得到：

**推论 13.2.1 (连续函数的重积分)** @213

设 $f(x_1,x_2,\cdots,x_n)$ 在 $n$ 维闭矩形 $\Omega=[a_1,b_1]\times[a_2,b_2]\times\cdots\times[a_n,b_n]$ 上连续，则有

$$\int_\Omega f(x_1,x_2,\cdots,x_n)\,\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n=\int_{a_1}^{b_1}\mathrm{d}x_1\int_{a_2}^{b_2}\mathrm{d}x_2\cdots\int_{a_{n-1}}^{b_{n-1}}\mathrm{d}x_{n-1}\int_{a_n}^{b_n}f(x_1,x_2,\cdots,x_n)\,\mathrm{d}x_n.$$

**注 (n 重积分的其他积分次序)** @214

正像二重积分在一定条件下可以化为两种不同的累次积分一样，在 $n>2$ 时，$n$ 重积分也可以化为先对某个变量作定积分，再对其余 $n-1$ 个变量作重积分的累次积分。例如，如果 $f(x,y,z)$ 在 $\Omega=[a,b]\times[c,d]\times[e,f]$ 上可积，并且对于每个 $(y,z)\in\Omega_x=[c,d]\times[e,f]$，$\int_a^b f(x,y,z)\,\mathrm{d}x$ 都存在，那么

$$\iiint_\Omega f(x,y,z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iint_{\Omega_x}\left(\int_a^b f(x,y,z)\,\mathrm{d}x\right)\mathrm{d}y\mathrm{d}z=\int_{\Omega_x}\mathrm{d}y\mathrm{d}z\int_a^b f(x,y,z)\,\mathrm{d}x,$$

其中右边的式子是中间式子的记号。

#### 三、 一般区域上的重积分计算

**命题 (一般区域上二重积分化为累次积分)** @214

设 $f(x,y)$ 在区域

$$D=\{(x,y)\mid y_1(x)\leqslant y\leqslant y_2(x),\ a\leqslant x\leqslant b\}$$

上连续，其中 $y_1(x),y_2(x)$ 为 $[a,b]$ 上的一元连续函数。令 $c=\min\limits_{a\leqslant x\leqslant b}y_1(x)$，$d=\max\limits_{a\leqslant x\leqslant b}y_2(x)$，作闭矩形（见图 13.2.3）

$$\widetilde{D}=[a,b]\times[c,d]\supset D.$$

令

$$\tilde{f}(x,y)=\begin{cases}f(x,y), & (x,y)\in D,\\[4pt] 0, & (x,y)\in\widetilde{D}-D.\end{cases}$$

易证明 $\tilde{f}(x,y)$ 在 $\widetilde{D}$ 上也可积。注意到 $\tilde{f}(x,y)$ 在 $D$ 外为零，就得到

$$\int_c^d\tilde{f}(x,y)\,\mathrm{d}y=\int_c^{y_1(x)}\tilde{f}(x,y)\,\mathrm{d}y+\int_{y_1(x)}^{y_2(x)}\tilde{f}(x,y)\,\mathrm{d}y+\int_{y_2(x)}^d\tilde{f}(x,y)\,\mathrm{d}y$$$$=\int_{y_1(x)}^{y_2(x)}\tilde{f}(x,y)\,\mathrm{d}y=\int_{y_1(x)}^{y_2(x)}f(x,y)\,\mathrm{d}y.$$

由于 $f$ 在 $D$ 上连续，以上积分对每个 $x\in[a,b]$ 总存在。因此

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\iint_{\widetilde{D}}\tilde{f}(x,y)\,\mathrm{d}x\mathrm{d}y=\int_a^b\mathrm{d}x\int_c^d\tilde{f}(x,y)\,\mathrm{d}y=\int_a^b\mathrm{d}x\int_{y_1(x)}^{y_2(x)}f(x,y)\,\mathrm{d}y.$$

类似地，如果 $f(x,y)$ 在 $D=\{(x,y)\mid x_1(y)\leqslant x\leqslant x_2(y),\ c\leqslant y\leqslant d\}$ 上连续，其中 $x_1(y),x_2(y)$ 在 $[c,d]$ 上连续，则有

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\int_c^d\mathrm{d}y\int_{x_1(y)}^{x_2(y)}f(x,y)\,\mathrm{d}x.$$

**命题 (三维区域上三重积分化为累次积分)** @215

若 $f(x,y,z)$ 在

$$\Omega=\{(x,y,z)\mid z_1(x,y)\leqslant z\leqslant z_2(x,y),\ y_1(x)\leqslant y\leqslant y_2(x),\ a\leqslant x\leqslant b\}$$

上连续，且 $z_1(x,y),z_2(x,y),y_1(x)$ 和 $y_2(x)$ 都连续，则有

$$\iiint_\Omega f(x,y,z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iint_{\Omega_{xy}}\mathrm{d}x\mathrm{d}y\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\,\mathrm{d}z=\int_a^b\mathrm{d}x\int_{y_1(x)}^{y_2(x)}\mathrm{d}y\int_{z_1(x,y)}^{z_2(x,y)}f(x,y,z)\,\mathrm{d}z,$$

其中 $\Omega_{xy}=\{(x,y)\mid y_1(x)\leqslant y\leqslant y_2(x),\ a\leqslant x\leqslant b\}$ 为区域 $\Omega$ 在 $xy$ 平面的投影。

**命题 (截面法)** @215

设 $\Omega$ 为限制在平面 $z=e$ 和 $z=f$ 之间的一个具有分片光滑边界的区域，过 $(0,0,z)\ (e\leqslant z\leqslant f)$ 且与 $xy$ 平面平行的平面截 $\Omega$ 成一个图形，记这个图形在 $xy$ 平面的投影区域为 $\Omega_z$。若 $f(x,y,z)$ 是 $\Omega$ 上的连续函数，则成立以下公式：

$$\iiint_\Omega f(x,y,z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\int_e^f\mathrm{d}z\iint_{\Omega_z}f(x,y,z)\,\mathrm{d}x\mathrm{d}y.$$

对于不同类型的区域，也可视方便按不同顺序对变量 $x,y,z$ 进行逐次积分，这里不一一叙述了。

**例 13.2.2 (抛物线区域的二重积分)** @215

计算 $\iint_D xy\,\mathrm{d}x\mathrm{d}y$，$D$ 为抛物线 $y^2=x$ 和直线 $y=x-2$ 所围成的闭区域。

**解法一** 化为先对 $y$ 后对 $x$ 的累次积分。这时，区域边界的下部是由两段不同的曲线组成的，因此用直线 $x=1$ 将 $D$ 分为

$$D_1=\{(x,y)\mid -\sqrt{x}\leqslant y\leqslant\sqrt{x},\ 0\leqslant x\leqslant 1\}$$

和

$$D_2=\{(x,y)\mid x-2\leqslant y\leqslant\sqrt{x},\ 1\leqslant x\leqslant 4\}$$

两部分（见图 13.2.5）。那么

$$\iint_D xy\,\mathrm{d}x\mathrm{d}y=\iint_{D_1}xy\,\mathrm{d}x\mathrm{d}y+\iint_{D_2}xy\,\mathrm{d}x\mathrm{d}y$$$$=\int_0^1\mathrm{d}x\int_{-\sqrt{x}}^{\sqrt{x}}xy\,\mathrm{d}y+\int_1^4\mathrm{d}x\int_{x-2}^{\sqrt{x}}xy\,\mathrm{d}y$$$$=0+\frac{1}{2}\int_1^4 x\left[x-(x-2)^2\right]\mathrm{d}x=\frac{45}{8}.$$

**解法二** 化为先对 $x$ 后对 $y$ 的累次积分来计算，这时 $D$ 可统一表示为 $\{(x,y)\mid y^2\leqslant x\leqslant y+2,\ -1\leqslant y\leqslant 2\}$。因此

$$\iint_D xy\,\mathrm{d}x\mathrm{d}y=\int_{-1}^2\mathrm{d}y\int_{y^2}^{y+2}xy\,\mathrm{d}x=\frac{1}{2}\int_{-1}^2 y\left[(y+2)^2-y^4\right]\mathrm{d}y=\frac{45}{8}.$$

显然，第二种解法较为简单。

**例 13.2.3 (交换积分次序)** @215

计算 $\iint_D\sin x^2\,\mathrm{d}x\mathrm{d}y$，$D$ 为 $y=0$，$x=\sqrt{\pi/2}$ 和 $y=x$ 所围成的闭区域（见图 13.2.6）。

**解** 若将此积分化为先对 $x$ 后对 $y$ 的累次积分

$$\iint_D\sin x^2\,\mathrm{d}x\mathrm{d}y=\int_0^{\sqrt{\pi/2}}\mathrm{d}y\int_y^{\sqrt{\pi/2}}\sin x^2\,\mathrm{d}x,$$

但这个积分是积不出来的。但若化为先对 $y$ 后对 $x$ 的累次积分就得

$$\iint_D\sin x^2\,\mathrm{d}x\mathrm{d}y=\int_0^{\sqrt{\pi/2}}\mathrm{d}x\int_0^x\sin x^2\,\mathrm{d}y=\int_0^{\sqrt{\pi/2}}x\sin x^2\,\mathrm{d}x=\frac{1}{2}.$$

由此可见，适当选取累次积分次序非常重要。

**例 13.2.4 (抛物柱面立体的体积)** @216

求抛物柱面 $2y^2=x$，平面 $\dfrac{x}{4}+\dfrac{y}{2}+\dfrac{z}{2}=1$ 和 $z=0$ 所围立体的体积（见图 13.2.7）。

**解** 这个立体的顶的方程为 $\dfrac{x}{4}+\dfrac{y}{2}+\dfrac{z}{2}=1$，即 $z=2-y-\dfrac{x}{2}$，底为 $xy$ 平面上由直线 $\dfrac{x}{4}+\dfrac{y}{2}=1$ 和抛物线 $2y^2=x$ 所围成的区域 $D$，因此它的体积为

$$V=\iint_D\left(2-y-\frac{x}{2}\right)\mathrm{d}x\mathrm{d}y=\int_{-2}^1\mathrm{d}y\int_{2y^2}^{4-2y}\left(2-y-\frac{x}{2}\right)\mathrm{d}x$$$$=\int_{-2}^1\left(4-4y-3y^2+2y^3+y^4\right)\mathrm{d}y=\frac{81}{10}.$$

**例 13.2.5 (非均匀金属块的质量)** @216

一非均匀金属块在空间的表示是由双曲抛物面 $z=xy$，平面 $x+y=1$ 和 $z=0$ 所围成的区域 $\Omega$，其密度函数为 $\rho(x,y,z)=xy$。求它的质量。

**解** 如图 13.2.8 所示，$\Omega$ 可表为

$$\Omega=\{(x,y,z)\mid 0\leqslant z\leqslant xy,\ 0\leqslant y\leqslant 1-x,\ 0\leqslant x\leqslant 1\},$$

因此金属块的质量为

$$M=\iiint_\Omega\rho(x,y,z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iiint_\Omega xy\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\int_0^1\mathrm{d}x\int_0^{1-x}\mathrm{d}y\int_0^{xy}xy\,\mathrm{d}z$$$$=\int_0^1\mathrm{d}x\int_0^{1-x}x^2y^2\,\mathrm{d}y=\frac{1}{3}\int_0^1 x^2(1-x)^3\,\mathrm{d}x=\frac{1}{180}.$$

**例 13.2.6 (锥面区域的三重积分)** @216

计算 $I=\iiint_\Omega z^2\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 是由锥面 $z^2=\dfrac{h^2}{R^2}(x^2+y^2)$ 与平面 $z=h$ 所围成的闭区域（见图 13.2.9）。

**解** 这时 $\Omega$ 可表为

$$\Omega=\left\{(x,y,z)\ \middle|\ 0\leqslant z\leqslant h,\ \frac{h^2}{R^2}(x^2+y^2)\leqslant z^2\right\},$$

因此

$$I=\iiint_\Omega z^2\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\int_0^h\mathrm{d}z\iint_{\Omega_z}z^2\,\mathrm{d}x\mathrm{d}y=\int_0^h z^2\,\mathrm{d}z\iint_{\Omega_z}\mathrm{d}x\mathrm{d}y,$$

这里对于每个 $z$，$\Omega_z$ 为过 $(0,0,z)$ 点且平行于 $xy$ 平面的平面截 $\Omega$ 所得图形在 $xy$ 平面的投影，它为区域 $\left\{(x,y)\ \middle|\ \dfrac{h^2}{R^2}(x^2+y^2)\leqslant z^2\right\}$，其面积为 $\pi\dfrac{R^2}{h^2}z^2$，即 $\iint_{\Omega_z}\mathrm{d}x\mathrm{d}y=\pi\dfrac{R^2}{h^2}z^2$。因此

$$I=\int_0^h\pi\frac{R^2}{h^2}z^4\,\mathrm{d}z=\frac{\pi R^2h^3}{5}.$$

**例 13.2.7 (单纯形的体积)** @217

求 $\mathbf{R}^n$ 中几何体

$$T_n=\{(x_1,x_2,\cdots,x_n)\mid x_1\geqslant 0,\ x_2\geqslant 0,\ \cdots,\ x_n\geqslant 0,\ x_1+x_2+\cdots+x_n\leqslant h\}$$

（它称为 $n$ 维单纯形）的体积。

**解** 当 $n=2$ 时，$T_2$ 的体积为

$$\iint_{T_2}\mathrm{d}x\mathrm{d}y=\int_0^h\mathrm{d}x\int_0^{h-x}\mathrm{d}y=\int_0^h(h-x)\,\mathrm{d}x=\frac{1}{2}h^2.$$

当 $n=3$ 时，$T_3$ 的体积为

$$\iiint_{T_3}\mathrm{d}x\mathrm{d}y\mathrm{d}z=\int_0^h\mathrm{d}x\iint_{\substack{y+z\leqslant h-x\\ y\geqslant 0,\ z\geqslant 0}}\mathrm{d}y\mathrm{d}z=\int_0^h\frac{(h-x)^2}{2}\,\mathrm{d}x=\frac{h^3}{3!}.$$

设 $T_{n-1}$ 的体积为

$$\int_{T_{n-1}}\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_{n-1}=\frac{h^{n-1}}{(n-1)!},$$

则利用上式得 $T_n$ 的体积为

$$\int_{T_n}\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n=\int_0^h\mathrm{d}x_1\iint_{\substack{x_2\geqslant 0,\ x_3\geqslant 0,\ \cdots,\ x_n\geqslant 0\\ x_2+x_3+\cdots+x_n\leqslant h-x_1}}\mathrm{d}x_2\mathrm{d}x_3\cdots\mathrm{d}x_n=\int_0^h\frac{(h-x_1)^{n-1}}{(n-1)!}\,\mathrm{d}x_1=\frac{h^n}{n!}.$$

#### 习题（p218–219）

**习题 1** @218

证明重积分的性质 8。

**习题 2** @218

根据二重积分的性质，比较下列积分的大小：

(1) $\displaystyle\iint_D (x+y)^2\,\mathrm{d}x\mathrm{d}y$ 与 $\displaystyle\iint_D (x+y)^3\,\mathrm{d}x\mathrm{d}y$，

其中 $D$ 为 $x$ 轴、$y$ 轴与直线 $x+y=1$ 所围的区域；

(2) $\displaystyle\iint_D \ln(x+y)\,\mathrm{d}x\mathrm{d}y$ 与 $\displaystyle\iint_D [\ln(x+y)]^2\,\mathrm{d}x\mathrm{d}y$，

其中 $D$ 为闭矩形 $[3,5]\times[0,1]$。

**习题 3** @218

利用重积分的性质估计下列重积分的值：

(1) $\displaystyle\iint_D xy(x+y)\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 为闭矩形 $[0,1]\times[0,1]$；

(2) $\displaystyle\iint_D \frac{\mathrm{d}x\mathrm{d}y}{100+\cos^2 x+\cos^2 y}$，其中 $D$ 为区域 $\{(x,y)\mid |x|+|y|\leqslant 10\}$；

(3) $\displaystyle\iiint_\Omega \frac{\mathrm{d}x\mathrm{d}y\mathrm{d}z}{1+x^2+y^2+z^2}$，其中 $\Omega$ 为单位球 $\{(x,y,z)\mid x^2+y^2+z^2\leqslant 1\}$。

**习题 4** @218

计算下列重积分：

(1) $\displaystyle\iint_D (x^3+3x^2y+y^3)\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 为闭矩形 $[0,1]\times[0,1]$；

(2) $\displaystyle\iint_D xy\,e^{x^2+y^2}\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 为闭矩形 $[a,b]\times[c,d]$；

(3) $\displaystyle\iiint_\Omega \frac{\mathrm{d}x\mathrm{d}y\mathrm{d}z}{(x+y+z)^3}$，其中 $\Omega$ 为长方体 $[1,2]\times[1,2]\times[1,2]$。

**习题 5** @219

在下列积分中改变累次积分的次序：

(1) $\displaystyle\int_a^b \mathrm{d}x\int_a^x f(x,y)\,\mathrm{d}y\quad (a<b)$；

(2) $\displaystyle\int_0^{2a}\mathrm{d}x\int_{\sqrt{2ax-x^2}}^{\sqrt{2ax}} f(x,y)\,\mathrm{d}y\quad (a>0)$；

(3) $\displaystyle\int_0^{2\pi}\mathrm{d}x\int_0^{\sin x} f(x,y)\,\mathrm{d}y$；

(4) $\displaystyle\int_0^1 \mathrm{d}y\int_0^{2y} f(x,y)\,\mathrm{d}x+\int_1^3 \mathrm{d}y\int_0^{3-y} f(x,y)\,\mathrm{d}x$；

(5) $\displaystyle\int_0^1 \mathrm{d}x\int_0^{1-x}\mathrm{d}y\int_0^{x+y} f(x,y,z)\,\mathrm{d}z$（改成按 $y$ 方向、$x$ 方向、$z$ 方向的次序积分）；

(6) $\displaystyle\int_{-1}^1 \mathrm{d}x\int_{-\sqrt{1-x^2}}^{\sqrt{1-x^2}}\mathrm{d}y\int_{\sqrt{x^2+y^2}}^1 f(x,y,z)\,\mathrm{d}z$（改成按 $x$ 方向、$y$ 方向、$z$ 方向的次序积分）。

**习题 6** @219

计算下列重积分：

(1) $\displaystyle\iint_D xy^2\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 为抛物线 $y^2=2px$ 和直线 $x=\frac{p}{2}\ (p>0)$ 所围的区域；

(2) $\displaystyle\iint_D \frac{\mathrm{d}x\mathrm{d}y}{\sqrt{2a-x}}\quad (a>0)$，其中 $D$ 为圆心在 $(a,a)$、半径为 $a$ 并且和坐标轴相切的圆周上较短的一段弧和坐标轴所围的区域；

(3) $\displaystyle\iint_D e^{x+y}\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 为区域 $\{(x,y)\mid |x|+|y|\leqslant 1\}$；

(4) $\displaystyle\iint_D (x^2+y^2)\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 为直线 $y=x$，$y=x+a$，$y=a$ 和 $y=3a\ (a>0)$ 所围的区域；

(5) $\displaystyle\iint_D y\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 为摆线的一拱 $x=a(t-\sin t)$，$y=a(1-\cos t)\ (0\leqslant t\leqslant 2\pi)$ 与 $x$ 轴所围的区域；

(6) $\displaystyle\iint_D y\left[1+xe^{\frac{1}{2}(x^2+y^2)}\right]\mathrm{d}x\mathrm{d}y$，其中 $D$ 为直线 $y=x$，$y=-1$ 和 $x=1$ 所围的区域；

(7) $\displaystyle\iint_D x^2y\,\mathrm{d}x\mathrm{d}y$，其中 $D=\{(x,y)\mid x^2+y^2\geqslant 2x,\ 0\leqslant x\leqslant 2,\ 0\leqslant y\leqslant x\}$；

(8) $\displaystyle\iiint_\Omega xy^2z^3\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为曲面 $z=xy$，平面 $y=x$，$x=1$ 和 $z=0$ 所围的区域；

(9) $\displaystyle\iiint_\Omega \frac{\mathrm{d}x\mathrm{d}y\mathrm{d}z}{(1+x+y+z)^3}$，其中 $\Omega$ 为平面 $x=0$，$y=0$，$z=0$ 和 $x+y+z=1$ 所围成的四面体；

(10) $\displaystyle\iiint_\Omega z\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为抛物面 $z=x^2+y^2$ 与平面 $z=h\ (h>0)$ 所围的区域；

(11) $\displaystyle\iiint_\Omega z^2\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为球体 $x^2+y^2+z^2\leqslant R^2$ 和 $x^2+y^2+z^2\leqslant 2Rz\ (R>0)$ 的公共部分；

(12) $\displaystyle\iiint_\Omega x^2\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为椭球体 $\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}\leqslant 1$。

**习题 7** @219

设平面薄片所占的区域是由直线 $x+y=2$，$y=x$ 和 $x$ 轴所围成，它的面密度为 $\rho(x,y)=x^2+y^2$，求这个薄片的质量。

**习题 8** @219

求抛物线 $y^2=2px+p^2$ 与 $y^2=-2qx+q^2\ (p,q>0)$ 所围图形的面积。

### 13.3 重积分的变量代换（p219–234）

**注 (曲线坐标与坐标变换)** @219

设 $U$ 为 $uv$ 平面上的开集，$V$ 是 $xy$ 平面上开集，映射

$$T:\quad x=x(u,v),\qquad y=y(u,v)$$

是 $U$ 到 $V$ 的一个一一对应，它的逆变换记为 $T^{-1}:u=u(x,y),\ v=v(x,y)$。

在 $U$ 中取直线 $u=u_0$，就相应得到 $xy$ 平面上的一条曲线

$$x=x(u_0,v),\qquad y=y(u_0,v),$$

我们称之为 **$v$-曲线**；同样，取直线 $v=v_0$，就相应得到 $xy$ 平面上的 **$u$-曲线**，

$$x=x(u,v_0),\qquad y=y(u,v_0).$$

由于映射 $T$ 是一一对应的，因此 $V$ 上的任意一点 $P$ 既可以唯一地用 $(x,y)$ 表示，也可以唯一地用 $(u,v)$ 表示。我们称 $u$-曲线和 $v$-曲线构成了**曲线坐标网**，称 $(u,v)$ 为 $P$ 的**曲线坐标**，而称 $T$ 为**坐标变换**（见图 13.3.1）。

例如，在映射 $T:x=r\cos\theta,\ y=r\sin\theta$ 下，$\theta$-曲线是一族以原点为圆心的同心圆，$r$-曲线是一族从原点出发的半射线，它们构成平面上的**极坐标网**。$(r,\theta)$ 为点 $P(x,y)$ 的极坐标，$T$ 即为**极坐标变换**。

**定理 13.3.1 (二重积分的变量代换公式)** @220

映射 $T$ 和区域 $D$ 如上假设。如果二元函数 $f(x,y)$ 在 $T(D)$ 上连续，则

$$\iint_{T(D)}f(x,y)\,\mathrm{d}x\mathrm{d}y=\iint_{D}f\bigl(x(u,v),y(u,v)\bigr)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v.$$

显然，当 $f(x,y)=1$ 时，由以上定理得

$$\iint_{D}\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v=mT(D)\quad(\text{即 }T(D)\text{ 的面积}).$$

**注 (Jacobi 行列式的几何意义)** @221

设 $T,D$ 满足本节开始时的假定，$(u_0,v_0)$ 是区域 $D$ 中的一点，$\sigma$ 是包含此点的具有分段光滑边界的小区域，并记 $d(\sigma)$ 为 $\sigma$ 的直径（见图 13.3.2），那么由定理 13.3.1 和重积分的中值定理，得

$$mT(\sigma)=\iint_{\sigma}\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|_{(r,s)}\cdot m\sigma$$

$$=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|_{(u_0,v_0)}\cdot m\sigma+o(1)\cdot m\sigma,$$

其中 $(r,s)$ 为 $\sigma$ 中一点，$o(1)$ 为当 $d(\sigma)\to0$（即 $\sigma$ 收缩到 $(u_0,v_0)$）时的无穷小量。因此

$$\lim_{d(\sigma)\to0}\frac{mT(\sigma)}{m\sigma}=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|_{(u_0,v_0)},$$

或等价地

$$mT(\sigma)\sim\left|\frac{\partial(x,y)}{\partial(u,v)}\right|_{(u_0,v_0)}\cdot m\sigma\qquad(d(\sigma)\to0).$$

这说明 Jacobi 行列式 $\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|$ 的几何意义为**面积的比例系数**。

**例 13.3.1 (用变量代换求面积)** @221

计算曲线 $(x-y)^2+x^2=a^2\ (a>0)$ 所围区域 $D$ 的面积。

**解** 作变换 $x=u,\ x-y=v$，则曲线方程对应于 $u^2+v^2=a^2$。显然这个变换将图 13.3.3 中左边的圆盘 $u^2+v^2\leqslant a^2$ 一一对应地映为右边的椭圆区域 $D$。由于

$$\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}1&0\\1&-1\end{vmatrix}=-1,$$

因此 $D$ 的面积

$$S=\iint_{D}\mathrm{d}x\mathrm{d}y=\iint_{u^2+v^2\leqslant a^2}\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v=\iint_{u^2+v^2\leqslant a^2}\mathrm{d}u\mathrm{d}v=\pi a^2.$$

**例 13.3.2 (双曲线围成图形面积)** @221

求双曲线 $xy=p$，$xy=q$ 与直线 $y=ax$，$y=bx$ 在第一象限所围图形（见图 13.3.4）的面积，其中 $q>p>0$，$b>a>0$。

**解** 在变换 $xy=u,\ \dfrac{y}{x}=v$ 下，区域 $D$ 被一一对应地映为

$$D_1=\{(u,v)\mid p\leqslant u\leqslant q,\ a\leqslant v\leqslant b\},$$

这时有 $x=\sqrt{\dfrac{u}{v}},\ y=\sqrt{uv}$，于是

$$\frac{\partial(x,y)}{\partial(u,v)}=\begin{vmatrix}\dfrac{1}{2\sqrt{uv}}&-\dfrac{1}{2}\sqrt{\dfrac{u}{v^3}}\\[3mm] \dfrac{1}{2}\sqrt{\dfrac{v}{u}}&\dfrac{1}{2}\sqrt{\dfrac{u}{v}}\end{vmatrix}=\frac{1}{2v}.$$

因此，所求面积为

$$\iint_{D}\mathrm{d}x\mathrm{d}y=\iint_{D_1}\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v=\iint_{D_1}\frac{1}{2v}\mathrm{d}u\mathrm{d}v=\frac{1}{2}\int_{p}^{q}\mathrm{d}u\int_{a}^{b}\frac{1}{v}\mathrm{d}v=\frac{1}{2}(q-p)\ln\frac{b}{a}.$$

**例 13.3.3 (极坐标下的二重积分)** @222

计算 $\displaystyle\iint_{D}\sin\bigl(\pi\sqrt{x^2+y^2}\bigr)\mathrm{d}x\mathrm{d}y$，其中 $D=\{(x,y)\mid x^2+y^2\leqslant1\}$。

**解** 引入极坐标变换 $x=r\cos\theta,\ y=r\sin\theta$，那么 $D$ 对应于区域 $D_1=\{(r,\theta)\mid 0\leqslant r\leqslant1,\ 0\leqslant\theta\leqslant2\pi\}$。因此

$$\iint_{D}\sin\bigl(\pi\sqrt{x^2+y^2}\bigr)\mathrm{d}x\mathrm{d}y=\iint_{D_1}(\sin\pi r)\left|\frac{\partial(x,y)}{\partial(r,\theta)}\right|\mathrm{d}r\mathrm{d}\theta$$

$$=\iint_{D_1}(\sin\pi r)r\,\mathrm{d}r\mathrm{d}\theta=\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{1}(\sin\pi r)r\,\mathrm{d}r=2.$$

严格说来，由于极坐标变换在原点与正实轴上不是一对一的，在应用变量代换公式时，应该去掉原点与正实轴，也就是说，应该用以下方法来计算（积分区域如图 13.3.5）：

$$\iint_{D}\sin\bigl(\pi\sqrt{x^2+y^2}\bigr)\mathrm{d}x\mathrm{d}y=\lim_{\varepsilon\to0}\iint_{\substack{\varepsilon\leqslant\sqrt{x^2+y^2}\leqslant1\\ \varepsilon\leqslant\theta\leqslant2\pi-\varepsilon}}\sin\bigl(\pi\sqrt{x^2+y^2}\bigr)\mathrm{d}x\mathrm{d}y$$

$$=\lim_{\varepsilon\to0}\iint_{\substack{\varepsilon\leqslant r\leqslant1\\ \varepsilon\leqslant\theta\leqslant2\pi-\varepsilon}}(\sin\pi r)r\,\mathrm{d}r\mathrm{d}\theta=\lim_{\varepsilon\to0}\left(2\pi-2\varepsilon\right)\left[-\frac{r}{\pi}\cos\pi r+\frac{\sin\pi r}{\pi^2}\right]\Bigg|_{\varepsilon}^{1}=2.$$

这种方法的实质就是，在原积分区域 $D$ 上适当挖掉一个（或几个）包含非一一对应点集的小区域，从而得到一个区域 $D_1$，再将被积函数在 $D$ 上的积分看作在 $D_1$ 上的积分当 $D_1$ 趋于 $D$ 时的极限。但在了解这种原理之后，就不必每次都照此办理，可直接仿照第一种方法直接计算。

**例 13.3.4 (抛物面与锥面围成体积)** @223

求抛物面 $x^2+y^2=az$ 和锥面 $z=2a-\sqrt{x^2+y^2}\ (a>0)$ 所围成立体（见图 13.3.6）的体积。

**解** 易求得两曲面的交线在 $xy$ 平面的投影的方程为 $x^2+y^2=a^2$。设 $D=\{(x,y)\mid x^2+y^2\leqslant a^2\}$，于是利用极坐标变换得到所求立体的体积为

$$\iint_{D}\left[2a-\sqrt{x^2+y^2}-\left(\frac{x^2+y^2}{a}\right)\right]\mathrm{d}x\mathrm{d}y=\iint_{\substack{0\leqslant r\leqslant a\\ 0\leqslant\theta\leqslant2\pi}}\left(2a-r-\frac{r^2}{a}\right)r\,\mathrm{d}r\mathrm{d}\theta$$

$$=\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{a}\left(2a-r-\frac{r^2}{a}\right)r\,\mathrm{d}r=2\pi\int_{0}^{a}\left(2a-r-\frac{r^2}{a}\right)r\,\mathrm{d}r=\frac{5}{6}\pi a^3.$$

**例 13.3.5 (广义极坐标求面积)** @223

求曲线 $\left(\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}\right)^2=\dfrac{xy}{c^2}\ (a,b,c>0)$ 所围图形（见图 13.3.7）的面积。

**解** 由曲线的方程可以看出，该曲线在第一、三象限上，且关于原点对称。因此只需计算该曲线所围图形在第一象限的部分的面积，再乘以 $2$ 就是整个图形的面积。设该图形在第一象限的部分为 $D$。这个方程中有 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}$ 项，因此引入广义极坐标

$$x=ar\cos\theta,\qquad y=br\sin\theta.$$

这个变换的 Jacobi 行列式为

$$\frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}a\cos\theta&-ar\sin\theta\\ b\sin\theta&br\cos\theta\end{vmatrix}=abr.$$

在 $r\theta$ 平面上这条曲线的像的方程是

$$r^2=\frac{ab}{c^2}\sin\theta\cos\theta,$$

且 $D$ 所对应的区域为

$$D_1=\left\{(r,\theta)\ \middle|\ 0\leqslant\theta\leqslant\frac{\pi}{2},\ 0\leqslant r\leqslant\sqrt{\frac{ab}{c^2}\sin\theta\cos\theta}\right\}.$$

因此所求的面积为

$$2\iint_{D}\mathrm{d}x\mathrm{d}y=2\iint_{D_1}abr\,\mathrm{d}r\mathrm{d}\theta=2\int_{0}^{\frac{\pi}{2}}\mathrm{d}\theta\int_{0}^{\sqrt{\frac{ab}{c^2}\sin\theta\cos\theta}}abr\,\mathrm{d}r=\frac{a^2b^2}{c^2}\int_{0}^{\frac{\pi}{2}}\sin\theta\cos\theta\,\mathrm{d}\theta=\frac{a^2b^2}{2c^2}.$$

**定义 13.3.1 (本原映射)** @224

形如

$$T_x:x=x(u,v)=u,\qquad y=y(u,v)$$

或

$$T_y:x=x(u,v),\qquad y=y(u,v)=v$$

的映射称为**本原映射**。

**引理 13.3.1 (本原映射的雅可比关系)** @224

设 $T$ 为本原映射，则对于每个属于 $B_n$ 的小矩形 $R$，等式

$$mT(R)=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|_{(\tilde u,\tilde v)}mR$$

成立，这里 $(\tilde u,\tilde v)$ 为 $R$ 上某一点。

**引理 13.3.2 (本原映射的换元公式)** @226

设 $T$ 为本原映射，二元函数 $f(x,y)$ 在 $T(D)$ 上连续，则

$$\iint_{T(D)}f(x,y)\,\mathrm{d}x\mathrm{d}y=\iint_{D}f\bigl(x(u,v),y(u,v)\bigr)\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v.$$

**引理 13.3.3 (本原映射的复合分解)** @227

若 $T$ 满足定理 13.3.1 的假设，则对于任意 $Q_0=(u_0,v_0)\in U$，$T$ 在 $Q_0$ 附近可以表示成 $2$ 个具有连续导数的、一一对应的本原映射的复合。

**定理 13.3.2 (多重积分的变量代换)** @228

设 $\Omega$ 为 $U$ 中具有分片光滑边界的有界闭区域，映射 $T$ 和区域 $\Omega$ 如上假设。如果 $f(y_1,y_2,\cdots,y_n)$ 是 $T(\Omega)$ 上的连续函数，那么变量代换公式

$$\int_{T(\Omega)}f(y_1,y_2,\cdots,y_n)\,\mathrm{d}y_1\mathrm{d}y_2\cdots\mathrm{d}y_n=\int_{\Omega}f\bigl(y_1(x),y_2(x),\cdots,y_n(x)\bigr)\left|\frac{\partial(y_1,y_2,\cdots,y_n)}{\partial(x_1,x_2,\cdots,x_n)}\right|\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n$$

成立，其中 $x=(x_1,x_2,\cdots,x_n)$。

**注 (柱面坐标与球面坐标变换)** @228

三维空间中有两种非常重要的变换，一种是**柱面坐标变换**（见图 13.3.10）

$$\begin{cases}x=r\cos\theta,\\ y=r\sin\theta,\\ z=z,\end{cases}$$

它将 $0\leqslant r<+\infty,\ 0\leqslant\theta\leqslant2\pi,\ -\infty<z<+\infty$ 映为整个 $xyz$ 空间，变换的 Jacobi 行列式为

$$\frac{\partial(x,y,z)}{\partial(r,\theta,z)}=r.$$

另一种是**球面坐标变换**（见图 13.3.11）

$$\begin{cases}x=r\sin\varphi\cos\theta,\\ y=r\sin\varphi\sin\theta,\\ z=r\cos\varphi,\end{cases}$$

它将 $0\leqslant r<+\infty,\ 0\leqslant\varphi\leqslant\pi,\ 0\leqslant\theta\leqslant2\pi$ 映为整个 $xyz$ 空间，变换的 Jacobi 行列式为

$$\frac{\partial(x,y,z)}{\partial(r,\varphi,\theta)}=r^2\sin\varphi.$$

**例 13.3.6 (柱面坐标下的三重积分)** @228

计算 $\displaystyle\iiint_{\Omega}(x^2+y^2)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为抛物面 $z=x^2+y^2$ 与平面 $z=h$ 所围的闭区域（见图 13.3.12）。

**解** 引入柱面坐标变换 $x=r\cos\theta,\ y=r\sin\theta,\ z=z$。在此变换下 $\Omega$ 对应于 $r\theta z$ 空间的区域 $\Omega_1=\{(r,\theta,z)\mid r^2\leqslant z\leqslant h,\ 0\leqslant r\leqslant\sqrt{h},\ 0\leqslant\theta\leqslant2\pi\}$，因此

$$\iiint_{\Omega}(x^2+y^2)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iiint_{\Omega_1}r^2\cdot r\,\mathrm{d}r\mathrm{d}\theta\mathrm{d}z$$

$$=\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{\sqrt{h}}r^3\mathrm{d}r\int_{r^2}^{h}\mathrm{d}z=\frac{\pi}{6}h^3.$$

**例 13.3.7 (抛物面立体的质心)** @228

求抛物面 $z=1-x^2-y^2$ 与平面 $z=0$ 所围立体 $\Omega$（见图 13.3.13）的质心。设此立体具有均匀密度 $\rho=1$。

**解** 引入柱面坐标变换 $x=r\cos\theta,\ y=r\sin\theta,\ z=z$。在此变换下 $\Omega$ 对应于 $r\theta z$ 空间的区域 $\Omega_1=\{(r,\theta,z)\mid 0\leqslant\theta\leqslant2\pi,\ 0\leqslant r\leqslant1,\ 0\leqslant z\leqslant1-r^2\}$。因此 $\Omega$ 的质量为

$$M=\iiint_{\Omega}\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iiint_{\Omega_1}r\,\mathrm{d}r\mathrm{d}\theta\mathrm{d}z=\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{1}r\,\mathrm{d}r\int_{0}^{1-r^2}\mathrm{d}z$$

$$=2\pi\int_{0}^{1}r(1-r^2)\,\mathrm{d}r=\frac{\pi}{2}.$$

记立体 $\Omega$ 的质心为 $(\bar x,\bar y,\bar z)$。由对称性可知 $\bar x=\bar y=0$。而

$$\bar z=\frac{1}{M}\iiint_{\Omega}z\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\frac{1}{M}\iiint_{\Omega_1}rz\,\mathrm{d}r\mathrm{d}\theta\mathrm{d}z=\frac{1}{M}\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{1}r\,\mathrm{d}r\int_{0}^{1-r^2}z\,\mathrm{d}z$$

$$=\frac{\pi}{M}\int_{0}^{1}r(1-r^2)^2\,\mathrm{d}r=\frac{1}{3}.$$

因此质心为 $\left(0,0,\dfrac{1}{3}\right)$。

**例 13.3.8 (球面坐标下的三重积分)** @229

计算 $\displaystyle\iiint_{\Omega}ze^{-(x^2+y^2+z^2)}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为锥面 $z=\sqrt{x^2+y^2}$ 与球面 $x^2+y^2+z^2=1$ 所围成的闭区域（见图 13.3.14）。

**解** 引入球面坐标变换 $x=r\sin\varphi\cos\theta,\ y=r\sin\varphi\sin\theta,\ z=r\cos\varphi$。在此变换下 $\Omega$ 对应于区域 $\Omega_1=\left\{(r,\varphi,\theta)\ \middle|\ 0\leqslant\theta\leqslant2\pi,\ 0\leqslant r\leqslant1,\ 0\leqslant\varphi\leqslant\dfrac{\pi}{4}\right\}$。因此

$$\iiint_{\Omega}ze^{-(x^2+y^2+z^2)}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iiint_{\Omega_1}r^3e^{-r^2}\cos\varphi\sin\varphi\,\mathrm{d}r\mathrm{d}\varphi\mathrm{d}\theta$$

$$=\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{1}r^3e^{-r^2}\mathrm{d}r\int_{0}^{\frac{\pi}{4}}\sin\varphi\cos\varphi\,\mathrm{d}\varphi=\frac{\pi}{2}\left(\frac{1}{2}-\frac{1}{e}\right).$$

**例 13.3.9 (椭球体的体积)** @229

求椭球体 $\Omega=\left\{(x,y,z)\ \middle|\ \dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}\leqslant1\right\}$ 的体积（见图 13.3.15）。

**解** 引入广义球面坐标变换 $x=ar\sin\varphi\cos\theta,\ y=br\sin\varphi\sin\theta,\ z=cr\cos\varphi$，于是 $\Omega$ 对应于区域 $\Omega_1=\{(r,\varphi,\theta)\mid 0\leqslant\theta\leqslant2\pi,\ 0\leqslant r\leqslant1,\ 0\leqslant\varphi\leqslant\pi\}$。此变换的 Jacobi 行列式为

$$\frac{\partial(x,y,z)}{\partial(r,\varphi,\theta)}=abc\,r^2\sin\varphi.$$

因此椭球的体积为

$$\iiint_{\Omega}\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iiint_{\Omega_1}abc\,r^2\sin\varphi\,\mathrm{d}r\mathrm{d}\varphi\mathrm{d}\theta=abc\int_{0}^{1}r^2\mathrm{d}r\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{\pi}\sin\varphi\,\mathrm{d}\varphi=\frac{4\pi}{3}abc.$$

**例 13.3.10 (球面坐标求立体体积)** @229

求曲面 $(x^2+y^2)^2+z^4=y$ 所围立体的体积。

**解** 由曲面的方程可以看出，该曲面位于半空间 $y\geqslant0$ 内，且分别关于 $xy$ 平面和 $yz$ 平面对称。因此只需计算它所围立体在第一卦限上的部分的体积，再乘以 $4$ 就是整个立体的体积。设该立体在第一卦限上的部分为 $\Omega$。引入球面坐标变换 $x=r\sin\varphi\cos\theta,\ y=r\sin\varphi\sin\theta,\ z=r\cos\varphi$，那么曲面方程在此变换下变为

$$r=\sqrt[3]{\frac{\sin\theta\sin\varphi}{\sin^4\varphi+\cos^4\varphi}},$$

而 $\Omega$ 对应于区域

$$\Omega_1=\left\{(r,\varphi,\theta)\ \middle|\ 0\leqslant\theta\leqslant\frac{\pi}{2},\ 0\leqslant\varphi\leqslant\frac{\pi}{2},\ 0\leqslant r\leqslant\sqrt[3]{\frac{\sin\theta\sin\varphi}{\sin^4\varphi+\cos^4\varphi}}\right\}.$$

因此所求立体的体积为

$$4\iiint_{\Omega}\mathrm{d}x\mathrm{d}y\mathrm{d}z=4\iiint_{\Omega_1}r^2\sin\varphi\,\mathrm{d}r\mathrm{d}\varphi\mathrm{d}\theta=4\int_{0}^{\frac{\pi}{2}}\mathrm{d}\theta\int_{0}^{\frac{\pi}{2}}\sin\varphi\,\mathrm{d}\varphi\int_{0}^{\sqrt[3]{\frac{\sin\theta\sin\varphi}{\sin^4\varphi+\cos^4\varphi}}}r^2\mathrm{d}r$$

$$=\frac{4}{3}\int_{0}^{\frac{\pi}{2}}\sin\theta\,\mathrm{d}\theta\int_{0}^{\frac{\pi}{2}}\frac{\sin^2\varphi}{\sin^4\varphi+\cos^4\varphi}\mathrm{d}\varphi=\frac{4}{3}\int_{0}^{\frac{\pi}{2}}\frac{\sin^2\varphi}{\sin^4\varphi+\cos^4\varphi}\mathrm{d}\varphi$$

$$=\frac{4}{3}\int_{0}^{+\infty}\frac{t^2}{1+t^4}\,\mathrm{d}t\quad(\text{令 }t=\tan\varphi)=\frac{\sqrt{2}}{3}\pi.$$

**注 ($n$ 维球面坐标变换)** @230

事实上，在 $\mathbf{R}^n\ (n\geqslant3)$ 上都可以引入球面坐标变换

$$\begin{cases}x_1=r\cos\varphi_1,\\ x_2=r\sin\varphi_1\cos\varphi_2,\\ x_3=r\sin\varphi_1\sin\varphi_2\cos\varphi_3,\\ \cdots\cdots\cdots\cdots\\ x_{n-1}=r\sin\varphi_1\sin\varphi_2\cdots\sin\varphi_{n-2}\cos\varphi_{n-1},\\ x_n=r\sin\varphi_1\sin\varphi_2\cdots\sin\varphi_{n-2}\sin\varphi_{n-1},\end{cases}$$

其中

$$0\leqslant r<+\infty,\ 0\leqslant\varphi_1\leqslant\pi,\cdots,0\leqslant\varphi_{n-2}\leqslant\pi,\ 0\leqslant\varphi_{n-1}\leqslant2\pi.$$

显然

$$x_1^2+x_2^2+\cdots+x_n^2=r^2.$$

易计算这个变换的 Jacobi 行列式为

$$J=\frac{\partial(x_1,x_2,\cdots,x_n)}{\partial(r,\varphi_1,\cdots,\varphi_{n-1})}=r^{n-1}\sin^{n-2}\varphi_1\sin^{n-3}\varphi_2\cdots\sin\varphi_{n-2}.$$

**例 13.3.11 (高维球体的体积)** @230

求 $n$ 维球体 $B_n=\{(x_1,x_2,\cdots,x_n)\mid x_1^2+x_2^2+\cdots+x_n^2\leqslant R^2\}$ 的体积 $V_n$。

**解** 在球面坐标变换下，$B_n$ 就对应于区域

$$E_n=\{(r,\varphi_1,\cdots,\varphi_{n-2},\varphi_{n-1})\mid 0\leqslant r\leqslant R,\ 0\leqslant\varphi_1\leqslant\pi,\cdots,0\leqslant\varphi_{n-2}\leqslant\pi,\ 0\leqslant\varphi_{n-1}\leqslant2\pi\},$$

因此利用球面坐标变换得

$$V_n=\int_{B_n}\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n$$

$$=\int_{E_n}r^{n-1}\sin^{n-2}\varphi_1\sin^{n-3}\varphi_2\cdots\sin^2\varphi_{n-3}\sin\varphi_{n-2}\,\mathrm{d}r\mathrm{d}\varphi_1\cdots\mathrm{d}\varphi_{n-2}\mathrm{d}\varphi_{n-1}$$

$$=\left(\int_{0}^{R}r^{n-1}\mathrm{d}r\right)\left(\int_{0}^{\pi}\sin^{n-2}\varphi_1\mathrm{d}\varphi_1\right)\cdots\left(\int_{0}^{\pi}\sin^2\varphi_{n-3}\mathrm{d}\varphi_{n-3}\right)\left(\int_{0}^{\pi}\sin\varphi_{n-2}\mathrm{d}\varphi_{n-2}\right)\left(\int_{0}^{2\pi}\mathrm{d}\varphi_{n-1}\right).$$

由于当 $k$ 为正整数时，

$$\int_{0}^{\pi}\sin^{k-1}\varphi\,\mathrm{d}\varphi=2\int_{0}^{\frac{\pi}{2}}\sin^{k-1}\varphi\,\mathrm{d}\varphi,$$

从公式

$$\int_{0}^{\frac{\pi}{2}}\sin^{n}\varphi\,\mathrm{d}\varphi=\begin{cases}\dfrac{(2m-1)!!}{(2m)!!}\dfrac{\pi}{2},&n=2m,\\[3mm] \dfrac{(2m)!!}{(2m+1)!!},&n=2m+1\end{cases}$$

即得

$$V_n=\begin{cases}\dfrac{R^{2m}}{m!}\pi^m,&n=2m,\\[3mm] \dfrac{2^{m+1}R^{2m+1}}{(2m+1)!!}\pi^m,&n=2m+1.\end{cases}$$

**例 (均匀球体的引力场模型)** @231

设有一个半径为 $a$ 的均匀球体（密度为常数 $\rho$），我们要计算它所产生的引力场，即求出它对于单位质量的质点的引力。

以球心为原点建立直角坐标系（见图 13.3.16），则球体即 $\Omega=\{(x,y,z)\mid x^2+y^2+z^2\leqslant a^2\}$。由对称性，只需考虑球体对在 $z$ 轴上的具有单位质量的质点的引力。设单位质点 $P_0$ 的位置为 $(0,0,s)$，显然，球体对质点 $P_0$ 的引力在 $x$ 与 $y$ 方向的分量 $F_x=F_y=0$。

用微元法求该引力在 $z$ 方向的分量 $F_z$。考虑球体上任一点 $P(x,y,z)$，则包含 $P$ 的体积微元 $\mathrm{d}V$ 的质量为 $\rho\,\mathrm{d}V$。它对单位质点 $P_0$ 所产生的引力的方向与 $\overrightarrow{P_0P}=x\boldsymbol{i}+y\boldsymbol{j}+(z-s)\boldsymbol{k}$ 的方向相同，因此引力方向的单位向量为

$$\boldsymbol{e}(x,y,z)=\frac{x\boldsymbol{i}+y\boldsymbol{j}+(z-s)\boldsymbol{k}}{\sqrt{x^2+y^2+(z-s)^2}}.$$

由万有引力定律，两质点之间的引力大小与这两个质点的质量的乘积成正比，与它们之间的距离的平方成反比，于是体积微元 $\mathrm{d}V$ 对单位质点 $P_0$ 的引力在 $z$ 方向的分量为

$$\mathrm{d}F_z=G\frac{z-s}{\left[x^2+y^2+(z-s)^2\right]^{3/2}}\rho\,\mathrm{d}V,$$

其中 $G$ 为万有引力常量。因此，整个球体对单位质点 $P_0$ 的引力在 $z$ 方向的分量为

$$F_z=G\rho\iiint_{\Omega}\frac{z-s}{\left[x^2+y^2+(z-s)^2\right]^{3/2}}\mathrm{d}V=G\rho\iiint_{\Omega}\frac{z-s}{\left[x^2+y^2+(z-s)^2\right]^{3/2}}\mathrm{d}x\mathrm{d}y\mathrm{d}z.$$

作球面坐标变换 $x=r\sin\varphi\cos\theta,\ y=r\sin\varphi\sin\theta,\ z=r\cos\varphi$ 就得

$$F_z=G\rho\iiint_{\Omega_1}\frac{(r\cos\varphi-s)}{(r^2+s^2-2rs\cos\varphi)^{3/2}}r^2\sin\varphi\,\mathrm{d}r\mathrm{d}\varphi\mathrm{d}\theta$$

$$=G\rho\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{a}r^2\mathrm{d}r\int_{0}^{\pi}\frac{(r\cos\varphi-s)\sin\varphi}{(r^2+s^2-2rs\cos\varphi)^{3/2}}\mathrm{d}\varphi.$$

在积分

$$I=\int_{0}^{\pi}\frac{(r\cos\varphi-s)\sin\varphi}{(r^2+s^2-2rs\cos\varphi)^{3/2}}\mathrm{d}\varphi$$

中，令 $\xi^2=r^2+s^2-2rs\cos\varphi$，那么

$$I=\frac{1}{2s^2r}\int_{|r-s|}^{r+s}\left(\frac{r^2-s^2}{\xi^2}-1\right)\mathrm{d}\xi$$

$$=-\frac{1}{2s^2r}\left(2r-\frac{r^2-s^2}{|r-s|}-|r-s|\right)=\begin{cases}0,&r>s,\\[2mm] -\dfrac{2}{s^2},&r<s.\end{cases}$$

于是

$$F_z=\begin{cases}\displaystyle G\rho\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{a}r^2\mathrm{d}r\left(-\frac{2}{s^2}\right)=-G\rho\frac{4\pi a^3}{3s^2},&s\geqslant a,\\[4mm] \displaystyle G\rho\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{s}r^2\mathrm{d}r\left(-\frac{2}{s^2}\right)=-G\rho\frac{4\pi s}{3},&s<a.\end{cases}$$

上式的物理意义是：

（1）当 $s\geqslant a$ 时，即质点在球体外或球面上，球体对质点的引力等效于将整个球体的质量 $\rho\dfrac{4\pi a^3}{3}$ 全部集中在球心时，球心对该质点的引力。这在天体力学中有很重要的应用，在考虑星球之间的引力时，常常将星球的质量看作是集中于球心来处理。

（2）当 $s<a$ 时，即质点在球体内部时，球体对质点的引力等效于一个球心与原点相同，而半径为 $s$ 的球体对该质点的引力。即，等效于将半径为 $s$ 的球体的质量 $\rho\dfrac{4\pi s^3}{3}$ 全部集中在球心时，球心对该质点的引力。

#### 习题（p233–235）

**习题 1** @233

利用极坐标计算下列二重积分：

(1) $\displaystyle\iint_D e^{-(x^2+y^2)}\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 是由圆周 $x^2+y^2=R^2\ (R>0)$ 所围区域；

(2) $\displaystyle\iint_D \sqrt{x}\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 是由圆周 $x^2+y^2=x$ 所围区域；

(3) $\displaystyle\iint_D (x+y)\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 是由圆周 $x^2+y^2=x+y$ 所围区域；

(4) $\displaystyle\iint_D \sqrt{\frac{1-x^2-y^2}{1+x^2+y^2}}\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 是由圆周 $x^2+y^2=1$ 及坐标轴所围成的在第一象限上的区域。

**习题 2** @233

求下列图形的面积：

(1) $(a_1x+b_1y+c_1)^2+(a_2x+b_2y+c_2)^2=1\quad (\delta=a_1b_2-a_2b_1\neq 0)$ 所围的区域；

(2) 由抛物线 $y^2=mx$，$y^2=nx\ (0<m<n)$，直线 $y=\alpha x$，$y=\beta x\ (0<\alpha<\beta)$ 所围的区域；

(3) 三叶玫瑰线 $(x^2+y^2)^2=a(x^3-3xy^2)\ (a>0)$ 所围的图形；

(4) 曲线 $\left(\frac{x}{h}+\frac{y}{k}\right)^4=\frac{x^2}{a^2}+\frac{y^2}{b^2}\ (h,k>0;\ a,b>0)$ 所围图形在 $x>0$，$y>0$ 的部分。

**习题 3** @233

求极限

$$\lim_{\rho\to 0}\frac{1}{\pi\rho^2}\iint_{x^2+y^2\leqslant\rho^2} f(x,y)\,\mathrm{d}x\mathrm{d}y,$$

其中 $f(x,y)$ 在原点附近连续。

**习题 4** @233

选取适当的坐标变换计算下列二重积分：

(1) $\displaystyle\iint_D (\sqrt{x}+\sqrt{y})\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 是由坐标轴及抛物线 $\sqrt{x}+\sqrt{y}=1$ 所围的区域；

(2) $\displaystyle\iint_D \left(\frac{x^2}{a^2}+\frac{y^2}{b^2}\right)\mathrm{d}x\mathrm{d}y$，其中 $D$ 是由 i) 椭圆 $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ 所围区域；ii) 圆 $x^2+y^2=R^2$ 所围的区域；

(3) $\displaystyle\iint_D y\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 是由直线 $x=-2$，$y=0$，$y=2$，以及曲线 $x=-\sqrt{2y-y^2}$ 所围的区域；

(4) $\displaystyle\iint_D e^{x+y}\,\mathrm{d}x\mathrm{d}y$，其中 $D$ 是由直线 $x+y=2$，$x=0$ 及 $y=0$ 所围的区域；

(5) $\displaystyle\iint_D \frac{(x+y)^2}{1+(x-y)^2}\,\mathrm{d}x\mathrm{d}y$，其中闭区域 $D=\{(x,y)\mid |x|+|y|\leqslant 1\}$；

(6) $\displaystyle\iint_D \frac{\sqrt{x^2+y^2}}{\sqrt{4a^2-x^2-y^2}}\,\mathrm{d}x\mathrm{d}y$，其中闭区域 $D$ 是由曲线 $y=\sqrt{a^2-x^2}-a\ (a>0)$ 和直线 $y=-x$ 所围成。

**习题 5** @234

选取适当的坐标变换计算下列三重积分：

(1) $\displaystyle\iiint_\Omega (x^2+y^2+z^2)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为球 $\{(x,y,z)\mid x^2+y^2+z^2\leqslant 1\}$；

(2) $\displaystyle\iiint_\Omega \sqrt{1-\frac{x^2}{a^2}-\frac{y^2}{b^2}-\frac{z^2}{c^2}}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为椭球 $\left\{(x,y,z)\ \middle|\ \frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}\leqslant 1\right\}$；

(3) $\displaystyle\iiint_\Omega z\sqrt{x^2+y^2}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为柱面 $y=\sqrt{2x-x^2}$ 及平面 $z=0$，$z=a\ (a>0)$ 和 $y=0$ 所围的区域；

(4) $\displaystyle\iiint_\Omega \frac{z\ln(1+x^2+y^2+z^2)}{1+x^2+y^2+z^2}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为半球 $\{(x,y,z)\mid x^2+y^2+z^2\leqslant 1,\ z\geqslant 0\}$；

(5) $\displaystyle\iiint_\Omega (x+y+z)^2\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为抛物面 $x^2+y^2=2az$ 与球面 $x^2+y^2+z^2=3a^2\ (a>0)$ 所围的区域；

(6) $\displaystyle\iiint_\Omega (x^2+y^2)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中 $\Omega$ 为平面曲线 $\begin{cases}y^2=2z,\\ x=0\end{cases}$ 绕 $z$ 轴旋转一周形成的曲面与平面 $z=8$ 所围的区域；

(7) $\displaystyle\iiint_\Omega \frac{1}{\sqrt{x^2+y^2+z^2}}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中闭区域 $\Omega=\{(x,y,z)\mid x^2+y^2+(z-1)^2\leqslant 1\}$；

(8) $\displaystyle\iiint_\Omega (x+y-z)(x-y+z)(y+z-x)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$，其中闭区域

$$\Omega=\{(x,y,z)\mid 0\leqslant x+y-z\leqslant 1,\ 0\leqslant x-y+z\leqslant 1,\ 0\leqslant y+z-x\leqslant 1\}.$$

**习题 6** @234

求球面 $x^2+y^2+z^2=R^2$ 和圆柱面 $x^2+y^2=Rx\ (R>0)$ 所围立体的体积。

**习题 7** @234

求抛物面 $z=6-x^2-y^2$ 与锥面 $z=\sqrt{x^2+y^2}$ 所围立体的体积。

**习题 8** @234

求下列曲面所围空间区域的体积：

(1) $\left(\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}\right)^2=ax\quad (a,b,c>0)$；

(2) $\left(\frac{x}{a}+\frac{y}{b}\right)^2+\left(\frac{z}{c}\right)^2=1\ (a,b,c>0)$ 与三张平面 $x=0$，$y=0$，$z=0$ 所围的在第一卦限的立体。

**习题 9** @234

设一物体在空间的表示为由曲面 $4z^2=25(x^2+y^2)$ 与平面 $z=5$ 所围成的一立体，其密度为 $\rho(x,y,z)=x^2+y^2$，求此物体的质量。

**习题 10** @234

在一个形状为旋转抛物面 $z=x^2+y^2$ 的容器内，已经盛有 $8\pi\,\mathrm{cm}^3$ 的水，现又倒入 $120\pi\,\mathrm{cm}^3$ 的水，问水面比原来升高多少厘米。

**习题 11** @235

求质量为 $M$ 的均匀薄片 $\begin{cases}x^2+y^2\leqslant a^2,\\ z=0\end{cases}$ 对 $z$ 轴上 $(0,0,c)\ (c>0)$ 点处的单位质量的质点的引力。

**习题 12** @235

已知球体 $x^2+y^2+z^2\leqslant 2Rz$，在其上任一点的密度在数量上等于该点到原点距离的平方，求球体的质量与质心。

**习题 13** @235

证明不等式

$$2\pi(\sqrt{17}-4)\leqslant \iint_{x^2+y^2\leqslant 1}\frac{\mathrm{d}x\mathrm{d}y}{\sqrt{16+\sin^2 x+\sin^2 y}}\leqslant\frac{\pi}{4}.$$

**习题 14** @235

设一元函数 $f(u)$ 在 $[-1,1]$ 上连续，证明：

$$\iint_{|x|+|y|\leqslant 1} f(x+y)\,\mathrm{d}x\mathrm{d}y=\int_{-1}^1 f(u)\,\mathrm{d}u.$$

**习题 15** @235

设一元函数 $f(u)$ 在 $[-1,1]$ 上连续。证明：

$$\iiint_\Omega f(z)\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=\pi\int_{-1}^1 f(u)(1-u^2)\,\mathrm{d}u,$$

其中 $\Omega$ 为单位球 $x^2+y^2+z^2\leqslant 1$。

**习题 16** @235

计算下列 $n$ 重积分：

(1) $\displaystyle\int_\Omega \sqrt{x_1+x_2+\cdots+x_n}\,\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n$，其中

$$\Omega=\{(x_1,x_2,\cdots,x_n)\mid x_1+x_2+\cdots+x_n\leqslant 1,\ x_i\geqslant 0,\ i=1,2,\cdots,n\};$$

(2) $\displaystyle\int_\Omega (x_1^2+x_2^2+\cdots+x_n^2)\,\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n$，

其中 $\Omega$ 为 $n$ 维球体 $\{(x_1,x_2,\cdots,x_n)\mid x_1^2+x_2^2+\cdots+x_n^2\leqslant 1\}$。

### 13.4 反常重积分（p235–243）

本节讨论两类反常重积分：无界区域上的重积分，以及无界函数（被积函数在区域内有奇点）的重积分。处理方式与一元反常积分类似，都是先在有界子区域上作正常积分，再让子区域单调地"逼近"原来的区域，取极限。

#### 无界区域上的反常重积分

设 $D$ 为平面 $\mathbb{R}^2$ 上的无界区域，它的边界是由有限条光滑曲线组成的。除非特别声明，本节总是假设 $D$ 上的函数 $f(x,y)$ 具有下述性质：它在 $D$ 中有界、在可求面积的子区域上可积。并假设所取的割线 $\Gamma$ 为一条面积为零的曲线，它将 $D$ 割出一个有界子区域，记为 $D_\Gamma$（见图 13.4.1），并记 $d(\Gamma)$ 为 $\Gamma$ 到原点的距离：

$$d(\Gamma)=\inf\left\{\sqrt{x^2+y^2}\ \middle|\ (x,y)\in\Gamma\right\}.$$

**定义 13.4.1 (无界区域的反常积分)** @235

若当 $d(\Gamma)$ 趋于无穷大，即 $D_\Gamma$ 趋于 $D$ 时，

$$\iint_{D_\Gamma}f(x,y)\,\mathrm{d}x\mathrm{d}y$$

的极限存在，就称 $f(x,y)$ 在 $D$ 上**可积**，并记

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\lim_{d(\Gamma)\to+\infty}\iint_{D_\Gamma}f(x,y)\,\mathrm{d}x\mathrm{d}y.$$

这个极限值称为 $f(x,y)$ 在 $D$ 上的**反常二重积分**，这时也称反常二重积分 $\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 收敛。如果右端的极限不存在，就称这一反常二重积分**发散**。

与一元的情形一样，为了容易入手，我们先考虑函数是非负的情况。后面将看到非负函数的反常二重积分的收敛问题具有特殊的意义。

**引理 13.4.1 (非负函数反常积分收敛)** @236

设 $f(x,y)$ 为无界区域 $D$ 上的非负函数。如果 $\{\Gamma_n\}$ 是一列曲线，它们割出的 $D$ 的有界子区域 $\{D_n\}$ 满足

$$D_1\subset D_2\subset\cdots\subset D_n\subset\cdots,\quad\text{及}\quad \lim_{n\to\infty}d(\Gamma_n)=+\infty,$$

则反常积分 $\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 在 $D$ 上收敛的充分必要条件是：数列 $\displaystyle\left\{\iint_{D_n}f(x,y)\,\mathrm{d}x\mathrm{d}y\right\}$ 收敛，且在收敛时成立

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\lim_{n\to\infty}\iint_{D_n}f(x,y)\,\mathrm{d}x\mathrm{d}y.$$

**例 13.4.1 (幂函数在无穷远敛散性)** @236

设 $D=\{(x,y)\mid a^2\le x^2+y^2<+\infty\}$（$a>0$）。记 $r=\sqrt{x^2+y^2}$，

$$f(x,y)=\frac{1}{r^{\,p}}\quad(p>0)$$

为定义在 $D$ 上的函数。证明积分 $\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 当 $p>2$ 时收敛；当 $p\le 2$ 时发散。

**解** 取 $\Gamma_\rho=\{(x,y)\mid x^2+y^2=\rho^2\}$（$\rho>a$），它割出的 $D$ 的有界部分为 $D_\rho=\{(x,y)\mid a^2\le x^2+y^2\le\rho^2\}$，因此利用极坐标变换得

$$\iint_{D_\rho}f(x,y)\,\mathrm{d}x\mathrm{d}y=\int_0^{2\pi}\mathrm{d}\theta\int_a^{\rho}r^{1-p}\,\mathrm{d}r=2\pi\int_a^{\rho}r^{1-p}\,\mathrm{d}r.$$

当 $\rho$ 趋于正无穷大时，最后一个积分当 $p>2$ 时收敛，当 $p\le 2$ 时发散。从引理 13.4.1 就得知所需的结论。

从以上推导可以看出，当 $D$ 为扇形区域

$$\{(r,\theta)\mid a\le r<+\infty,\ \alpha\le\theta\le\beta\}\quad(\alpha,\beta\in[0,2\pi])$$

时，上述结论也成立。

读者不难参照一元函数的情况导出比较判别法。

**定理 13.4.1 (比较判别法)** @237

设 $D$ 为 $\mathbb{R}^2$ 上具有分段光滑边界的无界区域，在 $D$ 上成立 $0\le f(x,y)\le g(x,y)$。那么

（1）当 $\displaystyle\iint_D g(x,y)\,\mathrm{d}x\mathrm{d}y$ 收敛时，$\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 也收敛；

（2）当 $\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 发散时，$\displaystyle\iint_D g(x,y)\,\mathrm{d}x\mathrm{d}y$ 也发散。

证明从略。

反常二重积分有一个重要特点：可积与绝对可积的概念是等价的。

**定理 13.4.2 (绝对可积与可积等价)** @237

设 $D$ 为 $\mathbb{R}^2$ 上具有分段光滑边界的无界区域，则 $f(x,y)$ 在 $D$ 上可积的充分必要条件是：$|f(x,y)|$ 在 $D$ 上可积。

**推论 13.4.1 (Cauchy 判别法)** @238

设 $D$ 为用极坐标表示的区域

$$D=\{(r,\theta)\mid a\le r<+\infty,\ \alpha\le\theta\le\beta\}\quad(\alpha,\beta\in[0,2\pi]),\ (a>0),$$

其中 $r=\sqrt{x^2+y^2}$，$f(x,y)$ 为定义在 $D$ 上的函数。则

（1）如果存在正常数 $M$，使得在 $D$ 上成立 $|f(x,y)|\le\dfrac{M}{r^{\,p}}$，则当 $p>2$ 时，$\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 收敛；

（2）如果存在正常数 $m$，使得在 $D$ 上成立 $|f(x,y)|\ge\dfrac{m}{r^{\,p}}$，则当 $p\le 2$ 时，$\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 发散。

至于如何计算，我们同样可以采用化为累次积分和变量代换的方法。如果一个反常重积分化为累次积分后，其累次积分是收敛与绝对收敛的，就可以继续计算下去，这就是下面的定理：

**定理 13.4.3 (无界矩形上的累次积分)** @239

设 $f(x,y)$ 在 $D=[a,+\infty)\times[c,+\infty)$ 上连续，且

$$\int_a^{+\infty}\mathrm{d}x\int_c^{+\infty}f(x,y)\,\mathrm{d}y\quad\text{和}\quad\int_a^{+\infty}\mathrm{d}x\int_c^{+\infty}|f(x,y)|\,\mathrm{d}y$$

都存在，则 $f(x,y)$ 在 $D$ 上可积，而且

$$\iint_{[a,+\infty)\times[c,+\infty)}f(x,y)\,\mathrm{d}x\mathrm{d}y=\int_a^{+\infty}\mathrm{d}x\int_c^{+\infty}f(x,y)\,\mathrm{d}y.$$

设一一对应映射 $T\colon D\to T(D)$

$$\begin{cases}x=x(u,v),\\ y=y(u,v)\end{cases}$$

具有连续导数，且 Jacobi 行列式 $\dfrac{\partial(x,y)}{\partial(u,v)}$ 在 $D$ 上不等于零。那么关于反常二重积分的变量代换，我们有与正常二重积分同样的公式，详细地说，就是：

**定理 13.4.4 (变量代换公式)** @239

$$\iint_{T(D)}f(x,y)\,\mathrm{d}x\mathrm{d}y=\iint_D f(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v$$

依然成立，并且等式某一边的积分收敛可以推出另一个积分收敛。

**注 (高维情形的推广)** @239

在高维情形，只要将"曲线"换为"曲面"，即可类似定义反常积分，并得到与定理 13.4.1—定理 13.4.4 相同的结论，这里不再展开了（注意：例 13.4.1 和推论 13.4.1 中的"$p>2$"和"$p\le 2$"要分别换为"$p>n$"和"$p\le n$"）。

**例 13.4.2 (指数函数的反常积分)** @239

计算

$$\iint_{0\le x\le y}e^{-(x+y)}\,\mathrm{d}x\mathrm{d}y.$$

**解** 积分区域如图 13.4.2 所示。由于被积函数是正的，因此

$$\begin{aligned}\iint_{0\le x\le y}e^{-(x+y)}\,\mathrm{d}x\mathrm{d}y&=\lim_{R\to+\infty}\iint_{0\le x\le y\le R}e^{-(x+y)}\,\mathrm{d}x\mathrm{d}y=\lim_{R\to+\infty}\int_0^R\mathrm{d}x\int_x^R e^{-(x+y)}\,\mathrm{d}y\\&=\lim_{R\to+\infty}-\int_0^R e^{-x}\cdot\left.e^{-y}\right|_x^R\mathrm{d}x=\lim_{R\to+\infty}\int_0^R\left(e^{-2x}-e^{-x-R}\right)\mathrm{d}x\\&=\lim_{R\to+\infty}\left(\frac{1}{2}\left(1-e^{-2R}\right)+e^{-2R}-e^{-R}\right)=\frac{1}{2}.\end{aligned}$$

事实上，我们已经指出，可以直接用化累次积分方法来计算，因此

$$\iint_{0\le x\le y}e^{-(x+y)}\,\mathrm{d}x\mathrm{d}y=\int_0^{+\infty}\mathrm{d}x\int_x^{+\infty}e^{-(x+y)}\,\mathrm{d}y=-\int_0^{+\infty}e^{-x}\cdot\left.e^{-y}\right|_x^{+\infty}\mathrm{d}x=\int_0^{+\infty}e^{-2x}\,\mathrm{d}x=\frac{1}{2}.$$

以后我们都采用这种方法，而省略极限过程。

**例 13.4.3 (高斯积分的计算)** @239

计算 $\displaystyle\iint_{\mathbb{R}^2}e^{-(x^2+y^2)}\,\mathrm{d}x\mathrm{d}y$，并求 $\displaystyle\int_0^{+\infty}e^{-x^2}\,\mathrm{d}x$。

**解** 利用极坐标变换 $x=r\cos\theta$，$y=r\sin\theta$，$\mathbb{R}^2$ 就变换为

$$D=\{(r,\theta)\mid 0\le r<+\infty,\ 0\le\theta\le 2\pi\}.$$

因此利用变量代换法得

$$\iint_{\mathbb{R}^2}e^{-(x^2+y^2)}\,\mathrm{d}x\mathrm{d}y=\iint_D e^{-r^2}r\,\mathrm{d}r\mathrm{d}\theta=\int_0^{2\pi}\mathrm{d}\theta\int_0^{+\infty}re^{-r^2}\,\mathrm{d}r=2\pi\int_0^{+\infty}re^{-r^2}\,\mathrm{d}r=\pi.$$

又由于 $\mathbb{R}^2=(-\infty,+\infty)\times(-\infty,+\infty)$，所以利用化累次积分法得

$$\pi=\iint_{\mathbb{R}^2}e^{-(x^2+y^2)}\,\mathrm{d}x\mathrm{d}y=\int_{-\infty}^{+\infty}\mathrm{d}x\int_{-\infty}^{+\infty}e^{-(x^2+y^2)}\,\mathrm{d}y=\int_{-\infty}^{+\infty}e^{-x^2}\,\mathrm{d}x\int_{-\infty}^{+\infty}e^{-y^2}\,\mathrm{d}y=\left(\int_{-\infty}^{+\infty}e^{-x^2}\,\mathrm{d}x\right)^2.$$

因此

$$\int_{-\infty}^{+\infty}e^{-x^2}\,\mathrm{d}x=\sqrt{\pi}.$$

所以

$$\int_0^{+\infty}e^{-x^2}\,\mathrm{d}x=\frac{\sqrt{\pi}}{2}.$$

最后一个积分叫 **Poisson 积分**，在概率统计等领域中有着重要应用。

#### 无界函数的反常重积分

设 $D$ 为 $\mathbb{R}^2$ 上的有界区域，点 $P_0\in D$，$f(x,y)$ 在 $D\setminus\{P_0\}$ 上有定义，但在点 $P_0$ 的任何去心邻域内无界。这时 $P_0$ 称为 $f$ 的**奇点**。

设 $\gamma$ 为内部含有 $P_0$ 的、面积为零的闭曲线，记 $\sigma$ 为它所包围的区域。并设二重积分

$$\iint_{D\setminus\sigma}f(x,y)\,\mathrm{d}x\mathrm{d}y$$

总是存在（除非特别说明，本节总是如此假定）。

**定义 13.4.2 (无界函数的反常积分)** @240

设 $\rho(\gamma)=\sup\{|P-P_0|\mid P\in\gamma\}$。若 $\rho(\gamma)$ 趋于零时，$\displaystyle\iint_{D\setminus\sigma}f(x,y)\,\mathrm{d}x\mathrm{d}y$ 的极限存在，就称 $f(x,y)$ 在 $D$ 上**可积**，并记

$$\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y=\lim_{\rho(\gamma)\to 0}\iint_{D\setminus\sigma}f(x,y)\,\mathrm{d}x\mathrm{d}y,$$

这个极限值称为无界函数 $f(x,y)$ 在 $D$ 上的**反常二重积分**，这时也称无界函数的反常二重积分 $\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 收敛。如果右端的极限不存在，就称这一反常二重积分**发散**。

**注 (奇线)** @240

如果函数 $f(x,y)$ 在区域 $D$ 上有**奇线** $\Gamma_0$，即 $f(x,y)$ 在 $D\setminus\Gamma_0$ 上有定义，但在任何包含曲线 $\Gamma_0$ 的区域上无界。同定义 13.4.2 一样可以定义 $f(x,y)$ 在 $D$ 上的反常二重积分。请读者自行将定义补上。

**例 13.4.4 (幂函数在奇点敛散性)** @240

设 $D=\{(x,y)\mid x^2+y^2\le a^2\}$（$a>0$）。记 $r=\sqrt{x^2+y^2}$，

$$f(x,y)=\frac{1}{r^{\,p}},\quad r\ne 0\quad(p>0)$$

为定义在 $D\setminus\{(0,0)\}$ 上的函数。证明 $\displaystyle\iint_D f(x,y)\,\mathrm{d}x\mathrm{d}y$ 当 $p<2$ 时收敛；当 $p\ge 2$ 时发散。

**解** 取 $\gamma_\rho=\{(x,y)\mid x^2+y^2=\rho^2\}$（$0<\rho\le a$），它所围的区域为 $D_\rho=\{(x,y)\mid x^2+y^2\le\rho^2\}$。因此利用极坐标变换得

$$\iint_{D\setminus D_\rho}f(x,y)\,\mathrm{d}x\mathrm{d}y=\int_0^{2\pi}\mathrm{d}\theta\int_\rho^a r^{1-p}\,\mathrm{d}r=2\pi\int_\rho^a r^{1-p}\,\mathrm{d}r.$$

当 $\rho$ 趋于零时，最后一个积分当 $p<2$ 时收敛，当 $p\ge 2$ 时发散。故由 $f(x,y)$ 的非负性，即得知所需的结论。

**例 13.4.5 (判断反常积分敛散性)** @241

判断反常重积分

$$\iint_D\frac{x-y}{(x+y)^3}\,\mathrm{d}x\mathrm{d}y$$

的敛散性，其中 $D=\{(x,y)\mid 0\le x\le 1,\ 0\le y\le 1\}$（见图 13.4.3）。

**解** 显然 $(0,0)$ 点是被积函数 $\dfrac{x-y}{(x+y)^3}$ 的奇点。

记

$$D_{\varepsilon,\delta}=\{(x,y)\mid 0\le x\le\varepsilon,\ 0\le y\le\delta\}.$$

则

$$\begin{aligned}\iint_{D\setminus D_{\varepsilon,\delta}}\frac{x-y}{(x+y)^3}\,\mathrm{d}x\mathrm{d}y&=\iint_{\substack{0\le x\le\varepsilon\\ \delta\le y\le 1}}\frac{x-y}{(x+y)^3}\,\mathrm{d}x\mathrm{d}y+\iint_{\substack{\varepsilon\le x\le 1\\ 0\le y\le\delta}}\frac{x-y}{(x+y)^3}\,\mathrm{d}x\mathrm{d}y\\&=\int_0^\varepsilon\mathrm{d}x\int_\delta^1\frac{x-y}{(x+y)^3}\,\mathrm{d}y+\int_\varepsilon^1\mathrm{d}x\int_0^\delta\frac{x-y}{(x+y)^3}\,\mathrm{d}y\\&=\int_0^\varepsilon\mathrm{d}x\int_\delta^1\left[\frac{2x}{(x+y)^3}-\frac{1}{(x+y)^2}\right]\mathrm{d}y+\int_\varepsilon^1\mathrm{d}x\int_0^\delta\left[\frac{2x}{(x+y)^3}-\frac{1}{(x+y)^2}\right]\mathrm{d}y\\&=\frac{\delta}{\varepsilon+\delta}-\frac{1}{2}.\end{aligned}$$

由于当 $\varepsilon\to 0+$，$\delta\to 0+$ 时，$\displaystyle\iint_{D\setminus D_{\varepsilon,\delta}}\frac{x-y}{(x+y)^3}\,\mathrm{d}x\mathrm{d}y$ 无极限，所以反常积分 $\displaystyle\iint_D\frac{x-y}{(x+y)^3}\,\mathrm{d}x\mathrm{d}y$ 发散。

**注 (无界函数情形的判别法)** @241

同无界区域的情形一样，比较判别法和 Cauchy 判别法也对无界函数的反常积分成立；此时可积与绝对可积的概念也是等价的；也可以用化为累次积分和变量代换的方法来计算。而且以后我们都采用直接化为累次积分的方法，而省略与例 13.4.4 和例 13.4.5 中类似的极限过程。

无界函数的反常积分的概念也可以推广到高维空间去，这里不详述了。

**例 13.4.6 (极坐标计算反常积分)** @241

计算

$$\iint_D\frac{\mathrm{d}x\mathrm{d}y}{\sqrt{x^2+y^2}},$$

其中 $D=\{(x,y)\mid x^2+y^2\le x\}$。

**解** 利用极坐标变换，$D$ 就对应于 $D_1=\left\{(r,\theta)\ \middle|\ -\dfrac{\pi}{2}\le\theta\le\dfrac{\pi}{2},\ 0\le r\le\cos\theta\right\}$（见图 13.4.4），因此

$$\iint_D\frac{\mathrm{d}x\mathrm{d}y}{\sqrt{x^2+y^2}}=\iint_{D_1}\mathrm{d}r\mathrm{d}\theta=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\mathrm{d}\theta\int_0^{\cos\theta}\mathrm{d}r=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos\theta\,\mathrm{d}\theta=2.$$

注意这里的反常积分通过变量代换变成了正常积分。

**例 13.4.7 (奇点处的反常积分)** @242

计算

$$\iint_D\frac{xy}{(x^2+y^2)^{3/2}}\,\mathrm{d}x\mathrm{d}y,$$

其中 $D=\{(x,y)\mid 0\le x\le 1,\ 0\le y\le 1\}$。

**解**

$$\iint_D\frac{xy}{(x^2+y^2)^{3/2}}\,\mathrm{d}x\mathrm{d}y=\int_0^1\mathrm{d}x\int_0^1\frac{xy}{(x^2+y^2)^{3/2}}\,\mathrm{d}y=\int_0^1\left(1-\frac{x}{\sqrt{1+x^2}}\right)\mathrm{d}x=2-\sqrt{2}.$$

**例 13.4.8 (用重积分计算定积分)** @242

计算

$$I=\int_0^1\frac{\arctan x}{x\sqrt{1-x^2}}\,\mathrm{d}x.$$

**解** 由于

$$\frac{\arctan x}{x}=\int_0^1\frac{\mathrm{d}y}{1+x^2y^2},$$

所以

$$I=\int_0^1\mathrm{d}x\int_0^1\frac{\mathrm{d}y}{(1+x^2y^2)\sqrt{1-x^2}}.$$

利用反常重积分

$$\iint_{[0,1]\times[0,1]}\frac{1}{(1+x^2y^2)\sqrt{1-x^2}}\,\mathrm{d}x\mathrm{d}y$$

化为累次积分的方法，可以得到

$$\begin{aligned}I&=\int_0^1\mathrm{d}x\int_0^1\frac{\mathrm{d}y}{(1+x^2y^2)\sqrt{1-x^2}}=\iint_{[0,1]\times[0,1]}\frac{\mathrm{d}x\mathrm{d}y}{(1+x^2y^2)\sqrt{1-x^2}}\\&=\int_0^1\mathrm{d}y\int_0^1\frac{\mathrm{d}x}{(1+x^2y^2)\sqrt{1-x^2}}.\end{aligned}$$

而对于积分 $\displaystyle\int_0^1\frac{\mathrm{d}x}{(1+x^2y^2)\sqrt{1-x^2}}$ 作变量代换 $x=\cos\theta$ 得

$$\int_0^1\frac{\mathrm{d}x}{(1+x^2y^2)\sqrt{1-x^2}}=\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}\theta}{1+y^2\cos^2\theta}=\frac{1}{\sqrt{1+y^2}}\arctan\left.\frac{\tan\theta}{\sqrt{1+y^2}}\right|_0^{\frac{\pi}{2}}=\frac{\pi}{2}\cdot\frac{1}{\sqrt{1+y^2}}.$$

于是

$$I=\frac{\pi}{2}\int_0^1\frac{1}{\sqrt{1+y^2}}\,\mathrm{d}y=\frac{\pi}{2}\ln(1+\sqrt{2}).$$

**例 13.4.9 (球面坐标下的反常积分)** @242

计算

$$\iiint_{\Omega}\frac{\mathrm{d}x\mathrm{d}y\mathrm{d}z}{\sqrt{1-x^2-y^2-z^2}},$$

其中 $\Omega=\{(x,y,z)\mid x^2+y^2+z^2\le 1\}$。

**解** 利用球面坐标变换 $x=r\sin\varphi\cos\theta$，$y=r\sin\varphi\sin\theta$，$z=r\cos\varphi$，这时 $\Omega$ 对应于 $\Omega_1=\{(r,\varphi,\theta)\mid 0\le r\le 1,\ 0\le\theta\le 2\pi,\ 0\le\varphi\le\pi\}$，因此

$$\iiint_{\Omega}\frac{\mathrm{d}x\mathrm{d}y\mathrm{d}z}{\sqrt{1-x^2-y^2-z^2}}=\iiint_{\Omega_1}\frac{r^2\sin\varphi}{\sqrt{1-r^2}}\,\mathrm{d}r\mathrm{d}\varphi\mathrm{d}\theta=\int_0^{2\pi}\mathrm{d}\theta\int_0^{\pi}\sin\varphi\,\mathrm{d}\varphi\int_0^1\frac{r^2}{\sqrt{1-r^2}}\,\mathrm{d}r=\pi^2.$$

注意这时被积函数的奇线在边界上。

还可用另一种方法计算这个反常积分，并且可以推广到高维，如下所示：当 $n\ge 2$ 时，

$$\begin{aligned}I&=\int_{x_1^2+x_2^2+\cdots+x_n^2\le 1}\frac{\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n}{\sqrt{1-x_1^2-x_2^2-\cdots-x_n^2}}\\&=\int_{x_1^2+x_2^2+\cdots+x_{n-1}^2\le 1}\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_{n-1}\int_{-\sqrt{1-x_1^2-\cdots-x_{n-1}^2}}^{\sqrt{1-x_1^2-\cdots-x_{n-1}^2}}\frac{\mathrm{d}x_n}{\sqrt{1-x_1^2-x_2^2-\cdots-x_n^2}}\\&=\pi\int_{x_1^2+x_2^2+\cdots+x_{n-1}^2\le 1}\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_{n-1}=\begin{cases}\dfrac{1}{m!}\pi^{m+1}, & n=2m+1,\\[4pt]\dfrac{2^m}{(2m-1)!!}\pi^{m}, & n=2m.\end{cases}\end{aligned}$$

这里利用了

$$\int_{-a}^{a}\frac{\mathrm{d}u}{\sqrt{a^2-u^2}}=\pi$$

和上节例 13.3.11 的结果。

#### 习题（p243–244）

**习题 1** @243

讨论下列反常重积分的敛散性：

(1) $\displaystyle\iint_{\mathbb{R}^2}\frac{\mathrm{d}x\mathrm{d}y}{(1+|x|^p)(1+|y|^q)}$；

(2) $\displaystyle\iint_D \frac{\varphi(x,y)}{(1+x^2+y^2)^p}\,\mathrm{d}x\mathrm{d}y$，$D=\{(x,y)\mid 0\leqslant y\leqslant 1\}$，而且 $0<m\leqslant|\varphi(x,y)|\leqslant M\ (m,M$ 为常数$)$；

(3) $\displaystyle\iint_{x^2+y^2\leqslant 1}\frac{\varphi(x,y)}{(1-x^2-y^2)^p}\,\mathrm{d}x\mathrm{d}y$，其中 $\varphi(x,y)$ 满足与上题同样的条件；

(4) $\displaystyle\iint_{[0,a]\times[0,a]}\frac{\mathrm{d}x\mathrm{d}y}{|x-y|^p}$；

(5) $\displaystyle\iiint_{x^2+y^2+z^2\leqslant 1}\frac{\mathrm{d}x\mathrm{d}y\mathrm{d}z}{(x^2+y^2+z^2)^p}$。

**习题 2** @243

计算下列反常重积分：

(1) $\displaystyle\iint_D \frac{\mathrm{d}x\mathrm{d}y}{x^py^q}$，其中 $D=\{(x,y)\mid xy\geqslant 1,\ x\geqslant 1\}$，且 $p>q>1$；

(2) $\displaystyle\int_{\frac{x^2}{a^2}+\frac{y^2}{b^2}\geqslant 1} e^{-\left(\frac{x^2}{a^2}+\frac{y^2}{b^2}\right)}\,\mathrm{d}x\mathrm{d}y$；

(3) $\displaystyle\iiint_{\mathbb{R}^3} e^{-(x^2+y^2+z^2)}\,\mathrm{d}x\mathrm{d}y\mathrm{d}z$。

**习题 3** @244

设 $D$ 是由第一象限内的抛物线 $y=x^2$，圆周 $x^2+y^2=1$ 以及 $x$ 轴所围的平面区域，证明 $\displaystyle\iint_D \frac{\mathrm{d}x\mathrm{d}y}{x^2+y^2}$ 收敛。

**习题 4** @244

判别反常重积分

$$I=\iint_{\mathbb{R}^2}\frac{\mathrm{d}x\mathrm{d}y}{(1+x^2)(1+y^2)}$$

是否收敛。如果收敛，求其值。

**习题 5** @244

设 $F(t)=\displaystyle\iint_{\substack{0\leqslant x\leqslant t\\ 0\leqslant y\leqslant 1}} e^{-\frac{t}{x^2}}\,\mathrm{d}x\mathrm{d}y$，求 $F'(t)$。

**习题 6** @244

设函数 $f(x)$ 在 $[0,a]$ 上连续，证明：

$$\iint_{0\leqslant y\leqslant x\leqslant a}\frac{f(y)}{\sqrt{(a-x)(x-y)}}\,\mathrm{d}x\mathrm{d}y=\pi\int_0^a f(x)\,\mathrm{d}x.$$

**习题 7** @244

计算积分 $\displaystyle\int_{\mathbb{R}^n} e^{-(x_1^2+x_2^2+\cdots+x_n^2)}\,\mathrm{d}x_1\mathrm{d}x_2\cdots\mathrm{d}x_n$。

### 13.5 微分形式（p244–250）

**注 (Jacobi 行列式的符号意义)** @244

在二重积分变量代换公式

$$\iint_{T(D)}f(x,y)\,\mathrm{d}x\mathrm{d}y=\iint_{D}f(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v$$

中已经指出，加了绝对值的 Jacobi 行列式 $\left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|$ 的几何意义是 $xy$ 平面上的面积微元 $\mathrm{d}x\mathrm{d}y$ 与 $uv$ 平面上的面积微元 $\mathrm{d}u\mathrm{d}v$ 之间的比例系数。那么，不加绝对值的 Jacobi 行列式 $\dfrac{\partial(x,y)}{\partial(u,v)}$ 的几何意义又是什么？一个顺理成章的回答是：它代表**带符号的**面积微元之间的比例系数。带符号的面积称为**有向面积**（oriented area）。

**定义 (有向面积)** @244

设 $\boldsymbol{a}=(a_1,a_2)$，$\boldsymbol{b}=(b_1,b_2)$ 为平面 $\mathbf{R}^2$ 上两个线性无关向量，$\Pi$ 为由 $\boldsymbol{a}$ 和 $\boldsymbol{b}$ 张成的平行四边形。规定：如果从向量 $\boldsymbol{a}$ 出发在 $\Pi$ 中旋转到 $\boldsymbol{b}$ 是逆时针方向（即 $\boldsymbol{a}$ 的方向、$\boldsymbol{b}$ 的方向和指向读者的方向成右手定则，见图 13.5.1），这个平行四边形的面积取正值，否则取负值。这样带符号的面积就称为 $\Pi$ 的**有向面积**。

容易看出，二阶行列式

$$\begin{vmatrix}a_1&a_2\\ b_1&b_2\end{vmatrix}$$

正是由 $\boldsymbol{a}$ 和 $\boldsymbol{b}$ 张成的平行四边形 $\Pi$ 的有向面积；由解析几何知道，它的绝对值就是 $\Pi$ 在普通意义下的面积。

**例 (有向面积与极坐标)** @245

将 $\boldsymbol{a},\boldsymbol{b}$ 用极坐标表示为

$$\boldsymbol{a}=(r_1\cos\theta_1,\ r_1\sin\theta_1),\qquad \boldsymbol{b}=(r_2\cos\theta_2,\ r_2\sin\theta_2),$$

若从 $\boldsymbol{a}$ 出发在 $\Pi$ 中旋转到 $\boldsymbol{b}$ 是逆时针方向的，则有 $\theta_1<\theta_2<\theta_1+\pi$，因此

$$\begin{vmatrix}a_1&a_2\\ b_1&b_2\end{vmatrix}=r_1r_2(\cos\theta_1\sin\theta_2-\sin\theta_1\cos\theta_2)=r_1r_2\sin(\theta_2-\theta_1)>0,$$

这与 $\Pi$ 的有向面积的符号规定一致。此外，若交换 $\boldsymbol{a}$ 和 $\boldsymbol{b}$ 的位置，即从 $\boldsymbol{a}$ 出发在 $\Pi$ 中旋转到 $\boldsymbol{b}$ 是顺时针方向的，则结果反号。

**定义 (二维向量的外积)** @245

将上述运算称为向量 $\boldsymbol{a}$ 与 $\boldsymbol{b}$ 的**外积**（exterior product），记为 $\boldsymbol{a}\wedge\boldsymbol{b}$，即

$$\boldsymbol{a}\wedge\boldsymbol{b}=\begin{vmatrix}a_1&a_2\\ b_1&b_2\end{vmatrix}.$$

**命题 (外积的运算性质)** @245

外积运算具有以下性质：

（1）**反称性**

$$\boldsymbol{a}\wedge\boldsymbol{b}=-\boldsymbol{b}\wedge\boldsymbol{a},\qquad \boldsymbol{a},\boldsymbol{b}\in\mathbf{R}^2,$$

因此立即得出

$$\boldsymbol{a}\wedge\boldsymbol{a}=0,\qquad \boldsymbol{a}\in\mathbf{R}^2.$$

（2）**双线性**（分配律）

$$\boldsymbol{a}\wedge(\boldsymbol{b}+\boldsymbol{c})=\boldsymbol{a}\wedge\boldsymbol{b}+\boldsymbol{a}\wedge\boldsymbol{c},$$

$$(\boldsymbol{a}+\boldsymbol{b})\wedge\boldsymbol{c}=\boldsymbol{a}\wedge\boldsymbol{c}+\boldsymbol{b}\wedge\boldsymbol{c},$$

$$(\lambda\boldsymbol{a})\wedge\boldsymbol{b}=\boldsymbol{a}\wedge(\lambda\boldsymbol{b})=\lambda(\boldsymbol{a}\wedge\boldsymbol{b}),\qquad \boldsymbol{a},\boldsymbol{b},\boldsymbol{c}\in\mathbf{R}^2,\ \lambda\in\mathbf{R}.$$

**例 13.5.1 (一般基下的外积)** @245

设 $\boldsymbol{e}_1,\boldsymbol{e}_2$ 为 $\mathbf{R}^2$ 上的一组基（不一定要求正交），

$$\boldsymbol{a}_1=a_{11}\boldsymbol{e}_1+a_{12}\boldsymbol{e}_2,\qquad \boldsymbol{a}_2=a_{21}\boldsymbol{e}_1+a_{22}\boldsymbol{e}_2$$

是 $\mathbf{R}^2$ 中的任意两个向量，那么由外积的性质得到

$$\begin{aligned}\boldsymbol{a}_1\wedge\boldsymbol{a}_2&=(a_{11}\boldsymbol{e}_1+a_{12}\boldsymbol{e}_2)\wedge(a_{21}\boldsymbol{e}_1+a_{22}\boldsymbol{e}_2)\\ &=a_{11}a_{21}\,\boldsymbol{e}_1\wedge\boldsymbol{e}_1+a_{11}a_{22}\,\boldsymbol{e}_1\wedge\boldsymbol{e}_2+a_{12}a_{21}\,\boldsymbol{e}_2\wedge\boldsymbol{e}_1+a_{12}a_{22}\,\boldsymbol{e}_2\wedge\boldsymbol{e}_2\\ &=a_{11}a_{22}\,\boldsymbol{e}_1\wedge\boldsymbol{e}_2+a_{12}a_{21}\,\boldsymbol{e}_2\wedge\boldsymbol{e}_1\\ &=(a_{11}a_{22}-a_{12}a_{21})\,\boldsymbol{e}_1\wedge\boldsymbol{e}_2=\begin{vmatrix}a_{11}&a_{12}\\ a_{21}&a_{22}\end{vmatrix}\boldsymbol{e}_1\wedge\boldsymbol{e}_2.\end{aligned}$$

上式两端的 $\boldsymbol{a}_1\wedge\boldsymbol{a}_2$ 和 $\boldsymbol{e}_1\wedge\boldsymbol{e}_2$ 分别表示由 $\boldsymbol{a}_1,\boldsymbol{a}_2$ 和 $\boldsymbol{e}_1,\boldsymbol{e}_2$ 所张成的平行四边形的有向面积，而行列式 $\begin{vmatrix}a_{11}&a_{12}\\ a_{21}&a_{22}\end{vmatrix}$ 就是这两个有向面积之间的比例系数。若行列式大于零，说明这两个有向面积的符号相同，即从 $\boldsymbol{e}_1$ 到 $\boldsymbol{e}_2$ 的旋转方向与从 $\boldsymbol{a}_1$ 到 $\boldsymbol{a}_2$ 的旋转方向相同；若行列式小于零，说明这两个有向面积的符号相反，即从 $\boldsymbol{e}_1$ 到 $\boldsymbol{e}_2$ 的旋转方向与从 $\boldsymbol{a}_1$ 到 $\boldsymbol{a}_2$ 的旋转方向相反。

**注 (外积记号下的面积微元)** @245

由例 13.5.1 得到启发，若能将重积分变量代换公式中的微元关系

$$\mathrm{d}x\mathrm{d}y=\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\mathrm{d}u\mathrm{d}v$$

写成形式

$$\mathrm{d}x\wedge\mathrm{d}y=\frac{\partial(x,y)}{\partial(u,v)}\,\mathrm{d}u\wedge\mathrm{d}v,$$

而 $\mathrm{d}x\wedge\mathrm{d}y$ 与 $\mathrm{d}u\wedge\mathrm{d}v$ 理解为带符号的面积微元，则上式成立，就无须对变量代换的 Jacobi 行列式取绝对值了。但是，这里的 $\mathrm{d}x,\mathrm{d}y$（或 $\mathrm{d}u,\mathrm{d}v$）并非向量，因此需要引入微分形式和外积的概念。

**定义 (一次微分形式)** @245

设 $U$ 为 $\mathbf{R}^n$ 上的区域，记 $\boldsymbol{x}=(x_1,x_2,\cdots,x_n)$，$C^1(U)$ 为 $U$ 上具有连续偏导数的函数全体。将 $\{\mathrm{d}x_1,\mathrm{d}x_2,\cdots,\mathrm{d}x_n\}$ 看作一组基，其线性组合

$$a_1(\boldsymbol{x})\,\mathrm{d}x_1+a_2(\boldsymbol{x})\,\mathrm{d}x_2+\cdots+a_n(\boldsymbol{x})\,\mathrm{d}x_n,\qquad a_i(\boldsymbol{x})\in C^1(U)\ (i=1,2,\cdots,n)$$

称为**一次微分形式**，简称 **1-形式**。1-形式的全体记为 $\Lambda^1$（严格地说应为 $\Lambda^1(U)$，下同）。

对任意 $\omega,\eta\in\Lambda^1$：

$$\omega=a_1(\boldsymbol{x})\,\mathrm{d}x_1+a_2(\boldsymbol{x})\,\mathrm{d}x_2+\cdots+a_n(\boldsymbol{x})\,\mathrm{d}x_n,$$

$$\eta=b_1(\boldsymbol{x})\,\mathrm{d}x_1+b_2(\boldsymbol{x})\,\mathrm{d}x_2+\cdots+b_n(\boldsymbol{x})\,\mathrm{d}x_n,$$

分别定义 $\omega+\eta$ 和 $\lambda\omega\ (\lambda\in C^1(U))$ 为

$$\omega+\eta=(a_1(\boldsymbol{x})+b_1(\boldsymbol{x}))\,\mathrm{d}x_1+(a_2(\boldsymbol{x})+b_2(\boldsymbol{x}))\,\mathrm{d}x_2+\cdots+(a_n(\boldsymbol{x})+b_n(\boldsymbol{x}))\,\mathrm{d}x_n,$$

$$\lambda\omega=(\lambda(\boldsymbol{x})a_1(\boldsymbol{x}))\,\mathrm{d}x_1+(\lambda(\boldsymbol{x})a_2(\boldsymbol{x}))\,\mathrm{d}x_2+\cdots+(\lambda(\boldsymbol{x})a_n(\boldsymbol{x}))\,\mathrm{d}x_n.$$

上述运算显然满足交换律、结合律以及对 $C^1(U)$ 的乘法分配律。若定义 $\Lambda^1$ 中的"零元"为

$$0=0\,\mathrm{d}x_1+0\,\mathrm{d}x_2+\cdots+0\,\mathrm{d}x_n,$$

而且定义 $-\omega$ 为

$$-\omega=(-a_1(\boldsymbol{x}))\,\mathrm{d}x_1+(-a_2(\boldsymbol{x}))\,\mathrm{d}x_2+\cdots+(-a_n(\boldsymbol{x}))\,\mathrm{d}x_n,$$

那么 $\Lambda^1$ 成为 $C^1(U)$ 上的向量空间。这也说明把一个可微函数 $f$ 的全微分

$$\mathrm{d}f=\sum_{i=1}^{n}\frac{\partial f}{\partial x_i}\,\mathrm{d}x_i$$

看成 $\mathrm{d}x_1,\mathrm{d}x_2,\cdots,\mathrm{d}x_n$ 的线性组合是合理的。

**定义 (二次微分形式)** @245

在 $\{\mathrm{d}x_1,\mathrm{d}x_2,\cdots,\mathrm{d}x_n\}$ 中任取 2 个组成二元有序元，记为 $\mathrm{d}x_i\wedge\mathrm{d}x_j\ (i,j=1,2,\cdots,n)$，称为 $\mathrm{d}x_i$ 与 $\mathrm{d}x_j$ 的**外积**（暂时先将它看作一种记号）。仿照向量的外积，规定

$$\mathrm{d}x_i\wedge\mathrm{d}x_j=-\mathrm{d}x_j\wedge\mathrm{d}x_i,\qquad \mathrm{d}x_i\wedge\mathrm{d}x_i=0,\qquad i,j=1,2,\cdots,n.$$

因此共有 $\mathrm{C}_n^2$ 个有序元

$$\mathrm{d}x_i\wedge\mathrm{d}x_j,\qquad 1\leqslant i<j\leqslant n.$$

同 $\Lambda^1$ 的构造类似，以这些有序元为基就可以构造一个 $C^1(U)$ 上的向量空间 $\Lambda^2$。$\Lambda^2$ 的元素称为**二次微分形式**，简称 **2-形式**。于是 $\Lambda^2$ 的元素就可表为

$$\sum_{1\leqslant i<j\leqslant n}g_{ij}(\boldsymbol{x})\,\mathrm{d}x_i\wedge\mathrm{d}x_j,$$

这称为 2-形式的**标准形式**。

**例 13.5.2 ($\mathbf{R}^3$ 上的 2-形式)** @246

在 $\mathbf{R}^3$ 上，$\Lambda^2$ 的基为 $\mathrm{d}x_1\wedge\mathrm{d}x_2$，$\mathrm{d}x_1\wedge\mathrm{d}x_3$ 和 $\mathrm{d}x_2\wedge\mathrm{d}x_3$，而 $\mathbf{R}^3$ 上的 2-形式为

$$\sum_{1\leqslant i<j\leqslant 3}g_{ij}(\boldsymbol{x})\,\mathrm{d}x_i\wedge\mathrm{d}x_j.$$

**定义 ($k$ 次微分形式)** @246

一般地，在 $\{\mathrm{d}x_1,\mathrm{d}x_2,\cdots,\mathrm{d}x_n\}$ 中任意选取 $k$ 个组成有序元，记为

$$\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k},$$

这里 $i_1,i_2,\cdots,i_k$ 是从集合 $\{1,2,\cdots,n\}$ 中选取的任意 $k$ 个整数（同样地，也把 $\wedge$ 称为外积）。规定

$$\mathrm{d}x_{i_1}\wedge\cdots\wedge\mathrm{d}x_{i_{r-1}}\wedge\mathrm{d}x_{i_r}\wedge\cdots\wedge\mathrm{d}x_{i_k}=-\mathrm{d}x_{i_1}\wedge\cdots\wedge\mathrm{d}x_{i_r}\wedge\mathrm{d}x_{i_{r-1}}\wedge\cdots\wedge\mathrm{d}x_{i_k},\quad 1\leqslant r\leqslant k-1,$$

而且如果 $i_1,i_2,\cdots,i_k$ 中有两个是相同的，则规定 $\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k}=0$。因此共有 $\mathrm{C}_n^k$ 个有序元

$$\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k},\qquad 1\leqslant i_1<i_2<\cdots<i_k\leqslant n.$$

以这些有序元为基构造一个 $C^1(U)$ 上的向量空间 $\Lambda^k$。$\Lambda^k$ 的元素称为 **$k$ 次微分形式**，简称 **$k$-形式**。于是一般 $k$-形式就可表示为

$$\sum_{1\leqslant i_1<i_2<\cdots<i_k\leqslant n}g_{i_1i_2\cdots i_k}(\boldsymbol{x})\,\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k},$$

这称为 $k$-形式的**标准形式**。

**注 ($n$-形式的唯一基)** @246

特别地，$\Lambda^n$ 是 $C^1(U)$ 上的 $\mathrm{C}_n^n=1$ 维的向量空间，它的基为 $\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\cdots\wedge\mathrm{d}x_n$，因此一般 $n$-形式为

$$g(\boldsymbol{x})\,\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\cdots\wedge\mathrm{d}x_n,\qquad g(\boldsymbol{x})\in C^1(U).$$

**注 ($k>n$ 时的 $k$-形式)** @246

当 $k>n$ 时，$\mathrm{d}x_{i_1},\mathrm{d}x_{i_2},\cdots,\mathrm{d}x_{i_k}$ 中必有两个是相同的，因此总有 $\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k}=0$，即 $\Lambda^k=\{0\}$。

**定义 ($0$-形式)** @246

$U$ 上的具有连续偏导数的函数称为 **0-形式**，它们的全体记为 $\Lambda^0$，它也是一个向量空间，函数 $g\equiv1$ 是它的一个基。

**例 13.5.3 (化 3-形式为标准形式)** @246

在 $\mathbf{R}^3$ 上，

$$\omega=x_1\,\mathrm{d}x_2\wedge\mathrm{d}x_1-x_2\,\mathrm{d}x_3\wedge\mathrm{d}x_2+x_3\,\mathrm{d}x_2\wedge\mathrm{d}x_3+\mathrm{d}x_1\wedge\mathrm{d}x_2+x_1^2\,\mathrm{d}x_1\wedge\mathrm{d}x_3$$

的标准形式为

$$\omega=(1-x_1)\,\mathrm{d}x_1\wedge\mathrm{d}x_2+x_1^2\,\mathrm{d}x_1\wedge\mathrm{d}x_3+(x_2+x_3)\,\mathrm{d}x_2\wedge\mathrm{d}x_3.$$

**定义 (1-形式的外积)** @246

把 $\mathrm{d}x_i\wedge\mathrm{d}x_j$ 中的 $\wedge$ 理解为一种运算。先考虑任意 $\omega,\eta\in\Lambda^1$：

$$\omega=a_1(\boldsymbol{x})\,\mathrm{d}x_1+a_2(\boldsymbol{x})\,\mathrm{d}x_2+\cdots+a_n(\boldsymbol{x})\,\mathrm{d}x_n,$$

$$\eta=b_1(\boldsymbol{x})\,\mathrm{d}x_1+b_2(\boldsymbol{x})\,\mathrm{d}x_2+\cdots+b_n(\boldsymbol{x})\,\mathrm{d}x_n.$$

定义 $\omega$ 与 $\eta$ 的外积为

$$\begin{aligned}\omega\wedge\eta&=\sum_{i,j=1}^{n}a_i(\boldsymbol{x})b_j(\boldsymbol{x})\,\mathrm{d}x_i\wedge\mathrm{d}x_j\\ &=\sum_{1\leqslant i<j\leqslant n}\bigl(a_i(\boldsymbol{x})b_j(\boldsymbol{x})-a_j(\boldsymbol{x})b_i(\boldsymbol{x})\bigr)\,\mathrm{d}x_i\wedge\mathrm{d}x_j\\ &=\sum_{1\leqslant i<j\leqslant n}\begin{vmatrix}a_i(\boldsymbol{x})&a_j(\boldsymbol{x})\\ b_i(\boldsymbol{x})&b_j(\boldsymbol{x})\end{vmatrix}\mathrm{d}x_i\wedge\mathrm{d}x_j,\end{aligned}$$

它是 $\Lambda^2$ 中的元素。这样定义的外积可以推广到任意的 $\Lambda^p$ 与 $\Lambda^q$ 中去。

**定义 (外积代数 $\Lambda$ 与一般的外积)** @247

将前面的向量空间 $\Lambda^0,\Lambda^1,\cdots,\Lambda^n$ 合并为

$$\Lambda=\Lambda^0+\Lambda^1+\cdots+\Lambda^n,$$

则 $\Lambda$ 是一个 $C^1(U)$ 上的 $\mathrm{C}_n^0+\mathrm{C}_n^1+\cdots+\mathrm{C}_n^n=2^n$ 维的向量空间。它的基即为 $\Lambda^0,\Lambda^1,\cdots,\Lambda^n$ 中的基的全体，$\Lambda$ 中的元素的一般形式为

$$\omega=\omega_0+\omega_1+\cdots+\omega_n,\qquad \omega_i\in\Lambda^i,\quad i=0,1,\cdots,n.$$

在 $\Lambda$ 上引入外积运算 $\wedge$：记 $\mathrm{d}x_I=\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_p}$，$\mathrm{d}x_J=\mathrm{d}x_{j_1}\wedge\mathrm{d}x_{j_2}\wedge\cdots\wedge\mathrm{d}x_{j_q}$，则 $\mathrm{d}x_I$ 与 $\mathrm{d}x_J$ 的外积定义为

$$\mathrm{d}x_I\wedge\mathrm{d}x_J=\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_p}\wedge\mathrm{d}x_{j_1}\wedge\mathrm{d}x_{j_2}\wedge\cdots\wedge\mathrm{d}x_{j_q},$$

它是 $(p+q)$-形式。显然如果 $\mathrm{d}x_I$ 和 $\mathrm{d}x_J$ 中有公共元素，那么 $\mathrm{d}x_I\wedge\mathrm{d}x_J=0$。对于一般 $p$-形式 $\omega=\sum_I g_I(\boldsymbol{x})\,\mathrm{d}x_I$ 和 $q$-形式 $\eta=\sum_J h_J(\boldsymbol{x})\,\mathrm{d}x_J$，定义 $\omega$ 和 $\eta$ 的外积 $\omega\wedge\eta$ 为

$$\omega\wedge\eta=\sum_{I,J}g_I(\boldsymbol{x})h_J(\boldsymbol{x})\,\mathrm{d}x_I\wedge\mathrm{d}x_J,$$

它是 $(p+q)$-形式。在 $\Lambda$ 中引入外积运算后，就明白为什么在微分形式的定义中采用外积符号 $\wedge$：它把定义与运算统一起来。在外积定义中，实际上假定了 $p\geqslant1,q\geqslant1$。对于 0-形式 $f$，补充定义

$$f\omega=f\wedge\omega=\sum_I f(\boldsymbol{x})g_I(\boldsymbol{x})\,\mathrm{d}x_I,\qquad \omega\in\Lambda^p.$$

**命题 1 (次数之和超过 $n$ 的外积)** @247

设 $\omega\in\Lambda^p$，$\eta\in\Lambda^q$，则当 $p+q>n$ 时，

$$\omega\wedge\eta=0.$$

这是因为当 $p+q>n$ 时，$\{i_1,i_2,\cdots,i_p\}$ 和 $\{j_1,j_2,\cdots,j_q\}$ 必有公共元素。

**命题 2 (外积交换的符号)** @247

设 $\omega\in\Lambda^p$，$\eta\in\Lambda^q$，则

$$\omega\wedge\eta=(-1)^{pq}\,\eta\wedge\omega.$$

**推论 13.5.1 (奇次形式自乘为零)** @247

设 $\omega\in\Lambda^p$，$\omega\neq0$，则当 $p$ 为奇数时，$\omega\wedge\omega=0$。

**注 (偶次形式自乘不一定为零)** @247

当 $p$ 为偶数时，不一定成立 $\omega\wedge\omega=0$。

**例 13.5.4 ($\mathbf{R}^4$ 上的 2-形式自乘)** @247

在 $\mathbf{R}^4$ 上，如果 $\omega=\mathrm{d}x_1\wedge\mathrm{d}x_2+\mathrm{d}x_3\wedge\mathrm{d}x_4$，那么

$$\begin{aligned}\omega\wedge\omega&=(\mathrm{d}x_1\wedge\mathrm{d}x_2+\mathrm{d}x_3\wedge\mathrm{d}x_4)\wedge(\mathrm{d}x_1\wedge\mathrm{d}x_2+\mathrm{d}x_3\wedge\mathrm{d}x_4)\\ &=\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\mathrm{d}x_3\wedge\mathrm{d}x_4+\mathrm{d}x_3\wedge\mathrm{d}x_4\wedge\mathrm{d}x_1\wedge\mathrm{d}x_2\\ &=2\,\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\mathrm{d}x_3\wedge\mathrm{d}x_4.\end{aligned}$$

这时 $\omega\wedge\omega\neq0$。

**命题 3 (外积的分配律与结合律)** @248

对于任意 $\omega,\eta,\sigma\in\Lambda$，成立

分配律：

$$(\omega+\eta)\wedge\sigma=\omega\wedge\sigma+\eta\wedge\sigma,$$

$$\sigma\wedge(\omega+\eta)=\sigma\wedge\omega+\sigma\wedge\eta;$$

结合律：

$$(\omega\wedge\eta)\wedge\sigma=\omega\wedge(\eta\wedge\sigma).$$

**例 13.5.5 ($\mathbf{R}^n$ 上形式外积的系数公式)** @248

在 $\mathbf{R}^n$ 上，如果 $\omega=\sum_i f_i\,\mathrm{d}x_i$，$\eta=\sum_j g_j\,\mathrm{d}x_j$，则

$$\omega\wedge\eta=\sum_{i,j}f_ig_j\,\mathrm{d}x_i\wedge\mathrm{d}x_j=\sum_{1\leqslant i<j\leqslant n}(f_ig_j-f_jg_i)\,\mathrm{d}x_i\wedge\mathrm{d}x_j.$$

如果 $\lambda=\sum\limits_{1\leqslant j<k\leqslant n}h_{jk}\,\mathrm{d}x_j\wedge\mathrm{d}x_k$，则

$$\omega\wedge\lambda=\sum_{i,j<k}f_ih_{jk}\,\mathrm{d}x_i\wedge\mathrm{d}x_j\wedge\mathrm{d}x_k=\sum_{1\leqslant i<j<k\leqslant n}(f_ih_{jk}-f_jh_{ik}+f_kh_{ij})\,\mathrm{d}x_i\wedge\mathrm{d}x_j\wedge\mathrm{d}x_k.$$

**例 13.5.6 (映射下的面积微元)** @248

设

$$T:\ x=x(u,v),\qquad y=y(u,v)$$

为区域 $D\,(\subset\mathbf{R}^2)$ 上具有连续偏导数的映射，则

$$\mathrm{d}x=x_u\,\mathrm{d}u+x_v\,\mathrm{d}v,\qquad \mathrm{d}y=y_u\,\mathrm{d}u+y_v\,\mathrm{d}v.$$

因此

$$\begin{aligned}\mathrm{d}x\wedge\mathrm{d}y&=(x_u\,\mathrm{d}u+x_v\,\mathrm{d}v)\wedge(y_u\,\mathrm{d}u+y_v\,\mathrm{d}v)\\ &=x_uy_v\,\mathrm{d}u\wedge\mathrm{d}v+x_vy_u\,\mathrm{d}v\wedge\mathrm{d}u=(x_uy_v-x_vy_u)\,\mathrm{d}u\wedge\mathrm{d}v\\ &=\frac{\partial(x,y)}{\partial(u,v)}\,\mathrm{d}u\wedge\mathrm{d}v.\end{aligned}$$

**例 (极坐标下的有向面积微元)** @249

以极坐标变换

$$T:\ x=r\cos\theta,\qquad y=r\sin\theta$$

为例，这时

$$\mathrm{d}x\wedge\mathrm{d}y=\frac{\partial(x,y)}{\partial(r,\theta)}\,\mathrm{d}r\wedge\mathrm{d}\theta=r\,\mathrm{d}r\wedge\mathrm{d}\theta.$$

如果将 $\mathrm{d}x\wedge\mathrm{d}y$ 与 $\mathrm{d}r\wedge\mathrm{d}\theta$ 看作有向面积微元，上式就是极坐标变换下的有向面积微元之间的关系，而 $\dfrac{\partial(x,y)}{\partial(r,\theta)}=r>0$ 说明这两个有向面积微元具有相同的符号。将 $\mathrm{d}x\wedge\mathrm{d}y$ 与 $\mathrm{d}r\wedge\mathrm{d}\theta$ 分别看成正面积微元 $\mathrm{d}x\mathrm{d}y$ 与 $\mathrm{d}r\mathrm{d}\theta$，就得到变量代换公式

$$\iint_{T(D)}f(x,y)\,\mathrm{d}x\wedge\mathrm{d}y=\iint_{D}f(r\cos\theta,r\sin\theta)\,\frac{\partial(x,y)}{\partial(r,\theta)}\,\mathrm{d}r\wedge\mathrm{d}\theta.$$

**命题 (微分形式表示的重积分变量代换公式)** @249

一般地，设 $\mathbf{R}^n$ 中的坐标变换为

$$T:\ y_1=y_1(x_1,x_2,\cdots,x_n),\ y_2=y_2(x_1,x_2,\cdots,x_n),\ \cdots,\ y_n=y_n(x_1,x_2,\cdots,x_n).$$

对上式取微分，得到

$$\mathrm{d}y_i=\sum_{k}\frac{\partial y_i}{\partial x_k}\,\mathrm{d}x_k,\qquad (i=1,2,\cdots,n).$$

由此得到

$$\mathrm{d}y_1\wedge\mathrm{d}y_2\wedge\cdots\wedge\mathrm{d}y_n=\frac{\partial(y_1,y_2,\cdots,y_n)}{\partial(x_1,x_2,\cdots,x_n)}\,\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\cdots\wedge\mathrm{d}x_n.$$

这说明在坐标变换下，基本 $n$-形式之间相差的因子就是映射的 Jacobi 行列式。如果也将 $\mathrm{d}y_1\wedge\mathrm{d}y_2\wedge\cdots\wedge\mathrm{d}y_n$ 和 $\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\cdots\wedge\mathrm{d}x_n$ 分别看成坐标系 $(y_1,y_2,\cdots,y_n)$ 和坐标系 $(x_1,x_2,\cdots,x_n)$ 中的有向体积微元（$n=2$ 时为有向面积微元），那么同样成立用微分形式表示的重积分变量代换公式

$$\begin{aligned}\int_{T(D)}f(y_1,y_2,\cdots,y_n)\,\mathrm{d}y_1\wedge\mathrm{d}y_2\wedge\cdots\wedge\mathrm{d}y_n\\ =\int_{D}f(y_1(\boldsymbol{x}),y_2(\boldsymbol{x}),\cdots,y_n(\boldsymbol{x}))\,\frac{\partial(y_1,y_2,\cdots,y_n)}{\partial(x_1,x_2,\cdots,x_n)}\,\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\cdots\wedge\mathrm{d}x_n.\end{aligned}$$

以后将知道，这样做会带来很大的方便。这也是引入微分形式的目的之一。

#### 习题（p250）

**习题 1** @250

计算下列外积：

(1) $(x\,\mathrm{d}x+7z^2\,\mathrm{d}y)\wedge(y\,\mathrm{d}x-x\,\mathrm{d}y+6\,\mathrm{d}z)$；

(2) $(\cos y\,\mathrm{d}x+\cos x\,\mathrm{d}y)\wedge(\sin y\,\mathrm{d}x-\sin x\,\mathrm{d}y)$；

(3) $(6\,\mathrm{d}x\wedge\mathrm{d}y+27\,\mathrm{d}x\wedge\mathrm{d}z)\wedge(\mathrm{d}x+\mathrm{d}y+\mathrm{d}z)$。

**习题 2** @250

设

$$\omega=a_0+a_1\,\mathrm{d}x_1+a_2\,\mathrm{d}x_1\wedge\mathrm{d}x_3+a_3\,\mathrm{d}x_2\wedge\mathrm{d}x_3\wedge\mathrm{d}x_4,$$

$$\eta=b_1\,\mathrm{d}x_1\wedge\mathrm{d}x_2+b_2\,\mathrm{d}x_1\wedge\mathrm{d}x_3+b_3\,\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\mathrm{d}x_3+b_4\,\mathrm{d}x_2\wedge\mathrm{d}x_3\wedge\mathrm{d}x_4.$$

求 $\omega+\eta$ 和 $\omega\wedge\eta$。

**习题 3** @250

求

$$\begin{aligned} \omega={}&x_1\,\mathrm{d}x_1\wedge\mathrm{d}x_2+x_3\,\mathrm{d}x_2\wedge\mathrm{d}x_3+(1+x_2^2)\,\mathrm{d}x_1\wedge\mathrm{d}x_3+x_2^2\,\mathrm{d}x_3\wedge\mathrm{d}x_1\\ &+(x_3^2+x_2^2)\,\mathrm{d}x_2\wedge\mathrm{d}x_1\wedge\mathrm{d}x_3-x_1^2\,\mathrm{d}x_3\wedge\mathrm{d}x_2 \end{aligned}$$

的标准形式。

**习题 4** @250

证明外积满足分配律和结合律。

**习题 5** @250

写出微分形式 $\mathrm{d}x\wedge\mathrm{d}y\wedge\mathrm{d}z$ 在下列变换下的表达式：

(1) 柱面坐标变换

$$x=r\cos\theta,\qquad y=r\sin\theta,\qquad z=z;$$

(2) 球面坐标变换

$$x=r\sin\varphi\cos\theta,\qquad y=r\sin\varphi\sin\theta,\qquad z=r\cos\varphi.$$

**习题 6** @250

设 $\omega_j=\displaystyle\sum_{i=1}^n a_j^i\,\mathrm{d}x_i\ (j=1,2,\cdots,n)$ 为 $\mathbb{R}^n$ 上的 $1$-形式，证明

$$\omega_1\wedge\omega_2\wedge\cdots\wedge\omega_n=\det(a_j^i)\,\mathrm{d}x_1\wedge\mathrm{d}x_2\wedge\cdots\wedge\mathrm{d}x_n.$$

## 第14章 曲线积分、曲面积分与场论

### 14.1 第一类曲线积分与第一类曲面积分（p251–264）

在设计曲线形细长构件时，常常需要计算它们的质量，而构件的线密度（单位长度的质量）却是因点而异的。把构件看作空间中的一条曲线 $L$，设 $L$ 上任一点 $(x,y,z)$ 处的线密度为 $\rho(x,y,z)$，将 $L$ 分成 $n$ 个小曲线段 $L_i\ (i=1,2,\cdots,n)$，在 $L_i$ 上任取一点 $(\xi_i,\eta_i,\zeta_i)$，当每个 $L_i$ 的长度 $\Delta s_i$ 都很小时，每一小段的质量近似等于 $\rho(\xi_i,\eta_i,\zeta_i)\Delta s_i$，整个 $L$ 的质量就近似等于

$$\sum_{i=1}^{n}\rho(\xi_i,\eta_i,\zeta_i)\Delta s_i .$$

当对 $L$ 的分割越来越细（即所有小弧段的最大长度 $\lambda$ 趋于零）时，这个近似值的极限就是构件的质量。

**定义 14.1.1 (第一类曲线积分)** @251

设 $L$ 是空间 $\mathbf{R}^3$ 上一条可求长的连续曲线，其端点为 $A$ 和 $B$，函数 $f(x,y,z)$ 在 $L$ 上有界。令 $A=P_0$，$B=P_n$，在 $L$ 上从 $A$ 到 $B$ 顺序地插入分点 $P_1,P_2,\cdots,P_{n-1}$，再分别在每个小弧段 $P_{i-1}P_i$ 上任取一点 $(\xi_i,\eta_i,\zeta_i)$，并记第 $i$ 个小弧段 $P_{i-1}P_i$ 的长度为 $\Delta s_i\ (i=1,2,\cdots,n)$，作和式

$$\sum_{i=1}^{n}f(\xi_i,\eta_i,\zeta_i)\Delta s_i .$$

如果当所有小弧段的最大长度 $\lambda$ 趋于零时，这个和式的极限存在，且与分点 $P_i$ 的取法及 $P_{i-1}P_i$ 上的点 $(\xi_i,\eta_i,\zeta_i)$ 的取法无关，则称这个极限值为 $f(x,y,z)$ 在曲线 $L$ 上的**第一类曲线积分**，记为

$$\int_L f(x,y,z)\,\mathrm{d}s \quad\text{或}\quad \int_L f(P)\,\mathrm{d}s ,$$

即

$$\int_L f(x,y,z)\,\mathrm{d}s=\lim_{\lambda\to 0}\sum_{i=1}^{n}f(\xi_i,\eta_i,\zeta_i)\Delta s_i ,$$

其中 $f(x,y,z)$ 称为被积函数，$L$ 称为积分路径。在平面情形下，函数 $f(x,y)$ 在平面曲线 $L$ 上的第一类曲线积分记为 $\displaystyle\int_L f(x,y)\,\mathrm{d}s$。

**注 (构件质量的积分表示)** @252

这样，本节一开始所要求的构件质量就可表为

$$M=\int_L \rho(x,y,z)\,\mathrm{d}s .$$

从定义可以看出，第一类曲线积分与积分路径的方向无关。

**命题 (第一类曲线积分的性质：线性性与路径可加性)** @252

**性质 1（线性性）** 如果函数 $f,g$ 在 $L$ 上的第一类曲线积分存在，则对于任何常数 $\alpha,\beta$，$\alpha f+\beta g$ 在 $L$ 上的第一类曲线积分也存在，且成立

$$\int_L(\alpha f+\beta g)\,\mathrm{d}s=\alpha\int_L f\,\mathrm{d}s+\beta\int_L g\,\mathrm{d}s .$$

**性质 2（路径可加性）** 设曲线 $L$ 分成了两段 $L_1,L_2$。如果函数 $f$ 在 $L$ 上的第一类曲线积分存在，则它在 $L_1$ 和 $L_2$ 上的第一类曲线积分也存在；反之，如果函数 $f$ 在 $L_1$ 和 $L_2$ 上的第一类曲线积分存在，则它在 $L$ 上的第一类曲线积分也存在，并成立

$$\int_L f\,\mathrm{d}s=\int_{L_1}f\,\mathrm{d}s+\int_{L_2}f\,\mathrm{d}s .$$

**定理 14.1.1 (第一类曲线积分的计算公式)** @252

设 $L$ 为光滑曲线，函数 $f(x,y,z)$ 在 $L$ 上连续，则 $f(x,y,z)$ 在 $L$ 上的第一类曲线积分存在，且

$$\int_L f(x,y,z)\,\mathrm{d}s=\int_{\alpha}^{\beta}f\bigl(x(t),y(t),z(t)\bigr)\sqrt{x'^2(t)+y'^2(t)+z'^2(t)}\,\mathrm{d}t ,$$

其中 $L$ 的方程为

$$x=x(t),\quad y=y(t),\quad z=z(t),\qquad \alpha\leqslant t\leqslant\beta ,$$

$x(t),y(t),z(t)$ 具有连续导数，且 $x'(t),y'(t),z'(t)$ 不同时为零（即 $L$ 为光滑曲线），此时 $L$ 的弧长为

$$s=\int_{\alpha}^{\beta}\sqrt{x'^2(t)+y'^2(t)+z'^2(t)}\,\mathrm{d}t .$$

特别地，如果平面光滑曲线 $L$ 的方程为 $y=y(x)$，$a\leqslant x\leqslant b$，则

$$\int_L f(x,y)\,\mathrm{d}s=\int_{a}^{b}f\bigl(x,y(x)\bigr)\sqrt{1+y'^2(x)}\,\mathrm{d}x .$$

**例 14.1.1 (第一类曲线积分计算)** @253

计算 $I=\displaystyle\int_L \mathrm{e}^{\sqrt{x^2+y^2}}\,\mathrm{d}s$，其中 $L$ 为圆周 $x^2+y^2=a^2$、直线 $y=x$ 及 $x$ 轴在第一象限所围图形的边界。

**解** 由于

$$I=\int_{\overline{OA}}\mathrm{e}^{\sqrt{x^2+y^2}}\,\mathrm{d}s+\int_{\widehat{AB}}\mathrm{e}^{\sqrt{x^2+y^2}}\,\mathrm{d}s+\int_{\overline{OB}}\mathrm{e}^{\sqrt{x^2+y^2}}\,\mathrm{d}s ,$$

而线段 $\overline{OA}$ 的方程为 $y=x$，$0\leqslant x\leqslant a/\sqrt{2}$，所以

$$\int_{\overline{OA}}\mathrm{e}^{\sqrt{x^2+y^2}}\,\mathrm{d}s=\int_{0}^{a/\sqrt{2}}\mathrm{e}^{\sqrt{2}x}\sqrt{2}\,\mathrm{d}x=\mathrm{e}^{a}-1 .$$

圆弧 $\widehat{AB}$ 的参数方程为 $x=a\cos\theta$，$y=a\sin\theta$，$0\leqslant\theta\leqslant\pi/4$，所以

$$\int_{\widehat{AB}}\mathrm{e}^{\sqrt{x^2+y^2}}\,\mathrm{d}s=\int_{0}^{\pi/4}\mathrm{e}^{a}a\,\mathrm{d}\theta=\frac{\pi}{4}a\mathrm{e}^{a} .$$

线段 $\overline{OB}$ 的方程为 $y=0$，$0\leqslant x\leqslant a$，所以

$$\int_{\overline{OB}}\mathrm{e}^{\sqrt{x^2+y^2}}\,\mathrm{d}s=\int_{0}^{a}\mathrm{e}^{x}\,\mathrm{d}x=\mathrm{e}^{a}-1 .$$

因此

$$I=2\bigl(\mathrm{e}^{a}-1\bigr)+\frac{\pi}{4}a\mathrm{e}^{a} .$$

**例 14.1.2 (非均匀金属线的质量)** @254

已知一条非均匀金属线 $L$ 的方程为

$$x=\mathrm{e}^{t}\cos t,\quad y=\mathrm{e}^{t}\sin t,\quad z=\mathrm{e}^{t},\qquad 0\leqslant t\leqslant 1 ,$$

它在每点的线密度与该点到原点的距离的平方成反比，而且在点 $(1,0,1)$ 处的线密度为 $1$。求它的质量 $M$。

**解** 由题意，$L$ 在 $(x,y,z)$ 点的线密度为

$$\rho(x,y,z)=\frac{k}{x^2+y^2+z^2}=\frac{k}{2\mathrm{e}^{2t}} ,$$

其中 $k$ 为常数。由 $\rho(1,0,1)=1$ 得 $k=2$，所以 $\rho(x,y,z)=\mathrm{e}^{-2t}$。因此

$$M=\int_L \rho(x,y,z)\,\mathrm{d}s=\int_{0}^{1}\mathrm{e}^{-2t}\sqrt{3}\,\mathrm{e}^{t}\,\mathrm{d}t=\sqrt{3}\int_{0}^{1}\mathrm{e}^{-t}\,\mathrm{d}t=\sqrt{3}\bigl(1-\mathrm{e}^{-1}\bigr) .$$

**例 14.1.3 (对称性简化曲线积分)** @254

计算 $I=\displaystyle\int_L(x^2+y^2+2z)\,\mathrm{d}s$，其中 $L$ 为球面 $x^2+y^2+z^2=a^2$ 和平面 $x+y+z=0$ 的交线。

**解** 由对称性得

$$\int_L x^2\,\mathrm{d}s=\int_L y^2\,\mathrm{d}s=\int_L z^2\,\mathrm{d}s=\frac{1}{3}\int_L(x^2+y^2+z^2)\,\mathrm{d}s .$$

由于在 $L$ 上成立 $x^2+y^2+z^2=a^2$，且 $L$ 是一个半径为 $a$ 的圆周，因此

$$\int_L(x^2+y^2+z^2)\,\mathrm{d}s=\int_L a^2\,\mathrm{d}s=a^2\int_L \mathrm{d}s=2\pi a^3 .$$

同理

$$\int_L x\,\mathrm{d}s=\int_L y\,\mathrm{d}s=\int_L z\,\mathrm{d}s=\frac{1}{3}\int_L(x+y+z)\,\mathrm{d}s=\frac{1}{3}\int_L 0\,\mathrm{d}s=0 .$$

于是

$$I=\int_L(x^2+y^2+2z)\,\mathrm{d}s=\int_L x^2\,\mathrm{d}s+\int_L y^2\,\mathrm{d}s+2\int_L z\,\mathrm{d}s=\frac{4}{3}\pi a^3 .$$

#### 曲面的面积

设曲面 $\Sigma$ 的方程为

$$x=x(u,v),\quad y=y(u,v),\quad z=z(u,v),\qquad (u,v)\in D ,$$

即

$$\boldsymbol{r}(u,v)=x(u,v)\boldsymbol{i}+y(u,v)\boldsymbol{j}+z(u,v)\boldsymbol{k},\qquad (u,v)\in D ,$$

这里 $D$ 为 $uv$ 平面上具有光滑（或分段光滑）边界的有界闭区域。假设这个映射是一一对应的（这样的曲面称为**简单曲面**），且 $x,y,z$ 对 $u$ 和 $v$ 有连续偏导数，相应的 Jacobi 矩阵

$$\boldsymbol{J}=\begin{pmatrix}\dfrac{\partial x}{\partial u}&\dfrac{\partial x}{\partial v}\\[2mm]\dfrac{\partial y}{\partial u}&\dfrac{\partial y}{\partial v}\\[2mm]\dfrac{\partial z}{\partial u}&\dfrac{\partial z}{\partial v}\end{pmatrix}$$

满秩，则曲面 $\Sigma$ 为**光滑的**。

对曲面上任一点 $Q(x_0,y_0,z_0)$（$x_0=x(u_0,v_0)$，$y_0=y(u_0,v_0)$，$z_0=z(u_0,v_0)$），曲线 $\boldsymbol{r}(u,v_0)$ 就是曲面上过 $Q$ 点的 $u$-曲线，曲线 $\boldsymbol{r}(u_0,v)$ 就是曲面上过 $Q$ 点的 $v$-曲线。这两条曲线在 $Q$ 点的切向量分别为

$$\boldsymbol{r}_u(u_0,v_0)=\frac{\partial x}{\partial u}(u_0,v_0)\boldsymbol{i}+\frac{\partial y}{\partial u}(u_0,v_0)\boldsymbol{j}+\frac{\partial z}{\partial u}(u_0,v_0)\boldsymbol{k} ,$$

$$\boldsymbol{r}_v(u_0,v_0)=\frac{\partial x}{\partial v}(u_0,v_0)\boldsymbol{i}+\frac{\partial y}{\partial v}(u_0,v_0)\boldsymbol{j}+\frac{\partial z}{\partial v}(u_0,v_0)\boldsymbol{k} .$$

因此，Jacobi 矩阵满秩就保证了 $\boldsymbol{r}_u(u_0,v_0)$ 与 $\boldsymbol{r}_v(u_0,v_0)$ 线性无关，所以它们所张成的过 $Q$ 点的平面就是曲面 $\Sigma$ 在 $Q$ 点的切平面；向量 $\boldsymbol{r}_u(u_0,v_0)\times\boldsymbol{r}_v(u_0,v_0)$ 就是曲面 $\Sigma$ 在 $Q$ 点的法向量，它的模长 $\|\boldsymbol{r}_u(u_0,v_0)\times\boldsymbol{r}_v(u_0,v_0)\|$ 就是切平面上以 $\boldsymbol{r}_u(u_0,v_0)$ 和 $\boldsymbol{r}_v(u_0,v_0)$ 为邻边的平行四边形的面积。

用微元法计算曲面 $\Sigma$ 的面积：考察 $D$ 中一个小矩形 $\sigma$，它的四个顶点为

$$P_1(u_0,v_0),\quad P_2(u_0+\Delta u,v_0),\quad P_3(u_0+\Delta u,v_0+\Delta v),\quad P_4(u_0,v_0+\Delta v) ,$$

设 $\sigma$ 映为 $\Sigma$ 上的以 $Q_1,Q_2,Q_3,Q_4$ 为顶点的小曲面片 $\tilde{\sigma}$，那么

$$\overrightarrow{Q_1Q_2}=\boldsymbol{r}(u_0+\Delta u,v_0)-\boldsymbol{r}(u_0,v_0)=\boldsymbol{r}_u(u_0,v_0)\Delta u+\boldsymbol{o}(\Delta u) ,$$

$$\overrightarrow{Q_1Q_4}=\boldsymbol{r}(u_0,v_0+\Delta v)-\boldsymbol{r}(u_0,v_0)=\boldsymbol{r}_v(u_0,v_0)\Delta v+\boldsymbol{o}(\Delta v) ,$$

这里 $\boldsymbol{o}(\Delta u),\boldsymbol{o}(\Delta v)$ 表示向量，其模分别是 $\Delta u$ 和 $\Delta v$ 的高阶无穷小量。忽略高阶无穷小量后，小曲面片 $\tilde{\sigma}$ 的面积近似地等于切平面上由 $\boldsymbol{r}_u(u_0,v_0)\Delta u$ 和 $\boldsymbol{r}_v(u_0,v_0)\Delta v$ 所张成的平行四边形的面积 $\|\boldsymbol{r}_u(u_0,v_0)\times\boldsymbol{r}_v(u_0,v_0)\|\Delta u\Delta v$。因此，曲面的面积微元

$$\mathrm{d}S=\|\boldsymbol{r}_u(u_0,v_0)\times\boldsymbol{r}_v(u_0,v_0)\|\,\mathrm{d}u\,\mathrm{d}v ,$$

于是曲面的面积就是

$$S=\iint_D\|\boldsymbol{r}_u(u,v)\times\boldsymbol{r}_v(u,v)\|\,\mathrm{d}u\,\mathrm{d}v .$$

利用面积的可加性，可以将曲面的面积的计算方法推广到由有限片这样的曲面拼成的分片光滑曲面上。

**定理 14.1.2 (曲面面积与 Gauss 系数)** @256

对满足上述假设条件的曲面 $\Sigma$，它的面积为

$$S=\iint_D\sqrt{EG-F^2}\,\mathrm{d}u\,\mathrm{d}v ,$$

其中

$$E=\boldsymbol{r}_u\cdot\boldsymbol{r}_u=x_u^2+y_u^2+z_u^2 ,$$

$$F=\boldsymbol{r}_u\cdot\boldsymbol{r}_v=x_ux_v+y_uy_v+z_uz_v ,$$

$$G=\boldsymbol{r}_v\cdot\boldsymbol{r}_v=x_v^2+y_v^2+z_v^2 ,$$

它称为曲面的 **Gauss 系数**。

**注 (曲面面积公式的两种特殊情形)** @256

（1）曲面 $\Sigma$ 的方程为 $z=f(x,y)$，$(x,y)\in D$，其中 $f(x,y)$ 具有连续的偏导数，$D$ 为具有分段光滑边界的有界区域。此时 $\Sigma$ 的方程为 $\boldsymbol{r}=x\boldsymbol{i}+y\boldsymbol{j}+f(x,y)\boldsymbol{k}$，因此

$$\boldsymbol{r}_x=\boldsymbol{i}+f_x(x,y)\boldsymbol{k},\qquad \boldsymbol{r}_y=\boldsymbol{j}+f_y(x,y)\boldsymbol{k} ,$$

而 $EG-F^2=(1+f_x^2)(1+f_y^2)-(f_xf_y)^2=1+f_x^2+f_y^2$，于是 $\Sigma$ 的面积为

$$S=\iint_D\sqrt{1+f_x^2(x,y)+f_y^2(x,y)}\,\mathrm{d}x\,\mathrm{d}y .$$

（2）曲面 $\Sigma$ 的方程为 $H(x,y,z)=0$，其中 $H(x,y,z)$ 具有连续偏导数，且在 $\Sigma$ 上 $H_z(x,y,z)\neq0$。进一步假设 $\Sigma$ 在 $xy$ 平面上的投影将 $\Sigma$ 一一对应地映为具有分段光滑边界的有界区域 $D$。这时由一一对应性，从 $H(x,y,z)=0$ 就可得出 $z$ 为 $x,y$ 的函数 $z=f(x,y)$，$(x,y)\in D$。由于在 $\Sigma$ 上 $H_z(x,y,z)\neq0$，由隐函数存在定理知

$$f_x=-\frac{H_x}{H_z},\qquad f_y=-\frac{H_y}{H_z} ,$$

从而 $\Sigma$ 的面积为

$$S=\iint_D\sqrt{1+f_x^2+f_y^2}\,\mathrm{d}x\,\mathrm{d}y=\iint_D\sqrt{1+\Bigl(-\frac{H_x}{H_z}\Bigr)^2+\Bigl(-\frac{H_y}{H_z}\Bigr)^2}\,\mathrm{d}x\,\mathrm{d}y=\iint_D\frac{\|\operatorname{grad}H\|}{|H_z|}\,\mathrm{d}x\,\mathrm{d}y .$$

**例 14.1.4 (抛物面被截部分的面积)** @257

求抛物面 $z=x^2+y^2$ 被平面 $z=1$ 所割下的有界部分 $\Sigma$ 的面积。

**解** 曲面 $\Sigma$ 的方程为 $z=x^2+y^2$，$(x,y)\in D$，这里 $D$ 为曲面 $\Sigma$ 在 $xy$ 平面的投影区域 $\{(x,y)\mid x^2+y^2\leqslant1\}$。因此

$$S=\iint_D\sqrt{1+z_x^2+z_y^2}\,\mathrm{d}x\,\mathrm{d}y=\iint_D\sqrt{1+4(x^2+y^2)}\,\mathrm{d}x\,\mathrm{d}y$$

$$=\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{1}\sqrt{1+4r^2}\,r\,\mathrm{d}r=\frac{5\sqrt{5}-1}{6}\pi .$$

**例 14.1.5 (球面在锥面内的面积)** @257

设 $\Sigma$ 为球面 $x^2+y^2+z^2=2Rz$ 包含在锥面 $z^2=3(x^2+y^2)$ 内的部分，求它的面积。

**解法一** 在球面坐标

$$x=r\sin\varphi\cos\theta,\quad y=r\sin\varphi\sin\theta,\quad z=r\cos\varphi$$

下，所给的球面方程为 $r=2R\cos\varphi$，于是 $\Sigma$ 的参数方程为

$$x=2R\sin\varphi\cos\varphi\cos\theta,\quad y=2R\sin\varphi\cos\varphi\sin\theta,\quad z=2R\cos^2\varphi ,$$

其中 $0\leqslant\theta\leqslant2\pi$，$0\leqslant\varphi\leqslant\pi/6$。经计算可知

$$EG-F^2=4R^4\sin^2 2\varphi .$$

注意到对称性，$\Sigma$ 的面积是它在第一卦限部分面积的 4 倍，所以 $\Sigma$ 的面积为

$$S=4\iint_{\substack{0\leqslant\theta\leqslant\pi/2\\ 0\leqslant\varphi\leqslant\pi/6}}2R^2\sin 2\varphi\,\mathrm{d}\varphi\,\mathrm{d}\theta=8R^2\int_{0}^{\pi/2}\mathrm{d}\theta\int_{0}^{\pi/6}\sin 2\varphi\,\mathrm{d}\varphi=\pi R^2 .$$

**解法二** 球面的方程为 $H(x,y,z)=x^2+y^2+z^2-2Rz=0$。这时

$$H_x=2x,\quad H_y=2y,\quad H_z=2z-2R .$$

由于 $\Sigma$ 在 $xy$ 平面的投影为 $D=\{(x,y)\mid x^2+y^2\leqslant\frac{3}{4}R^2\}$，所以 $\Sigma$ 的面积为

$$S=\iint_D\frac{\sqrt{x^2+y^2+(z-R)^2}}{z-R}\,\mathrm{d}x\,\mathrm{d}y .$$

注意到在球面上成立 $x^2+y^2+(z-R)^2=R^2$，就得到

$$S=\iint_D\frac{R}{\sqrt{R^2-(x^2+y^2)}}\,\mathrm{d}x\,\mathrm{d}y=R\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{\frac{\sqrt{3}}{2}R}\frac{r\,\mathrm{d}r}{\sqrt{R^2-r^2}}=\pi R^2 ,$$

在计算二重积分时，利用了极坐标变换。

**例 14.1.6 (旋转曲面的面积)** @258

设一元函数 $f(x)$ 在 $[a,b]$ 上具有连续导数，且满足 $f(x)>0$，求曲线 $y=f(x)$ 绕 $x$ 轴旋转一周所成的旋转曲面的面积 $S$。

**解** 由对称性，该旋转曲面的面积是曲面在 $y\geqslant0,z\geqslant0$ 部分的面积的 4 倍，而旋转曲面在 $y\geqslant0,z\geqslant0$ 部分的方程为

$$z=\sqrt{f^2(x)-y^2},\qquad (x,y)\in D=\{(x,y)\mid 0\leqslant y\leqslant f(x),\ a\leqslant x\leqslant b\} .$$

由于

$$z_x=\frac{f'(x)f(x)}{\sqrt{f^2(x)-y^2}},\qquad z_y=\frac{-y}{\sqrt{f^2(x)-y^2}},\qquad a\leqslant x\leqslant b,\quad 0\leqslant y<f(x) ,$$

所以

$$S=4\iint_D\sqrt{1+z_x^2+z_y^2}\,\mathrm{d}x\,\mathrm{d}y=4\iint_D\frac{f(x)\sqrt{1+f'^2(x)}}{\sqrt{f^2(x)-y^2}}\,\mathrm{d}x\,\mathrm{d}y$$

$$=4\int_{a}^{b}f(x)\sqrt{1+f'^2(x)}\,\mathrm{d}x\int_{0}^{f(x)}\frac{\mathrm{d}y}{\sqrt{f^2(x)-y^2}}=2\pi\int_{a}^{b}f(x)\sqrt{1+f'^2(x)}\,\mathrm{d}x .$$

这与第七章第 4 节的结论相吻合。上式中的二重积分是反常积分。

**反例 (Schwarz 的内接多面形)** @258

将光滑曲线的内接折线长度的极限定义为曲线的弧长，但这一定义不能推广到光滑曲面的面积定义上去。Schwarz 曾举过一个例子：即使对一段圆柱面，都无法用"内接多面形之面积的极限"来定义它的面积。设一圆柱面的高是 $h$，半径是 $r$，那么它的面积显然是 $2\pi rh$。在这个圆柱面上取三点 $A$、$B$ 和 $C$，使得 $A$、$B$ 在同一高度上，而 $C$ 和 $A,B$ 不在同一高度上，且 $C$ 在 $A,B$ 的连线上的投影 $C'$ 恰是线段 $AB$ 的中点。作三角形 $ABC$，则它是圆柱面的一个内接多边形。再作出圆柱面的内接多面形，它是由许多三角形连结起来的，每一个三角形都如同三角形 $ABC$。

把圆柱面的底圆 $m$ 等分，高 $n$ 等分，这时三角形共有 $2mn$ 个，并且都是全等的。易计算每个三角形的底边（即平行于底圆的边）长是 $2r\sin\dfrac{\pi}{m}$，高是 $\sqrt{r^2\Bigl(1-\cos\dfrac{\pi}{m}\Bigr)^2+\Bigl(\dfrac{h}{n}\Bigr)^2}$，那么其面积为

$$\frac{1}{2}\cdot2r\sin\frac{\pi}{m}\sqrt{r^2\Bigl(1-\cos\frac{\pi}{m}\Bigr)^2+\Bigl(\frac{h}{n}\Bigr)^2}=r\sin\frac{\pi}{m}\sqrt{4r^2\sin^4\frac{\pi}{2m}+\frac{h^2}{n^2}} .$$

于是所有小三角形组成的内接多面形的面积 $S_{mn}$ 为

$$S_{mn}=2mnr\sin\frac{\pi}{m}\sqrt{4r^2\sin^4\frac{\pi}{2m}+\frac{h^2}{n^2}}=2\pi rh\left[\frac{\sin\dfrac{\pi}{m}}{\dfrac{\pi}{m}}\right]\sqrt{\frac{\pi^4r^2}{4h^2}\left[\frac{\sin\dfrac{\pi}{2m}}{\dfrac{\pi}{2m}}\right]^4\frac{n^2}{m^4}+1} .$$

由于当 $m\to\infty$，$n\to\infty$ 时，上式中两圆括号内的值都趋于 $1$，因此 $S_{mn}$ 的极限与 $\dfrac{n}{m^2}$ 的极限有关。当 $\dfrac{n}{m^2}$ 的极限不存在时，$S_{mn}$ 的极限也不存在；当 $\dfrac{n}{m^2}$ 有极限 $l$ 时，$S_{mn}$ 的极限为

$$S(l)=2\pi r\sqrt{\frac{\pi^4r^2l^2}{4}+h^2} .$$

这一极限与 $l$ 有关，即与 $m,n$ 同时趋于无穷大的方式有关。只有当 $l=0$ 时它才是圆柱面的面积 $2\pi rh$。由于 $m,n$ 可以各自独立地趋于无穷大，所以 $S_{mn}$ 确实没有一个与 $m,n$ 增加方式无关的极限，也就是说，无法用"内接多面形之面积的极限"来定义曲面的面积。

$l=0$ 的几何意义是：设 $\theta$ 是三角形所在平面与圆柱面母线的夹角，那么当 $l=0$，即 $\dfrac{n}{m^2}\to0$ 时，

$$\tan\theta=\frac{r-r\cos\dfrac{\pi}{m}}{\dfrac{h}{n}}=\frac{2r\sin^2\dfrac{\pi}{2m}}{\dfrac{h}{n}}=\frac{\pi^2r}{2h}\left[\frac{\sin\dfrac{\pi}{2m}}{\dfrac{\pi}{2m}}\right]^2\frac{n}{m^2}\to0 ,$$

这说明只有当三角形所在的平面趋于切平面时，$S_{mn}$ 才可能以圆柱面的面积为极限，这正好与前面关于曲面面积的讨论相吻合。

#### 第一类曲面积分

设空间中一曲面 $\Sigma$ 上分布着质量，任一点 $(x,y,z)$ 处的面密度（单位面积上的质量）由分布函数 $\rho(x,y,z)$ 确定，把曲面 $\Sigma$ 分成一些小片，估计每一小片上的质量并相加，最后取极限以获得精确值。

**定义 14.1.2 (第一类曲面积分)** @260

设曲面 $\Sigma$ 为有界光滑（或分片光滑）曲面，函数 $f(x,y,z)$ 在 $\Sigma$ 上有界。将曲面 $\Sigma$ 用一个光滑曲线网分成 $n$ 片小曲面 $\Delta\Sigma_1,\Delta\Sigma_2,\cdots,\Delta\Sigma_n$，并记 $\Delta\Sigma_i$ 的面积为 $\Delta S_i$，在每片 $\Delta\Sigma_i$ 上任取一点 $(\xi_i,\eta_i,\zeta_i)$，作和式

$$\sum_{i=1}^{n}f(\xi_i,\eta_i,\zeta_i)\Delta S_i .$$

如果当所有小曲面 $\Delta\Sigma_i$ 的最大直径 $\lambda$ 趋于零时，这个和式的极限存在，且极限值与小曲面的分法和点 $(\xi_i,\eta_i,\zeta_i)$ 的取法无关，则称此极限值为 $f(x,y,z)$ 在曲面 $\Sigma$ 上的**第一类曲面积分**，记为 $\displaystyle\iint_\Sigma f(x,y,z)\,\mathrm{d}S$，即

$$\iint_\Sigma f(x,y,z)\,\mathrm{d}S=\lim_{\lambda\to0}\sum_{i=1}^{n}f(\xi_i,\eta_i,\zeta_i)\Delta S_i ,$$

其中 $f(x,y,z)$ 称为被积函数，$\Sigma$ 称为积分曲面。这样，本小节一开始所要求的曲面 $\Sigma$ 上的总质量为

$$M=\iint_\Sigma \rho(x,y,z)\,\mathrm{d}S .$$

**定理 (第一类曲面积分的计算公式)** @260

由第一类曲面积分与第一类曲线积分的定义可以推断出，第一类曲线积分的性质与计算方法，只要稍作处理，就可以移植到第一类曲面积分上来。设 $\Sigma$ 的方程为

$$x=x(u,v),\quad y=y(u,v),\quad z=z(u,v),\qquad (u,v)\in D ,$$

这里 $D$ 为 $uv$ 平面上具有分段光滑边界的区域。进一步设这个映射是一一对应的，且满足本节第二部分开始时的假设。那么如果 $f(x,y,z)$ 在 $\Sigma$ 上连续，则它在 $\Sigma$ 上的第一类曲面积分存在，且成立以下计算公式

$$\iint_\Sigma f(x,y,z)\,\mathrm{d}S=\iint_D f\bigl(x(u,v),y(u,v),z(u,v)\bigr)\sqrt{EG-F^2}\,\mathrm{d}u\,\mathrm{d}v .$$

特别地，当 $\Sigma$ 的方程为 $z=z(x,y)$，$(x,y)\in D$ 时，成立

$$\iint_\Sigma f(x,y,z)\,\mathrm{d}S=\iint_D f\bigl(x,y,z(x,y)\bigr)\sqrt{1+z_x^2(x,y)+z_y^2(x,y)}\,\mathrm{d}x\,\mathrm{d}y .$$

**例 14.1.7 (椭球面上的曲面积分)** @261

计算 $I=\displaystyle\iint_\Sigma\sqrt{\frac{x^2}{a^4}+\frac{y^2}{b^4}+\frac{z^2}{c^4}}\,\mathrm{d}S$，其中 $\Sigma$ 为椭球面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$（$a,b,c>0$）。

**解** 椭球面的参数方程为

$$x=a\sin\varphi\cos\theta,\quad y=b\sin\varphi\sin\theta,\quad z=c\cos\varphi ,$$

其中 $0\leqslant\theta\leqslant2\pi$，$0\leqslant\varphi\leqslant\pi$。经计算得到

$$\frac{\partial(y,z)}{\partial(\varphi,\theta)}=bc\sin^2\varphi\cos\theta,\quad \frac{\partial(z,x)}{\partial(\varphi,\theta)}=ac\sin^2\varphi\sin\theta,\quad \frac{\partial(x,y)}{\partial(\varphi,\theta)}=ab\sin\varphi\cos\varphi ,$$

所以

$$EG-F^2=\left(\frac{\partial(y,z)}{\partial(\varphi,\theta)}\right)^2+\left(\frac{\partial(z,x)}{\partial(\varphi,\theta)}\right)^2+\left(\frac{\partial(x,y)}{\partial(\varphi,\theta)}\right)^2$$

$$=(abc)^2\sin^2\varphi\left(\frac{\cos^2\theta\sin^2\varphi}{a^2}+\frac{\sin^2\theta\sin^2\varphi}{b^2}+\frac{\cos^2\varphi}{c^2}\right) ,$$

而这时被积函数化为

$$\sqrt{\frac{x^2}{a^4}+\frac{y^2}{b^4}+\frac{z^2}{c^4}}=\sqrt{\frac{\cos^2\theta\sin^2\varphi}{a^2}+\frac{\sin^2\theta\sin^2\varphi}{b^2}+\frac{\cos^2\varphi}{c^2}} .$$

由被积函数与积分曲面的对称性，它在第一卦限的积分后再乘 8 即为所求。所以

$$I=8\iint_{[0,\frac{\pi}{2}]\times[0,\frac{\pi}{2}]}abc\left(\frac{\cos^2\theta\sin^2\varphi}{a^2}+\frac{\sin^2\theta\sin^2\varphi}{b^2}+\frac{\cos^2\varphi}{c^2}\right)\sin\varphi\,\mathrm{d}\varphi\,\mathrm{d}\theta$$

$$=\frac{4}{3}abc\pi\left(\frac{1}{a^2}+\frac{1}{b^2}+\frac{1}{c^2}\right) .$$

**例 14.1.8 (圆锥面对质点的引力)** @261

设圆锥面 $z^2=x^2+y^2$ 上具有均匀的单位面密度，它被平面 $z=a$ 和 $z=b$（$0<a<b$）所截部分为 $\Sigma$。求 $\Sigma$ 对位于原点处、具有单位质量的质点的引力。

**解** 设 $\Sigma$ 对质点的引力为 $\boldsymbol{F}=(F_x,F_y,F_z)$，由对称性，引力在 $x$ 轴和 $y$ 轴方向的分量为零，即 $F_x=F_y=0$。

对于曲面上任一点 $P(x,y,z)$，包含它的曲面面积微元 $\mathrm{d}S$ 所具有的质量为 $1\cdot\mathrm{d}S$。由万有引力定律，$\mathrm{d}S$ 对锥面顶点处的质点的引力在 $z$ 轴上的分量为

$$G\frac{\mathrm{d}S}{x^2+y^2+z^2}\cos\theta ,$$

其中 $G$ 为万有引力常量，而 $\theta$ 为矢径 $\overrightarrow{OP}$ 与 $z$ 轴之间的夹角，它恰好为锥面的半顶角 $\dfrac{\pi}{4}$。所以由微元法可知

$$F_z=\iint_\Sigma G\frac{\mathrm{d}S}{\sqrt{2}\,(x^2+y^2+z^2)} .$$

由于 $\Sigma$ 的方程为

$$z=\sqrt{x^2+y^2},\qquad (x,y)\in D ,$$

这里 $D$ 为它在 $xy$ 平面上的投影 $\{(x,y)\mid a^2\leqslant x^2+y^2\leqslant b^2\}$。因此

$$F_z=\iint_D G\frac{1}{\sqrt{2}\,(x^2+y^2+z^2)}\sqrt{1+z_x^2+z_y^2}\,\mathrm{d}x\,\mathrm{d}y$$

$$=G\iint_D\frac{1}{x^2+y^2+z^2}\,\mathrm{d}x\,\mathrm{d}y=G\iint_D\frac{1}{2(x^2+y^2)}\,\mathrm{d}x\,\mathrm{d}y$$

$$=G\int_{0}^{2\pi}\mathrm{d}\theta\int_{a}^{b}\frac{r\,\mathrm{d}r}{2r^2}=G\pi\ln\frac{b}{a} .$$

#### 通讯卫星的电波覆盖的地球面积

将通讯卫星发射到赤道的上空，使它位于赤道所在的平面内。如果卫星自西向东绕地球飞行一周的时间正好等于地球自转一周的时间，那么它始终在地球某一个位置的上空，即相对静止的，这样的卫星称为**地球同步卫星**。把地球看成一个球体，且不考虑其他天体对卫星的影响，计算该卫星的电波所能覆盖的地球表面积。

地球的半径 $R$ 为 $6\,371\ \mathrm{km}$，地球自转的角速度 $\omega=\dfrac{2\pi}{24\times3\,600}$，由于卫星绕地球飞行一周的时间正好等于地球自转一周的时间，因此 $\omega$ 也就是卫星绕地球飞行的角速度。

先确定卫星离地面的高度 $h$。要使卫星不会脱离其预定轨道，卫星所受地球的引力必须与它绕地球飞行所受的离心力相等，即

$$\frac{GMm}{(R+h)^2}=m\omega^2(R+h) ,$$

其中 $M$ 为地球的质量，$m$ 为卫星的质量，$G$ 是引力常量。由于重力加速度（即在地面的单位质量所受的引力）$g=\dfrac{GM}{R^2}$，那么从上式得

$$(R+h)^3=\frac{GM}{\omega^2}=\frac{GM}{R^2}\cdot\frac{R^2}{\omega^2}=g\frac{R^2}{\omega^2} ,$$

于是

$$h=\sqrt[3]{g\frac{R^2}{\omega^2}}-R .$$

将 $R=6\,371\,000$，$\omega=\dfrac{2\pi}{24\times3\,600}$，$g=9.8$ 代入上式，就得到卫星离地面的高度为

$$h=\sqrt[3]{9.8\times\frac{6\,371\,000^2\times24^2\times3\,600^2}{4\pi^2}}-6\,371\,000\approx36\,000\,000(\mathrm{m})=36\,000(\mathrm{km}) .$$

**例 (通讯卫星电波覆盖的地球面积)** @262

取地心为坐标原点，取过地心与卫星中心、方向从地心到卫星中心的有向直线为 $z$ 轴，则卫星的电波所覆盖的地球表面的面积为

$$S=\iint_\Sigma \mathrm{d}S ,$$

其中 $\Sigma$ 是上半球面 $x^2+y^2+z^2=R^2\ (z\geqslant0)$ 上满足 $z\geqslant R\cos\alpha$ 的部分，即

$$\Sigma:\ z=\sqrt{R^2-x^2-y^2},\qquad x^2+y^2\leqslant R^2\sin^2\alpha .$$

利用第一类曲面积分的计算公式得

$$S=\iint_D\sqrt{1+\Bigl(\frac{\partial z}{\partial x}\Bigr)^2+\Bigl(\frac{\partial z}{\partial y}\Bigr)^2}\,\mathrm{d}x\,\mathrm{d}y=\iint_D\frac{R}{\sqrt{R^2-x^2-y^2}}\,\mathrm{d}x\,\mathrm{d}y ,$$

这里 $D$ 为 $xy$ 平面上区域 $\{(x,y)\mid x^2+y^2\leqslant R^2\sin^2\alpha\}$。利用极坐标变换，得

$$S=\int_{0}^{2\pi}\mathrm{d}\theta\int_{0}^{R\sin\alpha}\frac{R}{\sqrt{R^2-r^2}}\,r\,\mathrm{d}r=2\pi R\Bigl(-\sqrt{R^2-r^2}\Bigr)\Big|_{0}^{R\sin\alpha}=2\pi R^2(1-\cos\alpha) .$$

因为 $\cos\alpha=\dfrac{R}{R+h}$，所以

$$S=2\pi R^2\frac{h}{R+h}=2\pi\times6\,371\,000^2\times\frac{36\,000\,000}{6\,371\,000+36\,000\,000}\approx2.166\,85\times10^{14}(\mathrm{m}^2)=2.166\,85\times10^{8}(\mathrm{km}^2) .$$

由于

$$S=2\pi R^2\cdot\frac{h}{R+h}=4\pi R^2\cdot\frac{h}{2(R+h)} ,$$

且 $4\pi R^2$ 正是地球的表面积，而

$$\frac{h}{2(R+h)}=\frac{36\,000\,000}{2(6\,371\,000+36\,000\,000)}\approx0.424\,8 ,$$

因此，卫星的电波覆盖了地球表面三分之一以上的面积。于是，从理论上说，只要在赤道上空使用三颗相间 $2\pi/3$ 的通讯卫星，它们的电波就可以覆盖几乎整个地球表面。

#### 习题（p263–265）

**习题 1** @263

求下列第一类曲线积分：

(1) $\displaystyle\int_L (x+y)\,\mathrm{d}s$，其中 $L$ 是以 $O(0,0),A(1,0),B(0,1)$ 为顶点的三角形；

(2) $\displaystyle\int_L |y|\,\mathrm{d}s$，其中 $L$ 为单位圆周 $x^2+y^2=1$；

(3) $\displaystyle\int_L |x|^{1/3}\,\mathrm{d}s$，其中 $L$ 为星形线 $x^{2/3}+y^{2/3}=a^{2/3}$；

(4) $\displaystyle\int_L |x|\,\mathrm{d}s$，其中 $L$ 为双纽线 $(x^2+y^2)^2=x^2-y^2$；

(5) $\displaystyle\int_L (x^2+y^2+z^2)\,\mathrm{d}s$，$L$ 为一段螺旋线 $x=a\cos t,\ y=a\sin t,\ z=bt,\ 0\leqslant t\leqslant 2\pi$；

(6) $\displaystyle\int_L xyz\,\mathrm{d}s$，其中 $L$ 为曲线 $x=t,\ y=\dfrac{2\sqrt{2t^3}}{3},\ z=\dfrac{1}{2}t^2$ 上相应于 $t$ 从 $0$ 变到 $1$ 的一段弧；

(7) $\displaystyle\int_L (xy+yz+zx)\,\mathrm{d}s$，其中 $L$ 为球面 $x^2+y^2+z^2=a^2$ 和平面 $x+y+z=0$ 的交线。

**习题 2** @264

求椭圆周 $x=a\cos t,\ y=b\sin t,\ 0\leqslant t\leqslant 2\pi$ 的质量，已知曲线在点 $M(x,y)$ 处的线密度是 $\rho(x,y)=|y|$。

**习题 3** @264

求下列曲面的面积：

(1) $z=axy$ 包含在圆柱面 $x^2+y^2=a^2\ (a>0)$ 内的部分；

(2) 锥面 $x^2+y^2=\dfrac{1}{3}z^2\ (z\geqslant 0)$ 被平面 $x+y+z=2a\ (a>0)$ 所截的部分；

(3) 球面 $x^2+y^2+z^2=a^2$ 包含在锥面 $z=\sqrt{x^2+y^2}$ 内的部分；

(4) 圆柱面 $x^2+y^2=a^2$ 被两平面 $x+z=0,\ x-z=0\ (x>0,y>0)$ 所截部分；

(5) 抛物面 $x^2+y^2=2az$ 包含在柱面 $(x^2+y^2)^2=2a^2xy\ (a>0)$ 内的部分；

(6) 环面$$\begin{cases} x=(b+a\cos\theta)\cos\varphi,\\ y=(b+a\cos\theta)\sin\varphi,\\ z=a\sin\theta, \end{cases}\qquad 0\leqslant\theta\leqslant 2\pi,\ 0\leqslant\varphi\leqslant 2\pi,$$其中 $0<a<b$。

**习题 4** @264

求下列第一类曲面积分：

(1) $\displaystyle\iint_\Sigma (x+y+z)\,\mathrm{d}S$，其中 $\Sigma$ 是左半球面 $x^2+y^2+z^2=a^2,\ y\leqslant 0$；

(2) $\displaystyle\iint_\Sigma (x^2+y^2)\,\mathrm{d}S$，其中 $\Sigma$ 是区域 $\{(x,y,z)\mid \sqrt{x^2+y^2}\leqslant z\leqslant 1\}$ 的边界；

(3) $\displaystyle\iint_\Sigma (xy+yz+zx)\,\mathrm{d}S$，其中 $\Sigma$ 是锥面 $z=\sqrt{x^2+y^2}$ 被柱面 $x^2+y^2=2ax$ 所截部分；

(4) $\displaystyle\iint_\Sigma \frac{1}{x^2+y^2+z^2}\,\mathrm{d}S$，其中 $\Sigma$ 是圆柱面 $x^2+y^2=a^2$ 介于平面 $z=0$ 与 $z=H$ 之间的部分；

(5) $\displaystyle\iint_\Sigma \left(\frac{x^2}{2}+\frac{y^2}{3}+\frac{z^2}{4}\right)\mathrm{d}S$，其中 $\Sigma$ 是球面 $x^2+y^2+z^2=a^2$；

(6) $\displaystyle\iint_\Sigma (x^3+y^2+z)\,\mathrm{d}S$，其中 $\Sigma$ 是抛物面 $2z=x^2+y^2$ 介于平面 $z=0$ 与 $z=8$ 之间的部分；

(7) $\displaystyle\iint_\Sigma z\,\mathrm{d}S$，其中 $\Sigma$ 是螺旋面 $x=u\cos v,\ y=u\sin v,\ z=v,\ 0\leqslant u\leqslant a,\ 0\leqslant v\leqslant 2\pi$ 的一部分。

**习题 5** @264

设球面 $\Sigma$ 的半径为 $R$，球心在球面 $x^2+y^2+z^2=a^2$ 上。问当 $R$ 为何值时，$\Sigma$ 在球面 $x^2+y^2+z^2=a^2$ 内部的面积最大？并求该最大面积。

**习题 6** @264

求密度为 $\rho(x,y)=z$ 的抛物面壳 $z=\dfrac{1}{2}(x^2+y^2),\ 0\leqslant z\leqslant 1$ 的质量与质心。

**习题 7** @264

求均匀球面（半径是 $a$，密度是 $1$）对不在该球面上的质点（质量为 $1$）的引力。

**习题 8** @264

设 $u(x,y,z)$ 为连续函数，它在 $M(x_0,y_0,z_0)$ 处有连续的二阶偏导数。记 $\Sigma$ 为以 $M$ 点为中心，半径为 $R$ 的球面，以及$$T(R)=\frac{1}{4\pi R^2}\iint_\Sigma u(x,y,z)\,\mathrm{d}S .$$

(1) 证明：$\displaystyle\lim_{R\to 0}T(R)=u(x_0,y_0,z_0)$；

(2) 若$$\left.\left(\frac{\partial^2 u}{\partial x^2}+\frac{\partial^2 u}{\partial y^2}+\frac{\partial^2 u}{\partial z^2}\right)\right|_{(x_0,y_0,z_0)}\neq 0 ,$$求当 $R\to 0$ 时无穷小量 $T(R)-u(x_0,y_0,z_0)$ 的主要部分。

**习题 9** @265

设 $\Sigma$ 为上半椭球面 $\dfrac{x^2}{2}+\dfrac{y^2}{2}+z^2=1\ (z\geqslant 0)$，$\pi$ 为 $\Sigma$ 在点 $P(x,y,z)$ 处的切平面，$\rho(x,y,z)$ 为原点 $O(0,0,0)$ 到平面 $\pi$ 的距离，求$$\iint_\Sigma \frac{z}{\rho(x,y,z)}\,\mathrm{d}S .$$

**习题 10** @265

设 $\Sigma$ 是单位球面 $x^2+y^2+z^2=1$。证明$$\iint_\Sigma f(ax+by+cz)\,\mathrm{d}S=2\pi\int_{-1}^{1}f\left(u\sqrt{a^2+b^2+c^2}\right)\mathrm{d}u ,$$其中 $a,b,c$ 为不全为零的常数，$f(u)$ 是 $|u|\leqslant \sqrt{a^2+b^2+c^2}$ 上的一元连续函数。

**习题 11** @265

设有一高度为 $h(t)$（$t$ 为时间）的雪堆在融化过程中，其侧面满足方程（设长度单位为 cm，时间单位为 h）$$z=h(t)-\frac{2(x^2+y^2)}{h(t)} .$$已知体积减少的速率与侧面积成正比（比例系数 $0.9$）。问高度为 $130\ \mathrm{cm}$ 的雪堆全部融化需多少时间？

### 14.2 第二类曲线积分与第二类曲面积分（p265–275）

**定义 14.2.1 (第二类曲线积分)** @266

设 $L$ 为一条定向的光滑曲线，起点为 $A$，终点为 $B$。在 $L$ 上每一点取单位切向量 $\boldsymbol{\tau}=(\cos\alpha,\cos\beta,\cos\gamma)$，使它与 $L$ 的定向相一致。设

$$\mathbf{f}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k}$$

是定义在 $L$ 上的向量值函数，则称

$$\int_L \mathbf{f}\cdot\boldsymbol{\tau}\,\mathrm{d}s=\int_L\bigl[P(x,y,z)\cos\alpha+Q(x,y,z)\cos\beta+R(x,y,z)\cos\gamma\bigr]\mathrm{d}s$$

为 $\mathbf{f}$ 在 $L$ 上的**第二类曲线积分**（如果右边的第一类曲线积分存在的话）。

**注 (第二类曲线积分的微分形式与 1-形式)** @266

在曲线 $L$ 上的点 $(x,y,z)$ 处取一个 $L$ 的弧长微元 $\mathrm{d}s$，作向量 $\mathrm{d}\mathbf{s}=\boldsymbol{\tau}\,\mathrm{d}s$，其中 $\boldsymbol{\tau}=(\cos\alpha,\cos\beta,\cos\gamma)$ 为曲线 $L$ 在点 $(x,y,z)$ 处与 $L$ 同向的单位切向量。那么 $\mathrm{d}\mathbf{s}$ 在 $x$ 轴上的投影是 $\cos\alpha\,\mathrm{d}s$，因此可记为 $\mathrm{d}x$，即 $\mathrm{d}x=\cos\alpha\,\mathrm{d}s$。同记 $\mathrm{d}y=\cos\beta\,\mathrm{d}s$，$\mathrm{d}z=\cos\gamma\,\mathrm{d}s$。于是第二类曲线积分又可以表示为

$$\int_L \mathbf{f}\cdot\boldsymbol{\tau}\,\mathrm{d}s=\int_L \mathbf{f}\cdot\mathrm{d}\mathbf{s}=\int_L P(x,y,z)\,\mathrm{d}x+Q(x,y,z)\,\mathrm{d}y+R(x,y,z)\,\mathrm{d}z.$$

它也称为 1-形式 $\omega=P(x,y,z)\,\mathrm{d}x+Q(x,y,z)\,\mathrm{d}y+R(x,y,z)\,\mathrm{d}z$ 在 $L$ 上的第二类曲线积分，记为 $\displaystyle\int_L\omega$。

特别地，如果 $L$ 为 $xy$ 平面上的定向光滑曲线段，第二类曲线积分就简化为

$$\int_L P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y=\int_L\bigl[P(x,y)\cos\alpha+Q(x,y)\cos\beta\bigr]\mathrm{d}s=\int_L\bigl[P(x,y)\cos\alpha+Q(x,y)\sin\alpha\bigr]\mathrm{d}s,$$

其中 $\alpha$ 为 $L$ 的沿 $L$ 方向的切向量与 $x$ 轴正向的夹角。

**注 (性质 1：方向性)** @266

设向量值函数 $\mathbf{f}$ 在定向的分段光滑曲线 $L$ 上的第二类曲线积分存在。记 $-L$ 是定向曲线 $L$ 的反向曲线，则 $\mathbf{f}$ 在 $-L$ 上的第二类曲线积分也存在，且成立

$$\int_{-L}\mathbf{f}\cdot\boldsymbol{\tau}\,\mathrm{d}s=-\int_L\mathbf{f}\cdot\boldsymbol{\tau}\,\mathrm{d}s.$$

注意这个等式两边的 $\boldsymbol{\tau}$ 是方向相反的。

**注 (性质 2：线性性)** @267

设两个向量值函数 $\mathbf{f},\mathbf{g}$ 在定向的分段光滑曲线 $L$ 上的第二类曲线积分存在，则对于任何常数 $\alpha,\beta$，$\alpha\mathbf{f}+\beta\mathbf{g}$ 在 $L$ 上的第二类曲线积分也存在，且成立

$$\int_L(\alpha\mathbf{f}+\beta\mathbf{g})\cdot\boldsymbol{\tau}\,\mathrm{d}s=\alpha\int_L\mathbf{f}\cdot\boldsymbol{\tau}\,\mathrm{d}s+\beta\int_L\mathbf{g}\cdot\boldsymbol{\tau}\,\mathrm{d}s.$$

**注 (性质 3：路径可加性)** @267

设定向分段光滑曲线 $L$ 分成了两段 $L_1$ 和 $L_2$，它们与 $L$ 的取向相同（这时记为 $L=L_1+L_2$）。如果向量值函数 $\mathbf{f}$ 在 $L$ 上的第二类曲线积分存在，则它在 $L_1$ 和 $L_2$ 上的第二类曲线积分也存在；反之，如果 $\mathbf{f}$ 在 $L_1$ 和 $L_2$ 上的第二类曲线积分存在，则它在 $L$ 上的第二类曲线积分也存在，且成立

$$\int_L\mathbf{f}\cdot\boldsymbol{\tau}\,\mathrm{d}s=\int_{L_1}\mathbf{f}\cdot\boldsymbol{\tau}\,\mathrm{d}s+\int_{L_2}\mathbf{f}\cdot\boldsymbol{\tau}\,\mathrm{d}s.$$

**注 (第二类曲线积分的计算公式)** @267

设光滑曲线 $L$ 的方程为

$$x=x(t),\qquad y=y(t),\qquad z=z(t),\qquad t:a\to b,$$

这里 $t:a\to b$ 表示参数 $t$ 从 $a$ 变化到 $b$，这就确定了 $L$ 的方向。则 $L$ 是可求长的，且曲线的弧长微分为 $\mathrm{d}s=\sqrt{x'^2(t)+y'^2(t)+z'^2(t)}\,\mathrm{d}t$。注意到 $(x'(t),y'(t),z'(t))$ 是曲线的切向量，因此它的单位切向量为

$$\boldsymbol{\tau}=(\cos\alpha,\cos\beta,\cos\gamma)=\frac{1}{\sqrt{x'^2(t)+y'^2(t)+z'^2(t)}}\bigl(x'(t),y'(t),z'(t)\bigr).$$

若向量值函数

$$\mathbf{f}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k}$$

在 $L$ 上连续，则由第一类曲线积分的计算公式得到

$$\begin{aligned} &\int_L P(x,y,z)\,\mathrm{d}x+Q(x,y,z)\,\mathrm{d}y+R(x,y,z)\,\mathrm{d}z\\ &\quad=\int_L\bigl[P\cos\alpha+Q\cos\beta+R\cos\gamma\bigr]\mathrm{d}s\\ &\quad=\int_a^b\bigl[P(x(t),y(t),z(t))x'(t)+Q(x(t),y(t),z(t))y'(t)+R(x(t),y(t),z(t))z'(t)\bigr]\mathrm{d}t. \end{aligned}$$

特别地，如果 $L$ 的方程是

$$y=y(x),\qquad z=z(x),\qquad x:a\to b,$$

则

$$\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z=\int_a^b\bigl[P(x,y(x),z(x))+Q(x,y(x),z(x))y'(x)+R(x,y(x),z(x))z'(x)\bigr]\mathrm{d}x.$$

如果 $L$ 为 $xy$ 平面上光滑曲线，其方程为 $x=x(t),\ y=y(t),\ t:a\to b$，则

$$\int_L P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y=\int_a^b\bigl[P(x(t),y(t))x'(t)+Q(x(t),y(t))y'(t)\bigr]\mathrm{d}t.$$

因此，如果 $L$ 是 $xy$ 平面上方程为 $y=y(x),\ x:a\to b$ 的光滑曲线，则

$$\int_L P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y=\int_a^b\bigl[P(x,y(x))+Q(x,y(x))y'(x)\bigr]\mathrm{d}x.$$

**例 14.2.1 (第二类曲线积分的计算)** @268

计算 $\displaystyle\int_L y^2\,\mathrm{d}x+x^2\,\mathrm{d}y$，其中 $L$ 为：(1) 圆周 $x^2+y^2=R^2$ 的上半部分，方向为逆时针方向；(2) 从点 $M(R,0)$ 到点 $N(-R,0)$ 的直线段（见图 14.2.2）。

**解** (1) 这时 $L$ 的参数方程为

$$x=R\cos t,\qquad y=R\sin t,\qquad t:0\to\pi,$$

因此

$$\begin{aligned} \int_L y^2\,\mathrm{d}x+x^2\,\mathrm{d}y&=\int_0^{\pi}\bigl[R^2\sin^2t\,(-R\sin t)+R^2\cos^2t\,(R\cos t)\bigr]\mathrm{d}t\\ &=R^3\int_0^{\pi}\bigl[(1-\cos^2t)(-\sin t)+(1-\sin^2t)\cos t\bigr]\mathrm{d}t\\ &=-\frac{4}{3}R^3 . \end{aligned}$$

(2) 这时 $L$ 的方程为 $y=y(x)=0,\ x:R\to -R$，因此

$$\int_L y^2\,\mathrm{d}x+x^2\,\mathrm{d}y=\int_R^{-R}0\cdot\mathrm{d}x=0.$$

**例 14.2.2 (重力做功与路径无关)** @268

求空间中一质量为 $m$ 的物体沿某一光滑曲线 $L$ 从 $A$ 点移动到 $B$ 点时，重力所做的功。

**解** 作直角坐标系，使 $z$ 轴铅直向上（见图 14.2.3）。在这个坐标系下，设 $A=(x_1,y_1,z_1)$，$B=(x_2,y_2,z_2)$。设 $L$ 的方程为

$$x=x(t),\qquad y=y(t),\qquad z=z(t),\qquad t:\alpha\to\beta,$$

则 $A=(x(\alpha),y(\alpha),z(\alpha))$，$B=(x(\beta),y(\beta),z(\beta))$。

显然重力 $\mathbf{F}=-mg\,\mathbf{k}$，这里 $g$ 为重力加速度。则重力所做的功为

$$W=\int_L(-mg)\,\mathrm{d}z=-mg\int_L\mathrm{d}z=-mg\int_\alpha^\beta z'(t)\,\mathrm{d}t=-mg\bigl(z(\beta)-z(\alpha)\bigr)=mg(z_1-z_2).$$

这说明重力所做的功与路径无关，它仅取决于物体下降（或上升）的距离。

**例 14.2.3 (球面边界上的曲线积分)** @268

计算 $\displaystyle\int_L(y^2-z^2)\,\mathrm{d}x+(z^2-x^2)\,\mathrm{d}y+(x^2-y^2)\,\mathrm{d}z$，其中 $L$ 为球面 $x^2+y^2+z^2=1$ 在第一卦限部分的边界，当从球面外面看时为顺时针方向。

**解** 曲线是由圆弧段 $\widehat{AB},\widehat{BC},\widehat{CA}$ 组成（见图 14.2.4）。而圆弧段 $\widehat{AB}$ 的参数方程为

$$x=0,\qquad y=\cos t,\qquad z=\sin t,\qquad t:\frac{\pi}{2}\to 0,$$

因此

$$\begin{aligned} &\int_{\widehat{AB}}(y^2-z^2)\,\mathrm{d}x+(z^2-x^2)\,\mathrm{d}y+(x^2-y^2)\,\mathrm{d}z\\ &\quad=\int_{\frac{\pi}{2}}^{0}\bigl[\sin^2t\,(-\sin t)-\cos^2t\,(\cos t)\bigr]\mathrm{d}t=\int_0^{\frac{\pi}{2}}\bigl(\sin^3t+\cos^3t\bigr)\mathrm{d}t=\frac{4}{3}. \end{aligned}$$

由对称性，在 $\widehat{BC}$ 和 $\widehat{CA}$ 上的积分（被积表达式同上）都等于 $\dfrac{4}{3}$，于是

$$\int_L(y^2-z^2)\,\mathrm{d}x+(z^2-x^2)\,\mathrm{d}y+(x^2-y^2)\,\mathrm{d}z=3\int_{\widehat{AB}}(y^2-z^2)\,\mathrm{d}x+(z^2-x^2)\,\mathrm{d}y+(x^2-y^2)\,\mathrm{d}z=4.$$

**定义 14.2.2 (双侧曲面)** @269

如果在曲面上一点处取定一个单位法向量，然后沿任何一条不越过边界的闭曲线连续地移动它，使它始终与所过之点处的单位法向量相合，并保持这种相合的连续性，那么当它又回到原来的位置时，它仍是原来的那个单位法向量，而不会变成指向曲面另一侧的那个单位法向量。具有这种性质的曲面叫做**双侧曲面**。

具体地说：设 $\Sigma$ 是一张光滑曲面，$P$ 为 $\Sigma$ 上任一点，$\Gamma_P$ 是过 $P$ 点且不越过曲面的任意一条闭曲线。取定 $\Sigma$ 在 $P$ 点的一个单位法向量，让它沿 $\Gamma_P$ 连续移动，使它与所过之点处的一个单位法向量连续地相合。如果当它再回到 $P$ 点时，法向量的指向仍与原选的方向相同，则称 $\Sigma$ 为双侧曲面。

**注 (定向曲面与单侧曲面)** @269

在双侧曲面 $\Sigma$ 上，如果选定了一点 $P$ 和曲面 $\Sigma$ 在该点的一个法向量，通过从这点连续地移动法向量就可以唯一地确定 $\Sigma$ 上其他点的法向量的方向。于是曲面 $\Sigma$ 就由法向量的方向被分为两侧（例如，球面有内侧和外侧）。选好一侧的曲面称为**定向曲面**。

并非所有光滑曲面都是双侧曲面。例如，把长方形 $ABCD$ 先扭转一次再首尾相粘，即 $A$ 与 $C$ 相粘，$B$ 与 $D$ 点相粘，就做成了所谓的 **Möbius 带**（见图 14.2.5）。如果从某一点开始，用刷子在 Möbius 带上连续地涂色（即指定法向量），最后就会涂满整条带子；但当回到起始点时，涂的是反面（即法向量与已选的方向相反）。这样的曲面叫做**单侧曲面**。今后只讨论双侧曲面（注意数片双侧曲面拼在一起不一定仍是双侧曲面，如 Möbius 带可以看成是由两片双侧曲面拼成的）。

**注 (参数曲面的单位法向量与方向余弦)** @270

设双侧曲面 $\Sigma$ 的方程为

$$x=x(u,v),\qquad y=y(u,v),\qquad z=z(u,v),\qquad (u,v)\in D,$$

这里 $D$ 为 $uv$ 平面上具有分段光滑边界的区域。进一步假设 $x,y,z$ 对 $u$ 和 $v$ 有连续偏导数，且相应的 Jacobi 矩阵

$$\mathbf{J}=\begin{pmatrix}\dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v}\\[2mm] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v}\\[2mm] \dfrac{\partial z}{\partial u} & \dfrac{\partial z}{\partial v}\end{pmatrix}$$

总是满秩的。这时曲面 $\Sigma$ 是光滑的。

曲面的法向量可以表示为

$$\pm\mathbf{r}_u\times\mathbf{r}_v=\pm\left(\frac{\partial(y,z)}{\partial(u,v)},\frac{\partial(z,x)}{\partial(u,v)},\frac{\partial(x,y)}{\partial(u,v)}\right),$$

“$\pm$”表示曲面上每个点 $(x(u,v),y(u,v),z(u,v))$ 都有方向相反的两个法向量。于是在这点的单位法向量及其方向余弦为

$$\mathbf{n}=(\cos\alpha,\cos\beta,\cos\gamma)=\frac{1}{\pm\sqrt{EG-F^2}}\left(\frac{\partial(y,z)}{\partial(u,v)},\frac{\partial(z,x)}{\partial(u,v)},\frac{\partial(x,y)}{\partial(u,v)}\right),$$

这里

$$EG-F^2=\left[\frac{\partial(y,z)}{\partial(u,v)}\right]^2+\left[\frac{\partial(z,x)}{\partial(u,v)}\right]^2+\left[\frac{\partial(x,y)}{\partial(u,v)}\right]^2 .$$

在根号前取定一个符号后，曲面对每一个点 $(x(u,v),y(u,v),z(u,v))$ 都确定了一个单位法向量。而又由假设，方向余弦是连续的，因此所确定的单位法向量是连续变动的；曲面的双侧性就保证了法向量不会指向另一侧去。这就是说，在根号前取定一个符号后，也就确定了曲面的一侧。

**注 (显式曲面的法向量与上侧、下侧)** @270

例如，光滑曲面 $\Sigma$ 的方程为

$$z=z(x,y),\qquad (x,y)\in D,$$

其中 $D$ 为平面区域。那么

$$\mathbf{n}=(\cos\alpha,\cos\beta,\cos\gamma)=\frac{1}{\pm\sqrt{1+z_x^2+z_y^2}}\bigl(-z_x,-z_y,1\bigr).$$

如果取正号，则 $\cos\gamma>0$，这时法向量与 $z$ 轴成锐角，意味着取定了曲面的上侧；而取负号则意味着取定了曲面的下侧。

**定义 14.2.3 (第二类曲面积分)** @271

设 $\Sigma$ 为定向的光滑曲面，曲面上的每一点指定了单位法向量 $\mathbf{n}=(\cos\alpha,\cos\beta,\cos\gamma)$。如果

$$\mathbf{f}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k}$$

是定义在 $\Sigma$ 上的向量值函数，称

$$\iint_\Sigma\mathbf{f}\cdot\mathbf{n}\,\mathrm{d}S=\iint_\Sigma\bigl[P(x,y,z)\cos\alpha+Q(x,y,z)\cos\beta+R(x,y,z)\cos\gamma\bigr]\mathrm{d}S$$

为 $\mathbf{f}$ 在 $\Sigma$ 上的**第二类曲面积分**（如果右边的第一类曲面积分存在的话）。

**注 (性质 1：方向性)** @271

设向量值函数 $\mathbf{f}$ 在定向的光滑曲面 $\Sigma$ 上的第二类曲面积分存在。记 $-\Sigma$ 为与 $\Sigma$ 取相反侧的曲面，则 $\mathbf{f}$ 在 $-\Sigma$ 上的第二类曲面积分也存在，且成立

$$\iint_{-\Sigma}\mathbf{f}\cdot\mathbf{n}\,\mathrm{d}S=-\iint_\Sigma\mathbf{f}\cdot\mathbf{n}\,\mathrm{d}S.$$

注意这个等式两边的 $\mathbf{n}$ 是方向相反的。

**注 (性质 2：线性性)** @271

设 $\mathbf{f}$ 和 $\mathbf{g}$ 在定向的光滑曲面 $\Sigma$ 上的第二类曲面积分存在，则对任何常数 $\alpha,\beta$，$\alpha\mathbf{f}+\beta\mathbf{g}$ 在 $\Sigma$ 上的第二类曲面积分也存在，且成立

$$\iint_\Sigma(\alpha\mathbf{f}+\beta\mathbf{g})\cdot\mathbf{n}\,\mathrm{d}S=\alpha\iint_\Sigma\mathbf{f}\cdot\mathbf{n}\,\mathrm{d}S+\beta\iint_\Sigma\mathbf{g}\cdot\mathbf{n}\,\mathrm{d}S.$$

**注 (性质 3：曲面可加性)** @272

设定向的光滑曲面 $\Sigma$ 分成了两片 $\Sigma_1$ 和 $\Sigma_2$，它们与 $\Sigma$ 的取向相同（这时记为 $\Sigma=\Sigma_1+\Sigma_2$）。如果向量值函数 $\mathbf{f}$ 在 $\Sigma$ 上的第二类曲面积分存在，则它在 $\Sigma_1$ 和 $\Sigma_2$ 上的第二类曲面积分也存在；反之，如果 $\mathbf{f}$ 在 $\Sigma_1$ 和 $\Sigma_2$ 上的第二类曲面积分存在，则它在 $\Sigma$ 上的第二类曲面积分也存在，且成立

$$\iint_\Sigma\mathbf{f}\cdot\mathbf{n}\,\mathrm{d}S=\iint_{\Sigma_1}\mathbf{f}\cdot\mathbf{n}\,\mathrm{d}S+\iint_{\Sigma_2}\mathbf{f}\cdot\mathbf{n}\,\mathrm{d}S.$$

利用性质 3 的思想就可以把第二类曲面积分的定义推广到分片光滑的曲面上去。

**注 (有向投影面积与 2-形式)** @272

在 $\Sigma$ 上的点 $(x,y,z)$ 处取一个 $\Sigma$ 的面积微元 $\mathrm{d}S$，作定向曲面微元 $\mathrm{d}\mathbf{S}=\mathbf{n}\,\mathrm{d}S$，其中 $\mathbf{n}=(\cos\alpha,\cos\beta,\cos\gamma)$ 为 $\Sigma$ 在点 $(x,y,z)$ 处的单位法向量。记 $\mathrm{d}S$ 在 $xy$ 平面上的投影的面积为 $\mathrm{d}\sigma$。如果用微分形式 $\mathrm{d}x\wedge\mathrm{d}y$ 表示 $\mathrm{d}S$ 在 $xy$ 平面上的有向投影面积，即

$$\mathrm{d}x\wedge\mathrm{d}y=\begin{cases}\mathrm{d}\sigma, & \text{当}\ \cos\gamma>0\ \text{时};\\ -\mathrm{d}\sigma, & \text{当}\ \cos\gamma<0\ \text{时};\\ 0, & \text{当}\ \cos\gamma=0\ \text{时},\end{cases}$$

那么 $\mathrm{d}x\wedge\mathrm{d}y=\cos\gamma\,\mathrm{d}S$。

类似地有 $\mathrm{d}y\wedge\mathrm{d}z=\cos\alpha\,\mathrm{d}S$，$\mathrm{d}z\wedge\mathrm{d}x=\cos\beta\,\mathrm{d}S$。为方便起见，常简记 $\mathrm{d}x\wedge\mathrm{d}y$ 为 $\mathrm{d}x\mathrm{d}y$，$\mathrm{d}y\wedge\mathrm{d}z$ 为 $\mathrm{d}y\mathrm{d}z$，$\mathrm{d}z\wedge\mathrm{d}x$ 为 $\mathrm{d}z\mathrm{d}x$。于是第二类曲面积分又可以表示为

$$\begin{aligned} \iint_\Sigma\mathbf{f}\cdot\mathrm{d}\mathbf{S}&=\iint_\Sigma P\,\mathrm{d}y\wedge\mathrm{d}z+Q\,\mathrm{d}z\wedge\mathrm{d}x+R\,\mathrm{d}x\wedge\mathrm{d}y\\ &=\iint_\Sigma P\,\mathrm{d}y\mathrm{d}z+Q\,\mathrm{d}z\mathrm{d}x+R\,\mathrm{d}x\mathrm{d}y . \end{aligned}$$

这也称为 2-形式

$$\omega=P(x,y,z)\,\mathrm{d}y\wedge\mathrm{d}z+Q(x,y,z)\,\mathrm{d}z\wedge\mathrm{d}x+R(x,y,z)\,\mathrm{d}x\wedge\mathrm{d}y$$

在 $\Sigma$ 上的第二类曲面积分，记为 $\displaystyle\iint_\Sigma\omega$。

**注 (第二类曲面积分的计算公式)** @272

若定向光滑曲面 $\Sigma$ 的参数方程为

$$x=x(u,v),\qquad y=y(u,v),\qquad z=z(u,v),\qquad (u,v)\in D,$$

其中 $D$ 为 $uv$ 平面上有分段光滑边界的有界区域，$P(x,y,z),Q(x,y,z),R(x,y,z)$ 为 $\Sigma$ 上的连续函数。由于

$$(\cos\alpha,\cos\beta,\cos\gamma)=\frac{\pm 1}{\sqrt{EG-F^2}}\left(\frac{\partial(y,z)}{\partial(u,v)},\frac{\partial(z,x)}{\partial(u,v)},\frac{\partial(x,y)}{\partial(u,v)}\right),$$

以及 $\mathrm{d}S=\sqrt{EG-F^2}\,\mathrm{d}u\mathrm{d}v$，则由第一类曲面积分的计算公式，第二类曲面积分可由如下公式计算：

$$\begin{aligned} &\iint_\Sigma P\,\mathrm{d}y\mathrm{d}z+Q\,\mathrm{d}z\mathrm{d}x+R\,\mathrm{d}x\mathrm{d}y\\ &\quad=\iint_\Sigma\bigl[P\cos\alpha+Q\cos\beta+R\cos\gamma\bigr]\mathrm{d}S\\ &\quad=\pm\iint_D\Bigl[P(x(u,v),y(u,v),z(u,v))\frac{\partial(y,z)}{\partial(u,v)} +Q(\cdots)\frac{\partial(z,x)}{\partial(u,v)}+R(\cdots)\frac{\partial(x,y)}{\partial(u,v)}\Bigr]\mathrm{d}u\mathrm{d}v . \end{aligned}$$

式中符号由曲面的侧，即方向余弦（或单位法向量）的计算公式中所取符号决定。

**注 (显式曲面 $z=z(x,y)$ 的计算公式)** @273

特别地，如果定向的光滑曲面 $\Sigma$ 的方程为

$$z=z(x,y),\qquad (x,y)\in D_{xy},$$

其中 $D_{xy}$ 为 $xy$ 平面上具有分段光滑边界的有界闭区域，$R(x,y,z)$ 为 $\Sigma$ 上的连续函数，则

$$\iint_\Sigma R(x,y,z)\,\mathrm{d}x\mathrm{d}y=\pm\iint_{D_{xy}}R(x,y,z(x,y))\,\mathrm{d}x\mathrm{d}y .$$

等式右端是二重积分，当曲面的定向为上侧时，积分号前取 “$+$”；当曲面的定向为下侧时，积分号前取 “$-$”。

读者不难推出当定向的光滑曲面 $\Sigma$ 的方程为 $x=x(y,z),\ (y,z)\in D_{yz}$ 或 $y=y(z,x),\ (z,x)\in D_{zx}$ 时的类似公式。

**例 14.2.4 (闭合曲面的第二类曲面积分)** @273

计算 $I=\displaystyle\iint_\Sigma(x+1)\,\mathrm{d}y\mathrm{d}z+(y+1)\,\mathrm{d}z\mathrm{d}x+(z+1)\,\mathrm{d}x\mathrm{d}y$，其中 $\Sigma$ 为平面 $x+y+z=1$，$x=0$，$y=0$ 和 $z=0$ 所围立体的表面（见图 14.2.7），方向取外侧。

**解** 将曲面划分成如图所示的四片：$\Sigma_1,\Sigma_2,\Sigma_3$ 和 $\Sigma_4$。

$\Sigma_1$ 的方程为 $z=0$，$0\leqslant y\leqslant 1-x$，$0\leqslant x\leqslant 1$。根据定向，其法向量与 $x$ 轴和 $y$ 轴的夹角都是 $\pi/2$，与 $z$ 轴的夹角为 $-\pi$，因此

$$\iint_{\Sigma_1}(x+1)\,\mathrm{d}y\mathrm{d}z+(y+1)\,\mathrm{d}z\mathrm{d}x+(z+1)\,\mathrm{d}x\mathrm{d}y=\iint_{\Sigma_1}(z+1)\,\mathrm{d}x\mathrm{d}y=-\iint_{\substack{0\leqslant x\leqslant 1\\ 0\leqslant y\leqslant 1-x}}\mathrm{d}x\mathrm{d}y=-\frac{1}{2}.$$

同理

$$\iint_{\Sigma_2}(x+1)\,\mathrm{d}y\mathrm{d}z+(y+1)\,\mathrm{d}z\mathrm{d}x+(z+1)\,\mathrm{d}x\mathrm{d}y=-\frac{1}{2},$$

$$\iint_{\Sigma_3}(x+1)\,\mathrm{d}y\mathrm{d}z+(y+1)\,\mathrm{d}z\mathrm{d}x+(z+1)\,\mathrm{d}x\mathrm{d}y=-\frac{1}{2}.$$

而 $\Sigma_4$ 的方程可表为 $z=1-x-y$，$0\leqslant y\leqslant 1-x$，$0\leqslant x\leqslant 1$。因此

$$\iint_{\Sigma_4}(z+1)\,\mathrm{d}x\mathrm{d}y=\iint_{\substack{0\leqslant x\leqslant 1\\ 0\leqslant y\leqslant 1-x}}(2-x-y)\,\mathrm{d}x\mathrm{d}y=\frac{2}{3}.$$

由对称性得

$$\iint_{\Sigma_4}(x+1)\,\mathrm{d}y\mathrm{d}z=\iint_{\Sigma_4}(y+1)\,\mathrm{d}z\mathrm{d}x=\frac{2}{3},$$

因此

$$\iint_{\Sigma_4}(x+1)\,\mathrm{d}y\mathrm{d}z+(y+1)\,\mathrm{d}z\mathrm{d}x+(z+1)\,\mathrm{d}x\mathrm{d}y=2.$$

相加后即得到 $I=\dfrac{1}{2}$。

**例 14.2.5 (上半椭球面的曲面积分)** @274

计算 $\displaystyle\iint_\Sigma x^3\,\mathrm{d}y\mathrm{d}z+y^3\,\mathrm{d}z\mathrm{d}x+z^3\,\mathrm{d}x\mathrm{d}y$，其中 $\Sigma$ 为上半椭球面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1,\ z\geqslant 0\ (a,b,c>0)$，方向取上侧（见图 14.2.8）。

**解** 利用广义球面坐标，就可得曲面的参数方程为

$$x=a\sin\varphi\cos\theta,\qquad y=b\sin\varphi\sin\theta,\qquad z=c\cos\varphi,\qquad 0\leqslant\theta\leqslant 2\pi,\quad 0\leqslant\varphi\leqslant\frac{\pi}{2}.$$

易计算

$$\frac{\partial(y,z)}{\partial(\varphi,\theta)}=bc\sin^2\varphi\cos\theta,\quad \frac{\partial(z,x)}{\partial(\varphi,\theta)}=ac\sin^2\varphi\sin\theta,\quad \frac{\partial(x,y)}{\partial(\varphi,\theta)}=ab\sin\varphi\cos\varphi .$$

因此

$$\begin{aligned} &\iint_\Sigma x^3\,\mathrm{d}y\mathrm{d}z+y^3\,\mathrm{d}z\mathrm{d}x+z^3\,\mathrm{d}x\mathrm{d}y\\ &\quad=\iint_{\substack{0\leqslant\theta\leqslant 2\pi\\ 0\leqslant\varphi\leqslant\frac{\pi}{2}}}\bigl(a^3bc\sin^5\varphi\cos^4\theta+b^3ac\sin^5\varphi\sin^4\theta+c^3ab\sin\varphi\cos^4\varphi\bigr)\mathrm{d}\varphi\mathrm{d}\theta\\ &\quad=abc\int_0^{\frac{\pi}{2}}\mathrm{d}\varphi\int_0^{2\pi}\bigl(a^2\sin^5\varphi\cos^4\theta+b^2\sin^5\varphi\sin^4\theta+c^2\sin\varphi\cos^4\varphi\bigr)\mathrm{d}\theta\\ &\quad=\frac{2}{5}\pi abc\,(a^2+b^2+c^2). \end{aligned}$$

我们说明一下为什么这里积分号前取 “$+$”。因为曲面的定向为上侧，所以在 $\Sigma$ 上方方向余弦 $\cos\gamma>0$（除去 $\varphi=\dfrac{\pi}{2}$ 时的边界），而由方向余弦的计算公式知

$$\cos\gamma=\pm\frac{1}{\sqrt{EG-F^2}}\frac{\partial(x,y)}{\partial(\varphi,\theta)}=\pm\frac{ab\sin\varphi\cos\varphi}{\sqrt{EG-F^2}},$$

要等式成立必须取 “$+$” 号，因此积分号前取 “$+$” 号。

**例 14.2.6 (抛物面部分的曲面积分)** @274

计算 $\displaystyle\iint_\Sigma(z^2+x)\,\mathrm{d}y\mathrm{d}z+\sqrt{z}\,\mathrm{d}x\mathrm{d}y$，其中 $\Sigma$ 为抛物面 $z=\dfrac{1}{2}(x^2+y^2)$ 在平面 $z=0$ 与 $z=2$ 之间的部分（见图 14.2.9），方向取下侧。

**解** 由于 $\mathrm{d}y\mathrm{d}z=\cos\alpha\,\mathrm{d}S$，$\mathrm{d}x\mathrm{d}y=\cos\gamma\,\mathrm{d}S$，所以

$$\iint_\Sigma(z^2+x)\,\mathrm{d}y\mathrm{d}z=\iint_\Sigma(z^2+x)\cos\alpha\,\mathrm{d}S=\iint_\Sigma(z^2+x)\frac{\cos\alpha}{\cos\gamma}\,\mathrm{d}x\mathrm{d}y .$$

而在 $\Sigma$ 定向为下侧，所以

$$\cos\alpha=\frac{x}{\sqrt{1+x^2+y^2}},\qquad \cos\gamma=-\frac{1}{\sqrt{1+x^2+y^2}} .$$

注意到 $\Sigma$ 在 $xy$ 平面的投影区域为 $D=\{(x,y)\mid x^2+y^2\leqslant 2^2\}$，就有

$$\begin{aligned} &\iint_\Sigma(z^2+x)\,\mathrm{d}y\mathrm{d}z+\sqrt{z}\,\mathrm{d}x\mathrm{d}y=\iint_D\bigl[(z^2+x)(-x)+\sqrt{z}\bigr]\mathrm{d}x\mathrm{d}y\\ &\quad=-\iint_D\left[\left(\left(\frac{1}{2}(x^2+y^2)\right)^2+x\right)(-x)+\sqrt{\frac{1}{2}(x^2+y^2)}\right]\mathrm{d}x\mathrm{d}y\\ &\quad=-\int_0^{2\pi}\mathrm{d}\theta\int_0^2\left(-\frac{1}{4}r^5\cos\theta-r^2\cos^2\theta+\sqrt{\frac{1}{2}}\,r\right)r\,\mathrm{d}r=\left(4-\frac{8}{3}\sqrt{2}\right)\pi . \end{aligned}$$

#### 习题（p275–276）

**习题 1** @275

求下列第二类曲线积分：

(1) $\displaystyle\int_L (x^2+y^2)\,\mathrm{d}x+(x^2-y^2)\,\mathrm{d}y$，其中 $L$ 是以 $A(1,0),B(2,0),C(2,1),D(1,1)$ 为顶点的正方形，方向为逆时针方向；

(2) $\displaystyle\int_L (x^2-2xy)\,\mathrm{d}x+(y^2-2xy)\,\mathrm{d}y$，其中 $L$ 是抛物线的一段：$y=x^2,\ -1\leqslant x\leqslant 1$，方向由 $(-1,1)$ 到 $(1,1)$；

(3) $\displaystyle\int_L \frac{(x+y)\,\mathrm{d}x-(x-y)\,\mathrm{d}y}{x^2+y^2}$，其中 $L$ 是圆周 $x^2+y^2=a^2$，方向为逆时针方向；

(4) $\displaystyle\int_L y\,\mathrm{d}x-x\,\mathrm{d}y+(x^2+y^2)\,\mathrm{d}z$，其中 $L$ 是曲线 $x=\mathrm{e}^t,\ y=\mathrm{e}^{-t},\ z=a^t,\ 0\leqslant t\leqslant 1$，方向由 $(\mathrm{e},\mathrm{e}^{-1},a)$ 到 $(1,1,1)$；

(5) $\displaystyle\int_L x\,\mathrm{d}x+y\,\mathrm{d}y+(x+y-1)\,\mathrm{d}z$，其中 $L$ 是从点 $(1,1,1)$ 到点 $(2,3,4)$ 的直线段；

(6) $\displaystyle\int_L y\,\mathrm{d}x+z\,\mathrm{d}y+x\,\mathrm{d}z$，其中 $L$ 为曲线$$\begin{cases} x^2+y^2+z^2=2az,\\ x+z=a\ (a>0), \end{cases}$$若从 $z$ 轴的正向看去，$L$ 的方向为逆时针方向；

(7) $\displaystyle\int_L (y-z)\,\mathrm{d}x+(z-x)\,\mathrm{d}y+(x-y)\,\mathrm{d}z$，$L$ 为圆周$$\begin{cases} x^2+y^2+z^2=1,\\ y=x\tan\alpha\quad\left(0<\alpha<\dfrac{\pi}{2}\right), \end{cases}$$若从 $x$ 轴的正向看去，这个圆周的方向为逆时针方向。

**习题 2** @275

证明不等式$$\left|\int_L P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y\right|\leqslant MC ,$$其中 $C$ 是曲线 $L$ 的弧长，$M=\max\left\{\sqrt{P^2(x,y)+Q^2(x,y)}\ \middle|\ (x,y)\in L\right\}$。记圆周 $x^2+y^2=R^2$ 为 $L_R$，利用以上不等式估计$$I_R=\int_{L_R}\frac{y\,\mathrm{d}x-x\,\mathrm{d}y}{(x^2+xy+y^2)^2} ,$$并证明$$\lim_{R\to+\infty}I_R=0 .$$

**习题 3** @276

方向依纵轴的负方向，且大小等于作用点的横坐标的平方的力构成一个力场。求质量为 $m$ 的质点沿抛物线 $y^2=1-x$ 从点 $(1,0)$ 移到 $(0,1)$ 时，场力所做的功。

**习题 4** @276

计算下列第二类曲面积分：

(1) $\displaystyle\iint_\Sigma (x+y)\,\mathrm{d}y\,\mathrm{d}z+(y+z)\,\mathrm{d}z\,\mathrm{d}x+(z+x)\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 是中心在原点，边长为 $2h$ 的立方体 $[-h,h]\times[-h,h]\times[-h,h]$ 的表面，方向取外侧；

(2) $\displaystyle\iint_\Sigma yz\,\mathrm{d}z\,\mathrm{d}x$，其中 $\Sigma$ 是椭球面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$ 的上半部分，方向取上侧；

(3) $\displaystyle\iint_\Sigma z\,\mathrm{d}y\,\mathrm{d}z+x\,\mathrm{d}z\,\mathrm{d}x+y\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 是柱面 $x^2+y^2=1$ 被平面 $z=0$ 和 $z=4$ 所截部分，方向取外侧；

(4) $\displaystyle\iint_\Sigma zx\,\mathrm{d}y\,\mathrm{d}z+3\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 是抛物面 $z=4-x^2-y^2$ 在 $z\geqslant 0$ 部分，方向取下侧；

(5) $\displaystyle\iint_\Sigma [f(x,y,z)+x]\,\mathrm{d}y\,\mathrm{d}z+[2f(x,y,z)+y]\,\mathrm{d}z\,\mathrm{d}x+[f(x,y,z)+z]\,\mathrm{d}x\,\mathrm{d}y$，其中 $f(x,y,z)$ 为连续函数，$\Sigma$ 是平面 $x-y+z=1$ 在第四卦限部分，方向取上侧；

(6) $\displaystyle\iint_\Sigma x^2\,\mathrm{d}y\,\mathrm{d}z+y^2\,\mathrm{d}z\,\mathrm{d}x+(z^2+5)\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 是锥面 $z=\sqrt{x^2+y^2}\ (0\leqslant z\leqslant h)$，方向取下侧；

(7) $\displaystyle\iint_\Sigma \frac{\mathrm{e}^{\sqrt{z^2+x^2}}}{\sqrt{z^2+x^2}}\,\mathrm{d}z\,\mathrm{d}x$，其中 $\Sigma$ 是抛物面 $y=x^2+z^2$ 与平面 $y=1,\ y=2$ 所围立体的表面，方向取外侧；

(8) $\displaystyle\iint_\Sigma \frac{1}{x}\,\mathrm{d}y\,\mathrm{d}z+\frac{1}{y}\,\mathrm{d}z\,\mathrm{d}x+\frac{1}{z}\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 为椭球面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$，方向取外侧；

(9) $\displaystyle\iint_\Sigma x^2\,\mathrm{d}y\,\mathrm{d}z+y^2\,\mathrm{d}z\,\mathrm{d}x+z^2\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 是球面 $(x-a)^2+(y-b)^2+(z-c)^2=R^2$，方向取外侧。

### 14.3 Green 公式、Gauss 公式和 Stokes 公式（p276–291）

**定义 (简单闭曲线与 Jordan 曲线)** @276

设 $L$ 为平面上的一条曲线，它的方程是 $\boldsymbol{r}(t)=x(t)\mathbf{i}+y(t)\mathbf{j}$，$\alpha\leqslant t\leqslant\beta$。如果 $\boldsymbol{r}(\alpha)=\boldsymbol{r}(\beta)$，而且当 $t_1,t_2\in(\alpha,\beta)$，$t_1\neq t_2$ 时总成立 $\boldsymbol{r}(t_1)\neq\boldsymbol{r}(t_2)$，则称 $L$ 为**简单闭曲线**（或 **Jordan 曲线**）。这就是说，简单闭曲线除两个端点相重合外，曲线自身不相交。

**定义 (单连通区域与复连通区域)** @276

设 $D$ 为平面上的一个区域。如果 $D$ 内的任意一条封闭曲线都可以不经过 $D$ 外的点而连续地收缩成 $D$ 中一点，那么 $D$ 称为**单连通区域**，否则它称为**复连通区域**。例如，圆盘 $\{(x,y)\mid x^2+y^2<1\}$ 是单连通区域，而圆环 $\left\{(x,y)\ \middle|\ \frac12<x^2+y^2<1\right\}$ 是复连通区域。单连通区域 $D$ 也可以这样叙述：$D$ 内的任何一条封闭曲线所围的点集仍属于 $D$。因此，通俗地说，单连通区域之中不含有“洞”，而复连通区域之中会有“洞”。

**注 (区域边界的诱导定向)** @277

对于平面区域 $D$，我们给它的边界 $\partial D$ 规定一个正向：如果一个人沿 $\partial D$ 的这个方向行走时，$D$ 总是在他左边。这个定向也称为 $D$ 的**诱导定向**，带有这样定向的 $\partial D$ 称为 $D$ 的**正向边界**。例如，如图 14.3.1 所示的区域 $D$ 由 $L$ 与 $l$ 所围成，那么在我们规定的正向下，$L$ 为逆时针方向，而 $l$ 为顺时针方向。

**定理 14.3.1 (Green 公式)** @277

设 $D$ 为平面上由光滑或分段光滑的简单闭曲线所围的单连通闭区域。如果函数 $P(x,y)$，$Q(x,y)$ 在 $D$ 上具有连续偏导数，那么

$$\int_{\partial D}P\,\mathrm{d}x+Q\,\mathrm{d}y=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y,$$

其中 $\partial D$ 取正向，即诱导定向。

**注 (Green 公式在复连通区域上的推广)** @278

Green 公式还可以推广到具有有限个“洞”的复连通区域上去。以只有一个洞为例（见图 14.3.4），用光滑曲线联结其外边界 $L$ 上一点 $M$ 与内边界 $l$ 上一点 $N$，将 $D$ 割为单连通区域。由定理 14.3.1 得

$$\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y=\left(\int_L+\int_{\widehat{MN}}+\int_l+\int_{\widehat{NM}}\right)P\,\mathrm{d}x+Q\,\mathrm{d}y=\left(\int_L+\int_l\right)P\,\mathrm{d}x+Q\,\mathrm{d}y=\int_{\partial D}P\,\mathrm{d}x+Q\,\mathrm{d}y,$$

其中 $L$ 为逆时针方向，$l$ 为顺时针方向，这与 $\partial D$ 的诱导定向相同。

**注 (Green 公式的切向量与外法向量形式)** @278

记取诱导定向的 $\partial D$ 上的单位切向量为 $\boldsymbol{\tau}$，单位外法向量为 $\boldsymbol{n}$（见图 14.3.5），那么显然

$$\cos(\boldsymbol{n},y)=-\cos(\boldsymbol{\tau},x),\qquad \cos(\boldsymbol{n},x)=\sin(\boldsymbol{\tau},x).$$

因此得到 Green 公式的另一种常用表示形式

$$\begin{aligned} \iint_D\left(\frac{\partial F}{\partial x}+\frac{\partial G}{\partial y}\right)\mathrm{d}x\mathrm{d}y&=\int_{\partial D}F\,\mathrm{d}y-G\,\mathrm{d}x=\int_{\partial D}\bigl[F\sin(\boldsymbol{\tau},x)-G\cos(\boldsymbol{\tau},x)\bigr]\mathrm{d}s\\ &=\int_{\partial D}\bigl[F\cos(\boldsymbol{n},x)+G\cos(\boldsymbol{n},y)\bigr]\mathrm{d}s. \end{aligned}$$

这个形式便于记忆和推广。

**注 (Green 公式是 Newton–Leibniz 公式的推广)** @278

设 $f(x)$ 在 $[a,b]$ 上具有连续导数，取 $D=[a,b]\times[0,1]$（见图 14.3.6）。在 Green 公式中取 $P=0$，$Q=f(x)$，就得到

$$\iint_D f'(x)\,\mathrm{d}x\mathrm{d}y=\int_{\partial D}f(x)\,\mathrm{d}y.$$

利用化累次积分的方法就知道，等式左边就是 $\displaystyle\int_0^1\mathrm{d}y\int_a^b f'(x)\,\mathrm{d}x=\int_a^b f'(x)\,\mathrm{d}x$。而等式右边等于

$$\left(\int_{\overline{AB}}+\int_{\overline{BC}}+\int_{\overline{CD}}+\int_{\overline{DA}}\right)f(x)\,\mathrm{d}y=\left(\int_{\overline{BC}}+\int_{\overline{DA}}\right)f(x)\,\mathrm{d}y=\int_0^1 f(b)\,\mathrm{d}y+\int_1^0 f(a)\,\mathrm{d}y=f(b)-f(a).$$

这就得到 Newton–Leibniz 公式

$$\int_a^b f'(x)\,\mathrm{d}x=f(b)-f(a).$$

**注 (用曲线积分求区域面积)** @279

设 $D$ 为平面上的有界闭区域，其边界为分段光滑的简单闭曲线，则它的面积为

$$S=\int_{\partial D}x\,\mathrm{d}y=-\int_{\partial D}y\,\mathrm{d}x=\frac12\int_{\partial D}x\,\mathrm{d}y-y\,\mathrm{d}x,$$

其中 $\partial D$ 取正向。

**例 14.3.1 (用格林公式求椭圆面积)** @279

计算椭圆 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$（$a,b>0$）所围图形的面积（见图 14.3.7）。

**解** 此椭圆的参数方程为

$$x=a\cos\theta,\qquad y=b\sin\theta,\qquad 0\leqslant\theta\leqslant2\pi.$$

设椭圆的正向边界为 $L$，那么所求面积为

$$S=\frac12\int_L x\,\mathrm{d}y-y\,\mathrm{d}x=\frac12\int_0^{2\pi}\left(ab\cos^2\theta+ab\sin^2\theta\right)\mathrm{d}\theta=\frac{ab}{2}\int_0^{2\pi}\mathrm{d}\theta=\pi ab.$$

**例 14.3.2 (格林公式计算曲线积分)** @279

计算 $I=\displaystyle\int_L\sqrt{x^2+y^2}\,\mathrm{d}x+y\bigl[xy+\ln\bigl(x+\sqrt{x^2+y^2}\bigr)\bigr]\mathrm{d}y$，其中 $L$ 为曲线 $y=\sin x$，$0\leqslant x\leqslant\pi$ 与直线段 $y=0$，$0\leqslant x\leqslant\pi$ 所围区域 $D$ 的正向边界（见图 14.3.8）。

**解** 这时 $P=\sqrt{x^2+y^2}$，$Q=y\bigl[xy+\ln\bigl(x+\sqrt{x^2+y^2}\bigr)\bigr]$，则

$$\frac{\partial P}{\partial y}=\frac{y}{\sqrt{x^2+y^2}},\qquad \frac{\partial Q}{\partial x}=y^2+\frac{y}{\sqrt{x^2+y^2}}.$$

由 Green 公式得

$$I=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y=\iint_D y^2\,\mathrm{d}x\mathrm{d}y=\int_0^{\pi}\mathrm{d}x\int_0^{\sin x}y^2\,\mathrm{d}y=\frac13\int_0^{\pi}\sin^3x\,\mathrm{d}x=\frac49.$$

注意，在这个例子中，$P$ 和 $Q$ 在 $D$ 的边界点 $(0,0)$ 并不可偏导。请读者想想为什么可以这样直接计算。

**例 14.3.3 (补线后用格林公式)** @279

计算 $I=\displaystyle\int_L\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-m\right)\mathrm{d}y$，其中 $L$ 为圆 $(x-a)^2+y^2=a^2$（$a>0$）的上半圆周，方向为从点 $A(2a,0)$ 到原点 $O(0,0)$。

**解** 现在曲线不是闭的，不能直接用 Green 公式，但添加一条直线段 $\overline{OA}$（方向从 $O$ 到 $A$）后，$L$ 与 $\overline{OA}$ 合起来就是闭曲线（见图 14.3.9）。设这样得到的闭曲线所围的区域为 $D$。这时

$$P=\mathrm{e}^x\sin y-my,\qquad Q=\mathrm{e}^x\cos y-m,\qquad \frac{\partial P}{\partial y}=\mathrm{e}^x\cos y-m,\qquad \frac{\partial Q}{\partial x}=\mathrm{e}^x\cos y.$$

利用 Green 公式，得到

$$\int_L\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-m\right)\mathrm{d}y+\int_{\overline{OA}}\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-m\right)\mathrm{d}y=m\iint_D\mathrm{d}x\mathrm{d}y=\frac{m\pi a^2}{2}.$$

再计算沿 $\overline{OA}$ 的曲线积分。因为 $\overline{OA}$ 的方程为 $y=0$，$x:0\to2a$，那么

$$\int_{\overline{OA}}\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-m\right)\mathrm{d}y=\int_0^{2a}0\,\mathrm{d}x+0=0.$$

代入前面的式子，就有

$$\int_L\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-m\right)\mathrm{d}y=\frac{m\pi a^2}{2}.$$

**定义 14.3.1 (曲线积分与路径无关)** @280

设 $D$ 为平面区域，$P(x,y)$，$Q(x,y)$ 为 $D$ 上的连续函数。如果对于 $D$ 内任意两点 $A,B$，积分值

$$\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y$$

只与 $A,B$ 两点有关，而与从 $A$ 到 $B$ 的路径 $L$（这里只考虑光滑或分段光滑曲线）无关，就称曲线积分 $\displaystyle\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y$ **与路径无关**，否则称为**与路径有关**。

**定理 14.3.2 (Green 定理)** @280

设 $D$ 为平面上的单连通区域，$P(x,y)$，$Q(x,y)$ 在 $D$ 上具有连续偏导数。则下面的四个命题等价：

(1) 对于 $D$ 内的任意一条光滑（或分段光滑）闭曲线 $L$，

$$\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y=0;$$

(2) 曲线积分 $\displaystyle\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y$ 与路径无关；

(3) 存在 $D$ 上的可微函数 $U(x,y)$，使得

$$\mathrm{d}U=P\,\mathrm{d}x+Q\,\mathrm{d}y,$$

即 $P\,\mathrm{d}x+Q\,\mathrm{d}y$ 为 $U(x,y)$ 的全微分，这时称 $U(x,y)$ 为 1-形式 $P\,\mathrm{d}x+Q\,\mathrm{d}y$ 的**原函数**；

(4) 在 $D$ 内成立等式

$$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}.$$

**定理 14.3.3 (原函数存在与 Newton–Leibniz 型计算公式)** @282

设 $D$ 为平面单连通区域，$P(x,y)$ 和 $Q(x,y)$ 为 $D$ 上的连续函数。那么曲线积分 $\displaystyle\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y$ 与路径无关的充分必要条件是在 $D$ 上存在 $P\,\mathrm{d}x+Q\,\mathrm{d}y$ 的一个原函数 $U(x,y)$。这时，对于 $D$ 内任意两点 $A(x_A,y_A)$，$B(x_B,y_B)$，计算公式

$$\int_{\widehat{AB}}P\,\mathrm{d}x+Q\,\mathrm{d}y=U(x_B,y_B)-U(x_A,y_A)$$

成立，其中 $\widehat{AB}$ 为任意从 $A$ 到 $B$ 的路径。

**注 (用折线路径求原函数)** @282

求 $P\,\mathrm{d}x+Q\,\mathrm{d}y$ 的原函数常用的是如图 14.3.11 所示的两个积分路径。由于 $U(x,y)-U(x_0,y_0)=\displaystyle\int_{(x_0,y_0)}^{(x,y)}P\,\mathrm{d}x+Q\,\mathrm{d}y$，那么如果积分路径取 $ANB$，则

$$\begin{aligned} U(x,y)&=\int_{(x_0,y_0)}^{(x,y)}P\,\mathrm{d}x+Q\,\mathrm{d}y+U(x_0,y_0)\\ &=\int_{\overline{AN}}P\,\mathrm{d}x+Q\,\mathrm{d}y+\int_{\overline{NB}}P\,\mathrm{d}x+Q\,\mathrm{d}y+U(x_0,y_0)\\ &=\int_{x_0}^{x}P(x,y_0)\,\mathrm{d}x+\int_{y_0}^{y}Q(x,y)\,\mathrm{d}y+c, \end{aligned}$$

其中 $c=U(x_0,y_0)$ 为任意常数。若积分路径取 $AMB$，同样可以得到

$$U(x,y)=\int_{y_0}^{y}Q(x_0,y)\,\mathrm{d}y+\int_{x_0}^{x}P(x,y)\,\mathrm{d}x+c.$$

**例 14.3.4 (全微分与路径无关)** @283

证明：在整个 $xy$ 平面上，$\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-mx\right)\mathrm{d}y$ 是某个函数的全微分，求这样一个函数，并计算

$$I=\int_L\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-mx\right)\mathrm{d}y,$$

其中 $L$ 为从 $(0,0)$ 到 $(1,1)$ 的任意一条道路。

**解** 令 $P(x,y)=\mathrm{e}^x\sin y-my$，$Q(x,y)=\mathrm{e}^x\cos y-mx$，于是恒成立

$$\frac{\partial P}{\partial y}=\mathrm{e}^x\cos y-m=\frac{\partial Q}{\partial x}.$$

因此由定理 14.3.2 知 $\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-mx\right)\mathrm{d}y$ 是某个函数的全微分。

取路径如图 14.3.12，那么它的一个原函数为

$$\begin{aligned} U(x,y)&=\int_{(0,0)}^{(x,y)}\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-mx\right)\mathrm{d}y\\ &=\left(\int_{\overline{OA}}+\int_{\overline{AB}}\right)\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-mx\right)\mathrm{d}y\\ &=\int_0^x0\,\mathrm{d}x+\int_0^y\left(\mathrm{e}^x\cos y-mx\right)\mathrm{d}y=\mathrm{e}^x\sin y-mxy. \end{aligned}$$

于是由定理 14.3.3 得

$$I=\int_L\left(\mathrm{e}^x\sin y-my\right)\mathrm{d}x+\left(\mathrm{e}^x\cos y-mx\right)\mathrm{d}y=U(1,1)-U(0,0)=\mathrm{e}\sin1-m.$$

**例 14.3.5 (绕原点的闭曲线积分)** @283

计算 $\displaystyle\int_L\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2+y^2}$，其中 $L$ 为一条不经过原点的简单闭曲线，方向为逆时针方向。

**解** 设 $L$ 所围的区域为 $D$。这时 $P(x,y)=\dfrac{-y}{x^2+y^2}$，$Q(x,y)=\dfrac{x}{x^2+y^2}$，而

$$\frac{\partial P}{\partial y}=\frac{y^2-x^2}{\left(x^2+y^2\right)^2}=\frac{\partial Q}{\partial x},\qquad x^2+y^2\neq0,$$

那么当 $D$ 不包含原点时，由 Green 公式即得

$$\int_L\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2+y^2}=0.$$

当 $D$ 包含原点时，函数 $P,Q$ 在原点不满足 Green 公式的条件，因此不能直接使用。但在 $D$ 中挖去一个以原点为心，半径为 $r$ 的小圆盘后，对于余下的部分 Green 公式的条件就满足了。记 $D$ 中挖去小圆盘后的区域为 $D_1$，小圆盘的边界为 $l$（见图 14.3.13），在区域 $D_1$ 上应用 Green 公式得

$$\int_L\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2+y^2}-\int_l\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2+y^2}=0.$$

注意上式对 $l$ 取的方向是逆时针方向，这时 $l$ 的参数方程为

$$x=r\cos\theta,\qquad y=r\sin\theta\qquad(0\leqslant\theta\leqslant2\pi),$$

因此

$$\int_L\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2+y^2}=\int_l\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2+y^2}=\int_0^{2\pi}\frac{r^2\cos^2\theta+r^2\sin^2\theta}{r^2}\,\mathrm{d}\theta=2\pi.$$

**注 (定理 14.3.2 中两个条件的必要性)** @284

上面的例子说明，定理 14.3.2 中对于区域是单连通和函数 $P,Q$ 具有连续偏导数的要求是必要的。

**定义 (二维单连通区域与二维复连通区域)** @284

设 $\Omega$ 为空间上的一个区域。如果 $\Omega$ 内的任何一张封闭曲面所围的立体仍属于 $\Omega$，那么称 $\Omega$ 为**二维单连通区域**，否则称 $\Omega$ 为**二维复连通区域**。通俗地说，二维单连通区域之中不含有“洞”，而二维复连通区域之中含有“洞”。例如，单位球 $\{(x,y,z)\mid x^2+y^2+z^2<1\}$ 是二维单连通区域，而空心球 $\left\{(x,y,z)\ \middle|\ \frac12<x^2+y^2+z^2<1\right\}$ 是二维复连通区域。

**定理 14.3.4 (Gauss 公式)** @284

设 $\Omega$ 是 $\mathbf{R}^3$ 上由光滑（或分片光滑）的封闭曲面所围成的二维单连通闭区域，函数 $P(x,y,z)$，$Q(x,y,z)$ 和 $R(x,y,z)$ 在 $\Omega$ 上具有连续偏导数，则成立

$$\iiint_{\Omega}\left(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\right)\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iint_{\partial\Omega}P\,\mathrm{d}y\mathrm{d}z+Q\,\mathrm{d}z\mathrm{d}x+R\,\mathrm{d}x\mathrm{d}y,$$

这里 $\partial\Omega$ 的定向为外侧，它称为 $\Omega$ 的**诱导定向**。

**注 (Gauss 公式在二维复连通区域上的推广)** @285

Gauss 公式也可以推广到具有有限个“洞”的二维复连通区域上去。如对图 14.3.16 所示的有一个“洞”的区域，用适当的曲面将它分割成两个二维单连通区域后分别应用 Gauss 公式，再相加，即可推出 Gauss 公式依然成立。注意，这时区域外面的边界还是取外侧，但内部的边界却取内侧，但相对于区域，它们事实上都是外侧。

**注 (用曲面积分求体积)** @285

Gauss 公式说明了在空间中一个区域 $\Omega$ 上的三重积分与沿其边界 $\partial\Omega$ 的曲面积分间的内在关系，可视为 Green 公式的一个推广。与 Green 公式一样，Gauss 公式的一个直接应用就是可用沿区域 $\Omega$ 的边界的曲面积分来计算 $\Omega$ 的体积，具体地说就是

$$V=\iiint_{\Omega}\mathrm{d}x\mathrm{d}y\mathrm{d}z=\iint_{\partial\Omega}x\,\mathrm{d}y\mathrm{d}z=\iint_{\partial\Omega}y\,\mathrm{d}z\mathrm{d}x=\iint_{\partial\Omega}z\,\mathrm{d}x\mathrm{d}y=\frac13\iint_{\partial\Omega}x\,\mathrm{d}y\mathrm{d}z+y\,\mathrm{d}z\mathrm{d}x+z\,\mathrm{d}x\mathrm{d}y,$$

其中 $\partial\Omega$ 的定向为外侧。

**例 14.3.6 (用高斯公式求椭球体积)** @285

用上述公式计算椭球面 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}+\dfrac{z^2}{c^2}=1$ 所围椭球的体积。

**解** 椭球的体积在上一章已经计算过，这里采用另一种方法。椭球面的参数方程为

$$x=a\sin\varphi\cos\theta,\qquad y=b\sin\varphi\sin\theta,\qquad z=c\cos\varphi,\qquad 0\leqslant\theta\leqslant2\pi,\quad 0\leqslant\varphi\leqslant\pi,$$

于是

$$\frac{\partial(x,y)}{\partial(\varphi,\theta)}=ab\sin\varphi\cos\varphi.$$

所以，由以上公式得椭球的体积为

$$\begin{aligned} V&=\iint_{\partial\Omega}z\,\mathrm{d}x\mathrm{d}y=\iint_{\substack{0\leqslant\theta\leqslant2\pi\\ 0\leqslant\varphi\leqslant\pi}}c\cos\varphi\,\frac{\partial(x,y)}{\partial(\varphi,\theta)}\,\mathrm{d}\varphi\mathrm{d}\theta\\ &=abc\iint_{\substack{0\leqslant\theta\leqslant2\pi\\ 0\leqslant\varphi\leqslant\pi}}\sin\varphi\cos^2\varphi\,\mathrm{d}\varphi\mathrm{d}\theta=abc\int_0^{2\pi}\mathrm{d}\theta\int_0^{\pi}\sin\varphi\cos^2\varphi\,\mathrm{d}\varphi=\frac43\pi abc. \end{aligned}$$

请读者想想，为什么在运算中第一步到第二步时积分号前取“$+$”号。

**例 14.3.7 (高斯公式计算曲面积分)** @286

求 $\displaystyle\iint_{\Sigma}x^3\,\mathrm{d}y\mathrm{d}z+y^3\,\mathrm{d}z\mathrm{d}x+z^3\,\mathrm{d}x\mathrm{d}y$，其中 $\Sigma$ 为球面 $x^2+y^2+z^2=a^2$，方向取外侧。

**解** 由 Gauss 公式并应用球面坐标变换得

$$\begin{aligned} \iint_{\Sigma}x^3\,\mathrm{d}y\mathrm{d}z+y^3\,\mathrm{d}z\mathrm{d}x+z^3\,\mathrm{d}x\mathrm{d}y&=3\iiint_{x^2+y^2+z^2\leqslant a^2}\left(x^2+y^2+z^2\right)\mathrm{d}x\mathrm{d}y\mathrm{d}z\\ &=3\int_0^{2\pi}\mathrm{d}\theta\int_0^{\pi}\mathrm{d}\varphi\int_0^ar^4\sin\varphi\,\mathrm{d}r=\frac{12}{5}\pi a^5. \end{aligned}$$

**例 14.3.8 (用高斯公式求流量)** @286

设某种流体的速度为 $\boldsymbol{v}=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}$，求单位时间内流体流过曲面 $\Sigma:y=x^2+z^2$（$0\leqslant y\leqslant h$）的流量，其中 $\Sigma$ 的方向取左侧（见图 14.3.17）。

**解** 流量的计算公式为

$$\Phi=\iint_{\Sigma}\boldsymbol{v}\cdot\boldsymbol{n}\,\mathrm{d}S=\iint_{\Sigma}x\,\mathrm{d}y\mathrm{d}z+y\,\mathrm{d}z\mathrm{d}x+z\,\mathrm{d}x\mathrm{d}y.$$

由于 $\Sigma$ 不是封闭曲面，但添加一片曲面

$$\sigma:\ y=h,\qquad x^2+z^2\leqslant h$$

后，$\Sigma+\sigma$ 就是封闭曲面，这里 $\sigma$ 的方向取右侧。

记 $\Sigma+\sigma$ 所围的区域为 $\Omega$，则由 Gauss 公式，得

$$\iint_{\Sigma}x\,\mathrm{d}y\mathrm{d}z+y\,\mathrm{d}z\mathrm{d}x+z\,\mathrm{d}x\mathrm{d}y+\iint_{\sigma}x\,\mathrm{d}y\mathrm{d}z+y\,\mathrm{d}z\mathrm{d}x+z\,\mathrm{d}x\mathrm{d}y=\iiint_{\Omega}3\,\mathrm{d}x\mathrm{d}y\mathrm{d}z=3\int_0^{2\pi}\mathrm{d}\theta\int_0^{\sqrt{h}}r\,\mathrm{d}r\int_{r^2}^{h}\mathrm{d}y=\frac{3\pi}{2}h^2,$$

其中计算三重积分时利用了柱面坐标变换 $z=r\cos\theta$，$x=r\sin\theta$，$y=y$。由于

$$\iint_{\sigma}x\,\mathrm{d}y\mathrm{d}z+y\,\mathrm{d}z\mathrm{d}x+z\,\mathrm{d}x\mathrm{d}y=\iint_{\sigma}y\,\mathrm{d}z\mathrm{d}x=\iint_{x^2+z^2\leqslant h}h\,\mathrm{d}z\mathrm{d}x=\pi h^2,$$

所以

$$\Phi=\iint_{\Sigma}x\,\mathrm{d}y\mathrm{d}z+y\,\mathrm{d}z\mathrm{d}x+z\,\mathrm{d}x\mathrm{d}y=\frac{3\pi}{2}h^2-\pi h^2=\frac{\pi}{2}h^2.$$

**注 (曲面边界的诱导定向与右手定则)** @286

设 $\Sigma$ 为具有分段光滑边界的非封闭光滑双侧曲面。选定曲面的一侧，并如下规定 $\Sigma$ 的边界 $\partial\Sigma$ 的一个正向：如果一个人保持与曲面选定一侧的法向量同向站立，当他沿 $\partial\Sigma$ 的这个方向行走时，曲面 $\Sigma$ 总是在他左边。$\partial\Sigma$ 的这个定向也称为 $\Sigma$ 的**诱导定向**，这种定向方法称为**右手定则**。

**定理 14.3.5 (Stokes 公式)** @286

设 $\Sigma$ 为光滑曲面，其边界 $\partial\Sigma$ 为分段光滑闭曲线。若函数 $P(x,y,z)$，$Q(x,y,z)$，$R(x,y,z)$ 在 $\Sigma$ 及其边界 $\partial\Sigma$ 上具有连续偏导数，则成立

$$\begin{aligned} \int_{\partial\Sigma}P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z&=\iint_{\Sigma}\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)\mathrm{d}y\mathrm{d}z+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)\mathrm{d}z\mathrm{d}x+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\mathrm{d}y\\ &=\iint_{\Sigma}\left[\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)\cos\alpha+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)\cos\beta+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\cos\gamma\right]\mathrm{d}S, \end{aligned}$$

其中 $\partial\Sigma$ 取诱导定向。

**注 (Stokes 公式的行列式记法)** @288

利用行列式记号，可以将 Stokes 公式写成

$$\int_{\partial\Sigma}P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z=\iint_{\Sigma}\begin{vmatrix}\mathrm{d}y\mathrm{d}z&\mathrm{d}z\mathrm{d}x&\mathrm{d}x\mathrm{d}y\\[2pt]\dfrac{\partial}{\partial x}&\dfrac{\partial}{\partial y}&\dfrac{\partial}{\partial z}\\[6pt]P&Q&R\end{vmatrix}=\iint_{\Sigma}\begin{vmatrix}\cos\alpha&\cos\beta&\cos\gamma\\[2pt]\dfrac{\partial}{\partial x}&\dfrac{\partial}{\partial y}&\dfrac{\partial}{\partial z}\\[6pt]P&Q&R\end{vmatrix}\mathrm{d}S.$$

Stokes 定理说明了沿曲面 $\Sigma$ 的曲面积分与沿其边界 $\partial\Sigma$ 的曲线积分间的内在关系，它也是 Green 公式的一个自然推广（这时在 Green 公式中，平面区域的定向为指向读者）。

**例 14.3.9 (斯托克斯公式计算)** @288

计算 $I=\displaystyle\int_L\left(y^2-z^2\right)\mathrm{d}x+\left(z^2-x^2\right)\mathrm{d}y+\left(x^2-y^2\right)\mathrm{d}z$，其中 $L$ 为平面 $x+y+z=1$ 被三个坐标平面所截三角形 $\Sigma$ 的边界，若从 $x$ 轴的正向看去，定向为逆时针方向（见图 14.3.19）。

**解** 由 Stokes 公式得

$$\begin{aligned} I&=\int_L\left(y^2-z^2\right)\mathrm{d}x+\left(z^2-x^2\right)\mathrm{d}y+\left(x^2-y^2\right)\mathrm{d}z\\ &=\iint_{\Sigma}\begin{vmatrix}\cos\alpha&\cos\beta&\cos\gamma\\[2pt]\dfrac{\partial}{\partial x}&\dfrac{\partial}{\partial y}&\dfrac{\partial}{\partial z}\\[6pt]y^2-z^2&z^2-x^2&x^2-y^2\end{vmatrix}\mathrm{d}S\\ &=-2\iint_{\Sigma}\bigl[(y+z)\cos\alpha+(x+z)\cos\beta+(x+y)\cos\gamma\bigr]\mathrm{d}S. \end{aligned}$$

由于 $\Sigma$ 的方程为 $x+y+z=1$，定向为上侧（这是要与 $L$ 的定向相配合来使用 Stokes 公式），则易计算

$$\cos\alpha=\cos\beta=\cos\gamma=\frac{1}{\sqrt3}.$$

因此注意到在三角形 $\Sigma$ 上成立 $x+y+z=1$，且 $\Sigma$ 的面积为 $\dfrac{\sqrt3}{2}$，就得

$$I=-\frac{4}{\sqrt3}\iint_{\Sigma}(x+y+z)\,\mathrm{d}S=-\frac{4}{\sqrt3}\iint_{\Sigma}\mathrm{d}S=-2.$$

**例 14.3.10 (交线上的斯托克斯公式)** @289

计算 $I=\displaystyle\int_L\left(y^2+z^2\right)\mathrm{d}x+\left(z^2+x^2\right)\mathrm{d}y+\left(x^2+y^2\right)\mathrm{d}z$，其中 $L$ 是上半球面 $x^2+y^2+z^2=2Rx$（$z\geqslant0$）与圆柱面 $x^2+y^2=2rx$（$R>r>0$）的交线，从 $z$ 轴的正向看去，是逆时针方向（见图 14.3.20）。

**解** 记在球面 $x^2+y^2+z^2=2Rx$ 上由 $L$ 所围的曲面为 $\Sigma$。由于 $L$ 的定向，为应用 Stokes 定理取 $\Sigma$ 的定向为上侧，所以其法向量的方向余弦为

$$\cos\alpha=\frac{x-R}{R},\qquad \cos\beta=\frac{y}{R},\qquad \cos\gamma=\frac{z}{R}.$$

于是由 Stokes 定理得

$$\begin{aligned} I&=\int_L\left(y^2+z^2\right)\mathrm{d}x+\left(z^2+x^2\right)\mathrm{d}y+\left(x^2+y^2\right)\mathrm{d}z\\ &=\iint_{\Sigma}\begin{vmatrix}\cos\alpha&\cos\beta&\cos\gamma\\[2pt]\dfrac{\partial}{\partial x}&\dfrac{\partial}{\partial y}&\dfrac{\partial}{\partial z}\\[6pt]y^2+z^2&z^2+x^2&x^2+y^2\end{vmatrix}\mathrm{d}S\\ &=2\iint_{\Sigma}\bigl[(y-z)\cos\alpha+(z-x)\cos\beta+(x-y)\cos\gamma\bigr]\mathrm{d}S\\ &=2\iint_{\Sigma}\left[(y-z)\frac{x-R}{R}+(z-x)\frac{y}{R}+(x-y)\frac{z}{R}\right]\mathrm{d}S\\ &=2\left(\iint_{\Sigma}z\,\mathrm{d}S-\iint_{\Sigma}y\,\mathrm{d}S\right). \end{aligned}$$

由于曲面 $\Sigma$ 关于 $xz$ 平面对称，因此

$$\iint_{\Sigma}y\,\mathrm{d}S=0.$$

而在上半球面 $x^2+y^2+z^2=2Rx$（$z\geqslant0$）上，$z=\sqrt{2Rx-x^2-y^2}$，所以在 $\Sigma$ 上有

$$\sqrt{1+\left(\frac{\partial z}{\partial x}\right)^2+\left(\frac{\partial z}{\partial y}\right)^2}=\sqrt{1+\frac{(x-R)^2}{z^2}+\frac{y^2}{z^2}}=\frac{R}{z}.$$

利用曲面积分的计算公式就得

$$I=2\iint_{\Sigma}z\,\mathrm{d}S=2\iint_{(x-r)^2+y^2\leqslant r^2}z\frac{R}{z}\,\mathrm{d}x\mathrm{d}y=2R\iint_{(x-r)^2+y^2\leqslant r^2}\mathrm{d}x\mathrm{d}y=2\pi r^2R.$$

#### 习题（p289–292）

**习题 1** @289

利用 Green 公式计算下列积分：

(1) $\displaystyle\int_L (x+y)^2\,\mathrm{d}x-(x^2+y^2)\,\mathrm{d}y$，其中 $L$ 是以 $A(1,1),B(3,2),C(2,5)$ 为顶点的三角形的边界，逆时针方向；

(2) $\displaystyle\int_L xy^2\,\mathrm{d}x-x^2y\,\mathrm{d}y$，其中 $L$ 是圆周 $x^2+y^2=a^2$，逆时针方向；

(3) $\displaystyle\int_L (x^2y\cos x+2xy\sin x-y^2\mathrm{e}^x)\,\mathrm{d}x+(x^2\sin x-2y\mathrm{e}^x)\,\mathrm{d}y$，其中 $L$ 是星形线 $x^{\frac{2}{3}}+y^{\frac{2}{3}}=a^{\frac{2}{3}}\ (a>0)$，逆时针方向；

(4) $\displaystyle\int_L \mathrm{e}^x[(1-\cos y)\,\mathrm{d}x-(y-\sin y)\,\mathrm{d}y]$，其中 $L$ 是曲线 $y=\sin x$ 上从 $(0,0)$ 到 $(\pi,0)$ 的一段；

(5) $\displaystyle\int_L (x^2-y)\,\mathrm{d}x-(x+\sin^2 y)\,\mathrm{d}y$，其中 $L$ 是圆周 $x^2+y^2=2x$ 的上半部分，方向从点 $(0,0)$ 到点 $(2,0)$；

(6) $\displaystyle\int_L [\mathrm{e}^x\sin y-b(x+y)]\,\mathrm{d}x+(\mathrm{e}^x\cos y-ax)\,\mathrm{d}y$，其中 $a,b$ 是正常数，$L$ 为从点 $A(2a,0)$ 沿曲线 $y=\sqrt{2ax-x^2}$ 到点 $O(0,0)$ 的一段；

(7) $\displaystyle\int_L \frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{4x^2+y^2}$，其中 $L$ 是以点 $(1,0)$ 为中心，$R$ 为半径的圆周 $(R>1)$，逆时针方向；

(8) $\displaystyle\int_L \frac{(x-y)\,\mathrm{d}x+(x+4y)\,\mathrm{d}y}{x^2+4y^2}$，其中 $L$ 为单位圆周 $x^2+y^2=1$，逆时针方向；

(9) $\displaystyle\int_L \frac{\mathrm{e}^x[(x\sin y-y\cos y)\,\mathrm{d}x+(x\cos y-y\sin y)\,\mathrm{d}y]}{x^2+y^2}$，其中 $L$ 是包围原点的简单光滑闭曲线，逆时针方向。

**习题 2** @290

利用曲线积分，求下列曲线所围成的图形的面积：

(1) 星形线 $x=a\cos^3 t,\ y=a\sin^3 t$；

(2) 抛物线 $(x+y)^2=ax\ (a>0)$ 与 $x$ 轴；

(3) 旋轮线的一段：$$\begin{cases} x=a(t-\sin t),\\ y=a(1-\cos t), \end{cases}\quad t\in[0,2\pi]$$与 $x$ 轴。

**习题 3** @290

先证明曲线积分与路径无关，再计算积分值：

(1) $\displaystyle\int_{(0,0)}^{(1,1)}(x-y)(\mathrm{d}x-\mathrm{d}y)$；

(2) $\displaystyle\int_{(2,1)}^{(1,2)}\varphi(x)\,\mathrm{d}x+\psi(y)\,\mathrm{d}y$，其中 $\varphi(x),\psi(y)$ 为连续函数；

(3) $\displaystyle\int_{(1,0)}^{(2,1)}\frac{x\,\mathrm{d}x+y\,\mathrm{d}y}{\sqrt{x^2+y^2}}$，沿不通过原点的路径。

**习题 4** @290

证明：$(2x\cos y+y^2\cos x)\,\mathrm{d}x+(2y\sin x-x^2\sin y)\,\mathrm{d}y$ 在整个 $xy$ 平面上是某个函数的全微分，并找出它的一个原函数。

**习题 5** @290

证明：$\dfrac{x\,\mathrm{d}x+y\,\mathrm{d}y}{x^2+y^2}$ 在除去 $y$ 的负半轴及原点的裂缝 $xy$ 平面上是某个函数的全微分，并找出它的一个原函数。

**习题 6** @290

设 $Q(x,y)$ 在 $xy$ 平面上有连续偏导数，曲线积分 $\displaystyle\int_L 2xy\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y$ 与路径无关，并且对任意 $t$ 恒有$$\int_{(0,0)}^{(t,1)}2xy\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y=\int_{(0,0)}^{(1,t)}2xy\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y ,$$求 $Q(x,y)$。

**习题 7** @291

确定常数 $\lambda$，使得右半平面 $x>0$ 上的向量函数$$\boldsymbol{r}(x,y)=2xy(x^4+y^2)^\lambda\boldsymbol{i}-x^2(x^4+y^2)^\lambda\boldsymbol{j}$$为某二元函数 $u(x,y)$ 的梯度，并求 $u(x,y)$。

**习题 8** @291

设一力场为 $\boldsymbol{F}=(3x^2y+8xy^2)\boldsymbol{i}+(x^3+8x^2y+12y\mathrm{e}^y)\boldsymbol{j}$，证明：质点在此场内移动时，场力所做的功与路径无关。

**习题 9** @291

利用 Gauss 公式计算下列曲面积分：

(1) $\displaystyle\iint_\Sigma x^2\,\mathrm{d}y\,\mathrm{d}z+y^2\,\mathrm{d}z\,\mathrm{d}x+z^2\,\mathrm{d}x\,\mathrm{d}y$，$\Sigma$ 为立方体 $0\leqslant x,y,z\leqslant a$ 的表面，方向取外侧；

(2) $\displaystyle\iint_\Sigma (x-y+z)\,\mathrm{d}y\,\mathrm{d}z+(y-z+x)\,\mathrm{d}z\,\mathrm{d}x+(z-x+y)\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 为闭曲面$$|x-y+z|+|y-z+x|+|z-x+y|=1 ,$$方向取外侧；

(3) $\displaystyle\iint_\Sigma (x^2\cos\alpha+y^2\cos\beta+z^2\cos\gamma)\,\mathrm{d}S$，其中 $\Sigma$ 为锥面 $z^2=x^2+y^2$ 介于平面 $z=0$ 与 $z=h\ (h>0)$ 之间的部分，方向取下侧；

(4) $\displaystyle\iint_\Sigma x\,\mathrm{d}y\,\mathrm{d}z+y\,\mathrm{d}z\,\mathrm{d}x+z\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 为上半球面 $z=\sqrt{R^2-x^2-y^2}$，方向取上侧；

(5) $\displaystyle\iint_\Sigma 2(1-x^2)\,\mathrm{d}y\,\mathrm{d}z+8xy\,\mathrm{d}z\,\mathrm{d}x-4zx\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 是由 $xy$ 平面上的曲线 $x=\mathrm{e}^y\ (0\leqslant y\leqslant a)$ 绕 $x$ 轴旋转而成的旋转面，曲面的法向量与 $x$ 轴的正向的夹角为钝角；

(6) $\displaystyle\iint_\Sigma (2x+z)\,\mathrm{d}y\,\mathrm{d}z+z\,\mathrm{d}x\,\mathrm{d}y$，其中 $\Sigma$ 是曲面 $z=x^2+y^2\ (0\leqslant z\leqslant 1)$，曲面的法向量与 $z$ 轴的正向的夹角为锐角；

(7) $\displaystyle\iint_\Sigma \frac{ax\,\mathrm{d}y\,\mathrm{d}z+(a+z)^2\,\mathrm{d}x\,\mathrm{d}y}{(x^2+y^2+z^2)^{1/2}}\ (a>0)$，其中 $\Sigma$ 是下半球面 $z=-\sqrt{a^2-x^2-y^2}$，方向取上侧；

(8) $\displaystyle\iint_\Sigma \frac{x\,\mathrm{d}y\,\mathrm{d}z+y\,\mathrm{d}z\,\mathrm{d}x+z\,\mathrm{d}x\,\mathrm{d}y}{(x^2+y^2+z^2)^{3/2}}$，其中 $\Sigma$ 是

(i) 椭球面 $x^2+2y^2+3z^2=1$，方向取外侧；

(ii) 抛物面 $1-\dfrac{z}{5}=\dfrac{(x-2)^2}{16}+\dfrac{(y-1)^2}{9}\ (z\geqslant 0)$，方向取上侧。

**习题 10** @291

利用 Gauss 公式证明阿基米德原理：将物体全部浸没在液体中时，物体所受的浮力等于与物体同体积的液体的重量，而方向是垂直向上的。

**习题 11** @291

设某种流体的速度场为 $\boldsymbol{v}=yz\,\boldsymbol{i}+xz\,\boldsymbol{j}+xy\,\boldsymbol{k}$，求单位时间内流体

(1) 流过圆柱 $x^2+y^2\leqslant a^2,\ 0\leqslant z\leqslant h$ 的侧面（方向取外侧）的流量；

(2) 流过该圆柱的全表面（方向取外侧）的流量。

**习题 12** @291

利用 Stokes 公式计算下列曲线积分：

(1) $\displaystyle\int_L y\,\mathrm{d}x+z\,\mathrm{d}y+x\,\mathrm{d}z$，其中 $L$ 是球面 $x^2+y^2+z^2=a^2$ 与平面 $x+y+z=0$ 的交线（它是圆周），从 $x$ 轴的正向看去，此圆周的方向是逆时针方向；

(2) $\displaystyle\int_L 3z\,\mathrm{d}x+5x\,\mathrm{d}y-2y\,\mathrm{d}z$，其中 $L$ 是圆柱面 $x^2+y^2=1$ 与平面 $z=y+3$ 的交线（它是椭圆），从 $z$ 轴的正向看去，是逆时针方向；

(3) $\displaystyle\int_L (y-z)\,\mathrm{d}x+(z-x)\,\mathrm{d}y+(x-y)\,\mathrm{d}z$，其中 $L$ 为圆柱面 $x^2+y^2=a^2$ 和平面 $\dfrac{x}{a}+\dfrac{z}{h}=1\ (a>0,h>0)$ 的交线（它是椭圆），从 $x$ 轴的正向看去，是逆时针方向；

(4) $\displaystyle\int_L (y^2-z^2)\,\mathrm{d}x+(z^2-x^2)\,\mathrm{d}y+(x^2-y^2)\,\mathrm{d}z$，其中 $L$ 是用平面 $x+y+z=\dfrac{3}{2}$ 截立方体 $0\leqslant x,y,z\leqslant 1$ 的表面所得的截痕，从 $x$ 轴的正向看去，是逆时针方向；

(5) $\displaystyle\int_L (x^2-yz)\,\mathrm{d}x+(y^2-xz)\,\mathrm{d}y+(z^2-xy)\,\mathrm{d}z$，其中 $L$ 是沿着螺线 $x=a\cos\varphi,\ y=a\sin\varphi,\ z=\dfrac{h}{2\pi}\varphi$ 从点 $A(a,0,0)$ 至点 $B(a,0,h)$ 的路径；

(6) $\displaystyle\int_L (y^2-z^2)\,\mathrm{d}x+(2z^2-x^2)\,\mathrm{d}y+(3x^2-y^2)\,\mathrm{d}z$，其中 $L$ 是平面 $x+y+z=2$ 与柱面 $|x|+|y|=1$ 的交线，从 $z$ 轴的正向看去，是逆时针方向。

**习题 13** @292

设 $f(t)$ 是 $\mathbf{R}$ 上恒为正值的连续函数，$L$ 是逆时针方向的圆周 $(x-a)^2+(y-a)^2=1$。证明$$\int_L xf(y)\,\mathrm{d}y-\frac{y}{f(x)}\,\mathrm{d}x\geqslant 2\pi .$$

**习题 14** @292

设 $D$ 为两条直线 $y=x,\ y=4x$ 和两条双曲线 $xy=1,\ xy=4$ 所围成的区域，$F(u)$ 是具有连续导数的一元函数，记 $f(u)=F'(u)$。证明$$\int_{\partial D}\frac{F(xy)}{y}\,\mathrm{d}y=\ln 2\int_{1}^{4}f(u)\,\mathrm{d}u ,$$其中 $\partial D$ 的方向为逆时针方向。

**习题 15** @292

证明：若 $\Sigma$ 为封闭曲面，$\boldsymbol{l}$ 为一固定向量，则$$\iint_\Sigma \cos(\boldsymbol{n},\boldsymbol{l})\,\mathrm{d}S=0 ,$$其中 $\boldsymbol{n}$ 为曲面 $\Sigma$ 的单位外法向量。

**习题 16** @292

设区域 $\Omega$ 由分片光滑封闭曲面 $\Sigma$ 所围成。证明：$$\iiint_\Omega \frac{\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z}{r}=\frac{1}{2}\iint_\Sigma \cos(\boldsymbol{r},\boldsymbol{n})\,\mathrm{d}S ,$$其中 $\boldsymbol{n}$ 为曲面 $\Sigma$ 的单位外法向量，$\boldsymbol{r}=(x,y,z),\ r=\sqrt{x^2+y^2+z^2}$。

**习题 17** @292

设函数 $P(x,y,z),Q(x,y,z)$ 和 $R(x,y,z)$ 在 $\mathbf{R}^3$ 上具有连续偏导数，且对于任意光滑曲面 $\Sigma$，成立$$\iint_\Sigma P\,\mathrm{d}y\,\mathrm{d}z+Q\,\mathrm{d}z\,\mathrm{d}x+R\,\mathrm{d}x\,\mathrm{d}y=0 .$$证明：在 $\mathbf{R}^3$ 上，$\dfrac{\partial P}{\partial x}+\dfrac{\partial Q}{\partial y}+\dfrac{\partial R}{\partial z}\equiv 0$。

**习题 18** @292

设 $L$ 是平面 $x\cos\alpha+y\cos\beta+z\cos\gamma-p=0$ 上的简单闭曲线，它所包围的区域 $D$ 的面积为 $S$，其中 $(\cos\alpha,\cos\beta,\cos\gamma)$ 是平面取定方向上的单位向量。证明$$S=\frac{1}{2}\int_L\begin{vmatrix} \mathrm{d}x & \mathrm{d}y & \mathrm{d}z\\ \cos\alpha & \cos\beta & \cos\gamma\\ x & y & z \end{vmatrix} ,$$其中 $L$ 的定向与平面的定向符合右手定则。

### 14.4 微分形式的外微分（p292–295）

**注 (0-形式的微分)** @292

设 $U\subset\mathbf{R}^n$ 为区域，$U$ 上的可微函数 $f(x_1,x_2,\cdots,x_n)$ 的全微分为

$$\mathrm{d}f=\sum_{i=1}^{n}\frac{\partial f}{\partial x_i}\,\mathrm{d}x_i .$$

这可以理解为，一个 $0$-形式作了微分运算后成为了 $1$-形式。

**定义 (外微分)** @293

将上述微分运算 $\mathrm{d}$ 推广到 $\Lambda^k$ 上去。对 $\Lambda^k$ 中的任意一个 $k$-形式

$$\omega=\sum_{1\le i_1<i_2<\cdots<i_k\le n} g_{i_1i_2\cdots i_k}(\boldsymbol{x})\,\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k},$$

定义

$$\begin{aligned} \mathrm{d}\omega&=\sum_{1\le i_1<i_2<\cdots<i_k\le n}\bigl(\mathrm{d}g_{i_1i_2\cdots i_k}(\boldsymbol{x})\bigr)\wedge\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k}\\ &=\sum_{1\le i_1<i_2<\cdots<i_k\le n}\ \sum_{i=1}^{n}\frac{\partial g_{i_1i_2\cdots i_k}}{\partial x_i}\,\mathrm{d}x_i\wedge\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k}. \end{aligned}$$

同时，对空间 $\Lambda=\Lambda^0+\Lambda^1+\cdots+\Lambda^n$ 上的任意一个元素

$$\omega=\omega_0+\omega_1+\cdots+\omega_n,\qquad \omega_i\in\Lambda^i,$$

定义

$$\mathrm{d}\omega=\mathrm{d}\omega_0+\mathrm{d}\omega_1+\cdots+\mathrm{d}\omega_n.$$

这样一来，微分运算 $\mathrm{d}:\Lambda\to\Lambda$ 就是线性的，即 $\mathrm{d}(\alpha\omega+\beta\eta)=\alpha\,\mathrm{d}\omega+\beta\,\mathrm{d}\eta$，其中 $\omega,\eta\in\Lambda$，$\alpha,\beta$ 为常数。这样的微分运算 $\mathrm{d}$ 称为**外微分**。

**命题 (基本形式的微分为零)** @293

由定义直接得

$$\mathrm{d}(\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k})=\mathrm{d}(1\cdot\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k})=(\mathrm{d}1)\wedge\mathrm{d}x_{i_1}\wedge\mathrm{d}x_{i_2}\wedge\cdots\wedge\mathrm{d}x_{i_k}=0.$$

**例 14.4.1 (平面 1-形式的外微分)** @293

设 $\omega=P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y$ 为 $\mathbf{R}^2$ 上的 $1$-形式，则

$$\begin{aligned} \mathrm{d}\omega&=(\mathrm{d}P)\wedge\mathrm{d}x+(\mathrm{d}Q)\wedge\mathrm{d}y\\ &=\Bigl(\frac{\partial P}{\partial x}\mathrm{d}x+\frac{\partial P}{\partial y}\mathrm{d}y\Bigr)\wedge\mathrm{d}x+\Bigl(\frac{\partial Q}{\partial x}\mathrm{d}x+\frac{\partial Q}{\partial y}\mathrm{d}y\Bigr)\wedge\mathrm{d}y\\ &=\frac{\partial P}{\partial y}\,\mathrm{d}y\wedge\mathrm{d}x+\frac{\partial Q}{\partial x}\,\mathrm{d}x\wedge\mathrm{d}y=\Bigl(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Bigr)\mathrm{d}x\wedge\mathrm{d}y. \end{aligned}$$

**例 14.4.2 (空间 1-形式的外微分)** @293

设 $\omega=P(x,y,z)\,\mathrm{d}x+Q(x,y,z)\,\mathrm{d}y+R(x,y,z)\,\mathrm{d}z$ 为 $\mathbf{R}^3$ 上的 $1$-形式，则

$$\begin{aligned} \mathrm{d}\omega&=(\mathrm{d}P)\wedge\mathrm{d}x+(\mathrm{d}Q)\wedge\mathrm{d}y+(\mathrm{d}R)\wedge\mathrm{d}z\\ &=\Bigl(\frac{\partial P}{\partial x}\mathrm{d}x+\frac{\partial P}{\partial y}\mathrm{d}y+\frac{\partial P}{\partial z}\mathrm{d}z\Bigr)\wedge\mathrm{d}x+\Bigl(\frac{\partial Q}{\partial x}\mathrm{d}x+\frac{\partial Q}{\partial y}\mathrm{d}y+\frac{\partial Q}{\partial z}\mathrm{d}z\Bigr)\wedge\mathrm{d}y\\ &\qquad+\Bigl(\frac{\partial R}{\partial x}\mathrm{d}x+\frac{\partial R}{\partial y}\mathrm{d}y+\frac{\partial R}{\partial z}\mathrm{d}z\Bigr)\wedge\mathrm{d}z\\ &=\Bigl(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\Bigr)\mathrm{d}y\wedge\mathrm{d}z+\Bigl(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\Bigr)\mathrm{d}z\wedge\mathrm{d}x+\Bigl(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Bigr)\mathrm{d}x\wedge\mathrm{d}y. \end{aligned}$$

**例 14.4.3 (空间 2-形式的外微分)** @293

设

$$\omega=P(x,y,z)\,\mathrm{d}y\wedge\mathrm{d}z+Q(x,y,z)\,\mathrm{d}z\wedge\mathrm{d}x+R(x,y,z)\,\mathrm{d}x\wedge\mathrm{d}y$$

为 $\mathbf{R}^3$ 上的 $2$-形式，则

$$\begin{aligned} \mathrm{d}\omega&=(\mathrm{d}P)\wedge\mathrm{d}y\wedge\mathrm{d}z+(\mathrm{d}Q)\wedge\mathrm{d}z\wedge\mathrm{d}x+(\mathrm{d}R)\wedge\mathrm{d}x\wedge\mathrm{d}y\\ &=\Bigl(\frac{\partial P}{\partial x}\mathrm{d}x+\frac{\partial P}{\partial y}\mathrm{d}y+\frac{\partial P}{\partial z}\mathrm{d}z\Bigr)\wedge\mathrm{d}y\wedge\mathrm{d}z+\Bigl(\frac{\partial Q}{\partial x}\mathrm{d}x+\frac{\partial Q}{\partial y}\mathrm{d}y+\frac{\partial Q}{\partial z}\mathrm{d}z\Bigr)\wedge\mathrm{d}z\wedge\mathrm{d}x\\ &\qquad+\Bigl(\frac{\partial R}{\partial x}\mathrm{d}x+\frac{\partial R}{\partial y}\mathrm{d}y+\frac{\partial R}{\partial z}\mathrm{d}z\Bigr)\wedge\mathrm{d}x\wedge\mathrm{d}y\\ &=\Bigl(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\Bigr)\mathrm{d}x\wedge\mathrm{d}y\wedge\mathrm{d}z. \end{aligned}$$

**命题 (外微分的乘积法则)** @294

设 $\omega$ 为 $k$-形式，$\eta$ 为 $l$-形式，则

$$\mathrm{d}(\omega\wedge\eta)=\mathrm{d}\omega\wedge\eta+(-1)^k\omega\wedge\mathrm{d}\eta .$$

**例 14.4.4 (0-形式的外微分两次为零)** @294

设 $\omega\in\Lambda$，定义 $\mathrm{d}^2\omega=\mathrm{d}(\mathrm{d}\omega)$；以下讨论中假设微分形式的系数都具有二阶连续偏导数。

设 $f\in\Lambda^0$ 为 $0$-形式，则

$$\mathrm{d}^2f=0 .$$

**命题 (外微分两次为零)** @294

对任意 $\omega\in\Lambda$，有

$$\mathrm{d}^2\omega=0 .$$

**注 (Green、Stokes、Gauss、Newton–Leibniz 公式的统一)** @294

先看 Green 公式

$$\int_{\partial D}P\,\mathrm{d}x+Q\,\mathrm{d}y=\iint_{D}\Bigl(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Bigr)\mathrm{d}x\mathrm{d}y,$$

其中 $\partial D$ 取 $D$ 的诱导定向。将 $\mathrm{d}x\wedge\mathrm{d}y$ 看成有向面积元素，若再把它看成正面积元素 $\mathrm{d}x\mathrm{d}y$，上式就可以表为

$$\int_{\partial D}P\,\mathrm{d}x+Q\,\mathrm{d}y=\iint_{D}\Bigl(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Bigr)\mathrm{d}x\wedge\mathrm{d}y .$$

因此由例 14.4.1 得到，对于 $1$-形式 $\omega=P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y$ 成立

$$\int_{\partial D}\omega=\iint_{D}\mathrm{d}\omega .$$

再看 Stokes 公式

$$\begin{aligned} &\int_{\partial\Sigma}P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z\\ &\qquad=\iint_{\Sigma}\Bigl(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\Bigr)\mathrm{d}y\wedge\mathrm{d}z+\Bigl(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\Bigr)\mathrm{d}z\wedge\mathrm{d}x+\Bigl(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Bigr)\mathrm{d}x\wedge\mathrm{d}y, \end{aligned}$$

其中 $\partial\Sigma$ 取 $\Sigma$ 的诱导定向。等式左边和右边分别是 $1$-形式和 $2$-形式在定向曲线和曲面上的积分，因此由例 14.4.2 可知，对于 $1$-形式 $\omega=P(x,y,z)\,\mathrm{d}x+Q(x,y,z)\,\mathrm{d}y+R(x,y,z)\,\mathrm{d}z$，上式就是

$$\int_{\partial\Sigma}\omega=\iint_{\Sigma}\mathrm{d}\omega .$$

同样地，对于 Gauss 公式

$$\iint_{\partial\Omega}P\,\mathrm{d}y\mathrm{d}z+Q\,\mathrm{d}z\mathrm{d}x+R\,\mathrm{d}x\mathrm{d}y=\iiint_{\Omega}\Bigl(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\Bigr)\mathrm{d}x\mathrm{d}y\mathrm{d}z,$$

如果将有向体积元素 $\mathrm{d}x\wedge\mathrm{d}y\wedge\mathrm{d}z$ 看成正体积元素 $\mathrm{d}x\mathrm{d}y\mathrm{d}z$，它就可以表为

$$\iint_{\partial\Omega}P\,\mathrm{d}y\wedge\mathrm{d}z+Q\,\mathrm{d}z\wedge\mathrm{d}x+R\,\mathrm{d}x\wedge\mathrm{d}y=\iiint_{\Omega}\Bigl(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}\Bigr)\mathrm{d}x\wedge\mathrm{d}y\wedge\mathrm{d}z,$$

其中 $\partial\Omega$ 取 $\Omega$ 的诱导定向。因此由例 14.4.3 可知，对于 $2$-形式

$$\omega=P(x,y,z)\,\mathrm{d}y\wedge\mathrm{d}z+Q(x,y,z)\,\mathrm{d}z\wedge\mathrm{d}x+R(x,y,z)\,\mathrm{d}x\wedge\mathrm{d}y,$$

上式就是

$$\int_{\partial\Omega}\omega=\iiint_{\Omega}\mathrm{d}\omega .$$

最后看看 Newton–Leibniz 公式

$$\int_a^b \mathrm{d}f(x)=f(x)\Big|_a^b .$$

如果将上式右端视为 $0$-形式 $f(x)$ 在区间 $D=[a,b]$ 的诱导定向边界 $\partial D=\{a,b\}$ 上的积分，那么上式就可以表为

$$\int_{\partial D}f=\int_{D}\mathrm{d}f .$$

这样一来，Newton–Leibniz 公式、Green 公式、Gauss 公式和 Stokes 公式就可以统一地写成如下形式：

$$\int_{\partial M}\omega=\int_{M}\mathrm{d}\omega .$$

这个式子统称为 **Stokes 公式**。它说明了，高次的微分形式 $\mathrm{d}\omega$ 在给定区域上的积分等于低一次的微分形式 $\omega$ 在低一维的区域边界上的积分。

#### 习题（p296）

**习题 1** @296

计算下列微分形式的外微分：

(1) $1$-形式 $\omega=2xy\,\mathrm{d}x+x^2\,\mathrm{d}y$；

(2) $1$-形式 $\omega=\cos y\,\mathrm{d}x-\sin x\,\mathrm{d}y$；

(3) $2$-形式 $\omega=6z\,\mathrm{d}x\wedge\mathrm{d}y-xy\,\mathrm{d}x\wedge\mathrm{d}z$。

**习题 2** @296

设 $\omega=a_1(x_1)\,\mathrm{d}x_1+a_2(x_2)\,\mathrm{d}x_2+\cdots+a_n(x_n)\,\mathrm{d}x_n$ 是 $\mathbf{R}^n$ 上的 $1$-形式，求 $\mathrm{d}\omega$。

**习题 3** @296

设 $\omega=a_1(x_2,x_3)\,\mathrm{d}x_2\wedge\mathrm{d}x_3+a_2(x_1,x_3)\,\mathrm{d}x_3\wedge\mathrm{d}x_1+a_3(x_1,x_2)\,\mathrm{d}x_1\wedge\mathrm{d}x_2$ 是 $\mathbf{R}^3$ 上的 $2$-形式，求 $\mathrm{d}\omega$。

**习题 4** @296

设在 $\mathbf{R}^3$ 上在一个开区域 $\Omega=(a,b)\times(c,d)\times(e,f)$ 上定义了具有连续导数的函数 $a_1(z),a_2(x),a_3(y)$，试求形如$$\omega=b_1(y)\,\mathrm{d}x+b_2(z)\,\mathrm{d}y+b_3(x)\,\mathrm{d}z$$的 $1$-形式 $\omega$，使得$$\mathrm{d}\omega=a_1(z)\,\mathrm{d}y\wedge\mathrm{d}z+a_2(x)\,\mathrm{d}z\wedge\mathrm{d}x+a_3(y)\,\mathrm{d}x\wedge\mathrm{d}y .$$

**习题 5** @296

设 $\omega=\displaystyle\sum_{i,j=1}^{n}a_{ij}\,\mathrm{d}x_i\wedge\mathrm{d}x_j\ (a_{ij}=-a_{ji},\ i,j=1,2,\cdots,n)$ 是 $\mathbf{R}^n$ 上的 $2$-形式，证明$$\mathrm{d}\omega=\frac{1}{3}\sum_{i,j,k=1}^{n}\left(\frac{\partial a_{ij}}{\partial x_k}+\frac{\partial a_{jk}}{\partial x_i}+\frac{\partial a_{ki}}{\partial x_j}\right)\mathrm{d}x_i\wedge\mathrm{d}x_j\wedge\mathrm{d}x_k .$$

### 14.5 场论初步（p296–312）

**定义 (场、数量场与向量场)** @296

设 $\Omega\subset\mathbf{R}^3$ 是一个区域，若在时刻 $t$，$\Omega$ 中每一点 $(x,y,z)$ 都有一个确定的数值 $f(x,y,z,t)$（或确定的向量值 $\mathbf{f}(x,y,z,t)$）与之对应，就称 $f(x,y,z,t)$（或 $\mathbf{f}(x,y,z,t)$）为 $\Omega$ 上的**数量场**（或**向量场**）。例如，某一区域上每一点的温度确定了一个数量场，它称为温度场；而某流体在某一区域上每一点的速度确定了一个向量场，它称为速度场。如果一个场不随时间的变化而变化，就称该场为**稳定场**；否则称为**不稳定场**。本节中除非特别声明，只考虑稳定场。

**定义 (梯度与方向导数)** @296

$\Omega$ 上任何一个三元函数 $f(x,y,z)$ 都可以看成是 $\Omega$ 上的一个数量场。若 $f(x,y,z)$ 在 $\Omega$ 上具有连续偏导数，其梯度为

$$\mathbf{grad}\,f=f_x\mathbf{i}+f_y\mathbf{j}+f_z\mathbf{k},$$

而且沿方向 $\mathbf{l}=\cos(l,x)\mathbf{i}+\cos(l,y)\mathbf{j}+\cos(l,z)\mathbf{k}$ 的方向导数可以表为

$$\frac{\partial f}{\partial l}=\mathbf{grad}\,f\cdot\mathbf{l}.$$

**定义 (等值面与梯度的几何意义)** @297

称曲面

$$f(x,y,z)=c\ (\text{常数})$$

为 $f$ 的**等值面**。若 $f_x,f_y,f_z$ 不同时为零，那么在等值面上的一个单位法向量为

$$\mathbf{n}=\frac{f_x\mathbf{i}+f_y\mathbf{j}+f_z\mathbf{k}}{\sqrt{f_x^2+f_y^2+f_z^2}},$$

以及 $\dfrac{\partial f}{\partial n}=\|\mathbf{grad}\,f\|$，它大于零，并且

$$\mathbf{grad}\,f=\frac{\partial f}{\partial n}\mathbf{n}.$$

这说明，$f$ 在一点的梯度方向与它的等值面在这点的一个法线方向相同，这个法线方向就是方向导数取得最大值 $\|\mathbf{grad}\,f\|$ 的方向，且从数值较低的等值面指向数值较高的等值面。于是，沿着与梯度方向相同的方向，函数值增加最快；而 $f$ 在这点沿相反方向（即梯度的相反方向）的方向导数达到最小值 $-\|\mathbf{grad}\,f\|$，函数值减少最快。进一步，梯度是与坐标系的选取无关的向量。

称由数量场 $f$ 产生的向量场 $\mathbf{grad}\,f=f_x\mathbf{i}+f_y\mathbf{j}+f_z\mathbf{k}$ 为**梯度场**。

**注 (等高线与雪水流动)** @297

经测量某积雪山顶的高度可用函数 $z=f(x,y)$ 来表示，图 14.5.1 是等高线图，即 $f(x,y)=c$ 的图形。当雪融化时，由于重力的作用，雪水会沿高度下降最快的方向，即 $-\mathbf{grad}\,f$ 方向流动，溪流就是这样形成的。

**定义 (通量)** @297

设 $\Omega$ 上稳定流动的不可压缩流体（假定其密度为 $1$）的速度场为

$$\mathbf{v}=v_x(x,y,z)\mathbf{i}+v_y(x,y,z)\mathbf{j}+v_z(x,y,z)\mathbf{k},$$

其中 $v_x,v_y,v_z$ 具有连续偏导数。设 $\Sigma$ 是 $\Omega$ 中的一片定向曲面，则单位时间内通过 $\Sigma$ 流向指定侧的流量为

$$\Phi=\iint_\Sigma v_x(x,y,z)\,\mathrm{d}y\mathrm{d}z+v_y(x,y,z)\,\mathrm{d}z\mathrm{d}x+v_z(x,y,z)\,\mathrm{d}x\mathrm{d}y=\iint_\Sigma \mathbf{v}\cdot\mathbf{n}\,\mathrm{d}S=\iint_\Sigma \mathbf{v}\cdot\mathrm{d}\mathbf{S},$$

这里 $\mathbf{n}=\cos\alpha\,\mathbf{i}+\cos\beta\,\mathbf{j}+\cos\gamma\,\mathbf{k}$ 为 $\Sigma$ 在 $(x,y,z)$ 处的、在指定侧的单位法向量。

显然，$\Phi>0$ 说明了向指定侧穿过曲面 $\Sigma$ 的流量多于向相反方向穿过曲面 $\Sigma$ 的流量；$\Phi<0$ 或 $\Phi=0$ 分别说明了向指定侧穿过曲面 $\Sigma$ 的流量少于或等于向相反方向穿过曲面 $\Sigma$ 的流量。如果 $\Sigma$ 为一张封闭曲面，定向为外侧，那么当 $\Phi>0$ 时，就说明了从曲面内的流出量大于流入量，此时在 $\Sigma$ 内必有产生流体的源头（源）；当 $\Phi<0$ 时，就说明了从曲面内的流出量小于流入量，此时在 $\Sigma$ 内必有排泄流体的漏洞（汇）。

**注 (散度的引出)** @297

要判断场中一点 $M(x,y,z)$ 是否为源或汇，以及源的"强弱"或汇的"大小"，可以作一张包含 $M$ 的封闭曲面 $\Sigma$（定向为外侧），考察 $\Sigma$ 所围区域 $V$ 收缩到 $M$ 点时（记为 $V\to M$），$\Phi=\displaystyle\iint_\Sigma\mathbf{v}\cdot\mathrm{d}\mathbf{S}$ 的值。但因为 $V\to M$ 时有 $\Phi\to0$，所以实际上考虑的是

$$\lim_{V\to M}\frac{\Phi}{mV}=\lim_{V\to M}\frac{\displaystyle\iint_\Sigma\mathbf{v}\cdot\mathrm{d}\mathbf{S}}{mV}\qquad(mV\ \text{为}\ V\ \text{的体积}).$$

由 Gauss 公式，并利用积分中值定理得

$$\Phi=\iint_\Sigma\mathbf{v}\cdot\mathrm{d}\mathbf{S}=\iint_\Sigma v_x\,\mathrm{d}y\mathrm{d}z+v_y\,\mathrm{d}z\mathrm{d}x+v_z\,\mathrm{d}x\mathrm{d}y=\iiint_V\left(\frac{\partial v_x}{\partial x}+\frac{\partial v_y}{\partial y}+\frac{\partial v_z}{\partial z}\right)\mathrm{d}x\mathrm{d}y\mathrm{d}z=\left(\frac{\partial v_x}{\partial x}+\frac{\partial v_y}{\partial y}+\frac{\partial v_z}{\partial z}\right)_{\widetilde M}\cdot mV,$$

其中 $\widetilde M$ 为 $V$ 上某一点。因此当 $V\to M$ 时有

$$\lim_{V\to M}\frac{\Phi}{mV}=\lim_{\widetilde M\to M}\left(\frac{\partial v_x}{\partial x}+\frac{\partial v_y}{\partial y}+\frac{\partial v_z}{\partial z}\right)_{\widetilde M}=\frac{\partial v_x(x,y,z)}{\partial x}+\frac{\partial v_y(x,y,z)}{\partial y}+\frac{\partial v_z(x,y,z)}{\partial z}.$$

因此，可以用 $\dfrac{\partial v_x}{\partial x}+\dfrac{\partial v_y}{\partial y}+\dfrac{\partial v_z}{\partial z}$ 来判别场中的点是源还是汇，以及源的"强弱"或汇的"大小"。

**定义 14.5.1 (通量与散度)** @298

设

$$\mathbf{a}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k},\qquad (x,y,z)\in\Omega$$

是一个向量场，$P(x,y,z),Q(x,y,z),R(x,y,z)$ 在 $\Omega$ 上具有连续偏导数，$\Sigma$ 为场中的定向曲面，称曲面积分

$$\Phi=\iint_\Sigma\mathbf{a}\cdot\mathrm{d}\mathbf{S}$$

为向量场 $\mathbf{a}$ 沿指定侧通过曲面 $\Sigma$ 的**通量**。

设 $M$ 为这个场中任一点，称

$$\frac{\partial P}{\partial x}(M)+\frac{\partial Q}{\partial y}(M)+\frac{\partial R}{\partial z}(M)$$

为向量场 $\mathbf{a}$ 在 $M$ 点的**散度**，记为 $\mathbf{div}\,\mathbf{a}(M)$。

如果 $\mathbf{div}\,\mathbf{a}(M)$ 大于零，则称在 $M$ 点处有正源（源）；如果 $\mathbf{div}\,\mathbf{a}(M)$ 小于零，则称在 $M$ 点处有负源（汇）；如果 $\mathbf{div}\,\mathbf{a}(M)=0$，则称在 $M$ 点处无源。如果场中每一点都成立 $\mathbf{div}\,\mathbf{a}=0$，则称 $\mathbf{a}$ 为**无源场**。

利用散度的记号，Gauss 公式就可写成如下形式

$$\iiint_\Omega\mathbf{div}\,\mathbf{a}\,\mathrm{d}V=\iint_{\partial\Omega}\mathbf{a}\cdot\mathrm{d}\mathbf{S}.$$

**定理 14.5.1 (散度的通量意义)** @299

$\mathbf{a}$ 的散度是通量关于体积的变化率，即

$$\mathbf{div}\,\mathbf{a}(M)=\lim_{V\to M}\frac{\displaystyle\iint_\Sigma\mathbf{a}\cdot\mathrm{d}\mathbf{S}}{mV}.$$

换句话说，散度就是穿出单位体积边界的通量。从这个定理可以看出，散度的定义本质上与坐标系的选取无关。称由向量场 $\mathbf{a}$ 产生的数量场 $\mathbf{div}\,\mathbf{a}$ 为**散度场**。

**定义 (向量线)** @299

在稳定流动的流体中，质点的瞬时运动方向是该点的速度方向，也就是说，流体质点的运动轨迹的切线方向就是速度方向，这条轨迹称为流线。这就是一般向量场中的向量线概念。

设

$$\mathbf{a}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k},\qquad (x,y,z)\in\Omega$$

为向量场，$\Gamma$ 为 $\Omega$ 中的一条曲线。若 $\Gamma$ 上的每一点处的切线方向都与场向量在该点的方向一致，则称 $\Gamma$ 为向量场 $\mathbf{a}$ 的**向量线**。静电场中的电力线、磁场中的磁力线等都是向量线的实际例子。

设 $M(x,y,z)$ 为向量线上任一点，其矢量方程为 $\mathbf{r}=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}$，那么

$$\mathrm{d}\mathbf{r}=\mathrm{d}x\,\mathbf{i}+\mathrm{d}y\,\mathbf{j}+\mathrm{d}z\,\mathbf{k}$$

就是向量线在 $M$ 点处的切向量。由定义，它与在 $M$ 点处的场向量共线，因此

$$\frac{\mathrm{d}x}{P(x,y,z)}=\frac{\mathrm{d}y}{Q(x,y,z)}=\frac{\mathrm{d}z}{R(x,y,z)}.$$

这就是向量线所满足的方程。如果解出它，一般就得到向量线族；如果再利用过 $M$ 点这个条件，就得到过 $M$ 点的向量线。一般来说，向量场中每一点有一条且仅有一条向量线通过它，向量线族充满了向量场所在的空间。

**例 14.5.1 (点电荷的静电场)** @299

由电磁学中的 Coulomb 定律，在位于原点的点电荷 $q$（这里 $q$ 表示电荷大小）所产生的静电场中，任何一点 $M(x,y,z)$ 处的电场强度为

$$\mathbf{E}=\frac{q}{4\pi\varepsilon_0r^3}\mathbf{r},$$

其中 $r=\sqrt{x^2+y^2+z^2}$ 为点 $M$ 到原点的距离，$\mathbf{r}=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}$，$\varepsilon_0$ 为真空介电常数。将 $\mathbf{E}$ 具体写出来就是

$$\mathbf{E}=\frac{q}{4\pi\varepsilon_0r^3}\mathbf{r}=\frac{qx}{4\pi\varepsilon_0r^3}\mathbf{i}+\frac{qy}{4\pi\varepsilon_0r^3}\mathbf{j}+\frac{qz}{4\pi\varepsilon_0r^3}\mathbf{k}.$$

由于

$$\frac{\partial}{\partial x}\left(\frac{qx}{4\pi\varepsilon_0r^3}\right)=\frac{q}{4\pi\varepsilon_0}\cdot\frac{r^2-3x^2}{r^5},\qquad \frac{\partial}{\partial y}\left(\frac{qy}{4\pi\varepsilon_0r^3}\right)=\frac{q}{4\pi\varepsilon_0}\cdot\frac{r^2-3y^2}{r^5},\qquad \frac{\partial}{\partial z}\left(\frac{qz}{4\pi\varepsilon_0r^3}\right)=\frac{q}{4\pi\varepsilon_0}\cdot\frac{r^2-3z^2}{r^5},$$

所以

$$\mathbf{div}\,\mathbf{E}=\frac{\partial}{\partial x}\left(\frac{qx}{4\pi\varepsilon_0r^3}\right)+\frac{\partial}{\partial y}\left(\frac{qy}{4\pi\varepsilon_0r^3}\right)+\frac{\partial}{\partial z}\left(\frac{qz}{4\pi\varepsilon_0r^3}\right)=0,\qquad x^2+y^2+z^2\neq0.$$

**例 14.5.1 (点电荷静电场的通量，续)** @300

1. 设 $S$ 是以原点为心、$R$ 为半径的球面，定向取外侧。注意到在球面 $S$ 上恒有 $r=R$，且 $\mathbf{E}$ 的方向与球面 $S$ 的外法向量的方向相同，因此从内部穿出球面 $S$ 的通量（称为电通量）为

$$\Phi=\iint_S\mathbf{E}\cdot\mathrm{d}\mathbf{S}=\iint_S\frac{q}{4\pi\varepsilon_0r^2}\,\mathrm{d}S=\iint_S\frac{q}{4\pi\varepsilon_0R^2}\,\mathrm{d}S=\frac{q}{4\pi\varepsilon_0R^2}\iint_S\mathrm{d}S=\frac{q}{\varepsilon_0}.$$

2. 设 $\Sigma$ 为任意一张光滑或分片光滑的封闭曲面。

(i) 如果 $\Sigma$ 内不含原点，记 $\Sigma$ 所包围的区域为 $\Omega$，则由 Gauss 公式得

$$\Phi=\iint_\Sigma\mathbf{E}\cdot\mathrm{d}\mathbf{S}=\iiint_\Omega\mathbf{div}\,\mathbf{E}\,\mathrm{d}V=0.$$

(ii) 如果 $\Sigma$ 内含有原点，那么不能直接用 Gauss 公式。在曲面 $\Sigma$ 所包围的区域内取一个以原点为心的小球面 $\sigma$，定向取内侧，记 $\Omega_1$ 为介于 $\sigma$ 与 $\Sigma$ 之间的区域。由 Gauss 公式得

$$\iint_\Sigma\mathbf{E}\cdot\mathrm{d}\mathbf{S}+\iint_\sigma\mathbf{E}\cdot\mathrm{d}\mathbf{S}=\iiint_{\Omega_1}\mathbf{div}\,\mathbf{E}\,\mathrm{d}V=0,$$

因此从内部穿出曲面 $\Sigma$ 的电通量

$$\Phi=\iint_\Sigma\mathbf{E}\cdot\mathrm{d}\mathbf{S}=-\iint_\sigma\mathbf{E}\cdot\mathrm{d}\mathbf{S}=\frac{q}{\varepsilon_0}.$$

因此，电场强度穿出任一封闭曲面的电通量等于其内部的电荷量除以 $\varepsilon_0$，这正是电磁学中的 **Gauss 定理**。

此外，利用前面的讨论，电场强度的向量线（即电力线）应满足关系式

$$\frac{\mathrm{d}x}{x}=\frac{\mathrm{d}y}{y}=\frac{\mathrm{d}z}{z},$$

由此解得电力线的方程为

$$\begin{cases}y=C_1x,\\ z=C_2x.\end{cases}$$

这是一族从坐标原点出发的半射线（见图 14.5.2）。

**定义 (环量与旋度的引出)** @300

设稳定不可压缩流体的速度场为 $\mathbf{v}=v_x(x,y,z)\mathbf{i}+v_y(x,y,z)\mathbf{j}+v_z(x,y,z)\mathbf{k}$，其中 $v_x,v_y,v_z$ 具有连续偏导数。设 $M_0(x_0,y_0,z_0)$ 是场中一点。如果在 $M_0$ 点有漩涡，流体以角速度 $\boldsymbol{\omega}$ 旋转（这里 $\boldsymbol{\omega}$ 在漩涡的轴线上，且方向与漩涡的旋转方向成右手螺旋定则），那么流体在 $M_0$ 附近的任一点 $M(x,y,z)$ 的速度 $\mathbf{v}$ 可以表为

$$\mathbf{v}=\mathbf{v}_0+\boldsymbol{\omega}\times\mathbf{r},$$

其中 $\mathbf{v}_0$ 表示在点 $M_0$ 的速度，$\mathbf{r}$ 表示向量 $\overrightarrow{M_0M}$（见图 14.5.3）。这就是说，流体在 $M$ 点的速度是平移速度 $\mathbf{v}_0$ 与旋转产生的线速度 $\boldsymbol{\omega}\times\mathbf{r}$ 的叠加。

记 $\boldsymbol{\omega}=(\omega_x,\omega_y,\omega_z)$，$\mathbf{v}_0=(v_{0x},v_{0y},v_{0z})$，则流体在 $M$ 点的速度 $\mathbf{v}=(v_x,v_y,v_z)$ 的分量为

$$\begin{cases}v_x=v_{0x}+\omega_y(z-z_0)-\omega_z(y-y_0),\\ v_y=v_{0y}+\omega_z(x-x_0)-\omega_x(z-z_0),\\ v_z=v_{0z}+\omega_x(y-y_0)-\omega_y(x-x_0).\end{cases}$$

于是在 $M$ 点成立

$$\frac{\partial v_z}{\partial y}-\frac{\partial v_y}{\partial z}=2\omega_x,\qquad \frac{\partial v_x}{\partial z}-\frac{\partial v_z}{\partial x}=2\omega_y,\qquad \frac{\partial v_y}{\partial x}-\frac{\partial v_x}{\partial y}=2\omega_z.$$

因此向量

$$\mathbf{B}=\left(\frac{\partial v_z}{\partial y}-\frac{\partial v_y}{\partial z}\right)\mathbf{i}+\left(\frac{\partial v_x}{\partial z}-\frac{\partial v_z}{\partial x}\right)\mathbf{j}+\left(\frac{\partial v_y}{\partial x}-\frac{\partial v_x}{\partial y}\right)\mathbf{k}=2\boldsymbol{\omega}$$

同样可以描述漩涡的强度和方向，然而 $\mathbf{B}$ 是由速度场本身决定的，不用真正测量出角速度 $\boldsymbol{\omega}$。

设 $\Gamma$ 为场中的定向闭曲线，由 Stokes 公式，

$$\int_\Gamma\mathbf{v}\cdot\mathrm{d}\mathbf{s}=\iint_\Sigma\mathbf{B}\cdot\mathrm{d}\mathbf{S},$$

这里 $\Sigma$ 是任意以 $\Gamma$ 为边界的曲面，定向与 $\Gamma$ 符合右手定则。由此可见，曲线积分 $\displaystyle\int_\Gamma\mathbf{v}\cdot\mathrm{d}\mathbf{s}$ 也与流体的旋转状态有密切关系。

**定义 14.5.2 (环量与旋度)** @301

设

$$\mathbf{a}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k},\qquad (x,y,z)\in\Omega$$

是一个向量场，$P(x,y,z),Q(x,y,z),R(x,y,z)$ 在 $\Omega$ 上具有连续偏导数。设 $\Gamma$ 为场中的定向曲线，称曲线积分

$$\int_\Gamma\mathbf{a}\cdot\mathrm{d}\mathbf{s}$$

为向量场 $\mathbf{a}$ 沿定向曲线 $\Gamma$ 的**环量**。

设 $M$ 为这个场中任一点，称向量

$$\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[2pt] \dfrac{\partial}{\partial x}&\dfrac{\partial}{\partial y}&\dfrac{\partial}{\partial z}\\[6pt] P&Q&R\end{vmatrix}_{M}=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)_M\mathbf{i}+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)_M\mathbf{j}+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)_M\mathbf{k}$$

为向量场 $\mathbf{a}$ 在 $M$ 点的**旋度**，记为 $\mathbf{rot}\,\mathbf{a}(M)$ 或 $\mathbf{curl}\,\mathbf{a}(M)$。

由向量场 $\mathbf{a}$ 产生的向量场 $\mathbf{rot}\,\mathbf{a}$ 称为**旋度场**。如果在场中每一点都成立 $\mathbf{rot}\,\mathbf{a}=\mathbf{0}$，则称 $\mathbf{a}$ 为**无旋场**。

于是，Stokes 公式可以写成

$$\iint_\Sigma\mathbf{rot}\,\mathbf{a}\cdot\mathrm{d}\mathbf{S}=\int_{\partial\Sigma}\mathbf{a}\cdot\mathrm{d}\mathbf{s}.$$

**定义 (环量面密度)** @301

在场中一点 $M$ 处任取一个向量 $\mathbf{n}$，作小平面片 $\Sigma$ 过 $M$ 点且以 $\mathbf{n}$ 为法向量，并按右手定则取定 $\partial\Sigma$ 的方向，记 $\Sigma$ 的面积为 $m\Sigma$。如果当 $\Sigma$ 收缩到点 $M$ 时（记为 $\Sigma\to M$），

$$\frac{\displaystyle\int_{\partial\Sigma}\mathbf{a}\cdot\mathrm{d}\mathbf{s}}{m\Sigma}$$

的极限存在，则称此极限值为向量场 $\mathbf{a}$ 在 $M$ 点沿方向 $\mathbf{n}$ 的**环量面密度**。它是环量关于面积的变化率，即沿平面上单位面积边缘的环量。

**定理 14.5.2 (旋度的环量面密度意义)** @302

向量场 $\mathbf{a}$ 在 $M$ 点处的旋度就是这样一个向量：$\mathbf{a}$ 在 $M$ 点处沿旋度方向的环量面密度最大，而且最大值就是 $\|\mathbf{rot}\,\mathbf{a}(M)\|$。

**注 (旋度与坐标系无关)** @302

以流体速度场为例，它在与 $\mathbf{rot}\,\mathbf{a}$ 垂直的平面上，沿单位面积边缘的环量最大（这显然符合实际），达到角速度的模的两倍。由定理易知旋度本质上与坐标系的选取无关。

**例 14.5.2 (无限长载流直导线的磁场)** @302

设一根无限长直线导线载有电流 $I$（见图 14.5.4）。由电磁学知，这电流产生的磁感应强度 $\mathbf{B}$ 的大小为

$$B=\frac{\mu_0I}{2\pi r},$$

这里 $r$ 为观察点到导线的距离，$\mu_0$ 为真空磁导率，而磁力线是围绕该导线的圆周，电流方向、半径方向和磁感应强度的方向成右手定则。

取导线为 $z$ 轴，电流方向为 $z$ 轴的正向。任取一张垂直于导线的平面为 $xy$ 平面，那么在点 $M(x,y,z)$（$x^2+y^2\neq0$）处的磁感应强度为

$$\mathbf{B}=\frac{\mu_0I}{2\pi r^2}(-y\mathbf{i}+x\mathbf{j}),$$

其中 $r=\sqrt{x^2+y^2}$。于是

$$\mathbf{rot}\,\mathbf{B}=\frac{\mu_0I}{2\pi}\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[2pt] \dfrac{\partial}{\partial x}&\dfrac{\partial}{\partial y}&\dfrac{\partial}{\partial z}\\[6pt] -\dfrac{y}{r^2}&\dfrac{x}{r^2}&0\end{vmatrix}=\mathbf{0},\qquad x^2+y^2\neq0.$$

**例 14.5.2 (Ampère 环路定律，续)** @303

1. 对位于垂直于导线的平面上的、围绕导线的任意简单闭曲线 $\Gamma$，如果取它的定向为从上往下看是逆时针方向，由例 14.3.5 知，$\mathbf{B}$ 沿 $\Gamma$ 的环量为

$$\int_\Gamma\mathbf{B}\cdot\mathrm{d}\mathbf{s}=\int_\Gamma\mathbf{B}\cdot\boldsymbol{\tau}\,\mathrm{d}s=\frac{\mu_0I}{2\pi}\int_\Gamma\frac{x\,\mathrm{d}y-y\,\mathrm{d}x}{x^2+y^2}=\mu_0I.$$

2. 对于空间中任意一条简单闭曲线 $\Gamma$，取它的定向为从上往下看是逆时针方向。对于任意一张以 $\Gamma$ 为边界的曲面 $\Sigma$，取 $\Sigma$ 的定向与 $\Gamma$ 的定向符合右手定则。

(1) 如果导线不穿过曲面 $\Sigma$，那么

$$\int_\Gamma\mathbf{B}\cdot\mathrm{d}\mathbf{s}=\iint_\Sigma\mathbf{rot}\,\mathbf{B}\cdot\mathrm{d}\mathbf{S}=0.$$

(2) 如果导线穿过曲面 $\Sigma$ 一次，这时不能直接用 Stokes 定理。适当取一张垂直于导线的平面，使得它与 $\Sigma$ 的交线 $C$ 为围绕导线的简单闭曲线（见图 14.5.5，这里只考虑这种情形，其他类似）。记曲面 $\Sigma$ 在 $\Gamma$ 和 $C$ 之间的部分为 $\Sigma_1$，那么由 Stokes 定理得

$$\int_\Gamma\mathbf{B}\cdot\mathrm{d}\mathbf{s}+\int_C\mathbf{B}\cdot\mathrm{d}\mathbf{s}=\iint_{\Sigma_1}\mathbf{rot}\,\mathbf{B}\cdot\mathrm{d}\mathbf{S}=0.$$

注意 $C$ 的定向取为：从上往下看是顺时针方向。因此利用 (1) 的结果可知

$$\int_\Gamma\mathbf{B}\cdot\mathrm{d}\mathbf{s}=-\int_C\mathbf{B}\cdot\mathrm{d}\mathbf{s}=\mu_0I.$$

综合上述，磁感应强度沿封闭曲线 $\Gamma$ 的环量与通过该曲线所围曲面的电流 $I$ 成正比，即

$$\int_\Gamma\mathbf{B}\cdot\mathrm{d}\mathbf{s}=\mu_0I,$$

这就是 **Ampère 环路定律**。

**定义 (Hamilton 算子 $\nabla$)** @303

为了方便，我们介绍 Hamilton 引进的微分算子

$$\nabla=\mathbf{i}\frac{\partial}{\partial x}+\mathbf{j}\frac{\partial}{\partial y}+\mathbf{k}\frac{\partial}{\partial z},$$

记号 $\nabla$ 读做 "Nabla"。若函数 $f(x,y,z)$ 和向量场 $\mathbf{a}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k}$ 在区域 $\Omega$ 上满足下面的运算所需的可偏导条件，则定义

$$\nabla f=\frac{\partial f}{\partial x}\mathbf{i}+\frac{\partial f}{\partial y}\mathbf{j}+\frac{\partial f}{\partial z}\mathbf{k}=\mathbf{grad}\,f;$$

$$\nabla\cdot\mathbf{a}=\left(\mathbf{i}\frac{\partial}{\partial x}+\mathbf{j}\frac{\partial}{\partial y}+\mathbf{k}\frac{\partial}{\partial z}\right)\cdot(P\mathbf{i}+Q\mathbf{j}+R\mathbf{k})=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}=\mathbf{div}\,\mathbf{a};$$

$$\begin{aligned}\nabla\times\mathbf{a}&=\left(\mathbf{i}\frac{\partial}{\partial x}+\mathbf{j}\frac{\partial}{\partial y}+\mathbf{k}\frac{\partial}{\partial z}\right)\times(P\mathbf{i}+Q\mathbf{j}+R\mathbf{k})=\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[2pt] \dfrac{\partial}{\partial x}&\dfrac{\partial}{\partial y}&\dfrac{\partial}{\partial z}\\[6pt] P&Q&R\end{vmatrix}\\ &=\left(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\right)\mathbf{i}+\left(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x}\right)\mathbf{j}+\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathbf{k}=\mathbf{rot}\,\mathbf{a}.\end{aligned}$$

**定义 (Laplace 算子与调和函数)** @304

显然，

$$\nabla\cdot\nabla f=\nabla\cdot(\mathbf{grad}\,f)=\mathbf{div}(\mathbf{grad}\,f)=\Delta f,$$

这里记号 $\Delta=\nabla\cdot\nabla=\dfrac{\partial^2}{\partial x^2}+\dfrac{\partial^2}{\partial y^2}+\dfrac{\partial^2}{\partial z^2}$ 称为 **Laplace 算子**，满足 Laplace 方程

$$\Delta u=\frac{\partial^2u}{\partial x^2}+\frac{\partial^2u}{\partial y^2}+\frac{\partial^2u}{\partial z^2}=0$$

的函数叫做**调和函数**。

这样，Gauss 公式就可表示为

$$\iint_{\partial\Omega}\mathbf{a}\cdot\mathrm{d}\mathbf{S}=\iiint_\Omega\nabla\cdot\mathbf{a}\,\mathrm{d}V;$$

Stokes 公式就可表示为

$$\int_{\partial\Sigma}\mathbf{a}\cdot\mathrm{d}\mathbf{s}=\iint_\Sigma(\nabla\times\mathbf{a})\cdot\mathrm{d}\mathbf{S}.$$

**定义 (Green 第一、第二公式)** @304

设函数 $f,g$ 具有二阶连续偏导数，容易验证等式

$$\nabla\cdot(g\nabla f)=\nabla g\cdot\nabla f+g\Delta f$$

成立。如果置 $\mathbf{a}=g\nabla f$，从 Gauss 公式就得到

$$\iiint_\Omega(\nabla g\cdot\nabla f+g\Delta f)\,\mathrm{d}V=\iiint_\Omega\nabla\cdot(g\nabla f)\,\mathrm{d}V=\iint_{\partial\Omega}g\nabla f\cdot\mathbf{n}\,\mathrm{d}S=\iint_{\partial\Omega}g(\mathbf{grad}\,f\cdot\mathbf{n})\,\mathrm{d}S=\iint_{\partial\Omega}g\frac{\partial f}{\partial n}\,\mathrm{d}S.$$

同样置 $\mathbf{a}=f\nabla g$，就得到

$$\iiint_\Omega(\nabla f\cdot\nabla g+f\Delta g)\,\mathrm{d}V=\iint_{\partial\Omega}f\frac{\partial g}{\partial n}\,\mathrm{d}S.$$

这两式相减就得到

$$\iiint_\Omega(f\Delta g-g\Delta f)\,\mathrm{d}V=\iint_{\partial\Omega}\left(f\frac{\partial g}{\partial n}-g\frac{\partial f}{\partial n}\right)\mathrm{d}S.$$

最后两个公式分别称为 **Green 第一公式**和 **Green 第二公式**，在数学物理中有着很多应用。

**定理 (场论基本关系式)** @305

下面不加证明地列出场论中的一些基本关系式（第二式是将第一式的结果用 Hamilton 算子表示）。设 $\mathbf{a}=a_x\mathbf{i}+a_y\mathbf{j}+a_z\mathbf{k}$，$\mathbf{b}=b_x\mathbf{i}+b_y\mathbf{j}+b_z\mathbf{k}$ 为向量场，其分量函数 $a_x,a_y,a_z,b_x,b_y,b_z$ 和 $f$ 均具有所需阶的连续偏导数，$\lambda,\mu$ 为常数。

(1) $\mathbf{div}(\lambda\mathbf{a}+\mu\mathbf{b})=\lambda\,\mathbf{div}\,\mathbf{a}+\mu\,\mathbf{div}\,\mathbf{b}$；$\nabla\cdot(\lambda\mathbf{a}+\mu\mathbf{b})=\lambda(\nabla\cdot\mathbf{a})+\mu(\nabla\cdot\mathbf{b})$；

(2) $\mathbf{rot}(\lambda\mathbf{a}+\mu\mathbf{b})=\lambda\,\mathbf{rot}\,\mathbf{a}+\mu\,\mathbf{rot}\,\mathbf{b}$；$\nabla\times(\lambda\mathbf{a}+\mu\mathbf{b})=\lambda(\nabla\times\mathbf{a})+\mu(\nabla\times\mathbf{b})$；

(3) $\mathbf{div}(f\mathbf{a})=f\,\mathbf{div}\,\mathbf{a}+\mathbf{grad}\,f\cdot\mathbf{a}$；$\nabla\cdot(f\mathbf{a})=f(\nabla\cdot\mathbf{a})+(\nabla f)\cdot\mathbf{a}$；

(4) $\mathbf{rot}(f\mathbf{a})=f\,\mathbf{rot}\,\mathbf{a}+\mathbf{grad}\,f\times\mathbf{a}$；$\nabla\times(f\mathbf{a})=f(\nabla\times\mathbf{a})+(\nabla f)\times\mathbf{a}$；

(5) $\mathbf{div}(\mathbf{a}\times\mathbf{b})=\mathbf{b}\cdot\mathbf{rot}\,\mathbf{a}-\mathbf{a}\cdot\mathbf{rot}\,\mathbf{b}$；$\nabla\cdot(\mathbf{a}\times\mathbf{b})=\mathbf{b}\cdot(\nabla\times\mathbf{a})-\mathbf{a}\cdot(\nabla\times\mathbf{b})$；

(6) $\mathbf{rot}(\mathbf{grad}\,f)=\mathbf{0}$；$\nabla\times(\nabla f)=(\nabla\times\nabla)f=\mathbf{0}$；

(7) $\mathbf{div}(\mathbf{rot}\,\mathbf{a})=0$；$\nabla\cdot(\nabla\times\mathbf{a})=0$。

**注 (分部积分公式)** @305

从公式 (3) 得

$$f\,\mathbf{div}\,\mathbf{a}=\mathbf{div}(f\mathbf{a})-\mathbf{grad}\,f\cdot\mathbf{a},$$

两边积分便得"分部"积分公式

$$\iiint_\Omega f\,\mathbf{div}\,\mathbf{a}\,\mathrm{d}V=\iiint_\Omega\mathbf{div}(f\mathbf{a})\,\mathrm{d}V-\iiint_\Omega\mathbf{grad}\,f\cdot\mathbf{a}\,\mathrm{d}V=\iint_{\partial\Omega}f\mathbf{a}\cdot\mathrm{d}\mathbf{S}-\iiint_\Omega\mathbf{grad}\,f\cdot\mathbf{a}\,\mathrm{d}V.$$

这说明了对 $\mathbf{a}$ 的"导数" $\mathbf{div}\,\mathbf{a}$，利用 Gauss 公式可以转移到可能具有较好性质的函数 $f$ 的"导数" $\mathbf{grad}\,f$ 上。读者在后续的课程中会看到，这是偏微分方程中"广义解（弱解）"的基础，也是广义导数的引入思想。

**定义 14.5.3 (有势场与势函数)** @305

设

$$\mathbf{a}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k},\qquad (x,y,z)\in\Omega$$

为向量场，其中 $P(x,y,z),Q(x,y,z),R(x,y,z)$ 在区域 $\Omega$ 上连续。若存在函数 $U(x,y,z)$ 满足 $\mathbf{a}=\mathbf{grad}\,U$，则称向量场 $\mathbf{a}$ 为**有势场**，并称函数 $V=-U$ 为**势函数**。

从定义看出，有势场是梯度场。一个场的势函数有无穷多个，但它们之间只相差一个常数。

**定义 14.5.4 (曲线积分与路径无关)** @305

如果对于 $\Omega$ 内任意两点 $A,B$，积分值

$$\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$$

只与 $A,B$ 两点有关，而与从 $A$ 到 $B$ 的路径（这里只考虑光滑或分段光滑曲线）$L$ 无关，就称曲线积分 $\displaystyle\int_L P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$ 与路径无关。

**定义 (保守场与单连通区域)** @306

如果在向量场 $\mathbf{a}$ 中曲线积分与路径无关，则称 $\mathbf{a}$ 为**保守场**。显然，这等价于沿 $\Omega$ 内任意闭曲线的积分值为零。

同平面情形类似，我们引入空间单连通区域的概念。如果区域 $\Omega$ 内的任意一条封闭曲线都可以不经过 $\Omega$ 外的点而连续地收缩成 $\Omega$ 中一点，那么 $\Omega$ 称为**单连通区域**。注意单连通与二维单连通的概念是不同的。如空心球 $\{(x,y,z)\mid 1<x^2+y^2+z^2<3\}$（见图 14.5.6）是单连通的，但不是二维单连通的；而环面的内部（见图 14.5.7）是二维单连通的，但不是单连通的。

**定理 14.5.3 (保守场的等价条件)** @306

设 $\Omega\in\mathbf{R}^3$ 为单连通区域，在 $\Omega$ 上定义了向量场

$$\mathbf{a}(x,y,z)=P(x,y,z)\mathbf{i}+Q(x,y,z)\mathbf{j}+R(x,y,z)\mathbf{k},\qquad (x,y,z)\in\Omega,$$

$P(x,y,z),Q(x,y,z),R(x,y,z)$ 在 $\Omega$ 上具有连续偏导数，则以下三个命题等价：

（1）$\mathbf{a}$ 是保守场；

（2）$\mathbf{a}$ 是有势场；

（3）$\mathbf{a}$ 是无旋场。

事实上，这三个命题再加上"沿 $\Omega$ 内任意闭曲线的积分值为零"，就是定理 14.3.2 关于平面上曲线积分与路径无关的四个等价条件的三维形式。从 (1)$\Rightarrow$(2)$\Rightarrow$(3)$\Rightarrow$(1) 的思路证明以上定理时，注意 (3)$\Rightarrow$(1) 需要利用 Stokes 公式。

**定理 14.5.4 (有势场的 Newton-Leibniz 公式)** @306

设函数 $P(x,y,z),Q(x,y,z)$ 和 $R(x,y,z)$ 在单连通区域 $\Omega$ 上连续，若 $U(x,y,z)$ 是 1-形式 $P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$ 的一个原函数（即在 $\Omega$ 上恒有 $\mathrm{d}U=P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z$），则对于 $\Omega$ 内任意两点 $A(x_A,y_A,z_A),B(x_B,y_B,z_B)$，成立

$$\int_{\widehat{AB}}P\,\mathrm{d}x+Q\,\mathrm{d}y+R\,\mathrm{d}z=U(x_B,y_B,z_B)-U(x_A,y_A,z_A),$$

其中 $\widehat{AB}$ 为从 $A$ 到 $B$ 的任意路径。

**例 14.5.3 (引力场与势函数)** @306

设在坐标原点处有一质量为 $m$ 的质点。根据万有引力定律，它在 $\mathbf{r}=x\mathbf{i}+y\mathbf{j}+z\mathbf{k}$ 点产生的引力场，其方向指向原点，大小与它们的距离的平方成反比。因此质点的引力场可表为

$$\mathbf{F}=-\frac{Gmx}{r^3}\mathbf{i}-\frac{Gmy}{r^3}\mathbf{j}-\frac{Gmz}{r^3}\mathbf{k},$$

其中 $r=\sqrt{x^2+y^2+z^2}$，$G$ 为引力常量。容易验证 $U(x,y,z)=\dfrac{Gm}{r}$ 满足 $\mathbf{grad}\,U=\mathbf{F}$，因此 $\mathbf{F}$ 为有势场，它的一个势函数为

$$V(x,y,z)=-\frac{Gm}{r}.$$

将单位质量的物体从 $A(x_A,y_A,z_A)$ 处沿路径 $L$ 移动到 $B(x_B,y_B,z_B)$ 处，引力所做的功为

$$W=\int_L\mathbf{F}\cdot\mathrm{d}\mathbf{r}=-Gm\int_L\left(\frac{x}{r^3}\,\mathrm{d}x+\frac{y}{r^3}\,\mathrm{d}y+\frac{z}{r^3}\,\mathrm{d}z\right),$$

这里 $\mathrm{d}\mathbf{r}=\mathrm{d}x\,\mathbf{i}+\mathrm{d}y\,\mathbf{j}+\mathrm{d}z\,\mathbf{k}$。由于 $\mathbf{F}$ 为有势场，即保守场，因此 $W$ 与路径 $L$ 无关。显然，$-\dfrac{1}{r}$（它与 $V(x,y,z)$ 只相差一个常数因子）是 $\dfrac{x}{r^3}\,\mathrm{d}x+\dfrac{y}{r^3}\,\mathrm{d}y+\dfrac{z}{r^3}\,\mathrm{d}z$ 的一个原函数，于是

$$W=-Gm\int_{(x_A,y_A,z_A)}^{(x_B,y_B,z_B)}\left(\frac{x}{r^3}\,\mathrm{d}x+\frac{y}{r^3}\,\mathrm{d}y+\frac{z}{r^3}\,\mathrm{d}z\right)=-Gm\left(-\frac{1}{r}\right)\bigg|_{(x_A,y_A,z_A)}^{(x_B,y_B,z_B)}=Gm\left(\frac{1}{\sqrt{x_B^2+y_B^2+z_B^2}}-\frac{1}{\sqrt{x_A^2+y_A^2+z_A^2}}\right).$$

**例 14.5.3 (势函数的物理意义，续)** @307

在这个力场中，设质点在无穷远点的势能为 $0$，那么一个单位质量的质点在点 $M(x,y,z)$ 的势能，就是将它从无穷远点 $\infty$ 移到点 $M$ 时，克服引力所做的功，即

$$\int_\infty^M-\mathbf{F}\cdot\mathrm{d}\mathbf{r}=Gm\int_\infty^M\left(\frac{x}{r^3}\,\mathrm{d}x+\frac{y}{r^3}\,\mathrm{d}y+\frac{z}{r^3}\,\mathrm{d}z\right)=-\frac{Gm}{\sqrt{x^2+y^2+z^2}}=-\frac{Gm}{r},$$

这正是势函数 $V(x,y,z)$。

**例 14.5.4 (点电荷电场的势函数)** @307

位于原点的点电荷 $q$（这里 $q$ 表示电荷的大小）产生的静电场的电场强度为

$$\mathbf{E}=\frac{q}{4\pi\varepsilon_0r^3}\mathbf{r}=\frac{qx}{4\pi\varepsilon_0r^3}\mathbf{i}+\frac{qy}{4\pi\varepsilon_0r^3}\mathbf{j}+\frac{qz}{4\pi\varepsilon_0r^3}\mathbf{k},\qquad r=\sqrt{x^2+y^2+z^2}.$$

容易验证，

$$\mathbf{E}=-\mathbf{grad}\,\frac{q}{4\pi\varepsilon_0r},$$

因此它是有势场，即保守场。

**定义 (均匀带电直线的电场模型)** @307

设 $L$ 是一条无限长的均匀带电的直线，电荷分布的线密度为 $q$。现在考察它所产生的电场中任意一点的电场强度 $\mathbf{E}$。

取这条直线为 $z$ 轴，直线上任取一点 $O$ 为坐标原点，过 $O$ 点与 $z$ 轴垂直的平面为 $xy$ 平面（见图 14.5.8）。设 $P(x,y,z)$ 为空间上的一个点。由于 $L$ 是无限长的，因此由对称性，在 $P$ 点的电场强度的垂直方向分量 $E_z=0$。

记 $\mathbf{E}$ 在 $x$ 方向与 $y$ 方向的分量 $E_x,E_y$ 的大小分别为 $E_x,E_y$。任取带电直线 $L$ 上的线微元 $\mathrm{d}l$，那么它所带的电荷为 $q\,\mathrm{d}l$。若设 $\mathrm{d}l$ 的坐标为 $(0,0,a)$，则由 Coulomb 定律，它在 $P$ 点产生的电场强度为

$$\mathrm{d}\mathbf{E}=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q\,\mathrm{d}l}{r^3}\mathbf{r}=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q\,\mathrm{d}l}{r^3}\bigl(x\mathbf{i}+y\mathbf{j}+(z-a)\mathbf{k}\bigr),$$

其中 $r$ 为点 $P$ 与 $\mathrm{d}l$ 的距离，$\mathbf{r}$ 为从 $\mathrm{d}l$ 到 $P$ 的向量，因此 $\mathrm{d}\mathbf{E}$ 在 $x$ 轴与 $y$ 轴方向的分量的大小分别为

$$\mathrm{d}E_x=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q\,\mathrm{d}l}{r^3}x,\qquad \mathrm{d}E_y=\frac{1}{4\pi\varepsilon_0}\cdot\frac{q\,\mathrm{d}l}{r^3}y.$$

记 $R=\sqrt{x^2+y^2}$，则 $r=\dfrac{R}{\cos\theta}$，其中 $\theta$ 为过 $\mathrm{d}l$ 和 $P$ 两点的直线与过 $P$ 点且平行于 $xy$ 平面的平面之间的夹角。如果记 $\mathrm{d}l$ 与点 $(0,0,z)$ 的距离（即 $|a-z|$）为 $l$，那么 $l=R\tan\theta$，于是

$$\mathrm{d}l=R\frac{\mathrm{d}\theta}{\cos^2\theta}.$$

所以

$$\mathrm{d}E_x=\frac{1}{4\pi\varepsilon_0}\cdot\frac{qx}{R^2}\cos\theta\,\mathrm{d}\theta,\qquad \mathrm{d}E_y=\frac{1}{4\pi\varepsilon_0}\cdot\frac{qy}{R^2}\cos\theta\,\mathrm{d}\theta.$$

由于带电直线 $L$ 无限长，因此对应的 $\theta$ 的取值范围是 $(-\pi/2,\pi/2)$，所以

$$E_x=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\frac{1}{4\pi\varepsilon_0}\cdot\frac{qx}{R^2}\cos\theta\,\mathrm{d}\theta=\frac{1}{2\pi\varepsilon_0}\cdot\frac{qx}{R^2},\qquad E_y=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\frac{1}{4\pi\varepsilon_0}\cdot\frac{qy}{R^2}\cos\theta\,\mathrm{d}\theta=\frac{1}{2\pi\varepsilon_0}\cdot\frac{qy}{R^2}.$$

于是，

$$\mathbf{E}=\frac{1}{2\pi\varepsilon_0}\cdot\frac{qx}{R^2}\mathbf{i}+\frac{1}{2\pi\varepsilon_0}\cdot\frac{qy}{R^2}\mathbf{j}+0\cdot\mathbf{k}=\frac{q}{2\pi\varepsilon_0}\cdot\frac{x\mathbf{i}+y\mathbf{j}}{x^2+y^2}.$$

这说明一点的电场强度的大小与电荷分布的线密度成正比，与该点到带电直线的距离的平方成反比，场强的方向与带电直线垂直。由于

$$\mathbf{rot}\,\mathbf{E}=\frac{q}{2\pi\varepsilon_0}\begin{vmatrix}\mathbf{i}&\mathbf{j}&\mathbf{k}\\[2pt] \dfrac{\partial}{\partial x}&\dfrac{\partial}{\partial y}&\dfrac{\partial}{\partial z}\\[6pt] \dfrac{x}{x^2+y^2}&\dfrac{y}{x^2+y^2}&0\end{vmatrix}=\mathbf{0},$$

因此 $\mathbf{E}$ 是无旋场。

**定义 (均匀带电直线的势函数、等势线与电力线)** @308

$\mathbf{E}$ 同时也是一个有势场，它的一个势函数为

$$\begin{aligned}V&=-U=-\frac{q}{2\pi\varepsilon_0}\int_{(x_0,y_0,z_0)}^{(x,y,z)}\frac{x}{x^2+y^2}\,\mathrm{d}x+\frac{y}{x^2+y^2}\,\mathrm{d}y+0\cdot\mathrm{d}z\\ &=-\frac{q}{2\pi\varepsilon_0}\left[\int_{x_0}^{x}\frac{x}{x^2+y_0^2}\,\mathrm{d}x+\int_{y_0}^{y}\frac{y}{x^2+y^2}\,\mathrm{d}y\right]=\frac{q}{4\pi\varepsilon_0}\ln\frac{x_0^2+y_0^2}{x^2+y^2},\end{aligned}$$

这里 $x_0^2+y_0^2\neq0$。于是，等势（等电势）线方程为

$$x^2+y^2=C.$$

再来求 $\mathbf{E}$ 的电力线方程。从关系式

$$\frac{\mathrm{d}x}{\dfrac{q}{2\pi\varepsilon_0}\dfrac{x}{x^2+y^2}}=\frac{\mathrm{d}y}{\dfrac{q}{2\pi\varepsilon_0}\dfrac{y}{x^2+y^2}}=\frac{\mathrm{d}z}{0}$$

即可解得电力线方程为

$$\begin{cases}y=C_1x,\\ z=C_2.\end{cases}$$

图 14.5.9 是 $xy$ 平面上的电力线与等势线的示意图（任意与其平行的平面上的电力线和等势线也都是这样的形状），其中射线为电力线，圆为等势线。

**定义 (热传导模型)** @309

设 $U(x,y,z,t)$ 是某一均匀介质（密度为 $\rho$）上的无热源的温度场，显然它是数量场。设 $\Omega$ 为场内任意一个区域，边界的定向为外侧。任取 $\partial\Omega$ 上面积为 $\mathrm{d}S$ 的曲面微元，设它在指定侧的单位法向量为 $\mathbf{n}$，我们先看在时间 $\mathrm{d}t$ 内流过这个曲面微元的热量。由热学知道，热是从介质的较热部分流向较冷的部分，且温度减低得越快，流得也越快，这就是说热向 $-\mathbf{grad}\,U$ 方向流动，且传导速度与 $-\mathbf{grad}\,U$ 成正比。因此在时间 $\mathrm{d}t$ 内流过这个曲面微元的热量为（参见关于流量的计算）

$$\mathrm{d}Q=-k(\mathbf{grad}\,U)\cdot\mathbf{n}\,\mathrm{d}S\,\mathrm{d}t=-k\left(\frac{\partial U}{\partial x}\cos\alpha+\frac{\partial U}{\partial y}\cos\beta+\frac{\partial U}{\partial z}\cos\gamma\right)\mathrm{d}S\,\mathrm{d}t,$$

其中 $\cos\alpha,\cos\beta,\cos\gamma$ 为 $\mathbf{n}$ 的方向余弦，$k$ 为介质的热传导系数。这样一来，在时间 $\mathrm{d}t$ 内自 $\Omega$ 通过 $\partial\Omega$ 向外流出的热量为

$$\begin{aligned}Q&=-k\,\mathrm{d}t\iint_{\partial\Omega}\left(\frac{\partial U}{\partial x}\cos\alpha+\frac{\partial U}{\partial y}\cos\beta+\frac{\partial U}{\partial z}\cos\gamma\right)\mathrm{d}S=-k\,\mathrm{d}t\iint_{\partial\Omega}\mathbf{grad}\,U\cdot\mathrm{d}\mathbf{S}\\ &=-k\,\mathrm{d}t\iiint_\Omega\mathbf{div}(\mathbf{grad}\,U)\,\mathrm{d}V,\end{aligned}$$

最后一步是利用了 Gauss 公式。由于场内无热源，那么时间 $\mathrm{d}t$ 内流入 $\Omega$ 的热量为

$$k\,\mathrm{d}t\iiint_\Omega\mathbf{div}(\mathbf{grad}\,U)\,\mathrm{d}V,$$

这一热量引起 $\Omega$ 内部的热量变化。

另一方面，对于 $\Omega$ 内体积为 $\mathrm{d}V$ 的立体微元，在时间 $\mathrm{d}t$ 内温度改变 $\mathrm{d}U=\dfrac{\partial U}{\partial t}\mathrm{d}t$ 所需要的热量为

$$c\,\mathrm{d}U\rho\,\mathrm{d}V=c\frac{\partial U}{\partial t}\mathrm{d}t\rho\,\mathrm{d}V,$$

其中 $c$ 为介质的比热。那么在时间 $\mathrm{d}t$ 内 $\Omega$ 的温度改变就需要

$$\mathrm{d}t\iiint_\Omega c\rho\frac{\partial U}{\partial t}\,\mathrm{d}V$$

的热量。由于场内无热源，所以流出与流入的热量必相等，即

$$k\,\mathrm{d}t\iiint_\Omega\mathbf{div}(\mathbf{grad}\,U)\,\mathrm{d}V=\mathrm{d}t\iiint_\Omega c\rho\frac{\partial U}{\partial t}\,\mathrm{d}V.$$

因此

$$\iiint_\Omega\left[c\rho\frac{\partial U}{\partial t}-k\,\mathbf{div}(\mathbf{grad}\,U)\right]\mathrm{d}V=0.$$

**定义 (热传导方程)** @310

由于 $\Omega$ 是场内的任意区域，在场内必成立

$$c\rho\frac{\partial U}{\partial t}-k\,\mathbf{div}(\mathbf{grad}\,U)=0.$$

注意到 $\mathbf{div}(\mathbf{grad}\,U)=\Delta U$，那么上式就可表为

$$\frac{\partial U}{\partial t}=a^2\Delta U,$$

其中 $a^2=\dfrac{k}{c\rho}$。这就是说，函数 $U$ 必满足以上方程，它称为**热传导方程**。

当温度场 $U$ 为稳定场（即与时间无关的场）时，以上方程就是 Laplace 方程

$$\Delta U=0,$$

也就是说，$U$ 是调和函数。

**例 14.5.5 (无热源稳定温度场的相容性条件)** @310

设无热源的温度场 $U$ 为稳定场，那么从以上的讨论知道 $\Delta U=0$。设 $\Omega$ 为场中一个区域。如果我们将 $U$ 沿 $\partial\Omega$ 的单位外法向方向 $\mathbf{n}$ 的方向导数记为 $f$，那么 $U$ 就满足方程

$$\begin{cases}\Delta U=0,&\text{在}\ \Omega\ \text{中},\\[4pt] \dfrac{\partial U}{\partial n}=f,&\text{在}\ \partial\Omega\ \text{上}.\end{cases}$$

再看看函数 $f$ 需要满足什么条件。由 Gauss 公式得

$$0=\iiint_\Omega\Delta U\,\mathrm{d}V=\iiint_\Omega\mathbf{div}(\mathbf{grad}\,U)\,\mathrm{d}V=\iint_{\partial\Omega}\mathbf{grad}\,U\cdot\mathbf{n}\,\mathrm{d}S=\iint_{\partial\Omega}\frac{\partial U}{\partial n}\,\mathrm{d}S=\iint_{\partial\Omega}f\,\mathrm{d}S.$$

即函数 $f$ 必须满足 $\displaystyle\iint_{\partial\Omega}f\,\mathrm{d}S=0$，它称为**相容性条件**。这个条件很容易理解，因为 $\displaystyle\iint_{\partial\Omega}f\,\mathrm{d}S=\iint_{\partial\Omega}\frac{\partial U}{\partial n}\,\mathrm{d}S$ 就是单位时间内沿 $\partial\Omega$ 的外侧流过 $\partial\Omega$ 的热量，注意到 $U$ 是无热源的稳定场，它当然是 $0$。

#### 习题（p310–312）

**习题 1** @310

设 $\boldsymbol{a}=3\boldsymbol{i}+20\boldsymbol{j}-15\boldsymbol{k}$，对下列数量场 $f(x,y,z)$，分别计算 $\mathbf{grad}\,f$ 和 $\mathrm{div}\,(f\boldsymbol{a})$：

(1) $f(x,y,z)=(x^2+y^2+z^2)^{-\frac{1}{2}}$；

(2) $f(x,y,z)=x^2+y^2+z^2$；

(3) $f(x,y,z)=\ln(x^2+y^2+z^2)$。

**习题 2** @310

求向量场 $\boldsymbol{a}=x^2\boldsymbol{i}+y^2\boldsymbol{j}+z^2\boldsymbol{k}$ 穿过球面 $x^2+y^2+z^2=1$ 在第一卦限部分的通量，其中球面在这一部分的定向为上侧。

**习题 3** @310

设 $\boldsymbol{r}=x\boldsymbol{i}+y\boldsymbol{j}+z\boldsymbol{k},\ r=|\boldsymbol{r}|$，求：

(1) 满足 $\mathrm{div}\,[f(r)\boldsymbol{r}]=0$ 的函数 $f(r)$；

(2) 满足 $\mathrm{div}\,[\mathbf{grad}\,f(r)]=0$ 的函数 $f(r)$。

**习题 4** @310

计算$$\mathbf{grad}\left\{\boldsymbol{c}\cdot\boldsymbol{r}+\frac{1}{2}\ln(\boldsymbol{c}\cdot\boldsymbol{r})\right\}$$其中 $\boldsymbol{c}$ 是常矢量，$\boldsymbol{r}=x\boldsymbol{i}+y\boldsymbol{j}+z\boldsymbol{k}$，且 $\boldsymbol{c}\cdot\boldsymbol{r}>0$。

**习题 5** @311

计算向量场 $\boldsymbol{a}=\mathbf{grad}\left(\arctan\dfrac{y}{x}\right)$ 沿下列定向曲线的环量：

(1) 圆周 $(x-2)^2+(y-2)^2=1,\ z=0$，从 $z$ 轴的正向看去为逆时针方向；

(2) 圆周 $x^2+y^2=4,\ z=1$，从 $z$ 轴的正向看去为顺时针方向。

**习题 6** @311

计算向量场 $\boldsymbol{r}=xyz(\boldsymbol{i}+\boldsymbol{j}+\boldsymbol{k})$ 在点 $M(1,3,2)$ 处的旋度，以及在这点沿方向 $\boldsymbol{n}=\boldsymbol{i}+2\boldsymbol{j}+2\boldsymbol{k}$ 的环量面密度。

**习题 7** @311

设 $\boldsymbol{a}=a_x\boldsymbol{i}+a_y\boldsymbol{j}+a_z\boldsymbol{k}$ 为向量场，$f(x,y,z)$ 为数量场，证明：（假设函数 $a_x,a_y,a_z$ 和 $f$ 具有必要的连续偏导数）

(1) $\mathrm{div}\,(\mathbf{rot}\,\boldsymbol{a})=0$；

(2) $\mathbf{rot}\,(\mathbf{grad}\,f)=\boldsymbol{0}$；

(3) $\mathbf{grad}\,(\mathrm{div}\,\boldsymbol{a})-\mathbf{rot}\,(\mathbf{rot}\,\boldsymbol{a})=\Delta\boldsymbol{a}$。

**习题 8** @311

位于原点的点电荷 $q$ 产生的静电场的电场强度为$$\boldsymbol{E}=\frac{q}{4\pi\varepsilon_0 r^3}(x\boldsymbol{i}+y\boldsymbol{j}+z\boldsymbol{k}) ,$$其中 $r=\sqrt{x^2+y^2+z^2}$，$\varepsilon_0$ 为真空介电常数。求 $\mathbf{rot}\,\boldsymbol{E}$。

**习题 9** @311

设 $\boldsymbol{a}$ 为常向量，$\boldsymbol{r}=x\boldsymbol{i}+y\boldsymbol{j}+z\boldsymbol{k}$，验证：

(1) $\nabla\cdot(\boldsymbol{a}\times\boldsymbol{r})=0$；

(2) $\nabla\times(\boldsymbol{a}\times\boldsymbol{r})=2\boldsymbol{a}$；

(3) $\nabla\cdot((\boldsymbol{r}\cdot\boldsymbol{r})\boldsymbol{a})=2\boldsymbol{r}\cdot\boldsymbol{a}$。

**习题 10** @311

求全微分 $(x^2-2yz)\,\mathrm{d}x+(y^2-2xz)\,\mathrm{d}y+(z^2-2xy)\,\mathrm{d}z$ 的原函数。

**习题 11** @311

证明向量场$$\boldsymbol{a}=\frac{x-y}{x^2+y^2}\,\boldsymbol{i}+\frac{x+y}{x^2+y^2}\,\boldsymbol{j}\quad(x>0)$$是有势场并求势函数。

**习题 12** @311

证明向量场$$\boldsymbol{a}=(2x+y+z)yz\,\boldsymbol{i}+(x+2y+z)zx\,\boldsymbol{j}+(x+y+2z)xy\,\boldsymbol{k}$$是有势场，并求出它的势函数。

**习题 13** @311

验证：

(1) $u=y^3-3x^2y$ 为平面 $\mathbf{R}^2$ 上的调和函数；

(2) $u=\ln\sqrt{(x-a)^2+(y-b)^2}$ 为 $\mathbf{R}^2\setminus\{(a,b)\}$ 上的调和函数；

(3) $u=\dfrac{1}{\sqrt{x^2+y^2+z^2}}$ 为 $\mathbf{R}^3\setminus\{(0,0,0)\}$ 上的调和函数。

**习题 14** @311

设 $u(x,y)$ 在 $\mathbf{R}^2$ 上具有二阶连续偏导数，证明 $u$ 是调和函数的充要条件为：对于 $\mathbf{R}^2$ 中任意光滑封闭曲线 $C$，成立$$\int_C \frac{\partial u}{\partial\boldsymbol{n}}\,\mathrm{d}s=0 ,$$其中 $\dfrac{\partial u}{\partial\boldsymbol{n}}$ 为沿 $C$ 的外法线方向的方向导数。

**习题 15** @311

设 $u=u(x,y)$ 与 $v=v(x,y)$ 都为平面上的调和函数。令 $F=\sqrt{u^2+v^2}$。证明当 $p\geqslant 2$ 时，在 $F\neq 0$ 的点成立$$\Delta(F^p)\geqslant 0 .$$

**习题 16** @311

设 $B=\{(x,y,z)\mid x^2+y^2+z^2\leqslant 1\}$，$\boldsymbol{F}(x,y,z):\mathbf{R}^3\to\mathbf{R}^3$ 为具有连续导数的向量值函数，且满足$$\boldsymbol{F}\big|_{\partial B}=(0,0,0),\quad \nabla\cdot\boldsymbol{F}\big|_B=0 .$$证明：对于任何 $\mathbf{R}^3$ 上具有连续偏导数的函数 $g(x,y,z)$ 成立$$\iiint_B \nabla g\cdot\boldsymbol{F}\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z=0 .$$

**习题 17** @311

设 $D=\{(x,y)\in\mathbf{R}^2\mid x^2+y^2<1\}$，$u(x,y)$ 在 $\overline{D}$ 上具有连续二阶偏导数。进一步，设 $u$ 在 $\overline{D}$ 上不恒等于零，但在 $D$ 的边界 $\partial D$ 上恒为零，且在 $D$ 上成立$$\frac{\partial^2 u}{\partial x^2}+\frac{\partial^2 u}{\partial y^2}=\lambda u\quad(\lambda\ \text{为常数}) .$$证明$$\int_D \|\mathbf{grad}\,u\|^2\,\mathrm{d}x\,\mathrm{d}y+\lambda\int_D u^2\,\mathrm{d}x\,\mathrm{d}y=0 .$$

**习题 18** @312

设区域 $\Omega$ 由分片光滑封闭曲面 $\Sigma$ 所围成，$u(x,y,z)$ 在 $\overline{\Omega}$ 上具有二阶连续偏导数，且在 $\overline{\Omega}$ 上调和，即满足$$\frac{\partial^2 u}{\partial x^2}+\frac{\partial^2 u}{\partial y^2}+\frac{\partial^2 u}{\partial z^2}=0 .$$

(1) 证明$$\iint_\Sigma \frac{\partial u}{\partial\boldsymbol{n}}\,\mathrm{d}S=0 ,$$其中 $\boldsymbol{n}$ 为 $\Sigma$ 的单位外法向量；

(2) 设 $(x_0,y_0,z_0)\in\Omega$ 为一定点，证明$$u(x_0,y_0,z_0)=\frac{1}{4\pi}\iint_\Sigma\left(u\,\frac{\cos(\boldsymbol{r},\boldsymbol{n})}{r^2}+\frac{1}{r}\frac{\partial u}{\partial\boldsymbol{n}}\right)\mathrm{d}S ,$$其中 $\boldsymbol{r}=(x-x_0,y-y_0,z-z_0),\ r=|\boldsymbol{r}|$。

## 第15章 含参变量积分

### 15.1 含参变量的常义积分（p313–317）

**定义 (含参变量常义积分)** @313

设 $f(x,y)$ 是定义在闭矩形 $[a,b]\times[c,d]$ 上的连续函数。于是对于任意固定的 $y\in[c,d]$，$f(x,y)$ 是 $[a,b]$ 上关于 $x$ 的一元连续函数，因此它在 $[a,b]$ 上的积分存在，且积分值 $\int_a^b f(x,y)\,\mathrm{d}x$ 由 $y$ 惟一确定。也就是说，$$I(y)=\int_a^b f(x,y)\,\mathrm{d}x,\qquad y\in[c,d]$$确定了一个关于 $y$ 的一元函数。由于式中的 $y$ 可以看成一个参变量，所以称它为含参变量 $y$ 的积分。同理可定义含参变量 $x$ 的积分$$J(x)=\int_c^d f(x,y)\,\mathrm{d}y,\qquad x\in[a,b].$$它们统称**含参变量常义积分**，一般就称为含参变量积分。

实际应用中经常遇到含参变量积分。例如计算椭圆 $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1\ (b>a>0)$ 的周长时，利用参数方程 $x=a\cos t,\ y=b\sin t$，所求周长的四分之一为$$\int_L \mathrm{d}s=\int_0^{\frac{\pi}{2}}\sqrt{a^2\sin^2 t+b^2\cos^2 t}\,\mathrm{d}t=b\int_0^{\frac{\pi}{2}}\sqrt{1-k^2\sin^2 t}\,\mathrm{d}t,$$其中 $k=\dfrac{\sqrt{b^2-a^2}}{b}$。$\int_0^{\frac{\pi}{2}}\sqrt{1-k^2\sin^2 t}\,\mathrm{d}t$ 就是含参变量 $k$ 的积分，称为**第二类完全椭圆积分**。它的被积函数的原函数不能用初等函数表示，因此计算这个积分通常只能采用数值计算的方法。

**定理 15.1.1 (连续性定理)** @314

设 $f(x,y)$ 在闭矩形 $D=[a,b]\times[c,d]$ 上连续，则函数$$I(y)=\int_a^b f(x,y)\,\mathrm{d}x$$在 $[c,d]$ 上连续。

由这个结论可知$$\lim_{y\to y_0}\int_a^b f(x,y)\,\mathrm{d}x=\int_a^b \lim_{y\to y_0}f(x,y)\,\mathrm{d}x,\qquad y_0\in[c,d],$$即极限运算与积分运算可以交换。

**例 15.1.1 (积分号下取极限)** @314

求 $\displaystyle\lim_{\alpha\to 0}\int_0^1\frac{\mathrm{d}x}{1+x^2\cos\alpha x}$。

**解** 由于函数$$f(x,\alpha)=\frac{1}{1+x^2\cos\alpha x}$$在闭矩形 $[0,1]\times\left[-\frac{1}{2},\frac{1}{2}\right]$ 上连续，因此由定理 15.1.1 得$$\lim_{\alpha\to 0}\int_0^1\frac{\mathrm{d}x}{1+x^2\cos\alpha x}=\int_0^1\lim_{\alpha\to 0}\frac{1}{1+x^2\cos\alpha x}\,\mathrm{d}x=\int_0^1\frac{\mathrm{d}x}{1+x^2}=\frac{\pi}{4}.$$

**定理 15.1.2 (积分次序交换定理)** @314

设 $f(x,y)$ 在闭矩形 $[a,b]\times[c,d]$ 上连续，则$$\int_c^d \mathrm{d}y\int_a^b f(x,y)\,\mathrm{d}x=\int_a^b \mathrm{d}x\int_c^d f(x,y)\,\mathrm{d}y.$$

**例 15.1.2 (交换积分次序求积分)** @315

计算 $\displaystyle I=\int_0^1\frac{x^b-x^a}{\ln x}\,\mathrm{d}x$，其中 $b>a>0$。

**解** 由于$$\int_a^b x^y\,\mathrm{d}y=\frac{x^b-x^a}{\ln x},$$因此$$I=\int_0^1 \mathrm{d}x\int_a^b x^y\,\mathrm{d}y.$$而 $f(x,y)=x^y$ 在闭矩形 $[0,1]\times[a,b]$ 上连续（这里定义 $0^y=0,\ y\in[a,b]$），所以积分次序可以交换，即$$I=\int_0^1 \mathrm{d}x\int_a^b x^y\,\mathrm{d}y=\int_a^b \mathrm{d}y\int_0^1 x^y\,\mathrm{d}x=\int_a^b\frac{1}{1+y}\,\mathrm{d}y=\ln\frac{1+b}{1+a}.$$

**定理 15.1.3 (积分号下求导定理)** @315

设 $f(x,y)$、$f_y(x,y)$ 都在闭矩形 $[a,b]\times[c,d]$ 上连续，则 $I(y)=\displaystyle\int_a^b f(x,y)\,\mathrm{d}x$ 在 $[c,d]$ 上可导，并且在 $[c,d]$ 上成立$$\frac{\mathrm{d}I(y)}{\mathrm{d}y}=\int_a^b f_y(x,y)\,\mathrm{d}x.$$

这个定理的结论也可写为$$\frac{\mathrm{d}}{\mathrm{d}y}\int_a^b f(x,y)\,\mathrm{d}x=\int_a^b\frac{\partial}{\partial y}f(x,y)\,\mathrm{d}x,$$这说明求导运算与积分运算可以交换。

**定理 15.1.4 (积分限含参变量的求导)** @315

设 $f(x,y)$、$f_y(x,y)$ 都是闭矩形 $[a,b]\times[c,d]$ 上的连续函数，又设 $a(y)$、$b(y)$ 是在 $[c,d]$ 上的可导函数，满足 $a\leqslant a(y)\leqslant b,\ a\leqslant b(y)\leqslant b$，则函数$$F(y)=\int_{a(y)}^{b(y)}f(x,y)\,\mathrm{d}x$$在 $[c,d]$ 上可导，并且在 $[c,d]$ 上成立$$F'(y)=\int_{a(y)}^{b(y)}f_y(x,y)\,\mathrm{d}x+f\bigl(b(y),y\bigr)b'(y)-f\bigl(a(y),y\bigr)a'(y).$$

证毕时顺带得到：函数 $F(y)$ 在 $[c,d]$ 上连续。

**例 15.1.3 (变限含参积分求导)** @316

设$$F(y)=\int_0^y\frac{\ln(1+xy)}{x}\,\mathrm{d}x,\qquad y>0,$$求 $F'(y)$。

**解**$$F'(y)=\frac{\ln(1+y^2)}{y}+\int_0^y\frac{\mathrm{d}x}{1+xy}=\frac{\ln(1+y^2)}{y}+\left.\left(\frac{\ln(1+xy)}{y}\right)\right|_0^y=\frac{2}{y}\ln(1+y^2).$$

**例 15.1.4 (对数积分的参数求导)** @316

计算$$I(\theta)=\int_0^{\pi}\ln(1+\theta\cos x)\,\mathrm{d}x\qquad (|\theta|<1).$$

**解** 对于任意满足 $|\theta|<1$ 的 $\theta$，必有正数 $a<1$，使得 $|\theta|\leqslant a$。记 $f(x,\theta)=\ln(1+\theta\cos x)$，易知 $f(x,\theta)$ 与 $f_\theta(x,\theta)=\dfrac{\cos x}{1+\theta\cos x}$ 都在闭矩形 $[0,\pi]\times[-a,a]$ 上连续，因此由定理 15.1.3 知$$I'(\theta)=\int_0^{\pi}\frac{\cos x}{1+\theta\cos x}\,\mathrm{d}x=\frac{1}{\theta}\int_0^{\pi}\left(1-\frac{1}{1+\theta\cos x}\right)\mathrm{d}x=\frac{\pi}{\theta}-\frac{1}{\theta}\int_0^{\pi}\frac{\mathrm{d}x}{1+\theta\cos x}.$$对最后一个积分作万能代换 $t=\tan\dfrac{x}{2}$ 就得$$\int_0^{\pi}\frac{\mathrm{d}x}{1+\theta\cos x}=\int_0^{+\infty}\frac{\frac{2}{1+t^2}\,\mathrm{d}t}{1+\theta\frac{1-t^2}{1+t^2}}=\frac{2}{1+\theta}\int_0^{+\infty}\frac{\mathrm{d}t}{1+\frac{1-\theta}{1+\theta}t^2}=\frac{\pi}{\sqrt{1-\theta^2}}.$$于是$$I'(\theta)=\frac{\pi}{\theta}-\frac{\pi}{\theta\sqrt{1-\theta^2}}.$$再对 $\theta$ 积分即得$$I(\theta)=\pi\ln\left(1+\sqrt{1-\theta^2}\right)+C.$$由 $I(\theta)$ 的定义知 $I(0)=0$，代入上式得 $C=-\pi\ln 2$，于是$$I(\theta)=\pi\ln\frac{1+\sqrt{1-\theta^2}}{2}.$$

**注 (先求导再积分的方法)** @317

本例对参变量先求了一次导数，然后又做了一次积分，但并非回到了原来的出发点，而是解决了问题。这与例 15.1.2 中展示的通过交换积分次序来求积分的处理过程都是重要的方法。

#### 习题（p317–318）

**习题 1** @317

求下列极限：

(1) $\displaystyle\lim_{\alpha\to 0}\int_0^{1+\alpha}\frac{\mathrm{d}x}{1+x^2+\alpha^2}$；

(2) $\displaystyle\lim_{n\to\infty}\int_0^1\frac{\mathrm{d}x}{1+\left(1+\frac{x}{n}\right)^n}$。

**习题 2** @317

设 $f(x,y)$ 当 $y$ 固定时，关于 $x$ 在 $[a,b]$ 上连续，且当 $y\to y_0-$ 时，它关于 $y$ 单调增加地趋于连续函数 $\varphi(x)$，证明$$\lim_{y\to y_0-}\int_a^b f(x,y)\,\mathrm{d}x=\int_a^b\varphi(x)\,\mathrm{d}x.$$

**习题 3** @317

利用交换积分顺序的方法计算下列积分：

(1) $\displaystyle\int_0^1\sin\left(\ln\frac{1}{x}\right)\frac{x^b-x^a}{\ln x}\,\mathrm{d}x\quad(b>a>0)$；

(2) $\displaystyle\int_0^{\frac{\pi}{2}}\ln\frac{1+a\sin x}{1-a\sin x}\frac{\mathrm{d}x}{\sin x}\quad(1>a>0)$。

**习题 4** @317

求下列函数的导数：

(1) $\displaystyle I(y)=\int_y^{y^2}\mathrm{e}^{-x^2}\,\mathrm{d}x$；

(2) $\displaystyle I(y)=\int_y^{y^2}\frac{\cos xy}{x}\,\mathrm{d}x$；

(3) $\displaystyle F(t)=\int_0^{t^2}\mathrm{d}x\int_{x-t}^{x+t}\sin(x^2+y^2-t^2)\,\mathrm{d}y$。

**习题 5** @317

设 $\displaystyle I(y)=\int_0^b(x+y)f(x)\,\mathrm{d}x$，其中 $f(x)$ 为可微函数，求 $I''(y)$。

**习题 6** @317

设 $\displaystyle F(y)=\int_a^b f(x)|y-x|\,\mathrm{d}x\quad(a<b)$，其中 $f(x)$ 为可微函数，求 $F''(y)$。

**习题 7** @317

设函数 $f(x)$ 具有二阶导数，$F(x)$ 是可导的，证明函数$$u(x,t)=\frac{1}{2}\left[f(x-at)+f(x+at)\right]+\frac{1}{2a}\int_{x-at}^{x+at}F(y)\,\mathrm{d}y$$满足弦振动方程$$\frac{\partial^2 u}{\partial t^2}=a^2\frac{\partial^2 u}{\partial x^2}$$及初值条件$$u(x,0)=f(x),\qquad \frac{\partial u}{\partial t}(x,0)=F(x).$$

**习题 8** @317

利用积分号下求导法计算下列积分：

(1) $\displaystyle\int_0^{\frac{\pi}{2}}\ln(a^2-\sin^2 x)\,\mathrm{d}x\quad(a>1)$；

(2) $\displaystyle\int_0^{\pi}\ln(1-2\alpha\cos x+\alpha^2)\,\mathrm{d}x\quad(|\alpha|<1)$；

(3) $\displaystyle\int_0^{\frac{\pi}{2}}\ln(a^2\sin^2 x+b^2\cos^2 x)\,\mathrm{d}x$。

**习题 9** @318

证明：第二类椭圆积分$$E(k)=\int_0^{\frac{\pi}{2}}\sqrt{1-k^2\sin^2 t}\,\mathrm{d}t\qquad(0<k<1)$$满足微分方程$$E''(k)+\frac{1}{k}E'(k)+\frac{E(k)}{1-k^2}=0.$$

**习题 10** @318

设函数 $f(u,v)$ 在 $\mathbf{R}^2$ 上具有二阶连续偏导数。证明：函数$$w(x,y,z)=\int_0^{2\pi}f(x+z\cos\varphi,\ y+z\sin\varphi)\,\mathrm{d}\varphi$$满足偏微分方程$$z\left(\frac{\partial^2 w}{\partial x^2}+\frac{\partial^2 w}{\partial y^2}-\frac{\partial^2 w}{\partial z^2}\right)=\frac{\partial w}{\partial z}.$$

**习题 11** @318

设 $f(x)$ 在 $[0,1]$ 上连续，且 $f(x)>0$。研究函数$$I(y)=\int_0^1\frac{yf(x)}{x^2+y^2}\,\mathrm{d}x$$的连续性。

### 15.2 含参变量的反常积分（p318–329）

**定义 15.2.1 (含参变量无穷积分的一致收敛)** @318

含参变量的反常积分也有两种：无穷区间上的含参变量反常积分和无界函数的含参变量反常积分。先考虑前一种情况。

设二元函数 $f(x,y)$ 定义在 $[a,+\infty)\times[c,d]$ 上。若对某个 $y_0\in[c,d]$，反常积分 $\displaystyle\int_a^{+\infty}f(x,y_0)\,\mathrm{d}x$ 收敛，则称含参变量反常积分 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 在 $y_0$ 处收敛，并称 $y_0$ 为它的**收敛点**。记 $E$ 为所有收敛点组成的点集，则 $E$ 就是函数$$I(y)=\int_a^{+\infty}f(x,y)\,\mathrm{d}x$$的定义域，也称为反常积分 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 的**收敛域**。

进一步，设对任意的 $y\in[c,d]$，反常积分$$I(y)=\int_a^{+\infty}f(x,y)\,\mathrm{d}x$$存在。如果对于任意给定的 $\varepsilon>0$，存在与 $y$ 无关的正数 $A_0$，使得当 $A>A_0$ 时，对于所有的 $y\in[c,d]$，成立$$\left|\int_a^A f(x,y)\,\mathrm{d}x-I(y)\right|<\varepsilon,$$即$$\left|\int_A^{+\infty}f(x,y)\,\mathrm{d}x\right|<\varepsilon,$$则称 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,d]$ 上**一致收敛**（于 $I(y)$）。在参变量明确时，也常简称 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 在 $[c,d]$ 上一致收敛。

同样可以对 $\displaystyle\int_{-\infty}^a f(x,y)\,\mathrm{d}x$ 或 $\displaystyle\int_{-\infty}^{+\infty}f(x,y)\,\mathrm{d}x$ 定义关于 $y$ 的一致收敛概念。

**例 15.2.1 (指数积分的一致收敛)** @319

含参变量 $\alpha$ 的反常积分 $\displaystyle\int_0^{+\infty}\mathrm{e}^{-\alpha x}\,\mathrm{d}x$ 关于 $\alpha$ 在 $[\alpha_0,+\infty)$ 上一致收敛（$\alpha_0>0$），但在 $(0,+\infty)$ 上不一致收敛。

**解** 当 $\alpha\geqslant\alpha_0$ 时，$$0\leqslant\int_A^{+\infty}\mathrm{e}^{-\alpha x}\,\mathrm{d}x\xrightarrow{\ \alpha x=t\ }\frac{1}{\alpha}\int_{\alpha A}^{+\infty}\mathrm{e}^{-t}\,\mathrm{d}t=\frac{1}{\alpha}\mathrm{e}^{-\alpha A}\leqslant\frac{1}{\alpha_0}\mathrm{e}^{-\alpha_0 A},$$而 $\displaystyle\lim_{A\to+\infty}\frac{1}{\alpha_0}\mathrm{e}^{-\alpha_0 A}=0$，所以对任意给定的 $\varepsilon>0$，存在正数 $A_0$，使得当 $A>A_0$ 时 $\left|\dfrac{1}{\alpha_0}\mathrm{e}^{-\alpha_0 A}\right|<\varepsilon$，这时$$\left|\int_A^{+\infty}\mathrm{e}^{-\alpha x}\,\mathrm{d}x\right|<\left|\frac{1}{\alpha_0}\mathrm{e}^{-\alpha_0 A}\right|<\varepsilon,$$即该积分在 $[\alpha_0,+\infty)$ 上一致收敛。

另一方面，对任意取定的正数 $A$，由于$$\int_A^{+\infty}\mathrm{e}^{-\alpha x}\,\mathrm{d}x=\frac{1}{\alpha}\mathrm{e}^{-\alpha A},$$而 $\displaystyle\lim_{\alpha\to 0+}\frac{1}{\alpha}\mathrm{e}^{-\alpha A}=+\infty$，所以必存在某个 $\alpha(A)\in(0,+\infty)$，使得 $\displaystyle\int_A^{+\infty}\mathrm{e}^{-\alpha(A)x}\,\mathrm{d}x>1$。因此该积分在 $(0,+\infty)$ 上不一致收敛。

**定义 15.2.1′ (无界函数情形的一致收敛)** @319

设二元函数 $f(x,y)$ 定义在 $[a,b)\times[c,d]$ 上，且对任意的 $y\in[c,d]$，以 $b$ 为奇点的反常积分$$I(y)=\int_a^b f(x,y)\,\mathrm{d}x$$存在。如果对于任意 $\varepsilon>0$，存在与 $y$ 无关的 $\delta>0$，使得当 $0<\eta<\delta$ 时，对所有 $y\in[c,d]$ 成立$$\left|\int_a^{b-\eta}f(x,y)\,\mathrm{d}x-I(y)\right|<\varepsilon,$$即$$\left|\int_{b-\eta}^b f(x,y)\,\mathrm{d}x\right|<\varepsilon,$$则称 $\displaystyle\int_a^b f(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,d]$ 上**一致收敛**（于 $I(y)$）。在参变量明确时，也常简称 $\displaystyle\int_a^b f(x,y)\,\mathrm{d}x$ 在 $[c,d]$ 上一致收敛。

**定理 15.2.1 (Cauchy 收敛原理)** @320

含参变量反常积分 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 在 $[c,d]$ 上一致收敛的充分必要条件为：对于任意给定的 $\varepsilon>0$，存在与 $y$ 无关的正数 $A_0$，使得对于任意的 $A',A>A_0$，成立$$\left|\int_A^{A'}f(x,y)\,\mathrm{d}x\right|<\varepsilon,\qquad y\in[c,d].$$

证明从略。对于无界函数的情形，结论是类似的。

**推论 15.2.1 (非一致收敛的柯西判别)** @320

若存在 $\varepsilon_0>0$，使得对于任意大的正数 $A_0$，总存在 $A',A>A_0$ 及 $y_{A_0}\in[c,d]$，使得$$\left|\int_A^{A'}f(x,y_{A_0})\,\mathrm{d}x\right|\geqslant\varepsilon_0,$$那么含参变量反常积分 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 在 $[c,d]$ 上非一致收敛。

**定理 15.2.2 (Weierstrass 判别法)** @320

如果存在函数 $F(x)$ 使得

（1）$|f(x,y)|\leqslant F(x)$，$a\leqslant x<+\infty$，$c\leqslant y\leqslant d$；

（2）反常积分 $\displaystyle\int_a^{+\infty}F(x)\,\mathrm{d}x$ 收敛，

那么含参变量的反常积分 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 在 $[c,d]$ 上一致收敛。

**例 15.2.2 (魏尔斯特拉斯判别法)** @321

证明 $\displaystyle\int_0^{+\infty}\frac{\mathrm{e}^{-\alpha x}}{1+x^2}\,\mathrm{d}x$ 关于 $\alpha$ 在 $[0,+\infty)$ 上一致收敛。

**解** 由于$$0<\frac{\mathrm{e}^{-\alpha x}}{1+x^2}\leqslant\frac{1}{1+x^2},\qquad 0\leqslant x<+\infty,\ 0\leqslant\alpha<+\infty,$$而 $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{1+x^2}=\frac{\pi}{2}$ 收敛，由 Weierstrass 判别法知，$\displaystyle\int_0^{+\infty}\frac{\mathrm{e}^{-\alpha x}}{1+x^2}\,\mathrm{d}x$ 在 $[0,+\infty)$ 上一致收敛。

**定理 15.2.3 (Abel 判别法与 Dirichlet 判别法)** @321

设函数 $f(x,y)$ 和 $g(x,y)$ 满足以下两组条件之一，则含参变量的反常积分$$\int_a^{+\infty}f(x,y)g(x,y)\,\mathrm{d}x$$关于 $y$ 在 $[c,d]$ 上一致收敛。

**1.（Abel 判别法）**

（1）$\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,d]$ 上一致收敛；

（2）$g(x,y)$ 关于 $x$ 单调，即对每个固定的 $y\in[c,d]$，$g$ 关于 $x$ 是单调函数；

（3）$g(x,y)$ 一致有界，即存在正数 $L$，使得$$|g(x,y)|\leqslant L,\qquad a\leqslant x<+\infty,\ c\leqslant y\leqslant d.$$

**2.（Dirichlet 判别法）**

（1）$\displaystyle\int_a^A f(x,y)\,\mathrm{d}x$ 一致有界，即存在正数 $L$，使得$$\left|\int_a^A f(x,y)\,\mathrm{d}x\right|\leqslant L,\qquad a<A<+\infty,\ y\in[c,d];$$

（2）$g(x,y)$ 关于 $x$ 单调，即对每个固定的 $y\in[c,d]$，$g$ 关于 $x$ 是单调函数；

（3）当 $x\to+\infty$ 时 $g(x,y)$ 关于 $y$ 在 $[c,d]$ 上一致趋于零，即对于任意给定的 $\varepsilon>0$，存在与 $y$ 无关的正数 $A_0$，使得当 $x\geqslant A_0$ 时，对于任意 $y\in[c,d]$ 成立$$|g(x,y)|<\varepsilon.$$

关于无界函数的含参变量反常积分的一致收敛性，同样有 Cauchy 收敛原理、Weierstrass 判别法、Abel 判别法和 Dirichlet 判别法，这里不一一加以叙述。

**例 15.2.3 (阿贝尔判别法)** @322

证明含参变量反常积分 $\displaystyle\int_0^{+\infty}\mathrm{e}^{-\alpha x}\frac{\sin x}{x}\,\mathrm{d}x$ 关于 $\alpha$ 在 $[0,+\infty)$ 上一致收敛。

**解** 因为 $\displaystyle\int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 收敛，它当然关于 $\alpha$ 一致收敛。显然 $\mathrm{e}^{-\alpha x}$ 关于 $x$ 单调，且$$0\leqslant\mathrm{e}^{-\alpha x}\leqslant 1,\qquad 0\leqslant\alpha<+\infty,\ 0\leqslant x<+\infty,$$即 $\mathrm{e}^{-\alpha x}$ 一致有界。由 Abel 判别法，$\displaystyle\int_0^{+\infty}\mathrm{e}^{-\alpha x}\frac{\sin x}{x}\,\mathrm{d}x$ 在 $[0,+\infty)$ 上一致收敛。

**例 15.2.4 (正弦积分的一致收敛)** @322

证明 $\displaystyle\int_0^{+\infty}\frac{\sin xy}{x}\,\mathrm{d}x$ 关于 $y$ 在 $[y_0,+\infty)$（$y_0>0$）上一致收敛，但在 $(0,+\infty)$ 上非一致收敛。

**解** 先证一致收敛。由于$$\left|\int_0^A\sin xy\,\mathrm{d}x\right|=\left|\frac{1-\cos(Ay)}{y}\right|\leqslant\frac{2}{y}\leqslant\frac{2}{y_0},\qquad A\geqslant 0,\ y\geqslant y_0,$$因此它在 $[y_0,+\infty)$ 上一致有界。而 $\dfrac{1}{x}$ 是 $x$ 的单调减少函数且 $\displaystyle\lim_{x\to+\infty}\frac{1}{x}=0$，由于 $\dfrac{1}{x}$ 与 $y$ 无关，因此这个极限关于 $y$ 在 $[y_0,+\infty)$ 上是一致的。于是由 Dirichlet 判别法知 $\displaystyle\int_0^{+\infty}\frac{\sin xy}{x}\,\mathrm{d}x$ 在 $[y_0,+\infty)$ 上一致收敛。

再证非一致收敛。对于正整数 $n$，取 $y_n=\dfrac{1}{n}$，这时$$\left|\int_{n\pi}^{\frac{3}{2}n\pi}\frac{\sin xy_n}{x}\,\mathrm{d}x\right|=\left|\int_{n\pi}^{\frac{3}{2}n\pi}\frac{\sin\frac{x}{n}}{x}\,\mathrm{d}x\right|>\frac{1}{\frac{3}{2}n\pi}\left|\int_{n\pi}^{\frac{3}{2}n\pi}\sin\frac{x}{n}\,\mathrm{d}x\right|=\frac{2}{3\pi}.$$因此，只要取 $\varepsilon_0=\dfrac{2}{3\pi}$，则对于任意大的正数 $A_0$，总存在正整数 $n$ 满足 $n\pi>A_0$，及 $y_n=\dfrac{1}{n}\in(0,+\infty)$，使得 $\left|\displaystyle\int_{n\pi}^{\frac{3}{2}n\pi}\frac{\sin xy_n}{x}\,\mathrm{d}x\right|>\dfrac{2}{3\pi}=\varepsilon_0$。由 Cauchy 收敛原理的推论 15.2.1 知 $\displaystyle\int_0^{+\infty}\frac{\sin xy}{x}\,\mathrm{d}x$ 关于 $y$ 在 $(0,+\infty)$ 上非一致收敛。

**例 15.2.5 (内闭一致收敛)** @322

证明 $\displaystyle\int_0^{+\infty}\frac{\cos x^2}{x^p}\,\mathrm{d}x$ 关于 $p$ 在 $(-1,1)$ 上内闭一致收敛。

**解** 要证明的是：对于任意的 $[p_0,p_1]\subset(-1,1)$（显然 $-1<p_0<p_1<1$），$\displaystyle\int_0^{+\infty}\frac{\cos x^2}{x^p}\,\mathrm{d}x$ 关于 $p$ 在 $[p_0,p_1]$ 上一致收敛。

注意到被积函数 $\dfrac{\cos x^2}{x^p}$ 在 $x=0$ 附近无界，将它写成$$\int_0^{+\infty}\frac{\cos x^2}{x^p}\,\mathrm{d}x=\int_0^1\frac{\cos x^2}{x^p}\,\mathrm{d}x+\int_1^{+\infty}\frac{\cos x^2}{x^p}\,\mathrm{d}x=I_1+I_2,$$当 $I_1=\displaystyle\int_0^1\frac{\cos x^2}{x^p}\,\mathrm{d}x$ 与 $I_2=\displaystyle\int_1^{+\infty}\frac{\cos x^2}{x^p}\,\mathrm{d}x$ 在 $[p_0,p_1]$ 上都一致收敛时，原积分才在 $[p_0,p_1]$ 上一致收敛。

先看 $I_1$，这是一个含参变量的无界函数的反常积分。显然$$\left|\frac{\cos x^2}{x^p}\right|\leqslant\frac{1}{x^p}\leqslant\frac{1}{x^{p_1}},\qquad 0<x\leqslant 1,\ p_0\leqslant p\leqslant p_1,$$由于 $p_1<1$，因此 $\displaystyle\int_0^1\frac{\mathrm{d}x}{x^{p_1}}$ 收敛。于是由 Weierstrass 判别法知 $I_1$ 在 $[p_0,p_1]$ 上一致收敛。

再看 $I_2$。作变换 $t=x^2$ 得$$\int_1^{+\infty}\frac{\cos x^2}{x^p}\,\mathrm{d}x=\frac{1}{2}\int_1^{+\infty}\frac{\cos t}{t^{\frac{1}{2}(p+1)}}\,\mathrm{d}t.$$由于$$\left|\int_1^A\cos t\,\mathrm{d}t\right|=|\sin A-\sin 1|\leqslant 2,\qquad 1\leqslant A<+\infty,$$即 $\displaystyle\int_1^A\cos t\,\mathrm{d}t$ 一致有界。而对于每个 $p\in[p_0,p_1]$，函数 $\dfrac{1}{t^{\frac{1}{2}(p+1)}}$ 关于 $t$ 单调减少，且成立$$\frac{1}{t^{\frac{1}{2}(p+1)}}\leqslant\frac{1}{t^{\frac{1}{2}(p_0+1)}},\qquad 1\leqslant t<+\infty,\ p_0\leqslant p\leqslant p_1,$$因此当 $t\to+\infty$ 时，$\dfrac{1}{t^{\frac{1}{2}(p+1)}}$ 关于 $p$ 在 $[p_0,p_1]$ 上一致趋于零。于是由 Dirichlet 判别法知 $\displaystyle\int_1^{+\infty}\frac{\cos t}{t^{\frac{1}{2}(p+1)}}\,\mathrm{d}t$ 在 $[p_0,p_1]$ 上一致收敛，所以 $I_2$ 在 $[p_0,p_1]$ 上一致收敛。

综上所述，$\displaystyle\int_0^{+\infty}\frac{\cos x^2}{x^p}\,\mathrm{d}x$ 在 $(-1,1)$ 上内闭一致收敛。

**定理 15.2.4 (Dini 定理)** @323

设 $f(x,y)$ 在 $[a,+\infty)\times[c,d]$ 上连续且保持定号，如果含参变量积分$$I(y)=\int_a^{+\infty}f(x,y)\,\mathrm{d}x$$在 $[c,d]$ 上连续，那么含参变量积分 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,d]$ 上一致收敛。

**注 (一致收敛积分化为函数项级数)** @324

讨论含参变量反常积分的分析性质（连续性、可微性和可积性）时，设反常积分 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 对于每个 $y\in[c,d]$ 都收敛，这样就定义了函数$$I(y)=\int_a^{+\infty}f(x,y)\,\mathrm{d}x,\qquad y\in[c,d].$$任取一列严格单调增加的数列 $\{a_n\}$，它满足 $a_0=a$ 以及 $a_n\to+\infty\ (n\to\infty)$。置$$u_n(y)=\int_{a_{n-1}}^{a_n}f(x,y)\,\mathrm{d}x,\qquad n=1,2,\cdots,$$那么$$\int_a^{+\infty}f(x,y)\,\mathrm{d}x=\sum_{n=1}^{\infty}\int_{a_{n-1}}^{a_n}f(x,y)\,\mathrm{d}x=\sum_{n=1}^{\infty}u_n(y).$$这样就把含参变量反常积分的研究归结为函数项级数的相应问题。

**引理 15.2.1 (一致收敛与函数项级数)** @325

若含参变量反常积分 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,d]$ 上一致收敛，则函数项级数 $\displaystyle\sum_{n=1}^{\infty}u_n(y)$ 在 $[c,d]$ 上一致收敛。

利用 Cauchy 收敛原理容易证明此引理。

**定理 15.2.5 (连续性定理)** @325

设 $f(x,y)$ 在 $[a,+\infty)\times[c,d]$ 上连续，$\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,d]$ 上一致收敛，则函数$$I(y)=\int_a^{+\infty}f(x,y)\,\mathrm{d}x$$在 $[c,d]$ 上连续，即$$\lim_{y\to y_0}\int_a^{+\infty}f(x,y)\,\mathrm{d}x=\int_a^{+\infty}\lim_{y\to y_0}f(x,y)\,\mathrm{d}x,\qquad y_0\in[c,d].$$也就是说，极限运算与积分运算可以交换。

**注 (Dini 定理并非连续性定理的逆定理)** @325

Dini 定理并不是这个定理的逆定理。Dini 定理只说明了在 $f(x,y)$ 保持定号的情况下，由 $I(y)=\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 的连续性可以推出 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 的一致收敛性。读者可以举例说明：去掉“保持定号”条件可能导致结论不成立。

**定理 15.2.6 (积分次序交换定理)** @325

设 $f(x,y)$ 在 $[a,+\infty)\times[c,d]$ 上连续，$\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,d]$ 上一致收敛，则$$\int_c^d\mathrm{d}y\int_a^{+\infty}f(x,y)\,\mathrm{d}x=\int_a^{+\infty}\mathrm{d}x\int_c^d f(x,y)\,\mathrm{d}y,$$即积分次序可交换。

**定理 15.2.6′ (反常积分交换积分次序)** @326

设 $f(x,y)$ 在 $[a,+\infty)\times[c,+\infty)$ 上连续，且 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,C]$ 上一致收敛（$c<C<+\infty$），$\displaystyle\int_c^{+\infty}f(x,y)\,\mathrm{d}y$ 关于 $x$ 在 $[a,A]$ 上一致收敛（$a<A<+\infty$）。进一步假设 $\displaystyle\int_a^{+\infty}\mathrm{d}x\int_c^{+\infty}|f(x,y)|\,\mathrm{d}y$ 和 $\displaystyle\int_c^{+\infty}\mathrm{d}y\int_a^{+\infty}|f(x,y)|\,\mathrm{d}x$ 中有一个存在，那么$$\int_c^{+\infty}\mathrm{d}y\int_a^{+\infty}f(x,y)\,\mathrm{d}x=\int_a^{+\infty}\mathrm{d}x\int_c^{+\infty}f(x,y)\,\mathrm{d}y.$$

这个定理的证明较为复杂，这里从略。

**定理 15.2.7 (积分号下求导定理)** @326

设 $f(x,y)$、$f_y(x,y)$ 都在 $[a,+\infty)\times[c,d]$ 上连续，且 $\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 对于每个 $y\in[c,d]$ 收敛。进一步假设 $\displaystyle\int_a^{+\infty}f_y(x,y)\,\mathrm{d}x$ 关于 $y$ 在 $[c,d]$ 上一致收敛。则 $I(y)=\displaystyle\int_a^{+\infty}f(x,y)\,\mathrm{d}x$ 在 $[c,d]$ 上可导，并且在 $[c,d]$ 上成立$$I'(y)=\int_a^{+\infty}f_y(x,y)\,\mathrm{d}x,$$即$$\frac{\mathrm{d}}{\mathrm{d}y}\int_a^{+\infty}f(x,y)\,\mathrm{d}x=\int_a^{+\infty}\frac{\partial}{\partial y}f(x,y)\,\mathrm{d}x,$$也就是说，求导运算与积分运算可交换。

**例 15.2.6 (确定积分的连续范围)** @326

确定函数 $\displaystyle I(\alpha)=\int_0^{+\infty}\frac{\ln(1+x^3)}{x^\alpha}\,\mathrm{d}x$ 的连续范围。

**解** 注意到 $x=0$ 可能为奇点（$\alpha\leqslant 0$ 时显然积分发散），将积分写为$$I(\alpha)=\int_0^1\frac{\ln(1+x^3)}{x^\alpha}\,\mathrm{d}x+\int_1^{+\infty}\frac{\ln(1+x^3)}{x^\alpha}\,\mathrm{d}x=I_1(\alpha)+I_2(\alpha).$$因为当 $x\to 0+$ 时 $\dfrac{\ln(1+x^3)}{x^\alpha}\sim\dfrac{1}{x^{\alpha-3}}$，所以只有当 $\alpha-3<1$ 即 $\alpha<4$ 时 $I_1(\alpha)$ 才收敛；而显然只有当 $\alpha>1$ 时 $I_2(\alpha)$ 才收敛。所以 $I(\alpha)$ 的定义域为 $(1,4)$。

下面说明 $I(\alpha)$ 在其定义域 $(1,4)$ 上连续。为此只要说明在任意闭区间 $[a,b]\subset(1,4)$ 上 $I(\alpha)$ 连续即可。

由于$$\left|\frac{\ln(1+x^3)}{x^\alpha}\right|=\frac{\ln(1+x^3)}{x^\alpha}\leqslant\frac{\ln(1+x^3)}{x^b},\qquad 0<x\leqslant 1,\ a\leqslant\alpha\leqslant b<4,$$且 $\displaystyle\int_0^1\frac{\ln(1+x^3)}{x^b}\,\mathrm{d}x$ 收敛，由 Weierstrass 判别法，$I_1(\alpha)$ 在 $[a,b]$ 上一致收敛，因此由被积函数 $\dfrac{\ln(1+x^3)}{x^\alpha}$ 在 $(0,1]\times[a,b]$ 上的连续性，可知 $I_1(\alpha)$ 在 $[a,b]$ 上连续。

又由于$$\left|\frac{\ln(1+x^3)}{x^\alpha}\right|=\frac{\ln(1+x^3)}{x^\alpha}\leqslant\frac{\ln(1+x^3)}{x^a},\qquad 1\leqslant x<+\infty,\ 1<a\leqslant\alpha\leqslant b,$$且 $\displaystyle\int_1^{+\infty}\frac{\ln(1+x^3)}{x^a}\,\mathrm{d}x$ 收敛，由 Weierstrass 判别法，$I_2(\alpha)$ 在 $[a,b]$ 上一致收敛，因此由被积函数在 $[1,+\infty)\times[a,b]$ 上的连续性，可知 $I_2(\alpha)$ 在 $[a,b]$ 上连续。

综上所述，$I(\alpha)=I_1(\alpha)+I_2(\alpha)$ 在其定义域 $(1,4)$ 上连续。

**例 15.2.7 (Dirichlet 积分)** @327

计算 Dirichlet 积分$$I=\int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x.$$

**解** 考虑含参变量反常积分$$I(\alpha)=\int_0^{+\infty}\mathrm{e}^{-\alpha x}\frac{\sin x}{x}\,\mathrm{d}x,\qquad \alpha\geqslant 0.$$（这里引进了收敛因子 $\mathrm{e}^{-\alpha x}$，这是改善被积函数收敛性质的一种常用方法。）记$$f(x,\alpha)=\begin{cases}\mathrm{e}^{-\alpha x}\dfrac{\sin x}{x},&x\neq 0,\\[2mm] 1,&x=0.\end{cases}$$显然 $f(x,\alpha)$ 与 $f_\alpha(x,\alpha)=-\mathrm{e}^{-\alpha x}\sin x$ 都在 $[0,+\infty)\times[0,+\infty)$ 上连续。

由例 15.2.3 知道，$\displaystyle\int_0^{+\infty}\mathrm{e}^{-\alpha x}\frac{\sin x}{x}\,\mathrm{d}x$ 关于 $\alpha$ 在 $[0,+\infty)$ 上一致收敛，因此 $I(\alpha)$ 在 $[0,+\infty)$ 上连续，从而$$I=I(0)=\lim_{\alpha\to 0+}I(\alpha).$$

为了找出 $I(\alpha)$，利用积分号下求导的方法。考虑$$\int_0^{+\infty}f_\alpha(x,\alpha)\,\mathrm{d}x=-\int_0^{+\infty}\mathrm{e}^{-\alpha x}\sin x\,\mathrm{d}x.$$对于任意 $\alpha_0>0$，由于 $|\mathrm{e}^{-\alpha x}\sin x|\leqslant\mathrm{e}^{-\alpha_0 x}$（$0\leqslant x<+\infty$，$\alpha_0\leqslant\alpha<+\infty$），且 $\displaystyle\int_0^{+\infty}\mathrm{e}^{-\alpha_0 x}\,\mathrm{d}x$ 收敛，由 Weierstrass 判别法，$\displaystyle\int_0^{+\infty}f_\alpha(x,\alpha)\,\mathrm{d}x$ 在 $[\alpha_0,+\infty)$ 上一致收敛，因此由定理 15.2.7 知$$I'(\alpha)=-\int_0^{+\infty}\mathrm{e}^{-\alpha x}\sin x\,\mathrm{d}x=\left.\left[\frac{\mathrm{e}^{-\alpha x}(\alpha\sin x+\cos x)}{1+\alpha^2}\right]\right|_0^{+\infty}=-\frac{1}{1+\alpha^2}.$$由 $\alpha_0$ 的任意性，上式在 $(0,+\infty)$ 上都成立，因此对上述积分得到$$I(\alpha)=-\arctan\alpha+C.$$

现在确定常数 $C$。由于在 $(0,+\infty)$ 上$$|I(\alpha)|=\left|\int_0^{+\infty}\mathrm{e}^{-\alpha x}\frac{\sin x}{x}\,\mathrm{d}x\right|\leqslant\int_0^{+\infty}\mathrm{e}^{-\alpha x}\,\mathrm{d}x=\frac{1}{\alpha},$$因此 $\displaystyle\lim_{\alpha\to+\infty}I(\alpha)=0$，所以 $C=\dfrac{\pi}{2}$，从而 $I(\alpha)=-\arctan\alpha+\dfrac{\pi}{2}$。于是$$\int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x=I(0)=\lim_{\alpha\to 0+}I(\alpha)=\lim_{\alpha\to 0+}\left(-\arctan\alpha+\frac{\pi}{2}\right)=\frac{\pi}{2}.$$

从这个结果可推出一个有趣的结论：$$\operatorname{sgn}(x)=\frac{2}{\pi}\int_0^{+\infty}\frac{\sin xt}{t}\,\mathrm{d}t.$$

**例 15.2.8 (含参积分的参数求导)** @328

计算 $\displaystyle I(x)=\int_0^{+\infty}\mathrm{e}^{-t^2}\cos 2xt\,\mathrm{d}t$。

**解** 记 $f(x,t)=\mathrm{e}^{-t^2}\cos 2xt$，则 $f_x(x,t)=-2t\mathrm{e}^{-t^2}\sin 2xt$。这时有$$|f_x(x,t)|=\left|-2t\mathrm{e}^{-t^2}\sin 2xt\right|\leqslant 2t\mathrm{e}^{-t^2},\qquad -\infty<x<+\infty,\ 0\leqslant t<+\infty.$$而反常积分 $\displaystyle\int_0^{+\infty}t\mathrm{e}^{-t^2}\,\mathrm{d}t$ 收敛，由 Weierstrass 判别法，$$\int_0^{+\infty}f_x(x,t)\,\mathrm{d}t=-2\int_0^{+\infty}t\mathrm{e}^{-t^2}\sin 2xt\,\mathrm{d}t$$关于 $x$ 在 $(-\infty,+\infty)$ 上一致收敛。应用积分号下求导定理，得到$$I'(x)=-2\int_0^{+\infty}t\mathrm{e}^{-t^2}\sin 2xt\,\mathrm{d}t=\left.\mathrm{e}^{-t^2}\sin 2xt\right|_0^{+\infty}-2x\int_0^{+\infty}\mathrm{e}^{-t^2}\cos 2xt\,\mathrm{d}t=-2xI(x).$$将这个式子写成$$\frac{I'(x)}{I(x)}=-2x,$$再对等式两边积分，得到 $I(x)=C\mathrm{e}^{-x^2}$。由于 $I(0)=\displaystyle\int_0^{+\infty}\mathrm{e}^{-t^2}\,\mathrm{d}t=\frac{\sqrt{\pi}}{2}$，因此 $C=\dfrac{\sqrt{\pi}}{2}$。于是$$I(x)=\frac{\sqrt{\pi}}{2}\mathrm{e}^{-x^2},\qquad -\infty<x<+\infty.$$

**例 15.2.9 (余弦差积分的计算)** @329

计算$$I=\int_0^{+\infty}\frac{\cos ax-\cos bx}{x^2}\,\mathrm{d}x,\qquad b>a>0.$$

**解** 利用积分次序交换的方法。由于$$\frac{\cos ax-\cos bx}{x}=\int_a^b\sin xy\,\mathrm{d}y,$$所以$$I=\int_0^{+\infty}\mathrm{d}x\int_a^b\frac{\sin xy}{x}\,\mathrm{d}y.$$由例 15.2.4 知含参变量反常积分 $\displaystyle\int_0^{+\infty}\frac{\sin xy}{x}\,\mathrm{d}x$ 在 $[a,b]$ 上一致收敛，并注意到 $\displaystyle\int_0^{+\infty}\frac{\sin xy}{x}\,\mathrm{d}x=\frac{\pi}{2}\ (y>0)$，就得到$$I=\int_0^{+\infty}\mathrm{d}x\int_a^b\frac{\sin xy}{x}\,\mathrm{d}y=\int_a^b\mathrm{d}y\int_0^{+\infty}\frac{\sin xy}{x}\,\mathrm{d}x=\int_a^b\frac{\pi}{2}\,\mathrm{d}y=\frac{\pi}{2}(b-a).$$

#### 习题（p330–331）

**习题 1** @330

证明下列含参变量反常积分在指定区间上一致收敛：

(1) $\displaystyle\int_0^{+\infty}\frac{\cos xy}{x^2+y^2}\,\mathrm{d}x,\ y\geqslant a>0$；

(2) $\displaystyle\int_0^{+\infty}\frac{\sin 2x}{x+\alpha}\mathrm{e}^{-\alpha x}\,\mathrm{d}x,\ 0\leqslant\alpha\leqslant\alpha_0$；

(3) $\displaystyle\int_0^{+\infty}x\sin x^4\cos\alpha x\,\mathrm{d}x,\ a\leqslant\alpha\leqslant b$。

**习题 2** @330

说明下列含参变量反常积分在指定区间上非一致收敛：

(1) $\displaystyle\int_0^{+\infty}\frac{x\sin\alpha x}{\alpha(1+x^2)}\,\mathrm{d}x,\ 0<\alpha<+\infty$；

(2) $\displaystyle\int_0^1\frac{1}{x^\alpha}\sin\frac{1}{x}\,\mathrm{d}x,\ 0<\alpha<2$。

**习题 3** @330

设 $f(t)$ 在 $t>0$ 上连续，反常积分 $\displaystyle\int_0^{+\infty}t^\lambda f(t)\,\mathrm{d}t$ 当 $\lambda=a$ 与 $\lambda=b$ 时都收敛，证明 $\displaystyle\int_0^{+\infty}t^\lambda f(t)\,\mathrm{d}t$ 关于 $\lambda$ 在 $[a,b]$ 上一致收敛。

**习题 4** @330

讨论下列含参变量反常积分的一致收敛性：

(1) $\displaystyle\int_0^{+\infty}\frac{\cos xy}{\sqrt{x}}\,\mathrm{d}x$，在 $y\geqslant y_0>0$；

(2) $\displaystyle\int_{-\infty}^{+\infty}\mathrm{e}^{-(x-\alpha)^2}\,\mathrm{d}x$，在 (i) $a<\alpha<b$；(ii) $-\infty<\alpha<+\infty$；

(3) $\displaystyle\int_0^{+\infty}x^{p-1}\ln^2 x\,\mathrm{d}x$，在 (i) $p\geqslant p_0>0$；(ii) $p>0$；

(4) $\displaystyle\int_0^{+\infty}\mathrm{e}^{-\alpha x}\sin x\,\mathrm{d}x$，在 (i) $\alpha\geqslant\alpha_0>0$；(ii) $\alpha>0$。

**习题 5** @330

证明：函数 $\displaystyle F(\alpha)=\int_1^{+\infty}\frac{\cos x}{x^\alpha}\,\mathrm{d}x$ 在 $(0,+\infty)$ 上连续。

**习题 6** @330

确定函数 $\displaystyle F(y)=\int_0^{\pi}\frac{\sin x}{x^y(\pi-x)^{2-y}}\,\mathrm{d}x$ 的连续范围。

**习题 7** @331

设 $\displaystyle\int_0^{+\infty}f(x)\,\mathrm{d}x$ 存在。证明：$f(x)$ 的 Laplace 变换 $\displaystyle F(s)=\int_0^{+\infty}\mathrm{e}^{-sx}f(x)\,\mathrm{d}x$ 在 $[0,+\infty)$ 上连续。

**习题 8** @331

证明：函数 $\displaystyle I(t)=\int_0^{+\infty}\frac{\cos x}{1+(x+t)^2}\,\mathrm{d}x$ 在 $(-\infty,+\infty)$ 上可微。

**习题 9** @331

利用 $\dfrac{\mathrm{e}^{-ax}-\mathrm{e}^{-bx}}{x}=\displaystyle\int_a^b\mathrm{e}^{-xy}\,\mathrm{d}y$，计算$$\int_0^{+\infty}\frac{\mathrm{e}^{-ax}-\mathrm{e}^{-bx}}{x}\,\mathrm{d}x\qquad(b>a>0).$$

**习题 10** @331

利用 $\dfrac{\sin bx-\sin ax}{x}=\displaystyle\int_a^b\cos xy\,\mathrm{d}y$，计算$$\int_0^{+\infty}\mathrm{e}^{-px}\frac{\sin bx-\sin ax}{x}\,\mathrm{d}x\qquad(p>0,\ b>a>0).$$

**习题 11** @331

利用 $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{a+x^2}=\frac{\pi}{2\sqrt{a}}\ (a>0)$，计算$$I_n=\int_0^{+\infty}\frac{\mathrm{d}x}{(a+x^2)^{n+1}}\qquad(n\ \text{为正整数}).$$

**习题 12** @331

计算$$g(\alpha)=\int_1^{+\infty}\frac{\arctan\alpha x}{x^2\sqrt{x^2-1}}\,\mathrm{d}x.$$

**习题 13** @331

设 $f(x)$ 在 $[0,+\infty)$ 上连续，且 $\displaystyle\lim_{x\to+\infty}f(x)=0$，证明$$\int_0^{+\infty}\frac{f(ax)-f(bx)}{x}\,\mathrm{d}x=f(0)\ln\frac{b}{a}\qquad(a,b>0).$$

**习题 14** @331

(1) 利用 $\displaystyle\int_0^{+\infty}\mathrm{e}^{-y^2}\,\mathrm{d}y=\frac{\sqrt{\pi}}{2}$ 推出$$L(c)=\int_0^{+\infty}\mathrm{e}^{-x^2-\frac{c^2}{x^2}}\,\mathrm{d}x=\frac{\sqrt{\pi}}{2}\mathrm{e}^{-2c}\qquad(c>0);$$

(2) 利用积分号下求导的方法引出 $\dfrac{\mathrm{d}L}{\mathrm{d}c}=-2L$，以此推出与 (1) 同样的结果，并计算$$\int_0^{+\infty}\mathrm{e}^{-a^2y^2-\frac{b^2}{y^2}}\,\mathrm{d}y\qquad(a>0,\ b>0).$$

**习题 15** @331

利用 $\displaystyle\int_0^{+\infty}\mathrm{e}^{-t(\alpha^2+x^2)}\,\mathrm{d}t=\frac{1}{\alpha^2+x^2}$，计算$$J=\int_0^{+\infty}\frac{\cos\beta x}{\alpha^2+x^2}\,\mathrm{d}x\qquad(\alpha>0).$$

### 15.3 Euler 积分（p330–341）

**定义 (Beta 函数)** @330

形如$$\mathrm{B}(p,q)=\int_0^1 x^{p-1}(1-x)^{q-1}\,\mathrm{d}x$$的含参变量积分称为 **Beta 函数**，或**第一类 Euler 积分**。

先看它的定义域。将 Beta 函数写成$$\mathrm{B}(p,q)=\int_0^{\frac{1}{2}}x^{p-1}(1-x)^{q-1}\,\mathrm{d}x+\int_{\frac{1}{2}}^1 x^{p-1}(1-x)^{q-1}\,\mathrm{d}x,$$当 $x\to 0$ 时，$x^{p-1}(1-x)^{q-1}\sim x^{p-1}$，所以只有当 $p>0$ 时右边第一个反常积分收敛。而当 $x\to 1$ 时，$x^{p-1}(1-x)^{q-1}\sim(1-x)^{q-1}$，所以只有当 $q>0$ 时右边第二个反常积分收敛。这说明了 $\int_0^1 x^{p-1}(1-x)^{q-1}\,\mathrm{d}x$ 对于每对 $(p,q)\in(0,+\infty)\times(0,+\infty)$ 收敛，即 Beta 函数 $\mathrm{B}(p,q)$ 的定义域为 $(0,+\infty)\times(0,+\infty)$。

**命题 (Beta 函数的连续性)** @331

$\mathrm{B}(p,q)$ 在 $(0,+\infty)\times(0,+\infty)$ 上连续。

**命题 (Beta 函数的对称性)** @331

$$\mathrm{B}(p,q)=\mathrm{B}(q,p),\qquad p>0,\ q>0.$$

**命题 (Beta 函数的递推公式)** @331

$$\mathrm{B}(p,q)=\frac{q-1}{p+q-1}\mathrm{B}(p,q-1),\qquad p>0,\ q>1.$$

由 $\mathrm{B}(p,q)$ 的对称性并结合递推公式可得到，当 $p>1,\ q>1$ 时成立$$\mathrm{B}(p,q)=\frac{(p-1)(q-1)}{(p+q-1)(p+q-2)}\mathrm{B}(p-1,q-1).$$

**命题 (Beta 函数的其他表示)** @331

(1) 作变量代换 $x=\cos^2\varphi$，得到$$\mathrm{B}(p,q)=2\int_0^{\frac{\pi}{2}}\cos^{2p-1}\varphi\sin^{2q-1}\varphi\,\mathrm{d}\varphi.$$据此可以得到$$\mathrm{B}\left(\frac{1}{2},\frac{1}{2}\right)=\pi.$$

(2) 作变量代换 $x=\dfrac{1}{1+t}$，得到$$\mathrm{B}(p,q)=\int_0^{+\infty}\frac{t^{q-1}}{(1+t)^{p+q}}\,\mathrm{d}t=\int_0^1\frac{t^{q-1}}{(1+t)^{p+q}}\,\mathrm{d}t+\int_1^{+\infty}\frac{t^{q-1}}{(1+t)^{p+q}}\,\mathrm{d}t.$$在最后一个积分中再作变量代换 $t=\dfrac{1}{u}$，得到$$\int_1^{+\infty}\frac{t^{q-1}}{(1+t)^{p+q}}\,\mathrm{d}t=\int_0^1\frac{u^{p-1}}{(1+u)^{p+q}}\,\mathrm{d}u,$$于是$$\mathrm{B}(p,q)=\int_0^1\frac{t^{p-1}+t^{q-1}}{(1+t)^{p+q}}\,\mathrm{d}t\ (=\mathrm{B}(q,p)).$$

**定义 (Gamma 函数)** @332

形如$$\Gamma(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\,\mathrm{d}x$$的含参变量积分称为 **Gamma 函数**，或**第二类 Euler 积分**。

先看它的定义域。将 Gamma 函数写成$$\Gamma(s)=\int_0^1 x^{s-1}\mathrm{e}^{-x}\,\mathrm{d}x+\int_1^{+\infty}x^{s-1}\mathrm{e}^{-x}\,\mathrm{d}x,$$由反常积分的收敛判别法，当 $s\leqslant 0$ 时，右边第一个反常积分发散，而当 $s>0$ 时，两个反常积分都收敛，因此 Gamma 函数 $\Gamma(s)$ 的定义域为 $(0,+\infty)$。

**命题 (Gamma 函数的连续性与可导性)** @332

$\Gamma(s)$ 在 $(0,+\infty)$ 上连续且可导，且$$\Gamma'(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\ln x\,\mathrm{d}x,\qquad s>0.$$

事实上，仿照以上的方法还可得到 $\Gamma(s)$ 在 $(0,+\infty)$ 上任意阶可导，且成立$$\Gamma^{(n)}(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}(\ln x)^n\,\mathrm{d}x,\qquad s>0.$$

**命题 (Gamma 函数的递推公式)** @332

$$\Gamma(s+1)=s\Gamma(s),\qquad s>0.$$

**命题 (Gamma 函数与阶乘)** @333

特别地，当 $s=n$ 为正整数时，$$\Gamma(n+1)=n\Gamma(n)=n(n-1)\Gamma(n-1)=\cdots=n!\,\Gamma(1),$$而 $\Gamma(1)=\displaystyle\int_0^{+\infty}\mathrm{e}^{-x}\,\mathrm{d}x=1$，所以$$\Gamma(n+1)=n!.$$因而 Gamma 函数可以说**是阶乘的推广**。

由于 $\Gamma(s)=\dfrac{\Gamma(s+1)}{s}$ 以及 $\Gamma(1)=1$，所以$$\lim_{s\to 0^+}\Gamma(s)=+\infty.$$

**命题 (Gamma 函数的其他表示)** @333

(1) 在 $\Gamma(s)$ 的表示式中作变量代换 $x=t^2$，那么$$\Gamma(s)=2\int_0^{+\infty}t^{2s-1}\mathrm{e}^{-t^2}\,\mathrm{d}t.$$据此可知$$\Gamma\left(\frac{1}{2}\right)=2\int_0^{+\infty}\mathrm{e}^{-t^2}\,\mathrm{d}t=\sqrt{\pi}.$$

(2) 作变量代换 $x=\alpha t\ (\alpha>0)$ 可得$$\Gamma(s)=\alpha^s\int_0^{+\infty}t^{s-1}\mathrm{e}^{-\alpha t}\,\mathrm{d}t.$$

**命题 (Gamma 函数定义域的延拓)** @333

由于等式$$\Gamma(s)=\frac{\Gamma(s+1)}{s}$$的右边在 $(-1,0)$ 上有意义，则可以应用上式来定义左边函数 $\Gamma(s)$ 在 $(-1,0)$ 上的值。用同样的方法，再利用 $\Gamma(s)$ 已在 $(-1,0)$ 上定义的值，定义 $\Gamma(s)$ 在 $(-2,-1)$ 上的值。如此继续下去，就可以把 $\Gamma(s)$ 的定义域延拓到$$(-\infty,+\infty)\setminus\{0,-1,-2,-3,\cdots\}$$上去。$\Gamma(s)$ 的图像如图 15.3.1 所示。易证明 $\lim_{s\to-\infty}\Gamma(s)=+\infty$（留作习题）。

**例 15.3.1 (伽马函数计算积分)** @334

计算 $\displaystyle I=\int_0^{+\infty}x^{2n}\mathrm{e}^{-x^2}\,\mathrm{d}x$。

**解** 利用表示式 $\Gamma(s)=2\displaystyle\int_0^{+\infty}t^{2s-1}\mathrm{e}^{-t^2}\,\mathrm{d}t$ 和递推公式，即有$$I=\frac{1}{2}\Gamma\left(n+\frac{1}{2}\right)=\frac{1}{2}\Gamma\left(\frac{2n-1}{2}+1\right)=\frac{2n-1}{2^2}\Gamma\left(n-1+\frac{1}{2}\right),$$反复利用递推公式即得到$$I=\frac{(2n-1)!!}{2^{n+1}}\Gamma\left(\frac{1}{2}\right)=\frac{(2n-1)!!}{2^{n+1}}\sqrt{\pi}.$$

**定理 15.3.1 (Beta 函数与 Gamma 函数的关系)** @334

Beta 函数与 Gamma 函数之间具有如下关系：$$\mathrm{B}(p,q)=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)},\qquad p>0,\ q>0.$$

**例 15.3.2 (贝塔函数计算积分)** @334

计算 $\displaystyle I=\int_0^{\frac{\pi}{2}}\sin^6 x\cos^4 x\,\mathrm{d}x$。

**解** 利用 Beta 函数的性质及 Gamma 函数的递推公式得$$I=\int_0^{\frac{\pi}{2}}\sin^6 x\cos^4 x\,\mathrm{d}x=\frac{1}{2}\mathrm{B}\left(\frac{5}{2},\frac{7}{2}\right)=\frac{1}{2}\frac{\Gamma\left(\frac{5}{2}\right)\Gamma\left(\frac{7}{2}\right)}{\Gamma(6)}$$$$=\frac{1}{2\cdot 5!}\left(\frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi}\right)\left(\frac{5}{2}\cdot\frac{3}{2}\cdot\frac{1}{2}\sqrt{\pi}\right)=\frac{3\pi}{512}.$$

**例 15.3.3 (变量代换后用贝塔函数)** @334

计算 $\displaystyle I=\int_0^1 x^8\sqrt{1-x^3}\,\mathrm{d}x$。

**解** 作变量代换 $x^3=t$，得$$I=\int_0^1 x^8\sqrt{1-x^3}\,\mathrm{d}x=\frac{1}{3}\int_0^1 t^2\sqrt{1-t}\,\mathrm{d}t=\frac{1}{3}\mathrm{B}\left(3,\frac{3}{2}\right)$$$$=\frac{1}{3}\cdot\frac{\Gamma(3)\Gamma\left(\frac{3}{2}\right)}{\Gamma\left(\frac{9}{2}\right)}=\frac{2!\,\Gamma\left(\frac{3}{2}\right)}{3\cdot\frac{7}{2}\cdot\frac{5}{2}\cdot\frac{3}{2}\cdot\Gamma\left(\frac{3}{2}\right)}=\frac{16}{315}.$$

**例 15.3.4 (用伽马函数表示球体积)** @335

设 $\alpha>-1$，计算 $\displaystyle\int_0^{\frac{\pi}{2}}\sin^\alpha x\,\mathrm{d}x$ 与 $\displaystyle\int_0^{\frac{\pi}{2}}\cos^\alpha x\,\mathrm{d}x$，并用 Gamma 函数表示 $n$ 维球体 $B_n=\left\{(x_1,x_2,\cdots,x_n)\mid x_1^2+x_2^2+\cdots+x_n^2\leqslant R^2\right\}$ 的体积 $V_n$。

**解** 作变量代换 $x=\dfrac{\pi}{2}-t$，可知 $\displaystyle\int_0^{\frac{\pi}{2}}\sin^\alpha x\,\mathrm{d}x=\int_0^{\frac{\pi}{2}}\cos^\alpha x\,\mathrm{d}x$。利用 Beta 函数的性质得$$\int_0^{\frac{\pi}{2}}\sin^\alpha x\,\mathrm{d}x=\int_0^{\frac{\pi}{2}}\cos^\alpha x\,\mathrm{d}x=\frac{1}{2}\mathrm{B}\left(\frac{\alpha+1}{2},\frac{1}{2}\right)$$$$=\frac{1}{2}\cdot\frac{\Gamma\left(\frac{\alpha+1}{2}\right)\Gamma\left(\frac{1}{2}\right)}{\Gamma\left(\frac{\alpha+2}{2}\right)}=\frac{\sqrt{\pi}}{2}\cdot\frac{\Gamma\left(\frac{\alpha+1}{2}\right)}{\Gamma\left(\frac{\alpha+2}{2}\right)}.$$

在例 13.3.11 中，我们计算了 $n$ 维球体的体积，得到$$V_n=\left(\int_0^R r^{n-1}\,\mathrm{d}r\right)\left(\int_0^\pi\sin^{n-2}\varphi_1\,\mathrm{d}\varphi_1\right)\cdots\left(\int_0^\pi\sin^2\varphi_{n-3}\,\mathrm{d}\varphi_{n-3}\right)\left(\int_0^\pi\sin\varphi_{n-2}\,\mathrm{d}\varphi_{n-2}\right)\left(\int_0^{2\pi}\mathrm{d}\varphi_{n-1}\right).$$再利用以上的计算结果，得到$$V_n=\frac{2\pi R^n}{n}\left(\int_0^{\frac{\pi}{2}}\sin^{n-2}\varphi_1\,\mathrm{d}\varphi_1\right)\cdots\left(\int_0^{\frac{\pi}{2}}\sin\varphi_{n-2}\,\mathrm{d}\varphi_{n-2}\right)$$$$=\frac{2\pi R^n}{n}\left(\sqrt{\pi}\frac{\Gamma\left(\frac{n-1}{2}\right)}{\Gamma\left(\frac{n}{2}\right)}\right)\cdots\left(\sqrt{\pi}\frac{\Gamma\left(\frac{3}{2}\right)}{\Gamma\left(\frac{4}{2}\right)}\right)\left(\sqrt{\pi}\frac{\Gamma\left(\frac{2}{2}\right)}{\Gamma\left(\frac{3}{2}\right)}\right)$$$$=\frac{2\pi R^n(\sqrt{\pi})^{n-2}}{n}\cdot\frac{\Gamma(1)}{\Gamma\left(\frac{n}{2}\right)}=\frac{\pi^{\frac{n}{2}}}{\frac{n}{2}\Gamma\left(\frac{n}{2}\right)}R^n=\frac{\pi^{\frac{n}{2}}}{\Gamma\left(\frac{n}{2}+1\right)}R^n.$$

这是 $n$ 维球体体积的一种常用表示。

**定理 15.3.2 (Legendre 公式)** @335

$$\Gamma(s)\Gamma\left(s+\frac{1}{2}\right)=\frac{\sqrt{\pi}}{2^{2s-1}}\Gamma(2s),\qquad s>0.$$

**定理 15.3.3 (余元公式)** @336

$$\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin\pi s},\qquad 0<s<1.$$

在证明这个定理之前，我们先给出一个一般性的结果。

**引理 15.3.1 (积分与极限交换)** @336

设连续可积函数序列 $\{u_n(x)\}$ 在区间 $[a,b)$ 上收敛于 $u(x)$，函数 $\varphi(x)$ 在 $[a,b)$ 上可积（即 $\displaystyle\int_a^b\varphi(x)\,\mathrm{d}x$ 收敛）。进一步设

(1) $0\leqslant u_n(x)\leqslant\varphi(x)$，$a\leqslant x<b$，$n=1,2,\cdots$；

(2) 对于任意 $\varepsilon>0$，$\{u_n(x)\}$ 在 $[a,b-\varepsilon]$ 上一致收敛，

那么$$\lim_{n\to\infty}\int_a^b u_n(x)\,\mathrm{d}x=\int_a^b u(x)\,\mathrm{d}x,$$即极限运算与积分运算可交换。

**注 (引理 15.3.1 的推广)** @337

在这个引理中，把 $[a,b)$ 换为 $(a,b]$ 或 $(a,b)$ 时，相应的结论也成立。

**引理 15.3.2 (正弦函数的倒数展开)** @337

对于 $x\in(0,1)$，成立$$\frac{\pi}{\sin\pi x}=\frac{1}{x}+\sum_{n=1}^{\infty}(-1)^n\left(\frac{1}{x+n}+\frac{1}{x-n}\right).$$

**定理 15.3.4 (Stirling 公式)** @338

Gamma 函数有如下的渐近估计：$$\Gamma(s+1)=\sqrt{2\pi s}\left(\frac{s}{\mathrm{e}}\right)^s\mathrm{e}^{\frac{\theta}{12s}},\qquad s>0,$$这里 $0<\theta<1$。特别地，当 $s=n$ 为正整数时，$$n!=\sqrt{2\pi n}\left(\frac{n}{\mathrm{e}}\right)^n\mathrm{e}^{\frac{\theta}{12n}}.$$

这个定理的证明比较复杂，在此从略。

**例 15.3.5 (贝塔函数计算反常积分)** @338

计算 $\displaystyle I=\int_0^{+\infty}\frac{\sqrt[4]{x}}{(1+x)^2}\,\mathrm{d}x$。

**解**$$I=\int_0^{+\infty}\frac{\sqrt[4]{x}}{(1+x)^2}\,\mathrm{d}x=\int_0^{+\infty}\frac{x^{\frac{5}{4}-1}}{(1+x)^{\frac{5}{4}+\frac{3}{4}}}\,\mathrm{d}x=\mathrm{B}\left(\frac{3}{4},\frac{5}{4}\right)$$$$=\frac{\Gamma\left(\frac{3}{4}\right)\Gamma\left(\frac{5}{4}\right)}{\Gamma(2)}=\frac{\frac{1}{4}\Gamma\left(\frac{1}{4}\right)\Gamma\left(\frac{3}{4}\right)}{1!}=\frac{1}{4}\cdot\frac{\pi}{\sin\frac{\pi}{4}}=\frac{\sqrt{2}\pi}{4}.$$

**例 15.3.6 (极坐标曲线围成面积)** @339

计算曲线 $r^4=\sin^3\theta\cos\theta$ 所围图形的面积 $A$。

**解** 显然，曲线所围图形在第一象限部分的面积的两倍就是所要求的面积（见图 15.3.2）。根据定积分中计算面积的公式得$$A=2\cdot\frac{1}{2}\int_0^{\frac{\pi}{2}}\sin^{\frac{3}{2}}\theta\cos^{\frac{1}{2}}\theta\,\mathrm{d}\theta=\frac{1}{2}\mathrm{B}\left(\frac{3}{4},\frac{5}{4}\right)$$$$=\frac{\Gamma\left(\frac{3}{4}\right)\Gamma\left(\frac{5}{4}\right)}{2\Gamma(2)}=\frac{1}{8}\Gamma\left(\frac{3}{4}\right)\Gamma\left(\frac{1}{4}\right)=\frac{\sqrt{2}\pi}{8}.$$

**例 15.3.7 (确定反常重积分收敛参数)** @339

设区域 $D=\{(x,y)\mid x\geqslant 0,\ y\geqslant 0\}$。确定正数 $\alpha,\beta$，使得反常重积分$$I=\iint_D\frac{\mathrm{d}x\,\mathrm{d}y}{1+x^\alpha+y^\beta}$$收敛，并在收敛时计算 $I$ 的值。

**解** 如果一个非负函数的反常重积分经过变量代换或化为累次积分后收敛，则它本身一定收敛，所以我们采用间接的方法，作变量代换 $x=u^{\frac{2}{\alpha}},\ y=v^{\frac{2}{\beta}}$ 得到$$I=\frac{4}{\alpha\beta}\iint_{D'}\frac{u^{\frac{2}{\alpha}-1}v^{\frac{2}{\beta}-1}}{1+u^2+v^2}\,\mathrm{d}u\,\mathrm{d}v,$$其中 $D'=\{(u,v)\mid u\geqslant 0,\ v\geqslant 0\}$。再利用极坐标变换 $u=r\cos\theta,\ v=r\sin\theta$，得到$$I=\frac{4}{\alpha\beta}\iint_{\substack{0\leqslant\theta\leqslant\frac{\pi}{2}\\ 0\leqslant r<+\infty}}\frac{r^{\frac{2}{\alpha}+\frac{2}{\beta}-1}}{1+r^2}\cos^{\frac{2}{\alpha}-1}\theta\sin^{\frac{2}{\beta}-1}\theta\,\mathrm{d}r\,\mathrm{d}\theta=\frac{4}{\alpha\beta}\int_0^{\frac{\pi}{2}}\cos^{\frac{2}{\alpha}-1}\theta\sin^{\frac{2}{\beta}-1}\theta\,\mathrm{d}\theta\int_0^{+\infty}\frac{r^{\frac{2}{\alpha}+\frac{2}{\beta}-1}}{1+r^2}\,\mathrm{d}r.$$

关于等式右端的第一个积分，有$$\int_0^{\frac{\pi}{2}}\cos^{\frac{2}{\alpha}-1}\theta\sin^{\frac{2}{\beta}-1}\theta\,\mathrm{d}\theta=\frac{1}{2}\mathrm{B}\left(\frac{1}{\alpha},\frac{1}{\beta}\right).$$

在等式右端的第二个积分中作变量代换 $r^2=t$，得到$$\int_0^{+\infty}\frac{r^{\frac{2}{\alpha}+\frac{2}{\beta}-1}}{1+r^2}\,\mathrm{d}r=\frac{1}{2}\int_0^{+\infty}\frac{t^{\frac{1}{\alpha}+\frac{1}{\beta}-1}}{1+t}\,\mathrm{d}t,$$它仅在 $0<\dfrac{1}{\alpha}+\dfrac{1}{\beta}<1$ 时收敛，且等于 $\dfrac{1}{2}\mathrm{B}\left(\dfrac{1}{\alpha}+\dfrac{1}{\beta},1-\left(\dfrac{1}{\alpha}+\dfrac{1}{\beta}\right)\right)$。

于是当正数 $\alpha,\beta$ 满足 $\dfrac{1}{\alpha}+\dfrac{1}{\beta}<1$ 时，反常重积分$$I=\iint_D\frac{\mathrm{d}x\,\mathrm{d}y}{1+x^\alpha+y^\beta}$$收敛，且$$I=\frac{1}{\alpha\beta}\mathrm{B}\left(\frac{1}{\alpha},\frac{1}{\beta}\right)\mathrm{B}\left(\frac{1}{\alpha}+\frac{1}{\beta},1-\left(\frac{1}{\alpha}+\frac{1}{\beta}\right)\right)=\frac{1}{\alpha\beta}\Gamma\left(\frac{1}{\alpha}\right)\Gamma\left(\frac{1}{\beta}\right)\Gamma\left(1-\left(\frac{1}{\alpha}+\frac{1}{\beta}\right)\right).$$

#### 习题（p340–341）

**习题 1** @340

计算下列积分：

(1) $\displaystyle\int_0^1\sqrt{x-x^2}\,\mathrm{d}x$；

(2) $\displaystyle\int_0^{\pi}\frac{\mathrm{d}x}{\sqrt{3-\cos x}}$；

(3) $\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt[n]{1-x^n}}\quad(n>1)$；

(4) $\displaystyle\int_0^{+\infty}\frac{x^{m-1}}{1+x^n}\,\mathrm{d}x\quad(n>m>0)$；

(5) $\displaystyle\int_0^{+\infty}\frac{\sqrt[4]{x}}{(1+x)^2}\,\mathrm{d}x$；

(6) $\displaystyle\int_0^{\frac{\pi}{2}}\sin^7 x\cos^{\frac{1}{2}}x\,\mathrm{d}x$；

(7) $\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\,\mathrm{d}x\quad(m,n>0)$；

(8) $\displaystyle\int_0^1 x^{p-1}(1-x^n)^{q-1}\,\mathrm{d}x\quad(p,q,n>0)$。

**习题 2** @340

证明 $\displaystyle\int_0^{+\infty}\mathrm{e}^{-x^n}\,\mathrm{d}x=\frac{1}{n}\Gamma\left(\frac{1}{n}\right)$（$n$ 为正整数），并推出 $\displaystyle\lim_{n\to\infty}\int_0^{+\infty}\mathrm{e}^{-x^n}\,\mathrm{d}x=1$。

**习题 3** @340

证明：$\Gamma(s)$ 在 $s>0$ 上可导，且$$\Gamma'(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}\ln x\,\mathrm{d}x.$$进一步证明$$\Gamma^{(n)}(s)=\int_0^{+\infty}x^{s-1}\mathrm{e}^{-x}(\ln x)^n\,\mathrm{d}x\qquad(n\geqslant 1).$$

**习题 4** @340

证明 $\displaystyle\lim_{s\to 0+}\Gamma(s)=+\infty$。

**习题 5** @340

计算 $\displaystyle\int_0^1\ln\Gamma(x)\,\mathrm{d}x$。

**习题 6** @340

设 $\Omega=\{(x,y,z)\mid x^2+y^2+z^2\leqslant 1\}$。确定正数 $p$，使得反常重积分$$I=\iiint_\Omega\frac{\mathrm{d}x\mathrm{d}y\mathrm{d}z}{(1-x^2-y^2-z^2)^p}$$收敛，并在收敛时，计算 $I$ 的值。

**习题 7** @340

设 $\Omega=\{(x,y,z)\mid x\geqslant 0,\ y\geqslant 0,\ z\geqslant 0\}$。确定正数 $\alpha,\beta,\gamma$，使得反常重积分$$I=\iiint_\Omega\frac{\mathrm{d}x\mathrm{d}y\mathrm{d}z}{1+x^\alpha+y^\beta+z^\gamma}$$收敛，并在收敛时，计算 $I$ 的值。

**习题 8** @340

计算$$I=\iint_D x^{m-1}y^{n-1}(1-x-y)^{p-1}\,\mathrm{d}x\mathrm{d}y,$$其中 $D$ 是由三条直线 $x=0$，$y=0$ 及 $x+y=1$ 所围成的闭区域，$m,n,p$ 均为大于 $0$ 的正数。

**习题 9** @340

证明$$\int_0^{\frac{\pi}{2}}\tan^\alpha x\,\mathrm{d}x=\frac{\pi}{2\cos\frac{\alpha\pi}{2}}\qquad(|\alpha|<1).$$

**习题 10** @340

设 $0<\alpha<2$，$0<k<1$，证明：$$\int_0^{\pi}\left(\frac{\sin\varphi}{1+\cos\varphi}\right)^{\alpha-1}\frac{\mathrm{d}\varphi}{1+k\cos\varphi}=\frac{1}{1+k}\left(\sqrt{\frac{1+k}{1-k}}\right)^{\alpha}\frac{\pi}{\sin\frac{\alpha}{2}\pi}.$$

**习题 11** @341

设 $0\leqslant h<1$，正整数 $n\geqslant 3$，证明$$\int_0^h(1-t^2)^{\frac{n-3}{2}}\,\mathrm{d}t\geqslant\frac{\sqrt{\pi}}{2}\frac{\Gamma\left(\frac{n-1}{2}\right)}{\Gamma\left(\frac{n}{2}\right)}h.$$

## 第16章 Fourier 级数

### 16.1 函数的 Fourier 级数展开（p342–348）

Taylor 展开要求函数有足够高阶的导数，且只在展开点附近与函数吻合，只有局部性质。为了找到对函数要求更宽、在整个区间上都与函数吻合的展开方法，考察用三角函数的线性组合表示一般函数。

**定义 (三角级数)** @342

形如$$\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos nx+b_n\sin nx\right)$$的函数项级数称为**三角级数**，其中 $a_0,a_n$ 和 $b_n\ (n=1,2,\cdots)$ 为常数。

**命题 (三角函数系的正交性)** @343

函数族$$\{1,\ \sin x,\ \cos x,\ \sin 2x,\ \cos 2x,\ \cdots,\ \sin nx,\ \cos nx,\ \cdots\}$$是任意一个长度为 $2\pi$ 的区间上的正交函数列，即$$\int_{-\pi}^{\pi}\cos mx\cos nx\,\mathrm{d}x=\int_{-\pi}^{\pi}\sin mx\sin nx\,\mathrm{d}x=\pi\cdot\delta_{m,n},\qquad m,n\in\mathbf{N}^{+},$$$$\int_{-\pi}^{\pi}\cos mx\cdot\sin nx\,\mathrm{d}x=0,\qquad m=0,1,2,\cdots,\ n\in\mathbf{N}^{+},$$$$\int_{-\pi}^{\pi}1\cdot\cos mx\,\mathrm{d}x=2\pi\cdot\delta_{m,0},\qquad m=0,1,2,\cdots,$$其中$$\delta_{m,n}=\begin{cases}1, & m=n;\\ 0, & m\neq n.\end{cases}$$

**命题 (Euler–Fourier 公式)** @343

设 $f(x)$ 在 $[-\pi,\pi]$ 上可积或绝对可积，并已按 $2\pi$ 为周期延拓到 $(-\infty,+\infty)$。若$$f(x)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos nx+b_n\sin nx\right),$$且右端三角级数可以逐项积分，则$$a_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\cos nx\,\mathrm{d}x,\qquad n=0,1,2,\cdots,$$$$b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin nx\,\mathrm{d}x,\qquad n=1,2,\cdots. \tag{16.1}$$

常数项写成 $\dfrac{a_0}{2}$ 而不是 $a_0$，是为了使 $a_n\ (n=0,1,2,\cdots)$ 有上述统一的表达式。

**定义 (Fourier 系数与 Fourier 级数)** @344

设周期为 $2\pi$ 的函数 $f(x)$ 在 $[-\pi,\pi]$ 上可积或绝对可积，由 Euler–Fourier 公式求出 $a_n,b_n$，并记$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos nx+b_n\sin nx\right),$$则右端的三角级数称为 $f(x)$ 的 **Fourier 级数**，相应的 $a_n$ 和 $b_n$ 称为 $f(x)$ 的 **Fourier 系数**。由于目前不知道右端三角级数是否收敛、即使收敛也不知道是否收敛到 $f(x)$ 本身，所以在 $f(x)$ 与它的 Fourier 级数之间不能用等号而只能用“$\sim$”。

**例 16.1.1 (分段函数的傅里叶级数)** @344

求$$f(x)=\begin{cases}1, & x\in[-\pi,0),\\ 0, & x\in[0,\pi)\end{cases}$$的 Fourier 级数。

**解** 先计算 $f(x)$ 的 Fourier 系数。$$a_0=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\,\mathrm{d}x=1,$$对 $n=1,2,\cdots$，$$a_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\cos nx\,\mathrm{d}x=\frac{1}{\pi}\int_{-\pi}^{0}\cos nx\,\mathrm{d}x=\frac{1}{n\pi}\sin nx\Big|_{-\pi}^{0}=0,$$$$b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin nx\,\mathrm{d}x=\frac{1}{\pi}\int_{-\pi}^{0}\sin nx\,\mathrm{d}x=-\frac{1}{n\pi}\cos nx\Big|_{-\pi}^{0}=\frac{(-1)^n-1}{n\pi},$$于是得到 $f(x)$ 的 Fourier 级数$$f(x)\sim\frac{1}{2}+\frac{1}{\pi}\sum_{n=1}^{\infty}\frac{(-1)^n-1}{n}\sin nx=\frac{1}{2}-\frac{2}{\pi}\left(\sin x+\frac{\sin 3x}{3}+\frac{\sin 5x}{5}+\cdots+\frac{\sin(2k+1)x}{2k+1}+\cdots\right).$$

$f(x)$ 的图形在电工学中称为**方波**（见图 16.1.1(a)），上式表明它可以由一系列的正弦波叠加得到。但显然，当 $x=0$ 和 $\pm\pi$ 时，右端级数的和为 $\dfrac{1}{2}$，不等于 $f(x)$ 的值。

**注 (Fourier 级数的部分和)** @345

图 16.1.1(b) 给出了在 $[-\pi,\pi]$ 上 $f(x)$ 的 Fourier 级数前若干项之和的逼近情况，图中 $S_m$ 表示$$S_m(x)=\frac{a_0}{2}+\sum_{n=1}^{m}\left(a_n\cos nx+b_n\sin nx\right),$$它就是 $f(x)$ 的 Fourier 级数的**部分和**。

**命题 (奇偶函数的 Fourier 系数)** @345

由定积分的性质，若 $f(x)$ 是奇函数，则显然有 $a_n=0$，而$$b_n=\frac{2}{\pi}\int_{0}^{\pi}f(x)\sin nx\,\mathrm{d}x,\qquad n=1,2,\cdots,$$这时相应的 Fourier 级数为$$f(x)\sim\sum_{n=1}^{\infty}b_n\sin nx.$$同样，若 $f(x)$ 是偶函数，那么有 $b_n=0$ 和$$a_n=\frac{2}{\pi}\int_{0}^{\pi}f(x)\cos nx\,\mathrm{d}x,\qquad n=1,2,\cdots,$$相应的 Fourier 级数为$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}a_n\cos nx.$$

**定义 (正弦级数与余弦级数)** @345

形如 $\displaystyle\sum_{n=1}^{\infty}b_n\sin nx$ 的三角级数称为**正弦级数**，形如 $\displaystyle\frac{a_0}{2}+\sum_{n=1}^{\infty}a_n\cos nx$ 的三角级数称为**余弦级数**。在实际问题中，出于某种特殊的用途，也经常需要将一个函数展开成正弦级数或余弦级数。

**例 16.1.2 (余弦级数与正弦级数)** @345

将 $f(x)=x\ (x\in[0,\pi])$ 分别展开为余弦级数和正弦级数。

**解** 先考虑余弦级数的情况。按理论说应先进行偶延拓，即取$$\tilde{f}(x)=\begin{cases}x, & x\in[0,\pi],\\ -x, & x\in[-\pi,0),\end{cases}$$但这一步同样只需在观念上进行，因为只要按余弦级数的情况计算 Fourier 系数，所得的自然就是偶延拓后的函数 $\tilde{f}(x)$ 的 Fourier 级数。经计算得$$a_0=\frac{2}{\pi}\int_{0}^{\pi}x\,\mathrm{d}x=\frac{x^2}{\pi}\Big|_{0}^{\pi}=\pi,$$而对 $n=1,2,\cdots$，有$$a_n=\frac{2}{\pi}\int_{0}^{\pi}x\cos nx\,\mathrm{d}x=\frac{2}{\pi}\left(\frac{x\sin nx}{n}\Big|_{0}^{\pi}-\frac{1}{n}\int_{0}^{\pi}\sin nx\,\mathrm{d}x\right)=\frac{2}{\pi}\left(\frac{\cos nx}{n^2}\Big|_{0}^{\pi}\right)=2\cdot\frac{(-1)^n-1}{n^2\pi}=\begin{cases}0, & n=2k,\\[4pt] -\dfrac{4}{n^2\pi}, & n=2k+1,\end{cases}$$于是得到 $f(x)$ 的余弦级数$$f(x)\sim\frac{\pi}{2}+\frac{2}{\pi}\sum_{n=1}^{\infty}\frac{(-1)^n-1}{n^2}\cos nx=\frac{\pi}{2}-\frac{4}{\pi}\left(\cos x+\frac{\cos 3x}{3^2}+\frac{\cos 5x}{5^2}+\cdots+\frac{\cos(2k+1)x}{(2k+1)^2}+\cdots\right).$$这是由一系列的余弦波叠加出来的**锯齿波**（见图 16.1.2(a)），从图 16.1.2(b) 看出，其逼近情况相当好。

再看正弦级数的情况。对 $n=1,2,\cdots$，$$b_n=\frac{2}{\pi}\int_{0}^{\pi}x\sin nx\,\mathrm{d}x=\frac{2}{\pi}\left(-\frac{x\cos nx}{n}\Big|_{0}^{\pi}+\frac{1}{n}\int_{0}^{\pi}\cos nx\,\mathrm{d}x\right)=\frac{2\cdot(-1)^{n+1}}{n},$$于是得到 $f(x)$ 的正弦级数$$f(x)\sim 2\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}\sin nx=2\left(\sin x-\frac{\sin 2x}{2}+\frac{\sin 3x}{3}-\cdots+\frac{(-1)^{n+1}\sin nx}{n}+\cdots\right).$$它的几何意义是由一系列的正弦波叠加出来的三角波（见图 16.1.3(a)），其逼近情况见图 16.1.3(b)。与例 16.1.1 类似，它在 $x=\pm\pi$ 时的值是 $0$，与 $f(x)$ 的值不相等。

这两种级数的表达形式虽然大相径庭，但若限制在 $[0,\pi]$ 上，它们确实表示同一个函数。

**命题 (任意周期函数的 Fourier 展开)** @347

如果 $f(x)$ 的周期为 $2T$，作变换 $x=\dfrac{T}{\pi}t$，则$$\varphi(t)=f\left(\frac{T}{\pi}t\right)=f(x)$$是定义在 $(-\infty,+\infty)$ 上的周期为 $2\pi$ 的函数。利用前面的结果，有$$\varphi(t)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos nt+b_n\sin nt\right),$$代回变量，就有$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi}{T}x+b_n\sin\frac{n\pi}{T}x\right).$$相应的 Fourier 系数为$$a_n=\frac{1}{\pi}\int_{-\pi}^{\pi}\varphi(t)\cos nt\,\mathrm{d}t=\frac{1}{T}\int_{-T}^{T}f(x)\cos\frac{n\pi}{T}x\,\mathrm{d}x,\qquad n=0,1,2,\cdots,$$$$b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}\varphi(t)\sin nt\,\mathrm{d}t=\frac{1}{T}\int_{-T}^{T}f(x)\sin\frac{n\pi}{T}x\,\mathrm{d}x,\qquad n=1,2,\cdots.$$

**例 16.1.3 (周期函数的傅里叶级数)** @347

求$$f(x)=\begin{cases}0, & x\in[-1,0),\\ x^2, & x\in[0,1]\end{cases}$$的 Fourier 级数。

**解** 在上面的公式中令 $T=1$，计算 $f(x)$ 的 Fourier 系数得$$a_0=\frac{1}{T}\int_{-T}^{T}f(x)\,\mathrm{d}x=\int_{0}^{1}x^2\,\mathrm{d}x=\frac{1}{3},$$对 $n=1,2,\cdots$，利用分部积分法，$$a_n=\frac{1}{T}\int_{-T}^{T}f(x)\cos\frac{n\pi}{T}x\,\mathrm{d}x=\int_{0}^{1}x^2\cos n\pi x\,\mathrm{d}x=\frac{2\cdot(-1)^n}{n^2\pi^2},$$$$b_n=\frac{1}{T}\int_{-T}^{T}f(x)\sin\frac{n\pi}{T}x\,\mathrm{d}x=\int_{0}^{1}x^2\sin n\pi x\,\mathrm{d}x=\frac{(-1)^{n+1}}{n\pi}+\frac{2\left[(-1)^n-1\right]}{n^3\pi^3},$$于是得到 $f(x)$ 的 Fourier 级数$$f(x)\sim\frac{1}{6}+\frac{2}{\pi^2}\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos n\pi x+\frac{1}{\pi}\sum_{n=1}^{\infty}\left[\frac{(-1)^{n+1}}{n}+2\cdot\frac{(-1)^n-1}{n^3\pi^2}\right]\sin n\pi x.$$

$f(x)$ 的图形及由一系列正弦波叠加的近似情况见图 16.1.4。

#### 习题（p348–349）

**习题 1** @348

设交流电的变化规律为 $E(t)=A\sin\omega t$，将它转变为直流电的整流过程有两种类型：

（1）半波整流（见图 16.1.5(a)）$$f_1(t)=\frac{A}{2}\left(\sin\omega t+|\sin\omega t|\right);$$

（2）全波整流（见图 16.1.5(b)）$$f_2(t)=A|\sin\omega t|;$$

现取 $\omega=1$，试将 $f_1(x)$ 和 $f_2(x)$ 在 $[-\pi,\pi]$ 展开为 Fourier 级数。

**习题 2** @348

将下列函数在 $[-\pi,\pi]$ 上展开成 Fourier 级数：

（1）$f(x)=\operatorname{sgn}x$；

（2）$f(x)=|\cos x|$；

（3）$f(x)=\dfrac{x^2}{2}-\pi^2$；

（4）$f(x)=\begin{cases}x,&x\in[-\pi,0),\\0,&x\in[0,\pi);\end{cases}$

（5）$f(x)=\begin{cases}ax,&x\in[-\pi,0),\\bx,&x\in[0,\pi).\end{cases}$

**习题 3** @348

将下列函数展开成正弦级数：

（1）$f(x)=\pi+x,\ x\in[0,\pi]$；

（2）$f(x)=e^{-2x},\ x\in[0,\pi]$；

（3）$f(x)=\begin{cases}2x,&x\in\left[0,\dfrac{\pi}{2}\right),\\[2mm]\pi,&x\in\left[\dfrac{\pi}{2},\pi\right];\end{cases}$

（4）$f(x)=\begin{cases}\cos\dfrac{\pi x}{2},&x\in[0,1),\\[2mm]0,&x\in[1,2].\end{cases}$

**习题 4** @348

将下列函数展开成余弦级数：

（1）$f(x)=x(\pi-x),\ x\in[0,\pi]$；

（2）$f(x)=e^x,\ x\in[0,\pi]$；

（3）$f(x)=\begin{cases}\sin 2x,&x\in\left[0,\dfrac{\pi}{4}\right),\\[2mm]1,&x\in\left[\dfrac{\pi}{4},\dfrac{\pi}{2}\right];\end{cases}$

（4）$f(x)=x-\dfrac{\pi}{2}+\left|x-\dfrac{\pi}{2}\right|,\ x\in[0,\pi]$。

**习题 5** @348

求定义在任意一个长度为 $2\pi$ 的区间 $[a,a+2\pi]$ 上的函数 $f(x)$ 的 Fourier 级数及其系数的计算公式。

**习题 6** @348

将下列函数在指定区间展开成 Fourier 级数：

（1）$f(x)=\dfrac{\pi-x}{2},\ x\in[0,2\pi]$；

（2）$f(x)=x^2,\ x\in[0,2\pi]$；

（3）$f(x)=x,\ x\in[0,1]$；

（4）$f(x)=\begin{cases}e^{3x},&x\in[-1,0),\\0,&x\in[0,1];\end{cases}$

（5）$f(x)=\begin{cases}C,&x\in[-T,0),\\0,&x\in[0,T],\end{cases}$（$C$ 是常数）。

**习题 7** @348

某可控硅控制电路中的负载电流为$$I(t)=\begin{cases}0,&0\le t<T_0,\\5\sin\omega t,&T_0\le t<T,\end{cases}$$其中 $\omega$ 为圆频率，周期 $T=\dfrac{2\pi}{\omega}$。现设初始导通时间 $T_0=\dfrac{T}{8}$（见图 16.1.6），求 $I(t)$ 在 $[0,T]$ 上的 Fourier 级数。

**习题 8** @349

设 $f(x)$ 在 $[-\pi,\pi]$ 上可积或绝对可积，证明：

（1）若对于任意 $x\in[-\pi,\pi]$，成立 $f(x)=f(x+\pi)$，则 $a_{2n-1}=b_{2n-1}=0$；

（2）若对于任意 $x\in[-\pi,\pi]$，成立 $f(x)=-f(x+\pi)$，则 $a_{2n}=b_{2n}=0$。

**习题 9** @349

设 $f(x)$ 在 $\left(0,\dfrac{\pi}{2}\right)$ 上可积或绝对可积，应分别对它进行怎么样的延拓，才能使它在 $[-\pi,\pi]$ 上的 Fourier 级数的形式为

（1）$f(x)\sim\displaystyle\sum_{n=1}^{\infty}a_n\cos(2n-1)x$；

（2）$f(x)\sim\displaystyle\sum_{n=1}^{\infty}b_n\sin 2nx$。

**习题 10** @349

设周期为 $2\pi$ 的函数 $f(x)$ 在 $[-\pi,\pi]$ 上的 Fourier 系数为 $a_n$ 和 $b_n$，求下列函数的 Fourier 系数 $\tilde a_n$ 和 $\tilde b_n$：

（1）$g(x)=f(-x)$；

（2）$h(x)=f(x+C)$（$C$ 是常数）；

（3）$F(x)=\dfrac{1}{\pi}\displaystyle\int_{-\pi}^{\pi}f(t)f(x-t)\,\mathrm{d}t$（假定积分顺序可以交换）。

### 16.2 Fourier 级数的收敛判别法（p349–358）

**注 (Dirichlet 积分的引入)** @349

仔细观察上一节中的几幅图像后可能会产生这样的直觉：对于一般的以 $2\pi$ 为周期的函数 $f(x)$，除了个别点之外（看来是不连续点），当 $m\to\infty$ 时，它的 Fourier 级数的部分和函数序列 $\{S_m(x)\}$，$$S_m(x)=\frac{a_0}{2}+\sum_{n=1}^{m}(a_n\cos nx+b_n\sin nx)$$是收敛于 $f(x)$ 的。下面从理论上探讨这个问题。

与 Taylor 级数相比，Fourier 级数尽管具有对 $f(x)$ 的要求较弱，以及它的部分和在整区间上与 $f(x)$ 逼近得较好等优点，但在收敛性问题的讨论上，Taylor 级数相对比较简单：对它只要确定收敛半径，并在收敛区间的端点讨论余项的收敛情况就行了，而 Fourier 级数却要复杂得多。由于级数的收敛情况就是部分和函数序列的极限情况，下面的讨论就从部分和函数序列 $\{S_m(x)\}$ 入手。

将 Euler–Fourier 公式$$a_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\cos nt\,\mathrm{d}t,\qquad b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\sin nt\,\mathrm{d}t$$代入 $S_m(x)$，得$$S_m(x)=\frac{1}{2\pi}\int_{-\pi}^{\pi}f(t)\,\mathrm{d}t+\frac{1}{\pi}\sum_{n=1}^{m}\left[\left(\int_{-\pi}^{\pi}f(t)\cos nt\,\mathrm{d}t\right)\cos nx+\left(\int_{-\pi}^{\pi}f(t)\sin nt\,\mathrm{d}t\right)\sin nx\right].$$交换求和与积分次序，并利用三角函数的积化和差公式，有$$S_m(x)=\frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\left[\frac{1}{2}+\sum_{n=1}^{m}\bigl(\cos nt\cos nx+\sin nt\sin nx\bigr)\right]\mathrm{d}t=\frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\left[\frac{1}{2}+\sum_{n=1}^{m}\cos n(t-x)\right]\mathrm{d}t.$$当 $\theta\ne 0$ 时，由三角函数的积化和差公式，有$$\frac{1}{2}+\sum_{n=1}^{m}\cos n\theta=\frac{\sin\dfrac{2m+1}{2}\theta}{2\sin\dfrac{\theta}{2}};$$而当 $\theta=0$ 时，若将右端理解为当 $\theta\to 0$ 时的极限值，则等式依然成立。因此上式对任意 $\theta\in[-\pi,\pi]$ 都是正确的。

于是$$S_m(x)=\frac{1}{\pi}\int_{-\pi}^{\pi}f(t)\,\frac{\sin\dfrac{2m+1}{2}(t-x)}{2\sin\dfrac{t-x}{2}}\,\mathrm{d}t\qquad(\text{作代换 }t-x=u),$$$$S_m(x)=\frac{1}{\pi}\int_{-\pi-x}^{\pi-x}f(x+u)\,\frac{\sin\dfrac{2m+1}{2}u}{2\sin\dfrac{u}{2}}\,\mathrm{d}u=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x+u)\,\frac{\sin\dfrac{2m+1}{2}u}{2\sin\dfrac{u}{2}}\,\mathrm{d}u.$$最后一个等式利用了“周期函数在任何一个长度等于其周期的区间上的积分值相等”的性质。这样就把部分和转化成了积分形式，这个积分称为 **Dirichlet 积分**，是研究 Fourier 级数敛散性的重要工具。

将积分区间 $[-\pi,\pi]$ 分成 $[-\pi,0]$ 和 $[0,\pi]$，稍加整理，就得到了 Dirichlet 积分的惯用形式$$S_m(x)=\frac{1}{\pi}\int_0^{\pi}\bigl[f(x+u)+f(x-u)\bigr]\,\frac{\sin\dfrac{2m+1}{2}u}{2\sin\dfrac{u}{2}}\,\mathrm{d}u.$$由前面的三角函数关系式，有$$\frac{2}{\pi}\int_0^{\pi}\frac{\sin\dfrac{2m+1}{2}u}{2\sin\dfrac{u}{2}}\,\mathrm{d}u=\frac{2}{\pi}\int_0^{\pi}\left(\frac{1}{2}+\sum_{n=1}^{m}\cos nu\right)\mathrm{d}u=1,$$因此，对任意给定的函数 $\sigma(x)$，有$$S_m(x)-\sigma(x)=\frac{1}{\pi}\int_0^{\pi}\bigl[f(x+u)+f(x-u)-2\sigma(x)\bigr]\,\frac{\sin\dfrac{2m+1}{2}u}{2\sin\dfrac{u}{2}}\,\mathrm{d}u.$$

**注 (收敛性的等价表述)** @350

记$$\varphi_\sigma(u,x)=f(x+u)+f(x-u)-2\sigma(x),$$则 $f(x)$ 的 Fourier 级数是否收敛于某个 $\sigma(x)$，就等价于极限$$\lim_{m\to\infty}\int_0^{\pi}\varphi_\sigma(u,x)\,\frac{\sin\dfrac{2m+1}{2}u}{2\sin\dfrac{u}{2}}\,\mathrm{d}u$$是否存在且等于 $0$。

**定理 16.2.1 (Riemann 引理)** @351

设函数 $\psi(x)$ 在 $[a,b]$ 上可积或绝对可积，则成立$$\lim_{p\to+\infty}\int_a^b\psi(x)\sin px\,\mathrm{d}x=\lim_{p\to+\infty}\int_a^b\psi(x)\cos px\,\mathrm{d}x=0.$$

**推论 16.2.1 (局部性原理)** @352

可积或绝对可积函数 $f(x)$ 的 Fourier 级数在 $x$ 点是否收敛，只与 $f(x)$ 在 $(x-\delta,x+\delta)$ 的性质有关，这里 $\delta$ 是任意小的正常数。

**推论 16.2.2 (两个积分极限相等)** @352

设函数 $\psi(u)$ 在 $[0,\delta]$ 上可积或绝对可积，则成立$$\lim_{m\to\infty}\int_0^{\delta}\psi(u)\,\frac{\sin\dfrac{2m+1}{2}u}{2\sin\dfrac{u}{2}}\,\mathrm{d}u=\lim_{m\to\infty}\int_0^{\delta}\psi(u)\,\frac{\sin\dfrac{2m+1}{2}u}{u}\,\mathrm{d}u.$$

**注 (Dini 条件)** @353

以上推论进一步告诉我们：如果对点 $x$，能找到适当的 $\sigma(x)$，使得对于充分小的定数 $\delta>0$，有$$\lim_{m\to\infty}\int_0^{\delta}\frac{\varphi_\sigma(u,x)}{u}\cdot\sin\frac{2m+1}{2}u\,\mathrm{d}u=0,$$则 $f(x)$ 的 Fourier 级数在 $x$ 点必定收敛于这个 $\sigma(x)$。

对 $x\in[-\pi,\pi]$，只要存在某个 $\delta>0$，使$$\frac{\varphi_\sigma(u,x)}{u}=\frac{f(x+u)+f(x-u)-2\sigma(x)}{u}$$关于 $u$ 在 $[0,\delta]$ 上可积或绝对可积（这被称为 **Dini 条件**），就可以由 Riemann 引理导出上面的结果。现假设点 $x$ 是 $f(x)$ 的连续点或第一类不连续点，而上述积分的极限存在与否只涉及 $\dfrac{\varphi_\sigma(u,x)}{u}$ 当 $u\to 0$ 时的性质，显然要满足 Dini 条件首先必须有$$\lim_{u\to 0}\bigl[f(x+u)+f(x-u)-2\sigma(x)\bigr]=0,$$即必须有 $\sigma(x)=\dfrac{f(x+)+f(x-)}{2}$（显然当 $f(x)$ 在点 $x$ 连续时，有 $\sigma(x)=f(x)$）。于是问题最终转化为研究使得$$\lim_{p\to+\infty}\int_0^{\delta}\left[f(x+u)+f(x-u)-2\,\frac{f(x+)+f(x-)}{2}\right]\frac{\sin pu}{u}\,\mathrm{d}u=0$$成立的条件——这是探索 Fourier 级数收敛性的一把钥匙。

德国数学家 Dirichlet 在 1829 年——Fourier 级数问世约四分之一个世纪之后，首先得到了一个函数的 Fourier 级数的收敛条件；又过了约半个世纪，另一位德国数学家 Lipschitz 得到了与之不同的收敛条件。他们的结果经后人完善，可以表述为如下定理。

**定理 16.2.2 (傅里叶级数的收敛判别)** @353

设函数 $f(x)$ 在 $[-\pi,\pi]$ 上可积或绝对可积，且满足下列两个条件之一，则 $f(x)$ 的 Fourier 级数在点 $x$ 处收敛于 $\dfrac{f(x+)+f(x-)}{2}$。

（1）（**Dirichlet–Jordan 判别法**）$f(x)$ 在点 $x$ 的某个邻域 $O(x,\delta)$ 上是分段单调有界函数；

（2）（**Dini–Lipschitz 判别法**）$f(x)$ 在点 $x$ 处满足指数为 $\alpha\in(0,1]$ 的 Hölder 条件。

**定义 16.2.1 (分段单调函数)** @354

设函数 $f$ 在 $[a,b]$（或 $(a,b)$）上有定义。如果在 $[a,b]$（或 $(a,b)$）上存在有限个点$$a=x_0<x_1<x_2<\cdots<x_N=b,$$使得 $f$ 在每个区间 $(x_{i-1},x_i)$（$i=1,2,\cdots,N$）上是单调函数，则称 $f$ 在 $[a,b]$（或 $(a,b)$）上**分段单调**。

**定义 16.2.2 (Hölder 条件)** @354

设点 $x$ 是函数 $f(x)$ 的连续点或第一类不连续点，若对于充分小的正数 $\delta$，存在常数 $L>0$ 和 $\alpha\in(0,1]$，使得成立$$|f(x\pm u)-f(x\pm)|<Lu^{\alpha}\qquad(0<u<\delta),$$则称 $f(x)$ 在点 $x$ 处满足指数为 $\alpha\in(0,1]$ 的 **Hölder 条件**（当 $\alpha=1$ 也称为 **Lipschitz 条件**）。

**定理 16.2.3 (Dirichlet 引理)** @354

设函数 $\psi(u)$ 在 $[0,\delta]$ 上单调，则成立$$\lim_{p\to+\infty}\int_0^{\delta}\frac{\psi(u)-\psi(0+)}{u}\sin pu\,\mathrm{d}u=0.$$

**注 (Dirichlet 引理的等价形式)** @355

Dirichlet 引理也经常表达为等价形式$$\lim_{p\to+\infty}\int_0^{\delta}\psi(u)\,\frac{\sin pu}{u}\,\mathrm{d}u=\frac{\pi}{2}\psi(0+).$$如果 $\psi(u)$ 是分段单调有界函数，易知 Dirichlet 引理依然成立。

**推论 16.2.3 (单侧导数与收敛性)** @355

若 $f(x)$ 在 $[-\pi,\pi]$ 上可积或绝对可积，在点 $x$ 处两个单侧导数 $f'_+(x)$ 和 $f'_-(x)$ 都存在，或更进一步，只要两个拟单侧导数$$\lim_{h\to 0+}\frac{f(x\pm h)-f(x\pm)}{h}$$存在，则 $f(x)$ 的 Fourier 级数在点 $x$ 处收敛于 $\dfrac{f(x+)+f(x-)}{2}$。

**注 (判别法的适用范围)** @356

Dirichlet–Jordan 判别法和 Dini–Lipschitz 判别法都是 Fourier 级数收敛的充分条件。尽管在物理、化学、工程等领域的实际问题中，出现的函数一般都同时满足这两个判别法的条件（上节例子和习题中的 $f(x)$ 均是如此），但可以构造例子说明它们确实是互不包含的。附带指出，直至今天，还没有找到一个判别 Fourier 级数敛散性的既充分又必要的条件。

定理 16.2.2 告诉我们，若收敛条件满足，则 $f(x)$ 的 Fourier 级数在连续点收敛于函数值本身，而在第一类不连续点收敛于它左右极限的算术平均值。所以对于连续的周期函数 $f(x)$，应将 $f(x)$ 与它的（收敛的）Fourier 级数间的“$\sim$”改为“$=$”。若周期函数 $f(x)$ 有第一类不连续点，那么展成 Fourier 级数后，要对这些点予以特别说明，画图时也要将它们的函数值标为其左右极限的算术平均值。

**例 (由收敛性求数项级数)** @356

如例 16.1.2 中 $f(x)$ 的余弦级数可以直接了当地写成$$\frac{\pi}{2}-\frac{4}{\pi}\left(\cos x+\frac{\cos 3x}{3^2}+\frac{\cos 5x}{5^2}+\cdots+\frac{\cos(2k+1)x}{(2k+1)^2}+\cdots\right)=x,\qquad x\in[0,\pi].$$

如例 16.1.1，应该写成$$f(x)\sim\frac{1}{2}-\frac{2}{\pi}\left(\sin x+\frac{\sin 3x}{3}+\cdots+\frac{\sin(2k+1)x}{2k+1}+\cdots\right)$$$$=\begin{cases}1, & x\in(-\pi,0),\\ \dfrac{1}{2}, & x=0,\pm\pi,\\ 0, & x\in(0,\pi).\end{cases}$$Fourier 级数的图像如图 16.2.1 所示。

因 $x=\dfrac{\pi}{2}$ 属于 Fourier 级数收敛范围，因此有$$\left.\left[\frac{1}{2}-\frac{2}{\pi}\left(\sin x+\frac{\sin 3x}{3}+\frac{\sin 5x}{5}+\cdots+\frac{\sin(2k+1)x}{2k+1}+\cdots\right)\right]\right|_{x=\frac{\pi}{2}}=f\!\left(\frac{\pi}{2}\right)=0,$$整理后便有熟知的$$\frac{\pi}{4}=1-\frac{1}{3}+\frac{1}{5}-\cdots+(-1)^k\frac{1}{2k+1}+\cdots,$$在 Fourier 级数的研究中，我们殊途同归，得到了与在 $y=\arctan x$ 的幂级数中取 $x=1$ 时的相同结果。

例 16.1.2 中 $f(x)$ 的正弦级数应该写成$$f(x)\sim 2\left(\sin x-\frac{\sin 2x}{2}+\cdots+(-1)^{n+1}\frac{\sin nx}{n}+\cdots\right)=\begin{cases}x, & x\in(-\pi,\pi),\\ 0, & x=0,\pm\pi.\end{cases}$$Fourier 级数的图像如图 16.2.2 所示。它在 $[0,\pi]$ 上与余弦级数表示的是同一个函数，这正是上一节中指出的结果。

而例 16.1.3 的式子也应相仿地写成$$f(x)\sim\frac{1}{6}+\frac{2}{\pi^2}\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos n\pi x+\frac{1}{\pi}\sum_{n=1}^{\infty}\left[\frac{(-1)^{n+1}}{n}+2\,\frac{(-1)^n-1}{n^3\pi^2}\right]\sin n\pi x$$$$=\begin{cases}0, & x\in(-1,0],\\ \dfrac{1}{2}, & x=\pm 1,\\ x^2, & x\in(0,1).\end{cases}$$Fourier 级数的图像如图 16.2.3 所示。

**注 (由 Fourier 级数导出 $\zeta(2)$ 等)** @357

在证实了这个 Fourier 级数收敛的前提下，可以导出一个非常重要的结果。令 $x=1$，注意到这个点是 $f(x)$ 的不连续点，其 Fourier 级数应收敛于 $\dfrac{f(1+)+f(1-)}{2}=\dfrac{1}{2}$；而在上面级数的第一个和式中有 $\cos n\pi=(-1)^n$，第二个和式显然为零。因此稍加整理就可得到$$\sum_{n=1}^{\infty}\frac{1}{n^2}=1+\frac{1}{2^2}+\frac{1}{3^2}+\frac{1}{4^2}+\cdots=\frac{\pi^2}{6}.$$由它还可以导出一系列类似级数的值，如$$1-\frac{1}{2^2}+\frac{1}{3^2}-\frac{1}{4^2}+\cdots=\frac{\pi^2}{12},$$$$1+\frac{1}{3^2}+\frac{1}{5^2}+\frac{1}{7^2}+\cdots=\frac{\pi^2}{8}$$等（留作习题）。

这些等式可以用来进行某些特殊的计算，如历史上曾有人用这些等式计算过 $\pi$ 的近似值。而对某些原函数并非初等函数的积分，如 $\displaystyle\int_0^1\frac{\ln(1-x)}{x}\,\mathrm{d}x$，将被积函数 Taylor 展开，易知该级数在 $[0,1]$ 可以逐项积分，因此$$\int_0^1\frac{\ln(1-x)}{x}\,\mathrm{d}x=-\int_0^1\left(\sum_{n=1}^{\infty}\frac{x^{n-1}}{n}\right)\mathrm{d}x=-\sum_{n=1}^{\infty}\int_0^1\frac{x^{n-1}}{n}\,\mathrm{d}x=-\sum_{n=1}^{\infty}\left.\left(\frac{x^n}{n^2}\right)\right|_0^1=-\sum_{n=1}^{\infty}\frac{1}{n^2}=-\frac{\pi^2}{6},$$这正是 §8.1 关于反常积分的数值计算中提到的结果。

这些等式也经常用来检验展开的 Fourier 级数的正确性。比如令例 16.1.2 的余弦级数中的 $x=0$，就得到$$\left.\left[\frac{\pi}{2}-\frac{4}{\pi}\left(\cos x+\frac{\cos 3x}{3^2}+\frac{\cos 5x}{5^2}+\cdots+\frac{\cos(2k+1)x}{(2k+1)^2}+\cdots\right)\right]\right|_{x=0}=f(0)=0,$$即上面的最后一个等式$$\sum_{k=1}^{\infty}\frac{1}{(2k-1)^2}=\frac{\pi^2}{8}.$$

**注 ($\cos x$ 零点倒数的平方和)** @358

还可以获得一些其他的有趣结果。如 $\cos x$ 的全部零点为$$\pm\frac{\pi}{2},\ \pm\frac{3\pi}{2},\ \cdots,\ \pm\frac{(2k-1)\pi}{2},\ \cdots,$$而$$\sum_{k=1}^{\infty}\frac{1}{\left[\dfrac{(2k-1)\pi}{2}\right]^2}+\sum_{k=1}^{\infty}\frac{1}{\left[-\dfrac{(2k-1)\pi}{2}\right]^2}=2\cdot\frac{4}{\pi^2}\sum_{k=1}^{\infty}\frac{1}{(2k-1)^2}=2\cdot\frac{4}{\pi^2}\cdot\frac{\pi^2}{8}=1,$$即 $\cos x$ 全部零点的倒数的平方和恰为 $1$。

#### 习题（p358–359）

**习题 1** @358

设 $\psi(x)$ 在 $[0,+\infty)$ 上连续且单调，$\lim\limits_{x\to+\infty}\psi(x)=0$，证明$$\lim_{p\to+\infty}\int_0^{+\infty}\psi(x)\sin px\,\mathrm{d}x=0.$$

**习题 2** @358

设函数 $\psi(u)$ 在 $[-\pi,\pi]$ 上可积或绝对可积，在 $u=0$ 点连续且有单侧导数，证明$$\lim_{p\to+\infty}\int_{-\pi}^{\pi}\psi(u)\frac{\cos\dfrac{u}{2}-\cos pu}{2\sin\dfrac{u}{2}}\,\mathrm{d}u=\frac{1}{2}\int_0^{\pi}\left[\psi(u)-\psi(-u)\right]\cot\frac{u}{2}\,\mathrm{d}u.$$

**习题 3** @358

设函数 $\psi(u)$ 在 $[-\delta,\delta]$ 上单调，证明$$\lim_{p\to+\infty}\int_{-\delta}^{\delta}\left\{\psi(u)-\frac{1}{2}\left[\psi(0+)+\psi(0-)\right]\right\}\frac{\sin pu}{u}\,\mathrm{d}u=0.$$

**习题 4** @358

证明：Dirichlet 引理对 $\psi(u)$ 是分段单调有界函数的情况依然成立。

**习题 5** @358

证明 Lipschitz 判别法的推论。

**习题 6** @358

对 §16.1 的习题 2、3、4、6 中的函数，验证它们的 Fourier 级数满足收敛判别法的条件，并分别写出这些 Fourier 级数的和函数。

**习题 7** @358

利用 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^2}=\frac{\pi^2}{6}$，证明：

（1）$1-\dfrac{1}{2^2}+\dfrac{1}{3^2}-\dfrac{1}{4^2}+\cdots=\dfrac{\pi^2}{12}$；

（2）$1+\dfrac{1}{3^2}+\dfrac{1}{5^2}+\dfrac{1}{7^2}+\cdots=\dfrac{\pi^2}{8}$。

**习题 8** @358

求 $\sin x$ 全部非零点的倒数的平方和。

**习题 9** @358

证明下列关系式：

（1）对 $0<x<2\pi$ 且 $a\ne0$，有$$\pi e^{ax}=\left(e^{2a\pi}-1\right)\left[\frac{1}{2a}+\sum_{n=1}^{\infty}\frac{a\cos nx-n\sin nx}{a^2+n^2}\right];$$

（2）对 $0<x<2\pi$ 且 $a$ 不是自然数，有$$\pi\cos ax=\frac{\sin 2a\pi}{2a}+\sum_{n=1}^{\infty}\frac{a\sin 2a\pi\cos nx+n\left(\cos 2a\pi-1\right)\sin nx}{a^2-n^2};$$

（3）对（2），令 $x=\pi$，有$$\frac{a\pi}{\sin a\pi}=1+2a^2\sum_{n=1}^{\infty}\frac{(-1)^n}{a^2-n^2}.$$

**习题 10** @359

（1）验证函数$$f(x)=\begin{cases}\dfrac{1}{\ln\dfrac{|x|}{2\pi}},&x\ne0,\\[3mm]0,&x=0\end{cases}$$满足 Dirichlet–Jordan 判别法条件而不满足 Dini–Lipschitz 判别法条件。

（2）验证函数$$f(x)=\begin{cases}x\cos\dfrac{\pi}{2x},&x\ne0,\\[2mm]0,&x=0\end{cases}$$满足 Dini–Lipschitz 判别法条件。（今后会学到，它不满足 Dirichlet–Jordan 判别法条件，在此从略。）

### 16.3 Fourier 级数的性质（p359–366）

#### Fourier 级数的分析性质

为简单起见，假定 $f(x)$ 的周期为 $2\pi$。首先，利用 Riemann 引理可以直接得出

**定理 16.3.1 (傅里叶系数趋于零)** @359

设 $f(x)$ 在 $[-\pi,\pi]$ 上可积或绝对可积，则对于 $f(x)$ 的 Fourier 系数 $a_n$ 与 $b_n$，有$$\lim_{n\to\infty}a_n=0,\qquad \lim_{n\to\infty}b_n=0.$$

对于函数的 Fourier 级数表示，有必要讨论它的逐项微分和逐项积分问题。关于逐项积分，Fourier 级数有非常好的性质。

**定理 16.3.2 (Fourier 级数的逐项积分定理)** @359

设 $f(x)$ 在 $[-\pi,\pi]$ 上可积或绝对可积，$$f(x)\sim \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx),$$则 $f(x)$ 的 Fourier 级数可以逐项积分，即对于任意 $c,x\in[-\pi,\pi]$，$$\int_c^x f(t)\,\mathrm{d}t=\int_c^x\frac{a_0}{2}\,\mathrm{d}t+\sum_{n=1}^{\infty}\int_c^x(a_n\cos nt+b_n\sin nt)\,\mathrm{d}t.$$

由于尚未具备足够的数学工具，这里仅对 $f(x)$ 在 $[-\pi,\pi]$ 上只有有限个第一类不连续点的情况加以证明，$f(x)$ 为一般的可积或绝对可积函数的情况留待今后学习其他课程时解决。

这就是说，只要 $f(x)$ 可以展成 Fourier 级数 $\dfrac{a_0}{2}+\displaystyle\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)$，哪怕这个级数并不表示 $f(x)$，甚至根本不收敛，它的逐项积分级数也一定能收敛于 $f(x)$ 的积分。从定理 16.3.2 的证明，我们还顺便得到了判断一个三角级数是否为 Fourier 级数的一个必要条件。

**推论 16.3.1 (傅里叶级数的必要条件)** @360

$\dfrac{a_0}{2}+\displaystyle\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)$ 是某个在 $[-\pi,\pi]$ 上可积或绝对可积函数的 Fourier 级数的必要条件是 $\displaystyle\sum_{n=1}^{\infty}\frac{b_n}{n}$ 收敛。

证明留作习题。因此，并不是随便拿来一个收敛的三角级数就能说它一定是某个函数的 Fourier 级数的。比如三角级数 $\displaystyle\sum_{n=2}^{\infty}\frac{\sin nx}{\ln n}$，由 Dirichlet 判别法可知它是点点收敛的，但由于 $\displaystyle\sum_{n=2}^{\infty}\frac{1}{n\ln n}$ 发散，它不可能是某个可积或绝对可积函数的 Fourier 级数。

但是，Fourier 级数逐项微分的结果就远没有这么好了。一般说来，Fourier 级数是不能逐项微分的，除非是加上特别的条件。

**定理 16.3.3 (Fourier 级数的逐项微分定理)** @361

设 $f(x)$ 在 $[-\pi,\pi]$ 上连续，$$f(x)\sim \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx),$$$f(-\pi)=f(\pi)$，且除了有限个点外 $f(x)$ 可导。进一步假设 $f'(x)$ 在 $[-\pi,\pi]$ 上可积或绝对可积（注意：$f'(x)$ 在有限个点可能无定义，但这并不影响其可积性），则 $f'(x)$ 的 Fourier 级数可由 $f(x)$ 的 Fourier 级数逐项微分得到，即$$f'(x)\sim \frac{\mathrm{d}}{\mathrm{d}x}\left(\frac{a_0}{2}\right)+\sum_{n=1}^{\infty}\frac{\mathrm{d}}{\mathrm{d}x}(a_n\cos nx+b_n\sin nx)=\sum_{n=1}^{\infty}(-a_nn\sin nx+b_nn\cos nx).$$

#### Fourier 级数的逼近性质

现在我们来讨论 Fourier 级数的逼近性质。

**定义 16.3.1 (最佳平方逼近元素)** @361

设 $S$ 是一个定义了内积运算 $(\,\cdot\,,\,\cdot\,)$ 的线性空间，取 $S$ 中的范数为$$\|\,\cdot\,\|=\sqrt{(\,\cdot\,,\,\cdot\,)},$$$T$ 是 $S$ 的一个 $n$ 维子空间，记 $T$ 的一组正交基为 $\varphi_1,\varphi_2,\cdots,\varphi_n$，即$$T=\operatorname{span}\{\varphi_1,\varphi_2,\cdots,\varphi_n\},$$若对于 $x\in S$，有 $x_T=c_1\varphi_1+c_2\varphi_2+\cdots+c_n\varphi_n\in T$，使得$$\|x-x_T\|=\min_{y\in T}\|x-y\|,$$则称 $x_T$ 是 $x$ 在 $T$ 中的最佳平方逼近元素。

**引理 16.3.1 (最佳平方逼近的性质)** @362

在上述假定下

（1）对于任意 $x\in S$，$x$ 在 $T$ 中的最佳平方逼近元素 $x_T$ 存在且惟一；

（2）$x_T\in T$ 是 $x$ 在 $T$ 中的最佳平方逼近元素的充分必要条件是 $x-x_T\perp T$，即$$(x-x_T,\varphi_k)=0,\qquad k=1,2,\cdots,n,$$或者等价地，$x_T$ 的组合系数$$c_k=\frac{(x,\varphi_k)}{(\varphi_k,\varphi_k)},\qquad k=1,2,\cdots,n;$$

（3）最佳平方逼近的余项满足估计式$$\|x-x_T\|^2=\|x\|^2-\|x_T\|^2=\|x\|^2-\sum_{k=1}^{n}c_k^2\|\varphi_k\|^2.$$

图 16.3.1 给出了引理 16.3.1 结论的一个简单示意。

现在，具体地取 $S$ 为 $[-\pi,\pi]$ 上 Riemann 可积或在反常积分意义下平方可积（为方便起见，以下都简称为"可积或平方可积"）的函数 $f(x)$ 全体；$S$ 中的内积 $(\,\cdot\,,\,\cdot\,)$ 和范数 $\|\,\cdot\,\|$ 定义为$$(f,g)=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)g(x)\,\mathrm{d}x,\qquad \|f\|=\sqrt{(f,f)}.$$记 $T$ 为 $n$ 阶三角多项式 $\dfrac{A_0}{2}+\displaystyle\sum_{k=1}^{n}(A_k\cos kx+B_k\sin kx)$ 的全体，利用前面已得到的正交性，可将 $T$ 表示为$$T=\operatorname{span}\{1,\cos x,\sin x,\cos 2x,\sin 2x,\cdots,\cos nx,\sin nx\},$$这时，有 $\|1\|^2=2$ 和$$\|\cos kx\|^2=\|\sin kx\|^2=1,\qquad k=1,2,\cdots,n.$$由 Fourier 系数的 Euler–Fourier 公式，得到$$(f,\cos kx)=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\cos kx\,\mathrm{d}x=a_k,\qquad k=0,1,2,\cdots,n,$$$$(f,\sin kx)=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin kx\,\mathrm{d}x=b_k,\qquad k=1,2,\cdots,n,$$于是，由引理 16.3.1 即得到下面的重要结论。

**定理 16.3.4 (Fourier 级数的平方逼近性质)** @363

设 $f(x)$ 在 $[-\pi,\pi]$ 上可积或平方可积，则 $f(x)$ 在 $T$ 中的最佳平方逼近元素恰为 $f(x)$ 的 Fourier 级数的部分和函数$$S_n(x)=\frac{a_0}{2}+\sum_{k=1}^{n}(a_k\cos kx+b_k\sin kx),$$逼近的余项为$$\|f-S_n\|^2=\frac{1}{\pi}\int_{-\pi}^{\pi}f^2(x)\,\mathrm{d}x-\left[\frac{a_0^2}{2}+\sum_{k=1}^{n}(a_k^2+b_k^2)\right].$$

因为 $\|f-S_n\|^2\geqslant 0$，在余项中令 $n\to\infty$，即得到

**推论 16.3.2 (Bessel 不等式)** @363

设 $f(x)$ 在 $[-\pi,\pi]$ 上可积或平方可积，则 $f(x)$ 的 Fourier 系数满足不等式$$\frac{a_0^2}{2}+\sum_{k=1}^{\infty}(a_k^2+b_k^2)\leqslant \frac{1}{\pi}\int_{-\pi}^{\pi}f^2(x)\,\mathrm{d}x.$$

这表示 Fourier 系数的平方组成了一个收敛的级数。进一步的研究表明，上面的不等式实际上是一个等式，称为 Parseval 等式（又称能量恒等式），它在理论和实际问题中都具有重要作用。

**定理 16.3.5 (Parseval 等式)** @364

设 $f(x)$ 在 $[-\pi,\pi]$ 上可积或平方可积，则成立等式$$\frac{a_0^2}{2}+\sum_{k=1}^{\infty}(a_k^2+b_k^2)=\frac{1}{\pi}\int_{-\pi}^{\pi}f^2(x)\,\mathrm{d}x.$$

证明从略。

**定义 16.3.2 (平方收敛)** @364

若函数序列 $\{\psi_n(x)\}$ 满足$$\lim_{n\to\infty}\|f(x)-\psi_n(x)\|^2=0,$$这里 $f(x)$ 是某一个固定函数，则称 $\{\psi_n(x)\}$ 按范数 $\|\,\cdot\,\|$ 平方收敛于 $f(x)$，简称 $\psi_n(x)$ 平方收敛于 $f(x)$。

由 Parseval 等式$$\lim_{n\to\infty}\|f-S_n\|^2=\frac{1}{\pi}\int_{-\pi}^{\pi}f^2(x)\,\mathrm{d}x-\left[\frac{a_0^2}{2}+\sum_{k=1}^{\infty}(a_k^2+b_k^2)\right]=0,$$即得到一个精彩而重要的结论。

**推论 16.3.3 (Fourier 级数的平方收敛性质)** @364

设 $f(x)$ 在 $[-\pi,\pi]$ 上可积或平方可积，则 $f(x)$ 的 Fourier 级数的部分和函数序列平方收敛于 $f(x)$。

而对一致收敛，我们不加证明地引进一个同样精彩、同样重要的结论。

**定理 16.3.6 (Weierstrass 第二逼近定理)** @364

对周期为 $2\pi$ 的任意一个连续函数 $f(x)$，都存在三角多项式序列$$\left\{\psi_n(x)=\frac{A_0}{2}+\sum_{k=1}^{n}(A_k\cos kx+B_k\sin kx)\right\},$$使得 $\{\psi_n(x)\}$ 一致收敛于 $f(x)$。

#### 等周问题

在平面上周长相等的所有简单闭曲线中，怎样的曲线所围图形的面积最大？这就是著名的"等周问题"。早在古希腊时期，人们就已经猜测这样的曲线应该是圆周，但这一事实的严格证明是近代才给出的。确切的结论如下：

**定理 16.3.7 (圆周所围面积最大)** @364

平面上具有定长的所有简单闭曲线中，圆周所围的面积最大。换言之，若 $L$ 是平面上简单闭曲线 $C$ 的长度，$A$ 是曲线 $C$ 所围图形的面积，则$$A\leqslant \frac{L^2}{4\pi},$$且等号成立时，$C$ 必须是圆周。

**注 (圆周面积最大的证明)** @364

$\dfrac{L^2}{4\pi}$ 就是周长为 $L$ 的圆所围的面积。

我们现在仅限于对平面上分段光滑的简单闭曲线讨论问题。以下的证明是 Hurwitz 在 1902 年给出的。

**引理 16.3.2 (Wirtinger)** @364

设 $f(x)$ 在 $[-\pi,\pi]$ 上连续，$f(-\pi)=f(\pi)$，$\displaystyle\int_{-\pi}^{\pi}f(x)\,\mathrm{d}x=0$，且除了有限个点外 $f(x)$ 可导，但在不可导的点，$f(x)$ 的单侧导数存在。进一步假设 $f(x)$ 的导数 $f'(x)$ 在 $[-\pi,\pi]$ 上可积或平方可积，则$$\int_{-\pi}^{\pi}f^2(x)\,\mathrm{d}x\leqslant \int_{-\pi}^{\pi}f'^2(x)\,\mathrm{d}x,$$等号成立当且仅当 $f(x)=a\cos x+b\sin x$（$a,b$ 为常数）。

#### 习题（p366–367）

**习题 1** @366

由例 16.1.2 的结果$$x\sim 2\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n}\sin nx,\qquad x\in(-\pi,\pi),$$用逐项积分法求 $x^2$ 和 $x^3$ 的 Fourier 级数。

**习题 2** @366

证明定理 16.3.2 的推论 16.3.1：$\dfrac{a_0}{2}+\displaystyle\sum_{n=1}^{\infty}\left(a_n\cos nx+b_n\sin nx\right)$ 是某个在 $[-\pi,\pi]$ 上可积或绝对可积函数的 Fourier 级数的必要条件是 $\displaystyle\sum_{n=1}^{\infty}\frac{b_n}{n}$ 收敛。

**习题 3** @366

说明级数 $\displaystyle\sum_{n=2}^{\infty}\frac{\sin nx}{\ln n}$ 和 $\displaystyle\sum_{n=2}^{\infty}\frac{\sin nx}{\ln\ln n}$ 点点收敛，但不可能是任何可积或绝对可积函数的 Fourier 级数。

**习题 4** @366

利用例 16.1.1 的结果$$f(x)=\begin{cases}1,&x\in[-\pi,0),\\0,&x\in[0,\pi)\end{cases}\sim\frac{1}{2}-\frac{2}{\pi}\sum_{n=1}^{\infty}\frac{\sin(2n-1)x}{2n-1}$$和 Parseval 等式，证明 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{(2n-1)^2}=\frac{\pi^2}{8}$。

**习题 5** @367

利用例 16.1.2 的结果$$f(x)=\begin{cases}x,&x\in[0,\pi),\\-x,&x\in[-\pi,0)\end{cases}\sim\frac{\pi}{2}+\frac{2}{\pi}\sum_{n=1}^{\infty}\frac{(-1)^n-1}{n^2}\cos nx$$和 Parseval 等式，求 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{(2n-1)^4}$。

**习题 6** @367

利用$$x^2=\frac{\pi^2}{3}+4\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2}\cos nx,\qquad x\in(-\pi,\pi)$$和 Parseval 等式，求 $\displaystyle\sum_{n=1}^{\infty}\frac{1}{n^4}$。

**习题 7** @367

设 $f(x)$ 为 $(-\infty,+\infty)$ 上以 $2\pi$ 为周期，且具有二阶连续导数的函数，记$$b_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f(x)\sin nx\,\mathrm{d}x,\qquad b''_n=\frac{1}{\pi}\int_{-\pi}^{\pi}f''(x)\sin nx\,\mathrm{d}x.$$证明：若 $\displaystyle\sum_{n=1}^{\infty}b''_n$ 绝对收敛，则$$\sum_{n=1}^{\infty}\sqrt{|b_n|}<\frac{1}{2}\left(2+\sum_{n=1}^{\infty}|b''_n|\right).$$

**习题 8** @367

设 $f(x)$ 为 $(-\infty,+\infty)$ 上的以 $2\pi$ 为周期的连续函数。证明：若 $f(x)$ 的 Fourier 系数全为零，则 $f(x)\equiv0$。

**习题 9** @367

设 $f(x)$ 是周期为 $2\pi$ 的任意一个连续函数，证明对于任意给定的 $\varepsilon>0$，存在三角多项式$$\psi_n(x)=\frac{A_0}{2}+\sum_{k=1}^{n}\left(A_k\cos kx+B_k\sin kx\right),$$使得$$\int_{-\pi}^{\pi}\left|f(x)-\psi_n(x)\right|\,\mathrm{d}x<\varepsilon.$$

### 16.4 Fourier 变换和 Fourier 积分（p367–374）

**定义 (Fourier 变换)** @367

以上关于 Fourier 级数的论述都是对周期函数而言的。对于不具备周期性的函数，处理思路是这样的：在 $(-\infty,+\infty)$ 上可积的非周期函数 $f(x)$ 可以看成是周期函数的极限情况。

（1）先取 $f(x)$ 在 $[-T,T]$ 上的部分（即把它视为仅定义在 $[-T,T]$ 上的函数），再以 $2T$ 为周期，将它延拓为 $(-\infty,+\infty)$ 上的周期函数 $f_T(x)$；

（2）对得到的周期函数 $f_T(x)$ 作 Fourier 展开；

（3）令 $T$ 趋于无穷大。

将 Euler 公式$$\cos\theta=\frac{\mathrm{e}^{\mathrm{i}\theta}+\mathrm{e}^{-\mathrm{i}\theta}}{2},\qquad \sin\theta=\frac{\mathrm{e}^{\mathrm{i}\theta}-\mathrm{e}^{-\mathrm{i}\theta}}{2\mathrm{i}}=-\frac{\mathrm{i}}{2}\left(\mathrm{e}^{\mathrm{i}\theta}-\mathrm{e}^{-\mathrm{i}\theta}\right)$$代入周期为 $2T$ 的函数 $f_T(x)$ 的 Fourier 级数，记 $\dfrac{\pi}{T}$ 是圆频率，$\omega_n=\dfrac{n\pi}{T}$，得到$$f_T(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\omega_n x+b_n\sin\omega_n x\right)=\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(\frac{a_n-\mathrm{i}b_n}{2}\mathrm{e}^{\mathrm{i}\omega_n x}+\frac{a_n+\mathrm{i}b_n}{2}\mathrm{e}^{-\mathrm{i}\omega_n x}\right).$$记$$c_0=a_0,\qquad c_n=a_n-\mathrm{i}b_n=\frac{1}{T}\int_{-T}^{T}f_T(t)\mathrm{e}^{-\mathrm{i}\omega_n t}\,\mathrm{d}t\quad(n=1,2,\cdots),\qquad c_{-n}=a_n+\mathrm{i}b_n=\bar{c}_n,$$则得到$$f_T(x)\sim\frac{c_0}{2}+\frac{1}{2}\sum_{n=1}^{+\infty}\left(c_n\mathrm{e}^{\mathrm{i}\omega_n x}+c_{-n}\mathrm{e}^{-\mathrm{i}\omega_n x}\right)=\frac{1}{2}\sum_{n=-\infty}^{+\infty}c_n\mathrm{e}^{\mathrm{i}\omega_n x},$$这称为 **Fourier 级数的复数形式**。将 $c_n$ 的表达式代入，即有$$f_T(x)\sim\frac{1}{2T}\sum_{n=-\infty}^{+\infty}\left[\int_{-T}^{T}f_T(t)\mathrm{e}^{-\mathrm{i}\omega_n t}\,\mathrm{d}t\right]\mathrm{e}^{\mathrm{i}\omega_n x}.$$记 $\Delta\omega=\omega_n-\omega_{n-1}=\dfrac{\pi}{T}$，于是当 $T\to+\infty$ 时 $\Delta\omega\to0$，即得到$$f(x)=\lim_{T\to+\infty}f_T(x)\sim\lim_{\Delta\omega\to0}\frac{1}{2\pi}\sum_{n=-\infty}^{+\infty}\left[\int_{-T}^{T}f_T(t)\mathrm{e}^{-\mathrm{i}\omega_n t}\,\mathrm{d}t\right]\mathrm{e}^{\mathrm{i}\omega_n x}\Delta\omega.$$记$$\varphi_T(\omega)=\frac{1}{2\pi}\int_{-T}^{T}f_T(t)\mathrm{e}^{-\mathrm{i}\omega t}\,\mathrm{d}t\,\mathrm{e}^{\mathrm{i}\omega x},$$则上式可写成$$f(x)\sim\lim_{\Delta\omega\to0}\sum_{n=-\infty}^{+\infty}\varphi_T(\omega_n)\Delta\omega.$$它看上去很像 Riemann 和的极限形式，不过由于 $\Delta\omega\to0$ 时函数 $\varphi_T(\omega)$ 将随之趋于$$\varphi(\omega)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}f(t)\mathrm{e}^{-\mathrm{i}\omega t}\,\mathrm{d}t\,\mathrm{e}^{\mathrm{i}\omega x},$$因此这并非真正的 Riemann 和。我们暂且不理会这些，就将它看成 $\varphi(\omega)$ 在 $(-\infty,+\infty)$ 上的“积分”，于是（形式上）有$$f(x)\sim\frac{1}{2\pi}\int_{-\infty}^{+\infty}\left[\int_{-\infty}^{+\infty}f(t)\mathrm{e}^{-\mathrm{i}\omega t}\,\mathrm{d}t\right]\mathrm{e}^{\mathrm{i}\omega x}\,\mathrm{d}\omega.$$我们称方括号中的函数$$\hat{f}(\omega)=\int_{-\infty}^{+\infty}f(x)\mathrm{e}^{-\mathrm{i}\omega x}\,\mathrm{d}x\qquad(\omega\in(-\infty,+\infty))$$为 $f$ 的 **Fourier 变换**（或像函数），记为 $F[f]$，即$$F[f](\omega)=\hat{f}(\omega)=\int_{-\infty}^{+\infty}f(x)\mathrm{e}^{-\mathrm{i}\omega x}\,\mathrm{d}x.$$

**定义 (Fourier 逆变换)** @369

称函数$$\frac{1}{2\pi}\int_{-\infty}^{+\infty}\hat{f}(\omega)\mathrm{e}^{\mathrm{i}\omega x}\,\mathrm{d}\omega\qquad(x\in(-\infty,+\infty))$$为 $\hat{f}$ 的 **Fourier 逆变换**（或像原函数），记为 $F^{-1}[\hat{f}]$，即$$F^{-1}[\hat{f}](x)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}\hat{f}(\omega)\mathrm{e}^{\mathrm{i}\omega x}\,\mathrm{d}\omega.$$注意这里假设了像函数与像原函数的存在性。

**定义 (Fourier 积分)** @369

称函数$$\frac{1}{2\pi}\int_{-\infty}^{+\infty}\left[\int_{-\infty}^{+\infty}f(t)\mathrm{e}^{-\mathrm{i}\omega t}\,\mathrm{d}t\right]\mathrm{e}^{\mathrm{i}\omega x}\,\mathrm{d}\omega=\frac{1}{2\pi}\int_{-\infty}^{+\infty}\mathrm{d}\omega\int_{-\infty}^{+\infty}f(t)\mathrm{e}^{\mathrm{i}\omega(x-t)}\,\mathrm{d}t$$为 $f$ 的 **Fourier 积分**。在一定条件下，它应与 $f(x)$ 相等，但研究这些条件已超出本课程的要求，下面不加证明地给出充分条件。

**定理 16.4.1 (Fourier 积分定理)** @369

设函数 $f$ 在 $(-\infty,+\infty)$ 上绝对可积，且在 $(-\infty,+\infty)$ 中的任何闭区间上分段可导，则 $f$ 的 Fourier 积分满足：对于任意 $x\in(-\infty,+\infty)$ 成立$$\frac{1}{2\pi}\int_{-\infty}^{+\infty}\mathrm{d}\omega\int_{-\infty}^{+\infty}f(t)\mathrm{e}^{\mathrm{i}\omega(x-t)}\,\mathrm{d}t=\frac{f(x+)+f(x-)}{2}.$$注意，若 $x$ 是 $f$ 的连续点，定理 16.4.1 已蕴含了$$\frac{1}{2\pi}\int_{-\infty}^{+\infty}\mathrm{d}\omega\int_{-\infty}^{+\infty}f(t)\mathrm{e}^{\mathrm{i}\omega(x-t)}\,\mathrm{d}t=f(x).$$

**定义 16.4.1 (分段可导)** @369

设函数 $f$ 在 $[a,b]$ 上除有限个点$$a=x_0<x_1<x_2<\cdots<x_N=b$$外均可导，而在 $x_i\ (i=0,1,2,\cdots,N)$ 处 $f$ 的左右极限 $f(x_i-)$ 和 $f(x_i+)$ 都存在（在 $x_0=a$ 只要求右极限存在，在 $x_N=b$ 只要求左极限存在），并且极限$$\lim_{h\to0-}\frac{f(x_i+h)-f(x_i-)}{h}$$和$$\lim_{h\to0+}\frac{f(x_i+h)-f(x_i+)}{h}$$都存在（在 $x_0=a$ 只要求上述第二个极限存在，在 $x_N=b$ 只要求上述第一个极限存在），那么称 $f$ 在 $[a,b]$ 上**分段可导**。

**例 16.4.1 (孤立矩形波)** @369

求孤立矩形波$$f(x)=\begin{cases}h, & |x|\le\delta,\\ 0, & |x|>\delta\end{cases}$$的 Fourier 变换 $\hat{f}(\omega)$ 和 $\hat{f}(\omega)$ 的 Fourier 逆变换。

**解** 当 $\omega\ne0$ 时，$$\hat{f}(\omega)=\int_{-\infty}^{+\infty}f(x)\mathrm{e}^{-\mathrm{i}\omega x}\,\mathrm{d}x=h\int_{-\delta}^{\delta}\mathrm{e}^{-\mathrm{i}\omega x}\,\mathrm{d}x=h\left.\frac{\mathrm{e}^{-\mathrm{i}\omega x}}{-\mathrm{i}\omega}\right|_{-\delta}^{\delta}=\frac{2h}{\omega}\sin(\omega\delta);$$当 $\omega=0$ 时，$$\hat{f}(0)=\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=2h\delta\left(=\lim_{\omega\to0}\hat{f}(\omega)\right).$$而利用熟知的结果 $\displaystyle\int_0^{+\infty}\frac{\sin ax}{x}\,\mathrm{d}x=\operatorname{sgn}(a)\frac{\pi}{2}$，可以求得 $\hat{f}$ 的逆变换为$$F^{-1}[\hat{f}]=\frac{1}{2\pi}\int_{-\infty}^{+\infty}\hat{f}(\omega)\mathrm{e}^{\mathrm{i}\omega x}\,\mathrm{d}\omega=\frac{h}{\pi}\int_{-\infty}^{+\infty}\frac{\sin(\omega\delta)}{\omega}\mathrm{e}^{\mathrm{i}\omega x}\,\mathrm{d}\omega=\frac{2h}{\pi}\int_0^{+\infty}\frac{\sin(\omega\delta)}{\omega}\cos(\omega x)\,\mathrm{d}\omega$$$$=\begin{cases}h, & |x|<\delta,\\ \dfrac{h}{2}, & x=\pm\delta,\\ 0, & |x|>\delta.\end{cases}$$

**命题 (Fourier 积分的三角形式)** @370

设 $f(x)$ 在 $(-\infty,+\infty)$ 上连续，且满足定理 16.4.1 的条件，则将 $f$ 的 Fourier 积分的实部和虚部分开，得到$$f(x)=\frac{1}{2\pi}\int_{-\infty}^{+\infty}\mathrm{d}\omega\int_{-\infty}^{+\infty}f(t)\cos\omega(x-t)\,\mathrm{d}t+\frac{\mathrm{i}}{2\pi}\int_{-\infty}^{+\infty}\mathrm{d}\omega\int_{-\infty}^{+\infty}f(t)\sin\omega(x-t)\,\mathrm{d}t.$$因为$$g_s(\omega)\overset{\text{def}}{=}\int_{-\infty}^{+\infty}f(t)\sin\omega(x-t)\,\mathrm{d}t$$是奇函数（其中符号“$\overset{\text{def}}{=}$”表示“定义为”），而$$g_c(\omega)\overset{\text{def}}{=}\int_{-\infty}^{+\infty}f(t)\cos\omega(x-t)\,\mathrm{d}t$$是偶函数，由此得到 $f(x)$ 的 **Fourier 积分的三角形式**（也称为实形式）$$f(x)=\frac{1}{\pi}\int_0^{+\infty}\mathrm{d}\omega\int_{-\infty}^{+\infty}f(t)\cos\omega(x-t)\,\mathrm{d}t.$$

**定义 (Fourier 余弦变换)** @370

当 $f(x)$ 本身是偶函数时，Fourier 积分的三角形式又可化成$$f(x)=\frac{2}{\pi}\int_0^{+\infty}\left[\int_0^{+\infty}f(t)\cos\omega t\,\mathrm{d}t\right]\cos\omega x\,\mathrm{d}\omega,$$它可以看成是由 **Fourier 余弦变换**$$F_c[f]=\hat{f}_c(\omega)=\int_0^{+\infty}f(x)\cos\omega x\,\mathrm{d}x$$及其逆变换$$F_c^{-1}[\hat{f}_c]=\frac{2}{\pi}\int_0^{+\infty}\hat{f}_c(\omega)\cos\omega x\,\mathrm{d}\omega$$复合而成的。

**定义 (Fourier 正弦变换)** @371

当 $f(x)$ 本身是奇函数时，可以类似地得到$$f(x)=\frac{2}{\pi}\int_0^{+\infty}\left[\int_0^{+\infty}f(t)\sin\omega t\,\mathrm{d}t\right]\sin\omega x\,\mathrm{d}\omega,$$它可以看成是由 **Fourier 正弦变换**$$F_s[f]=\hat{f}_s(\omega)=\int_0^{+\infty}f(x)\sin\omega x\,\mathrm{d}x$$及其逆变换$$F_s^{-1}[\hat{f}_s]=\frac{2}{\pi}\int_0^{+\infty}\hat{f}_s(\omega)\sin\omega x\,\mathrm{d}\omega$$复合而成的。

**例 16.4.2 (余弦变换)** @371

求 $f(x)=\mathrm{e}^{-x}\sin x\ (x\in[0,+\infty))$ 的余弦变换。

**解** 由 Fourier 余弦变换公式得$$\int_0^{+\infty}\mathrm{e}^{-x}\sin x\cos\omega x\,\mathrm{d}x=\frac{1}{2}\int_0^{+\infty}\mathrm{e}^{-x}\left[\sin(1+\omega)x+\sin(1-\omega)x\right]\mathrm{d}x$$$$=\frac{1}{2}\left\{\left.\frac{\mathrm{e}^{-x}\left[\sin(1+\omega)x+(1+\omega)\cos(1+\omega)x\right]}{1+(1+\omega)^2}-\frac{\mathrm{e}^{-x}\left[\sin(1-\omega)x+(1-\omega)\cos(1-\omega)x\right]}{1+(1-\omega)^2}\right\}\right|_0^{+\infty}$$$$=\frac{1}{2}\left[\frac{1+\omega}{1+(1+\omega)^2}+\frac{1-\omega}{1+(1-\omega)^2}\right]=\frac{2-\omega}{4+\omega^4}.$$

**命题 (线性性质)** @371

设 $c_1,c_2$ 是常数。若 $f,g$ 的 Fourier 变换存在，则$$F[c_1f+c_2g]=c_1F[f]+c_2F[g];$$若 $\hat{f}=F[f]$，$\hat{g}=F[g]$ 的 Fourier 逆变换存在，则$$F^{-1}[c_1\hat{f}+c_2\hat{g}]=c_1F^{-1}[\hat{f}]+c_2F^{-1}[\hat{g}].$$

**命题 (位移性质)** @371

若函数 $f$ 的 Fourier 变换存在，则$$F[f(x\pm x_0)](\omega)=F[f](\omega)\mathrm{e}^{\pm\mathrm{i}\omega x_0};$$若 $\hat{f}=F[f]$ 的 Fourier 逆变换存在，则$$F^{-1}[\hat{f}(\omega\pm\omega_0)](x)=F^{-1}[\hat{f}](x)\mathrm{e}^{\mp\mathrm{i}\omega_0 x}.$$以上两式常简记为$$F[f(x\pm x_0)]=F[f]\mathrm{e}^{\pm\mathrm{i}\omega x_0};\qquad F^{-1}[\hat{f}(\omega\pm\omega_0)]=F^{-1}[\hat{f}]\mathrm{e}^{\mp\mathrm{i}\omega_0 x}.$$

**命题 (尺度性质)** @372

时间尺度性$$F[f(ax)]=\frac{1}{|a|}\hat{f}\left(\frac{\omega}{a}\right);$$频率尺度性$$F\left[\frac{1}{a}f\left(\frac{x}{a}\right)\right]=\hat{f}(a\omega).$$

**命题 (微分性质)** @372

1）设函数 $f(x)$ 在 $(-\infty,+\infty)$ 上有连续的导数，且 $f(x)$ 与 $f'(x)$ 在 $(-\infty,+\infty)$ 上绝对可积，若 $\lim\limits_{x\to\infty}f(x)=0$，则有$$F[f']=\mathrm{i}\omega\cdot F[f];$$2）若 $f(x)$ 和 $xf(x)$ 在 $(-\infty,+\infty)$ 上绝对可积，则$$F[-\mathrm{i}x\cdot f]=(F[f])'.$$

**命题 (积分性质)** @372

设函数 $f(x)$ 和 $\displaystyle\int_{-\infty}^{x}f(t)\,\mathrm{d}t$ 在 $(-\infty,+\infty)$ 上绝对可积，则$$F\left[\int_{-\infty}^{x}f(t)\,\mathrm{d}t\right]=\frac{1}{\mathrm{i}\omega}F[f].$$

**定义 16.4.2 (卷积)** @373

设函数 $f$ 和 $g$ 在 $(-\infty,+\infty)$ 上定义，且积分$$(f*g)(x)=\int_{-\infty}^{+\infty}f(t)g(x-t)\,\mathrm{d}t$$存在，则称函数 $f*g$ 为 $f$ 和 $g$ 的**卷积**。显然，卷积具有对称性，即 $f*g=g*f$。

**定理 16.4.2 (卷积的 Fourier 变换)** @373

设函数 $f$ 和 $g$ 在 $(-\infty,+\infty)$ 上绝对可积，则有$$F[f*g]=F[f]\cdot F[g].$$

**定理 16.4.3 (Parseval 等式)** @373

设函数 $f$ 在 $(-\infty,+\infty)$ 上绝对可积，且 $\displaystyle\int_{-\infty}^{+\infty}[f(x)]^2\,\mathrm{d}x$ 收敛。记 $f$ 的 Fourier 变换为 $\hat{f}$，则$$\int_{-\infty}^{+\infty}[f(x)]^2\,\mathrm{d}x=\frac{1}{2\pi}\int_{-\infty}^{+\infty}|\hat{f}(\omega)|^2\,\mathrm{d}\omega.$$今后学习其他课程（如偏微分方程、控制理论、计算方法等）时会知道，以上的性质和定理非常重要。

**例 16.4.3 (解微分方程)** @373

求解微分方程$$u''(x)-a^2u(x)+2af(x)=0\qquad(a>0\ \text{为常数},\ x\in(-\infty,+\infty)).$$

**解** 由 Fourier 变换的微分性质得$$F[u'']=\mathrm{i}\omega F[u']=-\omega^2F[u].$$对方程两边作 Fourier 变换，整理后即有$$F[u]=\frac{2a}{a^2+\omega^2}F[f].$$利用习题中的结果 $F[\mathrm{e}^{-a|x|}]=\dfrac{2a}{a^2+\omega^2}\ (a>0)$ 和定理 16.4.2 的结论，得到$$u(x)=F^{-1}\left[\frac{2a}{a^2+\omega^2}\cdot F[f]\right]=F^{-1}\left[\frac{2a}{a^2+\omega^2}\right]*F^{-1}[F[f]]$$$$=f*\mathrm{e}^{-a|x|}=\int_{-\infty}^{+\infty}f(t)\mathrm{e}^{-a|x-t|}\,\mathrm{d}t.$$

**注 (例 16.4.3 的前提)** @373

在这个例题中假设了 $f(x)$ 和 $u(x)$ 满足使运算过程成立的一切条件。Fourier 积分的三角形式本可以由实数形式的 Fourier 级数按上述思想直接导出，这里之所以舍近求远，先化成复数形式再兜回来，是因为复数形式的 Fourier 级数和 Fourier 积分具有重要的实际应用价值。在许多领域，如热学、声学、光学、电工学、核物理学等，都需要对复函数的频率 $\omega_n=\dfrac{n\pi}{T}$ 和振幅 $|c_n|=\sqrt{a_n^2+b_n^2}$ 进行计算、分析（称为频谱分析）、叠加、滤波等处理，因而复数表达形式对于简化处理过程有着独到的优越性。

**注 (Fourier 变换的物理意义)** @374

周期函数实际上就是频率为 $\omega=\dfrac{\pi}{T}$ 的振荡函数。Fourier 级数$$f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos n\omega x+b_n\sin n\omega x\right)=\frac{1}{2}\sum_{n=-\infty}^{+\infty}c_n\mathrm{e}^{\mathrm{i}n\omega x}$$揭示了 $f(x)$ 可以通过频率为 $\omega$（称为**基频**）的正弦波 $\sin\omega x$ 和余弦波 $\cos\omega x$（称为**基波**）及其 $n$ 次谐波 $\sin n\omega x$，$\cos n\omega x$ 叠加来得到，而谐频为 $n\omega$ 的谐波的振幅$$\sqrt{a_n^2+b_n^2}=|c_n|=\frac{1}{T}\left|\int_{-T}^{T}f(x)\mathrm{e}^{-\mathrm{i}n\omega x}\,\mathrm{d}x\right|$$不妨理解成该谐波在整体中的强度。

对于非周期函数，即 $T\to+\infty$ 的情况，这时基频 $\omega\to0$，因此谐频由离散的 $\{n\omega\}$ 趋向于布满整个实数轴，或者说，此时任何一个实数（仍记为 $\omega$）都是它的“谐频”。因此，Fourier 逆变换$$f(x)\sim\frac{1}{2\pi}\int_{-\infty}^{+\infty}\hat{f}(\omega)\mathrm{e}^{\mathrm{i}\omega x}\,\mathrm{d}\omega=\frac{1}{2}\int_{-\infty}^{+\infty}\frac{\hat{f}(\omega)}{\pi}\mathrm{e}^{\mathrm{i}\omega x}\,\mathrm{d}\omega$$同样表示 $f(x)$ 可由频率为 $\omega$ 的“谐波”叠加而成，$\dfrac{|\hat{f}(\omega)|}{\pi}$ 也应是相应的振幅。

而换一个角度，从 Fourier 变换的定义来看，由于$$\frac{|\hat{f}(\omega)|}{\pi}=\frac{1}{\pi}\left|\int_{-\infty}^{+\infty}f(x)\mathrm{e}^{-\mathrm{i}\omega x}\,\mathrm{d}x\right|=\lim_{T\to+\infty}\frac{\dfrac{1}{T}\left|\displaystyle\int_{-T}^{T}f(x)\mathrm{e}^{-\mathrm{i}\omega x}\,\mathrm{d}x\right|}{\Delta\omega},$$与 $|c_n|$ 的表达式比较，说明它确实能看成相应于频率 $\omega$ 的谐波在整体中的某种“强度”，与上面的结论相吻合。

#### 习题（p374–375）

**习题 1** @374

求下列定义在 $(-\infty,+\infty)$ 的函数的 Fourier 变换：

（1）$f(x)=\begin{cases}A,&0<x<\delta,\\0,&其他;\end{cases}$

（2）$f(x)=e^{-a|x|},\ a>0$；

（3）$f(x)=e^{-ax^2},\ a>0$；

（4）$f(x)=\begin{cases}e^{-2x},&x\ge0,\\0,&x<0;\end{cases}$

（5）$f(x)=\begin{cases}A\cos\omega_0x,&|x|\le\delta,\\0,&|x|>\delta;\end{cases}\quad\omega_0\ne0$ 是常数，$\delta=\dfrac{\pi}{\omega_0}$。

**习题 2** @374

求 $f(x)=e^{-ax}$（$x\in[0,+\infty)$，$a>0$）的正弦变换和余弦变换。

**习题 3** @375

设$$f_1(x)=\begin{cases}e^{-x},&x\ge0,\\0,&x<0,\end{cases}\qquad f_2(x)=\begin{cases}\sin x,&0\le x\le\dfrac{\pi}{2},\\0,&其他,\end{cases}$$求 $f_1*f_2(x)$。

### 16.5 快速 Fourier 变换（p375–380）

**定义 (离散 Fourier 变换)** @375

对数据序列 $x(0),x(1),\cdots,x(N-1)$ 施以变换$$X(j)=\sum_{n=0}^{N-1}x(n)e^{-2\pi\mathrm{i}\frac{nj}{N}},\qquad j=0,1,2,\cdots,N-1,\ \mathrm{i}=\sqrt{-1},$$就得到序列 $\{X(j)\}$，称它为 $\{x(k)\}$ 的**离散 Fourier 变换**（discrete Fourier transform，DFT）。它之所以称为“离散 Fourier 变换”，在于它可以看成 Fourier 变换$$\hat f(\omega)=\int_{-\infty}^{+\infty}f(x)e^{-\mathrm{i}\omega x}\,\mathrm{d}x$$的一种离散的近似形式的推广。

**命题 (正交关系)** @376

成立正交关系式$$\frac{1}{N}\sum_{n=0}^{N-1}e^{-2\pi\mathrm{i}\frac{nj}{N}}e^{2\pi\mathrm{i}\frac{nk}{N}}=\delta_{j,k}=\begin{cases}1,&j=k,\\0,&j\ne k,\end{cases}$$其中 $\delta_{j,k}$ 为 Kronecker 符号。

**命题 (离散 Fourier 逆变换)** @376

设 $\{X(j)\}$ 是 $\{x(k)\}$ 的离散 Fourier 变换，则$$x(k)=\frac{1}{N}\sum_{j=0}^{N-1}X(j)e^{2\pi\mathrm{i}\frac{jk}{N}},\qquad k=0,1,2,\cdots,N-1,$$称为**离散 Fourier 逆变换**。也就是说，若发送方将 $x(0),x(1),\cdots,x(N-1)$ 作了离散 Fourier 变换后传输出去，接收方可以对收到的数据进行离散 Fourier 逆变换，再现原始信号。

**例 16.5.1 (离散傅里叶变换示例)** @376

对长度为 $64$ 的序列 $\{x(k)\}$ 做离散 Fourier 变换，其取值如图 16.5.4(a) 中的“$+$”所示，变换后的 $X(j)$ 的模用“$\circ$”表示（为了看得清楚，已做了适当比例的压缩）。

从图中可以看到，$\{x(k)\}$ 的变化很大，有高低不同的四个起伏；但做了 Fourier 变换后，$\{|X(j)|\}$ 只是在序列的起首和终止处附近有两个高的起伏，而处于序列中部的数据，其模的波动范围是不大的。也就是说，$\{|X(j)|\}$ 排列确实很有规律，易于作进一步的处理。

此外还可发现，$\{|X(j)|\}$ 中约有三分之一的点（虚线以下）的模接近于零。将这些点全部强行置为零后，再对整个序列进行 Fourier 逆变换，这相当于在序列中删除了这些数据后再传输出去，让对方仅用剩下那部分模较大的数据进行逆变换。图 16.5.4(b) 显示了所得的结果：$\{x(k)\}$ 仍用“$+$”表示，逆变换后得到的相应值用“$\circ$”表示；除极个别点误差稍大之外，两者的吻合程度是相当令人满意的。

**注 (快速 Fourier 变换的基本思想)** @377

直接按定义计算长度为 $N$ 的离散 Fourier 变换，约需 $N^2$ 次复数乘法和 $N(N-1)$ 次复数加法；当 $N$ 很大时代价过高。20 世纪 60 年代中期，Cooley 与 Tukey 提出了计算离散 Fourier 变换的高效方法——**快速 Fourier 变换**（fast Fourier transform，FFT），其计算量降为 $O(N\log_2 N)$。

设 $N=2m$，将 $j$ 和 $n$ 分别改写成$$j=mj_1+j_0,\quad \begin{cases}j_0=0,1,\cdots,m-1,\\ j_1=0,1,\end{cases}\qquad n=2n_1+n_0,\quad \begin{cases}n_0=0,1,\\ n_1=0,1,\cdots,m-1.\end{cases}$$记 $W_N=e^{\frac{2\pi\mathrm{i}}{N}}$，则$$W_N^2=e^{\frac{2\pi\mathrm{i}}{m}}=W_m,\qquad W_N^m=e^{-\pi\mathrm{i}}=-1,\qquad W_N^{2m}=W_N^N=1,$$而$$W_N^{nj}=(W_N)^{(2n_1+n_0)(mj_1+j_0)}=(-1)^{n_0j_1}\cdot(W_m)^{n_1j_0}\cdot(W_N)^{n_0j_0}.$$将上式代入离散 Fourier 变换公式，并记 $X(j)$ 为 $X(j_1,j_0)$，得$$X(j_1,j_0)=\sum_{n_0=0}^{1}(-1)^{n_0j_1}\Big[(W_N)^{n_0j_0}\sum_{n_1=0}^{m-1}x(2n_1+n_0)(W_m)^{n_1j_0}\Big].$$将方括号中的部分记为 $z(n_0,j_0)$，则计算 $X(j)\ (j=0,1,2,\cdots,N-1)$ 可分解为两个步骤：$$\begin{cases}z(n_0,j_0)=(W_N)^{n_0j_0}\sum_{n_1=0}^{m-1}x(2n_1+n_0)(W_m)^{n_1j_0}, & n_0=0,1;\ j_0=0,1,\cdots,m-1,\\ X(j_1,j_0)=\sum_{n_0=0}^{1}(-1)^{n_0j_1}z(n_0,j_0), & j_1=0,1;\ j_0=0,1,\cdots,m-1.\end{cases}$$

实际处理数据时，因子 $(W_m)^{n_1j_0}$ 和 $(W_N)^{n_0j_0}$ 都是事先算好存储在计算机内的。因此第一式中每个 $z(n_0,j_0)$ 需要进行 $m$ 次复数乘法和 $m-1$ 次复数加法，第二式中每个 $X(j_1,j_0)$ 只需要做 $m-1$ 次复数加法而不需要做复数乘法，所以总共需做 $mN$ 次复数乘法和 $2(m-1)N$ 次复数加法。

若 $N=2^k$，则 $m=2^{k-1}$ 仍是偶数，可对第一式中的 $\sum_{n_1=0}^{m-1}x(2n_1+n_0)(W_m)^{n_1j_0}$ 继续进行上述处理，以进一步减少计算量。这种反复递减、直到 $m=2$ 为止的过程称为**以 2 为底的快速 Fourier 变换**（任何大于 1 的自然数都可以作为快速 Fourier 变换的底，在同一个计算过程中还可以混合使用多个底）。

容易推得，对 $N=2^k$，执行一个以 2 为底的完整的 FFT，只需要进行$$\frac{kN}{2}=\frac{1}{2}N\log_2 N$$次复数乘法和 $kN=N\log_2 N$ 次复数加法。由于$$\frac{\log_2 N}{N}\to0,\qquad N\to\infty,$$因此它比原来需要 $N^2$ 次运算的直接算法在数量级上有了重大改进。例如对 $N=2^{10}=1024$（对于实际问题来讲，这仅是一个很小的数字），原算法的复数乘法次数就超过 FFT 的 $200$ 倍。

**定义 (离散卷积)** @378

设 $\{x(k)\}_{k=0}^{N-1}$ 和 $\{y(k)\}_{k=0}^{N-1}$ 都是实的或复的数列，定义它们的**卷积**为$$x(k)*y(k)\overset{\text{def}}{=}\sum_{j=0}^{N-1}x(j)y(k-j)=z(k),\qquad k=0,1,\cdots,N-1,$$其中当序号不属于 $0$ 到 $N-1$ 范围时，规定 $x(k\pm N)=x(k)$ 和 $y(k\pm N)=y(k)$。这与上一节中定义的函数的卷积是很相像的。

**定理 (卷积定理)** @379

设 $\{x(k)\}$ 和 $\{y(k)\}$ 是长度为 $N$ 的数列，$\{X(j)\}$ 和 $\{Y(j)\}$ 分别是它们的离散 Fourier 变换，则 $\{X(j)Y(j)\}$ 的离散 Fourier 逆变换为$$\frac{1}{N}\sum_{j=0}^{N-1}X(j)Y(j)e^{2\pi\mathrm{i}\frac{jk}{N}}=z(k)=\sum_{n=0}^{N-1}x(n)y(k-n).$$也就是说，两个数列卷积的离散 Fourier 变换，等于由这两个数列分别的离散 Fourier 变换的对应项乘积构成的数列（请读者与定理 16.4.2 的结论加以比较）。

于是，计算 $\{x(k)\}$ 和 $\{y(k)\}$ 的卷积 $\{z(k)\}$ 的过程可以分成三步：

（1）分别做 $\{x(k)\}$ 和 $\{y(k)\}$ 的离散 Fourier 变换 $\{X(j)\}$ 和 $\{Y(j)\}$；

（2）求 $X(j)Y(j)$，$j=0,1,\cdots,N-1$；

（3）做 $\{X(j)Y(j)\}$ 的离散 Fourier 逆变换，得到 $\{z(k)\}$。

**注 (快速卷积与多项式乘法)** @379

上述过程需要两次离散 Fourier 变换和一次离散 Fourier 逆变换（步骤（2）中的乘法计算量可以忽略不计）。若用直接计算的方法做变换，总计算量将达到直接求卷积时的三倍，无疑是大大地划不来。因此尽管这个结果早就为人所知，但在 FFT 问世之前，就实际问题计算而言，从来就是无人问津的。

有了 FFT 之后情况立即改观。因（1）和（3）用 FFT 做，总共只需 $4.5N\log_2 N$ 次运算，其中仅三分之一为乘法，而（2）只需 $2N$ 次运算，所以虽说绕了一个圈子，计算量反倒大为减少；当 $N$ 很大时，减少的数目是相当可观的。

由 FFT 方法出发，产生了一大类基于卷积计算的快速算法。比如，要计算两个 $n$ 次多项式$$p_n(x)=\sum_{k=0}^{n}a_kx^k,\qquad q_n(x)=\sum_{k=0}^{n}b_kx^k$$的乘积$$r_{2n}(x)=p_n(x)q_n(x)=\sum_{k=0}^{2n}c_kx^k,$$（次数不一样时，可将高次幂的系数视为 $0$），直接求系数$$c_k=\sum_{j=0}^{k}a_jb_{k-j},\qquad k=0,1,\cdots,2n$$将是事倍功半的。若观察到 $c_k$ 的形式与卷积非常相像，进而令数列 $\{A(k)\}$ 和 $\{B(k)\}$ 分别为$$A(k)=\begin{cases}a_k,&0\le k\le n,\\0,&n<k\le2n,\end{cases}\qquad B(k)=\begin{cases}b_k,&0\le k\le n,\\0,&n<k\le2n,\end{cases}$$则不难验证 $\{c_k\}$ 正是 $\{A(k)\}$ 和 $\{B(k)\}$ 的卷积，于是前面关于卷积的高效计算方案可以毫不走样地全部照搬——这就是求多项式乘积的快速算法。

求两个级数的 Cauchy 乘积的处理是类似的，某些类型的矩阵乘法也可以从卷积入手导出快速算法，这里不再一一介绍了。

#### 习题（p380）

**习题 1** @380

说明离散 Fourier 变换$$X(j)=\sum_{n=0}^{N-1}x(n)e^{-2\pi\mathrm{i}\frac{nj}{N}}$$可以看成 Fourier 变换$$\hat f(\omega)=\int_{-\infty}^{+\infty}f(x)e^{-\mathrm{i}\omega x}\,\mathrm{d}x$$的离散近似形式的推广。

**习题 2** @380

证明正交关系式$$\frac{1}{N}\sum_{n=0}^{N-1}e^{-2\pi\mathrm{i}\frac{nj}{N}}e^{2\pi\mathrm{i}\frac{nk}{N}}=\delta_{j,k}.$$

**习题 3** @380

设 $N=pq\ (p,q\in\mathbf{N})$，构造只需 $O((p+q)N)$ 次运算的 Fourier 变换算法。

**习题 4** @380

对 $N=2^s$，具体写出以 2 为底的 FFT 的计算流程。
