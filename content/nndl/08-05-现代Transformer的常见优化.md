---
chapter: 8
chapter_title: 注意力机制与 Transformer
section: "8.5"
section_title: 现代Transformer的常见优化
pages: "224–241"
---

### 注 (现代 Transformer 优化的四类方向) @224

Transformer 既可以理解为一种具体的网络结构，也可以理解为一种组织序列计算的通用模板：先通过注意力在不同位置之间建立动态连接，再通过前馈网络对每个位置做非线性变换，最后借助残差连接和规范化稳定深层训练。随着模型深度、参数规模、上下文长度和服务并发量的增加，大语言模型还需要在这一模板上解决训练稳定性、计算开销和部署效率等问题，代表性优化可分为四类：

1. **块内结构优化**：改进规范化、残差路径和前馈层，提升训练稳定性与表示能力（第 8.5.1 节）；
2. **推断系统优化**：围绕 KV 缓存以及键值头的共享与压缩，减少自回归生成时的重复计算、显存占用和访存开销（第 8.5.2 节）；
3. **长上下文优化**：包括长度外推、精确注意力的高效实现、稀疏注意力和线性注意力，缓解长序列下的计算与存储瓶颈（第 8.5.3～8.5.6 节）；
4. **容量扩展**：以混合专家等方式，在计算预算相对可控的前提下扩大参数规模（第 8.5.7 节）。

## 8.5.1 训练稳定性与基本块演化 @225

### 命题 (块内结构：前规范化、RMSNorm 与门控前馈) @225

层规范化在块内的位置决定了两种结构。设子层输入为 $\boldsymbol{H}$、变换为 $f(\cdot)$，则

$$\text{Pre-Norm: }\ \boldsymbol{H}'=\boldsymbol{H}+f\big(\mathrm{norm}(\boldsymbol{H})\big),\qquad \text{Post-Norm: }\ \boldsymbol{H}'=\mathrm{norm}\big(\boldsymbol{H}+f(\boldsymbol{H})\big).\tag{8.37}$$

原始 Transformer 采用先残差相加再做层规范化的后规范化结构；大语言模型通常先把输入规范化再送入子层，形成前规范化（Pre-Norm）结构。规范化位于子层输入侧，通常有助于改善深层网络中的梯度传播与优化稳定性，因此更容易训练。层规范化还常被替换为更简洁的**均方根规范化**（RMSNorm）：它去掉均值中心化步骤，只用各分量的均方根对输入缩放，形式更简单，也更适合大规模实现。

前馈层则可通过更换激活函数或引入门控改进。GELU 用标准正态分布的累积分布函数 $\Phi$ 对输入加权，即 $\mathrm{GELU}(x)=x\Phi(x)$。现代模型中的一类常见改进是门控前馈网络，以门分支采用 Swish 的 SwiGLU 为例，

$$\mathrm{FFN}_{\mathrm{SwiGLU}}(\boldsymbol{z})=\boldsymbol{W}_2\big(\mathrm{swish}(\boldsymbol{W}_1\boldsymbol{z})\odot(\boldsymbol{W}_3\boldsymbol{z})\big),\tag{8.39}$$

其中 $\mathrm{swish}(x)=x\sigma(x)$ 为 $\beta=1$ 时的 Swish 函数，$\sigma$ 为 Logistic 函数，$\odot$ 表示按元素乘法。与普通两层前馈网络相比，这类结构通过额外的门分支调制信息流；在控制中间层宽度、使参数量和计算量大致可比的设定下，部分门控变体在实验中效果更好。一个典型的现代块可抽象为 $\boldsymbol{Z}=\boldsymbol{H}+\mathrm{SelfAttn}(\mathrm{norm}(\boldsymbol{H}))$、$\boldsymbol{H}'=\boldsymbol{Z}+\mathrm{FFN}_{\mathrm{gated}}(\mathrm{norm}(\boldsymbol{Z}))$。这些改动只调整块内的信息流路径，标准自注意力的渐近复杂度通常保持不变。

## 8.5.2 推断系统优化 @226

### 算法 (推断优化：KV 缓存、增量解码与键值头压缩) @227

