# 区分像顶点互异、恰重一次和多重退化
`imp.simplicial-map-chain` · 推出 · strong 边 · 根 `../`

`def.simplicial-map` 单纯映射 + `prop.product-continuity` 积拓扑的坐标判据 + `def.simplicial-boundary` 边缘算子 + `prop.simplicial-homology-classes` 单纯同调类相等的判据 → `prop.simplicial-map-chain` 单纯映射的函子性

**连续性。** 固定目标顶点 $w$，其坐标为 $s_w=\sum_{f(v)=w}t_v$。因各项非负，$s_w>a$ 等价于某个有限部分和大于 $a$，故给出开集。又 $1-s_w=\sum_{f(v)\ne w}t_v$，同理 $s_w<a$ 也给出开集。于是各坐标连续，由 `prop.product-continuity` 和子空间拓扑得 $|f|$ 连续。此法也适用于顶点集无限的情形。

**与边界交换。** 零次两边均为零。对正维单形，先允许任意顶点次序，用置换的符号表示定向。交换相邻两点时，删去其他点的项因交换而反号，删这两点之一所得两项互换且反号，故交错边界与定向相容。像顶点互异时，先取像再删点等于先删点再取像。

> 续见 proofs/imp.simplicial-map-chain.2.md
