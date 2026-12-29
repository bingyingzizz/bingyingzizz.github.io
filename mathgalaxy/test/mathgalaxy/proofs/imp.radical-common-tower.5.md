# 固定每个根延拓嵌入，再依次添入各塔的生成元
`imp.radical-common-tower` · 推出 · strong 边 · 根 `../`

`def.solvable-by-radicals` 多项式的根式可解性 + `def.radical-expression` 可用根式表示的代数元 + `def.radical-tower` 根式塔 + `def.radical-step` 根式步 + `def.splitting-field` 分裂域 + `thm.splitting-field-unique` 分裂域的唯一性 + `lem.adjoin-root` 添入一个根的次数上界 + `lem.isomorphism-extension` 同构延拓 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `lem.radical-common-tower` 各根的根式塔可以合并

**合并根式步。** 现在从 $F$ 重新开始，依次添入各塔生成元的像，每座塔内保留原顺序。若原来某步满足 $\beta^n\in T_{i-1}$，则其像的 $n$ 次幂属于 $T_{i-1}$ 的像，而该像已包含在当前域中。因此每步仍是根式步。合并后的顶域包含每个原来的根，进而包含它们生成的 $K$。

> 续见 proofs/imp.radical-common-tower.6.md
