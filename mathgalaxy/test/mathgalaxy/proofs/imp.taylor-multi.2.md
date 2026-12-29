# 沿线段的一元 Taylor 公式与混合偏导对称性
`imp.taylor-multi` · 推出 · strong 边 · 根 `../`

`thm.taylor` Taylor 公式 + `thm.chain-rule-multi` 多元链式法则 + `thm.mixed-partials` 混合偏导相等 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.continuous-bounded-on-compact` 紧集上连续 ⟹ 有界 + `thm.continuous-partials-differentiable` 偏导连续蕴含可微 → `thm.taylor-multi` 多元 Taylor 公式

$$\varphi^{(j)}(t)=\sum_{i_1,\ldots,i_j=1}^n h_{i_1}\cdots h_{i_j}\partial_{i_1}\cdots\partial_{i_j} f(a+th)\qquad (1\le j\le k+1).$$

**第二步：一元 Taylor。** 对 $\varphi$ 在 $[0,1]$ 上用带 Lagrange 余项的一元 Taylor 公式，存在 $\theta \in (0,1)$ 使

> 续见 proofs/imp.taylor-multi.3.md
