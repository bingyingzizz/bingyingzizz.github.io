# 用另一共轭根构造移动给定元素的自同构
`imp.infinite-galois-fixed-field` · 推出 · strong 边 · 根 `../`

`thm.normal-extension-embedding-extends` 正规代数扩张中的嵌入延拓 + `lem.isomorphism-extension` 同构延拓 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `def.normal-extension` 正规扩张 + `def.separable-extension` 可分扩张 → `thm.infinite-galois-fixed-field` 任意 Galois 扩张的不动域

$F$ 显然被固定。设 $a\in E\setminus F$，$g$ 是它在 $F$ 上的极小多项式。由代数元的求值核判据，$g$ 不可约。若它为一次，则其唯一的根属于 $F$，与 $a\notin F$ 矛盾。因此 $g$ 次数至少 $2$，由正规性在 $E$ 中分裂，由可分性无重根，故有根 $b\ne a$。

同构延拓引理给出固定 $F$、把 $a$ 送到 $b$ 的嵌入 $F(a)\to E$，再由嵌入延拓定理扩成 $E$ 的自同构。它移动 $a$。 ∎
