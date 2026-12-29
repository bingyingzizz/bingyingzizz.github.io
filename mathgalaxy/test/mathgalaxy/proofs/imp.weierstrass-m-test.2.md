# 用数项级数的尾和一致控制函数项级数
`imp.weierstrass-m-test` · 推出 · strong 边 · 根 `../`

`thm.cauchy-criterion-series` 级数的 Cauchy 准则 + `prop.uniform-cauchy-criterion` 实值函数列的一致 Cauchy 准则 + `prop.complex-triangle` 模长的三角不等式 + `def.complex` 复数 ℂ + `def.absolute-uniform-convergence` 绝对一致收敛 + `thm.comparison-test` 比较判别法 + `thm.triangle` 三角不等式 → `prop.weierstrass-m-test` Weierstrass 判别法

右端与 $x$ 无关。由数项级数的 Cauchy 准则，$N$ 足够大时它可任意小。实值情形中，部分和构成一致 Cauchy 列，由 `prop.uniform-cauchy-criterion` 得一致收敛。复值情形中，实部和虚部的尾和绝对值都不超过原尾和的模，因而两者分别一致收敛。由模长的三角不等式，复值误差不超过两个分量的误差绝对值之和，故原级数也一致收敛。

> 续见 proofs/imp.weierstrass-m-test.3.md
