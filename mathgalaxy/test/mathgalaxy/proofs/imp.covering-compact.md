# 紧集穷竭后从有限球族中选取不交子族
`imp.covering-compact` · 推出 · strong 边 · 根 `../`

`prop.ball-volume-scaling` 欧氏球体积的缩放公式 + `prop.measure-basic` 测度的基本性质 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `def.compact` 紧 + `def.metric-space` 距离空间 → `lem.covering` 覆盖引理

若 $c<0$，取空族即可。否则令 $K_j=\{x:|x|\le j,\ \operatorname{dist}(x,U^c)\ge 1/j\}$，对非空 $U^c$ 记 $\operatorname{dist}(x,U^c)=\inf_{z\in U^c}|x-z|$；到空集的距离约定为正无穷。若 $U^c$ 非空，三角不等式给出 $|\operatorname{dist}(x,U^c)-\operatorname{dist}(y,U^c)|\le |x-y|$，所以到补集的距离连续；若 $U^c$ 为空，后一约束自动满足。故这些集合闭且有界，因而紧，且递增穷尽开集 $U$。由测度从下连续性，取 $j$ 使 $m(K_j)>c$。原球族有有限子族覆盖 $K_j$。

> 续见 proofs/imp.covering-compact.2.md
