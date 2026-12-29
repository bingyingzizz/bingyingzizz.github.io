# 在两个不同半径上比较通项的模
`imp.power-series-calculus-radius` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.comparison-test` 比较判别法 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `cor.archimedean-epsilon` Archimedes 的 ε 形式与取整 + `prop.complex-field` 复数域与模的乘法性 → `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性

先设 $R>0$。任取 $0<r<\rho<R$。由收敛半径定理，$\sum |a_n|\rho^n$ 收敛。对 $n\ge1$，

$$n|a_n|r^{n-1}=\frac{n(r/\rho)^n}{r}|a_n|\rho^n.$$

因 $n(r/\rho)^n$ 的相邻项之比 $(1+1/n)r/\rho$ 趋于 $r/\rho<1$，从某项起递减，故此因子有界。由比较判别法，导数级数在半径 $r$ 处绝对收敛。其半径因此至少为 $R$。反过来，若导数级数在某个 $r>0$ 处绝对收敛，则由 $|a_n|r^n\le r n|a_n|r^{n-1}$ 知原级数也在那里绝对收敛。所以导数级数的半径恰为 $R$。

> 续见 proofs/imp.power-series-calculus-radius.2.md
