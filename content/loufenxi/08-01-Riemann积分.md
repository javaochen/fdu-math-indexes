---
chapter: 8
chapter_title: 积分
section: "8.1"
section_title: Riemann 积分
pages: "4–15"
---

## “轴平行矩形”的体积 @4

### 定义 (轴平行矩形及其体积) @4

设 $a_k<b_k\ (1\leqslant k\leqslant n)$ 均为实数，称 $\mathbb{R}^n$ 中各面与坐标面平行的矩形

$$R=[a_1,b_1]\times[a_2,b_2]\times\cdots\times[a_n,b_n]$$

为轴平行矩形，定义其 $n$ 维体积为

$$|R|=\prod_{k=1}^{n}(b_k-a_k).$$

### 定义 (划分、轴平行划分与范数) @4

称 $P_k: a_k=a_{k,0}<a_{k,1}<\cdots<a_{k,m_k}=b_k$ 为 $[a_k,b_k]$ 的划分，$a_{k,j}$ 称为分点，并把 $P_k$ 等同于分点组成的集合。$P=P_1\times\cdots\times P_n$ 称为 $R$ 的轴平行划分，它把 $R$ 分成 $m_1m_2\cdots m_n$ 个内部两两不交的分矩形；分矩形直径的最大值称为 $P$ 的范数，记作 $\|P\|$。

### 命题 8.1.1 (体积的有限可加性) @4

设 $R_0,R_1,\cdots,R_m$ 为 $\mathbb{R}^n$ 中的轴平行矩形，$R_1,\cdots,R_m$ 的内部两两不交，且 $R_0=\bigcup_{j=1}^{m}R_j$，则 $R_1,\cdots,R_m$ 的体积之和等于 $R_0$ 的体积：

$$\sum_{j=1}^{m}|R_j|=|R_0|.$$

## 轴平行矩形上的 Riemann 积分 @5

### 定义 8.1.1 (Riemann 积分与 Riemann 和) @5

设 $R$ 为 $\mathbb{R}^n$ 中的轴平行矩形，$f:R\to\mathbb{R}$ 有界。若存在 $A\in\mathbb{R}$，使对任何 $\varepsilon>0$ 有 $\delta>0$，当轴平行划分 $P$ 满足 $\|P\|<\delta$ 时，对 $P$ 的任一分矩形 $R_j$ 及任取的 $\xi_j\in R_j$ 均成立

$$\left|\sum_{j=1}^{K}f(\xi_j)|R_j|-A\right|<\varepsilon, \tag{8.1.1}$$

则称 $f$ 在 $R$ 上 Riemann 可积，$A$ 称为 $f$ 在 $R$ 上的 $n$ 重 Riemann 积分，记 $A=\int_R f(x)\,\mathrm{d}x$；左端和式称为 $f$ 对应于 $P$ 的 Riemann 和，$\xi_j$ 称为代表元。

### 注 (积分记号与“可积”一词的用法) @5

$n=1$ 时 $\int_{[a,b]}f(x)\,\mathrm{d}x$ 通常记为 $\int_a^b f(x)\,\mathrm{d}x$；$R$ 称积分区域，$f$ 称被积函数，$\mathrm{d}x$ 称体积微元。本教材以 Lebesgue 积分为主，故涉及可积性时“可积”一般指 Lebesgue 可积，Riemann 可积不用简称。

### 注 (积分的几何与物理意义) @5

$f$ 非负时，$n=1$ 的积分是曲边梯形的面积，$n=2$ 时是曲顶柱体的体积；物理上 $n=1,2,3$ 时积分表示密度为 $f$ 的细线段、薄板、物体的质量，相应的 Riemann 和是这些量的近似值。

### 定义 8.1.2 (Darboux 和与 Darboux 积分) @6

设 $R$ 为轴平行矩形，$f:R\to\mathbb{R}$ 有界。若有 $A\in\mathbb{R}$，使对任何 $\varepsilon>0$ 存在 $\delta>0$，当 $\|P\|<\delta$ 时

$$A-\varepsilon<L(f;P)\leqslant U(f;P)<A+\varepsilon, \tag{8.1.2}$$

则称 $f$ 在 $R$ 上 Riemann 可积，$A$ 为其积分，其中

$$U(f;P)\equiv U_R(f;P)=\sum_{r\in P}\sup_{x\in r}f(x)|r| \tag{8.1.3}$$

