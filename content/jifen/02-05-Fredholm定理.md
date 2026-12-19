---
chapter: 2
chapter_title: 第二种 Fredholm 型积分方程
section: "2.5"
section_title: Fredholm 定理
pages: "33–40"
---

### 构造 (退化核方程的近似替代) @33

设方程 (2.42) 的核可用任何一种方法分解成两个核之和

$$K(x,s)=P(x,s)+K'(x,s),$$

其中 $P(x,s)$ 是退化核；$K'(x,s)$ 适合

$$\int_a^b|K'(x,s)|^2\,\mathrm{d}s\leqslant c',$$

其中 $c'$ 是充分小的正数。又设所给的方程有解 $\varphi(x)$，则

$$\left|\int_a^b K'(x,s)\varphi(s)\,\mathrm{d}s\right|^2\leqslant\int_a^b|K'(x,s)|^2\,\mathrm{d}s\int_a^b|\varphi(s)|^2\,\mathrm{d}s\leqslant c'\int_a^b|\varphi(s)|^2\,\mathrm{d}s,$$

即 $\int_a^b K'(x,s)\varphi(s)\,\mathrm{d}s$ 是一个很小的量，因此可用退化核方程

$$\varphi(x)-\lambda\int_a^b P(x,s)\varphi(s)\,\mathrm{d}s=f(x)$$

近似地代替方程 (2.43) 以求解。

## 5 Fredholm 定理 @33

### 定义 (正则值) @33

对于某个值 $\lambda$，若 Fredholm 方程的解核存在，这样的 $\lambda$ 称为**正则值**。

### 定义 (特征值) @33

对于解核不存在的值 $\lambda$，称为**特征值**或**本征值**。

### 命题 (正则值对应的齐次方程仅有零解) @33

若 $\lambda$ 是一个正则值，则齐次方程

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=0 \tag{2.51}$$

仅有零解。这是因为对于这个值 $\lambda$，方程 (2.1) 的解核存在，于是 (2.1) 的任意右端存在唯一解，故它的齐次方程 (2.51) 只有零解。

### 命题 (特征值的齐次方程刻画) @34

齐次方程 (2.51) 有不恒等于零的解，当且仅当 $\lambda$ 是特征值时才可能。

### 命题 (齐次方程解的线性组合) @34

若 $\varphi_1(x)$ 是齐次方程 (2.51) 的解，则 $c\varphi_1(x)$ 也是它的解，这里 $c$ 是任意常数；若 $\varphi_1(x)$ 和 $\varphi_2(x)$ 是方程 (2.51) 的两个解，则其和 $\varphi_1(x)+\varphi_2(x)$ 也是它的解。因此，若 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_k(x)$ 满足齐次方程 (2.51)，则它们的线性组合 $c_1\varphi_1(x)+c_2\varphi_2(x)+\cdots+c_k\varphi_k(x)$ 也满足方程 (2.51)。于是，若齐次积分方程有一个不为零（即不恒为零）的解，则它就有无穷多个这样的解。

### 定义 (特征函数或本征函数) @34

齐次积分方程的非零解称为核 $K(x,s)$ 的**特征函数**或**本征函数**，且它们是同已知的特征值相对应的。

### 定理 2.4 @34

在 $\lambda$ 平面的任意有限区域内，Fredholm 积分方程

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x) \tag{2.52}$$

只存在有限个特征值。

### 注 1 (特征值的个数) @34

从 Fredholm 第一定理，显示出下面的等价结果：Fredholm 方程的特征值的个数或为有限，或为可列；在后一情形，特征值随同它的个数增至无穷大。

### 注 2 (退化核的特征值个数) @35

若核是退化核，则特征值的个数一定是有限的。

### 定理 2.5 @35

每一个特征值至少与一个特征函数对应。与一个已知特征值相对应的且是线性无关的特征函数的个数是有限的。

### 定义 (特征值的秩) @35

与特征值 $\lambda_0$ 对应的线性无关特征函数的个数 $r$ 称为特征值 $\lambda_0$ 的**秩**。

### 定义 (Fredholm 算子与共轭算子) @35

积分算子

$$K\varphi=\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s$$

称为 Fredholm 算子；

$$K^*\psi=\int_a^b\overline{K(s,x)}\psi(s)\,\mathrm{d}s$$

