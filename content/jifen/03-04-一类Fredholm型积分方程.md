---
chapter: 3
chapter_title: 积分方程组
section: "3.4"
section_title: 一类 Fredholm 型积分方程
pages: "66–74"
---

## 4 一类 Fredholm 型积分方程 @66

### 定义 (一类 Fredholm 型积分方程) @66

设 $\Gamma$ 是平面上的一条逐段光滑曲线，$K_1(t,\tau)$、$K_2(t,\tau)$ 和 $f(t)$ 都是 $\Gamma$ 上点 $t$ 与 $\tau$ 的已知函数，认为它们是有界的和可积的。考虑积分方程

$$L\varphi=\varphi(t)+\int_\Gamma K_1(t,\tau)\varphi(\tau)\,\mathrm{d}\tau+\int_\Gamma K_2(t,\tau)\overline{\varphi(\tau)}\,\mathrm{d}\overline{\tau}=f(t), \tag{3.7}$$

其中 $\varphi(t)$ 是未知函数。这类积分方程的特点是在积分号下出现共轭未知函数。

### 命题 (弧坐标下方程 (3.7) 的等价形式) @67

以 $s$ 表示曲线 $\Gamma$ 的弧坐标，于是有（右上角的撇号表示微商）

$$\mathrm{d}\overline{\tau}=\overline{\tau}^{\,\prime 2}\,\mathrm{d}\tau,\qquad \frac{\mathrm{d}\tau}{\mathrm{d}s}=\tau^{\,\prime},\qquad |\tau^{\,\prime}|=1.$$

因此，积分方程 (3.7) 可以写成

$$L\varphi=\varphi(t)+\int_\Gamma K_1(t,\tau)\varphi(\tau)\,\mathrm{d}\tau+\int_\Gamma K_2(t,\tau)\overline{\varphi(\tau)}\,\overline{\tau}^{\,\prime 2}\,\mathrm{d}\tau=f(t).$$（原书此处重印式 (3.7)）

### 定义 (共轭方程) @67

称积分方程

$$L^*\psi\equiv\psi(t)+\int_\Gamma\overline{K_1(\tau,t)}\,\psi(\tau)\,\mathrm{d}\overline{\tau}+\int_\Gamma K_2(\tau,t)\,\overline{\psi(\tau)}\,\mathrm{d}\tau=g(t) \tag{3.8}$$

为积分方程 (3.7) 的**共轭方程**，其中 $\psi(t)$ 是未知函数，$g(t)$ 是已知函数。

### 定义 (可积函数的数量积) @67

对于任意两个可积函数 $\varphi(t)$ 和 $\psi(t)$，记

$$(\varphi,\psi)=\int_\Gamma\varphi(t)\overline{\psi(t)}\,\mathrm{d}t.$$

### 命题 (共轭算子的实部恒等式) @67

对于两个可积的任意函数 $\varphi(t)$ 与 $\psi(t)$，有以下等式成立：

$$\operatorname{Re}(L\varphi,\psi)=\operatorname{Re}(\varphi,L^*\psi). \tag{3.9}$$

### 定义 (共轭算子) @68

基于等式 (3.9)，我们把算子 $L$ 和 $L^*$ 称为**共轭的算子**。

### 命题 (Fredholm 方程情形的共轭恒等式) @68

在 $K_2(t,\tau)\equiv0$ 的情形，也就是在 Fredholm 方程的情形，公式 (3.9) 等价于已知公式

$$(L\varphi,\psi)=(\varphi,L^*\psi). \tag{3.10}$$

### 构造 (复共轭化成的积分方程组) @68

在方程 (3.7) 两端取复共轭值，并记 $\varphi^*(t)=\overline{\varphi(t)}$，连同方程 (3.7)，则得到积分方程组

