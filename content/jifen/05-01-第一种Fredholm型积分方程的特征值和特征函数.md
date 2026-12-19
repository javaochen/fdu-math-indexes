---
chapter: 5
chapter_title: 第一种 Fredholm 型积分方程
section: "5.1"
section_title: 第一种 Fredholm 型积分方程的特征值和特征函数
pages: "123–129"
---

## 1 第一种 Fredholm 型积分方程的特征值和特征函数 @123

### 定义 (第一种 Fredholm 型积分方程) @123

设 $k(x,y)$ 是实变量 $x,y\in[a,b]$ 的分段连续函数，或至少使

$$\int_a^b\int_a^b|k(x,y)|^2\,\mathrm{d}x\,\mathrm{d}y=B$$

取有限值的函数，并进一步假设

$$\int_a^b|k(x,y)|^2\,\mathrm{d}x<M,\qquad \int_a^b|k(x,y)|^2\,\mathrm{d}y<M,$$

其中 $M$ 是正常数。称

$$f(x)=\int_a^b k(x,y)g(y)\,\mathrm{d}y \tag{5.1}$$

为第一种 Fredholm 型积分方程，其中 $f(x)$ 是给定的平方绝对可积函数，$g(x)$ 是未知函数；一般设 $k(x,y)$ 不是对称核。

### 命题 (第一种 Fredholm 型方程的对称化) @123

令

$$F(x)=\int_a^b\overline{k(y,x)}f(y)\,\mathrm{d}y,\qquad K_*(x,t)=\int_a^b\overline{k(y,x)}k(y,t)\,\mathrm{d}y,$$

则方程 (5.1) 化为

$$F(x)=\int_a^b K_*(x,t)g(t)\,\mathrm{d}t \tag{5.2}$$

其中 $K_*(x,t)$ 是对称核。

### 定义 (特征值与相伴特征函数对) @124

设对某个实数 $\lambda\neq0$，存在不恒为零的函数 $\varphi(x)$ 和 $\psi(x)$ 满足

$$\begin{cases}\varphi(x)=\lambda\int_a^b k(x,y)\psi(y)\,\mathrm{d}y,\\ \psi(x)=\lambda\int_a^b\overline{k(y,x)}\varphi(y)\,\mathrm{d}y,\end{cases} \tag{5.3}$$

则称 $\lambda$ 是方程 (5.1) 或核 $k(x,y)$ 的特征值，$\{\varphi(x),\psi(x)\}$ 为与特征值 $\lambda$ 对应的相伴特征函数对。不妨认为特征值都是正的：若 $\lambda$ 是负的，可取 $-\lambda$ 为特征值，并把相伴特征函数对改为 $\{\varphi(x),-\psi(x)\}$。特别地，若 $k(x,y)$ 是对称核，则 (5.3) 等价于

$$\varphi(x)=\lambda\int_a^b k(x,y)\varphi(y)\,\mathrm{d}y.$$

### 例 1 @124

方程

$$e^{2x}=\int_{-\pi}^{\pi}\sin(x+y)\varphi(y)\,\mathrm{d}y$$

是不可解的。

### 例 2 @125

解方程

$$3\sin x+2\cos x=\int_{-\pi}^{\pi}\sin(x+y)\varphi(y)\,\mathrm{d}y.$$

方程有特解

$$\varphi_0(x)=\frac{1}{\pi}(2\sin x+3\cos x),$$

一般解为 $\varphi(x)=\varphi_0(x)+\psi(x)$，其中

$$\psi(x)=C_0+\sum_{n=2}^\infty(a_n\cos nx+b_n\sin nx),$$

$C_0,a_n,b_n$ 为任意实常数，且 $\psi$ 满足 $\int_{-\pi}^{\pi}\sin(x+y)\psi(y)\,\mathrm{d}y=0$。

### 命题 (解的非唯一性) @125

对于一般的方程 (5.1)，若 $g(x)$ 是它的解，并且存在不恒为零的函数 $\psi(x)$ 使

$$\int_a^b k(x,y)\psi(y)\,\mathrm{d}y=0,$$

则 $g(x)+\psi(x)$ 也是方程 (5.1) 的解；此时解不唯一。

### 命题 (Schmidt 特征值与相伴特征函数对的存在性) @126

对于方程 (5.1)，存在一组正特征值 $\{\lambda_i\}$，

$$0<\lambda_1\leqslant\lambda_2\leqslant\lambda_3\leqslant\cdots,$$

