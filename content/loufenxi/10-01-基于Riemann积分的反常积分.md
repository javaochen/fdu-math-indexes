---
chapter: 10
chapter_title: 反常积分与含参变量积分
section: "10.1"
section_title: 基于 Riemann 积分的反常积分
pages: "199–215"
---

### 注 (Riemann 积分的两个限制) @199

定义 Riemann 积分时有两个限制：积分区域有界、被积函数有界。通过极限过程可把积分概念推广到积分区域无界或函数无界的情形，所得积分称反常积分或广义积分；为避免混淆，必要时把 Riemann 积分称常义积分。

### 注 (与 Lebesgue 积分的关系) @199

Lebesgue 积分对区域与被积函数均无有界性限制，故很多基于 Riemann 积分的反常积分在 Lebesgue 意义下不必看作反常积分；但确有反常积分不是 Lebesgue 可积的，仍需作为反常积分对待。本教材前两节基于 Riemann 积分讨论，之后转向 Lebesgue 积分。

### 注 (无穷积分与瑕积分) @199

积分区域无界的反常积分称无穷积分，被积函数无界的反常积分称瑕积分。两类积分（及混合型）性质类似，且可通过简单的变量代换互相转换。

### 定义 (瑕点) @200

设 $E\subseteq\mathbb{R}^n$，$f:E\to\mathbb{R}$，$x_0\in E'$。若 $f$ 在 $x_0$ 的任何一个邻域内无界，即

$$
\lim_{\substack{x\to x_0\\ x\in E}}|f(x)|=+\infty,
$$

则称 $x_0$ 为 $f$ 的瑕点。

## 一元函数的反常积分 @200

### 定义 10.1.1 (单一瑕积分) @200

设 $a$ 是有界区间 $(a,b]$ 上实函数 $f$ 的唯一瑕点，$f\in\mathcal{R}_{loc}(a,b)$。若

$$
L=\lim_{\delta\to0^+}\int_{a+\delta}^{b}f(x)\,\mathrm{d}x
$$

存在，则称瑕积分 $\int_a^b f(x)\,\mathrm{d}x$ 收敛（到 $L$），并记

$$
\int_a^b f(x)\,\mathrm{d}x=L;
$$

否则称瑕积分 $\int_a^b f(x)\,\mathrm{d}x$ 发散。若上述极限为 $\pm\infty$，则称它发散到 $\pm\infty$。$b$ 为唯一瑕点的情形类似定义。

## 单一的无穷积分 @200

### 定义 10.1.2 (单一无穷积分) @200

设 $f\in\mathcal{R}_{loc}[a,+\infty)$。若

$$
L=\lim_{A\to+\infty}\int_a^A f(x)\,\mathrm{d}x
$$

存在，则称无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛（到 $L$），并记 $\int_a^{+\infty}f=L$；否则称发散；若极限为 $\pm\infty$，则称发散到 $\pm\infty$。类似地可定义 $\int_{-\infty}^{a}f(x)\,\mathrm{d}x$ 的敛散性。讨论无穷积分时不要求 $f$ 在 $[a,+\infty)$ 上有界。

## 简单的混合型反常积分 @200

### 构造 (两端点为瑕点的瑕积分) @201

设 $f\in\mathcal{R}_{loc}(a,b)$，区间端点 $a,b$ 均为 $f$ 的瑕点。任取 $c\in(a,b)$，定义

$$
\int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x, \tag{10.1.1}
$$

其含义是：左端收敛当且仅当右端两个瑕积分都收敛，此时其值为两者之和；该定义与 $c\in(a,b)$ 的选取无关。

### 构造 (含一个瑕点的无穷积分) @201

设 $f\in\mathcal{R}_{loc}(a,+\infty)$，端点 $a$ 为 $f$ 的瑕点。任取 $c\in(a,+\infty)$，定义

$$
\int_a^{+\infty}f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^{+\infty}f(x)\,\mathrm{d}x, \tag{10.1.2}
$$