训练与推断的瓶颈不同：训练时目标序列已知，通常用教师强制并行送入整段序列，主要瓶颈是长序列激活存储、注意力矩阵计算和反向传播开销；推断时按自回归方式逐词元生成，虽不反向传播，但要重复执行大量小步前向计算，因此更关注单步延迟、显存占用和访存带宽。为避免重复计算，推断时把历史词元在各层的键和值保存下来，称为 **KV 缓存**（KV Cache）；训练时整段序列并行计算，一般不需要缓存。推断通常分为两个阶段：**前缀填充**（Prefill）把整段上下文送入模型、算出各层历史键值并写入缓存，序列较长、并行度较高，接近训练时的矩阵计算模式；**逐词元解码**（Decode）每生成一个新词元只让当前查询与历史缓存交互，单步计算量小，但高度依赖缓存的读取效率，更受显存带宽和缓存管理方式影响。

**增量解码**（Incremental Decoding）只需计算当前词元的 $\boldsymbol{q}_t^{(l)},\boldsymbol{k}_t^{(l)},\boldsymbol{v}_t^{(l)}$ 并追加到缓存，

$$\bar{\boldsymbol{K}}_{1:t}^{(l)}=[\bar{\boldsymbol{K}}_{1:(t-1)}^{(l)},\boldsymbol{k}_t^{(l)}],\qquad \bar{\boldsymbol{V}}_{1:t}^{(l)}=[\bar{\boldsymbol{V}}_{1:(t-1)}^{(l)},\boldsymbol{v}_t^{(l)}],\tag{8.42}$$

再以 $\boldsymbol{h}_t^{(l)}=\mathrm{Att}(\boldsymbol{q}_t^{(l)},\bar{\boldsymbol{K}}_{1:t}^{(l)},\bar{\boldsymbol{V}}_{1:t}^{(l)})$ 得到当前状态。缓存已存在时，单个新词元的注意力计算量约为 $O(TD_k+TD_v)$，代价是缓存随上下文长度线性增长：$L$ 层、每层 $M$ 个头的模型缓存 $T$ 个词元需保存 $LTM(D_k+D_v)$ 个数值。

降低缓存开销的一条思路是让多个查询头共享键值。**分组查询注意力**（Grouped-Query Attention，GQA）把 $M$ 个查询头划分为 $G$ 组（$G\leqslant M$，通常要求 $G$ 整除 $M$），同组查询头共享键和值：

$$\mathrm{head}_m=\mathrm{Att}(\boldsymbol{Q}_m,\boldsymbol{K}_{g(m)},\boldsymbol{V}_{g(m)}).\tag{8.45}$$

当 $G=M$ 时 GQA 退化为标准多头注意力，当 $G=1$ 时所有查询头共享同一组键值，即多查询注意力（MQA）；GQA 只需为 $G$ 组保存键值，KV 缓存降为标准多头的 $G/M$。另一条思路是压缩键值的表示：**多头潜在注意力**（MLA）从隐状态得到一个各头共享的低维潜在向量，再通过升维投影生成各头的键和值；推断时键和值的内容分量所用上投影可分别吸收进查询投影和输出投影，因而只需缓存压缩表示；结合 RoPE 时采用解耦的位置分量，并单独缓存相应的位置键。

## 8.5.3 长度外推 @228

### 命题 (长度外推：ALiBi、位置插值、YaRN) @228

大语言模型通常在有限长度上预训练，使用时却要处理更长输入。**长度外推**（Length Extrapolation）指模型在超过训练序列长度的输入上仍能保持有效建模的能力。自注意力本身可处理不同长度，但位置表示未必泛化：超出可学习绝对位置编码表后就没有对应向量；RoPE 虽能为任意位置计算旋转矩阵，也不保证模型能有效利用这些位置——一些低频分量在训练长度内尚未转满一圈，更长位置和相对距离会使其进入训练时未覆盖的相位范围。**ALiBi**（线性偏置注意力）不使用任何位置向量，只在每个注意力头的打分中加入一个与距离成正比的惩罚项，是式 (8.21) 相对位置偏置的特例：

$$s_{j,t}=\frac{\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t}{\sqrt{D_k}}-m_h(t-j),\qquad j\leqslant t,\tag{8.46}$$

