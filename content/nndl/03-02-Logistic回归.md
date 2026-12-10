---
chapter: 3
chapter_title: 线性模型
section: "3.2"
section_title: Logistic回归
pages: "62–65"
---

Logistic 回归（Logistic Regression，LR）是处理二分类问题的线性模型。与符号函数只输出类别不同，它把线性打分映射为条件概率。本节采用 $y\in\{0,1\}$ 以符合 Logistic 回归的描述习惯。

### 构造 (Logistic 回归) @63

引入非线性函数 $g:\mathbb{R}\to(0,1)$ 预测类别标签的条件概率：

$$p(y=1\mid\boldsymbol{x})=g(f(\boldsymbol{x};\boldsymbol{w})),\tag{3.14}$$

其中 $g(\cdot)$ 称为激活函数（Activation Function），把线性函数的值域从实数“挤压”到 $(0,1)$ 以表示概率；统计文献中其逆函数 $g^{-1}(\cdot)$ 称为联系函数（Link Function）。

### 构造 (Logistic 函数与增广向量) @63

为简化记号，把偏置并入增广特征向量：

$$\boldsymbol{x}=[x_1,\cdots,x_D,1]^{\mathsf T},\qquad\boldsymbol{w}=[w_1,\cdots,w_D,b]^{\mathsf T},\tag{3.15}$$

于是 $\boldsymbol{w}^{\mathsf T}\boldsymbol{x}$ 即原来的 $\boldsymbol{w}^{\mathsf T}\boldsymbol{x}+b$。Logistic 回归用 Logistic 函数作激活函数，样本标签为 $1$ 的条件概率为

$$p(y=1\mid\boldsymbol{x})=\sigma(\boldsymbol{w}^{\mathsf T}\boldsymbol{x})\triangleq\frac{1}{1+\exp(-\boldsymbol{w}^{\mathsf T}\boldsymbol{x})}.\tag{3.16}$$

### 注 (Logistic 回归仍是线性分类模型) @63

虽然输出概率经过非线性映射，但 $p(y=1\mid\boldsymbol{x})>0.5$ 当且仅当 $\boldsymbol{w}^{\mathsf T}\boldsymbol{x}>0$，决策边界仍由线性方程 $\boldsymbol{w}^{\mathsf T}\boldsymbol{x}=0$ 决定，因此它仍是线性分类模型。图 3.4 对比了线性回归与 Logistic 回归处理一维二分类数据的效果。

### 构造 (对数几率解释) @63

将 (3.16) 变形得

$$\boldsymbol{w}^{\mathsf T}\boldsymbol{x}=\log\frac{p(y=1\mid\boldsymbol{x})}{1-p(y=1\mid\boldsymbol{x})}\tag{3.17}$$

$$=\log\frac{p(y=1\mid\boldsymbol{x})}{p(y=0\mid\boldsymbol{x})},\tag{3.18}$$

其中 $\frac{p(y=1\mid\boldsymbol{x})}{p(y=0\mid\boldsymbol{x})}$ 为正例与负例的条件概率比值，称为几率（Odds），其对数称为对数几率（Log Odds，也称 Logit）。等号左边是线性函数，故 Logistic 回归可看作预测“标签对数几率”的线性回归，也称对数几率回归（Logit Regression），简称对率回归。

## 3.2.1 参数学习 @63

### 构造 (交叉熵风险函数) @64

用模型对每个样本预测标签为 $1$ 的条件概率，记为 $\hat y^{(n)}$：

$$\hat y^{(n)}=\sigma(\boldsymbol{w}^{\mathsf T}\boldsymbol{x}^{(n)}),\qquad 1\le n\le N.\tag{3.19}$$

把所有增广样本写成

$$\boldsymbol{X}=[\boldsymbol{x}^{(1)},\cdots,\boldsymbol{x}^{(N)}]\in\mathbb{R}^{(D+1)\times N},\tag{3.20}$$

并将所有标签与预测组成列向量

$$\boldsymbol{y}=[y^{(1)},\cdots,y^{(N)}]^{\mathsf T},\qquad\hat{\boldsymbol{y}}=[\hat y^{(1)},\cdots,\hat y^{(N)}]^{\mathsf T}=\sigma(\boldsymbol{X}^{\mathsf T}\boldsymbol{w})\in\mathbb{R}^N,\tag{3.21}$$

