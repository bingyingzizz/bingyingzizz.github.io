# Gauss–Codazzi 给出平坦的线性方程组，沿路径延拓重建浸入
`imp.dg-fundamental` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.codazzi-mainardi` Codazzi–Mainardi 方程 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.gauss-curvature` Gauss 曲率 + `def.curvature-tensor` Riemann 曲率张量 + `thm.mixed-partials` 混合偏导相等 + `lem.flat-matrix-system` 平坦矩阵方程的整体解 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.cholesky-positive` Cholesky 分解 → `thm.fundamental-theorem-surfaces` 曲面论基本定理

**检验相容性。** 现在只给定 $g,h$。令 $S_i=g^{kj}h_{ij}\partial_k$，在 $TU\oplus\mathbb R$ 上定义
$$D_i(Y,t)=(\nabla_iY-tS_i,\ \partial_i t+h(\partial_i,Y)).$$
把它写作 $D_i=\partial_i+A_i$。由 `prop.levi-civita-christoffel-formula`，$\Gamma^k_{ij}=\Gamma^k_{ji}$，且 

> 续见 proofs/imp.dg-fundamental.4.md
