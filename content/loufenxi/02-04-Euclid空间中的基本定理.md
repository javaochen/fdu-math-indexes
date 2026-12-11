---
chapter: 2
chapter_title: 序列极限
section: "2.4"
section_title: Euclid空间中的基本定理
pages: "85–102"
---

## 确界存在定理 @85

### 定理 2.4.1 (确界存在定理) @85

(i) $\mathbb{R}$ 中任何非空上有界集有上确界；(ii) $\mathbb{R}$ 中任何非空下有界集有下确界。此为定理 1.4.4 与定理 1.4.6 的重述。

## 单调收敛定理 @85

### 定理 2.4.2 (单调收敛定理) @85

$\mathbb{R}$ 中单调有界列都有极限。若 $\{a_n\}$ 单调增加，则 $\lim\limits_{n\to+\infty}a_n=\sup\limits_{n\geqslant 1}a_n$：有界时该值为实数，否则为 $+\infty$；若 $\{a_n\}$ 单调减少，则 $\lim\limits_{n\to+\infty}a_n=\inf\limits_{n\geqslant 1}a_n$：有界时该值为实数，否则为 $-\infty$。

### 例 2.4.1 @85

设 $x_0>0$，$x_{n+1}=\sqrt{2+x_n}\ (n\geqslant 0)$。证明 $\{x_n\}$ 收敛并求极限。

法一：按 $x_0\geqslant 2$ 与 $0<x_0<2$ 分情形归纳，分别得 $x_n\geqslant 2$ 与 $x_n<2$，再证单调。法二：由

$$
x_{n+1}-x_n=\frac{x_n-x_{n-1}}{\sqrt{2+x_n}+\sqrt{2+x_{n-1}}},\qquad \forall n\geqslant 1, \tag{2.4.2}
$$

归纳知 $x_{n+1}-x_n$ 或恒正、或恒为零、或恒负。两种情形均单调有界。设极限为 $L\geqslant 0$，得 $L^2=2+L$，故 $\lim\limits_{n\to+\infty}x_n=2$。

### 例 2.4.2 @86

设 $x_0>0$，$x_{n+1}=2+\dfrac{1}{x_n}\ (n\geqslant 0)$。证明 $\{x_n\}$ 收敛并求极限。

先归纳得 $2<x_n<2+\dfrac{1}{2}\ (\forall n\geqslant 2)$。由

$$
x_{n+2}-x_n=\frac{x_n-x_{n-2}}{x_{n-2}x_{n-1}x_n x_{n+1}},\qquad \forall n\geqslant 2, \tag{2.4.4}
$$

知 $\{x_{2n}\}$、$\{x_{2n+1}\}$ 都单调有界，设极限为 $L,\ell\in\left[2,\dfrac{5}{2}\right]$，则由递推式 $L=2+\dfrac{1}{\ell}$、$\ell=2+\dfrac{1}{L}$，解得 $L=\ell=1+\sqrt{2}$。故 $\lim\limits_{n\to+\infty}x_n=1+\sqrt{2}$。

### 例 2.4.3 @87

设 $x_0\in(0,1)$，$x_{n+1}=x_n(1-x_n)\ (n\geqslant 0)$。证明 $\lim\limits_{n\to+\infty}nx_n=1$。

归纳得 $\{x_n\}$ 为单调下降的正数列，故收敛；极限 $L=L(1-L)$ 给出 $L=0$。再由 Stolz 公式

$$
\lim_{n\to+\infty}\frac{x_n^{-1}}{n}=\lim_{n\to+\infty}\left(x_{n+1}^{-1}-x_n^{-1}\right)=\lim_{n\to+\infty}\frac{1}{1-x_n}=1.
$$

## e 的定义 @87

### 注 (对数底数的历史) @87

Napier（纳皮尔）以 $\left(1-\frac{1}{10^7}\right)^{10^7}$、Bürgi（比尔吉）以 $\left(1+\frac{1}{10^4}\right)^{10^4}$ 为底制作对数表，$n$ 越大精度越高。Napier 起初并无底数概念，Briggs（布里格斯）于 1615 年（一说 1616 年）提出并被接受，他还建议取 $10$ 为底且令 $1$ 的对数为 $0$。

### 命题 2.4.3 @88

数列 $\left\{\left(1+\frac{1}{n}\right)^n\right\}$ 严格单增且有界。

证法一用算术几何平均不等式得

$$
\left(1+\frac{1}{n}\right)^n<\left(1+\frac{1}{n+1}\right)^{n+1}, \tag{2.4.5}
$$

