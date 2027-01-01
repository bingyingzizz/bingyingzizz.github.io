# 实数 Cauchy 准则与复级数的分量比较
`imp.absolute-implies` · 推出 · strong 边 · 根 `../`

`thm.cauchy-criterion-series` 级数的 Cauchy 准则 + `thm.triangle` 三角不等式 + `thm.comparison-test` 比较判别法 + `prop.complex-triangle` 模长的三角不等式 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `prop.limit-order-preservation` 极限的保序性 → `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛

**实数情形。** 设 $(a_n)$ 为实数列且 $\sum |a_n|$ 收敛。由级数的 Cauchy 准则，给定 $\varepsilon > 0$ 存在 $N$ 使 $n > m \ge N$ 时 $\sum_{k=m+1}^{n} |a_k| < \varepsilon$。由三角不等式

$$\Bigl| \sum_{k=m+1}^{n} a_k \Bigr| \le \sum_{k=m+1}^{n} |a_k| < \varepsilon$$

再一次用 Cauchy 准则，$\sum a_n$ 收敛。

关于和的不等式：对每个 $N$ 有 $|\sum_{n \le N} a_n| \le \sum_{n \le N} |a_n|$，两边令 $N \to \infty$ 并用绝对值函数的连续性和极限的保序性即得。

> 续见 proofs/imp.absolute-implies.2.md