称为关于 $K\varphi$ 的共轭算子。显然 $K\varphi$ 也是关于 $K^*\psi$ 的共轭算子。称 $K^*(x,s)=\overline{K(s,x)}$ 为核 $K(x,s)$ 的**共轭核**。

### 定义 (数量积) @35

以积分

$$(\varphi,\psi)=\int_a^b\varphi(x)\overline{\psi(x)}\,\mathrm{d}x$$

表示两个函数 $\varphi(x)$ 与 $\psi(x)$ 的**数量积**。

### 命题 (共轭算子的定义性质) @36

$$(K\varphi,\psi)=(\varphi,K^*\psi).$$

### 命题 (积分算子的复合) @36

若 $K\varphi$ 和 $L\varphi$ 为两个积分算子：

$$K\varphi=\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s,\qquad L\varphi=\int_a^b L(x,s)\varphi(s)\,\mathrm{d}s,$$

则 $K(L\varphi)$ 也是积分算子，且有

$$K(L\varphi)=\int_a^b M(x,s)\varphi(s)\,\mathrm{d}s,\qquad M(x,s)=\int_a^b K(x,t)L(t,s)\,\mathrm{d}t.$$

有时也把 $K(L\varphi)$ 记为 $KL\varphi$。应注意，在一般情况下，$KL\varphi\neq LK\varphi$。

### 命题 (积分算子的幂与迭核) @36

若记 $K^2\varphi=KK\varphi$，$K^3\varphi=KK^2\varphi$，$\cdots$，$K^n\varphi=KK^{n-1}\varphi$，则有

$$K^n\varphi=\int_a^b K_n(x,s)\varphi(s)\,\mathrm{d}s,$$

其中 $K_n(x,s)$ 是核 $K(x,s)$ 的 $n$ 次迭核。

### 命题 (乘积算子的共轭) @36

$$(KL)^*\varphi=L^*K^*\varphi.$$

### 命题 (共轭算子的幂) @37

$$(K^n)^*=(K^*)^n.$$

也就是说：$n$ 次迭核的共轭核是共轭核的 $n$ 次迭核。

### 定理 2.6 @37

若 $\lambda_0$ 是核 $K(x,s)$ 的特征值，则 $\bar{\lambda}_0$ 是它的共轭核 $\overline{K(s,x)}$ 的特征值，且方程

$$\varphi(x)-\lambda_0\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=0 \tag{2.53}$$

的线性无关的特征函数的个数，与它的共轭方程

$$\psi(x)-\bar{\lambda}_0\int_a^b\overline{K(s,x)}\psi(s)\,\mathrm{d}s=0 \tag{2.54}$$

的特征函数的个数是相同的。

### 定理 2.7 @38

设 $\lambda_0$ 是核 $K(x,s)$ 的一个特征值，则非齐次方程

$$\varphi(x)-\lambda_0\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x) \tag{2.60}$$

有解的充分必要条件为：这方程的自由项 $f(x)$ 与共轭齐次方程

$$\psi(x)-\bar{\lambda}_0\int_a^b\overline{K(s,x)}\psi(s)\,\mathrm{d}s=0$$

的一切特征函数成正交。

### 定义 (正交标准化) @39

所谓线性无关函数 $\varphi_1(x),\cdots,\varphi_m(x)$ 为正交标准的，是指：如果

$$(\varphi_j,\varphi_k)=\begin{cases}0, & \text{当 }j\neq k,\\ 1, & \text{当 }j=k.\end{cases}$$

任意的线性无关函数列 $\varphi_1(x),\cdots,\varphi_m(x)$ 都可以正交标准化，其方法可参见第四章 §2。

### 命题 (非齐次方程解的通解结构) @40

值得指出，若 $\lambda_0$ 是一个特征值，且方程 (2.60) 有解，则它有无穷多个解，它的通解可以写成

$$\Phi(x)=\varphi_0(x)+c_1\varphi_1(x)+c_2\varphi_2(x)+\cdots+c_m\varphi_m(x), \tag{2.62}$$

其中 $\varphi_0(x)$ 是非齐次方程 (2.60) 的一个特解；$\varphi_1(x),\varphi_2(x),\cdots,\varphi_m(x)$ 是对应于齐次方程的所有线性无关的特征函数系。

### 定理 (Fredholm 交错定理) @40

或者有任意自由项的非齐次积分方程有解，或者和它对应的齐次方程有不恒等于零的解。
