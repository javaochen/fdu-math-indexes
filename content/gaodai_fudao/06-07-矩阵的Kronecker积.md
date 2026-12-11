---
chapter: 6
chapter_title: 特征值
section: "6.7"
section_title: 矩阵的 Kronecker 积
pages: "341–347"
---

### 定义 (Kronecker 积) @341

设 $A=(a_{ij})$ 是 $m\times n$ 矩阵，$B$ 是 $k\times l$ 矩阵，则 $A$ 与 $B$ 的 Kronecker 积是 $mk\times nl$ 的分块矩阵

$$A\otimes B=\begin{pmatrix}a_{11}B&a_{12}B&\cdots&a_{1n}B\\a_{21}B&a_{22}B&\cdots&a_{2n}B\\\vdots&\vdots&&\vdots\\a_{m1}B&a_{m2}B&\cdots&a_{mn}B\end{pmatrix}.$$

它的几何意义是两个线性映射的张量积的表示矩阵，这也解释了它与张量积共用符号 $\otimes$。

### 例 6.98 (Kronecker 积的九条性质) @341

设下列运算都有意义，则：(1) 对加法双线性；(2) $(kA)\otimes B=k(A\otimes B)=A\otimes(kB)$；(3) $(A\otimes C)(B\otimes D)=(AB)\otimes(CD)$；(4) $(A\otimes B)\otimes C=A\otimes(B\otimes C)$；(5) $I_m\otimes I_n=I_{mn}$；(6) $(A\otimes B)'=A'\otimes B'$；(7) $A,B$ 可逆时 $(A\otimes B)^{-1}=A^{-1}\otimes B^{-1}$；(8) $|A\otimes B|=|A|^n|B|^m$；(9) $\mathrm{tr}(A\otimes B)=\mathrm{tr}(A)\mathrm{tr}(B)$。(3) 按分块乘法直算；(8) 先证 $|A\otimes I_n|=|A|^n$、$|I_m\otimes B|=|B|^m$，再用 (3)。

### 例 6.99 (Kronecker 积的秩) @343

设 $A,B$ 分别为 $m\times n$、$k\times l$ 矩阵，则 $\mathrm{r}(A\otimes B)=\mathrm{r}(A)\mathrm{r}(B)$。取可逆阵把 $A,B$ 分别化为相抵标准型，由性质 (7) 知 $P\otimes R$、$Q\otimes S$ 非异，再用性质 (3) 得 $(P\otimes R)(A\otimes B)(Q\otimes S)=(PAQ)\otimes(RBS)$，其秩为 $\mathrm{r}(A)\mathrm{r}(B)$。

### 例 6.100 (行满秩、列满秩的判定) @343

设 $A,B$ 分别为 $m\times n$、$k\times l$ 矩阵，则 $A\otimes B$ 行满秩（列满秩）$\iff$ $A,B$ 都行满秩（都列满秩）。由例 6.99 即得：$\mathrm{r}(A\otimes B)=\mathrm{r}(A)\mathrm{r}(B)$ 达到最大秩当且仅当两个因子都达到各自的满秩。

### 例 6.101 (Kronecker 积的特征值) @343

设 $A,B$ 分别是 $m,n$ 阶矩阵，特征值为 $\lambda_i$（$1\leqslant i\leqslant m$）与 $\mu_j$（$1\leqslant j\leqslant n$），则 $A\otimes B$ 的特征值为全部 $\lambda_i\mu_j$。由例 6.39 可取 $P,Q$ 使 $P^{-1}AP$、$Q^{-1}BQ$ 为上三角阵，其 Kronecker 积仍为上三角阵，主对角元依次为 $\lambda_i\mu_j$，且 $(P^{-1}AP)\otimes(Q^{-1}BQ)=(P\otimes Q)^{-1}(A\otimes B)(P\otimes Q)$。

### 例 6.102 ($\varphi(X)=AXB$ 的特征值) @343

设 $A,B$ 分别为 $m,n$ 阶，$V$ 是 $m\times n$ 矩阵全体，$\varphi(X)=AXB$。取 $V$ 的基 $E_{11},\dots,E_{mn}$，由 $\varphi(E_{ij})=AE_{ij}B=\sum_{k,l}a_{ki}b_{jl}E_{kl}$ 知 $\varphi$ 的表示矩阵为 $A\otimes B'$；由 $B'$ 与 $B$ 特征值相同及例 6.101，$\varphi$ 的特征值为 $\lambda_i\mu_j$。这是例 6.1 的推广。

### 例 6.103 ($\varphi(X)=AXB$ 是自同构的充要条件) @344

同上设 $\varphi(X)=AXB$，则 $\varphi$ 是线性自同构 $\iff$ $A,B$ 都可逆。证法三：$\varphi$ 的表示矩阵是 $A\otimes B'$，由性质 (8) $|A\otimes B'|=|A|^n|B|^m$，故自同构 $\iff$ 该矩阵可逆 $\iff$ $A,B$ 可逆。证法四：由例 6.102，自同构 $\iff$ 所有 $\lambda_i\mu_j\neq0$ $\iff$ 所有 $\lambda_i\neq0$ 且 $\mu_j\neq0$。