以及与它们对应的正交标准的相伴特征函数对 $\{\varphi_i(x),\psi_i(x)\}$。

### 命题 (Schmidt 特征值与对称核的特征值的关系) @126

定义对称核

$$K_*(x,y)=\int_a^b\overline{k(t,x)}k(t,y)\,\mathrm{d}t \tag{5.4}$$

和

$$K^*(x,y)=\int_a^b k(x,t)\overline{k(y,t)}\,\mathrm{d}t. \tag{5.5}$$

若 $\lambda_i$ 及 $\{\varphi_i,\psi_i\}$ 满足 (5.3)，则 $\lambda_i^2$ 与 $\psi_i(x)$ 是 $K_*$ 的特征值和特征函数，$\lambda_i^2$ 与 $\varphi_i(x)$ 是 $K^*$ 的特征值和特征函数：

$$\psi_i(x)=\lambda_i^2\int_a^b K_*(x,t)\psi_i(t)\,\mathrm{d}t,\qquad \varphi_i(x)=\lambda_i^2\int_a^b K^*(x,t)\varphi_i(t)\,\mathrm{d}t.$$

此外，对任意平方绝对可积函数 $p(x)$，有

$$(K_*p,p)=\int_a^b\left|\int_a^b\overline{k(t,x)}p(x)\,\mathrm{d}x\right|^2\mathrm{d}t\geqslant0,\qquad (K^*p,p)\geqslant0.$$

这时称对称核 $K_*(x,y)$（同样，$K^*(x,y)$）为正核；正对称核的一切特征值都是正的。

### 命题 (相伴特征函数对的完全性) @127

由

$$\varphi_i(x)=\lambda_i\int_a^b k(x,y)\psi_i(y)\,\mathrm{d}y \tag{5.6}$$

得到的 $\{\lambda_i^2\}$ 与 $\{\varphi_i(x)\}$ 构成正对称核 $K^*(x,y)$ 的特征值和特征函数的完全组；从而 $\{\lambda_i\}$ 与 $\{\varphi_i(x),\psi_i(x)\}$ 构成方程 (5.1) 的特征值和相伴特征函数对的完全组，且 $\{\varphi_i(x)\}$ 与 $\{\psi_i(x)\}$ 均可看作正交标准系。此外，若 $\lambda_0^2$ 与 $\varphi_0(x)$ 是 $K^*$ 的任一特征值和特征函数，令

$$\psi_0(x)=\lambda_0\int_a^b\overline{k(y,x)}\varphi_0(y)\,\mathrm{d}y,$$

则 $\lambda_0^2$ 与 $\psi_0(x)$ 是 $K_*$ 的特征值和特征函数，且 $\varphi_0(x)=\lambda_0\int_a^b k(x,y)\psi_0(y)\,\mathrm{d}y$。

### 命题 (退化核的特征值个数) @127

若核 $k(x,y)$ 是退化核，则它的特征值和相伴特征函数对的个数是有限的。

### 算法 (退化核方程的求解) @128

设方程 (5.1) 的核为退化核

$$k(x,y)=\sum_{\nu=1}^n a_\nu(x)b_\nu(y),$$

且 $\{a_\nu(x)\}$ 与 $\{b_\nu(y)\}$ 都线性无关。此时方程 (5.1) 可写成

$$f(x)=\sum_{\nu=1}^n f_\nu a_\nu(x),$$

其中 $f_\nu$ 是常数，因此自由项 $f(x)$ 仅当取这种形式时才可解。令

$$g(x)=\sum_{k=1}^n g_k b_k(x),$$

其中 $g_k$ 是待定常数，并记

$$\beta_{\nu k}=\int_a^b b_\nu(y)b_k(y)\,\mathrm{d}y.$$

则 $g_k$ 由线性代数方程组

$$f_p=\sum_{k=1}^n\beta_{pk}g_k\qquad(p=1,2,\cdots,n)$$

决定；因 $\{b_k(y)\}$ 线性无关，$\det(\beta_{pk})\neq0$，解出 $g_k$ 后即得方程的解 $g(x)=\sum_{k=1}^n g_k b_k(x)$。

### 例 3 @128

解退化核方程

$$3x^2+4x=\int_{-1}^1(6x^2y+4xy^2)g(y)\,\mathrm{d}y.$$

方程的解为

$$g(x)=\frac{3}{4}x+\frac{5}{2}x^2.$$
