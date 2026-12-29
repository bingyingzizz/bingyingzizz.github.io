# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

沿 $\partial_{1}$ 的流线，记 $[\partial_{1},\tilde Y_{i}] = \sum_{j \ge 2} b^{j}_{\ i}\,\tilde Y_{j}$（第二步给的），则

$$\partial_{1} f^{a}_{i} = \bigl[\partial_{1},\tilde Y_{i}\bigr]\,(z^{a}) + \tilde Y_{i}\bigl(\partial_{1}z^{a}\bigr) = \sum_{j \ge 2} b^{j}_{\ i}\,f^{a}_{j} + 0 .$$

> 续见 proofs/imp.mf2-frobenius-flat.13.md
