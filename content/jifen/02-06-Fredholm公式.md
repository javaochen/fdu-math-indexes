---
chapter: 2
chapter_title: 第二种 Fredholm 型积分方程
section: "2.6"
section_title: Fredholm 公式
pages: "41–48"
---

## 6 Fredholm 公式 @41

### 命题 (解核级数的有效范围) @41

在 §1 中建立的解核的表示式

$$\Gamma(x,s;\lambda)=\sum_{m=1}^{\infty}\lambda^{m-1}K_m(x,s), \tag{2.63}$$

它对较小的 $\lambda$ 值是有效的，即当 $|\lambda|<B^{-1}$ 时，级数 (2.63) 对于一切变量 $x$ 和 $s$ 是绝对收敛且一致收敛的。本节还要寻求解核的另一个解析式，这个解析式对于参数 $\lambda$ 的一切正则值是有效的。

### 定义 (Fredholm 行列式) @41

假设核 $K(x,s)$ 是有界的，即存在正常数 $M$，使得对一切变量 $x,s$ 有

$$|K(x,s)|<M.$$

下列 $D(\lambda)$ 称为 **Fredholm 行列式**：

$$D(\lambda)=1+\sum_{n=1}^{\infty}(-1)^n\frac{\lambda^n}{n!}d_n, \tag{2.64}$$

其中

$$d_n=\int_a^b\cdots\int_a^b K\begin{pmatrix}t_1,t_2,\cdots,t_n\\ t_1,t_2,\cdots,t_n\end{pmatrix}\mathrm{d}t_1\mathrm{d}t_2\cdots\mathrm{d}t_n, \tag{2.65}$$

而

$$K\begin{pmatrix}t_1,t_2,\cdots,t_n\\ t_1,t_2,\cdots,t_n\end{pmatrix}=\begin{vmatrix}K(t_1,t_1)&K(t_1,t_2)&\cdots&K(t_1,t_n)\\ K(t_2,t_1)&K(t_2,t_2)&\cdots&K(t_2,t_n)\\ \cdots\cdots&\cdots\cdots&\cdots&\cdots\cdots\\ K(t_n,t_1)&K(t_n,t_2)&\cdots&K(t_n,t_n)\end{vmatrix}. \tag{2.66}$$

### 命题 (Fredholm 行列式是整函数) @41

级数 (2.64) 对一切复数 $\lambda$ 都是收敛的，即 $D(\lambda)$ 是 $\lambda$ 的整函数。

### 引理 (Hadamard 引理) @41

设行列式 $\Delta=\det|a_{jk}|$（$j,k=1,2,\cdots,n$），则

$$|\Delta|^2\leqslant\sum_{k=1}^n|a_{1k}|^2\cdot\sum_{k=1}^n|a_{2k}|^2\cdots\sum_{k=1}^n|a_{nk}|^2.$$

特别地，若所有 $|a_{jk}|\leqslant M$，就有 $|\Delta|^2\leqslant n^nM^{2n}$，即 $|\Delta|\leqslant M^nn^{n/2}$。

### 命题 (Fredholm 行列式系数的估计) @42

当 $|K(x,s)|<M$ 时，由 Hadamard 引理知

$$\left|K\begin{pmatrix}t_1,t_2,\cdots,t_n\\ t_1,t_2,\cdots,t_n\end{pmatrix}\right|\leqslant M^nn^{n/2},$$

从而

$$|d_n|\leqslant n^{n/2}[M(b-a)]^n.$$

### 定义 (Fredholm 一阶子式级数) @42

将 $D(\lambda)$ 乘以级数 (2.63) 又得到一个级数，记为 $D(x,s;\lambda)$。在 $|\lambda|<\dfrac{1}{M(b-a)}$ 内，$D(\lambda)$ 和 $\Gamma(x,s;\lambda)$ 都是绝对收敛和一致收敛的幂级数，可用两个级数的简单相乘得到

$$D(x,s;\lambda)=K(x,s)D(\lambda)+\lambda\int_a^b K(x,t)D(t,s;\lambda)\,\mathrm{d}t, \tag{2.67}$$

并且

$$D(x,s;\lambda)=K(x,s)+\sum_{n=1}^{\infty}(-1)^n\frac{\lambda^n}{n!}d_n(x,s), \tag{2.68}$$

其中系数 $d_n(x,s)$ 可由比较等式 (2.67) 中 $\lambda$ 的同次幂系数得到，它们是

$$d_n(x,s)=K(x,s)d_n-n\int_a^b K(x,t)d_{n-1}(t,s)\,\mathrm{d}t,\qquad d_0(x,s)=K(x,s). \tag{2.69}$$

