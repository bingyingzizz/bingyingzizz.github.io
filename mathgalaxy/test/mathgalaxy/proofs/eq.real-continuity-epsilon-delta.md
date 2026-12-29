# 在定义域和值域中代入实数的通常距离
`eq.real-continuity-epsilon-delta` · 推出 · strong 边 · 根 `../`

`prop.metric-continuity-equiv` 度量连续与拓扑连续 + `def.real-metric-space` 实数的度量 + `def.metric-continuity` 度量空间的连续 + `def.continuous-map` 连续映射 + `prop.metric-subspace-topology` 限制度量与子空间拓扑 → `def.continuous` 连续（ε-δ 判据）

若 $A=\emptyset$，所有开集的原像均为 $\emptyset$，逐点条件没有需要检查的点，两条均成立。以下令 $A\ne\emptyset$。

由 `def.real-metric-space`，实数的通常拓扑由 $d(x,y)=|x-y|$ 诱导。把该距离限制到 $A\times A$；由 `prop.metric-subspace-topology`，此限制距离诱导的拓扑恰为 $A$ 的子空间拓扑。固定 $x_0\in A$，在 `def.metric-continuity` 中分别代入
$$d(x,x_0)=|x-x_0|,\qquad d(f(x),f(x_0))=|f(x)-f(x_0)|,$$
其中 $x$ 只遍历 $A$，便得到第二条的逐点条件。此时只刻画了 $f$ 在 $x_0$ 处的连续性。

> 续见 proofs/eq.real-continuity-epsilon-delta.2.md
