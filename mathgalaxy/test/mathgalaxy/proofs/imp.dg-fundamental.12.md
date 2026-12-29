# Gauss–Codazzi 给出平坦的线性方程组，沿路径延拓重建浸入
`imp.dg-fundamental` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.codazzi-mainardi` Codazzi–Mainardi 方程 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.gauss-curvature` Gauss 曲率 + `def.curvature-tensor` Riemann 曲率张量 + `thm.mixed-partials` 混合偏导相等 + `lem.flat-matrix-system` 平坦矩阵方程的整体解 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.cholesky-positive` Cholesky 分解 → `thm.fundamental-theorem-surfaces` 曲面论基本定理

的，故由连通性每点可达。沿坐标折线的每一段，把 $W$ 的九个分量排成一列，它们满足连续系数的线性方程组且初值为零。由 `lem.linear-ode-system` 的唯一性，$E^\top E=G$。由连续性 $\det E$ 始终为正，前三列给出所需切向量和规定的法向。末列满足 $\partial_i r=r_i$，所以 $r$ 是 $C^3$ 浸入，重建方程给出第二基本形式 $h$。两组解在基点的正

> 续见 proofs/imp.dg-fundamental.13.md
