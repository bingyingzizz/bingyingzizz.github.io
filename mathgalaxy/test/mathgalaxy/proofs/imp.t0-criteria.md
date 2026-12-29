# 比较两点各自属于对方闭包的条件
`imp.t0-criteria` · 推出 · strong 边 · 根 `../`

`def.t0-space` T0 空间 + `prop.closed-closure-laws` 闭集运算与闭包的邻域判据 → `prop.t0-criteria` T₀ 空间的闭包判据

由闭包的邻域判据，$x\in\overline{\{y\}}$ 当且仅当 $x$ 的每个开邻域都含 $y$，因为每个邻域都包含一个开邻域。所以两点的开邻域族相同，当且仅当 $x\in\overline{\{y\}}$ 且 $y\in\overline{\{x\}}$。

闭包是包含原集合的最小闭集，故 $x\in\overline{\{y\}}$ 等价于 $\overline{\{x\}}\subseteq\overline{\{y\}}$。交换两点再合并，便知上述两个条件同时成立，当且仅当 $\overline{\{x\}}=\overline{\{y\}}$。

空间满足 $T_0$ 恰好表示不同点的开邻域族不同，代入第一个等价式即得最后的判据。
