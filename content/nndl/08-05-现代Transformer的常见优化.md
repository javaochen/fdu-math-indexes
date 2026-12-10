---
chapter: 8
chapter_title: 注意力机制与 Transformer
section: "8.5"
section_title: 现代Transformer的常见优化
pages: "224–241"
---

### 注 (四类优化方向) @224

模型深度、参数规模、上下文与服务并发量增加后，大语言模型需在 Transformer 模板上解决训练稳定性、计算开销与部署效率问题。代表性优化分四类：块内结构（规范化、残差路径、前馈层）、推断系统（KV 缓存与键值头的共享压缩）、长上下文（长度外推、精确注意力的高效实现、稀疏与线性注意力）、容量扩展（混合专家）。

## 8.5.1 训练稳定性与基本块演化 @225

### 命题 (前规范化与后规范化) @225

两者只差归一化的位置。设子层输入为 $\boldsymbol{H}$、变换为 $f(\cdot)$：

$$\text{Pre-Norm: }\ \boldsymbol{H}'=\boldsymbol{H}+f\big(\mathrm{norm}(\boldsymbol{H})\big),\tag{8.37}$$

$$\text{Post-Norm: }\ \boldsymbol{H}'=\mathrm{norm}\big(\boldsymbol{H}+f(\boldsymbol{H})\big).\tag{8.38}$$

原始 Transformer 采用先残差相加再归一化的后规范化；大语言模型通常先归一化再送入子层，形成前规范化。规范化位于子层输入侧可改善深层网络的梯度传播与优化稳定性，因此更容易训练。

### 注 (均方根规范化) @225

RMSNorm 去掉层规范化的均值中心化步骤，只用各分量的均方根对输入缩放。形式更简单，也更适合大规模实现，常替代层规范化。

### 命题 (门控前馈网络与 SwiGLU) @225

门控前馈网络用额外的门分支调制信息流。以门分支取 Swish 的 SwiGLU 为例，

$$\mathrm{FFN}_{\mathrm{SwiGLU}}(\boldsymbol{z})=\boldsymbol{W}_2\big(\mathrm{swish}(\boldsymbol{W}_1\boldsymbol{z})\odot(\boldsymbol{W}_3\boldsymbol{z})\big),\tag{8.39}$$

其中 $\mathrm{swish}(x)=x\sigma(x)$ 为 $\beta=1$ 时的 Swish，$\sigma$ 为 Logistic 函数，$\odot$ 为按元素乘法。在中间层宽度使参数量与计算量大致可比的设定下，部分门控变体实验效果更好。

### 注 (现代块的典型结构) @226

现代块把规范化放在子层输入侧，前馈位置可用门控网络或 MoE：

$$\boldsymbol{Z}=\boldsymbol{H}+\mathrm{SelfAttn}(\mathrm{norm}(\boldsymbol{H})),\tag{8.40}$$

$$\boldsymbol{H}'=\boldsymbol{Z}+\mathrm{FFN}_{\mathrm{gated}}(\mathrm{norm}(\boldsymbol{Z})).\tag{8.41}$$

这些改动只调整块内信息流路径，标准自注意力的渐近复杂度通常不变。

## 8.5.2 推断系统优化 @226

### 注 (训练与推断的瓶颈差异) @226

训练时目标序列已知，用教师强制并行送入整段序列，主要瓶颈是长序列激活存储、注意力矩阵计算与反向传播开销。推断时按自回归方式逐词元生成，不做反向传播，但要重复执行大量小步前向，因此更关注单步延迟、显存占用与访存带宽。

### 注 (前缀填充与逐词元解码) @227

前缀填充（Prefill）把整段上下文送入模型，算出各层历史键值写入缓存，序列较长、并行度较高，接近训练时的矩阵计算模式。逐词元解码（Decode）每生成一个词元只让当前查询与缓存交互，单步计算量小，但高度依赖缓存读取效率，更受显存带宽与缓存管理方式影响。

### 算法 (KV 缓存与增量解码) @227

缓存第 $l$ 层前 $t-1$ 步的键值后，新词元到来时只需计算当前词元的 $\boldsymbol{q}_t^{(l)},\boldsymbol{k}_t^{(l)},\boldsymbol{v}_t^{(l)}$ 并追加到缓存：

