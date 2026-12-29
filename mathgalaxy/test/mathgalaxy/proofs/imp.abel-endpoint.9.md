# 用部分和的几何加权平均控制端点误差
`imp.abel-endpoint` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.power-series` 幂级数 + `thm.geometric-series` 几何级数 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.series-linearity` 收敛级数的线性组合 + `prop.limit-basic` 极限的基本性质 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `thm.abel-endpoint` Abel 第二定理

Abel 求和把逐项的系数换成部分和，端点极限由收敛的部分和序列控制。

> 「$(1-x)\sum s_n x^{n}$」这个改写把 $\{s_n\}$ 的**收敛性**变成了权重 $(1-x)x^{n}$ 的**平均** —— 权重之和恰为 $1$，所以极限读起来就是「$s_n$ 的加权平均趋于 $s$」。
