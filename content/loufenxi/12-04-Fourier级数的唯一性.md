---
chapter: 12
chapter_title: Fourier 级数
section: "12.4"
section_title: Fourier 级数的唯一性
pages: "387–393"
---

### 注 (唯一性问题) @387

设 $f\in L^1[0,2\pi]$ 等于一个三角级数

$$
f(x)=\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx),\qquad x\in[0,2\pi], \tag{12.4.1}
$$

问其系数是否必为 $f$ 的 Fourier 系数

$$
a_n=\frac{1}{\pi}\int_0^{2\pi}f(x)\cos nx\,\mathrm{d}x,\quad n=0,1,2,\cdots, \tag{12.4.2}
$$

$$
b_n=\frac{1}{\pi}\int_0^{2\pi}f(x)\sin nx\,\mathrm{d}x,\quad n=1,2,\cdots. \tag{12.4.3}
$$

即三角级数展开是否唯一；若级数乘 $\sin nx$、$\cos nx$ 后可逐项积分则显然，但逐项可积性并不平凡，故远比幂级数展开的唯一性复杂（本节为选讲内容）。

### 注 (化为零级数的系数问题) @387

唯一性问题可归结为：若

$$
\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)=0,\qquad \forall\,x\in[0,2\pi], \tag{12.4.4}
$$

是否成立

$$
a_n=b_n=0,\qquad \forall\,n=1,2,\cdots? \tag{12.4.5}
$$

### 定理 12.4.1 (Cantor–Lebesgue 定理) @387

设 $E\subset[0,2\pi]$ 是闭的可列集。若

$$
\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)=0,\qquad \forall\,x\in[0,2\pi]\setminus E, \tag{12.4.6}
$$

则 (12.4.5) 式成立。

### 注 (Cantor 与集合论) @387

Cantor 正是在研究三角级数表示的唯一性（即上述问题）时，发现处理无穷集的重要性，进而建立了集合论。

### 注 (与 Du Bois-Reymond 结果的关系) @388

在 $[0,2\pi]\setminus E$ 上为零的函数是 $[0,2\pi]$ 上的 Riemann 可积函数，故定理 12.4.1 是下述定理 12.4.2 的特例；Du Bois-Reymond 的原始结果只要求 $f$ Riemann 可积。

### 定理 12.4.2 (Du Bois-Reymond–de la Vallée-Poussin 定理) @388

设 $f\in L^1_\#(\mathbb{R})$，$E$ 为可列闭集，$f$ 在 $\mathbb{R}\setminus E$ 中局部有界。若 (12.4.1) 对任何 $x\notin E$ 成立，则 (12.4.1) 右端必为 $f$ 的 Fourier 级数，即 (12.4.2)、(12.4.3) 成立。

### 引理 12.4.3 (Cantor 引理) @388

设 $\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx)$ 在区间 $[a,b]$ 上收敛，则

$$
\lim_{n\to+\infty}a_n=\lim_{n\to+\infty}b_n=0.
$$

### 注 (Cantor 引理的推广) @388

由 Cantor 引理的证明可见，其中的区间 $[a,b]$ 可以换成正测度集。

### 引理 12.4.4 (Riemann 第二定理) @388

设 $\lim_{n\to+\infty}c_n=0$，则

$$
\lim_{h\to0}\sum_{n=1}^{\infty}\frac{c_n\sin^2 nh}{n^2h}=0. \tag{12.4.10}
$$

### 引理 12.4.5 @389

设 $\sum_{n=1}^{\infty}c_n=A$，则

$$
\lim_{h\to0}\sum_{n=1}^{\infty}c_n\left(\frac{\sin nh}{nh}\right)^2=A. \tag{12.4.11}
$$

### 引理 12.4.6 (可列闭集必有孤立点) @389

$\mathbb{R}^n$ 中的可列闭集必有孤立点。

### 定义 (二阶广义导数) @390

对函数 $g$，若极限 $\lim_{h\to0}\dfrac{\Delta_h^2g(x)}{h^2}$ 存在，则称之为 $g$ 在点 $x$ 的二阶广义导数，记作 $g^{[2]}(x)$，其中当 $h\neq0$ 时

$$
\Delta_h^2g(x)=g(x+h)+g(x-h)-2g(x).
$$

（原书该符号扫描不清，按其“二阶”之称记作 $g^{[2]}$）

### 引理 12.4.7 @390

设函数 $g\in C[a,b]$，在区间 $[a,b]$ 内的二阶广义导数 $g^{[2]}$ 存在，且 $m\leqslant g^{[2]}\leqslant M$。则对任何 $h\in\left(0,\dfrac{b-a}{2}\right)$，当 $a+h\leqslant x\leqslant b-h$ 时，

$$
m\leqslant\frac{\Delta_h^2g(x)}{h^2}\leqslant M. \tag{12.4.12}
$$

### 注 (凸函数看法) @390

引理 12.4.7 亦可由习题 6.3.B 第 15 题得到：$\dfrac{Mx^2}{2}-g(x)$ 与 $g(x)-\dfrac{mx^2}{2}$ 均为凸函数，由此推出 (12.4.12) 式。

### 注 (Riemann 第一定理) @391

定理 12.4.2 的证明中不妨设 $a_0=0$，对 (12.4.1) 形式逐项积分两次得

$$
F(x)=-\sum_{n=1}^{\infty}\frac{a_n\cos nx+b_n\sin nx}{n^2},\qquad x\in\mathbb{R}, \tag{12.4.13}
$$

由引理 12.4.3 知 $F\in C(\mathbb{R})$，且

$$
F^{[2]}(x)=f(x),\qquad \forall\,x\in\mathbb{R}\setminus E. \tag{12.4.15}
$$

(12.4.15) 式称为 Riemann 第一定理。
