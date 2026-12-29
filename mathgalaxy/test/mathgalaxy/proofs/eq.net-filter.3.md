# 网收敛与滤子收敛等价
`eq.net-filter` · 推出 · strong 边 · 根 `../`

`def.net` 网 + `def.filter` 滤子 + `def.topological-convergence` 极限（滤子/网） → `prop.net-tail-filter-convergence` 网与尾滤子的收敛等价

任意两个 $(F, x), (G, y)$ 有上界 $(F \cap G, z)$（$F \cap G \ne \emptyset$，取其中任一点 $z$），故 $\Lambda$ 是非空有向预序集（非空性由滤子含全集且不含空集得到，自反和传递来自包含关系）。令 $x_{(F,x)} := x$，得到网。

**收敛一致**：若 $\mathcal{F} \to x$，则每个邻域 $U \ni x$ 属于 $\mathcal{F}$；取 $\lambda_{0} = (U, x)$，则 $(F, y) \ge (U, x)$ 时 $F \subseteq U$ 且 $y \in F \subseteq U$，故 $x_{(F,y)} \in U$，即网收敛到 $x$。

> 续见 proofs/eq.net-filter.4.md
