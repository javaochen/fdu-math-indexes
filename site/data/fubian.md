# 复变函数

作者：邱维元、沈维孝、王珺

源文件：复变函数_2025_cropped.pdf

> 本文件由数学命题索引自动生成，包含正文陈述与已录入习题；习题可能尚未完全录入。

## 第1章 复数和复变函数

### 1.1 复数和复平面（p1–6）

**定义 (复数)** @1

在初等代数中，我们已经以如下方式引进了复数。记 $\mathbb{R}$ 为实数全体，引入符号 $\mathrm{i}$ 作为方程 $x^2+1=0$ 的一个根，即满足 $\mathrm{i}^2=-1$。对任意给定的实数 $x,y\in\mathbb{R}$，称代数式 $x+\mathrm{i}y$ 为一个**复数**，通常用字母 $z$ 表示复数 $x+\mathrm{i}y$，即 $z=x+\mathrm{i}y$。其中 $\mathrm{i}$ 称为**虚数单位**，$x,y$ 分别称为复数 $z$ 的**实部**和**虚部**，分别记为 $\operatorname{Re}z$ 和 $\operatorname{Im}z$。两个复数相等当且仅当它们的实部和虚部都相等，特别地，复数 $z=0$ 当且仅当其实部和虚部都为 $0$。实数是虚部为 $0$ 的复数，实部为 $0$ 的非零复数称为**纯虚数**。复数全体记为 $\mathbb{C}$。

对两个复数 $z=x+\mathrm{i}y,\ w=u+\mathrm{i}v$（这里 $x,y,u,v\in\mathbb{R}$；以后，若说 $z=x+\mathrm{i}y$ 是复数，总假定 $x,y\in\mathbb{R}$ 而不再另加说明），它们的四则运算即为将它们视作两个代数式的四则运算，但此时 $\mathrm{i}^2=-1$，运算结果中出现的 $\mathrm{i}^2$ 均应用 $-1$ 替代。具体地，$$z\pm w=(x\pm u)+\mathrm{i}(y\pm v),$$$$zw=(xu-yv)+\mathrm{i}(xv+yu).$$如果 $w\neq0$，则$$\frac{z}{w}=\frac{x+\mathrm{i}y}{u+\mathrm{i}v}=\frac{(x+\mathrm{i}y)(u-\mathrm{i}v)}{(u+\mathrm{i}v)(u-\mathrm{i}v)}=\frac{xu+yv}{u^2+v^2}+\mathrm{i}\frac{yu-xv}{u^2+v^2}.$$易验证，复数的加法、乘法满足交换律、结合律以及乘法对加法的分配律。复数全体 $\mathbb{C}$ 构成一个数域，称为**复数域**。

**注 (复数域不是有序域)** @1

实数域 $\mathbb{R}$ 是一个有序域。两个不同的实数 $a,b$ 具有大小关系，即 $a<b$ 或者 $b<a$，称为**序关系**。这种序关系符合如下自然的法则：对 $a,b,c\in\mathbb{R}$，

（1）如果 $a\neq b$，则 $a<b$，$b<a$ 两者之一成立；

（2）如果 $a<b$，$b<c$，则 $a<c$；

（3）如果 $a<b$，则 $a+c<b+c$；

（4）如果 $a<b$ 且 $c>0$，则 $ac<bc$。

但是，复数域 $\mathbb{C}$ 不是一个有序域，即在复数域上无法定义满足上面四条法则的序关系。事实上，若 $\mathbb{C}$ 上可定义这样的序关系，由 $\mathrm{i}\neq0$ 及法则（1），必有 $\mathrm{i}>0$ 或 $\mathrm{i}<0$ 之一成立；再由法则（3）（4）可知两种情形均导出矛盾。因此，对两个复数 $z,w$，不应随意使用 $z<w$，$z\leq w$ 等不等号，除非 $z,w$ 都是实数。在本教材中，如果出现不等号（即 $>,<,\geq,\leq$ 等，不含 $\neq$），均约定不等号两端都是实数而不另作说明，如 $z>0$ 表示 $z$ 是一个正实数。

**定义 (共轭复数)** @2

虚数单位 $\mathrm{i}$ 是方程 $x^2+1=0$ 的一个根，则 $-\mathrm{i}$ 也是 $x^2+1=0$ 的根，$\mathrm{i}$ 和 $-\mathrm{i}$ 成对出现。对复数 $z=x+\mathrm{i}y$，称与之对应的复数 $\overline{z}=x-\mathrm{i}y$ 为 $z$ 的**共轭复数**，或称 $\overline{z}$ 是复数 $z$ 的**共轭**。引入共轭复数后，复数 $z=x+\mathrm{i}y$ 的实部和虚部分别可表示为$$x=\operatorname{Re}z=\frac{z+\overline{z}}{2},\qquad y=\operatorname{Im}z=\frac{z-\overline{z}}{2\mathrm{i}}.\tag{1.1}$$

**定义 (复数的模)** @2

对复数 $z=x+\mathrm{i}y$，称$$|z|=\sqrt{x^2+y^2}$$为复数 $z$ 的**模**或**绝对值**。这是实数绝对值在复数域上的推广，当一个复数是实数时，其模即为实数的绝对值，而纯虚数的模是虚部的绝对值，特别地 $|\mathrm{i}|=1$。显然，$z=0$ 当且仅当 $|z|=0$。

**命题 (共轭与模的性质)** @2

复数的共轭有如下基本性质：对 $w,z\in\mathbb{C}$，$$\overline{\overline{z}}=z,\qquad \overline{z\pm w}=\overline{z}\pm\overline{w},\qquad \overline{zw}=\overline{z}\,\overline{w},\qquad \overline{(z/w)}=\overline{z}/\overline{w}\ \ (\text{若 }w\neq0).\tag{1.2}$$复数的模有如下基本性质：对 $z,w\in\mathbb{C}$，成立$$|z|^2=z\overline{z},\qquad |z|=|\overline{z}|,\tag{1.3}$$$$|\operatorname{Re}z|\leq|z|,\qquad |\operatorname{Im}z|\leq|z|,\tag{1.4}$$以及$$|zw|=|z||w|,\qquad |z/w|=|z|/|w|\ \ (\text{若 }w\neq0).\tag{1.5}$$这些性质可以很容易地由定义直接验证。其中 (1.3) 的第一式在涉及复数模的计算时非常有用。

**例 1.1 (三角不等式)** @3

设 $z,w\in\mathbb{C}$，则$$|z+w|\leq|z|+|w|.\tag{1.6}$$不等式成为等式的充要条件是 $z\overline{w}\geq0$。

**注**：由三角不等式和 (1.4)，对 $z=x+\mathrm{i}y,\ w=u+\mathrm{i}v$，则有$$\max\{|x-u|,|y-v|\}\leq|z-w|\leq|x-u|+|y-v|.\tag{1.7}$$

**例 1.2** @3

设复数 $c$ 满足 $|c|<1$，证明：$$\left|\frac{z-c}{1-\overline{c}z}\right| \begin{cases} <1, & \text{当 }|z|<1;\\ =1, & \text{当 }|z|=1;\\ >1, & \text{当 }|z|>1, \end{cases}$$其中 $1-\overline{c}z\neq0$。

**定义 (复数域的有序对构造)** @4

上述复数的定义是一种形式定义。$\mathrm{i}$ 是人为引入的，$x+\mathrm{i}y$ 中形式上的加法和乘法的确切含义并不明确。历史上，尽管 $\mathrm{i}=\sqrt{-1}$ 早已引入并广泛应用于形式计算，但人们对 $\mathrm{i}$ 是否是一个真实的数一直保持怀疑，而将含有 $\mathrm{i}$ 的数称为"虚数"，直到 1800 年前后，Gauss 等将复数和平面上的点对应，复数作为数才被真正接受。事实上，复数也可按如下方式定义。

考虑实二维欧氏空间 $\mathbb{R}^2=\{(x,y):x,y\in\mathbb{R}\}$，在 $Oxy$ 直角坐标系下，它表示一个平面，$(x,y)$ 是平面中的点。在 $\mathbb{R}^2$ 上引入加法和乘法运算如下：设 $(x,y),(u,v)$ 为 $\mathbb{R}^2$ 中两个元素，定义$$(x,y)+(u,v)=(x+u,y+v);\tag{1.8}$$$$(x,y)(u,v)=(xu-yv,xv+yu).$$(1.8) 右端的运算是有确切意义的实数运算。直接验证可知：

（1）上述加法和乘法满足交换律、结合律和乘法对加法的分配律。

（2）加法有零元素 $(0,0)$：$(x,y)+(0,0)=(x,y)$，从而 $(x,y)$ 有负元素 $-(x,y)=(-x,-y)$，即满足 $(x,y)+(-x,-y)=(0,0)$。由此，有减法 $(u,v)-(x,y)=(u-x,v-y)$。

（3）乘法有单位元素 $(1,0)$：$(x,y)(1,0)=(x,y)$，从而非零元素 $(x,y)$ 有逆元素（倒数）$(x,y)^{-1}=(x/r^2,-y/r^2)$，其中 $r^2=x^2+y^2$，即满足 $(x,y)(x/r^2,-y/r^2)=(1,0)$。由此，有除法 $(u,v)/(x,y)=(u,v)(x,y)^{-1}=((ux+vy)/r^2,(vx-uy)/r^2)$。

定义了上述加法和乘法后的 $\mathbb{R}^2$ 称为**复数域**，并将其改记为 $\mathbb{C}$，其中的元素 $(x,y)$ 称为**复数**，记为 $z=(x,y)$。

上述加法和乘法在 $(\mathbb{R},0)=\{(x,0):x\in\mathbb{R}\}$ 上是封闭的，即 $(x,0)+(u,0)=(x+u,0)\in(\mathbb{R},0)$，$(x,0)(u,0)=(xu,0)\in(\mathbb{R},0)$。$(\mathbb{R},0)$ 也是一个数域。在自然的对应 $(x,0)\leftrightarrow x$ 下，数域 $(\mathbb{R},0)$ 和实数域 $\mathbb{R}$ 完全相同。因此，可将 $(\mathbb{R},0)$ 和 $\mathbb{R}$ 等同，并记 $(x,0)=x$。注意到元素 $(0,1)$ 满足 $(0,1)(0,1)=(-1,0)=-1$，记 $\mathrm{i}=(0,1)$，则有 $\mathrm{i}^2=-1$，且 $(0,y)=(0,1)(y,0)=\mathrm{i}y$。故对任意 $(x,y)\in\mathbb{C}$，$$(x,y)=(x,0)+(0,1)(y,0)=x+\mathrm{i}y.\tag{1.9}$$这就回到了一开始引入的复数记号，此时，符号 $\mathrm{i}$ 以及 $x+\mathrm{i}y$ 中的乘法和加法都有了确切的含义。

**注 (复平面的几何表示)** @5

由此，复数域 $\mathbb{C}$ 实际上就是赋予了上述加法和乘法的实二维欧氏空间 $\mathbb{R}^2$，也即 $Oxy$ 平面，这个平面称为**复平面**，仍记为 $\mathbb{C}$。复平面 $\mathbb{C}$ 中的每个点代表一个复数，而每个复数也代表复平面中的一个点，复数既可以用 $z=x+\mathrm{i}y$ 表示，也可以用 $z=(x,y)$ 表示。鉴于传统表示，本教材一般用 $z=x+\mathrm{i}y$ 表示复数，但为强调复数的平面点的属性，有时也用 $z=(x,y)$ 表示复数。

在复平面 $\mathbb{C}$ 中，$x$ 轴称为**实轴**，其上的点对应于实数；$y$ 轴称为**虚轴**，其上的点对应于纯虚数（$0$ 除外）；坐标原点就是复数 $0$。在复平面上，复数 $z$ 的共轭复数 $\overline{z}$ 是点 $z$ 关于实轴的对称点，$-z$ 是 $z$ 关于原点 $0$ 的对称点，复数 $z$ 的模 $|z|$ 即为点 $z$ 到原点的欧氏距离，从而复平面上两点 $z,w\in\mathbb{C}$ 间的欧氏距离为 $|z-w|$。

二维欧氏空间 $\mathbb{R}^2$ 是一个向量空间，$\mathbb{R}^2$ 中的点 $(x,y)$ 表示 $Oxy$ 平面中一个向量，故复数 $z=x+\mathrm{i}y$ 也表示复平面 $\mathbb{C}$ 中的向量。复数的模 $|z|$ 即为向量 $z$ 的长度，复数的加减法等价于对应向量的加减法，满足平行四边形法则。这给出了复数加减法明确的几何意义，复数乘除法也有明确的几何意义，将在下一节给出。

给定复平面中三个不同点 $z,w\in\mathbb{C}$，$zw\neq0$。考虑以 $0,z,z+w$ 为顶点构成的三角形（三点共线时为退化三角形），例 1.1 中不等式 $|z+w|\leq|z|+|w|$ 表示三角形一边的边长不超过另两边的边长之和，因而称其为三角不等式。

基于复数和平面上点（向量）的对应关系，平面上的几何对象都可以用复数来表示。

**命题 (直线与圆的方程)** @5

例如，平面中直线的一般方程为$$ax+by+c=0,$$其中，$(a,b)\neq(0,0)$ 为直线的法向量。记 $z=x+\mathrm{i}y$，$\beta=a+\mathrm{i}b$，则由 (1.1) 得到直线方程的复形式为$$\overline{\beta}z+\beta\overline{z}+2c=0,\tag{1.10}$$其中 $\beta$ 为非零复数，表示该直线的法向量，$c$ 为实常数。

平面上以 $(x_0,y_0)$ 为圆心，以 $r>0$ 为半径的圆周的方程为$$(x-x_0)^2+(y-y_0)^2=r^2.$$记 $z=x+\mathrm{i}y$，$z_0=x_0+\mathrm{i}y_0$，则 $|z-z_0|^2=(x-x_0)^2+(y-y_0)^2$，故圆周方程的复形式为$$|z-z_0|=r.\tag{1.11}$$因 $|z-z_0|^2=(z-z_0)(\overline{z}-\overline{z_0})=|z|^2-\overline{z_0}z-z_0\overline{z}+|z_0|^2$，圆周方程也可表示为$$|z|^2-\overline{z_0}z-z_0\overline{z}+|z_0|^2-r^2=0.\tag{1.12}$$结合 (1.10) 可看出，直线和圆周的方程可统一表示为$$\alpha|z|^2+\overline{\beta}z+\beta\overline{z}+\gamma=0,\tag{1.13}$$其中 $\alpha,\gamma\in\mathbb{R}$，$\beta\in\mathbb{C}$。当 $\alpha\neq0$ 时，比较 (1.12) 和 (1.13) 可知，(1.13) 表示圆心为 $z_0=-\beta/\alpha$，半径为 $r=\sqrt{(|\beta|^2-\alpha\gamma)}/|\alpha|$ 的圆周（要求 $|\beta|^2-\alpha\gamma>0$）；当 $\alpha=0$ 时，(1.13) 表示法向量为 $\beta$ 的直线（要求 $\beta\neq0$）。

#### 习题（p6–7）

**习题 1** @6

设复数 $z=x+\mathrm{i}y$，求下列复数的实部和虚部.

(1) $\frac{1}{z}$，(2) $\frac{z-\mathrm{i}}{z+\mathrm{i}}$，(3) $z^2-\bar{z}^2$，(4) $\frac{z}{\bar{z}}$.

**习题 2** @6

在二维向量空间 $\mathbb{R}^2=\{(x,y):x,y\in\mathbb{R}\}$ 上定义一种乘法运算 $*$，服从交换律、结合律、以及关于向量加法的分配律. 且对 $(x,y),(u,v)\in\mathbb{R}^2$，满足

(1) $(x,y)*(1,0)=(1,0)*(x,y)=(x,y)$；

(2) $|(x,y)*(u,v)|=|(x,y)|\cdot|(u,v)|$，其中 $|(x,y)|=\sqrt{x^2+y^2}$ 表示向量 $(x,y)$ 的长度.

证明：$(x,y)*(u,v)=(xu-yv,xv+yu)$.

**习题 3** @6

(用矩阵定义复数) 令矩阵集合

$$\mathcal{C}=\left\{Z(x,y)=\begin{pmatrix}x&-y\\ y&x\end{pmatrix}:x,y\in\mathbb{R}\right\}.$$

(1) 证明：$\mathcal{C}$ 在通常的矩阵加法和乘法下是封闭的. 即若 $Z(x,y),Z(u,v)\in\mathcal{C}$，则 $Z(x,y)+Z(u,v)\in\mathcal{C}$，$Z(x,y)Z(u,v)\in\mathcal{C}$.

(2) 证明：对应 $Z(x,y)\to z=x+\mathrm{i}y$ 建立了 $\mathcal{C}$ 和 $\mathbb{C}$ 之间的同构：即若 $Z(x,y),Z(u,v)\in\mathcal{C}$ 分别对应于 $z=x+\mathrm{i}y,\ w=u+\mathrm{i}v\in\mathbb{C}$，则 $Z(x,y)+Z(u,v)$ 对应于 $z+w$；$Z(x,y)Z(u,v)$ 对应于 $zw$.

(3) 求复数 $0,1,\mathrm{i}$ 在 $\mathcal{C}$ 中对应的元素；对复数 $z=x+\mathrm{i}y$，求 $\operatorname{Re}z,\operatorname{Im}z$ 在 $\mathcal{C}$ 中对应的元素.

**习题 4** @6

描述复平面上满足下列条件的点 $z$ 给出的集合，试画出其图形：

(1) $|z-1-\mathrm{i}|=1$，(2) $0<\operatorname{Im}z<\pi$，(3) $1<|2z-6|<2$，

(4) $\operatorname{Re}(\mathrm{i}z+2)>0$，(5) $\operatorname{Im}z^2\ge2$，(6) $|z-1|<|z|$.

**习题 5** @6

给定复数 $z_1,z_2$，证明恒等式

$$|z_1+z_2|^2+|z_1-z_2|^2=2(|z_1|^2+|z_2|^2),$$

并说明其几何意义.

**习题 6** @7

设复数 $z,w$ 满足 $|z|<1,|w|<1$，证明不等式

$$\frac{|w|-|z|}{1-|z||w|}\le\left|\frac{w-z}{1-\bar{z}w}\right|\le\frac{|w|+|z|}{1+|z||w|}.$$

**习题 7** @7

设 $z_1,z_2,\ldots,z_n,w_1,w_2,\ldots,w_n$ 是 $2n$ 个复数，证明复 Lagrange 恒等式

$$\left|\sum_{j=1}^{n}z_j\overline{w_j}\right|^2=\left(\sum_{j=1}^{n}|z_j|^2\right)\left(\sum_{j=1}^{n}|w_j|^2\right)-\sum_{1\le j<k\le n}|z_jw_k-z_kw_j|^2.$$

由此证明复 Cauchy 不等式

$$\left|\sum_{j=1}^{n}z_j\overline{w_j}\right|^2\le\left(\sum_{j=1}^{n}|z_j|^2\right)\left(\sum_{j=1}^{n}|w_j|^2\right),$$

并给出不等式成为等式的充要条件.

**习题 8** @7

给定 $0<\rho<1$ 和两个不同的点 $p,q\in\mathbb{C}$. 证明 $|z-p|=\rho|z-q|$ 表示复平面中的一个圆周，求出这个圆周的圆心和半径.

### 1.2 复数的极坐标表示（p7–12）

**定义 (辐角与三角表示)** @7

设复数 $z=x+\mathrm{i}y\ne 0$，则 $z$ 是复平面中一个非零向量，存在一个角度 $\theta$ 使得$$x=r\cos\theta,\qquad y=r\sin\theta,$$其中 $r=|z|$。称 $\theta$ 为非零复数 $z$ 的辐角，记为 $\arg z$。按定义，$z$ 的辐角即为该向量和实轴正向之间的夹角（正实轴逆时针旋转到该向量扫过的角度为正，如图）。在引入辐角后，非零复数 $z$ 有如下复数的三角表示$$z=r(\cos\theta+\mathrm{i}\sin\theta),\qquad r>0,\ \theta\in\mathbb{R}. \tag{1.14}$$复数 $0$ 不定义其辐角，但有时为了方便也规定 $\arg 0$ 可以是任何值。

**定义 (辐角的多值性)** @7

由三角函数的周期性，非零复数的辐角不唯一。如果 $\theta$ 是非零复数 $z$ 的一个辐角，那么 $\theta+2k\pi$，$k\in\mathbb{Z}$，都是 $z$ 的辐角；且 $z$ 的任一辐角 $\theta'$ 必存在 $k\in\mathbb{Z}$ 使得 $\theta'=\theta+2k\pi$。因此，辐角 $\arg z$ 具有多值性，且在给定 $z$ 的一个辐角 $\theta$ 后，$z$ 的所有可能的辐角值为$$\arg z=\theta+2k\pi,\qquad k\in\mathbb{Z}. \tag{1.15}$$

**定义 (辐角主值)** @8

满足 $-\pi<\arg z\le\pi$ 的辐角是唯一确定的，称为辐角 $\arg z$ 的主值。非零复数 $z=x+\mathrm{i}y$ 的辐角主值可按如下方式确定：$$\arg z=\begin{cases}\arctan(y/x), & \text{当 } x>0;\\ \arctan(y/x)+\pi, & \text{当 } x<0,\ y\ge 0;\\ \arctan(y/x)-\pi, & \text{当 } x<0,\ y<0;\\ \pi/2, & \text{当 } x=0,\ y>0;\\ -\pi/2, & \text{当 } x=0,\ y<0.\end{cases} \tag{1.16}$$

**例 1.3 (辐角主值与辐角全体)** @8

设 $z=1+\mathrm{i}$，则 $\arg z$ 的主值为 $\arctan 1=\pi/4$。辐角全体为 $\operatorname{Arg} z=\{\pi/4+2k\pi:k\in\mathbb{Z}\}$，而 $\arg z=\pi/4+2k\pi$，其中 $k\in\mathbb{Z}$。

**定义 (复指数记号)** @8

引入复指数记号 $\mathrm{e}^{\mathrm{i}\theta}$，定义为$$\mathrm{e}^{\mathrm{i}\theta}=\cos\theta+\mathrm{i}\sin\theta,\qquad \theta\in\mathbb{R}. \tag{1.17}$$上式也称为 Euler 公式。则 (1.14) 可改写为$$z=r\mathrm{e}^{\mathrm{i}\theta}, \tag{1.18}$$其中 $r=|z|$，$\theta=\arg z$，称为复数的指数表示或复数的极坐标表示。由辐角的多值性，复数的极坐标表示不唯一，若 $z=r\mathrm{e}^{\mathrm{i}\theta}$，则由 (1.15) 知$$z=r\mathrm{e}^{\mathrm{i}(\theta+2k\pi)},\qquad k\in\mathbb{Z}. \tag{1.19}$$

**命题 (指数运算性质)** @8

利用三角函数的和角公式$$\cos(\theta+\phi)=\cos\theta\cos\phi-\sin\theta\sin\phi,$$$$\sin(\theta+\phi)=\cos\theta\sin\phi+\sin\theta\cos\phi,$$易验证$$\mathrm{e}^{\mathrm{i}(\theta+\phi)}=\mathrm{e}^{\mathrm{i}\theta}\mathrm{e}^{\mathrm{i}\phi}.$$可见，$\mathrm{e}^{\mathrm{i}\theta}$ 具有实指数函数类似的性质。由此易得$$(\mathrm{e}^{\mathrm{i}\theta})^n=\mathrm{e}^{\mathrm{i}n\theta},\qquad n\in\mathbb{Z}.$$回到复数的三角表示便得到如下 de Moivre 公式$$(\cos\theta+\mathrm{i}\sin\theta)^n=\cos n\theta+\mathrm{i}\sin n\theta.$$

**命题 (指数函数的基本性质)** @9

直接验证可知$$\frac{1}{\mathrm{e}^{\mathrm{i}\theta}}=\mathrm{e}^{-\mathrm{i}\theta},\qquad \overline{\mathrm{e}^{\mathrm{i}\theta}}=\mathrm{e}^{-\mathrm{i}\theta},\qquad |\mathrm{e}^{\mathrm{i}\theta}|=1.$$对一些特殊的 $\theta$ 值，有$$\mathrm{e}^{\mathrm{i}2k\pi}=1,\quad k\in\mathbb{Z};\qquad \mathrm{e}^{\mathrm{i}\pi}=-1,\quad \mathrm{e}^{\mathrm{i}\pi/2}=\mathrm{i},\quad \mathrm{e}^{-\mathrm{i}\pi/2}=-\mathrm{i},$$等等。

**命题 (乘除法的几何意义)** @9

利用复数的极坐标表示可得，对给定非零复数 $z=r\mathrm{e}^{\mathrm{i}\theta}$，$w=\rho\mathrm{e}^{\mathrm{i}\phi}$，则$$zw=(r\rho)\mathrm{e}^{\mathrm{i}(\theta+\phi)},\qquad \frac{z}{w}=\frac{r}{\rho}\mathrm{e}^{\mathrm{i}(\theta-\phi)}. \tag{1.20}$$由此可知复数乘除法也具有明显的几何意义：两个非零复数（向量）相乘等于它们的模相乘，辐角相加；两个非零复数相除等于它们的模相除，辐角相减（如图）。

特别地 $\mathrm{e}^{\mathrm{i}\theta}z$ 表示将复数（向量）$z$ 旋转一个角度 $\theta$（当 $\theta>0$ 时，逆时针旋转 $\theta$ 角；当 $\theta<0$ 时，顺时针旋转 $-\theta$ 角）。例如，$\mathrm{i}z=\mathrm{e}^{\mathrm{i}\pi/2}z$ 表示将 $z$ 逆时针旋转 $\pi/2$，从而得到一个和 $z$ 相互垂直的向量。由此，直线 (1.10) 的方向向量为 $\mathrm{i}\beta$。

**命题 (辐角的运算)** @9

由 (1.20) 以及 (1.15) 知，$zw$ 的辐角为 $\theta+\phi+2k\pi$（$k\in\mathbb{Z}$），即成立等式$$\arg zw=\arg z+\arg w+2k\pi,\qquad k\in\mathbb{Z}. \tag{1.21}$$也可理解为给定辐角 $\arg z$，$\arg w$ 和 $\arg zw$，则存在 $k\in\mathbb{Z}$ 使得上式成立。上式通常用同余式表示为$$\arg zw=\arg z+\arg w\pmod{2\pi}, \tag{1.22}$$这里 $\theta=\phi\pmod{\varphi}$ 意指存在 $k\in\mathbb{Z}$ 使得 $\theta-\phi=k\varphi$。同理，$$\arg\frac{z}{w}=\arg z-\arg w\pmod{2\pi}. \tag{1.23}$$又若 $z=r\mathrm{e}^{\mathrm{i}\theta}$，则有 $\bar z=r\mathrm{e}^{-\mathrm{i}\theta}$。因而还有$$\arg\bar z=-\arg z\pmod{2\pi}, \tag{1.24}$$以及$$\arg z\bar w=\arg z-\arg w\pmod{2\pi}. \tag{1.25}$$由此可知，两个非零向量 $z,w$ 之间的夹角可以用 $\arg z/w$ 或 $\arg z\bar w$ 表示。特别地，对两个非零向量 $z,w$，下列陈述等价：

(1) 向量 $z,w$ 平行；

(2) $\arg z/w=0,\pi$（或 $\arg z\bar w=0,\pi$）；

(3) $z/w$（或 $z\bar w$）在实轴上，即为实数；

(4) $\operatorname{Im} z/w=0$（或 $\operatorname{Im} z\bar w=0$）。

同理，下列陈述等价：

(1) 向量 $z,w$ 垂直；

(2) $\arg z/w=\pm\pi/2$（或 $\arg z\bar w=\pm\pi/2$）；

(3) $z/w$（或 $z\bar w$）在虚轴上，即为纯虚数；

(4) $\operatorname{Re} z/w=0$（或 $\operatorname{Re} z\bar w=0$）。

**注 (辐角运算的理解)** @10

在涉及辐角的运算中，尽管如 (1.22)–(1.25) 用同余式表示是方便的，但在实际运用时通常是对取定的辐角值而言的，即通常用 (1.21) 的形式。当我们说两个复数的乘积的辐角等于这两个复数的辐角之和时，意指等式$$\arg zw=\arg z+\arg w.$$此时，需要理解为可取到三个辐角 $\arg z$，$\arg w$ 和 $\arg zw$ 的值使得等式成立。或者说，取定其中两个辐角的值后，则存在第三个辐角的某个值使得等式成立。

在上式中取 $w=z$ 时，似可得到等式 $\arg z^2=2\arg z$，但这个等式不一定成立。若给定 $z$ 的一个辐角 $\theta$，则 $2\arg z$ 的可能的取值为 $2(\theta+2k\pi)=2\theta+4k\pi$，$k\in\mathbb{Z}$，而 $\arg z^2$ 的可能的取值为 $2\theta+2k\pi$，$k\in\mathbb{Z}$。因此，有可能对 $\arg z^2$ 的某个值，不能找到 $\arg z$ 的值使等式成立。即使 $\arg z^2=2\arg z\pmod{2\pi}$ 总是成立的，也要注意两边可能取值范围的不同。同理，$\arg z=(\arg z^2)/2$ 也不一定成立。

**例 1.4 (辐角相加的取法)** @10

设 $z=-1+\mathrm{i}$，$w=\mathrm{i}$，则 $zw=-1-\mathrm{i}$。取定 $z$ 和 $w$ 的辐角的主值，即$$\arg z=3\pi/4,\qquad \arg w=\pi/2,$$(1) 如果 $zw$ 的辐角也取主值，即 $\arg zw=-3\pi/4$，则有$$\arg zw=\arg z+\arg w-2\pi.$$(2) 如果取 $\arg zw=5\pi/4$，则成立 $\arg zw=\arg z+\arg w$。

**例 1.5 (余弦定理)** @10

利用复数证明三角形的余弦定理。即在 $\triangle ABC$ 中，若角 $A,B,C$ 所对的边分别为 $a,b,c$，则有$$a^2=b^2+c^2-2bc\cos A.$$

**例 1.6 (四点共圆条件)** @11

复平面上四个互不相同的点 $z_1,z_2,z_3,z_4$ 共圆的充要条件是$$\operatorname{Im}\left(\frac{z_1-z_2}{z_1-z_4}\Big/\frac{z_3-z_2}{z_3-z_4}\right)=0.$$

**命题 (复数开 n 次方)** @11

对给定 $z=r\mathrm{e}^{\mathrm{i}\theta}$，那么 $z^n=r^n\mathrm{e}^{\mathrm{i}n\theta}$，$n\in\mathbb{Z}$。反之，考虑方程$$w^n=z,\qquad n\in\mathbb{Z},\ n\ge 2. \tag{1.26}$$由于 $z=r\mathrm{e}^{\mathrm{i}\theta}=r\mathrm{e}^{\mathrm{i}(\theta+2k\pi)}$，$k\in\mathbb{Z}$，知$$w=r^{1/n}\mathrm{e}^{\mathrm{i}(\theta/n+2k\pi/n)},\qquad k\in\mathbb{Z}$$都是方程 (1.26) 的根，其中有且恰有 $n$ 个是互不相同的，它们是$$w=r^{1/n}\mathrm{e}^{\mathrm{i}(\theta/n+2k\pi/n)},\qquad k=0,1,\ldots,n-1. \tag{1.27}$$方程 (1.26) 的根称为 $z$ 的开 $n$ 次方，记为 $z^{1/n}$ 或 $\sqrt[n]{z}$（$z^{1/2}=\sqrt{z}$）。因此，在复数域内，$z^{1/n}$ 的值是不唯一的，它恰有 $n$ 个不同的值，由 (1.27) 给出。特别地，$z^n=1$ 的根称为 $n$ 次单位根，所有 $n$ 次单位根为$$\omega_k=\mathrm{e}^{\mathrm{i}2k\pi/n},\qquad k=0,1,\ldots,n-1.$$$\omega=\mathrm{e}^{\mathrm{i}2\pi/n}$ 称为 $n$ 次本原单位根，而 $\omega_k=\omega^k$。

**定理 1.1 (代数基本定理)** @12

设 $p(z)=a_nz^n+a_{n-1}z^{n-1}+\cdots+a_1z+a_0$ 是关于复数 $z\in\mathbb{C}$ 的多项式，其中系数 $a_j$，$j=0,1,\ldots,n$ 都是给定的复数，且 $a_n\ne 0$。如果 $n>0$，方程 $p(z)=0$ 在 $\mathbb{C}$ 中必有一个根，并且 $p(z)$ 有如下因式分解$$p(z)=a_n(z-z_1)^{m_1}(z-z_2)^{m_2}\cdots(z-z_k)^{m_k}, \tag{1.28}$$其中 $z_j$，$j=1,2,\ldots,k$ 是 $p(z)=0$ 的互不相同的根，$m_j\ge 1$ 且 $m_1+m_2+\cdots+m_k=n$。上述分解在不考虑乘法的次序时是唯一的。

(1.28) 中 $m_j$ 称为根 $z_j$ 的重数，当 $m_j>1$ 时，$z_j$ 为重根。代数基本定理表明，复数域中任何非常值一元代数方程一定有根，$n$ 次代数方程恰有 $n$ 个根（计重数）。

代数基本定理有很多种不同的证明，尽管定理本身属于代数范畴，但其证明却大多用到复变函数论的知识，本教材将在后面给出若干个不同的证明。

#### 习题（p12–13）

**习题 1** @12

用极坐标表示下列各值：

(a) $\mathrm{i}(1+\mathrm{i})$，(b) $(1+\mathrm{i})^8$，(c) $\sqrt{\mathrm{i}-1}$，(d) $(-8)^{1/3}$.

**习题 2** @12

在复平面上画出下列图形：

(a) $|\arg z|<\pi/4$，(b) $0<\arg(z-1-\mathrm{i})<\pi/3$，(c) $\arg z=|z|$.

**习题 3** @12

设 $z,w$ 是复平面上两个非零复数，验证下列等价：

(1) 向量 $z,w$ 平行；

(2) $\arg z/w=0,\pi$（或 $\arg z\overline{w}=0,\pi$）；

(3) $z/w$（或 $z\overline{w}$）为实数；

(4) $\operatorname{Im}z/w=0$（或 $\operatorname{Im}z\overline{w}=0$）.

**习题 4** @12

利用复数证明：$\arctan\frac{1}{2}+\arctan\frac{1}{3}=\frac{\pi}{4}$.

**习题 5** @12

设 $n\ge1$ 是正整数，利用复数的极坐标表示证明：

$$\frac{1}{2}+\cos\theta+\cos2\theta+\cdots+\cos n\theta=\frac{\sin(n+1/2)\theta}{2\sin\theta/2}.$$

**习题 6** @12

给定单位圆周 $C:|z|=1$. 证明：

(1) 单位圆周上三个不同点 $z_1,z_2,z_3$ 构成正三角形的顶点的充要条件是 $z_1+z_2+z_3=0$.

(2) 单位圆周上四个不同点 $z_1,z_2,z_3,z_4$ 构成矩形的顶点的充要条件是 $z_1+z_2+z_3+z_4=0$.

**习题 7** @13

证明：复平面中不同三点 $z_1,z_2,z_3$ 共线的充要条件是

$$\begin{vmatrix}z_1&\overline{z_1}&1\\ z_2&\overline{z_2}&1\\ z_3&\overline{z_3}&1\end{vmatrix}=0.$$

**习题 8** @13

证明：平行四边形的对角线相互平分，菱形的对角线相互垂直.

**习题 9** @13

给定任意三角形 $\triangle z_1z_2z_3$，沿该三角形三条边分别向外作三个正三角形 $\triangle z_1z_2w_1$，$\triangle z_2z_3w_2$ 和 $\triangle z_3z_1w_3$. 又设这三个三角形的中点分别为 $p_1,p_2,p_3$，证明 $\triangle p_1p_2p_3$ 是正三角形.

**习题 10** @13

给定任意凸四边形 $z_1z_2z_3z_4$，沿该四边形四条边分别向外作四个正方形 $\square z_1z_2a_1b_1$，$\square z_2z_3a_2b_2$，$\square z_3z_4a_3b_3$ 和 $\square z_4z_1a_4b_4$. 又设这四个正方形的中点分别为 $p_1,p_2,p_3,p_4$. 证明：(1) $|p_1-p_3|=|p_2-p_4|$，(2) 向量 $p_1-p_3$ 和 $p_2-p_4$ 垂直.

**习题 11** @13

设复数 $a$ 满足 $0<|a|<1$，$r>0$. 证明：满足 $|z+a\bar{z}|=r$ 的点 $z$ 的轨迹是椭圆，并求出其长短轴以及长轴和正实轴的夹角.

**习题 12** @13

设 $n\ge2$ 是正整数，$\omega_k=\mathrm{e}^{\mathrm{i}2k\pi/n}$，$k=0,1,\ldots,n-1$ 是单位根. 证明：

(a) $(z-\omega_0)(z-\omega_1)(z-\omega_2)\cdots(z-\omega_{n-1})=z^n-1$；

(b) 对 $1\le k\le n-1$，均有 $\omega_0^k+\omega_1^k+\omega_2^k+\cdots+\omega_{n-1}^k=0$.

### 1.3 邻域、极限和区域（p13–20）

**注 (平面集合的记号)** @13

由于复平面是以复数来表示点的平面，平面上的集合可以用复数来表示。复平面的集合的一般表示为$$\{z\in\mathbb{C}:P(z)\},$$其中 $P(z)$ 表示 $z$ 满足的规则。在明确 $z$ 是复数时，又可简记为 $\{z:P(z)\}$ 或更简单地记为 $\{P(z)\}$。对于有限或可列集，也可通过列出集合元素表示，如 $\{z_1,\cdots,z_n\}$、$\{z_1,z_2,\cdots\}$ 等。

下面是一些常见平面集合的复数表示及其记号。

1. 圆 $D(z_0,r)=\{z:|z-z_0|<r\}$，其中 $z_0\in\mathbb{C}$ 为圆心，$r>0$ 为半径。单位圆 $\mathbb{D}=D(0,1)$。2. 圆周 $C(z_0,r)=\{z:|z-z_0|=r\}$，其中 $z_0\in\mathbb{C}$ 为圆心，$r>0$ 为半径。单位圆周 $\mathbb{T}=C(0,1)$。

**注 (带域、角域与射线)** @14

3. 上半平面 $\mathbb{H}=\{z:\operatorname{Im}z>0\}$，另有下半平面 $\{z:\operatorname{Im}z<0\}$、右半平面 $\{z:\operatorname{Re}z>0\}$ 和左半平面 $\{z:\operatorname{Re}z<0\}$ 等。4. 水平带域 $\{z:a<\operatorname{Im}z<b\}$，其中 $b-a>0$ 是带域的宽度。另有垂直带域 $\{z:a<\operatorname{Re}z<b\}$ 等。5. 角域 $\{z:\alpha<\arg(z-z_0)<\beta\}$，其中 $0<\beta-\alpha\le 2\pi$，$z_0$ 为角域的顶点。6. 圆环 $A(z_0;r_1,r_2)=\{z:r_1<|z-z_0|<r_2\}$，其中 $0<r_1<r_2$，$z_0$ 为圆环的心。7. 穿孔圆 $D^*(z_0,r)=D(z_0,r)\setminus\{z_0\}$，即 $D^*(z_0,r)=\{z:0<|z-z_0|<r\}$。8. 穿孔复平面 $\mathbb{C}^*=\mathbb{C}\setminus\{0\}$，表示复平面挖去原点后的集合。9. 射线 $(z_0,\infty e^{\mathrm{i}\theta})=\{z:\arg(z-z_0)=\theta\}$，表示一条从 $z_0$ 出发、和正实轴夹角为 $\theta\in\mathbb{R}$ 的射线。特别地，$\{z:\arg z=2k\pi\}$ 和 $\{z:\arg z=(2k+1)\pi\}$（给定 $k\in\mathbb{Z}$）分别表示正实轴 $(0,+\infty)$ 和负实轴 $(-\infty,0)$；$\{z:\arg z=2k\pi+\pi/2\}$、$\{z:\arg z=2k\pi-\pi/2\}$ 分别表示正虚轴 $(0,+\mathrm{i}\infty)$ 和负虚轴 $(-\mathrm{i}\infty,0)$。用 $[z_0,\infty e^{\mathrm{i}\theta})=(z_0,\infty e^{\mathrm{i}\theta})\cup\{z_0\}$ 表示带端点 $z_0$ 的射线。10. 线段 $[z_1,z_2]=\{z:z=(1-t)z_1+tz_2,\ 0\le t\le 1\}$，表示连接 $z_1,z_2\in\mathbb{C}$ 且含有端点 $z_1,z_2$ 的线段。不带端点的线段用 $(z_1,z_2)$ 表示。

**注 (邻域与内点)** @14

给定点 $c\in\mathbb{C}$ 以及 $\varepsilon>0$，称圆 $D(c,\varepsilon)$ 为点 $c$ 的一个 $\varepsilon$ 邻域。设 $E$ 是复平面 $\mathbb{C}$ 中一个集合。对给定点 $c\in\mathbb{C}$，若存在 $c$ 的 $\varepsilon$ 邻域 $D(c,\varepsilon)\subset E$，则称 $c$ 是 $E$ 的**内点**；如果存在 $c$ 的 $\varepsilon$ 邻域 $D(c,\varepsilon)$ 使得 $D(c,\varepsilon)\cap E=\varnothing$，则称 $c$ 是 $E$ 的**外点**；如果对 $c$ 的任意 $\varepsilon$ 邻域 $D(c,\varepsilon)$ 都有 $D(c,\varepsilon)\cap E\ne\varnothing$ 且 $D(c,\varepsilon)\cap(\mathbb{C}\setminus E)\ne\varnothing$，则称 $c$ 为 $E$ 的**边界点**，边界点即为既非内点也非外点的点。$E$ 的内点全体记为 $\operatorname{Int}E$，外点全体记为 $\operatorname{Ext}E$，边界点全体称为 $E$ 的**边界**，记为 $\partial E$。

**定义 1.1 (开集与闭集)** @14

设 $E$ 是复平面 $\mathbb{C}$ 中集合，若 $E$ 内每个点都是其内点，则称 $E$ 为 $\mathbb{C}$ 中**开集**，简称开集。如果集合 $E$ 的余集 $E^{\mathrm{c}}=\mathbb{C}\setminus E$ 是开集，则称 $E$ 为 $\mathbb{C}$ 中**闭集**，简称闭集。

**注 (闭包与常见例子)** @14

按定义，集合 $E$ 内点集 $\operatorname{Int}E$ 和外点集 $\operatorname{Ext}E$ 都是开集，因而 $E$ 的边界 $\partial E=\mathbb{C}\setminus(\operatorname{Int}E\cup\operatorname{Ext}E)$ 是闭集。集合 $E$ 和其边界 $\partial E$ 的并集称为 $E$ 的**闭包**，记为 $\overline{E}$，即 $\overline{E}=E\cup\partial E$。因 $\operatorname{Ext}E=\mathbb{C}\setminus\overline{E}$ 是开集，故 $\overline{E}$ 是闭集。

复平面内的圆 $D(z_0,r)$ 是开集，$D(z_0,r)$ 的边界是圆周 $C(z_0,r)=\{z:|z-z_0|=r\}$，而 $\overline{D(z_0,r)}=\{z:|z-z_0|\le r\}$ 是 $D(z_0,r)$ 的闭包，称为**闭圆**，是闭集。又如，上半平面 $\mathbb{H}=\{z:\operatorname{Im}z>0\}$ 是开集，其边界是实轴 $\mathbb{R}$，其闭包是 $\{z:\operatorname{Im}z\ge 0\}$，是闭集。复平面 $\mathbb{C}$ 去掉一条从原点 $0$ 出发带端点的射线 $[0,\infty e^{\mathrm{i}\theta})$ 后的割缝平面 $\mathbb{C}\setminus[0,\infty e^{\mathrm{i}\theta})$ 也是开集。实轴 $(-\infty,+\infty)$ 是 $\mathbb{C}$ 中闭集，其中的闭区间 $[a,b]$ 也是 $\mathbb{C}$ 中闭集，而开区间 $(a,b)$ 在 $\mathbb{C}$ 中既非开集也非闭集。线段 $[z_1,z_2]$ 也是 $\mathbb{C}$ 中闭集。

**命题 1.2 (开集与闭集的性质)** @15

按定义，复平面 $\mathbb{C}$ 本身以及空集 $\varnothing$ 都是 $\mathbb{C}$ 中开集，且也都是 $\mathbb{C}$ 中闭集。这是 $\mathbb{C}$ 中仅有的两个既开又闭的集合。

容易验证开集和闭集的如下基本性质。

1. 有限个开集之交集为开集。2. 任意多个开集之并集仍为开集。3. 有限个闭集之并集为闭集。4. 任意多个闭集之交集仍为闭集。5. 如果 $A$ 是开集，$B$ 是闭集，那么 $A\setminus B$ 是开集。6. 如果 $A$ 是闭集，$B$ 是开集，那么 $A\setminus B$ 是闭集。

**定义 1.2 (序列的极限)** @15

复数序列$$z_1,z_2,\cdots,z_n,\cdots$$简记为 $(z_n)$。由于每个复数都表示复平面上的一个点，$(z_n)$ 也称为复平面中的点列。

设 $(z_n)$ 为复数序列。如果存在复数 $c\in\mathbb{C}$，使得对任意给定的 $\varepsilon>0$，存在正整数 $N$，当 $n>N$ 时，有$$|z_n-c|<\varepsilon,\quad\text{或等价地}\quad z_n\in D(c,\varepsilon),$$那么称序列 $(z_n)$ 以 $c$ 为**极限**，或称 $(z_n)$ **收敛**于 $c$，记为$$\lim_{n\to+\infty}z_n=c,\quad\text{或}\quad z_n\to c\ (n\to+\infty).$$

**注 (序列极限的性质)** @16

设 $z_n=x_n+\mathrm{i}y_n$，$c=a+\mathrm{i}b$，由不等式（1.7）可知$$\max(|x_n-a|,|y_n-b|)\le|z_n-c|\le|x_n-a|+|y_n-b|,$$因此 $(z_n)$ 收敛于 $c$ 等价于其实部和虚部序列 $(x_n)$、$(y_n)$ 分别收敛于 $a$、$b$。

复数序列收敛具有实数序列收敛同样的基本性质。例如，设复数序列 $(z_n)$、$(w_n)$ 都收敛，$\alpha,\beta$ 是两个复常数，则

1. $\displaystyle\lim_{n\to+\infty}(\alpha z_n+\beta w_n)=\alpha\lim_{n\to+\infty}z_n+\beta\lim_{n\to+\infty}w_n$；2. $\displaystyle\lim_{n\to+\infty}z_nw_n=\lim_{n\to+\infty}z_n\cdot\lim_{n\to+\infty}w_n$；3. 如果 $\displaystyle\lim_{n\to+\infty}w_n\ne 0$，则 $\displaystyle\lim_{n\to+\infty}z_n/w_n=\lim_{n\to+\infty}z_n\Big/\lim_{n\to+\infty}w_n$。

**定义 (极限点与孤立点)** @16

对 $c\in\mathbb{C}$，如果存在 $E\setminus\{c\}$ 中点列 $(z_n)$ 以 $c$ 为其极限，则称 $c$ 为 $E$ 的一个**极限点**。也即：对任意给定的 $\varepsilon>0$，存在正整数 $N$，当 $n>N$ 时，有$$0<|z_n-c|<\varepsilon,\quad\text{或等价地}\quad z_n\in D^*(c,\varepsilon),$$这里，穿孔圆 $D^*(c,\varepsilon)$ 也称为 $c$ 的**去心邻域**。显然，$c$ 为 $E$ 的极限点的充要条件是对任意 $\varepsilon>0$，$D^*(c,\varepsilon)\cap E\ne\varnothing$。集合 $E$ 的极限点全体称为 $E$ 的**极限点集**。如果 $c\in E$ 不是 $E$ 的极限点，则称 $c$ 是 $E$ 的**孤立点**，即存在 $\varepsilon>0$ 使得 $D(c,\varepsilon)\cap E=\{c\}$。

按定义容易看出，$E$ 的内点是 $E$ 的极限点，而 $E$ 的外点不是 $E$ 的极限点。如果 $c$ 是 $E$ 的边界点，且 $c\notin E$，则按定义可知 $c$ 是 $E$ 的极限点；但若 $c\in E$，则 $c$ 可能是 $E$ 的极限点，也可能是 $E$ 的孤立点。由此可知，$E$ 的闭包可以等价地定义为 $E$ 与其极限点集的并集。

**命题 1.3 (闭集的极限点刻画)** @16

$E$ 是 $\mathbb{C}$ 中闭集的充要条件是 $E$ 的极限点集包含在 $E$ 内，也即 $\overline{E}=E$。

**注 (有界集与有界序列)** @16

设 $E$ 为复平面中集合。如果存在 $M>0$，使得 $E\subset D(0,M)$，即对每个点 $c\in E$ 都有 $|c|<M$，则称 $E$ 是**有界集**。

如果序列 $(z_n)$ 中点组成的集合 $\bigcup_{n=1}^{+\infty}\{z_n\}$ 是有界点集，则称序列 $(z_n)$ 是**有界序列**。若 $z_n=x_n+\mathrm{i}y_n$，则 $(x_n)$、$(y_n)$ 都是有界实数列。此时，在 $(x_n)$ 中存在收敛子序列 $(x_{n_j})$。由于 $(y_{n_j})$ 也是有界实数列，存在收敛子序列 $(y_{n_{j_k}})$，按（1.7），$(z_{n_{j_k}})$ 为 $(z_n)$ 的收敛子序列。因此，下述命题对于复数序列也成立。

**命题 1.4 (有界序列的收敛子序列)** @16

复平面内任一有界序列均有收敛子序列。

**定义 (Cauchy 序列)** @17

设 $(z_n)$ 为复数序列。若对任意给定的 $\varepsilon>0$，存在自然数 $N$，当 $n,m>N$ 时，$|z_n-z_m|<\varepsilon$。则称 $(z_n)$ 为 **Cauchy 序列**。

记 $z_n=x_n+\mathrm{i}y_n$，由不等式（1.7）知，$(z_n)$ 为 Cauchy 序列等价于其实部和虚部序列 $(x_n)$、$(y_n)$ 同时为 Cauchy 序列。由实数序列的 Cauchy 收敛原理知

**命题 1.5 (Cauchy 收敛原理)** @17

复数序列 $(z_n)$ 收敛的充要条件是 $(z_n)$ 为 Cauchy 序列。

**定义 (集合的直径)** @17

设 $E$ 是复平面 $\mathbb{C}$ 中有界集，定义 $E$ 的**直径**为$$\operatorname{diam}E=\sup_{z,w\in E}|z-w|.$$显然，如果 $E\subset D(0,M)$，则 $\operatorname{diam}E\le 2M$。而如果 $\operatorname{diam}E=d$，则对任一 $c\in E$，必有 $E\subset D(c,d)$。

**命题 1.6 (闭集套定理)** @17

设 $E_1,E_2,\cdots,E_n,\cdots$ 是 $\mathbb{C}$ 中的一列非空有界闭集，满足嵌套条件 $E_{n+1}\subset E_n$，$n\in\mathbb{Z}^+$。则$$E=\bigcap_{n=1}^{+\infty}E_n$$是一个非空闭集。进一步，如果 $\displaystyle\lim_{n\to+\infty}\operatorname{diam}E_n=0$，则 $E$ 是一个单点集，即 $E=\{c\}$，$c\in\mathbb{C}$。

**注 (开覆盖)** @17

设 $E$ 是复平面 $\mathbb{C}$ 中集合，$\{U_\lambda\}_{\lambda\in\Lambda}$ 为 $\mathbb{C}$ 中的开集族，这里 $\Lambda$ 为指标集，每个 $U_\lambda$ 都是 $\mathbb{C}$ 中开集。若 $\{U_\lambda\}_{\lambda\in\Lambda}$ 满足$$E\subset\bigcup_{\lambda\in\Lambda}U_\lambda,$$则称 $\{U_\lambda\}_{\lambda\in\Lambda}$ 为 $E$ 的一个**开覆盖**。设 $\Lambda_1\subset\Lambda$ 是一个子指标集，如果 $\{U_\lambda\}_{\lambda\in\Lambda_1}$ 仍是 $E$ 的开覆盖，则称其为 $\{U_\lambda\}_{\lambda\in\Lambda}$ 中覆盖 $E$ 的一个**子开覆盖**。如果 $\Lambda=\{\lambda_1,\cdots,\lambda_n\}$ 是一个有限指标集，则称 $\{U_\lambda\}_{\lambda\in\Lambda}=\{U_{\lambda_1},\cdots,U_{\lambda_n}\}$ 是 $E$ 的一个**有限开覆盖**。

**定义 1.3 (紧集)** @18

如果集合 $K\subset\mathbb{C}$ 的任何一个开覆盖中都存在一个有限子开覆盖，则称 $K$ 为**紧集**。

**命题 1.7 (Heine-Borel 定理)** @18

复平面中集合 $K$ 是紧集的充要条件是 $K$ 为有界闭集。

**注 (相对开集与相对闭集)** @19

已知实数域 $\mathbb{R}$ 中的开区间 $(a,b)$ 是 $\mathbb{R}$ 中开集，但如前面所述，实轴上的开区间 $(a,b)$ 在复平面 $\mathbb{C}$ 中是既非开又非闭的子集。因此，一个集合是否是开集，依赖于将其作为哪个集合的子集。为此，引入相对开集和相对闭集概念。

现设 $X$ 是复平面 $\mathbb{C}$ 中一个集合。对任意给定的 $c\in X$，$c$ 的 $\varepsilon$ 邻域 $D(c,\varepsilon)$ 和 $X$ 的交集称为 $c$ 在 $X$ 中的**邻域**，记为 $D_X(c,\varepsilon)$，即 $D_X(c,\varepsilon)=D(c,\varepsilon)\cap X$。在 $X$ 中引入了邻域后，可以类似于 $\mathbb{C}$ 中的概念，定义 $X$ 中开子集和闭子集。

设集合 $E\subset X$。对 $c\in E$，如果存在 $X$ 中邻域 $D_X(c,\varepsilon)$ 使得 $D_X(c,\varepsilon)\subset E$，则称 $c$ 是 $E$ **相对于 $X$ 的内点**。如果 $E$ 中每个点都是相对于 $X$ 的内点，则称 $E$ 是**相对于 $X$ 的开集**，简称 $X$ 中开集。如果 $X\setminus E$ 是相对于 $X$ 的开集，则称 $E$ 是**相对于 $X$ 的闭集**，简称 $X$ 中闭集。对应于命题 1.3，$E$ 是 $X$ 中闭集的充要条件是如果 $c\in X$ 是 $E$ 的极限点，则 $c\in E$，也即 $\overline{E}\cap X=E$。

由定义可知，$X$ 中子集 $E$ 是相对于 $X$ 的开集的充要条件是存在 $\mathbb{C}$ 中开集 $\tilde{E}$ 使得 $E=\tilde{E}\cap X$。事实上，若 $E$ 是 $X$ 中开集，则对任意 $c\in E$ 存在 $X$ 中邻域 $D_X(c,\varepsilon_c)=D(c,\varepsilon_c)\cap X\subset E$，这里，$\varepsilon_c>0$ 是依赖于 $c$ 的正数。令 $\tilde{E}=\bigcup_{c\in E}D(c,\varepsilon_c)$，则 $\tilde{E}$ 是 $\mathbb{C}$ 中开集，且 $E=\tilde{E}\cap X$。同样地，$E$ 相对于 $X$ 是闭集的充要条件是存在 $\mathbb{C}$ 中闭集 $\tilde{E}$ 使得 $E=\tilde{E}\cap X$。

例如开区间 $(-1,1)$ 相对于实轴是开集，因为它是实轴与单位圆的交集。它又是相对于单位圆的闭集，因为 $(-1,1)=[-1,1]\cap\mathbb{D}$。但是 $(-1,1)$ 相对于复平面而言既不是闭集也不是开集。而集合 $[-1/2,1/2]$ 既是单位圆中闭集，又是复平面中闭集。

不难验证，$X$ 中开集与闭集同样满足前面的性质 (1)～(4)。显然，空集 $\varnothing$ 和 $X$ 本身关于 $X$ 既是开集又是闭集。但是和复平面 $\mathbb{C}$ 不同的是，在相对于 $X$ 的情形，$\varnothing$ 和 $X$ 并不一定是仅有的两个 $X$ 中既开又闭的子集。

**例 1.7 (相对开闭的子集)** @19

设 $X=D(-2,1)\cup D(2,1)$，即 $X$ 是由两个互不相交的圆的并集。显然 $D(-2,1)$ 与 $D(2,1)$ 都是 $X$ 的开集。但 $D(-2,1)=X\setminus D(2,1)$，$D(2,1)=X\setminus D(-2,1)$，因此它们关于 $X$ 又都是闭集。因而 $X$ 是其两个互不相交的既开又闭的非空真子集的并集。

**定义 1.4 (连通集与区域)** @19

设 $X$ 是复平面 $\mathbb{C}$ 的子集，如果除了空集 $\varnothing$ 和 $X$ 本身外，$X$ 没有其他相对于 $X$ 既开又闭的子集，则称 $X$ 是**连通集**。等价地，$X$ 不能分解两个互不相交的且（相对于 $X$）既开又闭的非空真子集的并集。复平面中非空连通开集称为**区域**，区域的闭包称为**闭区域**。

**注 (连通性与区域)** @19

如果集合 $X$ 可以分解为两个互不相交的非空 $X$ 中开集 $U_1,U_2$ 的并集，则 $U_1=X\setminus U_2$，$U_2=X\setminus U_1$ 也都是 $X$ 中闭集。故 $U_1,U_2$ 是 $X$ 中既开又闭的非空子集。故验证一个集合是否连通，只要验证其是否可以分解为两个非空开集的并集。容易验证，$\mathbb{C}$ 本身是连通的，直线和线段、圆周和圆周、半平面等都是连通的，而例 1.7 中的集合 $X$ 是不连通的。

直观上，区域是连成一片的非空开集。复平面 $\mathbb{C}$，圆 $D(c,r)$，上半平面 $\mathbb{H}$，割缝平面 $\mathbb{C}\setminus[0,\infty e^{\mathrm{i}\theta})$ 等都是区域；闭圆 $\overline{D(c,r)}$，圆周 $C(c,r)$，直线和线段等尽管也是连通集，但因不是 $\mathbb{C}$ 中开集，故而不是区域，而 $\overline{D(c,r)}$ 是闭区域；例 1.7 中的集合不连通，尽管它是开集，但不是区域。区域是复变函数论中的重要概念，复变函数论主要关心的函数——全纯函数——一般都定义在区域上。

#### 习题（p20–21）

**习题 1** @20

判断下列集合是否为开集.

(1) $\{z:\operatorname{Im}z\le0\}$，(2) $\{z:\operatorname{Re}z<0\}\cup[0,1)$，

(3) $\{z:|z+1|<1\}\cup\{z:|z-1|<1\}$，

(4) $\{z:|\operatorname{Re}z|<1\}\cup\{z:|\operatorname{Im}z|<1\}$.

**习题 2** @20

设 $E\subset\mathbb{C}$ 是非空集合，证明：(1) $\partial\overline{E}\subset\partial E$，(2) $\operatorname{Int}E\subset\operatorname{Int}\overline{E}$. 举例说明包含不能改为相等.

**习题 3** @20

设 $T(z)=\frac{z+\mathrm{i}}{z+1}$. 令 $z_1=1$，$z_n=T(z_{n-1})$，$n\ge2$. 证明 $\lim\limits_{n\to+\infty}z_n$ 存在，且等于 $\frac{1+\mathrm{i}}{\sqrt{2}}$.

**习题 4** @20

设 $z=x+\mathrm{i}y$，证明：

$$\lim_{n\to+\infty}\left(1+\frac{z}{n}\right)^n=\mathrm{e}^x(\cos y+\mathrm{i}\sin y).$$

**习题 5** @20

证明集合 $E\subset\mathbb{C}$ 的孤立点组成的集合是可数集.

**习题 6** @20

对定义 $\mathbb{C}$ 两个非空集合的距离

$$\operatorname{dist}(E,F)=\inf\{|z-w|:z\in E,w\in F\},$$

若 $E,F$ 是两个互不相交的非空闭集，且其中至少有一个是紧集，证明：$\operatorname{dist}(E,F)>0$.

**习题 7** @20

设 $\Omega$ 是有界区域，$(z_n)$ 是 $\Omega$ 中点列，如果 $(z_n)$ 在 $\Omega$ 内没有极限点，证明：

$$\lim_{n\to+\infty}\operatorname{dist}(z_n,\partial\Omega)=0,$$

其中 $\operatorname{dist}(z_n,\partial\Omega)=\inf\{|z_n-\zeta|:\zeta\in\partial\Omega\}$.

**习题 8** @20

判断下列集合 $X$ 的子集 $E$ 是否是 $X$ 的相对开集或相对闭集.

(1) $X=\{z:\operatorname{Im}z\ge0\}$，$E=\{z:\operatorname{Im}z\ge0,|z|<1\}$；

(2) $X$ 为单位圆周，$E=\{z:|z|=1,\operatorname{Im}z>0\}$；

(3) $X=\{1/n:n=\pm1,\pm2,\cdots\}\cup\{0\}$，$E=\{1/(2n):n=\pm1,\pm2,\cdots\}$.

**习题 9** @20

证明：集合 $X\subset\mathbb{C}$ 的子集 $E$ 是 $X$ 的相对闭集的充要条件是存在 $\mathbb{C}$ 中闭集 $\tilde{E}$ 使得 $E=X\cap\tilde{E}$.

**习题 10** @20

证明复平面以及复平面中线段和圆都是连通集.

**习题 11** @20

证明：一个集合 $E\subset\mathbb{C}$ 不连通的充要条件是存在互不相交的非空开集 $U,V$ 使得 $E\cap U\ne\varnothing$，$E\cap V\ne\varnothing$，且 $E\subset U\cup V$.

**习题 12** @21

设 $K_1,K_2,\cdots,K_n,\cdots$ 是 $\mathbb{C}$ 中一列连通非空紧集，且满足 $K_{n+1}\subset K_n$，$n=1,2,\ldots$. 记 $K=\bigcap_{n=1}^{\infty}K_n$，证明：

(1) 若有开集 $U\supset K$，则当 $n$ 充分大时，$U\supset K_n$.

(2) $K$ 是连通紧集.

### 1.4 球极射影和扩充复平面（p21–24）

**定义 (球极射影)** @21

在三维欧氏空间 $\mathbb{R}^3=\{(X,Y,Z):X,Y,Z\in\mathbb{R}\}$ 上建立直角坐标系 $OXYZ$，且将复平面 $\mathbb{C}$ 置于 $\mathbb{R}^3$ 的 $OXY$ 平面上，复数 $z=x+iy$ 在 $OXYZ$ 坐标系下的坐标为 $(x,y,0)$。考虑 $\mathbb{R}^3$ 中的单位球面 $S^2:X^2+Y^2+Z^2=1$。对任意 $z=x+iy\in\mathbb{C}$，过 $(x,y,0)$ 以及 $S^2$ 的北极 $N=N(0,0,1)$ 引直线，则该直线和 $S^2$ 有唯一的不同于北极 $N$ 的交点 $P(X,Y,Z)$。反之，过北极 $N(0,0,1)$ 和 $S^2$ 上不同于 $N$ 的一点 $P(X,Y,Z)$ 引直线，该直线和 $OXY$ 平面有唯一交点 $(x,y,0)$，得到复数 $z=x+iy$。由此，建立了 $S^2\setminus\{N\}$ 和 $\mathbb{C}$ 之间的一一对应。容易验证，其对应关系为

$$X=\frac{2x}{|z|^2+1},\quad Y=\frac{2y}{|z|^2+1},\quad Z=\frac{|z|^2-1}{|z|^2+1}.\tag{1.29}$$

上述对应关系称为**球极射影**。

**定义 (扩充复平面)** @21

容易验证，$|z|\to+\infty$ 当且仅当 $P(X,Y,Z)\to N(0,0,1)$。因此，可引入一个**无穷大点**，记为 $\infty$，使得在球极射影下，$\infty$ 和 $N(0,0,1)$ 对应。这样 $\mathbb{C}\cup\{\infty\}$ 和空间 $\mathbb{R}^3$ 中单位球面 $S^2$ 建立了一一对应，称 $\mathbb{C}\cup\{\infty\}$ 为**扩充复平面**，记为 $\mathbb{C}_\infty$。将和扩充复平面 $\mathbb{C}_\infty$ 建立了一一对应的单位球面 $S^2$ 称为**复球面**，也称为 **Riemann 球面**。

**定义 (无穷远点的邻域)** @21

在扩充复平面 $\mathbb{C}_\infty$ 中，除了 $\mathbb{C}$ 中点（称为**有限点**）有 $\varepsilon$ 邻域外，引入 $\infty$ 点的 $R$ 邻域为

$$D(\infty,R)=\{z\in\mathbb{C}:|z|>R\}\cup\{\infty\},$$

其中 $R>0$。

**注 (扩充复平面中的开集)** @21

在扩充复平面 $\mathbb{C}_\infty$ 上引入邻域后，可以和复平面中集合一样，类似地定义 $\mathbb{C}_\infty$ 中集合 $E$ 的内点、外点、边界点等概念，从而可以类似定义 $\mathbb{C}_\infty$ 中的开集和闭集。对扩充复平面 $\mathbb{C}_\infty$ 中子集 $E$，如果 $E$ 不含有无穷大点 $\infty$（从而是 $\mathbb{C}$ 中子集），则 $E$ 为 $\mathbb{C}_\infty$ 中开集当且仅当其为复平面 $\mathbb{C}$ 中开集；如果 $E$ 含有无穷远点，则除了每个有限点有一个 $\varepsilon$ 邻域包含在 $E$ 内，无穷远点也要有一个 $R$ 邻域包含在 $E$ 中，$E$ 才称为 $\mathbb{C}_\infty$ 中开集。

例如 $\{z:|z|<1\}$，$\{z:|z|>1\}$ 和半平面 $\{z:\operatorname{Re}z>0\}$ 是 $\mathbb{C}$ 中开集，也是 $\mathbb{C}_\infty$ 中开集；$\{z:|z|>1\}\cup\{\infty\}$ 在 $\mathbb{C}_\infty$ 中仍是开集，而 $\{z:\operatorname{Re}z>0\}\cup\{\infty\}$ 不是 $\mathbb{C}_\infty$ 中开集，因为 $\infty$ 的任何 $R$ 邻域都不包含在该集合中。

**注 (扩充复平面中的闭集)** @22

如果 $\mathbb{C}_\infty\setminus E$ 是 $\mathbb{C}_\infty$ 中开集，则 $E$ 是 $\mathbb{C}_\infty$ 中闭集。此时要注意，在 $\mathbb{C}$ 中闭集未必是 $\mathbb{C}_\infty$ 中闭集。例如 $\{z:\operatorname{Re}z\le 0\}$ 是 $\mathbb{C}$ 中闭集，但不是 $\mathbb{C}_\infty$ 中闭集，因为其在 $\mathbb{C}_\infty$ 的余集为 $\{z:\operatorname{Re}z>0\}\cup\{\infty\}$ 不是 $\mathbb{C}_\infty$ 中开集。又如 $\mathbb{C}$ 本身在 $\mathbb{C}$ 中是既开又闭的集合，但在 $\mathbb{C}_\infty$ 中只是开集，不是闭集。$\mathbb{C}_\infty$ 中既开又闭的集合只有空集 $\varnothing$ 和 $\mathbb{C}_\infty$ 本身两个集合。

扩充复平面 $\mathbb{C}_\infty$ 中的开集与闭集也满足命题 1.2 中的所有性质。

**注 (相对开集与区域)** @22

同样可对 $\mathbb{C}_\infty$ 的子集 $X$ 类似定义相对开集、相对闭集，从而类似定义 $\mathbb{C}_\infty$ 内集合的连通性和 $\mathbb{C}_\infty$ 中区域。

**定义 (点列收敛于无穷)** @22

对于复平面 $\mathbb{C}$ 中点列 $(z_n)$，如果当 $n\to+\infty$ 时 $|z_n|\to+\infty$，$(z_n)$ 在 $\mathbb{C}$ 中通常被视为是发散的。但将 $(z_n)$ 视作扩充复平面 $\mathbb{C}_\infty$ 中点列，当 $n$ 充分大时，$z_n$ 将落在 $\infty$ 的一个 $R$ 邻域内，故 $(z_n)$ 被认为收敛到 $\infty$。一般地，对扩充复平面 $\mathbb{C}_\infty$ 中点列 $(z_n)$，如果对任意给定的 $R>0$，存在自然数 $N$，当 $n>N$ 时，有 $z_n\in D(\infty,R)$，则称 $(z_n)$ 在 $\mathbb{C}_\infty$ 中以 $\infty$ 为极限，或称 $(z_n)$ 收敛于 $\infty$，记成

$$\lim_{n\to+\infty}z_n=\infty\quad\text{或}\quad z_n\to\infty\ (n\to+\infty).$$

如果 $z_n\in\mathbb{C}$，$z_n\in D(\infty,R)$ 等价于 $|z_n|>R$。

**命题 1.8 (点列的收敛子列)** @22

扩充复平面 $\mathbb{C}_\infty$ 中任何点列都有收敛子列。

**注 (极限点与边界)** @22

和复平面一样，扩充复平面中的集合也可类似定义其极限点，与复平面情形唯一不同的是，若集合 $E\subset\mathbb{C}_\infty$ 中有互不相同的点列趋向于 $\infty$，则 $\infty$ 也是集合 $E$ 在 $\mathbb{C}_\infty$ 中的极限点。此时，命题 1.3 也成立，即 $E$ 是 $\mathbb{C}_\infty$ 中闭集的充要条件是 $E$ 含有其在 $\mathbb{C}_\infty$ 中的所有极限点。例如，$\infty$ 是 $\{z\in\mathbb{C}:\operatorname{Im}z\ge 0\}$ 在 $\mathbb{C}_\infty$ 中的极限点，由于 $\{z\in\mathbb{C}:\operatorname{Im}z\ge 0\}$ 本身不含有 $\infty$，尽管它是 $\mathbb{C}$ 中闭集，但不是 $\mathbb{C}_\infty$ 中闭集，$\{z:\operatorname{Im}z\ge 0\}\cup\{\infty\}$ 才是 $\mathbb{C}_\infty$ 中闭集。

还需要注意集合在 $\mathbb{C}$ 和在 $\mathbb{C}_\infty$ 中边界的区别。例如 $\{z\in\mathbb{C}:\operatorname{Im}z\ge 0\}$ 作为 $\mathbb{C}$ 的子集，其边界是实轴 $(-\infty,+\infty)$；但作为 $\mathbb{C}_\infty$ 的子集，其边界为 $(-\infty,+\infty)\cup\{\infty\}$，$\infty$ 也是其边界点。对集合 $E$，用 $\partial_\infty E$ 表示其在 $\mathbb{C}_\infty$ 中的边界。

**命题 1.9 (闭集的紧性)** @22

扩充复平面中的闭集的任一开覆盖都含有有限子开覆盖。

**注 (单点紧化)** @23

由此，扩充复平面中的闭集和紧集等价。由于扩充复平面本身是个闭集，因此它是紧集，其任一开覆盖都含有有限子覆盖。这个特性称为扩充复平面的**紧性**。扩充复平面由复平面加上一个无穷大点所得，故也称为复平面的**单点紧化**。扩充复平面的这个特性也可通过球极射影反映出来：扩充复平面与复球面 $S^2$ 一一对应，而 $S^2$ 是三维欧氏空间中的紧集。进一步观察还可发现，扩充复平面中点的邻域在球极射影下是复球面中对应点的邻域，球极射影是扩充复平面和复球面之间的同胚，一般可以将扩充复平面等同于复球面。注意到复平面不是紧集，复平面和扩充复平面的这个区别将在函数论中反映出来。

**定理 1.10 (圆周与直线的对应)** @23

在球极射影下，复平面上的圆周和直线均对应于复球面上的圆周。

**注 (广义圆周)** @24

由上述定理，在扩充复平面上的直线和圆周都对应于复球面中的圆周。且从证明中可以看出，直线对应于复球面上过北极 $N$ 的圆周（$C=D$ 蕴含着 $N(0,0,1)$ 在平面上）。因此，直线可以看作过 $\infty$ 的圆周（或半径为无穷大的圆周）。以后，直线和圆周通称为**广义圆周**。

#### 习题（p24–25）

**习题 1** @24

验证 (1.29)，并用 $(X,Y,Z)$ 表示 $z$.

**习题 2** @24

设在球极射影下复球面上的点 $P$ 对应的复数是 $z$. 证明

(1) $P$ 的对径点 $-P$ 对应的复数为 $-1/\bar{z}$.

(2) $P$ 关于 $OXY$ 平面的对称点对应的复数为 $1/\bar{z}$.

(3) 若将复球面绕 $X$-轴旋转 $180^\circ$，将 $P$ 旋转到 $P_1$，则 $P_1$ 对应的复数为 $1/z$.

(4) 若将复球面绕 $Y$-轴旋转 $180^\circ$，将 $P$ 旋转到 $P_2$，则 $P_2$ 对应的复数为 $-1/z$.

**习题 3** @24

设 $E$ 是扩充复平面中的闭集. 证明 $E\cap\mathbb{C}$ 是复平面中的闭集.

**习题 4** @24

在球极射影下，设复数 $z=x+\mathrm{i}y$ 在复球面上对应点为 $P(X,Y,Z)$. 证明：北极 $N(0,0,1)$ 到 $P$ 的距离和 $N$ 到 $Q(x,y,0)$ 的距离之积等于 $2$.

**习题 5** @24

在球极射影下，设复数 $z_1=x_1+\mathrm{i}y_1$，$z_2=x_2+\mathrm{i}y_2$ 在复球面上对应点分别为 $P_1(X_1,Y_1,Z_1),P_2(X_2,Y_2,Z_2)$，记 $Q_1(x_1,y_1,0),Q_2(x_2,y_2,0)$，证明：$\triangle NP_1P_2$ 和 $\triangle NQ_2Q_1$ 是相似三角形，其中 $N(0,0,1)$ 是北极.

**习题 6** @24

在球极射影下，设复数 $z_1,z_2\in\mathbb{C}$ 在复球面上对应点分别为 $P_1(X_1,Y_1,Z_1),P_2(X_2,Y_2,Z_2)$，定义 $z_1,z_2$ 的弦距离 $d_C(z_1,z_2)$ 为三维欧氏空间中 $P_1,P_2$ 之间的距离，证明：

$$d_C(z_1,z_2)=\frac{2|z_1-z_2|}{\sqrt{1+|z_1|^2}\sqrt{1+|z_2|^2}}.$$

又问，$d_C(z_1,\infty)$ 应该是什么？并求其表达式.

**习题 7** @24

在 $\mathbb{R}^3$ 中取一点 $M=(X_0,Y_0,Z_0)$，考虑球面 $S^2_M:(X-X_0)^2+(Y-Y_0)^2+(Z-Z_0)^2=1$. 从 $S^2_M$ 的北极 $N(X_0,Y_0,Z_0+1)$ 到 $(x,y,0)$ 引直线交 $S^2_M$ 于异于 $N$ 的一点 $P(X,Y,Z)$，得到复数 $z=x+\mathrm{i}y$ 和 $P(X,Y,Z)$ 之间的一一对应，称为广义球极射影. 求广义球极射影对应点 $z=x+\mathrm{i}y$ 和 $X,Y,Z$ 之间满足的关系式.

**习题 8** @24

设 $P_0(X_0,Y_0,Z_0)$ 是复球面 $S^2$ 中异于北极 $N(0,0,1)$ 的一点，$0<r<2$，$C$ 是球面 $(x-X_0)^2+(y-Y_0)^2+(z-Z_0)^2=r^2$ 与 $S^2$ 相交所得圆周.

(1) 若 $r$ 等于点 $P_0$ 到 $N$ 的欧氏距离，求在球极射影下 $C$ 在扩充复平面上的投影所满足的方程.

(2) 若 $r$ 小于点 $P_0$ 到 $N$ 的欧氏距离，求在球极射影下 $C$ 在扩充复平面上的投影所满足的方程.

### 1.5 复变函数（p25–31）

**定义 1.5 (复变函数)** @25

设集合 $E\subset\mathbb{C}$，如果每个 $z\in E$ 都按事先给定的规则 $f$ 有唯一确定的复数 $w\in\mathbb{C}$ 与之对应，则称 $f$ 是定义在 $E$ 上的**复变函数**。称 $z$ 为函数 $f$ 的自变量，$w$ 为 $f$ 的因变量或函数值；称 $E$ 为函数 $f$ 的定义域，$f(E)=\{w:w=f(z),\,z\in E\}$ 为 $f$ 的值域或 $E$ 在 $f$ 下的像。

完整包含定义域、自变量和因变量等因素的复变函数记为 $w=f(z)$，$z\in E$。为方便，通常会省略某些因素，按需要在不同情况下简记为 $w=f(z)$ 或 $f(z)$ 或 $f$。

如果复变函数 $f$ 的值域 $f(E)\subset E'$，也称 $f$ 为 $E$ 到 $E'$ 的**复映射**，记为$$f:E\to E'\subset\mathbb{C},\quad z\mapsto w.\tag{1.30}$$一般可以取 $E'=\mathbb{C}$。

**注 (常见复变函数)** @25

例如，多项式 $p(z)=a_nz^n+a_{n-1}z^{n-1}+\cdots+a_1z+a_0\ (a_n\neq0)$ 与 $f(z)=|z|^2=z\overline{z}$ 都是定义在 $\mathbb{C}$ 上的复变函数；$g(z)=\log\operatorname{Re}z$ 是定义在半平面 $\{z:\operatorname{Re}z>0\}$ 上的复变函数；而 $\gamma(t)=\mathrm{e}^{\mathrm{i}2\pi t}$，$t\in[0,1]$，是定义在区间 $[0,1]$ 上的复变函数。通常的实变量实值函数可以看作特殊的复变函数。

**注 (实部与虚部分解)** @25

对定义在集合 $E$ 上的复变函数 $w=f(z)$，记 $z=x+\mathrm{i}y$，$w=u+\mathrm{i}v$，则 $u=\operatorname{Re}f(z)$，$v=\operatorname{Im}f(z)$ 也都是 $z$ 的函数，从而是实变量 $x,y$ 的二元函数。于是可表示为$$\begin{cases}u=u(x,y),\\ v=v(x,y),\end{cases}\tag{1.31}$$这里 $u(x,y)=\operatorname{Re}f(z)$，$v(x,y)=\operatorname{Im}f(z)$ 分别是 $f(z)$ 的实部和虚部，$f(z)$ 可写成$$f(z)=u(x,y)+\mathrm{i}v(x,y),\tag{1.32}$$上式简记为 $f=u+\mathrm{i}v$。因此，复变函数 $w=f(z)$ 本质上就是两个实二元函数 $u=u(x,y)$，$v=v(x,y)$。

**注 (坐标记法)** @26

在坐标平面中，$z=x+\mathrm{i}y$ 与 $w=u+\mathrm{i}v$ 可分别记为 $z=(x,y)$，$w=(u,v)$。在此记号下，复变函数 $w=f(z)$ 即可记为 $(u,v)=f(x,y)$；若设 $f(x,y)$ 的两个分量为 $u(x,y),v(x,y)$，则 $(u,v)=(u(x,y),v(x,y))$，此即为 (1.31)。而 $f$ 的复映射表示 (1.30) 即为$$f:E\subset\mathbb{R}^2\to\mathbb{R}^2,\quad (x,y)\mapsto(u,v).\tag{1.33}$$

**例 1.8 (平方函数)** @26

设 $f(z)=z^2$。如果 $z=x+\mathrm{i}y$，则$$f(z)=(x+\mathrm{i}y)^2=x^2-y^2+\mathrm{i}2xy,$$即 $f(z)=z^2$ 的实部 $u(x,y)=x^2-y^2$，虚部 $v(x,y)=2xy$。

**定义 1.6 (函数的极限)** @26

设 $f$ 是定义在集合 $E\subset\mathbb{C}$ 上的复变函数，$z_0$ 是 $E$ 的一个极限点。如果存在复数 $\zeta$，使得对任意给定的 $\varepsilon>0$，存在 $\delta>0$，当$$z\in E\ \text{且}\ 0<|z-z_0|<\delta,\quad\text{或等价地}\quad z\in D^*(z_0,\delta)\cap E\tag{1.34}$$时，成立$$|f(z)-\zeta|<\varepsilon,\quad\text{或等价地}\quad f(z)\in D(\zeta,\varepsilon),$$则称当 $z$ 趋向于 $z_0$ 时，$f(z)$ 以 $\zeta$ 为**极限**，或 $f(z)$ **收敛**于 $\zeta$，记为$$\lim_{z\to z_0}f(z)=\zeta,\quad\text{或}\quad f(z)\to\zeta\ (z\to z_0).$$

**注 (极限的实虚部刻画)** @27

类似于复数列的收敛，如果记 $z=x+\mathrm{i}y$，$z_0=x_0+\mathrm{i}y_0$，$f(z)=u(x,y)+\mathrm{i}v(x,y)$，以及 $\zeta=\xi+\mathrm{i}\eta$，则由不等式 (1.7)，$\lim\limits_{z\to z_0}f(z)=\zeta$ 的充要条件为$$\lim_{(x,y)\to(x_0,y_0)}u(x,y)=\xi,\quad \lim_{(x,y)\to(x_0,y_0)}v(x,y)=\eta$$同时成立。

**定义 1.7 (函数的连续性)** @27

设 $f$ 是定义在集合 $E\subset\mathbb{C}$ 上的复变函数，$z_0\in E$。如果对任意给定的 $\varepsilon>0$，存在 $\delta>0$，当$$z\in E\ \text{且}\ |z-z_0|<\delta,\quad\text{或等价地}\quad z\in D(z_0,\delta)\cap E\tag{1.35}$$时，成立$$|f(z)-f(z_0)|<\varepsilon,\quad\text{或等价地}\quad f(z)\in D(f(z_0),\varepsilon),$$则称函数 $f$ 在点 $z_0$ **连续**。

如果 $f$ 在集合 $E$ 上每一点都连续，则称 $f$ 是 $E$ 上的连续函数。

比较 (1.34) 和 (1.35) 可知，如果 $z_0\in E$ 是 $E$ 的极限点，则 $f$ 在 $z_0$ 连续当且仅当 $\lim\limits_{z\to z_0}f(z)=f(z_0)$；如果 $z_0\in E$ 是 $E$ 的孤立点，按定义 $f$ 在 $z_0$ 总是连续的。

按 (1.7)，函数 $f=u+\mathrm{i}v$ 在 $z_0=x_0+\mathrm{i}y_0$ 连续的充要条件是其实部 $u=u(x,y)$ 和虚部 $v=v(x,y)$ 都在 $(x_0,y_0)$ 连续；$f$ 在 $E$ 上连续的充要条件是 $u=u(x,y)$ 和 $v=v(x,y)$ 都在 $E$ 上连续。

**注 (连续函数的基本性质)** @27

和实连续函数类似，复连续函数有如下基本性质：设 $f,g$ 都是 $E$ 上连续函数，则

1. $f\pm g$，$f\cdot g$ 也是 $E$ 上连续函数；2. 如果 $g$ 在 $E$ 上不取零值，则 $f/g$ 也是 $E$ 上连续函数；3. 如果 $h$ 是 $f(E)$ 上连续函数，则复合函数 $h\circ f$ 是 $E$ 上连续函数。

例如，共轭 $f(z)=\overline{z}$ 和模 $f(z)=|z|$ 都是复平面 $\mathbb{C}$ 上连续函数；复多项式 $p(z)=a_nz^n+\cdots+a_1z+a_0\ (n\geqslant1,\,a_n\neq0)$ 也是 $\mathbb{C}$ 上连续函数；有理函数 $R(z)=p(z)/q(z)$（$p(z),q(z)$ 都是多项式）是 $\mathbb{C}\setminus\{z:q(z)=0\}$ 上连续函数。

**注 (辐角的多值性)** @27

对 $z\in\mathbb{C}^*=\mathbb{C}\setminus\{0\}$，辐角 $\arg z$ 可以取无穷多个值，因此 $\arg z$ 不是 $\mathbb{C}^*$ 上的函数。但当 $z\in\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$（$\alpha$ 是给定实数）时，限定辐角满足 $\alpha+2k\pi<\arg z<\alpha+2(k+1)\pi$（给定 $k\in\mathbb{Z}$），则 $\arg z$ 的取值是唯一的。在此限制下，$w=\arg z$ 是 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上函数。

**例 1.9 (辐角函数的连续性)** @27

给定 $\alpha\in[0,2\pi)$，满足 $\alpha+2k\pi<\arg z<\alpha+2(k+1)\pi$ 的辐角函数 $w=\arg z$ 是 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上的连续函数。

**注 (离散点集)** @28

设 $E$ 是复平面 $\mathbb{C}$ 中集合。如果对任意给定的 $z\in E$，存在 $\varepsilon>0$，使得 $D(z,\varepsilon)\cap E=\{z\}$，则称 $E$ 是一个**离散点集**。例如，集合 $\{2k\pi:k\in\mathbb{Z}\}\subset\mathbb{C}$ 是离散点集。

**引理 1.11 (连通集上的常值性)** @28

连通的集合上取值于一个离散点集的连续函数是常值函数。

**推论 1.12 (连续辐角分支)** @28

给定 $\alpha\in[0,2\pi)$ 以及 $z_0\in\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$。取定 $\arg z_0=\theta_0$，则在 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上存在唯一的连续辐角函数 $\arg z$，使得 $\arg z_0=\theta_0$。

**注 (圆盘上的连续辐角)** @29

特别地，任意给定的 $z_0\in\mathbb{C}\setminus\{0\}$ 以及 $0<r<|z_0|$，给定 $\arg z_0=\theta_0$，则存在 $D(z_0,r)$ 上唯一的连续辐角函数 $\arg z$，使得 $\arg z_0=\theta_0$。

**定义 1.8 (一致连续)** @29

设 $f$ 是定义在集合 $E$ 上的复变函数，如果对任意给定的 $\varepsilon>0$，存在 $\delta>0$，使得对任意 $z_1,z_2\in E$，只要 $|z_1-z_2|<\delta$，就有 $|f(z_1)-f(z_2)|<\varepsilon$，则称 $f$ 在 $E$ 上**一致连续**。

同样，$f$ 在 $E$ 上一致连续的充要条件是其实部 $u=u(x,y)$ 和虚部 $v=v(x,y)$ 都在 $E$ 上一致连续。

**命题 1.13 (紧集上的连续性)** @29

1. $\mathbb{C}$ 中紧集上连续函数一定有界。2. $\mathbb{C}$ 中紧集上连续函数一定一致连续。3. $\mathbb{C}$ 中紧集上连续函数的模可以在该紧集上取到最大值和最小值。

需要对 (3) 做一说明：由于复数域不是有序域，无法考虑函数值 $f(z)$ 的最大最小值，而考虑其模 $|f(z)|$ 的最大最小值。

**命题 1.14 (开集原像刻画)** @29

函数连续的充要条件是开集的原像是开集。即若 $f$ 是集合 $E\subset\mathbb{C}$ 上函数，则对 $f(E)$ 中任意开集 $U$，$f^{-1}(U)=\{z\in E:f(z)\in U\}$ 是 $E$ 中开集。

**命题 1.15 (连通性的保持)** @30

连续函数将连通集映成连通集。

**注 (单射、满射与同胚)** @30

设 $E,E'$ 是复平面中集合，$f$ 是定义在 $E$ 上复变函数，满足 $f(E)\subset E'$，则 $f$ 为 $E$ 到 $E'$ 的映射。如果对 $E$ 中任意不同的两点 $z_1,z_2$，$f(z_1)\neq f(z_2)$，则称 $f$ 是 $E$ 上**单射**；如果 $f(E)=E'$，则称 $f$ 是 $E$ 到 $E'$ 的**满射**；如果 $f$ 既是单射又是满射，则称 $f$ 是 $E$ 到 $E'$ 的**双射**。

如果 $f:E\to E'$ 是双射，则对任意给定的 $w\in E'$ 存在唯一的 $z\in E$ 使得 $f(z)=w$。按此规则定义了 $f$ 的**逆映射** $f^{-1}:E'\to E$，$w\mapsto z$。$f^{-1}$ 满足 $f\circ f^{-1}(w)=w$，$w\in E'$，和 $f^{-1}\circ f(z)=z$，$z\in E$，即 $f\circ f^{-1}$ 和 $f^{-1}\circ f$ 都是恒等映射。$f$ 的逆映射 $f^{-1}$ 是一个函数，也称为 $f$ 的**反函数**。显然，逆映射（反函数）也是双射。若 $f:E\to E'$ 及其逆映射 $f^{-1}:E'\to E$ 都连续，则称 $f$ 是 $E$ 到 $E'$ 的**同胚**。

**注 (点列趋向边界)** @30

设 $(z_n)$ 是区域 $\Omega\subset\mathbb{C}$ 中的点列，如果其所有极限点都不在 $\Omega$ 内，称点列 $(z_n)$ **趋向于 $\Omega$ 的边界**。此时，如果 $\Omega$ 是有界集，$(z_n)$ 的极限点都在 $\partial\Omega$ 上；如果 $\Omega$ 是无界集，允许 $(z_n)$ 有子列趋向于 $\infty$，即其极限点在 $\partial_\infty\Omega$ 上。

**命题 1.16 (同胚与区域)** @30

设 $f$ 是区域 $\Omega$ 到区域 $\Omega'$ 的同胚映射，则对 $\Omega$ 中任意子区域 $D$，其像 $G=f(D)$ 也是区域。并且，当自变量趋向于 $\Omega$ 的边界时，因变量也趋向于边界 $\Omega'$ 的边界。

**注 (函数列的逐点收敛)** @30

定义在集合 $E\subset\mathbb{C}$ 上的复变函数序列 $f_1,f_2,\cdots,f_n,\cdots$，记为 $(f_n)$。若当 $n\to\infty$ 时，对每个 $z\in E$，序列 $(f_n(z))$ 都收敛，则称函数列 $(f_n)$ 在 $E$ 上（逐点）收敛，其极限$$f(z)=\lim_{n\to\infty}f_n(z)$$也是 $E$ 上的复变函数。

**注 (一致收敛与内闭一致收敛)** @31

如果对任意给定的 $\varepsilon>0$，存在正整数 $N>0$，当 $n>N$ 时，对一切 $z\in E$ 均成立$$|f_n(z)-f(z)|<\varepsilon,$$则称 $(f_n)$ 在 $E$ 上**一致收敛**于函数 $f$。自然，函数列的一致收敛也有 Cauchy 收敛原理，即 $(f_n)$ 在集合 $E$ 上一致收敛的充要条件是对任意给定 $\varepsilon>0$，存在正整数 $N>0$，当 $n,m>N$ 时，对一切 $z\in E$ 均成立$$|f_n(z)-f_m(z)|<\varepsilon.$$

如果 $(f_n)$ 是定义在区域 $\Omega$ 上的函数序列，且在 $\Omega$ 内的任一紧集上一致收敛，则称函数序列 $(f_n)$ 在区域 $\Omega$ 上**内闭一致收敛**。

记 $f_n(z)=u_n(x,y)+\mathrm{i}v_n(x,y)$，则由 (1.7)，$(f_n)$ 收敛（一致收敛、内闭一致收敛）的充要条件是两个实二元函数序列 $(u_n),(v_n)$ 都收敛（一致收敛、内闭一致收敛）。

**命题 1.17 (一致收敛的极限)** @31

集合上一致收敛（或区域上内闭一致收敛）的连续函数序列的极限函数是连续函数。

#### 习题（p31–32）

**习题 1** @31

证明：(1) 连续函数将闭集映成闭集，举例说明开集的像未必是开集.

(2) 函数连续的充要条件是闭集的原像是闭集.

**习题 2** @31

举例说明：区域关于连续函数的像不一定是区域；区域关于连续函数的逆像也不一定是区域.

**习题 3** @31

证明：复平面上任一函数 $f$ 可以分解为 $f=f_1+f_2+f_3$，其中 $f_1,f_2,f_3$ 满足

$$f_1(\omega z)=f_1(z),\quad f_2(\omega z)=\omega f_2(z),\quad f_3(\omega z)=\omega^2f_3(z),$$

其中 $\omega=\mathrm{e}^{\mathrm{i}2\pi/3}$ 为三次单位根. 将结论推广到 $\omega$ 为 $n$ 次单位根情形.

**习题 4** @31

证明：$\mathbb{C}$ 中紧集 $K$ 上连续函数 $f$ 必定一致连续，且其模 $|f|$ 在 $K$ 上可以取到最大值和最小值.

**习题 5** @31

设函数 $f$ 在区域 $\Omega$ 上一致连续，证明：对任意 $z_0\in\partial\Omega$，极限 $\lim\limits_{z\to z_0}f(z)$ 存在.

**习题 6** @31

设函数 $f$ 在区域 $\Omega$ 上连续，若对任意 $z_0\in\partial\Omega$，极限 $\lim\limits_{z\to z_0}f(z)$ 存在. 定义

$$\tilde{f}(z)=\begin{cases}f(z),&z\in\Omega,\\[4pt] \lim\limits_{\zeta\to z}f(\zeta),&z\in\partial\Omega,\ (\zeta\in\Omega).\end{cases}$$

则 $\tilde{f}$ 是 $\overline{\Omega}$ 上连续函数.

**习题 7** @32

证明：区域 $\Omega$ 中点列 $(z_n)$ 趋向于边界的充要条件是对任意紧集 $K\subset\Omega$，存在 $N>0$，当 $n>N$ 时，$z_n\notin K$.

**习题 8** @32

设映射 $f:E\to E'$ 连续，如果存在连续映射 $g:E'\to E$ 使得复合函数 $f\circ g$ 和 $g\circ f$ 都是恒等映射，证明：$f:E\to E'$ 是同胚，且 $g=f^{-1}$.

**习题 9** @32

设 $E\subset\mathbb{C}$ 是紧集，$f:E\to f(E)$ 是连续单射，证明 $f:E\to f(E)$ 是同胚.

**习题 10** @32

证明：函数序列 $(z^n)$ 在单位圆 $\mathbb{D}$ 上收敛，内闭一致收敛，但不一致收敛.

### 1.6 曲线和同伦（p32–36）

**定义 (曲线的基本概念)** @32

在二维平面 $\mathbb{R}^2$ 中，曲线 $\gamma$ 为区间 $[a,b]$ 到平面 $\mathbb{R}^2$ 的连续映射，即$$\gamma:[a,b]\to\mathbb{R}^2,\quad t\mapsto(x(t),y(t)),$$其中 $x(t),y(t)$ 都是 $[a,b]$ 上的连续函数。在复平面 $\mathbb{C}$ 中，曲线可表示为$$\gamma:[a,b]\to\mathbb{C},\quad t\mapsto\gamma(t)=x(t)+\mathrm{i}y(t),$$即 $\gamma$ 是定义在区间 $[a,b]$ 上的复值连续函数。称 $\gamma(t)$，$t\in[a,b]$ 为 $\gamma$ 的**参数表示**。

按定义，曲线是有方向的，参数 $t$ 增加的方向就是曲线的方向。称 $z_0=\gamma(a)$，$z_1=\gamma(b)$ 分别是曲线的起点与终点，$\gamma$ 是连接 $z_0$ 和 $z_1$ 的曲线。如果 $\gamma(a)=\gamma(b)$，则称 $\gamma$ 为**闭曲线**。如果曲线 $\gamma$ 还是 $[a,b]$ 上的单射，即对 $[a,b]$ 内任意不同的参数 $t_1,t_2$，均有 $\gamma(t_1)\neq\gamma(t_2)$，则称 $\gamma$ 是**简单曲线**。如果 $\gamma$ 是闭曲线，且除 $\gamma(a)=\gamma(b)$ 外是单射，即除了 $t_1=a,t_2=b$ 外的不同两个参数 $t_1,t_2$，均有 $\gamma(t_1)\neq\gamma(t_2)$，则称 $\gamma$ 是**简单闭曲线**或 **Jordan 曲线**。

为方便起见，在不引起混淆的情形下，也用 $\gamma$ 表示曲线的像，即$$\gamma=\{z:z=\gamma(t),\ t\in[a,b]\}.$$因此 $z\in\gamma$ 就表示存在 $t\in[a,b]$ 使得 $z=\gamma(t)$。按命题 1.15，曲线的像是连通集。

作参数的线性变换 $t=(b-a)s+a$，则 $\gamma((b-a)s+a)$，$s\in[0,1]$ 是曲线 $\gamma$ 的另一参数表示。因此，总可将曲线的参数规范化为 $t\in[0,1]$。

**例 1.10 (圆周与线段)** @32

(1) 曲线 $\gamma(t)=z_0+r\mathrm{e}^{\mathrm{i}2\pi t}$，$t\in[0,1]$ 和 $\tilde{\gamma}(t)=z_0+r\mathrm{e}^{\mathrm{i}t}$，$t\in[0,2\pi]$ 表示同一条曲线，都是圆心为 $z_0$，半径为 $r$ 的逆时针旋转一周的圆周 $|z-z_0|=r$。

(2) 曲线 $\sigma(t)=z_0+r\mathrm{e}^{\mathrm{i}4\pi t}$，$t\in[0,1]$ 像也是同样的圆周，但 $\sigma$ 与 $\gamma$ 是两条不同的曲线，$\gamma$ 沿圆周绕一周，而 $\sigma$ 沿圆周绕两周。

(3) 曲线 $\lambda(t)=(1-t)z_0+tz_1$，$t\in[0,1]$ 是以 $z_0$ 为起点，$z_1$ 为终点的线段 $[z_0,z_1]$。

**定义 (逆曲线与曲线和)** @33

以后，$|z-z_0|=r$ 除表示圆周这个集合外，作为曲线，总表示逆时针方向绕一周的圆周，即由例 1.10 (1) 中的曲线 $\gamma$；线段 $[z_0,z_1]$ 总表示以 $z_0$ 为起点，$z_1$ 为终点的有向线段，即例 1.10 (3) 中曲线 $\lambda$。

设有曲线 $\gamma(t)$，$t\in[0,1]$，则曲线 $\gamma^-(t)=\gamma(1-t)$，$t\in[0,1]$ 的起点、终点以及走向与 $\gamma$ 正好相反，称 $\gamma^-$ 为 $\gamma$ 的**逆曲线**。例如，圆周 $|z-z_0|=r$ 的逆为 $\gamma^-(t)=z_0+r\mathrm{e}^{-\mathrm{i}2\pi t}$，$t\in[0,1]$，记为 $(|z-z_0|=r)^-$。线段 $[z_0,z_1]$ 的逆为 $[z_1,z_0]$。

设有两条曲线 $\gamma_1(t),\gamma_2(t)$，$t\in[0,1]$，满足 $\gamma_1(1)=\gamma_2(0)$，即 $\gamma_1$ 的终点为 $\gamma_2$ 的起点。令$$\gamma(t)=\begin{cases}\gamma_1(2t),&t\in[0,1/2];\\ \gamma_2(2t-1),&t\in[1/2,1].\end{cases}$$则 $\gamma(t)$，$t\in[0,1]$ 是一条曲线，称为 $\gamma_1$ 与 $\gamma_2$ 的**和**，记为$$\gamma=\gamma_1+\gamma_2.$$类似地，若有曲线 $\gamma_1,\gamma_2,\cdots,\gamma_m$，满足 $\gamma_j$ 的终点是 $\gamma_{j+1}$ 的起点，$j=1,2,\cdots,m-1$，则可类似定义它们的和 $\gamma=\gamma_1+\gamma_2+\cdots+\gamma_m$。例如，$[z_0,z_1]+[z_1,z_2]+\cdots+[z_{n-1},z_n]$ 表示以 $z_0,z_1,z_2,\cdots,z_{n-1},z_n\in\mathbb{C}$ 为顶点的折线。

对集合 $E\subset\mathbb{C}$，如果曲线 $\gamma:[a,b]\to E$，即 $\gamma$ 的像包含在 $E$ 内，则称 $\gamma$ 是集合 $E$ 内的曲线。

**定理 1.18** @33

设 $U$ 是复平面中开集。那么 $U$ 为连通的充要条件是 $U$ 内任意给定两点都存在 $U$ 内曲线连接这两点。

**注 (连通的连通分支)** @34

设 $c$ 是开集 $U$ 中一点。$U$ 中含有 $c$ 的最大连通子集 $D$ 称为 $U$ 的一个**连通分支**，即 $D$ 连通，且 $U$ 中任何包含 $c$ 的连通子集都是 $D$ 的子集。由上述定理容易验证，开集的每个连通分支是一个区域，任何两个不同的连通分支互不相交，每个非空开集都可以分解成它的连通分支的并集。

**注 (开区间上的曲线)** @34

有时候也考虑定义在开区间 $(a,b)$（或半开区间 $[a,b)$ 等）上的连续映射 $\gamma$ 所构成的曲线。这时候曲线的像可能延伸到无穷远点，如直线和射线。过 $z_0$ 方向向量为 $a$ 的直线 $\ell$ 的参数表示为 $\ell(t)=at+z_0$，$t\in(-\infty,+\infty)$；从 $z_0$ 出发，角度为 $\theta$ 的射线 $\gamma$（含端点）的参数表示为 $\gamma(t)=z_0+t\mathrm{e}^{\mathrm{i}\theta}$，$t\in[0,+\infty)$。

**定义 1.9 (定端同伦)** @34

设 $\Omega\subset\mathbb{C}$ 是区域，$z_0,z_1\in\Omega$。设 $\gamma_1,\gamma_2$ 是 $\Omega$ 内连接 $z_0,z_1$ 的两条曲线，即 $\gamma_1,\gamma_2:[a,b]\to\Omega$ 连续，且满足 $\gamma_0(a)=\gamma_1(a)=z_0$，$\gamma_0(b)=\gamma_1(b)=z_1$。如果存在连续映射 $H:[0,1]\times[a,b]\to\Omega$，$(s,t)\mapsto H(s,t)$ 满足

(1) $H(0,t)=\gamma_0(t)$，$H(1,t)=\gamma_1(t)$，$t\in[a,b]$。

(2) $H(s,a)=z_0$，$H(s,b)=z_1$，$s\in[0,1]$。

则称曲线 $\gamma_0,\gamma_1$ 在 $\Omega$ 内**定端同伦**，简称**同伦**，记为 $\gamma_0\sim\gamma_1$。称 $H$ 为 $\gamma_0$ 和 $\gamma_1$ 间的**同伦映射**。

直观上，曲线 $\gamma_0,\gamma_1$ 在 $\Omega$ 内定端同伦，是指 $\gamma_0$ 可以在 $\Omega$ 内连续变化到 $\gamma_1$，且保持端点不动。事实上，若记 $\gamma_s(t)=H(s,t)$，$t\in[a,b]$，则对给定的 $s\in[0,1]$，$\gamma_s$ 都是 $\Omega$ 内连接 $z_0,z_1$ 的曲线，且当 $s$ 从 $0$ 连续变化到 $1$ 时，$\gamma_s$ 就在 $\Omega$ 内从 $\gamma_0$ 连续变化到 $\gamma_1$。如图，图 1 两条曲线同伦，图 2 两条曲线则不同伦。

**定义 1.10 (自由同伦)** @35

设 $\Omega\subset\mathbb{C}$ 是区域，$\gamma_1,\gamma_2$ 是 $\Omega$ 两条闭曲线，即 $\gamma_1,\gamma_2:[a,b]\to\Omega$ 连续，且满足 $\gamma_0(a)=\gamma_0(b)$，$\gamma_1(a)=\gamma_1(b)$。如果存在连续映射 $H:[0,1]\times[a,b]\to\Omega$，$(s,t)\mapsto H(s,t)$ 满足

(1) $H(0,t)=\gamma_0(t)$，$H(1,t)=\gamma_1(t)$，$t\in[a,b]$。

(2) $H(s,a)=H(s,b)$，$s\in[0,1]$。

则称闭曲线 $\gamma_0,\gamma_1$ 在 $\Omega$ 内**自由同伦**，也简称**同伦**，记为 $\gamma_0\sim\gamma_1$。称 $H$ 为 $\gamma_0$ 和 $\gamma_1$ 间的**同伦映射**。

同样，闭曲线 $\gamma_0,\gamma_1$ 在 $\Omega$ 内同伦的直观解释是 $\gamma_0$ 可以在 $\Omega$ 内连续变化到 $\gamma_1$，且变化过程中保持曲线是闭曲线，此时不要求端点保持不动。若记 $\gamma_s(t)=H(s,t)$，$t\in[a,b]$，则 $\gamma_s$ 都 $\Omega$ 内是闭曲线，且当 $s$ 从 $0$ 连续变化到 $1$ 时，$\gamma_s$ 从 $\gamma_0$ 连续变化到 $\gamma_1$。如图，图 1 两条闭曲线同伦，图 2 两条闭曲线不同伦。

容易验证，同伦是一种等价关系，即 $\gamma\sim\gamma$；若 $\gamma_0\sim\gamma_1$，则 $\gamma_1\sim\gamma_0$；若 $\gamma_0\sim\gamma_1$，$\gamma_1\sim\gamma_2$，则 $\gamma_0\sim\gamma_2$。这里 $\gamma,\gamma_0,\gamma_1,\gamma_2$ 是区域 $\Omega$ 内曲线，或者具有相同起点和相同终点，或者都是闭曲线。

给定点 $z_0\in\Omega$，则 $\gamma(t)\equiv z_0$，$t\in[a,b]$ 是闭曲线，故 $\Omega$ 内一个点也是闭曲线。如果 $\Omega$ 内闭曲线 $\gamma$ 同伦于某个点 $z_0\in\Omega$，称 $\gamma$ 在 $\Omega$ 内**零伦**。

**定义 1.11 (单连通区域)** @35

如果区域 $\Omega$ 内的任一闭曲线都零伦，则称该区域 $\Omega$ 为**单连通区域**。

设 $\Omega$ 为复平面中区域。如果对任意两点 $z_0,z_1\in\Omega$，线段 $[z_0,z_1]\subset\Omega$，则称 $\Omega$ 为**凸区域**。如果存在 $z_0\in\Omega$ 使得对任意给定的 $z\in\Omega$，线段 $[z_0,z]\subset\Omega$，则称 $\Omega$ 为**星形区域**。显然，凸区域是星形区域。

**例 1.11 (凸区域与星形区域)** @35

凸区域和星形区域都是单连通区域。

**定理 1.19** @36

$\Omega\subset\mathbb{C}$ 是单连通区域的充要条件是 $\mathbb{C}_\infty\setminus\Omega$ 是连通集。

这个定理以及下面的 Jordan 曲线定理的证明将在后面给出。

**定理 1.20 (Jordan 曲线定理)** @36

复平面中一条 Jordan 曲线将平面划分成两个区域，一个有界区域，一个无界区域，它们以该 Jordan 曲线为公共边界。

有界区域称为 Jordan 曲线的**内部区域**，无界区域称为 Jordan 曲线的**外部区域**。内部区域是一个单连通区域，外部区域并上 $\infty$ 点是扩充复平面中单连通区域。

#### 习题（p36）

**习题 1** @36

对给定的下列曲线，画出曲线的图形，判断哪条曲线是闭曲线.

(1) $\gamma(t)=\mathrm{e}^{\mathrm{i}t}+2\mathrm{e}^{-\mathrm{i}t}$，$0\le t\le2\pi$；

(2) $\gamma(t)=t+\mathrm{i}/t$，$-\infty<t<0$；

(3) $\gamma(t)=t+\mathrm{i}\sqrt{1+t^2}$，$-1\le t\le1$.

**习题 2** @36

设 $\gamma:[a,b]\to\mathbb{C}$ 是曲线，证明对任意给定的 $\varepsilon>0$，存在折线 $L:[a,b]\to\mathbb{C}$，使得 $|\gamma(t)-L(t)|<\varepsilon$ 对 $t\in[a,b]$ 一致成立.

**习题 3** @36

证明：

(1) 非空开集的每个连通分支是区域；

(2) 非空开集的任何两个连通分支互不相交；

(3) 非空开集的每个连通分支都是该开集的既开又闭的子集；

(4) 非空开集有有限或可数无限多个连通分支.

**习题 4** @36

设 $E\subset\mathbb{C}$ 是一个连通紧集，$D$ 是开集 $\mathbb{C}\setminus E$ 的一个有界连通分支（若存在），证明：(1) $\partial D\subset E$，(2) $\operatorname{diam}D\le\operatorname{diam}E$.

**习题 5** @36

验证同伦是等价关系.

**习题 6** @36

证明：区域 $\Omega$ 是单连通区域的充要条件是对 $\Omega$ 内任意两条有相同起点和相同终点的曲线都在 $\Omega$ 内定端同伦.

## 第2章 全纯函数

### 2.1 全纯函数及性质（p37–44）

**定义 2.1 (实变量可微)** @37

回顾 $\mathbb{R}^2$ 中区域 $\Omega$ 上实值二元函数 $u=u(x,y)$ 的可微性。对 $(x_0,y_0)\in\Omega$，记自变量增量 $\Delta x=x-x_0$，$\Delta y=y-y_0$，如果存在实数 $a,b$ 使得函数增量$$\Delta u=u(x_0+\Delta x,y_0+\Delta y)-u(x_0,y_0)$$满足$$\Delta u=\frac{\partial u}{\partial x}(x_0,y_0)\Delta x+\frac{\partial u}{\partial y}(x_0,y_0)\Delta y+o\Big(\sqrt{\Delta x^2+\Delta y^2}\Big),\tag{2.1}$$此处 $o(t)$ 表示无穷小量 $t$ 的高阶无穷小量，则称 $u$ 在 $(x_0,y_0)$ **可微**。此时 $a,b$ 分别是 $u$ 在 $(x_0,y_0)$ 关于 $x,y$ 的偏导数：$$a=\frac{\partial u}{\partial x}(x_0,y_0),\qquad b=\frac{\partial u}{\partial y}(x_0,y_0).$$

如果 $u$ 在 $\Omega$ 上每一点都可微，则 $u$ 是 $\Omega$ 上可微函数，其微分为$$\mathrm{d}u=\frac{\partial u}{\partial x}\mathrm{d}x+\frac{\partial u}{\partial y}\mathrm{d}y.$$$u$ 关于 $x,y$ 的偏导数也记为 $u_x$，$u_y$。

下面考虑复变函数的可微性。设 $f$ 是区域 $\Omega$ 上复变函数，$f(z)=u(x,y)+\mathrm{i}v(x,y)$。对 $z_0=x_0+\mathrm{i}y_0\in\Omega$，如果 $f$ 的实部和虚部函数 $u=u(x,y)$，$v=v(x,y)$ 都在 $(x_0,y_0)$ 可微，则称 $f$ 在 $z_0$ 关于实变量 $(x,y)$ 可微，简称**实可微**。如果 $f$ 在区域 $\Omega$ 上每一点都实可微，则称 $f$ 在区域 $\Omega$ 上关于实变量可微，或称 $f$ 在 $\Omega$ 上实可微。

若 $f=u+\mathrm{i}v$ 在 $z_0$ 实可微，则 $f$ 关于 $x,y$ 的偏导数$$\frac{\partial f}{\partial x}=\frac{\partial u}{\partial x}+\mathrm{i}\frac{\partial v}{\partial x},\qquad \frac{\partial f}{\partial y}=\frac{\partial u}{\partial y}+\mathrm{i}\frac{\partial v}{\partial y},\tag{2.2}$$也记为 $f_x=u_x+\mathrm{i}v_x$，$f_y=u_y+\mathrm{i}v_y$。

**定理 2.1 (实可微的充要条件)** @38

函数 $f=u+\mathrm{i}v$ 在 $z_0=x_0+\mathrm{i}y_0$ 实可微的充要条件是存在复常数 $c_1,c_2$ 使得$$\Delta f=c_1\Delta x+c_2\Delta y+o(|\Delta z|),\tag{2.3}$$其中 $\Delta f=f(z_0+\Delta z)-f(z_0)$，$\Delta z=z-z_0=\Delta x+\mathrm{i}\Delta y$，$|\Delta z|=\sqrt{\Delta x^2+\Delta y^2}$。可微时，$$c_1=\frac{\partial f}{\partial x}(z_0),\qquad c_2=\frac{\partial f}{\partial y}(z_0).\tag{2.4}$$

当 $f$ 实可微时，其微分为$$\mathrm{d}f=\mathrm{d}u+\mathrm{i}\mathrm{d}v=\frac{\partial f}{\partial x}\mathrm{d}x+\frac{\partial f}{\partial y}\mathrm{d}y.\tag{2.7}$$

**定义 2.2 (连续可微函数)** @38

设 $f=u+\mathrm{i}v$ 是区域 $\Omega$ 上复变函数。如果 $u=u(x,y)$，$v=v(x,y)$ 都是 $\Omega$ 上 $C^k$ 函数，即具有 $k$ 阶连续偏导数（$k\ge 1$ 为自然数），则称 $f$ 是 $\Omega$ 上 $C^k$ 函数。$C^1$ 函数也称**连续可微函数**。

另一方面，将复变函数看作复变量 $z$ 的一元函数，则可以类似于实一元函数引入关于复变量 $z$ 可微的概念。

**定义 2.3 (关于复变量可微)** @39

设 $f$ 是区域 $\Omega\subset\mathbb{C}$ 上复变函数，$z_0\in\Omega$。记 $\Delta z=z-z_0$。若存在复常数 $c$ 使得函数增量 $\Delta f=f(z_0+\Delta z)-f(z_0)$ 满足$$\Delta f=c\Delta z+o(|\Delta z|),\tag{2.8}$$则称 $f$ 在 $z_0$ 点关于复变量 $z$ 可微，或简称**复可微**。

**定义 2.4 (复可导与导数)** @39

设 $f$ 是区域 $\Omega\subset\mathbb{C}$ 上复变函数，$z_0\in\Omega$。如果极限$$\lim_{\Delta z\to 0}\frac{\Delta f}{\Delta z}=\lim_{\Delta z\to 0}\frac{f(z_0+\Delta z)-f(z_0)}{\Delta z}=c\tag{2.9}$$存在，则称 $f$ 在 $z_0$ 点**复可导**，简称可导。其极限 $c$ 称为 $f(z)$ 在 $z_0$ 点的**导数**，记为 $f'(z_0)$ 或 $\dfrac{\mathrm{d}f}{\mathrm{d}z}(z_0)$。

和实一元函数可微和可导等价一样，容易看出，复可微和复可导也等价。可导时，(2.8) 成为$$\Delta f=f'(z_0)\Delta z+o(|\Delta z|).\tag{2.10}$$

复变函数的复可导（或复可微）的定义在形式上与实一元函数可导（或可微）相同，实一元函数导数的一些基本法则及性质对复变函数的导数同样成立。如可导必连续，求导满足四则运算法则，以及复合函数求导满足链式法则等等。又如常值函数的导数为零，即 $(c)'=0$。多项式$$p(z)=a_nz^n+a_{n-1}z^{n-1}+\cdots+a_1z+a_0,\qquad (n\ge 1,\ a_n\ne 0)$$在任一点 $z\in\mathbb{C}$ 都复可导，其导数是$$p'(z)=na_nz^{n-1}+(n-1)a_{n-1}z^{n-2}+\cdots+a_1.$$

但是，尽管复导数（或复可微）在形式上与实一元函数导数（或微分）一样，由于复变函数本质上是实二元映射，(2.9) 极限存在比实一元函数可导定义中极限存在要求更高。事实上，一个复变函数关于实变量 $(x,y)$ 可微，也未必关于复变量 $z$ 可微。

**例 2.1 (模平方函数的可微性)** @39

判断函数 $f(z)=|z|^2$ 关于实变量和复变量的可微性。

解：记 $f(z)=u(x,y)+\mathrm{i}v(x,y)$，则 $u(x,y)=x^2+y^2$，$v(x,y)=0$，这两者都是关于 $(x,y)$ 的可微函数。因此 $f(z)=|z|^2$ 在复平面上任一点都关于实变量可微。

另一方面，对任意给定的 $z_0\in\mathbb{C}$，考虑极限$$\lim_{\Delta z\to 0}\frac{\Delta f}{\Delta z}=\lim_{\Delta z\to 0}\frac{(z_0+\Delta z)\overline{(z_0+\Delta z)}-z_0\overline{z_0}}{\Delta z}=\lim_{\Delta z\to 0}\Big(\overline{z_0+\Delta z}+z_0\frac{\overline{\Delta z}}{\Delta z}\Big).\tag{2.11}$$

若 $z_0=0$，则上式右端极限为 $0$，故 $f(z)=|z|^2$ 在 $0$ 点复可微，且 $f'(0)=0$。

若 $z_0\ne 0$，记 $\Delta z=r\mathrm{e}^{\mathrm{i}\theta}$，则 $\Delta z\to 0$ 等价于 $r\to 0$。对于给定的 $\theta$，上式右端为$$\lim_{r\to 0}\Big(\overline{z_0}+r\mathrm{e}^{-\mathrm{i}\theta}+z_0\frac{r\mathrm{e}^{-\mathrm{i}\theta}}{r\mathrm{e}^{\mathrm{i}\theta}}\Big)=\overline{z_0}+z_0\mathrm{e}^{-2\mathrm{i}\theta}.$$对不同的 $\theta$ 有不同的极限值，即当 $\Delta z$ 沿着角度 $\theta$ 不同的射线趋向于 $0$ 时其极限各不相同，从而极限 (2.11) 不存在，即 $f(z)=|z|^2$ 在 $z_0\ne 0$ 处关于复变量不可微。

**定理 2.2 (Cauchy-Riemann 条件)** @40

函数 $f(z)=u(x,y)+\mathrm{i}v(x,y)$ 在 $z_0=x_0+\mathrm{i}y_0$ 处复可微的充要条件是 $f$ 在 $z_0$ 点实可微，且 $u=u(x,y)$，$v=v(x,y)$ 在 $(x_0,y_0)$ 处满足如下 Cauchy-Riemann 方程$$\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\qquad \frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}.\tag{2.12}$$此时，$$f'(z_0)=\frac{\partial f}{\partial x}(z_0)=-\mathrm{i}\frac{\partial f}{\partial y}(z_0).\tag{2.13}$$

**定义 2.5 (全纯函数)** @41

设 $f$ 是定义在区域 $\Omega$ 上复变函数。如果 $f$ 在 $\Omega$ 内每一点处都复可微，则称 $f$ 在区域 $\Omega$ 上**全纯**，或称 $f$ 是区域 $\Omega$ 上**全纯函数**；如果又有 $f(\Omega)\subset\Omega'$，则 $f:\Omega\to\Omega'$ 也称为 $\Omega$ 到 $\Omega'$ 的**全纯映射**。

**定理 2.3 (全纯的充要条件)** @41

函数 $f$ 在区域 $\Omega$ 上全纯的充要条件是 $f$ 在 $\Omega$ 上关于实变量可微，且处处满足 Cauchy-Riemann 方程 (2.12)。

由复可微的性质，即可得到全纯函数的如下性质：设 $f,g$ 在区域 $\Omega$ 上全纯，则

1. $f\pm g$，$fg$ 在 $\Omega$ 上全纯；2. 如果 $g(z)\ne 0$，$z\in\Omega$，则 $f/g$ 也在 $\Omega$ 上全纯；3. 如果函数 $h$ 在区域 $\Omega'$ 上全纯，且 $\Omega'\supset f(\Omega)$，则复合函数 $h\circ f$ 在 $\Omega$ 上全纯。

进一步，规定一个函数 $f$ 在一个点 $z_0$ 全纯，是指该函数在 $z_0$ 的某个邻域内有定义，且在该邻域内全纯。更一般地，一个函数 $f$ 在一个集合 $E$ 上全纯，是指 $f$ 在集合 $E$ 的每一点全纯。当集合 $E$ 为区域时，定义和区域上全纯函数的原始定义相容。

常值函数和多项式是复平面 $\mathbb{C}$ 上全纯函数。例 2.1 表明，$f(z)=|z|^2$ 在 $\mathbb{C}$ 上任一点都不全纯，即使在 $0$ 点也不全纯。

**定理 2.4 (导数恒为零)** @41

若 $f$ 在区域 $\Omega$ 上全纯，且在 $\Omega$ 上恒成立 $f'(z)=0$，则 $f$ 是常值函数。

**例 2.2 (实部为常数的全纯函数)** @41

如果函数 $f$ 在区域 $\Omega$ 上全纯，且 $\operatorname{Re}f(z)$（或 $\operatorname{Im}f(z)$）在 $\Omega$ 上恒为常数，证明 $f$ 是常值函数。

证明：因 $u(x,y)=\operatorname{Re}f(z)$ 为常值函数，故 $u(x,y)$ 关于 $x,y$ 的偏导数均为 $0$。由 Cauchy-Riemann 方程，$v(x,y)=\operatorname{Im}f(z)$ 关于 $x,y$ 的偏导数也为 $0$，因而也是常值函数。从而 $f$ 本身是常值函数。

**注 (形式偏导数的引入)** @42

注意到$$\begin{cases} z=x+\mathrm{i}y,\\ \bar z=x-\mathrm{i}y,\end{cases}\quad\text{或}\quad \begin{cases} x=\frac{1}{2}(z+\bar z),\\ y=\frac{1}{2\mathrm{i}}(z-\bar z).\end{cases}\tag{2.15}$$将其代入 (1.32) 得$$f(z)=u\Big(\frac{z+\bar z}{2},\frac{z-\bar z}{2\mathrm{i}}\Big)+\mathrm{i}v\Big(\frac{z+\bar z}{2},\frac{z-\bar z}{2\mathrm{i}}\Big),$$可知，任一复变函数都可看作 $z$ 和 $\bar z$ 的函数（尽管 $\bar z$ 本身也是 $z$ 的函数）。如果在上式中人为地将 $z$ 和 $\bar z$ 看作两个“相互独立”的变量，(2.15) 在形式上可以视作坐标变换，于是可以形式地用求偏导数的链式法则引入可微函数 $f$ 关于复变量 $z$ 和 $\bar z$ 的偏导数：$$\frac{\partial f}{\partial z}=\frac{\partial f}{\partial x}\frac{\partial x}{\partial z}+\frac{\partial f}{\partial y}\frac{\partial y}{\partial z}=\frac{1}{2}\Big(\frac{\partial f}{\partial x}+\frac{1}{\mathrm{i}}\frac{\partial f}{\partial y}\Big),$$$$\frac{\partial f}{\partial\bar z}=\frac{\partial f}{\partial x}\frac{\partial x}{\partial\bar z}+\frac{\partial f}{\partial y}\frac{\partial y}{\partial\bar z}=\frac{1}{2}\Big(\frac{\partial f}{\partial x}-\frac{1}{\mathrm{i}}\frac{\partial f}{\partial y}\Big).$$称$$\frac{\partial}{\partial z}=\frac{1}{2}\Big(\frac{\partial}{\partial x}+\frac{1}{\mathrm{i}}\frac{\partial}{\partial y}\Big),\qquad \frac{\partial}{\partial\bar z}=\frac{1}{2}\Big(\frac{\partial}{\partial x}-\frac{1}{\mathrm{i}}\frac{\partial}{\partial y}\Big)\tag{2.16}$$为关于 $z$ 和 $\bar z$ 的**形式偏导数**。

**定理 2.5 (形式偏导数的增量表示)** @42

函数 $f$ 在 $z_0$ 实可微的充要条件是存在复常数 $C_1,C_2$ 使得函数增量 $\Delta f$ 满足$$\Delta f=C_1\Delta z+C_2\overline{\Delta z}+o(|\Delta z|).$$且可微时，$$C_1=\frac{\partial f}{\partial z}(z_0),\qquad C_2=\frac{\partial f}{\partial\bar z}(z_0).$$因此，$f$ 实可微时，$$\Delta f=\frac{\partial f}{\partial z}(z_0)\Delta z+\frac{\partial f}{\partial\bar z}(z_0)\overline{\Delta z}+o(|\Delta z|),\tag{2.17}$$且 $f$ 的微分 (2.7) 可改写为$$\mathrm{d}f=\frac{\partial f}{\partial z}\mathrm{d}z+\frac{\partial f}{\partial\bar z}\mathrm{d}\bar z,\tag{2.18}$$其中 $\mathrm{d}z=\mathrm{d}x+\mathrm{i}\mathrm{d}y$，$\mathrm{d}\bar z=\mathrm{d}x-\mathrm{i}\mathrm{d}y$。

**注 (形式偏导数的另一途径)** @43

定理 2.5 是引入形式偏导数的另一途径，即将定理中的 $C_1,C_2$ 分别定义为 $f$ 在 $z_0$ 点关于 $z$ 和 $\bar z$ 的形式偏导数，这也许是更合理的引入方式。$f$ 关于 $z,\bar z$ 的形式偏导数也记为 $f_z$，$f_{\bar z}$。

**例 2.3 (形式偏导数的计算)** @43

设 $f(z)=x^2+y^2+\mathrm{i}(x^2-y^2)$。求 $f$ 的形式偏导数 $\dfrac{\partial f}{\partial z}$，$\dfrac{\partial f}{\partial\bar z}$。

解：由 (2.15)，$f(z)$ 可写成$$f(z)=\frac{\mathrm{i}}{2}z^2+z\bar z+\frac{\mathrm{i}}{2}\bar z^2.$$因此$$\frac{\partial f}{\partial z}=\mathrm{i}z+\bar z,\qquad \frac{\partial f}{\partial\bar z}=z+\mathrm{i}\bar z.$$

**注 (形式偏导数的运算法则)** @43

形式偏导数具有一般偏导数的关于四则运算、复合函数的运算法则。设 $f,g$ 都实可微，则

1. （线性）$\dfrac{\partial(f\pm g)}{\partial z}=\dfrac{\partial f}{\partial z}\pm\dfrac{\partial g}{\partial z}$，$\dfrac{\partial(f\pm g)}{\partial\bar z}=\dfrac{\partial f}{\partial\bar z}\pm\dfrac{\partial g}{\partial\bar z}$。2. （乘法）$\dfrac{\partial fg}{\partial z}=\dfrac{\partial f}{\partial z}g+f\dfrac{\partial g}{\partial z}$，$\dfrac{\partial fg}{\partial\bar z}=\dfrac{\partial f}{\partial\bar z}g+f\dfrac{\partial g}{\partial\bar z}$。3. （复合函数）设 $\zeta=f(z)$，$w=h(\zeta)$ 都实可微，则$$\frac{\partial(h\circ f)}{\partial z}=\frac{\partial h}{\partial\zeta}\frac{\partial f}{\partial z}+\frac{\partial h}{\partial\bar\zeta}\frac{\partial\bar f}{\partial z},\qquad \frac{\partial(h\circ f)}{\partial\bar z}=\frac{\partial h}{\partial\zeta}\frac{\partial f}{\partial\bar z}+\frac{\partial h}{\partial\bar\zeta}\frac{\partial\bar f}{\partial\bar z}.\tag{2.19}$$4. （共轭函数）若 $f=u+\mathrm{i}v$，则 $\bar f=u-\mathrm{i}v$ 可微，且$$\frac{\partial\bar f}{\partial z}=\overline{\Big(\frac{\partial f}{\partial\bar z}\Big)},\qquad \frac{\partial\bar f}{\partial\bar z}=\overline{\Big(\frac{\partial f}{\partial z}\Big)}.\tag{2.20}$$

**例 2.4 (复合的形式偏导数)** @43

设 $f(z)=\log(1+|z|^2)$，求 $f$ 的形式偏导数。

解：$f$ 可以视作 $w=\log\zeta$，$\zeta=1+|z|^2=1+z\bar z$ 的复合函数，因此，按复合函数求导法则 (2.19)，$$\frac{\partial f}{\partial z}=\frac{\partial\log\zeta}{\partial\zeta}\frac{\partial\zeta}{\partial z}+\frac{\partial\log\zeta}{\partial\bar\zeta}\frac{\partial\bar\zeta}{\partial z}=\frac{\bar z}{1+|z|^2},$$$$\frac{\partial f}{\partial\bar z}=\frac{\partial\log\zeta}{\partial\zeta}\frac{\partial\zeta}{\partial\bar z}+\frac{\partial\log\zeta}{\partial\bar\zeta}\frac{\partial\bar\zeta}{\partial\bar z}=\frac{z}{1+|z|^2}.$$此处要注意 $\partial\log\zeta/\partial\bar\zeta=0$。

**注 (Cauchy-Riemann 方程的复形式)** @44

利用形式偏导数，按 (2.14)，Cauchy-Riemann 方程可写成如下简洁形式$$\frac{\partial f}{\partial\bar z}=0.\tag{2.21}$$上式也称为 Cauchy-Riemann 方程的**复形式**。在满足 Cauchy-Riemann 方程时，$$\frac{\partial f}{\partial z}=\frac{1}{2}\Big(\frac{\partial f}{\partial x}-\mathrm{i}\frac{\partial f}{\partial y}\Big)=\frac{\partial f}{\partial x}=f'(z),$$(2.17) 变为 (2.10)，$f$ 的微分为$$\mathrm{d}f=f'(z)\mathrm{d}z.$$

直接比较 (2.10) 和 (2.17) 立即可得：$f$ 复可微当且仅当 $f$ 实可微，且 $\partial f/\partial\bar z=0$ 及 $\partial f/\partial z=f'$，这就是定理 2.2。由此可以看出，利用形式偏导数，定理 2.2 的证明变得极为直观。并且，由 Cauchy-Riemann 方程的复形式 (2.21)，全纯函数可以通俗地理解为是不依赖于变量 $\bar z$、只依赖于变量 $z$ 的可微函数。这也是全纯函数尽管是平面区域到平面的映射，却可以像一元函数一样来处理的直观原因。

例如，多项式 $p(z)=a_nz^n+\cdots+a_1z+a_0$ 是实可微的，只依赖于变量 $z$，是全纯函数。$f(z)=|z|^2=z\bar z$，不是全纯函数。要注意的是，这不是判别一个函数是否全纯的严格判据，因为 $\bar z$ 和 $z$ 实际上并非是相互独立的变量，有时很难明确判断一个函数是否依赖于变量 $\bar z$，如 $f(z)=|z|^2$ 表面上并没有出现变量 $\bar z$，但不全纯。

注：式 (2.12)，(2.13) 和 (2.21) 是同一个 Cauchy-Riemann 方程的不同表示形式，它们各有其方便之处，可按不同需要使用其中的之一。

**注 (形式偏导数的独立性)** @44

(2.15) 形式上与坐标变换相同，但为何 $x,y$ 是两个独立变量，而 $z,\bar z$ 不再独立了呢？这可按如下观点理解：如果 $x,y$ 都是复变量，则变换$$\begin{cases} \xi=x+\mathrm{i}y,\\ \eta=x-\mathrm{i}y\end{cases}$$是复变量之间的变量代换，此时，$\xi,\eta$ 是两个真实独立的复变量。当上述坐标变换中的 $x,y$ 限制在实数轴上时便得到 (2.15)，此时，$\xi=z$，$\eta=\bar z$ 就不再独立。事实上，此时变量 $x,y$ 都只有一个自由度（位于直线上），而变量 $z$ 已经有两个自由度（位于平面上），故而 $\bar z$ 不可能再有任何自由度了，失去了独立性。

#### 习题（p44–45）

**习题 1** @44

证明函数 $f(z)=\operatorname{Re}z$，$g(z)=\operatorname{Im}z$ 点点不可导.

**习题 2** @45

设 $f(z)=\sqrt{xy}$，证明：$f(z)$ 在 $0$ 点满足 Cauchy-Riemann 方程，但 $f$ 在 $0$ 点关于实变量不可微.

**习题 3** @45

设 $f(z)=az^2+bz\bar z+c\bar z^2$，其中 $a,b,c$ 为复数. 证明 $f$ 在 $z$ 点可导当且仅当 $bz+2c\bar z=0$.

**习题 4** @45

设 $u(x,y)=\sin x\sinh y$，$v(x,y)=\cos x\cosh y$，证明 $f(z)=u(x,y)+\mathrm{i}v(x,y)$ 是全纯函数.

**习题 5** @45

设 $f(z)=\mathrm{e}^x(a\cos y+\mathrm{i}b\sin y)$，其中 $a,b$ 为实常数. 给出 $f$ 全纯的充要条件.

**习题 6** @45

记 $z=r(\cos\theta+\mathrm{i}\sin\theta)$，则函数 $f$ 有极坐标表示 $f(z)=u(r,\theta)+\mathrm{i}v(r,\theta)$. 在可微假设下，证明 Cauchy-Riemann 方程的极坐标形式为

$$\frac{\partial u}{\partial r}=\frac{1}{r}\frac{\partial v}{\partial\theta},\qquad \frac{\partial v}{\partial r}=-\frac{1}{r}\frac{\partial u}{\partial\theta}.$$

**习题 7** @45

如果 $f(z)$ 是区域 $\Omega$ 上全纯函数，证明 $g(z)=f(\bar z)$ 是区域 $\mathcal{U}=\{z:\bar z\in\Omega\}$ 上全纯函数，且 $g'(z)=\overline{f'(\bar z)}$.

**习题 8** @45

如果 $f(z)$ 和 $\overline{f(z)}$ 都是区域 $\Omega$ 上全纯函数，证明 $f(z)$ 是常数.

**习题 9** @45

如果 $f$ 是区域 $\Omega$ 上全纯函数，且 $|f(z)|$ 在 $\Omega$ 上恒为常数，证明 $f$ 是 $\Omega$ 上常值函数.

**习题 10** @45

对下列函数 $f$，计算形式偏导数 $\partial f/\partial z$，$\partial f/\partial\bar z$.

(1) $f(z)=z^2+\mathrm{i}|z|^2$，(2) $f(z)=\log(1+|z|^2)$，

(3) $f(z)=\mathrm{e}^x+\mathrm{i}\mathrm{e}^y$，(4) $f(z)=\arctan(y/x)$，$(x>0)$.

**习题 11** @45

验证 (2.19) 和 (2.20).

### 2.2 全纯函数的共形性（p45–50）

本节中所有函数都规定为 $C^1$ 函数，即关于实变量 $(x,y)$ 连续可微；对全纯函数也暂时要求其为 $C^1$。由于区域 $\Omega$ 上复变函数 $f=u+\mathrm{i}v$ 也是 $\Omega$ 到平面 $\mathbb{R}^2$ 的实二元映射 $f:\Omega\to\mathbb{R}^2$，$(x,y)\mapsto(u,v)$，故先回顾实二元 $C^1$ 映射的相关性质。设 $f:\Omega\to\mathbb{R}^2$，$(x,y)\mapsto(u,v)$ 是 $C^1$ 映射，其中 $u=u(x,y)$，$v=v(x,y)$，则其 Jacobi 矩阵和 Jacobi 行列式分别为$$J_f=\begin{pmatrix}u_x & u_y\\ v_x & v_y\end{pmatrix},\qquad \det J_f=\begin{vmatrix}u_x & u_y\\ v_x & v_y\end{vmatrix}=\frac{\partial u}{\partial x}\frac{\partial v}{\partial y}-\frac{\partial u}{\partial y}\frac{\partial v}{\partial x}.$$如果 $\det J_f>0$，则称 $f$ 是**保向映射**（参见习题 9）。

**定理 2.6 (逆映射定理)** @46

设 $f:(x,y)\mapsto(u,v)$ 是 $(x_0,y_0)$ 的某个邻域到 $\mathbb{R}^2$ 的 $C^1$ 映射，$(x_0,y_0)\mapsto(u_0,v_0)$，且在该点的 Jacobi 矩阵非退化，即 $\det J_f(x_0,y_0)\neq0$，则存在 $(x_0,y_0)$ 的某个邻域 $U$ 以及 $(u_0,v_0)$ 的某个邻域 $V$，使得 $f:U\to V$ 是同胚，有唯一的逆映射 $f^{-1}:V\to U$，$(u,v)\mapsto(x,y)$，且 $f^{-1}$ 也是 $C^1$ 的。

**定理 2.7 (反函数定理)** @46

设 $f$ 是区域 $\Omega$ 上 $C^1$ 全纯函数，$z_0\in\Omega$，$f'(z_0)\neq0$。那么，存在 $z_0$ 的邻域 $U\subset\Omega$ 以及 $w_0=f(z_0)$ 的邻域 $V$，使得 $f:U\to V$ 是同胚，有唯一的反函数 $f^{-1}:V\to U$，且反函数 $f^{-1}$ 也是 $C^1$ 全纯的，满足如下反函数求导公式$$(f^{-1})'(w)=\frac{1}{f'(z)},\qquad\text{这里 }w=f(z),\ z\in U.\tag{2.22}$$

**注 (曲线的光滑性)** @46

设 $\gamma(t)=x(t)+\mathrm{i}y(t)$，$t\in[a,b]$ 是复平面中曲线。如果 $\gamma$ 在 $[a,b]$ 上连续可微，即 $\gamma'(t)=x'(t)+\mathrm{i}y'(t)$ 对 $t\in[a,b]$ 处处存在（端点为左、右导数），且 $\gamma'(t)$ 连续，则称曲线 $\gamma$ 为**连续可微曲线**；当 $\gamma$ 为闭曲线时，还要求 $\gamma'(a)=\gamma'(b)$。进一步，如果对 $t_0\in[a,b]$ 有 $\gamma'(t_0)\neq0$，则称 $\gamma$ 在 $t_0$ 处**光滑**（或正则）；如果 $\gamma$ 在每一点 $t\in[a,b]$ 都光滑，则称 $\gamma$ 为**光滑曲线**或**正则曲线**。如果区间有一个分割 $a=t_0<t_1<\cdots<t_n=b$ 使得曲线 $\gamma$ 在每个曲线段 $\gamma|_{[t_j,t_{j+1}]}$（$j=0,1,\cdots,n-1$）上是光滑的，则称 $\gamma$ 为**分段光滑曲线**，即 $\gamma$ 为有限条光滑曲线的和。

设曲线 $\gamma$ 在 $t_0\in[a,b]$ 处光滑，在 $t_0$ 附近有$$\gamma(t)=\gamma(t_0)+\gamma'(t_0)(t-t_0)+o(t-t_0),$$其线性部分定义了 $\gamma$ 在 $\gamma(t_0)$ 处的切线$$\ell:\ t\mapsto\ell(t)=\gamma(t_0)+\gamma'(t_0)(t-t_0),$$$\gamma'(t_0)\neq0$ 是曲线在 $\gamma(t_0)$ 处的切向量，$\arg\gamma'(t_0)$ 是实轴正向和切向量 $\gamma'(t_0)$ 之间的夹角，而 $\mathrm{i}\gamma'(t_0)$ 为曲线在 $\gamma(t_0)$ 处的一个法向量。

**注 (光滑性与切线存在)** @47

光滑曲线要求 $\gamma'(t)\neq0$，是保证曲线必有切线（切向量）。存在连续可微但不光滑的曲线。例如 $\gamma(t)=t^3+\mathrm{i}t^2$，$t\in[-1,1]$ 是一条连续可微曲线，但当 $t=0$ 时 $\gamma'(0)=0$，而 $\gamma$ 在 $\gamma(0)$ 处有一尖点，从而在 $\gamma(0)$ 处不光滑。

设 $\gamma(t)$，$t\in[a,b]$ 是区域 $\Omega$ 中的光滑曲线，函数 $f$ 在 $\Omega$ 上 $C^1$ 全纯，那么 $\lambda(t)=f\circ\gamma(t)$，$t\in[a,b]$ 也是连续可微曲线，且 $\lambda'(t)=f'(\gamma(t))\gamma'(t)$ 连续。如果对 $z\in\Omega$ 导数 $f'(z)\neq0$，则 $\lambda'(t)\neq0$，$\lambda$ 也是光滑曲线，此时$$\arg\lambda'(t)=\arg f'(z)+\arg\gamma'(t),\qquad t\in[a,b].$$

现设区域 $\Omega$ 内有两条光滑曲线 $\gamma_1(t),\gamma_2(t)$，$t\in[a,b]$，且交于一点 $z_0\in\Omega$，不妨设 $\gamma_1(t_0)=\gamma_2(t_0)=z_0$。则 $\gamma_1,\gamma_2$ 在 $z_0$ 点的夹角定义为它们在 $z_0$ 点的切向量的夹角，方向为从 $\gamma_1'(t_0)$ 逆时针转向 $\gamma_2'(t_0)$，即$$\arg\gamma_2'(t_0)-\arg\gamma_1'(t_0)\in[0,2\pi).$$若 $f$ 是 $\Omega$ 上全纯函数，$f'(z_0)\neq0$，那么像曲线 $\lambda_1(t)=f\circ\gamma_1(t)$，$\lambda_2(t)=f\circ\gamma_2(t)$ 也是光滑曲线，交于 $f(z_0)=\lambda_1(t_0)=\lambda_2(t_0)$ 点，其夹角$$\begin{aligned}\arg\lambda_2'(t_0)-\arg\lambda_1'(t_0)&=(\arg f'(z_0)+\arg\gamma_2'(t_0))-(\arg f'(z_0)+\arg\gamma_1'(t_0))\\&=\arg\gamma_2'(t_0)-\arg\gamma_1'(t_0).\end{aligned}$$这表明，$\lambda_1,\lambda_2$ 在 $f(z_0)$ 点的交角和 $\gamma_1,\gamma_2$ 在 $z_0$ 点的夹角（大小和方向）保持不变。简言之，在 $f'(z_0)\neq0$ 的条件下，交于 $z_0$ 的任何两条光滑曲线的夹角在映射 $f$ 作用下保持不变。

**定义 2.6 (保角与共形映射)** @47

设 $f$ 是区域 $\Omega$ 上 $C^1$ 映射，且将 $\Omega$ 内任一光滑曲线映成光滑曲线。对 $z_0\in\Omega$，如果任意两条交于 $z_0$ 点的光滑曲线的夹角在 $f$ 作用下保持不变，则称 $f$ 在 $z_0$ 点**保角**或**共形**。如果 $f$ 在区域 $\Omega$ 中每一点都共形，则称 $f$ 是 $\Omega$ 上**局部共形映射**。进一步，如果 $f:\Omega\to\Omega'$ 为局部共形的双射，则称 $f$ 是 $\Omega$ 到 $\Omega'$ 的**整体共形映射**，简称**共形映射**。

**定理 2.8 (导数非零的共形性)** @48

设 $f$ 是区域 $\Omega$ 上 $C^1$ 全纯函数。如果 $z_0\in\Omega$，且 $f'(z_0)\neq0$，则 $f$ 在 $z_0$ 点共形。如果 $f$ 在 $\Omega$ 每一点都有 $f'(z)\neq0$，则 $f$ 是 $\Omega$ 上局部共形映射。

**注 (切映射与相似变换)** @48

从实二元映射角度考察共形性。函数 $f=u+\mathrm{i}v$ 即为实二元映射 $u=u(x,y)$，$v=v(x,y)$。若 $f$ 在 $z_0=x_0+\mathrm{i}y_0$ 的某个邻域内是 $C^1$ 映射，且其 Jacobi 矩阵 $J_f(z_0)$ 非退化，则略去其中高阶无穷小量，其线性部分$$\Delta u=\frac{\partial u}{\partial x}(z_0)\Delta x+\frac{\partial u}{\partial y}(z_0)\Delta y,\qquad \Delta v=\frac{\partial v}{\partial x}(z_0)\Delta x+\frac{\partial v}{\partial y}(z_0)\Delta y$$称为 $f=u+\mathrm{i}v$ 在 $z_0$ 点的**切映射**，其中 $(\Delta x,\Delta y)$ 是自变量，$(\Delta u,\Delta v)$ 是因变量。这是一个线性变换，用矩阵表示为$$\begin{pmatrix}\Delta u\\ \Delta v\end{pmatrix}=\begin{pmatrix}u_x(z_0) & u_y(z_0)\\ v_x(z_0) & v_y(z_0)\end{pmatrix}\begin{pmatrix}\Delta x\\ \Delta y\end{pmatrix}=J_f(z_0)\begin{pmatrix}\Delta x\\ \Delta y\end{pmatrix}.$$如果仅仅要求 $f$ 是 $C^1$ 映射且 $J_f(z_0)\neq0$，这是一个非退化仿射变换，一般将圆周映成椭圆周。

若 $f=u+\mathrm{i}v$ 全纯，则 $J_f(z_0)$ 非退化等价于 $f'(z_0)\neq0$。此时满足 Cauchy-Riemann 方程，而 Cauchy-Riemann 方程等价于 Jacobi 矩阵 $J_f(z_0)$ 的两个行（列）向量相互正交，且其行列式 $\det J_f(z_0)=u_x^2(z_0)+v_x^2(z_0)=|f'(z_0)|^2>0$，因此 $J_f(z_0)$ 可以写为$$|f'(z_0)|\begin{pmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{pmatrix}.$$这表明切映射是一个由旋转和伸缩合成的相似变换（不含反射，故保向），保持任何几何图形的形状不变（共形名称的来源），特别地保持角度不变，将圆周映成圆周。而曲线的夹角实际上是切向量（切线）的夹角，切映射将曲线的切向量（切线）映成像曲线的切向量（切线），高阶无穷小量部分只是让曲线产生弯曲，不改变曲线的切线。因此，全纯函数在导数不为零时是保角的。

由此，还可以将共形概念推广到高维空间。如果 $f:\Omega\subset\mathbb{R}^n\to\mathbb{R}^n$，$(x_1,\cdots,x_n)\mapsto(u_1,\cdots,u_n)$ 是可微映射，且在 $\Omega$ 内每一点处的 Jacobi 矩阵 $J_f=(\partial u_j/\partial x_k)_{n\times n}$ 是相似矩阵（正交阵乘以一个正常数），则称 $f$ 在 $\Omega$ 上是**局部共形**的。

**注 (切映射的复形式)** @49

从复变量角度考察共形性。若 $f$ 实可微，则切映射表示为$$\Delta f=\frac{\partial f}{\partial z}(z_0)\Delta z+\frac{\partial f}{\partial\overline{z}}(z_0)\Delta\overline{z},$$这也是仿射变换。如果 $f$ 全纯（复可微），则 $f_{\overline{z}}(z_0)=0$，$f_z(z_0)=f'(z_0)$。于是，切映射变为$$\Delta f=f'(z_0)\Delta z.$$记 $f'(z_0)=\rho\mathrm{e}^{\mathrm{i}\theta}$，其中 $\rho=|f'(z_0)|$，$\theta=\arg f'(z_0)$，由乘法的几何意义即知，上式表示一个旋转和伸缩，是保向的相似变换，故而保角；而 $\rho=|f'(z_0)|$ 为其伸缩率。

从复可导角度看，若$$\lim_{z\to z_0}\frac{f(z)-f(z_0)}{z-z_0}=f'(z_0)\neq0$$存在，必须将无穷小圆周 $|z-z_0|=\varepsilon$ 映成无穷小圆周，即切映射将圆周映成圆周，且保持旋转角度相同。若不然，当 $z$ 沿不同射线趋向于 $z_0$ 时极限不能相等，即不可导。

**定理 2.9 (局部共形必全纯)** @49

设 $f$ 在区域 $\Omega$ 上是局部共形的，则 $f$ 是 $\Omega$ 上全纯函数，且对任意 $z\in\Omega$，$f'(z)\neq0$。

**定义 2.7 (双全纯映射)** @50

设 $\Omega,\Omega'$ 是 $\mathbb{C}$ 中区域，$f:\Omega\to\Omega'$ 是双射。如果 $f$ 和 $f^{-1}$ 都是 $C^k$ 映射，则称 $f$ 是**双 $C^k$ 映射**；如果 $f$ 和 $f^{-1}$ 都是全纯函数，则称 $f$ 是 $\Omega$ 到 $\Omega'$ 的**双全纯映射**。

**推论 2.10 (共形的充要条件)** @50

映射 $f:\Omega\to\Omega'$ 是共形映射的充要条件是 $f$ 为 $C^1$ 双全纯映射。

**注 (共形与双全纯等价)** @50

由于以后将证明全纯函数一定是 $C^1$ 函数，本节中涉及全纯函数的 $C^1$ 条件都是不需要的，即相关定理对全纯函数成立。比如推论 2.10 说明共形映射和双全纯映射是等价的。

**例 (原点处失去共形性)** @50

考虑 $f(z)=z^2$，则 $f'(0)=0$。对任一过 $0$ 点的射线 $\gamma_\theta(t)=t\mathrm{e}^{\mathrm{i}\theta}$，其在 $f$ 下的像是射线 $\lambda_\theta(t)=t^2\mathrm{e}^{\mathrm{i}2\theta}$。$\gamma_0$ 和 $\gamma_\theta$ 在 $0$ 点的夹角为 $\theta$，而 $\lambda_0$ 和 $\lambda_\theta$ 之间的夹角为 $2\theta$。故 $f$ 在 $0$ 点不共形。这说明全纯函数导数为 $0$ 将破坏共形性。

#### 习题（p50–51）

**习题 1** @50

设函数 $f$ 关于实变量可微，用形式偏导数 $\partial f/\partial z$，$\partial f/\partial\bar z$ 表示其 Jacobi 行列式.

**习题 2** @50

设 $f$ 是包含闭单位圆 $\mathbb{D}$ 的某个区域上的 $C^1$ 全纯函数，且 $f'(z)\ne0$. 记 $\Gamma$ 是单位圆周 $\gamma:|z|=1$ 在 $f$ 下的像，求在 $\Gamma$ 在 $w=f(z)$，$z\in\gamma$，处的一个切向量.

**习题 3** @50

设 $\varphi(z)$ 在 $0$ 点 $C^1$ 全纯，且 $\varphi'(0)\ne0$，$f(z)=z^2\varphi(z)$. 又设 $\gamma_1(t)$，$\gamma_2(t)$，$t\in[-1,1]$ 两条光滑曲线，满足 $\gamma_1(0)=\gamma_2(0)=0$，在 $0$ 点的夹角为 $\theta$（$0\le\theta<\pi$）. 求像曲线 $\lambda_1=f(\gamma_1)$，$\lambda_2=f(\gamma_2)$ 交点 $f(0)=0$ 处的夹角.

**习题 4** @50

设 $f$ 是实连续可微函数，且其 Jacobi 矩阵非退化. 证明：其切映射将曲线的切线映成像曲线的切线.

**习题 5** @51

设函数 $f$ 在 $z_0$ 点实可微时，试通过 $f$ 在 $z_0$ 点的切映射解释形式偏导数

$$\frac{\partial f}{\partial z}(z_0)\quad\text{和}\quad\frac{\partial f}{\partial\bar z}(z_0)$$

的几何意义.

**习题 6** @51

设 $f$ 是定义在有界区域 $\Omega$ 上的有界全纯函数，如果 $f:\Omega\to f(\Omega)$ 双全纯，证明：值域 $f(\Omega)$ 的面积

$$\operatorname{Aera}(f(\Omega))=\iint_{\Omega}|f'(z)|^2\mathrm{d}x\mathrm{d}y,\qquad\text{这里 } z=x+\mathrm{i}y.$$

**习题 7** @51

通过考虑单位圆 $\mathbb{D}$ 上映射 $f(z)=z^2$，解释区域上二重积分

$$\iint_{\mathbb{D}}|f'(z)|^2\mathrm{d}x\mathrm{d}y$$

的几何意义.

**习题 8** @51

设平面区域 $\Omega$ 的边界为光滑的 Jordan 曲线 $\gamma:[a,b]\to\partial\Omega$（$\gamma(a)=\gamma(b)$），其在 $\gamma(t)$ 处的法向量 $\mathrm{i}\gamma'(t)$ 指向区域内部（称 $\gamma$ 关于区域 $\Omega$ 是正定向的）. 若 $f$ 是定义在包含 $\bar\Omega$ 的某个区域上的 $C^1$ 同胚，具有非退化 Jacobi 矩阵 $J_f$，则其像 $\Omega'=f(\Omega)$ 也是区域，$\lambda=f(\gamma)$ 也是光滑 Jordan 曲线. 证明：若 $\det J_f>0$，则 $\lambda$ 在 $\lambda(t)$ 处的法向量 $\mathrm{i}\lambda'(t)$ 也指向 $\Omega'$ 内部；若 $\det J_f<0$，则 $\mathrm{i}\lambda'(t)$ 指向 $\Omega'$ 外部.（$C^1$ 映射的保向性.）

### 2.3 初等全纯函数（p51–59）

**定义 (复指数函数)** @51

对复数 $z=x+\mathrm{i}y\in\mathbb{C}$，令$$\mathrm{e}^z=\mathrm{e}^x\mathrm{e}^{\mathrm{i}y}=\mathrm{e}^x(\cos y+\mathrm{i}\sin y), \tag{2.24}$$称函数 $w=\mathrm{e}^z,\ z\in\mathbb{C}$ 为**复指数函数**，简称指数函数。指数函数也记为 $w=\exp(z)$。当 $z$ 为实数 $x$ 时，$\mathrm{e}^z$ 就是实变量指数函数 $\mathrm{e}^x$，因此复指数函数是实指数函数在复数域的推广。

**定理 2.11 (指数函数的导数)** @51

指数函数 $w=\mathrm{e}^z$ 是 $\mathbb{C}$ 上全纯函数，且其导数 $(\mathrm{e}^z)'=\mathrm{e}^z$。

**注 (指数函数的基本性质)** @52

指数函数有如下基本性质，其中没有加以说明的都可以由定义直接推出：

(1) $|\mathrm{e}^z|=\mathrm{e}^{\operatorname{Re}z}$，$\arg\mathrm{e}^z=\operatorname{Im}z\ (\mathrm{mod}\ 2\pi)$。由此 $\mathrm{e}^z\neq 0$。

(2) 指数函数 $\exp:\mathbb{C}\to\mathbb{C}^*$，$z\mapsto\mathrm{e}^z$ 是全纯满射。事实上，对 $w=\rho\mathrm{e}^{\mathrm{i}\varphi}\in\mathbb{C}^*$，取 $z=\ln\rho+\mathrm{i}\varphi\in\mathbb{C}$（$\ln$ 表示自然对数），则 $\mathrm{e}^z=w$。

(3) $\mathrm{e}^z\to 0\ (\operatorname{Re}z\to-\infty)$；$\mathrm{e}^z\to\infty\ (\operatorname{Re}z\to+\infty)$。

(4) 指数函数在 $\mathbb{C}$ 中任一点共形。这是由于 $(\mathrm{e}^z)'=\mathrm{e}^z\neq 0$。

(5) 对任意 $z_1,z_2\in\mathbb{C}$，$\mathrm{e}^{z_1+z_2}=\mathrm{e}^{z_1}\mathrm{e}^{z_2}$。由此 $1/\mathrm{e}^z=\mathrm{e}^{-z}$，$(\mathrm{e}^z)^n=\mathrm{e}^{nz}$，$n\in\mathbb{Z}$。

(6) 指数函数是周期为 $\mathrm{i}2\pi$ 的周期函数，即$$\mathrm{e}^{z+\mathrm{i}2k\pi}=\mathrm{e}^z,\qquad k\in\mathbb{Z}.$$周期性是复指数函数不同于实指数函数所特有的性质。

(7) 指数函数将虚部为 $b$ 的水平直线 $z(t)=t+\mathrm{i}b,\ t\in(-\infty,+\infty)$ 映成从原点出发且角度为 $b$ 的射线 $(0,\infty\mathrm{e}^{\mathrm{i}b})$，即 $w(r)=r\mathrm{e}^{\mathrm{i}b},\ r\in(0,+\infty)$，这里 $r=\mathrm{e}^t$。由周期性，水平直线 $z(t)=t+\mathrm{i}(b+2k\pi),\ t\in(-\infty,+\infty)\ (k\in\mathbb{Z})$ 的像是同一条射线 $(0,\infty\mathrm{e}^{\mathrm{i}b})$。

(8) 指数函数将实部为 $a$ 的垂直直线 $z(t)=a+\mathrm{i}t,\ t\in(-\infty,+\infty)$ 映成绕圆周 $|w|=\mathrm{e}^a$ 无穷多圈的曲线 $w(t)=\mathrm{e}^a\mathrm{e}^{\mathrm{i}t},\ t\in(-\infty,+\infty)$；将长度为 $2\pi$ 的垂直线段 $[a+\mathrm{i}b,a+\mathrm{i}(b+2\pi)]$ 映成圆周 $|w|=\mathrm{e}^a$，即 $w(t)=\mathrm{e}^a\mathrm{e}^{\mathrm{i}t},\ t\in[b,b+2\pi]$。

**定义 2.8 (单叶函数)** @52

如果全纯函数 $f$ 是区域 $\Omega$ 上的单射，则称 $f$ 为 $\Omega$ 上**单叶函数**，称 $\Omega$ 为 $f$ 的**单叶性区域**。显然，$\Omega$ 上单叶函数 $f$ 是 $\Omega$ 到 $\Omega'=f(\Omega)$ 的共形映射。

设 $a,h\in\mathbb{R}$，$h>0$，记$$L(a,h)=\{z:a<\operatorname{Im}z<a+h\},$$$$S(a,h)=\{w:a<\arg w<a+h\}$$分别是宽度为 $h$ 的水平带域和角度为 $h$ 的角域（当 $h>2\pi$ 时 $S(a,h)=\mathbb{C}^*$，故只有当 $h\le 2\pi$ 时 $S(a,h)$ 是角域）。

**定理 2.12 (指数函数的单叶性区域)** @53

设 $a,h\in\mathbb{R}$ 且 $h>0$，则

(1) 当 $h\le 2\pi$ 时，指数函数是水平带域 $L(a,h)$ 上单叶函数，且 $\exp:L(a,h)\to S(a,h)$ 是共形映射。

(2) 当 $h>2\pi$ 时，指数函数是水平带域 $L(a,h)$ 到复平面 $\mathbb{C}^*$ 的全纯满射，但不是单叶函数。

**注 (水平带域的像)** @53

当 $0<h\le 2\pi$ 时，水平带域 $L(a,h)$ 都是指数函数的单叶性区域。特别地，宽度为 $2\pi$ 的水平带域 $L(a,2\pi)$ 是指数函数的单叶性区域，且指数函数将其共形映射成割缝平面 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}a})$。例如$$\text{(i) }\exp:L(0,2\pi)\to\mathbb{C}\setminus[0,+\infty),\qquad \text{(ii) }\exp:L(0,\pi)\to\mathbb{H}$$都是共形映射。

由于 $S(a+2k\pi,h)=S(a,h)$，水平带域 $L(a+2k\pi,h)\ (k\in\mathbb{Z})$ 在指数函数下的像都是 $S(a,h)$，一般可以取 $a\in[0,2\pi)$ 或 $a\in(-\pi,\pi]$。对一般的 $a>0,\ a\neq 1$，定义 $a^z=\mathrm{e}^{z\ln a}$。

**定义 (复对数)** @53

给定复数 $z\in\mathbb{C}^*$，满足 $\mathrm{e}^w=z$ 的复数 $w$ 称为 $z$ 的**复对数**，简称对数，记为 $\log z$。由于 $\mathrm{e}^{w+\mathrm{i}2k\pi}=\mathrm{e}^w\ (k\in\mathbb{Z})$，复对数的值不唯一：如果 $w$ 是 $z$ 的对数，则 $w+\mathrm{i}2k\pi\ (k\in\mathbb{Z})$ 都是 $z$ 的对数。

记 $w=u+\mathrm{i}v$，$u,v\in\mathbb{R}$，则 $\mathrm{e}^u\mathrm{e}^{\mathrm{i}v}=z$，得到 $u=\ln|z|$，$v=\arg z\ (\mathrm{mod}\ 2\pi)$，因此复对数有表达式$$\log z=\ln|z|+\mathrm{i}\arg z. \tag{2.25}$$此处 $\ln$ 表示实数的自然对数。对数的多值性来源于辐角 $\arg z$ 的多值性：任取辐角的一个值 $\arg z=\theta$，则 $\log z$ 的所有值为$$\log z=\ln|z|+\mathrm{i}\theta+\mathrm{i}2k\pi,\qquad k\in\mathbb{Z}.$$当辐角取主值，即 $-\pi<\arg z\le\pi$ 时，对应的对数也称为主值。

**注 (对数函数单值支的构造)** @54

和对数 $\arg z$ 一样，由于多值性，$\log z$ 在 $\mathbb{C}^*$ 上不成为一个函数。但对给定 $\alpha\in[0,2\pi)$，在割缝平面 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上有连续辐角函数 $\arg z$ 满足 $\alpha+2k\pi<\arg z<\alpha+2(k+1)\pi$，这里 $k\in\mathbb{Z}$ 给定。因此在此限制下 $\log z$ 的值唯一，$w=\log z$ 是 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上的连续函数，称为对数函数在 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上的一个**单值支**，$\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 为其**单值域**。该单值支可表示为$$\log z=\ln|z|+\mathrm{i}\arg z,\qquad (\alpha+2k\pi<\arg z<\alpha+2(k+1)\pi). \tag{2.26}$$不同的 $k$ 得到不同的单值支。在 $\mathbb{C}\setminus(-\infty,0]$ 上取对数的主值，即$$\log z=\ln|z|+\mathrm{i}\arg z,\qquad (-\pi<\arg z<\pi),$$这是对数函数的一个单值支，也称为对数函数的主值。

给定 $z_0\in\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$，若取定 $\arg z_0=\theta_0\in(\alpha+2k\pi,\alpha+2(k+1)\pi)$，则由连续辐角函数的唯一性，单值支 (2.26) 可由 $\arg z_0=\theta_0$ 唯一确定，故也可表示为$$\log z=\ln|z|+\mathrm{i}\arg z,\qquad (\arg z_0=\theta_0).$$由于取定 $\arg z_0=\theta_0$ 等价于在 $z_0$ 取定对数值 $\log z_0=\ln|z_0|+\mathrm{i}\theta_0$，上述单值支还可表示为$$\log z,\qquad(\log z_0=\ln|z_0|+\mathrm{i}\theta_0).$$这意味着只要取定单值域内某一点的对数值，就确定了对数函数的一个单值支。例如 $\mathbb{C}\setminus(-\infty,0]$ 上对数函数的主值可表示为 $\log z=\ln|z|+\mathrm{i}\arg z\ (\arg 1=0)$，或 $\log z\ (\log 1=0)$。

**注 (自然对数与复对数的区别)** @55

对 $r>0$，注意区别 $\ln r$ 和 $\log r$：前者是确定的实数，后者有无穷多个值。如 $\ln 1=0$，但 $\log 1=\mathrm{i}2k\pi,\ k\in\mathbb{Z}$；上式中的 $(\log 1=0)$ 表示取定 $\log 1$ 的一个值 $0$。

在单值域 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上由 (2.26) 确定的单值支，其值 $w=\log z$ 满足 $\operatorname{Re}w=\ln|z|\in(-\infty,+\infty)$，$\operatorname{Im}w=\arg z\in(\alpha+2k\pi,\alpha+2(k+1)\pi)$，故该单值支的值域是带域 $L(\alpha+2k\pi,2\pi)$，简记为 $L_k(\alpha)$。因此这个单值支是连续映射$$\log:\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})\to L_k(\alpha),\qquad z\mapsto w=\ln|z|+\mathrm{i}\arg z.$$另一方面，由定理 2.12，指数函数 $\exp:L_k(\alpha)\to\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 是共形映射，故对数函数的上述单值支是指数函数在带域 $L_k(\alpha)$ 上的反函数。事实上容易验证$$\mathrm{e}^{\log z}=z,\qquad \log\mathrm{e}^w=w.$$

**定理 2.13 (对数函数的单值支)** @55

对数函数 $w=\log z$ 在单值域 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上由 (2.26) 确定的每个单值支都是全纯函数，其导数 $(\log z)'=1/z$。并且这个单值支是 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 到带域 $L_k(\alpha)$ 的共形映射。

**推论 2.14 (辐角函数的可微性)** @55

$\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上满足 $\alpha+2k\pi<\arg z<\alpha+2(k+1)\pi$ 的辐角函数 $\arg z$ 是 $C^1$ 函数。

**注 (对数的运算性质)** @55

由对数表达式 (2.25) 以及辐角公式得，对 $z_1,z_2\in\mathbb{C}\setminus\{0\}$，$$\log z_1z_2=\log z_1+\log z_2\ (\mathrm{mod}\ 2\pi\mathrm{i}),\qquad \log z_1/z_2=\log z_1-\log z_2\ (\mathrm{mod}\ 2\pi\mathrm{i}).$$特别地，$\log 1/z=-\log z\ (\mathrm{mod}\ 2\pi\mathrm{i})$。通常也用等式$$\log(z_1z_2)=\log z_1+\log z_2,\qquad \log(z_1/z_2)=\log z_1-\log z_2.$$此时其含义和对应的辐角公式相同：任意取定其中两个对数值后，存在第三个对数的某个值使得等式成立。

取定 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上的一个单值支 $w=\log z\ (\log z_0=\ln|z_0|+\mathrm{i}\theta_0)$，则其上所有单值支为$$w=\log z+\mathrm{i}2k\pi,\qquad (\log z_0=\ln|z_0|+\mathrm{i}\theta_0),\qquad k\in\mathbb{Z}.$$

**注 (对数主值的映射性质)** @56

下面仅考虑 $\mathbb{C}\setminus(-\infty,0]$ 上对数函数主值 $\log z\ (\log 1=0)$ 的映射性质，其它单值支是主值加上 $\mathrm{i}2k\pi,\ k\in\mathbb{Z}$。

(1) 给定 $-\pi<\theta<\pi$，将射线 $(0,\infty\mathrm{e}^{\mathrm{i}\theta})$，即 $z(r)=r\mathrm{e}^{\mathrm{i}\theta},\ r\in(0,\infty)$ 映成水平直线 $w(t)=t+\mathrm{i}\theta,\ t\in(-\infty,+\infty)$，其中 $t=\ln r$。当 $\theta\to\pm\pi$ 时，其像分别趋向于水平直线 $w(t)=t\pm\mathrm{i}\pi,\ t\in(-\infty,+\infty)$。

(2) 给定 $r>0$，将圆弧 $z(t)=r\mathrm{e}^{\mathrm{i}t},\ t\in(-\pi,\pi)$ 映成不带端点的垂直线段 $(\log r-\mathrm{i}\pi,\log r+\mathrm{i}\pi)$，即 $w(t)=\log r+\mathrm{i}t,\ t\in(-\pi,\pi)$。

(3) 对 $-\pi\le\alpha<\alpha+h\le\pi$，将角域 $S(\alpha,h)=\{z:\alpha<\arg z<\alpha+h\}$ 共形映射成带域 $L(\alpha,h)=\{w:\alpha<\operatorname{Im}w<\alpha+h\}$。特别地，将割缝平面 $\mathbb{C}\setminus(-\infty,+\infty)$ 共形映射成带域 $L(-\pi,2\pi)$，将上半平面 $\{z:\operatorname{Im}z>0\}$ 共形映射成带域 $L(0,\pi)$。

**注 (对数函数的 Riemann 面)** @56

考虑 $\mathbb{C}\setminus(-\infty,0]$ 上单值支 $\log z\ (\log 1=\mathrm{i}2k\pi)$，$k\in\mathbb{Z}$。当 $z$ 从负实轴上方趋向于 $\zeta\in(-\infty,0)$ 时，该单值支的极限（称为其在割缝 $(-\infty,0)$ 上沿的值）等于当 $z$ 从负实轴下方趋向于 $\zeta$ 时单值支 $\log z\ (\log 1=\mathrm{i}2(k+1)\pi)$ 的极限（称为其在割缝 $(-\infty,0)$ 下沿的值）。将 $\mathbb{C}\setminus(-\infty,0]$ 复制无穷多个拷贝，每个记为 $(\mathbb{C}\setminus(-\infty,0])_k$，$k\in\mathbb{Z}$，作为单值支 $\log z\ (\log 1=\mathrm{i}2k\pi)$ 的定义域。将 $(\mathbb{C}\setminus(-\infty,0])_{k+1}$ 重叠在 $(\mathbb{C}\setminus(-\infty,0])_k$ 上方，并将 $(\mathbb{C}\setminus(-\infty,0])_k$ 的割缝的上沿和 $(\mathbb{C}\setminus(-\infty,0])_{k+1}$ 的下沿粘合，得到一个无穷层曲面，称为 $\log z$ 的 **Riemann 面**。在其上，$\log z$ 按上述取法成为一个单值连续函数。

考虑围绕 $0$ 的充分小圆周 $|z|=\varepsilon$ 上点 $z_0=\varepsilon\mathrm{e}^{\mathrm{i}\theta_0}$ 沿圆周逆时针移动一周回到 $z_0$。将其放到 $\log z$ 的 Riemann 面来考虑，设起始的 $z_0$ 在 Riemann 面的第 $k$ 层上，即 $z_0\in(\mathbb{C}\setminus(-\infty,0])_k$，则 $z_0$ 沿该圆周逆时针一周来到第 $k+1$ 层，而对数函数的值从 $\ln\varepsilon+\mathrm{i}(2k\pi+\theta_0)$ 连续地变为 $\ln\varepsilon+\mathrm{i}(2(k+1)\pi+\theta_0)$，即从一个单值支的值变为相邻单值支的值而不回到原来的值。

**定义 (支点)** @57

即使在对数函数 $\log z$ 的 $0$ 的充分小邻域内，$\log z$ 也不可能成为一个连续函数。具有这种性质的点称为对数函数 $\log z$ 的**支点**。对 $\infty$ 可考虑半径充分大的圆周，也具有相同的性质，故 $0$ 和 $\infty$ 都是 $\log z$ 的支点。

**定义 (复幂)** @57

对任意复数 $\mu$，定义复数 $z\in\mathbb{C}^*$ 的幂$$z^\mu=\mathrm{e}^{\mu\log z}. \tag{2.27}$$由 $\log z$ 的多值性，幂 $z^\mu$ 一般也是多值的。如果对数取主值，则对应的幂也称为主值。

(1) 若 $\mu=m$ 是正整数，易验证 $z^m$ 是通常的 $m$ 次幂，即 $m$ 个 $z$ 的乘积，其定义域可以扩充到整个复平面 $\mathbb{C}$；若 $\mu=0$，则 $z^0=1$；若 $\mu=-m$ 是负整数，则 $z^{-m}=1/z^m$。它们都是全纯函数。

(2) 若 $\mu=m/n$ 为有理数，这里 $n,m\in\mathbb{Z}$，$n\ge 2$ 且 $m,n$ 互素。设 $z=r\mathrm{e}^{\mathrm{i}\theta}$，则 $\arg z=\theta+2k\pi,\ k\in\mathbb{Z}$，于是$$z^{m/n}=\mathrm{e}^{(m/n)(\ln r+\mathrm{i}\theta+\mathrm{i}2k\pi)}=r^{m/n}\mathrm{e}^{\mathrm{i}m\theta/n}\mathrm{e}^{\mathrm{i}2km\pi/n},$$这里 $r^{m/n}$ 是通常正实数的 $m/n$ 次幂。对任一整数 $k$，$k\ (\mathrm{mod}\ n)=k_0\in\{0,1,\dots,n-1\}$，即 $k=k_0+\ell n,\ \ell\in\mathbb{Z}$，因而 $\mathrm{e}^{\mathrm{i}2km\pi/n}=\mathrm{e}^{\mathrm{i}2k_0m\pi/n}\mathrm{e}^{\mathrm{i}2\ell m\pi}=\mathrm{e}^{\mathrm{i}2k_0m\pi/n}$。另一方面，设 $k_1,k_2\in\{0,1,\dots,n-1\}$，$k_2>k_1$，若 $\mathrm{e}^{\mathrm{i}2k_1m\pi/n}=\mathrm{e}^{\mathrm{i}2k_2m\pi/n}$，则 $(k_2-k_1)m/n=\ell$ 是整数，由于 $m,n$ 互素，必有 $n$ 整除 $k_2-k_1$，但 $0<k_2-k_1\le n-1$，这是不可能的。故 $\mathrm{e}^{\mathrm{i}2k_1m\pi/n}\neq\mathrm{e}^{\mathrm{i}2k_2m\pi/n}$。由此，对 $z=r\mathrm{e}^{\mathrm{i}\theta}\in\mathbb{C}^*$，$z^{m/n}$ 恰有 $n$ 个互不相同的值$$z^{m/n}=r^{m/n}\mathrm{e}^{\mathrm{i}m\theta/n}\mathrm{e}^{\mathrm{i}2km\pi/n},\qquad k=0,1,\dots,n-1.$$当 $m=1$ 时，$z^{1/n}$ 即第一章 $\S1.2$ 中介绍的 $z$ 的开 $n$ 次方，也记为 $\sqrt[n]{z}$。

(3) 若 $\mu$ 为无理数或不为实数时，$z^\mu$ 有无穷多个互不相同的值。

**例 2.5 (计算 i^i 的值)** @57

求 $\mathrm{i}^{\mathrm{i}}$，$\mathrm{i}^{\mathrm{i}}\mathrm{i}^{-\mathrm{i}}$ 的值。

解：$\mathrm{i}^{\mathrm{i}}=\mathrm{e}^{\mathrm{i}\log\mathrm{i}}=\mathrm{e}^{\mathrm{i}(\ln|\mathrm{i}|+\mathrm{i}\arg\mathrm{i})}=\mathrm{e}^{-\arg\mathrm{i}}=\mathrm{e}^{-\pi/2-2k\pi},\ k\in\mathbb{Z}$。而$$\mathrm{i}^{\mathrm{i}}\mathrm{i}^{-\mathrm{i}}=\mathrm{e}^{-\pi/2-2k\pi}\mathrm{e}^{\pi/2+2l\pi}=\mathrm{e}^{2(l-k)\pi}=\mathrm{e}^{2n\pi},\qquad n\in\mathbb{Z}.$$

**注 (实幂与复幂的记号)** @58

由于复变量的幂 $z^\mu$ 和实变量的幂有相同的记号，当 $r>0$ 且 $\mu$ 为实数时，$r^\mu$ 有两种解释：一是实变量意义下的幂，其值唯一确定；二是复变量意义下的幂，此时是多值的。具体是哪种意义，可通过上下文判别，不能判别时作特别说明。

设 $\mu\notin\mathbb{Z}$。对给定实数 $\alpha\in[0,2\pi)$，当在割缝平面 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上取定对数函数的单值支 $\log z=\ln|z|+\mathrm{i}\arg z\ (\alpha+2k\pi<\arg z<\alpha+2(k+1)\pi)$ 后，$z^\mu$ 在 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上的值也唯一确定：$$z^\mu=\mathrm{e}^{\mu\log z},\qquad (\alpha+2k\pi<\arg z<\alpha+2(k+1)\pi), \tag{2.28}$$这是 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上的连续函数，称为**幂函数** $w=z^\mu$ 的**单值支**，$\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 是其单值域。在 $\mathbb{C}\setminus(-\infty,0]$ 上取幂的主值的单值支$$z^\mu=\mathrm{e}^{\mu\log z},\qquad (-\pi<\arg z<\pi)$$也称为幂函数 $z^\mu$ 的主值。

和对数函数单值支一样，只要在单值域 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 中某一点 $z_0$ 给定 $z_0^\mu$ 的值，便可确定其上一个单值支。如由 (2.28) 确定的单值支可表示为$$z^\mu=\mathrm{e}^{\mu\log z},\qquad (\log z_0=\ln|z_0|+\mathrm{i}\theta_0),$$其中 $z_0\in\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$，$\theta_0=\arg z_0\in(\alpha+2k\pi,\alpha+2(k+1)\pi)$。如果 $\mu$ 为实数，还可表示为$$z^\mu,\qquad (z_0^\mu=|z_0|^\mu\mathrm{e}^{\mathrm{i}\mu\theta_0}),$$其中 $|z_0|^\mu$ 为正实数的幂。

**定理 2.15 (幂函数的单值支)** @58

对 $\mu\notin\mathbb{Z}$，幂函数 $w=z^\mu$ 在单值域 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上的每个单值支都是全纯函数，且导数 $(z^\mu)'=\mu z^{\mu-1}$。

**注 (幂函数的性质)** @58

导数中的 $z^{\mu-1}$ 应理解为 $z^\mu/z$，而此处的 $z^\mu$ 和原函数取相同的单值支。

(1) $(z_1z_2)^\mu=z_1^\mu z_2^\mu$。此式的含义和辐角或对数类似：取定 $z_1^\mu$ 和 $z_2^\mu$ 的值后，存在 $(z_1z_2)^\mu$ 的某个值使得等式成立。更一般的等式是 $(z_1z_2)^\mu=z_1^\mu z_2^\mu\mathrm{e}^{\mathrm{i}2k\pi\mu},\ k\in\mathbb{Z}$。特别地，$z^{-\mu}=1/z^\mu$。

需要注意的是 $z^{\mu+\nu}=z^\mu z^\nu$ 和 $(z^\mu)^\nu=z^{\mu\nu}$ 两端可能的取值范围是不同的。例如在例 2.5 中已计算得到 $\mathrm{i}^{\mathrm{i}}\mathrm{i}^{-\mathrm{i}}=\mathrm{e}^{2n\pi},\ n\in\mathbb{Z}$，而 $\mathrm{i}^{\mathrm{i}-\mathrm{i}}=1$。什么时候成立需要按具体情形仔细分析。

(2) 由于在单值域内 $(z^\mu)'\neq 0$，故幂函数的单值支在其单值域内是局部共形的。

(3) 取定幂函数 $z^\mu$ 在单值域 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上的一个单值支 $z^\mu=\mathrm{e}^{\mu\log z}\ (\log z_0=\ln|z_0|+\mathrm{i}\theta_0)$，则所有单值支可表示为 $z^\mu=\mathrm{e}^{\mu\log z}\mathrm{e}^{\mathrm{i}2k\pi\mu}\ (\log z_0=\ln|z_0|+\mathrm{i}\theta_0)$，$k\in\mathbb{Z}$。当 $\mu=m/n$ 为有理数时，不同的单值支恰有 $n$ 个。例如，平方根 $w=\sqrt{z}$ 在 $\mathbb{C}\setminus(-\infty,0]$ 有两个单值支，分别是 $\sqrt{z}\ (\sqrt{1}=1)$ 和 $\sqrt{z}\ (\sqrt{1}=-1)$。

**注 (幂函数主值的映射)** @59

下面限定 $\mu>0$ 为正实数，并考虑 $\mathbb{C}\setminus(-\infty,0]$ 上幂函数 $w=z^\mu$ 主值的映射性质，其他任一单值支等于主值乘以 $\mathrm{e}^{\mathrm{i}2k\pi\mu},\ k\in\mathbb{Z}$。设 $z\in\mathbb{C}\setminus(-\infty,0]$ 有极坐标表示 $z=r\mathrm{e}^{\mathrm{i}\theta}$，其中辐角 $\theta\in(-\pi,\pi)$，则主值$$w=z^\mu=\mathrm{e}^{\mu\log r}\mathrm{e}^{\mathrm{i}\mu\arg z}=r^\mu\mathrm{e}^{\mathrm{i}\mu\theta}.$$

(1) 对给定 $-\pi<\theta<\pi$，幂函数主值将射线 $(0,\infty\mathrm{e}^{\mathrm{i}\theta})$ 映成射线 $(0,\infty\mathrm{e}^{\mathrm{i}\mu\theta})$，即将 $z(r)=r\mathrm{e}^{\mathrm{i}\theta},\ r\in(0,+\infty)$ 映成 $w(\rho)=\rho\mathrm{e}^{\mathrm{i}\mu\theta},\ \rho\in(0,+\infty)$，其中 $\rho=r^\mu$。

(2) 对给定 $-\pi\le\alpha<\alpha+h\le\pi$，幂函数主值将圆弧 $z(t)=r\mathrm{e}^{\mathrm{i}t},\ t\in(\alpha,\alpha+h)$ 映成 $w(t)=\rho\mathrm{e}^{\mathrm{i}s},\ s\in(\mu\alpha,\mu(\alpha+h))$，其中 $\rho=r^\mu$。

(3) 设 $-\pi\le\alpha<\alpha+h\le\pi$，则幂函数主值将角域 $S(\alpha,h)$ 全纯映射成角域 $S(\mu\alpha,\mu(\alpha+h))$，且

(i) 当 $0<\mu\le 1$ 时，上述映射是共形映射；

(ii) 当 $\mu>1$ 时，只有当 $\mu h\le 2\pi$ 时映射是共形映射；当 $\mu h>2\pi$ 时，$S(\mu\alpha,\mu(\alpha+h))=\mathbb{C}^*$，映射不是共形映射。

特别地，$w=\sqrt{z}$ 在单值域 $\mathbb{C}\setminus(-\infty,0]$ 上有两个单值支 $w=\sqrt{z}\ (\sqrt{1}=1)$ 和 $w=\sqrt{z}\ (\sqrt{1}=-1)$，它们将 $\mathbb{C}\setminus(-\infty,0]$ 分别共形映射成右半平面 $\{w:\operatorname{Re}w>0\}$ 和左半平面 $\{w:\operatorname{Re}w<0\}$；将上半平面分别共形映射成第一象限和第三象限。

类似于对数函数，当 $\mu\in\mathbb{R}\setminus\mathbb{Z}$ 时，可以定义幂函数 $z^\mu$ 的 Riemann 面；$0$ 和 $\infty$ 也是 $z^\mu$ 的支点。当 $\mu=m/n$ 为有理数时，$z^{m/n}$ 的 Riemann 面只有有限层。

#### 习题（p59–60）

**习题 1** @59

设区域 $\Omega$ 满足对任意 $z_1,z_2\in\Omega$，若 $\operatorname{Re}z_1=\operatorname{Re}z_2$，必有 $|\operatorname{Im}z_2-\operatorname{Im}z_1|<2\pi$. 证明：指数函数是 $\Omega$ 上单叶函数.

**习题 2** @60

设函数 $f$ 满足 (1) 在 $\mathbb{C}$ 上全纯；(2) 对任意 $z_1,z_2\in\mathbb{C}$，$f(z_1+z_2)=f(z_1)f(z_2)$；(3) $f(0)=f'(0)=1$. 证明：$f(z)=\mathrm{e}^z$.

**习题 3** @60

设函数 $f$ 在 $\mathbb{C}$ 上全纯，满足 $f'(z)=f(z)$，且 $f(0)=1$. 证明：$f(z)=\mathrm{e}^z$.

**习题 4** @60

简述下列集合在指数函数 $w=\mathrm{e}^z$（$z=x+\mathrm{i}y$）下的像（画出大致图形）：

(a) 水平带域 $\{z:5\pi/3<\operatorname{Im}z<8\pi/3\}$，(b) 左半平面 $\{z:\operatorname{Re}z<0\}$，

(c) 半水平带域 $\{z:0<\operatorname{Im}z<2\pi,\ \operatorname{Re}z<0\}$，(d) 直线 $y=x$，$-\infty<x<+\infty$.

**习题 5** @60

如果 $a\ne0,1$ 是复数，定义 $a^z=\mathrm{e}^{z(\ln|a|+\mathrm{i}\alpha)}$，其中 $\alpha$ 是 $a$ 的某个确定的辐角，试描述水平直线和垂直直线在函数 $w=a^z$ 下的像是什么曲线？

**习题 6** @60

求割缝平面 $\mathbb{C}\setminus[0,+\infty)$ 上对数函数单值支 $w=\log z$，$(\log(-1)=\mathrm{i}\pi)$ 在下列各点的值：

(a) $\mathrm{i}$，(b) $1+\mathrm{i}$，(c) $(1+\mathrm{i}\sqrt{3})/2$.

**习题 7** @60

简述下列集合在对数函数主值 $\log z$ 下的像（画出大致图形）：

(a) 右半平面 $\{\operatorname{Re}z>0\}$，(b) 角域 $\{-\pi/3<\arg z<\pi\}$，

(c) 半圆 $\{|z|<1,\ \operatorname{Re}z>0\}$，(d) 裂缝圆环 $\{1<|z|<2,\ -\pi<\arg z<\pi\}$.

**习题 8** @60

求下列复幂的所有值，并确定其主值：

(a) $(1+\mathrm{i})^{\mathrm{i}}$，(b) $2^{-1/2}$，(c) $(-\mathrm{i})^{1+\mathrm{i}}$.

**习题 9** @60

通过验算 $\log\mathrm{i}^{1/2}$ 和 $(1/2)\log\mathrm{i}$、$\log\mathrm{i}^{\mathrm{i}}$ 和 $\mathrm{i}\log\mathrm{i}$，说明 $\alpha\log z$ 和 $\log z^\alpha$ 的区别.

**习题 10** @60

举例说明 $z^{\alpha+\beta}=z^\alpha z^\beta$ 和 $(z^\alpha)^\beta=z^{(\alpha\beta)}$ 不一定成立，说明等式两端的关系.

**习题 11** @60

设 $\alpha$ 为无理数，证明 $z^\alpha$ 有无穷多个值.

**习题 12** @60

求 $z^{1/3}$ 在 $\mathbb{C}\setminus[0,+\infty)$ 上的所有单值支，并给出每个单值支的像区域. 试描述其 Riemann 面.

### 2.4 分式线性变换（p60–67）

**定义 (分式线性变换)** @60

上一节考虑的是复平面上的基本初等函数，本节考虑扩充复平面上最简单但极为重要的非平凡全纯映射——分式线性变换。令$$f(z)=\frac{az+b}{cz+d},\qquad ad-bc\neq 0 \tag{2.29}$$函数 $w=f(z)$ 称为**分式线性变换**或 **Möbius 变换**。条件 $ad-bc\neq 0$ 保证它不退化为常值函数，由于分子分母同乘一个非零常数不改变该分式线性变换，故条件可修改为 $ad-bc=1$。由于$$f'(z)=\frac{ad-bc}{(cz+d)^2}\neq 0,$$因此 $f$ 在其定义域 $\mathbb{C}\setminus\{-d/c\}$ 上每一点处都共形。

当 $c=0$ 时，$f(z)=az+b\ (a\neq 0)$ 称为**整线性变换**，其反函数为 $f^{-1}(w)=(w-b)/a$，故是 $\mathbb{C}$ 到 $\mathbb{C}$ 的共形映射。由于当 $z\to\infty$ 时 $f(z)\to\infty$，补充定义 $f(\infty)=\infty$，则 $f$ 定义了一个 $\mathbb{C}_\infty\to\mathbb{C}_\infty$ 的同胚。

当 $c\neq 0$ 时，分式线性变换 (2.29) 是 $\mathbb{C}\setminus\{-d/c\}\to\mathbb{C}\setminus\{a/c\}$ 的共形映射，其反函数为$$f^{-1}(w)=\frac{dw-b}{-cw+a},\qquad w\in\mathbb{C}\setminus\left\{\frac{a}{c}\right\}.$$当 $z\to -d/c$ 时 $f(z)\to\infty$；当 $z\to\infty$ 时 $f(z)\to a/c$。补充定义 $f(-d/c)=\infty$，$f(\infty)=a/c$ 后，$f$ 成为 $\mathbb{C}_\infty\to\mathbb{C}_\infty$ 的同胚。特别地，分式线性变换 $w=1/z$ 将 $0\mapsto\infty$，将 $\infty\mapsto 0$，故可规定 $1/0=\infty$，$1/\infty=0$。

**定义 (扩充复平面上的全纯性)** @61

设 $\Omega$ 是扩充复平面 $\mathbb{C}_\infty$ 内区域，对于连续映射 $f:\Omega\subset\mathbb{C}_\infty\to\mathbb{C}_\infty$，分类定义其全纯性如下：

- 若 $z_0\in\Omega\cap\mathbb{C}$ 且 $f(z_0)\in\mathbb{C}$，则 $f$ 在 $z_0$ 点全纯就是通常意义下的全纯。- 若 $z_0\in\Omega\cap\mathbb{C}$ 但 $f(z_0)=\infty$，令 $g(z)=1/f(z)$，则可定义 $g(z_0)=0$。如果此时 $g$ 在 $z_0$ 点全纯，则称 $f$ 在 $z_0$ 点全纯。- 若 $\infty\in\Omega$ 但 $f(\infty)=w_0\in\mathbb{C}$，令 $g(z)=f(1/z)$，则可定义 $g(0)=w_0$。如果此时 $g$ 在 $0$ 点全纯，则称 $f$ 在 $\infty$ 点全纯。- 若 $\infty\in\Omega$ 且 $f(\infty)=\infty$，令 $g(z)=1/f(1/z)$，则可定义 $g(0)=0$。如果此时 $g$ 在 $0$ 点全纯，则称 $f$ 在 $\infty$ 点全纯。

在上述定义下，如果 $f:\Omega\subset\mathbb{C}_\infty\to\mathbb{C}_\infty$ 在 $\Omega$ 内每一点都全纯，则称 $f$ 是 $\Omega$ 到 $\mathbb{C}_\infty$ 的**全纯映射**。

上述定义实际上是在 $\infty$ 处对自变量 $z$ 或因变量 $w$ 作了一个坐标变换 $z\mapsto 1/z$ 或 $w\mapsto 1/w$ 将 $\infty\mapsto 0$，从而将自变量或因变量在 $\infty$ 点的全纯性转换成其在 $0$ 点的全纯性。按此定义，分式线性变换是全纯映射，且是双全纯映射。

**定理 2.16 (保形性)** @62

分式线性变换是 $\mathbb{C}_\infty\to\mathbb{C}_\infty$ 的共形映射。

考察 $z\mapsto 1/z$：在此变换下，过 $0$ 的直线 $\ell_1(t)=t\mathrm{e}^{\mathrm{i}\theta_1}$、$\ell_2(t)=t\mathrm{e}^{\mathrm{i}\theta_2}$（$t\in[-\infty,+\infty]$）变为直线 $\tilde\ell_1(s)=s\mathrm{e}^{-\mathrm{i}\theta_1}$、$\tilde\ell_2(s)=s\mathrm{e}^{-\mathrm{i}\theta_2}$，其中 $s=1/t$。$\tilde\ell_1,\tilde\ell_2$ 在 $0$ 点的夹角为 $-(\theta_2-\theta_1)$，而 $\tilde\ell_1,\tilde\ell_2$ 在 $\infty$ 点的夹角和在 $0$ 点的夹角方向相反，故为 $\theta_2-\theta_1$，即 $\ell_1,\ell_2$ 在 $0$ 点的夹角。这说明 $z\mapsto 1/z$ 将 $0\to\infty$ 时是保角的，同样 $\infty\to 0$ 也是保角的，而 $z\mapsto 1/z$ 在 $\mathbb{C}\setminus\{0\}$ 上自然是保角的，因而在整个 $\mathbb{C}_\infty$ 上保角。事实上，变换 $z\mapsto 1/z$ 在球极射影下对应于复球面的刚体旋转，自然保持角度不变。

**注 (分式线性变换群)** @62

两个分式线性变换的复合还是分式线性变换，分式线性变换全体以复合运算作为乘法运算构成一个群，称为**分式线性变换群**，记为 $\operatorname{Aut}(\mathbb{C}_\infty)$。注意到非退化条件可以改写为 $ad-bc=1$。

行列式为 $1$ 的二阶复矩阵 $\begin{pmatrix}a&b\\ c&d\end{pmatrix}$ 全体在矩阵乘法下构成一个群，称为（二阶）**特殊线性群**，记为 $\mathrm{SL}(2,\mathbb{C})$。每一个分式线性变换的系数矩阵是 $\mathrm{SL}(2,\mathbb{C})$ 的一个元素，并且 $\omega\in\mathrm{SL}(2,\mathbb{C})$ 和 $-\omega\in\mathrm{SL}(2,\mathbb{C})$ 对应于同一个分式线性变换。如果记 $I$ 为单位阵，并记$$\mathrm{PSL}(2,\mathbb{C})=\mathrm{SL}(2,\mathbb{C})/\{\pm I\},$$称为**射影特殊线性群**。那么 $\operatorname{Aut}(\mathbb{C}_\infty)$ 和 $\mathrm{PSL}(2,\mathbb{C})$ 之间建立了一一对应；又由于两个分式线性变换的复合恰好是其系数矩阵的乘积，因此 $\operatorname{Aut}(\mathbb{C}_\infty)$ 和 $\mathrm{PSL}(2,\mathbb{C})$ 同构。

**定义 (关于圆周的对称点)** @62

给定圆周 $C:|z-z_0|=r$。如果两点 $z_1,z_2$ 满足$$(z_1-z_0)\overline{(z_2-z_0)}=r^2, \tag{2.30}$$则称 $z_1,z_2$ 为关于圆周 $C:|z-z_0|=r$ 的**对称点**。因 $z_1\to z_0$ 时 $z_2\to\infty$，规定圆心 $z_0$ 的对称点为 $\infty$。

条件 (2.30) 等价于$$\arg(z_1-z_0)=\arg(z_2-z_0),\qquad |z_1-z_0||z_2-z_0|=r^2$$同时成立，即 $z_1,z_2$ 关于圆周 $C$ 对称的几何意义是它们位于从圆心 $z_0$ 出发的射线上，且到圆心的距离之积等于半径平方。

如果记$$\lambda=\frac{|z_1-z_0|}{r}=\frac{r}{|z_0-z_2|},$$那么 $\lambda$ 是一个不等于 $1$ 的正数，上式表面对圆周 $C$ 上任一点 $z$，三角形 $\triangle z_0z_1z$ 和 $\triangle z_0z_2z$ 相似，相似比为 $\lambda$。由此得到 $z\in C$ 满足$$\left|\frac{z-z_1}{z-z_2}\right|=\lambda. \tag{2.31}$$

**命题 2.17 (广义圆对称式方程)** @63

给定 $\mathbb{C}$ 上两个不同点 $z_1,z_2$，$\lambda>0$，则满足 (2.31) 的点的轨迹是 $\mathbb{C}_\infty$ 中广义圆周，且 $z_1,z_2$ 是该广义圆周的对称点。

反之，(2.31) 表示到两点 $z_1,z_2$ 的距离之比为不等于 $1$ 的正常数的点的轨迹，由平面几何知识知其为圆周。事实上，将 (2.31) 两边平方展开得$$(1-\lambda^2)|z|^2-(\overline{z_1}-\lambda^2\overline{z_2})z-(z_1-\lambda^2z_2)\overline{z}+|z_1|^2-\lambda^2|z_2|^2=0,$$这是一个圆，圆心 $z_0$ 和半径 $r$ 分别为$$z_0=\frac{z_1-\lambda^2z_2}{1-\lambda^2},\qquad r=\frac{\lambda|z_1-z_2|}{|1-\lambda^2|}.$$直接验证可知 (2.30) 成立，即 $z_1,z_2$ 是关于该圆的对称点。

而当 $\lambda=1$ 时，(2.31) 表示以 $z_1,z_2$ 为对称点的直线，因此该式给出了圆和直线的统一表达式，圆周的对称点是直线对称点概念的推广。将圆周和直线称为扩充复平面 $\mathbb{C}_\infty$ 中的**广义圆周**，称 (2.31) 为广义圆周的**对称式方程**（$\lambda>0$）。

**定理 2.18 (保圆性与保对称性)** @63

分式线性变换将 $\mathbb{C}_\infty$ 上广义圆周映成广义圆周，且将广义圆周的对称点映成对应广义圆周的对称点。

**注 (对称点为圆心与无穷)** @64

当对称点为圆周 $|z-z_0|=r$ 的圆心 $z_0$ 和 $\infty$ 时，不能用方程 (2.31) 表示。但此时平移和相似变换显然将圆映成圆，圆心映成圆心，$\infty$ 映成 $\infty$。当 $z_0=0$ 时，反演变换 $\zeta=1/z$ 将圆周 $|z|=r$ 映成圆周 $|z|=1/r$，$0$ 和 $\infty$ 对换；当 $z_0\neq 0$ 时，将圆周 $|z-z_0|=r$ 映成圆周的对称式方程 $|(\zeta-1/z_0)/\zeta|=r|z_0|$，而 $z_0$ 和 $\infty$ 映成其对称点 $1/z_0$ 和 $0$。因此定理 2.18 关于对称点为圆心和 $\infty$ 时也成立。

由于直线和圆周的区别是一个过 $\infty$ 点，一个有界。因此，要判断直线或圆圈在分式线性变换下的像是直线还是圆周，只要判断像是否经过 $\infty$ 点，若经过则是直线，否则是圆周。又由于三点确定一个圆周或直线（平面上两点确定一条直线，但直线必定经过 $\infty$，故也是被三个点所确定），故也可通过给定三点的位置判断其是直线还是圆周。

**定义 (交比)** @64

给定四个点 $z_0,z_1,z_2,z_3\in\mathbb{C}_\infty$，定义$$(z_0,z_1,z_2,z_3)=\frac{z_0-z_1}{z_0-z_3}:\frac{z_2-z_1}{z_2-z_3}, \tag{2.32}$$称为 $z_0,z_1,z_2,z_3$ 的**交比**。当某个 $z_j$ 取值为 $\infty$ 时，交比理解为当 $z_j\to\infty$ 时的极限，如$$(\infty,z_1,z_2,z_3)=\frac{z_2-z_3}{z_2-z_1}.$$注意，交比和四个点的次序有关，如 $(z_0,z_1,z_2,z_3)=1/(z_1,z_2,z_3,z_0)$。

用变量 $z$ 代替 $z_0$，得到一个分式线性变换$$f(z)=(z,z_1,z_2,z_3)=\frac{z-z_1}{z-z_3}:\frac{z_2-z_1}{z_2-z_3},$$这个分式线性变换将 $z_1,z_2,z_3$ 映成 $0,1,\infty$。直接验证可得，保持 $0,1,\infty$ 不变（即 $0\mapsto 0$，$1\mapsto 1$，$\infty\mapsto\infty$）的分式线性变换是恒等变换。

**定理 2.19 (三点决定分式线性变换)** @65

设 $z_1,z_2,z_3\in\mathbb{C}_\infty$ 和 $w_1,w_2,w_3\in\mathbb{C}_\infty$ 都分别是 $\mathbb{C}_\infty$ 中三个互不相同的点，则存在唯一的分式线性变换 $w=f(z)$ 将 $z_1,z_2,z_3$ 分别映成 $w_1,w_2,w_3$，且这个分式线性变换可表示为$$(z,z_1,z_2,z_3)=(w,w_1,w_2,w_3).$$

定理的唯一性部分说明了分式线性变换的保交比性。

**推论 2.20 (保交比)** @65

分式线性变换保持交比不变，即若 $f$ 是分式线性变换，则$$(f(z_0),f(z_1),f(z_2),f(z_3))=(z_0,z_1,z_2,z_3).$$

利用分式线性变换的上述性质：共形性（从而保向）、保圆性、保对称性以及保交比性等，可以确定给定分式线性变换的映射性质以及求出给定条件的分式线性变换。

**例 2.6 (分式线性变换的像)** @65

(1) 求分式线性变换 $f$，将 $0,\mathrm{i},\infty$ 映成 $-1,0,1$。

(2) 求 $\mathbb{C}_\infty$ 中下列集合在 $f$ 下的像：a) 虚轴，b) 右半平面，c) 实轴，d) 上半平面，e) 过 $\mathrm{i}$ 的水平直线，f) 单位圆周。

解：(1) 由 $(z,0,\mathrm{i},\infty)=(f(z),-1,0,1)$ 解得$$f(z)=\frac{z-\mathrm{i}}{z+\mathrm{i}}.$$

(2) a) 由定理 2.18，$f$ 将虚轴映成广义圆周。虚轴是过 $0,\mathrm{i},\infty$ 的直线，由 (1) 其像是过 $-1,0,1$ 的广义圆周，而 $-1,0,1$ 在实轴上，故虚轴的像是实轴。

b) 分式线性映射是 $\mathbb{C}_\infty$ 到自身的同胚，必将 $\mathbb{C}_\infty$ 中区域映成区域，将区域边界映成边界（见命题 1.16）。由右半平面的边界是虚轴，其在 $f$ 下的像为实轴，故右半平面的像必为上半平面或下半平面，但 $f(1)=-\mathrm{i}$，故为下半平面。

c) 对实轴上任一点 $x$，$|f(x)|=\left|\dfrac{x-\mathrm{i}}{x+\mathrm{i}}\right|=1$，故实轴的像是单位圆周。

d) 由于上半平面内的点 $\mathrm{i}$ 的像为 $0$，在单位圆周内部，故上半平面的像是单位圆 $\mathbb{D}$。

e) 由于过 $\mathrm{i}$ 的水平直线上任一点 $z$，$f(z)\neq\infty$，且 $f(\mathrm{i})=0$，$f(\infty)=1$，其像为过 $0,1$ 的圆周。又过 $\mathrm{i}$ 的水平线和虚轴垂直相交于 $\mathrm{i}$，由保角性，像圆周和实轴垂直相交于 $0,1$，即得这个圆周是以 $[0,1]$ 为直径关于实轴对称的圆周 $|w-1/2|=1/2$。

f) 由于单位圆周上的点 $-\mathrm{i}$ 的像为 $\infty$，故其像为直线；又 $f(\mathrm{i})=0$，而单位圆周和虚轴垂直相交于 $\mathrm{i}$，故其像为垂直相交实轴于 $0$ 的直线，即为虚轴。

**例 2.7 (上半平面到单位圆)** @66

求上半平面 $\mathbb{H}$ 到单位圆 $\mathbb{D}$ 的分式线性变换。

解：设所求分式线性变换为 $w=f(z)$。一定存在 $z_0\in\mathbb{H}$ 使得 $f(z_0)=0$。由于 $f$ 将 $\mathbb{H}$ 的边界——实轴映成 $\mathbb{D}$ 的边界——单位圆周，因此 $f$ 必定将 $z_0$ 关于实轴的对称点 $\overline{z_0}$ 映成 $0$ 关于单位圆周的对称点 $\infty$，将实轴上的一点 $b\in\mathbb{R}$ 映成 $1$，即 $f$ 将 $z_0,b,\overline{z_0}$ 映成 $0,1,\infty$。因此$$f(z)=(z,z_0,b,\overline{z_0})=\frac{z-z_0}{z-\overline{z_0}}\Big/\frac{b-z_0}{b-\overline{z_0}}.$$注意到当 $b\in\mathbb{R}$ 时 $|b-\overline{z_0}|/|b-z_0|=1$，故 $(b-\overline{z_0})/(b-z_0)=\mathrm{e}^{\mathrm{i}\theta}$，$\theta\in\mathbb{R}$。于是 $f(z)$ 必定有形式$$f(z)=\mathrm{e}^{\mathrm{i}\theta}\frac{z-z_0}{z-\overline{z_0}},\qquad z_0\in\mathbb{H},\ \theta\in\mathbb{R}. \tag{2.33}$$反之，类似于例 2.6，容易验证 (2.33) 给出的分式线性变换 $f$ 将上半平面映成单位圆。因此 (2.33) 给出了上半平面到单位圆的所有分式线性变换。

**例 2.8 (单位圆到单位圆)** @66

求单位圆 $\mathbb{D}$ 到单位圆 $\mathbb{D}$ 的分式线性变换。

解：设所求分式线性变换为 $w=f(z)$，存在 $z_0\in\mathbb{D}$ 使得 $f(z_0)=0$。如果 $z_0=0$，则 $f(z)$ 将 $0$ 的对称点 $\infty$ 映成 $\infty$，故 $f(z)=az$；由于当 $|z|=1$ 时 $|f(z)|=1$，得 $a=\mathrm{e}^{\mathrm{i}\theta}$，因此 $f(z)=\mathrm{e}^{\mathrm{i}\theta}z$。

如果 $z_0\neq 0$，则 $f(z)$ 将 $z_0$ 的对称点 $1/\overline{z_0}$ 映成 $\infty$，因此$$f(z)=a\frac{z-z_0}{z-1/\overline{z_0}}=-a\overline{z_0}\frac{z-z_0}{1-\overline{z_0}z}.$$又 $f(z)$ 将单位圆周映成单位圆周，而当 $|z|=1$ 时 $|(z-z_0)/(1-\overline{z_0}z)|=1$，得 $|-a\overline{z_0}|=1$，即 $-a\overline{z_0}=\mathrm{e}^{\mathrm{i}\theta}$。于是所求分式线性变换为$$f(z)=\mathrm{e}^{\mathrm{i}\theta}\frac{z-z_0}{1-\overline{z_0}z},\qquad z_0\in\mathbb{D},\ \theta\in\mathbb{R}. \tag{2.34}$$同样可以验证 (2.34) 给出了单位圆到单位圆的所有分式线性变换。

**注 (共形映射的完备性)** @67

以后将证明，例 2.7 和例 2.8 给出的分式线性变换分别是 $\mathbb{H}$ 到 $\mathbb{D}$ 和 $\mathbb{D}$ 到 $\mathbb{D}$ 的所有共形映射。

#### 习题（p67）

**习题 1** @67

验证保持 $0,1,\infty$ 不变的分式线性变换是恒等映射.

**习题 2** @67

若 $z$ 满足广义圆周对称式方程 $\left|\dfrac{z-z_1}{z-z_2}\right|=\lambda>0$，求 $w=\dfrac{az+b}{cz+d}$，$ad-bc=1$，满足的广义圆周对称式方程.

**习题 3** @67

证明：$f(z)=1/z$ 将 $\mathbb{C}_\infty$ 中水平直线 $\{z=x+\mathrm{i}y_0:x\in\mathbb{R}\cup\{\infty\}\}$（$y_0\ne0$）映成与实轴相切于 $0$ 点的圆周.（这说明平行线在 $\infty$ 处相切.）

**习题 4** @67

求下列将三个给定点到三个给定点的分式线性变换，并简述单位圆 $\mathbb{D}$、实轴、虚轴在这些映射下的像.

(a) $(1+\mathrm{i},2,0)\mapsto(0,2,\infty)$，

(b) $(1,0,-1)\mapsto(\mathrm{i},1+\mathrm{i},1)$，

(c) $(-1,1,\mathrm{i})\mapsto(-\mathrm{i},2\mathrm{i},0)$.

**习题 5** @67

证明：将上半平面 $\mathbb{H}=\{\operatorname{Im}z>0\}$ 映成上半平面 $\mathbb{H}$ 的分式线性变换为

$$f(z)=\frac{az+b}{cz+d},\qquad\text{其中 } a,b,c,d\in\mathbb{R},\quad ad-bc=1.$$

**习题 6** @67

求单位圆盘到单位圆盘的分式线性变换，满足将实轴上区间 $[0,1/2]$ 映成实轴上关于原点对称的区间，并求该区间的长度.

**习题 7** @67

(分式线性变换的分类) 设 $f$ 和 $g$ 是两个全纯映射，如果存在共形映射 $h$ 使得 $g\circ h=h\circ f$，称 $f$ 和 $g$ 共形共轭. 证明：一个非恒等分式线性变换 $f$ 共形共轭于下列情形之一：(1) $g(z)=\lambda z$（$0<|\lambda|<1$）；(2) $g(z)=z+1$；(3) $g(z)=\mathrm{e}^{\mathrm{i}\theta}z$（$\theta\in\mathbb{R}$）.

**习题 8** @67

证明：(1) 复球面关于原点的刚体旋转在球极射影下对应于扩充复平面上的分式线性变换为 $f(z)=\dfrac{az+b}{cz+d}$ 使得系数矩阵 $A=\begin{pmatrix}a&b\\ c&d\end{pmatrix}$ 是一个酉矩阵（即 $A^*A=I$，其中 $A^*$ 表示矩阵 $A$ 的共轭转置矩阵）.

(2)$^*$ $\mathbb{C}_\infty$ 上分式线性变换等价于广义球极射影中球面在 $\mathbb{R}^3$ 中的刚体运动.

### 2.5 初等共形映射（p68–72）

**注 (已讨论的映射性质)** @68

在上两节，我们已经讨论了基本初等函数和分式线性变换的映射性质。已知：

(1) 分式线性变换是整个扩充复平面 $\mathbb{C}_\infty$ 上的共形映射，在任何点都保角。其中包含了平移、相似（旋转和缩放）、反演等基本变换。

(2) 指数函数是宽度不超过 $2\pi$ 的水平带域 $L(a,h)$（$0<h\leq2\pi$）到其像区域的共形映射，其像区域是一顶角在原点、大小为 $h$ 的角域。

(3) 对数函数在割缝平面 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha}]$（$\alpha\in(-\pi,\pi]$）上的单值支是到其像区域的共形映射。将割缝平面中任一顶角在原点、大小为 $\theta$（$0<\theta\leq2\pi$）的角域共形映射为宽度为 $\theta$ 的水平带域。

(4) 幂函数 $w=z^\mu$（$\mu>0$ 为实数）在割缝平面 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha}]$（$\alpha\in(-\pi,\pi]$）上的单值支是到其像区域的共形映射。在 $0<\theta,\mu\theta\leq2\pi$ 时，将割缝平面中任一顶角在原点、大小为 $\theta$ 的角域共形映射为顶角在原点、大小为 $\mu\theta$ 的角域。当 $\mu$ 为正整数时，幂函数是通常的函数，不需要取单值支。

由此，我们可以用初等函数给出某些给定区域到给定区域的共形映射。

**例 2.9 (第一象限到单位圆)** @68

求第一象限到单位圆 $\mathbb{D}$ 的共形映射 $f$，使得 $f(\mathrm{e}^{\mathrm{i}\pi/4})=0$，且 $f'(\mathrm{e}^{\mathrm{i}\pi/4})>0$。

所求映射为$$f(z)=\mathrm{e}^{\mathrm{i}3\pi/4}\frac{z^2-\mathrm{i}}{z^2+\mathrm{i}}.$$作法：$f_1(z)=z^2$ 将第一象限映成上半平面 $\mathbb{H}$，且 $f_1(\mathrm{e}^{\mathrm{i}\pi/4})=\mathrm{i}$；再取 $f_2(z_1)=\mathrm{e}^{\mathrm{i}\theta}\dfrac{z_1-\mathrm{i}}{z_1+\mathrm{i}}$ 将 $\mathbb{H}$ 映成 $\mathbb{D}$ 并令 $\mathrm{i}\mapsto0$，由 $f'(\mathrm{e}^{\mathrm{i}\pi/4})>0$ 定出 $\theta=3\pi/4$。

**例 2.10 (上半单位圆到单位圆)** @68

求上半单位圆 $\mathbb{D}\cap\mathbb{H}=\{z:|z|<1,\operatorname{Im}z>0\}$ 到单位圆 $\mathbb{D}$ 的共形映射，且将边界点 $-1,1$ 映成边界点 $-1,1$。

所求映射为$$f(z)=\frac{(1+z)^2-\mathrm{i}(1-z)^2}{(1+z)^2+\mathrm{i}(1-z)^2}.$$若只要求边界点 $-1,1$ 的像落在边界上而不限定具体位置，则共形映射可取更一般的形式$$f(z)=\frac{(1+z)^2-b\,\mathrm{i}(1-z)^2}{(1+z)^2+b\,\mathrm{i}(1-z)^2},\qquad b>0.$$作法：$f_1(z)=\dfrac{1+z}{1-z}$ 将上半圆周与线段 $[-1,1]$ 同时映成射线，把上半单位圆映成第一象限（$f_1(0)=1$，$f_1(\mathrm{i})=\mathrm{i}$），再用例 2.9 的映射复合。

**例 2.11 (月牙区域到单位圆)** @69

求月牙区域 $\Omega=\{|z|<2\}\setminus\{|z-1|\leq1\}$ 到单位圆 $\mathbb{D}$ 的一个共形映射。

所求映射为$$f(z)=f_4\circ f_3\circ f_2\circ f_1(z)=\frac{\mathrm{e}^{\mathrm{i}\frac{3}{2}\pi\frac{z}{z-1}}-\mathrm{i}}{\mathrm{e}^{\mathrm{i}\frac{3}{2}\pi\frac{z}{z-1}}+\mathrm{i}}.$$作法：两个边界圆周在 $z=1$ 相切，取 $z_1=f_1(z)=1/(z-1)$ 将该点映到 $\infty$，把月牙区域映成垂直带域 $S_1=\{z_1:-1<\operatorname{Re}z_1<-1/3\}$；再取整线性变换 $z_2=f_2(z_1)=\mathrm{i}\dfrac{3\pi}{2}(z_1+1)$ 将 $S_1$ 映成水平带域 $S_2=\{z_2:0<\operatorname{Im}z_2<\pi\}$；取 $z_3=f_3(z_2)=\mathrm{e}^{z_2}$ 映成上半平面；最后用 $w=f_4(z_3)=\dfrac{z_3-\mathrm{i}}{z_3+\mathrm{i}}$ 映成 $\mathbb{D}$。

**例 2.12 (单位圆到割缝平面)** @70

求共形映射 $w=k(z)$，将单位圆 $\mathbb{D}$ 映成 $\mathbb{C}\setminus[r,+\infty)$（$r>0$），使得 $k(0)=0$，$k'(0)=1$，并求 $r$。

所求映射与 $r$ 为$$k(z)=\frac{z}{(1+z)^2},\qquad r=\frac14.$$作法：$z_1=f_1(z)=\mathrm{i}\dfrac{1-\mathrm{e}^{\mathrm{i}\theta}z}{1+\mathrm{e}^{\mathrm{i}\theta}z}$ 将 $\mathbb{D}$ 映成 $\mathbb{H}$ 且 $0\mapsto\mathrm{i}$；$z_2=z_1^2$ 将 $\mathbb{H}$ 映成 $\mathbb{C}\setminus[0,+\infty)$，$\mathrm{i}\mapsto-1$；于是 $f_3(z)=f_2\circ f_1(z)+1$ 将 $\mathbb{D}$ 映成 $\mathbb{C}\setminus[1,+\infty)$ 且 $0\mapsto0$。计算得 $f_3'(0)=4\mathrm{e}^{\mathrm{i}\theta}$，取 $\theta=0$ 并用 $k=\frac14f_3$ 使 $k'(0)=1$。

**注 (Koebe 函数)** @70

上述函数 $w=k(z)=\dfrac{z}{(1+z)^2}$ 称为 **Koebe 函数**。它是一种极值函数，在单叶函数论中有重要应用。

**例 2.13 (圆外到线段补集)** @70

求共形映射，将单位圆外部 $\mathbb{C}\setminus\overline{\mathbb{D}}$ 映成 $\mathbb{C}\setminus[-1,1]$。

所求映射为$$w=\Phi(z):=h\circ k\circ f(z)=\frac12\left(z+\frac1z\right).$$作法：三步复合——(1) 反演 $z_1=f(z)=1/z$ 将 $\mathbb{C}_\infty\setminus\overline{\mathbb{D}}$ 映成 $\mathbb{D}$，$f(\infty)=0$；(2) Koebe 函数 $z_2=k(z_1)$ 将 $\mathbb{D}$ 映成 $\mathbb{C}\setminus[1/4,+\infty)$，$k(0)=0$；(3) 分式线性变换 $h$ 将 $0,1/4,\infty$ 映成 $\infty,1,-1$，即 $w=h(z_2)=\dfrac{1}{2z_2}-1$，$0\mapsto\infty$。

**注 (茹可夫斯基函数)** @70

上述函数 $\Phi(z)=\dfrac12\left(z+\dfrac1z\right)$ 称为 **Жуковский 函数**（茹可夫斯基函数或 Joukowskii 函数）。它有如下映射性质：

1. 由于 $\Phi(1/z)=\Phi(z)$，$\Phi$ 将穿孔单位圆 $\mathbb{D}^*=\mathbb{D}\setminus\{0\}$ 也共形映射成 $\mathbb{C}\setminus[-1,1]$。或者说，$\Phi$ 将 $\mathbb{D}$ 共形映射成 $\mathbb{C}_\infty\setminus[-1,1]$，且将 $0\mapsto\infty$。

2. $\Phi$ 将单位圆周 $|z|=1$ 映射成线段 $[-1,1]$（事实上 $\Phi(\mathrm{e}^{\mathrm{i}\theta})=\cos\theta$）。$\Phi'(\pm1)=0$，在 $z=\pm1$ 处不共形。

3. $\Phi$ 将单位圆外部上（下）半平面部分共形映射成上（下）半平面；将下（上）半单位圆共形映射成上（下）半平面。将上（下）半平面都共形映射成 $\mathbb{C}\setminus((-\infty,-1]\cup[1,+\infty))$。

4. $\Phi$ 将圆周 $|z|=r$（$r\neq1$）映成以 $-1,1$ 为焦点，长轴为 $(r+1/r)/2$，短轴为 $|r-1/r|/2$ 的椭圆；将从原点出发的射线 $z=r\mathrm{e}^{\mathrm{i}\theta}$（$\theta$ 固定，$r>0$）映成以 $-1,1$ 为焦点的双曲线的一支（$z=r\mathrm{e}^{-\mathrm{i}\theta}$ 映成另一支）。

Жуковский 函数由俄罗斯数学家、空气动力学家 Жуковский 引入用于设计飞机机翼：取 $\varepsilon>0$ 充分小，以 $\varepsilon\mathrm{e}^{\mathrm{i}3\pi/4}$ 为圆心、以其到 $1$ 的距离为半径的圆周，在 Жуковский 函数下的像可用作飞机机翼的截面。

**定义 (复三角函数)** @71

由 $\mathrm{e}^{\mathrm{i}\theta}=\cos\theta+\mathrm{i}\sin\theta$，$\mathrm{e}^{-\mathrm{i}\theta}=\cos\theta-\mathrm{i}\sin\theta$，有$$\cos\theta=\frac{\mathrm{e}^{\mathrm{i}\theta}+\mathrm{e}^{-\mathrm{i}\theta}}{2},\qquad \sin\theta=\frac{\mathrm{e}^{\mathrm{i}\theta}-\mathrm{e}^{-\mathrm{i}\theta}}{2\mathrm{i}}.$$按此方式定义**复三角函数**：$$\cos z=\frac{\mathrm{e}^{\mathrm{i}z}+\mathrm{e}^{-\mathrm{i}z}}{2},\qquad \sin z=\frac{\mathrm{e}^{\mathrm{i}z}-\mathrm{e}^{-\mathrm{i}z}}{2\mathrm{i}},\qquad z\in\mathbb{C}.\tag{2.35}$$显然 $\cos z$ 和 $\sin z$ 可以表示成指数函数和 Жуковский 函数的复合，即$$\cos z=\Phi(\mathrm{e}^{\mathrm{i}z}),\qquad \sin z=\Phi(\mathrm{e}^{\mathrm{i}z}/\mathrm{i}).\tag{2.36}$$

由于指数函数是周期为 $\mathrm{i}2\pi$ 的周期函数，$\sin z$ 和 $\cos z$ 是周期为 $2\pi$ 的周期函数，即 $\cos(z+2k\pi)=\cos z$，$\sin(z+2k\pi)=\sin z$，$k\in\mathbb{Z}$。它们满足实三角函数所满足的基本公式，如$$\sin^2z+\cos^2z=1,$$以及和角公式、倍角公式等等。

**注 (复双曲函数)** @71

双曲函数也可以扩充为**复双曲函数**：$$\cosh z=\frac{\mathrm{e}^z+\mathrm{e}^{-z}}{2}=\Phi(\mathrm{e}^z),\qquad \sinh z=\frac{\mathrm{e}^z-\mathrm{e}^{-z}}{2}=\Phi(\mathrm{i}\mathrm{e}^z)/\mathrm{i}.\tag{2.37}$$它们是周期为 $\mathrm{i}2\pi$ 的周期函数，和三角函数的关系为$$\cosh(\mathrm{i}z)=\cos z,\qquad \sinh(\mathrm{i}z)=\mathrm{i}\sin z.$$利用指数函数和 Жуковский 函数的映射性质，可以获得三角函数 $\cos z$，$\sin z$ 的映射性质。

**例 2.14 (余弦与正弦的映射)** @72

讨论三角函数 $\cos z$ 和 $\sin z$ 的映射性质。结论如下（主要讨论 $\cos z$）：

按指数函数的映射性质，$z\mapsto\mathrm{e}^{\mathrm{i}z}$ 将上半带域 $\{z:-\pi<\operatorname{Re}z<\pi,\operatorname{Im}z>0\}$ 共形映射成割缝单位圆 $\mathbb{D}\setminus(-1,0]$，且将 $\{z:0<\operatorname{Re}z<\pi,\operatorname{Im}z>0\}$ 映成上半圆，将 $\{z:-\pi<\operatorname{Re}z<0,\operatorname{Im}z>0\}$ 映成下半圆。由 Жуковский 映射性质，$\cos z$ 将上半带域 $\{z:-\pi<\operatorname{Re}z<\pi,\operatorname{Im}z>0\}$ 映成 $\mathbb{C}\setminus(-\infty,1]$，且将 $\{z:0<\operatorname{Re}z<\pi,\operatorname{Im}z>0\}$ 映成下半平面，将 $\{z:-\pi<\operatorname{Re}z<0,\operatorname{Im}z>0\}$ 映成上半平面。当 $z$ 在此带域内趋向于 $[-\pi,\pi]$ 时，$\cos z$ 趋向于 $[-1,1]$；当 $z$ 趋向于两条垂直边 $\operatorname{Re}z=\pm\pi$ 时，$\cos z$ 分别趋向于裂缝 $(-\infty,-1]$ 的下沿和上沿。

类似地，$\cos z$ 将下半带域 $\{z:-\pi<\operatorname{Re}z<\pi,\operatorname{Im}z<0\}$ 也共形映射成 $\mathbb{C}\setminus(-\infty,1]$，但将 $\{z:0<\operatorname{Re}z<\pi,\operatorname{Im}z<0\}$ 映成上半平面，将 $\{z:-\pi<\operatorname{Re}z<0,\operatorname{Im}z<0\}$ 映成下半平面。

利用周期性，对任意给定的 $k\in\mathbb{Z}$，$\cos z$ 将上半带域 $\{z:(2k-1)\pi<\operatorname{Re}z<(2k+1)\pi,\operatorname{Im}z>0\}$ 都共形映射成 $\mathbb{C}\setminus(-\infty,1]$，将下半带域 $\{z:(2k-1)\pi<\operatorname{Re}z<(2k+1)\pi,\operatorname{Im}z<0\}$ 也都共形映射成 $\mathbb{C}\setminus[-1,+\infty)$。

注意到 $\mathrm{e}^{\mathrm{i}z}/\mathrm{i}=\mathrm{e}^{\mathrm{i}(z-\pi/2)}$，立即可以得到 $\sin z$ 的映射性质。

#### 习题（p72）

**习题 1** @72

求从水平带域 $\{z:|\operatorname{Im}z|<A\}$ 到右半平面 $\{w:\operatorname{Re}w>0\}$，且将 $0$ 映成 $1$ 的一个共形映射.

**习题 2** @72

求从角域 $\{z:|\arg z|<B\}$（$B<\pi$）到右半平面 $\{w:\operatorname{Re}w>0\}$，且将 $1$ 映成 $1$ 的一个共形映射.

**习题 3** @72

求将在第一象限部分的 $1/4$ 单位圆映成单位圆的所有共形映射.

**习题 4** @72

求将 $\{z:|\operatorname{Im}z|<\pi\}\setminus(-\infty,0]$ 映成单位圆的一个共形映射.

**习题 5** @72

求将半带域 $\{z:\operatorname{Im}z>0,\ |\operatorname{Re}z|<\pi/2\}$ 映成单位圆的共形映射.

**习题 6** @72

求将 $\{|z-3\mathrm{i}|>2,\ |z-4|>2\}$ 映成同心圆环 $\{r<|z|<1\}$ 的分式线性变换，并求 $r$ 的值.

**习题 7** @72

试求将 $\{z:0<\operatorname{Re}z<\pi\}\setminus[0,h]$（$0<h<\pi$）映成单位圆 $\mathbb{D}$ 的共形映射.

**习题 8** @72

是否能将 $\mathbb{C}\setminus([-1,1]\cup[-\mathrm{i},\mathrm{i}])$ 共形映射成 $\mathbb{C}\setminus\mathbb{D}$？

**习题 9** @72

证明 $\cos z$ 和 $\sin z$ 都是复平面 $\mathbb{C}$ 上无界函数.

**习题 10** @72

验证 $\sin z$ 的所有零点为 $k\pi$，$k\in\mathbb{Z}$.

## 第3章 全纯函数积分理论

### 3.1 曲线积分和 Green 公式（p73–75）

**定义 (曲线积分)** @73

复变函数的积分主要是复曲线积分。本节将回顾二元连续函数的曲线积分。设$$\gamma:[a,b]\to\mathbb{R}^2,\quad t\mapsto\gamma(t)=(x(t),y(t))$$是 $\mathbb{R}^2$ 中的分段光滑曲线，$P(x,y)$，$Q(x,y)$ 是定义在 $\gamma$ 上的连续函数。对区间 $[a,b]$ 作划分$$\Delta:\ a=t_0<t_1<\cdots<t_{n-1}<t_n=b,$$得到曲线 $\gamma$ 上的分点 $(x_j,y_j)=(x(t_j),y(t_j))$，$j=0,1,\cdots,n$。任取 $(\xi_j,\eta_j)\in\gamma([t_{j-1},t_j])$，则微分形式 $P(x,y)\mathrm{d}x+Q(x,y)\mathrm{d}y$（简记为 $P\mathrm{d}x+Q\mathrm{d}y$）在 $\gamma$ 上的曲线积分定义为 Riemann 和的极限$$\int_\gamma P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y=\lim_{|\Delta|\to0}\sum_{j=1}^{n}\bigl(P(\xi_j,\eta_j)\Delta x_j+Q(\xi_j,\eta_j)\Delta y_j\bigr). \tag{3.1}$$其中 $\Delta x_j=x_j-x_{j-1}$，$\Delta y_j=y_j-y_{j-1}$，$|\Delta|=\max\limits_{1\le j\le n}|t_j-t_{j-1}|$。上述右端 Riemann 和的极限对连续的 $P(x,y)$，$Q(x,y)$ 存在，且不依赖于划分 $\Delta$ 和 $(\xi_j,\eta_j)$ 的选取。曲线 $\gamma$ 也称为积分路径。

**定义 (弧长积分)** @73

另有 $P(x,y)$ 的弧长积分$$\int_\gamma P(x,y)\,\mathrm{d}s=\lim_{|\Delta|\to0}\sum_{j=1}^{n}P(\xi_j,\eta_j)\sqrt{\Delta x_j^2+\Delta y_j^2}. \tag{3.2}$$

**注 (化为定积分)** @73

如果 $\gamma$ 是光滑曲线，则可转换为定积分$$\int_\gamma P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y=\int_a^b\bigl[P(x(t),y(t))x'(t)+Q(x(t),y(t))y'(t)\bigr]\mathrm{d}t, \tag{3.3}$$以及$$\int_\gamma P(x,y)\,\mathrm{d}s=\int_a^b P(x(t),y(t))\sqrt{x'(t)^2+y'(t)^2}\,\mathrm{d}t. \tag{3.4}$$

**注 (曲线积分的性质)** @74

关于曲线积分的性质，读者可参阅微积分或数学分析教材。

**定义 (边界定向)** @74

设 $\Omega$ 是复平面中有界区域，其边界 $\partial\Omega$ 由有限条分段光滑 Jordan 曲线 $\gamma_1,\cdots,\gamma_n$ 组成，称其为由有限条分段光滑曲线所围的区域。对每条边界 Jordan 曲线 $\gamma_j$，如果在其每个光滑点 $\gamma_j(t)$ 处的法向量 $\mathrm{i}\gamma_j'(t)=(-y'(t),x'(t))$ 指向区域 $\Omega$ 内部，则称该边界曲线关于区域 $\Omega$ 有正的定向。区域边界曲线具有正定向的直观解释是：当沿曲线正向移动时，区域总在曲线的左侧。以后总假定 $\partial\Omega$ 的每条边界曲线都有正的定向。微分形式 $P\mathrm{d}x+Q\mathrm{d}y$ 在 $\partial\Omega$ 上的积分规定为$$\int_{\partial\Omega}P\,\mathrm{d}x+Q\,\mathrm{d}y=\sum_{k=1}^{n}\int_{\gamma_k}P\,\mathrm{d}x+Q\,\mathrm{d}y.$$

**定理 3.1 (Green 公式)** @74

设 $\Omega$ 为有限条分段光滑曲线所围的区域，$P(x,y)$，$Q(x,y)$ 是 $\overline{\Omega}$ 上 $C^1$ 函数（即在包含 $\overline{\Omega}$ 的某个区域上有定义且 $C^1$），则成立如下 Green 公式$$\int_{\partial\Omega}P\,\mathrm{d}x+Q\,\mathrm{d}y=\iint_\Omega\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\mathrm{d}x\,\mathrm{d}y. \tag{3.5}$$

**定义 (微分形式)** @74

设 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是区域 $\Omega$ 上的微分形式，这里 $P=P(x,y)$，$Q=Q(x,y)$ 都是 $\Omega$ 上连续函数。如果 $P$，$Q$ 都是 $\Omega$ 上 $C^k$ 函数，则称 $\omega$ 是一个 $C^k$ 微分形式。

**定义 (闭形式与正合形式)** @74

如果存在 $\Omega$ 上 $C^1$ 函数 $h=h(x,y)$ 使得 $\omega$ 是 $h$ 的全微分，即 $\mathrm{d}h=\omega=P\mathrm{d}x+Q\mathrm{d}y$，则称 $\omega$ 为正合形式，$h$ 称为 $\omega$ 的原函数。如果 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是 $C^1$ 微分形式，且满足$$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x},$$则称 $\omega$ 为闭形式。

**推论 3.2** @74

设 $\Omega$ 为有限条分段光滑曲线所围的区域，若 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是 $\overline{\Omega}$ 上的闭形式，则$$\int_{\partial\Omega}P\,\mathrm{d}x+Q\,\mathrm{d}y=0.$$

**定理 3.3 (Newton-Leibniz 公式)** @74

如果 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是区域 $\Omega$ 上的正合形式，$h$ 是其原函数，对 $\Omega$ 内任意分段光滑曲线 $\gamma:[a,b]\to\Omega$，$t\mapsto\gamma(t)=(x(t),y(t))$，则如下 Newton-Leibniz 公式成立$$\int_\gamma P(x,y)\,\mathrm{d}x+Q(x,y)\,\mathrm{d}y=h(\gamma(b))-h(\gamma(a)). \tag{3.6}$$

**注 (积分与路径无关)** @75

由上述定理知，正合形式沿曲线的积分只依赖于曲线的起点和终点，和积分路径无关。此时，若记 $(x_0,y_0)=\gamma(a)$，$(x_1,y_1)=\gamma(b)$，上述曲线积分可记为$$\int_\gamma P\,\mathrm{d}x+Q\,\mathrm{d}y=\int_{(x_0,y_0)}^{(x_1,y_1)}P\,\mathrm{d}x+Q\,\mathrm{d}y.$$反之，如果 $\Omega$ 上的曲线积分 $\int_\gamma\omega=\int_\gamma P\mathrm{d}x+Q\mathrm{d}y$ 只依赖于曲线的起点和终点，和积分路径无关，则对给定 $(x_0,y_0)\in\Omega$，函数$$h(x,y)=\int_{(x_0,y_0)}^{(x,y)}P\,\mathrm{d}x+Q\,\mathrm{d}y,\qquad (x,y)\in\Omega \tag{3.7}$$定义了 $\Omega$ 上的 $C^1$ 函数，且 $\mathrm{d}h=P\mathrm{d}x+Q\mathrm{d}y$。即 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是正合形式。

**注 (闭曲线积分)** @75

另外，若 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是区域 $\Omega$ 上正合形式，由 Newton-Leibniz 公式，其在 $\Omega$ 内任何闭曲线上的积分等于 $0$。反之，若对任何闭曲线积分等于 $0$，则对 $\Omega$ 内连接任意给定两点 $(x_0,y_0)$ 和 $(x_1,y_1)$ 的两条曲线 $\gamma_1$ 和 $\gamma_2$，有$$\int_{\gamma_1}P\,\mathrm{d}x+Q\,\mathrm{d}y=\int_{\gamma_2}P\,\mathrm{d}x+Q\,\mathrm{d}y,$$即积分与路径无关。

**推论 3.4** @75

区域 $\Omega$ 上微分形式 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是正合形式的充要条件是下列两者之一成立：

(1) $\Omega$ 上曲线积分 $\int_\gamma P\mathrm{d}x+Q\mathrm{d}y$ 只依赖于曲线的起点和终点，和积分路径无关。

(2) 对 $\Omega$ 中任何分段光滑闭曲线 $\gamma$，积分$$\int_\gamma P\,\mathrm{d}x+Q\,\mathrm{d}y=0.$$

**注 (正合与闭形式)** @75

容易验证，一个 $C^1$ 的正合形式一定是闭形式，而闭形式未必是正合形式。但如果区域是单连通区域，则有下面的定理。

**定理 3.5** @75

设 $\Omega$ 是单连通区域，$\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是 $\Omega$ 上 $C^1$ 微分形式，则 $\omega$ 为正合形式的充要条件是 $\omega$ 为闭形式。

#### 习题（p76）

**习题 1** @76

验证：若微分形式 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 在区域 $\Omega$ 的曲线积分只和曲线的起点和终点有关，和积分路径无关，则由 (3.7) 定义的函数 $h(x,y)$ 是 $C^1$ 函数，且满足 $\mathrm{d}h=P\mathrm{d}x+Q\mathrm{d}y$.

**习题 2** @76

证明：微分形式

$$ \omega=\frac{-y\,\mathrm{d}x+x\,\mathrm{d}y}{x^2+y^2} $$

是 $\mathbb{R}^2\setminus\{(0,0)\}$ 上闭形式，但不是正合形式.

**习题 3** @76

证明：区域 $\Omega$ 上微分形式 $\omega=P\mathrm{d}x+Q\mathrm{d}y$ 是正合形式的充要条件是对 $\Omega$ 上的任意分段光滑闭曲线 $\gamma$，积分 $\int_\gamma\omega=0$.

### 3.2 复积分（p76–82）

**定义 (曲线上的复积分)** @76

设 $f$ 是定义在分段光滑曲线 $\gamma:[a,b]\to\mathbb{C}$，$t\mapsto\gamma(t)=x(t)+\mathrm{i}y(t)$ 上的连续函数。对区间 $[a,b]$ 的划分$$\Delta:\quad a=t_0<t_1<\cdots<t_{n-1}<t_n=b,$$得到 $\gamma$ 上分点 $z_j=\gamma(t_j)$，$j=0,1,\dots,n$，任取 $\zeta_j\in\gamma([t_{j-1},t_j])$，并记 $\Delta z_j=z_j-z_{j-1}$，$|\Delta|=\max_{1\leq j\leq n}|t_j-t_{j-1}|$，则 $f$ 在曲线 $\gamma$ 上的复积分定义为$$\int_\gamma f(z)\,\mathrm{d}z=\lim_{|\Delta|\to0}\sum_{j=1}^{n}f(\zeta_j)\Delta z_j,\tag{3.8}$$其中，右端极限不依赖于划分 $\Delta$ 和点 $\zeta_j$ 的选取。

**定理 3.7 (复积分的实形式)** @76

如果 $f=u+\mathrm{i}v$ 是 $\gamma$ 上的连续函数，则复积分 (3.8) 存在，且$$\int_\gamma f(z)\,\mathrm{d}z=\int_\gamma u\,\mathrm{d}x-v\,\mathrm{d}y+\mathrm{i}\int_\gamma v\,\mathrm{d}x+u\,\mathrm{d}y,\tag{3.9}$$

**注 (复微分形式)** @77

定理表明复积分的实部和虚部都是实二元曲线积分。若记 $f=u+\mathrm{i}v$ 和 $\mathrm{d}z=\mathrm{d}x+\mathrm{i}\mathrm{d}y$，则$$f(z)\,\mathrm{d}z=(u+\mathrm{i}v)(\mathrm{d}x+\mathrm{i}\mathrm{d}y)=u\,\mathrm{d}x-v\,\mathrm{d}y+\mathrm{i}(v\,\mathrm{d}x+u\,\mathrm{d}y),$$其实部和虚部都是微分形式，$f(z)\mathrm{d}z$ 称为**复微分形式**，复积分也就是复微分形式在曲线 $\gamma$ 上的积分，可直接用 (3.9) 作为复积分的定义。

和曲线积分一样，如果 $\gamma$ 是光滑曲线，复积分可以转化为定积分进行计算$$\int_\gamma f(z)\,\mathrm{d}z=\int_a^b f(\gamma(t))\gamma'(t)\,\mathrm{d}t.\tag{3.10}$$此处，对 $f(t)=u(t)+\mathrm{i}v(t)$，积分$$\int_a^b f(t)\,\mathrm{d}t=\int_a^b u(t)\,\mathrm{d}t+\mathrm{i}\int_a^b v(t)\,\mathrm{d}t,$$且若有 $F'(t)=f(t)$，则$$\int_a^b f(t)\,\mathrm{d}t=F(b)-F(a).$$

**例 3.1 (圆周上的积分)** @77

计算积分$$\int_{|z-z_0|=r}\frac{1}{(z-z_0)^n}\,\mathrm{d}z,$$其中 $r>0$，$n\in\mathbb{Z}$。

解：圆周 $|z-z_0|=r$ 的参数表示为 $\gamma(t)=z_0+r\mathrm{e}^{\mathrm{i}t}$，$t\in[0,2\pi]$。按 (3.10)，$$\int_{|z-z_0|=r}\frac{1}{(z-z_0)^n}\,\mathrm{d}z=\int_0^{2\pi}\frac{1}{r^n\mathrm{e}^{\mathrm{i}nt}}(r\mathrm{e}^{\mathrm{i}t})'\,\mathrm{d}t=\mathrm{i}r^{1-n}\int_0^{2\pi}\mathrm{e}^{\mathrm{i}(1-n)t}\,\mathrm{d}t.$$当 $n\neq1$ 时，上述右端积分$$\int_0^{2\pi}\mathrm{e}^{\mathrm{i}(1-n)t}\,\mathrm{d}t=\left.\frac{\mathrm{e}^{\mathrm{i}(1-n)t}}{\mathrm{i}(1-n)}\right|_{t=0}^{2\pi}=0,$$而当 $n=1$ 时，上述右端积分为 $2\pi$。因此$$\int_{|z-z_0|=r}\frac{1}{(z-z_0)^n}\,\mathrm{d}z=\begin{cases}0,&n\neq1,\\ 2\pi\mathrm{i},&n=1.\end{cases}\tag{3.11}$$这是一个重要的复积分例子，其提供的信息在某种程度上反映了复积分的特性。

**定义 (弧长积分)** @78

对曲线 $\gamma$ 上的连续函数 $f$，另可定义其**弧长积分**$$\int_\gamma f(z)|\mathrm{d}z|=\lim_{|\Delta|\to0}\sum_{j=1}^{n}f(\zeta_j)|\Delta z_j|,\tag{3.12}$$式中符号含义和 (3.8) 相同。将 $f=u+\mathrm{i}v$，$\Delta z=\Delta x+\mathrm{i}\Delta y$ 代入上式并比较 (3.2) 得$$\int_\gamma f(z)|\mathrm{d}z|=\int_\gamma u(x,y)\,\mathrm{d}s+\mathrm{i}\int_\gamma v(x,y)\,\mathrm{d}s,\tag{3.13}$$实部和虚部都为实二元函数的弧长积分。

如果 $\gamma(t)$，$t\in[a,b]$ 是光滑曲线，则有$$\int_\gamma f(z)|\mathrm{d}z|=\int_a^b f(\gamma(t))|\gamma'(t)|\,\mathrm{d}t.\tag{3.14}$$特别地，曲线的弧长$$\ell(\gamma)=\int_\gamma|\mathrm{d}z|=\int_a^b|\gamma'(t)|\,\mathrm{d}t.$$

**注 (复积分的性质)** @78

另有复变函数的二重积分。设 $D$ 是具有分段光滑边界的有界区域或有界闭区域，$f=u+\mathrm{i}v$ 是 $D$ 上连续函数，则$$\iint_D f(z)\,\mathrm{d}x\mathrm{d}y=\iint_D u(x,y)\,\mathrm{d}x\mathrm{d}y+\mathrm{i}\iint_D v(x,y)\,\mathrm{d}x\mathrm{d}y.$$

由 (3.9) 和 (3.13)，复积分具有通常曲线积分的性质，例举如下：

(1) 设曲线 $\gamma^-$ 是曲线 $\gamma$ 的逆，则$$\int_{\gamma^-}f(z)\,\mathrm{d}z=-\int_\gamma f(z)\,\mathrm{d}z,\qquad\int_{\gamma^-}|f(z)|\,|\mathrm{d}z|=\int_\gamma|f(z)|\,|\mathrm{d}z|.$$

(2) 线性：如果 $f,g$ 是曲线 $\gamma$ 上连续函数，$\alpha,\beta$ 为复常数，则$$\int_\gamma(\alpha f(z)+\beta g(z))\,\mathrm{d}z=\alpha\int_\gamma f(z)\,\mathrm{d}z+\beta\int_\gamma g(z)\,\mathrm{d}z.$$

(3) 如果 $\gamma=\gamma_1+\gamma_2$，则$$\int_\gamma f(z)\,\mathrm{d}z=\int_{\gamma_1}f(z)\,\mathrm{d}z+\int_{\gamma_2}f(z)\,\mathrm{d}z.$$

由此，对分段光滑函数，也可以用 (3.10) 分段计算积分。性质 (2)，(3) 对弧长积分也成立。这些性质都可以直接由定义 (3.8)，(3.12) 验证，也可由实二元曲线积分性质所得。

**定理 3.8 (积分基本不等式)** @79

设 $f$ 在分段光滑曲线 $\gamma$ 上连续，则$$\left|\int_\gamma f(z)\,\mathrm{d}z\right|\leq\int_\gamma|f(z)|\,|\mathrm{d}z|.\tag{3.15}$$

**定义 (闭形式与原函数)** @79

设 $f(z)\mathrm{d}z$ 是区域 $\Omega$ 上的复微分形式，如果其实部 $u\,\mathrm{d}x-v\,\mathrm{d}y$ 和虚部 $v\,\mathrm{d}x+u\,\mathrm{d}y$ 都是正合形式，则称 $f(z)\mathrm{d}z$ 是**正合形式**；如果 $f(z)\mathrm{d}z$ 是复 $C^1$ 微分形式，且其实部和虚部都是闭形式，则称 $f(z)\mathrm{d}z$ 是**闭形式**。

设 $f$ 是区域 $\Omega$ 上连续函数，如果存在 $\Omega$ 上全纯函数 $F$ 使得 $F'(z)=f(z)$，$z\in\Omega$，则称 $F$ 是 $f$ 在 $\Omega$ 上的一个**原函数**。

**定理 3.9 (复微分形式的判定)** @80

设 $f$ 是区域 $\Omega$ 上连续函数，则

(1) 复微分形式 $f(z)\mathrm{d}z$ 是 $\Omega$ 上闭形式的充要条件是函数 $f$ 在 $\Omega$ 上 $C^1$ 全纯。

(2) $f(z)\mathrm{d}z$ 是 $\Omega$ 上正合形式的充要条件是 $f$ 在 $\Omega$ 上有原函数 $F$。此时，$\mathrm{d}F(z)=f(z)\mathrm{d}z$。

**定理 3.10 (复积分的 Green 公式)** @80

设 $\Omega$ 为有限条分段光滑曲线所围的区域，$f$ 是 $\overline{\Omega}$ 上 $C^1$ 函数，则成立如下 Green 公式：$$\int_{\partial\Omega}f(z)\,\mathrm{d}z=2\mathrm{i}\iint_\Omega\frac{\partial f}{\partial\bar{z}}\,\mathrm{d}x\mathrm{d}y.\tag{3.17}$$

**定理 3.11 (边界上的 Cauchy 定理)** @81

设 $\Omega$ 是分段光滑曲线所围的区域，$f$ 是区域 $\overline{\Omega}$ 上 $C^1$ 全纯函数，则$$\int_{\partial\Omega}f(z)\,\mathrm{d}z=0.$$

**定理 3.12 (牛顿-莱布尼茨公式)** @81

如果区域 $\Omega$ 上连续的复变函数 $f$ 有原函数 $F$，则对 $\Omega$ 内任意分段光滑曲线 $\gamma:[a,b]\to\Omega$，$t\mapsto\gamma(t)$，如下 Newton-Leibniz 公式成立$$\int_\gamma f(z)\,\mathrm{d}z=F(\gamma(b))-F(\gamma(a)).$$

**推论 3.13 (原函数的等价条件)** @81

区域 $\Omega$ 上连续函数 $f$ 有原函数的充要条件是下列两者之一成立：

(1) $\Omega$ 上复积分 $\int_\gamma f(z)\mathrm{d}z$ 只依赖于曲线的起点和终点，和积分路径无关。

(2) 对 $\Omega$ 中任何分段光滑闭曲线 $\gamma$，积分$$\int_\gamma f(z)\,\mathrm{d}z=0.$$

**定理 3.14 (原函数存在性)** @82

设 $\Omega$ 是单连通区域，$f$ 是 $\Omega$ 上 $C^1$ 函数，则 $f$ 在 $\Omega$ 上有原函数的充要条件是 $f$ 全纯。

这表明，$C^1$ 全纯函数局部有原函数，即在任一点的某个邻域内有原函数。

**定理 3.15 (单连通区域的 Cauchy 定理)** @82

设 $f$ 是单连通区域 $\Omega$ 上的 $C^1$ 全纯函数，则对 $\Omega$ 中任一分段光滑闭曲线 $\gamma$，积分$$\int_\gamma f(z)\,\mathrm{d}z=0.$$

#### 习题（p82–83）

**习题 1** @82

验证 (3.10).

**习题 2** @82

设 $\gamma$ 是三角形 $\{z=x+\mathrm{i}y:0\le x\le1,\ 0\le y\le1-x\}$ 的边界曲线，逆时针方向. 计算下列积分：

(a) $\displaystyle\int_\gamma\operatorname{Re}z\,\mathrm{d}z$，$\qquad$ (b) $\displaystyle\int_\gamma\operatorname{Im}z\,\mathrm{d}z$，$\qquad$ (c) $\displaystyle\int_\gamma z\,\mathrm{d}z$.

**习题 3** @82

设 $n\in\mathbb{Z}$，计算下列积分：

(a) $\displaystyle\int_{|z|=1}z^n|\mathrm{d}z|$，$\qquad$ (b) $\displaystyle\int_{|z|=1}\bar z^n\,\mathrm{d}z$，$\qquad$ (c) $\displaystyle\int_{|z|=1}\mathrm{e}^z|\mathrm{d}z|$.

**习题 4** @82

（复积分换元公式）设 $\varphi$ 是区域 $\Omega$ 上 $C^1$ 全纯函数，$\gamma(t)$，$t\in[a,b]$ 是 $\Omega$ 内分段光滑曲线，$\Gamma(t)=\varphi(\gamma(t))$，$t\in[a,b]$. 证明：如果函数 $f$ 在 $\Gamma$ 上连续，则

$$ \int_\Gamma f(w)\,\mathrm{d}w=\int_\gamma f(\varphi(z))\varphi'(z)\,\mathrm{d}z. $$

**习题 5** @82

证明：对 $R>\mathrm{e}^\pi$，

$$ \left|\int_{|z|=R}\frac{\log z}{z^2}\,\mathrm{d}z\right|\le2\sqrt{2\pi}\,\frac{\log R}{R}, $$

这里 $\log z=\ln|z|+\mathrm{i}\arg z$（$-\pi<\arg z\le\pi$）.

**习题 6** @82

设 $f$ 是单位圆周上连续函数，满足 $|f(\mathrm{e}^{\mathrm{i}\theta})|\le M$ 以及 $\left|\int_{|z|=1}f(z)\,\mathrm{d}z\right|=2\pi M$. 证明：$f(z)=c\bar z$，其中常数 $c$ 满足 $|c|=M$.

**习题 7** @82

设 $\gamma$ 是分段光滑曲线，$g=p+\mathrm{i}q$ 是定义在 $\gamma$ 上的连续函数（其中 $p,q$ 是实连续函数），定义

$$ \int_\gamma g(z)\,\mathrm{d}\bar z=\int_\gamma p\,\mathrm{d}x+q\,\mathrm{d}y+\mathrm{i}\int_\gamma q\,\mathrm{d}x-p\,\mathrm{d}y. $$

**习题 8** @83

设 $\Omega$ 是由一条分段光滑 Jordan 曲线 $\gamma$ 所围的区域，证明：$\Omega$ 面积

$$ \operatorname{Area}(\Omega)=\frac{1}{2\mathrm{i}}\int_\gamma\bar z\,\mathrm{d}z=\frac{1}{\mathrm{i}}\int_\gamma(\operatorname{Re}z)\,\mathrm{d}z. $$

**习题 9** @83

计算二重积分

$$ \iint_{\mathbb{D}}z^m\bar z^n\,\mathrm{d}x\,\mathrm{d}y, $$

其中 $m,n\in\mathbb{Z}$.

### 3.3 Cauchy 定理（p83–89）

**定理 3.16 (Goursat 定理)** @83

在上一节中，作为 Green 公式的直接推论引出了 $C^1$ 全纯函数的 Cauchy 定理。Cauchy 最初于 1825 年给出的定理就是在 $C^1$ 全纯条件下得到的。约在 1884 年，法国数学家 Goursat 发现 $C^1$ 条件是多余的，只要函数全纯，Cauchy 定理就成立。

设函数 $f$ 在区域 $\Omega$ 上全纯，则对 $\Omega$ 内任何闭三角形区域 $\Delta\subset\Omega$，$$\int_{\partial\Delta}f(z)\,\mathrm{d}z=0.$$

**推论 3.17 (圆上的原函数)** @84

圆上的全纯函数有原函数。

**推论 3.18 (圆内闭路积分)** @85

设 $f$ 是圆 $D$ 上全纯函数，则对 $D$ 内任意分段光滑闭曲线 $\gamma$，$$\int_\gamma f(z)\,\mathrm{d}z=0.$$

**引理 3.19 (同伦曲线的光滑性)** @85

设 $\gamma_0,\gamma_1:[a,b]\to\mathbb{C}$ 是两条同伦的分段光滑曲线（定端同伦或闭曲线自由同伦），则存在同伦映射 $H:[a,b]\times[0,1]\to\mathbb{C}$，$H(t,s)=\gamma_s(t)$，使得每条曲线 $\gamma_s\ (0\le s\le 1)$ 都是分段光滑曲线。

这是一个纯拓扑结论，其中 $\gamma_s$ 可以是折线。暂不在此给出证明，读者可以作为习题自行证明。此引理保证连续函数可以在每条曲线 $\gamma_s$ 上定义积分。下面给出同伦形式的 Cauchy 定理。

**定理 3.20 (同伦形式的 Cauchy 定理)** @85

设 $\gamma_0,\gamma_1$ 是区域 $\Omega$ 内两条同伦的分段光滑曲线（定端同伦或闭曲线自由同伦），则对 $\Omega$ 上任一全纯函数 $f$，成立$$\int_{\gamma_0}f(z)\,\mathrm{d}z=\int_{\gamma_1}f(z)\,\mathrm{d}z.$$特别地，如果 $\gamma$ 是 $\Omega$ 中零伦的分段光滑闭曲线，则$$\int_\gamma f(z)\,\mathrm{d}z=0.$$

**推论 3.21 (单连通区域的 Cauchy 定理)** @87

特别地，由于单连通区域内任何闭曲线必零伦，故有：单连通区域上全纯函数在其内任何分段光滑闭曲线上的积分等于 $0$。

**推论 3.22 (原函数存在性)** @87

由推论 3.13，单连通区域 $\Omega$ 上全纯函数 $f$ 在 $\Omega$ 上有原函数。

这两个推论对应于上一节定理 3.15 和定理 3.14，但去掉了其中的 $C^1$ 条件。下面的定理是去掉了 $C^1$ 条件的定理 3.11。

**定理 3.23 (区域边界的 Cauchy 定理)** @87

设 $\Omega$ 是有限条分段光滑曲线所围的区域，函数 $f$ 在 $\Omega$ 上全纯，则$$\int_{\partial\Omega}f(z)\,\mathrm{d}z=0.$$

**例 3.2 (同伦路径上的积分)** @87

由 Cauchy 定理可知，要计算 $\Omega$ 上全纯函数 $f$ 在曲线 $\gamma$ 上的积分，如果存在 $\Omega$ 内一条和 $\gamma$ 同伦的曲线 $\gamma_0$，而 $f$ 在 $\gamma_0$ 上的积分更容易计算，则 $f$ 在 $\gamma_0$ 的积分值就是在 $\gamma$ 上的积分值。这可以简化积分计算，或将难以计算的积分变得可以计算。

计算积分 $\displaystyle\int_\gamma z\mathrm{e}^z\,\mathrm{d}z$，其中 $\gamma$ 是连接 $-1$ 和 $1$ 的分段光滑曲线。

解：由于被积函数 $z\mathrm{e}^z$ 在 $\mathbb{C}$ 全纯，而 $\mathbb{C}$ 是单连通的，$\gamma$ 在 $\mathbb{C}$ 内同伦于线段 $[-1,1]$，因而由 Cauchy 定理 3.20 知$$\int_\gamma z\mathrm{e}^z\,\mathrm{d}z=\int_{[-1,1]}z\mathrm{e}^z\,\mathrm{d}z=\int_{-1}^{1}x\mathrm{e}^x\,\mathrm{d}x=(x-1)\mathrm{e}^x\Big|_{-1}^{1}=-\frac{2}{\mathrm{e}}.$$

**注 (例 3.2 的结果)** @87

原文最后一步写作 $-2/\mathrm{e}$；按 $(x-1)\mathrm{e}^x\big|_{-1}^{1}$ 计算，结果应为 $2/\mathrm{e}$。

**定义 (无穷曲线上的积分)** @88

设 $\gamma:[a,+\infty)\to\mathbb{C}$，$t\mapsto\gamma(t)$ 是复平面内延伸到 $\infty$ 的曲线，$f$ 是定义在 $\gamma$ 上的连续函数，则可定义 $f$ 在 $\gamma$ 上的复积分为$$\int_\gamma f(z)\,\mathrm{d}z=\int_a^{+\infty}f(\gamma(t))\gamma'(t)\,\mathrm{d}t,$$只要右端反常积分存在。类似定义曲线 $\gamma:(-\infty,+\infty)\to\mathbb{C}$ 上的复积分。

**例 3.3 (水平直线上的积分)** @88

对 $b>0$，记$$\int_{-\infty+\mathrm{i}b}^{+\infty+\mathrm{i}b}f(z)\,\mathrm{d}z$$表示函数 $f$ 在水平直线 $(-\infty+\mathrm{i}b,+\infty+\mathrm{i}b)$（方向向右）上的积分，计算复积分$$I=\int_{-\infty+\mathrm{i}b}^{+\infty+\mathrm{i}b}\mathrm{e}^{-z^2}\,\mathrm{d}z.$$

解：水平直线 $(-\infty+\mathrm{i}b,+\infty+\mathrm{i}b)$ 的参数表示为 $\gamma(t)=t+\mathrm{i}b,\ t\in(-\infty,+\infty)$，将其代入复积分 $I$ 得$$I=\int_{-\infty+\mathrm{i}b}^{+\infty+\mathrm{i}b}\mathrm{e}^{-z^2}\,\mathrm{d}z=\int_{-\infty}^{+\infty}\mathrm{e}^{-t^2+b^2}\mathrm{e}^{-2\mathrm{i}bt}\,\mathrm{d}t=\mathrm{e}^{b^2}\int_{-\infty}^{+\infty}\mathrm{e}^{-t^2}(\cos 2bt-\mathrm{i}\sin 2bt)\,\mathrm{d}t,$$上式右端实部和虚部反常积分都存在，故复积分 $I$ 存在。

取 $R>0$ 充分大，作矩形 $\Gamma_R=[-R,R]+[R,R+\mathrm{i}b]+[R+\mathrm{i}b,-R+\mathrm{i}b]+[-R+\mathrm{i}b,-R]$。由于 $f(z)=\mathrm{e}^{-z^2}$ 在 $\mathbb{C}$ 全纯，由 Cauchy 定理 3.23 得$$\int_{\Gamma_R}\mathrm{e}^{-z^2}\,\mathrm{d}z=\left(\int_{[-R,R]}+\int_{[R,R+\mathrm{i}b]}+\int_{[R+\mathrm{i}b,-R+\mathrm{i}b]}+\int_{[-R+\mathrm{i}b,-R]}\right)\mathrm{e}^{-z^2}\,\mathrm{d}z=0. \tag{3.19}$$

当 $R\to+\infty$ 时，$$\left|\int_{[R,R+\mathrm{i}b]}\mathrm{e}^{-z^2}\,\mathrm{d}z\right|=\left|\int_0^b\mathrm{e}^{-R^2+t^2}\mathrm{e}^{-2\mathrm{i}Rt}\,\mathrm{d}t\right|\le\mathrm{e}^{-R^2}\int_0^b\mathrm{e}^{t^2}\,\mathrm{d}t\to 0.$$同理，$$\left|\int_{[-R+\mathrm{i}b,-R]}\mathrm{e}^{-z^2}\,\mathrm{d}z\right|\le\mathrm{e}^{-R^2}\int_0^b\mathrm{e}^{t^2}\,\mathrm{d}t\to 0.$$而$$\int_{[R+\mathrm{i}b,-R+\mathrm{i}b]}\mathrm{e}^{-z^2}\,\mathrm{d}z\to-\int_{-\infty+\mathrm{i}b}^{+\infty+\mathrm{i}b}\mathrm{e}^{-z^2}\,\mathrm{d}z,\qquad \int_{[-R,R]}\mathrm{e}^{-z^2}\,\mathrm{d}z\to\int_{-\infty}^{+\infty}\mathrm{e}^{-x^2}\,\mathrm{d}x,$$故在 (3.19) 中令 $R\to+\infty$ 得$$\int_{-\infty+\mathrm{i}b}^{+\infty+\mathrm{i}b}\mathrm{e}^{-z^2}\,\mathrm{d}z=\int_{-\infty}^{+\infty}\mathrm{e}^{-x^2}\,\mathrm{d}x=\sqrt{\pi}.$$由此可知，反常定积分$$\int_{-\infty}^{+\infty}\mathrm{e}^{-t^2}\cos 2bt\,\mathrm{d}t=\sqrt{\pi}\,\mathrm{e}^{-b^2}.$$

#### 习题（p89）

**习题 1** @89

设 $\gamma$ 是 $\mathbb{C}$ 内连接 $\pi$ 到 $\pi\mathrm{i}$ 的分段光滑曲线，计算：

(a) $\displaystyle\int_\gamma z^4\,\mathrm{d}z$，$\qquad$ (b) $\displaystyle\int_\gamma\mathrm{e}^z\,\mathrm{d}z$，$\qquad$ (c) $\displaystyle\int_\gamma\cos z\,\mathrm{d}z$.

**习题 2** @89

设区域 $\Omega=D(z_0,r)$. 证明：若函数 $f$ 在 $\bar\Omega$ 上连续，在 $\Omega$ 上全纯，则

$$ \int_{\partial\Omega}f(z)\,\mathrm{d}z=0. $$

将此结论推广到 $\Omega$ 为分段光滑 Jordan 曲线所围的凸区域或者星形区域（见习题 1.6,6）（推广部分有问题，不好做）.

**习题 3** @89

设 $f(z)=a_nz^n+\cdots+a_0$ 是 $n$ 次多项式. 证明

$$ \int_{-1}^1|f(x)|^2\,\mathrm{d}x\le\frac{1}{2}\int_0^{2\pi}|f(\mathrm{e}^{\mathrm{i}\theta})|^2\,\mathrm{d}\theta=\pi\sum_{j=0}^{n}|a_j|^2. $$

由此证明 Hilbert 不等式

$$ \left|\sum_{j,k=0}^{n}\frac{a_j\bar a_k}{j+k+1}\right|\le\pi\sum_{j=0}^{n}|a_j|^2. $$

**习题 4** @89

通过函数 $\mathrm{e}^{-z^2/2}$ 在以 $\pm R,\ \pm R+\mathrm{i}t$ 为顶点的矩形上的积分，并令 $R\to+\infty$，证明：

$$ \frac{1}{\sqrt{2\pi}}\int_{-\infty}^{+\infty}\mathrm{e}^{-x^2/2}\mathrm{e}^{-\mathrm{i}tx}\,\mathrm{d}x=\mathrm{e}^{-t^2/2},\qquad t\in\mathbb{R}. $$

**习题 5** @89

设 $\gamma(t)=t+\mathrm{i}/(1+t^2)$，$t\in(-\infty,+\infty)$. $f$ 是 $\overline{\mathbb{H}}=\{z:\operatorname{Im}z\ge0\}$ 上有界全纯函数. 证明：如果 $\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x$ 存在，则 $\int_\gamma f(z)\,\mathrm{d}z$ 存在，且

$$ \int_\gamma f(z)\,\mathrm{d}z=\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x. $$

**习题 6** @89

试利用 Cauchy 积分定理证明代数基本定理.（提示：非常值多项式 $P(z)$ 可表示为 $P(z)=P(0)+zQ(z)$，两边除以 $zP(z)$，考虑在 $|z|=R$ 上的积分，并令 $R\to+\infty$.）

**习题 7** @89

设 $\Omega$ 是分段光滑 Jordan 曲线所围的有界区域，$f$ 是 $\bar\Omega$ 上全纯函数，证明

$$ \sup_{\zeta\in\partial\Omega}|\bar\zeta-f(\zeta)|\ge2\frac{A(\Omega)}{\ell(\partial\Omega)}, $$

其中 $A(\Omega)$ 表示 $\Omega$ 的面积，$\ell(\partial\Omega)$ 表示 $\partial\Omega$ 的长度.

### 3.4 Cauchy 积分公式（p90–97）

**定理 3.24 (Cauchy 积分公式)** @90

设 $\Omega$ 是由有限条分段光滑闭曲线所围的区域，函数 $f$ 在 $\overline{\Omega}$ 上全纯，则$$f(z)=\frac{1}{2\pi\mathrm{i}}\int_{\partial\Omega}\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}\zeta,\qquad z\in\Omega. \tag{3.20}$$

**注 (圆上的积分公式)** @90

特别地，如果函数 $f$ 在区域 $\Omega$ 上全纯，闭圆 $\overline{D(z_0,r)}\subset\Omega$，则有圆上的 Cauchy 积分公式$$f(z)=\frac{1}{2\pi\mathrm{i}}\int_{|\zeta-z_0|=r}\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}\zeta,\qquad z\in D(z_0,r). \tag{3.22}$$特别地，当 $z=z_0$ 时，若令 $\zeta=z_0+r\mathrm{e}^{\mathrm{i}\theta}$，有$$f(z_0)=\frac{1}{2\pi\mathrm{i}}\int_{|\zeta-z_0|=r}\frac{f(\zeta)}{\zeta-z_0}\,\mathrm{d}\zeta=\frac{1}{2\pi}\int_0^{2\pi}f(z_0+r\mathrm{e}^{\mathrm{i}\theta})\,\mathrm{d}\theta. \tag{3.23}$$上式表明全纯函数在圆心的值等于其在圆周上值的积分平均，上式称为全纯函数的**均值公式**。

**推论 3.25** @91

设函数 $f$ 在闭圆 $\overline{D(z_0,r)}$ 上连续，在圆 $D(z_0,r)$ 上全纯，则公式 (3.22) 成立。

**注 (条件的减弱)** @91

一般地，对分段光滑曲线所围区域 $\Omega$，Cauchy 积分公式成立的条件“$f$ 在 $\overline{\Omega}$ 上全纯”也可减弱为“$f$ 在 $\overline{\Omega}$ 上连续，在 $\Omega$ 上全纯”。将在后面给出证明。

**引理 3.26 (积分与极限交换)** @91

设 $\gamma$ 是分段光滑曲线，$\{f_t\}$，$t\in(a,b)$，是 $\gamma$ 上一族连续函数，且当 $t\to b$ 时 $\{f_t\}$ 一致收敛于函数 $f$，则$$\lim_{t\to b}\int_\gamma f_t(z)\,\mathrm{d}z=\int_\gamma f(z)\,\mathrm{d}z. \tag{3.24}$$

**引理 3.27 (Cauchy 型积分)** @91

设 $\gamma$ 是分段光滑曲线，$\varphi$ 是 $\gamma$ 上连续函数，则对正整数 $n$，$$f(z)=\int_\gamma\frac{\varphi(\zeta)}{(\zeta-z)^n}\,\mathrm{d}\zeta \tag{3.25}$$是 $\mathbb{C}\setminus\gamma$ 上的全纯函数，且$$f'(z)=n\int_\gamma\frac{\varphi(\zeta)}{(\zeta-z)^{n+1}}\,\mathrm{d}\zeta. \tag{3.26}$$

**推论 3.28** @92

Cauchy 型积分 (3.25) 所定义的函数 $f$ 在 $\mathbb{C}\setminus\gamma$ 上具有任意阶导数，且任意阶导函数都是 $\mathbb{C}\setminus\gamma$ 上全纯函数。

**定理 3.29 (导数的 Cauchy 积分公式)** @92

设 $\Omega$ 是由有限条分段光滑闭曲线所围的区域，函数 $f$ 在 $\overline{\Omega}$ 上全纯，则 $f$ 在 $\Omega$ 内有任意阶导数，且$$f^{(n)}(z)=\frac{n!}{2\pi\mathrm{i}}\int_{\partial\Omega}\frac{f(\zeta)}{(\zeta-z)^{n+1}}\,\mathrm{d}\zeta,\qquad z\in\Omega. \tag{3.27}$$

**推论 3.30** @92

设函数 $f$ 在区域 $\Omega$ 上全纯，则 $f$ 在 $\Omega$ 上具有任意阶导数，且其任意阶导函数都在 $\Omega$ 上全纯。

**注 (圆上的高阶公式)** @93

类似于推论 3.25，当函数 $f$ 在闭圆 $\overline{D(z_0,r)}$ 上连续，在圆 $D(z_0,r)$ 上全纯时，$$f^{(n)}(z)=\frac{n!}{2\pi\mathrm{i}}\int_{|\zeta-z_0|=r}\frac{f(\zeta)}{(\zeta-z)^{n+1}}\,\mathrm{d}\zeta,\qquad z\in D(z_0,r). \tag{3.28}$$

**例 3.4 (两个积分)** @93

计算下列积分：

1. $$\int_{|z|=2}\frac{z^2}{z-1}\,\mathrm{d}z=2\pi\mathrm{i}\left.z^2\right|_{z=1}=2\pi\mathrm{i}.$$2. $$\int_{|z|=2\pi}\frac{z^2\sin z}{(z-\pi)^3}\,\mathrm{d}z=\frac{2\pi\mathrm{i}}{2!}\left.(z^2\sin z)''\right|_{z=\pi}=\pi\mathrm{i}\cdot4\pi\cos\pi=-4\pi^2\mathrm{i}.$$

**例 3.5 (有理分解)** @93

计算积分$$\frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\frac{\mathrm{e}^z}{(z-1)z^2}\,\mathrm{d}z.$$

解：利用有理分解$$\frac{1}{(z-1)z^2}=\frac{1}{z-1}-\frac{z+1}{z^2},$$得$$\frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\frac{\mathrm{e}^z}{(z-1)z^2}\,\mathrm{d}z=\frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\frac{\mathrm{e}^z}{z-1}\,\mathrm{d}z-\frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\frac{\mathrm{e}^z(z+1)}{z^2}\,\mathrm{d}z.$$由 Cauchy 积分公式，$$\frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\frac{\mathrm{e}^z}{z-1}\,\mathrm{d}z=\mathrm{e},\qquad \frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\frac{\mathrm{e}^z(z+1)}{z^2}\,\mathrm{d}z=\left.\frac{\mathrm{d}\,\mathrm{e}^z(z+1)}{\mathrm{d}z}\right|_{z=0}=2.$$因此，$$\frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\frac{\mathrm{e}^z}{(z-1)z^2}\,\mathrm{d}z=\mathrm{e}-2.$$

**定理 3.31 (Cauchy 不等式)** @93

设函数 $f$ 在闭圆 $\overline{D(z_0,R)}$ 上连续，在 $D(z_0,R)$ 上全纯，如果对任意 $z\in\overline{D(z_0,R)}$，都有 $|f(z)|\leq M$，则$$\left|f^{(n)}(z_0)\right|\leq\frac{n!M}{R^n}. \tag{3.29}$$特别地$$\left|f'(z_0)\right|\leq\frac{M}{R}. \tag{3.30}$$

**定理 3.32 (Liouville 定理)** @94

设 $f$ 是整个复平面 $\mathbb{C}$ 上的全纯函数，如果 $f$ 在 $\mathbb{C}$ 上有界，则 $f$ 是常值函数。

**注 (整函数)** @94

整个复平面 $\mathbb{C}$ 上全纯的函数称为**整函数**。Liouville 定理即是说：有界整函数必为常数。

**注 (Picard 小定理)** @94

有一个比 Liouville 定理更为深刻的定理。**Picard 小定理**：若整函数 $f$ 不取两个不同的复数值，即存在 $w_1,w_2\in\mathbb{C}$，$w_1\neq w_2$，使得对任意 $z\in\mathbb{C}$，$f(z)\neq w_1,w_2$，则 $f$ 是常值函数。

这个定理的证明超出了本书知识范围，此处不给出证明。

**注 (代数基本定理)** @94

利用 Liouville 定理，可以给出代数基本定理的一个证明：设 $p(z)=a_nz^n+a_{n-1}z^{n-1}+\cdots+a_1z+a_0$（$a_n\neq0$）是 $n\geq1$ 次多项式，则 $p(z)$ 必有零点；否则 $1/p(z)$ 为整函数，而当 $|z|$ 充分大时 $|p(z)|\to+\infty$，故 $1/p(z)$ 在 $\mathbb{C}$ 上有界，由 Liouville 定理 $1/p(z)$ 为常值函数，与 $n\geq1$ 矛盾。

**定理 3.33 (Morera 定理)** @95

设函数 $f$ 在区域 $\Omega$ 上连续，且对任意包含在 $\Omega$ 内的闭三角形 $\Delta$，积分$$\int_{\partial\Delta}f(z)\,\mathrm{d}z=0,$$那么，$f$ 是 $\Omega$ 上全纯函数。

Morera 定理中的任意闭三角形 $\Delta$ 可以修改为任意边平行于坐标轴的闭矩形 $R$，条件 $\int_{\partial R}f(z)\,\mathrm{d}z=0$ 也能推出函数 $f$ 在 $\Omega$ 上全纯。

**定理 3.34 (Weierstrass 定理)** @95

设 $(f_n)$ 是区域 $\Omega$ 上全纯函数序列。当 $n\to+\infty$ 时，$(f_n)$ 在 $\Omega$ 上内闭一致收敛于极限函数 $f$，则函数 $f$ 在 $\Omega$ 上全纯。进一步，对任意自然数 $k\geq1$，$k$ 阶导函数序列 $(f_n^{(k)})$ 在 $\Omega$ 上内闭一致收敛于 $f^{(k)}$。

**定理 3.35 (可去奇性定理)** @96

设 $\Omega$ 为区域，$z_0\in\Omega$。如果函数 $f$ 在 $\Omega$ 上连续，在 $\Omega\setminus\{z_0\}$ 上全纯，那么 $f$ 在整个 $\Omega$ 上全纯。

**定理 3.36 (直线上的可去奇性)** @97

设 $\Omega$ 是区域，$\ell$ 是直线，$\ell\cap\Omega\neq\varnothing$。如果 $f$ 在 $\Omega$ 上连续，在 $\Omega\setminus\ell$ 上全纯，那么 $f$ 在整个 $\Omega$ 上全纯。

#### 习题（p97）

**习题 1** @97

利用 Cauchy 积分公式计算下列积分：

(1) $\displaystyle\int_{|z|=1}\frac{\sin z}{z^2}\,\mathrm{d}z$，$\qquad$ (2) $\displaystyle\int_{|z|=2}\frac{\mathrm{e}^z}{z^2+1}\,\mathrm{d}z$，

(3) $\displaystyle\int_{|z-\mathrm{i}-1|=5/4}\frac{\log z}{(z-1)^2}\,\mathrm{d}z$，$\qquad$ (4) $\displaystyle\int_{|z|=1}\frac{1}{z^2(z^2-4)}\mathrm{e}^z\,\mathrm{d}z$.

**习题 2** @97

通过计算积分 $\displaystyle\int_{|z|=1}\left(z+\frac{1}{z}\right)^{2n}\frac{\mathrm{d}z}{z}$，证明：

$$ \int_0^{2\pi}\cos^{2n}\theta\,\mathrm{d}\theta=2\pi\frac{(2n-1)!!}{(2n)!!},\qquad n=1,2,\dots. $$

**习题 3** @97

设 $\Omega$ 是由分段光滑 Jordan 曲线 $\Gamma$ 所围的区域，$\Omega^*=\mathbb{C}\setminus\bar\Omega$. 设 $f$ 在 $\bar\Omega^*$ 上连续可微，在 $\Omega^*$ 上全纯，且当 $z\to\infty$ 时，$f(z)\to A$. 证明

$$ \frac{1}{2\pi\mathrm{i}}\int_\Gamma\frac{f(\zeta)}{\zeta-z}\,\mathrm{d}z= \begin{cases} A, & z\in\Omega;\\ -f(z)+A, & z\in\Omega^*. \end{cases} $$

**习题 4** @97

（反函数定理）

**习题 5** @97

证明：(1) 实部大于 $0$ 的整函数是常值函数；

(2) 不取非负实数的整函数是常值函数.

**习题 6** @97

设 $f$ 是整函数，存在常数 $C>0$ 使得当 $|z|$ 充分大时，$|f(z)|\le C|z|^k$. 证明：$f$ 是一个次数不超过 $k$ 的多项式.

**习题 7** @97

求所有满足 $|f'(z)|<|f(z)|$ 的整函数.

**习题 8** @97

设 $A$ 是一个 $n\times n$ 矩阵，$f(z)=\det|zI-A|$ 是矩阵 $A$ 的特征多项式，利用 Cauchy 积分公式证明 $f(A)=0$（Cayley-Hamilton 定理）.

**习题 9** @97

设 $\Omega$ 是区域，$f(t,z)$ 是 $[a,b]\times\Omega$ 上二元连续函数，且对给定的 $t\in[a,b]$，$f(t,z)$ 是关于 $z$ 的全纯函数. 证明：

$$ F(z)=\int_a^b f(t,z)\,\mathrm{d}t,\qquad z\in\Omega $$

是 $\Omega$ 上全纯函数.

### 3.5 Cauchy 定理的一般形式（p98–105）

本节首先考虑辐角在曲线上的连续变化。

**引理 3.37 (局部辐角函数)** @98

对任意给定的 $z_0\in\mathbb{C}\setminus\{0\}$ 以及 $0<r<|z_0|$。给定 $\arg z_0=\theta_0$，则在 $D(z_0,r)$ 上存在 $C^1$ 辐角函数 $\arg z$，使得 $\arg z_0=\theta_0$。

**定理 3.38 (连续辐角函数)** @98

设 $\gamma:[a,b]\to\mathbb{C}$ 是复平面上曲线，$c\notin\gamma$。则对每个给定的 $t\in[a,b]$ 可取一个辐角值 $\arg(\gamma(t)-c)$ 使得 $\theta(t)=\arg(\gamma(t)-c)$ 是 $[a,b]$ 上连续函数。称其为 $\gamma$ 上关于 $c$ 的**连续辐角函数**。如果 $\tilde{\theta}(t)$ 是 $\gamma$ 上关于 $c$ 的另一连续辐角函数，则存在 $k\in\mathbb{Z}$ 使得 $\tilde{\theta}(t)-\theta(t)=2k\pi$，$t\in[a,b]$。

又若 $\gamma$ 是光滑曲线，上述 $\gamma$ 上的连续辐角函数 $\theta(t)=\arg(\gamma(t)-c)$ 是 $C^1$ 函数。

**注 (辐角连续改变量)** @99

如果取定 $\arg(\gamma(a)-c)=\theta_0$，那么满足此条件且在 $\gamma$ 上连续的辐角函数 $\arg(\gamma(t)-c)$ 是唯一的。如果取定了一个 $\gamma$ 上的连续辐角函数 $\arg(\gamma(t)-c)$，那么 $\gamma$ 上任一关于 $c$ 的连续辐角函数可以表示为$$\arg(\gamma(t)-c)+2k\pi,\qquad k\in\mathbb{Z}.$$因此，当参数 $t$ 从 $a$ 连续变化到 $b$ 时，$\arg(\gamma(t)-c)$ 的连续改变量$$\Delta_\gamma\arg(z-c)=\arg(\gamma(b)-c)-\arg(\gamma(a)-c)$$和 $\gamma$ 上关于 $c$ 的连续辐角函数的选取无关，是仅和曲线 $\gamma$ 以及 $c$ 有关的量，称为 $\gamma$ 关于 $c$ 的**辐角连续改变量**。

**定义 (曲线的绕数)** @99

如果 $\gamma:[a,b]\to\mathbb{C}$ 是一条闭曲线，$\gamma(b)=\gamma(a)$。于是 $\arg(\gamma(b)-c)-\arg(\gamma(a)-c)=2k\pi$，这里 $k$ 是某个整数。因此$$n(\gamma,c)=\frac{1}{2\pi}\Delta_\gamma\arg(z-c)\tag{3.32}$$是整数，称为曲线 $\gamma$ 关于 $c\notin\gamma$ 的**绕数**。其直观含义是闭曲线 $\gamma$ 围绕点 $c\notin\gamma$ 的圈数（逆时针方向为正）。显然有 $n(\gamma,c)=n(\gamma-c,0)$，这里 $\gamma-c$ 是参数表示为 $\gamma(t)-c$ 的曲线。

**定理 3.39 (绕数的积分表示)** @99

设 $\gamma$ 是复平面中分段光滑闭曲线，$c\notin\gamma$，则 $\gamma$ 关于 $c$ 的绕数由如下积分表示$$n(\gamma,c)=\frac{1}{2\pi\mathrm{i}}\int_\gamma\frac{1}{z-c}\mathrm{d}z.\tag{3.33}$$

**注 (绕数的基本性质)** @100

利用积分性质，绕数有如下性质：

(1) 设 $\gamma$ 是分段光滑闭曲线，如果 $c\notin\gamma$，则 $n(\gamma^-,c)=-n(\gamma,c)$；

(2) 设 $\gamma_1,\gamma_2$ 都是分段光滑闭曲线，如果 $c\notin\gamma_1+\gamma_2$，则 $n(\gamma_1+\gamma_2,c)=n(\gamma_1,c)+n(\gamma_2,c)$。

**推论 3.40 (同伦曲线的绕数)** @100

如果 $\mathbb{C}\setminus\{c\}$ 内的两条分段光滑闭曲线 $\gamma_0,\gamma_1$ 同伦，则绕数 $n(\gamma_0,c)=n(\gamma_1,c)$。

**引理 3.41 (整值连续函数)** @100

连续函数在连通集上只取整数值，则这个连续函数为常值函数。

**定理 3.42 (绕数的常值性)** @101

设 $\gamma$ 是闭曲线，则绕数 $n(\gamma,c)$ 作为 $c$ 的函数在 $\mathbb{C}\setminus\gamma$ 的每个连通分支上为常数。特别地，在 $\mathbb{C}\setminus\gamma$ 的无界分支上等于 $0$。

**例 3.6 (Jordan 曲线的绕数)** @101

设 $\gamma$ 是一条分段光滑 Jordan 曲线，则对 $\gamma$ 内部区域中的点 $c$，$n(\gamma,c)=\pm1$；对 $\gamma$ 外部区域中的点 $c$，$n(\gamma,c)=0$。

**注 (闭链及其积分)** @101

设 $\gamma_1,\gamma_2,\cdots,\gamma_n$ 是有限条分段光滑闭曲线，$k_1,k_2,\cdots,k_n\in\mathbb{Z}$。称形式和$$\Gamma=\sum_{j=1}^{n}k_j\gamma_j=k_1\gamma_1+k_2\gamma_2+\cdots+k_n\gamma_n$$为一条**闭链**。为方便，也用 $\Gamma$ 表示集合 $\bigcup_{j=1}^{n}\gamma_j$。例如，如果 $\Omega$ 是由有限条分段光滑曲线所围区域，则 $\partial\Omega$ 是一条闭链。

对两条闭链 $\Gamma=\sum_{j=1}^{n}k_j\gamma_j$ 和 $\Lambda=\sum_{j=1}^{m}l_j\lambda_j$，定义它们的和为$$\Gamma+\Lambda=\sum_{j=1}^{n}k_j\gamma_j+\sum_{j=1}^{m}l_j\lambda_j.$$显然，闭链的和也是闭链。定义闭链 $\Gamma$ 上连续函数 $h$ 的积分$$\int_\Gamma h(z)\mathrm{d}z=\sum_{j=1}^{n}k_j\int_{\gamma_j}h(z)\mathrm{d}z.$$由此，可以定义闭链 $\Gamma$ 关于 $c\notin\Gamma$ 的绕数$$n(\Gamma,c)=\sum_{j=1}^{n}k_jn(\gamma_j,c)=\frac{1}{2\pi\mathrm{i}}\int_\Gamma\frac{1}{z-c}\mathrm{d}z.$$显然，引理 3.41 和定理 3.42 对闭链也成立。设 $\Omega$ 是有分段光滑曲线所围的区域，则 $\partial\Omega$ 是闭链。类似于例 3.6，可以验证，如果 $c\in\Omega$，则 $n(\partial\Omega,c)=1$；如果 $c\notin\overline{\Omega}$，则 $n(\partial\Omega,c)=0$。

**定理 3.43 (Cauchy 定理的一般形式)** @102

设 $f$ 是区域 $\Omega$ 上全纯函数，$\Gamma$ 是 $\Omega$ 中闭链。如果对任意 $c\notin\Omega$ 都有 $n(\Gamma,c)=0$，则$$\int_\Gamma f(z)\mathrm{d}z=0,\tag{3.35}$$以及$$\frac{1}{2\pi\mathrm{i}}\int_\Gamma\frac{f(\zeta)}{\zeta-z}\mathrm{d}\zeta=n(\Gamma,z)f(z),\qquad z\in\Omega\setminus\Gamma.\tag{3.36}$$

**注 (辅助二元函数)** @102

对 $\Omega$ 上全纯函数 $f$，定义 $\Omega\times\Omega$ 上的二元复变函数$$g(w,z)=\begin{cases}\dfrac{f(w)-f(z)}{w-z}, & w\neq z,\\[2mm] f'(z), & w=z.\end{cases}\tag{3.37}$$

**引理 3.44 (辅助函数的连续性)** @102

由 (3.37) 给出的函数 $g(w,z)$ 是 $\Omega\times\Omega$ 上连续函数，且对固定 $w\in\Omega$，$g(w,z)$ 是关于 $z\in\Omega$ 的全纯函数。

**注 (与其他 Cauchy 定理的关系)** @104

上述定理是非常一般的 Cauchy 定理。例如，对于由有限条分段光滑曲线所围的区域 $\Omega$，$\partial\Omega$ 作为区域 $\Omega'\supset\overline{\Omega}$ 中的闭链满足定理 3.43 条件，故关于边界的 Cauchy 定理和 Cauchy 积分公式（定理 3.23，定理 3.24）都是定理 3.43 的特殊情形。如果区域 $\Omega$ 内两条闭曲线 $\gamma_0,\gamma_1$ 同伦，则对任意 $c\notin\Omega$，$n(\gamma_0,c)=n(\gamma_1,c)$，从而闭链 $\gamma_1+\gamma_0^{-1}$ 满足定理 3.43 条件，故同伦形式的 Cauchy 定理 3.20 也是定理 3.43 的特殊情形。

**注 (同调与零调)** @105

设 $\Gamma_1,\Gamma_2$ 是区域 $\Omega$ 中的两条闭链，如果对任意 $c\notin\Omega$，都有 $n(\Gamma_1,c)=n(\Gamma_2,c)$，则称闭链 $\Gamma_1,\Gamma_2$ 在 $\Omega$ 内**同调**，记为 $\Gamma_1\approx\Gamma_2$。如果对任意 $c\notin\Omega$，$\Omega$ 中闭链 $\Gamma$ 满足 $n(\Gamma,c)=0$，则称闭链 $\Gamma$ 在 $\Omega$ 中**零调**。

**定理 3.43′ (零调形式的 Cauchy 定理)** @105

如果区域 $\Omega$ 中闭链 $\Gamma$ 零调，则对 $\Omega$ 上全纯函数 $f$，式 (3.35) 和 (3.36) 成立。

**定理 3.45 (同调闭链的积分)** @105

若区域 $\Omega$ 中闭链 $\Gamma_1,\Gamma_2$ 同调，则对 $\Omega$ 上任意全纯函数 $f$，$$\int_{\Gamma_1}f(z)\mathrm{d}z=\int_{\Gamma_2}f(z)\mathrm{d}z.$$

#### 习题（p105–106）

**习题 1** @105

求下列闭曲线 $\gamma$ 关于 $z_0\notin\gamma$ 的绕数 $n(\gamma,z_0)$.

(1) $\gamma(t)=\mathrm{e}^{\mathrm{i}t}\sin(2t)$，$0\le t\le2\pi$；$\qquad$ (2) $\gamma(t)=\mathrm{e}^{-2\mathrm{i}t}\cos t$，$0\le t\le2\pi$.

**习题 2** @105

设 $\Gamma$ 是一条闭链，$n\in\mathbb{Z}$. 证明：对任意 $z_0\notin\gamma$，

$$ \frac{1}{2\pi\mathrm{i}}\int_\Gamma\frac{1}{(z-z_0)^n}\,\mathrm{d}z= \begin{cases} 0, & n\ne1,\\ n(\Gamma,z_0), & n=1. \end{cases} $$

**习题 3** @105

设 $\Omega$ 是由有限条分段光滑简单曲线所围的区域，证明：对任意 $c\in\Omega$，$n(\partial\Omega,c)=1$；对任意 $c\notin\bar\Omega$，$n(\partial\Omega,c)=0$.

**习题 4** @106

设 $\gamma:[a,b]\to\mathbb{C}$ 是一条分段光滑闭曲线，对 $t_0\in(a,b)$，取 $0<\delta<\min\{|t_0-a|,|b-t_0|\}$ 使得 $(t_0-\delta,t_0+\delta)\subset(a,b)$. 又设 $\gamma_0$ 是 $\gamma$ 在 $(t_0-\delta,t_0+\delta)$ 上的限制，且 $\gamma_0$ 是单射. 如果圆 $D(\gamma(t_0),r)$ 满足 $D(\gamma(t_0),r)\cap(\gamma\setminus\gamma_0)=\varnothing$ 且 $\gamma_0$ 将 $D(\gamma(t_0),r)$ 划分成二个连通分支 $D_1,D_2$. 证明，对 $c_1\in D_1$，$c_2\in D_2$，$|n(\gamma,c_1)-n(\gamma,c_2)|=1$.

**习题 5** @106

证明分段光滑简单闭曲线的 Jordan 曲线定理.

**习题 6** @106

证明：

(1) 如果区域 $\Omega$ 中闭曲线 $\gamma_0,\gamma_1$ 在 $\Omega$ 中同伦，则 $\gamma_0,\gamma_1$ 在 $\Omega$ 中同调.

(2) 如果区域 $\Omega$ 中闭曲线 $\gamma$ 在 $\Omega$ 中零伦，则 $\gamma$ 在 $\Omega$ 中零调.

举例说明上述两者反过来不成立.

**习题 7** @106

设 $z_1,z_2,\dots,z_n$ 是单连通区域 $\Omega$ 中 $n$ 个互不相同的点，函数 $f$ 在 $\Omega\setminus\{z_1,z_2,\dots,z_n\}$ 上全纯. 证明：对 $\Omega\setminus\{z_1,z_2,\dots,z_n\}$ 中任一闭链 $\Gamma$ 均有 $\int_\Gamma f(z)\,\mathrm{d}z=0$ 的充要条件是当 $\varepsilon>0$ 充分小时，

$$ \int_{|z-z_j|=\varepsilon}f(z)\,\mathrm{d}z=0,\qquad j=1,2,\dots,n. $$

**习题 8** @106

（积分周期）

### 3.6 复积分和多值函数（p106–114）

**注 (对数函数的积分表示)** @106

在 §2.3 中，已知对数函数 $\log z=\ln|z|+\mathrm{i}\arg z$，$z\in\mathbb{C}^*=\mathbb{C}\setminus\{0\}$ 是多值函数，其多值性来源于辐角的多值性。另一方面，如上一节绕数的积分表示，给定 $z_0\in\mathbb{C}^*$ 以及给定 $\arg z_0=\theta_0$，对任意 $z\in\mathbb{C}^*$ 以及连接 $z_0,z$ 的分段光滑曲线 $\gamma:[a,b]\to\mathbb{C}^*$，$\gamma(a)=z_0$，$\gamma(b)=z$，记 $\gamma$ 的参数表示为 $\gamma(t)=r(t)\mathrm{e}^{\mathrm{i}\theta(t)}$，其中 $r(t)=|\gamma(t)|\neq0$，$\theta(t)=\arg\gamma(t)$ 是 $\gamma$ 上连续辐角函数，满足 $\theta(a)=\theta_0$。那么$$ \begin{aligned} \int_\gamma\frac{1}{\zeta}\mathrm{d}\zeta &=\int_a^b\frac{1}{r(t)\mathrm{e}^{\mathrm{i}\theta(t)}}\bigl(r'(t)+\mathrm{i}r(t)\theta'(t)\bigr)\mathrm{e}^{\mathrm{i}\theta(t)}\mathrm{d}t\\ &=\int_a^b\frac{r'(t)}{r(t)}\mathrm{d}t+\mathrm{i}\int_a^b\theta'(t)\mathrm{d}t\\ &=\ln r(b)-\ln r(a)+\mathrm{i}\bigl(\theta(b)-\theta(a)\bigr)\\ &=\ln|z|+\mathrm{i}\arg z-\ln|z_0|+\mathrm{i}\theta_0, \end{aligned} $$这里 $\arg z=\theta(b)$ 是一个确定的辐角，因此也确定了对数 $\log z=\ln|z|+\mathrm{i}\arg z$ 的一个确定的值。记 $\log z_0=\ln|z_0|+\mathrm{i}\theta_0$，上式表明$$\log z=\int_\gamma\frac{1}{\zeta}\mathrm{d}\zeta+\log z_0.\tag{3.38}$$上式称为对数函数的积分表示。由于 (3.38) 中积分值依赖于积分路径 $\gamma$，不同的积分路径可能得到不同的积分值，从而 $\log z$ 的取值不同。因此，得到了对数函数多值性的另一解释：其积分表示依赖于积分路径。

**注 (原函数与积分表示)** @107

一般地，如果 $f$ 是区域 $\Omega$ 上全纯函数，取定 $z_0\in\Omega$，定义$$F(z)=\int_\gamma f(\zeta)\mathrm{d}\zeta+C,\qquad z\in\Omega,\tag{3.39}$$其中，$\gamma$ 为 $\Omega$ 内连接 $z_0$ 和 $z$ 的分段光滑曲线，$C$ 是一常数。那么，如果上述积分依赖于积分路径 $\gamma$，则函数 $F$ 定义了 $\Omega$ 上的一个多值函数；如果上述积分对任意 $z\in\Omega$ 都不依赖于积分路径 $\gamma$，则 $F$ 是一个单值的全纯函数，它是 $f$ 在 $\Omega$ 上的一个原函数，此时，$F$ 可表示为$$F(z)=\int_{z_0}^z f(\zeta)\mathrm{d}\zeta+C,\qquad z\in\Omega.$$

按 Cauchy 定理（定理 3.20）或其推论 3.22，单连通区域上全纯函数的积分和积分路径无关。因此，单连通区域上由 (3.39) 定义的函数是单值全纯函数。

特别地，由于 $1/z$ 在不含原点的区域上全纯，故在不含原点的单连通区域上，由 (3.38) 定义的对数函数是单值全纯函数，即

**命题 3.46 (对数函数的单值域)** @107

不含原点的单连通区域 $\Omega$ 是对数函数 $\log z$ 的单值域，$\log z$ 在 $\Omega$ 上可以取到单值支$$\log z=\int_{z_0}^z\frac{1}{\zeta}\mathrm{d}\zeta+\log z_0,\qquad(\arg z_0=\theta_0),$$其中 $z_0\in\Omega$ 是给定的一点，积分路径为 $\Omega$ 内连接 $z_0,z$ 的任一曲线，$\log z_0=\ln|z_0|+\mathrm{i}\theta_0$，不同的 $\theta_0$ 给出不同的单值支。

**注 (对数复合的积分表示)** @107

一般地，设 $f$ 是区域 $\Omega$ 上的全纯函数，满足对任意 $z\in\Omega$，$f(z)\neq0$。取定 $z_0\in\Omega$，对任意 $z\in\Omega$，设 $\gamma$ 是 $\Omega$ 内连接 $z_0,z$ 的曲线。令 $w=f(\zeta)$，则 $\Gamma=f(\gamma)$ 是 $w$ 平面上连接 $f(z_0),f(z)$ 的曲线，且有$$\int_\gamma\frac{f'(\zeta)}{f(\zeta)}\mathrm{d}\zeta=\int_\Gamma\frac{1}{w}\mathrm{d}w=\log f(z)-\log f(z_0).$$取定 $\log f(z_0)=\log|f(z_0)|+\mathrm{i}\theta_0$，其中 $\theta_0=\arg f(z_0)$ 给定，则有$$\log f(z)=\int_\gamma\frac{f'(\zeta)}{f(\zeta)}\mathrm{d}\zeta+\log f(z_0),\tag{3.40}$$这是多值函数 $\log f(z)$ 的积分表示。由于 $f'(z)/f(z)$ 在 $\Omega$ 上全纯，只要 $\Omega$ 是单连通区域，上述积分与积分路径无关，故同样有

**定理 3.47** @108

如果 $f$ 是单连通区域 $\Omega$ 上全纯函数，且对任意 $z\in\Omega$，$f(z)\neq0$，则 $\Omega$ 是 $\log f(z)$ 的单值域，$\log f(z)$ 在 $\Omega$ 上可以取到单值支$$\log f(z)=\int_{z_0}^z\frac{f'(\zeta)}{f(\zeta)}\mathrm{d}\zeta+\log f(z_0),\qquad(\arg f(z_0)=\theta_0),\tag{3.41}$$其中 $z_0\in\Omega$ 是取定的一点，$\arg f(z_0)=\theta_0$ 是取定的一个辐角，$\log f(z_0)=\ln|f(z_0)|+\mathrm{i}\theta_0$，积分路径为 $\Omega$ 内连接 $z_0,z$ 的任一曲线。

由定理可知，对任意 $c\in\mathbb{C}$，$\log(z-c)$ 在不含 $c$ 的单连通区域 $\Omega$ 上可以取到单值支，如 $\Omega=\mathbb{C}\setminus[c,+\infty\mathrm{e}^{\mathrm{i}\alpha}]$。

**定理 3.47′ (另一种陈述)** @108

设 $f$ 是单连通区域 $\Omega$ 上全纯函数，且对任意 $z\in\Omega$，$f(z)\neq0$。若给定 $z_0\in\Omega$ 以及 $\arg f(z_0)=\theta_0$，则存在 $\Omega$ 上唯一的全纯函数 $g$ 使得$$\mathrm{e}^{g(z)}=f(z),\qquad z\in\Omega,\tag{3.42}$$且 $g(z_0)=\log f(z_0)=\log|f(z_0)|+\mathrm{i}\theta_0$。$g(z)$ 即为 $\log f(z)$ 在 $\Omega$ 上的单值支。

**例 3.7 (对数商的多值性)** @108

讨论多值函数 $f(z)=\log\dfrac{z-1}{z+1}$ 的单值域和单值支。

解：由于函数 $\dfrac{z-1}{z+1}$ 在 $\mathbb{C}\setminus\{-1\}$ 上全纯，且有一个零点 $1$，故 $\mathbb{C}$ 中任何不含 $1,-1$ 的单连通区域 $\Omega$ 都是 $f(z)=\log\dfrac{z-1}{z+1}$ 的单值域，$f$ 在 $\Omega$ 上可以取到单值支。例如 $\Omega=\mathbb{C}\setminus\bigl((-\infty,-1]\cup[1,+\infty)\bigr)$ 是 $f$ 的一个单值域。因$$\left(\frac{z-1}{z+1}\right)'\Big/\left(\frac{z-1}{z+1}\right)=\frac{2}{z^2-1}=\frac{1}{z-1}-\frac{1}{z+1},\tag{3.43}$$取定 $z_0\in\Omega$ 以及 $w_0=\log\dfrac{z_0-1}{z_0+1}$ 为确定的一个对数值，则由 (3.41)，$f$ 在 $\Omega$ 上的一个单值支的积分表示为$$f(z)=\int_{z_0}^z\left(\frac{1}{\zeta-1}-\frac{1}{\zeta+1}\right)\mathrm{d}\zeta+w_0,\qquad z\in\Omega.$$

例如，对 $\Omega=\mathbb{C}\setminus\bigl((-\infty,-1]\cup[1,+\infty)\bigr)$，取定 $\mathrm{i}\in\Omega$，并取定 $f(\mathrm{i})=\log\dfrac{\mathrm{i}-1}{\mathrm{i}+1}=\log\mathrm{i}=\dfrac{\pi\mathrm{i}}{2}$，则得到 $f$ 在 $\Omega$ 上的一个单值支$$f(z)=\log\frac{z-1}{z+1},\qquad f(\mathrm{i})=\frac{\pi\mathrm{i}}{2},\qquad z\in\Omega.$$其积分表示为$$f(z)=\int_{\mathrm{i}}^z\left(\frac{1}{\zeta-1}-\frac{1}{\zeta+1}\right)\mathrm{d}\zeta+\frac{\pi\mathrm{i}}{2},\qquad z\in\Omega.$$

但是，按推论 3.13，只要在 (3.39) 或 (3.40) 中积分在某个区域内任意闭曲线上积分等于 $0$，(3.39) 或 (3.40) 就确定了一个单值全纯函数 $F(z)$ 或 $\log f(z)$，即可取到该区域上的一个单值支。

**例 3.8 (单值支的确定)** @109

证明 $\log\dfrac{z-1}{z+1}$ 在 $\mathbb{C}\setminus[-1,1]$ 上可以取到单值支，并确定其一个单值支。

由 (3.43) 及 (3.40)，给定 $z_0\in\mathbb{C}\setminus[-1,1]$，并记 $w_0=\log\dfrac{z_0-1}{z_0+1}$ 是给定的一个对数值，则$$\log\frac{z-1}{z+1}=\int_\gamma\left(\frac{1}{\zeta-1}-\frac{1}{\zeta+1}\right)\mathrm{d}\zeta+w_0,\tag{3.44}$$其中 $\gamma$ 是 $\mathbb{C}\setminus[-1,1]$ 中连接 $z_0,z$ 的曲线。若上式右端积分与积分路径无关，则上式就确定了 $\log\dfrac{z-1}{z+1}$ 在 $\mathbb{C}\setminus[-1,1]$ 上的一个单值支。为此，只要证明对 $\gamma$ 是 $\mathbb{C}\setminus[-1,1]$ 内任一闭曲线，积分$$\int_\gamma\left(\frac{1}{z-1}-\frac{1}{z+1}\right)\mathrm{d}z=0.$$但由绕数的积分表示$$\frac{1}{2\pi\mathrm{i}}\int_\gamma\left(\frac{1}{z-1}-\frac{1}{z+1}\right)\mathrm{d}z=n(\gamma,1)-n(\gamma,-1),$$而 $1,-1\in[-1,1]$ 在 $\mathbb{C}\setminus\gamma$ 的同一个连通分支内，$n(\gamma,1)=n(\gamma,-1)$，故上述积分必定为 $0$。因此，(3.44) 即为一个确定的单值支。

还可以从另一角度说明 $\log\dfrac{z-1}{z+1}$ 可在 $\mathbb{C}\setminus[-1,1]$ 上取到单值支。令 $w=\dfrac{z-1}{z+1}$，当 $z\to\infty$ 时，$w\to1$。这意味着分式线性变换 $w=\dfrac{z-1}{z+1}$ 在 $\infty$ 点全纯，且将 $\mathbb{C}\setminus[-1,1]$ 共形映射成 $\mathbb{C}\setminus(-\infty,0]$，而 $\log w$ 在 $\mathbb{C}\setminus(-\infty,0]$ 上可以取到单值支，故 $\log\dfrac{z-1}{z+1}$ 在 $\mathbb{C}\setminus[-1,1]$ 上也可取到单值支。

**注 (单值支的辐角表示)** @110

单值支的积分表达式 (3.44) 也可改写为$$ \begin{aligned} \log\frac{z-1}{z+1}&=\log(z-1)-\log(z_0-1)-\bigl(\log(z+1)-\log(z_0+1)\bigr)+w_0\\ &=\log|\zeta-1|\Big|_{z_0}^{z}+\mathrm{i}\Delta_\gamma\arg(\zeta-1)-\left(\ln|\zeta+1|\Big|_{z_0}^{z}+\mathrm{i}\Delta_\gamma\arg(\zeta+1)\right)+w_0. \end{aligned} $$由此，可以通过考虑辐角 $\arg(\zeta-1)$ 和 $\arg(\zeta+1)$ 沿 $\gamma$ 的连续该变量来确定 $\log\dfrac{z-1}{z+1}$ 的这个单值支在 $z$ 点的值。

**例 3.9 (两支的取值比较)** @110

设 $f_1(z)$ 和 $f_2(z)$ 分别是 $\log\dfrac{z-1}{z+1}$ 在 $\Omega_1=\mathbb{C}\setminus\bigl((-\infty,-1]\cup[1,+\infty)\bigr)$ 和 $\Omega_2=\mathbb{C}\setminus[-1,1]$ 上满足 $\log\dfrac{\mathrm{i}-1}{\mathrm{i}+1}=\dfrac{\pi\mathrm{i}}{2}$ 的单值支，求 $f_1(-\mathrm{i})$ 和 $f_2(-\mathrm{i})$。

解：对 $f_1$，取 $\Omega_1$ 内以 $\mathrm{i}$ 为起点，穿过区间 $(-1,1)$ 且以 $-\mathrm{i}$ 为终点的曲线 $\gamma$，如 $\gamma=[\mathrm{i},-\mathrm{i}]$，则$$ \begin{aligned} f_1(-\mathrm{i})&=\int_\gamma\left(\frac{1}{z-1}-\frac{1}{z+1}\right)\mathrm{d}z+\frac{\pi\mathrm{i}}{2}\\ &=\ln|z-1|\Big|_{\mathrm{i}}^{-\mathrm{i}}+\mathrm{i}\Delta_\gamma\arg(z-1)-\left(\ln|z+1|\Big|_{\mathrm{i}}^{-\mathrm{i}}+\mathrm{i}\Delta_\gamma\arg(z+1)\right)+\frac{\pi\mathrm{i}}{2}\\ &=\left(\frac{\pi}{2}-\left(-\frac{\pi}{2}\right)\right)\mathrm{i}+\frac{\pi\mathrm{i}}{2}=\frac{3\pi\mathrm{i}}{2}. \end{aligned} $$而对 $f_2$，需要取 $\Omega_2$ 内连接 $\mathrm{i}$ 与 $-\mathrm{i}$ 的曲线 $\gamma$，可以有两种取法：从区间 $[-1,1]$ 右侧穿过实轴或从区间 $[-1,1]$ 左侧穿过实轴。如果取 $\gamma$ 从 $[-1,1]$ 右侧穿过实轴（如图），则$$ \begin{aligned} f_2(-\mathrm{i})&=\int_\gamma\left(\frac{1}{z-1}-\frac{1}{z+1}\right)\mathrm{d}z+\frac{\pi\mathrm{i}}{2}\\ &=\ln|z-1|\Big|_{\mathrm{i}}^{-\mathrm{i}}+\mathrm{i}\Delta_\gamma\arg(z-1)-\left(\ln|z+1|\Big|_{\mathrm{i}}^{-\mathrm{i}}+\mathrm{i}\Delta_\gamma\arg(z+1)\right)+\frac{\pi\mathrm{i}}{2}\\ &=\left(-\frac{3\pi}{2}+\frac{\pi}{2}\right)\mathrm{i}+\frac{\pi\mathrm{i}}{2}=-\frac{\pi\mathrm{i}}{2}. \end{aligned} $$如果取 $\gamma$ 从 $[-1,1]$ 左侧穿过实轴，读者可以验证得到相同结果。

对 $\alpha\in\mathbb{C}\setminus\mathbb{Z}$，由于幂函数 $z^\alpha=\mathrm{e}^{\alpha\log z}$，故确定了 $\log z$ 的一个单值支就确定了 $z^\alpha$ 的一个单值支。于是有

**命题 3.48 (幂函数的单值域)** @111

对 $\alpha\in\mathbb{C}\setminus\mathbb{Z}$，不含原点的单连通区域 $\Omega$ 是幂函数 $z^\alpha$ 的单值域，$z^\alpha$ 在 $\Omega$ 上可取到单值支$$z^\alpha=z_0^\alpha\,\mathrm{e}^{\alpha\int_{z_0}^z(1/\zeta)\mathrm{d}\zeta},\qquad\bigl(z_0^\alpha=\mathrm{e}^{\alpha(\log|z_0|+\mathrm{i}\theta_0)}\bigr),$$其中 $z_0\in\Omega$ 是给定的一点，$\theta_0=\arg z_0$ 是 $z_0$ 给定的辐角，积分路径为连接 $z_0,z$ 的任一曲线。

进一步，对应于定理 3.47，有

**定理 3.49** @111

设 $\alpha\in\mathbb{C}\setminus\mathbb{Z}$，$f$ 是单连通区域 $\Omega$ 上全纯函数，且对任意 $z\in\Omega$，$f(z)\neq0$，则 $\Omega$ 是 $f(z)^\alpha$ 的单值域，$f(z)^\alpha$ 在 $\Omega$ 上可以取到单值支$$f(z)^\alpha=f(z_0)^\alpha\,\mathrm{e}^{\alpha\int_{z_0}^z f'(\zeta)/f(\zeta)\mathrm{d}\zeta},\qquad\bigl(f(z_0)^\alpha=\mathrm{e}^{\alpha(\log|f(z_0)|+\mathrm{i}\theta_0)}\bigr),\tag{3.45}$$其中符号含义和定理 3.47 相同。

特别地，若 $f$ 在单连通区域 $\Omega$ 全纯且恒不等于 $0$，则 $\sqrt[n]{f(z)}$ 在 $\Omega$ 上可取到单值支，这里 $n\geq2$ 是自然数。等价地，存在 $\Omega$ 上全纯函数 $g$ 使得 $g(z)^n=f(z)$，$z\in\Omega$。

同理，在 (3.45) 右端指数上的积分只要和积分路径无关，或者说沿任何闭曲线的积分等于 $0$，就可取到单值支。例如函数 $\sqrt{\dfrac{z-1}{z+1}}$ 在 $\mathbb{C}\setminus\bigl((-\infty,-1]\cup[1,+\infty)\bigr)$ 和 $\mathbb{C}\setminus[-1,1]$ 上都可取到单值支。

**注 (有理指数的情形)** @111

但是，在 (3.45) 中，假设 $\alpha\in\mathbb{Q}\setminus\mathbb{Z}$，如果沿 $\Omega$ 中闭曲线 $\gamma$ 上的积分不等于 $0$，但总有 $\alpha\int_\gamma f'(z)/f(z)\mathrm{d}z$ 是 $2\pi\mathrm{i}$ 的整数倍，则对连接 $z_0,z$ 的任何两条曲线 $\gamma_1,\gamma_2$，$\alpha\int_{\gamma_1}f'(\zeta)/f(\zeta)\mathrm{d}\zeta$ 和 $\alpha\int_{\gamma_2}f'(\zeta)/f(\zeta)\mathrm{d}\zeta$ 的值只差 $2\pi\mathrm{i}$ 的整数倍，因而 $\mathrm{e}^{\alpha\int_{\gamma_1}f'(\zeta)/f(\zeta)\mathrm{d}\zeta}=\mathrm{e}^{\alpha\int_{\gamma_2}f'(\zeta)/f(\zeta)\mathrm{d}\zeta}$，即 (3.45) 右端的值和积分路径无关，仍然确定了一个单值全纯函数，即可取到单值支。

**例 3.10 (根式的单值性)** @111

讨论多值函数 $\log(z^2-1)$ 和 $\sqrt{z^2-1}$ 是否可在 $\mathbb{C}\setminus\bigl((-\infty,-1]\cup[1,+\infty)\bigr)$ 和 $\mathbb{C}\setminus[-1,1]$ 上取到单值支？

解：由于 $\mathbb{C}\setminus\bigl((-\infty,-1]\cup[1,+\infty)\bigr)$ 是单连通区域，且 $z^2-1$ 在其上恒不为 $0$，故 $\log(z^2-1)$ 在其上可以取到单值支，从而 $\sqrt{z^2-1}$ 在其上也可取到单值支。

区域 $\mathbb{C}\setminus[-1,1]$ 不是单连通区域。为此，考虑$$\frac{(z^2-1)'}{z^2-1}=\frac{2z}{z^2-1}=\frac{1}{z-1}+\frac{1}{z+1},$$取定 $z_0\in\mathbb{C}\setminus[-1,1]$ 并取定 $\log(z_0^2-1)$ 的一个值，则 $\log(z^2-1)$ 有积分表示$$\log(z^2-1)=\int_\gamma\left(\frac{1}{\zeta-1}+\frac{1}{\zeta+1}\right)\mathrm{d}\zeta+\log(z_0^2-1),\qquad z\in\mathbb{C}\setminus[-1,1],\tag{3.46}$$其中 $\gamma$ 为 $\mathbb{C}\setminus[-1,1]$ 内连接 $z_0,z$ 的曲线。而对 $\mathbb{C}\setminus[-1,1]$ 内任意闭曲线 $\gamma$，$$\int_\gamma\left(\frac{1}{\zeta-1}+\frac{1}{\zeta+1}\right)\mathrm{d}\zeta=2\pi\mathrm{i}\bigl(n(\gamma,1)+n(\gamma,-1)\bigr)=4\pi\mathrm{i}\,n(\gamma,1),\tag{3.47}$$因此，只要取 $\mathbb{C}\setminus[-1,1]$ 一条关于 $1$ 的绕数不为 $0$ 的闭曲线，如围绕 $[-1,1]$ 的 Jordan 曲线，则上述积分不为 $0$，从而 (3.46) 中积分和积分路径有关，不能定义一个单值函数，即 $\log(z^2-1)$ 在 $\mathbb{C}\setminus[-1,1]$ 上不能取到单值支。

但是，$$\sqrt{z^2-1}=\mathrm{e}^{\frac{1}{2}\log(z^2-1)},$$由于 (3.47) 中 $n(\gamma,1)$ 是整数，故积分的值为 $4\pi\mathrm{i}$ 的整数倍，从而 $\frac{1}{2}\log(z^2-1)$ 的积分表示沿不同曲线积分所得值相差 $2\pi\mathrm{i}$ 的整数倍，$\mathrm{e}^{\frac{1}{2}\log(z^2-1)}$ 的值和积分路径无关，因此 $\sqrt{z^2-1}$ 在 $\mathbb{C}\setminus[-1,1]$ 可以取到单值支。

**定义 (支点与割缝)** @112

设 $f$ 在 $c$ 的某个去心邻域 $D^*(c,r)$ 内有定义，如果对充分小的 $0<\varepsilon<r$，积分$$\int_{|z-c|=\varepsilon}f(z)\mathrm{d}z\neq0,$$则称 $c$ 为由 (3.39) 定义的多值函数 $F$ 的**支点**。如果 $f$ 在 $D^*(\infty,R)=\{|z|>R\}$ 内有定义，且对充分大的 $\rho>R$，$$\int_{|z|=\rho}f(z)\mathrm{d}z\neq0,$$则 $\infty$ 也为 $F$ 的支点。如果 $f$ 的定义域 $\Omega$ 包含 $F$ 的某个支点的去心邻域，则多值函数 $F$ 在 $\Omega$ 上不能取到单值支。此时，如果 $\Omega$ 含有多个支点的去心邻域，可以通过用 $\Omega$ 内若干条简单曲线连接支点，使得 $f$ 在 $\Omega$ 挖去这些支点连线（称为**割缝**）后所得的割缝区域内的任何闭曲线上的积分都等于 $0$，则 $F$ 就可以在这个割缝区域上取到单值支。

例如 $\log z$ 有支点 $0$ 和 $\infty$，因此，在挖去连接 $0$ 和 $\infty$ 的射线 $[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 后的区域 $\mathbb{C}\setminus[0,\infty\mathrm{e}^{\mathrm{i}\alpha})$ 上可以取到单值支。又如 $\log\dfrac{z-1}{z+1}$ 有支点 $\pm1$，而在 $\mathbb{C}\setminus[-1,1]$ 上可以取到单值支。注意到 $\log(z^2-1)$ 的支点是 $\pm1$ 和 $\infty$，只能在 $\mathbb{C}\setminus\bigl((-\infty,-1]\cup[1,+\infty)\bigr)$（挖去了连接三个支点的连线）上取到单值支。

对于像幂函数那样不能简单用积分表示的多值函数，可以定义支点如下：对围绕 $c$ 的充分小的简单闭曲线 $\gamma:[a,b]\to D^*(c,r)$，$\gamma(b)=\gamma(a)$。如果取定 $F(\gamma(a))$ 并在 $\gamma$ 上取确定的值使得 $F(\gamma(t))$ 在 $[a,b]$ 上连续，如果 $F(\gamma(b))\neq F(\gamma(a))$，则 $c$ 为 $F$ 的支点。例如，$\sqrt{z^2-1}$ 的支点是 $\pm1$，和 $\log(z^2-1)$ 不同，$\infty$ 不再是其支点，$\sqrt{z^2-1}$ 在 $\mathbb{C}\setminus[-1,1]$ 也可取到单值支。

#### 习题（p113）

**习题 1** @113

证明 $f(z)=z^n$，$n\in\mathbb{Z}$，在 $\mathbb{C}\setminus\{0\}$ 内有原函数的充要条件是 $n\ne-1$.

**习题 2** @113

设 $a=0$，$b=1$，$c=\mathrm{i}$，$d=1+\mathrm{i}$，考虑多值函数

$$ f(z)=\log\frac{(z-a)(a-b)}{(z-c)(z-d)},\qquad g(z)=\sqrt{\frac{(z-a)(z-b)}{(z-c)(z-d)}}. $$

(1) 证明 $\mathbb{C}\setminus([a,c]\cup[b,d])$ 是 $f(z)$ 和 $g(z)$ 的单值域；

(2) 证明 $\mathbb{C}\setminus([a,b]\cup[c,d])$ 不是 $f(z)$ 的单值域，但是 $g(z)$ 的单值域.

**习题 3** @113

设 $P(z)$ 是 $n\ge2$ 次多项式，证明：当 $R>0$ 充分大时，存在 $\{|z|>R\}$ 上全纯函数 $f(z)$ 满足 $f(z)^n=P(z)$，$|z|>R$.

**习题 4** @113

设 $f$ 是多值函数 $\sqrt{z^2-1}$ 在 $\mathbb{C}\setminus[-1,1]$ 上满足 $f(\sqrt{2})=1$（其中 $\sqrt{2}$ 是算术根）的单值支.

(1) 求 $f(-\sqrt{2})$，$f(\mathrm{i})$.

(2) 对 $x\in(-1,1)$，求 $\lim\limits_{y\to0+}f(x+\mathrm{i}y)$（称为 $f$ 在割缝 $[-1,1]$ 上沿）和 $\lim\limits_{y\to0-}f(x+\mathrm{i}y)$（称为 $f$ 在割缝 $[-1,1]$ 下沿）的值.

**习题 5** @113

证明：$\sqrt{z^2-1}$ 在 $\mathbb{C}\setminus[-1,1]$ 上的每个单值支是 $\mathbb{C}\setminus[-1,1]$ 到 $\mathbb{C}\setminus[-\mathrm{i},\mathrm{i}]$ 的共形映射.

**习题 6** @113

设 $f(z)$ 是多值函数 $\sqrt{z^2-1}$ 在 $\mathbb{C}\setminus[-1,1]$ 上满足 $f(\sqrt{2})=1$ 的单值支，求 $f'(z)$（确定相应的单值支）.

**习题 7** @113

证明 $\Omega=\mathbb{C}\setminus\left([0,1]\cup[0,\mathrm{e}^{\mathrm{i}2\pi/3}]\cup[0,\mathrm{e}^{-\mathrm{i}2\pi/3}]\right)$ 是多值函数 $\sqrt[3]{z^3-1}$ 的单值域. 若 $f$ 是 $\sqrt[3]{z^3-1}$ 在 $\Omega$ 上满足 $f(\sqrt[3]{2})=1$ 的单值支，求 $f(-1)$，以及 $f$ 在 $x\in(0,1)$ 的上、下沿的值.

**习题 8** @113

设 $f$ 是单位圆 $\mathbb{D}$ 上全纯函数，$f(z)\ne0$，$z\in\mathbb{C}$. 证明：存在 $\mathbb{D}$ 上全纯函数 $g$，使得

$$ g(x)=|f(x)|,\qquad x\in(-1,1). $$

**习题 9** @113

写出 Joukowski 函数的反函数的表达式，试确定其支点、单值域、单值支，并描述每个单值支的映射性质.

**习题 10** @113

求 $\cos z$ 的反函数的表达式，试确定其支点、单值域、单值支，并描述其中一个单值支的映射性质.

## 第4章 全纯函数级数理论

### 4.1 级数和幂级数（p115–119）

**定义 (复数项级数)** @115

设 $(c_n)$ 是复数序列，称无穷和$$\sum_{n=1}^{+\infty}c_n=c_1+c_2+\cdots+c_n+\cdots\tag{4.1}$$为复数项级数，简称级数。记 $s_n=\sum_{j=1}^{n}c_j$ 为级数 (4.1) 的前 $n$ 项部分和，如果部分和数列 $(s_n)$ 收敛，则称级数 (4.1) 收敛，否则称级数 (4.1) 发散。收敛时，极限 $S=\lim\limits_{n\to+\infty}s_n$ 称为级数 (4.1) 的和，记为 $\sum\limits_{n=1}^{+\infty}c_n=S$。

按 (1.7)，如果 $c_n=a_n+\mathrm{i}b_n$，则级数 $\sum\limits_{n=1}^{+\infty}c_n$ 收敛的充要条件是级数 $\sum\limits_{n=1}^{+\infty}a_n$ 和级数 $\sum\limits_{n=1}^{+\infty}b_n$ 都收敛，收敛时$$\sum_{n=1}^{+\infty}c_n=\sum_{n=1}^{+\infty}a_n+\mathrm{i}\sum_{n=1}^{+\infty}b_n.$$由此，级数 (4.1) 收敛必有 $c_n\to0$ $(n\to+\infty)$。

**定理 4.1 (Cauchy 收敛原理)** @115

级数 $\sum\limits_{n=1}^{+\infty}c_n$ 收敛的充要条件是对任意给定的 $\varepsilon>0$，存在自然数 $N>0$，当 $n>N$ 时，$|c_n+c_{n+1}+\cdots+c_{n+p}|<\varepsilon$ 对任意自然数 $p$ 成立。

**定义 (绝对收敛)** @115

如果级数 $\sum\limits_{n=1}^{+\infty}|c_n|$ 收敛，称级数 (4.1) 绝对收敛。由 Cauchy 收敛原理可知，绝对收敛的级数必定收敛。

**定义 (函数项级数)** @115

设 $(f_n)$ 是集合 $E$ 上复变函数序列，则称$$\sum_{n=1}^{+\infty}f_n=f_1+f_2+\cdots+f_n+\cdots,\qquad z\in E,\tag{4.2}$$为 $E$ 上函数项级数，也简称级数。记 $S_n=\sum\limits_{k=1}^{n}f_k$ 为其部分和，如果部分和序列 $(S_n)$ 在 $E$ 上收敛，则称级数 (4.2) 在 $E$ 上收敛，$(S_n)$ 的极限函数 $f=\lim\limits_{n\to+\infty}S_n$ 称为级数 (4.2) 的和函数，记为 $\sum\limits_{n=1}^{+\infty}f_n=f$。如果部分和序列 $(S_n)$ 在集合 $E$ 上一致收敛，则称级数 (4.2) 在 $E$ 上一致收敛。若级数 (4.2) 中每一项 $f_n$ 都是定义在区域 $\Omega$ 上函数，且部分和序列 $(S_n)$ 在 $\Omega$ 上内闭一致收敛，则称级数 (4.2) 在 $\Omega$ 上内闭一致收敛，此时，称 $\Omega$ 为该级数的收敛域。

如果 $\sum\limits_{n=1}^{+\infty}|f_n|$ 一致收敛或内闭一致收敛，则分别称级数 $\sum\limits_{n=1}^{+\infty}f_n$ 一致绝对收敛或内闭一致绝对收敛。

**定理 4.2 (一致收敛的 Cauchy 原理)** @116

函数项级数 $\sum\limits_{n=1}^{+\infty}f_n$ 在集合 $E$ 上一致收敛的充要条件是对任意给定的 $\varepsilon>0$，存在自然数 $N>0$，当 $n>N$ 时，$$|f_n(z)+f_{n+1}(z)+\cdots+f_{n+p}(z)|<\varepsilon$$对任意自然数 $p$ 以及任意 $z\in E$ 成立。

**定理 4.3 (Weierstrass 判别法)** @116

设 $(f_n)$ 是集合 $E$ 上函数序列，满足 $|f_n(z)|\le a_n$，$z\in E$，$n=1,2,\dots$。如果级数 $\sum\limits_{n=1}^{+\infty}a_n$ 收敛，则函数项级数 $\sum\limits_{n=1}^{+\infty}f_n$ 在 $E$ 上一致绝对收敛。

在上述定理中，条件 $|f_n(z)|\le a_n$ 只要对 $n$ 充分大时成立，即存在 $n_0\ge0$ 使得当 $n>n_0$ 时，$|f_n(z)|\le a_n$，则结论仍然成立。

**注 (和函数的连续性)** @116

如果 $(f_n)$ 是区域 $\Omega$ 上的连续函数序列，则级数 $\sum\limits_{n=1}^{+\infty}f_n(z)$ 的部分和序列 $(S_n)$ 也是 $\Omega$ 上连续函数序列，其一致收敛（或内闭一致收敛）的极限函数 $f$ 在 $\Omega$ 上连续，即级数 $\sum\limits_{n=1}^{+\infty}f_n(z)$ 在 $\Omega$ 上一致收敛（或内闭一致收敛）的和函数 $f$ 在 $\Omega$ 上连续。进一步，由全纯函数序列极限的 Weierstrass 定理（定理 3.34），立即有如下级数形式的 Weierstrass 定理。

**定理 4.4 (Weierstrass 定理)** @116

设 $(f_n)$ 是区域 $\Omega$ 上全纯函数序列，如果级数 $\sum\limits_{n=1}^{+\infty}f_n(z)$ 在 $\Omega$ 内闭一致收敛于极限函数 $f$，则 $f$ 在 $\Omega$ 上全纯，且$$f^{(k)}(z)=\sum_{n=1}^{+\infty}f_n^{(k)}(z).$$

**定义 (幂级数定义)** @117

简单而重要的函数项级数是幂级数。Cauchy 建立了全纯函数的积分理论，而 Weierstrass 通过幂级数建立了全纯函数的级数理论。对固定点 $z_0\in\mathbb{C}$，以及变量 $z\in\mathbb{C}$，形如$$\sum_{n=0}^{+\infty}a_n(z-z_0)^n=a_0+a_1(z-z_0)+a_2(z-z_0)^2+\cdots+a_n(z-z_0)^n+\cdots\tag{4.3}$$的无穷和称为以 $z_0$ 为心的幂级数，其中系数 $a_n\in\mathbb{C}$，$n=0,1,2,\dots$。

**定理 4.5 (收敛半径)** @117

给定幂级数 (4.3)，令$$R=1\bigg/\varlimsup_{n\to+\infty}\sqrt[n]{|a_n|}.$$那么，(4.3) 在圆 $D(z_0,R)=\{|z-z_0|<R\}$ 上收敛且内闭一致收敛，在 $\{|z-z_0|>R\}$ 发散。

**注 (收敛半径的约定)** @117

如果 $\varlimsup\limits_{n\to+\infty}\sqrt[n]{|a_n|}=0$ 或 $=+\infty$，分别规定收敛半径 $R=+\infty$ 或 $R=0$。$R=+\infty$ 意指 (4.3) 在整个复平面 $\mathbb{C}$ 上内闭一致收敛；$R=0$ 意指 (4.3) 除 $z=z_0$ 外都发散。

上述 $R$ 称为幂级数 (4.3) 的收敛半径，$D(z_0,R)$ 称为 (4.3) 的收敛圆。$R=0$ 时，收敛圆 $D(z_0,R)=\varnothing$。

**注 (边界收敛性)** @117

幂级数在收敛圆边界上的收敛性不确定。

**推论 4.6 (逐项求导)** @118

设幂级数 (4.3) 的收敛半径 $R>0$，则其和函数 $f$ 是收敛圆 $D(z_0,R)$ 上的全纯函数，且可逐项求导，即对任意自然数 $k\ge1$，$f$ 的 $k$ 阶导函数满足$$f^{(k)}(z)=\sum_{n=k}^{+\infty}n(n-1)\cdots(n-k+1)a_n(z-z_0)^{n-k},\qquad z\in D(z_0,R).\tag{4.4}$$上式右端幂级数的收敛半径也是 $R$。

在 (4.4) 中取 $z=z_0$，则得幂级数 (4.3) 的系数满足$$a_k=\frac{1}{k!}f^{(k)}(z_0).$$收敛幂级数具有和实收敛幂级数相同的四则运算法则，如$$f(z)=\sum_{n=0}^{+\infty}a_n(z-z_0)^n,\qquad g(z)=\sum_{n=0}^{+\infty}b_n(z-z_0)^n,$$则$$f(z)+g(z)=\sum_{n=0}^{+\infty}(a_n+b_n)(z-z_0)^n,\qquad f(z)g(z)=\sum_{n=0}^{+\infty}c_n(z-z_0)^n,$$其中 $c_n=a_nb_0+a_{n-1}b_1+\cdots+a_1b_{n-1}+a_0b_n$。作为习题，请读者自行判断上述各幂级数收敛半径（收敛圆）之间的关系，见习题 4.1。

**例 4.1 (几何级数)** @118

幂级数$$\sum_{n=0}^{+\infty}z^n=1+z+z^2+\cdots+z^n+\cdots\tag{4.5}$$称为几何级数。容易验证，其收敛半径为 $1$，收敛圆为单位圆 $\mathbb{D}$。由于几何级数 (4.5) 的部分和为$$S_n(z)=\sum_{k=0}^{n-1}z^k=\frac{1-z^n}{1-z},$$当 $n\to+\infty$ 时，$S_n$ 在 $\mathbb{D}$ 上内闭一致收敛于 $1/(1-z)$。因此，几何级数 (4.5) 在 $\mathbb{D}$ 上的和函数为 $1/(1-z)$，即$$\sum_{n=0}^{+\infty}z^n=\frac{1}{1-z},\qquad z\in\mathbb{D}.$$注意上述等式只在单位圆 $\mathbb{D}$ 上成立，等式右端幂级数的定义域是 $\mathbb{D}$，而等式左端函数的定义域是 $\mathbb{C}\setminus\{1\}\supset\mathbb{D}$。

**例 4.2 (指数函数)** @119

考虑幂级数$$\sum_{n=0}^{+\infty}\frac{z^n}{n!}=1+z+\frac{z^2}{2!}+\frac{z^3}{3!}+\cdots+\frac{z^n}{n!}+\cdots.\tag{4.6}$$容易验证此幂级数的收敛半径为 $+\infty$，因此在整个复平面 $\mathbb{C}$ 上内闭一致收敛，其和函数是整函数。由于当 $z$ 为实数时，即为通常的实指数函数，故自然地称其为复指数函数，记为 $\mathrm{e}^z$。对 $z=\mathrm{i}\theta$，$\theta\in\mathbb{R}$，有$$\mathrm{e}^{\mathrm{i}\theta}=\sum_{n=0}^{+\infty}\frac{1}{n!}(\mathrm{i}\theta)^n=\sum_{k=0}^{+\infty}\frac{(-1)^k}{(2k)!}\theta^{2k}+\mathrm{i}\sum_{k=0}^{+\infty}\frac{(-1)^k}{(2k+1)!}\theta^{2k+1}=\cos\theta+\mathrm{i}\sin\theta,$$这就是 Euler 公式，这表明在 §1.2 中引入记号 (1.17) 的合理性。

利用幂级数的乘法法则，有$$\mathrm{e}^z\mathrm{e}^w=\sum_{\ell=0}^{+\infty}\frac{z^\ell}{\ell!}\sum_{k=0}^{+\infty}\frac{w^k}{k!}=\sum_{n=0}^{+\infty}\frac{1}{n!}\sum_{k=0}^{n}\frac{n!}{k!(n-k)!}z^kw^{n-k}=\sum_{n=0}^{+\infty}\frac{(z+w)^n}{n!}=\mathrm{e}^{z+w}.$$特别地，对 $z=x+\mathrm{i}y$，$$\mathrm{e}^z=\mathrm{e}^x\mathrm{e}^{\mathrm{i}y}=\mathrm{e}^x(\cos y+\mathrm{i}\sin y),$$表明用幂级数 (4.6) 定义的指数函数和 §2.3 定义的指数函数是相容的。

同理可得三角函数有如下幂级数定义：$$\cos z=\sum_{n=0}^{+\infty}\frac{(-1)^n}{(2n)!}z^{2n},\qquad\sin z=\sum_{n=0}^{+\infty}\frac{(-1)^n}{(2n+1)!}z^{2n+1}.\tag{4.7}$$

#### 习题（p119–120）

**习题 1** @119

(1) 若级数 $\sum_{n=1}^{+\infty}c_n$ 收敛，$|\arg c_n|\le\alpha<\pi/2$，则 $\sum_{n=1}^{+\infty}c_n$ 绝对收敛.

(2) 若级数 $\sum_{n=1}^{+\infty}c_n$ 和级数 $\sum_{n=1}^{+\infty}c_n^2$ 都收敛，且 $\operatorname{Re}c_n\ge0$，则 $\sum_{n=1}^{+\infty}|c_n|^2$ 收敛.

**习题 2** @119

求下列函数项级数的收敛范围：

(1) $\sum_{n=1}^{+\infty}\frac{(-1)^n}{z+n}$，(2) $\sum_{n=1}^{+\infty}\frac{\cos nz}{n^2}$，(3) $\sum_{n=1}^{+\infty}\frac{z^n}{1+z^{2n}}$.

**习题 3** @119

(1) 证明幂级数 $\sum_{n=0}^{+\infty}\frac{z^n}{n^2}$ 在 $\overline{\mathbb{D}}$ 上一致收敛.

(2) 证明幂级数 $\sum_{n=0}^{+\infty}\frac{z^n}{n}$ 在 $\mathbb{D}$ 内闭一致收敛，但不一致收敛.

**习题 4** @120

设幂级数 $f(z)=\sum_{k=0}^{+\infty}a_kz^k$ 的收敛半径为 $R$，证明：幂级数

$$F(z)=\sum_{k=0}^{+\infty}\frac{a_k}{k+1}z^{k+1}$$

的收敛半径也是 $R$. 若 $R>0$，则 $F$ 是 $f$ 在收敛圆 $D(0,R)$ 上的原函数.

**习题 5** @120

设幂级数 $\sum_{n=0}^{+\infty}a_nz^n$，$\sum_{n=0}^{+\infty}b_nz^n$ 的收敛半径分别为 $R_1,R_2$.

(1) 证明：若 $R_1\ne R_2$，则幂级数 $\sum_{n=0}^{+\infty}(a_n+b_n)z^n$ 的收敛半径为 $R=\min\{R_1,R_2\}$；若 $R_1=R_2$，则 $\sum_{n=0}^{+\infty}(a_n+b_n)z^n$ 的收敛半径 $R\ge R_1$，并举例说明存在 $R>R_1$ 的情况.

(2) 设 $c_n=\sum_{k=0}^{n}a_kb_{n-k}$，证明：$\sum_{n=0}^{+\infty}c_nz^n$ 的收敛半径 $R\ge\min\{R_1,R_2\}$，并举例说明存在 $R>\min\{R_1,R_2\}$ 的情况.

**习题 6** @120

设幂级数 $\sum_{n=0}^{+\infty}a_nz^n$ 的系数 $a_n$ 满足 $\sum_{n=0}^{+\infty}|a_n|<+\infty$，$\sum_{n=0}^{+\infty}n|a_n|=+\infty$. 证明其收敛半径 $R=1$.

**习题 7** @120

设幂级数 $\sum_{n=0}^{+\infty}a_nz^n$ 在其收敛圆 $D(0,R)$ 内的和函数为 $f$，证明：

(1) 对任意 $r\in(0,R)$，$\frac{1}{2\pi}\int_0^{2\pi}|f(r\mathrm{e}^{\mathrm{i}\theta})|^2\,\mathrm{d}\theta=\sum_{n=0}^{+\infty}|a_n|^2r^{2n}$.

(2) 若 $|f(z)|\le M$，$z\in D(0,R)$. 则 $\sum_{n=0}^{+\infty}|a_n|^2R^{2n}\le M^2$.

**习题 8** @120

设 $a_n$ 是实数，满足 $a_0\ge a_1\ge\cdots\ge a_n\ge\cdots$ 及 $\lim_{n\to\infty}a_n=0$. 证明：当 $z$ 满足 $|z|=1$ 且 $z\ne1$ 时，级数 $\sum_{n=0}^{+\infty}a_nz^n$ 收敛. (提示：考虑 $S_n(z)-zS_n(z)$.)

**习题 9** @120

证明：$f(z)=\sum_{n=1}^{+\infty}z^{n!}$ 定义了单位圆 $\mathbb{D}$ 上全纯函数，且对任意单位根 $\omega$，$\lim_{r\to1^-}|f(r\omega)|=\infty$. (称上述幂级数为不可延拓幂级数，单位圆周 $\partial\mathbb{D}$ 为其收敛圆的自然边界.)

### 4.2 全纯函数的幂级数展开（p120–124）

上一节表明，幂级数的和函数是其收敛圆上的全纯函数。本节首先说明，圆上的全纯函数一定是某个幂级数的和函数。

**定理 4.7 (全纯函数的幂级数展开)** @120

设函数 $f$ 在圆 $D(z_0,\rho)$ 上全纯，那么，$f$ 有如下幂级数表示$$f(z)=\sum_{n=0}^{+\infty}a_n(z-z_0)^n,\qquad z\in D(z_0,\rho),\tag{4.8}$$其中$$a_n=\frac{1}{n!}f^{(n)}(z_0),\qquad n\geq 0.$$且 (4.8) 右端幂级数的收敛半径 $R\geq\rho$。并且，对任意 $0<r<\rho$，$$a_n=\frac{1}{2\pi\mathrm{i}}\int_{|\zeta-z_0|=r}\frac{f(\zeta)}{(\zeta-z_0)^{n+1}}\mathrm{d}\zeta,\qquad n\geq 0.\tag{4.9}$$

**注 (泰勒展开式)** @121

(4.8) 称为全纯函数 $f$ 在 $z_0$ 点的**幂级数展开式**或 **Taylor 展开式**，其右端级数也称为 $f$ 在 $z_0$ 点的 **Taylor 级数**。

由定理 4.7 可知，一个全纯函数 $f$ 在 $z_0$ 点的幂级数展开式只和 $f$ 在 $z_0$ 点的某个小邻域上的值有关，因为其系数由 $f$ 在 $z_0$ 处的各阶导数唯一确定。这一事实的一个直接推论是：

**推论 4.8 (系数全为零则恒为零)** @122

如果函数 $f$ 在 $D(z_0,r)$ 上全纯，且 $f^{(n)}(z_0)=0$，$n=0,1,2,\dots$，那么，$f(z)=0$，$z\in D(z_0,r)$。

**注 (Cauchy 不等式)** @122

由 Cauchy 不等式 (3.29)，如果 $f$ 在 $|z-z_0|=r<\rho$ 上有上界 $M$，即 $|f(z)|\leq M$（$|z-z_0|=r$），那么 $f$ 在 $z_0$ 点的幂级数展开式 (4.8) 的系数满足$$|a_n|\leq\frac{M}{r^n}.\tag{4.11}$$上式也称为 **Cauchy 不等式**。由于在 $D(z_0,\rho)$ 上全纯的函数在 $|z-z_0|=r<\rho$ 上一定是有界的，由此也可得到 (4.8) 的收敛半径 $R\geq r$，从而 $R\geq\rho$。

**注 (解析函数与全纯函数)** @122

由上一节推论 4.6，幂级数的和函数是全纯函数。而上述定理 4.7 又知，如果 $f$ 是区域 $\Omega$ 上全纯函数，则对任意给定的 $z_0\in\Omega$，存在 $\rho>0$ 使得 $D(z_0,\rho)\subset\Omega$，从而 $f$ 在 $z_0$ 点可以展开成幂级数。

一般地，如果区域 $\Omega$ 上函数 $f$ 在 $\Omega$ 内任一点都可以展开成幂级数，称 $f$ 是区域 $\Omega$ 上的**解析函数**。上面讨论说明，全纯函数和解析函数的概念是等价的。全纯函数是由 Cauchy-Riemann 方程定义的，而解析函数是通过幂级数展开定义的。历史上，Weierstrass 就是主要通过幂级数来研究全纯函数的，用幂级数来研究全纯函数的理论也称为 Weierstrass 级数理论，这也是本章的主要内容。

由于不限于复变函数可以展开成幂级数，故解析函数的概念也适用于实函数。设 $f$ 是在点 $t_0\in\mathbb{R}$ 的某个邻域内有定义的实值函数，如果 $f$ 在 $t_0$ 点可以展开成幂级数，则称 $f$ 在 $t_0$ 处**实解析**；如果 $f$ 在区域 $[a,b]$ 的每一点处都实解析，则称 $f$ 是区间 $[a,b]$ 上的**实解析函数**。本章的部分结论对实解析函数也成立。如果 $f$ 是定义在区间 $[a,b]$ 上的复值函数，如果其实部和虚部都是 $[a,b]$ 上的实解析函数，也称 $f$ 是在区间 $[a,b]$ 上实解析。特别地，曲线 $\gamma:[a,b]\to\mathbb{C}$ 如果是实解析的，则称 $\gamma$ 是**解析曲线**。

**注 (收敛半径与奇点)** @122

如果全纯函数 $f$ 在 $z_0$ 的幂级数展开式 $f(z)=\sum_{n=0}^{+\infty}a_n(z-z_0)^n$ 的收敛半径为 $R>0$，则 $f$ 在 $D(z_0,R)$ 上全纯。而由定理 4.7 可知，$f$ 不可能在更大的圆 $D(z_0,R')$（$R'>R$）上全纯，否则收敛半径将 $\geq R'$。这意味着 $f$ 在其幂级数展开式的收敛圆的边界上必定有不全纯的点（通常称为**奇点**）。或者说，幂级数的和函数如果在更大的区域上全纯的话，那么这个和函数必定在幂级数的收敛圆边界上有奇点。由此可以得到求幂级数的收敛半径的简便方法：$f$ 的奇点到 $z_0$ 的距离的最小值。

**例 4.3 (三角函数的展开)** @122

三角函数 $\cos z$ 和 $\sin z$ 是整函数，故它们在 $0$ 的幂级数展开式$$\cos z=\sum_{n=0}^{+\infty}\frac{(-1)^n}{(2n)!}z^{2n},\qquad \sin z=\sum_{n=0}^{+\infty}\frac{(-1)^n}{(2n+1)!}z^{2n+1}$$的收敛半径都为 $+\infty$。

**例 4.4 (几何级数)** @123

几何级数$$\frac{1}{1-z}=1+z+z^2+\cdots+z^n+\cdots$$的和函数有奇点 $z=1$，因此，几何级数的收敛半径为 $1$ 到原点的距离 $R=1$，收敛圆为单位圆。故上式对 $z\in\mathbb{D}$ 成立。

**例 4.5 (实函数的复解释)** @123

下面的例子说明，用复变函数的观点更能体现幂级数收敛性的本质。

实函数 $1/(1+x^2)$ 在整个实数轴 $(-\infty,+\infty)$ 上有任意阶导数，但其幂级数展开式$$\frac{1}{1+x^2}=1-x^2+x^4-\cdots+(-1)^nx^{2n}+\cdots$$的收敛半径为 $1$，这在实数范围内无法看出两者的联系。如果我们将其放到复平面上来考虑，$$\frac{1}{1+z^2}=1-z^2+z^4-\cdots+(-1)^nz^{2n}+\cdots,$$则可立即看出，和函数 $1/(1+z^2)$ 有两个奇点 $\pm\mathrm{i}$ 在其收敛圆 $D(0,1)$ 的边界上，幂级数的收敛半径为 $1$ 就十分自然了。

**例 4.6 (对数函数的展开)** @123

对数函数 $\log(1+z)$ 在 $\mathbb{C}\setminus(-\infty,-1]$ 的单值支 $\log(1+z)$（$\log 1=2k\pi\mathrm{i}$，$k\in\mathbb{Z}$）在 $0$ 点的幂级数展开式为$$\log(1+z)=2k\pi\mathrm{i}+z-\frac{z^2}{2}+\frac{z^3}{3}-\cdots+(-1)^{n-1}\frac{z^n}{n}+\cdots.$$而 $\log(1+z)$（$\log 1=2k\pi\mathrm{i}$）的支点 $z=-1$ 是一个奇点，其到原点的距离为 $1$，故其幂级数展开式的收敛半径为 $R=1$。也即上式对 $z\in\mathbb{D}$ 成立。

考虑 $\mathbb{C}\setminus[0,+\infty)$ 上对数函数单值支 $\log z$（$\log(-1)=\pi\mathrm{i}$）在 $1+\mathrm{i}$ 点的幂级数展开$$\log z=\frac{1}{2}\log 2+\mathrm{i}\frac{\pi}{4}+\sum_{n=1}^{+\infty}\frac{(-1)^{n-1}}{(1+\mathrm{i})^nn}\bigl(z-(1+\mathrm{i})\bigr)^n\tag{4.12}$$的收敛半径为 $\sqrt{2}$，而不是 $1$。事实上，如果考虑 $\mathbb{C}\setminus(-\infty,0]$ 上对数函数单值支 $\log z$（$\log 1=0$），则这个单值支和前一个单值支在上半平面是相等的，故 $1+\mathrm{i}$ 点的幂级数展开式也是 (4.12)，而这个单值支到 $1+\mathrm{i}$ 的最近奇点是支点 $0$，故其收敛半径为 $\sqrt{2}$。其原因是，对单值支 $\log z$（$\log(-1)=\pi\mathrm{i}$）而言，割缝 $[0,+\infty)$ 是人为添加的，其真正的奇点是支点 $0$。

#### 习题（p124）

**习题 1** @124

求下列函数在相应点处的幂级数展开式的收敛半径：

(1) $\frac{1}{\cos z}$ 在 $z=0$ 处，

(2) $\log(1-z)$ 的某个单值支在 $z=\mathrm{i}$ 处，

(3) $\frac{z^2-1}{z^3-1}$ 在 $z=2$ 处.

**习题 2** @124

由如下幂级数展开式所定义的数 $B_n$ 称为 Bernoulli 数：

$$\frac{z}{2}\cot\frac{z}{2}=1+\sum_{n=1}^{+\infty}(-1)^{n-1}\frac{B_n}{n!}z^n.$$

(1) 证明：$B_{2k+1}=0$，$k=0,1,\ldots$；(2) 求右端幂级数的收敛半径；(3) 求 $B_2,B_4,B_6$.

**习题 3** @124

由如下幂级数展开式所定义的数 $E_n$ 称为 Euler 数：

$$\frac{2}{\mathrm{e}^z+\mathrm{e}^{-z}}=\sum_{n=0}^{+\infty}\frac{E_n}{n!}z^n.$$

(1) 证明：$E_{2k+1}=0$，$k=0,1,\ldots$；(2) 求右端幂级数的收敛半径；(3) 求 $E_2,E_4,E_6$.

**习题 4** @124

设 $a_0=a_1=1$，$a_n=a_{n-1}+a_{n-2}$（$n\ge2$），称数列 $(a_n)$ 为 Fibonacci 数列. 求幂级数 $\sum_{n=0}^{+\infty}a_nz^n$ 的收敛半径.

**习题 5** @124

设函数 $f$ 在 $0$ 点全纯，满足 $f(z)=z+f(z)^2$. 求 $f$ 在 $0$ 的幂级数展开式的收敛半径.

**习题 6** @124

设函数 $f$ 在单位圆 $\mathbb{D}$ 上全纯，$0<r<1$. 若 $f$ 的幂级数展开式为 $\sum_{n=0}^{+\infty}a_nz^n$，证明：

$$a_n=\frac{1}{\pi\mathrm{i}}\int_{|z|=r}\frac{\operatorname{Re}f(z)}{z^{n+1}}\,\mathrm{d}z.$$

**习题 7** @124

设函数 $f$ 在圆 $D(0,R)$ 上全纯，其幂级数展开式为 $f(z)=z+\sum_{n=2}^{+\infty}a_nz^n$. 又设 $|f(z)|<M$，$z\in D(0,R)$. 证明：当 $0<|z|<R^2/(M+R)$ 时，$f(z)\ne0$.

**习题 8** @124

设 $f:\mathbb{D}\to\mathbb{D}$ 全纯，且可展开成幂级数 $f(z)=\sum_{n=0}^{+\infty}a_nz^n$. 若存在正整数 $n$，使得 $|a_n|=1$，证明 $f(z)=a_nz^n$.

**习题 9** @124

设 $f$ 是定义在 $D(0,r)$（$r>0$）上的全纯函数，有幂级数展开式 $f(z)=\sum_{n=0}^{+\infty}a_nz^n$. 如果满足

$$\sum_{n=2}^{+\infty}n|a_n|r^{n-1}\le|a_1|,$$

证明：$f$ 是 $D(0,r)$ 上的单叶函数.

### 4.3 全纯函数的零点（p125–129）

多项式是整个复平面上的全纯函数。设 $p(z)$ 是一个 $n\ge1$ 次多项式，则由代数基本定理，$p(z)$ 必有一个零点 $z_0$，且可以作因式分解 $p(z)=(z-z_0)p_1(z)$，其中 $p_1(z)$ 是 $n-1$ 次多项式；若 $n-1\ge1$，重复这一过程即可得到$$p(z)=a_n(z-z_0)(z-z_1)\cdots(z-z_{n-1}),\qquad \text{常数 } a_n\ne0.$$上述 $n$ 个零点可能有相同的。如果其中 $k$ 个零点与 $z_0$ 相同，则有$$p(z)=a_n(z-z_0)^k\varphi(z),$$其中 $\varphi(z)$ 是一个 $n-k$ 次多项式，且 $\varphi(z_0)\ne0$。这时称 $z_0$ 是多项式 $p(z)$ 的 $k$ 阶零点，$k$ 为零点 $z_0$ 的阶；当 $k\ge2$ 时，又称为 $k$ 重零点。显然有$$p(z_0)=\cdots=p^{(k-1)}(z_0)=0,\qquad p^{(k)}(z_0)\ne0.$$利用幂级数展开，全纯函数在局部也具有与多项式类似的特征。

**定义 (零点与阶)** @125

设 $f$ 在 $z_0$ 的某个邻域 $D(z_0,r)$ 内全纯，$f(z_0)=0$ 但 $f(z)$ 在 $D(z_0,r)$ 内不为恒为零。那么，按推论 4.8，存在整数 $n\ge1$ 使得$$f(z_0)=\cdots=f^{(n-1)}(z_0)=0,\qquad f^{(n)}(z_0)\ne0. \tag{4.13}$$称满足上式的 $z_0$ 为 $f$ 的一个 $n$ 阶零点，$n$ 为该零点的阶。$1$ 阶零点也称为单零点；阶 $n\ge2$ 的零点称为重零点，$n$ 阶重零点也称为 $n$ 重零点，此时 $n$ 也称为该零点的重数。

**例 4.7 (初等函数的零点阶)** @125

易验证，$0$ 是 $\mathrm{e}^z-1$ 的一阶零点，是 $\cos z-1$ 的二阶零点。

**定理 4.9 (零点分解定理)** @125

设 $f$ 在 $z_0$ 的某个邻域内全纯，则 $z_0$ 是 $f$ 的一个 $n$ 阶零点的充要条件为存在 $z_0$ 的邻域 $D(z_0,r)$ 使得 $f$ 在 $D(z_0,r)$ 上有如下分解式$$f(z)=(z-z_0)^n\varphi(z),\qquad z\in D(z_0,r), \tag{4.14}$$其中 $\varphi$ 在 $D(z_0,r)$ 全纯，且 $\varphi(z_0)\ne0$。

由零点分解 (4.14)、$\varphi(z_0)\ne0$ 以及 $\varphi$ 的全纯性，存在 $z_0$ 的邻域 $D=D(z_0,\varepsilon)$ 使得 $\varphi(z)\ne0$，$z\in D$；又 $(z-z_0)^n$ 在 $D$ 内只有唯一的零点 $z=z_0$。因此 $z_0$ 是 $f$ 在 $D$ 内唯一的零点，即 $f(z)\ne0$，$z\in D\setminus\{z_0\}$，这说明 $n$ 阶零点总是孤立的。

**定义 (孤立零点)** @126

设 $z_0$ 是全纯函数 $f$ 的零点。如果存在 $z_0$ 的邻域 $D=D(z_0,\varepsilon)$ 使得 $f(z)\ne0$，$z\in D\setminus\{z_0\}$，则称 $z_0$ 为全纯函数 $f$ 的孤立零点。

**推论 4.10** @126

全纯函数的任一 $n$ 阶零点都是孤立零点。

**定理 4.11 (零点孤立性定理)** @126

设函数 $f$ 在区域 $\Omega$ 上全纯，不恒等于 $0$。则 $f$ 在 $\Omega$ 内的零点都是孤立零点。

**定理 4.12 (唯一性定理)** @127

设函数 $f$，$g$ 在区域 $\Omega$ 上全纯。如果 $E$ 是在 $\Omega$ 内有极限点的子集，使得 $f(z)=g(z)$，$z\in E$，那么 $f(z)\equiv g(z)$，$z\in\Omega$。

**例 (点列上的值)** @128

设 $\{z_n\}$ 是区域 $\Omega$ 中点列，满足 $\lim_{n\to+\infty}z_n=z_0\in\Omega$。如果 $\Omega$ 上全纯函数 $f$ 满足 $f(z_n)=0$，$n=1,2,\dots$，则 $f(z)\equiv0$，$z\in\Omega$。

由唯一性定理可知，在实轴上等于 $\mathrm{e}^x$，$\cos x$，$\sin x$ 的全纯函数只能分别是 $\mathrm{e}^z$，$\cos z$，$\sin z$。

**注 (唯一性定理的推广)** @128

唯一性定理有一个简单的推广到多元复函数情形。设 $\Omega$ 是区域，$E$ 是在 $\Omega$ 内有极限点的集合。设 $F(z,w)$ 是定义在 $\Omega\times\Omega$ 上的函数，并且对每个变量都是全纯的。如果对 $(z,w)\in E\times E$，$F(z,w)=0$，那么 $F(z,w)\equiv0$，$z,w\in\Omega$。由此可以给出 $\mathrm{e}^{z+w}=\mathrm{e}^z\mathrm{e}^w$ 的一个证明。

利用全纯函数在其零点的幂级数展开式或零点分解 (4.14) 可知，全纯函数零点的阶都是正整数阶：既不会出现如实函数中 $f(x)=x^{1/3}$ 这样分数阶的零点，也不可能出现如$$f(x)=\begin{cases}\mathrm{e}^{-1/x^2}, & x\ne0,\\ 0, & x=0,\end{cases}$$这样任意阶导数都为零的孤立零点。

**定理 4.13 (Riemann 可去奇性定理)** @128

设 $f$ 在圆 $D(z_0,r)\setminus\{z_0\}$ 上全纯，且有界。则 $w_0=\lim_{z\to z_0}f(z)$ 存在，且如果补充或修改定义 $f(z_0)=w_0$，则 $f(z)$ 在 $D(z_0,r)$ 上全纯。

**定义 (无穷远点的零点)** @129

对 $R>0$，记 $D^*(\infty,R)=\{z\in\mathbb{C}:|z|>R\}$，称为 $\infty$ 的去心邻域。设函数 $f$ 在 $D^*(\infty,R)$ 上全纯，不恒为零，且当 $z\to\infty$ 时，$f(z)\to0$。令 $g(z)=f(1/z)$，则 $g$ 在 $D(0,1/R)\setminus\{0\}$ 全纯且恒不为零，当 $z\to0$ 时，$g(z)\to0$。由可去奇性定理，如果令 $g(0)=0$，则 $g$ 是 $D(0,1/R)$ 上全纯函数，且 $0$ 是 $g$ 的一个孤立零点。按 §2.4 关于 $\mathbb{C}_\infty$ 中区域上映射的全纯性定义，若令 $f(\infty)=0$，则 $f$ 是 $\infty$ 的邻域 $D(\infty,R)=\{z\in\mathbb{C}:|z|>R\}\cup\{\infty\}$ 上的全纯函数，$\infty$ 是 $f$ 的一个孤立零点。

设 $0$ 是 $g$ 的 $n$ 阶零点，则 $g$ 在 $0$ 点可以有幂级数展开式$$g(z)=a_nz^n+a_{n+1}z^{n+1}+\cdots,\qquad a_n\ne0,$$或由零点分解定理得 $g(z)=z^n\psi(z)$，$z\in D(0,1/R)$，其中 $\psi$ 在 $D(0,1/R)$ 上全纯，且 $\psi(0)=a_n\ne0$。因此 $f(z)=g(1/z)$ 在 $\infty$ 点有展开式$$f(z)=\frac{a_n}{z^n}+\frac{a_{n+1}}{z^{n+1}}+\cdots,\qquad z\in D^*(\infty,R), \tag{4.16}$$或有分解式$$f(z)=z^{-n}\varphi(z),\qquad z\in D^*(\infty,R), \tag{4.17}$$其中 $\varphi(z)=\psi(1/z)$ 是 $D(\infty,R)$ 上全纯函数，且 $\varphi(\infty)=\psi(0)=a_n\ne0$。此时称 $\infty$ 是 $f$ 的一个 $n$ 阶零点，是一个孤立零点。

#### 习题（p129–130）

**习题 1** @129

求下列函数的零点，并确定其阶.

(1) $\mathrm{e}^z-1$，(2) $z^2\sin z$，(3) $\frac{\cos z-1}{z}$，(4) $\frac{\log z}{z}$，其中 $\log z$ 取主值.

**习题 2** @129

设函数 $f,g$ 都在 $z_0$ 点全纯，且 $z_0$ 为 $f$ 和 $g$ 的 $n$ 阶零点，证明：

$$\lim_{z\to z_0}\frac{f(z)}{g(z)}=\frac{f^{(n)}(z_0)}{g^{(n)}(z_0)}.$$

**习题 3** @129

设函数 $f,g$ 都在 $z_0$ 点全纯，且 $z_0$ 为 $f$ 的 $n$ 阶零点，为 $g$ 的 $m$ 阶零点. 问 (1) $z_0$ 是否是 $fg$ 孤立零点？若是，是几阶零点？(2) $z_0$ 是否是 $f+g$ 的孤立零点？若是，其阶满足什么条件？请证明之.

**习题 4** @129

设函数 $f$ 在 $D(z_0,r)\setminus\{z_0\}$ 全纯，满足 $\lim_{z\to z_0}(z-z_0)f(z)=0$. 证明：$\lim_{z\to z_0}f(z)=A$ 存在.

**习题 5** @129

设函数 $f$ 在 $\mathbb{C}^*=\mathbb{C}\setminus\{0\}$ 上全纯，且 $\operatorname{Re}f(z)\ge0$，$z\in\mathbb{C}^*$. 证明：$f$ 是常值函数.

**习题 6** @130

是否存在满足如下条件且在 $0$ 点全纯的函数 $f$？

(1) $f(1/n)=1/n^2$，$n$ 为充分大的自然数；

(2) $f(1/n)=1/n$，$f(-1/n)=1/n$，$n$ 为充分大的自然数；

(3) $f(1/n)=1/2^n$，$n$ 为充分大的自然数.

**习题 7** @130

设 $f$ 在 $0$ 的某个邻域全纯，满足 $f''(1/2^n)=f(1/2^n)$（$n$ 为充分大的自然数），证明：$f(z)=a\mathrm{e}^z+b\mathrm{e}^{-z}$，其中 $a,b\in\mathbb{C}$ 为常数.

**习题 8** @130

设 $f$ 在区域 $\Omega$ 上全纯，如果对任意 $z_0\in\Omega$，存在自然数 $n$ 使得 $f^{(n)}(z_0)=0$，证明：$f$ 是一个多项式.

**习题 9** @130

如果全纯函数 $f$ 在某个区域上满足 $f(f(z))=f(z)$，证明：$f$ 是恒等映射或 $f$ 是常值函数.

**习题 10** @130

设函数 $f$ 在 $\mathbb{D}\setminus\{0\}$ 上全纯，满足

$$|f(z)|\le\ln\frac{1}{|z|},\qquad z\in\mathbb{D}\setminus\{0\}.$$

证明 $f(z)\equiv0$.

**习题 11** @130

设 $f$ 在 $D(z_0,r)$ 上全纯，$z_0$ 是 $f$ 的 $n$ 阶零点，且是唯一零点. 证明：存在 $D(z_0,r)$ 上全纯函数 $g$ 使得 $z_0$ 是 $g$ 的唯一单零点，且满足 $g^n(z)=f(z)$，$z\in D(z_0,r)$.

### 4.4 Laurent 级数（p130–134）

**定义 (Laurent 级数)** @130

从全纯函数幂级数展开式 (4.8) 系数的积分表达式 (4.9) 可看出，展开式只和函数在圆周 $|z-z_0|=r$ 上的值有关，这意味着只要函数在某个圆周上全纯，也就有可能得到幂级数展开式。而由上一节在 $D^*(\infty,R)$ 上的展开式 (4.16) 可知，这样的幂级数展开式可能出现变量 $z$ 的负幂次方。一般地，对给定的 $z_0\in\mathbb{C}$，称无穷和$$\sum_{n=-\infty}^{+\infty}a_n(z-z_0)^n\tag{4.18}$$为以 $z_0$ 为心的 Laurent 级数。Laurent 级数可以分解为如下两个级数$$\sum_{n=0}^{+\infty}a_n(z-z_0)^n\tag{4.19}$$与$$\sum_{n=1}^{+\infty}a_{-n}(z-z_0)^{-n}\tag{4.20}$$的和，规定 Laurent 级数收敛当且仅当级数 (4.19) 和 (4.20) 都收敛。

级数 (4.19) 是幂级数，如果其收敛半径为 $R_2$，则其在 $D(z_0,R_2)$ 上绝对收敛，且内闭一致收敛，而在 $\mathbb{C}\setminus\overline{D(z_0,R_2)}$ 上发散。对级数 (4.20)，令 $\zeta=1/(z-z_0)$，则得到幂级数 $\sum\limits_{n=1}^{+\infty}a_{-n}\zeta^n$，如果其收敛半径为 $\rho$，记 $R_1=1/\rho$，则级数 (4.20) 在 $\mathbb{C}_\infty\setminus\overline{D(z_0,R_1)}$ 上绝对收敛，且内闭一致收敛，而在 $D(z_0,R_1)$ 上发散。因此，

1. 若 $R_1\geq R_2$，则 Laurent 级数 (4.18) 除了当 $R_1=R_2$ 时可能在圆周 $|z-z_0|=R_1$ 上收敛外都发散，故在任何区域上都不收敛。

2. 若 $R_1<R_2$，则 Laurent 级数 (4.18) 在圆环 $A(z_0;R_1,R_2)=\{z:R_1<|z-z_0|<R_2\}$ 上绝对收敛，且内闭一致收敛（这里 $R_1$ 可以等于 $0$，$R_2$ 可以等于 $+\infty$），称 $A(z_0;R_1,R_2)$ 为 Laurent 级数 (4.18) 的收敛圆环。设 (4.18) 在收敛圆环 $A(z_0;R_1,R_2)$ 上的和函数为 $f$，则 $f$ 在 $A(z_0;R_1,R_2)$ 上全纯。若记 (4.19)，(4.20) 的和函数分别为 $f_1$，$f_2$，则 $f_1$ 和 $f_2$ 分别在 $D(z_0,R_2)$ 和 $\mathbb{C}\setminus\overline{D(z_0,R_1)}$ 上全纯，且 $f(z)=f_1(z)+f_2(z)$，$z\in A(z_0;R_1,R_2)$。

由此，在上述记号下，有如下 Laurent 分解定理：

**定理 4.14 (Laurent 分解定理)** @131

设 Laurent 级数 (4.18) 在圆环 $A(z_0;R_1,R_2)$ 上内闭一致收敛，其和函数$$f(z)=\sum_{n=-\infty}^{+\infty}a_n(z-z_0)^n\tag{4.21}$$在 $A(z_0;R_1,R_2)$ 上全纯，且可分解为$$f(z)=f_1(z)+f_2(z),$$其中$$f_1(z)=\sum_{n=0}^{+\infty}a_n(z-z_0)^n,\qquad f_2(z)=\sum_{n=1}^{+\infty}a_{-n}(z-z_0)^{-n}.\tag{4.22}$$右端级数分别在 $D(z_0,R_2)$ 和 $\mathbb{C}_\infty\setminus\overline{D(z_0,R_1)}$ 内闭一致收敛，函数 $f_1$，$f_2$ 分别在 $D(z_0,R_2)$ 和 $\mathbb{C}_\infty\setminus\overline{D(z_0,R_1)}$ 上全纯。

**注 (系数的积分公式)** @131

对 $R_1<r<R_2$，则 Laurent 级数在 $|z-z_0|=r$ 上一致收敛，对 (4.21) 两边除以 $(z-z_0)^{n+1}$ 并在 $|z-z_0|=r$ 上积分得到$$a_n=\frac{1}{2\pi\mathrm{i}}\int_{|z-z_0|=r}\frac{f(z)}{(z-z_0)^{n+1}}\mathrm{d}z.$$

**定理 4.15 (Laurent 展开)** @132

设 $f$ 在圆环 $A(z_0;R_1,R_2)=\{z:R_1<|z-z_0|<R_2\}$ 全纯。那么，$f$ 可以唯一地展开成如下 Laurent 级数$$f(z)=\sum_{n=-\infty}^{+\infty}a_n(z-z_0)^n,\qquad z\in A(z_0;R_1,R_2).\tag{4.23}$$上式右端级数在 $A(z_0;R_1,R_2)$ 上内闭一致收敛。其中，系数 $a_n$ 由下式给出$$a_n=\frac{1}{2\pi\mathrm{i}}\int_{|z-z_0|=r}\frac{f(z)}{(z-z_0)^{n+1}}\mathrm{d}z,\qquad R_1<r<R_2.\tag{4.24}$$等式 (4.23) 称为 $f$ 在以 $z_0$ 为心的圆环 $A(z_0;R_1,R_2)$ 上的 Laurent 展开式。

**例 4.8 (分环的 Laurent 展开)** @133

对初等全纯函数，一般可以利用已知的幂级数展开式求得其 Laurent 展开式，而不必用积分式 (4.24) 计算其系数。

求函数 $f(z)=\dfrac{1}{z(1-z)}$ 在圆环 $A(0;0,1)=\{0<|z|<1\}$，$A(0;1,+\infty)=\{1<|z|<+\infty\}$，以及 $A(1;0,1)=\{0<|z-1|<1\}$ 上的 Laurent 展开式。

解：在 $A(0;0,1)$ 上，$|z|<1$，由几何级数 (4.5)，$f$ 的 Laurent 展开式为$$\frac{1}{z(1-z)}=\frac{1}{z}\sum_{n=0}^{+\infty}z^n=\frac{1}{z}+\sum_{n=0}^{+\infty}z^n;$$在 $A(0;1,+\infty)$ 上，$|1/z|<1$，同样由几何级数得$$\frac{1}{z(1-z)}=-\frac{1}{z^2}\cdot\frac{1}{1-1/z}=-\sum_{n=2}^{+\infty}\frac{1}{z^n};$$在 $A(1;0,1)$ 上，$|z-1|<1$，故$$\frac{1}{z(1-z)}=-\frac{1}{\bigl(1+(z-1)\bigr)(z-1)}=\sum_{n=1}^{+\infty}(-1)^n\frac{1}{(z-1)^n}.$$可见，同一个函数在不同圆环上有不同的 Laurent 展开式。

**注 (收敛圆环边界上的奇点)** @134

和幂级数类似，Laurent 级数的和函数在其收敛圆环的两条边界上必有奇点。例如，函数 $f(z)=(z^2-\pi^2)/\sin z$ 在以 $0$ 为心，且在单位圆周 $\{|z|=1\}$ 上收敛的 Laurent 级数的收敛圆环为 $\{0<|z|<2\pi\}$。

#### 习题（p134–135）

**习题 1** @134

求下列函数以 $0$ 为心的所有可能的圆环上的 Laurent 展开式（如果是圆，求幂级数展开式）：

(1) $\frac{z-1}{z+1}$，(2) $\frac{1}{z^2(z^2-4)}$，(3) $\frac{\cos z-1}{z^2}$.

**习题 2** @134

求函数 $f(z)=\frac{z^2-2z+5}{(z-2)(z^2+1)}$ 在圆环 (1) $\{1<|z|<2\}$，(2) $\{2<|z|<+\infty\}$ 上的 Laurent 展开式.

**习题 3** @134

设函数 $f$ 在圆环 $A(z_0,R_1,R_2)$ 上全纯，有分解

$$f(z)=\tilde{f}_1(z)+\tilde{f}_2(z),\qquad z\in A(z_0,R_1,R_2),$$

使得 $\tilde{f}_1$ 在 $\{|z-z_0|<R_2\}$ 上全纯，$\tilde{f}_2$ 在 $\{|z-z_0|>R_1\}$ 上全纯. 证明上述分解有如下意义下的唯一性：如果要求当 $z\to\infty$ 时，$\tilde{f}_2(z)\to0$，则 $\tilde{f}_1=f_1$，$\tilde{f}_2=f_2$，其中 $f_1,f_2$ 由 (4.22) 给出.

**习题 4** @134

设函数 $f$ 在圆环 $A(z_0;r,\rho)$ 上全纯，在 $\overline{A(z_0;r,\rho)}$ 上连续，其中 $0<r<\rho<+\infty$. 若 $f(z_0+\rho\mathrm{e}^{\mathrm{i}\theta})=0$，$\theta\in[0,2\pi]$，证明：$f(z)\equiv0$，$z\in A(z_0;r,\rho)$.

**习题 5** @134

设 $f$ 在穿孔复平面 $\mathbb{C}\setminus\{0\}$ 上全纯. 证明：存在常数 $c$ 使得函数 $f(z)-c/z$ 在 $\mathbb{C}\setminus\{0\}$ 上有原函数，并确定 $c$ 的一个表达式（用 $f(z)$ 表示）.

**习题 6** @134

令 $f(\zeta)=\mathrm{e}^{\frac{z}{2}(\zeta-\frac{1}{\zeta})}$ 是变量 $\zeta\in\mathbb{C}\setminus\{0\}$ 的全纯函数，$z\in\mathbb{C}$ 为参数. 设 $f(\zeta)$ 在 $\mathbb{C}\setminus\{0\}$ 上的 Laurent 展开式为

$$\sum_{n=-\infty}^{+\infty}J_n(z)\zeta^n,$$

当 $n\ge0$ 时，称 $J_n(z)$ 为 Bessel 函数. 证明：

$$J_n(z)=\frac{1}{2\pi}\int_0^{2\pi}\mathrm{e}^{\mathrm{i}(z\sin\theta-n\theta)}\,\mathrm{d}\theta=\sum_{k=0}^{+\infty}\frac{(-1)^k}{k!(n+1)!}\left(\frac{z}{2}\right)^{n+2k},\qquad n\ge0.$$

**习题 7** @134

设 $f(z)=\sum_{n=-\infty}^{+\infty}a_nz^n$ 是闭圆环 $\overline{A(0,R_1,R_2)}$ 的某个邻域上单叶函数，其中 $0<R_1<R_2<+\infty$.

(1) 证明：对任意 $R_1\le r\le R_2$，$|z|=r$ 在 $f$ 下的像曲线所围面积

$$S_r=\pi\sum_{n=-\infty}^{+\infty}n|a_n|^2\rho^{2n}.$$

(2) 若 $f$ 将圆环 $A(0;R_1,R_2)$ 映成圆环 $A(0;T_1,T_2)$，证明：$R_2/R_1=T_2/T_1$.

**习题 8** @135

设 $f(z)=z+\sum_{n=0}^{+\infty}b_nz^{-n}$ 是 $\mathbb{C}\setminus\overline{\mathbb{D}}$ 上单叶函数，证明：

$$\sum_{n=1}^{+\infty}n|b_n|^2\le1.$$

### 4.5 全纯函数的孤立奇点（p135–140）

**定义 (孤立奇点)** @135

如果函数 $f$ 在 $z_0$ 的某个去心邻域 $D^*(z_0,r)=\{0<|z-z_0|<r\}$ 上全纯，且 $f$ 在 $z_0$ 点没有定义或不全纯，则称 $z_0$ 为 $f$ 的一个**孤立奇点**。例如，$0$ 是 $1/z$ 的一个孤立奇点，也是 $1/\sin z$ 的孤立奇点，但 $0$ 不是 $1/\sin(1/z)$ 的孤立奇点，$0$ 是此函数的奇点 $1/n\pi$（$n=1,2,\dots$）的极限点。另外，$0$ 不是 $\sqrt{z}$ 的任何单值支的孤立奇点，因为 $\sqrt{z}$ 在 $0$ 的任何去心邻域内都无法定义单值支。一般说来，支点都不是孤立奇点。

**定义 (孤立奇点的分类)** @135

对孤立奇点可进行如下分类：设 $z_0$ 是 $f$ 的孤立奇点，

(1) 如果 $\lim\limits_{z\to z_0}f(z)=a\in\mathbb{C}$，则称 $z_0$ 是 $f$ 的**可去奇点**；

(2) 如果 $\lim\limits_{z\to z_0}f(z)=\infty$，则称 $z_0$ 是 $f$ 的**极点**；

(3) 如果 $\lim\limits_{z\to z_0}f(z)$ 不存在，则称 $z_0$ 是 $f(z)$ 的**本性奇点**。

**注 (极限不存在的含义)** @135

此处，“$\lim\limits_{z\to z_0}f(z)$ 不存在”是指除 (1)，(2) 以外的其他情形，极限为 $\infty$ 也算极限存在。此时，$f(z)$ 当 $z\to z_0$ 时至少有两个不同的极限点（含 $\infty$）。

**注 (可去奇点的补充定义)** @135

如果 $z_0$ 是 $f$ 的可去奇点，补充定义 $f(z_0)=\lim\limits_{z\to z_0}f(z)$，则 $f$ 在 $z_0$ 点连续，由可去奇性定理（定理 3.35），$f$ 在 $z_0$ 点也全纯。因此，可去奇点本质上不是奇点。以后，一旦证明某个奇点是可去奇点，则总认为该点的取值为 $\lim\limits_{z\to z_0}f(z)$，从而在该点是全纯的。例如，如果 $f$ 在 $z_0$ 的去心邻域 $D^*(z_0,r)$ 全纯且有界，则由 Riemann 可去奇性定理（定理 4.13），$f$ 在 $z_0$ 也全纯。

**定理 4.16 (极点分解定理)** @135

设 $f$ 在 $z_0$ 的某个去心邻域 $D^*(z_0,r)$ 上全纯。则 $z_0$ 是 $f$ 的极点的充要条件是存在正整数 $n\ge1$ 使得 $f$ 在 $z_0$ 附近有如下分解式$$f(z)=(z-z_0)^{-n}\psi(z),\tag{4.28}$$其中 $\psi$ 在 $z_0$ 的某个邻域上全纯，且 $\psi(z_0)\neq0$。

**定义 (极点的阶)** @136

如果函数 $f$ 的极点 $z_0$ 满足 (4.28)，则称该极点为 $n$ **阶极点**，$n$ 为该极点的**阶**，$1$ 阶极点也称为**单极点**，阶 $n\ge2$ 的极点称为**重极点**，$n$ 阶重极点也称为 $n$ **重极点**，$n$ 也称为该极点的**重数**。

**注 (极点与球面映射)** @136

设 $z_0$ 是函数 $f$ 的极点，则 $\lim\limits_{z\to z_0}f(z)=\infty$。如果令 $f(z_0)=\infty$，则 $f$ 定义了 $z_0$ 的某个邻域 $D(z_0,r)$ 到扩充复平面 $\mathbb{C}_\infty$ 的映射。由于 $g(z)=1/f(z)$ 在 $D(z_0,r)$ 全纯，按 §2.4 中关于全纯映射的定义，$f$ 是 $D(z_0,r)$ 到 $\mathbb{C}_\infty$ 的全纯映射，即 $f$ 在极点处也有某种意义下的“全纯性”。另外，在球极射影下，$f(z_0)=\infty$ 即为 $f$ 将 $z_0$ 映射到复球面的北极点（极点名称的来源），而复球面上的北极点和其他点并没有本质区别，故从映射（几何）的角度看，极点和全纯点没有本质的区别，并非本质上的奇点。事实上，一个函数的极点就是该函数倒数的零点，反之亦然，并且它们的阶也相同。但从函数（分析）的角度看，极点和全纯点是完全不同的，一些分析工具对全纯函数适用，但对有极点的函数不适用。比如，Cauchy 定理对全纯函数成立，但如果区域内有极点，则 Cauchy 定理一般不成立（参见例 3.1 及绕数的积分表示）。

**定理 4.17 (Weierstrass 定理)** @136

设 $z_0$ 是 $f$ 的本性奇点，则 $f(z)$ 当 $z\to z_0$ 时的极限点集为整个 $\mathbb{C}_\infty$。即对任意 $w\in\mathbb{C}_\infty$，存在 $z_n\to z_0$，使得 $\lim\limits_{n\to+\infty}f(z_n)=w$。

如果 $z_0$ 是 $f$ 的本性奇点，按定义 $f(z)$ 当 $z\to z_0$ 时有至少 $2$ 个极限点。但下面关于本性奇点的 Weierstrass 定理给出了本性奇点性质更深刻的描述。

**例 4.9 (判断奇点类型)** @137

判断 $0$ 是下列函数的何种类型奇点？若是极点，指出其是几阶极点。

(1) $(\sin z)/z$； (2) $1/(\mathrm{e}^z-1)$； (3) $1/(\cos z-1)$； (4) $\sin 1/z$。

解：(1) 由于 $\lim\limits_{z\to0}(\sin z)/z=(\sin z)'\big|_{z=0}=\cos0=1$，故 $0$ 是 $(\sin z)/z$ 的可去奇点。

(2) 由于 $0$ 是 $\mathrm{e}^z-1$ 的一阶零点，故是 $1/(\mathrm{e}^z-1)$ 的一阶极点。

(3) 由于 $0$ 是 $\cos z-1$ 的二阶零点，故是 $1/(\cos z-1)$ 的二阶极点。

(4) 取 $z_n=1/(2n\pi)$，$n=1,2,\dots$。则 $z_n\to0$（$n\to+\infty$），$\sin 1/z_n=\sin 2n\pi=0$，故 $\lim\limits_{n\to+\infty}\sin 1/z_n=0$。而取 $w_n=1/(2n+1/2)\pi$，则 $w_n\to0$（$n\to+\infty$），$\sin 1/w_n=\sin(2n+1/2)\pi=1$，故 $\lim\limits_{n\to+\infty}\sin 1/w_n=1$。从而极限 $\lim\limits_{z\to0}\sin 1/z$ 不存在，$0$ 是 $\sin 1/z$ 的本性奇点。

**定义 (Laurent 展开)** @137

设 $z_0$ 是 $f$ 的孤立奇点，则 $f$ 在 $z_0$ 的某个去心邻域 $D^*(z_0,r)$ 上可展开成 Laurent 级数$$f(z)=\sum_{n=-\infty}^{+\infty}a_n(z-z_0)^n,\qquad z\in D^*(z_0,r).$$称其为 $f$ 在孤立奇点 $z_0$ 处的 **Laurent 展开式**，并且将$$\sum_{n=0}^{+\infty}a_n(z-z_0)^n\qquad\text{和}\qquad\sum_{n=-\infty}^{-1}a_n(z-z_0)^n$$分别称为 $f$ 在其孤立奇点 $z_0$ 处 Laurent 展开式的**正则部分**和**主要部分**，简称 $f$ 在孤立奇点 $z_0$ 处的正则部分和主要部分。

**定理 4.18 (Laurent 判别法)** @138

设 $z_0$ 是 $f$ 的孤立奇点。

(1) $z_0$ 是 $f$ 的可去奇点的充要条件是 $f$ 在 $z_0$ 点的 Laurent 展开式的主要部分消失。

(2) $z_0$ 是 $f$ 的极点的充要条件是 $f$ 在 $z_0$ 点的 Laurent 展开式的主要部分只有有限多项。并且，如果是 $n$ 阶极点，则其主要部分为 $\sum\limits_{k=-n}^{-1}a_k(z-z_0)^k$，其中，$a_{-n}\neq0$。

(3) $z_0$ 是 $f$ 的本性奇点的充要条件是 $f$ 在 $z_0$ 点的 Laurent 展开式的主要部分有无限多项。

**例 4.10 (Laurent 展开举例)** @138

函数 $(\sin z)/z$ 在 $0$ 的 Laurent 展开式为$$\frac{\sin z}{z}=1-\frac{z^2}{3!}+\frac{z^4}{5!}-\cdots+\frac{z^{2n}}{(2n+1)!}+\cdots,$$其主部消失，$0$ 为可去奇点。函数 $1/(\mathrm{e}^z-1)$ 在 $0$ 的 Laurent 展开式为$$ \begin{aligned} \frac{1}{\mathrm{e}^z-1} &=\frac{1}{z+z^2/2!+\cdots+z^n/n!+\cdots}\\ &=\frac{1}{z}\,\frac{1}{1+z/2!+z^2/3!+\cdots}\\ &=\frac{1}{z}+1-\frac{z}{2}-\frac{z^2}{4}-\cdots, \end{aligned} $$其主部只有 $1$ 项，$0$ 为 $1$ 阶极点。函数 $\sin(1/z)$ 在 $0$ 的 Laurent 展开式为$$\sin\frac{1}{z}=\frac{1}{z}-\frac{1}{3!z^3}+\frac{1}{5!z^5}-\cdots,$$其主部有无限多项，$0$ 为本性奇点。

**定义 (无穷远孤立奇点)** @139

如果函数 $f$ 在 $\infty$ 的某个邻域内全纯，即存在 $R>0$ 使得 $f$ 在 $D^*(\infty,R)=\{z\in\mathbb{C}:|z|>R\}$ 内全纯，则称 $\infty$ 是 $f$ 的**孤立奇点**。等价地，$0$ 是函数 $g(z)=f(1/z)$ 的孤立奇点。按 $0$ 是 $g$ 的可去奇点、极点和本性奇点，分别称 $\infty$ 为 $f$ 的可去奇点、极点和本性奇点。即

(1) 如果 $\lim\limits_{z\to\infty}f(z)=a\in\mathbb{C}$，则称 $\infty$ 是 $f$ 的可去奇点；

(2) 如果 $\lim\limits_{z\to\infty}f(z)=\infty$，则称 $\infty$ 是 $f$ 的极点；

(3) 如果 $\lim\limits_{z\to\infty}f(z)$ 不存在，则称 $\infty$ 是 $f$ 的本性奇点。

**注 (无穷远处全纯与极点)** @139

如果 $\infty$ 是 $f$ 的可去奇点，补充定义 $f(\infty)=\lim\limits_{z\to\infty}f(z)$，此时，称 $f$ 在 $\infty$ 点全纯（此定义等价于 §2.4 中定义，即 $g(z)=f(1/z)$ 在 $0$ 点全纯）。由 Riemann 可去奇性定理，如果 $f$ 在 $\{|z|>R\}$ 全纯且有界，则 $\infty$ 是 $f$ 的可去奇点，从而 $f$ 在 $\infty$ 全纯。特别地，如果 $\infty$ 是 $f$ 的可去奇点，且 $f(\infty)=0$，则 $\infty$ 是 $f$ 的一个孤立零点，这在 §4.3 已经讨论过。

如果 $\infty$ 是 $f$ 的极点，那么 $0$ 是 $g(z)=f(1/z)$ 的极点，按极点分解，存在正整数 $n\ge1$ 使得 $g(z)=z^{-n}\tilde{\psi}(z)$，$\tilde{\psi}$ 在 $0$ 点全纯，且 $\tilde{\psi}(0)\neq0$。于是 $f$ 在 $\infty$ 处有分解式$$f(z)=z^n\psi(z),\tag{4.29}$$这里，$\psi(z)=\tilde{\psi}(1/z)$ 在 $\infty$ 全纯，且 $\psi(\infty)\neq0$。满足 (4.29) 时，称 $\infty$ 为 $f$ 的 $n$ 阶极点。

如果 $\infty$ 是 $f$ 的本性奇点，则关于本性奇点的 Weierstrass 定理也成立：任意 $w\in\mathbb{C}_\infty$ 都是 $f(z)$ 当 $z\to\infty$ 时的极限点。

**注 (无穷远处的 Laurent 展开)** @139

在 $\infty$ 的去心邻域 $D^*(\infty,R)$ 内，$f$ 也可以展开成 Laurent 级数$$f(z)=\sum_{n=-\infty}^{+\infty}b_nz^n,\qquad z\in D^*(\infty,R),$$称其为 $f$ 在 $\infty$ 处的 **Laurent 展开式**。分别将$$\sum_{n=-\infty}^{0}b_nz^n\qquad\text{和}\qquad\sum_{n=1}^{+\infty}b_nz^n$$称为 $f$ 在 $\infty$ 点的 Laurent 展开式的正则部分和主要部分。容易看出，$\infty$ 分别是 $f$ 的可去奇点、极点和本性奇点当且仅当 $f$ 在 $\infty$ 处的 Laurent 展开式的主要部分消失、只有有限多项和有无限多项。

**例 4.11 (多项式在无穷远)** @140

设 $p_n(z)=a_nz^n+a_{n-1}z^{n-1}+\cdots+a_1z+a_0$ 是 $n$ 次多项式（$n\ge1$，$a_n\neq0$），则 $\infty$ 是 $p_n$ 的孤立奇点。由于$$p_n(z)=z^n\Bigl(a_n+\frac{a_{n-1}}{z}+\cdots+\frac{a_0}{z^n}\Bigr)=z^n\psi(z),$$其中 $\lim\limits_{z\to\infty}\psi(z)=a_n\neq0$ 存在，在 $\infty$ 点全纯，故 $\infty$ 是 $p_n$ 的 $n$ 阶极点。事实上，多项式在 $\infty$ 点的 Laurent 展开式的主要部分为该多项式去掉常数项部分，由此也可得到 $\infty$ 是 $p_n(z)$ 的 $n$ 阶极点。

**例 4.12 (指数函数在无穷远)** @140

$\infty$ 是 $\mathrm{e}^z$ 的孤立奇点。取 $z=x\in\mathbb{R}$，当 $x\to+\infty$ 时，$\mathrm{e}^x\to+\infty$；当 $x\to-\infty$ 时，$\mathrm{e}^x\to0$。故 $\lim\limits_{z\to\infty}\mathrm{e}^z$ 不存在，$\infty$ 是 $\mathrm{e}^z$ 的本性奇点。又由于 $\mathrm{e}^z$ 的幂级数展开式$$\mathrm{e}^z=1+z+\frac{z^2}{2!}+\cdots+\frac{z^n}{n!}+\cdots$$也是 $\mathrm{e}^z$ 在 $\infty$ 有 Laurent 展开式，其主要部分有无限多项。也得到 $\infty$ 是 $\mathrm{e}^z$ 的本性奇点。

**注 (整函数与超越整函数)** @140

一般地，对整函数 $f$，$\infty$ 是其孤立奇点。如果 $\infty$ 不是 $f$ 的本性奇点，则 $f$ 必定是多项式。非多项式的整函数称为**超越整函数**。如 $\mathrm{e}^z$，$\cos z$ 等都是超越整函数。

#### 习题（p140–141）

**习题 1** @140

下列函数在 $\mathbb{C}$ 内是否有孤立奇点？若有给出其类型. 如果是极点，求出其阶及其 Laurent 展开式的主要部分.

(1) $z/(z^2-1)^2$，(2) $\tan z$，(3) $\log(1/z)$，这里 $\log$ 取定某个单值支，

(4) $(\mathrm{e}^z-1)/z$，(5) $z^2\sin(1/z)$，(6) $\frac{\log z}{(z-1)^2}$，这里 $\log$ 为对数的主值.

**习题 2** @140

设 $f(z)=\tan z$，设 $f(z)=f_1(z)+f_2(z)$ 是 $f(z)$ 在圆环 $\{3<|z|<4\}$ 上的 Laurent 分解，使得 $f_1(z)$ 在 $D(0,4)$ 上全纯，$f_2(z)$ 在 $\{3<|z|<+\infty\}$ 上全纯. 求 $f_2(z)$ 及其 Laurent 展开式的具体表达式.

**习题 3** @140

设 $z_0$ 是 $f(z)$ 的孤立奇点，但不是可去奇点，证明：$z_0$ 是 $\mathrm{e}^{f(z)}$ 的本性奇点.

**习题 4** @140

设 $f$ 在穿孔圆 $D^*(z_0,r)$ 上全纯，且存在 $D^*(z_0,r)$ 中点列 $(z_n)$ 使得 $\lim_{n\to+\infty}z_n\to z_0$ 且满足 $f(z_n)=0$，$n=1,2,\ldots$. 证明：若 $z_0$ 不是 $f$ 的本性奇点，那么 $f(z)\equiv0$. 举例说明如果 $z_0$ 是 $f$ 的本性奇点，则上述结论不真.

**习题 5** @140

设幂级数 $\sum_{n=0}^{+\infty}a_nz^n$ 的收敛半径为 $1$，其和函数为 $f$.

(1) 如果存在 $\theta_0\in[0,2\pi]$ 使得该幂级数在 $z_0=\mathrm{e}^{\mathrm{i}\theta_0}$ 处收敛，证明：对任意 $\theta\in[0,2\pi]$，$\lim_{r\to1^-}(1-r)f(r\mathrm{e}^{\mathrm{i}\theta})=0$，这里 $r\in(0,1)$.

(2) 如果和函数 $f$ 可以延拓为包含 $\overline{\mathbb{D}}$ 的某个区域上的半纯函数，且在单位圆周 $\mathbb{T}$ 上有一极点，证明：上述幂级数在 $\mathbb{T}$ 上每一点都发散.

**习题 6** @141

设函数 $f$ 在 $D(0,R)$ 上全纯，在 $D(0,R+\varepsilon)$ 上半纯，这里 $R,\varepsilon>0$. 如果 $f$ 在圆周 $C(0,R)$ 上有唯一极点 $z_0$，且在 $D(0,R)$ 上有幂级数展开式

$$f(z)=\sum_{k=0}^{+\infty}a_kz^k,\qquad z\in D(0,R),$$

证明：当 $k\to\infty$ 时，$a_k/a_{k+1}\to z_0$. (提示：首先考虑 $f(z)=1/(z-z_0)^n$.)

**习题 7** @141

设 $\mathbb{C}\setminus\{z_0\}$ 中点列 $(z_n)$ 收敛于 $z_0\in\mathbb{C}$，函数 $f$ 在 $z_0$ 的某个邻域内除了可能在点 $z_n$（$n=0,1,2,\ldots$）不全纯外全纯，证明：或者 $f$ 在 $z_0$ 的某个邻域内半纯，或者对任意 $c\in\mathbb{C}_\infty$，存在收敛于 $z_0$ 的点列 $(w_k)$，使得 $f(w_k)\to c$（$k\to\infty$）.

**习题 8** @141

设 $f=p/q$ 是有理函数，其中 $p,q$ 是没有非常数公因式的多项式，问 $\infty$ 是否是 $f$ 的孤立奇点，若是，是何种类型的孤立奇点？

**习题 9** @141

判断 $\infty$ 是否是下列函数的孤立奇点，若是，是何种类型的孤立奇点？若是极点，求出其 Laurent 展开式的主要部分.

(1) $(\mathrm{e}^z-1)/z$，(2) $z/\mathrm{e}^z$，(3) $z/(\mathrm{e}^z-1)$，(4) $z/\mathrm{e}^{1/z}$.

**习题 10** @141

如果 $f$ 是整函数，证明 $\infty$ 是 $f$ 的本性奇点的充要条件为 $f$ 是超越整函数.

**习题 11** @141

设 $z_1,z_2,\ldots,z_n\in\mathbb{C}$ 是 $n$ 个互不相同的点（$n\ge1$），$f$ 是 $\mathbb{C}\setminus\{z_1,z_2,\ldots,z_n\}$ 上的全纯函数. 证明：存在 $n+1$ 个整函数 $f_0,f_1,\ldots,f_n$ 满足 $f_1(0)=\cdots=f_n(0)=0$，且

$$f(z)=f_0(z)+\sum_{j=1}^{n}f_j\left(\frac{1}{z-z_j}\right).$$

### 4.6 Mittag-Leffler 定理（p141–147）

**定义 (半纯函数)** @141

区域上除了极点外都全纯的函数称为半纯函数（meromorphic function），半纯函数也即为区域 $\Omega\subset\mathbb{C}_\infty$ 到扩充复平面 $\mathbb{C}_\infty$ 的全纯映射。

**例 4.13 (半纯函数与有理函数)** @141

整个扩充复平面 $\mathbb{C}_\infty$ 上的半纯函数是有理函数。

**注 (部分分式分解)** @142

设 $f$ 是有理函数，$z_1,\dots,z_p$ 是它的全部有限极点，$P_j\bigl(1/(z-z_j)\bigr)$ 是 $f$ 在 $z_j$ 处 Laurent 展开式的主要部分，并记 $P(z)=P_\infty(z)+c$，其中 $P_\infty$ 来自 $f$ 在 $\infty$ 处 Laurent 展开式的主要部分（若 $f$ 在 $\infty$ 全纯则取 $P_\infty=0$），$c$ 为常数，则 $P(z)$ 为 $\mathbb{C}$ 上多项式，且有$$f(z)=\sum_{j=1}^{p}P_j\Bigl(\frac{1}{z-z_j}\Bigr)+P(z).$$上式称为有理函数 $f$ 的部分分式分解。

**定理 4.19 (Mittag-Leffler 定理)** @142

设 $\mathbb{C}$ 上半纯函数 $f$ 的极点为 $z_1,z_2,\cdots,z_n,\cdots$。又设 $P_n$，$n=1,2,\dots$，是多项式，使得 $P_n\Bigl(\dfrac{1}{z-z_n}\Bigr)$ 是 $f$ 在 $z_n$ 处 Laurent 展开式的主要部分。则存在多项式 $Q_n(z)$，$n=1,2,\dots$，以及整函数 $g(z)$ 使得$$f(z)=\sum_{n=1}^{+\infty}\left[P_n\Bigl(\frac{1}{z-z_n}\Bigr)-Q_n(z)\right]+g(z),\tag{4.30}$$其中，级数 $\displaystyle\sum_{n=1}^{+\infty}\left[P_n\Bigl(\frac{1}{z-z_n}\Bigr)-Q_n(z)\right]$ 在 $\mathbb{C}\setminus\{z_1,z_2,\cdots\}$ 上内闭一致收敛，且去掉第 $n$ 项后在点 $z_n$ 处也收敛。

**定理 4.20 (Mittag-Leffler 存在性)** @144

设 $(z_n)$ 是 $\mathbb{C}$ 中互不相同的点构成的点列，在 $\mathbb{C}$ 中没有极限点。又设 $P_n$ 是非常值多项式满足 $P_n(0)=0$，$n=1,2,\dots$。则存在 $\mathbb{C}$ 上半纯函数 $h$，使得 $h$ 恰好以 $z_n$ 为极点，$n=1,2,\dots$，且在 $z_n$ 处其 Laurent 展开式的主要部分是 $P_n\Bigl(\dfrac{1}{z-z_n}\Bigr)$。

**例 4.14 (正弦平方的部分分式)** @144

证明$$\frac{\pi^2}{\sin^2\pi z}=\sum_{n=-\infty}^{+\infty}\frac{1}{(z-n)^2}.\tag{4.32}$$

**例 4.15 (余切的部分分式)** @145

证明$$\pi\cot\pi z=\frac{1}{z}+\sum_{n=1}^{+\infty}\frac{2z}{z^2-n^2}.\tag{4.33}$$

**定理 4.21 (一般区域的情形)** @145

设 $(z_n)$ 是区域 $\Omega$ 中互不相同的点构成的点列，且在 $\Omega$ 内没有极限点。又设 $P_n$ 是非常值多项式满足 $P_n(0)=0$，$n=1,2,\dots$。则存在 $\Omega$ 上半纯函数 $h$，使得 $h$ 恰好以 $z_n$ 为极点，$n=1,2,\dots$，且在 $z_n$ 处其 Laurent 展开式的主要部分是 $P_n\Bigl(\dfrac{1}{z-z_n}\Bigr)$。

#### 习题（p147–148）

**习题 1** @147

证明 Euler 恒等式：

$$\sum_{n=1}^{+\infty}\frac{1}{n^2}=\frac{\pi^2}{6}.$$

**习题 2** @147

证明下列半纯函数的部分分式分解式：

(1) $\frac{\pi}{\sin\pi z}=\frac{1}{z}+\sum_{n=1}^{+\infty}(-1)^n\frac{2z}{z^2-n^2}$，(2) $\frac{z}{\mathrm{e}^z-1}=1-\frac{z}{2}+\sum_{n=1}^{+\infty}\frac{2z^2}{z^2+4\pi^2n^2}$.

**习题 3** @147

设 $f$ 是 $\mathbb{C}$ 上半纯函数，其所有的极点为 $z_1,z_2,\ldots,z_n,\ldots$，满足 $0\le|z_1|\le|z_2|\le\cdots\le|z_n|\le\cdots$，且每个极点都是单极点. 又存在正数序列 $\{r_m\}$ 使得 $z_m\to+\infty$（$m\to\infty$），且在 $\{|z|=r_m\}$ 上 $|f(z)|$ 有上界 $M$（与 $m$ 无关）. 证明：$f(z)$ 有部分分式展开式

$$f(z)=f(0)+\sum_{n=1}^{+\infty}a_n\left(\frac{1}{z-z_n}+\frac{1}{z_n}\right),$$

其中 $a_n$ 为 $f$ 在 $z_n$ 处的留数.

**习题 4** @147

设 $(z_n)$ 为 $\mathbb{C}$ 中互不相同的非零点组成的序列，满足 $\sum_{n=1}^{+\infty}|z_n|^{d+1}<+\infty$，这里 $d>1$ 是整数. 证明

$$f(z)=\sum_{n=1}^{+\infty}\left(\frac{1}{(z_n-z)^d}-\frac{1}{z_n^d}\right)$$

定义了 $\mathbb{C}$ 上的半纯函数，以 $z_n$ 为极点，且为 $d$ 阶极点，$n=1,2,\ldots$.

**习题 5** @147

(Weierstrass $\wp$ 函数) 设 $m,n\in\mathbb{Z}$，称形如 $m+\mathrm{i}n$ 的复数为 Gauss 整数，Gauss 整数全体 $\Lambda=\{\omega=m+\mathrm{i}n:m,n\in\mathbb{Z}\}$ 形成 $\mathbb{C}$ 中格点集. 证明

$$\wp(z)=\frac{1}{z^2}+\sum_{\omega\in\Lambda\setminus\{0\}}\left(\frac{1}{(z-\omega)^2}-\frac{1}{\omega^2}\right)$$

定义了 $\mathbb{C}$ 上的半纯函数，以 Gauss 整数为极点，且每个极点都是 $2$ 阶极点. 且是一个双周期函数：即 $\wp(z+1)=\wp(z)$，$\wp(z+\mathrm{i})=\wp(z)$（等价于对任意 $\omega\in\Lambda$，$\wp(z+\omega)=\wp(z)$）.

**习题 6** @147

构造单位圆 $\mathbb{D}$ 上半纯函数 $f$，使得其极点为 $(1-2^{-n})\mathrm{e}^{2k\pi\mathrm{i}/n}$，$1\le k\le n$，$n\ge1$，且极点都是单极点，极点处的留数等于 $1$.

**习题 7** @147

设 $(z_n)$ 是区域 $\Omega$ 中互不相同的点构成的点列，且在 $\Omega$ 内没有极限点. 又设 $\psi_n$ 在 $\Omega$ 内除 $z_n$ 点外全纯，且在 $z_n$ 处的 Laurent 展开式为

$$\psi_n(z)=\sum_{k=1}^{+\infty}\frac{a_{n,k}}{(z-z_n)^k},\qquad n=1,2,\ldots$$

证明：存在 $\Omega\setminus\{z_1,z_2,\ldots\}$ 上的全纯函数 $f$，使得 $f$ 在 $z_n$ 处的 Laurent 展开式的主要部分恰为 $\psi_n(z)$.

**习题 8** @148

设 $z_1,z_2$ 是区域 $\Omega$ 中两个不同点，函数 $\varphi_j$ 在 $\Omega$ 上除了 $z_j$ 点外全纯，在 $z_j$ 处有 Laurent 展开式

$$\varphi_j(z)=\sum_{n=-\infty}^{+\infty}a_{j,n}(z-z_j)^n,\qquad j=1,2.$$

证明：除非 $\varphi_1,\varphi_2$ 满足特定条件，一般情形下不存在 $\Omega$ 上除了 $z_1,z_2$ 外全纯，且在 $z_1,z_2$ 处的 Laurent 展开式分别是 $\varphi_1,\varphi_2$.

### 4.7 Weierstrass 因子分解定理（p148–156）

**注 (零点与极点的对偶)** @148

上一节的 Mittag-Leffler 定理说明，如果区域上给定极点及其阶，半纯函数总是存在的。对应地，可以考虑是否具有给定零点及其阶的全纯函数。

如果给定有限个互不相同的点 $z_1,z_2,\cdots,z_k$ 以及相应的正整数 $n_1,n_2,\cdots,n_k$，则多项式$$P(z)=(z-z_1)^{n_1}(z-z_2)^{n_2}\cdots(z-z_k)^{n_k}$$是以 $z_j$ 为 $n_j$ 阶零点的全纯函数，$j=1,2,\dots,k$。反之，非常值多项式也一定有如上因子分解。但对一般的非常值全纯函数，其可能有无穷多个零点，需要考虑无穷多个因子的乘积带来的收敛问题。

**定义 (无穷乘积)** @148

设 $(c_n)$ 是复数序列，将这无穷多个复数作形式上的乘积$$\prod_{n=1}^{+\infty}c_n=c_1c_2\cdots c_n\cdots,\tag{4.35}$$则称其为 $(c_n)$ 的无穷乘积。对给定的正整数 $n$，称 $\prod\limits_{j=1}^{n}c_j$ 为该无穷乘积的部分乘积。如果极限 $P=\lim\limits_{n\to+\infty}\prod\limits_{j=1}^{n}c_j$ 存在，称其为无穷乘积 (4.35) 的积，也记为 $\prod\limits_{n=1}^{+\infty}c_n$。

**定义 (无穷乘积的收敛性)** @149

如果存在正整数 $n_0$ 使得无穷乘积 $\prod\limits_{n=n_0}^{+\infty}c_n$ 的部分乘积序列收敛且极限非零，即极限$$\lim_{n\to+\infty}\prod_{j=n_0}^{n}c_j=\prod_{n=n_0}^{+\infty}c_n\neq0,$$则称无穷乘积 $\prod\limits_{n=1}^{+\infty}c_n$ 收敛。收敛时，其积为$$\prod_{n=1}^{+\infty}c_n=\prod_{n=1}^{n_0-1}c_n\cdot\prod_{n=n_0}^{+\infty}c_n=\prod_{j=1}^{n_0-1}c_j\cdot\lim_{n\to+\infty}\prod_{j=n_0}^{n}c_j.\tag{4.36}$$

**定理 4.22 (无穷乘积的基本性质)** @149

(1) 若无穷乘积 $\prod\limits_{n=1}^{+\infty}c_n$ 收敛，则 $\lim\limits_{n\to+\infty}c_n=1$；

(2) 若无穷乘积 $\prod\limits_{n=1}^{+\infty}c_n$ 收敛，则其积 $\prod\limits_{n=1}^{+\infty}c_n=0$ 当且仅当存在某个 $c_n=0$；

(3) 无穷乘积 $\prod\limits_{n=1}^{+\infty}c_n$ 收敛当且仅当存在 $n_0$，使得级数 $\sum\limits_{n=n_0}^{+\infty}\log c_n$ 收敛，其中 $\log c_n$ 为 $c_n$ 的对数主值。

**定义 (无穷乘积的绝对收敛)** @150

如果 $\sum\limits_{n=n_0}^{+\infty}\log c_n$ 绝对收敛，则称无穷乘积 $\prod\limits_{n=1}^{+\infty}c_n$ 绝对收敛。又级数 $\sum\limits_{n=n_0}^{+\infty}\log c_n$ 绝对收敛意味着收敛，按定理 4.22 之 (3)，绝对收敛的无穷级数也收敛。

因定理 4.22 之 (1)，通常记 $c_n=1+b_n$。那么，$\prod\limits_{n=1}^{+\infty}(1+b_n)$ 收敛意味着 $b_n\to0$。

**定理 4.23 (绝对收敛的判别)** @150

无穷乘积 $\prod\limits_{n=1}^{+\infty}(1+b_n)$ 绝对收敛当且仅当 $\sum\limits_{n=1}^{+\infty}b_n$ 绝对收敛，从而当且仅当 $\prod\limits_{n=1}^{+\infty}(1+|b_n|)$ 收敛。

**定义 (函数列无穷乘积)** @151

设 $(f_n)$ 是集合 $E\subset\mathbb{C}$ 上函数序列，如果对每个 $z\in E$，无穷乘积 $\prod\limits_{n=1}^{+\infty}f_n(z)$ 收敛，则称关于函数列 $(f_n)$ 的无穷乘积 $\prod\limits_{n=1}^{+\infty}f_n$ 在 $E$ 上收敛。收敛时，其积 $f=\prod\limits_{n=1}^{+\infty}f_n$ 是 $E$ 上函数。类似定义函数列无穷乘积的绝对收敛。

**定义 (内闭一致收敛)** @151

又设 $(f_n)$ 是区域 $\Omega$ 上全纯函数序列，如果对任意紧集 $K\subset\Omega$，存在正整数 $n_0$，使得极限 $\lim\limits_{n\to+\infty}\prod\limits_{j=n_0}^{n}f_j$ 在 $K$ 上一致收敛于函数 $g$，且 $g$ 在 $K$ 中没有零点，则称无穷乘积 $f=\prod\limits_{n=1}^{+\infty}f_n$ 在区域 $\Omega$ 上内闭一致收敛。

**定理 4.24 (无穷乘积的内闭一致收敛)** @151

设 $(f_n)$ 是区域 $\Omega$ 上全纯函数序列，每个 $f_n$ 都不恒为零。记 $g_n=1-f_n$，如果级数 $\sum\limits_{n=1}^{+\infty}|g_n|$ 在 $\Omega$ 上内闭一致收敛，那么，

(1) 无穷乘积 $\prod\limits_{n=1}^{+\infty}f_n$ 在 $\Omega$ 上内闭一致收敛于全纯函数 $f$。

(2) $f(z_0)=0$ 当且仅当存在某个因子 $f_n$ 使得 $f_n(z_0)=0$。并且，仅有有限多个因子以 $z_0$ 为零点。设以 $z_0$ 为零点的因子为 $f_{n_1},\dots,f_{n_k}$，其阶分别为 $m_1,\dots,m_k$，则 $z_0$ 是 $f$ 的 $m$ 阶零点，$m=m_1+\cdots+m_k$。

**定义 (Weierstrass 初等因子)** @152

称仅以 $1$ 为一阶零点的如下整函数$$E_0(z)=1-z,\qquad E_p(z)=(1-z)\exp\left(\sum_{n=1}^{p}\frac{z^n}{n}\right),\qquad p=1,2,\dots,\tag{4.39}$$为 Weierstrass 初等因子，简称初等因子。给定 $c\in\mathbb{C}^*$，则 $E_p(z/c)$ 是以 $c$ 为唯一一阶零点的整函数。

**引理 4.25 (初等因子的估计)** @152

对每个 $p\ge0$，初等因子 $E_p$ 满足$$|E_p(z)-1|\le|z|^{p+1},\qquad z\in\mathbb{D}.$$

**定理 4.26 (Weierstrass 乘积定理)** @153

设 $(z_n)$ 是穿孔复平面 $\mathbb{C}^*$ 中点列，使得 $|z_n|\to+\infty$，$n\to+\infty$。又设 $(p_n)$ 是自然数序列，使得级数$$\sum_{n=1}^{+\infty}\left(\frac{r}{|z_n|}\right)^{p_n+1}<+\infty\tag{4.40}$$对任意给定的 $r>0$ 成立。那么无穷乘积$$f(z)=\prod_{n=1}^{+\infty}E_{p_n}\left(\frac{z}{z_n}\right)\tag{4.41}$$在 $\mathbb{C}$ 上内闭一致收敛，定义了 $\mathbb{C}$ 上恰好以 $(z_n)$ 中点为所有零点的整函数，并且如果某个点在 $(z_n)$ 中出现 $m$ 次，则该点是 $f$ 的 $m$ 阶零点。

**注 (关于 $p_n$ 的选取)** @153

满足条件 (4.40) 的序列 $(p_n)$ 总是存在的。事实上，取 $p_n=n$ 即满足条件，但在很多情形，$p_n$ 可以取得比 $n$ 更小。如何选取合适的 $p_n$ 视具体问题而定。

**例 4.16 (以负整数为零点的整函数)** @153

求以负整数 $-1,-2,\dots$ 为一阶零点且没有其他零点的整函数。

解：此时，无穷乘积 $\prod\limits_{n=1}^{+\infty}\left(1+\dfrac{z}{n}\right)$ 对任意 $z\neq0$ 不收敛。但由于 $\sum\limits_{n=1}^{+\infty}\dfrac{1}{n^2}<+\infty$ 收敛，只要在 (4.40) 中取 $p_n=1$，则对任意 $r>0$，$$\sum_{n=1}^{+\infty}\left(\frac{r}{n}\right)^2=r^2\sum_{n=1}^{+\infty}\frac{1}{n^2}<+\infty.$$由定理 4.26，所求整函数为$$f(z)=\prod_{n=1}^{+\infty}E_1\left(\frac{z}{-n}\right)=\prod_{n=1}^{+\infty}\left(1+\frac{z}{n}\right)\mathrm{e}^{-z/n}.$$

**定理 4.27 (Weierstrass 因子分解定理)** @154

设 $f$ 是非常值整函数，又设 $(z_n)$ 是 $f$ 的非零零点序列（$m$ 阶零点在序列中重复出现 $m$ 次）。那么，存在整函数 $g$，自然数 $p$，以及自然数列 $(p_n)$，使得 $f$ 有如下因子分解$$f(z)=\mathrm{e}^{g(z)}z^p\prod_{n=1}^{+\infty}E_{p_n}\left(\frac{z}{z_n}\right).\tag{4.42}$$

**例 4.17 (正弦函数的乘积公式)** @154

证明$$\frac{\sin\pi z}{\pi z}=\prod_{n=1}^{+\infty}\left(1-\frac{z^2}{n^2}\right).\tag{4.43}$$

**定理 4.28 (一般区域上的零点构造)** @155

设 $(z_n)$ 是区域 $\Omega$ 中点列（同一个复数可重复出现），在 $\Omega$ 内没有极限点。则存在 $\Omega$ 上全纯函数 $f$，使得 $f$ 恰好以 $(z_n)$ 中点为零点，且若某个点在序列 $(z_n)$ 中出现 $m$ 次，则该点是 $f$ 的 $m$ 阶零点。

#### 习题（p155–156）

**习题 1** @155

证明：区域上任何半纯函数可以表示成两个全纯函数的商.

## 第5章 留数定理和辐角原理

### 5.1 留数和留数定理（p157–161）

**定义 (留数)** @157

设 $z_0$ 是函数 $f$ 的孤立奇点，即 $f$ 在 $z_0$ 的某个去心邻域 $D^*(z_0,\rho)$ 内全纯。称积分$$\frac{1}{2\pi\mathrm{i}}\int_{|z-z_0|=r}f(z)\mathrm{d}z,\qquad 0<r<\rho,\tag{5.1}$$为 $f$ 在 $z_0$ 点的留数，记为 $\operatorname{Res}(f,z_0)$。由定理 3.20，定义与 $r$ 的选取无关。

引入留数的原因之一是很多积分可以转换为留数的计算，在 Cauchy 积分公式的证明和习题 3.5 第 7 题中已经可以看到这个转换。一般地，有如下的留数定理：

**定理 5.1 (留数定理)** @157

设 $\Omega$ 是由分段光滑闭曲线 $\gamma$ 所围的有界区域，$f$ 在 $\overline{\Omega}$ 上除有限多个孤立奇点 $z_1,z_2,\dots,z_n\in\Omega$ 外全纯。那么$$\int_\gamma f(z)\mathrm{d}z=2\pi\mathrm{i}\sum_{j=1}^{n}\operatorname{Res}(f,z_j).$$

**注 (围道积分)** @157

留数定理中的积分通常称为围道积分，曲线 $\gamma$ 称为围道。留数定理表明，围道积分的计算可以转换为函数 $f$ 在围道所围的区域内孤立奇点处的留数的计算。而留数计算不必按定义计算积分，有一些简便计算方法。此时，可以回忆一下例 3.1 这个重要积分例子。

**注 (一般情形)** @158

因 $f$ 在 $D^*(z_0,\rho)$ 内全纯，有 Laurent 展开式$$f(z)=\sum_{n=-\infty}^{+\infty}a_n(z-z_0)^n.$$右端 Laurent 级数在圆周 $|z-z_0|=r$ 上一致收敛，$0<r<\rho$。代入 (5.1)，交换积分和求和次序并利用例 3.1 得到$$\operatorname{Res}(f,z_0)=\sum_{n=-\infty}^{+\infty}\frac{1}{2\pi\mathrm{i}}\int_{|z-z_0|=r}a_n(z-z_0)^n\mathrm{d}z=a_{-1}.\tag{5.2}$$即：函数 $f$ 在 $z_0$ 点的留数等于其在 $z_0$ 点的 Laurent 展开式中 $1/(z-z_0)$ 项的系数。

**例 5.1** @158

函数 $z\cos(1/z)$ 有孤立奇点 $0$，$z\cos(1/z)$ 在 $0$ 点的 Laurent 展开式为$$z\left(1-\frac{1}{2z^2}+\frac{1}{24z^4}-\cdots\right)=z-\frac{1}{2z}+\frac{1}{24z^3}-\cdots,$$因此，$\operatorname{Res}(z\cos(1/z),0)=-1/2$。

**注 (一阶极点)** @158

如果 $z_0$ 是函数 $f$ 的一阶极点，则$$f(z)=\frac{a_{-1}}{z-z_0}+a_0+a_1(z-z_0)+a_2(z-z_0)^2+\cdots,$$故$$a_{-1}=\lim_{z\to z_0}(z-z_0)f(z).$$因此，$$\operatorname{Res}(f,z_0)=\lim_{z\to z_0}(z-z_0)f(z)=(z-z_0)f(z)\Big|_{z=z_0}.\tag{5.3}$$

**例 5.2** @158

函数 $1/(z^2+1)$ 有一阶极点 $\pm\mathrm{i}$，在 $\mathrm{i}$ 点的留数为$$\operatorname{Res}\left(\frac{1}{z^2+1},\mathrm{i}\right)=\lim_{z\to\mathrm{i}}(z-\mathrm{i})\left(\frac{1}{z^2+1}\right)=\frac{1}{z+\mathrm{i}}\Big|_{z=\mathrm{i}}=\frac{1}{2\mathrm{i}}.$$

**注 (高阶极点)** @158

如果 $z_0$ 是 $f$ 的 $k$ 阶极点，则容易得$$\operatorname{Res}(f,z_0)=\lim_{z\to z_0}\frac{1}{(k-1)!}\frac{\mathrm{d}^{k-1}}{\mathrm{d}z^{k-1}}\left((z-z_0)^kf(z)\right).\tag{5.4}$$特别地，如果 $z_0$ 是 $f$ 的 $2$ 阶极点，则$$\operatorname{Res}(f,z_0)=\lim_{z\to z_0}\frac{\mathrm{d}}{\mathrm{d}z}\left((z-z_0)^2f(z)\right).\tag{5.5}$$

**例 5.3** @159

$$\operatorname{Res}\left(\frac{1}{(z^2+1)^2},\mathrm{i}\right)=\lim_{z\to\mathrm{i}}\frac{\mathrm{d}}{\mathrm{d}z}\left(\frac{(z-\mathrm{i})^2}{(z^2+1)^2}\right)=\frac{\mathrm{d}}{\mathrm{d}z}\frac{1}{(z+\mathrm{i})^2}\Big|_{z=\mathrm{i}}=\frac{1}{4\mathrm{i}}.$$

**注 (分母一阶零点)** @159

如果 $f(z)=P(z)/Q(z)$，$P(z)$，$Q(z)$ 在 $z_0$ 点全纯，$z_0$ 是 $Q(z)$ 的一阶零点，且 $P(z_0)\neq 0$，则 $z_0$ 是 $f$ 的一阶极点，$$\operatorname{Res}(f,z_0)=\lim_{z\to z_0}(z-z_0)\frac{P(z)}{Q(z)}=\frac{P(z_0)}{\lim\limits_{z\to z_0}\frac{Q(z)-Q(z_0)}{z-z_0}}=\frac{P(z_0)}{Q'(z_0)}.$$

**例 5.4** @159

$$\operatorname{Res}\left(\tan z,\frac{\pi}{2}\right)=\operatorname{Res}\left(\frac{\sin z}{\cos z},\frac{\pi}{2}\right)=\frac{\sin z}{(\cos z)'}\Big|_{z=\pi/2}=-1.$$

下面利用留数定理和留数计算来计算一些围道积分。

**例 5.5** @159

利用留数定理计算积分$$\int_{|z|=2}\frac{\mathrm{e}^{\pi z}-1}{z^2+1}\mathrm{d}z.$$解：由于被积函数$$\frac{\mathrm{e}^{\pi z}-1}{z^2+1}=\frac{\mathrm{e}^{\pi z}-1}{(z-\mathrm{i})(z+\mathrm{i})}$$在围道 $|z|=2$ 所围区域 $D(0,2)$ 内有两个孤立奇点 $\pm\mathrm{i}$，它们都是一阶极点，因此$$\operatorname{Res}\left(\frac{\mathrm{e}^{\pi z}-1}{z^2+1},\mathrm{i}\right)=\frac{\mathrm{e}^{\pi z}-1}{z+\mathrm{i}}\Big|_{z=\mathrm{i}}=\mathrm{i},\qquad \operatorname{Res}\left(\frac{\mathrm{e}^{\pi z}-1}{z^2+1},-\mathrm{i}\right)=\frac{\mathrm{e}^{\pi z}-1}{z-\mathrm{i}}\Big|_{z=-\mathrm{i}}=-\mathrm{i}.$$因此$$\int_{|z|=2}\frac{\mathrm{e}^{\pi z}-1}{z^2+1}\mathrm{d}z=2\pi\mathrm{i}\left(\operatorname{Res}\left(\frac{\mathrm{e}^{\pi z}-1}{z^2+1},\mathrm{i}\right)+\operatorname{Res}\left(\frac{\mathrm{e}^{\pi z}-1}{z^2+1},-\mathrm{i}\right)\right)=2\pi\mathrm{i}(\mathrm{i}-\mathrm{i})=0.$$

**注 (化为围道积分)** @159

有些积分可以转化为围道积分来计算。考虑圆周上的积分$$\int_{|z|=R}f(z)\mathrm{d}z,$$那么，$z=R\mathrm{e}^{\mathrm{i}\theta}=R(\cos\theta+\mathrm{i}\sin\theta)$，在此记号下，上述积分变为$$\int_0^{2\pi}f(R\mathrm{e}^{\mathrm{i}\theta})\mathrm{i}R\mathrm{e}^{\mathrm{i}\theta}\mathrm{d}\theta=\int_0^{2\pi}\varphi(\cos\theta,\sin\theta)\mathrm{d}\theta.$$反过来，具有上述形式的积分可以转化为圆周上的围道积分。

**例 5.6** @160

计算定积分$$\int_0^{2\pi}\frac{1}{a+\cos\theta}\mathrm{d}\theta,\qquad a>1.$$解：记 $z=\mathrm{e}^{\mathrm{i}\theta}$，则$$\cos\theta=\frac{\mathrm{e}^{\mathrm{i}\theta}+\mathrm{e}^{-\mathrm{i}\theta}}{2}=\frac{z+1/z}{2},\qquad \mathrm{d}\theta=\frac{\mathrm{d}\mathrm{e}^{\mathrm{i}\theta}}{\mathrm{i}\mathrm{e}^{\mathrm{i}\theta}}=\frac{\mathrm{d}z}{\mathrm{i}z}.$$代入所求积分得$$\int_0^{2\pi}\frac{1}{a+\cos\theta}\mathrm{d}\theta=\frac{2}{\mathrm{i}}\int_{|z|=1}\frac{1}{z^2+2az+1}\mathrm{d}z.$$由于 $z^2+2az+1$ 在单位圆 $\{|z|<1\}$ 内有唯一的零点 $z_0=-a+\sqrt{a^2-1}$，且是一阶零点。因此，$$\int_0^{2\pi}\frac{1}{a+\cos\theta}\mathrm{d}\theta=4\pi\operatorname{Res}\left(\frac{1}{z^2+2az+1},z_0\right)=\frac{2\pi}{\sqrt{a^2-1}}.$$

**定义 (无穷远点留数)** @160

无穷远点 $\infty$ 作为孤立奇点，也可以定义其留数：设 $f$ 在 $D^*(\infty,R)=\{|z|>R\}$ 全纯，称积分$$\int_{(|z|=r)^-}f(z)\mathrm{d}z=-\frac{1}{2\pi\mathrm{i}}\int_{|z|=r}f(z)\mathrm{d}z,\qquad r>R\tag{5.6}$$为 $f$ 在 $\infty$ 点的留数，记为 $\operatorname{Res}(f,\infty)$。这里，$(|z|=r)^-$ 表示顺时针定向的圆周 $|z|=r$。

**注 (无穷远留数的计算)** @160

如果 $f$ 在 $\{|z|>R\}$ 上的 Laurent 展开式为 $\sum\limits_{n=-\infty}^{+\infty}a_nz^n$，则$$\operatorname{Res}(f,\infty)=-\frac{1}{2\pi\mathrm{i}}\int_{|z|=r}f(z)\mathrm{d}z=-\sum_{n=-\infty}^{+\infty}\frac{a_n}{2\pi\mathrm{i}}\int_{|z|=r}z^n\mathrm{d}z=-a_{-1}.$$

**注 (两类留数的区别)** @160

注意：函数 $f$ 在孤立奇点 $z_0\in\mathbb{C}$ 处的留数是 $f$ 在 $z_0$ 点的 Laurent 展开式的主要部分的第一项系数 $a_{-1}$，而 $f$ 在孤立奇点 $\infty$ 处的留数不是其在 $\infty$ 点的 Laurent 展开的主要部分的第一项系数 $a_1$，仍然是 $1/z$ 的系数，但是取负号，即 $-a_{-1}$。

#### 习题（p160–161）

**习题 1** @160

计算下列函数在孤立奇点处的留数

(1) $\frac{1}{z^2+4}$，(2) $\frac{\sin z}{z^2}$，(3) $\frac{z}{\log z}$（$\log z$ 取主值），(4) $\frac{\cos z}{z^2}$，

(5) $\tan z$，(6) $\mathrm{e}^{1/z}$，(7) $\frac{\sqrt{z}}{1-\sqrt{z}}$（$\sqrt{z}$ 取主值），(8) $\sin^2\frac{1}{z}$.

**习题 2** @160

证明 (5.4).

**习题 3** @161

设 $P(z)$ 和 $Q(z)$ 是没有公共零点的多项式，且 $Q(z)$ 的零点 $z_1,z_2,\ldots,z_m$ 都是单零点，如果 $\deg P(z)<\deg Q(z)$（$\deg$ 表示多项式的次数），证明：有理函数 $P(z)/Q(z)$ 有部分分式分解

$$\frac{P(z)}{Q(z)}=\sum_{j=1}^{m}\frac{P(z_j)}{Q'(z_j)}\frac{1}{z-z_j}.$$

**习题 4** @161

利用留数定理计算积分:

(1) $\int_{|z|=2}\frac{z}{\cos z}\mathrm{d}z$，(2) $\int_{|z|=2}\frac{\mathrm{d}z}{(z-3)(z^5-1)}$，(3) $\int_{|z|=n\pi}\tan z\,\mathrm{d}z$（$n\in\mathbb{Z}$，$n>0$）.

**习题 5** @161

证明如下推广形式的留数定理：设 $f$ 在区域 $\Omega$ 上除有限个孤立奇点 $z_1,z_2,\ldots,z_k$ 外全纯，则对 $\Omega\setminus\{z_1,z_2,\ldots,z_k\}$ 中任一闭链 $\Gamma$，若 $\Gamma$ 在 $\Omega$ 中零调，则

$$\frac{1}{2\pi\mathrm{i}}\int_{\Gamma}f(z)\mathrm{d}z=\sum_{j=1}^{k}n(\Gamma,z_j)\operatorname{Res}(f,z_j).$$

**习题 6** @161

计算下列函数在 $\infty$ 处的留数（取合适的单值支）：

(1) $z^n\log\frac{z-1}{z+1}$，$z\in\mathbb{C}\setminus[-1,1]$，$n\in\mathbb{Z}$，(2) $\frac{z}{\sqrt{z^2-1}}$，$z\in\mathbb{C}\setminus[-1,1]$.

**习题 7** @161

设 $f$ 在扩充复平面 $\mathbb{C}_\infty$ 上除有限个孤立奇点外全纯，证明：$f$ 的所有留数之和等于 $0$.

**习题 8** @161

计算下列三角函数有理式的积分:

(1) $\int_0^{2\pi}\frac{\sin^2\theta}{a+\cos\theta}\mathrm{d}\theta$，$(a>1)$.

(2) $\int_0^{2\pi}\frac{\mathrm{d}\theta}{(a+b\cos\theta)^2}$，$(a>b>0)$.

(3) $\int_0^{2\pi}\frac{1-r^2}{1-2r\cos\theta+r^2}\mathrm{d}\theta$，$(0<r<1)$.

**习题 9** @161

证明:

$$\frac{1}{2\pi}\int_0^{2\pi}\cos^{2n}\theta\,\mathrm{d}\theta=\frac{(2n)!}{2^{2n}(n!)^2},\qquad n>0.$$

**习题 10** @161

利用 $\infty$ 处留数计算积分:

(1) $\frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\log\frac{z-1}{z+1}\mathrm{d}z$，被积函数在 $\mathbb{C}\setminus[-1,1]$ 全纯，取适当的单值支.

(2) $\frac{1}{2\pi\mathrm{i}}\int_{|z|=2}\frac{1}{(z^2+1)\sqrt{z^2+1}}\mathrm{d}z$，$\sqrt{z^2+1}$ 在 $\mathbb{C}\setminus[-\mathrm{i},\mathrm{i}]$ 上全纯，取适当单值支.

**习题 11** @161

通过在合适的围道上对 $\frac{\cot(\pi z)}{z^2+1}$ 积分，求 $\sum_{n=0}^{+\infty}\frac{1}{n^2+1}$. 又如何求 $\sum_{n=0}^{+\infty}(-1)^n\frac{1}{n^2+1}$？

**习题 12** @161

证明：$\mathbb{D}^*=\mathbb{C}\setminus\{0\}$ 上全纯函数 $f$ 有原函数的充要条件是 $\operatorname{Res}(f,0)=0$.

### 5.2 利用留数计算积分（p162–171）

留数定理的一个重要应用是可以将一些定积分通过构造恰当的围道转换为围道积分，从而可以通过计算留数求积分值。在下面的定理和例子中，函数 $f$ 总假定当 $x\in\mathbb{R}$ 时，$f(x)\in\mathbb{R}$。

**定理 5.2 (有理函数的积分)** @162

设 $f=P/Q$ 是有理函数，$P,Q$ 是两个没有公共零点的多项式，$\deg Q\ge\deg P+2$，且 $Q$ 在 $\mathbb{R}$ 上没有零点，则$$\int_{-\infty}^{+\infty}f(x)\,\mathrm{d}x=2\pi\mathrm{i}\sum_{j=1}^{n}\operatorname{Res}(f,z_j),\tag{5.7}$$其中 $z_1,\dots,z_n$ 是 $Q$ 在 $\mathbb{H}$ 中的零点。

**注 5.3 (定理条件的减弱)** @162

定理条件可减弱为：被积函数 $f$ 满足在 $\mathbb{H}$ 上除了 $z_1,\dots,z_n\in\mathbb{H}$ 外全纯，且 $\lim\limits_{z\to\infty}zf(z)=0$，则 (5.7) 仍成立。

**例 5.7 (计算 $\int_0^{+\infty}\frac{\mathrm{d}x}{1+x^4}$)** @163

利用留数计算定积分$$I=\int_0^{+\infty}\frac{1}{1+x^4}\,\mathrm{d}x.$$

解：因被积函数是偶函数，所求积分$$I=\frac{1}{2}\int_{-\infty}^{+\infty}\frac{1}{1+x^4}\,\mathrm{d}x,$$右端积分的被积函数 $1/(1+z^4)$ 满足定理 5.2 条件，在 $\mathbb{H}$ 上有除两个一阶极点 $\mathrm{e}^{\frac{\pi}{4}\mathrm{i}}$ 和 $\mathrm{e}^{\frac{3\pi}{4}\mathrm{i}}$ 外全纯，而$$\operatorname{Res}\left(\frac{1}{1+z^4},\mathrm{e}^{\frac{\pi}{4}\mathrm{i}}\right)=\left.\frac{1}{(1+z^4)'}\right|_{z=\mathrm{e}^{\frac{\pi}{4}\mathrm{i}}}=\frac{1}{4}\mathrm{e}^{-\frac{3\pi}{4}\mathrm{i}},$$$$\operatorname{Res}\left(\frac{1}{1+z^4},\mathrm{e}^{\frac{3\pi}{4}\mathrm{i}}\right)=\left.\frac{1}{(1+z^4)'}\right|_{z=\mathrm{e}^{\frac{3\pi}{4}\mathrm{i}}}=\frac{1}{4}\mathrm{e}^{-\frac{9\pi}{4}\mathrm{i}}=\frac{1}{4}\mathrm{e}^{-\frac{\pi}{4}\mathrm{i}}.$$因此，$$I=\frac{1}{2}\int_{-\infty}^{+\infty}\frac{1}{1+x^4}\,\mathrm{d}x=\pi\mathrm{i}\,\frac{\mathrm{e}^{-\frac{3\pi}{4}\mathrm{i}}+\mathrm{e}^{-\frac{\pi}{4}\mathrm{i}}}{4}=\frac{\pi}{2}\cos\frac{\pi}{4}=\frac{\sqrt{2}\pi}{4}.$$

**注 (对称性与四分之一圆围道)** @163

在上述例子中，利用了被积函数 $f(x)=1/(1+x^4)$ 是偶函数，故可将 $[0,+\infty)$ 上的积分化为 $(-\infty,+\infty)$ 上的积分，这是利用了 $f$ 的对称性 $f(-x)=f(x)$。而 $f$ 事实上具有更强的对称性：$f(\pm x)=f(\pm\mathrm{i}x)=f(x)$。由此，可以将定理 5.2 证明中上半圆区域修改为在第一象限内的 $1/4$ 圆区域，修改围道为 $C_R=[0,R]+\Gamma_R+[\mathrm{i}R,0]$，其中 $\Gamma_R$ 为第一象限内 $1/4$ 圆周。此时，只需要计算在第一象限内一个极点的留数。类似可推广到 $f$ 满足 $f(\omega^k z)=f(z)$，$k=1,2,\dots,n-1$，$\omega$ 为 $n$ 次单位根，则积分 $\int_0^{+\infty}f(x)\,\mathrm{d}x$ 可转化为围道取为顶角为 $2\pi/n$ 的扇形边界的围道积分，例如积分 $\int_0^{+\infty}\frac{1}{1+x^n}\,\mathrm{d}x$，$n\ge2$ 为正整数。

**引理 5.4 (Jordan 引理)** @163

对 $R>0$，$$\int_0^{\pi}\mathrm{e}^{-R\sin\theta}\,\mathrm{d}\theta\le\frac{\pi}{R}.$$

**定理 5.5 (有理函数与三角函数之积的积分)** @164

设 $f=P/Q$ 是有理函数，$P,Q$ 是两个没有公共零点的多项式，$\deg Q\ge\deg P+1$，且 $Q$ 在 $\mathbb{R}$ 上没有零点，则对 $\alpha>0$，有$$\int_{-\infty}^{+\infty}f(x)\mathrm{e}^{\mathrm{i}\alpha x}\,\mathrm{d}x=2\pi\mathrm{i}\sum_{j=1}^{n}\operatorname{Res}(f(z)\mathrm{e}^{\mathrm{i}\alpha z},z_j),\tag{5.9}$$其中 $z_1,\dots,z_n$ 是 $Q$ 在 $\mathbb{H}$ 中的零点。

利用$$\int_{-\infty}^{+\infty}f(x)\cos\alpha x\,\mathrm{d}x=\operatorname{Re}\int_{-\infty}^{+\infty}f(x)\mathrm{e}^{\mathrm{i}\alpha x}\,\mathrm{d}x,\tag{5.11}$$$$\int_{-\infty}^{+\infty}f(x)\sin\alpha x\,\mathrm{d}x=\operatorname{Im}\int_{-\infty}^{+\infty}f(x)\mathrm{e}^{\mathrm{i}\alpha x}\,\mathrm{d}x,$$可求得在定理条件下上面两式左端的积分。

**注 5.6 (定理条件的减弱)** @164

类似于注 5.3，定理条件可减弱为：被积函数 $f$ 满足在 $\mathbb{H}$ 上除了 $z_1,\dots,z_n\in\mathbb{H}$ 外全纯，且 $\lim\limits_{z\to\infty}f(z)=0$，则 (5.9) 仍成立。

**例 5.8 (计算 $\int_0^{+\infty}\frac{x\sin x}{1+x^2}\mathrm{d}x$)** @164

计算积分$$I=\int_0^{+\infty}\frac{x\sin x}{1+x^2}\,\mathrm{d}x.$$

解：由于被积函数是偶函数，$$I=\frac{1}{2}\int_{-\infty}^{+\infty}\frac{x\sin x}{1+x^2}\,\mathrm{d}x=\frac{1}{2}\operatorname{Im}\int_{-\infty}^{+\infty}\frac{x\mathrm{e}^{\mathrm{i}x}}{1+x^2}\,\mathrm{d}x.$$由于 $f(z)=z/(1+z^2)$ 满足定理 5.5 条件，在 $\mathbb{H}$ 上除极点 $\mathrm{i}$ 外全纯，因此，$$I=\frac{1}{2}\operatorname{Im}\left(2\pi\mathrm{i}\operatorname{Res}\left(\frac{z\mathrm{e}^{\mathrm{i}z}}{1+z^2},\mathrm{i}\right)\right)=\pi\operatorname{Re}\operatorname{Res}\left(\frac{z\mathrm{e}^{\mathrm{i}z}}{1+z^2},\mathrm{i}\right)=\pi\operatorname{Re}\left.\frac{z\mathrm{e}^{\mathrm{i}z}}{\mathrm{i}+z}\right|_{z=\mathrm{i}}=\frac{\pi}{2\mathrm{e}}.$$也可以利用 $\sin x=(\mathrm{e}^{\mathrm{i}x}-\mathrm{e}^{-\mathrm{i}x})/(2\mathrm{i})$ 得$$I=\frac{1}{2\mathrm{i}}\int_0^{+\infty}\frac{x(\mathrm{e}^{\mathrm{i}x}-\mathrm{e}^{-\mathrm{i}x})}{1+x^2}\,\mathrm{d}x=\frac{1}{2\mathrm{i}}\int_{-\infty}^{+\infty}\frac{x\mathrm{e}^{\mathrm{i}x}}{1+x^2}\,\mathrm{d}x=\pi\operatorname{Res}\left(\frac{z\mathrm{e}^{\mathrm{i}z}}{1+z^2},\mathrm{i}\right)=\frac{\pi}{2\mathrm{e}}.$$

**例 5.9 (计算 $\int_0^{+\infty}\frac{\sin x}{x}\mathrm{d}x$)** @165

计算积分$$I=\int_0^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x.$$

解：如果按 (5.11)，将积分写作$$I=\frac{1}{2}\int_{-\infty}^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x=\frac{1}{2}\operatorname{Im}\int_{-\infty}^{+\infty}\frac{\mathrm{e}^{\mathrm{i}x}}{x}\,\mathrm{d}x,$$则右端积分在 $0$ 点有一奇点，积分不收敛。此时 $f(z)=1/z$ 在实轴上有一个一阶极点 $z=0$，不满足定理 5.5 条件。

为此，将积分围道修改为 $C_{R,\varepsilon}$，如图：$C_{R,\varepsilon}=[\varepsilon,R]+\Gamma_R+[-R,-\varepsilon]+\gamma_\varepsilon^-$，其中 $\Gamma_R=R\mathrm{e}^{\mathrm{i}\theta}$ $(0\le\theta\le\pi)$，$\gamma_\varepsilon^-=\varepsilon\mathrm{e}^{\mathrm{i}(\pi-\theta)}$ $(0\le\theta\le\pi)$。因函数 $\mathrm{e}^{\mathrm{i}z}/z$ 在 $C_{R,\varepsilon}$ 所围闭区域上全纯，$$\int_{C_{R,\varepsilon}}\frac{\mathrm{e}^{\mathrm{i}z}}{z}\,\mathrm{d}z=\left(\int_{-R}^{-\varepsilon}+\int_{\varepsilon}^{R}\right)\frac{\mathrm{e}^{\mathrm{i}x}}{x}\,\mathrm{d}x+\int_{\Gamma_R}\frac{\mathrm{e}^{\mathrm{i}z}}{z}\,\mathrm{d}z+\int_{\gamma_\varepsilon^-}\frac{\mathrm{e}^{\mathrm{i}z}}{z}\,\mathrm{d}z=0.\tag{5.12}$$由 Jordan 引理，$$\lim_{R\to+\infty}\left|\int_{\Gamma_R}\frac{\mathrm{e}^{\mathrm{i}z}}{z}\,\mathrm{d}z\right|\le\lim_{R\to+\infty}\int_0^{\pi}\mathrm{e}^{-R\sin\theta}\,\mathrm{d}\theta\le\lim_{R\to+\infty}\frac{\pi}{R}=0.\tag{5.13}$$由于 $\mathrm{e}^{\mathrm{i}z}/z$ 在 $0$ 点的 Laurent 展开式的主要部分为 $1/z$，有 Laurent 分解 $\mathrm{e}^{\mathrm{i}z}/z=1/z+\varphi(z)$，其中 $\varphi$ 在 $0$ 点全纯。故对充分小的 $\varepsilon>0$ 时，$$\int_{\gamma_\varepsilon^-}\frac{\mathrm{e}^{\mathrm{i}z}}{z}\,\mathrm{d}z=\int_{\gamma_\varepsilon^-}\left(\frac{1}{z}+\varphi(z)\right)\mathrm{d}z=-\mathrm{i}\pi+\int_{\gamma_\varepsilon^-}\varphi(z)\,\mathrm{d}z.$$因 $\varphi(z)$ 在 $0$ 点全纯，意味着在 $0$ 的某个邻域内有界，即存在 $M>0,\varepsilon_0>0$ 使得 $|\varphi(z)|\le M$，$z\in D(0,\varepsilon_0)$。故当 $\varepsilon\to0$ 时，$$\left|\int_{\gamma_\varepsilon^-}\varphi(z)\,\mathrm{d}z\right|\le M\int_{\gamma_\varepsilon^-}|\mathrm{d}z|=\varepsilon\pi M\to0.$$因此，$$\lim_{\varepsilon\to0}\int_{\gamma_\varepsilon^-}\frac{\mathrm{e}^{\mathrm{i}z}}{z}\,\mathrm{d}z=-\mathrm{i}\pi.\tag{5.14}$$结合 (5.12)–(5.14) 得$$\mathrm{P.V.}\int_{-\infty}^{+\infty}\frac{\mathrm{e}^{\mathrm{i}x}}{x}\,\mathrm{d}x=\lim_{\substack{R\to+\infty\\ \varepsilon\to0}}\left(\int_{-R}^{-\varepsilon}+\int_{\varepsilon}^{R}\right)\frac{\mathrm{e}^{\mathrm{i}x}}{x}\,\mathrm{d}x=-\lim_{R\to+\infty}\int_{\Gamma_R}\frac{\mathrm{e}^{\mathrm{i}z}}{z}\,\mathrm{d}z-\lim_{\varepsilon\to0}\int_{\gamma_\varepsilon^-}\frac{\mathrm{e}^{\mathrm{i}z}}{z}\,\mathrm{d}z=\mathrm{i}\pi,$$这里 $\mathrm{P.V.}$ 表示 Cauchy 主值积分。于是$$I=\frac{1}{2}\int_{-\infty}^{+\infty}\frac{\sin x}{x}\,\mathrm{d}x=\frac{1}{2}\operatorname{Im}\left(\mathrm{P.V.}\int_{-\infty}^{+\infty}\frac{\mathrm{e}^{\mathrm{i}x}}{x}\,\mathrm{d}x\right)=\frac{\pi}{2}.$$对于被积函数在实轴上有一阶极点的情形，都可用类似方法计算其 Cauchy 主值积分。

**定理 5.7 (含 $x^\alpha$ 因子的积分)** @166

设 $f=P/Q$ 是有理函数，$P,Q$ 是两个没有公共零点的多项式，$\deg Q\ge\deg P+2$，且 $Q$ 在正实轴上没有零点，$0$ 是 $Q$ 的至多一阶零点。则对 $0<\alpha<1$，$$\int_0^{+\infty}f(x)x^\alpha\,\mathrm{d}x=\frac{2\pi\mathrm{i}}{1-\mathrm{e}^{\mathrm{i}2\pi\alpha}}\sum_{j=1}^{n}\operatorname{Res}(f(z)z^\alpha,z_j),\tag{5.15}$$其中 $z_1,\dots,z_n$ 为 $Q$ 在 $\mathbb{C}\setminus[0,+\infty)$ 中的零点，$z^\alpha$ 在 $\mathbb{C}\setminus[0,+\infty)$ 上取单值支，使得 $z=x$ 位于 $(0,+\infty)$ 上沿时，$z^\alpha=x^\alpha>0$。

**例 5.10 (计算 $\int_0^{+\infty}\frac{x^\alpha}{(1+x)^2}\mathrm{d}x$)** @167

计算定积分$$\int_0^{+\infty}\frac{x^\alpha}{(1+x)^2}\,\mathrm{d}x,\qquad 0<\alpha<1.$$

解：被积函数满足定理 5.7 条件，$f(z)=z^\alpha/(1+z)^2$ 在 $\mathbb{C}\setminus[0,+\infty)$ 有唯一的极点 $-1$，这是一个二阶极点，$$\operatorname{Res}\left(\frac{z^\alpha}{(1+z)^2},-1\right)=(z^\alpha)'\Big|_{z=-1}=\alpha\left.\frac{z^\alpha}{z}\right|_{z=-1}=-\alpha\mathrm{e}^{\mathrm{i}\pi\alpha}.$$因此$$\int_0^{+\infty}\frac{x^\alpha}{(1+x)^2}\,\mathrm{d}x=\frac{-\mathrm{i}2\pi\alpha\mathrm{e}^{\mathrm{i}\pi\alpha}}{1-\mathrm{e}^{\mathrm{i}2\pi\alpha}}=\frac{\pi\alpha}{\sin\pi\alpha}.$$

**注 5.8 (定理条件的减弱)** @167

类似于注 5.3，定理条件可减弱为：被积函数 $f$ 满足在 $\mathbb{C}^*$ 上除了 $z_1,\dots,z_n\in\mathbb{C}\setminus[0,+\infty)$ 外全纯，$0$ 是 $f$ 的至多一阶极点，且 $\lim\limits_{z\to\infty}zf(z)=0$，则 (5.15) 仍成立。

**注 (对数因子与围道)** @168

考虑形如 $\int_0^{+\infty}f(x)\,\mathrm{d}x$ 的积分，如果 $f$ 具有某种对称性，如偶函数，则化为上半圆或者扇形边界作为围道的围道积分，见定理 5.2。但如果没有这种对称性，则可对被积函数乘以对数函数，利用对数函数多值性和上一定理中围道积分来计算。

**定理 5.9 (含对数因子的积分)** @168

设 $f=P/Q$ 是有理函数，$P,Q$ 是两个没有公共零点的多项式，$\deg Q\ge\deg P+2$，且 $Q$ 在正实轴上没有零点，$0$ 是 $Q$ 的至多一阶零点。则$$\int_0^{+\infty}f(x)\,\mathrm{d}x=-\sum_{j=1}^{n}\operatorname{Res}(f(z)\log z,z_j),\tag{5.17}$$其中 $z_1,\dots,z_n$ 是 $Q$ 在 $\mathbb{C}\setminus[0,+\infty)$ 中的零点，$\log z$ 在 $\mathbb{C}\setminus[0,+\infty)$ 上取单值支，使得当 $z=x$ 位于 $(0,+\infty)$ 的上沿时，$\log z=\ln x$。

**例 5.11 (计算 $\int_0^{+\infty}\frac{x}{1+x^3}\mathrm{d}x$)** @168

计算积分$$\int_0^{+\infty}\frac{x}{1+x^3}\,\mathrm{d}x.$$

解：被积函数 $f(x)=x/(1+x^3)$ 满足定理 5.9 条件，且在 $\mathbb{C}\setminus[0,+\infty)$ 内有三个一阶极点 $-1,\mathrm{e}^{\pm\pi\mathrm{i}/3}$，且$$\operatorname{Res}\left(\frac{z}{1+z^3}\log z,-1\right)=\left.\frac{1}{3z}\log z\right|_{z=-1}=-\frac{\pi\mathrm{i}}{3},$$$$\operatorname{Res}\left(\frac{z}{1+z^3}\log z,\mathrm{e}^{\pi\mathrm{i}/3}\right)=\left.\frac{1}{3z}\log z\right|_{z=\mathrm{e}^{\pi\mathrm{i}/3}}=\frac{1}{3\mathrm{e}^{\pi\mathrm{i}/3}}\frac{\pi\mathrm{i}}{3}=\frac{\pi\mathrm{i}}{9}\mathrm{e}^{-\pi\mathrm{i}/3},$$$$\operatorname{Res}\left(\frac{z}{1+z^3}\log z,\mathrm{e}^{-\pi\mathrm{i}/3}\right)=\left.\frac{1}{3z}\log z\right|_{z=\mathrm{e}^{-\pi\mathrm{i}/3}}=\frac{1}{3\mathrm{e}^{-\pi\mathrm{i}/3}}\frac{5\pi\mathrm{i}}{3}=\frac{5\pi\mathrm{i}}{9}\mathrm{e}^{\pi\mathrm{i}/3}.$$因此$$\int_0^{+\infty}\frac{x}{1+x^3}\,\mathrm{d}x=-\left(-\frac{\pi\mathrm{i}}{3}+\frac{\pi\mathrm{i}}{9}\mathrm{e}^{-\pi\mathrm{i}/3}+\frac{5\pi\mathrm{i}}{9}\mathrm{e}^{\pi\mathrm{i}/3}\right)=\frac{\sqrt{3}\pi}{9}.$$和前面的注一样，$f$ 也未必一定要求是有理函数。

**例 5.12 (计算 $\int_0^{+\infty}\frac{\ln x}{x^2+1}\mathrm{d}x$)** @169

计算积分$$\int_0^{+\infty}\frac{\ln x}{x^2+1}\,\mathrm{d}x.$$

解：此时，可以考虑函数 $\dfrac{\log z}{z^2+1}\log z=\dfrac{\log^2 z}{z^2+1}$ 在 $\mathbb{C}\setminus[0,+\infty)$ 上的单值支，单值支取法和定理 5.9 相同。

对 $0<\varepsilon<R<+\infty$，作定理 5.7 证明中的围道 $C_{R,\varepsilon}$，则$$\begin{aligned}\int_{C_{R,\varepsilon}}\frac{\log^2 z}{z^2+1}\,\mathrm{d}z&=\int_{\varepsilon}^{R}\frac{\ln^2 x}{x^2+1}\,\mathrm{d}x+\int_{\Gamma_R}\frac{\log^2 z}{z^2+1}\,\mathrm{d}z\\&\quad+\int_{R}^{\varepsilon}\frac{(\ln x+\mathrm{i}2\pi)^2}{x^2+1}\,\mathrm{d}x+\int_{\gamma_\varepsilon^-}\frac{\log^2 z}{z^2+1}\,\mathrm{d}z\\&=-4\pi\mathrm{i}\int_{\varepsilon}^{R}\frac{\ln x}{x^2+1}\,\mathrm{d}x+4\pi^2\int_{\varepsilon}^{R}\frac{1}{x^2+1}\,\mathrm{d}x\\&\quad+\int_{\Gamma_R}\frac{\log^2 z}{z^2+1}\,\mathrm{d}z+\int_{\gamma_\varepsilon^-}\frac{\log^2 z}{z^2+1}\,\mathrm{d}z.\end{aligned}\tag{5.19}$$类似地，可验证$$\lim_{R\to+\infty}\int_{\Gamma_R}\frac{\log^2 z}{z^2+1}\,\mathrm{d}z=0,\qquad \lim_{\varepsilon\to0}\int_{\gamma_\varepsilon^-}\frac{\log^2 z}{z^2+1}\,\mathrm{d}z=0.$$在 (5.19) 中令 $R\to+\infty$，$\varepsilon\to0$，并由留数定理得$$\begin{aligned}\int_0^{+\infty}\frac{\ln x}{x^2+1}\,\mathrm{d}x&=-\mathrm{i}\pi\int_0^{+\infty}\frac{1}{x^2+1}\,\mathrm{d}x-\frac{1}{2}\left(\operatorname{Res}\left(\frac{\log^2 z}{z^2+1},\mathrm{i}\right)+\operatorname{Res}\left(\frac{\log^2 z}{z^2+1},-\mathrm{i}\right)\right)\\&=-\frac{\pi^2}{2}\mathrm{i}-\frac{1}{2}\left(\frac{\mathrm{i}\pi^2}{4}-\frac{\mathrm{i}9\pi^2}{4}\right)=-\frac{\pi^2}{2}\mathrm{i}+\frac{\pi^2}{2}\mathrm{i}=0.\end{aligned}$$本例中，基于 $1/(x^2+1)$ 是偶函数，还可以用以下相对简便的方法计算。作例 5.9 中的围道 $C_{R,\varepsilon}$ 并对 $\dfrac{\log z}{z^2+1}$ 作围道积分（$\log z$ 取同样的单值支），利用留数定理并令 $R\to+\infty$，$\varepsilon\to0$ 可得$$\int_0^{+\infty}\frac{\ln x}{x^2+1}\,\mathrm{d}x=-\frac{\pi\mathrm{i}}{2}\int_0^{+\infty}\frac{1}{x^2+1}\,\mathrm{d}x+\pi\mathrm{i}\operatorname{Res}\left(\frac{\log z}{z^2+1},\mathrm{i}\right)=-\frac{\pi^2}{4}\mathrm{i}+\frac{\pi^2}{4}\mathrm{i}=0.$$

**注 (有限区间上的积分)** @170

此处仅通过例子说明如何求有限区间上的定积分，读者可通过例子获得一般方法。

**例 5.13 (计算 $\int_0^1\frac{\mathrm{d}x}{\sqrt{x(1-x)}}$)** @170

计算积分$$\int_0^1\frac{1}{\sqrt{x(1-x)}}\,\mathrm{d}x.$$

解：函数 $\sqrt{z(z-1)}$ 在 $\mathbb{C}\setminus[0,1]$ 上可以取到单值支，使得当 $z=x>1$ 时，$\sqrt{x(x-1)}>0$。此时，当 $x$ 在 $[0,1]$ 的上沿时，$\sqrt{z(z-1)}|_{z=x}=\mathrm{i}\sqrt{x(1-x)}$；当 $x\in[0,1]$ 的下沿时，$\sqrt{z(1-z)}|_{z=x}=-\mathrm{i}\sqrt{x(1-x)}$。在取定这个单值支后，$1/\sqrt{z(z-1)}$ 在 $\mathbb{C}\setminus[0,1]$ 全纯。

作围道 $C_{R,\varepsilon}$ 如图，$C_{R,\varepsilon}=[\varepsilon,1-\varepsilon]+\gamma_{1,\varepsilon}+[\varepsilon,1-\varepsilon]^-+\gamma_{0,\varepsilon}+\Gamma_R$，其中 $\gamma_{1,\varepsilon}=1+\varepsilon\mathrm{e}^{-\mathrm{i}\theta}$ $(-\pi\le\theta\le\pi)$，$\gamma_{0,\varepsilon}=\varepsilon\mathrm{e}^{\mathrm{i}(2\pi-\theta)}$ $(0\le\theta\le2\pi)$，$\Gamma_R=R\mathrm{e}^{\mathrm{i}\theta}$ $(0\le\theta\le2\pi)$。那么，$$\begin{aligned}\int_{C_{R,\varepsilon}}\frac{1}{\sqrt{z(z-1)}}\,\mathrm{d}z&=\int_{\varepsilon}^{1-\varepsilon}\frac{1}{\mathrm{i}\sqrt{x(1-x)}}\,\mathrm{d}x+\int_{\gamma_{1,\varepsilon}}\frac{1}{\sqrt{z(z-1)}}\,\mathrm{d}z\\&\quad+\int_{1-\varepsilon}^{\varepsilon}\frac{1}{-\mathrm{i}\sqrt{x(1-x)}}\,\mathrm{d}x+\int_{\gamma_{0,\varepsilon}}\frac{1}{\sqrt{z(z-1)}}\,\mathrm{d}z\\&\quad+\int_{\Gamma_R}\frac{1}{\sqrt{z(z-1)}}\,\mathrm{d}z=0.\end{aligned}\tag{5.20}$$容易得，当 $\varepsilon\to0$ 时，$$\left|\int_{\gamma_{1,\varepsilon}}\frac{1}{\sqrt{z(z-1)}}\,\mathrm{d}z\right|,\ \left|\int_{\gamma_{0,\varepsilon}}\frac{1}{\sqrt{z(z-1)}}\,\mathrm{d}z\right|\le\frac{2\pi\varepsilon^{1/2}}{\sqrt{1-\varepsilon}}\to0.$$由于 $1/\sqrt{z(z-1)}$ 在 $\infty$ 点有 Laurent 展开式$$\frac{1}{\sqrt{z(z-1)}}=\frac{1}{z\sqrt{1-1/z}}=\frac{1}{z}+\frac{1}{2z^2}+\cdots,$$得$$\int_{C_{R,\varepsilon}}\frac{1}{\sqrt{z(z-1)}}\,\mathrm{d}z=-2\pi\mathrm{i}\operatorname{Res}\left(\frac{1}{\sqrt{z(z-1)}},\infty\right)=2\pi\mathrm{i}.$$在 (5.20) 中令 $R\to+\infty$，$\varepsilon\to0$ 得$$\int_0^1\frac{1}{\sqrt{x(1-x)}}\,\mathrm{d}x=\frac{1}{2\mathrm{i}}2\pi\mathrm{i}=\pi.$$

#### 习题（p170–172）

**习题 1** @170

利用留数计算下列积分:

(1) $\int_0^{+\infty}\frac{\mathrm{d}x}{(x^2+a^2)^2}$，$(a>0)$，(2) $\int_0^{+\infty}\frac{\mathrm{d}x}{(x^2+1)^n}$，($n\ge2$ 自然数)，

(3) $\int_0^{+\infty}\frac{\mathrm{d}x}{x^n+1}$，($n\ge2$ 自然数)，(4) $\int_0^{+\infty}\frac{\cos x}{(x^2+1)^2}\mathrm{d}x$，

(5) $\int_0^{+\infty}\frac{\sin x}{x(x^2+1)}\mathrm{d}x$，(6) $\int_0^{+\infty}\frac{\cos 2ax-\cos 2bx}{x^2}\mathrm{d}x$ $(a,b>0)$

(7) $\int_0^{+\infty}\frac{\sin^2 x}{x^2+1}\mathrm{d}x$.

**习题 2** @171

利用留数计算下列积分:

(1) $\int_0^{+\infty}\frac{x^{-\alpha}}{1+x}\mathrm{d}x$ $(0<\alpha<1)$，(2) $\int_0^{+\infty}\frac{1}{1+x^b}\mathrm{d}x$ $(b>1)$，

(3) $\int_{-\infty}^{\infty}\frac{\mathrm{e}^{px}}{(1+\mathrm{e}^{2x})^2}\mathrm{d}x$，$(0<p<2)$，(4) $\int_0^{+\infty}\frac{x\,\mathrm{d}x}{(x^2+1)(x+1)}$，

(5) $\int_0^{+\infty}\frac{\ln x}{x^n+1}\mathrm{d}x$，($n\ge2$ 自然数)，(6) $\int_{-1}^{1}\frac{\sqrt{1-x^2}}{1+x^2}\mathrm{d}x$，

(7) $\int_0^{+\infty}\frac{\ln x}{x^\alpha(1+x)}\mathrm{d}x$，$(0<\alpha<1)$，(8) $\int_0^1\frac{1}{\sqrt[3]{1-x^3}}\mathrm{d}x$.

**习题 3** @171

选取适当的围道（第一象限 $1/4$ 圆环边界），利用留数定理证明：对 $0<a<1$，

$$\int_0^{+\infty}x^{a-1}\cos x\,\mathrm{d}x=\Gamma(a)\cos(\pi a/2),\qquad \int_0^{+\infty}x^{a-1}\sin x\,\mathrm{d}x=\Gamma(a)\sin(\pi a/2),$$

其中 $\Gamma(a)=\int_0^{+\infty}t^{a-1}\mathrm{e}^{-t}\mathrm{d}t$ 为 $\Gamma$-函数.

**习题 4** @171

选取适当的围道（顶角为 $\pi/4$ 的扇形边界），利用留数定理证明：

$$\int_0^{+\infty}\cos(x^2)\mathrm{d}x=\int_0^{+\infty}\sin(x^2)\mathrm{d}x=\frac{\sqrt{\pi}}{2\sqrt{2}}.$$

**习题 5** @171

选取合适的围道计算定积分

$$\int_0^{+\infty}\frac{\sin x}{\sinh x}\mathrm{d}x.$$

**习题 6** @171

选取合适的围道和被积函数，利用留数计算下列积分：

$$\int_0^{+\infty}\frac{\mathrm{d}x}{(x+a)(\ln^2 x+\pi^2)},\qquad (a>0).$$

**习题 7** @172

设 $f=P/Q$ 是有理函数，$Q$ 在 $\mathbb{C}$ 内的零点为 $z_1,\ldots,z_n$，且在区间 $[a,b]$ 上没有零点（$-\infty<a<b<+\infty$），证明

$$\int_a^b f(x)\mathrm{d}x=\sum_{j=1}^{n}\operatorname{Res}\left(f(z)\log\frac{z-b}{z-a},z_j\right)+\operatorname{Res}\left(f(z)\log\frac{z-b}{z-a},\infty\right),$$

其中 $\log\frac{z-b}{z-a}$ 在 $\mathbb{C}\setminus[a,b]$ 上取单值支，使得当 $x\in(b,+\infty)$ 时，$\log\frac{x-b}{x-a}>0$.

### 5.3 辐角原理（p172–178）

**定义 (绕数的辐角表示)** @172

考虑 $f(z)=z^n$，$n\neq 0$。$0$ 是 $f(z)$ 的零点或极点，当 $z$ 沿闭曲线 $\gamma:|z|=r$ 绕一周时，其像 $w=f(z)$ 绕 $0$ 点 $n$ 周，所绕周数恰好等于零点的阶数（或者极点阶数的相反数）。又例如 $f(z)=z(z-1)$，如果 $z$ 沿圆周 $\gamma:|z|=2$ 绕一周，则 $w=f(z)$ 绕原点 $0$ 二周，也恰好等于 $f(z)$ 在 $\gamma$ 内部的零点个数。

设 $\gamma$ 是闭曲线，其参数表示为 $\gamma(t)$，$t\in[a,b]$，函数 $f$ 在包含 $\gamma$ 的某个区域上全纯，且 $f(z)\neq 0$，$z\in\gamma$。则当 $z$ 沿 $\gamma$ 逆时针绕一周时，$w=f(z)$ 绕原点的周数就是辐角 $\arg f(z)$ 当 $z$ 沿 $\gamma$ 绕一周时的连续改变量的 $1/2\pi$，也即像曲线 $\Gamma=f(\gamma)$ 关于原点 $0$ 的绕数：$$n(\Gamma,0)=\frac{1}{2\pi}\Delta_\Gamma\arg w=\frac{1}{2\pi}\Delta_\gamma\arg f(z).$$由绕数的积分表示，其像曲线 $\Gamma=f(\gamma)$ 关于原点的绕数$$n(\Gamma,0)=\frac{1}{2\pi\mathrm{i}}\int_\Gamma\frac{1}{w}\,\mathrm{d}w=\frac{1}{2\pi\mathrm{i}}\int_\gamma\frac{f'(z)}{f(z)}\,\mathrm{d}z.\tag{5.21}$$

**定义 (计重数的零点与极点)** @172

若函数 $f$ 是区域 $\Omega$ 内半纯函数，只有有限多个零点，如果一个 $k$ 阶零点算 $k$ 个零点，则称在计算零点个数时是计重数的。即若 $f$ 在 $\Omega$ 内所有互不相同的零点为 $z_1,\dots,z_n$，其阶分别为 $k_1,\dots,k_n$，则 $f$ 在 $\Omega$ 内计重数的零点个数为 $N=\sum\limits_{j=1}^{n}k_j$，而 $n$ 是不计重数的零点个数。类似有计重数的极点个数和不计重数的极点个数。本节以下所述零点和极点个数都是指计重数的个数。

**定理 5.10 (辐角原理)** @172

设 $\Omega$ 是由分段光滑简单闭曲线 $\gamma$ 所围区域，$f$ 是 $\overline{\Omega}$ 上半纯函数，且在 $\partial\Omega=\gamma$ 上没有零点和极点，则 $f$ 在 $\Omega$ 内计重数的零点个数 $N_0$ 和计重数的极点个数 $N_\infty$ 之差等于 $\gamma$ 的像 $\Gamma=f(\gamma)$ 关于原点的绕数。即$$n(\Gamma,0)=\frac{1}{2\pi\mathrm{i}}\int_\gamma\frac{f'(z)}{f(z)}\,\mathrm{d}z=N_0-N_\infty.\tag{5.22}$$

**例 5.14 (代数基本定理)** @173

设 $p(z)=a_nz^n+a_{n-1}z^{n-1}+\cdots+a_1z+a_0$ 是 $n$ 次多项式，其中 $n\geq 1$，$a_n\neq 0$。证明：$p$ 在 $\mathbb{C}$ 内恰好有 $n$ 个零点。

这就是代数基本定理。证明的思路是对充分大的圆周 $\gamma:|z|=R$ 计算 $p(\gamma)$ 关于原点的绕数：当 $|z|\to+\infty$ 时 $p(z)=z^n\varphi(z)$，其中 $\varphi(z)\to a_n\neq 0$，故 $\Delta_\gamma\arg\varphi(z)=0$，从而 $n(p(\gamma),0)=n$，再由辐角原理得 $p$ 在 $|z|<R$ 内恰有 $n$ 个零点（计重数）。

**例 5.15 (多项式零点个数)** @174

求多项式 $p(z)=z^8+4z^4+z+1$ 在 (1) 单位圆和 (2) 第一象限内的零点个数。

解：(1) 将 $p(z)$ 改写为$$p(z)=z^4\Bigl(z^4+4+\frac{1}{z^3}+\frac{1}{z^4}\Bigr),$$记 $\varphi(z)=z^4+4+z^{-3}+z^{-4}$，并记 $\gamma$ 为单位圆周 $\gamma(t)=\mathrm{e}^{\mathrm{i}t}$，$t\in[0,2\pi]$，则当 $z\in\gamma$，即 $|z|=1$ 时，$|\varphi(z)-4|\leq |z|^4+1/|z|^3+1/|z|^4=3$，这意味着 $\varphi(\gamma)\in D(4,3)$，故 $n(\varphi(\gamma),0)=0$。记 $\Gamma=p(\gamma)$，则$$\begin{aligned} n(\Gamma,0)&=\frac{1}{2\pi}\Delta_\gamma\arg p(z)\\ &=\frac{4}{2\pi}\Delta_\gamma\arg z+\frac{1}{2\pi}\Delta_\gamma\arg\varphi(z)\\ &=4n(\gamma,0)+n(\varphi(\gamma),0)=4. \end{aligned}$$由辐角原理，$p$ 在单位圆内恰有 $4$ 个零点。

(2) 取 $R>0$ 充分大，则 $p$ 在 $|z|\geq R$ 内没有零点。考虑围道 $\gamma=\gamma_1+\gamma_2+\gamma_3$，其中 $\gamma_1=[0,R]$，$\gamma_2(t)=R\mathrm{e}^{\mathrm{i}t}$，$t\in[0,\pi/2]$，$\gamma_3=[\mathrm{i}R,0]$。将 $p(z)$ 改写为$$p(z)=z^8\Bigl(1+\frac{4}{z^4}+\frac{1}{z^7}+\frac{1}{z^8}\Bigr),$$并将括号内函数记为 $\psi(z)$。则对任意 $\varepsilon>0$ 充分小，只要 $R>0$ 充分大，则对 $|z|=R$ 有 $\psi(z)\in D(1,\varepsilon)$ 以及 $p(z)\in D(z^8,R^8\varepsilon)$。

考虑 $z$ 沿 $\gamma$ 绕一周时 $p(z)$ 的连续辐角改变量 $\Delta_\gamma\arg p(z)$。当 $z$ 沿 $\gamma_1$ 从 $0$ 连续变化到 $R$ 时，$p(z)$ 沿正实轴从 $1$ 连续变化到 $p(R)\in D(R^8,R^8\varepsilon)\cap\mathbb{R}$，$\Delta_{\gamma_1}\arg p(z)=0$。

当 $z$ 沿 $\gamma_2$ 从 $R$ 连续变化到 $\mathrm{i}R$ 时，$p(z)$ 从 $p(R)$ 连续变化到 $p(\mathrm{i}R)\in D(R^8,R^8\varepsilon)$，且$$\Delta_{\gamma_2}\arg p(z)=8\Delta_{\gamma_2}\arg z+\Delta_{\gamma_2}\arg\psi(z)=4\pi+\Delta_{\gamma_2}\arg\psi(z).$$由于 $\psi(z)\in D(1,\varepsilon)$，$|\Delta_{\gamma_2}\arg\psi(z)|\leq 2\sin^{-1}\varepsilon<\pi\varepsilon$。

而当 $z$ 沿 $\gamma_3$ 从 $\mathrm{i}R$ 连续变化到 $0$ 时，$p(z)$ 从 $p(\mathrm{i}R)\in D(R^8,R^8\varepsilon)$ 沿像曲线 $p(\gamma_3)$ 连续变化到 $1$，注意到像曲线 $p(\gamma_3)$ 的参数表示为 $t^8+t^4+\mathrm{i}t+1$，$t\in[0,R]$，表明 $p(\gamma_3)$ 总位于第一象限（端点 $1$ 除外），这表明其辐角的连续改变量 $|\Delta_{\gamma_3}\arg p(z)|\leq\pi\varepsilon$。因此$$\begin{aligned} \Delta_\gamma\arg p(z)&=\Delta_{\gamma_1}\arg p(z)+\Delta_{\gamma_2}\arg p(z)+\Delta_{\gamma_3}\arg p(z)\\ &=4\pi+\Delta_{\gamma_2}\arg\psi(z)+\Delta_{\gamma_3}\arg p(z). \end{aligned}$$因此$$-2\pi\varepsilon+4\pi\leq\Delta_\gamma\arg p(z)\leq 4\pi+2\pi\varepsilon.$$但 $\gamma$ 是闭曲线，$\Delta_\gamma\arg p(z)$ 是 $2\pi$ 的整数倍，只能有 $\Delta_\gamma\arg p(z)=4\pi$。记 $\Gamma=p(\gamma)$，则 $n(\Gamma,0)=\frac{1}{2\pi}\Delta_\gamma\arg p(z)=2$。由辐角原理，$p$ 在第一象限恰有 $2$ 个零点。

**定理 5.11 (Rouché 定理)** @175

设 $\Omega$ 是由分段光滑闭曲线所围的区域，$f$，$g$ 是 $\overline{\Omega}$ 上全纯函数。如果$$|f(z)-g(z)|<|g(z)|,\qquad z\in\partial\Omega,\tag{5.23}$$那么，$f$ 和 $g$ 在 $\Omega$ 内有相同的零点个数（计重数）。

**注 (Rouché 定理的条件)** @176

需要强调的是，不等式 (5.23) 是严格不等式，即不等号是小于号 $<$，不是小于等于号 $\leq$；其次，不等式要求在区域的边界曲线 $\partial\Omega$ 上成立，而不要求在区域内部成立。

**例 5.16 (圆环内零点个数)** @176

求多项式 $p(z)=z^8+4z^4+z+1$ 在 (1) 单位圆 $\mathbb{D}$ 和 (2) 圆环 $\{1<|z|<2\}$ 内的零点个数。

解：(1) 在 Rouché 定理中，取 $f(z)=p(z)$，$g(z)=4z^4$，则对 $z$ 在单位圆周上，满足$$|f(z)-g(z)|=|z^8+z+1|\leq 3<4=|4z^4|=|g(z)|,\qquad |z|=1.$$由 Rouché 定理，$f$ 和 $g$ 在单位圆 $\mathbb{D}$ 内有相同零点个数，即 $p(z)$ 和 $g(z)=4z^4$ 在 $\mathbb{D}$ 内有相同零点个数。因 $g(z)$ 在 $\mathbb{D}$ 内只有一个 $4$ 重零点，故 $p(z)$ 在 $\mathbb{D}$ 内恰有 $4$ 个零点。

(2) 考虑 $p$ 在圆 $D(0,2)$ 内的零点个数。此时在 Rouché 定理中取 $f(z)=p(z)$，$g(z)=z^8$，则当 $|z|=2$ 时，$$|f(z)-g(z)|=|4z^4+z+1|\leq 67<256=|z|^8=|g(z)|,\qquad |z|=2.$$因 $g(z)=z^8$ 在 $D(0,2)$ 内有一个 $8$ 重零点，故 $p(z)=f(z)$ 在 $D(0,2)$ 内也恰有 $8$ 个零点，由于已知 $p(z)$ 在单位圆内有 $4$ 个零点，在单位圆周上没有零点，故 $p(z)$ 在圆环 $\{1<|z|<2\}$ 内恰有 $4$ 个零点。

**注 (代数基本定理的另证)** @176

Rouché 定理也可以用来证明代数基本定理，留作习题。

**例 5.17 (指数方程零点)** @176

求方程 $\mathrm{e}^z=1+2z$ 在单位圆 $\mathbb{D}$ 内的零点。

解：容易看出 $z=0$ 是方程在 $\mathbb{D}$ 内的一个零点。令 $f(z)=\mathrm{e}^z-2z-1$，$g(z)=-2z$，则在单位圆周上$$\begin{aligned} |f(z)-g(z)|&=|\mathrm{e}^z-1|\\ &=\Bigl|z+\frac{z^2}{2!}+\cdots+\frac{z^k}{k!}+\cdots\Bigr|\\ &\leq 1+\frac{1}{2!}+\cdots+\frac{1}{k!}+\cdots\\ &<1+\frac{1}{2}+\cdots+\frac{1}{2^{k-1}}+\cdots=2=|g(z)|,\qquad |z|=1. \end{aligned}$$因此，$f$ 与 $g$ 在 $\mathbb{D}$ 内有相同零点个数。但 $g$ 只有一个零点，故 $f$ 也只有一个零点。即 $z=0$ 是方程 $\mathrm{e}^z=1+2z$ 在 $\mathbb{D}$ 内唯一零点。

**定理 5.12 (局部 Hurwitz 定理)** @177

设 $\{f_k\}$ 是区域 $\Omega$ 上的全纯函数序列，内闭一致收敛于全纯函数 $f$。又设 $z_0\in\Omega$ 是 $f$ 的一个 $n$ 阶零点。则存在 $\rho>0$ 满足 $D(z_0,\rho)\subset\Omega$，使得对任意 $0<r<\rho$，存在 $K=K(r)>0$，当 $k\geq K$ 时，$f_k$ 在 $D(z_0,r)$ 内恰有 $n$ 个零点，且这些零点当 $k\to+\infty$ 时趋向于 $z_0$。

**定理 5.13 (Hurwitz 定理)** @177

设 $\{f_k\}$ 是区域 $\Omega$ 上的全纯函数序列，内闭一致收敛于全纯函数 $f$。如果 $f_k$ 在 $\Omega$ 内没有零点，那么，或者 $f$ 恒等于 $0$，或者 $f$ 在 $\Omega$ 内也没有零点。

**定理 5.14 (单叶函数 Hurwitz 定理)** @177

设 $\{f_k\}$ 是区域 $\Omega$ 上的单叶函数序列，内闭一致收敛于 $f$。则 $f$ 是单叶函数或是常值函数。

#### 习题（p178–179）

**习题 1** @178

证明：多项式 $z^4+2z^2-z+1$ 在每个象限内恰好各有一个零点.

**习题 2** @178

给定复数 $\lambda$，证明：如果 $m$ 和 $n$ 是充分大的正整数，那么方程 $\mathrm{e}^z=z+\lambda$ 在带域 $\{-2\pi\mathrm{i}m<\operatorname{Im}z<2\pi\mathrm{i}n\}$ 内恰有 $m+n$ 个根.

**习题 3** @178

设 $\Omega,\Omega'$ 都是由分段光滑简单闭曲线所围的区域，$f$ 是 $\overline{\Omega}$ 上全纯函数，且 $\Omega'=f(\Omega)$，证明：$f$ 是 $\Omega$ 到 $\Omega'$ 的共形映射的充要条件是 $f$ 是 $\partial\Omega$ 到 $\partial\Omega'$ 的保向同胚.

**习题 4** @178

设 $\Omega$ 是以分段光滑简单闭曲线 $C$ 所围的区域，$f$ 除了在 $\Omega$ 内有极点外，在 $\overline{\Omega}$ 的其余点上都全纯. $a\in\mathbb{C}$. 试证明:

(1) 若 $|a|>\max_{z\in C}|f(z)|$，则 $f(z)=a$ 在 $\Omega$ 内根的个数等于 $f$ 在 $\Omega$ 内极点个数；

(2) 若 $|a|<\min_{z\in C}|f(z)|$，则 $f(z)=a$ 在 $\Omega$ 内根的个数等于 $f$ 在 $\Omega$ 内零点个数.

**习题 5** @178

记 $B(z)=z^2\frac{z-a}{1-az}$.

(1) 证明：如果 $a>3$，则 $B$ 在单位圆周 $\mathbb{T}$ 上的限制是 $\mathbb{T}$ 到 $\mathbb{T}$ 的保向同胚.

(2) 当 $a=3$ 以及 $1<a<3$ 时，$B$ 在 $\mathbb{T}$ 上又是怎样的映射？

**习题 6** @178

求多项式 $2z^5+6z-1$ 在单位圆 $\mathbb{D}$ 以及圆环 $A=\{1<|z|<2\}$ 内的零点个数. 并证明单位圆内的零点在正实轴上.

**习题 7** @178

给定 $\lambda\in\mathbb{D}$，正整数 $n\ge1$. 证明：$(z-1)^n\mathrm{e}^z-\lambda$ 在 $\{|z-1|<1\}$ 内恰好有 $n$ 个零点，并且在右半平面没有其它零点.

**习题 8** @178

利用 Rouché 定理证明代数基本定理.

**习题 9** @178

设 $f$ 是闭单位圆 $\overline{\mathbb{D}}$ 上全纯函数，且 $|f(z)|<1$，$(z\in\overline{\mathbb{D}})$. 证明：$f$ 在 $\mathbb{D}$ 内恰有一个不动点，即存在唯一的 $z_0\in\mathbb{D}$ 使得 $f(z_0)=z_0$.

**习题 10** @178

设 $f,g$ 在 $\overline{\mathbb{D}}$ 上除了有限个极点外全纯，且满足

$$|f(z)+g(z)|<|f(z)|+|g(z)|,\qquad |z|=1.$$

证明：$f$ 和 $g$ 在 $\mathbb{D}$ 内的零点个数之差等于极点个数之差.

**习题 11** @178

设 $f$ 是单位圆 $\mathbb{D}$ 上全纯函数，有幂级数展开式 $f(z)=z+\sum_{n=2}^{+\infty}a_nz^n$. 证明：如果 $\sum_{n=2}^{+\infty}n|a_n|\le1$，则 $f$ 是 $\mathbb{D}$ 上单叶函数.

**习题 12** @179

证明如下形式的 Hurwitz 定理：设 $\{f_k\}$ 是区域 $\Omega$ 上的全纯函数序列，内闭一致收敛于 $f$，且 $f$ 不恒等于 $0$. 如果具有分段光滑边界的 Jordan 区域 $\Omega'$ 满足 $\overline{\Omega'}\subset\Omega$，$f$ 在 $\partial\Omega'$ 上没有零点，则当 $k$ 充分大时，$f_k$ 和 $f$ 在 $\Omega'$ 内有相同的零点个数.

### 5.4 全纯函数局部和全局性质（p179–182）

利用辐角原理或 Rouché 定理，可以得到全纯映射的局部映射性质。

**定理 5.15 (全纯函数的局部映射性质)** @179

设 $f$ 为非常值全纯函数，$z_0$ 是 $f(z)-w_0$ 的 $n$ 阶零点。那么，存在 $r_0>0$，对任意 $0<r<r_0$，记 $\delta=\delta(r)=\inf\limits_{|z-z_0|=r}|f(z)|>0$，当 $w\in D^*(w_0,\delta)$ 时，$f(z)-w$ 在 $D(z_0,r)$ 内恰有 $n$ 个互不相同的零点，且每个都为单零点。

对于非常值全纯函数 $f$，如果 $z_0$ 是 $f(z)-w$ 的 $n$ 阶零点，则称 $z_0$ 是 $f$ 的 $n$ 阶 $w$ 值点，或称 $f$ 在 $z_0$ 点取 $w$ 值 $n$ 次。上述定理表明，只要 $w$ 充分靠近 $w_0$，在一个 $n$ 阶 $w_0$ 值点附近，有 $n$ 个互不相同的 $w$ 值点，并且这些 $w$ 值点都只取 $w$ 值一次。由于 $\delta=\delta(r)\to0$ $(r\to0)$，可知这些 $w$ 值点当 $w\to w_0$ 时趋向于 $z_0$。

**推论 5.16** @179

如果 $f$ 是区域 $\Omega$ 上局部单叶函数，即对任意 $z_0\in\Omega$，存在邻域 $D(z_0,r)$ 使得 $f$ 在 $D(z_0,r)$ 是单叶函数，则对任意 $z\in\Omega$，$f'(z)\neq0$。

**定理 5.17 (开映射定理)** @180

一个映射（函数）如果将开集映成开集，则称这个映射为开映射。非常值全纯函数是开映射。

在数学分析中有如下开映射定理：设区域 $\Omega\subset\mathbb{R}^2$，$f:\Omega\to\mathbb{R}^2$，$(x,y)\mapsto(u,v)$ 是 $C^1$ 映射。如果 $f$ 的 Jacobi 行列式 $\det J_f$ 在 $\Omega$ 上处处不等于零，则 $f$ 是开映射。对全纯函数 $f$，$\det J_f=|f'|^2$，可以去掉 $\det J_f\neq0$ 的条件，只要 $f$ 不是常值函数，开映射定理就成立。

**注 (开映射与常值判定)** @180

开映射定理给出了判断全纯函数为常值函数的一个判据：如果区域上一个全纯函数的值域不是开集，则其必为常值函数。例如，若函数 $f$ 在区域 $\Omega$ 上全纯，且其实部 $\operatorname{Re}f$ 在 $\Omega$ 上为常数，则 $f$ 是常值函数。记 $\operatorname{Re}f\equiv c\in\mathbb{R}$，则上述条件意味着 $f$ 将 $\Omega$ 映到直线 $\{\operatorname{Re}w=c\}$ 上，即 $f(\Omega)\subset\{\operatorname{Re}w=c\}$，这意味着 $f$ 不是开映射，因而必定是常值函数。

**定理 5.18 (最大模原理 I)** @180

此处，称一个函数的最大模是指这个函数的模的最大值。非常值全纯函数在其定义区域内部取不到最大模。即：如果 $f$ 在区域 $\Omega$ 上全纯，且不为常值函数，令 $M=\sup\limits_{z\in\Omega}|f(z)|$，则对任意 $z\in\Omega$，$|f(z)|<M$。

**注 (最大模原理的等价形式)** @180

最大模原理的等价叙述是：一个全纯函数如果在区域内部取到最大模，则这个全纯函数必为常数。最大模原理的另一证明方法是利用 Cauchy 积分公式，这可以从另一角度理解最大模原理。

**推论 5.19 (最小模原理)** @181

没有零点的非常值全纯函数在定义区域内部不取最小模。即：如果 $f$ 是区域 $\Omega$ 上非常值全纯，且 $f(z)\neq0$，$z\in\Omega$，令 $m=\inf\limits_{z\in\Omega}|f(z)|$，则对任意 $z\in\Omega$，$|f(z)|>m$。

**例 5.18** @181

利用最大（最小）模原理证明代数基本定理。

**推论 5.20 (最大模原理 II)** @182

设 $\Omega$ 是有界区域，函数 $f$ 在 $\overline{\Omega}$ 上连续，在 $\Omega$ 内全纯，则 $f$ 的最大模在 $\partial\Omega$ 上取到，即$$|f(z)|\le\max_{\zeta\in\partial\Omega}|f(\zeta)|,\qquad z\in\Omega.$$等号对某个 $z\in\Omega$ 成立的充要条件是 $f$ 是常值函数。

**推论 5.21 (最大模原理 III)** @182

设 $f$ 是区域 $\Omega$ 上全纯函数。如果存在 $M>0$，使得对任意 $\zeta\in\partial_\infty\Omega$，$$\varlimsup_{z\to\zeta}|f(z)|\le M,$$则对任意 $z\in\Omega$，$|f(z)|\le M$。若存在 $z_0\in\Omega$ 使得 $|f(z_0)|=M$，则 $f$ 是常值函数。

#### 习题（p182–183）

**习题 1** @182

证明全纯函数的如下反函数定理：设 $f$ 在 $z_0$ 的某个邻域内全纯，$f(z_0)=w_0$，且 $f'(z_0)\ne0$. 那么，存在 $r>0$，使得 $\delta=\inf_{|z-z_0|=r}|f(z)|>0$，则在 $D(w_0,\delta)$ 上存在 $f$ 的反函数 $f^{-1}$，且成立

$$f^{-1}(w)=\frac{1}{2\pi\mathrm{i}}\int_{|\zeta-z_0|=r}\frac{\zeta f'(\zeta)}{f(\zeta)-w}\mathrm{d}\zeta,\qquad w\in D(w_0,\delta).$$

**习题 2** @182

利用辐角原理证明关于全纯函数局部映射性质的定理 5.15.

**习题 3** @182

设 $\Omega$ 是有界区域，函数 $f$ 在 $\overline{\Omega}$ 上连续，在 $\Omega$ 上全纯. 证明:

(1) 如果对 $z\in\partial\Omega$，$|f(z)|$ 是常数，证明 $f$ 是常值函数或在 $\Omega$ 内有零点.

(2) 如果对 $z\in\partial\Omega$，$\operatorname{Re}f(z)$ 为常数，证明 $f$ 为 $\Omega$ 上常值函数.

**习题 4** @182

(1) 设 $f$ 在区域 $\Omega$ 上全纯，$D(z_0,\rho)\subset\Omega$，证明：对 $p\ge1$，

$$|f(z_0)|^p\le\frac{1}{2\pi}\int_0^{2\pi}|f(z_0+r\mathrm{e}^{\mathrm{i}\theta})|^p\mathrm{d}\theta,\qquad r\in(0,\rho).$$

等号成立的充要条件为 $|f(z_0)|=|f(z_0+r\mathrm{e}^{\mathrm{i}\theta})|$，$\theta\in[0,2\pi]$.

(2) 设 $f_1,\ldots,f_n$ 都是区域 $\Omega$ 上全纯函数，若对某个 $p\ge1$ 满足

$$|f_1(z)|^p+\cdots+|f_n(z)|^p=1,$$

证明：$f_1,\ldots,f_n$ 都是常值函数.

**习题 5** @183

设 $\Omega$ 是有界区域，函数 $f$ 在 $\overline{\Omega}$ 上连续，在 $\Omega$ 上全纯. 证明：$\partial f(\Omega)\subset f(\partial\Omega)$.

**习题 6** @183

设 $\zeta_1,\ldots,\zeta_n$ 是单位圆周 $\mathbb{T}$ 上 $n$ 点，证明：存在 $z\in\mathbb{D}$ 使得 $z$ 到 $\zeta_1,\ldots,\zeta_n$ 的距离的乘积大于 $1$.

**习题 7** @183

利用最大模原理证明 Liouville 定理.

**习题 8** @183

证明广义 Liouville 定理：设 $f$ 是整函数，且对任意 $z\in\mathbb{C}$，有 $|f(z)|<1/|\operatorname{Im}z|$，则 $f(z)\equiv0$，$z\in\mathbb{C}$.（提示：考虑 $g(z)=(z^2-R^2)f(z)$ 在圆周 $|z|=R$ 上的最大模.）

**习题 9** @183

设 $f$ 是在闭上半平面 $\overline{\mathbb{H}}$ 上连续，在 $\mathbb{H}$ 上全纯的有界函数. 如果对任意实数 $x\in\mathbb{R}$，$|f(x)|\le M$，证明：对任意 $z\in\mathbb{H}$，$|f(z)|\le M$. 试举例说明 $f$ 的有界性条件不能去掉.（提示：考虑 $g_n(z)=f(z)^n/(z+\mathrm{i})$，在 $\mathbb{H}\cap D(0,R)$ 上用最大模原理.）

**习题 10** @183

设 $f$ 是 $\mathbb{C}$ 上半纯函数，如果存在自然数 $m$，使得对任意 $w\in\mathbb{C}$，$f^{-1}(w)$ 至多包含 $m$ 个点（计重数），证明：$f$ 是有理函数.

**习题 11** @183

设 $f(z)$ 是单位圆周 $\mathbb{T}=\{|z|=1\}$ 上连续函数. 证明：$f(z)$ 可以被复变量多项式在 $\mathbb{T}$ 上一致逼近（即：存在多项式序列 $\{P_n(z)\}$ 使得 $P_n(z)$ 在 $\mathbb{T}$ 上一致收敛于 $f(z)$）的充要条件是存在闭单位圆 $\overline{\mathbb{D}}$ 上连续，且在 $\mathbb{D}$ 上全纯的函数 $F(z)$ 使得 $F(z)=f(z)$，$z\in\mathbb{T}$.

### 5.5 Schwarz 引理（p183–187）

利用最大模原理，我们可以证明如下能很好地揭示全纯函数映射性质的 Schwarz 引理。

**定理 5.22 (Schwarz 引理)** @183

设 $f$ 是单位圆 $\mathbb{D}$ 上全纯函数，满足 $f(0)=0$，且对任意 $z\in\mathbb{D}$，$|f(z)|<1$。那么，$$|f(z)|\le|z|,\qquad z\in\mathbb{D},\tag{5.25}$$以及$$|f'(0)|\le1.\tag{5.26}$$(5.25) 对某个 $z\in\mathbb{D}^*$ 等式成立或 (5.26) 等式成立的充要条件是 $f(z)=\mathrm{e}^{\mathrm{i}\theta}z$，其中 $\theta\in\mathbb{R}$。

**注 (Schwarz 引理的等价表述)** @184

上述 Schwarz 引理也可表述为：若 $f:\mathbb{D}\to\mathbb{D}$ 全纯，且 $f(0)=0$，则 $|f(z)|\le|z|$，$|f'(0)|\le1$。等号成立的充要条件是 $f(z)=\mathrm{e}^{\mathrm{i}\theta}z$，$\theta\in\mathbb{R}$。$|f(z)|\le|z|$ 意味着 $f:D(0,r)\to D(0,r)$ $(0<r<1)$。

**定义 (共形自同构)** @184

区域自身到自身的共形映射称为该区域上的共形自同构。在 §2.4 中已经证明，单位圆 $\mathbb{D}$ 到自身的分式线性变换为$$\varphi(z)=\mathrm{e}^{\mathrm{i}\theta}\frac{z-c}{1-\overline{c}z},\qquad c\in\mathbb{D},\ \theta\in\mathbb{R},\tag{5.27}$$这是单位圆 $\mathbb{D}$ 上的共形自同构。利用 Schwarz 引理，还可以证明单位圆上的共形自同构必为分式线性变换，且有上述形式。

**定理 5.23 (共形自同构的形式)** @184

单位圆 $\mathbb{D}$ 上共形自同构是分式线性变换，并且具有形式 (5.27)。

**注 (共形自同构群)** @184

区域 $\Omega$ 上的共形自同构全体以映射复合为乘法构成一个群，称为共形自同构群，记为 $\operatorname{Aut}(\Omega)$。上述定理表明 $\operatorname{Aut}(\mathbb{D})$ 是分式线性变换群的子群，依赖于三个实参数 $\theta,a,b$，这里 $a+\mathrm{i}b=c$。

在 Schwarz 引理中，如果没有 $f(0)=0$ 的条件，则有如下 Schwarz-Pick 定理。

**定理 5.24 (Schwarz-Pick 定理)** @185

设 $f$ 是 $\mathbb{D}$ 上全纯函数，且对任意 $z\in\mathbb{D}$，$|f(z)|<1$（等价的叙述是映射 $f:\mathbb{D}\to\mathbb{D}$ 全纯）。那么，$$\left|\frac{f(z)-f(z_0)}{1-\overline{f(z_0)}f(z)}\right|\le\left|\frac{z-z_0}{1-\overline{z_0}z}\right|,\qquad z,z_0\in\mathbb{D},\tag{5.28}$$以及$$\frac{|f'(z)|}{1-|f(z)|^2}\le\frac{1}{1-|z|^2},\qquad z\in\mathbb{D}.\tag{5.29}$$(5.28) 对某个 $z\in\mathbb{D}\setminus\{z_0\}$ 等式成立或 (5.29) 对某个 $z\in\mathbb{D}$ 等式成立的充要条件是 $f$ 是 $\mathbb{D}$ 上共形自同构。

**例 5.19 (全纯自映射的估计)** @186

设 $f:\mathbb{D}\to\mathbb{D}$ 全纯，$f(0)=0$。证明：$$|z|\frac{|f'(0)|-|z|}{1-|f'(0)||z|}\le|f(z)|\le|z|\frac{|f'(0)|+|z|}{1+|f'(0)||z|},\qquad z\in\mathbb{D}.\tag{5.30}$$

**注 (Schwarz 引理的意义)** @186

Schwarz 引理（Schwarz-Pick 定理）是一个很深刻的定理，是单位圆上双曲几何的基础，且其证明思想（最大模原理的应用）也是十分有用的。例如，如果两个区域 $\Omega_1$，$\Omega_2$ 都可以被共形映射映成单位圆，则可以建立全纯映射 $f:\Omega_1\to\Omega_2$ 的 Schwarz-Pick 型不等式。

#### 习题（p186–188）

**习题 1** @186

设 $f$ 在单位圆 $\mathbb{D}$ 上全纯，满足 $|f(z)|\le1$，$z\in\mathbb{D}$，且 $0$ 是 $f$ 的 $n$ 阶零点（$n\ge1$）. 证明：

$$|f(z)|\le|z|^n,\qquad z\in\mathbb{D},$$

以及

$$|f^{(n)}(0)|\le n!.$$

等号成立的充要条件是 $f(z)=\mathrm{e}^{\mathrm{i}\theta}z^n$.

**习题 2** @187

设 $f$ 在单位圆 $\mathbb{D}$ 上全纯，满足 $|f(z)|\le1$，$z\in\mathbb{D}$. 如果 $z_0\in\mathbb{D}$ 是 $f$ 的一个 $n$ 阶零点，证明：$|z_0|^n\ge|f(0)|$.

**习题 3** @187

设 $f$ 是单位圆 $\mathbb{D}$ 上全纯函数，满足 $\operatorname{Re}f(z)>0$. 证明：对 $z,z_0\in\mathbb{D}$

(1) $\left|\frac{f(z)-f(z_0)}{f(z)+\overline{f(z_0)}}\right|\le\left|\frac{z-z_0}{1-\overline{z_0}z}\right|$，(2) $|f'(z)|\le\frac{2\operatorname{Re}f(z)}{1-|z|^2}$.

**习题 4** @187

设 $f$ 是单位圆 $\mathbb{D}$ 上全纯函数，满足 $\operatorname{Re}f(z)>0$，$f(0)=1$. 证明:

(a) $\frac{1-|z|}{1+|z|}\le\operatorname{Re}f(z)\le\frac{1+|z|}{1-|z|}$，

(b) $|\operatorname{Im}f(z)|\le\frac{2|z|}{1-|z|^2}$，

(c) $\frac{1-|z|}{1+|z|}\le|f(z)|\le\frac{1+|z|}{1-|z|}$.

**习题 5** @187

设 $f(z)$ 是 $\mathbb{D}$ 到区域 $\Omega$ 的共形映射，证明 $f(0)$ 到 $\partial\Omega$ 距离 $\operatorname{dist}(f(0),\partial\Omega)$ 满足

$$\operatorname{dist}(f(0),\partial\Omega)\le|f'(0)|.$$

**习题 6** @187

设 $f(z)$ 在单位圆 $\mathbb{D}$ 上全纯，满足 $|f(z)|<1$，$z\in\mathbb{D}$. 证明：对任意 $z_1,z_2\in D(0,r)$（$0<r<1$），

$$\left|\frac{f(z_2)-f(z_1)}{z_2-z_1}\right|\le\frac{1}{1-r^2}.$$

**习题 7** @187

设 $f$ 在 $\mathbb{D}$ 上全纯，且满足 $|f(z)|<1$. 如果 $f$ 在 $\mathbb{D}$ 内的零点为 $z_1,\ldots,z_n$（$k$ 重零点重复列出 $k$ 次），证明：

$$|f(z)|\le\prod_{j=1}^{n}\left|\frac{z-z_j}{1-\overline{z_j}z}\right|,\qquad z\in\mathbb{D}.$$

**习题 8** @187

形如 $B(z)=\mathrm{e}^{\mathrm{i}\theta}\prod_{j=1}^{n}\frac{z-a_j}{1-\overline{a_j}z}$ 的有理函数称为有限 Blaschke 乘积，其中 $\theta\in\mathbb{R}$. 设 $f$ 是单位圆 $\mathbb{D}$ 上非常值半纯函数，满足当 $|z|\to1$ 时，$|f(z)|\to1$. 证明：$f$ 是一个有限 Blaschke 乘积.

**习题 9** @187

设 $f(z)=a_1z+a_2z^2+\cdots$ 在 $\mathbb{D}$ 中全纯，$|f(z)|<1$，证明：$|a_2|\le1-|a_1|^2$.

**习题 10** @187

证明 Jensen 不等式：设 $f(z)$ 在闭圆 $\overline{D(0,R)}$ 上全纯，$f(0)\ne0$. 记 $f(z)$ 在 $D(0,R)$ 内的零点为 $z_1,z_2,\ldots,z_n$（$k$ 重零点重复记 $k$ 次），$M_R=\max_{|z|=R}|f(z)|$，则：

$$\ln\frac{R^n}{|z_1z_2\cdots z_n|}\le\ln M_R-\ln|f(0)|.$$

**习题 11** @188

设 $f(z)$ 在 $\overline{D(0,R)}$ 全纯，$f(0)\ne0$，$|f(z)|\le M$，证明：$f(z)$ 在 $D(0,R/3)$ 中零点个数不超过

$$\frac{1}{\ln3}\ln\frac{M}{|f(0)|}.$$

### 5.6 单位圆上的双曲几何（p188–190）

**定义 (共形 Riemann 度量)** @188

设 $\rho(z)$ 是区域 $\Omega$ 上的一个正值光滑函数，微分 $ds=\rho(z)|dz|$ 称为一个共形 Riemann 度量，$\rho(z)$ 称为该度量的密度。如果 $\rho(z)$ 是 $C^2$ 光滑的，称 $K=K(\rho)=-\rho^{-2}\Delta\log\rho$ 为该共形 Riemann 度量的曲率，其中 $\Delta$ 是 Laplace 算子。

**定义 (长度与距离)** @188

对给定共形 Riemann 度量 $ds=\rho(z)|dz|$，如果 $\gamma$ 是 $\Omega$ 内的分段光滑曲线，定义$$\ell_\rho(\gamma)=\int_\gamma ds=\int_\gamma \rho(z)|dz|$$为曲线 $\gamma$ 在度量 $\rho(z)|dz|$ 下的长度（$\rho$ 长度）。而对给定的 $z_1,z_2\in\Omega$，定义$$d_\rho(z_1,z_2)=\inf\{\ell_\rho(\gamma):\gamma\ \text{为连接}\ z_1,z_2\ \text{的曲线}\}$$为 $z_1,z_2$ 在度量 $\rho(z)|dz|$ 下的距离（$\rho$ 距离）。

**定义 (双曲度量)** @188

对单位圆 $\mathbb{D}$，取 $\rho(z)=2/(1-|z|^2)$，则称$$ds=\frac{2|dz|}{1-|z|^2},\qquad z\in\mathbb{D},$$为单位圆 $\mathbb{D}$ 上的双曲度量，也称为 Poincaré 度量。$\mathbb{D}$ 上双曲度量具有负常曲率 $K(\rho)=-1$。$\mathbb{D}$ 上双曲度量下的距离称为 $\mathbb{D}$ 上的双曲距离，记为 $d_{\mathbb{D}}(z_1,z_2)$，即$$d_{\mathbb{D}}(z_1,z_2)=\inf_\gamma\int_\gamma\frac{2|dz|}{1-|z|^2},\qquad z_1,z_2\in\mathbb{D},$$其中，$\inf_\gamma$ 对 $\mathbb{D}$ 内所有连接 $z_1,z_2$ 的分段光滑曲线求下确界。

**定理 5.25 (双曲度量下的压缩性)** @188

由 Schwarz-Pick 定理（定理 5.24），我们有：设 $f(z)$ 在 $\mathbb{D}$ 上全纯，且 $|f(z)|<1$，$z\in\mathbb{D}$。那么，

(1)（Schwarz 引理的度量形式）$$\frac{2|dw|}{1-|w|^2}\le\frac{2|dz|}{1-|z|^2},\qquad z\in\mathbb{D},\ w=f(z),$$且等号成立的充要条件是 $f(z)$ 为 $\mathbb{D}$ 上共形自同构。

(2)（Schwarz 引理的距离形式）$$d_{\mathbb{D}}(f(z_1),f(z_2))\le d_{\mathbb{D}}(z_1,z_2),\qquad z_1,z_2\in\mathbb{D},$$等号对 $z_1\neq z_2$ 成立的充要条件是 $f(z)$ 为 $\mathbb{D}$ 上共形自同构。

**注 (压缩性与共形性)** @189

上述定理表明，在双曲度量（双曲距离）下，全纯映射都是压缩映射，并且保持双曲度量（距离）不变的全纯映射必定是共形映射。

**定义 (双曲伪距离)** @189

利用双曲距离在共形自同构下不变的性质，我们可以求出双曲距离的具体表达式。令$$\rho(z_1,z_2)=\left|\frac{z_2-z_1}{1-\bar z_1z_2}\right|,\qquad z_1,z_2\in\mathbb{D}.$$称 $\rho(z_1,z_2)$ 为 $\mathbb{D}$ 上的双曲伪距离，它也具有全纯映射下的压缩性和共形映射下的不变性。

**定理 5.26 (双曲距离的表达式)** @189

对 $z_1,z_2\in\mathbb{D}$，$$d_{\mathbb{D}}(z_1,z_2)=\log\frac{1+\rho(z_1,z_2)}{1-\rho(z_1,z_2)}.$$

**定义 (测地线)** @190

对给定共形 Riemann 度量 $ds=\rho(z)|dz|$，如果一条曲线上任何两点间的 $\rho$ 距离等于曲线在这两点间那一段弧的 $\rho$-长度，那么就称这条曲线为该度量下的测地线（也即在该度量下的“直线”）。

**定义 (双曲直线)** @190

从定理 5.26 的证明可以看出，过 $0$ 和 $z_0$ 的直径是在 $\mathbb{D}$ 上双曲度量下的“直线”，它具有无穷的双曲长度。利用分式线性变换将直线映成圆周（或直线），且保角，得到 $\mathbb{D}$ 上双曲度量下过两点的“直线”为过该两点且与单位圆周垂直的圆弧（或直径），我们称它们为双曲直线。

**注 (Poincaré 模型)** @190

单位圆 $\mathbb{D}$ 上赋予双曲度量（距离）后所得到的几何，称为双曲几何，它是 Lobachevsky 的非欧几何的一个具体模型——Poincaré 模型。

#### 习题（p190）

**习题 1** @190

证明：对任意 $z,w\in\mathbb{D}$，如果 $|z|,|w|\le r$（$0<r<1$），则

$$d_{\mathbb{D}}(z^2,w^2)\le\frac{2r}{1+r^2}d_{\mathbb{D}}(z,w).$$

**习题 2** @190

区域 $\Omega$ 上的一个共形 Riemann 度量 $\rho(z)|\mathrm{d}z|$ 称为共形不变的，如果对任意共形映射 $\varphi:\Omega\to\Omega$，$w=\varphi(z)$，都有 $\rho(w)|\mathrm{d}w|=\rho(z)|\mathrm{d}z|$. 证明 $\mathbb{D}$ 上共形不变度量必为双曲度量，至多差一个常数因子.

**习题 3** @190

对 $z_0\in\mathbb{D}$，$\rho>0$，称 $\{z\in\mathbb{D}:d_{\mathbb{D}}(z_0,z)<\rho\}$ 为单位圆 $\mathbb{D}$ 中以 $z_0$ 为圆心，$\rho$ 为半径的双曲圆. (a) 证明：任何双曲圆都是欧氏度量下的圆；(b) 求出以 $z_0$ 为圆心，$\rho$ 为半径的双曲圆在欧氏度量下的圆心和半径.

**习题 4** @190

设 $f:\mathbb{D}\to\mathbb{D}$ 全纯，记 $f^{\circ n}=f\circ f\circ\cdots\circ f$（复合 $n$ 次），讨论函数序列 $\{f^{\circ n}\}$ 的收敛性（Wolff-Denjoy 定理）.

## 第6章 共形映射

### 6.1 典型区域（p191–193）

**定义 (共形等价)** @191

扩充复平面上两个区域，如果存在从一个区域映到另一个区域的共形映射，则称这两个区域是共形等价的。例如，单位圆 $\mathbb{D}$ 和上半平面 $\mathbb{H}$ 是共形等价的；但单位圆 $\mathbb{D}$、复平面 $\mathbb{C}$ 和扩充复平面 $\mathbb{C}_\infty$ 两两不共形等价。

如果两个区域共形等价，那么，一个区域上映射的可以通过共形映射转移到另一个区域上。在共形映射理论中共形等价的区域被认为是相同的。毫无疑问，共形等价的区域必定是同胚的，因此，多连通区域和单连通区域不可能共形等价。那么，怎样的单连通区域之间是共形等价的？Riemann 映射定理给了我们完美的回答。

**定理 6.1 (Riemann 映射定理)** @191

设 $\Omega\subset\mathbb{C}$ 是单连通区域，且 $\Omega\neq\mathbb{C}$，那么，对任意 $z_0\in\Omega$，存在唯一的共形映射 $\varphi:\Omega\to\mathbb{D}$ 使得 $\varphi(z_0)=0$，$\varphi'(z_0)>0$。

上述共形映射称为 $\Omega$ 到 $\mathbb{D}$ 的 Riemann 映射。Riemann 映射定理是复分析的核心定理之一。

**定义 (典型区域)** @191

由此，扩充复平面上单连通区域共形等价于 $\mathbb{D}$、$\mathbb{C}$ 以及 $\mathbb{C}_\infty$ 之一，这三种区域为典型区域。（按需要和方便，也常用 $\mathbb{H}$ 替代 $\mathbb{D}$ 作为典型区域。）

**定义 (双曲区域上的度量)** @191

在单位圆上，我们在其上赋予双曲度量（Pioncaré 度量）$ds=2|dz|/(1-|z|^2)$。其上的共形自同构是分式线性变换，由 (5.27) 给出。

如果 $\Omega$ 共形等价于 $\mathbb{D}$，则我们可以通过 $\Omega$ 到 $\mathbb{D}$ 的 Riemann 映射 $\varphi(z)$ 在 $\Omega$ 上定义双曲度量：$\Omega$ 上的双曲度量是 $\Omega$ 上的共形 Riemann 度量 $\rho_\Omega(z)|dz|$，满足对 $w=\varphi(z)\in\mathbb{D}$，$\rho_\Omega(z)|dz|=2|dw|/(1-|w|^2)$，即$$ds=\rho_\Omega(z)|dz|=\frac{2|\varphi'(z)|}{1-|\varphi(z)|^2}|dz|.$$

**注 (双曲度量合理性)** @191

由于 $\Omega$ 到 $\mathbb{D}$ 的 Riemann 映射不唯一，我们需要验证上述定义的合理性。假设 $\psi(z)$ 是 $\Omega$ 到 $\mathbb{D}$ 的另一 Riemann 映射，$w'=\psi(z)$，则按定义，$\Omega$ 上双曲度量还可以定义为 $\rho'_\Omega(z)|dz|=2|dw'|/(1-|w'|^2)$。但 $w'=\psi(\varphi^{-1}(w))$ 是 $\mathbb{D}$ 上共形自同构，由定理 5.24，共形自同构保持 $\mathbb{D}$ 上双曲度量不变，即得 $\rho'_\Omega(z)=\rho_\Omega(z)$，定义合理。

**定义 (单连通双曲区域)** @192

我们将共形等价于 $\mathbb{D}$ 的区域称为单连通双曲区域。按定义，单连通双曲区域上的双曲度量的都具有高斯曲率 $K=-1$。

**例 6.1** @192

上半平面 $\mathbb{H}$ 共形等价于 $\mathbb{D}$。对任意 $z\in\mathbb{H}$，作 $\mathbb{H}$ 到 $\mathbb{D}$ 的共形映射 $\varphi(\zeta)=(\zeta-z)/(\zeta-\bar z)$，于是 $\mathbb{H}$ 上的双曲度量为$$ds=\rho_\mathbb{H}(z)|dz|=2|\varphi'(z)||dz|=\frac{2}{|z-\bar z|}|dz|=\frac{|dz|}{\operatorname{Im}z}.$$

**定理 6.2 (双曲区域间的压缩性)** @192

如果 $\Omega_1$，$\Omega_2$ 是二个单连通双曲区域，$\rho_{\Omega_1}(z)|dz|$，$\rho_{\Omega_2}(z)|dz|$ 分别是其上的双曲度量，又记 $d_{\Omega_1}(z_1,z_2)$，$d_{\Omega_2}(z_1,z_2)$ 分别为由度量所定义的双曲距离，那么，有相应的 Schwarz 引理如下：

(1) $\rho_{\Omega_2}(w)|dw|=\rho_{\Omega_2}(f(z))|f'(z)||dz|\leq\rho_{\Omega_1}(z)|dz|$；

(2) $d_{\Omega_2}(f(z_1),f(z_2))\leq d_{\Omega_1}(z_1,z_2)$。

上面二式等式成立的充要条件为 $f(z)$ 是 $\Omega_1$ 到 $\Omega_2$ 的共形映射。

**注 (一般双曲区域)** @192

双曲区域赋予双曲度量后的几何均为双曲几何，都有 Lobachevsky 的非欧几何性质。

可以对一般多连通区域定义双曲区域：如果区域 $\Omega$ 的全纯万有覆盖共形等价于单位圆，则该区域称为双曲区域，通过万有覆盖映射可以在一般双曲区域上定义双曲度量。

**定理 6.3 (复平面的共形自同构)** @192

复平面 $\mathbb{C}$ 上的共形自同构为线性变换 $\varphi(z)=az+b$，其中 $a\neq0$。$\mathbb{C}$ 上的共形自同构群 $\operatorname{Aut}(\mathbb{C})$ 也称为线性变换群。

**注 (抛物型区域)** @193

复平面也称为抛物型区域。

**定理 6.4 (扩充复平面的共形自同构)** @193

扩充复平面 $\mathbb{C}_\infty$ 上的共形自同构为分式线性变换 $\varphi(z)=(az+b)/(cz+d)$，$a,b,c,d\in\mathbb{C}$，$ad-bc=1$。$\mathbb{C}_\infty$ 上的共形自同构群为分式线性变换群，同构于射影特殊线性群 $\operatorname{PSL}(2,\mathbb{C})$。

**定义 (弦距离)** @193

在扩充复平面上，通过球极射影可引入弦距离（见习题）：对 $z,z'\in\mathbb{C}$，$z,z'$ 之间的弦距离为$$\frac{2|z'-z|}{\sqrt{1+|z|^2}\sqrt{1+|z'|^2}}.$$它为 $z,z'$ 通过球极射影对应于 Riemann 球面上两点间的弦长。

**定义 (球面度量)** @193

令 $z'\to z$ 得到扩充复平面上的球面度量$$ds=\rho_S(z)|dz|=\frac{2|dz|}{1+|z|^2}.$$容易验证，上述度量关于变换 $w=1/z$ 是不变的，因此，可以扩充到 $\infty$ 点。球面度量具有高斯曲率 $K=+1$。

**定义 (球面距离)** @193

由球面度量诱导的距离$$d_S(z_1,z_2)=\inf_\gamma\int_\gamma\frac{2|dz|}{1+|z|^2},\qquad \gamma\ \text{为}\ \mathbb{C}_\infty\ \text{中连接}\ z_1,z_2\ \text{的曲线},$$称为球面距离。

**注 (球面几何)** @193

在球面度量（距离）下，测地线（球面直线）为在球极射影下对应于 Riemann 球面上的大圆的圆周。而两点间的球面距离等于球极射影下对应球面上两点间大圆弧（劣弧）的弧长。扩充复平面上任何两点间的距离不超过 $\pi$，因此，在球面度量下，扩充复平面是紧的。

**注 (椭圆型区域)** @193

扩充复平面也称为椭圆型区域。

#### 习题（p194）

**习题 1** @194

证明 $\mathbb{H}$ 上共形自同构为 $\varphi(z)=\dfrac{az+b}{cz+d}$，其中 $a,b,c,d\in\mathbb{R}$，$ad-bc=1$. $\mathbb{H}$ 上的共形自同构群 $\operatorname{Aut}(\mathbb{H})$ 同构于实射影特殊线性群 $\operatorname{PSL}(2,\mathbb{R})$.

**习题 2** @194

证明 $\mathbb{D}$，$\mathbb{C}$ 和 $\mathbb{C}_\infty$ 两两互不共形等价.

**习题 3** @194

(a) 求带域 $S=\{z:0<\operatorname{Re}z<r\}$ 上的双曲度量.

(b) 已知 $\varphi(z)=\mathrm{e}^z$ 是 $S=\{z:0<\operatorname{Re}z<r\}$ 到圆环 $A=\{w:1<|w|<\mathrm{e}^r\}$ 的局部共形的覆盖映射，是否可以通过 $\varphi$ 来定义 $A$ 上的双曲度量？

**习题 4** @194

验证球面度量下的测地线在球极射影下是 Riemann 球面上的大圆，过原点的测地线是直线，不过原点的测地线是圆周. 是否能够给出球面距离的表达式？

**习题 5** @194

球面度量在怎样的共形自同构变换下是不变的？其几何解释是什么？

### 6.2 全纯函数的紧性（p194–197）

**定义 (等度连续)** @194

设 $E$ 为复平面 $\mathbb{C}$ 上的子集，$\mathcal{F}$ 是定义在 $E$ 上的函数族。如果对任意 $\varepsilon>0$，存在 $\delta>0$，使得对任意 $z_1,z_2\in E$ 以及任意函数 $f\in\mathcal{F}$，只要 $|z_2-z_1|<\delta$，就有$$|f(z_2)-f(z_1)|<\varepsilon,$$则称函数族 $\mathcal{F}$ 在集合 $E$ 上是等度连续的。

**定义 (一致有界)** @194

设 $\mathcal{F}$ 是定义在集合 $E\subset\mathbb{C}$ 上的函数族。如果存在常数 $M>0$，使得对任意 $z\in E$ 以及任意 $f\in\mathcal{F}$，都有 $|f(z)|\le M$，则称函数族 $\mathcal{F}$ 在 $E$ 上是一致有界的。

**定理 6.5 (Arzela-Ascoli 定理)** @194

设 $\mathcal{F}$ 是定义在紧集 $E\subset\mathbb{C}$ 上的函数族。如果 $\mathcal{F}$ 在 $E$ 上是等度连续且一致有界的，那么，对 $\mathcal{F}$ 中的任何序列 $\{f_n\}$，存在子列 $\{f_{n_j}\}$ 在 $E$ 上一致收敛。

**定义 (内闭一致有界)** @195

设 $\mathcal{F}$ 是区域 $\Omega\subset\mathbb{C}$ 上的函数族。如果 $\mathcal{F}$ 在 $\Omega$ 的任何紧子集 $E$ 上一致有界，称函数族 $\mathcal{F}$ 在区域 $\Omega$ 上内闭一致有界。

**推论 6.6** @195

设 $\mathcal{F}$ 是定义在区域 $\Omega\subset\mathbb{C}$ 上的函数族。如果 $\mathcal{F}$ 在 $\Omega$ 的任何紧集上等度连续且一致有界的，那么，对 $\mathcal{F}$ 中的任何序列 $\{f_n\}$，存在子列 $\{f_{n_j}\}$ 在 $\Omega$ 上内闭一致收敛。

**定义 6.1 (全纯函数正规族)** @195

设 $\mathcal{F}$ 是区域 $\Omega$ 上的全纯函数族。如果对 $\mathcal{F}$ 中的任意序列 $\{f_n\}$，存在内闭一致收敛的子序列 $\{f_{n_k}\}$，称函数族 $\mathcal{F}$ 是正规族。

**定理 6.7 (Montel 正规定则 I)** @196

设 $\mathcal{F}$ 是区域 $\Omega$ 上的全纯函数族。如果 $\mathcal{F}$ 在 $\Omega$ 的任何紧集上一致有界，则 $\mathcal{F}$ 是正规族。

**注 (全纯函数的紧性)** @196

上述定理也称为全纯函数的紧性：在内闭一致收敛拓扑下，区域上全纯函数全体构成的拓扑空间中的有界闭集是列紧的。

**注 (推广到半纯函数)** @196

等度连续、Arzela-Ascoli 定理、正规族以及 Montel 正规定则都只是比较特殊的形式。等度连续的概念和 Arzela-Ascoli 定理可以适合于任何紧度量空间，甚至紧拓扑空间。在复分析中，可以考虑区域 $\Omega\subset\mathbb{C}$ 到 $\mathbb{C}_\infty$ 的半纯函数，此时要用球面度量来替代通常的欧氏度量。同样，正规族以及 Montel 正规定则可以适合于区域 $\Omega$ 上的半纯函数族，度量用球面度量。此时，极限函数可以恒等于 $\infty$。

**定义 (球面度量收敛)** @196

我们说序列 $z_k\in\mathbb{C}_\infty$ 按球面度量 $d_S$ 收敛于 $z_\infty\in\mathbb{C}_\infty$，如果 $d_S(z_k,z_\infty)\to 0$ $(n\to\infty)$，这里 $z_k,z_\infty$ 均可以为 $\infty$。函数序列 $\{f_k\}$ 在区域 $\Omega$ 上按球面度量内闭一致收敛于 $f$，如果 $d_S(f_k(z),f(z))$ 在 $\Omega$ 上内闭一致收敛于 $0$。

**定理 6.8** @196

设 $\{f_k(z)\}$ 是区域 $\Omega$ 上半纯函数序列，按球面度量内闭一致收敛于 $f(z)$，那么，$f(z)$ 是 $\Omega$ 上半纯函数，或者 $f(z)\equiv\infty$。特别地，如果 $\{f_k(z)\}$ 是全纯函数序列，则 $f(z)$ 在 $\Omega$ 上全纯或 $f(z)\equiv\infty$。

**定义 6.2 (半纯函数正规族)** @196

设 $\mathcal{F}$ 是区域 $\Omega$ 上的半纯函数族。如果对 $\mathcal{F}$ 中的任意序列 $\{f_n\}$，存在子序列 $\{f_{n_k}\}$ 在 $\Omega$ 上按球面度量内闭一致收敛于一个亚纯函数或 $\infty$，称半纯函数族 $\mathcal{F}$ 是正规族。

**定义 (球面导数)** @197

引入半纯函数的球面导数$$f^{\#}(z)=\frac{2|f'(z)|}{1+|f(z)|^2}.$$由于球面度量关于 $z\mapsto 1/z$ 的不变性，我们有 $(1/f)^{\#}=f^{\#}$。因此，在半纯函数 $f$ 的极点处也可定义其球面导数。此时，两点 $f(z_0)$ 和 $f(z)$ 的球面距离$$d_S(f(z_0),f(z))=\inf_{\Gamma}\int_{\Gamma}\frac{2|\mathrm{d}w|}{1+|w|^2}\le\inf_{\gamma}\int_{\gamma}f^{\#}(z)|\mathrm{d}z|.$$

**定理 6.9 (Marty 定理)** @197

设 $\mathcal{F}$ 是区域 $\Omega$ 上半纯函数族，则 $\mathcal{F}$ 是 $\Omega$ 上正规族的充要条件是球面导数 $\{f^{\#}(z):f\in\mathcal{F}\}$ 在 $\Omega$ 上内闭一致有界。

#### 习题（p197）

**习题 1** @197

设 $\mathcal{F}$ 是区域 $\Omega\subset\mathbb{C}$ 上全纯函数族，如果满足 $\operatorname{Re}f(z)\ge0$，$\forall\,f(z)\in\mathcal{F}$. 则对 $\mathcal{F}$ 中任何序列 $\{f_n(z)\}$，存在子序列 $\{f_{n_k}(z)\}$ 使得 $\{f_{n_k}(z)\}$ 在 $\Omega$ 上内闭一致收敛于一个全纯函数或内闭一致趋向于 $\infty$.

**习题 2** @197

设 $\{f_n(z)\}$ 是区域 $\Omega$ 上一致有界全纯函数序列，$z_0\in\Omega$. 如果对任意 $m\ge0$，当 $n\to\infty$ 时，$f_n^{(m)}(z_0)\to0$，则 $f_n(z)$ 在 $\Omega$ 上内闭一致收敛于 $0$.

**习题 3** @197

设 $f(z)$ 是带域 $\{-1<\operatorname{Im}z<1\}$ 上有界全纯函数，使得当 $x=\operatorname{Re}z\to+\infty$ 时，$f(x)\to0$. 证明对任意充分小的 $\varepsilon>0$，$f(z)$ 在带域 $\{-1+\varepsilon<\operatorname{Im}z<1-\varepsilon\}$ 上，当 $x\to+\infty$ 时一致收敛于 $0$.

**习题 4** @197

设 $\mathcal{F}$ 是单位圆 $\mathbb{D}$ 上全纯函数族，对任意 $f(z)\in\mathcal{F}$，其幂级数展开式

$$f(z)=\sum_{n=0}^{\infty}a_nz^n\quad\text{满足}\quad|a_n|\le n.$$

证明 $\mathcal{F}$ 是正规族.

**习题 5** @197

设 $\mathcal{F}$ 是区域 $\Omega$ 上全纯函数族，满足对任意 $f(z)\in\mathcal{F}$，

$$\iint_D|f(z)|\,\mathrm{d}x\mathrm{d}y\le1.$$

证明，$\mathcal{F}$ 是 $\Omega$ 上正规族.

**习题 6** @197

证明定理 6.8 和定理 6.9.

**习题 7** @197

证明 Vitali 定理：设 $\{f_n(z)\}$ 是区域 $\Omega$ 上全纯函数序列，且在 $\Omega$ 上内闭一致有界，集合 $A\subset\Omega$ 在 $\Omega$ 内有极限点. 如果 $\{f_n\}$ 在 $A$ 上点点收敛，则 $\{f_n\}$ 在 $\Omega$ 上内闭一致收敛.

### 6.3 Riemann 映射定理（p198–199）

**引理 6.10 (单连通区域的共形映照)** @198

设 $\Omega\subset\mathbb{C}$ 是单连通区域，且 $\Omega\neq\mathbb{C}$。那么，对任意 $z_0\in\Omega$，存在共形映射 $h(z)$ 将 $\Omega$ 映成单位圆 $\mathbb{D}$ 内有界区域，且满足 $h'(z_0)>0$。

**定理 6.1 (Riemann 映射定理)** @198

设 $\Omega\subset\mathbb{C}$ 是单连通区域，且 $\Omega\neq\mathbb{C}$，那么，对任意 $z_0\in\Omega$，存在唯一的共形映射 $\varphi:\Omega\to\mathbb{D}$ 使得$$\varphi(z_0)=0,\qquad \varphi'(z_0)>0.$$

#### 习题（p199–200）

**习题 1** @199

设 $f(z)$ 是整函数，如果存在简单曲线 $\gamma:[0,+\infty)\to\mathbb{C}$，$\gamma(t)\to\infty\ (t\to+\infty)$，使得 $f(z)\in\mathbb{C}\setminus\gamma$，$\forall\,z\in\mathbb{C}$. 证明 $f(z)$ 是常值函数.

**习题 2** @199

设 $\Omega$ 是关于原点 $0$ 对称的单连通区域，$f(z)$ 是 $\Omega$ 到 $\mathbb{D}$ 的共形映射，满足 $f(0)=0$. 证明 $\Omega$ 中关于原点对称的两点的像也关于原点对称.

**习题 3** @199

设 $\Omega\subset\mathbb{C}$ 是单连通区域，$\Omega\ne\mathbb{C}$，$z_0\in\Omega$. $\varphi(z)$ 是 $\Omega$ 上 Riemann 映射，满足 $\varphi(z_0)=0$，$\varphi'(z_0)>0$. 如果 $f(z)$ 是 $\Omega$ 上全纯函数，满足 $f(z_0)=0$ 且 $|f(z)|<1$，$z\in\Omega$. 证明 $|f'(z_0)|\le\varphi'(z_0)$，且等号成立的充要条件是 $f(z)=\mathrm{e}^{\mathrm{i}\theta}\varphi(z)$.

**习题 4** @200

设 $\Omega\subset\mathbb{C}$ 是单连通区域，$\Omega\ne\mathbb{C}$，$z_0\in\Omega$. 记 $\mathcal{A}$ 是 $\Omega$ 上满足规范化条件 $f(z_0)=0$，$f'(z_0)=1$ 的全纯函数全体. 对 $f(z)\in\mathcal{A}$，令

$$R(f)=\sup\{|w|:w\in\partial f(\Omega)\},\qquad r(f)=\inf\{|w|:w\in\partial f(\Omega)\}.$$

证明：$R(f)\ge1/\varphi'(z_0)$，其中 $\varphi(z)$ 是 $\Omega$ 上满足 $\varphi(z_0)=0$，$\varphi'(z_0)>0$ 的 Riemann 映射. 又若 $f(z)$ 单叶，则 $r(f)\le1/\varphi'(z_0)$. 上面两个不等式等号成立的充要条件是 $f(z)=\varphi(z)/\varphi'(z_0)$.

**习题 5** @200

在 Riemann 映射定理证明的最后一步，我们证明了如果 $\varphi(z)\ne a\in\mathbb{D}$，那么，我们可以构造一个函数 $\psi(z)$ 使得 $\psi'(z_0)>\varphi'(z_0)$. 如果我们构造 $\psi(z)$ 使得 $\psi'(z_0)$ 尽可能大，最大可以多大？是否可以取到使得 $\psi'(z_0)$ 达到最大的函数？

**习题 6** @200

设 $f:\mathbb{D}\to\mathbb{D}$ 全纯，$f(0)=0$ 且 $f(z)\ne a$，$z\in\mathbb{D}$，这里 $0<a<1$. 证明：

$$|f'(0)|\le\frac{2a\log1/a}{1-a^2}.$$

等号成立的充要条件是

$$f(z)=\frac{a-h(z)}{1-ah(z)},\qquad\text{其中}\quad h(z)=\mathrm{e}^{\frac{1-\mathrm{e}^{\mathrm{i}\theta}z}{1+\mathrm{e}^{\mathrm{i}\theta}z}\log a},\quad\theta\in\mathbb{R}.$$

**习题 7** @200

设 $\Omega\subset\mathbb{C}$ 是有界单连通区域，$z_0\in\Omega$. $f_0:\Omega\to D_0\subset\mathbb{D}$ 是共形映射，满足 $f_0(z_0)=0$. 构造共形映射序列 $\{f_n\}$ 和区域序列 $D_n\subset\mathbb{D}$ 如下：假设 $f_n,D_n$ 已定义好，如果 $D_n=\mathbb{D}$，则 $f_{n+1}\equiv f_n$；否则取 $w_n\in\mathbb{D}\setminus D_n$ 使得 $|w_n|=\inf\limits_{w\in\mathbb{D}\setminus D_n}|w|$，令

$$\varphi_n(z)=\frac{f_n(z)-w_n}{1-\overline{w_n}f_n(z)},\qquad z\in\Omega,$$

$\psi_n(z)$ 是 $\sqrt{\varphi_n(z)}$ 在 $\Omega$ 上的一个单值支，则

$$f_{n+1}(z)=\frac{\psi_n(z)-\psi(z_0)}{1-\psi_n(z_0)\psi_n(z)},\qquad z\in\Omega.$$

证明：$\{f_n(z)\}$ 有子列在 $\Omega$ 上内闭一致收敛于共形映射 $f:\Omega\to\mathbb{D}$.

### 6.4 边界对应（p200–205）

设 $f(z)$ 是 $\mathbb{D}$ 到 $\Omega$ 的共形映射。问题：当 $z\to\zeta\in\partial\mathbb{D}$ 时，是否有 $f(z)\to w\in\partial\Omega$？进一步，在什么情况下，$f(z)$ 可以延拓为 $\overline{\mathbb{D}}$ 到 $\overline{\Omega}$ 的同胚？由引理 6.10，可以假定 $\Omega$ 有界区域。

如果 $\gamma:[a,b)\to\mathbb{C}$ 是一条光滑半开曲线，则其长度定义为$$\ell(\gamma)=\lim_{t\to b^-}\int_a^t|\gamma'(\tau)|\,\mathrm{d}\tau.$$

**引理 6.11 (有限长度曲线的极限)** @201

如果半开曲线 $\gamma:[a,b)\to\mathbb{C}$ 具有有限长度，则 $\lim_{t\to b^-}\gamma(t)$ 存在。

**定理 6.12 (Fatou 与 Riesz 定理)** @201

设 $\Omega\subset\mathbb{C}$ 是有界单连通区域，$f:\mathbb{D}\to\Omega$ 是共形映射。则对几乎所有的 $\theta\in[0,2\pi)$（Lebesgue 测度下），极限 $\lim_{r\to1^-}f(r\mathrm{e}^{\mathrm{i}\theta})\in\partial\Omega$ 存在。并且，对任意 $\zeta\in\partial\Omega$，集合$$E=\left\{\theta\in[0,2\pi):\ \lim_{r\to1^-}f(r\mathrm{e}^{\mathrm{i}\theta})=\zeta\right\}$$是一个零测集。

**引理 6.13 (Wolff 引理)** @202

设 $\Omega\subset D(0,R_0)$ 是有界区域，$f(z)$ 是 $\mathbb{D}$ 到 $\Omega$ 的共形映射。又设 $z_0\in\partial\mathbb{D}$，$\gamma_r:=\{z\in\mathbb{D}:|z-z_0|=r\}$ 以及 $\Gamma_r=f(\gamma_r)$，$(0<r<1)$。那么，对任意 $0<\rho<1$，$$\inf_{\rho<r<\sqrt{\rho}}\ell(\Gamma_r)\le\frac{2\pi R_0}{\sqrt{\log(1/\rho)}}.$$特别地，存在 $r_n\to0^+$ 使得 $\Gamma_{r_n}$ 的长度 $\ell(\Gamma_{r_n})\to0$，$(n\to\infty)$。

**定理 6.14 (Carathéodory 边界对应定理)** @203

设 $\Omega\subset\mathbb{C}$ 是有界单连通区域，$f(z)$ 是 $\mathbb{D}$ 到 $\Omega$ 的共形映射，则下列两条等价：

(1) $f(z)$ 可以延拓成 $\overline{\mathbb{D}}$ 到 $\overline{\Omega}$ 的同胚。

(2) $\Omega$ 是 Jordan 区域（即由简单闭曲线所围的有界区域）。

**注 6.15 (连续延拓的条件)** @205

如果仅要求 $f(z)$ 可以延拓成 $\overline{\mathbb{D}}$ 到 $\overline{\Omega}$ 的连续映射，则充要条件是 $\partial\Omega$ 局部连通。如果 Hausdorff 空间 $X$ 中任意一点都有连通拓扑基，则称 $X$ 是局部连通的。对于 $\mathbb{C}$ 中连通紧集 $X$，给定 $z_0\in X$，如果对任意 $\varepsilon>0$，存在 $z_0$ 在 $X$ 中的连通邻域 $E$ 使得 $\operatorname{diam}(E)<\varepsilon$，则称 $X$ 在 $z_0$ 处局部连通。如果 $X$ 在每一点处都局部连通，则称 $X$ 局部连通。（这里，$E$ 是 $z_0$ 在 $X$ 中的邻域是指存在 $z_0$ 在 $\mathbb{C}$ 中的邻域 $U$ 使得 $E=U\cap X$。）

例如，$\Omega=\mathbb{D}\setminus[0,1)$，则 Riemann 映射 $f:\mathbb{D}\to\Omega$ 仍可连续延拓到 $\overline{\mathbb{D}}$ 上，此时，延拓后的映射在 $\partial\mathbb{D}$ 上不是单射，$(0,1)$ 上的每一点 $x$ 对应于 $\partial\mathbb{D}$ 上的二个点，分别对应于 $x\in(0,1)$ 的上沿和下沿。

**注 6.16 (沿 Jordan 弧的延拓)** @205

设 $f:\Omega\to\Omega'$ 共形，设 $\gamma\subset\partial\Omega$ 是 Jordan 弧，$\Gamma\subset\partial\Omega'$ 也是 Jordan 弧。如果当 $z\to\gamma$ 时，$f(z)\to\Gamma$，则 $f(z)$ 可以延拓成 $\Omega\cup\gamma$ 上的连续函数，使得 $f(\gamma)\subset\Gamma$。

#### 习题（p205）

**习题 1** @205

设 $\Omega$ 是 Jordan 区域，给定 $\partial\mathbb{D}$ 上按正向排列的不同三点 $\zeta_1,\zeta_2,\zeta_3$ 以及 $\partial\Omega$ 上按正向排列的不同三点 $\omega_1,\omega_2,\omega_3$. 证明：存在唯一的 $\mathbb{D}$ 到 $\Omega$ 的 Riemann 映射 $\varphi(z)$ 使得其到 $\overline{\mathbb{D}}$ 的连续延拓满足 $\varphi(z_1)=\omega_1$，$\varphi(z_2)=\omega_2$，$\varphi(z_3)=\omega_3$.

### 6.5 偏差定理（p206–212）

**定义 (S 类函数)** @206

考虑单位圆 $\mathbb{D}$ 上单叶函数 $f(z)$，给定规范化条件 $f(0)=0$，$f'(0)=1$。定义$$\mathcal{S}=\{f(z):f(z)\ \text{在}\ \mathbb{D}\ \text{上单叶},\ f(0)=0,\ f'(0)=1\}.$$$\mathcal{S}$ 中函数称为 $\mathcal{S}$ 类函数。如果 $f(z)\in\mathcal{S}$，则有幂级数展开式$$f(z)=z+a_2z^2+a_3z^3+\cdots. \tag{6.2}$$

**定义 (Σ 类函数)** @206

定义$$\Sigma=\left\{g(z):g(z)\ \text{在}\ \mathbb{C}\setminus\overline{\mathbb{D}}\ \text{上单叶},\ g(\infty)=\infty,\ \lim_{z\to\infty}\frac{g(z)}{z}=1\right\}.$$$\Sigma$ 中函数称为 $\Sigma$ 类函数。如果 $g(z)\in\Sigma$，则有 Laurent 展开式$$g(z)=z+b_0+\frac{b_1}{z}+\frac{b_2}{z^2}+\cdots. \tag{6.3}$$如果 $g(z)\in\Sigma$，且其 Laurent 展开式中常数项系数 $b_0=0$，则称 $g(z)$ 是 $\Sigma^0$ 类函数。显然，$f(z)\in\mathcal{S}$ 当且仅当 $g(z)=1/f(1/z)\in\Sigma$。

**定理 6.17 (Gronwell 面积定理)** @206

设 $g(z)\in\Sigma$，则其 Laurent 展开式 (6.3) 的系数满足$$\sum_{n=1}^{\infty}n|b_n|^2\le 1. \tag{6.4}$$

**推论 6.18** @207

设 $g(z)\in\Sigma$ 满足 (6.3)，则 $|b_1|\le 1$，且 $|b_1|=1$ 的充要条件是 $g(z)=g_0(z)=z+b_0+\dfrac{e^{i\theta}}{z}$，$\theta\in\mathbb{R}$。

**注 (Zhukovski 函数)** @207

$$g_0(z)=2e^{i\theta/2}\Psi(e^{-i\theta/2}z)+b_0,$$其中，$\Psi(z)=\frac12\left(z+\frac1z\right)$ 是 Zhukovski 函数。

**引理 6.19** @207

设 $g(z)\in\Sigma$ 满足 (6.3)，记 $E=\mathbb{C}\setminus g(\mathbb{C}\setminus\overline{\mathbb{D}})$，则 $E\subset\{w:|w-b_0|\le 2\}$。且存在某个 $w\in E$ 使得 $|w-b_0|=2$ 的充要条件是 $g(z)=g_0(z)=z+b_0+\dfrac{e^{i\theta}}{z}$。

**定理 6.20 (Bieberbach 定理)** @208

设 $f(z)=z+a_2z^2+a_3z^3+\cdots\in\mathcal{S}$，则 $|a_2|\le 2$。$|a_2|=2$ 的充要条件是$$f(z)=k_\theta(z)=\frac{z}{(1-e^{i\theta}z)^2},\qquad \theta\in\mathbb{R}.$$

**注 (Koebe 函数)** @208

$k_0(z)=\dfrac{z}{(1-z)^2}$ 称为 Koebe 函数，$k_\theta(z)=e^{-i\theta}k_0(e^{i\theta}z)$ 称为旋转 Koebe 函数。$k_0(z)$ 将 $\mathbb{D}$ 共形映射成割缝平面 $\mathbb{C}\setminus\left(-\infty,-\frac14\right]$。$k_0(z)$ 有 Taylor 展开式$$k_0(z)=z+2z^2+3z^3+\cdots+nz^n+\cdots.$$

**注 (Bieberbach 猜想)** @208

一个有很长历史的猜想是如下的 Bieberbach 猜想：如果 $f\in\mathcal{S}$，则 $|a_n|\le n$（$n\ge 2$）。等号对某个 $n$ 成立的充要条件是 $f(z)=k_\theta(z)$。Bieberbach 猜想在 1984 年被 de Brange 证明。

系数 $a_2$ 被称为非线性。$|a_2|\le 2$（或更一般地 $|a_n|\le n$）表明单叶函数的非线性可以被一致地控制，且这个控制与函数本身无关！因此，单叶函数在某种程度上和线性函数的差别是可以受到控制的。

**定理 6.21 (Koebe 1/4 定理)** @208

设 $f(z)\in\mathcal{S}$，则 $f(\mathbb{D})\supset D(0,1/4)$。并且，如果存在 $w\notin f(\mathbb{D})$ 使得 $|w|=1/4$，则 $f(z)=k_\theta(z)$。

**推论 6.22** @209

设 $f(z)$ 是 $\mathbb{D}$ 到 $\Omega\subset\mathbb{C}$ 的共形映射，则$$\frac14|f'(0)|\le \operatorname{dist}(f(0),\partial\Omega)\le |f'(0)|, \tag{6.5}$$这里，$\operatorname{dist}(a,E)=\inf\{|a-z|:z\in E\}$ 是 $a$ 到集合 $E$ 的距离。

**注 (等号条件与二阶导数)** @209

(6.5) 中左半不等式表明：$f(\mathbb{D})\supset D(f(0),|f'(0)|/4)$，且等号成立的充要条件是 $f(z)=f'(0)k_\theta(z)+f(0)$，右半不等式等号成立的充要条件是 $f(z)=f(0)+f'(0)z$。

由于 $a_2=f''(0)/2$，$|a_2|\le 2$ 等价于 $|f''(0)|\le 4$（如果不规范化 $f'(0)=1$，则应为 $|f''(0)|\le 4|f'(0)|$）。那么，对任意 $z\in\mathbb{D}$，能否对 $|f''(z)|$ 有所控制？

**引理 6.23** @209

设 $f(z)\in\mathcal{S}$，则$$\left|z\frac{f''(z)}{f'(z)}-\frac{2|z|^2}{1-|z|^2}\right|\le\frac{4|z|}{1-|z|^2},\qquad \forall z\in\mathbb{D}. \tag{6.6}$$

**定理 6.24 (Koebe 偏差定理)** @210

设 $f(z)\in\mathcal{S}$，$z\in\mathbb{D}$。则

(1)$$\frac{1-|z|}{(1+|z|)^3}\le|f'(z)|\le\frac{1+|z|}{(1-|z|)^3}; \tag{6.7}$$

(2)$$\frac{|z|}{(1+|z|)^2}\le|f(z)|\le\frac{|z|}{(1-|z|)^2}. \tag{6.8}$$

**注 (偏差定理的几何解释)** @211

Koebe 偏差定理的几何解释：$f(z)\in\mathcal{S}$，则 $f(z)$ 将 $D(0,r)$（$0<r<1$）映成一个区域，这个区域包含一个半径为 $r/(1+r)^2$ 的圆，且包含在一个半径为 $r/(1-r)^2$ 的圆内，而这两个圆的半径（或它们的半径之比）仅与 $r$ 有关，而与 $f(z)$ 本身无关！或者说，$f(z)$ 将圆周 $C(0,r)$ 映成一条 Jordan 曲线，这条曲线到原点的最近距离 $\ge r/(1+r)^2$，最远距离 $\le r/(1-r)^2$，最远距离和最近距离之比为 $(1+r)^2/(1-r)^2$，这是一个仅与 $r$ 有关的常数，与 $f(z)$ 无关，且当 $r\to 0$ 时，$(1+r)^2/(1-r)^2\to 1$。

**注 (一般区域上的偏差定理)** @211

设 $f(z)$ 在 $D(z_0,R)$ 上单叶，则 $g(z)=\dfrac{f(z_0+Rz)-f(z_0)}{Rf'(z_0)}\in\mathcal{S}$。因而，对 $f(z)$，偏差定理有如下形式：对任意 $z\in\overline{D(z_0,r)}$（$0<r<R$），$$\frac{1-\rho}{(1+\rho)^3}|f'(z_0)|\le|f'(z)|\le\frac{1+\rho}{(1-\rho)^3}|f'(z_0)|; \tag{6.9}$$$$\frac{\rho}{(1+\rho)^2}|Rf'(z_0)|\le|f(z)-f(z_0)|\le\frac{\rho}{(1-\rho)^2}|Rf'(z_0)|, \tag{6.10}$$这里 $\rho=r/R$。

#### 习题（p211）

**习题 1** @211

证明 $\mathcal{S}$ 类函数族是正规族，但 $\Sigma$ 类函数族不是正规族.

**习题 2** @211

设 $f(z)\in\mathcal{S}$，证明

$$\frac{1-|z|}{1+|z|}\le\left|\frac{zf'(z)}{f(z)}\right|\le\frac{1+|z|}{1-|z|}.$$

**习题 3** @211

设 $f(z)$ 在 $\mathbb{D}$ 上单叶，$\Omega=f(\mathbb{D})$，则对任意 $z\in\mathbb{D}$，

$$\frac14\left(1-|z|^2\right)|f'(z)|\le\operatorname{dist}(f(z),\partial\Omega)\le\left(1-|z|^2\right)|f'(z)|.$$

**习题 4** @211

设 $\Omega\subset\mathbb{C}$ 是单连通双曲区域，$\rho_\Omega(z)|\mathrm{d}z|$ 是 $\Omega$ 上的双曲度量，$\delta(z)=\operatorname{dist}(z,\partial\Omega)$ 是 $z\in\Omega$ 到 $\partial\Omega$ 的欧氏距离. 证明：

$$\frac{1}{2\delta(z)}\le\rho_\Omega(z)\le\frac{2}{\delta(z)}.$$

**习题 5** @211

设 $f(z)\in\Sigma$，$g(z)$ 是 $\mathbb{D}$ 上单叶函数，且有幂级数展开式 $g(z)=a_1z+a_2z^2+\cdots$. 如果 $f(\mathbb{C}\setminus\overline{\mathbb{D}})\cap g(\mathbb{D})=\varnothing$，证明：$|a_1|\le1$，等号成立的充要条件是 $f(z)=z$，$g(z)=\mathrm{e}^{\mathrm{i}\theta}z$，$\theta\in\mathbb{R}$.

**习题 6** @211

设 $a\in\mathbb{D}\setminus\{0\}$. 记 $\mathcal{F}_a=\{f(z):f(z)\ \text{是}\ \mathbb{D}\ \text{上单叶函数},\ f(z)\in\mathbb{D}\setminus\{a\},\ f(0)=0\}$. 求 $A=\sup\limits_{f\in\mathcal{F}_a}|f'(0)|$，并说明此上界是可达到的（即存在 $f(z)\in\mathcal{F}_a$ 使得 $|f'(0)|=A$）.

**习题 7** @211

设 $f(z)\in\mathcal{S}$，且满足 $\sup\limits_{z\in\mathbb{D}}|f(z)|=M\ge1$，$\forall\,z\in\mathbb{D}$. 如果 $f(\mathbb{D})\supset D(0,r)$，那么，$r$ 的最大值是多少？

## 第7章 调和函数

### 7.1 调和函数和共轭调和函数（p213–214）

**定义 (调和函数)** @213

设 $u=u(x,y)$ 是平面区域 $\Omega$ 上的实值二次连续可微函数，如果 $u$ 在 $\Omega$ 上满足$$\frac{\partial^2 u}{\partial x^2}+\frac{\partial^2 u}{\partial y^2}=0, \tag{7.1}$$则称 $u$ 是 $\Omega$ 上调和函数。

**注 (Laplace 算子)** @213

方程 (7.1) 称为 Laplace 方程，算子$$\Delta=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}$$称为 Laplace 算子。因此，Laplace 方程 (7.1) 通常简记为 $\Delta u=0$。

如果记 $z=x+iy$，$\bar z=x-iy$，利用形式偏导数 (2.16) 得，Laplace 方程可以写成如下复形式$$\Delta u=4\frac{\partial^2 u}{\partial z\partial\bar z}=0, \tag{7.2}$$即 Laplace 算子写成复形式为 $\Delta=4\dfrac{\partial^2}{\partial z\partial\bar z}$。

**定义 (复调和函数)** @213

如果 $f(z)$ 是区域 $\Omega$ 上的复二次连续可微函数，满足 $\Delta f(z)=0$，则称 $f(z)$ 是 $\Omega$ 上复调和函数。$f(z)$ 是复调和函数的充要条件是 $u(x,y)=\operatorname{Re} f(z)$ 和 $v(x,y)=\operatorname{Im} f(z)$ 都是（实）调和函数。

**定理 7.1** @213

二次连续可微的全纯函数是复调和函数，其实部、虚部都是调和函数。

**注 (复调和的必要条件)** @213

以后可以看到，二次连续可微的条件可以去掉。一般来说，一个复调和函数未必是全纯函数，因为，未必满足 Cauchy-Riemann 条件。

**定义 (共轭调和函数)** @213

设 $u$ 是区域 $\Omega$ 上调和函数，如果存在 $\Omega$ 上调和函数 $v$ 使得 $f=u+iv$ 全纯，则称 $v$ 是 $u$ 在 $\Omega$ 上的共轭调和函数。

**注 (共轭调和函数的唯一性)** @214

给定区域 $\Omega$ 上调和函数 $u$，如果能够求出其共轭调和函数 $v$，就可得到 $\Omega$ 上全纯函数 $f=u+iv$。如果调和函数 $u$ 的共轭调和函数 $v$ 存在，那么除差一个常数外，是唯一的。即如果 $v_1,v_2$ 都是调和函数 $u$ 的共轭调和函数，则 $v_2-v_1$ 是常数。

但是，调和函数在其定义区域上未必有其共轭调和函数。

**例 7.1** @214

容易验证，$\log|z|$ 是区域 $\mathbb{C}^*=\mathbb{C}\setminus\{0\}$ 上的调和函数，但在 $\mathbb{C}^*$ 上，$\log|z|$ 不是任何全纯函数的实部。

**定义 (共轭微分)** @214

设 $u$ 是区域 $\Omega$ 上调和函数，微分形式$$d^*u=-\frac{\partial u}{\partial y}dx+\frac{\partial u}{\partial x}dy=-i\left(\frac{\partial u}{\partial z}dz-\frac{\partial u}{\partial\bar z}d\bar z\right) \tag{7.3}$$称为 $u$ 的共轭微分。

**注 (共轭调和函数的积分表示)** @214

如果区域 $\Omega$ 上调和函数 $u$ 的共轭调和函数 $v$ 存在，则由 Cauchy-Riemann 方程可得 $dv=d^*u$。此时，$u$ 的共轭微分就是其共轭调和函数的微分。因此，取定 $z_0=x_0+iy_0\in\Omega$，对任意 $z=x+iy\in\Omega$，以及 $\Omega$ 内任意连接 $z_0,z$ 的曲线 $\gamma$，曲线积分$$\int_\gamma d^*u=\int_\gamma\left(-\frac{\partial u}{\partial y}dx+\frac{\partial u}{\partial x}dy\right)$$与积分路径 $\gamma$ 无关，则$$v(x,y)=\int_\gamma d^*u+c$$就定义了 $u$ 的一个共轭调和函数，这里 $c\in\mathbb{R}$ 为常数。如果区域 $\Omega$ 是圆（盘）或矩形，则可由$$v(x,y)=\int_{x_0}^{x}-\frac{\partial u}{\partial y}(s,y_0)\,ds+\int_{y_0}^{y}\frac{\partial u}{\partial x}(x,t)\,dt+c \tag{7.4}$$具体计算出 $u$ 在 $\Omega$ 上的一个共轭调和函数。特别地，在一点的一个某个邻域内，调和函数总可以按 (7.4) 确定其共轭调和函数。

#### 习题（p215）

**习题 1** @215

证明下列函数是复平面 $\mathbb{C}$ 上调和函数，并求它们的共轭调和函数：

(a) $x^2-y^2$，(b) $\sinh x\sin y$，(c) $xy+3x^2y-y^3$，(d) $\mathrm{e}^{x^2-y^2}\cos(2xy)$.

**习题 2** @215

设 $h(z)$ 是某区域上的复值调和函数. 证明：如果 $zh(z)$ 也是调和的，则 $h(z)$ 是全纯函数.

### 7.2 调和函数的孤立奇点（p215–217）

**定义 (孤立奇点与积分周期)** @215

设函数 $u(z)$ 在 $D(z_0,r)\setminus\{z_0\}$（$r>0$）上调和，则称 $z_0$ 是调和函数 $u(z)$ 的一个孤立奇点。定义$$P=\int_{|z-z_0|=\varepsilon}d^*u,\qquad (0<\varepsilon<r).$$则称 $P$ 是 $u(z)$ 在孤立奇点 $z_0$ 处的积分周期。

由定理 3.20，上述定义与 $\varepsilon$ 的选取无关。

**例 7.3 (对数函数的积分周期)** @216

考虑 $D(z_0,r)\setminus\{z_0\}$ 上的调和函数 $\log|z-z_0|$。那么，在 $D(z_0,r)\setminus[z_0,z_0+r)$ 上，$\log|z-z_0|$ 有共轭调和函数 $\arg(z-z_0)$，因此，$$d^*\log|z-z_0|=d\arg(z-z_0).$$当 $|z-z_0|=\varepsilon$，记 $z-z_0=\varepsilon e^{i\theta}$，则 $d^*\log|z-z_0|=d\theta$，于是$$P=\int_{|z|=\varepsilon}d^*\log|z|=\int_0^{2\pi}d\theta=2\pi.$$

**引理 7.3 (积分周期与共轭调和函数)** @216

设 $u(z)$ 在 $D(z_0,r)\setminus\{z_0\}$ 上调和，$P$ 是 $u(z)$ 在 $z_0$ 处的积分周期。则$$\tilde u(z)=u(z)-\frac{P}{2\pi}\log|z-z_0|$$在 $D(z_0,r)$ 上有共轭调和函数 $\tilde v(z)$。

如果 $P=0$，那么，$u(z)=\tilde u(z)$ 在 $D(z_0,r)\setminus\{z_0\}$ 上有共轭调和函数 $v(z)$，令$$f(z)=e^{u(z)+iv(z)},$$则 $f(z)$ 是 $D(z_0,r)\setminus\{z_0\}$ 上全纯函数，$|f(z)|=e^{u(z)}$。

如果 $P\ne 0$，那么，$\tilde u(z)$ 在 $D(z_0,r)\setminus\{z_0\}$ 上有共轭调和函数 $\tilde v(z)$。令$$f(z)=(z-z_0)e^{\frac{2\pi}{P}(\tilde u(z)+i\tilde v(z))},$$则 $f(z)$ 是 $D(z_0,r)\setminus\{z_0\}$ 上全纯函数，且$$|f(z)|=|z-z_0|e^{\frac{2\pi}{P}\tilde u(z)}=e^{\frac{2\pi}{P}u(z)}.$$在上述两种情形中，若记 $A=1$（$P=0$ 情形）或 $A=2\pi/P$，则统一有 $|f(z)|=e^{Au(z)}$。并且对 $z\in D(z_0,r)\setminus\{z_0\}$，$f(z)\ne 0$。

(1) 如果 $u(z)$ 在 $D(z_0,r)\setminus\{z_0\}$ 上有界，则 $|f(z)|$ 在 $D(z_0,r)\setminus\{z_0\}$ 上也有界。由 Riemann 可去奇性定理，$z_0$ 是 $f(z)$ 的可去奇点，$f(z)$ 在整个 $D(z_0,r)$ 上全纯。且由 $u(z)$ 有界得到 $f(z_0)=\lim_{z\to z_0}f(z)\ne 0$。这样，$u(z)$ 可以通过 $u(z)=A\log|f(z)|$ 延拓成 $D(z_0,r)$ 上调和函数。此时，$z_0$ 称为 $u(z)$ 的可去奇点。

(2) 如果 $\lim_{z\to z_0}u(z)=\pm\infty$，那么 $\lim_{z\to z_0}f(z)=0$ 或 $\infty$。因此，$z_0$ 是 $f(z)$ 的零点或极点。假设 $z_0$ 是 $f(z)$ 的 $k$ 阶零点（$k\ge 1$），则有分解式$$f(z)=(z-z_0)^k\varphi(z),$$其中 $\varphi(z)$ 在 $D(z_0,r)$ 上全纯且不等于 $0$。于是$$u(z)=\frac1A\log|f(z)|=\frac{k}{A}\log|z-z_0|+\frac1A\log|\varphi(z)|.$$即 $u(z)$ 可表示为$$u(z)=\alpha\log|z-z_0|+u_1(z), \tag{7.5}$$这里，$\alpha\in\mathbb{R}\setminus\{0\}$，$u_1(z)$ 是 $D(z_0,r)$ 上的调和函数。具有 (7.5) 形式的奇点 $z_0$ 称为 $u(z)$ 的对数奇点。公式 (7.5) 为对数奇点的局部表示。

同理，当 $z_0$ 是 $f$ 的极点时，利用极点处的分解式$$f(z)=(z-z_0)^{-k}\psi(z),$$$z_0$ 仍为 $u(z)$ 的对数奇点。

(3) 如果 $\lim_{z\to z_0}u(z)$ 不存在，则 $\lim_{z\to z_0}f(z)$ 也不存在。因此，$z_0$ 是 $f(z)$ 的本性奇点。由 Weierstrass 定理，对任意 $w\in\overline{\mathbb{C}}$，存在点列 $z_n\in D(z_0,r)\setminus\{z_0\}$，$z_n\to z_0$ 使得 $\lim_{n\to\infty}f(z_n)=w$。从而，对任意 $x\in\mathbb{R}\cup\{\pm\infty\}$，存在 $z_n\in D(z_0,r)\setminus\{z_0\}$，$z_n\to z_0$，使得 $\lim_{n\to\infty}u(z_n)=x$。称这样的孤立奇点为 $u(z)$ 的本性奇点。

综上所述，我们有

**定理 7.4 (孤立奇点的分类)** @217

设 $u(z)$ 在 $D(z_0,r)\setminus\{z_0\}$ 上调和，那么：

(1) 如果 $u(z)$ 在 $D(z_0,r)\setminus\{z_0\}$ 上有界，则 $z_0$ 是 $u(z)$ 的可去奇点。

(2) 如果 $\lim_{z\to z_0}u(z)=\pm\infty$，则 $z_0$ 是 $u(z)$ 的对数奇点。

(3) 如果 $\lim_{z\to z_0}u(z)$ 不存在，则 $z_0$ 是 $u(z)$ 的本性奇点。

#### 习题（p218）

**习题 1** @218

设 $u(z)$ 在 $\{|z|>R\}$ 上调和，称 $\infty$ 是 $u(z)$ 的孤立奇点，给出 $\infty$ 作为调和函数 $u(z)$ 的孤立奇点的分类，并给出其特征描述.

**习题 2** @218

设 $z_0$ 是全纯函数 $f(z)$ 的孤立奇点，则 $z_0$ 是调和函数 $u(z)=\operatorname{Re}f(z)$ 的怎样的奇点？

**习题 3** @218

设 $u(z)$ 在穿孔圆 $\{0<|z|<\rho\}$ 上调和，且当 $z\to0$ 时

$$\frac{u(z)}{\log(1/|z|)}\to0.$$

证明 $0$ 是 $u(z)$ 的可去奇点.

**习题 4** @218

设 $u(z)$ 在 $\mathbb{C}\setminus\{0,1\}$ 上调和，证明 $u(z)$ 在 $\mathbb{C}\setminus\{0,1\}$ 上有共轭调和函数的充要条件是 $u(z)$ 在其孤立奇点 $0,1$ 的积分周期都为 $0$.

### 7.3 均值性质和极值原理（p218–219）

**定理 7.5 (均值公式)** @218

设 $u(z)$ 在区域 $\Omega$ 上调和，则对任意圆 $D(z_0,r)$ 满足 $\overline{D(z_0,r)}\subset\Omega$，$u(z)$ 满足如下均值公式$$u(z_0)=\frac{1}{2\pi}\int_0^{2\pi}u(z_0+re^{i\theta})d\theta. \tag{7.6}$$

**定义 (均值性质)** @218

称函数 $u(z)$ 在区域 $\Omega$ 上满足均值性质，是指对任意 $z_0\in\Omega$，存在 $\rho>0$ 使得 $D(z_0,\rho)\subset\Omega$，并且对任意 $r\in(0,\rho)$，$$u(z_0)=\frac{1}{2\pi}\int_0^{2\pi}u(z_0+re^{i\theta})d\theta.$$满足均值性质的连续函数有如下极值性质。

**定理 7.6 (最大最小值原理)** @219

设 $u(z)$ 在区域 $\Omega$ 上连续且满足均值性质。如果 $u(z)$ 在 $\Omega$ 内某点处取到最大（或最小）值，则 $u(z)$ 是常值函数。特别地，非常值调和函数在其定义区域内部取不到最大、最小值。

**注 (边界取最大)** @219

如果 $\Omega$ 是有界区域，$u(z)$ 在 $\Omega$ 上调和，在 $\overline{\Omega}$ 上连续，则 $u(z)$ 在 $\overline{\Omega}$ 上的最大（最小）值在 $\partial\Omega$ 上取到。特别地，如果 $u(z)$ 在 $\partial\Omega$ 上为常数，则 $u(z)$ 在 $\Omega$ 也为常数。

**定理 7.7 (调和函数唯一性定理)** @219

设 $u(z)$ 在区域 $\Omega$ 上调和，在 $D(z_0,r)\subset\Omega$ 上 $u(z)\equiv 0$，则在整个 $\Omega$ 上，$u(z)\equiv 0$。

**注 (内部零点反例)** @219

对调和函数，在区域 $\Omega$ 内一列在内部有极限点的点列上取零值不能保证该调和函数恒为 $0$。反例：$u(z)=\operatorname{Re}z$ 在虚轴上恒为 $0$。

#### 习题（p220）

**习题 1** @220

设 $u(z)$ 在区域 $\Omega$ 上调和，$z_0\in\Omega$，$\overline{D(z_0,r)}\subset\Omega$. 证明：

$$\int_0^{2\pi}\frac{\partial}{\partial r}u(z_0+r\mathrm{e}^{\mathrm{i}\theta})\,\mathrm{d}\theta=0.$$

**习题 2** @220

设 $u(z)$ 是区域 $\Omega$ 上调和函数，证明：对任意 $z_0\in\Omega$，圆 $D(z_0,r)\subset\Omega$，成立

$$u(z_0)=\frac{1}{\pi r^2}\iint_{D(z_0,r)}u(z)\,\mathrm{d}x\mathrm{d}y.$$

**习题 3** @220

证明调和函数唯一性定理 7.7.

### 7.4 Poisson 公式（p220–221）

对调和函数是否也有像全纯函数那样圆上的 Cauchy 积分公式，圆内任一点的值可由圆周上的值所确定？对 Cauchy 公式直接取其实部不可取。但是，我们可以通过分式线性变换将圆内一点映成圆心。为此，我们需要调和函数的共形不变性。

**引理 7.8 (共形不变性)** @220

设 $w=\varphi(z)$ 是区域 $\Omega$ 到 $\Omega'$ 的共形映射，$u(w)$ 是区域 $\Omega'$ 上函数，$v(z)=u(\varphi(z))$，则 $u(w)$ 调和的充要条件是 $v(z)$ 调和。

**注 (仅需全纯)** @220

如果仅由 $u(z)$ 调和推出 $v(z)$ 调和，则 $\varphi(z)$ 只要全纯就可。

**定理 7.9 (Poisson 公式)** @220

设 $u(z)$ 在区域 $\Omega$ 上调和，$\overline{D(z_0,\rho)}\subset\Omega$。则对任意 $z\in D(z_0,\rho)$，$$u(z)=\frac{1}{2\pi}\int_0^{2\pi}u(z_0+\rho\mathrm{e}^{\mathrm{i}\theta})\frac{\rho^2-|z-z_0|^2}{|\rho\mathrm{e}^{\mathrm{i}\theta}-(z-z_0)|^2}\,\mathrm{d}\theta.\tag{7.7}$$

**注 (Poisson 核)** @221

公式 (7.7) 称为调和函数 $u(z)$ 在圆 $D(z_0,\rho)$ 上的 Poisson 公式。$$P(\zeta,z)=\frac{\rho^2-|z-z_0|^2}{|\rho\mathrm{e}^{\mathrm{i}\theta}-(z-z_0)|^2},\qquad \zeta=z_0+\rho\mathrm{e}^{\mathrm{i}\theta},$$称为圆 $D(z_0,\rho)$ 上的 Poisson 核。Poisson 核有如下各种表达式$$\begin{aligned} P(\zeta,z)&=\frac{|\zeta-z_0|^2-|z-z_0|^2}{|(\zeta-z_0)-(z-z_0)|^2}\\ &=\operatorname{Re}\left(\frac{\rho\mathrm{e}^{\mathrm{i}\theta}+(z-z_0)}{\rho\mathrm{e}^{\mathrm{i}\theta}-(z-z_0)}\right)=\operatorname{Re}\left(\frac{(\zeta-z_0)+(z-z_0)}{(\zeta-z_0)-(z-z_0)}\right)\\ &=\frac{\rho^2-r^2}{\rho^2+r^2-2\rho r\cos(\varphi-\theta)}, \end{aligned}\tag{7.12}$$这里 $\zeta=z_0+\rho\mathrm{e}^{\mathrm{i}\theta}$，$z=z_0+r\mathrm{e}^{\mathrm{i}\varphi}$。

在 Poisson 公式 (7.7) 中取 $u\equiv1$ 以及利用三角不等式，立即得到 Poisson 核的如下性质：

(1) $$\frac{1}{2\pi}\int_0^{2\pi}P(z_0+\rho\mathrm{e}^{\mathrm{i}\theta},z)\,\mathrm{d}\theta=1.$$

(2) $$\frac{\rho-|z-z_0|}{\rho+|z-z_0|}\le P(z_0+\rho\mathrm{e}^{\mathrm{i}\theta},z)\le\frac{\rho+|z-z_0|}{\rho-|z-z_0|}.$$

#### 习题（p222）

**习题 1** @222

验证 (7.12) 以及 Poisson 核的性质 (1)，(2).

**习题 2** @222

证明 Schwarz 公式 (7.15).

**习题 3** @222

设 $f(z)$ 是整函数，满足

$$\lim_{z\to\infty}\frac{1}{z}\operatorname{Re}f(z)=0.$$

证明：$f(z)$ 为常数.

**习题 4** @222

设 $u(z)$ 在复平面 $\mathbb{C}$ 上调和，$|u(z)|\le K|y|$，这里 $z=x+\mathrm{i}y$. 证明：$u(z)=ky$，其中 $k$ 为实常数，满足 $|k|\le K$.

**习题 5** @222

证明 $\mathbb{C}^*=\mathbb{C}\setminus\{0\}$ 上正调和函数是常数.

### 7.5 Poisson 积分（p222–226）

**定义 (Poisson 积分)** @222

问题：给定圆周 $C(z_0,\rho)=\{z:|z-z_0|=\rho\}$ 上连续函数 $\varphi(\zeta)$，能否找到 $D(z_0,\rho)$ 上调和函数 $u(z)$，使得当 $z\to\zeta$ 时 $u(z)\to\varphi(\zeta)$？上述问题称为圆上以 $\varphi(\zeta)$ 为边值的 Dirichlet 问题。

设 $\varphi(\zeta)$ 是圆周 $C(z_0,\rho)$ 上有界、分段连续函数，定义$$u_\varphi(z)=\frac{1}{2\pi}\int_0^{2\pi}\varphi(z_0+\rho e^{i\theta})P(z_0+\rho e^{i\theta},z)\,d\theta,\qquad z\in D(z_0,\rho) \tag{7.16}$$则称 $u_\varphi(z)$ 为 $\varphi(\zeta)$ 在 $D(z_0,\rho)$ 上的 Poisson 积分。其中 $P$ 是 Poisson 核，当 $z=z_0+re^{i\phi}$ 时有$$P(z_0+\rho e^{i\theta},z)=\frac{\rho^2-r^2}{\rho^2+r^2-2\rho r\cos(\phi-\theta)}.$$令$$f_\varphi(z)=\frac{1}{2\pi}\int_0^{2\pi}\varphi(z_0+\rho e^{i\theta})\frac{\rho e^{i\theta}+(z-z_0)}{\rho e^{i\theta}-(z-z_0)}\,d\theta+ic,\qquad z\in D(z_0,\rho). \tag{7.17}$$和定理 7.10 中证明 $f_u(z)$ 全纯一样，$f_\varphi(z)$ 是 $D(z_0,\rho)$ 上全纯函数。因此 $u_\varphi(z)=\operatorname{Re}f_\varphi(z)$ 是 $D(z_0,\rho)$ 上的调和函数。

**定理 7.11 (Poisson 积分边值性质)** @223

设 $\varphi$ 是 $C(z_0,\rho)$ 上有界、分段连续函数。如果 $\varphi(\zeta)$ 在 $\zeta_0\in C(z_0,\rho)$ 处连续，则 $\varphi(\zeta)$ 的 Poisson 积分 $u_\varphi(z)$ 满足$$\lim_{z\to\zeta_0}u_\varphi(z)=\varphi(\zeta_0).$$

如果 $\varphi(z)$ 在 $C(z_0,\rho)$ 上连续，则 $\varphi$ 的 Poisson 积分 $u_\varphi$ 在 $D(z_0,\rho)$ 上调和，由定理 7.11，$u_\varphi$ 还在 $\overline{D(z_0,\rho)}$ 上连续，且满足边值条件 $u_\varphi(\zeta)=\varphi(\zeta)$，$\zeta\in C(z_0,\rho)$。由最大、最小值原理，满足上述边值条件的调和函数是唯一的。

**定理 7.12 (调和函数等价定义)** @224

函数 $u(z)$ 在区域 $\Omega$ 上调和的充要条件是 $u(z)$ 在 $\Omega$ 上连续且满足均值性质。

**注 (局部均值性质)** @224

由于函数的调和性是一个局部性质，从上述定理的证明中可以看出，$u(z)$ 只要求满足局部均值性质就可以得到 $u(z)$ 是调和函数。这里局部均值性质是指：对任意 $z_0\in\Omega$，存在 $\rho>0$，使得 $D(z_0,\rho)\subset\Omega$，且对任意 $0<r<\rho$，$u(z)$ 在 $D(z_0,r)$ 上满足均值性质。

**定理 7.13 (调和函数序列)** @224

设 $\{u_n(z)\}$ 是区域 $\Omega$ 上调和的函数序列，则

(1) 如果 $\{u_n(z)\}$ 在 $\Omega$ 上内闭一致收敛于函数 $u(z)$，则 $u(z)$ 在 $\Omega$ 上调和。

(2) 如果 $\{u_n(z)\}$ 在 $\Omega$ 上内闭一致有界，则存在子序列 $\{u_{n_k}(z)\}$ 在 $\Omega$ 上内闭一致收敛。

**定理 7.14 (Harnack 定理)** @225

设 $\{u_n(z)\}$ 是区域 $\Omega$ 上单调增加调和函数序列，如果存在 $z_0\in\Omega$ 使得 $\{u_n(z_0)\}$ 收敛，则 $\{u_n(z)\}$ 在 $\Omega$ 上内闭一致收敛。

下面这个不等式称为 Harnack 不等式：如果函数 $u(z)$ 在 $D(z_0,\rho)$ 上调和，且 $u(z)\ge 0$，则对任意 $0<r<\rho$ 以及 $z\in D(z_0,r)$，$$\frac{\rho-r}{\rho+r}u(z_0)\le u(z)\le\frac{\rho+r}{\rho-r}u(z_0). \tag{7.22}$$

#### 习题（p225–226）

**习题 1** @225

求单位圆 $\mathbb{D}$ 上如下 Dirichlet 问题的解：在上半单位圆周取值为 $1$，下半单位圆周取值为 $-1$.

**习题 2** @225

设 $\varphi(\zeta)$ 是单位圆周上连续函数，$|\varphi(\zeta)|\le M$. 设 $u_\varphi(z)$ 是单位圆上 $\varphi(\zeta)$ 的 Poisson 积分. 证明：

$$\left|\frac{\partial u_\varphi}{\partial z}(0)\right|,\ \left|\frac{\partial u_\varphi}{\partial\bar{z}}(0)\right|\le M.$$

**习题 3** @226

设 $h(x)$ 是实轴上有界连续函数. 证明：上半平面以 $h(x)$ 为边值的 Dirichlet 问题的解为

$$u_h(z)=\frac{1}{\pi}\int_{-\infty}^{+\infty}\frac{y}{(x-t)^2+y^2}h(t)\,\mathrm{d}t,\qquad z=x+\mathrm{i}y.$$

即 $u_h(z)$ 在上半平面调和，且当 $y\to+0$ 时，$u_h(x+\mathrm{i}y)\to h(x)$.

**习题 4** @226

求上半平面调和函数 $u(z)$，使得在实轴上满足：当 $a<x<b$ 时，$u(x)=1$；当 $-\infty<x<a$ 和 $b<x<+\infty$ 时，$u(x)=0$. 这里 $-\infty<a<b<+\infty$.

**习题 5** @226

设 $a,b\in\mathbb{R}$，$\Omega$ 为区域，$g(t,z)$ 是定义在 $[a,b]\times\Omega$ 上的连续函数，且对固定 $t$，$g(t,z)$ 是关于变量 $z$ 的调和函数，证明

$$u(z)=\int_a^b g(t,z)\,\mathrm{d}t,\qquad z\in\Omega$$

是 $\Omega$ 上调和函数.

**习题 6** @226

设 $\varphi(\zeta)$ 是 $C(z_0,\rho)$ 上有界分段连续函数. 证明：在 $\varphi(\zeta)$ 的连续点 $\zeta$ 处满足 $\lim\limits_{z\to\zeta}u(z)=\varphi(\zeta)$ 的 $D(z_0,\rho)$ 上有界调和函数 $u(z)$ 是唯一的. 并举例说明，如果 $u(z)$ 没有有界条件，结论不真.

**习题 7** @226

求上半单位圆上调和函数 $u(z)$，使得满足边值条件：当 $z$ 在上半单位圆周上时，$u(z)=0$；当 $z\in[-1,1]$ 时，$u(z)=1$.

## 第8章 Dirichlet 问题

### 8.1 次调和函数（p227–229）

**定义 (Dirichlet 问题)** @227

设 $\varphi(\zeta)$ 是区域 $\Omega$ 的边界 $\partial\Omega$ 上的实值连续函数，求 $\Omega$ 上调和函数 $u(z)$ 使得当 $z\to\zeta\in\partial\Omega$ 时，$u(z)\to\varphi(\zeta)$。这个问题称为 Dirichlet 问题。等价地，是如下偏微分方程的边值问题：$$\begin{cases}\Delta u(z)=0,&z\in\Omega,\\ u(\zeta)=\varphi(\zeta),&\zeta\in\partial\Omega.\end{cases}$$

**定义 (Schwarz 问题)** @227

设 $\varphi(\zeta)$ 是区域 $\Omega$ 的边界 $\partial\Omega$ 上的实值连续函数，求 $\Omega$ 上全纯函数 $f(z)$ 使得当 $z\to\zeta\in\partial\Omega$ 时，$\operatorname{Re}f(z)\to\varphi(\zeta)$。这个问题称为 Schwarz 问题。

圆 $D(z_0,\rho)$ 上的 Dirichlet 问题的解由 (7.16) 中的 Poisson 积分 $u_\varphi(z)$ 给出。Schwarz 问题的解由 (7.17) 中的 $f_\varphi(z)$ 给出。因此，圆上的 Dirichlet 问题（以及 Schwarz 问题）是可解的。

如果一个区域 $\Omega$ 可以共形映射到单位圆 $\mathbb{D}$，并且共形映射可连续延拓到边界，则利用调和函数的共形不变性（引理 7.8），其上的 Dirichlet 问题（以及 Schwarz 问题）也是可解的。例如，上半平面 $\mathbb{H}$ 上 Dirichlet 问题的解为$$u(z)=\frac{1}{2\pi i}\int_{-\infty}^{+\infty}\varphi(t)\frac{z-\bar z}{|t-z|^2}\,dt,\qquad z\in\mathbb{H}_u. \tag{8.1}$$由于 $\dfrac{z-\bar z}{2i}\dfrac{1}{|t-z|^2}=\operatorname{Re}\dfrac{1}{i(t-z)}$，Schwarz 问题的解为$$f(z)=\frac{1}{\pi i}\int_{-\infty}^{+\infty}\frac{\varphi(t)}{t-z}\,dt+ic,\qquad z\in\mathbb{H}_u. \tag{8.2}$$

**注** @227

(8.2) 中积分收敛仅仅要求 $\varphi(z)$ 有界是不够的，需要当 $t\to\infty$ 时，$\varphi(t)=O(t^{-\alpha})$，$\alpha>0$。为此，可以通过对某个固定的 $z_0\in\mathbb{H}_u$，考虑 $u(z)-u(z_0)$ 得到$$f(z)=\frac{1}{\pi i}\int_{-\infty}^{+\infty}\varphi(t)\frac{z-z_0}{(t-z)(t-z_0)}\,dt+u(z_0)+ic.$$

**定义 (次调和函数)** @228

设 $u(z)$ 是区域 $\Omega$ 上实值函数，如果对任意 $z_0\in\Omega$，存在 $\rho>0$ 使得 $D(z_0,\rho)\subset\Omega$，且成立如下次均值不等式$$u(z_0)\le\frac{1}{2\pi}\int_0^{2\pi}u(z_0+re^{i\theta})\,d\theta,\qquad \forall\,r\in(0,\rho). \tag{8.3}$$则称 $u(z)$ 在 $\Omega$ 上具有次均值性质，满足次均值性质的连续函数 $u(z)$ 称为次调和函数。

显然，$u(z)$ 调和当且仅当 $u(z)$ 和 $-u(z)$ 都是次调和函数。如果 $u(z),v(z)$ 次调和，$\alpha,\beta>0$，则 $\alpha u(z)+\beta v(z)$ 次调和。如果 $u(z)$ 次调和，$v(z)$ 调和，则 $u(z)-v(z)$ 次调和。利用次均值性质，类似于定理 7.6（调和函数的最大最小值原理）的证明，得到

**定理 8.1 (最大值原理)** @228

区域 $\Omega$ 上次调和函数 $u(z)$ 满足最大值原理：如果 $u(z)$ 在 $\Omega$ 内部某一点处取到最大值，则 $u(z)$ 为常值函数。也即：非常值次调和函数在定义区域内部取不到最大值。

最大值原理意味着：如果 $u(z)$ 在区域 $\Omega$ 上次调和，且对任意 $\zeta\in\partial\Omega$（无界时含 $\infty$），满足$$\varlimsup_{z\to\zeta}u(z)\le M.$$则 $u(z)$ 在区域 $\Omega$ 内满足 $u(z)\le M$。次调和函数有如下等价定义：

**定理 8.2 (等价定义)** @228

区域 $\Omega$ 上实值连续函数 $u(z)$ 是次调和函数的充要条件是，对任意 $D(z_0,\rho)\subset\Omega$ 以及 $D(z_0,\rho)$ 上的调和函数 $v(z)$，函数 $u(z)-v(z)$ 在 $D(z_0,\rho)$ 上满足最大值原理。

由上面的等价定义，我们可以看到，在有相同边界值的次调和函数中，调和函数最大。下面列出次调和函数的一些性质。

**定理 8.3 (基本性质)** @229

(1) 次调和函数具有共形不变性。即如果 $u(w)$ 是次调和函数，$\varphi(z)$ 是共形映射，则 $u(\varphi(z))$ 是次调和函数。

(2) 如果 $u_1(z),u_2(z),\dots,u_m(z)$ 是区域 $\Omega$ 上次调和函数，则$$u(z)=\max\{u_1(z),u_2(z),\dots,u_m(z)\}$$是 $\Omega$ 上次调和函数。

(3) 设 $u(z)$ 是区域 $\Omega$ 上次调和函数，$\overline{D(z_0,\rho)}\subset\Omega$。$u^*(z)$ 是 $D(z_0,\rho)$ 上以 $u(\zeta)$，$\zeta\in C(z_0,\rho)$ 为边值的 Poisson 积分，令$$\tilde u(z)=\begin{cases}u(z),&z\in\Omega\setminus D(z_0,\rho),\\ u^*(z),&z\in D(z_0,\rho).\end{cases}$$则 $\tilde u$ 是 $\Omega$ 上次调和函数。

#### 习题（p229–230）

**习题 1** @229

证明定理 8.3 中的 (1) 和 (2).

**习题 2** @229

证明：如果 $u$ 在区域 $\Omega$ 上调和，则 $|u|^\alpha$ ($\alpha>1$) 在 $\Omega$ 上次调和；如果 $f$ 在 $\Omega$ 上全纯，则 $|f|^\alpha$ ($\alpha>0$) 在 $\Omega$ 上次调和.

**习题 3** @230

设 $u(z)$ 是区域 $\Omega$ 上次调和函数，证明：对任意圆 $D(z_0,\rho)$ 满足 $\overline{D(z_0,\rho)}\subset\Omega$，就有

$$u(z_0)\le\frac{1}{2\pi}\int_0^{2\pi}u(z_0+\rho e^{\mathrm{i}\theta})\,\mathrm{d}\theta.$$

**习题 4** @230

设 $\{u_n\}$ 是区域 $\Omega$ 上单调递增（或递减）的次调和函数序列，且 $u_n(z)$ 收敛于连续函数 $u(z)$，证明 $u(z)$ 是 $\Omega$ 上次调和函数.

**习题 5** @230

设 $u(z)$ 是区域 $\Omega$ 上次调和函数，$g:\mathbb{R}\to\mathbb{R}$ 是连续的单调递增（下）凸函数. 证明：$g\circ u$ 是 $\Omega$ 上次调和函数.

**习题 6** @230

设 $u(z)$ 是区域 $\Omega$ 上二次连续可微函数，则 $u(z)$ 在 $\Omega$ 上次调和的充要条件是 $\Delta u\ge0$.

**习题 7** @230

如果 $u$ 是复平面 $\mathbb{C}$ 上有上界的次调和函数，证明 $u$ 是常值函数.

### 8.2 Perron 方法（p230–231）

一般有界区域上的 Dirichlet 问题解的存在性可用 Perron 方法。

**定义 (Perron 族)** @230

设 $\Omega\subset\mathbb{C}$ 是有界区域，$\varphi(\zeta)$ 是 $\partial\Omega$ 上有界实值函数。定义$$\mathcal{P}(\varphi,\Omega)=\left\{v(z):v(z)\text{ 是 }\Omega\text{ 上次调和函数},\ \varlimsup_{z\to\zeta}v(z)\le\varphi(\zeta),\ \forall\,\zeta\in\partial\Omega\right\},$$称 $\mathcal{P}(\varphi,\Omega)$ 是 $\Omega$ 上关于 $\varphi(\zeta)$ 的 Perron 族。

显然，$\mathcal{P}(\varphi,\Omega)$ 非空。事实上，取 $v(z)\equiv c$，这里 $c\le\inf_{\zeta\in\partial\Omega}\varphi(\zeta)$，则 $v(z)\in\mathcal{P}(\varphi,\Omega)$。

**定理 8.4 (Perron 函数存在性)** @230

设 $\mathcal{P}(\varphi,\Omega)$ 是 $\Omega$ 上 Perron 族，则$$u(z)=\sup\{v(z):v(z)\in\mathcal{P}(\varphi,\Omega)\}$$是 $\Omega$ 上的调和函数。称 $u(z)$ 为 $\Omega$ 上关于 $\varphi(\zeta)$ 的 Perron 函数。

#### 习题（p232）

**习题 1** @232

设 $\Omega=\{z:r<|z|<R\}$，其中 $0<r<R<+\infty$. 当 $|\zeta|=r$ 时，$\varphi(\zeta)=1$；当 $|\zeta|=R$ 时，$\varphi(\zeta)=0$. 求 $\Omega$ 上关于 $\varphi$ 的 Perron 函数 $u$.

**习题 2** @232

设 $\Omega=\mathbb{D}\setminus\{0\}$，$\varphi(\zeta)=0$，$|\zeta|=1$；$\varphi(0)=1$. 求 $\Omega$ 上关于 $\varphi$ 的 Perron 函数 $u$.

**习题 3** @232

设 $\Omega$ 是有界区域，$\varphi(\zeta)$ 是 $\partial\Omega$ 上连续函数，$z_0\in\Omega$，对任意 $\varepsilon>0$ 充分小，定义 $\Omega_\varepsilon=\Omega\setminus\overline{D(z_0,\varepsilon)}$. 记 $\varphi_\varepsilon(\zeta)=\varphi(\zeta)$，$\zeta\in\partial\Omega$；$\varphi_\varepsilon(\zeta)=0$，$\zeta\in\partial D(z_0,\varepsilon)$，若设 $u_\varepsilon$ 是 $\Omega_\varepsilon$ 上关于 $\varphi_\varepsilon$ 的 Perron 函数，证明：$u_\varepsilon$ 在 $\Omega\setminus\{z_0\}$ 上内闭一致收敛于 $\Omega$ 上关于 $\varphi$ 的 Perron 函数 $u$.

### 8.3 Dirichlet 问题的解（p232–234）

那么，如果 $\varphi(\zeta)$ 在 $\partial\Omega$ 上连续，$\Omega$ 上关于 $\varphi(\zeta)$ 的 Perron 函数 $u(z)$ 是否就是以 $\varphi(\zeta)$ 为边值的 Dirichlet 问题的解呢？一般并非如此。事实上，对于一般区域，Dirichlet 问题未必有解。

**例 (Dirichlet 问题未必有解)** @232

对区域 $\Omega=\mathbb{D}\setminus\{0\}$，令 $\varphi(\zeta)=0$，$|\zeta|=1$；$\varphi(0)=1$。如果存在 $u(z)$ 在 $\Omega$ 上调并且$$\lim_{|z|\to1}u(z)=0,\qquad \lim_{z\to0}u(z)=1.$$则 $0$ 是 $u(z)$ 的可去奇点，令 $u(0)=1$ 得 $u(z)$ 在整个 $\mathbb{D}$ 上调和。但此时，$u(z)$ 在圆心的值大于在圆周 $|z|=1$ 上的值，与最大值原理矛盾。因此，这样的调和函数 $u(z)$ 是不存在的。

**定义 (正则边界点)** @232

设 $\zeta_0\in\partial\Omega$，如果对 $\partial\Omega$ 上任意在 $\zeta_0$ 处连续的有界实值函数 $\varphi(\zeta)$，关于 $\varphi(\zeta)$ 的 Perron 函数 $u(z)$ 满足$$\lim_{z\to\zeta_0}u(z)=\varphi(\zeta_0),$$则称 $\zeta_0$ 是 $\Omega$ 的一个正则边界点。如果 $\Omega$ 的每个边界点都是正则边界点，则称 $\Omega$ 为正则区域。此时，$\Omega$ 上的任意 Dirichlet 问题都可解，也称该区域为 Dirichlet 区域。为说明怎样的边界点为正则边界点，我们引入闸函数概念。

**定义 (闸函数)** @232

设 $\zeta_0$ 是有界区域 $\Omega$ 的一个边界点。如果对任意充分小的 $\delta>0$，存在 $\zeta_0$ 的邻域 $U_\delta\subset D(\zeta_0,\delta)$ 使得在 $\Omega\cap U_\delta$ 上存在调和函数 $b_\delta(z)$ 满足

(1) $0<b_\delta(z)<1$，

(2) $\lim_{z\to\zeta_0}b_\delta(z)=0$，

(3) $\lim_{z\to\zeta}b_\delta(z)=1$，$\forall\,\zeta\in\partial U_\delta\setminus\Omega$。

那么，称 $b_\delta(z)$ 是 $\Omega$ 在 $\zeta_0\in\partial\Omega$ 处的闸函数。

**注 (闸函数的延拓)** @233

类似于定理 8.3 的证明，如果 $b_\delta(z)$ 是 $\zeta_0\in\partial\Omega$ 处的闸函数，定义$$\hat{b}_\delta(z)=\begin{cases}b_\delta(z), & z\in\Omega\cap U_\delta,\\ 1, & z\in\Omega\setminus U_\delta,\end{cases}\tag{8.6}$$那么，$-\hat{b}_\delta(z)$ 是 $\Omega$ 上的次调和函数。

**定理 8.5** @233

设区域 $\Omega$ 在其边界点 $\zeta_0$ 处有闸函数 $t_\delta(z)$，则 $\zeta_0$ 是 $\Omega$ 的正则边界点。

**注 (充要条件)** @234

事实上，上述条件是充要条件，即 $\zeta_0\in\Omega$ 是正则边界点，当且仅当 $\Omega$ 在 $\zeta_0$ 处有闸函数。下面考虑怎样的边界点有闸函数。

**定理 8.6** @234

设 $\zeta_0$ 是区域 $\Omega\subset\mathbb{C}$ 的一个边界点，如果 $\mathbb{C}_\infty\setminus\Omega$ 的包含 $\zeta_0$ 的连通分支不是单点（即为联络），则 $\Omega$ 在 $\zeta_0$ 处有闸函数。

#### 习题（p235）

**习题 1** @235

证明：一个有界区域对任意 Dirichlet 问题有解的充要条件是其边界上的每一点处都有闸函数.

### 8.4 Green 函数（p235–239）

**定义 (Green 函数定义)** @235

设区域 $\Omega\subset\mathbb{C}$，$z_0\in\Omega$，关于变量 $z$ 的函数 $g(z,z_0)$ 满足

(1) $g(z,z_0)$ 是 $\Omega\setminus\{z_0\}$ 上的正调和函数，

(2) $z_0$ 是 $g(z,z_0)$ 的对数奇点，且当 $z\to z_0$ 时，$g(z,z_0)\sim\log\dfrac{1}{|z-z_0|}$，

(3) 如果有另一函数 $h(z,z_0)$ 满足 (1)，(2)，则 $h(z,z_0)\ge g(z,z_0)$，

则称 $g(z,z_0)$ 是 $\Omega$ 上以 $z_0$ 为奇点（极点）的 Green 函数。

条件 (2) 等价于 $z_0$ 是 $g(z,z_0)+\log|z-z_0|$ 的可去奇点，即在 $\Omega$ 上调和的。

**定理 8.8 (Green 函数存在性)** @236

设 $\Omega$ 是 $\mathbb{C}$ 中有界正则区域，则对任意 $z_0\in\Omega$，$\Omega$ 上以 $z_0$ 为奇点的 Green 函数 $g(z,z_0)$ 存在，且当 $z\to\zeta\in\partial\Omega$ 时，$g(z,z_0)\to0$。

**例 (单位圆上的Green函数)** @236

$\mathbb{D}$ 上以 $0$ 为奇点的 Green 函数是 $\log\dfrac{1}{|z|}$。

**例 (圆上的Green函数)** @236

圆 $D(c,\rho)$ 上以 $z_0\in D(c,\rho)$ 为奇点的 Green 函数为$$g(z,z_0)=-\log\left|\frac{\rho(z-z_0)}{\rho^2-\overline{(z_0-c)}(z-c)}\right|. \tag{8.9}$$

对一般区域，Green 函数未必存在。例如，对任意 $z_0\in\mathbb{C}$，区域 $\mathbb{C}$ 上以 $z_0$ 为奇点的 Green 函数不存在。假设存在这样的 Green 函数 $g(z,z_0)$，则 $u(z)=g(z,z_0)+\log|z-z_0|$ 是 $\mathbb{C}$ 上调和函数，当 $|z|\to\infty$，$u(z)\to+\infty$。因此，当 $|z|=R>0$ 充分大时，$u(z)\ge u(z_0)$。这样，$u(z)$ 在 $D(0,R)$ 内部将取到最小值。矛盾。

但是，如果 Green 函数存在，则条件 (3) 保证了其唯一性。

**定理 8.9 (共形不变性)** @237

设 $\varphi(z)$ 是 $\Omega$ 到 $\Omega'$ 的共形映射，$z_0\in\Omega$，$w_0=\varphi(z_0)\in\Omega'$。那么，$\Omega'$ 上 Green 函数存在的充要条件是 $\Omega$ 上的 Green 函数存在。且如果用 $g_\Omega(z,z_0)$ 和 $g_{\Omega'}(w,w_0)$ 分别表示 $\Omega$ 和 $\Omega'$ 上 Green 函数，则$$g_\Omega(z,z_0)=g_{\Omega'}(\varphi(z),\varphi(z_0)).$$

**推论 8.10** @237

如果 $\Omega\subset\mathbb{C}$ 是单连通区域，且 $\Omega\ne\mathbb{C}$，则 $\Omega$ 上以 $z_0\in\Omega$ 为奇点的 Green 函数 $g(z,z_0)$ 存在。且当 $z\to\zeta\in\partial\Omega$ 时，$g(z,z_0)\to0$。

对于一般区域 $\Omega\subset\mathbb{C}$，存在有界正则区域序列 $\Omega_n$，使得 $\Omega_n\subset\Omega_{n+1}$，$\bigcup_n\Omega_n=\Omega$。例如，取 $\Omega_n=\{z\in\Omega:\operatorname{dist}(z,\partial\Omega)>1/n,\,|z|<n\}$。对任意 $z_0\in\Omega$，当 $n$ 充分大时，有 $z_0\in\Omega_n$。记 $g_n(z,z_0)$ 为 $\Omega_n$ 上以 $z_0$ 为奇点的 Green 函数，那么 $u_n(z)=g_n(z,z_0)+\log|z-z_0|$ 是 $\Omega_n$ 上调和的。由于 $\Omega_n\subset\Omega_{n+1}$，得 $0=g_n(z,z_0)\le g_{n+1}(z,z_0)$，$z\in\partial\Omega_n$。因此，$u_n(z)\le u_{n+1}(z)$，$z\in\partial\Omega_n$。由最大值原理，$u_n(z)\le u_{n+1}(z)$，$z\in\Omega_n$，即 $\{u_n(z)\}$ 是单调递增序列。由 Harnack 定理，$\{u_n(z)\}$ 或者内闭一致收敛于 $\Omega$ 上的调和函数 $u(z)$，或者内闭一致趋于 $+\infty$。对于前者，容易验证$$g(z,z_0)=\log\frac{1}{|z-z_0|}+u(z) \tag{8.10}$$为 $\Omega$ 上 Green 函数；对于后者，我们说区域 $\Omega$ 上不存在 Green 函数。上述定义不依赖于区域列 $\Omega_n$ 的选取。

**注 8.11** @238

区域 $\Omega$ 上是否存在 Green 函数是区域的特性，和 Green 函数的奇点无关。即，如果对某个 $z_0\in\Omega$，$g(z,z_0)$ 存在，那么，对任意 $z_0\in\Omega$，$g(z,z_0)$ 都存在。

**注 8.12** @238

如果 $\Omega$ 是有界区域，则 Green 函数存在。且如果 $u(z)$ 是 $\Omega$ 上关于边界函数 $\varphi(\zeta)=\log|\zeta-z_0|$ 的 Perron 函数，则 $\Omega$ 的 Green 函数为$$g(z,z_0)=\frac{1}{|z-z_0|}+u(z).$$

**注 8.13** @238

Green 函数 $g(z,w)$ 关于变量 $w\in\Omega$ 调和，且有对称性 $g(z,w)=g(w,z)$，$z,w\in\Omega$。

如果区域的边界比较光滑，利用 Green 函数可给出 Dirichlet 问题的解的表达式。在下面，我们都假定 $\Omega$ 是由有限条全纯曲线所围的区域。

对任意 $\zeta\in\partial\Omega$，Green 函数 $g(z,z_0)$ 在 $D(\zeta,r)\cap\Omega$ 内有共轭调和函数 $v(z)$ 使得 $f(z)=g(z,z_0)+\mathrm{i}v(z)$ 全纯。由于当 $z\to\partial\Omega$ 时，Green 函数 $g(z,z_0)\to0$，即 $\operatorname{Re}f(z)\to0$。由 Schwarz 对称原理，$f(z)$ 可以解析延拓到 $D(\zeta,r)$，从而其实部 $g(z,z_0)$ 可延拓成 $D(\zeta,r)$ 上调和函数。由此，$g(z,z_0)$ 在 $\partial\Omega$ 的某个邻域内调和。

**引理 8.14** @239

设 $u(z),v(z)$ 在 $\overline{\Omega}$ 有连续 $2$ 阶导数，则$$\int_{\partial\Omega}u(z)d^*v(z)-v(z)d^*u(z)=\iint_\Omega\left[u(z)\Delta v(z)-v(z)\Delta u(z)\right]dxdy. \tag{8.11}$$特别地，如果 $u(z),v(z)$ 在 $\Omega$ 上调和，则$$\int_{\partial\Omega}u(z)d^*v(z)-v(z)d^*u(z)=0,\qquad\int_{\partial\Omega}d^*u(z)=0. \tag{8.12}$$

**定理 8.15** @239

设 $u(z)$ 是 $\Omega$ 上调和函数，且在 $\overline{\Omega}$ 上有连续二阶导数，设 $g(z,z_0)$ 是 $\Omega$ 上以 $z_0\in\Omega$ 为奇点的 Green 函数，则有如下 Green-Poisson 公式：$$u(z_0)=-\frac{1}{2\pi}\int_{\partial\Omega}u(\zeta)d^*g(\zeta,z_0). \tag{8.13}$$

#### 习题（p243）

**习题 1** @243

验证 (8.9) 并求上半平面的 Green 函数.

**习题 2** @243

(1) 设 $\Omega=\mathbb{D}\cap\mathbb{H}$ 为上半单位圆，$E=[-1,1]$，求调和测度 $\omega_\Omega(z,E)$，$(z\in\Omega)$；

(2) 设 $\Omega=\{z:r_1<|z|<r_2\}$，$E=\{z:|z|=r_1\}$ 为圆环域，求调和测度 $\omega_\Omega(z,E)$，$(z\in\Omega)$.

**习题 3** @243

设 $A(r,R)=\{z\in\mathbb{C}:r<|z|<R\}$，这里 $0<r,R<+\infty$. 证明：不存在 $A(r,R)$ 上的全纯函数 $f(z)$ 使得 $\operatorname{Re}f(z)=0$，$|z|=r$；$\operatorname{Re}f(z)=1$，$|z|=R$.

**习题 4** @243

给出用 Green 函数证明 Riemann 映射定理的严格证明.

**习题 5** @243

证明注 8.11，注 8.13.

**习题 6** @243

设 $\Omega$ 是有分段光滑边界的有限连通有界区域，$E_1,E_2,\ldots,E_{n-1}$ 是 $\Omega$ 的有界余分支的边界. 记 $\omega_k(z)=\omega_\Omega(z;E_k)$，$k=1,2,\ldots,n-1$. 证明：调和函数 $\sum_{k=1}^{n-1}\lambda_k\omega_k$ 有共轭调和函数的充要条件是

$$\lambda_k=0,\quad \forall\,k=1,2,\ldots,n-1.$$

### 8.5 调和测度（p240–244）

和调和函数有关的另一重要概念是调和测度。先考虑一个特殊情形。对任意给定的 $z\in\mathbb{D}$，以及 $\partial\mathbb{D}=C(0,1)$ 上有界分段连续函数 $\varphi(\zeta)$，我们有 Poisson 积分$$u_\varphi(z)=\frac{1}{2\pi}\int_0^{2\pi}\varphi(e^{i\theta})\frac{1-|z|^2}{|e^{i\theta}-z|^2}\,d\theta=\frac{1}{2\pi i}\int_{|\zeta|=1}\varphi(\zeta)\frac{1-|z|^2}{|\zeta-z|^2}\frac{d\zeta}{\zeta}, \tag{8.17}$$这里 $u_\varphi(z)$ 在 $\mathbb{D}$ 上调和。上述积分对 $\partial\mathbb{D}$ 上任意有界 Borel 可测函数 $\varphi(\zeta)$ 都存在，并且仍有 $u_\varphi(z)$ 是调和函数。

**定义 (圆盘上的调和测度)** @240

特别对 $\partial\mathbb{D}$ 上任意 Borel 可测集 $E\subset\partial\mathbb{D}$，下面积分$$\omega_{\mathbb{D}}(z,E)=\frac{1}{2\pi i}\int_E\frac{1-|z|^2}{|\zeta-z|^2}\frac{d\zeta}{\zeta}$$存在。对给定的 $E\subset\partial\mathbb{D}$，$\omega_{\mathbb{D}}(z,E)$ 是 $\mathbb{D}$ 上调和的函数。特别当 $E$ 是 $\partial\mathbb{D}$ 上的一条弧时，$\omega_{\mathbb{D}}(z,E)$ 就是以 $\varphi(\zeta)=1_E(\zeta)$（$E$ 的特征函数）为边值的 Dirichlet 问题的解。

对固定的 $z\in\mathbb{D}$，则 $\omega_{\mathbb{D}}(z,E)$（$E\subset\partial\mathbb{D}$ 为 Borel 集）定义了 $\partial\mathbb{D}$ 上的一个 Borel 概率测度 $\omega_{\mathbb{D}}(z,\cdot)$，称为 $\mathbb{D}$ 上（在 $z$ 点）的调和测度。当 $z=0$ 时，它就是 $\partial\mathbb{D}$ 上的归一化 Lebesgue 测度（弧长测度除以 $2\pi$），此时，对于 $E$ 是 $\partial\mathbb{D}$ 上的一段弧，$\omega_{\mathbb{D}}(0,E)$ 就是弧长，或者该段弧所对的圆心角的角度（均要除以 $2\pi$）。由此，利用单位圆上共形自同构，我们可以给出对一般的 $z\in\mathbb{D}$，$\omega_{\mathbb{D}}(z,E)$ 的几何解释（图）。

如果 $\Omega$ 是由 Jordan 曲线所围的单连通区域，则可通过 Riemann 映射定理及边界对应，定义关于 $\Omega$ 在 $z\in\Omega$ 的调和测度 $\omega_\Omega(z,E)$，这里 $E\subset\partial\Omega$ 是 Borel 集。对于由若干条全纯曲线所围的区域 $\Omega$，我们可以用 Green-Poisson 积分代替圆上的 Poisson 积分。

**定义 (一般区域的调和测度)** @240

设 $\Omega$ 是由有限条全纯 Jordan 曲线所围的区域，给定 $z\in\Omega$，对任意 Borel 可测集 $E\subset\partial\Omega$，定义$$\omega_\Omega(z,E)=-\frac{1}{2\pi}\int_E d^*g(\zeta,z)=-\frac{1}{2\pi}\int_E\frac{\partial g(\zeta,z)}{\partial n}\,ds. \tag{8.18}$$那么，$\omega_\Omega(z,\cdot)$ 为 $\partial\Omega$ 上的一个概率测度，称为 $\Omega$（在 $z$ 点）的调和测度。

由 $\omega_\Omega(z;\cdot)$ 的定义，(8.13) 或 (8.16) 可改写为$$u(z)=\int_{\partial\Omega}u(\zeta)\,d\omega_\Omega(z,\zeta).$$由于 $g(\zeta,z)=g(z,\zeta)$ 关于变量 $z$ 调和，对给定的 Borel 集 $E\subset\partial\Omega$，$\omega_\Omega(z,E)$ 是 $\Omega$ 上的调和函数。

如果 $E$ 是 $\Omega$ 的一条边界曲线或边界曲线上的一段弧，此时，$\omega_\Omega(z,E)$ 是以 $\varphi(\zeta)=1_E(\zeta)$ 为边值的 Dirichlet 问题的解（Perron 函数）。如果 $\Omega$ 是单连通区域，我们可以通过求 $\Omega$ 到垂直带域 $\{z:0<\operatorname{Re}z<1\}$ 且将 $E$ 映到直线 $\operatorname{Re}z=1$、将 $\partial\Omega\setminus E$ 映到 $\operatorname{Re}z=0$ 的共形映射 $f(z)$，然后取其实部来求得调和测度 $\omega_\Omega(z,E)$ 的表达式。

调和测度有如下基本性质：

**命题 (调和测度的基本性质)** @241

(1) $0\le\omega_\Omega(z,E)\le 1$，且 $\forall\,z\in\Omega$。

(2) 记 $E^c=\partial\Omega\setminus E$，则 $\omega_\Omega(z,E)+\omega_\Omega(z,E^c)=1$。

(3) 如果 $E_1\subset E_2\subset\partial\Omega$，则 $\omega_\Omega(z,E_1)\le\omega_\Omega(z,E_2)$。

(4) 如果 $\Omega_1\subset\Omega_2$，且 $E\subset\partial\Omega_1\cap\partial\Omega_2\ne\varnothing$，则 $\omega_{\Omega_1}(z,E)\le\omega_{\Omega_2}(z,E)$。

利用调和测度，我们可以给出有限连通区域的 Riemann 映射定理。下面对二连通区域给出证明。

**定理 8.17 (二连通区域的标准形)** @241

设 $\Omega\subset\mathbb{C}_\infty$ 是二连通区域，则 $\Omega$ 共形等价于下列典则区域之一：$\mathbb{C}^*=\mathbb{C}\setminus\{0\}$，$\mathbb{D}^*=\mathbb{D}\setminus\{0\}$，$A_R=\{w:1<|w|<R\}$（$1<R<+\infty$）。

**定义 (二连通区域的共形模)** @242

设二连通区域 $\Omega$ 共形等价于 $\{w:1<|w|<R\}$，则称 $\frac{1}{2\pi}\log R$ 为 $\Omega$ 的共形模，记为 $\operatorname{mod}\Omega$。如果 $\Omega$ 共形等价于 $\mathbb{D}^*$ 或 $\mathbb{C}^*$，则定义其共形模为 $\infty$。

可以证明，共形模的定义不依赖于共形映射的选取。这是一个共形不变量。

**注 (多连通区域的单值化)** @243

如果 $\Omega$ 是一个 $n$ 连通区域，那么，用类似的方法可以证明：存在共形映射将 $\Omega$ 映成一个圆环挖去 $n-2$ 条互不相交的同心圆弧所得区域。

**定理 (Koebe 单值化定理)** @243

一个 $n$ 连通区域 $\Omega$，如果其每个余分支都不是单点，则 $\Omega$ 共形等价于由 $\mathbb{C}_\infty$ 挖去 $n$ 个互不相交的圆盘所得区域。

贺正需和 Schramm 将上述 Koebe 定理推广为可数连通区域，对一般多连通区域的单值化，现在还是个未决问题。

## 第9章 解析延拓

### 9.1 解析延拓概念（p245–246）

**定义 (解析延拓)** @245

设区域 $\Omega_0\subset\Omega$，$f_0(z)$ 是定义在 $\Omega_0$ 上的全纯函数，$f(z)$ 是 $\Omega$ 上的全纯函数。如果$$f(z)=f_0(z),\qquad z\in\Omega_0,$$称 $f(z)$ 是 $f_0(z)$ 在 $\Omega$ 上的一个解析延拓，或 $f_0(z)$ 可解析延拓成 $f(z)$。由唯一性定理，$f_0(z)$ 的解析延拓（在给定区域上）是唯一的。

**例 9.1 (幂级数的解析延拓)** @245

设 $f_0(z)=\sum_{n=0}^{+\infty}z^n$，$z\in\mathbb{D}$；$f(z)=1/(1-z)$，$z\in\mathbb{C}\setminus\{1\}$。由于当 $z\in\mathbb{D}$ 时 $f(z)=f_0(z)$，因此，$f(z)$ 是幂级数 $\sum_{n=0}^{+\infty}z^n$ 的解析延拓。

在很多情况下，幂级数的和函数具有比该幂级数的收敛圆更大的定义域，因此，是该幂级数的解析延拓。

**注 (实函数的解析延拓)** @245

设 $f_0(x)$ 是定义在区间 $[a,b]$ 上的实函数，如果存在复平面上的区域 $\Omega\supset[a,b]$ 以及 $\Omega$ 上的全纯函数 $f(z)$ 使得 $f(x)=f_0(x)$，$x\in[a,b]$，那么，我们也称 $f(z)$ 是实函数 $f_0(x)$ 的解析延拓。自然，$f_0(x)$ 必须是 $[a,b]$ 上的实全纯函数。如 $\mathrm{e}^z$ 是 $\mathrm{e}^x$ 的解析延拓，$\cos z$ 是 $\cos x$ 的解析延拓，等等。由唯一性定理，这样的解析延拓也是唯一的。

**定义 (直接解析延拓)** @245

如果 $f_0(z)$ 在区域 $\Omega_0$ 上全纯，$f_1(z)$ 在区域 $\Omega_1$ 上全纯，且 $\Omega_0\cap\Omega_1\neq\varnothing$，在 $\Omega_0\cap\Omega_1$ 上 $f_0(z)=f_1(z)$。定义 $\Omega=\Omega_0\cup\Omega_1$ 上函数$$f(z)=\begin{cases}f_0(z),&z\in\Omega_0,\\ f_1(z),&z\in\Omega_1,\end{cases}$$则 $f(z)$ 在 $\Omega$ 上全纯，是 $f_0(z)$ 和 $f_1(z)$ 的解析延拓。我们也称 $f_0(z)$ 和 $f_1(z)$ 互为直接解析延拓，或 $f_0(z)$ 可直接解析延拓到 $f_1(z)$。

如果又有区域 $\Omega_2\cap\Omega_1\neq\varnothing$，以及 $\Omega_2$ 上全纯函数 $f_2(z)$，使得 $f_1(z)=f_2(z)$，$z\in\Omega_1\cap\Omega_2$，那么，$f_2(z)$ 是 $f_1(z)$ 的直接解析延拓，而 $f_0(z)$ 可以通过 $f_1(z)$ 解析延拓到 $f_2(z)$。

**例 (幂级数的直接延拓)** @246

例如，设 $f_1(z)$ 是圆 $D(z_1,R_1)$ 上的幂级数，$f_2(z)$ 是 $f_1(z)$ 在 $z_2\in D(z_1,R_1)$（$z_2\neq z_1$）处的幂级数展开式，如果 $f_2(z)$ 的收敛半径 $R_2>R_1-|z_1-z_2|$，则在 $D(z_1,R_1)\cap D(z_2,R_2)$ 上，$f_1(z)=f_2(z)$。$f_1(z)$ 和 $f_2(z)$ 互为直接解析延拓。

**定义 (解析延拓链)** @246

一般地，给定区域 $\Omega_0,\Omega_1,\dots,\Omega_n$ 使得 $\Omega_k\cap\Omega_{k+1}\neq\varnothing$，$k=0,1,\dots,n-1$。设 $f_0(z),f_1(z),\dots,f_n(z)$ 是分别定义在这些区域 $\Omega_0,\Omega_1,\dots,\Omega_n$ 上的全纯函数，满足 $f_k(z)=f_{k+1}(z)$，$z\in\Omega_k\cap\Omega_{k+1}$，$k=0,1,\dots,n-1$。那么，$f_0(z)$ 可以通过 $f_1(z),\dots,f_{n-1}(z)$ 解析延拓到 $f_n(z)$。此时，令 $\Omega=\bigcup_{k=0}^{n}\Omega_k$，以及$$f(z)=f_k(z),\qquad z\in\Omega_k,\qquad k=0,1,\dots,n,$$则 $f(z)$ 定义了 $\Omega$ 上的一个全纯"函数"。但是由于当 $|k-l|\ge2$ 时，也有可能 $\Omega_k\cap\Omega_l\neq\varnothing$，但 $f_k(z)\neq f_l(z)$，$z\in\Omega_k\cap\Omega_l$。因此，在 $\Omega_k\cap\Omega_l$ 上 $f(z)$ 的值不唯一，即 $f(z)$ 是一个多值函数。一般说来，任何一个多值函数都可以通过解析延拓所得到。

**例 9.2 (对数函数的解析延拓)** @246

记 $\Omega_k=\{z:(k-1)\pi/2<\arg z<(k+1)\pi/2\}$，$k=0,\pm1,\pm2,\dots$。在 $\Omega_0$ 上定义 $f_0(z)$ 是对数函数 $\log z$ 的单值支 $\log z=\log|z|+\mathrm{i}\arg z$ 使得 $\log1=0$，即 $-\pi/2<\arg z<\pi/2$。现在，在 $\Omega_k$ 上取 $f_k(z)=\log|z|+\mathrm{i}\arg z$ 使得 $\log\mathrm{i}^k=\mathrm{i}k\pi/2$，即 $(k-1)\pi/2<\arg z<(k+1)\pi/2$。那么，在 $\Omega_k\cap\Omega_{k+1}$ 上 $f_k(z)=f_{k+1}(z)$。因此，对任意 $n>0$，$f_0(z)$ 可以通过 $f_1(z),f_2(z),\dots,f_{n-1}(z)$ 解析延拓到 $f_n(z)$；同时可以经过 $f_{-1}(z),f_{-2}(z),\dots,f_{-n+1}(z)$ 解析延拓到 $f_{-n}(z)$。这样，我们可以从 $\log z$ 在一个半平面上的单值支出发，解析延拓成整个多值函数 $\log z$。并且，将相邻的 $\Omega_k$ 两两粘合，就得到 $\log z$ 的 Riemann 面，这个思想可以引出一般 Riemann 面的定义。

### 9.2 对称延拓（p246–248）

**定义 (对称区域)** @246

设 $\Omega\subset\mathbb{H}$ 是上半平面内的区域，$\ell$ 是 $\partial\Omega\cap\mathbb{R}$ 中一段或若干段区间。记 $\Omega^*=\{z\in\mathbb{C}:\bar z\in\Omega\}$，令 $\tilde\Omega=\Omega\cup\ell\cup\Omega^*$，则 $\tilde\Omega$ 是关于实轴对称的区域。

**定理 9.1 (Schwarz 对称原理 I)** @246

设 $\Omega$ 如上，$f(z)$ 是在 $\Omega\cup\ell$ 上连续，在 $\Omega$ 上全纯的函数，且当 $z\in\ell$ 时，$f(z)\in\mathbb{R}$。那么，$f(z)$ 可以解析延拓成 $\tilde\Omega$ 上全纯函数，并且满足$$f(z)=\overline{f(\bar z)},\qquad z\in\tilde\Omega \tag{9.1}$$

**定理 9.2 (Schwarz 对称原理 II)** @247

设 $f:\Omega\to\Omega'$ 是共形映射，区域 $\Omega,\Omega'\subset\mathbb{H}$，$\ell\subset\partial\Omega\cap\mathbb{R}$ 是一段或若干段区间，如果当 $z\in\Omega\to\ell$ 时，$\operatorname{Im}f(z)\to 0$。那么，$f(z)$ 可以解析延拓为 $\tilde\Omega$ 到 $\tilde\Omega'=\Omega'\cup f(\ell)\cup\Omega'^*$ 的共形映射。

**注 (对称原理的推广)** @247

由于通过分式线性变换，可以将任何直线或圆周映成实轴，并且将关于直线或圆周的对称点映成实轴的对称点，因此，上述两个定理中的实轴可以修改为任意直线或圆周，区域 $\Omega$ 可以修改为位于直线或圆周一侧的区域，并且 $\ell$ 是直线或圆周上的一段或若干段和区域边界相交的线段或弧。结论依然成立。

Schwarz 对称原理有助于我们求一些对称区域间的共形映射。

**例 9.3** @247

求共形映射 $f(z)$，将单位圆 $\mathbb{D}$ 映成复平面割去 $n$ 条射线 $\gamma_k(t)=t\mathrm{e}^{\mathrm{i}2k\pi/n}$，$t\in[1/\sqrt[4]{4},+\infty)$，$k=0,1,2,\ldots,n-1$ 所得区域。

解：取$$f(z)=\frac{z}{(1+z^n)^{2/n}}.$$具体过程暂略。

**定义 (全纯曲线)** @247

设 $\gamma$ 是复平面 $\mathbb{C}$ 中曲线，有参数表示 $\gamma(t)$（$t\in[a,b]$），如果对任一 $t_0\in(a,b)$，$\gamma(t)$ 在 $t_0$ 的某个邻域内可以展开成以 $t_0$ 为心的幂级数 $\sum_{n=0}^{+\infty}a_n(t-t_0)^n$，且 $\gamma'(t_0)\neq 0$，则称 $\gamma$ 为全纯曲线。现设全纯曲线 $\gamma$ 是一条 Jordan 弧，将 $[a,b]$ 置于复平面的实轴上，那么 $\gamma(t)$ 在 $t_0$ 点的幂级数可以看成复幂级数 $\sum_{n=0}^{+\infty}a_n(\zeta-t_0)^n$，其中 $\zeta\in D(t_0,r_0)\subset\mathbb{C}$ 是幂级数的收敛圆。适当缩小 $r_{t_0}$，可以假设这个幂级数在 $D(t_0,r_{t_0})$ 上是单叶的。令 $\tilde U=\bigcup_{t\in(a,b)}D(t,r_t)$，那么，$\gamma$ 在 $\tilde U$ 上全纯，适当缩小 $\tilde U$ 可以使得 $\gamma$ 是 $U$ 到 $\tilde V=\gamma(\tilde U)$ 的共形映射（练习）。现在，我们可以在 $\tilde V$ 上定义关于全纯曲线 $\gamma$ 的对称点：对 $z\in\tilde V$，称$$z^*=\gamma(\gamma^{-1}(z))\in\tilde V$$为 $z$ 关于 $\gamma$ 的对称点，$\tilde V$ 称为 $\gamma$ 的一个对称邻域。$\tilde V\setminus\gamma$ 有二个连通分支，分别记为 $V$ 和 $V^*$，那么，当 $z\in V$ 时，其对称点 $z^*\in V^*$，如果 $z\in\gamma$，则 $z^*=z$。显然 $z^{**}=z$。

**定理 9.3 (Schwarz 对称原理 III)** @248

设区域 $\Omega$ 的边界有一段是全纯 Jordan 弧 $\gamma$，其某一对称邻域 $\tilde V$ 满足 $V\subset\Omega$，$V^*\cap\Omega=\varnothing$。如果函数 $f(z)$ 在 $\Omega$ 上解析，在 $\Omega\cup\gamma$ 连续，且当 $z\in\gamma$ 时，$f(z)\in\mathbb{R}$。那么，$f(z)$ 可以解析延拓为 $\tilde\Omega=\Omega\cup\gamma\cup V^*$ 上的全纯函数。

**例 9.4** @248

设区域 $\Omega$ 有一段边界为全纯 Jordan 弧 $\gamma$，$f(z)$ 在 $\Omega$ 上全纯，当 $z\to\gamma$ 时，$f(z)\to\zeta_0$（常数），则 $f(z)\equiv\zeta_0$。

#### 习题（p248）

**习题 1** @248

利用对称原理，求将区域 $\mathbb{C}\setminus([-1,1]\cup[-\mathrm{i},\mathrm{i}])$ 映成 $\mathbb{C}\setminus\overline{\mathbb{D}}$ 的共形映射.

### 9.3 Schwarz-Christoffel 公式（p248–250）

设 $\Omega$ 是一个由有限条线段所围的多边形区域，我们要找共形映射 $f(z)$ 将上半平面 $\mathbb{H}$ 映成 $\Omega$。设 $\Omega$ 有顶点 $w_1,w_2,\dots,w_n$（依次按逆时针方向排列），对应的内角分别为 $\pi\alpha_1,\pi\alpha_2,\dots,\pi\alpha_n$（$0<\alpha_j<2$，$\alpha_1+\alpha_2+\dots+\alpha_n=n-2$）。按边界对应定理，$f(z)$ 可以连续延拓到实轴上，因此，存在 $a_1,a_2,\dots,a_n$ 使得 $f(a_j)=w_j$，$j=1,2,\dots,n$。不妨假定 $-\infty<a_1<a_2<\dots<a_n<+\infty$（也可以让 $a_n=\infty$）。那么，$f(z)$ 将 $[a_j,a_{j+1}]$ 一一到上地映成 $\Omega$ 的边 $[w_j,w_{j+1}]$（将 $[a_n,+\infty)\cup\{\infty\}\cup(-\infty,a_1]$ 映成 $\Omega$ 的边 $[w_n,w_1]$）。

**引理 9.4** @249

对每个 $a_j$，$f''(z)/f'(z)$ 可以解析延拓到 $a_j$ 的某个去心邻域 $D(a_j,r_j)\setminus\{a_j\}$，使得 $a_j$ 是其一级极点，具有留数 $\alpha_j-1$，即 $f''(z)/f'(z)$ 在 $a_j$ 点处的 Laurent 展开式的主要部分为 $(\alpha_j-1)/(z-a_j)$。对 $\infty$，$f''(z)/f'(z)$ 可以解析延拓到 $\infty$ 的某个邻域，并且当 $z\to\infty$ 时，$f''(z)/f'(z)\to 0$。

**定理 9.5 (Schwarz-Christoffel)** @250

设 $\Omega$ 是一个由有限条线段所围的多边形区域，其顶点依次为 $w_1,w_2,\dots,w_n$（按逆时针方向排列），对应的内角分别为 $\pi\alpha_1,\pi\alpha_2,\dots,\pi\alpha_n$（$0<\alpha_j<2$，$\alpha_1+\alpha_2+\dots+\alpha_n=n-2$）。设 $f(z)$ 是 $\mathbb{H}$ 到 $\Omega$ 的共形映射，$f(a_j)=w_j$，$a_j\in\mathbb{R}$，$j=1,2,\dots,n$，$-\infty<a_1<a_2<\dots<a_n<+\infty$。那么，$f(z)$ 满足

$$\frac{f''(z)}{f'(z)}=\frac{\alpha_1-1}{z-a_1}+\frac{\alpha_2-1}{z-a_2}+\dots+\frac{\alpha_n-1}{z-a_n}, \tag{9.2}$$

且存在常数 $A,B$ 使得

$$f(z)=A\int_{z_0}^{z}(t-a_1)^{\alpha_1-1}(t-a_2)^{\alpha_2-1}\cdots(t-a_n)^{\alpha_n-1}\,dt+B. \tag{9.3}$$

公式 (9.3) 称为 Schwarz-Christoffel 公式。公式中有 $a_1,a_2,\dots,a_n$ 这 $n$ 个未知实常数，以及 $A,B$ 两个复未知常数，通过作一个上半平面的共形自同构（保持上半平面不变的分式线性变换），其中三个实常数可以任意取定，因此，应用 Schwarz-Christoffel 公式的困难在于确定剩下的 $n-1$ 个未知常数。

**注 (顶点在无穷远)** @250

如果 $a_n=\infty$，则公式 (9.3) 仍成立，只是被积函数中因子 $(z-a_n)^{\alpha_n-1}$ 不出现。

**例 9.5 (矩形区域的共形映射)** @250

设 $R$ 是以 $\pm K/2$，$\pm K/2+\mathrm{i}K'$ 为顶点的矩形，我们来构造将上半平面映成 $R$ 的共形映射。

由对称性，我们可以让共形映射 $f(z)$ 将第一象限映成右半矩形，并可取定 $f(0)=0$，$f(K/2)=1$，$f(\mathrm{i}K')=\infty$。按 Riemann 映射定理，这个映射是存在唯一的。

#### 习题（p251）

**习题 1** @251

设 $\Delta$ 为等边三角形、等腰直角三角形、以及一个角为 $30^\circ$ 的直角三角形，确定上半平面到 $\Delta$ 的 Christoffel 公式的未知系数.

### 9.4 单值性定理（p251–254）

**定义 (全纯函数的芽)** @251

考虑在一点 $z_0$ 全纯的函数 $f_1(z)$ 和 $f_2(z)$，如果它们在 $z_0$ 的某个邻域内 $f_1(z)=f_2(z)$，那么，它们的解析延拓是相同的。我们称 $f_1(z)$ 和 $f_2(z)$ 在 $z_0$ 点是等价的。所有在 $z_0$ 点等价的全纯函数的等价类称为 $z_0$ 点的一个全纯函数“芽”（germ）。我们可以考虑全纯函数“芽”的解析延拓。注意到同一个“芽”中的函数在 $z_0$ 具有相同的幂级数展开式，而该幂级数也是这个“芽”中的一个元素，因此，我们可以考虑用幂级数作为一个全纯函数“芽”的代表，其收敛圆为其定义域，从而考虑收敛圆上幂级数的解析延拓。

**定义 (沿曲线的解析延拓)** @252

设 $z_0\in\mathbb{C}$，$f_0(z)$ 是以 $z_0$ 为心的幂级数，其收敛半径为 $R_0$，收敛圆为 $D_0=D(z_0,R_0)$。设 $\gamma$ 是以 $z_0$ 为起点的曲线，其参数表示为 $\gamma(t)$，$t\in[0,1]$，$\gamma(0)=z_0$。如果对每个 $t\in[0,1]$，存在收敛幂级数$$f_t(z)=\sum_{n=0}^{+\infty}a_n(t)(z-\gamma(t))^n,\qquad z\in D(\gamma(t),R(t)),$$这里 $R(t)$ 是 $f_t(z)$ 的收敛半径，$f_0(z)=f(z)$，$R(0)=R_0$，使得当 $s,t\in[0,1]$ 充分靠近时，$f_s(z)$ 和 $f_t(z)$ 互为直接解析延拓。那么，我们称 $f(z)$ 可以沿曲线 $\gamma$ 解析延拓。称 $f_t(z)$（$t\in[0,1]$）为 $f(z)$ 沿 $\gamma$ 的解析延拓，$f_1(z)$ 为解析延拓的终元。

**引理 9.6 (延拓的唯一性)** @252

幂级数 $f(z)$ 沿 $\gamma$ 的解析延拓由 $f(z)$ 以及曲线 $\gamma$ 唯一确定。即设曲线 $\gamma$ 的参数表示为 $\gamma(t)$，$t\in[0,1]$，如果 $f_t(z),g_t(z)$（$t\in[0,1]$）都是 $f(z)$ 沿 $\gamma$ 的解析延拓，则 $f_t(z)=g_t(z)$，$t\in[0,1]$。

**引理 9.7 (收敛半径连续)** @252

设曲线 $\gamma$ 的参数表示为 $\gamma(t)$，$t\in[0,1]$，$f_t(z)$（$t\in[0,1]$）是 $z_0=\gamma(0)$ 处的幂级数 $f(z)$ 沿 $\gamma$ 的解析延拓，$R(t)$ 是 $f_t(z)$ 的收敛半径，则 $R(t)$ 是 $t\in[0,1]$ 的连续函数，从而，$$\delta=\inf_{t\in[0,1]}R(t)>0.$$

**引理 9.8 (曲线扰动)** @252

设 $\gamma$，$\sigma$ 均为以 $z_0$ 为起点的曲线，它们的参数表示分别为 $\gamma(t)$，$\sigma(t)$，$t\in[0,1]$。设 $f(z)$ 为以 $z_0$ 为心的幂级数，$f_t(z)$ 为 $f(z)$ 沿 $\gamma$ 的解析延拓，$R(t)$ 是 $f_t(z)$ 的收敛半径，$\delta=\inf_{t\in[0,1]}R(t)>0$。如果 $|\gamma(t)-\sigma(t)|<\delta$，$g_t(z)$ 是 $f_t(z)$ 在 $\sigma(t)$ 处的幂级数展开式，则 $g_t(z)$（$t\in[0,1]$）是 $f(z)$ 沿 $\sigma$ 的解析延拓。

**定理 9.9 (单值性定理)** @253

设 $\Omega$ 是区域，$f(z)$ 在 $z_0\in\Omega$ 全纯，且沿 $\Omega$ 内任意曲线都可以解析延拓。如果 $\gamma_0$，$\gamma_1$ 是 $\Omega$ 内连接 $z_0$，$z_1\in\Omega$ 的两条曲线，且 $\gamma_0$，$\gamma_1$ 在 $\Omega$ 内同伦。那么，$f(z)$ 沿 $\gamma_0$ 和 $\gamma_1$ 解析延拓的终元相同。

**推论 9.10 (单连通上的延拓)** @253

如果 $\Omega$ 是单连通区域，$f(z)$ 在 $z_0\in\Omega$ 全纯，如果 $f(z)$ 可以在 $\Omega$ 中沿任何曲线解析延拓，则可延拓成 $\Omega$ 上单值全纯函数。

## 第10章 Zeta 函数和素数定理

### 10.1 Γ 函数（p255–260）

**定义 (Γ 函数的定义)** @255

对任意 $\operatorname{Re}s>0$，积分$$\Gamma(s)=\int_0^{+\infty}\mathrm{e}^{-t}t^{s-1}\,\mathrm{d}t\tag{10.1}$$收敛，这里 $t^{s-1}=\mathrm{e}^{(s-1)\log t}$，且在 $\{s:\operatorname{Re}s\ge\varepsilon\}$（$\forall\varepsilon>0$）上一致收敛，因而 $\Gamma(s)$ 是右半平面上全纯函数，称为 $\Gamma$ 函数。

**定理 10.1 (解析延拓与极点)** @255

$\Gamma(s)$ 可以解析延拓为 $\mathbb{C}$ 上半纯函数，以 $0,-1,-2,\dots$ 为孤立奇点，它们都是一阶极点。且在极点 $-k$（$k\ge 0$）处的留数 $\operatorname{Res}(\Gamma,-k)=(-1)^k/k!$。

利用分部积分可得递归公式$$\Gamma(s+1)=s\Gamma(s),\qquad \operatorname{Re}s>0.\tag{10.2}$$从而对任意正整数 $m$，$\operatorname{Re}s>0$，$\Gamma(s+m)=s(s+1)\cdots(s+m-1)\Gamma(s)$，或$$\Gamma(s)=\frac{\Gamma(s+m)}{s(s+1)\cdots(s+m-1)}.$$而等式右端是定义在 $\operatorname{Re}s>-m$ 上除 $s=0,-1,\dots,-(m-1)$ 外可能有一阶极点的半纯函数，因此，$\Gamma(s)$ 可以解析延拓为 $\operatorname{Re}s>-m$ 上的半纯函数。由 $m$ 的任意性，$\Gamma(s)$ 可以解析延拓为整个复平面 $\mathbb{C}$ 上的半纯函数。由唯一性定理，(10.2) 对一切 $s\ne 0,-1,-2,\dots$ 成立。

**注 (留数的积分证明)** @256

上述定理还可以用曲线积分证明：要求 $\operatorname{Re}s>0$ 是被积函数在 $0$ 有奇性，想法让积分曲线绕开 $0$ 点。考虑割缝平面 $\mathbb{C}\setminus[0,+\infty)$，作曲线 $\gamma=\gamma_\varepsilon$ 如下：从 $+\infty$ 出发沿割缝上沿左行到 $\varepsilon>0$（上沿对应点记为 $\varepsilon^+$）；再以 $0$ 为圆心、$\varepsilon$ 为半径作圆周，方向为从 $\varepsilon^+$ 到割缝下沿的 $\varepsilon^-$；再从 $\varepsilon^-$ 出发沿割缝下沿右行到 $+\infty$。考虑积分$$\frac{1}{2\pi\mathrm{i}}\int_\gamma(-\zeta)^{s-1}\mathrm{e}^{-\zeta}\,\mathrm{d}\zeta,\tag{10.3}$$其中 $(-\zeta)^s$ 在 $\mathbb{C}\setminus[0,+\infty)$ 取主值单值支，使得当 $\zeta=-1$ 时 $(-\zeta)^s=1$。由此，在正实轴上沿 $(-\zeta)^s=t^s\mathrm{e}^{-\mathrm{i}\pi s}$，在正实轴下沿 $\zeta^s=t^s\mathrm{e}^{\mathrm{i}\pi s}$。由 Cauchy 定理知，上述积分和 $\varepsilon$ 无关。

注意到$$\frac{1}{2\pi\mathrm{i}}\int_\gamma(-\zeta)^{s-1}\mathrm{e}^{-\zeta}\,\mathrm{d}\zeta =\frac{\mathrm{e}^{-\mathrm{i}\pi s}-\mathrm{e}^{\mathrm{i}\pi s}}{2\pi\mathrm{i}}\int_\varepsilon^{+\infty}t^{s-1}\mathrm{e}^{-t}\,\mathrm{d}t+\int_{|\zeta|=\varepsilon}(-\zeta)^{s-1}\mathrm{e}^{-\zeta}\,\mathrm{d}\zeta,$$即$$=-\frac{\sin\pi s}{\pi}\int_\varepsilon^{+\infty}t^{s-1}\mathrm{e}^{-t}\,\mathrm{d}t+\int_{|\zeta|=\varepsilon}(-\zeta)^{s-1}\mathrm{e}^{-\zeta}\,\mathrm{d}\zeta.$$而当 $\varepsilon\to 0$ 时，上式右端第二项积分趋于 $0$。令 $\varepsilon\to 0$，即得$$\Gamma(s)=-\frac{\pi}{\sin\pi s}\frac{1}{2\pi\mathrm{i}}\int_\gamma(-\zeta)^{s-1}\mathrm{e}^{-\zeta}\,\mathrm{d}\zeta.\tag{10.4}$$

注意到等式右端积分对任意 $s\in\mathbb{C}$ 都有意义，且是整函数。因此，$\Gamma(s)$ 可以解析延拓成 $\mathbb{C}$ 上半纯函数，可能的极点为 $\sin\pi s$ 的零点，即整数。当 $s=k$ 为正整数时，被积函数全纯，由 Cauchy 定理可得积分为 $0$，因此，$s=k\in\mathbb{Z}^+$ 是可去奇点；当 $s=0$ 或负整数 $-k$ 时，由 Cauchy 积分公式可知积分等于 $-1/k!\ne 0$，故是一阶极点，由于 $(\sin\pi s)'\big|_{s=-k}=(-1)^k\pi$，可得留数为 $(-1)^k/k!$。

**定义 (Euler 常数)** @256

由数学分析知识，记$$\gamma_n=1+\frac{1}{2}+\frac{1}{3}+\cdots+\frac{1}{n}-\log n,$$则极限 $\gamma=\lim\limits_{n\to\infty}\gamma_n$ 存在，称为 Euler 常数，$\gamma=0.5772\cdots$。

**定理 10.2 (Weierstrass 乘积公式)** @256

$$\frac{1}{\Gamma(s)}=s\mathrm{e}^{\gamma s}\prod_{k=1}^{\infty}\left(1+\frac{s}{k}\right)\mathrm{e}^{-s/k}.\tag{10.5}$$

由此 $1/\Gamma(s)$ 是一个整函数，$\Gamma(s)$ 没有零点。

**推论 10.3 (余元公式)** @257

$$\Gamma(s)\Gamma(1-s)=\frac{\pi}{\sin\pi s}.\tag{10.6}$$

特别地，$\Gamma(1/2)=\sqrt{\pi}$。

**注 (余元公式的积分表示)** @257

利用余元公式，$\Gamma(s)$ 的曲线积分 (10.4) 表示可以改写为$$\frac{1}{\Gamma(s)}=\frac{1}{2\pi\mathrm{i}}\int_{\tilde\gamma}\tau^{-s}\mathrm{e}^{\tau}\,\mathrm{d}\tau,$$其中 $\tau^s$（作为 $\tau$ 的函数）在裂缝平面 $\mathbb{C}\setminus(-\infty,0]$ 上取主值，$\tilde\gamma=-\gamma$。这只要在 (10.4) 中令 $\tau=-\zeta$ 即可。

**定理 10.4 (Legendre 倍乘公式)** @258

$$\Gamma(2s)=\frac{2^{2s-1}}{\sqrt{\pi}}\Gamma(s)\Gamma(s+1/2).\tag{10.7}$$

**定义 (双 Γ 函数)** @258

称$$\psi(s)=(\log\Gamma(s))'=\frac{\Gamma'(s)}{\Gamma(s)}\tag{10.8}$$为双 $\Gamma$ 函数。由乘积公式，$$\log\Gamma(s)=-\gamma s-\log s+\sum_{k=1}^{\infty}\left[\frac{s}{k}-\log\left(1+\frac{s}{k}\right)\right] =-\gamma s-\log s+\sum_{k=1}^{\infty}\left[\frac{s}{k}-\log(k+s)+\log k\right],$$两边求导得$$\psi(s)=-\gamma-\frac{1}{s}+\sum_{k=1}^{\infty}\left[\frac{1}{k}-\frac{1}{k+s}\right]=-\gamma+\sum_{k=0}^{\infty}\left[\frac{1}{k+1}-\frac{1}{k+s}\right].\tag{10.9}$$

**引理 10.5 (Watson 引理)** @258

设 $[0,+\infty)$ 上函数 $h(t)$ 满足 $|h(t)|\le C\mathrm{e}^{\beta t}$（$\beta>0$），且当 $t\to 0^+$ 时，有 Taylor 渐近公式$$h(t)=\sum_{k=0}^{n-1}\frac{b_k}{k!}t^k+O(t^n),\tag{10.10}$$那么，当 $\sigma=\operatorname{Re}s\to+\infty$ 时，$$f(s)=\int_0^{\infty}h(t)\mathrm{e}^{-st}\,\mathrm{d}t=\sum_{k=0}^{n-1}\frac{b_k}{s^{k+1}}+O\!\left(\frac{1}{\sigma^{n+1}}\right).\tag{10.11}$$

**定义 (渐近展开式)** @259

公式 (10.11) 中的积分称为 Laplace 积分，该式称为 $f(s)$ 的渐近公式。如果 (10.11) 对任意 $n$ 都成立（此时要求 (10.10) 对任意 $n$ 成立），则可将其记为$$f(s)\sim\sum_{k=0}^{\infty}\frac{b_k}{s^{k+1}},\qquad \operatorname{Re}s\to+\infty,$$称为 $f(s)$ 的渐近展开式。注意，此处右端级数未必收敛（通常是发散级数）。

**定理 10.6 (双 Γ 函数的渐近公式)** @259

双 $\Gamma$ 函数 $\psi(s)$ 具有如下渐近公式：当 $\sigma=\operatorname{Re}s\to+\infty$，$$\psi(s)=\log s-\frac{1}{2s}-\sum_{k=1}^{n-1}\frac{B_{2k}}{2k}\frac{1}{s^{2k}}+O\!\left(\frac{1}{\sigma^{2n}}\right),\tag{10.12}$$以及$$\log\Gamma(s)=\left(s-\frac{1}{2}\right)\log s-s+\log\sqrt{2\pi}+\sum_{k=1}^{n-1}\frac{B_{2k}}{(2k-1)(2k)}\frac{1}{s^{2k-1}}+O\!\left(\frac{1}{\sigma^{2n-1}}\right).\tag{10.13}$$

其中，对数在右半平面取主值。$B_{2k}$ 是第 $2k$ 个 Bernoulli 数，定义为 $x/(1-\mathrm{e}^{-x})$ 在 $x=0$ 处的 Taylor 展开式的系数：$$\frac{x}{1-\mathrm{e}^{-x}}=1+\frac{x}{2}+\sum_{k=1}^{\infty}\frac{B_{2k}}{(2k)!}x^{2k}.\tag{10.14}$$

**推论 10.7 (Stirling 公式)** @260

$\Gamma$ 函数有如下 Stirling 渐近公式$$\Gamma(s)=\sqrt{2\pi}s^{s-1/2}\mathrm{e}^{-s}\left(1+\frac{1}{12s}+O\!\left(\frac{1}{\sigma^2}\right)\right),\qquad \sigma=\operatorname{Re}s\to+\infty.$$

#### 习题（p260–261）

**习题 1** @260

设 $s\in\mathbb{C}$，

$$f(z)=\frac{1}{(1-z)^s}=\sum_{n=0}^{\infty}a_n(s)z^n,\qquad |z|<1$$

（这里幂函数取主值单值支）. 证明

$$a_n(s)\sim\frac{1}{\Gamma(s)}n^{s-1},\qquad n\to\infty.$$

**习题 2** @260

证明

$$|\Gamma(1/2+\mathrm{i}t)|=\sqrt{\frac{\pi}{\cosh\pi t}},\qquad t\in\mathbb{R}.$$

**习题 3** @260

证明 Legendre 倍乘公式. （提示：利用 Weierstrass 乘积公式.）

**习题 4** @261

(1) 证明

$$\int_0^{\infty}t^{s-1}\cos t\,\mathrm{d}t=\Gamma(s)\cos(\pi s/2),\qquad 0<\operatorname{Re}s<1,$$

$$\int_0^{\infty}t^{s-1}\sin t\,\mathrm{d}t=\Gamma(s)\sin(\pi s/2),\qquad -1<\operatorname{Re}s<1.$$

(2) 由此证明

$$\int_0^{\infty}\frac{\sin x}{x}\,\mathrm{d}x=\frac{\pi}{2},\qquad \int_0^{\infty}\frac{\sin x}{x^{3/2}}\,\mathrm{d}x=\sqrt{2\pi}.$$

（提示：对 $f(z)=\mathrm{e}^{-z}z^{s-1}$ 作围道积分，围道取为圆环 $\{\varepsilon<|z|<R\}$ 在第一象限部分区域的边界.）

**习题 5** @261

设

$$F(x)=\int_x^{\infty}\frac{\mathrm{e}^{x-t}}{t}\,\mathrm{d}t,\qquad x>0.$$

(1) 证明：$F(x)$ 可以延拓成右半平面全纯函数 $F(s)$（$\operatorname{Re}s>0$）.

(2) 求 $F(s)$ 当 $\operatorname{Re}s\to+\infty$ 时的渐近展开式，并说明该渐近展开式中级数是发散级数.

**习题 6** @261

在 Watson 引理中，如果 $h(t)$ 在 $t=0$ 全纯，其 Taylor 级数具有有限收敛半径，证明 $f(s)$ 的渐近展开式中级数一定是发散级数.

### 10.2 Riemann ζ 函数（p261–266）

**定义 (Riemann ζ 函数)** @261

Riemann $\zeta$ 函数定义为$$\zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s},\qquad \operatorname{Re}s>1. \tag{10.16}$$右端级数对 $\operatorname{Re}s\ge\sigma_0>1$ 绝对且一致收敛（$\forall\sigma_0>1$），因此 $\zeta(s)$ 是 $\operatorname{Re}s>1$ 上的全纯函数。

$\zeta$ 函数成为全纯数论的基础是基于其和素数之间的如下乘积公式。

**定理 10.8 (Euler 乘积公式)** @261

对 $\operatorname{Re}s>1$，$$\frac{1}{\zeta(s)}=\prod_p\left(1-\frac{1}{p^s}\right), \tag{10.17}$$这里无穷乘积 $\prod_p$ 对所有素数 $p$ 求积。

**定理 10.9** @263

$\zeta$ 函数 $\zeta(s)$ 可以解析延拓为 $\mathbb{C}$ 上半纯函数，具有唯一的极点 $s=1$，该极点为一阶极点，具有留数 $\operatorname{Res}(\zeta,1)=1$。

**定理 10.10 (函数方程)** @263

$\zeta$ 函数 $\zeta(s)$ 满足如下函数方程$$\zeta(s)=2^s\pi^{s-1}\sin\left(\frac{\pi s}{2}\right)\Gamma(1-s)\zeta(1-s). \tag{10.21}$$

**注 (零点的初步结论)** @264

利用关于 $\Gamma(s)$ 和 $\zeta(s)$ 的前述公式，可以得到函数 $\zeta(s)$ 零点的一些初步结论：

(1) 由 $\zeta(s)$ 的 Euler 乘积公式 (10.17) 知，$\zeta(s)$ 在 $\operatorname{Re}s>1$ 内没有零点；

(2) 由函数方程 (10.21) 知，$\zeta(s)$ 在 $\operatorname{Re}s<0$ 内只有零点 $s=-2,-4,-6,\ldots$，它们都是单零点。由于 $s=0$ 是 $\zeta(1-s)$ 的极点，故 $s=0$ 也不是 $\zeta(s)$ 的零点。$\operatorname{Re}s<0$ 内的零点 $s=-2,-4,-6,\ldots$ 称为 $\zeta(s)$ 的平凡零点；

(3) $\zeta(s)$ 的所有非平凡零点都位于带域 $\{s:0\le\operatorname{Re}s\le1\}$ 内，称此带域为临界带域。

**注 (Riemann 假设)** @264

**Riemann 假设**：$\zeta$ 函数的所有非平凡零点都位于临界直线 $\{s:\operatorname{Re}s=1/2\}$ 上。

**定义 (ξ 函数的对称性)** @264

注意到利用余元公式和 Legendre 倍乘公式，公式 (10.21) 可以改写为如下对称形式$$\pi^{-s/2}\Gamma\left(\frac{s}{2}\right)\zeta(s)=\pi^{-(1-s)}\Gamma\left(\frac{2-s}{2}\right)\zeta(1-s). \tag{10.22}$$如果记$$\xi(s)=\frac{s(s-1)}{2}\pi^{-s/2}\Gamma(s/2)\zeta(s),$$则有$$\xi(s)=\xi(1-s). \tag{10.23}$$由于 $\zeta(s)$ 的平凡零点正好是 $\Gamma(s/2)$ 的极点，相互抵消；因子 $s$ 和 $\Gamma(s/2)$ 的极点 $0$ 抵消；因子 $s-1$ 和 $\zeta(s)$ 极点 $1$ 抵消。故 $\xi(s)$ 是整函数，且其零点即为 $\zeta(s)$ 的非平凡零点。

**注 (假设的等价叙述)** @265

因此，Riemann 假设又可叙述为 $\xi(s)$ 的所有零点都在临界直线 $\operatorname{Re}s=1/2$ 上（或者，Riemann 假设可叙述为 $\xi(1/2+\mathrm{i}t)$ 的零点都是实数）。

**定义 (Φ 函数的延拓)** @265

可以进一步得到 $\zeta(s)$ 在临界带域的边界上也没有零点。为此，引入函数$$\Phi(s)=\sum_p\frac{\log p}{p^s},\qquad \operatorname{Re}s>1. \tag{10.24}$$这里及以后，求和号 $\sum_p$ 表示对所有素数求和。显然，(10.24) 中级数对任意 $\sigma_0>1$，在 $\operatorname{Re}s>\sigma_0$ 上绝对一致收敛，因此 $\Phi(s)$ 是 $\operatorname{Re}s>1$ 上的全纯函数。

另一方面，对 $\zeta(s)$ 的乘积公式 (10.17) 两边取对数并求导得$$-\frac{\zeta'(s)}{\zeta(s)}=\sum_p\frac{\log p}{p^s-1}=\Phi(s)+\sum_p\frac{\log p}{p^s(p^s-1)}. \tag{10.25}$$注意到等式最右端级数在 $\operatorname{Re}s>1/2$ 上内闭一致收敛，故其和函数在 $\operatorname{Re}s>1/2$ 上全纯。而左端 $-\zeta'(s)/\zeta(s)$ 是 $\mathbb{C}$ 上半纯函数，因此 $\Phi(s)$ 可以解析延拓为 $\operatorname{Re}s>1/2$ 上半纯函数，其极点为 $\zeta(s)$ 的极点或零点。这样，$s=1$ 是 $\Phi(s)$ 的一阶极点，其留数为 $1$，而若 $s_0$ 是 $\zeta(s)$ 的 $m$ 阶零点，则 $s_0$ 是 $\Phi(s)$ 的一阶极点，留数为 $-m$。

**定理 10.11** @265

$\zeta(s)$ 在直线 $\operatorname{Re}s=1$ 上没有零点。

**推论 10.12** @266

定理 10.11 的证明蕴含了它等价于：$\Phi(s)$ 在 $\operatorname{Re}s=1$ 上除 $s=1$ 外没有其他极点。

**注 (非平凡零点的位置)** @266

由对称性，$\zeta(s)$ 在 $\operatorname{Re}s=0$ 上也没有零点。因此，$\zeta(s)$ 的非平凡零点在开的带域 $\{s:0<\operatorname{Re}s<1\}$ 内。

#### 习题（p266–267）

**习题 1** @266

证明：如果 $a$ 是 $\zeta(s)$ 的一个非平凡零点，则 $\bar{a}$，$1-a$，$1-\bar{a}$ 都是 $\zeta(s)$ 的非平凡零点.

**习题 2** @266

(1) 给定数列 $\{a_n\}$，其部分和 $A_n=a_1+\cdots+a_n$ 构成的数列有界. 证明：Dirichlet 级数

$$\sum_{n=1}^{\infty}\frac{a_n}{n^s}$$

是 $\operatorname{Re}s>0$ 上的全纯函数.

（提示：用 Abel 分部求和公式证明级数在 $\operatorname{Re}s>0$ 上内闭一致收敛.）

(2) 验证 $(1-2^{1-s})\zeta(s)$ 是整函数，且

$$(1-2^{1-s})\zeta(s)=1-\frac{1}{2^s}+\frac{1}{3^s}-\frac{1}{4^s}+\cdots,\qquad \operatorname{Re}s>0.$$

**习题 3** @266

(1) 证明

$$\frac{z}{2}\cot\frac{z}{2}=1+\sum_{k=1}^{\infty}(-1)^k\frac{B_{2k}}{(2k)!}z^{2k},\qquad |z|<2\pi.$$

(2) 利用

$$\pi\cot(\pi z)=\frac{1}{z}+\sum_{n\neq0}\left(\frac{1}{z-n}+\frac{1}{n}\right)$$

验证

$$\sum_{n\neq0}\frac{1}{(z-n)^2}=\sum_{k=1}^{\infty}(-1)^{k-1}\frac{(2k-1)(2\pi)^{2k}B_{2k}}{(2k)!}z^{2(k-1)},\qquad |z|<1.$$

(3) 证明

$$\zeta(2n)=(-1)^{n-1}\frac{(2\pi)^{2n}B_{2n}}{2(2n)!},\qquad n\ge1.$$

**习题 4** @267

定义 Möbius $\mu$-函数如下：$\mu(1)=1$，

$$\mu(n)=\begin{cases}(-1)^k, & n\text{ 是 }k\text{ 个互不相同的素数的积},\\ 0, & \text{其他},\end{cases}\qquad n\ge2.$$

证明：当 $m,n$ 互素时，$\mu(mn)=\mu(m)\mu(n)$，且

$$\frac{1}{\zeta(s)}=\sum_{n=1}^{\infty}\frac{\mu(n)}{n^s},\qquad \operatorname{Re}s>1.$$

**习题 5** @267

(1) 证明

$$\log\zeta(s)=\sum_{p,m}\frac{p^{-ms}}{m}=\sum_{n=1}^{\infty}\frac{c_n}{n^s},\qquad \operatorname{Re}s>1.$$

这里，二重级数 $\sum_{p,m}(p^{-ms})/m$ 对 $p$ 素数、$m$ 正整数求和，关于 $\operatorname{Re}s>1$ 绝对收敛，内闭一致收敛.

$$c_n=\begin{cases}1/m, & n=p^m,\\ 0, & \text{其他}.\end{cases}$$

(2) 定义

$$\Lambda(n)=\begin{cases}\log p, & n=p^m,\\ 0, & \text{其他}.\end{cases}$$

证明

$$-\frac{\zeta'(s)}{\zeta(s)}=\sum_{n=2}^{\infty}\frac{\Lambda(n)}{n^s},\qquad \operatorname{Re}s>1.$$

### 10.3 素数定理（p267–271）

**定义 (素数计数函数)** @267

对正数 $x>0$，定义函数$$\pi(x)=\sum_{p\le x}1$$为不超过 $x$ 的素数个数。$\pi(x)$ 是单调递增的分段连续函数。由于素数有无穷多个，当 $x\to\infty$ 时，$\pi(x)\to\infty$。

素数定理是要估计 $\pi(x)$ 趋向于无穷的增长速度。Gauss（1792?）和 Legendre（1798）首先通过数值计算观察到 $\pi(x)$ 的增长速度大约和 $x/\log x$ 差不多，因此有了素数猜想$$\pi(x)\sim\frac{x}{\log x},\qquad x\to\infty.$$

**定义 (Chebyshev 函数)** @268

这里 $f(x)\sim g(x)$ 指 $\lim\limits_{x\to\infty}f(x)/g(x)=1$。引入函数$$\vartheta(x)=\sum_{p\le x}\log p,\qquad x>0.\tag{10.27}$$

和 $\pi(x)$ 函数一样，$\vartheta(x)$ 是单调递增分段连续函数，且和 $\pi(x)$ 之间满足$$0\le\vartheta(x)\le\pi(x)\log x,\qquad x\ge 1.$$

**引理 10.13 (素数定理的等价形式)** @268

素数定理 $\pi(x)\sim\dfrac{x}{\log x}$ 成立的充要条件是 $\vartheta(x)\sim x$。

**引理 10.14 (Chebyshev 估计)** @268

存在常数 $C>0$ 使得对 $x\ge 0$，$\vartheta(x)\le Cx$。

**引理 10.15 (Mellin 变换公式)** @269

对 $\operatorname{Re}s>1$，$$\int_1^\infty\vartheta(x)\,\frac{\mathrm{d}x}{x^{1+s}}=\frac{\Phi(s)}{s}.\tag{10.28}$$

**引理 10.16 (积分收敛性)** @270

记右端函数为 $g(s)$：$$\int_1^\infty\left(\frac{\vartheta(x)}{x}-1\right)\frac{\mathrm{d}x}{x^{1+s}}=\frac{\Phi(s+1)}{s+1}-\frac{1}{s},\qquad \operatorname{Re}s>0,\tag{10.29}$$则 $g(s)$ 在 $\operatorname{Re}s\ge 0$ 上全纯，且积分$$\int_1^\infty\left(\frac{\vartheta(x)}{x}-1\right)\frac{\mathrm{d}x}{x}=\lim_{b\to\infty}\int_1^b\left(\frac{\vartheta(x)}{x}-1\right)\frac{\mathrm{d}x}{x}=g(0)\tag{10.30}$$收敛。

**定理 10.17 (素数定理)** @271

$$\pi(x)\sim\frac{x}{\log x},\qquad x\to\infty.$$

#### 习题（p272）

**习题 1** @272

令

$$\operatorname{Li}(x)=\int_2^x\frac{\mathrm{d}t}{\log t}.$$

(1) 证明

$$\operatorname{Li}(x)=\frac{x}{\log x}+O\!\left(\frac{x}{(\log x)^2}\right),\qquad x\to+\infty.$$

由此得到 $\pi(x)\sim\operatorname{Li}(x)$.

(2) 进一步证明

$$\operatorname{Li}(x)=\frac{x}{\log x}+\frac{x}{(\log x)^2}+\frac{2x}{(\log x)^3}+\cdots+\frac{(n-1)!x}{(\log x)^n}+O\!\left(\frac{x}{(\log x)^{n+1}}\right).$$

（提示：分部积分. 然后对余项分成从 $2$ 到 $\sqrt{x}$ 以及从 $\sqrt{x}$ 到 $x$ 的积分.）

**习题 2** @272

(1) 证明：$\log\pi(x)\sim\log x$（$x\to+\infty$）.

(2) 设 $p_n$ 是第 $n$ 个素数，证明 $p_n\sim n\log n$（$n\to\infty$）.

**习题 3** @272

设 $\Lambda(n)$ 是习题 10.2 中第 5 题给出的函数，定义 Chebyshev 函数

$$\psi(x)=\sum_{n\le x}\Lambda(n).$$

证明：$\pi(x)\sim x/\log x$ 等价于 $\psi(x)\sim x$（$x\to+\infty$）.
