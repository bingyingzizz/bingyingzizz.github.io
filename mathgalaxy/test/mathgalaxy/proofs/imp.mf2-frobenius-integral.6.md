# 由对易标架的局部流构造平坦坐标
`imp.mf2-frobenius-integral` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `prop.commuting-flows` 交换向量场与流 + `thm.flow-local` 局部流 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.det-invertible` 行列式非零与可逆性 + `lem.matrix-inverse-regularity` 可逆矩阵取逆的连续性与光滑性 → `thm.frobenius` Frobenius 定理

**从平坦坐标到积分流形。** 固定横向坐标给出局部积分片，由 `lem.flat-distribution-leaves` 得经过各点的极大连通叶。反过来，叶的任一局部坐标片就是积分片。

**由局部积分流形反推对合。** 若 (3) 成立，则由 `lem.integral-manifold-involutive` 得 (1)。四条由此等价。∎