并得 $\left\{\left(1+\frac{1}{n}\right)^{n+1}\right\}$ 严格单减，从而 $2\leqslant\left(1+\frac{1}{n}\right)^n<\left(1+\frac{1}{n}\right)^{n+1}\leqslant 4$；证法二比较 $\left(1+\frac{1}{n}\right)^n$ 与 $\left(1+\frac{1}{n+1}\right)^{n+1}$ 的二项展开式。

### 定义 (e 与自然对数) @89

记

$$
\mathrm{e}=\lim_{n\to+\infty}\left(1+\frac{1}{n}\right)^n, \tag{2.4.8}
$$

称 $\log_{\mathrm{e}}x$ 为自然对数，记为 $\ln x$。由单调性得 $\left(1+\frac{1}{n}\right)^n<\mathrm{e}<\left(1+\frac{1}{n}\right)^{n+1}$，两边取对数得

$$
\frac{1}{n+1}<\ln\left(1+\frac{1}{n}\right)<\frac{1}{n},\qquad \forall n\geqslant 1, \tag{2.4.9}
$$

并有 $\lim\limits_{n\to+\infty}n\ln\left(1+\frac{1}{n}\right)=1$，以及

$$
\mathrm{e}=\sum_{k=0}^{\infty}\frac{1}{k!}. \tag{2.4.11}
$$

### 命题 2.4.4 @89

设 $x>0$，则

$$
\frac{x}{1+x}\leqslant\ln(1+x)\leqslant x. \tag{2.4.12}
$$

## 闭区间套定理 @90

### 定理 2.4.5 (Cauchy–Cantor 闭区间套定理) @90

设 $\{[a_n,b_n]\}$ 是一列闭区间，满足 (i) 对任何 $n\geqslant 1$，$[a_{n+1},b_{n+1}]\subseteq[a_n,b_n]$；(ii) $\lim\limits_{n\to+\infty}(b_n-a_n)=0$。则 $\{[a_n,b_n]\}$ 有唯一的公共点。

## 聚点原则 @91

### 定理 2.4.6 (聚点原则) @91

$\mathbb{R}$ 中任何有界无限集均有聚点。（证法：反复二分，每步取与 $E$ 之交为无限集的半区间，再用闭区间套定理。）

## 致密性定理 @91

### 定义 (子列) @91

对点列 $\{a_n\}$ 及严格单增的正整数列 $\{n_k\}$，称 $\{a_{n_k}\}$ 为 $\{a_n\}$ 的子列。若 $\{a_n\}$ 的极限为 $L$，则它的任何子列的极限也为 $L$。$\{(-1)^n\}$ 的子列 $\{(-1)^{2n}\}$ 与 $\{(-1)^{2n+1}\}$ 极限分别为 $1$、$-1$，故 $\{(-1)^n\}$ 发散。

### 定理 2.4.7 (Bolzano–Weierstrass 致密性定理) @91

$\mathbb{R}$ 中任何有界列都有收敛子列。

## Cauchy 准则 @92

### 定义 2.4.1 (基本列) @92

称 $\mathbb{R}^n$ 中的点列 $\{\boldsymbol{x}_k\}$ 为基本列，又称 Cauchy 列，如果 $\forall\varepsilon>0$，存在 $N\geqslant 1$，使得当 $k,j\geqslant N$ 时

$$
|\boldsymbol{x}_k-\boldsymbol{x}_j|<\varepsilon. \tag{2.4.15}
$$

这等价于 $\lim\limits_{N\to+\infty}\sup\limits_{k,j\geqslant N}|\boldsymbol{x}_k-\boldsymbol{x}_j|=0$，又等价于 $\lim\limits_{k\to+\infty}\sup\limits_{j\geqslant k}|\boldsymbol{x}_k-\boldsymbol{x}_j|=0$。

### 定理 2.4.8 (Cauchy 准则) @92

$\mathbb{R}$ 中数列收敛的充要条件为它是基本列。

### 例 2.4.4 @93

设 $p>1$。证明：(1) $\sum\limits_{n=1}^{\infty}\frac{1}{n^p}$ 收敛；(2) $\sum\limits_{n=1}^{\infty}\frac{\sin n}{n^p}$ 收敛。

方法：(1) 记 $\alpha=p-1$，由

$$
\frac{1}{n^{\alpha}}-\frac{1}{(n+1)^{\alpha}}>\frac{\alpha}{(n+1)^{p}},\qquad \forall n\geqslant 2, \tag{2.4.18}
$$

