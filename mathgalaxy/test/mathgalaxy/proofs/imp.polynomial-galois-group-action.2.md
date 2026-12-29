# 把根之间的同构延拓到整个分裂域
`imp.polynomial-galois-group-action` · 推出 · strong 边 · 根 `../`

`lem.isomorphism-extension` 同构延拓 + `thm.splitting-field-unique` 分裂域的唯一性 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.stabilizer` 稳定子 + `def.splitting-field` 分裂域 + `def.separable-polynomial` 可分多项式 + `def.orbit` 轨道 → `prop.polynomial-galois-group-action` 多项式 Galois 群对根的作用

若 $\sigma(a)=b$，则 $a,b$ 使同一批 $F$ 上的多项式取零值。由代数元的求值核判据，它们的首一极小多项式相同。反过来，若两者极小多项式相同，由单扩张同构延拓引理，有将 $a$ 送到 $b$ 的 $F$-同构 $F(a)\to F(b)$。在两边的新基域上，$K$ 仍是 $f$ 的分裂域。由分裂域唯一性，此同构延拓为 $K$ 的自同构，故两根在同一轨道。

> 续见 proofs/imp.polynomial-galois-group-action.3.md