$$\begin{cases}\varphi(t)+\int_\Gamma K_1(t,\tau)\varphi(\tau)\,\mathrm{d}\tau+\int_\Gamma K_2(t,\tau)\overline{\tau}^{\,\prime 2}\varphi^*(\tau)\,\mathrm{d}\tau=f(t),\\[2pt] \varphi^*(t)+\int_\Gamma\overline{K_2(t,\tau)}\,\varphi(\tau)\,\mathrm{d}\tau+\int_\Gamma\overline{K_1(t,\tau)}\,\overline{\tau}^{\,\prime 2}\varphi^*(\tau)\,\mathrm{d}\tau=\overline{f(t)}.\end{cases} \tag{3.11}$$

### 命题 (共轭对称条件与方程 (3.7) 的等价性) @68

如果方程组 (3.11) 的解 $\varphi(t),\varphi^*(t)$ 互为复共轭值，即

$$\varphi^*(t)=\overline{\varphi(t)}, \tag{3.12}$$

则就等价于一个方程 (3.7)。

### 构造 (化为 Fredholm 向量积分方程) @68

暂时不管条件 (3.12)，而把 (3.11) 作为具有两个未知函数 $\varphi(t)$ 与 $\varphi^*(t)$ 的积分方程组来考虑，它就是第 2 节所考虑过的 Fredholm 积分方程组。把它写成向量积分方程的形式：

$$N\Phi\equiv\Phi(t)+\int_\Gamma K(t,\tau)\Phi(\tau)\,\mathrm{d}\tau=F(t), \tag{3.13}$$

其中 $\Phi(t)=(\varphi(t),\varphi^*(t))$ 是未知向量，而

$$K(t,\tau)=\begin{pmatrix}K_1(t,\tau)&K_2(t,\tau)\overline{\tau}^{\,\prime 2}\\ \overline{K_2(t,\tau)}&\overline{K_1(t,\tau)}\overline{\tau}^{\,\prime 2}\end{pmatrix},\qquad F(t)=(f(t),\overline{f(t)})$$

是给定的矩阵和向量，$K(t,\tau)$ 是向量方程 (3.13) 的核。

### 命题 (共轭齐次向量方程) @69

方程 (3.13) 的共轭齐次向量方程是

$$N^*X\equiv X(t)+\int_\Gamma\overline{K^T(\tau,t)}\,X(\tau)\,\overline{\tau}^{\,\prime 2}\,\mathrm{d}\tau=0, \tag{3.14}$$

其中 $X(t)$ 是未知向量，而

$$\overline{K^T(\tau,t)}=\begin{pmatrix}\overline{K_1(\tau,t)}&K_2(\tau,t)\\ \overline{K_2(\tau,t)}t^{\prime 2}&K_1(\tau,t)t^{\prime 2}\end{pmatrix}.$$

### 定义 (向量值函数的数量积) @69

对于任意两个可积向量 $\Phi(t)$ 和 $X(t)$，定义

$$(\Phi,X)=\int_\Gamma\Phi(t)\overline{X(t)}\,\mathrm{d}t.$$

### 命题 (向量形式的共轭恒等式) @69

如同在 §2 中所述的，易于直接验证，对于任意两个可积向量 $\Phi(t)$ 和 $X(t)$，有以下等式成立：

$$(N\Phi,X)=(\Phi,N^*X).$$

### 构造 (共轭齐次方程的改写) @69

记

$$X(t)=(\psi(t),t^{\prime 2}\psi^*(t)),\qquad \Psi(t)=(\psi(t),\psi^*(t)).$$

于是向量方程 (3.14) 可以改写为

$$\Psi(t)+\int_\Gamma K_0^T(\tau,t)\Psi(\tau)\,\mathrm{d}\tau=0, \tag{3.15}$$

其中

$$K_0^T(\tau,t)=\begin{pmatrix}\overline{K_1(\tau,t)}\overline{\tau}^{\,\prime 2}&K_2(\tau,t)\\ \overline{K_2(\tau,t)}\overline{\tau}^{\,\prime 2}&K_1(\tau,t)\end{pmatrix}.$$

