# 实数 Cauchy 准则与复级数的分量比较
`imp.absolute-implies` · 推出 · strong 边 · 根 `../`

`thm.cauchy-criterion-series` 级数的 Cauchy 准则 + `thm.triangle` 三角不等式 + `thm.comparison-test` 比较判别法 + `prop.complex-triangle` 模长的三角不等式 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `prop.limit-order-preservation` 极限的保序性 → `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛

序应用三角不等式可得 $\big||S_N|-|x+iy|\big|\le |S_N-(x+iy)|$，所以取模连续。对有限和不等式取极限，由实数极限的保序性得 $|x+iy|\le\sum_{n=1}^{\infty}|a_n|$。∎

> 实项与复项共用绝对收敛的假设。复项的收敛由实部和虚部的级数收敛得到。
