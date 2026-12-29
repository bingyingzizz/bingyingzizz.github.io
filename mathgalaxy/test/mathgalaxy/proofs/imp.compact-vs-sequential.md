# 逐次取序数尾列的最小值，在积中选出振荡坐标
`imp.compact-vs-sequential` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `def.ordinal` 序数 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `thm.hartogs` Hartogs 定理 + `prop.countable-union` 至多可数集的可数并 + `prop.choice-implies-countable-choice` 选择公理推出可数选择 + `thm.tykhonov` Tychonoff 定理 + `prop.product-continuity` 积拓扑的坐标判据 + `ax.choice` 选择公理 → `prop.compact-vs-sequential` 紧与列紧的双向反例

**序数空间不紧。** 对 $\mathbb N$ 应用 `thm.hartogs`，不能单射进 $\mathbb N$ 的最小序数就是 $\omega_1$，它的元素恰为至多可数的序数。每个 $\beta<\omega_1$ 都属于开初段 $[0,\beta+1)$，这些初段组成开覆盖。有限多个初段的并是其中最大的一个，漏掉自己的右端点，所以没有有限子覆盖。

> 续见 proofs/imp.compact-vs-sequential.2.md
