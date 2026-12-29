# 比较不被同一素元整除的最低次项
`imp.gauss-content` · 推出 · strong 边 · 根 `../`

`prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.ufd-gcd` 唯一分解整环是最大公因子整环 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `def.ufd` 唯一分解整环 + `def.polynomial-content` 多项式的容度与本原多项式 → `lem.gauss-content` Gauss 容度引理

**数乘。** 由唯一分解整环的最大公因子公式，逐次求有限个非零系数的最大公因子，就是对每个不可约因子的指数取最小值。对非零 $c\in R$ 与非零 $h\in R[X]$，各非零系数中每个不可约元的指数都增加其在 $c$ 中的指数，取最小值得 $\operatorname{cont}(ch)\sim c\operatorname{cont}(h)$。

> 续见 proofs/imp.gauss-content.5.md
