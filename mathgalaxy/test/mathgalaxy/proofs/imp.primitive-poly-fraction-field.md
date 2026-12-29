# 在分式域分解后分别取本原部分
`imp.primitive-poly-fraction-field` · 推出 · strong 边 · 根 `../`

`prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `lem.gauss-content` Gauss 容度引理 + `def.polynomial-content` 多项式的容度与本原多项式 + `def.irreducible-element` 不可约元 → `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性

设 $f=gh$ 在 $K[X]$ 中非平凡分解。由整环上多项式的次数与单位，域上非零非单位多项式恰为正次数多项式。由多项式的本原化与数乘唯一性，写 $g=cg_0,\ h=dh_0$，其中 $g_0,h_0\in R[X]$ 本原。由 Gauss 容度引理，$g_0h_0$ 也本原。比较 $f=cd\,g_0h_0$ 的两种本原表示，得 $cd\in R^\times$。于是 $(cd\,g_0)h_0$ 是 $R[X]$ 中的分解，两个因子次数仍为正。

> 续见 proofs/imp.primitive-poly-fraction-field.2.md
