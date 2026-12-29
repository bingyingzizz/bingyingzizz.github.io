# 把自变量的趋近范围写成滤子基
`imp.function-limit-filter-equivalence` · 推出 · strong 边 · 根 `../`

`def.function-limit` 函数极限 + `def.topological-convergence` 极限（滤子/网） + `def.filter` 滤子 + `def.extended-real` 扩充实数 [−∞,+∞] + `def.order-topology` 序拓扑 + `def.punctured-neighborhood` 去心邻域 → `prop.function-limit-filter-equivalence` 函数极限是沿滤子收敛的特例

若极限值是 $L\in\mathbb R$，它的通常邻域基为 $(L-\varepsilon,L+\varepsilon)$。按沿滤子收敛的定义，$f^{-1}((L-\varepsilon,L+\varepsilon))$ 属于相应滤子当且仅当它包含某个基集。有限聚点情形，这就是存在 $\delta>0$ 使 $0<|t-a|<\delta$ 的每个 $t\in D$ 均满足 $|f(t)-L|<\varepsilon$。限制到左侧或右侧则分别得到单侧条件；用无穷远基集即得到阈值 $M$ 的判据。逆向同理：每个上述误差判据使所有基本邻域的原像属于滤子，任意更大邻域的原像也属于滤子。

> 续见 proofs/imp.function-limit-filter-equivalence.3.md
