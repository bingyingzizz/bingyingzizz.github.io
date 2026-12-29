# 固定每个根延拓嵌入，再依次添入各塔的生成元
`imp.radical-common-tower` · 推出 · strong 边 · 根 `../`

`def.solvable-by-radicals` 多项式的根式可解性 + `def.radical-expression` 可用根式表示的代数元 + `def.radical-tower` 根式塔 + `def.radical-step` 根式步 + `def.splitting-field` 分裂域 + `thm.splitting-field-unique` 分裂域的唯一性 + `lem.adjoin-root` 添入一个根的次数上界 + `lem.isomorphism-extension` 同构延拓 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 → `lem.radical-common-tower` 各根的根式塔可以合并

成元的某次正整数幂已在此前的域中，故它在该域上代数。由 `prop.algebraic-minimal-polynomial`，它的极小多项式不可约。沿已有嵌入把系数搬到像域后仍不可约，否则把分解拉回就得到原多项式的非平凡分解。由 `lem.adjoin-root` 在 $M$ 的某个扩域里取一根，再由同构延拓定理将嵌入延拓到添根

> 续见 proofs/imp.radical-common-tower.4.md
