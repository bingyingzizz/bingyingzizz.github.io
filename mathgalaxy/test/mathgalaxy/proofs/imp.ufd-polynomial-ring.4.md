# 经分式域上的唯一分解
`imp.ufd-polynomial-ring` · 推出 · strong 边 · 根 `../`

`prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `lem.gauss-content` Gauss 容度引理 + `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.ufd` 唯一分解整环 + `def.irreducible-element` 不可约元 + `def.associate-elements` 相伴元 → `thm.ufd-polynomial-ring` UFD 上的多项式环仍是 UFD

**唯一性。** $R[X]$ 中非常数的不可约元在单位意义下必本原：非单位容度会把它拆成两个非单位。任一分解中常数不可约因子之积由 Gauss 容度引理与 $a$ 相伴，$R$ 中唯一性给出常数因子的匹配。正次数因子由同一判据在 $K[X]$ 中仍不可约，$K[X]$ 中唯一性给出匹配；数乘唯一性表明匹配的因子在 $R$ 上相伴，而不仅在 $K$ 上相伴。
