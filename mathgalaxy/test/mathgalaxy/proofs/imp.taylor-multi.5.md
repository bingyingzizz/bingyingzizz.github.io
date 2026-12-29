# 沿线段的一元 Taylor 公式与混合偏导对称性
`imp.taylor-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 + `thm.chain-rule-multi` 多元链式法则 + `thm.mixed-partials` 混合偏导相等 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `thm.taylor-multi` 多元 Taylor 公式

**第四步：估计余项。** 余项每项含 $k+1$ 个 $h$ 的分量，且 $D^{\alpha}f$ 在定义域内以展开点为中心的固定小闭球上连续，由 `cor.heine-borel` 与 `prop.continuous-bounded-on-compact` 知它们一致有界。增量足够小时整条线段都在球内，各分量的模至多为增量的范数。求和只有有限项，于是 

> 续见 proofs/imp.taylor-multi.6.md
