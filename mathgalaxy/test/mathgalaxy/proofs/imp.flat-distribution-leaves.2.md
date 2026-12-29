# 以积分片为图卡，按有限次换盒计数
`imp.flat-distribution-leaves` · 推出 · strong 边 · 根 `../`

`prop.second-countable-consequences` 第二可数空间的可分性与 Lindelöf 性 + `lem.lebesgue-number` Lebesgue 数引理 + `thm.inverse-function` 逆映射定理 + `def.integral-manifold` 积分流形 → `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶

**图卡与拓扑。** 同一等价类中两片若在一点相交，则在第一片的足够小连通邻域内，第二盒的横向坐标沿第一片的导数为零，故恒定。交换两片可知它们的交在各自的片中都是开集。以各片中的开集为基赋予等价类拓扑，坐标变换来自环境坐标变换的限制，因而光滑。每个环境开集与各片相交都开，含入连续，故叶 Hausdorff。含入在片中是固定横向坐标的嵌入，像切空间恰为分布。切曲线在叶拓扑中连续，因为每点附近的一小段都在一张片内，故叶道路连通。

> 续见 proofs/imp.flat-distribution-leaves.3.md
