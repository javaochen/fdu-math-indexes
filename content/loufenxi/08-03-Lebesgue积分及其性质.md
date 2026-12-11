---
chapter: 8
chapter_title: 积分
section: "8.3"
section_title: Lebesgue 积分及其性质
pages: "33–50"
---

## Lebesgue 积分 @33

### 定义 8.3.1 (Lebesgue 积分) @33

设 $E\subseteq\mathbb{R}^n$ 可测。若 $f:E\to[0,+\infty]$ 可测，定义

$$\int_E f(x)\,\mathrm{d}x=\sup\left\{\sum_{j=1}^{N}\alpha_j|E_j|\;\middle|\;0\leqslant\sum_{j=1}^{N}\alpha_j\chi_{E_j}\leqslant f\right\}. \tag{8.3.1}$$

一般地对可测 $f:E\to[-\infty,+\infty]$，若 $\int_E f^+(x)\,\mathrm{d}x$ 与 $\int_E f^-(x)\,\mathrm{d}x$ 至少一个有限，定义

$$\int_E f(x)\,\mathrm{d}x=\int_E f^+(x)\,\mathrm{d}x-\int_E f^-(x)\,\mathrm{d}x; \tag{8.3.2}$$

两者均有限时称 $f$ 在 $E$ 上 Lebesgue 可积。$\int_E f\,\mathrm{d}m$ 也用来区别于 Riemann 积分。

### 注 (非负可积函数的积分表示) @33

对非负可积函数 $f$，简单函数的并集可限于有限测度者：

$$\int_E f(x)\,\mathrm{d}x=\sup\left\{\sum_{j=1}^{N}\alpha_j|E_j|\;\middle|\;0\leqslant\sum_{j=1}^{N}\alpha_j\chi_{E_j}\leqslant f,\ \bigcup_{j=1}^{N}E_j\ \text{有有限测度}\right\}. \tag{8.3.3}$$

### 注 (有界可测函数必可积与按值划分) @33

若 $E$ 有有限测度、$f$ 是 $E$ 上的有界可测函数，则 $f$ 一定可积，且

$$\int_E f(x)\,\mathrm{d}x=\lim_{\substack{\|P\|\to0+\\ P:\,a=a_0<a_1<\cdots<a_j=b}}\sum_{i=1}^{j}\alpha_i\left|\{a_{i-1}\leqslant f<a_i\}\right|, \tag{8.3.4}$$

其中 $f(E)\subset[a,b]$，$\alpha_i\in[a_{i-1},a_i]$。可见 Lebesgue 积分的存在性条件比 Riemann 积分弱得多，且它是对函数值而非对积分区域作划分。

### 注 (向量值与复值函数的积分) @34

$f=(f_1,f_2,\cdots,f_k)^{\mathrm{T}}$ 在 $E$ 上 Lebesgue 可积指每个分量 $f_j$ 在 $E$ 上可积，并记

$$\int_E f(x)\,\mathrm{d}x=\left(\int_E f_1(x)\,\mathrm{d}x,\int_E f_2(x)\,\mathrm{d}x,\cdots,\int_E f_k(x)\,\mathrm{d}x\right)^{\mathrm{T}};$$

复值函数的积分按实部、虚部分别定义。

## 可积函数空间 @34

### 定义 ($p$ 次可积函数与 $L^p$ 空间) @34

设 $1\leqslant p<+\infty$，$E\subseteq\mathbb{R}^n$ 可测且测度非零。若 $f:E\to\mathbb{R}^k$ 可测且 $|f|^p$ 在 $E$ 上可积，称 $f$ 为 $E$ 上的 $p$ 次可积函数，其全体记作 $L^p(E;\mathbb{R}^k)$，并定义

$$\|f\|_{L^p(E;\mathbb{R}^k)}=\left(\int_E|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}. \tag{8.3.5}$$

$L^p(E;\mathbb{C}^k)$ 类似定义；$L^p(E;\mathbb{R})$ 简记 $L^p(E)$，$\|f\|_{L^p(E;\mathbb{R}^k)}$ 简记 $\|f\|_p$。

### 定义 (局部 $p$ 次可积) @34

若对任何紧包含于 $E$ 的正测度集 $D$，均有 $f|_{D}\in L^p(D;\mathbb{R}^k)$，则称 $f\in L^p_{loc}(E;\mathbb{R}^k)$。

### 定义 (本性上界、本性下界与本性质有界) @34

对 $E$ 上实函数 $f$，称

