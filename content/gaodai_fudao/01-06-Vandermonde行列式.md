---
chapter: 1
chapter_title: 行列式
section: "1.6"
section_title: Vandermonde 行列式
pages: "24–27"
---

### 注 (Vandermonde 模板) @24

Vandermonde 行列式不仅是常用模板，在后续章节还有重要应用。本节几个行列式都可归结为它来计算，但通常需要一定技巧：或提公因子、或消去低次项、或用三角恒等式变形。

### 命题 (Vandermonde 公式) @24

$$V_n=\begin{vmatrix}
1&x_1&\cdots&x_1^{n-1}\\
1&x_2&\cdots&x_2^{n-1}\\
\vdots&\vdots&&\vdots\\
1&x_n&\cdots&x_n^{n-1}
\end{vmatrix}=\prod_{1\leqslant i<j\leqslant n}(x_j-x_i).$$

相邻两行相减可提出因子 $(x_j-x_i)$，归纳即得；它是本节各例的归结目标。

### 例 1.26 (齐次型 Vandermonde 行列式) @24

$$|A|=\begin{vmatrix}
a_1^{n-1}&a_1^{n-2}b_1&\cdots&b_1^{n-1}\\
a_2^{n-1}&a_2^{n-2}b_2&\cdots&b_2^{n-1}\\
\vdots&\vdots&&\vdots\\
a_n^{n-1}&a_n^{n-2}b_n&\cdots&b_n^{n-1}
\end{vmatrix}.$$

若所有 $a_i\neq0$，第 $i$ 行提出 $a_i^{n-1}$，余下是变量为 $b_i/a_i$ 的 Vandermonde 行列式，故 $|A|=\prod\limits_{i=1}^{n}a_i^{n-1}\prod\limits_{i<j}\Big(\dfrac{b_j}{a_j}-\dfrac{b_i}{a_i}\Big)=\prod\limits_{i<j}(a_ib_j-a_jb_i)$。若某个 $a_i=0$，按第 $i$ 行展开降为同型 $n-1$ 阶；若有两个 $a_i=a_j=0$，两行成比例，值为 $0$；各情形答案统一。

### 例 1.27 (多项式值行列式) @25

设 $f_k(x)=x^k+a_{k1}x^{k-1}+a_{k2}x^{k-2}+\cdots+a_{kk}$，求

$$\begin{vmatrix}
1&f_1(x_1)&f_2(x_1)&\cdots&f_{n-1}(x_1)\\
1&f_1(x_2)&f_2(x_2)&\cdots&f_{n-1}(x_2)\\
\vdots&\vdots&\vdots&&\vdots\\
1&f_1(x_n)&f_2(x_n)&\cdots&f_{n-1}(x_n)
\end{vmatrix}.$$

把 $f_k(x_i)$ 按 $x_i$ 的幂展开，利用列变换消去每列中最高次项以外的项，化为 Vandermonde 行列式，故其值为 $\prod\limits_{1\leqslant i<j\leqslant n}(x_j-x_i)$。

### 例 1.28 (余弦行列式) @25

求

$$|A|=\begin{vmatrix}
1&\cos\theta_1&\cos2\theta_1&\cdots&\cos(n-1)\theta_1\\
1&\cos\theta_2&\cos2\theta_2&\cdots&\cos(n-1)\theta_2\\
\vdots&\vdots&\vdots&&\vdots\\
1&\cos\theta_n&\cos2\theta_n&\cdots&\cos(n-1)\theta_n
\end{vmatrix}.$$

由 De Moivre 公式及二项式定理，$\cos k\theta$ 是 $\cos\theta$ 的多项式，最高次项 $\cos^k\theta$ 的系数为 $2^{k-1}$。把各列写成 $\cos\theta_j$ 的多项式，消去低次项并提出 $2$ 的幂，得 Vandermonde 行列式，故 $|A|=2^{\frac{(n-1)(n-2)}{2}}\prod\limits_{1\leqslant i<j\leqslant n}(\cos\theta_j-\cos\theta_i)$。

### 例 1.29 (正弦行列式) @26

求

$$|A|=\begin{vmatrix}
\sin\theta_1&\sin2\theta_1&\cdots&\sin n\theta_1\\
\sin\theta_2&\sin2\theta_2&\cdots&\sin n\theta_2\\
\vdots&\vdots&&\vdots\\
\sin\theta_n&\sin2\theta_n&\cdots&\sin n\theta_n
\end{vmatrix}.$$

用和差化积公式 $\sin k\theta-\sin(k-2)\theta=2\sin\theta\cos(k-1)\theta\ (k\geqslant2)$：依次将第 $k-2$ 列乘 $-1$ 加到第 $k$ 列（$k=n,n-1,\cdots,3$），提出每行的 $\sin\theta_i$ 及后 $n-1$ 列的公因子 $2$，剩下的是例 1.28 的行列式。故 $|A|=2^{\frac{n(n-1)}{2}}\prod\limits_{i=1}^{n}\sin\theta_i\prod\limits_{1\leqslant i<j\leqslant n}(\cos\theta_j-\cos\theta_i)$。

### 例 1.30 (n+1 个根蕴含零多项式) @26

设 $f(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0$，若 $f(x)$ 有 $n+1$ 个不同的根 $b_1,b_2,\cdots,b_{n+1}$，求证 $a_n=a_{n-1}=\cdots=a_0=0$。

把 $f(b_i)=0\ (1\leqslant i\leqslant n+1)$ 看成以 $a_0,a_1,\cdots,a_n$ 为未知量的齐次线性方程组，其系数行列式是 Vandermonde 行列式；$b_i$ 互不相同故行列式非零，由 Cramer 法则只有零解。
