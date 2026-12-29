# 沿增广拟同构比较导出 Hom
`imp.resolution-homotopy-from-hom-k-d` · 推出 · strong 边 · 根 `../`

`prop.module-category-properties` 模范畴的正合性与生成元 + `def.deleted-resolution` 删除消解 + `def.quasi-iso` 拟同构 + `def.derived-category` 导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `def.ext` 扩展群 Ext + `prop.derived-category-additive` 导出范畴的加法结构 → `prop.resolution-homotopy` 消解的同伦唯一性

`prop.derived-category-additive`，这些都是群同构。后一个 Hom 中的链映射就是满足 $u d_{n+1}=0$ 的模同态 $u:P_n\to N$，同伦差恰为 $v d_n$（$v:P_{n-1}\to N$；$n=0$ 时无边界）。因此这个 Hom 正是 $H^n\operatorname{Hom}_R(P_\bullet,N)$。

> 续见 proofs/imp.resolution-homotopy-from-hom-k-d.8.md
