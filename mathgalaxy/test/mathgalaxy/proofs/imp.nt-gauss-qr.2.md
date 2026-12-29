# Gauss 引理：数超过 $p/2$ 的个数，用 Euler 判别法收尾
`imp.nt-gauss-qr` · 推出 · strong 边 · 根 `../`

`thm.euler-criterion` Euler 判别法 + `prop.zmodn-field` 剩余类环的域判据 + `def.factorial` 阶乘 → `lem.gauss-qr` Gauss 引理（二次剩余）

$1,\ldots,n$ 都是域中的非零元，故其乘积 $n!$ 非零，即 $p \nmid n!$，约掉得 $a^{n} \equiv (-1)^{\mu}$。

再用 Euler 判别法 $a^{n} \equiv \left(\frac{a}{p}\right)$（`thm.euler-criterion`），即得 $\left(\frac{a}{p}\right) = (-1)^{\mu}$。
