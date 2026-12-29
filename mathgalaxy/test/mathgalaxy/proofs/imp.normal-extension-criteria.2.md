# 把每个元素放到有限子族的分裂域中
`imp.normal-extension-criteria` · 推出 · strong 边 · 根 `../`

`prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.isomorphism-extension` 同构延拓 + `thm.splitting-field-unique` 分裂域的唯一性 + `thm.splitting-field-exists` 分裂域的存在性 + `def.normal-extension` 正规扩张 + `def.splitting-field` 分裂域 → `prop.normal-extension-criteria` 正规扩张的分裂域判据

反过来，设一族多项式在 $K$ 中分裂且根生成 $K$。取在 $K$ 中有根 $\alpha$ 的不可约多项式 $p\in F[x]$。有限子族的根所生成的各个子域之并仍为域，因为任取两个元素，都可以在相应两个有限子族的并所生成的域中做四则运算。因此这个并就是 $K$。

> 续见 proofs/imp.normal-extension-criteria.3.md
