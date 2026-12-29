# 把根之间的同构延拓到整个分裂域
`imp.polynomial-galois-group-action` · 推出 · strong 边 · 根 `../`

`lem.isomorphism-extension` 同构延拓 + `thm.splitting-field-unique` 分裂域的唯一性 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.stabilizer` 稳定子 + `def.splitting-field` 分裂域 + `def.separable-polynomial` 可分多项式 + `def.orbit` 轨道 → `prop.polynomial-galois-group-action` 多项式 Galois 群对根的作用

对每个 $h\in F[x]$ 都有 $\sigma(h(a))=h(\sigma(a))$，因为 $\sigma$ 固定所有系数。对 $\sigma$ 和 $\sigma^{-1}$ 都应用这个等式可知 $G$ 置换 $f$ 的根。恒等映射固定每个根，复合的作用等于先后作用。若某个自同构固定每个根，它就在这些根生成的域 $K$ 上恒等，故作用忠实。

> 续见 proofs/imp.polynomial-galois-group-action.2.md
