---
chapter: 6
chapter_title: 微分中值定理和Taylor展开式
section: "6.2"
section_title: L'Hôpital法则
pages: "249–257"
---

### 定理 6.2.1 ($\ast/\infty$ 型 L'Hôpital 法则) @249

设 $f,g$ 在 $(a,b)$ 内可微，满足

(i) $g'(x)\neq0\ (\forall x\in(a,b))$；(ii) $\lim_{x\to a^+}g(x)=\infty$；(iii) $\lim_{x\to a^+}\dfrac{f'(x)}{g'(x)}=\ell$，其中 $\ell$ 为实数、$+\infty$、$-\infty$ 或 $\infty$，则

$$\lim_{x\to a^+}\frac{f(x)}{g(x)}=\lim_{x\to a^+}\frac{f'(x)}{g'(x)}. \tag{6.2.1}$$

条件中不需假设分子趋于无穷，故称 $\dfrac{\ast}{\infty}$ 型。

### 定理 6.2.2 ($0/0$ 型 L'Hôpital 法则) @249

设 $f,g$ 在 $(a,b)$ 内可微，满足 (i) $g'(x)\neq0$；(ii) $\lim_{x\to a^+}f(x)=\lim_{x\to a^+}g(x)=0$；(iii) $\lim_{x\to a^+}\dfrac{f'(x)}{g'(x)}=\ell$（$\ell$ 为实数或 $\pm\infty,\infty$），则

$$\lim_{x\to a^+}\frac{f(x)}{g(x)}=\lim_{x\to a^+}\frac{f'(x)}{g'(x)}. \tag{6.2.2}$$

### 注 6.2.1 (形式的推广与条件 (i) 的作用) @250

两定理对单侧极限成立即对双侧极限成立，也可改述为 $x\to+\infty,-\infty,\infty$ 的情形。由微分 Darboux 定理，条件 (i) 保证 $g$ 严格单调。又 $\ell=\infty$ 时它实为 $+\infty$ 或 $-\infty$；此点对离散的 Stolz 公式不成立，那里条件中的 $\ell$ 只能是 $+\infty$ 或 $-\infty$。

### 注 6.2.2 (不定型的界定与常见类型) @250

若 $x\to a$ 时 $f(x)\to L,\ g(x)\to\ell$，而 $\lim_{x\to a}F(f(x),g(x))$ 的存在性与其值不能由 $a,L,\ell$ 确定，则称 $F(f(x),g(x))$ 为 $x\to a$ 时的**不定型**。典型者为 $f,g$ 同为无穷小或无穷大量的 $\dfrac{f}{g}$，即 $\dfrac00$ 型与 $\dfrac{\infty}{\infty}$ 型；此外常见 $(+\infty)-(+\infty)$、$0\cdot\infty$、$0^0$、$1^\infty$、$\infty^0$。而 $0^\infty,\infty^\infty$ 型的极限无非“不存在”、$0$ 和 $+\infty$，作者不把它们归为不定型。

### 定理 6.2.3 ($\infty/\infty$ 型的上下极限形式) @250

设 $f,g$ 在 $(a,b)$ 内可微，满足 (i) $g'(x)\neq0\ (\forall x\in(a,b))$；(ii) $\lim_{x\to a^+}g(x)=+\infty$，则

$$\varliminf_{x\to a^+}\frac{f'(x)}{g'(x)}\leqslant\varliminf_{x\to a^+}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to a^+}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to a^+}\frac{f'(x)}{g'(x)}. \tag{6.2.3}$$

### 定理 6.2.4 ($0/0$ 型的上下极限形式) @251

设 $f,g$ 在 $(a,b)$ 内可微，满足 (i) $g'(x)\neq0$；(ii) $\lim_{x\to a^+}f(x)=\lim_{x\to a^+}g(x)=0$，则

$$\varliminf_{x\to a^+}\frac{f'(x)}{g'(x)}\leqslant\varliminf_{x\to a^+}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to a^+}\frac{f(x)}{g(x)}\leqslant\varlimsup_{x\to a^+}\frac{f'(x)}{g'(x)}. \tag{6.2.4}$$

### 注 6.2.3 (补充定义后的 Cauchy 形式) @251

若补充定义 $f(a)=g(a)=0$，则 $f,g$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可微，于是定理 6.2.4 证明中的差商之比可直接写成：存在 $\eta\in(a,x)$ 使

$$\frac{f(x)}{g(x)}=\frac{f'(\eta)}{g'(\eta)}.$$

