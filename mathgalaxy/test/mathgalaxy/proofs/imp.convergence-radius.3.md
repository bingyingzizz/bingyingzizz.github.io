# 先确定通项有界的半径，再用几何级数比较
`imp.convergence-radius` · 推出 · strong 边 · 根 `../`

`def.power-series` 幂级数 + `prop.complex-field` 复数域与模的乘法性 + `thm.nth-root` n 次方根 + `def.limsup-liminf` 数列的上、下极限 + `thm.bernoulli` Bernoulli 不等式 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `def.series` 级数收敛 + `def.absolute-convergence` 绝对收敛 → `thm.convergence-radius` 收敛半径

**判断敛散。** 若 $0<r<R$，取 $r<s<R$，则 $C=\sup_n |a_n|s^n$ 有限，且 $|a_n|r^n\le C(r/s)^n$。由 `thm.geometric-series` 和 `thm.comparison-test` 知模的级数收敛，即按 `def.absolute-convergence` 绝对收敛。若 $r>R$，则 $r\notin B$，原级数通项无界。由 `def.series`，收敛级数的部分和收敛，相邻部分和之差趋于零，故原级数发散。

> 续见 proofs/imp.convergence-radius.4.md
