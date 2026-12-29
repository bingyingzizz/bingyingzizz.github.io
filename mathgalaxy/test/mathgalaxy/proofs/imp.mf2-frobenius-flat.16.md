# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

**由平坦坐标得到积分片与叶。** 固定后 $n-k$ 个坐标给出 (3)，由 `lem.flat-distribution-leaves` 得 (4)。(4) 中每片叶局部也是积分片，故推出 (3)。

**由局部积分流形反推对合。** 若 (3) 成立，则由 `lem.integral-manifold-involutive` 得 (1)。四条由此等价。∎
