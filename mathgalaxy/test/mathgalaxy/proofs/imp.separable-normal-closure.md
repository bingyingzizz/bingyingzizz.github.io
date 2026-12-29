# 从生成元的极小多项式逐个检验共轭根的可分性
`imp.separable-normal-closure` · 推出 · strong 边 · 根 `../`

`thm.normal-closure-exists-unique` 正规闭包的存在性 + `cor.normal-closure-unique` 正规闭包的唯一性 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.embedding-count-separable` 嵌入个数与可分性 + `def.galois-extension` Galois 扩张 + `def.normal-extension` 正规扩张 + `def.separable-element` 可分代数元 + `def.separable-extension` 可分扩张 + `def.separable-irreducible-polynomial` 可分不可约多项式 → `prop.separable-normal-closure` 有限可分扩张的正规闭包是 Galois 扩张

由 `thm.normal-closure-exists-unique`，可用一组有限生成元的极小多项式之积构造正规闭包。由 `cor.normal-closure-unique`，任意正规闭包 $L$ 都是这个乘积在 $K$ 上的分裂域，故由存在性定理，$L/F$ 有限正规。因为全部

> 续见 proofs/imp.separable-normal-closure.2.md
