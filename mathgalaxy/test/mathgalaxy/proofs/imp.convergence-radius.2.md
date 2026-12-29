# 先确定通项有界的半径，再用几何级数比较
`imp.convergence-radius` · 推出 · strong 边 · 根 `../`

`def.power-series` 幂级数 + `prop.complex-field` 复数域与模的乘法性 + `thm.nth-root` n 次方根 + `def.limsup-liminf` 数列的上、下极限 + `thm.bernoulli` Bernoulli 不等式 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `def.series` 级数收敛 + `def.absolute-convergence` 绝对收敛 → `thm.convergence-radius` 收敛半径

**确定有界范围。** 若 $0<s<R$，则 $L<1/s$。由 `def.limsup-liminf`，最终 $\sqrt[n]{|a_n|}<1/s$。由 `thm.nth-root` 的严格单调性，$|a_n|s^n<1$（零系数时也成立），加上有限个初项仍有界，故 $s\in B$。若 $s>R$，取有限的 $1/s<c<L$，无穷多个 $n$ 满足 $\sqrt[n]{|a_n|}>c$。对这些 $n$，由 `thm.bernoulli` 得
$$|a_n|s^n>(cs)^n\ge 1+n(cs-1),$$
故 $s\notin B$。这两个判断包括 $L=0$ 和 $L=+\infty$ 时各自非空的区间。

> 续见 proofs/imp.convergence-radius.3.md
