# 模素数约化后比较常数项
`imp.eisenstein-criterion` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性 + `prop.zmodn-field` 剩余类环的域判据 + `thm.poly-ufd` K[x] 是唯一分解整环 → `prop.eisenstein-criterion` Eisenstein 不可约判据

若所得本原多项式在 $\mathbb Q[X]$ 中可约，由本原多项式的分式域判据，它在 $\mathbb Z[X]$ 中也可约。写成两个非单位 $g,h$ 的乘积。常数非单位会整除全部系数，与本原性矛盾，故两因子次数都为正。由整环上多项式的乘积次数公式，两次数之和为 $n$。

> 续见 proofs/imp.eisenstein-criterion.3.md
