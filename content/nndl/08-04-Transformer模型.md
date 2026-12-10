---
chapter: 8
chapter_title: 注意力机制与 Transformer
section: "8.4"
section_title: Transformer 模型
pages: "216–223"
---

### 注 (Transformer 的整体组成) @216

自注意力层给出了任意两个位置之间的直接交互机制，但单层自注意力还不足以构成完整的神经网络。**Transformer** 进一步将多头自注意力、位置编码、逐位置前馈网络、残差连接和规范化组织成统一的深层结构：其中前馈网络负责逐位置变换，残差连接和规范化用于稳定深层计算。原始 Transformer 整体上遵循编码器–解码器范式（Encoder-Decoder Architecture），但用自注意力替代了传统的循环结构，从而可以并行计算序列中的全局交互。

## 8.4.1 位置编码 @216

### 注 (自注意力为何需要位置编码) @216

自注意力的权重只依赖内容相关性，而不直接包含位置信息，因此单独使用时通常需要显式加入位置编码。位置建模可以从两个方面理解：一是将位置信息注入表示或注意力分数的方式，包括**绝对位置编码**（Absolute Positional Encoding）与**相对位置编码**（Relative Positional Encoding）；二是在训练长度之外扩展上下文的长度外推（Length Extrapolation）技术（见第 8.5.3 节）。

### 定义 (绝对位置编码与正弦–余弦编码) @216

对词元编号序列 $x_{1:T}$，令其初始表示为

$$\boldsymbol{H}^{(0)}=[\boldsymbol{e}_{x_1}+\boldsymbol{p}_1,\cdots,\boldsymbol{e}_{x_T}+\boldsymbol{p}_T],\tag{8.18}$$

其中 $\boldsymbol{e}_{x_t}\in\mathbb{R}^{D}$ 为词元嵌入，$\boldsymbol{p}_t\in\mathbb{R}^{D}$ 为位置 $t$ 的编码向量。位置编码既可以作为可学习参数，也可以采用**正弦–余弦位置编码**（Sinusoidal Positional Encoding）：

$$p_{t,2i}=\sin\!\left(t/10000^{2i/D}\right),\qquad p_{t,2i+1}=\cos\!\left(t/10000^{2i/D}\right),\tag{8.19}$$

其中 $D$ 为偶数，$i=0,\dots,D/2-1$，各分量从 $0$ 编号。在这种编码下，对于固定偏移量 $\Delta$，位置 $t+\Delta$ 的编码可以由位置 $t$ 的编码经过线性变换得到。

位置编码由与位置相关的正弦曲线组成，各维度的频率不同而振幅相同，取值范围在 $[-1,1]$ 之间。它是不同频率周期信号的叠加，能够同时表达局部和全局的位置模式：下标较小的维度对应较高频率，位置变化时取值变化更快，适合描述局部关系；下标较大的维度对应较低频率，取值变化更平缓，适合描述较大范围的模式。

### 注 (正弦–余弦编码的局限) @218

正弦–余弦位置编码存在三点局限：

1. **长度外推不稳定。** 编码由周期函数组合而成，在有限精度和极长序列下某些维度可能出现近似重复；模型在训练中也没有见过超出训练长度的位置，因此在超长上下文中往往难以稳定外推。
2. **不随数据调整。** 编码由预先定义的固定函数给出，参数不随训练数据变化，在需要精细建模局部依赖或特殊结构时，固定的位置表示可能限制效果。
3. **位置与内容混合。** 位置编码与词元嵌入相加后，位置信息和内容信息混在一起，模型难以直接利用两个位置之间的相对距离。

### 定义 (相对位置编码) @218

绝对位置编码表示每个词元所在的位置，而许多任务还需要建模两个位置之间的距离。相对位置方法大致有两类：一类把与相对距离对应的向量加入键和值表示，Shaw 等人的方法属于这一类；另一类直接在注意力分数中加入标量偏置，

$$s_{j,t}=\frac{\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t}{\sqrt{D_k}}+b_{j,t},\tag{8.21}$$

其中 $b_{j,t}$ 由位置 $j$ 和 $t$ 之间的相对距离决定。

### 算法 (旋转位置编码 RoPE) @218

**旋转位置编码**（Rotary Position Embedding，RoPE）在计算查询向量和键向量时，对每一对相邻维度施加与位置相关的二维旋转，以此注入位置信息。二维旋转矩阵 $\boldsymbol{R}(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}$ 是正交矩阵，满足 $\boldsymbol{R}(\theta)^{\mathsf T}=\boldsymbol{R}(-\theta)$ 与 $\boldsymbol{R}(\alpha)\boldsymbol{R}(\beta)=\boldsymbol{R}(\alpha+\beta)$，这两条性质是 $\boldsymbol{R}_t^{\mathsf T}\boldsymbol{R}_j=\boldsymbol{R}_{j-t}$ 的基础。

