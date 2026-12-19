---
chapter: 6
chapter_title: 非线性积分方程
section: "6.2"
section_title: 非线性 Fredholm 型积分方程组
pages: "161–163"
---

## 2 非线性 Fredholm 型积分方程组 @161

### 定义 (非线性 Fredholm 型积分方程组) @161

上节关于非线性积分方程 (6.1) 的论述可以推广到非线性积分方程组

$$\varphi_\alpha(x)=f_\alpha(x)+\lambda\int_a^b F_\alpha(x,y,\varphi_1(y),\cdots,\varphi_l(y))\,\mathrm{d}y\quad(\alpha=1,\cdots,l) \tag{6.10}$$

的情形，其中 $\varphi_1(x),\cdots,\varphi_l(x)$ 是未知函数，$x\in[a,b]$。假设：

1) $f_\alpha(x)$（$\alpha=1,\cdots,l$）都是已知实函数，它们定义在区间 $[a,b]$ 上，而且是连续的；

2) $F_\alpha(x,y,u_1,\cdots,u_l)$（$\alpha=1,\cdots,l$）都是 $x,y\in[a,b]$ 和实变量 $u_\alpha:p_\alpha\leqslant u_\alpha\leqslant q_\alpha$（$\alpha=1,\cdots,l$）的已知实函数，它们是有界且连续的，并且关于变量 $u_1,u_2,\cdots,u_l$ 满足 Lipschitz 条件：

$$|F_\alpha(x,y,u_1^{(1)},\cdots,u_l^{(1)})-F_\alpha(x,y,u_1^{(2)},\cdots,u_l^{(2)})|\leqslant K\sum_{j=1}^l|u_j^{(1)}-u_j^{(2)}|\quad(\alpha=1,\cdots,l),$$

其中 $K$ 是正常数，$p_\alpha$ 和 $q_\alpha$（$\alpha=1,\cdots,l$）都是实数，它们都是给定的。

### 命题 (方程组的数据界与区间条件) @162

存在常数 $m_1^{(\alpha)},m_2^{(\alpha)}$ 和正常数 $M_\alpha$（$\alpha=1,\cdots,l$），使

$$m_1^{(\alpha)}\leqslant f_\alpha(x)\leqslant m_2^{(\alpha)},\qquad |F_\alpha(x,y,u_1,\cdots,u_l)|\leqslant M_\alpha\quad(\alpha=1,\cdots,l).$$

我们还假设

$$p_\alpha<m_1^{(\alpha)}\leqslant m_2^{(\alpha)}<q_\alpha\quad(\alpha=1,\cdots,l).$$

### 构造 (方程组的逐次逼近格式) @162

为了用逐次逼近法解积分方程组 (6.10)，按下列迭代公式

$$\varphi_\alpha^{(n)}(x)=f_\alpha(x)+\lambda\int_a^b F_\alpha(x,y,\varphi_1^{(n-1)}(y),\cdots,\varphi_l^{(n-1)}(y))\,\mathrm{d}y\quad(\alpha=1,\cdots,l) \tag{6.11}$$

来依次构造 $l$ 个函数序列 $\{\varphi_\alpha^{(n)}(x)\}$（$\alpha=1,\cdots,l$）。作为零次近似，$\varphi_\alpha^{(0)}(x)$（$\alpha=1,\cdots,l$）可以取满足条件

$$p_\alpha\leqslant\varphi_\alpha^{(0)}(x)\leqslant q_\alpha\quad(\alpha=1,\cdots,l)$$

的任意连续函数；一般就取 $\varphi_\alpha^{(0)}(x)=f_\alpha(x)$（$\alpha=1,\cdots,l$）。

### 命题 (迭代序列的区间保持性) @162

只要参数 $\lambda$ 的绝对值适当小，即满足不等式

$$|\lambda|\leqslant\min\left(\frac{m_1^{(\alpha)}-p_\alpha}{M_\alpha(b-a)},\ \frac{q_\alpha-m_2^{(\alpha)}}{M_\alpha(b-a)}\right),$$

则对所有的正整数 $n$，恒有

$$p_\alpha\leqslant\varphi_\alpha^{(n)}(x)\leqslant q_\alpha\quad(\alpha=1,\cdots,l).$$

这样就保证了由迭代公式 (6.11) 逐次构造函数 $\varphi_\alpha^{(n)}(x)$（$\alpha=1,\cdots,l$）是可行的。

### 命题 (方程组迭代增量的估计) @162

利用 $F_\alpha$ 满足 Lipschitz 条件的假设，有不等式

$$|\varphi_\alpha^{(n)}(x)-\varphi_\alpha^{(n-1)}(x)|\leqslant K|\lambda|\int_a^b\sum_{j=1}^l|\varphi_j^{(n-1)}(y)-\varphi_j^{(n-2)}(y)|\,\mathrm{d}y.$$

### 命题 (条件 (6.12) 下的收敛性) @163

当

$$|\lambda|<\frac{1}{Kl(b-a)} \tag{6.12}$$

时，函数序列 $\{\varphi_\alpha^{(n)}(x)\}$（$\alpha=1,\cdots,l$）都是绝对收敛和一致收敛的，极限函数 $\varphi_\alpha(x)$（$\alpha=1,\cdots,l$）就是原先方程组 (6.10) 的解。

### 命题 (条件 (6.12) 下解的唯一性) @163

在条件 (6.12) 下，积分方程组 (6.10) 的解是唯一的。

### 命题 (方程组的小参数存在唯一性) @163

对非线性积分方程组 (6.10)，在上面所述的假设下，如果 $\lambda$ 的绝对值适当小，满足

$$|\lambda|<\min\left(\frac{m_1^{(\alpha)}-p_\alpha}{M_\alpha(b-a)},\ \frac{q_\alpha-m_2^{(\alpha)}}{M_\alpha(b-a)},\ \frac{1}{Kl(b-a)}\right),$$

则 (6.10) 就有唯一的解，它可按迭代公式 (6.11) 得出。
