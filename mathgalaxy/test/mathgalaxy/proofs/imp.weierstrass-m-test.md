# 用数项级数的尾和一致控制函数项级数
`imp.weierstrass-m-test` · 推出 · strong 边 · 根 `../`

`thm.cauchy-criterion-series` 级数的 Cauchy 准则 + `prop.uniform-cauchy-criterion` 实值函数列的一致 Cauchy 准则 + `prop.complex-triangle` 模长的三角不等式 + `def.complex` 复数 ℂ + `def.absolute-uniform-convergence` 绝对一致收敛 + `thm.comparison-test` 比较判别法 + `thm.triangle` 三角不等式 → `prop.weierstrass-m-test` Weierstrass 判别法

设 $|f_n(x)| \le M_n$、$\sum M_n$ 收敛。记部分和 $S_N(x) := \sum_{n \le N} f_n(x)$。

对 $N' > N$，

$$|S_{N'}(x) - S_N(x)| \le \sum_{n = N+1}^{N'} |f_n(x)| \le \sum_{n = N+1}^{N'} M_n$$

> 续见 proofs/imp.weierstrass-m-test.2.md
