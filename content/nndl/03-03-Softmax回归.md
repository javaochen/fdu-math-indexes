---
chapter: 3
chapter_title: 线性模型
section: "3.3"
section_title: Softmax回归
pages: "65–69"
---

Softmax 回归（Softmax Regression）也称为多项（Multinomial）或多类（Multi-Class）的 Logistic 回归，是 Logistic 回归在多分类问题上的推广，也可以看作一种条件最大熵模型。对于多类问题，类别标签 $y\in\{1,2,\cdots,C\}$，给定样本 $\boldsymbol{x}$，模型预测其属于各个类别的条件概率。

### 构造 (Softmax 回归的条件概率) @65

为简化记号把偏置项并入增广特征向量，则

$$
\hat{\boldsymbol{y}}=\operatorname{softmax}(\boldsymbol{W}^{\mathsf T}\boldsymbol{x})=\frac{\exp(\boldsymbol{W}^{\mathsf T}\boldsymbol{x})}{\boldsymbol{1}_C^{\mathsf T}\exp(\boldsymbol{W}^{\mathsf T}\boldsymbol{x})},
\tag{3.32}
$$

其中 $\boldsymbol{W}=[\boldsymbol{w}_1,\cdots,\boldsymbol{w}_C]\in\mathbb{R}^{(D+1)\times C}$ 是由 $C$ 个类的增广权重向量组成的矩阵，$\boldsymbol{1}_C$ 为 $C$ 维全 1 向量，$\hat{\boldsymbol{y}}\in\mathbb{R}^C$ 为所有类别预测条件概率组成的向量。样本 $\boldsymbol{x}$ 属于类别 $c$ 的条件概率为

$$
p(y=c|\boldsymbol{x})=[\hat{\boldsymbol{y}}]_c=\frac{\exp(\boldsymbol{w}_c^{\mathsf T}\boldsymbol{x})}{\sum_{c'=1}^{C}\exp(\boldsymbol{w}_{c'}^{\mathsf T}\boldsymbol{x})}.
\tag{3.33}
$$

### 注 (Softmax 函数的性质) @66

Softmax 将 $\boldsymbol{z}\in\mathbb{R}^C$ 映射为概率分布：每个输出分量 $[\operatorname{softmax}(\boldsymbol{z})]_c=\frac{\exp(z_c)}{\sum_{c'=1}^{C}\exp(z_{c'})}$ 都为正数，且所有分量之和为 1。输入分量 $z_c$ 通常称为 logit，表示归一化前的类别得分；指数函数放大了各分量的差异，使最大值对应的概率最大。当 $C=2$ 时，取两个 logit 之差即可把 Softmax 写成 Logistic 函数。实际计算中为防止指数溢出，通常先减去 $\boldsymbol{z}$ 的最大值。

### 构造 (决策函数) @66

Softmax 回归的决策函数为

$$
\hat{y}=\arg\max_{c=1}^{C}p(y=c|\boldsymbol{x})=\arg\max_{c=1}^{C}\boldsymbol{w}_c^{\mathsf T}\boldsymbol{x}.
\tag{3.35}
$$

在二维特征空间的三分类中，每个区域 $\omega_c$ 对应类别 $c$ 的条件概率最大，相邻类别的决策边界由两个类别得分相等决定，即 $\boldsymbol{w}_i^{\mathsf T}\boldsymbol{x}=\boldsymbol{w}_j^{\mathsf T}\boldsymbol{x}$。

### 注 (与 Logistic 回归的关系及参数冗余) @66

当 $C=2$ 时，为与 Logistic 回归的标签约定一致，暂把类别编号记为 $0,1$，由 (3.33) 得

$$
p(y=1|\boldsymbol{x})=\frac{\exp(\boldsymbol{w}_1^{\mathsf T}\boldsymbol{x})}{\exp(\boldsymbol{w}_0^{\mathsf T}\boldsymbol{x})+\exp(\boldsymbol{w}_1^{\mathsf T}\boldsymbol{x})}=\sigma\left((\boldsymbol{w}_1-\boldsymbol{w}_0)^{\mathsf T}\boldsymbol{x}\right).
\tag{3.36}
$$