$$\operatorname{esssup}_{x\in E}f(x)=\inf_{\omega\ \text{零测集}}\ \sup_{x\in E\setminus\omega}f(x),\qquad \operatorname{essinf}_{x\in E}f(x)=\sup_{\omega\ \text{零测集}}\ \inf_{x\in E\setminus\omega}f(x)$$

为 $f$ 在 $E$ 上的本性上界与本性下界；记 $\|f\|_\infty\equiv\|f\|_{L^\infty(E)}=\operatorname{esssup}|f|$，$\|f\|_\infty$ 有限时称 $f$ 本性质有界，$E$ 上本性质有界的函数全体记作 $L^\infty(E;\mathbb{R}^k)$。当 $E$ 为有界闭区域、$f\in C(E)$ 时 $\|f\|_{L^\infty(E)}=\|f\|_{C(E)}$。

### 注 (几乎处处相等的函数视为同一函数) @35

两个几乎处处相等的函数在积分中表现一样，故约定视它们为同一个函数。于是 $L^p(E;\mathbb{R}^k)$ 的元素实质上是几乎处处等于某个 $p$ 次可积函数 $f$ 的函数组成的等价类，这与用基本列构造实数类似。

## Lebesgue 积分的基本性质 @35

### 命题 (性质 1：绝对可积性) @35

$f$ 在 $E$ 上可积当且仅当 $|f|$ 在 $E$ 上可积。进一步，$f$ 可积时成立三角不等式

$$\left|\int_E f(x)\,\mathrm{d}x\right|\leqslant\int_E|f(x)|\,\mathrm{d}x. \tag{8.3.6}$$

### 命题 (性质 2：简单函数的积分) @35

若 $f=\sum_{j=1}^{N}\alpha_j\chi_{E_j}$ 为 $E$ 上的简单函数且各 $|E_j|$ 有限，则 $f$ 可积，且

$$\int_E f(x)\,\mathrm{d}x=\sum_{j=1}^{N}\alpha_j|E_j|. \tag{8.3.7}$$

若 $\{E_j\}$ 是 $E$ 中一列两两不交的可测子集，则 $\sum_{j=1}^{\infty}\alpha_j\chi_{E_j}$ 可积当且仅当 $\sum_{j=1}^{\infty}\alpha_j|E_j|$ 绝对收敛（规定 $0\cdot\infty=0$），此时

$$\int_E\sum_{j=1}^{\infty}\alpha_j\chi_{E_j}(x)\,\mathrm{d}x=\sum_{j=1}^{\infty}\alpha_j|E_j|. \tag{8.3.8}$$

### 命题 (性质 3：保序性) @35

若 $f,h$ 在 $E$ 上可积且 $f\leqslant g\leqslant h$，则 $g$ 可积，且

$$\int_E f(x)\,\mathrm{d}x\leqslant\int_E g(x)\,\mathrm{d}x\leqslant\int_E h(x)\,\mathrm{d}x.$$

此时 $\int_E f<\int_E g$ 当且仅当 $\{f<g\}$ 是正测度集。

### 命题 (性质 4：非负可测函数列的单调收敛) @35

设 $E$ 上非负可测函数列 $\{f_k\}$ 单调增加且几乎处处收敛于 $f:E\to[0,+\infty]$，则

$$\lim_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x=\int_E f(x)\,\mathrm{d}x. \tag{8.3.9}$$

### 命题 (性质 5：区域可加性) @36

若 $f$ 在 $E$ 上可积，且 $E$ 是至多可列的可测集族 $\{E_j\mid j\in J\}$ 的不交并，则 $f$ 在每个 $E_j$ 上可积，且

$$\int_E f(x)\,\mathrm{d}x=\sum_{j\in J}\int_{E_j}f(x)\,\mathrm{d}x. \tag{8.3.11}$$

条件减弱为 $f^+$ 或 $f^-$ 可积时，上式也成立。

### 注 8.3.1 (不交性可减弱为零测交) @37

可把 $\{E_j\mid j\in J\}$ 两两不交改为：对不同 $i,j\in J$，$E_i\cap E_j$ 是零测度集。具体应用中将用到可测函数的像集是零测度集这一性质（习题 8.3.A 第 8 题）。

### 注 8.3.2 (一元积分的定向约定) @37

对一元函数的积分令 $\int_b^a f(x)\,\mathrm{d}x=-\int_a^b f(x)\,\mathrm{d}x$。这样，若 $f$ 在 $[A,B]$ 上可积，则对任何 $a,b,c\in[A,B]$ 总有

