# 在邻域与开球之间互相控制
`imp.metric-convergence-equiv` · 推出 · strong 边 · 根 `../`

`def.metric-convergence` 度量收敛 + `def.topological-convergence` 极限（滤子/网） + `prop.metric-ball-basis` 度量开球基与分离性 + `def.metric-space` 距离空间 → `prop.metric-convergence-equiv` 度量收敛与拓扑收敛

**极限唯一。** 设 $x_n\to x$ 且 $x_n\to y$。由三角不等式，对每个 $n$ 都有
$$d(x,y)\le d(x_n,x)+d(x_n,y).$$
右端可以小于任给的正数，故 $d(x,y)=0$，由距离的非退化性得 $x=y$。
