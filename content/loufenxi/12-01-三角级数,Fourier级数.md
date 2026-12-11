---
chapter: 12
chapter_title: Fourier 级数
section: "12.1"
section_title: 三角级数, Fourier 级数
pages: "350–355"
---

### 定义 (三角级数) @350

设 $\ell>0$，形如

$$
\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{\ell}+b_n\sin\frac{n\pi x}{\ell}\right) \tag{12.1.1}
$$

的函数项级数称为（周期为 $2\ell$ 的）三角级数。

### 定义 (Fourier 级数、Fourier 系数) @350

将三角级数形式逐项积分，得

$$
a_n=\frac{1}{\ell}\int_0^{2\ell}f(x)\cos\frac{n\pi x}{\ell}\,\mathrm{d}x,\qquad b_n=\frac{1}{\ell}\int_0^{2\ell}f(x)\sin\frac{n\pi x}{\ell}\,\mathrm{d}x,\quad n\geqslant 0. \tag{12.1.2}
$$

一般地，若存在以 $2\ell$ 为周期且在 $[0,2\ell]$ 上 Lebesgue 可积的 $f$ 使 (12.1.2) 成立，则称 (12.1.1) 式中的三角级数为 $f$ 的 Fourier 级数，记为

$$
f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}\left(a_n\cos\frac{n\pi x}{\ell}+b_n\sin\frac{n\pi x}{\ell}\right), \tag{12.1.3}
$$

$\{a_n\},\{b_n\}$ 称为 $f$ 的 Fourier 系数。

### 注 (周期化与端点取值) @350

伸缩变换可把 $2\ell$ 为周期的函数化为 $2\pi$ 为周期的函数，故以下主要考虑 $\ell=\pi$ 的情形。给出一个周期上的值即确定整个周期函数；零测集上的值不影响积分，故所给函数可在零测集上无定义，$[0,2\pi]$（或 $[-\pi,\pi]$）端点的值可能不相等。

### 注 (函数类记号与可积约定) @350

$L^p_\#(\mathbb{R})$ 表示 $\mathbb{R}$ 上以 $2\pi$ 为周期且在一个周期上 $p$ 次可积的实函数全体；$C^k_\#(\mathbb{R})$ 表示以 $2\pi$ 为周期且 $k$ 阶连续可导的实函数全体，$C^0_\#(\mathbb{R})$ 简记为 $C_\#(\mathbb{R})$，类似地可引入 $C^{\alpha}_\#(\mathbb{R})$ 等记号。不引起混淆时把 $L^p[0,2\pi]$、$C^k_\#[0,2\pi]$ 视为 $L^p_\#(\mathbb{R})$、$C^k_\#(\mathbb{R})$。脚注：本章"可积"无特别声明均指 Lebesgue 可积，故可积即绝对可积。

## 三角级数的复形式 @352

### 定义 (三角级数的复形式) @352

由 $\cos x=\dfrac{\mathrm{e}^{\mathrm{i}x}+\mathrm{e}^{-\mathrm{i}x}}{2}$、$\sin x=\dfrac{\mathrm{e}^{\mathrm{i}x}-\mathrm{e}^{-\mathrm{i}x}}{2\mathrm{i}}$，三角级数

$$
\frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n\cos nx+b_n\sin nx) \tag{12.1.4}
$$

至少在形式上可化为级数

$$
\sum_{n=-\infty}^{\infty}c_n\mathrm{e}^{\mathrm{i}nx}, \tag{12.1.5}
$$

其中

$$
c_0=\frac{a_0}{2},\qquad c_n=\frac{a_n-b_n\mathrm{i}}{2},\qquad c_{-n}=\frac{a_n+b_n\mathrm{i}}{2},\quad n\geqslant 1. \tag{12.1.6}
$$

(12.1.5) 称为 (12.1.4) 的复形式。

### 注 (复形式与幂级数) @352

复形式具有幂级数形式，故可能利用幂级数的性质研究三角级数；但所讨论的三角级数对应的复级数时常位于幂级数收敛域的边界上，因此直接利用幂级数来研究三角级数通常不很方便。

## 偶延拓、奇延拓 @352

### 命题 (偶函数与奇函数的 Fourier 系数) @352

若 $f\in L^1_\#(\mathbb{R})$ 是偶函数，则

$$
a_n=\frac{2}{\pi}\int_0^{\pi}f(x)\cos nx\,\mathrm{d}x,\qquad b_n=0,\qquad \forall n\geqslant 0; \tag{12.1.7}
$$

若 $f\in L^1_\#(\mathbb{R})$ 是奇函数，则

$$
a_n=0,\qquad b_n=\frac{2}{\pi}\int_0^{\pi}f(x)\sin nx\,\mathrm{d}x,\qquad \forall n\geqslant 0. \tag{12.1.8}
$$

