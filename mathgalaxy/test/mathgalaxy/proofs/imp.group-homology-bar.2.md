# 将左标准消解改作右消解并在一次链上读出交换化
`imp.group-homology-bar` · 推出 · strong 边 · 根 `../`

`def.group-homology` 群同调 + `prop.group-ring-inversion` 群环取逆与反环 + `prop.bar-resolution-exact` 标准消解的正合性 + `prop.tor-balanced` 挠积的双边算法 + `def.bar-resolution` 标准消解 + `prop.coinvariants-tensor` 余不变量的张量表达 + `prop.abelianization` 交换化 → `prop.group-homology-bar` 标准消解计算群同调

当 $M=R$ 平凡时，$B_n^{\mathrm r}\otimes_{R[G]}R$ 是 $B_n$ 除以 $g^{-1}b-b$ 所生成关系的商。此关系子模也由 $gb-b$ 生成，故由 `prop.coinvariants-tensor` 与 $R\otimes_{R[G]}B_n$ 同构，且与微分相容。

> 续见 proofs/imp.group-homology-bar.3.md
