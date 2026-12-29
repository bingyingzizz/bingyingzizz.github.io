# 沿线段的一元 Taylor 公式与混合偏导对称性
`imp.taylor-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 + `thm.chain-rule-multi` 多元链式法则 + `thm.mixed-partials` 混合偏导相等 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `thm.taylor-multi` 多元 Taylor 公式

$$\sum_{|\alpha| = j} \frac{j!}{\alpha!} D^{\alpha} f(a+th)\, h^{\alpha} = j! \sum_{|\alpha| = j} \frac{D^{\alpha} f(a+th)}{\alpha!} h^{\alpha}$$

代入第二步即得所求形式（余项同样按 $|\alpha| = k+1$ 展开）。

> 续见 proofs/imp.taylor-multi.5.md