其中 $t-j$ 为查询与键的距离，$m_h>0$ 为第 $h$ 个头的斜率；头数 $M$ 为 $2$ 的整数次幂时取几何数列 $m_h=2^{-8h/M}$（8 个头时依次为 $1/2,1/4,\cdots,1/256$）。斜率大的头更偏向近处，斜率小的头对远处位置的惩罚较弱。由于偏置对任意距离都按同一线性规则给出，ALiBi 不受固定位置编码表的长度限制，但更长距离仍会带来训练时未见过的偏置数值；在内容相关性分数相近时，线性惩罚使远处位置的权重随距离衰减。

**位置插值**（Position Interpolation，PI）针对已用 RoPE 训练的模型，不改结构，而把更长的位置线性压缩回训练时见过的范围。设训练长度 $L$、目标长度 $L'=\kappa L$（$\kappa>1$），把位置 $t$ 处的旋转矩阵换成 $\boldsymbol{R}_{t/\kappa}$，相当于把每个频率 $\theta_i$ 缩小为 $\theta_i/\kappa$。当 $t$ 取遍 $[0,L')$ 时 $t/\kappa$ 始终落在 $[0,L)$ 内，避免旋转角范围随序列长度继续扩大；但 $t/\kappa$ 可以是非整数，且相邻位置的相位差由 $\theta_i$ 缩为 $\theta_i/\kappa$，模型通常需要微调来适应。

**YaRN** 指出各频率分量对位置变化的响应不同，应对不同频段采用不同策略。记第 $i$ 个二维子空间的波长与训练长度内转过的圈数为

$$\lambda_i=\frac{2\pi}{\theta_i},\qquad r_i=\frac{L}{\lambda_i}=\frac{L\theta_i}{2\pi}.\tag{8.48}$$

$r_i$ 较小时该分量只经历少量旋转，应压缩频率以限制扩展后的相位范围；$r_i$ 很大时已多次旋转，可保留原频率以维持局部位置分辨率；介于两者之间则部分插值。用分段线性函数 $\gamma(r)$（$r\leqslant\alpha$ 取 $0$，$r\geqslant\beta$ 取 $1$，中间线性过渡）控制保留比例，频率改为 $\theta_i'=(1-\gamma(r_i))\theta_i/\kappa+\gamma(r_i)\theta_i$（原论文在 LLaMA 系列上的经验设置为 $\alpha=1$、$\beta=32$）。由于旋转频率在各位置间共享，仍有 $(\boldsymbol{q}_t')^{\mathsf T}\boldsymbol{k}_j'=\tilde{\boldsymbol{q}}_t^{\mathsf T}\boldsymbol{R}_{j-t}'\tilde{\boldsymbol{k}}_j$，即只改变不同频段对应的位置尺度。此外 YaRN 还做**注意力温度修正**：长序列中一个查询要在更多键之间分配权重，Softmax 分母增大会稀释原有相关位置的注意力，故令 $s_{j,t}^{\mathrm{YaRN}}=(\boldsymbol{k}_j')^{\mathsf T}\boldsymbol{q}_t'/(\tau\sqrt{D_k})$；$\tau<1$ 时分数间差距被放大、分布更集中，可补偿这种稀释，经验取 $c(\kappa)=1+0.1\ln\kappa$、$\tau=c(\kappa)^2$。分频段插值和温度修正本身不引入新的可学习参数，可用于不更新权重的上下文扩展；若要获得更稳定的长上下文能力，通常还需用长序列数据继续训练。

## 8.5.4 FlashAttention @231

### 算法 (FlashAttention：IO 感知的精确注意力) @231

现代加速器采用多级存储层次：计算核心附近的寄存器和片上 SRAM 容量很小，但延迟低、带宽高；片外 HBM 容量较大，模型参数和大部分中间结果存放其中，访问代价更高。注意力计算的效率不仅取决于乘加次数，也取决于数据在这些层级之间搬运的次数。朴素实现先显式构造相关性矩阵 $\boldsymbol{S}=\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}/\sqrt{D_k}$，再按列 Softmax，最后与 $\boldsymbol{V}$ 相乘；处理长序列时 $T\times T$ 的中间结果需要在 HBM 与 SRAM 之间反复读写，访存开销可能成为主要瓶颈。

