# 素数无穷：乘积加一必带新素因子
`imp.nt-primes-infinite` · 推出 · strong 边 · 根 `../`

`def.prime` 素数 + `prop.nat-well-order` 自然数的良序性 + `thm.int-division` 整数的带余除法 + `prop.integer-divisibility-laws` 整除的基本性质 → `thm.euclid-infinite-primes` 素数有无穷多个

反设素数只有 $p_{1}, \cdots, p_{n}$，令 $N = p_{1}\cdots p_{n} + 1 > 1$。



$N$ 有素因数 $p$（这一步用的是「$>1$ 的整数必有素因数」：由 $\mathbb{N}$ 的良序，取大于一的最小正因数，若它可分为两个大于一的因子，便有更小的这样的因数，故它是素数）。



若 $p = p_{i}$，则 $p \mid N$ 且 $p \mid p_{1}\cdots p_{n}$，但乘积加一除以该素数的余数是一，由带余除法的唯一性这与余数为零冲突。等价地，相减得 $p \mid 1$，与 $p$ 是素数矛盾。故 $p$ 是新的素数。
