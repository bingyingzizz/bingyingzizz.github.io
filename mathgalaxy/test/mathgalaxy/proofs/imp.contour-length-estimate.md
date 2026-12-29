# 复值参数积分的三角估计
`imp.contour-length-estimate` · 推出 · strong 边 · 根 `../`

`def.contour-integral` 复围道积分 + `prop.integrable-examples` 哪些函数可积 + `def.riemann-sum` Riemann 和 + `prop.complex-triangle` 模长的三角不等式 + `prop.integral-order` 积分的保序与估计 + `prop.integral-linear` 积分的线性与区间可加 → `prop.contour-length-estimate` 围道积分长度估计

围道积分按参数定义。令 $H(t)=f(\gamma(t))\gamma'(t)$，它在各光滑段连续；实部、虚部与模均 Riemann 可积。在每个带标记的 Riemann 和上用复数三角不等式，取极限得 $|\int_a^b H(t)\,dt|\le \int_a^b |H(t)|\,dt$。代入 $|H(t)|=|f(\gamma(t))||\gamma'(t)|$ 即得第一式。若 $|f|\le M$，由实积分的保序性与线性，右侧至多为 $M\int_a^b|\gamma'(t)|\,dt=ML$。有限个分段端点不影响积分；常路径给零；$a=b$ 时按空积分约定，两边均为零。
