# 与可积控制函数比较
`imp.moderate-decrease-integrable` · 推出 · strong 边 · 根 `../`

`prop.integrable-examples` 哪些函数可积 + `prop.improper-comparison` 反常积分的比较判敛 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 → `prop.moderate-decrease-integrable` 二次下降函数的广义积分

在每个有限闭区间上，$f$ 的实部、虚部和模都连续且由 $A$ 控制，故均 Riemann 可积。在 $|x|\ge1$ 上有 $|f(x)|\le A/x^2$。由 `thm.ftc-riemann-part2`，用原函数 $-A/x$ 可知 $[1,R]$ 和 $[-R,-1]$ 上该上界的积分均为 $A(1-1/R)$。由 `prop.improper-comparison`，$|f|$ 在两端的广义积分均收敛。分别对实部、虚部用绝对收敛判别，得到两个单侧积分。它们各自有极限，故对称截断也收敛到两者之和。∎