得部分和单调增加且有上界 $\frac{1}{\alpha}$；(2) 由 (1) 与 Cauchy 准则，以 $\left|\sum\limits_{j=m+1}^{n}\frac{\sin j}{j^p}\right|\leqslant\sum\limits_{j=m+1}^{n}\frac{1}{j^p}<\varepsilon$ 控制。

### 例 2.4.5 @93

证明调和级数 $\sum\limits_{n=1}^{\infty}\frac{1}{n}$ 发散。

法一：取 $\varepsilon_0=\frac{1}{2}$、$n=2m$，则 $\left|\sum\limits_{k=1}^{n}\frac{1}{k}-\sum\limits_{k=1}^{m}\frac{1}{k}\right|=\sum\limits_{k=m+1}^{n}\frac{1}{k}\geqslant\frac{n-m}{n}=\frac{1}{2}$，由 Cauchy 准则发散。法二：由 (2.4.9) 式得 $\sum\limits_{k=1}^{n}\frac{1}{k}\geqslant\sum\limits_{k=1}^{n}\ln\left(1+\frac{1}{k}\right)=\ln(n+1)\to+\infty$。

## 有限覆盖定理 @94

### 定理 2.4.9 (Heine–Borel 有限覆盖定理) @94

$\mathbb{R}$ 中有界闭集的任何开覆盖均有有限子覆盖。具体地，设 $E$ 是 $\mathbb{R}$ 的有界闭子集，集族 $\mathscr{F}$ 中元均为 $\mathbb{R}$ 中的开集且 $E\subseteq\bigcup_{V\in\mathscr{F}}V$，则可从 $\mathscr{F}$ 中取出有限个 $V_1,V_2,\cdots,V_m$ 覆盖 $E$。

## 高维情形的结果 @95

### 定义 (Loewner 偏序) @95

记 $\mathbb{S}^n$ 为 $n$ 阶实对称矩阵全体。对 $A,B\in\mathbb{S}^n$，定义 $A\leqslant B$ 为 $B-A$ 为半正定矩阵，即对任何 $\boldsymbol{x}\in\mathbb{R}^n$ 成立

$$
\boldsymbol{x}^{\mathrm{T}}A\boldsymbol{x}\leqslant \boldsymbol{x}^{\mathrm{T}}B\boldsymbol{x},
$$

此序称为 Loewner（勒夫纳）偏序。

### 命题 2.4.10 @95

设 $\{A_k\}$ 是 $\mathbb{S}^n$ 中的 Loewner 偏序意义下的单调有界列，则 $\{A_k\}$ 收敛。

### 定理 2.4.11 ((高维) Bolzano–Weierstrass 定理) @95

$\mathbb{R}^n$ 中的有界列有收敛子列。

### 注 (对角线法) @96

逐分量取子列结合对角线法，可把致密性定理推广到 $\mathbb{R}^{\infty}=\mathbb{R}\times\mathbb{R}\times\cdots$：若点列 $\{\boldsymbol{x}_k\}$ 的各分量均有界，则可取子列使各分量都收敛。取子列 $\{\boldsymbol{x}_{k,m}\}$ 使其前 $m$ 个分量收敛，则对角线子列 $\{\boldsymbol{x}_{k,k}\}$ 的每个分量都收敛。

### 定理 2.4.12 ((高维) 聚点原则) @96

$\mathbb{R}^n$ 中有界无限集都有聚点。

### 定理 2.4.13 ((高维) Cauchy 准则) @96

$\mathbb{R}^n$ 中点列收敛的充要条件为它是 Cauchy 列。

### 定义 (直径) @96

$\mathbb{R}^n$ 中非空集 $E$ 的直径定义为

$$
\operatorname{diam}(E)=\sup_{\boldsymbol{x},\boldsymbol{y}\in E}|\boldsymbol{x}-\boldsymbol{y}|.
$$

### 定理 2.4.14 (闭集套定理) @96

设 $\mathbb{R}^n$ 中的非空闭集列 $\{E_k\}$ 满足 (i) 对任何 $k\geqslant 1$，$E_{k+1}\subseteq E_k$；(ii) $\lim\limits_{k\to+\infty}\operatorname{diam}(E_k)=0$。则 $\{E_k\}$ 有唯一的公共点。

### 定理 2.4.15 ((高维) Heine–Borel 有限覆盖定理) @97

$\mathbb{R}^n$ 中有界闭集的开覆盖均有有限子覆盖。

