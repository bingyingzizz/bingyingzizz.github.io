# 比较不被同一素元整除的最低次项
`imp.gauss-content` · 推出 · strong 边 · 根 `../`

`prop.ufd-prime-criterion` 唯一分解的素元判据 + `prop.ufd-gcd` 唯一分解整环是最大公因子整环 + `prop.primitive-normalization` 多项式的本原化与数乘唯一性 + `def.polynomial-ring-over-ring` 交换环上的多项式环 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `def.ufd` 唯一分解整环 + `def.polynomial-content` 多项式的容度与本原多项式 → `lem.gauss-content` Gauss 容度引理

**本原情形。** 设 $f=\sum_i a_iX^i$、$g=\sum_j b_jX^j$ 本原。整环上的多项式环仍是整环，故 $fg$ 非零。若 $fg$ 不本原，则其容度是非零非单位元。由 UFD 的分解性质，有不可约元 $p$ 整除其全部系数。由唯一分解的素元判据，$p$ 为素元。由于 $f,g$ 本原，分别存在最小下标 $i_0,j_0$ 使 $p\nmid a_{i_0}$、$p\nmid b_{j_0}$。乘积的 $X^{i_0+j_0}$ 系数为 $\sum_{i+j=i_0+j_0}a_ib_j$（范围外系数约定为零）。除 $(i_0,j_0)$ 外，每对下标中

> 续见 proofs/imp.gauss-content.3.md
