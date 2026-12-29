# 与几何级数比较
`imp.radius-ratio-bounds` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.comparison-test` 比较判别法 + `thm.geometric-series` 几何级数 + `def.power-series` 幂级数 + `def.limsup-liminf` 数列的上、下极限 + `prop.complex-field` 复数域与模的乘法性 + `thm.series-term-zero` 级数收敛的必要条件 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 → `thm.radius-ratio-bounds` 收敛半径的比值上下界

设 $r>\limsup q_n$（若上极限 $\limsup q_n$ 为 $+\infty$ 则右侧显然）。从某项 $N$ 起 $q_n\le r$，故当 $n\ge N$ 时 $|a_n|r^n\ge|a_N|r^N>0$。于是在 $|x-x_0|=r$ 处通项的模不趋于零。若级数绝对收敛，则由收敛级数的通项性质，该模应趋于零。因此此点不在收敛圆的内部，得 $R\le r$。因两种估计分别对每个满足相应严格不等式的正数 $r$ 成立，得到所述上下界（下极限无穷时半径无穷）。若比值的模有极限，则两界相同。∎
