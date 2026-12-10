---
chapter: 8
chapter_title: 注意力机制与 Transformer
section: "8.4"
section_title: Transformer 模型
pages: "216–223"
---

### 注 (Transformer 的整体组成) @216

单层自注意力不足以构成完整网络。Transformer 把多头自注意力、位置编码、逐位置前馈网络、残差连接与规范化组织成可堆叠的深层结构：前馈网络负责逐位置变换，残差与规范化稳定深层计算。原始 Transformer 遵循编码器–解码器范式，但用自注意力替代循环结构，从而并行计算序列中的全局交互。

## 8.4.1 位置编码 @216

### 注 (自注意力为何需要位置编码) @216

自注意力的权重只依赖内容相关性，不直接包含位置信息，单独使用时通常需显式加入位置编码。位置建模可从两方面理解：一是位置信息注入表示或注意力分数的方式，分绝对位置编码与相对位置编码；二是在训练长度之外扩展上下文的长度外推技术。

### 定义 (绝对位置编码) @216

对词元编号序列 $x_{1:T}$，把位置 $t$ 的编码向量 $\boldsymbol{p}_t\in\mathbb{R}^{D}$ 直接加到词元嵌入 $\boldsymbol{e}_{x_t}$ 上，得到初始表示

$$\boldsymbol{H}^{(0)}=[\boldsymbol{e}_{x_1}+\boldsymbol{p}_1,\cdots,\boldsymbol{e}_{x_T}+\boldsymbol{p}_T].\tag{8.18}$$

位置编码既可作为可学习参数，也可由固定函数给出。

### 定义 (正弦–余弦位置编码) @217

位置编码按维度交替取正弦与余弦：

$$p_{t,2i}=\sin\!\left(t/10000^{2i/D}\right),\tag{8.19}$$

$$p_{t,2i+1}=\cos\!\left(t/10000^{2i/D}\right),\tag{8.20}$$

其中 $D$ 为偶数，$i=0,\dots,D/2-1$，各分量从 $0$ 编号。各维度频率不同而振幅相同，取值范围在 $[-1,1]$ 之间。

### 命题 (位移可由线性变换表示) @217

在正弦–余弦编码下，对固定偏移量 $\Delta$，位置 $t+\Delta$ 的编码可以由位置 $t$ 的编码经过线性变换得到。这使固定位移在表示空间中对应一个与 $t$ 无关的线性映射。

### 注 (频率维度与位置尺度) @218

正弦–余弦编码是不同频率周期信号的叠加，能同时表达局部与全局的位置模式。下标较小的维度频率较高，位置变化时取值变化更快，适合描述局部关系；下标较大的维度频率较低，取值变化平缓，适合描述较大范围的模式。

### 注 (正弦–余弦编码的局限) @218

三点局限：长度外推不稳定，周期函数在有限精度与极长序列下某些维度近似重复，模型也未见过超长位置；编码由预先定义的函数给出，不随训练数据调整；位置与内容相加后混在一起，模型难以直接利用两位置之间的相对距离。

### 定义 (相对位置编码) @218

绝对位置编码表示词元所在位置，许多任务还需建模两位置间的距离。相对位置方法分两类：一类把与相对距离对应的向量加入键和值表示（Shaw 等人的方法）；另一类直接在注意力分数中加标量偏置

$$s_{j,t}=\frac{\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t}{\sqrt{D_k}}+b_{j,t},\tag{8.21}$$

其中 $b_{j,t}$ 由位置 $j$ 与 $t$ 之间的相对距离决定。

### 算法 (旋转位置编码) @219

RoPE 在计算查询和键时，对每对相邻维度施加与位置相关的二维旋转。旋转矩阵 $\boldsymbol{R}(\theta)$ 正交，满足 $\boldsymbol{R}(\theta)^{\mathsf T}=\boldsymbol{R}(-\theta)$ 与 $\boldsymbol{R}(\alpha)\boldsymbol{R}(\beta)=\boldsymbol{R}(\alpha+\beta)$。对第 $i$ 个二维子空间取旋转角 $t\theta_i$、频率 $\theta_i=10000^{-2i/D_k}$：

$$\begin{pmatrix}q_{t,2i}\\ q_{t,2i+1}\end{pmatrix}=\boldsymbol{R}(t\theta_i)\begin{pmatrix}\tilde q_{t,2i}\\ \tilde q_{t,2i+1}\end{pmatrix},\tag{8.22}$$

$$\begin{pmatrix}k_{t,2i}\\ k_{t,2i+1}\end{pmatrix}=\boldsymbol{R}(t\theta_i)\begin{pmatrix}\tilde k_{t,2i}\\ \tilde k_{t,2i+1}\end{pmatrix},\tag{8.23}$$

把各子空间的旋转拼成 $D_k$ 维分块对角矩阵