$$L(f;P)\equiv L_R(f;P)=\sum_{r\in P}\inf_{x\in r}f(x)|r| \tag{8.1.4}$$

为 $f$ 对应于 $P$ 的 Darboux 上和与 Darboux 下和，统称 Darboux 和；此处 $P$ 看作它划出的全体分矩形组成的集合。

### 注 (定义 8.1.2 与定义 8.1.1 等价) @6

对给定的划分 $P$，Darboux 上和 $U(f;P)$ 是 $P$ 的所有 Riemann 和的上确界，下和 $L(f;P)$ 是所有这些和的下确界，故两个定义等价。Darboux 和之长在于只依赖划分 $P$，且范数趋于零时其极限总存在。

### 定义 (加细) @7

设 $P=P_1\times\cdots\times P_n$、$Q=Q_1\times\cdots\times Q_n$ 为 $R$ 的轴平行划分，记 $P\uplus Q=(P_1\cup Q_1)\times\cdots\times(P_n\cup Q_n)$。若 $P\uplus Q=Q$，即 $P_k\subseteq Q_k\ (1\leqslant k\leqslant n)$，则称 $Q$ 为 $P$ 的加细，即 $Q$ 的分矩形都是 $P$ 的某个分矩形的子集。

### 命题 8.1.2 (加细的单调性与上下和的比较) @7

设 $f$ 为轴平行矩形 $R$ 上的有界实函数，$P,Q$ 为 $R$ 的轴平行划分。(i) 若 $Q$ 是 $P$ 的加细，则

$$L(f;P)\leqslant L(f;Q),\qquad U(f;P)\geqslant U(f;Q); \tag{8.1.5}$$

(ii) 总成立

$$\inf_{x\in R}f(x)|R|\leqslant L(f;P)\leqslant U(f;Q)\leqslant\sup_{x\in R}f(x)|R|. \tag{8.1.6}$$

### 定理 8.1.3 (积分 Darboux 定理) @7

设 $f$ 为轴平行矩形 $R\subset\mathbb{R}^n$ 上的有界实函数，则

$$\lim_{\|P\|\to0+}L(f;P)=\sup_{P}L(f;P), \tag{8.1.7}$$

$$\lim_{\|P\|\to0+}U(f;P)=\inf_{P}U(f;P). \tag{8.1.8}$$

### 定义 (下积分与上积分) @8

$$\underline{\int_{R}}f(x)\,\mathrm{d}x\equiv\sup_{P}L(f;P) \tag{8.1.9}$$

称为 $f$ 在 $R$ 上的下积分，

$$\overline{\int_{R}}f(x)\,\mathrm{d}x\equiv\inf_{P}U(f;P) \tag{8.1.10}$$

称为 $f$ 在 $R$ 上的上积分；上积分必然不小于下积分。

### 命题 8.1.4 (可积的上下积分判据) @8

设 $R$ 为 $\mathbb{R}^n$ 中的轴平行矩形，$f$ 为 $R$ 上的有界实函数，则 $f$ 在 $R$ 上 Riemann 可积当且仅当

$$\underline{\int_{R}}f(x)\,\mathrm{d}x=\overline{\int_{R}}f(x)\,\mathrm{d}x. \tag{8.1.11}$$

### 命题 8.1.5 (Riemann 可积函数的运算) @8

设 $R$ 为轴平行矩形，$f,g$ 为 $R$ 上的 Riemann 可积函数，则 (1) 对任何 $\alpha\in\mathbb{R}$，$\alpha f$ Riemann 可积，且

$$\int_{R}\alpha f(x)\,\mathrm{d}x=\alpha\int_{R}f(x)\,\mathrm{d}x; \tag{8.1.12}$$

(2) $f+g$ Riemann 可积，且

$$\int_{R}\left(f(x)+g(x)\right)\mathrm{d}x=\int_{R}f(x)\,\mathrm{d}x+\int_{R}g(x)\,\mathrm{d}x; \tag{8.1.13}$$

(3) $fg$ Riemann 可积。

## 一般有界集上的 Riemann 积分 @9

### 引理 8.1.6 (积分对矩形分块的可加性) @9

设 $R_0,R_1,\cdots,R_m$ 为 $\mathbb{R}^n$ 中的轴平行矩形，$R_1,\cdots,R_m$ 的内部两两不交，$R_0=\bigcup_{j=1}^{m}R_j$，又设 $f$ 为 $R_0$ 上的有界函数，则

