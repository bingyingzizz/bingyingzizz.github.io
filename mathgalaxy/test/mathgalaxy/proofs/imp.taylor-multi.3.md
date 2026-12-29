# 沿线段的一元 Taylor 公式与混合偏导对称性
`imp.taylor-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 + `thm.chain-rule-multi` 多元链式法则 + `thm.mixed-partials` 混合偏导相等 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `thm.taylor-multi` 多元 Taylor 公式

$$\varphi(1) = \sum_{j=0}^{k} \frac{\varphi^{(j)}(0)}{j!} + \frac{\varphi^{(k+1)}(\theta)}{(k+1)!}$$

**第三步：展开成多重指标。** 对 $1\le j\le k+1$，由于偏导连续，混合偏导次序可以逐对交换，每组多重指标对应 $j!/\alpha!$ 个相同项，故 $\varphi^{(j)}(t)$ 等于

> 续见 proofs/imp.taylor-multi.4.md
