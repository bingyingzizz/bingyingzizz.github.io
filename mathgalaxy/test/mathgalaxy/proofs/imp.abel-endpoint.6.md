# 用部分和的几何加权平均控制端点误差
`imp.abel-endpoint` · 推出 · strong 边 · 根 `../`

`def.limsup-filter` 上、下极限（滤子/网） + `def.power-series` 幂级数 + `thm.geometric-series` 几何级数 + `thm.comparison-test` 比较判别法 + `thm.absolute-implies-convergent` 绝对收敛 ⟹ 收敛 + `thm.series-linearity` 收敛级数的线性组合 + `prop.limit-basic` 极限的基本性质 + `def.complex` 复数 ℂ + `prop.complex-triangle` 模长的三角不等式 → `thm.abel-endpoint` Abel 第二定理

$$f(x) - s = (1 - x)\sum_{n=0}^{\infty} (s_n - s)\, x^{n}$$
3. 给定 $\varepsilon > 0$，取 $N$ 使 $n \ge N$ 时 $|s_n - s| < \varepsilon / 2$。

把和拆成前 $N$ 项与尾部：前 $N$ 项乘上 $(1 - x)$ 当 $x \to 1^{-}$ 时趋于零；

> 续见 proofs/imp.abel-endpoint.7.md
