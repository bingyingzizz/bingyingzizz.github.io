# 对 Cauchy 列取商，再用稠密性确定等距映射
`imp.metric-completion` · 推出 · strong 边 · 根 `../`

`def.metric-completion` 度量完备化 + `def.complete` 完备 + `def.quotient-set` 商集与等价类 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `thm.real-complete-metric` ℝ 是完备度量空间 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `def.countable-choice` 可数选择公理 + `prop.limit-order-preservation` 极限的保序性 → `thm.metric-completion` 度量完备化定理

若 $(\xi_n)_{n\ge1}$ 是 $\widehat X$ 中的 Cauchy 列，则由稠密性，每个集合 $A_n=\{x\in X:\widehat d(i(x),\xi_n)<1/n\}$ 都非空。由可数选择，同时取 $x_n\in A_n$。由
$$d(x_m,x_n)\le 1/m+\widehat d(\xi_m,\xi_n)+1/n$$
可知 $(x_n)$ 是 Cauchy 列。于是 $i(x_n)\to[x_n]$，再用三角不等式即得 $\xi_n\to[x_n]$。

> 续见 proofs/imp.metric-completion.5.md