$$\bar{\boldsymbol{K}}_{1:t}^{(l)}=[\bar{\boldsymbol{K}}_{1:(t-1)}^{(l)},\boldsymbol{k}_t^{(l)}],\tag{8.42}$$

$$\bar{\boldsymbol{V}}_{1:t}^{(l)}=[\bar{\boldsymbol{V}}_{1:(t-1)}^{(l)},\boldsymbol{v}_t^{(l)}],\tag{8.43}$$

再以当前查询对缓存做注意力

$$\boldsymbol{h}_t^{(l)}=\mathrm{Att}\big(\boldsymbol{q}_t^{(l)},\bar{\boldsymbol{K}}_{1:t}^{(l)},\bar{\boldsymbol{V}}_{1:t}^{(l)}\big).\tag{8.44}$$

这种逐步更新当前状态的做法称为增量解码（Incremental Decoding），可显著减少解码时的重复计算。

### 命题 (KV 缓存的开销) @227

缓存已存在时，单个新词元的注意力计算量约为 $O(TD_k+TD_v)$。代价是缓存随上下文长度线性增长：$L$ 层、每层 $M$ 个头的模型缓存 $T$ 个词元需保存 $LTM(D_k+D_v)$ 个数值。

### 算法 (分组查询注意力) @228

标准多头注意力中每个查询头都对应独立的键头和值头。GQA 把 $M$ 个查询头划分为 $G$ 组（$G\leqslant M$，通常要求 $G$ 整除 $M$），同组查询头共享键和值：

$$\mathrm{head}_m=\mathrm{Att}(\boldsymbol{Q}_m,\boldsymbol{K}_{g(m)},\boldsymbol{V}_{g(m)}).\tag{8.45}$$

当 $G=M$ 时退化为标准多头注意力，当 $G=1$ 时所有查询头共享同一组键值，即多查询注意力（MQA）。GQA 只需为 $G$ 组保存键值，KV 缓存降为标准多头的 $G/M$。

### 注 (多头潜在注意力) @228

MLA 从隐状态得到一个各头共享的低维潜在向量，再通过升维的上投影生成各头的键和值。推断时键值内容分量的上投影可分别吸收进查询投影与输出投影，因而只需缓存压缩表示；结合 RoPE 时采用解耦的位置分量，并单独缓存相应的位置键。

## 8.5.3 长度外推 @228

### 命题 (长度外推的困难) @228

自注意力本身可处理不同长度，但位置表示未必泛化：超出可学习绝对位置编码表后就没有对应向量；RoPE 虽能为任意位置计算旋转矩阵，也不保证模型能有效利用——一些低频分量在训练长度内尚未转满一圈，更长位置会使其进入训练时未覆盖的相位范围。

### 命题 (ALiBi 的线性距离偏置) @229

ALiBi 不使用任何位置向量，只在每个注意力头的打分中加与距离成正比的惩罚，是式 (8.21) 相对位置偏置的特例：

$$s_{j,t}=\frac{\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t}{\sqrt{D_k}}-m_h(t-j),\qquad j\leqslant t,\tag{8.46}$$

其中 $t-j$ 为查询与键的距离，$m_h>0$ 为第 $h$ 个头的斜率。头数 $M$ 为 $2$ 的整数次幂时取几何数列 $m_h=2^{-8h/M}$（8 个头时依次为 $1/2,1/4,\cdots,1/256$）。斜率大的头更偏向近处，斜率小的头对远处位置的惩罚较弱。

### 注 (ALiBi 的外推性质) @229

由于偏置对任意距离都按同一线性规则给出，ALiBi 不受固定位置编码表的长度限制，但更长距离仍会带来训练时未见过的偏置数值。在内容相关性分数相近时，线性惩罚使远处位置的权重随距离衰减。

### 命题 (位置插值) @229

PI 针对已用 RoPE 训练的模型，不改结构，而把更长的位置线性压缩回训练时见过的范围。设训练长度 $L$、目标长度 $L'=\kappa L$，把位置 $t$ 处的旋转矩阵换成 $\boldsymbol{R}_{t/\kappa}$：

