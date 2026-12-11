---
chapter: 7
chapter_title: 相似标准型
section: "7.6"
section_title: Jordan 标准型的求法
pages: "383–391"
---

### 注 (求 Jordan 标准型的三种结构分析) @383

数字矩阵可直接用 $\lambda$-矩阵初等变换求法式；含未定元或只知部分不变量的矩阵，需先分析结构：算行列式因子（三角、类三角矩阵）、算极小多项式（定最大块的阶数）、算特征值的几何重数（定块的个数），三者配合通常足以定出标准型。

### 例 7.44 (秩与不变因子的对应) @383

设不变因子组为 $d_1(\lambda),\dots,d_n(\lambda)$ 且 $d_i\mid d_{i+1}$，$\lambda_0$ 是 $A$ 的特征值，求证 $\mathrm{r}(\lambda_0I_n-A)=r$ 的充要条件是 $(\lambda-\lambda_0)\nmid d_r(\lambda)$ 而 $(\lambda-\lambda_0)\mid d_{r+1}(\lambda)$。证法一：秩为 $r$ 即几何重数为 $n-r$，即恰有 $n-r$ 个不变因子被 $\lambda-\lambda_0$ 整除。证法二：代入例 7.23 的秩公式，由整除关系与余数定理定位转折处。

### 例 7.45 (限制变换的 Jordan 块个数) @384

设 $U$ 是 $V$ 的非零 $\varphi$-不变子空间，$\lambda_0$ 是 $\varphi|_U$ 的特征值，求证 $\varphi|_U$ 属于 $\lambda_0$ 的 Jordan 块个数不超过 $\varphi$ 的。块数等于几何重数，即线性无关特征向量的个数；$\varphi|_U$ 的 $r$ 个特征向量也是 $\varphi$ 的，故 $\varphi$ 的块数至少为 $r$。

### 例 7.46 (上三角全为 $a$ 的矩阵) @384

设 $A$ 的主对角线及上方元素全为 $a$（$a\neq0$），求证 $A$ 的 Jordan 标准型为 $J_n(a)$。解法一：由例 7.4 知行列式因子组为 $1,\dots,1,(\lambda-a)^n$。解法二：$A=a(I_n+N+\cdots+N^{n-1})$，$(A-aI_n)^{n-1}=a^{n-1}N^{n-1}\neq O$，极小多项式为 $(\lambda-a)^n$。解法三：$\mathrm{r}(aI_n-A)=n-1$，几何重数为 $1$。

### 例 7.47 (秩为 $1$ 的矩阵) @385

