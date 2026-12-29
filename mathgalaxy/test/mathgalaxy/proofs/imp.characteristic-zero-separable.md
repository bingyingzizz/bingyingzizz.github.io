# 检查极小多项式导数的首项
`imp.characteristic-zero-separable` · 推出 · strong 边 · 根 `../`

`cor.irreducible-inseparable` 不可约多项式的重根判据 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `def.formal-derivative` 形式导数 + `def.separable-element` 可分代数元 + `def.separable-extension` 可分扩张 → `cor.characteristic-zero-separable` 特征零的代数扩张可分

任取 $\alpha\in K$。由代数元的求值核判据，首一极小多项式 $m$ 不可约。记 $d=\deg m\ge1$。形式导数的最高次项为 $dX^{d-1}$，因为特征为零，系数 $d$ 在 $F$ 中非零。由不可约多项式的重根判据，$m$ 没有重根。因此 $\alpha$ 可分。

> 结论：若 $\operatorname{char}F=0$，则 $F$ 的每个代数扩张都可分，次数可以无限。