$$\boldsymbol{q}_t=\boldsymbol{R}_{t/\kappa}\tilde{\boldsymbol{q}}_t,\qquad \boldsymbol{k}_t=\boldsymbol{R}_{t/\kappa}\tilde{\boldsymbol{k}}_t,\tag{8.47}$$

相当于把每个频率 $\theta_i$ 缩小为 $\theta_i/\kappa$。$t$ 取遍 $[0,L')$ 时 $t/\kappa$ 始终落在 $[0,L)$ 内，避免旋转角范围继续扩大；但 $t/\kappa$ 可以是非整数，相邻位置的相位差由 $\theta_i$ 缩为 $\theta_i/\kappa$，通常需要微调来适应。

### 命题 (YaRN 的圈数判据) @229

各频率分量对位置变化的响应不同，应区别处理。记第 $i$ 个二维子空间的波长与训练长度内转过的圈数

$$\lambda_i=\frac{2\pi}{\theta_i},\qquad r_i=\frac{L}{\lambda_i}=\frac{L\theta_i}{2\pi}.\tag{8.48}$$

$r_i$ 小时该分量只经历少量旋转，应压缩频率以限制扩展后的相位范围；$r_i$ 很大时已多次旋转，可保留原频率以维持局部位置分辨率；介于两者之间则部分插值。

### 算法 (YaRN 的频率混合) @230

用分段线性函数 $\gamma(r)$ 控制原频率的保留比例：$r\leqslant\alpha$ 取 $0$，$r\geqslant\beta$ 取 $1$，中间线性过渡，

$$\gamma(r)=\begin{cases}0, & r\leqslant\alpha,\\[2pt] \dfrac{r-\alpha}{\beta-\alpha}, & \alpha<r<\beta,\\[2pt] 1, & r\geqslant\beta,\end{cases}\tag{8.49}$$

合成频率为

$$\theta_i'=(1-\gamma(r_i))\frac{\theta_i}{\kappa}+\gamma(r_i)\theta_i,\tag{8.50}$$

即低频分量与位置插值相同、高频分量保持原速度。原论文在 LLaMA 系列上的经验设置为 $\alpha=1$、$\beta=32$。

### 命题 (YaRN 保留相对位置形式) @230

旋转频率在各位置间共享，改用 $\theta_i'$ 构造旋转矩阵后仍有

$$(\boldsymbol{q}_t')^{\mathsf T}\boldsymbol{k}_j'=\tilde{\boldsymbol{q}}_t^{\mathsf T}\boldsymbol{R}_{j-t}'\tilde{\boldsymbol{k}}_j,\tag{8.51}$$

因此分频段插值保留了 RoPE 由相对距离调节点积的形式，只改变不同频段对应的位置尺度。

### 命题 (YaRN 的注意力温度修正) @230

长序列中一个查询需在更多键之间分配权重，Softmax 分母增大会稀释原有相关位置的注意力。YaRN 用温度 $\tau>0$ 调整分数尺度：

$$s_{j,t}^{\mathrm{YaRN}}=\frac{(\boldsymbol{k}_j')^{\mathsf T}\boldsymbol{q}_t'}{\tau\sqrt{D_k}},\tag{8.52}$$

$\tau<1$ 时分数间差距被放大、分布更集中，可补偿这种稀释。经验取

$$c(\kappa)=1+0.1\ln\kappa,\qquad \tau=c(\kappa)^2.\tag{8.53}$$

这里的温度是注意力内部的温度，与生成词元时的采样温度不同。

### 注 (位置扩展的代价) @230

分频段插值与温度修正本身不引入新的可学习参数，可用于不更新权重的上下文扩展；若要获得更稳定的长上下文能力，通常还需用长序列数据继续训练。更大的上下文窗口首先提供可访问范围，模型能否有效利用其中的长距离信息还取决于训练数据与目标任务。

## 8.5.4 FlashAttention @231

### 注 (注意力的访存瓶颈) @231

加速器采用多级存储层次：寄存器与片上 SRAM 容量小但延迟低、带宽高，片外 HBM 容量大但访问代价高。注意力计算的效率不仅取决于乘加次数，也取决于数据在层级间搬运的次数。朴素实现先显式构造 $\boldsymbol{S}=\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}/\sqrt{D_k}$，再按列 Softmax，最后乘 $\boldsymbol{V}$；长序列下 $T\times T$ 的中间结果需在 HBM 与 SRAM 间反复读写，访存开销可能成为主要瓶颈。

### 注 (分块加载与算子融合) @231

FlashAttention 是 IO 感知的精确注意力算法，关键是把查询、键和值分成小块，在片上 SRAM 中完成全部计算，只把输出与必要统计量写回 HBM。按块加载与算子融合减少了 HBM 访问以及中间结果的读写等待。

### 算法 (在线 Softmax 的分块扫描) @231

Softmax 的分母是一个查询对全部键的指数和，常规做法须等全部分数算完才能归一化，逐块计算时各块分数只能先暂存到 HBM，仍要大量搬运。在线 Softmax 改为边扫描边维护累积量，标准注意力写作

$$\boldsymbol{h}_t=\frac{\sum_{j=1}^{T}\exp(s_{j,t}-m)\,\boldsymbol{v}_j}{\sum_{j=1}^{T}\exp(s_{j,t}-m)},\tag{8.54}$$

对每个查询维护已扫描部分的最大分数 $m$、指数和 $\ell$ 与未归一化输出 $\tilde{\boldsymbol{h}}$，三者始终满足

$$m=\max_{j\in\mathcal{J}}s_{j,t},\quad \ell=\sum_{j\in\mathcal{J}}\exp(s_{j,t}-m),\quad \tilde{\boldsymbol{h}}=\sum_{j\in\mathcal{J}}\exp(s_{j,t}-m)\boldsymbol{v}_j.\tag{8.55}$$

读入新键值块 $\mathcal{B}$ 时先求新基准

$$m'=\max\Big(m,\max_{j\in\mathcal{B}}s_{j,t}\Big).\tag{8.56}$$

### 命题 (在线 Softmax 的更新规则) @232

旧的 $\ell$ 与 $\tilde{\boldsymbol{h}}$ 以 $m$ 为基准累加，整体乘以 $\exp(m-m')$ 即可换算到新基准，再加上新块贡献：

$$\ell'=\exp(m-m')\ell+\sum_{j\in\mathcal{B}}\exp(s_{j,t}-m'),\tag{8.57}$$

$$\tilde{\boldsymbol{h}}'=\exp(m-m')\tilde{\boldsymbol{h}}+\sum_{j\in\mathcal{B}}\exp(s_{j,t}-m')\boldsymbol{v}_j.\tag{8.58}$$

扫描完全部键值块后 $\boldsymbol{h}_t=\tilde{\boldsymbol{h}}/\ell$ 即完整输出；过程中指数项始终不超过 $1$，也不需要保存完整的注意力权重。

### 注 (FlashAttention 的不变量) @232

它只改变计算顺序与存储方式，不改变全连接注意力的数学定义（有限精度下有微小舍入差异，不属于稀疏或低秩近似），也没有减少乘加次数。前向只需为每个查询保存 Softmax 统计量，反向据此重算局部打分与权重，额外中间状态由 $O(T^2)$ 降为 $O(T)$。

### 注 (FlashAttention 的访存收益) @232

若片上 SRAM 容量为 $M_{\mathrm{SRAM}}$ 且 $D_k=D_v=D$，两级存储模型下标准实现的 HBM 访问量为 $\Theta(TD+T^2)$，FlashAttention 为 $\Theta(T^2D^2/M_{\mathrm{SRAM}})$。常见头维度与 SRAM 容量下 $D^2$ 远小于 $M_{\mathrm{SRAM}}$，故后者访问量少得多。FlashAttention-2 改为扫描完再统一相除，省去逐块除法并改进了 GPU 上的并行划分。

## 8.5.5 稀疏注意力 @233

### 定义 (稀疏注意力) @233

全连接注意力让每个查询与全部键交互。稀疏注意力为第 $t$ 个查询只保留位置子集 $\mathcal{N}_t$，其余权重直接置零：

$$\boldsymbol{h}_t=\sum_{j\in\mathcal{N}_t}\frac{\exp(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t/\sqrt{D_k})}{\sum_{i\in\mathcal{N}_t}\exp(\boldsymbol{k}_i^{\mathsf T}\boldsymbol{q}_t/\sqrt{D_k})}\boldsymbol{v}_j.\tag{8.59}$$

保留位置上仍是标准 Softmax 注意力。若每个查询最多保留 $n$ 个位置（$n\ll T$），表示维度固定时计算量从 $O(T^2)$ 降为 $O(Tn)$。

### 注 (滑动窗口注意力) @233

第 $t$ 个查询只关注最近至多 $w$ 个位置，即 $\mathcal{N}_t=\{\max(1,t-w+1),\cdots,t\}$。单层感受野至多为 $w$，堆叠 $L$ 层后信息最远可传播约 $Lw$ 个位置，与卷积逐层扩大感受野类似；该层的 KV 缓存只需保存最近 $w$ 个位置，远距离信息由少数全局层负责。

### 注 (动态选择的稀疏注意力) @233

固定模式与内容无关，可能恰好跳过远处的关键信息。动态选择先用轻量打分模块（索引器）估计哪些位置与当前查询相关，再只在选出的位置上计算注意力，主注意力降为 $O(Tn)$；索引器本身仍随 $T$ 平方增长但结构轻量，且动态选择通常仍需保存全部 KV 缓存以供挑选。

### 注 (稀疏注意力的失效条件) @233

被跳过的位置完全不可见，效果取决于连接模式或打分模块能否覆盖真正重要的位置。这是稀疏化相对全注意力的固有代价。

## 8.5.6 线性注意力 @234

### 命题 (线性注意力的计算顺序) @234

标准自注意力的平方代价来自 Softmax：对第 $t$ 个查询

$$\boldsymbol{o}_t=\frac{\sum_{j=1}^{T}\exp(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t/\sqrt{D_k})\boldsymbol{v}_j}{\sum_{j=1}^{T}\exp(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t/\sqrt{D_k})},\tag{8.60}$$

指数作用在点积上，查询和键无法拆开。去掉指数函数与归一化分母、直接用点积作权重后，与 $j$ 无关的 $\boldsymbol{q}_t$ 可提到求和号外：

$$\boldsymbol{o}_t=\sum_{j=1}^{T}(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t)\boldsymbol{v}_j=\Big(\sum_{j=1}^{T}\boldsymbol{v}_j\boldsymbol{k}_j^{\mathsf T}\Big)\boldsymbol{q}_t.\tag{8.61}$$

中间结果 $\sum_j\boldsymbol{v}_j\boldsymbol{k}_j^{\mathsf T}$ 是 $D_v\times D_k$ 矩阵，由所有查询共享、只需计算一次。

### 命题 (两种注意力的复杂度差异) @235

差别在矩阵乘法的结合顺序：

$$\text{Softmax 注意力：}\ \boldsymbol{V}\operatorname{softmax}\left(\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}/\sqrt{D_k}\right),\tag{8.62}$$

$$\text{线性注意力：}\ \boldsymbol{V}(\boldsymbol{K}^{\mathsf T}\boldsymbol{Q})=(\boldsymbol{V}\boldsymbol{K}^{\mathsf T})\boldsymbol{Q}.\tag{8.63}$$

前者先算 $T\times T$ 的 $\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}$，代价 $O(T^2(D_k+D_v))$；后者先算 $D_v\times D_k$ 的 $\boldsymbol{V}\boldsymbol{K}^{\mathsf T}$，代价 $O(TD_kD_v)$，在维度与序列长度无关时随 $T$ 线性增长，"线性注意力"由此得名。

### 注 (去掉 Softmax 的后果) @235

权重 $\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t$ 可正可负，输出不再是值向量的加权平均。若要保留非负权重，需先用非负的特征映射 $\phi(\cdot)$ 变换查询和键，再计算 $\phi(\boldsymbol{k}_j)^{\mathsf T}\phi(\boldsymbol{q}_t)$。

### 注 (特征映射与 Softmax 核近似) @235

线性 Transformer 取 $\phi(\boldsymbol{x})=\mathrm{ELU}(\boldsymbol{x})+1$；Performer 设计随机特征映射，使 $\phi(\boldsymbol{k})^{\mathsf T}\phi(\boldsymbol{q})$ 的期望等于 Softmax 核。目前大语言模型中的线性注意力不再追求逼近 Softmax：查询和键经投影（有时再加激活与 L2 归一化）后直接做点积，去掉分母，改在输出端加规范化来稳定数值。

### 命题 (因果线性注意力的递推形式) @236

自回归中第 $t$ 个位置只能看到前 $t$ 个键值对，把求和上限改为 $t$，记 $\boldsymbol{S}_t=\sum_{j=1}^{t}\boldsymbol{v}_j\boldsymbol{k}_j^{\mathsf T}\in\mathbb{R}^{D_v\times D_k}$，则

$$\boldsymbol{S}_t=\boldsymbol{S}_{t-1}+\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\qquad \boldsymbol{o}_t=\boldsymbol{S}_t\boldsymbol{q}_t,\tag{8.64}$$

其中 $\boldsymbol{S}_0=0$：每读入一个词元，用外积写入当前键值对，再用当前查询读出输出。状态大小固定为 $D_v\times D_k$，而 Softmax 注意力解码时要保存全部历史键值，缓存随 $t$ 线性增长。

### 注 (因果线性注意力与循环网络的对应) @236

"固定大小的状态加逐步更新"正是循环神经网络的结构，因此因果线性注意力可以看作以矩阵为隐状态的循环网络；非因果形式中每个输出都依赖全部位置，不具有这种递推结构。

### 算法 (因果线性注意力的分块并行) @236

训练时各位置前缀长度不同，无法用一次矩阵乘法得到全部 $\boldsymbol{S}_t$。分块算法把序列切成长度为 $C$ 的块：块内按并行形式计算，只需构造 $C\times C$ 的局部权重矩阵；块间按递推形式传递状态。这样既利用并行能力，又使总计算量保持随 $T$ 线性增长；推断时则逐词元递推。

### 命题 (固定状态的容量限制) @236

用第 $i$ 个键读取时 $\boldsymbol{S}_t\boldsymbol{k}_i=\sum_{j\leqslant t}(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{k}_i)\boldsymbol{v}_j$：若各键是两两正交的单位向量，读出恰为 $\boldsymbol{v}_i$，否则其他值向量会按内积比例混入。$\mathbb{R}^{D_k}$ 中至多有 $D_k$ 个两两正交的向量，序列较长时键之间必然串扰，形成记忆碰撞。

### 命题 (固定状态只写不擦) @236

累加递推中只有加法，旧关联一直保留在状态里，既不会随时间淡出，也不能被有针对性地改写。

### 命题 (固定状态的权重平缓) @236

去掉指数函数后注意力权重通常比 Softmax 平缓，难以把注意力集中到少数位置。实验表明状态越小，模型从上下文准确回忆信息的能力越弱，在检索、复制一类任务上明显不如 Softmax 注意力。

### 命题 (RetNet 的固定衰减) @237

最直接的遗忘方式是在写入新关联前把旧状态乘以小于 $1$ 的衰减因子：

$$\boldsymbol{S}_t=\gamma\boldsymbol{S}_{t-1}+\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\qquad \boldsymbol{o}_t=\boldsymbol{S}_t\boldsymbol{q}_t,\tag{8.65}$$

$\gamma\in(0,1)$ 为超参数，展开得

$$\boldsymbol{o}_t=\sum_{j=1}^{t}\gamma^{t-j}(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t)\boldsymbol{v}_j,\tag{8.66}$$

即越久远的信息权重越小。不同头可取不同衰减率：$\gamma$ 接近 $1$ 的头保留较长历史，$\gamma$ 较小的头主要关注邻近位置。

### 注 (固定衰减的局限) @237

衰减与输入内容无关，无论读到什么，状态都按固定速度遗忘，无法同时满足"话题切换时尽快清空"与"长程信息几乎不衰减"这两种相反需求。后续模型因此让衰减因子由当前输入计算，区别在衰减的粒度。

### 命题 (Mamba-2 的输入相关标量衰减) @237

Mamba-2 用随输入变化的标量 $\alpha_t\in(0,1)$ 衰减整个状态：

$$\boldsymbol{S}_t=\alpha_t\boldsymbol{S}_{t-1}+\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\qquad \boldsymbol{o}_t=\boldsymbol{S}_t\boldsymbol{q}_t.\tag{8.67}$$

展开后固定的 $\gamma^{t-j}$ 变成沿途各步衰减因子的乘积：某步 $\alpha_t$ 接近 $0$ 时此前历史几乎被清空，接近 $1$ 时状态几乎原样保留。同一个 $\alpha_t$ 作用于整个状态，所有关联以相同速度衰减。

### 命题 (GLA 的逐通道衰减) @237

门控线性注意力把衰减细化到键的每个通道：

$$\boldsymbol{S}_t=\boldsymbol{S}_{t-1}\mathrm{Diag}(\boldsymbol{\alpha}_t)+\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\qquad \boldsymbol{o}_t=\boldsymbol{S}_t\boldsymbol{q}_t,\tag{8.68}$$

其中 $\boldsymbol{\alpha}_t\in(0,1)^{D_k}$ 由当前输入计算。右乘对角矩阵相当于把状态第 $i$ 列（由键的第 $i$ 个分量写入的信息）乘以 $\alpha_{t,i}$，于是不同通道可有不同保留速度：有的长期保存，有的快速更新。

### 命题 (Delta 规则) @238

累加更新只写不擦，衰减只能成批削弱旧关联，都不能针对某一条。Delta 规则（又称 Widrow–Hoff 规则）把状态看作联想记忆表，写入前先用当前键读取旧记忆 $\hat{\boldsymbol{v}}_t=\boldsymbol{S}_{t-1}\boldsymbol{k}_t$，只把误差写回：

$$\boldsymbol{S}_t=\boldsymbol{S}_{t-1}+\beta_t(\boldsymbol{v}_t-\hat{\boldsymbol{v}}_t)\boldsymbol{k}_t^{\mathsf T}\tag{8.69}$$

$$=\boldsymbol{S}_{t-1}(\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T})+\beta_t\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\tag{8.70}$$