$$\boldsymbol{R}_t=\operatorname{blockdiag}\big(\boldsymbol{R}(t\theta_0),\boldsymbol{R}(t\theta_1),\cdots,\boldsymbol{R}(t\theta_{D_k/2-1})\big),\tag{8.24}$$

其中 $\tilde{\boldsymbol{q}}_t,\tilde{\boldsymbol{k}}_t$ 为尚未加入位置信息的查询和键，$D_k$ 为偶数。

### 命题 (RoPE 的点积只依赖相对位置) @219

拼接后的旋转矩阵满足

$$\boldsymbol{q}_t^{\mathsf T}\boldsymbol{k}_j=\tilde{\boldsymbol{q}}_t^{\mathsf T}\boldsymbol{R}_t^{\mathsf T}\boldsymbol{R}_j\tilde{\boldsymbol{k}}_j=\tilde{\boldsymbol{q}}_t^{\mathsf T}\boldsymbol{R}_{j-t}\tilde{\boldsymbol{k}}_j,\tag{8.25}$$

因此注意力打分天然只与相对位置 $j-t$ 相关。RoPE 直接作用于查询和键，仍可用缩放点积计算，相对位置信息由旋转后的点积产生。

### 注 (三类位置编码的对比) @220

绝对位置编码把位置向量加到输入表示上；ALiBi 在注意力打分中加入与距离成正比的惩罚项；RoPE 通过对查询和键做位置相关旋转，把相对位置信息写入点积。三者分别对应"注入表示""注入分数""注入点积"三种思路。

## 8.4.2 编码器 @220

### 算法 (Transformer 编码块) @220

编码器由多层相同结构的编码块堆叠而成，输入序列 $\boldsymbol{x}_{1:S}$ 经编码器得到上下文表示

$$\boldsymbol{H}^{\mathrm{enc}}=[\boldsymbol{h}_1^{\mathrm{enc}},\cdots,\boldsymbol{h}_S^{\mathrm{enc}}].\tag{8.26}$$

按后规范化（Post-Norm）写法，一个编码块先用多头自注意力做全局交互，再用前馈网络逐位置变换，每个子层外各包一层加与规范化：

$$\boldsymbol{Z}=\mathrm{norm}\big(\boldsymbol{H}+\mathrm{SelfAttn}(\boldsymbol{H})\big),\tag{8.27}$$

$$\boldsymbol{H}'=\mathrm{norm}\big(\boldsymbol{Z}+\mathrm{FFN}(\boldsymbol{Z})\big),\tag{8.28}$$

因此编码块含四个模块：多头自注意力层、加与规范化层、前馈层、加与规范化层。

### 定义 (加与规范化层) @220

加与规范化（Add & Norm）层同时引入两个组件：残差连接把子层输入直接加到其变换结果上，缓解深层网络的梯度消失；层规范化稳定中间表示的尺度与分布，提高训练稳定性。

### 定义 (逐位置前馈网络) @220

逐位置前馈网络是采用 ReLU 的两层全连接网络，对每个位置的表示分别施加相同的非线性变换，作用类似核大小为 $1$ 的卷积：

$$\mathrm{FFN}(\boldsymbol{z})=\boldsymbol{W}_2\,\mathrm{ReLU}(\boldsymbol{W}_1\boldsymbol{z}+\boldsymbol{b}_1)+\boldsymbol{b}_2.\tag{8.29}$$

## 8.4.3 解码器 @221

### 算法 (解码器与掩码自注意力) @221

解码器以自回归方式逐步生成目标序列，每层含掩码自注意力、编码器–解码器注意力与逐位置前馈网络。设加性掩码矩阵 $\boldsymbol{M}\in(\mathbb{R}\cup\{-\infty\})^{T\times T}$，

$$\mathrm{MaskedSelfAttn}(\boldsymbol{Q},\boldsymbol{K},\boldsymbol{V};\boldsymbol{M})=\boldsymbol{V}\operatorname{softmax}\left(\frac{\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}}{\sqrt{D_k}}+\boldsymbol{M}\right),\tag{8.30}$$

Softmax 仍按列归一化。因果掩码屏蔽右侧位置：

$$M_{j,t}=\begin{cases}0, & j\leqslant t,\\ -\infty, & j>t,\end{cases}\tag{8.31}$$

于是第 $t$ 个位置计算注意力时未来位置的概率全为零。

### 注 (因果掩码的图形约定) @221

按列向量约定，打分矩阵 $\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}$ 的每一列对应一个查询、每一行对应一个键，故允许访问的当前位置及历史位置构成上三角区域（含对角线）；许多文献按行向量约定画出的允许区域在下三角，与本图互为转置。

### 定义 (交叉注意力) @221

交叉注意力把解码器当前表示与编码器输出结合：

