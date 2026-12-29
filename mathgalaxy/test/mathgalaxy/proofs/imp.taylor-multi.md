# 沿线段的一元 Taylor 公式与混合偏导对称性
`imp.taylor-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 + `thm.chain-rule-multi` 多元链式法则 + `thm.mixed-partials` 混合偏导相等 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `thm.taylor-multi` 多元 Taylor 公式

**第一步：沿线段化归到一元。** 令 $\gamma(t) := a + th$、$\varphi(t) := f(\gamma(t))$，$t \in [0,1]$。逐阶对各偏导数使用 `thm.continuous-partials-differentiable`，可知它们在下一阶偏导连续时有全微分。沿线段求导一次相当于作用算子 $\sum_i h_i\partial_i$。反复用链式法则可得

> 续见 proofs/imp.taylor-multi.2.md
