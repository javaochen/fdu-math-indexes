---
chapter: 6
chapter_title: 特征值
section: "6.6"
section_title: 极小多项式与 Cayley-Hamilton 定理
pages: "331–341"
---

### 注 (极小多项式与 Cayley-Hamilton 定理的地位) @331

极小多项式是相似不变量，也是不变因子组中最大的那个；$A$ 可对角化 $\iff$ 其极小多项式无重根。与代数数的极小多项式不同，矩阵的极小多项式不必不可约——两个非零矩阵之积可以是零矩阵。Cayley-Hamilton 定理说任一矩阵适合其特征多项式，它把矩阵论与多项式论连起来，本节围绕这两件工具展开。

### 例 6.75 ($\mathbb{F}[A]$ 的维数等于极小多项式的次数) @331

设 $A$ 的极小多项式为 $m(x)$，$\deg m=d$。$\mathbb{F}[A]=\{f(A)\}$ 对加法与数乘封闭，是子空间；由带余除法 $f=mq+r$、$\deg r<d$ 知 $f(A)=r(A)$，故 $I_n,A,\dots,A^{d-1}$ 张成 $\mathbb{F}[A]$；若它们线性相关，则存在次数小于 $d$ 的非零多项式使 $g(A)=O$，与极小性矛盾。故 $\dim\mathbb{F}[A]=d$。

### 例 6.76 (相似与转置保持极小多项式) @332

