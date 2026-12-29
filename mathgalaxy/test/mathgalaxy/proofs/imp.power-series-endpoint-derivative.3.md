# 对导数级数用闭区间一致收敛，再取单侧导数
`imp.power-series-endpoint-derivative` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.uniform-limit-derivative` 导数与极限交换 + `prop.continuous-arithmetic` 连续函数的运算 + `thm.derivative-rules` 求导法则 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `prop.power-series-endpoint-derivative` 导数级数在端点收敛时的单侧导数

若系数为复数，端点部分和的实部、虚部各自收敛，因为分量误差不超过复误差的模。分别使用上述结论，再由模长的三角不等式将两分量的一致误差和差商误差合并即可。