### 例 6.104 ($\varphi(X)=AXB$ 幂零的充要条件) @344

$\varphi$ 幂零 $\iff$ $A,B$ 至少有一个是幂零矩阵。充分性：设 $A^k=O$，则 $\varphi^k(X)=A^kXB^k=O$。必要性：若 $A,B$ 都非幂零，则存在 $i,j$ 使第 $i$ 列 $A^ke_i\neq0$、第 $j$ 行 $f_j'B^k\neq0$，于是 $\varphi^k(E_{ij})=(A^ke_i)(f_j'B^k)\neq O$；也可由表示矩阵 $A^k\otimes(B^k)'\neq O$ 或特征值 $\lambda_i^k\mu_j^k$ 不全为零得到。

### 另解 (例 6.57 ：用表示矩阵) @345

$\varphi(X)=AXA$ 在基础矩阵这组基下的表示矩阵是 $A\otimes A'$。$A$ 可对角化时取 $P$ 使 $P^{-1}AP=\Lambda$，则 $(P\otimes(P')^{-1})^{-1}(A\otimes A')(P\otimes(P')^{-1})=\Lambda\otimes\Lambda$ 为对角阵，故 $A\otimes A'$ 可对角化，$\varphi$ 也可对角化。

### 例 6.105 ($\varphi(X)=AX-XB$ 的特征值) @345

设 $A,B$ 分别为 $m,n$ 阶，特征值为 $\lambda_i,\mu_j$，$V$ 是 $m\times n$ 矩阵全体，$\varphi(X)=AX-XB$。在基础矩阵的基下 $\varphi$ 的表示矩阵为 $A\otimes I_n-I_m\otimes B'$；取 $P,Q$ 使 $P^{-1}AP$、$Q^{-1}B'Q$ 为上三角阵，则 $(P\otimes Q)^{-1}(\cdot)(P\otimes Q)$ 仍是上三角阵，主对角元依次为 $\lambda_i-\mu_j$，即为 $\varphi$ 的全部特征值。

### 另解 (例 6.91 ：表示矩阵可逆) @346

由例 6.105，$\varphi(X)=AX-XB$ 是自同构 $\iff$ 表示矩阵 $A\otimes I_n-I_m\otimes B'$ 可逆 $\iff$ 其特征值 $\lambda_i-\mu_j$ 全不为零 $\iff$ $A,B$ 没有公共特征值。由这一证法还可看出，例 6.91 的结论在一般数域 $\mathbb{F}$ 上同样成立。

### 例 6.106 (两个幂零矩阵给出的变换也幂零) @346

设 $A,B$ 分别为 $m,n$ 阶且都是幂零矩阵，$\varphi(X)=AX-XB$，求证 $\varphi$ 幂零。$A,B$ 的特征值全为零，由例 6.105 知 $\varphi$ 的特征值 $\lambda_i-\mu_j$ 全为零，故 $\varphi$ 幂零；也可直接用矩阵运算验证某个 $\varphi^k=0$。

### 例 6.107 ($AX-XA$ 幂零的充要条件) @346

设 $V$ 是 $n$ 阶矩阵全体，$\varphi(X)=AX-XA$，则 $\varphi$ 幂零 $\iff$ 存在 $\lambda_0\in\mathbb{C}$ 使 $A-\lambda_0I_n$ 幂零。$\varphi$ 幂零 $\iff$ 其特征值全为零，由例 6.105 这等价于所有 $\lambda_i-\lambda_j=0$，即 $A$ 的 $n$ 个特征值都等于某个 $\lambda_0$，也就等价于 $A-\lambda_0I_n$ 的特征值全为零。

### 另解 (例 6.58 ：用表示矩阵) @346

$\varphi(X)=AX-XA$ 的表示矩阵是 $A\otimes I_n-I_n\otimes A'$。$A$ 可对角化时取 $P$ 使 $P^{-1}AP=\Lambda$，则 $(P\otimes(P')^{-1})^{-1}(A\otimes I_n-I_n\otimes A')(P\otimes(P')^{-1})=\Lambda\otimes I_n-I_n\otimes\Lambda$ 为对角阵，故表示矩阵可对角化，$\varphi$ 也可对角化。

### 例 6.108 ($A\otimes I_n+I_n\otimes A$ 的可逆性) @347

设 $A=(a_{ij})$ 为 $n$ 阶矩阵，$g(\lambda)=|\lambda I_n+A|$，$B$ 是以 $a_{ij}I_n$（$i\neq j$）与 $a_{ii}I_n+A$ 为块的分块阵，则 $B$ 可逆 $\iff$ $g(A)$ 可逆。注意 $B=A\otimes I_n+I_n\otimes A$；取 $P$ 使 $P^{-1}AP$ 为上三角阵，则 $(P\otimes P)^{-1}B(P\otimes P)$ 是上三角阵，主对角元为 $\lambda_i+\lambda_j$，故 $|B|=\prod_{i,j}(\lambda_i+\lambda_j)=\prod_i g(\lambda_i)=|g(A)|$。
