# 经分式域上的唯一分解
`imp.ufd-polynomial-ring` · 推出 · strong 边 · 根 `../`

`prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `lem.gauss-content` Gauss 容度引理 + `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.ufd` 唯一分解整环 + `def.irreducible-element` 不可约元 + `def.associate-elements` 相伴元 → `thm.ufd-polynomial-ring` UFD 上的多项式环仍是 UFD

若 $f_0$ 次数为正，由域上的唯一分解（`thm.poly-ufd`）在 $K[X]$ 中分解 $f_0$，写成 $f_0=\lambda\prod_i p_i$，其中 $\lambda\in K^\times$，$p_i$ 为首一不可约多项式。分别作本原化 $p_i=c_i q_i$，其中 $c_i\in K^\times$，$q_i\in R[X]$ 本原。由 Gauss 容度引理，这些本原因子的积仍本原。

> 续见 proofs/imp.ufd-polynomial-ring.3.md
