# 把共轭不动条件改写为交换关系
`dep.centralizer-stab` · 推出 · strong 边 · 根 `../`

`def.stabilizer` 稳定子 + `def.group-action` 群作用 + `def.centralizer` 中心化子 + `def.orbit` 轨道 → `prop.centralizer-stabilizer` 共轭作用的稳定子

在共轭作用中令 $g\cdot x=gxg^{-1}$。单位元固定每个元素，且 $(gh)x(gh)^{-1}=g(hxh^{-1})g^{-1}$，故这是群作用。于是 $g\in G_x$ 当且仅当 $gxg^{-1}=x$，即 $gx=xg$，按中心化子的定义，这正是 $g\in C_G(x)$。

> 群 $G$ 在自身上按共轭作用时，元素 $x$ 的稳定子为 $C_G(x)$。

中心化子可用交换关系独立定义，也可理解为共轭作用的稳定子。
