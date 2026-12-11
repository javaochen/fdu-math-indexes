---
chapter: 2
chapter_title: 序列极限
section: "2.2"
section_title: 无穷大量, 无穷小量, Stolz公式
pages: "68–75"
---

## 无穷大量, 无穷小量 @68

### 定义 2.2.1 (无穷小量与无穷大量) @68

设 $\{a_n\}$ 为实数列。(i) 若 $\lim\limits_{n\to+\infty}a_n=0$，称 $\{a_n\}$ 为无穷小量。(ii) 若对任何 $M>0$，存在 $N\geqslant 1$，当 $n\geqslant N$ 时 $a_n>M$，称 $\{a_n\}$ 为正无穷大量，记 $\lim\limits_{n\to+\infty}a_n=+\infty$。(iii) 若 $\{-a_n\}$ 为正无穷大量，称 $\{a_n\}$ 为负无穷大量，记 $\lim\limits_{n\to+\infty}a_n=-\infty$。(iv) 若 $\{|a_n|\}$ 为正无穷大量，称 $\{a_n\}$ 为无穷大量，记 $\lim\limits_{n\to+\infty}a_n=\infty$。

### 注 (广义极限与发散) @68

$\lim a_n=+\infty$（$-\infty$ 或 $\infty$）时称 $\{a_n\}$ 的极限为 $+\infty$（$-\infty$ 或 $\infty$），但此时 $\{a_n\}$ 是发散的，在实数系中极限不存在；仅当 $\lim a_n=+\infty$ 或 $-\infty$ 时，才称 $\{a_n\}$ 在广义实数系中的极限存在。

## 小 o, 大 O, 等价, 同阶 @68

### 定义 2.2.2 (小 $o$、大 $O$、等价、同阶) @68

设 $\{a_n\},\{b_n\}$ 为实数列，当 $n$ 充分大时 $b_n\neq 0$。(i) 若 $\lim\limits_{n\to+\infty}\dfrac{a_n}{b_n}=0$，记 $a_n=o(b_n)$；若两者均为无穷小，称 $\{a_n\}$ 是 $\{b_n\}$ 的高阶无穷小，$\{b_n\}$ 是 $\{a_n\}$ 的低阶无穷小；均为无穷大时类似地称高阶、低阶无穷大。(ii) 若 $\left\{\dfrac{a_n}{b_n}\right\}$ 有界，记 $a_n=O(b_n)$。(iii) 若 $\lim\limits_{n\to+\infty}\dfrac{a_n}{b_n}=1$，记 $a_n\sim b_n$，称二者等价；若 $\lim\dfrac{a_n}{b_n}$ 存在且不为零，称二者同阶。

### 注 ($o(1)$ 与 $O(1)$) @69

利用上述记号，无穷小量可记作 $o(1)$，有界量可记作 $O(1)$。通常等价与同阶只用于 $\{a_n\}$ 与 $\{b_n\}$ 均为无穷大或均为无穷小的情形。

### 定理 2.2.1 (等价量替换) @69

设 $\{a_n\},\{b_n\},\{x_n\}$ 为实数列，$\lim\limits_{n\to+\infty}\dfrac{a_n}{b_n}=1$，$\ell$ 为有限数、$+\infty$、$-\infty$ 或 $\infty$。(i) 若 $\lim\limits_{n\to+\infty}a_nx_n=\ell$，则 $\lim\limits_{n\to+\infty}b_nx_n=\ell$。(ii) 若 $\lim\limits_{n\to+\infty}\dfrac{x_n}{a_n}=\ell$，则 $\lim\limits_{n\to+\infty}\dfrac{x_n}{b_n}=\ell$。

### 定理 2.2.2 (无穷小量乘有界量) @69

设实数列 $\{a_n\}$ 为无穷小量，$\{b_n\}$ 为有界量，则 $\{a_nb_n\}$ 为无穷小量。

## Stolz–Cesáro 定理 @69

### 定理 2.2.3 (Stolz–Cesàro 定理) @69

设 $\{x_n\},\{y_n\}$ 为实数列，若 (i) $\{y_n\}$ 严格单增；(ii) $\lim\limits_{n\to+\infty}y_n=+\infty$；(iii) $\lim\limits_{n\to+\infty}\dfrac{x_{n+1}-x_n}{y_{n+1}-y_n}=\ell$，其中 $\ell$ 可为有限数、$+\infty$ 或 $-\infty$，则

