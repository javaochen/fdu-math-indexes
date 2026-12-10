---
chapter: 3
chapter_title: 线性模型
section: "3.3"
section_title: Softmax回归
pages: "65–69"
---

Softmax 回归（Softmax Regression）也称多项（Multinomial）或多类（Multi-Class）Logistic 回归，是 Logistic 回归在多分类问题上的推广，也可看作一种条件最大熵模型。

### 构造 (Softmax 回归的条件概率) @65

设类别标签 $y\in\{1,\cdots,C\}$。为简化记号把偏置并入增广特征向量，模型输出为

$$\hat{\boldsymbol{y}}=\operatorname{softmax}(\boldsymbol{W}^{\mathsf T}\boldsymbol{x})=\frac{\exp(\boldsymbol{W}^{\mathsf T}\boldsymbol{x})}{\boldsymbol{1}_C^{\mathsf T}\exp(\boldsymbol{W}^{\mathsf T}\boldsymbol{x})},\tag{3.32}$$

其中 $\boldsymbol{W}=[\boldsymbol{w}_1,\cdots,\boldsymbol{w}_C]\in\mathbb{R}^{(D+1)\times C}$ 由各类增广权重向量组成，$\boldsymbol{1}_C$ 为 $C$ 维全 $1$ 向量，$\hat{\boldsymbol{y}}\in\mathbb{R}^C$ 为各类预测条件概率。样本属于类别 $c$ 的概率为

$$p(y=c\mid\boldsymbol{x})=[\hat{\boldsymbol{y}}]_c=\frac{\exp(\boldsymbol{w}_c^{\mathsf T}\boldsymbol{x})}{\sum_{c'=1}^{C}\exp(\boldsymbol{w}_{c'}^{\mathsf T}\boldsymbol{x})}.\tag{3.33}$$

### 注 (Softmax 函数的性质) @66

Softmax 把 $\boldsymbol{z}\in\mathbb{R}^C$ 映射为概率分布：每个分量 $[\operatorname{softmax}(\boldsymbol{z})]_c=\frac{\exp(z_c)}{\sum_{c'}\exp(z_{c'})}$ 为正，且所有分量之和为 $1$。输入分量 $z_c$ 称 logit，是归一化前的类别得分；指数函数放大各分量差异，使最大值对应的概率最大。$C=2$ 时取两个 logit 之差即可写成 Logistic 函数。

### 注 (Softmax 的数值稳定计算) @66

实际计算中为防止指数溢出，通常先减去 $\boldsymbol{z}$ 的最大值：

$$\operatorname{softmax}(\boldsymbol{z})_c=\frac{\exp(z_c-\max_j z_j)}{\sum_{c'}\exp(z_{c'}-\max_j z_j)}.$$

该变换不改变 Softmax 的输出。

### 构造 (决策函数与决策边界) @66

Softmax 回归的决策函数为

$$\hat{y}=\arg\max_{c=1}^{C}p(y=c\mid\boldsymbol{x})\tag{3.34}$$

$$=\arg\max_{c=1}^{C}\boldsymbol{w}_c^{\mathsf T}\boldsymbol{x}.\tag{3.35}$$

在二维特征空间的三分类中，每个区域 $\omega_c$ 对应类别 $c$ 的概率最大；相邻类别的决策边界由两类得分相等决定，即 $\boldsymbol{w}_i^{\mathsf T}\boldsymbol{x}=\boldsymbol{w}_j^{\mathsf T}\boldsymbol{x}$。

### 注 (与 Logistic 回归的关系) @66

当 $C=2$ 时，把类别编号记为 $0,1$，由 (3.33) 得

$$p(y=1\mid\boldsymbol{x})=\frac{\exp(\boldsymbol{w}_1^{\mathsf T}\boldsymbol{x})}{\exp(\boldsymbol{w}_0^{\mathsf T}\boldsymbol{x})+\exp(\boldsymbol{w}_1^{\mathsf T}\boldsymbol{x})}=\sigma\left((\boldsymbol{w}_1-\boldsymbol{w}_0)^{\mathsf T}\boldsymbol{x}\right).\tag{3.36}$$

与 (3.16) 对比可知，二分类 Softmax 回归等价于权重为 $\boldsymbol{w}=\boldsymbol{w}_1-\boldsymbol{w}_0$ 的 Logistic 回归。

### 注 (参数冗余) @66

只有类别权重之差影响预测：若对所有权重向量同时减去同一向量 $\boldsymbol{v}$，模型输出不变。真正决定预测类别的是类别间的打分差，而非各权重向量的绝对位置。实践中可固定一个参考类、施加零和约束或使用正则化来选定参数表示。

## 3.3.1 参数学习 @67

### 定义 (one-hot 标签) @67

用 $C$ 维 one-hot 向量 $\boldsymbol{y}\in\{0,1\}^C$ 表示类别标签：

