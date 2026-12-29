# 比较公因子与理想的常数项
`imp.gcd-without-bezout` · 推出 · strong 边 · 根 `../`

`prop.bezout-gcd` Bézout 整环的二元判据 + `prop.polynomial-over-domain` 整环上多项式的次数与单位 + `def.bezout-domain` Bézout 整环 + `def.domain-gcd` 整环的最大公因子 + `def.comaximal` 互素理想 → `ex.gcd-without-bezout` 有最大公因子却没有 Bézout 表示

由整环上多项式的乘积次数公式，非零整系数多项式相乘时次数相加。因此 $2$ 的因子只能是常数。若这个常数还整除 $X$，比较一次项系数可知它整除 $1$。又 $1$ 整除 $2$ 和 $X$，故 $1$ 是一个最大公因子。

理想 $(2)+(X)=(2,X)$ 恰由常数项为偶数的多项式组成。事实上，$2f+Xg$ 的常数项为 $2f(0)$。反过来，若 $h(0)=2m$，则 $h-2m$ 的常数项为零，故 $h=2m+Xg$，其中 $g\in\mathbb Z[X]$。

> 续见 proofs/imp.gcd-without-bezout.2.md
