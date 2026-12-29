# 把每个元素放到有限子族的分裂域中
`imp.normal-extension-criteria` · 推出 · strong 边 · 根 `../`

`prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.isomorphism-extension` 同构延拓 + `thm.splitting-field-unique` 分裂域的唯一性 + `thm.splitting-field-exists` 分裂域的存在性 + `def.normal-extension` 正规扩张 + `def.splitting-field` 分裂域 → `prop.normal-extension-criteria` 正规扩张的分裂域判据

在这两个基域上，$h$ 的分裂域分别是 $L$ 和 $L(\beta)$，因为 $h$ 的根在 $F$ 上已经生成 $L$。由分裂域唯一性，上述同构可延拓为 $L\to L(\beta)$ 的同构。它把 $h$ 的每个根送到 $h$ 的根，而这些根全部在 $L$ 中。因此整个像都包含于 $L$，特别地 $\beta\in L$。这对每个根都成立，故 $p$ 在 $K$ 中分裂。

> 结论：代数扩张 $K/F$ 正规，当且仅当 $F[x]$ 中有一族非零多项式都在 $K$ 中分裂，且它们的全部根在 $F$ 上生成 $K$。