即左端收敛当且仅当瑕积分 $\int_a^c f$ 与无穷积分 $\int_c^{+\infty}f$ 都收敛，其值为两者之和；该定义与 $c$ 的选取无关。

### 构造 (瑕点为内点的瑕积分) @201

设 $f\in\mathcal{R}_{loc}\bigl([a,c)\cup(c,b]\bigr)$，其中 $c\in(a,b)$ 是 $f$ 的瑕点（允许 $f$ 在 $c$ 处无定义），则定义

$$
\int_a^b f(x)\,\mathrm{d}x=\int_a^c f(x)\,\mathrm{d}x+\int_c^b f(x)\,\mathrm{d}x. \tag{10.1.3}
$$

### 构造 (整个实轴上的无穷积分) @201

设 $f\in\mathcal{R}_{loc}(-\infty,+\infty)$，则定义

$$
\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=\int_{-\infty}^{0}f(x)\,\mathrm{d}x+\int_0^{+\infty}f(x)\,\mathrm{d}x. \tag{10.1.4}
$$

右端积分限中的 $0$ 可换成任何其他实数。

### 注 (更一般的反常积分) @201

容易定义具有有限个瑕点的反常积分；进一步，容易对在任何有界区间中瑕点的聚点个数为有限的情形定义反常积分。本教材不讨论究竟能对多复杂的情形（利用类似方式）定义反常积分。

### 注 (“收敛”一词的用法) @202

反常积分收敛也称该反常积分存在，或称相应的被积函数广义可积。当难以确定有没有瑕点时，为方便起见也约定用收敛表示积分存在：若 $a$ 是 $f$ 在 $[a,b]$ 上唯一可能的瑕点，则无论 $\int_a^b f$ 作为瑕积分收敛还是作为常义积分存在，都说它收敛。这样把常义积分当作反常积分的特例（但并非学界一致的约定）。

## 反常重积分 @202

### 注 (定义反常重积分的困难) @202

习惯上先按区域上 Riemann 积分的极限定义反常重积分，但这会遇到困难：$n\geqslant2$ 时存在 $\mathbb{R}^n$ 中 Jordan 可测的无界区域 $\Omega$，使对 $\Omega$ 的任何有界子区域 $D$，$\Omega\cap B_1(\mathbf{0})\subseteq D$ 均不成立（图 10.1）；故须对区域加限制 (PB 1)、(PI 1)。又因反常重积分收敛即绝对收敛（定理 10.1.7），它只是 Lebesgue 积分的特例，已无单独研究的必要。

## 单一的瑕积分 @203

### 定义 10.1.3 (多重瑕积分) @203

设 $n\geqslant2$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的有界区域，$x_0\in\Omega'$，$f:\Omega\to\mathbb{R}$，$x_0$ 为 $f$ 的瑕点，且成立：(PB 1) 对任何 $\delta>0$，存在 Jordan 可测的区域 $D\subset\Omega$，使 $\Omega\setminus B_\delta(x_0)\subseteq D$ 且 $x_0\notin D'$；(PB 2) 对任何 $\delta>0$，$f$ 在 $\Omega\setminus B_\delta(x_0)$ 上 Riemann 可积。记

$$
\rho_D=\inf_{\Omega\setminus B_\delta(x_0)\subseteq D}\delta.
$$

若 $L=\lim_{\rho_D\to0^+}\int_D f(x)\,\mathrm{d}x$ 存在，则称瑕积分 $\int_\Omega f(x)\,\mathrm{d}x$ 收敛（到 $L$），并记 $\int_\Omega f(x)\,\mathrm{d}x=L$；否则称发散。

## 单一的无穷积分 @203

### 定义 10.1.4 (多重无穷积分) @203

设 $n\geqslant2$，$x_0\in\mathbb{R}^n$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的无界区域，$f:\Omega\to\mathbb{R}$，且成立：(PI 1) 对任何 $R>0$，存在 Jordan 可测的有界区域 $D\subset\Omega$，使 $\Omega\cap B_R(x_0)\subseteq D$；(PI 2) 对任何 $R>0$，$f$ 在 $B_R(x_0)\cap\Omega$ 上 Riemann 可积。记

