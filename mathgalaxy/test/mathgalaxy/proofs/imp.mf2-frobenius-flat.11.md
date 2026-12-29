# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

这是一组坐标（$\partial_{1}$ 横截 $H_{0}$），且 $\partial_{1} = \partial_{z^{1}}$、$\partial_{1}z^{a} = 0$（$a \ge 2$）。

剩下要证 $\tilde Y_{i}$ 与切片 $\{z^{k+1} = c^{k+1},\ldots,z^{n} = c^{n}\}$ 相切，即 $f^{a}_{i} := \tilde Y_{i}z^{a} \equiv 0$（$a \ge k+1$）。

在 $H_{0}$ 上 $f^{a}_{i} = 0$（归纳假设）。

> 续见 proofs/imp.mf2-frobenius-flat.12.md
