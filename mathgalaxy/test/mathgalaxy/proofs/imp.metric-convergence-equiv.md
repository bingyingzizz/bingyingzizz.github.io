# 在邻域与开球之间互相控制
`imp.metric-convergence-equiv` · 推出 · strong 边 · 根 `../`

`def.metric-convergence` 度量收敛 + `def.topological-convergence` 极限（滤子/网） + `prop.metric-ball-basis` 度量开球基与分离性 + `def.metric-space` 距离空间 → `prop.metric-convergence-equiv` 度量收敛与拓扑收敛

**距离收敛推出拓扑收敛。** 设 $x_n\to x$ 按距离成立，任取 $x$ 的邻域 $U$。由 `prop.metric-ball-basis`，有 $r>0$ 使 $B(x,r)\subseteq U$。在距离收敛的条件中取 $\varepsilon=r$，得到 $N$，使 $n\ge N$ 时 $x_n\in B(x,r)\subseteq U$。这正是以正整数为指标的网收敛到 $x$ 的条件，且至多有限多个下标例外。

**拓扑收敛推出距离收敛。** 给定 $\varepsilon>0$，开球 $B(x,\varepsilon)$ 是 $x$ 的邻域，故有 $N$ 使 $n\ge N$ 时 $x_n\in B(x,\varepsilon)$，即 $d(x_n,x)<\varepsilon$。

> 续见 proofs/imp.metric-convergence-equiv.2.md
