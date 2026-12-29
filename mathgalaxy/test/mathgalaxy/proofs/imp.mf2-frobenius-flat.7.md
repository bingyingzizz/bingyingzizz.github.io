# 用横截面降秩证明 Frobenius 定理
`imp.mf2-frobenius-flat` · 推出 · strong 边 · 根 `../`

`def.involutive-distribution` 对合分布 + `prop.distribution-local-frame` 切分布的局部标架判据 + `thm.flow-local` 局部流 + `lem.linear-ode-system` 连续系数线性方程组的整体解 + `def.lie-bracket` Lie 括号 + `lem.flat-distribution-leaves` 从平坦坐标拼出极大积分叶 + `lem.integral-manifold-involutive` 积分流形上的括号 + `thm.inverse-function` 逆映射定理 + `prop.involutive-frame` 对合性的局部标架判据 + `prop.bundle-section-frame` 整体标架判据 → `thm.frobenius` Frobenius 定理

（这里只用了 Lie 括号作用在函数上的定义，以及 $\mathrm{d}y^{1}(\tilde Y_{i}) = 0$、$\mathrm{d}y^{1}(\partial_{1}) = 1$ 为常数），故 $[\partial_{1},\tilde Y_{i}]$ 落在 $\mathcal{D} \cap \ker\mathrm{d}y^{1}$ 里，也就是落在 $\tilde Y_{2},\ldots,\tilde Y_{k}$ 张成的空间里。

> 续见 proofs/imp.mf2-frobenius-flat.8.md