FlashAttention 是一种 IO 感知的精确注意力算法，其关键是**按块加载与算子融合**：把查询、键和值分成小块，在片上 SRAM 中完成注意力的全部计算，只把输出和必要的统计量写回 HBM。困难在于 Softmax 的分母是一个查询对全部键的指数和，常规做法必须等全部分数算完才能归一化。为此采用**在线 Softmax**：对每个查询维护已扫描部分的最大分数 $m$、指数和 $\ell$ 与未归一化输出 $\tilde{\boldsymbol{h}}$，读入一个新键值块 $\mathcal{B}$ 时先求 $m'=\max(m,\max_{j\in\mathcal{B}}s_{j,t})$，再把旧累积量整体乘以 $\exp(m-m')$ 换算到新基准并累加新块的贡献：

$$\ell'=\exp(m-m')\ell+\sum_{j\in\mathcal{B}}\exp(s_{j,t}-m'),\qquad \tilde{\boldsymbol{h}}'=\exp(m-m')\tilde{\boldsymbol{h}}+\sum_{j\in\mathcal{B}}\exp(s_{j,t}-m')\boldsymbol{v}_j.\tag{8.57}$$

扫描完全部键值块后 $\boldsymbol{h}_t=\tilde{\boldsymbol{h}}/\ell$ 即完整输出；整个过程指数项始终不超过 $1$，也不需要保存完整的注意力权重。

FlashAttention 只改变计算顺序和存储方式，不改变全连接注意力的数学定义（有限精度下可能有微小舍入差异，但不属于稀疏或低秩近似）。它没有减少精确注意力的乘加次数，但分块、在线 Softmax 和算子融合减少了 HBM 访问以及中间结果的读写等待。除输入输出外，前向传播只需为每个查询保存 Softmax 统计量，反向传播时据此重新计算局部打分和权重，因此额外中间状态由 $O(T^2)$ 降为 $O(T)$。若片上 SRAM 容量为 $M_{\mathrm{SRAM}}$ 且 $D_k=D_v=D$，两级存储模型下标准实现的 HBM 访问量为 $\Theta(TD+T^2)$，FlashAttention 为 $\Theta(T^2D^2/M_{\mathrm{SRAM}})$；常见头维度和 SRAM 容量下 $D^2$ 远小于 $M_{\mathrm{SRAM}}$，故后者访问量少得多。FlashAttention-2 改为扫描完后再统一相除，省去逐块除法并改进了 GPU 上的并行划分。

## 8.5.5 稀疏注意力 @233

### 定义 (稀疏注意力) @233

全连接注意力让每个查询与全部键交互，稀疏注意力（Sparse Attention）为第 $t$ 个查询只保留一个位置子集 $\mathcal{N}_t$，其余位置的权重直接置零：

$$\boldsymbol{h}_t=\sum_{j\in\mathcal{N}_t}\frac{\exp(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t/\sqrt{D_k})}{\sum_{i\in\mathcal{N}_t}\exp(\boldsymbol{k}_i^{\mathsf T}\boldsymbol{q}_t/\sqrt{D_k})}\boldsymbol{v}_j.\tag{8.59}$$

在保留的位置上计算仍是标准 Softmax 注意力；若每个查询最多保留 $n$ 个位置（$n\ll T$），表示维度固定时计算量从 $O(T^2)$ 降为 $O(Tn)$。不同方法区别在于如何确定 $\mathcal{N}_t$：一类按位置事先规定连接模式，最简单的**滑动窗口注意力**让第 $t$ 个查询只关注最近至多 $w$ 个位置，即 $\mathcal{N}_t=\{\max(1,t-w+1),\cdots,t\}$，单层感受野至多为 $w$，堆叠 $L$ 层后信息最远可传播约 $Lw$ 个位置，其 KV 缓存也只需保存最近 $w$ 个位置；另一类按内容**动态选择**，先用轻量打分模块（索引器）估计哪些位置与当前查询相关，再只在选出的位置上计算注意力，主注意力计算量降为 $O(Tn)$，索引器本身仍随 $T$ 平方增长但结构轻量。动态选择通常仍需保存全部 KV 缓存以供挑选，主要节省的是计算量和读取量。稀疏注意力的代价是被跳过的位置完全不可见，效果取决于连接模式或打分模块能否覆盖真正重要的位置。

## 8.5.6 线性注意力 @234

### 命题 (线性注意力：结合顺序与因果递推) @234

标准自注意力的平方代价来自 Softmax：指数函数作用在点积 $\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t$ 上，查询和键无法拆开计算，$T$ 个查询合起来就是一个 $T\times T$ 的权重矩阵。线性注意力（Linear Attention）去掉指数函数和归一化分母，直接用点积作为权重：

$$\boldsymbol{o}_t=\sum_{j=1}^{T}(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t)\boldsymbol{v}_j=\sum_{j=1}^{T}\boldsymbol{v}_j\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t=\Big(\sum_{j=1}^{T}\boldsymbol{v}_j\boldsymbol{k}_j^{\mathsf T}\Big)\boldsymbol{q}_t.\tag{8.61}$$

中间结果 $\sum_j\boldsymbol{v}_j\boldsymbol{k}_j^{\mathsf T}$ 是 $D_v\times D_k$ 矩阵，由所有查询共享、只需计算一次。两种注意力的差别体现在矩阵乘法的结合顺序上：Softmax 注意力为 $\boldsymbol{V}\operatorname{softmax}(\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}/\sqrt{D_k})$，先算 $T\times T$ 的 $\boldsymbol{K}^{\mathsf T}\boldsymbol{Q}$，计算量 $O(T^2(D_k+D_v))$；线性注意力为 $\boldsymbol{V}(\boldsymbol{K}^{\mathsf T}\boldsymbol{Q})=(\boldsymbol{V}\boldsymbol{K}^{\mathsf T})\boldsymbol{Q}$，先算 $D_v\times D_k$ 的 $\boldsymbol{V}\boldsymbol{K}^{\mathsf T}$，计算量 $O(TD_kD_v)$，在 $D_k,D_v$ 与序列长度无关时随 $T$ 线性增长，"线性注意力"由此得名。