其中 $\beta_t\in(0,1)$ 控制沿当前键方向的写入强度。

### 命题 (Delta 规则的梯度解释) @238

该更新相当于以 $\beta_t$ 为学习率，对损失 $\tfrac12\|\boldsymbol{S}\boldsymbol{k}_t-\boldsymbol{v}_t\|^2$ 做一步梯度下降：状态把"键 $\boldsymbol{k}_t$ 对应值 $\boldsymbol{v}_t$"当作回归样本在线学习，记忆中已有的部分不再重复写入。对比之下，普通累加更新相当于对线性损失 $-\boldsymbol{v}_t^{\mathsf T}\boldsymbol{S}\boldsymbol{k}_t$ 做梯度下降，无论记忆中已有什么都照加不误。

### 命题 (单位范数下的定向替换) @238

设 $\|\boldsymbol{k}_t\|_2=1$，取 $\beta_t=1$ 时 $\boldsymbol{S}_t\boldsymbol{k}_t=\boldsymbol{v}_t$，当前键的旧值被新值替换；与 $\boldsymbol{k}_t$ 正交的键读出不受影响，因而更接近对一条已有记录的定向替换。该单位范数条件下，$\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T}$ 的特征值都落在 $(0,1]$ 内，旧状态在递推中不会被放大。

