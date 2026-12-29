# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

固定 $a \ge k+1$，这就是未知向量 $(f^{a}_{2},\ldots,f^{a}_{k})$ 沿流线的一阶**线性**方程组，初值在 $H_{0}$ 上为零；由 `prop.bundle-section-frame`，展开系数光滑，限制到流线上是时间的连续函数。零函数是这个初值问题的解，由 `lem.linear-ode-system` 的唯一性，$f^{a}_{i}$ 在每条流线上恒为零。

> 续见 proofs/imp.mf2-frobenius-flat.14.md
