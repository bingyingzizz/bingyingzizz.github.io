# Bianchi 恒等式与柱面上的插值联络
`imp.chern-weil` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-connection` 向量丛上的联络与曲率 + `def.invariant-polynomial` 不变多项式 + `def.de-rham-complex` de Rham 上同调 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.vector-bundle` 向量丛 → `thm.chern-weil` 陈–Weil 同态

**代数同态与自然性。** 多项式的和与积分别对应形式的和与外积。对光滑映射 $f:B'\to B$，在拉回标架下取联络矩阵 $f^*A$。拉回保持上述换标架公式，故这些局部矩阵给出 $f^*E$ 上的拉回联络。由 `prop.pullback-form-manifold`，拉回保持楔积并与外微分交换，所以它的曲率矩阵为 $f^*F$，从而 $P(f^*F)=f^*P(F)$。这就得到所述自然代数同态。