$$
r_D=\sup_{B_R(x_0)\cap\Omega\subseteq D}R.
$$

若 $L=\lim_{r_D\to+\infty}\int_D f(x)\,\mathrm{d}x$ 存在，则称无穷积分 $\int_\Omega f(x)\,\mathrm{d}x$ 收敛（到 $L$）；否则称发散。

### 注 (与一元定义的一致性) @204

定义 10.1.3 允许 $n=1$ 时，若瑕点是区间端点则与定义 10.1.1 一致；若瑕点是内点，则不存在区域 $D$ 使 $\rho_D$ 足够小，故此时定义 10.1.3 不是合理的定义。定义 10.1.4 允许 $n=1$ 时与定义 10.1.2 一致。定义 10.1.4 中无穷重积分的收敛性与 $x_0$ 的选取无关。

## 非负函数反常积分的收敛性 @204

### 定理 10.1.1 (非负函数瑕积分收敛的判据) @204

设 $n\geqslant1$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的有界区域且满足 (PB 1)，$f:\Omega\to\mathbb{R}$ 非负且满足 (PB 2)，$x_0$ 为 $f$ 唯一的瑕点，则瑕积分 $\int_\Omega f(x)\,\mathrm{d}x$ 收敛当且仅当

$$
\left\{\int_{\Omega\setminus B_\delta(x_0)}f(x)\,\mathrm{d}x\ \middle|\ \delta>0\right\}
$$

有界。

### 定理 10.1.2 (非负函数无穷积分收敛的判据) @204

设 $n\geqslant1$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的无界区域且满足 (PI 1)，$f:\Omega\to\mathbb{R}$ 非负且满足 (PI 2)，$x_0\in\mathbb{R}^n$，则无穷积分 $\int_\Omega f(x)\,\mathrm{d}x$ 收敛当且仅当

$$
\left\{\int_{\Omega\cap B_R(x_0)}f(x)\,\mathrm{d}x\ \middle|\ R>0\right\}
$$

有界。

### 注 (非负情形的记号) @204

类似于级数情形，对非负函数的反常积分，$\int_\Omega f\,\mathrm{d}x$ 收敛可记作 $\int_\Omega f\,\mathrm{d}x<+\infty$，发散可记作 $\int_\Omega f\,\mathrm{d}x=+\infty$。

### 推论 10.1.3 (比较判别法：瑕积分) @204

设 $n\geqslant1$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的有界区域且满足 (PB 1)，$f,g:\Omega\to\mathbb{R}$ 非负且均满足 (PB 2)，$f\leqslant g$，则当 $\int_\Omega g(x)\,\mathrm{d}x$ 收敛时，$\int_\Omega f(x)\,\mathrm{d}x$ 收敛。

### 推论 10.1.4 (比较判别法：无穷积分) @204

设 $n\geqslant1$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的无界区域且满足 (PI 1)，$f,g:\Omega\to\mathbb{R}$ 非负且均满足 (PI 2)，$f\leqslant g$，则当 $\int_\Omega g(x)\,\mathrm{d}x$ 收敛时，$\int_\Omega f(x)\,\mathrm{d}x$ 收敛。

### 注 ($|x|^\alpha$ 的敛散性) @204

考虑 $\mathbb{R}^n$ 中的单位球 $B_1(\mathbf{0})$ 与锥 $V_\beta=\{x\in\mathbb{R}^n\mid\langle x,e\rangle\geqslant\beta|x|\}$，$e\in S^{n-1}$，$\beta\in[0,1)$。当 $\alpha>-n$ 时 $\int_{B_1(\mathbf{0})}|x|^\alpha\,\mathrm{d}x<+\infty$，而 $\alpha\leqslant-n$ 时 $\int_{V_\beta\cap B_1(\mathbf{0})}|x|^\alpha\,\mathrm{d}x=+\infty$；当 $\alpha<-n$ 时 $\int_{\mathbb{R}^n\setminus B_1(\mathbf{0})}|x|^\alpha\,\mathrm{d}x<+\infty$，而 $\alpha\geqslant-n$ 时 $\int_{V_\beta\setminus B_1(\mathbf{0})}|x|^\alpha\,\mathrm{d}x=+\infty$。

