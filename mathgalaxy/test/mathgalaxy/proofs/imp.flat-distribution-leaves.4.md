# 以积分片为图卡，按有限次换盒计数
`imp.flat-distribution-leaves` · 推出 · strong 边 · 根 `../`

`prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.inverse-function` 逆映射定理 + `def.integral-manifold` 积分流形 → `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶

**极大性。** 连通流形中从一点经分段光滑曲线可达的点集及其补集都开，所以任一连通积分流形中两点可如此相连。其像因此落在一个等价类内，局部的横向坐标恒定也说明到该叶的因子映射光滑。这个因子映射是同维流形间的单射浸入，由 `thm.inverse-function` 是局部微分同胚，所以原积分流形是叶的开子流形。叶本身连通，故极大的连通积分流形只能是整片叶，结构也与叶相同。
