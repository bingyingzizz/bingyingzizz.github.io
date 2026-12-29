# 固定每个根延拓嵌入，再依次添入各塔的生成元
`imp.radical-common-tower` · 推出 · strong 边 · 根 `../`

`def.solvable-by-radicals` 多项式的根式可解性 + `def.radical-expression` 可用根式表示的代数元 + `def.radical-tower` 根式塔 + `def.radical-step` 根式步 + `def.splitting-field` 分裂域 + `thm.splitting-field-unique` 分裂域的唯一性 + `lem.adjoin-root` 添入一个根的次数上界 + `lem.isomorphism-extension` 同构延拓 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `lem.radical-common-tower` 各根的根式塔可以合并

**先把各塔放进同一个扩域。** 设每个根 $a\in K$ 都可用根式表示，选一座包含 $a$ 的根式塔，顶域记作 $T$。从包含 $K$ 的当前扩域 $M$ 出发，取从 $F(a)$ 到 $M$ 的自然包含映射。这是固定基域的域嵌入，逐点固定 $F$ 并把 $a$ 映到自身，无须满射。将 $T$ 的塔生成元依次添到 $F(a)$ 上。每个生

> 续见 proofs/imp.radical-common-tower.3.md
