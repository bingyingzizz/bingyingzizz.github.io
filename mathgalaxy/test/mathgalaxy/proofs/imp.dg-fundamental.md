# Gauss–Codazzi 给出平坦的线性方程组，沿路径延拓重建浸入
`imp.dg-fundamental` · 推出 · strong 边 · 根 `../`

`thm.gauss-equation` Gauss 方程 + `thm.codazzi-mainardi` Codazzi–Mainardi 方程 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.gauss-curvature` Gauss 曲率 + `def.curvature-tensor` Riemann 曲率张量 + `thm.mixed-partials` 混合偏导相等 + `lem.flat-matrix-system` 平坦矩阵方程的整体解 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `prop.cholesky-positive` Cholesky 分解 → `thm.fundamental-theorem-surfaces` 曲面论基本定理

**必要性与待解系统。** 对 $C^3$ 浸入，局部将 $r_1,r_2$ 正交归一化便得到 $C^2$ 适配标架，故 `thm.gauss-equation` 与 `thm.codazzi-mainardi` 分别给出所需等式。又 $\partial_i r_j=\partial_j r_i$，对 $g_{jk}=\langle r_j,r_k\rangle$ 求导并轮换指标得
$$2\langle\partial_i r_j,r_k\rangle=\partial_i g_{jk}+\partial_j g_{ik}-\partial_k g_{ij}.$$
对 

> 续见 proofs/imp.dg-fundamental.2.md
