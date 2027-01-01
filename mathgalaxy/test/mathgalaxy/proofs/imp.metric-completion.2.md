# 对 Cauchy 列取商，再用稠密性确定等距映射
`imp.metric-completion` · 推出 · strong 边 · 根 `../`

`def.metric-completion` 度量完备化 + `def.complete` 完备 + `def.quotient-set` 商集与等价类 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `thm.real-complete-metric` ℝ 是完备度量空间 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `def.countable-choice` 可数选择公理 + `prop.limit-order-preservation` 极限的保序性 → `thm.metric-completion` 度量完备化定理

**构造距离。** 对 $X$ 中任意两个 Cauchy 列 $(x_n),(y_n)$，由三角不等式，
$$|d(x_n,y_n)-d(x_m,y_m)|\le d(x_n,x_m)+d(y_n,y_m).$$
因此 $(d(x_n,y_n))$ 是实数 Cauchy 列，由实数的完备性知其极限存在。记此极限为 $D(x,y)$，这里 $x,y$ 表示两列。由极限的保序性，$D$ 非负且满足三角不等式，另有 $D(x,x)=0$ 和 $D(x,y)=D(y,x)$。

> 续见 proofs/imp.metric-completion.3.md
