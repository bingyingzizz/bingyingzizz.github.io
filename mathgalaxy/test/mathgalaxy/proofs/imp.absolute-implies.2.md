# 实数 Cauchy 准则与复级数的分量比较
`imp.absolute-implies` · 推出 · strong 边 · 根 `../`

`thm.cauchy-criterion-series` 级数的 Cauchy 准则 + `thm.triangle` 三角不等式 + `thm.comparison-test` 比较判别法 + `prop.complex-triangle` 模长的三角不等式 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `prop.limit-order-preservation` 极限的保序性 → `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛

**复数情形。** 写 $a_n=x_n+iy_n$，其中 $x_n,y_n\in\mathbb{R}$。由复数模的公式，$|x_n|\le |a_n|$ 且 $|y_n|\le |a_n|$。比较判别法给出 $\sum |x_n|$ 与 $\sum |y_n|$ 收敛。由上面已经证明的实数情形，$\sum x_n$ 与 $\sum y_n$ 分别收敛到 $x$ 与 $y$。
令 $X_N=\sum_{n=1}^{N}x_n$、$Y_N=\sum_{n=1}^{N}y_n$。复部分和 $S_N=X_N+iY_N$ 满足 $|S_N-(x+iy)|\le |X_N-x|+|Y_N-y|\to0$，故 $\sum a_n=x+iy$。
复数的有限三角不等式给出 $|S_N|\le\sum_{n=1}^{N}|a_n|$。对两种顺

> 续见 proofs/imp.absolute-implies.3.md
