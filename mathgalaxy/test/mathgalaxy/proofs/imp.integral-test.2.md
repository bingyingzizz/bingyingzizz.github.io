# 单调性 + 反常积分 $\implies$ 积分判别法
`imp.integral-test` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `prop.integral-order` 积分的保序与估计 + `prop.integral-linear` 积分的线性与区间可加 + `prop.improper-comparison` 反常积分的比较判敛 + `thm.monotone-convergence` 单调有界定理 → `thm.integral-test` 积分判别法

1. 若 $\int_1^{+\infty} f$ 收敛，则右端的不等式给出部分和 $\sum_{n \le N} f(n)$ 有界，又因各项非负，部分和数列单调递增，故由单调有界定理知级数收敛。
2. 若 $\int_1^{+\infty} f$ 发散，由非负函数的反常积分判据，截断积分无上界。任取实数 $R>1$，选整数 $N$ 使 $N+1\ge R$，则 $\int_1^R f\le\int_1^{N+1}f$。因此整数截点的积分也无上界，由左侧不等式知部分和无上界，级数发散。∎

> 左、右两个不等式是同一个单调性的两次使用：一段上 $f$ 的最大值在左端点、最小值在右端点。