### 注 (Delta 规则的局限) @238

它只改写当前键方向上的关联，不擅长在上下文切换时迅速清理大量旧信息；整体衰减恰好相反，却会同时削弱全部关联。

### 命题 (门控 Delta 网络) @238

Gated DeltaNet 把 Mamba-2 的标量衰减加入 Delta 更新：

$$\boldsymbol{S}_t=\alpha_t\boldsymbol{S}_{t-1}(\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T})+\beta_t\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\tag{8.71}$$

$\alpha_t$ 小时可快速清理旧状态，接近 $1$ 时保留更多历史并主要靠 Delta 项定向更新。门控提供快速遗忘能力，Delta 规则提供针对特定键值关联的精细写入。

### 定义 (Gated DeltaNet 层的组成) @239

核心递推之外，查询、键、值先经线性投影、短因果卷积与 SiLU 激活，短卷积沿序列方向混合相邻词元信息；查询和键还要做 L2 归一化，以满足 Delta 规则对 $\boldsymbol{k}_t$ 的要求；$\alpha_t,\beta_t$ 由当前输入经线性投影映射到 $(0,1)$。输出经归一化后与由线性投影和 SiLU 构成的输出门逐元素相乘，再经线性投影得到该层输出。

### 命题 (KDA 的逐通道衰减) @239