(2.69) 式给出了逐次计算系数 $d_n(x,s)$ 的递推公式。

### 命题 (一阶子式系数的积分表示) @44

对任意正整数 $n$，有

$$d_n(x,s)=\int_a^b\int_a^b\cdots\int_a^b K\begin{pmatrix}x,t_1,t_2,\cdots,t_n\\ s,t_1,t_2,\cdots,t_n\end{pmatrix}\mathrm{d}t_1\mathrm{d}t_2\cdots\mathrm{d}t_n. \tag{2.71}$$

应用 Hadamard 引理于 (2.71) 式，可得估计式

$$|d_n(x,s)|\leqslant(n+1)^{\frac{n+1}{2}}M^{n+1}(b-a)^n.$$

从而级数 (2.68) 关于一切复数 $\lambda$ 是绝对收敛且一致收敛的。

### 定理 (Fredholm 公式) @44

解核函数可以表示为

$$\Gamma(x,s;\lambda)=\frac{D(x,s;\lambda)}{D(\lambda)}. \tag{2.72}$$

这公式给出了解核函数 $\Gamma(x,s;\lambda)$ 在复数 $\lambda$ 的全平面上的解析延拓，且显示解核是 $\lambda$ 的半纯函数。

### 定义 (一阶子式与 Fredholm 分母) @44

(2.72) 中的 $D(x,s;\lambda)$ 称为 **Fredholm 的一阶子式**；$D(\lambda)$ 称为 **Fredholm 分母**。这两者又都称为 **Fredholm 级数**。

### 注 3 (平方可积核的 Fredholm 公式) @44

如果核 $K(x,s)$ 关于变量 $x,s$ 是平方绝对可积的函数，上面的结论可以证明仍然有效。请参阅下列论文：T. Carleman, Math. Zeits, Vol. 9, H. 3/4, 1921；C. Г. Михлин, ДАН СССР, том 62, № 9, 1944。

### 定理 2.8 @45

解核 $\Gamma(x,s;\lambda)$ 可以用在 $\lambda$ 全平面上为绝对收敛且一致收敛的 Fredholm 级数 $D(x,s;\lambda)$ 和 $D(\lambda)$ 的商表示之。这两个级数的系数 $d_n(x,s)$ 和 $d_n$ 之间有如下关系式：

$$d_{n+1}=\int_a^b d_n(s,s)\,\mathrm{d}s. \tag{2.73}$$

### 定理 2.9 @45

解核 $\Gamma(x,s;\lambda)$ 在 $\lambda$ 全平面上是半纯函数，解核的极点都是 $D(\lambda)$ 的零点；反之，函数 $D(\lambda)$ 的所有零点都是解核的极点。

### 命题 (Fredholm 行列式的导数) @45

由 (2.73) 式，可得一般公式

$$D'(\lambda)=-\int_a^b D(s,s;\lambda)\,\mathrm{d}s. \tag{2.74}$$

### 定理 2.10 @46

解核 $\Gamma(x,s;\lambda)$ 的极点都是齐次方程 (2.51) 的特征值；反之，齐次方程 (2.51) 的每一个特征值都是解核的极点。

### 定理 2.11 @47

函数 $D(\lambda)$ 的一切零点都是齐次积分方程 (2.51) 的特征值；反之，齐次方程 (2.51) 的特征值也都是 $D(\lambda)$ 的零点。

### 例 3 (求核 $K(x,s)=x+s$ 的解核) @47

求核

$$K(x,s)=x+s \tag{2.77}$$

的解核 $\Gamma(x,s;\lambda)$。求得

$$\Gamma(x,s;\lambda)=\frac{x+s-\left[\frac{1}{2}(x+s)-xs-\frac{1}{3}\right]\lambda}{1-\lambda-\frac{\lambda^2}{12}}. \tag{2.78}$$

### 例 4 (指数核方程的解核) @48

求方程

$$\varphi(x)+\lambda\int_0^1\mathrm{e}^{x+s}\varphi(s)\,\mathrm{d}s=f(x) \tag{2.79}$$

的解核。求得解核与方程的解分别为

$$\Gamma(x,s;\lambda)=\frac{D(x,s;\lambda)}{D(\lambda)}=-\frac{2\mathrm{e}^{x+s}}{2+\lambda(\mathrm{e}^2-1)},$$

$$\varphi(x)=f(x)-\lambda\int_0^1\frac{2\mathrm{e}^{x+s}}{2+\lambda(\mathrm{e}^2-1)}f(s)\,\mathrm{d}s. \tag{2.80}$$

