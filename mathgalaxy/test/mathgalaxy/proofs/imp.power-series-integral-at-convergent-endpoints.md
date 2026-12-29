# 对部分和交换积分与一致极限
`imp.power-series-integral-at-convergent-endpoints` · 推出 · strong 边 · 根 `../`

`thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.convergence-radius` 收敛半径 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `thm.derivative-rules` 求导法则 + `prop.continuous-arithmetic` 连续函数的运算 + `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 → `cor.power-series-integral-at-convergent-endpoints` 含收敛端点的幂级数逐项积分

若 $a=b$，单点上的函数连续，各积分均为零。设 $a<b$。由 `prop.continuous-arithmetic`，各项及部分和 $P_N$ 均连续。因 $|x-x_0|$ 在此区间有界，各项和每个有限和也有界，故都可积。由 `thm.power-series-uniform-on-convergence-interval`

> 续见 proofs/imp.power-series-integral-at-convergent-endpoints.2.md
