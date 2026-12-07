---
chapter: 8
chapter_title: 线性算子谱理论
section: "8.2"
section_title: 紧算子与 Fredholm 算子
pages: "249–255"
---

## §8.2 紧算子与 Fredholm 算子

### 定义（紧算子）@249

若 $A:X\to Y$ 把有界集映为列紧集，则称 $A$ 紧。它有界、值域可分；有限秩算子紧。

### 例（连续核诱导的紧算子）@249

连续核 $K:[a,b]\times[a,b]\to\mathbb C$ 定义积分算子
$$A:C[a,b]\to C[a,b],\qquad (Af)(x)=\int_a^bK(x,y)f(y)\,dy.$$
有界集经 $A$ 映为一致有界、等度连续集，故由 Arzelà–Ascoli 定理 $A$ 紧。

紧算子具有以下性质：

(1) 若 $A_1,A_2:X\to Y$ 紧，则其线性组合 $\lambda_1A_1+\lambda_2A_2$ 紧；所以 $X$ 到 $Y$ 的紧算子全体 $K(X,Y)$ 是 $B(X,Y)$ 的线性子空间。

(2) 若 $A:X\to Y$ 与 $B:Y\to Z$ 中一个有界、另一个紧，则复合 $BA$ 紧。因此 $K(X):=K(X,X)$ 是 $B(X)$ 的理想，称为紧算子理想。

(3) 若 $Y$ 完备，则 $K(X,Y)$ 按算子范数完备；特别地，$K(Y)$ 是闭理想。

### 定理 1（Schauder，1930）@249

设 $A:X\to Y$ 是有界线性算子。如果 $A$ 是紧算子，则共轭算子 $A^*$ 是紧算子；反命题在 $Y$ 完备时成立。

### 定义（紧摄动）@249

若 Banach 空间之间的两个算子 $A_1,A_2:X\to Y$ 之差是紧算子，则称它们互为紧摄动，记为 $A_1\sim A_2$ 或 $A_1\equiv A_2\pmod K$。紧摄动是 $B(X,Y)$ 上的等价关系，并满足：

(1) 若 $A_1\sim A_2$，则 $A_1^*\sim A_2^*$；反之亦然。

(2) 若 $A_1\sim A_2$ 且 $B_1\sim B_2$，则对标量 $a,b$，有 $aA_1+bB_1\sim aA_2+bB_2$。

(3) 若 $A_1\sim A_2$ 且 $B_1\sim B_2$，则 $B_1A_1\sim B_2A_2$。

### 引理 2 @249

设 $B$ 是 Banach 空间 $X$ 上恒等算子 $I$ 的紧摄动，则：

(1) 若 $L$ 是 $X$ 的闭线性子空间，则 $B(L)$ 也是闭线性子空间。

(2) $\dim\operatorname{cok}B=\dim\ker B^*=\dim\ker B<+\infty$。

### 定理 3（Riesz–Schauder）@250

设 $A$ 是复 Banach 空间 $X$ 上的紧算子，则：

(1) $\dim X=+\infty$ 时，$0\in\sigma(A)$。

(2) $\lambda\in\sigma(A)\setminus\{0\}$ 时，$\lambda$ 是特征值且 $\dim\ker(\lambda I-A)<+\infty$。

(3) $\sigma(A)$ 至多可列，唯一可能的聚点为 $0$。

(4) $\sigma(A)\setminus\{0\}=\sigma(A^*)\setminus\{0\}$，相应特征子空间维数相同。

(5) $0\ne\lambda\in\sigma(A)$ 时，$(\lambda I-A)x=y$ 可解 $\iff f(y)=0$（$\forall f\in\ker(\lambda I-A^*)$）。

(6) $(\lambda I-A^*)f=g$ 可解 $\iff g(x)=0$（$\forall x\in\ker(\lambda I-A)$）。

若 $A$ 有限秩，则 $\sigma(A)$ 有限，且 $|\sigma(A)|\leq\dim\operatorname{ran}A+1$。

### 例 2（Volterra 算子）@250

设 $K:[a,b]\times[a,b]\to\mathbb C$ 是有界 Borel 函数，且 $x<y$ 时 $K(x,y)=0$。积分算子
$$V:L^2[a,b]\to L^2[a,b],\qquad (Vf)(x)=\int_a^bK(x,y)f(y)\,dy$$
是紧算子。其谱为 $\sigma(V)=\{0\}$，故 $V$ 没有非零特征值。不同 Volterra 核可以使 $0$ 成为或不成为 $V$ 的特征值。

### 定理 4 @251

设 $A$ 是复 Hilbert 空间 $H$ 上的紧算子，则：

(1) $\lambda\in\sigma(A)\iff\bar\lambda\in\sigma(A^*)$。

(2) $\lambda\ne0$ 时，$\dim\ker(\lambda I-A)=\dim\ker(\bar\lambda I-A^*)$。

(3) $\lambda\ne0$ 时，$(\lambda I-A)x=y$ 可解 $\iff\langle y,z\rangle=0$，对所有 $A^*$ 的 $\bar\lambda$ 特征向量 $z$。

(4) $\lambda\ne0$ 时，$(\lambda I-A^*)y=x$ 可解 $\iff\langle x,z\rangle=0$，对所有 $A$ 的 $\lambda$ 特征向量 $z$。

