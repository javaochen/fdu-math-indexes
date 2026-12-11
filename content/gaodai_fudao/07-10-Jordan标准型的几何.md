---
chapter: 7
chapter_title: 相似标准型
section: "7.10"
section_title: Jordan 标准型的几何
pages: "412–419"
---

### 例 7.87 (按不可约因式分解的直和) @413

设 $f(\lambda)=\prod P_i(\lambda)^{r_i}$、$m(\lambda)=\prod P_i(\lambda)^{s_i}$ 分别是 $\varphi$ 的特征多项式与极小多项式，$P_i$ 为 $\mathbb{K}$ 上互异的首一不可约多项式，取 $V_i=\mathrm{Ker}\,P_i(\varphi)^{r_i}$、$U_i=\mathrm{Ker}\,P_i(\varphi)^{s_i}$。用 $h_i=f/P_i^{r_i}$ 的互素组合与 Cayley-Hamilton 定理证 $V=\bigoplus V_i$；由 $m\mid f$ 得 $s_i\leqslant r_i$，故 $U_i=V_i$，且 $\varphi|_{V_i}$ 的特征多项式为 $P_i^{r_i}$、极小多项式为 $P_i^{s_i}$。

### 例 7.88 (复情形的根子空间直和) @414

复空间上不可约因式都是一次的：$f(\lambda)=(\lambda-\lambda_1)^{r_1}\cdots(\lambda-\lambda_k)^{r_k}$。取 $V_i=\mathrm{Ker}(\varphi-\lambda_iI)^{r_i}$，由例 7.87 立得

$$V=V_1\oplus V_2\oplus\cdots\oplus V_k.$$

这条分解不依赖 Jordan 标准型的存在性，是几何构造的起点。

### 注 (根子空间把问题归约到幂零) @414

$V_i$ 就是 $\varphi$ 的根子空间，故上式称根子空间直和分解。$\varphi|_{V_i}$ 的特征多项式恰为 $(\lambda-\lambda_i)^{r_i}$，因此只需求 $V_i$ 的一组基使 $\varphi|_{V_i}$ 的矩阵简单；而 $\varphi|_{V_i}-\lambda_iI$ 在 $V_i$ 上幂零，问题于是归约为幂零变换的 Jordan 标准型（例 7.89）。

### 例 7.89 (幂零变换的 Jordan 标准型) @414

$\psi$ 为 $n$ 维空间上的幂零变换，则存在一组基使其矩阵为 $\mathrm{diag}\{J_{r_1}(0),\dots,J_{r_s}(0)\}$。对 $n$ 归纳：取 $k$ 使 $\psi^k=0$、$\psi^{k-1}\neq0$，则 $v,\psi(v),\dots,\psi^{k-1}(v)$ 线性无关，生成 $U$。若 $U\neq V$，取与 $U$ 交为零且维数最大的 $\psi$-不变子空间 $W$，用反证法证 $V=U\oplus W$，再对 $W$ 用归纳假设。

### 命题 (Jordan 标准型的几何构造) @415

$\varphi$ 为 $n$ 维复线性空间 $V$ 上的线性变换，则存在 $V$ 的一组基，使 $\varphi$ 的表示矩阵为 Jordan 标准型 $\mathrm{diag}\{J_{r_1}(\lambda_1),\dots,J_{r_k}(\lambda_k)\}$。证明只是把例 7.88 与例 7.89 拼起来：先按特征值把空间拆成根子空间直和，再在每个根子空间上对幂零部分 $\varphi-\lambda_iI$ 用 7.89 的结论。

### 命题 (循环子空间直和分解) @415

全空间可按循环子空间分解为

$$V=C(\varphi-\lambda_1I,e_{r_1})\oplus C(\varphi-\lambda_2I,e_{r_1+r_2})\oplus\cdots\oplus C(\varphi-\lambda_kI,e_n),$$

每个循环子空间与一个 Jordan 块 $J_{r_i}(\lambda_i)$ 一一对应，这就是 Jordan 标准型的几何意义。在 $C(\varphi-\lambda_1I,e_{r_1})$ 上有循环轨道 $e_{r_1}\to e_{r_1-1}\to\cdots\to e_1\to0$，反之一条循环轨道也确定一个循环子空间。

### 注 (与有理标准型循环子空间的区别) @416

Jordan 标准型的循环子空间是关于 $\varphi-\lambda_1I$（不是关于 $\varphi$）取的；循环向量取 $J_{r_1}(\lambda_1)$ 对应基向量中的最后一个 $e_{r_1}$；并且特别要求 $e_1\xrightarrow{\varphi-\lambda_1I}0$。最后这条是 Jordan 块特有的，一般循环子空间并无此要求。

### 注 (例 7.89 的循环轨道另证) @416

改用循环轨道重证：$\psi$ 不可逆，故 $\dim\mathrm{Im}\psi<n$，限制在 $\mathrm{Im}\psi$ 上用归纳假设得 $t$ 条长度为 $s_i$ 的轨道；把各终点 $\psi^{s_i-1}(u_i)$ 扩成 $\mathrm{Ker}\psi$ 的基，再补 $k$ 个向量 $w_j$，凑成 $V$ 的一组基，轨道长度各加一，即得全部 Jordan 块。比 7.89 的反证法直接。

### 注 (例 7.55 的循环轨道解法) @417

$J_n(0)$ 只有一条循环轨道 $e_n\to e_{n-1}\to\cdots\to e_1\to0$。作带余除法 $n=mq+r\ (0\leqslant r<m)$，把 $n$ 个基向量按 $m$ 步重排，$J^m$ 的轨道便分裂成 $m$ 条：$m-r$ 条长 $q$、$r$ 条长 $q+1$，故 $J^m$ 的 Jordan 标准型为 $\mathrm{diag}\{J_q(0),\dots,J_q(0),J_{q+1}(0),\dots,J_{q+1}(0)\}$。

### 例 7.90 (单个 Jordan 块的不变子空间) @417

$\varphi$ 在基 $e_1,\dots,e_n$ 下的矩阵为 $J_n(\lambda_0)$，则 $\varphi$-不变子空间恰为 $V_i=L(e_1,\dots,e_i)\ (0\leqslant i\leqslant n)$，共 $n+1$ 个。解法 1 令 $\psi=\varphi-\lambda_0I$，在 $U$ 中取足标最大的向量，用循环轨道与多项式互素把 $e_k$ 拉进 $U$；解法 2 由 Cayley-Hamilton 得 $U\subseteq\mathrm{Ker}\psi^k$，比较维数即得。

### 例 7.91 ($f=m$ 时的全部不变子空间) @418

若 $f(\lambda)=m(\lambda)=(\lambda-\lambda_1)^{r_1}\cdots(\lambda-\lambda_k)^{r_k}$，则 $V$ 的 $\varphi$-不变子空间共有 $(r_1+1)(r_2+1)\cdots(r_k+1)$ 个。任取不变子空间 $U$，其特征多项式 $g\mid f$，由例 7.87 把 $U$ 拆成 $U_i$；每个 $U_i$ 由例 7.90 的结构（$r_i+1$ 种）确定，各因子相乘即得总数。

### 注 (不变子空间的个数与循环空间) @418

若 $f\neq m$，则某个特征值至少有两个初等因子，其几何重数 $\geqslant2$，此时 $V$ 有无穷多个 $\varphi$-不变子空间。由此得判据：$n$ 维空间 $V$ 是循环空间 $C(\varphi,\alpha)$ 当且仅当 $V$ 只有有限个 $\varphi$-不变子空间。
