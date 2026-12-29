# 对通项的模应用根值判别法
`imp.convergence-radius-2` · 推出 · strong 边 · 根 `../`

`def.power-series` 幂级数 + `prop.complex-field` 复数域与模的乘法性 + `thm.nth-root` n 次方根 + `def.limsup-liminf` 数列的上、下极限 + `thm.root-test` 根值判别法 + `def.absolute-convergence` 绝对收敛 + `def.series` 级数收敛 + `thm.bernoulli` Bernoulli 不等式 → `thm.convergence-radius` 收敛半径

若 $t<R$，则 $tL<1$，由 `thm.root-test` 知非负级数 $\sum |c_n|$ 收敛，即原级数绝对收敛。若 $t>R$，则 $tL>1$，无穷多个 $n$ 满足 $|c_n|^{1/n}>1$。因此 $c_n$ 不趋于零。若原级数收敛，相邻部分和之差 $c_n$ 必趋于零，矛盾。

> 续见 proofs/imp.convergence-radius-2.3.md
