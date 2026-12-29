# 对部分和交换积分与一致极限
`imp.power-series-integral-at-convergent-endpoints` · 推出 · strong 边 · 根 `../`

`thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.convergence-radius` 收敛半径 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `thm.derivative-rules` 求导法则 + `prop.continuous-arithmetic` 连续函数的运算 + `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 → `cor.power-series-integral-at-convergent-endpoints` 含收敛端点的幂级数逐项积分

由 `thm.convergence-radius` 知 $I$ 是包含 $x_0$ 的区间（也可能仅含中心），在以 $x_0,x$ 为端点的区间上应用第一式（$x<x_0$ 时按定向积分理解），由 `thm.derivative-rules` 的乘积法则归纳可知 $a_n(t-x_0)^{n+1}/(n+1)$ 的导数是 

> 续见 proofs/imp.power-series-integral-at-convergent-endpoints.5.md
