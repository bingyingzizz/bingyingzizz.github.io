# Gauss–Codazzi 给出平坦的线性方程组，沿路径延拓重建浸入
`imp.dg-fundamental` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.codazzi-mainardi` Codazzi–Mainardi 方程 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.gauss-curvature` Gauss 曲率 + `def.curvature-tensor` Riemann 曲率张量 + `thm.mixed-partials` 混合偏导相等 + `lem.flat-matrix-system` 平坦矩阵方程的整体解 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.cholesky-positive` Cholesky 分解 → `thm.fundamental-theorem-surfaces` 曲面论基本定理

**把位置也纳入系统。** 令 $b_i$ 为 $(\partial_i,0)$ 的常坐标列，置
$$B_i=\begin{pmatrix}A_i&b_i\\0&0\end{pmatrix},\qquad
F=(r_1\ \ r_2\ \ n\ \ r).$$
重建方程即 $\partial_iF=FB_i$。上式平坦性对 $B_i$ 仍成立，因为新增的右上块 $A_i b_j-A_j b_i$ 的分量分别为 $\Gamma^k_{ij}-\Gamma^k_{ji}$ 与 $h_{ij}-h_{ji}$，均为零。

> 续见 proofs/imp.dg-fundamental.10.md