其中 $\sigma(\cdot)$ 逐元素作用。因 $y^{(n)}\in\{0,1\}$，目标分布为 $q^{(n)}(c)=I(c=y^{(n)})$，即

$$q^{(n)}(1)=y^{(n)},\tag{3.22}$$

$$q^{(n)}(0)=1-y^{(n)}.\tag{3.23}$$

采用交叉熵损失，风险函数为

$$\mathcal{R}(\boldsymbol{w})=-\frac{1}{N}\sum_{n=1}^{N}\left(q^{(n)}(1)\log\hat y^{(n)}+q^{(n)}(0)\log(1-\hat y^{(n)})\right)\tag{3.24}$$

$$=-\frac{1}{N}\sum_{n=1}^{N}\left(y^{(n)}\log\hat y^{(n)}+(1-y^{(n)})\log(1-\hat y^{(n)})\right),\tag{3.25}$$

矩阵形式为

$$\mathcal{R}(\boldsymbol{w})=-\frac{1}{N}\left(\boldsymbol{y}^{\mathsf T}\log\hat{\boldsymbol{y}}+(1_N-\boldsymbol{y})^{\mathsf T}\log(1_N-\hat{\boldsymbol{y}})\right),\tag{3.26}$$

其中 $\log(\cdot)$ 逐元素作用。为简单起见忽略正则化项。

### 构造 (风险函数的参数梯度) @65

利用 Logistic 函数的导数性质 $\sigma'(z)=\sigma(z)(1-\sigma(z))$，对风险函数应用链式法则：

$$\frac{\partial\mathcal{R}(\boldsymbol{w})}{\partial\boldsymbol{w}}=-\frac{1}{N}\sum_{n=1}^{N}\left(\frac{y^{(n)}\hat y^{(n)}(1-\hat y^{(n)})}{\hat y^{(n)}}\boldsymbol{x}^{(n)}-\frac{(1-y^{(n)})\hat y^{(n)}(1-\hat y^{(n)})}{1-\hat y^{(n)}}\boldsymbol{x}^{(n)}\right)\tag{3.27}$$

$$=-\frac{1}{N}\sum_{n=1}^{N}\left(y^{(n)}(1-\hat y^{(n)})\boldsymbol{x}^{(n)}-(1-y^{(n)})\hat y^{(n)}\boldsymbol{x}^{(n)}\right)\tag{3.28}$$

$$=-\frac{1}{N}\sum_{n=1}^{N}\boldsymbol{x}^{(n)}(y^{(n)}-\hat y^{(n)}).\tag{3.29}$$

矩阵形式为

$$\frac{\partial\mathcal{R}(\boldsymbol{w})}{\partial\boldsymbol{w}}=-\frac{1}{N}\boldsymbol{X}(\boldsymbol{y}-\hat{\boldsymbol{y}}).\tag{3.30}$$

若令 $z=\boldsymbol{w}^{\mathsf T}\boldsymbol{x}$，则 $\frac{\partial\hat y}{\partial z}=\hat y(1-\hat y)$。

### 算法 (Logistic 回归的梯度下降训练) @65

初始化 $\boldsymbol{w}_0\leftarrow\boldsymbol{0}$，然后迭代更新：

$$\boldsymbol{w}_{t+1}\leftarrow\boldsymbol{w}_t+\alpha\frac{1}{N}\boldsymbol{X}(\boldsymbol{y}-\hat{\boldsymbol{y}}_{\boldsymbol{w}_t}),\tag{3.31}$$

其中 $\alpha$ 为学习率，$\hat{\boldsymbol{y}}_{\boldsymbol{w}_t}=\sigma(\boldsymbol{X}^{\mathsf T}\boldsymbol{w}_t)$ 是参数为 $\boldsymbol{w}_t$ 时模型在所有样本上的输出。

### 注 (凸性与可用的优化方法) @65

由 (3.25) 可知，风险函数 $\mathcal{R}(\boldsymbol{w})$ 是关于 $\boldsymbol{w}$ 的连续可微凸函数，加入 $L_2$ 等凸正则化项后仍保持凸性。因此除梯度下降外，Logistic 回归还可以用牛顿法等高阶优化方法求解。
