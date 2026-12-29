# 用部分和的几何加权平均控制端点误差
`imp.abel-endpoint` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.power-series` 幂级数 + `thm.geometric-series` 几何级数 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.series-linearity` 收敛级数的线性组合 + `prop.limit-basic` 极限的基本性质 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `thm.abel-endpoint` Abel 第二定理

设 $R = 1$、$\sum a_n$ 收敛，要证 $\lim_{x \to 1^{-}} f(x) = \sum a_n$。复系数时，因 $x$ 从实轴上趋近端点，可把以下论证分别用于实部与虚部，分量误差不超过复误差的模，合并时复误差的模不超过两分量误差绝对值之和。它只用到端点系数之和收敛，无须两个分

> 续见 proofs/imp.abel-endpoint.2.md
