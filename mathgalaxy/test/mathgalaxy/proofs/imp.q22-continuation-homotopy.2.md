# 固定路径的唯一性与终点芽沿同伦局部恒定
`imp.q22-continuation-homotopy` · 推出 · strong 边 · 根 `../`

`def.analytic-continuation` 解析延拓 + `def.holomorphic-germ` 全纯函数芽 + `prop.analytic-element-agreement` 函数元素在重叠圆盘上的一致判据 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `prop.analytic-continuation-homotopy` 同伦路径延拓的终点芽

取保持端点的同伦 $H(s,t)$，固定 $s_0$。沿 $H(s_0,\cdot)$ 的延拓链给出参数区间的开覆盖，每段上由一个函数元素代表。由紧性和 Lebesgue 数引理可有限分割，使每个闭小段的像都在一个相应圆盘内，且相邻代表在分点附近一致。同伦一致连续，故 $s$ 充分接近 $s_0$ 时，所有闭小段仍留在相应圆盘，分点仍留在一致邻域。于是同一列代表也适用于新路径：在每个新路径点取包含于相应代表圆盘的小同心圆盘，分点附近还可限制到相邻代表的一致邻域。因此这些限制满足解

> 续见 proofs/imp.q22-continuation-homotopy.3.md
