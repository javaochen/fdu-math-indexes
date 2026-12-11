---
chapter: 6
chapter_title: 微分中值定理和Taylor展开式
section: "6.6"
section_title: Taylor展开式的计算及应用
pages: "303–316"
---

### 注 (直接法与间接法) @303

若能方便地得到函数在某点各阶导数的表达式，可直接写出该点的 Taylor 公式，称为直接方法。若只考虑 Peano 型 Taylor 展开式，则由引理 6.5.2（系数唯一性）及其多元版本可用间接方法：代入、求导、求积分、比较系数。

### 构造 (基本初等函数的 Maclaurin 展开式) @303

$$
\mathrm{e}^{x}=\sum_{k=0}^{n}\frac{x^{k}}{k!}+o(x^{n}),\quad x\to 0, \tag{6.6.1}
$$

$$
\sin x=\sum_{k=0}^{n}\frac{(-1)^{k}x^{2k+1}}{(2k+1)!}+o(x^{2n+2}),\quad x\to 0, \tag{6.6.2}
$$

$$
\cos x=\sum_{k=0}^{n}\frac{(-1)^{k}x^{2k}}{(2k)!}+o(x^{2n+1}),\quad x\to 0, \tag{6.6.3}
$$

$$
(1+x)^{\alpha}=\sum_{k=0}^{n}\binom{\alpha}{k}x^{k}+o(x^{n}),\quad x\to 0, \tag{6.6.4}
$$

其中

$$
\binom{\alpha}{k}=
\begin{cases}
1, & k=0,\\[4pt]
\dfrac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!}, & k\geqslant 1.
\end{cases} \tag{6.6.5}
$$

### 构造 ($\alpha=-\frac{1}{2}$ 的系数与 $1/\sqrt{1+x}$) @303

当 $\alpha=-\frac{1}{2}$ 时 $\binom{-1/2}{k}=\dfrac{-\frac{1}{2}\left(-\frac{1}{2}-1\right)\cdots\left(-\frac{1}{2}-k+1\right)}{k!}=(-1)^{k}\dfrac{(2k-1)!!}{2^{k}k!}=(-1)^{k}\dfrac{(2k-1)!!}{(2k)!!}=(-1)^{k}\dfrac{\mathrm{C}_{2k}^{k}}{4^{k}}$，故

$$
\frac{1}{\sqrt{1+x}}=\sum_{k=0}^{n}(-1)^{k}\frac{\mathrm{C}_{2k}^{k}}{4^{k}}x^{k}+o(x^{n}),\quad x\to 0. \tag{6.6.6}
$$

### 构造 (由代入得到 $1/\sqrt{1-x^{2}}$ 的展开) @303

在 (6.6.6) 中以 $-x^{2}$ 代替 $x$：

$$
\frac{1}{\sqrt{1-x^{2}}}=\sum_{k=0}^{n}\frac{\mathrm{C}_{2k}^{k}}{4^{k}}x^{2k}+o(x^{2n}),\quad x\to 0. \tag{6.6.7}
$$

进一步算出下一项后可得 $O(x^{2n+2})$ 与更精细的余项形式

$$
\frac{1}{\sqrt{1-x^{2}}}=\sum_{k=0}^{n}\frac{\mathrm{C}_{2k}^{k}}{4^{k}}x^{2k}+o(x^{2n+1}),\quad x\to 0. \tag{6.6.8}
$$

### 引理 6.6.1 (Taylor 多项式与求导、积分) @304

设 $f$ 在点 $x_0$ 有 $n+1$ 阶导数，且

$$
f(x)=\sum_{k=0}^{n+1}a_k(x-x_0)^{k}+o\big((x-x_0)^{n+1}\big),\quad x\to x_0, \tag{6.6.9}
$$

$$
f'(x)=\sum_{k=0}^{n}b_k(x-x_0)^{k}+o\big((x-x_0)^{n}\big),\quad x\to x_0, \tag{6.6.10}
$$

