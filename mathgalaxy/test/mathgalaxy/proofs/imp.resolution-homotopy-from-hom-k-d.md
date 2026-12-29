# 沿增广拟同构比较导出 Hom
`imp.resolution-homotopy-from-hom-k-d` · 推出 · strong 边 · 根 `../`

`prop.module-category-properties` 模范畴的正合性与生成元 + `def.deleted-resolution` 删除消解 + `def.quasi-iso` 拟同构 + `def.derived-category` 导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `def.ext` 扩展群 Ext + `prop.derived-category-additive` 导出范畴的加法结构 → `prop.resolution-homotopy` 消解的同伦唯一性

由 `prop.module-category-properties`，含幺左模范畴 $\mathcal A=R\text{-}\mathbf{Mod}$ 是阿贝尔范畴。按 `def.deleted-resolution` 删除两条消解的增广项，改用上链次数 $P^{-i}=P_i$、$Q^{-i}=Q_i$（$i\ge0$），正次数皆为零。这是两条上有界逐项投射复形，不必下有界，也不必各只有有限多项。其增广给出上链映射 $p:P^\bullet\to M[0]$、$q:Q^\bullet\to M[0]$。原消解正合，所以二者诱导零次上同调与 $M$ 的同构，其余

> 续见 proofs/imp.resolution-homotopy-from-hom-k-d.2.md
