---
chapter: 3
chapter_title: 线性模型
section: "3.2"
section_title: Logistic回归
pages: "62–65"
---

Logistic 回归（Logistic Regression，LR）是一种常用的处理二分类问题的线性模型。与符号函数只能输出类别不同，它进一步把线性打分映射为条件概率。为解决连续的线性函数不适合分类的问题，引入非线性函数 $g:\mathbb{R}\to(0,1)$ 来预测类别标签的条件概率 $p(y=1|\boldsymbol{x})$。本节采用 $y\in\{0,1\}$ 以符合 Logistic 回归的描述习惯。

### 构造 (Logistic 回归的概率输出) @63

概率输出写成

$$
p(y=1|\boldsymbol{x})=g(f(\boldsymbol{x};\boldsymbol{w})),
\tag{3.14}
$$

其中 $g(\cdot)$ 通常称为激活函数（Activation Function），其作用是把线性函数的值域从实数区间“挤压”到 $(0,1)$ 之间以表示概率；在统计文献中其逆函数 $g^{-1}(\cdot)$ 也称为联系函数（Link Function）。Logistic 回归使用 Logistic 函数作为激活函数。为简化记号，把偏置并入增广特征向量，令 $\boldsymbol{x}=[x_1,\cdots,x_D,1]^{\mathsf T}$、$\boldsymbol{w}=[w_1,\cdots,w_D,b]^{\mathsf T}$，则 $\boldsymbol{w}^{\mathsf T}\boldsymbol{x}$ 即原来的 $\boldsymbol{w}^{\mathsf T}\boldsymbol{x}+b$，样本标签为 1 的条件概率为

$$
p(y=1|\boldsymbol{x})=\sigma(\boldsymbol{w}^{\mathsf T}\boldsymbol{x})\triangleq\frac{1}{1+\exp(-\boldsymbol{w}^{\mathsf T}\boldsymbol{x})}.
\tag{3.16}
$$

### 注 (Logistic 回归仍是线性分类模型) @63

虽然输出概率经过了非线性映射，但 $p(y=1|\boldsymbol{x})>0.5$ 当且仅当 $\boldsymbol{w}^{\mathsf T}\boldsymbol{x}>0$，模型的决策边界仍由线性方程 $\boldsymbol{w}^{\mathsf T}\boldsymbol{x}=0$ 决定，因此它依然属于线性分类模型。图 3.4 对比了用线性回归与 Logistic 回归处理一维二分类数据的效果。

### 构造 (对数几率解释) @63

将 (3.16) 变形得

$$
\boldsymbol{w}^{\mathsf T}\boldsymbol{x}=\log\frac{p(y=1|\boldsymbol{x})}{1-p(y=1|\boldsymbol{x})}
\tag{3.17}
$$

$$
=\log\frac{p(y=1|\boldsymbol{x})}{p(y=0|\boldsymbol{x})},
\tag{3.18}
$$

其中 $\frac{p(y=1|\boldsymbol{x})}{p(y=0|\boldsymbol{x})}$ 为样本属于正例和负例的条件概率比值，称为几率（Odds），其对数称为对数几率（Log Odds），也称 Logit。等号左边是线性函数，因此 Logistic 回归可看作预测值为“标签的对数几率”的线性回归模型，故也称对数几率回归（Logit Regression），简称对率回归。

## 3.2.1 参数学习 @63

### 注 (交叉熵风险函数) @64

用模型对每个样本预测标签为 1 的条件概率，记为 $\hat y^{(n)}=\sigma(\boldsymbol{w}^{\mathsf T}\boldsymbol{x}^{(n)})$；把所有增广样本写成 $\boldsymbol{X}=[\boldsymbol{x}^{(1)},\cdots,\boldsymbol{x}^{(N)}]\in\mathbb{R}^{(D+1)\times N}$，则 $\hat{\boldsymbol{y}}=\sigma(\boldsymbol{X}^{\mathsf T}\boldsymbol{w})\in\mathbb{R}^N$（$\sigma(\cdot)$ 逐元素作用）。因 $y^{(n)}\in\{0,1\}$，目标分布为 $q^{(n)}(c)=I(c=y^{(n)})$。采用交叉熵损失，风险函数为

$$
\mathcal{R}(\boldsymbol{w})=-\frac{1}{N}\sum_{n=1}^{N}\left(y^{(n)}\log\hat y^{(n)}+(1-y^{(n)})\log(1-\hat y^{(n)})\right)
\tag{3.25}
$$

$$
=-\frac{1}{N}\left(\boldsymbol{y}^{\mathsf T}\log\hat{\boldsymbol{y}}+(1_N-\boldsymbol{y})^{\mathsf T}\log(1_N-\hat{\boldsymbol{y}})\right),
\tag{3.26}
$$

其中 $\log(\cdot)$ 逐元素作用；为简单起见忽略了正则化项。

### 构造 (梯度与矩阵形式) @65

利用 Logistic 函数的导数性质 $\sigma'(z)=\sigma(z)(1-\sigma(z))$ 并对 $\boldsymbol{w}$ 应用链式法则，可得

$$
\frac{\partial\mathcal{R}(\boldsymbol{w})}{\partial\boldsymbol{w}}=-\frac{1}{N}\sum_{n=1}^{N}\left(y^{(n)}(1-\hat y^{(n)})\boldsymbol{x}^{(n)}-(1-y^{(n)})\hat y^{(n)}\boldsymbol{x}^{(n)}\right)=-\frac{1}{N}\sum_{n=1}^{N}\boldsymbol{x}^{(n)}(y^{(n)}-\hat y^{(n)}),
\tag{3.29}
$$

其矩阵形式为 $\frac{\partial\mathcal{R}(\boldsymbol{w})}{\partial\boldsymbol{w}}=-\frac{1}{N}\boldsymbol{X}(\boldsymbol{y}-\hat{\boldsymbol{y}})$（式 3.30）。若令 $z=\boldsymbol{w}^{\mathsf T}\boldsymbol{x}$，则 $\frac{\partial\hat y}{\partial z}=\hat y(1-\hat y)$。

### 算法 (Logistic 回归的梯度下降训练) @65

初始化 $\boldsymbol{w}_0\leftarrow\boldsymbol{0}$，然后迭代更新参数：

$$
\boldsymbol{w}_{t+1}\leftarrow\boldsymbol{w}_t+\alpha\frac{1}{N}\boldsymbol{X}(\boldsymbol{y}-\hat{\boldsymbol{y}}_{\boldsymbol{w}_t}),
\tag{3.31}
$$

其中 $\alpha$ 是学习率，$\hat{\boldsymbol{y}}_{\boldsymbol{w}_t}=\sigma(\boldsymbol{X}^{\mathsf T}\boldsymbol{w}_t)$ 是参数为 $\boldsymbol{w}_t$ 时模型在所有样本上的输出。

### 注 (凸性与可用优化方法) @65

从 (3.25) 可知风险函数 $\mathcal{R}(\boldsymbol{w})$ 是关于 $\boldsymbol{w}$ 的连续可微凸函数，加入 $L_2$ 等凸正则化项后仍保持凸性。因此除梯度下降法外，Logistic 回归还可以用牛顿法等高阶优化方法求解。
