# Gauss–Codazzi 给出平坦的线性方程组，沿路径延拓重建浸入
`imp.dg-fundamental` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.codazzi-mainardi` Codazzi–Mainardi 方程 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.gauss-curvature` Gauss 曲率 + `def.curvature-tensor` Riemann 曲率张量 + `thm.mixed-partials` 混合偏导相等 + `lem.flat-matrix-system` 平坦矩阵方程的整体解 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.cholesky-positive` Cholesky 分解 → `thm.fundamental-theorem-surfaces` 曲面论基本定理

法向分量为
$$\partial_i(h(\partial_j,Y))+h(\partial_i,\nabla_jY)
-\partial_j(h(\partial_i,Y))-h(\partial_j,\nabla_iY)
=(\nabla_i h)(\partial_j,Y)-(\nabla_j h)(\partial_i,Y).$$
等号用到 $\nabla_i\partial_j=\nabla_j\partial_i$，右侧由 Codazzi 方程为零。因 $D$ 保度量，对 $G(V,W)$ 取混合偏导之差可知 $[D_i,D_j]$ 关于 $G$ 反对称。它已在整个切

> 续见 proofs/imp.dg-fundamental.8.md