设 $\tilde{\boldsymbol{q}}_t,\tilde{\boldsymbol{k}}_t\in\mathbb{R}^{D_k}$ 为尚未加入位置信息的查询和键，$D_k$ 为偶数，对第 $i$ 个二维子空间取旋转角 $t\theta_i$、频率 $\theta_i=10000^{-2i/D_k}$，即

$$\begin{pmatrix}q_{t,2i}\\ q_{t,2i+1}\end{pmatrix}=\boldsymbol{R}(t\theta_i)\begin{pmatrix}\tilde{q}_{t,2i}\\ \tilde{q}_{t,2i+1}\end{pmatrix},\qquad \begin{pmatrix}k_{t,2i}\\ k_{t,2i+1}\end{pmatrix}=\boldsymbol{R}(t\theta_i)\begin{pmatrix}\tilde{k}_{t,2i}\\ \tilde{k}_{t,2i+1}\end{pmatrix}.\tag{8.22}$$

把各子空间的旋转拼成 $D_k$ 维分块对角矩阵 $\boldsymbol{R}_t$，则位置 $t,j$ 上的查询和键满足

$$\boldsymbol{q}_t^{\mathsf T}\boldsymbol{k}_j=\tilde{\boldsymbol{q}}_t^{\mathsf T}\boldsymbol{R}_t^{\mathsf T}\boldsymbol{R}_j\tilde{\boldsymbol{k}}_j=\tilde{\boldsymbol{q}}_t^{\mathsf T}\boldsymbol{R}_{j-t}\tilde{\boldsymbol{k}}_j,\tag{8.25}$$

因此注意力打分天然只与相对位置 $j-t$ 相关。RoPE 直接作用于查询和键，仍可用缩放点积计算，相对位置信息由旋转后的点积产生。

### 算法 (Transformer 编码块) @220

编码器由多层相同结构的编码块堆叠而成，给定输入序列 $\boldsymbol{x}_{1:S}$，输出上下文表示序列 $\boldsymbol{H}^{\mathrm{enc}}=[\boldsymbol{h}_1^{\mathrm{enc}},\cdots,\boldsymbol{h}_S^{\mathrm{enc}}]$。一个编码块包含四个模块：多头自注意力层、加与规范化层、前馈层、加与规范化层。按原始 Transformer 的典型后规范化（Post-Norm）写法，

$$\boldsymbol{Z}=\mathrm{norm}\big(\boldsymbol{H}+\mathrm{SelfAttn}(\boldsymbol{H})\big),\qquad \boldsymbol{H}'=\mathrm{norm}\big(\boldsymbol{Z}+\mathrm{FFN}(\boldsymbol{Z})\big),\tag{8.27}$$

其中 $\mathrm{norm}(\cdot)$ 表示层规范化。加与规范化（Add & Norm）层同时引入两个组件：残差连接把子层输入直接加到其变换结果上，缓解深度网络中的梯度消失；层规范化稳定中间表示的尺度与分布，提高训练稳定性。

逐位置前馈网络是采用 ReLU 的两层全连接网络，对每个位置的表示分别施加相同的非线性变换，作用类似核大小为 $1$ 的卷积：

$$\mathrm{FFN}(\boldsymbol{z})=\boldsymbol{W}_2\,\mathrm{ReLU}(\boldsymbol{W}_1\boldsymbol{z}+\boldsymbol{b}_1)+\boldsymbol{b}_2.\tag{8.29}$$

### 算法 (解码器与掩码自注意力) @221

解码器以**自回归**（Autoregressive）方式逐步生成目标序列，每层解码块包含三个子模块：掩码自注意力、编码器–解码器注意力（交叉注意力）、逐位置前馈网络。设加性掩码矩阵 $\boldsymbol{M}\in(\mathbb{R}\cup\{-\infty\})^{T\times T}$，带掩码的注意力为

$$\mathrm{MaskedSelfAttn}(\boldsymbol{Q},\boldsymbol{K},\boldsymbol{V};\boldsymbol{M})=\boldsymbol{V}\operatorname{softmax}\left(\frac{\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}}{\sqrt{D_k}}+\boldsymbol{M}\right),\tag{8.30}$$

Softmax 仍按列归一化。**因果掩码**（Causal Mask）屏蔽右侧位置：

$$M_{j,t}=\begin{cases}0, & j\leqslant t,\\ -\infty, & j>t,\end{cases}\tag{8.31}$$

于是第 $t$ 个位置计算注意力时，所有未来位置对应的概率都变为零。按本书的列向量约定，打分矩阵 $\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}$ 的每一列对应一个查询、每一行对应一个键，故允许访问的当前位置及历史位置构成上三角区域（含对角线）；许多文献按行向量约定画出的允许区域在下三角，与本图互为转置。

交叉注意力把解码器当前表示 $\boldsymbol{Q}_{\mathrm{dec}}$ 与编码器输出 $\boldsymbol{K}_{\mathrm{enc}},\boldsymbol{V}_{\mathrm{enc}}$ 结合：

