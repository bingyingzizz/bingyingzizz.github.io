# 用矩阵传递非零向量
`imp.matrix-division-ring-column-module` · 推出 · strong 边 · 根 `../`

`def.opposite-ring` 反环 + `thm.schur-lemma-simple-modules` 单模的 Schur 引理 + `def.division-ring` 除环 + `def.simple-module` 单模 + `def.module-hom` 模同态 + `def.matrix-operations` 矩阵的加法与乘法 + `def.finitely-generated-module` 有限生成模 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 → `prop.matrix-division-ring-column-module` 除环上矩阵环的列模

$E_{11}f(u_1)=f(u_1)$，所以 $f(u_1)$ 只有第一个分量可能非零，即有 $d\in D$ 使 $f(u_1)=u_1d$。任意 $v=Au_1$（取 $A$ 第一列为 $v$），故 $f(v)=Af(u_1)=vd$，即 $f=\rho_d$。因此 $d\mapsto\rho_d$ 是从 $D^{\mathrm{op}}$ 出发的环同构。

> 续见 proofs/imp.matrix-division-ring-column-module.5.md
