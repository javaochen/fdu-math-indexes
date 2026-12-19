---
chapter: 2
chapter_title: 第二种 Fredholm 型积分方程
section: "2.4"
section_title: Fredholm 方程的一般情况
pages: "30–32"
---

### 构造 (核的 Fourier 重级数展开与截断) @30

一般情况的 Fredholm 方程可化为退化核的积分方程来求解。设核 $K(x,s)$ 的绝对值平方关于 $x,s\in[a,b]$ 的重积分存在，则它可展开成为 Fourier 重级数

$$K(x,s)\sim\sum_{i,k=0}^{\infty}A_{ik}\cos\frac{i\pi(x-a)}{b-a}\cos\frac{k\pi(s-a)}{b-a}. \tag{2.41}$$

这里可不考虑这个级数的收敛性。引入记号

$$P(x,s)=\sum_{i,k=0}^n A_{ik}\cos\frac{i\pi(x-a)}{b-a}\cos\frac{k\pi(s-a)}{b-a}. \tag{2.42}$$

### 构造 (Fredholm 方程的扰动形式) @31

令

$$K(x,s)-P(x,s)=K'(x,s), \tag{2.43}$$

则 Fredholm 积分方程 (2.1)

$$\varphi(x)-\lambda\int_a^b K(x,s)\varphi(s)\,\mathrm{d}s=f(x)$$

可以写成以下形式：

$$\varphi(x)-\lambda\int_a^b K'(x,s)\varphi(s)\,\mathrm{d}s=f(x)+\lambda\int_a^b P(x,s)\varphi(s)\,\mathrm{d}s. \tag{2.44}$$

(2.44) 式的右端暂时认为是已知函数，于是方程 (2.44) 可以看作是以 $K'(x,s)$ 为核的积分方程，它的参数是 $\lambda$，且以

$$f(x)+\lambda\int_a^b P(x,s)f(s)\,\mathrm{d}s \tag{2.45}$$

作为自由项。

### 命题 (余核的 Parseval 估计) @31

核 $K'(x,s)$ 是和下面的 Fourier 级数相对应的：

$$K'(x,s)\sim\sum_{i=0}^n\sum_{k=n+1}^{\infty}A_{ik}\cos\frac{i\pi(x-a)}{b-a}\cos\frac{k\pi(s-a)}{b-a}+\sum_{i=n+1}^{\infty}\sum_{k=0}^{\infty}A_{ik}\cos\frac{i\pi(x-a)}{b-a}\cos\frac{k\pi(s-a)}{b-a}. \tag{2.46}$$

引进记号

$$\int_a^b\int_a^b|K'(x,s)|^2\,\mathrm{d}x\,\mathrm{d}s=B'^2.$$

由 Parseval 等式可计算得到

$$B'^2=\frac{(b-a)^2}{2}\left\{\sum_{i=0}^n\sum_{k=n+1}^{\infty}|A_{ik}|^2+\sum_{i=n+1}^{\infty}\sum_{k=0}^{\infty}|A_{ik}|^2\right\},$$

而它又是收敛级数

$$\frac{(b-a)^2}{2}\sum_{i,k=0}^{\infty}|A_{ik}|^2$$

的余项。于是可取 $n$ 足够大，使 $B'^2$ 为任意小的正数，即选取这样的 $n$，使得以下不等式成立：

$$B'<\frac{1}{|\lambda|}. \tag{2.47}$$

### 定义 (余核 $K'$ 的解核) @32

存在 $K'^2(x,s)$ 的解核

$$\Gamma'(x,s;\lambda)=\sum_{m=1}^{\infty}\lambda^{m-1}K'_m(x,s),$$

其中 $K'_m(x,s)$ 是由 $K'(x,s)$ 得到的迭核。

### 构造 (一般 Fredholm 方程的退化核化简) @32

使方程 (2.44) 的解可写为

$$\varphi(x)=f(x)+\lambda\int_a^b P(x,s)\varphi(s)\,\mathrm{d}s+\lambda\int_a^b\Gamma'(x,t;\lambda)\left[f(t)+\lambda\int_a^b P(t,s)\varphi(s)\,\mathrm{d}s\right]\mathrm{d}t. \tag{2.48}$$

再引进记号

$$f(x)+\lambda\int_a^b\Gamma'(x,t;\lambda)f(t)\,\mathrm{d}t=F(x),$$

$$P(x,s)+\lambda\int_a^b\Gamma'(x,t;\lambda)P(t,s)\,\mathrm{d}t=K''(x,s),$$

最后就得到与 (2.44) 等价的积分方程

$$\varphi(x)-\lambda\int_a^b K''(x,s)\varphi(s)\,\mathrm{d}s=F(x). \tag{2.49}$$

注意到

$$P(x,s)=\sum_{i=1}^n\cos\frac{i\pi(x-a)}{b-a}\,b_i(s),$$

其中

$$b_i(s)=\sum_{k=1}^n A_{ik}\cos\frac{k\pi(s-a)}{b-a},$$

则有

$$\int_a^b\Gamma'(x,t;\lambda)P(t,s)\,\mathrm{d}t=\sum_{i=1}^n b_i(s)\int_a^b\Gamma'(x,t;\lambda)\cos\frac{i\pi(t-a)}{b-a}\,\mathrm{d}t,$$

从而 $K''(x,s)$ 又可写成

$$K''(x,s)=\sum_{i=1}^n a_i(x)b_i(s), \tag{2.50}$$

其中

$$a_i(x)=\cos\frac{i\pi(x-a)}{b-a}+\lambda\int_a^b\Gamma'(x,t;\lambda)\cos\frac{i\pi(t-a)}{b-a}\,\mathrm{d}t.$$

显然，$K''(x,s)$ 是一个退化核，所以方程 (2.49) 可化为线性代数方程组以求解。
