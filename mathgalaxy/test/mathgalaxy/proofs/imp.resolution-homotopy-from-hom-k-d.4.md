# 沿增广拟同构比较导出 Hom
`imp.resolution-homotopy-from-hom-k-d` · 推出 · strong 边 · 根 `../`

`prop.module-category-properties` 模范畴的正合性与生成元 + `def.deleted-resolution` 删除消解 + `def.quasi-iso` 拟同构 + `def.derived-category` 导出范畴 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `def.homotopy` 同伦 + `def.homotopy-category` 同伦范畴 + `def.ext` 扩展群 Ext + `prop.derived-category-additive` 导出范畴的加法结构 → `prop.resolution-homotopy` 消解的同伦唯一性

链映射代表 $f,g$。因 $L([qf])=\bar p$，对投射源 $P^\bullet$ 和靶 $M[0]$ 再用比较映射的单射性，得 $[qf]=[p]$；同理 $[pg]=[q]$。而由 `def.homotopy`，从正次数为零的复形到 $M[0]$ 的一切降一次同伦分量均为零（唯一可能非零的是从次数 $1$ 到次数 $0$，但源的次数 $1$ 为零）。故实际有 $qf=p$、$pg=q$。这说明代表确是增广恒等态射的提升；唯一的是同伦类，而不是链映射代表。

> 续见 proofs/imp.resolution-homotopy-from-hom-k-d.5.md
