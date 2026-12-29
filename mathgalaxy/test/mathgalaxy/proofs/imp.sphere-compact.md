# 将单位球面写成平方和的水平集
`imp.sphere-compact` · 推出 · strong 边 · 根 `../`

`def.unit-sphere` 单位球面 + `prop.metric-subspace-topology` 限制度量与子空间拓扑 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） → `prop.sphere-compact` 单位球面的闭性与紧性

按 `def.unit-sphere`，坐标平方和为一。平方和是连续多项式，故其值不为一的点有开邻域仍满足此不等式，球面闭。球面上各点到原点距离都是一，故有界。由 `cor.heine-borel` 它在限制度量下紧，`prop.metric-subspace-topology` 说明这正是所给拓扑。
