# Gauss–Codazzi 给出平坦的线性方程组，沿路径延拓重建浸入
`imp.dg-fundamental` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.codazzi-mainardi` Codazzi–Mainardi 方程 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.gauss-curvature` Gauss 曲率 + `def.curvature-tensor` Riemann 曲率张量 + `thm.mixed-partials` 混合偏导相等 + `lem.flat-matrix-system` 平坦矩阵方程的整体解 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.cholesky-positive` Cholesky 分解 → `thm.fundamental-theorem-surfaces` 曲面论基本定理

对 $(Y,0)$ 展开 $[D_i,D_j]$。切向分量为
$$R^g(\partial_i,\partial_j)Y-h(\partial_j,Y)S_i+h(\partial_i,Y)S_j.$$
与 $Z$ 作内积后，第一项和后两项之负都对 $i,j$ 及 $Y,Z$ 分别交错。曲率的后两位交错由对度量相容式做两次微分再相减得到。因维数为二，只需比较 $i=1,j=2,Y=\partial_2,Z=\partial_1$ 的值，按 `def.gauss-curvature`，分别为 $K_g\det g$ 与 $\det h$，由 Gauss 方

> 续见 proofs/imp.dg-fundamental.6.md
