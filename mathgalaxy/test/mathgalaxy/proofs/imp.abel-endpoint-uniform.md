# 由闭区间上一致收敛推出端点连续
`imp.abel-endpoint-uniform` · 推出 · strong 边 · 根 `../`

`thm.convergence-radius` 收敛半径 + `thm.power-series-uniform-on-convergence-interval` 幂级数在收敛区间内闭区间上的一致收敛 + `thm.uniform-limit-continuous` 一致收敛保连续 + `prop.continuous-arithmetic` 连续函数的运算 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `thm.abel-endpoint` Abel 第二定理

由收敛半径定理和端点假设，级数在 $[0,1]$ 上处处收敛。部分和的实部与虚部分别是实系数多项式，因而连续。两分量误差都不超过复误差的模，故各分量级数在此闭区间处处收敛。分别用 `thm.power-series-uniform-on-convergence-interval` 和 `thm.uniform-limit-continuous`，两分量的和函数在 $1$ 处都左连续。由模长的三角不等式，复误差的模不超过两分量误差绝对值之和，故 $f$ 在 $1$ 处也左连续。