去掉 Softmax 后权重可正可负，输出也不再是值向量的加权平均。早期线性注意力保留归一化分母，先用非负特征映射 $\phi(\cdot)$ 变换查询和键再计算 $\phi(\boldsymbol{k}_j)^{\mathsf T}\phi(\boldsymbol{q}_t)$，如线性 Transformer 取 $\phi(\boldsymbol{x})=\mathrm{ELU}(\boldsymbol{x})+1$；Performer 则设计随机特征映射，使 $\phi(\boldsymbol{k})^{\mathsf T}\phi(\boldsymbol{q})$ 的期望等于 Softmax 核。目前大语言模型中的线性注意力不再追求逼近 Softmax：查询和键经投影（有时再加激活和 L2 归一化）后直接做点积，去掉分母，改在输出端加规范化来稳定数值。

### 命题 (因果线性注意力与固定状态的局限) @236

在自回归模型中第 $t$ 个位置只能看到前 $t$ 个键值对，把求和上限改为 $t$，记 $\boldsymbol{S}_t=\sum_{j=1}^{t}\boldsymbol{v}_j\boldsymbol{k}_j^{\mathsf T}\in\mathbb{R}^{D_v\times D_k}$，则因果线性注意力有递推形式

$$\boldsymbol{S}_t=\boldsymbol{S}_{t-1}+\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\qquad \boldsymbol{o}_t=\boldsymbol{S}_t\boldsymbol{q}_t,\tag{8.64}$$

其中 $\boldsymbol{S}_0=0$：每读入一个词元，用外积把当前键值对写入状态，再用当前查询从状态中读出输出。状态大小固定为 $D_v\times D_k$，而 Softmax 注意力在解码时要保存全部历史键和值，KV 缓存随 $t$ 线性增长。"固定大小的状态加逐步更新"正是循环神经网络的结构，因此因果线性注意力可以看作以矩阵为隐状态的循环网络（非因果形式中每个输出都依赖全部位置，不具有这种递推结构）。训练时各位置的前缀长度不同，无法用一次矩阵乘法得到全部 $\boldsymbol{S}_t$，常用分块并行算法：块内按并行形式计算、只需构造 $C\times C$ 的局部权重矩阵，块间按递推形式传递状态，总计算量仍随 $T$ 线性增长；推断时则逐词元递推。

