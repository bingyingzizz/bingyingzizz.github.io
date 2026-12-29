# 在 Darboux 坐标中解内乘方程，再用 Cartan 公式求导
`imp.hamilton-flow` · 推出 · strong 边 · 根 `../`

`def.hamiltonian-vector-field` Hamilton 向量场 + `thm.darboux` Darboux 定理 + `prop.symplectic-volume` 辛体积形式 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.cartan-formula` Cartan 公式 + `lem.poincare-lemma` Poincaré 引理 + `prop.flow-lie-derivative` 沿流拉回的时间导数 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 → `prop.hamilton-flow` Hamilton 方程与 Liouville 定理

取 Darboux 坐标。速度向量与辛形式内乘得到 $\sum_i(\dot q_i\,\mathrm dp_i-\dot p_i\,\mathrm dq_i)$，与 $\mathrm dH$ 比较系数即得方程。局部解光滑且逐点唯一，故相容并拼成整体向量场。设 $X$ 的局部流为 $\varphi_t$。由 `prop.flow-lie-derivative`，局部流保持辛形式等价于 $\mathcal L_X\omega=0$。由闭性和 Cartan 公式，Lie 导数为零又等价于 $\mathrm d(\iota_X\omega)=0$。Hamilton 场满足此式，因为外微分平方为零。拉回保持

> 续见 proofs/imp.hamilton-flow.2.md
