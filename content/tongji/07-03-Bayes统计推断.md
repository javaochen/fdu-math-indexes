---
chapter: 7
chapter_title: Bayes方法和统计决策理论
section: "7.3"
section_title: Bayes统计推断
pages: "295–304"
---

统计模型中参数的 Bayes 分析有两种方法：一种从后验分布出发考虑参数的统计推断问题，此时不考虑损失函数；另一种用统计决策的方法来考虑，需要损失函数。本节讨论前者，7.4 节讨论后者。

## 7.3.1 点估计 @296

## 1. Bayes 点估计方法 @296

有了后验分布后，可按经典方法（用后验分布代替通常的样本分布）求未知参数 $\theta$ 的点估计，如极大似然估计、后验中位数估计和后验期望估计等。

### 定义 7.3.1 @296

使后验密度 $\pi(\theta\mid x)$ 达到最大时 $\theta$ 的值称为后验分布的众数（mode），用后验分布的众数作为 $\theta$ 的估计称为后验众数估计，也称为广义极大似然（广义 MLE）估计，记为 $\hat\theta_{\mathrm{MD}}$；用后验分布的中位数（median）作为 $\theta$ 的估计，称为 $\theta$ 的后验中位数估计，记为 $\hat\theta_{\mathrm{ME}}$；用后验分布的期望（expectation）作为 $\theta$ 的估计称为后验期望估计（或后验均值估计），记为 $\hat\theta_E$。三个估计都称为 Bayes 估计，在不会引起混淆的情况下，上述三个估计皆用 $\hat\theta_B$ 来记。

### 注 7.3.1 @296

一般场合下这三种估计是不同的，但当后验密度为对称时，$\theta$ 的上述三种 Bayes 估计重合。使用时可根据需要选用其中的一种。一般来说，当先验分布为共轭先验时，求上述三种估计比较容易。

### 例 7.3.1 @296

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 是从正态总体 $N(\theta,\sigma^2)$ 中抽取的简单样本，其中 $\sigma^2$ 已知。取 $\theta$ 的先验为共轭先验分布 $N(\mu,\tau^2)$，求 $\theta$ 的 Bayes 估计。

后验分布为 $N(\mu_n(x),\eta_n^2)$，其中
$$
\mu_n(x)=\frac{\sigma^2/n}{\sigma^2/n+\tau^2}\mu+\frac{\tau^2}{\sigma^2/n+\tau^2}\bar x,
\qquad
\eta_n^2=\frac{\sigma^2\tau^2}{n\tau^2+\sigma^2}.
$$
由于后验分布对称，三种 Bayes 估计相同，故
$$
\hat\theta_B=\mu_n(x)=\frac{\sigma^2/n}{\sigma^2/n+\tau^2}\mu+\frac{\tau^2}{\sigma^2/n+\tau^2}\bar x.
$$
$\hat\theta_B$ 是 $\bar x$ 与 $\mu$ 的加权平均，是对样本信息和先验信息的综合。

### 例 7.3.2 @296

为估计产品不合格品率 $\theta$，从一批产品中随机抽取 $n$ 件检查，检查结果为 $X_1,\cdots,X_n$，其中 $X_i=1$ 表示抽出的第 $i$ 件不合格，$X_i=0$ 表示抽出的第 $i$ 件合格，不合格品数 $X=\sum_{i=1}^n X_i$。若取 $\theta$ 的先验分布为共轭先验 $\mathrm{Be}(a,b)$，求 $\theta$ 的后验众数估计和后验均值估计，并比较这两个估计。

$X\sim b(n,\theta)$，后验分布为 $\mathrm{Be}(x+a,n-x+b)$，即
$$
\pi(\theta\mid x)=\frac{\Gamma(n+a+b)}{\Gamma(x+a)\Gamma(n-x+b)}
\theta^{x+a-1}(1-\theta)^{n-x+b-1}.
$$
两个估计分别为
$$
\hat\theta_{\mathrm{MD}}=\frac{(x+a)-1}{(n-x+b)+(x+a)-2}
=\frac{x+a-1}{n+a+b-2},
\qquad
\hat\theta_E=\frac{x+a}{n+a+b}.
$$
特别当先验分布中取 $a=1,\ b=1$，即 $\pi(\theta)$ 为均匀分布 $U(0,1)$ 时，
$$
\hat\theta_{\mathrm{MD}}=\frac{x}{n},\qquad \hat\theta_E=\frac{x+1}{n+2}.
$$
此时后验众数估计就是经典统计学中 $\theta$ 的极大似然估计，而后验期望估计在 $x=0$ 或 $x=n$ 时不取 $0$ 或 $1$，可看作对极端值的修正，因而作为 $\theta$ 的估计常优于后验众数估计。