$$\lim_{n\to+\infty}\frac{x_n}{y_n}=\ell. \tag{2.2.1}$$

### 注 ($*/\infty$ 型) @70

定理对分子是否趋于无穷不作要求，故称其中的 $\dfrac{x_n}{y_n}$ 为 $\dfrac{*}{\infty}$ 型。习惯上也称此定理为 Stolz 定理或 Stolz 公式。

### 推论 2.2.4 @70

设 $\{x_n\}$ 为实数列。(i) 若 $\lim\limits_{n\to+\infty}(x_{n+1}-x_n)=\ell$，则 $\lim\limits_{n\to+\infty}\dfrac{x_n}{n}=\ell$；(ii) 若 $\lim\limits_{n\to+\infty}x_n=\ell$，则 $\lim\limits_{n\to+\infty}\dfrac{x_1+x_2+\cdots+x_n}{n}=\ell$，其中 $\ell$ 可为有限数、$+\infty$ 或 $-\infty$；(iii) 若 $\{x_n\}$ 为正数列且 $\lim\limits_{n\to+\infty}\dfrac{x_{n+1}}{x_n}=\ell$，则 $\lim\limits_{n\to+\infty}\sqrt[n]{x_n}=\ell$，其中 $\ell$ 可为有限数或 $+\infty$。

### 注 (极限的存在性) @71

计算极限时须说明存在性；若极限只在广义实数系中存在，须留意它与实数的区别：$L=2L$ 在 $L$ 为实数时蕴含 $L=0$，在 $L$ 为广义实数时只能推出 $L=0$ 或 $\pm\infty$。$\{y_n\}$ 严格单增且趋于 $+\infty$ 时，由差分商数列的极限可算 $\left\{\dfrac{x_n}{y_n}\right\}$ 而不必先证后者存在；反之则须先说明差分商的极限存在。

### 例 2.2.1 @71

设 $k$ 为自然数，计算 $\lim\limits_{n\to+\infty}\dfrac{1^k+2^k+\cdots+n^k}{n^{k+1}}$。方法：由 Stolz 定理化为 $\lim\limits_{n\to+\infty}\dfrac{n^k}{(n+1)^{k+1}-n^{k+1}}$，展开分母得 $\dfrac{1}{k+1}$。

### 例 2.2.2 @71

设 $\lim\limits_{n\to+\infty}a_n=a$，$\lim\limits_{n\to+\infty}b_n=b$，证明 $\lim\limits_{n\to+\infty}\dfrac{a_1b_n+a_2b_{n-1}+\cdots+a_nb_1}{n}=ab$。方法：写 $a_n=\alpha_n+a$、$b_n=\beta_n+b$，化归 $a=0$ 的情形，再用 Stolz 定理与夹逼准则。

### 例 2.2.3 @72

设数列 $\{x_n\}$ 使 $\{2x_{n+1}+x_n\}$ 收敛，证明 $\{x_n\}$ 收敛。方法：记 $\ell=\lim(2x_{n+1}+x_n)$，令 $y_n=x_n-\dfrac{\ell}{3}$，对 $\lim(-1)^ny_n$ 用 Stolz 定理得 $0$，故 $x_n\to\dfrac{\ell}{3}$。

### 定理 2.2.5 (Stolz 定理, $\dfrac{0}{0}$ 型) @73

设 $\{x_n\},\{y_n\}$ 为实数列，若 (i) $\{y_n\}$ 严格单调减少；(ii) $\lim\limits_{n\to+\infty}x_n=\lim\limits_{n\to+\infty}y_n=0$；(iii) $\lim\limits_{n\to+\infty}\dfrac{x_n-x_{n+1}}{y_n-y_{n+1}}=\ell$，其中 $\ell$ 可为有限数、$+\infty$ 或 $-\infty$，则

$$\lim_{n\to+\infty}\frac{x_n}{y_n}=\ell. \tag{2.2.8}$$

### 例 2.2.4 @73

设 $k$ 为正整数，计算 $\lim\limits_{n\to+\infty}\dfrac{(n+1)^{-k-1}+(n+2)^{-k-1}+\cdots+(2n)^{-k-1}}{n^{-k}}$。方法：先用夹逼准则知分子趋于 $0$，再用定理 2.2.5 取差分商，得 $\dfrac{1-2^{-k}}{k}$。
