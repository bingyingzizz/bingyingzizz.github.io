# 在原点附近取辐角，再由倍乘延拓
`imp.pontryagin-finite-dim-banach` · 推出 · strong 边 · 根 `../`

`def.pontryagin-dual` Pontryagin 对偶 + `def.compact-open-topology` 紧开拓扑 + `thm.norm-equiv-finite-dim` 有限维范数等价 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.topological-group-translations` 拓扑群的平移是同胚 + `prop.circle-group-quotient` 圆群的指数商表示 → `prop.pontryagin-finite-dim-banach` 有限维实空间的 Pontryagin 对偶

指数映射把和变成积。紧集有界，故范数趋零时指数在每个紧集上一致趋于 $1$，给出正向连续性。反向在单位元处检验。由有限维范数等价性，闭单位球 $K$ 在坐标下闭且有界，因而紧。给定 $0<\delta<1/4$，要求特征标在 $K$ 上的像落入 $e^{2\pi i(-\delta,\delta)}$ 是紧开邻域条件。对每个 $x\in K$，整段 $tx$ 都在 $K$ 中，其中 $0\le t\le1$。连续函数 $t\ell(x)$ 从零出发，不能越过相邻整数周围开区间之间的空隙。因此 $|\ell(x)|<\delta$，由紧性有 $\|\ell\|<\delta$

> 续见 proofs/imp.pontryagin-finite-dim-banach.4.md