KDA 在 GLA 的逐通道衰减上加入 Delta 规则：把 Gated DeltaNet 的标量 $\alpha_t$ 改为按键通道设置的向量 $\boldsymbol{\alpha}_t\in(0,1)^{D_k}$，先得

$$\bar{\boldsymbol{S}}_{t-1}=\boldsymbol{S}_{t-1}\mathrm{Diag}(\boldsymbol{\alpha}_t),\tag{8.72}$$

$$\boldsymbol{S}_t=\bar{\boldsymbol{S}}_{t-1}(\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T})+\beta_t\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T}.\tag{8.73}$$

不同键通道可拥有不同保留速度，再结合 Delta 项完成定向擦除与写入。Gated DeltaNet 与 KDA 的关系，正对应 Mamba-2 与 GLA 的关系：前者用标量衰减，后者用逐通道衰减。

### 命题 (状态更新规则与统一形式) @240

忽略归一化与实现细节，各模型可统一写成

$$\boldsymbol{S}_t=\boldsymbol{S}_{t-1}\boldsymbol{G}_t+\beta_t\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\qquad \boldsymbol{o}_t=\boldsymbol{S}_t\boldsymbol{q}_t,\tag{8.74}$$

其中状态转移矩阵 $\boldsymbol{G}_t$ 决定旧状态如何保留、衰减或擦除：线性注意力取 $\boldsymbol{I}$（只累加）、RetNet 取 $\gamma\boldsymbol{I}$、Mamba-2 取 $\alpha_t\boldsymbol{I}$、GLA 取 $\mathrm{Diag}(\boldsymbol{\alpha}_t)$、DeltaNet 取 $\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T}$，Gated DeltaNet 与 KDA 再分别叠加标量与逐通道衰减。

