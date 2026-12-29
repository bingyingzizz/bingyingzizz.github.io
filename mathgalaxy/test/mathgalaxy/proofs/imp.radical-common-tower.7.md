# 固定每个根延拓嵌入，再依次添入各塔的生成元
`imp.radical-common-tower` · 推出 · strong 边 · 根 `../`

`def.solvable-by-radicals` 多项式的根式可解性 + `def.radical-expression` 可用根式表示的代数元 + `def.radical-tower` 根式塔 + `def.radical-step` 根式步 + `def.splitting-field` 分裂域 + `thm.splitting-field-unique` 分裂域的唯一性 + `lem.adjoin-root` 添入一个根的次数上界 + `lem.isomorphism-extension` 同构延拓 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `lem.radical-common-tower` 各根的根式塔可以合并

**更换分裂域。** 设 $K$ 已包含在一座塔的顶域 $T$ 中，另取分裂域 $K'$。由 `thm.splitting-field-unique`，有固定 $F$ 的同构 $K\to K'$。这次从该同构出发，以 $K'$ 为初始环境域，把 $T$ 的各个生成元依次添到 $K$ 上，按上面的添根与同构延拓步骤，把 $T$ 嵌入某个含 $K'$ 的扩域。塔的各层取像仍构

> 续见 proofs/imp.radical-common-tower.8.md