则 $b_k=(k+1)a_{k+1}\ (0\leqslant k\leqslant n)$。即 $f'$ 的 $n$ 阶 Taylor 多项式可由 $f$ 的 $n+1$ 阶 Taylor 多项式求导得到，反之由 $f'$ 的展开求积分得到 $f$ 的展开。

### 构造 (由积分得到 $\arcsin x$ 与 $\ln(1+x)$ 的展开) @304

注意到 $\arcsin x$ 在 $x=0$ 为零，由 (6.6.8) 积分得

$$
\arcsin x=\sum_{k=0}^{n}\frac{\mathrm{C}_{2k}^{k}}{4^{k}(2k+1)}x^{2k+1}+o(x^{2n+2}),\quad x\to 0. \tag{6.6.11}
$$

由 $\dfrac{1}{1+x}=\sum\limits_{k=0}^{n}(-1)^{k}x^{k}+o(x^{n})$ 积分得

$$
\ln(1+x)=\sum_{k=0}^{n}\frac{(-1)^{k}}{k+1}x^{k+1}+o(x^{n+1}),\quad x\to 0. \tag{6.6.13}
$$

### 构造 ($\arctan x$ 的展开) @305

由

$$
\frac{1}{1+x^{2}}=\sum_{k=0}^{n}(-1)^{k}x^{2k}+o(x^{2n+1}),\quad x\to 0 \tag{6.6.14}
$$

积分得

$$
\arctan x=\sum_{k=0}^{n}\frac{(-1)^{k}}{2k+1}x^{2k+1}+o(x^{2n+2}),\quad x\to 0. \tag{6.6.15}
$$

### 例 6.6.1 ($\tan x$ 的 $n$ 阶 Taylor 展开式) @305

计算 $\tan x$ 在点 $x_0\in\left(-\frac{\pi}{2},\frac{\pi}{2}\right)$ 的 $n$ 阶 Taylor 展开式。方法：设 $\tan x=\sum_{k=0}^{n+1}a_k(x-x_0)^{k}+o((x-x_0)^{n+1})$，由 $y'=\sec^{2}x=1+y^{2}$ 及 $y^{2}$ 的展开比较系数，得 $a_{k+1}=\dfrac{1}{k+1}\sum\limits_{j=0}^{k}a_ja_{k-j}$。取 $x_0=0$ 时 $a_0=0,a_1=1$，归纳得 $a_{2k}=0$，

$$
a_{2k+1}=\frac{1}{2k+1}\sum_{j=0}^{k-1}a_{2j+1}a_{2k-2j-1},\quad k\geqslant 1, \tag{6.6.20}
$$

$$
\tan x=x+\frac{1}{3}x^{3}+\frac{2}{15}x^{5}+\frac{17}{315}x^{7}+\frac{62}{2835}x^{9}+o(x^{10}),\quad x\to 0. \tag{6.6.22}
$$

### 例 6.6.2 ($\dfrac{\cos x}{(1+\sin x)^{2}}$ 的 $n$ 阶 Maclaurin 展开式) @306

方法：由 $\left(\dfrac{1}{1+\sin x}\right)'=-\dfrac{\cos x}{(1+\sin x)^{2}}$ 及 $\displaystyle\int\frac{\mathrm{d}x}{1+\sin x}=\tan\left(\frac{x}{2}-\frac{\pi}{4}\right)+C$ 两次积分，借助 $\tan$ 的系数递推得 $c_{k+2}=-\dfrac{1}{2(k+2)}\sum\limits_{j=0}^{k+1}c_jc_{k+1-j}$（$c_0=1,c_1=-1$），原函数展开式的系数为 $(k+1)(k+2)c_{k+2}$。

### 例 6.6.3 (由极限条件反求各阶导数) @306