### 命题 (向量方程 (3.15) 是齐次共轭方程的相应方程组) @69

如同向量方程 (3.13) 是积分方程 (3.7) 的相应方程组一样，向量方程 (3.15) 恰好是齐次积分方程 $L^*\psi=0$ 的相应方程组。

### 命题 (方程 (3.7) 与向量方程 (3.13) 的解的对应) @69

由积分方程 (3.7) 的解，就可得到积分方程组 (3.11) 或向量积分方程 (3.13) 的解，反之也然。具体地，若 $\varphi(t)$ 是方程 (3.7) 的解，则向量 $\Phi(t)=(\varphi(t),\overline{\varphi(t)})$ 就是向量方程 (3.13) 的解。反之，如果向量 $\Phi(t)=(\varphi(t),\varphi^*(t))$ 是方程 (3.13) 的解，则对方程 (3.13) 取复共轭，可以直接看出向量

$$\widetilde{\Phi}(t)=(\overline{\varphi^*(t)},\overline{\varphi(t)})$$

也是方程 (3.13) 的解，因而向量

$$\Omega(t)=\frac{1}{2}\big[\Phi(t)+\widetilde{\Phi}(t)\big]=(\omega(t),\overline{\omega(t)}),\qquad \omega(t)=\frac{1}{2}\big[\varphi(t)+\overline{\varphi^*(t)}\big]$$

也满足方程 (3.13)。但向量 $\Omega(t)$ 的两个分量互为复共轭值，所以由 (3.12) 知道，函数 $\omega(t)$ 就是方程 (3.7) 的解。

### 定义 (齐次方程与相应的齐次向量方程) @70

现在考察方程 (3.7) 的齐次方程

$$L\varphi=0 \tag{3.16}$$

和相应的齐次向量方程

$$\Phi(t)+\int_\Gamma K(t,\tau)\Phi(\tau)\,\mathrm{d}\tau=0. \tag{3.17}$$

### 定义 (狭义与通常意义下的线性无关) @70

由于方程 (3.16) 是线性的，因而若函数 $\varphi(t)$ 是这一方程的解，则 $C\varphi(t)$（$C$ 是任意实常数）也是它的解；当 $C$ 为复数时，一般来讲，这并不正确。因而在这里以及下面，我们对方程 (3.16) 的所谓解的线性组合及解的线性无关性等总是指在实数域上的组合意义下考虑的，也就是说，是**狭义的**。对于向量方程 (3.17) 的解的线性组合及解的线性无关性等仍按通常意义，即在复数域上考虑。

### 命题 (齐次方程与齐次向量方程的线性无关解个数) @70

方程 (3.16)（在狭义下）的线性无关解的个数 $\nu$ 等于向量方程 (3.17)（在通常意义下）的线性无关解的个数 $\mu$，即 $\nu=\mu$。

### 命题 (由齐次方程的解构造向量方程的线性无关解) @70

设方程 (3.16) 的 $\nu$ 个（在狭义下）线性无关解为 $\varphi^{(j)}(t)$ ($j=1,\cdots,\nu$)，则方程 (3.17) 有解

$$\Phi^{(j)}(t)=(\varphi^{(j)}(t),\overline{\varphi^{(j)}(t)})\qquad(j=1,\cdots,\nu),$$

且这些解必是（在通常意义下）线性无关的，从而 $\nu\leqslant\mu$。

### 命题 (由向量方程的解构造齐次方程的解) @71

设

$$\Phi^{(j)}(t)=(\varphi^{(j)}(t),\varphi^{*(j)}(t))\qquad(j=1,\cdots,\mu)$$

是方程 (3.17)（在通常意义下）的线性无关解。由前所述，向量

$$\widetilde{\Phi}^{(j)}(t)=(\overline{\varphi^{*(j)}(t)},\overline{\varphi^{(j)}(t)})\qquad(j=1,\cdots,\mu)$$

也是方程 (3.17) 的解，因而它们必是 $\Phi^{(1)}(t),\cdots,\Phi^{(\mu)}(t)$ 的线性组合，即

