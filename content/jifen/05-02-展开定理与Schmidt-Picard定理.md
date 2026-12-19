---
chapter: 5
chapter_title: 第一种 Fredholm 型积分方程
section: "5.2"
section_title: 展开定理·Schmidt-Picard 定理
pages: "129–135"
---

## 2 展开定理·Schmidt-Picard 定理 @129

### 定理 5.1 @129

设 $\{\lambda_i\}$ 是方程 (5.1) 或核 $k(x,y)$ 的一切特征值，$\{\varphi_i(x),\psi_i(x)\}$ 是与 $\{\lambda_i\}$ 对应的正交标准的相伴特征函数对系；又设 $g(x)$ 是区间 $[a,b]$ 上给定的平方绝对可积函数，且

$$\int_a^b|k(x,y)|^2\,\mathrm{d}y<M\qquad(M\text{ 是正常数}). \tag{5.7}$$

则函数

$$f(x)=\int_a^b k(x,y)g(y)\,\mathrm{d}y$$

可展成绝对收敛且一致收敛的级数：

$$f(x)=\sum_{i=1}^\infty f_i\varphi_i(x),\qquad f_i=\int_a^b f(x)\overline{\varphi_i(x)}\,\mathrm{d}x. \tag{5.8}$$

### 命题 (展开系数的表示) @130

在定理 5.1 的条件下，对 $f=kg$ 的展开系数有

$$f_j=\int_a^b f(x)\overline{\varphi_j(x)}\,\mathrm{d}x=\int_a^b\int_a^b k(x,y)\overline{\varphi_j(x)}g(y)\,\mathrm{d}x\,\mathrm{d}y=\frac{1}{\lambda_j}\int_a^b\overline{\psi_j(y)}g(y)\,\mathrm{d}y, \tag{5.9}$$

并且

$$\sum_{j=1}^\infty\lambda_j^2|f_j|^2\leqslant\int_a^b|g(x)|^2\,\mathrm{d}x<\infty.$$

### 定理 5.2 @131

设 $\{\lambda_i\}$ 是方程 (5.1) 的一切特征值，$\{\varphi_i(x),\psi_i(x)\}$ 是与 $\{\lambda_i\}$ 对应的正交标准的相伴特征函数对系；又设 $f(x)$ 是给定在区间 $[a,b]$ 上的平方绝对可积函数，且

$$\int_a^b|k(x,y)|^2\,\mathrm{d}x<M\qquad(M\text{ 是正常数}). \tag{5.11}$$

则函数

$$F(x)=\int_a^b\overline{k(y,x)}f(y)\,\mathrm{d}y$$

可展成绝对收敛且一致收敛的级数：

$$F(x)=\sum_{i=1}^\infty F_i\psi_i(x),\qquad F_i=\int_a^b F(x)\overline{\psi_i(x)}\,\mathrm{d}x. \tag{5.12}$$

### 定理 5.3 (Schmidt-Picard 定理) @132

设 $\{\lambda_i\}$ 和 $\{\varphi_i(x),\psi_i(x)\}$ 是方程 (5.1) 的所有特征值和相应的正交标准相伴特征函数对系，又设正交标准系 $\{\varphi_i(x)\}$ 是完备的，则方程 (5.1) 有解的充分必要条件是级数

$$\sum_{i=1}^\infty\lambda_i^2|f_i|^2,\qquad f_i=(f,\varphi_i) \tag{5.13}$$

收敛。

### 定义 (正交标准系对函数的完备性) @133

设给定函数 $f(x)\in L_2[a,b]$。若正交标准函数系 $\{\varphi_i(x)\}$ 使 $f(x)$ 的 Parseval 等式

$$\int_a^b|f(x)|^2\,\mathrm{d}x=\sum_{i=1}^\infty|(f,\varphi_i)|^2$$

成立，则称 $\{\varphi_i(x)\}$ 对 $f(x)$ 是完备的。

### 构造 (Schmidt-Picard 近似序列) @133

对任意 $f(x)\in L_2[a,b]$，考虑函数序列

$$g_n(x)=\sum_{i=1}^n\lambda_i f_i\psi_i(x),\qquad f_i=(f,\varphi_i). \tag{5.14}$$

### 定理 5.4 @133

记 $kg_n=\int_a^b k(x,y)g_n(y)\,\mathrm{d}y$。当且仅当正交标准系 $\{\varphi_i(x)\}$ 对于 $f(x)$ 是完备的时，序列 $kg_n$ 均值收敛于 $f(x)$。特别是，若方程 (5.1) 的解存在，则 $kg_n$ 一致收敛于 $f(x)$。

### 定理 5.5 @134

若方程 (5.1) 的解 $g(x)$ 存在，则当且仅当 $\{\psi_i(x)\}$ 对于 $g(x)$ 是完备的时，$g_n(x)$ 均值收敛于 $g(x)$。特别是，若

$$g(x)=\int_a^b\overline{k(y,x)}h(y)\,\mathrm{d}y,$$

其中 $h(y)$ 是某个在 $[a,b]$ 上平方绝对可积的函数，则 $g_n(x)$ 一致收敛于 $g(x)$。
