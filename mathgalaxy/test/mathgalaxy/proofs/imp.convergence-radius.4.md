# 先确定通项有界的半径，再用几何级数比较
`imp.convergence-radius` · 推出 · strong 边 · 根 `../`

`def.power-series` 幂级数 + `prop.complex-field` 复数域与模的乘法性 + `thm.nth-root` n 次方根 + `def.limsup-liminf` 数列的上、下极限 + `thm.bernoulli` Bernoulli 不等式 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `def.series` 级数收敛 + `def.absolute-convergence` 绝对收敛 → `thm.convergence-radius` 收敛半径

**边界。** 取 $x_0=0$，从 $n=1$ 起分别令 $a_n=1$ 和 $a_n=1/[n(n+1)]$。当 $0<s\le1$ 时两者都满足 $|a_n|s^n\le1$。当 $s>1$ 时，第一列的 $s^n$ 无界，第二列的 $s^n/[n(n+1)]$ 相邻项比为 $sn/(n+2)$，最终大于某个固定的 $q>1$，故由 $q^k\ge1+k(q-1)$ 也无界。两者都有 $B=(0,1]$，由上面的有界范围知半径均为 $1$。在 $x=1$ 处前者发散，后者的前 $N$ 项和为 $1-1/(N+1)$，故收敛。