$$\widetilde{\Phi}^{(j)}(t)=\sum_{l=1}^\mu C_{jl}\Phi^{(l)}(t)\qquad(j=1,\cdots,\mu), \tag{3.18}$$

其中 $C_{jl}$ ($j,l=1,\cdots,\mu$) 都是常数。对于任意常数 $\alpha\ne0$，向量

$$\Omega^{(j)}(t)=\alpha\widetilde{\Phi}^{(j)}(t)+\overline{\alpha}\Phi^{(j)}(t)\qquad(j=1,\cdots,\mu) \tag{3.19}$$

也都是方程 (3.17) 的解。其第一个分量是

$$\omega^{(j)}(t)=\alpha\overline{\varphi^{*(j)}(t)}+\overline{\alpha}\varphi^{(j)}(t),$$

而第二个分量 $\alpha\overline{\varphi^{(j)}(t)}+\overline{\alpha}\varphi^{*(j)}(t)$ 正好是第一个分量 $\omega^{(j)}(t)$ 的复共轭值 $\overline{\omega^{(j)}(t)}$。因此函数 $\omega^{(j)}(t)$ ($j=1,\cdots,\mu$) 就都是方程 (3.16) 的解；并且总能选取常数 $\alpha$，使 $\omega^{(1)}(t),\cdots,\omega^{(\mu)}(t)$ 在狭义下线性无关，从而 $\mu\leqslant\nu$。

### 注 (由 (3.17) 的解求 (3.16) 的全部解) @72

在求得 Fredholm 积分方程 (3.17)（在通常意义下）的线性无关的全部解 $(\varphi^{(j)}(t),\varphi^{*(j)}(t))$ ($j=1,\cdots,\nu$) 以后，立即可作出同一个向量方程的所有形如 $(\varphi^{(j)}(t),\overline{\varphi^{(j)}(t)})$ ($j=1,\cdots,\nu$) 的线性无关解，因而也就求得了齐次积分方程 (3.16)（在狭义下）的全部线性无关解 $\varphi^{(j)}(t)$ ($j=1,\cdots,\nu$)。同样，只要解出了 Fredholm 积分方程 (3.13) 或同样的方程组 (3.11)，就可解出积分方程 (3.7)；反之也然。

### 命题 (I. 齐次方程与共轭齐次方程的线性无关解个数) @72

齐次积分方程 $L\varphi=0$（在狭义下）的线性无关解的个数是有限的，而且这个数等于其共轭齐次方程 $L^*\psi=0$（在同样意义下）的线性无关解的个数。在此用 $\nu$ 表示这个数。

### 命题 (II. 无零解时非齐次方程的唯一可解性) @72

如果齐次积分方程 $L\varphi=0$ 没有异于零的解，因而其共轭齐次方程 $L^*\psi=0$ 只有零解，则非齐次积分方程 $L\varphi=f(x)$ 对于任意的右端函数 $f(x)$ 总是唯一可解的。

### 命题 (III. 有零解时的可解条件) @72

如果齐次积分方程 $L\varphi=0$ 有异于零的解，因而其共轭齐次方程 $L^*\psi=0$ 也有非零解，则非齐次积分方程 $L\varphi=f(x)$ 当且仅当右端函数 $f(t)$ 满足条件

$$\operatorname{Re}(f,\psi^{(j)})=0\qquad(j=1,\cdots,\nu)$$

时才可解，这里 $\psi^{(1)}(t),\cdots,\psi^{(\nu)}(t)$ 是共轭齐次方程 $L^*\psi=0$ 的所有（在狭义下）线性无关解。

### 注 (Fredholm 型积分方程的名称) @72

正因为形如 (3.7) 的积分方程有上面三个命题成立，所以 (3.7) 也往往被称为 **Fredholm 型积分方程**。

### 命题 (共轭齐次方程与向量方程 (3.15)、(3.14) 的解的对应) @73

