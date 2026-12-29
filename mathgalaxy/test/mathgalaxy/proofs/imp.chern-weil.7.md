# Bianchi 恒等式与柱面上的插值联络
`imp.chern-weil` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-connection` 向量丛上的联络与曲率 + `def.invariant-polynomial` 不变多项式 + `def.de-rham-complex` de Rham 上同调 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.vector-bundle` 向量丛 → `thm.chern-weil` 陈–Weil 同态

**与联络无关。** 在 $B\times\mathbb R$ 的拉回丛上取 $B$ 方向为 $(1-t)\nabla_0+t\nabla_1$、时间方向为普通微分的联络。其特征形式闭，写成 $\alpha_t+\mathrm dt\wedge\beta_t$，则 $\partial_t\alpha_t=\mathrm d_B\beta_t$，故 $t=0,1$ 两端之差为 $\mathrm d_B\int_0^1\beta_t\,\mathrm dt$。这里参数区间紧且系数光滑，可逐坐标在积分号下微分。实向量丛情形的系数矩阵全为实矩阵，$\exp(tC)$ 属于实一般线性群，上

> 续见 proofs/imp.chern-weil.8.md