$$\int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x. \tag{8.3.12}$$

### 命题 (性质 6：线性可加性) @37

若 $f,g$ 在 $E$ 上可积，则对任何 $\alpha,\beta\in\mathbb{R}$，$\alpha f+\beta g$ 可积，且

$$\int_E(\alpha f(x)+\beta g(x))\,\mathrm{d}x=\alpha\int_E f(x)\,\mathrm{d}x+\beta\int_E g(x)\,\mathrm{d}x. \tag{8.3.13}$$

### 命题 (性质 7：绝对连续性) @38

若 $f$ 可积，则对任何 $\varepsilon>0$ 存在 $\delta>0$，使当可测集 $\omega\subseteq E$ 的测度小于 $\delta$ 时 $\int_\omega|f(x)|\,\mathrm{d}x<\varepsilon$，即

$$\lim_{\substack{|\omega|\to0+\\ \omega\subseteq E\ \text{可测}}}\int_\omega|f(x)|\,\mathrm{d}x=0. \tag{8.3.15}$$

特别地

$$\lim_{M\to+\infty}\int_{\{|f|\geqslant M\}}|f(x)|\,\mathrm{d}x=0. \tag{8.3.16}$$

### 命题 (性质 8：三角不等式) @39

设 $f:E\to\mathbb{R}^m$ 可积，则

$$\left|\int_E f(x)\,\mathrm{d}x\right|\leqslant\int_E|f(x)|\,\mathrm{d}x. \tag{8.3.17}$$

### 命题 (性质 9：积分第一中值定理) @39

若 $f$ 有界，$g$ 非负可积，则存在 $\eta$ 满足 $\inf\limits_{x\in E}f(x)\leqslant\eta\leqslant\sup\limits_{x\in E}f(x)$，使得

$$\int_E f(x)g(x)\,\mathrm{d}x=\eta\int_E g(x)\,\mathrm{d}x. \tag{8.3.18}$$

特别地，若 $E$ 连通且 $f$ 连续，则存在 $\xi\in E$ 使

$$\int_E f(x)g(x)\,\mathrm{d}x=f(\xi)\int_E g(x)\,\mathrm{d}x; \tag{8.3.19}$$

进一步，若 $E^\circ$ 是区域且 $\partial E$ 是零测度集，则可取 $\xi\in E^\circ$。

### 命题 (性质 10：平移变换公式) @40

若 $f:E\to\mathbb{R}^n$ 可积，则对任何 $x_0\in\mathbb{R}^n$，

$$\int_{E+x_0}f(x-x_0)\,\mathrm{d}x=\int_E f(x)\,\mathrm{d}x. \tag{8.3.20}$$

### 命题 (性质 11：平行多面体的体积公式) @40

设 $\xi_1,\xi_2,\cdots,\xi_n$ 是 $\mathbb{R}^n$ 中的 $n$ 个向量，则由它们张成的平行多面体

$$\mathcal{P}(\xi_1,\xi_2,\cdots,\xi_n)=\left\{\sum_{k=1}^{n}\alpha_k\xi_k\;\middle|\;\alpha_k\in[0,1],\ 1\leqslant k\leqslant n\right\}$$

的体积（测度）为 $|\det(\xi_1,\xi_2,\cdots,\xi_n)|$。

### 命题 (性质 12：连续型 Hölder 不等式) @41

设 $p,q\in(1,+\infty)$ 为对偶数，$f\in L^p(E)$，$g\in L^q(E)$，则 $fg$ 可积，且