### 例 7.3.3 @297

设随机变量 $X\sim f(x\mid\theta)=e^{-(x-\theta)}I_{[\theta,\infty)}(x)$，此处 $-\infty<\theta<+\infty$ 为位置参数。取 $\theta$ 的先验分布为 Cauchy 分布，即先验密度 $\pi(\theta)=1/[\pi(1+\theta^2)]$，$-\infty<\theta<+\infty$，求 $\theta$ 的后验众数估计。

$\theta$ 的后验密度在 $\theta\le x$ 范围内的导数非负，故 $\pi(\theta\mid x)$ 单调增，在 $\theta=x$ 处达到最大，即
$$
\hat\theta_{\mathrm{MD}}=x
$$
是后验众数估计。本例中后验期望估计和后验中位数估计需通过数值计算得到，三种 Bayes 估计互不相同。

## 2. Bayes 点估计的精度——估计的误差 @298

经典方法中衡量一个估计量的优劣看其均方误差（MSE）大小，一个估计量均方误差越小越好。对 Bayes 估计 $\delta(x)$，衡量优劣用如下定义的后验均方误差（posterior mean square error, PMSE）。

### 定义 @298

设 $\theta$ 的后验分布为 $\pi(\theta\mid x)$，$\theta$ 的 Bayes 估计为 $\delta(x)$，称
$$
\operatorname{PMSE}(\delta(x))=E^{\theta\mid x}[(\theta-\delta(x))^2]
$$
为 $\delta(x)$ 的后验均方误差，用以度量估计量的精度，PMSE 越小越好。特别若 $\delta(x)=E(\theta\mid x)$，则 $\delta(x)$ 的 PMSE 即后验方差：
$$
\operatorname{PMSE}(\delta(x))=E^{\theta\mid x}[(\theta-\delta(x))^2]=D(\theta\mid x).
$$

### 命题 (后验均方误差的分解) @298

记 $\theta$ 的后验均值 $E(\theta\mid x)=\mu^\pi(x)$，后验方差 $V^\pi(x)$，则
$$
\begin{aligned}
\operatorname{PMSE}(\delta(x))
&=E^{\theta\mid x}[(\theta-\delta(x))^2]
=E^{\theta\mid x}[(\theta-\mu^\pi(x))+(\mu^\pi(x)-\delta(x))]^2\\
&=V^\pi(x)+(\mu^\pi(x)-\delta(x))^2\ge V^\pi(x),
\end{aligned}
$$
且等号成立的充要条件是 $\delta(x)=\mu^\pi(x)$。即后验期望估计使 PMSE 达到最小，是 PMSE 准则下的最优估计；这就是习惯上常取后验均值 $\mu^\pi(x)=E(\theta\mid x)$ 作为 $\theta$ 的 Bayes 估计的原因。

### 例 7.3.4 (续 7.3.1) @298

设 $X\sim N(\theta,\sigma^2)$，$\sigma^2$ 已知，$\theta$ 未知，取 $\theta$ 的先验分布为 $\pi(\theta)\sim N(\mu,\tau^2)$，用
$$
\hat\theta_E=\frac{\sigma^2\mu+\tau^2x}{\sigma^2+\tau^2}
$$
作为 $\theta$ 的估计，求估计量 $\hat\theta_E$ 的方差 $V^\pi(x)$，并将其与 $\theta$ 的经典估计 $\delta(x)=x$ 的 PMSE 进行比较。