以 $\psi^{(1)}(t),\cdots,\psi^{(\nu)}(t)$ 表示方程 $L^*\psi=0$（在狭义下）的线性无关的所有解，则向量

$$(\psi^{(j)}(t),\overline{\psi^{(j)}(t)})\qquad(j=1,\cdots,\nu)$$

就是向量方程 (3.15) 的所有（在通常意义下的）线性无关解，而向量

$$(\psi^{(j)}(t),t^{\prime 2}\overline{\psi^{(j)}(t)})\qquad(j=1,\cdots,\nu)$$

是向量方程 (3.17) 的共轭齐次方程 (3.14) 的所有（在通常意义下）线性无关解。

### 命题 (方程 (3.7) 与向量方程 (3.13) 可解性的等价) @73

为使积分方程 $L\varphi=f$ 可解，必须而且只须积分方程组 (3.11) 或者同样地向量方程 (3.13) 是可解的。

### 命题 (可解性的向量形式条件) @73

积分方程组 (3.11)（或者同样地向量方程 (3.13)）为可解的充分必要条件是满足等式

$$(F(t),X^{(j)}(t))=0\qquad(j=1,\cdots,\nu), \tag{3.20}$$

其中向量 $X^{(j)}(t)$ ($j=1,\cdots,\nu$) 是向量方程 (3.13) 的共轭齐次方程 (3.14) 的所有（在通常意义下的）线性无关解，而向量 $F(t)=(f(t),\overline{f(t)})$。

### 命题 (条件 (3.20) 化为实部正交条件) @74

可取向量

$$X^{(j)}(t)=(\psi^{(j)}(t),t^{\prime 2}\overline{\psi^{(j)}(t)})\qquad(j=1,\cdots,\nu),$$

其中 $\psi^{(j)}(t)$ ($j=1,\cdots,\nu$) 是齐次积分方程 $L^*\psi=0$ 的所有（在狭义下）线性无关解。因为

$$F(t)\overline{X^{(j)}(t)}=f(t)\overline{\psi^{(j)}(t)}+\overline{f(t)}\,\overline{t}^{\,\prime 2}\psi^{(j)}(t),$$

所以式 (3.20) 可以写成

$$0=(F(t),X^{(j)}(t))=\int_\Gamma F(t)\overline{X^{(j)}(t)}\,\mathrm{d}t=\int_\Gamma f(t)\overline{\psi^{(j)}(t)}\,\mathrm{d}t+\int_\Gamma\overline{f(t)}\psi^{(j)}(t)\,\overline{t}^{\,\prime 2}\,\mathrm{d}t=\int_\Gamma f(t)\overline{\psi^{(j)}(t)}\,\mathrm{d}t+\int_\Gamma\overline{f(t)}\psi^{(j)}(t)\,\mathrm{d}\overline{t}=2\operatorname{Re}\int_\Gamma f(t)\overline{\psi^{(j)}(t)}\,\mathrm{d}t=2\operatorname{Re}(f(t),\psi^{(j)}(t))\qquad(j=1,\cdots,\nu),$$

即得

$$\operatorname{Re}(f,\psi^{(j)})=0\qquad(j=1,\cdots,\nu).$$

### 注 (利用解核表达 (3.7) 的解) @74

如同通常的 Fredholm 积分方程那样，对于在积分号下出现共轭未知函数的 Fredholm 型积分方程 (3.7)，也可以利用解核把这个方程的解表达出来。

### 注 (Fredholm 型方程与方程组 (3.11) 的等价性) @74

从上面的证明中可看到，研究 Fredholm 型积分方程 (3.7) 的基础是建立方程 (3.7) 的求解问题和 Fredholm 积分方程组 (3.11)（或者同样地 Fredholm 向量积分方程 (3.13)）的求解问题之间的完全等价性；但是在叙述标志 Fredholm 型积分方程 (3.7) 的基本性质的三个命题时，并不出现相应的 Fredholm 积分方程组 (3.11)。
