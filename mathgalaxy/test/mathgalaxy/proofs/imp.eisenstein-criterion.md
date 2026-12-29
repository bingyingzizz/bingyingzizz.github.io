# 模素数约化后比较常数项
`imp.eisenstein-criterion` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性 + `prop.zmodn-field` 剩余类环的域判据 + `thm.poly-ufd` K[x] 是唯一分解整环 → `prop.eisenstein-criterion` Eisenstein 不可约判据

由算术基本定理，计入单位 $\pm1$ 后，$\mathbb Z$ 是唯一分解整环，其分式域为 $\mathbb Q$。先除去系数的正最大公因数。它不被 $p$ 整除，因为它整除 $a_n$，故三项假设保持不变，在 $\mathbb Q[X]$ 上也只除去了单位。

> 续见 proofs/imp.eisenstein-criterion.2.md