$$\mathrm{CrossAttn}(\boldsymbol{Q}_{\mathrm{dec}},\boldsymbol{K}_{\mathrm{enc}},\boldsymbol{V}_{\mathrm{enc}})=\boldsymbol{V}_{\mathrm{enc}}\operatorname{softmax}\left(\frac{(\boldsymbol{K}_{\mathrm{enc}})^{\mathsf T}\boldsymbol{Q}_{\mathrm{dec}}}{\sqrt{D_k}}\right),\tag{8.32}$$

查询来自解码器、键和值来自编码器，因此该模块负责从源序列中检索与当前生成最相关的信息。多层堆叠后，解码器最后通过线性变换和 Softmax 预测下一位置的输出概率；批处理时还需用填充掩码（Padding Mask）使注意力忽略补齐位置。

### 注 (三种常见架构范式) @222

编码器和解码器既可以组合使用，也可以单独使用，由此形成三种常见结构：

1. **仅编码器**（Encoder-only）：每个位置都能看到整个输入序列，适合理解类任务，如文本分类、序列标注和句子匹配。代表模型 BERT 以掩码语言模型（Masked Language Model）为预训练目标，即随机遮盖部分词元，再根据双向上下文预测被遮盖的词元。
2. **仅解码器**（Decoder-only）：只保留带因果掩码的解码器，以预测下一个词元为训练目标，适合自回归生成任务；GPT 系列采用这种结构，许多自回归大语言模型也沿用这一形式。
3. **编码器–解码器**（Encoder-Decoder）：同时保留编码器和解码器，适合机器翻译、摘要、问答生成等条件生成任务；T5 把各种任务统一为"文本到文本"的形式，并以遮盖连续片段后再生成这些片段的去噪任务预训练。

三者都以缩放点积注意力的 Q/K/V 计算为基础，但掩码方式、是否包含交叉注意力、参数组织和训练目标都可能不同。

### 算法 (仅解码器模型从输入到输出的数据流) @223

以仅解码器 Transformer 语言模型为例，文本、离散词元、连续向量和输出概率被连接成一条完整的数据流：

1. **词元化**：分词器把输入文本转换为词元序列 $w_{1:T}=(w_1,\cdots,w_T)$，$w_t\in\{1,\cdots,|\mathcal{V}|\}$，$\mathcal{V}$ 为词表。词元可以是字、词、子词片段或字节片段，粒度由分词器决定。
2. **嵌入与位置**：用词元嵌入矩阵 $\boldsymbol{E}\in\mathbb{R}^{D\times|\mathcal{V}|}$ 把词元编号映射为连续向量并加入位置信息，

$$\boldsymbol{x}_t=\boldsymbol{E}\,\mathbb{I}_{w_t}+\boldsymbol{p}_t,\qquad \boldsymbol{X}=[\boldsymbol{x}_1,\cdots,\boldsymbol{x}_T]\in\mathbb{R}^{D\times T},\tag{8.33}$$

其中 $\mathbb{I}_{w_t}$ 是第 $w_t$ 维为 $1$ 的独热向量。若采用 RoPE 等位置编码，位置信息在计算查询和键时注入，无须直接与 $\boldsymbol{x}_t$ 相加。
3. **Transformer 计算**：$\boldsymbol{X}$ 依次经过 $L$ 个带因果掩码的块，得到最后一层隐藏状态 $\boldsymbol{h}_t^{(L)}$。因果掩码保证第 $t$ 个位置只依赖前缀 $w_{1:t}$，因此 $\boldsymbol{h}_t^{(L)}$ 可视为模型对当前前缀的连续表示。
4. **输出概率**：输出层对每个位置的隐状态做线性变换，得到词表大小的未归一化分数（Logits）$\boldsymbol{z}_t=\boldsymbol{W}_{\mathrm{out}}\boldsymbol{h}_t^{(L)}+\boldsymbol{b}_{\mathrm{out}}$，再经 Softmax 得到下一个词元的条件分布 $p(w_{t+1}=v\mid w_{1:t})=\operatorname{softmax}(\boldsymbol{z}_t)_v$。
5. **训练**：常用目标是最大化真实下一个词元的概率，

$$\mathcal{L}=-\sum_{t=1}^{T-1}\log p(w_{t+1}\mid w_{1:t}).\tag{8.36}$$

训练时已知完整序列，可以一次性输入前缀 $w_{1:(T-1)}$ 并预测目标序列 $w_{2:T}$（若加入起始词元 $w_0$，即把右移目标 $w_{0:(T-1)}$ 作为输入），这种以真实历史词元为条件的训练方式称为**教师强制**（Teacher Forcing）；因果掩码与右移目标配合，使所有位置的损失可在一次前向计算中并行得到。
6. **推断**：模型从已有前缀开始，每一步由 $\boldsymbol{z}_t$ 得到下一个词元的分布，按某种解码策略选出词元并追加到前缀，反复执行"前缀 → 隐藏表示 → logits → 下一个词元"的循环。
