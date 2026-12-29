# 对部分延拓用 Zorn 引理
`imp.normal-extension-embedding-extends` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `lem.isomorphism-extension` 同构延拓 + `def.normal-extension` 正规扩张 + `def.algebraic-extension` 代数扩张 + `lem.minimal-polynomial-base-change` 扩大基域后的极小多项式 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.base-field-embedding` 固定基域的域嵌入 + `lem.field-hom-injective` 保单位域同态为单射 + `prop.root-bound` 根的个数不超过次数 + `prop.finite-set-laws` 有限集的基本性质 → `thm.normal-extension-embedding-extends` 正规代数扩张中的嵌入延拓

因 $\tau$ 固定系数，它将此根集单射到自身。由 `prop.finite-set-laws`，限制映射满射，故 $c$ 在像中。于是 $\tau$ 是固定 $F$ 的自同构。

> 结论：设 $E/F$ 是正规代数扩张，次数可以无限。每个从中间域 $L$ 到 $E$ 且固定 $F$ 的嵌入，都能延拓为 $E$ 的 $F$-自同构。
