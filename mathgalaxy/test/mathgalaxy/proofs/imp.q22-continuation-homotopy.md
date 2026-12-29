# 固定路径的唯一性与终点芽沿同伦局部恒定
`imp.q22-continuation-homotopy` · 推出 · strong 边 · 根 `../`

`def.analytic-continuation` 解析延拓 + `def.holomorphic-germ` 全纯函数芽 + `prop.analytic-element-agreement` 函数元素在重叠圆盘上的一致判据 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.uniform-continuity-compact` 紧集上连续 ⟹ 一致连续 → `prop.analytic-continuation-homotopy` 同伦路径延拓的终点芽

按 `def.analytic-continuation` 的延拓链及 `def.holomorphic-germ` 的局部等价定义，固定路径上的延拓唯一。两条延拓链在任一参数附近各由一个圆盘上的全纯函数代表，缩小参数区间即可令路径落在两圆盘的交内。由 `prop.analytic-element-agreement`，两者的芽在此区间要么处处相等，要么处处不同。参数区间连通且起始芽相同，故全程相同。

> 续见 proofs/imp.q22-continuation-homotopy.2.md
