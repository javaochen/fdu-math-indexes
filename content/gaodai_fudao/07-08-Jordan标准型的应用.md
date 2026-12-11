---
chapter: 7
chapter_title: 相似标准型
section: "7.8"
section_title: Jordan 标准型的应用
pages: "398–409"
---

### 例 7.65 (相似于幂零与可逆的分块对角阵) @398

设 $A$ 是 $n$ 阶复矩阵，则 $A$ 相似于分块对角阵 $\mathrm{diag}\{B,C\}$，其中 $B$ 幂零、$C$ 可逆。按零特征值与非零特征值把初等因子分组：零特征值的 Jordan 块 $J_r(0)$ 幂零，非零特征值的 $J_r(\lambda_0)$ 可逆，分别放入 $B,C$。即相似意义下复方阵归结为幂零与可逆两类。

### 注 (例 7.22 的第二种证法) @399

另证（数 Jordan 块）：从极小多项式 $m(\lambda)$ 分离出的初等因子中，形如 $\lambda^r$ 的至多一个，对应零特征值块 $J_r(0)$，其余初等因子对应非零特征值块，这些块都满秩。故 $\mathrm{r}(A)\geqslant\deg m(\lambda)-1$，即 $\deg m(\lambda)\leqslant\mathrm{r}(A)+1$。

### 例 7.66 (特征值处秩的严格递减) @399

设 $\lambda_0$ 是 $n$ 阶矩阵 $A$ 的特征值，代数重数为 $m$，属于 $\lambda_0$ 的最大 Jordan 块的阶数为 $k$，则

$$
\mathrm{r}(A-\lambda_0I_n)>\cdots>\mathrm{r}\big((A-\lambda_0I_n)^k\big)=\mathrm{r}\big((A-\lambda_0I_n)^{k+1}\big)=\cdots=n-m.
$$

证：$J_{r_i}(\lambda_i-\lambda_0)^j$ 在 $\lambda_i\neq\lambda_0$ 时秩恒为 $r_i$，在 $\lambda_i=\lambda_0$ 时秩为 $r_i-j\ (j<r_i)$，求和即得。

### 例 7.67 (初等因子次数大于 1 时的特征向量) @399

设 $\lambda_0$ 是 $n$ 阶复矩阵 $A$ 的特征值，且属于 $\lambda_0$ 的初等因子都是次数 $\geqslant2$ 的多项式，则 $\lambda_0$ 的任一特征向量 $\alpha$ 都可表为 $(A-\lambda_0I_n)\beta$。只需看单个 $J_n(\lambda_0)$：由 $A\alpha_1=\lambda_0\alpha_1$、$A\alpha_2=\alpha_1+\lambda_0\alpha_2$ 得 $\alpha_1=(A-\lambda_0I_n)\alpha_2$，一般情形由各块特征向量线性组合。

### 注 (例 7.67 结论的边界) @400

若 $\lambda_0$ 有一次初等因子，则存在特征向量不能表为 $A-\lambda_0I_n$ 的列向量的线性组合。极端例子是 $A=I_n$：特征值 $1$ 的初等因子全是一次，而 $A-I_n=O$。此例与例 7.40（可对角化的判定）有密切联系。

### 例 7.68 (秩的可加性) @400

设 $A,B$ 为 $n$ 阶矩阵，$AB=BA=O$，$\mathrm{r}(A)=\mathrm{r}(A^2)$，则 $\mathrm{r}(A+B)=\mathrm{r}(A)+\mathrm{r}(B)$。不妨设 $A=\mathrm{diag}\{A_0,A_1\}$ 为 Jordan 标准型；$\mathrm{r}(A)=\mathrm{r}(A^2)$ 迫使零特征值的块全是一阶，故 $A_0=O$。对 $B$ 相应分块，由 $AB=BA=O$ 及 $A_1$ 非异得 $B_{12}=B_{21}=B_{22}=O$，于是 $\mathrm{r}(A+B)=\mathrm{r}(B_{11})+\mathrm{r}(A_1)=\mathrm{r}(B)+\mathrm{r}(A)$。

### 另解 (例 6.32 的证法 3) @400

另证：设 $C=AB-BA$，$AC=CA$，$BC=CB$，证 $C$ 的特征值全为零。不妨设 $C=\mathrm{diag}\{J_1,\cdots,J_k\}$，$J_i$ 是同一特征值 $\lambda_i$ 的根子空间分块。由例 6.90 知 $A,B$ 有相同分块，$J_i=A_iB_i-B_iA_i$，两边取迹得 $n_i\lambda_i=\mathrm{tr}(A_iB_i)-\mathrm{tr}(B_iA_i)=0$，故 $\lambda_i=0$。

### 注 (矩阵方程 $AX-XB=C$ 的等价条件) @401

