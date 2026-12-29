# 谱半径　`def.spectral-radius`　·　说明
根 `../`

**范数与谱半径。** 从属范数给出的谱半径上界可以很松。例如 $A=\begin{pmatrix}0&9\\0.1&0\end{pmatrix}$ 满足 $\rho(A)=\sqrt{0.9}<1$，但 $\lVert A\rVert_\infty=9$。若只用矩阵空间上的向量范数，上界甚至可能失效：二阶全一矩阵的元素绝对值最大值为一，谱半径却为二。

相似保持特征多项式，因而保持谱半径；合同变换 $P^{T}AP$ 一般不保持谱半径。

**幂的增长。** 谱半径刻画矩阵幂的指数增长率，见 `thm.matrix-spectral-radius`。若 $\rho(A)=1$，仅凭这个数无法判断矩阵幂是否有界。模为一的特征值若对应非平凡 Jordan 块（`thm.jordan-canonical-form`），矩阵幂仍可能按多项式增长。例如 $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 的第 $k$ 次幂右上角为 $k$。谱半径小于一则各块的幂都趋于零。

> 续见 notes/def.spectral-radius.2.md
