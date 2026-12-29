# 对通项的模应用根值判别法
`imp.convergence-radius-2` · 推出 · strong 边 · 根 `../`

`def.power-series` 幂级数 + `prop.complex-field` 复数域与模的乘法性 + `thm.nth-root` n 次方根 + `def.limsup-liminf` 数列的上、下极限 + `thm.root-test` 根值判别法 + `def.absolute-convergence` 绝对收敛 + `def.series` 级数收敛 + `thm.bernoulli` Bernoulli 不等式 → `thm.convergence-radius` 收敛半径

按 `def.power-series` 记 $c_n=a_n(x-x_0)^n$，令 $t=|x-x_0|$，$L=\limsup_{n\to\infty}|a_n|^{1/n}$，$R=1/L$。当 $t=0$ 时，从一次项起均为零，故即使 $R=0$ 也绝对收敛。

若 $t>0$，由 `prop.complex-field` 与 `thm.nth-root`，$|c_n|^{1/n}=t|a_n|^{1/n}$（$n\ge1$，零系数时两边均为零）。因 $t$ 为正常数，`def.limsup-liminf` 中各尾集的上确界及其下确界都乘以 $t$，故
$$\limsup_{n\to\infty}|c_n|^{1/n}=tL.$$
当 $L=+\infty$ 时右端也为 $+\infty$。

> 续见 proofs/imp.convergence-radius-2.2.md