设 $f$ 在原点有三阶导数，且 $\lim\limits_{x\to 0}\left(\dfrac{\tan 2x}{x^{4}}+\dfrac{f(x)}{x^{3}}\right)=0$。求 $f(0),f'(0),f''(0),f'''(0)$ 及 $\lim\limits_{x\to 0}\dfrac{f(x)+2}{x^{2}}$。方法：把 $f(x)$ 写成 Taylor 展开、$\tan 2x$ 用 (6.6.22) 展开，按唯一性比较系数。结果 $f(0)=-2,\ f'(0)=0,\ f'''(0)=0$，而 $f''(0)$ 原书印作 $-16$，由所得展开 $f(x)=-2-\frac{8}{3}x^{2}+o(x^{3})$ 应为 $-\frac{16}{3}$；极限为 $-\dfrac{8}{3}$。

### 例 6.6.4 (Leibniz 公式) @307

设一元实函数 $f,g$ 在点 $x_0$ 有 $n$ 阶导数，用 Taylor 展开式计算 $(fg)^{(n)}(x_0)$。方法：写出 $f,g$ 的 $n$ 阶展开式相乘，比较 $x-x_0$ 的各次幂系数，得

$$
(fg)^{(n)}(x_0)=\sum_{j=0}^{n}\mathrm{C}_{n}^{j}f^{(j)}(x_0)g^{(n-j)}(x_0).
$$

### 例 6.6.5 (反函数的高阶导数) @307

设 $y=y(x)$ 在 $x_0$ 有四阶导数，在 $x_0$ 附近满足 $x=f(y(x))$，$f$ 在 $y_0=y(x_0)$ 有四阶导数且 $f'(y_0)\neq 0$，计算 $y^{(k)}(x_0)\ (1\leqslant k\leqslant 4)$。方法：记 $A_k=\dfrac{y^{(k)}(x_0)}{k!}$，$a_k=\dfrac{f^{(k)}(y_0)}{k!}$，将 $x-x_0=\sum\limits_{k=1}^{4}a_k(y-y_0)^{k}+o((y-y_0)^{4})$ 按 $A_k$ 逐阶展开、比较 $(x-x_0)^{k}$ 的系数。结果

