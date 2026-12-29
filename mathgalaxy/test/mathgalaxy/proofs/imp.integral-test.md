# 单调性 + 反常积分 $\implies$ 积分判别法
`imp.integral-test` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `prop.integral-order` 积分的保序与估计 + `prop.integral-linear` 积分的线性与区间可加 + `prop.improper-comparison` 反常积分的比较判敛 + `thm.monotone-convergence` 单调有界定理 → `thm.integral-test` 积分判别法

设 $f \ge 0$ 递减。它在每个有限闭子区间上有界且单调，因而可积。对每个 $n \ge 1$ 与 $x \in [n, n+1]$ 有 $f(n+1) \le f(x) \le f(n)$，由积分的保序性得

$$f(n+1) \le \int_{n}^{n+1} f \le f(n)$$

对 $n = 1, \ldots, N$ 求和并用区间可加性：

$$\int_1^{N+1} f \le \sum_{n=1}^{N} f(n) \le f(1) + \int_1^{N} f$$

> 续见 proofs/imp.integral-test.2.md
