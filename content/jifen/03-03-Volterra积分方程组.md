---
chapter: 3
chapter_title: 积分方程组
section: "3.3"
section_title: Volterra 积分方程组
pages: "66–66"
---

## 3 Volterra 积分方程组 @66

### 定义 (Volterra 型积分方程组) @66

如果 Fredholm 积分方程组 (3.1) 中的 $K_{jl}$ ($j,l=1,\cdots,n$) 满足下面的条件：当 $a\leqslant x\leqslant s\leqslant b$ 时，

$$K_{jl}(x,s)=0\qquad(j,l=1,\cdots,n),$$

就有如下形式的 Volterra 型积分方程组：

$$\varphi_j(x)-\lambda\sum_{l=1}^n\int_a^x K_{jl}(x,s)\varphi_l(s)\,\mathrm{d}s=f_j(x)\qquad(j=1,\cdots,n),$$

或写成向量形式的方程：

$$\varphi(x)-\lambda\int_a^x K(x,s)\varphi(s)\,\mathrm{d}s=f(x),$$

其中向量 $\varphi(x)$ 与 $f(x)$ 及矩阵 $K(x,s)$ 的定义同上节一样。

### 命题 (Volterra 积分方程组解的存在唯一性) @66

如同一个方程的情形一样，对上述形式的 Volterra 积分方程组，可以证明：它对于任何 $\lambda$ 恒存在唯一的解。