### 注 6.2.4 (绝对值形式) @251

在定理 6.2.3 或 6.2.4 的条件下，均成立

$$\varliminf_{x\to a^+}\left|\frac{f'(x)}{g'(x)}\right|\leqslant\varliminf_{x\to a^+}\left|\frac{f(x)}{g(x)}\right|\leqslant\varlimsup_{x\to a^+}\left|\frac{f(x)}{g(x)}\right|\leqslant\varlimsup_{x\to a^+}\left|\frac{f'(x)}{g'(x)}\right|, \tag{6.2.6}$$

但类似结果对离散情形不成立。

### 例 6.2.1 (由导数有界推出函数有界) @252

设 $f$ 在 $[1,+\infty)$ 上连续，在 $(1,+\infty)$ 内可导，且 $\mathrm{e}^{-x^2}f'(x)$ 在 $(1,+\infty)$ 内有界，证明 $x\mathrm{e}^{-x^2}f(x)$ 在 $[1,+\infty)$ 上有界。

方法：把 $x\mathrm{e}^{-x^2}f(x)$ 写成 $\dfrac{f(x)}{x^{-1}\mathrm{e}^{x^2}}$，用定理 6.2.3，得上极限不超过 $\dfrac12\varlimsup\left|\mathrm{e}^{-x^2}f'(x)\right|<+\infty$，再结合连续性。

### 例 6.2.2 (分母先用等价无穷小替换) @252

$$\lim_{x\to0}\frac{\tan x-x}{x\sin^2 x}=\lim_{x\to0}\frac{\tan x-x}{x^3}=\frac13.$$

方法：先把分母换为等价无穷小 $x^3$，再逐次用 L'Hôpital 法则（得 $\dfrac{\sec^2x-1}{3x^2}=\dfrac{\tan^2x}{3x^2}$）。

### 例 6.2.3 (通分化为商式) @252

$$\lim_{x\to0}\left(\frac{1}{x^2}-\csc^2x\right)=-\frac13.$$

方法：通分得 $\dfrac{\sin^2x-x^2}{x^2\sin^2x}$，把三角函数都化为正弦、余弦，用 $\sin x-x\sim-\dfrac{x^3}{6}$ 逐次化简。

### 例 6.2.4 (指数型先取对数) @252

$$\lim_{x\to0}\left(\frac{1+\tan x}{1+\sin x}\right)^{\frac{1}{\sin^3x}}=\mathrm{e}^{\frac12}.$$

方法：先求对数的极限，并把 $\ln\dfrac{1+\tan x}{1+\sin x}$ 换为等价无穷小 $\dfrac{\tan x-\sin x}{1+\sin x}$，得对数极限 $\dfrac12$。

### 例 6.2.5 (迭代数列的渐近阶) @253

设 $x_0>0$，$x_{n+1}=\ln(1+x_n)\ (n\geqslant0)$，则

$$\lim_{n\to+\infty}nx_n=2.$$

方法：$\{x_n\}$ 恒正且单调下降，故收敛，极限 $\bar x$ 满足 $\bar x=\ln(1+\bar x)$，得 $\bar x=0$；再用 Stolz 公式把 $\lim\dfrac{x_n^{-1}}{n}$ 化为函数极限，配 L'Hôpital 法则算出 $\dfrac12$。

### 例 6.2.6 ($f'+f$ 的极限决定 $f$ 的极限) @253

