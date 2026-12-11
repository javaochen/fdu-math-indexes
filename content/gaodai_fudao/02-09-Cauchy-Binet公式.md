---
chapter: 2
chapter_title: 矩阵
section: "2.9"
section_title: Cauchy-Binet 公式
pages: "91–95"
---

### 例 2.58 ($\cos(\alpha_i-\beta_j)$ 型矩阵) @91

设 $n\geqslant3$，$a_{ij}=\cos(\alpha_i-\beta_j)$。用 $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$ 把它拆成 $n\times2$ 与 $2\times n$ 之积：前者第 $i$ 行为 $(\cos\alpha_i,\sin\alpha_i)$，后者第 $j$ 列为 $(\cos\beta_j,\sin\beta_j)'$。因 $2<n$，Cauchy-Binet 公式右端为空和，故 $|A|=0$。

### 注 (例 2.52 的 $n\times2$ 分解另证) @92

同一矩阵改拆成 $n\times2$ 与 $2\times n$：第一因子第 $i$ 行为 $(1,x_i)$，第二因子两行为 $(1,\dots,1)$ 与 $(y_1,\dots,y_n)$。仍因 $n>2$ 而由 Cauchy-Binet 得 $|A|=0$。比 §2.8 的 $n$ 阶分解更省，零的来历一眼可见。

### 注 (例 1.24 的 Cauchy-Binet 证法) @92

$f_1,\dots,f_n$ 次数不超过 $n-2$，$a_1,\dots,a_n$ 任意。把 $(f_k(a_i))$ 写成 $n\times(n-1)$ 与 $(n-1)\times n$ 之积：前者第 $i$ 行为 $(1,a_i,\dots,a_i^{n-2})$，后者第 $k$ 列为 $f_k$ 的系数。阶数不够，行列式为零。

### 例 2.59 ($AA'$ 的主子式非负) @93

$A$ 为 $m\times n$ 实矩阵。若 $r\leqslant n$，由 Cauchy-Binet

$$AA'\binom{i_1\ i_2\ \cdots\ i_r}{i_1\ i_2\ \cdots\ i_r}=\sum_{1\leqslant j_1<\cdots<j_r\leqslant n}A\binom{i_1\ i_2\ \cdots\ i_r}{j_1\ j_2\ \cdots\ j_r}^2\geqslant0;$$

若 $r>n$，$AA'$ 的任一 $r$ 阶子式为零（秩不够），结论仍成立。

### 例 2.60 ($AA'=I_n$ 时的平方和) @93

$A$ 为 $n$ 阶方阵且 $AA'=I_n$，$1\leqslant i_1<\cdots<i_r\leqslant n$。对 $AA'=I_n$ 两边取 $r$ 阶主子式：右端单位阵该主子式为 $1$，左端按例 2.59 展开，即得

$$\sum_{1\leqslant j_1<\cdots<j_r\leqslant n}A\binom{i_1\ i_2\ \cdots\ i_r}{j_1\ j_2\ \cdots\ j_r}^2=1.$$

### 例 2.61 ($AB$ 与 $BA$ 的主子式之和) @93

$A$ 为 $m\times n$、$B$ 为 $n\times m$，$1\leqslant r\leqslant\min\{m,n\}$。对 $AB$ 的每个 $r$ 阶主子式用 Cauchy-Binet 展成二重和，交换求和次序并重排足标，即得 $BA$ 的 $r$ 阶主子式之和。$r=1$ 时退化为 $\mathrm{tr}(AB)=\mathrm{tr}(BA)$。

### 例 2.62 (Lagrange 恒等式) @94

设 $n\geqslant2$，则

$$\Big(\sum_{i=1}^{n}a_i^2\Big)\Big(\sum_{i=1}^{n}b_i^2\Big)-\Big(\sum_{i=1}^{n}a_ib_i\Big)^2=\sum_{1\leqslant i<j\leqslant n}(a_ib_j-a_jb_i)^2.$$

左边是二阶行列式 $\begin{vmatrix}\sum a_i^2&\sum a_ib_i\\ \sum a_ib_i&\sum b_i^2\end{vmatrix}$，其矩阵拆成 $2\times n$ 与 $n\times2$ 之积，用 Cauchy-Binet 展开成 $\sum_{i<j}\begin{vmatrix}a_i&a_j\\b_i&b_j\end{vmatrix}^2$。

### 例 2.63 (Cauchy-Schwarz 不等式) @94

$a_i,b_i$ 都是实数。由例 2.62，右端是平方和、非负，移项即得

$$\Big(\sum_{i=1}^{n}a_i^2\Big)\Big(\sum_{i=1}^{n}b_i^2\Big)\geqslant\Big(\sum_{i=1}^{n}a_ib_i\Big)^2.$$

全过程只用了"平方和非负"，没有任何估计。

### 例 2.64 (行列式的 Cauchy-Schwarz 型不等式) @94

$A,B$ 都是 $m\times n$ 实矩阵，则 $|AA'||BB'|\geqslant|AB'|^2$。若 $m>n$，这三个 $m$ 阶行列式对应的矩阵秩都不超过 $n<m$，故全为零；若 $m\leqslant n$，把三者分别用 Cauchy-Binet 写成 $\sum A(\cdot)^2$、$\sum B(\cdot)^2$、$\sum A(\cdot)B(\cdot)$，再对这三组数用例 2.63 即得。
