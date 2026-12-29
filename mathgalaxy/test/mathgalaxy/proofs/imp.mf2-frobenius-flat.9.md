# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

对 $i, j \ge 2$，$[\tilde Y_{i},\tilde Y_{j}] \in \Gamma(\mathcal{D})$ 且 $\mathrm{d}y^{1}([\tilde Y_{i},\tilde Y_{j}]) = 0$（同上计算），故限制到切片后的括号仍在分布中。因为这些场没有第一坐标分量，先取括号再限制与先限制再取括号相同，由 `prop.involutive-frame` 得切片分布对合。

> 续见 proofs/imp.mf2-frobenius-flat.10.md
