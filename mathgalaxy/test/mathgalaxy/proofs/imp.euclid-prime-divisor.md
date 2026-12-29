# 用互素时的 Bézout 等式消去一个因子
`imp.euclid-prime-divisor` · 推出 · strong 边 · 根 `../`

`def.prime` 素数 + `thm.bezout` Bézout 恒等式 + `prop.integer-divisibility-laws` 整除的基本性质 → `lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据

若 $p$ 是素数且 $p\nmid a$，则 $p$ 与 $a$ 的正公因数只有 $1$。由 Bézout 等式，存在 $u,v\in\mathbb Z$ 使 $up+va=1$。乘以 $b$ 得 $b=upb+vab$，右边两项均被 $p$ 整除，故 $p\mid b$。

反之，若 $p$ 是合数，写成 $p=ab$，其中 $1<a,b<p$。此时 $p$ 整除乘积却不整除任何因子，违背乘积判据。