与 (3.16) 对比可知，二分类的 Softmax 回归等价于权重向量为 $\boldsymbol{w}=\boldsymbol{w}_1-\boldsymbol{w}_0$ 的 Logistic 回归。只有类别权重之差影响预测：若对所有权重向量同时减去同一向量 $\boldsymbol{v}$，模型输出不变，说明参数存在冗余，真正决定预测类别的是类别之间的打分差。实践中可固定一个参考类、施加零和约束或使用正则化来选定参数表示；数值计算时减去所有得分中的最大值是另一项独立的稳定化技巧，不改变 Softmax 输出。

## 3.3.1 参数学习 @67

### 构造 (one-hot 标签与交叉熵风险) @67

用 $C$ 维 one-hot 向量 $\boldsymbol{y}\in\{0,1\}^C$ 表示类别标签，$[\boldsymbol{y}]_c=I(c=y)$。把所有样本和标签写成矩阵 $\boldsymbol{X}=[\boldsymbol{x}^{(1)},\cdots,\boldsymbol{x}^{(N)}]\in\mathbb{R}^{(D+1)\times N}$、$\boldsymbol{Y}=[\boldsymbol{y}^{(1)},\cdots,\boldsymbol{y}^{(N)}]\in\{0,1\}^{C\times N}$，每列对应一个样本及其标签；预测概率 $\hat{\boldsymbol{Y}}=\operatorname{softmax}(\boldsymbol{W}^{\mathsf T}\boldsymbol{X})\in\mathbb{R}^{C\times N}$（按列作用）。交叉熵风险函数为

$$
\mathcal{R}(\boldsymbol{W})=-\frac{1}{N}\sum_{n=1}^{N}(\boldsymbol{y}^{(n)})^{\mathsf T}\log\hat{\boldsymbol{y}}^{(n)}=-\frac{1}{N}\operatorname{tr}\left(\boldsymbol{Y}^{\mathsf T}\log\hat{\boldsymbol{Y}}\right),
\tag{3.43}
$$

其中 $\log(\cdot)$ 逐元素作用；为简单起见忽略正则化项。

### 构造 (风险函数关于参数矩阵的梯度) @68

计算梯度需用到两个导数公式：若 $\boldsymbol{y}=\operatorname{softmax}(\boldsymbol{z})$，则 $\frac{\partial\boldsymbol{y}}{\partial\boldsymbol{z}}=\operatorname{diag}(\boldsymbol{y})-\boldsymbol{y}\boldsymbol{y}^{\mathsf T}$；若 $\boldsymbol{z}=\boldsymbol{W}^{\mathsf T}\boldsymbol{x}$，则 $\frac{\partial\boldsymbol{z}}{\partial\boldsymbol{w}_c}$ 为第 $c$ 列为 $\boldsymbol{x}$、其余为 0 的矩阵 $\mathbb{M}_c(\boldsymbol{x})$。对每个样本的损失 $\mathcal{L}^{(n)}(\boldsymbol{W})=-(\boldsymbol{y}^{(n)})^{\mathsf T}\log\hat{\boldsymbol{y}}^{(n)}$ 求导并按链式法则合并，得

$$
\frac{\partial\mathcal{R}(\boldsymbol{W})}{\partial\boldsymbol{W}}=-\frac{1}{N}\sum_{n=1}^{N}\boldsymbol{x}^{(n)}(\boldsymbol{y}^{(n)}-\hat{\boldsymbol{y}}^{(n)})^{\mathsf T}=-\frac{1}{N}\boldsymbol{X}(\boldsymbol{Y}-\hat{\boldsymbol{Y}})^{\mathsf T}.
\tag{3.45}
$$

### 算法 (Softmax 回归的梯度下降训练) @69

初始化 $\boldsymbol{W}_0\leftarrow\boldsymbol{0}$，然后迭代更新：

$$
\boldsymbol{W}_{t+1}\leftarrow\boldsymbol{W}_t+\alpha\frac{1}{N}\boldsymbol{X}(\boldsymbol{Y}-\hat{\boldsymbol{Y}}_{\boldsymbol{W}_t})^{\mathsf T},
\tag{3.58}
$$

其中 $\alpha$ 是学习率，$\hat{\boldsymbol{Y}}_{\boldsymbol{W}_t}$ 是参数为 $\boldsymbol{W}_t$ 时 Softmax 回归模型在所有样本上的输出。
