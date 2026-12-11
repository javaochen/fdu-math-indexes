---
chapter: 9
chapter_title: 内积空间
section: "9.3"
section_title: Gram-Schmidt 正交化方法和正交补空间
pages: "501–509"
---

### 算法 (Gram-Schmidt 正交化) @501

从基 $\{u_1,\dots,u_n\}$ 出发：先令 $v_1=u_1$，再取

$$v_k=u_k-\sum_{j=1}^{k-1}\frac{(u_k,v_j)}{\|v_j\|^2}v_j,$$

即减去 $u_k$ 在已得正交向量上的投影；最后令 $w_k=v_k/\|v_k\|$ 得标准正交基。三组基满足 $(u_1,\dots,u_n)=(v_1,\dots,v_n)B=(w_1,\dots,w_n)C$，其中 $B$ 是主对角元全为 $1$ 的上三角阵，$C$ 是主对角元全为正实数的上三角阵。

### 命题 (Gram 矩阵的两种三角分解) @502

设 $A,D$ 分别是 $(u_1,\dots,u_n)$、$(v_1,\dots,v_n)$ 的 Gram 矩阵，$D$ 为对角阵，则由例 9.3 得

$$A=B'DB=C'C,$$

这正是例 8.12 的两种分解且分解唯一。因此 $B'DB$ 对应正交化过程，Cholesky 分解 $C'C$ 对应正交化加标准化，二者与正交基一一对应。

### 命题 (Bessel 不等式与到子空间的距离) @502

设 $\{w_1,\dots,w_k\}$ 是子空间 $W$ 的标准正交基，令 $w=\sum_{i=1}^k(u,w_i)w_i$，$v=u-w$，则 $v\perp W$、$u=v+w$ 且 $\|u\|^2=\|v\|^2+\|w\|^2$。于是 (1) $\|u\|^2\geqslant\sum_{i=1}^k|(u,w_i)|^2$；(2) $u$ 到 $W$ 的距离 $\min_{x\in W}\|u-x\|=\|v\|$，即垂足给出的逼近最优。

### 例 9.11 (Legendre 多项式作为标准正交基) @502

在 $\mathbb R[x]_n$（内积 $\int_{-1}^1fg\,\mathrm{d}x$）中取 $u_0=1$，$u_k=\dfrac{\mathrm{d}^k}{\mathrm{d}x^k}\big[(x^2-1)^k\big]$，$m_k=\sqrt{\dfrac{2^{k+1}k!(2k)!}{(2k+1)!!}}$，求证从 $1,x,\dots,x^n$ 正交化所得标准正交基是 $\{u_k/m_k\}$。分部积分给出 $(u_k,x^j)=0\ (j<k)$ 与 $\|u_k\|^2=m_k^2$，再用 Cholesky 分解的唯一性对齐。

### 例 9.12 (用 Legendre 多项式作最佳平方逼近) @503

在 $\mathbb R[x]_3$ 中求 $\min_{f}\int_{-1}^1(\mathrm{e}^x-f(x))^2\mathrm{d}x$。由 Gram-Schmidt 的几何意义，最优 $f=\sum_{i=0}^3(\mathrm{e}^x,w_i)w_i$，其中 $w_i$ 为例 9.11 的前四个基向量；逐个算出 $(\mathrm{e}^x,w_i)$ 后作差，最小值约为 $0.00002228887$。

### 例 9.13 (QR 分解的存在唯一性) @503

设 $A$ 是 $n$ 阶实（复）矩阵，求证 $A=QR$，$Q$ 正交（酉），$R$ 是主对角元非负的上三角阵；$A$ 可逆时分解唯一。对列向量正交化，由 $u_k=\sum_{j<k}(u_k,w_j)w_j+\|v_k\|w_k$ 得 $A=(w_1,\dots,w_n)R$（$v_k=0$ 时 $w_k=0$，再用标准正交基补足）；唯一性由 $Q^{-1}Q_1=RR_1^{-1}$ 既是正交阵又是上三角阵推出。

