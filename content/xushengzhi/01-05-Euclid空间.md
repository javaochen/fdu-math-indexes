---
chapter: 1
chapter_title: 集合与关系
section: "1.5"
section_title: Euclid 空间
pages: "29–35"
---

### 定义 (Euclid 距离) @29

在 $\mathbb R^n$ 或 $\mathbb C^n$ 中定义
$$|x-y|=\sqrt{|x_1-y_1|^2+\cdots+|x_n-y_n|^2}.$$
它满足非负性、对称性、正定性和三角不等式。

### 定义 (球与球面) @29

以 $x$ 为球心、$r>0$ 为半径，开球、闭球和球面分别为
$$O(x,r)=\{y:|y-x|<r\},\quad B(x,r)=\{y:|y-x|\le r\},\quad S(x,r)=\{y:|y-x|=r\}.$$

### 定义 (Euclid 空间的拓扑) @30

子集 $U\subset\mathbb R^n$ 为开集，是指每个 $x\in U$ 都有 $r>0$ 使 $O(x,r)\subset U$；补集为开集的集合称闭集。

### 定义 ($G_\delta$ 集与 $F_\sigma$ 集) @30

可列个开集的交称为 $G_\delta$ 集，可列个闭集的并称为 $F_\sigma$ 集。

若集合的任意开覆盖都有有限子覆盖，则称其为紧集。

### 命题 (开集与闭集的运算) @30

开集的任意并与有限交仍为开集；闭集的任意交与有限并仍为闭集。开集减闭集为开集，闭集减开集为闭集。

### 命题 (Euclid 空间中的 $F_\sigma$ 与 $G_\delta$) @30

Euclid 空间的开集为 $F_\sigma$ 集，闭集为 $G_\delta$ 集；有限子集是闭集，开球是开集，闭球与球面是闭集。有界闭集为紧集。

### 定理 1 (Heine–Borel) @30

Euclid 空间的子集紧，当且仅当它是有界闭集。

### 定理 2 (Cantor) @30

实直线上非空开集可唯一表示为至多可列个两两不交开区间的并；这些区间称为该开集的构成区间，端点不属于该开集。

### 例 1 (正弦函数的正值集) @30

开集 $\{x\in\mathbb R:\sin x>0\}$ 的构成区间为
$$\bigsqcup_{k\in\mathbb Z}(2k\pi,2k\pi+\pi).$$

### 定义 (连续映射) @30

设 $X\subset\mathbb R^n$、$Y\subset\mathbb R^m$，$f:X\to Y$。称 $f$ 在 $x_0\in X$ 连续，是指对任意 $\varepsilon>0$，存在 $\delta>0$，使 $x\in X$ 且 $|x-x_0|<\delta$ 时有 $|f(x)-f(x_0)|<\varepsilon$。

### 定理 3 (连续映射的等价刻画) @31

映射 $f:X\to Y$ 连续，当且仅当它逐点连续；等价地，对每个开集 $V\subset\mathbb R^m$，存在开集 $U\subset\mathbb R^n$ 使 $f^{-1}(V\cap Y)=U\cap X$。连续映射将紧集映为紧集，并将 $F_\sigma$ 集映为 $F_\sigma$ 集。

### 命题 (连续映射的闭集与序列刻画) @31

连续映射的每个闭集原像都是闭集；对 $X$ 中任意收敛点列 $x_j\to x$，有 $f(x_j)\to f(x)$。

### 例 2 (有限闭集分块上的常值函数) @31

若 $E$ 是有限个互不相交闭集的并，且 $f:E\to\mathbb C$ 在每个分块上为常值，则 $f$ 连续。

### 命题 (到集合距离的连续性) @31

对非空集合 $S\subset\mathbb R^n$，令 $d(x,S)=\inf_{z\in S}|x-z|$，则
$$|d(x,S)-d(y,S)|\le |x-y|.$$
因此 $x\mapsto d(x,S)$ 一致连续。

### 引理 (F. Riesz) @31

第一类函数在 $[a,b]$ 上的右控点全体构成开集，且其每个构成区间 $(u,v)$ 满足 $g(u+)\le\widehat g(v)$。左控点有对偶结论。

### 定义 (Cantor 集) @31

从 $[0,1]$ 开始，反复三等分并移去每段中间的开区间，所得剩余闭集称为 Cantor 集 $K$。

### 命题 (Cantor 集与 Cantor 函数) @31

Cantor 集 $K$ 紧，且与 $\{0,2\}^{\mathbb Z_+}$ 对等，势为连续统。

Cantor 函数 $\varphi:K\to[0,1]$ 将三进制展开中的数字 $0,2$ 分别映为二进制数字 $0,1$；在移去的构成区间上延拓为常值后，所得函数连续递增。

### 命题 (Cantor 集的构成区间) @31

第 $n$ 次移去的区间共有 $2^{n-1}$ 个，每个长度为 $3^{-n}$。Cantor 集是 $[0,1]$ 中构成区间之并的补集，Cantor 函数在各构成区间上为常值。

### 定义 (线性组合与线性无关) @32

在线性空间 $X$ 上，若 $x=a_1x_1+\cdots+a_nx_n$，称 $x$ 为 $x_1,\ldots,x_n$ 的线性组合。若 $a_1x_1+\cdots+a_nx_n=0$ 只能推出所有系数为零，则称这些向量线性无关。

### 定义 (线性包) @32

集合 $S$ 的线性包是包含 $S$ 的最小线性子空间，记为 $\operatorname{span}S$。

线性包由 $S$ 中有限个向量的线性组合组成，特别地 $\operatorname{span}\{0\}=\{0\}$。若 $S$ 线性无关，线性包中向量的表示唯一。

### 定义 (凸组合与凸集) @32

凸组合是系数非负且和为一的线性组合。非空集合 $E$ 为凸集，当且仅当对任意 $x,y\in E$ 及 $0<t<1$，有 $tx+(1-t)y\in E$；凸包是包含集合的最小凸集。

### 命题 (凸包) @33

包含集合 $S$ 的所有凸集之交是包含 $S$ 的最小凸集，称为 $S$ 的凸包，记为 $\operatorname{cov}S$。它由 $S$ 中有限个点的凸组合组成。

### 定理 5 (Hamel 基存在定理) @33

若 $X$ 是数域 $\mathbb K$ 上的线性空间，$S$ 是线性无关集，则 $X$ 有一个包含 $S$ 的线性基（Hamel 基）$B$，使 $\operatorname{span}B=X$。

实线性空间 $\mathbb R^n$ 与复线性空间 $\mathbb C^n$ 的基各含 $n$ 个向量。

### 定义 (平移) @33

对线性空间 $X$ 的子集 $E$ 与向量 $x$，定义平移 $x+E=\{x+y:y\in E\}$。

### 命题 (平移的运算性质) @33

平移保持包含、并、交和差：若 $E\subseteq F$，则 $x+E\subseteq x+F$；并且
$$x+\bigcup_{i\in I}E_i=\bigcup_{i\in I}(x+E_i),\quad
x+\bigcap_{i\in I}E_i=\bigcap_{i\in I}(x+E_i),\quad
x+(E\setminus F)=(x+E)\setminus(x+F).$$
平移满足结合律 $x+(y+E)=(x+y)+E$。凸集的平移仍凸；线性子空间的平移不一定是线性子空间。
