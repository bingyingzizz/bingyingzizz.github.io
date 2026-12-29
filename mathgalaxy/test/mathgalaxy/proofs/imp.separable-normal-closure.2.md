# 从生成元的极小多项式逐个检验共轭根的可分性
`imp.separable-normal-closure` · 推出 · strong 边 · 根 `../`

`thm.normal-closure-exists-unique` 正规闭包的存在性 + `cor.normal-closure-unique` 正规闭包的唯一性 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.embedding-count-separable` 嵌入个数与可分性 + `def.galois-extension` Galois 扩张 + `def.normal-extension` 正规扩张 + `def.separable-element` 可分代数元 + `def.separable-extension` 可分扩张 + `def.separable-irreducible-polynomial` 可分不可约多项式 → `prop.separable-normal-closure` 有限可分扩张的正规闭包是 Galois 扩张

根中已包括原来的生成元，它们在 $F$ 上就生成 $L$。由 $K/F$ 的可分性，每个生成元都在 $F$ 上可分，所以各生成元的极小多项式都可分，但若有重复因子，它们的乘积可能有重根。若 $b$ 是其中某个极小多

> 续见 proofs/imp.separable-normal-closure.3.md