设 $A,B$ 分别为 $m,n$ 阶矩阵，$M_{m\times n}$ 上的线性变换定义为 $\varphi(X)=AX-XB$，则 (1) $\varphi$ 是单射；(2) $\varphi$ 是自同构；(3) 对给定 $C$ 存在唯一 $X_0$ 使 $\varphi(X_0)=C$，三者等价，且都等价于 $A,B$ 无公共特征值（例 6.91）。

### 例 7.69 (齐次矩阵方程只有零解) @401

设 $A,B$ 分别为 $m,n$ 阶矩阵，则 $AX=XB$ 只有零解的充要条件是 $A,B$ 没有公共特征值。不妨设 $B=J_n(\lambda_0)$，把 $X$ 按列分块，方程即

$$
A\alpha_1=\lambda_0\alpha_1,\quad A\alpha_2=\alpha_1+\lambda_0\alpha_2,\quad\cdots,\quad A\alpha_n=\alpha_{n-1}+\lambda_0\alpha_n.
$$

无公共特征值时 $\lambda_0$ 不是 $A$ 的特征值，逐个推出 $\alpha_i=0$；有公共特征值时取 $\alpha_1=\cdots=\alpha_{n-1}=0$、$\alpha_n=\alpha\neq0$ 即得非零解。

### 例 7.70 (非齐次矩阵方程的唯一解) @402

设 $A,B$ 分别为 $m,n$ 阶矩阵，$C$ 为 $m\times n$ 矩阵，则 $AX-XB=C$ 存在唯一解的充要条件是 $A,B$ 无公共特征值。$B=J_n(\lambda_0)$ 时方程等价于

$$
(A-\lambda_0I_n)\alpha_1=\beta_1,\quad (A-\lambda_0I_n)\alpha_i=\alpha_{i-1}+\beta_i\ (i\geqslant2).
$$

无公共特征值时 $A-\lambda_0I_n$ 可逆，可逐个唯一解出 $\alpha_i$；有公共特征值时或某步无解，或可叠加齐次解而有无穷多解。

### 算法 (计算矩阵的幂 $A^m$) @403

设 $A=PJP^{-1}$，$J=\mathrm{diag}\{J_{r_1}(\lambda_1),\cdots,J_{r_k}(\lambda_k)\}$。把 Jordan 块写成 $J_r(\lambda)=\lambda I_r+N$（$N=J_r(0)$ 幂零），则

$$
J_r(\lambda)^m=\lambda^mI_r+\mathrm{C}_m^1\lambda^{m-1}N+\cdots+\mathrm{C}_m^{r-1}\lambda N^{r-1},
$$

再拼成 $J^m$，由 $A^m=PJ^mP^{-1}$ 求出。关键是 $N^r=O$，展开式只有有限项。

### 注 (例 7.60 的推广：求 $A^m$) @403

例 7.60 已求出 $P$ 使 $P^{-1}AP=J=\mathrm{diag}\{-1,J_2(-1)\}$，其中

$$
A=\begin{pmatrix}2&6&-15\\1&1&-5\\1&2&-6\end{pmatrix}.
$$

这是上条算法的直接用例：$J$ 中非零特征值的块是二阶的，故 $N^2=O$；算出 $J^m$ 后由 $A^m=PJ^mP^{-1}$ 得

$$
A^m=(-1)^{m-1}\begin{pmatrix}3m-1&6m&-15m\\m&2m-1&-5m\\m&2m&-5m-1\end{pmatrix}.
$$

### 例 7.71 (2 阶矩阵的平方根) @403

求矩阵 $B$ 使 $A=B^2$，其中 $A=\begin{pmatrix}3&1\\-1&5\end{pmatrix}$。取 $P=\begin{pmatrix}1&0\\1&1\end{pmatrix}$，则 $P^{-1}AP=J_2(4)$；用待定元素法解 $C^2=J_2(4)$，得 $C=\pm\begin{pmatrix}2&\frac14\\0&2\end{pmatrix}$，于是 $B=PCP^{-1}=\pm\begin{pmatrix}\frac74&\frac14\\-\frac14&\frac94\end{pmatrix}$。平方根不唯一，$C$ 取两种符号即得两个解。

### 例 7.72 (非异矩阵存在任意次方根) @404

设 $A$ 为 $n$ 阶非异复矩阵，则对任一正整数 $m$ 存在 $n$ 阶矩阵 $B$ 使 $A=B^m$。对每个 Jordan 块 $J_{r_i}(\lambda_i)$ 取 $\mu_i^m=\lambda_i$，由例 7.54，$J_{r_i}(\mu_i)^m$ 相似于 $J_{r_i}(\lambda_i)$；把相似矩阵拼成分块 $C$ 使 $J=C^m$，再令 $B=PCP^{-1}$。

### 注 (奇异矩阵一般没有 $m$ 次方根) @404