设 $f$ 在 $(a,+\infty)$ 上可微，$\lim_{x\to+\infty}(f'(x)+f(x))=\ell$，其中 $\ell$ 为有限数、$+\infty$ 或 $-\infty$，则 $\lim_{x\to+\infty}f(x)=\ell$；特别当 $\ell$ 有限时还有 $\lim_{x\to+\infty}f'(x)=0$。

方法：写 $f=\dfrac{\mathrm{e}^xf}{\mathrm{e}^x}$，对之施用定理 6.2.1；分母趋于 $+\infty$，无需讨论分子是否趋于 $\infty$。

### 例 6.2.7 (二阶常系数方程的渐近性质) @253

设 $f$ 在 $(a,+\infty)$ 上有二阶导数，满足 $f''(x)+2f'(x)+5f(x)=g(x)$，且 $\lim_{x\to+\infty}g(x)=\ell\in\mathbb{R}$，则

$$\lim_{x\to+\infty}f(x)=\frac{\ell}{5},\qquad \lim_{x\to+\infty}f'(x)=0.$$

方法：算子分解 $D^2+2D+5=(D+1+2\mathrm{i})(D+1-2\mathrm{i})$，令 $\varphi=f-\dfrac{\ell}{5}$，逐层用 L'Hôpital 法则；该法则可用于分子复值、分母实值的情形。

## “去核”与“去皮” @254

### 命题 6.2.5 (“去核”) @254

设实函数 $F,\varphi$ 在点 $0$ 的一个去心邻域内有定义，且存在 $\alpha\in\mathbb{R}$ 及 $c\neq0$ 使

$$\lim_{x\to0}\frac{F(x)}{cx^\alpha}=1,\qquad \lim_{x\to0}\frac{\varphi(x)}{x}=1,$$

则 $\lim_{x\to0}\dfrac{F(\varphi(x))}{F(x)}=1$。即当 $\varphi(x)$ 为 $x$ 的等价无穷小时，可把 $F(\varphi(x))$ 中的“核”$\varphi$ 去掉。

### 例 6.2.8 (去核的直接应用) @255

$$\lim_{x\to0}\frac{\tan(\sin x)-\sin(\sin x)}{\tan x-\sin x}=1.$$

方法：取 $F(x)=\tan x-\sin x$，直接利用命题 6.2.5。

### 命题 6.2.6 (“去皮”) @255

设实函数 $F$ 的导函数在点 $0$ 连续，$F'(0)=A$，又 $\lim_{x\to0}\varphi(x)=\lim_{x\to0}\psi(x)=0$，且存在 $\delta>0$ 使 $0<|x|<\delta$ 时 $\varphi(x)-\psi(x)\neq0$，则

$$\lim_{x\to0}\frac{F(\varphi(x))-F(\psi(x))}{\varphi(x)-\psi(x)}=A.$$

### 例 6.2.9 (去皮的直接应用) @255

$$\lim_{x\to0}\frac{\tan(\tan x)-\tan(\sin x)}{\tan x-\sin x}=1.$$

方法：取 $F(x)=\tan x,\ \varphi(x)=\tan x,\ \psi(x)=\sin x$，利用命题 6.2.6。

### 例 6.2.10 (去皮失效时改用中值定理) @255

$$\lim_{x\to0}\frac{\tan(1+\cos(\tan x))-\tan(1+\cos x)}{x^4}=-\frac{1}{3\cos^22}.$$

取 $F(x)=\tan(1+\cos x)$ 时 $F'(0)=0$，但由命题 6.2.6 写出的 $0\cdot\lim\dfrac{\tan x-x}{x^4}$ 无意义，因该极限不存在。正确做法是对 $F$ 用 Lagrange 中值定理，注意 $\theta_x$ 随 $x$ 变动，再用 $\lim_{x\to0}\dfrac{F'(x)}{x}=-\sec^22$ 与 $\lim_{x\to0}\dfrac{\tan x-x}{x^3}=\dfrac13$。

### 命题 6.2.7 (去核与去皮的定量形式) @256

设 $\alpha,\beta\in\mathbb{R}$，实函数 $F,\varphi,\psi$ 满足

$$\lim_{x\to0}\frac{F'(x)}{x^\alpha}=A,\qquad \lim_{x\to0}\frac{\psi(x)}{x}=\lim_{x\to0}\frac{\varphi(x)}{x}=1,\qquad \lim_{x\to0}\frac{\varphi(x)-\psi(x)}{x^\beta}=B,$$

则

$$\lim_{x\to0}\frac{F(\varphi(x))-F(\psi(x))}{x^{\alpha+\beta}}=AB.$$

### 命题 6.2.8 (反函数差的比较) @256

设 $f,g$ 在点 $0$ 附近连续可导，$\lim_{x\to0}\dfrac{f(x)}{x}=\lim_{x\to0}\dfrac{g(x)}{x}=1$，且存在 $\alpha\in\mathbb{R}$ 及 $c\neq0$ 使 $\lim_{x\to0}\dfrac{f(x)-g(x)}{cx^\alpha}=1$，则

$$\lim_{x\to0}\frac{f(x)-g(x)}{g^{-1}(x)-f^{-1}(x)}=1,$$

其中 $f^{-1},g^{-1}$ 依次为 $f,g$ 的反函数。

### 例 6.2.11 (反函数差的比较) @256

$$\lim_{x\to0}\frac{\sin x-\arctan x}{\tan x-\arcsin x}=1.$$

方法：取 $f(x)=\tan x,\ g(x)=\arcsin x$（则 $f^{-1}=\arctan,\ g^{-1}=\sin$），利用命题 6.2.8。
