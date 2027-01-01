# 由积分单调性估计水平集
`imp.finite-integral-consequences` · 推出 · strong 边 · 根 `../`

`prop.measurable-level-sets` 实值与扩充实值函数的水平集判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `def.integral-simple` 简单函数的积分 → `prop.finite-integral-consequences` 积分有限则几乎处处有限

设 $f\in L^+$ 且 $\int f<\infty$。若 $B=\{f=\infty\}$ 的测度大于零，则对每个 $n\ge1$ 有 $n\chi_B\le f$，由简单函数积分和单调性得 $n\mu(B)\le\int f$，令 $n\to\infty$ 矛盾，故 $B$ 是零集。
