# 以积分片为图卡，按有限次换盒计数
`imp.flat-distribution-leaves` · 推出 · strong 边 · 根 `../`

`prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.inverse-function` 逆映射定理 + `def.integral-manifold` 积分流形 → `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶

**第二可数性。** 由 `prop.second-countable-consequences` 取可数平坦坐标盒覆盖。从含起点的一片出发，它与任一盒的交是欧氏开集，只有至多可数个连通分支，因为分支开且各含一个有理坐标点。每个分支落在新盒的一片内，因此一步可达的片至多可数。对曲线参数区间的拉回覆盖应用 `lem.lebesgue-number`，每条切曲线都能在有限步内走完。对步数取可数并便得一组可数图册，各图卡中的可数基合起来是叶的可数基。

> 续见 proofs/imp.flat-distribution-leaves.4.md