(1) 设 $B=P^{-1}AP$，$m,n$ 分别是 $A,B$ 的极小多项式。则 $m(B)=P^{-1}m(A)P=O$，故 $n\mid m$；同法得 $m\mid n$，故 $m=n$。(2) 由 $m(A)=O$ 转置得 $m(A')=O$，故 $n\mid m$，同法得 $m\mid n$。

### 例 6.77 (分块对角阵的极小多项式是最小公倍式) @332

设 $A=\mathrm{diag}\{A_1,\dots,A_k\}$，$A_i$ 的极小多项式为 $m_i(x)$，$g$ 为诸 $m_i$ 的最小公倍式。则 $g(A_i)=O$ 给出 $g(A)=O$，故 $m\mid g$；又 $m(A)=O$ 给出各 $m(A_i)=O$，故 $m_i\mid m$，从而 $g\mid m$。于是 $m=g$。

### 例 6.78 (可对角化矩阵的极小多项式) @332

设 $A$ 可对角化，$\lambda_1,\dots,\lambda_k$ 是其全体不同的特征值。取 $P$ 使 $P^{-1}AP=\mathrm{diag}\{B_1,\dots,B_k\}$，其中 $B_i=\lambda_iI$ 为纯量矩阵，其极小多项式为 $x-\lambda_i$；由例 6.76、6.77 得 $m(x)=[x-\lambda_1,\dots,x-\lambda_k]=(x-\lambda_1)\cdots(x-\lambda_k)$。

### 例 6.79 (特征值是极小多项式的根) @333

设 $m(x)$ 是 $A$ 的极小多项式，$\lambda_0$ 是 $A$ 的特征值。由 $m(A)=O$ 及例 6.12 得 $m(\lambda_0)=0$，再由余数定理即得 $(x-\lambda_0)\mid m(x)$。

### 例 6.80 ($m$ 与 $f$ 的根集相同) @333

设 $m,f$ 分别是极小多项式与特征多项式。由例 6.79，$f$ 的根都是 $m$ 的根；又由 Cayley-Hamilton 定理与极小多项式的性质有 $m\mid f$，故 $m$ 的根也都是 $f$ 的根。因此不计重数时二者有相同的根。

### 例 6.81 ($f$ 整除 $m$ 的 $n$ 次方) @333

设 $m,f$ 分别是 $n$ 阶矩阵 $A$ 的极小多项式与特征多项式，求证 $f\mid m^n$。由例 6.80 二者根集相同，而 $n$ 阶矩阵的特征值重数之和为 $n$，每个根在 $f$ 中的重数不超过 $n$，在 $m^n$ 中恰有 $n$ 重，故 $f\mid m^n$。

### 例 6.82 (秩一矩阵的极小多项式) @333

设 $n>1$ 阶矩阵 $A$ 的秩为 $1$，则 $m(x)=x^2-\mathrm{tr}(A)x$。由例 6.74 知 $A$ 适合此式；$A$ 不可能适合 $x$（秩为 $1$）；若适合 $x-\mathrm{tr}(A)$，则 $A=\mathrm{tr}(A)I_n$ 是纯量矩阵，秩只能是 $0$ 或 $n$，矛盾。故极小多项式就是它。

### 例 6.83 (无公共特征值的三种等价说法) @333

设 $f,m$ 与 $g,n$ 分别是 $A,B$ 的特征多项式与极小多项式，则下列条件等价：(1) $A,B$ 无公共特征值；(2) $(f,g)=1$、$(f,n)=1$、$(m,g)=1$、$(m,n)=1$ 之一成立；(3) $f(B)$、$m(B)$、$g(A)$、$n(A)$ 之一可逆。由例 6.80 知 (2) 中各条件等价，而 (2)$\iff$(1) 由根集相同得到；(2)$\Rightarrow$(3) 用组合式代入 $B$ 或 $A$；(3)$\Rightarrow$(1) 用特征值的函数值。

### 例 6.84 ($g(A)$ 可逆的充要条件) @334

设 $f,m$ 分别是 $A$ 的特征多项式与极小多项式，则 $g(A)$ 可逆 $\iff$ $(f,g)=1$ 或 $(m,g)=1$。充分性与例 6.83 的 (2)$\Rightarrow$(3) 同理：由 $fu+gv=1$ 代入 $A$ 得 $g(A)v(A)=I_n$；必要性由 (3)$\Rightarrow$(1) 同理，若 $(f,g)\neq1$ 则存在公共根 $\lambda_0$，$g(\lambda_0)=0$ 使 $g(A)$ 奇异。

### 例 6.85 ($A$ 可逆等价于极小多项式常数项非零) @334

设 $m(x)=x^k+b_{k-1}x^{k-1}+\cdots+b_0$。若 $A$ 可逆，则由 $m\mid f$ 知 $m(0)$ 整除 $f(0)=(-1)^n|A|\neq0$，故 $b_0\neq0$。反之若 $b_0\neq0$，由 $m(A)=O$ 得 $A(A^{k-1}+\cdots+b_1I_n)=-b_0I_n$，故 $A$ 可逆。

### 例 6.86 (逆矩阵是 $A$ 的多项式) @334

设 $A$ 可逆，特征多项式为 $f(x)=x^n+a_1x^{n-1}+\cdots+a_n$，则 $a_n=(-1)^n|A|\neq0$。由 $f(A)=O$ 得 $A\left(-\frac1{a_n}(A^{n-1}+a_1A^{n-2}+\cdots+a_{n-1}I_n)\right)=I_n$，故 $A^{-1}=-\frac1{a_n}(A^{n-1}+a_1A^{n-2}+\cdots+a_{n-1}I_n)$，它是 $A$ 的 $n-1$ 次多项式。求逆由此不必再做初等变换，只需读出特征多项式的系数。

### 例 6.87 (伴随矩阵是 $A$ 的多项式) @335

设 $A$ 为 $n$ 阶矩阵，求证 $A^*=h(A)$，其中 $h$ 是 $n-1$ 次多项式。$A$ 可逆时由例 6.86 得 $A^*=|A|A^{-1}=(-1)^{n-1}(A^{n-1}+a_1A^{n-2}+\cdots+a_{n-1}I_n)$，取 $h$ 为右端即得；一般情形用摄动法：取有理数列 $t_k\to0$ 使 $t_kI_n+A$ 可逆，对每个 $k$ 用上式，两边元素都是 $t_k$ 的多项式，令 $t_k\to0$ 即得。

### 例 6.88 ($AX=XB$ 只有零解) @335

设 $A$ 为 $m$ 阶、$B$ 为 $n$ 阶矩阵，无公共特征值，则 $AX=XB$ 只有零解。证法一：设 $f$ 是 $A$ 的特征多项式，由 $AX=XB$ 得 $O=f(A)X=Xf(B)$，而 $f(B)$ 可逆（例 6.83），故 $X=O$。证法二：若 $X\neq O$ 且 $\mathrm{r}(X)=r\geqslant1$，由例 6.23 知 $A,B$ 至少有 $r$ 个公共特征值，矛盾。

### 例 6.89 (特征值全正且平方相等则矩阵相等) @336

设 $A,B$ 的特征值全部大于零且 $A^2=B^2$，求证 $A=B$。由 $A^2=B^2$ 得 $A(A-B)=(A-B)(-B)$，即 $A-B$ 是 $AX=X(-B)$ 的解；$A$ 的特征值全正、$-B$ 的全为负，二者无公共特征值，由例 6.88 得 $A-B=O$。

### 例 6.90 (与分块对角阵交换的矩阵也分块对角) @336

设 $A=\mathrm{diag}\{A_1,\dots,A_m\}$，各 $A_i$ 两两没有公共特征值，$AB=BA$。按 $A$ 的方式把 $B$ 分块为 $(B_{ij})$，由 $AB=BA$ 得 $A_iB_{ij}=B_{ij}A_j$；$i\neq j$ 时 $A_i,A_j$ 无公共特征值，由例 6.88 得 $B_{ij}=O$，故 $B=\mathrm{diag}\{B_{11},\dots,B_{mm}\}$。

### 例 6.91 ($AX-XB$ 型变换是自同构的充要条件) @336

设 $V$ 是 $m\times n$ 矩阵全体，$\varphi(X)=AX-XB$，则 $\varphi$ 是线性自同构 $\iff$ $A,B$ 没有公共特征值。无公共特征值时由例 6.88 知 $\varphi$ 单射，从而是自同构。若有公共特征值 $\lambda_0$，取 $\alpha,\beta$ 使 $A\alpha=\lambda_0\alpha$、$B'\beta=\lambda_0\beta$，则 $\alpha\beta'\neq O$ 而 $\varphi(\alpha\beta')=\lambda_0\alpha\beta'-\lambda_0\alpha\beta'=O$，$\varphi$ 非单射。

### 例 6.92 ($A'B+BA=C$ 的唯一实对称解) @337

设实矩阵 $A$ 的特征值全为正实数，$C$ 为实对称阵，求证存在唯一的实对称 $B$ 使 $A'B+BA=C$。考虑方程 $A'X-X(-A)=C$：$A'$ 的特征值全正、$-A$ 的全为负，无公共特征值，由例 6.91 有唯一解 $B$；又 $\bar B,B'$ 也是解，由唯一性得 $B=\bar B$、$B=B'$，故 $B$ 实对称。

### 另解 (例 6.70 ：用矩阵方程消去 $C$) @337

由例 6.91，$AX-XB=C$ 有唯一解 $X_0$，于是 $\begin{pmatrix}I_m&X_0\\O&I_n\end{pmatrix}\begin{pmatrix}A&C\\O&B\end{pmatrix}\begin{pmatrix}I_m&-X_0\\O&I_n\end{pmatrix}=\begin{pmatrix}A&O\\O&B\end{pmatrix}$，即 $M$ 相似于分块对角阵；再由例 6.68 知 $M$ 可对角化。与原来用秩与重数的证法相比，这一证法只解一个线性方程。

### 例 6.93 (互素多项式对应的核是直和) @337

设 $\sigma=f(\varphi)$、$\tau=g(\varphi)$，$C$ 是 $f$ 的友阵，且 $g(C)$ 可逆，求证 $\mathrm{Ker}\,\sigma\tau=\mathrm{Ker}\,\sigma\oplus\mathrm{Ker}\,\tau$。$C$ 的特征多项式就是 $f$，故 $g(C)$ 可逆给出 $(f,g)=1$；再把例 5.78 的论证照搬：由 $fu+gv=1$ 分解恒等映射，验证两核之和为整个核、交为零。

### 例 6.94 (特征多项式的互素分解诱导直和分解) @338

设 $\varphi$ 的特征多项式 $f=f_1f_2$，$f_1,f_2$ 互素首一，$V_i=\mathrm{Ker}\,f_i(\varphi)$。则 (1) $V_1,V_2$ 是 $\varphi$-不变子空间且 $V=V_1\oplus V_2$；(2) $V_1=\mathrm{Im}\,f_2(\varphi)$、$V_2=\mathrm{Im}\,f_1(\varphi)$；(3) $\varphi|_{V_i}$ 的特征多项式是 $f_i$。(1) 由 $f(\varphi)=O$ 与例 5.78；(2) 由 $\mathrm{Im}\subseteq\mathrm{Ker}$ 与维数公式；(3) 由 $f=f_1f_2=g_1g_2$、$g_i$ 的根都是 $f_i$ 的根以及 $f_1,f_2$ 无公共根。

### 注 (根子空间与极小多项式的推广) @338

例 6.94 说明特征多项式的互素分解可诱导全空间的直和分解；在复数域上取标准分解即得根子空间分解，进一步得到循环子空间分解，这是 Jordan 标准型的几何来源。该结论还可推广：只要求 $\varphi$ 适合某个多项式（如极小多项式），(1)(2) 仍成立，且 $\varphi|_{V_i}$ 的极小多项式就是 $m_i$。

### 例 6.95 (列满秩条件的一个推广) @339

设 $A$ 为 $n$ 阶、$C$ 为 $k\times n$ 矩阵，且对任意 $\lambda\in\mathbb{C}$，$(A-\lambda I_n;\,C)$ 列满秩。求证对任意 $\lambda$，$(C;\,C(A-\lambda I_n);\,\dots;\,C(A-\lambda I_n)^{n-1})$ 也列满秩。等价于相应齐次方程组只有零解：由 $Cx=0,\dots,C(A-\lambda I_n)^{n-1}x=0$ 得 $Cg(A)x=0$ 对一切次数小于 $n$ 的 $g$ 成立；取特征多项式 $f$ 并由 Cayley-Hamilton，逐次剥离因子 $(A-\lambda_iI_n)$，最终得 $x=0$。

### 例 6.96 (循环子空间型的分块上三角化) @340

设 $B$ 为 $n\times m$ 矩阵，$(B,AB,\dots,A^{n-1}B)$ 的秩为 $r$。取其中列向量的极大无关组并扩充为 $\mathbb{F}^n$ 的基，令 $P$ 为这些向量组成的矩阵，则 $P^{-1}AP=\begin{pmatrix}A_{11}&A_{12}\\O&A_{22}\end{pmatrix}$、$P^{-1}B=\begin{pmatrix}B_1\\O\end{pmatrix}$，其中 $A_{11}$ 为 $r$ 阶。关键是由 Cayley-Hamilton 得 $A^nB$ 是 $B,AB,\dots,A^{n-1}B$ 的线性组合。

### 例 6.97 (由迹递推生成零矩阵) @340

设 $A_1=A$、$p_k=-\frac1k\mathrm{tr}(A_k)$、$A_{k+1}=A(A_k+p_kI_n)$，求证 $A_{n+1}=O$。记幂和 $s_k=\mathrm{tr}(A^k)$、初等对称多项式 $\sigma_k$，则特征多项式为 $\lambda^n-\sigma_1\lambda^{n-1}+\cdots+(-1)^n\sigma_n$；归纳证明 $p_k=(-1)^k\sigma_k$，归纳步用 Newton 公式，最后由 Cayley-Hamilton 得 $A_{n+1}=f(A)A=O$。
