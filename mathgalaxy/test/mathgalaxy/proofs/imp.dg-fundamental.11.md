# Gauss–Codazzi 给出平坦的线性方程组，沿路径延拓重建浸入
`imp.dg-fundamental` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.codazzi-mainardi` Codazzi–Mainardi 方程 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.gauss-curvature` Gauss 曲率 + `def.curvature-tensor` Riemann 曲率张量 + `thm.mixed-partials` 混合偏导相等 + `lem.flat-matrix-system` 平坦矩阵方程的整体解 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.cholesky-positive` Cholesky 分解 → `thm.fundamental-theorem-surfaces` 曲面论基本定理

**初值与唯一性。** 在基点选取前三列为正向基，Gram 矩阵为 $G$（按 `prop.cholesky-positive` 写 $G=LL^\top$，取 $E_0=L^\top$），末列任取。记前三列组成的矩阵为 $E$，则 $\partial_i E=EA_i$，故 $E^\top E$ 与 $G$ 满足同一线性系统及初值。具体地，令 $W=E^\top E-G$，则 $\partial_i W=A_i^\top W+WA_i$，且初值为零。从基点沿坐标折线可达的点集及其补集都是开

> 续见 proofs/imp.dg-fundamental.12.md
