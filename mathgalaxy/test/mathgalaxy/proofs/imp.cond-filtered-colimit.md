# 滤过余极限与层条件中的有限极限交换
`imp.cond-filtered-colimit` · 推出 · strong 边 · 根 `../`

`prop.condensed-criterion` 凝聚态集的刻画 + `prop.filtered-exact` 滤过余极限正合 + `def.filtered-category` 滤过范畴 + `prop.cond-limits-colimits` Cond 的极限与余极限 + `prop.condensation-sheaf` 凝聚态化的层条件与极限 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 → `prop.cond-filtered-colimit` 凝聚态集的滤过余极限

**第 1 条。** 令 $P(S)=\varinjlim_iX_i(S)$。由 `prop.condensed-criterion`，各 $X_i$ 把有限余积变成有限积，把闭等价关系的商变成等化子。由 `prop.filtered-exact`，集合的滤过余极限保持有限积与等化子，故 $P$ 也满足这两条判据，它是凝聚态集。由 `prop.cond-limits-colimits`，凝聚态集的余极限是 $P$ 的层化，而 $P$ 已经是层，所以余极限就是 $P$。

> 续见 proofs/imp.cond-filtered-colimit.2.md