$$\boldsymbol{y}=[I(1=c),I(2=c),\cdots,I(C=c)]^{\mathsf T},\tag{3.37}$$

其中 $I(\cdot)$ 为指示函数。把所有样本和标签写成矩阵：

$$\boldsymbol{X}=[\boldsymbol{x}^{(1)},\cdots,\boldsymbol{x}^{(N)}]\in\mathbb{R}^{(D+1)\times N},\tag{3.38}$$

$$\boldsymbol{Y}=[\boldsymbol{y}^{(1)},\cdots,\boldsymbol{y}^{(N)}]\in\{0,1\}^{C\times N}.\tag{3.39}$$

### 构造 (交叉熵风险函数) @67

所有样本的预测概率为

$$\hat{\boldsymbol{Y}}=\operatorname{softmax}(\boldsymbol{W}^{\mathsf T}\boldsymbol{X})\in\mathbb{R}^{C\times N},\tag{3.40}$$

其中 softmax 按列作用。采用交叉熵损失，风险函数为

$$\mathcal{R}(\boldsymbol{W})=-\frac{1}{N}\sum_{n=1}^{N}\sum_{c=1}^{C}[\boldsymbol{y}^{(n)}]_c\log[\hat{\boldsymbol{y}}^{(n)}]_c\tag{3.41}$$

$$=-\frac{1}{N}\sum_{n=1}^{N}(\boldsymbol{y}^{(n)})^{\mathsf T}\log\hat{\boldsymbol{y}}^{(n)},\tag{3.42}$$

矩阵形式为

$$\mathcal{R}(\boldsymbol{W})=-\frac{1}{N}\operatorname{tr}\left(\boldsymbol{Y}^{\mathsf T}\log\hat{\boldsymbol{Y}}\right),\tag{3.43}$$

其中 $\log(\cdot)$ 逐元素作用；为简单起见忽略正则化项。

### 构造 (风险函数的参数矩阵梯度) @68

记 $\hat{\boldsymbol{y}}^{(n)}=\operatorname{softmax}(\boldsymbol{W}^{\mathsf T}\boldsymbol{x}^{(n)})$。利用 $\frac{\partial\boldsymbol{y}}{\partial\boldsymbol{z}}=\operatorname{diag}(\boldsymbol{y})-\boldsymbol{y}\boldsymbol{y}^{\mathsf T}$（$\boldsymbol{y}=\operatorname{softmax}(\boldsymbol{z})$）并按链式法则求导，可得

$$\frac{\partial\mathcal{R}(\boldsymbol{W})}{\partial\boldsymbol{W}}=-\frac{1}{N}\sum_{n=1}^{N}\boldsymbol{x}^{(n)}\left(\boldsymbol{y}^{(n)}-\hat{\boldsymbol{y}}^{(n)}\right)^{\mathsf T}.\tag{3.44}$$

按样本矩阵记号，等价于

$$\frac{\partial\mathcal{R}(\boldsymbol{W})}{\partial\boldsymbol{W}}=-\frac{1}{N}\boldsymbol{X}\left(\boldsymbol{Y}-\hat{\boldsymbol{Y}}\right)^{\mathsf T}.\tag{3.45}$$

### 构造 (单个类别权重的梯度) @68

记 $\mathbb{M}_c(\boldsymbol{x})$ 为第 $c$ 列为 $\boldsymbol{x}$、其余为 $0$ 的矩阵，则

$$\frac{\partial\mathcal{L}^{(n)}(\boldsymbol{W})}{\partial\boldsymbol{w}_c}=-\boldsymbol{x}^{(n)}\left[\boldsymbol{y}^{(n)}-\hat{\boldsymbol{y}}^{(n)}\right]_c.\tag{3.55}$$

其非向量形式为

$$\frac{\partial\mathcal{L}^{(n)}(\boldsymbol{W})}{\partial\boldsymbol{w}_c}=-\boldsymbol{x}^{(n)}\left(I(y^{(n)}=c)-[\hat{\boldsymbol{y}}^{(n)}]_c\right),\tag{3.56}$$

其中 $I(\cdot)$ 为指示函数。

### 算法 (Softmax 回归的梯度下降训练) @69

初始化 $\boldsymbol{W}_0\leftarrow\boldsymbol{0}$，然后迭代更新：

$$\boldsymbol{W}_{t+1}\leftarrow\boldsymbol{W}_t+\alpha\frac{1}{N}\boldsymbol{X}\left(\boldsymbol{Y}-\hat{\boldsymbol{Y}}_{\boldsymbol{W}_t}\right)^{\mathsf T},\tag{3.58}$$

其中 $\alpha$ 为学习率，$\hat{\boldsymbol{Y}}_{\boldsymbol{W}_t}$ 是参数为 $\boldsymbol{W}_t$ 时模型在所有样本上的输出。
