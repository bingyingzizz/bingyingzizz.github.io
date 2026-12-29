# 经分式域上的唯一分解
`imp.ufd-polynomial-ring` · 推出 · strong 边 · 根 `../`

`prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `lem.gauss-content` Gauss 容度引理 + `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.ufd` 唯一分解整环 + `def.irreducible-element` 不可约元 + `def.associate-elements` 相伴元 → `thm.ufd-polynomial-ring` UFD 上的多项式环仍是 UFD

记 $K$ 为 $R$ 的分式域。由整环上多项式的次数与单位，$R[X]$ 是整环，其单位恰是 $R$ 的单位常数。

**存在性。** 对非零 $f$ 写 $f=af_0$，$a$ 为容度，$f_0$ 本原。在 $R$ 中分解 $a$；由次数相加，$R$ 的不可约元在 $R[X]$ 中仍不可约（单位对应空的因子积）。

> 续见 proofs/imp.ufd-polynomial-ring.2.md
