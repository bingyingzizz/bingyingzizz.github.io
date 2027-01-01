# 对 Cauchy 列取商，再用稠密性确定等距映射
`imp.metric-completion` · 推出 · strong 边 · 根 `../`

`def.metric-completion` 度量完备化 + `def.complete` 完备 + `def.quotient-set` 商集与等价类 + `prop.metric-convergence-equiv` 度量收敛与拓扑收敛 + `thm.real-complete-metric` ℝ 是完备度量空间 + `prop.limit-arithmetic` 极限的四则运算与绝对值 + `def.countable-choice` 可数选择公理 + `prop.limit-order-preservation` 极限的保序性 → `thm.metric-completion` 度量完备化定理

**相容的等距映射。** 在另一个完备化 $(Y,\rho)$ 中，$(j(x_n))$ 是 Cauchy 列。由 $Y$ 的完备性，它有极限，再由 `prop.metric-convergence-equiv`，极限唯一，故可令 $T([x_n])=\lim_n j(x_n)$。由三角不等式，两个收敛列之间的距离趋于其极限之间的距离，故
$$\rho\bigl(\lim_n j(x_n),\lim_n j(y_n)\bigr)=\lim_n d(x_n,y_n).$$
于是 $T$ 良定义且保持距离。取常值列得 $T\circ i=j$。任给 $y\in Y$，再由稠密性和可数选择取 $x_n\in X$ 使 $\rho(j(x_n),y)<1/n$，则 

> 续见 proofs/imp.metric-completion.6.md
