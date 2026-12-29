# 比较公因子与理想的常数项
`imp.gcd-without-bezout` · 推出 · strong 边 · 根 `../`

`prop.bezout-gcd` Bézout 整环的二元判据 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `def.bezout-domain` Bézout 整环 + `def.domain-gcd` 整环的最大公因子 + `def.comaximal` 互素理想 → `ex.gcd-without-bezout` 有最大公因子却没有 Bézout 表示

于是 $1\notin(2)+(X)$，即 $(2)$ 与 $(X)$ 不互素。若 $(2,X)$ 是主理想，由 `prop.bezout-gcd`，最大公因子为 $1$ 就足以推出这两个理想互素，矛盾。这个有限生成理想不是主理想，故 $\mathbb Z[X]$ 不是 Bézout 整环。