### 定义 (偶延拓、奇延拓；余弦级数、正弦级数) @352

设 $f\in L^1[0,\pi]$，可延拓成以 $2\pi$ 为周期的偶函数

$$
f_e(x)=f(|x|),\qquad \forall x\in[-\pi,\pi], \tag{12.1.9}
$$

称为 $f$ 的偶延拓，其 Fourier 级数只含余弦项；据此把 $[0,\pi]$ 上的函数展开，简称展开成余弦级数。又可延拓成奇函数

$$
f_o(x)=\operatorname{sgn}(x)f(|x|),\qquad \forall x\in[-\pi,\pi], \tag{12.1.10}
$$

称为奇延拓，相应展开简称展开成正弦级数。

### 例 12.1.1 @353

将 $f(x)=x\ (x\in[0,2\pi])$ 展开成 Fourier 级数。算得 $a_0=2\pi$，$a_n=0\ (n\geqslant1)$，$b_n=-\dfrac{2}{n}$，故

$$
f(x)\sim\pi-\sum_{n=1}^{\infty}\frac{2}{n}\sin nx. \tag{12.1.11}
$$

式中 $f$ 默认为以 $2\pi$ 为周期的函数，"$\sim$"不能随意换成"="；若用表达式 $x$ 代替 $f(x)$，宜写成

$$
x\sim\pi-\sum_{n=1}^{\infty}\frac{2}{n}\sin nx,\qquad x\in[0,2\pi]. \tag{12.1.12}
$$

### 例 12.1.2 @353

将 $f(x)=x^2\ (x\in[0,2\pi])$ 展开成 Fourier 级数。算得 $a_0=\dfrac{8\pi^2}{3}$，$a_n=\dfrac{4}{n^2}$，$b_n=-\dfrac{4\pi}{n}\ (n\geqslant1)$，故

$$
f(x)\sim\frac{4\pi^2}{3}+\sum_{n=1}^{\infty}\left(\frac{4}{n^2}\cos nx-\frac{4\pi}{n}\sin nx\right). \tag{12.1.13}
$$

### 例 12.1.3 @353

设 $\alpha\neq0$，将 $f(x)=\mathrm{e}^{\alpha x}\ (x\in[0,2\pi])$ 展开成 Fourier 级数。算得

$$
a_n=\frac{\alpha(\mathrm{e}^{2\pi\alpha}-1)}{\pi(n^2+\alpha^2)},\qquad b_n=-\frac{n(\mathrm{e}^{2\pi\alpha}-1)}{\pi(n^2+\alpha^2)},\qquad n\geqslant 0,
$$

故

$$
f(x)\sim\frac{\mathrm{e}^{2\pi\alpha}-1}{2\pi\alpha}+\sum_{n=1}^{\infty}\frac{\mathrm{e}^{2\pi\alpha}-1}{\pi(n^2+\alpha^2)}(\alpha\cos nx-n\sin nx). \tag{12.1.14}
$$

### 例 12.1.4 @354

设 $\alpha$ 非整，将 $f(x)=\cos(\alpha x)\ (x\in[0,2\pi])$ 展开成 Fourier 级数。本例可看作例 12.1.3 的特例：

$$
f(x)\sim\frac{\sin(2\pi\alpha)}{2\pi\alpha}+\sum_{n=1}^{\infty}\frac{2\sin(\pi\alpha)}{\pi(n^2-\alpha^2)}\bigl(-\alpha\cos(\pi\alpha)\cos nx+n\sin(\pi\alpha)\sin nx\bigr). \tag{12.1.15}
$$

### 例 12.1.5 @354

将 $f(x)=1\ (x\in[0,\pi])$ 展开成正弦级数。$b_n=\dfrac{2}{\pi}\int_0^{\pi}\sin nx\,\mathrm{d}x=\dfrac{2(1-(-1)^n)}{n\pi}$ 只在 $n$ 为奇数时非零，故原书 (12.1.16) 写作

$$
f(x)\sim\sum_{n=0}^{\infty}\frac{4}{n\pi}\sin(2n+1)x. \tag{12.1.16}
$$

按 $b_n$ 的取值，右端应理解为 $\sum_{k=0}^{\infty}\dfrac{4}{(2k+1)\pi}\sin(2k+1)x$。

### 例 12.1.6 @354

在 (9.4.10) 式中已建立 $\sum_{n=1}^{\infty}\dfrac{\cos nx}{n}=-\ln\left(2\sin\dfrac{x}{2}\right)$，$\forall x\in(0,2\pi)$。故令 $f(x)=-\ln\left(2\sin\dfrac{x}{2}\right)\ (x\in(0,2\pi))$，可期望 $f$ 的 Fourier 级数为 $\sum_{n=1}^{\infty}\dfrac{\cos nx}{n}$，系数计算留作习题。
