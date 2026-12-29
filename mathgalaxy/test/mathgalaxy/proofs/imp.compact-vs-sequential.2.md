# 逐次取序数尾列的最小值，在积中选出振荡坐标
`imp.compact-vs-sequential` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `def.sequentially-compact` 列紧 + `def.ordinal` 序数 + `prop.ordinal-successor-limit` 序数的后继、上确界与分类 + `thm.hartogs` Hartogs 定理 + `prop.countable-union` 至多可数集的可数并 + `prop.choice-implies-countable-choice` 选择公理推出可数选择 + `thm.tykhonov` Tychonoff 定理 + `prop.product-continuity` 积拓扑的坐标判据 + `ax.choice` 选择公理 → `prop.compact-vs-sequential` 紧与列紧的双向反例

**序数空间列紧。** 对任一序数列，先取全列最小值首次出现的下标，再依次在上一下标之后的尾列中取最小值首次出现的下标。所得子列 $(\beta_k)$ 递增或持平。由 `prop.ordinal-successor-limit`，它的上确界是序数 $\beta=\bigcup_k\beta_k$。由可数选择和 `prop.countable-union`，$\beta$ 至多可数，故 $\beta<\omega_1$。若某项等于 $\beta$，子列从该项起恒为 $\beta$。否则 $\beta>0$，且 $\beta$ 的

> 续见 proofs/imp.compact-vs-sequential.3.md
