# 与几何级数比较
`imp.radius-ratio-bounds` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `def.power-series` 幂级数 + `def.limsup-liminf` 数列的上、下极限 + `prop.complex-field` 复数域与模的乘法性 + `thm.series-term-zero` 级数收敛的必要条件 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 → `thm.radius-ratio-bounds` 收敛半径的比值上下界

记 $q_n=|a_n/a_{n+1}|$。设 $0<r<\liminf q_n$（若下极限 $\liminf q_n$ 为零则左侧不等式显然）。从某项起 $q_n\ge r$，即 $|a_{n+1}|r^{n+1}\le|a_n|r^n$，故 $|a_n|r^n$ 有界。于是当 $|x-x_0|<r$ 时，通项的模不超过某个常数乘以 $(|x-x_0|/r)^n$，与几何级数比较可得绝对收敛，因而收敛，得 $R\ge r$。

> 续见 proofs/imp.radius-ratio-bounds.2.md
