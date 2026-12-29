# 经分式域上的唯一分解
`imp.ufd-polynomial-ring` · 推出 · strong 边 · 根 `../`

`prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `lem.gauss-content` Gauss 容度引理 + `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.ufd` 唯一分解整环 + `def.irreducible-element` 不可约元 + `def.associate-elements` 相伴元 → `thm.ufd-polynomial-ring` UFD 上的多项式环仍是 UFD

由多项式的本原化与数乘唯一性，两个本原多项式若相差 $K^\times$ 中的数乘，则该数是 $R$ 的单位。比较 $f_0$ 与 $\prod_i q_i$ 得 $\lambda\prod_i c_i\in R^\times$。由本原多项式不可约性判据，每个本原因子在 $R[X]$ 中不可约。若 $f_0$ 为常数，它本身是单位。对非单位的 $f$，把剩下的单位并入任一不可约因子即可。

> 续见 proofs/imp.ufd-polynomial-ring.4.md
