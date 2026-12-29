# 比较不被同一素元整除的最低次项
`imp.gauss-content` · 推出 · strong 边 · 根 `../`

`prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.ufd-gcd` 唯一分解整环是最大公因子整环 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `def.ufd` 唯一分解整环 + `def.polynomial-content` 多项式的容度与本原多项式 → `lem.gauss-content` Gauss 容度引理

至少有一个小于对应最小下标，故该项被 $p$ 整除；但 $a_{i_0}b_{j_0}$ 不被 $p$ 整除。若该系数被 $p$ 整除，相减便迫使 $p\mid a_{i_0}b_{j_0}$，矛盾。故 $fg$ 本原。

> 续见 proofs/imp.gauss-content.4.md
