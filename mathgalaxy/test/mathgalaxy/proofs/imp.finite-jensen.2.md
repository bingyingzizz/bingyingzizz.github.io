# 合并前若干个点并归纳
`imp.finite-jensen` · 推出 · strong 边 · 根 `../`

`def.convex-function` 凸函数 + `def.interval` 区间 + `thm.induction` 归纳原理与递推定义 → `thm.finite-jensen` 有限 Jensen 不等式

$$f((1-t)y+tx_n)\le(1-t)f(y)+tf(x_n)\le\sum_{i=1}^n\lambda_i f(x_i).$$

∎

> **结论。**

设 $f:I\to\mathbb R$ 是区间 $I$ 上的凸函数，$n\ge1$ 为整数，$x_1,\ldots,x_n\in I$，$\lambda_1,\ldots,\lambda_n\ge0$ 且 $\sum_{i=1}^n\lambda_i=1$，则 $\sum_{i=1}^n\lambda_i x_i\in I$，且

$$f\Bigl( \sum_{i=1}^n \lambda_i x_i \Bigr) \le \sum_{i=1}^n \lambda_i f(x_i)$$
