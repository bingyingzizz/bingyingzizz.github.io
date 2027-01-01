# 解 Darboux 坐标内乘方程并应用辛向量场判据
`imp.hamilton-flow` · 推出 · strong 边 · 根 `../`

`def.hamiltonian-vector-field` Hamilton 向量场 + `thm.darboux` Darboux 定理 + `prop.symplectic-volume` 辛体积形式 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `prop.symplectic-vector-field-criterion` 辛向量场的局部与全局 Hamilton 判据 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 → `prop.hamilton-flow` Hamilton 方程与 Liouville 定理

取 Darboux 坐标。速度向量与辛形式内乘得到 $\sum_i(\dot q_i\,\mathrm dp_i-\dot p_i\,\mathrm dq_i)$，与 $\mathrm dH$ 比较系数即得方程。局部解光滑且逐点唯一，故相容并拼成整体向量场。由 `prop.symplectic-vector-field-criterion`，只需验证内乘所得一形式闭，即知局部流保辛。Hamilton 场满足此式，因为外微分平方为零。拉回保持外积，故也保持辛体积形式 $\omega^n/n!$，它在上述坐标中是各对坐标微分的外积，处处非零。
