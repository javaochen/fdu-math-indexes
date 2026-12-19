---
chapter: 4
chapter_title: 对称方程
section: "4.4"
section_title: Hilbert-Schmidt 定理
pages: "95–107"
---

## 4 Hilbert-Schmidt 定理 @95

### 引理 4.1 @95

二次迭核的一切特征值的集合与所设核的一切特征值的平方的集合是相同的。

### 命题 (n 次迭核的特征值) @96

$n$ 次迭核 $K_n(x,s)$ 的一切特征值集合与核 $K(x,s)$ 的一切特征值的 $n$ 次乘幂组成的集合是相同的。

### 注 (引理 4.1 对一般核成立) @96

引理 4.1 的证明不要求核是对称的，因此这个引理对一般的核也是成立的。

### 引理 4.2 @96

设核 $K(x,s)$ 是对称核，且适合条件

$$\int_a^b|K(x,s)|^2\,\mathrm{d}s<C_1,$$

$C_1$ 是正常数。又设 $\varphi_n(x)$ $(n=1,2,\cdots)$ 是 $K(x,s)$ 的一切特征函数所成的序列，且 $\lambda_n$ 是与 $\varphi_n(x)$ 对应的特征值。则级数

$$\sum_{n=1}^{\infty}\frac{|\varphi_n^2(x)|}{\lambda_n^2}$$

收敛，且它的和不大于常数 $C_1$。

### 引理 4.3 @96

设 $\lambda_1,\lambda_2,\cdots,\lambda_n,\lambda_{n+1},\cdots$ 是对称核 $K(x,s)$ 的一切特征值集合，而 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\varphi_{n+1}(x),\cdots$ 是对应的特征函数。则对称核

$$K^{(n)}(x,s)=K(x,s)-\sum_{k=1}^n\frac{\varphi_k(x)\overline{\varphi_k(s)}}{\lambda_k}$$

有特征值 $\lambda_{n+1},\lambda_{n+2},\cdots$，它们与特征函数 $\varphi_{n+1}(x),\varphi_{n+2}(x),\cdots$ 相对应，而 $K(x,s)$ 的其它特征值和特征函数均不是 $K^{(n)}(x,s)$ 的特征值和特征函数。

### 推论 1 @98

对称核是退化核的充分必要条件是：它仅有有限个特征值。

### 定理 4.8 (Hilbert-Schmidt 定理) @98

设 $\lambda_1,\lambda_2,\cdots,\lambda_n,\cdots$ 是对称核 $K(x,s)$ 的一切特征值，且 $\varphi_1(x),\varphi_2(x),\cdots,\varphi_n(x),\cdots$ 是与这些特征值对应的特征函数。其次，设 $h(x)$ 是在区间 $[a,b]$ 内的平方绝对可积函数。如果积分

$$\int_a^b|K(x,s)|^2\,\mathrm{d}s<C_1\quad(C_1\text{ 为正常数}),$$

则函数

$$f(x)=Kh=\int_a^b K(x,s)h(s)\,\mathrm{d}s$$

可展为正交标准系 $\{\varphi_n(x)\}$ 的绝对收敛且一致收敛的 Fourier 级数

$$f(x)=\sum_{k=1}^{\infty}f_k\varphi_k(x),\qquad f_k=(f,\varphi_k), \tag{4.51}$$

或

$$f(x)=\sum_{k=1}^{\infty}\frac{h_k}{\lambda_k}\varphi_k(x),\qquad f_k=\frac{h_k}{\lambda_k},\qquad h_k=(h,\varphi_k).$$

### 定理 4.9 @100

设 $\{\lambda_k\}$ 和 $\{\varphi_k(x)\}$ 是对称核 $K(x,s)$ 的一切特征值和对应的正交标准特征函数系，且

$$\int_a^b|K(x,s)|^2\,\mathrm{d}s<C_1\quad(C_1\text{ 为正常数}).$$

则 $K(x,s)$ 可以展为核的特征函数系的 Fourier 级数

$$K(x,s)=\sum_{k=1}^{\infty}\frac{\varphi_k(x)\overline{\varphi_k(s)}}{\lambda_k}, \tag{4.53}$$

且这级数同时关于两个变量 $x$ 和 $s$ 是收敛和均值收敛的。

### 推论 2 @103

级数

$$\sum_{k=1}^{\infty}\frac{1}{\lambda_k^m} \tag{4.60}$$

不仅当 $m=2$ 时是收敛的，且对一切正整数 $m\geqslant2$ 都是收敛的。

### 定理 4.10 (Mercer 定理) @103

设连续对称核 $K(x,s)$ 的一切特征值从某一个起保持定号，即除有限个特征值外，其余的所有特征值均保持正号或负号，则展开式 (4.53) 成立，且级数同时关于两个变量 $x$、$s$ 绝对收敛和一致收敛。

### 命题 (Dini 定理) @105

若级数 $\sum_{k=1}^{\infty}f_k(x)$ 的一切项 $f_k(x)$ 都是区间 $[a,b]$ 内的非负连续函数，级数在 $[a,b]$ 内任何点收敛，且其和是该区间内的连续函数，则级数 $\sum_{k=1}^{\infty}f_k(x)$ 在区间 $[a,b]$ 内一致收敛。

### 定理 4.11 @105

对称核 $K(x,s)$ 的一切迭核 $K_m(x,s)$ $(m\geqslant2)$ 都可以展成核的特征函数系的 Fourier 级数：

$$K_m(x,t)=\sum_{k=1}^{\infty}\frac{\varphi_k(x)\overline{\varphi_k(t)}}{\lambda_k^m}, \tag{4.65}$$

且当 $m\geqslant3$ 时，这级数关于两个变量 $x$、$t$ 是绝对收敛且一致收敛的；而当 $m=2$ 时，任意固定一个变量时，级数关于另一个变量是绝对收敛且一致收敛的。

### 例 3 (对称核的 Fourier 展开) @106

求方程

$$\varphi(x)=\lambda\int_0^\pi K(x,s)\varphi(s)\,\mathrm{d}s,\qquad K(x,s)=\begin{cases}\sin x\cos s, & x\leqslant s,\\ \sin s\cos x, & s\leqslant x\end{cases} \tag{4.66}$$

的一切特征值和特征函数，并展开核 $K(x,s)$ 为 Fourier 级数。