### 注 (例 8.12 和例 8.78 的另证：用 QR 分解) @504

$A$ 半正定则 $A=P'P$，对 $P$ 作 QR 分解 $P=QC$，得 $A=C'(Q'Q)C=C'C$，即 (3) 成立。再由 $C=(c_{ij})$：$c_{ii}=0$ 时第 $i$ 行全为零；令 $D=\operatorname{diag}\{c_{11}^2,\dots,c_{nn}^2\}$，$c_{ii}>0$ 时取 $b_{ij}=c_{ij}/c_{ii}$，$c_{ii}=0$ 时取 $b_{ij}=\delta_{ij}$，则 $B$ 主对角元全为 $1$ 且 $A=B'DB$。(2)$\Rightarrow$(1)、(3)$\Rightarrow$(1) 显然。

### 注 (Cholesky 分解与 QR 分解等价) @505

上一条是由 QR 推 Cholesky。反之对非异 $A$，$A'A$ 正定，设 $A'A=R'R$ 为 Cholesky 分解，令 $Q=AR^{-1}$，则 $Q'Q=(R')^{-1}(A'A)R^{-1}=I_n$，故 $A=QR$。几何上两种分解都等价于 Gram-Schmidt 正交化与标准化，等价性是自然的。

### 例 9.14 (任一 m 阶半正定阵可实现为向量组的 Gram 矩阵) @505

设 $V$ 是 $n$ 维欧氏空间，$A$ 是 $m$ 阶半正定实对称阵，$\mathrm{r}(A)=r\leqslant n$，求证存在 $\alpha_1,\dots,\alpha_m\in V$ 使其 Gram 矩阵为 $A$。由秩 $r$ 的半正定性，$A=T'T$（$T$ 为 $r\times m$ 阵）；取标准正交基 $e_1,\dots,e_n$，令 $(\alpha_1,\dots,\alpha_m)=(e_1,\dots,e_r)T$，则 $G=T'T=A$。

### 例 9.15 (正交化不改变 Gram 行列式) @506

设 $u_1,\dots,u_m$ 线性无关，经 Gram-Schmidt 化为正交组 $v_1,\dots,v_m$，求证

$$|G(u_1,\dots,u_m)|=|G(v_1,\dots,v_m)|=\|v_1\|^2\|v_2\|^2\cdots\|v_m\|^2.$$

由 $(u_1,\dots,u_m)=(v_1,\dots,v_m)B$（$B$ 主对角元全为 $1$ 的上三角阵）得 $G(u)=B'G(v)B$，而 $G(v)$ 是对角阵，两边取行列式即可。

### 例 9.16 (Gram 行列式不超过长度平方之积) @506

求证 $0\leqslant|G(u_1,\dots,u_m)|\leqslant\|u_1\|^2\|u_2\|^2\cdots\|u_m\|^2$，右端取等的充要条件是 $u_i$ 两两正交或某个 $u_i=0$。左端由半正定性。右端：$G$ 非正定时 $|G|=0$ 且某 $u_i=0$；$G$ 正定时正交化得 $\|u_i\|^2=\|v_i\|^2+\sum_{j<i}(u_i,v_j)^2/\|v_j\|^2\geqslant\|v_i\|^2$，再用例 9.15。

### 例 9.17 (Hadamard 不等式) @507

设 $A=(a_{ij})$ 是 $n$ 阶实矩阵，求证

$$|\det A|^2\leqslant\prod_{j=1}^n\sum_{i=1}^n a_{ij}^2.$$

把 $A$ 的列向量 $u_1,\dots,u_n$ 看成 $\mathbb R^n$ 标准内积下的向量组，则 $G=A'A$，由例 9.16 得 $|A|^2=|G|\leqslant\prod_j\|u_j\|^2=\prod_j\sum_i a_{ij}^2$。

### 注 (Hadamard 不等式的其他来源与复情形) @507

(1) 例 9.16、9.17 也可由例 8.68 直接得到；由此还可证：若 $|a_{ij}|\leqslant M$，则 $|\det A|\leqslant M^n\cdot n^{n/2}$。(2) 两结论对复内积空间也成立，但证明有两处需微调；对复矩阵同样有 $|\det A|^2\leqslant\prod_{j=1}^n\sum_{i=1}^n|a_{ij}|^2$。

### 例 9.18 (正交补的四条运算性质) @507

设 $U_1,U_2,U$ 是 $n$ 维内积空间的子空间，求证：(1) $(U^\perp)^\perp=U$；(2) $(U_1+U_2)^\perp=U_1^\perp\cap U_2^\perp$；(3) $(U_1\cap U_2)^\perp=U_1^\perp+U_2^\perp$；(4) $V^\perp=0$，$0^\perp=V$。(1) 用 $V=U^\perp\oplus(U^\perp)^\perp$ 比维数；(2) 反向把 $\beta=\beta_1+\beta_2$ 代入 $(\alpha,\beta)$；(3) 对 (1)(2) 取正交补。

### 例 9.19 (子集的正交补与其二次正交补) @508

设 $S$ 是 $n$ 维内积空间 $V$ 的子集，求证：(1) $S^\perp=\{\alpha\in V\mid(\alpha,S)=0\}$ 是子空间；(2) $(S^\perp)^\perp$ 等于 $S$ 生成的子空间。设 $S$ 生成 $U$，由 $U^\perp\subseteq S^\perp$；又把 $u=\sum a_ix_i$ 与 $v\in S^\perp$ 作内积得 $v\in U^\perp$，故 $S^\perp=U^\perp$，再用例 9.18 (1)。

### 例 9.20 (解空间的正交补所适合的方程组) @508

设 $A$ 为 $m\times n$ 实矩阵，$Ax=0$ 的解空间为 $U$，求 $U^\perp$ 适合的线性方程组。$\dim U=n-r$，取其基 $\eta_1,\dots,\eta_{n-r}$，令 $B=(\eta_1,\dots,\eta_{n-r})$，由例 9.19 (2) 的证明得 $U^\perp=\{\eta_1,\dots,\eta_{n-r}\}^\perp$，故所求方程组为 $B'x=0$。

### 例 9.21 (非齐次方程组有解的正交补刻画) @508

设 $A$ 为 $m\times n$ 实矩阵，求证 $Ax=\beta$ 有解 $\iff\beta$ 属于 $A'y=0$ 解空间的正交补。按列分块 $A=(\alpha_1,\dots,\alpha_n)$，$Ax=\beta$ 有解 $\iff\beta\in U=L(\alpha_1,\dots,\alpha_n)$；而 $A'y=0$ 的解空间恰为 $\{y\mid(\alpha_i,y)=0\}=U^\perp$，又 $U=(U^\perp)^\perp$，故结论成立。

### 例 9.22 (对称阵与反对称阵子空间互相正交) @508

在 $V=M_n(\mathbb R)$（Frobenius 内积）中，设 $V_1,V_2$ 分别为对称阵与反对称阵全体，求证 $V=V_1\perp V_2$。由例 3.48 有 $V=V_1\oplus V_2$；又 $A\in V_1$、$B\in V_2$ 时

$$(A,B)=\operatorname{tr}(AB')=-\operatorname{tr}(AB)=-\operatorname{tr}(BA)=-(B,A)=-(A,B),$$

故 $(A,B)=0$，从而 $V_1\perp V_2$。

### 另解 (例 9.11 的证法 2：用正交补与归纳) @508

把 $\mathbb R[x]_n$ 拆成子空间链 $V_k$（次数 $\leqslant k$）。设 $V_k$ 的标准正交基为 $w_0,\dots,w_k$，$x^{k+1}$ 正交化后所得 $\tilde w_{k+1}$ 满足 $V_{k+1}=V_k\perp L(\tilde w_{k+1})$；而 $w_{k+1},\tilde w_{k+1}$ 都是范数为 $1$、首项系数为正的 $k+1$ 次多项式，故二者相等，归纳得结论。
