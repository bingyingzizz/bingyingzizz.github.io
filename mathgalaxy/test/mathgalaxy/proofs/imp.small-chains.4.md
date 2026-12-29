# 重心重分保持小链并给出同调同构
`imp.small-chains` · 推出 · strong 边 · 根 `../`

`def.singular-homology` 奇异同调群 + `def.chain-homotopy` 链同伦 + `def.standard-simplex` 标准单纯形 + `def.barycentric-subdivision` 重心重分 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.subdivision-mesh` 重分网径估计 + `lem.lebesgue-number` Lebesgue 数引理 → `lem.small-chains` 小链定理

令 $D_m=\sum_{i=0}^{m-1}T\mathrm{Sd}^i$，于是 $\partial D_m+D_m\partial=\mathrm{Sd}^m-\mathrm{id}$。任意闭链重分后同调于原链，故小链包含在同调上满。若小闭链 $z=\partial c$，选 $m$ 使 $\mathrm{Sd}^mc$ 小，则 $z=\partial(\mathrm{Sd}^mc-D_mz)$，其中 $D_mz$ 因保持小链而小，故包含在同调上也单。取 $\mathcal U=\{U,V\}$，小链子复形就是 $S_*(U)+S_*(V)$。
