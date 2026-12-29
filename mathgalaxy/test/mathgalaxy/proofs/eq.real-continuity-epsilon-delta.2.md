# 在定义域和值域中代入实数的通常距离
`eq.real-continuity-epsilon-delta` · 推出 · strong 边 · 根 `../`

`prop.metric-continuity-equiv` 度量连续与拓扑连续 + `def.real-metric-space` 实数的度量 + `def.metric-continuity` 度量空间的连续 + `def.continuous-map` 连续映射 + `prop.metric-subspace-topology` 限制度量与子空间拓扑 → `def.continuous` 连续（ε-δ 判据）

令 $x_0$ 遍历 $A$。由 `prop.metric-continuity-equiv`，上述条件在每一点成立，当且仅当每个值域开集的原像在定义域 $A$ 中开。后者正是 `def.continuous-map` 中的连续性。因而无需在端点向 $A$ 外延拓。