$$
y'(x_0)=\frac{1}{f'(y_0)},\qquad y''(x_0)=-\frac{f''(y_0)}{(f'(y_0))^{3}},\qquad y'''(x_0)=\frac{3(f''(y_0))^{2}-f'(y_0)f'''(y_0)}{(f'(y_0))^{5}},
$$

四阶导数同法可得。

### 例 6.6.6 (无高阶导数假设下的反函数多项式逼近) @308

设 $y=y(x)$ 定义在 $(-\delta,\delta)$ 上有反函数 $x=x(y)$，$y$ 在 $0$ 连续且 $y(0)=0$，又 $x=y+3y^{2}+4y^{3}+y^{4}+o(y^{4})\ (y\to 0)$。证明存在常数 $a_1,\cdots,a_4$ 使 $y=a_1x+a_2x^{2}+a_3x^{3}+a_4x^{4}+o(x^{4})$，并求出它们。方法：把反函数关系写成 $y=\dfrac{x}{1+3y+4y^{2}+y^{3}+o(y^{3})}$，逐次把低精度展开代入右端提升精度。结果 $a_1=1,\ a_2=-3,\ a_3=14,\ a_4=-76$。

### 例 6.6.7 (隐函数的高阶导数) @309

设 $y=y(x)$ 在 $x_0$ 有三阶导数，$y(x_0)=y_0$，$F(x,y(x))=0$，$F$ 在 $(x_0,y_0)$ 附近有三阶连续偏导数，$F_y(x_0,y_0)\neq 0$，计算 $y'(x_0),y''(x_0),y'''(x_0)$。方法：把 $F$ 在 $(x_0,y_0)$ 作二元 Taylor 展开，代入 $y$ 的展开后按 $x-x_0$ 的幂比较系数。结果（各偏导数均在 $(x_0,y_0)$ 取值）

$$
y'(x_0)=-\frac{F_x}{F_y},\qquad y''(x_0)=-\frac{F_{xx}F_y^{2}-2F_{xy}F_xF_y+F_{yy}F_x^{2}}{F_y^{3}},
$$

$y'''$ 由三次项系数同法得出。

### 例 6.6.8 (导数的上确界估计) @310

设 $f$ 为 $\mathbb{R}$ 上二阶可导的实函数，记 $M_0=\sup\limits_{x\in\mathbb{R}}|f(x)|$，$M_1=\sup\limits_{x\in\mathbb{R}}|f'(x)|$，$M_2=\sup\limits_{x\in\mathbb{R}}|f''(x)|$。若 $M_0,M_2<+\infty$，则 $M_1^{2}\leqslant 2M_0M_2$。方法：对 $x\pm y\ (y>0)$ 写带 Lagrange 余项的二阶 Taylor 公式，两式相减得 $|f'(x)|\leqslant\dfrac{M_0}{y}+\dfrac{M_2y}{2}$，再对 $y>0$ 取最小值。

### 注 6.6.1 (Landau 不等式) @311

若只用 (6.6.37) 或 (6.6.38) 之一，得 $|f'(x)|\leqslant\dfrac{2M_0}{y}+\dfrac{M_2y}{2}$，从而只有较弱的 $M_1^{2}\leqslant 4M_0M_2$，此即 Landau（兰道）不等式。一般地，中间阶导数的上确界可被低阶与高阶导数的上确界控制（习题 6.6.A 第 10 题）。

### 例 6.6.9 (用 Taylor 展开计算极限) @311

计算 $\lim\limits_{x\to 0}\dfrac{\sin(\arctan x)-\arctan(\sin x)}{x^{7}}$。方法：先展开内层 $\arctan x$、$\sin x$ 至所需阶，再代入外层 $\sin$、$\arctan$ 的展开式逐层复合，均展到 $x^{7}$：

$$
\sin(\arctan x)=x-\frac{x^{3}}{2}+\frac{3}{8}x^{5}-\frac{5}{16}x^{7}+o(x^{7}),\qquad \arctan(\sin x)=x-\frac{x^{3}}{2}+\frac{3}{8}x^{5}-\frac{83}{240}x^{7}+o(x^{7}),
$$

故极限为 $\dfrac{83}{240}-\dfrac{5}{16}=\dfrac{1}{30}$。

### 例 6.6.10 (组合恒等式) @312

设 $n\geqslant 0$，证明

$$
\sum_{k=0}^{n}\mathrm{C}_{2k}^{k}\mathrm{C}_{2n-2k}^{n-k}=4^{n}. \tag{6.6.39}
$$

方法：把 $\dfrac{1}{\sqrt{1-x}}=\sum\limits_{k=0}^{n}\dfrac{\mathrm{C}_{2k}^{k}}{4^{k}}x^{k}+o(x^{n})$ 两边平方，与 $\dfrac{1}{1-x}=\sum\limits_{k=0}^{n}x^{k}+o(x^{n})$ 比较 $x^{n}$ 的系数。

### 例 6.6.11 (用展开式解组合计数问题) @312

(1) 从 $1,2,\cdots,10$ 中有重复地取 $4$ 个数、不计顺序，不同取法有几种？(2) 各位数字之和为 $48$ 的十进制八位数有多少个？(3) 满足 $X_1+\cdots+X_9=100$ 且 $X_1,X_2,X_3$ 除以 $3$ 的余数依次为 $0,1,2$ 的非负整数解组有多少个？方法：把每种取法对应为某个多项式展开式中指定次幂的系数，再用 $(1-x)^{-m}$ 的展开与合并同类项计算。结果依次为 $715$、$1657545$、$12971173842$。
