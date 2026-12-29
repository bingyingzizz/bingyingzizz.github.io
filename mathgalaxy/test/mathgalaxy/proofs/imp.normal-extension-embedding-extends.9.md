# 对部分延拓用 Zorn 引理
`imp.normal-extension-embedding-extends` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `lem.isomorphism-extension` 同构延拓 + `def.normal-extension` 正规扩张 + `def.algebraic-extension` 代数扩张 + `lem.minimal-polynomial-base-change` 扩大基域后的极小多项式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.base-field-embedding` 固定基域的域嵌入 + `lem.field-hom-injective` 保单位域同态为单射 + `prop.root-bound` 根的个数不超过次数 + `prop.finite-set-laws` 有限集的基本性质 → `thm.normal-extension-embedding-extends` 正规代数扩张中的嵌入延拓

此时 $\tau:E\to E$ 是保幺域同态，由 `lem.field-hom-injective` 知它是单射。任取 $c\in E$。由 `prop.root-bound`，$c$ 在 $F$ 上的极小多项式在 $E$ 中的根集有限。

> 续见 proofs/imp.normal-extension-embedding-extends.10.md