后验分布为 $N(\mu(x),\eta^2)$，后验期望 $\mu(x)=\hat\theta_E$，后验方差
$$
V^\pi(x)=\eta^2=\frac{\sigma^2\tau^2}{\sigma^2+\tau^2},
$$
而 $\delta(x)=x$ 的 PMSE 为
$$
\operatorname{PMSE}(\delta(x))=V^\pi(x)+(\mu^\pi(x)-x)^2
=V^\pi(x)+\left(\frac{\sigma^2}{\sigma^2+\tau^2}\right)^2(\mu-x)^2\ge V^\pi(x).
$$
由此可见，Bayes 估计 $\hat\theta_E$ 比经典估计 $\delta(x)=x$ 的估计误差要小。

### 例 7.3.5 @299

设 $X\sim N(\theta,\sigma^2)$，其中 $\sigma^2$ 已知。取 $\theta$ 的先验分布为无信息先验，即 $\pi(\theta)\equiv1$，求 $\theta$ 的后验期望估计。

当 $n=1$ 时 $\theta$ 的后验分布是 $N(x,\sigma^2)$，$\theta$ 的后验期望估计是
$$
\mu^\pi(x)=E(\theta\mid x)=x,\qquad V^\pi(x)=\sigma^2.
$$
即无信息先验下得到的 Bayes 估计与经典方法所得的估计一致。

### 例 7.3.6 (续 7.3.2) @299

在例 7.3.2 中，$X\sim b(n,\theta)$，$\theta$ 的先验分布是 $\mathrm{Be}(a,b)$，求 $\theta$ 后验期望估计的后验方差。又当取 $\theta$ 的先验分布是均匀分布 $U(0,1)$ 时，求后验期望估计的后验方差。

后验分布是 $\mathrm{Be}(x+a,n-x+b)$，后验均值估计 $\hat\theta_E=(x+a)/(n+a+b)$，其后验方差为
$$
V^\pi(x)=\frac{(x+a)(n-x+b)}{(a+b+n)^2(a+b+n+1)}.
$$
当先验为 $U(0,1)$，即 $\mathrm{Be}(1,1)$ 时，后验分布是 $\mathrm{Be}(x+1,n-x+1)$，
$$
\hat\theta_E=\frac{x+1}{n+2},\qquad \hat\theta_{\mathrm{MD}}=\frac{x}{n},
$$
此时
$$
V^\pi(x)=\frac{(x+1)(n-x+1)}{(n+2)^2(n+3)},
$$
而 $\hat\theta_{\mathrm{MD}}$ 的后验均方误差为
$$
\operatorname{PMSE}(\hat\theta_{\mathrm{MD}})
=V^\pi(x)+(\hat\theta_{\mathrm{MD}}-\hat\theta_E)^2\ge V^\pi(x),
$$
即后验均值估计的精度比后验众数估计的精度高。

## *3. 多参数情形 @299

本目原书标星号，属选读内容。

若 $\boldsymbol\theta=(\theta_1,\cdots,\theta_p)'$ 是向量，$\boldsymbol\theta$ 的后验分布为 $\pi(\boldsymbol\theta\mid x)$，估计 $\boldsymbol\theta$ 的方法如下。

(1) 后验众数估计，即从后验分布出发用广义极大似然估计（后验众数估计）；