固定状态的代价是三条固有限制。**容量有限**：用第 $i$ 个键读取时 $\boldsymbol{S}_t\boldsymbol{k}_i=\sum_{j\leqslant t}(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{k}_i)\boldsymbol{v}_j$，若各键是两两正交的单位向量则恰好读出 $\boldsymbol{v}_i$，否则其他值向量会按内积比例混入；而 $\mathbb{R}^{D_k}$ 中至多有 $D_k$ 个两两正交的向量，序列较长时键之间必然相互串扰，形成记忆碰撞。**只写不擦**：递推中只有加法，旧关联一直保留，既不会随时间淡出，也不能被有针对性地改写。**权重平缓**：去掉指数函数后注意力权重通常比 Softmax 平缓，难以把注意力集中到少数位置。实验也表明状态越小，模型从上下文准确回忆信息的能力越弱，在检索、复制一类任务上明显不如 Softmax 注意力。

### 命题 (状态更新规则：衰减、Delta 规则与统一形式) @237

最直接的遗忘方式是在写入新关联前先把旧状态乘以小于 $1$ 的衰减因子。RetNet 采用固定衰减：

$$\boldsymbol{S}_t=\gamma\boldsymbol{S}_{t-1}+\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\qquad \boldsymbol{o}_t=\boldsymbol{S}_t\boldsymbol{q}_t,\tag{8.65}$$

$\gamma\in(0,1)$ 为超参数，展开得 $\boldsymbol{o}_t=\sum_{j=1}^{t}\gamma^{t-j}(\boldsymbol{k}_j^{\mathsf T}\boldsymbol{q}_t)\boldsymbol{v}_j$，即越久远的信息权重越小，不同头可取不同衰减率。这种衰减与输入内容无关，无法适应话题切换（希望尽快清空）与长程保留（希望几乎不衰减）这两种相反需求。后续模型因此让衰减因子由当前输入计算，区别在粒度：**Mamba-2** 用随输入变化的标量 $\alpha_t\in(0,1)$，$\boldsymbol{S}_t=\alpha_t\boldsymbol{S}_{t-1}+\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T}$，展开后固定的 $\gamma^{t-j}$ 变成沿途各步衰减因子的乘积；**门控线性注意力**（GLA）把衰减细化到键的每个通道，$\boldsymbol{S}_t=\boldsymbol{S}_{t-1}\mathrm{Diag}(\boldsymbol{\alpha}_t)+\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T}$，右乘对角矩阵相当于把状态第 $i$ 列（即通过键的第 $i$ 个分量写入的信息）乘以 $\alpha_{t,i}$，于是有的通道长期保存、有的通道快速更新。

累加更新只写不擦，衰减又只能对整个状态或按通道成批削弱，都不能针对某一条关联。**Delta 规则**（Delta Rule，又称 Widrow–Hoff 规则）把状态看作联想记忆表，写入前先用当前键读取旧记忆 $\hat{\boldsymbol{v}}_t=\boldsymbol{S}_{t-1}\boldsymbol{k}_t$，只把误差写回：

$$\boldsymbol{S}_t=\boldsymbol{S}_{t-1}+\beta_t(\boldsymbol{v}_t-\hat{\boldsymbol{v}}_t)\boldsymbol{k}_t^{\mathsf T}=\boldsymbol{S}_{t-1}(\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T})+\beta_t\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\tag{8.69}$$

