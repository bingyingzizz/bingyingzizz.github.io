# 复共轭在根集上给出一个换位
`imp.prime-degree-galois-symmetric` · 推出 · strong 边 · 根 `../`

`thm.fundamental-algebra` 代数基本定理 + `cor.irreducible-inseparable` 不可约多项式的重根判据 + `prop.polynomial-galois-group-action` 多项式 Galois 群对根的作用 + `lem.prime-transposition` 素数个点上的传递群与换位 + `prop.complex-field` 复数域与模的乘法性 → `prop.prime-degree-galois-symmetric` 素数次多项式的两个非实根判据

复共轭保持加法与乘法并固定有理数，故 $f(\bar z)=\overline{f(z)}$。它置换所有根，因而把这些根生成的 $K$ 映到自身，且自身是逆映射。这个自同构固定每个实根，恰好交换两个非实根。于是根集上的置换群含有一个换位，由素数个点上的传递群与换位判据即得结论。

> 素数 $p$ 次有理系数不可约多项式若恰有两个非实根，则 Galois 群实现全部根的每个置换。