上例结论对奇异矩阵一般不成立。取 $A=J_n(0)^{m-1}$，其中 $n=mq-r$，$m\geqslant2$，$0\leqslant r<m$，则不存在 $B$ 使 $A=B^m$。反证：$B$ 的特征值全为零，故 $B^n=O$，于是

$$
O=B^{n+r}=(B^m)^q=A^q=J_n(0)^{(m-1)q}\neq O,
$$

矛盾。

### 例 7.73 (对称矩阵乘积分解) @404

设 $A$ 为 $n$ 阶复矩阵，则存在 $n$ 阶复对称矩阵 $B,C$ 使 $A=BC$，且可指定 $B,C$ 中任一个为可逆矩阵。对 $J_r(\lambda_i)$ 用两种对称分解（7.13）（7.14），得 $J_r(\lambda_i)=R_iS_i=S_iT_i$，其中 $R_i,S_i,T_i$ 对称、$S_i$ 可逆；拼成分块后 $J=ST$，$A=PJP^{-1}=(PSP')\big((P^{-1})'TP^{-1}\big)$。

### 例 7.74 (复对称矩阵的合同相似) @405

设 $A$ 为 $n$ 阶复矩阵，则存在 $n$ 阶非异复对称矩阵 $Q$ 使 $Q^{-1}AQ=A'$。沿用上例记号，$S_i$ 是非异对称矩阵且 $S_i^2=I$，故 $J_r(\lambda_i)=S_iJ_r(\lambda_i)'S_i$；拼成 $J=SJ'S$ 后

$$
A=PJP^{-1}=PSP'A'(PSP')^{-1},
$$

取 $Q=PSP'$ 即可。

### 例 7.75 (幂零矩阵的指数与 $I+A$ 相似) @406

设 $A$ 为 $n$ 阶幂零矩阵，则 $e^A$ 与 $I_n+A$ 相似。先看单个块：

$$
e^{J_r(0)}=I_r+J_r(0)+\frac{1}{2!}J_r(0)^2+\cdots+\frac{1}{(r-1)!}J_r(0)^{r-1},
$$

其特征值全为 $1$，几何重数为 $r-\mathrm{r}\big(e^{J_r(0)}-I_r\big)=1$，故 Jordan 标准型是 $J_r(1)=I_r+J_r(0)$；拼块后再对 $A=PJP^{-1}$ 作共轭。

### 注 (例 7.75 的第二种证法) @406

另证：$A$ 幂零时 $I_n+A$ 与 $e^A=I_n+A+\cdots+\frac{1}{(n-1)!}A^{n-1}$ 的特征值全为 $1$，且 $\mathrm{r}\big((e^A-I_n)^k\big)=\mathrm{r}(A^k)\ (k\geqslant1)$，故两者的 Jordan 块阶数分布相同，从而相似（例 7.53）。

### 例 7.76 (用 Jordan 块构造 71 阶方阵) @407

证明存在 $71$ 阶实方阵 $A$，使

$$
A^{70}+A^{69}+\cdots+A+I_{71}=B,\qquad
B=\begin{pmatrix}2019&2018&\cdots&1949\\&2019&\ddots&\vdots\\&&\ddots&2018\\&&&2019\end{pmatrix}.
$$

令 $f(x)=x^{70}+\cdots+x+1$，由 $f(1)<2019<f(2)$ 知 $f(x)=2019$ 在 $(1,2)$ 内有实根 $\lambda_0$。$f(J_{71}(\lambda_0))$ 与 $B$ 的对角元全为 $2019$、上次对角元分别为 $f'(\lambda_0)>0$ 与 $2018$，都只含一个 Jordan 块 $J_{71}(2019)$，故在复数域上相似；两者都是实矩阵，由相似在基域扩张下不变知它们实相似，即存在非异实矩阵 $P$ 使 $B=P^{-1}f(J_{71}(\lambda_0))P$，令 $A=P^{-1}J_{71}(\lambda_0)P$ 即得。

### 例 7.77 (四阶实矩阵的 $m$ 次方根) @407

设 $a,b$ 为实数，$b\neq0$，证明对任意正整数 $m$ 存在四阶实方阵 $A$，使

$$
A^m=B=\begin{pmatrix}a&b&2&0\\-b&a&2&0\\0&0&a&b\\0&0&-b&a\end{pmatrix}.
$$

$B$ 的特征多项式为 $\big((\lambda-a)^2+b^2\big)^2$，用行列式因子、极小多项式或几何重数都可得 $B$ 的 Jordan 标准型为 $\mathrm{diag}\{J_2(a+bi),J_2(a-bi)\}$。取 $(c+di)^m=a+bi$，把 $B$ 中的 $a,b$ 换成 $c,d$、耦合项取 $1$ 或 $2$，构造四阶实矩阵 $C$，则 $C^m$ 与 $B$ 相似，再取 $A=P^{-1}CP$。