### 定理 5 @251

设 $A$ 是复 Hilbert 空间 $H$ 上的正规紧算子，且 $\sigma(A)=\{\lambda_k\}$。令 $E_k=\ker(\lambda_kI-A)$，则：

(1) $H$ 有正交分解 $H=\bigoplus_k E_k$。

(2) 设 $P_k$ 是 $E_k$ 对应的投影算子，则 $\sum_k\lambda_kP_k$ 依算子范数收敛于 $A$。

(3) $H$ 有规范正交基 $\{e_i\}$，由 $A$ 的特征向量构成。

### 定理 6（Fredholm 算子的判别）@251

设 $A:X\to Y$ 是 Banach 空间之间的算子。以下条件等价：

(1) $\dim\ker A,\dim\operatorname{cok}A<+\infty$；$\operatorname{ind}A=\dim\ker A-\dim\operatorname{cok}A$。

(2) $\operatorname{ran}A$ 闭且 $\dim\ker A,\dim\ker A^*<+\infty$；$\operatorname{ind}A=\dim\ker A-\dim\ker A^*$。

(3) $\exists b>0:\ \|Ax\|\geq b\,d(x,\ker A)\ (x\in X)$。

(4) $\exists B:Y\to X:\ I-BA,I-AB$ 是有限秩等价算子。

(5) $\exists B:Y\to X:\ I-BA,I-AB$ 有限秩；原书指标式 $\operatorname{ind}A=\dim\operatorname{ran}(I-BA)-\dim\operatorname{ran}(I-BA)$。

(6) $\exists B:X\to Y:\ I-BA,I-AB$ 紧；称 $B$ 为 $A$ 的仿逆，且 $B$ Fredholm、$\operatorname{ind}B=-\operatorname{ind}A$。

### 命题（Fredholm 算子的仿逆与指标）@252

设 $A$ 是 Fredholm 算子而 $B$ 是 $A$ 的仿逆，则：

(1) $B_1$ 是 $A$ 的仿逆，当且仅当 $B_1$ 是 $B$ 的紧摄动。

(2) $\operatorname{ind}A=0$，当且仅当 $A$ 是某个可逆算子 $A_1$ 的紧摄动。

(3) $\operatorname{ind}A=0$，当且仅当 $A$ 与某个可逆算子 $A_1$ 之差是有限秩算子。

### 例 3（左右平移）@252

左右平移 $S_\pm:\ell^p\to\ell^p$ 是 Fredholm 算子且 $\operatorname{ind}S_\pm=\pm1$。其中 $\ker S_+=\mathbb C e_1$、$\operatorname{cok}S_+=\{0\}$；$\ker S_- =\{0\}$、$\operatorname{cok}S_-\cong\mathbb C e_1$。

### 例 4（互为仿逆的左右平移）@252

对例 3 中的左右平移，$I-S_-S_+$ 是以 $\mathbb C e_1$ 为投影子空间的投影算子，且 $I=S_+S_-$。因此 $S_+$ 与 $S_-$ 互为仿逆。

### 定义（Fredholm 算子道）@252

称 $A_t$（$0\leq t\leq1$）是连接 $A_0$ 与 $A_1$ 的 Fredholm 算子道，如果每个 $A_t$ 都是 Fredholm 算子且 $t\mapsto A_t$（依范数）连续。

### 命题（指标的性质）@252

(1) 可加性（Atkinson）：$A:X\to Y,B:Y\to Z$ Fredholm，则 $BA$ Fredholm，原书记 $\operatorname{ind}(AB)=\operatorname{ind}A+\operatorname{ind}B$。

(2) 紧摄动不变性：$A_1\sim A_0$ 且 $A_0$ Fredholm，则 $A_0+t(A_1-A_0)$（$0\leq t\leq1$）均 Fredholm 且指标相同。

(3) 同伦不变性：Fredholm 道 $A_t$ 连接 $A_0,A_1$ 时，$\operatorname{ind}A_0=\operatorname{ind}A_1$。

### 定理 9（Dieudonné）@252

Banach 空间 $X$ 到 Banach 空间 $Y$ 的 Fredholm 算子全体 $F(X,Y)$ 是 $B(X,Y)$ 的开集，其连通分支也是开集。并且：

(1) 指标映射 $\operatorname{ind}:F(X,Y)\to\mathbb Z$ 是局部常值函数（因而连续）。

(2) 核维数映射 $\dim\ker:F(X,Y)\to\mathbb Z$ 是上半连续函数。

(3) 余核维数映射 $\dim\operatorname{cok}:F(X,Y)\to\mathbb Z$ 是上半连续函数。

### 例 5（平移算子的本质可逆性）@252

对平移 $S_\pm:\ell^p\to\ell^p$ 与复数 $\lambda$：

(1) 当 $|\lambda|>1$ 时，$\lambda I-S_\pm$ 可逆，故 $\operatorname{ind}(\lambda I-S_\pm)=0$。

(2) 当 $|\lambda|<1$ 时，利用 $S_+$ 与 $S_-$ 互为仿逆，$\lambda I-S_\pm$ 是 Fredholm 算子且 $\operatorname{ind}(\lambda I-S_\pm)=\pm1$。

(3) 当 $|\lambda|=1$ 时，$\lambda I-S_\pm$ 都不是 Fredholm 算子。
