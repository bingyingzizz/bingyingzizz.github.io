# 在分式域分解后分别取本原部分
`imp.primitive-poly-fraction-field` · 推出 · strong 边 · 根 `../`

`prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `lem.gauss-content` Gauss 容度引理 + `def.polynomial-content` 多项式的容度与本原多项式 + `def.irreducible-element` 不可约元 → `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性

反过来，$f$ 在 $R[X]$ 中的非平凡分解不可能含常数因子，否则该非单位常数整除所有系数，与本原性矛盾。因此两个因子次数都为正，放入 $K[X]$ 仍给出非平凡分解。
