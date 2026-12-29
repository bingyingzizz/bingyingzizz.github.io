# 逐个提升自由基并递归覆盖核
`imp.enough-projectives` · 推出 · strong 边 · 根 `../`

`def.enough-projectives` 足够多投射对象 + `def.projective-object` 投射 / 内射对象 + `def.module-category` 模范畴 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 → `thm.mod-enough-projectives` 足够多投射对象

取生成族 $(m_i)$，例如取全体元素。由 `prop.free-module-standard-universal`，将标准基 $e_i$ 映到 $m_i$ 给出题述同态，和式有限，像含所有生成元故满。给定 $R^{(I)}\to B$ 与满射 $A\to B$，为每个 $e_i$ 的像在 $A$ 中选一个原像，同一泛性质给出送 $e_i$ 到该原像的同态。它与 $A\to B$ 的复合在每个 $e_i$ 上取给定的值，由唯一性就是给定映射，故得提升。故自由模投射，模范畴有足够多投射对象。再取自由模满射到前一满射的核，复合核的含入作为微分。递归构造使每一步像恰为上一微分的核，得到自由消解。