## Cauchy 准则，绝对收敛与条件收敛 @205

### 定理 10.1.5 (Cauchy 准则) @205

设 $f\in\mathcal{R}_{loc}[a,+\infty)$，则无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛当且仅当对任何 $\varepsilon>0$，存在 $X>a$，使得当 $X''\geqslant X'\geqslant X$ 时

$$
\left|\int_{X'}^{X''}f(x)\,\mathrm{d}x\right|<\varepsilon.
$$

这等价于

$$
\lim_{A\to+\infty}\sup_{t,s\geqslant A}\left|\int_s^t f(x)\,\mathrm{d}x\right|=0. \tag{10.1.5}
$$

### 推论 10.1.6 (绝对收敛蕴涵收敛) @205

设 $f\in\mathcal{R}_{loc}[a,+\infty)$，若无穷积分 $\int_a^{+\infty}|f(x)|\,\mathrm{d}x$ 收敛，则无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛。（原书后文此处称"命题 10.1.6"，书中编号为推论）

### 定义 10.1.5 (绝对收敛与条件收敛) @205

设 $f\in\mathcal{R}_{loc}[a,+\infty)$。若 $\int_a^{+\infty}|f(x)|\,\mathrm{d}x$ 收敛，则称无穷积分 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 绝对收敛（又称 $f$ 在 $[a,+\infty)$ 上绝对可积）；若 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛而 $\int_a^{+\infty}|f(x)|\,\mathrm{d}x$ 发散，则称它条件收敛（又称 $f$ 在 $[a,+\infty)$ 上条件可积）。其他类型的反常积分类似定义。

### 例 10.1.1 @205

证明 $\int_1^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x$ 条件收敛。分部积分得

$$
\int_1^A\frac{\sin x}{x}\,\mathrm{d}x=\cos1-\frac{\cos A}{A}-\int_1^A\frac{\cos x}{x^2}\,\mathrm{d}x,
$$

末项由 $|\cos x/x^2|\leqslant1/x^2$ 绝对收敛，故原积分收敛；而 $k\geqslant2$ 时 $\int_1^{k\pi}\left|\frac{\sin x}{x}\right|\mathrm{d}x\geqslant\frac{\sqrt2}{4}\sum_{j=1}^{k-1}\frac{1}{j+1}\to+\infty$，故 $\int_1^{+\infty}\left|\frac{\sin x}{x}\right|\mathrm{d}x$ 发散。

### 注 10.1.1 (关于绝对可积的用词) @206

推论 10.1.6 容易被误读为 $|f|$ 广义可积蕴涵 $f$ 广义可积，其前提是 $f\in\mathcal{R}_{loc}[a,+\infty)$。有些教材直接把 $\int_a^{+\infty}f\,\mathrm{d}x$ 绝对收敛定义为 $\int_a^{+\infty}|f|\,\mathrm{d}x$ 收敛，此时绝对可积不蕴涵可积。本教材不把“绝对可积”用于 $|f|$ 可积而 $f$ 不可积的情形；梅加强《数学分析》以 $f^+,f^-$ 均可积定义绝对可积。

### 定理 10.1.7 (可积等价于绝对可积) @206

设 $n\geqslant2$，$\Omega\subseteq\mathbb{R}^n$ 为 Jordan 可测的无界区域且满足 (PI 1)，$f:\Omega\to\mathbb{R}$ 满足 (PI 2)，则 $f$（广义）可积当且仅当 $f$ 绝对可积，即 $f^+$ 与 $f^-$ 均（广义）可积。对有瑕点的反常重积分，在 (PB 1)、(PB 2) 下同理成立。

## Abel 判别法和 Dirichlet 判别法 @208

### 定理 10.1.8 (Abel 判别法与 Dirichlet 判别法) @208

设 $f,g\in\mathcal{R}_{loc}[a,+\infty)$，$g$ 在 $[a,+\infty)$ 上单调。(i)（Abel 判别法）若 $g$ 有界且 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛，则 $\int_a^{+\infty}f(x)g(x)\,\mathrm{d}x$ 收敛。(ii)（Dirichlet 判别法）若 $\lim_{x\to+\infty}g(x)=0$，又 $\int_a^A f(x)\,\mathrm{d}x$ 关于 $A$ 有界，则 $\int_a^{+\infty}f(x)g(x)\,\mathrm{d}x$ 收敛。

### 注 (判别法的适用范围) @208

反常重积分收敛等价于绝对收敛，故 Abel 判别法与 Dirichlet 判别法仅适用于一元函数的反常积分（自然可类似地用于主值积分）。

### 例 10.1.2 @208

考察 $\int_0^{+\infty}\frac{\sin x}{x}\mathrm{e}^{\alpha x}\,\mathrm{d}x$（$\alpha$ 为实常数）。被积函数在 $x=0$ 附近有界，故只需考察 $[1,+\infty)$ 上的无穷积分。结论：$\alpha=0$ 时条件收敛；$\alpha>0$ 时发散，因 $\left|\int_{k\pi}^{(k+1)\pi}\frac{\sin x}{x}\mathrm{e}^{\alpha x}\mathrm{d}x\right|\geqslant\frac{2\mathrm{e}^{k\pi}}{(k+1)\pi}\to+\infty$；$\alpha<0$ 时绝对收敛，因 $\lim_{x\to+\infty}x^2\left|\frac{\sin x}{x}\mathrm{e}^{\alpha x}\right|=0$。

### 例 10.1.3 @209

说明 $\int_0^{\pi}\ln\sin x\,\mathrm{d}x$ 收敛并求值。$0$ 与 $\pi$ 是两个瑕点，被积函数非正；由 $\lim_{x\to0^+}\sqrt{x}\ln\sin x=\lim_{x\to\pi^-}\sqrt{\pi-x}\ln\sin x=0$ 得积分收敛。令 $I$ 为该积分，经恒等变形得 $I=\pi\ln2+2I$，故 $I=-\pi\ln2$。

### 例 10.1.4 @209

设 $\int_0^{+\infty}f(x^2)\,\mathrm{d}x$ 收敛，$A,B>0$，证明

$$
\int_0^{+\infty}f\left[\left(Ax-\frac{B}{x}\right)^2\right]\mathrm{d}x=\frac{1}{A}\int_0^{+\infty}f(x^2)\,\mathrm{d}x. \tag{10.1.10}
$$

方法：作代换 $t=Ax-\frac{B}{x}$，化为 $\frac{1}{2A}\int_{-\infty}^{+\infty}f(t^2)\left(1+\frac{t}{\sqrt{t^2+4AB}}\right)\mathrm{d}t$，由 Abel 判别法知收敛，再由对称性（含 $t/\sqrt{t^2+4AB}$ 的项积分为 $0$）得 (10.1.10)。

### 例 10.1.5 @210

设 $f$ 在 $[a,+\infty)$ 上非负且单调减少，则 $\int_a^{+\infty}f(x)\sin^2x\,\mathrm{d}x$ 收敛当且仅当 $\int_a^{+\infty}f(x)\,\mathrm{d}x$ 收敛。法 I：利用 $\sin^2x$ 在每个周期上的正下界作分段估计；法 II：用 $f(x)\sin^2x=\frac{f(x)}{2}-\frac{f(x)\cos2x}{2}$ 与 Dirichlet 判别法。

### 例 10.1.6 @211

求 $\lim_{n\to+\infty}\frac{1}{\sqrt n}\left(\frac{1}{\sqrt1}+\frac{1}{\sqrt2}+\cdots+\frac{1}{\sqrt n}\right)$。方法：由

$$
\int_{k/n}^{(k+1)/n}\frac{\mathrm{d}x}{\sqrt x}\leqslant\frac{1}{\sqrt n}\cdot\frac{1}{\sqrt k}\leqslant\int_{(k-1)/n}^{k/n}\frac{\mathrm{d}x}{\sqrt x},\quad k=1,2,\cdots,n
$$

求和夹逼，极限为 $\int_0^1\frac{\mathrm{d}x}{\sqrt x}=2$。

### 例 10.1.7 (Frullani 积分) @212

设 $f(0^+)$ 及 $f(+\infty)$ 存在，且对任何 $0<\varepsilon<A<+\infty$，$\int_\varepsilon^A\frac{f(x)}{x}\,\mathrm{d}x$ 存在，求 Frullani 积分：对 $a,b>0$，

$$
\int_0^{+\infty}\frac{f(ax)-f(bx)}{x}\,\mathrm{d}x=\bigl(f(+\infty)-f(0^+)\bigr)\ln\frac{a}{b}.
$$

方法：不妨设 $a>b$，换元后由 $\inf_{[bB,aB]}f\cdot\ln\frac{a}{b}\leqslant\int_{bB}^{aB}\frac{f(x)}{x}\mathrm{d}x\leqslant\sup_{[bB,aB]}f\cdot\ln\frac{a}{b}$ 分别令 $A\to+\infty$、$\varepsilon\to0^+$。

### 例 10.1.8 (概率积分) @212

计算 $\int_0^{+\infty}\mathrm{e}^{-x^2}\,\mathrm{d}x$。方法：用圆域 $x^2+y^2\leqslant R^2$ 与方形区域 $|x|,|y|\leqslant R$ 夹逼二重积分 $\iint\mathrm{e}^{-x^2-y^2}\mathrm{d}x\mathrm{d}y$，得

$$
4\left(\int_0^{+\infty}\mathrm{e}^{-x^2}\mathrm{d}x\right)^2=\lim_{R\to+\infty}\iint_{x^2+y^2\leqslant R^2}\mathrm{e}^{-x^2-y^2}\mathrm{d}x\mathrm{d}y=\pi,
$$

故积分为 $\frac{\sqrt\pi}{2}$。

## Cauchy 主值积分 @213

### 注 (引入主值的动机) @213

一些物理问题中，量的值表现为对称形式的积分极限，而相应的反常积分并不收敛；数学理论中也有类似需要，为此引入 Cauchy 主值积分。

### 定义 10.1.6 (Cauchy 主值) @213

设 $f:\mathbb{R}^n\to\mathbb{R}$ 局部可积。若

$$
A=\lim_{R\to+\infty}\int_{B_R(\mathbf{0})}f(x)\,\mathrm{d}x
$$

存在，则称 $A$ 为 $\int_{\mathbb{R}^n}f(x)\,\mathrm{d}x$ 的 Cauchy 主值（积分），记作 $\mathrm{V.P.}\int_{\mathbb{R}^n}f(x)\,\mathrm{d}x$。

### 定义 10.1.7 (瑕积分的 Cauchy 主值) @213

设 $E\subseteq\mathbb{R}^n$ 为有界的 Jordan 可测集，$x_0\in E^\circ$ 为 $f:E\to\mathbb{R}$ 的唯一瑕点，且对任何 $\delta>0$，$f$ 在 $E\setminus B_\delta(x_0)$ 上 Riemann 可积。若

$$
A=\lim_{\delta\to0^+}\int_{E\setminus B_\delta(x_0)}f(x)\,\mathrm{d}x
$$

存在，则称 $A$ 为 $\int_E f(x)\,\mathrm{d}x$ 的 Cauchy 主值（积分），记作 $\mathrm{V.P.}\int_E f(x)\,\mathrm{d}x$。

## 数项级数收敛的 Cauchy 积分判别法 @213

### 定理 10.1.9 (Cauchy 积分判别法) @213

设 $f$ 在 $[1,+\infty)$ 上单调，则数项级数 $\sum_{n=1}^{\infty}f(n)$ 收敛当且仅当反常积分 $\int_1^{+\infty}f(x)\,\mathrm{d}x$ 收敛。
