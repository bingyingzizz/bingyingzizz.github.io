# 用矩阵传递非零向量
`imp.matrix-division-ring-column-module` · 推出 · strong 边 · 根 `../`

`def.opposite-ring` 反环 + `thm.schur-lemma-simple-modules` 单模的 Schur 引理 + `def.division-ring` 除环 + `def.simple-module` 单模 + `def.module-hom` 模同态 + `def.matrix-operations` 矩阵的加法与乘法 + `def.finitely-generated-module` 有限生成模 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 → `prop.matrix-division-ring-column-module` 除环上矩阵环的列模

(1) 设 $v\ne0$，某分量 $v_j$ 可逆。对任意 $w\in V$，第 $j$ 列为 $wv_j^{-1}$、其余列为零的矩阵把 $v$ 送到 $w$，故 $Rv=V$。按列分解矩阵给出 $R\cong V^n$。

> 续见 proofs/imp.matrix-division-ring-column-module.2.md