$$\underline{\int_{R_0}}f(x)\,\mathrm{d}x=\sum_{k=1}^{m}\underline{\int_{R_k}}f(x)\,\mathrm{d}x, \tag{8.1.14}$$

$$\overline{\int_{R_0}}f(x)\,\mathrm{d}x=\sum_{k=1}^{m}\overline{\int_{R_k}}f(x)\,\mathrm{d}x. \tag{8.1.15}$$

### 定义 8.1.3 (一般有界集上的 Riemann 积分) @10

设 $E\subset\mathbb{R}^n$ 有界，$f:E\to\mathbb{R}$ 有界。取轴平行矩形 $R$ 使 $E\subseteq R$，在 $R\setminus E$ 中补充定义 $f$ 的值为 $0$，记

$$\underline{\int_{E}}f(x)\,\mathrm{d}x=\underline{\int_{R}}f(x)\,\mathrm{d}x,\qquad \overline{\int_{E}}f(x)\,\mathrm{d}x=\overline{\int_{R}}f(x)\,\mathrm{d}x. \tag{8.1.17}$$

若 $f$ 在 $R$ 上 Riemann 可积，即 $\underline{\int_E}f=\overline{\int_E}f$，则称 $f$ 在 $E$ 上 Riemann 可积，其积分记为 $\int_E f(x)\,\mathrm{d}x$；习惯上仍称 $E$ 为积分区域，并不要求 $E$ 是区域或闭区域，$E$ 上 Riemann 可积函数全体记为 $\mathcal{R}(E)$。

### 注 (与包围矩形选取无关) @10

设 $R_1,R_2$ 均包含 $E$，则 $R=R_1\cap R_2$ 仍为轴平行矩形，且 $R_1,R_2$ 均可表示为 $R$ 中有限个内部两两不交的轴平行矩形之并，由引理 8.1.6 即知 $f$ 在 $E$ 上的 Riemann 可积性与积分值都不依赖 $R$ 的选取。

## Jordan 测度，有界集的体积 @10

### 定义 8.1.4 (Jordan 可测与 Jordan 测度) @10

设 $E\subset\mathbb{R}^n$ 有界。若其特征函数 $\chi_E$ 在 $E$ 上 Riemann 可积，则称 $E$ 为 Jordan（若尔当）可测，称

$$|E|=\int_{E}\chi_E(x)\,\mathrm{d}x$$

为 $E$ 的 Jordan 测度（Peano–Jordan 测度）。数学分析中称 Jordan 可测集为可求体积的集合，$|E|$ 称为 $E$ 的体积；$n=1,2$ 时分别称长度、面积。$E$ 无界时，若 $E$ 与任一轴平行矩形的交为 Jordan 可测集，也称 $E$ 为 Jordan 可测集。

### 定义 (Jordan 内测度与外测度) @11

$$|E|_*=\underline{\int_{E}}\chi_E(x)\,\mathrm{d}x,\qquad |E|^*=\overline{\int_{E}}\chi_E(x)\,\mathrm{d}x$$

分别称为有界集 $E$ 的 Jordan 内测度与 Jordan 外测度；有界集 $E$ Jordan 可测当且仅当 $|E|^*=|E|_*$。

### 命题 8.1.7 (内、外测度的基本性质) @11

设 $E,F\subset\mathbb{R}^n$ 为有界集，则 (i) 若 $E\subseteq F$，则 $|E|^*\leqslant|F|^*$，$|E|_*\leqslant|F|_*$；(ii) 对任意 $\varepsilon>0$，存在有限个两两内点不交的轴平行矩形 $R_1,\cdots,R_m$，使 $\bigcup_{k=1}^{m}R_k\subseteq E$ 且 $|E|_*\leqslant\sum_{k=1}^{m}|R_k|+\varepsilon$；(iii) 同样存在 $R_1,\cdots,R_m$ 使 $\bigcup_{k=1}^{m}R_k\supseteq E$ 且 $\sum_{k=1}^{m}|R_k|\leqslant|E|^*+\varepsilon$；(iv) $|E\cup F|^*\leqslant|E|^*+|F|^*$，$|E\cup F|_*\leqslant|E|_*+|F|_*$。

### 命题 8.1.8 (Jordan 可测集的运算) @11