(2) 后验期望估计，$\boldsymbol\mu^\pi(x)=E(\boldsymbol\theta\mid x)=(\mu_1^\pi(x),\cdots,\mu_p^\pi(x))'$，估计量的精度用后验协方差阵（记为 $\operatorname{Cov}^\pi(x)$）来衡量：
$$
\operatorname{Cov}^\pi(x)=E^{\theta\mid x}[(\boldsymbol\theta-\boldsymbol\mu^\pi(x))(\boldsymbol\theta-\boldsymbol\mu^\pi(x))'].
$$

### 命题 (多参数后验协方差分解) @300

对 $\boldsymbol\theta$ 的任一估计 $\boldsymbol\delta(x)$，其后验协方差阵可分解为
$$
\operatorname{Cov}^\pi_{\boldsymbol\delta}(x)
=E^{\theta\mid x}[(\boldsymbol\theta-\boldsymbol\delta)(\boldsymbol\theta-\boldsymbol\delta)']
=\operatorname{Cov}^\pi(x)+(\boldsymbol\mu^\pi(x)-\boldsymbol\delta)(\boldsymbol\mu^\pi(x)-\boldsymbol\delta)',
$$
可见后验均值估计使后验协方差矩阵达到最小。

## 7.3.2 区间估计 @300

对于区间估计问题，Bayes 方法具有处理方便和含义清晰的优点，而经典方法寻求的置信区间常受到批评。

当 $\theta$ 的后验分布 $\pi(\theta\mid x)$ 获得后，若存在区间 $[a,b]$，使 $\theta$ 落在 $[a,b]$ 内的后验概率为 $1-\alpha$，即
$$
P(a\le\theta\le b\mid x)=1-\alpha,
$$
则称 $[a,b]$ 为 $\theta$ 的 Bayes 区间估计，又称为可信区间。这是对 $\theta$ 的后验分布为连续情形而言；若 $\theta$ 为离散型随机变量，对给定概率 $1-\alpha$，上述区间不一定存在，而要将左边概率适当放大一点，使 $P(a\le\theta\le b\mid x)\ge1-\alpha$，这样的区间也是 $\theta$ 的 Bayes 可信区间。

### 定义 7.3.2 (可信区间) @300

设参数 $\theta$ 的后验分布为 $\pi(\theta\mid x)$，对给定的样本 $x$ 和 $0<\alpha<1$（通常 $\alpha$ 取较小的数），若存在两个统计量 $\hat\theta_1=\hat\theta_1(x)$ 和 $\hat\theta_2=\hat\theta_2(x)$，使得
$$
P(\hat\theta_1\le\theta\le\hat\theta_2\mid x)\ge1-\alpha,
$$
则称 $[\hat\theta_1,\hat\theta_2]$ 为 $\theta$ 的可信水平为 $1-\alpha$ 的 Bayes 可信区间（Bayesian credible interval）。而满足
$$
P(\theta\ge\hat\theta_L\mid x)\ge1-\alpha
$$
的 $\hat\theta_L=\hat\theta_L(x)$ 称为 $\theta$ 的可信水平为 $1-\alpha$ 的可信下限；满足
$$
P(\theta\le\hat\theta_U\mid x)\ge1-\alpha
$$
的 $\hat\theta_U=\hat\theta_U(x)$ 称为 $\theta$ 的可信水平为 $1-\alpha$ 的可信上限。

### 注 (可信区间与置信区间的差别) @301

可信水平和可信区间与经典统计方法中的置信水平和置信区间是同类概念，但二者存在本质差别，主要表现在：

(1) 可信区间基于后验分布 $\pi(\theta\mid x)$，在给定 $x$ 和 $1-\alpha$ 后求得，可以直接写成 $P(a\le\theta\le b\mid x)=1-\alpha$，因而既可以说“$\theta$ 属于这个区间的概率为 $1-\alpha$”，也可以说“$\theta$ 落入这个区间的概率为 $1-\alpha$”。对置信区间则不能这样说：经典统计方法认为 $\theta$ 为常数，它要么在该区间之内，要么在其外，只能说“$100$ 次重复使用这个置信区间，大约有 $100(1-\alpha)$ 次能覆盖 $\theta$”，这种频率解释对仅使用该区间一次或两次的人来说没有意义。

(2) 经典统计方法寻求置信区间时要设法构造一个枢轴变量，要求它的表达式与 $\theta$ 有关而分布与 $\theta$ 无关，有时找这样的抽样分布相当困难；而寻求可信区间只需利用后验分布，不需要寻求另外的分布，与经典方法相比要简单得多。

### 例 7.3.7 @301

设 $\boldsymbol X=(X_1,\cdots,X_n)$ 是从正态总体 $N(\theta,\sigma^2)$ 中抽取的简单样本，其中 $\sigma^2$ 已知。$\theta$ 的先验分布是 $N(\mu,\tau^2)$，其中 $\mu,\ \tau^2$ 已知，求 $\theta$ 的可信水平 $1-\alpha$ 的可信区间。

$\theta$ 的后验分布是 $N(\mu_n(x),\eta_n^2)$，故
$$
P\big(\mu_n(x)-\eta_nu_{\alpha/2}\le\theta\le\mu_n(x)+\eta_nu_{\alpha/2}\mid x\big)=1-\alpha,
$$
其中 $u_{\alpha/2}$ 为 $N(0,1)$ 的上侧 $\alpha/2$ 分位数。因此
$$
[\mu_n(x)-\eta_nu_{\alpha/2},\ \mu_n(x)+\eta_nu_{\alpha/2}]
$$
就是 $\theta$ 的可信水平 $1-\alpha$ 的可信区间。

书中以儿童智商测验为例（$n=1$，$X\sim N(\theta,100)$，先验 $N(100,225)$，$x=115$）算得后验分布 $N(110.38,8.32^2)$，可信系数 $0.95$ 的可信区间为 $[94.07,126.69]$；而不用先验信息的经典置信区间为 $[95.4,134.6]$。两个区间不同，可信区间长度短一些，这是由于利用了先验信息；但经典方法不能对区间作“$\theta$ 落入其中”的概率陈述。

## 7.3.3 假设检验 @302

## 1. 假设检验的一般方法 @302

设检验问题如式 (5.1.1) 所述，即
$$
H_0:\theta\in\Theta_0\leftrightarrow H_1:\theta\in\Theta_1.
$$
经典假设检验方法要通过犯第 I、II 型错误的概率大小来评价检验优劣。Bayes 方法处理假设检验问题是直截了当的：在求得 $\theta$ 的后验分布 $\pi(\theta\mid x)$ 后，计算 $\Theta_0$ 和 $\Theta_1$ 的后验概率
$$
\alpha_0=P(\theta\in\Theta_0\mid x),\qquad \alpha_1=P(\theta\in\Theta_1\mid x).
$$
$\alpha_0$ 和 $\alpha_1$ 是综合样本信息和先验信息得出的两个假设实际发生的概率。

### 构造 (两假设的 Bayes 检验法则) @302

比较 $\alpha_0$ 和 $\alpha_1$ 的大小决定接受 $H_0$ 还是 $H_1$，检验法则为
$$
\text{当}\ \frac{\alpha_0}{\alpha_1}>1\ \text{时接受}\ H_0,\ \text{否则拒绝}\ H_0.
\tag{7.3.1}
$$
与频率方法相比，它无需选择检验统计量、确定抽样分布，无需给出显著性水平、确定否定域，而且容易推广到多重假设检验情形。

### 例 7.3.8 @302

设随机变量 $X$ 是从二项分布 $b(n,\theta)$ 中抽取的一个样本，取 $\theta$ 的先验分布为均匀分布 $U(0,1)$，求下列检验问题：
$$
H_0:\theta\le1/2\leftrightarrow H_1:\theta>1/2.
$$

后验分布为 $\mathrm{Be}(x+1,n-x+1)$，故
$$
\alpha_0=P(\Theta_0\mid x)
=\frac{\Gamma(n+2)}{\Gamma(x+1)\Gamma(n-x+1)}\int_0^{1/2}\theta^x(1-\theta)^{n-x}\,d\theta.
$$
取 $n=5$ 时算得各 $x$ 下的后验概率及后验机会比 $\alpha_0/\alpha_1$，结论是：当 $x=0,1,2$ 时接受 $H_0$，当 $x=3,4,5$ 时拒绝 $H_0$。

### 例 7.3.9 @303

考虑对一个儿童作智力测验的情形。设测验结果 $X\sim N(\theta,100)$，其中 $\theta$ 为这个孩子测验中的智商 IQ 真值，$\theta$ 的先验分布为 $N(100,225)$。该儿童测验得分 $x=115$，求下列检验问题：
$$
H_0:\theta\le100\leftrightarrow H_1:\theta>100.
$$

$\theta$ 的后验分布为 $N(110.38,8.32^2)$，查标准正态分布表得 $\alpha_0=P(\theta\le100\mid x)=0.106$，$\alpha_1=P(\theta>100\mid x)=0.894$，后验机会比 $\alpha_0/\alpha_1=1/8.44$。这一比值远小于 $1$，故否定 $H_0$。

## 2. 多重假设检验 @303

按 Bayes 分析的观点，多重假设检验并不比两个假设检验更困难，即直接计算每一个假设的后验概率，并比较其大小。设检验问题是
$$
H_i:\theta\in\Theta_i,\quad i=1,\cdots,k,
$$
其中 $\Theta_1\cup\Theta_2\cup\cdots\cup\Theta_k=\Theta$，$\Theta_i\ (i=1,\cdots,k)$ 是 $\Theta$ 的非空真子集，且两两不相交。

### 构造 (多重假设检验的 Bayes 法则) @303

在求得 $\theta$ 的后验分布 $\pi(\theta\mid x)$ 后，计算 $\Theta_i$ 的后验概率
$$
\alpha_i=P(\Theta_i\mid x),\quad i=1,\cdots,k,
$$
取其最大者，则认为相应的假设成立。

### 例 7.3.10 (续 7.3.9) @303

考虑对儿童作智力测验的情形，求下列多重检验问题：
$$
H_1:\theta\le90,\qquad H_2:90<\theta<110,\qquad H_3:\theta\ge110.
$$

由于后验分布 $\pi(\theta\mid x)$ 是 $N(110.38,8.32^2)$，查标准正态分布表得
$$
P(\theta\le90\mid x=115)=0.007,\quad
P(90<\theta<110\mid x=115)=0.473,\quad
P(\theta\ge110\mid x=115)=0.520.
$$
由于 $\Theta_3=\{\theta:\theta\ge110\}$ 的后验概率最大，故接受 $H_3$。

## *7.3.4 预测推断 @304

本节原书标星号，属选读内容。

一般预测问题的典型情况是：若 $X\sim f(x\mid\theta)$，$\boldsymbol X=(X_1,\cdots,X_n)$ 为从总体 $X$ 中抽取的历史样本，对具有密度为 $g(z\mid\theta)$ 的随机变量 $Z$ 未来观察值作出预测。通常假定 $Z$ 和 $X$ 不相关，$f$ 和 $g$ 分别为密度函数。Bayes 预测的想法是：由 $\pi(\theta\mid x)$ 为 $\theta$ 的后验分布，$g(z\mid\theta)\pi(\theta\mid x)$ 为给定 $X=x$ 的条件下 $(Z,\theta)$ 的联合分布，把它对 $\theta$ 积分得到给定 $X=x$ 时 $Z$ 的边缘分布密度作为预测密度。

### 定义 7.3.3 @304

设 $\theta$ 的后验密度是 $\pi(\theta\mid x)$。给定 $x$ 后，随机变量 $Z$ 的后验预测密度（posterior predictive density）定义为
$$
p(z\mid x)=\int_\Theta g(z\mid\theta)\pi(\theta\mid x)\,d\theta.
\tag{7.3.2}
$$

### 例 7.3.11 @304

一赌徒在过去 $10$ 次赌博中赢了 $3$ 次，现要对未来 $5$ 次赌博中他赢的次数 $Z$ 作出预测。问题的一般提法是：在 $n$ 次独立的 Bernoulli 试验中成功了 $X$ 次，现要对未来的 $k$ 次相互独立的 Bernoulli 试验中成功次数作预测。

取 $\theta$ 的先验分布为共轭先验 $\mathrm{Be}(a,b)$，则后验密度为
$$
\pi(\theta\mid x)=\frac{\Gamma(n+a+b)}{\Gamma(x+a)\Gamma(n-x+b)}
\theta^{x+a-1}(1-\theta)^{n-x+b-1}.
$$
设 $Z$ 表示未来 $k$ 次相互独立的 Bernoulli 试验中成功的次数，其概率函数为
$$
g(z\mid\theta)={k\choose z}\theta^z(1-\theta)^{k-z},\qquad z=0,1,\cdots,k.
$$
于是给定 $X=x$ 时 $Z$ 的后验预测密度为
$$
p(z\mid x)=c\int_0^1\theta^{z+x+a-1}(1-\theta)^{k-z+n-x+b-1}\,d\theta
=c\,\frac{\Gamma(z+x+a)\Gamma(k-z+n-x+b)}{\Gamma(k+n+a+b)},
$$
其中
$$
c={k\choose z}\frac{\Gamma(a+b+n)}{\Gamma(x+a)\Gamma(n-x+b)}.
$$
在本例中 $n=10,\ x=3,\ k=5$，取 $a=b=1$（即先验为 $\mathrm{Be}(1,1)=U(0,1)$），算得 $Z$ 的后验预测概率集中在 $Z=0,1,2,3$ 之间，$[0,3]$ 是 $Z$ 的 $92\%$ 预测区间，且分布的众数在 $z=1$ 处。