### 注 (Lebesgue 数) @97

定理 2.4.15 用致密性定理所作的证明，实际上证明了 Lebesgue 数的存在性（参见习题 2.4.B.12）。

## 局部 @97

### 定义 (局部) @97

设 $E\subseteq\mathbb{R}^n$。称某性质 $P$ 在 $E$ 上局部成立，是指对任何 $\boldsymbol{x}\in E$，存在 $\boldsymbol{x}$ 的一个邻域 $V$，使得 $P$ 在 $E\cap V$ 上成立；换言之，对任何 $\boldsymbol{x}\in E$ 存在 $\delta>0$，使 $P$ 在 $B_\delta(\boldsymbol{x})\cap E$ 上成立。

### 例 2.4.6 @97

函数 $f$ 在 $(a,b)$ 内局部有界，当且仅当对任何有界闭集 $E\subseteq(a,b)$，$f$ 在 $E$ 上有界；这等价于对任何有界闭区间 $[\alpha,\beta]\subset(a,b)$，$f$ 在 $[\alpha,\beta]$ 上有界。充分性用有限覆盖定理：各点的有界邻域覆盖 $[\alpha,\beta]$，取有限子覆盖后取最大界。

## 基本定理的特性与一些相关概念 @98

### 注 (基本定理的等价性) @98

在 $\mathbb{R}$ 中各基本定理等价，证明次序可为：下确界存在定理 $\Longleftrightarrow$ 上确界存在定理 $\Longrightarrow$ 单调收敛定理 $\Longrightarrow$ 闭区间套定理 $\Longrightarrow$ 有限覆盖定理 $\Longrightarrow$ 聚点原则 $\Longrightarrow$ 致密性定理 $\Longrightarrow$ Cauchy 准则 $\Longrightarrow$ 闭区间套定理 $\Longrightarrow$ 上确界存在定理。在 $\mathbb{R}^n$ 中除没有确界存在定理与单调收敛定理外，余下五个定理等价。

### 定义 (紧集与紧包含) @98

如果集合 $E$ 的任何开覆盖均有有限子覆盖，则称 $E$ 为紧集。对于 $D\subseteq E$，称 $D$ 紧包含于 $E$（记作 $D\subset\subset E$），如果 $\overline{D}$ 为紧集且 $\overline{D}\subseteq E$。有限覆盖定理表明 $\mathbb{R}^n$ 中有界闭集是紧集；反之 $\mathbb{R}^n$ 中的紧集必为有界闭集，故紧集与有界闭集一致。

### 定义 (完备性) @99

称度量空间 $(X,d)$ 是完备的，如果它的 Cauchy 列总有极限。$\mathbb{R}^n$ 的闭子集按通常的度量都是完备的。$X=(-1,1)$ 按通常的度量不完备，但

$$
\bar{d}(x,y)=\left|\tan\frac{\pi x}{2}-\tan\frac{\pi y}{2}\right|
$$

是一个度量，且 $(X,\bar{d})$ 完备；两种距离下收敛性一致，完备性却不一致。

### 定义 (列紧集) @99

若 $E$ 中的点列都有收敛于 $E$ 中点的子列，则称 $E$ 为列紧集。在 $\mathbb{R}^n$ 中，$E$ 为列紧集当且仅当它为紧集，即为有界闭集。

### 定义 (相对紧集) @99

设 $X$ 为全空间，称 $E\subseteq X$ 是 $X$ 的相对紧集，如果 $\overline{E}$ 是紧集。在 $\mathbb{R}^n$ 中，$E$ 是相对紧集当且仅当它为有界集。

### 定义 (准紧集) @99

设 $X$ 为全空间，称 $E\subseteq X$ 是 $X$ 的准紧集，如果 $\overline{E}$ 是列紧集，即 $E$ 中点列都有子列收敛于 $X$ 中某一点。在 $\mathbb{R}^n$ 中，$E$ 为准紧集当且仅当它为有界集，故相对紧集与准紧集一致。

### 命题 2.4.16 @99

设 $\{E_k\}$ 为 $\mathbb{R}^n$ 中一列单调下降的有界非空闭集，则

$$
\bigcap_{k=1}^{\infty}E_k\neq\varnothing.
$$

故构造闭集套时可不要求直径趋于零；但无界情形结论不真，如 $[1,+\infty)\supseteq[2,+\infty)\supseteq\cdots$，而 $\bigcap\limits_{k\geqslant 1}[k,+\infty)=\varnothing$。
