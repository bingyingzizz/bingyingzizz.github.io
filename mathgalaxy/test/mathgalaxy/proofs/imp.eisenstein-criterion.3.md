# 模素数约化后比较常数项
`imp.eisenstein-criterion` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `prop.primitive-poly-fraction-field` 本原多项式在分式域上的不可约性 + `prop.zmodn-field` 剩余类环的域判据 + `thm.poly-ufd` K[x] 是唯一分解整环 → `prop.eisenstein-criterion` Eisenstein 不可约判据

两个首项系数的乘积不被 $p$ 整除，模 $p$ 后两因子均保持次数。由 `prop.zmodn-field`，模 $p$ 的系数环是域。在 $\mathbb F_p[X]$ 中，它们的积为非零常数乘 $X^n$。由乘积次数公式，一次多项式 $X$ 不可约。由唯一分解，每个因子都是非零常数乘 $X$ 的正次幂。因此 $p$ 同时整除 $g(0),h(0)$，两常数项的乘积被 $p^2$ 整除。乘回最初除去的系数公因数，仍有 

> 续见 proofs/imp.eisenstein-criterion.4.md
