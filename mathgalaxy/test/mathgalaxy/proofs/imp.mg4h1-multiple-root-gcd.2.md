# 先检测共同根，再用 Bézout 等式回到底域
`imp.mg4h1-multiple-root-gcd` · 推出 · strong 边 · 根 `../`

`prop.polynomial-bezout` 多项式的 Bézout 等式 + `thm.factor-theorem` 因式定理与根 + `thm.poly-ufd` K[x] 是唯一分解整环 + `def.formal-derivative` 形式导数 → `thm.multiple-root-gcd` 重根的最大公因式判据

反之，若首一最大公因式 $d$ 非常数，则 $d\mid f$。由 $L[X]$ 中的唯一分解，$d$ 也是一次因子的乘积，故有根。这个根同时使 $f$ 与 $f'$ 为零。非零常数情形没有根，且最大公因式为 $1$，也符合结论。

> 结论：对 $0\ne f\in F[X]$，$f$ 在分裂域中有重根，当且仅当 $\gcd(f,f')\ne1$，这里最大公因式在 $F[X]$ 中计算。
