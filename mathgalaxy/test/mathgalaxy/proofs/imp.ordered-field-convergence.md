# 把有序域中的对称邻域基代入网收敛定义
`imp.ordered-field-convergence` · 推出 · strong 边 · 根 `../`

`prop.ordered-field-neighborhood-basis` 有序域的对称邻域基 + `def.topological-convergence` 极限（滤子/网） → `prop.ordered-field-convergence` 有序域的收敛判据

由 `prop.ordered-field-neighborhood-basis`，集合 $B_\varepsilon(x)=\{t\in K:|t-x|<\varepsilon\}$（$\varepsilon\in K$，$\varepsilon>0$）构成 $x$ 的邻域基。若网收敛，代入这些邻域即得所述条件。反之任给 $x$ 的邻域 $U$，选 $\varepsilon>0$ 使 $B_\varepsilon(x)\subseteq U$，由条件可知网最终落在 $B_\varepsilon(x)$ 中，从而最终落在 $U$ 中。这正是网收敛的定义。取指标集 $\mathbb N$ 得最后一式。