$$\mathrm{CrossAttn}(\boldsymbol{Q}_{\mathrm{dec}},\boldsymbol{K}_{\mathrm{enc}},\boldsymbol{V}_{\mathrm{enc}})=\boldsymbol{V}_{\mathrm{enc}}\operatorname{softmax}\left(\frac{(\boldsymbol{K}_{\mathrm{enc}})^{\mathsf T}\boldsymbol{Q}_{\mathrm{dec}}}{\sqrt{D_k}}\right),\tag{8.32}$$

查询来自解码器、键和值来自编码器，因此该模块负责从源序列中检索与当前生成最相关的信息。批处理时还需用填充掩码使注意力忽略补齐位置。

## 8.4.4 三种常见架构范式 @222

### 注 (仅编码器结构) @222

仅编码器结构每个位置都能看到整个输入序列，适合文本分类、序列标注、句子匹配等理解类任务。代表模型 BERT 以掩码语言模型（Masked Language Model）为预训练目标，即随机遮盖部分词元，再根据双向上下文预测被遮盖的词元。

### 注 (仅解码器结构) @222

仅解码器结构只保留带因果掩码的解码器，以预测下一个词元为训练目标，适合自回归生成任务。GPT 系列采用这种结构，许多自回归大语言模型也沿用这一形式。

### 注 (编码器–解码器结构) @222

编码器–解码器结构同时保留编码器与解码器，适合机器翻译、摘要、问答生成等条件生成任务。T5 把各种任务统一为"文本到文本"的形式，并以遮盖连续片段后再生成这些片段的去噪任务预训练。

### 注 (三种结构的共同基础) @222

三者都以缩放点积注意力的 Q/K/V 计算为基础，但掩码方式、是否包含交叉注意力、参数组织与训练目标都可能不同。

## 8.4.5 从输入到输出的数据流 @223

### 算法 (词元化与输入嵌入) @223

分词器把输入文本转换为词元序列 $w_{1:T}$，$w_t\in\{1,\cdots,|\mathcal{V}|\}$，$\mathcal{V}$ 为词表；词元可以是字、词、子词片段或字节片段，粒度由分词器决定。词元嵌入矩阵 $\boldsymbol{E}\in\mathbb{R}^{D\times|\mathcal{V}|}$ 把编号映射为连续向量并加入位置信息：

$$\boldsymbol{x}_t=\boldsymbol{E}\,\mathbb{I}_{w_t}+\boldsymbol{p}_t,\qquad \boldsymbol{X}=[\boldsymbol{x}_1,\cdots,\boldsymbol{x}_T]\in\mathbb{R}^{D\times T},\tag{8.33}$$

其中 $\mathbb{I}_{w_t}$ 是第 $w_t$ 维为 $1$ 的独热向量。若采用 RoPE，位置信息在计算查询和键时注入，无须与 $\boldsymbol{x}_t$ 相加。

### 命题 (输出层与下一词元条件分布) @223

$\boldsymbol{X}$ 经 $L$ 个带因果掩码的块得到隐藏状态 $\boldsymbol{h}_t^{(L)}$；因果掩码保证它只依赖前缀 $w_{1:t}$。输出层做线性变换得到词表大小的未归一化分数

$$\boldsymbol{z}_t=\boldsymbol{W}_{\mathrm{out}}\boldsymbol{h}_t^{(L)}+\boldsymbol{b}_{\mathrm{out}},\qquad \boldsymbol{z}_t\in\mathbb{R}^{|\mathcal{V}|},\tag{8.34}$$

再经 Softmax 得到下一个词元的条件分布

$$p(w_{t+1}=v\mid w_{1:t})=\operatorname{softmax}(\boldsymbol{z}_t)_v=\frac{\exp(z_{t,v})}{\sum_{v'\in\mathcal{V}}\exp(z_{t,v'})}.\tag{8.35}$$

### 算法 (教师强制与训练目标) @223

训练目标是最大化真实下一个词元的概率：

$$\mathcal{L}=-\sum_{t=1}^{T-1}\log p(w_{t+1}\mid w_{1:t}).\tag{8.36}$$

训练时已知完整序列，可一次输入前缀 $w_{1:(T-1)}$ 并预测 $w_{2:T}$（若加入起始词元 $w_0$，即把右移目标 $w_{0:(T-1)}$ 作为输入）；以真实历史词元为条件的训练方式称为教师强制（Teacher Forcing）。因果掩码与右移目标配合，使所有位置的损失在一次前向计算中并行得到。

### 注 (推断时的逐词元生成) @223

推断时模型只能从已有前缀开始，每一步由 $\boldsymbol{z}_t$ 得到下一个词元的分布，按某种解码策略选出词元并追加到前缀，反复执行"前缀→隐藏表示→logits→下一个词元"的循环。