### 注 (线性注意力与精确注意力的混合堆叠) @240

固定状态压缩历史可能丢失细节并发生记忆碰撞，不能视为与全局注意力等价。实际模型通常把线性注意力层与少数注意力层交替堆叠：递推状态负责压缩历史，注意力层补充精确读取能力；Gated DeltaNet 层即替代 Transformer 块中的注意力子层，与前馈网络交替堆叠。

## 8.5.7 混合专家 @240

### 定义 (混合专家层) @240

MoE 在前馈层位置准备多个专家网络

$$\mathrm{Expert}_1,\ \mathrm{Expert}_2,\ \cdots,\ \mathrm{Expert}_E,\tag{8.75}$$

路由器根据当前输入产生门控分数 $\boldsymbol{g}(\boldsymbol{h})$ 并选取得分最高的 $k$ 个专家：

$$\mathrm{MoE}(\boldsymbol{h})=\sum_{e\in\mathrm{TopK}(\boldsymbol{g}(\boldsymbol{h}),k)}\alpha_e(\boldsymbol{h})\,\mathrm{Expert}_e(\boldsymbol{h}),\tag{8.76}$$

其中 $\alpha_e(\boldsymbol{h})$ 为归一化后的门控权重，其余专家在该位置不参与计算。

### 注 (MoE 的容量与计算解耦) @241

MoE 可以具有较大的总参数规模，而每个位置只激活少数专家，单次前向的计算量不必与总参数量同比增长，因而能在计算预算相对可控的前提下提高容量。它主要改造前馈层，注意力计算本身保持不变。

### 注 (专家负载不均衡与负载均衡损失) @241

路由器若总偏向少数专家，这些专家会过载，其余专家得不到充分训练。常见做法是在训练目标中加入负载均衡损失（Load Balancing Loss），鼓励各专家分到的词元数和路由概率趋于均匀。

### 注 (DeepSeekMoE 的专家设计) @241

DeepSeekMoE 把专家切分得很细，并设置少数始终参与计算的共享专家（Shared Expert）承载通用知识，让路由专家更专注于各自擅长的输入。
