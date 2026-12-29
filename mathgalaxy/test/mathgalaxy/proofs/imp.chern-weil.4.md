# Bianchi 恒等式与柱面上的插值联络
`imp.chern-weil` · 推出 · strong 边 · 根 `../`

`def.vector-bundle-connection` 向量丛上的联络与曲率 + `def.invariant-polynomial` 不变多项式 + `def.de-rham-complex` de Rham 上同调 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.pullback-form-manifold` 拉回的光滑性与运算律 + `thm.smooth-partition-unity` 光滑单位分解 + `thm.gram-schmidt` Gram–Schmidt 正交化 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `def.vector-bundle` 向量丛 → `thm.chern-weil` 陈–Weil 同态

**曲率与闭性。** 换标架 $e'=eg$ 时，由 $\nabla(eg)=(\nabla e)g+e\,\mathrm dg$ 得 $A'=g^{-1}Ag+g^{-1}\mathrm dg$。对截面的局部系数列 $u$，由 `prop.exterior-derivative-manifold`，
$$\nabla^2u=\mathrm d(\mathrm du+A u)+A\wedge(\mathrm du+A u)=(\mathrm dA+A\wedge A)u.$$
这里 $-A\wedge\mathrm du$ 与 $A\wedge\mathrm du$ 相消，所以 $\nabla^2$ 逐纤维线性，$\nabla^2$ 的矩阵变为 $g^{-1}Fg$，故不变性使局部形式粘合。直接

> 续见 proofs/imp.chern-weil.5.md
