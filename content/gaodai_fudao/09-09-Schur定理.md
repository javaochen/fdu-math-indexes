---
chapter: 9
chapter_title: 内积空间
section: "9.9"
section_title: Schur 定理
pages: "550–554"
---

### 注 (例 9.67 的半正定版本) @550

设 $A,B$ 都是 $n$ 阶半正定实对称矩阵，求证 $AB$ 是半正定实对称矩阵的充要条件是 $AB=BA$。由例 9.64 (2) 知 $AB$ 的特征值全大于等于零，故 $AB$ 是半正定阵当且仅当它是实对称阵，即 $AB=(AB)'=BA$。

### 例 9.84 (三个半正定阵之积) @550

设 $A,B,C$ 都是 $n$ 阶半正定实对称矩阵，且 $ABC$ 是对称矩阵，即满足 $ABC=CBA$，求证 $ABC$ 是半正定阵。由例 9.82 取 $P$ 使 $P'AP=\mathrm{diag}\{1,\cdots,1,0,\cdots,0\}$、$P'CP$ 为半正定对角阵，条件与结论在合同变换下不变，故可设 $A=\mathrm{diag}\{I_r,O\}$、$C=\mathrm{diag}\{\Lambda_1,\Lambda_2\}$；由 $ABC$ 对称得 $B_{11}\Lambda_1$ 对称且 $B_{12}\Lambda_2=O$，再由 $B_{11}$ 半正定及例 9.67 的半正定版本知 $B_{11}\Lambda_1$ 半正定，于是 $ABC=\mathrm{diag}\{B_{11}\Lambda_1,O\}$ 半正定。

### 例 9.85 (Schur 定理) @550

设 $A$ 是 $n$ 阶复矩阵，求证存在 $n$ 阶酉矩阵 $U$，使 $U^{-1}AU$ 是上三角矩阵。由例 6.39 取可逆 $P$ 使 $P^{-1}AP=M$ 为上三角阵，由例 9.13 作 QR 分解 $P=UR$（$U$ 酉、$R$ 上三角），则 $A=U(RMR^{-1})U^{-1}$，而上三角阵的逆与乘积仍是上三角阵。

### 注 (实矩阵为何只能分块上三角化) @551

复矩阵可酉相似于上三角阵，实矩阵则不行：实矩阵的特征值未必是实数，正交相似不改变特征值，故一般只能正交相似于分块上三角阵（例 9.87），每一实块对应一对共轭复特征值；当特征值全为实数时退化为上三角阵（例 9.88）。这正是实情形证明更复杂的原因。

### 例 9.86 (复特征值对应的实部与虚部) @551

设 $A$ 是 $n$ 阶实矩阵，虚数 $a+b\mathrm{i}$ 是 $A$ 的特征值，$\boldsymbol{u}+\boldsymbol{v}\mathrm{i}$ 是对应的特征向量（$\boldsymbol{u},\boldsymbol{v}$ 实列向量），求证 $\boldsymbol{u},\boldsymbol{v}$ 必线性无关；若 $A$ 还是正规矩阵，则 $\boldsymbol{u},\boldsymbol{v}$ 相互正交且长度相同。比较 $A(\boldsymbol{u}+\boldsymbol{v}\mathrm{i})=(a+b\mathrm{i})(\boldsymbol{u}+\boldsymbol{v}\mathrm{i})$ 的实虚部；正规时再用 $A'$ 的特征向量关系与 $(A\boldsymbol{u},\boldsymbol{u})=(\boldsymbol{u},A'\boldsymbol{u})$ 得 $(\boldsymbol{u},\boldsymbol{v})=0$、$(\boldsymbol{u},\boldsymbol{u})=(\boldsymbol{v},\boldsymbol{v})$。

### 例 9.87 (实 Schur 定理) @551

证明 $n$ 阶实方阵 $A$ 必正交相似于分块上三角阵 $C$，其对角块为二阶实块 $A_i$（特征值为 $a_i\pm b_i\mathrm{i}$，$b_i\neq0$）与实数 $c_j$。对阶数归纳：有实特征值时取对应的单位特征向量 $e_n$，在 $L(e_n)^\perp$ 上用归纳假设；无实特征值时取 $A'$ 的复特征向量 $\alpha+\beta\mathrm{i}$，在 $U=L(\alpha,\beta)$ 的正交补上用归纳假设，$U$ 上的表示矩阵相似于 $\begin{pmatrix}a&b\\-b&a\end{pmatrix}$。

### 例 9.88 (特征值全实时的正交上三角化) @553

设 $n$ 阶实矩阵 $A$ 的特征值全是实数，求证 $A$ 正交相似于上三角矩阵。这是例 9.87 的直接推论：分块上三角阵中的二阶块必对应非实特征值，故全部消失；也可由例 6.39 与例 9.13 的实版本仿例 9.85 讨论得到。

### 例 9.89 (分块上三角正规阵) @553

设 $A,B$ 是实方阵且分块矩阵 $\begin{pmatrix}A&C\\O&B\end{pmatrix}$ 是实正规矩阵，求证 $C=O$ 且 $A,B$ 也是正规矩阵。由正规性得 $\begin{pmatrix}A&C\\O&B\end{pmatrix}\begin{pmatrix}A'&O\\C'&B'\end{pmatrix}=\begin{pmatrix}A'&O\\C'&B'\end{pmatrix}\begin{pmatrix}A&C\\O&B\end{pmatrix}$，比较左上块得 $AA'+CC'=A'A$；取迹并用 $\mathrm{tr}(A'A)=\mathrm{tr}(AA')$ 推出 $\mathrm{tr}(CC')=0$，故 $C=O$。

### 例 9.90 (实正规阵的正交相似标准型) @553

设 $A$ 是 $n$ 阶实正规矩阵，求证存在正交矩阵 $P$ 使 $P'AP=\mathrm{diag}\{A_1,\cdots,A_r,c_{2r+1},\cdots,c_n\}$，其中 $A_i=\begin{pmatrix}a_i&b_i\\-b_i&a_i\end{pmatrix}$、$c_j$ 为实数。由例 9.87 正交上三角化，再反复用例 9.89 把它化成分块对角阵；每个二阶块由例 9.86 取 $P_i=\left(\dfrac{\boldsymbol{u}}{\|\boldsymbol{u}\|},\dfrac{\boldsymbol{v}}{\|\boldsymbol{v}\|}\right)$ 即化为标准形状。
