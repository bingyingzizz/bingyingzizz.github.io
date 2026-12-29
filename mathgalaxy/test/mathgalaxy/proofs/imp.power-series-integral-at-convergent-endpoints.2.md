# 对部分和交换积分与一致极限
`imp.power-series-integral-at-convergent-endpoints` · 推出 · strong 边 · 根 `../`

`thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.uniform-limit-continuous` 一致收敛保连续 + `thm.uniform-limit-integral` 积分与极限交换 + `thm.convergence-radius` 收敛半径 + `thm.ftc-riemann-part2` Newton–Leibniz 公式 + `prop.integrable-examples` 哪些函数可积 + `prop.integral-linear` 积分的线性与区间可加 + `thm.derivative-rules` 求导法则 + `prop.continuous-arithmetic` 连续函数的运算 + `lem.power-series-calculus-radius` 幂级数逐项微分与积分的半径不变性 → `cor.power-series-integral-at-convergent-endpoints` 含收敛端点的幂级数逐项积分

，$P_N$ 在 $[a,b]$ 上一致收敛到 $S$，故由 `thm.uniform-limit-continuous` 知 $S$ 连续。依次用 `thm.uniform-limit-integral` 和 `prop.integral-linear` 得


> 续见 proofs/imp.power-series-integral-at-convergent-endpoints.3.md
