# Bianchi 恒等式与柱面上的插值联络
`imp.chern-weil` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-connection` 向量丛上的联络与曲率 + `def.invariant-polynomial` 不变多项式 + `def.de-rham-complex` de Rham 上同调 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.vector-bundle` 向量丛 → `thm.chern-weil` 陈–Weil 同态

采用 `def.vector-bundle-connection` 的约定。

**存在与局部性。** 取平凡化开覆盖及从属的光滑单位分解 $\rho_i$。在每片上令 $\nabla_i$ 对标架系数逐项求微分，则 $\nabla s=\sum_i\rho_i\nabla_i s$ 是联络，因为 $\sum_i\rho_i=1$ 保证 Leibniz 法则。对实度量丛，用 Gram–Schmidt 正交化取局部正交标架，各 $\nabla_i$ 保持度量，加权和也保持度量。

> 续见 proofs/imp.chern-weil.2.md
