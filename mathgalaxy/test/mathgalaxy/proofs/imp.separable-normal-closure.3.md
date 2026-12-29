# 从生成元的极小多项式逐个检验共轭根的可分性
`imp.separable-normal-closure` · 推出 · strong 边 · 根 `../`

`thm.normal-closure-exists-unique` 正规闭包的存在性 + `cor.normal-closure-unique` 正规闭包的唯一性 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.embedding-count-separable` 嵌入个数与可分性 + `def.galois-extension` Galois 扩张 + `def.normal-extension` 正规扩张 + `def.separable-element` 可分代数元 + `def.separable-extension` 可分扩张 + `def.separable-irreducible-polynomial` 可分不可约多项式 → `prop.separable-normal-closure` 有限可分扩张的正规闭包是 Galois 扩张

项式 $m_i$ 的根，则 $b$ 的极小多项式整除 $m_i$。两者首一且不可约，故相等。因此每个根都可分。$L/F$ 正规，所以它自身可作 `thm.embedding-count-separable` 中的目标域。由该定理的条件 1 推出条件 3，$L/F$ 是可

> 续见 proofs/imp.separable-normal-closure.4.md
