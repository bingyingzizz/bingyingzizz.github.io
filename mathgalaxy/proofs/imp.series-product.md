# 有限三角部分和与尾项估计推出 Cauchy 乘积公式
`imp.series-product` · 推出 · strong 边 · 根 `../`

`thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `prop.limit-arithmetic` 极限的四则运算与保序性 + `thm.monotone-convergence` 单调有界定理 + `prop.complex-triangle` 模长的三角不等式 → `thm.series-product` Cauchy 乘积

记 $A_N=\sum_{n=0}^N a_n$、$B_N=\sum_{n=0}^N b_n$，以及 $U=\sum_{n=0}^{\infty}|a_n|$、$V=\sum_{n=0}^{\infty}|b_n|$。由绝对收敛蕴含收敛，$A_N\to A$、$B_N\to B$。实数乘积的极限由极限四则运算给出。对复数情形，把乘法展开为实部和虚部的实数乘积与和，仍由同一运算律得 $A_NB_N\to AB$（实部与虚部的收敛等价于复数收敛，由模的上下界可见）。

> 续见 proofs/imp.series-product.2.md
