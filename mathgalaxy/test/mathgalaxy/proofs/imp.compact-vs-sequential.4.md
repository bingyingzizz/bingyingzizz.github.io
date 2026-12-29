# 逐次取序数尾列的最小值，在积中选出振荡坐标
`imp.compact-vs-sequential` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `def.ordinal` 序数 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `thm.hartogs` Hartogs 定理 + `prop.countable-union` 至多可数集的可数并 + `prop.choice-implies-countable-choice` 选择公理推出可数选择 + `thm.tykhonov` Tychonoff 定理 + `prop.product-continuity` 积拓扑的坐标判据 + `ax.choice` 选择公理 → `prop.compact-vs-sequential` 紧与列紧的双向反例

**积空间。** 离散两点空间有限，因而紧。由 `thm.tykhonov`，它的积空间紧。令 $x_n(A)=1$ 当 $n\in A$，否则为零。任给子列 $(x_{n_k})$，取坐标 $A=\{n_{2j}:j\ge1\}$。子列在这个坐标上的取值交替为零和一，不能在离散空间中收敛。由 `prop.product-continuity`，子列也不能在积空间中收敛。因此原序列没有收敛子列。
