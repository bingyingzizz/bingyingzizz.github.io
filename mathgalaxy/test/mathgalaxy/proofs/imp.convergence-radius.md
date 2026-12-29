# 先确定通项有界的半径，再用几何级数比较
`imp.convergence-radius` · 推出 · strong 边 · 根 `../`

`def.power-series` 幂级数 + `prop.complex-field` 复数域与模的乘法性 + `thm.nth-root` n 次方根 + `def.limsup-liminf` 数列的上、下极限 + `thm.bernoulli` Bernoulli 不等式 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `def.series` 级数收敛 + `def.absolute-convergence` 绝对收敛 → `thm.convergence-radius` 收敛半径

记 $L=\limsup_{n\to\infty}\sqrt[n]{|a_n|}$，$R=1/L$，并令
$$B=\{s>0:\sup_{n\ge0}|a_n|s^n<\infty\}.$$
由 `def.power-series` 和 `prop.complex-field`，当 $r=|x-x_0|>0$ 时，第 $n$ 项的模为 $|a_n|r^n$。当 $r=0$ 时只有常数项可能非零，故总是绝对收敛。

> 续见 proofs/imp.convergence-radius.2.md
