# 在定义域和值域中代入实数的通常距离
`eq.real-continuity-epsilon-delta` · 推出 · strong 边 · 根 `../`

`prop.metric-continuity-equiv` 度量连续与拓扑连续 + `def.real-metric-space` 实数的度量 + `def.metric-continuity` 度量空间的连续 + `def.continuous-map` 连续映射 → `def.continuous` 连续（ε-δ 判据）

由 `def.real-metric-space`，两端的通常拓扑均由 $d(x,y)=|x-y|$ 诱导。固定 $x_0$，在 `def.metric-continuity` 中分别代入
$$d(x,x_0)=|x-x_0|,\qquad d(f(x),f(x_0))=|f(x)-f(x_0)|,$$
便得到所列的 $\varepsilon$-$\delta$ 条件。此时只刻画了 $f$ 在 $x_0$ 处的连续性。

令 $x_0$ 遍历 $\mathbb R$。由 `prop.metric-continuity-equiv`，上述条件在每一点成立，当且仅当每个开集的原像都是开集。后者正是 `def.continuous-map` 中的连续性。
