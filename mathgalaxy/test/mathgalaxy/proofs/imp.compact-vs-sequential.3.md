# 逐次取序数尾列的最小值，在积中选出振荡坐标
`imp.compact-vs-sequential` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `def.ordinal` 序数 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `thm.hartogs` Hartogs 定理 + `prop.countable-union` 至多可数集的可数并 + `prop.choice-implies-countable-choice` 选择公理推出可数选择 + `thm.tykhonov` Tychonoff 定理 + `prop.product-continuity` 积拓扑的坐标判据 + `ax.choice` 选择公理 → `prop.compact-vs-sequential` 紧与列紧的双向反例

每个邻域都含某个 $(\alpha,\beta]$，其中 $\alpha<\beta$。由上确界的定义，有一项大于 $\alpha$，此后各项都属于 $(\alpha,\beta]$。因此子列收敛到 $\beta$。

> 续见 proofs/imp.compact-vs-sequential.4.md
