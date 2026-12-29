# 用部分和的几何加权平均控制端点误差
`imp.abel-endpoint` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.power-series` 幂级数 + `thm.geometric-series` 几何级数 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.series-linearity` 收敛级数的线性组合 + `prop.limit-basic` 极限的基本性质 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `thm.abel-endpoint` Abel 第二定理

尾部被 $(1-x)\sum_{n \ge N} \varepsilon/2 \cdot x^{n} \le \varepsilon/2$ 控制。
4. 取所有包含某个区间 $(1-\delta,1)$（$0<\delta<1$）的集合组成的滤子。前段在充分短的这种区间内可小于任意给定正数，加上尾部的统一界，再对各区间内的误差上确界取下确界，得到 

> 续见 proofs/imp.abel-endpoint.8.md