设 $n>1$，$\mathrm{r}(A)=1$，求 $A$ 的 Jordan 标准型。若 $\mathrm{tr}(A)\neq0$，标准型为 $\operatorname{diag}\{0,\dots,0,\mathrm{tr}(A)\}$；若 $\mathrm{tr}(A)=0$，为 $\operatorname{diag}\{0,\dots,0,J_2(0)\}$。解法一用 $|\lambda I_n-A|=\lambda^{n-1}(\lambda-\beta'\alpha)$ 与几何重数；解法二用极小多项式 $\lambda(\lambda-\mathrm{tr}(A))$；解法三直接数 Jordan 标准型的秩。

### 例 7.48 (秩为 $1$ 时幂等与幂零的判据) @385

设 $n>1$，$\mathrm{r}(A)=1$，求证 $A$ 是幂等矩阵的充要条件是 $\mathrm{tr}(A)=1$，$A$ 是幂零矩阵的充要条件是 $\mathrm{tr}(A)=0$。两种情形都可从例 7.47 的标准型直接读出。

### 例 7.49 (含参数的四阶矩阵) @385

设

$$A=\begin{pmatrix}1&0&0&0\\ a+2&1&0&0\\ 5&3&1&0\\ 7&6&b+4&1\end{pmatrix},$$

求 $A$ 的 Jordan 标准型。特征值全为 $1$。若 $\mathrm{r}(A-I_4)=3$ 则只有一个块，标准型为 $J_4(1)$；若 $\mathrm{r}(A-I_4)=2$ 则有两个块，再由 $(A-I_4)^2$ 是否为零区分：仅一个参数使秩降到 $2$ 时极小多项式为 $(\lambda-1)^3$，得 $\operatorname{diag}\{1,J_3(1)\}$；两个参数同时使秩降到 $2$ 时极小多项式为 $(\lambda-1)^2$，得 $\operatorname{diag}\{J_2(1),J_2(1)\}$。

### 例 7.50 ($J_n(0)^2$ 的标准型) @386

设 $J=J_n(0)$（$n\geq2$），求 $J^2$ 的 Jordan 标准型。$J^2$ 的特征值全为 $0$，$\mathrm{r}(J^2)=n-2$ 故有两个块；再由极小多项式定块的大小：$n=2m$ 时极小多项式为 $\lambda^m$，标准型为 $\operatorname{diag}\{J_m(0),J_m(0)\}$；$n=2m+1$ 时为 $\lambda^{m+1}$，标准型为 $\operatorname{diag}\{J_m(0),J_{m+1}(0)\}$。

### 例 7.51 ($cI_n+J^2$ 的标准型) @386

设 $A=cI_n+J^2$，其中 $J=J_n(0)$（即主对角线为 $c$、其上隔一格为 $1$ 的矩阵），求 $A$ 的 Jordan 标准型。由例 7.50，把每个块整体加 $c$ 即可：$n=2m$ 时为 $\operatorname{diag}\{J_m(c),J_m(c)\}$，$n=2m+1$ 时为 $\operatorname{diag}\{J_m(c),J_{m+1}(c)\}$。

### 例 7.52 ($k$ 阶 Jordan 块的个数公式) @387

设 $\lambda_0$ 是 $A$ 的特征值，求证值为 $\lambda_0$ 的 $k$ 阶 Jordan 块 $J_k(\lambda_0)$ 在 $A$ 的 Jordan 标准型中出现的个数为

$$N_k=\mathrm{r}((A-\lambda_0I_n)^{k-1})+\mathrm{r}((A-\lambda_0I_n)^{k+1})-2\,\mathrm{r}((A-\lambda_0I_n)^k),$$

其中约定 $\mathrm{r}((A-\lambda_0I_n)^0)=n$。化 $A$ 为 $J$ 后逐块算秩，$r_i\geq k$ 时 $\mathrm{r}((J_{r_i}(\lambda_i)-\lambda_0I_{r_i})^k)=r_i-k$，故两个秩差之差恰数出 $k$ 阶块的个数。

### 注 (秩完全决定 Jordan 标准型) @387

由例 7.52，$A$ 的标准型被诸非负整数 $\mathrm{r}((A-\lambda_iI_n)^j)$（$\lambda_i$ 取遍特征值，$1\leq j\leq n$）完全决定。故可不算不变因子或初等因子，只算这些秩也能定出标准型，并由此得到相似的判定准则。

### 例 7.53 (用秩判定相似) @388

设 $A,B$ 为 $n$ 阶矩阵，求证 $A$ 与 $B$ 相似的充要条件是对 $A$ 或 $B$ 的任一特征值 $\lambda_0$ 及任意 $1\leq k\leq n$ 都有 $\mathrm{r}((A-\lambda_0I_n)^k)=\mathrm{r}((B-\lambda_0I_n)^k)$。必要性显然；充分性由例 4.34 把 $k$ 推到 $n+1$，再用例 7.52 知各阶块的个数相同。

### 另解 (例 7.7 ：用秩判定) @388

原书标为「例 7.7 的证法 2」：特征值全为 $1$ 时 $A^k$ 与 $A$ 相似。由 $(A^k-I_n)^l=(A-I_n)^l(A^{k-1}+\cdots+I_n)^l$，而 $A^{k-1}+\cdots+I_n$ 的特征值全为 $k$ 故可逆，于是 $\mathrm{r}((A^k-I_n)^l)=\mathrm{r}((A-I_n)^l)$，用例 7.53 即得。

### 另解 (例 7.8 ：用秩判定) @388

原书标为「例 7.8 的证法 2」：特征值全为 $\pm1$ 时 $A^{-1}$ 与 $A$ 相似。由 $(A^{-1}-\lambda_0I_n)^l=(-\lambda_0)^lA^{-l}(A-\lambda_0I_n)^l$（$\lambda_0=\pm1$）知各次幂的秩相等，再用例 7.53。

### 例 7.54 (Jordan 块的整数幂) @388

设 $J=J_n(a)$，$a\neq0$，$m$ 为非零整数，求证 $J^m$ 的 Jordan 标准型为 $J_n(a^m)$。$m\geq1$ 时写 $J=aI_n+N$，展开得 $J^m=a^mI_n+\binom{m}{1}a^{m-1}N+\cdots$，$\mathrm{r}(J^m-a^mI_n)=n-1$，故只有一个块；$m=-1$ 同理；$m\leq-1$ 用 $J^m=(J^{-1})^{-m}$。取 $a=\pm1$ 即例 7.7、例 7.8 的第三种证法。

### 例 7.55 ($J_n(0)^m$ 的标准型) @389

设 $J=J_n(0)$，$m\geq1$，求 $J^m$ 的 Jordan 标准型。$m\geq n$ 时 $J^m=O$ 即为所求；$m<n$ 时写 $n=mq+r$（$0\leq r<m$），则 $\mathrm{r}((J^m)^k)=n-mk$（$k\leq q$）、$k\geq q+1$ 时为 $0$，代入例 7.52 得 $m-r$ 个 $J_q(0)$ 与 $r$ 个 $J_{q+1}(0)$。

### 例 7.56 (分块上三角的 Jordan 标准型) @389

设 $A$ 为 $m$ 阶、$B$ 为 $n$ 阶矩阵且无公共特征值，Jordan 标准型分别为 $J_1,J_2$，$C$ 为 $m\times n$ 矩阵，求证 $M=\begin{pmatrix}A&C\\O&B\end{pmatrix}$ 的 Jordan 标准型为 $\operatorname{diag}\{J_1,J_2\}$。证法一：因 $(f_i(\lambda),g_j(\lambda))=1$，可用 $\lambda$-矩阵初等变换消去 $C$，再用例 7.10 比较初等因子。证法二：矩阵方程 $AX-XB=C$ 有唯一解 $X_0$，用它作相似变换即可消去 $C$。

### 例 7.57 (消去非主对角块的应用) @390

设 $A$ 是分块下三角的 $4$ 阶矩阵，对角块的特征值为 $1,a+1$ 与 $2,2$，求 $A$ 的 Jordan 标准型。先算 $\mathrm{r}(A-I_4)$ 与 $(A-I_4)^j$ 的秩，再用例 7.56 消去非对角块，按 $a$ 是否为 $0,1$、$b$ 是否为 $0$ 分五种情形，分别得 $\operatorname{diag}\{1,a+1,J_2(2)\}$、$\operatorname{diag}\{J_2(1),2,2\}$、$\operatorname{diag}\{1,1,2,2\}$、$\operatorname{diag}\{1,J_3(2)\}$、$\operatorname{diag}\{1,2,J_2(2)\}$。
