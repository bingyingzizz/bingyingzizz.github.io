# 对每个代数元应用完全域上的不可约多项式判据
`imp.mg4h1-finite-field-separable` · 推出 · strong 边 · 根 `../`

`cor.finite-field-perfect` 有限域是完全域 + `thm.irreducible-frobenius-form` 正特征不可约多项式的标准形式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `cor.finite-field-separable` 有限域上的可分性

有限域是完全域。任取 $\alpha\in E$，由代数元的求值核判据，其极小多项式不可约。由正特征不可约多项式的标准形式，完全域上的不可约多项式没有重根。因此 $\alpha$ 在 $F$ 上可分。这里没有要求 $E$ 本身有限。

> 若 $F$ 是有限域，则它的任意代数扩张 $E/F$ 都是可分扩张；不要求扩域 $E$ 有限。