$$\left|\int_E f(x)g(x)\,\mathrm{d}x\right|\leqslant\left(\int_E|f(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}\left(\int_E|g(x)|^q\,\mathrm{d}x\right)^{\frac{1}{q}}. \tag{8.3.22}$$

当 $p=q=2$ 时该不等式称为 Cauchy–Schwarz 不等式。对 $f\in L^p(E)$、$g\in L^q(E)$ 记 $\langle f,g\rangle=\int_E f(x)g(x)\,\mathrm{d}x$，称为对偶积。

### 注 8.3.3 (Hölder 不等式的范数形式与加权形式) @41

(8.3.22) 式可写为

$$\|fg\|_1\leqslant\|f\|_p\|g\|_q, \tag{8.3.23}$$

上式对 $p=1,q=+\infty$ 也成立。若 $\mu$ 为非负可积函数，且 $|f|^p\mu$ 以及 $|g|^q\mu$ 可积，则

$$\left|\int_E f(x)g(x)\mu(x)\,\mathrm{d}x\right|\leqslant\left(\int_E|f(x)|^p\mu(x)\,\mathrm{d}x\right)^{\frac{1}{p}}\left(\int_E|g(x)|^q\mu(x)\,\mathrm{d}x\right)^{\frac{1}{q}}, \tag{8.3.24}$$

其中非负函数 $\mu$ 称为权函数，此式称为加权的 Hölder 不等式。

### 注 8.3.4 (范数的对偶表示) @42

由 Hölder 不等式，对 $1\leqslant p\leqslant+\infty$ 及 $\mathbb{R}^n$ 上的可测函数 $f$ 均成立

$$\|f\|_p=\sup_{\substack{g\in L^q(\mathbb{R}^n)\\ \|g\|_q\neq0}}\frac{\int_{\mathbb{R}^n}f(x)g(x)\,\mathrm{d}x}{\|g\|_q}=\sup_{\substack{g\in L^q(\mathbb{R}^n)\\ \|g\|_q=1}}\int_{\mathbb{R}^n}f(x)g(x)\,\mathrm{d}x. \tag{8.3.25}$$

更一般地，对可测函数 $f:\mathbb{R}^n\to\mathbb{R}^m$ 成立

$$\|f\|_p=\sup_{\substack{g\in L^q(\mathbb{R}^n;\mathbb{R}^m)\\ \|g\|_q=1}}\int_{\mathbb{R}^n}f(x)\cdot g(x)\,\mathrm{d}x. \tag{8.3.26}$$

本质上，离散型与连续型 Hölder 不等式等价。

### 命题 (性质 13：Minkowski 不等式) @42

设 $E\subseteq\mathbb{R}^n$ 可测，$1\leqslant p<+\infty$，$f_k\in L^p(E)\ (1\leqslant k\leqslant m)$，则

$$\left(\int_E\left|\sum_{k=1}^{m}f_k(x)\right|^p\mathrm{d}x\right)^{\frac{1}{p}}\leqslant\sum_{k=1}^{m}\left(\int_E|f_k(x)|^p\,\mathrm{d}x\right)^{\frac{1}{p}}. \tag{8.3.27}$$

### 注 8.3.5 (Minkowski 不等式的范数形式) @43

(8.3.27) 式可写为

$$\left\|\sum_{k=1}^{m}f_k\right\|_p\leqslant\sum_{k=1}^{m}\|f_k\|_p, \tag{8.3.28}$$

$p=+\infty$ 时同样成立。故对 $1\leqslant p\leqslant+\infty$，$\|\cdot\|_p$ 是 $L^p(E)$ 中的范数，$(L^p(E),\|\cdot\|_p)$ 构成赋范线性空间。

## 收敛定理 @43

### 定理 8.3.1 (Lévy 单调收敛定理) @43

设 $E\subseteq\mathbb{R}^n$ 可测，$f_k:E\to\mathbb{R}$ 可积，且几乎处处单调增加：

$$f_k(x)\leqslant f_{k+1}(x),\qquad \forall k\geqslant1,\ \text{a.e. } x\in E,$$

则

$$\lim_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x=\int_E\lim_{k\to+\infty}f_k(x)\,\mathrm{d}x, \tag{8.3.29}$$

其中上式两边都允许取 $+\infty$。

### 定理 8.3.2 (Fatou 引理) @43

设 $E\subseteq\mathbb{R}^n$ 可测，$f_k,g:E\to\mathbb{R}$ 可积，且

$$f_k(x)\geqslant g(x),\qquad \forall k\geqslant1,\ \text{a.e. } x\in E,$$

则

$$\int_E\varliminf_{k\to+\infty}f_k(x)\,\mathrm{d}x\leqslant\varliminf_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x. \tag{8.3.30}$$

### 定理 8.3.3 (Lebesgue 控制收敛定理) @44

设 $E\subseteq\mathbb{R}^n$ 可测，$f_k,g:E\to\mathbb{R}$ 可积 $(k\geqslant1)$，满足

$$|f_k(x)|\leqslant g(x),\qquad \forall k\geqslant1,\ \text{a.e. } x\in E, \tag{8.3.31}$$

$$\lim_{k\to+\infty}f_k(x)=f(x),\qquad \text{a.e. } x\in E, \tag{8.3.32}$$

则 $f$ 可积，且

$$\int_E f(x)\,\mathrm{d}x=\lim_{k\to+\infty}\int_E f_k(x)\,\mathrm{d}x. \tag{8.3.33}$$

### 定理 8.3.4 (依测度收敛的控制收敛定理) @44

设 $E\subseteq\mathbb{R}^n$ 可测，$f_k,g:E\to\mathbb{R}$ 可积 $(k\geqslant1)$，$\{f_k\}$ 依测度收敛于 $f$，且满足 (8.3.31) 式，则 (8.3.33) 式成立。

### 例 8.3.1 (Jensen 不等式) @45

设可测集 $E\subseteq\mathbb{R}^n$ 具有有限正测度，$\Omega$ 是 $\mathbb{R}^m$ 中的凸区域，$\varphi:\Omega\to\mathbb{R}$ 是凸函数，$f:E\to\Omega$ 可积，则

$$\varphi\left(\frac{1}{|E|}\int_E f(x)\,\mathrm{d}x\right)\leqslant\frac{1}{|E|}\int_E\varphi(f(x))\,\mathrm{d}x. \tag{8.3.36}$$

方法：先证积分均值 $y_0\in\Omega$，再用凸函数在 $y_0$ 处的支撑超平面估计 $\varphi(y)\geqslant\varphi(y_0)+\langle\nu,y-y_0\rangle$。

### 例 8.3.2 ($L^p$ 范数当 $p\to+\infty$ 的极限) @45

设 $E\subseteq\mathbb{R}^n$ 可测且有有限正测度，$f$ 为 $E$ 上本性质有界的可测函数，则

$$\lim_{p\to+\infty}\|f\|_p=M\equiv\|f\|_\infty. \tag{8.3.37}$$

进一步，若 $M>0$，则

$$\lim_{p\to+\infty}\frac{\int_E|f(x)|^{p+1}\,\mathrm{d}x}{\int_E|f(x)|^p\,\mathrm{d}x}=M. \tag{8.3.38}$$

方法：法 I 用 $\|f\|_p\leqslant M|E|^{\frac{1}{p}}$ 与 $\{|f|>M-\varepsilon\}$ 上的下界估计夹逼；法 II 用 Hölder 不等式证 $p\mapsto\int|f|^{p+1}/\int|f|^p$ 单调增且有上界，再由 Stolz 公式取极限。

### 注 8.3.6 (Riemann 可积性对函数值截断不封闭) @47

处理 Riemann 积分时须特别注意函数的可积性。例如 $f$ 在 Jordan 可测集 $E$ 上 Riemann 可积甚至连续，令

$$h(x)=\begin{cases}f(x),&f(x)\geqslant1,\\ 0,&f(x)<1,\end{cases}$$

则 $h$ 不一定 Riemann 可积；但作为 Lebesgue 积分，$h$ 的可积性没有问题。

## 曲顶柱体的体积 @47

### 命题 8.3.5 (曲顶柱体的体积) @48

设 $E\subseteq\mathbb{R}^n$ 可测，$f:E\to[0,+\infty)$ 可测，则 $W=\{(x,y)\mid 0\leqslant y\leqslant f(x),\ x\in E\}$ 可测，且

$$mW=\int_E f(x)\,\mathrm{d}x. \tag{8.3.43}$$

### 注 (命题 8.3.5 条件的必要性) @48

另一方面可证：当 $E$ 可测时，$f:E\to[0,+\infty)$ 可测也是 $W$ 可测的必要条件，详见注 8.5.2。

## Lebesgue 判据 @48

### 定理 8.3.6 (Lebesgue 判据) @48

设 $f$ 是 Jordan 可测的有界集 $E$ 上的有界实函数，则 $f$ 在 $E$ 上 Riemann 可积当且仅当 $f$ 的不连续点全体是 Lebesgue 零测度集。进一步，$E$ 必定 Lebesgue 可测；当 $f$ 在 $E$ 上 Riemann 可积时，其 Riemann 积分等于 Lebesgue 积分

$$\int_E f(x)\,\mathrm{d}m.$$

## $L^p$ 空间的完备性 @49

### 定理 8.3.7 ($L^p$ 空间的完备性) @49

设 $E\subseteq\mathbb{R}^n$ 可测且测度非零，$1\leqslant p\leqslant+\infty$，则 $(L^p(E;\mathbb{R}^m),\|\cdot\|_p)$ 完备，即其中的 Cauchy 列一定有极限。
