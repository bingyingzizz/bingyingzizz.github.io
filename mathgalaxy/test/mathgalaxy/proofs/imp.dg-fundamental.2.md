# Gauss–Codazzi 给出平坦的线性方程组，沿路径延拓重建浸入
`imp.dg-fundamental` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.codazzi-mainardi` Codazzi–Mainardi 方程 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.gauss-curvature` Gauss 曲率 + `def.curvature-tensor` Riemann 曲率张量 + `thm.mixed-partials` 混合偏导相等 + `lem.flat-matrix-system` 平坦矩阵方程的整体解 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.cholesky-positive` Cholesky 分解 → `thm.fundamental-theorem-surfaces` 曲面论基本定理

$\langle n,r_j\rangle=0$ 与 $\langle n,n\rangle=1$ 求导，得到重建方程
$$\partial_i r_j=\Gamma^k_{ij}r_k+h_{ij}n,\qquad
\partial_i n=-g^{kj}h_{ij}r_k,\qquad \partial_i r=r_i.$$
这里及以下重复的切向指标从 $1$ 到 $2$ 求和。

> 续见 proofs/imp.dg-fundamental.3.md