设有界集 $E,F$ 均 Jordan 可测，则 (i) 对任意 $\varepsilon>0$ 存在有限个两两内点不交的轴平行矩形 $R_1,\cdots,R_m$，使 $\bigcup_{k=1}^{m}R_k\subseteq E$ 且 $|E|\leqslant\sum_{k=1}^{m}|R_k|+\varepsilon$；(ii) 同样存在 $R_1,\cdots,R_m$ 使 $\bigcup_{k=1}^{m}R_k\supseteq E$ 且 $\sum_{k=1}^{m}|R_k|\leqslant|E|+\varepsilon$；(iii) $E\cap F$ Jordan 可测；(iv) $E\cup F$ Jordan 可测，且

$$|E\cup F|=|E|+|F|-|E\cap F|; \tag{8.1.18}$$

(v) $E\setminus F$ Jordan 可测。

### 例 8.1.1 (可积函数列的极限不必可积) @12

取 $[0,1]$ 中有理点集 $E=\{q_k\mid k\geqslant1\}$，$E_n=\{q_k\mid1\leqslant k\leqslant n\}$。则 $\chi_{E_n}$ 可积且积分为 $0$，而

$$\underline{\int_{0}^{1}}\chi_E(x)\,\mathrm{d}x=0<\overline{\int_{0}^{1}}\chi_E(x)\,\mathrm{d}x=1.$$

故有界函数 $\chi_E$ 是 Riemann 可积函数列 $\{\chi_{E_n}\}$ 的极限却不可积；等价地，可列个 Jordan 可测集之并 $E$ 与之交 $[0,1]\setminus E$ 都不是 Jordan 可测集。

### 定义 (Jordan 可测集上的划分与上下和) @12

设 $E_1,\cdots,E_m$ 均 Jordan 可测，$\bigcup_{k=1}^{m}E_k=E$，且 $1\leqslant k<j\leqslant m$ 时 $|E_k\cap E_j|=0$，称 $P=\{E_k\mid1\leqslant k\leqslant m\}$ 为 $E$ 的一个划分，记 $\|P\|=\max\limits_{1\leqslant k\leqslant m}\operatorname{diam}(E_k)$。进而

$$U(f;P)\equiv U_E(f;P)=\sum_{j=1}^{m}\sup_{x\in E_j}f(x)|E_j|, \tag{8.1.19}$$

$$L(f;P)\equiv L_E(f;P)=\sum_{j=1}^{m}\inf_{x\in E_j}f(x)|E_j|. \tag{8.1.20}$$

### 定理 8.1.9 (Jordan 可测集上的 Darboux 定理) @13

设 $f$ 为有界 Jordan 可测集 $E\subset\mathbb{R}^n$ 上的有界实函数，$P$ 表示 $E$ 的划分，则

$$\lim_{\|P\|\to0+}L(f;P)=\sup_{P}L(f;P)=\underline{\int_{E}}f(x)\,\mathrm{d}x, \tag{8.1.21}$$

$$\lim_{\|P\|\to0+}U(f;P)=\inf_{P}U(f;P)=\overline{\int_{E}}f(x)\,\mathrm{d}x. \tag{8.1.22}$$

### 定理 8.1.10 (Riemann 可积的充要条件) @14

设 $f$ 为 Jordan 可测的有界集 $E$ 上的有界函数，则 $f$ 在 $E$ 上 Riemann 可积当且仅当对任何 $\varepsilon>0$，存在 $E$ 的划分 $P$，使得

$$U(f;P)-L(f;P)<\varepsilon. \tag{8.1.25}$$

### 定义 (振幅) @14

对 $F\subseteq E$，称

$$\omega_F=\sup_{x\in F}f(x)-\inf_{x\in F}f(x)$$

为 $f$ 在集 $F$ 上的振幅；于是条件 (8.1.25) 可写成 $\sum_{F\in P}\omega_F|F|<\varepsilon$。

### 例 8.1.2 (零测集上的符号条件) @15

设 $f$ 在 Jordan 可测的有界集 $E$ 上 Riemann 可积，$F$ 的 Jordan 测度为 $0$，且

$$f(x)\leqslant0,\qquad \forall x\in E\setminus F, \tag{8.1.27}$$

则 $\int_E f(x)\,\mathrm{d}x\leqslant0$。方法：对 $E$ 的任一划分，每个 $E_k$ 或 $|E_k|=0$，或 $E_k\setminus F\neq\varnothing$ 从而 $\inf_{x\in E_k}f(x)\leqslant0$，故 $L(f;P)\leqslant0$。