$\beta_t\in(0,1)$ 控制沿当前键方向的写入强度。这相当于以 $\beta_t$ 为学习率对损失 $\tfrac12\|\boldsymbol{S}\boldsymbol{k}_t-\boldsymbol{v}_t\|^2$ 做一步梯度下降：状态把"键 $\boldsymbol{k}_t$ 对应值 $\boldsymbol{v}_t$"当作回归样本在线学习，记忆中已有的部分不再重复写入（对比之下，普通累加更新相当于对线性损失 $-\boldsymbol{v}_t^{\mathsf T}\boldsymbol{S}\boldsymbol{k}_t$ 做梯度下降，无论记忆中已有什么都照加不误）。设 $\|\boldsymbol{k}_t\|_2=1$，取 $\beta_t=1$ 时 $\boldsymbol{S}_t\boldsymbol{k}_t=\boldsymbol{v}_t$，当前键的旧值被新值替换，与 $\boldsymbol{k}_t$ 正交的键读出不受影响，因而更接近对一条已有记录的定向替换；该单位范数条件下 $\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T}$ 的特征值都落在 $(0,1]$ 内，旧状态不会被放大。但 Delta 规则只改写当前键方向上的关联，不擅长在上下文切换时迅速清理大量旧信息，而整体衰减恰好相反，两者因此被组合：**门控 Delta 网络**（Gated DeltaNet）在 Delta 更新上加入 Mamba-2 的标量衰减，

$$\boldsymbol{S}_t=\alpha_t\boldsymbol{S}_{t-1}(\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T})+\beta_t\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\tag{8.71}$$

$\alpha_t$ 小时可快速清理旧状态，接近 $1$ 时保留更多历史并主要靠 Delta 项定向更新；**KDA** 则在此基础上把 $\alpha_t$ 换成逐通道向量 $\boldsymbol{\alpha}_t\in(0,1)^{D_k}$。忽略归一化与实现细节，这些模型可统一写成

$$\boldsymbol{S}_t=\boldsymbol{S}_{t-1}\boldsymbol{G}_t+\beta_t\boldsymbol{v}_t\boldsymbol{k}_t^{\mathsf T},\qquad \boldsymbol{o}_t=\boldsymbol{S}_t\boldsymbol{q}_t,\tag{8.74}$$

其中状态转移矩阵 $\boldsymbol{G}_t$ 决定旧状态如何保留、衰减或擦除：线性注意力取 $\boldsymbol{I}$（只累加）、RetNet 取 $\gamma\boldsymbol{I}$、Mamba-2 取 $\alpha_t\boldsymbol{I}$、GLA 取 $\mathrm{Diag}(\boldsymbol{\alpha}_t)$、DeltaNet 取 $\boldsymbol{I}-\beta_t\boldsymbol{k}_t\boldsymbol{k}_t^{\mathsf T}$，Gated DeltaNet 与 KDA 再分别叠加标量与逐通道衰减。由于固定状态压缩历史可能丢失细节并发生记忆碰撞，实际模型通常把线性注意力层与少数注意力层交替堆叠：递推状态负责压缩历史，注意力层补充精确读取能力。

## 8.5.7 混合专家 @240

### 定义 (混合专家) @240

**混合专家**（Mixture of Experts，MoE）提供了一种容量扩展方式：在前馈层位置准备多个专家网络，再由路由器（Router）根据当前输入选择其中少数几个参与计算。若某位置的输入表示为 $\boldsymbol{h}$，路由器产生门控分数 $\boldsymbol{g}(\boldsymbol{h})$ 并选出得分最高的 $k$ 个专家，则

$$\mathrm{MoE}(\boldsymbol{h})=\sum_{e\in\mathrm{TopK}(\boldsymbol{g}(\boldsymbol{h}),k)}\alpha_e(\boldsymbol{h})\,\mathrm{Expert}_e(\boldsymbol{h}),\tag{8.76}$$

其中 $\alpha_e(\boldsymbol{h})$ 为归一化后的门控权重，其余专家在该位置不参与计算。MoE 因此可以具有较大的总参数规模，而每个位置只激活少数专家，单次前向的计算量不必与总参数量同比增长；它主要改造前馈层，注意力计算本身保持不变。

MoE 也带来专家负载不均衡、路由不稳定和多设备通信开销等问题：路由器若总偏向少数专家，这些专家会过载，其余专家得不到充分训练。常见做法是在训练目标中加入**负载均衡损失**（Load Balancing Loss），鼓励各专家分到的词元数和路由概率趋于均匀；DeepSeekMoE 则把专家切分得很细，并设置少数始终参与计算的共享专家（Shared Expert）承载通用知识，让路由专家更专注于各自擅长的输入。
